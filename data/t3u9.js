/* Track 3 · Unit 10 · Databases and SQL */
ICA.addUnit({
  id:"t3u9", track:"t3", n:10, title:"Databases and SQL", icon:"🗄️",
  blurb:"Store data as linked tables and ask it questions in SQL. You will choose, filter, sort, count, group and join, using a small invented community-garden database you can query in your browser on a phone. Then you make your own tables, design tables that stay correct, and see how other database systems and real programs use SQL.",
  goals:[
    "Explain tables, rows, columns, primary keys and foreign keys, and when a database beats a spreadsheet",
    "Write SELECT queries with WHERE, AND, OR, IN, BETWEEN and LIKE, and predict their results",
    "Sort and cut results with ORDER BY, LIMIT and DISTINCT",
    "Summarize data with COUNT, SUM, AVG, GROUP BY and HAVING, and handle NULL correctly",
    "Combine tables with inner and left joins, and check that a join hasn’t lost or doubled rows",
    "Create tables, design them so each fact is stored once, spot SQL dialect differences, and explain how programs avoid SQL injection"
  ],
  read:[
    {book:"dcss", where:"Data Management with SQL for Social Scientists (an “alpha” lesson, still being developed): episodes “What is a relational database?”, “Using DB Browser for SQLite”, “The Select Statement”, “Missing Data”, “Aggregations”, “Creating tables and views” and “Joins”", note:"The lesson’s source is at github.com/datacarpentry/sql-socialsci. It uses a real (simplified) farm survey in DB Browser for SQLite."},
    {book:"swc", where:"Software Carpentry’s lesson “Databases and SQL” (swcarpentry.github.io/sql-novice-survey): episodes “Selecting Data” to “Data Hygiene”", note:"A stable Carpentries lesson on SQLite, using an invented polar survey database. "}
  ],
  lessons:[
  /* ===================== LESSON 1 · What a database is ===================== */
  {id:"t3u9-l1", title:"What a database is", minutes:80,
   hook:{q:"Which of these almost certainly has an SQL database engine running inside it?", options:["A smartphone","A web browser such as Chrome, Firefox or Safari","Both of them","Neither: databases only run on big servers"], answer:2, reveal:"**Both.** SQLite, a small database engine, is built into every Android phone and iPhone and into the Chrome, Firefox and Safari browsers, according to SQLite’s own documentation. Apps use it to keep messages, settings and history. Databases aren’t only giant systems in data centers. This lesson explains what a database is and how its tables link together. Then you look inside a real one on your phone."},
   goals:[
     "Say what a database, a table, a row and a column are",
     "Explain primary keys and foreign keys, and follow a key from one table to another",
     "Open the garden database in the Data Lab and show each table with `SELECT * FROM …`",
     "Decide when a database is a better tool than a spreadsheet, and when it isn’t"
   ],
   learn:[
    {h:"The garden club’s problem", body:[
      {lead:"A community garden starts with one spreadsheet. It works well, until it doesn’t."},
      "**Time for this lesson:** about 25 minutes of reading and about 55 minutes of practice. The practice includes three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "Picture an invented community garden. Members rent plots in three beds (North, South and East) and log every harvest. At first one sheet holds everything: who picked it, the year they joined, their bed, the crop and the weight.",
      {ex:"member | joined | bed   | crop     | kg\nAma    | 2021   | North | beans    | 2.5\nAma    | 2021   | North | tomatoes | 4\nBilal  | 2024   | North | beans    | 1\nChen   | 2019   | South | kale     | 3.5", mono:true, label:"One big sheet (invented)"},
      "After a season, problems appear. Ama’s joining year and bed are typed again on every harvest she logs. One typo (“Amma”) creates a second Ama. If Ama moves to the South bed, every one of her rows must change. Missing one makes the sheet disagree with itself. And where do you record a new member who hasn’t harvested anything yet? There’s no row for them unless you invent a fake harvest.",
      "A database fixes this by giving each kind of thing its own table: one for members, one for plots, one for harvests. Each fact is stored once, and the tables are linked by ID numbers. Unit 2 gave the same advice for spreadsheets: split data into tables joined by a [[primary-key-sheet|key column]]. A database takes that idea all the way.",
      {key:"A database stores each fact once, in the table where it belongs, and links tables with keys. A question to the database puts the pieces back together when you need them."}
    ]},
    {h:"Tables, rows and columns", body:[
      "A [[database]] is an organized collection of data that a program can search, change and combine. The databases in this unit are **relational**: the data is kept in tables that relate to each other.",
      {list:[
        "A [[table-db|table]] holds one kind of thing: members, or plots, or harvests.",
        "Each [[row-record|row]] (also called a record) is one of those things: one member, one harvest.",
        "Each [[column-field|column]] (also called a field) is one property. It has the same kind of value in every row, such as every member’s joining year or every harvest’s weight."
      ]},
      "If that sounds like [[tidy-data]] from Unit 2 of this track, it is: one row per observation, one column per variable. The difference is that a database knows its tables’ structure before any data arrives. The table names, column names, the kind of value each column holds and the rules are written down. This description is the database’s [[schema-db|schema]]. Lesson 9 shows how to write one.",
      "You ask a database for data with a **query**: a question written in a special language. That language is [[sql|SQL]] (Structured Query Language). People say “S-Q-L” or “sequel”. This unit teaches it, one piece per lesson."
    ]},
    {h:"Keys: how tables point at each other", body:[
      "Every table needs a column that names each row uniquely and never changes: its [[primary-key]]. In the garden database every table has an `id` column for this. The database checks it: when we tried to add a second member with id 3, SQLite refused with “UNIQUE constraint failed: members.id”.",
      "Why not use the name? Two members can share a name (there may be two Anas one day), and people change names. A plain number that means nothing else is the safest key.",
      "A [[foreign-key]] is a column that holds another table’s primary key. `members.plot_id` holds the id of the member’s plot in `plots`. `harvests.member_id` holds the id of the member in `members` who picked it. The number is a pointer: “this harvest belongs to member 3”. (`members.plot_id` means “the plot_id column of the members table”.)",
      {fig:'<svg viewBox="0 0 340 410"><defs><marker id="t3u9k" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="70" y="12" width="200" height="26" rx="8" stroke-width="2"/><text x="170" y="30" text-anchor="middle">plots</text><rect class="d-gold" x="74" y="42" width="192" height="18" rx="4"/><text x="84" y="55" class="mono">id</text><text x="260" y="55" text-anchor="end" class="s">PK</text><text x="84" y="73" class="mono">bed</text><text x="84" y="91" class="mono">size_m2</text><rect class="d-ink" x="70" y="12" width="200" height="90" rx="8" stroke-width="2"/><text x="170" y="122" text-anchor="middle" class="s">each member’s plot_id points at a plot</text><rect class="d-lup" x="70" y="132" width="200" height="26" rx="8" stroke-width="2"/><text x="170" y="150" text-anchor="middle">members</text><rect class="d-gold" x="74" y="162" width="192" height="18" rx="4"/><text x="84" y="175" class="mono">id</text><text x="260" y="175" text-anchor="end" class="s">PK</text><text x="84" y="193" class="mono">name</text><text x="84" y="211" class="mono">joined</text><rect class="d-sage" x="74" y="216" width="192" height="18" rx="4"/><text x="84" y="229" class="mono">plot_id</text><text x="260" y="229" text-anchor="end" class="s">FK</text><rect class="d-ink" x="70" y="132" width="200" height="108" rx="8" stroke-width="2"/><text x="170" y="261" text-anchor="middle" class="s">each harvest’s member_id points at a member</text><rect class="d-lup" x="70" y="272" width="200" height="26" rx="8" stroke-width="2"/><text x="170" y="290" text-anchor="middle">harvests</text><rect class="d-gold" x="74" y="302" width="192" height="18" rx="4"/><text x="84" y="315" class="mono">id</text><text x="260" y="315" text-anchor="end" class="s">PK</text><rect class="d-sage" x="74" y="320" width="192" height="18" rx="4"/><text x="84" y="333" class="mono">member_id</text><text x="260" y="333" text-anchor="end" class="s">FK</text><text x="84" y="351" class="mono">crop</text><text x="84" y="369" class="mono">kg</text><text x="84" y="387" class="mono">month</text><rect class="d-ink" x="70" y="272" width="200" height="126" rx="8" stroke-width="2"/><path class="d-ink" d="M270,225 H312 V51 H276" stroke-width="2" marker-end="url(#t3u9k)"/><path class="d-ink" d="M70,329 H28 V171 H64" stroke-width="2" marker-end="url(#t3u9k)"/></svg>', alt:"Three tables stacked. plots has id (primary key), bed and size_m2. members has id (primary key), name, joined and plot_id (foreign key). An arrow goes from plot_id to plots.id. harvests has id (primary key), member_id (foreign key), crop, kg and month. An arrow goes from member_id to members.id.", cap:"The garden database’s schema. PK marks each primary key; FK marks a foreign key, and the arrows show which primary key it points at."},
      "Links come in a few shapes, called relationships:",
      {table:[["Relationship","Garden example","How it’s stored"],["One-to-many","One member, many harvests","The “many” table (harvests) holds the “one” table’s key (member_id)"],["Many-to-many","Members and work days: each member comes to many, each day has many members","A third, linking table with both keys (Lesson 10)"],["One-to-one","A member and a private emergency-contact record","Either table holds the other’s key; rare in practice"]]}
    ]},
    {h:"Meet the garden database", body:[
      "Every example in this unit, and every SQL challenge in the app’s **Data Lab**, uses the same small, invented database. It has three tables: `members` (6 rows), `plots` (5 rows) and `harvests` (10 rows). You will look at them yourself now.",
      "The shortest useful query shows a whole table. `SELECT * FROM members;` means “show every column (`*`) of the table `members`”. The semicolon `;` ends the query. Lesson 2 explains each part. For now, type it exactly.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "The Data Lab has a blank page for SQL, the **SQL scratchpad**. It holds the garden database, and nothing you type there is checked or graded. Open it with the button below. To come back here, use your browser’s Back button.",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone)"},
      {ol:[
        "Tap in the box and delete anything in it.",
        "Type the query below. Spaces and line breaks don’t matter in SQL, and capitals for the keywords are a habit, not a rule. Use the **`*`** and **`;`** keys in the row under the box.",
        "Press **▶ Run** and scroll down to **Result**."
      ]},
      {code:"SELECT * FROM members;", lang:"sql", label:"Type this"},
      {code:"id  name   joined  plot_id\n1   Ama    2021    1\n2   Bilal  2024    2\n3   Chen   2019    3\n4   Dana   2023    4\n5   Eitan  2020    NULL\n6   Fatou  2025    5", lang:"txt", label:"Output (6 rows)"},
      "Under the table, the Lab prints the number of rows: “6 rows.”. Eitan’s `plot_id` shows **NULL**. NULL is SQL’s word for “no value here”: Eitan has no plot yet (perhaps he helps on a friend’s plot). That one missing value matters in Lessons 6 and 8.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Change the table name and run again, once for each table. Before each run, predict how many rows you will see.",
      {code:"SELECT * FROM plots;", lang:"sql", label:"Type this"},
      {code:"id  bed    size_m2\n1   North  6\n2   North  4\n3   South  8\n4   South  5\n5   East   10", lang:"txt", label:"Output (5 rows)"},
      {code:"SELECT * FROM harvests;", lang:"sql", label:"Then this"},
      {code:"id  member_id  crop      kg    month\n1   1          beans     2.5   2026-06\n2   1          tomatoes  4     2026-07\n3   2          beans     1     2026-06\n4   3          kale      3.5   2026-05\n5   3          tomatoes  8     2026-08\n6   4          beans     3     2026-07\n7   5          squash    10.5  2026-08\n8   2          kale      1.5   2026-06\n9   6          tomatoes  5.5   2026-07\n10  4          squash    6.5   2026-09", lang:"txt", label:"Output (10 rows)"},
      "Now follow the keys by hand. Harvest 9 has `member_id` 6. Find member 6 in your first result: it’s Fatou. Fatou’s `plot_id` is 5, and plot 5 is in the East bed, 10 m². Three tables, one fact each, linked by numbers.",
      {h:"Your turn 3 · works on a phone · about 3 minutes"},
      "Mistakes are part of writing SQL, so make one on purpose. Leave the **s** off the table name:",
      {code:"SELECT * FROM member;", lang:"sql", label:"Type this"},
      {code:"SQLite says: no such table: member", lang:"txt", label:"Output (an error)"},
      "The Lab shows this after “SQLite says:”, with a plain-language note under it. SQLite looks for a table with exactly that name. Read the message, fix the name, and run again. Different questions need different tables:",
      {list:[
        "“Who joined first?” needs only `members`.",
        "“How many kilograms of squash?” needs only `harvests`.",
        "“Who grew the most tomatoes?” needs `harvests` for the weights and `members` for the names: a **join** (Lesson 7).",
        "“Which bed produced the most per square meter?” needs all three."
      ]}
    ]},
    {h:"Why not just a spreadsheet?", body:[
      "Spreadsheets are very useful, and “Spreadsheets from scratch” (Digital Foundations, Unit 9) showed how far they go. Digital Foundations Unit 12, Lesson 2, compares {{flat-files-vs-databases|flat files and databases}} in plain terms. A database is a different tool with different strengths:",
      {table:[["Aspect","Spreadsheet","Database"],["Rules","Mostly in people’s heads, plus optional checks","In the schema: types, keys and required columns, checked on every row"],["Size","Excel stops at 1,048,576 rows per sheet","Millions of rows are normal; one SQLite file can grow to terabytes"],["Many users","Fine for a few people editing a shared sheet","Server databases serve many people and programs writing at the same time"],["Questions","Formulas mixed in with the data","Queries kept as text, separate from the data, and run again any time"],["Seeing the data","Everything on screen, easy to edit by hand","You look through queries or a browsing tool"]]},
      "A spreadsheet is still the right tool for a small table that one person keeps, a quick calculation or a chart. Many projects use both: the records are kept in a database, and a query’s result goes into a spreadsheet for a chart or a report. [[csv|CSV]] files are the usual bridge.",
      {tip:"A common misconception is that a database is “just a big spreadsheet”. Its real differences are the structure (several linked tables), the rules it checks, and the query language that asks questions without touching the data."}
    ]},
    {h:"Database systems, and where SQLite fits", body:[
      "The software that stores a database and answers queries is a [[dbms|database management system]] (DBMS). Almost all relational systems understand SQL. The core of SQL is the same everywhere, so what you learn here carries over.",
      "Most systems are **client–server**: a server program runs on a computer, often in a data center, and many users and programs connect to it over a network. PostgreSQL, MySQL and MariaDB, Microsoft SQL Server and Oracle Database work this way.",
      "[[sqlite|SQLite]] is different. There is no server. It is a small library built into the app that uses it, and the whole database is one ordinary file. You can copy it, email it or back it up. That’s why it fits inside phones, browsers and desktop apps. SQLite’s documentation lists it in every Android device, iPhone, Mac and Windows 10 machine, and in the Firefox, Chrome and Safari browsers.",
      "SQLite has limits. Its documentation says it allows many readers at the same time but only one writer at a time. A busy website where many people change data at the same moment needs a client–server system.",
      "The Data Lab runs SQLite inside your browser using **sql.js**, a version of SQLite made to run in web pages with [[webassembly|WebAssembly]]. Your queries run on your device and nothing is sent anywhere. Each ▶ Run starts from a fresh copy of the garden database, so nothing you type can break it.",
      {tip:"You may also hear of “NoSQL” databases. They store data in other shapes: as JSON-like documents (see [[json]]), as key–value pairs or as graphs. They suit some jobs well, but tables and SQL remain the common language of data work, and they’re what this unit teaches."}
    ]}
   ],
   try:[
    {id:"t3u9-l1-x1", after:1, type:"sort", q:"In the garden database, is each of these a whole table, one row, or one column?", buckets:["A table","A row","A column"], items:[
      {t:"All the harvests", b:0, why:"Every harvest together is the `harvests` table."},
      {t:"Chen’s 8 kg of tomatoes in August", b:1, why:"One harvest is one row (harvest 5)."},
      {t:"kg: the weight of every harvest", b:2, why:"One property, across every row, is a column."},
      {t:"The list of plots, with their beds and sizes", b:0, why:"That’s the whole `plots` table."},
      {t:"Member 5: Eitan, joined 2020, no plot", b:1, why:"One member, with all their values, is one row of `members`."},
      {t:"joined: the year each member joined", b:2, why:"One property of every member is a column."}
    ]},
    {id:"t3u9-l1-x2", after:2, type:"mcq", q:"Which column makes the best primary key for the members table?", options:[
      {t:"`id`", ok:true, why:"Right. A plain number that’s unique for each member and never changes is the ideal key."},
      {t:"`name`", why:"Names aren’t unique (two members could both be called Ana) and people sometimes change them, which would break every link to them."},
      {t:"`joined`", why:"Several members can join in the same year, so it doesn’t identify one row."},
      {t:"`plot_id`", why:"It’s a foreign key pointing at plots. It can be empty (Eitan has none) and could repeat if two members shared a plot."}
    ]},
    {id:"t3u9-l1-x3", after:2, type:"match", q:"Match each column to its role.", pairs:[
      ["members.id","The primary key of members","It uniquely identifies each member."],
      ["harvests.member_id","A foreign key pointing at members","It holds a member’s id, linking each harvest to its grower."],
      ["members.plot_id","A foreign key pointing at plots","It holds a plot’s id, linking each member to their plot."],
      ["plots.size_m2","An ordinary measurement column","It describes the plot; nothing points at it and it isn’t a key."]
    ]},
    {id:"t3u9-l1-x6", after:4, type:"mcq", q:"Which of these jobs suit a database better than a single spreadsheet? Choose all that apply.", options:[
      {t:"A clinic’s appointments, used by several staff and an online booking page at the same time", ok:true, why:"Many people and programs writing at the same time, with rules that must hold (no double bookings): a database’s strength."},
      {t:"Ten years of sensor readings: about 30 million rows", ok:true, why:"Far beyond a spreadsheet’s row limit (Excel stops at 1,048,576 rows per sheet)."},
      {t:"A club’s members, payments and events, which all refer to each other", ok:true, why:"Several linked kinds of thing is exactly what related tables and keys are for."},
      {t:"A one-off list of 20 party guests", why:"Small, simple and kept by one person: a spreadsheet (or a piece of paper) is the better tool."},
      {t:"A quick chart of this month’s spending", why:"A spreadsheet does this in a minute. A database would be more work for no gain."}
    ]},
    {id:"t3u9-l1-x5", after:5, type:"mcq", q:"Why can SQLite run inside a phone app, while PostgreSQL usually runs on a separate server?", options:[
      {t:"SQLite is a library that keeps everything in one file", ok:true, why:"Right. It runs inside the app, with no server program. That design is what lets it ship inside phones, browsers and desktop apps."},
      {t:"SQLite doesn’t use SQL, so it’s simpler", why:"It does use SQL; the name says so. You’ll write SQL for SQLite throughout this unit."},
      {t:"SQLite can only store text", why:"It stores whole numbers, decimals, text, binary data and NULL."},
      {t:"PostgreSQL is too expensive to put on millions of phones", why:"PostgreSQL is free, open-source software. The difference is design: it runs as a server that many clients connect to."}
    ]},
    {id:"t3u9-l1-x7", after:5, type:"explain", q:"A garden club logs every harvest in one sheet that also repeats each member’s joining year and bed on every row. Explain the problems this causes, and how a database with separate tables and keys fixes them.", model:"Repeating a member’s details on every harvest invites contradictions. A typo like “Amma” creates a second person. If Ama moves bed, every row must change, so missing one makes the sheet disagree with itself. There’s also nowhere to record a member with no harvests yet. A database gives each kind of thing its own table (members, plots, harvests) and stores each fact once. Each harvest holds a `member_id`. This is a foreign key pointing to the member’s primary key. A query joins them when needed.", points:["Names a problem with repeated facts: typos or updates that miss rows", "Mentions that members with no harvests can’t be recorded", "Says each kind of thing gets its own table, storing each fact once", "Explains that primary and foreign keys link the tables"]}
   ],
   apply:{intro:"Both tasks work on a phone. The Data Lab works in any current browser.", tasks:[
     {t:"Map the garden’s keys (works on a phone, about 10 minutes)", how:["Open the **SQL scratchpad** in the Data Lab and run `SELECT * FROM members;`, `SELECT * FROM plots;` and `SELECT * FROM harvests;` one at a time.","For each table, write down its primary key, and any column that points at another table (a foreign key).","Follow two harvests by hand, like harvest 9 in Your turn 2: harvest 2 and harvest 7. Who picked each one, and on which bed?"], write:"My keys, and the two harvests I followed…"},
     {t:"Design linked tables for something you know (works on a phone, about 15 minutes)", how:["Pick a real situation: a book club’s loans, a family’s recipes and their ingredients, a sports team’s matches, a small shop’s orders.","On paper or in a notes app, write each table’s name and its columns. Give every table an `id` column.","Draw an arrow from each foreign key to the primary key it points at.","Check: is any fact (a name, an address, a price) written in more than one place? If so, move it into a table of its own and point at it."], write:"My tables, their columns and their keys…"}
   ], proof:"Primary keys members.id, plots.id and harvests.id. Foreign keys members.plot_id → plots.id and harvests.member_id → members.id. Harvest 2 was Ama’s (member 1, plot 1, North bed). Harvest 7 was Eitan’s (member 5), who has no plot, so it has no bed. Also a sketch of your own linked tables with their keys."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “What is a relational database?”", note:"Tables, data types (including SQLite’s short list), primary and foreign keys, and NULL."}]
  },
  /* ===================== LESSON 2 · SELECT and WHERE ===================== */
  {id:"t3u9-l2", title:"Your first queries: SELECT and WHERE", minutes:85,
   hook:{q:"A SELECT query asks the garden database a question. Which of these can a SELECT query **not** do?", options:["Show only some columns","Show only some rows","Change the weights stored in the harvests table","Show the rows of a table you name"], answer:2, reveal:"**Change the stored data.** A SELECT query only reads: it builds a new result table and leaves the stored data as it was. So you can try any SELECT without fear. This lesson shows how to choose columns with `SELECT` and rows with `WHERE`, and how to read what SQLite tells you when something is wrong."},
   goals:[
     "Write `SELECT … FROM …` to choose columns, and read the result table",
     "Keep only some rows with `WHERE` and the comparison operators",
     "Put text values in straight single quotes, and recognize the errors that wrong quotes cause"
   ],
   learn:[
    {h:"SELECT: choose the columns", body:[
      {lead:"A query names the columns you want and the table they are in. The answer comes back as a new table, called the result."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice includes three Your turn tasks, two Lab challenges, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      {code:"SELECT crop, kg FROM harvests;", lang:"sql", label:"A first query"},
      {code:"crop      kg\nbeans     2.5\ntomatoes  4\nbeans     1\nkale      3.5\ntomatoes  8\nbeans     3\nsquash    10.5\nkale      1.5\ntomatoes  5.5\nsquash    6.5", lang:"txt", label:"Output (10 rows)"},
      "Read it word by word:",
      {list:[
        "`SELECT` starts the query. After it comes a list of columns, separated by commas: `crop, kg`.",
        "`FROM harvests` names the table.",
        "`;` ends the query. The Data Lab also runs a single query without it, but it’s a good habit.",
        "`SELECT *` (a star instead of names) means “every column”, as in Lesson 1."
      ]},
      "A [[select-query|SELECT query]] only reads. It never changes the stored data, so you can try anything. Three more details:",
      {list:[
        "SQL keywords aren’t case-sensitive: `select` works as well as `SELECT`. Writing keywords in capitals and names in lower case is a common habit that makes queries easier to read. SQLite also ignores case in table and column names: `select Crop, KG from Harvests` gave the same 10 rows in our test.",
        "Spaces and line breaks don’t matter, so long queries are often written one part per line. On a phone, one line is fine.",
        "Two hyphens start a **comment**: SQL ignores everything after `--` on that line. Comments are notes for people. On an iPhone, two hyphens can turn into one long dash (—), which SQL doesn’t understand. Turn off **Settings → General → Keyboard → Smart Punctuation**, or retype the two hyphens."
      ]},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open the SQL scratchpad again, delete what’s in the box, and type this. Then press **▶ Run**:",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"SELECT name, joined FROM members;", lang:"sql", label:"Type this"},
      {code:"name   joined\nAma    2021\nBilal  2024\nChen   2019\nDana   2023\nEitan  2020\nFatou  2025", lang:"txt", label:"Output (6 rows)"},
      "Now remove the comma between `name` and `joined` and run it again. You get **one** column, headed `joined`, full of names. SQL read `joined` as a new heading for `name`. Put the comma back. Then try a comma just before FROM: `SELECT name, joined, FROM members;`.",
      {code:"SQLite says: near \"FROM\": syntax error", lang:"txt", label:"Output (an error)"},
      "“Syntax error” means SQLite couldn’t read the query. The word in quotes shows where it got confused: the problem is usually just before it. Here it’s the extra comma.",
      {lab:"dl-sql-select", t:"Lab challenge “SELECT two columns”: show the crop and kg of every harvest, then press Check (works on a phone)"}
    ]},
    {h:"WHERE: keep only some rows", body:[
      "Most questions are about some rows, not all of them. A [[where-clause|WHERE clause]] keeps only the rows for which a condition is true. It comes after FROM:",
      {code:"SELECT name, joined FROM members WHERE joined >= 2023;", lang:"sql", label:"Members who joined in 2023 or later"},
      {code:"name   joined\nBilal  2024\nDana   2023\nFatou  2025", lang:"txt", label:"Output (3 rows)"},
      "SQLite checks each row: is `joined` at least 2023? Bilal (2024), Dana (2023) and Fatou (2025) pass. The other three rows are dropped. The condition uses a **comparison operator**:",
      {table:[["Operator","Means","Example"],["=","equal to","bed = 'East'"],["!= or <>","not equal to","crop <> 'beans'"],["<, >","less than, more than","kg > 3"],["<=, >=","at most, at least","joined >= 2023"]]},
      "`>=` and `<=` include the value itself; `>` and `<` don’t. Numbers are written as they are, with a period for decimals: `kg > 5.5`.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "In the SQL scratchpad, type this and run it. Predict first: which harvests weighed more than 5 kg?",
      {code:"SELECT crop, kg FROM harvests WHERE kg > 5;", lang:"sql", label:"Type this"},
      {code:"crop      kg\ntomatoes  8\nsquash    10.5\ntomatoes  5.5\nsquash    6.5", lang:"txt", label:"Output (4 rows)"},
      "Now change `> 5` to `> 6`. Expected: 3 rows (8, 10.5 and 6.5). Then try `<= 1.5`. Expected: 2 rows, beans 1 and kale 1.5. Use the `>`, `<` and `=` keys in the row under the box."
    ]},
    {h:"Text goes in single quotes", body:[
      "To compare with a piece of text, put the text in **straight single quotes**: `'beans'`.",
      {code:"SELECT * FROM harvests WHERE crop = 'beans';", lang:"sql", label:"Only the beans"},
      {code:"id  member_id  crop   kg   month\n1   1          beans  2.5  2026-06\n3   2          beans  1    2026-06\n6   4          beans  3    2026-07", lang:"txt", label:"Output (3 rows)"},
      "Without quotes, SQL thinks `beans` is the name of a column, and there is no such column:",
      {code:"SQLite says: no such column: beans", lang:"txt", label:"Output (an error)"},
      "In SQLite, `=` compares text exactly, capitals included. `WHERE crop = 'Beans'` finds nothing, because the data says `beans`. The Lab then shows the column headings and “0 rows.”. Unit 2’s advice to spell categories the same way every time matters here.",
      {warn:"**Curly quotes on a phone.** Word processors and some phone keyboards turn `'` into ‘ or ’ (and `--` into —). SQL doesn’t recognize them. SQLite says “no such column: ‘beans’”: it read the curly-quoted word as a column name. The Lab adds a note when it sees a curly quote or a long dash. Retype the quote with the `'` key in the row under the Lab’s box. On an iPhone you can also turn off **Settings → General → Keyboard → Smart Punctuation**."},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Type this and run it:",
      {code:"SELECT crop, kg, month FROM harvests WHERE crop = 'kale';", lang:"sql", label:"Type this"},
      {code:"crop  kg   month\nkale  3.5  2026-05\nkale  1.5  2026-06", lang:"txt", label:"Output (2 rows)"},
      "Now break it on purpose in two ways, one at a time, and read what SQLite says. (1) Change `'kale'` to `'Kale'`. Expected: no rows. (2) Delete the closing quote after kale. Expected: an error that starts “unrecognized token”, which means a quote was opened but never closed. Fix it again.",
      {lab:"dl-sql-where", t:"Lab challenge “WHERE: only the beans”: show every column of the beans harvests (works on a phone)"}
    ]},
    {h:"How the database reads your query", body:[
      "You write SELECT first, but the database doesn’t start there. It first finds the table named in FROM. Then WHERE throws away the rows that fail the test. Only then does SELECT keep the columns you listed.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="t3u9w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="12" y="18" class="s">1. FROM harvests: every row, every column</text><rect class="d-panel" x="12" y="26" width="316" height="100" rx="8" stroke-width="1.5"/><text x="22" y="46" class="mono">crop      kg   month</text><rect class="d-sage" x="18" y="52" width="304" height="20" rx="4"/><text x="22" y="66" class="mono">beans     2.5  2026-06</text><text x="22" y="86" class="mono">tomatoes  4    2026-07</text><rect class="d-sage" x="18" y="92" width="304" height="20" rx="4"/><text x="22" y="106" class="mono">beans     1    2026-06</text><text x="22" y="122" class="s">… 7 more rows</text><path class="d-ink" d="M170,132 V152" stroke-width="2" marker-end="url(#t3u9w)"/><text x="12" y="172" class="s">2. WHERE crop = \'beans\': keep matching rows</text><rect class="d-sage" x="12" y="180" width="316" height="66" rx="8" stroke-width="1.5"/><text x="22" y="200" class="mono">beans     2.5  2026-06</text><text x="22" y="219" class="mono">beans     1    2026-06</text><text x="22" y="238" class="mono">beans     3    2026-07</text><path class="d-ink" d="M170,252 V272" stroke-width="2" marker-end="url(#t3u9w)"/><text x="12" y="292" class="s">3. SELECT crop, kg: keep these columns</text><rect class="d-gold" x="12" y="300" width="316" height="26" rx="8" stroke-width="1.5"/><text x="22" y="318" class="mono">beans 2.5 · beans 1 · beans 3</text></svg>', alt:"Step 1, FROM harvests: the whole table, with the beans rows highlighted. Step 2, WHERE crop = 'beans': only the three beans rows remain. Step 3, SELECT crop, kg: only the crop and kg columns remain, giving beans 2.5, beans 1 and beans 3.", cap:"FROM picks the table, WHERE keeps rows, SELECT keeps columns. Lesson 4 adds sorting and cutting to this picture."},
      "This order explains two facts. First, WHERE can test a column that you don’t show: `SELECT name FROM members WHERE joined >= 2023` works, although `joined` isn’t in the result. Second, a query with no WHERE keeps every row.",
      {h:"Common misconceptions"},
      {list:[
        "**“SELECT changes the table.”** It only reads. The stored data stays the same.",
        "**“A missing comma always gives an error.”** It can silently rename a column instead. Check the headings of your result.",
        "**“Quotes are optional for text.”** Without them, SQL looks for a column of that name.",
        "**“= ignores capitals.”** In SQLite, `'Beans'` and `'beans'` are different text."
      ]}
    ]}
   ],
   try:[
    {id:"t3u9-l2-x1", after:0, type:"mcq", q:"What does `SELECT crop kg FROM harvests;` return? (Notice the missing comma.)", options:[
      {t:"One column, named kg, containing the crop names", ok:true, why:"Right. Without the comma, SQL reads `kg` as a new name (an alias) for `crop`. It runs without an error, which is why it’s a sneaky mistake."},
      {t:"Two columns, crop and kg", why:"That needs a comma between them: `SELECT crop, kg`."},
      {t:"A syntax error", why:"It would be easier if it did. A name after a column is allowed in SQL: it renames the column."},
      {t:"One column of weights, named crop", why:"The first name is the column that’s read (crop); the second is only its new label."}
    ]},
    {id:"t3u9-l2-x9", after:1, type:"number", q:"How many rows does `SELECT name FROM members WHERE joined < 2022;` return? (The members joined in 2021, 2024, 2019, 2023, 2020 and 2025.) Work it out, then check in the SQL scratchpad.", answer:3, tol:0, unit:"rows", why:"Keep the years before 2022: 2021 (Ama), 2019 (Chen) and 2020 (Eitan). That’s 3 rows.", wrongs:[
      {v:6, tol:0, why:"That’s every member. WHERE drops the rows whose year is 2022 or later."},
      {v:2, tol:0, why:"Check the list again: 2021, 2019 and 2020 are all less than 2022."},
      {v:4, tol:0, why:"2023 is not less than 2022. `<` means strictly less than."}
    ]},
    {id:"t3u9-l2-x10", after:1, type:"match", q:"Match each condition to the members it keeps. (Ama joined in 2021, Bilal 2024, Chen 2019, Dana 2023, Eitan 2020, Fatou 2025.)", pairs:[
      ["joined > 2023","Bilal and Fatou","More than 2023: 2024 and 2025. 2023 itself is not kept."],
      ["joined >= 2023","Bilal, Dana and Fatou","At least 2023, so Dana’s 2023 is kept too."],
      ["joined = 2019","Chen only","Equal to 2019."],
      ["joined <> 2019","Everyone except Chen","`<>` (or `!=`) means “not equal to”."]
    ]},
    {id:"t3u9-l2-x11", after:1, type:"mcq", q:"Which query shows the **names** of members who joined **before 2021**?", options:[
      {t:"`SELECT name FROM members WHERE joined < 2021;`", ok:true, why:"Right. It keeps 2019 (Chen) and 2020 (Eitan), and shows only the name column."},
      {t:"`SELECT name FROM members WHERE joined <= 2021;`", why:"`<=` also keeps 2021, so Ama appears too. “Before 2021” leaves 2021 out."},
      {t:"`SELECT joined FROM members WHERE joined < 2021;`", why:"The right rows, but the wrong column: it shows the years, not the names."},
      {t:"`SELECT name FROM members WHERE joined > 2021;`", why:"`>` keeps the later years (2023, 2024, 2025). The question asks for earlier ones."}
    ]},
    {id:"t3u9-l2-x3", after:2, type:"spot", q:"This query should list the members on plot 3, but it fails. Tap the mistakes.", ask:"is a mistake", mono:true, parts:[
      {t:"SELECT name,", flag:false, why:"Fine: the first column, followed by a comma before the next one."}," ",
      {t:"joined,", flag:true, why:"A comma right before FROM. SQLite reports a syntax error near FROM. Remove the last comma."}," FROM ",
      {t:"member", flag:true, why:"The table is called `members`. SQLite would say “no such table: member”."}," WHERE ",
      {t:"plot_id = 3", flag:false, why:"Fine: a number needs no quotes."},";"
    ]}
   ],
   apply:{intro:"All of this works in the Data Lab on a phone or a computer. Press ▶ **Run** to see any query’s result before you press **Check**. The result shows the first 50 rows with a row count under it. A wide result scrolls sideways inside its box. Every Run starts from a fresh copy of the garden database.", tasks:[
     {t:"Solve the first two SQL challenges (works on a phone, about 10 minutes)", how:["In **Labs → Data Lab**, do **SELECT two columns** and **WHERE: only the beans**.","Before pressing Check, predict the result, then press ▶ Run and compare.","Read the explanation that appears when you pass. If you’re stuck, the **Hint** button gives a small clue before the full answer."]},
     {t:"Ask your own questions (works on a phone, about 15 minutes)", how:["In the SQL scratchpad, write a query for each question and run it. (a) The names and joining years of members who joined before 2022. (b) The crop and kg of every June harvest: `month = '2026-06'` (the month is text, so it needs quotes). (c) Every column of the plots in the South bed.","Compare your results with the answers below.","Then break one query on purpose: remove a quote, misspell a column, or add a comma before FROM. Read what “SQLite says”, and fix it."], write:"My three queries and their results…"}
   ], proof:"Two solved challenges, and your own results: (a) Ama 2021, Chen 2019, Eitan 2020; (b) beans 2.5, beans 1, kale 1.5; (c) plot 3 South 8 and plot 4 South 5."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “The Select Statement” (sections “Simple SQL queries using the Select statement” and “The WHERE clause”)"},{book:"swc", where:"Databases and SQL → “Selecting Data” and “Filtering”", note:"Software Carpentry’s SQL lesson, at swcarpentry.github.io/sql-novice-survey."}]
  },
  /* ===================== LESSON 3 · Combining conditions (new id t3u9-l6) ===================== */
  {id:"t3u9-l6", title:"Combining conditions: AND, OR, IN, BETWEEN, LIKE", minutes:85,
   hook:{q:"Fatou wants the beans and kale harvests over 2 kg. She writes `WHERE crop = 'beans' OR crop = 'kale' AND kg > 2`. Does she get what she wanted?", options:["Yes, exactly those harvests","No: she also gets beans that weigh 2 kg or less","No: she gets only kale","No: SQLite stops with an error"], answer:1, reveal:"**No.** SQL works out `AND` before `OR`, just as multiplication comes before addition. So it reads her condition as “beans of any weight, or kale over 2 kg”, and the 1 kg beans slip in. Parentheses fix it. This lesson shows how to join conditions with AND, OR and NOT, three useful shortcuts (IN, BETWEEN and LIKE), and how to write text that contains an apostrophe."},
   goals:[
     "Join conditions with `AND`, `OR` and `NOT`, and use parentheses to control the order",
     "Use `IN`, `BETWEEN` and `LIKE` with `%` and `_`",
     "Write text that contains an apostrophe, and know what double quotes mean"
   ],
   learn:[
    {h:"AND, OR and NOT", body:[
      {lead:"One condition is often not enough. SQL joins conditions with three words."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice includes three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      {list:[
        "`AND` keeps a row only if **both** conditions are true.",
        "`OR` keeps a row if **at least one** condition is true.",
        "`NOT` turns a condition around: `NOT crop = 'beans'` keeps every row that isn’t beans."
      ]},
      {code:"SELECT crop, kg, month FROM harvests\nWHERE crop = 'tomatoes' AND kg >= 5;", lang:"sql", label:"Both must be true"},
      {code:"crop      kg   month\ntomatoes  8    2026-08\ntomatoes  5.5  2026-07", lang:"txt", label:"Output (2 rows)"},
      "There are three tomato harvests (4, 8 and 5.5 kg). The 4 kg one fails the second test, so two rows are left.",
      {code:"SELECT crop, kg FROM harvests\nWHERE crop = 'kale' OR crop = 'squash';", lang:"sql", label:"At least one must be true"},
      {code:"crop    kg\nkale    3.5\nsquash  10.5\nkale    1.5\nsquash  6.5", lang:"txt", label:"Output (4 rows)"},
      "Notice that each side of OR is a full condition. `WHERE crop = 'kale' OR 'squash'` is a common slip: it runs, but SQLite reads the text `'squash'` on its own as false, so you get only the kale.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In the SQL scratchpad, type this and run it. It asks for the members who joined between 2020 and 2023, counting both years:",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"SELECT name, joined FROM members\nWHERE joined >= 2020 AND joined <= 2023;", lang:"sql", label:"Type this"},
      {code:"name   joined\nAma    2021\nDana   2023\nEitan  2020", lang:"txt", label:"Output (3 rows)"},
      "Now change `AND` to `OR` and run it again. Expected: all 6 members, because every year is either at least 2020 or at most 2023. With OR, a wide condition keeps almost everything."
    ]},
    {h:"AND comes before OR", body:[
      "When a condition mixes AND and OR, SQL works out AND first. This is like 2 + 3 × 4, where the multiplication comes first. Here is Fatou’s query from the warm-up:",
      {code:"SELECT crop, kg FROM harvests\nWHERE crop = 'beans' OR crop = 'kale' AND kg > 2;", lang:"sql", label:"Fatou’s query"},
      {code:"crop   kg\nbeans  2.5\nbeans  1\nkale   3.5\nbeans  3", lang:"txt", label:"Output (4 rows)"},
      {fig:'<svg viewBox="0 0 340 280"><text x="12" y="20">What SQL reads</text><rect class="d-sage" x="12" y="32" width="120" height="44" rx="8" stroke-width="1.5"/><text x="72" y="52" text-anchor="middle">beans</text><text x="72" y="68" text-anchor="middle" class="s">any weight</text><text x="150" y="59" text-anchor="middle">OR</text><rect class="d-lup" x="168" y="32" width="160" height="44" rx="8" stroke-width="1.5"/><text x="248" y="52" text-anchor="middle">kale AND</text><text x="248" y="68" text-anchor="middle">over 2 kg</text><text x="12" y="100" class="s">4 rows: beans 2.5, beans 1, kale 3.5, beans 3</text><line class="d-soft" x1="12" y1="122" x2="328" y2="122" stroke-width="1"/><text x="12" y="150">With parentheses</text><rect class="d-gold" x="12" y="162" width="150" height="44" rx="8" stroke-width="1.5"/><text x="87" y="182" text-anchor="middle">( beans OR</text><text x="87" y="198" text-anchor="middle">kale )</text><text x="180" y="189" text-anchor="middle">AND</text><rect class="d-gold" x="198" y="162" width="130" height="44" rx="8" stroke-width="1.5"/><text x="263" y="189" text-anchor="middle">over 2 kg</text><text x="12" y="230" class="s">3 rows: beans 2.5, kale 3.5, beans 3</text><text x="12" y="256" class="s">The 1 kg beans are gone: the weight test</text><text x="12" y="272" class="s">now applies to both crops.</text></svg>', alt:"Top: what SQL reads. A box for beans, any weight, then OR, then a box for kale AND over 2 kg. Result: 4 rows including beans 1. Bottom: with parentheses. A box for beans OR kale, then AND, then a box for over 2 kg. Result: 3 rows, without the 1 kg beans.", cap:"AND binds more tightly than OR. Parentheses make the grouping you mean."},
      "Put parentheses around the part that belongs together, and it does what Fatou meant:",
      {code:"SELECT crop, kg FROM harvests\nWHERE (crop = 'beans' OR crop = 'kale') AND kg > 2;", lang:"sql", label:"With parentheses"},
      {code:"crop   kg\nbeans  2.5\nkale   3.5\nbeans  3", lang:"txt", label:"Output (3 rows)"},
      {tip:"Whenever a WHERE has both AND and OR, add parentheses, even if you think they aren’t needed. They cost nothing, and the next reader (often you) can see what you meant."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Type Fatou’s first query (without parentheses) and run it: 4 rows. Then add the two parentheses with the `(` and `)` keys and run it again: 3 rows. The 1 kg beans should be gone."
    ]},
    {h:"Shortcuts: IN and BETWEEN", body:[
      "Two shortcuts make common conditions shorter and easier to read.",
      "`IN` checks whether a value is **any of a list**. `crop IN ('beans', 'kale')` means the same as `crop = 'beans' OR crop = 'kale'`. So Fatou could also write:",
      {code:"SELECT crop, kg FROM harvests\nWHERE crop IN ('beans', 'kale') AND kg > 2;", lang:"sql", label:"IN: any value in the list"},
      {code:"crop   kg\nbeans  2.5\nkale   3.5\nbeans  3", lang:"txt", label:"Output (3 rows)"},
      "`NOT IN` keeps the values that are not in the list: `crop NOT IN ('beans', 'tomatoes')` keeps kale and squash.",
      "`BETWEEN` checks a range and **includes both ends**: `kg BETWEEN 3 AND 6.5` means `kg >= 3 AND kg <= 6.5`.",
      {code:"SELECT crop, kg FROM harvests WHERE kg BETWEEN 3 AND 6.5;", lang:"sql", label:"BETWEEN: a range, both ends included"},
      {code:"crop      kg\ntomatoes  4\nkale      3.5\nbeans     3\ntomatoes  5.5\nsquash    6.5", lang:"txt", label:"Output (5 rows)"},
      "The 3 kg beans and the 6.5 kg squash are both kept. Comparisons also work on text in the ISO form `2026-08`, because it sorts in date order: `month >= '2026-08'` finds the August and September harvests. This is one more reason for Unit 2’s ISO dates."
    ]},
    {h:"Patterns with LIKE", body:[
      "`LIKE` compares text with a **pattern**. Two characters have special meanings inside the pattern:",
      {list:[
        "`%` stands for any number of characters, including none. `'to%'` means “starts with to”. `'%a'` means “ends with a”. `'%n%'` means “has an n somewhere”.",
        "`_` (underscore) stands for exactly one character. `'_a%'` means “the second letter is a”."
      ]},
      {code:"SELECT name FROM members WHERE name LIKE '%a';", lang:"sql", label:"Names that end with a"},
      {code:"name\nAma\nDana", lang:"txt", label:"Output (2 rows)"},
      "In SQLite, `LIKE` ignores the difference between capital and small letters for the 26 English letters, so `LIKE 'b%'` finds Bilal. Plain `=` doesn’t ignore capitals. Other database systems differ here (Lesson 11).",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Type this and run it. Predict first: which names have a lowercase **a** as their second letter?",
      {code:"SELECT name FROM members WHERE name LIKE '_a%';", lang:"sql", label:"Type this"},
      {code:"name\nDana\nFatou", lang:"txt", label:"Output (2 rows)"},
      "Dana and Fatou: D-**a** and F-**a**. Now change the pattern to `'%n%'` (an n anywhere). Expected: Chen, Dana and Eitan. The `%` and `_` keys are in the row under the box."
    ]},
    {h:"Quotes inside text", body:[
      "What if the text itself contains an apostrophe, like O’Neill or Kofi’s? A single quote inside single quotes ends the text early, and the rest is nonsense to SQL. (`AS label` in these two queries only gives the result column a name; Lesson 4 explains it.)",
      {code:"SELECT 'Kofi's plot' AS label;", lang:"sql", label:"An apostrophe inside the text"},
      {code:"SQLite says: near \"plot\": syntax error", lang:"txt", label:"Output (an error)"},
      "SQLite read `'Kofi'` as the whole text. The rest made no sense to it, so it stopped near the word plot. To put an apostrophe inside SQL text, **type it twice**: `'Kofi''s plot'`.",
      {code:"SELECT 'Kofi''s plot' AS label;", lang:"sql", label:"Two apostrophes make one"},
      {code:"label\nKofi's plot", lang:"txt", label:"Output (1 row)"},
      "Standard SQL also has **double quotes**, for a different job: they mark the **name** of a table or column, which you need only for awkward names such as `\"plot size\"` (with a space). SQLite bends this rule. If text in double quotes doesn’t match any column, SQLite treats it as text, so `WHERE crop = \"beans\"` works in the Data Lab. PostgreSQL, another common database system, refused the same query in our test: “column \"beans\" does not exist”. Worse, a misspelled column name in double quotes gives no error in SQLite: `SELECT \"crops\" FROM harvests` returned the word crops on every row. SQLite’s own documentation calls this a “misfeature”.",
      {key:"Single quotes for text, always. Double quotes only for names that need them."}
    ]}
   ],
   try:[
    {id:"t3u9-l2-x2", after:0, type:"number", q:"How many rows does this query return on the garden database? `SELECT * FROM harvests WHERE kg >= 3 AND kg <= 6.5;` (The weights are 2.5, 4, 1, 3.5, 8, 3, 10.5, 1.5, 5.5 and 6.5.)", answer:5, tol:0, unit:"rows", why:"Keep weights from 3 up to 6.5, including both ends: 4, 3.5, 3, 5.5 and 6.5. That’s 5 rows. `kg BETWEEN 3 AND 6.5` means exactly the same.", wrongs:[
      {v:3, tol:0, why:"That’s the count with `>` and `<`, which leaves out the 3 kg and 6.5 kg harvests. `>=` and `<=` include the end values."},
      {v:7, tol:0, why:"That counts every harvest of at least 3 kg. The `AND kg <= 6.5` part also removes the 8 kg and 10.5 kg harvests."},
      {v:10, tol:0, why:"That’s every harvest. WHERE removes the rows that fail the test."}
    ]},
    {id:"t3u9-l2-x5", after:1, type:"mcq", q:"Fatou’s query `WHERE crop = 'beans' OR crop = 'kale' AND kg > 2` returned 4 rows, including a 1 kg harvest of beans. Why?", options:[
      {t:"AND is worked out before OR", ok:true, why:"Right. So it means “beans of any weight, or kale over 2 kg”. Parentheses fix it: `(crop = 'beans' OR crop = 'kale') AND kg > 2`, or use `crop IN ('beans', 'kale') AND kg > 2`."},
      {t:"OR is worked out first, so the weight rule applies to beans only", why:"It’s the other way around: AND binds more tightly than OR, so the weight test belongs to the kale part only."},
      {t:"SQLite ignores the second condition when there are three", why:"SQLite applies every condition; the issue is how they group."},
      {t:"The text needs double quotes", why:"Single quotes are right for text. Quotes have nothing to do with the extra row."}
    ]},
    {id:"t3u9-l2-x6", after:3, type:"match", q:"Match each condition to what it keeps.", pairs:[
      ["crop <> 'beans'","Every crop except beans","`<>` (or `!=`) means “not equal to”. On the garden data it keeps 7 rows."],
      ["crop LIKE 'to%'","Crops whose name starts with “to”","`%` stands for any run of characters after “to”, so it matches tomatoes."],
      ["kg BETWEEN 3 AND 5","Weights from 3 to 5, both ends included","BETWEEN includes both ends."],
      ["crop IN ('kale', 'squash')","Kale or squash","IN checks whether the value is any of the listed ones."]
    ]},
    {id:"t3u9-l6-x1", after:3, type:"number", q:"The members are Ama, Bilal, Chen, Dana, Eitan and Fatou. How many rows does `SELECT name FROM members WHERE name LIKE '%n%';` return? Work it out, then run it to check.", answer:3, tol:0, unit:"rows", why:"`'%n%'` means “an n anywhere”. Chen, Dana and Eitan each have an n. That’s 3.", wrongs:[
      {v:2, tol:0, why:"That counts only the names that end in n (Chen and Eitan). With `%` on both sides the n can be anywhere, so Dana counts too."},
      {v:6, tol:0, why:"LIKE keeps only the names that fit the pattern. Ama, Bilal and Fatou have no n."}
    ]},
    {id:"t3u9-l6-x2", after:4, type:"mcq", q:"Hana needs to find the member called `Kofi's Garden Group` in a table. Which condition works in SQL?", options:[
      {t:"`WHERE name = 'Kofi''s Garden Group'`", ok:true, why:"Right. Two apostrophes in a row inside single quotes stand for one apostrophe."},
      {t:"`WHERE name = 'Kofi's Garden Group'`", why:"The apostrophe in Kofi’s ends the text early, and SQLite reports a syntax error near the next word."},
      {t:"`WHERE name = Kofi's Garden Group`", why:"Without quotes around it, SQL tries to read the text as names and keywords. Text always needs single quotes."},
      {t:"`WHERE name = ‘Kofi’s Garden Group’`", why:"Curly quotes aren’t SQL quotes. SQLite would read them as part of a name and stop with an error."}
    ]}
   ],
   apply:{intro:"The Data Lab has no challenge for IN, BETWEEN or LIKE yet, so these tasks use the SQL scratchpad. Press ▶ Run and compare with the expected results below. Everything **works on a phone**.", tasks:[
     {t:"Three questions, three shortcuts (works on a phone, about 15 minutes)", how:["(a) Show the crop and kg of every harvest that isn’t beans or tomatoes. Use `NOT IN`.","(b) Show the names of members who joined from 2021 to 2024, counting both years. Use `BETWEEN`.","(c) Show the crop, kg and month of the kale and squash harvests from June 2026 or later. Use `IN` for the crops and `month >= '2026-06'`.","Check each result against the proof below."], write:"My three queries and their results…"},
     {t:"Find the mistake (works on a phone, about 5 minutes)", how:["Type `SELECT crop, kg FROM harvests WHERE crop = 'kale' OR 'squash';` and run it. How many rows do you get, and which crop is missing?","Fix it in two different ways: once with OR and a full second condition, once with IN. Both should give 4 rows."]}
   ], proof:"(a) kale 3.5, squash 10.5, kale 1.5, squash 6.5. (b) Ama 2021, Bilal 2024, Dana 2023. (c) squash 10.5 2026-08, kale 1.5 2026-06, squash 6.5 2026-09. The broken OR query returns only the 2 kale rows; both fixes return 4 rows."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “The Select Statement” (section “Using more complex logical expressions in the WHERE clause”)"},{book:"swc", where:"Databases and SQL → “Filtering”"}]
  },
  /* ===================== LESSON 4 · Sorting and the top few (new id t3u9-l7) ===================== */
  {id:"t3u9-l7", title:"Sorting and the top few: ORDER BY, LIMIT, DISTINCT", minutes:85,
   hook:{q:"You run `SELECT crop, kg FROM harvests LIMIT 3;` on the garden database. Which three harvests are you guaranteed to get?", options:["The three heaviest","The three lightest","The first three that were typed in","None in particular: without ORDER BY the order isn’t guaranteed"], answer:3, reveal:"**None in particular.** `LIMIT 3` keeps the first three rows of the result, but without `ORDER BY` a database may return rows in any order. SQLite’s documentation says the order is “undefined”. On this small table you’ll probably see the first three rows typed in, but nothing promises that. This lesson shows how to sort, how to keep the top few, how to list each value once, and how to name and calculate result columns."},
   goals:[
     "Sort a result with `ORDER BY`, `ASC` and `DESC`, using a second column to break ties",
     "Answer “top 3” questions with `ORDER BY … LIMIT`, and use `OFFSET`",
     "List each value once with `DISTINCT`",
     "Name and calculate result columns with `AS`, and give the order in which a query’s parts run"
   ],
   learn:[
    {h:"ORDER BY: sort the result", body:[
      {lead:"Without ORDER BY, the rows of a result come in no promised order. ORDER BY sorts them."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice includes three Your turn tasks, two Lab challenges, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      {code:"SELECT name, joined FROM members\nORDER BY joined DESC;", lang:"sql", label:"Newest members first"},
      {code:"name   joined\nFatou  2025\nBilal  2024\nDana   2023\nAma    2021\nEitan  2020\nChen   2019", lang:"txt", label:"Output (6 rows)"},
      {list:[
        "`ORDER BY joined` sorts by the joined column. It comes after FROM (and after WHERE, if there is one).",
        "`ASC` (ascending: smallest first, A to Z, oldest date first) is the default, so you rarely type it.",
        "`DESC` (descending) reverses it: largest first, Z to A, newest first."
      ]},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In the SQL scratchpad, type this and run it. Predict first: who comes first?",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"SELECT name, joined FROM members\nORDER BY joined;", lang:"sql", label:"Type this"},
      {code:"name   joined\nChen   2019\nEitan  2020\nAma    2021\nDana   2023\nBilal  2024\nFatou  2025", lang:"txt", label:"Output (6 rows)"},
      "Now sort by `name` instead: expected Ama, Bilal, Chen, Dana, Eitan, Fatou. Then try `ORDER BY name DESC`: Fatou comes first.",
      {lab:"dl-sql-order", t:"Lab challenge “ORDER BY: newest members first” (works on a phone)"}
    ]},
    {h:"Sorting by two columns, and where NULL goes", body:[
      "You can sort by several columns. The second one only breaks ties in the first. `ORDER BY crop, kg DESC` puts the crops in A to Z order and, within each crop, the heaviest harvest first:",
      {code:"SELECT crop, kg FROM harvests\nORDER BY crop, kg DESC;", lang:"sql", label:"Two sort columns"},
      {code:"crop      kg\nbeans     3\nbeans     2.5\nbeans     1\nkale      3.5\nkale      1.5\nsquash    10.5\nsquash    6.5\ntomatoes  8\ntomatoes  5.5\ntomatoes  4", lang:"txt", label:"Output (10 rows)"},
      "Where do missing values go? SQLite treats NULL as smaller than any value, so `ORDER BY plot_id` puts Eitan (NULL) first. Other systems differ (Lesson 11).",
      {key:"Without ORDER BY, row order is not part of the answer. If order matters, sort."}
    ]},
    {h:"LIMIT: keep the first few", body:[
      "`LIMIT 3` keeps the first three rows **of the result**. After ORDER BY, that means the top three:",
      {code:"SELECT crop, kg FROM harvests\nORDER BY kg DESC\nLIMIT 3;", lang:"sql", label:"The three heaviest harvests"},
      {code:"crop      kg\nsquash    10.5\ntomatoes  8\nsquash    6.5", lang:"txt", label:"Output (3 rows)"},
      "LIMIT is always written at the very end. Put it before ORDER BY and SQLite can’t read the query:",
      {code:"SQLite says: near \"ORDER\": syntax error", lang:"txt", label:"Output (an error)"},
      "`OFFSET` skips rows first. `LIMIT 3 OFFSET 3` skips three rows and shows the next three. Websites use this for “page 2” of a list:",
      {code:"SELECT crop, kg FROM harvests\nORDER BY kg DESC\nLIMIT 3 OFFSET 3;", lang:"sql", label:"The 4th to 6th heaviest"},
      {code:"crop      kg\ntomatoes  5.5\ntomatoes  4\nkale      3.5", lang:"txt", label:"Output (3 rows)"},
      "If two rows tie at the cut-off, which one makes the list is undefined. When ties are possible, add a second sort column, such as `ORDER BY kg DESC, crop`.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Which were the two heaviest tomato harvests? Type this and run it:",
      {code:"SELECT kg FROM harvests\nWHERE crop = 'tomatoes'\nORDER BY kg DESC\nLIMIT 2;", lang:"sql", label:"Type this"},
      {code:"kg\n8\n5.5", lang:"txt", label:"Output (2 rows)"},
      "Now delete the `ORDER BY kg DESC` line and run it again. You get two tomato harvests, but not the two heaviest. Put the line back.",
      {lab:"dl-sql-limit", t:"Lab challenge “The three biggest harvests” (works on a phone)"}
    ]},
    {h:"DISTINCT: each value once", body:[
      "Which crops does the garden grow? `SELECT crop FROM harvests` would show 10 rows with repeats. `DISTINCT` removes repeated rows:",
      {code:"SELECT DISTINCT crop FROM harvests;", lang:"sql", label:"Each crop once"},
      {code:"crop\nbeans\ntomatoes\nkale\nsquash", lang:"txt", label:"Output (4 rows)"},
      "The crops come in the order SQLite met them, which is not a promise. Add `ORDER BY crop` for A to Z: beans, kale, squash, tomatoes.",
      "DISTINCT works on whole rows. `SELECT DISTINCT crop, month` keeps each **pair** once: beans in June and beans in July are two different rows. On the garden data it gives 8 rows."
    ]},
    {h:"AS and calculations", body:[
      "`AS` gives a result column a new heading. This is called an **alias**. SELECT can also calculate, with `+`, `-`, `*` (times) and `/` (divided by):",
      {code:"SELECT crop, kg * 1000 AS grams\nFROM harvests\nWHERE crop = 'kale';", lang:"sql", label:"Kilograms to grams"},
      {code:"crop  grams\nkale  3500\nkale  1500", lang:"txt", label:"Output (2 rows)"},
      "Without `AS grams`, the heading would be `kg * 1000`. The calculation happens on each row, and the stored data doesn’t change. You can also sort by an alias: `ORDER BY grams`.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "How many years has each member been in the club, by the end of 2026? Type this and run it:",
      {code:"SELECT name, 2026 - joined AS years\nFROM members\nORDER BY years DESC;", lang:"sql", label:"Type this"},
      {code:"name   years\nChen   7\nEitan  6\nAma    5\nDana   3\nBilal  2\nFatou  1", lang:"txt", label:"Output (6 rows)"},
      "Now add `LIMIT 1` at the end. Expected: only Chen, 7. Then list each month that had a harvest, in order, with `SELECT DISTINCT month FROM harvests ORDER BY month;`. Expected: 5 rows, from 2026-05 to 2026-09."
    ]},
    {h:"The order you write, and the order it runs", body:[
      "You now know five parts of a query. They must be written in a fixed order: SELECT, FROM, WHERE, ORDER BY, LIMIT. The database doesn’t carry them out in that order, though:",
      {fig:'<svg viewBox="0 0 340 262"><defs><marker id="t3u9o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="80" y="20" text-anchor="middle">You write</text><text x="260" y="20" text-anchor="middle">It runs</text><rect class="d-panel" x="10" y="32" width="140" height="34" rx="8" stroke-width="1.5"/><text x="20" y="54" class="mono">SELECT crop, kg</text><rect class="d-panel" x="10" y="78" width="140" height="34" rx="8" stroke-width="1.5"/><text x="20" y="100" class="mono">FROM harvests</text><rect class="d-panel" x="10" y="124" width="140" height="34" rx="8" stroke-width="1.5"/><text x="20" y="146" class="mono">WHERE kg > 3</text><rect class="d-panel" x="10" y="170" width="140" height="34" rx="8" stroke-width="1.5"/><text x="20" y="192" class="mono">ORDER BY kg</text><rect class="d-panel" x="10" y="216" width="140" height="34" rx="8" stroke-width="1.5"/><text x="20" y="238" class="mono">LIMIT 3</text><rect class="d-lup" x="190" y="32" width="140" height="34" rx="8" stroke-width="1.5"/><text x="200" y="54">1 FROM: table</text><rect class="d-lup" x="190" y="78" width="140" height="34" rx="8" stroke-width="1.5"/><text x="200" y="100">2 WHERE: rows</text><rect class="d-gold" x="190" y="124" width="140" height="34" rx="8" stroke-width="1.5"/><text x="200" y="146">3 SELECT: columns</text><rect class="d-sage" x="190" y="170" width="140" height="34" rx="8" stroke-width="1.5"/><text x="200" y="192">4 ORDER BY: sort</text><rect class="d-sage" x="190" y="216" width="140" height="34" rx="8" stroke-width="1.5"/><text x="200" y="238">5 LIMIT: cut</text><path class="d-soft" d="M150,49 L190,141" stroke-width="1.5" marker-end="url(#t3u9o)"/><path class="d-soft" d="M150,95 L190,49" stroke-width="1.5" marker-end="url(#t3u9o)"/><path class="d-soft" d="M150,141 L190,95" stroke-width="1.5" marker-end="url(#t3u9o)"/><path class="d-soft" d="M150,187 L190,187" stroke-width="1.5" marker-end="url(#t3u9o)"/><path class="d-soft" d="M150,233 L190,233" stroke-width="1.5" marker-end="url(#t3u9o)"/></svg>', alt:"Left column, the order you write: SELECT, FROM, WHERE, ORDER BY, LIMIT. Right column, the order it runs: 1 FROM picks the table, 2 WHERE keeps rows, 3 SELECT chooses columns, 4 ORDER BY sorts, 5 LIMIT cuts. Lines connect each written clause to its step; SELECT moves from first to third.", cap:"Written order on the left, running order on the right. SELECT is written first but works third. LIMIT is written last and works last."},
      "So the database first finds the table. Then it throws away rows that fail the WHERE test. Then it keeps the chosen columns and works out any calculations, then sorts, and only then cuts the result to the first few rows. That explains the rules you met in this lesson:",
      {list:[
        "A top-3 list only makes sense once the rows are sorted, so LIMIT works last.",
        "ORDER BY can use an alias made in SELECT (`ORDER BY years`), because SELECT has already run.",
        "WHERE runs before SELECT, so in most systems WHERE can’t use an alias made in SELECT. PostgreSQL refused `WHERE years > 5` in our test. SQLite allows it, but repeating the calculation works everywhere: `WHERE 2026 - joined > 5`."
      ]},
      "Lesson 5 adds two more steps to this picture. Other database systems write a few of these parts differently. For example, Microsoft SQL Server writes `SELECT TOP 3` instead of `LIMIT 3`. Lesson 11 lists the differences that surprise people most."
    ]}
   ],
   try:[
    {id:"t3u9-l7-x1", after:0, type:"order", q:"Put the rows of `SELECT name FROM members ORDER BY joined;` in the order they appear. (Ama joined in 2021, Bilal 2024, Chen 2019, Dana 2023, Eitan 2020, Fatou 2025.)", items:[
      {t:"Chen", why:"2019 is the smallest year, and ASC (the default) puts the smallest first."},
      {t:"Eitan", why:"2020 comes next."},
      {t:"Ama", why:"2021."},
      {t:"Dana", why:"2023."},
      {t:"Bilal", why:"2024."},
      {t:"Fatou", why:"2025 is the largest, so she is last in ascending order."}
    ]},
    {id:"t3u9-l2-x7", after:1, type:"mcq", q:"In SQLite, `SELECT name, plot_id FROM members ORDER BY plot_id;` puts Eitan (whose plot_id is NULL) where?", options:[
      {t:"First", ok:true, why:"Right. SQLite treats NULL as smaller than every value, so NULLs come first in ascending order. Some other systems put them last (Lesson 11)."},
      {t:"Last", why:"Some other systems do that. SQLite sorts NULL as the smallest value, so it comes first in ascending order."},
      {t:"He’s left out of the result", why:"ORDER BY only sorts; it never removes rows. All six members appear."},
      {t:"The query fails because of the NULL", why:"Sorting a column with NULLs is fine; the NULLs just have to go somewhere."}
    ]},
    {id:"t3u9-l7-x3", after:3, type:"number", q:"The plots table has 5 rows: North, North, South, South and East. How many rows does `SELECT DISTINCT bed FROM plots;` return?", answer:3, tol:0, unit:"rows", why:"DISTINCT keeps each value once: North, South and East. That’s 3.", wrongs:[
      {v:5, tol:0, why:"That’s every plot. DISTINCT removes the repeated North and South rows."},
      {v:2, tol:0, why:"Count again: North, South and East are three different beds."}
    ]},
    {id:"t3u9-l7-x2", after:4, type:"mcq", q:"What does `SELECT crop, kg * 1000 AS grams FROM harvests WHERE crop = 'kale';` show?", options:[
      {t:"Two columns, crop and grams, with kale 3500 and kale 1500", ok:true, why:"Right. `kg * 1000` is worked out on each kale row, and `AS grams` names the new column."},
      {t:"Two columns, crop and kg, with the weights changed in the table", why:"SELECT never changes the stored data. The calculation exists only in the result, under the heading grams."},
      {t:"One column called grams", why:"The query lists two things after SELECT: crop, and the calculation. So there are two columns."},
      {t:"An error, because grams isn’t a column", why:"`AS` makes a new heading. It doesn’t need to be an existing column."}
    ]},
    {id:"t3u9-l2-x4", after:5, type:"order", q:"Put these clauses in the order you must **write** them in a query.", items:[
      {t:"SELECT crop, kg", why:"A query starts with SELECT and the columns."},
      {t:"FROM harvests", why:"Then the table."},
      {t:"WHERE month = '2026-07'", why:"Then the row filter."},
      {t:"ORDER BY kg DESC", why:"Then the sorting."},
      {t:"LIMIT 2", why:"LIMIT is written last (and also runs last)."}
    ]},
    {id:"t3u9-l2-x8", after:5, type:"explain", q:"Explain why `SELECT crop, kg FROM harvests ORDER BY kg DESC LIMIT 3;` returns the three heaviest harvests, and why `LIMIT` has to come after `ORDER BY`.", hint:"The order clauses are written in isn’t the order they run in.", model:"The database doesn’t run clauses in the order they’re written. It first finds the table (FROM), keeps rows that pass any WHERE, chooses the columns (SELECT), sorts them (ORDER BY) and only then cuts the result (LIMIT). So `LIMIT 3` keeps the top three of the sorted list: squash 10.5, tomatoes 8 and squash 6.5. Cutting before sorting would just keep three arbitrary rows, because without ORDER BY row order is undefined. That’s why SQL requires LIMIT after ORDER BY.", points:["Gives the running order: FROM, WHERE, SELECT, ORDER BY, LIMIT", "Says LIMIT cuts the already sorted result", "Explains that without sorting, row order is undefined", "Names the three heaviest harvests (or says the top three by weight)"]}
   ],
   apply:{intro:"Both tasks work on a phone, in the Data Lab.", tasks:[
     {t:"Solve the sorting challenges (works on a phone, about 10 minutes)", how:["In **Labs → Data Lab**, do **ORDER BY: newest members first** and **The three biggest harvests**.","Press ▶ Run before Check, and compare the order of the rows with what you expected."]},
     {t:"Top lists of your own (works on a phone, about 15 minutes)", how:["In the SQL scratchpad, write and run three queries. (a) The two lightest harvests, showing crop and kg. (b) Each bed once, A to Z (use `DISTINCT`). (c) The crop of each harvest from July 2026, heaviest first, with the weight in grams as a second column called grams.","Compare with the proof below.","Then make one mistake on purpose: put `LIMIT` before `ORDER BY`, and read the error."], write:"My three queries and their results…"}
   ], proof:"Two solved challenges. (a) beans 1, kale 1.5; (b) East, North, South; (c) tomatoes 5500, tomatoes 4000, beans 3000."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “The Select Statement” (section “Sorting results”)"},{book:"swc", where:"Databases and SQL → “Sorting and Removing Duplicates” and “Calculating New Values”"}]
  },
  /* ===================== LESSON 5 · Counting and grouping ===================== */
  {id:"t3u9-l3", title:"Counting and grouping: COUNT, SUM, GROUP BY, HAVING", minutes:85,
   hook:{q:"The harvests table has 10 rows and four different crops. How many rows does `SELECT crop, SUM(kg) FROM harvests GROUP BY crop;` return?", options:["1","4","10","An error: SUM needs a WHERE"], answer:1, reveal:"**4.** `GROUP BY crop` puts the rows into one group per crop, and `SUM(kg)` adds up the weights inside each group. Four crops, four rows. This lesson shows how to summarize a whole table, how to summarize each group, and how to keep only the groups you want."},
   goals:[
     "Summarize a whole table with `COUNT`, `SUM`, `AVG`, `MIN` and `MAX`",
     "Use `GROUP BY` to get one summary row per group, following the GROUP BY rule",
     "Choose `WHERE` or `HAVING` correctly, and read the “misuse of aggregate” error"
   ],
   learn:[
    {h:"Aggregates: many rows in, one row out", body:[
      {lead:"So far every query returned one result row per stored row. Aggregate functions do the opposite: they turn many rows into one answer."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice includes three Your turn tasks, four Lab challenges, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      {code:"SELECT COUNT(*), SUM(kg), AVG(kg), MIN(kg), MAX(kg)\nFROM harvests;", lang:"sql", label:"Five summaries of the harvests"},
      {code:"COUNT(*)  SUM(kg)  AVG(kg)  MIN(kg)  MAX(kg)\n10        46       4.6      1        10.5", lang:"txt", label:"Output (1 row)"},
      "An [[aggregate-function]] takes a whole column and returns one value. `COUNT(*)` counts rows. `SUM` adds the values. `AVG` gives the mean (the sum divided by the count). `MIN` and `MAX` give the smallest and largest. Ten harvests weighed 46 kg in total, 4.6 kg on average.",
      "Use `AS` (Lesson 4) for readable headings, and `ROUND(value, digits)` to round a result: `ROUND(AVG(kg), 2)` rounds the average to 2 decimal places."
    ]},
    {h:"Counting after a WHERE filter", body:[
      "Aggregates work on whatever is left after WHERE. How many harvests weighed more than 3 kg?",
      {code:"SELECT COUNT(*) FROM harvests WHERE kg > 3;", lang:"sql", label:"Count after filtering"},
      {code:"COUNT(*)\n6", lang:"txt", label:"Output (1 row)"},
      "With `kg >= 3` it would be 7, because one harvest of beans weighed exactly 3 kg.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In the SQL scratchpad, type this and run it. It counts the beans harvests and adds up their weight:",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"SELECT COUNT(*), SUM(kg) FROM harvests\nWHERE crop = 'beans';", lang:"sql", label:"Type this"},
      {code:"COUNT(*)  SUM(kg)\n3         6.5", lang:"txt", label:"Output (1 row)"},
      "Now add `, ROUND(AVG(kg), 2) AS avg_kg` after `SUM(kg)`. Expected third column: avg_kg 2.17 (6.5 ÷ 3 = 2.1666…).",
      {lab:"dl-sql-count", t:"Lab challenge “COUNT: how many big harvests?” (works on a phone)"}
    ]},
    {h:"GROUP BY: one answer per group", body:[
      "Usually you want a summary **per something**: per crop, per bed, per month. [[group-by-sql|GROUP BY]] puts the rows into groups that share a value. Each aggregate then runs once per group.",
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="t3u9g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="12" y="20" class="s">1. ten rows from harvests</text><rect class="d-sage" x="12" y="30" width="150" height="22" rx="5"/><text x="22" y="46">beans 2.5</text><rect class="d-rose" x="178" y="30" width="150" height="22" rx="5"/><text x="188" y="46">tomatoes 4</text><rect class="d-sage" x="12" y="56" width="150" height="22" rx="5"/><text x="22" y="72">beans 1</text><rect class="d-lup" x="178" y="56" width="150" height="22" rx="5"/><text x="188" y="72">kale 3.5</text><rect class="d-rose" x="12" y="82" width="150" height="22" rx="5"/><text x="22" y="98">tomatoes 8</text><rect class="d-sage" x="178" y="82" width="150" height="22" rx="5"/><text x="188" y="98">beans 3</text><rect class="d-gold" x="12" y="108" width="150" height="22" rx="5"/><text x="22" y="124">squash 10.5</text><rect class="d-lup" x="178" y="108" width="150" height="22" rx="5"/><text x="188" y="124">kale 1.5</text><rect class="d-rose" x="12" y="134" width="150" height="22" rx="5"/><text x="22" y="150">tomatoes 5.5</text><rect class="d-gold" x="178" y="134" width="150" height="22" rx="5"/><text x="188" y="150">squash 6.5</text><path class="d-ink" d="M170,162 V184" stroke-width="2" marker-end="url(#t3u9g)"/><text x="12" y="202" class="s">2. GROUP BY crop: one pile per crop</text><rect class="d-sage" x="12" y="210" width="154" height="40" rx="6" stroke-width="1.5"/><text x="22" y="226">beans</text><text x="22" y="243" class="s">2.5 · 1 · 3</text><rect class="d-lup" x="174" y="210" width="154" height="40" rx="6" stroke-width="1.5"/><text x="184" y="226">kale</text><text x="184" y="243" class="s">3.5 · 1.5</text><rect class="d-gold" x="12" y="256" width="154" height="40" rx="6" stroke-width="1.5"/><text x="22" y="272">squash</text><text x="22" y="289" class="s">10.5 · 6.5</text><rect class="d-rose" x="174" y="256" width="154" height="40" rx="6" stroke-width="1.5"/><text x="184" y="272">tomatoes</text><text x="184" y="289" class="s">4 · 8 · 5.5</text><path class="d-ink" d="M170,302 V324" stroke-width="2" marker-end="url(#t3u9g)"/><text x="12" y="340" class="s">3. SUM(kg) for each pile: one row each</text><rect class="d-sage" x="12" y="348" width="154" height="24" rx="5" stroke-width="2"/><text x="22" y="365">beans 6.5</text><rect class="d-lup" x="174" y="348" width="154" height="24" rx="5" stroke-width="2"/><text x="184" y="365">kale 5</text><rect class="d-gold" x="12" y="376" width="154" height="24" rx="5" stroke-width="2"/><text x="22" y="393">squash 17</text><rect class="d-rose" x="174" y="376" width="154" height="24" rx="5" stroke-width="2"/><text x="184" y="393">tomatoes 17.5</text></svg>', alt:"Ten harvest rows, colored by crop, are put into four piles (beans 2.5, 1 and 3; kale 3.5 and 1.5; squash 10.5 and 6.5; tomatoes 4, 8 and 5.5). SUM then turns each pile into one row: beans 6.5, kale 5, squash 17, tomatoes 17.5.", cap:"GROUP BY in three steps: split the rows into groups, run the aggregate on each group, combine the answers into a result with one row per group."},
      {code:"SELECT crop, COUNT(*) AS n, SUM(kg) AS total_kg\nFROM harvests\nGROUP BY crop\nORDER BY total_kg DESC;", lang:"sql", label:"Count and total per crop"},
      {code:"crop      n  total_kg\ntomatoes  3  17.5\nsquash    2  17\nbeans     3  6.5\nkale      2  5", lang:"txt", label:"Output (4 rows)"},
      {key:"The GROUP BY rule: every column in SELECT must either be listed in GROUP BY or be inside an aggregate. Each result row stands for a whole group, so a plain column needs one value per group."},
      "SQLite doesn’t check the rule. `SELECT crop, month, SUM(kg) FROM harvests GROUP BY crop` runs, and shows one month per crop, taken from a single row. It showed beans with 2026-06, although beans were also harvested in July. PostgreSQL refused the same query in our test: “column \"harvests.month\" must appear in the GROUP BY clause or be used in an aggregate function”. If SQLite lets you break the rule, treat it as a mistake in your query.",
      {ex:"Question: how many plots, and how much area, does each bed have?\n\nSELECT bed, COUNT(*) AS plots, SUM(size_m2) AS area\nFROM plots\nGROUP BY bed;\n\nbed    plots  area\nEast   1      10\nNorth  2      10\nSouth  2      13", mono:true, label:"Worked example"},
      "Read it group by group. The North bed holds plots 1 and 2 (6 + 4 = 10 m²). The South bed holds plots 3 and 4 (8 + 5 = 13 m²). The East bed has only plot 5 (10 m²). North and East have the same area but different numbers of plots. One query gives two summaries, and each row of the result stands for a whole bed.",
      "You can group by more than one column. `GROUP BY crop, month` gives one row for each crop in each month: 8 rows on the garden data, such as beans 2026-06 with 3.5 kg.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "How many harvests were there in each month? Type this and run it:",
      {code:"SELECT month, COUNT(*) AS harvests\nFROM harvests\nGROUP BY month\nORDER BY month;", lang:"sql", label:"Type this"},
      {code:"month    harvests\n2026-05  1\n2026-06  3\n2026-07  3\n2026-08  2\n2026-09  1", lang:"txt", label:"Output (5 rows)"},
      "Now change `COUNT(*) AS harvests` to `SUM(kg) AS kg`. Expected: 3.5, 5, 12.5, 18.5 and 6.5. August (2026-08) was the heaviest month.",
      {lab:"dl-sql-groupby", t:"Lab challenge “GROUP BY: total per crop” (works on a phone)"}
    ]},
    {h:"WHERE or HAVING?", body:[
      "Which crops totaled more than 10 kg? The obvious attempt fails:",
      {code:"SELECT crop, SUM(kg) FROM harvests\nWHERE SUM(kg) > 10\nGROUP BY crop;", lang:"sql", label:"This fails"},
      {code:"SQLite says: misuse of aggregate: SUM()", lang:"txt", label:"Output (an error)"},
      "An aggregate is in the wrong place. WHERE looks at single rows **before** the groups exist, so there’s no total for it to test. [[having-sql|HAVING]] is the filter that runs **after** grouping. It is written after GROUP BY:",
      {code:"SELECT crop, SUM(kg)\nFROM harvests\nGROUP BY crop\nHAVING SUM(kg) > 10;", lang:"sql", label:"HAVING filters groups"},
      {code:"crop      SUM(kg)\nsquash    17\ntomatoes  17.5", lang:"txt", label:"Output (2 rows)"},
      "The running order from Lesson 4 now has two more steps: **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT**. You can use both filters in one query. Which crops had at least two harvests heavier than 3 kg?",
      {code:"SELECT crop, COUNT(*) AS big\nFROM harvests\nWHERE kg > 3\nGROUP BY crop\nHAVING COUNT(*) >= 2;", lang:"sql", label:"WHERE and HAVING together"},
      {code:"crop      big\nsquash    2\ntomatoes  3", lang:"txt", label:"Output (2 rows)"},
      "WHERE first drops the light harvests. GROUP BY puts the rest into piles. HAVING keeps the piles of 2 or more.",
      {tip:"SQLite also lets HAVING use an alias made in SELECT: `SUM(kg) AS total … HAVING total > 10` works, and the Data Carpentry lesson uses this style. PostgreSQL rejected it in our test (“column \"total\" does not exist”). Repeating `SUM(kg)` works everywhere."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Go back to your query from Your turn 2 (harvests per month, with `COUNT(*) AS harvests`). Add one line before `ORDER BY month`:",
      {code:"SELECT month, COUNT(*) AS harvests\nFROM harvests\nGROUP BY month\nHAVING COUNT(*) > 2\nORDER BY month;", lang:"sql", label:"Type this"},
      {code:"month    harvests\n2026-06  3\n2026-07  3", lang:"txt", label:"Output (2 rows)"},
      "Now move the condition into WHERE (`WHERE COUNT(*) > 2`, before GROUP BY) and run it. Read the error: “misuse of aggregate: COUNT()”. Move it back.",
      {lab:"dl-sql-having", t:"Lab challenge “HAVING: crops over 10 kg” (works on a phone)"}
    ]},
    {h:"Reading error messages", body:[
      "When a query fails, SQLite names the problem. The Data Lab shows the message after “SQLite says:”, with a plain-language note. The common ones:",
      {table:[["SQLite says","Usual cause"],["no such column: beans","Text without quotes, or a misspelled column name"],["no such table: harvest","A misspelled table name"],["near \"FROM\": syntax error","Something wrong just before FROM, often a stray comma"],["unrecognized token","A quote that was opened but never closed"],["misuse of aggregate: COUNT()","An aggregate in WHERE; use HAVING after GROUP BY"],["ambiguous column name: id","Two joined tables share a column name (Lesson 7)"]]},
      "Read the message, look just before the word it quotes, and change one thing at a time. The next challenge starts with a broken query. Run it first, read the error, then fix it.",
      {lab:"dl-sql-fix", t:"Lab challenge “Fix the query” (works on a phone)"}
    ]}
   ],
   try:[
    {id:"t3u9-l3-x1", after:1, type:"number", q:"`SELECT COUNT(*) FROM harvests WHERE kg > 3;` What does it return on the garden database? (Weights: 2.5, 4, 1, 3.5, 8, 3, 10.5, 1.5, 5.5, 6.5.)", answer:6, tol:0, unit:"harvests", why:"More than 3 means 3 itself doesn’t count: 4, 3.5, 8, 10.5, 5.5 and 6.5. That’s 6.", wrongs:[
      {v:7, tol:0, why:"That includes the 3 kg beans. `>` means strictly more than; `>=` would give 7."},
      {v:10, tol:0, why:"That’s COUNT(*) of the whole table. WHERE removes the rows of 3 kg or less first."},
      {v:4, tol:0, why:"Check the list again: 4, 3.5, 8, 10.5, 5.5 and 6.5 are all over 3."}
    ]},
    {id:"t3u9-l3-x7", after:0, type:"match", q:"Match each query on the harvests table to its result.", pairs:[
      ["SELECT COUNT(*) FROM harvests","10","There are ten harvest rows."],
      ["SELECT SUM(kg) FROM harvests","46","All the weights added up."],
      ["SELECT AVG(kg) FROM harvests","4.6","46 kg ÷ 10 harvests."],
      ["SELECT MAX(kg) FROM harvests","10.5","Eitan’s squash is the heaviest harvest."],
      ["SELECT MIN(kg) FROM harvests","1","Bilal’s 1 kg of beans is the lightest."]
    ]},
    {id:"t3u9-l3-x2", after:2, type:"mcq", q:"Which query gives each bed’s total plot area?", options:[
      {t:"`SELECT bed, SUM(size_m2) FROM plots GROUP BY bed;`", ok:true, why:"Right: one row per bed, with the sizes added up inside each. It gives East 10, North 10, South 13."},
      {t:"`SELECT bed, SUM(size_m2) FROM plots;`", why:"Without GROUP BY you get one row for the whole table (33). SQLite then shows one bed name taken from some row, which is misleading."},
      {t:"`SELECT bed, size_m2 FROM plots GROUP BY bed;`", why:"`size_m2` isn’t in GROUP BY or an aggregate, so SQLite shows one plot’s size per bed, not the total."},
      {t:"`SELECT bed, COUNT(size_m2) FROM plots GROUP BY bed;`", why:"COUNT counts plots per bed (1, 2, 2); it doesn’t add their areas."}
    ]},
    {id:"t3u9-l3-x3", after:3, type:"sort", q:"WHERE or HAVING? Which clause should hold each condition?", buckets:["WHERE (rows, before grouping)","HAVING (groups, after grouping)"], items:[
      {t:"Only harvests from July", b:0, why:"A test on each row’s month: WHERE month = '2026-07'."},
      {t:"Crops whose total is over 10 kg", b:1, why:"A total only exists after grouping: HAVING SUM(kg) > 10."},
      {t:"Beds with at least 2 plots", b:1, why:"Counting plots per bed needs the groups: HAVING COUNT(*) >= 2."},
      {t:"Harvests heavier than 3 kg", b:0, why:"A test on each row’s own kg value."},
      {t:"Members who joined after 2022", b:0, why:"Each row has its own joined year."},
      {t:"Crops harvested more than twice", b:1, why:"The number of harvests per crop is an aggregate: HAVING COUNT(*) > 2."}
    ]},
    {id:"t3u9-l3-x6", after:3, type:"order", q:"Put the parts of a query in the order the database actually **carries them out**.", items:[
      {t:"FROM: find the table", why:"Everything starts with the rows of the table."},
      {t:"WHERE: drop rows that fail the test", why:"Single rows are filtered before any grouping."},
      {t:"GROUP BY: form the groups", why:"The remaining rows are put into groups."},
      {t:"HAVING: drop groups that fail the test", why:"Now totals exist, so groups can be filtered."},
      {t:"SELECT: work out the result columns", why:"The columns and aggregates are calculated for what’s left."},
      {t:"ORDER BY: sort the result", why:"Sorting happens on the finished rows."},
      {t:"LIMIT: keep the first few", why:"Cutting comes last, so it acts on the sorted result."}
    ]},
    {id:"t3u9-l3-x8", after:3, type:"explain", q:"To find crops whose harvests totaled more than 10 kg, explain why `WHERE SUM(kg) > 10` fails but `HAVING SUM(kg) > 10` after `GROUP BY crop` works.", model:"WHERE runs before grouping. It checks single rows one at a time, when no group totals exist yet. So an aggregate like `SUM(kg)` has nothing to test, and SQLite reports “misuse of aggregate”. GROUP BY then splits the rows into crops, and the aggregates are worked out per group. HAVING runs after grouping, so it can filter whole groups by their totals. Here that gives squash (17 kg) and tomatoes (17.5 kg). A query can use both: WHERE to filter rows, HAVING to filter groups.", points:["Says WHERE filters single rows before groups exist", "Says GROUP BY works out the aggregates per group", "Says HAVING filters groups after grouping", "Mentions that both can be used in one query, or names the result"]}
   ],
   apply:{intro:"Use the Data Lab on any device. Try each challenge before opening a hint.", tasks:[
     {t:"Solve the summary challenges (works on a phone, about 15 minutes)", how:["In **Labs → Data Lab**, do **COUNT: how many big harvests?**, **GROUP BY: total per crop**, **HAVING: crops over 10 kg** and **Fix the query**.","For **Fix the query**, press ▶ Run first and read the error before you change anything.","After each pass, read the explanation: some mention a rule that SQLite doesn’t check."]},
     {t:"Two summaries of your own (works on a phone, about 10 minutes)", how:["In the SQL scratchpad, write a query that shows each crop’s average harvest, rounded to 2 decimal places, highest first. Use `ROUND(AVG(kg), 2) AS avg_kg` and `ORDER BY avg_kg DESC`.","Write a second query that shows each bed with its number of plots, only for beds with exactly one plot.","Compare with the proof below."], write:"My two queries and their results…"}
   ], proof:"Four solved challenges. Average per crop: squash 8.5, tomatoes 5.83, kale 2.5, beans 2.17. Beds with exactly one plot (`HAVING COUNT(*) = 1`): East, 1."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Aggregations” (sections “Using built-in statistical functions”, “The GROUP BY clause to summarise data” and “Using the HAVING clause”)", note:"Its HAVING example uses a column alias, which SQLite allows and some other databases don’t."},{book:"swc", where:"Databases and SQL → “Aggregation”"}]
  },
  /* ===================== LESSON 6 · NULL (new id t3u9-l8) ===================== */
  {id:"t3u9-l8", title:"Missing values: NULL", minutes:80,
   hook:{q:"The garden has six members. One of them, Eitan, has no plot, so his plot_id is NULL. What does `SELECT COUNT(plot_id) FROM members;` return?", options:["6","5","1","An error, because of the NULL"], answer:1, reveal:"**5.** `COUNT(*)` counts rows (6), but `COUNT(plot_id)` counts only the rows where plot_id has a value, and NULL means “no value”. Missing values change counts, averages and even simple filters unless you know the rules. This lesson gives you those rules."},
   goals:[
     "Explain what NULL means and why `= NULL` never finds anything",
     "Find missing values with `IS NULL` and `IS NOT NULL`, and avoid the `!=` trap",
     "Predict how NULLs change `COUNT`, `AVG` and `SUM`, and replace them for display with `COALESCE`"
   ],
   learn:[
    {h:"What NULL means", body:[
      {lead:"NULL is SQL’s marker for a missing value: unknown, not recorded, or not applicable."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The practice includes three Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "Eitan’s `plot_id` is [[null-sql|NULL]] because he has no plot. NULL isn’t zero, isn’t empty text and isn’t the word “NULL”. It’s the absence of a value. (Unit 2 recommended NULL as the way to mark [[missing-value|missing values]] in data that will go into a database.)",
      "The main rule: **a comparison with NULL gives NULL**, which SQL reads as “unknown”. Is an unknown plot number equal to 3? Unknown. Is it different from 3? Also unknown. Even `NULL = NULL` is unknown: two missing values aren’t known to be the same.",
      {code:"SELECT NULL = NULL, NULL + 1, NULL IS NULL;", lang:"sql", label:"Three tests with NULL"},
      {code:"NULL = NULL  NULL + 1  NULL IS NULL\nNULL         NULL      1", lang:"txt", label:"Output (1 row)"},
      "SQLite shows true as 1 and false as 0. The first two answers are NULL (unknown). Only `IS NULL` gives a real answer: 1, true."
    ]},
    {h:"NULL in a WHERE test", body:[
      "WHERE keeps a row only when its condition is **true**. Rows where the condition is false or unknown are dropped. So `WHERE plot_id = NULL` never finds anything:",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "In the SQL scratchpad, type this and run it:",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"SELECT name FROM members WHERE plot_id = NULL;", lang:"sql", label:"Type this"},
      {code:"name", lang:"txt", label:"Output (0 rows)"},
      "No error, and no rows: the Lab shows the heading `name` and “0 rows.”. Now change `= NULL` to `IS NULL` and run it again. Expected: Eitan."
    ]},
    {h:"IS NULL, and the “not equal” trap", body:[
      "To test for missing values, SQL has two special conditions: `IS NULL` and `IS NOT NULL`.",
      {code:"SELECT name, plot_id FROM members WHERE plot_id IS NOT NULL;", lang:"sql", label:"Members who have a plot"},
      {code:"name   plot_id\nAma    1\nBilal  2\nChen   3\nDana   4\nFatou  5", lang:"txt", label:"Output (5 rows)"},
      "NULL also hides from “not equal” tests. Chen has plot 3. You might expect `WHERE plot_id != 3` to return the other five members:",
      {code:"SELECT name FROM members WHERE plot_id != 3;", lang:"sql", label:"Everyone except Chen?"},
      {code:"name\nAma\nBilal\nDana\nFatou", lang:"txt", label:"Output (4 rows)"},
      {fig:'<svg viewBox="0 0 340 236"><text x="12" y="20">WHERE plot_id != 3, row by row</text><rect class="d-sage" x="12" y="34" width="316" height="52" rx="8" stroke-width="1.5"/><text x="22" y="54">TRUE: kept</text><text x="22" y="74" class="s">Ama (1), Bilal (2), Dana (4), Fatou (5)</text><rect class="d-rose" x="12" y="96" width="316" height="52" rx="8" stroke-width="1.5"/><text x="22" y="116">FALSE: dropped</text><text x="22" y="136" class="s">Chen (3)</text><rect class="d-gold" x="12" y="158" width="316" height="52" rx="8" stroke-width="1.5"/><text x="22" y="178">UNKNOWN: dropped too</text><text x="22" y="198" class="s">Eitan (NULL): is “no value” different from 3?</text><text x="12" y="230" class="s">WHERE keeps only the rows where the test is TRUE.</text></svg>', alt:"The condition plot_id != 3 sorts the six members into three boxes. TRUE, kept: Ama, Bilal, Dana and Fatou. FALSE, dropped: Chen. UNKNOWN, also dropped: Eitan, whose plot_id is NULL.", cap:"A condition can be true, false or unknown. WHERE keeps only the true rows, so NULLs fall out without any warning."},
      "Eitan’s NULL isn’t “not 3”; it’s unknown, so his row is dropped. If you mean “anyone not on plot 3, including people with no plot”, say so: `WHERE plot_id != 3 OR plot_id IS NULL`. `NOT IN (1, 2)` drops NULLs in the same way.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Type this query, which adds the extra test, and run it:",
      {code:"SELECT name FROM members\nWHERE plot_id != 3 OR plot_id IS NULL;", lang:"sql", label:"Type this"},
      {code:"name\nAma\nBilal\nDana\nEitan\nFatou", lang:"txt", label:"Output (5 rows)"},
      "Five names, with Eitan back. Now try `WHERE plot_id NOT IN (1, 2)`. Expected: Chen, Dana and Fatou, without Eitan. How would you bring him back? (Add `OR plot_id IS NULL` again.)",
      {lab:"dl-sql-null", t:"Lab challenge “NULL: members without a plot” (works on a phone)"}
    ]},
    {h:"NULL inside summaries", body:[
      {code:"SELECT COUNT(*), COUNT(plot_id), COUNT(DISTINCT plot_id)\nFROM members;", lang:"sql", label:"Three ways to count"},
      {code:"COUNT(*)  COUNT(plot_id)  COUNT(DISTINCT plot_id)\n6         5               5", lang:"txt", label:"Output (1 row)"},
      "On a phone, this result may be wider than the screen. Swipe sideways inside the result box to see more columns. The Lab’s result box works the same way.",
      {list:[
        "`COUNT(*)` counts rows: 6 members.",
        "`COUNT(column)` counts only the values that aren’t NULL: 5 members have a plot.",
        "`COUNT(DISTINCT column)` counts the different values, also without NULL: 5 different plots."
      ]},
      "`SUM`, `AVG`, `MIN` and `MAX` skip NULLs too. The plot numbers aren’t amounts, but they show the rule clearly:",
      {code:"SELECT SUM(plot_id), COUNT(plot_id), AVG(plot_id)\nFROM members;", lang:"sql", label:"AVG skips the NULL"},
      {code:"SUM(plot_id)  COUNT(plot_id)  AVG(plot_id)\n15            5               3", lang:"txt", label:"Output (1 row)"},
      "The average is 15 ÷ 5 = 3, not 15 ÷ 6 = 2.5. Usually that’s what you want, but say so when you report it: “the average of the 5 members with a plot”.",
      "`SUM` of no rows at all is NULL, not 0. SQLite has an extra function, `TOTAL()`, that gives 0 instead. It doesn’t exist in PostgreSQL (we checked).",
      {code:"SELECT SUM(kg), TOTAL(kg), COUNT(*)\nFROM harvests WHERE crop = 'peas';", lang:"sql", label:"No peas at all"},
      {code:"SUM(kg)  TOTAL(kg)  COUNT(*)\nNULL     0          0", lang:"txt", label:"Output (1 row)"},
      "For display, `COALESCE(a, b)` gives the first value that isn’t NULL. `COALESCE(plot_id, 'none yet')` shows the plot number, or “none yet” when there is none. (SQLite lets you mix a number and text here. PostgreSQL refused it in our test, because both values must have the same type.)",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Type this and run it:",
      {code:"SELECT name, COALESCE(plot_id, 'none yet') AS plot\nFROM members;", lang:"sql", label:"Type this"},
      {code:"name   plot\nAma    1\nBilal  2\nChen   3\nDana   4\nEitan  none yet\nFatou  5", lang:"txt", label:"Output (6 rows)"},
      "Now count the members without a plot. Type `SELECT COUNT(*) FROM members WHERE plot_id IS NULL;` and run it. Expected: 1. Then replace `COUNT(*)` with `COUNT(plot_id)`. Expected: 0, because every row left has a NULL plot_id."
    ]},
    {h:"Missing values that aren’t NULL", body:[
      "Only real NULLs follow these rules. Data from other places often marks missing values in other ways:",
      {list:[
        "**A code such as -999 or 0.** SQL treats it as an ordinary number, so `AVG(age)` includes -999 and the average is far too low.",
        "**The text 'NA', 'NULL' or 'n/a'.** It’s just text. `WHERE plot_id IS NULL` doesn’t find it, and `WHERE plot_id = 'NULL'` finds only the text.",
        "**Empty text ''.** Text with no characters is a value, not NULL."
      ]},
      "When you load data (Lesson 9), check how missing values arrive, and turn the codes into real NULLs before you summarize.",
      {key:"When you report a summary, give its denominator: how many rows it is based on. “The average harvest was 4.6 kg (10 harvests)” or “5 of 6 members have a plot”. Then a reader can see what was left out."}
    ]}
   ],
   try:[
    {id:"t3u9-l3-x4", after:2, type:"mcq", q:"Kaito runs `SELECT name FROM members WHERE plot_id != 3;` expecting five names (everyone except Chen). He gets four. Who is missing, and why?", options:[
      {t:"Eitan, because his plot_id is NULL", ok:true, why:"Right. Comparing NULL with 3 gives “unknown”, and WHERE drops unknowns. Add `OR plot_id IS NULL` if members without a plot should be included."},
      {t:"Chen, because he’s on plot 3", why:"Chen is meant to be left out; that’s why he expected five, not six. The surprise is the sixth member."},
      {t:"Fatou, because `!=` doesn’t work in SQLite", why:"`!=` works in SQLite (as does `<>`), and Fatou (plot 5) is in the result."},
      {t:"Nobody; the database has a bug", why:"It’s standard SQL behavior: comparisons with NULL are neither true nor false."}
    ]},
    {id:"t3u9-l8-x1", after:2, type:"sort", q:"Eitan’s plot_id is NULL and he joined in 2020. Is his row kept by each WHERE condition?", buckets:["Eitan is kept","Eitan is dropped"], items:[
      {t:"plot_id IS NULL", b:0, why:"IS NULL is true for a missing value."},
      {t:"plot_id = NULL", b:1, why:"Any comparison with NULL is unknown, so the row is dropped."},
      {t:"plot_id != 3", b:1, why:"Unknown again: “no value” isn’t known to be different from 3."},
      {t:"plot_id != 3 OR plot_id IS NULL", b:0, why:"The second test is true, and OR needs only one true test."},
      {t:"joined = 2020", b:0, why:"This tests his joined year, which isn’t missing. 2020 = 2020 is true."},
      {t:"plot_id NOT IN (1, 2)", b:1, why:"NOT IN compares the NULL with each value, so the answer is unknown and the row is dropped."}
    ]},
    {id:"t3u9-l3-x5", after:3, type:"number", q:"What does `SELECT COUNT(plot_id) FROM members;` return? (Six members; Eitan’s plot_id is NULL.)", answer:5, tol:0, unit:"members", why:"COUNT(column) counts only the values that aren’t NULL: five members have a plot.", wrongs:[
      {v:6, tol:0, why:"That’s COUNT(*), which counts rows. COUNT(plot_id) skips the NULL."},
      {v:1, tol:0, why:"That would count the NULLs. To count members without a plot, use `COUNT(*) … WHERE plot_id IS NULL`."}
    ]},
    {id:"t3u9-l8-x2", after:3, type:"number", q:"A table of four people has an age column with the values 30, 40, NULL and 50. What does `SELECT AVG(age) FROM people;` return?", answer:40, tol:0, unit:"", why:"AVG skips the NULL: (30 + 40 + 50) ÷ 3 = 120 ÷ 3 = 40.", wrongs:[
      {v:30, tol:0, why:"That divides 120 by 4, as if the NULL were a person with age 0. AVG skips NULLs, so it divides by 3."},
      {v:0, tol:0, why:"One NULL doesn’t make the whole average NULL or 0. AVG works out the mean of the values that are there."}
    ]},
    {id:"t3u9-l8-x3", after:4, type:"explain", q:"Ana runs `SELECT AVG(score) FROM survey;` on 50 answers. 10 people left the score blank, stored as NULL, and the result is 72. Write one or two sentences that report this result honestly, and explain why the number of rows matters.", model:"“The average score was 72, based on the 40 people who answered the question (10 of 50 left it blank).” AVG skips NULLs, so the average describes only the 40 answers that exist. If the 10 who skipped are different in some way, the average could be misleading, so a reader needs the denominator to judge it.", points:["Gives the average with its denominator (40 answers, or 40 of 50)", "Says AVG skips the NULLs", "Mentions that the missing answers could make the average misleading, or that readers need the count to judge it"]}
   ],
   apply:{intro:"Both tasks work on a phone, in the Data Lab.", tasks:[
     {t:"Solve the NULL challenge (works on a phone, about 5 minutes)", how:["In **Labs → Data Lab**, do **NULL: members without a plot**.","Before you press Check, try `= NULL` once and press ▶ Run, so you see the empty result for yourself."]},
     {t:"Count with and without the missing value (works on a phone, about 15 minutes)", how:["In the SQL scratchpad, write a query that shows, in one row: the number of members, the number with a plot, and the number without one. Hint: `COUNT(*)`, `COUNT(plot_id)`, and `COUNT(*) - COUNT(plot_id)`.","Write a query that lists every member’s name with their plot number, showing 0 instead of NULL. Use `COALESCE`.","Write one sentence that reports the share of members with a plot, with its denominator."], write:"My queries, their results and my sentence…"}
   ], proof:"The challenge solved. One row: 6, 5, 1. The COALESCE query shows Eitan with 0. A sentence such as “5 of the 6 members (83%) have a plot.”"},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Missing Data”"},{book:"swc", where:"Databases and SQL → “Missing Data”"}]
  },
  /* ===================== LESSON 7 · Joining tables ===================== */
  {id:"t3u9-l4", title:"Joining tables", minutes:85,
   hook:{q:"The members table has 6 rows and the harvests table has 10. If you combine them with `SELECT * FROM members, harvests;` and don’t say which rows belong together, how many rows come back?", options:["10","16","60","6"], answer:2, reveal:"**60.** Without a rule for matching, SQL pairs every member with every harvest: 6 × 10. Only 10 of those pairs are real (each harvest with its own grower). A join is how you tell the database which pairs to keep. This lesson shows how to write one, and how to check that it kept the right rows."},
   goals:[
     "Write an inner `JOIN … ON` that matches a foreign key to a primary key",
     "Use `table.column` names and short table aliases",
     "Explain a join as “pair every row, keep the matches”, and spot a missing or wrong ON",
     "Check a join by counting its rows"
   ],
   learn:[
    {h:"Why join?", body:[
      {lead:"The garden database stores each fact once. The price is that answers are spread across tables."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice includes three Your turn tasks, one Lab challenge, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "The harvests table knows that harvest 5 was 8 kg of tomatoes from member 3. It doesn’t know member 3’s name; that is in members. To answer “who grew what?”, you have to put matching rows from the two tables side by side. That’s a [[join]].",
      "In a spreadsheet you’d use a [[lookup]] (XLOOKUP or VLOOKUP) to bring each name across. A join does the same job for whole tables at the same time, and it’s written as part of the query, so nothing is copied into the data."
    ]},
    {h:"An inner join, step by step", body:[
      {code:"SELECT members.name, harvests.crop, harvests.kg\nFROM harvests\nJOIN members ON harvests.member_id = members.id;", lang:"sql", label:"Who grew what"},
      {code:"name   crop      kg\nAma    beans     2.5\nAma    tomatoes  4\nBilal  beans     1\nChen   kale      3.5\nChen   tomatoes  8\nDana   beans     3\nEitan  squash    10.5\nBilal  kale      1.5\nFatou  tomatoes  5.5\nDana   squash    6.5", lang:"txt", label:"Output (10 rows)"},
      {list:[
        "`FROM harvests JOIN members` names the two tables.",
        "`ON harvests.member_id = members.id` is the matching rule: a harvest goes with the member whose id equals its member_id. It nearly always matches a **foreign key** to the **primary key** it points at (Lesson 1).",
        "`table.column` says which table a column comes from. It’s required when both tables have a column of that name (both have `id`), and it makes every join easier to read.",
        "`JOIN` on its own means `INNER JOIN`: only pairs that match are kept."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><text x="72" y="20" text-anchor="middle" class="s">harvests (member_id)</text><text x="268" y="20" text-anchor="middle" class="s">members (id, name)</text><rect class="d-panel" x="12" y="32" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="49">h1 · beans · 1</text><rect class="d-panel" x="12" y="62" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="79">h3 · beans · 2</text><rect class="d-panel" x="12" y="92" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="109">h5 · tomat. · 3</text><rect class="d-panel" x="12" y="122" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="139">h7 · squash · 5</text><rect class="d-panel" x="12" y="152" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="169">h9 · tomat. · 6</text><rect class="d-lup" x="208" y="32" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="49">1 Ama</text><rect class="d-lup" x="208" y="62" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="79">2 Bilal</text><rect class="d-lup" x="208" y="92" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="109">3 Chen</text><rect class="d-lup" x="208" y="122" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="139">5 Eitan</text><rect class="d-lup" x="208" y="152" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="169">6 Fatou</text><path class="d-ink" d="M132,44 H208 M132,74 H208 M132,104 H208 M132,134 H208 M132,164 H208" stroke-width="2"/><text x="170" y="196" text-anchor="middle" class="s">ON harvests.member_id = members.id</text><rect class="d-sage" x="12" y="210" width="316" height="80" rx="8" stroke-width="1.5"/><text x="22" y="230">Result: one row per matched pair</text><text x="22" y="250" class="s">Ama beans · Bilal beans · Chen tomatoes</text><text x="22" y="268" class="s">Eitan squash · Fatou tomatoes</text><text x="22" y="284" class="s">(5 of the 10 harvests shown)</text></svg>', alt:"Five harvest rows on the left, each with its member_id: h1 beans 1, h3 beans 2, h5 tomatoes 3, h7 squash 5, h9 tomatoes 6. Five member rows on the right: 1 Ama, 2 Bilal, 3 Chen, 5 Eitan, 6 Fatou. Lines join each harvest to the member whose id equals its member_id. Below, the result has one row per matched pair.", cap:"The ON rule matches each harvest’s member_id with a member’s id. Each matched pair becomes one result row."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In the SQL scratchpad, type the join from the previous card (here it is again) and run it. You can type it on one line. Use the `.` and `=` keys in the row under the box.",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"SELECT members.name, harvests.crop, harvests.kg\nFROM harvests\nJOIN members ON harvests.member_id = members.id;", lang:"sql", label:"Type this"},
      "Check: 10 rows, starting with Ama beans 2.5. Then add `WHERE members.name = 'Chen'` at the end, before the semicolon. Expected: Chen kale 3.5 and Chen tomatoes 8. Everything from Lessons 2 to 6 works on a joined result.",
      {lab:"dl-sql-join", t:"Lab challenge “JOIN: who grew what” (works on a phone)"}
    ]},
    {h:"Short names for tables", body:[
      "Long table names get tiring, so joins usually give each table a short **alias** with `AS`, like the column aliases in Lesson 4. `FROM harvests AS h` means “in this query, h stands for harvests”. This version also sorts and keeps the top three:",
      {code:"SELECT m.name, h.crop, h.kg\nFROM harvests AS h\nJOIN members AS m ON h.member_id = m.id\nORDER BY h.kg DESC\nLIMIT 3;", lang:"sql", label:"The three heaviest harvests, with names"},
      {code:"name   crop      kg\nEitan  squash    10.5\nChen   tomatoes  8\nDana   squash    6.5", lang:"txt", label:"Output (3 rows)"},
      "Once a table has an alias, use the alias everywhere in that query: `m.name`, not `members.name`. Choose short letters that remind you of the table.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Members are also linked to plots: `members.plot_id` points at `plots.id`. Which bed is each member on, and how big is the plot? Type this and run it:",
      {code:"SELECT m.name, p.bed, p.size_m2\nFROM members AS m\nJOIN plots AS p ON m.plot_id = p.id;", lang:"sql", label:"Type this"},
      {code:"name   bed    size_m2\nAma    North  6\nBilal  North  4\nChen   South  8\nDana   South  5\nFatou  East   10", lang:"txt", label:"Output (5 rows)"},
      "Now add `WHERE p.bed = 'South'` at the end. Expected: Chen (8 m²) and Dana (5 m²). Notice who is missing from the first result: Eitan. Lesson 8 explains why, and how to keep him."
    ]},
    {h:"What a join really does", body:[
      "Here’s a model that gives exactly the right result, even though databases use faster methods behind the scenes. **Pair every row of the first table with every row of the second. Then keep the pairs where ON is true.**",
      "With no ON at all (`FROM members, harvests`), nothing is thrown away, and you get all 60 pairings. Mathematicians call this a **Cartesian product**. In practice it’s nearly always a mistake: every name appears next to harvests that aren’t theirs.",
      "A wrong ON is harder to notice, because it runs without any error:",
      {code:"SELECT members.name, harvests.crop\nFROM harvests\nJOIN members ON harvests.id = members.id;", lang:"sql", label:"A wrong ON"},
      {code:"name   crop\nAma    beans\nBilal  tomatoes\nChen   beans\nDana   kale\nEitan  tomatoes\nFatou  beans", lang:"txt", label:"Output (6 rows)"},
      "This matches harvest 1 with member 1, harvest 2 with member 2, and so on. The ids of two different tables aren’t related, so these 6 rows are nonsense: Bilal didn’t grow tomatoes.",
      "If both tables have a column of the same name and you don’t say which one you mean, SQLite stops:",
      {code:"SQLite says: ambiguous column name: id", lang:"txt", label:"Output (an error)"},
      "Write `members.id` (or `m.id`), and it runs.",
      {key:"Check the size of every join result. Each harvest belongs to exactly one member, so harvests joined to members should have exactly as many rows as harvests: 10. A different number means the ON is wrong or the keys aren’t what you think."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Count the rows with and without a matching rule. Type these one at a time and run each:",
      {code:"SELECT COUNT(*) FROM members, harvests;", lang:"sql", label:"Type this first"},
      {code:"COUNT(*)\n60", lang:"txt", label:"Output (1 row)"},
      {code:"SELECT COUNT(*)\nFROM harvests\nJOIN members ON harvests.member_id = members.id;", lang:"sql", label:"Then this"},
      {code:"COUNT(*)\n10", lang:"txt", label:"Output (1 row)"},
      "60 pairs without a rule, 10 with the right one: one row per harvest, as the key box above says."
    ]}
   ],
   try:[
    {id:"t3u9-l4-x2", after:1, type:"mcq", q:"Mei wants each harvest’s crop next to the name of the member who grew it. Which ON is right?", options:[
      {t:"`ON harvests.member_id = members.id`", ok:true, why:"Right: the foreign key in harvests matched to the primary key it points at."},
      {t:"`ON harvests.id = members.id`", why:"This runs, but it pairs harvest 1 with member 1, harvest 2 with member 2 and so on, which is meaningless. Ids of different tables aren’t related."},
      {t:"`ON members.plot_id = harvests.id`", why:"A plot number has nothing to do with a harvest number, so these pairs are nonsense."},
      {t:"No ON is needed; SQLite matches the tables automatically", why:"Without ON (or a matching WHERE), every member is paired with every harvest: 60 rows."}
    ]},
    {id:"t3u9-l4-x10", after:2, type:"mcq", q:"`SELECT m.name, p.bed FROM members AS m JOIN plots AS p ON m.plot_id = p.id;` returns 5 rows, but there are 6 members. Who is missing?", options:[
      {t:"Eitan, whose plot_id is NULL", ok:true, why:"Right. NULL matches no plot id, and an inner join keeps only matched pairs. Lesson 8 shows how to keep him."},
      {t:"Fatou, because the East bed has only one plot", why:"Fatou’s plot_id is 5, which matches plot 5 in the East bed, so she is in the result."},
      {t:"Nobody: the members table has only 5 rows", why:"It has 6 rows: Ama, Bilal, Chen, Dana, Eitan and Fatou."},
      {t:"Bilal, because two members share the North bed", why:"Sharing a bed is fine. Bilal’s plot_id 2 matches plot 2, so he is kept."}
    ]},
    {id:"t3u9-l4-x1", after:3, type:"number", q:"`SELECT * FROM members, harvests;` has no ON or WHERE. With 6 members and 10 harvests, how many rows does it return?", answer:60, tol:0, unit:"rows", why:"With no matching rule, every member is paired with every harvest: 6 × 10 = 60. Only 10 of those pairs are real.", wrongs:[
      {v:16, tol:0, why:"That adds the tables (6 + 10). Pairing multiplies: each of the 6 members is paired with each of the 10 harvests."},
      {v:10, tol:0, why:"That’s what a correct join returns. Without ON, nothing is thrown away."},
      {v:6, tol:0, why:"That’s the number of members. Each one appears with all 10 harvests."}
    ]},
    {id:"t3u9-l4-x9", after:3, type:"number", q:"The plots table has 5 rows and the members table has 6. How many rows does `SELECT COUNT(*) FROM members, plots;` return?", answer:30, tol:0, unit:"rows", why:"No matching rule, so every member is paired with every plot: 6 × 5 = 30.", wrongs:[
      {v:11, tol:0, why:"That adds the tables. Without ON, each of the 6 members is paired with each of the 5 plots: 6 × 5."},
      {v:5, tol:0, why:"That’s what the correct join gives (one row per member with a plot). Without ON, nothing is thrown away."}
    ]},
    {id:"t3u9-l4-x5", after:3, type:"spot", q:"SQLite refuses this query with “ambiguous column name”. Tap the part that causes it.", ask:"causes the error", mono:true, parts:["SELECT ",
      {t:"name", flag:false, why:"Only members has a name column, so this is clear (writing m.name would still be clearer)."},", ",
      {t:"crop", flag:false, why:"Only harvests has crop, so SQLite knows which table you mean."}," FROM ",
      {t:"harvests", flag:false, why:"A valid table name."}," JOIN members ON ",
      {t:"member_id", flag:false, why:"Only harvests has member_id, so this is clear."}," = ",
      {t:"id", flag:true, why:"Both tables have an id column, so SQLite can’t tell which you mean. Write members.id."},";"
    ]}
   ],
   apply:{intro:"Use the Data Lab on any device. After each join, check the number of rows against what you expect. The Data Lab prints the count under each result. It shows the first 50 rows, then “…and 10 more rows.” for a 60-row result.", tasks:[
     {t:"Solve the JOIN challenge (works on a phone, about 10 minutes)", how:["In **Labs → Data Lab**, do **JOIN: who grew what**.","Before you press Check, press ▶ Run and count the rows. You should see 10."]},
     {t:"Questions that need two tables (works on a phone, about 15 minutes)", how:["In the SQL scratchpad, write a join for each question and run it. (a) The names of the members who grew tomatoes, with the kg. (b) Every harvest from the South bed: crop and kg. This needs two joins: harvests to members, then members to plots. Start from `FROM harvests AS h JOIN members AS m ON h.member_id = m.id JOIN plots AS p ON m.plot_id = p.id`.","Check each row count: does it make sense?","Then remove the ON part of one join on purpose, and see how many rows appear."], write:"My two queries, their row counts, and what happened without ON…"}
   ], proof:"The JOIN challenge solved. (a) Ama 4, Chen 8, Fatou 5.5 (3 rows). (b) kale 3.5, tomatoes 8, beans 3, squash 6.5 (4 rows: Chen’s and Dana’s harvests)."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Joins” (sections “About table joins” and “Different join types”)"},{book:"swc", where:"Databases and SQL → “Combining Data”"}]
  },
  /* ===================== LESSON 8 · Left joins and totals (new id t3u9-l9) ===================== */
  {id:"t3u9-l9", title:"Left joins, and checking totals after a join", minutes:85,
   hook:{q:"Six members, one of them (Eitan) with no plot. How many rows does `SELECT m.name, p.bed FROM members AS m LEFT JOIN plots AS p ON m.plot_id = p.id;` return?", options:["5","6","30","An error, because of the NULL"], answer:1, reveal:"**6.** A LEFT JOIN keeps every row of the first table, members, even when nothing in plots matches. Eitan appears with bed NULL. The inner join from Lesson 7 returned 5 rows and lost him without any warning. This lesson shows the LEFT JOIN, and a habit that catches lost or doubled rows: compare totals before and after a join."},
   goals:[
     "Use `LEFT JOIN` to keep unmatched rows, and find them with `IS NULL`",
     "Know when a test belongs in `ON` and when in `WHERE` for a left join",
     "Join and then summarize with `GROUP BY`, checking totals for lost rows",
     "Recognize fan-out, where a join repeats rows and inflates a total"
   ],
   learn:[
    {h:"LEFT JOIN: keep every row of the first table", body:[
      {lead:"An inner join keeps only rows that find a partner. Sometimes the rows without a partner are exactly the ones you need."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice includes three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "In Lesson 7, the inner join of members and plots returned 5 rows: Eitan vanished. His plot_id is NULL, which matches no plot. Often that’s what you want. When it isn’t, use a [[left-join|LEFT JOIN]]. It keeps **every row of the first (left) table**, and fills the other table’s columns with NULL where nothing matches:",
      {code:"SELECT m.name, p.bed\nFROM members AS m\nLEFT JOIN plots AS p ON m.plot_id = p.id;", lang:"sql", label:"Every member, with a bed if they have one"},
      {code:"name   bed\nAma    North\nBilal  North\nChen   South\nDana   South\nEitan  NULL\nFatou  East", lang:"txt", label:"Output (6 rows)"},
      {fig:'<svg viewBox="0 0 340 350"><text x="72" y="26" text-anchor="middle" class="s">members (plot_id)</text><text x="268" y="26" text-anchor="middle" class="s">plots (id, bed)</text><rect class="d-panel" x="12" y="38" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="55">Ama · 1</text><rect class="d-panel" x="12" y="68" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="85">Bilal · 2</text><rect class="d-panel" x="12" y="98" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="115">Chen · 3</text><rect class="d-panel" x="12" y="128" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="145">Dana · 4</text><rect class="d-rose" x="12" y="158" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="175">Eitan · NULL</text><rect class="d-panel" x="12" y="188" width="120" height="24" rx="6" stroke-width="1.5"/><text x="22" y="205">Fatou · 5</text><rect class="d-panel" x="208" y="38" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="55">1 North</text><rect class="d-panel" x="208" y="68" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="85">2 North</text><rect class="d-panel" x="208" y="98" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="115">3 South</text><rect class="d-panel" x="208" y="128" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="145">4 South</text><rect class="d-panel" x="208" y="188" width="120" height="24" rx="6" stroke-width="1.5"/><text x="218" y="205">5 East</text><path class="d-ink" d="M132,50 H208 M132,80 H208 M132,110 H208 M132,140 H208 M132,200 H208" stroke-width="2"/><text x="170" y="175" text-anchor="middle" class="s">no match</text><rect class="d-sage" x="12" y="234" width="316" height="48" rx="8" stroke-width="1.5"/><text x="22" y="254">JOIN: 5 rows</text><text x="22" y="272" class="s">only matched pairs; Eitan is dropped</text><rect class="d-gold" x="12" y="292" width="316" height="48" rx="8" stroke-width="1.5"/><text x="22" y="312">LEFT JOIN: 6 rows</text><text x="22" y="330" class="s">every member kept; Eitan’s bed is NULL</text></svg>', alt:"Members on the left, plots on the right, with lines joining Ama to plot 1, Bilal to 2, Chen to 3, Dana to 4 and Fatou to 5. Eitan, with plot_id NULL, has no line. Below: JOIN gives 5 rows and drops Eitan; LEFT JOIN gives 6 rows and shows Eitan’s bed as NULL.", cap:"The same ON rule, two kinds of join. An inner join keeps matched pairs only; a left join also keeps unmatched rows from the left table."},
      "The order of the tables matters. The table written first (after FROM) is the left one, and it’s kept whole. `FROM plots LEFT JOIN members` would keep every plot instead, and Eitan wouldn’t appear.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In the SQL scratchpad, type the LEFT JOIN from the previous card and run it:",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"SELECT m.name, p.bed\nFROM members AS m\nLEFT JOIN plots AS p ON m.plot_id = p.id;", lang:"sql", label:"Type this"},
      "Check: 6 rows, Eitan with NULL. Then delete the word `LEFT` and run it again: 5 rows."
    ]},
    {h:"Finding what’s missing", body:[
      "The NULLs a left join adds are useful: they let you **find what’s missing**. Keep only the rows where the right-hand table found nothing:",
      {code:"SELECT m.name\nFROM members AS m\nLEFT JOIN plots AS p ON m.plot_id = p.id\nWHERE p.id IS NULL;", lang:"sql", label:"Members without a plot"},
      {code:"name\nEitan", lang:"txt", label:"Output (1 row)"},
      "The same pattern finds customers with no orders, books never borrowed, or survey households with no follow-up visit.",
      {h:"ON or WHERE?"},
      "WHERE runs after the join. So a WHERE test on the right-hand table removes the NULL-filled rows again, unless the test is `IS NULL`, as above. Compare these two queries. The first adds `WHERE p.bed = 'North'` to the left join:",
      {code:"SELECT m.name, p.bed\nFROM members AS m\nLEFT JOIN plots AS p ON m.plot_id = p.id\nWHERE p.bed = 'North';", lang:"sql", label:"The test in WHERE"},
      {code:"name   bed\nAma    North\nBilal  North", lang:"txt", label:"Output (2 rows)"},
      "The other beds and Eitan’s NULL fail the test, so only Ama and Bilal are left. If every member should stay, put the test in ON instead. Then it only decides which plots count as a match:",
      {code:"SELECT m.name, p.bed\nFROM members AS m\nLEFT JOIN plots AS p ON m.plot_id = p.id AND p.bed = 'North';", lang:"sql", label:"The test in ON"},
      {code:"name   bed\nAma    North\nBilal  North\nChen   NULL\nDana   NULL\nEitan  NULL\nFatou  NULL", lang:"txt", label:"Output (6 rows)"},
      {key:"In a left join, ON decides what counts as a match; WHERE then filters the finished rows. Test the right-hand table in WHERE only when you want unmatched rows to go (or with IS NULL, when you want only them)."},
      "There are also `RIGHT JOIN` (keep every row of the right table) and `FULL OUTER JOIN` (keep unmatched rows from both). SQLite added both in version 3.39.0 (2022), so older SQLite tools may not have them. A right join is a left join with the tables swapped, so most people write left joins only.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Type the “members without a plot” query from the previous card and run it. Expected: Eitan.",
      {code:"SELECT m.name\nFROM members AS m\nLEFT JOIN plots AS p ON m.plot_id = p.id\nWHERE p.id IS NULL;", lang:"sql", label:"Type this"},
      "Then change the last line to `WHERE p.id IS NOT NULL`. Expected: the other 5 members, the same as an inner join."
    ]},
    {h:"Join, then summarize", body:[
      "Joins and GROUP BY work together. How much did each bed produce? Harvests know the member, members know the plot, plots know the bed, so it takes two joins:",
      {code:"SELECT p.bed, SUM(h.kg) AS kg\nFROM harvests AS h\nJOIN members AS m ON h.member_id = m.id\nJOIN plots AS p ON m.plot_id = p.id\nGROUP BY p.bed\nORDER BY kg DESC;", lang:"sql", label:"Kilograms per bed (two inner joins)"},
      {code:"bed    kg\nSouth  21\nNorth  9\nEast   5.5", lang:"txt", label:"Output (3 rows)"},
      "That adds up to 35.5 kg, but the garden harvested 46 kg (`SELECT SUM(kg) FROM harvests`). Eitan’s 10.5 kg of squash disappeared, because the second inner join found no plot for him. Make that join a `LEFT JOIN`:",
      {code:"SELECT p.bed, SUM(h.kg) AS kg\nFROM harvests AS h\nJOIN members AS m ON h.member_id = m.id\nLEFT JOIN plots AS p ON m.plot_id = p.id\nGROUP BY p.bed\nORDER BY kg DESC;", lang:"sql", label:"The same, keeping every harvest"},
      {code:"bed    kg\nSouth  21\nNULL   10.5\nNorth  9\nEast   5.5", lang:"txt", label:"Output (4 rows)"},
      "Now the four rows add up to 46 kg. Whether to show the NULL row is your decision, but it should be a decision, not an accident.",
      "Per-member summaries use the same idea. This one keeps every member, even anyone with no harvests yet:",
      {code:"SELECT m.name, COUNT(h.id) AS harvests, TOTAL(h.kg) AS kg\nFROM members AS m\nLEFT JOIN harvests AS h ON h.member_id = m.id\nGROUP BY m.id, m.name\nORDER BY kg DESC;", lang:"sql", label:"Harvests and kilograms per member"},
      {code:"name   harvests  kg\nChen   2         11.5\nEitan  1         10.5\nDana   2         9.5\nAma    2         6.5\nFatou  1         5.5\nBilal  2         2.5", lang:"txt", label:"Output (6 rows)"},
      "`COUNT(h.id)` counts real harvests, so a member with none would show 0. `COUNT(*)` would show 1 for the NULL-filled row. `TOTAL` (Lesson 6) gives 0 instead of NULL. Grouping by `m.id` as well as `m.name` keeps two members who share a name apart. On the garden data every member has at least one harvest. The Data Lab’s second test database includes one who doesn’t, which is why its JOIN challenge catches a left join from members.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Type the bed query with two inner joins from the previous card, and run it. Expected: 3 rows.",
      {code:"SELECT p.bed, SUM(h.kg) AS kg\nFROM harvests AS h\nJOIN members AS m ON h.member_id = m.id\nJOIN plots AS p ON m.plot_id = p.id\nGROUP BY p.bed\nORDER BY kg DESC;", lang:"sql", label:"Type this"},
      "Change the second `JOIN` to `LEFT JOIN` and run it again: 4 rows, one with bed NULL. Then check the total yourself: `SELECT SUM(kg) FROM harvests;` gives 46."
    ]},
    {h:"Fan-out: when a join repeats rows", body:[
      "Joins can also make totals too **big**. Try totaling the plot area after joining plots to harvests:",
      {code:"SELECT SUM(p.size_m2)\nFROM plots AS p\nJOIN members AS m ON m.plot_id = p.id\nJOIN harvests AS h ON h.member_id = m.id;", lang:"sql", label:"Plot area after a join"},
      {code:"SUM(p.size_m2)\n56", lang:"txt", label:"Output (1 row)"},
      "But the plots cover only 33 m² (`SELECT SUM(size_m2) FROM plots`). Each plot row is repeated once per harvest from it, so plots with two harvests are counted twice. This is called **fan-out**, and it is the most common way joined numbers go wrong.",
      {list:[
        "Add up each measurement in its own table: plot areas from plots, weights from harvests.",
        "Count rows before and after each join. If one plot becomes two rows, any total of plot columns will be too big.",
        "When a total looks too big or too small, run the same total on the single table and compare."
      ]}
    ]}
   ],
   try:[
    {id:"t3u9-l4-x3", after:1, type:"sort", q:"Does Eitan (who has harvests, but no plot: plot_id NULL) appear in the result of each query?", buckets:["Eitan appears","Eitan doesn’t appear"], items:[
      {t:"members JOIN plots ON m.plot_id = p.id", b:1, why:"An inner join keeps only matches, and NULL matches no plot."},
      {t:"members LEFT JOIN plots ON m.plot_id = p.id", b:0, why:"A left join keeps every member; Eitan’s bed shows NULL."},
      {t:"the LEFT JOIN above, plus WHERE p.bed = 'North'", b:1, why:"Eitan’s NULL bed fails the WHERE test, so the filter removes him again."},
      {t:"the LEFT JOIN above, plus WHERE p.id IS NULL", b:0, why:"This keeps only unmatched members: just Eitan."},
      {t:"harvests JOIN members ON h.member_id = m.id", b:0, why:"Eitan has a harvest (10.5 kg of squash), and it matches his member row."},
      {t:"plots LEFT JOIN members ON m.plot_id = p.id", b:1, why:"Here plots is the left table, so every plot is kept. Eitan isn’t on any plot, so he never matches."}
    ]},
    {id:"t3u9-l4-x6", after:1, type:"match", q:"Match each way of combining two tables to what it returns.", pairs:[
      ["INNER JOIN … ON","Only the pairs that match","Rows without a partner in the other table are dropped."],
      ["LEFT JOIN … ON","Every row of the first table, with NULLs where nothing matches","The left table is kept whole."],
      ["A comma with no ON or WHERE","Every row paired with every row","The Cartesian product: 6 × 10 = 60 rows for members and harvests."],
      ["FULL OUTER JOIN … ON","Matches, plus unmatched rows from both sides","It’s a left join and a right join together (in SQLite since 3.39.0)."]
    ]},
    {id:"t3u9-l4-x4", after:2, type:"mcq", q:"Kenji joins harvests → members → plots with two inner joins and totals kg by bed: South 21, North 9, East 5.5. That’s 35.5 kg, but the garden harvested 46 kg. What happened?", options:[
      {t:"Eitan has no plot, so the inner join to plots dropped his 10.5 kg", ok:true, why:"Right. A LEFT JOIN to plots keeps his harvest, in a group whose bed is NULL."},
      {t:"SUM ignores decimals", why:"SUM adds decimals correctly; 21 + 9 + 5.5 is exactly 35.5."},
      {t:"GROUP BY loses one row from each bed", why:"Grouping never loses rows; every row belongs to some group. The rows were lost earlier, at the join."},
      {t:"The harvests table has duplicate rows", why:"Duplicates would make the total bigger, not smaller."}
    ]},
    {id:"t3u9-l4-x8", after:2, type:"explain", q:"Totaling the garden’s harvests by bed with two inner joins (harvests → members → plots) gives 35.5 kg, but the garden harvested 46 kg in all. Explain where the missing 10.5 kg went, and how to fix it.", model:"An inner join keeps only rows that find a match. Eitan’s 10.5 kg of squash joins to members fine, but his `plot_id` is NULL, so the second join to plots finds no matching plot and drops the row. Making that join a LEFT JOIN keeps every row from the left side and fills the plot columns with NULL, so a fourth row appears: bed NULL, 10.5 kg. The general habit: compare totals and row counts before and after each join, so lost or doubled rows are a decision, not an accident.", points:["Says an inner join drops rows with no match", "Identifies Eitan’s harvest and his NULL `plot_id` as the cause", "Says a LEFT JOIN keeps the row, with NULL for the bed", "Recommends checking totals or row counts after each join"]},
    {id:"t3u9-l4-x7", after:3, type:"mcq", q:"Joining plots → members → harvests and running `SUM(p.size_m2)` gives 56 m², but the plots cover 33 m². Why?", options:[
      {t:"Each plot row is repeated once per harvest", ok:true, why:"Right: fan-out. Each plot’s size is added several times. Total plot area from the plots table on its own, or summarize harvests first and join afterward."},
      {t:"The join dropped some plots", why:"Dropping plots would make the total smaller than 33, not bigger."},
      {t:"SQLite rounds REAL numbers up when it adds them", why:"No rounding happens; the extra area comes from repeated rows."},
      {t:"size_m2 is stored as text", why:"Text would cause odd sorting, not a larger sum. The values are numbers."}
    ]}
   ],
   apply:{intro:"The Data Lab has no LEFT JOIN challenge yet, so both tasks use the SQL scratchpad. Everything **works on a phone**.", tasks:[
     {t:"Who is missing? (works on a phone, about 10 minutes)", how:["Write a left join that lists every plot with the name of its member: start `FROM plots AS p LEFT JOIN members AS m ON m.plot_id = p.id`. How many rows, and is anyone missing a member?","Write a query that lists the members who have **no harvests**, using `LEFT JOIN harvests` and `IS NULL`. On the garden data, the answer is no rows: every member has harvested."], write:"My two queries and what they showed…"},
     {t:"Kilograms per square meter (works on a phone, about 15 minutes)", how:["Which member gets the most from each square meter of their plot? Start from this skeleton, and add the SELECT line and the rest: `FROM members AS m JOIN plots AS p ON m.plot_id = p.id JOIN harvests AS h ON h.member_id = m.id`.","Show `m.name` and `ROUND(SUM(h.kg) / p.size_m2, 2) AS kg_per_m2`. Group by `m.id, m.name, p.size_m2`, and sort highest first.","Explain in one sentence why Eitan isn’t in your result, and whether that’s right for this question."], write:"My query, the top member, and my sentence about Eitan…"}
   ], proof:"Every plot has a member (5 rows: 1 Ama, 2 Bilal, 3 Chen, 4 Dana, 5 Fatou). The no-harvest query returns no rows. Kilograms per square meter: Dana 1.9, Chen 1.44, Ama 1.08, Bilal 0.63, Fatou 0.55. Eitan has no plot, so there is no area to divide by, and leaving him out is right for this question."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Joins” (section “Using different join types in analysing your data”)"},{book:"swc", where:"Databases and SQL → “Combining Data”"}]
  },
  /* ===================== LESSON 9 · Your own tables ===================== */
  {id:"t3u9-l5", title:"Making tables: CREATE TABLE, INSERT and a CSV", minutes:100,
   hook:{q:"A column of rainfall numbers was stored as text: '9', '21', '35', '48', '62' and '70'. You sort it largest first with `ORDER BY rain_mm DESC`. Which value comes first?", options:["70","9","21","62"], answer:1, reveal:"**9.** Text is sorted character by character, and the character “9” comes after “7”, “6”, “4”, “3” and “2”. Spreadsheets have the same “numbers stored as text” problem. In this lesson you create your own tables, choose each column’s type, and load data from a CSV file, so you can see where such problems start."},
   goals:[
     "Create a table with `CREATE TABLE` and add rows with `INSERT INTO … VALUES`",
     "Choose column types, and explain SQLite’s flexible typing and `STRICT` tables",
     "Join a table you made to the garden data",
     "Use DB Browser for SQLite on a computer: save changes, import a CSV and check the column types"
   ],
   learn:[
    {h:"Building a table in the Data Lab", body:[
      {lead:"So far you have only read tables. Two statements make your own: CREATE TABLE builds an empty table, and INSERT adds rows to it."},
      "**Time for this lesson:** about 25 minutes of reading and about 75 minutes of practice. The practice includes three Your turn tasks, the Try questions, the check questions and the Apply tasks. The Your turn tasks **work on a phone**. The DB Browser tasks **need a computer** and are optional (about 35 minutes more).",
      "Suppose a member kept the garden’s monthly rainfall (invented numbers). This builds a table for it and fills it:",
      {code:"CREATE TABLE rainfall (month TEXT, rain_mm INTEGER);\nINSERT INTO rainfall VALUES\n  ('2026-05', 62), ('2026-06', 48), ('2026-07', 21),\n  ('2026-08', 35), ('2026-09', 70);\nSELECT * FROM rainfall;", lang:"sql", label:"Three statements"},
      {code:"month    rain_mm\n2026-05  62\n2026-06  48\n2026-07  21\n2026-08  35\n2026-09  70", lang:"txt", label:"Output (5 rows)"},
      {list:[
        "`CREATE TABLE rainfall (…)` makes a new, empty table. Inside the parentheses, each column has a name and a **type**, separated by commas.",
        "`INSERT INTO rainfall VALUES` adds rows. Each pair of parentheses is one row, with the values in the same order as the columns. Text goes in single quotes, as always.",
        "Each statement ends with `;`. The Lab runs them one after another."
      ]},
      "The type says what kind of value belongs in a column. SQLite, the database system the Data Lab uses, has five kinds of value:",
      {table:[["Type","Holds","Garden example"],["INTEGER","Whole numbers","joined: 2021"],["REAL","Decimal numbers","kg: 2.5"],["TEXT","Text","crop: 'beans'"],["BLOB","Raw bytes, such as an image","(not used here)"],["NULL","No value (Lesson 6)","Eitan’s plot_id"]]},
      "Lesson 1 called the description of a database’s tables its [[schema-db|schema]]. CREATE TABLE statements are how a schema is written. The Data Lab builds the garden tables with three of them, such as `CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT, joined INTEGER, plot_id INTEGER);`. `PRIMARY KEY` marks the primary key (Lesson 1).",
      {fig:'<svg viewBox="0 0 340 282"><defs><marker id="t3u9r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="12" y="20">What happens when you press ▶ Run</text><rect class="d-lup" x="12" y="32" width="316" height="44" rx="8" stroke-width="1.5"/><text x="22" y="52">1. A fresh garden database</text><text x="22" y="68" class="s">members, plots, harvests, as always</text><path class="d-ink" d="M170,80 V98" stroke-width="2" marker-end="url(#t3u9r)"/><rect class="d-gold" x="12" y="102" width="316" height="44" rx="8" stroke-width="1.5"/><text x="22" y="122">2. Your statements, in order</text><text x="22" y="138" class="s">CREATE TABLE, INSERT, then SELECT</text><path class="d-ink" d="M170,150 V168" stroke-width="2" marker-end="url(#t3u9r)"/><rect class="d-sage" x="12" y="172" width="316" height="44" rx="8" stroke-width="1.5"/><text x="22" y="192">3. The last result is shown</text><text x="22" y="208" class="s">under Result, with its row count</text><path class="d-ink" d="M170,220 V238" stroke-width="2" marker-end="url(#t3u9r)"/><rect class="d-panel" x="12" y="242" width="316" height="36" rx="8" stroke-width="1.5"/><text x="22" y="265">4. The database is thrown away</text></svg>', alt:"Four steps. 1: a fresh garden database with members, plots and harvests. 2: your statements run in order: CREATE TABLE, INSERT, then SELECT. 3: the last result is shown under Result with its row count. 4: the database is thrown away.", cap:"Every Run starts again from step 1. To use your table, keep its CREATE TABLE and INSERT lines at the top of the box."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "In the SQL scratchpad, delete what’s in the box and type the three statements from the start of this lesson (here they are again). You can type each one on a single line. Press **▶ Run**. Expected: the 5 months, from 2026-05 (62) to 2026-09 (70).",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"CREATE TABLE rainfall (month TEXT, rain_mm INTEGER);\nINSERT INTO rainfall VALUES\n  ('2026-05', 62), ('2026-06', 48), ('2026-07', 21),\n  ('2026-08', 35), ('2026-09', 70);\nSELECT * FROM rainfall;", lang:"sql", label:"Type this"},
      "Now add one more row for October at the end of the INSERT: `, ('2026-10', 9)` just before the semicolon. Run it again: 6 rows. If several statements return a table, the Lab shows only the last one."
    ]},
    {h:"Joining your table to the garden data", body:[
      "Your rainfall table shares the month column with harvests, so you can join them by month and compare:",
      {code:"SELECT h.month, SUM(h.kg) AS kg, r.rain_mm\nFROM harvests AS h\nJOIN rainfall AS r ON r.month = h.month\nGROUP BY h.month, r.rain_mm\nORDER BY h.month;", lang:"sql", label:"Harvest and rain per month"},
      {code:"month    kg    rain_mm\n2026-05  3.5   62\n2026-06  5     48\n2026-07  12.5  21\n2026-08  18.5  35\n2026-09  6.5   70", lang:"txt", label:"Output (5 rows)"},
      "This join matches text with text (`'2026-07'` with `'2026-07'`), not a foreign key with a primary key. Any columns with the same meaning can be joined. With only five months, nobody should draw a conclusion about rain and harvests from this table.",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Keep your CREATE TABLE and INSERT lines (with the five months) at the top of the box. Under them, type the join above, and run it. Expected: the 5 rows above. If you get “no such table: rainfall”, the CREATE TABLE line is missing or misspelled: each Run starts from a fresh database."
    ]},
    {h:"Types matter", body:[
      "What if rain_mm were TEXT? Change `rain_mm INTEGER` to `rain_mm TEXT` in the CREATE TABLE line, add the October row, and sort:",
      {code:"CREATE TABLE rainfall (month TEXT, rain_mm TEXT);\nINSERT INTO rainfall VALUES\n  ('2026-05', 62), ('2026-06', 48), ('2026-07', 21),\n  ('2026-08', 35), ('2026-09', 70), ('2026-10', 9);\nSELECT * FROM rainfall ORDER BY rain_mm DESC;", lang:"sql", label:"Numbers in a TEXT column"},
      {code:"month    rain_mm\n2026-10  9\n2026-09  70\n2026-05  62\n2026-06  48\n2026-08  35\n2026-07  21", lang:"txt", label:"Output (6 rows)"},
      "SQLite stored each number as text, because the column is TEXT. Text is sorted character by character, and “9” comes after “7”, so 9 mm is “largest”. With `rain_mm INTEGER`, the same query puts 70 first and 9 last.",
      "SQLite is unusually forgiving about types. Its documentation calls this **flexible typing**: a column’s type is a preference, not a rule. In our test it stored the text `'soon'` in the INTEGER column rain_mm without complaint. PostgreSQL refused the same kind of row (“invalid input syntax for type integer”). Since version 3.37.0 (2021), you can add the word `STRICT` after a table’s definition. Then SQLite refuses wrong types too:",
      {code:"CREATE TABLE rainfall (month TEXT, rain_mm INTEGER) STRICT;\nINSERT INTO rainfall VALUES ('2026-05', 62), ('2026-10', 'soon');\nSELECT * FROM rainfall;", lang:"sql", label:"A STRICT table"},
      {code:"SQLite says: cannot store TEXT value in INTEGER column rainfall.rain_mm", lang:"txt", label:"Output (an error)"},
      "Keys are checked too. A primary key must be unique, so a second member with id 3 is refused:",
      {code:"SQLite says: UNIQUE constraint failed: members.id", lang:"txt", label:"Output (an error)"},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Type the “Numbers in a TEXT column” statements from the previous card and run them. Expected: 9 first.",
      {code:"CREATE TABLE rainfall (month TEXT, rain_mm TEXT);\nINSERT INTO rainfall VALUES\n  ('2026-05', 62), ('2026-06', 48), ('2026-07', 21),\n  ('2026-08', 35), ('2026-09', 70), ('2026-10', 9);\nSELECT * FROM rainfall ORDER BY rain_mm DESC;", lang:"sql", label:"Type this"},
      "Change `TEXT` to `INTEGER` for rain_mm and run again: 70 first. Then try adding a member: `INSERT INTO members VALUES (7, 'Gia', 2026, NULL); SELECT * FROM members;`. Expected: 7 rows, with Gia at the end. Change her id to 3 and run again: the UNIQUE error above."
    ]},
    {h:"SQLite on your own computer", body:[
      "An SQLite database is a single file, often ending in .sqlite, .sqlite3 or .db. You can copy it and back it up like any other file. To open one, you need a program that includes SQLite. Some common choices:",
      {list:[
        "**DB Browser for SQLite**: a free, open-source desktop app for Windows, macOS and Linux. It shows tables like a spreadsheet and has a tab for running SQL. The Data Carpentry SQL lesson uses it. It **needs a computer**.",
        "**The sqlite3 command-line program**, for people who are comfortable in a [[terminal]].",
        "**Programming languages**: Python includes a `sqlite3` module. [[r-language|R]] reaches SQLite through the DBI and RSQLite [[r-package|packages]].",
        "**On a phone**: DB Browser has no phone version. The Data Lab runs the same SQLite engine in your browser."
      ]},
      "DB Browser’s window has four tabs. **Database Structure** shows tables and their columns. **Browse Data** shows rows, with filters. **Edit Pragmas** has settings you can usually leave alone. **Execute SQL** is where you type queries and press ▶ to run them.",
      {warn:"In DB Browser, changes such as creating a table or importing data aren’t saved to the file until you click **Write Changes** ([[kbd:Ctrl]] + [[kbd:S]]). If you close DB Browser with unsaved changes, it asks whether to save them. **Revert Changes** goes back to the last saved state. Once written, a change can’t be undone, so keep a copy of the file before big changes. Two more statements change data: `UPDATE` changes values and `DELETE` removes rows. This unit doesn’t need them. Plain SELECT queries never change anything."},
      "To rebuild the Data Lab’s garden database on your computer, create a new database in DB Browser, paste this into **Execute SQL** and run it. Then click Write Changes. This script is for DB Browser only. Don’t paste it into the Data Lab’s scratchpad: the garden tables are already there, so SQLite stops with “table members already exists”.",
      {code:"CREATE TABLE members (\n  id INTEGER PRIMARY KEY,\n  name TEXT,\n  joined INTEGER,\n  plot_id INTEGER\n);\nCREATE TABLE plots (\n  id INTEGER PRIMARY KEY,\n  bed TEXT,\n  size_m2 REAL\n);\nCREATE TABLE harvests (\n  id INTEGER PRIMARY KEY,\n  member_id INTEGER,\n  crop TEXT,\n  kg REAL,\n  month TEXT\n);\nINSERT INTO members VALUES\n  (1, 'Ama', 2021, 1), (2, 'Bilal', 2024, 2),\n  (3, 'Chen', 2019, 3), (4, 'Dana', 2023, 4),\n  (5, 'Eitan', 2020, NULL), (6, 'Fatou', 2025, 5);\nINSERT INTO plots VALUES\n  (1, 'North', 6), (2, 'North', 4), (3, 'South', 8),\n  (4, 'South', 5), (5, 'East', 10);\nINSERT INTO harvests VALUES\n  (1, 1, 'beans', 2.5, '2026-06'),\n  (2, 1, 'tomatoes', 4, '2026-07'),\n  (3, 2, 'beans', 1, '2026-06'),\n  (4, 3, 'kale', 3.5, '2026-05'),\n  (5, 3, 'tomatoes', 8, '2026-08'),\n  (6, 4, 'beans', 3, '2026-07'),\n  (7, 5, 'squash', 10.5, '2026-08'),\n  (8, 2, 'kale', 1.5, '2026-06'),\n  (9, 6, 'tomatoes', 5.5, '2026-07'),\n  (10, 4, 'squash', 6.5, '2026-09');", lang:"sql", label:"The garden database, for DB Browser (needs a computer)", cap:"The same tables and rows as the Data Lab. The spaces at the start of lines only help people read."}
    ]},
    {h:"Importing a CSV", body:[
      "Real data usually arrives as a file, most often a [[csv|CSV]]. DB Browser turns a CSV into a table with **File → Import → Table from CSV file…**. Here is the rainfall data as a CSV:",
      {code:"month,rain_mm\n2026-05,62\n2026-06,48\n2026-07,21\n2026-08,35\n2026-09,70", lang:"txt", label:"rainfall.csv"},
      "The import window shows a preview and a few settings. Check them before clicking OK:",
      {list:[
        "**Table name**: it suggests the file name (rainfall).",
        "**Column names in first line**: check it when the first row holds headings, as here.",
        "**Field separator**: a comma here; a semicolon or Tab for other files ([[tsv|TSV]]).",
        "**Encoding**: UTF-8 for nearly all modern files (see [[utf-8]]). The wrong encoding turns accented letters into nonsense."
      ]},
      "After the import, always check the column types in **Database Structure**. A column of numbers with one stray word can arrive as TEXT, with the sorting problem you saw above. Fix a type with **Modify Table…**, then click Write Changes. The other way, **File → Export → Table(s) as CSV file…** writes a table out, and DB Browser can also export JSON ([[json]]).",
      {tip:"No computer today? You already did the important part in the Data Lab: the CREATE TABLE and INSERT lines are what an import produces. On a computer, the import saves you the typing for a file with hundreds of rows."}
    ]}
   ],
   try:[
    {id:"t3u9-l5-x9", after:0, type:"number", q:"In the Data Lab, Kenji runs these four statements together. What does the last one show?\n\n`CREATE TABLE tools (id INTEGER, name TEXT);`\n`INSERT INTO tools VALUES (1, 'spade'), (2, 'rake');`\n`INSERT INTO tools VALUES (3, 'hoe');`\n`SELECT COUNT(*) FROM tools;`", answer:3, tol:0, unit:"rows", why:"The first INSERT adds two rows (two pairs of parentheses), the second adds one: 3 rows.", wrongs:[
      {v:2, tol:0, why:"That counts only the INSERT statements. The first one has two pairs of parentheses, so it adds two rows."},
      {v:0, tol:0, why:"The table starts empty, but both INSERT statements run before the SELECT, in the same Run."}
    ]},
    {id:"t3u9-l5-x5", after:2, type:"number", q:"A rain_mm column was imported as TEXT, holding 9, 21, 35, 48, 62 and 70. What value does `SELECT rain_mm FROM rainfall ORDER BY rain_mm DESC LIMIT 1;` return?", answer:9, tol:0, unit:"mm", why:"Text is sorted character by character, and “9” comes after “7”, “6”, “4”, “3” and “2”. So 9 is the “largest” text. Change the column to INTEGER and it correctly gives 70.", wrongs:[
      {v:70, tol:0, why:"That’s the answer for numbers. Stored as text, “70” starts with 7, which sorts before 9."},
      {v:21, tol:0, why:"21 is the smallest number, so it can’t come first in a descending sort, as text or as a number. As text, the value that sorts last (and so comes first with DESC) is “9”."}
    ]},
    {id:"t3u9-l5-x10", after:2, type:"mcq", q:"Bilal runs `INSERT INTO members VALUES (3, 'Gia', 2026, NULL);` on the garden database, where member 3 is Chen. What happens?", options:[
      {t:"SQLite refuses: “UNIQUE constraint failed: members.id”", ok:true, why:"Right. `id` is the primary key, so each value may appear only once. Give Gia a new id, such as 7."},
      {t:"Chen’s row is replaced by Gia’s", why:"An INSERT never replaces a row. The primary key stops the duplicate, and Chen’s row stays."},
      {t:"Both rows are kept, with id 3 twice", why:"That’s what a primary key prevents: two rows with the same key couldn’t be told apart."},
      {t:"Gia is added with the next free id, 7", why:"SQLite chooses an id only when you leave it out. Here the INSERT gives 3 directly, so it is refused."}
    ]},
    {id:"t3u9-l5-x1", after:3, type:"mcq", q:"Ana imports a CSV into a new table in DB Browser, runs a few SELECT queries, and closes the program. What happens to the imported table?", options:[
      {t:"DB Browser asks whether to save; if she says no, the table isn’t in the file", ok:true, why:"Right. Imports and other changes wait until Write Changes ([[kbd:Ctrl]] + [[kbd:S]]). DB Browser asks about unsaved changes when you close it."},
      {t:"It was saved automatically when the import finished", why:"DB Browser keeps changes waiting until you click Write Changes, so you can still Revert."},
      {t:"The SELECT queries deleted it", why:"SELECT only reads; it never changes or removes data."},
      {t:"It’s saved inside the CSV file", why:"The CSV is only read. The new table is stored in the database file, once written."}
    ]},
    {id:"t3u9-l5-x6", after:4, type:"order", q:"Put the steps of importing a CSV into DB Browser for SQLite in order.", items:[
      {t:"Open or create the database file", why:"An import adds a table to an open database."},
      {t:"Choose File → Import → Table from CSV file… and pick the file", why:"This opens the import window with a preview."},
      {t:"Check the table name, “Column names in first line” and the separator", why:"Wrong settings give one squashed column or a heading row as data."},
      {t:"Click OK", why:"DB Browser creates the table and adds the rows."},
      {t:"Check the column types in Database Structure, fixing them with Modify Table if needed", why:"Numbers imported as text sort and compare wrongly."},
      {t:"Click Write Changes", why:"Only now is the new table saved in the file."}
    ]}
   ],
   apply:{intro:"The first task works on a phone. The second needs a computer and is optional.", tasks:[
     {t:"A table of your own (works on a phone, about 15 minutes)", how:["In the SQL scratchpad, create a small table about the garden, such as `tools (id INTEGER PRIMARY KEY, name TEXT, bed TEXT)`, and insert at least four rows.","Write two queries on it: one with WHERE and one with GROUP BY bed and COUNT(*).","Keep the CREATE TABLE and INSERT lines at the top for every Run."], write:"My CREATE TABLE, INSERT and two queries, with results…"},
     {t:"Install DB Browser for SQLite (optional, needs a computer, about 15 minutes)", how:{
       win:["These steps are for Windows 10 and 11. Go to **sqlitebrowser.org/dl** and download the **Standard installer for 64-bit Windows** (an .msi file). Check the page for the current version.","Run it and follow the steps.","If there’s no desktop icon, open the Start menu and type **DB Browser** to find it."],
       mac:["Go to **sqlitebrowser.org/dl** and download the macOS version (a .dmg file).","Open the .dmg and drag **DB Browser for SQLite** into **Applications**.","Open it from Applications. The first time, macOS asks whether you’re sure you want to open an app downloaded from the internet: click **Open**. If macOS says it can’t be opened or checked, go to **System Settings → Privacy & Security**, scroll down and click **Open Anyway**."],
       chromeos:["Turn on Linux: **Settings → About ChromeOS → Developers → Linux development environment → Set up**. If the option is missing, your administrator may have turned Linux off. Use the Data Lab instead.","Open the **Terminal** app and type `sudo apt update`, then `sudo apt install sqlitebrowser`. (`sudo` runs a command with administrator rights inside Linux; only use it for commands you understand.)","Open **DB Browser for SQLite** from the Launcher’s Linux apps folder. Its version may be older than the website’s; that’s fine for this unit."],
       phone:["iPhone and Android: DB Browser for SQLite has no phone version.","Use the Data Lab for every query in this unit, as in the first task.","Read the computer steps so you know what to expect later."]
     }},
     {t:"Build the garden database and import a CSV (optional, needs a computer, about 20 minutes)", how:["In DB Browser, click **New Database** and save the file as `garden.sqlite`. If a window for defining a table opens, click **Cancel**.","Open the **Execute SQL** tab, paste the garden script from this lesson and press ▶ to run it. Click **Write Changes**.","Make `rainfall.csv`: type the six lines from this lesson into a plain-text editor (Notepad on Windows; TextEdit on a Mac after **Format → Make Plain Text**).","Choose **File → Import → Table from CSV file…** and pick the file. Check that **Column names in first line** is checked and the separator is a comma. Then click **OK**.","In **Database Structure**, expand the rainfall table and check the type of rain_mm. If it isn’t INTEGER, fix it with **Modify Table…**. Then click **Write Changes**.","In **Execute SQL**, run the month join from this lesson and compare your result with the one shown. (DB Browser may show whole numbers stored as REAL with a decimal point, such as 5.0.)"], write:"What I checked, and anything that surprised me…"}
   ], proof:"On a phone: your own table and two queries with results. On a computer: a garden.sqlite file with four tables (members, plots, harvests and rainfall), and the month join’s result: 2026-07 had 12.5 kg with 21 mm of rain, 2026-08 had 18.5 kg with 35 mm."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Using DB Browser for SQLite” and “Creating tables and views” (section “Using the DB Browser application to create tables”)"},{book:"swc", where:"Databases and SQL → “Creating and Modifying Data”"}]
  },
  /* ===================== LESSON 10 · Table design (new id t3u9-l10) ===================== */
  {id:"t3u9-l10", title:"Designing tables that stay correct", minutes:95,
   hook:{q:"The garden starts monthly work days. Each member comes to many work days, and each work day has many members. Where should the database record who came to which day?", options:["A list of day dates typed into one cell of the members table","A column for each work day in the members table","A new table with one row per member per day","A list of member names typed into one cell of a work days table"], answer:2, reveal:"**A new table with one row per member per day.** A many-to-many link needs a table of its own, often called a linking table. Lists typed into one cell break the first rule of good design, and a column per day means changing the table every month. This lesson gives four plain rules for good tables, shows how to build a linking table, and how to let the database guard your rules for you."},
   goals:[
     "Apply four rules of good table design (normalization) and spot tables that break them",
     "Store a many-to-many link in a linking table with a two-column primary key",
     "Make the database check your rules with `NOT NULL`, `REFERENCES` and `PRAGMA foreign_keys = ON`",
     "Save a query as a view with `CREATE VIEW`"
   ],
   learn:[
    {h:"Four rules for good tables", body:[
      {lead:"Designing tables so that each fact is stored once, in the one place it belongs, is called normalization."},
      "**Time for this lesson:** about 20 minutes of reading and about 75 minutes of practice. The practice includes three Your turn tasks, the Try questions, the check questions and the Apply task. Everything **works on a phone**.",
      "[[normalisation|Normalization]] sounds technical, but Software Carpentry’s “Data Hygiene” episode sums it up in four rules:",
      {ol:[
        "**Every value is atomic**: one plain value per cell, not “beans, kale” or “Ama Sato, 2021”. Store parts you might use separately in separate columns.",
        "**Every record has a primary key**: a value, or a combination of values, that is unique to it.",
        "**No redundant information**: don’t copy a member’s joining year onto every harvest. Store it once and point at it.",
        "**Units are stored explicitly**: a column called `kg`, or a separate units column, never “2.5 kg” typed into the values."
      ]},
      {fig:'<svg viewBox="0 0 340 316"><defs><marker id="t3u9n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-rose" x="10" y="10" width="320" height="92" rx="8" stroke-width="2"/><text x="20" y="32">One big sheet</text><text x="20" y="52" class="s">member · joined · bed · size_m2 ·</text><text x="20" y="69" class="s">crop · kg · month</text><text x="20" y="90" class="s">Ama, 2021, North, 6 repeated on every row</text><path class="d-ink" d="M170,108 V130" stroke-width="2" marker-end="url(#t3u9n)"/><text x="182" y="124" class="s">split by kind of thing</text><rect class="d-lup" x="6" y="140" width="104" height="100" rx="8" stroke-width="2"/><text x="58" y="160" text-anchor="middle">members</text><text x="14" y="180" class="mono">id</text><text x="14" y="197" class="mono">name</text><text x="14" y="214" class="mono">joined</text><text x="14" y="231" class="mono">plot_id</text><rect class="d-gold" x="118" y="140" width="104" height="83" rx="8" stroke-width="2"/><text x="170" y="160" text-anchor="middle">plots</text><text x="126" y="180" class="mono">id</text><text x="126" y="197" class="mono">bed</text><text x="126" y="214" class="mono">size_m2</text><rect class="d-sage" x="230" y="140" width="104" height="117" rx="8" stroke-width="2"/><text x="282" y="160" text-anchor="middle">harvests</text><text x="238" y="180" class="mono">id</text><text x="238" y="197" class="mono">member_id</text><text x="238" y="214" class="mono">crop</text><text x="238" y="231" class="mono">kg</text><text x="238" y="248" class="mono">month</text><text x="170" y="284" text-anchor="middle" class="s">Each fact is stored once: to move Ama</text><text x="170" y="302" text-anchor="middle" class="s">to another plot, change one value.</text></svg>', alt:"A pink box labeled One big sheet has columns member, joined, bed, size_m2, crop, kg and month. A note says Ama, 2021, North, 6 is repeated on every row. An arrow labeled split by kind of thing leads to three tables: members (id, name, joined, plot_id), plots (id, bed, size_m2) and harvests (id, member_id, crop, kg, month).", cap:"Normalizing the garden’s first spreadsheet. Each kind of thing gets its own table, and keys link them."},
      "The garden database already follows all four rules. That is why every lesson could answer its questions with a few lines of SQL. Use clear, lower-case column names with underscores (Unit 2’s advice): spaces in names force you to put them in double quotes in every query."
    ]},
    {h:"A linking table for many-to-many", body:[
      "Members come to many work days, and each work day has many members. Neither table can hold the other’s key in a single column. So a third, **linking table** records each attendance: one row per member per day. It has a **two-column primary key**, so the same member can’t be recorded twice for the same day:",
      {code:"CREATE TABLE workdays (id INTEGER PRIMARY KEY, day TEXT);\nCREATE TABLE attendance (\n  member_id INTEGER,\n  workday_id INTEGER,\n  PRIMARY KEY (member_id, workday_id)\n);\nINSERT INTO workdays VALUES (1, '2026-06-06'), (2, '2026-06-20');\nINSERT INTO attendance VALUES (1, 1), (3, 1), (3, 2), (6, 2);\nSELECT m.name, w.day\nFROM attendance AS a\nJOIN members AS m ON a.member_id = m.id\nJOIN workdays AS w ON a.workday_id = w.id\nORDER BY w.day, m.name;", lang:"sql", label:"Work days and who came"},
      {code:"name   day\nAma    2026-06-06\nChen   2026-06-06\nChen   2026-06-20\nFatou  2026-06-20", lang:"txt", label:"Output (4 rows)"},
      "Each attendance row holds two foreign keys. Two joins turn the number pairs back into names and dates. Chen came on both days, so his id appears in two rows, each with a different day."
    ]},
    {h:"Build a linking table yourself", body:[
      {h:"Your turn 1 · works on a phone · about 14 minutes"},
      "In the SQL scratchpad, type these statements (the same as on the previous card) and run them. You can type each statement on one line:",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"CREATE TABLE workdays (id INTEGER PRIMARY KEY, day TEXT);\nCREATE TABLE attendance (\n  member_id INTEGER,\n  workday_id INTEGER,\n  PRIMARY KEY (member_id, workday_id)\n);\nINSERT INTO workdays VALUES (1, '2026-06-06'), (2, '2026-06-20');\nINSERT INTO attendance VALUES (1, 1), (3, 1), (3, 2), (6, 2);\nSELECT m.name, w.day\nFROM attendance AS a\nJOIN members AS m ON a.member_id = m.id\nJOIN workdays AS w ON a.workday_id = w.id\nORDER BY w.day, m.name;", lang:"sql", label:"Type this"},
      "Expected: 4 rows: Ama and Chen on 2026-06-06, Chen and Fatou on 2026-06-20. Then add `(2, 2)` to the attendance INSERT, so Bilal came on the second day. Run it again: 5 rows.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Now record Chen at the first work day a second time. Add a new line after the attendance INSERT: `INSERT INTO attendance VALUES (3, 1);`. Run it:",
      {code:"SQLite says: UNIQUE constraint failed: attendance.member_id, attendance.workday_id", lang:"txt", label:"Output (an error)"},
      "Each column can repeat on its own (Chen’s 3 appears twice, day 1 appears twice), but the **pair** must be unique. Delete the extra line again."
    ]},
    {h:"Normal forms, in plain words", body:[
      "Database textbooks name the first steps of normalization **normal forms**. You don’t need the theory to use them, but you will meet the names:",
      {table:[["Normal form","In plain words","Garden example of breaking it"],["First (1NF)","One value per cell; no repeating columns such as crop1, crop2","“beans, kale” in one crop cell"],["Second (2NF)","If the key has two parts, every other column depends on both parts","A member’s name stored in the attendance table above: it depends on the member only, not on the day"],["Third (3NF)","Every other column depends only on the key, not on another ordinary column","Storing bed in members: bed belongs to the plot, not the member"]]},
      "All three say the same thing as rule 3: store each fact once, in the table where it belongs."
    ]},
    {h:"Letting the database guard the rules", body:[
      "A schema can hold rules that the database checks on every row. You have met PRIMARY KEY. Two more:",
      {list:[
        "`NOT NULL` makes a column required. A row without a value there is refused.",
        "`REFERENCES plots(id)` declares a foreign key: the value must be an id that exists in plots."
      ]},
      {code:"CREATE TABLE tools (id INTEGER PRIMARY KEY, name TEXT NOT NULL, bed TEXT);\nINSERT INTO tools VALUES (1, NULL, 'North');\nSELECT * FROM tools;", lang:"sql", label:"A required name"},
      {code:"SQLite says: NOT NULL constraint failed: tools.name", lang:"txt", label:"Output (an error)"},
      "In SQLite, foreign keys are **not checked unless you switch checking on**, for each connection, with `PRAGMA foreign_keys = ON;`. (A PRAGMA is an SQLite setting.) SQLite’s documentation says this is for compatibility with old databases. Most programs, the Data Lab among them, leave checking off. The Data Lab’s garden tables don’t declare foreign keys at all: the links work only because the queries use them consistently.",
      {code:"PRAGMA foreign_keys = ON;\nCREATE TABLE members2 (\n  id INTEGER PRIMARY KEY,\n  name TEXT,\n  joined INTEGER,\n  plot_id INTEGER REFERENCES plots(id)\n);\nINSERT INTO members2 VALUES (1, 'Ama', 2021, 99);\nSELECT * FROM members2;", lang:"sql", label:"Checking a foreign key"},
      {code:"SQLite says: FOREIGN KEY constraint failed", lang:"txt", label:"Output (an error)"},
      "There is no plot 99, so the row is refused. A NULL plot_id is still accepted: “no plot” isn’t a broken link. Add `NOT NULL` too if every member must have a plot.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Type the “Checking a foreign key” statements and run them: the error above. Then try three changes, one at a time, and predict each result before you run it. (1) Change 99 to 3: 1 row, Ama with plot 3. (2) Change it to NULL: 1 row, with plot_id NULL. (3) Put 99 back and delete the PRAGMA line: 1 row with plot_id 99, because nothing is checked."
    ]},
    {h:"Views: a saved query", body:[
      "Normalized tables are for **storing** data. For a report or a chart you often want one wide table again, with names instead of ids. A query makes it on demand, and `CREATE VIEW` saves that query under a name:",
      {code:"CREATE VIEW harvest_log AS\n  SELECT m.name, h.crop, h.kg\n  FROM harvests AS h\n  JOIN members AS m ON h.member_id = m.id;\nSELECT * FROM harvest_log WHERE kg > 5;", lang:"sql", label:"A view"},
      {code:"name   crop      kg\nChen   tomatoes  8\nEitan  squash    10.5\nFatou  tomatoes  5.5\nDana   squash    6.5", lang:"txt", label:"Output (4 rows)"},
      "A view stores the query, not the data. Each time you use it, the join runs again on the current tables. So a harvest added later appears in the view at once, and nothing is stored twice. A table made from the same query would be a snapshot that goes out of date."
    ]}
   ],
   try:[
    {id:"t3u9-l5-x2", after:3, type:"sort", q:"Good table design, or a problem?", buckets:["Good design","A problem"], items:[
      {t:"A harvests table that stores member_id rather than the member’s name", b:0, why:"The name is stored once, in members; harvests just point at it."},
      {t:"A crop column holding “beans, kale”", b:1, why:"Not atomic: two values in one cell. Use one row per crop."},
      {t:"The member’s joining year copied onto every harvest row", b:1, why:"Redundant: it belongs in members, stored once."},
      {t:"A weight column with values like “2.5 kg”", b:1, why:"The unit turns numbers into text. Name the column kg and store just the number."},
      {t:"An attendance table with member_id and workday_id as a two-part key", b:0, why:"The standard way to store a many-to-many link."},
      {t:"A bed column in members as well as in plots", b:1, why:"The bed belongs to the plot (third normal form). Two copies can disagree."}
    ]},
    {id:"t3u9-l1-x4", after:0, type:"spot", q:"A member logs this harvest row in the old one-big-sheet design. Which cells break the rule “one plain value per cell”?", ask:"breaks the rule", mono:true, parts:[
      {t:"Ama", flag:false, why:"One plain value. (In the database it becomes a member_id, because the name belongs in members: that’s the “no redundant information” rule, a different one.)"}," | ",
      {t:"North", flag:false, why:"A single bed name: one value in one cell."}," | ",
      {t:"beans, kale", flag:true, why:"Two crops in one cell. You can’t count or total beans and kale separately. Log two rows, one per crop."}," | ",
      {t:"2.5 kg", flag:true, why:"The unit turns the number into text, so SUM and AVG can’t use it. Put the unit in the column name (kg) and store just 2.5."}," | ",
      {t:"2026-06", flag:false, why:"An ISO-style year and month: one value, and it sorts correctly as text."}
    ]},
    {id:"t3u9-l10-x1", after:2, type:"mcq", q:"A school records which students take which courses. Which design lets the database refuse the same student–course pair twice?", options:[
      {t:"`CREATE TABLE enrollments (student_id INTEGER, course_id INTEGER, PRIMARY KEY (student_id, course_id));`", ok:true, why:"Right. The two-column primary key makes each pair unique, while each column on its own can repeat."},
      {t:"`CREATE TABLE enrollments (student_id INTEGER PRIMARY KEY, course_id INTEGER);`", why:"Then each student could appear only once, so a student could take only one course."},
      {t:"`CREATE TABLE enrollments (student_id INTEGER, course_id INTEGER);`", why:"This stores the pairs but has no key, so the same pair could be stored twice."},
      {t:"A `courses` column in the students table, with values like “Math, Art”", why:"That breaks the one-value-per-cell rule, and nothing stops a course being listed twice."}
    ]},
    {id:"t3u9-l10-x2", after:4, type:"number", q:"After `PRAGMA foreign_keys = ON;`, the members2 table (plot_id REFERENCES plots(id); plots has ids 1 to 5) is sent four separate INSERTs, with plot_id 99, NULL, 3 and 7. How many of them succeed?", answer:2, tol:0, unit:"", why:"plot_id 3 exists in plots, and NULL means “no plot”, which foreign keys allow. 99 and 7 point at plots that don’t exist, so they are refused: 2 succeed.", wrongs:[
      {v:1, tol:0, why:"NULL is accepted too. A foreign key checks only real values; add NOT NULL if a value must be there."},
      {v:4, tol:0, why:"That would happen with checking off. With the PRAGMA on, 99 and 7 are refused."},
      {v:3, tol:0, why:"7 isn’t a plot id (the ids are 1 to 5), so that row is refused as well as 99."}
    ]},
    {id:"t3u9-l10-x3", after:5, type:"number", q:"The view `harvest_log` (members joined to harvests) is created when harvests has 10 rows. Then one new harvest by member 1 is added. What does `SELECT COUNT(*) FROM harvest_log;` return now?", answer:11, tol:0, unit:"rows", why:"A view reruns its query every time. The new harvest matches member 1, so the join now has 11 rows.", wrongs:[
      {v:10, tol:0, why:"That would be true of a table saved from the query, which is a snapshot. A view stores the query and reruns it on the current data."},
      {v:1, tol:0, why:"The view returns all joined rows, not only the new one."}
    ]}
   ],
   apply:{intro:"This task works on a phone, in the SQL scratchpad.", tasks:[
     {t:"Design and test a linking table (works on a phone, about 25 minutes)", how:["Pick a many-to-many situation you know: books and borrowers, recipes and ingredients, students and courses, players and matches.","Write CREATE TABLE statements for the two main tables (each with `id INTEGER PRIMARY KEY`) and for the linking table, with a two-column primary key. Use `NOT NULL` for any column that must have a value.","Insert at least three rows in each table, and write one query with two joins that shows the pairs as names.","Test the rules one at a time, because a Run stops at the first error. Add an INSERT with a pair that is already there, run it, read the error, and delete that line. Then do the same with a row that leaves a NOT NULL column empty."], write:"My CREATE TABLE statements, my join and the two error messages…"}
   ], proof:"Three tables with keys, a join that shows readable pairs, and the two errors: “UNIQUE constraint failed: …” for the duplicate pair and “NOT NULL constraint failed: …” for the empty required column."},
   read:[{book:"swc", where:"Databases and SQL → “Data Hygiene”", note:"The four rules of good table design used in this lesson."},{book:"dcss", where:"Data Management with SQL for Social Scientists → “Creating tables and views”"}]
  },
  /* ===================== LESSON 11 · Dialects and SQL injection (new id t3u9-l11) ===================== */
  {id:"t3u9-l11", title:"SQL elsewhere: dialects and SQL injection", minutes:85,
   hook:{q:"A garden app asks for a member’s name, then pastes whatever is typed straight into an SQL query between single quotes. A new member types her name, `Siobhán O'Neill`, with an ordinary straight apostrophe. What happens?", options:["The search works normally","The query breaks: the apostrophe ends the text early","The app removes the apostrophe and finds her","The database deletes her record"], answer:1, reveal:"**The query breaks.** Pasted into `WHERE name = '…'`, the apostrophe in `O'Neill` closes the text early and the rest becomes broken SQL. An innocent name shows a real security hole: if typed text can change a query’s shape, someone can type text on purpose to change what it does. That’s **SQL injection**. This lesson first shows how other database systems write SQL a little differently, then how programs keep typed text safe."},
   goals:[
     "Recognize common SQL dialect differences between SQLite, PostgreSQL, MySQL and SQL Server",
     "Translate a “top 3” query from SQL Server style to SQLite, and join text with `||`",
     "Explain SQL injection and why programs use placeholders instead of pasting text into SQL"
   ],
   learn:[
    {h:"Same language, different dialects", body:[
      {lead:"Each database system adds to SQL and bends a few rules. This is its dialect."},
      "**Time for this lesson:** about 25 minutes of reading and about 60 minutes of practice. The practice includes three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone** except the optional Python task, which **needs a computer**.",
      "The core you’ve learned (SELECT, WHERE, GROUP BY, JOIN) works everywhere. Each system’s version of the details is its [[sql-dialect|dialect]]. Lesson 1 named the common systems: PostgreSQL, MySQL, Microsoft SQL Server and SQLite. These are the differences that surprise people most. The SQLite and PostgreSQL columns were tested for this unit (SQLite 3.54 in the Data Lab, PostgreSQL 16). The last column describes MySQL and SQL Server with their usual settings; we couldn’t test those two.",
      {table:[["Task","SQLite","PostgreSQL","MySQL / SQL Server"],["First 3 rows","LIMIT 3","LIMIT 3, or FETCH FIRST 3 ROWS ONLY","MySQL: LIMIT 3. SQL Server: SELECT TOP 3"],["Is 'Beans' = 'beans'?","No","No","Usually yes (it depends on settings)"],["LIKE and capitals","Ignores case (English letters only)","Case-sensitive; ILIKE ignores case","Depends on settings"],["\"double quotes\"","Text, if no column has that name","Always a name","MySQL: text. SQL Server: a name"]]}
    ]},
    {h:"More differences, and one to try", body:[
      "Four more differences, about missing values, groups and types:",
      {table:[["Task","SQLite","PostgreSQL","MySQL / SQL Server"],["NULLs, sorting ascending","First","Last","First"],["Alias used in HAVING","Allowed","Error","MySQL allows it; SQL Server doesn’t"],["Column not in GROUP BY","Allowed (value from one row)","Error","Error"],["Wrong type, such as text in an INTEGER column","Stored anyway (unless STRICT)","Error","Usually an error"]]},
      "You met most of these rows already. Double quotes were in Lesson 3 and NULL sorting in Lesson 4. The GROUP BY rule and HAVING aliases were in Lesson 5, and STRICT in Lesson 9.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "A query copied from a SQL Server forum uses `TOP`. In the SQL scratchpad, type it and run it:",
      {lab:"dl-sql-scratch", t:"Open the SQL scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"SELECT TOP 3 crop, kg FROM harvests ORDER BY kg DESC;", lang:"sql", label:"Type this"},
      {code:"SQLite says: near \"3\": syntax error", lang:"txt", label:"Output (an error)"},
      "SQLite doesn’t know TOP, so it gets confused at the 3. Rewrite it for SQLite: delete `TOP 3` and add `LIMIT 3` at the end. Expected: squash 10.5, tomatoes 8, squash 6.5. Then try the standard form, `FETCH FIRST 3 ROWS ONLY`, instead of LIMIT. Expected: a syntax error near FETCH, because SQLite doesn’t accept it."
    ]},
    {h:"Joining text with ||", body:[
      "Dialects differ most in “top 5” questions, date functions, and joining pieces of text. SQLite and PostgreSQL join text with two vertical bars, `||`:",
      {code:"SELECT name || ' (' || joined || ')' AS member\nFROM members;", lang:"sql", label:"Name and year in one column"},
      {code:"member\nAma (2021)\nBilal (2024)\nChen (2019)\nDana (2023)\nEitan (2020)\nFatou (2025)", lang:"txt", label:"Output (6 rows)"},
      "The query glues four pieces: the name, the text ` (`, the year and the text `)`. SQLite turns the year into text for you. In MySQL, `||` means OR unless a setting changes it, and SQL Server joins text with `+`. Most systems also have a `CONCAT()` function for this.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Type the query from the previous card and run it. The `||` key in the row under the box types both bars at once.",
      {code:"SELECT name || ' (' || joined || ')' AS member\nFROM members;", lang:"sql", label:"Type this"},
      "Expected: 6 rows, from Ama (2021) to Fatou (2025). Then change it to show each plot as one piece of text, such as `North (6 m2)`: `SELECT bed || ' (' || size_m2 || ' m2)' AS plot FROM plots;`. Expected: 5 rows, from North (6.0 m2) to East (10.0 m2). size_m2 is a REAL column, and SQLite writes a REAL number as text with a decimal point."
    ]},
    {h:"When typed text becomes SQL", body:[
      "Websites and apps that use databases build SQL inside their code. Suppose a program glues whatever someone typed into a query, between quotes: `WHERE name = '` + the typed text + `'`. Then the typed text becomes part of the SQL itself.",
      "An apostrophe ends the text early, so an innocent name breaks the query:",
      {code:"SQLite says: near \"Neill\": syntax error", lang:"txt", label:"Output (an error)"},
      "Now suppose someone types this, on purpose: `x' OR '1'='1`. Glued into the query, it becomes:",
      {code:"SELECT * FROM members WHERE name = 'x' OR '1'='1';", lang:"sql", label:"What the database receives"},
      {code:"id  name   joined  plot_id\n1   Ama    2021    1\n2   Bilal  2024    2\n3   Chen   2019    3\n4   Dana   2023    4\n5   Eitan  2020    NULL\n6   Fatou  2025    5", lang:"txt", label:"Output (6 rows)"},
      {fig:'<svg viewBox="0 0 340 290"><text x="12" y="20">Glued into the SQL text</text><rect class="d-rose" x="12" y="30" width="316" height="96" rx="8" stroke-width="1.5"/><text x="22" y="50" class="s">the program writes:</text><text x="22" y="68" class="mono">WHERE name = \'_____\'</text><text x="22" y="88" class="s">typed: x\' OR \'1\'=\'1</text><text x="22" y="110" class="mono">WHERE name = \'x\' OR \'1\'=\'1\'</text><text x="12" y="146" class="s">The typed text changed the query: every row matches.</text><text x="12" y="180">Sent with a placeholder</text><rect class="d-sage" x="12" y="190" width="316" height="72" rx="8" stroke-width="1.5"/><text x="22" y="210" class="mono">WHERE name = ?</text><text x="22" y="230" class="s">value sent separately:</text><text x="22" y="250" class="mono">x\' OR \'1\'=\'1</text><text x="12" y="282" class="s">The value is only data: no member has that name.</text></svg>', alt:"Top, glued into the SQL text: the program writes WHERE name = quote blank quote, the typed text x' OR '1'='1 fills the blank, and the result is WHERE name = 'x' OR '1'='1', which matches every row. Bottom, sent with a placeholder: the SQL is WHERE name = ?, and the same typed text is sent separately as a value, so it matches no member.", cap:"Glued text can change what a query does. A placeholder keeps the typed text as a value."},
      "The quote the attacker typed closed the program’s text, and `OR '1'='1'` is always true. So every row matches, and the program shows all members. A real attack can do far worse. This is [[sql-injection|SQL injection]], a long-known and serious security flaw. OWASP, an open web-security foundation, says it can expose or change a database’s contents.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Type the “What the database receives” query and run it: all 6 members. Then type it the safe way, as a single piece of text, by doubling each apostrophe inside it (Lesson 3): `SELECT * FROM members WHERE name = 'x'' OR ''1''=''1';`. Expected: no rows, because no member has that strange name."
    ]},
    {h:"Placeholders keep data as data", body:[
      "The fix is simple and standard: a [[parameterised-query|parameterized query]], also called a prepared statement. The program sends the SQL with a **placeholder**, often written `?`, and sends the typed value **separately**. The database never reads the value as SQL, whatever characters it contains. OWASP lists this as the first, main defense, and it strongly discourages making your own “escaping” of quotes.",
      "Here is what it looks like in Python. You don’t need to follow every line: look only at the `?` and the separate value.",
      {code:"import sqlite3\n\ncon = sqlite3.connect(\"garden.sqlite\")\nname = input(\"Member name: \")\nrows = con.execute(\n    \"SELECT id, joined FROM members WHERE name = ?\",\n    (name,),\n).fetchall()\nprint(rows)", lang:"py", label:"find.py (needs a computer with Python)"},
      {ol:[
        "`import sqlite3` loads Python’s built-in SQLite tools, and `sqlite3.connect(\"garden.sqlite\")` opens the database file.",
        "`input(\"Member name: \")` asks the person to type a name.",
        "`con.execute(…)` sends the SQL, with `?` where the name goes. `(name,)` is the value for the `?`, sent separately. (The comma makes it a list of one value.)",
        "`.fetchall()` collects the result rows, and `print(rows)` shows them."
      ]},
      {ex:"Member name: Chen\n[(3, 2019)]\n\nMember name: x' OR '1'='1\n[]", label:"Two runs (tested with Python 3 on a computer)", mono:true},
      "With the placeholder, the attack text found nobody, and a real name such as Siobhán O’Neill is found, apostrophe and all. The Python Lab in this app can’t open SQLite files, so this sample **needs a computer** with Python 3 installed.",
      "You won’t write programs like this in the Data Lab, but it’s useful to know for any app you build, and for judging tools you rely on. If you ever find a form that breaks when you type an apostrophe, report it to whoever runs the site."
    ]}
   ],
   try:[
    {id:"t3u9-l5-x3", after:1, type:"match", q:"Match each way of writing a query to the system it’s written for.", pairs:[
      ["SELECT TOP 3 crop FROM harvests","SQL Server","TOP is SQL Server’s way; SQLite and PostgreSQL reject it with a syntax error."],
      ["… ORDER BY kg DESC LIMIT 3","SQLite, PostgreSQL and MySQL","LIMIT is widely supported, though it isn’t the official standard form."],
      ["… FETCH FIRST 3 ROWS ONLY","The SQL standard (accepted by PostgreSQL)","The standard spelling. SQLite doesn’t accept it."],
      ["WHERE crop ILIKE 'beans'","PostgreSQL","ILIKE is PostgreSQL’s case-insensitive LIKE. SQLite’s LIKE already ignores case for English letters."]
    ]},
    {id:"t3u9-l5-x7", after:1, type:"mcq", q:"Hana copies a query from a forum: `SELECT crop, SUM(kg) AS total FROM harvests GROUP BY crop HAVING total > 10;`. It works in the Data Lab but fails on her workplace’s PostgreSQL server. What’s the likely fix?", options:[
      {t:"Repeat the expression: `HAVING SUM(kg) > 10`", ok:true, why:"Right. PostgreSQL doesn’t let HAVING use a name made in SELECT (“column \"total\" does not exist”). Repeating the aggregate works in every system."},
      {t:"Put the condition in WHERE instead", why:"WHERE runs before grouping, so it can’t test a total in any system."},
      {t:"Write the keywords in lower case", why:"Keyword case doesn’t matter in any of these systems."},
      {t:"Change SUM to TOTAL", why:"TOTAL() exists only in SQLite; PostgreSQL would then fail for a second reason."}
    ]},
    {id:"t3u9-l11-x1", after:3, type:"number", q:"A program glues typed text into `SELECT * FROM members WHERE name = '…';`. Someone types `x' OR '1'='1`. How many of the garden’s 6 members does the query return?", answer:6, tol:0, unit:"members", why:"The typed quote closes the text, so the query becomes `WHERE name = 'x' OR '1'='1'`. `'1'='1'` is true for every row, and OR needs only one true test: all 6.", wrongs:[
      {v:0, tol:0, why:"That’s what happens with a placeholder, when the typed text is treated as a name. Glued into the SQL, the text changes the condition."},
      {v:1, tol:0, why:"No member is called x. It’s the OR part that matches every row."}
    ]},
    {id:"t3u9-l5-x4", after:4, type:"mcq", q:"Why do programs use placeholders (such as `?`) for values typed by users?", options:[
      {t:"The value is sent separately, so it’s always treated as data", ok:true, why:"Right. It can’t change the query. That’s why placeholders stop SQL injection, and also why names with apostrophes (O’Neill) work."},
      {t:"They make queries run faster for long names", why:"Speed isn’t the point; safety and correctness are."},
      {t:"They delete apostrophes and other risky characters from the input", why:"Nothing is deleted: O’Neill is stored and found with the apostrophe."},
      {t:"They encrypt the database file", why:"Placeholders don’t touch the file. Encryption is a separate thing."}
    ]},
    {id:"t3u9-l5-x8", after:4, type:"explain", q:"Explain what SQL injection is. Say why a parameterized query (one using a placeholder such as `?`) prevents it.", model:"If a program glues text that someone typed straight into an SQL string, that text becomes part of the query itself. A carefully crafted entry, or even a stray apostrophe, can then change what the query does and expose or alter the database. A parameterized query sends the SQL with a placeholder, such as `WHERE name = ?`, and sends the typed value separately. The database always treats that value as data, never as SQL, whatever characters it contains. OWASP lists this as the main defense; hand-made escaping is strongly discouraged.", points:["Says typed text pasted into SQL can change the query", "Mentions the risk: exposing or changing the database", "Explains that a placeholder sends the value separately from the SQL", "Says the value is then treated as data, never as code"]}
   ],
   apply:{intro:"The first task works on a phone. The second needs a computer with Python and is optional.", tasks:[
     {t:"Translate three queries (works on a phone, about 15 minutes)", how:["Each query below was written for another system. Rewrite it for SQLite in the SQL scratchpad, run it, and check the result. (a) SQL Server: `SELECT TOP 2 name, joined FROM members ORDER BY joined;` (b) PostgreSQL: `SELECT crop FROM harvests WHERE crop ILIKE 'BEANS';` (c) PostgreSQL: `SELECT name, plot_id FROM members ORDER BY plot_id NULLS LAST;`","For (b), remember what SQLite’s LIKE does with capitals. For (c), SQLite 3.30 and later accept `NULLS LAST` too: try it, then also try it without."], write:"My three SQLite versions and their results…"},
     {t:"Run the placeholder program (optional, needs a computer, about 15 minutes)", how:["Make garden.sqlite with DB Browser (Lesson 9’s Apply task), or skip this task.","Save find.py from this lesson in the same folder, open a terminal there, and run `python find.py` on Windows (or `python3 find.py` on a Mac or Linux).","Type `Chen`, then run it again and type `x' OR '1'='1`. Compare with the two runs shown in the lesson."], write:"What each run printed…"}
   ], proof:"(a) `SELECT name, joined FROM members ORDER BY joined LIMIT 2;` gives Chen 2019, Eitan 2020. (b) `WHERE crop LIKE 'BEANS'` finds the 3 beans rows. (c) With NULLS LAST, Eitan comes last; without it, first. find.py prints [(3, 2019)] for Chen and [] for the attack text."},
   read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Creating tables and views”", note:"Background reading; the dialect table and SQL injection are covered in this lesson and its Codex page."}]
  }
  ],
  checkpoint:["t3u9-q02","t3u9-q11","t3u9-q50","t3u9-q13","t3u9-q24","t3u9-q22","t3u9-q36","t3u9-q30","t3u9-q38","t3u9-q41","t3u9-q39","t3u9-q35"],
  cpBank:[
   {id:"t3u9-cp01", lesson:"t3u9-l1", level:1, q:"A vet clinic’s database has `CREATE TABLE pets (id INTEGER PRIMARY KEY, name TEXT, owner_id INTEGER);` and an `owners` table with its own `id`. What is `owner_id` most likely for?", options:[
     {t:"It is the pets table’s primary key", why:"The primary key here is `id`. A table has one primary key, and owner_id is a different column."},
     {t:"It stores the owner’s name as a number", why:"Names belong in a TEXT column. An `_id` column holds a key, not a coded name."},
     {t:"It is a foreign key pointing to the pet’s owner", ok:true, why:"A foreign key holds another table’s primary key. It links each pet to one owner (one owner, many pets)."},
     {t:"It counts how many owners each pet has had", why:"A count would be a summary. An `_id` column is a pointer to one row in another table."}]},
   {id:"t3u9-cp02", lesson:"t3u9-l1", level:2, q:"In the garden database, which question needs the `members` and `plots` tables, but not `harvests`?", options:[
     {t:"How many kilograms of kale were picked?", why:"Weights and crops are in harvests. This needs harvests alone."},
     {t:"Which members are on the South bed?", ok:true, why:"Names are in members and beds in plots, linked by members.plot_id. No harvest data is needed."},
     {t:"Who picked the heaviest tomatoes?", why:"This needs harvests (crop and weight) and members (names), not plots."},
     {t:"How big is the East bed?", why:"Bed and size are both in plots, so plots alone answers it."}]},
   {id:"t3u9-cp03", lesson:"t3u9-l6", level:1, q:"The garden’s crops are beans, kale, squash and tomatoes. Which crops does `WHERE crop LIKE '%s'` match?", options:[
     {t:"squash only", why:"`'%s'` means “ends with s”. squash ends with h; `'s%'` would mean “starts with s”."},
     {t:"beans and tomatoes", ok:true, why:"`%` stands for any run of characters, so `'%s'` matches text ending in s: beans and tomatoes."},
     {t:"beans, squash and tomatoes", why:"squash contains an s but ends with h. The pattern puts s at the very end."},
     {t:"none, because LIKE needs an exact match", why:"Exact matching is `=`. LIKE uses `%` and `_` as wildcards."}]},
   {id:"t3u9-cp04", lesson:"t3u9-l7", level:2, q:"Ama joined in 2021, Bilal 2024, Chen 2019, Dana 2023, Eitan 2020 and Fatou 2025. What does `SELECT name FROM members WHERE joined BETWEEN 2020 AND 2023 ORDER BY name DESC;` return?", options:[
     {t:"Eitan, Dana, Ama", ok:true, why:"BETWEEN includes both ends, so it keeps Ama (2021), Dana (2023) and Eitan (2020). ORDER BY name DESC sorts them Z to A."},
     {t:"Ama, Dana, Eitan", why:"Those are the right three, but A to Z. DESC reverses the order."},
     {t:"Dana, Ama, Eitan", why:"That sorts by joining year, newest first. The query sorts by name."},
     {t:"Ama only, because BETWEEN leaves out the end years", why:"BETWEEN 2020 AND 2023 includes 2020 and 2023, so Eitan and Dana are kept too."}]},
   {id:"t3u9-cp05", lesson:"t3u9-l7", level:2, q:"The harvest weights, lightest first, are beans 1, kale 1.5, beans 2.5, beans 3, kale 3.5, tomatoes 4 and so on. What does `SELECT crop, kg FROM harvests ORDER BY kg LIMIT 2 OFFSET 2;` return?", options:[
     {t:"beans 1 and kale 1.5", why:"Those are the first two rows. OFFSET 2 skips them first."},
     {t:"kale 3.5 and tomatoes 4", why:"That skips four rows. OFFSET 2 skips two, then LIMIT keeps the next two."},
     {t:"beans 2.5 and beans 3", ok:true, why:"Sorted lightest first, OFFSET 2 skips 1 and 1.5; LIMIT 2 keeps the next two: 2.5 and 3."},
     {t:"tomatoes 8 and squash 10.5", why:"ORDER BY kg sorts smallest first (ASC is the default), so the heaviest come last."}]},
   {id:"t3u9-cp06", lesson:"t3u9-l3", level:1, q:"In the garden database, kale was harvested twice (3.5 kg and 1.5 kg). What does `SELECT COUNT(*) FROM harvests WHERE crop = 'kale';` return?", options:[
     {t:"5", why:"5 is the total weight, which SUM(kg) would give. COUNT(*) counts rows."},
     {t:"10", why:"10 is the number of rows in the whole table. WHERE keeps only the kale rows before counting."},
     {t:"1", why:"COUNT(*) counts every kept row, not distinct crops. There are two kale rows."},
     {t:"2", ok:true, why:"WHERE keeps the two kale rows, then COUNT(*) counts them."}]},
   {id:"t3u9-cp07", lesson:"t3u9-l3", level:2, q:"Members’ harvest totals are: member 1, 6.5 kg; 2, 2.5; 3, 11.5; 4, 9.5; 5, 10.5; 6, 5.5. How many rows does `SELECT member_id, SUM(kg) FROM harvests GROUP BY member_id HAVING SUM(kg) >= 10;` return?", options:[
     {t:"6", why:"GROUP BY gives 6 groups, but HAVING then keeps only the groups whose total is at least 10."},
     {t:"2", ok:true, why:"HAVING filters groups after grouping: members 3 (11.5) and 5 (10.5)."},
     {t:"3", why:"Member 4’s 9.5 kg is below 10, so only two groups pass."},
     {t:"None: SUM can’t be used in HAVING", why:"Aggregates can’t go in WHERE, but HAVING is exactly where they belong."}]},
   {id:"t3u9-cp08", lesson:"t3u9-l8", level:3, q:"Kofi wants everyone who isn’t on plot 1 or 2 and expects four names. `SELECT name FROM members WHERE plot_id NOT IN (1, 2);` returns three: Chen, Dana and Fatou. Why, and what is the fix?", options:[
     {t:"NOT IN only checks the first value in the list; list 1 and 2 separately", why:"NOT IN checks the whole list. The missing member is Eitan, whose plot_id is NULL."},
     {t:"Eitan’s plot_id is NULL, so his row drops out; add `OR plot_id IS NULL`", ok:true, why:"Comparisons with NULL give unknown, and WHERE keeps only definite TRUE. Testing IS NULL brings Eitan back."},
     {t:"Eitan has no harvests, so he is left out; use a JOIN", why:"Eitan has a harvest (10.5 kg of squash), and this query doesn’t use harvests at all."},
     {t:"SQLite sorts NULL first, so his row is cut off; add ORDER BY", why:"Sorting doesn’t remove rows. The WHERE test on NULL is the cause."}]},
   {id:"t3u9-cp09", lesson:"t3u9-l9", level:3, q:"Each of the 5 plots has exactly one member; Eitan has no plot (plot_id NULL). How many rows does `SELECT p.id, m.name FROM plots AS p LEFT JOIN members AS m ON m.plot_id = p.id;` return, and is Eitan there?", options:[
     {t:"6 rows, with Eitan’s plot shown as NULL", why:"That happens when members is the left table. Here plots is on the left, so every plot is kept, not every member."},
     {t:"5 rows, and Eitan is not there", ok:true, why:"A LEFT JOIN keeps every row of the left table, plots. Each plot matches one member; Eitan matches no plot."},
     {t:"30 rows, one for every plot–member pair", why:"That is a join with no ON. The ON condition keeps only matching pairs."},
     {t:"5 rows, with Eitan added at the end as NULL", why:"Unmatched rows from the right table (members) are not added in a LEFT JOIN."}]},
   {id:"t3u9-cp10", lesson:"t3u9-l4", level:3, q:"Tomato harvests: Ama 4 kg, Chen 8 kg, Fatou 5.5 kg. What does this return? `SELECT m.name, SUM(h.kg) AS kg FROM harvests AS h JOIN members AS m ON h.member_id = m.id WHERE h.crop = 'tomatoes' GROUP BY m.name ORDER BY kg DESC LIMIT 1;`", options:[
     {t:"Chen, 17.5", why:"17.5 is all tomatoes together. GROUP BY m.name gives each grower their own total."},
     {t:"Ama, 4", why:"That would be the first row without sorting. ORDER BY kg DESC puts the largest total first."},
     {t:"Fatou, 5.5", why:"Fatou is second. DESC sorts largest first, so Chen’s 8 kg comes first."},
     {t:"Chen, 8", ok:true, why:"The join adds names, WHERE keeps tomatoes, GROUP BY totals per member, then sorting and LIMIT 1 keep the top grower."}]},
   {id:"t3u9-cp11", lesson:"t3u9-l10", level:2, q:"The attendance table has `PRIMARY KEY (member_id, workday_id)`. A volunteer records member 3 at work day 7, then accidentally records the same pair again. What happens?", options:[
     {t:"The second row is refused: “UNIQUE constraint failed”", ok:true, why:"A two-column primary key means each member–day pair can appear only once, so nobody is counted twice."},
     {t:"Both rows are stored, because each column alone can repeat", why:"Each column can repeat on its own, but the pair together must be unique."},
     {t:"The first row is replaced by the second", why:"SQLite refuses the duplicate; it doesn’t silently overwrite the existing row."},
     {t:"Member 3 is deleted from the members table", why:"A failed insert into attendance doesn’t touch other tables."}]},
   {id:"t3u9-cp12", lesson:"t3u9-l10", level:3, q:"Rosa stores the result of a members–harvests join as a new table. Ama saves the same query as a view. Then a new harvest is logged. Which shows it?", options:[
     {t:"Only Rosa’s table, because a view stores a snapshot of the data", why:"It’s the other way round. A view stores the query; Rosa’s table is the snapshot, made once and now out of date."},
     {t:"Only Ama’s view: it reruns the query on the current tables", ok:true, why:"A view saves the query, not the data, so each use reruns the join. Rosa’s table goes stale and keeps the same facts twice."},
     {t:"Both, because the database copies new rows into each one", why:"Nothing copies rows into a stored result. Only the view, which reruns its query, sees the new harvest."},
     {t:"Neither, until each of them reruns the query by hand", why:"Ama’s view reruns its query every time it is used. Only Rosa’s stored copy needs remaking by hand."}]},
  ],
  codex:[
   {id:"relational-databases", title:"Relational databases", aka:["database","RDBMS","DBMS"], tags:["data","sql","databases"], summary:"Data kept as linked tables, each fact stored once, with keys connecting them and SQL to ask questions.",
    levels:{
     starter:[
      "A relational database stores information as several **tables** that link together. Think of a garden club: one table lists members, one lists plots, one lists harvests. Each table holds one kind of thing; each row is one of those things; each column is one property of them.",
      "Tables link through **keys**. Every row has an ID that names it uniquely (its primary key). A harvest row doesn’t repeat the member’s name and joining year; it just stores the member’s ID, a pointer (a foreign key). The name is stored in one place, so a correction happens once.",
      "You ask questions in **SQL**: “total kilograms per crop”, “who has no plot yet?”. The answer comes back as a new table, and the stored data is untouched.",
      "A database is more than a big spreadsheet. It enforces rules (types, unique keys, required values), copes with millions of rows, and keeps its questions as re-runnable text. For a small list one person keeps, a spreadsheet is still the better tool."
     ],
     builder:[
      "**The parts.** A database management system (DBMS) is the software. A **schema** describes the tables: column names, types, keys and rules, written in SQL with `CREATE TABLE`. Rows are also called records; columns are fields or attributes.",
      "**Relationships.** One-to-many is the common shape: one member, many harvests, so harvests holds `member_id`. Many-to-many (members and work days) needs a linking table holding both keys. One-to-one is rare.",
      "**Kinds of system.** Client–server systems (PostgreSQL, MySQL and MariaDB, Microsoft SQL Server, Oracle Database) run a server program that many users connect to over a network. **SQLite** is embedded: a library inside the app, with the whole database in one file. SQLite’s documentation lists it in every Android device, iPhone, Mac and Windows 10 machine and in the Firefox, Chrome and Safari browsers.",
      "**Choosing.** SQLite suits apps, single-user analysis, data files to share and teaching. Its documentation notes that it allows many readers but only one writer at a time, so a website where many people change data at once needs a client–server system.",
      "**Moving data.** CSV is the usual bridge to and from spreadsheets; query results can go back into a sheet for charts.",
      "“NoSQL” systems (document, key–value and graph stores) organize data differently and suit some jobs, but relational tables and SQL remain the common language of data work."
     ],
     pro:[
      "**Types differ by system.** SQLite stores five storage classes (NULL, INTEGER, REAL, TEXT, BLOB) and uses **flexible typing**: a column’s declared type is a preference, so text can be stored in an INTEGER column. Its documentation calls this a feature, while acknowledging it confuses people moving to rigidly typed systems. `STRICT` tables (SQLite 3.37.0, 2021) enforce declared types. PostgreSQL rejects wrong types at insert time.",
      "**SQLite has no separate BOOLEAN or DATETIME type.** TRUE and FALSE are the integers 1 and 0; dates are stored as ISO-8601 text, Unix-time integers or Julian-day reals, and the date functions understand all three. ISO text (`2026-08`) is the friendliest choice because it sorts correctly.",
      "**Primary key edge cases.** In SQLite an `INTEGER PRIMARY KEY` must be a non-NULL integer, but, through a historical bug kept for compatibility, other PRIMARY KEY columns can hold NULL unless you add NOT NULL.",
      "**Limits.** SQLite’s documented maximum database size is about 281 terabytes at the largest page size (about 17.6 TB at the default 4,096-byte page size), far beyond spreadsheet limits (Excel’s 1,048,576 rows per sheet). Concurrency, not size, is usually what pushes a project to a server database.",
      "**Embedded in the browser.** sql.js compiles SQLite to WebAssembly, which is how this app’s Data Lab runs SQL on your device without a server. The same SQL works, almost unchanged, in DB Browser for SQLite, Python’s sqlite3 module or R’s RSQLite."
     ]},
    related:["sql-select","database-design","sqlite-tools","tidy-data-principles"], read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “What is a relational database?”"}],
    sources:[{t:"Data Carpentry: Data Management with SQL for Social Scientists (lesson source on GitHub)", url:"https://github.com/datacarpentry/sql-socialsci"},{t:"SQLite: Most Widely Deployed and Used Database Engine", url:"https://www.sqlite.org/mostdeployed.html"},{t:"SQLite: Appropriate Uses For SQLite", url:"https://www.sqlite.org/whentouse.html"}], checked:"2026-11"},

   {id:"sql-select", title:"SELECT queries", aka:["SQL query","SELECT statement"], tags:["sql","databases"], summary:"SELECT chooses columns FROM a table and returns a new result table, without changing the data.",
    levels:{
     starter:[
      "A **query** is a question written in SQL. The basic shape is `SELECT columns FROM table;`: `SELECT crop, kg FROM harvests;` returns the crop and weight of every harvest. `SELECT *` means every column.",
      "The answer is a fresh table called the result. A SELECT query only reads, so nothing you type can damage the stored data, which makes it safe to experiment.",
      "Keywords aren’t case-sensitive, but writing them in capitals (SELECT, FROM) makes queries easier to read. Spaces and line breaks don’t matter, so long queries are written one clause per line. Commas separate columns; a semicolon ends the statement; `--` starts a comment.",
      "Text values go in single quotes (`'beans'`). Without quotes, SQL thinks you mean a column name."
     ],
     builder:[
      "**Clause order.** Written: `SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT …`. Carried out: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. This explains several rules: WHERE can’t test totals (they don’t exist yet), and LIMIT only means “top n” after ORDER BY.",
      "**Calculations and names.** SELECT can compute: `kg * 1000 AS grams`. `AS` names a result column (or a table, in joins). `DISTINCT` removes repeated result rows: `SELECT DISTINCT crop` lists each crop once.",
      "**A sneaky mistake.** Leaving out a comma doesn’t always cause an error: `SELECT crop kg FROM harvests` returns one column, named kg, holding the crop names, because a name after a column is read as an alias.",
      "**Case of names.** SQLite (and PostgreSQL, for unquoted names) ignores the case of table and column names, so `select Crop from Harvests` works. Values are another matter: `'Beans'` and `'beans'` are different text in SQLite.",
      "**Reading a result.** Check three things every time: the column headings (are they the ones you asked for?), the number of rows (does it match what you expect?) and a few values you can verify by eye. Most mistakes show up in one of the three before they reach a report.",
      "**Practice** in the Data Lab: run any query with ▶ Run before you check it."
     ],
     pro:[
      "**Quoting identifiers.** Standard SQL uses double quotes for names (`\"plot size\"`) and single quotes for text. SQLite also accepts a double-quoted string as text when no column of that name exists, a compatibility “misfeature” in its own words. A misspelled double-quoted column then silently becomes text (`SELECT \"crops\" FROM harvests` returns the word crops on every row). The sqlite3 command-line program disables this by default since 3.41.0; the library, sql.js and many tools still allow it. PostgreSQL always treats double quotes as names.",
      "**Literals.** Double an apostrophe inside text: `'O''Neill'`. SQLite distinguishes integer and text literals (`3` vs `'3'`), and its flexible typing can make mixed-type comparisons surprising, which is one more reason to store numbers as numbers.",
      "**Reading is safe; writing isn’t.** INSERT, UPDATE and DELETE change data. In DB Browser such changes stay pending until Write Changes; in a program they happen inside transactions. Practice them on a copy.",
      "**Keyword names.** SQLite lets many keywords be used as column names when the meaning is clear; other systems don’t. Avoid names like `order`, `group` or `select` for portability.",
      "**SELECT * in saved work.** It’s ideal for a first look, but name the columns in queries you keep: if someone adds or reorders columns later, a `SELECT *` query silently changes shape, and anything that reads its result by position breaks."
     ]},
    related:["sql-filter-sort","sql-aggregates","relational-databases"], read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “The Select Statement”"}],
    sources:[{t:"SQLite: The SELECT statement", url:"https://www.sqlite.org/lang_select.html"},{t:"SQLite: Quirks, Caveats, and Gotchas In SQLite", url:"https://www.sqlite.org/quirks.html"},{t:"Software Carpentry: Databases and SQL (lesson source on GitHub)", url:"https://github.com/swcarpentry/sql-novice-survey"}], checked:"2026-11"},

   {id:"sql-filter-sort", title:"Filtering and sorting: WHERE, ORDER BY, LIMIT", aka:["WHERE clause","ORDER BY","LIMIT"], tags:["sql","databases"], summary:"WHERE keeps the rows that meet a condition; ORDER BY sorts; LIMIT keeps the first few rows of the sorted result.",
    levels:{
     starter:[
      "**WHERE** keeps only rows that meet a condition: `WHERE crop = 'beans'`, `WHERE kg > 3`. Combine conditions with AND (both true) and OR (either true).",
      "**ORDER BY** sorts the result: `ORDER BY joined DESC` puts the newest members first. ASC (smallest first) is the default.",
      "**LIMIT** keeps the first rows: `ORDER BY kg DESC LIMIT 3` gives the three heaviest harvests.",
      "Two habits prevent most surprises. Put text in single quotes. And always sort when order matters: without ORDER BY, a database may return rows in any order, so “the first three” means nothing.",
      "The database carries these out in a fixed order, whatever order the question is asked in: first it filters (WHERE), then it sorts (ORDER BY), and last it cuts (LIMIT). That’s why LIMIT is written last."
     ],
     builder:[
      "**Comparisons:** `=`, `!=` or `<>`, `<`, `>`, `<=`, `>=`. `IN ('beans', 'kale')` tests a list; `BETWEEN 3 AND 6.5` includes both ends; `LIKE` matches patterns, with `%` for any run of characters and `_` for one character.",
      "**AND before OR.** `crop = 'beans' OR crop = 'kale' AND kg > 2` means beans of any weight, or heavy kale. Use parentheses, or IN.",
      "**Case.** In SQLite, `=` on text is exact, so `'Beans'` doesn’t match `beans`; `LIKE` ignores case for the English alphabet’s letters. Store categories consistently and you rarely need tricks.",
      "**Dates as text.** ISO strings (`2026-08`) compare and sort in date order, so `month >= '2026-08'` works.",
      "**Several sort keys:** `ORDER BY crop, kg DESC` sorts by crop, then by weight within each crop. Add a tie-breaker before LIMIT if ties are possible: which tied row makes the cut is otherwise undefined.",
      "**Paging:** `LIMIT 10 OFFSET 20` gives rows 21–30.",
      "**Quotes.** Single quotes for text (`'beans'`); an apostrophe inside text is doubled (`'O''Neill'`). Curly quotes from word processors or phone keyboards aren’t quotes to SQL, so retype them. Double quotes are for names in standard SQL, even though SQLite also accepts them around text.",
      "**Worked example.** “Tomato harvests of at least 5 kg, newest first”: `SELECT kg, month FROM harvests WHERE crop = 'tomatoes' AND kg >= 5 ORDER BY month DESC;` gives 8 kg in 2026-08, then 5.5 kg in 2026-07."
     ],
     pro:[
      "**NULL in filters.** Comparisons with NULL give NULL, and WHERE keeps only true rows. So `plot_id != 3` and `plot_id NOT IN (1, 2)` both drop rows whose plot_id is NULL. Add `OR plot_id IS NULL` when those rows belong in the answer.",
      "**NULL in sorting.** SQLite sorts NULL as smaller than every value (first in ASC, last in DESC); PostgreSQL does the opposite. Both accept `NULLS FIRST` / `NULLS LAST`.",
      "**LIKE in detail.** SQLite’s LIKE folds case only for ASCII letters (`'æ' LIKE 'Æ'` is false) unless built with ICU; `PRAGMA case_sensitive_like` makes it case-sensitive; `GLOB` is a case-sensitive alternative with Unix-style wildcards. PostgreSQL’s LIKE is case-sensitive and adds `ILIKE`.",
      "**Row-limiting dialects.** `LIMIT n` (SQLite, PostgreSQL, MySQL); `SELECT TOP n` (SQL Server); `FETCH FIRST n ROWS ONLY` (the SQL standard; PostgreSQL yes, SQLite no).",
      "**Collations.** Whether text comparison ignores case depends on the collation. SQLite’s default (BINARY) is exact; `COLLATE NOCASE` ignores case for ASCII letters, per column or per comparison. MySQL and SQL Server usually default to case-insensitive collations.",
      "**Undefined order is real.** SQLite’s documentation states that without ORDER BY the order of rows is undefined, and that rows equal on every ORDER BY expression come back in an undefined order. Query plans can change with indexes or versions, so never rely on the order you happened to see."
     ]},
    related:["sql-select","sql-aggregates"], read:[{book:"swc", where:"Databases and SQL → “Sorting and Removing Duplicates” and “Filtering”"}],
    sources:[{t:"SQLite: SQL Language Expressions (LIKE, IS, NULL handling)", url:"https://www.sqlite.org/lang_expr.html"},{t:"SQLite: The SELECT statement (ORDER BY and LIMIT)", url:"https://www.sqlite.org/lang_select.html"},{t:"PostgreSQL documentation: SELECT", url:"https://www.postgresql.org/docs/current/sql-select.html"}], checked:"2026-11"},

   {id:"sql-aggregates", title:"Aggregates, GROUP BY, HAVING and NULL", aka:["GROUP BY","HAVING","COUNT","aggregate functions"], tags:["sql","databases","statistics"], summary:"COUNT, SUM, AVG, MIN and MAX turn many rows into one value; GROUP BY gives one per group; HAVING filters groups; NULLs are skipped.",
    levels:{
     starter:[
      "Aggregate functions summarize many rows: `COUNT(*)` counts rows, `SUM` adds, `AVG` averages, `MIN` and `MAX` find the extremes. `SELECT COUNT(*), SUM(kg) FROM harvests` gives one row: 10 harvests, 46 kg.",
      "**GROUP BY** gives one summary per group: `SELECT crop, SUM(kg) FROM harvests GROUP BY crop` totals each crop. It’s the SQL version of a pivot table.",
      "**HAVING** filters the groups: `HAVING SUM(kg) > 10` keeps crops with big totals. WHERE filters single rows before grouping; HAVING filters groups after.",
      "**NULL** means a value is missing. Aggregates skip it, so `COUNT(plot_id)` counts only members who have a plot. Test for it with `IS NULL`, never `= NULL`.",
      "A good habit: when you report a summary, say what was counted. “4.6 kg per harvest, over 10 harvests” is clearer than “4.6 kg”."
     ],
     builder:[
      "**The GROUP BY rule.** Every SELECT column must be in GROUP BY or inside an aggregate. SQLite doesn’t enforce this and picks a value from one row of each group, which is rarely meaningful. PostgreSQL refuses such queries. Treat SQLite’s leniency as a warning sign.",
      "**WHERE and HAVING together.** `WHERE kg > 3 GROUP BY crop HAVING COUNT(*) >= 2` drops light harvests first, then keeps crops with at least two heavy ones. An aggregate in WHERE fails: SQLite says “misuse of aggregate”.",
      "**NULL rules.** Any comparison with NULL is NULL (unknown), and `NULL + 1` is NULL. `COUNT(*)` counts rows; `COUNT(col)` counts non-NULL values; `COUNT(DISTINCT col)` counts different non-NULL values. AVG divides by the number of non-NULL values: the average of 4, 6 and NULL is 5.",
      "**Empty input.** `SUM` over no rows is NULL; SQLite’s extra `TOTAL()` gives 0. `COALESCE(x, fallback)` replaces NULL for display.",
      "**Rounding:** `ROUND(AVG(kg), 2)` gives 2 decimal places; round only for display, not before further calculation.",
      "**Worked example.** “Months with more than two harvests”: `SELECT month, COUNT(*) FROM harvests GROUP BY month HAVING COUNT(*) > 2;` returns 2026-06 and 2026-07 (3 each). Grouping by two columns (`GROUP BY crop, month`) gives one row per combination.",
      "**Missing-value codes.** Only real NULLs follow these rules. `-999` or `'NA'` are ordinary values to SQL and will be counted or averaged."
     ],
     pro:[
      "**Aliases in HAVING.** SQLite and MySQL allow `HAVING total > 10` after `SUM(kg) AS total`. PostgreSQL rejects it: its documentation says output-column names can be used in ORDER BY and GROUP BY but not in WHERE or HAVING. SQL Server rejects it too. Repeating the aggregate is portable.",
      "**SQLite’s bare-column trick.** With a single MIN() or MAX() aggregate, SQLite fills the other (bare) columns from the row that holds the minimum or maximum, so `SELECT MAX(kg), crop FROM harvests` names the heaviest crop. It’s documented, but no other system we know of guarantees it; use ORDER BY … LIMIT 1 or a join for portable code.",
      "**Types of results.** In SQLite AVG always returns a floating-point value; SUM of integers stays an integer; TOTAL is always floating point. Dividing two integers truncates (`10 / 3` is 3 in SQLite and PostgreSQL), so multiply by 1.0 when you need a fraction.",
      "**Three-valued logic.** NULL makes `NOT IN` dangerous: if the list (or a subquery) contains NULL, `x NOT IN (…)` can never be true. `IS` and `IS NOT` in SQLite (`IS NOT DISTINCT FROM` in standard SQL) compare with NULL safely.",
      "**Report denominators.** “Average of the 40 people who answered” is honest; “average score” over a column with 10 NULLs isn’t."
     ]},
    related:["sql-filter-sort","sql-joins","missing-values","pivot-tables","grouped-summaries"], read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Aggregations” and “Missing Data”"}],
    sources:[{t:"SQLite: Built-in Aggregate Functions", url:"https://www.sqlite.org/lang_aggfunc.html"},{t:"SQLite: The SELECT statement (aggregate queries and bare columns)", url:"https://www.sqlite.org/lang_select.html"},{t:"PostgreSQL documentation: SELECT (GROUP BY and HAVING)", url:"https://www.postgresql.org/docs/current/sql-select.html"}], checked:"2026-11"},

   {id:"sql-joins", title:"Joins", aka:["JOIN","INNER JOIN","LEFT JOIN","outer join"], tags:["sql","databases"], summary:"A join pairs rows from two tables that belong together, usually by matching a foreign key to a primary key.",
    levels:{
     starter:[
      "Related tables store pointers, not copies: a harvest stores `member_id`, not the member’s name. A **join** puts matching rows side by side so you can see both.",
      "`FROM harvests JOIN members ON harvests.member_id = members.id` pairs each harvest with its member. The `ON` part is the matching rule.",
      "An ordinary (inner) join keeps only rows that find a partner. A **LEFT JOIN** keeps every row of the first table, and fills in NULL where nothing matches, which is how you find members with no plot.",
      "It’s the database version of a spreadsheet lookup, but it works on whole tables at once and is written in the query, not pasted into the data.",
      "Always count the rows a join returns. If it’s more or fewer than you expected, the matching rule needs a second look."
     ],
     builder:[
      "**The model.** Pair every row of table A with every row of table B, then keep the pairs where ON is true. With no ON you get every pairing (a Cartesian product: 6 members × 10 harvests = 60 rows).",
      "**Table prefixes and aliases.** `m.name` and `h.kg` say which table a column comes from; `FROM harvests AS h` sets the alias. Prefixes are required when both tables share a name (both have `id`), or SQLite reports “ambiguous column name”.",
      "**Check row counts.** Harvests joined to members should have as many rows as harvests. A wrong ON (say `harvests.id = members.id`) runs without error but pairs unrelated rows.",
      "**LEFT JOIN details.** Table order matters: the left table is kept whole. `WHERE right.id IS NULL` keeps only the unmatched rows. A condition on the right table in WHERE removes the NULL rows again; put it in ON if unmatched rows should stay.",
      "**Several joins.** harvests → members → plots needs two joins. An inner join at any step can drop rows (a member with no plot), so compare totals with the unjoined table: on the garden data, bed totals from inner joins add up to 35.5 kg, against 46 kg harvested, because Eitan’s 10.5 kg has no bed.",
      "**Join, then group.** Group by the key as well as the label (`GROUP BY m.id, m.name`) so two people with the same name stay separate."
     ],
     pro:[
      "**Fan-out.** When the “many” side repeats, values from the “one” side repeat with it: summing plot area after joining plots to harvests counts each plot once per harvest (56 m² instead of 33). Aggregate each table at its own level, or aggregate first and join afterwards.",
      "**COUNT after a left join.** `COUNT(*)` counts the NULL-filled row as 1; `COUNT(right.id)` counts real matches (0 for none).",
      "**Other join forms.** `RIGHT JOIN` and `FULL OUTER JOIN` arrived in SQLite 3.39.0 (2022). `NATURAL JOIN` matches every column with the same name, which in schemas where every table has `id` means matching the wrong columns: avoid it. `USING (col)` is a shorthand when the key has the same name in both tables.",
      "**Comma joins.** `FROM a, b WHERE a.x = b.y` is an older spelling of an inner join; SQLite treats `,`, `JOIN` and `INNER JOIN` identically. Explicit JOIN … ON keeps matching rules separate from filters.",
      "**Joins in other tools.** The same ideas appear as merges in R (`merge()`, or [[dplyr]]’s `left_join()`) and in Python’s pandas (`merge`), and as relationships in spreadsheet data models. Inner versus left, and fan-out, work identically there.",
      "**Keys make joins trustworthy.** Declared foreign keys (`REFERENCES`) stop orphans, but SQLite only checks them after `PRAGMA foreign_keys = ON` on each connection."
     ]},
    related:["sql-aggregates","database-design","lookup-functions"], read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Joins”"}],
    sources:[{t:"SQLite: The SELECT statement (join processing, LEFT JOIN and ON vs WHERE)", url:"https://www.sqlite.org/lang_select.html"},{t:"Data Carpentry: Data Management with SQL for Social Scientists, episode “Joins” (lesson source on GitHub)", url:"https://github.com/datacarpentry/sql-socialsci"},{t:"Software Carpentry: Databases and SQL, episode “Combining Data” (lesson source on GitHub)", url:"https://github.com/swcarpentry/sql-novice-survey"}], checked:"2026-11"},

   {id:"sqlite-tools", title:"SQLite and DB Browser for SQLite", aka:["DB Browser","DB4S","sqlitebrowser","SQL injection"], tags:["sql","databases","tools","security"], summary:"SQLite keeps a whole database in one file; DB Browser for SQLite is a free desktop app to browse it, run SQL and import CSVs. Programs must use placeholders.",
    levels:{
     starter:[
      "**SQLite** is a free database engine that keeps a whole database in a single file (often .sqlite or .db). There’s no server to install; the engine is built into the app that uses it, which is why it’s inside phones and web browsers.",
      "**DB Browser for SQLite** is a free, open-source app for Windows, macOS and Linux. It shows tables like a spreadsheet, runs SQL in its **Execute SQL** tab, and imports and exports CSV files. Changes are saved only when you click **Write Changes**.",
      "On a phone, use this app’s **Data Lab**, which runs SQLite in the browser.",
      "Programs that use databases must never paste typed text straight into SQL. They use **placeholders**, so a name like O’Neill (or a malicious input) can’t break or change the query."
     ],
     builder:[
      "**Installing DB Browser.** Windows: the installer from sqlitebrowser.org/dl (or winget). macOS: the .dmg from the same page (or Homebrew). Linux: the distribution’s own package (`sqlitebrowser` in Debian, Ubuntu, Fedora and others; often an older version), the Snap or the AppImage, all listed on the download page. ChromeOS: turn on the Linux development environment, then `sudo apt install sqlitebrowser`. The latest stable release when checked was 3.13.1 (October 2024).",
      "**Its tabs.** Database Structure (tables and columns), Browse Data (rows and filters), Edit Pragmas (settings), Execute SQL (run queries with ▶, or [[kbd:Ctrl]] + [[kbd:Enter]]). Write Changes saves; Revert Changes goes back to the last save.",
      "**Importing a CSV.** File → Import → Table from CSV file…; set the table name, “Column names in first line”, the separator and the encoding. DB Browser guesses INTEGER, REAL or TEXT for each column. Check the types in Database Structure and fix them with Modify Table…; numbers stored as text sort wrongly (9 after 70).",
      "**Exporting.** File → Export → Table(s) as CSV file… (JSON and SQL dumps are also offered), or save a query’s results from Execute SQL.",
      "**Other routes.** The sqlite3 command-line program; Python’s built-in sqlite3 module; R’s DBI and RSQLite packages.",
      "**Habits.** Keep a copy of the database file before big changes, keep useful queries in a text file (Execute SQL can save and open .sql files), and write down where imported data came from."
     ],
     pro:[
      "**SQL injection.** If a program builds SQL by joining strings with user input, crafted input can change the query’s structure. OWASP’s SQL Injection Prevention Cheat Sheet names parameterized queries (prepared statements) as the first primary defense, adds least privilege for the database account, and strongly discourages relying on hand-made escaping. In Python’s sqlite3: `con.execute(\"SELECT id FROM members WHERE name = ?\", (name,))`. Placeholders bind values only; table or column names that vary must come from a fixed list the program controls.",
      "**Foreign keys** are off by default in SQLite itself; in code you run `PRAGMA foreign_keys = ON;` per connection (it has no effect inside an open transaction). DB Browser for SQLite opens databases with foreign keys enabled by default (a Preferences setting), so the same file can refuse a row in DB Browser that another program accepts.",
      "**Double-quoted strings.** Library builds of SQLite (including sql.js) still accept `\"text\"` as a string when no column matches; the sqlite3 CLI has disabled this by default since 3.41.0. Write single quotes so your SQL behaves the same everywhere.",
      "**Files and safety.** An SQLite file is easy to copy, which makes backups simple and leaks easy too: a database of members’ details is personal data, so store and share it accordingly.",
      "**Versions.** Features such as RIGHT/FULL JOIN (3.39.0), STRICT tables (3.37.0) and concat() (3.44.0) depend on the SQLite version built into each tool."
     ]},
    related:["relational-databases","database-design","csv-files"], read:[{book:"dcss", where:"Data Management with SQL for Social Scientists → “Using DB Browser for SQLite” and “Creating tables and views”"}],
    sources:[{t:"DB Browser for SQLite (project source and install notes on GitHub)", url:"https://github.com/sqlitebrowser/sqlitebrowser"},{t:"OWASP Cheat Sheet Series: SQL Injection Prevention Cheat Sheet", url:"https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"},{t:"SQLite: Foreign Key Support", url:"https://www.sqlite.org/foreignkeys.html"}], checked:"2026-11"},

   {id:"database-design", title:"Good table design (normalization)", aka:["normalisation","normal forms","schema design"], tags:["data","databases","data management"], summary:"Store each fact once, in the table where it belongs: atomic values, a key for every row, no redundant copies, explicit units.",
    levels:{
     starter:[
      "Good table design means **each fact is stored once, in the one place it belongs**. This is called normalization.",
      "A single spreadsheet of harvests that repeats each member’s joining year and bed on every row seems convenient, but a change must be made on every row, and a missed row makes the data contradict itself. Splitting it into members, plots and harvests, linked by IDs, means a correction happens in one place.",
      "Four practical rules from Software Carpentry: keep values **atomic** (one value per cell); give every record a **primary key**; store **no redundant information**; and store **units explicitly** (a column called `kg`, not “2.5 kg” in the cells).",
      "When you need one wide table for a chart, build it with a query instead of storing it twice."
     ],
     builder:[
      "**Design steps.** List the kinds of thing (members, plots, harvests, work days). Give each a table with an `id`. Put each property in the table of the thing it describes: bed belongs to the plot, not the member. Link one-to-many relationships with a foreign key on the “many” side.",
      "**Many-to-many** relationships (members and work days) need a linking table, such as `attendance(member_id, workday_id)` with a two-column primary key so that no pair is stored twice.",
      "**Normal forms in plain words.** First: one value per cell, no repeating groups (crop1, crop2). Second: in a table with a two-part key, every other column depends on the whole key. Third: every other column depends only on the key, not on another non-key column (bed depends on the plot, so it doesn’t belong in members).",
      "**Rules in the schema.** Types, `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK` and `REFERENCES` let the database refuse bad rows. In SQLite, add `STRICT` for type checks and turn on foreign keys.",
      "**Names.** Lower case with underscores (`size_m2`), no spaces, no reserved words; record meanings and units in a data dictionary.",
      "**A quick test.** For each column, ask “what is this a fact about?”. If the answer isn’t the thing the table’s rows stand for (a member’s joining year in a harvests table), the column belongs in another table. And ask whether any change would have to be made in more than one row; if so, a fact is stored twice."
     ],
     pro:[
      "**Normalize for storage, reshape for analysis.** Analysis tools often want one wide (or long) table. A `VIEW` stores the joining query, not the data, so it never goes stale. Data Carpentry’s lesson suggests naming views so they’re recognizable (for example a v prefix).",
      "**When to break the rules.** Data warehouses and published datasets are often deliberately denormalized for speed or convenience; that’s fine when the copy is generated from a normalized source and never edited by hand.",
      "**Keys.** Surrogate keys (meaningless integers) survive name changes; natural keys (a national ID, an ISBN) can change, repeat (two copies of one book share an ISBN) or be sensitive personal data. Composite keys suit linking tables.",
      "**Constraints as documentation.** `CHECK (kg > 0)` or `CHECK (bed IN ('North', 'South', 'East'))` both prevents bad rows and tells the next person what the data may contain. Like validation in a spreadsheet, it’s cheapest to add before data arrives.",
      "**History.** If values change over time (a member moves plot), decide whether you need the history. Overwriting loses it; a table of plot assignments with start and end dates keeps it.",
      "**Missing data.** Use NULL for unknown values rather than codes like -999, and decide per column whether NULL is allowed (`NOT NULL`). Units, codes and NULL meanings belong in documentation, as Unit 2’s data dictionaries showed."
     ]},
    related:["relational-databases","sql-joins","tidy-data-principles","data-dictionaries"], read:[{book:"swc", where:"Databases and SQL → “Data Hygiene”"}],
    sources:[{t:"Software Carpentry: Databases and SQL, episode “Data Hygiene” (lesson source on GitHub)", url:"https://github.com/swcarpentry/sql-novice-survey"},{t:"Data Carpentry: Data Management with SQL for Social Scientists, episode “Creating tables and views” (lesson source on GitHub)", url:"https://github.com/datacarpentry/sql-socialsci"},{t:"SQLite: STRICT Tables", url:"https://www.sqlite.org/stricttables.html"}], checked:"2026-11"}
  ],
  terms:[
   {id:"database", term:"Database", def:"An organized collection of data that a program can search, change and combine. In this unit, a set of related tables.", codex:"relational-databases"},
   {id:"table-db", term:"Table (database)", def:"A named set of rows that all have the same columns, holding one kind of thing, such as members or harvests.", codex:"relational-databases"},
   {id:"row-record", term:"Row (record)", def:"One entry in a table, such as one member or one harvest. Also called a record.", codex:"relational-databases"},
   {id:"column-field", term:"Column (field)", def:"One named property in a table, with the same kind of value in every row, such as kg. Also called a field.", codex:"relational-databases"},
   {id:"primary-key", term:"Primary key", def:"A column (or set of columns) whose value is unique for every row and identifies it, such as members.id. The spreadsheet version is a key column.", codex:"relational-databases"},
   {id:"foreign-key", term:"Foreign key", def:"A column holding another table’s primary key, which links the two tables, such as harvests.member_id pointing at members.id.", codex:"sql-joins"},
   {id:"sql", term:"SQL", def:"Structured Query Language: the standard language for asking relational databases questions and changing their data.", codex:"sql-select"},
   {id:"select-query", term:"SELECT query", def:"An SQL statement that reads data and returns a result table, without changing anything stored.", codex:"sql-select"},
   {id:"where-clause", term:"WHERE clause", def:"The part of a query that keeps only rows meeting a condition, such as WHERE kg > 3.", codex:"sql-filter-sort"},
   {id:"group-by-sql", term:"GROUP BY", def:"An SQL clause that puts rows into groups sharing a value, so aggregates such as SUM give one result per group.", codex:"sql-aggregates"},
   {id:"join", term:"Join", def:"Combining rows from two tables that belong together, matched by a rule such as harvests.member_id = members.id.", codex:"sql-joins"},
   {id:"sqlite", term:"SQLite", def:"A small, free database engine that keeps a whole database in one file and runs inside the app using it. It’s built into phones and web browsers.", codex:"sqlite-tools"},
   {id:"null-sql", term:"NULL", def:"SQL’s marker for a missing or unknown value. It isn’t zero or empty text; nothing equals NULL, so you test for it with IS NULL.", codex:"sql-aggregates"},
   {id:"dbms", term:"Database management system (DBMS)", def:"The software that stores databases and runs queries on them, such as SQLite, PostgreSQL, MySQL or SQL Server.", codex:"relational-databases"},
   {id:"schema-db", term:"Schema", def:"The description of a database’s structure: its tables, their columns and types, keys and rules, written in SQL with CREATE TABLE.", codex:"database-design"},
   {id:"aggregate-function", term:"Aggregate function", def:"A function that turns many rows into one value: COUNT, SUM, AVG, MIN or MAX.", codex:"sql-aggregates"},
   {id:"having-sql", term:"HAVING", def:"An SQL clause that filters groups after GROUP BY, such as HAVING SUM(kg) > 10. WHERE filters single rows before grouping.", codex:"sql-aggregates"},
   {id:"left-join", term:"LEFT JOIN", def:"A join that keeps every row of the first (left) table, filling the other table’s columns with NULL where nothing matches.", codex:"sql-joins"},
   {id:"normalisation", term:"Normalization", def:"Designing tables so each fact is stored once, in the table where it belongs, with keys linking the tables. Also spelled normalisation (British English).", codex:"database-design"},
   {id:"sql-dialect", term:"SQL dialect", def:"One database system’s version of SQL. The core is shared, but details differ, such as LIMIT in SQLite and TOP in SQL Server.", codex:"sql-filter-sort"},
   {id:"sql-injection", term:"SQL injection", def:"An attack on a program that pastes typed text straight into SQL, where crafted text changes what the query does.", codex:"sqlite-tools"},
   {id:"parameterised-query", term:"Parameterized query", def:"A query written with placeholders (such as ?) whose values are sent separately, so typed text is always treated as data, never as SQL. Also called a prepared statement.", codex:"sqlite-tools"}
  ],
  bank:[
   /* ---------- Lesson 1 ---------- */
   {id:"t3u9-q01", lesson:"t3u9-l1", level:1, q:"What is a foreign key?", options:[
     {t:"A column holding another table’s primary key", ok:true, why:"Yes. It links the two tables: harvests.member_id holds members.id values, so each harvest points at its member."},
     {t:"A column that must be unique in its own table", why:"That describes a primary key. A foreign key usually repeats (many harvests point at the same member)."},
     {t:"A password that protects the database", why:"Keys in databases are columns, not passwords."},
     {t:"A column copied from a spreadsheet in another language", why:"“Foreign” means it refers to another table, not another language."}]},
   {id:"t3u9-q02", lesson:"t3u9-l1", level:1, q:"In the garden database, what does one row of the harvests table stand for?", options:[
     {t:"One harvest: one crop picked by one member in one month", ok:true, why:"Each row is one record of the thing the table holds."},
     {t:"One member and all their harvests", why:"Members are in their own table; each of their harvests is a separate row."},
     {t:"One crop, with its total weight", why:"Totals are calculated by queries (GROUP BY), not stored as rows."},
     {t:"One column of weights", why:"A column runs down the table; a row runs across it."}]},
   {id:"t3u9-q03", lesson:"t3u9-l1", level:2, q:"Kenji’s book club keeps one spreadsheet of loans, with the borrower’s name and phone number typed on every loan row. What’s the main problem a database design would fix?", options:[
     {t:"Borrower details repeat on every loan, so they can disagree", ok:true, why:"A changed phone number must be fixed on many rows, and missed rows will disagree. Redundancy invites contradictions. A members table stores each phone number once; loans store a member_id."},
     {t:"Spreadsheets can’t store phone numbers", why:"They can (as text, to keep leading zeros). The problem is the repetition."},
     {t:"The sheet will soon pass the spreadsheet limit of a million rows", why:"A book club is nowhere near the limit; the problem is consistency, not size."},
     {t:"Names can’t be sorted in a spreadsheet", why:"They can. Sorting isn’t the issue."}]},
   {id:"t3u9-q04", lesson:"t3u9-l1", level:3, q:"Lucía designs a database for her café: a customers table (id, name, email) and an orders table. How should each order record which customer placed it?", options:[
     {t:"An orders.customer_id column holding the customer’s id", ok:true, why:"A foreign key on the “many” side (orders) pointing at the primary key of customers."},
     {t:"Copy the customer’s name and email into every order", why:"That repeats facts. If an email changes, old orders would show the old one, or need fixing one by one."},
     {t:"A customers.order_id column", why:"A customer can place many orders, and one column can’t hold many ids. The link goes on the orders side."},
     {t:"Give the order the same id as the customer", why:"Then each customer could only ever have one order, and ids would collide."}]},
   {id:"t3u9-q05", lesson:"t3u9-l1", level:2, q:"What is the main design difference between SQLite and PostgreSQL?", options:[
     {t:"SQLite runs inside the app; PostgreSQL runs as a server", ok:true, why:"SQLite runs inside the app and keeps the database in one file; PostgreSQL runs as a server that clients connect to. That’s why SQLite fits in phones and browsers, and why busy multi-user systems usually pick a server database."},
     {t:"SQLite doesn’t understand SQL", why:"It does; you use SQL with it throughout this unit."},
     {t:"PostgreSQL is a spreadsheet program, not a real database", why:"PostgreSQL is a relational database system."},
     {t:"SQLite can only hold one table", why:"An SQLite file can hold many tables, as the garden database does."}]},
   {id:"t3u9-q06", lesson:"t3u9-l1", level:3, q:"A library’s table lists its physical copies of books; it owns three copies of some titles. Which makes the best primary key?", options:[
     {t:"A copy id number given to each physical copy", ok:true, why:"It’s unique per row and never changes. Title, author and ISBN repeat across copies."},
     {t:"The ISBN", why:"Copies of the same edition share an ISBN, so it isn’t unique in a table of copies (it fits a table of titles instead)."},
     {t:"The title", why:"Titles repeat across copies and editions, and different books can share a title."},
     {t:"The author’s name", why:"Most authors have more than one book, and many copies."}]},
   {id:"t3u9-q07", lesson:"t3u9-l1", level:3, q:"Tomás keeps a 60-row list of his workshop’s tools in a spreadsheet that only he uses. A friend says he must move it into a database. What’s the most sensible advice?", options:[
     {t:"A spreadsheet is fine for a small list one person keeps", ok:true, why:"Databases pay off with linked tables, many users, rules that must hold or large data. None applies here."},
     {t:"Move it: spreadsheets can’t hold more than 50 rows of data", why:"Spreadsheets hold far more than that (Excel allows 1,048,576 rows per sheet)."},
     {t:"Move it: databases are always better", why:"They’re better for some jobs. For a small personal list a spreadsheet is quicker and simpler."},
     {t:"Move it, because spreadsheets can’t be backed up", why:"Spreadsheet files can be backed up like any other file."}]},
   {id:"t3u9-q08", lesson:"t3u9-l5", level:2, q:"In SQLite, inserting the text 'soon' into an INTEGER column worked without an error. Why?", options:[
     {t:"SQLite uses flexible typing on ordinary tables", ok:true, why:"Right. Declared types are preferences unless the table is STRICT. Most other systems, such as PostgreSQL, reject it; STRICT tables make SQLite reject it too."},
     {t:"SQLite turned 'soon' into the number 0 before storing it", why:"In our test it stored the text 'soon' itself, unchanged."},
     {t:"INTEGER means text in SQLite", why:"INTEGER means whole numbers. SQLite just doesn’t force it on ordinary tables."},
     {t:"The insert silently failed", why:"The row was stored; selecting it showed 'soon' with type text."}]},
   {id:"t3u9-q09", lesson:"t3u9-l1", level:1, q:"What is a database’s schema?", options:[
     {t:"The description of its tables, columns, types and keys", ok:true, why:"It includes rules too. It’s written in SQL with CREATE TABLE, and the database checks rows against it."},
     {t:"A diagram of the computer it runs on", why:"The schema describes the data’s structure, not the hardware."},
     {t:"A backup copy of the data", why:"A backup copies data; a schema describes its structure."},
     {t:"The list of people and programs allowed to use the database", why:"That’s about permissions, not the structure of the tables."}]},

   /* ---------- Lesson 2 ---------- */
   {id:"t3u9-q10", lesson:"t3u9-l2", level:1, q:"In `SELECT crop, kg FROM harvests;`, what does FROM do?", options:[
     {t:"Names the table to read from", ok:true, why:"FROM chooses the table; SELECT chooses the columns."},
     {t:"Chooses which rows to keep", why:"That’s WHERE."},
     {t:"Sorts the result", why:"That’s ORDER BY."},
     {t:"Copies the data into a new table", why:"A SELECT only reads and returns a result; nothing is copied or stored."}]},
   {id:"t3u9-q11", lesson:"t3u9-l2", level:2, q:"`SELECT * FROM harvests WHERE crop = 'Beans';` returns no rows, although there are beans harvests. Why?", options:[
     {t:"The data says 'beans', and = compares text exactly", ok:true, why:"In SQLite the stored value has a small b, so write 'beans'. (LIKE would ignore the case of English letters, but matching the stored spelling is the clean fix.)"},
     {t:"Text must be in double quotes", why:"Single quotes are correct for text in SQL."},
     {t:"WHERE only works with numbers", why:"WHERE works with text too: crop = 'beans' finds three rows."},
     {t:"The table name harvests should be written in capitals", why:"SQLite ignores the case of table names; the issue is the value."}]},
   {id:"t3u9-q12", lesson:"t3u9-l7", level:2, q:"What does `SELECT name FROM members WHERE joined >= 2023 ORDER BY joined;` return on the garden database?", options:[
     {t:"Dana, Bilal, Fatou", ok:true, why:"Dana 2023, Bilal 2024 and Fatou 2025 joined in 2023 or later; ascending order puts the earliest first."},
     {t:"Fatou, Bilal, Dana", why:"That’s descending order (DESC). Without DESC, ORDER BY sorts smallest first."},
     {t:"Bilal, Fatou", why:">= includes 2023, so Dana belongs in the result."},
     {t:"Chen, Eitan, Ama", why:"Those members joined before 2023."}]},
   {id:"t3u9-q13", lesson:"t3u9-l7", level:3, q:"Oluwaseun wants the five most recent sign-ups and writes `SELECT * FROM signups LIMIT 5;`. What’s wrong?", options:[
     {t:"Without ORDER BY, the five rows come in no set order", ok:true, why:"LIMIT cuts whatever order the rows arrive in. Sort first: ORDER BY signup_date DESC LIMIT 5."},
     {t:"LIMIT doesn’t exist in SQL", why:"LIMIT works in SQLite, PostgreSQL and MySQL. (SQL Server uses TOP.)"},
     {t:"LIMIT must come before FROM", why:"LIMIT is written last."},
     {t:"Nothing: LIMIT always returns the newest rows in the table", why:"Nothing makes the newest rows come first unless you sort."}]},
   {id:"t3u9-q14", lesson:"t3u9-l2", level:2, q:"SQLite says “no such column: beans” for `SELECT * FROM harvests WHERE crop = beans;`. What’s the fix?", options:[
     {t:"Put the text in single quotes: crop = 'beans'", ok:true, why:"Without quotes, SQL reads beans as a column name."},
     {t:"Add a column called beans", why:"That would hide the mistake. beans is a value, not a column."},
     {t:"Use == instead of =", why:"SQLite accepts == as well, but the missing quotes are the problem."},
     {t:"Write BEANS in capitals", why:"Unquoted, it’s still read as a column name, and the stored value is lower case."}]},
   {id:"t3u9-q15", lesson:"t3u9-l2", level:3, q:"Mei copies a query from a word-processor document and gets “no such column: ‘kale’”. The query looks right. What’s the most likely cause?", options:[
     {t:"The quotes are curly, which SQL doesn’t accept", ok:true, why:"Retype the curly ‘ ’ as straight ' quotes. Word processors and some keyboards convert quotes. SQL only recognizes the straight apostrophe."},
     {t:"There is no kale in the table", why:"Then the query would run and return no rows, not report a missing column."},
     {t:"kale must be in capitals", why:"Case would change which rows match, not cause a column error."},
     {t:"The query needs a semicolon at the start as well as the end", why:"Semicolons end statements; they don’t cause this error."}]},
   {id:"t3u9-q16", lesson:"t3u9-l6", level:1, q:"Which weights does `WHERE kg BETWEEN 3 AND 5` keep?", options:[
     {t:"From 3 to 5, including 3 and 5", ok:true, why:"BETWEEN is inclusive at both ends: the same as kg >= 3 AND kg <= 5."},
     {t:"More than 3 and less than 5", why:"That would exclude the end values; BETWEEN includes them."},
     {t:"Only exactly 3 and exactly 5", why:"That would be kg IN (3, 5)."},
     {t:"Anything except 3 to 5", why:"That would be NOT BETWEEN."}]},
   {id:"t3u9-q17", lesson:"t3u9-l7", level:2, q:"How many rows does `SELECT DISTINCT crop FROM harvests;` return on the garden database?", options:[
     {t:"4", ok:true, why:"Beans, kale, squash and tomatoes: each different value once."},
     {t:"10", why:"That’s without DISTINCT, one row per harvest."},
     {t:"1", why:"DISTINCT keeps one row per different value, not one row in total."},
     {t:"3", why:"There are four different crops; count them in the harvests table."}]},
   {id:"t3u9-q18", lesson:"t3u9-l6", level:3, q:"Dmitri’s query `SELECT * FROM members WHERE name = \"Ama\";` works in SQLite but fails on PostgreSQL with “column \"Ama\" does not exist”. Why?", options:[
     {t:"In standard SQL, double quotes mean a name, not text", ok:true, why:"SQLite only treats them as text when no column matches. Use single quotes for text ('Ama'); that works everywhere."},
     {t:"PostgreSQL has no WHERE clause", why:"It does. The quotes are the problem."},
     {t:"Names must be in capitals in PostgreSQL", why:"Case isn’t the issue; the double quotes are."},
     {t:"PostgreSQL doesn’t allow text comparisons in a WHERE clause", why:"It does, with single-quoted text."}]},

   /* ---------- Lesson 3 ---------- */
   {id:"t3u9-q19", lesson:"t3u9-l8", level:1, q:"What’s the difference between COUNT(*) and COUNT(plot_id)?", options:[
     {t:"COUNT(plot_id) skips rows where plot_id is NULL", ok:true, why:"COUNT(*) counts every row. On the garden members table they give 6 and 5."},
     {t:"There is no difference", why:"They differ whenever the column has NULLs."},
     {t:"COUNT(plot_id) adds up all the plot numbers in the column", why:"Adding is SUM. COUNT counts values."},
     {t:"COUNT(*) counts only the first column", why:"COUNT(*) counts whole rows, whatever is in them."}]},
   {id:"t3u9-q20", lesson:"t3u9-l3", level:2, q:"In the result of `SELECT crop, SUM(kg) FROM harvests GROUP BY crop;`, what is squash’s total? (Squash harvests: 10.5 kg and 6.5 kg.)", options:[
     {t:"17", ok:true, why:"10.5 + 6.5 = 17, in one row for the squash group."},
     {t:"8.5", why:"That’s the average (AVG), not the total."},
     {t:"2", why:"That’s the number of squash harvests (COUNT)."},
     {t:"46", why:"That’s the total of all crops, without grouping."}]},
   {id:"t3u9-q21", lesson:"t3u9-l3", level:2, q:"Which query lists beds that have more than one plot?", options:[
     {t:"`SELECT bed, COUNT(*) FROM plots GROUP BY bed HAVING COUNT(*) > 1;`", ok:true, why:"Group by bed, count, then filter the groups with HAVING. It returns North 2 and South 2."},
     {t:"`SELECT bed, COUNT(*) FROM plots WHERE COUNT(*) > 1 GROUP BY bed;`", why:"An aggregate can’t go in WHERE: SQLite says “misuse of aggregate”."},
     {t:"`SELECT bed FROM plots WHERE id > 1;`", why:"That tests plot numbers, not how many plots each bed has."},
     {t:"`SELECT bed, COUNT(*) FROM plots HAVING COUNT(*) > 1 GROUP BY bed;`", why:"HAVING must come after GROUP BY."}]},
   {id:"t3u9-q22", lesson:"t3u9-l8", level:3, q:"Cheska has a survey table of 50 people; 10 left the score question blank, stored as NULL. What does `SELECT AVG(score) FROM survey;` give?", options:[
     {t:"The average of the 40 scores that were given", ok:true, why:"AVG skips NULLs. Report it as “average of the 40 people who answered”."},
     {t:"The total of the 40 scores divided by 50", why:"That would treat blanks as zeros. AVG divides by the number of non-NULL values."},
     {t:"NULL, because some values are NULL", why:"AVG ignores NULLs; it’s only NULL if every value is NULL."},
     {t:"An error", why:"NULLs are normal; AVG handles them by skipping them."}]},
   {id:"t3u9-q23", lesson:"t3u9-l8", level:1, q:"Which condition finds members whose plot_id is missing?", options:[
     {t:"WHERE plot_id IS NULL", ok:true, why:"IS NULL is the test for a missing value."},
     {t:"WHERE plot_id = NULL", why:"Comparing with NULL gives “unknown”, so no row ever matches."},
     {t:"WHERE plot_id = 'NULL'", why:"That looks for the text NULL, which is a different thing from a missing value."},
     {t:"WHERE plot_id = 0", why:"Zero is a value; NULL means there is no value."}]},
   {id:"t3u9-q24", lesson:"t3u9-l3", level:3, q:"Sione wants the total kilograms of each crop in each month (for example, beans in June and beans in July as separate rows). Which query gives that?", options:[
     {t:"`SELECT crop, month, SUM(kg) FROM harvests GROUP BY crop, month;`", ok:true, why:"Grouping by both columns makes one group per crop–month pair: 8 rows on the garden data, such as beans 2026-06 with 3.5 kg."},
     {t:"`SELECT crop, month, SUM(kg) FROM harvests GROUP BY crop;`", why:"This gives one row per crop. SQLite runs it, but shows just one month per crop, taken from a single row, which breaks the GROUP BY rule."},
     {t:"`SELECT crop, month, SUM(kg) FROM harvests GROUP BY month;`", why:"This gives one row per month, adding all crops together, with one crop name taken from a single row."},
     {t:"`SELECT crop, month, SUM(kg) FROM harvests ORDER BY crop, month;`", why:"Without GROUP BY, SUM turns the whole table into one row (46 kg). ORDER BY only sorts."}]},
   {id:"t3u9-q25", lesson:"t3u9-l8", level:2, q:"What does `SELECT SUM(kg) FROM harvests WHERE crop = 'peas';` return, given there are no peas?", options:[
     {t:"NULL", ok:true, why:"SUM of no rows is NULL in standard SQL. SQLite’s TOTAL() would give 0."},
     {t:"0", why:"That’s what SQLite’s TOTAL() or COALESCE(SUM(kg), 0) would give; plain SUM gives NULL."},
     {t:"An error", why:"An empty result is normal; the query runs."},
     {t:"No row at all", why:"An aggregate without GROUP BY always returns one row, here holding NULL."}]},
   {id:"t3u9-q26", lesson:"t3u9-l8", level:3, q:"A dataset imported from another system marks missing ages as -999. Fatima runs `SELECT AVG(age) FROM people;`. What’s the risk?", options:[
     {t:"-999 counts as a real age and drags the average down", ok:true, why:"Only NULL is skipped. Convert the code to NULL first, or exclude it with WHERE age <> -999."},
     {t:"None: AVG skips -999 automatically, as a missing-value code", why:"AVG skips only NULL. -999 is an ordinary number to SQL."},
     {t:"The query fails", why:"It runs and gives a wrong answer, which is worse."},
     {t:"AVG treats -999 as zero", why:"It uses the value -999 itself."}]},
   {id:"t3u9-q27", lesson:"t3u9-l3", level:2, q:"In SQLite, `SELECT crop, month, SUM(kg) FROM harvests GROUP BY crop;` runs. What does the month column show?", options:[
     {t:"One month per crop, taken from a single row of that group", ok:true, why:"month isn’t grouped or aggregated, so SQLite picks one row’s value. PostgreSQL would refuse the query."},
     {t:"Every month for that crop", why:"Each group gives one row, so there’s room for only one month."},
     {t:"The latest month for each crop", why:"Only MAX(month) would guarantee that."},
     {t:"An error message", why:"Many databases would give an error; SQLite doesn’t."}]},

   /* ---------- Lesson 4 ---------- */
   {id:"t3u9-q28", lesson:"t3u9-l4", level:1, q:"What does an inner JOIN … ON keep?", options:[
     {t:"Only pairs of rows that meet the ON condition", ok:true, why:"Rows without a partner in the other table are dropped."},
     {t:"Every row of both tables", why:"That’s a full outer join (with NULLs filled in)."},
     {t:"Every row of the first table, with NULLs where nothing matches", why:"That’s a LEFT JOIN."},
     {t:"Every possible pairing", why:"That’s what you get with no ON at all."}]},
   {id:"t3u9-q29", lesson:"t3u9-l9", level:2, q:"How many rows does `SELECT m.name, p.bed FROM members AS m LEFT JOIN plots AS p ON m.plot_id = p.id;` return on the garden database?", options:[
     {t:"6", ok:true, why:"Every member is kept; Eitan’s bed is NULL."},
     {t:"5", why:"That’s the inner join, which drops Eitan."},
     {t:"30", why:"That would be every pairing of 6 members and 5 plots, with no ON."},
     {t:"11", why:"Joins don’t add the tables’ row counts together."}]},
   {id:"t3u9-q30", lesson:"t3u9-l9", level:3, q:"Fatima runs a bakery database. She writes `SELECT c.name FROM customers AS c LEFT JOIN orders AS o ON o.customer_id = c.id WHERE o.id IS NULL;`. What does it list?", options:[
     {t:"Customers who have never placed an order", ok:true, why:"The left join keeps every customer; WHERE o.id IS NULL keeps only those with no matching order."},
     {t:"Orders with no customer", why:"customers is the left table, so the unmatched rows are customers."},
     {t:"Every customer, once per order", why:"The WHERE filter removes everyone who has an order."},
     {t:"Nothing, because IS NULL never matches after a join", why:"A left join creates NULLs exactly where there’s no match, so IS NULL finds them."}]},
   {id:"t3u9-q31", lesson:"t3u9-l4", level:2, q:"SQLite reports “ambiguous column name: id” for a join of harvests and members. What’s the fix?", options:[
     {t:"Say which table: members.id (or m.id with an alias)", ok:true, why:"Both tables have an id column, so SQLite needs the table name."},
     {t:"Rename the id columns to ID", why:"SQLite ignores the case of names, so it would still be ambiguous; and renaming isn’t needed."},
     {t:"Use LEFT JOIN instead", why:"The join type doesn’t change which id you mean."},
     {t:"Remove the ON condition", why:"Then every row would pair with every row."}]},
   {id:"t3u9-q32", lesson:"t3u9-l9", level:3, q:"Priya joins orders (one row per order, with a delivery fee) to order_items (one row per item) and sums the delivery fees. The total is far higher than the fees really charged. Why?", options:[
     {t:"Each order’s fee is repeated once per item", ok:true, why:"So it’s added several times: fan-out. Sum fees from the orders table on its own, or summarize items first and join afterwards."},
     {t:"SUM doesn’t work after a join", why:"SUM works; it adds the repeated rows the join produced."},
     {t:"The join dropped some orders that had no items", why:"Dropping rows would make the total smaller, not larger."},
     {t:"Fees must be stored as text", why:"Text would make sums wrong in other ways; numbers are right. The repetition is the problem."}]},
   {id:"t3u9-q33", lesson:"t3u9-l4", level:1, q:"In `FROM harvests AS h JOIN members AS m ON h.member_id = m.id`, what are h and m?", options:[
     {t:"Short names (aliases) for the two tables, used as prefixes", ok:true, why:"h.kg means the kg column of harvests; m.name the name column of members."},
     {t:"New tables created by the query", why:"Aliases are just names within the query; nothing is created."},
     {t:"Column names", why:"They name tables; columns come after the dot."},
     {t:"Required SQL keywords", why:"They’re names you choose; any short name works."}]},
   {id:"t3u9-q34", lesson:"t3u9-l10", level:2, q:"A members table declares `plot_id INTEGER REFERENCES plots(id)`, but SQLite still accepts plot_id 99, which doesn’t exist. Why?", options:[
     {t:"SQLite only checks foreign keys once they are turned on", ok:true, why:"Turn them on with PRAGMA foreign_keys = ON on that connection. Enforcement is off by default for compatibility with old databases. With it on, SQLite refuses: “FOREIGN KEY constraint failed”."},
     {t:"REFERENCES isn’t valid SQL", why:"It’s standard SQL; SQLite parses it but doesn’t enforce it by default."},
     {t:"Foreign keys only work on text columns, not on INTEGER ones", why:"They work on any type."},
     {t:"99 is too large for SQLite", why:"SQLite integers go far higher than 99."}]},
   {id:"t3u9-q35", lesson:"t3u9-l9", level:3, q:"Hana joins students to grades with an inner join to print a class list with each student’s grade. Two students with no grade yet are missing from the list. What should she use?", options:[
     {t:"students LEFT JOIN grades", ok:true, why:"The left table (students) is kept whole, so every student appears, with NULL where there’s no grade."},
     {t:"grades LEFT JOIN students", why:"That keeps every grade, not every student; students with no grade still wouldn’t appear."},
     {t:"Remove the ON condition", why:"That pairs every student with every grade."},
     {t:"Add WHERE grade IS NOT NULL", why:"That removes students without grades, the opposite of what she wants."}]},
   {id:"t3u9-q36", lesson:"t3u9-l4", level:2, q:"A query joining 6 members and 10 harvests returns 60 rows. What’s the most likely mistake?", options:[
     {t:"The ON condition is missing", ok:true, why:"Every member was paired with every harvest: 6 × 10 = 60. The right join returns 10 rows."},
     {t:"A LEFT JOIN was used instead of an inner join", why:"A left join from harvests would still return 10 rows here."},
     {t:"The tables have duplicate rows", why:"The numbers 6 × 10 point to every-pairing, not duplicates."},
     {t:"LIMIT was left out", why:"LIMIT would hide the problem, not fix it."}]},

   /* ---------- Lesson 5 ---------- */
   {id:"t3u9-q37", lesson:"t3u9-l5", level:1, q:"In DB Browser for SQLite, when are new tables and imported data saved to the database file?", options:[
     {t:"When you click Write Changes", ok:true, why:"Until then changes are pending, and Revert Changes can undo them."},
     {t:"Immediately, as you make them", why:"DB Browser keeps changes pending until Write Changes."},
     {t:"When you run a SELECT query", why:"SELECT only reads; it doesn’t save anything."},
     {t:"Only when you export a CSV", why:"Exporting writes a separate file; it doesn’t save the database."}]},
   {id:"t3u9-q38", lesson:"t3u9-l5", level:2, q:"After importing a CSV, `ORDER BY amount DESC` puts 9 above 70 and 120. What does this tell you?", options:[
     {t:"The amount column was imported as TEXT", ok:true, why:"Text sorts character by character. Change its type to INTEGER or REAL (Modify Table) and check it again."},
     {t:"DESC sorts smallest first", why:"DESC sorts largest first; the problem is the type."},
     {t:"The CSV had a header row", why:"A header row would appear as data if the box were unchecked, but it wouldn’t cause this order."},
     {t:"SQLite can’t sort numbers bigger than 9 correctly", why:"It sorts numbers correctly when they’re stored as numbers."}]},
   {id:"t3u9-q39", lesson:"t3u9-l11", level:3, q:"Priya’s community-center booking app builds its query by gluing the typed name into the SQL text. Names with apostrophes break it. What’s the right fix?", options:[
     {t:"Use a parameterized query with a placeholder", ok:true, why:"The name is sent separately as data. It fixes the apostrophe bug and closes the SQL injection hole at the same time."},
     {t:"Ask users not to type apostrophes", why:"Real names contain apostrophes, and attackers won’t follow instructions."},
     {t:"Delete apostrophes from names before searching", why:"That corrupts real names and doesn’t stop other crafted input."},
     {t:"Switch to double quotes in the SQL", why:"Then names with double quotes would break it instead, and the injection hole remains."}]},
   {id:"t3u9-q40", lesson:"t3u9-l10", level:1, q:"Which column breaks the rule that values should be atomic?", options:[
     {t:"phones, holding “555-0101, 555-0199”", ok:true, why:"Two values in one cell. Use a separate phone-numbers table, one row per number."},
     {t:"joined, holding 2021", why:"One value in one cell."},
     {t:"kg, holding 2.5", why:"One number, with the unit in the column name: good design."},
     {t:"member_id, holding 3", why:"A single foreign-key value."}]},
   {id:"t3u9-q41", lesson:"t3u9-l10", level:2, q:"A school database has students and courses. Each student takes many courses and each course has many students. How should enrollment be stored?", options:[
     {t:"A linking table of student_id and course_id pairs", ok:true, why:"For example enrollments(student_id, course_id), with both columns as its primary key. Many-to-many links need their own table; the two-part key prevents duplicate enrollments."},
     {t:"A course_id column in students", why:"One column can hold only one course per student."},
     {t:"A list of student names in one cell of the courses table", why:"Not atomic, and names repeat across tables."},
     {t:"A separate table for each course", why:"Tables per course multiply with every new course, and every query has to change."}]},
   {id:"t3u9-q42", lesson:"t3u9-l11", level:3, q:"Lucía copies `SELECT TOP 5 name FROM customers;` from a forum and SQLite says there’s a syntax error. What should she write?", options:[
     {t:"`SELECT name FROM customers ORDER BY … LIMIT 5;`", ok:true, why:"TOP is SQL Server’s dialect; SQLite uses LIMIT, and needs ORDER BY for “top” to mean anything."},
     {t:"`SELECT FIRST 5 name FROM customers;`", why:"That isn’t SQLite syntax either."},
     {t:"`SELECT name FROM customers FETCH FIRST 5 ROWS ONLY;`", why:"That’s standard SQL and works in PostgreSQL, but SQLite rejects it."},
     {t:"`SELECT TOP(5) name FROM customers;`", why:"Parentheses don’t help: SQLite has no TOP."}]},
   {id:"t3u9-q43", lesson:"t3u9-l10", level:2, q:"Why is storing bed in the members table (as well as in plots) poor design?", options:[
     {t:"The bed describes the plot, so the two copies can drift apart", ok:true, why:"Third normal form: a column should depend only on its table’s key. Look the bed up through plot_id."},
     {t:"Text columns aren’t allowed in members", why:"Any table can have text columns; the issue is the duplicate fact."},
     {t:"Members can’t have more than four columns", why:"There’s no such limit."},
     {t:"It makes joins impossible", why:"Joins still work; the problem is inconsistent copies."}]},
   {id:"t3u9-q44", lesson:"t3u9-l5", level:1, q:"What is DB Browser for SQLite?", options:[
     {t:"A free desktop app for working with SQLite databases", ok:true, why:"It’s open source, lets you view and edit tables and run SQL, and runs on Windows, macOS and Linux; there’s no phone version."},
     {t:"A web browser made by the SQLite developers", why:"Despite the name, it isn’t a web browser."},
     {t:"A paid database server", why:"It’s free, and SQLite has no server."},
     {t:"A phone app for browsing and editing databases on the go", why:"It’s a desktop program; on a phone, use the Data Lab."}]},
   {id:"t3u9-q45", lesson:"t3u9-l10", level:3, q:"Ana’s teammate wants one wide table (member, bed, crop, kg) for a chart, and suggests storing it instead of the three tables. What’s the better approach?", options:[
     {t:"Keep the three tables and make the wide one with a query or VIEW", ok:true, why:"A view always reflects the current data; a stored copy goes stale and invites contradictions."},
     {t:"Replace the three tables with the single wide one for simplicity", why:"That brings back the repetition and update problems normalization solved."},
     {t:"Keep both and edit them separately", why:"Two editable copies will eventually disagree."},
     {t:"Charts can’t use SQL results", why:"Query results export to CSV or feed charts directly."}]},
   /* ---- added in the Dec 2026 redo: six per lesson ---- */
   {id:"t3u9-q46", lesson:"t3u9-l2", level:1, q:"Ama joined in 2021, Bilal 2024, Chen 2019, Dana 2023, Eitan 2020 and Fatou 2025. What does `SELECT name FROM members WHERE joined = 2024;` return?", options:[
     {t:"Bilal", ok:true, why:"`=` keeps only the rows whose joined value is exactly 2024."},
     {t:"Bilal and Fatou", why:"That would be `joined >= 2024`. `=` means exactly equal."},
     {t:"Every member’s name", why:"WHERE drops the rows that fail the test; only one member joined in 2024."},
     {t:"An error, because 2024 needs quotes", why:"Numbers are written without quotes. Only text needs single quotes."}]},
   {id:"t3u9-q47", lesson:"t3u9-l2", level:2, q:"The plots are 1 North, 2 North, 3 South, 4 South and 5 East. How many rows does `SELECT * FROM plots WHERE bed <> 'North';` return?", options:[
     {t:"3", ok:true, why:"`<>` means “not equal to”, so it keeps plots 3, 4 and 5."},
     {t:"2", why:"That counts only the South plots. The East plot isn’t North either, so it is kept too."},
     {t:"5", why:"That’s every plot. The two North plots fail the test."},
     {t:"0, because `<>` isn’t SQL", why:"`<>` and `!=` both mean “not equal to” in SQL."}]},
   {id:"t3u9-q48", lesson:"t3u9-l6", level:1, q:"Which condition means the same as `crop = 'kale' OR crop = 'squash'`?", options:[
     {t:"`crop IN ('kale', 'squash')`", ok:true, why:"IN is true when the value is any of the listed ones."},
     {t:"`crop = 'kale' AND crop = 'squash'`", why:"No row can be kale and squash at the same time, so this keeps nothing."},
     {t:"`crop = 'kale' OR 'squash'`", why:"Each side of OR must be a full condition. SQLite reads `'squash'` on its own as false, so only kale is kept."},
     {t:"`crop LIKE 'kale%squash'`", why:"That pattern means “starts with kale and ends with squash”, which no crop does."}]},
   {id:"t3u9-q49", lesson:"t3u9-l6", level:2, q:"The members are Ama, Bilal, Chen, Dana, Eitan and Fatou. What does `SELECT name FROM members WHERE name LIKE '_a%';` return?", options:[
     {t:"Dana and Fatou", ok:true, why:"`_` is exactly one character and `%` is any number, so the pattern means “the second letter is a”: D-a-na and F-a-tou."},
     {t:"Ama and Dana", why:"Those names end with a: that’s the pattern `'%a'`."},
     {t:"Ama only", why:"Ama starts with A, but its second letter is m. The `_` takes the first letter."},
     {t:"Nobody, because `_` means a space", why:"In LIKE, `_` stands for any one character."}]},
   {id:"t3u9-q50", lesson:"t3u9-l6", level:3, q:"Priya wants the squash and tomato harvests that weighed at least 6 kg. Which WHERE does that?", options:[
     {t:"`WHERE (crop = 'squash' OR crop = 'tomatoes') AND kg >= 6`", ok:true, why:"The parentheses make the weight test apply to both crops. On the garden data: tomatoes 8, squash 10.5 and squash 6.5."},
     {t:"`WHERE crop = 'squash' OR crop = 'tomatoes' AND kg >= 6`", why:"AND is worked out first, so every squash harvest is kept, whatever its weight."},
     {t:"`WHERE crop IN ('squash', 'tomatoes') OR kg >= 6`", why:"With OR, any harvest of 6 kg or more is kept, whatever the crop, and every squash and tomato harvest too."},
     {t:"`WHERE crop = 'squash' AND crop = 'tomatoes' AND kg >= 6`", why:"No harvest can be squash and tomatoes at the same time, so this keeps nothing."}]},
   {id:"t3u9-q51", lesson:"t3u9-l6", level:2, q:"How do you write the text Dana’s beans (with an apostrophe) in SQL?", options:[
     {t:"`'Dana''s beans'`", ok:true, why:"Two apostrophes in a row inside single quotes stand for one apostrophe."},
     {t:"`'Dana's beans'`", why:"The apostrophe ends the text after Dana, and SQLite reports a syntax error near “beans”."},
     {t:"`'Dana\\'s beans'`", why:"A backslash doesn’t protect a quote in SQL, so this also gives a syntax error."},
     {t:"`‘Dana’s beans’`", why:"Curly quotes aren’t SQL quotes; SQLite reads them as part of a name."}]},
   {id:"t3u9-q52", lesson:"t3u9-l7", level:3, q:"A website shows 10 results per page, newest first. Which query gives page 3?", options:[
     {t:"`… ORDER BY day DESC LIMIT 10 OFFSET 20`", ok:true, why:"Pages 1 and 2 use the first 20 rows, so skip 20 and keep the next 10."},
     {t:"`… ORDER BY day DESC LIMIT 10 OFFSET 30`", why:"That skips three pages and shows page 4."},
     {t:"`… ORDER BY day DESC LIMIT 10 OFFSET 3`", why:"OFFSET counts rows, not pages. This skips only 3 rows."},
     {t:"`… ORDER BY day DESC LIMIT 30`", why:"That shows the first three pages together, 30 rows."}]},
   {id:"t3u9-q53", lesson:"t3u9-l7", level:2, q:"The beans harvests weighed 2.5, 1 and 3 kg. What is the first row of `SELECT crop, kg FROM harvests ORDER BY crop, kg DESC;`?", options:[
     {t:"beans 3", ok:true, why:"Crops come A to Z, so beans first; within beans, `kg DESC` puts the heaviest first."},
     {t:"beans 1", why:"That would be `kg` ascending. DESC applies to kg, so the heaviest beans come first."},
     {t:"squash 10.5", why:"That’s the heaviest harvest overall, but crop is sorted first, A to Z."},
     {t:"tomatoes 8", why:"DESC applies only to kg, not to crop. Crops are still sorted A to Z."}]},
   {id:"t3u9-q54", lesson:"t3u9-l7", level:2, q:"Chen joined in 2019, the earliest of the six members. What does `SELECT name, 2026 - joined AS years FROM members ORDER BY years DESC LIMIT 1;` return?", options:[
     {t:"Chen, 7", ok:true, why:"2026 − 2019 = 7, the largest number of years, so DESC puts Chen first and LIMIT 1 keeps only him."},
     {t:"Fatou, 1", why:"That’s the smallest number of years. DESC puts the largest first."},
     {t:"Chen, 2019", why:"The second column is the calculation `2026 - joined`, named years, not the joined year."},
     {t:"An error, because years isn’t a column", why:"`AS years` names the calculated column, and ORDER BY can use that name."}]},
   {id:"t3u9-q55", lesson:"t3u9-l3", level:2, q:"Which query shows each crop with its average harvest, rounded to 1 decimal place?", options:[
     {t:"`SELECT crop, ROUND(AVG(kg), 1) FROM harvests GROUP BY crop;`", ok:true, why:"GROUP BY makes one row per crop, and ROUND(AVG(kg), 1) rounds each group’s mean: beans 2.2, kale 2.5, squash 8.5, tomatoes 5.8."},
     {t:"`SELECT crop, ROUND(AVG(kg), 1) FROM harvests;`", why:"Without GROUP BY you get one row: the average of all harvests (4.6), next to one crop name."},
     {t:"`SELECT crop, ROUND(SUM(kg), 1) FROM harvests GROUP BY crop;`", why:"SUM gives each crop’s total, not its average."},
     {t:"`SELECT ROUND(AVG(kg), 1) FROM harvests GROUP BY crop;`", why:"The averages are right, but without the crop column you can’t tell which is which."}]},
   {id:"t3u9-q56", lesson:"t3u9-l3", level:3, q:"The monthly totals are 2026-05: 3.5 kg, 2026-06: 5, 2026-07: 12.5, 2026-08: 18.5 and 2026-09: 6.5. The heaviest single harvest, 10.5 kg, was in August. What does `SELECT month, SUM(kg) AS kg FROM harvests GROUP BY month ORDER BY kg DESC LIMIT 1;` return?", options:[
     {t:"2026-08, 18.5", ok:true, why:"GROUP BY month makes the five totals, DESC puts the largest first, and LIMIT 1 keeps it."},
     {t:"2026-08, 10.5", why:"That’s the heaviest single harvest. SUM adds every harvest in the month."},
     {t:"2026-07, 12.5", why:"July is second. August’s 18.5 kg is the largest total."},
     {t:"2026-05, 3.5", why:"That would be the result with ascending order. DESC puts the largest first."}]},
   {id:"t3u9-q57", lesson:"t3u9-l8", level:2, q:"Eitan’s plot_id is NULL. What does `SELECT name, COALESCE(plot_id, 0) FROM members;` show for him?", options:[
     {t:"0", ok:true, why:"COALESCE gives the first value that isn’t NULL. plot_id is NULL, so it gives 0."},
     {t:"NULL", why:"That is what plain `plot_id` shows. COALESCE replaces the NULL with the next value."},
     {t:"none yet", why:"That would need `COALESCE(plot_id, 'none yet')`. Here the second value is 0."},
     {t:"Nothing: his row is left out", why:"COALESCE only changes what is shown. There is no WHERE, so all six rows appear."}]},
   {id:"t3u9-q58", lesson:"t3u9-l4", level:2, q:"Which query lists Chen’s harvests next to his name?", options:[
     {t:"`SELECT m.name, h.crop, h.kg FROM harvests AS h JOIN members AS m ON h.member_id = m.id WHERE m.name = 'Chen';`", ok:true, why:"The join brings in names; WHERE then keeps Chen’s rows: kale 3.5 and tomatoes 8."},
     {t:"`SELECT m.name, h.crop, h.kg FROM harvests AS h JOIN members AS m ON h.member_id = m.id WHERE h.name = 'Chen';`", why:"The name column is in members (m), not harvests. SQLite says “no such column: h.name”."},
     {t:"`SELECT m.name, h.crop, h.kg FROM harvests AS h JOIN members AS m ON h.id = m.id WHERE m.name = 'Chen';`", why:"The ON matches harvest ids to member ids, which aren’t related. It shows harvest 3 (beans), which isn’t Chen’s."},
     {t:"`SELECT crop, kg FROM harvests WHERE name = 'Chen';`", why:"harvests has no name column. The name is in members, so you need a join."}]},
   {id:"t3u9-q59", lesson:"t3u9-l4", level:3, q:"Mei joins a table of 1,000 orders to customers. Each order has exactly one customer_id. The result has 1,240 rows. What should she suspect?", options:[
     {t:"The ON is wrong, or some customer ids appear more than once in customers", ok:true, why:"Each order should match exactly one customer, so the result should have 1,000 rows. Extra rows mean an order matched several customer rows."},
     {t:"Nothing: joins always add the rows of the second table", why:"An inner join keeps one row per matched pair. With one customer per order, that’s one row per order."},
     {t:"Some orders have no customer", why:"Orders without a match would make the inner join smaller than 1,000, not bigger."},
     {t:"She forgot LIMIT", why:"LIMIT only cuts the result for display. It doesn’t explain where the extra rows come from."}]},
   {id:"t3u9-q60", lesson:"t3u9-l9", level:3, q:"Kofi wants every member listed, with the bed shown only for North-bed members and NULL for everyone else. Which query does that?", options:[
     {t:"`… FROM members AS m LEFT JOIN plots AS p ON m.plot_id = p.id AND p.bed = 'North';`", ok:true, why:"In ON, the bed test only decides which plots count as a match. Every member stays: 6 rows, North for Ama and Bilal, NULL for the rest."},
     {t:"`… FROM members AS m LEFT JOIN plots AS p ON m.plot_id = p.id WHERE p.bed = 'North';`", why:"WHERE runs after the join and removes every row whose bed isn’t North, so only Ama and Bilal remain."},
     {t:"`… FROM members AS m JOIN plots AS p ON m.plot_id = p.id WHERE p.bed = 'North';`", why:"An inner join with this WHERE also keeps only Ama and Bilal."},
     {t:"`… FROM members AS m LEFT JOIN plots AS p ON m.plot_id = p.id WHERE p.bed IS NULL;`", why:"This keeps only the members with no matching plot: Eitan."}]},
   {id:"t3u9-q61", lesson:"t3u9-l9", level:2, q:"Hana LEFT JOINs members to harvests and groups by member. A member with no harvests appears with NULLs in the harvest columns. Which count shows 0 for her?", options:[
     {t:"`COUNT(h.id)`", ok:true, why:"COUNT(column) skips NULLs, and her only row has h.id NULL, so the count is 0."},
     {t:"`COUNT(*)`", why:"COUNT(*) counts rows, and the left join gives her one NULL-filled row, so it shows 1."},
     {t:"`COUNT(m.id)`", why:"m.id is her member id, which isn’t NULL, so this also counts 1."},
     {t:"`SUM(h.kg)`", why:"SUM adds weights, not rows, and with no values it gives NULL, not 0."}]},
   {id:"t3u9-q62", lesson:"t3u9-l5", level:1, q:"What does `INSERT INTO plots VALUES (6, 'East', 7);` do?", options:[
     {t:"Adds one row to plots: plot 6, East bed, 7 m²", ok:true, why:"INSERT INTO … VALUES adds a row; the values go into the columns in order (id, bed, size_m2)."},
     {t:"Creates a new table called plots", why:"Creating a table is CREATE TABLE. INSERT adds rows to a table that exists."},
     {t:"Changes plot 5 to 7 m²", why:"INSERT never changes existing rows. It adds a new one with id 6."},
     {t:"Shows all the East plots", why:"Showing rows is SELECT. INSERT changes the data."}]},
   {id:"t3u9-q63", lesson:"t3u9-l5", level:2, q:"In the Data Lab, Hana runs `CREATE TABLE rainfall …` and an INSERT. Then she deletes those lines and runs only `SELECT * FROM rainfall;`. SQLite says “no such table: rainfall”. Why?", options:[
     {t:"Each Run starts from a fresh copy of the garden database", ok:true, why:"Her table existed only during the first Run. Keep the CREATE TABLE and INSERT lines at the top of the box."},
     {t:"She forgot to click Write Changes", why:"Write Changes is in DB Browser on a computer. The Data Lab has no saving: every Run starts fresh."},
     {t:"rainfall is a word SQL keeps for itself", why:"rainfall is an ordinary name; the same query worked in the first Run."},
     {t:"Table names need single quotes", why:"Single quotes are for text values. Table names are written without them."}]},
   {id:"t3u9-q64", lesson:"t3u9-l10", level:2, q:"A tools table is created with `name TEXT NOT NULL`. What happens with `INSERT INTO tools VALUES (1, NULL, 'North');`?", options:[
     {t:"It’s refused: “NOT NULL constraint failed: tools.name”", ok:true, why:"NOT NULL makes the column required, so a row without a name is refused."},
     {t:"It’s stored, with the name shown as NULL", why:"That is what happens without NOT NULL. The rule exists to stop exactly this row."},
     {t:"It’s stored, with an empty name ''", why:"SQLite doesn’t change your values. It refuses the row."},
     {t:"It’s stored, with the name 0", why:"Nothing is filled in for you. The row is refused."}]},
   {id:"t3u9-q65", lesson:"t3u9-l11", level:1, q:"Which database system writes `SELECT TOP 3 …` to get the first three rows?", options:[
     {t:"Microsoft SQL Server", ok:true, why:"TOP is SQL Server’s way. SQLite, PostgreSQL and MySQL use LIMIT."},
     {t:"SQLite", why:"SQLite uses LIMIT 3 at the end, and gives a syntax error for TOP."},
     {t:"PostgreSQL", why:"PostgreSQL uses LIMIT 3 or FETCH FIRST 3 ROWS ONLY. It rejects TOP."},
     {t:"MySQL", why:"MySQL uses LIMIT 3."}]},
   {id:"t3u9-q66", lesson:"t3u9-l11", level:2, q:"Ama (id 1) joined in 2021. In SQLite, what does `SELECT name || '-' || joined FROM members WHERE id = 1;` return?", options:[
     {t:"Ama-2021", ok:true, why:"`||` joins text, and SQLite turns the year into text for you."},
     {t:"Ama 2021", why:"The query puts a hyphen between the pieces, not a space."},
     {t:"An error, because joined is a number", why:"SQLite turns the number into text when it joins it."},
     {t:"1, meaning true", why:"In SQLite `||` joins text. (In MySQL with its usual settings, `||` means OR.)"}]},
   {id:"t3u9-q67", lesson:"t3u9-l11", level:3, q:"A sign-in form glues the typed name into `WHERE name = '…'`. Why can typing one apostrophe break the query, or change what it does?", options:[
     {t:"The apostrophe closes the program’s quote early, so the rest of the typed text is read as SQL", ok:true, why:"That is how SQL injection works: typed text becomes part of the query. Placeholders prevent it."},
     {t:"SQL doesn’t allow apostrophes anywhere in a database", why:"Names like O’Neill can be stored. Written in SQL text, the apostrophe is doubled; sent with a placeholder, nothing special is needed."},
     {t:"The database deletes any row whose name contains an apostrophe", why:"Nothing is deleted. The problem is how the query is built."},
     {t:"Apostrophes make the query run too slowly", why:"Speed isn’t the issue; the query’s meaning changes."}]},
   {id:"t3u9-q68", lesson:"t3u9-l11", level:2, q:"In SQLite, `SELECT name FROM members ORDER BY plot_id;` puts Eitan (plot_id NULL) first. Where does PostgreSQL put him with the same query?", options:[
     {t:"Last", ok:true, why:"PostgreSQL sorts NULLs last in ascending order. Both accept `NULLS FIRST` or `NULLS LAST` to choose."},
     {t:"First, the same as SQLite", why:"PostgreSQL’s default is the opposite: NULLs last when sorting ascending."},
     {t:"He is left out", why:"ORDER BY never removes rows, in any system."},
     {t:"PostgreSQL gives an error for NULLs in ORDER BY", why:"Sorting a column with NULLs works in every system; only the position differs."}]}
  ]
});

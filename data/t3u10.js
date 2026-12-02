/* Track 3 · Unit 11 · Open data, FAIR and data ethics (redone Dec 2026: 10 lessons, one idea each) */
ICA.addUnit({
  id:"t3u10", track:"t3", n:11, title:"Open data, FAIR and data ethics", icon:"🌐",
  blurb:"The last unit of Data Literacy. Learn what makes data open, find data and trace copies to their source, and judge a dataset with six questions. Read its codes and versions, its license and how to cite it. Then share your own data the FAIR and safe way, and ask who data serve, who they leave out and who gets to decide. Practice is in the Formula Lab practice sheet and the Data Lab’s R scratchpad.",
  goals:[
    "Say what makes data open under the Open Definition, find data from the right producer, and trace a copy back to its source",
    "Judge a dataset with six questions, read its codes and versions, and show with numbers how a missing-value code or nominal money changes a result",
    "Read common data licenses (CC0, CC BY, ODbL, the UK OGL), write a credit line, and cite datasets with versions, DOIs and retrieval dates",
    "Package your own data so others can find, open, understand and reuse it, and reduce the risk to people before sharing data about them",
    "Ask who is counted, who benefits and who decides, using Data Feminism and the CARE principles, and check whether an algorithm hides a group"
  ],
  read:[
    {book:"datafem", where:"Introduction, “Why Data Science Needs Feminism”, and Chapter 1, “The Power Chapter”", note:"Free to read online. The whole book is organized around its seven principles."},
    {book:"ostat", where:"Chapter 1, Section 1.2 “Data, Sampling, and Variation in Data and Sampling”", note:"Background for judging how data were collected."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What makes data open ===================== */
  {id:"t3u10-l1", title:"What makes data open", minutes:80,
   hook:{q:"A city transport office lets anyone download its bus schedule spreadsheet for free. The page says “for personal, non-commercial use only”. Is this open data, as the Open Definition uses the word?", options:["Yes: it’s free to download","No: open data must allow use for any purpose, including commercial use","Yes: it’s a spreadsheet, so computers can read it","Only if it also has a DOI"], answer:1, reveal:"**No.** “Free to download” and “open” are different things. The Open Definition says anyone must be allowed to use, change and share open data **for any purpose**. A non-commercial condition limits the purpose, so the data aren’t open, however generous the offer feels. This lesson shows the four tests that open data must pass."},
   goals:[
     "Say what the Open Definition allows and what it forbids",
     "Check a dataset against the four tests: open license, access to the whole dataset, machine readable, open format",
     "Spot extra terms that take openness away",
     "Rewrite a dataset listing so that it is open"
   ],
   learn:[
    {h:"Free to look at isn’t the same as open", body:[
      {lead:"Lots of data are free to look at. Far fewer are open. The difference decides what you are allowed to do with them."},
      "Think of a library book and a recipe a friend gives you. You may read the library book for free, but you may not copy it and sell the copies. If your friend says “do what you like with the recipe”, you may change it, print it and share it. **[[open-data|Open data]]** is like the recipe: permission is given in advance, to everyone.",
      "A widely used test is the **[[open-definition|Open Definition]]**, written by the organization Open Knowledge. Version 2.1 was the current version when this lesson was written. Its short version says: “Knowledge is open if anyone is free to access, use, modify, and share it — subject, at most, to measures that preserve provenance and openness.”",
      "In plain words, two things are allowed and nothing else:",
      {list:[
        "**Say where it came from** (“provenance”): for example, “please credit the city”.",
        "**Keep it open**: for example, “if you share a changed copy, share it on the same terms”."
      ]},
      "Everything else is a limit, and limits make data not open. That includes “personal use only”, “non-commercial use only”, “for schools only”, “no changes” and “ask us first”. Open means **anyone** may use the data for **any purpose**, including in a product they sell.",
      {key:"Open data: anyone may use, change and share it, for any purpose. The only conditions allowed are credit and keeping it open."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Open your notes app. Here are four invented license lines. For each one, write **open** or **not open**, and one reason. The answers are at the start of the next part.",
      {ol:[
        "“Free to download. For personal use only.”",
        "“Anyone may use, change and share these data for any purpose. Please credit Riverton City.”",
        "“© 2026 Riverton City. All rights reserved.”",
        "“Free to reuse by schools and charities.”"
      ]}
    ]},
    {h:"Four tests for open data", body:[
      "**Answer to Your turn 1.** (1) Not open: personal use only limits the purpose. (2) Open: credit is an allowed condition. (3) Not open: “all rights reserved” gives no permission to reuse. (4) Not open: it leaves out everyone else, such as a business or a journalist.",
      "A license is only half the story. The Open Definition sets four tests. Data are open only if they pass all four:",
      {table:[
        ["Test","What it means in practice"],
        ["Open license","A license (or public domain status) lets anyone use, change and share the data for any purpose"],
        ["Access","You can get the **whole** dataset, ideally as a free download from the internet"],
        ["Machine readable","A computer can pick out each value: a CSV file, not a photo of a table"],
        ["Open format","At least one free program can open it, with no fee for the format"]
      ]},
      "An **[[open-license|open license]]** is a standard text that gives permission in advance. You will meet the common ones in Lesson 5. For now, one is enough: **CC BY 4.0** means “use it for anything, as long as you give credit”.",
      "A publisher can also give up **all** its rights, with no conditions at all. Data like this are in the **public domain**, and they pass the license test too: no conditions is even more open than “give credit”. Lesson 5 shows CC0, the usual way to do this.",
      "**[[machine-readable|Machine readable]]** means a program can read each value by itself. A CSV file of bus times is machine readable: each time is a separate value. A scanned PDF or a photo of the same table isn’t. A person can read it, but a program sees only a picture, so someone has to type the numbers again.",
      "An **[[open-format|open format]]** is one that free software can open, such as CSV. A file that only one paid program can open fails this test, even if the license is open.",
      {ex:"Three versions of one invented bus schedule:\n\n1. A scanned PDF, “all rights reserved”. Free to view, but it fails the license test and the machine-readable test.\n2. A CSV file, “non-commercial use only”. It passes the technical tests, but the license limits the purpose: not open.\n3. A CSV file under CC BY 4.0, free to download. Open: anyone may use it, even in a paid app, if they credit the city.", label:"Worked example: three bus schedules"}
    ]},
    {h:"Machine readable, in practice", body:[
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "See what “machine readable” means in practice. Open the R scratchpad from Unit 8. Delete the note line in the box. Tap **Copy** on the first block below and paste it into the box. Then type the three lines under it yourself and tap **▶ Run**.",
      {lab:"dl-scratch", t:"Open the R scratchpad, a blank page for your own R code (works on a phone). To come back, use your browser’s Back button."},
      {code:"bus <- read.csv(text = \"stop,minutes\nMarket,0\nLibrary,7\nHospital,15\nStation,26\")", lang:"r", label:"Copy this (a tiny CSV file of bus stops)"},
      {code:"nrow(bus)\nmax(bus$minutes)\nbus$stop[bus$minutes > 10]", lang:"r", label:"Type this"},
      {code:"[1] 4\n[1] 26\n[1] \"Hospital\" \"Station\" ", lang:"txt", label:"Output"},
      "R found 4 stops, the trip takes 26 minutes, and two stops are more than 10 minutes from the start. It could do this because each value is separate. From a photo of the same table, R would get nothing: you would have to type every number again first."
    ]},
    {h:"Extra terms can take openness away", body:[
      "A dataset page often has more than a license. It may also have **terms of use**: rules written by the website. The Open Definition says extra terms must not take away what the license gives.",
      "Watch for three things on a dataset page:",
      {list:[
        "**Terms that contradict the license.** A page that says “CC BY 4.0” and also “you may not share these data” contradicts itself. The data aren’t clearly open. Ask the publisher before you share.",
        "**Only part of the data.** A free sample of 100 rows, with the full file only “on request” or for a fee, fails the access test.",
        "**A fee for the data itself.** The Open Definition allows at most a reasonable cost of making a copy. A free download is the normal case today."
      ]},
      {ex:"Riverton bike counts (invented)\nLicense: CC BY 4.0                     fine\nFormat: CSV                            fine\nTerms: “do not share with others”      contradicts the license\nDownload: last 30 days only;\n  older data by paid request           fails the access test", label:"Worked example: reading a listing line by line", mono:true},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Here is an invented listing that is **not** open. In your notes app, find what is wrong, then rewrite the listing so that it passes all four tests. The answer is at the start of the next part, after a Try question.",
      {ex:"Lakeside library visits, 2020–2026\nFormat: photos of a printed table\nLicense: “free for non-commercial use”\nDownload: the whole file, free", label:"Your turn 3: fix this listing", mono:true}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3.** Two things are wrong. Photos of a table aren’t machine readable, and “non-commercial” limits the purpose. A fixed listing could say: **Format: CSV. License: CC BY 4.0** (or any license that allows any use with credit). **Download: the whole file, free.** The download line was already fine.",
      {list:[
        "**“If I can download it, I can reuse it.”** Access isn’t permission. Read the license and the terms.",
        "**“Official data are always open.”** Many are, but some have limiting terms, or are open only as summary tables.",
        "**“Open means no rules.”** Most open licenses ask for credit. That is allowed, and you must still do it.",
        "**“A PDF is fine, because I can read it.”** You can, but a program can’t. Open data must be machine readable."
      ]},
      {tip:"When you write down a dataset, always note four things: who published it, the license, the format and the date you got it. Lessons 3 to 6 use all four."}
    ]}
   ],
   try:[
    {id:"t3u10-l1-x8", after:0, type:"mcq", q:"A dataset’s page says: “Free for any use by non-profit organizations.” Under the Open Definition, is it open?", options:[
      {t:"No: it leaves out everyone who isn’t a non-profit.", ok:true, why:"Right. Open means anyone may use the data, for any purpose. A license that allows only some groups of people is a limit, however kind the reason."},
      {t:"Yes: it’s free and allows any use.", why:"It allows any use, but only for one group of people. Open data must be open to anyone, including businesses and individuals."},
      {t:"Yes, as long as non-profits credit the source.", why:"Credit is an allowed condition, but the problem is who may use it. Leaving out other groups makes it not open."},
      {t:"It depends on whether the file is a CSV.", why:"The format matters too, but this license already fails the license test, whatever the format."}
    ]},
    {id:"t3u10-l1-x1", after:1, type:"sort", q:"Under the Open Definition, is each invented dataset **open** or **not open**?", buckets:["Open","Not open"], items:[
      {t:"Air quality readings as a CSV file, under CC BY 4.0, free to download", b:0, why:"An open license, the whole dataset, and a machine-readable, open format: open. CC BY’s only condition, credit, is allowed."},
      {t:"School locations as a CSV file; the publisher gives up all rights, with no conditions at all", b:0, why:"No conditions at all is even more open than CC BY. With a CSV file and a free download, it passes all four tests."},
      {t:"Crop yields as a free CSV file, “for non-commercial use only”", b:1, why:"Free and usable, but the non-commercial condition limits the purpose. Open data must allow use for any purpose."},
      {t:"Election results under CC BY 4.0, but only as photos of printed tables", b:1, why:"The license is open, but a photo of a table isn’t machine readable, so it fails a technical test."},
      {t:"Public statistics as a CSV file; the license allows any use, including selling, if you include a credit line", b:0, why:"Any use with credit is exactly what an open license allows, and CSV passes the technical tests."},
      {t:"A dashboard you can view online, with no download and terms that forbid copying", b:1, why:"You can look, but you can’t get the whole dataset or reuse it: not open."}
    ]},
    {id:"t3u10-l1-x3", after:3, type:"spot", q:"Tap each part of this invented portal listing that stops the data from being open.", ask:"stops it being open", parts:[
      {t:"Publisher: Riverton City Transport Department.", flag:false, why:"Naming the publisher is good practice and doesn’t restrict anything."},
      " ",
      {t:"License: CC BY 4.0.", flag:false, why:"An open license that allows any use with credit."},
      " ",
      {t:"Format: CSV (UTF-8).", flag:false, why:"An open, machine-readable format."},
      " ",
      {t:"Terms of use: you may not share these data with third parties.", flag:true, why:"This contradicts the CC BY license. The Open Definition says extra terms must not take away what the license gives."},
      " ",
      {t:"Updated monthly.", flag:false, why:"Regular updates are useful and don’t affect openness."},
      " ",
      {t:"Full dataset available only by paid request; a 100-row sample is free.", flag:true, why:"Open data means access to the whole dataset, at no more than a reasonable cost of copying, ideally as a free download. A free sample isn’t enough."}
    ]},
    {id:"t3u10-l1-x7", after:4, type:"explain", q:"One city posts its bus schedule as a scanned PDF marked “all rights reserved”. Another posts a CSV file for “non-commercial use only”. Explain why neither counts as open data, and what would make a schedule open.", model:"Under the Open Definition, data are open only if anyone may access, use, change and share them for any purpose. At most, there can be conditions such as credit or keeping it open. The scanned PDF fails twice. “All rights reserved” isn’t an open license, and a picture of a table isn’t machine readable. The CSV is machine readable, but “non-commercial only” limits the purpose, so it isn’t legally open. Publishing the whole schedule as a downloadable CSV under an open license such as CC BY 4.0 would make it open.", points:["States what the Open Definition requires (use, change and share for any purpose)", "Says the PDF is neither openly licensed nor machine readable", "Says the non-commercial condition stops the CSV being legally open", "Gives the fix: a machine-readable format under an open license"]}
   ],
   apply:{intro:"Check one real dataset against the four tests. **Works on a phone.** Websites change their layout from time to time; if a step doesn’t match, look for the words in quotes.", tasks:[
     {t:"Is this real dataset open? (works on a phone, about 20 minutes)", how:["Open World Bank Open Data (data.worldbank.org) and search for “population, total”. Open the indicator page.","Find the **license**. It is often near the bottom of the page or under “Details” or “License”. The World Bank says its data are under CC BY 4.0 unless the page says otherwise.","Find the **download** options. Note whether CSV is one of them.","Write your verdict: open or not open, with one reason for each of the four tests."], write:"License… Whole dataset?… Machine readable?… Open format?… Open or not, because…"}
   ], proof:"A short note on one real dataset: its license, its formats and your verdict on each of the four tests."},
   read:[
    {book:"wlsf", where:"Background reading: Part III, Chapter 7 “Go Upstream to Find the Source”", note:"Written about news claims. The same habit of checking where something came from applies to datasets (Lesson 2)."}
   ]
  },
  /* ===================== LESSON 2 · Finding data and tracing it to the source ===================== */
  {id:"t3u10-l6", title:"Finding data and tracing it to the source", minutes:90,
   hook:{q:"You need the official unemployment rate for each state of Brazil. Where should you look first?", options:["A general web search","A dataset search tool","Brazil’s national statistics office","A community upload site such as Kaggle"], answer:2, reveal:"**Brazil’s national statistics office (IBGE).** Ask yourself: who would have had to count this? Official unemployment figures come from a labor survey that the national office runs. Its own site has the most detail, the definitions and the latest version. Search tools and copies are useful, but they lead back to the producer. This lesson shows how to find data and how to trace a copy back to its source."},
   goals:[
     "Name the main kinds of data producers, and say which one would have counted something",
     "Tell an original home from a copy and from a search tool",
     "Write a search that finds datasets, not opinions",
     "Trace a copy back to its source and compare the two"
   ],
   learn:[
    {h:"Who would have had to count this?", body:[
      {lead:"Before you search, ask one question: who would have had to count this? The answer tells you where to look first."},
      "Almost every dataset comes from one of a few kinds of producer. Each has typical strengths:",
      {table:[
        ["Producer","Examples","Typical strengths"],
        ["[[national-statistics-office|National statistics offices]]","Censuses, labor surveys, prices, births and deaths","Careful methods, long series, written definitions"],
        ["International organizations","UN agencies, World Bank, WHO","Figures you can compare across countries"],
        ["Governments and cities","Budgets, transport, air quality","Local detail, often updated"],
        ["Researchers","Experiments, surveys, field measurements","The data behind published studies"],
        ["Communities","OpenStreetMap maps, volunteer bird counts","Things officials don’t count"]
      ]}
    ]},
    {h:"Official figures and modeled estimates", body:[
      "A **national statistics office** is the government body that makes a country’s official statistics. Examples are Statistics Canada, IBGE in Brazil and Statistics South Africa. The Codex entry {{open-data-sources|Finding open data}} lists more (in its Builder level), and the UN Statistics Division keeps links to the office of almost every country.",
      "International organizations mostly **collect** figures from countries and make them comparable. When a country’s own data are missing or don’t fit, some publish a **[[modeled-estimate|modeled estimate]]**: a figure worked out with a statistical model that combines several sources. The WHO says that many figures in its Global Health Observatory are its own estimates, which may differ from a country’s official numbers. That isn’t an error. It is a different method, and Lesson 3 shows how to choose between them.",
      "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In your notes app, write who would most likely have counted each of these. Use the five kinds of producer in the table. The answers are at the start of the next part.",
      {ol:[
        "The number of babies born in your country last year",
        "This morning’s air pollution readings on one city street",
        "Food prices compared across 50 countries",
        "Bird sightings reported by volunteers in a national park"
      ]}
    ]},
    {h:"Original homes, copies and search tools", body:[
      "**Answer to Your turn 1.** (1) The national statistics office (often from birth registration). (2) The city or a government environment agency, from its sensors. (3) An international organization, which collects the national figures and makes them comparable. (4) A community or citizen science project.",
      "A dataset often appears in several places. It has an original home. Copies of it appear in bigger databases and on other sites. And search tools list it. Knowing these layers helps you decide which copy to trust and to cite.",
      {fig:'<svg viewBox="0 0 340 410"><defs><marker id="u10a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-lup" x="10" y="8" width="320" height="86" rx="12" stroke-width="1.5"/><text x="170" y="32" text-anchor="middle">1 · Producers</text><text class="s" x="170" y="54" text-anchor="middle">statistics offices · ministries · cities</text><text class="s" x="170" y="70" text-anchor="middle">international bodies · researchers</text><text class="s" x="170" y="86" text-anchor="middle">communities (e.g. OpenStreetMap)</text><path class="d-ink" d="M170 94 V 112" stroke-width="2" marker-end="url(#u10a1)"/><rect class="d-sage" x="10" y="116" width="320" height="72" rx="12" stroke-width="1.5"/><text x="170" y="140" text-anchor="middle">2 · Original homes</text><text class="s" x="170" y="160" text-anchor="middle">official portals and statistics sites</text><text class="s" x="170" y="176" text-anchor="middle">research repositories (with DOIs)</text><path class="d-ink" d="M170 188 V 206" stroke-width="2" marker-end="url(#u10a1)"/><rect class="d-gold" x="10" y="210" width="320" height="72" rx="12" stroke-width="1.5"/><text x="170" y="234" text-anchor="middle">3 · Copies and aggregators</text><text class="s" x="170" y="254" text-anchor="middle">international databases · explainer sites</text><text class="s" x="170" y="270" text-anchor="middle">community uploads (e.g. Kaggle)</text><path class="d-ink" d="M170 282 V 300" stroke-width="2" marker-end="url(#u10a1)"/><rect class="d-soft" x="10" y="304" width="320" height="72" rx="12" stroke-width="1.5"/><text x="170" y="328" text-anchor="middle">4 · Search tools</text><text class="s" x="170" y="348" text-anchor="middle">index descriptions of datasets</text><text class="s" x="170" y="364" text-anchor="middle">and point you to layers 2 and 3</text><text class="s" x="170" y="398" text-anchor="middle">Trace every copy back up to layer 2.</text></svg>', alt:"Four stacked layers joined by downward arrows. Layer 1, producers: statistics offices, ministries, cities, international bodies, researchers and communities such as OpenStreetMap. Layer 2, original homes: official portals and statistics sites, and research repositories with DOIs. Layer 3, copies and aggregators: international databases, explainer sites and community uploads such as Kaggle. Layer 4, search tools. They index descriptions of datasets and point to layers 2 and 3. A note says to trace every copy back up to layer 2.", cap:"Search tools and copies are good starting points. The original home usually has the fullest description, the current version and the license."},
      {list:[
        "A **[[data-portal|data portal]]** is a website that lists many datasets, often from many departments of one government or city. Examples are data.europa.eu, data.gov.uk and the open data portals of many cities.",
        "A **[[data-repository|data repository]]** stores datasets for the long term. Researchers put their data in repositories such as Zenodo or Harvard Dataverse. Each dataset there usually has a **[[doi|DOI]]**: a permanent link that starts with `https://doi.org/`, which keeps working even if the website moves.",
        "An **aggregator** collects data from many producers into one place. **Our World in Data** turns data from many producers into charts and lists the sources of each one. It asks you to credit both itself and the original producer."
      ]},
      "Portals are redesigned and renamed often. If an old link stops working, search for the organization’s name plus “data”, find the same table, and note the new link and the date."
    ]},
    {h:"Searching like a detective", body:[
      "General web search is poor at finding datasets, because the numbers are inside files, not on web pages. Combine these moves:",
      {ol:[
        "**Pin down what you need:** the measure, the place, the period, and the level of detail (country, region, person).",
        "**Ask who would have had to count it**, and go to that producer’s site or portal first.",
        "**Use the official name of the measure.** “Under-five mortality rate” finds far more than “how many babies die”. Add words such as “dataset”, “CSV” or “table”.",
        "**Try a dataset search tool.** Google Dataset Search lists pages whose publishers describe their datasets in a standard way. DataCite Commons searches datasets that have DOIs.",
        "**Follow the trail upstream.** When you find a copy, look for “Source:” and go to the original home."
      ]},
      {warn:"A search tool only lists the descriptions that publishers give it. Google’s own team has written that these descriptions can be incomplete, wrong or missing. Being listed says nothing about quality or license."},
      {ex:"Amara, a public health student, wants under-five mortality for Ghana since 2000.\n\n• Ghana Statistical Service: national surveys and census reports, with the most local detail.\n• WHO Global Health Observatory and World Bank Open Data: both show estimates from the UN Inter-agency Group for Child Mortality Estimation (UN IGME). These can be compared across countries.\n\nShe notes that the survey figures and the modeled estimates may not match exactly. She will read both methods notes (Lesson 3).", label:"Worked example: one question, three sources"},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "In your notes app, rewrite each vague search so that it is likely to find a dataset. Use the official name of the measure, a place, a period and a word such as “dataset” or “CSV”. A model answer is at the start of the next part.",
      {ol:[
        "how many people have no job in Kenya",
        "is the air dirty in Mexico City",
        "how long people live in Japan"
      ]}
    ]},
    {h:"Going upstream: compare the copy with the original", body:[
      "**Answer to Your turn 2** (your wording can differ): (1) “unemployment rate” Kenya 2015–2025 dataset CSV. (2) air quality PM2.5 Mexico City hourly data. (3) “life expectancy at birth” Japan time series dataset. Each one names the measure, the place and the kind of file.",
      "When you find a copy, open its source and compare the two. Copies often lose things on the way:",
      {table:[
        ["Check","Why it matters"],
        ["Title and definition","The copy may rename the measure or drop its definition"],
        ["Version or date","The copy may be older than the current original"],
        ["Footnotes and gaps","Notes about breaks, estimates or missing years often disappear"],
        ["License","The copy’s label may be wrong; the original’s terms apply"]
      ]},
      {ex:"COPY (a blog post)\nTitle: Literacy rate, Country X\nYears: 2010–2020\nSource: “World Bank”\nLicense: not stated\n\nORIGINAL (World Bank Open Data)\nTitle: Literacy rate, adult total\n  (% of people ages 15 and above)\nYears: 2010–2024\nNote: some years are UNESCO estimates\nLicense: CC BY 4.0", label:"Your turn 3 · copy and original (invented example)", mono:true},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Look at the copy and the original above. In your notes app, list **three** things the copy lost or got wrong. The answer is at the start of the next part, after a Try question."
    ]},
    {h:"Kaggle and other community uploads", body:[
      "**Answer to Your turn 3.** Any three of these: the full definition (adults, ages 15 and above); the later years (2021–2024); the note that some years are estimates; and the license (CC BY 4.0, which asks for credit).",
      "**Kaggle** is a popular site for data science practice, where anyone can upload a dataset. Many uploads are careful and useful for learning. But an upload is only as good as its uploader’s work:",
      {list:[
        "The uploader chooses the license shown, and may not have the right to license data copied from somewhere else.",
        "Files may be copied from websites, merged, trimmed or “cleaned” without saying how.",
        "Definitions, notes and version information from the original are often missing."
      ]},
      "This isn’t only a Kaggle problem. A 2023 study checked text datasets used to train AI, as listed on popular sites that host datasets (GitHub, Hugging Face and Papers with Code; Kaggle wasn’t included). On those sites, it found that licenses were missing for over 70% of the datasets. And over 50% of the licenses that were shown had errors.",
      {tip:"Treat a community upload like a quotation in a blog post: useful as a lead. Find the original before you rely on it, cite it or publish with it."},
      {h:"Common misconceptions"},
      {list:[
        "**“The first search result is the source.”** It is often a copy. Go upstream.",
        "**“A search tool checks the data.”** It lists descriptions. You judge the data yourself.",
        "**“If a dataset isn’t in a search tool, it doesn’t exist.”** Many producers don’t describe their data for search tools. Check the producer’s own site."
      ]}
    ]}
   ],
   try:[
    {id:"t3u10-l1-x2", after:2, type:"match", q:"Match each need to the best first place to look.", pairs:[
      ["The official unemployment rate for Brazil, by state","Brazil’s national statistics office (IBGE)","National offices run the labor force surveys and publish the most detailed official figures."],
      ["Comparable child vaccination coverage for every WHO Member State","The WHO Global Health Observatory","WHO collects health figures and makes them comparable across countries."],
      ["The data behind a published psychology experiment","The research repository linked from the paper","Researchers put study data in repositories such as Zenodo or Dataverse, usually with a DOI."],
      ["Bus stop locations in your own city","The city’s open data portal","Local data come from local government, often through a city portal."],
      ["A ready-made long-run chart, with its sources listed","Our World in Data","It builds charts from many producers and names each source."]
    ]},
    {id:"t3u10-l1-x4", after:3, type:"mcq", q:"Which statement about Google Dataset Search is accurate?", options:[
      {t:"It lists publishers’ descriptions and links to the data.", ok:true, why:"Right. It doesn’t check quality or licenses. It relies on descriptions that publishers add to their pages, which can be incomplete or wrong, so you still judge each dataset yourself."},
      {t:"It stores checked copies of every public dataset.", why:"It is a list of descriptions, not an archive, and it doesn’t check datasets."},
      {t:"Only datasets with an open license are allowed to appear in it.", why:"Any publisher can describe a dataset for it, whatever the license."},
      {t:"A dataset that doesn’t appear in it doesn’t exist.", why:"A common reason a dataset is missing is that its page has no description in the standard form. Always check the producer’s own site too."}
    ]},
    {id:"t3u10-l1-x5", after:3, type:"order", q:"Put Tomás’s search for rainfall data for his region in a sensible order.", items:[
      {t:"Decide exactly what he needs: monthly rainfall, his region, 1991 to the latest year", why:"A precise question tells you which producer and which table to look for."},
      {t:"Ask who measures rainfall officially: the national weather service", why:"Thinking about the producer points you to the original home."},
      {t:"Search that service’s site, then a dataset search tool for other copies", why:"Start at the source; use search tools to find other copies or older series."},
      {t:"Read the description and license: station list, units, gaps, terms", why:"Before downloading, check what the numbers mean and whether he may reuse them."},
      {t:"Download from the original, noting the version or the date he downloaded it", why:"Recording when and where he got it lets him cite it and lets others repeat his work."}
    ]},
    {id:"t3u10-l1-x6", after:5, type:"mcq", q:"Kenji finds a Kaggle dataset of national happiness scores. The person who uploaded it labeled it CC0 (no conditions). He wants to use it in a published report. What should he do?", options:[
      {t:"Find and check the original source, and cite that.", ok:true, why:"Right. The uploader may not have had the right to give someone else’s data away with no conditions. The original also has the definitions and version details he’ll need."},
      {t:"Use it freely: CC0 means no conditions.", why:"A label only works if the person who applied it holds the rights. A copied dataset’s real terms are set by its original publisher."},
      {t:"Cite Kaggle as the publisher of the data.", why:"Kaggle hosts the file; it didn’t produce the scores. Cite the producer of the data you actually rely on."},
      {t:"Avoid it completely: data on Kaggle are never accurate.", why:"Many Kaggle datasets are fine and useful for practice. The issue is checking the source and the license, not banning a site."}
    ]}
   ],
   apply:{intro:"Trace a real chart back to its producer. **Works on a phone.** Websites change their layout from time to time; if a step doesn’t match, look for the words in quotes.", tasks:[
     {t:"Follow a chart upstream (works on a phone, about 20 minutes)", how:["Open Our World in Data (ourworldindata.org) and open any chart, for example on life expectancy or electricity.","Find the part of the page about sources. It may be a tab or section called “Sources”, “Sources & processing” or “Data”.","Write down the original producer it names, and follow the link to that producer’s site if there is one.","Write the license that each site shows. Our World in Data uses CC BY for its own work; the producer’s data keep the producer’s terms."], write:"Chart… Original producer… License on Our World in Data… License on the producer’s site…"},
     {t:"Optional: find your national statistics office (works on a phone, about 20 minutes)", how:["Search for “UNSD national statistical offices websites” to find the UN Statistics Division’s list. Open your country, or a country you are curious about.","On that office’s site, look for “Data”, “Statistics” or “Tables”, and find one dataset on a topic you care about.","Note the publisher, the title, the date it was last updated, the formats and the license or terms. If the site isn’t in a language you read, your browser’s translate option can help."], write:"Office… Dataset title… Last updated… Formats… License or terms…"}
   ], proof:"The original producer and the two licenses behind one Our World in Data chart."},
   read:[
    {book:"wlsf", where:"Background reading: Part III, Chapter 7 “Go Upstream to Find the Source”", note:"Written about news claims, but the same habit of tracing a copy to its source applies to datasets."}
   ]
  },
  /* ===================== LESSON 3 · Judging a dataset: six questions ===================== */
  {id:"t3u10-l2", title:"Judging a dataset: six questions", minutes:90,
   hook:{q:"Two respected sources give different under-five mortality figures for the same country and the same year. What is the most likely explanation?", options:["One of them must be fake","They used different methods: for example, one survey versus a statistical model that combines many sources","Someone made a typing error","Rounding: one source uses whole numbers"], answer:1, reveal:"**Different methods**, most of the time. A national household survey, a birth and death register and a model that combines many sources can all give honest, different numbers for the same thing. Neither is automatically “right”. This lesson gives you six questions that show how a number was made, so you can choose a figure and explain your choice."},
   goals:[
     "Ask six questions of any dataset: who made it and why, how, what its words mean, what it covers, how it has changed, and on what terms",
     "Say what a census, a sample survey, administrative records and a modeled estimate each capture and miss",
     "Show with numbers how a definition changes a result"
   ],
   learn:[
    {h:"Data are made, not found", body:[
      {lead:"Every number in a dataset is the end of a chain of human decisions. People decide what to count, how to count it, who to ask, and what to call the result."},
      "That doesn’t make data untrustworthy. It means trust has to be **earned by documentation**. A good dataset tells you how it was made, the way a good recipe tells you the oven temperature. A dataset with no story is like a dish with no recipe: it might be fine, but you can’t know.",
      "Unit 1, Reading numbers critically, gave you pieces of this: rates, per-person figures and nominal money. Lessons 1 and 2 of this unit added [[provenance]], the record of where something came from. This lesson puts them together into one habit you can use on any dataset, from a city’s tree list to a global health database.",
      "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**."
    ]},
    {h:"Six questions for any dataset", body:[
      {table:[
        ["Question","Where to look"],
        ["1. Who made it, and why?","Publisher, funder, purpose; does the producer gain from the result?"],
        ["2. How was it collected?","Methods note: census, survey, records, sensors, copied from websites, or a model"],
        ["3. What do the words mean?","Definitions, units, categories, the [[data-dictionary|data dictionary]] or codebook"],
        ["4. Who and what is covered?","People, places, period; who is left out; how missing values are shown"],
        ["5. Is it current, and has it changed?","Update schedule, revision notes, version number"],
        ["6. May I use it, and how do I credit it?","License or terms, and the suggested citation (Lessons 5 and 6)"]
      ]},
      "A **codebook** is a data dictionary for a large survey: it explains every column and every code. You rarely need perfect answers to all six questions. You need **enough** answers to know whether the dataset fits your question, and to describe its limits clearly.",
      {ex:"Kenji, writing about sugary drinks, finds two invented datasets.\n\nA: a national nutrition survey by the health ministry’s statistics unit, with a methods report, a codebook and a sample of 6,000 people.\nB: a summary table from a drinks industry group, with no methods note.\n\nB isn’t automatically wrong, and A isn’t automatically right. But A answers the six questions and B answers almost none. So A is the one he can check, explain and cite. If he mentions B, he says who published it and that its methods aren’t stated.", label:"Worked example: who made it, and why?"},
      "Purpose matters because it shapes choices. An organization that gains from a result has reasons to define, sample or present things in a certain way. That is a reason to look harder at the methods, not to throw the data away unread.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Read this invented description. In your notes app, answer the six questions in a few words each. Write “not stated” where the description gives no answer: that is a finding too. A model answer is at the start of the next part.",
      {ex:"City cycling counts, 2025\nPublished by: Riverton City transport team, to plan bike lanes\nMethod: automatic counters at 12 places on main roads\nUnits: bikes passing per day\nLicense: CC BY 4.0", label:"Your turn 1: a dataset description", mono:true}
    ]},
    {h:"How data are collected, and what each method misses", body:[
      "**Answer to Your turn 1.** (1) The city transport team, to plan bike lanes. (2) Automatic counters. (3) Bikes passing per day. (4) 12 places on main roads only; side streets are left out; missing days: not stated. (5) Update schedule and version: not stated. (6) CC BY 4.0, so you may reuse it with credit; a suggested citation: not stated.",
      {table:[
        ["Method","What it captures","What it can miss"],
        ["Census","Everyone in a place, on one date","Groups that are hard to count; usually only every 5 or 10 years"],
        ["Sample survey","A part of the population that stands for the whole","Chance error from who was picked; people who don’t answer"]
      ]},
      "A sample survey has **sampling error**: the result could be a little different with a different random sample. Good producers publish how big that error could be, often as a margin of error.",
      "Three more ways of collecting data:",
      {table:[
        ["Method","What it captures","What it can miss"],
        ["Administrative records","Records made while running a service: tax, schools, hospitals, police","Anyone who doesn’t use or reach that service"],
        ["Sensors","Continuous measurements (air, traffic, weather)","Broken or badly placed sensors; places with none"],
        ["Modeled estimates","Figures for every year, from a model that combines sources","Depends on the model’s assumptions; changed as new data arrive"]
      ]},
      "**Administrative records** need special care. Recorded crime, for example, counts crimes that were reported to the police and written down. It doesn’t count all crimes. If a new online form makes reporting easier, recorded crime can rise even when crime doesn’t."
    ]},
    {h:"A survey and a model", body:[
      {ex:"Amara’s under-five mortality figures for Ghana (from Lesson 2):\n\n• A national household survey asks women about the births and deaths of their children. It gives rich detail, but it has sampling error and describes the years before the survey.\n• UN IGME estimates, shown by WHO and the World Bank, combine surveys, censuses and registers in a model. This gives a smooth series for every year that can be compared across countries.\n\nThe two can differ for the same year without either being wrong. Amara uses UN IGME for comparing countries and the survey for regional detail, and she says so in her methods.", label:"Worked example: a survey and a model"},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Recorded thefts in a district rose from 250 to 300 in the year an online reporting form started. Work out the rise. Open the Formula Lab practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `250` and tap **Enter**. In A2 type `300`. In A3 type `=(A2-A1)/A1`. Expected: **0.2**. With A3 selected, set **Show as** to **Percent** (on a phone, **Show as** is below the keys, so scroll down to find it). Expected: **20%**. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 2: work out a percentage rise (practice sheet)"},
      "A 20% rise in **recorded** thefts. Part or all of it may be people reporting more often, because reporting became easier. A crime survey, which asks people directly, could help check."
    ]},
    {h:"Definitions decide the number", body:[
      "Two honest datasets can disagree only because they define the same word differently. Always find the definition.",
      {list:[
        "**Unemployment.** Under the international definition of the ILO (the International Labour Organization), unemployed people are without work, available to start, and actively looking. Someone who has given up looking isn’t counted as unemployed. They are outside the labor force.",
        "**A city.** A city’s population can mean the area inside its legal border (the **municipality**), the built-up area, or the wider **metropolitan area** that people commute from.",
        "**A household.** Some surveys count people who share a home; others count people who share meals or money.",
        "**Money.** Is it in the prices of the time, or adjusted for inflation ([[nominal-vs-real|nominal or real]], Unit 1)? In local money or dollars? Per person ([[per-capita]]) or in total?"
      ]},
      {ex:"Lucía compares two sources for the population of an invented city, Porto Lindo.\n\nSource A: 0.9 million (“municipality”)\nSource B: 3.2 million (“metropolitan area”)\n\nBoth can be right. The metropolitan area includes 11 towns around the city. Before comparing Porto Lindo with other cities, she must use the same kind of area for all of them.", label:"Worked example: one city, two populations"},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Porto Lindo’s buses carry 45,000 riders a day. Riders per 1,000 people depends on which population you use. In the practice sheet, tap A5 and type `=45000/900000*1000`. Expected: **50**. In A6 type `=45000/3200000*1000`. Expected: **14.0625**, about 14.",
      {lab:"practice", t:"Your turn 3: one rate, two definitions (practice sheet)"},
      "Same riders, same city. One definition gives 50 riders per 1,000 people, the other about 14. A report that compares cities must say which area it used.",
      {key:"When two numbers disagree, compare their definitions, methods and dates before you decide one is wrong."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Official means exact.”** Official statistics are carefully made, and they still have error, definitions and revisions. Good producers publish all three.",
        "**“More data is always better.”** A huge dataset copied from websites, with unknown coverage, can mislead more than a small, well-documented survey.",
        "**“If the numbers disagree, one source is lying.”** Usually they differ in definition, method or date.",
        "**“A source with an interest in the result is always wrong.”** It is a reason to read the methods carefully, not proof of an error."
      ]},
      {tip:"Look for links called “Methodology”, “Metadata”, “About this data”, “Technical notes”, “Codebook” or “Quality report”. Statistics offices often publish a quality report for each main series."}
    ]}
   ],
   try:[
    {id:"t3u10-l2-x5", after:1, type:"match", q:"Match each question to where you’d usually find the answer.", pairs:[
      ["What does the column `hh_size` mean?","The data dictionary or codebook","The codebook explains every column and code."],
      ["How were people chosen to take part?","The methods or technical notes","Methods notes describe sampling, fieldwork and how many people answered."],
      ["Has last year’s figure changed since I saved it?","The revision notes or version history","Producers record what they changed and when."],
      ["May I reuse this in a paid report?","The license or terms of use","Only the license says what reuse is allowed."],
      ["Which regions and years are included?","The coverage section of the description","The description states the people, places and period covered."]
    ]},
    {id:"t3u10-l2-x1", after:3, type:"sort", q:"How was each invented dataset most likely collected?", buckets:["Census","Sample survey","Administrative records","Modeled estimate"], items:[
      {t:"A count of everyone living in the country on one night", b:0, why:"Counting everyone in a place on one date is what a census does."},
      {t:"5,000 randomly chosen households asked about their spending", b:1, why:"A part of the population chosen to stand for the whole is a sample survey."},
      {t:"Hospital admissions recorded by staff as patients arrive", b:2, why:"These records are made while providing a service."},
      {t:"Vaccine coverage for every year, worked out by a statistical model that combines surveys and clinic reports", b:3, why:"Combining sources in a model to fill gaps gives a modeled estimate."},
      {t:"Student numbers taken from school enrollment lists", b:2, why:"Lists kept to run schools are administrative records."},
      {t:"An opinion poll of 1,200 adults about trust in the courts", b:1, why:"A poll is a sample survey, with sampling error and people who don’t answer."}
    ]},
    {id:"t3u10-l2-x4", after:3, type:"mcq", q:"Recorded thefts in a district rose 20% in the year a simple online reporting form started. What is the most careful conclusion?", options:[
      {t:"The rise may be in reporting, not in thefts.", ok:true, why:"Right. Reporting became easier, so the rise could be partly or wholly in reporting. Recorded crime is administrative data: it counts what reaches police records. A crime survey could help check."},
      {t:"Thefts definitely rose by 20%.", why:"That treats recorded crime as a count of all crime, which it isn’t."},
      {t:"The online form caused more thefts.", why:"Nothing suggests the form changed what thieves do. It changed how easily victims could report."},
      {t:"The recorded data are now useless and should be ignored.", why:"They are still useful, with the limit stated. Knowing how they were made is the point."}
    ]},
    {id:"t3u10-l2-x2", after:4, type:"mcq", q:"Dmitri lost his job a year ago. He is available for work but stopped looking, because he believes there are no jobs in his town. Under the ILO definition, how is he counted?", options:[
      {t:"Not as unemployed: he isn’t actively looking, so he’s outside the labor force.", ok:true, why:"Right. The ILO definition needs all three: without work, available and actively looking. People like Dmitri are often called discouraged job-seekers. Many offices publish extra measures that include them."},
      {t:"As unemployed, because he has no job.", why:"Having no job isn’t enough under the ILO definition. The person must also be actively looking."},
      {t:"As employed, because he was employed last year.", why:"Labor statistics describe a recent week or period, not last year."},
      {t:"He isn’t counted in any statistics at all.", why:"He is still in the survey; he is counted as outside the labor force rather than unemployed."}
    ]},
    {id:"t3u10-l2-x6", after:4, type:"mcq", q:"Hana reads that a city has 1.4 million people in one source and 4.1 million in another, both for the same year. What should she check first?", options:[
      {t:"Whether both figures cover the same area.", ok:true, why:"Right. One may be the municipality and the other the metropolitan area. Different area definitions are the most common reason city populations differ, and the gap is far too big for rounding."},
      {t:"Which source is newer, and use that one.", why:"Both are for the same year, and no city triples in size in a year. The definitions differ."},
      {t:"Average the two figures.", why:"Averaging two different definitions gives a number that describes nothing."},
      {t:"Whichever has more decimal places, since it’s more precise.", why:"Decimal places show how a number is displayed, not whether it measures what you need."}
    ]},
    {id:"t3u10-l2-x7", after:5, type:"explain", q:"Two respected sources give different unemployment rates for the same country and year. Explain how both could be honest, and what you would check before using either.", model:"Honest sources can disagree because they define, collect or date things differently. Under the ILO definition, unemployed people are without work, available and actively looking; someone who has given up looking isn’t counted. A source using another definition gives a different number. One figure might come from a sample survey, with sampling error, and another from administrative records, which miss people who don’t use that service. One might be early and later revised. So I’d compare their definitions, methods and dates before deciding which fits my question.", points:["Says the definition of unemployment can differ between sources", "Says collection methods differ (survey or records) and each misses something", "Mentions timing: early figures and revisions", "Says to check definitions, methods and dates before choosing"]}
   ],
   apply:{intro:"Use a real official dataset on a topic you care about, such as the one from Lesson 1’s Apply task. **Works on a phone**; reading long methods pages is easier on a computer.", tasks:[
     {t:"Write a dataset report card (works on a phone, about 25 minutes)", how:["Open the dataset’s page and any linked “Methodology”, “Metadata” or “About this data” pages.","Answer the six questions from this lesson in one or two lines each.","Where you can’t find an answer, write “not stated”."], write:"1 Who and why… 2 How collected… 3 Definitions… 4 Coverage and gaps… 5 Updates and version… 6 License and citation…"},
     {t:"Optional: compare two sources for one number (works on a phone, about 20 minutes)", how:["Pick one figure, such as a country’s population or life expectancy for one year.","Find it at the national statistics office and in an international database such as World Bank Open Data.","If they differ, read both definitions and methods notes, and write the most likely reason."], write:"Figure A (source, definition)… Figure B (source, definition)… Likely reason they differ…"}
   ], proof:"A six-question report card for one real dataset, with “not stated” where the producer gives no answer."},
   read:[
    {book:"ostat", where:"Chapter 1, Section 1.2 “Data, Sampling, and Variation in Data and Sampling”", note:"Especially its parts on sampling and on missing data and categories."}
   ]
  },
  /* ===================== LESSON 4 · Codes, revisions and real money ===================== */
  {id:"t3u10-l7", title:"Codes, revisions and real money: reading the fine print", minutes:95,
   hook:{q:"A survey’s codebook says `-99` means “refused to answer”. Five incomes in the file are 1200, 0, 850, −99 and 1400. What does a plain average of the five give?", options:["862.5","690","670.2","An error message"], answer:2, reveal:"**670.2.** The program can’t read the codebook, so it averages −99 like any other number: (1200 + 0 + 850 − 99 + 1400) ÷ 5 = 3351 ÷ 5 = 670.2. Without the code, the four real incomes average 862.5. This lesson shows how to read a dataset’s small print before you calculate: codes, versions and whether money is nominal or real."},
   goals:[
     "Read a codebook and find how missing values are recorded",
     "Show with numbers how a missing-value code changes an average, and fix it in a spreadsheet and in R",
     "Explain revisions, versions and breaks in a series, and record which version you used",
     "Turn a nominal change into a real change"
   ],
   learn:[
    {h:"The description and the codebook", body:[
      {lead:"A dataset comes with two kinds of notes: a description of the whole dataset, and an explanation of every column. Read both before you calculate."},
      "The description of a dataset is its **metadata**: data about the data. It gives the title, who made it, the dates, what it covers, the definitions and the license. The column-by-column notes are the **codebook** (or data dictionary, as in Unit 2). A codebook tells you what each column means and what each code stands for, including the codes for missing values.",
      {ex:"hh_id,region,income,hh_size\nH01,North,1200,4\nH02,North,0,2\nH03,South,850,3\nH04,South,-99,5\nH05,North,1400,1", label:"A small survey file (invented)", mono:true},
      {table:[
        ["Column","Codebook entry"],
        ["`hh_id`","Household ID"],
        ["`income`","Monthly income in local money. 0 = no income. −99 = refused to answer"],
        ["`hh_size`","People living in the household"]
      ]},
      "Without the codebook, you might think household H04 has a negative income, and that H02 refused to answer. With it, you know that H02 has no income (a real 0) and H04 refused (missing). Unit 2 showed why 0 and missing must never share a code.",
      "**Time for this lesson:** about 20 minutes of reading and about 75 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**."
    ]},
    {h:"What a missing code does to an average", body:[
      "Here are the three ways a program could treat the income column, step by step:",
      {ex:"Plain average, −99 included:\n(1200 + 0 + 850 − 99 + 1400) ÷ 5 = 3351 ÷ 5 = 670.2\n\nRefusal left out (the right way):\n(1200 + 0 + 850 + 1400) ÷ 4 = 3450 ÷ 4 = 862.5\n\nIf the file had coded the refusal as 0:\n(1200 + 0 + 850 + 0 + 1400) ÷ 5 = 3450 ÷ 5 = 690", label:"Worked example: one column, three averages", mono:true},
      "Both mistakes pull the average down, and neither gives an error message. This is why a dataset that records missing answers as 0 can’t be trusted for averages: you can’t tell “no income” from “didn’t answer”.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open the Formula Lab practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Type the five incomes into A1 to A5: `1200`, `0`, `850`, `-99`, `1400` (tap **Enter** after each one). Tap A7 and type `=AVERAGE(A1:A5)`. Expected: **670.2**. In A8 type `=COUNT(A1:A5)`. Expected: **5**.",
      "Now tap A4 and tap **Empty this cell**, because a refusal is unknown, not a number. Expected: A7 becomes **862.5** and A8 becomes **4**. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 1: see a missing code change an average (practice sheet)"}
    ]},
    {h:"The same fix in R", body:[
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Now do the same in R. Open the R scratchpad and delete what is in the box. Type these lines yourself and tap **▶ Run**. The second line replaces every −99 with `NA`, R’s code for missing (Unit 9 used the same pattern).",
      {lab:"dl-scratch", t:"Open the R scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"income <- c(1200, 0, 850, -99, 1400)\nmean(income)\nincome[income == -99] <- NA\nmean(income)\nmean(income, na.rm = TRUE)\nsum(is.na(income))", lang:"r", label:"Type this"},
      {code:"[1] 670.2\n[1] NA\n[1] 862.5\n[1] 1", lang:"txt", label:"Output"},
      "The first mean includes −99. After the change, a plain `mean()` gives `NA`, because one value is unknown. `na.rm = TRUE` leaves it out and gives 862.5. `sum(is.na(income))` counts the missing values: 1. Report that number whenever you leave values out."
    ]},
    {h:"Revisions, versions and breaks", body:[
      "Official figures change after they are published. That is normal, and good producers say so.",
      {list:[
        "**Early figures.** Many figures are first published as provisional, which means early and not final. They are **revised** (corrected) when more information arrives. Figures about the whole economy, such as GDP, are revised often.",
        "**Versions.** A dataset may have version numbers, or only a “last updated” date. Next month, the same link may give different numbers. So note the **version** or the **date you downloaded** the data.",
        "**Breaks in a series.** When a producer changes its method or definition, the numbers can jump. This jump comes from the method, not from the world. It is called a **[[break-in-series|break in the series]]**, and producers flag it in the notes."
      ]},
      {ex:"Invented yearly rate, %:  2018 5.1  2019 5.3  2020 5.2\n                         2021 6.4  2022 6.5\nNote: new survey method from 2021.\n\n2020 → 2021: +1.2 points, but this crosses the break.\n2021 → 2022: +0.1 points, same method: a fair comparison.", label:"Worked example: a jump that isn’t real", mono:true},
      "Don’t draw one trend line straight across a break, and don’t report the jump as a real change. Compare only years measured the same way, or use a series the producer has recalculated with the new method for every year.",
      {tip:"Write the version or download date next to every number you save, for example “downloaded 2026-03-03”. Lesson 6 puts it into your citation."}
    ]},
    {h:"Nominal or real money", body:[
      "Unit 1 showed that money changes value. A **nominal** amount is money as it was at the time. A **real** amount is adjusted for inflation, so different years can be compared. A dataset must say which one it uses.",
      "The quick method from Unit 1: divide the money multiplier by the price multiplier, then subtract 1.",
      {ex:"Average income rose 12% (multiplier 1.12).\nPrices rose 15% (multiplier 1.15).\n\nReal change: 1.12 ÷ 1.15 − 1 = 0.9739 − 1 = −0.026\n\nIn real terms, income fell about 2.6%.", label:"Worked example: a nominal rise that is a real fall", mono:true},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In the practice sheet, type `1.12` in C1 and `1.15` in C2. In C3 type `=C1/C2-1`. Expected: about **−0.026** (the sheet shows more decimals). With C3 selected, set **Show as** to **Percent** (on a phone, **Show as** is below the keys, so scroll down to find it). Expected: **−2.61%**.",
      {lab:"practice", t:"Your turn 3: turn a nominal rise into a real change (practice sheet)"},
      "So a report that says “income rose 12%” and another that says “income fell about 2.6%” can both be correct about the same survey. One is nominal, the other real. Check which one each report uses.",
      "Sometimes you know the money change and the real change, and you want the price rise. Then go backward: **price multiplier = money multiplier ÷ real multiplier**. Don’t just add the two percentages.",
      {ex:"Income rose 10% (multiplier 1.10).\nIn real terms it fell 2% (multiplier 0.98).\n\nPrice multiplier: 1.10 ÷ 0.98 = 1.1224\nPrice rise: 1.1224 − 1 = 0.1224\n\nPrices rose about 12.2% (not 10 + 2 = 12).", label:"Worked example: going backward to the price rise", mono:true}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Negative numbers are obvious mistakes.”** Not to a program. It averages −99 like any number, with no warning.",
        "**“The latest figure always replaces the old one.”** Often it does, but when you compare with a figure you saved earlier, compare like with like: the same version.",
        "**“A jump in a series is news.”** First check the notes for a break in the series.",
        "**“A rise in money is a rise in what people can buy.”** Only in real terms. Check for the words “nominal”, “current prices”, “real” or “constant prices”."
      ]},
      {key:"Before you calculate, read the codebook for missing codes, the notes for breaks, and the description for version and real or nominal money."}
    ]}
   ],
   try:[
    {id:"t3u10-l2-x3", after:4, type:"spot", q:"Tap each part of this invented dataset description that should make you cautious.", ask:"is a warning sign", parts:[
      {t:"Source: compiled from various websites.", flag:true, why:"Unclear provenance: you can’t check, update or cite the original sources."},
      " ",
      {t:"Collected in a national household survey, 2024 (8,400 households).", flag:false, why:"A clear method, date and sample size is exactly what you want."},
      " ",
      {t:"Income is in local money, current prices.", flag:false, why:"This is a useful definition. You may need to adjust for inflation, but it tells you so."},
      " ",
      {t:"Missing answers are recorded as 0.", flag:true, why:"You can’t tell “no income” from “didn’t answer”, so averages and counts will be wrong."},
      " ",
      {t:"Last updated: unknown.", flag:true, why:"Without a date or version you can’t tell whether figures have been revised or which version you have."},
      " ",
      {t:"Regions follow the 2019 borders.", flag:false, why:"Stating the borders is good practice; it helps you compare like with like."}
    ]},
    {id:"t3u10-l7-x1", after:1, type:"number", q:"A market stall’s prices on three days were 200, 300 and “closed”. Someone typed the closed day as 0. What does the average of the three cells give?", answer:166.67, tol:0.05, why:"The 0 is averaged like a real price: (200 + 300 + 0) ÷ 3 = 500 ÷ 3 = **166.67**. A closed stall has no price that day, so the right average leaves it out: (200 + 300) ÷ 2 = 250.", wrongs:[
      {v:250, tol:0.01, why:"250 is the right average of the two real prices. But the question asks what the sheet gives when the closed day is typed as 0, which includes it."},
      {v:500, tol:0.01, why:"500 is the total. An average divides the total by how many numbers there are: 3."}
    ], hint2:"Add the three numbers, including the 0, then divide by 3."},
    {id:"t3u10-l7-x2", after:3, type:"mcq", q:"A yearly rate is 7.0, 7.2 and 7.1 for 2019 to 2021, then 8.5 in 2022. The notes say the definition changed in 2022. What is the most careful statement?", options:[
      {t:"The jump to 8.5 may come from the new definition, so it can’t be read as a real rise.", ok:true, why:"Right. This is a break in the series. Compare only years with the same definition, or use a series the producer has recalculated for every year."},
      {t:"The rate rose sharply in 2022.", why:"Part or all of the jump may come from the new definition. The notes warn about exactly this."},
      {t:"The 2022 figure is an error and should be deleted.", why:"It isn’t an error: it is measured a different way. Keep it, and say where the break is."},
      {t:"Average all four years to smooth out the jump.", why:"Averaging mixes two definitions, so the result describes neither."}
    ]},
    {id:"t3u10-l7-x3", after:4, type:"number", q:"A report says average income rose 12% in nominal terms but fell 3% in real terms over the same years. By about how much did prices rise? Give a percentage to one decimal place.", answer:15.5, tol:0.1, unit:"%", why:"Real multiplier = money multiplier ÷ price multiplier, so price multiplier = 1.12 ÷ 0.97 = 1.1546. That is a price rise of about **15.5%**.", wrongs:[
      {v:15, tol:0.05, why:"15 adds the two percentages (12 + 3). Multipliers divide: 1.12 ÷ 0.97 = 1.1546, about 15.5%."},
      {v:9, tol:0.05, why:"9 subtracts 3 from 12. If real income fell, prices must have risen by more than income, not less."},
      {v:8.6, tol:0.1, why:"That is 1.12 × 0.97 = 1.0864. Divide instead: the price multiplier is 1.12 ÷ 0.97."}
    ], hint2:"Price multiplier = 1.12 ÷ 0.97. Then subtract 1 and turn it into a percentage."}
   ],
   apply:{intro:"Read the small print of a real dataset. **Works on a phone**; long notes are easier to read on a computer.", tasks:[
     {t:"Find the codes and the version (works on a phone, about 20 minutes)", how:["Use the dataset from Lesson 3’s report card, or any official table.","Find how missing values are shown (blank, NA, a dot, a number code such as −99 or −9, or a word). It may be in the codebook, the notes or the footnotes of the table.","Find the version or “last updated” date, and any note about revisions or a break in the series.","If the data are money, find whether they are nominal (current prices) or real (constant prices)."], write:"Missing values are shown as… Version or date… Revisions or breaks… Nominal or real…"}
   ], proof:"For one real dataset: its missing-value code, its version or date, any break in the series, and whether its money figures are nominal or real."},
   read:[
    {book:"ostat", where:"Chapter 1, Section 1.2 “Data, Sampling, and Variation in Data and Sampling”", note:"Its parts on missing data and on how data are collected."}
   ]
  },
  /* ===================== LESSON 5 · Data licenses ===================== */
  {id:"t3u10-l3", title:"Data licenses: what you may do", minutes:90,
   hook:{q:"Fatima uses a dataset licensed CC BY 4.0 to make a chart for her small business’s website. What does the license require?", options:["She must pay a license fee","She must ask the creator for permission first","She must credit the source, link to the license and say if she changed the data","Nothing: data are facts, so licenses don’t apply"], answer:2, reveal:"**Credit, a link to the license, and a note of any changes.** CC BY gives permission in advance, including for business use, on one condition: credit. And licenses do matter for data. In some places databases have their own legal protection, which CC BY 4.0 also covers. This lesson explains the main data licenses and what each one asks of you."},
   goals:[
     "Explain why datasets need licenses even though single facts usually aren’t protected",
     "Say what CC0, CC BY, CC BY-SA, the ODbL and the UK Open Government Licence ask of you",
     "Write an attribution line that meets a license",
     "Recognize non-commercial and no-derivatives terms, and know what to do when there is no license"
   ],
   learn:[
    {h:"Why data need licenses", body:[
      {lead:"Facts belong to no one. A carefully built database can still belong to someone. A license makes the rules clear."},
      "In many countries, a single fact (today’s temperature, a town’s population) can’t be owned through [[copyright]]. For example, in 1991 the US Supreme Court decided that the names and numbers in a phone book weren’t protected (the case is called *Feist v. Rural*). But if someone chooses and arranges facts in an original way, that choice and arrangement can be protected.",
      "The European Union and the UK have one more rule, the **[[database-right|database right]]**. In plain words: if someone spent a lot of money or work to collect, check or present a database, they can stop others copying large parts of it, even though the single facts inside are free. Other countries have their own rules. And some data, such as photos, maps or written descriptions, are creative works anyway.",
      "So a reuser often can’t tell what is allowed. A **[[data-licence|data license]]** removes the doubt: the publisher gives permission in advance, on stated conditions. Licenses such as CC BY 4.0 cover copyright **and** database rights, which is one reason they are popular for data. (Digital Foundations Unit 5 introduced Creative Commons; see {{creative-commons}}.)",
      {warn:"No license doesn’t mean no rules. If a dataset has no license or terms, don’t assume you may republish it. Look for the original publisher’s terms, and ask if you need to."},
      "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**."
    ]},
    {h:"Four kinds of open license", body:[
      "Open data licenses differ in what they ask in return. From fewest conditions to most:",
      {table:[
        ["License","What you must do","Notes"],
        ["[[cc0|CC0]]","Nothing","The creator gives up their rights as far as the law allows. Credit is still good practice"],
        ["[[cc-by|CC BY 4.0]]","Credit the source, link the license, say if you changed it","Business use allowed"],
        ["CC BY-SA 4.0 · [[odbl|ODbL]]","Credit, and share changed data under the same or a compatible license","[[share-alike|Share-alike]] keeps changed copies open"],
        ["[[open-government-licence|UK OGL v3.0]]","Include the provider’s credit line, and link the license where possible","Doesn’t cover personal data or logos"]
      ]},
      "All four allow any use, including business use, so data under them are open (Lesson 1). Many governments and international bodies use CC BY 4.0. Others have their own licenses; the Codex entry {{data-licences|Licenses for data}} lists some of them (in its Pro level).",
      {fig:'<svg viewBox="0 0 340 420"><rect class="d-sage" x="10" y="8" width="320" height="78" rx="12" stroke-width="1.5"/><text x="170" y="32" text-anchor="middle">No conditions</text><text class="s" x="170" y="54" text-anchor="middle">CC0</text><text class="s" x="170" y="72" text-anchor="middle">use freely; credit is still kind</text><rect class="d-lup" x="10" y="96" width="320" height="94" rx="12" stroke-width="1.5"/><text x="170" y="120" text-anchor="middle">Credit the source</text><text class="s" x="170" y="142" text-anchor="middle">CC BY 4.0 · UK OGL v3.0</text><text class="s" x="170" y="158" text-anchor="middle">and similar government licenses</text><text class="s" x="170" y="176" text-anchor="middle">any use, including business use</text><rect class="d-gold" x="10" y="200" width="320" height="78" rx="12" stroke-width="1.5"/><text x="170" y="224" text-anchor="middle">Credit + share alike</text><text class="s" x="170" y="246" text-anchor="middle">CC BY-SA 4.0 · ODbL</text><text class="s" x="170" y="264" text-anchor="middle">changed data stay under the same terms</text><rect class="d-rose" x="10" y="296" width="320" height="94" rx="12" stroke-width="1.5"/><text x="170" y="320" text-anchor="middle">Not open data</text><text class="s" x="170" y="342" text-anchor="middle">non-commercial (NC) or no-derivatives (ND)</text><text class="s" x="170" y="358" text-anchor="middle">custom terms that forbid sharing</text><text class="s" x="170" y="374" text-anchor="middle">no license at all: ask first</text><text class="s" x="170" y="412" text-anchor="middle">Top three bands: licenses that allow any use.</text></svg>', alt:"Four stacked bands. No conditions: CC0; use freely, though credit is still kind. Credit the source: CC BY 4.0, UK OGL v3.0 and similar government licenses; any use including business use. Credit plus share alike: CC BY-SA 4.0 and ODbL; changed data stay under the same terms. Not open data: non-commercial or no-derivatives conditions, custom terms that forbid sharing, or no license at all, in which case ask first. A note says the licenses in the top three bands allow any use.", cap:"Each step down asks more of you. The bottom band isn’t always unusable, but you need to read the terms or ask."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Kofi makes a chart for a newsletter that people pay for. He uses three invented datasets: (a) rainfall under CC0, (b) bus stops under CC BY 4.0, (c) footpaths under the ODbL. In your notes app, write what he must do for each one. He only publishes the chart, not changed data. The answer is at the start of the next part."
    ]},
    {h:"Writing the credit line", body:[
      "**Answer to Your turn 1.** (a) Nothing is required, though a credit is kind. (b) Credit the source, link CC BY 4.0, and say if he changed the data. (c) Credit the source and say the data are under the ODbL. A chart is not changed data, so it doesn’t have to be under the ODbL itself (the next part explains why). A paid newsletter is fine under all three.",
      "A credit line (also called an attribution) under a chart or in a report usually has four parts. Digital Foundations Unit 5 called them TASL (see {{attribution-tasl}}):",
      {table:[
        ["Part","Example"],
        ["**T**itle","Tree inventory 2025"],
        ["**A**uthor or publisher","City of Riverton"],
        ["**S**ource (a link)","riverton.example/data/trees"],
        ["**L**icense, with a link","CC BY 4.0"]
      ]},
      {ex:"Data: “Tree inventory 2025” by City of Riverton (riverton.example/data/trees), CC BY 4.0. Filtered to the North district.", label:"Worked example: a credit line for CC BY data", mono:true},
      "The last sentence says what was changed, which CC BY asks for. The UK Open Government Licence works the same way, but it asks for the provider’s own credit line. If there isn’t one, use: “Contains public sector information licensed under the Open Government Licence v3.0.”",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Write a credit line for a chart you made from this invented dataset: “Library visits 2020–2025”, published by Lakeside Council at lakeside.example/data/visits, under CC BY 4.0. You kept only the years 2023 to 2025. A model answer is at the start of the next part."
    ]},
    {h:"Share-alike: the ODbL in practice", body:[
      "**Answer to Your turn 2** (your order can differ): Data: “Library visits 2020–2025” by Lakeside Council (lakeside.example/data/visits), CC BY 4.0. Only 2023–2025 shown. Check that yours has the title, the publisher, the link, the license and the change.",
      "The **ODbL** (Open Database License) is used by OpenStreetMap, the free world map made by volunteers. It is a share-alike license for databases, and it separates two things:",
      {list:[
        "An **adapted database**: a changed or improved copy of the data itself. If you share it publicly, you must offer it under the ODbL (or a compatible license).",
        "A **produced work**: something made from the data, such as a printed map or a chart. It doesn’t have to be under the ODbL. But it must carry a notice that it uses that database under the ODbL."
      ]},
      {ex:"Oluwaseun builds a free walking app paid for by ads. He uses:\n• OpenStreetMap map data (ODbL)\n• his city’s bus stops (CC BY 4.0)\n\nWhat he must do:\n1. Credit OpenStreetMap and say the data are under the ODbL, on the map screen or on an “About” page.\n2. Credit the city and link to CC BY 4.0.\n3. If he publishes an improved copy of the map data itself, share it under the ODbL.\n\nAds are fine: neither license forbids business use.", label:"Worked example: two licenses in one app"}
    ]},
    {h:"Not open, but maybe usable", body:[
      "Some valuable data aren’t open, for good reasons. Survey **[[microdata]]** (one row per person) are often available only after you register. You agree to a user license that forbids trying to identify anyone and passing the data on. Health records may need an approved project and a secure computer room. That is data protection working as intended (Lesson 8).",
      "Other limits are choices:",
      {list:[
        "**Non-commercial (NC)**: no use that is mainly for money. “Commercial” can be hard to judge. A paid consultant’s report is usually commercial; a paid app is commercial.",
        "**No derivatives (ND)**: no changed versions. For data, even a filtered table or a chart can count as a change.",
        "**Custom terms of use**: read them; they may forbid sharing or business use."
      ]},
      "Data under NC or ND terms aren’t open. You may still use them inside the terms, or ask the owner for permission.",
      {key:"Read the license on the dataset itself, every time. One portal can hold datasets under several different licenses."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Kofi also builds a paid app. For each source, write **allowed** (and what he must do) or **ask first**. The answer is at the start of the next part, after the Try questions.",
      {ol:[
        "Trail data under CC BY-SA 4.0, which he improves and publishes again",
        "Photos of trail signs under CC BY-NC 4.0",
        "A CSV file from a blog, with no license and no terms"
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3.** (1) Allowed: credit the source, and publish his improved data under CC BY-SA too. (2) Ask first: a paid app is commercial, and NC forbids that. (3) Ask first: with no license there is no permission. He should trace the original source, which may have a clear license.",
      {list:[
        "**“CC0 means I don’t need to mention the source.”** Legally you needn’t credit. In study or research you still cite the data you used (Lesson 6).",
        "**“A non-commercial license is safer for everyone.”** It blocks a lot of reuse, and the line between commercial and not is often unclear.",
        "**“Data on a government site are always free to reuse.”** Many are, but read the license on each dataset.",
        "**“If I change the data enough, the license no longer applies.”** Changed data keep the original license’s conditions."
      ]}
    ]}
   ],
   try:[
    {id:"t3u10-l3-x1", after:1, type:"match", q:"Match each license to what it asks of someone reusing the data.", pairs:[
      ["CC0","Nothing is legally required","CC0 gives up rights as far as the law allows. Researchers still cite the data as good practice."],
      ["CC BY 4.0","Credit the creator, link the license and say what you changed","Credit is CC BY’s only condition; business use is allowed."],
      ["ODbL","Credit, and offer changed databases you share publicly under the ODbL","The ODbL is a share-alike license for databases."],
      ["UK OGL v3.0","Include the provider’s credit line","If no credit line is given, use the standard “Contains public sector information…” line."],
      ["CC BY-NC","Use only for non-commercial purposes","The NC condition limits the purpose, so data under it aren’t open by the Open Definition."]
    ]},
    {id:"t3u10-l3-x2", after:4, type:"sort", q:"Is each use **allowed** or **not allowed** under the license named?", buckets:["Allowed","Not allowed"], items:[
      {t:"Selling an app that uses CC BY 4.0 data, with proper credit", b:0, why:"CC BY allows business use as long as you give credit."},
      {t:"Using CC BY-NC data in a paid consultancy report for a company", b:1, why:"A paid report for a business is mainly commercial, which NC forbids."},
      {t:"Publishing an improved copy of an ODbL database under CC BY only", b:1, why:"The ODbL’s share-alike condition requires changed databases you share publicly to stay under the ODbL or a compatible license. CC BY has no share-alike, so it isn’t one."},
      {t:"Printing a poster map made from ODbL data, with a notice that it uses that database under the ODbL", b:0, why:"A map image is a produced work. It needs the notice but doesn’t have to be under the ODbL itself."},
      {t:"Putting CC0 data into a commercial textbook without naming the source", b:0, why:"CC0 sets no conditions. (Naming the source is still good practice.)"},
      {t:"Combining UK OGL data and CC BY data in one report, crediting both", b:0, why:"Both allow reuse with credit, and they work together."}
    ]},
    {id:"t3u10-l3-x5", after:4, type:"mcq", q:"Ana finds a useful CSV on a personal web page. There is no license and no terms. What can she safely assume?", options:[
      {t:"Nothing about reuse: she should trace the source and ask.", ok:true, why:"Right. Without a license, the default rules of copyright and database law apply, and they vary by country. Tracing the source may lead to an original with a clear license."},
      {t:"It’s public domain, because it’s on a public website.", why:"Being online doesn’t put something in the public domain."},
      {t:"She may reuse it freely as long as she credits the web page.", why:"Credit is what CC BY asks; without a license, there’s no permission to rely on."},
      {t:"Data can never be protected, so she may do anything.", why:"Single facts may not be protected in many places, but database rights and creative parts can still apply."}
    ]},
    {id:"t3u10-l3-x7", after:5, type:"explain", q:"Single facts, such as a town’s population, often can’t be protected by copyright. Explain why datasets still need licenses.", model:"Single facts usually aren’t protected by copyright, but an original selection or arrangement of facts can be. The EU and UK also have a database right that protects databases that took a large investment to build. The rules differ by country and by kind of data, so reusers often can’t tell what they may do. A license removes the doubt: the publisher gives permission in advance, on stated conditions. Licenses such as CC BY 4.0 cover both copyright and database rights. Without one, you shouldn’t assume you may republish.", points:["Says selections or arrangements of facts can be protected", "Mentions the database right in the EU and UK", "Says the law varies, so reusers can’t tell what’s allowed", "Explains that a license gives clear permission in advance"]}
   ],
   apply:{intro:"Use a real dataset, such as the one from Lesson 1 or 3. **Works on a phone.**", tasks:[
     {t:"Read a real license and write the credit line (works on a phone, about 20 minutes)", how:["Find the license or terms for your dataset. If it names a standard license, open the license’s short summary page (for example on creativecommons.org).","Write what you must do if you reuse it (credit? share-alike? anything forbidden?).","Write the exact credit line you would put under a chart made from it, with title, publisher, link, license and any change."], write:"License… I must… I must not… My credit line…"}
   ], proof:"A credit line that meets a real dataset’s license, with title, publisher, link, license and changes."},
   read:[
    {book:"datafem", where:"Background reading: Chapter 7, “Show Your Work”", note:"On crediting the many people whose work makes data possible."}
   ]
  },
  /* ===================== LESSON 6 · Citing a dataset ===================== */
  {id:"t3u10-l8", title:"Citing a dataset", minutes:90,
   hook:{q:"Priya analyzed version 2 of a dataset. In her report she gives a link that always opens the newest version. A year later the dataset is at version 4. What can a reader no longer do?", options:["Open the dataset at all","Check her numbers against exactly the data she used","See who made the dataset","Download any version"], answer:1, reveal:"**Check her numbers.** The reader gets version 4, which may have corrected or added data. Priya should have cited version 2 exactly. A good data citation lets a reader find **the exact data** you used. This lesson shows how to write one."},
   goals:[
     "Explain the three jobs of a data citation",
     "Write a dataset citation in DataCite’s format and in APA style",
     "Choose between a version DOI and a concept DOI",
     "Cite data that change without version numbers, with a retrieval date"
   ],
   learn:[
    {h:"Why cite data", body:[
      {lead:"A citation for a dataset does the same jobs as a citation for an article, plus one more: it says exactly which state of the data you used."},
      "Citing data does three jobs. It **credits** the people who made it. It lets readers **find the exact data** you used. And it makes your work **checkable**. In 2014, a group of research organizations agreed on the Joint Declaration of Data Citation Principles. It asks that data be cited as seriously as articles, with permanent links.",
      "Those permanent links are usually **DOIs**. A DOI (digital object identifier) is a permanent ID for a published work. Written as a link, it starts with `https://doi.org/`. If the website moves, the DOI is updated to point to the new place, so the link keeps working. A DOI is one kind of **[[persistent-identifier|persistent identifier]]**: an ID meant to keep working for a long time.",
      "**[[datacite|DataCite]]** is a non-profit organization that gives out DOIs for datasets and other research outputs. It suggests a citation format. Your school, journal or workplace may ask for another style, such as APA. The parts are almost the same.",
      "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**."
    ]},
    {h:"DataCite’s format, part by part", body:[
      "DataCite’s suggested format uses six required parts of its description, plus the version when there is one:",
      {ex:"Creator (PublicationYear): Title. Version. Publisher. (resourceTypeGeneral). Identifier", label:"DataCite’s suggested format", mono:true},
      {table:[
        ["Part","What it tells the reader"],
        ["Creator","Who made the data"],
        ["Year","When this version was published"],
        ["Title","What the dataset is called"],
        ["Version","Which state of the data you used"],
        ["Publisher","Where it is published, often the repository"],
        ["Resource type","That this is data, written (dataset)"],
        ["Identifier","The DOI, written as a link"]
      ]},
      {ex:"Irino, T; Tada, R (2009): Chemical and mineral compositions of sediments from ODP Site 127-797. V. 2.1. Geological Institute, University of Tokyo. (dataset). https://doi.org/10.1594/PANGAEA.726855", label:"DataCite’s own example", mono:true}
    ]},
    {h:"Write a citation in DataCite’s format", body:[
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Put these details of an invented dataset into DataCite’s format in your notes app. The DOI is invented too. A model answer is at the start of the next part.",
      {ex:"Title: Weekly food prices in three Lagos markets\nCreator: Okafor, C.\nPublished: 2025\nVersion: 3\nPublisher: Zenodo\nType: dataset\nDOI: 10.5281/zenodo.example3", label:"Your turn 1: the details", mono:true}
    ]},
    {h:"The same dataset in APA style", body:[
      "**Answer to Your turn 1:**",
      {ex:"Okafor, C. (2025): Weekly food prices in three Lagos markets. Version 3. Zenodo. (dataset). https://doi.org/10.5281/zenodo.example3", label:"Answer to Your turn 1", mono:true},
      "Check that the DOI is written as a link, starting with `https://doi.org/`.",
      "Many places ask for **APA style** (7th edition). It holds the same information, with different punctuation:",
      {ex:"Irino, T., & Tada, R. (2009). Chemical and mineral compositions of sediments from ODP Site 127-797 (Version 2.1) [Data set]. Geological Institute, University of Tokyo. https://doi.org/10.1594/PANGAEA.726855", label:"DataCite’s example in APA style (the title is in italics in a real reference list)", mono:true},
      {list:[
        "The year is the year **of the version you used**, in parentheses, followed by a period.",
        "The version goes in parentheses right after the title.",
        "“[Data set]” in square brackets says what kind of work it is.",
        "The publisher comes next, then the DOI as a link."
      ]},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Rewrite your answer to Your turn 1 in APA style. A model answer is at the start of the next part. For more practice writing DOIs as links, try the Citation Lab challenge below (it uses an article, but the rule is the same for data).",
      {lab:"cl-doi", t:"Optional practice: write DOIs as links in the Citation Lab"}
    ]},
    {h:"Versions and DOIs", body:[
      "**Answer to Your turn 2:**",
      {ex:"Okafor, C. (2025). Weekly food prices in three Lagos markets (Version 3) [Data set]. Zenodo. https://doi.org/10.5281/zenodo.example3", label:"Answer to Your turn 2", mono:true},
      "Datasets change: errors get fixed and new years are added. A good citation pins down **which version** you used.",
      "Some repositories, such as Zenodo, give each version its own DOI, called a **[[version-doi|version DOI]]**. They also give one DOI for the dataset as a whole, called a **[[concept-doi|concept DOI]]**. The concept DOI always opens the **latest** version.",
      {table:[
        ["You want to say…","Cite…"],
        ["“I analyzed exactly these files”","The version DOI of the version you used"],
        ["“This dataset in general exists”","The concept DOI"]
      ]},
      "For an analysis, cite the version DOI. That is what Priya should have done in the hook."
    ]},
    {h:"Data that change without versions", body:[
      "Many statistics portals update their tables without version numbers. For these, give the exact table or indicator, with its name and code if it has one. Add the **date you retrieved** (downloaded) the data. APA style has two simple rules here. (1) Add a retrieval date only when the data keep changing and old states aren’t saved anywhere. (2) If there is no publication date, write “n.d.”, which means no date.",
      {ex:"World Bank. (n.d.). Mortality rate, under-5 (per 1,000 live births) (Indicator SH.DYN.MORT) [Data set]. Retrieved March 3, 2026, from https://data.worldbank.org/indicator/SH.DYN.MORT", label:"One way to write Amara’s APA reference for a live indicator (title in italics in a real list)", mono:true},
      "The World Bank is both the author and the publisher, so APA doesn’t repeat its name. In her text, Amara also names the original source of the figures: the UN IGME estimates. When you use an aggregator such as Our World in Data, credit both the aggregator and the original producer.",
      {tip:"Many repositories and portals show a ready-made “Cite this” box. Use it as a start. Then check that it has the version and shows the DOI as a link."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Write an APA reference for this invented live table, which has no version number. The answer is at the start of the next part.",
      {ex:"Publisher and author: Statistics Riverland\nTitle: Monthly unemployment rate by region\nTable code: LAB-0042\nNo publication date\nYou downloaded it on May 4, 2026\nLink: https://stats.riverland.example/LAB-0042", label:"Your turn 3: the details", mono:true}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3:**",
      {ex:"Statistics Riverland. (n.d.). Monthly unemployment rate by region (Table LAB-0042) [Data set]. Retrieved May 4, 2026, from https://stats.riverland.example/LAB-0042", label:"Answer to Your turn 3", mono:true},
      {list:[
        "**“Citing the search tool is enough.”** Cite the dataset’s publisher and identifier, not the tool that found it.",
        "**“The concept DOI is always best.”** It opens the latest version, which may not be the one you analyzed.",
        "**“Today’s date is the publication year.”** Use the real publication date or “n.d.”, and give the retrieval date separately.",
        "**“CC0 data don’t need citing.”** The license may not require credit, but honest work still says where its data came from."
      ]}
    ]}
   ],
   try:[
    {id:"t3u10-l3-x3", after:1, type:"order", q:"Put the parts of a citation in DataCite’s suggested order.", items:[
      {t:"Creator", why:"Who made the data comes first, as with an article’s author."},
      {t:"Publication year", why:"Next, in parentheses: the year the data (or this version) were published."},
      {t:"Title", why:"The dataset’s title follows the year."},
      {t:"Version", why:"DataCite suggests adding the version after the title when there is one."},
      {t:"Publisher", why:"The repository or organization that published it."},
      {t:"Resource type, such as (dataset)", why:"Tells readers this is data, not an article."},
      {t:"Identifier, such as https://doi.org/…", why:"The permanent link comes last."}
    ]},
    {id:"t3u10-l8-x1", after:3, type:"match", q:"Match each part of an APA data set reference to the job it does.", pairs:[
      ["(2025)","Says when the version you used was published","APA uses the year of the version you used."],
      ["(Version 3)","Says which state of the data you used","Datasets change; the version pins down which files you analyzed."],
      ["[Data set]","Says what kind of work this is","The bracketed description tells readers it is data, not an article."],
      ["https://doi.org/…","Gives a permanent link to the exact data","A DOI keeps working even if the website moves."]
    ]},
    {id:"t3u10-l3-x4", after:4, type:"spot", q:"Mei analyzed version 3 of an invented Zenodo dataset. Tap each part of her reference that needs fixing.", ask:"needs fixing", mono:true, parts:[
      {t:"Okafor, C. (2025).", flag:false, why:"Creator and the year version 3 was published: correct."},
      " ",
      {t:"Weekly food prices in three Lagos markets (Version 3)", flag:false, why:"The title with its version in parentheses: correct (in italics in a real list)."},
      " ",
      {t:"[Data set].", flag:false, why:"APA’s bracketed description for data."},
      " ",
      {t:"Google Dataset Search.", flag:true, why:"A search tool isn’t the publisher. The publisher here is the repository, Zenodo."},
      " ",
      {t:"https://doi.org/10.5281/zenodo.example-all (the concept DOI, for all versions)", flag:true, why:"Writing the DOI as a link is right, but this is the wrong DOI. She analyzed version 3, so she should cite version 3’s own DOI. The concept DOI sends readers to whatever the latest version is. (Both DOIs here are invented.)"}
    ]},
    {id:"t3u10-l3-x6", after:5, type:"mcq", q:"Priya downloads unemployment figures from a statistics portal that updates monthly and has no version numbers. What should her citation include so others can check her numbers?", options:[
      {t:"The table name and code, the publisher, the link and the date she retrieved the data.", ok:true, why:"Right. For data that change without versions, a retrieval date and the exact table let others work out what she saw."},
      {t:"Only the portal’s home page link.", why:"A home page doesn’t identify the table, and the numbers may have changed since."},
      {t:"Today’s date as the publication year.", why:"That would be false information. Use the real date or n.d., and give the retrieval date separately."},
      {t:"Nothing: government statistics don’t need citing.", why:"All sources you rely on need citing, and official figures are often revised."}
    ]}
   ],
   apply:{intro:"Cite a real dataset. **Works on a phone.** Websites change their layout from time to time; if a step doesn’t match, look for the words in quotes.", tasks:[
     {t:"Cite a real dataset two ways (works on a phone, about 20 minutes)", how:["Use the dataset from an earlier lesson, or any dataset with a DOI (search zenodo.org for a topic you like).","Write its citation in DataCite’s format: Creator (Year): Title. Version. Publisher. (dataset). Identifier.","Write it again in APA style, or in the style you use for study or work.","If the data have no version, use the table name or code and add the date you retrieved them."], write:"DataCite format… APA (or my style)…"},
     {t:"Optional: find a version DOI and a concept DOI (works on a phone, about 10 minutes)", how:["On zenodo.org, open a dataset that has more than one version (look for “Versions” on the record page).","Find the DOI for one version and the DOI that covers all versions.","Write which one you’d cite for an analysis, and why."], write:"Version DOI… Concept DOI… I’d cite… because…"}
   ], proof:"One real dataset cited in DataCite’s format and in APA style, with its version or retrieval date."},
   read:[
    {book:"datafem", where:"Background reading: Chapter 7, “Show Your Work”", note:"On crediting the people whose work makes data possible."}
   ]
  },
  /* ===================== LESSON 7 · Packaging your data the FAIR way ===================== */
  {id:"t3u10-l4", title:"Packaging your data the FAIR way", minutes:90,
   hook:{q:"Your running club wants its race times to be useful to others in ten years. Which way of sharing is most likely to still work then?", options:["A link to a shared cloud folder","Emailing the file to anyone who asks","A data repository that gives a DOI, with a README and a license","A page on a club member’s personal website"], answer:2, reveal:"**A repository with a DOI, a README and a license.** Cloud links break, people change email addresses, and personal websites close. A repository keeps the files and the description for the long term. A DOI keeps pointing to them. A README and a license tell a stranger what the data mean and what they may do. This lesson turns these ideas, called FAIR, into a checklist you can use."},
   goals:[
     "Explain what Findable, Accessible, Interoperable and Reusable mean in practice",
     "Score a dataset against a FAIR checklist",
     "Write a README that lets a stranger understand and cite a small dataset",
     "Choose a home for your data: a subject, institutional or general repository"
   ],
   learn:[
    {h:"What FAIR asks for", body:[
      {lead:"Lessons 1 to 6 were about using other people’s data. Now you share your own, so that a stranger can find it, open it, understand it and reuse it."},
      "The **[[fair-principles|FAIR principles]]**, published by a group of researchers in 2016, describe data that are **Findable**, **Accessible**, **Interoperable** and **Reusable**, by people and by computers. They aren’t only for scientists. A running club, a small business or a community group that shares data can follow them too.",
      {table:[
        ["FAIR","What you actually do"],
        ["Findable","Put the data in a repository that gives a DOI; write a clear title, description and keywords"],
        ["Accessible","Use a repository with a standard download; keep the description public even if the files are restricted"],
        ["Interoperable","Use open formats and standard codes, such as ISO dates (2026-05-02) and country codes"],
        ["Reusable","Add a README, a data dictionary, a clear license and how the data were made"]
      ]},
      "**Interoperable** is the hardest word. It means other people’s programs can read your data and combine it with theirs. A CSV file with ISO dates can be combined easily. A spreadsheet with dates typed in five different ways can’t.",
      {key:"FAIR doesn’t mean open. Sensitive data can be FAIR with a public description and controlled access (Lesson 8)."},
      "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**."
    ]},
    {h:"A package a stranger can use", body:[
      "Picture someone opening your folder in ten years, with no way to ask you anything. Everything they need should be inside.",
      {fig:'<svg viewBox="0 0 340 430"><rect class="d-panel" x="10" y="8" width="320" height="414" rx="12" stroke-width="1.5"/><text x="30" y="36">Folder: club-race-times-2026/</text><rect class="d-lup" x="30" y="52" width="290" height="50" rx="8" stroke-width="1.2"/><text x="44" y="74">README.txt</text><text class="s" x="44" y="92">what, who, how, when, license, citation</text><rect class="d-lup" x="30" y="112" width="290" height="50" rx="8" stroke-width="1.2"/><text x="44" y="134">LICENSE.txt</text><text class="s" x="44" y="152">for example CC BY 4.0 or CC0</text><rect class="d-sage" x="30" y="172" width="290" height="68" rx="8" stroke-width="1.2"/><text x="44" y="194">data/</text><text class="s" x="44" y="212">race_times_2026_v1-1.csv</text><text class="s" x="44" y="228">(raw data too, if consent allows)</text><rect class="d-gold" x="30" y="250" width="290" height="50" rx="8" stroke-width="1.2"/><text x="44" y="272">data-dictionary.csv</text><text class="s" x="44" y="290">every column: meaning, type, units, codes</text><rect class="d-soft" x="30" y="310" width="290" height="50" rx="8" stroke-width="1.2"/><text x="44" y="332">scripts/</text><text class="s" x="44" y="350">cleaning and analysis code, if any</text><rect class="d-rose" x="30" y="370" width="290" height="40" rx="8" stroke-width="1.2"/><text class="s" x="44" y="395">never here: names list, consent forms</text></svg>', alt:"A folder called club-race-times-2026 containing five things. README.txt describes what, who, how, when, license and citation. LICENSE.txt holds, for example, CC BY 4.0 or CC0. A data folder holds a CSV file with a version number in its name, and raw data too if consent allows. data-dictionary.csv describes every column’s meaning, type, units and codes. A scripts folder holds cleaning and analysis code, if any. A red box notes that a list of names and consent forms never go in the package.", cap:"A shareable package. Anything that links the data to real people stays in secure storage, never in the package (Lesson 8)."},
      {list:[
        "**Open formats that last.** Save tables as [[csv|CSV]] in [[utf-8|UTF-8]], as Unit 2 showed. If you work in Excel or another program with its own format, also export a CSV.",
        "**Version numbers in file names**, such as `race_times_2026_v1-1.csv`. “final_FINAL2.xlsx” helps no one.",
        "**A change log**: a few lines in the README saying what each version fixed."
      ]},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Score this invented dataset page against an eight-point FAIR checklist. Open the Formula Lab practice sheet and tap **Clear the sheet** twice if it isn’t empty. For each point, type `1` in column A if the page meets it, or `0` if it doesn’t: A1 for point 1, A2 for point 2, and so on to A8. Then type `=SUM(A1:A8)` in A10.",
      {lab:"practice", t:"Your turn 1: score a dataset against a FAIR checklist (practice sheet)"},
      {ex:"Page: “Bird counts.xlsx” on a club member’s cloud drive\nDescription: “Counts from our walks”\nAccess: anyone with the link can download it\nFile: one Excel file, dates typed as 3/4/25, 4 April, …\nLicense: none\nREADME: none\nColumn notes: a sheet explaining each column\nUpdated: 2025-05-01, version 2", label:"Your turn 1: the dataset page", mono:true},
      {ol:[
        "Has a DOI or other permanent link",
        "Has a clear title and description (a file name and a few vague words don’t count)",
        "Can be downloaded without asking anyone",
        "Uses an open format such as CSV",
        "Uses one standard date format",
        "Has a license",
        "Has a README or data dictionary (a sheet that explains the columns counts as a data dictionary)",
        "Has a version number or date"
      ]}
    ]},
    {h:"Writing a README", body:[
      "**Answer to Your turn 1.** Expected total: **3**. It meets points 3, 7 and 8: anyone with the link can download it, a sheet explains the columns, and there is a version and a date. So A3, A7 and A8 hold 1, and the rest hold 0. It fails on 1 (a cloud link isn’t permanent), 2 (the description is vague), 4 (Excel only), 5 (mixed dates) and 6 (no license).",
      "A **README** is the front door of a dataset: a plain-text file that explains it to a person. Unit 2 showed a short one. For data you share publicly, add the license, how to cite it and a change log:",
      {code:"Title: Riverside Running Club race times, 2026\nVersion: 1.1 (2026-06-10)\nCreator: Riverside Running Club (data team)\nContact: the club’s general email address\nDescription: finishing times for the club’s 5 km\n  races, March to June 2026. Invented example.\nMethods: times from the race timing mats;\n  runners chose to be included\nFiles: data/race_times_2026_v1-1.csv\n       data-dictionary.csv\nMissing values: blank = did not finish\nLicense: CC BY 4.0\nCite as: Riverside Running Club (2026). Race times,\n  2026 (Version 1.1) [Data set]. Zenodo.\n  https://doi.org/[DOI added on publication]\nChanges: 1.1 fixed two times typed in the wrong row", lang:"txt", label:"README.txt (invented example)"},
      "When you upload, a repository also asks you to fill in a form: title, creator, dates and so on. The form follows a **[[metadata-standard|metadata standard]]**: an agreed list of details, written the same way every time, so computers can read them too. For datasets, the most common one is DataCite’s, from Lesson 6. Some subjects have their own. For example, biologists use one called Darwin Core for records of plants and animals.",
      {h:"Your turn 2 · works on a phone · about 15 minutes"},
      "In your notes app, write a README for this invented dataset. Use the example above as a pattern. A model answer is at the start of the next part.",
      {ex:"A community garden recorded the weight of vegetables picked from each bed, every Saturday in 2026, in kilograms. One file: harvest_2026_v1-0.csv. Missing weighings are left blank. The garden group wants anyone to reuse the data with credit. Contact: the garden’s email address.", label:"Your turn 2: the facts", mono:true}
    ]},
    {h:"Choosing a home for your data", body:[
      "**Answer to Your turn 2** (one good version):",
      {code:"Title: Community garden harvest weights, 2026\nVersion: 1.0 (2026-12-01)\nCreator: [garden group name]\nContact: the garden’s email address\nDescription: weight of vegetables picked from each\n  bed, every Saturday in 2026\nMethods: weighed on the garden scale (kg)\nFiles: harvest_2026_v1-0.csv\nMissing values: blank = not weighed\nLicense: CC BY 4.0\nCite as: [group] (2026). Community garden harvest\n  weights, 2026 (Version 1.0) [Data set]. [Publisher].\nChanges: 1.0 first version", lang:"txt", label:"Answer to Your turn 2"},
      "A **[[data-repository|data repository]]** stores data for the long term and keeps the description findable. Look for a home in this order:",
      {ol:[
        "**A subject repository** that people in your field use, such as a national social science data archive. Many check your files and description before publishing, and your field looks there first.",
        "**Your organization’s repository**, if your university or employer has one.",
        "**A general repository**, open to any subject, such as Zenodo, Harvard Dataverse, Figshare, Dryad or OSF. The website re3data.org lists repositories by subject."
      ]},
      {table:[
        ["General repository","What a 2023 comparison chart listed"],
        ["Zenodo","Free; 50 GB per dataset (more on request); a DOI per version plus a concept DOI"],
        ["Harvard Dataverse","Free for researchers worldwide up to 1 TB; default license CC0"],
        ["Dryad","Checks every deposit; CC0 only; a fee unless an institution or publisher pays"],
        ["Figshare · OSF","Free accounts with storage limits; DOIs; several license choices"]
      ]},
      "Limits and fees change, so check the repository’s current rules. Why not use a personal website, a cloud folder or a code site? Links break when people move, nobody promises to keep the files, and there is no DOI. (A code site can be linked to a repository: Zenodo can archive a [[github|GitHub]] release and give it a DOI.)",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In your notes app, choose a home for each dataset and give one reason. The answer is at the start of the next part, after the Try questions.",
      {ol:[
        "A student’s survey data. Her university has its own data repository",
        "The garden harvest data from Your turn 2",
        "Interviews for a national social science study, where the country has a social science data archive"
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3.** (1) The university’s repository, unless a subject archive in the field fits better. (2) A general repository such as Zenodo: there is no subject archive for a garden, and it gives a DOI for free. (3) The national social science data archive: it is the subject repository for this field, checks deposits, and can control access to interviews (Lesson 8).",
      {list:[
        "**“FAIR means open.”** FAIR data can have restricted files, as long as the description is public and the way to ask for access is clear.",
        "**“The column names explain themselves.”** To you, today. A README and a data dictionary explain them to everyone, later.",
        "**“A cloud link is a fine way to publish.”** It has no DOI, no promise to last, and often no description.",
        "**“FAIR is only for big research projects.”** A small club or business dataset is easier to reuse with the same steps."
      ]}
    ]}
   ],
   try:[
    {id:"t3u10-l4-x2", after:1, type:"match", q:"Match each problem to the fix that solves it.", pairs:[
      ["A colleague can’t open your file, saved in a paid statistics program’s own format","Also export the data as a UTF-8 CSV","CSV is an open format that free tools can read."],
      ["Nobody knows what column `q7_r` means","Add a data dictionary","A data dictionary explains each column, its codes and units."],
      ["The link in your report broke when you changed jobs","Put it in a repository that gives a DOI","A DOI keeps pointing to the data even if you or the files move."],
      ["Reusers can’t tell whether they may use it in a business","State a clear license, such as CC BY 4.0","Only a license tells others what they may do."],
      ["Two versions circulate and no one knows which was analyzed","Publish numbered versions, each with its own DOI","Version DOIs let a report point to exactly what it used."]
    ]},
    {id:"t3u10-l4-x5", after:2, type:"spot", q:"Tap each line of this invented README that needs improving.", ask:"needs improving", mono:true, parts:[
      {t:"Title: Market stall prices, Mombasa, 2025", flag:false, why:"A specific title with place and year: good."},
      "\n",
      {t:"Dates: 03/04/25 to 06/05/25", flag:true, why:"Unclear: is 03/04 the 3rd of April or the 4th of March? Use ISO dates such as 2025-04-03."},
      "\n",
      {t:"Missing values: NA = not recorded; 0 = stall closed", flag:true, why:"A closed stall has no price that day, so it is missing too. Stored as 0, it pulls averages down (Lesson 4): prices of 200 and 300 plus one closed day average 250 with a blank, but 166.7 with a 0. Use NA, or a separate “status” column."},
      "\n",
      {t:"File: prices_final_FINAL2.xlsx", flag:true, why:"An unclear name and only a spreadsheet format. Use a versioned name and add a CSV."},
      "\n",
      {t:"License: ask me", flag:true, why:"Reusers need a clear license such as CC BY 4.0 or CC0; “ask me” stops working when you can’t be reached."},
      "\n",
      {t:"Contact: the project’s shared email address", flag:false, why:"A shared project address keeps working when one person leaves, so reusers can still ask questions."}
    ]},
    {id:"t3u10-l4-x6", after:3, type:"mcq", q:"Kenji has a survey of teachers’ workloads with no personal details left. His field has a national social science data archive that checks deposits. Which choice is usually best?", options:[
      {t:"Put it in the national social science data archive.", ok:true, why:"Right. It will check the documentation, and it is where his field looks for data. A general repository would also be fine if the archive couldn’t take it."},
      {t:"Put it in a shared cloud folder and post the link online.", why:"Links break, there’s no promise to keep the files and no DOI."},
      {t:"Email it to anyone who asks.", why:"That isn’t findable, has no standard way to get it, and won’t last."},
      {t:"Post it on his personal website with no license.", why:"No DOI, no promise to keep it and no license: reusers can’t rely on it."}
    ]}
   ],
   apply:{intro:"Document a small dataset of your own. Use invented data, or your own data that contain nothing about other people. **Works on a phone**; typing is quicker on a computer.", tasks:[
     {t:"Write a README for your own small dataset (works on a phone, about 25 minutes)", how:["Pick a small table: something you track (plant growth, running times, spending categories) or an invented one.","Write a README.txt using this lesson’s example. Include title, version, creator, contact, description, methods, files, missing values, license, how to cite and changes.","On a phone, a notes app works. On a computer, use Notepad on Windows 10 or 11, or TextEdit set to plain text on a Mac.","Score your own dataset with the eight-point FAIR checklist from Your turn 1. Which points could you fix today?"], write:"My README… My FAIR score… What I could fix…"},
     {t:"Optional: practice uploading without publishing (works on a phone, easier on a computer, about 20 minutes)", how:["When this lesson was written, Zenodo ran a separate test site for practice, sandbox.zenodo.org. Create an account there (not on the main site). If the test site isn’t available, skip this task.","Start a new upload with your README and an invented CSV. Fill in the form and choose a license.","Notice which fields match the parts of a DataCite citation. Delete the draft when you’re done; it isn’t a real publication."], write:"Fields the form asked for… The license I chose and why…"}
   ], proof:"A README for a small dataset, and its score on the eight-point FAIR checklist."},
   read:[
    {book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Metadata”"}
   ]
  },
  /* ===================== LESSON 8 · Sharing data about people safely ===================== */
  {id:"t3u10-l9", title:"Sharing data about people safely", minutes:105,
   hook:{q:"Hana removes names, emails and phone numbers from a survey of 1,000 people. Is it now safe to post the file publicly?", options:["Yes: without names, nobody can be identified","Not necessarily: combinations of details such as age, area, job and dates can still single people out","Yes, as long as the file is a CSV","Only if she adds a CC BY license"], answer:1, reveal:"**Not necessarily.** Names are only the most obvious way to identify someone. A 2019 study estimated that 99.98% of Americans could be correctly re-identified in any dataset using 15 ordinary details, such as age, sex and postal code. Sharing data well means making them reusable **and** making sure they can’t hurt the people in them. This lesson shows how to check a file and reduce the risk."},
   goals:[
     "Tell direct identifiers from indirect ones, and say what pseudonymized and anonymized mean",
     "Find people who stand out in a table by counting combinations",
     "Reduce detail with age bands and larger groups, and check the result",
     "Choose an access level and write a data availability statement"
   ],
   learn:[
    {h:"Names are not the only identifiers", body:[
      {lead:"Data about people can hurt them if they are shared carelessly. Before you share, ask: could anyone work out who is who?"},
      "**[[personal-data|Personal data]]** is information about a person who can be identified, directly or indirectly (Digital Foundations Unit 5). Two kinds of details identify people:",
      {list:[
        "**[[direct-identifier|Direct identifiers]]** point to one person by themselves: a name, an email address, a phone number, an ID number, a face, a voice, an exact address.",
        "**[[indirect-identifier|Indirect identifiers]]** don’t identify anyone alone, but they can when combined. Examples are exact age, a small area, a rare job, the date of an event, or a free-text answer."
      ]},
      "Two words describe what is left after you change a file:",
      {list:[
        "**Pseudonymized** data have names replaced by codes, such as P017, but a key that links codes to names still exists somewhere. They still count as personal data, because someone could re-link them.",
        "**Anonymized** data can no longer reasonably be linked to anyone, by anyone. This is much harder to reach than it sounds."
      ]},
      "In many places, data protection laws, such as the EU’s [[gdpr|GDPR]], apply to personal data. They can apply to clubs, small businesses and community groups as well as to researchers. The rules differ by country, so check the ones that apply to you (see {{data-protection-laws}}).",
      "**Time for this lesson:** about 20 minutes of reading and about 85 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**."
    ]},
    {h:"Finding people who stand out", body:[
      "A simple check: for each person, count how many people in the file share the same combination of indirect identifiers. If the count is 1, that person is unique in the file. Anyone who knows those few facts about them can find their row, and read everything else in it.",
      {ex:"age  district  job       people with the same three details\n34   North     nurse     2\n36   North     teacher   1   ← unique\n34   North     nurse     2\n52   South     farmer    1   ← unique\n37   South     teacher   1   ← unique\n31   North     teacher   1   ← unique", label:"Worked example: six survey rows (invented)", mono:true},
      "Four of the six people are unique. In a small town, a 52-year-old farmer in the South district may be the only one, and a neighbor would know.",
      {h:"Your turn 1 · works on a phone · about 15 minutes"},
      "Open the Formula Lab practice sheet and tap **Clear the sheet** twice if it isn’t empty. Type the headers in row 1: `age` in A1, `district` in B1, `job` in C1, `same` in D1. Then type the six rows from the worked example into A2 to C7. **Enter** moves down, so it is quickest to fill one column at a time: tap A2 and type the six ages (`34`, `36`, `34`, `52`, `37`, `31`), tapping **Enter** after each. Then tap B2 and type the six districts, then tap C2 and type the six jobs.",
      "Tap D2 and type this formula, then tap **Enter**:",
      {code:"=COUNTIFS($A$2:$A$7,A2,$B$2:$B$7,B2,$C$2:$C$7,C2)", lang:"txt", label:"Type this in D2"},
      "It counts the rows whose age, district and job all match row 2. The `$` signs keep the ranges fixed when the formula is copied (Digital Foundations Unit 9). With D2 selected, set **rows** to `5` and tap **Copy down ↓**. Expected in D2 to D7: **2, 1, 2, 1, 1, 1**. Keep the sheet: Your turn 2 uses it.",
      {lab:"practice", t:"Your turn 1: count who stands out (practice sheet)"}
    ]},
    {h:"Reducing detail", body:[
      "To protect people, make the details less exact, then count again. Common ways:",
      {list:[
        "**Age bands** instead of exact ages: 30–39 instead of 34.",
        "**Larger areas** instead of streets or small districts.",
        "**Broader groups** instead of rare jobs: “health worker” instead of “midwife”.",
        "**Remove or edit free text**, which can name people or places.",
        "**Suppress small counts** in published tables: show “fewer than 5” instead of 1 or 2. Statistics offices use rules like this, and the exact threshold differs."
      ]},
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "In the same sheet, make ten-year age bands. Type `band` in E1. In E2 type `=ROUNDDOWN(A2,-1)`. `ROUNDDOWN` with −1 rounds down to the tens, so 34 becomes 30. Copy it down 5 rows. Expected in E2 to E7: **30, 30, 30, 50, 30, 30**.",
      "Now count again using the band instead of the exact age. Tap D2, replace its formula with the one below, tap **Enter**, then **Copy down ↓** 5 rows again.",
      {code:"=COUNTIFS($E$2:$E$7,E2,$B$2:$B$7,B2,$C$2:$C$7,C2)", lang:"txt", label:"Type this in D2"},
      "Expected in D2 to D7: **2, 2, 2, 1, 1, 2**. The two teachers in the North are no longer unique. The farmer and the teacher in the South still are. Next steps could be to merge the districts, or to group the jobs more broadly."
    ]},
    {h:"The same check in R", body:[
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "R can show the same check as a two-way table. Open the R scratchpad and delete what is in the box. Copy the first block, then type the rest yourself and tap **▶ Run**. Unit 9 taught `cut()`. Here the fence posts are 35 and 50, so there are three bands.",
      {lab:"dl-scratch", t:"Open the R scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"people <- read.csv(text = \"age,district,job\n34,North,nurse\n36,North,teacher\n34,North,nurse\n52,South,farmer\n37,South,teacher\n31,North,teacher\")", lang:"r", label:"Copy this (the six rows)"},
      {code:"people$band <- cut(people$age,\n  breaks = c(-Inf, 35, 50, Inf),\n  labels = c(\"under 35\", \"35 to 49\", \"50 and over\"),\n  right = FALSE)\ntable(people$band, people$district)", lang:"r", label:"Type this"},
      "The two spaces at the start of three lines only show that they belong to `cut()`. R ignores them, so you may leave them out. `right = FALSE` puts a fence post into the band above it, so someone aged exactly 35 goes into “35 to 49”, not “under 35”.",
      {code:"             \n              North South\n  under 35        3     0\n  35 to 49        1     1\n  50 and over     0     1", lang:"txt", label:"Output"},
      "Each cell that shows 1 is one person who stands out by band and district alone. Three cells hold 1. In a published table, many offices would hide or merge cells like these."
    ]},
    {h:"Choosing how openly to share", body:[
      "Work through these steps in order:",
      {ol:[
        "**Check what people agreed to, and the law.** If the people in a study were told that only the team would see their answers, open sharing is off the table, whatever anyone else asks.",
        "**Remove direct identifiers.**",
        "**Reduce indirect identifiers**, then count again, as in Your turns 1 to 3.",
        "**Choose the access level** that matches the risk that remains."
      ]},
      {fig:'<svg viewBox="0 0 340 440"><defs><marker id="u10a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><text x="170" y="22" text-anchor="middle">As open as possible,</text><text x="170" y="40" text-anchor="middle">as closed as necessary</text><rect class="d-sage" x="10" y="54" width="300" height="80" rx="12" stroke-width="1.5"/><text x="160" y="78" text-anchor="middle">Open deposit</text><text class="s" x="160" y="98" text-anchor="middle">no personal data, or</text><text class="s" x="160" y="114" text-anchor="middle">properly anonymized; license + DOI</text><rect class="d-lup" x="10" y="144" width="300" height="80" rx="12" stroke-width="1.5"/><text x="160" y="168" text-anchor="middle">Open, with reduced detail</text><text class="s" x="160" y="188" text-anchor="middle">age bands, larger areas,</text><text class="s" x="160" y="204" text-anchor="middle">small counts hidden</text><rect class="d-gold" x="10" y="234" width="300" height="80" rx="12" stroke-width="1.5"/><text x="160" y="258" text-anchor="middle">Controlled access</text><text class="s" x="160" y="278" text-anchor="middle">an archive checks each user;</text><text class="s" x="160" y="294" text-anchor="middle">signed agreement, sometimes secure room</text><rect class="d-rose" x="10" y="324" width="300" height="80" rx="12" stroke-width="1.5"/><text x="160" y="348" text-anchor="middle">Description only</text><text class="s" x="160" y="368" text-anchor="middle">public description and notes;</text><text class="s" x="160" y="384" text-anchor="middle">explain why data can’t be shared</text><path class="d-ink" d="M326 60 V 400" stroke-width="2" marker-end="url(#u10a4)"/><text class="s" x="170" y="430" text-anchor="middle">Higher risk to people → further down</text></svg>', alt:"Four stacked options under the heading: as open as possible, as closed as necessary. Open deposit: no personal data, or properly anonymized, with a license and DOI. Open with reduced detail: age bands, larger areas, small counts hidden. Controlled access: an archive checks each user, with a signed agreement and sometimes a secure room. Description only: a public description and notes, explaining why the data can’t be shared. An arrow down the right side and a note say higher risk to people moves you further down.", cap:"Every level is still FAIR if the description is findable and the way to ask for access is clear."},
      "**[[controlled-access|Controlled access]]** means an archive keeps the data and lets in only approved users who sign an agreement. Many journals and funders also ask for a **[[data-availability-statement|data availability statement]]**: a short note saying where the data are, or why they can’t be shared and how others can ask for access.",
      {ex:"The anonymized survey data are available at Zenodo (https://doi.org/…) under CC BY 4.0. Interview recordings can’t be shared, because participants were promised that only the research team would hear them.", label:"Worked example: a data availability statement", mono:true},
      "Personal data aren’t the only sensitive data. The exact locations of rare animals, archaeological sites or sacred places can lead to harm, so databases often blur them. Data about a community may need the community’s say too (Lesson 10)."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Removing names makes data anonymous.”** Other details can still point to one person. Count combinations to check.",
        "**“Pseudonymized means anonymized.”** While a key exists, the codes can be linked back to names.",
        "**“If I can’t share the data, FAIR doesn’t apply.”** Share the description, the notes and a way to ask for access.",
        "**“A non-commercial license protects people.”** A license controls reuse rights, not privacy. Anyone could still read the file. Protect people by reducing detail and controlling access."
      ]},
      {key:"Before you share data about people: check consent and the law, remove direct identifiers, reduce indirect ones, count again, and pick the access level that fits the remaining risk."}
    ]}
   ],
   try:[
    {id:"t3u10-l9-x1", after:1, type:"number", q:"A table has eight people. For each person, a COUNTIFS check by age band and district gives: 2, 4, 4, 1, 2, 4, 1 and 4. How many people are unique in the file?", answer:2, tol:0, unit:"people", why:"A person is unique when their count is 1. Two people have a count of **1**, so **2** people stand out.", wrongs:[
      {v:6, tol:0, why:"6 is the number of people who are **not** unique. Count only the people whose count is 1."},
      {v:1, tol:0, why:"There are two 1s in the list, one for each unique person."}
    ], hint2:"Count how many times the number 1 appears in the list."},
    {id:"t3u10-l4-x1", after:4, type:"sort", q:"Lucía is preparing her invented commuting survey for a public repository. Where does each item belong?", buckets:["In the public package","Kept private, in secure storage"], items:[
      {t:"README.txt describing the study, license and how to cite it", b:0, why:"The README is the front door of the package."},
      {t:"The spreadsheet linking participant codes to names and emails", b:1, why:"This key re-identifies everyone. It stays in secure storage, then is destroyed when no longer needed."},
      {t:"Signed consent forms", b:1, why:"They contain names and signatures. Keep them securely; never publish them."},
      {t:"The cleaned CSV with age bands and districts, checked for people who stand out", b:0, why:"Once checked for indirect identifiers, this is the data others can reuse."},
      {t:"The data dictionary", b:0, why:"Reusers need it to understand every column and code."},
      {t:"The script that cleaned the raw responses", b:0, why:"Sharing code shows how the data were processed, as long as it contains no personal details."}
    ]},
    {id:"t3u10-l4-x3", after:4, type:"order", q:"Put the steps for sharing a survey dataset in order.", items:[
      {t:"Check what participants agreed to, and the data protection rules that apply", why:"Consent and law decide what is possible, so they come first."},
      {t:"Remove direct identifiers and reduce indirect ones", why:"Reduce the risk before anything leaves secure storage."},
      {t:"Choose a license and a repository; write the README and data dictionary", why:"Document the version you’ll actually share, with its license and home."},
      {t:"Upload with a full description and publish to get a DOI", why:"The repository gives the permanent identifier when you publish."},
      {t:"Add the DOI to your report’s data availability statement", why:"Now readers can find exactly what you shared."}
    ]},
    {id:"t3u10-l4-x4", after:4, type:"mcq", q:"Sione surveyed all 40 adults on a small island about their health. His file has exact ages, jobs and the street each person lives on, but no names. Consent allowed sharing “anonymized data”. What is the best plan?", options:[
      {t:"Not openly yet: reduce the detail a lot, or use controlled access.", ok:true, why:"Right. Use age bands, no streets and broad job groups, check the risk, and publish the description. In a community of 40, exact age, job and street identify almost everyone, so the data aren’t anonymized yet."},
      {t:"Share it openly: there are no names.", why:"In a small community, age, job and street point to people easily. And health data need extra care."},
      {t:"Share it openly under CC BY-NC, so that no one is allowed to misuse it.", why:"A license controls reuse rights, not privacy. Anyone could still read the file and recognize neighbors."},
      {t:"Delete the data so no one can ever use it.", why:"Deleting loses useful data and may break the rules of a funder or journal. Controlled access or a less detailed version is usually possible."}
    ]},
    {id:"t3u10-l4-x7", after:5, type:"explain", q:"A researcher plans to share survey data openly after deleting the participants’ names. Explain why that may not be enough, and what else they should do.", model:"Removing direct identifiers such as names is only the first step. Indirect identifiers, like exact age, small areas, rare jobs, event dates and free-text answers, can combine to single people out. So the researcher should first check what participants agreed to and what the law allows, then reduce detail (age bands, larger areas, hiding small counts, editing free text) and count again for people who stand out. Finally they should choose an access level that matches the remaining risk, from an open deposit to controlled access or a public description only. FAIR doesn’t require open.", points:["Says indirect identifiers can still identify people", "Says to check consent and the law first", "Gives ways to reduce detail, and to check again", "Says to choose an access level to match the risk (controlled access is an option)"]}
   ],
   apply:{intro:"Work only with invented data, or with data that contain nothing about other people. Don’t use real participants’ data for practice. **Works on a phone.**", tasks:[
     {t:"Reduce the risk in a small table (works on a phone, about 30 minutes)", how:["In the practice sheet, invent ten rows about people: age, town (two or three towns) and job (include one rare job).","Add the COUNTIFS check from Your turn 1. Note how many people are unique.","Make age bands with ROUNDDOWN, group the rare job into a broader group, and count again.","Write a one-sentence data availability statement for your table, as if you were sharing it."], write:"Unique people before… after… What I changed… My data availability statement…"}
   ], proof:"A ten-row invented table. It shows how many people were unique before and after you reduced detail. Add a one-sentence data availability statement."},
   read:[
    {book:"bhatt", where:"Chapter 16, “Research Ethics”", note:"On anonymity and confidentiality. It was written before current data protection laws, so use this lesson for the definitions."}
   ]
  },
  /* ===================== LESSON 9 · Data ethics: who counts and who is counted ===================== */
  {id:"t3u10-l5", title:"Data ethics: who counts and who is counted", minutes:90,
   hook:{q:"A city plans new bus routes using location data from a popular smartphone app. The data are accurate and anonymized. What is the biggest risk?", options:["The file will be too large to analyze","People who don’t use the app aren’t counted, so the routes may not serve them","The data aren’t in an open format","There is no risk, because the data are anonymized"], answer:1, reveal:"**People who aren’t in the data.** Older people, poorer people and people without that app are missing, and they may depend on buses most. The data can be accurate, legal and anonymized, and the plan can still be unfair. This lesson gives you questions for seeing who is counted, who is left out, and who decides."},
   goals:[
     "Explain data ethics as questions about fairness, benefit, harm and power, as well as privacy",
     "Use the seven principles of Data Feminism to ask questions about a data project",
     "Show with numbers that the people left out of data are often not a random group",
     "Explain how the categories on a form decide who can be counted"
   ],
   learn:[
    {h:"Data ethics is bigger than privacy", body:[
      {lead:"So far you have asked whether data are accurate, open and safe to share. Ethics adds harder questions: who decided what to collect, who benefits, who pays the costs, and who gets a say."},
      "**[[data-ethics-term|Data ethics]]** is the study of what is right and fair in how data are collected, analyzed, shared and used. Privacy and consent (Lesson 8) are part of it. So are fairness, who is represented, openness about methods, and who is responsible when things go wrong.",
      "A related idea, **[[data-justice|data justice]]**, looks at how data systems spread benefits and harms across groups, especially groups with less power. In the hook, the people who benefit from the new routes are mostly app users. The people who carry the cost are those the data missed.",
      {key:"A dataset can be accurate, legal and anonymized, and still be unfair in what it counts, how it is used, or who it serves."},
      "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**. The optional reading in Apply takes longer."
    ]},
    {h:"Data Feminism: seven principles", body:[
      "*Data Feminism* (2020) by Catherine D’Ignazio and Lauren F. Klein is one of the most readable guides to these questions. MIT Press published it, and when this lesson was written, an open-access edition could be read free online. Its idea of feminism is **intersectional**: it looks at how race, class, gender, disability and other kinds of power work together, rather than at women alone. The authors write for anyone who works with data.",
      "Each chapter is built around one principle:",
      {table:[
        ["Principle","In plain words"],
        ["Examine power","Ask how power works in the world, and in this dataset"],
        ["Challenge power","Use data to work against unequal power and toward justice"],
        ["Elevate emotion and embodiment","Value what people know from living through something, as well as “neutral” numbers"],
        ["Rethink binaries and hierarchies","Question fixed either/or categories, such as only two genders, and rankings that keep people down"],
        ["Embrace pluralism","Combine many points of view, giving priority to local and Indigenous knowledge"],
        ["Consider context","Data aren’t neutral; know how and by whom they were made"],
        ["Make labor visible","Credit the many people whose work makes data possible"]
      ]},
      "Chapter 1 opens with an example. The tennis player Serena Williams nearly died from problems after giving birth. She drew attention to US government data showing that Black women in the United States are over three times more likely than white women to die from causes related to pregnancy or childbirth. The authors use this case to show how data can reveal unequal treatment, and how much depends on who collects the data and acts on them.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Think about the bus-route plan from the hook. In your notes app, write one question it should ask for each of three principles: **Examine power**, **Consider context** and **Make labor visible**. Model answers are at the start of the next part."
    ]},
    {h:"Who is counted, and how", body:[
      "**Answer to Your turn 1** (yours can differ): Examine power: who chose app data, and who gains from routes planned this way? Consider context: which people use this app, and when and where was the data collected? Make labor visible: who cleaned the data and who drives the buses, and were they asked?",
      "What gets counted shapes what gets noticed, paid for and fixed. The first chapter of *Data Feminism* gives two more examples:",
      {list:[
        "**Missing data.** The artist Mimi Onuoha’s *Library of Missing Datasets* lists data you might expect to exist but that don’t. Her point: “Spots that we’ve left blank reveal our hidden social biases and indifferences.”",
        "**Counting from below.** In Mexico, María Salguero has mapped femicides (killings of women because they are women) from news reports, because official data were incomplete. Communities often collect their own data when institutions don’t."
      ]},
      "**Categories matter too.** Every form puts people into boxes. A survey with only “male” and “female” can’t count non-binary people. A single “ethnicity” box can’t record mixed heritage. The 2021 Census in England and Wales was the first there with voluntary questions on sexual orientation and gender identity, for people aged 16 and over. But in 2024, the UK’s statistics watchdog raised concerns about the quality of the gender identity figures. It moved them to a lower status, called “official statistics in development”, which means they are still being tested. One reason was that some people may have misunderstood the question. So the wording of a question also decides who is counted correctly.",
      "**Being counted isn’t always safe.** Lists of people by ethnicity, religion or immigration status have been used to target people in the past. That is why good statistics offices keep each person’s record confidential, and why collecting only the data you need matters.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "The people left out are often not a random group. Here are invented numbers for an online-only city survey. The city has 50,000 adults, and 88% of them use the internet. Among the 6,000 adults aged 75 or over, only 45% do.",
      "Open the Formula Lab practice sheet and tap **Clear the sheet** twice if it isn’t empty. In A1 type `=50000*(1-0.88)`: the adults the survey can’t reach. Expected: **6000**. In A2 type `=6000*(1-0.45)`: the people aged 75 or over it can’t reach. (Here 6000 is the number of people aged 75 or over. It is the same number as A1 only by chance.) Expected: **3300**. In A3 type `=A2/A1`. Expected: **0.55**.",
      {lab:"practice", t:"Your turn 2: who does an online survey miss? (practice sheet)"},
      "So 55% of the people the survey misses are aged 75 or over, although they are only 12% of adults (6,000 of 50,000). A survey about, say, park benches or bus stops would miss most of the people who need them most."
    ]},
    {h:"Questions to ask of any data project", body:[
      "You don’t need to be an expert in ethics to work ethically with data. Before you collect, analyze or publish, ask:",
      {ol:[
        "**Who decided** what to collect and how to sort people into categories? Who wasn’t asked?",
        "**Who is missing** or counted wrongly, and what happens to them as a result?",
        "**What is being measured in place of what we care about?** Is that fair? (Lesson 10)",
        "**Who benefits** from this project, and who carries the risks?",
        "**Could the people in the data** see it, question it and correct it?",
        "**Whose work** made the data possible (collectors, cleaners, the people who answered)? Is it credited?",
        "**Would I be comfortable** explaining this use to the people it describes?"
      ]},
      {ex:"Cheska plans a city survey on access to parks.\n\nWho is missing if it’s online only, in one language? People without internet, people who don’t read the main language, many older residents.\n\nFixes: paper and phone options, translations, and working with community groups to reach people the city usually misses.", label:"Worked example: fixing a survey plan"},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "This invented plan has two ethical problems. In your notes app, name them and rewrite the plan to fix both. A model answer is at the start of the next part, after the Try questions.",
      {ex:"We will ask residents about flood damage with an online form in English only. We will publish every answer with the home address, so that insurers can use it.", label:"Your turn 3: a flood survey plan", mono:true}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3.** Problem 1: online and English only leaves out people without internet and people who don’t read English, often those most at risk. Problem 2: publishing addresses with answers identifies people and could raise their insurance costs, without their agreement. A fixed plan: “We will offer the form online, on paper and by phone, in the main local languages. We will publish a summary map by district, with no addresses.”",
      {list:[
        "**“Numbers are neutral.”** People chose what to count, how to sort it and what to leave out.",
        "**“Ethics is only about privacy.”** It is also about who is counted, who benefits and who decides.",
        "**“More data fixes bias.”** More data from the same people repeats the same gaps.",
        "**“Data Feminism is only about women.”** It is about power of every kind, and it is written for anyone who works with data."
      ]},
      {tip:"Write your answers to the seven questions into your methods notes or README. Naming limits and choices openly is part of the principle “consider context”."}
    ]}
   ],
   try:[
    {id:"t3u10-l5-x1", after:1, type:"match", q:"Match each Data Feminism principle to an action that puts it into practice.", pairs:[
      ["Examine power","Ask who gains and who loses from this dataset existing","Examining power starts by asking how power shapes what is collected, why, and for whose benefit."],
      ["Challenge power","A community group collects its own counts to contest an incomplete official figure","Challenging power means using data to work against unfair systems. One way is to collect data that officials have ignored."],
      ["Rethink binaries and hierarchies","Let people describe their gender with more than two options","Questioning the gender binary is part of rethinking categories."],
      ["Embrace pluralism","Involve local and Indigenous knowledge holders in designing the study","Pluralism combines points of view, giving priority to local and Indigenous knowledge."],
      ["Consider context","Explain how and by whom the data were collected before interpreting them","Data aren’t neutral; their context is essential to an accurate analysis."],
      ["Make labor visible","Credit the field workers and data cleaners who produced the data","Data work is done by many hands, and that work should be recognized."]
    ]},
    {id:"t3u10-l5-x8", after:2, type:"number", q:"A town has 20,000 adults, and 85% of them use the internet. How many adults can an online-only survey not reach at all?", answer:3000, tol:0, unit:"adults", why:"The share not online is 100% − 85% = 15%. 20,000 × 0.15 = **3,000** adults.", wrongs:[
      {v:17000, tol:0, why:"17,000 is the number who **are** online (20,000 × 0.85). The question asks for those who can’t be reached."},
      {v:15, tol:0, why:"15 is the percentage not online. Turn it into people: 20,000 × 0.15."}
    ], hint2:"Work out the share not online first, then multiply by 20,000."},
    {id:"t3u10-l5-x6", after:3, type:"spot", q:"Tap each part of this invented project plan that raises an ethical concern.", ask:"raises a concern", parts:[
      {t:"We will survey residents about heat waves,", flag:false, why:"A useful purpose that could help the community."},
      " ",
      {t:"by text message only, in one language,", flag:true, why:"This leaves out people without a cell phone and people who don’t read that language, often those most at risk."},
      " ",
      {t:"with questions written together with the residents’ association.", flag:false, why:"Involving the community in design is good practice (embrace pluralism)."},
      " ",
      {t:"We will sell the exact addresses and answers to a property company,", flag:true, why:"Selling identifiable data for purposes people didn’t agree to could harm them, without their consent."},
      " ",
      {t:"and publish a summary map by district,", flag:false, why:"A map of totals by district shares the benefits without exposing anyone."},
      " ",
      {t:"crediting the volunteers who collected the data.", flag:false, why:"Making labor visible is one of the Data Feminism principles."}
    ]}
   ],
   apply:{intro:"Use a dataset from this unit, or an app or service that uses data about you. **Works on a phone.**", tasks:[
     {t:"Run an ethics check (works on a phone, about 25 minutes)", how:["Pick one dataset, or a service that uses data about you, such as a transport app or a school or workplace system.","Answer the seven questions from the part “Questions to ask of any data project”. One short line for each question is enough.","Choose the one Data Feminism principle that would most improve it, and write one concrete change: something a person could actually do, not a general wish.","**Example** for an invented city bus app (yours can be this short):\n**Who decided:** the city and the app company. **Who is missing:** riders without smartphones, many of them older. **What is measured instead:** taps in the app, in place of real trips. **Who benefits:** app users and the city; the risk is riders’ location history. **Can people correct it:** no clear way. **Whose work:** drivers who report delays, not credited. **Principle and change:** Examine power. Twice a year, also count riders at stops with a short paper survey."], write:"Dataset… Who decided… Who is missing… What is measured instead… Who benefits… Can people correct it… Whose work… The principle and my change…"},
     {t:"Optional reading: the start of Data Feminism (works on a phone, about 45 minutes)", how:["Open the free online edition of *Data Feminism* (search for “Data Feminism MIT Press open access”).","Read the Introduction, or the opening pages of Chapter 1, “The Power Chapter”.","Write down one example from the book that changed how you think about data, and why."], write:"Example… Why it matters…"}
   ], proof:"An ethics check on one dataset or service, with one concrete improvement."},
   read:[
    {book:"datafem", where:"Introduction, “Why Data Science Needs Feminism”, and Chapter 1, “The Power Chapter”", note:"Optional. Long for a first reading: start with the Introduction."},
    {book:"datafem", where:"Chapter 4, “What Gets Counted Counts”", note:"On categories, the gender binary and who is counted."}
   ]
  },
  /* ===================== LESSON 10 · Bias in algorithms, and who controls data ===================== */
  {id:"t3u10-l10", title:"Bias in algorithms, and who controls data", minutes:95,
   hook:{q:"A widely used US health algorithm chose patients for extra care by predicting their future health spending. A 2019 study found that, at the same risk score, Black patients were considerably sicker than White patients. Why?", options:["The programmers deliberately added race to the formula","Spending was used in place of need, and less money had been spent on equally sick Black patients","Black patients were not included in the data","The algorithm had a software bug"], answer:1, reveal:"**Spending was used in place of need.** Because of unequal access to care, less had been spent on Black patients with the same illnesses. So the algorithm learned that they were “lower risk”. The researchers estimated that fixing this would raise the share of Black patients offered extra help from 17.7% to 46.5%. Data can be accurate and still lead to unfair results. This lesson shows two ways that happens, and how communities can keep control of data about them."},
   goals:[
     "Show with numbers how one overall accuracy figure can hide a group with many more errors",
     "Report accuracy for each group, in a spreadsheet and in R",
     "Explain how a proxy can carry inequality into an algorithm",
     "Describe Indigenous data sovereignty and the CARE principles, and how they work with FAIR"
   ],
   learn:[
    {h:"Averages that hide groups", body:[
      {lead:"An **algorithm** is a set of steps a computer follows. Many algorithms today learn their steps from past data. If the data or the way they are used is unequal, the results can be too."},
      "**[[algorithmic-bias|Algorithmic bias]]** means an automated system gives systematically worse or unfair results for some groups. The first way it hides is inside an average.",
      {ex:"A face system is tested on 1,000 photos:\n  900 from group A, 99% correct → 891 correct\n  100 from group B, 65% correct →  65 correct\n\nOverall: (891 + 65) ÷ 1,000 = 956 ÷ 1,000 = 95.6% correct\n\nThe system looks excellent overall. But group B gets\nan error about 1 time in 3, and group A 1 time in 100.", label:"Worked example: 95.6% that hides 65% (invented numbers)", mono:true},
      "This is what the study *Gender Shades* (2018), by Joy Buolamwini and Timnit Gebru, found in real systems. They tested three commercial systems that classify faces as male or female. Darker-skinned women were the most misclassified group, with error rates of up to 34.7%. The highest error rate for lighter-skinned men was 0.8%. The study also showed that common test photo sets were mostly of lighter-skinned faces, so overall scores looked good.",
      "**Time for this lesson:** about 20 minutes of reading and about 75 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and one Apply task. Everything **works on a phone**.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open the Formula Lab practice sheet and tap **Clear the sheet** twice if it isn’t empty. Type `900` in A1 and `0.99` in B1. Type `100` in A2 and `0.65` in B2. In C1 type `=A1*B1`, then **Copy down ↓** 1 row. In C3 type `=SUM(C1:C2)/SUM(A1:A2)`. Expected: **0.956**. Set **Show as** to **Percent** for C3 (on a phone, **Show as** is below the keys, so scroll down to find it): **95.6%**.",
      "Now change B2 to `0.35`, so group B is wrong almost 2 times in 3. Expected: C3 becomes **0.926** (92.6%). The overall figure still looks high.",
      {lab:"practice", t:"Your turn 1: an overall accuracy that hides a group (practice sheet)"}
    ]},
    {h:"Report accuracy for each group", body:[
      "The fix is simple to say: report accuracy **for each group**, and for combinations of groups such as darker-skinned women. In R, this takes two short commands.",
      "R counts each TRUE as 1 and each FALSE as 0. So `mean()` of TRUE and FALSE values gives the share of TRUEs. For example, TRUE, TRUE, FALSE, TRUE gives (1 + 1 + 0 + 1) ÷ 4 = 0.75: right 75% of the time. `tapply()`, from Unit 8, does the same for each group separately."
    ]},
    {h:"Accuracy by group in R", body:[
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Open the R scratchpad and delete what is in the box. Copy the first block (12 invented test results: the group, and whether the system was correct), then type the two lines under it yourself and tap **▶ Run**.",
      {lab:"dl-scratch", t:"Open the R scratchpad (works on a phone). To come back, use your browser’s Back button."},
      {code:"faces <- read.csv(text = \"group,correct\nA,TRUE\nA,TRUE\nA,TRUE\nA,TRUE\nA,TRUE\nA,TRUE\nA,TRUE\nA,TRUE\nB,TRUE\nB,FALSE\nB,TRUE\nB,FALSE\")", lang:"r", label:"Copy this (12 test results)"},
      {code:"mean(faces$correct)\ntapply(faces$correct, faces$group, mean)", lang:"r", label:"Type this"},
      {code:"[1] 0.8333333\n  A   B \n1.0 0.5", lang:"txt", label:"Output"},
      "Overall, the system is right 83% of the time. By group, it is always right for A and right only half the time for B. The overall number is true, but it hides the group that the errors fall on."
    ]},
    {h:"Proxies: measuring the wrong thing", body:[
      "The second way bias gets in is through a **[[proxy-variable|proxy]]**: something measured in place of what you really care about. In the hook, the algorithm (Obermeyer and colleagues, *Science*, 2019) used past health spending as a proxy for health need. Spending also reflected unequal access to care. So the bias came in through the proxy, even though race wasn’t an input.",
      {fig:'<svg viewBox="0 0 340 400"><defs><marker id="u10a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="d-lup" x="10" y="8" width="320" height="62" rx="12" stroke-width="1.5"/><text x="170" y="32" text-anchor="middle">What we want to know</text><text class="s" x="170" y="54" text-anchor="middle">how much care each patient needs</text><path class="d-ink" d="M170 70 V 88" stroke-width="2" marker-end="url(#u10a5)"/><rect class="d-rose" x="10" y="92" width="320" height="78" rx="12" stroke-width="1.5"/><text x="170" y="116" text-anchor="middle">Unequal access to care</text><text class="s" x="170" y="138" text-anchor="middle">less was spent on some patients</text><text class="s" x="170" y="154" text-anchor="middle">who were just as ill</text><path class="d-ink" d="M170 170 V 188" stroke-width="2" marker-end="url(#u10a5)"/><rect class="d-gold" x="10" y="192" width="320" height="62" rx="12" stroke-width="1.5"/><text x="170" y="216" text-anchor="middle">What the data record (the proxy)</text><text class="s" x="170" y="238" text-anchor="middle">past spending on each patient’s care</text><path class="d-ink" d="M170 254 V 272" stroke-width="2" marker-end="url(#u10a5)"/><rect class="d-panel" x="10" y="276" width="320" height="94" rx="12" stroke-width="1.5"/><text x="170" y="300" text-anchor="middle">What the model learns</text><text class="s" x="170" y="322" text-anchor="middle">equally sick patients from the group</text><text class="s" x="170" y="338" text-anchor="middle">with less access get lower scores,</text><text class="s" x="170" y="354" text-anchor="middle">so fewer are offered extra help</text><text class="s" x="170" y="392" text-anchor="middle">The data were accurate. The proxy was unfair.</text></svg>', alt:"Four stacked boxes joined by arrows. What we want to know: how much care each patient needs. Unequal access to care: less was spent on some patients who were just as ill. What the data record, the proxy: past spending on each patient’s care. What the model learns: equally sick patients from the group with less access get lower scores, so fewer are offered extra help. A note says the data were accurate but the proxy was unfair.", cap:"How a proxy carries inequality into a model, based on Obermeyer et al. (2019). Removing race from the inputs doesn’t remove this kind of bias."},
      "Past decisions can act the same way. Reuters reported in 2018 that Amazon had dropped an experimental tool for sorting job applications. The tool marked down résumés that included the word “women’s”. It had learned from ten years of applications that came mostly from men."
    ]},
    {h:"Four safeguards", body:[
      "Good practice has four parts. Report accuracy for each group. Question every proxy: “what else does this measure reflect?” Test before and after a system is used. And give people a way to challenge an automated decision."
    ]},
    {h:"Who controls data about a community", body:[
      "**[[indigenous-data-sovereignty|Indigenous data sovereignty]]** is the right of Indigenous peoples to govern data about their communities, lands, languages and resources. For centuries, outsiders collected data about Indigenous peoples for their own purposes. These data often showed communities only through their problems. Networks such as Te Mana Raraunga (Māori data sovereignty, in Aotearoa New Zealand) helped build the field. So did the First Nations principles of OCAP® in Canada: ownership, control, access and possession.",
      "The **[[care-principles|CARE principles]]** were written to go alongside FAIR. They were drafted at an Indigenous-led workshop in Gaborone, Botswana, in November 2018. The Global Indigenous Data Alliance hosts them, and Carroll and colleagues described them in the *Data Science Journal* in 2020.",
      {table:[
        ["Principle","The core idea"],
        ["Collective benefit","Indigenous peoples should benefit from data about them"],
        ["Authority to control","Indigenous peoples’ rights to control their data are recognized and strengthened"],
        ["Responsibility","People who use Indigenous data must show how their use supports the community’s own decisions and benefit"],
        ["Ethics","Indigenous peoples’ rights and wellbeing come first at every stage"]
      ]},
      "FAIR is about **data**: can people and computers find and reuse them? CARE is about **people and purpose**: who benefits, and who decides? The CARE authors want data stewards (the people who look after data) to follow FAIR and CARE together. In practice that can mean agreements with a community before collecting, shared decisions about access, and sharing the benefits.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "A university team recorded stories told by elders of an Indigenous community, in the community’s language. A funder asks for the recordings to be shared openly. In your notes app, write two decisions the team could make that follow the CARE principles and still meet FAIR. A model answer is at the start of the next part."
    ]},
    {h:"The end of the Data Literacy track", body:[
      "**Answer to Your turn 3** (yours can differ): (1) Ask the community, through its own leaders, who may hear which recordings; some may be shared openly and others only within the community (Authority to control). (2) Publish a public description and a clear way to ask for access, so the collection is findable even where files are restricted (FAIR). Other good answers: return copies to the community, credit the elders by name if they wish, and agree how any benefits are shared.",
      {lead:"You have reached the end of Data Literacy. That is a real achievement."},
      "In the ten units before this one, you learned to read numbers critically, keep and clean tidy data, make honest charts, describe distributions, and reason about chance, samples and uncertainty. You learned to work in [[r-language|R]] and [[sql|SQL]]. In this unit you learned to find, judge, license, cite, share and question data. Those skills travel: to the news, to a club’s accounts, to a workplace dashboard, to a research project.",
      "A suggestion for keeping your skills alive: pick one question you care about. Find an open dataset that speaks to it. Judge it with the six questions and make one honest chart. Share it with a proper citation. Then ask who that dataset leaves out. Thank you for learning with us."
    ]}
   ],
   try:[
    {id:"t3u10-l10-x1", after:0, type:"number", q:"A system is tested on 800 photos from group A, with 98% correct, and 200 photos from group B, with 70% correct. What percentage of all 1,000 photos is correct?", answer:92.4, tol:0.05, unit:"%", why:"Group A: 800 × 0.98 = 784 correct. Group B: 200 × 0.70 = 140 correct. Together: (784 + 140) ÷ 1,000 = 924 ÷ 1,000 = **92.4%**.", wrongs:[
      {v:84, tol:0.05, why:"84 is the plain average of 98 and 70. The groups are different sizes, so each must be weighted by its number of photos."},
      {v:70, tol:0.05, why:"70% is group B’s accuracy. The question asks for all 1,000 photos together."}
    ], hint2:"Work out the number correct in each group, add them, then divide by 1,000."},
    {id:"t3u10-l5-x5", after:1, type:"mcq", q:"A company reports that its face analysis system is “97% accurate”. What does *Gender Shades* suggest asking?", options:[
      {t:"How accurate is it for each group, especially combinations such as darker-skinned women?", ok:true, why:"Right. An overall average can hide very large differences between groups, which is what the study found."},
      {t:"Nothing: 97% is high enough for any use.", why:"An average says nothing about who the 3% are, and errors may fall heavily on one group."},
      {t:"Whether the system was built by a large company.", why:"The study tested systems from major companies; their size didn’t prevent the gaps."},
      {t:"Whether it uses the newest kind of model.", why:"Newer models can still be biased. Testing by group is what shows it."}
    ]},
    {id:"t3u10-l5-x2", after:4, type:"mcq", q:"In the Obermeyer et al. (2019) study, race was not an input to the algorithm. How did racial bias still arise?", options:[
      {t:"The algorithm predicted health spending as a proxy for need, and less had been spent on equally sick Black patients.", ok:true, why:"Right. The proxy carried existing inequality in access to care into the scores."},
      {t:"The training data contained no Black patients.", why:"The data did include Black patients. The problem was what was measured, not who was missing."},
      {t:"The hospital staff entered the data incorrectly.", why:"Nothing suggests data-entry errors; the spending data were accurate. The choice of what to predict was the issue."},
      {t:"It can’t have: without race as an input, an algorithm can’t be racially biased.", why:"This is the misconception the study disproved. Bias can enter through proxies that are linked to group membership."}
    ]},
    {id:"t3u10-l5-x3", after:4, type:"sort", q:"Is each invented problem mainly about **who or what is counted**, or about **how an algorithm or measure works**?", buckets:["Who or what is counted","How an algorithm or measure works"], items:[
      {t:"A housing survey only asks about people with a fixed address", b:0, why:"People who are homeless are left out of the count completely: a coverage problem."},
      {t:"A hiring model marks down résumés containing the word “women’s”", b:1, why:"The model learned from past hiring decisions and now repeats them: a problem in how it works."},
      {t:"A form offers only two gender options", b:0, why:"The categories decide who can be counted accurately."},
      {t:"A loan model uses postal code, which closely tracks ethnicity in that city", b:1, why:"Postal code can act as a proxy, bringing in the effects of past segregation."},
      {t:"A city plans services using data from a smartphone app", b:0, why:"People without smartphones aren’t counted, so the data overrepresent some groups."},
      {t:"A school ranks students with a model trained on past grades from schools with unequal funding", b:1, why:"The model learns patterns shaped by past inequality, a historical bias in how it works."}
    ]},
    {id:"t3u10-l5-x7", after:4, type:"explain", q:"A health system’s algorithm used past spending on each patient’s care to decide who needed extra help. Explain how this could be biased against a group even though the group wasn’t an input to the model.", model:"Past spending was a proxy: something measured in place of what really mattered, health need. But spending also reflects access to care, and for patients with less access, less was spent even when they were just as ill. The model learned that lower spending meant lower need, so equally sick patients from the group with less access got lower scores and fewer were offered help. The data were accurate; the proxy was unfair. Questioning every proxy and reporting accuracy for each group can catch this.", points:["Identifies past spending as a proxy for health need", "Explains that spending reflects unequal access to care", "Shows how that carries into lower scores for equally sick patients", "Suggests a safeguard: question proxies or report results by group"]},
    {id:"t3u10-l5-x4", after:5, type:"mcq", q:"Which statement about FAIR and CARE is accurate?", options:[
      {t:"FAIR makes data reusable; CARE adds people and purpose.", ok:true, why:"Right. CARE means Indigenous peoples benefit from and keep authority over data about them, and the CARE authors want the two to be used together."},
      {t:"CARE replaces FAIR for all research data.", why:"CARE adds to FAIR; it doesn’t replace it."},
      {t:"CARE means Indigenous data must never be shared.", why:"CARE is about authority and benefit. Communities may choose to share widely, on conditions they set."},
      {t:"FAIR already requires community consent, so CARE adds nothing.", why:"FAIR is about whether data can be found and reused. It says nothing about who has authority over them."}
    ]}
   ],
   apply:{intro:"Close the track with a plan of your own. **Works on a phone.**", tasks:[
     {t:"Plan your own small data project (works on a phone, about 25 minutes)", how:["Write one question you care about.","Name an open dataset that could help, its license, and how you’d cite it.","Name one limitation, and one group the data might leave out or count wrongly.","If the data feed any kind of ranking or decision, name what is measured and what it stands in for. If they don’t, write “no proxy”.","**Example** (yours can be this short):\n**My question:** Has life expectancy in my country risen faster than in its neighbors since 2000? **Dataset:** World Bank indicator “Life expectancy at birth, total (years)” (SP.DYN.LE00.IN). **License and citation:** CC BY 4.0; World Bank. (n.d.). Life expectancy at birth, total (years) (Indicator SP.DYN.LE00.IN) [Data set]. Retrieved [date], from [link]. **A limitation:** some years are estimates, not counts. **Who might be missing:** groups with poor birth and death records, such as people in remote areas. **Any proxy:** no proxy; I only compare countries."], write:"My question… Dataset… License and citation… A limitation… Who might be missing… Any proxy…"}
   ], proof:"A one-paragraph plan for your own data project, with source, license, citation, limits and who might be missing."},
   read:[
    {book:"datafem", where:"Chapter 4, “What Gets Counted Counts”", note:"On categories and who is counted. Optional."}
   ]
  }
  ],
  checkpoint:["t3u10-q02","t3u10-q06","t3u10-q11","t3u10-q14","t3u10-q19","t3u10-q23","t3u10-q26","t3u10-q30","t3u10-q34","t3u10-q38","t3u10-q42","t3u10-q45"],
  cpBank:[
   {id:"t3u10-cp01", lesson:"t3u10-l1", level:1, q:"Nour is building a paid app about city parks. She finds four invented park datasets. Which one can she use without asking anyone?", options:[
     {t:"A PDF of park opening hours, “all rights reserved”", why:"Neither legally open (no license to reuse) nor technically open (a PDF isn’t easily machine readable)."},
     {t:"A CSV of park facilities, “for non-commercial use only”", why:"A non-commercial condition limits the purpose, so the data aren’t open, and a paid app is commercial use."},
     {t:"A CSV of park trees, under CC BY 4.0", ok:true, why:"CC BY allows any use, including commercial, as long as she credits the city, links the license and notes changes."},
     {t:"A CSV of playgrounds, “for personal use only”", why:"Personal-use terms forbid reuse in a product. Free to download isn’t the same as open."}]},
   {id:"t3u10-cp02", lesson:"t3u10-l6", level:2, q:"Joon finds a blog post with a table of literacy rates. Its footnote says “Source: World Bank”. He wants to use the figures in a published report. What is the best next step?", options:[
     {t:"Cite the blog post, since that is where he found the numbers", why:"The blog is a copy. Cite the original producer, after checking the figures and their terms there."},
     {t:"Find it on World Bank Open Data, check its license, cite it", ok:true, why:"Go upstream to the original home. World Bank data are usually CC BY 4.0, but the metadata can say otherwise."},
     {t:"Use the numbers freely, because World Bank data are always public domain", why:"Most World Bank data are under CC BY 4.0, which needs credit, and some third-party data have stricter terms."},
     {t:"Search Google Dataset Search and cite the search tool", why:"A search tool only points to datasets. Cite the dataset’s publisher, not the tool that found it."}]},
   {id:"t3u10-cp03", lesson:"t3u10-l2", level:1, q:"A city’s air-quality dataset comes from 12 sensors, all placed in the city center. What is this dataset most likely to miss?", options:[
     {t:"Pollution levels in neighborhoods that have no sensors", ok:true, why:"Sensor data cover only where sensors are. Places with none, often outer districts, go unmeasured."},
     {t:"Pollution levels in the city center", why:"The center is exactly where the sensors are, so it is well covered."},
     {t:"Changes from hour to hour", why:"Continuous measurement over time is a strength of sensors, not a gap."},
     {t:"Nothing, because sensors measure automatically", why:"Automatic doesn’t mean complete. Coverage depends on where sensors are placed, and faulty ones can miss readings."}]},
   {id:"t3u10-cp04", lesson:"t3u10-l7", level:2, q:"Report A says average household income rose 12% from 2016 to 2026. Report B, using the same survey, says it fell about 3%. What is the most likely explanation?", options:[
     {t:"One report must contain a calculation error", why:"Two honest figures can differ because of definitions. Check them before deciding one is wrong."},
     {t:"Report B used a smaller sample, so its result is random noise", why:"Both use the same survey. A gap this big in opposite directions points to a definition difference."},
     {t:"A is nominal (current prices); B is adjusted for inflation", ok:true, why:"Money can be in current prices or real terms. If prices rose faster than incomes, real income fell while nominal income rose."},
     {t:"Report B counted households and Report A counted people", why:"That could change levels, but it wouldn’t usually turn a 12% rise into a fall. Start with nominal versus real."}]},
   {id:"t3u10-cp05", lesson:"t3u10-l8", level:3, q:"In March, Dmitri downloaded monthly jobs figures from a statistics portal with no version numbers. In June a colleague downloads the same table and gets different figures for January. What explains this, and how should Dmitri cite his data?", options:[
     {t:"The portal was hacked; he should cite the version he trusts", why:"Provisional figures are routinely revised as more information arrives. That is normal and documented."},
     {t:"January was revised; cite the table and the retrieval date", ok:true, why:"For a live database without versions, the table and retrieval date pin down which state of the data he used."},
     {t:"His colleague made an error; nothing needs changing", why:"Revisions are common in official figures. Without a retrieval date, readers can’t tell which state he used."},
     {t:"The figures changed, so he should cite the concept DOI", why:"This portal has no DOIs. Concept DOIs belong to versioned repositories such as Zenodo, and point to the latest version."}]},
   {id:"t3u10-cp06", lesson:"t3u10-l3", level:1, q:"Yuki improves a trail-marker dataset licensed CC BY-SA 4.0 and wants to publish her improved version. What must she do?", options:[
     {t:"Nothing: once she has changed it, the data are hers", why:"Adapting data doesn’t remove the original license. Its conditions still apply to her version."},
     {t:"Ask the original creator for permission first", why:"The license already gives permission in advance, on stated conditions."},
     {t:"Publish it under CC BY-NC, so nobody profits from it", why:"Share-alike means the same or a compatible license. Adding a non-commercial condition breaks it."},
     {t:"Credit the source and share it under CC BY-SA too", ok:true, why:"BY means credit; SA (share-alike) means adapted data stay under the same or compatible terms."}]},
   {id:"t3u10-cp07", lesson:"t3u10-l3", level:2, q:"A blogger republishes a UK council’s data under the Open Government Licence v3.0, credits the council, and adds “Officially endorsed by the council”. Which part breaks the license?", options:[
     {t:"Republishing the data on a blog", why:"OGL v3.0 allows copying, adapting and publishing the information."},
     {t:"Crediting the council by name", why:"Acknowledging the source is required, not forbidden."},
     {t:"Claiming official endorsement", ok:true, why:"OGL v3.0 says you mustn’t suggest the provider endorses your use. Credit is required; endorsement claims aren’t allowed."},
     {t:"Using the data on a site with ads", why:"OGL v3.0 allows commercial use. Ads aren’t the problem here."}]},
   {id:"t3u10-cp08", lesson:"t3u10-l3", level:3, q:"Ines, a paid consultant, writes a report for a client. She uses rainfall data (CC0), a council’s road counts (UK OGL v3.0) and a survey table (CC BY-NC 4.0). Which source needs the owner’s permission?", options:[
     {t:"The rainfall data, because CC0 gives no permission to reuse", why:"CC0 waives the rights: anyone may use the data for any purpose, commercial included. Credit is kind but not required."},
     {t:"The road counts, because OGL v3.0 is only for public bodies", why:"OGL v3.0 lets anyone copy, adapt and use the information, commercially too, with the provider’s attribution statement."},
     {t:"The survey table, because a paid report is commercial use", ok:true, why:"Work done for payment, such as a consultant’s report, is commercial, and the NC term forbids that. She needs the owner’s permission or another source."},
     {t:"None: a report isn’t a product, so NC doesn’t apply", why:"NC is about the purpose, not the format. A report written for payment counts as commercial use."}]},
   {id:"t3u10-cp09", lesson:"t3u10-l4", level:2, q:"Which change mainly makes Leila’s shared dataset more **interoperable**?", options:[
     {t:"Writing dates as `2026-05-02` and using standard country codes", ok:true, why:"Interoperable means others’ tools can combine and read the data: open formats and standard codes such as ISO dates."},
     {t:"Getting a DOI from a repository", why:"A DOI mainly makes data findable (and citable). It doesn’t change how the data can be combined."},
     {t:"Adding a license file", why:"A license makes data reusable by stating what’s allowed. It doesn’t change formats or codes."},
     {t:"Keeping the description public while the files are restricted", why:"That supports accessibility: people can find out the data exist and how to request them."}]},
   {id:"t3u10-cp10", lesson:"t3u10-l5", level:2, q:"A city’s wellbeing survey offers only “male” and “female” for gender, and lets people check just one ethnicity. Which concern does this raise most directly?", options:[
     {t:"The survey will have too large a sample", why:"Sample size isn’t the issue. The categories decide who can be counted at all."},
     {t:"The answers won’t be machine readable", why:"Check boxes are easy for machines to read. The problem is who the boxes leave out."},
     {t:"Some people, like non-binary people, can’t be counted", ok:true, why:"People of mixed ethnicity are squeezed out too. Every form forces people into boxes. What can’t be recorded can’t be noticed, funded or fixed."},
     {t:"The data can’t then be shared under an open license", why:"Licensing is a separate question. The concern here is representation."}]},
   {id:"t3u10-cp11", lesson:"t3u10-l10", level:3, q:"Researchers mapped sacred sites together with an Indigenous community. Their journal asks for open data. What approach fits both FAIR and the CARE principles?", options:[
     {t:"Publish every exact location openly, because FAIR requires all data to be open", why:"FAIR doesn’t mean open. Data can be FAIR with controlled access and a public description."},
     {t:"Delete the data so nobody can misuse them", why:"That loses the community’s data too. Shared decisions about access are better than destruction."},
     {t:"Share the exact locations under CC BY-NC to protect the sites", why:"A license controls reuse rights, not harm. Anyone could still visit or disturb the sites."},
     {t:"Agree access with the community: open description, restricted locations", ok:true, why:"CARE gives the community authority to control; FAIR is met through public metadata and a clear access route."}]},
   {id:"t3u10-cp12", lesson:"t3u10-l10", level:3, q:"A school picks students for extra reading help by ranking them on how many library books they borrowed last year. What is the main ethical risk?", options:[
     {t:"Borrowing is a proxy shaped by access to books, so it can misjudge need", ok:true, why:"A proxy stands in for what you care about. Distance to a library or books at home affect borrowing, so some students are wrongly picked or missed."},
     {t:"Library records are administrative data, so they can’t be used for decisions", why:"Administrative data can be useful. The problem is what this measure stands in for."},
     {t:"The ranking uses too few students to be reliable", why:"The issue isn’t sample size. A biased proxy stays biased with any number of students."},
     {t:"There is no risk, because no personal characteristics such as ethnicity are used", why:"Bias can enter through a proxy even when protected characteristics aren’t inputs."}]},
  ],
  codex:[
   {id:"open-data-sources", title:"Finding open data", aka:["open data","Open Definition","data portals","where to find data","national statistics offices","dataset search"], tags:["data","open"],
    summary:"What makes data open, the main kinds of data sources around the world, and how to search for datasets and trace copies back to their source.",
    levels:{
     starter:[
      "**[[open-data|Open data]]** are data that anyone may use, change and share, for any purpose, with at most conditions such as “credit the source” or “keep it open”. Free to look at is not the same: a free download marked “non-commercial use only” isn’t open.",
      "To find data, first ask **who would have had to count this?**",
      {list:[
        "**National statistics offices** for official figures about one country (population, prices, jobs, health).",
        "**International organizations** (UN, World Bank, OECD, WHO) for figures you can compare across countries.",
        "**Government and city portals** for local data such as transport or budgets.",
        "**Research repositories** (Zenodo, Harvard Dataverse) for data behind studies."
      ]},
      {key:"Start at the producer. Treat copies on other sites as leads, and trace them back to the original."},
      "Free to view isn’t enough: check the **license** and whether you can download the **whole** dataset in a format a computer can read, such as CSV."
     ],
     builder:[
      "The **Open Definition 2.1** sets four requirements for an open work: an **open license** or public-domain status; **access** to the whole work at no more than a reasonable reproduction cost, preferably as a free download; **machine readability**; and an **open format** that at least one free, open-source tool can process. A license is open only if it allows use, redistribution (including sale), modification and use for any purpose, with no discrimination. Allowed conditions include attribution, share-alike and keeping notices.",
      {table:[
        ["Source","Examples"],
        ["National statistics offices","ONS (UK), Statistics Canada, IBGE (Brazil), INEGI (Mexico), Stats SA, Japan’s e-Stat; list at unstats.un.org/home/nso_sites"],
        ["International","UNdata, World Bank Open Data, OECD Data Explorer (formerly OECD.Stat), WHO Global Health Observatory, Eurostat"],
        ["Portals","data.europa.eu, national and city open data portals"],
        ["Research","Zenodo, Harvard Dataverse, Figshare, Dryad, subject archives"],
        ["Explainers","Our World in Data (credit it and the original provider)"]
      ]},
      "Search with the measure’s official name, the place and period, and words like “dataset” or “CSV”. Dataset search tools include Google Dataset Search (reads schema.org Dataset markup), DataCite Commons (datasets with DOIs) and re3data.org (a registry of repositories).",
      "Most portals let you filter by topic, publisher, format and license, and many offer an **API** so programs can fetch data directly. Look for an “About”, “Metadata” or “Methodology” link before you download, and note the date and version you used."
     ],
     pro:[
      "International databases are mostly **compilations**: national figures harmonized to common definitions. Where national data are missing or inconsistent, agencies publish **modeled estimates** (for example the UN IGME child mortality estimates shown by WHO and the World Bank). WHO notes that many Global Health Observatory figures are its own estimates and may differ from official national statistics. Cite which you used and why.",
      "Licenses vary within a single portal. World Bank data are CC BY 4.0 unless the indicator metadata says otherwise, and some third-party data may not be redistributed without the provider’s consent. Our World in Data licenses its own charts and data under CC BY, while third-party data stay under their providers’ terms.",
      "Community platforms such as Kaggle are excellent for practice, but the uploader sets the license and may lack the right to. A 2023 audit of dataset hosting sites (GitHub, Hugging Face, Papers with Code) by Longpre and colleagues found licenses omitted for over 70% of datasets, with error rates above 50% in the licenses shown. Always find the original publisher.",
      "Search tools index **descriptions**, not data. Google’s Dataset Search team has noted that publishers’ metadata can be incomplete, wrong or missing, and a common reason a dataset can’t be found is that its page has no markup at all. Absence from search isn’t absence from the world: check the producer’s site and catalog."
     ]
    },
    related:["judging-datasets","data-licences","citing-data","evaluating-sources"],
    read:[{book:"wlsf", where:"Background reading: Part III, Chapter 7 “Go Upstream to Find the Source”"}],
    sources:[{t:"Open Knowledge: Open Definition 2.1", url:"https://opendefinition.org/od/2.1/en/"},{t:"UN Statistics Division: national statistical offices’ websites", url:"https://unstats.un.org/home/nso_sites/"},{t:"WHO: About the Global Health Observatory", url:"https://www.who.int/data/gho/info/about-the-observatory"}], checked:"2026-11"},

   {id:"judging-datasets", title:"Judging a dataset", aka:["data quality","metadata","codebook","data provenance","evaluating data","fitness for use"], tags:["data","critical thinking"],
    summary:"Six questions to ask any dataset before you trust it: who made it, how, with what definitions, covering whom, how it has changed, and on what terms.",
    levels:{
     starter:[
      "A dataset is like a dish: to trust it, you want the recipe. Before you use one, ask six questions:",
      {ol:[
        "Who made it, and why?",
        "How was it collected?",
        "What do its words and codes mean?",
        "Who and what is covered, and who is missing?",
        "Is it current, and has it been revised?",
        "May I use it, and how do I credit it?"
      ]},
      "The answers are in the **metadata** (data about the data), the methods notes and the **codebook** or data dictionary. If you can’t find an answer, that is itself a warning.",
      {key:"When two sources disagree, compare their definitions, methods and dates before deciding one is wrong."},
      "Purpose matters: an organization that benefits from a result has reasons to choose definitions or samples carefully, which is a reason to read its methods, not to dismiss it."
     ],
     builder:[
      {table:[
        ["Method","Watch for"],
        ["Census","Undercounts of hard-to-reach groups; long gaps between counts"],
        ["Sample survey","Sampling error, nonresponse, small groups too few to report"],
        ["Administrative records","Only people who use or reach the service; changes in recording rules"],
        ["Sensors","Faulty or badly placed devices; places with none"],
        ["Modeled estimates","Model assumptions; revisions as new data arrive"]
      ]},
      "**Definitions decide numbers.** Under the ILO definition, unemployed people are without work, available, and actively looking, so someone who has stopped looking is outside the labor force. A city’s population depends on whether you mean the municipality, the built-up area or the metropolitan region. Money may be nominal or real, local or converted, total or per person.",
      "**Missing values** must be coded distinctly (blank, `NA` or a documented code), never as `0`, or averages are wrong. **Breaks in series** occur when methods change; don’t draw a trend straight across one.",
      "**Copies lose context.** A figure on a community site or in an article is usually a copy. Go back to the producer for the definitions, footnotes and version.",
      "**Sample size and small groups.** A survey of thousands may have only a few dozen people in a small region or group, so estimates for them are uncertain; good producers say when a figure is too unreliable to publish."
     ],
     pro:[
      "Statistics offices publish quality frameworks and reports that describe dimensions such as relevance, accuracy, timeliness, coherence and comparability for each series; read them for anything you’ll rely on heavily.",
      "**Revisions** are normal and documented. Early estimates (of GDP, for example) are revised as fuller data arrive, and population series are re-based after each census. Save the version or download date, and when you compare a new release with an old figure, compare like with like: the same vintage, or the revised series throughout.",
      "**Copies lose context.** Microdata need their codebook; office tables add definitions and margins of error; international databases harmonize and sometimes re-estimate; community copies often drop notes and licenses. Use the level that answers your question, and go upstream for definitions.",
      "**Coverage gaps are rarely random.** People without fixed addresses, in institutions, in informal work, or in conflict-affected areas are commonly undercounted, and they’re often the people a policy most affects. State gaps explicitly and, where possible, triangulate with other sources (a victimization survey alongside recorded crime; a household survey alongside registers).",
      "Write down the answers to the six questions as a short “fitness for use” note in your project’s README: what the data are good for, what they aren’t, and the version you used. Reviewers and future you will thank you."
     ]
    },
    related:["open-data-sources","data-dictionaries","missing-values","survey-sampling","crime-statistics"],
    read:[{book:"ostat", where:"Chapter 1, Section 1.2 “Data, Sampling, and Variation in Data and Sampling”"}],
    sources:[{t:"WHO: About the Global Health Observatory (on estimates differing from national figures)", url:"https://www.who.int/data/gho/info/about-the-observatory"},{t:"OpenStax Introductory Statistics 2e, 1.2 Data, Sampling, and Variation in Data and Sampling", url:"https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling"}], checked:"2026-11"},

   {id:"data-licences", title:"Licenses for data", aka:["data license","data licence","CC0","CC BY","ODbL","Open Government Licence","OGL","database right","PDDL","ODC-By"], tags:["data","open","copyright"],
    summary:"Why data need licenses, what the common open data licenses require, and what to do when data have restrictive terms or none.",
    levels:{
     starter:[
      "A **[[data-licence|data license]]** is permission, given in advance, to reuse data on stated conditions. Without one, you can’t be sure what’s allowed.",
      {table:[
        ["License","You must"],
        ["CC0, PDDL","Nothing (credit is still good practice)"],
        ["CC BY 4.0, ODC-By","Credit the source and link the license"],
        ["CC BY-SA 4.0, ODbL","Credit, and share adapted data under the same terms"],
        ["UK OGL v3.0","Include the provider’s attribution statement"]
      ]},
      "Licenses with **non-commercial (NC)** or **no-derivatives (ND)** conditions are not open data. **No license** doesn’t mean free to use: check the source or ask.",
      {key:"Read the license on the dataset itself. One portal can use several."},
      "Some data are restricted for good reasons, such as survey microdata available only to registered researchers who promise not to identify anyone. That’s data protection working, not a license error."
     ],
     builder:[
      "**Why licenses matter for facts.** Individual facts usually aren’t protected by copyright (in the US, *Feist v. Rural*, 1991), but original selections and arrangements can be, and the EU and UK have a separate **[[database-right|database right]]** protecting substantial investment in obtaining, verifying or presenting a database’s contents. CC BY 4.0 and the ODbL cover database rights explicitly.",
      "**CC BY 4.0** asks you to credit the creator, give the license and a link, and indicate if you changed the material (see {{attribution-tasl}}).",
      "**ODbL 1.0**: if you publicly use an **adapted database**, offer it under the ODbL or a compatible license and provide the database or a file of your changes. A **produced work** (a map image, a chart) needn’t be ODbL, but must carry a notice that names the database and says it is made available under the Open Database License (ODbL). OpenStreetMap uses the ODbL.",
      "**UK OGL v3.0**: copy, adapt and exploit commercially; acknowledge the source with the provider’s statement, or “Contains public sector information licensed under the Open Government Licence v3.0.”",
      "**CC0** and the **PDDL** waive rights as far as the law allows, so you may use the data without conditions; in research you still cite the data you used, because citation is about honesty, not permission."
     ],
     pro:[
      "The OGL v3.0 **does not cover** personal data, information not accessed by publication or disclosure under information access law, logos and crests, military insignia, third-party rights, other intellectual property such as trademarks, or identity documents. It forbids implying endorsement, and states that it is compatible with CC BY 4.0 and ODC-By: complying with either satisfies the OGL when information is adapted and relicensed under them.",
      "Other government licenses on Open Knowledge’s conformant list include the **Open Government Licence – Canada 2.0**, **Data licence Germany – attribution – version 2.0**, and Taiwan’s **Open Government Data License 1.0**. France’s **Licence Ouverte 2.0** (credit the source, at least the licensor’s name, and the date of last update) is open in substance, with attribution only, but it isn’t on that list (checked November 2026). Open Knowledge recommends reusable licenses (CC0, PDDL, CC BY 4.0, ODC-By, CC BY-SA 4.0, ODbL) over organization-specific ones for new data.",
      "**Share-alike compatibility** is a common trap: ODbL and CC BY-SA aren’t simply interchangeable, so mixing share-alike sources may need care. Attribution-only and public-domain data combine easily.",
      "Restricted data are often legitimately restricted: survey microdata under end-user licenses (no re-identification, no redistribution), health data in secure environments. These are **not open**, but may be accessible for research. Licenses control reuse rights; they’re not a privacy tool.",
      "When combining sources, keep a short table of each source, its license and its attribution text; it makes the final credits easy and shows you where share-alike applies."
     ]
    },
    related:["creative-commons","copyright-basics","attribution-tasl","open-data-sources","citing-data"],
    sources:[{t:"Open Knowledge: Conformant licenses", url:"https://opendefinition.org/licenses/"},{t:"The National Archives: Open Government Licence v3.0", url:"https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"},{t:"Open Data Commons: Open Database License (ODbL) v1.0", url:"https://opendatacommons.org/licenses/odbl/1-0/"}], checked:"2026-11"},

   {id:"citing-data", title:"Citing datasets", aka:["data citation","DataCite","dataset DOI","version DOI","concept DOI","data availability statement"], tags:["data","citation","research"],
    summary:"How to cite a dataset so readers can find exactly what you used: creator, year, title, version, publisher, type and a persistent identifier.",
    levels:{
     starter:[
      "Citing data gives credit to the people who made it and lets readers find **exactly** the data you used.",
      "**[[datacite|DataCite]]**, which registers DOIs for datasets, suggests this order:",
      {ex:"Creator (PublicationYear): Title. Version. Publisher. (resourceTypeGeneral). Identifier", mono:true},
      "Write the DOI as a link: `https://doi.org/…`. Your style guide (APA, MLA, Chicago) decides punctuation; APA puts “[Data set]” after the title and the version in parentheses.",
      {key:"Cite the publisher of the data, not the search tool that found them."},
      "A good data citation answers: **who** made the data, **when** (the year of the version you used), **what** (the title and version), **where** it’s published (the repository or organization), and a **persistent link** such as a DOI.",
      "If the data change over time and have no version number, add the date you retrieved them."
     ],
     builder:[
      "DataCite’s mandatory metadata properties are Identifier, Creator, Title, Publisher, PublicationYear and ResourceType; its preferred citation uses them, adding Version where relevant. Its own example:",
      {ex:"Irino, T; Tada, R (2009): Chemical and mineral compositions of sediments from ODP Site 127-797. V. 2.1. Geological Institute, University of Tokyo. (dataset). https://doi.org/10.1594/PANGAEA.726855", mono:true},
      "**APA 7th edition**: the date is the publication year of the version used; the title is in italics, followed by any identifier and version in parentheses and a flexible bracketed description such as “[Data set]” or “[Data set and code book]”; then the publisher and DOI or URL.",
      "**Versions.** Zenodo gives each version its own DOI and a concept DOI for all versions, which resolves to the latest. Cite the version DOI for an analysis.",
      "**Changing data without versions**: give the table or indicator name and code and the date you retrieved them. **Aggregators**: credit the aggregator and the original producer.",
      "**Example in APA style** (title in italics in a real list): Irino, T., & Tada, R. (2009). Chemical and mineral compositions of sediments from ODP Site 127-797 (Version 2.1) [Data set]. Geological Institute, University of Tokyo. https://doi.org/10.1594/PANGAEA.726855",
      "Use the repository’s “Cite this” box as a starting point, then check that it includes the version and shows the DOI as a link."
     ],
     pro:[
      "The Joint Declaration of Data Citation Principles (FORCE11, 2014) asks that data be treated as citable research products, cited with persistent identifiers, with enough specificity to verify claims. In practice that means citing the **exact version or subset** and, for dynamic databases, recording the query or extraction date.",
      "DataCite suggests tracking major.minor versions and registering a new identifier for a major version change; Zenodo instead issues a new DOI whenever files change, while metadata edits don’t create a version. Zenodo deliberately avoids “.v1”-style DOI suffixes and links versions through metadata.",
      "If a resource has no standard publication year, DataCite recommends using the date preferred for citation. If you show a DOI in its original form rather than as a link, prefix it with `doi:`.",
      "Many journals require a **data availability statement** saying where the data are, under what conditions, and their DOI, or why they can’t be shared. Put the dataset in the reference list too, so it is counted as a citation, and give your own datasets a “Cite as” line in the README so others cite them consistently.",
      "For a subset or a query result from a large database, say how you selected it (the table, filters or indicator codes) so someone else can rebuild the same subset."
     ]
    },
    related:["doi-identifiers","citation-styles","fair-data","data-licences"],
    sources:[{t:"DataCite Metadata Schema documentation: Citation", url:"https://datacite-metadata-schema.readthedocs.io/en/4.7/introduction/citation/"},{t:"APA Style: Data set references", url:"https://apastyle.apa.org/style-grammar-guidelines/references/examples/data-set-references"},{t:"Zenodo: DOI versioning", url:"https://zenodo.org/help/versioning"}], checked:"2026-11"},

   {id:"fair-data", title:"FAIR data in practice", aka:["FAIR","data sharing","data repository","README","persistent identifier","metadata standard","re3data"], tags:["data","research","open"],
    summary:"Practical steps that make your own data findable, accessible, interoperable and reusable: repositories, identifiers, open formats, READMEs, data dictionaries and licenses.",
    levels:{
     starter:[
      "The **[[fair-principles|FAIR principles]]** (see also {{data-management-plan}}) describe data others can Find, Access, combine (Interoperable) and Reuse. In practice:",
      {list:[
        "**Deposit** the data in a repository that gives a DOI.",
        "Save tables as **CSV** (UTF-8) as well as any program-specific format.",
        "Add a **README** (what, who, how, when, license, how to cite) and a **data dictionary** (every column explained).",
        "Choose a **license**: CC BY 4.0 or CC0 are common for data."
      ]},
      {key:"FAIR doesn’t mean open. Sensitive data can be FAIR with a public description and controlled access."},
      "Think of a stranger opening your folder in ten years with no way to ask you anything. Everything they need, from what each column means to how they may reuse the data, should be inside, and the folder should be kept somewhere that will still exist."
     ],
     builder:[
      "**Where to deposit**: a subject repository your field uses (for example a national social science archive such as the UK Data Service, ICPSR, GESIS or the Australian Data Archive), then your institution’s repository, then a generalist one (Zenodo, Harvard Dataverse, Figshare, Dryad, OSF). re3data.org lists repositories by subject.",
      "**[[persistent-identifier|Persistent identifiers]]**: a DOI for the dataset, an ORCID iD for each creator ({{orcid}}), and a ROR ID for organizations. A personal website or cloud folder offers none of these, and its links break.",
      "**[[metadata-standard|Metadata standards]]** make descriptions machine-readable: DataCite (general), DDI (social science surveys), Darwin Core (biodiversity), Dublin Core and schema.org Dataset (general; what Google Dataset Search reads).",
      "**Interoperability** also means standard codes: ISO dates, ISO country codes, SI units, and documented missing-value codes.",
      "**A README** should cover: title and version; creators (with ORCID iDs); a description; methods (how, when, where); a file list; missing-value codes; the license; how to cite; contact; and a change log.",
      "**A data dictionary** lists every column with its meaning, type, units, allowed values or codes, and missing-value codes (see {{data-dictionaries}}).",
      "Use versioned file names (`survey_2026_v1-1.csv`), never “final_FINAL2”. Keep a short change log in the README so reusers know what each version fixed, and publish a new version rather than silently replacing files."
     ],
     pro:[
      "From the generalist repository comparison chart (version 3, May 2023): Zenodo, free, 50 GB per dataset with higher limits on request, a DOI per version plus a concept DOI; Harvard Dataverse, free to researchers worldwide up to 1 TB, default license CC0, version comparison; Dryad, full curation, CC0 only, a one-time fee unless covered by a member institution, publisher or funder; Figshare, free accounts with storage limits; OSF, free, with storage limits per project. Policies change: check current terms before choosing.",
      "Zenodo stores only changed files in new versions, so fixing a README in a large dataset doesn’t duplicate the data. It can archive GitHub releases automatically, giving code a DOI alongside the data it analyzes.",
      "Curated repositories check documentation and formats, and often accept only CC0 to make reuse frictionless. Generalists accept almost anything, which puts the quality burden on you: a clear README, a data dictionary, a change log and versioned file names.",
      "Funders increasingly require sharing plans (see {{data-management-plan}}), and journals require data availability statements. Plan the package from the start of a project, not the week before submission.",
      "Machine-actionability, the distinctive emphasis of the original FAIR paper, means repository metadata and standard vocabularies matter as much as the files. Fill in the repository’s structured fields fully rather than putting everything in a free-text description."
     ]
    },
    related:["data-management-plan","sharing-your-data","citing-data","data-dictionaries","tidy-data-principles"],
    read:[{book:"dcss", where:"Data Organization in Spreadsheets for Social Scientists → “Metadata”"}],
    sources:[{t:"Research Data Alliance: Generalist Repository Comparison Chart (version 3)", url:"https://www.rd-alliance.org/wp-content/uploads/2024/03/Generalist20Repository20Comparison20Chart_version203.0-2.pdf"},{t:"OpenAIRE: Zenodo", url:"https://www.openaire.eu/zenodo/"},{t:"Zenodo: DOI versioning", url:"https://zenodo.org/help/versioning"}], checked:"2026-11"},

   {id:"sharing-your-data", title:"Sharing data about people safely", aka:["re-identification","de-identification","controlled access","disclosure control","safe data sharing"], tags:["data","privacy","research"],
    summary:"How consent, de-identification and access levels decide how openly data about people can be shared, and why removing names isn’t enough.",
    levels:{
     starter:[
      "Data about people can hurt them if shared carelessly. Before sharing, work through four steps:",
      {ol:[
        "Check what people **agreed to** and what the law allows.",
        "Remove **direct identifiers** (names, contacts, ID numbers, faces, voices).",
        "Reduce **indirect identifiers** (exact age, small places, rare jobs, dates, free text).",
        "Pick the **access level**: open, open with less detail, controlled access, or description only."
      ]},
      "For the definitions of personal, pseudonymized and anonymized data, see {{anonymisation}}.",
      {key:"As open as possible, as closed as necessary."},
      "Removing names isn’t enough. Ordinary details such as exact age, a small town and a job can point straight to one person, especially in a small community.",
      "If data can’t be shared openly, you can still publish a public description and explain how others can request access."
     ],
     builder:[
      "**Why names aren’t enough.** Combinations of ordinary details single people out. Rocher, Hendrickx and de Montjoye (2019) estimated that 99.98% of Americans would be correctly re-identified in any dataset using 15 demographic attributes. Small communities make it easier still.",
      "**Reducing risk**: age bands instead of exact ages; larger areas instead of streets; broad job groups; removing or editing free text; dropping dates of events; suppressing or combining very small counts in tables.",
      "**Access levels**: archives such as national social science data services typically offer several tiers, for example open data, safeguarded data (registered users who agree to conditions) and controlled or secure access (approved researchers working in a protected environment). Every level is FAIR if the description is public and the route is clear.",
      "**Consent comes first.** If participants were told only the team would see their data, a journal’s policy can’t override that; explain the restriction in a data availability statement.",
      "**Before you share, test it.** Ask: could a participant’s colleague, neighbor or relative recognize them from this file? Look especially at rare combinations, very small groups and free-text answers.",
      "**Keep the key separate.** The file linking codes to real people, and signed consent forms, stay in secure storage and never go in a shared package."
     ],
     pro:[
      "Disclosure risk depends on what an intruder could link the data to. Statistical agencies use **statistical disclosure control**: suppressing small cells, rounding, swapping records and adding noise. The US Census Bureau used a formal method called **differential privacy** for the 2020 Census, adding calibrated noise to published statistics; the trade-off between privacy and accuracy for small areas was widely debated.",
      "Qualitative data are hardest: a story can identify its teller. Options include editing details with the participant’s agreement, sharing only extracts, or controlled access.",
      "Sensitive non-personal data need care too: biodiversity and heritage databases often blur locations of threatened species, archaeological sites and sacred places. Data about a community may require that community’s say, beyond individual consent (see {{data-power}}).",
      "Licenses are not privacy tools. A non-commercial license doesn’t stop anyone reading a file. Protect people through de-identification and access controls; then license what you share openly as CC BY or CC0.",
      "Context decides identifiability: the same file may be effectively anonymous for a recipient bound by a strict agreement and identifiable for someone holding linked data. That’s why many archives combine de-identification with user agreements and, for the most detailed data, secure environments where outputs are checked before they leave.",
      "Document what you did to reduce risk (which variables were banded, suppressed or removed) in the README, so reusers understand the limits of the shared version."
     ]
    },
    related:["anonymisation","research-data-protection","fair-data","data-ethics"],
    read:[{book:"bhatt", where:"Chapter 16, “Research Ethics”"}],
    sources:[{t:"Rocher, Hendrickx & de Montjoye (2019), Nature Communications 10:3069 (PubMed Central)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6650473"},{t:"UKRI Medical Research Council: identifiability, anonymization and pseudonymization", url:"https://www.ukri.org/wp-content/uploads/2021/11/MRC-291121-GDPR-Identifiability-Anonymisation-Pseudonymisation.pdf"}], checked:"2026-11"},

   {id:"data-ethics", title:"Data ethics and Data Feminism", aka:["data ethics","Data Feminism","D’Ignazio and Klein","data justice","seven principles"], tags:["data","ethics"],
    summary:"Data ethics as questions of power, benefit and harm, and the seven principles of D’Ignazio and Klein’s Data Feminism.",
    levels:{
     starter:[
      "**[[data-ethics-term|Data ethics]]** asks what is right and fair in how data are collected, analyzed, shared and used. It includes privacy, but also: who decided what to count, who benefits, who could be harmed, and who gets a say.",
      "*Data Feminism* (Catherine D’Ignazio and Lauren F. Klein, MIT Press, 2020; free online) offers seven principles:",
      {ol:["Examine power","Challenge power","Elevate emotion and embodiment","Rethink binaries and hierarchies","Embrace pluralism","Consider context","Make labor visible"]},
      {key:"Data are made by people, in a context of unequal power. Ethical work makes that visible and acts on it."},
      "Ethical questions arise at every stage: deciding what to collect, choosing categories, analyzing, sharing and using the results. You don’t need to be an ethicist to ask them."
     ],
     builder:[
      "The book describes data feminism as a way of thinking about data, both what they can do and where they fall short, that draws on people’s direct experience, a commitment to action, and intersectional feminist thought. Intersectional means attending to how race, class, gender, disability and other forms of power combine.",
      {table:[
        ["Chapter","Principle"],
        ["1 The Power Chapter","Examine power"],
        ["2 Collect, Analyze, Imagine, Teach","Challenge power"],
        ["3 On Rational, Scientific, Objective Viewpoints…","Elevate emotion and embodiment"],
        ["4 “What Gets Counted Counts”","Rethink binaries and hierarchies"],
        ["5 Unicorns, Janitors, Ninjas, Wizards, and Rock Stars","Embrace pluralism"],
        ["6 The Numbers Don’t Speak for Themselves","Consider context"],
        ["7 Show Your Work","Make labor visible"]
      ]},
      "Chapter 1 uses examples such as Serena Williams drawing attention to US maternal mortality data, Mimi Onuoha’s *Library of Missing Datasets* and María Salguero’s map of femicides in Mexico.",
      "The principles are tools for questioning any project, not a checklist to check. For example, “consider context” asks how and by whom data were collected before you interpret them; “make labor visible” asks you to credit the field workers, cleaners and annotators behind the data.",
      "The book is written for anyone who works with data, not only for feminists or scholars, and its examples range from health and policing to maps and machine learning."
     ],
     pro:[
      "The book introduces concepts that are useful well beyond it: the **matrix of domination** (how intersecting systems of power uphold privilege for dominant groups), and **privilege hazard**, the way those in the most privileged positions are often poorly placed to notice oppression, which matters when such groups dominate data teams.",
      "**[[data-justice|Data justice]]** frames the same concerns at the level of systems: how data-driven decisions distribute visibility, benefits and harms, especially for groups with less power.",
      "**License note:** the open-access edition can be read free online under a Creative Commons license. Check the notice on the book’s site for the exact terms before you reuse more than a quotation; quote it as you would any book.",
      "Practical habits: name limitations and choices in your methods or README; disaggregate results by group; involve the people represented in design and interpretation; credit everyone whose labor produced the data; and ask whether you could explain the use to the people it describes.",
      "Read critically, too: the book is one influential framework among several, and its principles are meant to be argued with and adapted to your field and community. Ethics review boards (see {{ethics-review}}) focus on research participants; data ethics also covers uses outside formal research, such as public-sector analytics and company products, where no review may happen unless someone asks for it."
     ]
    },
    related:["data-power","sharing-your-data","research-ethics","belmont-principles"],
    read:[{book:"datafem", where:"Introduction, “Why Data Science Needs Feminism”"}],
    sources:[{t:"D’Ignazio & Klein, Data Feminism (MIT Press open edition)", url:"https://data-feminism.mitpress.mit.edu/"},{t:"MIT Press Direct: Data Feminism (DOI 10.7551/mitpress/11805.001.0001)", url:"https://doi.org/10.7551/mitpress/11805.001.0001"}], checked:"2026-11"},

   {id:"data-power", title:"Who is counted: bias, proxies and Indigenous data sovereignty", aka:["algorithmic bias","proxy variable","Gender Shades","CARE principles","Indigenous data sovereignty","OCAP","who gets counted"], tags:["data","ethics","algorithms"],
    summary:"How choices about counting, categories and proxies create unfair data and algorithms, with documented examples, and how the CARE principles give communities authority over data about them.",
    levels:{
     starter:[
      "What gets counted gets noticed. People left out of data (no fixed address, no smartphone, a language not offered, a category that doesn’t fit) are often left out of decisions too.",
      "Algorithms learn from data, so they can repeat unfairness. **[[algorithmic-bias|Algorithmic bias]]** means a system gives systematically worse results for some groups.",
      "The **[[care-principles|CARE principles]]** (Collective benefit, Authority to control, Responsibility, Ethics) say Indigenous peoples should benefit from, and have authority over, data about them. They complement FAIR.",
      {key:"Ask who is missing, what stands in for what you care about, and who decides."},
      "A **proxy** is something measured in place of what you really care about, such as spending in place of health need. If the proxy reflects past inequality, a model built on it will too."
     ],
     builder:[
      "**Gender Shades** (Buolamwini & Gebru, 2018) tested three commercial gender classification systems: darker-skinned women were the most misclassified group, with error rates up to 34.7%, against a maximum of 0.8% for lighter-skinned men. An overall accuracy figure hid the gap; the study also found that common benchmark photo sets were mostly lighter-skinned faces.",
      "**Proxies** (Obermeyer et al., *Science*, 2019): a widely used health algorithm predicted health costs rather than illness. At the same risk score, Black patients were considerably sicker; remedying this would raise the share of Black patients receiving extra help from 17.7% to 46.5%.",
      "**Categories**: the 2021 Census in England and Wales was the first there with voluntary questions on sexual orientation and gender identity (ages 16+). In 2024 the UK statistics regulator reclassified the gender identity estimates as “official statistics in development”, partly over concerns that some people misunderstood the question.",
      "**CARE** was drafted at an Indigenous-led workshop in Gaborone, Botswana (November 2018, International Data Week), is hosted by the Global Indigenous Data Alliance, and was described by Carroll and colleagues in the *Data Science Journal* (2020).",
      "**Who is counted.** People without fixed addresses, without smartphones, who don’t read the survey language, or whose identity doesn’t fit the categories offered are often missing or miscounted. Communities sometimes collect their own data to fill such gaps, as María Salguero did by mapping femicides in Mexico.",
      "**Report by group.** An overall accuracy figure can hide large differences; reporting results for each group, and combinations of groups, reveals them."
     ],
     pro:[
      "Common sources of algorithmic bias: unrepresentative training data; labels that encode past decisions (historical bias); proxies correlated with group membership (postal code, spending); aggregate metrics that hide subgroup failures; and feedback loops where a model’s outputs shape its future training data. Removing a protected attribute rarely removes bias that arrives through proxies.",
      "Mitigation is socio-technical: define the target carefully, audit performance per group (and per intersection), document datasets and models, involve affected communities, and provide routes to contest decisions.",
      "**Indigenous data sovereignty** predates CARE: Canada’s First Nations principles of OCAP® (ownership, control, access, possession) date from the 1990s, and networks such as Te Mana Raraunga (Māori data sovereignty) and others in Australia and the US shaped CARE. The CARE authors call for stewards to follow FAIR and CARE together: people- and purpose-oriented governance alongside data-oriented FAIR. Practical tools include community data agreements and the Local Contexts Traditional Knowledge and Biocultural Labels.",
      "Being counted can also be dangerous: registers by ethnicity, religion or status have been used for persecution. Confidentiality of individual records and data minimization are part of fair counting.",
      "Reuters reported in 2018 that Amazon had abandoned an experimental résumé-screening tool after finding it marked down résumés containing the word “women’s”, having learned from a decade of mostly male applicants: another case of historical bias in labels."
     ]
    },
    related:["data-ethics","sharing-your-data","data-management-plan"],
    sources:[{t:"Buolamwini & Gebru (2018), Gender Shades, PMLR 81", url:"https://proceedings.mlr.press/v81/buolamwini18a.html"},{t:"Obermeyer et al. (2019), Science 366(6464):447–453 (PubMed)", url:"https://pubmed.ncbi.nlm.nih.gov/31649194/"},{t:"Carroll et al. (2020), The CARE Principles for Indigenous Data Governance, Data Science Journal 19:43", url:"https://doi.org/10.5334/dsj-2020-043"}], checked:"2026-11"}
  ],
  terms:[
   {id:"machine-readable", term:"Machine readable", def:"Data that a program can read value by value, such as a CSV file. A scanned page or a photo of a table isn’t machine readable.", codex:"open-data-sources"},
   {id:"modeled-estimate", term:"Modeled estimate", def:"A figure worked out with a statistical model that combines several sources, often to fill gaps where direct counts are missing.", codex:"judging-datasets"},
   {id:"microdata", term:"Microdata", def:"Data with one row per person or household, such as each survey respondent’s answers. Often shared only under a user agreement.", codex:"judging-datasets"},
   {id:"break-in-series", term:"Break in the series", def:"A jump in a series of figures caused by a change in method or definition, not by a real change in the world.", codex:"judging-datasets"},
   {id:"version-doi", term:"Version DOI", def:"A DOI for one particular version of a dataset. Cite it when you analyzed that version.", codex:"citing-data"},
   {id:"direct-identifier", term:"Direct identifier", def:"A detail that points to one person by itself, such as a name, email address, phone number or ID number.", codex:"sharing-your-data"},
   {id:"indirect-identifier", term:"Indirect identifier", def:"A detail that doesn’t identify anyone alone but can in combination with others, such as exact age, a small area or a rare job.", codex:"sharing-your-data"},
   {id:"controlled-access", term:"Controlled access", def:"A way of sharing data in which an archive keeps them and lets in only approved users who sign an agreement.", codex:"sharing-your-data"},
   {id:"data-availability-statement", term:"Data availability statement", def:"A short note in a report or article saying where its data can be found, or why they can’t be shared and how to ask for access.", codex:"sharing-your-data"},
   {id:"open-data", term:"Open data", def:"Data that anyone may freely access, use, change and share for any purpose, with at most conditions such as crediting the source or keeping it open.", codex:"open-data-sources"},
   {id:"open-definition", term:"Open Definition", def:"Open Knowledge’s standard (version 2.1) for what “open” means: an open license, access to the whole work, machine readability and an open format.", codex:"open-data-sources"},
   {id:"data-portal", term:"Data portal", def:"A website that catalogs many datasets, often from many departments of a government or city, with search, descriptions and downloads.", codex:"open-data-sources"},
   {id:"national-statistics-office", term:"National statistics office", def:"The government body that produces a country’s official statistics, such as the census, labor force surveys and price indexes.", codex:"open-data-sources"},
   {id:"data-licence", term:"Data license", def:"Permission, given in advance, to reuse a dataset on stated conditions, such as crediting the source.", codex:"data-licences"},
   {id:"database-right", term:"Database right", def:"A legal right in the EU and UK, separate from copyright, protecting databases that took substantial investment to obtain, check or present.", codex:"data-licences"},
   {id:"odbl", term:"ODbL (Open Database License)", def:"An open, share-alike license for databases: credit the source, and share adapted databases you publicly use under the same license. Used by OpenStreetMap.", codex:"data-licences"},
   {id:"open-government-licence", term:"Open Government Licence (UK)", def:"The UK public sector’s open license (v3.0): reuse freely, including commercially, if you include the provider’s attribution statement. It doesn’t cover personal data.", codex:"data-licences"},
   {id:"datacite", term:"DataCite", def:"A non-profit organization that registers DOIs for datasets and other research outputs, and maintains the metadata standard behind them.", codex:"citing-data"},
   {id:"data-citation", term:"Data citation", def:"A reference to a dataset, with creator, year, title, version, publisher and a persistent identifier, so readers can find exactly the data used.", codex:"citing-data"},
   {id:"concept-doi", term:"Concept DOI", def:"On Zenodo, a DOI that stands for all versions of a record and resolves to the latest one. Each version also has its own DOI.", codex:"citing-data"},
   {id:"persistent-identifier", term:"Persistent identifier", def:"A long-lasting reference to something, such as a DOI for a dataset or an ORCID iD for a person, that keeps working even if web addresses change.", codex:"fair-data"},
   {id:"data-repository", term:"Data repository", def:"A service that stores datasets for the long term, describes them with metadata and usually gives each one a DOI, such as Zenodo or a national data archive.", codex:"fair-data"},
   {id:"metadata-standard", term:"Metadata standard", def:"Shared rules for describing data (which fields, in what form), so people and machines can find and understand datasets. Examples: DataCite, DDI, Darwin Core.", codex:"fair-data"},
   {id:"data-ethics-term", term:"Data ethics", def:"Thinking about what is right and fair in how data are collected, analyzed, shared and used, including who benefits and who may be harmed.", codex:"data-ethics"},
   {id:"data-justice", term:"Data justice", def:"Fairness in how data systems make people visible and spread benefits and harms, with attention to groups that have less power.", codex:"data-ethics"},
   {id:"algorithmic-bias", term:"Algorithmic bias", def:"When an automated system gives systematically worse or unfair results for some groups, often because of its training data or the measures it relies on.", codex:"data-power"},
   {id:"proxy-variable", term:"Proxy", def:"Something measured in place of what you really care about, such as health spending used to stand for health need. A proxy can carry hidden inequality.", codex:"data-power"},
   {id:"care-principles", term:"CARE principles", def:"Principles for Indigenous data governance: Collective benefit, Authority to control, Responsibility and Ethics. They complement FAIR by focusing on people and purpose.", codex:"data-power"},
   {id:"indigenous-data-sovereignty", term:"Indigenous data sovereignty", def:"The right of Indigenous peoples to govern data about their communities, lands, languages and resources.", codex:"data-power"}
  ],
  bank:[
   /* Lesson 1 */
   {id:"t3u10-q01", lesson:"t3u10-l1", level:1, q:"According to the Open Definition, which conditions may an open license impose?", options:[
     {t:"Only attribution, share-alike and similar conditions", ok:true, why:"Keeping notices is another. These preserve provenance and openness, which the Open Definition allows."},
     {t:"Non-commercial use only", why:"Restricting purpose isn’t allowed: open means use for any purpose."},
     {t:"A fee for each use", why:"Open licenses must not require royalties or fees."},
     {t:"Use only by people living in certain approved countries", why:"Open licenses must not discriminate against any person or group."}]},
   {id:"t3u10-q02", lesson:"t3u10-l1", level:2, q:"A hospital publishes its waiting times under CC BY 4.0, but only inside a chart image on a web page. Is this open data?", options:[
     {t:"Not fully: the data aren’t machine readable", ok:true, why:"The license is open, but openness needs both an open license and a form a program can read value by value. A chart image fails that test."},
     {t:"Yes: CC BY is an open license, so nothing else matters", why:"The Open Definition also requires machine readability and an open format."},
     {t:"No, because CC BY requires credit", why:"Credit is an allowed condition; it doesn’t stop data being open."},
     {t:"Yes, as long as the image is free to download", why:"A free download covers access, but a picture of numbers isn’t machine readable."}]},
   {id:"t3u10-q03", lesson:"t3u10-l6", level:2, q:"Amara’s notes from two years ago link to an international organization’s data table. The link no longer works. What should she do first?", options:[
     {t:"Search the organization’s name plus “data”, find the same table, and note the new link and date", ok:true, why:"Portals are often redesigned and renamed. The producer usually still publishes the same figures at a new address."},
     {t:"Cite the old link anyway, since it worked when she used it", why:"Readers can’t follow a broken link. Find the current home and note when she retrieved the data."},
     {t:"Use a copy of the table from a blog instead", why:"A copy may be old or incomplete. Go back to the producer first."},
     {t:"Decide the data no longer exist and drop them", why:"A broken link usually means the site moved, not that the data are gone."}]},
   {id:"t3u10-q04", lesson:"t3u10-l6", level:2, q:"Sione needs the official population of Samoa by village. Where should he look first?", options:[
     {t:"Samoa’s national statistics office, which runs the census", ok:true, why:"The national office conducts the census and publishes the most detailed official counts."},
     {t:"A Kaggle upload of world populations", why:"A community copy is unlikely to have village detail, and its source and license need checking."},
     {t:"A general web search for “Samoa population”", why:"This tends to give headline figures and copies, not the detailed original tables."},
     {t:"A global dataset search tool only", why:"Search tools help, but start at the producer who would have counted this."}]},
   {id:"t3u10-q05", lesson:"t3u10-l6", level:2, q:"Kenji can’t find a well-known official dataset in Google Dataset Search, although it is on the producer’s website. What is the most likely reason?", options:[
     {t:"Its page doesn’t describe the dataset in the standard form the tool reads", ok:true, why:"The tool lists only datasets whose publishers describe them in a standard way. Many real datasets are missing, so check the producer’s own site."},
     {t:"The dataset failed a quality check by the search tool", why:"The tool doesn’t check quality. It lists descriptions that publishers provide."},
     {t:"Official datasets aren’t allowed in search tools", why:"Many official datasets are listed. Being missing says nothing about the data."},
     {t:"The dataset must have been deleted", why:"Kenji can see it on the producer’s site, so it exists. It just isn’t described for the tool."}]},
   {id:"t3u10-q06", lesson:"t3u10-l6", level:3, q:"Mei finds a chart on Our World in Data built from World Bank data and wants to reuse the data in a report. What should she do about credit?", options:[
     {t:"Credit both, and check the World Bank’s terms", ok:true, why:"Credit Our World in Data and the World Bank, and check the terms for that indicator. Our World in Data asks for credit to itself and the original provider, and third-party data stay under the provider’s terms."},
     {t:"Credit only Our World in Data, since its work is CC BY", why:"Its CC BY license covers its own work; the World Bank data remain under the World Bank’s terms."},
     {t:"Credit only the World Bank", why:"Our World in Data also asks to be credited when its data or charts are reused."},
     {t:"No credit is needed for numbers", why:"Both licenses involved require attribution."}]},
   {id:"t3u10-q07", lesson:"t3u10-l6", level:2, q:"A dataset on GitHub is labeled CC BY by the person who uploaded it. Its notes say the numbers were copied from a national statistics office. What should you check before reusing it?", options:[
     {t:"The statistics office’s own terms for those figures", ok:true, why:"A label only works if the person who applied it holds the rights. The original publisher’s terms decide what you may do."},
     {t:"Nothing: the CC BY label settles it", why:"The uploader may have had no right to put someone else’s data under CC BY."},
     {t:"Whether GitHub allows downloads", why:"Downloading is possible; the question is permission to reuse."},
     {t:"How many stars the GitHub project has", why:"Popularity says nothing about the license or the accuracy of the data."}]},
   {id:"t3u10-q08", lesson:"t3u10-l6", level:2, q:"Which search is most likely to find a usable dataset?", options:[
     {t:"“under-five mortality rate” Kenya dataset CSV", ok:true, why:"It uses the measure’s official name, a place and words that point to data files."},
     {t:"how many kids die", why:"Informal wording misses the official term used in data catalogs."},
     {t:"child health facts", why:"Too vague: no measure, place or file type."},
     {t:"best data website", why:"This finds opinions about websites, not a specific dataset."}]},
   {id:"t3u10-q09", lesson:"t3u10-l1", level:3, q:"A portal page says “License: CC BY 4.0” and, in its terms, “You may not redistribute these data.” What follows under the Open Definition?", options:[
     {t:"The terms clash with the license; ask the publisher", ok:true, why:"The data aren’t clearly open. Additional terms must not contradict the license. Conflicting terms create doubt, so seek clarification before redistributing."},
     {t:"The CC BY label wins, so ignore the terms", why:"Contradictory terms create legal uncertainty; don’t assume either side wins."},
     {t:"The data are open because they’re on a government site", why:"Being on a government site doesn’t make data open."},
     {t:"CC BY always forbids redistribution", why:"CC BY explicitly allows redistribution with credit."}]},

   /* Lesson 2 */
   {id:"t3u10-q10", lesson:"t3u10-l7", level:1, q:"What does a codebook or data dictionary tell you?", options:[
     {t:"What each column and code means, including units", ok:true, why:"It also says how missing values are recorded. That’s its job: explaining every variable."},
     {t:"Who is allowed to use the data, and on what terms", why:"That’s the license or terms of use."},
     {t:"Where to download the data", why:"That’s the landing page or portal."},
     {t:"Which statistical test to run", why:"A codebook describes the data, not the analysis."}]},
   {id:"t3u10-q11", lesson:"t3u10-l7", level:2, q:"A survey file records refused answers as 0. Three incomes are 1500, 900 and one refusal, and the average comes out as 800. What is going on?", options:[
     {t:"The refusal is counted as a real income of 0, pulling the average down", ok:true, why:"(1500 + 900 + 0) ÷ 3 = 800. Leaving the refusal out gives (1500 + 900) ÷ 2 = 1200. Missing answers need their own documented code."},
     {t:"Zero isn’t allowed in a CSV file", why:"CSV files can hold zeros; the problem is what the 0 means."},
     {t:"The average is correct, because a refusal means no income", why:"A refusal is unknown, not zero. The person may have any income."},
     {t:"Nothing: 0 is the standard missing code in surveys", why:"Using 0 for missing is a well-known error; use a blank, NA or a documented code."}]},
   {id:"t3u10-q12", lesson:"t3u10-l2", level:1, q:"Which method collects information as a by-product of providing a service?", options:[
     {t:"Administrative records", ok:true, why:"Tax, school, hospital and police records are created while running services."},
     {t:"A census", why:"A census deliberately counts everyone for statistical purposes."},
     {t:"A sample survey", why:"Surveys are designed specifically to collect data."},
     {t:"A modeled estimate", why:"Models combine existing data; they don’t collect new records."}]},
   {id:"t3u10-q13", lesson:"t3u10-l2", level:2, q:"Under the ILO definition, which person is counted as unemployed?", options:[
     {t:"Fatima, without work, available, and applied for three jobs last week", ok:true, why:"She meets all three conditions: without work, available and actively seeking."},
     {t:"Tomás, without work, who has stopped looking because he thinks there are no jobs", why:"Not actively seeking, so outside the labor force (a discouraged job-seeker)."},
     {t:"Hana, a full-time student not looking for work", why:"Not seeking work, so outside the labor force."},
     {t:"Kenji, working 10 hours a week but wanting more", why:"He is employed (underemployed), not unemployed."}]},
   {id:"t3u10-q14", lesson:"t3u10-l2", level:3, q:"A national survey and a UN IGME modeled estimate give different under-five mortality rates for the same country and year. What should Amara do?", options:[
     {t:"Pick the method that fits her question, and say why", ok:true, why:"Read both methods: one may suit comparison across countries, the other local detail. Both can be honest; the right one depends on the purpose, and stating the choice keeps her work transparent."},
     {t:"Assume the survey is wrong because the UN is bigger", why:"Size of organization doesn’t decide accuracy; methods do."},
     {t:"Average the two figures so that neither method is favored", why:"Averaging different methods creates a figure with no clear meaning."},
     {t:"Drop the topic, because the data are unreliable", why:"Differences between methods are normal and can be explained."}]},
   {id:"t3u10-q15", lesson:"t3u10-l2", level:2, q:"Why might recorded crime rise when crime itself hasn’t?", options:[
     {t:"Reporting or recording became easier or stricter", ok:true, why:"Recorded crime is administrative data; changes in reporting or recording change the count."},
     {t:"Because statistics offices invent crimes", why:"There’s no basis for this; the issue is how records are made."},
     {t:"Because surveys always overestimate", why:"Recorded crime doesn’t come from surveys."},
     {t:"It can’t: recorded crime equals all crime", why:"Many crimes are never reported, so recorded crime is not all crime."}]},
   {id:"t3u10-q16", lesson:"t3u10-l7", level:1, q:"What is a “break in the series”?", options:[
     {t:"A jump caused by a change in method or definition", ok:true, why:"The jump isn’t caused by the real world. Producers flag breaks so you don’t mistake them for real change."},
     {t:"A year with no data", why:"That’s a gap, which may or may not be a break."},
     {t:"A file that won’t open", why:"That’s a technical problem, not a statistical term."},
     {t:"The point where a real-world trend reverses direction", why:"A real reversal isn’t a break in the series."}]},
   {id:"t3u10-q17", lesson:"t3u10-l7", level:3, q:"Dmitri saved a GDP growth figure from a statistics office last year. Today the same table shows a different number for that year. What is most likely?", options:[
     {t:"The figure was revised as fuller information arrived", ok:true, why:"This is normal and documented. Early economic estimates are routinely revised; check the revision notes."},
     {t:"The office is hiding something", why:"Revisions are planned and published; they aren’t evidence of wrongdoing."},
     {t:"His saved figure must have been a typing error on his part", why:"Possible, but routine revision is far more likely."},
     {t:"The website has been hacked", why:"There’s no reason to assume this when revisions are routine."}]},
   {id:"t3u10-q18", lesson:"t3u10-l2", level:2, q:"Which dataset description gives you the most confidence?", options:[
     {t:"Household survey, 2024, 8,400 homes, methods and codebook, v2.1", ok:true, why:"It states method, date, size, documentation and version."},
     {t:"Compiled from various websites", why:"Vague provenance can’t be checked or cited."},
     {t:"Very large dataset, millions of rows, updated every single day", why:"Size says nothing about coverage or quality."},
     {t:"Popular dataset, downloaded 50,000 times and rated five stars", why:"Popularity isn’t evidence of accuracy."}]},

   /* Lesson 3 */
   {id:"t3u10-q19", lesson:"t3u10-l3", level:1, q:"What does CC BY 4.0 require when you reuse data?", options:[
     {t:"Credit the creator, link the license, note changes", ok:true, why:"Attribution is the only condition; commercial use is allowed."},
     {t:"Non-commercial use only", why:"That’s an NC license, not CC BY."},
     {t:"Share your adapted data under the same license as the original", why:"That’s share-alike (BY-SA or ODbL)."},
     {t:"Nothing at all", why:"That describes CC0."}]},
   {id:"t3u10-q20", lesson:"t3u10-l3", level:2, q:"Oluwaseun prints walking maps made from OpenStreetMap data (ODbL) and sells them at a market. What must he do?", options:[
     {t:"Put a notice on the map that it uses OpenStreetMap data under the ODbL", ok:true, why:"A printed map is a produced work: it needs the notice, but it doesn’t have to be under the ODbL itself. Selling it is allowed."},
     {t:"Release the printed map itself under the ODbL, as share-alike requires", why:"Share-alike applies to changed databases, not to produced works like a printed map."},
     {t:"Pay OpenStreetMap a fee for business use", why:"The ODbL is an open license with no fees, and it allows business use."},
     {t:"Nothing: maps are facts", why:"The license requires the notice."}]},
   {id:"t3u10-q21", lesson:"t3u10-l3", level:1, q:"Under the UK Open Government Licence v3.0, if a provider gives no attribution statement, what should you include?", options:[
     {t:"“Contains public sector information licensed under the Open Government Licence v3.0.”", ok:true, why:"This is the license’s default attribution statement."},
     {t:"“© Crown copyright, all rights reserved.”", why:"That contradicts the open license."},
     {t:"Nothing: OGL data need no credit", why:"Attribution is the OGL’s main condition."},
     {t:"The name of the person who downloaded it", why:"Credit goes to the source, not to you."}]},
   {id:"t3u10-q22", lesson:"t3u10-l3", level:2, q:"Which kind of information does the UK OGL v3.0 NOT cover?", options:[
     {t:"Personal data", ok:true, why:"The OGL explicitly excludes personal data, along with logos, third-party rights and some other items."},
     {t:"Statistics published by a government department", why:"That’s exactly what the OGL is for."},
     {t:"Datasets in CSV format", why:"Format doesn’t matter to the license."},
     {t:"Information used in a commercial product", why:"The OGL allows commercial use."}]},
   {id:"t3u10-q23", lesson:"t3u10-l3", level:3, q:"Lucía improves an ODbL database of footpaths. She wants to publish her improved version under CC BY-NC, to keep businesses out. What’s the problem?", options:[
     {t:"Share-alike requires the ODbL or a compatible license", ok:true, why:"Changed databases she shares publicly must stay under the ODbL or a compatible license. Adding a non-commercial condition takes away rights the ODbL gives."},
     {t:"A stricter license is always allowed", why:"Share-alike means the same or a compatible license, not a stricter one."},
     {t:"She may not change ODbL data at all, only use it unchanged", why:"Changing it is allowed; sharing the changed version has conditions."},
     {t:"There is no problem", why:"Switching to a license with a non-commercial condition breaks the ODbL’s share-alike condition."}]},
   {id:"t3u10-q24", lesson:"t3u10-l8", level:1, q:"Which part of a data citation tells readers exactly which state of the data you used?", options:[
     {t:"The version, or the version’s own DOI", ok:true, why:"Datasets change. The version pins down the files you analyzed."},
     {t:"The publisher", why:"The publisher says where the data are published, not which version."},
     {t:"The resource type, such as (dataset)", why:"That says what kind of work it is."},
     {t:"The creator", why:"That says who made the data."}]},
   {id:"t3u10-q25", lesson:"t3u10-l8", level:2, q:"Priya analyzed version 2 of a Zenodo dataset that now has version 4. Which DOI should she cite?", options:[
     {t:"The version 2 DOI", ok:true, why:"The version DOI points to exactly the files she analyzed."},
     {t:"The concept DOI", why:"It resolves to the latest version (4), not the one she used."},
     {t:"The version 4 DOI, since it’s newest", why:"She didn’t analyze version 4, so readers couldn’t check her work."},
     {t:"No DOI; the Zenodo home page is enough", why:"A home page doesn’t identify the dataset or version."}]},
   {id:"t3u10-q26", lesson:"t3u10-l8", level:3, q:"Tomás found a dataset through DataCite Commons and writes “Publisher: DataCite Commons” in his reference. What should he change?", options:[
     {t:"Name the dataset’s actual publisher, such as the repository, and give its DOI", ok:true, why:"DataCite Commons is a search tool. The publisher and the DOI let others find the data."},
     {t:"Nothing: the tool that found the data is its publisher", why:"Search tools list descriptions; they don’t publish the data."},
     {t:"Add the date he searched", why:"A date doesn’t fix the wrong publisher."},
     {t:"Replace it with the search tool’s home page link", why:"That doesn’t identify the dataset at all."}]},
   {id:"t3u10-q27", lesson:"t3u10-l3", level:2, q:"Why do many open data licenses explicitly cover database rights?", options:[
     {t:"Databases can be protected by a separate database right", ok:true, why:"In the EU and UK this applies even when the facts in them aren’t copyrighted. Covering both rights gives reusers clear permission."},
     {t:"Because all facts are protected by copyright in every country", why:"In many countries individual facts aren’t protected by copyright."},
     {t:"To charge fees for databases", why:"Open licenses don’t charge fees."},
     {t:"Because databases can’t be shared otherwise", why:"They can be shared; the license clarifies the rights involved."}]},

   /* Lesson 4 */
   {id:"t3u10-q28", lesson:"t3u10-l4", level:1, q:"Which file format is best for long-term sharing of a data table?", options:[
     {t:"CSV in UTF-8", ok:true, why:"An open, plain-text format that free tools will read for decades."},
     {t:"A screenshot of the spreadsheet", why:"Images aren’t machine readable."},
     {t:"Only the format of the program you used", why:"Program-specific formats may not open in the future or in other tools; also export CSV."},
     {t:"A PDF of the table", why:"PDF tables are hard to extract reliably."}]},
   {id:"t3u10-q29", lesson:"t3u10-l4", level:1, q:"What is a persistent identifier for a dataset?", options:[
     {t:"A long-lasting reference, such as a DOI", ok:true, why:"It keeps working even if the web address changes. Repositories register and maintain DOIs so links don’t break."},
     {t:"The file name", why:"File names change and aren’t globally unique."},
     {t:"The email address of the dataset’s author", why:"Emails change and don’t identify the dataset."},
     {t:"A password for the data", why:"That controls access; it doesn’t identify anything."}]},
   {id:"t3u10-q30", lesson:"t3u10-l4", level:2, q:"Sione wants to share a dataset that is not about people. Which home is usually best?", options:[
     {t:"A repository that gives DOIs and preserves data", ok:true, why:"Ideally it is one his field uses. That makes it findable, citable and durable."},
     {t:"His personal website, where he controls everything", why:"Links break when he moves jobs, and there’s no DOI or preservation promise."},
     {t:"A shared cloud folder", why:"No DOI, no preservation and no metadata standard."},
     {t:"Attached to emails, sent to anyone who asks for it", why:"Not findable or accessible by a standard route."}]},
   {id:"t3u10-q31", lesson:"t3u10-l4", level:2, q:"Which belongs in a dataset’s README?", options:[
     {t:"Methods, file list, codes, license and how to cite", ok:true, why:"It says what the data are, who made them, how and when, and gives the missing-value codes. These let a stranger understand and reuse the data correctly."},
     {t:"The key linking participant codes to people’s names", why:"That must stay in secure storage, never in a shared package."},
     {t:"Signed consent forms", why:"These contain personal data and stay private."},
     {t:"Only the title", why:"A title alone doesn’t explain how to use or cite the data."}]},
   {id:"t3u10-q32", lesson:"t3u10-l9", level:3, q:"Hana removed names from a survey of 300 nurses in one hospital, but kept exact age, ward and years of service. Can she share it openly?", options:[
     {t:"Not yet: those details could still identify individuals", ok:true, why:"She should coarsen them or use controlled access. Indirect identifiers combine to single people out, especially in a small, known group."},
     {t:"Yes: removing names makes data anonymous", why:"This is the most common misconception about anonymization."},
     {t:"Yes, if she shares it under a non-commercial license only", why:"A license doesn’t stop people recognizing colleagues."},
     {t:"Yes, if the file is a CSV", why:"File format has nothing to do with identifiability."}]},
   {id:"t3u10-q33", lesson:"t3u10-l4", level:1, q:"What does a metadata standard such as DataCite’s or Darwin Core provide?", options:[
     {t:"Shared rules for describing data so people and machines can find and understand them", ok:true, why:"Standards fix which details to describe and how."},
     {t:"A license for the data", why:"Licenses are separate from metadata standards."},
     {t:"Encryption for sensitive data", why:"Standards describe data; they don’t protect it."},
     {t:"A way to collect survey answers", why:"They describe data after collection."}]},
   {id:"t3u10-q34", lesson:"t3u10-l9", level:3, q:"Aoi, a graduate student, told her interview participants that only the research team would see the transcripts. Her journal asks for open data. What should she do?", options:[
     {t:"Keep them closed and explain why in a data availability statement", ok:true, why:"She can still publish a description and documentation. Consent comes first; FAIR can still be met through a findable description and a clear access explanation."},
     {t:"Share the transcripts openly, because the journal’s policy requires it", why:"A journal policy can’t override promises made to participants."},
     {t:"Remove names and share openly", why:"That would still break the consent terms, and stories can identify people."},
     {t:"Withdraw the paper", why:"Journals routinely accept justified restrictions."}]},
   {id:"t3u10-q35", lesson:"t3u10-l9", level:2, q:"Which statement about FAIR is correct?", options:[
     {t:"Data can be FAIR with controlled access", ok:true, why:"FAIR doesn’t require openness. Data with controlled access can be FAIR if the description is public and the access route is clear."},
     {t:"FAIR data must always be open to everyone", why:"FAIR and open are different ideas."},
     {t:"FAIR only applies to very large datasets", why:"FAIR applies to data of any size."},
     {t:"FAIR means data must be free of errors", why:"FAIR is about findability and reuse, not perfection."}]},
   {id:"t3u10-q36", lesson:"t3u10-l4", level:2, q:"Why put a version number in data file names and the README?", options:[
     {t:"So everyone can tell which version was analyzed, and changes are traceable", ok:true, why:"Versions make results checkable and reuse safer."},
     {t:"Because repositories reject files without numbers", why:"They don’t; versioning is good practice, not a rule."},
     {t:"To make the files smaller", why:"Names don’t affect file size."},
     {t:"To hide earlier mistakes", why:"Versioning documents changes openly, including fixes."}]},

   /* Lesson 5 */
   {id:"t3u10-q37", lesson:"t3u10-l5", level:1, q:"Which of these is one of Data Feminism’s seven principles?", options:[
     {t:"Consider context", ok:true, why:"The book argues data aren’t neutral and their context is essential."},
     {t:"Maximize sample size", why:"Not one of the principles."},
     {t:"Remove all emotion from data", why:"The book’s principle is the opposite: elevate emotion and embodiment."},
     {t:"Trust official statistics", why:"Not one of the principles; the book encourages examining power, including official sources."}]},
   {id:"t3u10-q38", lesson:"t3u10-l10", level:2, q:"In the Obermeyer et al. (2019) health algorithm, which change would most directly reduce the bias?", options:[
     {t:"Predicting a direct measure of health, instead of past spending", ok:true, why:"Spending was a proxy shaped by unequal access to care. Predicting health itself removes that route for bias."},
     {t:"Removing race from the inputs", why:"Race wasn’t an input. The bias came through the spending proxy."},
     {t:"Adding more patients with the same kind of data", why:"More data with the same proxy repeats the same bias."},
     {t:"Running the algorithm on faster computers", why:"Speed has nothing to do with what the algorithm predicts."}]},
   {id:"t3u10-q39", lesson:"t3u10-l10", level:1, q:"What does the A in the CARE principles stand for?", options:[
     {t:"Authority to control", ok:true, why:"Indigenous peoples’ rights and authority over their data should be recognized."},
     {t:"Accessible", why:"That’s the A in FAIR."},
     {t:"Anonymous", why:"Not part of CARE."},
     {t:"Accurate", why:"Not part of CARE."}]},
   {id:"t3u10-q40", lesson:"t3u10-l10", level:2, q:"What did Gender Shades (2018) find about three commercial face-classification systems?", options:[
     {t:"Errors were far higher for darker-skinned women", ok:true, why:"Error rates were up to 34.7% for darker-skinned women but at most 0.8% for lighter-skinned men. The study showed large gaps hidden by overall accuracy."},
     {t:"All groups had similar error rates", why:"The study found large differences between groups."},
     {t:"Lighter-skinned men were most often misclassified", why:"They had the lowest error rates."},
     {t:"The systems refused to classify anyone", why:"They classified faces, with unequal accuracy."}]},
   {id:"t3u10-q41", lesson:"t3u10-l5", level:3, q:"A city decides where to put new public benches using data from a fitness-tracking app. Which question is most urgent?", options:[
     {t:"Who is missing from the data?", ok:true, why:"Then ask how that will affect them. People without the app, often older or poorer residents, may need benches most and aren’t counted."},
     {t:"Is the app’s logo attractive?", why:"Irrelevant to whether the data represent the people who would use benches."},
     {t:"How many rows does the dataset have, and is that enough?", why:"Size doesn’t fix who is missing."},
     {t:"Is the data stored in an open format such as CSV?", why:"Format doesn’t affect who is covered."}]},
   {id:"t3u10-q42", lesson:"t3u10-l10", level:2, q:"A museum holds recordings of an Indigenous community’s songs and plans to put them all online under CC0, to make them FAIR. What would the CARE principles add?", options:[
     {t:"Ask the community who may access which recordings, and how the community benefits", ok:true, why:"CARE gives the community authority over data about it and asks that it benefit. FAIR can still be met with a public description and a clear access route."},
     {t:"Nothing: CC0 makes the recordings FAIR, which is enough", why:"FAIR is about findability and reuse. It says nothing about who has authority over the data."},
     {t:"Never share any of the recordings", why:"CARE is about authority and benefit. The community may choose to share some or all of them."},
     {t:"Use a non-commercial license instead", why:"A license controls reuse rights. It doesn’t give the community a say."}]},
   {id:"t3u10-q43", lesson:"t3u10-l10", level:3, q:"An insurance model doesn’t use ethnicity, but it uses the neighborhood people live in. In that city, neighborhood closely tracks ethnicity. What is the risk?", options:[
     {t:"Neighborhood can act as a proxy and bring in ethnic bias", ok:true, why:"This happens even without ethnicity as an input. Proxies linked to group membership carry bias in."},
     {t:"None: without ethnicity, the model can’t be biased", why:"The Obermeyer study shows bias can enter through proxies."},
     {t:"Neighborhood data make the model run slowly", why:"Speed isn’t the ethical concern."},
     {t:"Neighborhood data are always illegal to use", why:"Laws vary; the issue here is unfair outcomes through a proxy."}]},
   {id:"t3u10-q44", lesson:"t3u10-l5", level:2, q:"*Data Feminism* describes María Salguero mapping femicides in Mexico from news reports. What does this example show?", options:[
     {t:"Communities collect their own data when official data are incomplete", ok:true, why:"The book calls this kind of work counting from below: it challenges power by filling a gap that institutions left."},
     {t:"News reports are more accurate than official statistics", why:"The point isn’t that news is better, but that an important count was missing."},
     {t:"Maps are the best way to show any data", why:"The example is about who collects data, not about chart types."},
     {t:"Official statistics should never be used", why:"The book asks us to examine official data, not to ignore them."}]},
   {id:"t3u10-q45", lesson:"t3u10-l5", level:2, q:"A data team’s report credits only its two analysts. Which change puts the principle “make labor visible” into action?", options:[
     {t:"Crediting the people who collected and cleaned the data", ok:true, why:"That includes field workers and data cleaners. The principle asks us to recognize the many hands behind data work."},
     {t:"Automating data collection so that no people are involved", why:"This doesn’t recognize anyone’s work."},
     {t:"Listing only the lead analyst", why:"That hides the work of even more people."},
     {t:"Keeping the methods secret", why:"Hiding methods hides both the work and the context."}]},
   /* Added in the Dec 2026 redo */
   {id:"t3u10-q46", lesson:"t3u10-l1", level:2, q:"A dataset is under CC BY 4.0 as a CSV file, but only a 50-row sample is free. The full file costs $500. Which test of open data does it fail?", options:[
     {t:"Access to the whole dataset", ok:true, why:"Open data means you can get the whole dataset, at no more than a reasonable cost of copying, ideally free."},
     {t:"The open license test", why:"CC BY 4.0 is an open license."},
     {t:"Machine readability", why:"A CSV file is machine readable."},
     {t:"Open format", why:"CSV is an open format that free software can open."}]},
   {id:"t3u10-q47", lesson:"t3u10-l1", level:1, q:"What does “machine readable” mean for data?", options:[
     {t:"A program can pick out each value by itself, as in a CSV file", ok:true, why:"A photo or scan of a table shows the numbers to a person, but a program sees only a picture."},
     {t:"It can be opened on any screen", why:"A photo opens on any screen, but a program still can’t read the values."},
     {t:"It was produced by a machine, such as a sensor", why:"Who or what produced the data doesn’t matter. What matters is whether a program can read each value."},
     {t:"It is protected by a password", why:"A password controls access; it has nothing to do with machine readability."}]},
   {id:"t3u10-q48", lesson:"t3u10-l1", level:3, q:"Fatima’s charity wants anyone, including businesses, to reuse its volunteer-hours data with credit. Which way of publishing fits?", options:[
     {t:"A CSV file under CC BY 4.0, free to download", ok:true, why:"It passes all four tests: an open license that asks only for credit, the whole dataset, machine readable and an open format."},
     {t:"A PDF file under CC BY 4.0", why:"The license is right, but a PDF table isn’t easily machine readable."},
     {t:"A CSV file “free for other charities”", why:"Allowing only charities leaves out businesses and everyone else, so it isn’t open."},
     {t:"A CSV file under CC BY-NC 4.0", why:"NC forbids business use, which the charity wants to allow."}]},
   {id:"t3u10-q49", lesson:"t3u10-l2", level:2, q:"One report gives 40 hospital beds per 10,000 people for a city; another gives 12, for the same year. The first uses the municipality and the second the metropolitan area. What explains the gap?", options:[
     {t:"The metropolitan population is much larger, so the same beds give a lower rate", ok:true, why:"A definition change in the denominator changes the rate. Compare cities only with the same kind of area."},
     {t:"One report must contain an error", why:"Both can be right: they divide by different populations."},
     {t:"Beds were closed between the two reports", why:"They are for the same year, and the reports state different areas."},
     {t:"Rounding", why:"Rounding can’t turn 40 into 12."}]},
   {id:"t3u10-q50", lesson:"t3u10-l7", level:2, q:"Wages rose 5% while prices rose 8% over the same years. In real terms, wages…", options:[
     {t:"fell by about 2.8%", ok:true, why:"1.05 ÷ 1.08 = 0.972, so real wages fell about 2.8%."},
     {t:"rose by 5%", why:"That is the nominal change, before adjusting for prices."},
     {t:"fell by exactly 3%", why:"Subtracting percentages is close but not exact. Divide the multipliers: 1.05 ÷ 1.08."},
     {t:"rose by 13%", why:"Adding the two changes makes no sense: rising prices reduce what wages buy."}]},
   {id:"t3u10-q51", lesson:"t3u10-l7", level:1, q:"Why should you note the date you downloaded figures from a portal that has no version numbers?", options:[
     {t:"The same link may give revised numbers later", ok:true, why:"Official figures are often revised. The date tells readers which state of the data you used."},
     {t:"Portals delete data after one year", why:"Most don’t. The point is that the numbers can change."},
     {t:"The license changes every month", why:"Licenses rarely change; the figures often do."},
     {t:"It makes the file smaller", why:"A date in your notes has nothing to do with file size."}]},
   {id:"t3u10-q52", lesson:"t3u10-l8", level:1, q:"In an APA reference for a dataset, where does the version go?", options:[
     {t:"In parentheses right after the title", ok:true, why:"For example: Weekly food prices in three Lagos markets (Version 3) [Data set]."},
     {t:"At the very end, after the DOI", why:"The DOI comes last in APA style."},
     {t:"Before the author’s name", why:"APA starts with the author."},
     {t:"APA leaves the version out", why:"APA includes the version, because datasets change."}]},
   {id:"t3u10-q53", lesson:"t3u10-l8", level:1, q:"What is a DOI?", options:[
     {t:"A permanent ID for a published work, written as a link starting https://doi.org/", ok:true, why:"If the website moves, the DOI is updated so the link keeps working."},
     {t:"The file name of a dataset", why:"File names change and aren’t unique."},
     {t:"A license for reusing data", why:"A DOI identifies a work; a license says what you may do with it."},
     {t:"The date a dataset was downloaded", why:"That is a retrieval date, which some citations add separately."}]},
   {id:"t3u10-q54", lesson:"t3u10-l8", level:2, q:"A statistics portal’s table has no publication date. What does APA put in the date position of the reference?", options:[
     {t:"(n.d.), and a separate retrieval date", ok:true, why:"“n.d.” means no date. For data designed to change, APA adds “Retrieved [date], from [link]”."},
     {t:"Today’s date", why:"That would be false information about when it was published."},
     {t:"The year you were born", why:"That has nothing to do with the source."},
     {t:"Nothing at all; leave the parentheses out", why:"APA keeps a date position, using n.d. when there is no date."}]},
   {id:"t3u10-q55", lesson:"t3u10-l9", level:1, q:"Which of these is an indirect identifier?", options:[
     {t:"A person’s exact age", ok:true, why:"Age alone doesn’t identify anyone, but combined with an area and a job it often does."},
     {t:"A person’s full name", why:"A name is a direct identifier: it points to a person by itself."},
     {t:"A person’s email address", why:"An email address is a direct identifier."},
     {t:"A person’s phone number", why:"A phone number is a direct identifier."}]},
   {id:"t3u10-q56", lesson:"t3u10-l9", level:2, q:"In a study file, names are replaced by codes such as P017, and a key linking codes to names is kept in a locked file. These data are…", options:[
     {t:"Pseudonymized, so they still count as personal data", ok:true, why:"While the key exists, someone could link the codes back to names."},
     {t:"Anonymized, so they are no longer personal data", why:"Anonymized means no one can reasonably link the data to a person. The key makes that possible here."},
     {t:"Safe to publish openly, because there are no names", why:"The codes can be re-linked, and other details may identify people too."},
     {t:"Open data, because they have codes", why:"Codes have nothing to do with being open."}]},
   {id:"t3u10-q57", lesson:"t3u10-l9", level:2, q:"A table to be published shows exactly 1 person aged 80 or over in a small village. What do many statistics offices do with a cell like this?", options:[
     {t:"Hide or merge the small count, for example showing “fewer than 5”", ok:true, why:"A count of 1 points to one person, who neighbors could recognize. The exact threshold differs between offices."},
     {t:"Publish it, because a count isn’t personal data", why:"A count of one person in a small place can identify them."},
     {t:"Round it up to 10", why:"Changing it to a false number misleads readers; offices hide or merge it instead."},
     {t:"Add the person’s name, so the table is accurate", why:"That would publish personal data."}]},
   {id:"t3u10-q58", lesson:"t3u10-l5", level:1, q:"What does “intersectional” mean in *Data Feminism*?", options:[
     {t:"Looking at how race, class, gender, disability and other kinds of power work together", ok:true, why:"The book’s feminism is about power of every kind; women are one part of it."},
     {t:"Only about women’s data", why:"The authors say their approach is about many kinds of power, and for anyone who works with data."},
     {t:"About crossing streets safely", why:"Not this meaning: the word describes how kinds of power combine."},
     {t:"About combining two datasets", why:"That is joining data. Intersectional describes how kinds of power combine."}]},
   {id:"t3u10-q59", lesson:"t3u10-l5", level:3, q:"A town has 30,000 adults. An online survey can’t reach 4,000 of them, and 2,400 of those 4,000 are aged 75 or over. Only 5,000 adults in the town are 75 or over. What does this suggest?", options:[
     {t:"Most of the people missed are older adults, so the results will under-represent them", ok:true, why:"2,400 ÷ 4,000 = 60% of the missed people are 75 or over, although they are only 5,000 ÷ 30,000 ≈ 17% of adults. The gap isn’t random."},
     {t:"The people missed are a random group, so it doesn’t matter", why:"Older adults make up 60% of those missed but about 17% of adults, so the missed group is far from random."},
     {t:"The survey reaches everyone aged 75 or over", why:"2,400 of the 5,000 older adults can’t be reached."},
     {t:"A bigger online sample would fix it", why:"More online answers still miss the same people."}]},
   {id:"t3u10-q60", lesson:"t3u10-l10", level:2, q:"A model is 99% accurate for 950 people and 60% accurate for 50 people. What is its overall accuracy?", options:[
     {t:"About 97%", ok:true, why:"(950 × 0.99 + 50 × 0.60) ÷ 1,000 = (940.5 + 30) ÷ 1,000 = 0.9705. The high overall figure hides the 60%."},
     {t:"About 80%", why:"That is the plain average of 99 and 60. The groups are different sizes, so weight each by its number of people."},
     {t:"60%", why:"That is the smaller group’s accuracy only."},
     {t:"99%", why:"That is the larger group’s accuracy only; the 50 people pull the total down a little."}]}
  ]
});

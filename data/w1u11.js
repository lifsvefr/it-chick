/* Writing Craft · Unit 11 · Writing for screens */
ICA.addUnit({
  id:"w1u11", track:"w1", n:11, title:"Writing for screens", icon:"📱",
  blurb:"On a screen, most people scan before they read. In this unit you write for them: web pages that put the reader’s task first, titles and links that make sense on their own, social posts, newsletters and blog posts that work in a busy feed, and alt text and captions for people who can’t see or hear part of the page. You start and finish by writing the same web page, so you can see what changed.",
  goals:[
    "Explain how people read on screens, using research from the Nielsen Norman Group, and write text that suits it",
    "Write page titles, headlines, summaries and links that make sense on their own",
    "Plan and write a web page around the reader’s top task, with headings, short paragraphs and lists",
    "Write social posts, newsletters and blog posts that put the point in the first line",
    "Choose and write alt text for informative, decorative, functional and complex images, using the W3C’s decision tree",
    "Write captions and check automatic captions so they keep the speaker’s meaning"
  ],
  read:[
    {book:"fplg", where:"Section IV “Write for the web” (parts a–i)", note:"The US federal guide’s short chapter on web writing: users, top tasks, web content, PDFs and links."},
    {book:"govukw", where:"Writing guidelines: “Write clear titles,” “Write effective links” and “Write clear summaries”", note:"The UK government’s rules for the short texts people see first."},
    {book:"waiimg", where:"“An alt Decision Tree”", note:"Five questions that lead to the right text alternative for any image."}
  ],
  sources:[
    {t:"Jakob Nielsen, “How Users Read on the Web” (Nielsen Norman Group, 1997)", url:"https://www.nngroup.com/articles/how-users-read-on-the-web/"},
    {t:"Kara Pernice, “F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Even on Mobile)” (Nielsen Norman Group, 2017, reviewed 2026)", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"},
    {t:"Jakob Nielsen, “First 2 Words: A Signal for the Scanning Eye” (Nielsen Norman Group, 2009)", url:"https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/"},
    {t:"Writing to GOV.UK standards: Write clear titles (Open Government Licence v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-titles/"},
    {t:"Writing to GOV.UK standards: Write effective links (Open Government Licence v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/add-links/"},
    {t:"W3C Web Accessibility Initiative: Captions/Subtitles (2024)", url:"https://www.w3.org/WAI/media/av/captions/"},
    {t:"Excelsior Online Writing Lab: Online Writing & Presentations (CC BY-NC 4.0)", url:"https://owl.excelsior.edu/online-writing-and-presentations/"}
  ],
  checkpoint:["w1u11-q04","w1u11-q11","w1u11-q18","w1u11-q25","w1u11-q32"],
  lessons:[
  /* ===================== LESSON 1 · How people read on screens ===================== */
  {id:"w1u11-l1", title:"How people read on screens", minutes:65,
   hook:{q:"Alex opens a city web page to check whether the swimming pool is open on Sunday. What does Alex most likely do first?", options:["Read the whole page carefully, from the first word to the last","Leave the page at once, without reading any of it","Scan for a heading or a day, and read only that part"], answer:2,
     reveal:"**Look quickly for what they need.** In a 1997 study by Jakob Nielsen, most test users scanned new web pages instead of reading them word by word. Later eye-tracking research found the same habit, on computers and on phones. People do read on screens, but they read the parts that answer their question. This unit shows how to write so those parts are easy to find."},
   goals:["Describe what research has found about how people read web pages","Name the main scanning patterns, and say what the F-pattern tells a writer","Use habits that help people who scan: the point first, short paragraphs, lists and meaningful headings","Replace sales talk with plain facts"],
   learn:[
    {h:"Reading on a screen", body:[
      {lead:"On a screen, most people look for what they need before they decide to read."},
      "A web page, a post or a newsletter is rarely the only thing on the reader’s mind. They have other tabs open, other messages waiting and a small screen. They came with a question: Is it open? How much is it? What do I do next? If the page answers it quickly, they stay. If not, they go back to the search results.",
      "Writing for screens means writing for this reader. The habits in this unit are the plain-language habits from earlier units: the point first, short paragraphs, clear headings and plain facts. On a screen, they matter even more.",
      "The Visual Design track covers the design side: how screens differ from paper in {{screens-vs-paper}}, and where eyes go on a page in {{reading-paths-evidence}}. This unit covers the words.",
      {key:"Write so that a reader who scans finds the answer, and a reader who reads every word doesn’t waste time."}
    ]},
    {h:"Your starting page", body:[
      "Before you learn anything new, write one short web page. In lesson 5 you will write the same page again, and the Writing Lab will show the two versions side by side. Don’t study first. Do what feels right today.",
      {lab:"write", tool:"draft", task:"w1u11-l1-s0", start:"webpage-promo", words:[100,220], textLabel:"Your brief", t:"Starting task: a page for a repair café",
       prompt:"Write the web page for the Riverside Repair Café, using the facts in the brief. The lab opens a draft full of sales talk: write your page in its place. Most visitors will arrive from a search on their phone. Work quickly and don’t polish; the lab saves automatically.",
       text:"**Starting task: a page for a repair café.**\n\nThe Riverside Repair Café is a free monthly event where volunteers help people fix broken things. A volunteer wrote a draft of its web page, and the lab opens it. The draft is full of sales talk, and the facts are hard to find. You are rewriting the page.\n\n**The facts** (they are all in the draft):\n- It is on the second Saturday of every month, from 10 a.m. to 1 p.m.\n- It is in the hall of the Riverside Library, 22 Elm Road.\n- Volunteers fix small electrical items, bikes, clothes and toys. You stay and learn while they work.\n- It is free. Donations help pay for parts, but they are not required.\n- Bring the item, any parts you have, and its charger or cable if it has one.\n- For safety, volunteers can’t fix microwaves or anything that uses gas.\n- On busy days, each person can bring one item.\n- New volunteers are welcome. People who can sew or fix things can sign up with the contact form.\n- The page has one photo: a volunteer at a table, fixing a lamp while its owner watches.\n\n**Your job:** write the page in place of the draft: a title and the text. Use only these facts. If you think the photo needs some text, add it.\n\nThere is no wrong answer. In lesson 5 you will write this page again and compare.",
       rubric:["The title says what the page is about","A visitor can see what, when and where in the first lines","Short paragraphs, each with one idea","Plain facts, with no sales talk","I used only facts from the brief"]},
      "The lab saves your page on this device. You will not see a model for this task now. Lesson 5 has one."
    ]},
    {h:"What a 1997 study found", body:[
      "In 1997, Jakob Nielsen of the Nielsen Norman Group (NN/g) reported a set of studies on how people read web pages. In one test, **79%** of the users always scanned a new page. Only **16%** read it word by word.",
      "In another test, the team took a website full of sales talk and wrote new versions of it. Then they measured how well people used each version: how fast they found facts, how many mistakes they made, and what they remembered. Compared with the original:",
      {table:[["The new version","Usability compared with the original"],["Concise: about half the words","58% better"],["Scannable: headings, lists, key words stand out","47% better"],["Objective: facts instead of sales talk","27% better"],["All three together","124% better"]]},
      {fig:'<svg viewBox="0 0 340 246"><text class="s" x="8" y="16">Better than the original site (1997)</text><text x="8" y="44">Concise (half the words)</text><rect class="d-lup" x="8" y="52" width="122" height="20" stroke-width="1.5"/><text x="136" y="67" font-weight="bold">+58%</text><text x="8" y="98">Scannable</text><rect class="d-lup" x="8" y="106" width="99" height="20" stroke-width="1.5"/><text x="113" y="121" font-weight="bold">+47%</text><text x="8" y="152">Objective (no sales talk)</text><rect class="d-lup" x="8" y="160" width="57" height="20" stroke-width="1.5"/><text x="71" y="175" font-weight="bold">+27%</text><text x="8" y="206">All three together</text><rect class="d-gold" x="8" y="214" width="260" height="20" stroke-width="1.5"/><text x="274" y="229" font-weight="bold">+124%</text></svg>', alt:"A bar chart of how much easier to use each rewritten version of a website was, compared with the original, in Nielsen’s 1997 study. Concise text, with half the words: 58% better. Scannable layout: 47% better. Objective language, with no sales talk: 27% better. All three together: 124% better, the longest bar.", cap:"Each change helped. Together, they more than doubled usability. Source: Nielsen, “How Users Read on the Web,” 1997."},
      "This is an old study, and the web has changed since. But NN/g’s later research, including eye-tracking studies on phones, has found the same scanning habits again. Remember the pattern more than the exact numbers: shorter, easier to scan and more objective text helped every time."
    ]},
    {h:"Scanning patterns", body:[
      "Eye-tracking studies follow where people’s eyes go on a screen. NN/g first described the **[[f-pattern|F-pattern]]** from eye-tracking in 2006. In a 2017 article, reviewed again in 2026, Kara Pernice explains that it is still common, on phones too.",
      "In the F-pattern, readers read across the top of the text, then a shorter way across lower down, and then move down the left side, reading only the first words of each line. Words on the right and near the bottom are often missed.",
      "Her article makes one point that is often missed: the F-pattern is a sign of a weak page. People fall back on it when the page gives them no help, such as headings, bold key words or lists. It is not a shape to design for.",
      "NN/g describes other patterns too:",
      {list:["**[[layer-cake-pattern|Layer cake]]:** the eyes jump from heading to heading, and read the text under a heading only when it looks useful. Clear headings make this work.","**Spotted:** the eyes jump to things that stand out, such as numbers, links or words in bold.","**[[commitment-pattern|Commitment]]:** the reader reads almost everything. This is less common. It happens when the reader is very interested, or when the text matters a lot to them."]},
      {tip:"**A myth:** “People don’t read online at all.” They do. Most people scan first, then read closely the parts that answer their question. When the text matters to them, some read every word. Good web writing serves both kinds of reader."}
    ]},
    {h:"Before and after: a pool page", body:[
      "Here is the opening of a pool’s web page, and a rewrite.",
      {ex:"Welcome to Westbrook Pool, the ultimate destination for fun, fitness and relaxation for the whole family! Our stunning facility, with its fantastic lap lanes and a fun shallow area for little ones, offers an unforgettable swimming experience. Whether you are a beginner or an expert, there is something amazing for everyone. Please note that the pool will be closed for cleaning from March 3 to 9. Opening hours are Monday to Friday 6 a.m. to 9 p.m. and Saturday and Sunday 8 a.m. to 6 p.m.", label:"Before"},
      {ex:"Closed March 3 to 9 for cleaning\n\nWestbrook Pool has lanes for lap swimming and a shallow area for young children.\n\nOpening hours:\n• Monday to Friday: 6 a.m. to 9 p.m.\n• Saturday and Sunday: 8 a.m. to 6 p.m.", label:"After"},
      "Look at what changed. The news that affects every visitor this week, the closure, comes first. The sales words are gone: “ultimate,” “stunning,” “unforgettable.” The facts that remain, the lanes and the shallow area, are what a swimmer needs. The hours are a list, so the eye finds Saturday in a second.",
      "The new version has fewer than half the words, and every fact is still there."
    ]},
    {h:"Habits that help people who scan", body:[
      "Nielsen’s 1997 advice is close to what web style guides still say. Two examples are the UK government’s GOV.UK guidance and Section IV of the US Federal Plain Language Guidelines, “Write for the web.”",
      {ol:["**Put the most important point first.** This is the [[inverted-pyramid|inverted pyramid]] from Unit 5. The main points go in the first two paragraphs.","**Write meaningful headings, not clever ones.** Start each heading with the words that carry the meaning ([[front-loading]]).","**Write one idea per paragraph.** Short paragraphs are easy to skip, so readers can find the one they need.","**Use lists** for steps, options and facts that belong together.","**Make a few key words stand out.** Put in bold a handful of words that a scanner looks for, such as a date or a price. When many words are bold, none of them stand out.","**Write about half as much.** Cut the words the reader doesn’t need, not the facts they do.","**Use plain facts, not sales talk.**"]},
      "Text written with these habits is **[[scannable-text|scannable]]**: a reader can find the part they need without reading the rest."
    ]},
    {h:"Plain facts, not marketese", body:[
      "Nielsen called promotional language **[[marketese]]**: words that praise instead of inform, such as “world-class,” “amazing” or “the ultimate experience.” In the 1997 study, taking it out made the site 27% easier to use. Sales words make the reader do extra work: they have to find the facts among the praise.",
      {table:[["Marketese","Plain facts"],["A world-class learning experience","Evening classes taught by qualified nurses"],["Our cutting-edge app makes life easier","The app shows all your accounts on one screen"],["Unbeatable prices!","$12 a month, or $120 a year"],["A paradise for book lovers","40,000 books, and a reading room open until 9 p.m."]]},
      "Facts also persuade better than praise, because the reader can check them. Unit 10 showed the same thing in reviews.",
      {tip:"A quick test: could every other business write the same sentence about itself? If so, it carries no information. Replace it with a fact that only you could write."}
    ]},
    {h:"Cut the sales talk", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Rewrite each sentence as plain facts. Use only the facts in parentheses.",
      {ol:["“Enjoy a first-class fitness experience at our amazing, state-of-the-art gym!” (Facts: open 24 hours; 40 machines; your first visit is free.)","“Our innovative delivery service brings happiness right to your door.” (Facts: groceries arrive the same day if you order by noon; delivery costs $4, and it is free on orders over $50.)","“Discover the magic of our breathtaking gardens, a true paradise for every visitor.” (Facts: open every day from 9 a.m. to 5 p.m.; free for children under 12; a café near the main gate.)"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**The gym:** “The gym is open 24 hours and has 40 machines. Your first visit is free.”","**The delivery service:** “Order groceries by noon and get them the same day. Delivery costs $4, or nothing on orders over $50.”","**The gardens:** “The gardens are open every day from 9 a.m. to 5 p.m. Children under 12 get in free. There is a café near the main gate.”"]},
      "Check two things in your versions. Is every word of praise gone? And could a reader act on each sentence: visit, order or plan a day out?"
    ]},
    {h:"The first two paragraphs", body:[
      "Because so many readers scan, the start of a page does most of the work. Pernice’s article advises putting the most important points in the first two paragraphs, and starting headings, paragraphs and list items with the words that carry the meaning.",
      "Ask yourself: if a visitor reads only the title and the first two sentences, what do they leave with? It should be the answer to their most likely question.",
      {table:[["Weak start","Strong start"],["Welcome to our website! We are glad you are here.","The library is closed on Monday, May 12, for a staff training day."],["Here you will find information about our parking.","Parking costs $2 an hour. You can pay by phone or at the machine."],["In this article, we will discuss the topic of noise.","Quiet hours in the building are 10 p.m. to 7 a.m."]]},
      "A welcome line feels polite. But on a screen, it takes the best place on the page and gives the reader nothing."
    ]},
    {h:"Rewrite a page opening", body:[
      {h:"Your turn 2"},
      "Now rewrite a real-looking page opening in the lab.",
      {lab:"write", tool:"check", task:"w1u11-l1-s2", words:[40,110], textLabel:"Your brief", t:"Your turn 2: rewrite a page opening",
       prompt:"Rewrite the tennis court page from the brief for people who scan. Put the most important news first, cut the sales talk, use a short list where it helps, and aim for about half the words. Then run the text checks.",
       text:"**Rewrite a page opening.**\n\nHere is the opening of a sports center’s web page:\n\n“Hillside Sports Center is proud to offer our wonderful community a world-class tennis experience in a friendly and welcoming environment that everyone is sure to love. We have four excellent outdoor courts, which were beautifully resurfaced this spring, and they can be enjoyed by players of all levels. Courts can be booked up to seven days in advance on our booking page or at the front desk, and each booking lasts one hour. Members play for free, and non-members pay $8 an hour. Please be aware that from June 1, all players will need to book before they play, as walk-in play will no longer be possible.”\n\n**Your job:** write a new version of this text for the same page. Keep every fact. Change the order and the words.",
       rubric:["The change from June 1 is in the first two sentences","All the sales words are gone","Every fact is still there","The prices or booking facts are easy to find, for example in a short list","My version is about half as long as the original"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"From June 1, you must book a court before you play. Walk-in play will stop.\n\nBook up to seven days ahead on the booking page or at the front desk. Each booking is one hour.\n\n• Members: free\n• Non-members: $8 an hour\n\nWe have four outdoor courts for players of all levels. They were resurfaced this spring.", label:"A model"},
      {list:["**The change comes first,** because it affects every player. Players who don’t know about it will be turned away.","**The booking facts follow,** with the prices in a short list.","**The courts come last.** “Resurfaced this spring” is a fact; “beautifully” was praise.","**It has about 55 words instead of about 105.** Nothing a player needs was cut.","Your version may be in a different order. Check it against the rubric, not against this model."]}
    ]},
    {h:"Watch yourself read", body:[
      {h:"Your turn 3"},
      "This week, open one web page you need anyway: a bus schedule, a recipe, a product page or an opening-hours page. Before you start, write down your question. Then notice how you read. On paper, note:",
      {ol:["Where did your eyes go first?","Did you read any paragraph from start to end? Which one, and why?","Which pattern was closest: F, layer cake, spotted or commitment?","How long did it take to find the answer?","What one change would have made the answer faster to find?"]},
      "What people often notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What people often notice in Your turn 3.** Most people jump to a heading, a number or a bold word first. Few read a long paragraph to the end, unless it is the one that answers their question. On pages with clear headings, many people read the headings and skip the rest: the layer-cake pattern. On pages with no headings, their reading is closer to the F-pattern, and they more often miss the answer or give up.",
      "Your notes are useful evidence for your own writing. The reader you watched most closely was you."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A welcome line at the top","The answer to the reader’s main question"],["Praise words: “world-class,” “amazing”","Facts the reader can check and use"],["Long paragraphs with several ideas","One idea per paragraph"],["Clever headings (“Make a splash!”)","Headings that say what is in the section"],["Bold on many words","Bold on a few words that scanners look for"],["Cutting facts to make the page short","Cutting the words the reader doesn’t need"]]}
    ]},
    {h:"Key words", body:[{terms:["scannable-text","marketese","f-pattern","layer-cake-pattern","commitment-pattern","inverted-pyramid"]}]}
   ],
   try:[
    {id:"w1u11-l1-x1", after:2, type:"mcq", q:"In Nielsen’s 1997 study, about what share of test users always scanned a new web page?", options:[
      {t:"About 16%", why:"16% was the share who read word by word."},
      {t:"About 79%", ok:true, why:"79% always scanned. Scanning was the usual way to meet a new page."},
      {t:"About half", why:"The share was much higher than half."},
      {t:"About 30%", why:"The share was much higher: most test users scanned."}]},
    {id:"w1u11-l1-x2", after:2, type:"match", q:"Match each rewrite in the 1997 study with how much it improved usability.", pairs:[
      ["Concise text, about half the words","58% better","It was the biggest single change."],
      ["A scannable layout","47% better","It used headings, lists and key words that stand out."],
      ["Objective language, no sales talk","27% better","Removing marketese still helped a lot."],
      ["All three together","124% better","Together, the changes more than doubled usability."]]},
    {id:"w1u11-l1-x3", after:3, type:"mcq", q:"According to Pernice’s NN/g article, what does an F-shaped reading pattern on a page usually tell the writer?", options:[
      {t:"The page is well designed, because an F-shaped path is what designers aim for", why:"The article says the opposite: it is not a shape to design for."},
      {t:"Readers on phones don’t scan", why:"The article says the F-pattern is still relevant on phones."},
      {t:"The page gives readers few cues, such as headings, bold words or lists", ok:true, why:"People fall back on the F-pattern when the page gives them no help."},
      {t:"Readers are reading every word carefully", why:"That is the commitment pattern. In the F-pattern, much of the text is missed."}]},
    {id:"w1u11-l1-x4", after:3, type:"mcq", q:"A coworker says: “People don’t read online at all, so the words on a web page don’t matter.” Which answer is more accurate?", options:[
      {t:"Most people scan first, then read closely the parts that answer their question", ok:true, why:"Scanning is common, but people do read the parts they need, and some read every word when it matters."},
      {t:"That’s right: people only look at pictures", why:"Research shows people scan text, headings and links. They don’t only look at pictures."},
      {t:"That’s wrong: almost everyone reads every word of a page, from the first line to the last", why:"Most people scan. Reading every word, the commitment pattern, is less common."},
      {t:"It depends only on the font size", why:"Font size matters for reading, but it doesn’t decide whether people scan."}]},
    {id:"w1u11-l1-x5", after:5, type:"sort", q:"Does each choice help or slow down a reader who scans?", buckets:["Helps a scanner","Slows a scanner down"], items:[
      {t:"A heading that starts with the informative words: “Refunds: how to get your money back”", b:0, why:"The first words say what the section is about."},
      {t:"One idea per paragraph", b:0, why:"Short paragraphs are easy to skip, so readers find the one they need."},
      {t:"The opening hours in a short list", b:0, why:"The eye can find one day in a second."},
      {t:"One paragraph of 12 lines with four topics", b:1, why:"The reader must read it all to find one fact."},
      {t:"Bold on every third word", b:1, why:"When many words are bold, none of them stand out."},
      {t:"A heading that says “Some things you might like to know”", b:1, why:"It says nothing about what is under it."}]},
    {id:"w1u11-l1-x6", after:6, type:"spot", q:"Tap the sentences that are marketese on this clinic’s page.", ask:"is marketese", parts:[
      {t:"Lakeview Dental is open Monday to Saturday, 8 a.m. to 6 p.m.", flag:false, why:"This is a fact every patient needs."},
      " ",
      {t:"Our world-class team delivers an unforgettable experience.", flag:true, why:"This is praise with no facts. Any clinic could say it."},
      " ",
      {t:"We accept most insurance plans; call us to check yours.", flag:false, why:"It is useful, and it says what to do."},
      " ",
      {t:"The best smile you’ll ever have, guaranteed!", flag:true, why:"This is a sales promise the reader can’t check."},
      " ",
      {t:"Parking is free behind the building.", flag:false, why:"This is a plain, useful fact."}]},
    {id:"w1u11-l1-x7", after:4, type:"mcq", q:"In the rewrite of the Westbrook Pool page, why does the closure come first?", options:[
      {t:"Because closures must always go first by law", why:"There is no such law. The reason is the reader."},
      {t:"Because it is the shortest sentence", why:"Length didn’t decide the order. Importance to visitors did."},
      {t:"Because it makes the pool sound less attractive, which is more honest", why:"Honesty matters, but the closure goes first because of what visitors need."},
      {t:"Because visitors who miss it may go to a closed pool", ok:true, why:"It matters to everyone who plans a visit this week. The most important point goes first."}]},
    {id:"w1u11-l1-x8", after:9, type:"mcq", q:"Which opening puts the most important information first on a page about a library closing for a day?", options:[
      {t:"The library is closed on Monday, May 12, for a staff training day.", ok:true, why:"It gives what, when and why in the first sentence."},
      {t:"Welcome to the Oak Street Library website! We are glad you are here.", why:"A welcome uses the best place on the page and says nothing."},
      {t:"Our staff work hard all year to bring you the best possible service.", why:"It praises the staff, but it gives no news."},
      {t:"In this update, we will tell you about some changes to our schedule.", why:"It promises news instead of giving it."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Check one page you look after", how:["Choose a web page, a club page, a store listing or a profile you write or help with.","Read only the title and the first two sentences. Do they answer the reader’s main question?","Find and cut one piece of marketese. Replace it with a fact.","Break one long paragraph into short ones, or into a list."]},
      {t:"Notice your own reading", how:["Do Your turn 3 on two different pages: one with clear headings and one without.","Note which pattern you used on each."]},
      {t:"Reflect", how:["Which habit from this lesson would help your own writing most?","Did any page make you read every word? What made you do it?"]}
     ],
     proof:"A starting page and a rewritten tennis court page in the Writing Lab. Notes on how you read one real web page. One page you look after, with a clearer start."},
   read:[
    {book:"fplg", where:"Section IV.a “How do people use the web?” and IV.b “Write for your users”", note:"Short, with examples from US government websites."},
    {book:"exowl", where:"“Online Writing & Presentations”", note:"Optional. How writing for the web differs from writing for print."}
   ]
  },
  /* ===================== LESSON 2 · Titles, headlines and links ===================== */
  {id:"w1u11-l2", title:"Titles, headlines and links", minutes:60,
   hook:{q:"A list of links on a city website is cut off on a phone. Which link would you most likely understand from its first two words?", options:["Parking permits: apply online","Information regarding the process of applying for a parking permit","Introducing our new online parking service"], answer:0,
     reveal:"**“Parking permits: apply online.”** The first two words, “Parking permits,” say what the link is about. In a 2009 NN/g study, people often saw only the first words of a link or list item. Links that started with words like “Information regarding” or “Introducing” gave them nothing to go on. This lesson is about the short texts people see first: titles, headlines, summaries and links."},
   goals:["Start titles, headlines and links with the words that carry the meaning","Write page titles that people can find, using GOV.UK’s rules","Choose headlines that tell instead of tease","Write link text and summaries that make sense on their own"],
   learn:[
    {h:"The words people see first", body:[
      {lead:"Titles, headlines and links are often read on their own: before anything else, and sometimes instead of anything else."},
      "A page title appears in search results, in the browser tab and in bookmarks. A headline appears in a news feed, an email or a list of articles. A link appears in the middle of a paragraph, or in a list of links that a [[screen-reader|screen reader]] reads aloud. Each one must make sense without the rest of the page.",
      {list:["**[[web-page-title|Page title]]:** the name of a web page, shown in search results and in the browser tab. On many sites it is also the main heading at the top of the page.","**[[headline|Headline]]:** the title of a news story, a blog post or a newsletter item.","**[[link-text|Link text]]:** the words you tap or click to follow a link."]},
      "These are the shortest texts you write, and often the most read."
    ]},
    {h:"The first two words", body:[
      "In 2009, Jakob Nielsen reported that people scanning a list often see only about the first two words of each item: a link, a headline or a line in a list.",
      "In one test, 80 users saw 20 links, each cut to its first **11 characters**, and guessed where each link went.",
      {list:["The best link, “Gift Cards,” was guessed by 85% of users.","The worst, a link that started “Introducing…,” was guessed by none of them.","35% of the links gave users no idea where they went."]},
      {fig:'<svg viewBox="0 0 340 236"><text class="s" x="8" y="16">Each link cut to its first 11 characters</text><rect class="d-sage" x="8" y="28" width="150" height="34" rx="6" stroke-width="1.5"/><text x="18" y="50" font-weight="bold">Gift Cards</text><text x="170" y="50">85% guessed it</text><rect class="d-rose" x="8" y="72" width="150" height="34" rx="6" stroke-width="1.5"/><text x="18" y="94" font-weight="bold">Introducing</text><text x="170" y="94">0% guessed it</text><text class="s" x="8" y="126">NN/g test, 2009 (above). Invented links (below):</text><rect class="d-rose" x="8" y="138" width="150" height="34" rx="6" stroke-width="1.5"/><text x="18" y="160" font-weight="bold">Information</text><text x="170" y="160">says nothing</text><rect class="d-sage" x="8" y="182" width="150" height="34" rx="6" stroke-width="1.5"/><text x="18" y="204" font-weight="bold">Parking: pr</text><text x="170" y="204">says the topic</text></svg>', alt:"Four links, each cut to its first 11 characters. From NN/g’s 2009 test: Gift Cards, guessed by 85% of users, and Introducing, guessed by 0%. Two invented examples: Information, which says nothing, and Parking: pr, which already says the topic.", cap:"When only the first words show, links that start with the topic still work."},
      "So start with the words that carry the meaning: the topic, the action, or the thing the reader is looking for. Unit 5 called this **[[front-loading]]**.",
      {table:[["Starts with filler","Starts with the meaning"],["Information about parking","Parking: prices and hours"],["How you can renew your passport","Renew your passport"],["A guide to recycling in our city","Recycling: what goes in each bin"],["Welcome to the spring sale","Spring sale: 20% off garden tools"]]}
    ]},
    {h:"Page titles that people can find", body:[
      "The UK government’s guide, *Writing to GOV.UK standards*, gives clear rules for page titles. A title should:",
      {list:["be **65 characters or less**, including spaces;","be **unique**, so readers don’t confuse it with another page;","use the **words your audience would search for**."]},
      "The last rule matters most. People search with their own words, not your organization’s words. A city may call a service “Residential Parking Zone Authorization,” but residents type “parking permit.”",
      "A good test: imagine the title alone in a list of search results, next to nine other pages. Would the right reader choose it? Would the wrong reader skip it?",
      {tip:"To check a title’s length, type it on its own line in the Writing Lab. The Draft panel shows “Characters per line.”"}
    ]},
    {h:"Before and after: titles and headlines", body:[
      {table:[["Before","After","Why"],["Our services","Book a bulky waste pickup","The reader’s task, in the reader’s words"],["News","Library hours change from April 1","It says what changed, and when"],["A splash of fun this summer!","Free swimming lessons for children: July and August","Facts instead of a pun"],["Frequently asked questions","Street parties: questions and answers","It names the topic"]]},
      "The after versions are longer, and that is fine. A title must be short enough to read at a glance, but it must still say something."
    ]},
    {h:"Tell, don’t tease", body:[
      "Some headlines **tell**: they give the news or the topic. Others **tease**: they hide the point to make you click. “You won’t believe what happened at the town meeting” teases. “Town votes to close Main Street to cars on Sundays” tells.",
      "Teasers may catch an eye in a feed, but they don’t help people who scan, search or use a screen reader. When a teaser promises more than the page gives, it becomes [[clickbait]], and readers learn not to trust the source. The Digital Foundations track shows how to spot clickbait as a reader.",
      "Puns, idioms and jokes cause problems too. Readers of English as a second language may miss them, translation tools often get them wrong, and they rarely match the words people search for.",
      {table:[["Teases","Tells"],["This one trick will change how you heat your home","Heating bills: five ways to use less energy at home"],["Big changes are coming to your bin day","Bin collection moves to Thursday from March 3"],["Is your password safe?","How to make a strong password in three steps"]]}
    ]},
    {h:"Titles for three pages", body:[
      {h:"Your turn 1"},
      "Write titles and summaries in the lab, from a brief.",
      {lab:"write", tool:"draft", task:"w1u11-l2-s1", words:[30,140], textLabel:"Your brief", t:"Your turn 1: titles for three pages",
       prompt:"For each of the three pages in the brief, write a page title of 65 characters or less and a one-sentence summary. Start each title with the words a reader would search for.",
       text:"**Titles for three pages.**\n\n**Page A.** A city web page about street parties. Residents can close their street to cars for a party. They must apply at least six weeks before. It is free. The city puts up the road-closed signs.\n\n**Page B.** A clinic web page. From January, the clinic will stay open until 8 p.m. on Tuesdays and Thursdays. Other days stay the same. Patients can book evening appointments by phone or online.\n\n**Page C.** A blog post by a volunteer gardener. She grew tomatoes in pots on a small apartment balcony for two summers. The post shares what worked and what didn’t.\n\n**Your job:** for each page, write:\n1. a page title (65 characters or less, including spaces)\n2. a one-sentence summary that adds what the title doesn’t say\n\nPut each title on its own line. “Characters per line” in the Draft panel shows each title’s length.",
       rubric:["Each title is 65 characters or less","Each title starts with words a reader would search for","Each title says what the page is about, with no pun or teaser","Each summary adds something the title doesn’t say","I used only facts from the brief"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**Page A:** “Street parties: apply to close your road” (40 characters). Summary: “Apply at least six weeks before your party; it’s free, and the city puts up the signs.”","**Page B:** “Evening appointments: open until 8 p.m. Tuesday and Thursday” (60 characters). Summary: “From January, book an evening appointment by phone or online.”","**Page C:** “Growing tomatoes on a small balcony: what worked for me” (55 characters). Summary: “I grew tomatoes in pots for two summers, and here is what worked and what failed.”"]},
      "Your titles may use different words. Check that a reader who searches for “street party,” “evening appointment” or “balcony tomatoes” would find your page and choose it."
    ]},
    {h:"Links that say where they go", body:[
      "Link text should tell the reader where the link goes, or what will happen when they tap it. GOV.UK’s page “Write effective links” and Section IV.i of the Federal Plain Language Guidelines both give this advice. NN/g lists descriptive link text as one way to help readers who scan in an F-pattern.",
      "**[[generic-link-text|Generic link text]]**, such as “click here,” “here,” “more” or “read more,” says nothing on its own. It fails three kinds of reader:",
      {list:["**People who scan.** Links stand out, so the eye jumps to them. “Click here” gives the eye nothing to read.","**People who use screen readers.** Many of them listen to a list of all the links on a page, without the sentences around them. Ten links that all say “read more” are useless.","**People on phones.** A one-word link such as “here” is a small target, easy to miss with a finger."]},
      "The Web Content Accessibility Guidelines (WCAG) also ask that the purpose of each link is clear from its text, or from its text and the sentence around it.",
      {table:[["Generic","Descriptive"],["To renew your card, click here.","Renew your library card online."],["For details, see here.","See the full list of bus routes."],["Read more","Read more about the new bin rules"],["Download","Download the application form (PDF, 300 KB)"]]},
      "GOV.UK adds some more habits:",
      {list:["**Front-load link text.** Start a link to a task with a verb: “Pay your water bill.”","**Consider using the title of the page the link goes to** as the link text, so readers know they arrived in the right place.","**If a link goes straight to a file, give its format and size,** as in “Application form (PDF, 19.5 KB).” A large file can be slow and expensive on a phone.","**Don’t use the same link text for two different pages.**"]}
    ]},
    {h:"Fix the links", body:[
      {h:"Your turn 2"},
      "Use paper or a notes app. Here is part of a library page. Rewrite it so that every link makes sense on its own. Underline the words you would make into links.",
      {ex:"To renew your library card, click here. Our opening hours can be found here. If you want to join the summer reading challenge for children, read more. You can also download our membership form (it is a 4 MB PDF file).", label:"A library page"},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      "Here is one good rewrite. The link text is in bold.",
      {list:["**Renew your library card** online.","See our **opening hours**.","Join the **children’s summer reading challenge**.","Download the **membership form (PDF, 4 MB)**."]},
      "Read the bold words alone: “Renew your library card,” “opening hours,” “children’s summer reading challenge,” “membership form (PDF, 4 MB).” Each one says where it goes. The text is also shorter, because the link words do the work that “click here” only pointed to."
    ]},
    {h:"A summary under the title", body:[
      "Many pages show a short **[[page-summary|summary]]** under the title. It tells readers whether they are in the right place. GOV.UK’s page “Write clear summaries” gives these rules:",
      {list:["**Keep it to 160 characters or less,** including spaces. If it must be longer, cover the main point in the first 160.","**Don’t repeat the title.** Use as few of its words as possible, and add important words that aren’t in it.","**Make it active, with a verb,** and don’t name the kind of page (“This page is about…”)."]},
      {ex:"Title: Apply for a parking permit\nWeak summary: This page gives information about parking permits.\nBetter summary: Apply online if you live in zones A to D. A permit costs $40 a year.", label:"A title and two summaries"},
      "Search engines often show a short text under each result. Sometimes it is the summary the site wrote (the [[meta-description|meta description]]), and sometimes it is text the search engine picks from the page. A clear summary and a clear first paragraph help in both cases."
    ]},
    {h:"Headlines in your feed", body:[
      {h:"Your turn 3"},
      "Open a news app, a news site or a social feed you already use. Don’t copy or share anything. On paper:",
      {ol:["Read the first ten headlines.","Mark each one **T** (it tells: you know the news) or **Q** (it teases: you have to click to find out).","For two of the teasers, write a headline that tells. If you can’t, because the teaser hides every fact, write what you would need to know."]},
      "What people often find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What people often find in Your turn 3.** News sites usually have more headlines that tell. Social feeds and video sites often have more teasers. Rewriting a teaser is often impossible without opening the article, because the teaser hides the one fact you need. A reader has the same problem.",
      "When a headline tells, you can decide in a second whether to read on. That helps the reader even when they don’t click."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with filler: “Information about…”","Start with the topic: “Parking: prices and hours”"],["The organization’s words: “Residential zone authorization”","The reader’s search words: “parking permit”"],["Teasers and puns","Headlines that tell the news"],["“Click here” and “read more”","Link text that says where it goes"],["A summary that repeats the title","A summary that adds who, what or the main rule"],["Two pages with the same title","A unique title for every page"]]}
    ]},
    {h:"Key words", body:[{terms:["web-page-title","headline","link-text","generic-link-text","page-summary","front-loading","clickbait"]}]}
   ],
   try:[
    {id:"w1u11-l2-x1", after:1, type:"mcq", q:"In NN/g’s 2009 test, links were cut to their first 11 characters. What did the test find?", options:[
      {t:"Most users guessed every link correctly", why:"35% of the links gave users no idea where they went."},
      {t:"Links that started with “Introducing…” were guessed more often, because they sound friendly and new", why:"That link was guessed by no one."},
      {t:"“Gift Cards” was guessed by 85% of users, and a link that started “Introducing…” by none", ok:true, why:"Links whose first words carried the meaning worked; filler words gave users nothing."},
      {t:"Users read the whole link even when it was cut", why:"They couldn’t: the rest of the link was hidden. That was the point of the test."}]},
    {id:"w1u11-l2-x2", after:1, type:"mcq", q:"A phone shows only the first 11 characters of each link. Which link still works?", options:[
      {t:"Information about opening hours", why:"The first 11 characters are “Information,” which says nothing."},
      {t:"Opening hours and holiday closures", ok:true, why:"“Opening hou” already shows the topic."},
      {t:"Click here for our opening hours", why:"“Click here ” tells the reader nothing."},
      {t:"Our updated opening hours", why:"“Our updated” hides the topic until later."}]},
    {id:"w1u11-l2-x3", after:2, type:"mcq", q:"What length does GOV.UK’s guide give for a page title?", options:[
      {t:"30 characters or less", why:"GOV.UK’s limit is longer than this."},
      {t:"65 words or less", why:"The limit is in characters, not words."},
      {t:"100 characters or less, not counting spaces", why:"The limit is shorter, and spaces count."},
      {t:"65 characters or less, including spaces", ok:true, why:"That is the rule in “Write clear titles.”"}]},
    {id:"w1u11-l2-x4", after:3, type:"sort", q:"Is each page title good, or does it need work?", buckets:["Good title","Needs work"], items:[
      {t:"Renew your passport", b:0, why:"It names the task, in the words people search for."},
      {t:"Our services", b:1, why:"It could be any page on any website."},
      {t:"Bin collection days by street", b:0, why:"It says exactly what the reader will find."},
      {t:"Welcome!", b:1, why:"It says nothing about the page."},
      {t:"Recycling: what goes in each bin", b:0, why:"It starts with the topic and says what the page answers."},
      {t:"Some news about changes", b:1, why:"Which news? Which changes? It gives nothing to search for."}]},
    {id:"w1u11-l2-x5", after:4, type:"mcq", q:"Which headline tells instead of teasing?", options:[
      {t:"You won’t believe what the council decided", why:"It hides the decision to make you click."},
      {t:"Dogs allowed off-leash in Hill Park from May 1", ok:true, why:"The news, the place and the date are all in the headline."},
      {t:"Big news for dog owners!", why:"It promises news but doesn’t give it."},
      {t:"Is your street on the list?", why:"It is a question that hides the answer."}]},
    {id:"w1u11-l2-x6", after:7, type:"spot", q:"Tap the weak link texts in this paragraph. (The links are the tappable parts.)", ask:"is weak link text", parts:[
      "To apply, ",
      {t:"click here", flag:true, why:"It is generic and doesn’t say where it goes."},
      ". You can ",
      {t:"check the bus schedule", flag:false, why:"It says where the link goes."},
      " before you travel. For prices, ",
      {t:"read more", flag:true, why:"It is generic. “Read more” about what?"},
      ". ",
      {t:"Download the volunteer form (PDF, 150 KB)", flag:false, why:"It names the file, its format and its size."},
      "."]},
    {id:"w1u11-l2-x7", after:7, type:"match", q:"Match each generic link with a descriptive one.", pairs:[
      ["Click here to pay","Pay your water bill online","It names the task, starting with a verb."],
      ["More","More about the new bin rules","It says more about what."],
      ["Download","Download the menu (PDF, 1 MB)","It names the file, its format and its size."],
      ["See here for times","Train times to the airport","The topic comes first."]]},
    {id:"w1u11-l2-x8", after:10, type:"mcq", q:"The title is “Book a bulky waste pickup.” Which summary follows GOV.UK’s rules best?", options:[
      {t:"This page is about bulky waste pickups.", why:"It names the kind of page and repeats the title."},
      {t:"Welcome to our bulky waste page.", why:"It repeats the title and adds nothing."},
      {t:"Read on to find out everything you need to know about our bulky waste pickup service.", why:"It promises information instead of giving it."},
      {t:"Book online up to two weeks ahead. Each pickup costs $25 for up to five items.", ok:true, why:"It adds what the title doesn’t say: when to book and the price."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Fix the words people see first", how:["Choose a page, post, document or email you will send this week.","Check its title or subject: does it start with the words a reader would search for?","Find every “click here” or “read more,” and rewrite it so it says where it goes."]},
      {t:"Search like your reader", how:["Think of a page you or your group has online.","Write down three words a stranger would type to find it.","Are those words in the title? If not, rewrite the title."]},
      {t:"Reflect", how:["Which was harder: making a title short, or making it say something?","Did you notice teasers in your feed after this lesson?"]}
     ],
     proof:"Titles and summaries for three pages in the Writing Lab. A rewritten library page with descriptive links. Notes on ten headlines."},
   read:[
    {book:"govukw", where:"Writing guidelines: “Write clear titles” and “Write effective links”", note:"Short pages with the rules this lesson uses."},
    {book:"govukw", where:"Writing guidelines: “Write clear summaries”", note:"The rules for the summary under a page title."},
    {book:"fplg", where:"Section IV.i “Write effective links”", note:"Optional. Examples of good and bad link text."}
   ]
  },
  /* ===================== LESSON 3 · Web pages people can use ===================== */
  {id:"w1u11-l3", title:"Web pages people can use", minutes:65,
   hook:{q:"A library web page explains how to renew books. Where should the ways to renew go?", options:["After the history of the library and its rules","At the top, right under the title","In a PDF, linked at the bottom of the page"], answer:1,
     reveal:"**At the top.** Almost everyone who opens a “Renew your books” page wants to do one thing: renew. Put that task first, and the rules and details after it. A page built around what readers came to do is faster to use. This lesson shows how to plan and write one."},
   goals:["Plan a page around a user need and its top task","Use a simple shape for task pages: title, summary, top task, details, help","Break a page into chunks with headings, short paragraphs and lists","Cut formal language and print habits that don’t work on the web"],
   learn:[
    {h:"Start with what the reader needs to do", body:[
      {lead:"A useful web page starts from one question: what did the reader come here to do?"},
      "*Writing to GOV.UK standards* starts every page from a **[[user-need|user need]]**: something a real person needs to do or know. The Federal Plain Language Guidelines say the same in Section IV.c: “Identify your users and their top tasks.”",
      "A **[[top-task|top task]]** is the thing most visitors to a page came to do. On a pool page, it is checking the hours. On a bin page, it is finding the collection day. On a clinic page, it is booking an appointment.",
      "A short way to write a user need down is: who needs what, and why? For example: “A resident needs to know which day the bins are collected, so they can put them out the night before.” If a sentence on the page doesn’t help meet that need, ask whether it belongs on this page.",
      {key:"Put the top task at the top. Everything else is a detail."}
    ]},
    {h:"A shape for a task page", body:[
      "Most pages that help people do something can follow one shape:",
      {ol:["**Title:** the task, in the reader’s words: “Renew your library books.”","**Summary:** one or two sentences with the main rule or answer.","**The top task:** the steps, the hours, the price or the button.","**Details under headings:** exceptions, rules and less common questions, each under a clear heading.","**Help:** who to contact, and how, if something goes wrong."]},
      {fig:'<svg viewBox="0 0 340 312"><defs><marker id="w11a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="40" y="6" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle" font-weight="bold">1. Title</text><text class="s" x="170" y="43" text-anchor="middle">the task, in the reader’s words</text><path class="d-ink" d="M170 52 V64" stroke-width="2" marker-end="url(#w11a1)"/><rect class="d-panel" x="40" y="68" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="88" text-anchor="middle" font-weight="bold">2. Summary</text><text class="s" x="170" y="105" text-anchor="middle">the main rule or answer</text><path class="d-ink" d="M170 114 V126" stroke-width="2" marker-end="url(#w11a1)"/><rect class="d-gold" x="40" y="130" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="150" text-anchor="middle" font-weight="bold">3. The top task</text><text class="s" x="170" y="167" text-anchor="middle">steps, hours, price, button</text><path class="d-ink" d="M170 176 V188" stroke-width="2" marker-end="url(#w11a1)"/><rect class="d-panel" x="40" y="192" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="212" text-anchor="middle" font-weight="bold">4. Details under headings</text><text class="s" x="170" y="229" text-anchor="middle">exceptions, rules, rarer questions</text><path class="d-ink" d="M170 238 V250" stroke-width="2" marker-end="url(#w11a1)"/><rect class="d-sage" x="40" y="254" width="260" height="52" rx="8" stroke-width="2"/><text x="170" y="275" text-anchor="middle" font-weight="bold">5. Help</text><text class="s" x="170" y="293" text-anchor="middle">who to contact, and how</text></svg>', alt:"Five boxes in a column, joined by arrows. 1. Title: the task, in the reader’s words. 2. Summary: the main rule or answer. 3. The top task: steps, hours, price, button. This box is highlighted. 4. Details under headings: exceptions, rules, rarer questions. 5. Help: who to contact, and how.", cap:"A shape for a task page: the top task comes before the details."}
    ]},
    {h:"Before and after: renewing library books", body:[
      {ex:"Renewing Items\n\nThe Oakdale Public Library was founded in 1952 and has served the community for over seventy years. We are committed to making our collections available to all members. Items may be renewed a maximum of two times, unless another member has placed a hold on the item, in which case renewal is not possible. Renewals can be done online through your account, by telephone during opening hours, or in person at the front desk, and you will need your card number and PIN. Please note that fines are no longer charged for late items, but you will not be able to borrow new items if you have any item that is more than 30 days late.", label:"Before"},
      {ex:"Renew your library books\n\nYou can renew each item up to two times. You need your card number and PIN.\n\nHow to renew\n• Online: sign in to your account\n• By phone, during opening hours\n• At the front desk\n\nWhen you can’t renew\nIf another member has put a hold on the item, you can’t renew it.\n\nLate items\nThere are no late fines. But if any item is more than 30 days late, you can’t borrow new items until you return it.", label:"After"},
      "The title now names the task. The main rule is in the summary. The three ways to renew are a list. The exceptions have their own headings, so a reader with one question can jump to it. The library’s history is gone: it belongs on an About page. Every other fact is still there."
    ]},
    {h:"Chunks: headings, short paragraphs and lists", body:[
      "A web page is easier to scan when it is broken into chunks: short sections with headings, short paragraphs and lists.",
      {list:["**Headings** say what is in each section. Unit 5 showed {{headings-and-sections|how to write them}}. [[question-heading|Question headings]] such as “Can I renew online?” work well when readers come with questions. [[statement-heading|Statement headings]] give the answer at once.","**Short paragraphs.** GOV.UK’s guide says paragraphs should have no more than five sentences, and suggests splitting sentences of over 25 words.","**Lists.** Use a [[numbered-list|numbered list]] for steps that happen in order, and a [[bulleted-list|bulleted list]] for options or facts with no order.","**Tables** suit facts that compare on the same points, such as prices for members and non-members."]},
      "A page with no chunks is a [[wall-of-text|wall of text]]. Unit 4 showed how to break one up."
    ]},
    {h:"Write a task page", body:[
      {h:"Your turn 1"},
      "Now plan and write a task page in the lab.",
      {lab:"write", tool:"outline", task:"w1u11-l3-s1", words:[100,220], textLabel:"Your brief", t:"Your turn 1: a page for booking table tennis",
       prompt:"Write a task page for booking a table tennis table at the community center, using the facts in the brief. Start with the top task, then add details under headings. Check the heading map in the Outline tool.",
       text:"**A page for booking table tennis.**\n\nThe Greenway Community Center has two table tennis tables. Most people who visit this page want to book a table.\n\n**The facts:**\n- Book online on the booking page, or at the front desk.\n- You can book up to three days ahead.\n- Each booking is 45 minutes.\n- Members: free. Non-members: $4 per booking.\n- The center lends paddles and balls. Leave your ID card at the desk while you use them.\n- If you can’t come, cancel at least two hours before, so someone else can play.\n- If you miss two bookings without canceling, you can’t book online for a month.\n- The tables are in Room 5, on the second floor. There is an elevator.\n- Questions: call the front desk.\n\n**Your job:** write the page: a title, a summary, the top task first, then details under headings. Start a heading line with # and a space. Use only these facts.",
       rubric:["The title names the task in the reader’s words","The summary gives the main rule or answer","How to book comes before the details","Details are under headings that say what each section is about","Steps or options are in a list","I used only facts from the brief"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"# Book a table tennis table\n\nYou can book up to three days ahead. Each booking is 45 minutes.\n\n# How to book\n• Online: on the booking page\n• In person: at the front desk\n\n# Prices\n• Members: free\n• Non-members: $4 per booking\n\n# Paddles and balls\nThe center lends paddles and balls. Leave your ID card at the desk while you use them.\n\n# If you can’t come\nCancel at least two hours before, so someone else can play. If you miss two bookings without canceling, you can’t book online for a month.\n\n# Where to find the tables\nThe tables are in Room 5, on the second floor. There is an elevator.\n\nQuestions? Call the front desk.", label:"A model page (# marks a heading in the lab)"},
      {list:["**The title** is the task, in the words people use.","**The summary** gives the two rules most people need.","**The top task comes first,** then prices, then less common details.","**Each heading says what is under it,** so a reader with one question can jump to the answer.","Your page may group things differently. Check your heading map: could a visitor find the price at a glance?"]}
    ]},
    {h:"Don’t paste print onto the web", body:[
      "Many web pages start life as a flyer, a letter or a report. The Federal Plain Language Guidelines warn against moving print to the web unchanged (Section IV.e, “Repurpose print material for the web”) and against putting everything in PDFs (IV.f, “Avoid PDF overload”).",
      {list:["**A PDF is hard to use on a phone.** The reader has to download it, then zoom and scroll on a small screen. Write the content as a web page, and offer a PDF only when people need to print it.","**Print openings don’t fit the web.** A letter starts “Dear resident.” A report starts with background. A web page starts with the answer.","**Formal phrases waste the best place on the page.** Section IV.h of the guidelines is called “Avoid meaningless formal language.”"]},
      {table:[["Meaningless formal language","What to write instead"],["Welcome to the official website of the Water Office.","(Cut it. Start with the task.)"],["The purpose of this page is to provide information about…","(Cut it. Give the information.)"],["It should be noted that late payments may incur a fee.","If you pay late, you may have to pay a $10 fee."],["Please do not hesitate to contact us.","Questions? Call 555-0142, Monday to Friday."]]}
    ]},
    {h:"Cut the formal language", body:[
      {h:"Your turn 2"},
      "Use paper or a notes app. Here is the opening of a web page.",
      {ex:"Welcome to the official website of the Brookfield Water Office. We are pleased to provide this information to our valued customers. The purpose of this page is to inform you about matters relating to the payment of bills. Bills can be paid online, by phone or at our office on Main Street. It should be noted that payments received after the due date may incur a late fee of $10. Should you have any questions, please do not hesitate to contact us.", label:"A water bill page"},
      {ol:["Cross out every sentence that tells the reader nothing.","Write the page again in 50 words or fewer, with a title and the top task first."]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Pay your water bill\n\nYou can pay online, by phone or at our office on Main Street.\n\nIf you pay after the due date, you may have to pay a $10 late fee.\n\nQuestions? Contact the Water Office.", label:"A model"},
      "The welcome, “We are pleased to provide…” and “The purpose of this page…” carried no information, so they are gone. The last sentence became a short line that says what to do. On a real page, “Contact the Water Office” would be a link to the contact page, or a phone number."
    ]},
    {h:"Every page can be page one", body:[
      "Many readers arrive from a search engine or a link in a message, straight into the middle of a website. They haven’t read the home page or the page before.",
      {list:["**Say what the page is about** in the title and the first lines, even if the menu already shows it.","**Don’t write “as explained above” or “see the previous page.”** Repeat the one fact the reader needs, or link to it with descriptive link text.","**Spell out abbreviations** the first time you use them on each page.","**Show the date** on news and on anything that changes, so readers know it is current."]},
      {h:"Test it with one task"},
      "The Federal Plain Language Guidelines end with testing (Section V). For a web page, the simplest test is a task: ask someone to find one thing, and watch. Unit 8 shows more ways to {{testing-with-readers|test with readers}}."
    ]},
    {h:"Test a page with one person", body:[
      {h:"Your turn 3"},
      "Ask one person (a friend, a family member or a coworker) to help you with a short test. Use the table tennis page you wrote in the lab, or a real page you look after. Don’t use a private or work-confidential page.",
      {ol:["Give them one task, such as “Find out what it costs a non-member.” Don’t show them where.","Watch without helping. Note where they look first, and how long it takes.","Ask: “Was anything confusing?”","Write down one change you would make."]},
      "What people often find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What people often find in Your turn 3.** Testers find an answer quickly when it is under a clear heading, and slowly when it is inside a paragraph. They often look for words the writer didn’t use: they look for “price” when the heading says “Fees.” That is a sign to use the reader’s words.",
      "Even one test with one person can show a problem you couldn’t see as the writer, because you already know where everything is."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting with history or a welcome","Start with the top task"],["One long block of text","Short sections with headings, short paragraphs and lists"],["Everything in a PDF","A web page, with a PDF only for printing"],["“As explained on the previous page”","Repeat the fact, or link to it"],["The organization’s words in headings","The words readers use"],["Guessing whether the page works","Test it with one person and one task"]]}
    ]},
    {h:"Key words", body:[{terms:["user-need","top-task","question-heading","statement-heading","numbered-list","bulleted-list","wall-of-text"]}]}
   ],
   try:[
    {id:"w1u11-l3-x1", after:0, type:"mcq", q:"What is a top task?", options:[
      {t:"The task that matters most to the organization’s managers", why:"A top task is about visitors, not managers."},
      {t:"The first step in a numbered list", why:"A step is part of a task. The top task is the main reason people visit."},
      {t:"The thing most visitors to a page came to do", ok:true, why:"For example, checking the hours on a pool page."},
      {t:"A task that only experts can do", why:"Top tasks are usually common, everyday tasks."}]},
    {id:"w1u11-l3-x2", after:0, type:"match", q:"Match each page with its likely top task.", pairs:[
      ["A pharmacy’s opening-hours page","Check if it is open now","Most visitors want to know if they can go now."],
      ["A city’s bin collection page","Find my collection day","The day decides when to put the bins out."],
      ["A train company’s delays page","See if my train is on time","Visitors have a train to catch."],
      ["A gym’s class page","Book a place in a class","Visitors want to reserve a spot."]]},
    {id:"w1u11-l3-x3", after:1, type:"order", q:"Put the parts of a task page in the order this lesson suggests.", items:[
      {t:"A title that names the task", why:"Readers see first whether they are in the right place."},
      {t:"A summary with the main rule or answer", why:"Many readers need nothing more."},
      {t:"The top task: steps, price or button", why:"This is what most visitors came to do."},
      {t:"Details and exceptions under headings", why:"These are for readers with less common questions."},
      {t:"Who to contact for help", why:"This is for anyone who is still stuck."}]},
    {id:"w1u11-l3-x4", after:3, type:"mcq", q:"What does GOV.UK’s guide say about the length of paragraphs?", options:[
      {t:"No more than five sentences", ok:true, why:"That is the rule on GOV.UK’s “Use clear language” page."},
      {t:"Exactly one sentence each", why:"One-sentence paragraphs have their uses, but that isn’t the rule."},
      {t:"No more than ten sentences", why:"The GOV.UK limit is shorter."},
      {t:"There is no limit on the web", why:"GOV.UK gives a limit, because short paragraphs are easier to scan."}]},
    {id:"w1u11-l3-x5", after:3, type:"sort", q:"Which kind of list fits each one?", buckets:["Numbered list","Bulleted list"], items:[
      {t:"Steps to reset your password", b:0, why:"Steps happen in order."},
      {t:"Ways to pay: card, cash or phone", b:1, why:"These are options with no order."},
      {t:"How to set up the printer", b:0, why:"A sequence: each step depends on the one before."},
      {t:"What to bring: ID, your letter and a pen", b:1, why:"Things to bring, in any order."},
      {t:"How to join the video call", b:0, why:"These are steps in order."},
      {t:"Rooms you can book: Room 2, Room 5 and the hall", b:1, why:"These are options with no order."}]},
    {id:"w1u11-l3-x6", after:6, type:"spot", q:"Tap the sentences that are meaningless formal language.", ask:"is meaningless formal language", parts:[
      {t:"Welcome to the official website of Lakeside City.", flag:true, why:"It uses the top of the page and tells the reader nothing."},
      " ",
      {t:"Recycling is collected every Tuesday.", flag:false, why:"This is the fact most readers came for."},
      " ",
      {t:"It should be noted that glass is not collected.", flag:true, why:"“It should be noted that” adds nothing. Write: “We don’t collect glass.”"},
      " ",
      {t:"Take glass to the bottle bank on River Street.", flag:false, why:"This is a clear action."},
      " ",
      {t:"Please do not hesitate to contact us.", flag:true, why:"It is formal and empty. Say how to contact you."}]},
    {id:"w1u11-l3-x7", after:6, type:"mcq", q:"A school puts its term dates only in a PDF. Why does the Federal Plain Language Guidelines’ advice suggest a web page instead?", options:[
      {t:"PDFs can’t show dates or tables correctly on most computers", why:"They can. The problem is reading them on a small screen."},
      {t:"A PDF is slow and hard to read on a small screen", ok:true, why:"A web page fits any screen. Offer a PDF only for people who need to print."},
      {t:"PDFs can’t be printed", why:"Printing is what PDFs are good for."},
      {t:"Schools aren’t allowed to use PDFs", why:"There is no such rule. The advice is about readers."}]},
    {id:"w1u11-l3-x8", after:9, type:"mcq", q:"Leticia’s page says: “As explained on the previous page, you need form B2.” What is the problem?", options:[
      {t:"The sentence is too short", why:"Length isn’t the problem."},
      {t:"Forms should never be mentioned by name or number on web pages", why:"Mentioning the form is fine. Pointing to a page the reader may not have seen isn’t."},
      {t:"It should say “above” instead of “previous page”", why:"Both point to something the reader may not have read."},
      {t:"Readers from a search may never have seen the previous page", ok:true, why:"Every page can be page one. Say what form B2 is, or link to it."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Rewrite one task page", how:["Choose a page, a document or a notice that helps people do something: book, pay, join, find.","Write its user need in one line: who needs what, and why?","Move the top task to the top, and put the details under headings.","Cut one sentence of meaningless formal language."]},
      {t:"Test it", how:["Ask one person to do one task with your page, and watch.","Note one change, and make it."]},
      {t:"Reflect", how:["What did your tester look for first?","Which part of the page shape was hardest to write: the summary, the top task or the headings?"]}
     ],
     proof:"A table tennis booking page in the Writing Lab. A shorter water bill page. Notes from a short test with one person."},
   read:[
    {book:"fplg", where:"Section IV.c “Identify your users and their top tasks,” IV.d “Write web content” and IV.e “Repurpose print material for the web”", note:"How to plan a page around what users came to do."},
    {book:"govukw", where:"Writing guidelines: “Create a clear structure for your content”", note:"Headings, chunks and the order of information on a page."},
    {book:"twe2", where:"Chapter 6 “User Experience Design and Technical Communication”", note:"Optional. Writing as part of designing for users."}
   ]
  },
  /* ===================== LESSON 4 · Social posts, newsletters and blogs ===================== */
  {id:"w1u11-l4", title:"Social posts, newsletters and blogs", minutes:65,
   hook:{q:"Your neighborhood group posts about a park cleanup on Saturday. In the feed, people see only the first line before “…more.” Which first line works best?", options:["Hi everyone! Hope you’re all having a great week, and see you soon 😊","As many of you know, our group has always cared about the park…","Park cleanup Saturday, 9 a.m., main gate: gloves provided"], answer:2,
     reveal:"**The one with the news.** In a feed, the first line is often all people see before they scroll on. “Hi everyone!” and background use that line for nothing. This lesson applies the point-first habit to social posts, newsletters and blog posts."},
   goals:["Write a social post with the news in the first line","Use hashtags, emoji and links so that everyone can read them","Plan a newsletter: a subject line that names the main item, the most important item first","Open a blog post with its point, and keep your own voice","Post honestly and safely"],
   learn:[
    {h:"Short forms in busy places", body:[
      {lead:"Posts, newsletters and blog posts are read in feeds and inboxes, next to dozens of others."},
      "Most apps show only the first line or two of a post, then cut it with “…more” or “See more.” Email apps show the subject line and the first words of the message. Search results show a title and a line or two of text. In each case, the reader decides from a few words whether to read on.",
      "So the habits from lessons 1 and 2 matter even more here: the point first, the reader’s words, and facts instead of sales talk.",
      "Each platform has its own length limits and image sizes, and they change often. Check the current rules on the platform itself. The Visual Design track covers image sizes for posts in {{social-formats-safe-zones}}."
    ]},
    {h:"A social post in four parts", body:[
      "A **[[social-post|social post]]** for a group, a business or an event usually works best in this order:",
      {ol:["**The first line:** the news or the main point, with what and when.","**Details:** where, who it is for, what to bring, the price.","**The action:** what to do next, and a link or a place to do it.","**Hashtags, if you use them:** a few, at the end."]},
      {fig:'<svg viewBox="0 0 340 260"><rect class="d-panel" x="30" y="6" width="280" height="246" rx="12" stroke-width="2"/><circle class="d-softf" cx="56" cy="32" r="12"/><text class="s" x="76" y="37">Neighborhood group</text><rect class="d-gold" x="44" y="54" width="252" height="34" rx="6" stroke-width="1.5"/><text x="56" y="76" font-weight="bold">1. First line: the news</text><path class="d-ink" d="M30 102 H310" stroke-width="1.5" stroke-dasharray="6 4"/><text class="s" x="298" y="120" text-anchor="end">…more (the feed cuts here)</text><rect class="d-lup" x="44" y="130" width="252" height="30" rx="6" stroke-width="1.5"/><text class="s" x="56" y="150">2. Details: where, who, cost</text><rect class="d-lup" x="44" y="168" width="252" height="30" rx="6" stroke-width="1.5"/><text class="s" x="56" y="188">3. Action: what to do, and the link</text><rect class="d-sage" x="44" y="206" width="252" height="30" rx="6" stroke-width="1.5"/><text class="s" x="56" y="226">4. One or two hashtags</text></svg>', alt:"A drawing of a post in a feed. At the top, the group’s name. Then a highlighted box: 1. First line: the news. Under it, a dashed line labeled …more, the feed cuts here. Below the line: 2. Details: where, who, cost. 3. Action: what to do, and the link. 4. One or two hashtags.", cap:"Only the part above the dashed line may be seen. Put the news there."},
      "One post, one message. If you have three announcements, write three posts or a newsletter."
    ]},
    {h:"Before and after: a library post", body:[
      {ex:"Hello friends!! 😊📚✨ We hope everyone is enjoying the lovely weather lately! As you may know, our library has always believed that reading is for everyone, and so we are super excited to share some amazing news with you all… Read on to find out more!! #library #books #reading #fun #community #news #weekend", label:"Before"},
      {ex:"Free story time for children aged 3 to 6 starts this Saturday at 10:30 a.m. 📚\n\nIt runs every Saturday in the children’s room, for 30 minutes. You don’t need to book.\n\nSee the dates and this month’s books on our website: (link)\n\n#StoryTime", label:"After"},
      "The first line now carries the news: what, for whom and when. The details are short. There is one emoji, at the end of a sentence, and one hashtag. The “amazing news” is no longer hidden behind “Read on.”"
    ]},
    {h:"Hashtags, emoji and links", body:[
      {list:["**Hashtags.** Use a few that people search for or follow. Start each word with a capital letter, as in #StoryTime or #CityParkCleanup. This is a [[camelcase-hashtag|CamelCase hashtag]]. Readers see the words more easily, and screen readers are more likely to read them as words.","**Emoji.** [[screen-reader|Screen readers]] read each emoji aloud by its name, such as “books” or “smiling face with smiling eyes.” A row of five emoji becomes a long string of words. Use a few, put them at the end of a sentence, and don’t use an emoji in place of a word that carries meaning.","**Links.** Say in words what the link is, as in lesson 2. Some apps show a preview of the page, and some don’t.","**Images.** Images in posts need text too. Many apps have a field for [[alt-text|alt text]] when you add an image. Lesson 5 shows how to write it.","**Plain words.** Abbreviations, in-jokes and slang keep out the readers you want to reach, including people who read English as a second language."]}
    ]},
    {h:"Write a post", body:[
      {h:"Your turn 1"},
      "Write a post in the lab, from a brief.",
      {lab:"write", tool:"draft", task:"w1u11-l4-s1", words:[25,80], textLabel:"Your brief", t:"Your turn 1: a post for a clothes swap",
       prompt:"Write a social post for a neighborhood clothes swap, from the brief. Put the news in the first line, then the details, then the action. Use one or two hashtags at most.",
       text:"**A post for a clothes swap.**\n\nYou help run a neighborhood group. Write a post for its social media page.\n\n**The facts:**\n- A free clothes swap: bring clean clothes you don’t wear, and take home clothes you like.\n- Sunday, April 14, 11 a.m. to 2 p.m.\n- Community Hall, 5 Park Street.\n- Bring up to 10 items. Children’s clothes are welcome.\n- Clothes left at the end go to a local thrift store.\n- More details are on the group’s website. Write “(link)” where the link would go.\n\n**Your job:** write the post. Most people will see only the first line before “…more.” Use only these facts.",
       rubric:["The first line says what, when, and that it is free","The details are short: where, and what to bring","The post says what to do next, and says in words what the link is","I used one or two hashtags at most, in CamelCase","I used two emoji at most, and none in place of a word","I used only facts from the brief"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Our free clothes swap is this Sunday, April 14, from 11 a.m. to 2 p.m.\n\nBring up to 10 clean items you don’t wear, and take home what you like. Children’s clothes are welcome. Community Hall, 5 Park Street.\n\nClothes left at the end go to a local thrift store.\n\nAll the details are on our website: (link)\n\n#ClothesSwap", label:"A model post"},
      {list:["**The first line** gives what, when and the price (free) before the cut.","**The details** answer the next questions: what to bring, how many, where.","**The thrift store line** answers a question many people have: what happens to the rest?","**One CamelCase hashtag,** and no emoji. A post doesn’t need emoji, but one or two at the end are fine.","Your post may be shorter or warmer. Check it against the rubric."]}
    ]},
    {h:"Newsletters: one email, several short items", body:[
      "A **[[newsletter]]** is a regular email, or post, to people who asked for it: a club’s monthly news, a store’s updates, a school’s weekly letter. It is read in an inbox, among many other emails.",
      {list:["**The subject line names the most important item,** not only the newsletter’s name. “Riverside News, May: pool closes May 3 to 9” works better than “Riverside News, Issue 42.” Unit 7 covers {{subject-lines-point-first|subject lines}} and the [[email-preview-line|preview line]].","**The most important item comes first.** Many readers stop after one or two items.","**Each item is short:** a headline that tells, two or three sentences, and a link if there is more.","**One main action.** If you want readers to do one thing, such as sign up or vote, make it the easiest thing to find.","**Say why the reader is getting it, and how to stop.** In many countries, the law requires an easy way to unsubscribe from marketing emails, and it builds trust anyway."]}
    ]},
    {h:"Plan a newsletter", body:[
      {h:"Your turn 2"},
      "Use paper or a notes app. Here are the items for this month’s newsletter from a running club:",
      {list:["The club’s website has a new design.","There is a race on Sunday, June 9. Members must sign up by June 1.","A thank-you to the volunteers at last month’s race.","From June, training moves from the park to the school track."]},
      {ol:["Put the items in the order you would send them.","Write two subject lines. Choose the better one, and say why.","Write the preview line: the first sentence of the email."]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {list:["**A good order:** (1) the race sign-up, because it has a deadline; (2) the training move, because it changes where members go; (3) the thank-you; (4) the new website design. Readers who stop after two items still get everything they must act on.","**Subject line:** “Running club: sign up for the June 9 race by June 1” works better than “June newsletter,” because it names the action and the deadline.","**Preview line:** “Sign up by June 1 for our race on Sunday, June 9. Also this month: training moves to the school track.”"]},
      "Your order may differ if you have a reason. A deadline is the usual reason to go first."
    ]},
    {h:"Blog posts: a page with a voice", body:[
      "A **[[blog-post|blog post]]** is an article on a website, usually with a date and an author, often in a personal voice. Blogs share news, advice, stories and opinions.",
      "A blog post can sound like a person: “I,” “we,” a story, a joke now and then. The web habits still apply:",
      {list:["**A title that says the topic,** in the words people search for (lesson 2).","**A date and the author’s name,** so readers can judge whether it is current and who is speaking.","**An opening that gives the point,** or the question the post answers, in the first two or three sentences. A long story can come later.","**Headings every few paragraphs** in a longer post, so readers can scan for the part they need.","**An ending that helps:** a summary, a next step or a link to more."]},
      {ex:"It was a rainy Tuesday in March, and I was sitting at my kitchen table thinking about life, as I often do. I had always wanted a garden, ever since I was a child. But I live in a small apartment, and for years I told myself it was impossible…", label:"Before: a slow opening"},
      {ex:"You can grow tomatoes on a small balcony. I’ve done it for two summers, in pots, with mixed results. Here is what worked, what didn’t, and what I’d do differently.", label:"After: the point first"},
      "The second opening keeps the writer’s voice and says what the reader will get. The rainy Tuesday can still appear, later in the post."
    ]},
    {h:"Open a blog post", body:[
      {h:"Your turn 3"},
      "Plan and open a blog post in the lab.",
      {lab:"write", tool:"outline", task:"w1u11-l4-s3", words:[120,260], textLabel:"Your brief", t:"Your turn 3: a blog post opening",
       prompt:"Write the title, opening and headings of a blog post about something you know how to do. Give the point in the first three sentences, then add three or four headings with one or two sentences under each. Check the heading map in the Outline tool.",
       text:"**A blog post opening.**\n\nChoose something you know how to do well: cooking a dish, fixing a bike tire, saving money on food, learning words in a new language, keeping a plant alive, planning a trip on a small budget.\n\n**Your job:**\n1. Write a title that says the topic, in words people would search for.\n2. Write an opening of two or three sentences that says what the reader will get.\n3. Add three or four headings (start the line with # and a space), each with one or two sentences.\n4. End with one line: a summary or a next step.\n\nYou don’t need to finish the whole post. Don’t include private details about you or anyone else.",
       rubric:["The title says the topic, in words people would search for","The first three sentences say what the reader will get","There are three or four headings that say what is under them","It still sounds like me","The ending gives a summary or a next step","There is nothing private about me or anyone else"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"# Growing tomatoes on a small balcony\n\nYou can grow tomatoes on a small balcony, even with only half a day of sun. I’ve grown them in pots for two summers. Here is what worked and what I’d change.\n\n# Choose small plants\nI pick varieties sold for pots or patios. My tall plants fell over in the wind.\n\n# Use big pots\nMy first pots were too small and dried out by noon. Pots of about 20 liters worked much better.\n\n# Water every morning\nIn July I watered every day before work. A saucer under each pot kept the water from running away.\n\n# What I’d do differently\nNext year I’ll start earlier, and grow fewer plants with more space.\n\nTry one plant this spring, and see how it goes.", label:"A model (# marks a heading in the lab)"},
      {list:["**The title** uses the words people search for: “tomatoes,” “small balcony.”","**The opening** says who it is for and what they will get, in three sentences.","**The headings** are advice, so a reader can scan them and get the main points.","**The voice** is personal: “I,” “my first pots,” “before work.”","**The ending** gives a next step. Your post will be about something else. Check it against the rubric."]}
    ]},
    {h:"Post honestly and safely", body:[
      {list:["**Ask before you post photos of other people,** and take extra care with children. Many families don’t want their children’s faces or names online.","**Leave out private details:** home addresses, phone numbers, school names, travel dates. Small details can be put together.","**Say when a post is paid or sponsored,** or when you have a link to the business. Unit 10 calls this a [[material-connection|material connection]].","**Check before you share.** A post can spread far before anyone checks it. The Digital Foundations track teaches how to check a claim.","**Correct mistakes openly.** If a date or a fact was wrong, edit the post and add “Correction:” or “Update:” with what changed. If you delete a post that people have already shared, the wrong version can keep spreading with no fix."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Hi everyone!” as the first line","The news in the first line"],["Several announcements in one post","One message per post, or a newsletter"],["A row of emoji or ten hashtags","A few emoji at the end; one or two CamelCase hashtags"],["A newsletter subject that says only “Issue 42”","A subject that names the most important item"],["A blog post that opens with a long story","The point first, then the story"],["Deleting a wrong post without a word","A correction that says what changed"]]}
    ]},
    {h:"Key words", body:[{terms:["social-post","camelcase-hashtag","newsletter","email-preview-line","blog-post","material-connection"]}]}
   ],
   try:[
    {id:"w1u11-l4-x1", after:0, type:"mcq", q:"Why does the first line of a social post matter so much?", options:[
      {t:"Many apps show only the first line or two before “…more”", ok:true, why:"For many readers, the first line is the whole post. It must carry the news."},
      {t:"Apps delete everything after the first line", why:"The rest is still there, behind “…more.” Many readers just don’t open it."},
      {t:"The first line must always be a greeting", why:"A greeting uses the most valuable line for nothing."},
      {t:"Hashtags only work when they are in the first line of a post", why:"Hashtags usually go at the end."}]},
    {id:"w1u11-l4-x2", after:1, type:"order", q:"Put the parts of an event post in a good order.", items:[
      {t:"The news: what and when", why:"Readers may see only this line."},
      {t:"Details: where, who it is for, the price", why:"This is for readers who open the whole post."},
      {t:"The action: what to do, and the link", why:"It tells readers what to do next."},
      {t:"One or two hashtags", why:"They go at the end, out of the way."}]},
    {id:"w1u11-l4-x3", after:3, type:"mcq", q:"Which hashtag is easiest to read, for people and for screen readers?", options:[
      {t:"#parkcleanupthissaturday", why:"With no capitals, the words run together, and screen readers may stumble over them."},
      {t:"#PCU", why:"It is an abbreviation that few people will recognize or search for."},
      {t:"#city_park_cleanup_2026_fun", why:"It is long, and the extra words make it unlikely that anyone else uses it."},
      {t:"#CityParkCleanup", ok:true, why:"A capital at the start of each word shows the words: a CamelCase hashtag."}]},
    {id:"w1u11-l4-x4", after:3, type:"mcq", q:"A post ends with 🎉🎉🎉🎉🎉. What does a screen reader user usually hear?", options:[
      {t:"Nothing, because screen readers skip emoji", why:"Screen readers read emoji by their names."},
      {t:"The emoji’s name, read aloud five times", ok:true, why:"Five emoji become five spoken names. One emoji at the end is enough."},
      {t:"A short sound effect", why:"Screen readers read emoji by their names, not with sounds."},
      {t:"Only the first emoji", why:"Each emoji is read."}]},
    {id:"w1u11-l4-x5", after:6, type:"sort", q:"Does each choice help a newsletter, or hurt it?", buckets:["Helps","Hurts"], items:[
      {t:"A subject line that names the main item", b:0, why:"Readers can decide from the inbox whether to open it."},
      {t:"The most urgent item first", b:0, why:"Many readers stop after one or two items."},
      {t:"Every item printed at full length", b:1, why:"Short items with links let readers choose."},
      {t:"No way to unsubscribe", b:1, why:"It loses trust, and in many countries it breaks the law for marketing emails."},
      {t:"One clear main action", b:0, why:"Readers know what you want them to do."},
      {t:"A subject line that says only “Issue 42”", b:1, why:"It tells the reader nothing about this issue."}]},
    {id:"w1u11-l4-x6", after:6, type:"mcq", q:"A school’s weekly newsletter has one urgent item: forms for the class trip are due Friday. Which subject line is best?", options:[
      {t:"Weekly newsletter", why:"Nothing tells parents about the deadline."},
      {t:"Lots of exciting news this week from all of us at the school, so don’t miss it!", why:"It is sales talk, and the deadline is hidden."},
      {t:"This week: class trip forms due Friday, plus sports day photos", ok:true, why:"The urgent item and its deadline come first."},
      {t:"Please read this email very carefully", why:"It asks for attention but gives no reason."}]},
    {id:"w1u11-l4-x7", after:9, type:"match", q:"Match each part of a blog post with its job.", pairs:[
      ["The title","Tells searchers the topic in their words","Lesson 2’s rules apply."],
      ["The date and the author’s name","Show whether it is current and who is speaking","Readers judge advice by both."],
      ["The opening","Says what the reader will get","The point comes before the long story."],
      ["The headings","Let readers scan for the part they need","Each says what is under it."]]},
    {id:"w1u11-l4-x8", after:12, type:"mcq", q:"Bashir’s group posted the wrong start time for a meeting, and many people shared it. What is the most honest fix?", options:[
      {t:"Delete the post and say nothing", why:"The shared copies keep the wrong time, with no fix."},
      {t:"Write a new post with the right time, and leave the old post as it is for people who saw it", why:"It is better than nothing, but the old post still shows the wrong time."},
      {t:"Edit the post to the right time and add “Correction:” with what changed", ok:true, why:"Readers can see the right time, and people who saw the old one know it changed."},
      {t:"Change the meeting to match the wrong time", why:"That may not be possible, and it hides the mistake instead of fixing it."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Write one real post or newsletter item", how:["Choose something you need to share: an event, a change, a request for help.","Put the news in the first line. Add the details and one action.","Use CamelCase for hashtags, and keep emoji to the end.","Before you post, check that it contains nothing private about anyone."]},
      {t:"Look at a newsletter you receive", how:["Does its subject line name the most important item?","Is the most urgent item first?","Note one thing it does well."]},
      {t:"Reflect", how:["What did you cut from your first line?","Which is easier for you: short posts or longer blog posts?"]}
     ],
     proof:"A clothes swap post and a blog post opening in the Writing Lab. A planned newsletter with a subject line. One real post or item, with the news in the first line."},
   read:[
    {book:"exowl", where:"“Online Writing & Presentations”", note:"Writing blogs, posts and other online texts."},
    {book:"caw", where:"Section 6.1 “Emailing,” subsection 6.1.3 “Subject Line Title”", note:"Optional. Subject lines that work, which matter for newsletters too."}
   ]
  },
  /* ===================== LESSON 5 · Alt text and captions ===================== */
  {id:"w1u11-l5", title:"Alt text and captions", minutes:70,
   hook:{q:"A web page shows a photo of a road with a sign that says “Bridge closed until June 30.” What should the alt text say?", options:["Bridge closed until June 30.","Photo.","A photo of a road with a sign, taken on a cloudy day."], answer:0,
     reveal:"**“Bridge closed until June 30.”** The photo is on the page for its information: the closure and the date. A person who can’t see the photo needs that information, not the word “photo” or a note about the weather. This lesson shows how to choose the right words for images, and how captions do the same job for sound in video."},
   goals:["Explain what alt text is for, using the W3C’s rule","Sort images into five kinds, and choose the alt text each kind needs","Use the alt decision tree, and write alt text that fits the page","Tell alt text, image captions, video captions, subtitles and transcripts apart","Check automatic captions for errors that change the meaning"],
   learn:[
    {h:"Words for what people can’t see or hear", body:[
      {lead:"Alt text and captions put into words what some readers can’t see or hear."},
      "**[[alt-text|Alt text]]** (alternative text) is a short text that takes the place of an image. A [[screen-reader|screen reader]] reads it aloud. It also appears when an image doesn’t load, for example on a slow connection.",
      "The W3C Web Accessibility Initiative (WAI) states the rule in its Images Tutorial: “Images must have text alternatives that describe the information or function represented by them.”",
      "Notice two words in that rule: **information** and **function**. Alt text is not a description of everything in the picture. It gives the reader what the picture is *for* on this page.",
      "Other tracks cover alt text from other sides. The Digital Foundations track covers alt text in documents ({{alt-text}}). The design side is in {{writing-alt-text}}, and accessible screens are in {{accessibility-in-practice}}. This lesson is about choosing the words."
    ]},
    {h:"Five kinds of image", body:[
      "The WAI tutorial sorts images by the job they do on the page. The job decides the alt text.",
      {table:[["Kind of image","Its job","What the alt text says"],["[[informative-image|Informative]]: a photo, a simple drawing","Shows information","That information, in a phrase or a sentence"],["[[decorative-image|Decorative]]: a border, a mood photo","Only looks nice","Nothing: an empty alt (`alt=\"\"`), so screen readers skip it"],["[[functional-image|Functional]]: an icon in a link or button","Does something","The action or destination: “Search,” “Home”"],["[[images-of-text|Image of text]]: a poster, a logo","Shows words","The same words"],["[[complex-image|Complex]]: a chart, a map","Shows a lot of data","A short summary, with the full information in the text or on a linked page"]]},
      "Most images on most pages are informative or decorative. The hard part is deciding which one an image is, and that depends on the page."
    ]},
    {h:"The alt decision tree", body:[
      "The WAI tutorial includes **An alt Decision Tree**: a short series of questions that leads to the right alt text. Here it is in a simplified form. Ask the questions in order, and stop at the first “yes.”",
      {fig:'<svg viewBox="0 0 340 344"><defs><marker id="w11a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text class="s" x="6" y="14">Ask in order. Stop at the first Yes.</text><rect class="d-lup" x="6" y="26" width="170" height="62" rx="8" stroke-width="1.5"/><text x="16" y="52">1. Does the image</text><text x="16" y="70">show text?</text><path class="d-ink" d="M176 57 H198" stroke-width="2" marker-end="url(#w11a2)"/><text class="s" x="187" y="50" text-anchor="middle">Yes</text><rect class="d-sage" x="204" y="26" width="130" height="62" rx="8" stroke-width="1.5"/><text class="s" x="212" y="46">Use the same words,</text><text class="s" x="212" y="62">unless they are</text><text class="s" x="212" y="78">already nearby</text><path class="d-ink" d="M91 88 V104" stroke-width="2" marker-end="url(#w11a2)"/><text class="s" x="98" y="101">No</text><rect class="d-lup" x="6" y="108" width="170" height="62" rx="8" stroke-width="1.5"/><text x="16" y="134">2. Is it in a link</text><text x="16" y="152">or a button?</text><path class="d-ink" d="M176 139 H198" stroke-width="2" marker-end="url(#w11a2)"/><text class="s" x="187" y="132" text-anchor="middle">Yes</text><rect class="d-sage" x="204" y="108" width="130" height="62" rx="8" stroke-width="1.5"/><text class="s" x="212" y="134">Say what it does</text><text class="s" x="212" y="150">or where it goes</text><path class="d-ink" d="M91 170 V186" stroke-width="2" marker-end="url(#w11a2)"/><text class="s" x="98" y="183">No</text><rect class="d-lup" x="6" y="190" width="170" height="62" rx="8" stroke-width="1.5"/><text x="16" y="216">3. Does it add</text><text x="16" y="234">information here?</text><path class="d-ink" d="M176 221 H198" stroke-width="2" marker-end="url(#w11a2)"/><text class="s" x="187" y="214" text-anchor="middle">Yes</text><rect class="d-sage" x="204" y="190" width="130" height="62" rx="8" stroke-width="1.5"/><text class="s" x="212" y="210">Describe that</text><text class="s" x="212" y="226">information. Charts:</text><text class="s" x="212" y="242">add a long version</text><path class="d-ink" d="M91 252 V268" stroke-width="2" marker-end="url(#w11a2)"/><text class="s" x="98" y="265">No</text><rect class="d-lup" x="6" y="272" width="170" height="62" rx="8" stroke-width="1.5"/><text x="16" y="298">4. Is it only</text><text x="16" y="316">decoration?</text><path class="d-ink" d="M176 303 H198" stroke-width="2" marker-end="url(#w11a2)"/><text class="s" x="187" y="296" text-anchor="middle">Yes</text><rect class="d-sage" x="204" y="272" width="130" height="62" rx="8" stroke-width="1.5"/><text class="s" x="212" y="298">Empty alt:</text><text class="s" x="212" y="316">alt=""</text></svg>', alt:"A decision tree with four questions in a column. 1. Does the image show text? Yes: use the same words, unless they are already nearby. No: go to question 2. 2. Is it in a link or a button? Yes: say what it does or where it goes. No: go to question 3. 3. Does it add information here? Yes: describe that information; for charts, add a long version. No: go to question 4. 4. Is it only decoration? Yes: use an empty alt.", cap:"Simplified from the WAI alt Decision Tree. The full tree has a fifth step for unclear cases, which points back to the tutorial."},
      "Two points surprise many people. First, a decorative image still needs an alt attribute; it is just empty. The WAI tutorial warns that if the alt is missing, some screen readers read out the image’s file name instead, such as “IMG underscore 4471 dot jpg.” Second, if the text next to an image already gives its information, the tree treats the image as decorative: use an empty alt, so the reader doesn’t hear the same thing twice. And if an image shows text **and** is a link, such as a logo that goes to the home page, give both: the words and where it goes.",
      "The tree is a [[alt-decision-tree|decision tree]]: a set of yes-or-no questions in a fixed order. It doesn’t cover every case. When you aren’t sure, ask: “If this image disappeared, what would a reader miss?” Write that."
    ]},
    {h:"Write for the page, not the picture", body:[
      "The same photo can need different alt text on different pages. Imagine a photo of a woman in a long red coat at a bus stop in the rain, looking at her phone.",
      {table:[["Where the photo is","Good alt text"],["A news story about a new bus app","A woman checks the bus app on her phone at a bus stop."],["A store page for the coat","Long red wool coat with a hood, worn with the hood down."],["A weather page about a rainy week","Rain at a city bus stop."],["A blog post whose text already describes the same scene","Empty (`alt=\"\"`): the text already says it."]]},
      "These habits help:",
      {list:["**Don’t start with “Image of” or “Picture of.”** Screen readers already say that it is an image.","**Put the most important information first,** and keep it short: usually a phrase or a sentence or two.","**Use the words in the image** when it shows text, such as a sign or a poster.","**Don’t repeat** the caption or the text next to the image.","**Describe people by what matters on this page.** Mention age, clothes or other features only when they are part of the information."]}
    ]},
    {h:"Write alt text for four images", body:[
      {h:"Your turn 1"},
      "Write alt text in the lab, for four images described in the brief.",
      {lab:"write", tool:"draft", task:"w1u11-l5-s1", words:[15,120], textLabel:"Your brief", t:"Your turn 1: alt text for four images",
       prompt:"Write alt text for the four images in the brief. Number your answers 1 to 4. If an image should have an empty alt, write “empty” and give the reason in a few words.",
       text:"**Alt text for four images.**\n\n**1.** On a bakery’s web page, a photo of a tray of fresh cinnamon rolls, under the heading “Saturday specials.” The text on the page doesn’t mention the rolls.\n\n**2.** In a website’s top bar, a small picture of a house. Tapping it takes you to the home page.\n\n**3.** On a city page about a festival, a poster with the words “Lantern Festival · Riverside Park · September 21 · 6 p.m.” The same details are not in the text.\n\n**4.** On a hiking club’s page, a thin line of small leaves between two sections. It is only decoration.\n\n**Your job:** write the alt text for each image.",
       rubric:["Image 1 gives what a customer needs to know, with no “image of”","Image 2 names the action or the destination, not the picture","Image 3 gives the same words as the poster","Image 4 has an empty alt, with the reason","Each alt text is short: a phrase or one sentence"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**1. Cinnamon rolls:** “A tray of fresh cinnamon rolls.” It is informative: it shows one of the Saturday specials.","**2. The house:** “Home.” It is functional: the alt text says where the link goes, not “a small house.”","**3. The poster:** “Lantern Festival, Riverside Park, September 21, 6 p.m.” It is an image of text, and its words are nowhere else on the page.","**4. The line of leaves:** empty (`alt=\"\"`). It is decorative: it adds nothing a reader needs."]},
      "If you wrote “a picture of a house” for image 2, go back to question 2 of the decision tree. An image in a link or a button needs the action or the destination."
    ]},
    {h:"Captions under pictures", body:[
      "A **[[caption]]** is the visible text under or next to an image. Everyone sees it, not only screen reader users. Alt text and captions do different jobs:",
      {table:[["","Alt text","Caption"],["Who gets it","People who can’t see the image","Everyone"],["What it says","What the image shows, for this page","Something extra: who, where, when, why it matters, the photographer"],["Where it appears","Read aloud, or shown when the image doesn’t load","On the page, near the image"]]},
      "Don’t write the same words in both. If the caption already says what the image shows, the alt text can add a little detail, or stay short, so the reader doesn’t hear the same thing twice.",
      {ex:"Alt text: Volunteers plant young trees along the river path.\nCaption: Forty volunteers planted 120 trees in March. Photo: Lina Haddad.", label:"Alt text and a caption that work together"}
    ]},
    {h:"Captions, subtitles and transcripts for video", body:[
      "Video needs words too: for people who can’t hear the sound, people watching with the sound off, and people who understand better when they read. WAI’s page on captions and subtitles (updated 2024) explains three kinds of text:",
      {list:["**Captions** give the speech *and* the sounds that matter, such as [door slams] or [music stops], in the same language as the video, timed with it. [[closed-captions|Closed captions]] can be turned on and off; [[open-captions|open captions]] are part of the picture.","**[[subtitles|Subtitles]]** usually mean a translation into another language. (In some countries, people say “subtitles” for captions too.)","**A [[video-transcript|transcript]]** gives the same words as text on the page, separate from the video. Readers can search it, read it at their own speed or print it."]},
      "Under the Web Content Accessibility Guidelines (WCAG), captions for pre-recorded video with sound are required at Level A, the most basic level.",
      "**Check automatic captions.** Apps can make captions automatically, but the WAI page says they aren’t enough unless someone has checked them. One missing word can reverse the meaning: “This water is safe to drink” and “This water is not safe to drink” differ by one word.",
      "The Visual Design track covers captions for short videos in {{short-video-captions}}, including [[sound-description|sound descriptions]]."
    ]},
    {h:"Fix the automatic captions", body:[
      {h:"Your turn 2"},
      "Use paper or a notes app. Here are automatic captions from a short gardening video, line by line.",
      {ex:"(1) welcome back to the garden show\n(2) today we’re planting garlic in the fall\n(3) you can plant the cloves in wet soil\n(4) the cloves go in about five centimeters deep\n(5) [no caption: a dog barks loudly, and the host laughs]", label:"Automatic captions"},
      "The host’s real words in line 3 were: “You can’t plant the cloves in wet soil.”",
      {ol:["Fix the line where the captions change the meaning.","Write captions for the sounds in line 5.","Write one sentence: why should someone check automatic captions before a video is published?"]},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {list:["**Line 3** should read “you can’t plant the cloves in wet soil.” The automatic captions lost one sound and turned the advice around.","**Line 5:** [dog barks] [host laughs]. These are short and in brackets, and they give only the sounds that matter. The bark matters here because the host reacts to it.","**Why check:** automatic captions can drop or change words, and one wrong word can reverse the meaning or put words in someone’s mouth. Names and special words are often wrong too."]},
      "If your video app lets you edit captions, read them through once with the sound on before you publish."
    ]},
    {h:"Your final page", body:[
      "Now write the repair café page again, using everything from this unit. When you finish, tap “⇄ Before and after” at the top of the task to see your starting version beside the new one. Try not to look at your starting version until then.",
      {h:"Your turn 3"},
      {lab:"write", tool:"draft", task:"w1u11-l1-s0-after", start:"webpage-promo", words:[100,220], textLabel:"Your brief", t:"Final task: a page for a repair café",
       prompt:"Write the Riverside Repair Café page again. Use a title in the reader’s words, put the top facts first, use short sections with headings, plain facts, a link that says where it goes and alt text for the photo. Write the link words, then the address in parentheses. Then compare with your starting page.",
       text:"**Final task: a page for a repair café.**\n\nThe Riverside Repair Café is a free monthly event where volunteers help people fix broken things. The lab opens the same draft full of sales talk. Write your page in its place.\n\n**The facts** (they are all in the draft):\n- It is on the second Saturday of every month, from 10 a.m. to 1 p.m.\n- It is in the hall of the Riverside Library, 22 Elm Road.\n- Volunteers fix small electrical items, bikes, clothes and toys. You stay and learn while they work.\n- It is free. Donations help pay for parts, but they are not required.\n- Bring the item, any parts you have, and its charger or cable if it has one.\n- For safety, volunteers can’t fix microwaves or anything that uses gas.\n- On busy days, each person can bring one item.\n- New volunteers are welcome. People who can sew or fix things can sign up with the contact form.\n- The page has one photo: a volunteer at a table, fixing a lamp while its owner watches.\n\n**This time:**\nFirst, decide the top task: most visitors want to know when, where, and what they can bring.\nThen write a title of 65 characters or less, and a short summary.\nNext, put the details under short headings, with lists where they help.\nThen write the link to the contact form so that it says where it goes.\nFinally, write alt text for the photo, and check for sales talk.\n\nThe lab is plain text, so show a link like this: the link words, then the address in parentheses. For example: “Sign up with our volunteer contact form (example.org/volunteer).”",
       rubric:["The title says what the page is, in 65 characters or less","What, when and where are in the first lines","The details are under headings that say what each section is about","The link to the contact form says where it goes","The photo has alt text that fits this page","I compared it with my starting page, using “⇄ Before and after”"]},
      "Then tap “⇄ Before and after” at the top of the task. Look at “Both texts,” then “Changes marked,” and note on paper: where are the time and place in each version? How many headings does each have? Does each have alt text for the photo? Which sentences did you cut?",
      "A model, and what many people notice, are in the next parts."
    ]},
    {h:"A model page", body:[
      {ex:"Riverside Repair Café: free repairs every month\n\nBring something broken, and stay and learn while a volunteer fixes it. We meet on the second Saturday of every month, from 10 a.m. to 1 p.m., in the Riverside Library hall, 22 Elm Road. It is free.\n\nWhat we can fix\n• Small electrical items\n• Bikes\n• Clothes\n• Toys\nFor safety, we can’t fix microwaves or anything that uses gas.\n\nWhat to bring\n• The item, and any parts you have\n• Its charger or cable, if it has one\nOn busy days, please bring one item per person.\n\nIs it really free?\nYes. Donations help pay for parts, but you don’t have to give anything.\n\nVolunteer with us\nCan you sew or fix things? Sign up with our volunteer contact form (example.org/volunteer).\n\n[Photo alt text: A volunteer fixes a lamp at a table while its owner watches.]", label:"A model page"},
      {list:["**The title** names the event and its main fact, free, in 47 characters.","**The summary** gives what, when, where and the price in the first lines.","**The headings say what is under them,** and one is a question visitors ask.","**The lists** let a visitor check in a second whether their item can be fixed.","**The link text,** “volunteer contact form,” says where it goes. The address in parentheses shows that it is a link.","**The alt text** gives what the photo shows about the event: a volunteer fixing something while its owner watches. Your page may be in a different order. Check it against the rubric, not against this model."]}
    ]},
    {h:"What many people notice", body:[
      {list:["The starting page often began with a welcome or a description. The final page usually starts with when and where.","Many starting pages had no headings. Final pages usually have three to five.","Few starting pages had alt text for the photo. Many final pages do.","The word count often goes up a little, because of headings and lists, while each paragraph gets shorter. That is fine: the page is easier to scan."]},
      "Whatever you found, you can now write for people who scan: the point first, plain facts, clear titles and links, and words for what some readers can’t see or hear. Unit 12 turns to personal essays and memoir, where you write for readers who have chosen to read every word."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["“Image of…” at the start of alt text","Start with the information"],["Describing how a functional image looks (“a magnifying glass”)","Naming the action (“Search”)"],["No alt attribute on a decorative image","An empty alt (`alt=\"\"`)"],["Alt text that repeats the caption","Alt text and a caption that do different jobs"],["Publishing automatic captions unchecked","Read them through, and fix names and meaning"],["Captions with speech only","Speech plus the sounds that matter"]]}
    ]},
    {h:"Key words", body:[{terms:["alt-text","informative-image","decorative-image","functional-image","complex-image","alt-decision-tree","video-transcript"]}]}
   ],
   try:[
    {id:"w1u11-l5-x1", after:0, type:"mcq", q:"According to the WAI Images Tutorial, what should a text alternative describe?", options:[
      {t:"The colors and shapes in the image", why:"Appearance matters only when it is part of the information."},
      {t:"The file name and the size of the image, in pixels", why:"Readers don’t need these. A missing alt can make screen readers read the file name, which is the problem."},
      {t:"Who took the photo, and when", why:"That belongs in a caption, if it matters."},
      {t:"The information or function the image represents", ok:true, why:"That is the tutorial’s core rule."}]},
    {id:"w1u11-l5-x2", after:1, type:"match", q:"Match each image with its kind.", pairs:[
      ["A magnifying glass icon that starts a search","Functional","It does something, so the alt names the action."],
      ["A swirl in the page border","Decorative","It only looks nice, so it gets an empty alt."],
      ["A photo of the new library entrance, on a page about its opening","Informative","It shows information the page is about."],
      ["A bar chart of rainfall by month","Complex","There is too much data for one sentence."],
      ["A store logo with the store’s name","Image of text","The alt gives the same words."]]},
    {id:"w1u11-l5-x3", after:2, type:"mcq", q:"A thin decorative line separates two sections. What should its alt be?", options:[
      {t:"alt=\"divider\"", why:"Screen reader users would hear “divider” for nothing."},
      {t:"An empty alt: alt=\"\"", ok:true, why:"Screen readers skip it, and nobody misses anything."},
      {t:"No alt attribute at all", why:"Some screen readers then read out the file name instead."},
      {t:"alt=\"decorative image of a thin line\"", why:"It is longer, and it still tells the reader nothing they need."}]},
    {id:"w1u11-l5-x4", after:2, type:"mcq", q:"A button that prints the page shows only a small printer icon. What is the best alt text?", options:[
      {t:"Print this page", ok:true, why:"It is a functional image, so the alt says what the button does."},
      {t:"A small gray printer", why:"It describes the picture, not the action."},
      {t:"Icon", why:"It tells the reader nothing about what will happen."},
      {t:"An empty alt, because icons are decorative", why:"This icon is the only content of a button, so it is functional, not decorative."}]},
    {id:"w1u11-l5-x5", after:3, type:"mcq", q:"A pet hotel’s page about its dog rooms has a photo of a dog lying on a sofa in one of the rooms. Which alt text fits best?", options:[
      {t:"Image of a dog", why:"“Image of” is not needed, and it misses what the page is about: the room."},
      {t:"Golden retriever, about three years old, with light fur and brown eyes", why:"Details of the dog don’t help a reader choose a room."},
      {t:"A dog rests on a sofa in one of the hotel’s dog rooms.", ok:true, why:"It gives the information that matters on this page: what the rooms are like."},
      {t:"So cute!", why:"It states a feeling, not information."}]},
    {id:"w1u11-l5-x6", after:3, type:"spot", q:"This alt text is for a photo on a farmers’ market page. Tap the parts that don’t belong in it.", ask:"doesn’t belong in the alt text", parts:[
      {t:"Image of", flag:true, why:"Screen readers already say it is an image."},
      " ",
      {t:"a market stall with crates of apples and pears", flag:false, why:"This is the information the photo shows."},
      " ",
      {t:"under a sign that says “Local fruit, $2 a pound,”", flag:false, why:"The words in the image are information too."},
      " ",
      {t:"taken with my new phone.", flag:true, why:"A reader of this page doesn’t need this information."}]},
    {id:"w1u11-l5-x7", after:7, type:"mcq", q:"According to WAI’s page on captions, what do captions include?", options:[
      {t:"Only the words people say, typed out exactly as they are spoken, in the same order", why:"Captions also include the sounds that matter."},
      {t:"A translation into another language", why:"That is what subtitles usually mean."},
      {t:"A short summary of the video", why:"Captions give the full speech, not a summary."},
      {t:"The speech and the important sounds, in the same language, timed with it", ok:true, why:"That is how WAI describes captions."}]},
    {id:"w1u11-l5-x8", after:7, type:"match", q:"Match each term with what it means.", pairs:[
      ["Closed captions","Captions that viewers can turn on and off","They are separate from the picture."],
      ["Open captions","Captions that are part of the picture","Everyone sees them."],
      ["Subtitles","Usually, a translation into another language","Some countries use the word for captions too."],
      ["Transcript","The words as text on the page, separate from the video","Readers can search, skim or print it."]]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Add alt text to your next images", how:["The next time you post an image, look for the alt text field. On many apps it is under an option such as “Alt text,” “Accessibility” or “Edit,” and names vary.","Ask the decision tree’s questions, then write one sentence.","Check that it doesn’t start with “Image of.”"]},
      {t:"Check one video’s captions", how:["Turn on the captions of a short video you watch or make.","Look for one wrong word, a missing name or a missing sound.","If it is your video, fix them."]},
      {t:"Reflect", how:["Look back at your starting page from lesson 1. What is the biggest change?","Which habit from this unit will you use most?"]}
     ],
     proof:"Alt text for four images and a final repair café page in the Writing Lab, compared with your starting page. Fixed automatic captions. Alt text on one real image."},
   read:[
    {book:"waiimg", where:"“An alt Decision Tree,” with the pages on informative, decorative and functional images", note:"Short pages with many examples of good and bad alt text."},
    {book:"waiimg", where:"“Complex Images”", note:"Optional. How to give the information in charts, diagrams and maps."}
   ]
  }
  ],
  cpBank:[
    {id:"w1u11-cp01", lesson:"w1u11-l1", level:2, q:"Which sentence is plain fact instead of marketese?", options:[
      {t:"The hotel has 40 rooms, each with a shower and free Wi-Fi.", ok:true, why:"Facts a guest can check and use."},
      {t:"Enjoy a truly unforgettable stay in our stunning rooms.", why:"It is praise with no facts."},
      {t:"We offer the ultimate in comfort and style.", why:"Any hotel could say it."},
      {t:"Our world-class team will make your dreams come true.", why:"It is a sales promise nobody can check."}]},
    {id:"w1u11-cp02", lesson:"w1u11-l1", level:3, q:"A clinic page opens: “Welcome! We are proud to serve our community with care and respect.” The news that the clinic moves to a new address next month is in the fifth paragraph. What is the best first sentence?", options:[
      {t:"Welcome to our clinic, where your health comes first.", why:"Another welcome, and the news is still hidden."},
      {t:"We have some important news that we would like to share with you.", why:"It promises news instead of giving it."},
      {t:"From March 1, the clinic is at 14 Hill Road.", ok:true, why:"It puts the news that affects every patient in the first sentence."},
      {t:"Our clinic has served this community for 25 years.", why:"It gives history, not the news."}]},
    {id:"w1u11-cp03", lesson:"w1u11-l2", level:2, q:"Which link text is best?", options:[
      {t:"Click here", why:"It doesn’t say where the link goes."},
      {t:"More", why:"More of what? It fails on its own."},
      {t:"Here is a link you might find useful", why:"It is long, and it still doesn’t say where it goes."},
      {t:"Apply for a library card", ok:true, why:"It starts with a verb and says what the reader can do."}]},
    {id:"w1u11-cp04", lesson:"w1u11-l2", level:3, q:"Mira writes the title “Exciting changes to how you can get around town!” for a page about new bus routes from May 1. What is the main problem?", options:[
      {t:"It is longer than 65 characters, so search results cut it off", why:"It is under 65 characters. The problem is what it says."},
      {t:"It hides the topic, “bus routes,” behind a teaser", ok:true, why:"It teases instead of telling, and leaves out the words people search for. A better title: “New bus routes from May 1.”"},
      {t:"It doesn’t end with a period", why:"Titles don’t need a period."},
      {t:"It uses the word “town”", why:"That word is fine. The topic is missing."}]},
    {id:"w1u11-cp05", lesson:"w1u11-l3", level:2, q:"Which sentence is meaningless formal language?", options:[
      {t:"The purpose of this page is to provide information regarding our services.", ok:true, why:"It tells the reader nothing. Give the information instead."},
      {t:"The pool is closed on public holidays.", why:"This is a plain, useful fact."},
      {t:"You can pay by card or in cash.", why:"It is useful and direct."},
      {t:"Bring your ID to your first visit.", why:"This is a clear instruction."}]},
    {id:"w1u11-cp06", lesson:"w1u11-l3", level:3, q:"Rahul’s page about a youth soccer league puts the sign-up form, the rules and the history in one long paragraph. Most visitors want to sign up their child. What should he write first, under the title?", options:[
      {t:"The history of the league, so parents know it is well run and can trust it", why:"Trust matters, but most visitors came to sign up."},
      {t:"A summary with how and when to sign up, then the sign-up steps", ok:true, why:"The top task goes first; rules and history go under headings below."},
      {t:"All the rules, so nobody can complain later", why:"Rules are details. They go under a heading."},
      {t:"A welcome message from the coach", why:"A welcome takes the best place on the page."}]},
    {id:"w1u11-cp07", lesson:"w1u11-l4", level:2, q:"Which first line works best for a social post?", options:[
      {t:"Hi all, hope you’re well!", why:"The only line many people see says nothing."},
      {t:"Big news coming soon, stay tuned…", why:"It is a teaser with no facts."},
      {t:"As you know, our group always tries its best to help the whole community…", why:"It gives background, not news."},
      {t:"Free bike repairs this Saturday, 10 a.m. to noon, at the library", ok:true, why:"It gives what, when and where, before the cut."}]},
    {id:"w1u11-cp08", lesson:"w1u11-l4", level:3, q:"Olu wants to post a photo from a school event that shows several children’s faces and names. What should he do first?", options:[
      {t:"Post it, because the event was public", why:"A public event doesn’t mean families agree to photos online."},
      {t:"Ask the families first, or use a photo without faces or names", ok:true, why:"Take extra care with children. Ask before you post photos of other people."},
      {t:"Post it with lots of hashtags, so that more of the families see it", why:"That spreads the children’s faces and names further."},
      {t:"Post it, and delete it later if someone complains", why:"By then it may already be shared."}]},
    {id:"w1u11-cp09", lesson:"w1u11-l4", level:2, q:"What should the first item in a newsletter usually be?", options:[
      {t:"A long letter from the editor", why:"Many readers stop after one or two items."},
      {t:"The oldest news first, so that the whole issue reads in time order", why:"Time order doesn’t help readers who stop early."},
      {t:"The item readers most need, especially one with a deadline", ok:true, why:"Readers who stop early still get what they must act on."},
      {t:"A list of all the items, with no other text", why:"A short list can help, but it doesn’t replace a strong first item."}]},
    {id:"w1u11-cp10", lesson:"w1u11-l5", level:2, q:"A website logo shows the words “Green Leaf Café” and links to the home page. What is the best alt text?", options:[
      {t:"Logo", why:"It doesn’t say the name or where the link goes."},
      {t:"A green leaf drawing with letters", why:"It describes the picture, not the words or the function."},
      {t:"Green Leaf Café home", ok:true, why:"The words in the image and where the link goes."},
      {t:"Empty alt, because logos are decorative", why:"This logo is a link with words, so it is functional."}]},
    {id:"w1u11-cp11", lesson:"w1u11-l5", level:3, q:"A video’s automatic captions say: “Take two tablets with food.” The speaker said: “Don’t take two tablets with food.” What is the most important fix?", options:[
      {t:"Add a sound description at the start", why:"Useful sometimes, but the meaning is wrong."},
      {t:"Turn the captions off", why:"Then people who need captions get nothing."},
      {t:"Add a transcript below the video, and leave the captions as they are", why:"The wrong captions would still give dangerous advice."},
      {t:"Correct the caption so it matches what the speaker said", ok:true, why:"One missing word reversed the meaning. Check and fix automatic captions."}]},
    {id:"w1u11-cp12", lesson:"w1u11-l5", level:1, q:"What is the difference between alt text and a caption?", options:[
      {t:"Alt text replaces the image for people who can’t see it; a caption is for everyone", ok:true, why:"They do different jobs, so they shouldn’t say the same thing."},
      {t:"There is no difference; they are two names for the same thing", why:"They reach different readers and do different jobs."},
      {t:"Alt text is only for photos; captions are only for charts", why:"Both can go with any kind of image."},
      {t:"Captions are read aloud by screen readers in place of the image, and alt text is not", why:"Alt text is what screen readers read in place of the image."}]}
  ],
  codex:[
    {id:"how-people-read-online", title:"How people read on screens", aka:["scanning web pages","F-pattern","layer-cake pattern","writing for the web","scannable text","marketese","how users read on the web"], tags:["writing","web","screens"],
     summary:"What research from the Nielsen Norman Group found about how people read web pages, and the writing habits that help people who scan.",
     levels:{
      starter:["On a screen, most people scan before they read. They look for headings, numbers, links and bold words that answer their question, then read the part they need.","In Jakob Nielsen’s 1997 study, 79% of test users always scanned a new web page, and only 16% read it word by word.","So put the answer first, use short paragraphs with one idea each, write headings that say what is under them, use lists, and give plain facts instead of sales talk.",{key:"Write so that a reader who scans finds the answer, and a reader who reads every word doesn’t waste time."}],
      builder:["In the same 1997 work, a website full of sales talk was rewritten. Compared with the original, concise text (about half the words) was 58% easier to use, a scannable layout 47%, objective language 27%, and all three together 124%. Treat these as old numbers with a pattern that later research has found again.","Eye-tracking shows several scanning patterns. In the **F-pattern**, readers read across the top, then a shorter way lower down, then down the left side. In the **layer-cake** pattern, they jump from heading to heading. In the **spotted** pattern, they jump to things that stand out. In the **commitment** pattern, they read everything, which is less common.","**Marketese** is promotional language that praises instead of informs. Replace it with facts that only you could write."],
      pro:["Kara Pernice’s NN/g article on the F-pattern (2017, reviewed 2026) stresses that the F-pattern is a symptom of weak formatting, not a layout to aim for. People fall back on it when a page gives no cues. Her fixes include putting the most important points in the first two paragraphs, starting headings and list items with the informative words, using a few bold key words and lists, writing descriptive link text, and cutting content.","“People don’t read online” is a myth. People scan to decide, then read what matters to them, and sometimes read every word. Good web text serves both.","The same advice appears in Section IV of the US Federal Plain Language Guidelines and in the UK’s Writing to GOV.UK standards. The design side, including heatmaps and reading paths, is covered in the Visual Design track."]},
     related:["headlines-and-links","web-page-writing","reading-paths-evidence","screens-vs-paper","headings-and-sections"],
     read:[{book:"fplg", where:"Section IV.a “How do people use the web?” and IV.b “Write for your users”"},{book:"exowl", where:"“Online Writing & Presentations”"}],
     sources:[{t:"Jakob Nielsen, “How Users Read on the Web” (NN/g, 1997)", url:"https://www.nngroup.com/articles/how-users-read-on-the-web/"},{t:"Kara Pernice, “F-Shaped Pattern of Reading on the Web: Misunderstood, But Still Relevant (Even on Mobile)” (NN/g, 2017)", url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"}],
     checked:"2026-12"},
    {id:"headlines-and-links", title:"Titles, headlines, summaries and links", aka:["page titles","writing headlines","link text","click here","descriptive links","page summary","front-loading"], tags:["writing","web","accessibility"],
     summary:"How to write the short texts people see first, often on their own: page titles, headlines, summaries and link text.",
     levels:{
      starter:["Titles, headlines and links are often read alone: in search results, a feed, a list of links or a screen reader’s list. Each must make sense without the rest of the page.","Start with the words that carry the meaning. In a 2009 NN/g test, links cut to their first 11 characters were easy to guess when they started with the topic (“Gift Cards,” 85%) and impossible when they started with filler (“Introducing…,” 0%).",{key:"Tell, don’t tease. Start with the topic, in the reader’s words."}],
      builder:["GOV.UK’s rules say a title should be 65 characters or less, including spaces, unique, and in the words the audience searches for.","Headlines that **tell** give the news; headlines that **tease** hide it. Teasers, puns and idioms fail readers who scan, search, translate or use screen readers.","Link text should say where the link goes. Avoid “click here,” “here,” “more” and “read more.” GOV.UK also advises starting task links with a verb, considering the destination page’s title as the link text, giving the format and size of files (“Application form (PDF, 19.5 KB)”), and not using the same link text for different pages."],
      pro:["A page summary tells readers whether they are in the right place. GOV.UK asks for 160 characters or less, as few words from the title as possible, an active verb, and no naming of the content type (“This page is about…”).","WCAG success criterion 2.4.4 (Level A) asks that the purpose of each link can be worked out from its text, or from its text and its context. Many screen reader users move through a page by its links, so generic link text costs them most.","Search engines may show a site’s meta description or text they choose from the page, so a clear summary and a clear first paragraph help in both places."]},
     related:["how-people-read-online","web-page-writing","seo-basics","misinformation-types","subject-lines-point-first"],
     read:[{book:"govukw", where:"Writing guidelines: “Write clear titles,” “Write effective links” and “Write clear summaries”"},{book:"fplg", where:"Section IV.i “Write effective links”"}],
     sources:[{t:"Jakob Nielsen, “First 2 Words: A Signal for the Scanning Eye” (NN/g, 2009)", url:"https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/"},{t:"Writing to GOV.UK standards: Write clear titles", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-titles/"},{t:"Writing to GOV.UK standards: Write effective links", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/add-links/"}],
     checked:"2026-12"},
    {id:"web-page-writing", title:"Writing web pages people can use", aka:["user needs","top tasks","task pages","content design","chunking","PDF overload","meaningless formal language"], tags:["writing","web","plain language"],
     summary:"How to plan and write a web page around what readers came to do: user needs, top tasks, a simple page shape, chunks and testing.",
     levels:{
      starter:["Start from a **user need**: who needs to do or know what, and why. The **top task** is what most visitors to a page came to do, such as booking, paying or checking hours.","Put the top task at the top. A simple shape has a title that names the task, a summary with the main rule, the top task, details under headings, and how to get help.",{key:"Put the top task at the top. Everything else is a detail."}],
      builder:["Break the page into chunks: headings that say what is under them, short paragraphs (GOV.UK says no more than five sentences), numbered lists for steps, bulleted lists for options, and tables for comparisons.","Don’t move print to the web unchanged. The Federal Plain Language Guidelines warn against PDF overload (IV.f) and meaningless formal language (IV.h), such as “The purpose of this page is to…” or “Welcome to the official website.”","Every page can be page one: readers arrive from search, so say what the page is about, avoid “as explained above,” spell out abbreviations, and date anything that changes."],
      pro:["Test with a task: ask one person to find one thing, and watch without helping. Testers reveal the words they look for, which are often not the writer’s words. The Federal Plain Language Guidelines end with testing (Section V).","Content that belongs to the organization rather than the reader, such as history and mission statements, can go on an About page. Keep task pages for tasks."]},
     related:["how-people-read-online","headlines-and-links","headings-and-sections","plain-language-principles","testing-with-readers"],
     read:[{book:"fplg", where:"Section IV.c “Identify your users and their top tasks,” IV.d “Write web content,” IV.e “Repurpose print material for the web,” IV.f “Avoid PDF overload,” IV.h “Avoid meaningless formal language”"},{book:"govukw", where:"Writing guidelines: “Create a clear structure for your content”"}],
     sources:[{t:"Writing to GOV.UK standards: Use clear language", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/"},{t:"Writing to GOV.UK standards: Create a clear structure for your content", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure/"}],
     checked:"2026-12"},
    {id:"social-posts-newsletters", title:"Social posts, newsletters and blog posts", aka:["writing social media posts","hashtags","emoji and screen readers","newsletter subject lines","blog writing","corrections online"], tags:["writing","web","social media"],
     summary:"How to write posts, newsletters and blog posts that work in a busy feed or inbox: the point in the first line, readable hashtags and emoji, and honest, safe posting.",
     levels:{
      starter:["Feeds and inboxes show only a first line, a subject or a preview. Put the news there.","In a social post, put the news first, then the details, then the action and the link, and then one or two hashtags. Write one message per post.",{key:"The first line must work on its own."}],
      builder:["Write hashtags in CamelCase (#StoryTime) so people and screen readers can see the words. Screen readers read each emoji by its name, so use a few, at the end of a sentence, never in place of a word.","A newsletter’s subject line names the most important item. Put the most urgent item first, keep each item short with a link, give one main action, and say why readers get it and how to unsubscribe.","A blog post can have a personal voice, but it still needs a title in searchers’ words, a date and an author, the point in the opening, headings in longer posts, and an ending that helps."],
      pro:["Platforms change their length limits and image sizes often; check the platform’s current rules. In many countries, marketing emails must offer an easy way to unsubscribe.","Post honestly and safely: ask before posting photos of people (extra care with children), leave out private details, disclose sponsorship or other connections, check claims before sharing, and correct mistakes openly with “Correction:” or “Update:” rather than deleting a post that has already spread."]},
     related:["subject-lines-point-first","headlines-and-links","social-formats-safe-zones","writing-reviews","alt-text-and-captions-writing"],
     read:[{book:"exowl", where:"“Online Writing & Presentations”"},{book:"caw", where:"Section 6.1 “Emailing,” subsection 6.1.3 “Subject Line Title”"}],
     sources:[{t:"Excelsior Online Writing Lab: Online Writing & Presentations (CC BY-NC 4.0)", url:"https://owl.excelsior.edu/online-writing-and-presentations/"}],
     checked:"2026-12"},
    {id:"alt-text-and-captions-writing", title:"Writing alt text and captions", aka:["alt text","alternative text","text alternatives","image descriptions","alt decision tree","video captions","subtitles","transcripts","automatic captions"], tags:["writing","accessibility","images","video"],
     summary:"How to choose the words for alt text with the W3C’s decision tree, and how captions, subtitles and transcripts give the sound of a video in words.",
     levels:{
      starter:["Alt text is a short text that takes the place of an image for people who can’t see it. The W3C’s rule is: “Images must have text alternatives that describe the information or function represented by them.”","Write what the image is for on this page, not everything in it. Don’t start with “Image of.” Keep it to a phrase or a sentence or two.",{key:"Ask: if this image disappeared, what would a reader miss? Write that."}],
      builder:["There are five kinds of image: **informative** (give the information), **decorative** (empty alt, `alt=\"\"`), **functional** (the action or destination, such as “Search”), **images of text** (the same words) and **complex** (a short summary, with the full data nearby).","The WAI alt Decision Tree asks in order: Does the image contain text? Is it used in a link or a button? Does it contribute meaning? Is it purely decorative? If the text next to an image already gives its information, use an empty alt. If the alt attribute is missing, some screen readers read the file name.","The same photo needs different alt text on different pages, because its job changes."],
      pro:["A caption is visible to everyone and adds something (who, where, credit); alt text replaces the image. Don’t make them repeat each other.","WAI explains that captions give the speech and the important sounds, in the same language, timed with the video; subtitles usually mean a translation; and transcripts give the same words as text on the page. WCAG requires captions for pre-recorded video at Level A. Automatic captions aren’t enough unless someone checks them: one missing “not” can reverse the meaning."]},
     related:["alt-text","writing-alt-text","accessible-graphics","short-video-captions","accessibility-in-practice"],
     read:[{book:"waiimg", where:"“An alt Decision Tree,” and the pages on informative, decorative, functional and complex images"}],
     sources:[{t:"W3C WAI: An alt Decision Tree", url:"https://www.w3.org/WAI/tutorials/images/decision-tree/"},{t:"W3C WAI: Decorative Images", url:"https://www.w3.org/WAI/tutorials/images/decorative/"},{t:"W3C WAI: Captions/Subtitles", url:"https://www.w3.org/WAI/media/av/captions/"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"scannable-text", term:"Scannable text", def:"Text that a reader can scan to find the part they need: the main point first, clear headings, short paragraphs, lists and a few key words that stand out.", codex:"how-people-read-online"},
    {id:"marketese", term:"Marketese", def:"Promotional language that praises instead of informing, such as “world-class” or “an unforgettable experience.” Jakob Nielsen used the word in his 1997 study of web writing.", codex:"how-people-read-online"},
    {id:"commitment-pattern", term:"Commitment pattern", def:"A reading pattern described by the Nielsen Norman Group in which the reader reads almost every word. It is less common than scanning, and happens when the text matters a lot to the reader.", codex:"how-people-read-online"},
    {id:"headline", term:"Headline", def:"The title of a news story, a blog post or a newsletter item. On screens it is often read alone, in a feed or a list.", codex:"headlines-and-links"},
    {id:"web-page-title", term:"Page title (web)", def:"The name of a web page, shown in search results, browser tabs and bookmarks. GOV.UK asks for 65 characters or less, including spaces.", codex:"headlines-and-links"},
    {id:"link-text", term:"Link text", def:"The words a reader taps or clicks to follow a link. Good link text says where the link goes, even when it is read alone.", codex:"headlines-and-links"},
    {id:"generic-link-text", term:"Generic link text", def:"Link text that says nothing on its own, such as “click here,” “here,” “more” or “read more.”", codex:"headlines-and-links"},
    {id:"page-summary", term:"Page summary", def:"One or two short sentences under a page title that tell readers whether the page has what they need. GOV.UK asks for 160 characters or less.", codex:"headlines-and-links"},
    {id:"user-need", term:"User need", def:"Something a real person needs to do or know, which a page or service exists to meet, such as finding the day the bins are collected.", codex:"web-page-writing"},
    {id:"top-task", term:"Top task", def:"The thing most visitors to a page came to do, such as checking opening hours, paying a bill or booking a place.", codex:"web-page-writing"},
    {id:"social-post", term:"Social post", def:"A short message on a social media page or app, read in a feed among many others. Often only its first line shows before “…more.”", codex:"social-posts-newsletters"},
    {id:"newsletter", term:"Newsletter", def:"A regular email, or post, to people who asked for it, with several short news items.", codex:"social-posts-newsletters"},
    {id:"blog-post", term:"Blog post", def:"An article on a website, usually with a date and an author, often written in a personal voice.", codex:"social-posts-newsletters"},
    {id:"informative-image", term:"Informative image", def:"An image that shows information the reader needs, such as a photo of a product or a closed road. Its alt text gives that information.", codex:"alt-text-and-captions-writing"},
    {id:"alt-decision-tree", term:"Alt decision tree", def:"A short set of yes-or-no questions from the W3C’s Images Tutorial that helps you decide what text alternative an image needs.", codex:"alt-text-and-captions-writing"},
    {id:"video-transcript", term:"Transcript (of a video)", def:"The words of a video or audio recording, with the important sounds, as text on the page, separate from the media.", codex:"alt-text-and-captions-writing"}
  ],
  bank:[
    {id:"w1u11-q01", lesson:"w1u11-l1", level:1, q:"In Nielsen’s 1997 study, which single change made the website easiest to use?", options:[
      {t:"Objective language, with no sales talk", why:"It helped (27% better), but less than another change."},
      {t:"Concise text, with about half the words", ok:true, why:"It was 58% better, the biggest single change."},
      {t:"A scannable layout", why:"It helped a lot (47% better), but concise text helped more."},
      {t:"Adding more photos to every page of the site", why:"The study didn’t test photos."}]},
    {id:"w1u11-q02", lesson:"w1u11-l1", level:2, q:"Which heading helps a reader who scans the most?", options:[
      {t:"Something for everyone", why:"It says nothing about what is in the section."},
      {t:"More information", why:"It doesn’t say what the information is about."},
      {t:"Refunds: how to get your money back", ok:true, why:"It starts with the topic and says what the section answers."},
      {t:"A few things you may want to know before you go", why:"It is long, and it still doesn’t say what the things are."}]},
    {id:"w1u11-q03", lesson:"w1u11-l1", level:2, q:"Which sentence is marketese?", options:[
      {t:"Tickets cost $15 for adults and $8 for children.", why:"These are plain facts a visitor can use."},
      {t:"The museum is open until 8 p.m. on Fridays.", why:"This is a plain, useful fact."},
      {t:"Every room has a desk and free Wi-Fi.", why:"These are facts a guest can check."},
      {t:"Experience the magic of our unforgettable exhibitions!", ok:true, why:"Praise with no facts: any museum could say it."}]},
    {id:"w1u11-q04", lesson:"w1u11-l1", level:3, q:"Nadia’s page for a food bank starts with two paragraphs on the charity’s history. The opening hours and what to bring are at the bottom. What should she change first?", options:[
      {t:"Move the hours and what to bring to the top", ok:true, why:"Visitors came to find out when to go and what to bring. The most important point goes first."},
      {t:"Keep the history first, but shorten it to one paragraph", why:"Shorter is better, but visitors still have to read past it to find the hours."},
      {t:"Put the hours in bold where they are", why:"Bold helps, but the hours would still be at the bottom of the page."},
      {t:"Add a welcome line so the page feels friendly", why:"A welcome line takes the best place on the page and says nothing."}]},
    {id:"w1u11-q05", lesson:"w1u11-l1", level:1, q:"What does an F-shaped reading pattern on a page usually show, according to NN/g?", options:[
      {t:"That the page has the best possible layout for people who scan", why:"NN/g says the F-pattern is not a goal to design for."},
      {t:"That the page gives readers few cues, such as headings", ok:true, why:"People fall back on it when the page doesn’t help them."},
      {t:"That readers are reading every word", why:"That is the commitment pattern."},
      {t:"That the page is being read on a computer, not a phone", why:"The F-pattern also appears on phones."}]},
    {id:"w1u11-q06", lesson:"w1u11-l1", level:2, q:"Which statement about reading on screens is accurate?", options:[
      {t:"People never read online; they only look at the pictures", why:"People read online. They scan first, then read the parts they need."},
      {t:"Everyone reads every word of a page if it is well written and the topic interests them", why:"Most people scan even good pages. That is why good pages are easy to scan."},
      {t:"Scanning happens on computers but not on phones", why:"NN/g’s research finds scanning on phones too."},
      {t:"Most people scan first, then read the parts that answer their question", ok:true, why:"And some read every word when the text matters to them."}]},
    {id:"w1u11-q07", lesson:"w1u11-l1", level:3, q:"Kenji puts 30 words in bold on his club’s page, so that nothing is missed. What is the problem?", options:[
      {t:"Bold text can’t be read on phones, so phone users miss those words", why:"Phones show bold text."},
      {t:"Bold is only allowed in headings", why:"There is no such rule. Bold helps on a few key words."},
      {t:"With many words in bold, none of them stand out", ok:true, why:"Bold works by contrast. Choose a handful of words, such as a date or a price."},
      {t:"Readers dislike all bold text", why:"A few bold key words help people who scan."}]},
    {id:"w1u11-q08", lesson:"w1u11-l2", level:1, q:"According to GOV.UK’s guide, what words should a page title use?", options:[
      {t:"The words the audience would search for", ok:true, why:"People search with their own words, so a title in those words is found and chosen."},
      {t:"The organization’s official name for the service", why:"Official names are often not what people type."},
      {t:"A pun, so readers remember it", why:"Puns don’t match what people search for, and many readers miss them."},
      {t:"As many keywords as possible, repeated several times", why:"A title must be short, unique and clear, not stuffed with words."}]},
    {id:"w1u11-q09", lesson:"w1u11-l2", level:2, q:"Which title follows GOV.UK’s rules best for a page about getting a fishing license?", options:[
      {t:"Licensing services provided by the Department of Natural Resources", why:"The organization’s words, and “fishing” is missing."},
      {t:"Gone fishing? Read this first!", why:"A teaser that says nothing about licenses."},
      {t:"Get a fishing license", ok:true, why:"It is short, clear, and in the words people search for."},
      {t:"Information", why:"It could be any page."}]},
    {id:"w1u11-q10", lesson:"w1u11-l2", level:2, q:"Why is “read more” weak link text for many screen reader users?", options:[
      {t:"Screen readers can’t read links shorter than three words", why:"Screen readers read links of any length."},
      {t:"It is too informal for a website", why:"Tone isn’t the problem."},
      {t:"Screen readers skip all links", why:"They read links, and many users list them."},
      {t:"Many hear a list of the page’s links, out of context", ok:true, why:"Ten links that all say “read more” sound the same and say nothing."}]},
    {id:"w1u11-q11", lesson:"w1u11-l2", level:3, q:"Tomás gives his blog post the headline “A tale of two cities: our big move.” The post gives practical advice on moving to a new city with children. What is the best change?", options:[
      {t:"Add a second pun to make it more memorable", why:"Puns hide the topic from searchers and second-language readers."},
      {t:"Make it shorter: “Our move”", why:"It is shorter, but it still doesn’t say what the post offers."},
      {t:"Use the topic, in readers’ words: “Moving with children: what helped us”", ok:true, why:"It tells, and it uses words people search for."},
      {t:"Add “You won’t believe what happened next…” at the start, so more people click on it", why:"That makes it a teaser. Readers who click and don’t find what they expected lose trust."}]},
    {id:"w1u11-q12", lesson:"w1u11-l2", level:1, q:"What is a page summary for, according to GOV.UK?", options:[
      {t:"To repeat the title in other words", why:"GOV.UK says to avoid repeating the title."},
      {t:"To tell readers quickly whether the page has what they need", ok:true, why:"It adds what the title leaves out, in 160 characters or less."},
      {t:"To list every heading on the page", why:"That is a table of contents, not a summary."},
      {t:"To welcome the reader to the website", why:"A welcome tells the reader nothing about the page."}]},
    {id:"w1u11-q13", lesson:"w1u11-l2", level:2, q:"A link says “Download the form.” The form is a 9 MB PDF. What would help phone users most?", options:[
      {t:"Change the link to “click here”", why:"That makes the link say even less."},
      {t:"Move the link to the bottom of the page", why:"Moving it doesn’t tell readers what they will get."},
      {t:"Add the format and size: “Download the form (PDF, 9 MB)”", ok:true, why:"Readers know it is a large file before they tap. GOV.UK asks for the format and size."},
      {t:"Remove the link and tell people to ask for the form by email", why:"That makes the task harder for everyone."}]},
    {id:"w1u11-q14", lesson:"w1u11-l2", level:3, q:"Ama’s team calls a service “Customer Contact Resolution Pathway.” Their search data shows that people type “complaint.” What should the page title be?", options:[
      {t:"Make a complaint", ok:true, why:"It uses the reader’s own word and names the task, starting with a verb."},
      {t:"Customer Contact Resolution Pathway", why:"The team’s words, which people don’t search for."},
      {t:"Customer Contact Resolution Pathway (CCRP)", why:"An abbreviation makes it even harder to understand."},
      {t:"Pathway", why:"It is short, but it says nothing."}]},
    {id:"w1u11-q15", lesson:"w1u11-l3", level:1, q:"What does Section IV.h of the Federal Plain Language Guidelines warn against?", options:[
      {t:"Using lists on web pages", why:"The guidelines recommend lists."},
      {t:"Short paragraphs", why:"The guidelines recommend short paragraphs."},
      {t:"Meaningless formal language", ok:true, why:"Its title is “Avoid meaningless formal language,” as in “The purpose of this page is to…”"},
      {t:"Headings written as questions, such as “Can I renew online?”", why:"Question headings can work well on the web."}]},
    {id:"w1u11-q16", lesson:"w1u11-l3", level:2, q:"Which summary gives the main answer on a page titled “Pay a parking fine”?", options:[
      {t:"This page tells you about parking fines.", why:"It names the page and repeats the title."},
      {t:"Parking fines help keep our streets safe and clear for everyone who lives and works here.", why:"It explains why fines exist, not how to pay."},
      {t:"Welcome! We are here to help you.", why:"It says nothing about the fine."},
      {t:"Pay online within 28 days, or the fine goes up from $40 to $80.", ok:true, why:"It gives the main rule in one sentence."}]},
    {id:"w1u11-q17", lesson:"w1u11-l3", level:2, q:"Which one is a user need?", options:[
      {t:"The city needs a page that shows its new logo and colors to every visitor.", why:"That is the organization’s wish, not a user need."},
      {t:"A resident needs to know which day to put the bins out.", ok:true, why:"A real person needs to know something, for a reason."},
      {t:"The website needs more pages.", why:"That is not something a person needs to do or know."},
      {t:"The team wants a page about its history.", why:"It is the team’s wish. A user may never need it."}]},
    {id:"w1u11-q18", lesson:"w1u11-l3", level:3, q:"Kwame’s running club page gives the training days, times, places and prices in one long paragraph. Visitors often miss the Saturday time. What would help most?", options:[
      {t:"Put the whole paragraph in bold so it stands out", why:"Bold everywhere makes nothing stand out, and it is still a wall of text."},
      {t:"Split it into short sections with headings, with the times in a list", ok:true, why:"Chunks, headings and a list let a visitor find Saturday in a second."},
      {t:"Add a PDF of the same paragraph for people who want to print it", why:"A PDF is harder on a phone, and the paragraph is still one block."},
      {t:"Add a friendly welcome line above the paragraph", why:"That pushes the times lower and doesn’t break up the block."}]},
    {id:"w1u11-q19", lesson:"w1u11-l3", level:1, q:"When should you use a numbered list on a web page?", options:[
      {t:"For any list of three or more things", why:"Options with no order work better as bullets."},
      {t:"For options that have no order", why:"Those go in a bulleted list."},
      {t:"Only for prices", why:"Prices often fit best in a table or a bulleted list."},
      {t:"For steps that must happen in order", ok:true, why:"The numbers show the order, and readers can keep their place."}]},
    {id:"w1u11-q20", lesson:"w1u11-l3", level:2, q:"Which heading helps a reader who has a question most?", options:[
      {t:"Can I bring my dog?", ok:true, why:"A question heading in the reader’s words. They can find their answer at once."},
      {t:"Miscellaneous", why:"It doesn’t say what is under it."},
      {t:"Other information", why:"It could hold anything."},
      {t:"Section 4", why:"A number tells the reader nothing."}]},
    {id:"w1u11-q21", lesson:"w1u11-l3", level:3, q:"Sun-hee tests her page. Her tester looks for “price,” but the heading says “Remuneration schedule.” What should she change?", options:[
      {t:"Add a definition of “remuneration” under the heading", why:"The reader still won’t find the heading when they scan for “price.”"},
      {t:"Make the heading bold", why:"Bold doesn’t help if the word isn’t the one readers look for."},
      {t:"Use the reader’s word: “Prices” or “What it costs”", ok:true, why:"Headings work when they use the words readers scan for."},
      {t:"Nothing; the tester should learn the word", why:"The test shows a real reader’s word. The page should fit the reader."}]},
    {id:"w1u11-q22", lesson:"w1u11-l4", level:1, q:"What usually goes in the first line of a social post about an event?", options:[
      {t:"A friendly greeting to everyone", why:"A greeting uses the only line many people see."},
      {t:"The news: what is happening, and when", ok:true, why:"Many apps show only the first line or two before “…more.”"},
      {t:"The hashtags", why:"Hashtags usually go at the end."},
      {t:"The history of the group that is running the event", why:"Background can come later, or not at all."}]},
    {id:"w1u11-q23", lesson:"w1u11-l4", level:2, q:"Which newsletter subject line works best?", options:[
      {t:"Riverside News, Issue 42", why:"It names the newsletter but tells readers nothing about this issue."},
      {t:"Don’t miss this!!!", why:"It is sales talk with no facts."},
      {t:"Hello from all of us at Riverside", why:"It is friendly, but it says nothing."},
      {t:"Riverside News, May: pool closed May 3 to 9", ok:true, why:"It names the most important item."}]},
    {id:"w1u11-q24", lesson:"w1u11-l4", level:2, q:"Why should emoji go at the end of a sentence, and only a few?", options:[
      {t:"Screen readers read each emoji’s name aloud", ok:true, why:"A row of emoji becomes a long string of spoken names."},
      {t:"Emoji at the start of a post are not allowed on most apps, so they must go at the end", why:"Apps allow them. The problem is for readers."},
      {t:"Emoji in the middle of a sentence are always rude", why:"Rudeness isn’t the problem; listening is."},
      {t:"Emoji only show at the end of a post on phones", why:"Emoji show anywhere in a post."}]},
    {id:"w1u11-q25", lesson:"w1u11-l4", level:3, q:"Imani’s blog post on planning cheap meals opens with three paragraphs about her childhood. Readers leave after a few seconds. What should she try first?", options:[
      {t:"Delete her personal voice and the story, and write the post like a textbook chapter", why:"The voice can stay. The order is the problem."},
      {t:"Add more emoji to the opening", why:"Emoji don’t tell readers what they will get."},
      {t:"Open with the point, and move the childhood story later", ok:true, why:"Readers see in the first lines that the post is for them. The story can still appear."},
      {t:"Make the title a teaser so more people click", why:"More clicks won’t help if readers still leave after the opening."}]},
    {id:"w1u11-q26", lesson:"w1u11-l4", level:1, q:"What is a CamelCase hashtag?", options:[
      {t:"A hashtag written all in capitals", why:"All capitals hide where each word starts."},
      {t:"A hashtag with a capital at the start of each word: #StoryTime", ok:true, why:"The capitals show the words to readers and screen readers."},
      {t:"A hashtag with numbers in it", why:"Numbers have nothing to do with CamelCase."},
      {t:"A hashtag that only one person or group uses, so nobody else can find the posts", why:"That is a rare hashtag. CamelCase is about capital letters."}]},
    {id:"w1u11-q27", lesson:"w1u11-l4", level:2, q:"A club newsletter has five items. One has a sign-up deadline next week. Where should it go?", options:[
      {t:"Last, so readers see it after the news", why:"Many readers stop after one or two items."},
      {t:"In the middle, so the email feels balanced", why:"Balance doesn’t matter as much as the deadline."},
      {t:"In a separate attachment", why:"Attachments are often not opened, especially on phones."},
      {t:"First, and in the subject line", ok:true, why:"It is the item readers must act on, and it has a deadline."}]},
    {id:"w1u11-q28", lesson:"w1u11-l4", level:3, q:"Jae’s club newsletter, already emailed to 300 members, gave the wrong date for the annual meeting. What is the most honest fix?", options:[
      {t:"A short email with “Correction:” and the right date in the subject line", ok:true, why:"Everyone who got the wrong date gets the fix, and the subject line shows what changed."},
      {t:"Fix the date on the website and say nothing", why:"Members who read the email still have the wrong date."},
      {t:"Wait and fix it quietly in next month’s newsletter, after the meeting", why:"It is too late: some members would miss the meeting."},
      {t:"Send the whole newsletter again, with no note about what changed", why:"Few people will notice the one changed date."}]},
    {id:"w1u11-q29", lesson:"w1u11-l5", level:1, q:"What should the alt text of a functional image say?", options:[
      {t:"What the icon looks like", why:"Readers need to know what it does, not what it looks like."},
      {t:"Nothing, because icons are decorative", why:"An icon in a link or button does something, so it needs alt text."},
      {t:"The action or the destination, such as “Search” or “Home”", ok:true, why:"That is what the image is for."},
      {t:"The name of the file", why:"A file name tells the reader nothing useful."}]},
    {id:"w1u11-q30", lesson:"w1u11-l5", level:2, q:"A news page shows a chart of house prices over ten years. What does the chart need?", options:[
      {t:"A short alt text with the main point, plus the data nearby", ok:true, why:"A complex image needs a short summary plus the full information somewhere readers can reach."},
      {t:"An empty alt, because charts are decorative", why:"The chart carries information, so it isn’t decorative."},
      {t:"An alt text that lists every number for every year, so nothing is left out of it", why:"It is too long for alt text. Put the full data in a table or the text."},
      {t:"The word “chart”", why:"It says what the image is, not what it shows."}]},
    {id:"w1u11-q31", lesson:"w1u11-l5", level:2, q:"A photo’s caption says: “The mayor opens the new bridge.” Which alt text works best with it?", options:[
      {t:"The mayor opens the new bridge.", why:"It repeats the caption, so screen reader users hear it twice."},
      {t:"Image of a photo.", why:"It says nothing about the picture."},
      {t:"Bridge, river, crowd, ribbon, scissors, flags, sky, trees and water in the background.", why:"A list of things in the picture, not the information. Readers can’t tell what is happening."},
      {t:"The mayor cuts a ribbon at one end of the bridge, with a crowd behind her.", ok:true, why:"It adds what the photo shows without repeating the caption."}]},
    {id:"w1u11-q32", lesson:"w1u11-l5", level:3, q:"Diego writes this alt text for the icon on a search button: “A gray magnifying glass icon.” What should he change?", options:[
      {t:"Add “image of” at the start", why:"Screen readers already say it is an image."},
      {t:"Name the action: “Search”", ok:true, why:"A functional image needs the action, not a description of the picture."},
      {t:"Make it longer, with the exact color", why:"The color doesn’t help anyone search."},
      {t:"Remove the alt attribute", why:"Then the button has no name, and some screen readers read the file name."}]},
    {id:"w1u11-q33", lesson:"w1u11-l5", level:1, q:"In WAI’s usual sense, what are subtitles?", options:[
      {t:"The speech and important sounds, in the same language", why:"That is what WAI calls captions."},
      {t:"A text version of the video on the page", why:"That is a transcript."},
      {t:"A translation of the speech into another language", ok:true, why:"Subtitles usually mean translation. Some countries also use the word for captions."},
      {t:"A short title under the video", why:"That is a caption or a title, not subtitles."}]},
    {id:"w1u11-q34", lesson:"w1u11-l5", level:2, q:"Why should someone check automatic captions before publishing a video?", options:[
      {t:"One wrong or missing word, such as “not,” can reverse the meaning", ok:true, why:"The WAI page says automatic captions aren’t enough unless someone checks them."},
      {t:"Automatic captions are always in the wrong language", why:"They are usually in the right language, but they make word errors."},
      {t:"Automatic captions can’t show any punctuation, so sentences run together", why:"Punctuation isn’t the main risk. Wrong words are."},
      {t:"Captions are only allowed if a person typed them", why:"There is no such rule. They need checking, not retyping."}]},
    {id:"w1u11-q35", lesson:"w1u11-l5", level:3, q:"Freya’s club page has a photo of the meeting room. The text next to it says: “Meetings are in Room 4, which has a large table and twelve chairs.” The photo shows the same. What alt should it have?", options:[
      {t:"Room 4 has a large table and twelve chairs.", why:"Screen reader users would hear the same sentence twice."},
      {t:"Photo of the meeting room", why:"“Photo of” adds nothing, and the text already describes the room."},
      {t:"No alt attribute at all, because the text next to the photo already explains the room", why:"Without an alt, some screen readers read the file name."},
      {t:"An empty alt: the text next to it already says it", ok:true, why:"The decision tree treats an image that repeats nearby text as decorative."}]}
  ]
});

/* Track 2 · Unit 5 · Publishing your website */
ICA.addUnit({
  id:"t2u5", track:"t2", n:5, title:"Publishing your website", icon:"🚀",
  blurb:"Put your pages on the real web. You learn what hosting is, choose a free host, and publish a real site with GitHub Pages through the GitHub website, which also works on a phone. You add styles, photos and a second page, and you fix the mistakes behind most broken first sites. Then you learn how a domain name of your own works, make pages fast, findable and accessible, and look after the site and its visitors’ privacy. You write code in every lesson.",
  goals:[
    "Explain what hosting and deploying mean, tell static sites from dynamic ones, and choose a host by its real limits, rules and costs",
    "Publish a site with GitHub Pages through the GitHub website, add styles, photos and a second page, and update it",
    "Find and fix the usual causes of 404 errors and missing styles, and make a custom 404 page that works at any address",
    "Explain how a domain name is connected to a site with DNS records, why you verify it first, and how HTTPS is turned on",
    "Make pages load fast, give them good titles, descriptions and link previews, and run a first accessibility check",
    "Keep a live site healthy and safe: check links, keep backups, handle privacy and contact forms carefully, and keep secrets out of the repository"
  ],
  read:[
    {book:"mdn", where:"Getting started → Your first website → “Publishing your website”", note:"MDN’s overview of hosting options and costs, and its recommended route for beginners: GitHub Pages through the web interface."},
    {book:"ghdocs", where:"GitHub Pages → “What is GitHub Pages?”, “Creating a GitHub Pages site” and “GitHub Pages limits”", note:"The official articles. Lessons 3 to 6 name the exact troubleshooting and custom-domain articles."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Where websites live ===================== */
  {id:"t2u5-l1", title:"Where websites live", minutes:60,
   hook:{q:"Which of these could you host for free on GitHub Pages?", options:["A portfolio made of HTML, CSS and JavaScript files","An online shop that takes card payments","A blog that runs on PHP and a database","All three, as long as the repository is public"], answer:0,
     reveal:"Only the portfolio. GitHub Pages hosts **static** sites: ready-made files that it sends as they are. It doesn’t run server languages such as PHP, and its rules say it isn’t for online businesses or shops. This lesson explains what hosting is and what static and dynamic mean. You also build three small pages that show what a static site can and can’t do."},
   goals:[
     "Explain what a web server and hosting are, with an everyday picture and in precise words",
     "Tell a static site from a dynamic one, and show in the Web Lab that a static page can still respond to taps",
     "Show in the Web Lab why a static site can’t keep what visitors send by itself",
     "Explain what deploying means and why you check the live site after each deploy"
   ],
   learn:[
    {h:"From your device to everyone’s", body:[
      {lead:"A page on your own device is like a poster in your drawer. To let anyone see it, you need a wall in a public place that never closes."},
      "**Time for this lesson:** about 20 minutes of reading and about 40 minutes of practice. The practice is three short **Your turn** tasks in the Web Lab, the Try questions, the check questions and one Apply task. Everything **works on a phone**.",
      "So far your pages have been in the Web Lab or in files on your device. Only you can open them. For a page to have an address that works for anyone, anywhere, at any time, its files have to be on a [[web-server|web server]]. A web server is a computer that is always on, always connected to the internet, and ready to send files to any browser that asks.",
      "Very few people run their own server. Instead they use [[hosting]]. A hosting company keeps many servers in [[data-center|data centers]], which are buildings with backup power and fast connections. It stores your files on one of its servers and sends them to every visitor for you. You rent the space, or get it free.",
      "When someone opens your address, four things happen:",
      {ol:[
        "The browser looks up the **[[domain-name|domain name]]**, the name part of the address such as `example.org`. A system called [[dns|DNS]] turns that name into the number of the right server, like a phone book turns a name into a number.",
        "The browser connects to that server and asks for a file, such as `index.html`.",
        "The server sends the file back.",
        "The browser reads it and asks for every other file it mentions: the stylesheet, the images and the scripts."
      ]},
      {key:"Hosting means renting space on an always-on computer that sends your files to visitors. Publishing means putting your files there."}
    ]},
    {h:"Static and dynamic sites", body:[
      "Hosts fall into two big groups, because websites do too.",
      "A [[static-site|static site]] sends the same ready-made files to every visitor. MDN describes it as a site that “returns the same hardcoded content from the server whenever a particular resource is requested”. **Hardcoded** means written in advance, in the files themselves.",
      "A [[dynamic-site|dynamic site]] runs a **program on the server** for each visit. The program builds the page, often from a **database**: an organized store of information such as user accounts, orders or comments. MDN describes it as a site that “can generate and return content based on the specific request URL and data”.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="u25a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="4" y="4" width="332" height="160" rx="8" stroke-width="1.5"/><text x="18" y="27">Static site</text><rect class="d-lup" x="18" y="40" width="100" height="44" rx="6" stroke-width="2"/><text x="68" y="67" text-anchor="middle">Browser</text><rect class="d-sage" x="222" y="40" width="100" height="44" rx="6" stroke-width="2"/><text x="272" y="67" text-anchor="middle">Host</text><path class="d-ink" d="M120 54L218 54" stroke-width="2" marker-end="url(#u25a1)"/><text class="s" x="170" y="49" text-anchor="middle">request</text><path class="d-ink" d="M220 72L124 72" stroke-width="2" marker-end="url(#u25a1)"/><text class="s" x="170" y="88" text-anchor="middle">same file</text><text class="s" x="272" y="108" text-anchor="middle">index.html</text><text class="s" x="272" y="124" text-anchor="middle">style.css</text><text class="s" x="272" y="140" text-anchor="middle">photo.jpg</text><text class="s" x="18" y="112">Every visitor gets the</text><text class="s" x="18" y="128">same ready-made files.</text><text class="s" x="18" y="144">JavaScript runs in the</text><text class="s" x="18" y="158">visitor’s browser.</text><rect class="d-panel" x="4" y="176" width="332" height="178" rx="8" stroke-width="1.5"/><text x="18" y="199">Dynamic site</text><rect class="d-lup" x="18" y="212" width="100" height="44" rx="6" stroke-width="2"/><text x="68" y="239" text-anchor="middle">Browser</text><rect class="d-rose" x="222" y="212" width="100" height="44" rx="6" stroke-width="2"/><text x="272" y="231" text-anchor="middle">Server</text><text x="272" y="248" text-anchor="middle">program</text><path class="d-ink" d="M120 226L218 226" stroke-width="2" marker-end="url(#u25a1)"/><text class="s" x="170" y="221" text-anchor="middle">request</text><path class="d-ink" d="M220 244L124 244" stroke-width="2" marker-end="url(#u25a1)"/><text class="s" x="170" y="260" text-anchor="middle">built page</text><rect class="d-gold" x="222" y="292" width="100" height="44" rx="6" stroke-width="2"/><text x="272" y="319" text-anchor="middle">Database</text><path class="d-ink" d="M262 258L262 288" stroke-width="2" marker-end="url(#u25a1)"/><path class="d-ink" d="M282 290L282 260" stroke-width="2" marker-end="url(#u25a1)"/><text class="s" x="18" y="290">A program builds each</text><text class="s" x="18" y="306">page for this request:</text><text class="s" x="18" y="322">logins, orders, comments.</text></svg>', alt:"Two panels. Static site: a browser sends a request to a host. The host sends back the same ready-made files (index.html, style.css, photo.jpg) to every visitor. JavaScript runs in the visitor’s browser. Dynamic site: a browser sends a request to a server program. The program reads and writes a database. It sends back a page built for that request, such as for logins, orders and comments.", cap:"A static host sends files as they are; a dynamic server builds pages as people ask for them."},
      {table:[
        ["","Static site","Dynamic site"],
        ["What the server does","Sends stored files","Runs a program for each visit"],
        ["Typical examples","Portfolio, café menu, club page","Online shop, social network, booking system"],
        ["Can it keep what visitors send?","Not by itself","Yes, in a database"],
        ["Hosting","Often free; little care","Usually paid; needs updates and security care"]
      ]},
      "**A static site can still respond to taps.** Unit 4 showed that a page’s JavaScript runs in the visitor’s browser, on their own device. The host only sends the script file. So menus that open, quizzes and dark-mode buttons all work on static hosting. Everything you have built in this track so far is a static site.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open the Web Lab challenge **Your first page** (the **Try in Web Lab** link below). It is your scratch page for this unit. Keep its first three lines: the note that starts with `<!--`, the heading **Green Corner Garden** and the paragraph under it. If the page is empty, tap **Start again** and type the heading and paragraph from Unit 4 again: `<h1>Green Corner Garden</h1>` and `<p>We grow vegetables together every weekend.</p>`. Delete anything else that is left from Unit 4.",
      "Under the paragraph, type this button, a paragraph with an id, and a short script. The spaces at the start of the line inside the braces are optional.",
      {code:'<button id="hours-btn" type="button">Opening hours</button>\n<p id="hours"></p>\n<script>\nconst button = document.querySelector("#hours-btn");\nconst hours = document.querySelector("#hours");\nbutton.addEventListener("click", () => {\n  hours.textContent = "Saturdays, 9:00 to 13:00";\n});\n<\/script>', lang:"html", label:"Type this under the paragraph", weblab:"wl-first-page"},
      {ol:[
        "Look at the **Preview**. You should see the heading, the paragraph and a button: **Opening hours**.",
        "Tap the button. A new line appears under it: **Saturdays, 9:00 to 13:00**.",
        "Press **Check**. You should see **✓ It works!**: the ticks are about the heading and paragraph, which you kept."
      ]},
      "Your phone did all the work. If this page were on a static host, the host would only send the file once. The button would still work, even if the visitor lost the connection after the page loaded."
    ]},
    {h:"What a static site can’t keep", body:[
      "A static site can’t **keep** what visitors do or send, by itself. A count of likes, messages from a contact form, accounts and logins, comments, orders: all of these need to be stored somewhere, so that the next visitor can see them too. A static host only sends files. It never changes them.",
      "Two small pages show you why.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "In **Your first page**, delete your lines from Your turn 1 (keep the heading and paragraph). Type this counter instead:",
      {code:'<p>Likes: <span id="likes">0</span></p>\n<button id="like-btn" type="button">+1</button>\n<script>\nlet likes = 0;\nconst out = document.querySelector("#likes");\ndocument.querySelector("#like-btn").addEventListener("click", () => {\n  likes = likes + 1;\n  out.textContent = likes;\n});\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      {ol:[
        "In the **Preview**, tap **+1** three times. It shows **Likes: 3**.",
        "Now type a space at the end of any line of your code. The Preview builds the page again, just as a browser does when you reload a page.",
        "Look at the Preview: **Likes: 0**. The three likes are gone."
      ]},
      "The number `3` was only in your browser’s memory, on your phone. It was never sent anywhere. A friend who opened the same page would see **Likes: 0** too.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Now try a guestbook. Replace the counter with these lines:",
      {code:'<label for="guest">Your name</label>\n<input id="guest">\n<button id="sign" type="button">Sign</button>\n<p id="signed">Signed by:</p>\n<script>\nconst box = document.querySelector("#guest");\nconst signed = document.querySelector("#signed");\ndocument.querySelector("#sign").addEventListener("click", () => {\n  signed.textContent = `${signed.textContent} ${box.value}`;\n});\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      {ol:[
        "In the Preview, type **Mei** in the box and tap **Sign**. Then type **Kenji** and tap **Sign** again. The last line says **Signed by: Mei Kenji**.",
        "Type a space at the end of any line of code, as before.",
        "The last line says only **Signed by:** again."
      ]},
      "A real guestbook must **store** every name on a server, and send the stored names to each new visitor. That needs a program on the server and a database, or a separate service that does this one job. Lesson 11 shows how a static site can use a form service for a contact form.",
      {tip:"Static sites are the cheapest, fastest and safest kind to run, because there is no program of yours on the server to update or to attack. So start static, and add a service only for the one feature that needs it."}
    ]},
    {h:"What “deploy” means", body:[
      "To [[deploy]] a site means to copy its files to the host and make that version the live one. Every time you change something and want the world to see it, you deploy again.",
      {ol:[
        "**Change** files on your device or in an online editor.",
        "**Upload** them to the host, or to a store that the host watches, such as a GitHub [[repository]] (Lesson 3).",
        "**Build**, if needed. Some tools turn templates or notes into HTML first; that step is called a **build**. Plain HTML, CSS and JavaScript files need no build.",
        "**Publish**: the host swaps the new version in."
      ]},
      "Visitors get the new version on their next visit. One delay is possible: browsers keep copies of files they downloaded recently, to save time. This store of copies is the browser’s [[cache]]. A visitor who was on your site an hour ago may see the old copy for a little while.",
      "With GitHub Pages, the upload and the publish are joined. You save a change in the repository, and GitHub deploys it by itself, usually within a few minutes. You do this in Lesson 3.",
      {warn:"Deploying replaces the live site. After every deploy, open the live address and look, on a phone and on a computer if you can. An upload can succeed while a link or a capital letter is still wrong."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Static means boring.”** Static only describes how the server sends files. JavaScript, animation and layout all still work, as your button showed.",
        "**“JavaScript needs a paid host.”** Page JavaScript runs in the visitor’s browser. A static host just sends the `.js` file, or the page with the script inside it.",
        "**“If my page remembers something, it’s stored online.”** Your counter and guestbook remembered things only until the page was built again, and only on your device.",
        "**“My site is live as soon as I save.”** A deploy takes a little time, and browsers may show a cached copy for a while."
      ]},
      {key:"A static host sends the same files to everyone. Your page can respond to taps, but it can’t keep what visitors send without a server program or a service."}
    ]}
   ],
   try:[
    {id:"t2u5-l1-x2", type:"mcq", after:1, q:"Mei’s recipe site uses JavaScript to scale ingredient amounts when you change the number of servings. A friend says she’ll need a paid dynamic host for that. Is the friend right?", options:[
      {t:"No: the JavaScript runs in the visitor’s browser", ok:true, why:"That means a free static host can serve it. The host only sends the .js file; the calculation happens on the visitor’s device. Static hosting is enough."},
      {t:"Yes: any JavaScript needs a dynamic host", why:"Server-side programs need a dynamic host. Browser JavaScript is just another file a static host sends."},
      {t:"Yes: the numbers change, so the whole site is dynamic", why:"“Dynamic site” means the server builds pages. Here the page changes in the browser after it arrives."},
      {t:"No, but only if she removes the JavaScript", why:"There’s no need to remove it. Static hosts serve JavaScript files like any other file."}
    ]},
    {id:"t2u5-l1-x1", type:"sort", after:2, q:"Priya is planning features for a community library’s site. Which can run on a static host as plain files, and which need a server program or an outside service?", buckets:["Works as a static site","Needs a server or a service"], items:[
      {t:"Opening hours and a map image", b:0, why:"Ready-made text and an image: the host just sends the files."},
      {t:"A JavaScript quiz that shows your score straight away", b:0, why:"The quiz runs in the visitor’s browser. Nothing has to be stored on the server."},
      {t:"A dark-mode button that toggles a CSS class", b:0, why:"JavaScript in the browser changes the page. No server work is needed."},
      {t:"A members’ area where people log in", b:1, why:"Logins mean checking passwords and remembering who is signed in, which needs a server program and a database."},
      {t:"A form that stores book reviews for everyone to read", b:1, why:"Keeping what visitors send and showing it to others needs storage on a server (or a service that provides it)."},
      {t:"Paying a late fee by card", b:1, why:"Payments need a secure server-side payment service. Static files can’t process them, and GitHub says Pages sites shouldn’t be used for sensitive transactions."}
    ]},
    {id:"t2u5-l1-x7", type:"explain", after:2, q:"Femi thinks his quiz page can’t go on free static hosting because it is “interactive”. Explain what a static site is, why his quiz will work, and what a static site can’t do on its own.", hint:"Where does JavaScript run: on the host’s server or in the visitor’s browser?", model:"A static site is one where the host simply sends the same ready-made files (HTML, CSS, JavaScript, images) to every visitor. A dynamic site runs a program on the server that builds each page, often from a database. Femi’s quiz is fine, because JavaScript runs in the visitor’s browser, not on the server. So quizzes, toggles and slideshows all work on static hosting. A static site can’t keep what visitors send by itself. Saving scores for everyone, user accounts or form messages need a server program or an outside service.", points:["Says a static host sends the same stored files to everyone", "Contrasts it with a dynamic site that runs a program per request", "Says JavaScript runs in the visitor’s browser, so the quiz works", "Says a static site can’t store what visitors send on its own"]},
    {id:"t2u5-l1-x3", type:"match", after:3, q:"Match each word with its meaning.", pairs:[
      ["Hosting","Renting space on an always-on server that answers visitors","Hosting is the service; the server is the computer it runs on."],
      ["Deploy","Copying your files to the host and making that version live","Each deploy replaces what visitors see."],
      ["Static site","The server sends the same ready-made files to everyone","Nothing is built per request, which keeps it fast and simple."],
      ["Dynamic site","A server program builds pages for each request","Shops, logins and social networks work this way."],
      ["Domain name","A name such as example.org that DNS links to a host","A name only: it doesn’t store any files itself."]
    ]},
    {id:"t2u5-l1-x4", type:"order", after:3, q:"Put the steps of updating a static site in order, from editing to the visitor seeing it.", items:[
      {t:"Change the files on your device or in an online editor", why:"Every update starts with a change to the files."},
      {t:"Upload the changed files to the host (or the repository it watches)", why:"The host can only publish what it has received."},
      {t:"The host publishes the new version", why:"Publishing swaps the new files in; with GitHub Pages this happens automatically after a save."},
      {t:"A visitor’s browser loads the page and gets the new version once its cached copy expires", why:"Browsers may reuse saved copies for a while, so the change can take a little longer to appear for people who visited recently."}
    ]}
   ],
   apply:{intro:"Plan the site you will publish in Lessons 3 and 4. This works with a notes app or paper, on a phone or a computer.", tasks:[
     {t:"Plan your site (works on a phone, about 15 minutes)", how:[
       "Pick a real, small project. It could be a portfolio, a page for a club or class, a recipe collection, a family history page, or the garden page from this unit.",
       "List the pages it needs, for example: home and about. Two or three pages are enough for a first site.",
       "List the features you want. For each one, decide: does it only show things or respond to taps (static), or must it **keep** what visitors send (needs a server or a service)? Use Your turns 2 and 3 as a guide.",
       "Check it’s a use that a free static host allows: personal, educational, a club or a project, not a shop. Lesson 2 has the rules."
     ], write:"Your site’s purpose, its pages, and any feature that needs more than a static host."}
   ], proof:"A short written plan for a small static site, with any feature that needs a service marked. Three working pages in the Web Lab: a button, a counter and a guestbook."},
   read:[
     {book:"mdn", where:"Getting started → Your first website → “Publishing your website”", note:"The sections “What are the options?” and “Getting hosting and a domain name” match this lesson and the next."},
     {book:"mdn", where:"Background reading: Extensions → Server-side websites → First steps → “Client-server overview” (sections “Static sites” and “Dynamic sites”)"}
   ]
  },
  /* ===================== LESSON 2 · Choosing a host ===================== */
  {id:"t2u5-l6", title:"Choosing a host and counting the cost", minutes:65,
   hook:{q:"A domain name costs $2 for the first year and $15 for each year after that. What do the first three years cost in total?", options:["$6","$17","$32","$45"], answer:2,
     reveal:"$32: $2 for the first year, then two renewals at $15 (2 + 15 + 15). Low first-year prices are common, and the **renewal** price is the one you pay for years. This lesson compares three free hosts, reads their rules, and has you write a small JavaScript function that works out costs like this for you."},
   goals:[
     "Compare the free plans of GitHub Pages, Netlify and Cloudflare Pages by their limits",
     "Explain what GitHub Pages may and may not be used for",
     "Work out the real cost of a site over several years, with a JavaScript function you write",
     "Set up a GitHub account safely, with two-factor authentication and recovery codes"
   ],
   learn:[
    {h:"Three free static hosts", body:[
      {lead:"Many companies host static sites for free. They differ in their limits and in their rules."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. The three **Your turn** tasks and the account task **work on a phone**.",
      "Here are three common free hosts, with their limits as their own pages showed them in December 2026. Some words first:",
      {list:[
        "**Traffic** (also called **bandwidth**) is how much data the host sends to visitors. Every page view downloads the page’s files, so more visitors means more traffic.",
        "A **soft limit** is a guide. If a site goes over it, the host may email you with suggestions, slow the site down, or, in bad cases, stop serving it. A **hard limit** stops things at once.",
        "A **deploy** (Lesson 1) is one new version of the site going live."
      ]},
      {table:[
        ["Host","How you publish","Free plan: main limits"],
        ["GitHub Pages","From a GitHub repository, through the website or Git","Public repositories only. Site up to 1 GB. Soft limits: 100 GB of traffic a month and 10 builds an hour. A deploy stops after 10 minutes."],
        ["Netlify","From a Git repository or by uploading files","300 **credits** a month, used up as your sites are deployed and visited. When they run out, your projects pause until the next month’s credits arrive."],
        ["Cloudflare Pages","From a Git repository or by uploading files","500 builds a month and up to 20,000 files per site. Cloudflare now suggests its **Workers** product for new projects; Workers can also serve static files."]
      ]},
      "All three give you a free address on their own domain, such as `your-username.github.io`, and you can add a domain name of your own later (Lesson 6). MDN recommends GitHub Pages for people who are just starting, because it is easy to use. This unit uses it.",
      {warn:"Free plans change. Before you rely on one, open the provider’s own pricing or limits page and check the current numbers. Never trust a comparison, including this one, over the provider’s page."}
    ]},
    {h:"Read the rules too", body:[
      "Every host has rules about what its free plan may be used for. GitHub’s rules for Pages say it is “not intended for or allowed to be used as a free web-hosting service to run your online business”. It also shouldn’t be used for a site that mainly sells things or sells software as a service.",
      "GitHub also says Pages sites “shouldn’t be used for sensitive transactions like sending passwords or credit card numbers”.",
      {table:[
        ["Use","On GitHub Pages?"],
        ["A personal site or portfolio","Yes: an intended use"],
        ["A club, a class or a community project","Yes"],
        ["Documentation for a software project","Yes: one of the most common uses"],
        ["An online shop that takes orders","No: a shop needs a paid host or a shop platform"],
        ["A form that asks for passwords or card numbers","No"]
      ]},
      "On the free plan, the repository that holds the site must be **public**: anyone can read every file in it. Lesson 3 says more about what that means."
    ]},
    {h:"What it really costs", body:[
      "A static site can cost nothing at all: free hosting plus the free address the host gives you. Money comes in at three points.",
      {list:[
        "**A domain name of your own.** MDN says a domain name “usually costs $5-15 per year”. The price depends on the ending (`.com`, `.org`, a country code and so on), and many sellers charge less for the first year than for each **renewal**, the payment that keeps the name for another year.",
        "**Paid hosting.** MDN says some services cost “a small amount per month (say $5-10)”. You need it for dynamic sites, for business uses that free plans don’t allow, or for more traffic than a free plan allows.",
        "**Extras.** Email at your own domain, form services and visitor statistics often have free plans with paid upgrades."
      ]},
      {ex:"Rodrigo pays his own way while he studies. He wants a site for his drawings at its own domain.\n\nHosting on GitHub Pages: $0.\nDomain: an offer of $3 for the first year, then $16 a year.\n\nOver three years: 3 + 16 + 16 = $35.\nNot 3 × 3 = $9, which wrongly uses the first-year price every year.", label:"Worked example", mono:true},
      {h:"Your turn 1 · works on a phone · about 3 minutes"},
      "In **Your first page**, delete your lines from Lesson 1, but keep the heading and paragraph. Under them, type a script that works out Rodrigo’s cost both ways:",
      {code:'<script>\nconsole.log(3 + 16 + 16);\nconsole.log(3 * 3);\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      "Press **Check** and scroll down to **Console output**. You should see `35`, then `9`. The first number is the real cost. The second is what you would expect if you only read the first-year price.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Adding the years by hand gets slow. Write a function that does it. Replace the two `console.log` lines (keep `<script>` and `<\/script>`) with these lines:",
      {code:'function totalCost(first, renewal, years) {\n  return first + renewal * (years - 1);\n}\nconsole.log(totalCost(3, 16, 3));\nconsole.log(totalCost(12, 12, 3));\nconsole.log(totalCost(5, 18, 5));', lang:"js", label:"Type this between the script tags", weblab:"wl-first-page"},
      {list:[
        "`first` is the first-year price, `renewal` is the price of each later year, and `years` is how many years you keep the name.",
        "`years - 1` is the number of renewals: in three years you pay the first year once and renew twice.",
        "JavaScript does the multiplication before the addition, as in math. The parentheses `( )` make it subtract first."
      ]},
      "Press **Check**. Expected **Console output**: `35`, `36` and `77`. So an offer of $12 every year costs only $1 more over three years than Rodrigo’s $3 offer. Over five years, a $5 offer that renews at $18 costs $77."
    ]},
    {h:"Comparing offers with a loop", body:[
      "When you compare sellers, you have a list of similar things, each with the same parts. Unit 4 kept lists like this as an array of objects, and walked through them with a `for...of` loop.",
      {h:"Your turn 3 · works on a phone · about 7 minutes"},
      "Keep your function from Your turn 2, and delete only its three `console.log` lines. Under the function, type the offers and a loop:",
      {code:'const offers = [\n  { seller: "Registrar A", first: 2, renewal: 18 },\n  { seller: "Registrar B", first: 10, renewal: 10 },\n  { seller: "Registrar C", first: 4, renewal: 14 }\n];\nfor (const offer of offers) {\n  const total = totalCost(offer.first, offer.renewal, 3);\n  console.log(`${offer.seller}: ${total} dollars for 3 years`);\n}', lang:"js", label:"Type this under the function", weblab:"wl-first-page"},
      {ex:"Registrar A: 38 dollars for 3 years\nRegistrar B: 30 dollars for 3 years\nRegistrar C: 32 dollars for 3 years", label:"Expected Console output", mono:true},
      "Registrar A looks cheapest at first, with $2. Over three years it is the most expensive. Now change both `3`s in the loop to `1` (in `totalCost(…, 3)` and in the message) and press **Check** again. You should see 2, 10 and 4 dollars: the first-year prices, which make A look like the best deal.",
      {tip:"A **registrar** is a company that sells domain names. Lesson 6 explains registrars and renewals in detail."}
    ]},
    {h:"Choosing a host", body:[
      "Ask these questions in order:",
      {ol:[
        "**Is it static?** If every page can be a ready-made file, a free static host will do.",
        "**What must visitors be able to send?** A contact form can use a form service (Lesson 11). Logins, payments, bookings or comments need a dynamic platform or a specialist service.",
        "**Is it a business?** Check the host’s rules. A shop belongs on a paid host or a shop platform, not on GitHub Pages.",
        "**Who will look after it?** A host with a simple website suits a site that a club will pass from one volunteer to the next.",
        "**What happens if you move?** Static files are plain files: you can take them to another host at any time. With your own domain name, the address moves with you."
      ]},
      {table:[
        ["Project","Good fit","Why"],
        ["Kenji’s portfolio of design work","GitHub Pages","Static, personal, free"],
        ["Fatima’s bakery taking online orders","A paid host or a shop platform","Orders and payments need a server, and shops are outside GitHub Pages’ rules"],
        ["A garden club with a contact form","Any free static host plus a form service","Static pages; the form service keeps the messages"]
      ]}
    ]},
    {h:"Getting your GitHub account ready", body:[
      "To publish with GitHub Pages you need a free GitHub account. Three choices matter.",
      {list:[
        "**Your username becomes part of your address.** A user called `amara-k` gets sites at `amara-k.github.io`. Keep it short. GitHub allows letters, numbers and single hyphens.",
        "**Two-factor authentication.** GitHub asks for a second proof that it is you, as well as your password: a code from an authenticator app, a passkey, or (in some countries) a text message. You may also see the names “two-step verification” and {{mfa|multi-factor authentication}}: they mean the same thing. Whoever gets into your account can change your site, so turn it on.",
        "**Recovery codes.** When you turn on two-factor authentication, GitHub gives you a list of one-time **recovery codes**. If you lose your phone, they are the way back into your account. Keep them somewhere that is **not only that phone**: in a password manager you can open on another device, or printed and kept at home."
      ]},
      {warn:"If you study on a phone, your phone is probably also your second factor. Losing it without your recovery codes can lock you out of the account that holds your site. Save the codes before you close that page."},
      "One more setting protects your privacy. Every change you save on GitHub records an email address with it, and in a public repository anyone can read it. In your account’s **Settings → Emails**, tick **Keep my email addresses private**. GitHub then records a private no-reply address instead of your real one."
    ]}
   ],
   try:[
    {id:"t2u5-l6-x1", type:"match", after:0, q:"Match each host with a fact about its free plan, as its own page showed it in December 2026.", pairs:[
      ["GitHub Pages","Public repositories only, and a soft limit of 100 GB of traffic a month","On GitHub Free, Pages works only in public repositories. Its traffic limit is soft."],
      ["Netlify","300 credits a month; when they run out, projects pause","Netlify’s free plan counts credits and pauses projects until the next month’s credits arrive."],
      ["Cloudflare Pages","500 builds a month and up to 20,000 files per site","Cloudflare also suggests its Workers product for new projects."]
    ]},
    {id:"t2u5-l1-x6", type:"mcq", after:1, q:"Oluwaseun wants to sell hand-made jewelry with a basket and card payments. Which hosting choice fits?", options:[
      {t:"A paid host or a shop platform that handles orders and payments", ok:true, why:"Orders and payments need server-side software, and a commercial shop is outside the free static hosts’ intended use."},
      {t:"GitHub Pages, because it’s free and supports custom domains", why:"GitHub’s rules say Pages isn’t for e-commerce or online businesses, and it can’t process payments."},
      {t:"Any static host, adding JavaScript to take card numbers", why:"Never collect card numbers in your own page script. Payments need a secure payment service, and GitHub says Pages sites shouldn’t be used for sensitive transactions such as sending card numbers."},
      {t:"A domain name only; the registrar will host the shop", why:"A domain is a name. It needs hosting and shop software behind it."}
    ]},
    {id:"t2u5-l1-x5", type:"number", after:2, q:"Tomás finds a domain for $2 in the first year. The renewal price is $14 a year. What will he pay in total over **four** years?", answer:44, tol:0, unit:"$", why:"First year $2, then three renewals at $14: 2 + 14 + 14 + 14 = **$44**.", wrongs:[
      {v:8, tol:0, why:"That’s 4 × $2, as if the first-year price lasted. Renewals cost $14 each."},
      {v:56, tol:0, why:"That’s 4 × $14. The first year is only $2."},
      {v:16, tol:0, why:"That’s one year at $2 plus one at $14. The question asks for four years."}
    ]},
    {id:"t2u5-l6-x2", type:"mcq", after:2, q:"Hana uses the function from Your turn 2:\n\n`function totalCost(first, renewal, years) {`\n`  return first + renewal * (years - 1);`\n`}`\n`console.log(totalCost(4, 15, 1));`\n\nWhat does Console output show?", options:[
      {t:"`4`", ok:true, why:"Right. With one year, `years - 1` is 0, so `renewal * 0` is 0. Only the first-year price is left: 4 + 0 = 4."},
      {t:"`19`", why:"That adds one renewal. For one year there are no renewals: `years - 1` is 0."},
      {t:"`15`", why:"That is the renewal price. In the first year you pay the first-year price, 4."},
      {t:"`60`", why:"That multiplies 4 by 15. The function multiplies the renewal by `years - 1`, which is 0 here, then adds the first-year price."}
    ]},
    {id:"t2u5-l6-x3", type:"mcq", after:5, q:"Lucía studies only on her phone. She turns on two-factor authentication on GitHub with an authenticator app on that phone. Where should she keep her recovery codes?", options:[
      {t:"Somewhere she can reach without this phone, such as a password manager on another device or a printout at home", ok:true, why:"Right. Recovery codes are for the day the phone is lost or broken. Kept only on that phone, they would be lost with it."},
      {t:"In a screenshot on the same phone", why:"If the phone is lost, the screenshot is lost too, and so is her way back into the account."},
      {t:"In a file in her public repository, so she can always find them", why:"A public repository can be read by anyone. Anyone with the codes could get into her account."},
      {t:"Nowhere: GitHub can always send them again", why:"Recovery codes are shown when you set up two-factor authentication. Save them then, before you close the page."}
    ]}
   ],
   apply:{intro:"Check the hosts’ current limits for yourself, and get the account you’ll use in Lesson 3.", tasks:[
     {t:"Check the free plans yourself (works on a phone, about 15 minutes)", how:[
       "Open GitHub Docs (docs.github.com) and search for “GitHub Pages limits”. Note the site size and traffic limits.",
       "Open netlify.com/pricing and find what the Free plan includes and what happens when its credits run out.",
       "Open Cloudflare’s developer docs (developers.cloudflare.com) and search for “Pages limits”. Note the deploy and file limits.",
       "Compare what you found with the table in this lesson. If anything has changed, trust the provider’s page."
     ], write:"One limit from each provider, and the date you checked."},
     {t:"Create a GitHub account with two-factor authentication (about 20 minutes; skip the first steps if you have an account)", how:{
       win:["**Windows 10 or 11:** in any browser, go to github.com and choose **Sign up**.","Enter your email, a strong password that you use nowhere else (let your password manager create it) and a short username of letters, numbers and single hyphens. It becomes part of your web address.","Follow the email verification step.","Turn on two-factor authentication: your profile picture (top right) → **Settings** → **Password and authentication** → **Enable two-factor authentication**. Follow the steps.","When GitHub shows your **recovery codes**, download them and keep them in your password manager or print them. Don’t keep them only on your phone.","In **Settings → Emails**, tick **Keep my email addresses private**."],
       mac:["In any browser, go to github.com and choose **Sign up**.","Enter your email, a strong password that you use nowhere else (let your password manager create it) and a short username of letters, numbers and single hyphens. It becomes part of your web address.","Follow the email verification step.","Turn on two-factor authentication: your profile picture (top right) → **Settings** → **Password and authentication** → **Enable two-factor authentication**. Follow the steps.","When GitHub shows your **recovery codes**, download them and keep them in your password manager or print them. Don’t keep them only on your phone.","In **Settings → Emails**, tick **Keep my email addresses private**."],
       chromeos:["In Chrome, go to github.com and choose **Sign up**.","Enter your email, a strong password that you use nowhere else (Google Password Manager can suggest one) and a short username of letters, numbers and single hyphens. It becomes part of your web address.","Follow the email verification step.","Turn on two-factor authentication: your profile picture (top right) → **Settings** → **Password and authentication** → **Enable two-factor authentication**. Follow the steps.","When GitHub shows your **recovery codes**, download them and keep them in your password manager or print them. Don’t keep them only on your phone.","In **Settings → Emails**, tick **Keep my email addresses private**."],
       phone:["**iPhone or Android:** in Safari or Chrome, go to github.com and tap **Sign up**. Use the website, not the GitHub app: the Pages settings are on the website.","Enter your email, a strong password (your phone’s password manager can suggest one) and a short username of letters, numbers and single hyphens. It becomes part of your web address.","Follow the email verification step.","Turn on two-factor authentication: tap your profile picture → **Settings** → **Password and authentication** → **Enable two-factor authentication**. If a menu item seems to be missing on the small screen, switch to the desktop version of the page: in Safari, tap **aA** (or the page menu) in the address bar → **Request Desktop Website**; in Chrome, tap **⋮** → **Desktop site**.","When GitHub shows your **recovery codes**, save them somewhere that is **not only this phone**: your password manager (if you can open it on another device) or a printout at home. This phone is probably also your second factor.","In **Settings → Emails**, tick **Keep my email addresses private**."]
     }}
   ], proof:"Notes on three hosts’ current free limits, with the date. A GitHub account with two-factor authentication on, recovery codes saved away from your phone, and your email address kept private. Your cost function and offer loop in the Web Lab."},
   read:[
     {book:"mdn", where:"Getting started → Your first website → “Publishing your website”, section “Getting hosting and a domain name”"},
     {book:"ghdocs", where:"GitHub Pages → “What is GitHub Pages?” and “GitHub Pages limits”"}
   ]
  },
  /* ===================== LESSON 3 · Your first published page ===================== */
  {id:"t2u5-l2", title:"Your first published page", minutes:75,
   hook:{q:"You publish a site with GitHub Pages, then fix a typo on GitHub and save. When does the live site show the fix?", options:["At the same moment you save","Usually within a few minutes; GitHub says it can take up to 10","The next day, after GitHub checks it","Only after you email GitHub"], answer:1,
     reveal:"Usually within a few minutes. Each save starts a new deploy, and GitHub’s documentation says publishing can take up to 10 minutes. In this lesson you publish a real page and watch a deploy happen."},
   goals:[
     "Explain what a repository, a commit and a branch are, enough to publish a site",
     "Create a repository and an `index.html` file through the GitHub website, on a computer or a phone",
     "Turn on GitHub Pages and find your site’s address",
     "Change the page, watch the deploy, and know how to take a site down again"
   ],
   learn:[
    {h:"Repositories, commits and branches", body:[
      {lead:"GitHub is a website for storing projects with their full history. You need three words from it today."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice, including a few minutes of waiting for GitHub. All three **Your turn** tasks **work on a phone**, in the phone’s browser. You need the GitHub account from Lesson 2.",
      {list:[
        "A [[repository]] (repo) is a project folder on GitHub. It holds your site’s files and remembers every earlier version of them.",
        "A [[commit]] is a saved version of the project, with a short message saying what changed (“Add opening hours”). Every time you upload or edit a file on the GitHub website, you make a commit.",
        "A [[branch]] is a line of commits, one after another. A new repository has one branch, called `main`. GitHub Pages publishes from a branch you choose."
      ]},
      "A new repository can also have a **README**: a file called `README.md` that describes the project. GitHub shows it on the repository’s main page.",
      "Developers often send commits from their computer with a tool called Git. That comes in a later unit. Everything in this lesson works through the GitHub website.",
      {warn:"On GitHub’s free plan, a repository must be **public** to publish with Pages. Anyone can read every file in it, and every earlier version of every file. Don’t upload anything you wouldn’t pin to a public noticeboard: no passwords, no member lists, no private notes."}
    ]},
    {h:"Write the page in the Lab first", body:[
      "Your first published page is the garden page you know, as a complete HTML file. Unit 2 showed the parts of a full page: the doctype, `<html lang=\"en\">`, a `<head>` with information about the page, and a `<body>` with the content.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open **Your first page** and tap **Start again**. Under the note, type the whole page below. On a phone, the Lab’s keys give you `<`, `>`, `/`, `=` and `\"`. You don’t need spaces at the start of lines: HTML ignores them.",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Green Corner Garden</title>\n</head>\n<body>\n<h1>Green Corner Garden</h1>\n<p>We grow vegetables together every weekend.</p>\n<p>Join us on Saturdays at 9:00.</p>\n</body>\n</html>', lang:"html", label:"index.html: type this", weblab:"wl-first-page"},
      "Press **Check**. You should see **✓ It works!**, and the Preview shows the heading and the two paragraphs.",
      {list:[
        "`<meta charset=\"utf-8\">` lets the page show every language’s letters correctly.",
        "`<meta name=\"viewport\" …>` makes the page fit a phone’s screen instead of showing a tiny desktop page.",
        "`<title>` is the name in the browser tab. Lesson 8 shows why it matters for search results."
      ]},
      "Keep this page open. In Your turn 2 you copy it into GitHub. To copy it on a phone, tap in the editor, then touch and hold, and choose **Select all** and **Copy**."
    ]},
    {h:"Create a repository", body:[
      "On github.com, signed in:",
      {ol:[
        "Select **+** at the top right, then **New repository**.",
        "Type a name. It becomes part of the site’s address, so keep it short and in lower case: `garden-club`.",
        "Choose **Public**.",
        "Turn on **Add README**, so the repository isn’t empty.",
        "Select **Create repository**."
      ]},
      "You now see the repository’s main page, with a list of files: so far only `README.md`."
    ]},
    {h:"Create index.html on GitHub", body:[
      "A web server finds the home page by its exact name. GitHub Pages looks for a file named `index.html`, all in lower case, at the **top level** of what it publishes (not inside a folder).",
      {ol:[
        "On the repository’s main page, open the **Add file** menu and select **Create new file**. (On a narrow phone screen, **Add file** may be a **+** button.)",
        "In the name box at the top, type `index.html`.",
        "In the big box under it, paste the page you typed in the Lab, or type it again.",
        "Select **Commit changes…**. A small window opens.",
        "Write a short message, such as `Add home page`. Leave the choice to commit directly to the `main` branch. Select **Commit changes**."
      ]},
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Create the repository `garden-club` and its `index.html`, following the two lists above. Then check two things on the repository’s main page:",
      {ol:[
        "The file list shows `index.html` beside `README.md`, not inside a folder.",
        "Open `index.html`. The first line is `<!doctype html>` and the last is `</html>`. If GitHub’s editor added extra characters while you typed (some editors add a closing tag for you), open the file again with the pencil button (**Edit**), remove them, and commit."
      ]},
      {tip:"Commit messages are your site’s diary. “Fix the opening hours” tells you more in a year’s time than “update”. Lesson 10 uses them to undo a mistake."}
    ]},
    {h:"Turn on GitHub Pages", body:[
      {ol:[
        "In the repository, select **Settings**. On a narrow screen it may be under a **⋯** menu, or you may need the desktop version of the page (Lesson 2, phone steps).",
        "In the sidebar, in the section “Code, planning, and automation”, select **Pages**. On a phone, the sidebar may be a menu at the top of the settings page.",
        "Under **Build and deployment**, set **Source** to **Deploy from a branch**.",
        "Under **Branch**, change **None** to `main`. Leave the folder as `/ (root)`. Select **Save**."
      ]},
      "That branch and folder are your site’s [[publishing-source|publishing source]]: the place GitHub publishes from. The only other folder choice is `/docs`, used when a project keeps its website in a `docs` folder next to other code.",
      "GitHub now deploys the site. Its documentation says publishing can take **up to 10 minutes**. Go back to **Settings → Pages** after a minute or two: when the site is live, the page shows its address and a **Visit site** button.",
      {fig:'<svg viewBox="0 0 340 400"><defs><marker id="u25a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="60" y="8" width="220" height="70" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Your file</text><text class="s" x="170" y="52" text-anchor="middle">index.html</text><text class="s" x="170" y="68" text-anchor="middle">typed or pasted on GitHub</text><path class="d-ink" d="M110 80L110 110" stroke-width="2" marker-end="url(#u25a2)"/><text class="s" x="122" y="100">Commit changes</text><rect class="d-sage" x="60" y="114" width="220" height="70" rx="8" stroke-width="2"/><text x="170" y="138" text-anchor="middle">Repository: garden-club</text><text class="s" x="170" y="158" text-anchor="middle">branch main · folder / (root)</text><text class="s" x="170" y="174" text-anchor="middle">each save is a commit</text><path class="d-ink" d="M110 186L110 232" stroke-width="2" marker-end="url(#u25a2)"/><text class="s" x="122" y="204">Settings → Pages →</text><text class="s" x="122" y="220">Deploy from a branch</text><rect class="d-gold" x="60" y="236" width="220" height="70" rx="8" stroke-width="2"/><text x="170" y="258" text-anchor="middle">Deploy (Actions tab)</text><text class="s" x="170" y="276" text-anchor="middle">green check mark: live</text><text class="s" x="170" y="292" text-anchor="middle">red cross: failed</text><path class="d-ink" d="M110 308L110 336" stroke-width="2" marker-end="url(#u25a2)"/><text class="s" x="122" y="326">usually a few minutes</text><rect class="d-rose" x="10" y="340" width="320" height="56" rx="8" stroke-width="2"/><text x="170" y="363" text-anchor="middle">https://your-username.github.io</text><text x="170" y="384" text-anchor="middle">/garden-club/</text></svg>', alt:"A top-to-bottom flow. Your file, index.html, typed or pasted on GitHub, goes by Commit changes into the repository garden-club, on branch main, folder root, where each save is a commit. Settings, Pages, Deploy from a branch leads to a deploy in the Actions tab. A green check mark means live. A red cross means failed. After usually a few minutes, the live site appears at https://your-username.github.io/garden-club/.", cap:"From a file to a live address. Every later commit to `main` runs the deploy again."},
      "The address depends on the repository’s name:",
      {table:[
        ["Repository name","Kind of site","Address"],
        ["`your-username.github.io` (in lower case)","User site: one per account","`https://your-username.github.io/`"],
        ["Any other name, such as `garden-club`","Project site: one per repository","`https://your-username.github.io/garden-club/`"]
      ]},
      "Here and in the rest of this unit, `your-username` stands for your own GitHub username."
    ]},
    {h:"Change it and watch the deploy", body:[
      "Every commit to the publishing branch starts a new deploy. To change a file on the website, open it and select the **pencil** button (**Edit**). Make the change, then **Commit changes…** with a message.",
      "To watch a deploy, open the repository’s **Actions** tab. Each deploy is listed as a **workflow run**, a job that GitHub runs for you, with a name such as “pages build and deployment”. Its symbol shows how it is going:",
      {table:[
        ["Symbol","Meaning"],
        ["A yellow or orange dot","Still running: wait"],
        ["A green check mark ✓","It worked: the new version is live"],
        ["A red cross ✗","It failed: Lesson 5 shows what to do"]
      ]},
      {h:"Your turn 3 · works on a phone · about 10 minutes (including waiting)"},
      {ol:[
        "On your live site, check that the page shows your two paragraphs.",
        "On GitHub, open `index.html`, select the pencil, and change the last paragraph to `<p>Join us on Saturdays at 10:00.</p>`. Commit with the message `Change start time`.",
        "Open the **Actions** tab. Watch the newest run: a dot, then, after a minute or two, a green check mark.",
        "Open your site again in a **private tab** (Chrome: **⋮ → New Incognito tab**; Safari: the tabs button → **Private**). You should see **10:00**."
      ]},
      "Why a private tab? Your browser may still have the old page in its [[cache]] (Lesson 1). A private tab starts without the cache, so it fetches the new files."
    ]},
    {h:"Taking a site down", body:[
      "Sometimes you publish something by mistake, or a project ends. You can take the site down again:",
      {list:[
        "**Unpublish it:** in the repository’s **Settings → Pages**, next to the message that says your site is live, open the **⋯** menu and select **Unpublish site**. The repository and its files stay; only the website stops.",
        "**Delete the repository:** **Settings**, then at the bottom of the General page, **Delete this repository**. This removes the files, their history and the site. GitHub asks you to type the repository’s name to confirm."
      ]},
      {warn:"Taking a site down doesn’t take back what people already saw or copied. If you published something private, such as a password or someone’s phone number, also change the password or tell the person. Lesson 11 has the steps."},
      {key:"A repository holds the files and their history. A commit saves a change. Settings → Pages publishes a branch. Each commit deploys again within minutes."}
    ]}
   ],
   try:[
    {id:"t2u5-l2-x7", type:"sort", after:0, q:"Sione is about to upload his club’s site to a public repository. Which files are fine to upload, and which should stay off it?", buckets:["Fine to publish","Keep out of the repository"], items:[
      {t:"index.html and about.html", b:0, why:"These are the site itself; they’re meant to be public."},
      {t:"style.css", b:0, why:"Style sheets are public by nature: every visitor’s browser downloads them."},
      {t:"Photos the members agreed can go online", b:0, why:"With permission, these belong on the site."},
      {t:"members.xlsx with names and phone numbers", b:1, why:"A public repository shows every file to anyone, even files the site never links to. Personal data stays off it."},
      {t:"A text file with the club’s email password", b:1, why:"Passwords never go in a repository. Once committed, it stays in the history even if you delete the file later."},
      {t:"Draft notes about a member’s complaint", b:1, why:"Private notes aren’t for a public repository; anyone can read them there."}
    ]},
    {id:"t2u5-l2-x3", type:"order", after:4, q:"Put the steps for publishing a new site through the GitHub website in order.", items:[
      {t:"Create a public repository with a README", why:"Pages needs a repository to publish from; on the free plan it must be public."},
      {t:"Add your site’s files with Add file (Create new file, or Upload files for the files inside your site folder)", why:"The files must be in the repository before there’s anything to publish."},
      {t:"Write a commit message and select Commit changes", why:"Nothing is saved to the repository until you commit."},
      {t:"With the files committed, open Settings → Pages → Deploy from a branch, choose main and / (root), Save", why:"This tells GitHub what to publish and starts a deploy of the files you just committed."},
      {t:"Wait for the deploy, then select Visit site", why:"Changes can take up to 10 minutes. The Actions tab shows progress."}
    ]},
    {id:"t2u5-l2-x1", type:"mcq", after:4, q:"Amara’s GitHub username is shown here as `your-username` (it stands for her real one), and her repository is called `garden-club`. She publishes it with GitHub Pages from `main`, `/ (root)`. What is the site’s address?", options:[
      {t:"`https://your-username.github.io/garden-club/`", ok:true, why:"A project site is at username.github.io followed by the repository name."},
      {t:"`https://garden-club.github.io/`", why:"The first part of the address is the account name, not the repository name."},
      {t:"`https://github.com/your-username/garden-club`", why:"That’s the repository page, where the files are listed. The published site is on github.io."},
      {t:"`https://your-username.github.io/`", why:"That address belongs to a user site, from a repository named `your-username.github.io`."}
    ]},
    {id:"t2u5-l2-x9", type:"mcq", after:5, q:"Sione edits `index.html` on GitHub and commits. He opens the **Actions** tab at once. The newest run has a yellow dot. What does that mean, and what should he do?", options:[
      {t:"The deploy is still running: wait, then check for a green check mark", ok:true, why:"Right. A yellow or orange dot means the run hasn’t finished. Most finish within a few minutes."},
      {t:"The deploy failed: he should undo his change", why:"A failed run shows a red cross. A dot means it is still running."},
      {t:"The site has been unpublished", why:"Unpublishing happens only in Settings → Pages. A run in Actions is a deploy."},
      {t:"His commit wasn’t saved, so he must edit the file again", why:"The run exists because his commit was saved. Each commit to `main` starts a deploy."}
    ]}
   ],
   apply:{intro:"If you did the three Your turn tasks, your first site is already live. This task makes it yours.", tasks:[
     {t:"Make the first page your own (works on a phone, about 15 minutes)", how:[
       "On GitHub, open `index.html` and select the pencil.",
       "Change the heading and paragraphs to your own project from the Lesson 1 plan. Change the `<title>` too.",
       "Commit with a clear message, such as `Use my own project text`.",
       "Watch the run in **Actions** turn green, then open your site in a private tab on your phone. If you can, open it on a computer too."
     ], write:"Your site’s address, and how long the deploy took."}
   ], proof:"A live page at `https://your-username.github.io/garden-club/` (or your own repository name) with your own heading, title and text, and a commit history that shows at least three commits."},
   read:[
     {book:"ghdocs", where:"GitHub Pages → “Creating a GitHub Pages site” and “Configuring a publishing source for your GitHub Pages site”"},
     {book:"ghdocs", where:"GitHub Pages → “Unpublishing a GitHub Pages site”"},
     {book:"mdn", where:"Getting started → Your first website → “Publishing your website”, section “Using an online publishing tool”"}
   ]
  },
  /* ===================== LESSON 4 · Styles, photos and a second page ===================== */
  {id:"t2u5-l7", title:"Styles, photos and a second page", minutes:75,
   hook:{q:"Your project site is at `your-username.github.io/garden-club/`. Its home page has `<img src=\"images/beds.jpg\" …>`. Which address does the browser ask for?", options:["`your-username.github.io/images/beds.jpg`","`your-username.github.io/garden-club/images/beds.jpg`","`github.com/your-username/garden-club/images/beds.jpg`","It searches the whole site until it finds beds.jpg"], answer:1,
     reveal:"`your-username.github.io/garden-club/images/beds.jpg`. A relative path starts from the folder of the page it is written in, and the home page is in `/garden-club/`. In this lesson you add a stylesheet, a photo and a second page to your live site, and every path has to lead to the right file."},
   goals:[
     "Name and arrange a site’s files so a web server finds them",
     "Add a stylesheet and a second page to a live site by writing them on GitHub",
     "Put a photo into an `images` folder from a computer or a phone, and link it with a matching path",
     "Explain why a path that starts with `/` breaks on a project site, and see the newest version after a deploy"
   ],
   learn:[
    {h:"Name and arrange your files", body:[
      {lead:"A web server finds files by their exact names. A few habits save hours of puzzling."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice, including some waiting for deploys. Your turns 1 and 3 **work on a phone**. Your turn 2 works on a phone or a computer, with different steps for each.",
      {list:[
        "Use lower-case names with hyphens instead of spaces: `about.html`, `images/raised-beds.jpg`.",
        "Make every path match the file name exactly, including capitals and the ending. On a web server, `photo.JPG` and `photo.jpg` are different files, even if your own computer treats them as the same. This is called being **case-sensitive**.",
        "Keep images in a folder such as `images/`, and link to them with [[relative-path|relative paths]], which start from the folder of the current page (Unit 1)."
      ]},
      {ex:"garden-club/          ← the repository\n  README.md\n  index.html           ← home page, top level\n  about.html\n  style.css\n  images/\n    raised-beds.jpg", label:"The site you build in this lesson", mono:true},
      "In the Web Lab, CSS often goes inside a `<style>` element in the same page. On a real site, you usually put it in its own file, `style.css`. Then every page can link the same file, and one change restyles the whole site."
    ]},
    {h:"Add a stylesheet", body:[
      "A stylesheet file holds only CSS: no `<style>` tags. A page uses it through a `<link>` element in its `<head>`.",
      {code:'body {\n  font-family: sans-serif;\n  max-width: 40rem;\n  margin: 0 auto;\n  padding: 1rem;\n  background: #f4f9f1;\n}', lang:"css", label:"style.css", weblab:"wl-first-page"},
      {list:[
        "`max-width: 40rem` keeps lines a comfortable length on a wide screen; `margin: 0 auto` puts the page in the middle (Unit 3).",
        "`background: #f4f9f1` is a very pale green."
      ]},
      {code:'<link rel="stylesheet" href="style.css">', lang:"html", label:"Add this line inside <head>, under <title>"},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      {ol:[
        "In your `garden-club` repository, select **Add file → Create new file**. Name it `style.css`.",
        "Type the seven lines of CSS above. (Try them in the Lab first if you like: put them between `<style>` and `</style>` in **Your first page**.)",
        "Commit with the message `Add stylesheet`.",
        "Open `index.html`, select the pencil, and add the `<link>` line inside `<head>`, under the `<title>` line. Commit with the message `Link stylesheet`.",
        "When the run in **Actions** is green, open your site in a private tab. The background is pale green, and on a computer the text is in a column in the middle."
      ]},
      "If nothing changed, compare the `href` with the file name letter by letter, and check that the `<link>` line is between `<head>` and `</head>`."
    ]},
    {h:"Add a photo", body:[
      "Photos go in an `images` folder. How you get one there depends on your device.",
      {h:"On a computer"},
      "Rename the photo on your computer first: lower case, hyphens, no spaces, for example `raised-beds.jpg`. Make a folder called `images` and put the photo in it. On GitHub, select **Add file → Upload files**, and drag the `images` folder onto the page. The folder keeps its name. Commit.",
      {h:"On a phone"},
      "A phone browser can’t upload a folder, but GitHub makes a folder when you type a slash in a new file’s name:",
      {ol:[
        "Select **Add file → Create new file**. In the name box, type `images/notes.txt`. When you type the slash, `images` becomes a folder.",
        "Type a word or two in the file, such as `photos`, and commit.",
        "Open the new `images` folder. Select **Add file → Upload files → choose your files**, pick one photo, and commit. Uploads go into the folder you are looking at.",
        "Once the photo is there, open `notes.txt`, use the **⋯** menu to delete it, and commit. Every file in the repository is public on your site, so don’t leave helper files lying around."
      ]},
      {warn:"**iPhone:** a photo picked from the **Files** app may be a `.heic` file, which most browsers can’t show. Pick it from **Photos** instead (Safari then usually sends a JPEG), and check the name ends in `.jpg` or `.jpeg`. **Any phone:** a camera photo is often 3 to 5 MB, which is slow on a web page. It will work for now; Lesson 7 shows how to make it much smaller."},
      "After the upload, look at the file’s exact name on GitHub. A phone may give it a name like `IMG_2041.JPG`, with capitals. Your path must match it exactly. You can rename the file on GitHub (open it, pencil, edit the name box at the top, commit) or write the name as it is.",
      {h:"Your turn 2 · works on a phone or a computer · about 12 minutes"},
      {ol:[
        "Put one photo into `images/`, using the steps for your device.",
        "Open `index.html`, select the pencil, and add an image under the first paragraph. Use your photo’s exact name and a short description of what it shows:"
      ]},
      {code:'<img src="images/raised-beds.jpg"\n  alt="Six raised beds with young lettuce">', lang:"html", label:"Type this, with your photo’s name and description"},
      {list:[
        "Commit with the message `Add photo`, wait for the green check mark, and open the site in a private tab. The photo appears under the paragraph.",
        "If you see the alt text instead of the photo, the path and the file name don’t match. Compare them letter by letter, including capitals and the ending."
      ]}
    ]},
    {h:"Add a second page", body:[
      "A second page is where links between your own pages start to matter. The pages are in the same folder, so each link is just the other file’s name.",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>About · Green Corner Garden</title>\n<link rel="stylesheet" href="style.css">\n</head>\n<body>\n<h1>About the garden</h1>\n<p>Twelve neighbors share six raised beds.</p>\n<p><a href="index.html">Back to the home page</a></p>\n</body>\n</html>', lang:"html", label:"about.html"},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      {ol:[
        "Select **Add file → Create new file**, name it `about.html`, and type the page above. Change the paragraph to something true about your project. Commit with the message `Add about page`.",
        "Open `index.html`, select the pencil, and add a link to the new page at the end of the body, just before `</body>`: `<p><a href=\"about.html\">About us</a></p>`. Commit.",
        "When the run is green, open your site in a private tab. Tap **About us**: the about page opens, with the same pale green background. Tap **Back to the home page**: you are back."
      ]},
      "Both links work because both pages are in the same folder. The stylesheet works on both because both pages link the same `style.css`."
    ]},
    {h:"Paths on a project site", body:[
      "A project site is one folder down from the top of the domain: everything is inside `/garden-club/`. That is why relative paths are the safe choice. Here is what the browser asks for, from the home page:",
      {table:[
        ["Written in index.html","The browser asks for"],
        ["`style.css`","`your-username.github.io/garden-club/style.css` ✓"],
        ["`images/raised-beds.jpg`","`your-username.github.io/garden-club/images/raised-beds.jpg` ✓"],
        ["`about.html`","`your-username.github.io/garden-club/about.html` ✓"],
        ["`/style.css`","`your-username.github.io/style.css` ✗ outside the project"]
      ]},
      {warn:"A path that starts with a slash, such as `href=\"/style.css\"`, starts from the top of the whole domain, so on a project site it points outside your project. Unit 1 called this a [[root-relative-path|root-relative path]]. Leave out the leading slash for your own files."},
      "Later you might move the same files to a user site, a repository named `your-username.github.io`. The relative paths still work there, because the files keep the same places relative to each other."
    ]},
    {h:"Seeing the newest version", body:[
      "Each commit starts a deploy, and each deploy takes a minute or two. If a change doesn’t appear, check in this order:",
      {ol:[
        "**Actions tab:** is the newest run finished, with a green check mark?",
        "**Private tab:** open the site in a private tab, which starts without the browser’s cache.",
        "**Full reload on a computer:** in Chrome, Edge or Firefox on Windows 10 or 11, or on ChromeOS, press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:R]]. On a Mac, press [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:R]] (in Safari: [[kbd:Option]] + [[kbd:Cmd]] + [[kbd:R]])."
      ]},
      {key:"Lower-case names without spaces, relative paths that match them exactly, and one `style.css` linked from every page: that is a site that works the first time."}
    ]}
   ],
   try:[
    {id:"t2u5-l7-x1", type:"match", after:4, q:"These paths are written in `index.html` of the project site `your-username.github.io/club/`. Match each one with the address the browser asks for.", pairs:[
      ["`style.css`","`your-username.github.io/club/style.css`","A relative path starts from the page’s folder, `/club/`."],
      ["`images/logo.png`","`your-username.github.io/club/images/logo.png`","From `/club/`, down into `images`."],
      ["`/style.css`","`your-username.github.io/style.css`","The leading slash starts from the top of the domain, outside the project."],
      ["`https://example.org/seeds`","`example.org/seeds`, on another website","A full address that starts with `https://` goes exactly where it says."]
    ]},
    {id:"t2u5-l2-x2", type:"spot", after:4, q:"Kenji’s project site is published at `your-username.github.io/bakery/`. Here are his file list and lines from his `index.html`. He wants to keep the lower-case names that his HTML uses. Tap every file name or line that he should change.", ask:"he should change", mono:true, parts:[
      "Files: ",{t:"index.html", flag:false, why:"Correct name and place: the home page."},", ",{t:"style.css", flag:false, why:"Fine, and it matches the link below."},", ",{t:"images/Bread.JPG", flag:true, why:"The page asks for `images/bread.jpg`. On the server, `Bread.JPG` is a different name, so the image won’t load. Rename one to match the other."},", ",{t:"Menu Page.html", flag:true, why:"A space in a file name becomes `%20` in the address and is easy to mistype. The link below asks for `menu.html`, which doesn’t exist. Rename it `menu.html`."},", ",{t:"logo.png", flag:false, why:"Fine: it’s at the top level of the project, so the page can load it as `logo.png`."},
      "\nIn index.html:\n",{t:"<link rel=\"stylesheet\" href=\"style.css\">", flag:false, why:"A relative path that matches the file: it loads `your-username.github.io/bakery/style.css`."},"\n",{t:"<img src=\"images/bread.jpg\" alt=\"Sourdough loaf\">", flag:false, why:"The path itself is fine; the problem is the file’s name (see Bread.JPG)."},"\n",{t:"<img src=\"/logo.png\" alt=\"Kenji’s Bakery\">", flag:true, why:"The leading slash means the top of the domain: `your-username.github.io/logo.png`, outside the project. Use `logo.png`."},"\n",{t:"<a href=\"menu.html\">Menu</a>", flag:false, why:"A good link: once the file is renamed `menu.html`, it works."}
    ]},
    {id:"t2u5-l7-x2", type:"mcq", after:2, q:"Mei uploads a photo from her iPhone’s Files app into `images/`. On GitHub it is called `garden.HEIC`. Her page says `<img src=\"images/garden.HEIC\" alt=\"Our garden in June\">`. Visitors on most browsers see only the alt text. What should she do?", options:[
      {t:"Upload the photo again from Photos, check it ends in .jpg or .jpeg, and change the src to match", ok:true, why:"Right. Most browsers can’t show HEIC files. A JPEG works everywhere, and the src must match its exact name."},
      {t:"Change the src to `images/garden.heic`, in lower case", why:"The capitals must match, but they aren’t the problem here: most browsers can’t show a HEIC file at all."},
      {t:"Wait a day for GitHub to convert the photo", why:"GitHub stores the file exactly as uploaded. It never converts photos."},
      {t:"Remove the alt text, so the broken image is hidden", why:"The alt text is what helps here. The fix is a format that browsers can show."}
    ]},
    {id:"t2u5-l7-x3", type:"order", after:2, q:"Hana has only her phone. Put the steps for putting her first photo into an `images` folder on GitHub in order.", items:[
      {t:"Add file → Create new file, named images/notes.txt", why:"Typing the slash makes the folder. A phone browser can’t upload a folder."},
      {t:"Type a word in the file and commit", why:"The folder exists only once a file in it has been committed."},
      {t:"Open the images folder, then Add file → Upload files → choose your files, and commit", why:"Uploads go into the folder you are looking at."},
      {t:"Delete notes.txt and commit", why:"With a photo in the folder, the helper file isn’t needed, and everything in the repository is public."},
      {t:"Last, with the photo in place and notes.txt gone, edit index.html so the img src matches the photo’s exact name", why:"The page can only show the photo if the path matches the file name, capitals and all."}
    ]}
   ],
   apply:{intro:"Use your own project from the Lesson 1 plan, in your `garden-club` repository or a new one.", tasks:[
     {t:"Two styled pages with a photo (works on a phone or a computer, about 30 minutes)", how:{
       win:["**Windows 10 or 11:** create `style.css` on GitHub (**Add file → Create new file**) with at least a font, a background color and a `max-width`. Link it from every page.","Rename one photo in File Explorer: lower case, hyphens, ending `.jpg`. Put it in a folder called `images`, and drag the folder onto **Add file → Upload files**. Commit.","Add the photo to your home page with a path that matches its name exactly, and good alt text.","Create a second page that links back to the home page, and link to it from the home page.","Open the live site in a private window and click every link. Then open it on your phone too."],
       mac:["Create `style.css` on GitHub (**Add file → Create new file**) with at least a font, a background color and a `max-width`. Link it from every page.","Rename one photo in Finder: lower case, hyphens, ending `.jpg`. Put it in a folder called `images`, and drag the folder onto **Add file → Upload files**. Commit.","Add the photo to your home page with a path that matches its name exactly, and good alt text.","Create a second page that links back to the home page, and link to it from the home page.","Open the live site in a private window and click every link. Then open it on your phone too."],
       chromeos:["Create `style.css` on GitHub (**Add file → Create new file**) with at least a font, a background color and a `max-width`. Link it from every page.","Rename one photo in the Files app: lower case, hyphens, ending `.jpg`. Put it in a folder called `images`, and drag the folder onto the **Add file → Upload files** page in Chrome. Commit.","Add the photo to your home page with a path that matches its name exactly, and good alt text.","Create a second page that links back to the home page, and link to it from the home page.","Open the live site in an incognito window and click every link. Then open it on your phone too."],
       phone:["Create `style.css` on GitHub (**Add file → Create new file**) with at least a font, a background color and a `max-width`. Link it from every page.","Make the `images` folder with the `images/notes.txt` trick, then upload one photo into it. **iPhone:** pick it from Photos. **Android:** pick it from your gallery or Files app (names vary by phone maker). Delete `notes.txt` afterwards.","Add the photo to your home page with a path that matches the uploaded file’s exact name, and good alt text.","Create a second page that links back to the home page, and link to it from the home page.","Open the live site in a private tab and tap every link."]
     }, write:"Your site’s address, and any path you had to fix."}
   ], proof:"A live site with two linked pages, one shared `style.css`, and a photo in `images/` that loads, all with relative paths."},
   read:[
     {book:"ghdocs", where:"Repositories → Working with files → “Adding a file to a repository”", note:"The web upload steps and limits."},
     {book:"mdn", where:"Getting started → Environment setup → “Dealing with files”", note:"File names, folders and paths."}
   ]
  },
  /* ===================== LESSON 5 · When a page isn't found ===================== */
  {id:"t2u5-l8", title:"When a page isn’t found: 404s and repairs", minutes:70,
   hook:{q:"Lucía uploads her finished site to GitHub Pages. The repository holds only her site’s files (no README), and her home page file is called `Index.html`, with a capital I. What do visitors see at her site’s address?", options:["Her home page, as normal","A “404 File not found” page","A list of her files to click on","A warning that the site isn’t secure"], answer:1,
     reveal:"A 404. GitHub Pages looks for a home page named exactly `index.html` (or, failing that, `index.md` or `README.md`). On a web server, file names are case-sensitive: `Index.html` is a different name. **404** is the number a server sends when it has no file at the address asked for. This lesson shows how to find and fix the few mistakes behind most 404s, and how to make a friendly 404 page of your own."},
   goals:[
     "Work out exactly which address a path leads to, with a small JavaScript tool",
     "Find the usual causes of a 404, missing styles and missing images, and fix them on GitHub",
     "Read a failed deploy and decide whether to fix your files or run it again",
     "Make a custom 404 page whose links and styles work at any wrong address"
   ],
   learn:[
    {h:"Where does the browser look?", body:[
      {lead:"Most broken pages come down to one question: which address did the browser ask for? You can make JavaScript answer it."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. Your turns 1 and 3 start in the Web Lab and **work on a phone**. Your turn 2 and the end of Your turn 3 use your GitHub repository, which also **works on a phone**.",
      "A [[404-page|404]] is the answer a server gives when it has no file at the address the browser asked for. Its full name is **404 Not Found**. So when an image, a stylesheet or a page is missing, the first job is to know exactly which address the browser asked for.",
      "JavaScript has a built-in tool for this: `new URL(path, pageAddress)`. You give it a path and the address of the page the path is written in. It works out the full address in the same way the browser does. Its `.href` is that address as text.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In **Your first page**, keep the heading and paragraph and delete everything under them. Type this script:",
      {code:'<script>\nconst page = "https://your-username.github.io/garden-club/about.html";\nconsole.log(new URL("style.css", page).href);\nconsole.log(new URL("images/beds.jpg", page).href);\nconsole.log(new URL("/style.css", page).href);\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      {ex:"https://your-username.github.io/garden-club/style.css\nhttps://your-username.github.io/garden-club/images/beds.jpg\nhttps://your-username.github.io/style.css", label:"Expected Console output", mono:true},
      {list:[
        "Lines 1 and 2 start from the page’s own folder, `/garden-club/`, as Lesson 4 said.",
        "Line 3 starts with a slash, so it goes to the top of the domain and leaves out `garden-club/`. On a project site, that file doesn’t exist: a 404."
      ]},
      "Now add a fourth line of your own: `console.log(new URL(\"../index.html\", page).href);`. (`../` means one folder up from the page’s folder.) Press **Check**. Expected: `https://your-username.github.io/index.html`. One folder up from `/garden-club/` is the top of the domain, outside the project again."
    ]},
    {h:"The usual causes of a 404", body:[
      "GitHub’s own article “Troubleshooting 404 errors for GitHub Pages sites” lists the usual causes. Most of them are names and places. Work down this table:",
      {table:[
        ["What you see","Likely cause","What to do"],
        ["404 at the site’s address, or your README’s text instead of your page","No `index.html` at the top level: it is named `Index.html` or `index.HTML`, or it is inside an extra folder","Rename it to exactly `index.html`, or move the files out of the extra folder"],
        ["404 on one page","The link and the file name differ: `About.html` and `about.html`, or a missing `.html`","Make the link match the file name exactly"],
        ["Page shows, but no styles or images","A path with wrong capitals, a wrong folder, or a leading `/` on a project site","Use relative paths that match the names exactly"],
        ["Old version still showing","The deploy isn’t finished, or the browser shows a cached copy","Check the Actions tab, then use a private tab"],
        ["Nothing published at all","**Branch** is set to **None** in Settings → Pages, or the repository is private on the free plan","Check **Settings → Pages**"]
      ]},
      "**Why the README appears.** If GitHub Pages finds no `index.html` at the top level, it tries `index.md`, then `README.md`. So a repository with a README shows the README’s text, and one without shows a 404. Both mean the same thing: your home page isn’t where Pages looks.",
      "**The extra folder.** On a computer it is easy to drag a whole folder, such as `my-site`, onto the upload page, instead of the files inside it. The home page is then at `my-site/index.html`, one level too deep. Upload the folder’s contents at the top level, then open the extra folder and delete its files."
    ]},
    {h:"Break it on purpose, then fix it", body:[
      "Breaking your own site on purpose, while you know what you changed, is the calmest way to learn what each mistake looks like.",
      {h:"Your turn 2 · works on a phone · about 15 minutes (including waiting)"},
      {ol:[
        "On GitHub, open `index.html` in your `garden-club` repository and select the pencil.",
        "In the name box at the top, change `index.html` to `Index.html`, with a capital I. Commit with the message `Break the home page on purpose`.",
        "Wait for the green check mark in **Actions**. Open your site in a private tab. Instead of your page, you see your README’s text: the repository has a README, and there is no `index.html`.",
        "Open `Index.html` on GitHub, select the pencil, and change the name back to `index.html`. Commit with the message `Fix the home page name`.",
        "When the run is green, open the site in a new private tab. Your page is back."
      ]},
      "Your commit history now tells the whole story in two lines. That is what good commit messages are for."
    ]},
    {h:"When a deploy fails", body:[
      "A red cross ✗ in the **Actions** tab means the deploy failed. Open the run: its **log** is a list of the steps GitHub tried, and the step that failed is marked, with a message.",
      {ol:[
        "**Check GitHub’s status page**, [githubstatus.com](https://www.githubstatus.com). If it shows a problem with Pages or Actions, the failure isn’t yours: wait until it is solved.",
        "**Run it again.** On the failed run’s page, select **Re-run jobs**, then **Re-run failed jobs**. Or commit a small change, which starts a fresh deploy.",
        "**If it fails the same way twice,** read the log’s message for a file name or a line number in your files."
      ]},
      "GitHub stops a Pages deploy that takes more than 10 minutes. A small site like yours takes a minute or two, so a timeout almost always means a problem on GitHub’s side."
    ]},
    {h:"A custom 404 page", body:[
      "GitHub Pages shows a plain 404 page of its own when an address doesn’t exist. You can make a friendlier one: create a file named `404.html` at the top level of your publishing source. Visitors who follow an old link or mistype an address then see your page, with a way home.",
      "There is one catch. Your 404 page is shown **at the wrong address the visitor asked for**, such as `/garden-club/old/menu`. Relative paths are worked out from that wrong address.",
      {h:"Your turn 3 · works on a phone · about 15 minutes"},
      "First, in **Your first page**, replace your script from Your turn 1 with this one. It pretends a visitor asked for an old address that doesn’t exist:",
      {code:'<script>\nconst wrong = "https://your-username.github.io/garden-club/old/menu";\nconsole.log(new URL("style.css", wrong).href);\nconsole.log(new URL("/garden-club/style.css", wrong).href);\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      {ex:"https://your-username.github.io/garden-club/old/style.css\nhttps://your-username.github.io/garden-club/style.css", label:"Expected Console output", mono:true},
      "The relative path asks for a stylesheet in a folder called `old`, which doesn’t exist. The path that starts with `/garden-club/` finds the real file from any wrong address. So in `404.html`, and **only** there, start your own paths with `/` plus your repository’s name.",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Page not found · Green Corner Garden</title>\n<link rel="stylesheet" href="/garden-club/style.css">\n</head>\n<body>\n<h1>Sorry, that page isn’t here</h1>\n<p>It may have moved. Try the <a href="/garden-club/">home page</a>.</p>\n</body>\n</html>', lang:"html", label:"404.html (project site called garden-club)"},
      {ol:[
        "On GitHub, at the top level of `garden-club`, select **Add file → Create new file**. Name it `404.html` and type the page above. If your repository has another name, use it in both paths.",
        "Commit with the message `Add 404 page`, and wait for the green check mark.",
        "In a private tab, open your site’s address with a made-up page at the end, such as `…/garden-club/old/menu`. You should see **Sorry, that page isn’t here** on the pale green background. Tap **home page**: your home page opens."
      ]},
      {tip:"On a user site (`your-username.github.io`) or with a domain of your own, the site is at the top of the domain. There, use `/style.css` and `/` in `404.html` instead."},
      {key:"Find the address the browser asked for, then compare it with the real file’s name and place. Most 404s are a capital letter, a folder or a slash."}
    ]}
   ],
   try:[
    {id:"t2u5-l8-x1", type:"mcq", after:0, q:"What does this line log?\n\n`console.log(new URL(\"images/logo.png\", \"https://your-username.github.io/club/index.html\").href);`", options:[
      {t:"`https://your-username.github.io/club/images/logo.png`", ok:true, why:"Right. The path is relative, so it starts from the page’s folder, `/club/`, and goes down into `images`."},
      {t:"`https://your-username.github.io/images/logo.png`", why:"That would be the answer for `/images/logo.png`, with a leading slash. Without the slash, the path starts from the page’s own folder."},
      {t:"`https://your-username.github.io/club/index.html/images/logo.png`", why:"The path starts from the page’s **folder**, not from the page itself. The file name `index.html` is replaced."},
      {t:"`images/logo.png`", why:"`new URL` always works out a full address. Its `.href` starts with `https://`."}
    ]},
    {id:"t2u5-l2-x5", type:"mcq", after:1, q:"Tomás dragged his whole `cafe-site` folder onto the upload page. His repository now has `cafe-site/index.html`, `cafe-site/style.css` and so on, and the site shows a 404. What’s the most direct fix through the website?", options:[
      {t:"Re-upload the files at the top level of the repository", ok:true, why:"Upload the files that are inside `cafe-site` at the top level, then delete the `cafe-site` directory. That puts `index.html` at the top of the publishing source, which is where Pages looks. Deleting the extra folder keeps things tidy."},
      {t:"Change the publishing folder in Settings to `/cafe-site`", why:"Pages only offers `/ (root)` or `/docs` as the folder."},
      {t:"Rename `index.html` to `Index.html`", why:"File names are case-sensitive and Pages looks for `index.html` exactly; this would make things worse."},
      {t:"Wait 24 hours for the 404 to clear", why:"Waiting won’t help: the file really is in the wrong place."}
    ]},
    {id:"t2u5-l2-x8", type:"explain", after:2, q:"Lin’s new repository holds `Index.html` and `style.css`, and no README. She turns on Pages, but her site’s address shows a 404. Explain the likely cause and the fix.", size:"2–3 sentences", hint:"What exact name does GitHub Pages look for?", model:"GitHub Pages looks for a home page named exactly `index.html`, in lower case, at the top level of the publishing source. File names on a web server are case-sensitive, so `Index.html` is a different name and doesn’t count. With no `index.html` and no README to fall back on, the address shows a 404. The fix is to rename the file to `index.html`: open it, select the pencil, change the name and commit. Then wait for the green check mark and look again in a private tab.", points:["Says Pages looks for a file named exactly `index.html`", "Says file names are case-sensitive, so `Index.html` doesn’t count", "Fixes it by renaming the file to `index.html` on GitHub", "Mentions waiting for the deploy or checking in a private tab"]},
    {id:"t2u5-l2-x6", type:"mcq", after:3, q:"Hana’s latest deploy shows a red cross. The log ends with a message that the deployment timed out, and her only change was one line of text. GitHub’s status page shows an incident affecting Pages. What should she do?", options:[
      {t:"Wait for the incident to clear, then re-run the failed job (or commit again)", ok:true, why:"The failure isn’t caused by her files. Re-running the job, or committing a small change, starts a fresh deploy once GitHub is healthy."},
      {t:"Delete the repository and start again", why:"The repository is fine; deleting it would lose its history and break the address for nothing."},
      {t:"Undo her one-line change, which must have broken the build", why:"A timeout during a GitHub incident points to GitHub, not to one changed line of text."},
      {t:"Switch the repository to private", why:"Visibility has nothing to do with this failure, and on the free plan a private repository can’t publish with Pages at all."}
    ]},
    {id:"t2u5-l2-x4", type:"match", after:3, q:"Match each symptom with its most likely cause.", pairs:[
      ["404 at the main address of a brand-new site","The files are inside an extra folder, so `index.html` isn’t at the top level","Pages looks for `index.html` at the top of the publishing source."],
      ["Text appears but the layout has no styles","The style sheet link doesn’t match the file’s name or path","The page loaded, so the address is right; only the CSS request failed."],
      ["Your fix doesn’t appear, though the Actions run is green","The browser is showing a cached copy","A private window or a forced reload fetches fresh files."],
      ["A red cross on the latest run in Actions","The deploy failed or timed out","Read the log; if it’s a GitHub-side error, re-run it or commit again."]
    ]},
    {id:"t2u5-l4-x7", type:"mcq", after:4, q:"Tomás made a `404.html` for his project site `your-username.github.io/club/` with `<link rel=\"stylesheet\" href=\"style.css\">`. At `/club/missing` it looks fine, but at `/club/events/2025/old` it has no styles. Why?", options:[
      {t:"The relative path is worked out from the wrong address, so the browser asks for `/club/events/2025/style.css`", ok:true, why:"The 404 page is shown at whatever address was requested. Using `/club/style.css` works from anywhere."},
      {t:"GitHub Pages never applies CSS to 404 pages", why:"It serves your 404.html like any page; the CSS fails only because of the path."},
      {t:"The style sheet must be inside the 404 page", why:"An inline style sheet would work, but the real cause is the relative path. Fixing the path is simpler."},
      {t:"The browser cached an old version", why:"The difference depends on the address’s depth, which points to path resolution, not caching."}
    ]}
   ],
   apply:{intro:"Make your site sturdy against the mistakes from this lesson. Everything works through the GitHub website, on a phone or a computer.", tasks:[
     {t:"A 404 page and a path check (works on a phone, about 20 minutes)", how:[
       "If you haven’t yet, add `404.html` to your site, with paths that start with `/` and your repository’s name.",
       "Visit three made-up addresses on your site, one of them two folders deep (such as `…/a/b/c`). Your 404 page should appear with its styles each time.",
       "In the Web Lab, use `new URL` to check one path from each of your pages: the stylesheet link and one image or link.",
       "Open each page of your live site in a private tab and check every link and image."
     ], write:"The made-up addresses you tried, and anything you fixed."}
   ], proof:"A custom 404 page that keeps its styles at any wrong address, and a site where every link and image loads."},
   read:[
     {book:"ghdocs", where:"GitHub Pages → “Troubleshooting 404 errors for GitHub Pages sites”"},
     {book:"ghdocs", where:"GitHub Pages → “Creating a custom 404 page for your GitHub Pages site”"},
     {book:"mdn", where:"How to solve common problems → Web mechanics → “What is a URL?”", note:"Absolute and relative URLs in more detail."}
   ]
  },
  /* ===================== LESSON 6 · Your own domain name ===================== */
  {id:"t2u5-l3", title:"Your own domain name", minutes:65,
   hook:{q:"When you “buy” a domain name such as `example.com`, what do you actually get?", options:["The name, yours for ever after one payment","The right to use the name for a period you pay for, which you must renew","A small server that hosts your website","A copy of the name that other people can also buy"], answer:1,
     reveal:"You register the name for a period, often one to ten years, and keep it only by renewing. If a registration lapses, the name is eventually released for anyone to register. This lesson covers registering a name, pointing it at your site, protecting it, and turning on HTTPS."},
   goals:[
     "Explain what a registrar does, what renewal means, and what happens when a domain expires",
     "Read and write A, CNAME and TXT records, and say which one an apex domain and a `www` name need",
     "Connect a domain to GitHub Pages in a safe order, and explain how verifying stops a takeover",
     "Explain what Enforce HTTPS does, and find and fix mixed content"
   ],
   learn:[
    {h:"Read now, do it when you own a domain", body:[
      {lead:"Your github.io address works and costs nothing. A domain of your own is like having your own street address instead of “care of a friend”."},
      "**Time for this lesson:** about 25 minutes of reading and about 40 minutes of practice. You **don’t need to buy a domain**. The three **Your turn** tasks are in the Web Lab and **work on a phone**, and so do the first two Apply tasks. Come back to the last Apply task on the day you own a domain.",
      "A [[domain-name|domain name]] such as `riverside-garden.org` is shorter and easier to say than `your-username.github.io/garden-club/`. It also **moves with you**: if you change host, you point the name at the new place, and every link, business card and bookmark keeps working. You can use it for email at the same name, too (with an email provider).",
      "It also costs money every year, and it brings a small responsibility. If you forget to renew it, or leave its settings pointing at a site you have deleted, things can go wrong. This lesson shows how to avoid both."
    ]},
    {h:"Registering and renewing", body:[
      "You register a domain through a [[registrar]]: a company allowed to sell names that end in `.com`, `.org`, a country code and so on. Many registrars exist, and their prices and extras vary, so compare a few.",
      {list:[
        "**It’s a registration for a period**, often one to ten years. You renew to keep it.",
        "**Compare renewal prices** as well as first-year offers (Lesson 2). MDN says a domain name “usually costs $5-15 per year”.",
        "**Turn on auto-renew** and keep the account’s email address up to date. Registrars send reminder emails before the date, to the address on file.",
        "**Protect the registrar account** with a strong password and two-factor authentication. Whoever controls that account controls where your name points."
      ]},
      "**If it expires,** the website and any email at that name stop working, at once or after a short while. Many registrars let you renew for some time after the date, sometimes for an extra fee. After that, the name is released, and anyone can register it. Endings for countries (such as `.de` or `.jp`) set their own rules.",
      {tip:"Put the renewal date in your calendar with a reminder two months before, even with auto-renew on. Cards expire, and a failed payment is a common way to lose a name you wanted."}
    ]},
    {h:"How DNS points a name at a host", body:[
      "Lesson 1 said that [[dns|DNS]] turns a name into the number of a server. Your domain’s entries in that system are its [[dns-record|DNS records]]. You add and change them on your **DNS provider**’s website, which is usually your registrar.",
      "Each record has a **name**, a **type** and a **value**. Three types do most of the work:",
      {table:[
        ["Type","Answers","Example value"],
        ["[[a-record|A]]","Which server number (IP address) is this name at?","`185.199.108.153`"],
        ["[[cname|CNAME]]","This name is another name for that name: look that one up instead","`your-username.github.io`"],
        ["[[txt-record|TXT]]","Any text; often a code that proves you control the domain","a code from GitHub"]
      ]},
      "An **AAAA** record is like an A record for the newer, longer kind of address (IPv6). It is optional for GitHub Pages.",
      "Names are written in short form. `@` means the domain itself, `example.com`, called the [[apex-domain|apex]]. `www` means `www.example.com`. The apex can’t be a CNAME, because DNS doesn’t allow a CNAME next to the other records every domain has at its apex. So the apex gets **A** records with the host’s addresses, and `www` gets a **CNAME** that points to the host’s name.",
      "Every record also has a [[ttl|TTL]], short for “time to live”: how many seconds other computers may keep a copy of the answer before they ask again. That is why a change can take a while to reach everyone.",
      {fig:'<svg viewBox="0 0 340 432"><defs><marker id="u25a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="40" y="8" width="260" height="66" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Registrar</text><text class="s" x="170" y="50" text-anchor="middle">you register example.com</text><text class="s" x="170" y="66" text-anchor="middle">for 1–10 years, then renew</text><path class="d-ink" d="M170 76L170 104" stroke-width="2" marker-end="url(#u25a3)"/><text class="s" x="180" y="94">uses a DNS provider</text><rect class="d-panel" x="8" y="108" width="324" height="132" rx="8" stroke-width="1.5"/><text x="170" y="130" text-anchor="middle">DNS records for example.com</text><text class="s" x="20" y="156">@</text><text class="s" x="76" y="156">A</text><text class="s" x="136" y="156">185.199.108.153 (+3)</text><text class="s" x="20" y="178">www</text><text class="s" x="76" y="178">CNAME</text><text class="s" x="136" y="178">your-username.github.io</text><text class="s" x="20" y="200">_github…</text><text class="s" x="76" y="200">TXT</text><text class="s" x="136" y="200">a code from GitHub</text><text class="s" x="20" y="226">The TXT record proves the name is yours.</text><path class="d-ink" d="M170 242L170 280" stroke-width="2" marker-end="url(#u25a3)"/><text class="s" x="180" y="265">browsers look it up</text><rect class="d-sage" x="40" y="284" width="260" height="62" rx="8" stroke-width="2"/><text x="170" y="308" text-anchor="middle">GitHub Pages servers</text><text class="s" x="170" y="328" text-anchor="middle">find your site by its domain</text><path class="d-ink" d="M170 348L170 378" stroke-width="2" marker-end="url(#u25a3)"/><text class="s" x="180" y="367">certificate: HTTPS</text><rect class="d-rose" x="40" y="382" width="260" height="44" rx="8" stroke-width="2"/><text x="170" y="409" text-anchor="middle">https://www.example.com</text></svg>', alt:"A top-to-bottom flow. A registrar, where you register example.com for one to ten years and renew, uses a DNS provider. The DNS records for example.com are: at @, A records to 185.199.108.153 and three more; at www, a CNAME to your-username.github.io; and a TXT record with a code from GitHub, which proves the name is yours. Browsers look the name up and reach GitHub Pages servers, which find your site by its domain. With a certificate, the site is served at https://www.example.com.", cap:"The registrar holds the name, DNS records point it at the host, and the host serves your site over HTTPS."},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "TTLs are written in seconds. In **Your first page**, keep the heading and paragraph, delete the rest, and turn three common TTLs into hours or minutes:",
      {code:'<script>\nconsole.log(3600 / 60 / 60);\nconsole.log(86400 / 60 / 60);\nconsole.log(300 / 60);\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      "Press **Check**. Expected: `1`, `24` and `5`. So a TTL of 3600 means an old answer may be reused for up to 1 hour, 86400 for up to 24 hours, and 300 for up to 5 minutes. Dividing by 60 twice turns seconds into minutes, then minutes into hours."
    ]},
    {h:"Connecting a domain to GitHub Pages, safely", body:[
      "GitHub’s documentation gives an order that keeps your domain safe at every step. Do the steps in this order:",
      {ol:[
        "**Verify the domain** for your account. Select your profile picture → **Settings** (your **account’s** settings, not the repository’s). In the section “Code, planning, and automation”, select **Pages**, then **Add a domain**. Type the domain and select **Add domain**. GitHub shows a TXT record to create; create it at your DNS provider. When it has spread (at once, or up to 24 hours), select **Verify**. If you left the page, open the **⋯** menu next to the domain and select **Continue verifying**. Keep the TXT record for as long as you use the domain.",
        "**Add the domain to your site.** In the repository: **Settings → Pages → Custom domain**. Type it (for example `www.example.com`) and select **Save**. When you publish from a branch, GitHub adds a file named `CNAME` to the repository with the domain in it. Leave that file alone.",
        "**Create the DNS records** at your DNS provider, with the values in the table below. If the provider created records of its own (for example for a “parked” page that says the name is new), remove them.",
        "**Wait** for the DNS check in **Settings → Pages** to pass. GitHub says DNS changes can take up to 24 hours.",
        "**Select Enforce HTTPS** when it becomes available (see below)."
      ]},
      {table:[
        ["Type","Name","Value"],
        ["A","`@`","`185.199.108.153`\n`185.199.109.153`\n`185.199.110.153`\n`185.199.111.153`"],
        ["CNAME","`www`","`your-username.github.io`"],
        ["TXT","the name GitHub shows","the code GitHub shows"]
      ]},
      {list:[
        "The CNAME points to `your-username.github.io` only, **never** with the repository name or any `/`. GitHub finds the right repository from the domain you saved in step 2.",
        "GitHub recommends setting up `www` even if you mainly use the apex. With both, it sends visitors from one to the other.",
        "Don’t create a **wildcard** record such as `*.example.com`. GitHub warns that it creates an immediate risk of takeovers, even with a verified domain."
      ]},
      {tip:"These addresses are copied from GitHub’s article “Managing a custom domain for your GitHub Pages site”, checked in December 2026. Copy them from that article when you do this for real, in case they ever change."},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Lesson 10 asks you to keep a private note of your DNS records. Here you write one as JavaScript, then add a check that catches a common mistake. In **Your first page**, replace your script with this one:",
      {code:'<script>\nconst records = [\n  { name: "@", type: "A", value: "185.199.108.153" },\n  { name: "@", type: "A", value: "185.199.109.153" },\n  { name: "@", type: "A", value: "185.199.110.153" },\n  { name: "@", type: "A", value: "185.199.111.153" },\n  { name: "www", type: "CNAME", value: "your-username.github.io" }\n];\nfor (const r of records) {\n  console.log(`${r.name}  ${r.type}  ${r.value}`);\n}\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      "Press **Check**. You should see five lines, one per record, such as `@  A  185.199.108.153` and `www  CNAME  your-username.github.io`.",
      "Now make the mistake on purpose. Change the CNAME’s value to `your-username.github.io/garden-club`. Then, inside the loop, under the `console.log` line, add a check:",
      {code:'  if (r.value.includes("/")) {\n    console.log("Problem: a DNS value never has a /");\n  }', lang:"js", label:"Add inside the loop", weblab:"wl-first-page"},
      "Press **Check**. The sixth line says `Problem: a DNS value never has a /`. Change the value back, and the warning disappears."
    ]},
    {h:"Takeovers, and why you verify first", body:[
      "Picture this. Sione points `www.example.com` at GitHub Pages. Later he deletes the repository but forgets the DNS record. The record still sends visitors to GitHub, where no site claims the name. Another GitHub user could add `www.example.com` to **their** repository and publish anything at Sione’s address. That is a [[domain-takeover|domain takeover]].",
      "[[domain-verification|Verifying]] the domain prevents it. Once a domain is verified for your account, only your repositories can publish at that domain and the names one level below it, such as `www.example.com` or `blog.example.com`. That is why verification comes first in the list above.",
      {warn:"If you stop using GitHub Pages for a domain, remove its DNS records at the same time. A record that points at a site that no longer exists is an open door."}
    ]},
    {h:"HTTPS and mixed content", body:[
      "[[https|HTTPS]] keeps the connection between a visitor and your site private, and shows the browser that it reached the real server for that name. A server needs a [[tls-certificate|TLS certificate]] for this: a digital ID card for the domain, signed by a trusted organization.",
      "Sites at `github.io` addresses use HTTPS already. For a domain of your own, GitHub does the work: once its DNS check passes, it gets a free certificate from **Let’s Encrypt** and renews it for you. Then you select **Enforce HTTPS** in **Settings → Pages**, which sends every `http://` visit to `https://`. GitHub says the option can take up to 24 hours to appear. If the certificate still hasn’t appeared some minutes after you saved the domain, select **Remove** next to the domain, type it again and select **Save**.",
      "**[[mixed-content|Mixed content]]** is an HTTPS page that loads an image, a stylesheet or a script from an `http://` address. Browsers block insecure scripts and stylesheets, and may block images or show a warning. The fix is to use `https://` addresses, or relative paths for your own files.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In **Your first page**, replace your script with an image from an insecure address and a script that checks it:",
      {code:'<img src="http://example.com/band.jpg" alt="The band on stage">\n<script>\nconst photo = document.querySelector("img");\nconsole.log(photo.src);\nconsole.log(photo.src.includes("http://"));\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      "Press **Check**. You should see `http://example.com/band.jpg` and `true`: this image would be mixed content on an HTTPS page. (There is no real photo, so the Preview shows the alt text.) Now add an `s` to make the address start with `https://` and press **Check** again. Expected: `https://example.com/band.jpg` and `false`.",
      {key:"Verify the domain, add it in Settings → Pages, create the DNS records, wait for the check, then enforce HTTPS."}
    ]},
    {h:"Waiting for DNS, and checking it", body:[
      "DNS answers are kept by computers around the world for up to each record’s TTL. So after a change, some people see the new answer at once and others see the old one for a while. GitHub allows up to 24 hours.",
      "To see what the world sees, use an online DNS lookup tool, such as the one at `dns.google`. It works in a phone’s browser. Type the name and choose the record type (`A`, `CNAME` or `TXT`). If the answer matches what you created, DNS is done, even if your own phone still remembers the old answer. To check from your phone, switch from Wi-Fi to mobile data or ask someone on another network.",
      {table:[
        ["Message or symptom","What it usually means"],
        ["GitHub says the domain doesn’t point to GitHub Pages","Records missing, mistyped, or still spreading"],
        ["GitHub says the domain is already taken","Another repository uses it. Verifying the domain releases it to you, unless someone else verified it first"],
        ["Enforce HTTPS is grayed out","The certificate isn’t ready yet. Wait, or remove and add the domain again"],
        ["The site worked, now a 404 at the domain","The `CNAME` file was deleted, or the domain was removed in Settings"],
        ["Some people see the old site","Old answers are still kept; wait for the TTL to pass"]
      ]}
    ]}
   ],
   try:[
    {id:"t2u5-l3-x1", type:"mcq", after:1, q:"Dmitri registered a domain two years ago for his photography portfolio. His card expired and he ignored the reminder emails. Last week the domain expired. What’s true now?", options:[
      {t:"His site and email stop, but he can likely still renew it", ok:true, why:"Registrars cut off an expired domain at some point before deleting it. For generic domains there’s usually time to renew after expiry. ICANN describes a 30-day Redemption Grace Period before the domain is released."},
      {t:"Nothing changes; once registered, a domain is his for ever", why:"Registration lasts for the period paid for. Without renewal, it lapses."},
      {t:"The domain is immediately registered by someone else", why:"Generic domains go through grace periods first, so he still has time to act now."},
      {t:"Only the email stops; the website keeps working for good", why:"Both depend on the domain’s DNS. When the registrar cuts off the lapsed domain, both stop."}
    ]},
    {id:"t2u5-l3-x2", type:"match", after:2, q:"Match each DNS record type with what it does.", pairs:[
      ["A","Points a name to an IPv4 address","GitHub Pages gives four IPv4 addresses for an apex domain."],
      ["AAAA","Points a name to an IPv6 address","Optional, alongside A records."],
      ["CNAME","Makes a name an alias of another name","Used for `www` → `your-username.github.io`."],
      ["TXT","Holds text, for example to prove you control a domain","GitHub’s domain verification uses one."]
    ]},
    {id:"t2u5-l3-x5", type:"number", after:2, q:"A record has a TTL of 14400 seconds. After Lucía changes it, how many **hours** might a resolver keep giving out the old answer, at most?", answer:4, tol:0, unit:"hours", why:"14400 seconds ÷ 60 = 240 minutes; 240 ÷ 60 = **4 hours**. A resolver that cached the record just before the change may reuse it for that long.", wrongs:[
      {v:240, tol:0, why:"That’s the time in minutes. Divide by 60 again for hours."},
      {v:14400, tol:0, why:"That’s the TTL in seconds, not hours."},
      {v:24, tol:0, why:"24 hours is GitHub’s general warning for DNS changes. This record’s own TTL gives a shorter limit."}
    ]},
    {id:"t2u5-l3-x3", type:"spot", after:3, q:"Priya is connecting `example.com` and `www.example.com` to her GitHub Pages user site (`your-username.github.io`). Here are her DNS records. Tap every record that is wrong or risky.", ask:"is wrong or risky", mono:true, parts:[
      {t:"@     A      185.199.108.153", flag:false, why:"One of GitHub Pages’ four IPv4 addresses for an apex domain."},"\n",
      {t:"@     A      185.199.109.153", flag:false, why:"Also correct; she should have all four."},"\n",
      {t:"@     A      192.0.2.44", flag:true, why:"Not a GitHub Pages address. It looks like a leftover default (“parked page”) record from the provider. Extra apex A records send some visitors to the wrong place and can block the HTTPS certificate."},"\n",
      {t:"www   CNAME  your-username.github.io/bakery", flag:true, why:"A CNAME holds a host name only: `your-username.github.io`. Never add the repository name or a path."},"\n",
      {t:"*     CNAME  your-username.github.io", flag:true, why:"A wildcard record. GitHub strongly recommends against it because it risks takeovers of subdomains, even with a verified domain."},"\n",
      {t:"_github-pages-challenge-your-username   TXT   a1b2c3…", flag:false, why:"The verification record. Keep it, so the domain stays verified."}
    ]},
    {id:"t2u5-l3-x4", type:"order", after:3, q:"Put the steps for safely connecting a new domain to a GitHub Pages site in order.", items:[
      {t:"Verify the domain in your profile’s Pages settings (with a TXT record)", why:"GitHub recommends verifying first, so no one else can claim the domain while you set things up."},
      {t:"Add the custom domain in the repository’s Settings → Pages and save", why:"GitHub warns that creating DNS records before this could let someone else host a site on your domain."},
      {t:"Create the A records for the apex and a CNAME for www at your DNS provider", why:"Now the name points to GitHub, which already knows which repository it belongs to."},
      {t:"Wait for the DNS check and certificate", why:"DNS can take up to 24 hours to spread; the certificate is requested after the check passes."},
      {t:"Select Enforce HTTPS", why:"This only becomes available once the certificate is ready."}
    ]},
    {id:"t2u5-l3-x6", type:"mcq", after:4, q:"Amara moved her club’s main site to another host and updated the `www` record. But she forgot an old record: `blog` still has a CNAME to her GitHub Pages address (`your-username.github.io`, standing for her username), although she deleted the blog’s repository last year. She never verified the domain. What’s the risk, and what should she do?", options:[
      {t:"A stranger could publish at the blog address; remove the old record now", ok:true, why:"Someone else could add the blog name to their own repository. A record pointing at GitHub with no site behind it is how takeovers happen. Removing it closes the gap, and verifying the domain prevents it in future."},
      {t:"No risk: deleting the repository removed the domain everywhere", why:"Deleting a repository doesn’t change DNS. The old record still sends visitors to GitHub."},
      {t:"The only risk is that the old blog keeps showing", why:"The old blog is gone; the danger is that a stranger’s site could appear at her address."},
      {t:"She should delete her GitHub account so the domain can’t be used", why:"That doesn’t touch the DNS record, which is the actual problem."}
    ]},
    {id:"t2u5-l3-x8", type:"explain", after:4, q:"Explain what a domain takeover is, and how verifying your domain and tidying up old DNS records protect you.", hint:"What if a DNS record still points at GitHub Pages after the site has been deleted?", model:"A takeover happens when a DNS record still points your name at a host after your site there is gone. For example, suppose `www.example.com` still points at GitHub Pages after the repository is deleted. No site claims the name. So another GitHub user could add it to their own repository and publish anything at your address. Verify the domain for your account, with a TXT record you keep in place. Then only your repositories can publish to it and its immediate subdomains. And when you stop using a host, remove its DNS records at the same time.", points:["Says a leftover DNS record points at a host where your site no longer exists", "Says someone else could then publish content at your address", "Says verifying (with a TXT record) means only your repositories can use the domain", "Says to remove DNS records when you stop using the host"]},
    {id:"t2u5-l3-x7", type:"mcq", after:5, q:"Fatima added `www.example.com` to her site ten minutes ago. The site loads, but **Enforce HTTPS** is grayed out. What’s the best next step?", options:[
      {t:"Wait: the certificate may not be ready yet", ok:true, why:"GitHub says it can take up to 24 hours for the option. The certificate is requested after the DNS check passes and takes time. If it stays stuck, removing and re-adding the domain restarts the process."},
      {t:"Buy a certificate and upload it to the repository", why:"GitHub Pages gets and renews a free Let’s Encrypt certificate itself; there’s nothing to upload."},
      {t:"Change every link on the site to `http://`", why:"That creates mixed content later. The fix is to wait for the certificate."},
      {t:"Delete the CNAME file in the repository", why:"That file tells Pages your domain. Deleting it breaks the domain setup."}
    ]}
   ],
   apply:{intro:"You don’t need to buy a domain for this lesson. The first two tasks work with any domain. The third is for the day you own one.", tasks:[
     {t:"Look up real DNS records (works on a phone, about 10 minutes)", how:[
       "In any browser, open an online DNS lookup tool, such as the one at dns.google.",
       "Look up your own `your-username.github.io` with type **A**. You should see GitHub Pages addresses that begin `185.199.`.",
       "Look up a site you use often with type **A**.",
       "Look up `www` in front of that site’s name with type **CNAME**. Is `www` another name for a different name, or does it have its own A records?"
     ], write:"What each lookup returned, and one thing that surprised you."},
     {t:"Price a domain properly (works on a phone, about 15 minutes)", how:[
       "Choose a name you might want for your site and look it up at two different registrars.",
       "For each, note the first-year price, the **renewal** price, and whether hiding your contact details is included.",
       "Work out the total for three years at each, with your `totalCost` function from Lesson 2 in the Web Lab.",
       "Check that each registrar offers two-factor authentication for your account."
     ], write:"The two three-year totals, and which you would choose and why."},
     {t:"When you own a domain: connect it to your site (works on a phone or a computer, about 30 minutes plus waiting)", how:[
       "Verify it: profile picture → **Settings → Pages → Add a domain**. Create the TXT record shown, wait, and select **Verify**.",
       "In your site’s repository: **Settings → Pages → Custom domain**. Type `www.` plus your domain and select **Save**.",
       "At your DNS provider, remove any default parking records. Create the four A records for `@` and a CNAME for `www` that points to `your-username.github.io`. Copy the values from GitHub’s article “Managing a custom domain for your GitHub Pages site”.",
       "Check with a DNS lookup tool. When the check mark appears in **Settings → Pages**, select **Enforce HTTPS**. Visit both the `http://` and the `https://` address to see the redirect."
     ]}
   ], proof:"Notes from your DNS lookups. A three-year price comparison for a domain. A DNS record sheet in the Web Lab. If you own a domain: your site at that domain, over HTTPS."},
   read:[
     {book:"ghdocs", where:"GitHub Pages → Configuring a custom domain → “About custom domains and GitHub Pages” and “Managing a custom domain for your GitHub Pages site”"},
     {book:"ghdocs", where:"GitHub Pages → Configuring a custom domain → “Verifying your custom domain for GitHub Pages”"},
     {book:"ghdocs", where:"GitHub Pages → “Securing your GitHub Pages site with HTTPS”"}
   ]
  },
  /* ===================== LESSON 7 · Fast pages and images ===================== */
  {id:"t2u5-l4", title:"Fast pages and images", minutes:70,
   hook:{q:"A phone photo straight from the camera is 4000 × 3000 pixels. On a web page it’s shown 800 × 600 pixels on screen. Roughly what share of the downloaded pixels does the visitor actually see?", options:["All of them","About half","About a quarter","About 4 in every 100"], answer:3,
     reveal:"About 4%. The shown image is a fifth as wide **and** a fifth as tall, so it uses 1/5 × 1/5 = 1/25 of the pixels. The other 96% are downloaded and thrown away. That is why images are the first thing to fix on a slow site. In this lesson you measure a site’s speed, work out sizes like this with JavaScript, and add images the right way."},
   goals:[
     "Measure a page with PageSpeed Insights and read its main results",
     "Work out how much of a photo is wasted, and choose a sensible size and format",
     "Add an image with `width`, `height`, `alt` and, lower on the page, `loading=\"lazy\"`",
     "Offer a modern image format with a fallback, using `<picture>`"
   ],
   learn:[
    {h:"How fast is your site? Measure first", body:[
      {lead:"People leave slow pages, especially on phones and on slow or expensive mobile data. Before you change anything, measure."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The three **Your turn** tasks and PageSpeed Insights **work on a phone**. The Lighthouse panel in a browser’s developer tools **needs a computer**.",
      "**PageSpeed Insights** (`pagespeed.web.dev`) is a free tool from Google that works in any browser, including on a phone. Paste your page’s address and select **Analyze**. It tests the page as a phone and as a computer, and shows two kinds of results:",
      {list:[
        "**Lab data** comes from [[lighthouse|Lighthouse]], a test that loads your page in a pretend phone or computer. It gives scores out of 100, for example for Performance and Accessibility. Google calls **90 or above good**, 50 to 89 “needs improvement”, and below 50 poor.",
        "**Field data** comes from real visitors who use Chrome, over the last 28 days. A small new site usually has none yet. That is normal."
      ]},
      "Field data is reported as three [[core-web-vitals|Core Web Vitals]]. **LCP** says how fast the main content appears (good: within 2.5 seconds). **INP** says how quickly the page reacts to taps and clicks (good: 200 milliseconds or less). **CLS** says how much things jump around while the page loads (good: 0.1 or less).",
      {tip:"Lab scores change a little from one run to the next, because the test conditions change. Don’t chase a number. Read the suggestions under the score and fix the biggest ones."},
      "On a computer, Lighthouse is also built into Chrome and Edge. Open the developer tools ([[kbd:F12]] on Windows 10 or 11; [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]] on a Mac), choose the **Lighthouse** panel and select **Analyze page load**."
    ]},
    {h:"Images: the usual cause", body:[
      "An image has two sizes. Its **dimensions** are its width and height in pixels. Its **file size** is how many bytes must be downloaded. A camera photo can be thousands of pixels wide and several megabytes (MB). A web page rarely shows a photo wider than about 1,000 to 1,600 pixels.",
      {fig:'<svg viewBox="0 0 340 310"><text x="170" y="20" text-anchor="middle">From the camera: 4000 × 3000</text><rect class="d-soft" x="20" y="30" width="300" height="225" stroke-width="2"/><path class="d-soft" d="M80 30L80 255M140 30L140 255M200 30L200 255M260 30L260 255M20 75L320 75M20 120L320 120M20 165L320 165M20 210L320 210" stroke-width="1"/><rect class="d-rose" x="20" y="30" width="60" height="45" stroke-width="3"/><rect class="d-panel" x="84" y="44" width="116" height="20" stroke-width="0"/><text class="s" x="88" y="58">shown: 800 × 600</text><rect class="d-panel" x="132" y="134" width="136" height="24" stroke-width="0"/><text x="200" y="151" text-anchor="middle">12 million pixels</text><text x="20" y="280">On screen it fills 1 of these 25 boxes:</text><text x="20" y="300">0.48 million pixels, 4% of the photo.</text></svg>', alt:"A large rectangle representing a 4000 by 3000 pixel camera photo, 12 million pixels, divided into a 5 by 5 grid. One small box in the top-left corner, outlined in rose, is labeled shown: 800 by 600. Text below: on screen it fills 1 of these 25 boxes, 0.48 million pixels, 4% of the photo.", cap:"A fifth of the width times a fifth of the height is a twenty-fifth of the pixels."},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Check the hook’s answer with JavaScript. In **Your first page**, keep the heading and paragraph, delete the rest, and type:",
      {code:'<script>\nconsole.log(4000 * 3000);\nconsole.log(800 * 600);\nconsole.log((800 * 600) / (4000 * 3000));\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      "Press **Check**. Expected: `12000000` (the photo’s pixels), `480000` (the pixels shown) and `0.04`, which is 4 in every 100. Now change `800 * 600` to `1600 * 1200` in the last line: a photo saved at twice the shown size. Expected: `0.16`. Even at twice the size, most of the original photo isn’t needed."
    ]},
    {h:"Resize, compress, choose a format", body:[
      {ol:[
        "**Resize** the photo to about the largest size the page shows it. MDN notes that very few people see any gain beyond twice the shown size, even on sharp screens. So twice the shown size is a sensible most.",
        "**Compress** it: save it at a sensible quality. MDN suggests that a JPEG quality around 75% gives good results. Free tools such as **Squoosh** (`squoosh.app`) work in the browser, even on a phone, and show the result next to the original.",
        "**Choose the format** for the kind of picture:"
      ]},
      {table:[
        ["Kind of picture","Good format","Why"],
        ["Photos","JPEG or WebP","Small files for smooth, detailed pictures; WebP is usually smaller"],
        ["Screenshots, flat colors","PNG or WebP","Keeps sharp edges and small text clear"],
        ["Logos, icons, diagrams","SVG","Drawn from shapes, so it is sharp at any size and tiny"]
      ]},
      "**AVIF** is a newer format that makes photo files smaller still. Current versions of the major browsers can show it; the last section shows how to offer it safely."
    ]},
    {h:"Adding an image the right way", body:[
      "Give every image its `width` and `height`. Then the browser keeps the right space free before the image arrives, and the text doesn’t jump down when it loads (that jumping is what CLS measures).",
      {code:'<img src="images/market-1600.webp"\n  width="800" height="533"\n  alt="Fruit stalls at the Saturday market"\n  loading="lazy">', lang:"html", label:"HTML"},
      {code:'img {\n  max-width: 100%;\n  height: auto;\n}', lang:"css", label:"CSS"},
      {list:[
        "**Which numbers?** Put the size you want the image **shown** at in `width` and `height`: here 800 × 533. The file itself can be up to twice that, 1600 × 1066. Squoosh shows the new height next to the width when you resize.",
        "The CSS lets the image shrink to fit a narrow phone screen and keep its shape. Tested in Chrome: on a wide screen this image shows at 800 × 533 pixels; on a phone it shrinks to the width of the page and stays in the same proportions.",
        "`loading=\"lazy\"` tells the browser to wait until the visitor scrolls near the image. Use it for images further down the page, **not** for the main image at the top, which should load at once."
      ]},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "Open the Web Lab challenge **Add an image with alt text** (the Practice link below). If you did it in Unit 1 or 2, tap **Start again**.",
        "Under the heading, add the photo `tomatoes.jpg` with alt text that describes it (a basket of red tomatoes). This time also give it `width=\"800\"`, `height=\"600\"` and `loading=\"lazy\"`. Write all of them inside the one `<img>` tag, with a space between them.",
        "Press **Check**. You should see a ✓. The extra attributes don’t change what is checked, but they are now a habit."
      ]},
      {lab:"wl-image", t:"Challenge: Add an image with alt text (works on a phone)"}
    ]},
    {h:"A modern format with a fallback", body:[
      "A **fallback** is a second choice for browsers that can’t use the first. The `<picture>` element lists formats in order. Each `<source>` offers a file and names its format in `type`. The `<img>` inside is the fallback, and it carries the `alt`, `width` and `height` as usual.",
      {code:'<picture>\n<source srcset="market.avif" type="image/avif">\n<img src="market.jpg" alt="Fruit stalls at the Saturday market" width="800" height="533">\n</picture>', lang:"html", label:"AVIF with a JPEG fallback"},
      "The browser goes down the list and takes the first format it can show. A browser that can’t show AVIF skips the `<source>` and uses `market.jpg`.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In **Your first page**, replace your script from Your turn 1 with the `<picture>` above. Under it, add a script that logs which file the browser chose. `currentSrc` is the full address of the file an image is using. The browser chooses the file a moment after it reads the tag, so the script waits for the page’s `\"load\"` event, which happens when everything on the page has loaded (or failed to load):",
      {code:'<script>\nwindow.addEventListener("load", () => {\n  console.log(document.querySelector("img").currentSrc);\n});\n<\/script>', lang:"html", label:"Add this under the picture", weblab:"wl-first-page"},
      "Press **Check**. In a current browser, the Console output is a full address that ends in `market.avif`. (Neither file exists here, so the Preview shows the alt text.) Now change `image/avif` to `image/xyz`, a format no browser knows, and press **Check** again. The address now ends in `market.jpg`: the fallback.",
      {key:"Measure, fix the biggest problem (usually images), then measure again."}
    ]}
   ],
   try:[
    {id:"t2u5-l4-x6", type:"mcq", after:0, q:"Ana runs PageSpeed Insights twice in a row on the same page and gets a Performance score of 84, then 88. What should she conclude?", options:[
      {t:"Lab scores vary a little between runs", ok:true, why:"She should focus on the suggestions listed under the score. Simulated tests vary with conditions. The suggestions (such as oversized images) show what to fix."},
      {t:"Her site got faster between the two runs", why:"She changed nothing; the difference comes from test conditions."},
      {t:"The tool is broken and can’t be trusted", why:"Small variation is expected and documented. The tool is still useful."},
      {t:"She must reach 100 before publishing", why:"90 or above counts as good. Perfect scores aren’t needed, and real visitors’ experience matters most."}
    ]},
    {id:"t2u5-l4-x1", type:"number", after:2, q:"Mei’s gallery page has 12 photos straight from her phone, about 4 MB each. She resizes and compresses each to about 250 KB (0.25 MB). How many MB does a visitor no longer have to download?", answer:45, tol:0.1, unit:"MB", why:"Before: 12 × 4 = 48 MB. After: 12 × 0.25 = 3 MB. Saved: 48 − 3 = **45 MB**, on every visit to that page.", wrongs:[
      {v:3, tol:0.05, why:"That’s the new total size, not the saving."},
      {v:48, tol:0.05, why:"That’s the original total. The photos still have to be downloaded, just much smaller."},
      {v:3.75, tol:0.05, why:"That’s the saving for one photo (4 − 0.25). Multiply by 12."}
    ]},
    {id:"t2u5-l4-x9", type:"mcq", after:3, q:"Kenji’s page shows a photo 600 × 400 pixels at most. He saves the photo at 1200 × 800 pixels, twice that size. What should he write in the `<img>` tag?", options:[
      {t:"`width=\"600\" height=\"400\"`", ok:true, why:"Right. `width` and `height` give the size the image is shown at, so the browser can keep that space free. The file can be up to twice as big for sharp screens."},
      {t:"`width=\"1200\" height=\"800\"`", why:"Those are the file’s dimensions. With them, the photo would be shown up to 1200 pixels wide where there is room, twice the size he wants."},
      {t:"`width=\"600\"` only, because the height doesn’t matter", why:"Without the height, the browser can’t keep the right space free, so the page may jump as the photo loads."},
      {t:"No size at all, because CSS handles it", why:"The CSS lets the image shrink on narrow screens. The attributes still tell the browser its shape before it arrives."}
    ]},
    {id:"t2u5-l4-x8", type:"explain", after:3, q:"A page shows a 4000 × 3000 pixel, 5 MB phone photo at 800 pixels wide. Explain why that slows the page down, and what to do about it.", hint:"Does the browser download only the part it shows?", model:"The browser downloads the whole file, whatever size the page displays it at. Shown 800 pixels wide, the photo uses only about a twenty-fifth of its pixels. So most of those 5 MB is wasted. This hurts most on phones and on slow or expensive mobile data. Resize the photo to about the largest size the page shows it (twice that at most, for sharp screens). Compress it at a sensible quality, and choose a suitable format such as JPEG or WebP. Then add `width` and `height` so the layout doesn’t jump. Add `loading=\"lazy\"` if the image sits further down the page.", points:["Says the browser downloads the full file regardless of display size", "Says to resize to about the displayed size (2× at most)", "Says to compress or choose an efficient format such as WebP", "Mentions width and height, or lazy loading for lower images"]},
    {id:"t2u5-l4-x2", type:"match", after:4, q:"Match each image with the format that suits it best.", pairs:[
      ["A photo of a sunset over hills","JPEG or WebP","Photos compress well in these formats."],
      ["A screenshot of a settings menu with small text","PNG","PNG keeps the sharp edges of text and flat colors."],
      ["The café’s logo, made of simple shapes","SVG","Drawn from shapes, so it stays sharp at any size and is tiny."],
      ["A photo where you want the smallest file current browsers support","AVIF, with a fallback","AVIF compresses better still; a `<picture>` fallback covers older browsers."]
    ]}
   ],
   apply:{intro:"Use your site from Lessons 3 and 4. Make each change on GitHub (pencil → edit → commit) and check the live site after each deploy.", tasks:[
     {t:"Measure your site (works on a phone, about 10 minutes)", how:[
       "Open pagespeed.web.dev in any browser and paste your site’s address. Select **Analyze**.",
       "Note the **Mobile** Performance and Accessibility scores. Look at **Desktop** too.",
       "Read the first three suggestions under Performance. Which of them mention images?"
     ], write:"Your scores and the top suggestions, before you change anything."},
     {t:"Shrink your photo and add it properly (about 20 minutes)", how:{
       win:["**Windows 10 or 11:** open squoosh.app in your browser and drop in your large photo.","Under **Resize**, set the width to about twice the size your page shows it (for example 1600). Choose **WebP** or **MozJPEG** and a quality around 75. Compare the two halves of the preview. Note the new height.","Download it, rename it in lower case with hyphens (such as `raised-beds-1600.webp`), and upload it to your `images` folder on GitHub.","Edit your page: change the `src`, and add `width` and `height` for the size it is **shown** at (half the file’s size). Add the CSS rule for `img` to `style.css`."],
       mac:["Open squoosh.app in your browser and drop in your large photo.","Under **Resize**, set the width to about twice the size your page shows it (for example 1600). Choose **WebP** or **MozJPEG** and a quality around 75. Compare the two halves of the preview. Note the new height.","Download it, rename it in lower case with hyphens, and upload it to your `images` folder on GitHub.","Edit your page: change the `src`, and add `width` and `height` for the size it is **shown** at (half the file’s size). Add the CSS rule for `img` to `style.css`."],
       chromeos:["Open squoosh.app in Chrome and drop in your large photo from the Files app.","Under **Resize**, set the width to about twice the size your page shows it. Choose **WebP** or **MozJPEG**, quality around 75. Note the new height.","Download it, rename it in lower case with hyphens, and upload it to your `images` folder on GitHub.","Edit your page: change the `src`, and add `width` and `height` for the size it is **shown** at. Add the CSS rule for `img` to `style.css`."],
       phone:["Open squoosh.app in Safari (iPhone) or Chrome (Android) and tap to choose your photo.","Under **Resize**, set the width (for example 1600) and note the new height. Choose **WebP** or **MozJPEG**, quality around 75. Download the result.","**iPhone:** the download goes to the Files app (Downloads). **Android:** to your Downloads folder (names vary by phone maker).","On GitHub, open your `images` folder, **Add file → Upload files**, pick the new file, and commit. Then edit the page’s `<img>`: the new file name exactly, and `width` and `height` for the size it is **shown** at (half the file’s size). Add the CSS rule for `img` to `style.css`."]
     }},
     {t:"Measure again (works on a phone, about 5 minutes)", how:[
       "When the deploy is green, run PageSpeed Insights again on the same address.",
       "Compare the Performance score and the suggestions with your first run."
     ], write:"Your before-and-after scores, and the file size of your photo before and after."}
   ], proof:"Before-and-after PageSpeed Insights results. A resized, compressed photo on your live site with `width`, `height` and alt text. A `<picture>` with a fallback in the Web Lab."},
   read:[
     {book:"mdn", where:"Extensions → Web performance → “Multimedia: Images”"},
     {book:"mdn", where:"Core → Structuring content with HTML → “HTML images” and “Responsive images”", note:"`width`, `height`, `<picture>` and `srcset` in more detail."}
   ]
  },
  /* ===================== LESSON 8 · Titles, descriptions and link previews ===================== */
  {id:"t2u5-l9", title:"Titles, descriptions and link previews", minutes:65,
   hook:{q:"You share a link to your new site in a group chat. The chat app shows a card with a picture, a title and a line of text. Where does the app usually get them from?", options:["From tags you write in the page’s `<head>`","The app guesses them from your username","From your GitHub profile","They are chosen at random from the page’s images"], answer:0,
     reveal:"From tags in the `<head>`. Chat and social apps read a set of `<meta>` tags called Open Graph to build that card. Search engines read the page’s `<title>` and may use a description tag. In this lesson you write all of these and read them back with JavaScript."},
   goals:[
     "Write a specific `<title>` and a meta description for each page",
     "Read a page’s title and description back with JavaScript, to check them",
     "Write Open Graph tags with full addresses, so link previews work",
     "Add a favicon with a path that works on a project site"
   ],
   learn:[
    {h:"How a page introduces itself", body:[
      {lead:"Before anyone reads your page, they meet its introduction: a name in a tab or a search result, a short description, a preview card, a small icon."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. The three **Your turn** tasks and the Apply tasks **work on a phone**.",
      "All of these come from elements in the page’s `<head>`. Visitors don’t see them on the page itself; browsers, search engines and chat apps read them.",
      {table:[
        ["Element","Where it shows"],
        ["`<title>`","The browser tab, bookmarks, and usually the link in search results"],
        ["`<meta name=\"description\">`","Sometimes the short text under the link in search results"],
        ["`<meta property=\"og:…\">`","The preview card in chat and social apps"],
        ["`<link rel=\"icon\">`","The small icon in the browser tab and bookmarks"]
      ]},
      "**The title.** Give every page its own specific title: “Opening times · Green Corner Garden”, not “Home”. A title like “Home” says nothing in a list of twenty tabs, or in a list of search results.",
      "**The description.** The [[meta-description|meta description]] is a sentence or two that sums up the page. Google says it **may** use it for the text under your link when it describes the page better than text from the page itself.",
      {code:'<title>Opening times · Green Corner Garden</title>\n<meta name="description" content="A shared vegetable garden. Everyone is welcome on Saturdays from 9:00.">', lang:"html", label:"In the head"},
      "A `<meta>` tag has no closing tag. Its `name` says what kind of information it holds, and its `content` holds the information.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In **Your first page**, keep the heading and paragraph and delete the rest. Type the two lines above under them, then a script that reads the title back:",
      {code:'<script>\nconsole.log(document.title);\n<\/script>', lang:"html", label:"Then type this", weblab:"wl-first-page"},
      "Press **Check**. Expected Console output: `Opening times · Green Corner Garden`. (The `·` is a middle dot. If your keyboard doesn’t have it, use a hyphen `-` instead.) `document.title` is the page’s title as the browser read it. In the Lab, your lines go into the body, but the browser still finds the `<title>`. In a real file, keep these tags inside `<head>`."
    ]},
    {h:"Descriptions and search", body:[
      "To read the description back, JavaScript has to find the right `<meta>` tag, because a page usually has several. The square brackets in a selector pick an element by one of its attributes: `meta[name=\"description\"]` means “the `<meta>` tag whose `name` is `description`”. The quotes inside the selector differ from the quotes around it, so the code uses single quotes `'` outside and double quotes `\"` inside.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Under `console.log(document.title);` in your script, add two lines:",
      {code:'const desc = document.querySelector(\'meta[name="description"]\');\nconsole.log(desc.content);', lang:"js", label:"Add these lines", weblab:"wl-first-page"},
      "Press **Check**. The second line of Console output is your description: `A shared vegetable garden. Everyone is welcome on Saturdays from 9:00.` Now change the description to one of your own and check again.",
      "Some facts about search, from Google’s own guides:",
      {list:[
        "Google Search doesn’t use the old `<meta name=\"keywords\">` tag. Skip it.",
        "No tag guarantees a place in search results. Clear headings, words that people really search for, and descriptive link text help people and search engines alike.",
        "To see whether Google has found your site, search for `site:` followed by your address, for example `site:your-username.github.io`. Google says changes can take from a few hours to several months to show."
      ]}
    ]},
    {h:"Link previews: Open Graph", body:[
      "When someone shares your link, the chat or social app builds a preview card from [[open-graph|Open Graph]] tags. Facebook created them, and many apps now read them. The four basic ones are `og:title`, `og:type`, `og:image` and `og:url`:",
      {code:'<meta property="og:title" content="Green Corner Garden">\n<meta property="og:type" content="website">\n<meta property="og:url" content="https://your-username.github.io/garden-club/">\n<meta property="og:image" content="https://your-username.github.io/garden-club/images/card.jpg">', lang:"html", label:"Open Graph tags, in the head"},
      {list:[
        "Open Graph tags use `property`, not `name`.",
        "`og:image` and `og:url` need **full addresses** that start with `https://`. The card is built by another company’s computer, which doesn’t know where your relative paths start.",
        "Apps keep copies of previews. If you change the tags, an old card may keep appearing for a while where the link was shared before."
      ]},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "In **Your first page**, under your description line, type the four Open Graph tags above, with your own username. Then add two lines at the end of your script:",
      {code:'const image = document.querySelector(\'meta[property="og:image"]\');\nconsole.log(image.content);', lang:"js", label:"Add these lines to the script", weblab:"wl-first-page"},
      "Press **Check**. The third line of Console output is the full image address. Now change the image’s `content` to just `images/card.jpg` and check again: that is what a preview builder would get, and it can’t use it. Change it back to the full address."
    ]},
    {h:"A favicon", body:[
      "A [[favicon]] is the small icon in the browser tab and in bookmarks. Make a small square picture (PNG works well), upload it as `favicon.png` next to `index.html`, and link it in the `<head>`:",
      {code:'<link rel="icon" href="favicon.png" type="image/png">', lang:"html", label:"In the head"},
      "On a project site, keep the path relative, as here. A path starting with `/` would look at the top of the whole github.io domain (Lesson 5).",
      {key:"Every page gets its own specific title and description. Preview tags use full addresses. Your own files use relative paths."}
    ]}
   ],
   try:[
    {id:"t2u5-l9-x1", type:"mcq", after:0, q:"A page has `<title>Menu · Riverside Café</title>` and this script:\n\n`console.log(document.title);`\n\nWhat does Console output show?", options:[
      {t:"`Menu · Riverside Café`", ok:true, why:"Right. `document.title` is the text of the page’s `<title>` element."},
      {t:"`<title>Menu · Riverside Café</title>`", why:"The tags aren’t part of the title. `document.title` gives only the text between them."},
      {t:"`document.title`", why:"There are no quotes around `document.title`, so JavaScript reads its value instead of showing the words."},
      {t:"The page’s first heading", why:"The `<h1>` is the heading on the page. `document.title` reads the `<title>` element in the head."}
    ]},
    {id:"t2u5-l9-x2", type:"match", after:2, q:"Match each tag in the head with where its text usually appears.", pairs:[
      ["`<title>`","The browser tab and the link in search results","Each page should have its own specific title."],
      ["`<meta name=\"description\">`","Sometimes the text under the link in search results","Google says it may use it when it describes the page well."],
      ["`<meta property=\"og:image\">`","The picture on a link preview card in a chat app","It needs a full `https://` address."],
      ["`<link rel=\"icon\">`","The small icon in the tab and in bookmarks","On a project site, keep its path relative."]
    ]},
    {id:"t2u5-l4-x3", type:"spot", after:3, q:"Lucía’s café is a project site at `your-username.github.io/cafe/`. Here is part of her page’s head. Tap every line that **needs improving**.", ask:"needs improving", mono:true, parts:[
      {t:"<html lang=\"en\">", flag:false, why:"Correct: sets the language for screen readers and search engines."},"\n",
      {t:"<title>Home</title>", flag:true, why:"It works technically, but “Home” says nothing in a tab, a bookmark or a search result. Use something like “Riverside Café · Breakfast and lunch by the river”."},"\n",
      {t:"<meta name=\"description\" content=\"Breakfast and lunch by the river. Open daily 8:00–16:00.\">", flag:false, why:"A clear, specific summary: what Google may show as the snippet."},"\n",
      {t:"<meta property=\"og:image\" content=\"images/card.jpg\">", flag:true, why:"Preview builders run on other companies’ computers and need a full `https://` address for the image."},"\n",
      {t:"<link rel=\"icon\" href=\"/favicon.png\">", flag:true, why:"The leading slash points to `your-username.github.io/favicon.png`, outside the project. Use `favicon.png`."},"\n",
      {t:"<link rel=\"stylesheet\" href=\"style.css\">", flag:false, why:"A relative path inside the project: it works."}
    ]}
   ],
   apply:{intro:"Give the pages of your live site a proper introduction. Make each change on GitHub with the pencil, and check the live site after the deploy.", tasks:[
     {t:"Titles, descriptions and preview tags (works on a phone, about 20 minutes)", how:[
       "Edit `index.html`: give it a specific `<title>` and a `<meta name=\"description\">`. Do the same for your second page, with a different title and description.",
       "Add the four Open Graph tags to `index.html`, with your own full addresses. For `og:image`, use the full address of a photo that is already on your site.",
       "After the deploy, send your site’s address to yourself in a chat app to see the preview card. If it shows an old version, the app has kept an old copy.",
       "Search for `site:` and your address. Don’t worry if nothing appears yet: new sites can take a while."
     ], write:"Your titles and descriptions, and what the preview card showed."},
     {t:"A favicon (works on a phone or a computer, about 10 minutes)", how:[
       "Make a small square picture: a crop of one of your photos works. Save it as a PNG called `favicon.png`. On a phone, Squoosh can resize it (for example to 192 × 192) and save it as PNG (choose **OxiPNG** or **Browser PNG**).",
       "Upload it next to `index.html` on GitHub and add the `<link rel=\"icon\">` line to the `<head>` of each page.",
       "After the deploy, open the site in a new private tab and look at the tab’s icon. Browsers keep favicons for a long time, so it may take a while to change in a normal tab."
     ]}
   ], proof:"Pages with their own titles and descriptions, a link preview card with your picture, and a favicon in the browser tab."},
   read:[
     {book:"mdn", where:"Core → Structuring content with HTML → “What’s in the head? Web page metadata”", note:"Titles, meta descriptions, favicons and other head elements. Google’s own “SEO Starter Guide” (in the Codex entry for this lesson) is good next reading."}
   ]
  },
  /* ===================== LESSON 9 · A first accessibility check ===================== */
  {id:"t2u5-l10", title:"A first accessibility check", minutes:65,
   hook:{q:"A screen reader reads a page aloud. It reaches an image whose HTML is `<img src=\"IMG_2041.jpg\">`, with no alt text. What might the listener hear?", options:["Nothing at all","Something like “image, I M G underscore 2041 dot jpg”","A description of the photo, made by the browser","The page’s title"], answer:1,
     reveal:"Often the file name, read letter by letter. Without alt text, some screen readers fall back to the file name, which tells the listener nothing. Alt text is one of several small things in your HTML that decide whether everyone can use your site. In this lesson you write them, then check a live site with free tools and your own keyboard."},
   goals:[
     "Write useful alt text for photos, decorative images and linked images, and list a page’s alt texts with JavaScript",
     "Put headings in order and write link text that makes sense on its own",
     "Run a ten-minute check of a live site: WAVE, a keyboard test and zoom",
     "Explain what automatic tools can and can’t find"
   ],
   learn:[
    {h:"Who accessibility is for", body:[
      {lead:"An accessible site works for people however they use the web."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. The three **Your turn** tasks, WAVE and the zoom test **work on a phone**. The keyboard test **needs a computer**.",
      "Some people listen to pages with a [[screen-reader|screen reader]], an app that reads the screen aloud. Some use a keyboard instead of a mouse. Some zoom in, use voice control, or read in bright sunlight on a small screen. Some have a broken arm this month. Accessibility means your site works for all of them.",
      "Most of it comes from good HTML that you already know from Unit 2: alt text, headings in order, a page language and clear links. It helps search engines too, because they also read your HTML rather than look at the screen."
    ]},
    {h:"Alt text", body:[
      "Every `<img>` needs an `alt` attribute. [[alt-text-web|Alt text]] is read aloud by screen readers and shown when the image can’t load. What to write depends on the image’s job:",
      {table:[
        ["The image","Alt text","Why"],
        ["A photo that adds information","What it shows that matters here: `alt=\"Six raised beds of young lettuce\"`","Gives listeners the same information"],
        ["A decorative line or pattern","Empty: `alt=\"\"`","Screen readers skip it; there is nothing to miss"],
        ["A logo that links home","Where the link goes: `alt=\"Green Corner Garden home\"`","The alt text is the link’s name"]
      ]},
      "Don’t leave `alt` out completely, and don’t write the file name or “image of…”: screen readers already say it is an image.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In **Your first page**, keep the heading and paragraph and delete the rest. Type three images and a loop that lists their alt texts:",
      {code:'<a href="index.html"><img src="logo.png" alt="Green Corner Garden home"></a>\n<img src="leaf-line.png" alt="">\n<img src="beds.jpg" alt="Six raised beds of young lettuce">\n<script>\nfor (const img of document.querySelectorAll("img")) {\n  console.log(`alt: "${img.alt}"`);\n}\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      {ex:"alt: \"Green Corner Garden home\"\nalt: \"\"\nalt: \"Six raised beds of young lettuce\"", label:"Expected Console output", mono:true},
      "This is what a screen reader has to work with. Now delete ` alt=\"\"` from the second image and check again. Its line becomes `alt: \"\"` too: JavaScript gives an empty string for a missing alt. A screen reader can’t treat a missing alt like an empty one, though: it may read out the file name. So write `alt=\"\"` on purpose, and put it back."
    ]},
    {h:"Headings, language and link text", body:[
      {list:[
        "**Headings in order.** One `<h1>` that names the page, then `<h2>` for its sections, and `<h3>` inside those. Screen reader users jump from heading to heading, like a table of contents.",
        "**Language.** `<html lang=\"en\">` (or your page’s language) tells screen readers how to pronounce the words.",
        "**Link text that makes sense alone.** Screen reader users often list all the links on a page. “Read the menu” makes sense in that list; “click here” doesn’t."
      ]},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Open the Web Lab challenge **Heading levels** (the Practice link below). A recipe page uses bold text instead of headings. Make **Banana Bread** the `<h1>`, and **Ingredients** and **Method** `<h2>` headings. Press **Check**: you should see a ✓.",
      {lab:"wl-headings", t:"Challenge: Heading levels (works on a phone)"},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In **Your first page**, replace your images and script with this paragraph and a script that lists every link’s text:",
      {code:'<p>To see what we grow, <a href="crops.html">click here</a>.</p>\n<script>\nfor (const link of document.querySelectorAll("a")) {\n  console.log(link.textContent);\n}\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      "Press **Check**. The list says only `click here`: no idea where it goes. Rewrite the paragraph as `<p>See <a href=\"crops.html\">what we grow this year</a>.</p>` and check again. Expected: `what we grow this year`."
    ]},
    {h:"Contrast", body:[
      "[[contrast|Contrast]] is the difference between the text color and the background color. Pale gray text on white is hard for many people to read, and for everyone in sunlight. The web’s accessibility standard asks for a contrast of at least **4.5 to 1** for normal text. You don’t need to calculate it: the tools in the next section measure it for you."
    ]},
    {h:"A ten-minute check of your live site", body:[
      {ol:[
        "**WAVE** (`wave.webaim.org`, free from WebAIM; **works on a phone**). Enter your address. It marks the page with icons for errors, such as missing alt text or empty links, and for contrast problems.",
        "**Keyboard test** (**needs a computer**). Click in the address bar, then press [[kbd:Tab]] again and again. Can you always see where you are? Do you reach every link and button, in a sensible order? Does [[kbd:Enter]] follow a link? [[kbd:Shift]] + [[kbd:Tab]] goes back. You should never get stuck.",
        "**Zoom** to 200% (**works on a phone**: pinch; on a computer: [[kbd:Ctrl]] + [[kbd:+]], or [[kbd:Cmd]] + [[kbd:+]] on a Mac). Is everything still readable, without text cut off?",
        "**Optional, on a phone:** turn on VoiceOver (iPhone) or TalkBack (Android) and listen to your page’s headings and images."
      ]},
      {warn:"**Safari on a Mac:** by default, [[kbd:Tab]] moves only between form fields and menus, not links. Use [[kbd:Option]] + [[kbd:Tab]] to reach links, or turn on **Safari → Settings → Advanced → Press Tab to highlight each item on a webpage**. Otherwise you may think your links are broken when they aren’t."},
      {warn:"Tools find only some problems. W3C’s own quick-check guide warns that a page “could seem to pass these checks, yet still have significant accessibility barriers”. WAVE can tell you an image has alt text, but not whether the text is right. That takes a person."},
      {key:"Alt text, ordered headings, a page language, clear link text and good contrast come from your HTML and CSS. Tools find some problems; people find the rest."}
    ]}
   ],
   try:[
    {id:"t2u5-l4-x4", type:"mcq", after:1, q:"The café’s logo appears at the top of every page and is a link back to the home page. What should its alt text be?", options:[
      {t:"`alt=\"Riverside Café home\"`", ok:true, why:"When an image is the only content of a link, its alt text is the link’s name, so it should say where the link goes."},
      {t:"`alt=\"\"`", why:"Empty alt is for decorative images. Here it would leave the link with no name at all."},
      {t:"`alt=\"logo.png\"`", why:"A file name tells listeners nothing useful."},
      {t:"`alt=\"Image of a blue and white logo with a coffee cup\"`", why:"Screen readers already say it’s an image or link; what matters is the link’s purpose, not the drawing."}
    ]},
    {id:"t2u5-l10-x1", type:"spot", after:2, mono:true, q:"Here is part of Ana’s page about her choir. Tap every line that makes the page harder to use with a screen reader.", ask:"harder with a screen reader", parts:[
      {t:"<h1>Riverside Choir</h1>", flag:false, why:"One `<h1>` naming the page: good."},"\n",
      {t:"<h3>Concerts</h3>", flag:true, why:"It skips from `<h1>` to `<h3>`. A section heading one level below the `<h1>` is an `<h2>`."},"\n",
      {t:"<img src=\"choir.jpg\" alt=\"The choir singing on the town hall steps\">", flag:false, why:"Alt text that says what the photo shows: good."},"\n",
      {t:"<img src=\"swirl.png\">", flag:true, why:"No `alt` at all. If the swirl is decorative, it needs `alt=\"\"`, so screen readers skip it instead of reading the file name."},"\n",
      {t:"<p>Tickets: <a href=\"tickets.html\">click here</a></p>", flag:true, why:"In a list of links, “click here” says nothing. Use link text such as “Buy concert tickets”."},"\n",
      {t:"<p><a href=\"join.html\">Join the choir</a></p>", flag:false, why:"Link text that makes sense on its own: good."}
    ]},
    {id:"t2u5-l10-x2", type:"mcq", after:4, q:"Dmitri does the keyboard test in Safari on his Mac. Pressing Tab jumps from the search box straight past all his links. What’s the most likely reason?", options:[
      {t:"Safari’s Tab skips links unless he uses Option + Tab or changes a setting", ok:true, why:"Right. By default, Safari’s Tab moves only between fields and menus. Option + Tab reaches links, or he can turn on “Press Tab to highlight each item on a webpage” in Safari’s Advanced settings."},
      {t:"His links are broken and must be rewritten", why:"Probably not. Safari skips links with Tab by default, so first try Option + Tab or another browser."},
      {t:"Links can never be reached with a keyboard", why:"Links are one of the main things a keyboard user moves between. In most browsers, Tab reaches them."},
      {t:"He must turn on a screen reader before Tab works", why:"The keyboard test doesn’t need a screen reader. In Safari, Tab simply skips links by default."}
    ]},
    {id:"t2u5-l4-x5", type:"sort", after:4, q:"Kenji ran WAVE on his site. Which problems can an automated checker reliably find, and which need a person to judge?", buckets:["A tool can find it","Needs human judgment"], items:[
      {t:"An image with no alt attribute at all", b:0, why:"The tool can see the attribute is missing."},
      {t:"Gray text on a white background below 4.5:1 contrast", b:0, why:"Contrast between solid colors is a calculation tools do well."},
      {t:"A link with no text inside it", b:0, why:"Empty links are easy to detect in the HTML."},
      {t:"Alt text that describes the wrong photo", b:1, why:"A tool can see alt text exists, but not whether it matches the image."},
      {t:"Keyboard focus that jumps around in a confusing order", b:1, why:"Whether the order makes sense needs someone to tab through and judge."},
      {t:"A page title that doesn’t describe the page", b:1, why:"A tool can see a title exists; only a person can tell if it’s meaningful."}
    ]}
   ],
   apply:{intro:"Check your live site. The first task works on a phone; the second needs a computer.", tasks:[
     {t:"Fix what WAVE finds (works on a phone, about 20 minutes)", how:[
       "Open wave.webaim.org, enter your site’s address, and look at the errors and contrast results.",
       "On GitHub, fix what you can: alt text, heading levels, link text, colors in `style.css`. Commit each fix with a clear message.",
       "Check that each page has `<html lang=\"en\">` (or its language) at the top.",
       "Zoom to 200% (pinch on a phone) and check that everything is still readable.",
       "Run WAVE again after the deploy."
     ], write:"What WAVE found, and what you fixed."},
     {t:"Keyboard test (needs a computer, about 10 minutes)", how:{
       win:["**Windows 10 or 11:** open your live site in Chrome or Edge. Click in the address bar.","Press Tab again and again. Write down each link or button you reach, in order, and whether you could see where you were.","Press Enter on a link to check it opens. Press Shift + Tab to go back."],
       mac:["Open your live site in Chrome or Safari. Click in the address bar. (Firefox on a Mac also skips links with Tab unless Keyboard navigation is turned on in System Settings, so Chrome is the easiest choice.)","Press Tab again and again (in Safari: Option + Tab, or turn on **Settings → Advanced → Press Tab to highlight each item on a webpage**). Write down each link you reach, in order, and whether you could see where you were.","Press Return on a link to check it opens. Press Shift + Tab to go back."],
       chromeos:["Open your live site in Chrome. Click in the address bar.","Press Tab again and again. Write down each link or button you reach, in order, and whether you could see where you were.","Press Enter on a link to check it opens. Press Shift + Tab to go back."],
       phone:["This test needs a keyboard. If you have only a phone, skip it for now, or ask someone with a computer to try it with you. Your phone’s screen reader (VoiceOver or TalkBack) is the phone’s own way to test, and it is optional."]
     }, write:"The links in the order you reached them, and anything you couldn’t see or reach."}
   ], proof:"A WAVE report with no errors you could fix left, headings in order, clear link text, and (on a computer) a keyboard test of your live site."},
   read:[
     {book:"mdn", where:"Core → Accessibility → “Accessibility tooling and assistive technology”"},
     {book:"mdn", where:"Core → Accessibility → “HTML: A good basis for accessibility”"}
   ]
  },
  /* ===================== LESSON 10 · Looking after a live site ===================== */
  {id:"t2u5-l5", title:"Looking after a live site", minutes:70,
   hook:{q:"Your site has been online for three years and you haven’t touched it. Which of these is most likely to have stopped working?", options:["Your HTML, because browsers dropped support for it","Some of your links to other people’s websites","Your CSS, because the language changed","Your GitHub Pages site, deleted for being inactive"], answer:1,
     reveal:"Links to other sites. Browsers work hard to keep old HTML and CSS working, but other people move, rename and delete pages all the time, so outside links slowly break. A live site needs light, regular care. In this lesson you rename a page without breaking links to it, date your content, and practice getting an old version of a file back."},
   goals:[
     "Keep a site current with a simple routine",
     "Find broken links, and rename a page without breaking links to it",
     "Use a file’s history to restore an earlier version, and keep a second backup copy",
     "Work through a calm, outside-in checklist when the site breaks"
   ],
   learn:[
    {h:"A site is a garden, not a statue", body:[
      {lead:"Publishing is the start, not the end. A little care, regularly, keeps a site trustworthy."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The three **Your turn** tasks use your GitHub repository and **work on a phone**. The backup download is easier on a computer, but also works on a phone.",
      "Opening hours change, events pass, people leave the club, and other websites move. A page with an old price or a dead link loses visitors’ trust quickly. A static site needs much less care than a dynamic one: there is no server program of yours to update and no database to back up.",
      {table:[
        ["How often","What to do"],
        ["After every change","Open the live page on a phone and a computer; check the Actions run is green"],
        ["Every month","Check the links; read the home page as a newcomer would; update dates and events"],
        ["Every few months","Run PageSpeed Insights and WAVE again; download a backup copy"],
        ["Every year","Check the domain’s renewal date and payment card; check who has access; reread your privacy note"]
      ]},
      {tip:"Put these in your calendar as repeating reminders now, while you remember. A five-minute check each month is easier than a weekend of repairs after two years."}
    ]},
    {h:"Broken links", body:[
      "A [[broken-link|broken link]] leads to an error, usually a 404. Links to your **own** pages break when you rename or move a file, or change its capitals. Links to **other** sites break when those sites change or close.",
      {list:[
        "**Small site:** tap through every link yourself once a month.",
        "**Bigger site:** use a link checker. The W3C Link Checker (`validator.w3.org/checklink`) is free and checks a page’s links for you; it works in a phone’s browser.",
        "**Fix** a broken link by updating the address, by linking to an archived copy, or by removing the link if the page is gone for good."
      ]},
      "**Renaming your own page?** Other sites, search engines and people’s bookmarks may still use the old address. GitHub Pages doesn’t let you set up automatic forwarding on the server. So the kind solution is to leave a small page at the old name that links to the new one:",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>This page has moved · Green Corner Garden</title>\n<link rel="stylesheet" href="style.css">\n</head>\n<body>\n<h1>This page has moved</h1>\n<p>You can find it at <a href="about-us.html">About us</a>.</p>\n</body>\n</html>', lang:"html", label:"about.html, left at the old address"},
      {h:"Your turn 1 · works on a phone · about 12 minutes"},
      "Rename your about page and leave a forwarding page behind:",
      {ol:[
        "On GitHub, open `about.html`, select the pencil, and change the name at the top to `about-us.html`. Commit with the message `Rename about page`.",
        "Select **Add file → Create new file**. Name it `about.html` and type the page above. Commit with the message `Leave a note at the old about address`.",
        "Open `index.html` and change its link to `<a href=\"about-us.html\">About us</a>`, so your own site goes straight to the new name. Commit.",
        "After the deploy, open `…/garden-club/about.html` in a private tab: you see **This page has moved**. Tap the link: the about page opens at its new address."
      ]}
    ]},
    {h:"Keeping content current", body:[
      {list:[
        "**Facts first.** Dates, prices, times, names and contact details go out of date fastest. A line such as “Last updated: December 2026” tells visitors how fresh the page is, and reminds you.",
        "**Small changes, checked.** Change one thing, commit with a clear message, check the live site. If something breaks, you know which change did it.",
        "**Outside code.** If your page loads scripts, fonts or widgets from other sites, each one can change or disappear. Use as few as you need, from sources you trust.",
        "**Test widely.** After bigger changes, look at your site in two browsers and on a phone."
      ]},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "On GitHub, open `index.html` and select the pencil. Just before `</body>`, add a line with this month and year:",
      {code:'<p>Last updated: December 2026</p>', lang:"html", label:"Type this, with the real month and year"},
      "Commit with the message `Add last-updated line`. After the deploy, check the live page in a private tab."
    ]},
    {h:"Backups: the repository remembers", body:[
      "Your repository already keeps every version of every file: each commit is saved. To see a file’s past, open the file on GitHub and select **History**. Each row is one commit, with its message and date.",
      "**To get an earlier version back** through the website:",
      {ol:[
        "Open the file’s **History** and find the version you want, by its message and date.",
        "On that row, select the **<>** button (its label says something like “View code at this point”). GitHub shows the files as they were then.",
        "Open the file and copy all of it. The **Copy raw file** button above the file (two overlapping squares) copies the whole file at once, which is easiest on a phone. (On a narrow screen, it may be inside a **⋯** menu.)",
        "Go back to the repository’s main page, so you are on the `main` branch again (GitHub won’t let you edit an old version). Open the current file, select the pencil, select all the text and paste over it. Commit with a message such as `Restore home page from 3 May`."
      ]},
      "The mistake stays in the history too, and that is fine: history is a record, not a judgment.",
      {h:"Your turn 3 · works on a phone · about 12 minutes"},
      {ol:[
        "On GitHub, open `index.html`, select the pencil, and delete your **Last updated** line from Your turn 2, as if by mistake. Commit with the message `Oops: removed a line`.",
        "Now restore the version before it, with the four steps above.",
        "Check the file: the **Last updated** line is back. In the file’s History, the newest three commits tell the story: the line added, removed and restored."
      ]},
      "One copy in one account isn’t a full {{backup|backup}} plan. If you lose access to the account, or the repository is deleted, that copy is gone. Every few months, on the repository’s main page, select **Code → Download ZIP**, and keep the file somewhere else, such as cloud storage or an external drive.",
      {warn:"Some important things aren’t in the repository at all: your DNS records, the registrar login and renewal date, your Pages settings, and any form service you signed up for. Keep a short private note of them, not in the public repository. Then you, or the person after you, can rebuild the setup."}
    ]},
    {h:"When it breaks: a calm checklist", body:[
      "Something is wrong and visitors are telling you. Breathe, then work from the outside in:",
      {fig:'<svg viewBox="0 0 340 452"><defs><marker id="u25a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="20" y="6" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="29" text-anchor="middle">1. Is it just you?</text><text class="s" x="170" y="49" text-anchor="middle">private tab, mobile data, other device</text><path class="d-ink" d="M170 62L170 78" stroke-width="2" marker-end="url(#u25a5)"/><rect class="d-lup" x="20" y="80" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="103" text-anchor="middle">2. Is GitHub having problems?</text><text class="s" x="170" y="123" text-anchor="middle">check githubstatus.com</text><path class="d-ink" d="M170 136L170 152" stroke-width="2" marker-end="url(#u25a5)"/><rect class="d-gold" x="20" y="154" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="177" text-anchor="middle">3. Did the last deploy fail?</text><text class="s" x="170" y="197" text-anchor="middle">Actions tab: read the log, re-run</text><path class="d-ink" d="M170 210L170 226" stroke-width="2" marker-end="url(#u25a5)"/><rect class="d-gold" x="20" y="228" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="251" text-anchor="middle">4. Did a recent change break it?</text><text class="s" x="170" y="271" text-anchor="middle">a file’s History: compare, restore</text><path class="d-ink" d="M170 284L170 300" stroke-width="2" marker-end="url(#u25a5)"/><rect class="d-sage" x="20" y="302" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="325" text-anchor="middle">5. Using your own domain?</text><text class="s" x="170" y="345" text-anchor="middle">renewal, DNS records, certificate</text><path class="d-ink" d="M170 358L170 374" stroke-width="2" marker-end="url(#u25a5)"/><rect class="d-rose" x="20" y="376" width="300" height="56" rx="8" stroke-width="2"/><text x="170" y="399" text-anchor="middle">6. Still stuck? Ask for help</text><text class="s" x="170" y="419" text-anchor="middle">GitHub Community: Pages category</text></svg>', alt:"A checklist of six boxes from top to bottom. 1, is it just you? Try a private tab, mobile data or another device. 2, is GitHub having problems? Check githubstatus.com. 3, did the last deploy fail? Actions tab: read the log, re-run. 4, did a recent change break it? A file’s History: compare, restore. 5, using your own domain? Check renewal, DNS records and certificate. 6, still stuck? Ask for help in the GitHub Community Pages category.", cap:"Work from the outside in: the first checks are the quickest, and each one rules out a whole group of causes."},
      {list:[
        "**Just you?** If it works in a private tab or on mobile data, the problem is your cache or your network, not the site.",
        "**GitHub’s side?** The status page lists problems. If there is one, wait, then run the deploy again (Lesson 5).",
        "**Failed deploy?** The log names the step that failed.",
        "**Your change?** Look at the last commit in History; restore the old version of the file if needed.",
        "**Domain?** An expired registration, a changed DNS record or a missing `CNAME` file all show up here (Lesson 6).",
        "**Asking for help:** say what you expected, what happened, the exact error message, your site’s address and what you have tried. GitHub’s troubleshooting articles point to the Pages category of the GitHub Community discussions."
      ]},
      {key:"Small regular checks, a forwarding page when you rename, a second backup copy, and a calm outside-in checklist keep a hobby site healthy for years."}
    ]}
   ],
   try:[
    {id:"t2u5-l5-x1", type:"mcq", after:1, q:"Hana renamed `menu.html` to `food.html` and updated her own links. A local newspaper’s article still links to `menu.html`. What’s the kindest fix on GitHub Pages?", options:[
      {t:"Keep a small `menu.html` that says the page has moved and links to `food.html`", ok:true, why:"GitHub Pages has no server redirects, so a small page at the old address keeps outside links and bookmarks working."},
      {t:"Ask everyone who ever linked to the page to change their link", why:"She can’t reach everyone, and bookmarks and search results would still break."},
      {t:"Do nothing: search engines will sort it out", why:"Search engines may update over time, but the newspaper’s link and people’s bookmarks will show a 404."},
      {t:"Rename `food.html` back and give up on the new name", why:"That works but isn’t necessary: a forwarding page keeps both."}
    ]},
    {id:"t2u5-l5-x2", type:"sort", after:3, q:"Oluwaseun is writing down how to rebuild his site from scratch. Which things are saved in the repository’s history, and which must he note separately (privately)?", buckets:["In the repository","Note it separately"], items:[
      {t:"index.html and the other pages", b:0, why:"Every committed file and its past versions are in the repository."},
      {t:"The images folder", b:0, why:"Uploaded images are committed files like any other."},
      {t:"The CNAME file with his domain", b:0, why:"Saving a custom domain (when publishing from a branch) commits this file."},
      {t:"The DNS records at his DNS provider", b:1, why:"DNS is kept with the DNS provider, not in GitHub."},
      {t:"The registrar login and the renewal date", b:1, why:"These are with the registrar; a private note helps him (or a successor) find them."},
      {t:"The settings of his contact-form service", b:1, why:"The form service keeps its own settings and stored messages."}
    ]},
    {id:"t2u5-l5-x6", type:"order", after:4, q:"Visitors say Sione’s site is down. Put his checks in the order of this lesson’s outside-in checklist.", items:[
      {t:"Open the site in a private window and on mobile data", why:"First rule out his own cache or network: it may not be down at all."},
      {t:"Check GitHub’s status page for incidents", why:"If GitHub has a problem, nothing in his repository will fix it."},
      {t:"Open the Actions tab and read the latest deploy’s log", why:"A failed deploy is the next most likely cause, and the log says why."},
      {t:"Look at his most recent commit and compare it with the one before", why:"If the deploy worked, his last change may have broken the page."},
      {t:"Ask in the GitHub Community Pages discussions, with details", why:"After the checks, a clear question with the error text gets the best help."}
    ]},
    {id:"t2u5-l5-x7", type:"match", after:4, q:"Match each maintenance problem with the best tool or place to check.", pairs:[
      ["Some links on the site lead to 404s","A link checker such as the W3C Link Checker","It follows each link and reports the broken ones."],
      ["Pages have become slow to load","PageSpeed Insights","It measures performance and lists what to fix, often images."],
      ["New images may be missing alt text","WAVE","It flags images without alt text and other errors."],
      ["The menu page looked better last month","The file’s History on GitHub","Every committed version is kept; you can restore one."],
      ["The site vanished the day after the domain’s renewal date","The registrar account","An expired registration stops the domain working."]
    ]}
   ],
   apply:{intro:"Set up the habits that keep your site healthy.", tasks:[
     {t:"Check your links and make a calendar (works on a phone, about 15 minutes)", how:[
       "Tap every link on your site, or paste a page’s address into the W3C Link Checker (validator.w3.org/checklink). Fix anything broken.",
       "Add repeating reminders to your calendar. Every month: links, dates and events. Every three months: PageSpeed Insights, WAVE and a backup. Every year: the domain renewal, account access and the privacy note."
     ], write:"Broken links you found and fixed, and the reminders you set."},
     {t:"Make a backup copy (about 10 minutes)", how:{
       win:["**Windows 10 or 11:** on your repository’s main page, select **Code → Download ZIP**.","Move the ZIP into a cloud storage folder (such as OneDrive) or onto a USB drive."],
       mac:["On your repository’s main page, select **Code → Download ZIP**.","Move the ZIP into a cloud storage folder (such as iCloud Drive) or onto an external drive."],
       chromeos:["On your repository’s main page, select **Code → Download ZIP**.","In the Files app, move the ZIP into Google Drive or onto an external drive."],
       phone:["On the repository’s main page in your phone’s browser, tap **Code → Download ZIP**. If you don’t see it, switch to the desktop version of the page: in Safari, tap **aA** (or the page menu) → **Request Desktop Website**; in Chrome, tap **⋮** → **Desktop site**.","**iPhone:** the ZIP goes to Files → Downloads; move it to iCloud Drive or another cloud service. **Android:** it goes to Downloads; move it to Google Drive or another cloud service (app names vary by phone maker)."]
     }},
     {t:"A private setup note (works on a phone, about 10 minutes)", how:[
       "Open a private place to write in: a notes app or a password manager, not the repository.","Write down your site’s address, the repository’s name and the Pages settings (branch and folder).","If you have a domain, add its registrar, its renewal date and its DNS records.",
       "Add who else should be able to look after the site if you can’t, and how they would reach these details."
     ]}
   ], proof:"A link-checked site with a forwarding page and a “Last updated” line. A restore practiced from History. A ZIP backup in a second place. A private setup note."},
   read:[
     {book:"ghdocs", where:"GitHub Pages → “Troubleshooting 404 errors for GitHub Pages sites”"},
     {book:"ghdocs", where:"GitHub Actions → Manage workflow runs → “Re-running workflows and jobs”", note:"How to run a failed Pages deploy again from the Actions tab."}
   ]
  },
  /* ===================== LESSON 11 · Privacy, contact forms and secrets ===================== */
  {id:"t2u5-l11", title:"Privacy, contact forms and secrets", minutes:65,
   hook:{q:"Your static site has no cookies, no forms and no visitor statistics. Does anyone record anything when a person visits it?", options:["No: a static site records nothing at all","Yes: the host may log visitors’ IP addresses","Only if the visitor is signed in to GitHub","Only if the site has its own domain name"], answer:1,
     reveal:"Yes. GitHub says that when someone visits a GitHub Pages site, the visitor’s IP address (the number of their connection) is logged and stored for security purposes. Other hosts keep similar logs. Things you **add** to a page can collect much more. This lesson covers what a site collects, how to add a contact form carefully, and how to keep secrets out of a public repository."},
   goals:[
     "List what a small static site and the things added to it may collect about visitors",
     "Explain when cookies need visitors’ consent, using the EU as one example, without treating it as legal advice",
     "Build a contact form that sends to a form service, with a hidden field that catches spam",
     "Keep secrets and personal data out of a public repository, and know what to do if one gets in"
   ],
   learn:[
    {h:"What your site collects", body:[
      {lead:"A plain site of your own files collects very little. What you add can collect much more."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. The three **Your turn** tasks and the Apply tasks **work on a phone**.",
      "When someone visits a GitHub Pages site, GitHub logs and stores the visitor’s **IP address** for security purposes. An IP address is the number that identifies an internet connection. Other hosts keep similar logs. Their privacy statements say what they keep and for how long.",
      "Things you add to your pages can collect more. Each of these makes the visitor’s browser contact another company:",
      {table:[
        ["You add…","It may…"],
        ["Visitor statistics ([[web-analytics|web analytics]])","Set cookies, and send the IP address and the pages viewed to a company"],
        ["An embedded video or map","Set the video or map company’s cookies when the page loads"],
        ["Fonts from another server","Send each visitor’s IP address to that server"],
        ["A contact form service","Store names, email addresses and messages"]
      ]},
      "A [[cookie]] is a small piece of information that a website stores in the visitor’s browser, so it can recognize the browser next time."
    ]},
    {h:"Cookies and consent", body:[
      "**The rules depend on where you and your visitors are, and they change.** As one example, the EU’s official guidance for businesses says sites need visitors’ consent **before** setting cookies used for things like visitor statistics or advertising. Cookies that are strictly needed for something the visitor asked for (such as a shopping basket) don’t need consent. Other countries have different rules.",
      {list:[
        "**Collect less.** The simplest privacy plan is not to collect what you don’t need. Many small sites need no visitor statistics at all.",
        "**If you add statistics,** choose a tool that counts visits without following people across other sites, and read what it collects.",
        "**A [[cookie-banner|cookie banner]] doesn’t make anything allowed by itself.** It is only a way of asking. Where consent is needed, the cookies must wait until the visitor agrees. The EU’s guidance also says withdrawing consent must be as easy as giving it."
      ]},
      {warn:"This lesson is general information, not legal advice. For a site with real visitors, read the guidance of the data-protection authority where you live."}
    ]},
    {h:"Contact forms and spam", body:[
      "A static site can’t receive form messages by itself (Lesson 1): nothing on the server can store them. Your options:",
      {table:[
        ["Option","Good","Watch out"],
        ["Show an email address","Simple, no extra service","Spam: programs collect addresses from pages"],
        ["Link to a hosted form (such as Google Forms or Microsoft Forms)","Free; answers are collected for you","Visitors’ answers go to that company"],
        ["A form on your page that sends to a form service","Looks like part of your site","Free plans have limits; the service stores visitors’ messages"]
      ]},
      "With a form service, you sign up and get an address to send to. Your form’s `action` attribute is that address, and `method=\"post\"` sends the message inside the request, not as part of the address.",
      "**Spam** finds every public form. A common defense is a [[honeypot-field|honeypot field]]: an extra field that is hidden from people. Programs that send spam tend to fill in every field they find, so a message with that field filled in is probably spam, and the service can reject it. Form services usually also offer a challenge such as a CAPTCHA (a small test, such as “tick the box”) and limits on how often one sender can submit. Turn them on.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "In **Your first page**, keep the heading and paragraph and delete the rest. Type this form. The `action` address is an invented example: a real form service gives you your own.",
      {code:'<form action="https://forms.example.com/f/garden" method="post">\n<label for="email">Your email</label>\n<input id="email" name="email" type="email" required>\n<label for="msg">Message</label>\n<textarea id="msg" name="message" required></textarea>\n<input class="hp" name="website" tabindex="-1" autocomplete="off">\n<button type="submit">Send</button>\n</form>\n<style>\n.hp { display: none; }\n</style>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      {list:[
        "The Preview shows two labeled boxes and a **Send** button. The third `<input>`, the honeypot, doesn’t show: the CSS rule `display: none` hides it from people.",
        "`tabindex=\"-1\"` means keyboard users never land on it, and `autocomplete=\"off\"` stops the browser from filling it in.",
        "`required` makes the browser ask for an email and a message before it sends anything (Unit 2).",
        "In the Lab, **Send** does nothing: the Lab doesn’t let forms leave the page. On a real site, the message would go to the form service."
      ]},
      "Press **Check** (the ticks are still about the heading and paragraph). Each form service tells you the exact name to give its honeypot field, so use the one in its instructions."
    ]},
    {h:"Saying what you collect", body:[
      "A short [[privacy-policy|privacy notice]] in plain words is enough for a small site. Say who runs the site and how to contact them, what is collected, which outside services receive data (the host, the form service, any statistics), how long you keep messages, and how people can ask for their data to be deleted.",
      "Visitors’ names, email addresses and messages are [[personal-data|personal data]]. Never put your home address or private phone number on a public site unless you need to.",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "In **Your first page**, replace the form with a privacy notice for the garden site. Use headings in order (Lesson 9):",
      {code:'<h2>Privacy</h2>\n<p>This site is run by the Green Corner Garden group.</p>\n<h3>What we collect</h3>\n<ul>\n<li>Our host, GitHub, logs visitors’ IP addresses for security.</li>\n<li>Our contact form sends your email and message to our form service.</li>\n</ul>\n<h3>Your messages</h3>\n<p>We delete messages after one year. Ask us any time to delete yours sooner.</p>', lang:"html", label:"Type this, then change it", weblab:"wl-first-page"},
      "Press **Check** and look at the Preview: a heading, two smaller headings, a list and two paragraphs. Now change the notice so it is true for **your** site: remove the form line if you have no form, and add any service your pages load from."
    ]},
    {h:"Secrets and accounts", body:[
      {list:[
        "**No secrets in the repository.** A public repository shows every file and every past version. Never commit passwords or [[secret-key|secret keys]]: long codes that work like passwords for a service, also called API keys or tokens. GitHub may block an upload that contains a secret it recognizes, but don’t rely on that.",
        "**If a secret does get committed,** treat it as stolen. Go to the service at once and turn the key off or change the password (this is called **revoking** it), then make a new one. Deleting the file isn’t enough: the old version stays in the history, and programs search public repositories for keys all the time.",
        "**Personal data stays out too:** member lists, phone numbers, private notes. A public repository shows them to anyone, even if no page links to them.",
        "**Secure your accounts.** Use a unique password and two-factor authentication on GitHub, your registrar and any form service (Lesson 2). Whoever controls those controls your site.",
        "**Be choosy about outside scripts.** A script you load from another site can do anything your own JavaScript can do on your page. Add only code you understand, from sources you trust."
      ]},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Before you upload a batch of files, it helps to look at their names. Write a small checker. In **Your first page**, replace the notice with this script:",
      {code:'<script>\nconst files = ["index.html", "style.css", "volunteers.csv", "api-keys.txt", "images/beds.jpg", "draft-private.html"];\nfor (const f of files) {\n  if (f.includes(".csv") || f.includes("key") || f.includes("private")) {\n    console.log(`Check before uploading: ${f}`);\n  }\n}\n<\/script>', lang:"html", label:"Type this", weblab:"wl-first-page"},
      {ex:"Check before uploading: volunteers.csv\nCheck before uploading: api-keys.txt\nCheck before uploading: draft-private.html", label:"Expected Console output", mono:true},
      "`||` means “or”: one match is enough (Unit 4). Now add `\"passwords.txt\"` to the list and a fourth test, `|| f.includes(\"password\")`, and check again: four lines. A name check is only a first filter: a file called `notes.txt` could still hold a password. Open and read anything you are unsure about.",
      {key:"Collect only what you need, say what you collect, send forms to a service with spam protection, and keep secrets and personal data out of the repository."}
    ]}
   ],
   try:[
    {id:"t2u5-l5-x4", type:"mcq", after:1, q:"Ana wants to add a visitor-counting script to her choir’s site, which has visitors from several countries. Which statement is the most accurate?", options:[
      {t:"It depends on what the script does and which laws apply", ok:true, why:"Rules differ by place and by what the tool stores or sends. In the EU, for example, the guidance names analytics cookies among those that need consent before being set."},
      {t:"Every website everywhere must show a cookie banner by law", why:"Requirements depend on the law and on what the site does. A plain static site that sets no cookies may need no banner at all."},
      {t:"A cookie banner makes any tracking legal", why:"Where consent is required, cookies mustn’t be set until the visitor agrees, and withdrawing consent must be easy. A banner alone doesn’t do that."},
      {t:"Privacy laws only apply to big companies", why:"Many data-protection laws apply to any organization or person running a site that handles personal data. Some exceptions vary by country."}
    ]},
    {id:"t2u5-l11-x1", type:"mcq", after:2, q:"Kai adds a honeypot field to his contact form. What should it look like to real visitors?", options:[
      {t:"They shouldn’t see it at all", ok:true, why:"Right. It is hidden from people (for example with `display: none`) and skipped by the keyboard. Only spam programs, which fill in every field, put anything in it."},
      {t:"A box labeled “Leave this empty”, near the top", why:"Some people would fill it in by mistake, and their messages would be rejected. A honeypot is hidden."},
      {t:"A box that asks for the visitor’s password", why:"A contact form should never ask for a password, and GitHub says Pages sites shouldn’t be used for sending passwords."},
      {t:"A small puzzle to solve before sending", why:"That is a CAPTCHA, a different defense. A honeypot is a hidden field."}
    ]},
    {id:"t2u5-l5-x5", type:"spot", after:4, q:"Mei is about to make her club’s repository public. Here is its file list. Tap every file that shouldn’t be in a public repository.", ask:"shouldn’t be public", mono:true, parts:[
      {t:"index.html", flag:false, why:"The site’s home page: meant to be public."},"\n",
      {t:"style.css", flag:false, why:"Every visitor downloads it anyway."},"\n",
      {t:"config.js   (contains apiKey = \"sk_live_…\")", flag:true, why:"A live secret key. Remove it and revoke it at the service; keys must never be committed."},"\n",
      {t:"members.csv   (names, emails, phone numbers)", flag:true, why:"Personal data. A public repository shows it to anyone, even if no page links to it."},"\n",
      {t:"images/logo.svg", flag:false, why:"The club’s logo is part of the site."},"\n",
      {t:"404.html", flag:false, why:"The custom error page: meant to be public."},"\n",
      {t:"notes/committee-minutes-private.txt", flag:true, why:"Private notes don’t belong in a public repository."}
    ]},
    {id:"t2u5-l5-x3", type:"mcq", after:4, q:"Dmitri committed a file containing an API key for a map service to his public repository. Ten minutes later he deleted the file in a new commit. Is he safe now?", options:[
      {t:"No: the key is still in the history", ok:true, why:"Anyone can open the earlier commit. A leaked key must be treated as stolen: revoke it at the map service and create a new one."},
      {t:"Yes: deleting the file removes it from GitHub", why:"Deleting creates a new commit; the old version, with the key, is still in the history."},
      {t:"Yes, as long as the repository has few visitors", why:"Automated tools scan public repositories for keys all the time. Visitor numbers don’t matter."},
      {t:"He should make the repository private and keep the key", why:"On the free plan that would also stop Pages, and the key may already have been copied. Revoke it."}
    ]},
    {id:"t2u5-l5-x8", type:"explain", after:4, q:"Someone commits a file containing an API key to a public GitHub repository, notices, and deletes the file in the next commit. Explain why the key is still exposed and what they must do.", size:"2–3 sentences", hint:"What does a repository remember?", model:"A public repository shows every file and every past version. Deleting a file only adds a new commit. The old version, key included, stays in the history where anyone can find it. So the key must be treated as stolen. They should revoke or change it at the service straight away, so the leaked key stops working. From then on, they should keep secrets out of the repository.", points:["Says the repository keeps every past version in its history", "Says deleting the file doesn’t remove the old version", "Says to treat the key as stolen and revoke or change it at the service", "Says never to commit secrets"]}
   ],
   apply:{intro:"Check your own site for privacy and safety. All of this works in a browser on a phone or a computer.", tasks:[
     {t:"A privacy and security check (works on a phone, about 25 minutes)", how:[
       "Open every file in your repository, and the README. Remove anything personal or secret. If you find a secret, turn it off at its service first, then remove the file.",
       "Make sure two-factor authentication is on for GitHub, and for your registrar and any form service you use.",
       "List everything your pages load from other servers: fonts, scripts, videos, maps, statistics. Remove what you don’t need.",
       "Add a short privacy notice to your site, as a page or a section at the bottom of the home page. Keep it true and simple."
     ], write:"What you removed or changed, and your privacy notice."}
   ], proof:"A repository with no secrets or personal data in it. Two-factor authentication on your accounts. A privacy notice on your site. A contact form with a honeypot field in the Web Lab."},
   read:[
     {book:"ghdocs", where:"GitHub Pages → “What is GitHub Pages?” (the section on data collection)"},
     {book:"mdn", where:"Background reading: Extensions → Server-side websites → First steps → “Website security”", note:"Written for server-side sites; the parts on HTTPS and on not trusting what browsers send apply to everyone."}
   ]
  }
  ],
  checkpoint:["t2u5-q02","t2u5-q05","t2u5-q11","t2u5-q14","t2u5-q52","t2u5-q20","t2u5-q23","t2u5-q30","t2u5-q33","t2u5-q64","t2u5-q44","t2u5-q38"],
  cpBank:[
    {id:"t2u5-cp01", lesson:"t2u5-l1", level:1, q:"Ama has just deployed a new version of her club’s site. What’s the best habit right after every deploy?", options:[{t:"Nothing: if the upload worked, the live site must be right", why:"An upload can succeed while a path, link or capital letter is still wrong. Only the live site shows what visitors get."}, {t:"Check only the copy of the files on her own device", why:"Her own files may differ from what was uploaded. Visitors see the live address, so that’s the one to check."}, {t:"Open the live address on a phone and a computer", ok:true, why:"Deploying replaces the live site. Checking the real address straight away catches problems before visitors do."}, {t:"Delete the old files from her device", why:"Her own files are her working copy and a backup. Deleting them doesn’t check anything."}]},
    {id:"t2u5-cp02", lesson:"t2u5-l1", level:2, q:"Rui has just registered `rui-bakes.example`, but nothing appears when he visits it. His site’s files are still only on his laptop. What’s missing?", options:[{t:"Nothing: he just needs to wait for the domain to start working", why:"Waiting won’t create a site. The name has nowhere to point until the files are on a host."}, {t:"A host for the files, and DNS pointing the name at it", ok:true, why:"A domain is only a name. The files need an always-on host, and DNS links the name to it."}, {t:"An HTTPS certificate for his laptop", why:"Certificates are for servers that answer visitors. His laptop isn’t one, and the files must be hosted first."}, {t:"A more expensive ending, such as `.com`", why:"Every ending works the same way. The missing pieces are hosting and DNS."}]},
    {id:"t2u5-cp03", lesson:"t2u5-l7", level:1, q:"Sara wants to swap `images/team.jpg` on her GitHub Pages site for a newer photo, without changing any HTML. What should she do?", options:[{t:"Upload the new photo as `team.jpg` into `images`", ok:true, why:"Uploading a file with exactly the same name and path replaces it. The HTML still points to the same address, so the new photo shows."}, {t:"Upload it as `Team.jpg` at the top of the repository", why:"The capital T and the different folder make it a different file. The page would still show the old photo."}, {t:"Delete the repository and create a new one", why:"That’s far more work and throws away the history. Replacing one file is enough."}, {t:"Change the photo in her browser’s Inspector", why:"Inspector changes affect only her own copy until she reloads. Visitors would see nothing new."}]},
    {id:"t2u5-cp04", lesson:"t2u5-l2", level:2, q:"Kai’s repository keeps a program’s code at the top level and its website in a folder called `docs`. What should he choose in **Settings → Pages**?", options:[{t:"Deploy from a branch: `main`, folder `/ (root)`", why:"Pages would then publish the top level, where there is only code and no `index.html`."}, {t:"Make the repository private first", why:"On GitHub’s free plan, a private repository can’t publish with Pages at all."}, {t:"Rename the `docs` folder to `index.html`", why:"`index.html` is a file name, not a folder. He needs the `/docs` publishing source."}, {t:"Deploy from a branch: `main`, folder `/docs`", ok:true, why:"`/docs` is the folder choice for a project that keeps its website beside other code."}]},
    {id:"t2u5-cp05", lesson:"t2u5-l7", level:3, q:"Priya’s project site is at `your-username.github.io/portfolio/`, and every link and image uses a relative path. She moves the files to a repository named `your-username.github.io` and publishes it the same way. What happens?", options:[{t:"Every link breaks, because relative paths include the old repository name", why:"A relative path starts from the page’s own folder, so it never mentions the repository. The whole folder can move and the paths still match."}, {t:"She must add `/portfolio/` to the start of every path", why:"That folder is no longer part of the address, so those paths would break. Relative paths need no change at all."}, {t:"The site moves to `your-username.github.io/`, and every link still works", ok:true, why:"A repository named `your-username.github.io` is the user site, at the top of the domain. Relative paths work wherever the folder is published."}, {t:"The site stays at `/portfolio/`, because an address can’t change", why:"The repository’s name decides the address. A repository called `your-username.github.io` publishes the user site, at `/`."}]},
    {id:"t2u5-cp06", lesson:"t2u5-l3", level:3, q:"Why does GitHub’s setup give the apex domain (`@`) four A records, but give `www` a single CNAME?", options:[{t:"DNS doesn’t allow a CNAME beside the apex’s other records", ok:true, why:"So the apex uses A (and optional AAAA) records with the host’s addresses, while `www` can be an alias for `your-username.github.io`."}, {t:"A records are faster, and the apex gets the most visitors", why:"Speed isn’t the reason. The apex simply can’t be a plain CNAME."}, {t:"`www` is less important, so it gets a cheaper record", why:"Records don’t have prices, and GitHub recommends setting up `www` as well."}, {t:"A CNAME only works for names that start with `www`", why:"A CNAME can be used for any subdomain. The restriction is only at the apex."}]},
    {id:"t2u5-cp07", lesson:"t2u5-l3", level:3, q:"Ana changed her A records this morning. The lookup tool at `dns.google` already shows the new GitHub addresses, but her own phone still shows the old parked page. What does this tell her?", options:[{t:"Her records are wrong and must be typed in again at the registrar", why:"The lookup shows exactly the records she created. Retyping them would only start the wait again."}, {t:"DNS is done; her phone or network has a cached old answer", ok:true, why:"If a lookup tool shows the right records, the change is live. Old answers can be kept up to the TTL. Checking on mobile data or another network shows her what others see."}, {t:"GitHub must be having an outage", why:"Nothing here points to GitHub. A cached answer explains why one device differs from the lookup tool."}, {t:"She must delete the TXT verification record", why:"The TXT record keeps the domain verified. It has nothing to do with which page her phone shows."}]},
    {id:"t2u5-cp08", lesson:"t2u5-l4", level:2, q:"Omar’s page shows a photo at most 600 px wide. The original from his camera is 4000 px wide. Which width is the most sensible to save it at?", options:[{t:"4000 px, so it stays as sharp as possible", why:"Most of those pixels are never seen, but they are all downloaded. That slows the page, especially on phones."}, {t:"300 px, to make the file as small as possible", why:"That’s smaller than the size it’s shown at, so the photo would look blurry."}, {t:"8000 px, so it looks good on future screens", why:"Enlarging a photo adds no detail. It only makes a much bigger file."}, {t:"About 1200 px: at most twice the shown size", ok:true, why:"Resize to about the largest size the page shows. Very few people see any gain beyond twice that, even on sharp screens."}]},
    {id:"t2u5-cp09", lesson:"t2u5-l9", level:2, q:"Ravi adds `<meta name=\"keywords\">` with 50 search words, hoping to appear higher in Google. What’s accurate?", options:[{t:"Google ignores that tag; clear titles and content help more", ok:true, why:"No trick guarantees a place in results. Specific titles, honest descriptions and the words people really search for help both people and search engines."}, {t:"It guarantees his site appears for those 50 words", why:"No tag guarantees a place in results, and Google ignores this one completely."}, {t:"It works, but only if he removes the meta description first", why:"The two don’t affect each other. Google ignores keywords, and it may use a good description for the snippet."}, {t:"He should copy the words into his `og:` tags too", why:"Open Graph tags build link previews in chat and social apps. They don’t change search results."}]},
    {id:"t2u5-cp10", lesson:"t2u5-l4", level:1, q:"Tia’s site went live last week. PageSpeed Insights shows Lighthouse scores but says there is no field data. What does that mean?", options:[{t:"Her site is broken, so Google’s test can’t load the page", why:"Lighthouse scores show the page loaded in the test. Field data just needs real visits first."}, {t:"She has to pay for a Google account to see field data", why:"PageSpeed Insights is free. Field data appears once enough real visits are recorded."}, {t:"Normal: new sites have no data from real visits yet", ok:true, why:"Field data covers real visits over the previous 28 days. Lighthouse’s lab data is enough to start improving the page."}, {t:"Her site loads too fast for field data to measure it", why:"No site is too fast to measure. What’s missing is data from real visitors."}]},
    {id:"t2u5-cp11", lesson:"t2u5-l5", level:2, q:"Yesterday Mei broke her `menu.html` with a bad edit on the GitHub website. How can she get yesterday’s version back without installing anything?", options:[{t:"Delete the repository and upload all her files again from her device", why:"That throws away the whole history and the Pages settings. One file can be restored from its History."}, {t:"Wait, because GitHub undoes bad edits after a day", why:"GitHub keeps every version but changes nothing by itself. She has to restore the file."}, {t:"Ask visitors to clear their browser cache", why:"The cache isn’t the problem: the live file itself is broken. It needs restoring and committing."}, {t:"Copy the old version from **History**, paste it in, and commit", ok:true, why:"Every commit is kept. Pasting the old contents and committing restores the page, and the history still records what happened."}]},
    {id:"t2u5-cp12", lesson:"t2u5-l11", level:3, q:"Zoe’s static café site sets no cookies and has no analytics or forms. She adds a map from a map service to her contact page. Which sentence belongs in her privacy notice?", options:[{t:"Nothing is collected, because it’s a static site", why:"Adding things changes the picture. An embedded map sends visitors’ data to the map service, and the host also logs IP addresses."}, {t:"Loading the map sends visitors’ IP addresses to the map service", ok:true, why:"Embedded maps, videos and fonts from other servers make the visitor’s browser contact those companies. They receive data such as the IP address and the page."}, {t:"Only Zoe can see visitors’ data, since she owns the site", why:"Owning the site doesn’t keep the data with her. Each outside service the page loads from receives data too."}, {t:"The map can’t share anything, because her site sets no cookies", why:"Cookies are only one way. Embedded services can set their own cookies, and they receive data such as the IP address with every request."}]}
  ],
  codex:[
   {id:"hosting-options", title:"Web hosting options", aka:["hosting","web host","free hosting","GitHub Pages","Netlify","Cloudflare Pages","shared hosting"], tags:["web","publishing"],
    summary:"Where a website’s files live: free static hosts, paid hosting for dynamic sites, and how to compare them by limits, rules and real costs.",
    levels:{
     starter:[
      "A website’s files have to be stored on a computer that is always on and connected, so anyone can visit at any time. Renting space on such a computer is called [[hosting]].",
      "Think of it like a market stall: you could build your own shop (run your own server), but most people rent a stall in a market that already has a roof, power and opening hours.",
      {list:[
        "**Free static hosts**, such as GitHub Pages, Netlify and Cloudflare Pages, serve ready-made HTML, CSS, JavaScript and image files. Perfect for portfolios, clubs, class projects and documentation.",
        "**Paid hosting** (MDN mentions around $5–10 a month for basic plans) runs programs and databases, for shops, logins and blogs that build pages on the server.",
        "**Website builders** let you make pages without code, usually with a monthly fee for your own domain."
      ]},
      {key:"Start with the simplest host that does the job. A static site can move to another host in minutes."}
     ],
     builder:[
      "Compare hosts on four things: what they can run, their limits, their rules, and their costs over time.",
      {table:[
        ["Host (free plan)","Publishing","Notable limits (as published, December 2026)"],
        ["GitHub Pages","From a repository; web upload or Git","Public repositories on GitHub Free; site up to 1 GB; soft 100 GB/month bandwidth; 10-minute deploy timeout"],
        ["Netlify","Git repository or file upload","300 credits a month; when they run out, the account’s projects pause until the next billing cycle. The pricing page lists form submissions among the things credits cover"],
        ["Cloudflare Pages","Git repository or Direct Upload","500 builds a month; 20,000 files per site"]
      ]},
      "**Rules matter as much as numbers.** GitHub Pages isn’t allowed as free hosting for an online business, e-commerce or commercial software as a service, and shouldn’t be used for sensitive transactions such as passwords or card numbers. Netlify’s free plan has a monthly credit allowance; when it is used up, projects pause rather than running up charges. Cloudflare’s Pages documentation now suggests starting new projects on its Workers product, which also serves static files.",
      "**Costs.** Free hosting plus a free subdomain costs nothing. A custom domain adds a yearly fee (MDN: typically $5–15; renewals are often higher than first-year offers). Paid hosting adds a monthly fee.",
      {tip:"Always check the provider’s own pricing or limits page before deciding: free plans change, and comparisons go out of date."}
     ],
     pro:[
      "**Kinds of hosting, from least to most control:** website builders (hosted editor, no server access); static hosting and edge platforms (files served from a [[cdn|CDN]], optional serverless functions); shared hosting (a slice of a server, often with PHP and a database, managed by the host); virtual private servers (your own virtual machine: you install and patch everything); dedicated servers. More control means more responsibility for updates and security.",
      "**Serverless functions** blur the static/dynamic line: Netlify and Cloudflare let a static site call small server-side functions on demand, billed by use. GitHub Pages has no server-side execution at all.",
      "**Usage limits are soft or hard.** GitHub describes its bandwidth and build limits as soft: exceeding them may lead to rate limiting (HTTP 429), an email suggesting a CDN, or a request to move. Netlify’s free plan pauses projects when its credits run out. Cloudflare Pages counts builds and files.",
      "**Portability.** Keep the site’s source in a repository you control and the domain at a registrar you control. Then changing host is a matter of deploying elsewhere and updating DNS. Avoid features that only one host supports (form handling, redirects syntax, functions) unless they’re worth the lock-in.",
      "**Privacy and logs.** Every host logs requests to some degree. GitHub states that it logs and stores visitors’ IP addresses for Pages sites, for security. Mention your host in your privacy notice if your visitors would expect it."
     ]
    },
    related:["static-vs-dynamic","github-pages","custom-domains","how-the-web-works"],
    read:[{book:"mdn", where:"Getting started → Your first website → “Publishing your website”"}],
    sources:[
     {t:"MDN: Publishing your website", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website"},
     {t:"Netlify: Pricing", url:"https://www.netlify.com/pricing/"},
     {t:"Cloudflare Pages docs: Limits", url:"https://developers.cloudflare.com/pages/platform/limits/"}
    ], checked:"2026-12"},

   {id:"static-vs-dynamic", title:"Static and dynamic websites", aka:["static site","dynamic site","server-side","static site generator","Jekyll"], tags:["web","publishing"],
    summary:"A static site sends the same ready-made files to everyone; a dynamic site runs a program to build each page, usually from a database.",
    levels:{
     starter:[
      "A [[static-site|static site]] is like a printed leaflet: everyone who picks one up gets the same copy. The host just hands over files that already exist.",
      "A [[dynamic-site|dynamic site]] is like a café that cooks each order: a program on the server builds a page for each visitor, often using a database. Online shops, social networks and banking sites work this way.",
      "Static doesn’t mean dull. JavaScript runs in the visitor’s browser, so quizzes, menus that open and close, and slideshows all work on a static site. What a static site can’t do by itself is **keep** what visitors send, such as messages, accounts or orders.",
      {key:"If every page can be a ready-made file, it can be a static site, and static sites are the cheapest, fastest and safest to run."}
     ],
     builder:[
      "MDN’s definitions: a static site “returns the same hardcoded content from the server whenever a particular resource is requested”; a dynamic site “can generate and return content based on the specific request URL and data”.",
      {table:[
        ["","Static","Dynamic"],
        ["Server work per visit","Send a file","Run code, query a database, build HTML"],
        ["Hosting","Often free","Usually paid"],
        ["Maintenance","Very little","Software and security updates for the life of the site"],
        ["Visitor input","Needs an outside service","Built in"]
      ]},
      "**Static site generators** are a middle path: tools such as Jekyll, Hugo or Eleventy build a whole static site from templates and Markdown **once**, at deploy time, instead of for every visit. GitHub Pages runs Jekyll automatically when you publish from a branch; plain HTML files pass through unchanged.",
      "**Adding dynamic bits to a static site:** form services for contact forms, embedded comment or booking tools, or (on some hosts) small serverless functions. Each brings its own privacy and reliability considerations.",
      {ex:"Mei’s recipe site: every recipe is a page she writes once, and a script scales the ingredient amounts in the visitor’s browser. Static. Her friend Tomás wants members to log in and save favorite recipes to their account. That needs accounts and storage, so either a dynamic platform or an outside login-and-database service.", label:"Worked example"}
     ],
     pro:[
      "**Where the work happens.** Server-side rendering builds HTML per request. Static generation builds it at deploy time. Client-side rendering ships a mostly empty HTML page plus JavaScript that builds the content in the browser; it can be hosted statically, but search engines and slow devices may struggle with it, so pre-built HTML is usually better for content sites.",
      "**Security surface.** A static host has no application code of yours handling input, so whole classes of attack (SQL injection, server-side request forgery) don’t apply. Risks remain in what you ship: third-party scripts, client-side code that writes untrusted text into the page (cross-site scripting), and leaked secrets in the repository.",
      "**Jekyll on GitHub Pages.** When publishing from a branch, Pages runs Jekyll by default. Files and folders starting with an underscore are treated specially and may not be published. To skip Jekyll entirely, add an empty file named `.nojekyll` at the top of the publishing source. For other generators, GitHub recommends a custom GitHub Actions workflow.",
      "**Server languages.** GitHub’s documentation states that Pages does not support server-side languages such as PHP, Ruby or Python. A `.php` file is served as a file, not run.",
      "**Choosing.** Start static unless a feature needs server-side code; you can add a service for that one feature later, without rebuilding everything."
     ]
    },
    related:["hosting-options","github-pages","how-the-web-works"],
    read:[{book:"mdn", where:"Extensions → Server-side websites → First steps → “Client-server overview”"}],
    sources:[
     {t:"MDN: Client-server overview", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview"},
     {t:"GitHub Docs: Creating a GitHub Pages site", url:"https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"}
    ], checked:"2026-11"},

   {id:"github-pages", title:"GitHub Pages", aka:["github.io","Pages","publishing source","deploy from a branch","project site","user site"], tags:["publishing","GitHub"],
    summary:"GitHub’s free static hosting: publish files from a repository at username.github.io, set up entirely through the website.",
    levels:{
     starter:[
      "[[github-pages|GitHub Pages]] turns a GitHub [[repository]] into a website. You put your HTML, CSS, JavaScript and images in the repository, switch Pages on, and GitHub publishes them at an address like `https://your-username.github.io/your-repo/`.",
      "It’s free for public repositories, and you can do everything through the GitHub website, even on a phone: create a repository, upload files, and turn Pages on in **Settings → Pages**.",
      "Each time you save a change (a [[commit]]), GitHub publishes the new version, usually within a few minutes.",
      "The free address has two forms: a **user site** at `your-username.github.io` (one per account) and **project sites** at `your-username.github.io/repository-name/` (one per repository). You can add your own domain name later.",
      {warn:"On the free plan the repository is public: anyone can read every file in it. Never upload passwords, keys or personal data."}
     ],
     builder:[
      {ol:[
        "Create a repository (**+ → New repository**), public, with a README.",
        "**Add file → Upload files** (drag files and folders on a computer; choose files on a phone), then **Commit changes**. Browser uploads: up to 100 files at once, 25 MiB each.",
        "**Settings → Pages → Build and deployment → Source: Deploy from a branch**; choose `main` and `/ (root)` (or `/docs`); **Save**.",
        "Wait (GitHub says up to 10 minutes), then **Visit site** in Settings → Pages."
      ]},
      {table:[
        ["Repository","Site address"],
        ["`your-username.github.io`","`https://your-username.github.io/` (one user site per account)"],
        ["`any-name`","`https://your-username.github.io/any-name/` (one project site per repository)"]
      ]},
      "GitHub looks for `index.html` (or `index.md` or `README.md`) at the top level of the publishing source. File names are case-sensitive. Each deploy is a workflow run in the **Actions** tab: green check mark for success, red cross for failure, with a log.",
      "**Troubleshooting 404s** (GitHub’s checklist): check GitHub’s status page; the entry file’s exact name and place; that your files are at the top level; your custom domain’s DNS; and, for a private site, your browser cache.",
      "**Updating.** Edit a file with the pencil button, or upload a file with the same name to replace it, then commit. Each commit to the publishing branch triggers a new deploy. If a fix doesn’t seem to appear, check the run is green, then look in a private window, because browsers cache files."
     ],
     pro:[
      "**Limits** (GitHub Pages limits article): one user or organization site per account; source repository recommended under 1 GB; published site no larger than 1 GB; deployments time out after 10 minutes; soft bandwidth limit of 100 GB a month; soft limit of 10 builds an hour when publishing from a branch. Rate limiting answers with HTTP 429.",
      "**Allowed use:** not as free hosting for an online business, e-commerce or commercial SaaS, and not for sensitive transactions. Educational copies of other sites need your own code, no data collection and a prominent disclaimer.",
      "**Publishing sources.** *Deploy from a branch* runs a GitHub-managed workflow that builds with Jekyll (unless `.nojekyll` is present) and deploys. *GitHub Actions* as the source lets you write your own workflow (checkout, build, `upload-pages-artifact`, `deploy-pages`), needed for other static site generators or for repositories with symbolic links.",
      "**Failed deploys.** Read the run’s log. For errors on GitHub’s side or timeouts, re-run the job (**Re-run jobs → Re-run failed jobs**) or push a new commit. Commits pushed by a workflow using `GITHUB_TOKEN` don’t trigger a Pages build. If a branch-published site never builds, make sure someone with admin rights and a verified email has pushed to it.",
      "**Paths.** Project sites are found under `/repo-name/`, so root-relative paths (`/style.css`) point outside the project. Use relative paths, or include the repository name.",
      "**Visibility.** Pages sites are public on the internet even when the repository is private (on plans that allow that). Private publishing with access control exists only on GitHub Enterprise Cloud."
     ]
    },
    related:["hosting-options","custom-domains","website-maintenance","static-vs-dynamic"],
    read:[{book:"ghdocs", where:"GitHub Pages → “Creating a GitHub Pages site” and “GitHub Pages limits”"}],
    sources:[
     {t:"GitHub Docs: Creating a GitHub Pages site", url:"https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"},
     {t:"GitHub Docs: GitHub Pages limits", url:"https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits"},
     {t:"GitHub Docs: Troubleshooting 404 errors for GitHub Pages sites", url:"https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites"}
    ], checked:"2026-12"},

   {id:"custom-domains", title:"Custom domains for your site", aka:["custom domain","registrar","domain registration","domain renewal","apex domain","www","domain verification","domain takeover"], tags:["publishing","domains"],
    summary:"Registering a domain, keeping it renewed, connecting it to a host, and protecting it against takeovers.",
    levels:{
     starter:[
      "A custom domain gives your site its own name, such as `riverside-garden.org`, instead of the host’s address. It’s easier to remember and it stays the same if you change host.",
      "You register a domain through a [[registrar]] for a period, typically one to ten years, and renew it to keep it. If it expires, the website and any email at that name stop working (straight away or after a short while), and eventually anyone can register it.",
      "Connecting it to your site has two halves: tell your host the domain (in GitHub Pages, **Settings → Pages → Custom domain**), and add DNS records at your DNS provider so the name points to the host.",
      {key:"Turn on auto-renew, keep the registrar’s contact email current, and protect the account with two-step verification."}
     ],
     builder:[
      {list:[
        "**Prices:** MDN gives about $5–15 a year as typical. Compare **renewal** prices; first years are often discounted.",
        "**Renewal reminders:** for generic domains, ICANN says registrars send reminders about one month and one week before expiry and a notice within five days after.",
        "**After expiry:** ICANN describes a 30-day Redemption Grace Period in which the registrant can still recover the name, then 5 days of pending deletion before release. Country-code domains set their own rules."
      ]},
      "**Safe order for GitHub Pages** (from GitHub’s docs):",
      {ol:[
        "Verify the domain in your **profile** Settings → Pages (a TXT record).",
        "Add it in the repository’s Settings → Pages → Custom domain. (Publishing from a branch, this commits a `CNAME` file.)",
        "Create DNS records: apex `A` records to GitHub’s four addresses, and a `www` `CNAME` to `your-username.github.io`.",
        "Wait for the check, then select **Enforce HTTPS**."
      ]},
      "GitHub recommends configuring `www` even if you use the apex; with both set, it redirects one to the other.",
      {ex:"Lucía registers `example.org` for her café. She verifies it on GitHub, saves `www.example.org` as the custom domain, adds four A records for `@` and a CNAME for `www` pointing to her `your-username.github.io` address (with her own username), waits for the check mark, and checks Enforce HTTPS. Visitors who type `example.org` are redirected to `https://www.example.org`.", label:"Worked example"}
     ],
     pro:[
      "**Takeovers.** If DNS points at GitHub Pages but no repository claims the domain (the repository was deleted, Pages disabled, a plan downgraded), another user could add your domain to their repository. Verification restricts the domain and its immediate subdomains to your account or organization. Wildcard records (`*.example.com`) remain risky even when verified, because deeper names such as `b.a.example.com` aren’t covered. If you stop using Pages, remove the DNS records.",
      "**Verifying a domain someone else is using** releases it from their Pages site immediately, unless they verified it first.",
      "**Supported setups:** `www` subdomain, custom subdomain (`blog.example.com`) or apex. Not supported: more than one apex, more than one `www`, or an apex plus a custom subdomain on one site. Internationalized domain names must be entered in Punycode.",
      "**Default domain for projects.** A custom domain on your user site also applies to your project sites (`www.example.com/project`) unless a project sets its own.",
      "**The CNAME file** must be upper-case, contain one domain only, and be unique across all Pages sites. Tools that force-push builds can delete it; when publishing with a custom Actions workflow, it’s ignored and the domain is set in Settings or via the API.",
      "**Registrar security.** Use two-step verification, keep recovery details current, and consider the registrar’s transfer lock where offered. Control of the registrar account is control of your site."
     ]
    },
    related:["dns-for-sites","https-certificates","github-pages","domains-urls"],
    read:[{book:"ghdocs", where:"GitHub Pages → “About custom domains and GitHub Pages” and “Verifying your custom domain for GitHub Pages”"}],
    sources:[
     {t:"GitHub Docs: About custom domains and GitHub Pages", url:"https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages"},
     {t:"GitHub Docs: Verifying your custom domain for GitHub Pages", url:"https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages"},
     {t:"ICANN: FAQs for Registrants: Domain Name Renewals and Expiration", url:"https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en"}
    ], checked:"2026-12"},

   {id:"dns-for-sites", title:"DNS records for a website", aka:["A record","AAAA record","CNAME","TXT record","ALIAS","ANAME","TTL","DNS propagation"], tags:["domains","networks"],
    summary:"The A, AAAA, CNAME and TXT records that point a domain at a host and prove you own it, and why changes take time to spread.",
    levels:{
     starter:[
      "[[dns|DNS]] is the internet’s address book: it turns names like `example.com` into the addresses computers use (see {{dns}}). When you connect a domain to a host, you add entries to that address book called [[dns-record|DNS records]].",
      {list:[
        "An **A record** says “this name is at this IPv4 address”.",
        "An **AAAA record** does the same for an IPv6 address.",
        "A **CNAME record** says “this name is another name for that name”: `www.example.com` is really `your-username.github.io`.",
        "A **TXT record** holds text, often a code that proves you control the domain."
      ]},
      "You edit records on your DNS provider’s website, usually your registrar’s. Changes can take up to a day to reach everyone.",
      {tip:"Copy values carefully: one wrong digit in an address or a stray dot in a name is enough to send visitors nowhere."}
     ],
     builder:[
      "Records have a **name**, a **type**, a **value** and a [[ttl|TTL]]. Names are relative to the domain: `@` is the domain itself (the apex), `www` is `www.example.com`.",
      {table:[
        ["For GitHub Pages","Type","Value"],
        ["Apex (`@`)","A (four records)","`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`"],
        ["Apex (`@`), optional","AAAA (four records)","`2606:50c0:8000::153` to `2606:50c0:8003::153`"],
        ["`www`","CNAME","`your-username.github.io` (no repository name)"],
        ["Verification","TXT","The name and code GitHub shows you"]
      ]},
      "Remove default “parking” records your provider created, and don’t use wildcard records. Extra apex records can send visitors elsewhere and block the HTTPS certificate.",
      "**Checking:** an online lookup tool (such as the one at `dns.google`) shows what public resolvers return. Developers use `dig` on the command line; on Windows, PowerShell’s `Resolve-DnsName` does the same job.",
      "**How the pieces fit.** A visitor types `www.example.com`. Their resolver finds the CNAME and follows it to `your-username.github.io`, then to GitHub’s A records, and connects to GitHub Pages. GitHub sees which name was requested and serves the repository that claimed that domain in its settings. If no repository claims it, visitors get a 404 from GitHub, which is the gap a takeover exploits.",
      "**Before changing anything,** note the current records (a screenshot works), so you can put them back if something goes wrong."
     ],
     pro:[
      "**Why no CNAME at the apex.** A CNAME can’t coexist with other records for the same name, and the apex always has SOA and NS records. Hence A/AAAA records at the apex, or a provider’s **ALIAS/ANAME** record (sometimes called CNAME flattening), which the provider resolves to addresses behind the scenes. GitHub supports ALIAS/ANAME pointing at `your-username.github.io` as an alternative to the four A records.",
      "**Stability.** GitHub notes that `www` subdomains are the most stable kind of custom domain because a CNAME follows any change to GitHub’s server addresses; apex A records would need updating by hand if those addresses changed.",
      "**Propagation is caching.** Nothing is pushed around the world: resolvers keep answers for the TTL, then ask again. Lowering a record’s TTL a day before a planned change shortens the wait during the switch. GitHub’s guidance allows up to 24 hours.",
      "**IPv6.** If you add AAAA records, keep the A records: IPv6 isn’t available on every network.",
      "**CAA records** restrict which certificate authorities may issue for the domain. With GitHub Pages, one must permit `letsencrypt.org`.",
      "**Verification record name** for GitHub: `_github-pages-challenge-USERNAME.example.com` (or the organization name). Keep it in place to stay verified.",
      "**Email records.** If you use email at your domain, its MX and TXT (SPF, DKIM, DMARC) records are beside the website records. Change only the records you need to."
     ]
    },
    related:["dns","custom-domains","https-certificates","ip-addresses"],
    sources:[
     {t:"GitHub Docs: Managing a custom domain for your GitHub Pages site", url:"https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site"},
     {t:"GitHub Docs: Troubleshooting custom domains and GitHub Pages", url:"https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages"}
    ], checked:"2026-12"},

   {id:"https-certificates", title:"HTTPS and TLS certificates for your site", aka:["TLS certificate","SSL certificate","Let’s Encrypt","Enforce HTTPS","mixed content","certificate authority"], tags:["security","publishing"],
    summary:"How a site gets a certificate so it can use HTTPS, what Enforce HTTPS does, and how to fix certificate and mixed-content problems.",
    levels:{
     starter:[
      "[[https|HTTPS]] keeps the connection between a visitor and your site private and untampered, and shows the browser it reached the real server for that name. Browsers warn people away from sites without it.",
      "To use HTTPS, the server needs a [[tls-certificate|TLS certificate]]: a digital ID card for your domain, signed by a trusted certificate authority. Free authorities such as Let’s Encrypt issue them automatically.",
      "On GitHub Pages you don’t handle certificates at all: `github.io` addresses already use HTTPS, and for a custom domain GitHub gets and renews a certificate for you. Your job is to check **Enforce HTTPS** once it’s available.",
      {key:"HTTPS protects visitors’ privacy and your pages’ integrity. On a modern host it’s free and automatic, so always turn it on."}
     ],
     builder:[
      "**On GitHub Pages with a custom domain:** when you save the domain, GitHub runs a DNS check. If it passes, GitHub requests a certificate from Let’s Encrypt, installs it, and shows a check mark by the domain. Then **Enforce HTTPS** redirects all `http://` requests to `https://`. GitHub notes the option can take up to 24 hours to appear, and that a site can take up to an hour to be available over HTTPS after configuring the domain.",
      {table:[
        ["Problem","Fix"],
        ["“Certificate not yet created” for a long time","Remove the domain, type it again and save, to restart"],
        ["Certificate never issues","Check for extra A/AAAA/ALIAS records at the apex or stray CNAMEs; a CAA record must allow `letsencrypt.org`"],
        ["Domain too long","The full domain must be under 64 characters"],
        ["Padlock warning on some pages","Mixed content: change `http://` addresses in your HTML to `https://`"]
      ]},
      "HTTPS proves the connection is to the named server; it doesn’t prove the site is honest (see {{public-wifi-https}}).",
      "**Check it yourself.** Visit `http://` plus your domain: with Enforce HTTPS on, the browser should land on the `https://` address. Selecting the padlock or site-information icon in the address bar shows the certificate’s issuer and expiry date. Try both the apex and `www` versions."
     ],
     pro:[
      "**TLS in brief.** During the handshake the server presents its certificate chain; the browser checks the signature leads to a trusted root, that the certificate covers the requested name, and that it’s within its validity dates. Keys are then agreed for encrypting the session.",
      "**Domain validation.** Let’s Encrypt issues domain-validated certificates: it checks control of the domain (for example by fetching a token over HTTP from the host the DNS points to). That’s why DNS must point at GitHub before a certificate can be issued, and why stray records break issuance.",
      "**Automation and lifetimes.** Certificates are short-lived and renewed automatically by the host; on GitHub Pages there’s nothing to renew by hand.",
      "**Mixed content.** Browsers block “active” mixed content (scripts, style sheets, iframes loaded over HTTP) on HTTPS pages and may upgrade or block images. Search your repository for `http://` and fix each reference.",
      "**HSTS** (HTTP Strict Transport Security) tells browsers to use HTTPS for a domain for a set time. MDN recommends HTTPS with HSTS for websites; on GitHub Pages you can’t set custom response headers, so Enforce HTTPS is your tool.",
      "**Certificate Transparency.** Publicly trusted certificates are logged in public logs, so a new subdomain’s name becomes visible soon after its certificate is issued. Don’t treat subdomain names as secret."
     ]
    },
    related:["custom-domains","dns-for-sites","public-wifi-https"],
    read:[{book:"ghdocs", where:"GitHub Pages → “Securing your GitHub Pages site with HTTPS”"}],
    sources:[
     {t:"GitHub Docs: Securing your GitHub Pages site with HTTPS", url:"https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https"},
     {t:"GitHub Docs: Troubleshooting custom domains and GitHub Pages", url:"https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages"},
     {t:"MDN: Website security", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Website_security"}
    ], checked:"2026-12"},

   {id:"site-performance", title:"Website speed and images", aka:["web performance","PageSpeed Insights","Lighthouse","Core Web Vitals","LCP","INP","CLS","image compression","lazy loading","WebP","AVIF"], tags:["web","performance"],
    summary:"Measuring a site’s speed with PageSpeed Insights and Lighthouse, the Core Web Vitals targets, and fixing the usual culprit: oversized images.",
    levels:{
     starter:[
      "Slow pages lose visitors, and they cost people on mobile data real money. The biggest cause on small sites is images that are far bigger than they need to be.",
      "A camera photo may be 4000 pixels wide and several megabytes. Shown 800 pixels wide, most of those pixels are thrown away after downloading. Resize photos to about the size they’re shown (twice that at most), and save them with sensible compression.",
      "To measure, paste your address into **PageSpeed Insights** (`pagespeed.web.dev`). It works on a phone, scores your page out of 100 (90 or above is good), and lists what to fix.",
      "On a computer, the same tests (Lighthouse) are built into Chrome and Edge DevTools.",
      {key:"Measure, fix the biggest problem (usually images), measure again."}
     ],
     builder:[
      "**Core Web Vitals** (web.dev), aiming for at least 75% of visits:",
      {table:[
        ["Measure","What it means","Good"],
        ["LCP","Main content appears","≤ 2.5 s"],
        ["INP","Page responds to taps and clicks","≤ 200 ms"],
        ["CLS","Layout doesn’t jump while loading","≤ 0.1"]
      ]},
      "PageSpeed Insights shows **field data** (real Chrome users over 28 days, when there’s enough) and **lab data** from [[lighthouse|Lighthouse]] (a simulated mid-range phone or a desktop). Lab scores vary between runs; use the suggestions.",
      {ex:"Kenji’s home page scores 48 on mobile. The first suggestion is “Properly size images”: a 5 MB banner photo shown 800 px wide. He resizes it to 1600 px, saves it as WebP at quality 75 (about 180 KB), adds width and height, and re-tests: 89. The second suggestion, a slow third-party font, is next.", label:"Worked example"},
      {list:[
        "Photos: JPEG or WebP; screenshots and flat graphics: PNG or WebP; logos and icons: SVG. AVIF is smaller still.",
        "Give every `<img>` `width` and `height` attributes so space is reserved (protects CLS), and CSS `max-width: 100%; height: auto;` so it fits small screens.",
        "Add `loading=\"lazy\"` to images further down the page, not to the main image at the top.",
        "Compress with a tool such as Squoosh; MDN suggests JPEG quality around 75%.",
        "Show a 16:9 photo at most about 1,000 px wide? A 2,000 px version covers sharp screens; anything bigger is waste."
      ]}
     ],
     pro:[
      "**Lab vs field.** Lighthouse can’t measure INP (no real user interacts), so it reports Total Blocking Time as a lab stand-in. web.dev stresses that only field data captures real experience; lab data is for diagnosis and catching regressions.",
      "**Responsive images.** `srcset` with width descriptors plus `sizes` lets the browser pick a file to suit the screen and pixel density; `<picture>` with `<source type>` offers modern formats with a fallback. MDN notes that beyond 2× density few people see a difference, and that high-density screens tolerate stronger compression.",
      "**Priority.** The LCP image should load early: never lazy-load it, and consider `fetchpriority=\"high\"`. Defer non-essential scripts. Each third-party script, font or embed adds requests and can block rendering.",
      "**Caching.** Static hosts set cache headers for you; on GitHub Pages you can’t change them. After a deploy, visitors with cached copies may see old files briefly; renaming changed files (for example `style-v2.css`) forces fresh downloads.",
      "**Field data availability.** PSI falls back to whole-site (origin) data when a page lacks samples, and shows none if the origin lacks them too: normal for a new personal site.",
      "**Fonts and video.** Web fonts block or swap text while loading; limit the number of weights and self-host where possible. Video should never autoplay large files on mobile data; use a poster image and let visitors choose."
     ]
    },
    related:["seo-basics","site-accessibility-check","bandwidth-latency"],
    read:[{book:"mdn", where:"Extensions → Web performance → “Multimedia: Images”"}],
    sources:[
     {t:"web.dev: Web Vitals", url:"https://web.dev/articles/vitals"},
     {t:"Google for Developers: About PageSpeed Insights", url:"https://developers.google.com/speed/docs/insights/v5/about"},
     {t:"MDN: Multimedia: Images", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/Multimedia"}
    ], checked:"2026-11"},

   {id:"seo-basics", title:"Titles, descriptions, link previews and favicons", aka:["SEO","search engine optimization","title element","meta description","Open Graph","og:image","favicon","Search Console"], tags:["web","publishing"],
    summary:"How a page introduces itself to search engines, chat apps and browser tabs: the title, meta description, Open Graph tags and favicon.",
    levels:{
     starter:[
      "Before anyone reads your page, they meet its introduction: the title in a browser tab or search result, a short description under it, a preview card when the link is shared, and a little icon in the tab.",
      {list:[
        "`<title>`: a specific name for each page, such as “Menu and opening times · Riverside Café”.",
        "[[meta-description|Meta description]]: one or two sentences summing up the page. Search engines may show it under your link.",
        "[[open-graph|Open Graph]] tags: the title, image and description chat and social apps use for preview cards.",
        "[[favicon|Favicon]]: the small icon in tabs and bookmarks."
      ]},
      "There’s no trick that guarantees a top search result. Clear, useful pages with honest titles are what search engines are built to find.",
      {key:"Every page gets its own specific title and description."}
     ],
     builder:[
      {code:'<title>Menu and opening times · Riverside Café</title>\n<meta name="description"\n  content="Breakfast and lunch by the river. Open daily.">\n<meta property="og:title" content="Riverside Café">\n<meta property="og:type" content="website">\n<meta property="og:url"\n  content="https://www.example.com/">\n<meta property="og:image"\n  content="https://www.example.com/images/card.jpg">\n<link rel="icon" href="favicon.png" type="image/png">', lang:"html", label:"In the head"},
      {list:[
        "Google says it may use the meta description when it describes the page more accurately than on-page text; there’s no length limit, but snippets are truncated to fit.",
        "Google Search doesn’t use the `keywords` meta tag.",
        "The Open Graph protocol’s required properties are `og:title`, `og:type`, `og:image` and `og:url`. Use full `https://` addresses.",
        "Favicons: `.ico`, `.png` or `.gif` (MDN); link with `<link rel=\"icon\">`. On a project site keep the path relative.",
        "To see whether Google has your site, search `site:` plus your address. Google’s guide notes changes can take hours to months to show."
      ]},
      "**Write for people first.** A good description reads like a sentence a friend would say about the page, mentioning what makes it useful (opening times, a price, a date). Keyword lists in descriptions are discouraged by Google. Titles and descriptions are also what people read when deciding whether to click, so they matter even where search engines rewrite them. Check your preview by sharing the link with yourself in a chat app; remember apps cache previews, so a changed preview may take time to update."
     ],
     pro:[
      "**Snippets.** Google builds snippets mainly from page content, choosing per query; a meta description is used when it’s the better summary. Descriptions should be unique per page; site-wide boilerplate belongs on the home page only. Programmatic descriptions are fine if they read naturally.",
      "**Title links** come mainly from `<title>`, but search engines may use headings or other text when a title is missing, generic or misleading. Keep titles unique, concise and descriptive.",
      "**Open Graph details.** `og:image:alt` describes the image (not a caption). Many platforms cache previews and offer their own debugging tools to refresh them. X (formerly Twitter) uses its own `twitter:` tags but falls back to Open Graph for most fields.",
      "**Discoverability fundamentals** in Google’s starter guide: descriptive URLs with words rather than random IDs, descriptive link text, alt text on images, and links from other relevant sites. A sitemap is optional for small sites.",
      "**Search Console**’s URL Inspection tool shows how Google sees a page and whether it’s indexed. Indexing is never guaranteed.",
      "**Language.** `<html lang>` helps search engines and screen readers alike.",
      "**Duplicates and addresses.** Keep one address per page: if the same content is reachable at several addresses (for example with and without `www`), redirect to one, as GitHub Pages does when both apex and `www` are configured. Short, readable, lower-case file names make good addresses."
     ]
    },
    related:["site-performance","site-accessibility-check","url-anatomy"],
    read:[{book:"mdn", where:"Core → Structuring content with HTML → “What’s in the head? Web page metadata”"}],
    sources:[
     {t:"Google Search Central: SEO Starter Guide", url:"https://developers.google.com/search/docs/fundamentals/seo-starter-guide"},
     {t:"Google Search Central: How to Write Meta Descriptions", url:"https://developers.google.com/search/docs/appearance/snippet"},
     {t:"The Open Graph protocol", url:"https://ogp.me/"}
    ], checked:"2026-11"},

   {id:"site-accessibility-check", title:"A first accessibility check for your site", aka:["WAVE","keyboard test","alt text on the web","accessibility audit","Easy Checks","screen reader test"], tags:["accessibility","web"],
    summary:"A quick, repeatable check of a live site: WAVE, a keyboard test, zoom, and the human judgment automated tools can’t give.",
    levels:{
     starter:[
      "Accessibility means people can use your site however they use the web: with a [[screen-reader|screen reader]], a keyboard instead of a mouse, magnified text, or voice control.",
      "A first check takes ten minutes:",
      {ol:[
        "Paste your address into **WAVE** (`wave.webaim.org`). It marks missing alt text, empty links, low contrast and more.",
        "Press [[kbd:Tab]] through the page on a computer. Can you always see where you are, and reach every link and button? (In Safari on a Mac, use [[kbd:Option]] + [[kbd:Tab]] to reach links, or turn on Settings → Advanced → Press Tab to highlight each item on a webpage.)",
        "Zoom to 200%. Is everything still readable?"
      ]},
      "Most fixes are in your HTML: [[alt-text-web|alt text]] on images, headings in order, a page language, link text that makes sense on its own, and good [[contrast|contrast]].",
      {key:"Tools find some problems. People find the rest."},
      "Accessibility isn’t a niche concern: it covers people with permanent disabilities, people with temporary injuries, older people, and anyone using a phone in bright sunlight."
     ],
     builder:[
      {table:[
        ["Check","How","Common fix"],
        ["Images","WAVE; read each alt text","Describe purpose; `alt=\"\"` for decoration; for linked images, say where the link goes"],
        ["Headings","WAVE’s outline; screen reader heading list","One `<h1>`, then `<h2>`, `<h3>` in order"],
        ["Keyboard","[[kbd:Tab]], [[kbd:Shift]] + [[kbd:Tab]], [[kbd:Enter]]","Use real links and buttons; keep a visible focus outline"],
        ["Contrast","WAVE contrast panel","At least 4.5:1 for normal text"],
        ["Zoom","200% zoom, or pinch on a phone","Flexible layouts, relative font sizes"]
      ]},
      "WAVE is available as a website and as extensions for Chrome, Firefox and Edge; Lighthouse (in PageSpeed Insights and Chrome DevTools) also runs accessibility audits. On phones, VoiceOver (iPhone) and TalkBack (Android) let you hear your pages.",
      "W3C’s **Easy Checks** guide covers page title, alt text, headings, contrast, keyboard focus, language, zoom, captions and form labels, and warns that a page “could seem to pass these checks, yet still have significant accessibility barriers”.",
      {ex:"Priya runs WAVE on her portfolio: two errors (an image with no alt, a link wrapping only an icon) and a contrast error on pale gray captions. She adds alt text, gives the icon link a text label, and darkens the captions. Then she tabs through the page and notices the focus outline has been removed in her CSS, which no tool flagged. She puts it back.", label:"Worked example"}
     ],
     pro:[
      "**What automation catches.** Tools reliably detect missing attributes, empty links and buttons, many contrast failures between solid colors, missing form labels, missing language and skipped heading levels. They can’t judge whether alt text is accurate, whether focus order makes sense, whether instructions rely on color or shape alone, or whether content is understandable.",
      "**Standards.** WCAG 2.2 is the current W3C recommendation; its success criteria (for example 1.1.1 Non-text Content, 1.4.3 Contrast (Minimum), 2.1.1 Keyboard, 2.4.7 Focus Visible) are what accessibility laws in many places refer to. Rules of thumb are helpful, but the criteria are the standard.",
      "**Screen reader testing.** Learn a few commands: navigate by headings, by landmarks and by links. Listen for images announced by file name, links that all say “read more”, and form fields without names.",
      "**Process.** Check early and after every significant change. MDN’s accessibility module recommends combining tools, knowledge and testing with disabled users; no single tool is enough.",
      "**404 and error pages** need the same care: a clear heading, a way home, and readable text.",
      "**Motion and timing.** Avoid content that flashes, respect the `prefers-reduced-motion` setting for animations, and never rely on a visitor acting within a time limit without a way to extend it."
     ]
    },
    related:["alt-text","seo-basics","site-performance"],
    read:[{book:"mdn", where:"Core → Accessibility → “Accessibility tooling and assistive technology”"}],
    sources:[
     {t:"W3C WAI: Easy Checks – A First Review of Web Accessibility", url:"https://www.w3.org/WAI/test-evaluate/easy-checks/"},
     {t:"WebAIM: WAVE Web Accessibility Evaluation Tools", url:"https://wave.webaim.org/"},
     {t:"MDN: Accessibility tooling and assistive technology", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/Tooling"}
    ], checked:"2026-12"},

   {id:"site-privacy-legal", title:"Privacy on your website: analytics, cookies and forms", aka:["cookie banner","analytics","privacy notice","contact form","consent","web analytics"], tags:["privacy","publishing"],
    summary:"What a small site collects (often more than you think), when cookies and analytics raise consent questions, and how to handle forms and a privacy notice. Not legal advice.",
    levels:{
     starter:[
      "A plain site of your own files collects very little. Your host may log visitors’ IP addresses (GitHub says it does, for security). Things you **add** can collect much more: [[web-analytics|analytics]] scripts, embedded videos and maps, social media buttons, outside fonts and contact forms.",
      "Rules about this depend on where you and your visitors are, and they change. In the EU, for example, sites need consent before setting cookies used for analytics or advertising; strictly necessary cookies (such as a shopping basket) don’t need it.",
      {list:[
        "Collect only what you need. Many small sites need no analytics.",
        "Tell visitors what you collect in a short, honest [[privacy-policy|privacy notice]].",
        "Contact forms collect [[personal-data|personal data]]: names, emails, messages. Choose the form service carefully and mention it."
      ]},
      {warn:"This entry is general information, not legal advice. Check the guidance of the data-protection authority where you live."}
     ],
     builder:[
      {table:[
        ["You add…","It may…","Consider"],
        ["Analytics script","Set cookies; send IP address and pages viewed to a company","A tool that doesn’t track across sites; consent where required"],
        ["Embedded video or map","Set the provider’s cookies when the page loads","Privacy-enhanced embed modes; a link instead"],
        ["Fonts from another server","Send visitors’ IP addresses to that server","Host the font files yourself"],
        ["Contact form service","Store names, emails and messages","Spam protection; retention; mention in your notice"]
      ]},
      "**The EU’s guidance** (Your Europe, for businesses): consent is needed before setting cookies such as tracking cookies for analytics or behavioral advertising; it should be specific to each purpose, and withdrawing must be as easy as giving it. Cookies strictly necessary for a service the user requested are exempt.",
      "A [[cookie-banner|cookie banner]] is only a way of asking. It doesn’t make anything lawful by itself: cookies that need consent must wait until the visitor agrees.",
      "Other places have different rules, and some cover any personal data, not just cookies. See {{data-protection-laws}}.",
      "**A privacy notice for a small site** can be a short page: who runs the site and how to contact them; what is collected (for example, messages sent through the contact form); which outside services receive data (the host, the form service, any analytics); how long you keep it; and how people can ask for their data to be deleted."
     ],
     pro:[
      "**Storage as well as cookies.** EU rules concern storing or reading information on the visitor’s device: cookies, localStorage and similar technologies alike. Server-side logging is governed by data-protection law (such as the GDPR) rather than cookie rules.",
      "**Lawful basis and minimization.** Under the GDPR, processing personal data needs a lawful basis and should be limited to what’s necessary. IP addresses can be personal data. Purely personal or household activity is outside the GDPR’s scope, but a club, business or public-facing project usually isn’t purely personal.",
      "**Third parties.** Each embedded service is a separate organization receiving data. Their terms and privacy statements matter; some offer data-processing agreements for organizations.",
      "**Forms.** Decide how long you keep messages and who can read them. Don’t ask for more than you need. Forms on GitHub Pages must post to an outside service: GitHub says Pages sites shouldn’t be used for sensitive transactions such as passwords or card numbers.",
      "**Change and jurisdiction.** Laws and official guidance change (several countries revised cookie rules in recent years). Re-check yearly, and for an organization’s site, ask someone qualified.",
      "**Children and sensitive data.** Sites aimed at children, or that collect health, religious or similar sensitive information, face stricter rules in many places. Avoid collecting such data on a hobby site."
     ]
    },
    related:["data-protection-laws","cookies-cache","website-maintenance","hosting-options"],
    sources:[
     {t:"Your Europe: Online privacy: How to use cookies on your website", url:"https://europa.eu/youreurope/business/dealing-with-customers/data-protection/online-privacy/index_en.htm"},
     {t:"GitHub Docs: What is GitHub Pages? (Data collection)", url:"https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"}
    ], checked:"2026-11"},

   {id:"website-maintenance", title:"Looking after a live website", aka:["broken links","link rot","backups","restore","secrets in repositories","troubleshooting a site","re-run deploy"], tags:["publishing","maintenance"],
    summary:"A routine for a healthy site: link checks, current content, backups beyond the repository, no secrets, secure accounts, and an outside-in checklist when it breaks.",
    levels:{
     starter:[
      "A website needs light, regular care. Facts go stale, other sites move so your links break, and accounts need protecting.",
      {list:[
        "**Monthly:** click through your links (or use a link checker) and update dates, prices and events.",
        "**Every few months:** re-run PageSpeed Insights and WAVE; download a copy of the repository (**Code → Download ZIP**) and keep it somewhere else.",
        "**Yearly:** check the domain renewal date and payment card, and who has access."
      ]},
      "Your GitHub repository keeps every version of every file, so you can look back at a file’s **History** and restore an older version.",
      {key:"Small, regular checks prevent big repairs."},
      "And when something does break, work from the outside in: is it just you, is GitHub having problems, did the last deploy fail, did your last change cause it?"
     ],
     builder:[
      "**Broken links.** Renaming your own page breaks other people’s links to it. On GitHub Pages (no server redirects), leave a small page at the old address linking to the new one. Check outside links with a link checker such as W3C’s.",
      "**Backups.** The repository is one copy in one account. Keep a second copy elsewhere, and keep a private note of what isn’t in the repository: DNS records, registrar login and renewal date, Pages settings, form and analytics services.",
      "**Secrets.** Never commit passwords, API keys or tokens. A deleted file stays in the history, so a leaked secret must be revoked and replaced. GitHub may block some recognized secrets at upload (push protection); don’t rely on it.",
      "**When it breaks, outside in:**",
      {ol:[
        "Just you? Private window, mobile data, another device.",
        "GitHub incident? githubstatus.com.",
        "Failed deploy? Actions tab, read the log, re-run.",
        "Recent change? Compare commits; restore from History.",
        "Domain? Renewal, DNS records, `CNAME` file, certificate.",
        "Still stuck? GitHub Community discussions, Pages category, with details."
      ]},
      "**Content.** A “Last updated” line on pages with time-sensitive facts helps visitors judge freshness. Remove past events or move them to an archive page, so the home page always shows what’s current. Ask a friend to read the site once a year with fresh eyes."
     ],
     pro:[
      "**Re-running deploys.** From the run’s page: **Re-run jobs → Re-run failed jobs** or **Re-run all jobs**. Re-runs use the original commit and the original actor’s privileges; a run can be re-run up to 50 times, within 30 days. A new commit starts a fresh run instead.",
      "**Rewriting history.** Removing a secret from every past commit needs Git tooling (a later unit) and doesn’t help once the secret has been copied, so revocation comes first.",
      "**Account security.** Two-step verification on GitHub (which GitHub requires for many contributors), the registrar and DNS provider, and any form service. Store recovery codes in a password manager. Review collaborators and deploy keys on the repository yearly.",
      "**Dependencies.** Pin outside scripts to a specific version, prefer self-hosting small libraries, and consider Subresource Integrity (`integrity` attribute) for scripts from a CDN, so a changed file is refused.",
      "**Handover.** For club or community sites, document the setup and add a second trusted owner so the site survives a volunteer leaving. An organization account on GitHub helps here.",
      "**Retiring a site.** Unpublish Pages, then remove DNS records (to prevent takeovers), let the domain lapse or transfer it deliberately, and leave a note where visitors might look.",
      "**Logs of change.** Clear commit messages turn history into documentation: future you can see why a change was made as well as what changed."
     ]
    },
    related:["github-pages","backup","site-privacy-legal","custom-domains"],
    sources:[
     {t:"GitHub Docs: Re-running workflows and jobs", url:"https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs"},
     {t:"GitHub Docs: Deleting files in a repository", url:"https://docs.github.com/en/repositories/working-with-files/managing-files/deleting-files-in-a-repository"},
     {t:"MDN: Website security", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Website_security"}
    ], checked:"2026-11"}
  ],
  terms:[
   {id:"hosting", term:"Hosting (web hosting)", def:"Renting space on an always-on server that stores your site’s files and answers visitors’ browsers for you. Some static hosting is free.", codex:"hosting-options"},
   {id:"static-site", term:"Static site", def:"A website whose server sends the same ready-made files to every visitor. JavaScript can still make it interactive in the browser.", codex:"static-vs-dynamic"},
   {id:"dynamic-site", term:"Dynamic site", def:"A website where a program on the server builds pages for each request, often from a database. Shops, logins and social networks work this way.", codex:"static-vs-dynamic"},
   {id:"deploy", term:"Deploy", def:"To copy a site’s files to its host and make that version the live one. Each new deploy replaces what visitors see.", codex:"hosting-options"},
   {id:"repository", term:"Repository (repo)", def:"A project folder that Git looks after: the files plus the history of every saved change. It can be stored on your computer, on a service such as GitHub, or both.", codex:"github-pages"},
   {id:"commit", term:"Commit", def:"A saved version of the project in a repository, with a short message saying what changed. On GitHub Pages, each commit to the publishing branch starts a new deploy.", codex:"github-pages"},
   {id:"branch", term:"Branch", def:"A line of history in a repository. New repositories start with one called `main`; GitHub Pages publishes from the branch you choose.", codex:"github-pages"},
   {id:"publishing-source", term:"Publishing source", def:"The branch and folder (`/ (root)` or `/docs`) that GitHub Pages publishes, or a GitHub Actions workflow if you choose that instead.", codex:"github-pages"},
   {id:"github-pages", term:"GitHub Pages", def:"GitHub’s free static hosting: it publishes files from a repository at an address such as `your-username.github.io/repo-name/`.", codex:"github-pages"},
   {id:"registrar", term:"Registrar", def:"A company accredited to register domain names for you. You register a name for a period (often one to ten years) and renew it to keep it.", codex:"custom-domains"},
   {id:"apex-domain", term:"Apex domain", def:"A domain with nothing in front of it, such as `example.com` (not `www.example.com`). Also called the root, bare or naked domain. In DNS settings it’s written `@`.", codex:"dns-for-sites"},
   {id:"dns-record", term:"DNS record", def:"One entry in a domain’s DNS settings, with a name, a type (such as A, AAAA, CNAME or TXT), a value and a TTL.", codex:"dns-for-sites"},
   {id:"a-record", term:"A record", def:"A DNS record that points a name to an IPv4 address, such as `185.199.108.153`. An AAAA record does the same for an IPv6 address.", codex:"dns-for-sites"},
   {id:"cname", term:"CNAME record", def:"A DNS record that makes one name an alias for another, such as `www.example.com` → `your-username.github.io`. It holds a host name only, never a path.", codex:"dns-for-sites"},
   {id:"txt-record", term:"TXT record", def:"A DNS record that holds text. Services such as GitHub ask you to add one with a code to prove you control a domain.", codex:"dns-for-sites"},
   {id:"ttl", term:"TTL (time to live)", def:"How many seconds resolvers may cache a DNS answer before asking again. It’s why DNS changes take time to reach everyone.", codex:"dns-for-sites"},
   {id:"domain-verification", term:"Domain verification", def:"Proving to a service, usually with a TXT record, that you control a domain. On GitHub it stops other accounts publishing Pages sites at your domain.", codex:"custom-domains"},
   {id:"domain-takeover", term:"Domain takeover", def:"When someone else publishes at your domain because its DNS still points at a host where your site no longer exists. Verify domains and remove unused records.", codex:"custom-domains"},
   {id:"tls-certificate", term:"TLS certificate", def:"A digital ID for a domain, signed by a trusted certificate authority, that lets a server use HTTPS. Often still called an SSL certificate.", codex:"https-certificates"},
   {id:"mixed-content", term:"Mixed content", def:"An HTTPS page that loads images, styles or scripts over plain `http://`. Browsers block or warn about it; fix by using `https://` addresses.", codex:"https-certificates"},
   {id:"cdn", term:"CDN (content delivery network)", def:"Servers in many places that keep copies of a site’s files, so each visitor is served from somewhere nearby. Many static hosts use one.", codex:"hosting-options"},
   {id:"lighthouse", term:"Lighthouse", def:"Google’s free tool that tests a page in a simulated browser and scores performance, accessibility, best practices and SEO. Built into Chrome DevTools and PageSpeed Insights.", codex:"site-performance"},
   {id:"core-web-vitals", term:"Core Web Vitals", def:"Three measures of real visitors’ experience: LCP (loading, good within 2.5 s), INP (responsiveness, 200 ms or less) and CLS (layout stability, 0.1 or less).", codex:"site-performance"},
   {id:"meta-description", term:"Meta description", def:"A one- or two-sentence summary in a page’s head, `<meta name=\"description\">`. Search engines may show it under the link.", codex:"seo-basics"},
   {id:"open-graph", term:"Open Graph", def:"A set of `og:` meta tags (title, type, image, URL, description) that chat and social apps read to build link preview cards.", codex:"seo-basics"},
   {id:"favicon", term:"Favicon", def:"The small icon shown in browser tabs and bookmarks, linked from the page’s head with `<link rel=\"icon\">`.", codex:"seo-basics"},
   {id:"alt-text-web", term:"Alt text (on a web page)", def:"The `alt` attribute of an `<img>`: a text alternative read by screen readers and shown if the image fails. Empty (`alt=\"\"`) for decorative images.", codex:"site-accessibility-check"},
   {id:"404-page", term:"404 page", def:"The page a server shows when an address doesn’t exist (HTTP status 404, “Not Found”). On GitHub Pages you can make your own with a file named `404.html`.", codex:"github-pages"},
   {id:"broken-link", term:"Broken link", def:"A link that leads to an error, usually a 404, because the page was renamed, moved or deleted.", codex:"website-maintenance"},
   {id:"web-analytics", term:"Web analytics", def:"Tools that count and describe visits to a site. Some set cookies or send visitors’ data to another company, which can raise consent questions.", codex:"site-privacy-legal"},
   {id:"cookie-banner", term:"Cookie banner", def:"A notice asking visitors to accept or refuse cookies. Where consent is required, cookies that need it must not be set until the visitor agrees.", codex:"site-privacy-legal"},
   {id:"honeypot-field", term:"Honeypot field", def:"A form field hidden from people. Bots tend to fill in every field, so a form service can reject submissions where it isn’t empty.", codex:"site-privacy-legal"},
   {id:"secret-key", term:"Secret key (API key, token)", def:"A string that works like a password for a service. Never put one in a public repository; if it leaks, revoke it and make a new one.", codex:"website-maintenance"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"t2u5-q01", lesson:"t2u5-l1", level:1, q:"What is web hosting?", options:[
     {t:"Renting space on an always-on server", ok:true, why:"The host stores your site on servers that are always connected and answers every browser that asks."},
     {t:"Buying a domain name", why:"A domain is only a name; it doesn’t store any files."},
     {t:"Writing the HTML and CSS for your site", why:"That’s building the site. Hosting is where it lives once built."},
     {t:"Installing a web browser", why:"Browsers are what visitors use; hosting is on the other side of the connection."}
   ]},
   {id:"t2u5-q02", lesson:"t2u5-l1", level:2, q:"Which of these features can a purely static site provide without any outside service?", options:[
     {t:"A photo gallery that opens a larger image when you tap a thumbnail", ok:true, why:"JavaScript and CSS in the browser can do that; nothing needs storing on the server."},
     {t:"A guestbook where visitors’ messages appear for everyone", why:"Keeping and showing visitors’ messages needs storage on a server or a service."},
     {t:"Member logins", why:"Logins need a server to check passwords and remember sessions."},
     {t:"Taking card payments", why:"Payments need a secure server-side payment service."}
   ]},
   {id:"t2u5-q03", lesson:"t2u5-l1", level:1, q:"What does it mean to deploy a site?", options:[
     {t:"Copy its files to the host and make that version live", ok:true, why:"Deploying publishes a version; every new deploy replaces what visitors see."},
     {t:"Design it on paper first", why:"Planning comes before building; deploying is publishing."},
     {t:"Register its domain name", why:"Registering a name is separate from putting files online."},
     {t:"Delete the old version for ever", why:"A deploy replaces the live version, but a repository keeps the history."}
   ]},
   {id:"t2u5-q04", lesson:"t2u5-l6", level:1, q:"According to GitHub’s rules, which use of GitHub Pages is **not** allowed?", options:[
     {t:"Running an online shop that takes orders", ok:true, why:"GitHub says Pages isn’t for online businesses, e-commerce or commercial software as a service."},
     {t:"A personal portfolio", why:"Personal sites are an intended use."},
     {t:"A school club’s information page", why:"Clubs and projects are an intended use."},
     {t:"Documentation for an open-source project", why:"Project documentation is one of the most common uses."}
   ]},
   {id:"t2u5-q05", lesson:"t2u5-l6", level:3, q:"Kenji compares two domain offers: A costs $1 the first year and $20 a year after; B costs $12 every year. Which is cheaper over three years?", options:[
     {t:"B: $36, against $41 for A", ok:true, why:"A: 1 + 20 + 20 = $41. B: 12 × 3 = $36. The renewal price matters more than the first-year offer."},
     {t:"A: $3, against $36 for B", why:"That uses A’s first-year price for every year; renewals cost $20."},
     {t:"They cost the same", why:"Work it out: $41 against $36."},
     {t:"A, because the first year is almost free", why:"The first year is cheap, but two renewals at $20 cost more than B overall."}
   ]},
   {id:"t2u5-q06", lesson:"t2u5-l6", level:2, q:"Mei’s free host emails her: the site has used its monthly allowance and is paused until next month. Which host’s free plan works this way, according to its pricing page?", options:[
     {t:"Netlify", ok:true, why:"Netlify’s free plan has 300 credits a month. When they run out, projects pause until the next billing cycle."},
     {t:"GitHub Pages", why:"GitHub’s bandwidth limit is described as soft; it may rate-limit or contact you rather than pause by a monthly credit count."},
     {t:"Every host works this way", why:"Hosts handle limits differently, which is why reading each one’s page matters."},
     {t:"No host would ever do this", why:"Netlify’s pricing page describes exactly this behavior."}
   ]},
   {id:"t2u5-q07", lesson:"t2u5-l1", level:2, q:"Why do many people choose static hosting for a personal site?", options:[
     {t:"It’s often free, fast and low-maintenance", ok:true, why:"No server program of yours means little maintenance or security work: less to update and less to attack."},
     {t:"Static sites can’t use JavaScript, so they’re simpler", why:"Static sites can use JavaScript; it runs in the browser."},
     {t:"Search engines only list static sites", why:"Search engines list both kinds."},
     {t:"Static hosts include a free domain name of your own", why:"They give you a free address on their domain; your own domain is usually a separate yearly cost."}
   ]},
   {id:"t2u5-q08", lesson:"t2u5-l1", level:3, q:"Amara’s community garden site is static and on GitHub Pages. The group now wants volunteers to sign up for watering shifts on the site. What’s the simplest sensible approach?", options:[
     {t:"Keep the static site and link to a form service", ok:true, why:"Link to (or embed) a sign-up form from a form or scheduling service. The specialist service stores the sign-ups; the static site stays simple. Mention the service in a privacy note."},
     {t:"Rebuild the whole site on a paid dynamic host", why:"Possible, but far more work and cost for one form."},
     {t:"Add JavaScript that saves sign-ups in the HTML file", why:"Browser JavaScript can’t change files on the host; every visitor would see only their own change, briefly."},
     {t:"Ask volunteers to edit the repository", why:"That would require GitHub accounts and write access for everyone: impractical and risky."}
   ]},
   {id:"t2u5-q09", lesson:"t2u5-l6", level:2, q:"Why is it easy to move a static site to a different host?", options:[
     {t:"It’s just files, which any static host can serve", ok:true, why:"Upload the same files elsewhere and, with your own domain, update the DNS."},
     {t:"Hosts copy each other’s sites automatically", why:"They don’t; you deploy to the new host yourself."},
     {t:"The domain name stores the files", why:"Domains store no files; they point to a host."},
     {t:"It isn’t easy: static sites are locked to their host", why:"Static files aren’t tied to any host, which is one of their strengths."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"t2u5-q10", lesson:"t2u5-l2", level:1, q:"What is a commit?", options:[
     {t:"A saved version of the project, with a message saying what changed", ok:true, why:"Every upload or edit you save on GitHub’s website makes a commit."},
     {t:"A download of the files to your device", why:"Downloading copies files to your device. A commit saves a new version inside the repository."},
     {t:"The live website", why:"The website is published from the commits on the publishing branch."},
     {t:"A GitHub account setting", why:"Commits belong to repositories, not account settings."}
   ]},
   {id:"t2u5-q11", lesson:"t2u5-l2", level:2, q:"Priya wants her main personal site at `https://your-username.github.io/`, where `your-username` stands for her GitHub username. What must her repository be called?", options:[
     {t:"`your-username.github.io`", ok:true, why:"A user site must come from a repository named exactly username.github.io, in lower case."},
     {t:"`website`", why:"That would publish at `your-username.github.io/website/`, a project site."},
     {t:"`index.html`", why:"That’s the home page’s file name, not a repository name."},
     {t:"`Your-Username.github.io`, with capitals to match her display name", why:"GitHub says that if a username contains capital letters, the user site repository name must use lower case."}
   ]},
   {id:"t2u5-q12", lesson:"t2u5-l2", level:1, q:"Where in a repository do you turn on GitHub Pages?", options:[
     {t:"Settings → Pages → Build and deployment", ok:true, why:"There you choose “Deploy from a branch”, the branch and the folder."},
     {t:"The Issues tab", why:"Issues are for tracking tasks and bugs."},
     {t:"Your profile picture → Settings → Emails", why:"Account email settings don’t publish sites. (Profile Settings → Pages is for verifying domains.)"},
     {t:"Add file → Create new file", why:"That adds files; it doesn’t switch publishing on."}
   ]},
   {id:"t2u5-q13", lesson:"t2u5-l2", level:2, q:"Which file name will GitHub Pages use as a site’s home page?", options:[
     {t:"`index.html`", ok:true, why:"Pages looks for exactly this name (or index.md or README.md) at the top of the publishing source."},
     {t:"`Index.html`, with a capital I", why:"File names are case-sensitive; GitHub’s docs say `Index.html` won’t work."},
     {t:"`home.html`", why:"Any name works for other pages, but the home page must be `index.html`."},
     {t:"`index.HTML`, with a capital extension", why:"GitHub’s docs say it must be `index.html`, not `index.HTML`."}
   ]},
   {id:"t2u5-q14", lesson:"t2u5-l7", level:3, q:"Tomás’s project site at `your-username.github.io/choir/` shows text but no styling. His page has `<link rel=\"stylesheet\" href=\"/style.css\">` and `style.css` is at the top of the repository. What’s wrong?", options:[
     {t:"The leading slash makes the browser look for `your-username.github.io/style.css`, outside the project", ok:true, why:"A path starting with `/` begins at the top of the domain. `href=\"style.css\"` would find it inside `/choir/`."},
     {t:"GitHub Pages doesn’t support CSS", why:"It serves CSS files like any other file."},
     {t:"Style sheets must be in a folder called css", why:"Any folder works if the path matches."},
     {t:"He must wait 24 hours for CSS to deploy", why:"CSS deploys with everything else; the path is the problem."}
   ]},
   {id:"t2u5-q15", lesson:"t2u5-l7", level:2, q:"On a phone, how can Hana put uploaded photos into an `images` folder through the GitHub website?", options:[
     {t:"Create `images/notes.txt` to make the folder, then upload there", ok:true, why:"Typing a slash in a new file’s name creates a folder. Then open the folder and use Add file → Upload files: uploads go into the folder you’re viewing."},
     {t:"Drag the whole folder from the phone’s home screen onto the page", why:"Phones can’t drag folders into a browser page."},
     {t:"Rename each photo to start with `images-` before uploading it", why:"That changes the name, but doesn’t put the file in a folder; links to `images/…` would fail."},
     {t:"It’s impossible without a computer", why:"It’s possible with the folder trick described in the lesson."}
   ]},
   {id:"t2u5-q16", lesson:"t2u5-l7", level:2, q:"Where can you watch a GitHub Pages deploy and read its log?", options:[
     {t:"The repository’s Actions tab", ok:true, why:"Each deploy is a workflow run there, with a status and a log."},
     {t:"The Insights tab’s traffic graph", why:"Traffic shows visitors, not deploys."},
     {t:"The README file", why:"The README is a file in the repository, not a log."},
     {t:"Your email inbox only", why:"GitHub may email about failures, but the full log is in Actions."}
   ]},
   {id:"t2u5-q17", lesson:"t2u5-l7", level:3, q:"Lucía fixed a typo, the Actions run is green, but her phone still shows the old text. What should she try first?", options:[
     {t:"Open it in a private tab, or force a full reload", ok:true, why:"That skips the browser’s cached copy. A green run means the new version is live; the old text is almost certainly a cached copy."},
     {t:"Delete the repository and upload everything again", why:"Drastic and unnecessary: the deploy already worked."},
     {t:"Change the publishing source to `/docs`", why:"That would move the site’s source and probably cause a 404."},
     {t:"Wait a week", why:"Cached copies usually expire much sooner, and a private tab shows the new version at once."}
   ]},
   {id:"t2u5-q18", lesson:"t2u5-l2", level:1, q:"On GitHub’s free plan, what must be true of a repository to publish it with GitHub Pages?", options:[
     {t:"It must be public", ok:true, why:"Pages is available in public repositories on GitHub Free. Private repositories need a paid plan."},
     {t:"It must be private", why:"Private repositories can’t publish with Pages on the free plan."},
     {t:"It must contain at least 100 files", why:"There’s no minimum; one `index.html` is enough."},
     {t:"It must be older than a week", why:"A new repository can publish straight away."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"t2u5-q19", lesson:"t2u5-l3", level:1, q:"What does a registrar do?", options:[
     {t:"Registers domain names for you, for a period you pay for", ok:true, why:"You register through a registrar and renew to keep the name."},
     {t:"Hosts your website’s files", why:"Some registrars also sell hosting. But registering and hosting are different services."},
     {t:"Issues HTTPS certificates", why:"Certificate authorities, such as Let’s Encrypt, do that."},
     {t:"Builds your web pages", why:"That’s your job, or a site builder’s."}
   ]},
   {id:"t2u5-q20", lesson:"t2u5-l3", level:2, q:"Which DNS record should point `www.example.com` at a GitHub Pages user site?", options:[
     {t:"A CNAME record with the value `your-username.github.io`", ok:true, why:"A subdomain is set up as an alias of your github.io name."},
     {t:"A CNAME record with the value `your-username.github.io/my-repo`", why:"A CNAME holds a host name only; GitHub finds the repository from the domain you saved."},
     {t:"A TXT record with the value `www`", why:"TXT records hold text such as verification codes; they don’t direct visitors."},
     {t:"An A record with the value `your-username.github.io`", why:"A records hold IP addresses, not names."}
   ]},
   {id:"t2u5-q21", lesson:"t2u5-l3", level:1, q:"In DNS settings, what does `@` usually stand for?", options:[
     {t:"The domain itself (the apex), such as `example.com`", ok:true, why:"Record names are relative to the domain; `@` means the domain with nothing in front."},
     {t:"Every subdomain at once", why:"That would be a wildcard, written `*`, which GitHub advises against."},
     {t:"An email address", why:"Email uses MX records; `@` in DNS settings is shorthand for the apex."},
     {t:"The `www` subdomain", why:"`www` is written as `www`."}
   ]},
   {id:"t2u5-q22", lesson:"t2u5-l3", level:2, q:"Why does GitHub recommend verifying your custom domain?", options:[
     {t:"So no one else can use your domain on GitHub", ok:true, why:"Without it, other GitHub users could publish their own Pages site at your domain. Verification restricts the domain and its immediate subdomains to your account’s repositories."},
     {t:"So your site loads faster", why:"Verification is about ownership, not speed."},
     {t:"It’s required before you’re allowed to buy the domain", why:"You buy the domain from a registrar; verification happens afterwards, on GitHub."},
     {t:"So the domain renews automatically", why:"Renewal is set at your registrar."}
   ]},
   {id:"t2u5-q23", lesson:"t2u5-l3", level:3, q:"Fatima deleted her old portfolio repository last year but left `www` pointing to her GitHub Pages address (`your-username.github.io`, standing for her username). Her domain was never verified. Today a stranger’s page appears at her address. What happened, and what should she do?", options:[
     {t:"A domain takeover: she should verify the domain and fix DNS", ok:true, why:"Someone added her domain to their repository. The leftover record sent visitors to GitHub, where no site claimed the name. Verifying a domain that another account is using (but hasn’t verified) releases it to her at once, and fixing or removing the DNS record closes the gap."},
     {t:"Her registrar sold the domain on, and she can’t do anything about it", why:"The domain is still hers; the problem is a dangling DNS record."},
     {t:"Her browser cache is showing someone else’s site", why:"Caches store your own earlier visits; they don’t invent other people’s pages."},
     {t:"GitHub moved her site to a new owner after a year", why:"GitHub doesn’t transfer sites; the record pointed at GitHub with nothing of hers behind it."}
   ]},
   {id:"t2u5-q24", lesson:"t2u5-l3", level:2, q:"Ana set up her DNS an hour ago. Some friends see her new site; others still see the registrar’s parking page. What’s the likely reason?", options:[
     {t:"Some resolvers still have the old answer cached", ok:true, why:"Resolvers keep an answer for the record’s TTL. DNS changes reach people as cached answers expire; GitHub allows up to 24 hours."},
     {t:"Her site is only visible in some countries for now", why:"GitHub Pages doesn’t restrict visitors by country."},
     {t:"Her friends need to install a certificate", why:"Visitors never install certificates for a site."},
     {t:"She needs a separate site for each friend", why:"Everyone reaches the same site once DNS has updated."}
   ]},
   {id:"t2u5-q25", lesson:"t2u5-l3", level:1, q:"Who provides the HTTPS certificate for a custom domain on GitHub Pages?", options:[
     {t:"GitHub requests it automatically from Let’s Encrypt", ok:true, why:"After the DNS check passes, GitHub gets, installs and renews the certificate for you."},
     {t:"You must buy one and upload it", why:"There’s nothing to buy or upload on GitHub Pages."},
     {t:"Your registrar emails it to visitors", why:"Visitors never receive certificates by email. Servers present them during the connection."},
     {t:"Nobody: custom domains can’t use HTTPS on GitHub Pages", why:"All Pages sites, including correctly configured custom domains, support HTTPS."}
   ]},
   {id:"t2u5-q26", lesson:"t2u5-l3", level:3, q:"Sione’s site at his custom domain works over HTTPS, but the browser shows a warning on one page that loads a photo from `http://images.example.net/band.jpg`. What’s the fix?", options:[
     {t:"Change the address to `https://`", ok:true, why:"An HTTP resource on an HTTPS page is mixed content; serving it over HTTPS (or hosting the photo with the site) removes the warning."},
     {t:"Turn off Enforce HTTPS for the whole site", why:"That weakens the whole site and doesn’t fix the mixed content."},
     {t:"Remove the custom domain", why:"The domain isn’t the problem; the one insecure image address is."},
     {t:"Add another A record", why:"DNS records don’t affect which addresses a page loads."}
   ]},
   {id:"t2u5-q27", lesson:"t2u5-l3", level:2, q:"Kenji’s domain will expire next month. What happens if he doesn’t renew it?", options:[
     {t:"His site and email there stop working", ok:true, why:"Registration lasts only as long as it’s paid for, and after any grace periods the name can be released to others. ICANN describes a 30-day Redemption Grace Period for generic domains before deletion."},
     {t:"Nothing: domains are permanent once bought", why:"Domains are registered for a period and must be renewed."},
     {t:"GitHub renews it for him", why:"GitHub doesn’t sell or renew domains; the registrar does."},
     {t:"Only the HTTPS padlock disappears", why:"Without the domain, the site can’t be reached by that name at all."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"t2u5-q28", lesson:"t2u5-l4", level:1, q:"In PageSpeed Insights, what Performance score does Google describe as good?", options:[
     {t:"90 or above", ok:true, why:"90+ is good, 50–89 needs improvement, below 50 is poor."},
     {t:"50 or above", why:"50–89 is “needs improvement”."},
     {t:"Exactly 100", why:"Perfect scores aren’t needed; 90 or above is good."},
     {t:"Any score, as long as the site loads", why:"The scores have defined ranges."}
   ]},
   {id:"t2u5-q29", lesson:"t2u5-l4", level:2, q:"Which format suits a company logo made of a few flat shapes best?", options:[
     {t:"SVG", ok:true, why:"SVG draws shapes, so it’s sharp at every size and usually tiny."},
     {t:"A high-quality JPEG", why:"JPEG is for photos; it blurs sharp edges and can’t be transparent."},
     {t:"A 4000-pixel PNG", why:"Far bigger than needed; SVG scales without extra pixels."},
     {t:"A GIF animation", why:"Nothing needs animating; GIF files are also poorly compressed."}
   ]},
   {id:"t2u5-q30", lesson:"t2u5-l4", level:2, q:"Why give an `<img>` its `width` and `height` attributes?", options:[
     {t:"So the page doesn’t jump while the image loads", ok:true, why:"The browser reserves the right space before the image arrives. That protects CLS (layout stability). CSS such as `max-width: 100%; height: auto;` still lets it shrink on phones."},
     {t:"To make the file download faster", why:"The attributes don’t change the file; resizing and compressing it does."},
     {t:"Because images without them never display on the page", why:"They display, but the page may jump as they load."},
     {t:"To stop search engines indexing the image", why:"These attributes have nothing to do with indexing."}
   ]},
   {id:"t2u5-q31", lesson:"t2u5-l4", level:2, q:"Where should `loading=\"lazy\"` be used?", options:[
     {t:"On images further down the page", ok:true, why:"Not on the main image at the top. Lazy loading delays images until the visitor scrolls near them; the first big image should load immediately."},
     {t:"On every image, including the main one", why:"Delaying the main image slows the main content appearing (LCP)."},
     {t:"Only on SVG files", why:"It works on any image; position on the page is what matters."},
     {t:"Nowhere: browsers ignore it", why:"Current browsers support native lazy loading."}
   ]},
   {id:"t2u5-q32", lesson:"t2u5-l9", level:1, q:"What does a meta description do?", options:[
     {t:"Gives a summary that search engines may show", ok:true, why:"A short summary may appear under your link. Google says it may use it when it describes the page better than text from the page."},
     {t:"Guarantees your page a higher place in search results", why:"There’s no such guarantee."},
     {t:"Sets the text in the browser tab", why:"The `<title>` does that."},
     {t:"Lists keywords for Google to rank", why:"Google doesn’t use the keywords meta tag at all."}
   ]},
   {id:"t2u5-q33", lesson:"t2u5-l9", level:3, q:"Oluwaseun shares his site in a group chat, but the preview shows no image. His head has `<meta property=\"og:image\" content=\"images/card.jpg\">`. What’s the most likely fix?", options:[
     {t:"Use the full address: `https://…/images/card.jpg`", ok:true, why:"Preview cards are built by the app’s servers, which need an absolute URL for the image."},
     {t:"Rename the image `og.jpg`", why:"The name doesn’t matter; the address must be complete."},
     {t:"Add more keywords to the page", why:"Keywords have nothing to do with link previews."},
     {t:"Move the tag into the body", why:"Meta tags belong in the head; moving it would make things worse."}
   ]},
   {id:"t2u5-q34", lesson:"t2u5-l10", level:2, q:"What alt text should a purely decorative swirl between sections have?", options:[
     {t:"`alt=\"\"` (empty), so screen readers skip it", ok:true, why:"Decorative images add nothing to the content. An empty alt hides them from assistive technology."},
     {t:"No alt attribute at all", why:"Without the attribute, some screen readers read the file name instead."},
     {t:"`alt=\"swirl.png\"`", why:"File names are noise for listeners."},
     {t:"`alt=\"Decorative image of a beautiful blue swirl\"`", why:"It adds words to listen to with no information."}
   ]},
   {id:"t2u5-q35", lesson:"t2u5-l10", level:3, q:"Hana’s site passes WAVE with no errors. Is it accessible?", options:[
     {t:"Not necessarily: she should also test by hand", ok:true, why:"Tools can’t judge things like whether alt text is accurate or focus order makes sense. W3C warns a page could pass quick checks yet still have significant barriers."},
     {t:"Yes: no errors means it’s fully accessible to everyone", why:"Automated tools find only some problems."},
     {t:"No: WAVE results are always wrong", why:"WAVE is useful; it just can’t judge everything."},
     {t:"Only if the Lighthouse score is also 100", why:"Lighthouse has the same limits as other automated tools."}
   ]},
   {id:"t2u5-q36", lesson:"t2u5-l8", level:2, q:"On a GitHub Pages project site called `club`, which link in `404.html` will load the style sheet from any wrong address?", options:[
     {t:"`<link rel=\"stylesheet\" href=\"/club/style.css\">`", ok:true, why:"The 404 page appears at whatever address was requested. A path from the top of the domain, including the repository name, works from anywhere."},
     {t:"`<link rel=\"stylesheet\" href=\"style.css\">`", why:"Relative paths are worked out from the wrong address, so they fail at deeper addresses."},
     {t:"`<link rel=\"stylesheet\" href=\"/style.css\">`", why:"On a project site this points outside the project, to the top of the github.io domain."},
     {t:"`<link rel=\"stylesheet\" href=\"../style.css\">`", why:"This depends on the depth of the requested address, so it fails at some addresses."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"t2u5-q37", lesson:"t2u5-l5", level:1, q:"Why do links to other websites break over time?", options:[
     {t:"Other sites move, rename or delete their pages", ok:true, why:"You don’t control outside pages, so check those links regularly."},
     {t:"Browsers stop supporting old links", why:"A link is just an address; browsers don’t expire them."},
     {t:"GitHub removes outside links after a year", why:"GitHub doesn’t change your files."},
     {t:"HTML links only last until the next deploy", why:"Links last as long as the page they point to exists."}
   ]},
   {id:"t2u5-q38", lesson:"t2u5-l11", level:3, q:"Kenji’s public repository has a file `config.js` with the secret key for his contact-form service. He removes the key from the file in his next commit. What should he do now?", options:[
     {t:"Turn the old key off at the form service and make a new one", ok:true, why:"The old commit still contains the key, and public repositories are searched for keys all the time. Once it is turned off (revoked), the leaked key is useless."},
     {t:"Nothing: the key is no longer in the file", why:"Removing it makes a new commit; the key remains in the history."},
     {t:"Rename the repository", why:"Renaming doesn’t remove anything from the history."},
     {t:"Make the repository private and keep the key", why:"It may already have been copied, and on the free plan Pages would stop. Turn the key off and make a new one."}
   ]},
   {id:"t2u5-q39", lesson:"t2u5-l5", level:2, q:"Which of these is **not** kept in your GitHub repository’s history?", options:[
     {t:"Your domain’s DNS records", ok:true, why:"DNS records are kept at your DNS provider; keep a private note of them."},
     {t:"Earlier versions of index.html", why:"Every committed version is kept."},
     {t:"The images you uploaded", why:"Uploaded images are commits like any other file."},
     {t:"The CNAME file created when you saved a custom domain", why:"When publishing from a branch, saving the domain commits that file."}
   ]},
   {id:"t2u5-q40", lesson:"t2u5-l5", level:2, q:"Why keep a downloaded ZIP of your repository somewhere else, when GitHub keeps all the history?", options:[
     {t:"In case the account or repository is lost", ok:true, why:"If you lose access to the account or the repository is deleted, you still have the site. One copy in one account is a single point of failure; a second copy elsewhere follows good backup practice."},
     {t:"Because GitHub deletes history after a year", why:"GitHub keeps history; the risk is losing access to it."},
     {t:"Because the ZIP makes the site load faster", why:"A local copy doesn’t affect the live site."},
     {t:"It’s required before every deploy", why:"It’s a backup habit, not a deploy step."}
   ]},
   {id:"t2u5-q41", lesson:"t2u5-l11", level:2, q:"What is a honeypot field in a contact form?", options:[
     {t:"A hidden field that only bots tend to fill in", ok:true, why:"Real visitors never see it, so a filled-in honeypot signals a bot, and those submissions can be rejected."},
     {t:"A field that asks for the visitor’s password to stop spam", why:"Contact forms should never ask for passwords."},
     {t:"A field that stores cookies", why:"Form fields don’t store cookies."},
     {t:"A box that offers visitors a prize", why:"It’s a spam trap, not a reward."}
   ]},
   {id:"t2u5-q42", lesson:"t2u5-l11", level:3, q:"Lucía’s café site (visitors mostly in the EU) uses no cookies. She wants to add an analytics script that sets cookies to track visits. What does the EU’s official guidance indicate?", options:[
     {t:"She needs consent before those cookies are set", ok:true, why:"The EU’s Your Europe guidance lists tracking cookies used for analytics among those needing consent first. It also says withdrawing consent must be as easy as giving it."},
     {t:"Nothing changes, because analytics is always exempt", why:"Only strictly necessary cookies are exempt; tracking for analytics isn’t."},
     {t:"Adding a banner that only says “we use cookies” is enough", why:"Where consent is needed, the cookies must wait until the visitor agrees; a notice alone doesn’t do that."},
     {t:"Cookie rules only apply to sites that sell things", why:"They apply to storing information on visitors’ devices, whatever the site does."}
   ]},
   {id:"t2u5-q43", lesson:"t2u5-l11", level:1, q:"Why can’t a static site on GitHub Pages receive contact-form messages by itself?", options:[
     {t:"There’s no program on the server to receive and store them", ok:true, why:"Static hosting only sends files; a form must send to an outside service, or you use email."},
     {t:"HTML doesn’t have forms", why:"HTML has forms; the problem is what receives the data."},
     {t:"GitHub blocks all forms", why:"Forms display fine; they just need somewhere to send data."},
     {t:"Forms only work with a custom domain", why:"The domain doesn’t matter; a receiver does."}
   ]},
   {id:"t2u5-q44", lesson:"t2u5-l5", level:3, q:"Mei’s latest change doesn’t appear for anyone. GitHub’s status page shows no incidents, and the latest Actions run has a red cross. What’s her next step?", options:[
     {t:"Open that run and read the log to see which step failed and why", ok:true, why:"The log says what went wrong; if it’s a temporary GitHub-side error, she can re-run it."},
     {t:"Buy a new domain", why:"Nothing points to the domain; the deploy failed."},
     {t:"Clear her browser cache", why:"Nobody sees the change, so it isn’t her cache."},
     {t:"Delete the Actions tab", why:"The Actions tab is where she’ll find the answer."}
   ]},
   {id:"t2u5-q45", lesson:"t2u5-l5", level:2, q:"Which habit best protects a club’s site when the volunteer who built it moves on?", options:[
     {t:"A second trusted owner and private notes on the setup", ok:true, why:"The site depends on accounts and settings outside the repository. Sharing ownership, and keeping a private note of the domain, DNS and service logins and renewal dates, keeps it running."},
     {t:"Keeping all passwords in a file in the public repository", why:"Never put passwords in a repository, public or not."},
     {t:"Turning off two-step verification so others can log in", why:"That weakens security; add other owners instead of sharing one login."},
     {t:"Deleting the site so it can’t go out of date", why:"That throws away the club’s work rather than handing it over."}
   ]},
    {id:"t2u5-q46", lesson:"t2u5-l1", level:3, q:"Bilal’s static page has a **Like** button with a counter in JavaScript. He taps it ten times on his phone, and it shows 10. Then his friend opens the same page on her own phone. What does her counter show?", options:[
      {t:"0, because the count was kept only in Bilal’s browser", ok:true, why:"The script runs on each visitor’s own device. Nothing sent the count to the host, and a static host only sends files, so every visitor starts at 0."},
      {t:"10, because the host saved Bilal’s taps", why:"A static host doesn’t store anything visitors do. It never changes the files it sends."},
      {t:"11, because her visit adds one", why:"The counter goes up only when someone taps the button, and it starts again from 0 on every device."},
      {t:"An error, because static pages can’t run JavaScript", why:"Static pages can run JavaScript: it runs in the visitor’s browser. It just can’t keep the count for others."}
    ]},
    {id:"t2u5-q47", lesson:"t2u5-l6", level:1, q:"Tomás creates a GitHub account with the username `tomas-r`. What will the address of his GitHub Pages user site be?", options:[
      {t:"`https://tomas-r.github.io/`", ok:true, why:"The username becomes the first part of every GitHub Pages address, which is why a short, simple username is a good choice."},
      {t:"`https://github.com/tomas-r/`", why:"That is his profile page on GitHub, not a published website. Sites are on `github.io`."},
      {t:"`https://tomas-r.com/`", why:"A domain of his own is something he would register separately. GitHub gives him an address on `github.io`."},
      {t:"An address with a random code, chosen by GitHub", why:"The address follows from his username, so he knows it in advance."}
    ]},
    {id:"t2u5-q48", lesson:"t2u5-l6", level:2, q:"Why might Priya tick **Keep my email addresses private** in her GitHub settings before she publishes her site?", options:[
      {t:"Every commit records an email address, and in a public repository anyone can read it", ok:true, why:"With the setting on, GitHub records a private no-reply address on her web commits instead of her real one."},
      {t:"Without it, her site can’t be published", why:"Pages works either way. The setting is about privacy, not publishing."},
      {t:"It hides the whole repository from visitors", why:"On the free plan the repository must be public. The setting only hides her email address in commits."},
      {t:"It stops spam reaching her contact form", why:"A contact form is a separate service. This setting is about the address recorded with each commit."}
    ]},
    {id:"t2u5-q49", lesson:"t2u5-l2", level:2, q:"Ana published a test site by mistake. She wants the website gone, but she wants to keep the repository and its files. What should she do?", options:[
      {t:"Unpublish it in Settings → Pages", ok:true, why:"Unpublishing stops the website. The repository, its files and their history stay as they are."},
      {t:"Delete the repository", why:"That would remove the site, but also the files and their history, which she wants to keep."},
      {t:"Rename `index.html` to `Index.html`", why:"Visitors would then see a 404 or the README, but the site is still published. Unpublishing is the clean way."},
      {t:"Make the repository private and keep Pages on", why:"On the free plan, a private repository can’t publish with Pages at all. Unpublishing is the direct way to stop the site."}
    ]},
    {id:"t2u5-q50", lesson:"t2u5-l7", level:2, q:"Mei’s `index.html` and `contact.html` are both at the top level of her repository. Which link should `contact.html` use to go back to the home page?", options:[
      {t:"`<a href=\"index.html\">Home</a>`", ok:true, why:"Both pages are in the same folder, so the link is just the other file’s name."},
      {t:"`<a href=\"/index.html\">Home</a>`", why:"On a project site, the leading slash points to the top of the whole domain, outside her project."},
      {t:"`<a href=\"home.html\">Home</a>`", why:"The home page’s file is called `index.html`. There is no `home.html`, so this link gives a 404."},
      {t:"`<a href=\"../index.html\">Home</a>`", why:"`../` goes up one folder, out of her project. The two pages are in the same folder."}
    ]},
    {id:"t2u5-q51", lesson:"t2u5-l7", level:2, q:"Why put a site’s CSS in its own `style.css` file instead of a `<style>` element on each page?", options:[
      {t:"Every page can link the same file, so one change restyles the whole site", ok:true, why:"With one shared stylesheet, the pages always match, and a fix is made once."},
      {t:"GitHub Pages ignores `<style>` elements", why:"`<style>` works on GitHub Pages. A shared file is simply easier to keep consistent."},
      {t:"CSS in a separate file is checked for mistakes", why:"Nothing checks it. The advantage is that every page uses the same rules."},
      {t:"Pages with `<style>` can’t have photos", why:"The two have nothing to do with each other."}
    ]},
    {id:"t2u5-q52", lesson:"t2u5-l8", level:2, q:"Sione’s site shows the text of his `README.md` instead of his home page. What does that tell him?", options:[
      {t:"GitHub Pages found no `index.html` at the top level, so it fell back to the README", ok:true, why:"Pages looks for `index.html`, then `index.md`, then `README.md`. Check the home page’s exact name and that it isn’t inside a folder."},
      {t:"His README is too long", why:"The README’s length doesn’t matter. It appears because Pages found no `index.html` where it looks."},
      {t:"His site was unpublished", why:"An unpublished site shows nothing from the repository. The README appearing means the site is live but has no home page."},
      {t:"His browser cache is broken", why:"A cache shows an older version of your own page, not a different file."}
    ]},
    {id:"t2u5-q53", lesson:"t2u5-l8", level:2, q:"Lucía’s deploy fails. GitHub’s status page shows no problems. She re-runs the failed job and it fails again at the same step. What should she do next?", options:[
      {t:"Read the log’s message for that step, looking for one of her file names or a line number", ok:true, why:"A failure that repeats while GitHub is healthy is probably caused by something in her files. The log says what went wrong."},
      {t:"Keep re-running it until it works", why:"Re-running helps with problems on GitHub’s side. The same failure twice in a row points to her files."},
      {t:"Delete the repository and start again", why:"That throws away her history and doesn’t tell her what went wrong."},
      {t:"Wait 24 hours for GitHub to fix it", why:"The status page shows no problem on GitHub’s side, so waiting is unlikely to help."}
    ]},
    {id:"t2u5-q54", lesson:"t2u5-l8", level:3, q:"What does this log?\n\n`console.log(new URL(\"../style.css\", \"https://your-username.github.io/club/events/june.html\").href);`", options:[
      {t:"`https://your-username.github.io/club/style.css`", ok:true, why:"The page’s folder is `/club/events/`. `../` goes up one folder, to `/club/`, where it finds `style.css`."},
      {t:"`https://your-username.github.io/style.css`", why:"That goes up two folders. `../` goes up only one, from `events` to `club`."},
      {t:"`https://your-username.github.io/club/events/style.css`", why:"That would be the answer for `style.css` without `../`. The `../` first goes up one folder."},
      {t:"`../style.css`", why:"`new URL` always works out a full address that starts with `https://`."}
    ]},
    {id:"t2u5-q55", lesson:"t2u5-l8", level:2, q:"Kenji’s home page loads, but its link to **About** gives a 404. The link says `href=\"About.html\"`, and the file is `about.html`. What’s the fix?", options:[
      {t:"Change the link to `about.html`, to match the file exactly", ok:true, why:"On a web server, file names are case-sensitive, so the link and the name must match letter for letter."},
      {t:"Wait for the deploy to finish", why:"The home page already loads, so the deploy worked. The link asks for a file that doesn’t exist."},
      {t:"Add a slash: `href=\"/About.html\"`", why:"That still has the capital A, and on a project site the slash points outside the project."},
      {t:"Rename `index.html` to `About.html`", why:"That would break the home page. Only the link needs changing."}
    ]},
    {id:"t2u5-q56", lesson:"t2u5-l8", level:1, q:"What must the file for a custom 404 page on GitHub Pages be called, and where does it go?", options:[
      {t:"`404.html`, at the top level of the publishing source", ok:true, why:"GitHub Pages looks for that name there, and shows the page for any address that doesn’t exist."},
      {t:"`error.html`, in an `errors` folder", why:"Pages doesn’t look for that name. It must be `404.html` at the top level."},
      {t:"`notfound.html`, anywhere in the repository", why:"The name and the place matter: `404.html`, at the top level."},
      {t:"No file: you set the message in Settings → Pages", why:"There is no such setting. You make a page called `404.html`."}
    ]},
    {id:"t2u5-q57", lesson:"t2u5-l4", level:2, q:"A page has `<picture><source srcset=\"tree.avif\" type=\"image/avif\"><img src=\"tree.jpg\" alt=\"An apple tree in blossom\"></picture>`. Which file does a browser that can’t show AVIF use?", options:[
      {t:"`tree.jpg`, from the `<img>` inside", ok:true, why:"The browser takes the first format it can show. If it can’t show AVIF, it skips the `<source>` and uses the `<img>`, the fallback."},
      {t:"`tree.avif`, converted by the browser", why:"Browsers don’t convert formats. A browser that can’t read AVIF skips it."},
      {t:"No image: it shows only the alt text", why:"The `<img>` is there for exactly this case, so the JPEG appears."},
      {t:"Both, one after the other", why:"The browser picks one file: the first it can show."}
    ]},
    {id:"t2u5-q58", lesson:"t2u5-l4", level:2, q:"Ravi’s page shows a photo 700 pixels wide. His camera file is 4000 pixels wide and 5 MB. Which plan makes the file much smaller without a visible loss on sharp screens?", options:[
      {t:"Resize it to about 1400 pixels wide and save it at a quality around 75", ok:true, why:"Twice the shown width covers sharp screens, and MDN suggests a quality around 75% gives good results."},
      {t:"Keep 4000 pixels and set `width=\"700\"` in the HTML", why:"The attribute changes how it’s shown, not what is downloaded. All 5 MB still arrive."},
      {t:"Resize it to 350 pixels to make it as small as possible", why:"That is smaller than the shown size, so the photo would look blurry."},
      {t:"Save it as a PNG", why:"PNG suits screenshots and flat colors. For photos it usually makes larger files than JPEG or WebP."}
    ]},
    {id:"t2u5-q59", lesson:"t2u5-l9", level:2, q:"All five pages of Hana’s site have `<title>Hana’s site</title>`. What’s the problem?", options:[
      {t:"In tabs, bookmarks and search results, visitors can’t tell the pages apart", ok:true, why:"Each page should have its own specific title, such as “Recipes · Hana’s kitchen”."},
      {t:"Titles must be under five characters", why:"There is no such rule. Titles should be specific and descriptive."},
      {t:"Nothing: the title only matters on the home page", why:"Every page’s title shows in tabs, bookmarks and search results."},
      {t:"A page can’t share its title with another page, so the site won’t publish", why:"The site publishes fine. The problem is that the titles don’t help anyone."}
    ]},
    {id:"t2u5-q60", lesson:"t2u5-l9", level:2, q:"Which line is a correct Open Graph tag for a preview card’s title?", options:[
      {t:"`<meta property=\"og:title\" content=\"Green Corner Garden\">`", ok:true, why:"Open Graph tags use `property` for the name and `content` for the value."},
      {t:"`<meta name=\"og:title\">Green Corner Garden</meta>`", why:"`<meta>` has no closing tag and no text between tags. The value goes in `content`."},
      {t:"`<og:title>Green Corner Garden</og:title>`", why:"There is no `og:title` element. Open Graph uses `<meta>` tags."},
      {t:"`<title property=\"og\">Green Corner Garden</title>`", why:"That is the page’s normal title with an extra attribute. Open Graph needs its own `<meta>` tag."}
    ]},
    {id:"t2u5-q61", lesson:"t2u5-l9", level:2, q:"Tomás’s project site is at `your-username.github.io/choir/`. His `favicon.png` is next to `index.html`. Which line should go in the head?", options:[
      {t:"`<link rel=\"icon\" href=\"favicon.png\" type=\"image/png\">`", ok:true, why:"A relative path finds the file in the same folder as the page."},
      {t:"`<link rel=\"icon\" href=\"/favicon.png\" type=\"image/png\">`", why:"The leading slash looks at the top of the whole github.io domain, outside his project."},
      {t:"`<img src=\"favicon.png\" alt=\"icon\">`", why:"That puts the picture on the page itself. A favicon is linked from the head with `rel=\"icon\"`."},
      {t:"`<meta property=\"og:image\" content=\"favicon.png\">`", why:"`og:image` is for preview cards, and it needs a full address. The tab icon uses `<link rel=\"icon\">`."}
    ]},
    {id:"t2u5-q62", lesson:"t2u5-l9", level:1, q:"Oluwaseun published his site yesterday. A search for `site:` and his address shows nothing. What’s the most accurate conclusion?", options:[
      {t:"That is normal for a new site: Google says changes can take hours to months to show", ok:true, why:"Search engines need time to find a new site. Clear titles, descriptions and links from other sites help."},
      {t:"His site is broken", why:"The search says nothing about whether the site works. Open the address to check that."},
      {t:"He must add a `keywords` meta tag", why:"Google Search doesn’t use the `keywords` meta tag."},
      {t:"GitHub Pages sites never appear in search results", why:"They can appear like any other site, once search engines have found them."}
    ]},
    {id:"t2u5-q63", lesson:"t2u5-l10", level:1, q:"What does `lang=\"en\"` in `<html lang=\"en\">` help with?", options:[
      {t:"Screen readers pronounce the page’s words in the right language", ok:true, why:"It tells screen readers, and search engines, which language the page is in."},
      {t:"It translates the page into English", why:"It doesn’t change the text. It says which language the text is already in."},
      {t:"It makes the page load faster", why:"It has no effect on speed."},
      {t:"It is needed for links to work", why:"Links work without it. It helps people who listen to the page."}
    ]},
    {id:"t2u5-q64", lesson:"t2u5-l10", level:2, q:"A screen reader user lists all the links on Mei’s page and hears “read more, read more, read more”. What should Mei change?", options:[
      {t:"The link text, so each link says where it goes", ok:true, why:"For example “Read the spring newsletter”. Link text should make sense on its own."},
      {t:"The color of the links", why:"Color helps sighted visitors find links, but the listener hears only the words."},
      {t:"Nothing: the words around each link explain it", why:"In a list of links, the words around them aren’t read. Each link needs its own clear text."},
      {t:"Add alt text to the links", why:"`alt` is for images. A text link’s name is its text."}
    ]},
    {id:"t2u5-q65", lesson:"t2u5-l10", level:2, q:"Kenji’s page has an `<h1>`, then the next heading is an `<h4>` because he liked its size. What should he do?", options:[
      {t:"Use an `<h2>` and change its size with CSS", ok:true, why:"Heading levels give the page’s outline. Size is a job for CSS, so the levels can stay in order."},
      {t:"Keep the `<h4>`: levels only change the size", why:"Screen reader users jump between headings by level, so a skipped level makes the outline confusing."},
      {t:"Replace it with bold text", why:"Bold text isn’t a heading, so it disappears from the outline altogether."},
      {t:"Make every heading an `<h1>`", why:"One `<h1>` names the page; sections below it are `<h2>`."}
    ]},
    {id:"t2u5-q66", lesson:"t2u5-l10", level:3, q:"Ana’s site passes WAVE. In the keyboard test on her computer, she presses Tab but can’t see where she is on the page. What’s the likely cause?", options:[
      {t:"Her CSS removes the focus outline that shows where the keyboard is", ok:true, why:"Some stylesheets switch it off with a rule such as `outline: none`. Keyboard users then can’t see where they are, and an automatic tool may not notice. She should keep a visible outline."},
      {t:"Her images have no alt text", why:"Alt text is about images for screen readers. Seeing where the keyboard is depends on the focus outline."},
      {t:"WAVE would have found any keyboard problem", why:"Tools find only some problems. This is one a person finds with the keyboard test."},
      {t:"Her keyboard is broken", why:"Tab moves the focus, so the keyboard works. What’s missing is the visible mark."}
    ]},
    {id:"t2u5-q67", lesson:"t2u5-l5", level:2, q:"Priya wants the exact text her `events.html` had last month. Where does she find it on GitHub?", options:[
      {t:"In the file’s History, on the row for last month’s commit", ok:true, why:"Each row is one saved version. From there she can view the file as it was and copy it back."},
      {t:"In the Actions tab", why:"Actions shows deploys and their logs, not the content of files."},
      {t:"In Settings → Pages", why:"Pages settings say what is published and from where. Old versions of files are in History."},
      {t:"Nowhere: GitHub keeps only the newest version", why:"GitHub keeps every committed version of every file."}
    ]},
    {id:"t2u5-q68", lesson:"t2u5-l11", level:2, q:"Which of these belongs in a short privacy notice for a club’s static site with a contact form?", options:[
      {t:"Which form service receives visitors’ messages, and how long they are kept", ok:true, why:"Visitors’ names, emails and messages are personal data, so they should know where they go and for how long."},
      {t:"The club’s GitHub password, in case members forget it", why:"Passwords never go on a website or in a repository."},
      {t:"The home addresses of the committee members", why:"A privacy notice says how visitors’ data is handled. It shouldn’t publish other people’s personal details."},
      {t:"Nothing, because static sites collect no data", why:"The host logs IP addresses, and the form service stores messages. Both are worth saying."}
    ]},
    {id:"t2u5-q69", lesson:"t2u5-l11", level:2, q:"Hana’s page loads its fonts from another company’s server. What does each visit send to that company?", options:[
      {t:"At least the visitor’s IP address, because the browser asks that server for the font files", ok:true, why:"Every file the browser downloads from another server tells that server the visitor’s IP address. Fonts can be uploaded next to the site’s own files instead."},
      {t:"Nothing: fonts are only pictures of letters", why:"To get the font files, the visitor’s browser contacts that server, which sees its IP address."},
      {t:"The visitor’s password", why:"A font request doesn’t carry passwords. But it does tell the server who is asking."},
      {t:"Only the font’s name, and only once per day", why:"The browser asks the server for the files, which shows the server the visitor’s IP address."}
    ]}
  ]
});

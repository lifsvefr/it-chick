/* Track 1 · Unit 4 · Networks and the internet */
ICA.addUnit({
  id:"t1u4", track:"t1", n:4, title:"Networks and the internet", icon:"🌐",
  blurb:"What happens between your device and the rest of the world, in ten lessons. You follow packets through routers and undersea cables, find your own IP addresses, watch DNS work and fail, look after your home Wi-Fi and router, see how a web page loads, and measure what “fast internet” means. On the way you use the Python Lab as a calculator and write your first lines of HTML in the Web Lab, all on a phone.",
  goals:[
    "Explain how data crosses the internet in packets, through routers, ISPs, cables and data centers",
    "Find your own public and private IP addresses, and explain what DNS does and how it fails",
    "Understand your modem, router and Wi-Fi, work through five checks when nothing loads, and secure a home router using current official advice",
    "Describe what happens when a web page loads, write a few lines of HTML, and use cookies, the cache and extensions sensibly",
    "Read a speed test, tell bandwidth from latency, work out download times, save mobile data and prepare to work offline"
  ],
  read:[
    {book:"wss", where:"Chapter 1, “Technology in Everyday Life and Business”, Section 1.2 “Computer Hardware and Networks” (subsection “Networks”) and Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”", note:"Short and readable. Section 1.3 also covers the history of the internet and the web."},
    {book:"ics", where:"Chapter 11, “Web Applications Development”, Section 11.1 “Modern Web Applications Architectures”", note:"Written for computer science students. Read the opening and “Server-Side Rendering and MVC Patterns” for requests and responses; skip the framework details."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Networks and packets ===================== */
  {id:"t1u4-l1", title:"Networks, the internet and packets", minutes:75,
   hook:{q:"You send a photo to a friend on another continent. How does it travel?", options:["As one complete file along a single wire","Split into many small pieces that can take different routes and are put back together at the end","Beamed straight from your phone to a satellite and down to your friend","Through “the cloud”, which isn’t a physical place"], answer:1, reveal:"**In many small pieces**, called [[packet|packets]]. Each one carries part of the photo plus addresses, and your friend’s device puts them back in order. This lesson explains what a network is, why the internet is a “network of networks”, and how packets work. You also use the Python Lab as a calculator to count packets."},
   goals:[
     "Explain what a network is and why the internet is called a network of networks",
     "Tell the internet (the delivery system) from the web and other services that use it",
     "Describe a packet: its header, its payload and why data is split up",
     "Work out how many packets a file needs, using the Python Lab as a calculator"
   ],
   learn:[
    {h:"A network of networks", body:[
      {lead:"When you send a message, it doesn’t fly through the air to the other person. It passes through dozens of machines, most of them joined by cables."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. Typing numbers and symbols on a phone takes longer than you expect, so the times allow for that.",
      "A [[network]] is two or more devices connected so they can exchange data. Your phone, laptop and printer, all joined to your home Wi-Fi, form a small network. A school or an office has a bigger one. A network in one place is called a [[lan|local area network (LAN)]].",
      "The [[internet]] is what you get when millions of these networks agree to connect and pass data along. That’s why it’s called a **network of networks**. No single company or government owns it. Thousands of organizations each run a piece. They all follow shared rules called [[protocol|protocols]]. A protocol is an agreed set of rules for how devices talk, like the rules of a card game. Because everyone follows the same rules, a phone made by one company can talk to a computer run by another company on the far side of the world.",
      "Your way in is an [[isp|internet service provider (ISP)]]: the company you pay for home internet or a mobile plan. Your ISP connects your home or your phone to its own network. That network connects to other networks, and so on, around the world. A network that spans cities or countries is called a [[wan|wide area network (WAN)]].",
      "Many of the computers you reach are [[server|servers]]: computers whose job is to answer other computers. When you open a website or a chat app, a server somewhere sends back what you asked for. Lesson 2 shows where servers are kept.",
      {table:[
        ["Word","Plain meaning","Example"],
        ["Network","Devices connected to share data","Everything on your home Wi-Fi"],
        ["LAN","A network in one place","A café’s Wi-Fi, an office"],
        ["ISP","The company that connects you to the internet","Your home internet or mobile provider"],
        ["WAN","A network over long distances","Your ISP’s national network"],
        ["Internet","All these networks joined together","The whole system"]
      ]},
      {key:"The internet isn’t one thing in one place. It is a huge number of separately owned networks that agree to carry each other’s data."}
    ]},
    {h:"The internet and the web are different things", body:[
      "People often use “the internet” and “the web” as if they meant the same. They don’t. The internet is the **delivery system**: the cables, radio links, machines and rules that move data. Examples are the undersea cables between continents, the cell towers that link phones to a mobile network, and **routers**, the machines that pass data from one network to the next. Lesson 2 shows them all. The World Wide Web is one **service** that uses it: the pages you open in a [[web-browser|web browser]] such as Chrome or Safari. Lesson 7 looks at the web in detail.",
      "Many other services use the same internet: email, video calls, messaging apps, online games, music streaming and app updates. If the internet is the road network, the web is one kind of traffic on it.",
      {tip:"So “the internet is down” and “a website is down” are different problems. If one site won’t load but your messaging app still works, your internet is fine. The problem is probably that site."},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "See the delivery system disappear. On your phone, turn on **airplane mode** (iPhone: swipe down from the top-right corner, or up from the bottom on iPhones with a Home button, and tap the airplane; Android: swipe down from the top and tap **Airplane mode**). Check that Wi-Fi is off too. Then try three things:",
      {ol:[
        "Open a photo that you took with your camera.",
        "Open any website in your browser.",
        "Send a message in a messaging app."
      ]},
      "Write down which ones worked. Then turn airplane mode off again.",
      {ex:"1. The photo opens. It is stored on your phone, so it needs no network.\n2. The website fails. The web needs the internet.\n3. The message waits or fails. Messaging needs the internet too.\nThe web and messaging are two different services, but both stopped, because they share one delivery system.", label:"Check your answer"}
    ]},
    {h:"Packets: the envelope picture", body:[
      "Imagine you must mail a 600-page book, but the post office only accepts small envelopes. You split the pages into numbered bundles. On each envelope you write the address and your return address. The envelopes may travel in different vans and arrive out of order. The receiver uses the numbers to put the book back together, and asks you to resend any that went missing.",
      "The internet works in a similar way. Data is split into small chunks called [[packet|packets]]. Each packet has two parts:",
      {list:[
        "A **header**, like the writing on the envelope. It holds the sender’s and the receiver’s [[ip-address|IP addresses]] (internet addresses; Lesson 3 explains them) and a number that says where this piece fits.",
        "A **payload**: the actual piece of your photo, message or video."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">One photo becomes many packets</text><rect class="d-lup" x="100" y="34" width="140" height="50" rx="8" stroke-width="2"/><text x="170" y="56" text-anchor="middle">Photo</text><text class="s" x="170" y="74" text-anchor="middle">6,000,000 bytes</text><path class="d-ink" d="M170 84 L170 104" stroke-width="2"/><path class="d-ink" d="M60 104 L280 104" stroke-width="2"/><path class="d-ink" d="M60 104 L60 120 M170 104 L170 120 M280 104 L280 120" stroke-width="2"/><rect class="d-gold" x="12" y="122" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="60" y="142" text-anchor="middle">header 1</text><rect class="d-panel" x="12" y="152" width="96" height="40" rx="6" stroke-width="2"/><text class="s" x="60" y="176" text-anchor="middle">payload</text><rect class="d-gold" x="122" y="122" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="170" y="142" text-anchor="middle">header 2</text><rect class="d-panel" x="122" y="152" width="96" height="40" rx="6" stroke-width="2"/><text class="s" x="170" y="176" text-anchor="middle">payload</text><rect class="d-gold" x="232" y="122" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="280" y="142" text-anchor="middle">header 3</text><rect class="d-panel" x="232" y="152" width="96" height="40" rx="6" stroke-width="2"/><text class="s" x="280" y="176" text-anchor="middle">payload</text><text class="s" x="170" y="216" text-anchor="middle">header: from, to, piece number</text><text class="s" x="170" y="236" text-anchor="middle">payload: one small piece of the photo</text><text class="s" x="170" y="266" text-anchor="middle">… and thousands more packets.</text><text class="s" x="170" y="286" text-anchor="middle">The receiver rebuilds the photo by number.</text></svg>', alt:"A photo of 6,000,000 bytes splits into packets. Each packet has a header on top, with the sender, the receiver and a piece number, and a payload below, with one small piece of the photo. Three packets are shown, followed by the words: and thousands more packets. The receiver rebuilds the photo by number.", cap:"Every packet carries a header (the envelope) and a payload (a piece of the data)."},
      {ex:"Amara sends a 3 MB photo. Suppose each packet carries 1,500 bytes of the photo.\n3 MB = 3,000,000 bytes (1 MB = 1,000,000 bytes).\n3,000,000 ÷ 1,500 = 2,000 packets.\nEach packet is addressed and numbered. The receiver collects all 2,000, puts them in order and rebuilds the photo.", label:"Worked example: how many packets?"},
      "The method is always the same: turn the file size into **bytes**, then divide by the bytes in one packet."
    ]},
    {h:"Use the Python Lab as a calculator", body:[
      "You can do this sum on any calculator. But this academy has a better tool: the **Python Lab**, which runs real Python code inside this app, even on a phone. Python is a programming language. One line of it can work as a calculator.",
      {code:"print(3000000 / 1500)", lang:"py", label:"Amara’s photo in Python", pylab:"pl-hello"},
      {ex:"2000.0", label:"What it shows", mono:true},
      {list:[
        "`print( )` tells Python to show the result of what is inside the parentheses.",
        "`/` means divide. In Python, `*` means multiply.",
        "Write big numbers **without commas**: `3000000`, not `3,000,000`. Python reads a comma as a separator between two values.",
        "Division always gives a number with a decimal point, so you see `2000.0`. It means 2,000."
      ]},
      {h:"How to use the Lab as a scratch page"},
      {ol:[
        "Tap **Try in Python Lab** above the code. The Lab opens its first challenge, **Say hello**. Here you use it as a **scratch page**, a place to try any code.",
        "Delete what is in the editor. Type the line. The parentheses `( )` are on the Lab’s key row above your keyboard. The `/` and `*` signs are on your phone keyboard’s symbol page (tap **123** or **?123**).",
        "Press **▶ Run** (not Check). The result appears under **Output**. On a phone, scroll down to see it.",
        "To come back to this card, use your browser’s **Back** button (or swipe back)."
      ]},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Kenji sends a **6 MB** video clip. Each packet carries **1,200 bytes** of it. How many packets are needed?",
      {list:[
        "Write 6 MB in bytes first (no commas).",
        "Type one `print( )` line in the Python Lab that divides the bytes by 1,200, and press **▶ Run**.",
        "Write down the result before you go on. The answer is on the next card."
      ]}
    ]},
    {h:"Where the envelope picture misleads", body:[
      {ex:"6 MB = 6,000,000 bytes.\nprint(6000000 / 1200)\nOutput: 5000.0\nSo 5,000 packets.", label:"Check your answer: Your turn 2", mono:true},
      "If you saw `5.0`, you typed `6000` instead of `6000000`. If you saw an error, check that the parentheses are closed and that there are no commas in the number.",
      "Now let’s make the envelope picture accurate, because some parts of it mislead:",
      {table:[
        ["The post office picture","What really happens"],
        ["You give away the envelope","The sender keeps the original. Packets are copies, sent as electrical, radio or light signals."],
        ["Delivery takes days","A packet can cross the world in well under a second."],
        ["You notice a lost envelope and complain","Software notices by itself. For a file or a web page, a missing packet is sent again automatically. A protocol called **TCP** does this job: it numbers the data, checks what arrived and asks again for gaps."],
        ["Every envelope matters","In live video calls, a late packet is useless, so the app often skips it. That causes the short glitch or frozen picture you sometimes see."]
      ]},
      "Why split data at all? Small packets let many people share the same cables fairly. Your call’s packets go between someone else’s download packets, instead of waiting for the whole download to finish. And when something goes wrong, only one small piece needs to be sent again, not the whole file.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Priya uploads a **45 MB** video. Each packet carries **1,500 bytes**. On her busy network, about **1 packet in every 1,000** is lost and must be sent again. Use two `print( )` lines in the Python Lab:",
      {ol:[
        "How many packets does the video need?",
        "About how many of them will be sent again? (Divide your first answer by 1,000.)"
      ]},
      "Write both results down. The answers are on the next card."
    ]},
    {h:"Common misconceptions", body:[
      {ex:"print(45000000 / 1500)\nprint(30000 / 1000)\nOutput:\n30000.0\n30.0\nSo 30,000 packets, and about 30 of them are sent again. Only 30 small pieces are repeated, not the whole 45 MB.", label:"Check your answer: Your turn 3", mono:true},
      "You can also put both lines in the editor at once. Python runs them from top to bottom and prints two results.",
      {list:[
        "**“The web and the internet are the same.”** The web is one service on the internet. Email, calls and apps are others.",
        "**“My message travels as one piece.”** It is split into packets, which are put back together at the end.",
        "**“A lost packet ruins the file.”** For files and web pages, TCP sends missing packets again. Only live calls and live video skip them.",
        "**“Someone owns and controls the whole internet.”** Thousands of organizations run parts of it and work together through shared protocols."
      ]},
      {key:"Everything you send online, from a text to a film, travels as many small, addressed, numbered packets. They are put back together at the other end."}
    ]}
   ],
   try:[
    {id:"t1u4-l1-x1", after:1, type:"sort", q:"Sort each item: is it part of the internet itself (the delivery system), or a service that runs over it?", buckets:["The internet itself","A service that uses the internet"], items:[
      {t:"An undersea fiber-optic cable", b:0, why:"Cables are the physical links that carry packets. They’re part of the delivery system."},
      {t:"The routers in an ISP’s network", b:0, why:"Routers pass packets between networks. They’re the internet’s junctions."},
      {t:"A cell tower", b:0, why:"A cell tower is the first link for mobile data, connecting your phone to the provider’s network."},
      {t:"The World Wide Web", b:1, why:"The web is one service (pages in a browser) that travels over the internet."},
      {t:"Email", b:1, why:"Email is a separate service using its own protocols over the same internet."},
      {t:"A video-call app", b:1, why:"Video calls are a service; their packets travel on the internet like everything else."}
    ]},
    {id:"t1u4-l1-x9", after:2, type:"sort", q:"A packet has a header and a payload. Where is each thing kept?", buckets:["Header (the envelope)","Payload (the contents)"], items:[
      {t:"The receiver’s IP address", b:0, why:"Addresses are written in the header, like the address on an envelope."},
      {t:"The sender’s IP address", b:0, why:"The header also holds the return address, so replies can come back."},
      {t:"A number that says where this piece fits", b:0, why:"The piece number in the header lets the receiver put the packets back in order."},
      {t:"A small piece of a photo", b:1, why:"The payload is the actual data being sent."},
      {t:"A few words of a chat message", b:1, why:"The words you send are data, so they travel in the payload."}
    ]},
    {id:"t1u4-l1-x4", after:5, type:"number", q:"Lucía sends a **4.5 MB** photo. Each packet carries **1,500 bytes** of it. How many packets are needed? (1 MB = 1,000,000 bytes.)", answer:3000, tol:0, unit:"packets", why:"4.5 MB = 4,500,000 bytes. 4,500,000 ÷ 1,500 = 3,000 packets. In the Python Lab: `print(4500000 / 1500)` shows `3000.0`.", wrongs:[
      {v:0.003, tol:0.0005, why:"That divides 4.5 by 1,500 without turning megabytes into bytes first. Change to bytes, then divide."},
      {v:24000, tol:0, why:"That turns bytes into bits (× 8). The packet size is in bytes, so keep everything in bytes."},
      {v:3, tol:0, why:"That uses 4,500 bytes instead of 4,500,000. 1 MB is one million bytes: count the zeros."},
      {v:6750000000, tol:1000, why:"That multiplies instead of dividing. You want how many 1,500-byte pieces fit into 4,500,000 bytes."}
    ], hint2:"Write 4.5 MB as 4500000 bytes, then divide by 1500."},
    {id:"t1u4-l1-x6", after:5, type:"sort", q:"How good is the envelope picture? Sort each statement.", buckets:["Accurate about packets","Misleading about packets"], items:[
      {t:"Each piece carries a destination address and a return address.", b:0, why:"Every packet header holds the sender’s and receiver’s IP addresses."},
      {t:"Pieces can travel by different routes and arrive out of order.", b:0, why:"Packets can take different paths. The receiver puts them back in order by number."},
      {t:"A lost piece can be requested again from the sender.", b:0, why:"For files and web pages, missing packets are sent again automatically."},
      {t:"Your message travels as one complete item from start to finish.", b:1, why:"Data is split into many packets; it never travels as one whole item."},
      {t:"Once sent, the sender no longer has the original.", b:1, why:"Packets are copies. The sender keeps the original file."},
      {t:"Delivery across the world takes days.", b:1, why:"A packet usually crosses the world in well under a second."}
    ]},
    {id:"t1u4-l1-x3", after:5, type:"mcq", q:"Priya is downloading a 200 MB file. One packet is damaged on the way. What happens?", options:[
      {t:"Only that packet is sent again, and the download carries on.", ok:true, why:"Right. Each packet is numbered, so the receiving device can spot the gap and ask for just that piece. This is what TCP does for files and web pages."},
      {t:"The whole 200 MB download starts again from the beginning.", why:"That would be very wasteful. Splitting data into packets means only the missing piece needs to be sent again."},
      {t:"The file arrives with a hole in it, and she has to fix it herself.", why:"For files and web pages, TCP checks for gaps and fills them automatically. (Live video may skip late packets, but a download doesn’t.)"},
      {t:"Her router repairs the packet using a backup copy it keeps.", why:"Routers don’t keep copies to repair packets. The sender sends it again when asked."}
    ]}
   ],
   apply:{intro:"Look at the internet from your own phone. Nothing here changes any settings.", tasks:[
     {t:"Which services did you use today? (works on a phone, about 5 minutes)", how:["Think back over today, or open your phone’s list of recent apps.","Write down five things you did that needed the internet, for example a web page, a message, a video, a map, a payment.","Next to each one, write **web** if you did it in a browser, or **other service** if you did it in an app such as a messaging or video app."], write:"Five things you did online, each marked web or other service"},
     {t:"Count the packets in your own photo (works on a phone, about 8 minutes)", how:["Open a photo you took. Find its size: iPhone **Photos**, swipe up on the photo (or tap ⓘ); Android **Google Photos**, swipe up on the photo, or **Gallery → ⋮ → Details**. Sizes look like **2.4 MB**.","Change the size to bytes: multiply MB by 1,000,000. In the Python Lab: `print(2.4 * 1000000)` shows `2400000.0`.","Divide by 1,500 bytes per packet: `print(2400000 / 1500)`. Use your own numbers."], write:"Your photo’s size and how many packets it needs"}
   ], proof:"You can say which of your daily activities are the web and which are other services. You have worked out how many packets one of your own photos needs."},
   read:[
     {book:"wss", where:"Section 1.2 “Computer Hardware and Networks”, subsection “Networks”"},
     {book:"wss", where:"Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”, subsection “The Internet: From Inception to Today” (packet switching)"}
   ]
  },
  /* ===================== LESSON 2 · Routers, cables and the cloud (new id l6) ===================== */
  {id:"t1u4-l6", title:"Routers, cables and the cloud", minutes:75,
   hook:{q:"Your photo is backed up “to the cloud”. Where is it physically?", options:["In the sky, carried by radio waves","On drives inside computers in large buildings, reached through cables","Only on your phone, with a cloud label","On satellites in orbit"], answer:1, reveal:"**On drives in large buildings called data centers.** To get there, your packets pass through many routers and travel mostly through cables, some of them on the sea floor. This lesson follows that journey. You read a real-style route trace and work out how long light takes to cross an ocean."},
   goals:[
     "Explain how routers pass packets one step at a time",
     "Read a route trace: count the hops and find the slow step",
     "Name the physical links: fiber, cable, phone line, mobile, satellite and undersea cables",
     "Explain what “the cloud” physically is"
   ],
   learn:[
    {h:"Routers: passing packets along", body:[
      {lead:"Between your phone and a server far away, packets pass through a chain of machines called routers."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. Your turn 1, 2 and 3 **work on a phone**. One Apply task **needs a computer**, and it has a phone route.",
      "A [[router]] is a device that passes packets between networks. When a packet arrives, the router reads the destination address in the header. It checks its **routing table**, a list of which direction leads where, and sends the packet one step closer. The next router does the same. Each of these steps is called a **hop**. Passing packets on, hop by hop, is called **routing**.",
      "No single router knows the whole route. Each one only knows the best **next step**, like a road sign at each junction. That makes the internet hard to break. If a cable is cut or a router fails, the routers learn about it and send traffic another way. Packets from the same photo can even take different paths and still arrive.",
      {fig:'<svg viewBox="0 0 340 470"><defs><marker id="u4a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="70" y="10" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="33" text-anchor="middle">Your phone</text><text class="s" x="170" y="52" text-anchor="middle">photo → packets 1, 2, 3</text><path class="d-ink" d="M170 64 L170 86" stroke-width="2" marker-end="url(#u4a1)"/><rect class="d-panel" x="70" y="90" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="113" text-anchor="middle">Home router</text><text class="s" x="170" y="132" text-anchor="middle">first hop: Wi-Fi to the line</text><path class="d-ink" d="M170 144 L170 166" stroke-width="2" marker-end="url(#u4a1)"/><rect class="d-gold" x="70" y="170" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="193" text-anchor="middle">Your ISP</text><text class="s" x="170" y="212" text-anchor="middle">your provider’s routers</text><path class="d-ink" d="M130 224 L92 256" stroke-width="2" marker-end="url(#u4a1)"/><path class="d-ink" d="M210 224 L248 256" stroke-width="2" marker-end="url(#u4a1)"/><rect class="d-panel" x="10" y="260" width="150" height="66" rx="10" stroke-width="2"/><text x="85" y="283" text-anchor="middle">Other networks</text><text class="s" x="85" y="301" text-anchor="middle">more routers</text><text class="s" x="85" y="317" text-anchor="middle">carry packets 1, 3</text><rect class="d-panel" x="180" y="260" width="150" height="66" rx="10" stroke-width="2"/><text x="255" y="283" text-anchor="middle">Undersea cable</text><text class="s" x="255" y="301" text-anchor="middle">light in glass fiber</text><text class="s" x="255" y="317" text-anchor="middle">carries packet 2</text><path class="d-ink" d="M85 326 L132 358" stroke-width="2" marker-end="url(#u4a1)"/><path class="d-ink" d="M255 326 L208 358" stroke-width="2" marker-end="url(#u4a1)"/><rect class="d-sage" x="70" y="362" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="385" text-anchor="middle">Server in a data center</text><text class="s" x="170" y="404" text-anchor="middle">puts 1, 2, 3 back in order</text><text class="s" x="170" y="442" text-anchor="middle">Each packet may take its own route.</text><text class="s" x="170" y="460" text-anchor="middle">Missing ones are sent again.</text></svg>', alt:"A phone splits a photo into packets 1, 2 and 3. They go to the home router, then to the ISP. Packets 1 and 3 travel through other networks’ routers; packet 2 travels through an undersea cable. All arrive at a server in a data center, which puts them back in order.", cap:"A photo’s journey. Routers pass each packet one step closer; the server puts them back together."},
      "Your home router is the first hop. It joins your home network to your ISP’s network. From there, your packets may pass through ten, twenty or more routers that belong to different organizations.",
      {tip:"Routers read the **header**, the envelope, to decide where a packet goes. With [[https|HTTPS]] (the padlock in your browser; see {{public-wifi-https}}), the payload is encrypted, which means scrambled so only the two ends can read it. So the routers on the way can’t read your messages or passwords."}
    ]},
    {h:"See a route: a trace", body:[
      "A computer can list the routers on the way to a website. The tool is called a **trace**. On Windows, you type `tracert example.org` in **Command Prompt**; on a Mac, `traceroute example.org` in **Terminal**. Each line of the result is one hop. The numbers in **ms** (milliseconds, thousandths of a second) show how long that router took to answer, measured three times.",
      "Phones don’t include a trace tool, so here is a sample to read. It uses example addresses, and yours would differ. On a phone, a line may wrap onto two lines: the number at the start of each line is the hop.",
      {ex:"Tracing route to example.org [192.0.2.10]\nover a maximum of 30 hops:\n\n  1     2 ms     1 ms     2 ms  192.168.1.1\n  2    11 ms    10 ms    12 ms  203.0.113.1\n  3    13 ms    12 ms    14 ms  203.0.113.45\n  4     *        *        *     Request timed out.\n  5    15 ms    14 ms    15 ms  198.51.100.9\n  6    88 ms    87 ms    89 ms  198.51.100.77\n  7    90 ms    89 ms    91 ms  192.0.2.10\n\nTrace complete.", label:"A sample trace on Windows", mono:true},
      {list:[
        "Line 1 is almost always your home router. It answers in 1 or 2 ms because it is in the same room.",
        "A line of `*` means that router chose not to answer. That is normal. The packets still passed through it.",
        "The last line is the server itself."
      ]},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Read the sample trace and write down three answers:",
      {ol:[
        "How many hops does the trace show, from your router to the server?",
        "Between which two hops does the time jump the most?",
        "Why might it jump there? (Think about what could lie between those two routers.)"
      ]},
      "The answers are on the next card."
    ]},
    {h:"The physical internet: wires, light and radio", body:[
      {ex:"1. 7 hops (lines 1 to 7). The line of * still counts: a router is there.\n2. Between hop 5 (about 15 ms) and hop 6 (about 88 ms).\n3. A long distance. The jump of about 70 ms suggests the packets crossed an ocean, probably through an undersea cable.", label:"Check your answer: Your turn 1"},
      "The internet is very physical. Your data usually reaches your ISP in one of these ways:",
      {table:[
        ["Connection","How it reaches you"],
        ["Fiber","Pulses of light in thin glass threads (fibers), often all the way to the home"],
        ["Cable","Signals on the same kind of cable used for cable TV"],
        ["DSL (phone line)","Signals on a copper telephone line"],
        ["Mobile data (4G, 5G)","Radio to a nearby cell tower, then by cable from the tower"],
        ["Satellite","Radio to a satellite and down to a ground station; useful where cables don’t reach"]
      ]},
      "Even wireless connections are usually wireless only for the first short stretch. After the cell tower, the satellite ground station or your router, the data is almost always back on cables.",
      "Between countries and continents, data travels through [[undersea-cable|undersea cables]] on the sea floor. Inside, glass fibers as thin as a hair carry data as light. TeleGeography, a research company that maps these cables, counts more than 600 cables in service or planned. The ones in service add up to over 1.5 million kilometers. For most of their length, they are about as thick as a garden hose. Satellites carry only a small share of traffic between countries, because cables carry far more data at lower cost.",
      "Cables are damaged about 200 times a year worldwide, mostly by fishing gear and ships’ anchors. Routers send traffic around the break, so most people never notice. But places with only one or two cables can see serious slowdowns until a repair ship fixes the cable.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Open TeleGeography’s free map at **submarinecablemap.com**. Move to the coast nearest you and tap one cable. Write down its name and the places it connects. Then zoom in on the coastal city nearest you and count the cables that land there.",
      "**What you should see:** colored lines across the seas. Tapping one shows its name, its length and its landing points (where it comes ashore). Big coastal countries have dozens of cables; small islands may have only one or two.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Light in glass fiber travels at about **200,000 km per second**. An undersea cable is **6,000 km** long. How many **milliseconds** does light take to go one way? Type this in the Python Lab, then predict the round trip (there and back).",
      {code:"print(6000 * 1000 / 200000)", lang:"py", label:"Time in milliseconds", pylab:"pl-hello"},
      "The `* 1000` turns seconds into milliseconds. Python does the multiplying and dividing from left to right. Write your two answers down; they are on the next card."
    ]},
    {h:"What “the cloud” physically is", body:[
      {ex:"Output: 30.0\nOne way: 30 ms. There and back: about 60 ms.\nThat is close to the jump of about 70 ms in the sample trace. Distance alone adds delay, even at the speed of light.", label:"Check your answer: Your turn 3", mono:true},
      "When your photos are “in the cloud” (see {{cloud-storage}}), they aren’t floating anywhere. [[cloud|The cloud]] means computers owned by a company, which you use over the internet instead of your own device. Those computers are in [[data-center|data centers]]: large, secure buildings full of racks of servers and storage drives.",
      {list:[
        "**Power and cooling.** Thousands of computers make a lot of heat, so data centers have strong cooling and backup power, such as batteries and generators.",
        "**Copies in more than one place.** Big providers keep data on several drives, often in more than one building. So one broken drive or one power cut doesn’t lose your files.",
        "**Fast links.** Data centers have very fast connections, often near places where many networks meet."
      ]},
      {ex:"Mei opens a shared document on her phone in Lisbon. Her request travels over mobile data to her ISP, through several networks and perhaps an undersea cable, to a data center in another country. A server there reads the file from its drives, splits it into packets and sends them back. The round trip usually takes a fraction of a second.", label:"Worked example: opening a cloud document"},
      "This explains some everyday things. Cloud files need a connection unless you’ve made them available offline (Lesson 10). A problem at one provider’s data center can stop a service for millions of people at once. And because the computers are in real places, laws about data can depend on which country they are in. Unit 12 looks inside these buildings."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The internet is mostly wireless.”** Usually only the short stretch to your device is wireless. The rest is cables, many of them under the sea.",
        "**“Each router knows the whole route.”** Each one only knows the next step.",
        "**“A line of * in a trace means the connection is broken.”** That router chose not to answer. If later lines appear, packets got through.",
        "**“The cloud is somewhere in the sky.”** It is servers in data centers: buildings you could drive to."
      ]},
      {key:"Routers pass packets one hop at a time, mostly over cables, to servers in data centers. “The cloud” is those buildings."}
    ]}
   ],
   try:[
    {id:"t1u4-l1-x8", after:0, type:"explain", q:"Explain to a friend how a photo she sends gets across the internet. Use the words “packet” and “router”.", hint:"Think of the book split into numbered envelopes, then add the routers.", model:"The photo isn’t sent as one piece. It is split into many small packets. Each has a header, like the writing on an envelope, with the sender’s and receiver’s IP addresses and a number saying where that piece fits. Each packet also has a payload: the piece of the photo itself. Routers pass each packet along. A router reads the destination address and sends the packet one step closer, without knowing the whole route. Packets may take different routes and arrive out of order. So the receiver puts them back together by number, and any missing ones are sent again.", points:["Says the photo is split into many small packets", "Says each packet carries addresses and a number in its header", "Says routers pass packets on step by step toward the destination", "Says the packets are put back in order at the other end (missing ones sent again)"]},
    {id:"t1u4-l6-x1", after:3, type:"spot", q:"Here is another trace, to a server in a city nearby. Tap the hop where the delay grows the most.", ask:"is where the delay grows the most", mono:true, parts:[
      "1  ", {t:"1 ms  192.168.0.1", flag:false, why:"Hop 1 is the home router. 1 ms is normal for a device in the same room."},
      "\n2  ", {t:"9 ms  203.0.113.1", flag:false, why:"From 1 to 9 ms: a jump of 8 ms. This is the line from the home to the ISP. It is a clear step up, but a bigger one comes later."},
      "\n3  ", {t:"*  Request timed out.", flag:false, why:"This router chose not to answer. That is normal, and packets still passed through it."},
      "\n4  ", {t:"10 ms  198.51.100.20", flag:false, why:"About the same as hop 2. A short step inside the ISP’s network."},
      "\n5  ", {t:"24 ms  198.51.100.66", flag:true, why:"From 10 to 24 ms: a jump of 14 ms, the biggest in this trace. Something between hop 4 and hop 5 is slow or far away."},
      "\n6  ", {t:"25 ms  192.0.2.80", flag:false, why:"Only 1 ms more than hop 5. This is the server."}
    ], why:"Compare each hop with the one before it. The biggest increase shows where the delay is added."},
    {id:"t1u4-l1-x2", after:3, type:"order", q:"Kenji’s phone uploads a photo to his cloud storage. Put the steps in order.", items:[
      {t:"The phone splits the photo into numbered packets, each addressed to the cloud server.", why:"Data is always split into packets first; each packet gets a header with addresses and a piece number."},
      {t:"The packets go over Wi-Fi to his home router.", why:"The home router is the first hop out of his home network."},
      {t:"The router passes them to his ISP’s network.", why:"The ISP connects his home network to the rest of the internet."},
      {t:"Routers in other networks forward each packet one step closer, possibly by different routes.", why:"Each router only decides the next hop; packets can take different paths."},
      {t:"The server in the data center collects the packets, asks again for any missing ones and rebuilds the photo.", why:"Putting the photo back together happens at the destination, using the piece numbers. Missing pieces are sent again."}
    ]},
    {id:"t1u4-l1-x5", after:4, type:"match", q:"Match each part of the internet to its job.", pairs:[
      ["ISP","Connects your home or phone to the rest of the internet","Your internet service provider is your way in: the home internet or mobile company you pay."],
      ["Router","Reads each packet’s destination and sends it one step closer","Routers make the forwarding decisions, one hop at a time."],
      ["Undersea cable","Carries data between continents as light in glass fibers","Most traffic between continents crosses the sea floor in fiber-optic cables."],
      ["Data center","A building full of servers where websites and cloud services run","The cloud is physically made of these buildings."],
      ["Packet","A small, addressed and numbered chunk of data","Everything you send is split into packets and put back together at the destination."]
    ]},
    {id:"t1u4-l1-x7", after:4, type:"mcq", q:"Mei’s photos are “stored in the cloud”. Where are they physically?", options:[
      {t:"On drives in servers in her provider’s data centers", ok:true, why:"The cloud is other people’s computers. Her photos are on drives in data-center buildings, often copied to more than one place."},
      {t:"In satellites orbiting the Earth", why:"Satellites can carry some internet traffic, but cloud data is stored in data centers on the ground."},
      {t:"Spread in small pieces across other users’ phones", why:"Mainstream cloud storage doesn’t use other people’s devices. It uses the provider’s own servers."},
      {t:"Only on her own phone, with the word “cloud” as a label", why:"If they were only on her phone, she couldn’t open them from another device. Cloud copies are stored on the provider’s servers (her phone may also keep copies)."}
    ]}
   ],
   apply:{intro:"See the physical internet for yourself. None of this changes any settings.", tasks:[
     {t:"Trace the route to a website (needs a computer; phone route included, about 10 minutes)", how:{
       win:["These steps are for Windows 10 and 11. Select **Start**, type **cmd** and open **Command Prompt**.","Type `tracert example.org` and press [[kbd:Enter]]. It can take one or two minutes to finish. Wait for **Trace complete**.","Count the hops. Find the biggest jump in ms between one line and the next. Lines of `*` are normal."],
       mac:["Open **Terminal** (press [[kbd:Cmd]] + [[kbd:Space]] and type **Terminal**).","Type `traceroute example.org` and press [[kbd:Return]]. It can take a minute or two.","Count the hops and find the biggest jump in ms. Lines of `*` are normal."],
       chromeos:["ChromeOS has no simple trace tool. Use the sample trace in the lesson: count its hops and find the biggest jump, or do this on another computer."],
       phone:["Phones don’t include a trace tool, and you don’t need to install one. Use the sample trace in Learn: write down its number of hops and the hops where the biggest jump happens. If you have a Windows computer, do the Windows steps later."]
     }, write:"Number of hops, and where the biggest jump in time happens"},
     {t:"Work out how your home or phone connects (works on a phone, about 5 minutes)", how:["Look at where your internet line enters your home, if you have one: is it fiber, a cable-TV style cable, a phone line, or a 4G/5G box?","Check your ISP’s app or account page, or the label on the box, for the connection type.","On your phone, turn Wi-Fi off for a moment and note the symbol at the top of the screen (for example **4G**, **LTE** or **5G**). Lesson 10 explains these symbols. Turn Wi-Fi back on."], write:"Your home connection type and your phone’s mobile symbol"}
   ], proof:"You can read a route trace: count its hops and find the slow step. You also know what kind of connection carries your data out of your home or phone."},
   read:[
     {book:"wss", where:"Section 1.2 “Computer Hardware and Networks”, subsection “Network Hardware”"},
     {book:"wss", where:"Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”, subsection “The Cloud and Cloud Computing”"}
   ]
  },
  /* ===================== LESSON 3 · IP addresses (id l2) ===================== */
  {id:"t1u4-l2", title:"IP addresses: public and private", minutes:75,
   hook:{q:"Someone has your IP address, the number websites see when you visit. What can it usually tell them?", options:["Your exact street address","Your internet provider and a rough area, such as your town","Your name and phone number","Nothing at all"], answer:1, reveal:"Usually just **your internet provider and a rough area**. Your provider does know which customer had which address at which time, so it is less private than many people think, but far less exact than films suggest. This lesson explains what IP addresses are, and why you usually have more than one. You find your own addresses on your phone."},
   goals:[
     "Read an IPv4 address and explain why each number goes from 0 to 255",
     "Recognize an IPv6 address and explain why IPv6 exists",
     "Tell public from private addresses, and find both of yours",
     "Explain why your address changes"
   ],
   learn:[
    {h:"Every device needs an address", body:[
      {lead:"A packet can only be delivered if it has an address on it. On the internet, that address is a string of numbers."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. Everything **works on a phone**. One extra Apply step needs a computer.",
      "An [[ip-address|IP address]] (Internet Protocol address) identifies a device’s connection on a network, so that packets can find it. Routers read it to decide where to send each packet next. It is **given to your device when it joins a network**, and it changes when you join a different network, just as your postal address changes when you move.",
      "The most familiar kind is an [[ipv4|IPv4]] address: four numbers separated by dots, such as `192.168.1.23`. Each of the four numbers is stored in one [[byte]], which is 8 [[bit|bits]] (8 ones or zeros). 8 bits can make 2⁸ = 256 different patterns. Counting starts at 0, so each number goes from **0 to 255**. An address such as `192.168.1.256` is impossible.",
      "The whole address is 4 bytes, which is 32 bits. That allows 2³² different addresses: about 4.3 billion. 2³² means 2 multiplied by itself 32 times.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Check both numbers in the Python Lab. In Python, `**` means “to the power of”, so `2 ** 8` is 2⁸. Type the two lines, pressing **Enter** at the end of line 1 to start line 2. Then press **▶ Run**.",
      {code:"print(2 ** 8)\nprint(2 ** 32)", lang:"py", label:"Powers of two", pylab:"pl-hello"},
      "Before you run it, predict the first line. Then write down both results. The answers are on the next card."
    ]},
    {h:"IPv6: much longer addresses", body:[
      {ex:"256\n4294967296\nThe first line: 256 patterns, so values 0 to 255.\nThe second: 4,294,967,296 addresses, about 4.3 billion.", label:"Check your answer: Your turn 1", mono:true},
      "If you see an error, check that you typed two stars with no space between them.",
      "4.3 billion sounded like plenty in the 1980s. It isn’t enough for billions of phones, laptops, TVs and sensors. The organizations that hand out addresses have run out, or almost run out, of new IPv4 addresses. The long-term fix is [[ipv6|IPv6]], which uses 128 bits per address: enough for every device anyone can imagine, many times over.",
      "IPv6 addresses are written in **hexadecimal**, a way of writing numbers with 16 digits: 0 to 9, then the letters a to f. The address is eight groups separated by colons. A double colon `::` is a short way to write a run of groups that are all zero.",
      {table:[
        ["","IPv4","IPv6"],
        ["Size","32 bits","128 bits"],
        ["Written as","Four numbers 0–255 with dots","Groups of hexadecimal with colons"],
        ["Example","`192.168.1.23`","`2001:db8:85a3::8a2e:370:7334`"],
        ["How many","About 4.3 billion","About 3.4 × 10³⁸"]
      ]},
      "Most devices and networks today use IPv4 and IPv6 side by side, and switch between them automatically. You rarely need to type either.",
      {tip:"Some example addresses on this page begin with `192.0.2.`, `198.51.100.`, `203.0.113.` or `2001:db8:`. These ranges are kept for examples in books and guides, so they never belong to a real device. Others, such as `192.168.1.23` or `8.8.8.8`, are real addresses that many people use."}
    ]},
    {h:"Public and private addresses", body:[
      "Your home probably has many devices but only one internet connection. How do they all get addresses? There are two kinds.",
      {list:[
        "A [[private-ip-address|private IP address]] works only **inside** a local network. Three IPv4 ranges are kept for this by an internet standard: `10.0.0.0` to `10.255.255.255`, `172.16.0.0` to `172.31.255.255`, and `192.168.0.0` to `192.168.255.255`. Millions of homes use the same private addresses. That is fine, because they never appear on the internet itself.",
        "A [[public-ip-address|public IP address]] is unique on the whole internet. Your ISP gives your router one. It is the address websites see when you visit them."
      ]},
      "Your [[router]] stands between the two. It hands out private addresses to the devices in your home automatically. When your laptop sends a packet out, the router swaps the private sender address for its own public one. It notes which device the packet came from, and swaps the address back when the reply arrives. This is called **network address translation (NAT)**. It works like an office switchboard: callers outside know only the main number, and the receptionist puts them through to the right desk.",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-panel" x="60" y="10" width="220" height="54" rx="10" stroke-width="2"/><text x="170" y="33" text-anchor="middle">The internet</text><text class="s" x="170" y="52" text-anchor="middle">sees only 203.0.113.7</text><path class="d-ink" d="M170 64 L170 92" stroke-width="2"/><rect class="d-gold" x="60" y="92" width="220" height="74" rx="10" stroke-width="2"/><text x="170" y="115" text-anchor="middle">Home router (NAT)</text><text class="s" x="170" y="134" text-anchor="middle">outside: public 203.0.113.7</text><text class="s" x="170" y="152" text-anchor="middle">inside: private 192.168.1.1</text><path class="d-ink" d="M110 166 L57 214" stroke-width="2"/><path class="d-ink" d="M170 166 L170 214" stroke-width="2"/><path class="d-ink" d="M230 166 L283 214" stroke-width="2"/><rect class="d-lup" x="6" y="214" width="102" height="54" rx="8" stroke-width="2"/><text x="57" y="237" text-anchor="middle">Laptop</text><text class="s" x="57" y="256" text-anchor="middle">192.168.1.20</text><rect class="d-lup" x="119" y="214" width="102" height="54" rx="8" stroke-width="2"/><text x="170" y="237" text-anchor="middle">Phone</text><text class="s" x="170" y="256" text-anchor="middle">192.168.1.21</text><rect class="d-lup" x="232" y="214" width="102" height="54" rx="8" stroke-width="2"/><text x="283" y="237" text-anchor="middle">TV</text><text class="s" x="283" y="256" text-anchor="middle">192.168.1.22</text><text class="s" x="170" y="296" text-anchor="middle">Home network (LAN): private addresses,</text><text class="s" x="170" y="314" text-anchor="middle">only meaningful inside this home</text></svg>', alt:"Three home devices with private addresses 192.168.1.20, .21 and .22 connect to a home router whose inside address is 192.168.1.1 and whose public address is 203.0.113.7. The internet sees only the public address.", cap:"Inside your home, private addresses. Outside, one public address shared by everything."},
      {ex:"Fatima’s laptop shows `192.168.0.14` in its Wi-Fi details. A “what is my IP address” search shows `203.0.113.88`. Both are right. The first is her laptop’s private address inside her home. The second is her router’s public address, which every website sees.", label:"Worked example: two addresses at once"},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Find your device’s private address while you are on Wi-Fi.",
      {list:[
        "**iPhone:** **Settings → Wi-Fi**, then tap ⓘ next to your network. Scroll down to the **IPv4 Address** section and look at **IP Address** and **Router**. Ignore **Private Wi-Fi Address** and **Wi-Fi Address** higher up: they are a different kind of address.",
        "**Android:** **Settings → Network & internet → Internet**, then tap the settings icon next to your Wi-Fi network. Look for **IP address** and **Gateway** (sometimes under **Advanced** or **Network details**). On Samsung phones: **Settings → Connections → Wi-Fi**, then the settings icon.",
        "**Windows 10 and 11:** **Settings → Network & internet**, select your Wi-Fi network’s properties, and look for **IPv4 address**."
      ]},
      "**What you should see:** an address that starts with `192.168.`, `10.` or `172.16.` to `172.31.`. That means it is private. The **Router** or **Gateway** address is your router’s inside address, often `192.168.0.1` or `192.168.1.1`. Write both down: Lesson 6 uses the router address. Some phones (many Samsung models, for example) don’t show the router address. If you can’t find it, read the label on the router, or try `192.168.0.1` and `192.168.1.1` in Lesson 6."
    ]},
    {h:"Your public address, and why addresses change", body:[
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "Still on Wi-Fi, search for **what is my IP address** in your browser. Many search engines show the public address the internet sees. Write it down.",
        "Turn Wi-Fi off, so the phone uses mobile data. Search again and write down the new address. Then turn Wi-Fi back on."
      ]},
      "**What you should see:** the public address on Wi-Fi is different from your private one. On mobile data, it changes again, because a different provider now carries your traffic.",
      {tip:"You may see a long address with colons, such as `2001:db8:4f2a::17`. That is your **IPv6** address. With IPv6, each device usually gets its own public address, so there is no shared address to compare. Look for a line marked **IPv4** to see the address your home shares. If the site shows only IPv6, that is fine too."},
      "People are often surprised that their IP address isn’t fixed. Several normal things change it:",
      {table:[
        ["What happened","Which address changes"],
        ["You join a different Wi-Fi network (café, work, a friend’s home)","Your device gets a new private address there, and the internet sees that network’s public address."],
        ["You switch from Wi-Fi to mobile data","Your public address becomes one from your mobile provider."],
        ["Your router restarts, or time passes","Many ISPs give home connections a **dynamic** public address, which can change from time to time."],
        ["You turn on a VPN","Websites see the VPN company’s address instead (see {{public-wifi-https}})."]
      ]},
      "Some businesses pay for a **static** public address that never changes, for example to run their own server. Mobile networks often share one public address among many customers at once. That is one reason an IP address alone can’t always tell who someone is.",
      {warn:"An IP address usually shows your ISP and a rough area, such as a town or region, not your street. But your ISP knows which customer had which address at which time, and the law can require it to say."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“My IP address shows my exact home.”** It usually shows your ISP and a rough area. Your ISP can link it to you, though.",
        "**“I have one IP address.”** You usually have at least two: a private one inside your network and the router’s public one. Often IPv6 addresses too.",
        "**“IPv6 is a separate internet.”** It is a newer way of writing addresses, used on the same internet, alongside IPv4.",
        "**“Someone with the same private address as me copied it.”** Private addresses are reused in millions of homes on purpose."
      ]},
      {key:"Inside your home: private addresses. To the rest of the internet: your router’s public address. Both are normal, and both can change."}
    ]}
   ],
   try:[
    {id:"t1u4-l2-x3", after:1, type:"number", q:"Each of the four numbers in an IPv4 address is stored in one byte (8 bits). What is the **highest** value any one of those numbers can be?", answer:255, tol:0, unit:"(highest value)", why:"8 bits give 2⁸ = 256 different values. Counting starts at 0, so they run from 0 to 255. That’s why `192.168.1.256` is impossible.", wrongs:[
      {v:256, tol:0, why:"256 is how many different values there are. Because counting starts at 0, the highest is 255."},
      {v:999, tol:0, why:"The numbers are written in ordinary digits, but each is limited by its single byte, not by three digits."},
      {v:128, tol:0, why:"128 is 2⁷, the value of the highest single bit. All eight bits on gives 128+64+32+16+8+4+2+1 = 255."},
      {v:8, tol:0, why:"8 is the number of bits, not the highest value they can store."}
    ], hint2:"How many different patterns can 8 bits make? Then remember counting starts at zero."},
    {id:"t1u4-l2-x2", after:1, type:"mcq", q:"Which of these is an IPv6 address?", options:[
      {t:"`2001:db8:85a3::8a2e:370:7334`", ok:true, why:"Groups of hexadecimal digits separated by colons, with `::` standing for a run of zero groups: that’s IPv6."},
      {t:"`192.168.1.25`", why:"Four numbers separated by dots: that’s an IPv4 address (a private one)."},
      {t:"`www.example.org`", why:"That’s a domain name. Lesson 4 shows how DNS turns names like this into IP addresses."},
      {t:"`192.168.1.256`", why:"This looks like IPv4 but isn’t valid at all: each number must be 0–255, and 256 is too big."}
    ]},
    {id:"t1u4-l2-x1", after:2, type:"sort", q:"Sort these IPv4 addresses: is each in one of the private ranges, or not?", buckets:["Private (only inside a local network)","Not private (could be a public address)"], items:[
      {t:"`192.168.0.10`", b:0, why:"Anything from 192.168.0.0 to 192.168.255.255 is private. This is a very common home address."},
      {t:"`10.1.2.3`", b:0, why:"The whole 10.x.x.x range is private."},
      {t:"`172.16.5.4`", b:0, why:"172.16.0.0 to 172.31.255.255 is private, and 172.16 is inside it."},
      {t:"`172.31.200.1`", b:0, why:"172.31 is the last block in the private 172.16–172.31 range."},
      {t:"`172.32.0.1`", b:1, why:"Careful: the private range stops at 172.31. 172.32 is outside it."},
      {t:"`8.8.8.8`", b:1, why:"This is a well-known public address, reachable from anywhere on the internet."}
    ]},
    {id:"t1u4-l2-x9", after:3, type:"match", q:"Each person sees their public IP address change. Match each situation to the reason.", pairs:[
      ["Ana’s public address is different the morning after a power cut","Her ISP gave the router a new dynamic address","Many home connections get dynamic public addresses, which can change after a restart."],
      ["Kenji’s phone shows a new public address when he leaves home","He switched from Wi-Fi to mobile data","On mobile data, his traffic comes from his mobile provider’s public addresses."],
      ["Lucía’s laptop shows a new public address at a café","She joined a different network","The café’s router has its own public address."],
      ["Tomás’s public address shows another country after he presses a button in an app","He turned on a VPN","Websites see the VPN company’s address instead of his own."]
    ]}
   ],
   apply:{intro:"Find your own addresses. These steps only show information; they don’t change anything.", tasks:[
     {t:"Write down your three addresses (works on a phone, about 8 minutes)", how:["From Your turn 2: your device’s private address and your router’s address.","From Your turn 3: your public address on Wi-Fi.","Next to each one, write **private** or **public**, and one sentence about why they differ."], write:"Private address, router address, public address, and why they differ"},
     {t:"See every address at once (needs a computer, about 5 minutes)", how:{
       win:["These steps are for Windows 10 and 11. Select **Start**, type **cmd** and open **Command Prompt**.","Type `ipconfig` and press [[kbd:Enter]].","Find your Wi-Fi or Ethernet section. **IPv4 Address** is your private address. **Default Gateway** is your router. You may also see one or more **IPv6 Address** lines."],
       mac:["Open **Apple menu → System Settings → Wi-Fi**.","Click **Details** next to your connected network, then **TCP/IP**.","Note the **IP address** and the **Router** address."],
       chromeos:["Open **Settings → Network → Wi-Fi** and select your connected network.","Open the network details to see the **IP address** and **Gateway**. Wording varies between ChromeOS versions."],
       phone:["This task needs a computer. On a phone, Your turn 2 already showed you the same two addresses, so you can skip it."]
     }}
   ], proof:"You have written down your device’s private address, your router’s address and your public address, and you can explain why they differ."},
   read:[
     {book:"wss", where:"Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”, subsection “The Internet: From Inception to Today” (IP addresses)"}
   ]
  },
  /* ===================== LESSON 4 · DNS and domain names (new id l7) ===================== */
  {id:"t1u4-l7", title:"DNS: turning names into addresses", minutes:70,
   hook:{q:"You type `example.org` into your browser. Before it can ask for the page, what does your device need?", options:["Nothing: the name is the address","The site’s IP address, which it gets by asking DNS","Your password for the website","A copy of the page saved yesterday"], answer:1, reveal:"**The site’s IP address.** Packets travel by number, not by name. So before anything else, your device asks the Domain Name System (DNS) to turn the name into an address. This lesson shows how that works, what you see when it fails, and how to read a domain name from right to left."},
   goals:[
     "Explain DNS simply, then accurately: resolvers, the chain of servers and caching",
     "Recognize a DNS error, and tell when “the internet is down” is really DNS",
     "Work out how long a cached answer is kept",
     "Find the top-level domain and the registered name in a domain name"
   ],
   learn:[
    {h:"DNS: the internet’s contacts list", body:[
      {lead:"Nobody wants to type `192.0.2.10` to visit a website. People remember names, so the internet has a system that turns names into numbers."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. Everything **works on a phone**. One Apply task **needs a computer**, and it has a phone route.",
      "That system is the [[dns|Domain Name System (DNS)]]. **The simple version:** think of the contacts list on your phone. You tap “Ana” and the phone calls her number; you never need to remember the digits. DNS does the same for the internet. You type a [[domain-name|domain name]] such as `example.org`, and DNS finds its IP address, so your device knows where to send the packets.",
      "**The accurate version:** there is no single giant contacts list. DNS is spread across many servers around the world, and each one is responsible for one part of a name. Your device asks a helper called a [[dns-resolver|DNS resolver]] to do the looking up. The resolver is usually run by your ISP, or by another organization you choose.",
      {fig:'<svg viewBox="0 0 340 400"><defs><marker id="u4a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="10" y="8" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="28" text-anchor="middle">1. Your device asks its resolver</text><text class="s" x="170" y="46" text-anchor="middle">“Where is example.org?”</text><path class="d-ink" d="M170 54 L170 70" stroke-width="2" marker-end="url(#u4a2)"/><rect class="d-panel" x="10" y="72" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="92" text-anchor="middle">2. Resolver checks its cache</text><text class="s" x="170" y="110" text-anchor="middle">already known? answer at once (step 6)</text><path class="d-ink" d="M170 118 L170 134" stroke-width="2" marker-end="url(#u4a2)"/><rect class="d-gold" x="10" y="136" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="156" text-anchor="middle">3. Asks a root server</text><text class="s" x="170" y="174" text-anchor="middle">reply: “ask the .org servers”</text><path class="d-ink" d="M170 182 L170 198" stroke-width="2" marker-end="url(#u4a2)"/><rect class="d-gold" x="10" y="200" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="220" text-anchor="middle">4. Asks the .org servers</text><text class="s" x="170" y="238" text-anchor="middle">reply: “ask example.org’s servers”</text><path class="d-ink" d="M170 246 L170 262" stroke-width="2" marker-end="url(#u4a2)"/><rect class="d-gold" x="10" y="264" width="320" height="46" rx="10" stroke-width="2"/><text x="170" y="284" text-anchor="middle">5. Asks example.org’s own servers</text><text class="s" x="170" y="302" text-anchor="middle">reply: “192.0.2.10”</text><path class="d-ink" d="M170 310 L170 326" stroke-width="2" marker-end="url(#u4a2)"/><rect class="d-sage" x="10" y="328" width="320" height="62" rx="10" stroke-width="2"/><text x="170" y="348" text-anchor="middle">6. Resolver answers and remembers</text><text class="s" x="170" y="366" text-anchor="middle">your device connects to 192.0.2.10;</text><text class="s" x="170" y="382" text-anchor="middle">the answer is cached for a while</text></svg>', alt:"Six steps. The device asks its resolver where example.org is. The resolver checks its cache. If needed, it asks a root server, which points to the .org servers. These point to example.org’s own servers, which reply with the address 192.0.2.10. The resolver answers the device and caches the result.", cap:"A DNS lookup. Most of the time, a cached answer skips steps 3 to 5."},
      "The **root servers** are at the top of the system. They know which servers handle each ending, such as `.org`. Those servers know which **name servers** hold the answers for each name.",
      "Most lookups are instant because of **caching**: keeping recent answers for a while. Your browser, your device and the resolver all keep answers for a time that the domain’s owner sets, often from a few minutes to a day.",
      {key:"DNS turns names into IP addresses. A resolver does the work, asks a chain of servers, and keeps (caches) the answers for a while."}
    ]},
    {h:"See DNS fail, on purpose", body:[
      "Almost everything you do online starts with a DNS lookup. So what happens when a lookup fails? You can see it safely. The ending `.invalid` is kept by internet standards so that it never exists. Any name ending in `.invalid` always fails.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      {ol:[
        "Open your browser and tap the address bar.",
        "Type `https://example.invalid` exactly, including `https://`. Without it, the browser may search for the words instead of opening them as an address.",
        "Look at the error page and write down its main message and any code."
      ]},
      "**What you should see:** in Chrome, **This site can’t be reached**, with a code that contains the letters **DNS**, such as `DNS_PROBE_FINISHED_NXDOMAIN`. (NXDOMAIN means “no such domain”.) Some phones show `ERR_NAME_NOT_RESOLVED` instead, which means the same: the name could not be turned into an address. Safari says it **can’t find the server**. Other browsers show something similar. No server was ever contacted, because DNS found no address to send anything to.",
      "On a computer, you can also ask DNS directly. In **Command Prompt** on Windows, or **Terminal** on a Mac, type `nslookup example.org` and press [[kbd:Enter]]. Here is a sample of what it shows, with example numbers:",
      {ex:"Server:  router.home\nAddress:  192.168.1.1\n\nNon-authoritative answer:\nName:    example.org\nAddresses:  2001:db8::10\n          192.0.2.10", label:"A sample nslookup result", mono:true},
      {list:[
        "**Server** and the first **Address** are the resolver that answered. Here it is the home router, which passes questions to the ISP.",
        "**Non-authoritative** means the answer came from a resolver (often from its cache), not straight from example.org’s own name servers.",
        "**Addresses** are the IP addresses for the name: here one IPv6 and one IPv4."
      ]}
    ]},
    {h:"When DNS fails, it looks like the internet is down", body:[
      "If your resolver stops answering, nearly everything new fails at once, even though your connection is fine. Signs that point to DNS:",
      {list:[
        "Every website shows an error, and the code or message mentions **DNS** or not finding the server.",
        "Wi-Fi shows full bars, and your router’s lights look normal.",
        "A call, game or download that was **already running** keeps going, because it already knows the address. Anything new fails.",
        "Everything works on mobile data, which uses a different resolver."
      ]},
      {ex:"Every site on Tomás’s laptop shows **This site can’t be reached** with a code containing **DNS**. A large download he started earlier is still running.\nStep 1: Try another device on the same Wi-Fi. Same problem, so it isn’t the laptop.\nStep 2: Restart the router: unplug it, wait 30 seconds, plug it back in. This clears its cache and reconnects it to the ISP.\nStep 3: If it still fails, check the ISP’s status page on mobile data. Their resolver may be having an outage.", label:"Worked example: a DNS outage"},
      "Several organizations run free public resolvers that you can choose instead of your ISP’s. Many devices can also encrypt DNS lookups; Android calls this **Private DNS**. Changing the resolver can help during an outage. It doesn’t make your connection faster in general, and most people never need to do it.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "A library moves its website to a new server at **10:00**. At **9:15**, Ravi’s resolver had looked up the old address and cached it. The library set the cache time to **7,200 seconds**.",
      {ol:[
        "How many hours is 7,200 seconds? In the Python Lab, type `print(7200 / 60 / 60)` and press **▶ Run**.",
        "Until what time will Ravi’s resolver keep giving the old address?",
        "Ravi’s friend uses a different resolver, which first looked up the name at 10:05. Which site does the friend see?"
      ]},
      "Write your answers down. They are on the next card."
    ]},
    {h:"Domain names and top-level domains", body:[
      {ex:"1. print(7200 / 60 / 60) shows 2.0, so 2 hours.\n2. 9:15 + 2 hours = 11:15. Until then, Ravi may still see the old site.\n3. The new site. The friend’s resolver looked up the name after the move.\nThis is why, after a website moves, some people see the new site sooner than others.", label:"Check your answer: Your turn 2", mono:true},
      "A domain name is read from **right to left**, from the most general part to the most specific: the same order that DNS looks it up. (Unit 3 showed how to find the real domain in a full web address: see {{url-anatomy}}.)",
      {ex:"news.example.org\n.org     top-level domain (TLD)\nexample  the name someone registered\nnews.    a subdomain the owner chose", label:"Worked example: reading a domain name", mono:true},
      "The last part is the [[top-level-domain|top-level domain (TLD)]]. The TLD plus the name just before it, `example.org`, is the **registered domain**: the part someone pays for. Anything further left is a **subdomain** that the owner chose. There are several kinds of TLD:",
      {table:[
        ["Kind","Examples","Good to know"],
        ["Generic","`.com`, `.org`, `.net`, `.shop`, `.app`","Open to almost anyone, anywhere"],
        ["Country code","`.jp`, `.de`, `.br`, `.ng`, `.uk`","Two letters for a country or territory"],
        ["Restricted","`.gov`, `.edu`","Only some kinds of organization; mostly in the US"]
      ]},
      "Some countries add a second level, as in `.co.uk` or `.co.jp`. The TLD is still only the last part (`.uk`, `.jp`), but `.co.uk` counts as one ending. So the registered domain of `www.bbc.co.uk` is `bbc.co.uk`, not `co.uk`. Some country codes are popular worldwide because of how they look: `.tv` belongs to Tuvalu and `.io` to the British Indian Ocean Territory, yet businesses everywhere use them.",
      "Nobody buys a domain name forever. You pay a company called a **registrar** for the right to use it, usually a year at a time, and renew it to keep it. If an organization forgets to renew, someone else can register the name. That is one reason an old link can suddenly lead somewhere unexpected.",
      {warn:"A TLD tells you very little about trust. A `.com` site can be a scam and a `.xyz` site can be honest. What matters is the **whole** registered domain, and whether it is the one you expected (see {{url-anatomy}})."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Open your browser’s history (Chrome on Android: **⋮ → History**; Chrome on iPhone: **…** at the bottom right, then **History**; Safari on iPhone: the book icon, then the clock). Pick three different websites you visited. For each one, write down its TLD and its registered domain.",
      "**Check yourself:** for `mail.google.com`, the TLD is `.com` and the registered domain is `google.com`. For `www.bbc.co.uk`, the TLD is `.uk`, the ending is `.co.uk`, and the registered domain is `bbc.co.uk`."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“DNS is one big server somewhere.”** It is a worldwide system of many servers, each responsible for part of the name.",
        "**“If websites won’t load, my connection is broken.”** It may be DNS. Things that were already running and keep going are the clue.",
        "**“A country-code domain proves where a site is based.”** Not always: `.tv` and `.io` are used worldwide.",
        "**“Everyone sees a moved website at the same moment.”** Caches keep old answers for a while, so people switch over at different times."
      ]},
      {key:"Names are for people; numbers are for packets. DNS connects the two, and when it fails, new things stop while running things carry on."}
    ]}
   ],
   try:[
    {id:"t1u4-l2-x4", after:0, type:"order", q:"Kenji types `library.example.org` for the first time today, and nothing is cached anywhere. Put the DNS lookup in order.", items:[
      {t:"His device asks its DNS resolver for the address of library.example.org.", why:"Devices don’t do the whole lookup themselves; they ask a resolver."},
      {t:"The resolver asks a root server, which points it to the servers for .org.", why:"Lookups start at the right-hand end of the name: the root knows who handles each top-level domain."},
      {t:"The .org servers point the resolver to example.org’s own name servers.", why:"Each level only knows who is responsible for the next part of the name."},
      {t:"example.org’s name servers reply with the IP address for library.example.org.", why:"The domain owner’s servers hold the actual answer, including any subdomains."},
      {t:"The resolver gives Kenji’s device the address and caches it for next time.", why:"Caching is why repeat lookups are almost instant."},
      {t:"His browser connects to that IP address and requests the page.", why:"Only once it has the number can the device start sending packets to the server."}
    ]},
    {id:"t1u4-l2-x6", after:3, type:"mcq", q:"Ana’s laptop and phone both show “Server not found” for every website on her home Wi-Fi. A video call she started earlier is still working, and everything loads on her phone when she switches to mobile data. What’s the most likely cause?", options:[
      {t:"Her home connection’s DNS isn’t answering.", ok:true, why:"So new names can’t be looked up. The running call already knew its address, so it continues. New lookups fail on Wi-Fi but work on mobile data, which uses a different resolver. Restarting the router, or waiting for the ISP to fix its resolver, are the usual fixes."},
      {t:"Her Wi-Fi signal is too weak.", why:"A weak signal would also disrupt the running call. The pattern (old connections fine, new names failing) points to DNS."},
      {t:"Every website she tried is down at the same moment.", why:"Very unlikely, and the sites load fine over mobile data."},
      {t:"Her laptop has a virus.", why:"Her phone shows the same problem on the same Wi-Fi, so it isn’t one device. It’s something they share: the home connection’s DNS."}
    ]},
    {id:"t1u4-l2-x8", after:3, type:"explain", q:"Every website shows “Server not found”, yet the Wi-Fi has full bars and a video call that was already running carries on. Explain why DNS is a likely cause.", hint:"What has to happen before your browser can contact a site by name? Why doesn’t the running call need it?", model:"Almost everything online starts with a DNS lookup, which turns a name like `example.org` into an IP address. Your device asks a DNS resolver, usually run by your ISP, to do this. If the resolver stops answering, the browser can’t find the address of any new site, so it says “Server not found”, even though the connection itself is fine. That is why the Wi-Fi bars look normal and the video call keeps going: it already knows the address it needs. Trying mobile data, which uses a different resolver, is a quick test.", points:["Says DNS turns names into IP addresses", "Says a resolver does the lookup for your device", "Explains that the connection works but new names can’t be looked up", "Explains why the running call is unaffected (it already has the address)"]},
    {id:"t1u4-l2-x5", after:4, type:"spot", q:"Tap the **top-level domain** in each of these three domain names.", ask:"is a top-level domain", mono:true, parts:[
      {t:"mail", flag:false, why:"`mail` is a subdomain, chosen by the owner of example.org."},
      ".", {t:"example", flag:false, why:"`example` is the registered name, not the TLD."},
      ".", {t:"org", flag:true, why:"`.org` is the generic top-level domain, the right-most part."},
      "\n", {t:"shop", flag:false, why:"`shop` here is a subdomain. (There is also a `.shop` TLD, but only the right-most label is the TLD.)"},
      ".", {t:"example", flag:false, why:"The registered name."},
      ".", {t:"de", flag:true, why:"`.de` is Germany’s country-code TLD."},
      "\n", {t:"www", flag:false, why:"`www` is a subdomain."},
      ".", {t:"example", flag:false, why:"The registered name."},
      ".", {t:"co", flag:false, why:"`co` is a second level that Japan’s registry uses for companies. It’s part of the ending `.co.jp`, but it isn’t the top level."},
      ".", {t:"jp", flag:true, why:"`.jp` is the country-code TLD for Japan. The top level is always the right-most label."}
    ], why:"Read from the right: the last label is always the top-level domain."},
    {id:"t1u4-l2-x7", after:4, type:"match", q:"Match each top-level domain to the best description.", pairs:[
      ["`.com`","Generic: open to almost anyone, anywhere","First meant for companies, but today anyone can register one."],
      ["`.jp`","Country code for Japan","Two-letter TLDs belong to countries or territories."],
      ["`.gov`","Restricted to government bodies","Only some organizations can register under it, mainly US government bodies."],
      ["`.tv`","Country code (Tuvalu) used worldwide by many businesses","Some country codes are popular for their look, so they don’t prove where a site is based."]
    ]}
   ],
   apply:{intro:"Watch DNS answer, and learn what to do when it doesn’t.", tasks:[
     {t:"Ask DNS a question (needs a computer; phone route included, about 5 minutes)", how:{
       win:["These steps are for Windows 10 and 11. Open **Command Prompt** (select **Start**, type **cmd**).","Type `nslookup example.org` and press [[kbd:Enter]].","Note which server answered (your resolver) and the **Addresses** lines. Your numbers will differ from the sample in the lesson."],
       mac:["Open **Terminal**. Type `nslookup example.org` and press [[kbd:Return]].","Note the server that answered and the addresses returned."],
       chromeos:["ChromeOS has no simple lookup tool. Read the sample nslookup result in the lesson, and name the resolver and the two addresses."],
       phone:["Phones don’t include a lookup tool. Your turn 1 showed you a failed lookup instead. In the sample nslookup result in the lesson, find the resolver’s address and the site’s IPv4 address, and write them down."]
     }, write:"The resolver that answered and the addresses it returned"},
     {t:"Find your ISP’s status page now (works on a phone, about 5 minutes)", how:["Search for your ISP’s name plus **service status** or **outage**. Many ISPs also show this in their app.","Bookmark the page, or write down its address. During a DNS or connection outage, you can open it on mobile data."], write:"Your ISP’s status page address"}
   ], proof:"You have seen a DNS error and can say what it means, you can read a domain name from the right, and you know where to check for an ISP outage."},
   read:[
     {book:"wss", where:"Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”, subsection “The Internet: From Inception to Today” (domain name system)"}
   ]
  },
  /* ===================== LESSON 5 · Your home network and Wi-Fi (id l3) ===================== */
  {id:"t1u4-l3", title:"Your home network and Wi-Fi", minutes:75,
   hook:{q:"Where in a home does a Wi-Fi router usually work best?", options:["Inside a cupboard, out of sight","Near the middle of the home and up high","On the floor by the front door, where the line comes in","Next to the microwave in the kitchen"], answer:1, reveal:"**Near the middle, and up high.** Wi-Fi is radio. Walls, floors and big metal objects weaken it, and microwaves crowd one of its bands. This lesson explains what each box at home does and how the Wi-Fi bands differ. It ends with five checks, in order, for the day nothing loads."},
   goals:[
     "Tell apart a modem, a router, a Wi-Fi access point and a mesh system",
     "Choose between the 2.4, 5 and 6 GHz Wi-Fi bands, and find which one you use",
     "Improve weak Wi-Fi with placement, mesh or a cable",
     "Work through five checks, in order, when nothing loads"
   ],
   learn:[
    {h:"Modem, router, access point: who does what", body:[
      {lead:"Most homes have a box (or two) with blinking lights. It usually does three or four different jobs at once."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. Everything **works on a phone**.",
      {table:[
        ["Device","Its job","Like…"],
        ["[[modem|Modem]]","Translates between your provider’s line (fiber, cable, phone line or 5G) and ordinary network data","An interpreter at a border"],
        ["[[router|Router]]","Joins your home network to the internet, gives your devices private addresses and directs traffic","A building’s receptionist"],
        ["Wi-Fi access point","Sends and receives the radio signal your devices join","The building’s intercom"],
        ["Switch (network ports)","Lets several devices plug in with network cables","A power strip, but for data"]
      ]},
      "With fiber, the modem is often a small box called an **ONT** (optical network terminal), which turns light into network data. Many ISPs supply one box that does all four jobs. They may call it a router, a hub or a gateway. Other ISPs supply a separate modem, and you plug your own router into it.",
      "The router also marks a border. On one side is your [[lan|local network (LAN)]], with private addresses (Lesson 3). On the other side is the [[wan|WAN]]: your ISP and the internet. Router settings pages often use these two labels. The network cable that plugs into a router’s ports is called an **Ethernet** cable.",
      {fig:'<svg viewBox="0 0 340 450"><defs><marker id="u4a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text class="s" x="170" y="16" text-anchor="middle">OUTSIDE: the WAN</text><rect class="d-panel" x="40" y="24" width="260" height="50" rx="10" stroke-width="2"/><text x="170" y="45" text-anchor="middle">Provider’s line</text><text class="s" x="170" y="63" text-anchor="middle">fiber, cable, phone line or 5G</text><path class="d-ink" d="M170 74 L170 94" stroke-width="2" marker-end="url(#u4a3)"/><rect class="d-gold" x="40" y="96" width="260" height="50" rx="10" stroke-width="2"/><text x="170" y="117" text-anchor="middle">Modem (or fiber box)</text><text class="s" x="170" y="135" text-anchor="middle">translates the line’s signal</text><path class="d-ink" d="M10 164 L330 164" stroke-width="2" stroke-dasharray="6 5"/><text class="s" x="250" y="182" text-anchor="middle">INSIDE: your LAN</text><path class="d-ink" d="M170 146 L170 190" stroke-width="2" marker-end="url(#u4a3)"/><rect class="d-lup" x="40" y="192" width="260" height="62" rx="10" stroke-width="2"/><text x="170" y="213" text-anchor="middle">Router + Wi-Fi</text><text class="s" x="170" y="231" text-anchor="middle">directs traffic, hands out</text><text class="s" x="170" y="247" text-anchor="middle">private addresses, makes Wi-Fi</text><path class="d-ink" d="M110 254 L57 300" stroke-width="2"/><path class="d-ink" d="M170 254 L170 300" stroke-width="2" stroke-dasharray="4 4"/><path class="d-ink" d="M230 254 L283 300" stroke-width="2" stroke-dasharray="4 4"/><rect class="d-panel" x="6" y="300" width="102" height="54" rx="8" stroke-width="2"/><text x="57" y="323" text-anchor="middle">Desktop</text><text class="s" x="57" y="342" text-anchor="middle">by cable</text><rect class="d-panel" x="119" y="300" width="102" height="54" rx="8" stroke-width="2"/><text x="170" y="323" text-anchor="middle">Phone</text><text class="s" x="170" y="342" text-anchor="middle">by Wi-Fi</text><rect class="d-sage" x="232" y="300" width="102" height="54" rx="8" stroke-width="2"/><text x="283" y="323" text-anchor="middle">Mesh unit</text><text class="s" x="283" y="342" text-anchor="middle">repeats Wi-Fi</text><path class="d-ink" d="M283 354 L283 382" stroke-width="2" stroke-dasharray="4 4"/><rect class="d-panel" x="232" y="384" width="102" height="54" rx="8" stroke-width="2"/><text x="283" y="407" text-anchor="middle">Tablet</text><text class="s" x="283" y="426" text-anchor="middle">far room</text><text class="s" x="110" y="400" text-anchor="middle">solid line = cable</text><text class="s" x="110" y="418" text-anchor="middle">dashed = Wi-Fi</text></svg>', alt:"The provider’s line enters the home and reaches a modem. A dashed border separates the outside WAN from the inside LAN. The router with Wi-Fi connects a desktop by cable, a phone by Wi-Fi, and a mesh unit by Wi-Fi. The mesh unit repeats the signal to a tablet in a far room.", cap:"A typical home network. Often the modem and router are one box. More in {{home-network}}."}
    ]},
    {h:"Wi-Fi in plain terms, and the three bands", body:[
      "[[wifi|Wi-Fi]] sends network data by radio over a short distance, between your devices and an access point. Each Wi-Fi network has a name, called its [[ssid|SSID]], and usually a password. Wi-Fi only covers the link to your router. What happens after that depends on the router’s connection to your ISP.",
      "Wi-Fi has improved over the years. The Wi-Fi Alliance, the industry group behind it, numbers the generations: Wi-Fi 4, 5, 6, 6E and 7. The first Wi-Fi 8 routers went on sale in late 2026, but few devices use it yet. Newer generations are faster and cope better with many devices, but a connection only works at the level that **both** the router and the device support.",
      "Wi-Fi uses radio **bands**, measured in gigahertz (GHz). The number says how fast the radio wave goes up and down, in billions of times per second. Most routers offer two or three bands:",
      {table:[
        ["Band","Strengths","Trade-offs"],
        ["2.4 GHz","Reaches further and passes through walls better; many smart-home gadgets only support this band","Slower; crowded, because microwaves, cordless phones, Bluetooth and neighbors’ networks share it"],
        ["5 GHz","Faster; less crowded","Shorter range; walls and floors weaken it more"],
        ["6 GHz","Newest; lots of room, so the least crowded","Needs a Wi-Fi 6E, 7 or 8 device and router. Range like 5 GHz. Not allowed in every country"]
      ]},
      "Apple’s and Google’s advice is to give all the bands **one network name**, and let each device choose. Devices then switch to the best band as you move around the home. If a smart plug or camera can’t connect, check whether it only supports 2.4 GHz; its setup app usually says. More in {{wifi-mobile-data}}.",
      {key:"Lower frequency travels further; higher frequency carries more data over a shorter distance. The router and your devices usually choose for you."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Find which band and security your device is using right now.",
      {list:[
        "**Android:** **Settings → Network & internet → Internet**, then tap the settings icon next to your Wi-Fi network. Many phones show **Frequency** (such as **5 GHz**) and **Security** (such as **WPA2/WPA3-Personal**), sometimes under **Advanced** or **Network details**. Samsung: **Settings → Connections → Wi-Fi**, then the settings icon.",
        "**iPhone:** **Settings → Wi-Fi**, then tap ⓘ. iPhones don’t show the band. They show **Weak Security** if the network uses an old method.",
        "**Windows 10 and 11:** **Settings → Network & internet**, then your Wi-Fi network’s properties. Look for **Network band**, **Protocol** (such as Wi-Fi 6) and **Security type**."
      ]},
      "**What you should see:** a band such as 2.4, 5 or 6 GHz, and a security name with **WPA** in it. Write them down. Lesson 6 explains which security names are fine and which to replace."
    ]},
    {h:"Better coverage: placement, mesh and cables", body:[
      "Where you put the router matters as much as which router you have. Microsoft’s advice, which matches what router makers say:",
      {list:[
        "Put it **near the middle** of your home and **up high**, not in a corner, under a desk or in a cupboard.",
        "Reduce the walls and objects between it and where you use devices. Large metal objects, such as a filing cabinet or a fridge, block signals.",
        "Keep it away from things that crowd the 2.4 GHz band, such as microwaves and cordless phones."
      ]},
      "If one router can’t cover the whole home, there are three common fixes:",
      {table:[
        ["Option","How it works","Best for"],
        ["[[mesh-wifi|Mesh Wi-Fi]]","Several matching units make one network. Devices move between them without dropping.","Larger homes, or homes with several floors"],
        ["Wi-Fi extender","Plugs into a socket and repeats the signal; sometimes makes a second network name","One weak room, on a small budget"],
        ["Ethernet cable","A wired connection from the router to a device or to a second access point","Desktops, TVs, game consoles, video calls"]
      ]},
      {tip:"For the steadiest connection, especially for video calls or big uploads, use a cable if you can. Wi-Fi shares the airwaves; a cable doesn’t."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Map your Wi-Fi. Stand in three places: next to the router, in the room where you study, and in the place furthest from the router. In each place, look at the Wi-Fi symbol at the top of your screen and count its bars (most phones show 0 to 3 or 4). Write down the place and the number of bars. **What you should see:** full bars next to the router, and fewer further away, especially through walls and floors. If your study room has only one bar, the fixes above (move the router, mesh, or a cable) are the ones to look at."
    ]},
    {h:"Nothing loads? Five checks, in order", body:[
      "One day, nothing will load at home. Bars only show the link to the router, not the internet, so full bars don’t prove the internet works. Work through these checks in order, from quickest to most effort:",
      {ol:[
        "**Try another device on the same Wi-Fi.** If it works, the first device is the problem: turn its Wi-Fi off and on, or restart it.",
        "**Look at the lights on the router and modem.** A red light, or a light that is off where it is normally on, often means the line to the ISP is down. The router’s label, manual or app says what each light means.",
        "**Restart the modem, then the router.** Unplug both. Wait at least 30 seconds. Plug in the modem first and wait until its lights settle (a few minutes). Then plug in the router. If you have one combined box, unplug it, wait 30 seconds and plug it back in.",
        "**Check your ISP’s status page on mobile data.** There may be an outage in your area. If so, nothing at home will fix it: wait.",
        "**Call your ISP.** Tell them which checks you already did."
      ]},
      {ex:"Hana’s laptop and phone both show full bars, but nothing loads, and a video she was already watching stopped too. (1) Both devices fail, so it isn’t one device. (2) The router’s internet light is red. (3) She restarts the modem, then the router; after five minutes the light is still red. (4) On mobile data, the ISP’s status page shows an outage in her area. She waits, and two hours later it works again.", label:"Worked example: the five checks"},
      "Compare this with a DNS problem (Lesson 4). There, things that were already running carried on. Here, the running video stopped too, so the whole connection beyond the router was down.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "Prepare your own five checks now, while everything works. Write down:",
      {ol:[
        "Where your modem and router are, and whether they are one box or two.",
        "What the router’s lights look like when everything is fine (take a photo of them).",
        "Your ISP’s status page or app, and its support phone number."
      ]},
      "**What you should have:** a short note and a photo that you can find on your phone on the day nothing loads."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Full Wi-Fi bars means the internet works.”** Bars only show your link to the router. The router’s link to the ISP may be down.",
        "**“5 GHz is always better.”** It is faster close up, but 2.4 GHz may give a steadier connection two walls away.",
        "**“An extender doubles my speed.”** It extends coverage, often at some cost to speed. Mesh or a cable usually do better.",
        "**“Restarting means pressing the reset button.”** Restarting means switching off and on. A **reset** button often wipes all settings back to the factory defaults. Don’t press it unless your ISP tells you to."
      ]},
      {key:"Wi-Fi is the short radio link to your router. When nothing loads, check other devices, then the lights, then restart, then the ISP."}
    ]}
   ],
   try:[
    {id:"t1u4-l3-x1", after:2, type:"match", q:"Match each piece of equipment to its job.", pairs:[
      ["Modem","Translates between the provider’s line and ordinary network data","It’s the interpreter between your home and the type of line you have."],
      ["Router","Joins the home network to the internet and directs traffic","It also hands out private addresses to your devices."],
      ["Wi-Fi access point","Creates the radio signal devices join","Often built into the router."],
      ["Mesh unit","Works with other units to spread one network across a big home","Mesh units share one name, so devices move between them smoothly."],
      ["Ethernet cable","Gives the most stable, wired connection","Cables don’t share airwaves or suffer from walls."]
    ]},
    {id:"t1u4-l3-x2", after:1, type:"sort", q:"Sort each statement: is it true of the 2.4 GHz band, or of the higher bands (5 and 6 GHz)?", buckets:["2.4 GHz","Higher bands (5 and 6 GHz)"], items:[
      {t:"Reaches further and passes through walls better", b:0, why:"Lower frequencies travel further and get through obstacles better."},
      {t:"Shares airspace with microwaves, cordless phones and Bluetooth", b:0, why:"These all use the 2.4 GHz range, so it can get crowded."},
      {t:"Many smart plugs and cameras can only use this band", b:0, why:"Many smart-home gadgets support only 2.4 GHz, which is why they sometimes fail to join."},
      {t:"Faster when you’re close to the router", b:1, why:"Higher bands carry more data, but over a shorter distance."},
      {t:"More room, so less crowding from neighbors", b:1, why:"There are more and wider channels at 5 and especially 6 GHz."},
      {t:"Weakened more by walls and floors", b:1, why:"Higher frequencies are absorbed more by obstacles."}
    ]},
    {id:"t1u4-l3-x8", after:1, type:"explain", q:"Explain why Tariq’s laptop gets faster Wi-Fi on the 5 GHz band next to the router, but a steadier connection on 2.4 GHz two rooms away.", size:"2–3 sentences", hint:"Lower frequency, higher frequency: which travels further, and which carries more data?", model:"Wi-Fi bands trade speed against range. The 5 GHz band carries more data and is less crowded, so it is faster close to the router. But walls and floors weaken it more, and its range is shorter. The 2.4 GHz band is slower and more crowded, but its lower frequency reaches further and passes through walls better. So two rooms away it gives a steadier link.", points:["Says 5 GHz is faster but has shorter range", "Says walls weaken 5 GHz more", "Says 2.4 GHz reaches further and passes through walls better", "Links lower frequency to range and higher frequency to speed"]},
    {id:"t1u4-l3-x4", after:3, type:"mcq", q:"Dmitri’s laptop shows full Wi-Fi bars, but no websites or apps load. His phone, on the same Wi-Fi, can’t load anything either. What does this tell him?", options:[
      {t:"The problem is at the router or beyond it, not the Wi-Fi link.", ok:true, why:"Strong bars on two devices mean the radio link to the router is fine. Both failing points to what they share: the router itself, the modem, the ISP or DNS. Next steps: check the router’s lights, restart the modem and then the router, and check the ISP’s status page using mobile data."},
      {t:"His laptop’s Wi-Fi card is broken.", why:"His phone has the same problem, so it isn’t one device."},
      {t:"He needs to move closer to the router.", why:"He already has full bars. Signal strength isn’t the issue."},
      {t:"He should switch from the 5 GHz band to the 2.4 GHz band.", why:"Band choice affects the link to the router, which is working. It won’t fix a problem further along."}
    ]},
    {id:"t1u4-l3-x9", after:3, type:"order", q:"Nothing loads on Kenji’s laptop at home. Put the five checks in the order the lesson recommends.", items:[
      {t:"Try another device on the same Wi-Fi.", why:"Quickest: it tells him at once whether the problem is one device or the whole connection."},
      {t:"Look at the lights on the router and modem.", why:"Also quick. A red or missing light points to the line to the ISP."},
      {t:"Restart the modem, wait for its lights to settle, then restart the router.", why:"Takes a few minutes and fixes many stuck connections. Modem first, so the router finds a working line."},
      {t:"Check the ISP’s status page on mobile data.", why:"If there is an outage in his area, nothing he does at home will fix it."},
      {t:"Call the ISP and say which checks he already did.", why:"Most effort, so it comes last. Listing his checks saves time on the call."}
    ]}
   ],
   apply:{intro:"Look at your own connection. If you rent the router or live with others, check with whoever manages it before you change anything.", tasks:[
     {t:"See which band, Wi-Fi generation and security you’re using (works on a phone, about 5 minutes)", how:{
       win:["These steps are for Windows 10 and 11. Open **Settings → Network & internet** and select your Wi-Fi network’s properties (Windows 11: **Wi-Fi**, then your network’s properties).","Look for **Protocol** (for example Wi-Fi 5 or Wi-Fi 6), **Security type** (for example WPA2-Personal) and **Network band** (2.4, 5 or 6 GHz). The exact wording can change with Windows updates."],
       mac:["Hold [[kbd:Option]] and click the Wi-Fi icon in the menu bar.","Under your network, read **PHY Mode** (the Wi-Fi standard), **Channel** (which shows 2.4, 5 or 6 GHz) and **Security**."],
       chromeos:["Open **Settings → Network → Wi-Fi** and select your network.","Some ChromeOS versions show the security type and frequency in the network details; others don’t. If yours doesn’t, check the router’s app instead."],
       phone:["Android: **Settings → Network & internet → Internet**, tap the settings icon next to your network, and look for **Frequency** and **Security** (sometimes under **Advanced**). Names vary by phone maker.","iPhone: **Settings → Wi-Fi**, then tap ⓘ next to your network. iPhone doesn’t show the band, but it warns **Weak Security** if the network uses an old method such as WEP or WPA."]
     }, write:"Band, generation (if shown) and security name"},
     {t:"Keep your five checks where you can find them (works on a phone, about 5 minutes)", how:["Put the note and router photo from Your turn 3 in one place, such as a note in your phone’s notes app titled **Internet down**.","Add the ISP’s status page link from Lesson 4’s Apply task.","If others live with you, share the note with them."], write:"Where you saved your “Internet down” note"}
   ], proof:"You know which band and security your device uses, where your Wi-Fi is weak, and you have a written plan for the day nothing loads."},
   read:[
     {book:"wss", where:"Background reading: Section 1.2 “Computer Hardware and Networks”, subsection “Network Hardware” (routers and switches; the book doesn’t cover Wi-Fi bands)"}
   ]
  },
  /* ===================== LESSON 6 · Securing your home router (new id l8) ===================== */
  {id:"t1u4-l8", title:"Securing your home router", minutes:70,
   hook:{q:"Your home router has two different passwords. Which one protects its settings?", options:["The Wi-Fi password you give to visitors","The admin password, used to sign in to the router’s settings","Your email password","Routers don’t have settings passwords"], answer:1, reveal:"**The admin password.** The Wi-Fi password lets devices join the network. The admin password lets someone change the router itself, and on many routers it is still the factory default. This lesson goes through the short list of settings that official guidance agrees on, and how to change them without locking yourself out."},
   goals:[
     "Tell the Wi-Fi password from the router’s admin password, and sign in to the router safely",
     "Choose a Wi-Fi security setting from the names on a settings page",
     "Explain what firmware updates, remote management, WPS and UPnP are, and which to turn off",
     "Decide which devices belong on a guest network"
   ],
   learn:[
    {h:"Getting into your router’s settings", body:[
      {lead:"Your router is the front door of your home network. It is a small computer with its own software, and it needs looking after like one."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. Your turn 1, 2 and 3 **work on a phone**. Changing real settings needs access to your router, or the person who manages it.",
      "A router has **two** passwords. The **Wi-Fi password** (also called the passphrase or network key) lets devices join your network. The **admin password** lets someone sign in to the router’s settings and change anything, including where your device looks up names (Lesson 4). This lesson draws on CISA’s guide to securing home Wi-Fi, the US National Security Agency’s (NSA) advice for home networks, and Apple’s recommended router settings. CISA is the US government’s agency for computer security.",
      "There are two ways into the settings:",
      {list:[
        "**The router’s app**, if your ISP or the router maker has one. Many newer routers use only an app.",
        "**A settings page in your browser.** While you are on your home Wi-Fi, type the router’s address into the browser’s address bar. It is the **Router** or **Gateway** address you found in Lesson 3, often `192.168.0.1` or `192.168.1.1`. The label on the router usually shows this address too. Your browser may say **Not secure** or **Your connection is not private** for this page. For your own router’s page on your home Wi-Fi, that is normal, so you can go on (on the warning page, tap **Advanced**, then the link to continue). Never do this for a website out on the internet."
      ]},
      "The first time, you sign in with the details printed on the router’s label (or in its manual or app). Before you change anything, know these three things:",
      {warn:"(1) A new Wi-Fi name, Wi-Fi password or security setting **disconnects every device** at once. You then rejoin each device with the new details, so do it when you have time. (2) **Write down a new admin password before you save it**, for example in your password manager. If you lose it, the only way back in is a factory reset, which wipes every setting. (3) If you rent the router from your ISP or someone else manages it, ask them before you change anything."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Find how your router is managed. Look at the label on the router (or ask whoever manages it) and write down:",
      {ol:[
        "The router’s maker and model, or the ISP that supplied it.",
        "How you sign in: an app name, or an address such as `192.168.1.1`.",
        "Whether the label shows a default admin password. If it does, assume it is still in use until you check."
      ]},
      "**If you can’t reach the router** (you rent, or a family member manages it), write down who manages it. Your proof for this lesson can be asking them three questions: Is the admin password changed from the default? Is the security WPA3 or WPA2? Does the router update itself?"
    ]},
    {h:"Wi-Fi security names: fine or replace", body:[
      "On the settings page, the Wi-Fi security setting may be called **Security**, **Security mode** or **Authentication**. It offers a list of names. Here is what they mean:",
      {table:[
        ["Name on the settings page","What to do"],
        ["[[wpa3|WPA3 Personal]] (sometimes WPA3-SAE)","Best. Use it if all your devices support it."],
        ["WPA2/WPA3 Personal (mixed or transition mode)","Fine. Newer devices use WPA3; older ones use WPA2."],
        ["WPA2 Personal with AES","Acceptable if nothing better is offered."],
        ["WPA2 with TKIP, WPA, or WEP","Replace. These are old and weak."],
        ["Open, or None","Replace. Anyone nearby can join and see what is not encrypted."]
      ]},
      "If your router offers nothing better than the “replace” rows, ask your ISP for a newer router, or replace it.",
      "The Wi-Fi password matters as much as the setting. Long beats complicated. A **passphrase** of several unrelated words is long and still easy to type. CISA suggests at least 16 characters; the NSA suggests at least 20.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Count the characters in a passphrase with Python. `len( )` counts the characters in a piece of text, and text goes inside quotes. Type this in the Python Lab and press **▶ Run**:",
      {code:"print(len(\"maple-river-cloud-ticket\"))", lang:"py", label:"Count the characters", pylab:"pl-hello"},
      "Use the Lab’s own `\"` key above the keyboard. Some phone keyboards turn `\"` into curly quotes (“ ”), which Python can’t read.",
      {list:[
        "First, count by hand: letters plus hyphens. Then run it and compare.",
        "Is it long enough for CISA? For the NSA?",
        "Now make up a different four-word example (not a password you really use) and count it the same way."
      ]},
      "Write your answers down. They are on the next card."
    ]},
    {h:"Updates, and features to turn off", body:[
      {ex:"Output: 24\nmaple (5) + river (5) + cloud (5) + ticket (6) = 21 letters, plus 3 hyphens = 24.\n24 is more than 16 (CISA) and more than 20 (the NSA), so it is long enough for both.", label:"Check your answer: Your turn 2", mono:true},
      "If you got `NameError` or `SyntaxError`, check the quotes: they must be straight quotes, one at each end of the text.",
      "**Turn on automatic updates.** The router’s own software is called [[firmware]]. Makers send updates that fix known security holes. Turn on automatic firmware updates, or check for updates now and then. The NSA advises replacing a router when its maker stops sending updates. This is called **end of life**.",
      "**Turn off what you don’t use.** Three features are useful for some people but risky to leave on:",
      {table:[
        ["Feature","What it does","Advice"],
        ["Remote management","Lets someone change the router’s settings over the internet, from outside your home","Off, unless you know you need it"],
        ["WPS (Wi-Fi Protected Setup)","Lets a device join by pressing a button or typing a short PIN","Off: CISA says it makes it easier for someone to get in without permission"],
        ["UPnP (Universal Plug and Play)","Lets gadgets open a door from the internet into your network without asking you","Off, after your games and smart devices are set up"]
      ]},
      "Your router also has a **firewall**: it blocks connections that start on the internet and that no device inside your home asked for. Leave it on. Remote management and UPnP make holes in this wall, which is why they are on the “off” list."
    ]},
    {h:"The network name and the guest network", body:[
      "**Change the network name** (the SSID) from the default. Don’t put personal details in it, such as your surname or apartment number: everyone nearby can see it.",
      {warn:"Hiding the network name is not real protection. Apple and the NSA both say it doesn’t stop anyone finding the network. The password and WPA3 or WPA2 security are what protect it."},
      "**Use a guest network** with its own password. Devices on it can reach the internet, but not the devices on your main network. Use it for visitors, and for smart gadgets that only need the internet, such as smart bulbs, plugs and cameras. If one of those gadgets is attacked, it can’t reach your laptop or phone.",
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-gold" x="90" y="10" width="160" height="50" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Home router</text><text class="s" x="170" y="50" text-anchor="middle">one box, two networks</text><path class="d-ink" d="M130 60 L88 96" stroke-width="2"/><path class="d-ink" d="M210 60 L252 96" stroke-width="2"/><rect class="d-lup" x="8" y="96" width="150" height="176" rx="10" stroke-width="2"/><text x="83" y="118" text-anchor="middle">Main network</text><text class="s" x="83" y="146" text-anchor="middle">laptop</text><text class="s" x="83" y="168" text-anchor="middle">phones</text><text class="s" x="83" y="190" text-anchor="middle">printer</text><text class="s" x="83" y="212" text-anchor="middle">TV you cast to</text><text class="s" x="83" y="244" text-anchor="middle">can reach each other</text><rect class="d-sage" x="182" y="96" width="150" height="176" rx="10" stroke-width="2"/><text x="257" y="118" text-anchor="middle">Guest network</text><text class="s" x="257" y="146" text-anchor="middle">visitors’ phones</text><text class="s" x="257" y="168" text-anchor="middle">smart bulbs</text><text class="s" x="257" y="190" text-anchor="middle">smart plugs</text><text class="s" x="257" y="212" text-anchor="middle">cameras</text><text class="s" x="257" y="244" text-anchor="middle">internet only</text><path class="d-ink" d="M170 100 L170 270" stroke-width="3" stroke-dasharray="6 5"/><text class="s" x="170" y="296" text-anchor="middle">The dashed wall: guest devices</text><text class="s" x="170" y="314" text-anchor="middle">can’t reach the main network.</text></svg>', alt:"One home router makes two networks. The main network holds a laptop, phones, a printer and a TV you cast to; these can reach each other. The guest network holds visitors’ phones, smart bulbs, smart plugs and cameras; these get internet only. A dashed wall between them shows that guest devices can’t reach the main network.", cap:"A guest network keeps visitors and simple gadgets away from your own devices. More in {{router-security}}."},
      {tip:"Keep a printer, or a TV you send videos to from your phone, on the **main** network. Your phone and laptop need to reach them, and the guest network would block that."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "List five devices in your home that use Wi-Fi. Next to each one, write **main** or **guest**, and why.",
      "**Check yourself:** your own phones and laptops go on **main**. Anything your phone or laptop needs to reach, such as a printer or a TV you cast to, goes on **main** too. Gadgets that only talk to their maker’s app over the internet (bulbs, plugs, many cameras) and visitors go on **guest**. If your router has no guest network, write that down: it is a good question for whoever manages it."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“My router is secure out of the box.”** Default admin passwords and old firmware are common weak points. A few minutes of changes fixes most of them.",
        "**“A strong Wi-Fi password is enough.”** Anyone already on your network, or a hacked gadget, could still use a default admin password.",
        "**“Hiding the network name keeps people out.”** It doesn’t. Security comes from WPA3 or WPA2 and a long passphrase.",
        "**“Everything should go on the guest network.”** Only devices that need nothing except the internet."
      ]},
      {key:"Change the admin password, use WPA3 or WPA2 with a long passphrase, keep updates on, turn off what you don’t use, and give simple gadgets the guest network."}
    ]}
   ],
   try:[
    {id:"t1u4-l8-x2", after:0, type:"mcq", q:"Amara changes her home Wi-Fi password in the router’s app and saves it. What happens next?", options:[
      {t:"Every device on the Wi-Fi disconnects, and each must rejoin with the new password", ok:true, why:"Right. Devices only know the old password, so they drop off at once. She should pick a time when she can rejoin her phone, laptop, TV and any gadgets."},
      {t:"Nothing changes until she restarts each device", why:"The router uses the new password as soon as it is saved, so devices drop off at once."},
      {t:"Only new devices need the new password; old ones stay connected forever", why:"Devices that are already connected also need the new password, because the old one no longer works."},
      {t:"Her admin password changes to the same new password", why:"The Wi-Fi password and the admin password are separate. Changing one doesn’t change the other."}
    ]},
    {id:"t1u4-l8-x1", after:2, type:"sort", q:"Kenji opens his router’s security list. Sort each name: fine to use, or replace?", buckets:["Fine to use","Replace"], items:[
      {t:"WPA3 Personal", b:0, why:"The current, strongest setting for home Wi-Fi."},
      {t:"WPA2/WPA3 Personal (transition mode)", b:0, why:"Newer devices use WPA3; older ones can still join with WPA2."},
      {t:"WPA2 Personal (AES)", b:0, why:"Older, but still acceptable when nothing better is offered."},
      {t:"WEP", b:1, why:"Broken many years ago; it can be cracked quickly."},
      {t:"WPA2 with TKIP", b:1, why:"TKIP is the old, weak method. Use AES or WPA3 instead."},
      {t:"Open (no password)", b:1, why:"Anyone nearby can join, and nothing is encrypted by the Wi-Fi."}
    ]},
    {id:"t1u4-l3-x3", after:3, type:"sort", q:"Hana is setting up her new router. Which actions improve its security?", buckets:["Improves security","Doesn’t help, or makes it worse"], items:[
      {t:"Changing the admin password from the default", b:0, why:"Default admin passwords can be public. CISA puts changing it first."},
      {t:"Choosing WPA3 Personal (or WPA2/WPA3 mixed mode)", b:0, why:"WPA3 is the current, strongest Wi-Fi security; mixed mode lets older devices connect."},
      {t:"Turning on automatic firmware updates", b:0, why:"Updates fix known flaws in the router’s own software."},
      {t:"Putting her smart bulbs and smart plugs on the guest network", b:0, why:"They only need the internet. If one is attacked, it can’t reach her laptop or phone."},
      {t:"Choosing WEP so a very old printer can connect", b:1, why:"WEP is broken and easy to crack. Replace or work around the old device instead."},
      {t:"Hiding the network name and relying on that for protection", b:1, why:"Hidden networks can still be found. Apple and the NSA say it adds no real security."},
      {t:"Leaving remote management switched on in case she needs it", b:1, why:"It lets the router be changed over the internet. CISA and the NSA advise turning it off."}
    ]},
    {id:"t1u4-l3-x7", after:3, type:"spot", q:"Here is a summary of Sione’s router settings. Tap every setting that should be changed.", ask:"should be changed", parts:[
      "Network name: ", {t:"Sione-Apt-4B", flag:true, why:"CISA advises against personal information in the network name. It tells everyone nearby whose network it is and where."},
      "\nBands: ", {t:"2.4 GHz and 5 GHz, same name", flag:false, why:"One name for all bands is what Apple and Google recommend. Devices choose the best band."},
      "\nWi-Fi security: ", {t:"WPA2/WPA3 Personal", flag:false, why:"Mixed mode is fine: WPA3 for devices that support it, WPA2 for older ones."},
      "\nWi-Fi password: ", {t:"12345678", flag:true, why:"A short, common password can be guessed quickly. Use a long passphrase of several random words."},
      "\nAdmin password: ", {t:"admin (default)", flag:true, why:"Default admin passwords are often published. Anyone on the network could change his settings."},
      "\nFirmware: ", {t:"last updated 4 years ago, automatic updates off", flag:true, why:"Old firmware has known flaws. Turn on automatic updates, or replace the router if it no longer gets them."},
      "\nRemote management: ", {t:"On", flag:true, why:"This lets the settings be changed over the internet. Turn it off unless there’s a specific need."},
      "\nGuest network: ", {t:"On, separate password", flag:false, why:"Good practice: visitors and simple smart gadgets stay off the main network."}
    ], why:"Five quick changes fix this router: name, Wi-Fi passphrase, admin password, updates and remote management."}
   ],
   apply:{intro:"Check your own router against the list. If you rent it or someone else manages it, ask them instead of changing anything yourself.", tasks:[
     {t:"Check your router against the list (works on a phone with the router’s app or browser, about 25 minutes)", how:["On your home Wi-Fi, open the router’s app, or type its address (from Lesson 3, such as `192.168.1.1`) into your browser’s address bar. A **Not secure** warning is normal for your own router’s page.","Sign in with the details on the router’s label. If the admin password is still the default, write a new long one in your password manager **first**, then change it and save.","Check the Wi-Fi security is **WPA3**, **WPA2/WPA3** or **WPA2 (AES)**, and the Wi-Fi password is a long passphrase. If you change either one, rejoin each device afterwards.","Turn on automatic firmware updates, or check for an update now.","Turn off **remote management**, **WPS** and **UPnP** if you don’t need them. Turn on a **guest network** for visitors and simple gadgets.","Look at the list of connected devices (often called **Connected devices**, **Clients** or **Device list**). Match each name to your own devices: your phone’s name is in its settings (iPhone: **Settings → General → About → Name**; Android: **Settings → About phone**). Smart TVs, speakers and printers often show the maker’s name. If you are not sure, turn off one device’s Wi-Fi and see which entry disappears. If a device is still unknown, change the Wi-Fi password and rejoin your own devices."]},
     {t:"If someone else manages the router (works on a phone, about 5 minutes)", how:["Send the person who manages it (your landlord, ISP or a family member) three questions: Has the admin password been changed from the default? Is the Wi-Fi security WPA3 or WPA2 with AES? Does the router get firmware updates automatically?","Write down their answers."], write:"The three answers, or what you changed"}
   ], proof:"Your router has a non-default admin password that you have saved, current Wi-Fi security, and updates turned on. Or you have asked whoever manages it the three questions and written down the answers."},
   read:[
     {book:"wss", where:"Background reading: Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology” (the book doesn’t cover router settings; the Codex entry on securing a home router lists the official guides)"}
   ]
  },
  /* ===================== LESSON 7 · How the web works (id l4) ===================== */
  {id:"t1u4-l4", title:"How the web works: requests and responses", minutes:75,
   hook:{q:"You open one news article in your browser. Roughly how many separate files does the browser fetch to show it?", options:["Just one: the page itself","Two: the text and the pictures","Often dozens","None: the page is already on your device"], answer:2, reveal:"**Often dozens.** The browser first asks a web server for the page’s main file, written in HTML. That file lists the images, styles and scripts the page needs, and the browser asks for each one. In this lesson you follow that conversation, and you write a tiny HTML page in the Web Lab to see what a browser does with it."},
   goals:[
     "Explain the roles of a browser, a website and a web server",
     "Describe the requests and responses behind every page you open",
     "Write two lines of HTML and see the browser draw them",
     "Read common status codes such as 200, 404 and 503"
   ],
   learn:[
    {h:"Browsers, websites and servers", body:[
      {lead:"Every time you open a web page, two computers have a short, very fast conversation."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. Your turn 1 and 2 **work on a phone**. Your turn 3 works on Android phones and computers, but not on iPhones; there is another route for iPhone.",
      "A [[web-browser|web browser]] is the app you use to open web pages, such as Chrome, Edge, Safari, Firefox or Samsung Internet. Its job is to ask for pages, and to turn what comes back into something you can read, tap and scroll.",
      "A [[website]] is a set of pages and files under one domain name, such as `example.org`. Those files are stored on a [[web-server|web server]]: a computer, usually in a data center (Lesson 2), running software that waits for requests and answers them. A big website may use thousands of servers, but to your browser it behaves like one.",
      "This arrangement is called **client and server**. Your browser is the **client**: it asks. The server serves: it answers. Most apps work the same way. When a weather app shows today’s forecast, it has asked a server for it.",
      {table:[
        ["Word","Plain meaning","Example"],
        ["Browser","The app that asks for and shows pages","Firefox on Lucía’s laptop"],
        ["Website","Pages and files under one domain","`example.org`"],
        ["Web page","One page on a website, with its own address","`example.org/menu`"],
        ["Web server","The computer that stores the files and answers requests","A server in a data center"]
      ]}
    ]},
    {h:"Requests and responses", body:[
      "The conversation follows rules called [[http|HTTP]] (Hypertext Transfer Protocol). The browser sends a **request**; the server sends back a **response**. This is what happens when Lucía types `example.org/menu` and presses Go:",
      {ol:[
        "**Find the server.** The browser looks up `example.org` with DNS (Lesson 4) to get its IP address, unless the answer is cached.",
        "**Connect securely.** It connects to the server. With HTTPS, the two agree on encryption first, so nobody in between can read what follows.",
        "**Request.** The browser sends a request such as `GET /menu`, which means “please send me the page called /menu”. Extra details, called **headers**, go with it: which browser it is and which languages it prefers.",
        "**Response.** The server replies with a **status code** (such as `200 OK`, meaning success), more headers, and the page’s main file, written in **HTML**.",
        "**More requests.** The HTML names other files: images, style sheets (which set colors and layout), scripts (which add behavior) and fonts. The browser requests each one. A modern page often needs dozens.",
        "**Draw the page.** As the files arrive, the browser puts them together and shows the page."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="u4a6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="6" y="8" width="110" height="40" rx="8" stroke-width="2"/><text x="61" y="33" text-anchor="middle">Browser</text><rect class="d-sage" x="224" y="8" width="110" height="40" rx="8" stroke-width="2"/><text x="279" y="33" text-anchor="middle">Web server</text><path class="d-ink" d="M61 48 L61 290" stroke-width="1" stroke-dasharray="4 4"/><path class="d-ink" d="M279 48 L279 290" stroke-width="1" stroke-dasharray="4 4"/><text x="170" y="74" text-anchor="middle">1. Request: GET /menu</text><path class="d-ink" d="M63 84 L275 84" stroke-width="2" marker-end="url(#u4a6)"/><text class="s" x="170" y="100" text-anchor="middle">“please send the menu page”</text><text x="170" y="132" text-anchor="middle">2. Response: 200 OK</text><path class="d-ink" d="M277 142 L65 142" stroke-width="2" marker-end="url(#u4a6)"/><text class="s" x="170" y="158" text-anchor="middle">the page’s HTML</text><text x="170" y="190" text-anchor="middle">3. GET logo, styles, scripts</text><path class="d-ink" d="M63 200 L275 200" stroke-width="2" marker-end="url(#u4a6)"/><text class="s" x="170" y="216" text-anchor="middle">one request for each file</text><text x="170" y="248" text-anchor="middle">4. 200 OK + the files</text><path class="d-ink" d="M277 258 L65 258" stroke-width="2" marker-end="url(#u4a6)"/><text class="s" x="170" y="274" text-anchor="middle">a response for each file</text><text class="s" x="170" y="314" text-anchor="middle">Then the browser draws the page.</text></svg>', alt:"A browser and a web server exchange messages. Step 1: the browser requests GET /menu. Step 2: the server responds 200 OK with the page’s HTML. Step 3: the browser requests the logo, styles and scripts, one request for each file. Step 4: the server sends 200 OK and the files. Then the browser draws the page.", cap:"Requests and responses. One page usually means many of them. More in {{how-the-web-works}}."}
    ]},
    {h:"What the server sends: HTML", body:[
      "**HTML** (HyperText Markup Language) is plain text with **tags** in angle brackets. Tags tell the browser what each part of the text is. `<h1>` starts a main heading and `</h1>` ends it; the slash means “end”. `<p>` starts a paragraph and `</p>` ends it. The browser reads the tags and draws the page. You can see this happen in the **Web Lab**, which shows a live preview of any HTML you type, even on a phone.",
      {code:"<h1>My first page</h1>\n<p>A server sent this text, and my browser drew it.</p>", lang:"html", label:"Two lines of HTML", weblab:"wl-first-page"},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {ol:[
        "Tap **Try in Web Lab** above the code. The Lab opens the challenge **Your first page**. You use it here as a **scratch page**, a place to try any HTML.",
        "Delete what is in the editor. Type the two lines. The `<`, `>` and `/` keys are on the Lab’s key row above your keyboard. Press **Enter** at the end of line 1.",
        "Watch the **Preview** box. It updates as you type. You don’t need to press **Check**. On a phone, scroll down to see it.",
        "To come back to this card, use your browser’s **Back** button (or swipe back)."
      ]},
      "**What you should see:** “My first page” in large, bold letters, and under it the sentence in normal text. The tags don’t appear: the browser used them as instructions.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Stay in the Web Lab. Delete only `</h1>` from the end of line 1, so the heading is never closed. Before you look at the Preview, predict what will happen to the sentence on line 2. Then look, write down what you see, and put `</h1>` back.",
      "The answer is on the next card. (The Lab may also show a warning about a tag that was never closed. That warning is correct.)"
    ]},
    {h:"Status codes: the server’s short answer", body:[
      {ex:"Without </h1>, the browser thinks the heading is still going. So the sentence is drawn inside the heading: also large and bold. The browser follows the tags exactly, even when they are wrong. Putting </h1> back fixes it.", label:"Check your answer: Your turn 2", mono:true},
      {h:"Your turn 3 · Android or computer · about 5 minutes"},
      "See the HTML a real server sends. In Chrome on **Android**, type `view-source:https://example.org` in the address bar. On a **computer**, open `example.org` and press [[kbd:Ctrl]] + [[kbd:U]] (Mac: [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:U]]). On an **iPhone**, this view isn’t available: look again at your Web Lab page instead.",
      "**What you should see:** the page’s HTML as text. Find `<h1>Example Domain</h1>`: the same kind of tag you typed.",
      "Every response starts with a **status code**: three digits that sum up the answer. You meet some of them as error pages:",
      {table:[
        ["Code","Meaning","What you might see"],
        ["`200`","OK: this is what you asked for","The page, normally"],
        ["`301`","Moved permanently","Your browser goes to the new address by itself"],
        ["`403`","Forbidden","“Access denied”: you aren’t allowed to see it"],
        ["`404`","Not found","The page doesn’t exist (an old link, or a typo)"],
        ["`500`","Server error","Something broke on the website’s side"],
        ["`503`","Service unavailable","The site is overloaded or down for repairs, usually for a short time"]
      ]},
      {tip:"Codes starting with 4 usually mean a problem with the request: a wrong address, or no permission. Codes starting with 5 mean a problem at the server. A 5xx error is the website’s problem, not yours: wait and try again later."},
      "A 404 also proves something useful: your connection works. The server was reached, and it answered. Compare that with a DNS error (Lesson 4), where no server was reached at all."
    ]},
    {h:"HTTP and HTTPS", body:[
      "Plain HTTP sends requests and responses as readable text, so anyone on the network path could read or change them. [[https|HTTPS]] is the same conversation inside an encrypted connection. Unit 3 explained what that protects on public Wi-Fi (see {{public-wifi-https}}).",
      "Today almost all websites use HTTPS, and browsers warn **Not secure** when one doesn’t. Remember the point from Unit 3: the padlock means the connection is private, **not** that the site is honest. A scam site can have a padlock too.",
      {h:"Common misconceptions"},
      {list:[
        "**“A web page is one file.”** It is usually dozens: HTML, images, styles, scripts and fonts, each requested separately.",
        "**“A 404 means my internet is broken.”** It means the server answered: that page doesn’t exist.",
        "**“The padlock means the site is safe.”** It means the connection is encrypted. The site itself can still be a scam.",
        "**“Only websites use requests and responses.”** Most apps ask servers for data the same way, even when you never see a web address."
      ]},
      {key:"A browser asks; a server answers with a status code and files. HTML tags tell the browser what to draw."}
    ]}
   ],
   try:[
    {id:"t1u4-l4-x9", after:0, type:"mcq", q:"Mei opens a recipe website on her phone. In the client-and-server picture, which is the client?", options:[
      {t:"The browser on Mei’s phone", ok:true, why:"Right. The client is the side that asks. Her browser requests the page."},
      {t:"The computer in a data center that stores the recipe pages", why:"That is the web server. It answers requests; it doesn’t make them."},
      {t:"Her home router", why:"The router passes packets along. It isn’t either end of the conversation."},
      {t:"The recipe website’s domain name", why:"A domain name is just a name, which DNS turns into the server’s address. It isn’t a computer."}
    ]},
    {id:"t1u4-l4-x1", after:1, type:"order", q:"Mei types `example.org/timetable` and presses Go. Put what happens in order.", items:[
      {t:"The browser finds example.org’s IP address using DNS (or its cache).", why:"Nothing can be sent until the browser knows where the server is."},
      {t:"It connects to the server and sets up HTTPS encryption.", why:"The secure connection comes before any page content is exchanged."},
      {t:"It sends an HTTP request: GET /timetable.", why:"The request asks for one specific page."},
      {t:"The server responds with 200 OK and the page’s HTML.", why:"The status code says it worked; the HTML is the page’s main file."},
      {t:"The browser requests the images, styles and scripts the HTML mentions.", why:"Each extra file is its own request."},
      {t:"The browser draws the finished page on screen.", why:"Drawing happens as the files arrive, and finishes once they’re all in."}
    ]},
    {id:"t1u4-l4-x2", after:3, type:"match", q:"Match each HTTP status code to what it means for you.", pairs:[
      ["200","Everything worked: this is the page","200 OK is the normal, successful response."],
      ["301","The page has moved; your browser follows to the new address","A permanent redirect. You usually don’t notice it."],
      ["404","The page doesn’t exist: a broken link or a typo","The server is fine and answered; that particular page isn’t there."],
      ["403","You’re not allowed to see this","Forbidden: the server understood but refuses, because you don’t have permission to see that page."],
      ["503","The site is overloaded or under maintenance; try later","A 5xx code is a problem on the server’s side, usually temporary."]
    ]},
    {id:"t1u4-l4-x10", after:3, type:"sort", q:"Whose problem is it? Sort each error by where the problem most likely is.", buckets:["The request (address or permission)","The website’s server"], items:[
      {t:"404 Not Found after Priya clicks a link in an old email", b:0, why:"A 4xx code: the page at that address doesn’t exist. The link is out of date."},
      {t:"403 Forbidden on a staff-only page Tomás opened by mistake", b:0, why:"A 4xx code: he doesn’t have permission for that page."},
      {t:"500 Internal Server Error when Ana presses Pay", b:1, why:"A 5xx code: something broke on the shop’s server."},
      {t:"503 Service Unavailable on concert-ticket day", b:1, why:"A 5xx code: the server is overloaded. Waiting and trying again is the fix."}
    ]}
   ],
   apply:{intro:"Watch the web’s requests and responses in your own browser.", tasks:[
     {t:"Meet a 404 page (works on a phone, about 3 minutes)", how:["Open a website you use often.","In the address bar, type the site’s name followed by `/this-page-does-not-exist`, for example `example.org/this-page-does-not-exist`, and open it.","Most sites show a page with **404** or **Page not found**. Some show their own friendly message instead."], write:"The site you tried and what its 404 page said"},
     {t:"Write a page about yourself in the Web Lab (works on a phone, about 8 minutes)", how:["Open the Web Lab’s **Your first page** challenge again, as a scratch page.","Write one `<h1>` heading with your first name, and two `<p>` paragraphs: one about what you are learning, one about why.","Check that every tag you open is closed with the same tag and a slash."], write:"Your three lines of HTML"}
   ], proof:"You can explain what happens between pressing Go and seeing a page, you have written HTML that a browser drew, and you can say whose problem a 404 or a 503 is."},
   read:[
     {book:"wss", where:"Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”, subsection “Using the Internet” (browsers)"},
     {book:"ics", where:"Section 11.1 “Modern Web Applications Architectures”, opening and “Server-Side Rendering and MVC Patterns” (HTTP requests and responses between browsers and web servers)"}
   ]
  },
  /* ===================== LESSON 8 · Cookies, cache and private windows (new id l9) ===================== */
  {id:"t1u4-l9", title:"Cookies, the cache and private windows", minutes:70,
   hook:{q:"A website looks broken on your laptop but fine on your phone. Which is the gentlest first fix?", options:["Delete everything in the browser, for all time","Reload the page with fresh files, or clear only the saved copies of files","Reinstall the browser","Restart the router"], answer:1, reveal:"**Get fresh copies of the files.** Your browser keeps copies of website files in its **cache**, and an old copy can break a new page. Clearing only those copies doesn’t sign you out. This lesson explains the cache and cookies, what clearing each one does, and what a private window does and doesn’t hide."},
   goals:[
     "Explain cookies in plain terms, and why deleting them signs you out",
     "Explain the browser cache, and fix a misbehaving page without losing sign-ins",
     "Use extensions and tabs sensibly",
     "Say what a private window does and doesn’t hide"
   ],
   learn:[
    {h:"Cookies: the site’s ticket", body:[
      {lead:"HTTP has no memory. Each request reaches the server on its own, as if from a stranger. So how does a shop remember your cart?"},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. Everything **works on a phone**.",
      "A [[cookie]] is a small piece of text that a website asks your browser to store. Your browser sends it back with every later request to the same site. Think of a coat-check ticket: the site gives you a numbered ticket, you show it each time you come back, and the site finds your coat. Here, the coat is your cart, your sign-in or your settings.",
      {table:[
        ["What cookies do","Example"],
        ["Keep you signed in","You don’t type your password on every page"],
        ["Remember a cart","Items stay in your cart while you browse"],
        ["Remember choices","Language, dark mode, region"],
        ["Measure and track","Counting visits; some cookies follow you across sites for advertising"]
      ]},
      "Some cookies last only until you close the browser (**session cookies**). Others are kept for days or years (**persistent cookies**). Cookies from the site you are visiting are **first-party**. Cookies from other companies whose content is on the page, often advertisers, are **third-party cookies**. Safari and Firefox limit third-party cookies by default; Chrome still allows them unless you change its settings. Unit 5 covers the privacy side.",
      {key:"A cookie is the site’s ticket, stored in your browser. Delete it, and the site forgets you: you are signed out and your choices are reset."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "See which sites have stored data in your browser.",
      {list:[
        "**Chrome on Android:** open a site you use, tap the icon at the left end of the address bar, then **Cookies and site data** (wording varies).",
        "**Safari on iPhone:** **Settings → Apps → Safari → Advanced → Website Data**. (Older iOS: **Settings → Safari → Advanced**.)",
        "**Chrome or Edge on a computer:** open a site, select the icon at the left end of the address bar, then **Cookies and site data**."
      ]},
      "**What you should see:** the site (or a list of sites) with stored data, often including sites you don’t remember visiting. Those usually come from content on other pages, such as ads. Don’t delete anything yet."
    ]},
    {h:"The cache: saved copies of files", body:[
      "The browser [[cache]] is a store of copies of files from sites you have visited: logos, images, style sheets and scripts. Next time, the browser can use its copy instead of downloading the file again, so pages load faster and use less data.",
      {fig:'<svg viewBox="0 0 340 420"><defs><marker id="u4a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="6" y="8" width="110" height="40" rx="8" stroke-width="2"/><text x="61" y="33" text-anchor="middle">Browser</text><rect class="d-sage" x="224" y="8" width="110" height="40" rx="8" stroke-width="2"/><text x="279" y="33" text-anchor="middle">Web server</text><path class="d-ink" d="M61 48 L61 414" stroke-width="1" stroke-dasharray="4 4"/><path class="d-ink" d="M279 48 L279 414" stroke-width="1" stroke-dasharray="4 4"/><text x="170" y="72" text-anchor="middle">1. Request: GET /menu</text><path class="d-ink" d="M63 82 L275 82" stroke-width="2" marker-end="url(#u4a4)"/><text class="s" x="170" y="98" text-anchor="middle">“please send the menu page”</text><text x="170" y="128" text-anchor="middle">2. Response: 200 OK</text><path class="d-ink" d="M277 138 L65 138" stroke-width="2" marker-end="url(#u4a4)"/><text class="s" x="170" y="154" text-anchor="middle">HTML + Set-Cookie: lang=es</text><text x="170" y="184" text-anchor="middle">3. GET logo, styles, scripts</text><path class="d-ink" d="M63 194 L275 194" stroke-width="2" marker-end="url(#u4a4)"/><text class="s" x="170" y="210" text-anchor="middle">one page needs many files</text><text x="170" y="240" text-anchor="middle">4. 200 OK + the files</text><path class="d-ink" d="M277 250 L65 250" stroke-width="2" marker-end="url(#u4a4)"/><text class="s" x="170" y="266" text-anchor="middle">browser keeps copies in its cache</text><text class="s" x="170" y="296" text-anchor="middle">… the next visit …</text><text x="170" y="322" text-anchor="middle">5. GET /menu + Cookie: lang=es</text><path class="d-ink" d="M63 332 L275 332" stroke-width="2" marker-end="url(#u4a4)"/><text class="s" x="170" y="348" text-anchor="middle">logo and styles come from the cache</text><text x="170" y="378" text-anchor="middle">6. 200 OK: menu in Spanish</text><path class="d-ink" d="M277 388 L65 388" stroke-width="2" marker-end="url(#u4a4)"/><text class="s" x="170" y="404" text-anchor="middle">fewer files to download</text></svg>', alt:"A browser and a web server exchange messages. Step 1: the browser requests GET /menu. Step 2: the server responds 200 OK with HTML and sets a cookie lang=es. Step 3: the browser requests the logo, styles and scripts. Step 4: the server sends them, and the browser keeps copies in its cache. On the next visit, Step 5: the browser requests /menu and sends the cookie lang=es, using the cached logo and styles. Step 6: the server replies with the menu in Spanish.", cap:"The cookie remembers a choice; the cache saves downloading files again. More in {{cookies-cache}}."},
      "Usually the cache helps and you never notice it. Sometimes it goes wrong. A site changes its design, but your browser keeps using an old style sheet with the new page, and the layout breaks. Or a damaged file in the cache makes a page fail to load. Other people see the site fine; you don’t.",
      {table:[
        ["If you clear…","You lose","You keep"],
        ["Cached images and files","Saved copies of site files; pages load a little slower at first","Sign-ins, settings, history"],
        ["Cookies and site data","Sign-ins and site choices","Saved passwords (in your password manager), bookmarks"],
        ["Browsing history","The list of pages you visited","Everything else, unless you tick more boxes"]
      ]}
    ]},
    {h:"Fixing a misbehaving page", body:[
      "Start with the gentlest fix, and clear more only if you need to. Clear for **one site** and a **short time range** if you can.",
      {ex:"Kenji’s online banking page looks scrambled after the bank changed its design, and the Log in button does nothing. On his phone, the site works.\nStep 1: Reload with fresh files (a hard refresh). On a Windows computer or Chromebook, press Ctrl + Shift + R. On a Mac, press Cmd + Shift + R in Chrome, Edge or Firefox.\nStep 2: Still broken? Clear only **Cached images and files**. This doesn’t sign him out.\nStep 3: Only if that fails, clear that one site’s **cookies and site data** too. He will need to sign in again.", label:"Worked example: an old copy in the cache"},
      "Phones have no hard refresh key. The phone routes:",
      {list:[
        "**Chrome on Android:** **⋮ → Delete browsing data**, then tap **More options**. (Don’t tap **Delete data** on the first screen: it deletes more than the cache.) Choose a time range, tick **only Cached images and files**, then tap **Delete data**.",
        "**Safari on iPhone:** **Settings → Apps → Safari → Advanced → Website Data**. Swipe left on the problem site and tap **Delete**. This removes that one site’s cookies too, so you may need to sign in to it again. Use **Remove All Website Data** only if that doesn’t work."
      ]},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Practice the gentle fix safely.",
      {list:[
        "**Android:** in Chrome, tap **⋮ → Delete browsing data → More options**. Set the time range to **Last hour** and tick only **Cached images and files**. Tap **Delete data**.",
        "**iPhone:** in **Website Data**, find a site you are **not** signed in to (an old news or shop site). Swipe left on it and tap **Delete**."
      ]},
      "**Check:** open an app or site you were signed in to, such as your email in the browser. You should still be signed in. That shows clearing the cache (or one other site’s data) didn’t touch your other sign-ins."
    ]},
    {h:"Tabs, extensions and private windows", body:[
      "**Tabs.** Each open tab is a page your browser keeps ready, using memory ([[ram]]). Dozens of tabs can slow an older computer. Most browsers now put tabs you haven’t looked at for a while to sleep, but closing tabs is still a quick first step on a slow device (see {{task-manager}}).",
      "**Extensions.** A [[browser-extension|browser extension]] (or add-on) is a small program that adds features to your browser: a password manager, an ad blocker, a translator. Some ask to “read and change all your data on all websites”. That is powerful: a bad or hijacked extension could see everything you type into pages.",
      {list:[
        "Install extensions only from your browser’s official store, from publishers you recognize.",
        "Read the permissions before you add one. Do they match what it does?",
        "Keep few, and remove the ones you no longer use.",
        "Be careful with extensions you are pushed to install by a pop-up or a stranger."
      ]},
      "**Private windows** are called Incognito in Chrome, InPrivate in Edge and Private Browsing in Safari and Firefox. After you close them, they don’t keep your history, cookies or form entries **on that device**. They don’t hide what you do from the websites you visit, from the network you’re on, from your ISP, or from a school or employer that manages the device. And **files you download stay on the device** after you close the window.",
      {warn:"A private window is useful on a shared computer, so the next person doesn’t see your history or stay signed in to your accounts. It doesn’t make you invisible. Delete any files you downloaded before you leave."},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Count your open tabs. In Chrome on a phone, the number is in the square next to the address bar; in Safari on iPhone, tap the tabs button (two squares) and scroll. Write the number down. Close every tab you don’t need, then write the new number.",
      "**What you should have:** two numbers, the second one smaller. People often find dozens of forgotten tabs."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Cookies are viruses or spyware.”** They are small pieces of text that a site stores in your browser. Most do ordinary jobs, like keeping you signed in; some are used for tracking (Unit 5).",
        "**“Clearing the cache deletes my passwords.”** Clearing cached files doesn’t. Clearing cookies signs you out, but saved passwords stay unless you tick them too.",
        "**“Private mode hides me from everyone.”** It only stops that device keeping a record. Downloads stay.",
        "**“More extensions make the browser better.”** Each one is more code with access to your pages. Fewer is safer."
      ]},
      {key:"Cookies remember you; the cache remembers files. Clear the cache to fix pages; clear cookies to be forgotten."}
    ]}
   ],
   try:[
    {id:"t1u4-l4-x8", after:0, type:"explain", q:"Explain why clearing your browser’s cookies signs you out of websites.", size:"2–3 sentences", hint:"Does HTTP remember you between requests? Think of a coat-check ticket.", model:"HTTP has no memory. Each request reaches the server on its own, as if from a stranger. To recognize you, a site asks your browser to store a cookie. A cookie is a small piece of text, like a coat-check ticket. Your browser sends it back with every later request to that site. So the server knows it is you and that you are signed in. If you delete the cookies, the browser has no ticket to show. The site then treats you as a stranger: you are signed out and your choices are reset.", points:["Says HTTP has no memory between requests", "Says a cookie is small text the site stores in your browser", "Says the browser sends it back with each request so the site recognizes you", "Says deleting it means the site no longer knows you"]},
    {id:"t1u4-l4-x3", after:1, type:"sort", q:"Where is each thing usually kept: in the browser’s cache, or in a cookie?", buckets:["Cache (copies of files)","Cookie (a small note the site asked to store)"], items:[
      {t:"A copy of a website’s logo image", b:0, why:"Images are files; the browser keeps copies so it doesn’t need to download them again."},
      {t:"A copy of a site’s style sheet", b:0, why:"Style sheets are files that rarely change, so they’re cached."},
      {t:"Proof that Priya is signed in", b:1, why:"Sign-in is remembered by a session cookie the browser sends with each request."},
      {t:"Tomás’s choice of Spanish as the site language", b:1, why:"Choices are usually stored in a cookie so the server can fit the response to them."},
      {t:"The items in a shopping cart on a site where Ana hasn’t signed in", b:1, why:"Without an account, a cookie (or similar site storage) links the cart to her browser."},
      {t:"A copy of a script that makes a menu open", b:0, why:"Scripts are files, cached like images and styles."}
    ]},
    {id:"t1u4-l4-x4", after:2, type:"mcq", q:"After a shop updated its website, Fatima sees a broken layout and the checkout button doesn’t work. Her colleague’s computer shows the site normally. What should she try first?", options:[
      {t:"A hard refresh, then clearing cached files", ok:true, why:"The pattern (broken for her, fine for others, right after an update) suggests her browser is mixing old cached files with the new page. A hard refresh or clearing the cache fetches fresh copies without signing her out."},
      {t:"Reinstall the operating system", why:"Far too drastic. The problem is a few old files in one browser."},
      {t:"Clear all cookies, history and passwords for all time", why:"Deleting everything would sign her out of every site and could lose saved data. Start with the gentlest fix."},
      {t:"Assume the shop’s website is down and try tomorrow", why:"Her colleague can use it, so the site is up. Something on her side is different: her cache."}
    ]},
    {id:"t1u4-l4-x5", after:2, type:"mcq", q:"Dmitri clears **cookies and site data** in his browser. What will he notice?", options:[
      {t:"He’s signed out, and some site settings are reset.", ok:true, why:"Cookies hold sign-ins and choices, such as language. Without them, sites treat him as a new visitor."},
      {t:"All his saved passwords are deleted from the browser.", why:"Saved passwords are separate. They’re only deleted if he also chooses “Passwords” when clearing."},
      {t:"His bookmarks disappear.", why:"Bookmarks aren’t cookies and aren’t affected."},
      {t:"His internet connection becomes faster.", why:"Clearing cookies doesn’t change connection speed. If anything, pages may load slightly slower at first."}
    ]},
    {id:"t1u4-l4-x6", after:3, type:"mcq", q:"A pop-up tells Sione to install a free “PDF converter” browser extension. It asks for permission to “read and change all your data on all websites”. Which are sensible things to do? Choose all that apply.", options:[
      {t:"Don’t install it from the pop-up; if he needs a converter, look in the browser’s official store for a well-known publisher", ok:true, why:"Pop-ups that push extensions are a common trick. Official stores and recognized publishers are much safer."},
      {t:"Ask himself why a converter needs access to every website", ok:true, why:"Permissions should match the job. Access to all sites would let it see everything he types, including on banking pages."},
      {t:"Look through the extensions he already has and remove any he doesn’t use or recognize", ok:true, why:"Fewer extensions means fewer programs with access to his pages."},
      {t:"Install it, because extensions can’t see what he types", why:"Extensions with broad permissions can read and change page content, including forms."},
      {t:"Install it and use a private window to stay safe", why:"Private windows don’t stop a harmful extension (some extensions can run in private windows if allowed)."}
    ]},
    {id:"t1u4-l4-x7", after:3, type:"mcq", q:"Hana uses a private window on a library computer to check her email, then closes it. Who could still know which sites she visited?", options:[
      {t:"The library’s network and its ISP, and the websites she visited", ok:true, why:"Private windows only stop the computer keeping history and cookies afterwards. The network and the sites themselves still see the connections."},
      {t:"Nobody: private windows make browsing invisible", why:"A common mistake. Private mode affects only what’s stored on that device."},
      {t:"Only the next person who uses the computer", why:"The opposite: the next user is the one person private mode protects her from (as long as she closed the window)."},
      {t:"Only her email provider, because she signed in", why:"Her email provider knows, but so do other sites she visited and the network she used."}
    ]}
   ],
   apply:{intro:"Get to know your browser’s cookie, cache and extension settings. You won’t need to delete anything important.", tasks:[
     {t:"Look at one site’s cookies and data (works on a phone, about 5 minutes)", how:{
       win:["In Chrome or Edge, open a site you use, then select the icon at the left end of the address bar.","Choose **Cookies and site data** (or **Cookies**). You’ll see which sites have stored data for this page, and you can delete them for this site only."],
       mac:["In Safari: **Safari → Settings → Privacy → Manage Website Data**. Search for a site to see that it stores data; you can remove one site’s data.","In Chrome, Edge or Firefox, select the icon at the left end of the address bar for the site’s cookies."],
       chromeos:["In Chrome, open a site, select the icon at the left end of the address bar, then **Cookies and site data**."],
       phone:["iPhone: **Settings → Apps → Safari → Advanced → Website Data** (on older iOS versions, **Settings → Safari → Advanced**). Each site storing data is listed.","Android Chrome: open the site, tap the icon at the left end of the address bar, then **Cookies and site data** (wording varies)."]
     }},
     {t:"Fix a misbehaving page, gently (works on a phone, about 5 minutes; do it when a page misbehaves)", how:{
       win:["First, a hard refresh: [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:R]] (or [[kbd:Ctrl]] + [[kbd:F5]]).","Chrome: **⋮ → Delete browsing data**. Pick a time range. **Untick everything except Cached images and files**, then select **Delete data**.","Edge: **Settings and more (…) → Settings → Privacy, search, and services**, then under **Clear browsing data**, **Choose what to clear**. Pick a time range, tick **only Cached images and files**, and select **Clear now**."],
       mac:["Chrome, Edge or Firefox: hard refresh with [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:R]], or clear only cached files from the browser’s settings as on Windows.","Safari: **Safari → Settings → Privacy → Manage Website Data**, select the problem site and choose **Remove**. (This removes its cookies too, so you may need to sign in again.)"],
       chromeos:["Hard refresh: [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:R]].","Or **⋮ → Delete browsing data**, tick **only Cached images and files**, and select **Delete data**."],
       phone:["iPhone Safari: **Settings → Apps → Safari → Advanced → Website Data**. Swipe left on the problem site and tap **Delete** (you may need to sign in to that site again). Use **Remove All Website Data** only if that doesn’t fix it.","Android Chrome: **⋮ → Delete browsing data**, then tap **More options** (the first screen deletes more than the cache). Tick **only Cached images and files**, then tap **Delete data**."]
     }},
     {t:"Review your extensions (needs a computer; iPhone route included, about 5 minutes)", how:{
       win:["Chrome: type `chrome://extensions` in the address bar. Edge: `edge://extensions`. Firefox: `about:addons`.","For each extension, ask: Do I use it? Do I know who made it? Remove any you don’t need."],
       mac:["Safari: **Safari → Settings → Extensions**. Chrome, Edge and Firefox: as on Windows.","Remove anything you don’t use or don’t recognize."],
       chromeos:["Type `chrome://extensions` in the address bar, review each one and remove what you don’t need."],
       phone:["iPhone: **Settings → Apps → Safari → Extensions** (older iOS: **Settings → Safari → Extensions**).","Android: Chrome on Android has no extensions. If you use another browser that has them, check them in its settings."]
     }}
   ], proof:"You can see a site’s cookies, you know how to clear only cached files, and you’ve removed any extensions and tabs you don’t use."},
   read:[
     {book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”, subsections “Cookies”, “Browsing History” and “Temporary Files”"}
   ]
  },
  /* ===================== LESSON 9 · Bandwidth, latency and speed tests (id l5) ===================== */
  {id:"t1u4-l5", title:"Bandwidth, latency and speed tests", minutes:80,
   hook:{q:"Online games feel laggy at home, so you upgrade from a 200 Mbps plan to a 1,000 Mbps plan. What most likely happens to the lag?", options:["It disappears: five times the speed","It probably barely changes","It gets worse","It halves"], answer:1, reveal:"It **probably barely changes**. Plans advertise [[bandwidth]]: how much data arrives per second, like the width of a road. Lag is usually about [[latency]]: how long each round trip takes, like the length of the trip. This lesson separates the two, and you work out real download times and the data a speed test uses in the Python Lab."},
   goals:[
     "Tell bandwidth from latency, and say which one an activity needs",
     "Turn Mbps into realistic download times, and explain upload and download",
     "Read a speed test and test your connection fairly",
     "Rescue a video call on a weak connection"
   ],
   learn:[
    {h:"Two different kinds of “fast”", body:[
      {lead:"A connection can be fast in two quite different ways, and most frustration comes from mixing them up."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. Your turn 1, 2 and 3 **work on a phone**. A fair speed test is best with a computer and a cable, but a phone works too.",
      "[[bandwidth|Bandwidth]] is how much data a connection can carry per second. Plans advertise it in megabits per second ([[mbps|Mbps]]), or gigabits per second (**Gbps**; 1 Gbps = 1,000 Mbps). Think of the **width of a road**: more lanes, more cars at once.",
      "[[latency|Latency]] is the delay: how long a small piece of data takes to reach the other end and for a reply to come back. It is measured in milliseconds (ms), and speed tests often call it **ping**. Think of the **length of the trip**. Even an empty, eight-lane road takes a while if it crosses a continent (remember the undersea cable in Lesson 2).",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="u4a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Bandwidth: how much per second</text><rect class="d-panel" x="20" y="32" width="300" height="64" rx="6" stroke-width="2"/><path class="d-ink" d="M24 48 L316 48 M24 64 L316 64 M24 80 L316 80" stroke-width="1" stroke-dasharray="6 6"/><rect class="d-lup" x="40" y="35" width="26" height="10" rx="2"/><rect class="d-lup" x="110" y="51" width="26" height="10" rx="2"/><rect class="d-lup" x="70" y="67" width="26" height="10" rx="2"/><rect class="d-lup" x="180" y="83" width="26" height="10" rx="2"/><rect class="d-lup" x="220" y="35" width="26" height="10" rx="2"/><rect class="d-lup" x="260" y="67" width="26" height="10" rx="2"/><text class="s" x="170" y="114" text-anchor="middle">wide: lots of data at once</text><rect class="d-panel" x="20" y="126" width="300" height="18" rx="6" stroke-width="2"/><rect class="d-lup" x="150" y="130" width="26" height="10" rx="2"/><text class="s" x="170" y="162" text-anchor="middle">narrow: big files take longer</text><text x="170" y="200" text-anchor="middle">Latency: how long each trip takes</text><circle class="d-gold" cx="30" cy="226" r="8" stroke-width="2"/><path class="d-ink" d="M40 226 L118 226" stroke-width="2" marker-end="url(#u4a5)"/><text class="s" x="200" y="230" text-anchor="middle">nearby server: quick reply</text><circle class="d-gold" cx="30" cy="262" r="8" stroke-width="2"/><path class="d-ink" d="M40 262 L318 262" stroke-width="2" marker-end="url(#u4a5)"/><text class="s" x="180" y="282" text-anchor="middle">far away or via satellite: slower reply</text><text class="s" x="170" y="314" text-anchor="middle">A wide road can still be a long trip.</text></svg>', alt:"Top: a wide road with many cars side by side, labeled lots of data at once, and a narrow road with one car, labeled big files take longer. Bottom: a short arrow to a nearby server gets a quick reply; a long arrow to a far-away server or via satellite gets a slower reply.", cap:"Bandwidth is the width of the road; latency is the length of the trip. You need both. More in {{bandwidth-latency}}."},
      {table:[
        ["Activity","Mostly needs","Why"],
        ["Downloading a big file, backing up photos","Bandwidth","Lots of data; a short delay at the start doesn’t matter"],
        ["Streaming a film","Bandwidth","A steady flow; the app loads ahead (buffers)"],
        ["Video calls","Both, and steadiness","Live sound and video can’t be loaded ahead"],
        ["Online games","Low latency","Each action needs a quick reply"]
      ]},
      "Satellites are a special case. Satellites far above the equator (geostationary, about 36,000 km up) add a long delay to every request, even when downloads are fast. Newer low-orbit satellite services fly much lower and add far less.",
      "Two more measures appear in some speed tests. **Jitter** is how much the latency jumps around; calls need it steady. **Packet loss** is the share of packets that never arrive (Lesson 1). In calls, even a little sounds like a robot voice or freezes the picture.",
      {key:"Bandwidth decides how quickly big things arrive. Latency decides how quickly anything starts, and how responsive live things feel."}
    ]},
    {h:"Megabits, megabytes and download times", body:[
      "Here is the trap: connection speeds are in **bits** per second (small b: Mbps), but file sizes are in **bytes** (big B: MB, GB). One byte is 8 bits. So to get megabits, multiply megabytes by 8 (see {{file-size-units}}).",
      {ex:"Ana wants to download a 1.5 GB video on a 100 Mbps connection.\n1.5 GB = 1,500 MB.\n1,500 MB × 8 = 12,000 megabits.\n12,000 megabits ÷ 100 Mbps = 120 seconds = 2 minutes.\nIn Python: print(1500 * 8 / 100) shows 120.0", label:"Worked example: how long will it take?", mono:true},
      "In practice it takes a bit longer. Wi-Fi, other people using the connection and the server’s own speed all reduce the headline figure. Plans usually say “up to” a speed: the best case, on a device plugged into the router by cable, with nobody else using the line.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Mei downloads a **4 GB** game on a **200 Mbps** connection. In the best case, how many seconds does it take? Use 1 GB = 1,000 MB. Write one `print( )` line in the Python Lab, following the worked example, and press **▶ Run**. Then turn the seconds into minutes.",
      "Write your answer down. It is on the next card."
    ]},
    {h:"Upload and download", body:[
      {ex:"print(4000 * 8 / 200)\nOutput: 160.0\n160 seconds, which is 2 minutes 40 seconds (160 ÷ 60 = 2.67 minutes).", label:"Check your answer: Your turn 1", mono:true},
      "If you got `20.0`, you forgot `* 8`: megabytes must become megabits first.",
      "To [[download]] is to receive data: opening pages, streaming, getting files. To [[upload]] is to send data: posting photos, backing up to the cloud, sending large attachments, and your own camera and microphone in a video call.",
      "Many home connections are **asymmetric**: much faster down than up. Cable and phone-line plans often are; fiber plans are more often the same in both directions. This matters if you upload a lot.",
      {table:[
        ["Zoom video call (from Zoom’s requirements)","Up","Down"],
        ["One-to-one, 720p HD","1.2 Mbps","1.2 Mbps"],
        ["Group call, 720p HD","2.6 Mbps","1.8 Mbps"],
        ["Group call, 1080p HD","3.8 Mbps","3.0 Mbps"],
        ["Audio only","60–80 kbps","60–80 kbps"]
      ]},
      "(kbps means kilobits per second: 1,000 kbps = 1 Mbps. So audio needs less than a tenth of 1 Mbps.)",
      {ex:"Priya’s plan gives 200 Mbps down but only 10 Mbps up. Films stream perfectly. But when her phone backs up 2,000 vacation photos during a family video call, the upload is full and her call freezes for everyone else. Pausing the backup, or scheduling it for the night, fixes it.", label:"Worked example: when upload is the bottleneck"},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Lucía joins a **30-minute** group call in 1080p HD, which uploads about **3.8 Mbps**. How many **megabytes** does she upload? Steps: Mbps × seconds = megabits; then ÷ 8 = megabytes. 30 minutes is 1,800 seconds. Type one `print( )` line in the Python Lab.",
      "Write your answer down. It is on the next card."
    ]},
    {h:"Reading a speed test", body:[
      {ex:"print(3.8 * 1800 / 8)\nOutput: 855.0\nAbout 855 MB, almost 1 GB, just for her own video. On a mobile data plan, that adds up quickly.", label:"Check your answer: Your turn 2", mono:true},
      "A **speed test** sends and receives test data between your device and a nearby test server, then reports what it measured. Free tests include the one Google shows when you search for **speed test** (run by M-Lab), **fast.com**, and the tests from Ookla or Cloudflare. Many ISPs also put one in their app. They report similar things:",
      {table:[
        ["Result","What it measures","Good to know"],
        ["Download (Mbps)","How fast data reached you","Compare with your plan’s “up to” figure"],
        ["Upload (Mbps)","How fast you sent data","Often much lower than download"],
        ["Ping / latency (ms)","Round-trip delay to the test server","Lower is better"],
        ["Jitter (ms)","How much the delay varies","Lower and steadier is better for calls"],
        ["Loaded latency","Delay while the line is busy","Big jumps mean calls suffer when others download"]
      ]},
      {warn:"A speed test uses real data. It moves as much as it can for several seconds, so on a fast connection one test can use hundreds of megabytes. Run tests on home Wi-Fi or a cable. On a mobile plan with a data cap, run only one."},
      "To find out whether the problem is your plan or your Wi-Fi, test fairly:",
      {ol:[
        "Pause downloads, backups and streaming on other devices.",
        "Test on a device connected **by cable** to the router, if you can. That measures the line from your ISP.",
        "Test on Wi-Fi next to the router, then in the room where things are slow.",
        "Repeat at a different time of day. Evenings are often busier."
      ]},
      "If the cabled result is close to your plan but the far room is slow, the problem is Wi-Fi coverage (Lesson 5: move the router, add mesh or use a cable). If even the cabled result is far below the plan, contact your ISP with your results.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "First, work out how much data a test can use. A test downloads at **100 Mbps** for **10 seconds**. How many megabytes is that? Type `print(100 * 10 / 8)` in the Python Lab.",
      "Then run one real test **on Wi-Fi**: search for **speed test** in Google and tap **Run speed test**, or open **fast.com** (tap **Show more info** for upload and latency). Write down download, upload and ping.",
      "The answer to the first part is on the next card."
    ]},
    {h:"Video calls on a weak connection", body:[
      {ex:"print(100 * 10 / 8)\nOutput: 125.0\nSo 125 MB for 10 seconds of download alone. Faster lines use more: at 500 Mbps, the same 10 seconds is 625 MB.", label:"Check your answer: Your turn 3", mono:true},
      "Your real test results will differ from anyone else’s. Compare them with your plan’s “up to” figures, and keep them: Apply asks for them.",
      "When a call breaks up, work through these in order, from quickest to most effort:",
      {ol:[
        "**Turn off your camera.** Video uses many times more data than audio, so this frees the most upload at once.",
        "**Stop other traffic.** Pause cloud backups, big downloads and streaming on your devices, and ask others at home to pause theirs for a few minutes.",
        "**Improve the link.** Move closer to the router, or plug in a cable.",
        "**Change route.** If home Wi-Fi is the problem, try your phone’s mobile data, or the other way round.",
        "**Fall back to audio.** Many meeting services let you join by phone call instead."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“A 100 Mbps plan downloads 100 MB per second.”** It downloads about 12.5 MB per second at best: divide by 8.",
        "**“More bandwidth fixes laggy games and calls.”** Lag is usually latency, jitter or a full upload, not download bandwidth.",
        "**“A speed test measures my Wi-Fi.”** It measures the whole path from your device to the test server. Test by cable to separate Wi-Fi from your line.",
        "**“Mobile data is always slower than Wi-Fi.”** Not always: a good 5G signal can beat a crowded café Wi-Fi."
      ]}
    ]}
   ],
   try:[
    {id:"t1u4-l5-x2", after:0, type:"sort", q:"Is each problem mainly about bandwidth (how much at once) or latency (delay)?", buckets:["Bandwidth","Latency"], items:[
      {t:"A 4K film drops to blurry quality when everyone at home streams at once", b:0, why:"Several streams share the connection’s capacity; there isn’t enough for all at full quality."},
      {t:"In a call, people keep talking over each other because replies arrive late", b:1, why:"That’s delay on each round trip: latency."},
      {t:"A full laptop backup takes all night", b:0, why:"Lots of data; the limit is how much can move per second."},
      {t:"In an online game, actions happen a moment after you press the button", b:1, why:"Each action must make a round trip to the game server; that delay is latency."},
      {t:"Sending a 2 GB video to a colleague takes 40 minutes", b:0, why:"A large upload, limited by upload bandwidth."},
      {t:"A connection through a geostationary satellite feels slow when clicking links, even though big downloads are quick", b:1, why:"A geostationary satellite is about 36,000 km up, so every request waits for a long round trip, even when the bandwidth is high."}
    ]},
    {id:"t1u4-l5-x9", after:0, type:"explain", q:"Hana upgraded from a 100 Mbps plan to a 500 Mbps plan, but her online game still feels laggy. Explain why, and what is more likely to help.", hint:"A wider road versus a shorter trip.", model:"There are two kinds of “fast”. Bandwidth is how much data a connection carries per second, like the width of a road, and it is what plans advertise. Latency is the delay for a small piece of data to get there and back, like the length of the trip, measured in milliseconds. A game sends small amounts of data and needs quick replies, so it depends on latency and steady timing (jitter), not bandwidth. A bigger plan widened the road but didn’t shorten the trip. A cable instead of Wi-Fi, or pausing busy uploads, is more likely to help.", points:["Explains bandwidth as how much data per second", "Explains latency as the delay of a round trip", "Says games depend on latency (or jitter), not bandwidth", "Suggests a fix that targets latency, such as using a cable"]},
    {id:"t1u4-l5-x1", after:4, type:"number", q:"Tomás downloads a **2 GB** file on a **50 Mbps** connection. In the best case, how many **seconds** will it take? (Use 1 GB = 1,000 MB.)", answer:320, tol:1, unit:"seconds", why:"2 GB = 2,000 MB. 2,000 MB × 8 = 16,000 megabits. 16,000 ÷ 50 = 320 seconds (5 minutes 20 seconds). In Python: `print(2000 * 8 / 50)` shows `320.0`. Real downloads are usually a little slower.", wrongs:[
      {v:40, tol:0.5, why:"That divides megabytes by megabits without changing units. Connection speeds are in bits; multiply megabytes by 8 first."},
      {v:327.68, tol:0.5, why:"That uses 1 GB = 1,024 MB (binary units). The question says 1 GB = 1,000 MB, the decimal units used for downloads."},
      {v:16000, tol:1, why:"16,000 is the size in megabits. Divide by the speed (50 megabits per second) to get the time."},
      {v:5.33, tol:0.05, why:"That is the time in minutes. The question asks for seconds: 320."}
    ], hint2:"Turn gigabytes into megabytes, megabytes into megabits (× 8), then divide by the speed."},
    {id:"t1u4-l5-x4", after:4, type:"number", q:"A one-to-one HD video call uses about 1.2 Mbps in each direction. How many **megabytes** does one hour of the call **download**? (1 byte = 8 bits; 1 hour = 3,600 seconds.)", answer:540, tol:5, unit:"MB", why:"1.2 megabits per second × 3,600 seconds = 4,320 megabits. ÷ 8 = 540 megabytes. In Python: `print(1.2 * 3600 / 8)`. Uploading your own video uses about the same again, so roughly 1 GB per hour in total, which matters on a mobile data plan.", wrongs:[
      {v:4320, tol:10, why:"That’s megabits. Divide by 8 to turn bits into bytes."},
      {v:1080, tol:10, why:"That adds upload and download together. The question asks only for the download side."},
      {v:72, tol:1, why:"That multiplies by 60 (minutes) instead of 3,600 (seconds). Mbps means megabits per **second**."},
      {v:9, tol:0.5, why:"That divides 72 by 8: two slips, using minutes instead of seconds. Use 3,600 seconds."}
    ], hint2:"Megabits per second × seconds = megabits. Then ÷ 8."},
    {id:"t1u4-l5-x8", after:4, type:"mcq", q:"Which of these activities depends **most** on upload speed?", options:[
      {t:"Backing up 500 phone photos to cloud storage", ok:true, why:"Backups send data from your device to the cloud, so upload speed sets the pace."},
      {t:"Streaming a film", why:"Streaming is almost entirely download."},
      {t:"Reading the news", why:"Pages are mostly downloaded; your requests are tiny."},
      {t:"Downloading a game update", why:"That’s download, by definition."}
    ]},
    {id:"t1u4-l5-x3", after:4, type:"spot", q:"Oluwaseun runs a small video-editing business from home. He uploads large files and is on video calls all day, and says his internet is “slow”. Here is his speed test, taken on a laptop next to the router. Tap the results that explain his problem.", ask:"explains his problem", parts:[
      "Download: ", {t:"350 Mbps", flag:false, why:"Plenty for downloading and streaming. His complaint isn’t about receiving data."},
      "\nUpload: ", {t:"8 Mbps", flag:true, why:"Very low for uploading large video files, and a group HD call alone can need several Mbps up. This is his main bottleneck."},
      "\nPing: ", {t:"14 ms", flag:false, why:"Low delay: good for calls."},
      "\nJitter: ", {t:"2 ms", flag:false, why:"Steady: good for calls."},
      "\nLoaded latency while uploading: ", {t:"420 ms", flag:true, why:"When his upload is busy, delay shoots up. That’s why calls break up while files are uploading."},
      "\nTest server: ", {t:"in his own city", flag:false, why:"A nearby server is normal and gives a fair reading."}
    ], why:"His fix is about upload. He could get a plan with faster upload (fiber plans are often the same in both directions). Or he could schedule big uploads outside call times."},
    {id:"t1u4-l5-x5", after:4, type:"mcq", q:"Fatima’s video call at home keeps freezing. Which steps are likely to help? Choose all that apply.", options:[
      {t:"Turn off her own camera for a while", ok:true, why:"Video uses far more data than audio, so this frees most of her upload at once."},
      {t:"Pause the cloud photo backup running on her phone", ok:true, why:"Backups upload all the time and compete with her call’s upload."},
      {t:"Move closer to the router or plug in a cable", ok:true, why:"A stronger or wired link reduces lost packets and delay."},
      {t:"Open more browser tabs so the call has more connections", why:"More tabs only add traffic and memory use. They don’t help the call."},
      {t:"Clear her browser’s cookies", why:"Cookies have nothing to do with call quality, and clearing them would sign her out of sites."}
    ]}
   ],
   apply:{intro:"Measure your connection fairly, and know your numbers.", tasks:[
     {t:"Run a fair speed test (works on a phone on Wi-Fi; a computer with a cable is better, about 15 minutes)", how:["Run tests on home Wi-Fi or a cable, not on capped mobile data: each test can use hundreds of megabytes.","Pause big downloads, backups and streaming on other devices.","Search for **speed test** in Google and tap **Run speed test**, or open **fast.com**. If you can, run it on a computer connected **by cable** to the router.","Run it again on Wi-Fi next to the router, and then in the room where things feel slow.","Write down download, upload and ping each time, and compare them with the “up to” speeds in your plan.","If the cabled (or next-to-router) result is fine but the far room is slow, improve Wi-Fi (Lesson 5). If even the cabled result is poor, contact your ISP with your notes."], write:"Download, upload and ping for each place you tested"},
     {t:"How long would your biggest download take? (works on a phone, about 5 minutes)", how:["Take your download result in Mbps from the speed test.","Pick a real download size: for example a 4 GB game or a 1.5 GB film.","In the Python Lab, type `print(SIZE_IN_MB * 8 / YOUR_MBPS)` with your own numbers in place of the capital letters, for example `print(4000 * 8 / 85)`."], write:"Your numbers and the time in seconds"}
   ], proof:"You have a fair speed-test record, and you can say whether a slow connection is a bandwidth, latency or Wi-Fi problem."},
   read:[
     {book:"wss", where:"Background reading: Section 1.2 “Computer Hardware and Networks”, subsection “Networks” (protocols: TCP/IP for packets and UDP for time-sensitive video playback). The book doesn’t cover speed tests."}
   ]
  },
  /* ===================== LESSON 10 · Mobile data, hotspots and working offline (new id l10) ===================== */
  {id:"t1u4-l10", title:"Mobile data, hotspots and working offline", minutes:75,
   hook:{q:"Your laptop is connected to your phone’s hotspot. Whose data allowance does the laptop use?", options:["None: the laptop is on Wi-Fi, so it’s free","The phone’s mobile data allowance","The laptop’s own allowance","The café’s Wi-Fi nearby"], answer:1, reveal:"**The phone’s mobile data.** The laptop joins the phone’s Wi-Fi, but the phone carries everything over mobile data, including big updates the laptop starts by itself. This lesson covers mobile data and its symbols, saving data, sharing a connection safely, Bluetooth, and getting ready to work with no connection."},
   goals:[
     "Read your phone’s mobile signal symbols, and find which apps use the most data",
     "Turn on data saving, and work out how much video fits in a data allowance",
     "Share your phone’s connection safely with a hotspot",
     "Tell Bluetooth from Wi-Fi and mobile data, and prepare to work offline"
   ],
   learn:[
    {h:"Mobile data and its symbols", body:[
      {lead:"Away from Wi-Fi, your phone reaches the internet by radio, through your mobile provider’s cell towers."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. Everything **works on a phone**. One Apply task uses a laptop with the phone.",
      "[[mobile-data|Mobile data]] (called cellular data in some countries) connects your phone by radio to your mobile provider’s cell towers. Unlike home Wi-Fi, it works almost anywhere with coverage. Most plans include a monthly amount of data, called a [[data-cap|data cap]]. After it, the provider charges you more or slows you down.",
      "The symbol at the top of your screen shows which mobile standard you are using right now. Each new generation (“G”) is faster:",
      {table:[
        ["Symbol","What it means"],
        ["**5G** (sometimes 5G+, 5G UW or similar)","The newest generation: fastest where coverage is good"],
        ["**4G** or **LTE**","The fourth generation; still very common and fine for video"],
        ["**3G**, **H** or **H+**","An older, slower generation; many countries have switched it off"],
        ["**E**","A very old, slow standard: fine for messages, painful for web pages"]
      ]},
      "**Roaming** means using a mobile network in another country, through your provider’s partner there. It can be very expensive. Phones have a **Data Roaming** switch, usually off by default. iPhone: **Settings → Cellular (or Mobile Data) → Cellular Data Options**. Android: **Settings → Network & internet → SIMs** (Samsung: **Settings → Connections → Mobile networks**). Check your provider’s roaming prices before you travel.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Find out how much mobile data you used this month, and which app used the most.",
      {list:[
        "**iPhone:** **Settings → Cellular** (or **Mobile Data**). Scroll down to the list of apps. The number under each app is its data use for the current period.",
        "**Android:** **Settings → Network & internet → SIMs → App data usage** (wording varies). Samsung: **Settings → Connections → Data usage → Mobile data usage**."
      ]},
      "**What you should see:** a total, and a list of apps sorted by use. Video and social media apps are often at the top. Write down the total and the top app."
    ]},
    {h:"Saving data", body:[
      "Video is by far the biggest user of data. Netflix’s help pages say an hour of high-definition (HD) video uses up to 3 GB, 4K uses up to 7 GB, and its lowest setting up to 0.3 GB. Your devices can help you save data:",
      {table:[
        ["Device","Setting","What it does"],
        ["iPhone and iPad","**Low Data Mode** (Settings → Cellular (or Mobile Data) → Cellular Data Options; also for each Wi-Fi network)","Pauses background refresh, automatic downloads and backups; lowers streaming quality"],
        ["Android","**Data Saver** (Settings → Network & internet)","Most apps can use background data only on Wi-Fi"],
        ["Windows 10 and 11","**Metered connection** (in a network’s settings)","Holds back large background downloads, including most Windows updates"],
        ["Mac","**Low Data Mode** (System Settings → Wi-Fi → Details)","Reduces data use on that network, useful on a hotspot"]
      ]},
      {list:[
        "Set video apps to a lower quality on mobile data.",
        "Download podcasts, music and films on Wi-Fi before you travel.",
        "Turn on “Wi-Fi only” for photo backups and app updates."
      ]},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Tomás has **5 GB** of mobile data left this month. HD video uses up to **3 GB an hour**. How long can he watch? In the Python Lab, type these two lines and press **▶ Run**:",
      {code:"print(5 / 3)\nprint(5 / 3 * 60)", lang:"py", label:"Hours, then minutes", pylab:"pl-hello"},
      "Predict both results first. Then write them down, and say the answer in hours and minutes. It is on the next card."
    ]},
    {h:"Hotspots: sharing your connection", body:[
      {ex:"1.6666666666666667\n100.0\nAbout 1.67 hours, which is 100 minutes: 1 hour 40 minutes.\nPython shows many decimal places; round them yourself. At the lowest quality (0.3 GB an hour), the same 5 GB would last more than 16 hours.", label:"Check your answer: Your turn 2", mono:true},
      "A [[hotspot]] shares one device’s internet connection with others. Your phone’s **personal hotspot** (or Wi-Fi hotspot) turns it into a small Wi-Fi router. Your laptop joins the phone’s Wi-Fi, and the phone carries the traffic over mobile data. Sharing a connection like this is also called **tethering**.",
      {list:[
        "Everything the laptop does counts against the **phone’s** data allowance. That includes updates and cloud backups it starts in the background. Laptops treat Wi-Fi as unlimited unless you tell them otherwise. So mark the connection as **metered** (Windows) or **Low Data Mode** (Mac).",
        "Set a strong hotspot password, and turn the hotspot off when you are done.",
        "Hotspots use a lot of battery. Keep the phone plugged in if you can.",
        "Some mobile plans limit hotspot use or charge extra for it. Check yours before you rely on it."
      ]},
      {ex:"Oluwaseun’s café Wi-Fi asks for his card details on a sign-in page before letting him online. He isn’t sure the network is real. So he turns on his phone’s hotspot instead and connects his laptop to it. He also sets the connection as metered, so Windows doesn’t start a large update.", label:"Worked example: a hotspot instead of doubtful Wi-Fi"}
    ]},
    {h:"Bluetooth, Wi-Fi and mobile data", body:[
      "Bluetooth is another short-range radio technology. It uses the same 2.4 GHz band as some Wi-Fi, but it does a different job: it links **two nearby devices directly**, such as a phone and headphones, a laptop and a keyboard, or a phone and a watch. By itself, it isn’t a connection to the internet.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-lup" x="120" y="120" width="100" height="56" rx="10" stroke-width="2"/><text x="170" y="144" text-anchor="middle">Your phone</text><text class="s" x="170" y="162" text-anchor="middle">three radios</text><rect class="d-panel" x="10" y="10" width="140" height="56" rx="10" stroke-width="2"/><text x="80" y="34" text-anchor="middle">Headphones</text><text class="s" x="80" y="52" text-anchor="middle">Bluetooth: one room</text><path class="d-ink" d="M80 66 L140 120" stroke-width="2" stroke-dasharray="3 4"/><rect class="d-gold" x="190" y="10" width="140" height="56" rx="10" stroke-width="2"/><text x="260" y="34" text-anchor="middle">Home router</text><text class="s" x="260" y="52" text-anchor="middle">Wi-Fi: one home</text><path class="d-ink" d="M260 66 L200 120" stroke-width="2" stroke-dasharray="6 4"/><rect class="d-sage" x="75" y="230" width="190" height="56" rx="10" stroke-width="2"/><text x="170" y="254" text-anchor="middle">Cell tower</text><text class="s" x="170" y="272" text-anchor="middle">mobile data: kilometers</text><path class="d-ink" d="M170 176 L170 230" stroke-width="2" stroke-dasharray="10 4"/><text class="s" x="60" y="200" text-anchor="middle">no internet</text><text class="s" x="60" y="216" text-anchor="middle">by itself</text><text class="s" x="282" y="200" text-anchor="middle">both reach</text><text class="s" x="282" y="216" text-anchor="middle">the internet</text></svg>', alt:"A phone in the middle with three radio links. Up left, to headphones by Bluetooth, which reaches about one room and gives no internet by itself. Up right, to a home router by Wi-Fi, which reaches about one home. Down, to a cell tower by mobile data, which reaches kilometers. The router and the cell tower both reach the internet.", cap:"Three radios, three jobs. Only Wi-Fi (through a router) and mobile data get you online. More in {{wifi-mobile-data}}."},
      {table:[
        ["","Wi-Fi","Bluetooth","Mobile data"],
        ["Connects","Devices to a router or hotspot","One device to another nearby","Phone to a provider’s cell tower"],
        ["Typical use","Internet at home, work, cafés","Headphones, keyboards, watches, car audio","Internet on the move"],
        ["Gets you online?","Yes, if the router is online","Not by itself","Yes"]
      ]},
      "Bluetooth’s range depends on the devices. The Bluetooth Special Interest Group, the organization behind it, says it can be anything from less than a meter to more than a kilometer. For everyday gadgets like headphones, think “the same room”."
    ]},
    {h:"Working offline", body:[
      "Sometimes there is no connection at all: on a plane, in the countryside, underground, or during an outage. Many apps have an [[offline-mode|offline mode]] if you prepare **while you still have a connection**:",
      {table:[
        ["What","How to prepare","Limits"],
        ["Maps","Download an area in Google Maps or Apple Maps (iOS 17 or later)","Google Maps gives only driving directions offline; Apple Maps also gives walking, cycling and transit. Maps need updating, or they expire."],
        ["Music, podcasts, video","Use the app’s download button","Some subscriptions limit how long downloads last"],
        ["Cloud files","Mark files or folders as available offline (see {{cloud-storage}})","Changes sync when you reconnect; watch for conflicts ({{sync}})"],
        ["Documents and email","Turn on offline mode in your office or mail app","Messages wait in the outbox until you are online"]
      ]},
      {ex:"Kaito is going home by train, then by a country bus with no signal. The evening before, on Wi-Fi, he downloads the town’s map, two podcast episodes and a playlist. He also marks his travel documents folder as available offline. On the bus, everything he needs opens without a connection.", label:"Worked example: preparing for a trip"},
      {warn:"Airplane mode turns off the radios; it doesn’t download anything. Offline content has to be saved before you lose the connection."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "On Wi-Fi, prepare one thing for offline use:",
      {list:[
        "**Google Maps:** tap your profile picture → **Offline maps → Select your own map**, move the blue box over your town, and tap **Download**.",
        "**Apple Maps** (iOS 17 or later): tap your picture or initials → **Offline Maps → Download New Map**, choose an area and tap **Download**.",
        "**Or** download one podcast episode or playlist in your music or podcast app."
      ]},
      "**Check:** turn on airplane mode and open what you downloaded. The map, episode or playlist should open. Then turn airplane mode off again."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Using my hotspot is free because the laptop is on Wi-Fi.”** The laptop is on the phone’s Wi-Fi, but the phone uses mobile data.",
        "**“Bluetooth gets my headphones online.”** Bluetooth links devices to each other; the internet comes through Wi-Fi or mobile data.",
        "**“Data Saver blocks the internet.”** It holds back background data. Apps you are using still work.",
        "**“Airplane mode lets apps work offline.”** Only content you downloaded beforehand works offline."
      ]},
      {key:"Mobile data is metered, so watch video quality and background downloads. Share it carefully, and download what you need before you lose the signal."}
    ]}
   ],
   try:[
    {id:"t1u4-l10-x1", after:0, type:"sort", q:"Sort each symbol you might see at the top of a phone screen.", buckets:["Older and slower","Newer and faster"], items:[
      {t:"E", b:0, why:"A very old, slow standard. Fine for messages, painful for web pages."},
      {t:"3G", b:0, why:"The third generation: older and slower, and switched off in many countries."},
      {t:"H+", b:0, why:"A faster kind of 3G, but still older than 4G."},
      {t:"LTE", b:1, why:"LTE is the usual name for 4G, which is fine for video."},
      {t:"5G", b:1, why:"The newest generation, fastest where coverage is good."}
    ]},
    {id:"t1u4-l5-x6", after:2, type:"match", q:"Each person wants to save data. Match each one to the setting that fits.", pairs:[
      ["Priya’s iPhone is on mobile data and close to its monthly limit","Low Data Mode in the Cellular (Mobile Data) settings","On iPhone, Low Data Mode for mobile data is under Settings → Cellular (or Mobile Data) → Cellular Data Options."],
      ["Kenji’s Android phone keeps using data in the background","Data Saver","Android’s Data Saver lets most apps use background data only on Wi-Fi."],
      ["Ana’s Windows laptop is joined to her phone’s hotspot","Metered connection","Windows holds back large background downloads on a metered connection."],
      ["Lucía’s Mac is joined to her phone’s hotspot","Low Data Mode in that Wi-Fi network’s Details","On a Mac, Low Data Mode is set for each Wi-Fi network, under System Settings → Wi-Fi → Details."]
    ]},
    {id:"t1u4-l3-x6", after:2, type:"mcq", q:"Rodrigo connects his laptop to his phone’s hotspot for an afternoon. His mobile plan has a small monthly data allowance. What’s the biggest risk, and the best fix?", options:[
      {t:"Big updates may use up his data; mark the hotspot as metered.", ok:true, why:"The laptop may start large updates or cloud backups over the phone’s data, because laptops treat Wi-Fi as unlimited. Marking the hotspot connection as metered (Windows) or Low Data Mode (Mac) holds back big background downloads."},
      {t:"The hotspot will damage the phone’s battery permanently over time.", why:"Hotspots use a lot of battery while on, but they don’t cause permanent damage. Plugging in helps."},
      {t:"There’s no data risk, because the laptop is on Wi-Fi.", why:"The laptop is on the phone’s Wi-Fi, but the phone sends everything over mobile data, which counts against his plan."},
      {t:"Anyone nearby can automatically use his data.", why:"Not if he sets a strong hotspot password, which he should."}
    ]},
    {id:"t1u4-l3-x5", after:3, type:"match", q:"Match each situation to the connection that fits it best.", pairs:[
      ["Listening on wireless headphones","Bluetooth","Bluetooth links two nearby devices directly."],
      ["Using a laptop on a train with no Wi-Fi","Phone’s personal hotspot","The phone shares its mobile data with the laptop over its own Wi-Fi."],
      ["Streaming a film on the TV at home","Home Wi-Fi or a cable","Home internet usually has no tight data cap, and is faster and cheaper per gigabyte."],
      ["Following map directions while walking around a city","Mobile data","Mobile data works almost anywhere with coverage. (Downloaded offline maps can also help.)"]
    ]},
    {id:"t1u4-l5-x7", after:4, type:"mcq", q:"Kenji is about to drive into a mountain area with no signal. He’ll need directions there. What should he do before he leaves?", options:[
      {t:"Download an offline map of the area first", ok:true, why:"He must save it in his maps app while he still has a connection. Both Google Maps and Apple Maps (iOS 17 or later) offer driving directions offline within the downloaded area."},
      {t:"Turn on airplane mode so the map keeps working", why:"Airplane mode just switches off the radios. It doesn’t download anything."},
      {t:"Nothing: maps apps work everywhere because GPS is free", why:"GPS can show where he is without data, but the map itself and directions need to be downloaded unless they’re saved offline."},
      {t:"Clear his maps app’s cache so it has room", why:"Clearing the cache removes saved data. He needs to save more, not less."}
    ]}
   ],
   apply:{intro:"Set up data saving where you pay for data, and share your connection safely.", tasks:[
     {t:"Turn on data saving where you pay for data (works on a phone, about 5 minutes)", how:{
       win:["These steps are for Windows 10 and 11. For a hotspot or a capped connection, open **Settings → Network & internet**, select the network’s properties, and turn on **Metered connection** (Windows 11: **Wi-Fi**, then the network).","Optional (Windows 11): on the same page, **Set a data limit** to get a warning before you use too much."],
       mac:["**System Settings → Wi-Fi**, click **Details** next to the hotspot or capped network, and turn on **Low Data Mode**."],
       chromeos:["ChromeOS has no single low-data switch for every network. On mobile data or a hotspot, avoid large downloads, and set streaming apps to lower quality."],
       phone:["iPhone: **Settings → Cellular** (or **Mobile Data**) **→ Cellular Data Options**, then turn on **Low Data Mode** (on some 5G iPhones: **Data Mode → Low Data Mode**).","Android: **Settings → Network & internet → Data Saver** and turn it on. Use **Unrestricted data** to let apps you trust carry on. On Samsung phones: **Settings → Connections → Data usage → Data saver**. Names vary by phone maker."]
     }},
     {t:"Set up a hotspot safely (needs a computer and a phone, about 10 minutes)", how:{
       win:["On the phone, turn on the hotspot (see the Phone steps). These laptop steps are for Windows 10 and 11: connect to the phone’s hotspot like any Wi-Fi network.","Then open **Settings → Network & internet**, select that network’s properties and turn on **Metered connection**, so Windows holds back large downloads."],
       mac:["Connect to the hotspot from the Wi-Fi menu. (iPhone hotspots may also appear under **Personal Hotspots**.)","Open **System Settings → Wi-Fi**, click **Details** next to the hotspot and turn on **Low Data Mode**."],
       chromeos:["Connect to the phone’s hotspot from the network menu. With an Android phone linked to your Chromebook, you may also see an option to use the phone’s mobile data directly (Instant Tethering), depending on phone and carrier.","Avoid large downloads and updates while on the hotspot."],
       phone:["iPhone: **Settings → Personal Hotspot** (or **Settings → Cellular → Personal Hotspot**). Set a strong **Wi-Fi Password**, then turn on **Allow Others to Join**.","Android: swipe down, press and hold the **Hotspot** tile, or go to **Settings → Network & internet → Hotspot & tethering → Wi-Fi hotspot**. Set a name and a strong password, then switch it on. Samsung: **Settings → Connections → Mobile Hotspot and Tethering**.","Turn the hotspot off when you finish."]
     }}
   ], proof:"You know your monthly data use and your biggest app. Data saving is set up where you pay for data. At least one map, playlist or folder is ready to use offline."},
   read:[
     {book:"wss", where:"Background reading: Section 1.2 “Computer Hardware and Networks”, subsection “Networks” (the book doesn’t cover data saving or offline use)"}
   ]
  }
  ],
  checkpoint:["t1u4-q02","t1u4-q08","t1u4-q11","t1u4-q17","t1u4-q14","t1u4-q24","t1u4-q34","t1u4-q32","t1u4-q35","t1u4-q39","t1u4-q43","t1u4-q26"],
  cpBank:[
    {id:"t1u4-cp01", lesson:"t1u4-l1", level:1, q:"Raúl’s messaging app sends and receives messages normally, but one news website won’t load. What is the most likely explanation?", options:[
      {t:"His internet connection is down, so nothing can load", why:"If the internet were down, the messaging app would stop too. It still works, so the connection is fine."},
      {t:"The web is broken everywhere", why:"Other services on the same internet are working. One site failing points to that site."},
      {t:"That site has a problem; his internet is fine", ok:true, why:"The internet is the delivery system, and the web is one service on it. One site failing while other services work points to that site."},
      {t:"His Wi-Fi signal is too weak to load websites", why:"The messaging app uses the same Wi-Fi and works fine. A weak signal would affect it too."}
    ]},
    {id:"t1u4-cp02", lesson:"t1u4-l4", level:1, q:"On enrollment day, a college website shows “503 Service Unavailable”. What does this most likely mean for Abebe?", options:[
      {t:"He typed the address wrong, so the page doesn’t exist", why:"A wrong address usually gives a 404. Codes starting with 5 point to a problem at the server."},
      {t:"The site is busy or down for now, so he should try later", ok:true, why:"503 means the service is temporarily unavailable. It is the website’s problem, not his, and it is usually temporary."},
      {t:"He isn’t allowed to see the page, so the college has blocked him", why:"“Not allowed” is 403 Forbidden. 503 means the server can’t handle the request right now."},
      {t:"His own internet connection has failed for a moment", why:"To show a 503, the server had to answer him. So his connection worked."}
    ]},
    {id:"t1u4-cp03", lesson:"t1u4-l10", level:1, q:"Mosese’s earbuds are connected to his phone by Bluetooth. The phone’s Wi-Fi and mobile data are both switched off. Can he stream a new song from an online music service?", options:[
      {t:"Yes, because Bluetooth connects the earbuds to the internet", why:"Bluetooth links two nearby devices to each other. It doesn’t, by itself, get anything online."},
      {t:"Yes, because the earbuds have their own internet connection", why:"Earbuds rely on the phone. The phone needs Wi-Fi or mobile data to reach the music service."},
      {t:"No, because earbuds only work while the phone has Wi-Fi on", why:"The earbuds would still play songs already downloaded to the phone. What’s missing is an internet connection for new songs."},
      {t:"No, because the phone has no internet connection at all", ok:true, why:"Bluetooth only links the phone and earbuds. To stream, the phone needs Wi-Fi or mobile data."}
    ]},
    {id:"t1u4-cp04", lesson:"t1u4-l6", level:2, q:"Zara signs in to a website that uses HTTPS. Her packets pass through about fifteen routers on the way. What can those routers read?", options:[
      {t:"Everything, including her password", why:"With HTTPS, the content is encrypted. Routers along the way can’t read her password or messages."},
      {t:"The addresses in each header, but not the encrypted content", ok:true, why:"Routers read the header, like the writing on an envelope, to decide where to send a packet. HTTPS keeps the payload unreadable to them."},
      {t:"Nothing at all, not even where the packet is going", why:"Routers must read the destination address to forward the packet. Without it, nothing could be delivered."},
      {t:"Only her password, because sign-in data travels outside the encryption", why:"Sign-in details travel inside the encrypted content like everything else. Routers can’t read them."}
    ]},
    {id:"t1u4-cp05", lesson:"t1u4-l7", level:2, q:"This morning a bakery moved its website to a new server with a new IP address. By lunch, Ravi sees the new site, but his sister, on a different ISP, still sees the old one. Why?", options:[
      {t:"His sister’s browser can’t show new websites", why:"Her browser works. It is getting the old address from somewhere that hasn’t updated yet."},
      {t:"The bakery made two versions of its website, one for each internet provider", why:"There is one website. The difference is in which address each person’s lookup returns."},
      {t:"Old DNS answers are cached, and resolvers update at different times", ok:true, why:"Browsers, devices and resolvers remember recent DNS answers. Her resolver may still hold the old address for a while."},
      {t:"Her IP address is blocked by the bakery", why:"Being blocked would show an error, not the old site. She is being sent to the old address."}
    ]},
    {id:"t1u4-cp06", lesson:"t1u4-l3", level:2, q:"Wanjiru’s router is inside a metal cabinet in a corner of the hallway. Her laptop works well next to it, but Wi-Fi is weak in her bedroom. What is the best first step?", options:[
      {t:"Hide the network name so fewer neighbors use the signal", why:"Hiding the network name doesn’t improve coverage, and it isn’t real protection either."},
      {t:"Pay for a faster internet plan so the signal reaches every room", why:"Her laptop works well next to the router, so the plan is fine. The problem is how far the Wi-Fi reaches."},
      {t:"Move the router out of the cabinet, to a central, higher spot", ok:true, why:"Metal blocks signals, and corners waste coverage. Better placement is free and often fixes weak rooms."},
      {t:"Switch every device to the 6 GHz band", why:"Higher bands carry more data but reach less far through walls. That would likely make the bedroom worse."}
    ]},
    {id:"t1u4-cp07", lesson:"t1u4-l9", level:2, q:"Yuki adds shoes to a cart on a shop website without signing in. She closes the tab. The next day the shoes are still in her cart. What made this possible?", options:[
      {t:"A cookie her browser stored and then sent back on her next visit", ok:true, why:"A cookie works like a coat-check ticket. The browser shows it on each visit, so the site can find her cart."},
      {t:"The browser cache saved a copy of the shop’s logo and pages", why:"The cache stores copies of files such as images and style sheets to load pages faster. It doesn’t tell the site who she is."},
      {t:"The site recognized her IP address", why:"IP addresses change and are often shared, so they are a poor way to recognize one person. Cookies do this job."},
      {t:"DNS remembered what she put in the cart for the next visit", why:"DNS only turns names into IP addresses. It knows nothing about carts."}
    ]},
    {id:"t1u4-cp08", lesson:"t1u4-l5", level:2, q:"Kalani edits videos at home. Her plan is 500 Mbps down and 20 Mbps up. Films stream perfectly, but sending large files to clients is slow. Which change would help most?", options:[
      {t:"A plan with an even faster download speed", why:"Download speed is already high and isn’t her problem. Sending files uses upload."},
      {t:"A plan with a much faster upload speed", ok:true, why:"Sending files is uploading. Her connection is asymmetric, so a plan with more upload speed (perhaps one that is the same in both directions) fixes the slow part."},
      {t:"Turning on Low Data Mode", why:"Low Data Mode reduces background data use. It doesn’t make her uploads faster."},
      {t:"Clearing her browser cache", why:"The cache affects how web pages load. It has nothing to do with upload speed."}
    ]},
    {id:"t1u4-cp09", lesson:"t1u4-l2", level:3, q:"Arjun and his neighbor each see `192.168.1.20` as their laptop’s address. A “what is my IP” search shows a different address for each home. Arjun worries someone copied his address. What is true?", options:[
      {t:"Someone has copied his address, so he should change his Wi-Fi password now", why:"Nothing was copied. Private addresses are reused in millions of homes by design."},
      {t:"The two laptops will keep receiving each other’s packets", why:"Private addresses never appear on the internet itself. Each router uses its own public address, so packets reach the right home."},
      {t:"They are private addresses; each home’s router has its own public one", ok:true, why:"`192.168.x.x` is a private range. Each router swaps it for its own public address (NAT), so the same private number in two homes causes no clash."},
      {t:"It means both homes share one router", why:"Each home has its own router, which is why the “what is my IP” results differ."}
    ]},
    {id:"t1u4-cp10", lesson:"t1u4-l5", level:3, q:"Bruno’s video call needs about 4 Mbps of upload. His plan gives 10 Mbps up. During the call, his laptop starts a cloud backup that tries to use 8 Mbps of upload. What happens, and what is the best fix?", options:[
      {t:"Nothing changes, because the call uses download, not upload", why:"His own camera and microphone are sent out, so a call uses upload as well as download."},
      {t:"Together they need 12 Mbps, so the call may freeze; he should pause the backup", ok:true, why:"4 + 8 = 12 Mbps, which is more than 10. The upload is full. Pausing the backup (or scheduling it for the night) frees room for the call."},
      {t:"The call may freeze, so he should clear his browser cookies and cache", why:"Cookies don’t affect upload. The backup is taking the upload the call needs."},
      {t:"The call is fine, because 10 Mbps is more than the 4 Mbps it needs", why:"That ignores the backup. Both share the same 10 Mbps upload, and together they need more."}
    ]},
    {id:"t1u4-cp11", lesson:"t1u4-l4", level:3, q:"Niamh sees two different errors. On every site: “This site can’t be reached” with the code `DNS_PROBE_FINISHED_NXDOMAIN`. Later, on one old link: “404 Not Found”. Which statement is correct?", options:[
      {t:"Both mean her internet connection is broken", why:"A 404 means the server answered, so the connection worked. Only the first error stopped her reaching any server."},
      {t:"Both mean the websites are down", why:"A 404 means the server is up but that page doesn’t exist. The first error happens before any server is reached."},
      {t:"The first is a problem at the website’s server; the second means DNS failed", why:"It is the other way round. A code containing DNS means the name lookup failed; 404 is the server’s answer."},
      {t:"The first is a failed name lookup; the second is a missing page", ok:true, why:"Without DNS the browser can’t find any server. A 404 comes from a server that was reached but has no page at that address."}
    ]},
    {id:"t1u4-cp12", lesson:"t1u4-l8", level:3, q:"Paulo buys cheap smart bulbs. Their maker rarely releases firmware updates. What is the best way to protect the laptops and phones on his home network?", options:[
      {t:"Put the bulbs on the router’s guest network, away from other devices", ok:true, why:"A guest network keeps visitors and smart gadgets separate from laptops and phones. If a bulb is attacked, it can’t reach them. Bulbs only need the internet, so nothing stops working."},
      {t:"Hide the Wi-Fi network name so that attackers can’t find the bulbs at all", why:"Hiding the name doesn’t stop anyone finding a network. It isn’t real protection."},
      {t:"Switch the router to WEP so the bulbs connect more easily", why:"WEP is an old, weak security setting. It would make the whole network less safe."},
      {t:"Turn on UPnP so the bulbs can set up the router themselves", why:"UPnP lets gadgets open a door from the internet into your network without asking you. Guidance says to turn it off if you don’t need it."}
    ]},
  ],
  codex:[
   {id:"how-the-internet-works", title:"How the internet works", aka:["internet","network of networks","ISP","LAN","WAN","internet vs web"], tags:["networks","basics"],
    summary:"The internet is a network of separately owned networks that pass each other’s data, using shared rules.",
    levels:{
     starter:[
      "A [[network]] is devices connected so they can share data: your phone, laptop and printer on home Wi-Fi form one. The [[internet]] is millions of networks joined together, which is why it’s called a **network of networks**.",
      "Nobody owns the whole thing. Your [[isp|internet service provider (ISP)]] connects your home or phone to its network; it connects to other networks; and so on around the world. They all follow the same rules, called [[protocol|protocols]], so any device can talk to any other.",
      "The internet is the delivery system. The World Wide Web, email, video calls, games and app updates are services that travel over it. That’s why one website can be down while your messaging app still works.",
      {key:"Think of the internet as the world’s road network, and the web as just one kind of traffic on it."}
     ],
     builder:[
      {table:[
        ["Term","Meaning"],
        ["[[lan|LAN]]","A local network in one place: a home, an office, a café"],
        ["[[wan|WAN]]","A network spanning long distances, such as an ISP’s national network"],
        ["[[isp|ISP]]","The company that connects you: home broadband or mobile provider"],
        ["[[router|Router]]","A device that passes data between networks"],
        ["[[protocol|Protocol]]","An agreed set of rules for communicating"]
      ]},
      "Data travels as small [[packet|packets]] (see {{packets-routing}}). From your device, packets go to your home router, then to your ISP, then through other networks’ routers to the destination: often a server in a data center (see {{cables-data-centres}}). Replies come back the same way.",
      "How you reach your ISP varies: fiber, cable, a phone line (DSL), cell towers (4G/5G) or satellite. Usually only the first stretch is wireless; after that, the data travels almost entirely on cables.",
      "Useful diagnosis: if one website fails but other apps work, the internet is fine and that site has a problem. If nothing works on any device at home, the problem is between your router and the internet (see {{home-network}}). If websites fail but things already running continue, suspect DNS (see {{dns}}).",
      "Organizations publish their own networks’ rules for joining, but the core protocols are open standards, published by bodies such as the Internet Engineering Task Force (IETF). That openness is why devices from different makers, running different software, can all exchange data."
     ],
     pro:[
      "Technically, the internet is a set of independently operated networks called **autonomous systems** (ISPs, universities, large companies, cloud providers). They exchange traffic either by paying a larger provider for **transit** or by **peering**, an agreement to swap traffic directly, often at an internet exchange point where many networks meet in one building.",
      "Routes between autonomous systems are announced with the **Border Gateway Protocol (BGP)**. Each network tells its neighbors which address ranges it can reach. Mistakes or deliberate false announcements can send traffic the wrong way for a while; such incidents are why large outages sometimes affect services far from where the error happened.",
      "The protocols are usually described in layers: physical links (fiber, radio), local delivery (Ethernet, Wi-Fi), **IP** for addressing and routing across networks, **TCP** or **UDP** for delivering data between programs (TCP adds reliability and ordering; UDP is lighter, suited to live audio and video), and application protocols such as HTTP, DNS and email protocols on top.",
      "IP is a **best-effort** service: it doesn’t promise delivery. Reliability is added at the ends, by the devices themselves. This “smart edges, simple core” design is a big reason the internet scaled so well and survives failures.",
      {tip:"When troubleshooting, think in layers: is the device connected (Wi-Fi/cable)? Does it have an address? Can it reach the router? Can it resolve names (DNS)? Does the particular service answer? Each “yes” narrows the problem."}
     ]
    },
    related:["packets-routing","cables-data-centres","home-network","how-the-web-works"],
    read:[{book:"wss", where:"Section 1.2 “Computer Hardware and Networks”, subsection “Networks”"}],
    sources:[{t:"MDN: How does the Internet work?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work"},{t:"OpenStax Workplace Software and Skills, 1.3 The Internet, Cloud Computing, and the Internet of Things (LibreTexts mirror)", url:"https://workforce.libretexts.org/Bookshelves/Information_Technology/Computer_Applications/Workplace_Software_and_Skills_(OpenStax)/01%3A_Technology_in_Everyday_Life_and_Business/1.03%3A_The_Internet_Cloud_Computing_and_the_Internet_of_Things"}], checked:"2026-11"},

   {id:"packets-routing", title:"Packets and routing", aka:["packet","packet switching","routing","TCP","UDP","traceroute","hops"], tags:["networks"],
    summary:"How data is split into addressed, numbered packets and passed router by router to its destination.",
    levels:{
     starter:[
      "Everything you send online is split into small chunks called [[packet|packets]]. Imagine posting a long manuscript as many numbered envelopes: each has the destination and return address on it, they may travel in different vans, and the receiver puts them back in order and asks for any missing ones.",
      "Each packet has a **header** (addresses, a sequence number and other details) and a **payload** (a piece of your actual data).",
      "A [[router]] reads the destination in the header and sends the packet one step closer. The next router does the same. No router knows the whole route, only the best next step, so traffic can flow around broken links.",
      {key:"Your photo doesn’t travel as one piece. It travels as thousands of packets, possibly by different paths, and is rebuilt at the end."}
     ],
     builder:[
      {ex:"A 3 MB photo split into packets carrying 1,500 bytes each:\n3,000,000 bytes ÷ 1,500 bytes = 2,000 packets.", label:"Worked example"},
      "Where the postal analogy misleads:",
      {list:[
        "The sender keeps the original; packets are copies made of signals.",
        "Each hop takes a tiny fraction of a second, not days.",
        "Lost packets are noticed and resent automatically for files and web pages (by **TCP**).",
        "For live calls and live video, late packets are often skipped rather than resent, which causes glitches."
      ]},
      "You can see routing in action. On Windows, `tracert example.com` in Command Prompt lists each router (hop) on the way and how long each took to reply; on a Mac, `traceroute example.com` in Terminal does the same. Lines of `*` simply mean a router chose not to reply.",
      "Routers read the header to forward a packet; they don’t need the payload. With HTTPS, the payload of web traffic is encrypted, so routers along the route can’t read the page content, passwords or messages (see {{public-wifi-https}}).",
      "Why split data at all? Small packets let many people share the same links fairly: your video call’s packets slot in between someone else’s download instead of waiting for it to finish. And if something goes wrong, only a small piece needs resending, not the whole file."
     ],
     pro:[
      "**Packet switching** (sharing links among many packets from many users) replaced the telephone network’s **circuit switching** (reserving a line for each call). It uses links far more efficiently and survives failures, at the cost of variable delay.",
      "IP packets carry source and destination addresses, a time-to-live (TTL) counter that each router decreases (so lost packets don’t loop forever), and a protocol field. Traceroute works by sending packets with TTL 1, 2, 3… and recording which router reports each expiry.",
      "**TCP** numbers bytes, acknowledges what arrives, resends what’s lost and slows down when the network is congested. **UDP** just sends; applications such as voice and video calls add their own handling, preferring timeliness to completeness. Newer protocols such as QUIC (used by HTTP/3) build reliable, encrypted delivery on top of UDP.",
      "Maximum packet size on most links is limited (Ethernet’s standard payload is 1,500 bytes), so large data always becomes many packets. Routers keep **routing tables** of address prefixes, not individual devices, which is what lets the system scale.",
      "When packets queue up behind a busy link, delay rises; when queues overflow, packets are dropped. Excessive buffering in home routers can make delay soar during big uploads (sometimes called bufferbloat), which is why calls suffer when someone starts a backup."
     ]
    },
    related:["how-the-internet-works","ip-addresses","bandwidth-latency"],
    read:[{book:"wss", where:"Section 1.3, subsection “The Internet: From Inception to Today” (packet switching)"}],
    sources:[{t:"MDN: How the web works (packets)", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"},{t:"MDN: How does the Internet work?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work"}], checked:"2026-11"},

   {id:"cables-data-centres", title:"Cables, data centers and the physical cloud", aka:["undersea cables","submarine cables","data centers","the cloud","servers"], tags:["networks","cloud"],
    summary:"The physical internet: fiber and undersea cables, cell towers and satellites, and the data centers where the cloud lives.",
    levels:{
     starter:[
      "The internet is mostly cables. Wireless links (Wi-Fi, mobile data, satellite) usually cover only the first short stretch from your device. After that, data travels through cables, much of it as light in thin glass fibers.",
      "Between continents, data crosses the sea floor in [[undersea-cable|undersea cables]]. TeleGeography, which maps them, counts more than 600 active and planned cables, and says most are about as thick as a garden hose along most of their route.",
      "[[cloud|The cloud]] means using computers owned by a company over the internet. Those computers are in [[data-center|data centers]]: secure buildings full of servers and storage drives, with powerful cooling and backup power.",
      {key:"Your cloud photos are on real drives in real buildings, reached through real cables."}
     ],
     builder:[
      {table:[
        ["Link","How it works","Notes"],
        ["Fiber","Light pulses in glass","Highest capacity; used for most long-distance links"],
        ["Cable / DSL","Electrical signals on cable-TV or phone lines","Common for homes"],
        ["Mobile (4G/5G)","Radio to a cell tower, then cables","Works on the move"],
        ["Satellite","Radio to a satellite and back down","Reaches remote places; small share of international traffic"]
      ]},
      "According to TeleGeography, submarine cables suffer roughly 200 faults a year worldwide, most caused by fishing gear and ship anchors; sabotage and shark bites are very rare. Because traffic can be rerouted, most faults go unnoticed, but regions with few cables can see slowdowns until a repair ship mends the break.",
      "Inside data centers, providers usually keep several copies of data, often in separate buildings or regions, so a broken drive or local power cut doesn’t lose your files. This is also why a provider outage can affect millions of people at once, and why cloud files need a connection unless you’ve made them available offline (see {{cloud-storage}}).",
      "A data center’s location matters for latency (nearer is quicker; see {{bandwidth-latency}}) and sometimes for law: rules about personal data can depend on which country stores it.",
      "Cell towers are themselves linked to the provider’s network by fiber or point-to-point radio, so even mobile data spends most of its journey on cables."
     ],
     pro:[
      "TeleGeography estimated over 1.5 million kilometers of submarine cable in service in early 2026. Ownership has shifted: traditionally consortia of telecom carriers built cables, but large content and cloud companies are now major investors in new systems. Satellites remain important for remote areas and broadcasting, but carry only a small share of international capacity; the FCC figure TeleGeography cites is 0.37% of US international capacity.",
      "Cloud providers divide their infrastructure into **regions** (geographic areas) and, within them, separate facilities with independent power and networking, so services can survive the loss of one building. Customers and services choose regions for latency, resilience and legal reasons.",
      "Content delivery networks (CDNs) keep copies of popular content (video, images, software updates) in many cities close to users, so most of what you stream or download doesn’t cross an ocean at all. That’s a large part of why everyday browsing feels fast even to distant sites.",
      "Data centers use a great deal of electricity, much of it for cooling. Efficiency is often reported as **PUE** (power usage effectiveness): total facility power divided by the power used by the computing equipment, where 1.0 would be perfect.",
      {tip:"When a big online service goes down, check its official status page from another connection. If it’s a provider outage, there’s nothing to fix on your side."}
     ]
    },
    related:["how-the-internet-works","cloud-storage","bandwidth-latency"],
    read:[{book:"wss", where:"Section 1.3, subsection “The Cloud and Cloud Computing”"}],
    sources:[{t:"TeleGeography: Submarine Cable Frequently Asked Questions", url:"https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions"},{t:"OpenStax Workplace Software and Skills, 1.3 (LibreTexts mirror)", url:"https://workforce.libretexts.org/Bookshelves/Information_Technology/Computer_Applications/Workplace_Software_and_Skills_(OpenStax)/01%3A_Technology_in_Everyday_Life_and_Business/1.03%3A_The_Internet_Cloud_Computing_and_the_Internet_of_Things"}], checked:"2026-11"},

   {id:"ip-addresses", title:"IP addresses", aka:["IPv4","IPv6","public IP","private IP","NAT","what is my IP"], tags:["networks","addresses"],
    summary:"The numeric addresses that let packets find devices: IPv4 and IPv6, public and private, and why they change.",
    levels:{
     starter:[
      "An [[ip-address|IP address]] is the address on every packet that tells routers where to deliver it. Your device gets one when it joins a network, and gets a different one on a different network, the way your postal address changes when you move.",
      "An [[ipv4|IPv4]] address is four numbers from 0 to 255 separated by dots, like `192.168.1.23`. There are only about 4.3 billion possible IPv4 addresses, which isn’t enough for today’s world, so the newer [[ipv6|IPv6]] uses much longer addresses written with colons, like `2001:db8::1`.",
      "At home you usually have two kinds: a [[private-ip-address|private address]] for each device inside your network, and one [[public-ip-address|public address]] for your router, which is what websites see.",
      {key:"Inside your home: private addresses. To the rest of the internet: your router’s public address."}
     ],
     builder:[
      {table:[
        ["","IPv4","IPv6"],
        ["Length","32 bits (4 bytes)","128 bits"],
        ["Possible addresses","4,294,967,296","About 3.4 × 10³⁸"],
        ["Looks like","`192.168.1.23`","`2001:db8:85a3::8a2e:370:7334`"]
      ]},
      "Private IPv4 ranges (reserved by RFC 1918): `10.0.0.0`–`10.255.255.255`, `172.16.0.0`–`172.31.255.255` and `192.168.0.0`–`192.168.255.255`. Your router hands these out automatically and translates between them and its public address (**NAT**: network address translation).",
      "Why addresses change: joining a different network; switching between Wi-Fi and mobile data; your ISP assigning a new **dynamic** public address; or using a VPN, which shows websites the VPN’s address (see {{public-wifi-https}}). Some businesses pay for a **static** address that stays fixed.",
      "To find yours: your device’s Wi-Fi details show its private address and the router’s address; searching “what is my IP address” shows your public one.",
      {warn:"An IP address typically reveals your ISP and an approximate area, not your street. But ISPs keep records linking addresses to customers, which can be disclosed under legal process."},
      "Day to day, most devices use IPv4 and IPv6 side by side automatically. If a website and your ISP both support IPv6, your device may use it without you noticing; nothing changes in how you browse. And because each IPv4 number is one byte, it runs from 0 to 255: an address such as `192.168.1.256` is impossible."
     ],
     pro:[
      "Address blocks are distributed hierarchically: IANA allocates large blocks to five Regional Internet Registries (such as the RIPE NCC for Europe, the Middle East and parts of Central Asia), which allocate to ISPs and organizations, which assign to customers. The registries have exhausted, or nearly exhausted, their free pools of new IPv4 addresses, so most IPv4 space now changes hands through transfers.",
      "Prefix notation (CIDR) describes ranges: `192.168.1.0/24` means the first 24 bits are fixed, giving 256 addresses. IPv6 networks normally use /64 subnets, and ISPs often give a customer site a whole /48 or /56, enough for vast numbers of devices.",
      "Because of scarcity, many mobile and some broadband providers use **carrier-grade NAT**, sharing one public IPv4 address among many customers. That complicates hosting services at home and makes IP-based identification less reliable. IPv6 removes the need for NAT, though home routers still block unsolicited incoming connections with a firewall.",
      "Devices often have several addresses at once: an IPv4 private address, a public IPv6 address, and temporary IPv6 “privacy addresses” that change regularly to make tracking harder. Phones and computers can also use a private, randomized hardware (MAC) address per Wi-Fi network for the same reason.",
      "Reserved ranges for documentation (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` and `2001:db8::/32`) are safe to use in examples because they never belong to real devices."
     ]
    },
    related:["dns","home-network","packets-routing"],
    read:[{book:"wss", where:"Section 1.3, subsection “The Internet: From Inception to Today”"}],
    sources:[{t:"RIPE NCC: Understanding IP Addressing and CIDR Charts", url:"https://www.ripe.net/about-us/press-centre/understanding-ip-addressing/"},{t:"IETF RFC 1918: Address Allocation for Private Internets", url:"https://datatracker.ietf.org/doc/html/rfc1918"}], checked:"2026-11"},

   {id:"dns", title:"DNS: the Domain Name System", aka:["DNS","DNS resolver","name server","DNS cache","DNS outage","Private DNS"], tags:["networks","web"],
    summary:"How names like example.org are turned into IP addresses, and why DNS failures look like the whole internet is down.",
    levels:{
     starter:[
      "Your phone’s contacts list lets you tap a name instead of remembering a number. [[dns|DNS]] does the same for the internet: you type a [[domain-name|domain name]] like `example.org`, and DNS finds its IP address so your device knows where to send packets.",
      "Your device asks a [[dns-resolver|DNS resolver]], usually run by your ISP, to look the name up. Answers are remembered for a while (cached), so most lookups are instant.",
      "Because almost everything starts with a lookup, a broken resolver makes it seem as if the internet is down: websites show “server not found” even though your connection is fine.",
      {key:"DNS turns names into numbers. When it fails, new things stop working while things already running carry on."}
     ],
     builder:[
      "A full lookup, when nothing is cached:",
      {ol:[
        "Your device asks its resolver: “Where is library.example.org?”",
        "The resolver asks a **root server**, which points it to the servers for `.org`.",
        "The `.org` servers point it to the **name servers** for `example.org`.",
        "Those servers give the address. The resolver passes it on and caches it for the time the domain owner set."
      ]},
      "Signs of a DNS problem: errors mentioning DNS or “server not found” on every site; full Wi-Fi bars; a call or stream that was already running keeps going; everything works on mobile data.",
      "What to do: try another device; restart the router (Microsoft suggests unplugging the router and modem for at least 30 seconds); check your ISP’s status page using mobile data. Advanced users can switch to a different resolver: several organizations run free public ones, and Android’s **Settings → Network & internet → Private DNS** (location varies by phone maker) lets you choose an encrypted DNS provider.",
      {tip:"Caching explains why a website that just moved can work for one person and not another: their resolvers remembered the old address for different lengths of time."},
      "Your home router often acts as a middleman, passing your devices’ questions to the ISP’s resolver and caching the answers itself. That’s one reason restarting it can clear a stuck DNS problem."
     ],
     pro:[
      "ICANN defines a resolver as a DNS server that resolves host names on behalf of clients, starting at the top of the hierarchy and caching results. Your device runs only a small **stub resolver** that forwards questions to a **recursive resolver**, which does the walk from root to top-level domain to **authoritative** name servers.",
      "DNS stores different **record types**: `A` (IPv4 address), `AAAA` (IPv6 address), `CNAME` (an alias), `MX` (mail servers for the domain), `TXT` (text used, for example, to prove domain ownership and publish email-authentication policies). Each record has a **TTL** (time to live) that sets how long it may be cached.",
      "Traditional DNS queries are unencrypted, so the network can see (and sometimes alter) which names you look up. **DNS over HTTPS** and **DNS over TLS** encrypt queries to the resolver; browsers and operating systems increasingly support them. **DNSSEC** adds digital signatures so resolvers can verify answers haven’t been forged, a separate protection from encryption.",
      "Because DNS controls where names point, attackers target it: changing a router’s DNS setting (one reason to secure router admin access; see {{router-security}}), hijacking a domain’s registrar account, or registering expired domains that old links still use.",
      {tip:"On Windows, `nslookup example.org` shows which resolver answered and what it returned; `ipconfig /flushdns` clears the local cache. On a Mac, `nslookup` works in Terminal."}
     ]
    },
    related:["ip-addresses","domains-urls","how-the-web-works","router-security"],
    read:[{book:"wss", where:"Section 1.3, subsection “The Internet: From Inception to Today” (domain name system)"}],
    sources:[{t:"ICANN: Acronyms and Terms, Resolver", url:"https://www.icann.org/en/icann-acronyms-and-terms/resolver-en"},{t:"MDN: What is a domain name?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name"},{t:"Microsoft Support: Fix Wi-Fi connection issues in Windows", url:"https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows"}], checked:"2026-11"},

   {id:"domains-urls", title:"Domain names and top-level domains", aka:["domain name","TLD","top-level domain","ccTLD","gTLD","registrar"], tags:["web","networks"],
    summary:"How domain names are structured, what top-level domains are, and what they do and don’t tell you.",
    levels:{
     starter:[
      "A [[domain-name|domain name]] is the human-friendly name of a website or service, like `example.org`. DNS turns it into an IP address (see {{dns}}).",
      "Read it from the right. The last part, `.org`, is the [[top-level-domain|top-level domain (TLD)]]. The part before it, `example`, is the name someone registered. Anything further left, like `news.` in `news.example.org`, is a subdomain the owner chose.",
      "Some TLDs are generic (`.com`, `.org`, `.net`), some belong to countries (`.jp`, `.de`, `.br`), and some are restricted (`.gov`, `.edu`).",
      "To check who really runs a website from its full address, see {{url-anatomy}}.",
      {key:"The TLD is the right-most part. The registered domain is the TLD plus the name just before it."},
      "Domain names aren’t case-sensitive, and they can’t contain spaces."
     ],
     builder:[
      {table:[
        ["Kind","Examples","Notes"],
        ["Generic","`.com`, `.org`, `.net`, `.shop`, `.app`","Open to almost anyone"],
        ["Country code","`.jp`, `.de`, `.ng`, `.br`, `.uk`","Two letters; rules vary by country"],
        ["Second-level endings","`.co.uk`, `.com.au`, `.co.jp`","Behave like one ending"],
        ["Restricted","`.gov`, `.edu`","Only eligible organizations"]
      ]},
      "Domains are rented, not bought. You pay a **registrar** for the right to use a name, usually yearly, and renew to keep it. If an organization lets a domain lapse, someone else may register it, and old links or email addresses at that domain may then lead to the new owner.",
      "What a TLD does **not** tell you: whether a site is trustworthy (scams use every ending), or where a business is based (`.tv` is Tuvalu’s code and `.io` the British Indian Ocean Territory’s, yet both are used worldwide).",
      "Domain labels can be up to 63 characters and are case-insensitive: `Example.ORG` and `example.org` are the same domain.",
      "When you see an unfamiliar domain, ask whether it’s the one you expected for that organization. Banks, governments and shops usually keep the same registered domain everywhere, with subdomains for different services (`help.`, `login.`, `shop.`). A different registered domain, even one containing the brand’s name, belongs to someone else until proven otherwise."
     ],
     pro:[
      "The DNS is a tree. The root is above all TLDs; each TLD is run by a **registry**, which keeps the authoritative list of registered names and their name servers. Registrars sell registrations to the public and pass them to the registry. ICANN coordinates the root and the policies for generic TLDs; country-code TLDs set many of their own rules.",
      "Where the registrable part of a name starts isn’t always obvious, because some registries offer second-level registrations (`.co.uk`). Browsers rely on the **Public Suffix List** to work out which part is the registrable domain, which affects security boundaries such as which sites may share cookies.",
      "Internationalized domain names allow non-Latin scripts. Underneath, they’re encoded as **punycode** strings beginning `xn--`. Browsers may display that encoded form when a name mixes look-alike characters from different scripts, to defend against homograph attacks.",
      "Registration data (who owns a domain) is looked up with WHOIS or its successor, RDAP; much personal data is now redacted for privacy, so ownership may not be visible.",
      {tip:"Organizations should set domains to auto-renew and protect registrar accounts with strong sign-in, because losing a domain can redirect all its email and web traffic."},
      "Brand owners often register common misspellings and other endings of their name defensively, but they can’t cover every possibility."
     ]
    },
    related:["dns","url-anatomy","ip-addresses"],
    sources:[{t:"MDN: What is a domain name?", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name"},{t:"ICANN: Understanding the Internet’s Domain Name System (infographic)", url:"https://www.icann.org/en/system/files/files/dns-infographic-13sep22-en.pdf"}], checked:"2026-11"},

   {id:"wifi-mobile-data", title:"Wi-Fi, mobile data, hotspots and Bluetooth", aka:["Wi-Fi bands","2.4 GHz","5 GHz","6 GHz","Wi-Fi 6E","Wi-Fi 7","hotspot","tethering","cellular data","Bluetooth"], tags:["networks","wireless"],
    summary:"The wireless ways your devices connect, their trade-offs, and when to use each.",
    levels:{
     starter:[
      "[[wifi|Wi-Fi]] links your devices by radio to a nearby router or access point. It covers only that short link; the router then connects to the internet.",
      "[[mobile-data|Mobile data]] links your phone by radio to your mobile provider’s cell towers (4G, 5G). It works almost anywhere with coverage, but most plans have a monthly [[data-cap|data cap]].",
      "A [[hotspot]] shares a connection: your phone’s personal hotspot lets a laptop use the phone’s mobile data.",
      "Bluetooth connects two nearby devices directly, such as a phone and headphones. It isn’t an internet connection on its own.",
      {key:"Wi-Fi gets you to the router; mobile data gets you to the provider; Bluetooth gets you to the device next to you."},
      "Phones switch between them automatically, usually preferring Wi-Fi when a known network is available."
     ],
     builder:[
      {table:[
        ["Band","Strengths","Trade-offs"],
        ["2.4 GHz","Longer range, better through walls; supported by most smart-home gadgets","Slower; shared with microwaves, cordless phones and Bluetooth"],
        ["5 GHz","Faster, less interference","Shorter range"],
        ["6 GHz","Most room, least congestion","Needs Wi-Fi 6E, 7 or 8 devices; similar range to 5 GHz; not available everywhere"]
      ]},
      "Apple and Google recommend one network name across all bands, so devices choose automatically. Wi-Fi generations are numbered by the Wi-Fi Alliance: Wi-Fi 4, 5, 6, 6E and 7, and the first Wi-Fi 8 routers went on sale in late 2026. A connection works at the highest level both ends support.",
      "Hotspot good practice: set a strong password; turn it off when done; keep the phone charged; mark the connection as metered or low-data on the laptop so updates and backups don’t eat the allowance; check whether your plan limits hotspot use. Android’s help notes that a Wi-Fi hotspot can share with up to 10 devices and that some carriers limit or charge for tethering.",
      "Bluetooth uses the 2.4 GHz band. Its range depends heavily on the devices; the Bluetooth Special Interest Group says it can be anywhere from under a meter to over a kilometer. For headphones and keyboards, expect roughly a room.",
      "When Wi-Fi is weak, some phones switch to mobile data on their own (iPhone calls this Wi-Fi Assist; many Android phones have a similar option), which can use your allowance without warning."
     ],
     pro:[
      "Higher frequencies carry more data but are absorbed more by walls and travel less far. The Wi-Fi Alliance notes that 6 GHz and 5 GHz have essentially identical propagation; the gain at 6 GHz is spectrum: room for wide 80 MHz and 160 MHz channels with little congestion. Rules for 6 GHz vary by country, and some regions allow only part of the band.",
      "The Wi-Fi Alliance requires Wi-Fi CERTIFIED 6E products to use current security: WPA3 for private networks and Enhanced Open for open guest networks. So a router’s 6 GHz network won’t accept older security modes.",
      "Wi-Fi 7 adds features such as multi-link operation (using several bands at once) and even wider channels on 6 GHz. Real-world speed depends far more on distance, walls and the number of active devices than on headline figures.",
      "Mobile networks hand your phone between cell towers as you move; 5G uses a range of frequencies, from low bands with wide coverage to high bands with very high capacity but short range. Wi-Fi calling lets phones carry calls over Wi-Fi where mobile signal is weak.",
      "Tethering can also run over USB or Bluetooth. Android’s help notes that Macs can’t tether to Android over USB. Bluetooth tethering works but is much slower than a Wi-Fi hotspot."
     ]
    },
    related:["home-network","router-security","saving-data-offline","bandwidth-latency"],
    sources:[{t:"Microsoft Support: Wi-Fi and your home layout", url:"https://support.microsoft.com/en-us/windows/experience/connectivity-networking/wi-fi-and-your-home-layout"},{t:"Wi-Fi Alliance: Wi-Fi 6E, the details you need to know", url:"https://www.wi-fi.org/beacon/chuck-lukaszewski/wi-fi-6e-the-details-you-need-to-know"},{t:"Bluetooth SIG: Understanding Bluetooth Range", url:"https://www.bluetooth.com/learn-about-bluetooth/key-attributes/range/"}], checked:"2026-12"},

   {id:"home-network", title:"Your home network: modem, router and mesh", aka:["modem","router","access point","ONT","gateway","mesh Wi-Fi","extender","restart router"], tags:["networks","home"],
    summary:"What each box at home does, how to get good coverage, and how to find where a connection problem lies.",
    levels:{
     starter:[
      "Most homes have one or two boxes that do several jobs:",
      {list:[
        "A [[modem]] translates between your provider’s line (fiber, cable, phone line or 5G) and normal network data.",
        "A [[router]] joins your home network to the internet, gives each device a private address and directs traffic.",
        "A **Wi-Fi access point** makes the wireless signal, usually built into the router."
      ]},
      "Often your ISP gives you one box that does all of these. If Wi-Fi doesn’t reach every room, a [[mesh-wifi|mesh system]] (several units working as one network), an extender, or a cable can help.",
      {key:"Wi-Fi bars show your link to the router, not to the internet."},
      "If you rent equipment from your ISP, it may handle updates for you; check before replacing anything."
     ],
     builder:[
      "Placement matters. Microsoft advises putting the router near the middle of the home and up high, not in a corner or under a desk, with as few walls and large metal objects as possible in the way.",
      {table:[
        ["Fix","Good for","Watch out for"],
        ["Move the router","Free first step","Cable length to the line"],
        ["Mesh Wi-Fi","Large or multi-story homes","Cost; place units within good range of each other"],
        ["Extender","One weak room","May create a second network name; can halve speed"],
        ["Ethernet cable","Desktops, TVs, video calls","Running cables through the home"]
      ]},
      "Finding where a problem is (based on Microsoft’s troubleshooting steps):",
      {ol:[
        "Does another device work on the same Wi-Fi? If yes, the first device is the problem.",
        "If no device works, check the router’s and modem’s lights.",
        "Restart: unplug the router and modem, wait at least 30 seconds, plug the modem back in, wait for its lights to settle, then plug in the router. Allow a few minutes.",
        "Still nothing? Check your ISP’s status page on mobile data, or call them."
      ]},
      "Devices that never move, such as a desktop, a TV or a game console, benefit most from a cable, which leaves Wi-Fi capacity for phones and laptops. The router’s app often shows which devices are connected and how strong each one’s signal is, which helps you decide where a mesh unit would help most."
     ],
     pro:[
      "A home router combines several functions: routing between the LAN and the WAN, NAT, a **DHCP server** that leases private addresses to devices, a DNS forwarder, a firewall that blocks unsolicited incoming connections, a switch for wired ports and one or more access points. Router pages label the internet side **WAN** and the home side **LAN**.",
      "If you add your own router behind an ISP box that also routes, you get **double NAT**, which can upset some games and video calls. The usual fix is to put the ISP box in bridge (modem-only) mode, or the second router in access-point mode.",
      "Mesh systems use a **backhaul** to link units: either wireless (sometimes on a dedicated band) or wired Ethernet, which performs best. Powerline adapters send network data over home electrical wiring, with results that vary by building.",
      "The US NSA’s home-network guidance suggests that, for more control, people can connect a router they own behind the ISP’s equipment, keep it updated, and replace it when it reaches end of support. It also recommends separating the network into primary, guest and smart-device (IoT) segments.",
      {tip:"Write the router’s model, admin address and where its admin password is stored on a note for your household. Future troubleshooting is much easier."}
     ]
    },
    related:["router-security","wifi-mobile-data","ip-addresses","how-the-internet-works"],
    read:[{book:"wss", where:"Background reading: Section 1.2 “Computer Hardware and Networks”, subsection “Network Hardware”"}],
    sources:[{t:"Microsoft Support: Wi-Fi and your home layout", url:"https://support.microsoft.com/en-us/windows/experience/connectivity-networking/wi-fi-and-your-home-layout"},{t:"Microsoft Support: Fix Wi-Fi connection issues in Windows", url:"https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows"},{t:"NSA: Best Practices for Securing Your Home Network (2023)", url:"https://media.defense.gov/2023/Feb/22/2003165170/-1/-1/0/CSI_BEST_PRACTICS_FOR_SECURING_YOUR_HOME_NETWORK.PDF"}], checked:"2026-11"},

   {id:"router-security", title:"Securing a home router", aka:["router password","WPA3","WPA2","guest network","WPS","UPnP","remote management","router firmware"], tags:["security","networks","home"],
    summary:"The short list of router settings that official guidance agrees on.",
    levels:{
     starter:[
      "Your router is the front door to every device at home, and it runs its own software ([[firmware]]). A few changes make it much safer:",
      {ol:[
        "Change the **admin password** (for the router’s settings) from the default.",
        "Use **WPA3** security (or WPA2/WPA3 mixed mode) with a long Wi-Fi passphrase.",
        "Turn on **automatic updates**.",
        "Use a **guest network** for visitors and for smart gadgets that only need the internet."
      ]},
      "You usually make these changes in the router’s app, or on its settings page at an address printed on the router.",
      {key:"Default passwords and old software are the router’s biggest weak points. Both take minutes to fix."},
      "If someone else manages the router, such as a landlord, your ISP or a family member, ask them to make these changes or to explain how they keep it updated."
     ],
     builder:[
      {table:[
        ["Setting","Recommended","Why"],
        ["Admin password","Long, random, unique","Defaults may be published online"],
        ["Wi-Fi security","[[wpa3|WPA3 Personal]]; WPA2/WPA3 for older devices; WPA2-AES acceptable","WEP, WPA and WPA2-TKIP are weak"],
        ["Wi-Fi passphrase","Several random words: CISA says 16+ characters, the NSA 20+","Stops guessing"],
        ["Firmware","Automatic updates on","Fixes known flaws"],
        ["Remote management","Off","Keeps settings off the internet"],
        ["WPS","Off","CISA says it raises the risk of unauthorized access"],
        ["UPnP","Off (after smart devices are set up)","Lets gadgets, or harmful software, open a door from the internet into your network without asking"],
        ["Network name","Not the default, no personal details","Doesn’t advertise who you are or the router model"],
        ["Guest network","On, with its own password, for visitors and gadgets that only need the internet","Keeps them away from your devices; keep a printer or a TV you cast to on the main network"]
      ]},
      "Check the list of connected devices now and then, and remove any you don’t recognize. Keep the router somewhere physically secure: someone with access can factory-reset it.",
      {warn:"Hiding the network name isn’t real protection. Apple and the NSA both say hidden networks can still be found; security comes from WPA3 or WPA2 and a strong passphrase."},
      "Note what you changed, and keep the new admin password in your password manager. A factory reset brings back every default, including the old admin password, so repeat the checklist after any reset."
     ],
     pro:[
      "The NSA’s 2023 guidance adds: replace routers when they reach end of life for support; reboot regularly (it notes that some malicious implants on home routers don’t survive a reboot); enable protected management frames where available; confirm the router provides NAT and firewall protection, including for IPv6; and segment the network into primary, guest and IoT networks.",
      "Official sources occasionally differ in detail. CISA and the NSA give different minimum passphrase lengths (16 and 20 characters), and some older guides still suggest hiding the network name, which Apple and the NSA say adds no security. Where advice conflicts, prefer the measure that adds real protection (length, WPA3, updates) over cosmetic ones.",
      "WPA3 Personal replaces WPA2’s pre-shared key handshake with SAE (Simultaneous Authentication of Equals), which resists offline password guessing even if an attacker captures the handshake. WPA2/WPA3 transition mode lets older devices connect with WPA2 while newer ones use WPA3.",
      "Routers are attractive targets because they’re always on, rarely updated and stand between you and everything you do. A compromised router can change DNS settings to send you to fake sites, or join a botnet. That’s why admin access and updates matter more than any single Wi-Fi setting.",
      {tip:"If your ISP manages your router, ask whether it updates the firmware automatically and how to change the admin password. If you can’t secure it, a router of your own behind the ISP box is an option."}
     ]
    },
    related:["home-network","wifi-mobile-data","software-updates","passwords"],
    sources:[{t:"CISA Project Upskill, Module 5: Securing Your Home Wi-Fi", url:"https://cisa.gov/audiences/high-risk-communities/projectupskill/module5"},{t:"NSA: Best Practices for Securing Your Home Network (2023)", url:"https://media.defense.gov/2023/Feb/22/2003165170/-1/-1/0/CSI_BEST_PRACTICS_FOR_SECURING_YOUR_HOME_NETWORK.PDF"},{t:"Apple Support: Recommended settings for Wi-Fi routers and access points", url:"https://support.apple.com/en-us/102766"}], checked:"2026-12"},

   {id:"how-the-web-works", title:"How the web works", aka:["web browser","web server","website","HTTP","status codes","404","request and response","browser extensions","private browsing"], tags:["web"],
    summary:"Browsers, servers, HTTP requests and responses, status codes, and sensible use of tabs, extensions and private windows.",
    levels:{
     starter:[
      "A [[web-browser|web browser]] asks for pages and displays them. A [[website]] is a set of pages and files under one domain. A [[web-server|web server]] is the computer that stores them and answers requests.",
      "They talk using [[http|HTTP]]: the browser sends a **request** (“please send /menu”), and the server sends a **response** with a status code (`200 OK` means success) and the page. A page usually needs many more requests for its images, styles and scripts.",
      "[[https|HTTPS]] is the same conversation, encrypted.",
      {key:"Every page you see is the result of a quick series of requests and responses between your browser and one or more servers."},
      "Your browser handles all of this in a fraction of a second, often talking to several servers for a single page."
     ],
     builder:[
      {ol:[
        "DNS lookup finds the server’s IP address (see {{dns}}).",
        "The browser connects and sets up HTTPS encryption.",
        "It sends `GET /page` with headers (browser type, language, cookies).",
        "The server replies: status code, headers, HTML.",
        "The browser requests the other files the HTML mentions, then draws the page."
      ]},
      {table:[
        ["Code","Meaning"],
        ["200","OK"],
        ["301","Moved permanently (browser follows)"],
        ["403","Forbidden"],
        ["404","Not found"],
        ["500","Server error"],
        ["503","Service unavailable, usually temporary"]
      ]},
      "**Extensions** add features but can be given broad access to every page. Install from official stores only, check permissions, keep few. **Private windows** stop the device saving history and cookies afterwards; they don’t hide you from sites, networks, ISPs or managed-device administrators. **Tabs** use memory; modern browsers put idle tabs to sleep, but closing unused ones still helps a slow computer.",
      "These ideas apply on every device: phone browsers work the same way underneath, and most apps that show online content use the same request-and-response pattern even when you never see a web address. When a page fails, the status code (if shown) and whether other sites still work are your two quickest clues. If only one site fails, the problem is almost always on that site’s side.",
      "Developer tools in desktop browsers show each of these requests as it happens."
     ],
     pro:[
      "HTTP is **stateless**: each request stands alone. Cookies add sessions on top (see {{cookies-cache}}). Requests use methods: `GET` retrieves, `POST` submits data (such as a form), and others exist for APIs. Responses include headers that control caching, security policies and content type.",
      "HTTP has evolved: HTTP/1.1 sent one request at a time per connection; HTTP/2 multiplexes many over one connection; HTTP/3 runs over QUIC (on UDP) to reduce delays from lost packets. You rarely notice which is in use.",
      "Modern pages are often applications: the first response may be a small HTML shell, with scripts then calling APIs and building the page in the browser. That’s why a page can partly load, or work in one browser and not another.",
      "Most browsers share a few engines: Blink (Chrome, Edge, Opera, Samsung Internet and others), WebKit (Safari, and all browsers on iPhone in most regions) and Gecko (Firefox). Developer tools (often [[kbd:F12]], or right-click → Inspect) include a Network panel showing every request, its status code and timing: a powerful way to see this lesson in action.",
      {tip:"An error page’s status code tells you whose problem it is: 4xx usually means the request (wrong address, no permission); 5xx means the server."},
      "The same tools show response headers, so you can watch cookies being set and see which files were served from the cache."
     ]
    },
    related:["cookies-cache","dns","public-wifi-https","url-anatomy"],
    read:[{book:"ics", where:"Section 11.1 “Modern Web Applications Architectures”"}],
    sources:[{t:"MDN: How the web works", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"},{t:"MDN: Overview of HTTP", url:"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"}], checked:"2026-11"},

   {id:"cookies-cache", title:"Cookies and the browser cache", aka:["cookies","cache","clear cache","hard refresh","site data","session cookie"], tags:["web","troubleshooting"],
    summary:"What cookies and the cache store, what clearing each one does, and how to fix a misbehaving page.",
    levels:{
     starter:[
      "A [[cookie]] is a small piece of text a website asks your browser to keep and send back on later visits, like a coat-check ticket. It keeps you signed in, remembers your cart and your settings, and is sometimes used for tracking.",
      "The [[cache]] is your browser’s store of copies of files from sites you’ve visited, such as logos and style sheets, so pages load faster and use less data.",
      "If a page looks broken or old but works for others, the cache may hold out-of-date files. A **hard refresh** or clearing **cached images and files** usually fixes it, without signing you out. Clearing **cookies** signs you out.",
      {key:"Cookies remember you; the cache remembers files. Clear the cache to fix pages; clear cookies to be forgotten."}
     ],
     builder:[
      {table:[
        ["Clear","Effect"],
        ["Cached images and files","Fresh copies downloaded; sign-ins kept"],
        ["Cookies and site data","Signed out; site preferences reset"],
        ["History","List of visited pages removed"],
        ["Passwords","Only if you check it: avoid unless you mean it"]
      ]},
      "Where to find it:",
      {list:[
        "Chrome (computer): **⋮ → Delete browsing data**, choose a time range and what to delete, then **Delete data**.",
        "Edge: **Settings → Privacy, search, and services → Clear browsing data → Choose what to clear**.",
        "Safari on Mac: **Safari → Settings → Privacy → Manage Website Data**.",
        "Safari on iPhone: **Settings → Apps → Safari → Clear History and Website Data**, or **Advanced → Website Data** to keep history."
      ]},
      "Hard refresh: [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:R]] on Windows and ChromeOS; [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:R]] on a Mac in Chrome, Edge and Firefox.",
      "Google notes that after clearing cookies some sites may load more slowly at first, and that if Chrome sync is on, you stay signed in to the Google Account you sync with.",
      "A sensible order when a site misbehaves: hard refresh; then clear cached files; then clear that one site’s cookies; and only then clear everything. Choose a short time range (such as the last hour) if the problem only just started. Clearing cookies also removes the record of which cookie banners you accepted or rejected, so you may see those banners again."
     ],
     pro:[
      "Cookies are set with the `Set-Cookie` response header and returned in the `Cookie` request header. **Session cookies** have no expiry and are dropped when the browser session ends (though session restore can keep them); **persistent cookies** use `Expires` or `Max-Age`. Attributes such as `Secure` (HTTPS only), `HttpOnly` (hidden from scripts) and `SameSite` (limits cross-site sending) protect against theft and misuse.",
      "**Third-party cookies** are set by embedded content from other domains and can link your visits across sites. Safari and Firefox block or restrict them by default; Google decided in 2025 to keep allowing them in Chrome by default, with controls in its settings. Unit 5 covers tracking and privacy settings.",
      "Sites also store data in other ways (local storage, IndexedDB, cache storage for offline web apps). Browsers usually group these as “site data” and clear them along with cookies.",
      "HTTP caching is controlled by headers such as `Cache-Control` and validators (`ETag`, `Last-Modified`). A browser may reuse a file without asking, or ask the server “has this changed?” and get `304 Not Modified`. Websites usually give changed files new names to avoid stale caches; when they don’t, users see broken layouts.",
      {tip:"In Chrome or Edge, opening developer tools and right-clicking the reload button offers “Empty cache and hard reload” for just the current site."}
     ]
    },
    related:["how-the-web-works","public-wifi-https","dns"],
    read:[{book:"wss", where:"Section 1.4 “Safety, Security, Privacy, and the Ethical Use of Technology”, subsections “Cookies” and “Temporary Files”"}],
    sources:[{t:"MDN: Using HTTP cookies", url:"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"},{t:"Google Account Help: Clear cache & cookies", url:"https://support.google.com/accounts/answer/32050?hl=en&co=GENIE.Platform%3DDesktop"},{t:"Apple Support: Delete your Safari history, cache and cookies on iPhone", url:"https://support.apple.com/en-us/105082"}], checked:"2026-11"},

   {id:"bandwidth-latency", title:"Bandwidth and latency", aka:["internet speed","Mbps","ping","latency","jitter","packet loss","upload","download"], tags:["networks","speed"],
    summary:"The two kinds of “fast”: how much data per second, and how long each round trip takes.",
    levels:{
     starter:[
      "[[bandwidth|Bandwidth]] is how much data can move per second, measured in [[mbps|Mbps]]. It’s the width of the road. [[latency|Latency]] is the delay for a round trip, in milliseconds (ms), often shown as **ping**. It’s the length of the trip.",
      "Big downloads and streaming mostly need bandwidth. Video calls, games and clicking around need low latency too.",
      "To [[download]] is to receive data; to [[upload]] is to send it. Many plans are much faster down than up, which matters for backups, sending big files and your own video in calls.",
      {key:"Divide Mbps by 8 for megabytes per second: 100 Mbps is at most about 12.5 MB/s."},
      "Most plans list upload and download speeds separately; check both.",
      "Both matter for how “fast” the internet feels."
     ],
     builder:[
      {ex:"1.5 GB at 100 Mbps:\n1,500 MB × 8 = 12,000 megabits\n12,000 ÷ 100 = 120 s (2 minutes, best case)", label:"Worked example: download time", mono:true},
      {table:[
        ["Zoom call (Zoom’s requirements)","Upload","Download"],
        ["1:1, 720p","1.2 Mbps","1.2 Mbps"],
        ["Group, 720p","2.6 Mbps","1.8 Mbps"],
        ["Group, 1080p","3.8 Mbps","3.0 Mbps"],
        ["Audio only","60–80 kbps","60–80 kbps"]
      ]},
      "Also useful: **jitter** (how much latency varies; steady is better for calls) and **packet loss** (packets that never arrive; even a little hurts calls).",
      "Latency grows with distance, with the number of hops, with satellite links and especially with congestion: when someone at home fills the upload with a backup, delay can soar and calls break up even though the plan is “fast”.",
      "Plans usually advertise “up to” speeds: the best case, on a device plugged in by cable, with nobody else using the line. Evenings are often slower because many people nearby are online at once, and Wi-Fi far from the router can lose much of the speed your line delivers. A fair speed test shows which of these is holding you back (see {{speed-tests}}), and {{file-size-units}} explains the bits-and-bytes conversion in detail.",
      "Steadiness matters too: a connection with modest bandwidth but low, stable latency often gives better calls than a fast one that jitters."
     ],
     pro:[
      "MDN defines bandwidth as how much information can pass through a connection in a given time, and latency as the time for data to travel from source to destination, usually measured as a round trip. Throughput (what you actually get) is limited by the slowest link, by protocol overheads and by latency itself: TCP ramps up gradually and waits for acknowledgments, so high-latency links may not reach their full bandwidth on a single connection.",
      "Signals in fiber travel at roughly two-thirds of the speed of light in a vacuum, so distance alone sets a floor on latency: an intercontinental round trip takes tens of milliseconds or more, and satellites in high geostationary orbit add far more. Newer low-orbit satellite systems reduce that delay considerably.",
      "**Bufferbloat** is the name for latency that rises sharply under load because network equipment queues too much data. Speed tests that report “loaded” or “working” latency reveal it. Some routers offer smart queue management (often called SQM) to keep latency low while the line is busy.",
      "Wi-Fi adds its own delay and loss, especially at range or on crowded 2.4 GHz channels. A cable often lowers both latency and jitter even when bandwidth looks the same."
     ]
    },
    related:["speed-tests","file-size-units","saving-data-offline","packets-routing"],
    sources:[{t:"MDN: Understanding latency", url:"https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Understanding_latency"},{t:"MDN Glossary: Bandwidth", url:"https://developer.mozilla.org/en-US/docs/Glossary/Bandwidth"},{t:"Zoom Support: System requirements for Windows, macOS and Linux", url:"https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060748"}], checked:"2026-11"},

   {id:"speed-tests", title:"Reading a speed test", aka:["speed test","ping test","internet speed check","Mbps test"], tags:["networks","speed","troubleshooting"],
    summary:"What each number in a speed test means, and how to test fairly to find whether the problem is Wi-Fi or your line.",
    levels:{
     starter:[
      "A speed test sends and receives test data between your device and a nearby server and reports:",
      {list:[
        "**Download** (Mbps): how fast data reaches you.",
        "**Upload** (Mbps): how fast you can send.",
        "**Ping** or **latency** (ms): the round-trip delay. Lower is better."
      ]},
      "Many free tests exist, for example from M-Lab (the one Google shows when you search for speed test), fast.com, Ookla or Cloudflare, and many ISPs include one in their app. Results vary from moment to moment, so test more than once. Each test uses real data, often hundreds of megabytes on a fast line, so test on Wi-Fi or a cable rather than on capped mobile data.",
      {key:"Test by cable next to the router to measure your line; test on Wi-Fi in the slow room to measure your Wi-Fi. The difference tells you where the problem is."},
      "Your results will rarely match your plan’s figure exactly, because plans quote the best case.",
      "Run a test two or three times and look at the typical result rather than the best one."
     ],
     builder:[
      {ol:[
        "Pause other downloads, backups and streams.",
        "Test on a device connected by cable to the router, if possible.",
        "Test on Wi-Fi beside the router, then in the problem room.",
        "Repeat at another time of day (evenings are often busier)."
      ]},
      {table:[
        ["Pattern","Likely cause","Next step"],
        ["Cable good, far room slow","Wi-Fi coverage","Move the router, mesh, or cable"],
        ["Cable well below plan","Line or ISP","Restart modem and router; contact ISP with results"],
        ["Fine at noon, slow at night","Congestion","Raise with ISP; schedule big downloads"],
        ["Good download, poor upload","Asymmetric plan","Schedule uploads; consider a plan with faster upload"]
      ]},
      "Streaming needs, from the services’ help pages: Netflix recommends 3 Mbps for HD (720p), 5 Mbps for Full HD (1080p) and 15 Mbps for 4K; YouTube recommends 20 Mbps sustained for 4K. Multiply by the number of simultaneous streams.",
      "Devices themselves can limit results: an older phone or laptop may not be able to go as fast as your line, especially over Wi-Fi. Before blaming the ISP, try a newer device or a cable, and restart the modem and router.",
      "Write the results down with the date, time and where you tested. A short record makes patterns obvious and gives your ISP something concrete to act on."
     ],
     pro:[
      "Tests differ in method. Some use several parallel connections to saturate the line (closer to the plan’s maximum); others use a single connection (closer to what one app experiences). Server choice matters: a distant or busy test server understates your speed. That’s why two tests can disagree without either being wrong.",
      "**Loaded latency** (sometimes “working latency” or “responsiveness”) measures delay while the line is busy. A connection with low idle ping but high loaded latency suffers from bufferbloat: calls break up whenever anyone downloads or uploads.",
      "Device limits can cap results: an old laptop’s Wi-Fi card, a 100 Mbps Ethernet port, or a slow browser can make a gigabit plan look slow. Test with the fastest device you have, by cable, to measure the line itself.",
      {tip:"Keep a dated note of results (cable and Wi-Fi). ISPs respond better to “cabled tests show 40 Mbps on a 300 Mbps plan, every evening this week” than to “my internet is slow”."},
      "Some tests also report packet loss. On a healthy connection it should be zero or very close to it. Regular loss, especially on a cabled test, is worth reporting to your ISP, because it hurts calls and games far more than a lower download figure would."
     ]
    },
    related:["bandwidth-latency","home-network","wifi-mobile-data"],
    sources:[{t:"Netflix Help: Netflix-recommended internet speeds", url:"https://help.netflix.com/en/node/306"},{t:"YouTube Help: System requirements and supported devices", url:"https://support.google.com/youtube/answer/78358?hl=en"},{t:"MDN: Understanding latency", url:"https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Understanding_latency"}], checked:"2026-12"},

   {id:"saving-data-offline", title:"Saving data and working offline", aka:["data cap","Low Data Mode","Data Saver","metered connection","offline maps","offline files","airplane mode"], tags:["networks","mobile"],
    summary:"How to stay within a data allowance and prepare maps, media and files to use with no connection.",
    levels:{
     starter:[
      "A [[data-cap|data cap]] is how much data your plan includes each month. Video uses by far the most: Netflix says up to 3 GB per hour in HD and up to 7 GB in 4K.",
      "Your devices have data-saving switches: **Low Data Mode** on iPhone, iPad and Mac, **Data Saver** on Android, and **Metered connection** on Windows.",
      "To work with no connection, use [[offline-mode|offline mode]]: download maps, music, podcasts and files **before** you lose signal. Airplane mode just turns the radios off; it doesn’t save anything for you.",
      {key:"Saving data = lower video quality, fewer background downloads. Working offline = download first."},
      "Most phones also show how much data each app has used this month, so you can see what is eating your allowance."
     ],
     builder:[
      {table:[
        ["Device","Where","Effect"],
        ["iPhone/iPad","Settings → Cellular (Mobile Data) → Cellular Data Options → Low Data Mode; also per Wi-Fi network","Pauses background refresh, automatic downloads and backups; lowers streaming quality; FaceTime uses a lower bitrate"],
        ["Android","Settings → Network & internet → Data Saver","Most apps get background data only on Wi-Fi"],
        ["Windows 11","Settings → Network & internet → Wi-Fi → network → Metered connection","Only priority Windows updates download; Store downloads and offline-file sync may pause"],
        ["Mac","System Settings → Wi-Fi → Details → Low Data Mode","Reduces data use on that network"]
      ]},
      "Offline preparation:",
      {list:[
        "**Google Maps**: download an area (profile picture → Offline maps). Offline, you get driving directions within the area, but not transit, cycling or walking. Downloaded maps must be updated before they expire.",
        "**Apple Maps** (iOS 17 or later): download offline maps; offline you get driving, walking, cycling and transit directions in supported areas.",
        "**Cloud files**: mark folders as available offline (see {{cloud-storage}}).",
        "**Media**: use the download button in music, podcast and video apps while on Wi-Fi."
      ]},
      "You can also limit individual apps: on iPhone, turn off mobile data for an app in Settings → Cellular (or Mobile Data); on Android, restrict an app’s background data in its app info settings (wording varies). Windows can warn you as you approach a data limit you set for a network."
     ],
     pro:[
      "Operating systems treat “metered” or “low data” as a hint to apps: well-behaved apps postpone large transfers and background sync. Not every app respects it, so check per-app data usage pages (iPhone: Cellular settings; Android: data usage; Windows: Data usage under Advanced network settings) to find heavy users.",
      "Android lets you exempt trusted apps under **Data Saver → Unrestricted data**. Windows lets you set a data limit per network and warns as you approach it. Apple’s Low Data Mode settings for Wi-Fi networks sync across your devices through iCloud.",
      "Offline-capable web apps use browser storage to keep working without a connection and sync later; clearing site data can remove unsynced offline changes, so let them sync first.",
      "Video data use scales with resolution and frame rate; many apps’ “auto” setting adapts to your connection, which can use a lot without warning on fast mobile networks. Setting a fixed lower quality on mobile data is the most effective single saving.",
      {tip:"Before traveling abroad, check roaming charges. Downloading maps and media at home avoids most roaming data use."},
      "When you reconnect after working offline, give your devices time on Wi-Fi to sync before switching off or traveling again, and check that offline edits have uploaded, especially for shared documents where conflicts can appear."
     ]
    },
    related:["bandwidth-latency","wifi-mobile-data","cloud-storage","sync"],
    sources:[{t:"Apple Support: Use Low Data Mode on your iPhone and iPad", url:"https://support.apple.com/en-us/102433"},{t:"Microsoft Support: Metered connections in Windows", url:"https://support.microsoft.com/en-us/windows/experience/connectivity-networking/metered-connections-in-windows"},{t:"Google Maps Help: Download areas & navigate offline", url:"https://support.google.com/maps/answer/6291838?hl=en&co=GENIE.Platform%3DAndroid"}], checked:"2026-11"}
  ],
  terms:[
   {id:"internet", term:"Internet", def:"The worldwide network of networks: millions of separately run networks that agree to pass each other’s data using shared rules.", codex:"how-the-internet-works"},
   {id:"network", term:"Network", def:"Two or more devices connected so they can exchange data, by cable or radio.", codex:"how-the-internet-works"},
   {id:"lan", term:"LAN (local area network)", def:"A network in one place, such as a home, office or café. Devices on it usually have private IP addresses.", codex:"how-the-internet-works"},
   {id:"wan", term:"WAN (wide area network)", def:"A network spanning long distances, such as an ISP’s network. On a router, “WAN” means the internet side.", codex:"how-the-internet-works"},
   {id:"isp", term:"ISP (internet service provider)", def:"The company that connects your home or phone to the internet: your broadband or mobile provider.", codex:"how-the-internet-works"},
   {id:"protocol", term:"Protocol", def:"An agreed set of rules for how devices communicate, such as IP, TCP, HTTP or DNS.", codex:"how-the-internet-works"},
   {id:"packet", term:"Packet", def:"A small chunk of data with a header (addresses and a sequence number) and a payload (part of your data). Everything sent online travels as packets.", codex:"packets-routing"},
   {id:"router", term:"Router", def:"A device that passes packets between networks, choosing the next step toward each destination. Your home router joins your home network to the internet.", codex:"packets-routing"},
   {id:"undersea-cable", term:"Undersea cable", def:"A fiber-optic cable laid on the sea floor, carrying data between countries and continents as light.", codex:"cables-data-centres"},
   {id:"data-center", term:"Data center", def:"A secure building full of servers and storage, with cooling and backup power, where websites and cloud services run.", codex:"cables-data-centres"},
   {id:"ip-address", term:"IP address", def:"The numeric address that identifies a device’s connection on a network, so packets can be delivered to it, such as `192.168.1.23`.", codex:"ip-addresses"},
   {id:"ipv4", term:"IPv4", def:"The original form of IP address: four numbers from 0 to 255 separated by dots (32 bits), allowing about 4.3 billion addresses.", codex:"ip-addresses"},
   {id:"ipv6", term:"IPv6", def:"The newer form of IP address: 128 bits, written as groups of hexadecimal separated by colons, with room for vastly more devices.", codex:"ip-addresses"},
   {id:"public-ip-address", term:"Public IP address", def:"An address that is unique on the whole internet. Your router has one; it’s the address websites see.", codex:"ip-addresses"},
   {id:"private-ip-address", term:"Private IP address", def:"An address that only works inside a local network, from reserved ranges such as `192.168.x.x` or `10.x.x.x`.", codex:"ip-addresses"},
   {id:"dns", term:"DNS (Domain Name System)", def:"The internet’s system for turning names such as `example.org` into IP addresses, like a contacts list for the internet.", codex:"dns"},
   {id:"dns-resolver", term:"DNS resolver", def:"The server that looks up names for your device (usually your ISP’s, or one you choose) and remembers recent answers.", codex:"dns"},
   {id:"domain-name", term:"Domain name", def:"A human-friendly name for a site or service, such as `example.org`, read from right to left. DNS turns it into an IP address.", codex:"domains-urls"},
   {id:"top-level-domain", term:"Top-level domain (TLD)", def:"The right-most part of a domain name, such as `.org`, `.com` or `.jp`.", codex:"domains-urls"},
   {id:"wifi", term:"Wi-Fi", def:"A way of connecting devices by radio to a nearby router or access point. It covers only that short link, not the whole internet.", codex:"wifi-mobile-data"},
   {id:"ssid", term:"SSID (network name)", def:"The name of a Wi-Fi network, the one you pick from the list. Avoid personal details in it.", codex:"wifi-mobile-data"},
   {id:"mobile-data", term:"Mobile data", def:"Internet access through your mobile provider’s cell towers using 4G, 5G or similar. Also called cellular data.", codex:"wifi-mobile-data"},
   {id:"hotspot", term:"Hotspot", def:"A device or place that shares an internet connection over Wi-Fi. A phone’s personal hotspot shares its mobile data with other devices.", codex:"wifi-mobile-data"},
   {id:"modem", term:"Modem", def:"The device that translates between your provider’s line (fiber, cable, phone line or 5G) and ordinary network data. Often built into the router.", codex:"home-network"},
   {id:"mesh-wifi", term:"Mesh Wi-Fi", def:"Several matching units that work together to spread one Wi-Fi network across a large home.", codex:"home-network"},
   {id:"wpa3", term:"WPA3", def:"The current, strongest security for Wi-Fi networks. WPA2 with AES is the older acceptable option; WEP is broken and the original WPA is outdated and weak.", codex:"router-security"},
   {id:"web-browser", term:"Web browser", def:"The app that requests web pages and displays them, such as Chrome, Edge, Safari or Firefox.", codex:"how-the-web-works"},
   {id:"website", term:"Website", def:"A collection of web pages and files under one domain name.", codex:"how-the-web-works"},
   {id:"web-server", term:"Web server", def:"A computer, and the software on it, that stores a website’s files and answers browsers’ requests.", codex:"how-the-web-works"},
   {id:"http", term:"HTTP", def:"Hypertext Transfer Protocol: the request-and-response rules browsers and web servers use. HTTPS is the encrypted version.", codex:"how-the-web-works"},
   {id:"browser-extension", term:"Browser extension", def:"A small add-on program that adds features to a browser. Some can read and change every page, so install few, from official stores.", codex:"how-the-web-works"},
   {id:"cookie", term:"Cookie", def:"A small piece of text a website asks your browser to store and send back later, used to keep you signed in, remember settings, and sometimes to track you.", codex:"cookies-cache"},
   {id:"cache", term:"Cache", def:"A store of saved copies so things load faster. Your browser’s cache keeps files such as images and style sheets from sites you visit.", codex:"cookies-cache"},
   {id:"bandwidth", term:"Bandwidth", def:"How much data a connection can carry per second, usually in Mbps. The width of the road.", codex:"bandwidth-latency"},
   {id:"latency", term:"Latency", def:"The delay for data to make a round trip, in milliseconds; shown as “ping” in speed tests. The length of the trip.", codex:"bandwidth-latency"},
   {id:"download", term:"Download", def:"Receiving data from the internet: opening pages, streaming, getting files.", codex:"bandwidth-latency"},
   {id:"upload", term:"Upload", def:"Sending data to the internet: backups, posting photos, sending files, your camera in a video call.", codex:"bandwidth-latency"},
   {id:"data-cap", term:"Data cap", def:"The amount of data a plan includes each month, after which you may pay more or be slowed down.", codex:"saving-data-offline"},
   {id:"offline-mode", term:"Offline mode", def:"An app’s ability to keep working with no connection, using maps, media or files you downloaded beforehand.", codex:"saving-data-offline"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"t1u4-q01", lesson:"t1u4-l1", level:1, q:"Why is the internet called a “network of networks”?", options:[
     {t:"It is made of many separately run networks that agree to pass each other’s data", ok:true, why:"Homes, ISPs, universities and companies each run their own networks. Joined together, they form the internet."},
     {t:"It is one giant network owned by a single international company", why:"No single organization owns the internet. Thousands of organizations each run a part."},
     {t:"Every home has exactly two networks", why:"That has nothing to do with the phrase. It describes how the whole internet is built."},
     {t:"Wi-Fi networks connect directly to each other over the air worldwide", why:"Wi-Fi covers only a short distance. Most of the internet is joined by cables."}
   ]},
   {id:"t1u4-q02", lesson:"t1u4-l1", level:1, q:"What is a packet?", options:[
     {t:"A small chunk of data with addresses in its header", ok:true, why:"Its header holds addresses and a sequence number. All data online is split into packets, which are reassembled at the destination."},
     {t:"A complete file sent in one piece", why:"Files are split into many packets; they don’t travel whole."},
     {t:"A bundle of internet data sold by a mobile provider", why:"That’s a data plan or allowance, not a packet."},
     {t:"A type of cable used under the sea", why:"Undersea cables carry packets, but they aren’t packets."}
   ]},
   {id:"t1u4-q03", lesson:"t1u4-l6", level:1, q:"What does a router do with each packet it receives?", options:[
     {t:"Reads the destination address and sends it one step closer", ok:true, why:"Routers forward packets hop by hop, each choosing the best next step."},
     {t:"Opens it and reads the message to decide if it’s safe", why:"Routers forward by the header. With HTTPS, they can’t read the content anyway."},
     {t:"Stores it until the whole file has arrived, then sends it on", why:"Routers pass packets on immediately; reassembly happens at the destination."},
     {t:"Works out the entire route to the destination", why:"No single router knows the whole route, only the next step."}
   ]},
   {id:"t1u4-q04", lesson:"t1u4-l1", level:2, q:"Which statement about the internet and the web is correct?", options:[
     {t:"The web is one of many services that run over the internet", ok:true, why:"The internet is the delivery system; the web (pages in a browser) is one kind of traffic on it, alongside email, calls and apps."},
     {t:"They are just two different names for exactly the same network", why:"A common mix-up. The internet carries many services besides the web."},
     {t:"The internet runs over the web", why:"It’s the other way round: the web runs over the internet."},
     {t:"Email and video calls are part of the web", why:"They use their own protocols over the internet; the web is pages in a browser."}
   ]},
   {id:"t1u4-q05", lesson:"t1u4-l6", level:2, q:"How does most data travel between continents?", options:[
     {t:"Through fiber-optic cables on the sea floor", ok:true, why:"Undersea cables carry far more data than satellites, at lower cost."},
     {t:"Mostly by satellite", why:"Satellites carry only a small share of international traffic. They are useful for remote areas."},
     {t:"By long-range Wi-Fi", why:"Wi-Fi covers only short distances."},
     {t:"Over the old telephone network’s copper wires", why:"Long-distance links are fiber today, mostly in undersea cables between continents."}
   ]},
   {id:"t1u4-q06", lesson:"t1u4-l1", level:3, q:"Amara’s video call glitches for a second, then carries on. Her file download, running at the same time, finishes perfectly. Why the difference?", options:[
     {t:"Live calls skip late packets; downloads resend missing ones", ok:true, why:"Live calls prefer timeliness, so a lost packet causes a glitch. File transfers use TCP, which resends missing packets until the file is complete."},
     {t:"Downloads travel over a different, more reliable internet than video calls", why:"Both use the same internet. They handle lost packets differently."},
     {t:"Her router gave the download priority and switched off the call’s video", why:"The video carried on, so it wasn’t switched off. The glitch was lost or late packets being skipped."},
     {t:"Video is never split into packets", why:"Video travels in packets like everything else."}
   ]},
   {id:"t1u4-q07", lesson:"t1u4-l6", level:2, q:"What is “the cloud”, physically?", options:[
     {t:"Servers and storage in data centers, used over the internet", ok:true, why:"Cloud services run on real computers in secure buildings with cooling and backup power."},
     {t:"Satellites that store data in orbit", why:"Cloud data is stored on the ground, in data centers."},
     {t:"Space on other users’ phones", why:"Mainstream cloud services use the provider’s own servers."},
     {t:"A special, protected part of your own phone or laptop’s storage", why:"Your device may keep copies, but the cloud copies are on the provider’s servers."}
   ]},
   {id:"t1u4-q08", lesson:"t1u4-l6", level:3, q:"A ship’s anchor cuts an undersea cable. Lucía, in a city served by many cables, notices nothing. Why?", options:[
     {t:"Routers send traffic around the break using other cables and routes", ok:true, why:"The internet is designed so no single router or link is essential. Regions with few cables are more affected."},
     {t:"Her data travels by satellite instead whenever cables fail", why:"Satellites carry only a small share of traffic; rerouting through other cables is what saves the day."},
     {t:"Undersea cables only carry backup copies of data", why:"They carry live international traffic."},
     {t:"Her ISP stores a copy of the whole internet locally", why:"No ISP stores the whole internet. Some popular content is cached nearby, but rerouting is the main reason."}
   ]},
   {id:"t1u4-q09", lesson:"t1u4-l3", level:3, q:"Kenji’s smart TV shows a full Wi-Fi signal, but says “No internet connection”. His friend says, “Your Wi-Fi is perfect, so your internet must be fine.” What’s wrong with that reasoning?", options:[
     {t:"The signal shows only the link to the router, not the internet", ok:true, why:"Wi-Fi is just the first short hop. The router’s connection to the ISP may be down: the problem may be the router, modem, line or ISP."},
     {t:"Nothing: a full signal guarantees a working internet connection", why:"The signal measures the radio link to the router, not the internet beyond it."},
     {t:"A full signal means the TV is broken", why:"A strong signal doesn’t point to a fault in the TV."},
     {t:"The Wi-Fi signal shows his monthly data allowance", why:"The signal shows radio strength, not a data allowance."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"t1u4-q10", lesson:"t1u4-l7", level:1, q:"What does DNS do?", options:[
     {t:"Turns domain names such as example.org into IP addresses", ok:true, why:"DNS is the internet’s contacts list: names in, numbers out."},
     {t:"Encrypts your web traffic", why:"That’s HTTPS. DNS looks up addresses."},
     {t:"Gives each device in your home its own private IP address", why:"Your router does that. DNS translates names."},
     {t:"Measures your internet speed", why:"Speed tests do that."}
   ]},
   {id:"t1u4-q11", lesson:"t1u4-l2", level:2, q:"Which of these is a private IPv4 address?", options:[
     {t:"`192.168.0.20`", ok:true, why:"192.168.0.0–192.168.255.255 is one of the three reserved private ranges."},
     {t:"`8.8.8.8`", why:"That’s a well-known public address, reachable from anywhere."},
     {t:"`172.40.1.1`", why:"The private 172 range is only 172.16 to 172.31. 172.40 is outside it."},
     {t:"`2001:db8::1`", why:"That’s an IPv6 address (from the documentation range), not IPv4."}
   ]},
   {id:"t1u4-q12", lesson:"t1u4-l2", level:1, q:"Why was IPv6 created?", options:[
     {t:"IPv4 doesn’t have enough addresses for today’s devices", ok:true, why:"IPv4 has only about 4.3 billion addresses. IPv6’s 128-bit addresses provide vastly more."},
     {t:"To make websites and apps load about ten times faster", why:"IPv6 is about addressing, not a speed boost."},
     {t:"Because IPv4 doesn’t work with Wi-Fi or mobile networks", why:"IPv4 works over Wi-Fi and mobile networks. The problem is the limited number of addresses."},
     {t:"To replace DNS", why:"DNS still turns names into addresses, for IPv4 and IPv6 alike."}
   ]},
   {id:"t1u4-q13", lesson:"t1u4-l2", level:2, q:"Kenji’s phone shows the IP address `10.0.0.37` on his office Wi-Fi. Is this the address the websites he visits see?", options:[
     {t:"No: it’s a private address; websites see the office router’s public one", ok:true, why:"Everything from 10.0.0.0 to 10.255.255.255 is private. The office router swaps it for its own public address (NAT), and that is what websites see."},
     {t:"Yes: every device shows websites its own Wi-Fi address", why:"Private addresses never appear on the internet. The router’s public address does."},
     {t:"No: websites see his phone number instead", why:"Websites see an IP address, not a phone number. Here it is the office router’s public address."},
     {t:"Yes, because 10.x.x.x addresses are always public", why:"The opposite: the whole 10.x.x.x range is one of the three private ranges."}
   ]},
   {id:"t1u4-q14", lesson:"t1u4-l3", level:3, q:"Sione’s family laptop and phone show errors for every website on home Wi-Fi. A music stream that was already playing stopped at the same moment. Everything works on mobile data. What should he do first?", options:[
     {t:"Check the router’s lights, then restart the modem and then the router", ok:true, why:"Two devices fail and even the running stream stopped, so the whole connection beyond the router is down, not only name lookups. Lights first, then a restart; then the ISP’s status page."},
     {t:"Change the DNS resolver on the laptop", why:"With a DNS problem, things already running carry on. Here the running stream stopped too, so the connection itself is down."},
     {t:"Buy a faster internet plan", why:"Speed isn’t the issue: nothing is getting through at all."},
     {t:"Reset the laptop to factory settings", why:"The phone fails too, so the cause is something they share, not the laptop."}
   ]},
   {id:"t1u4-q15", lesson:"t1u4-l7", level:1, q:"In `news.example.org`, which part is the top-level domain?", options:[
     {t:"`.org`", ok:true, why:"The TLD is the right-most part."},
     {t:"`news`", why:"That’s a subdomain chosen by the owner of example.org."},
     {t:"`example`", why:"That’s the name that was registered under .org."},
     {t:"`news.example`", why:"Domain names are read from the right; the top level is the last label."}
   ]},
   {id:"t1u4-q16", lesson:"t1u4-l7", level:2, q:"Why do most DNS lookups happen almost instantly?", options:[
     {t:"Answers are cached by your browser, device and resolver for a while", ok:true, why:"Caching means the full lookup chain is only needed occasionally."},
     {t:"Every device stores a complete copy of all domain names", why:"There are far too many names; devices only cache recent answers."},
     {t:"DNS servers are inside every router", why:"Routers may forward or cache lookups, but the full system is spread across many servers."},
     {t:"Domain names are converted using a fixed formula", why:"There’s no formula; names are looked up in the DNS."}
   ]},
   {id:"t1u4-q17", lesson:"t1u4-l7", level:3, q:"Tomás sees a site at `shop-example.tv`. He assumes the business must be in Tuvalu, because `.tv` is Tuvalu’s country code. Is he right?", options:[
     {t:"Not necessarily: some country codes are used worldwide", ok:true, why:"Codes like .tv and .io are used by businesses worldwide. A TLD doesn’t prove where a business is based, or whether it’s trustworthy."},
     {t:"Yes: a country-code TLD always means the business is in that country", why:"Many country codes are open to registrants anywhere."},
     {t:"Yes, and that also proves the site is genuine", why:"A TLD says nothing about honesty."},
     {t:"No, because .tv is a generic TLD only for television companies", why:".tv is Tuvalu’s country code, used widely for its look, not restricted to TV companies."}
   ]},
   {id:"t1u4-q18", lesson:"t1u4-l2", level:2, q:"Ana restarts her home router and later notices her public IP address has changed. What’s the most likely reason?", options:[
     {t:"Her ISP gives her a dynamic address, which can change", ok:true, why:"Many home connections get dynamic addresses from the ISP. It’s normal."},
     {t:"Her router has been hacked", why:"A changing public address is routine and not a sign of compromise."},
     {t:"Her laptop changed its own public address", why:"The public address belongs to the router’s connection, assigned by the ISP."},
     {t:"Restarting a router switches her connection to IPv6 permanently", why:"Restarting doesn’t switch protocol; it can lead to a new dynamic address."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"t1u4-q19", lesson:"t1u4-l3", level:1, q:"What does a modem do?", options:[
     {t:"Translates between your provider’s line and ordinary network data", ok:true, why:"It turns the line’s signal (fiber, cable, phone line, 5G) into data your router can use, and back."},
     {t:"Makes the Wi-Fi signal", why:"That’s the access point, often built into the router."},
     {t:"Turns domain names into IP addresses", why:"That’s the job of DNS, not the modem."},
     {t:"Blocks viruses from websites", why:"That isn’t a modem’s job."}
   ]},
   {id:"t1u4-q20", lesson:"t1u4-l3", level:1, q:"Which Wi-Fi band generally reaches furthest and passes through walls best?", options:[
     {t:"2.4 GHz", ok:true, why:"Lower frequencies travel further and penetrate obstacles better, at lower speeds."},
     {t:"5 GHz", why:"5 GHz is faster but has a shorter range."},
     {t:"6 GHz", why:"6 GHz has lots of room but a range similar to 5 GHz."},
     {t:"They all reach exactly the same distance", why:"Range differs: lower frequencies travel further."}
   ]},
   {id:"t1u4-q21", lesson:"t1u4-l8", level:2, q:"Which Wi-Fi security setting do Apple’s and the NSA’s guidance recommend for a home router?", options:[
     {t:"WPA3 Personal, or WPA2/WPA3 mixed mode for older devices", ok:true, why:"WPA3 is the current strongest; mixed mode keeps older devices connected. WPA2-AES is still acceptable."},
     {t:"WEP", why:"WEP is broken and easy to crack."},
     {t:"An open network with a hidden name", why:"Open networks have no Wi-Fi security, and hiding the name adds none."},
     {t:"WPA (the original version)", why:"Original WPA is outdated and weak."}
   ]},
   {id:"t1u4-q22", lesson:"t1u4-l3", level:2, q:"What is a mesh Wi-Fi system?", options:[
     {t:"Several units that spread one Wi-Fi network across a home", ok:true, why:"Mesh units share one network name, so devices move between them smoothly."},
     {t:"A metal screen fitted to block your neighbors’ Wi-Fi signals", why:"Mesh refers to linked units, not physical screens."},
     {t:"A way to combine two internet plans", why:"Mesh spreads one connection’s Wi-Fi; it doesn’t combine plans."},
     {t:"A type of mobile data", why:"Mesh is home Wi-Fi equipment."}
   ]},
   {id:"t1u4-q23", lesson:"t1u4-l3", level:3, q:"Mei’s new smart plug won’t join her Wi-Fi, though her phone and laptop work fine. What’s a likely cause?", options:[
     {t:"The plug only works on 2.4 GHz and can’t find that band", ok:true, why:"Many smart-home gadgets support only 2.4 GHz. Check the band and the plug’s setup instructions."},
     {t:"Her internet plan is too slow for a plug", why:"A smart plug needs very little bandwidth."},
     {t:"Smart plugs need mobile data", why:"Most use Wi-Fi."},
     {t:"Her router needs to be replaced with a modem to work with it", why:"A modem doesn’t make Wi-Fi. The likely issue is the band."}
   ]},
   {id:"t1u4-q24", lesson:"t1u4-l8", level:3, q:"Dmitri never changed his router’s admin password from `admin`. Why does this matter?", options:[
     {t:"Anyone on his network could change the router’s settings", ok:true, why:"Default admin passwords are often published, so anyone who gets onto his network could change settings, including DNS. CISA puts changing the admin password first for this reason. A changed DNS setting could send him to fake sites."},
     {t:"It doesn’t matter as long as his Wi-Fi password is strong", why:"Anyone on the network (a visitor, a compromised gadget) could still reach the settings."},
     {t:"It makes his internet slower", why:"The admin password doesn’t affect speed."},
     {t:"It only matters for 6 GHz Wi-Fi", why:"It matters for every router, whatever the band."}
   ]},
   {id:"t1u4-q25", lesson:"t1u4-l10", level:2, q:"How does Bluetooth differ from Wi-Fi?", options:[
     {t:"Bluetooth links two nearby devices; Wi-Fi connects to a router", ok:true, why:"Bluetooth links devices directly, like headphones, keyboards and watches. Wi-Fi connects devices to a router for network and internet access."},
     {t:"Bluetooth is a faster type of Wi-Fi", why:"They’re different technologies for different jobs."},
     {t:"Bluetooth only works through cables", why:"Bluetooth is wireless."},
     {t:"Bluetooth connects your phone directly to the nearest cell tower", why:"That’s mobile data."}
   ]},
   {id:"t1u4-q26", lesson:"t1u4-l10", level:3, q:"Priya connects her laptop to her phone’s hotspot. An hour later her phone warns that most of her monthly data is gone. What probably happened?", options:[
     {t:"The laptop ran big background downloads over her mobile data", ok:true, why:"Updates or cloud sync can run in the background. Laptops treat Wi-Fi as unlimited unless told otherwise. Marking the hotspot as metered or Low Data Mode prevents this."},
     {t:"Hotspots use lots of data even when nothing is connected to them", why:"An idle hotspot with no traffic uses almost nothing; the laptop’s activity used the data."},
     {t:"Someone hacked her Wi-Fi password at home", why:"The data was used through the hotspot, and her laptop’s background activity is the far likelier cause."},
     {t:"Bluetooth was turned on", why:"Bluetooth doesn’t use mobile data."}
   ]},
   {id:"t1u4-q27", lesson:"t1u4-l8", level:2, q:"Which of these does official guidance say does **not** add real security to home Wi-Fi?", options:[
     {t:"Hiding the network name (SSID)", ok:true, why:"Apple and the NSA say hidden networks can still be found; it adds no real protection."},
     {t:"Turning on automatic firmware updates", why:"Updates fix known flaws, so they do add security."},
     {t:"Using a long Wi-Fi passphrase", why:"Length makes the password much harder to guess."},
     {t:"Turning off remote management", why:"This keeps the settings page off the internet, reducing risk."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"t1u4-q28", lesson:"t1u4-l4", level:1, q:"What is a web server?", options:[
     {t:"A computer that stores a site’s files and answers browsers", ok:true, why:"It is a computer, and its software, that stores a website’s files. Browsers ask; servers answer."},
     {t:"The app you use to view web pages", why:"That’s a web browser."},
     {t:"Your home router", why:"Your router forwards traffic; it doesn’t host websites."},
     {t:"The cable that connects your home to the rest of the internet", why:"That’s part of the physical network."}
   ]},
   {id:"t1u4-q29", lesson:"t1u4-l4", level:1, q:"A page shows “404 Not Found”. What does that mean?", options:[
     {t:"The server answered, but that page doesn’t exist", ok:true, why:"The connection worked; the address is wrong or the page was removed."},
     {t:"Your internet connection is down", why:"If it were down, no server could have answered with 404."},
     {t:"The server is overloaded", why:"That would usually be 503 Service Unavailable."},
     {t:"You’re not allowed to see the page", why:"That’s 403 Forbidden."}
   ]},
   {id:"t1u4-q30", lesson:"t1u4-l9", level:1, q:"What is a cookie?", options:[
     {t:"A small piece of text a site asks your browser to store", ok:true, why:"The browser sends it back on later visits. Cookies keep you signed in, remember settings, and are sometimes used for tracking."},
     {t:"A type of virus", why:"Cookies are text, not programs."},
     {t:"A saved copy of a website’s images, kept on your own device", why:"That’s the cache."},
     {t:"The list of pages you visited", why:"That’s browsing history."}
   ]},
   {id:"t1u4-q31", lesson:"t1u4-l9", level:2, q:"Why does a browser keep a cache?", options:[
     {t:"To reuse saved files and load pages faster", ok:true, why:"Logos, styles and scripts rarely change, so reusing saved copies saves time and data."},
     {t:"To remember your passwords", why:"Passwords are stored by the password manager, not the cache."},
     {t:"To keep you signed in", why:"That’s what cookies do."},
     {t:"To report your browsing to your internet provider", why:"The cache is stored on your device for speed."}
   ]},
   {id:"t1u4-q32", lesson:"t1u4-l9", level:3, q:"Every time Lucía opens a news site on her laptop, it has forgotten her dark-mode choice and asks her about cookies again. Her browser is set to delete cookies whenever she closes it. What explains this?", options:[
     {t:"The site keeps her choices in cookies, and the browser deletes them each time", ok:true, why:"Choices like dark mode, and her answer to the cookie banner, are stored in cookies. When they are deleted, the site treats her as a new visitor."},
     {t:"Her browser cache is too full to keep the site’s files", why:"The cache stores copies of files such as images. It doesn’t remember her choices."},
     {t:"DNS forgets the site’s address each time", why:"DNS only finds the server’s address. It knows nothing about her choices."},
     {t:"The news site is broken for everyone", why:"Her browser setting explains it fully. Other visitors keep their cookies, so the site remembers them."}
   ]},
   {id:"t1u4-q33", lesson:"t1u4-l9", level:2, q:"What will happen if Oluwaseun clears only **cached images and files**?", options:[
     {t:"Pages may load slower at first, but he stays signed in", ok:true, why:"Cached files are just copies; clearing them doesn’t touch cookies."},
     {t:"He’ll be signed out of every website he was signed in to", why:"That happens when you clear cookies, not cached files."},
     {t:"His bookmarks will be deleted", why:"Bookmarks aren’t part of the cache."},
     {t:"His saved passwords will be deleted", why:"Passwords are separate and only deleted if chosen."}
   ]},
   {id:"t1u4-q34", lesson:"t1u4-l4", level:2, q:"What happens first when you type a new website’s address and press Enter?", options:[
     {t:"The browser finds the server’s IP address with DNS", ok:true, why:"It must know where the server is before it can send any request."},
     {t:"The server sends the page", why:"The server can’t send anything until the browser has connected and asked."},
     {t:"The browser stores a cookie", why:"Cookies come later, in responses."},
     {t:"The browser draws the page from the cache", why:"For a new site there’s nothing cached; the lookup and request come first."}
   ]},
   {id:"t1u4-q35", lesson:"t1u4-l9", level:3, q:"Hana uses a private window on a library computer. She downloads a PDF of her train ticket, then closes the window. What is still on the computer?", options:[
     {t:"The downloaded PDF", ok:true, why:"Private windows don’t delete files you download. She should delete the PDF (and empty the trash or recycle bin) before she leaves."},
     {t:"Her browsing history from the private window", why:"A private window doesn’t keep history after it is closed."},
     {t:"Her email sign-in cookies", why:"The private window’s cookies are deleted when it closes."},
     {t:"Nothing at all", why:"Downloads stay. Private mode only stops history, cookies and form entries from being kept."}
   ]},
   {id:"t1u4-q36", lesson:"t1u4-l9", level:3, q:"An extension that “changes the color of web pages” asks for permission to read and change all data on all websites. What should Kenji conclude?", options:[
     {t:"Install it only from the official store and a trusted publisher", ok:true, why:"It technically needs page access, but broad access means it could read anything he types. Install it only from the official store and a publisher he trusts, or choose a tool with narrower access."},
     {t:"Permissions don’t matter for extensions", why:"They matter greatly: broad access lets an extension see passwords and messages typed into pages."},
     {t:"He should install it from a pop-up link instead of the official store", why:"Pop-up installs are riskier than official stores."},
     {t:"It’s safe as long as he uses it only in private windows", why:"Private windows don’t limit what an extension can see."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"t1u4-q37", lesson:"t1u4-l5", level:1, q:"What is latency?", options:[
     {t:"The delay for data to make a round trip", ok:true, why:"It is measured in milliseconds. Speed tests often show it as ping."},
     {t:"How much data can move through the connection per second", why:"That’s bandwidth."},
     {t:"The monthly data allowance", why:"That’s a data cap."},
     {t:"The size of a downloaded file", why:"File size is measured in bytes."}
   ]},
   {id:"t1u4-q38", lesson:"t1u4-l5", level:2, q:"About how many megabytes per second can a 200 Mbps connection deliver at best?", options:[
     {t:"25 MB/s", ok:true, why:"200 megabits ÷ 8 bits per byte = 25 megabytes per second."},
     {t:"200 MB/s", why:"Mbps is megabits; divide by 8 for megabytes."},
     {t:"1,600 MB/s", why:"That multiplies by 8 instead of dividing."},
     {t:"2.5 MB/s", why:"That divides by 80. One byte is 8 bits, so divide by 8."}
   ]},
   {id:"t1u4-q39", lesson:"t1u4-l5", level:3, q:"Fatima’s plan is 300 Mbps. A speed test on a cabled desktop shows 290 Mbps, but on Wi-Fi in her upstairs office it shows 30 Mbps. Where is the problem?", options:[
     {t:"Wi-Fi coverage upstairs, not the line from her ISP", ok:true, why:"The cabled result matches the plan, so the line is fine. Improve Wi-Fi: move the router, add mesh or run a cable."},
     {t:"Her ISP isn’t delivering the speed she pays for", why:"The cabled test shows the ISP delivers nearly full speed."},
     {t:"The speed test website is broken", why:"The tests agree with each other in a way that points clearly to Wi-Fi."},
     {t:"Her plan is too slow for upstairs rooms", why:"Plan speed doesn’t depend on rooms; Wi-Fi coverage does."}
   ]},
   {id:"t1u4-q40", lesson:"t1u4-l5", level:2, q:"Which activity depends most on low latency?", options:[
     {t:"An online multiplayer game", ok:true, why:"Each action needs a quick round trip; delay feels like lag."},
     {t:"Downloading a film to watch later", why:"That depends mainly on bandwidth."},
     {t:"Backing up photos overnight", why:"That depends on upload bandwidth; delay hardly matters."},
     {t:"Downloading a large software update", why:"That’s a bandwidth job."}
   ]},
   {id:"t1u4-q41", lesson:"t1u4-l10", level:3, q:"Tomás has 6 GB of mobile data left this month. Netflix says high-definition video uses up to 3 GB an hour. Roughly how much HD video could he stream?", options:[
     {t:"About 2 hours", ok:true, why:"6 GB ÷ 3 GB per hour = 2 hours, using the provider’s upper estimate."},
     {t:"About 18 hours", why:"That multiplies instead of dividing."},
     {t:"About half an hour", why:"That divides 3 by 6 the wrong way round."},
     {t:"About 48 hours", why:"That treats gigabytes as gigabits (multiplying by 8), which doesn’t apply here: both figures are in GB."}
   ]},
   {id:"t1u4-q42", lesson:"t1u4-l10", level:2, q:"What does turning on Data Saver (Android) or Low Data Mode (iPhone) mainly do?", options:[
     {t:"Limits background data, like automatic downloads", ok:true, why:"Background activity such as automatic downloads and refreshes is held back, but apps you’re using still work."},
     {t:"Blocks all internet use until you turn it off again", why:"That would be airplane mode or turning mobile data off."},
     {t:"Makes your connection faster", why:"It saves data; it doesn’t increase speed."},
     {t:"Downloads maps and music for offline use in advance", why:"Offline maps and music are downloaded in their own apps; Data Saver doesn’t download anything."}
   ]},
   {id:"t1u4-q43", lesson:"t1u4-l5", level:3, q:"Ana’s video call keeps freezing while her family streams and her phone backs up photos. What should she try first?", options:[
     {t:"Turn off her camera and pause the photo backup", ok:true, why:"Video uses far more data than audio, and the backup competes for her upload. Both are quick and free."},
     {t:"Clear her browser’s cookies", why:"Cookies don’t affect call quality."},
     {t:"Restart the call on more devices at once", why:"That adds traffic and makes things worse."},
     {t:"Switch the device she’s calling on to airplane mode", why:"Airplane mode turns off the radios the call needs, so it would cut her off completely."}
   ]},
   {id:"t1u4-q44", lesson:"t1u4-l10", level:2, q:"Lucía will be on a long rural bus ride with no signal. What will work offline?", options:[
     {t:"Map areas, podcasts and files she downloaded beforehand", ok:true, why:"Offline content has to be saved while she still has a connection."},
     {t:"Any website, as long as airplane mode is on", why:"Airplane mode turns radios off; it doesn’t save websites."},
     {t:"Streaming music, because it uses little data", why:"Streaming needs a connection however little data it uses."},
     {t:"Cloud files she has never opened or marked offline", why:"Online-only cloud files need a connection to download."}
   ]},
   {id:"t1u4-q45", lesson:"t1u4-l5", level:1, q:"What is uploading?", options:[
     {t:"Sending data from your device to the internet", ok:true, why:"For example, a backup or a video you post. Upload is outbound; download is inbound."},
     {t:"Receiving a film to watch", why:"That’s downloading or streaming."},
     {t:"Installing an update from the app store onto your phone", why:"That’s downloading."},
     {t:"Opening a web page", why:"Opening pages is mostly downloading."}
   ]},
    {id:"t1u4-q46", lesson:"t1u4-l1", level:2, q:"Why does the internet split data into packets instead of sending each file whole?", options:[
      {t:"Many users can share the same links, and only lost pieces need sending again", ok:true, why:"Small packets from many people take turns on the same cables. If one is lost, only that small piece is sent again, not the whole file."},
      {t:"Cables can only carry one byte at a time", why:"Cables carry huge amounts of data each second. Packets are about sharing and repair, not a limit of one byte."},
      {t:"So that routers can read the contents and check them", why:"Routers read only the header, and with HTTPS they can’t read the payload at all."},
      {t:"Because a whole file would always arrive damaged", why:"Damage is rare. Packets make it cheap to fix when it does happen, by sending one small piece again."}
    ]},
    {id:"t1u4-q47", lesson:"t1u4-l1", level:2, q:"A 9 MB file is sent in packets that carry 1,500 bytes of it each. About how many packets are needed? (1 MB = 1,000,000 bytes.)", options:[
      {t:"6,000", ok:true, why:"9 MB = 9,000,000 bytes. 9,000,000 ÷ 1,500 = 6,000 packets. In Python: print(9000000 / 1500)."},
      {t:"6", why:"That uses 9,000 bytes instead of 9,000,000. One megabyte is a million bytes."},
      {t:"48,000", why:"That multiplies by 8, turning bytes into bits. The packet size is in bytes, so keep everything in bytes."},
      {t:"13,500,000,000", why:"That multiplies the two numbers instead of dividing. You want how many 1,500-byte pieces fit into 9,000,000 bytes."}
    ]},
    {id:"t1u4-q48", lesson:"t1u4-l6", level:2, q:"In Kenji’s trace, hop 4 shows `* * * Request timed out.`, but hops 5 to 9 show times in ms. What does this mean?", options:[
      {t:"The router at hop 4 chose not to answer, but packets passed through it", ok:true, why:"Some routers don’t reply to trace requests. Because later hops answer, the packets clearly got through."},
      {t:"The connection broke at hop 4, so the website can’t be reached", why:"If it had broken there, hops 5 to 9 couldn’t answer either."},
      {t:"Hop 4 is Kenji’s home router, and it is switched off", why:"The home router is usually hop 1, and if it were off, nothing after it would answer."},
      {t:"The trace tool on his computer is faulty", why:"Lines of * are a normal part of traces. The tool is working."}
    ]},
    {id:"t1u4-q49", lesson:"t1u4-l6", level:3, q:"Light in glass fiber takes about 30 ms to cross a 6,000 km undersea cable one way. Diego’s game server is on the other side of that ocean. Which is true?", options:[
      {t:"His round trip to that server (there and back) can’t go much below about 60 ms, whatever internet plan he buys", ok:true, why:"A round trip crosses the cable twice: about 30 + 30 = 60 ms from distance alone. A faster plan moves more data each second; it can’t make light travel faster."},
      {t:"A faster plan would bring his round trip close to 0 ms", why:"A faster plan moves more data each second. The delay from distance stays the same."},
      {t:"Sending the data through a satellite about 36,000 km above the Earth would be quicker", why:"Up 36,000 km and down again is far longer than the 6,000 km cable, so the trip takes longer, not less time."},
      {t:"The 60 ms is caused by his home Wi-Fi", why:"Wi-Fi adds only a little delay. Most of this delay comes from the distance across the ocean."}
    ]},
    {id:"t1u4-q50", lesson:"t1u4-l2", level:1, q:"How many bits long is an IPv4 address?", options:[
      {t:"32 bits", ok:true, why:"Four numbers, each one byte (8 bits): 4 × 8 = 32 bits. That allows about 4.3 billion addresses."},
      {t:"8 bits", why:"8 bits is one of the four numbers. The whole address has four of them."},
      {t:"128 bits", why:"128 bits is the length of an IPv6 address."},
      {t:"4 bits", why:"An IPv4 address has 4 numbers, but each one uses 8 bits."}
    ]},
    {id:"t1u4-q51", lesson:"t1u4-l2", level:3, q:"Mei searches for “what is my IP address” and sees `2001:db8:4f2a::17`. She expected four numbers with dots. What is going on?", options:[
      {t:"Her connection uses IPv6; she can look for a line marked IPv4", ok:true, why:"Groups with colons are an IPv6 address. With IPv6, each device usually has its own public address. Many sites also show an IPv4 line with the address her home shares."},
      {t:"Her router has been hacked and its address replaced", why:"An IPv6 address is completely normal. Most networks use IPv4 and IPv6 side by side."},
      {t:"It is her private address inside her home", why:"Private IPv4 addresses look like 192.168.x.x. This is an IPv6 address, which the internet can see."},
      {t:"The search site made a mistake, because addresses always have dots", why:"Only IPv4 addresses use dots. IPv6 addresses use colons."}
    ]},
    {id:"t1u4-q52", lesson:"t1u4-l7", level:2, q:"Which part of `www.bbc.co.uk` is the registered domain?", options:[
      {t:"`bbc.co.uk`", ok:true, why:"The ending here is `.co.uk`, which works as one ending. The name just before it, `bbc`, plus that ending is the registered domain."},
      {t:"`co.uk`", why:"`.co.uk` is the ending. Many different organizations register names under it."},
      {t:"`www.bbc`", why:"Read from the right. `www` is a subdomain, and the ending must be part of the registered domain."},
      {t:"`uk`", why:"`.uk` is the country-code top-level domain, not the registered domain."}
    ]},
    {id:"t1u4-q53", lesson:"t1u4-l7", level:2, q:"During an outage of her ISP’s DNS resolver, Hana sets her Android phone’s **Private DNS** to another provider. What does this change?", options:[
      {t:"Names are looked up by a different resolver, so new sites can load again", ok:true, why:"Her phone stops asking the ISP’s broken resolver. It doesn’t make her connection faster in general; it only changes who looks up names."},
      {t:"Her connection becomes much faster for downloads", why:"A resolver only turns names into addresses. Download speed depends on bandwidth."},
      {t:"Her phone gets a new public IP address", why:"Her public address comes from her ISP’s network. The resolver doesn’t change it."},
      {t:"Websites can no longer use cookies", why:"Cookies are stored by the browser. DNS has nothing to do with them."}
    ]},
    {id:"t1u4-q54", lesson:"t1u4-l8", level:1, q:"What does UPnP do on a home router?", options:[
      {t:"Lets gadgets open a door from the internet into your network without asking you", ok:true, why:"It is handy for some games and devices, but harmful software can use it too. Official guides say to turn it off once your devices are set up."},
      {t:"Makes the Wi-Fi faster on the 5 GHz band", why:"UPnP has nothing to do with Wi-Fi speed or bands."},
      {t:"Hides the network name from neighbors", why:"That is a separate setting, and hiding the name isn’t real protection anyway."},
      {t:"Encrypts the Wi-Fi with a password", why:"That is the job of WPA3 or WPA2 security."}
    ]},
    {id:"t1u4-q55", lesson:"t1u4-l8", level:3, q:"Ana moves her printer to the guest network. Now her laptop on the main network can’t print. Why?", options:[
      {t:"The guest network keeps its devices apart from the main network", ok:true, why:"That separation is the point of a guest network. A printer that her laptop needs to reach belongs on the main network."},
      {t:"Printers can only use the 6 GHz band", why:"Most printers use 2.4 or 5 GHz. The band isn’t the issue."},
      {t:"The guest network has no internet connection", why:"Guest networks do reach the internet. What they block is access to the main network’s devices."},
      {t:"Her laptop needs a new IP address from her ISP", why:"Her ISP doesn’t control printing at home. The router is keeping the two networks apart."}
    ]},
    {id:"t1u4-q56", lesson:"t1u4-l8", level:2, q:"Dmitri is about to change his router’s admin password. What should he do first?", options:[
      {t:"Save the new password in his password manager before he saves the change", ok:true, why:"If he loses the new admin password, the only way back in is a factory reset, which wipes every setting."},
      {t:"Hide the network name so nobody sees the change", why:"Hiding the name adds no real protection and has nothing to do with the admin password."},
      {t:"Turn on WPS so he can get back in with a button", why:"WPS is for joining the Wi-Fi, and official guides advise turning it off."},
      {t:"Switch the security to WEP while he makes the change", why:"WEP is broken. There is no reason to weaken the Wi-Fi to change the admin password."}
    ]},
    {id:"t1u4-q57", lesson:"t1u4-l4", level:1, q:"In HTML, what does the tag `</p>` do?", options:[
      {t:"Ends a paragraph", ok:true, why:"`<p>` starts a paragraph and `</p>` ends it. The slash means “end”."},
      {t:"Starts a paragraph", why:"The start tag has no slash: `<p>`."},
      {t:"Prints the page", why:"Tags describe parts of the page. They don’t give printer commands."},
      {t:"Makes text large and bold", why:"That is what a heading such as `<h1>` looks like. `</p>` closes a paragraph."}
    ]},
    {id:"t1u4-q58", lesson:"t1u4-l4", level:3, q:"Kenji opens a news page. The text appears, but every picture is missing. What most likely went wrong?", options:[
      {t:"The requests for the image files failed, while the request for the HTML worked", ok:true, why:"Each image is its own request. The HTML arrived, so the browser could draw the text, but the image requests didn’t succeed."},
      {t:"DNS failed for the whole site", why:"If DNS had failed, no part of the page would load, not even the text."},
      {t:"His internet connection is completely down", why:"The text arrived, so his connection works."},
      {t:"The page was sent as one file, and the end of it was cut off", why:"Pages aren’t sent as one file. The HTML and each image are separate requests."}
    ]},
    {id:"t1u4-q59", lesson:"t1u4-l4", level:1, q:"A shop changes the address of its sale page. When you open the old address, your browser goes to the new one by itself. Which status code did the server send?", options:[
      {t:"301", ok:true, why:"301 means “moved permanently”. The browser follows to the new address without you doing anything."},
      {t:"404", why:"404 means the page wasn’t found. The browser would show an error instead of moving on."},
      {t:"503", why:"503 means the server is overloaded or down for repairs."},
      {t:"403", why:"403 means you aren’t allowed to see the page."}
    ]},
    {id:"t1u4-q60", lesson:"t1u4-l10", level:2, q:"As Kalani drives into the hills, the symbol at the top of her phone changes from 5G to E. What will she most likely notice?", options:[
      {t:"Web pages load very slowly, though short messages may still get through", ok:true, why:"E is a very old, slow standard. It can carry small amounts of data, such as text messages, but pages and video struggle."},
      {t:"Everything gets faster, because E is the newest standard", why:"E is one of the oldest and slowest. 5G is the newest."},
      {t:"Her phone switches to Bluetooth for the internet", why:"Bluetooth links nearby devices. It doesn’t connect a phone to the internet."},
      {t:"Her data allowance stops counting", why:"Mobile data counts against her allowance whatever the symbol says."}
    ]}
  ]
});

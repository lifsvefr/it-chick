/* Track 1 · Unit 1 · How computers work */
ICA.addUnit({
  id:"t1u1", track:"t1", n:1, title:"How computers work", icon:"🖥️",
  blurb:"What is inside the phone, laptop or tablet you use every day. How it stores and measures information. What the operating system does, and how to install apps safely. How to give your device first aid when something goes wrong. Ten short lessons, each with tasks you do on your own device, mostly on a phone.",
  goals:[
    "Describe any device as input, processing, storage and output, and tell hardware from software",
    "Explain what the CPU, RAM, storage and GPU each do, and read a real spec sheet with confidence",
    "Convert between bits, bytes, KB, MB, GB and TB, and between Mbps and MB/s, without the usual mistakes",
    "Explain what an operating system does, check that your device still gets updates, and install and remove apps from safe, official sources",
    "Close, restart and force-restart any device, and give it sensible first aid",
    "Describe a problem clearly when you ask for help, and recognize when to stop"
  ],
  read:[
    {book:"wss", where:"Chapter 1, “Technology in Everyday Life and Business”, Section 1.2 “Computer Hardware and Networks”", note:"A friendly overview of computer parts, operating systems and storage."},
    {book:"ics", where:"Chapter 5, “Hardware Realizations of Algorithms: Computer Systems Design”, Sections 5.1 “Computer Systems Organization” and 5.5 “Memory Hierarchy”", note:"A deeper, more technical look. Read it when you want the why behind the parts."},
    {book:"ics", where:"Chapter 6, “Infrastructure Abstraction Layer: Operating Systems”, Section 6.1 “What Is an Operating System?”"}
  ],
  lessons:[
  /* ================= LESSON 1 · What a computer is ================= */
  {
    id:"t1u1-l1", title:"What a computer is", minutes:85,
    hook:{q:"Which of these is a computer?", options:["A smartwatch","A Wi-Fi router","The control unit in a car","All of them"], answer:3, reveal:"All of them. Each one takes in information, follows stored instructions, keeps data and gives a result. A router is a computer with no screen, and a modern car has dozens of small ones. That one idea, input → processing → storage → output, is what this lesson is built on."},
    goals:[
      "Describe any device using four jobs: input, processing, storage and output",
      "Tell hardware from software, and say what an operating system and a web browser are",
      "Find the name and system version of the device you are using",
      "Recognize the many kinds of computers around you, and say what “the cloud” physically is"
    ],
    learn:[
      {h:"A machine that follows instructions", body:[
        {lead:"A computer is a machine that takes in information, follows a list of instructions to change it, keeps it, and gives you a result."},
        "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
        "This is the first lesson of the unit, so it starts from zero. You only need the phone, tablet or computer you are reading on.",
        "Think of a cook working from a recipe. Ingredients come in. The cook follows the recipe step by step. Some things go into the fridge for later. A finished dish comes out. A [[computer]] does the same kind of work. Its ingredients are numbers, letters, pictures and sounds. Its recipe is a **program**: a precise list of instructions written by people.",
        "The precise version: a computer is an electronic device that takes in [[input]], **processes** it by following stored instructions, **stores** data, and produces [[output]]. Two things make it different from a toaster. First, it is **programmable**: load different instructions and the same machine becomes a word processor, a video player or a map. Second, it works on **data** of any kind. Inside it, everything (text, photos, music, maps) is turned into numbers. Lesson 5 shows how.",
        {key:"A computer = input → processing → output, with storage keeping things for later. Everything else in this unit adds detail to those four jobs."}
      ]},
      {h:"The four jobs: input, processing, storage, output", body:[
        "Every computer, from a smartwatch to the big computers that run websites, does the same four jobs. Learning to see them is the most useful habit in this unit. When something goes wrong, you can ask: “Which of the four jobs is failing?”",
        {table:[
          ["Job","What it means","Examples of parts"],
          ["**Input**","Information coming **into** the computer","Keyboard, mouse, touchscreen, microphone, camera, fingerprint reader, sensors (GPS, motion)"],
          ["**Processing**","Following instructions to work on the information","The processor, a chip that carries out the program. You meet it properly in Lesson 2."],
          ["**Storage**","Keeping information for later, even when the power is off","The phone’s or laptop’s storage chips or drive, a memory card, a USB stick"],
          ["**Output**","Information going **out** to you or another device","Screen, speakers, headphones, printer, vibration motor"]
        ]},
        {fig:'<svg viewBox="0 0 340 250"><defs><marker id="t1u1-l1-mk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="9.4" y="12" width="170" height="54" rx="10" stroke-width="2"/><text x="94.4" y="35" text-anchor="middle">Input</text><text class="s" x="94.4" y="54" text-anchor="middle">keyboard, mic, camera</text><path class="d-ink" d="M94.4,67 L94.4,94" stroke-width="2" marker-end="url(#t1u1-l1-mk)"/><rect class="d-rose" x="9.4" y="98" width="170" height="54" rx="10" stroke-width="2"/><text x="94.4" y="121" text-anchor="middle">Processing</text><text class="s" x="94.4" y="140" text-anchor="middle">CPU follows the program</text><path class="d-ink" d="M94.4,153 L94.4,180" stroke-width="2" marker-end="url(#t1u1-l1-mk)"/><rect class="d-sage" x="9.4" y="184" width="170" height="54" rx="10" stroke-width="2"/><text x="94.4" y="207" text-anchor="middle">Output</text><text class="s" x="94.4" y="226" text-anchor="middle">screen, speaker, printer</text><rect class="d-gold" x="222.9" y="80" width="107.7" height="90" rx="10" stroke-width="2"/><text x="276.7" y="106" text-anchor="middle">Storage</text><text class="s" x="276.7" y="128" text-anchor="middle">keeps files</text><text class="s" x="276.7" y="144" text-anchor="middle">with the</text><text class="s" x="276.7" y="160" text-anchor="middle">power off</text><path class="d-ink" d="M181.3,114 L219.1,114" stroke-width="2" marker-end="url(#t1u1-l1-mk)"/><path class="d-ink" d="M221,136 L183.2,136" stroke-width="2" marker-end="url(#t1u1-l1-mk)"/><text class="s" x="201.2" y="106" text-anchor="middle">save</text><text class="s" x="201.2" y="154" text-anchor="middle">open</text></svg>', alt:"Diagram: Input flows down into Processing, and Processing flows down to Output. Beside Processing sits Storage: Processing saves to Storage and opens from Storage, shown by two arrows in opposite directions.", cap:"The four jobs. Processing is in the middle: it takes input, saves to and opens from storage, and sends results to output."},
        {ex:"Amara takes a photo of a receipt for her small business.\n**Input:** the camera sensor captures light. Her tap on the shutter button is input too.\n**Processing:** the phone’s processor turns the sensor readings into a picture, sharpens it and makes the file smaller.\n**Storage:** the photo is saved to the phone’s storage, so it is still there tomorrow.\n**Output:** the photo appears on the screen. Later she sends it by email, which is output to another computer.", label:"Worked example"},
        "Some parts do two jobs. A **touchscreen** is both input (it senses your finger) and output (it shows the picture). A **network connection** is both: messages come in and go out. That is normal. The four jobs describe what is happening, not which box a part is in.",
        {h:"Your turn 1 · works on a phone · about 5 minutes"},
        "Watch the four jobs happen on your own device.",
        {ol:[
          "Open your camera app and take a photo of anything near you.",
          "Close the camera app. On a phone, go back to the Home Screen (swipe up from the bottom edge, or tap the Home button).",
          "Open your photos app (**Photos** on iPhone, **Photos** or **Gallery** on Android). Find the photo you just took.",
          "On paper or in a note, write one part that did each job: input, processing, storage and output."
        ]},
        {ex:"Input: the camera (and your tap on the button).\nProcessing: the phone’s processor made the picture file.\nStorage: the phone’s storage kept the photo after you closed the camera.\nOutput: the screen showed it to you.", label:"Check your answer"},
        "If the photo was still there after you closed the camera, you have seen storage at work. If your answer named the same four parts, you have the model."
      ]},
      {h:"Hardware, software and the operating system", body:[
        "[[hardware|Hardware]] is every physical part you could touch: the screen, the keyboard, the chips, the battery, the cables. [[software|Software]] is the instructions: programs and the data they use. You can’t touch software, but you can see what it does.",
        "Think of a piano and sheet music. The piano is hardware. The music is software. The same piano can play thousands of pieces, and a new piece of music does not need a new piano. That is why a phone can gain new features through an update: the hardware stays the same, but the software changes.",
        {table:[
          ["Hardware","Software"],
          ["Physical; you can touch it","Instructions and data; you can’t touch it"],
          ["Wears out, breaks, can be replaced","Can be copied, updated, deleted, reinstalled"],
          ["Examples: processor, screen, battery, mouse, charger","Examples: operating system, web browser, photo app, a game"],
          ["Upgrading usually costs money and a screwdriver","Upgrading is often a free download"]
        ]},
        "Two pieces of software appear in almost every lesson of this unit, so here they are now:",
        {list:[
          "The [[operating-system|operating system]] (**OS**) is the main program that runs the whole device. It starts when you switch the device on, and every other app runs on top of it. Examples: **Windows**, **macOS** (on Mac computers), **ChromeOS** (on Chromebooks), **iOS** (on iPhones) and **Android** (on many other phones). Lesson 7 explains what it does.",
          "A [[web-browser|web browser]] is the app you use to open websites, such as Chrome, Safari, Edge or Firefox. Each website you have open in it is in its own [[browser-tab|tab]]: one open page inside the browser. You can have many tabs open at once and switch between them."
        ]},
        {warn:"A common mix-up: “My laptop is slow, so the hardware is old.” Often the cause is software: too many apps or tabs open, a stuck update, or something running in the background. Lessons 9 and 10 show how to check before blaming (or replacing) the hardware."},
        {h:"Your turn 2 · works on a phone · about 5 minutes"},
        "Find out which operating system your device runs, and which version. You will need this in many later lessons.",
        {list:[
          "**iPhone:** open **Settings → General → About**. Note the **Model Name** and the **iOS Version**.",
          "**Android:** open **Settings → About phone**. Note the model and the **Android version**. On some phones the version is under **Software information**.",
          "**Windows 11 and 10:** select **Start → Settings → System → About**. Note the **Edition** and **Version** under **Windows specifications**.",
          "**Mac:** click the **Apple menu** (top-left corner), then **About This Mac**. Note the model and the macOS name and version.",
          "**Chromebook:** select the time (bottom-right), then the **Settings** gear, then **About ChromeOS**. Note the version."
        ]},
        "**What you should have:** a model name and an OS name with a version number, for example “iPhone, iOS 27” or “Samsung Galaxy phone, Android 16”. Your numbers will differ. If it says **Windows 10**, note that too. Free security updates for Windows 10 ended on October 14, 2025. For now, open **Settings → Update & Security → Windows Update** and install anything waiting. Lesson 7 explains more.",
        {h:"Your turn 3 · works on a phone · about 3 minutes"},
        "Open your web browser and add one tab.",
        {list:[
          "**Safari on iPhone:** tap the tabs button (two overlapping squares) at the bottom, then tap **+**.",
          "**Chrome on Android or iPhone:** tap the square with a number in it, then tap **+** (or **New tab**).",
          "**On a computer:** press [[kbd:Ctrl]] + [[kbd:T]] (Mac: [[kbd:Cmd]] + [[kbd:T]]), or click the **+** next to your open tabs."
        ]},
        "**Check:** the tab count went up by one (in Chrome on a phone, the number in the square changes). Close the new tab again with its **×**. Every open tab uses some working memory, which is why Lesson 2 comes back to tabs."
      ]},
      {h:"Many kinds of computers", body:[
        "When people say “computer”, they often picture a desktop or a laptop. In fact you probably use a dozen computers every day. Anything with a processor running a program counts.",
        {table:[
          ["Kind","Typical input","Typical output","Notes"],
          ["Phone","Touchscreen, mic, cameras, GPS","Screen, speaker, vibration","A full computer in your pocket"],
          ["Tablet","Touchscreen, stylus, keyboard cover","Screen, speakers","Between a phone and a laptop"],
          ["Laptop / desktop","Keyboard, mouse or trackpad, webcam","Screen, speakers, printer","Best for long typing and many windows"],
          ["Smart TV, game console","Remote, controller, voice","Large screen, sound","Runs apps and gets updates like a phone"],
          ["Smartwatch","Touch, heart-rate and motion sensors","Small screen, vibration","Usually paired with a phone"],
          ["Car","Pedals, sensors, buttons, voice","Dashboard screen, engine control","Modern cars contain many small computers"],
          ["Wi-Fi router","Network traffic","Network traffic","A computer with no screen; it needs updates too"]
        ]},
        "Small computers are also built into washing machines, thermostats and ticket gates. You rarely see them, but they do the same four jobs. So anything that runs software can have bugs, needs updates, and can be a security risk. That is why Unit 3 talks about routers and smart devices as well as laptops."
      ]},
      {h:"Servers and what “the cloud” physically is", body:[
        "A [[server]] is a computer whose job is to serve other computers. When you open a website, your phone (the **client**) sends a request across the internet. A server somewhere sends back the page. Servers usually have no screen or keyboard. Thousands of them stand in racks inside large buildings called **data centers**, which have strong cooling, backup power and fast network links.",
        "That is all “[[cloud|the cloud]]” is: storage and processing on **other people’s computers**, run by a company, that you reach over the internet. When Lucía “saves to the cloud”, her photos are copied onto storage in servers in one or more data centers. They are real files on real hardware. She just doesn’t own or see that hardware.",
        {tip:"Cloud storage is useful: your files survive if your phone is lost. But it depends on your internet connection, your account and the company. Unit 2 covers cloud storage, syncing and backups properly."}
      ]},
      {h:"Why this model matters in real life", body:[
        "The four-jobs model is practical. It is the first question a good technician asks. Look at these everyday problems through it:",
        {list:[
          "**Kenji’s keyboard types nothing.** An input problem: check the cable or wireless connection and the battery first.",
          "**Priya’s phone says “Storage almost full” and can’t take photos.** A storage problem: the camera and processor are fine. There is no room to save.",
          "**Tomás’s laptop screen is black, but he hears the start-up sound.** The computer is processing. The output (screen, brightness, display cable or settings) is the suspect.",
          "**Mei’s laptop freezes during a video call with twenty browser tabs open.** Processing and working memory are overloaded. Closing tabs usually helps more than deleting files."
        ]},
        "A few misconceptions to drop now:",
        {list:[
          "“The internet is inside my computer.” The internet is a network that connects computers. Your device sends and receives data over it.",
          "“My files are inside the app.” Apps open and save files, but the files are kept in storage, on your device or on a server. If you delete the app, the files may or may not survive. It depends on where they were stored.",
          "“Phones aren’t real computers.” A modern phone has a processor, working memory, storage, an operating system and apps: every part this unit describes."
        ]},
        {key:"When something goes wrong, ask which job is failing: input, processing, storage or output. The answer tells you where to look first."}
      ]}
    ],
    try:[
      {id:"t1u1-l1-x1", after:1, type:"sort", q:"Sort each part by its **main** job.", buckets:["Input","Processing","Storage","Output"], items:[
        {t:"Microphone", b:0, why:"It turns your voice into data going into the computer."},
        {t:"Webcam", b:0, why:"It captures images and sends them in."},
        {t:"Processor", b:1, why:"It carries out the program’s instructions on the data."},
        {t:"The laptop’s storage drive", b:2, why:"It keeps files when the power is off, which is storage."},
        {t:"USB flash drive", b:2, why:"It keeps files you can carry to another computer. It doesn’t calculate or display anything."},
        {t:"Printer", b:3, why:"It puts results onto paper, which is output."},
        {t:"Headphones", b:3, why:"Sound comes out of the computer to you."}
      ], why:"Each part has a main job. Some parts (a touchscreen, a network connection) do two, but these seven each have one clear job."},
      {id:"t1u1-l1-x2", type:"sort", q:"Hardware or software?", buckets:["Hardware","Software"], items:[
        {t:"Web browser", b:1, why:"A program: instructions you install and update, with nothing to touch."},
        {t:"Charging cable", b:0, why:"A physical object."},
        {t:"Operating system", b:1, why:"The main program that runs the device. It is software even though it comes already installed."},
        {t:"Wi-Fi chip", b:0, why:"A physical part on the circuit board that sends and receives radio signals."},
        {t:"Spreadsheet app", b:1, why:"A program you open to work with tables of numbers."},
        {t:"Battery", b:0, why:"A physical part that stores electrical energy."},
        {t:"A downloaded game", b:1, why:"Instructions and data on your storage. You can delete and reinstall it."}
      ]},
      {id:"t1u1-l1-x3", after:3, type:"mcq", q:"Which of these are computers? Choose all that apply.", options:[
        {t:"A smartwatch", ok:true, why:"It has a processor, memory, storage and an operating system, and it runs apps."},
        {t:"A home Wi-Fi router", ok:true, why:"It runs software on a processor to direct network traffic. It has no screen, but it is a computer (and needs updates)."},
        {t:"A smart TV", ok:true, why:"It runs an operating system and apps, and it receives software updates."},
        {t:"A paper notebook", why:"It stores information, but it cannot process anything or follow instructions."},
        {t:"A wind-up mechanical clock", why:"Gears keep time, but there is no program and no data processing. It can’t be programmed to do anything else."}
      ], why:"A computer follows stored instructions to process data. Screens and keyboards are optional."},
      {id:"t1u1-l1-x4", type:"order", q:"Priya sends a voice message to her community group. Put what happens in order.", items:[
        {t:"She holds the record button and speaks into the microphone", why:"Input comes first: the microphone turns sound into a signal."},
        {t:"The processor turns the sound into digital data and makes it smaller", why:"Processing: the program converts and shrinks the recording."},
        {t:"The message is saved in her phone’s storage", why:"Storage: the file is kept so it can be sent and replayed."},
        {t:"The phone sends it over the network to a server", why:"Output to the network: the data leaves her phone."},
        {t:"A friend’s phone downloads it and plays it through the speaker", why:"Finally, output to a person, on another computer."}
      ]},
      {id:"t1u1-l1-x5", type:"mcq", q:"Lucía taps “Back up photos to the cloud”. Physically, where do her photos end up?", options:[
        {t:"On storage in servers in the company’s data centers", ok:true, why:"The cloud is other organizations’ computers that you reach over the internet. Her photos are real files on real drives."},
        {t:"Floating in the internet itself, not on any particular machine", why:"Data always has to be stored on some physical hardware. The internet only carries data between computers."},
        {t:"In a satellite orbiting the Earth", why:"Satellites can carry internet signals in some places. But cloud storage is in data centers on the ground."},
        {t:"Only on her phone, with a link to it saved online", why:"That would not protect her photos if the phone were lost. A cloud backup copies the files onto the company’s servers."}
      ]},
      {id:"t1u1-l1-x6", type:"match", q:"Match each problem to the job that is most likely failing.", pairs:[
        ["Letters you type don’t appear anywhere","Input","Nothing is getting into the computer. Check the keyboard connection or battery first."],
        ["“Storage full: can’t save photo”","Storage","The camera and processor work; there is no room left to keep the file."],
        ["Screen stays black but you hear the start-up sound","Output","The computer is running (you hear it). The picture isn’t reaching you."],
        ["Everything freezes when many apps are open","Processing","The processor and working memory are overloaded by too much running at once."]
      ]},
      {id:"t1u1-l1-x7", type:"explain", q:"Explain to a friend why asking “which of the four jobs is failing?” is a good first step when a device misbehaves. Use one example.", prompt:"Every device does four jobs…", hint:"Name the four jobs, then think about what a black screen with a working start-up sound tells you.", model:"Every device does four jobs. Input brings information in. Processing follows instructions to work on it. Storage keeps it for later. Output gives you the result. If you work out which job is failing, you know where to look first instead of guessing. For example, a laptop’s screen stays black, but you hear the start-up sound. Processing is clearly working, so the problem is output: check the screen, its brightness or the display cable.", points:["Names the four jobs: input, processing, storage, output", "Says it tells you where to look first instead of guessing", "Gives an example and matches it to the right job"]}
    ],
    apply:{
      intro:"Use the four-jobs model on the world around you. Both tasks work on a phone, with a note app or paper.",
      tasks:[
        {t:"Make a four-jobs map of your device (works on a phone, about 10 minutes)", how:["In a note, write four headings: Input, Processing, Storage, Output.","Under each heading, list every part of your device you can find. Include buttons, sensors and wireless connections.","Mark any part that does two jobs, such as a touchscreen.","Compare with this list for a typical phone. Input: touchscreen, microphone, cameras, buttons, fingerprint or face sensor. Processing: the processor. Storage: the built-in storage, a memory card if it has one. Output: screen, speaker, vibration, the headphone or charging port if it carries sound."], write:"Your four-jobs map."},
        {t:"Count the computers in your day (works on a phone, a few minutes over one day)", how:["Over one day, note every device you use that runs software: phone, TV, car, the card reader in a store, a ticket gate, your router.","Next to each one, write one input and one output.","In the evening, count them. Most people find at least six."], write:"Your list, with one input and one output for each."}
      ],
      proof:"Your device’s model and operating system version. A four-jobs map with at least two parts under each heading. Your list of the computers you used in one day."
    },
    read:[
      {book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”: “What Is a Computer?” and “How Computers Work”"},
      {book:"ics", where:"Chapter 5, Section 5.1 “Computer Systems Organization”: “Computer Systems” and “Hardware Organization of Systems”"}
    ]
  },
  /* ================= LESSON 2 · The processor and memory ================= */
  {
    id:"t1u1-l2", title:"The processor and memory", minutes:70,
    hook:{q:"A laptop becomes very slow with a video call and twenty browser tabs open. Which part is most likely overloaded?", options:["Its storage drive is too full","Its RAM, the working memory","Its screen","Its battery"], answer:1, reveal:"Most likely the **RAM**. Everything you have open right now is in RAM, like ingredients on a cook’s countertop. Twenty tabs plus a video call fill the counter, and the computer starts to struggle. Closing tabs usually helps more than deleting files. This lesson explains the difference between RAM and storage, the most common mix-up in computing."},
    goals:[
      "Say what the processor (CPU) does, and what cores and GHz mean on a spec sheet",
      "Tell memory (RAM) from storage, and use the two words correctly",
      "Find how much RAM and storage your own device has",
      "Work out what will help when a device is slow with many things open"
    ],
    learn:[
      {h:"The processor (CPU): the cook", body:[
        {lead:"The [[cpu|central processing unit (CPU)]], or processor, is the part that carries out the instructions."},
        "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
        "Back to the kitchen from Lesson 1. The CPU is the cook. It reads one instruction at a time and does it, very fast. Examples of instructions are “add these two numbers”, “copy this from here to there” and “if this is bigger, go to that step”. Everything a computer does is built from billions of these tiny steps.",
        "Two numbers describe a processor on a spec sheet (the list of parts on a store page or box):",
        {list:[
          "**Cores.** A [[core]] is one complete cook inside the chip. A 4-core processor is like four cooks in one kitchen. They can work on different tasks at the same time, such as your video call, your browser and an update.",
          "**Clock speed.** The [[clock-speed|clock speed]] is how many steps per second each core can take. It is measured in **gigahertz (GHz)**: 1 GHz means one billion steps per second. You will often see two numbers, such as “2.0 GHz, up to 4.5 GHz”. The chip speeds up for short bursts and slows down to save power and stay cool."
        ]},
        {warn:"You can’t compare processors by GHz alone. A newer design can do more work in each step, so a newer 2.5 GHz chip can beat an older 3.5 GHz one. Compare model names and generations, or read independent reviews."},
        "In phones, tablets and many laptops, the CPU is part of one chip that also contains the graphics processor and other parts. This is called a [[system-on-chip|system on a chip (SoC)]]. Inside it there are still cores carrying out the instructions."
      ]},
      {h:"Memory (RAM) and storage: the most common confusion", body:[
        "Many people mix these two up, even some salespeople. So take this section slowly.",
        {list:[
          "[[ram|RAM]] (random-access memory) is the **countertop** where the cook works. Whatever you have open right now is in RAM: apps, browser tabs, the document you are typing. The CPU can reach it almost instantly. RAM is very fast but **volatile**: it empties when the power goes off.",
          "[[storage|Storage]] is the **pantry**. It keeps your files, apps and the operating system, even with the power off. It is much bigger than RAM but slower."
        ]},
        {fig:'<svg viewBox="0 0 340 380"><defs><marker id="t1u1-l2-mk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-rose" x="18.9" y="14" width="170" height="60" rx="10" stroke-width="2"/><text x="103.9" y="40" text-anchor="middle">CPU</text><text class="s" x="103.9" y="60" text-anchor="middle">does the work</text><path class="d-ink" d="M85,76 L85,110" stroke-width="2" marker-end="url(#t1u1-l2-mk)"/><path class="d-ink" d="M122.8,110 L122.8,76" stroke-width="2" marker-end="url(#t1u1-l2-mk)"/><rect class="d-lup" x="18.9" y="114" width="170" height="76" rx="10" stroke-width="2"/><text x="103.9" y="138" text-anchor="middle">RAM</text><text class="s" x="103.9" y="157" text-anchor="middle">what’s open now</text><text class="s" x="103.9" y="175" text-anchor="middle">empties at power-off</text><path class="d-ink" d="M85,192 L85,226" stroke-width="2" marker-end="url(#t1u1-l2-mk)"/><path class="d-ink" d="M122.8,226 L122.8,192" stroke-width="2" marker-end="url(#t1u1-l2-mk)"/><text class="s" x="75.6" y="213" text-anchor="end">save</text><text class="s" x="132.2" y="213">open</text><rect class="d-gold" x="18.9" y="230" width="170" height="76" rx="10" stroke-width="2"/><text x="103.9" y="254" text-anchor="middle">Storage</text><text class="s" x="103.9" y="273" text-anchor="middle">SSD or HDD</text><text class="s" x="103.9" y="291" text-anchor="middle">keeps files, no power</text><path class="d-ink" d="M226.7,26 L226.7,294" stroke-width="2" marker-start="url(#t1u1-l2-mk)" marker-end="url(#t1u1-l2-mk)"/><text x="238" y="40">faster,</text><text x="238" y="58">smaller</text><text x="238" y="268">bigger,</text><text x="238" y="286">slower</text><rect class="d-panel" x="9.4" y="320" width="321.1" height="50" rx="8" stroke-width="1"/><text class="s" x="170" y="341" text-anchor="middle">Open a file: storage → RAM → CPU.</text><text class="s" x="170" y="359" text-anchor="middle">Save: RAM → storage.</text></svg>', alt:"Diagram: CPU, RAM and Storage stacked from top to bottom, with two-way arrows between CPU and RAM, and between RAM and Storage. Opening a file copies it from storage into RAM for the CPU; saving copies it from RAM back to storage. A side arrow shows that toward the CPU things are faster and smaller; toward storage they are bigger and slower, and storage keeps files without power.", cap:"When you open a file it is copied from storage into RAM, where the CPU works on it. Saving copies your changes back to storage."},
        {table:[
          ["","RAM (memory)","Storage"],
          ["Job","Holds what is open right now","Keeps files, apps and the operating system"],
          ["Power off","Empties","Keeps everything"],
          ["Speed","Very fast","Slower"],
          ["Typical size","A few GB to a few dozen GB","Tens to thousands of GB"],
          ["Shortage feels like","Slowness with many things open; apps restart when you go back to them","“Storage full” messages; can’t save, install or update"],
          ["Phone box usually shows","Often not shown","The big number, such as 128 GB or 256 GB"]
        ]},
        "**GB** stands for **gigabyte**, a unit for an amount of data. Lesson 5 explains exactly how big it is. For now, a bigger number means more room.",
        {ex:"Tomás says: “My phone has 256 GB of memory.” His phone box says **256 GB**. That number is **storage**. His phone’s RAM is a much smaller number that the box may not even mention.\n\nHana’s laptop is slow with thirty tabs open. Deleting vacation videos (storage) won’t help much. Closing tabs and apps (freeing RAM) will.", label:"Worked example"},
        {key:"RAM is the countertop; storage is the pantry. Not enough RAM makes a device slow; not enough storage stops it saving and updating."},
        "One more detail. When RAM is full, the operating system moves some of it into storage for a while. This is called **swap** (or paging). It keeps things working but slows them down. On a phone, the system may close apps you are not using instead. So when you go back to one, it starts again from the beginning.",
        {h:"Your turn 1 · works on a phone · about 5 minutes"},
        "Find how much RAM and storage your device has.",
        {list:[
          "**iPhone:** **Settings → General → About**. **Capacity** is the storage and **Available** is the free part. Apple doesn’t show RAM in Settings.",
          "**Android:** **Settings → About phone**. Many phones show **RAM** and **Storage** here. Some makers put them under **Device information** or **Hardware information**. Storage is also at **Settings → Storage** (Samsung: **Settings → Device care → Storage**).",
          "**Samsung:** About phone usually doesn’t show RAM. Try **Settings → Device care → Memory** (on some models, **Battery and device care → Memory**). If that screen shows no total, use the spec sheet (next point).",
          "**Any phone that doesn’t show RAM:** in your browser, search for your model name (from Lesson 1) plus “specifications”, and open the maker’s page. Look for the line called **RAM** or **Memory**.",
          "**Windows 11 and 10:** **Settings → System → About** shows **Installed RAM**. **Settings → System → Storage** shows the storage.",
          "**Mac:** **Apple menu → About This Mac** shows **Memory** (RAM). **System Settings → General → Storage** shows the storage.",
          "**Chromebook:** open the **Diagnostics** app (press the Launcher key and type “Diagnostics”) to see memory. Storage is at **Settings → System preferences → Storage management**."
        ]},
        "**Check:** if you found both numbers, the storage number should be many times bigger than the RAM number, for example 8 GB of RAM and 256 GB of storage. If you have an iPhone, you will only find the storage. That is expected.",
        {h:"Your turn 2 · works on a phone · about 3 minutes"},
        "Use the numbers you found. Divide the storage by the RAM.",
        {ex:"A phone has 8 GB of RAM and 256 GB of storage.\n256 ÷ 8 = 32.\nThe storage is 32 times bigger than the RAM.", label:"Worked example"},
        "Now do it with your own numbers. **What you should get:** a number bigger than 1, usually between 8 and 100. If you got a number below 1, you divided the wrong way around. If you have an iPhone, or you couldn’t find your RAM, use the example phone above and check you also get 32."
      ]},
      {h:"What helps when a device is slow", body:[
        "When a device is slow with many things open, ask: is the countertop (RAM) full, or is the pantry (storage) full? The fix is different.",
        {table:[
          ["What you see","Likely cause","What helps"],
          ["Slow with many apps or tabs open; apps restart when you go back","RAM is full","Close tabs and apps you are not using"],
          ["“Storage full”; can’t take photos, install apps or update","Storage is full","Remove apps and files you don’t need (Lesson 10)"],
          ["Slow even with almost nothing open, and storage is nearly full","Both: no room left for swap","Free up storage first, then restart"]
        ]},
        {ex:"Kenji’s laptop has **16 GB** of RAM. In this example, the operating system uses about **4 GB**, his video call about **2 GB**, and each browser tab about **0.5 GB**. (Real tabs vary a lot.)\nRoom left for tabs: 16 − 4 − 2 = 10 GB.\nNumber of tabs: 10 ÷ 0.5 = **20 tabs** before RAM is full.", label:"Worked example: a RAM budget"},
        {h:"Your turn 3 · works on a phone · about 4 minutes"},
        "Count the tabs open in your phone’s web browser, then close the ones you no longer need.",
        {list:[
          "**Safari on iPhone:** tap the tabs button (two squares). The screen shows all your tabs, and the number appears at the top or bottom. Close one with its **×**.",
          "**Chrome on Android or iPhone:** the number inside the square button is your tab count. Tap it to see them all, and close one with its **×**.",
          "**On a computer:** count the tabs along the top of the browser window. Close one with its **×**."
        ]},
        "**Check:** write down the number before and after. The number after should be smaller. Many people find more than 20 tabs they had forgotten. Each one can use some of the device’s RAM."
      ]}
    ],
    try:[
      {id:"t1u1-l2-x1", type:"mcq", q:"Tomás’s phone box says **8 GB RAM · 256 GB**. He tells a friend, “My phone has 256 GB of memory.” What is the 256 GB actually measuring?", options:[
        {t:"Storage: the space for photos, apps and files", ok:true, why:"The big number on a phone box is storage, which stays when the phone is off. RAM is the 8 GB figure."},
        {t:"RAM: the working memory that open apps use while they run", why:"The RAM here is 8 GB. Storage is usually many times larger than RAM, which is a good clue."},
        {t:"The speed of the processor", why:"Processor speed is measured in GHz, not GB. GB measures an amount of data."},
        {t:"How much mobile data he can use each month", why:"That depends on his phone plan, not on the phone itself."}
      ], why:"In everyday speech people say “memory” for both, but on a spec sheet RAM and storage are different parts."},
      {id:"t1u1-l2-x2", type:"sort", q:"Does each statement describe RAM or storage?", buckets:["RAM","Storage"], items:[
        {t:"Empties when the power goes off", b:0, why:"RAM is volatile: it needs power to hold data."},
        {t:"Still has your photos after a restart", b:1, why:"Storage keeps data without power."},
        {t:"Holds the apps and tabs you have open right now", b:0, why:"Open work is in RAM so the processor can reach it fast."},
        {t:"Where the operating system is installed", b:1, why:"The OS is kept in storage and loaded into RAM when the device starts."},
        {t:"Running short makes the device slow when many things are open", b:0, why:"Too little RAM forces the system to juggle, which feels slow."},
        {t:"Running short gives “can’t install update” messages", b:1, why:"Updates need free space in storage."}
      ]},
      {id:"t1u1-l2-x9", after:2, type:"number", q:"Priya’s laptop has **8 GB** of RAM. In this example, the operating system uses **3 GB** and her music app uses **1 GB**. Each browser tab uses about **0.5 GB**. About how many tabs can she open before RAM is full?", answer:8, tol:0, unit:"tabs", why:"Room left: 8 − 3 − 1 = 4 GB. Then 4 ÷ 0.5 = **8 tabs**.", wrongs:[
        {v:16, tol:0, why:"That divides all 8 GB by 0.5. The operating system and the music app need their share first: 8 − 3 − 1 = 4 GB is left."},
        {v:10, tol:0, why:"That takes away only the operating system (8 − 3 = 5 GB). Take away the music app’s 1 GB too."},
        {v:2, tol:0, why:"That multiplies 4 by 0.5. To find how many tabs fit, divide the room left by the size of one tab: 4 ÷ 0.5 = 8."}
      ], hint2:"First take away what the operating system and the music app use. Then divide what is left by 0.5."},
      {id:"t1u1-l2-x4", type:"mcq", q:"Hana’s laptop is very slow during video calls. A built-in tool that shows how busy the laptop is (Task Manager, which Lesson 10 shows you) says **Memory 95% used**. Her storage settings show the drive is only **40% full**. What is most likely to help right away?", options:[
        {t:"Close browser tabs and apps she isn’t using during the call", ok:true, why:"Memory (RAM) is nearly full, so freeing RAM gives the call room to run."},
        {t:"Delete old photos to free up storage", why:"Storage is only 40% full, which is plenty of room. Deleting files frees storage, not RAM."},
        {t:"Buy a bigger external hard drive", why:"An external drive adds storage, which isn’t the problem here."},
        {t:"Restart the video call with her camera turned off", why:"That might save a little, but the call is not the main problem. With memory at 95%, closing the tabs and apps she isn’t using frees far more."}
      ], why:"Always look at which resource is full before deciding what to fix."},
      {id:"t1u1-l2-x8", type:"explain", q:"A salesperson says: “This laptop has 512 GB of memory, so it will never slow down, however many tabs you open.” Explain what is wrong with that.", hint:"Is 512 GB more likely to be RAM or storage? Which one holds what you have open?", model:"512 GB is almost certainly the storage (the SSD), not the memory. Storage is the pantry: it keeps files, apps and the operating system even when the power is off. RAM is the countertop: it holds whatever is open right now and empties when you switch off. The number of tabs and apps you can keep open smoothly depends mainly on RAM. RAM is usually a few to a few dozen GB, so you would need to check the RAM figure instead.", points:["Says 512 GB is storage, not RAM", "Explains that RAM holds what is open right now", "Explains that storage keeps things when the power is off", "Says lots of open tabs depend mainly on RAM"]}
    ],
    apply:{
      intro:"Write down the key numbers of the device you use most. You will use them again in later lessons. Choose your device with the buttons above the steps (on a phone or tablet: **Phone or tablet**).",
      tasks:[
        {t:"Your device’s processor, RAM and storage (works on a phone, about 5 minutes)", how:{
          win:["These steps are for Windows 11. Windows 10 is very similar. Open **Settings → System → About**. Under **Device specifications**, note **Processor** and **Installed RAM**.","Open **Settings → System → Storage** and note the total size and how much is used."],
          mac:["Click the **Apple menu → About This Mac**. Note the **Chip** (or **Processor**) and **Memory**.","Open **Apple menu → System Settings → General → Storage** and note the total and the space available."],
          chromeos:["Open the **Diagnostics** app (press the Launcher key and type “Diagnostics”). It shows the CPU, memory (RAM) and battery.","Open **Settings → System preferences → Storage management** and note how much is used and free. If you can’t find it, type “storage” in the search box at the top of Settings."],
          phone:["**iPhone:** **Settings → General → About** shows **Capacity** (storage) and **Available**. Apple doesn’t list RAM or the processor in Settings. The **Model Name** is enough to look them up later.","**Android:** **Settings → About phone** shows storage and, on many phones, RAM and the processor. Storage is also at **Settings → Storage** (Samsung: **Settings → Device care → Storage**). On Samsung, try **Settings → Device care → Memory** for RAM.","**No RAM or processor shown?** Search for your model name plus “specifications” and read them from the maker’s page."]
        }, write:"Processor, RAM, total storage and free storage."}
      ],
      proof:"Your device’s processor and RAM (if shown), and its total and free storage. Your storage ÷ RAM answer. Your tab count before and after tidying."
    },
    read:[
      {book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Information Processing, Storage, and Memory”"},
      {book:"ics", where:"Chapter 5, Section 5.5 “Memory Hierarchy”: “Memory and Storage”"}
    ]
  },
  /* ================= LESSON 3 · Storage, graphics and cooling (new, split from the old Lesson 2) ================= */
  {
    id:"t1u1-l6", title:"Storage, graphics and cooling", minutes:60,
    hook:{q:"A phone has no fan. On a hot day in a parked car, it suddenly becomes slow and dims its screen. Why?", options:["Its storage is full","It is too hot, so its chip slows down to protect itself","Its internet connection is weak","Its battery is too new"], answer:1, reveal:"**It is too hot.** Processors turn electricity into heat. When a chip gets too hot, it slows itself down, and a phone may dim its screen or show a temperature warning. Let it cool in the shade. This lesson covers the parts inside a device besides the processor and RAM: storage drives, graphics, the main board and cooling."},
    goals:[
      "Compare SSDs and hard disk drives, and know which kind your devices use",
      "Say what a GPU does, and when integrated graphics are enough",
      "Explain why heat makes a device slow down, and how to keep it cool",
      "Work out what share of your storage is free"
    ],
    learn:[
      {h:"Two kinds of storage drive", body:[
        {lead:"Storage comes in two main kinds: drives with spinning disks, and drives made of memory chips."},
        "**Time for this lesson:** about 10 minutes of reading and about 50 minutes of practice. Your turn 1 and 2 **work on a phone**. Your turn 3 is quicker with a laptop, but a phone works too.",
        {list:[
          "A [[hdd|hard disk drive (HDD)]] stores data on spinning metal disks. A tiny arm moves across them to read and write, a little like a record player. The moving parts make it slower and easier to damage. But it gives a lot of space for the price.",
          "A [[ssd|solid-state drive (SSD)]] stores data in **flash memory** chips with no moving parts. USB sticks and phone storage use the same kind of chips. An SSD is much faster and silent, and it survives bumps better."
        ]},
        {table:[
          ["","SSD","HDD"],
          ["How it stores data","Flash memory chips","Spinning magnetic disks"],
          ["Speed","Much faster: quicker start-up and app opening","Slower, especially with many small files"],
          ["Moving parts","None","Yes, so it is more easily damaged by drops"],
          ["Noise","Silent","Can hum or click"],
          ["Cost for the same space","Higher","Lower, so popular for big backup drives"]
        ]},
        {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="10" y="8" width="320" height="136" rx="10" stroke-width="1.5"/><text x="170" y="30" text-anchor="middle">Hard disk (HDD)</text><circle class="d-gold" cx="88" cy="88" r="42" stroke-width="2"/><circle class="d-panel" cx="88" cy="88" r="7" stroke-width="2"/><path class="d-ink" d="M158,52 L104,78" stroke-width="4"/><circle class="d-inkf" cx="158" cy="52" r="6"/><text class="s" x="188" y="70">spinning disk,</text><text class="s" x="188" y="88">moving arm</text><text class="s" x="188" y="110">slower; cheaper</text><text class="s" x="188" y="128">for lots of space</text><rect class="d-panel" x="10" y="156" width="320" height="136" rx="10" stroke-width="1.5"/><text x="170" y="178" text-anchor="middle">SSD (flash storage)</text><rect class="d-lup" x="28" y="198" width="30" height="40" rx="3" stroke-width="2"/><rect class="d-lup" x="66" y="198" width="30" height="40" rx="3" stroke-width="2"/><rect class="d-lup" x="104" y="198" width="30" height="40" rx="3" stroke-width="2"/><rect class="d-lup" x="142" y="198" width="30" height="40" rx="3" stroke-width="2"/><path class="d-ink" d="M24,250 L176,250" stroke-width="2"/><text class="s" x="188" y="212">memory chips,</text><text class="s" x="188" y="230">no moving parts</text><text class="s" x="188" y="252">much faster;</text><text class="s" x="188" y="270">in phones and</text><text class="s" x="188" y="286">most laptops</text></svg>', alt:"Diagram in two parts. Top: a hard disk, drawn as a spinning disk with a moving arm, labeled slower, moving parts, cheaper for lots of space. Bottom: an SSD, drawn as a row of chips, labeled faster, no moving parts, used in phones and most laptops.", cap:"A hard disk moves an arm over spinning disks. An SSD reads memory chips directly, which is why it is so much faster."},
        "Phones, tablets and many low-cost laptops use flash storage that is fixed onto the main board. Spec sheets may call it **eMMC** or **UFS**. It works like an SSD, but it usually can’t be upgraded later. So choose enough storage when you buy.",
        {tip:"For the drive the operating system runs from, an SSD makes the biggest difference to how fast a computer feels. Hard disks still make sense for large external backup drives."},
        {h:"Your turn 1 · works on a phone · about 4 minutes"},
        "Find out which kind of storage your device uses.",
        {list:[
          "**Phone or tablet (iPhone or Android):** you don’t need to look anything up. Every current phone and tablet uses flash storage, the same technology as an SSD.",
          "**Mac or Chromebook:** current models also use flash storage (an SSD or eMMC). You can write “SSD”.",
          "**Windows 11 and 10:** press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]] to open Task Manager. If it opens as a small window with only a short list of apps, select **More details** at the bottom. Then select **Performance** (on Windows 11, the icon that looks like a small chart, on the left; on Windows 10, a tab at the top). Select **Disk 0**. The type, **SSD** or **HDD**, usually appears next to its name."
        ]},
        "**What you should have:** one word, SSD (or flash) or HDD, for each device you checked. If a Windows laptop says HDD, it is likely to feel slow, and an SSD would be the most useful upgrade."
      ]},
      {h:"How full is your storage?", body:[
        "Storage that is nearly full causes trouble. Updates fail, the camera can’t save, and the device has no room for swap (Lesson 2). A simple rule of thumb: try to keep **at least a tenth** of your storage free. More is better.",
        "To compare devices of different sizes, work out the **percentage** that is free: what share of every 100 parts.",
        {ex:"Mei’s phone has **128 GB** of storage. **32 GB** is free.\nFree share: 32 ÷ 128 = 0.25.\nAs a percentage: 0.25 × 100 = **25% free**.\nThat is more than a tenth (10%), so she has room for now.", label:"Worked example: free space as a percentage"},
        {h:"Your turn 2 · works on a phone · about 4 minutes"},
        "Use the total storage and the free (or available) storage you noted in Lesson 2. If you didn’t note them, look again: **iPhone:** **Settings → General → About** (**Capacity** and **Available**). **Android:** **Settings → Storage** (Samsung: **Settings → Device care → Storage**). On a computer, use the storage settings from Lesson 2.",
        {ol:[
          "Divide the free space by the total.",
          "Multiply by 100 to get a percentage."
        ]},
        "**Check:** your answer must be between 0 and 100. If it is bigger than 100, you divided the total by the free space; swap them around. Below 10% means it is time to free some space (Lesson 10 shows how)."
      ]},
      {h:"Graphics: the GPU", body:[
        "The [[gpu|graphics processing unit (GPU)]] is a second kind of processor. A CPU is like a few skilled cooks. A GPU is like hundreds of helpers who each do one simple job at the same time. That is exactly what a picture needs: millions of dots on the screen, each needing its own small calculation. The GPU draws everything on your screen and plays video smoothly. It also powers games, photo and video editing, and many AI tasks.",
        {list:[
          "**Integrated** graphics are built into the main chip. Most phones and laptops have them. They are fine for documents, browsing, video calls and watching video.",
          "A **dedicated** GPU is a separate chip or card. It adds power for gaming, 3D design or video editing. It also costs more, makes more heat and uses more battery."
        ]}
      ]},
      {h:"The main board, power and cooling", body:[
        "The [[motherboard]] (also called the main board or logic board) is the large circuit board that connects everything: processor, RAM, storage, ports and wireless chips. Think of it as the building’s wiring and corridors.",
        "**Power** comes from a battery (in portable devices) or a power supply inside a desktop. **Cooling** matters because processors turn electricity into heat. Laptops use fans and thin metal pipes that carry heat away to **vents**: openings where air goes in and out. Phones and some thin laptops have no fan. They spread the heat through the case instead.",
        "When a chip gets too hot, it slows itself down to protect itself. You feel this as sudden slowness. A phone may also dim its screen or show a temperature warning.",
        {warn:"Keep vents clear. A laptop on a bed or cushion can’t breathe, so it slows down or overheats. A swollen battery, a burning smell or a device too hot to hold are reasons to stop using it and get help (Lesson 10)."},
        {h:"Your turn 3 · works on a phone · about 4 minutes"},
        "Find how your device gets rid of heat.",
        {list:[
          "**Laptop or desktop:** look at the bottom, the sides and the back for vents (rows of small slots or holes). Note where they are. With the computer on, hold your hand near one for a few seconds.",
          "**Phone or tablet:** look all around the edges. You will find holes for the speaker, the microphone and the charger, but no vents. Feel the back after a few minutes of video."
        ]},
        "**What you should find:** most laptops have vents underneath or at the back, and you may feel warm air. If the vents are underneath, the laptop needs a hard, flat surface, not a cushion. A phone has no vents and no fan: it cools through its case. So it slows down if it gets very hot, for example in a hot car or in direct sun."
      ]}
    ],
    try:[
      {id:"t1u1-l2-x3", type:"match", q:"Match each part to the kitchen job it is most like.", pairs:[
        ["CPU","The cook who follows the recipe","The CPU carries out instructions, one tiny step at a time."],
        ["RAM","The countertop where today’s ingredients are laid out","RAM holds what is in use right now and is cleared at the end of the day."],
        ["SSD or hard disk","The pantry that keeps food for later","Storage keeps things when the power (the cook) is gone."],
        ["Motherboard","The corridors and wiring that connect every room","It connects every part so they can pass data and power."],
        ["Fan and heat pipes","The kitchen’s ventilation","Cooling carries away heat so the processor doesn’t have to slow down."]
      ]},
      {id:"t1u1-l2-x7", type:"sort", q:"SSD or hard disk drive (HDD)?", buckets:["SSD","HDD"], items:[
        {t:"Stores data on spinning magnetic disks", b:1, why:"That is how a hard disk works, with a moving read arm."},
        {t:"No moving parts", b:0, why:"An SSD uses flash memory chips."},
        {t:"Usually cheaper for the same space, so popular for big backup drives", b:1, why:"Hard disks still give the most space for the money."},
        {t:"Makes a laptop start up and open apps much faster", b:0, why:"SSDs are many times faster than hard disks."},
        {t:"More easily damaged if dropped while running", b:1, why:"The moving arm and spinning disks are sensitive to knocks."},
        {t:"Same family of technology as a USB stick", b:0, why:"Both use flash memory."}
      ]},
      {id:"t1u1-l6-x1", type:"number", q:"Sione’s laptop has a **512 GB** SSD. **64 GB** is free. What percentage of the storage is free?", answer:12.5, tol:0.1, unit:"%", why:"64 ÷ 512 = 0.125. Then 0.125 × 100 = **12.5%**. That is just above a tenth, so it is a good moment to tidy up.", wrongs:[
        {v:800, tol:1, why:"That divides 512 by 64 and multiplies by 100. Divide the free space by the total: 64 ÷ 512."},
        {v:0.125, tol:0.001, why:"That is the share as a decimal. Multiply by 100 to turn it into a percentage."},
        {v:87.5, tol:0.1, why:"That is the share that is **used** (448 of 512). The question asks how much is free."},
        {v:8, tol:0, why:"That is 512 ÷ 64, which says the total is 8 times the free space. Divide 64 by 512 and multiply by 100 instead."}
      ], hint2:"Free ÷ total, then × 100."},
      {id:"t1u1-l6-x2", type:"mcq", q:"Fatima wants a laptop for writing, spreadsheets, video calls and watching movies. A salesperson says she needs a dedicated graphics card. Is that right?", options:[
        {t:"No. Integrated graphics handle these tasks, and a dedicated GPU adds cost, heat and battery drain", ok:true, why:"Integrated graphics are built for everyday work and video. A dedicated GPU helps with games, 3D design and heavy video editing."},
        {t:"Yes. Every laptop needs a dedicated GPU to show a picture on the screen", why:"Integrated graphics in the main chip draw the screen on most laptops and every phone."},
        {t:"Yes. A dedicated GPU makes spreadsheets calculate faster", why:"Spreadsheets mainly use the CPU. A dedicated GPU doesn’t help ordinary spreadsheet work."},
        {t:"No. GPUs are only used in phones, not in laptops", why:"Laptops have GPUs too, usually integrated into the main chip."}
      ]}
    ],
    apply:{
      intro:"Put this lesson to work on the device you use most.",
      tasks:[
        {t:"A storage and cooling check (works on a phone, about 5 minutes)", how:["Write the kind of storage your device uses (Your turn 1) and the percentage that is free (Your turn 2).","If less than 10% is free, write one thing you could remove. Don’t delete anything yet: Lesson 10 shows how to do it safely.","Write where your device’s vents are, or “no vents” for a phone or tablet.","Write one place where you often use the device that could block its cooling or make it hot (a bed, a sofa cushion, a sunny car dashboard). If there is none, write “none”."], write:"Storage type, % free, vents, and one risky place (or none)."}
      ],
      proof:"A note with your device’s storage type, the percentage of storage that is free, where its vents are, and one place where you will avoid using it."
    },
    read:[
      {book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Personal Computers and Devices”"},
      {book:"ics", where:"Chapter 5, Section 5.5 “Memory Hierarchy”: “Storage Technologies”"}
    ]
  },
  /* ================= LESSON 4 · Ports, connections and spec sheets (new, split from the old Lesson 2) ================= */
  {
    id:"t1u1-l7", title:"Ports, connections and spec sheets", minutes:85,
    hook:{q:"A USB-C cable charges Ana’s phone perfectly. She uses it to connect her laptop to a monitor, and the monitor says “No signal”. Is the cable broken?", options:["Yes, it must be broken","Not necessarily: USB-C is a shape, and not every cable or port carries video","Yes, because USB-C can never carry a picture","No, the monitor needs more RAM"], answer:1, reveal:"**Not necessarily.** Every USB-C plug has the same shape, but cables and ports differ inside. Some carry only power and slow data. Video works only when the port, the cable and the monitor all support it. This lesson shows the common connections, and how to read a spec sheet when you choose a device."},
    goals:[
      "Recognize the common ports and wireless connections, and what each is for",
      "Explain why two USB-C cables can behave differently",
      "Check your Bluetooth and Wi-Fi connections in Settings",
      "Read a real spec sheet and judge whether a device suits everyday study and work"
    ],
    learn:[
      {h:"Ports and peripherals", body:[
        {lead:"A port is a socket on a device where you plug in a cable."},
        "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Everything **works on a phone**.",
        "A [[port]] is a socket where you plug something in. A [[peripheral]] is any extra device you connect: a mouse, keyboard, printer, monitor, external drive or headset. Here are the connections you meet most often:",
        {table:[
          ["Connection","What it looks like","Typical use"],
          ["[[usb|USB-A]]","Flat rectangle; fits only one way up","Mice, keyboards, USB sticks, older chargers"],
          ["[[usb|USB-C]]","Small oval; fits either way up","Charging, data, monitors; most new phones and laptops"],
          ["Lightning","Small flat plug; fits either way up","Charging and data on older iPhones (before iPhone 15)"],
          ["[[hdmi|HDMI]]","Wide, with slanted corners","Monitors, TVs, projectors"],
          ["Headphone jack","Small round hole","Wired headphones and microphones"],
          ["Ethernet","Like a wide phone plug with a clip","A wired network connection to a router"]
        ]},
        {fig:'<svg viewBox="0 0 340 330"><rect class="d-rose" x="120" y="10" width="100" height="36" rx="18" stroke-width="2"/><text x="170" y="33" text-anchor="middle">USB-C</text><text class="s" x="170" y="66" text-anchor="middle">the same plug on every cable</text><rect class="d-panel" x="10" y="80" width="320" height="44" rx="8" stroke-width="1.5"/><text x="24" y="100">Cable 1</text><text class="s" x="24" y="116">charging only</text><rect class="d-panel" x="10" y="134" width="320" height="44" rx="8" stroke-width="1.5"/><text x="24" y="154">Cable 2</text><text class="s" x="24" y="170">charging + data</text><rect class="d-sage" x="10" y="188" width="320" height="44" rx="8" stroke-width="2"/><text x="24" y="208">Cable 3</text><text class="s" x="24" y="224">charging + data + video</text><rect class="d-gold" x="10" y="246" width="320" height="76" rx="8" stroke-width="2"/><text x="170" y="270" text-anchor="middle">Video works only if</text><text class="s" x="170" y="290" text-anchor="middle">the port, the cable and the screen</text><text class="s" x="170" y="308" text-anchor="middle">all support it</text></svg>', alt:"Diagram: one USB-C plug at the top, with three cables below it that look the same. The first carries charging only, the second charging and data, the third charging, data and video. A note says video works only if the port, the cable and the screen all support it.", cap:"USB-C is a shape, not a promise. The same plug can carry different things, depending on the cable and the port."},
        {warn:"The same oval plug can also carry slow or fast data, and small or large amounts of charging power. A small phone charger may charge a laptop very slowly, or not at all. To know what a port can do, look for small symbols next to it, or check the maker’s spec sheet."},
        "Some USB-C ports are also labeled **Thunderbolt** (with a lightning-bolt symbol). They have the same shape and add extra speed and features. A Thunderbolt port also works with ordinary USB-C devices.",
        {h:"Your turn 1 · works on a phone · about 3 minutes"},
        "Look around the edges of your phone (and your computer, if you have one). Name each socket using the table above.",
        "**What you should find:** most phones from the last few years have **one USB-C port** and no headphone jack. iPhones before the iPhone 15 have a **Lightning** port instead. A laptop usually has two to four ports: often USB-C, sometimes USB-A, HDMI and a headphone jack. On a laptop, check for small symbols next to the USB-C ports: a lightning bolt (Thunderbolt), a screen (video) or a plug (charging)."
      ]},
      {h:"Wireless connections", body:[
        "Two connections need no plug at all. Both use short-range radio.",
        {list:[
          "[[wifi|Wi-Fi]] connects your device to a nearby router, which joins it to the internet. Spec sheets show its version: **Wi-Fi 5**, **6**, **6E** or **7**. A higher number is newer and usually faster. Wi-Fi 7 is the newest. Wi-Fi 6 and 6E are still recent and fine.",
          "[[bluetooth|Bluetooth]] connects devices that are close together: wireless headphones, mice, keyboards, watches, car systems. Two devices must be **paired** once, which means introduced to each other. To pair new headphones, you usually put them in **pairing mode** first (often by holding a button, as their instructions say), then choose them in your Bluetooth settings. After that they connect by themselves when both are on. Spec sheets show its version too, such as **Bluetooth 5.3**."
        ]},
        {h:"Your turn 2 · works on a phone · about 4 minutes"},
        "Open your Bluetooth settings and count the devices paired with your phone or computer.",
        {list:[
          "**iPhone:** **Settings → Bluetooth**. Paired devices are under **My Devices**.",
          "**Android:** **Settings → Connected devices** (Samsung: **Settings → Connections → Bluetooth**). Paired devices are listed there; names vary by maker.",
          "**Windows 11:** **Settings → Bluetooth & devices**. (Windows 10: **Settings → Devices → Bluetooth & other devices**.)",
          "**Mac:** **Apple menu → System Settings → Bluetooth**.",
          "**Chromebook:** select the time (bottom-right), then **Settings → Bluetooth**."
        ]},
        "**What you should have:** a number, which can be 0. Many people find old headphones or a car they no longer use.",
        {h:"Your turn 2, part 2 · Wi-Fi · about 2 minutes"},
        {list:[
          "**iPhone:** **Settings → Wi-Fi**. The connected network has a blue check mark.",
          "**Android:** **Settings → Network & internet → Internet** (Samsung: **Settings → Connections → Wi-Fi**). The connected network is at the top and says **Connected**.",
          "**Windows 11 and 10:** select the network icon at the right end of the taskbar (bottom-right of the screen). The connected network says **Connected**.",
          "**Mac:** **Apple menu → System Settings → Wi-Fi**. **Chromebook:** select the time, then the Wi-Fi icon.",
          "**What you should see:** one network marked as connected. Note its name. If none is, you are on mobile data (on a phone) or offline."
        ]}
      ]},
      {h:"Reading a real spec sheet", body:[
        "A [[spec-sheet|spec sheet]] (specifications) is the list of parts on a store page or a box. It can look hard, but you now know most of the words. Here is a typical example (made up):",
        {ex:"Processor:  8-core, up to 4.4 GHz\nMemory:     16 GB RAM\nStorage:    512 GB SSD\nGraphics:   Integrated\nDisplay:    14-inch, 1920 × 1200\nPorts:      2 × USB-C (charging + display),\n            1 × USB-A, HDMI, headphone jack\nWireless:   Wi-Fi 6E, Bluetooth 5.3\nBattery:    up to 12 hours (maker’s claim)\nWeight:     1.4 kg\nOS:         Windows 11 Home", label:"A spec sheet", mono:true},
        "Two lines need a word of explanation:",
        {list:[
          "**Display: 14-inch, 1920 × 1200.** The screen measures 14 inches (about 36 cm) corner to corner. It shows 1920 [[pixel|pixels]] across and 1200 down. A pixel is one dot of the picture. More pixels on the same size of screen give a sharper picture.",
          "**Wireless: Wi-Fi 6E, Bluetooth 5.3.** Version numbers, as explained above. Both are recent."
        ]},
        "How to read it for everyday study and work (documents, browsing, video calls, spreadsheets):",
        {ol:[
          "**Check the operating system first.** It decides which apps you can run. If your course, workplace or favorite app needs a particular one, that settles it.",
          "**RAM:** more RAM lets you keep more open at once. If you use many tabs plus video calls, extra RAM is often what you notice most.",
          "**Storage type and size:** choose an SSD (or flash storage), not a hard disk. Leave room to grow, because many devices can’t be upgraded later.",
          "**Processor:** for everyday tasks, almost any current processor is fine. Compare model generations, not only GHz.",
          "**Ports:** check you can plug in what you already own (monitor, USB stick, headset) without extra adapters.",
          "**Battery, screen, weight:** battery figures are the maker’s best case. Real use is usually shorter. Read independent reviews.",
          "**Updates:** check how many years the maker promises security updates. A cheap device that stops getting updates soon is a security risk (Unit 3)."
        ]},
        {tip:"**A rule of thumb for late 2026** (this course’s advice, not an official standard). For a Windows laptop: 8 GB of RAM is workable and 16 GB is comfortable, with an SSD of 256 GB or more. Microsoft’s official **minimum** for Windows 11 is only 4 GB of RAM and 64 GB of storage: enough to start, not enough to be comfortable. Almost any current processor with 4 or more cores is fine for everyday work, and Wi-Fi 6 and Bluetooth 5 or newer are recent enough. For a Chromebook: 8 GB of RAM and 128 GB of storage. For a phone: 128 GB of storage, or 256 GB if you film a lot of video. Always check the **recommended** (not minimum) requirements of any app you must use."},
        {key:"For everyday work, the usual order is: the right operating system, enough RAM, an SSD with room to spare, and the ports you need. The processor’s GHz is rarely the deciding number."},
        {h:"Your turn 3 · works on a phone · about 8 minutes"},
        "First read how Amara judges a laptop. Then judge one yourself.",
        {ex:"OS: Windows 11 Home → her course software runs on Windows. ✓\nRAM: 16 GB → comfortable. ✓\nStorage: 512 GB SSD → SSD, plenty of room. ✓\nPorts: USB-C with display, HDMI → her monitor fits. ✓\nVerdict: suits her everyday work.", label:"Worked example: Amara checks the spec sheet above"},
        "Now check this tablet for Kenji. He needs to write essays, join weekly video calls and keep about 2,000 photos (about 8 GB).",
        {ex:"OS:        Android 16\nMemory:    4 GB RAM\nStorage:   64 GB (eMMC, can’t be upgraded)\nDisplay:   11-inch, 1920 × 1200\nPorts:     1 × USB-C\nWireless:  Wi-Fi 6, Bluetooth 5.3", label:"Kenji’s tablet", mono:true},
        "Write one line for each of OS, RAM, storage and ports, with ✓ or ✗, then a verdict. Write your answer before you go to the next card."
      ]},
      {h:"Check your answer: Kenji’s tablet", body:[
        "Compare your lines with these. Your words can differ; the ✓ and ✗ marks should match.",
        {ex:"OS: Android runs writing and video-call apps. ✓\nRAM: 4 GB is low for many tabs plus calls; it may feel slow. ✗\nStorage: 64 GB, can’t be upgraded. The photos fit, but the system, apps and updates take a large share, so space will run out. ✗\nPorts: one USB-C, enough for charging and a keyboard. ✓\nVerdict: it works, but it will feel cramped. A model with more RAM and storage is a better buy.", label:"Check your answer"}
      ]}
    ],
    try:[
      {id:"t1u1-l7-x1", after:1, type:"match", q:"Match each connection to the job it is best known for.", pairs:[
        ["HDMI","Sending picture and sound to a TV or monitor","HDMI carries video and audio to screens and projectors."],
        ["Bluetooth","Connecting wireless headphones that you paired once","Bluetooth is short-range radio for nearby devices."],
        ["Ethernet","A wired network connection to a router","The cable with a clip plugs into the router for a steady connection."],
        ["USB-A","A flat USB stick or an older mouse","The flat rectangle plug fits only one way up."],
        ["Wi-Fi","Joining a wireless network and the internet","Wi-Fi connects you by radio to a nearby router."]
      ]},
      {id:"t1u1-l2-x6", after:1, type:"mcq", q:"Leo forgets his laptop charger. He plugs his laptop into his small USB-C phone charger instead. The plug fits, but the laptop charges very slowly. What is the most likely reason?", options:[
        {t:"The phone charger gives less power than the laptop needs", ok:true, why:"It fits, but USB-C is only a shape. The same plug can carry small or large amounts of charging power, and a small phone charger gives less than most laptops use."},
        {t:"USB-C can never charge a laptop", why:"Many laptops charge over USB-C. How fast depends on the charger, the cable and the laptop."},
        {t:"The laptop needs more RAM to charge faster", why:"RAM has nothing to do with charging."},
        {t:"The laptop’s battery must be broken, because the charger works with his phone", why:"A charger that is fine for a phone may simply be too small for a laptop. That says nothing about the battery."}
      ]},
      {id:"t1u1-l7-x2", after:3, type:"number", q:"A laptop screen is listed as **1920 × 1200**. How many pixels (dots) does it have in total? Use your calculator app. Type the answer with no spaces, for example 1,000,000 or 1000000.", answer:2304000, tol:0, unit:"pixels", why:"1920 dots across × 1200 dots down = **2,304,000 pixels**, about 2.3 million.", wrongs:[
        {v:3120, tol:0, why:"That adds 1920 and 1200. The dots form a grid, so multiply across by down."},
        {v:1920, tol:0, why:"That is only one row. There are 1200 rows of 1920 dots each."},
        {v:230400, tol:0, why:"Check the zeros: 1920 × 1200 = 2,304,000."}
      ], hint2:"The screen is a grid of dots: multiply the number across by the number down."},
      {id:"t1u1-l2-x5", after:3, type:"spot", q:"Oluwaseun is choosing a budget Windows 11 laptop for study. Tap the specs that are likely to make it frustrating for everyday work.", ask:"is a likely problem", mono:true, parts:[
        "Processor: ",{t:"4-core, up to 3.4 GHz", flag:false, why:"Plenty for documents, browsing and video calls."},
        "\nMemory: ",{t:"4 GB RAM", flag:true, why:"That is exactly Windows 11’s minimum (see the rule of thumb in this lesson). A browser with several tabs plus a video call will often feel slow."},
        "\nStorage: ",{t:"64 GB eMMC", flag:true, why:"That is exactly Windows 11’s minimum storage, and Microsoft notes updates may need more over time. Little room is left for files, and it usually can’t be upgraded."},
        "\nDisplay: ",{t:"14-inch, 1920 × 1080", flag:false, why:"A normal, sharp number of pixels for this size."},
        "\nPorts: ",{t:"USB-C, USB-A, HDMI", flag:false, why:"A useful mix: chargers, USB sticks and an external monitor all fit."},
        "\nWireless: ",{t:"Wi-Fi 6, Bluetooth 5", flag:false, why:"Recent enough; nothing to worry about. Wi-Fi 7 is newer, but Wi-Fi 6 is fine for study."}
      ], why:"Meeting the bare minimum is not the same as being comfortable. RAM and storage at the minimum are the usual causes of a frustrating cheap laptop."}
    ],
    apply:{
      intro:"Read one real spec sheet against your own needs. This works on a phone.",
      tasks:[
        {t:"Judge a real spec sheet (works on a phone, about 15 minutes)", how:["Find the maker’s page or a store page for a device you own or might buy. Search for its model name plus “specifications”.","Write down the operating system, RAM, storage type and size, processor model and ports. Add how many years of updates the maker promises, if it says.","Mark each line ✓ or ✗ against your own needs and the rule of thumb in this lesson.","Write one sentence: does it suit your everyday work, and what is its weakest point?"], write:"Your spec lines with ✓ or ✗, and your one-sentence verdict."}
      ],
      proof:"The ports on your devices. The number of paired Bluetooth devices. Your check of Kenji’s tablet. A one-sentence verdict on a real spec sheet."
    },
    read:[
      {book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Personal Computers and Devices”"}
    ]
  },
  /* ================= LESSON 5 · Bits and bytes ================= */
  {
    id:"t1u1-l3", title:"Bits and bytes", minutes:70,
    hook:{q:"Inside a computer, how is the capital letter A stored?", options:["As a tiny picture of the letter","As a number, written with only 0s and 1s","As the sound of the letter","It isn’t stored; the screen draws it from memory"], answer:1, reveal:"**As a number, written with 0s and 1s.** In common text systems, A is code 65, stored as the pattern 01000001. Photos, music and maps are stored the same way: as numbers. This lesson shows how that works, and how to measure the sizes of files in bytes, MB and GB."},
    goals:[
      "Explain in plain words why computers use binary, and what a bit and a byte are",
      "Read a small binary number",
      "Use kB, MB, GB and TB correctly, and tell b (bits) from B (bytes)",
      "Find the size of a real file and work out how many such files fit in your free space"
    ],
    learn:[
      {h:"Why computers count in twos", body:[
        {lead:"Inside a computer, every piece of information is stored as a long row of tiny switches that are either off or on."},
        "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. Everything **works on a phone**. You need its calculator app for Your turn 3.",
        "Electronics are very good at telling two states apart: current or no current, charged or not charged. So computers use [[binary]]: a number system with only two digits, **0** and **1**. One binary digit is called a [[bit]] (short for “binary digit”).",
        "One bit can only say two things: yes or no, on or off. But bits combine quickly. Two bits give four patterns (00, 01, 10, 11). Every extra bit doubles the number of patterns:",
        {table:[
          ["Number of bits","Different patterns","Enough to store…"],
          ["1","2","yes or no"],
          ["2","4","the four seasons"],
          ["4","16","the numbers 0 to 15"],
          ["8","256","one basic letter, digit or symbol"],
          ["24","about 16.7 million","the color of one pixel (one dot of a picture)"]
        ]},
        "In ordinary numbers, each place is worth ten times the place to its right: ones, tens, hundreds. In binary, each place is worth **two** times the place to its right: 1, 2, 4, 8, 16 and so on.",
        {ex:"Binary 0101. The places, from the right, are worth 1, 2, 4 and 8.\n(0 × 8) + (1 × 4) + (0 × 2) + (1 × 1) = **5**.\n\nBinary 1101 = 8 + 4 + 0 + 1 = **13**.", label:"Worked example: reading binary"},
        {h:"Your turn 1 · works on a phone · about 4 minutes"},
        "On paper or in a note, turn these three binary numbers into ordinary numbers. Write the place values 8, 4, 2, 1 above the digits first, then add the places that have a 1.",
        {ex:"0110\n1001\n1111", label:"Your three numbers", mono:true},
        "**Answers:** 0110 = 4 + 2 = **6**. 1001 = 8 + 1 = **9**. 1111 = 8 + 4 + 2 + 1 = **15**, the biggest number 4 bits can hold. If you got 15 for the last one, you have seen why 4 bits give 16 patterns: 0 to 15.",
        "You will never need binary math for everyday computing. What matters is the idea: **everything is numbers**, and numbers are stored as bits. A letter, a pixel’s color, a moment of sound: each gets a number code, and the code is stored in binary."
      ]},
      {h:"From bits to bytes", body:[
        "Bits are too small to be handy, so they are grouped in eights. Eight bits make one [[byte]]. One byte has 256 possible patterns. That is enough for one basic letter, digit or punctuation mark.",
        {fig:'<svg viewBox="0 0 340 274"><defs><marker id="t1u1-l3-mk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text class="s" x="170" y="22" text-anchor="middle">8 bits = 1 byte</text><rect class="d-lup" x="49.1" y="32" width="30.2" height="40" stroke-width="2"/><text x="64.2" y="58" text-anchor="middle">0</text><rect class="d-rose" x="79.3" y="32" width="30.2" height="40" stroke-width="2"/><text x="94.4" y="58" text-anchor="middle">1</text><rect class="d-lup" x="109.6" y="32" width="30.2" height="40" stroke-width="2"/><text x="124.7" y="58" text-anchor="middle">0</text><rect class="d-lup" x="139.8" y="32" width="30.2" height="40" stroke-width="2"/><text x="154.9" y="58" text-anchor="middle">0</text><rect class="d-lup" x="170" y="32" width="30.2" height="40" stroke-width="2"/><text x="185.1" y="58" text-anchor="middle">0</text><rect class="d-lup" x="200.2" y="32" width="30.2" height="40" stroke-width="2"/><text x="215.3" y="58" text-anchor="middle">0</text><rect class="d-lup" x="230.4" y="32" width="30.2" height="40" stroke-width="2"/><text x="245.6" y="58" text-anchor="middle">0</text><rect class="d-rose" x="260.7" y="32" width="30.2" height="40" stroke-width="2"/><text x="275.8" y="58" text-anchor="middle">1</text><text class="s" x="64.2" y="88" text-anchor="middle">128</text><text class="s" x="94.4" y="88" text-anchor="middle">64</text><text class="s" x="124.7" y="88" text-anchor="middle">32</text><text class="s" x="154.9" y="88" text-anchor="middle">16</text><text class="s" x="185.1" y="88" text-anchor="middle">8</text><text class="s" x="215.3" y="88" text-anchor="middle">4</text><text class="s" x="245.6" y="88" text-anchor="middle">2</text><text class="s" x="275.8" y="88" text-anchor="middle">1</text><path class="d-ink" d="M170,98 L170,146" stroke-width="2" marker-end="url(#t1u1-l3-mk)"/><text class="s" x="181.3" y="126">64 + 1 = 65</text><rect class="d-gold" x="141.7" y="150" width="56.7" height="40" rx="8" stroke-width="2"/><text x="170" y="176" text-anchor="middle">65</text><path class="d-ink" d="M200.2,170 L236.1,170" stroke-width="2" marker-end="url(#t1u1-l3-mk)"/><rect class="d-sage" x="239.9" y="150" width="41.6" height="40" rx="8" stroke-width="2"/><text x="260.7" y="176" text-anchor="middle">A</text><text class="s" x="211.6" y="212" text-anchor="middle">code 65 means “A”</text><text class="s" x="170" y="242" text-anchor="middle">Each box is one bit. Each place is</text><text class="s" x="170" y="260" text-anchor="middle">worth twice the place to its right.</text></svg>', alt:"Diagram: eight boxes containing the bits 0 1 0 0 0 0 0 1, with place values 128, 64, 32, 16, 8, 4, 2, 1 below. The 64 and 1 places are on, so the byte equals 65, which is the text code for the capital letter A.", cap:"One byte. The bits 01000001 add up to 64 + 1 = 65, and in common text encodings code 65 means the capital letter A."},
        "Not everything fits in one byte. Letters from many of the world’s writing systems, and emoji, usually take 2 to 4 bytes each in the text system the web uses. A photo takes millions of bytes, because it stores a color for millions of pixels.",
        {warn:"Watch the letter case. A lowercase **b** means **bits**; an uppercase **B** means **bytes**. So **Mb** is megabits and **MB** is megabytes, which is eight times bigger. Internet speeds use the small b, as in **Mbps** (megabits per second) or **Gbps** (gigabits per second, 1,000 times more). Lesson 6 covers speeds."}
      ]},
      {h:"Kilo, mega, giga, tera", body:[
        "File sizes and drive sizes are counted in bytes, with a short word in front for big numbers. These words are called **prefixes**. In the international system of units (called SI), they mean steps of **1,000**, just as a kilometer is 1,000 meters:",
        {table:[
          ["Unit","Symbol","Bytes","Roughly the size of…"],
          ["[[kilobyte|kilobyte]]","kB (often written KB)","1,000","a short plain-text email"],
          ["[[megabyte|megabyte]]","MB","1,000,000 (a million)","one phone photo is usually a few MB"],
          ["[[gigabyte|gigabyte]]","GB","1,000,000,000 (a billion)","about an hour of streamed video at standard quality. Filmed on a phone, it can be just a few minutes of video."],
          ["[[terabyte|terabyte]]","TB","1,000,000,000,000 (a trillion)","a large external drive"]
        ]},
        "Each step up is ×1,000. So 1 TB = 1,000 GB, and 1 GB = 1,000 MB. Drive makers print these units on the box. Apple’s current systems and most Android phones use them on screen too. Windows counts a little differently, which Lesson 6 explains.",
        {tip:"Real file sizes vary a lot. A photo might be 2 MB or 12 MB, depending on the camera and its settings. A video’s size depends on its quality and length. When you calculate, use the real size of your own files if you can. Your turn 2 shows how to find it."},
        {h:"Your turn 2 · works on a phone · about 5 minutes"},
        "Find the size of one photo on your device.",
        {list:[
          "**iPhone:** in **Photos**, open a photo and swipe up (or tap **ⓘ**). Recent iOS versions show the file size there. If yours doesn’t, tap the share button, choose **Save to Files**, then touch and hold the copy in the **Files** app and choose **Get Info**.",
          "**Android:** in your photos or gallery app, open a photo and look for **Details** or **Info** (often in the **⋮** menu, or by swiping up). Names vary by maker.",
          "**Windows 11 and 10:** in **File Explorer**, right-click a photo and choose **Properties**. Note the **Size**.",
          "**Mac:** select a photo in **Finder** and press [[kbd:Cmd]] + [[kbd:I]] (**Get Info**).",
          "**Chromebook:** in the **Files** app, switch to list view. The **Size** column shows it."
        ]},
        "**What you should find:** a size in MB, usually between 1 and 12 MB for a photo taken with a phone camera. If it shows a few hundred kB, it is probably a screenshot or a photo that was made smaller when someone sent it to you. Keep the number for Your turn 3."
      ]},
      {h:"How many will fit?", body:[
        "A common everyday question: “How many photos (or songs, or videos) will fit?” Use the same three steps every time.",
        {ol:[
          "**Put everything in the same unit,** usually MB. Use 1 GB = 1,000 MB.",
          "**Divide** the free space by the size of one file.",
          "**Sanity-check:** is the answer a sensible number?"
        ]},
        {ex:"Hana has **32 GB** free on her phone. Her photos are about **8 MB** each.\n1. Same unit: 32 GB = 32 × 1,000 = 32,000 MB.\n2. Divide: 32,000 ÷ 8 = **4,000 photos**.\n3. Sanity-check: thousands of photos in 32 GB sounds right. (It is a rough count, because real photo sizes vary.)", label:"Worked example: how many photos fit"},
        "The common mistakes, so you can catch them:",
        {list:[
          "**Forgetting to convert GB to MB.** Dividing 32 by 8 gives 4, which is clearly not how many photos fit on a phone.",
          "**Multiplying instead of dividing.** 32,000 × 8 = 256,000 is far too many. To find how many fit, divide.",
          "**Bringing in ×8.** Bits only matter for speeds. Here both sizes are already in bytes."
        ]},
        {h:"Your turn 3 · works on a phone · about 5 minutes"},
        "Open your phone’s calculator app. Use your free space from Lesson 2 (in GB) and your photo size from Your turn 2 (in MB).",
        {ol:[
          "Type your free space in GB, then **× 1000** and **=**. That is your free space in MB.",
          "Then **÷** your photo size and **=**."
        ]},
        "**Check your method** with Hana’s numbers first: 32 × 1000 = 32,000, then 32,000 ÷ 8 = **4,000**. Then use your own numbers. Your answer should usually be in the hundreds or thousands. If you get a number below 100, check that you multiplied by 1,000 in step 1."
      ]}
    ],
    try:[
      {id:"t1u1-l3-x9", type:"number", q:"What is binary **1010** as an ordinary number?", answer:10, tol:0, unit:"", why:"The places, from the right, are worth 1, 2, 4 and 8. The 1s are in the 8 place and the 2 place: 8 + 2 = **10**.", wrongs:[
        {v:1010, tol:0, why:"That reads the digits as an ordinary number. In binary, each place is worth twice the place to its right: 8, 4, 2, 1."},
        {v:5, tol:0, why:"That reads the places from the wrong end (1, 2, 4, 8 from the left). The right-hand place is worth 1."},
        {v:2, tol:0, why:"That counts the 1s. Add the values of the places that have a 1 instead: 8 + 2."}
      ], hint2:"Write 8, 4, 2, 1 above the four digits, then add the places that have a 1."},
      {id:"t1u1-l3-x11", type:"order", q:"Put these units in order, from the smallest to the biggest.", items:[
        {t:"bit", why:"The smallest unit: one 0 or 1."},
        {t:"byte", why:"8 bits."},
        {t:"kilobyte (kB)", why:"1,000 bytes."},
        {t:"megabyte (MB)", why:"1,000 kB, or a million bytes."},
        {t:"gigabyte (GB)", why:"1,000 MB, or a billion bytes."},
        {t:"terabyte (TB)", why:"1,000 GB, or a trillion bytes."}
      ]},
      {id:"t1u1-l3-x10", type:"sort", q:"Is each number counting **bits** (small b) or **bytes** (big B)?", buckets:["Bits","Bytes"], items:[
        {t:"“300 Mbps” on an internet plan", b:0, why:"The small b means bits. Internet speeds are sold in bits per second."},
        {t:"“4.2 MB” next to a photo", b:1, why:"The big B means bytes. File sizes are counted in bytes."},
        {t:"“256 GB” on a phone box", b:1, why:"Storage is measured in bytes: capital B."},
        {t:"“1 Gbps” fiber plan", b:0, why:"Gbps is gigabits per second: a speed, so bits."},
        {t:"“12 kB” for a short email", b:1, why:"A file size, so bytes."}
      ], why:"Look at the letter case: b is bits, B is bytes. Speeds use bits; sizes use bytes."},
      {id:"t1u1-l3-x1", type:"number", q:"Sione has **64 GB** free on his phone. His photos average **4 MB** each. Using decimal units (1 GB = 1,000 MB), about how many more photos fit?", answer:16000, tol:0, unit:"photos", why:"64 GB = 64 × 1,000 = 64,000 MB. Then 64,000 MB ÷ 4 MB = **16,000 photos**.", wrongs:[
        {v:16384, tol:0, why:"That uses 1 GB = 1,024 MB. The question asks for decimal units, so use 1,000."},
        {v:16, tol:0, why:"You divided 64 by 4 without converting GB to MB first. 64 GB is 64,000 MB."},
        {v:128000, tol:0, why:"You multiplied by 8. That converts bytes to bits, which only matters for speeds. Both sizes here are already in bytes."},
        {v:2000, tol:0, why:"You divided by 8. There is no bits-to-bytes step here: both sizes are in bytes."}
      ], hint2:"Convert 64 GB to MB first, then divide by the size of one photo."}
    ],
    apply:{
      intro:"Measure real files on your own device. This works on a phone.",
      tasks:[
        {t:"Size up three of your files (works on a phone, about 10 minutes)", how:["Using the steps in Your turn 2, find the size of three different things: a photo, a screenshot and a short video.","Write each size with its unit (kB, MB or GB).","Put them in order from smallest to biggest. You should usually find screenshot < photo < video.","Work out how many of your videos would fit in your free space, using the three steps from this lesson."], write:"Your three sizes, in order, and how many videos fit."}
      ],
      proof:"Your three binary answers, the size of one of your photos, how many such photos fit in your free space, and three of your files in size order."
    },
    read:[
      {book:"ics", where:"Chapter 5, Section 5.3 “Machine-Level Information Representation”: “Integer Numbers Representation” and “Character Representation”"},
      {book:"ics", where:"Chapter 5, Section 5.1 “Computer Systems Organization”: “Data Storage Inside a Computer”"}
    ]
  },
  /* ================= LESSON 6 · Sizes on screen and internet speeds (new, split from the old Lesson 3) ================= */
  {
    id:"t1u1-l8", title:"Sizes on screen and internet speeds", minutes:95,
    hook:{q:"Your internet plan says **100 Mbps**. In perfect conditions, roughly how long does a **100 MB** file take to download?", options:["About 1 second","About 8 seconds","About 100 seconds","About 13 minutes"], answer:1, reveal:"About **8 seconds**. Internet speeds use **megabits** (small b) and file sizes use **megabytes** (big B), and one byte is 8 bits. So 100 MB is 800 megabits, and 800 ÷ 100 = 8 seconds. Don’t worry if you guessed 1 second: that is the most common answer, and this lesson shows the step that fixes it."},
    goals:[
      "Explain why a “512 GB” drive shows less space in Windows",
      "Know when 1,000 or 1,024 is meant, and what GiB means",
      "Convert internet speeds between Mbps and MB/s",
      "Test your own internet speed and work out how long a download will take"
    ],
    learn:[
      {h:"Binary prefixes and the “missing” space", body:[
        {lead:"Two ways of counting the same bytes explain why a drive often shows less space than the box says."},
        "**Time for this lesson:** about 20 minutes of reading and about 75 minutes of practice. Everything **works on a phone**. Do Your turn 2 on Wi-Fi.",
        "Lesson 5 used steps of 1,000: 1 GB = 1,000 MB. But computers work in twos. So programmers long used “kilobyte” to mean **1,024** bytes. 1,024 is what you get when you multiply ten 2s together (2 × 2 × 2 and so on), and it is close to 1,000. The gap is small for a kilobyte, but it grows with each step. By a terabyte, it is nearly 10%.",
        "To end the confusion, an international standards body (the IEC) created separate names for the 1,024 steps. They are called **binary prefixes**, and each has an **i** in its symbol:",
        {table:[
          ["Binary unit","Symbol","Bytes","Compared with the decimal unit"],
          ["kibibyte","KiB","1,024","2.4% more than 1 kB"],
          ["mebibyte","MiB","1,048,576","4.9% more than 1 MB"],
          ["[[gibibyte]]","GiB","1,073,741,824","7.4% more than 1 GB"],
          ["tebibyte","TiB","1,099,511,627,776","10% more than 1 TB"]
        ]},
        "The trouble is that not every system uses these names:",
        {list:[
          "**Windows** (File Explorer and Settings) counts in binary units but still labels them “KB”, “MB” and “GB”.",
          "**Current macOS, iOS and iPadOS** count in decimal, matching the box.",
          "**Android** (version 8 and later) also counts in decimal, like the box. Some makers’ file apps may still differ.",
          "Some Linux tools and apps show “GiB” correctly."
        ]},
        {fig:'<svg viewBox="0 0 340 244"><text class="s" x="170" y="20" text-anchor="middle">The same drive, measured</text><text class="s" x="170" y="36" text-anchor="middle">with two different rulers</text><rect class="d-gold" x="9.4" y="46" width="321.1" height="36" rx="6" stroke-width="2"/><text x="170" y="69" text-anchor="middle">512,000,000,000 bytes</text><rect class="d-sage" x="9.4" y="94" width="321.1" height="66" rx="6" stroke-width="2"/><text x="170" y="114" text-anchor="middle">= 512 GB</text><text class="s" x="170" y="132" text-anchor="middle">÷ 1,000 ÷ 1,000 ÷ 1,000</text><text class="s" x="170" y="150" text-anchor="middle">the box, macOS and iOS show this</text><rect class="d-lup" x="9.4" y="170" width="321.1" height="66" rx="6" stroke-width="2"/><text x="170" y="190" text-anchor="middle">= 476.8 GiB</text><text class="s" x="170" y="208" text-anchor="middle">÷ 1,024 ÷ 1,024 ÷ 1,024</text><text class="s" x="170" y="226" text-anchor="middle">Windows shows this as “476 GB”</text></svg>', alt:"Diagram: one bar labeled 512,000,000,000 bytes. Below it are two equally long bars. One says equals 512 GB, dividing by 1,000 three times, as the box, macOS and iOS show it. The other says equals 476.8 GiB, dividing by 1,024 three times, which Windows shows as 476 GB.", cap:"Nothing is missing: the same number of bytes is divided by 1,000 three times or by 1,024 three times."},
        {ex:"A drive sold as **512 GB** holds 512 × 1,000,000,000 = 512,000,000,000 bytes.\nIn binary units: 512,000,000,000 ÷ 1,073,741,824 ≈ **476.8 GiB**.\nWindows shows this as about **476 GB**. A Mac would show about **512 GB**.", label:"Worked example: the “missing” 35 GB"},
        "That long division is easy to mistype on a phone. Here is a shortcut that is close enough:",
        {key:"Box size in GB × 0.93 ≈ what Windows shows. (For TB, use × 0.91.) Nobody stole your space: the same bytes are counted with a different ruler."},
        "Then the system takes its own share. The operating system, its recovery tools and the apps that came with the device use part of the drive. That makes the **free** space smaller, but it doesn’t change the **total**. Your storage screen usually shows this share as a line called **System** (or **System data**).",
        "RAM sizes are counted in binary units, so “16 GB of RAM” means 16 GiB. You don’t need to do anything with that fact. Just don’t be surprised by it.",
        {h:"Your turn 1 · works on a phone · about 4 minutes"},
        "Use the shortcut. Open your calculator app.",
        {ol:[
          "Rosa buys a **1 TB** external drive. 1 TB = 1,000 GB. Type 1000 × 0.93. What will Windows show, roughly?",
          "Your own device: find the size it was sold with and the total your storage screen shows (Lesson 2). For the size it was sold with, look on the box or the receipt. No box, or a second-hand device? Search for its model name (Lesson 1) plus “specifications”, and read the **Storage** line on the maker’s page. If you still can’t find it, do step 1 only."
        ]},
        "**Answers:** 1. 1000 × 0.93 = **930**, so Windows shows about 930 GB. (The exact figure is 931.3, so the shortcut is close.) 2. On a Windows computer, the total should be about 0.93 × the box figure. On an iPhone, iPad, Mac or most Android phones, it should be about the same as the box. In both cases, also look for the **System** line: that is the operating system’s share."
      ]},
      {h:"Speeds: megabits and megabytes", body:[
        "Internet and network speeds are measured in **bits per second**, not bytes. Your internet company sells you, say, “100 [[mbps|Mbps]]” (megabits per second). But browsers and app stores usually show download progress in **MB/s** (megabytes per second). One byte is eight bits, so:",
        {key:"MB/s = Mbps ÷ 8. A 100 Mbps connection moves at most about 12.5 MB/s."},
        {table:[
          ["Plan (Mbps)","Best case download (MB/s)","Time for a 1 GB file at best"],
          ["10 Mbps","1.25 MB/s","about 13 minutes 20 seconds"],
          ["50 Mbps","6.25 MB/s","about 2 minutes 40 seconds"],
          ["100 Mbps","12.5 MB/s","80 seconds"],
          ["500 Mbps","62.5 MB/s","16 seconds"]
        ]},
        "Real downloads are usually slower than the best case. A weak Wi-Fi signal, other people using the same connection and the server at the other end all take a share. “Up to” in an ad means exactly that.",
        "There are two directions. [[download|Download]] speed is for receiving: opening pages, streaming, getting files. [[upload|Upload]] speed is for sending: posting photos, backing up to the cloud, your camera in a video call. Many home plans have a much slower upload than download.",
        {h:"Your turn 2 · works on a phone · about 6 minutes"},
        "Test your own internet speed.",
        {warn:"Do this on Wi-Fi. A speed test on mobile data can use hundreds of MB of your monthly allowance (the amount of data your phone plan gives you each month). **Only mobile data, and you don’t know your allowance?** Skip the test. Your phone company’s app or website shows your allowance. For Your turn 3, use the example speed of 80 Mbps instead."},
        {ol:[
          "Make sure you are on Wi-Fi: use the Wi-Fi steps from Lesson 4, Your turn 2, and check that one network says **Connected**. Then, in your browser, search for “internet speed test”. Several free tests exist, such as Measurement Lab’s and Ookla’s; your internet company may have one too.",
          "Run the test. Write down the **download** and the **upload** speed in Mbps.",
          "Divide each by 8 to get MB/s."
        ]},
        "**Check your method:** a result of 80 Mbps down and 20 Mbps up gives 80 ÷ 8 = **10 MB/s** down and 20 ÷ 8 = **2.5 MB/s** up. Your numbers will differ. The upload is usually lower than the download. If your MB/s number is bigger than your Mbps number, you multiplied instead of dividing."
      ]},
      {h:"How long will it take?", body:[
        "“How long will this download take?” uses the steps from Lesson 5, plus one more for bits:",
        {ol:[
          "**Put the size in MB.** Use 1 GB = 1,000 MB.",
          "**Convert bytes to bits:** × 8, so both sides are in bits.",
          "**Divide by the speed** in Mbps. The answer is in seconds. Divide by 60 for minutes."
        ]},
        {ex:"Fatima downloads a **5 GB** course video pack on a **50 Mbps** connection.\n1. Size in MB: 5 GB = 5,000 MB.\n2. In bits: 5,000 × 8 = 40,000 megabits.\n3. Divide by the speed: 40,000 ÷ 50 = 800 seconds.\n800 ÷ 60 ≈ **13 minutes 20 seconds**, at best. Real life will be a bit slower.", label:"Worked example: how long a download takes"},
        "The common mistakes:",
        {list:[
          "**Forgetting ×8.** Mixing Mbps with MB makes a download look eight times faster than it can be.",
          "**Mixing 1,000 and 1,024.** For drive sizes, speeds and photo counts, use 1,000 unless a question says otherwise.",
          "**Answering in the wrong unit.** Seconds or minutes: say which one, and convert if asked."
        ]},
        {h:"Your turn 3 · works on a phone · about 5 minutes"},
        "With your calculator, work out how long a **2 GB** file would take at the download speed you measured in Your turn 2.",
        {ol:[
          "2 GB = 2,000 MB.",
          "2,000 × 8 = 16,000 megabits.",
          "16,000 ÷ your download speed in Mbps = seconds. Divide by 60 for minutes."
        ]},
        "**Check your method:** at 80 Mbps, 16,000 ÷ 80 = **200 seconds**, which is 3 minutes 20 seconds. At 20 Mbps it would be 800 seconds, about 13 minutes. A faster connection gives a smaller number of seconds."
      ]}
    ],
    try:[
      {id:"t1u1-l3-x4", type:"number", q:"Mei’s internet plan is **200 Mbps**. What is the fastest a download could possibly show, in **MB/s**?", answer:25, tol:0, unit:"MB/s", why:"Megabits to megabytes: divide by 8. 200 ÷ 8 = **25 MB/s**. Real downloads will usually be a little slower.", wrongs:[
        {v:200, tol:0, why:"Mbps and MB/s aren’t the same unit. There are 8 bits in a byte, so divide by 8."},
        {v:1600, tol:0, why:"You multiplied by 8. Going from bits to bytes gives a smaller number, because a byte is the bigger unit."}
      ]},
      {id:"t1u1-l3-x2", after:2, type:"number", q:"Kenji downloads a **3 GB** game update on a **100 Mbps** connection. At best, how many **minutes** will it take? (Use 1 GB = 1,000 MB.)", answer:4, tol:0.05, unit:"minutes", why:"3 GB = 3,000 MB. In bits: 3,000 × 8 = 24,000 megabits. 24,000 ÷ 100 Mbps = 240 seconds = **4 minutes**.", wrongs:[
        {v:0.5, tol:0.01, why:"That forgets the ×8. 3,000 MB ÷ 100 = 30 seconds treats megabits as megabytes. A byte is 8 bits, so it takes 8 times longer."},
        {v:240, tol:0, why:"240 is right, but in **seconds**. The question asks for minutes: 240 ÷ 60 = 4."},
        {v:30, tol:0, why:"That is 3,000 ÷ 100 in seconds, without the ×8. Convert megabytes to megabits first."}
      ]},
      {id:"t1u1-l3-x3", type:"number", q:"Dmitri buys a laptop with a **512 GB** SSD (as printed on the box, 512,000,000,000 bytes). Windows shows sizes in binary units (dividing by 1,024 three times) but labels them “GB”. About what total size will Windows show? Give one decimal place. (The shortcut × 0.93 gets you close.)", answer:476.8, tol:0.9, unit:"“GB”", why:"512,000,000,000 ÷ (1,024 × 1,024 × 1,024) = 512,000,000,000 ÷ 1,073,741,824 ≈ **476.8**. The shortcut gives 512 × 0.93 ≈ 476.2, which is close. Windows shows about 476 GB. Nothing is missing: it is the same number of bytes on a different ruler.", wrongs:[
        {v:512, tol:0, why:"That’s the box figure in decimal GB. Windows divides by 1,024 at each step, so the number comes out smaller."},
        {v:500, tol:0.5, why:"You divided by 1.024 only once (512 × 1,000 ÷ 1,024). The bytes have to be divided by 1,024 three times: KiB, then MiB, then GiB."},
        {v:549.8, tol:1, why:"You multiplied by 1.074 instead of dividing. Binary units are bigger, so the same bytes make **fewer** of them."}
      ]},
      {id:"t1u1-l3-x5", type:"mcq", q:"Ana pays for **50 Mbps** internet. While downloading a big file, her browser shows **6 MB/s**. What’s going on?", options:[
        {t:"Nothing is wrong: 50 Mbps ÷ 8 is about 6.25 MB/s", ok:true, why:"Her internet company measures in megabits. Her browser measures in megabytes. 6 MB/s is almost exactly what 50 Mbps can deliver, so she is getting nearly the full speed."},
        {t:"She’s getting only about an eighth of what she pays for", why:"That compares 6 megabytes with 50 megabits. Convert first: 6 MB/s × 8 = 48 Mbps, which is close to 50."},
        {t:"Her browser is showing the wrong number", why:"The browser is right; it just uses a different unit (MB/s) from the plan (Mbps)."},
        {t:"Her plan must really be 6 Mbps", why:"6 Mbps would give only about 0.75 MB/s. Her download is much faster than that."}
      ]},
      {id:"t1u1-l3-x6", type:"match", q:"Match each unit to what it means.", pairs:[
        ["bit","A single 0 or 1","The smallest unit of data: one binary digit."],
        ["byte","8 bits","Bits are grouped in eights to make a byte."],
        ["MB (megabyte, decimal)","1,000,000 bytes","Decimal SI prefixes go up by 1,000 at each step."],
        ["GiB (gibibyte)","1,073,741,824 bytes","A binary prefix: 1,024 × 1,024 × 1,024 bytes."],
        ["Mbps","Millions of bits per second","A speed, with a lowercase b for bits. Divide by 8 for MB/s."]
      ]},
      {id:"t1u1-l3-x7", type:"sort", q:"Does each size count in steps of **1,000** (decimal) or **1,024** (binary)?", buckets:["Steps of 1,000","Steps of 1,024"], items:[
        {t:"“1 TB” printed on an external drive’s box", b:0, why:"Drive makers use decimal SI units."},
        {t:"A size shown as “GiB”", b:1, why:"The “i” marks an IEC binary prefix."},
        {t:"A file size shown in macOS Finder", b:0, why:"Current macOS counts in decimal, matching the box."},
        {t:"A drive size shown in Windows File Explorer", b:1, why:"Windows calculates in binary units, even though it labels them “GB”."},
        {t:"“16 GB” of RAM", b:1, why:"RAM sizes are counted in binary units, so 16 GB of RAM is really 16 GiB."},
        {t:"“MiB” in a Linux disk tool", b:1, why:"MiB is the binary mebibyte, 1,048,576 bytes."}
      ]},
      {id:"t1u1-l3-x8", type:"explain", q:"Sofia pays for a 200 Mbps internet plan, but a game download shows about 20 MB/s. She thinks she is being cheated. Explain why this is normal.", size:"2–3 sentences", hint:"Look closely at the letter case: b and B.", model:"Internet plans are sold in megabits per second (Mbps). Download screens show megabytes per second (MB/s). One byte is eight bits. So 200 Mbps ÷ 8 is at most about 25 MB/s. Real downloads are usually a little below that best case. The Wi-Fi signal, other people on the connection, the server and the network itself all take a share. So about 20 MB/s is close to what the plan can deliver.", points:["Says Mbps is bits and MB/s is bytes", "Divides by 8 to get a best case of about 25 MB/s", "Gives a reason real downloads are slower than the best case"]}
    ],
    apply:{
      intro:"Put the numbers on your own device and your own connection.",
      tasks:[
        {t:"Your storage, explained (works on a phone, about 5 minutes)", how:["Write the storage size your device was sold with, and the total your storage screen shows.","If you use Windows, multiply the box size by 0.93 and compare. On a Mac, iPhone, iPad or most Android phones, the two should already be close.","Find the line your storage screen calls **System** (or **System data**). Write its size: that is the operating system’s share of your storage."], write:"Box size, shown size, and the System share."},
        {t:"Your speed, explained (works on a phone, on Wi-Fi, about 5 minutes)", how:["Write your measured download and upload speeds in Mbps and in MB/s (Your turn 2).","Write how long a 2 GB file would take at your download speed (Your turn 3).","Write how long the same file would take to **upload** at your upload speed. (Same steps, but divide by the upload speed.)"], write:"Your speeds in both units, and the download and upload times for 2 GB."}
      ],
      proof:"Your advertised and shown storage, and why they differ. The System share. Your measured speeds in Mbps and MB/s. How long a 2 GB file takes to download and to upload."
    },
    read:[
      {book:"ics", where:"Chapter 5, Section 5.1 “Computer Systems Organization”: “Data Storage Inside a Computer”"}
    ]
  },
  /* ================= LESSON 7 · Operating systems ================= */
  {
    id:"t1u1-l4", title:"Operating systems", minutes:90,
    hook:{q:"Two apps on your phone both want the camera at the same moment. Who decides which one gets it?", options:["The camera itself","Whichever app opened first","The operating system","Your phone company"], answer:2, reveal:"The **operating system**. Think of it as a hotel manager. The apps are the guests, and the hardware is the rooms and the kitchen. The manager gives them out, keeps guests out of each other’s rooms, and asks you before anyone gets the camera or your location."},
    goals:[
      "Explain the main jobs of an operating system",
      "Name the main operating systems and the devices they run on",
      "Check whether your device still gets security updates",
      "Explain drivers and firmware, and why a standard (non-administrator) account is safer for daily use"
    ],
    learn:[
      {h:"What an operating system does", body:[
        {lead:"The [[operating-system|operating system (OS)]] is the main program that runs the whole device and lets every other program share it safely."},
        "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. Your turn 1 and 3 **work on a phone**. Your turn 2 **needs a computer**; if you only have a phone, read it and its results.",
        "Picture a busy hotel. The guests are the apps. The rooms, elevators, kitchen and laundry are the hardware. The hotel manager is the operating system. The manager gives out rooms, decides who uses the elevator next, and keeps guests out of each other’s rooms. The manager also keeps the records and calls the right technician when something breaks. Guests never rewire the building themselves. They ask the manager.",
        "In precise terms, the OS:",
        {list:[
          "**Manages hardware.** Apps don’t talk to the printer, camera or Wi-Fi chip directly. They ask the OS, and the OS uses [[driver|drivers]] (explained below) to talk to each device.",
          "**Runs programs and shares out resources.** It decides which program gets the processor next, switching many times a second so everything seems to run at once. It also decides how much [[ram|RAM]] each one gets.",
          "**Manages files.** It keeps track of where every file is in storage, and gives you folders, names and search.",
          "**Manages users.** It keeps each person’s files and settings separate, and decides what each [[user-account|account]] is allowed to change.",
          "**Protects the system.** It asks for your screen lock, installs security updates, and stops one app from reading another app’s data.",
          "**Gives you an interface:** the screens you see and touch. The desktop, the Home Screen, windows, notifications and Settings are all part of the OS."
        ]},
        {fig:'<svg viewBox="0 0 340 300"><rect class="d-sage" x="9.4" y="8" width="321.1" height="40" rx="8" stroke-width="2"/><text x="170" y="33" text-anchor="middle">Apps: browser, email, photos, games</text><rect class="d-rose" x="9.4" y="58" width="321.1" height="76" rx="8" stroke-width="2"/><text x="170" y="82" text-anchor="middle">Operating system</text><text class="s" x="170" y="102" text-anchor="middle">runs apps · shares CPU and RAM</text><text class="s" x="170" y="120" text-anchor="middle">files · users · security</text><rect class="d-lup" x="9.4" y="144" width="321.1" height="36" rx="8" stroke-width="2"/><text x="170" y="167" text-anchor="middle">Drivers (one per kind of device)</text><rect class="d-gold" x="9.4" y="190" width="321.1" height="36" rx="8" stroke-width="2"/><text x="170" y="213" text-anchor="middle">Firmware (built into the hardware)</text><rect class="d-panel" x="9.4" y="236" width="321.1" height="56" rx="8" stroke-width="2"/><text x="170" y="259" text-anchor="middle">Hardware: CPU, RAM, storage,</text><text x="170" y="278" text-anchor="middle">screen, Wi-Fi</text></svg>', alt:"Diagram of five stacked layers. From top: Apps. Operating system, which runs apps, shares CPU and RAM, and manages files, users and security. Drivers. Firmware built into the hardware. Hardware at the bottom.", cap:"Layers: apps ask the operating system; the OS uses drivers and firmware to control the hardware. Each layer only talks to its neighbors."},
        {key:"Apps do your tasks; the operating system runs the device and keeps apps, users and hardware in order."}
      ]},
      {h:"The main operating systems", body:[
        "A few operating systems run almost every personal device. Apps are usually written for a particular OS. That is why “Is it available for my system?” is the first question when you choose software.",
        {table:[
          ["Operating system","Made by","Runs on","Notes"],
          ["Windows","Microsoft","PCs and laptops from many makers","The most common computer OS; a huge range of software"],
          ["macOS","Apple","Mac computers only","Works closely with iPhone and iPad"],
          ["ChromeOS","Google","Chromebooks from many makers","Built around the Chrome browser and web apps; many models also run Android apps"],
          ["Linux","A worldwide community and companies","PCs, most web servers, many devices with no screen","Free and open source; comes in many versions, such as Ubuntu and Fedora"],
          ["iOS / iPadOS","Apple","iPhone / iPad","Apps come from Apple’s App Store (with some regional exceptions)"],
          ["Android","Google, with phone makers","Phones and tablets from many makers","Each maker adds its own look, so menu names vary"]
        ]},
        "**Open source** means that anyone may read the program’s code, change it and share it. Linux and the core of Android are open source.",
        {tip:"Android phone makers change the menus, so “Android” instructions may not match your phone word for word. Use the search box at the top of the Settings app: type what you want, such as “storage”, “update” or “permission”."}
      ]},
      {h:"Versions and updates: is your device still supported?", body:[
        "Every OS comes in **versions**, such as Android 16, iOS 27 or Windows 11. Makers send **security updates** that close holes criminals could use. But each device gets them only for a limited number of years. After that, it still works, but it is less safe to use online.",
        {list:[
          "**Windows 10:** Microsoft ended support on October 14, 2025. Home users can sign up for Extended Security Updates (ESU). Microsoft says ESU can protect a Windows 10 PC until October 12, 2027. **If your laptop runs Windows 10, do this now:** open **Settings → Update & Security → Windows Update**. If you see **Enroll now**, select it and follow the steps. Microsoft offers a free option: back up your PC settings to your Microsoft account. Then install any updates waiting there. Unit 3 explains the longer-term choices.",
          "**Android:** the date of the last security update is shown in Settings (Your turn 1). Makers promise different numbers of years for different models, so check the maker’s page.",
          "**iPhone and iPad:** Apple doesn’t publish an end date. If the newest iOS version doesn’t list your model, it will soon stop getting new features, and later security updates.",
          "**Chromebook:** each model has a fixed end date for updates. **About ChromeOS** shows it (on some versions, under **Additional details**, as the update schedule)."
        ]},
        {h:"Your turn 1 · works on a phone · about 4 minutes"},
        "Check your device’s update status.",
        {list:[
          "**Android:** **Settings → About phone → Android version**. Note the **Android security update** date. (Samsung: **Settings → About phone → Software information**, where it is called **Android security patch level**.)",
          "**iPhone:** **Settings → General → Software Update**. Note whether it says your iOS is up to date, or offers an update.",
          "**Windows 11:** **Settings → Windows Update**. (Windows 10: **Settings → Update & Security → Windows Update**.)",
          "**Mac:** **Apple menu → System Settings → General → Software Update**.",
          "**Chromebook:** **Settings → About ChromeOS**."
        ]},
        "**What you should find:** either “up to date” or an update waiting, and on Android a date. A security update date from the last two or three months is good. If it is more than a year old, check for an update: on Android, **Settings → System → Software updates** (Samsung: **Settings → Software update**). If you can’t find it, type “update” in the search box at the top of Settings. If none comes, your phone may no longer be supported. Don’t install a big update now: Lesson 10 shows how to do it safely."
      ]},
      {h:"Drivers and firmware", body:[
        "A [[driver]] is a small piece of software that lets the operating system talk to one particular piece of hardware: a printer, a graphics chip, a webcam. Think of it as an interpreter between the OS’s general language and the device’s own. Without the right driver, a device may not work at all.",
        "Modern systems find and install most drivers by themselves, often through their normal update tools. For example, Windows Update delivers many drivers. If you do need one, get it from the device maker’s official support site. Never get it from a “driver updater” program advertised online.",
        "[[firmware|Firmware]] is software that is stored inside a piece of hardware and controls it at the lowest level. It is a layer between the hardware and the operating system. A computer’s start-up firmware runs before the operating system. It checks the hardware and then loads the operating system. This whole start-up is called the [[boot|boot]], and starting a device is called **booting** it. Routers, printers, earbuds, smart TVs and even keyboards have firmware. Makers release firmware updates to fix bugs and security holes.",
        {warn:"During a firmware update, keep the device plugged in and don’t turn it off. Interrupting a firmware update can leave a device unable to start."}
      ]},
      {h:"User accounts, and why to use a standard account", body:[
        "A [[user-account|user account]] is your identity on a device: your sign-in, your files, your settings. On a shared computer, each person should have their own account. Then files stay private, and one person’s changes don’t break another person’s setup.",
        "On Windows and macOS, accounts come in two main types:",
        {table:[
          ["","Standard account","Administrator account"],
          ["Everyday use","Browse, email, write, use installed apps","Everything a standard account can do…"],
          ["System-wide changes","Must type an administrator’s password","…plus install software for everyone, change security settings, manage other accounts"],
          ["If harmful software runs","Limited to what this account can change","Can change almost anything on the system"]
        ]},
        "On Windows, an administrator also sees a box before a system-wide change, but it only asks **Yes** or **No**. That is easy to click through without thinking. A standard account must type an administrator’s password instead.",
        "Microsoft and national security agencies give the same advice: **use a standard account for day-to-day work**. Use an [[admin-account|administrator account]] only when you need to make a system change. Microsoft says it is safer to have fewer administrators, and government cybersecurity agencies in the US and Australia say the same.",
        "Why it helps: anything that runs while you are signed in gets your account’s powers. That includes something harmful you clicked by accident. On a standard account, a system-wide change asks for an administrator password, which is a moment to stop and think. It is not a complete shield: harmful software can still reach your own files, which is why Unit 2 covers backups. But it limits the damage.",
        {warn:"Never change your **only** administrator account to standard: you could lock yourself out of system changes. First create a separate administrator account and check you can sign in to it. Then switch your daily account to standard. On a work or school device, your IT team manages this for you."},
        {h:"Your turn 2 · needs a computer · about 4 minutes"},
        "Check your account type. (Only a phone? Read the results below, then go on to Your turn 3.)",
        {list:[
          "**Windows 11:** **Settings → Accounts**. (Windows 10: **Settings → Accounts → Your info**.)",
          "**Mac:** **Apple menu → System Settings → Users & Groups**.",
          "**Chromebook:** open **Settings** and search for “people” or “owner”."
        ]},
        "**What you should see:** on Windows, if the word **Administrator** appears under your name, you are an administrator. If that word is missing, your account is a standard one. On a Mac, each account shows **Admin** or **Standard** under its name. On a Chromebook there are no administrator and standard accounts in the same way: the first account added is the **owner**, who controls some device settings. On a school or work Chromebook, an organization manages it.",
        "Phones work differently. There is usually one owner, and the OS keeps apps apart by design. So on a phone, the same protection comes from your screen lock and from app permissions (Lesson 8).",
        {h:"Your turn 3 · works on a phone · about 3 minutes"},
        "Check that your phone has a **screen lock**: the PIN, password, pattern, fingerprint or face check the OS asks for before anyone can use the phone.",
        {list:[
          "**iPhone:** **Settings → Face ID & Passcode** (or **Touch ID & Passcode**). If it asks for your passcode to open, and offers **Turn Passcode Off**, a passcode is set.",
          "**Android:** on a Pixel, **Settings → Security & privacy → Device unlock → Screen lock**. On Samsung, **Settings → Lock screen and AOD → Screen lock type** (on older versions, **Lock screen**). The screen lock type is shown, such as PIN or Pattern. Names vary by maker."
        ]},
        "**What you should find:** a PIN, password, pattern or passcode. If it says **None** or **Swipe**, anyone who picks up your phone can open it. Set a PIN of at least six digits in the same place. Unit 3 explains why."
      ]}
    ],
    try:[
      {id:"t1u1-l4-x1", type:"match", q:"Match each operating system to the devices it typically runs on.", pairs:[
        ["Windows","PCs and laptops from many different makers","Microsoft licenses Windows to many computer makers."],
        ["macOS","Mac computers only","Apple makes macOS for its own computers."],
        ["ChromeOS","Chromebooks","Google’s browser-centered OS runs on Chromebooks from several makers."],
        ["iOS","iPhone","Apple’s phone operating system."],
        ["Android","Phones and tablets from many makers","Google develops Android; makers customize it for their devices."],
        ["Linux","Most web servers, and PCs of people who install it","Linux is free and open source, and very common on servers."]
      ]},
      {id:"t1u1-l4-x2", type:"sort", q:"Is each task done by the **operating system** or by an **app**?", buckets:["Operating system","App"], items:[
        {t:"Decides which program gets the processor next", b:0, why:"Sharing out the processor is a core OS job."},
        {t:"Edits a photo’s colors", b:1, why:"That’s the task a photo-editing app exists for."},
        {t:"Talks to the printer through its driver", b:0, why:"Apps ask the OS to print; the OS uses the driver."},
        {t:"Keeps track of where each file is stored", b:0, why:"File management is an OS job."},
        {t:"Plays a podcast episode", b:1, why:"A podcast or audio app does that, using the OS to reach the speakers."},
        {t:"Checks your password when you sign in to the device", b:0, why:"Managing user accounts and sign-in is an OS job."},
        {t:"Calculates totals in a budget spreadsheet", b:1, why:"That’s the spreadsheet app’s job."}
      ]},
      {id:"t1u1-l4-x6", type:"mcq", q:"Dmitri uses an **administrator** account every day. He opens an email attachment that tries to install software for all users. If he had been using a **standard** account, what would most likely happen?", options:[
        {t:"Windows would ask for an administrator password first", ok:true, why:"Standard accounts can’t make system-wide changes without an administrator’s password. An administrator only sees a Yes / No box, which is easy to click through. The password prompt gives him a real chance to stop."},
        {t:"Nothing different: account type makes no difference to security", why:"Account type decides what programs running as you are allowed to change. That is exactly what limits harmful software."},
        {t:"The attachment couldn’t have opened at all", why:"Standard accounts can open files normally. The protection applies to system-wide changes."},
        {t:"He would be completely protected from all harm", why:"A standard account limits damage but isn’t a full shield. Harmful software could still reach his own files, which is why backups matter."}
      ]},
      {id:"t1u1-l4-x7", type:"explain", q:"Explain to a friend what the operating system is doing while a music app and a web browser are both open.", hint:"Think of the hotel manager: rooms, the elevator, keeping guests apart.", model:"The operating system is the main program that runs the device and lets every other program share it safely. With music and a browser open, it decides which one gets the processor next and shares out the memory. The apps don’t control the speakers or Wi-Fi chip themselves: they ask the OS, which uses drivers to talk to the hardware. It keeps track of any files they save, and it keeps the apps apart so one can’t read or break the other’s data.", points:["Says it runs the device and lets programs share it", "Mentions sharing the processor or memory between the apps", "Says apps reach the hardware through the OS (and drivers)", "Mentions keeping apps apart or protecting the system"]}
    ],
    apply:{
      intro:"Write a short “system card” for the device you use most. You will need it whenever you ask for help.",
      tasks:[
        {t:"Your system card (works on a phone, about 5 minutes)", how:["Write the device’s model and OS version (Lesson 1, Your turn 2).","Write its update status, and on Android the security update date (Your turn 1).","Write its account type (computer) or screen lock type (phone) (Your turns 2 and 3).","Search for your model name plus “end of updates” or “security updates” on the maker’s website. Write the year the maker promises, if it says. If you find nothing official, write “unknown”."], write:"Model, OS version, update status, account or lock type, and end of updates."}
      ],
      proof:"A system card with your device’s model, OS version, update status, account type or screen lock type, and how long it will get updates (or “unknown”)."
    },
    read:[
      {book:"ics", where:"Chapter 6, Section 6.1 “What Is an Operating System?”: “Hardware Management” and “Protected Sharing”"},
      {book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Operating Systems”"}
    ]
  },
  /* ================= LESSON 8 · Installing apps safely (new, split from the old Lesson 4) ================= */
  {
    id:"t1u1-l9", title:"Installing apps safely", minutes:70,
    hook:{q:"You search for a popular free app. The first result is an ad saying “Free Download”, on a site you don’t recognize. What is the safest move?", options:["Click it: ads are checked, so it’s safe","Skip it, and get the app from your official app store or the developer’s own site","Click it, but turn off your antivirus first so the download isn’t blocked","Ask a friend to send you the file in a chat instead"], answer:1, reveal:"**Skip it.** Look-alike sites sometimes buy ads, and their “free downloads” can carry harmful software. The official app store, or the developer’s own website, is the safe source. In this lesson you install a real app that way, check its permissions, and then remove it."},
    goals:[
      "Tell installed apps from web apps",
      "Install an app from an official source, checking the developer first",
      "Judge an app’s permission requests with one question: does it need this to do its job?",
      "Remove an app you no longer need"
    ],
    learn:[
      {h:"Apps and web apps", body:[
        {lead:"An app is a program that does a task for you. Some are installed on your device; others run inside your web browser."},
        "**Time for this lesson:** about 10 minutes of reading and about 60 minutes of practice. Everything **works on a phone**. The Apply task has extra steps for computers.",
        "An [[app]] (also called an application or a program) is software that does a task for you: writing, editing photos, messaging, calculating. There are two main kinds:",
        {list:[
          "**Installed apps** are downloaded onto your device and run from its storage. They can work offline, use the device’s hardware fully, and usually feel fastest. They need installing, updating and space.",
          "[[web-app|Web apps]] run inside a web browser. You open a web address, and the app loads from a server. There is nothing to install, they work on any OS with a modern browser, and your work is often saved online by itself. They usually need an internet connection."
        ]},
        {table:[
          ["","Installed app","Web app"],
          ["Where it runs","On your device","In your browser, with much of the work on a server"],
          ["Installing","Yes, from a store or the maker’s site","No; just visit the address"],
          ["Updates","Installed by you or automatically","Happen on the server; you always get the latest"],
          ["Offline","Usually works","Often limited or not at all"],
          ["Uses device storage","Yes","Very little"]
        ]},
        "Many services offer both. An email service, an office suite or a video-call tool may have a website **and** an app. Some web apps can also be “installed” from the browser so they open in their own window. They are still web apps underneath.",
        "Every app, installed or web, started as code that a person wrote. Unit 12 shows how a program is made."
      ]},
      {h:"Installing apps safely", body:[
        "Most harmful software arrives because someone was tricked into installing it. A few habits avoid almost all of that risk.",
        {fig:'<svg viewBox="0 0 340 300"><rect class="d-sage" x="10" y="8" width="320" height="126" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Safe places to get apps</text><text class="s" x="28" y="60">✓ your official app store</text><text class="s" x="28" y="84">✓ the developer’s own website,</text><text class="s" x="46" y="102">with the address typed yourself</text><rect class="d-rose" x="10" y="148" width="320" height="144" rx="10" stroke-width="2"/><text x="170" y="172" text-anchor="middle">Risky: avoid</text><text class="s" x="28" y="200">✗ search ads for “free downloads”</text><text class="s" x="28" y="224">✗ files sent in chats or emails</text><text class="s" x="28" y="248">✗ cracked (illegally unlocked)</text><text class="s" x="46" y="266">paid software</text></svg>', alt:"Diagram with two columns. Safe sources: your official app store; the developer’s own website, address typed yourself. Risky sources: search ads for free downloads; files sent in chats or emails; cracked paid software.", cap:"Get apps from the left column. The right column is how most harmful software arrives."},
        {ol:[
          "**Prefer the official [[app-store|app store]]** for your system: the Microsoft Store, Apple’s App Store (on Mac, iPhone and iPad), or Google Play (on Android and ChromeOS). Apps there are checked before they are listed, and scanned afterwards. The checks aren’t perfect, so still look at the developer’s name, the number of downloads and recent reviews.",
          "**Otherwise use the developer’s official website.** Type the address yourself, or follow a link from a source you trust. Watch out for search ads and look-alike sites offering “free downloads” of popular programs. Unit 3 shows how to read a web address.",
          "**Never install “cracked” software,** meaning paid software that has been illegally unlocked, and never install apps sent as files in chats or emails. Both are common ways to spread [[malware]] (harmful software).",
          "**Read prompts before you tap or click.** If your system asks for permission or an administrator password during an install you didn’t start, say no.",
          "**Remove apps you no longer use.** Fewer apps means fewer things to update and fewer things that could go wrong."
        ]},
        "Your system helps too. On Android, installing from outside Google Play needs a special permission called “install unknown apps”, and **Google Play Protect** scans apps. On a Mac, **System Settings → Privacy & Security** controls whether apps can come only from the App Store, or also from developers Apple has identified. Windows uses **Microsoft Defender SmartScreen** to warn about unknown downloads. Take these warnings seriously.",
        {ex:"Two apps called “Wikipedia” appear in the store.\nApp 1: developer **Wikimedia Foundation**, millions of downloads, recent reviews mention the latest update.\nApp 2: developer **Wiki Tools Pro**, a few hundred downloads, reviews complain about ads.\nAmara chooses App 1. Wikipedia is run by the Wikimedia Foundation, so its name as the developer is the strongest clue.", label:"Worked example: checking the developer"},
        {h:"Your turn 1 · works on a phone · about 6 minutes"},
        "Install one free app from your official store, checking it first. This lesson uses the **Wikipedia** app, the free encyclopedia’s own app. If you’d rather not, choose any free app you will really use, such as a dictionary, and check it the same way.",
        {list:[
          "**iPhone:** open the **App Store**, tap **Search**, and type “Wikipedia”. Under the app’s name, check the developer. Tap **Get**, then confirm with Face ID, Touch ID or your password.",
          "**Android:** open **Google Play**, tap the search box, and type “Wikipedia”. Tap the app and check the developer name under its title. Tap **Install**."
        ]},
        "**Check:** the developer should be **Wikimedia Foundation**, the charity that runs Wikipedia. If it isn’t, don’t install that one. When the download finishes, the store shows **Open**, and the icon appears on your Home Screen or in your app list. Open it once to check it works."
      ]},
      {h:"Permission prompts", body:[
        "Phones and modern computers ask before an app uses sensitive things: your location, camera, microphone, contacts, photos or files. These are called [[app-permissions|app permissions]]. For each request, ask one question: **does this app need this to do its job?**",
        {list:[
          "A video-call app needs the camera and the microphone.",
          "A map app needs your location, but usually only “while using the app”.",
          "A calculator does not need your contacts. A flashlight app does not need your location."
        ]},
        "You can usually choose **Only while using the app**, or allow access to **selected photos** only. You can also change your mind later in Settings. Unit 3 covers permissions in more depth.",
        {h:"Your turn 2 · works on a phone · about 4 minutes"},
        "See which permissions the app you just installed has.",
        {list:[
          "**iPhone:** open **Settings → Apps**, then tap the app’s name. (On older iOS versions, scroll down the main Settings screen to find it.) The screen lists what the app may use, such as Location or Notifications.",
          "**Android:** touch and hold the app’s icon, tap **App info** (or the **ⓘ** icon), then **Permissions**. Allowed and not-allowed permissions are listed separately."
        ]},
        "**What you should find:** a short list. A new app usually has few permissions until it asks. For each one listed as allowed, say whether the app needs it for its job. Turn off any it doesn’t need: the app will ask again if a feature needs it."
      ]},
      {h:"Removing apps", body:[
        "Removing an app frees storage and leaves one less thing to update. You can always reinstall it from the store later, free of charge if it was free, or at no extra cost if you bought it with the same account.",
        "Before you remove an app, think about its data. Some apps keep your work online (a note app that syncs, an email app). Others keep it only on the device. If an app holds something you care about, make sure it is saved somewhere else first.",
        "Phones can also **offload** an app: this removes the app but keeps its documents and data, so it comes back as it was when you reinstall it. On iPhone the setting is called **Offload App**. On Android, some phones archive unused apps in a similar way.",
        {h:"Your turn 3 · works on a phone · about 3 minutes"},
        "Remove the app you installed in Your turn 1, or an app you haven’t used for months.",
        {list:[
          "**iPhone:** touch and hold the app’s icon, tap **Remove App**, then **Delete App** and confirm.",
          "**Android:** touch and hold the app’s icon, then tap **Uninstall** (or **App info → Uninstall**), and confirm."
        ]},
        "**Check:** the icon is gone. To prove you could get it back, open the store again and search for it: it shows **Get** or **Install** again (or a cloud icon on iPhone). If you want to keep the Wikipedia app, remove a different app you don’t use instead."
      ]}
    ],
    try:[
      {id:"t1u1-l9-x1", type:"sort", q:"Installed app or web app?", buckets:["Installed app","Web app"], items:[
        {t:"You open a web address and start typing a document, with nothing to download", b:1, why:"It runs in the browser and loads from a server."},
        {t:"You tap Get in the App Store, and an icon appears on the Home Screen", b:0, why:"It is downloaded onto the device and runs from its storage."},
        {t:"It keeps working on a plane with no internet", b:0, why:"Installed apps usually work offline. Web apps usually need a connection."},
        {t:"You always get the newest version, without installing updates", b:1, why:"A web app is updated on the server."},
        {t:"It uses several hundred MB of your phone’s storage", b:0, why:"Installed apps take storage. A web app uses very little."}
      ]},
      {id:"t1u1-l4-x3", type:"mcq", q:"Oluwaseun wants a free PDF reader for his Windows laptop. Which is the safest way to get one?", options:[
        {t:"Install it from the Microsoft Store, or from the developer’s official website reached by typing its address", ok:true, why:"Official stores and the developer’s own website are the trusted places. Typing the address yourself avoids look-alike sites."},
        {t:"Click the first “Download Free PDF Reader” ad in the search results", why:"Search ads are sometimes bought by look-alike sites that bundle unwanted or harmful software."},
        {t:"Install a file a stranger shared in a community group chat", why:"Files sent in chats can contain malware, and there’s no way to know where they came from."},
        {t:"Download a “cracked” copy of a paid PDF editor", why:"Cracked software is a very common way to spread malware, and it’s illegal in most places."}
      ]},
      {id:"t1u1-l4-x4", type:"mcq", q:"A new photo-editing app, which also lets you take new photos from inside the app, asks for several permissions. Which ones fit its job? Choose all that apply.", options:[
        {t:"Access to the photos you select", ok:true, why:"It needs your photos to edit them. Choosing selected photos only is even better."},
        {t:"Camera", ok:true, why:"The app offers to take new photos, so camera access fits its job. You could still refuse and edit existing photos only."},
        {t:"Your contacts", why:"Editing photos doesn’t need your address book. This is a warning sign that it wants to collect data."},
        {t:"Your call history", why:"Nothing about photo editing needs to know who you phone."},
        {t:"Your precise location, all the time", why:"A photo editor has no need to track you all the time."}
      ], why:"For each request ask: does this app need it to do its job?"},
      {id:"t1u1-l4-x5", type:"order", q:"Put these steps for installing a new app safely in order.", items:[
        {t:"Decide what you need the app to do and check it supports your operating system", why:"Start with the need, so you don’t install something that won’t run."},
        {t:"Find it in the official app store or on the developer’s official site", why:"Choose a trustworthy source before downloading anything."},
        {t:"Check the developer name, recent reviews and the permissions it asks for", why:"Look-alike apps exist even in official stores."},
        {t:"Install it. Answer any administrator prompt only because you started this install", why:"A prompt you expected is fine; an unexpected one is a warning."},
        {t:"Open it, review its permissions and turn on updates", why:"Reduce permissions to what it needs, and keep it updated."}
      ]}
    ],
    apply:{
      intro:"Tidy up the apps on your device. Choose your device with the buttons above the steps (on a phone or tablet: **Phone or tablet**).",
      tasks:[
        {t:"Tidy up your apps (works on a phone, about 15 minutes)", how:{
          phone:["List the apps you haven’t opened for a few months. **iPhone:** **Settings → General → iPhone Storage** lists apps with the date each was **Last Used**. **Android:** in **Google Play**, tap your profile picture, then **Manage apps & device**; some phones show unused apps there.","Remove at least one app you don’t need (Your turn 3). For an app whose data you want to keep, choose **Offload App** on iPhone instead.","Check that app updates are on. **iPhone:** **Settings → App Store → App Updates**. **Android:** in **Google Play**, tap your profile picture, then **Settings → Network preferences → Auto-update apps**."],
          win:["**Windows 11:** open **Settings → Apps → Installed apps**. Sort the list by size or date, and find apps you don’t use. For at least one, select **⋯** (More) next to it, then **Uninstall**.","**Windows 10:** open **Settings → Apps → Apps & features**. Sort the list by size or date. Select an app you don’t use, then select **Uninstall**, and confirm.","Some apps can’t be removed in Settings. Leave those for now.","Open the **Microsoft Store** and select **Library**, then **Get updates**. On an older Store app on Windows 10, you may instead need the **⋯** menu (top-right) → **Downloads and updates** → **Get updates**."],
          mac:["Open **Finder → Applications** and find apps you don’t use. Drag one to the Trash, then empty the Trash. (Some apps come with their own uninstaller; use it if there is one.)","Open the **App Store** and select **Updates**."],
          chromeos:["Select the Launcher, find an app you don’t use, then right-click it (or touch and hold) and choose **Uninstall**.","Android apps from Google Play update through Google Play: open it, tap your profile picture, then **Manage apps & device**."]
        }, write:"The apps you removed, and whether updates are on."}
      ],
      proof:"The name and developer of the app you installed, one permission you checked and whether it fits the app’s job, and the apps you removed."
    },
    read:[
      {book:"wss", where:"Chapter 2, “Essentials of Software Applications for Business”, Section 2.1 “Software Basics”: “What Is Software?” and “Installing and Maintaining Software”"}
    ]
  },
  /* ================= LESSON 9 · First aid: close, restart, unfreeze ================= */
  {
    id:"t1u1-l5", title:"First aid: close, restart, unfreeze", minutes:75,
    hook:{q:"Your phone has frozen and the screen won’t respond to your touch. What should you try first?", options:["A factory reset","Force it to restart, using its buttons","Take it to a repair shop","Delete some apps"], answer:1, reveal:"**Force a restart with the buttons.** A normal restart needs the screen, but every phone and computer also has a button method for when the screen is stuck. A restart clears working memory and stops whatever got stuck. It fixes a surprising number of problems without losing your files. A factory reset erases everything, so it comes last, after a backup. This lesson gives you the first steps of device first aid."},
    goals:[
      "Follow a calm first-aid routine, changing one thing at a time",
      "Close an app properly on a phone and on a computer, including a frozen one",
      "Restart any device, and know how sleep, shut down and restart differ",
      "Force a restart when the screen doesn’t respond"
    ],
    learn:[
      {h:"A calm first-aid mindset", body:[
        {lead:"Most device problems are small, temporary and fixable by you in a few minutes, if you go step by step."},
        "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. Everything **works on a phone**. Your turn 2 restarts your device, so read the note before it.",
        "First aid for people follows a routine: stay calm, make things safe, try the simple things, and know when to call a professional. Device first aid is the same.",
        {ol:[
          "**Make it safe.** If there is smoke, a burning smell, liquid, a swollen battery or a hot, cracked device, stop now. Lesson 10 explains what to do.",
          "**Save and note.** Save any open work if you can. Note what you were doing and any exact message on screen. A photo of the screen with another phone is fine.",
          "**Try the simple fixes in order:** close and reopen the app, restart the device, check for updates, check free storage, see what is using the device.",
          "**Change one thing at a time,** and check after each change whether the problem is gone. Otherwise you won’t know what fixed it, or what made it worse.",
          "**Search or ask** with a clear description if the simple fixes don’t work."
        ]},
        {fig:'<svg viewBox="0 0 340 502"><defs><marker id="t1u1-l5-mk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-sage" x="9.4" y="8" width="321.1" height="32" rx="8" stroke-width="2"/><text x="170" y="29" text-anchor="middle">1  Save work, note the message</text><path class="d-ink" d="M170,41 L170,58" stroke-width="2" marker-end="url(#t1u1-l5-mk)"/><rect class="d-lup" x="9.4" y="60" width="321.1" height="32" rx="8" stroke-width="2"/><text x="170" y="81" text-anchor="middle">2  Close and reopen the app</text><path class="d-ink" d="M170,93 L170,110" stroke-width="2" marker-end="url(#t1u1-l5-mk)"/><rect class="d-lup" x="9.4" y="112" width="321.1" height="32" rx="8" stroke-width="2"/><text x="170" y="133" text-anchor="middle">3  Restart the device</text><path class="d-ink" d="M170,145 L170,162" stroke-width="2" marker-end="url(#t1u1-l5-mk)"/><rect class="d-lup" x="9.4" y="164" width="321.1" height="32" rx="8" stroke-width="2"/><text x="170" y="185" text-anchor="middle">4  Check for updates</text><path class="d-ink" d="M170,197 L170,214" stroke-width="2" marker-end="url(#t1u1-l5-mk)"/><rect class="d-lup" x="9.4" y="216" width="321.1" height="32" rx="8" stroke-width="2"/><text x="170" y="237" text-anchor="middle">5  Check storage and resources</text><path class="d-ink" d="M170,249 L170,266" stroke-width="2" marker-end="url(#t1u1-l5-mk)"/><rect class="d-gold" x="9.4" y="268" width="321.1" height="32" rx="8" stroke-width="2"/><text x="170" y="289" text-anchor="middle">6  Search the exact error, or ask</text><text class="s" x="170" y="322" text-anchor="middle">Check after each step: fixed? Then stop.</text><rect class="d-rose" x="9.4" y="336" width="321.1" height="156" rx="10" stroke-width="2"/><text x="170" y="360" text-anchor="middle">Stop and get help</text><text class="s" x="170" y="378" text-anchor="middle">at any step</text><text class="s" x="37.8" y="402">• smoke or burning smell</text><text class="s" x="37.8" y="422">• swollen battery</text><text class="s" x="37.8" y="442">• liquid or physical damage</text><text class="s" x="37.8" y="462">• ransom or “pay to unlock”</text><text class="s" x="37.8" y="482">• data-loss warnings</text></svg>', alt:"Flowchart of six steps from top to bottom: save work and note the message; close and reopen the app; restart the device; check for updates; check storage and resources; search the exact error or ask. Below it is a red box: stop and get help at any step if there is smoke or a burning smell, a swollen battery, liquid or physical damage, a ransom message, or data-loss warnings.", cap:"The first-aid routine. Work down the steps, checking after each one; jump to the red box at any point if you see a danger sign."},
        "This lesson covers the first two fixes: closing an app and restarting. Lesson 10 covers the rest."
      ]},
      {h:"Close an app properly", body:[
        "On a phone, going back to the Home Screen does **not** close an app. It only puts the app in the background, ready for next time. That is normal and saves time. Apple says you only need to close an app if it isn’t responding. But when an app misbehaves, closing it and opening it again gives it a fresh start.",
        {table:[
          ["Device","Close an app","If it is frozen"],
          ["iPhone","Swipe up from the bottom edge and pause in the middle of the screen. Find the app’s card, then swipe it up. (With a Home button: double-click Home, then swipe the card up.)","Same steps. If the whole phone is stuck, force a restart (below)."],
          ["Android","Swipe up from the bottom, hold, then let go. Swipe the app’s card up. (With three buttons at the bottom: tap the square, then swipe.)","**Settings → Apps**, choose the app, then **Force stop**."],
          ["Windows","Select the **×** in the top-right corner of its window","Press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]] to open Task Manager. Select the app, then **End task**."],
          ["Mac","Press [[kbd:Cmd]] + [[kbd:Q]], or choose the app’s name in the menu bar, then **Quit**","Press [[kbd:Option]] + [[kbd:Cmd]] + [[kbd:Esc]], select the app, then **Force Quit**."],
          ["Chromebook","Select the **×** on its window","Press [[kbd:Search]] + [[kbd:Esc]] (on some models [[kbd:Shift]] + [[kbd:Esc]]) to open Task Manager. Select the app, then **End process**."]
        ]},
        {warn:"Ending a frozen app loses any unsaved work in it. Wait a minute first, in case it recovers."},
        {h:"Your turn 1 · works on a phone · about 3 minutes"},
        "Close an app completely, then open it again.",
        {ol:[
          "Open any app, for example your calculator or a notes app.",
          "Go back to the Home Screen. Then open the app switcher: swipe up from the bottom and pause (iPhone, and most Android phones), or tap the square button.",
          "Find the app’s card and swipe it up. Then open the switcher again."
        ]},
        "**Check:** the app’s card is gone from the switcher. Now open the app again from the Home Screen. It starts up from the beginning instead of carrying on where it was, and that fresh start is what fixes a misbehaving app. (Some apps remember what you were doing, so the screen may look the same.)"
      ]},
      {h:"Sleep, shut down and restart", body:[
        "Devices have several ways to stop, and they do different things:",
        {list:[
          "[[sleep-mode|Sleep]] turns off the screen and pauses almost everything, but keeps your open apps in RAM. Waking up takes a second. Closing a laptop’s lid or pressing a phone’s side button usually puts it to sleep. Sleep uses a little battery.",
          "**Shut down** closes everything and turns the device fully off. The next start takes longer.",
          "A [[restart]] shuts down and starts again in one step.",
          "[[hibernate|Hibernate]] (on some Windows PCs) saves everything that is open to storage, then turns off. The next start opens your work where you left it."
        ]},
        "Here is why a restart fixes so many problems. While a device runs, small problems pile up: an app gets stuck in a loop, memory isn’t handed back properly, or an update waits half-finished. A restart empties [[ram|RAM]], ends every running program, and loads the operating system again from storage. It also finishes waiting updates. You start again from a clean state. Sleep doesn’t do this, because it keeps everything in RAM. That is why a laptop that only ever sleeps should still be restarted every few days.",
        {h:"On Windows, Restart is not the same as Shut down"},
        "Windows has a feature called [[fast-startup|Fast Startup]], turned on by default on many PCs. With it on, **Shut down** closes your apps and signs you out. But it saves the core of Windows to storage, a little like hibernating, so the next start is quicker. So some stuck problems can survive a shut down. Microsoft says that **Restart** always does a full fresh start, and that Fast Startup doesn’t apply to it.",
        {key:"On Windows, choose **Restart** (not Shut down, then power on) when you want a fresh start to fix a problem."},
        "Macs, Chromebooks and phones don’t have this split. Shutting down and turning on again also gives a full fresh start. Restart is simply quicker.",
        {table:[
          ["Device","How to restart (screen working)"],
          ["Windows","**Start → Power → Restart**"],
          ["Mac","**Apple menu → Restart**"],
          ["Chromebook","Select the time, then the **Power** button. Choose **Restart** if it is there. Otherwise choose **Shut down**, wait a few seconds, then press the power key."],
          ["iPhone","Press and hold the side button and either volume button until the slider appears. Drag the slider, wait about 30 seconds, then hold the side button until the Apple logo appears. (With a Home button: hold the side button.)"],
          ["Android","Press and hold the power button (on Pixel phones, power and volume up together), then tap **Restart**. Some phones also have a power icon in the quick settings you pull down from the top. On Samsung, holding the side key may open Bixby (the voice assistant) instead; use that power icon."]
        ]},
        {h:"Your turn 2 · works on a phone · about 4 minutes"},
        {tip:"**Read this first.** Restarting closes this page. Your place in the lesson is saved, so you can come back to Lesson 9, Your turn 2. If you are reading on the device you will restart, read the steps below first."},
        "Restart your phone (or your computer) using the table above.",
        "**Check:** the maker’s logo appears while it starts. After a restart, an iPhone or Android phone asks for your passcode, PIN or pattern, not only your face or fingerprint. That is one sign it was a full restart and not sleep. Write down today’s date as your last restart."
      ]},
      {h:"When the screen doesn’t respond: force a restart", body:[
        "If the whole device is frozen, you can’t tap **Restart**. Every device has a button method for this, called a [[force-restart|force restart]]. Use it only when the normal way doesn’t work, because unsaved work is lost.",
        {table:[
          ["Device","Force restart (screen frozen)"],
          ["iPhone (Face ID, or iPhone 8 and later)","Press and quickly release **volume up**. Press and quickly release **volume down**. Then press and hold the **side button**. Let go when the Apple logo appears."],
          ["Android","Press and hold the **power button** until the phone restarts. Google says this can take up to about a minute. On Samsung phones, hold the **side key** and **volume down** together for more than 7 seconds (a quick press of both only takes a screenshot). Other makers vary, so check your maker’s help page."],
          ["Windows PC","Press and hold the **power button** until the computer turns off, usually about 10 seconds (on a Microsoft Surface, about 20 seconds). Wait a few seconds, then press it again to turn it on."],
          ["Mac","Press and hold the **power button** for up to 10 seconds until the Mac turns off (on laptops with Touch ID, hold Touch ID). Then press it again."],
          ["Chromebook","Press and hold the **power key** until it turns off, then press it again. If it still misbehaves, Google’s **hard reset** is: turn it off, hold **Refresh**, and tap **Power**. Google warns this might delete some files in your Downloads folder."]
        ]},
        {warn:"A force restart is safe for the device, but anything you hadn’t saved is lost. That is why it comes after waiting and after trying to close the app."},
        {h:"Your turn 3 · works on a phone · about 4 minutes"},
        "Learn your device’s force restart before you need it.",
        {list:[
          "**iPhone:** practice it now. It is safe on a working phone. Volume up (press, release), volume down (press, release), then hold the side button.",
          "**Samsung phone:** practice it now. Hold the side key and volume down together for more than 7 seconds.",
          "**Other Android phones, and computers:** don’t practice. Read your row in the table, and write the steps in a note on your phone, so you have them when the screen freezes."
        ]},
        "**Check:** if you practiced, the screen goes black and the maker’s logo appears, then the phone asks for your passcode. If the Apple logo didn’t appear, you probably held the side button too briefly: try again and keep holding it. If you wrote a note, it should name the buttons and say how long to hold them."
      ]}
    ],
    try:[
      {id:"t1u1-l5-x1", type:"order", q:"Amara’s accounting app has frozen. Put the first-aid steps in a sensible order.", items:[
        {t:"Wait a minute in case it recovers, and note any message on screen", why:"Apps sometimes catch up, and the message will help later."},
        {t:"Try to close the app normally", why:"The gentlest option first."},
        {t:"Force it to close (End task or Force Quit)", why:"If it won’t close normally, end it. Unsaved work in that app may be lost."},
        {t:"Restart the device", why:"If the problem comes back, a restart clears memory and reloads everything."},
        {t:"Check for updates to the app and the operating system", why:"A known bug may already be fixed."},
        {t:"Search the exact error message or contact the app’s support", why:"Once the simple fixes are done, look for specific help."}
      ]},
      {id:"t1u1-l5-x9", after:3, type:"match", q:"Each device is completely frozen: the screen doesn’t respond. Match it to the right force restart.", pairs:[
        ["iPhone with Face ID","Volume up, volume down, then hold the side button until the Apple logo","Apple’s force restart is three button steps, with the last one held."],
        ["Samsung phone","Hold the side key and volume down together","Samsung documents this pair of buttons for a frozen phone."],
        ["Mac","Hold the power button for up to 10 seconds, then press it again","Apple says to hold it until the Mac turns off."],
        ["Windows laptop","Hold the power button until it turns off, then press it again","Holding the power button forces it off. Unsaved work is lost."]
      ]},
      {id:"t1u1-l5-x10", after:3, type:"mcq", q:"Mei’s Android phone was working, but now the screen ignores every touch, and the buttons inside apps do nothing. What should she do first?", options:[
        {t:"Press and hold the power button until the phone restarts", ok:true, why:"A normal restart needs the screen. Holding the power button forces a restart without it. Google says it can take up to about a minute."},
        {t:"Do a factory reset from the recovery menu", why:"A factory reset erases everything on the phone. It is a last step after a backup, never the first."},
        {t:"Tap Restart in the power menu", why:"The screen doesn’t respond, so she can’t tap anything. That is exactly when a force restart is needed."},
        {t:"Wait for the battery to run out, however long it takes", why:"That can take many hours. A force restart with the button does the same job in about a minute."}
      ]},
      {id:"t1u1-l5-x2", type:"mcq", q:"Fatima’s Windows laptop has a strange glitch. She chose **Shut down**, turned it on again, and the glitch is still there. A colleague says, “Choose **Restart** instead.” Why might that help?", options:[
        {t:"With Fast Startup on, only Restart does a full fresh start", ok:true, why:"With Fast Startup on, Shut down saves the core of Windows to storage, like hibernating. Microsoft says Fast Startup doesn’t apply to Restart, so a stuck state can survive shut down but not restart."},
        {t:"Restart is just a quicker way to do exactly the same thing", why:"On Windows with Fast Startup on, they really are different. That difference is why the advice works."},
        {t:"Restart deletes temporary files and frees storage", why:"Restarting clears RAM, not storage. It doesn’t delete your files."},
        {t:"Restart reinstalls Windows from scratch", why:"Restart only loads Windows again from storage. Reinstalling is a much bigger step."}
      ]},
      {id:"t1u1-l5-x8", type:"explain", q:"Why does restarting fix so many device problems? And why, on a Windows PC, is Restart better than Shut down for this?", hint:"What is in RAM after a device has been running for days? What does Fast Startup save?", model:"While a device runs, small problems pile up: an app gets stuck, memory isn’t handed back, a driver gets confused or an update is half-finished. A restart empties RAM, ends every program, loads the operating system and drivers again from storage and finishes updates, so you start again from a clean state. On Windows with Fast Startup on, Shut down saves the core of Windows to storage, like hibernating, so some stuck states survive it. Restart always does a full fresh start.", points:["Says small problems build up while a device runs", "Says a restart empties RAM and loads the system again from a clean state", "Explains that Fast Startup keeps the Windows core between shutdowns", "Concludes that Restart gives the full fresh start"]}
    ],
    apply:{
      intro:"Make a first-aid card, so the steps are ready when something goes wrong.",
      tasks:[
        {t:"Your first-aid card (works on a phone, about 10 minutes)", how:["Make a note called “First aid”.","Write, for each device you use: how to close a frozen app, how to restart, and how to force a restart. Copy the steps from this lesson’s tables.","Add the date of your last restart (Your turn 2).","On a Windows PC, add one line: “Use Restart, not Shut down, to fix problems.”"], write:"Your first-aid card."}
      ],
      proof:"A first-aid card with the close, restart and force-restart steps for your devices, and the date you last restarted."
    },
    read:[
      {book:"wss", where:"Chapter 2, Section 2.1 “Software Basics”: “Installing and Maintaining Software” (updates and getting help)"}
    ]
  },
  /* ================= LESSON 10 · First aid: updates, space and help (new, split from the old Lesson 5) ================= */
  {
    id:"t1u1-l10", title:"First aid: updates, space and help", minutes:90,
    hook:{q:"An update keeps failing on Hana’s phone with “Not enough space”. Restarting didn’t help. What should she look at next?", options:["Her storage, to see what is using space","Her screen brightness","Her Wi-Fi password","Her phone’s RAM"], answer:0, reveal:"**Her storage.** Updates need free space to download and install. The storage screen shows what is using it, so she can remove what she doesn’t need. This lesson covers the rest of first aid: updates, free space, seeing what is using your device, and asking for help clearly."},
    goals:[
      "Check for updates safely, on Wi-Fi and with enough battery",
      "See what is using your storage and battery, and free up space safely",
      "Describe a problem clearly, with a screenshot of the exact message",
      "Recognize a fake support warning, and know when to stop and ask for help"
    ],
    learn:[
      {h:"Check for updates", body:[
        {lead:"Updates fix bugs, close security holes and sometimes add features."},
        "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. Everything **works on a phone**. The Apply task installs updates, so leave it until last: installing them can add up to an hour.",
        "Many “strange” problems are already fixed in an update you haven’t installed. Unit 3 explains why [[software-update|software updates]] are one of the most important security habits.",
        {table:[
          ["Device","Where to check"],
          ["Windows","**Settings → Windows Update → Check for updates** (Windows 11). On Windows 10: **Settings → Update & Security → Windows Update**. Windows 10 support ended on October 14, 2025 (Lesson 7)."],
          ["Mac","**Apple menu → System Settings → General → Software Update**"],
          ["Chromebook","**Settings → About ChromeOS → Check for updates**"],
          ["iPhone / iPad","**Settings → General → Software Update**"],
          ["Android","Often **Settings → System → Software updates**; on some phones **Settings → Software update**. Use the Settings search if you can’t find it."]
        ]},
        "Updates usually need a restart to finish. Before a big one, connect to Wi-Fi and plug in the charger. Google suggests charging an Android device to at least 75% first. A large update can take 20 minutes or more. Apps update separately, through the app store (Lesson 8). Updates also need free storage, so if an update keeps failing, check your storage next."
      ]},
      {h:"Free up storage", body:[
        "When storage is nearly full, many things break. Updates fail, the camera won’t save, and apps crash. The system also slows down because it has no room for its temporary files. Try to keep at least a tenth free (Lesson 3).",
        {table:[
          ["Device","Where to see what is using storage"],
          ["Windows","**Settings → System → Storage**. Try **Cleanup recommendations**. **Storage Sense** can clean up automatically."],
          ["Mac","**Apple menu → System Settings → General → Storage**"],
          ["Chromebook","**Settings → System preferences → Storage management**. If you can’t see it, type “storage” in the search box in Settings."],
          ["iPhone / iPad","**Settings → General → iPhone Storage** (or **iPad Storage**)"],
          ["Android","**Settings → Storage** (Samsung: **Settings → Device care → Storage**). Many phones also have a cleaning tool, often called **Free up space** or **Device care**."]
        ]},
        "Usually safe to remove: apps you don’t use (you can reinstall them), and old installers and files in your Downloads folder that you no longer need. Duplicate or failed photos and videos can go too. Also empty the **Recycle Bin** or **Trash**: until you do, the space isn’t freed. On a phone, the photos app keeps deleted photos for a while (often 30 days) in an album such as **Recently Deleted** or **Trash**, so empty that too. Phones can also offload unused apps (Lesson 8).",
        {warn:"Never delete files from system folders (such as `C:\\Windows`, or files you don’t recognize inside the system) to make room. Before deleting photos or videos, make sure they are saved somewhere else. A [[backup]] is a second copy, and Unit 2 shows how to make one."},
        {h:"Your turn 1 · works on a phone · about 5 minutes"},
        "Find what is using the most storage on your device.",
        {list:[
          "**iPhone:** **Settings → General → iPhone Storage**. Wait a few seconds for the list. Apps are listed from biggest to smallest.",
          "**Android:** **Settings → Storage** (Samsung: **Settings → Device care → Storage**). Tap a category, such as **Apps** or **Images**, to see what is inside. Names vary by maker.",
          "**On a computer:** use your row in the table above."
        ]},
        "**What you should find:** the name and size of the biggest app or category. For most people it is photos and videos, or a messaging app full of videos people sent them. Write it down. Don’t delete anything you are not sure about."
      ]},
      {h:"See what’s using your device", body:[
        "When a device is slow, hot, noisy or losing battery fast, look before you guess. Every system has a tool that shows what is running and how much of each resource it uses. On Windows it is called [[task-manager|Task Manager]]. Each running program is listed as a **process**.",
        {table:[
          ["Device","Tool and how to open it"],
          ["Windows","**Task Manager**: press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]]. If it opens as a small window, select **More details** at the bottom. **Processes** lists apps; **Performance** shows CPU, memory and disk."],
          ["Mac","**Activity Monitor**: press [[kbd:Cmd]] + [[kbd:Space]], type “Activity Monitor”. Tabs show CPU, Memory, Energy, Disk and Network."],
          ["Chromebook","**Task Manager**: press [[kbd:Search]] + [[kbd:Esc]] (on some models [[kbd:Shift]] + [[kbd:Esc]])."],
          ["iPhone","**Settings → Battery** shows which apps used the most battery."],
          ["Android","**Settings → Battery** (then **Battery usage**). Names vary by maker."]
        ]},
        {ex:"Mei’s laptop fan is roaring. She opens Task Manager and selects the **CPU** column to sort it. A browser tab with a video ad is using most of the processor. She closes that tab, and the fan calms down within a minute.\n\nAnother day, the **Memory** column is near 100%, but nothing on its own is huge: she just has too much open. Closing a few apps fixes it.", label:"Worked example"},
        {warn:"Only end apps you recognize. Long lists of system processes are normal. Ending unknown system processes can make the device unstable; a restart is the safer fix."},
        {h:"Your turn 2 · works on a phone · about 4 minutes"},
        "Find the two apps that used the most battery (on a phone) or processor (on a computer).",
        {list:[
          "**iPhone:** **Settings → Battery**. Scroll down to the list of apps.",
          "**Android:** **Settings → Battery → Battery usage**.",
          "**Computer:** open the tool from the table above (on Windows, if you see a small window, select **More details**). Select the **CPU** heading at the top of that column. The list is sorted, usually with the busiest app at the top; if the busiest is at the bottom, select the heading again."
        ]},
        "**What you should find:** two app names, usually with a percentage. On many phones, the top ones are the screen-heavy apps you used most: video, social media or maps. An app you hardly opened that is near the top deserves a closer look: check its permissions (Lesson 8)."
      ]},
      {h:"Describe the problem and search the error", body:[
        "Whether you search online or ask someone, a clear description makes the problem much easier to solve. Helpers can’t see your screen, and “it’s broken” gives them nothing to work with. Include:",
        {list:[
          "**Device and system:** for example “Windows 11 laptop”, “iPhone with iOS 27”, “Samsung phone, Android 16”.",
          "**What you were doing,** what you expected, and what happened instead.",
          "**The exact error message or code,** copied word for word, or as a screenshot.",
          "**When it started,** and anything that changed just before (an update, a new app, a drop).",
          "**What you have already tried,** such as “restarted twice, installed updates”."
        ]},
        {fig:'<svg viewBox="0 0 340 318"><rect class="d-panel" x="10" y="8" width="320" height="302" rx="10" stroke-width="2"/><text x="170" y="34" text-anchor="middle">Problem report</text><rect class="d-lup" x="26" y="50" width="288" height="32" rx="6" stroke-width="1.5"/><text x="40" y="71">1. Device and system</text><rect class="d-lup" x="26" y="92" width="288" height="32" rx="6" stroke-width="1.5"/><text x="40" y="113">2. What I was doing</text><rect class="d-lup" x="26" y="134" width="288" height="32" rx="6" stroke-width="1.5"/><text x="40" y="155">3. What happened</text><rect class="d-lup" x="26" y="176" width="288" height="32" rx="6" stroke-width="1.5"/><text x="40" y="197">4. Exact message</text><rect class="d-lup" x="26" y="218" width="288" height="32" rx="6" stroke-width="1.5"/><text x="40" y="239">5. When it started</text><rect class="d-lup" x="26" y="260" width="288" height="32" rx="6" stroke-width="1.5"/><text x="40" y="281">6. What I tried</text></svg>', alt:"A problem report card with six lines: device and system; what I was doing; what happened; exact message; when it started; what I tried.", cap:"A problem report has six parts. Keep the card in a note, ready for next time."},
        {ex:"Windows 11 laptop. Since yesterday, Windows Update fails with error 0x80070070 when installing an update. I have restarted twice. Storage shows 2 GB free out of 64 GB. Nothing else changed.", label:"A clear problem description", mono:true},
        "A [[screenshot]] is a picture of your screen, saved as an image. It is the easiest way to capture an exact message:",
        {list:[
          "**iPhone:** press the side button and volume up together, then let go quickly. (With a Home button: the side button and Home.)",
          "**Android:** press the power button and volume down together.",
          "**Windows 11 and 10:** [[kbd:Win]] + [[kbd:Shift]] + [[kbd:S]]. **Mac:** [[kbd:Shift]] + [[kbd:Cmd]] + [[kbd:5]]. **Chromebook:** [[kbd:Ctrl]] + the Show windows key."
        ]},
        "When you search an error:",
        {list:[
          "Search the **exact message or code** in quotation marks, plus your system: `\"0x80070070\" Windows 11 update`.",
          "Prefer **official support sites** (the maker of the device, OS or app) and recent answers that match your version.",
          "Remove personal details, such as names, email addresses and file names, before you paste a message in a public place."
        ]},
        {h:"Your turn 3 · works on a phone · about 8 minutes"},
        "Take a screenshot, then write a problem report.",
        {ol:[
          "Take a screenshot of any screen, using the buttons above.",
          "Open your photos app. The screenshot should be the newest picture (on many phones, in a **Screenshots** album).",
          "In a note, write the six headings from the card above. Fill them in for a small problem you’ve had recently, or for an imaginary one."
        ]},
        "**Check:** the screenshot is in your photos. Your report names the device and system, and has an answer under all six headings. Compare it with the clear description above: could a stranger understand the problem without asking you anything?"
      ]},
      {h:"Fake warnings and when to stop", body:[
        "Some web pages pretend to be warnings from Microsoft or Apple. They fill the screen, may beep, and give a phone number to call. This is a [[tech-support-scam|tech support scam]]. Microsoft says its error and warning messages never include a phone number, and that it doesn’t make support calls you didn’t ask for. Never call the number, and never let a stranger control your device. Close the browser tab or window. If it won’t close, end the browser with Task Manager or Force Quit (Lesson 9).",
        "Knowing when to stop is a skill, not a failure. Stop and get help when:",
        {list:[
          "**There is a physical danger:** smoke, a burning smell, sparks, a swollen or bulging battery, a device too hot to hold, or liquid inside. Unplug it if it is safe to, don’t charge it, and contact the maker or an authorized repair shop.",
          "**Your data is at risk:** clicking or grinding noises from a hard disk, warnings about drive failure, or files disappearing. Stop using the device so you don’t make recovery harder.",
          "**Something demands payment** to unlock your files or device, or you think someone has access to your accounts. Unit 3 covers what to do.",
          "**It is a work or school device.** Contact your IT team. They may have rules and tools you don’t, and your changes could break their setup.",
          "**The simple fixes haven’t worked**, and you are about to try something you don’t understand. Examples are changing system settings or resetting the device."
        ]},
        "Good places to get help are the maker’s official support site or support app, your organization’s IT help desk, and an authorized repair shop. So is a knowledgeable person you trust, whom you contacted yourself. Give them your clear description and say what you’ve tried.",
        {key:"Simple, safe steps in order; one change at a time; a clear description; and stop as soon as there is danger or a risk to your data."}
      ]}
    ],
    try:[
      {id:"t1u1-l5-x3", type:"sort", q:"Priya needs space on her laptop. Sort each item.", buckets:["Usually safe to remove","Don’t delete (or back up first)"], items:[
        {t:"Old installer files in Downloads", b:0, why:"Once the app is installed, its installer is usually no longer needed."},
        {t:"Items already in the Recycle Bin or Trash", b:0, why:"You already chose to delete them. Emptying the bin actually frees the space."},
        {t:"Apps she hasn’t used for a year", b:0, why:"They can be reinstalled from the official store later if needed."},
        {t:"The only copy of her family videos", b:1, why:"Back them up (for example to an external drive or cloud storage) before removing them from the laptop."},
        {t:"Unfamiliar files inside the Windows system folder", b:1, why:"System files keep Windows running. Deleting them can stop the computer from starting."},
        {t:"Duplicate copies of photos already backed up elsewhere", b:0, why:"If a safe copy exists elsewhere, extra duplicates only take space."}
      ]},
      {id:"t1u1-l5-x4", type:"match", q:"Match each symptom to the best first tool or action.", pairs:[
        ["Laptop fan roaring and everything slow","Open Task Manager or Activity Monitor and sort by CPU","See what is using the processor before guessing."],
        ["Phone battery empty by lunchtime","Check the Battery screen in Settings","It shows which apps used the most battery."],
        ["“Not enough space to install update”","Open Storage settings and free some space","Updates need free storage."],
        ["An error code appears on screen","Search the exact code in quotes with your system name","The exact code leads to specific, relevant answers."],
        ["A burning smell from the charger","Unplug it if safe, stop using it and get help","Physical danger: stop first-aid steps and get professional help."]
      ]},
      {id:"t1u1-l5-x5", type:"spot", q:"Kenji sends this message to his workplace help desk. Tap the parts that actually help someone find the problem.", ask:"is a useful detail", parts:[
        {t:"Hi, my computer is broken.", flag:false, why:"Too vague: it doesn’t say what is wrong."},
        " ",{t:"It’s my Windows 11 laptop.", flag:true, why:"The device and operating system tell the helper which instructions apply."},
        " ",{t:"Windows Update fails with error 0x80070070.", flag:true, why:"The exact error code is the most useful detail of all."},
        " ",{t:"It started yesterday after I installed a printer app.", flag:true, why:"When it began and what changed just before are strong clues."},
        " ",{t:"It’s really annoying.", flag:false, why:"Understandable, but it doesn’t help anyone find the cause."},
        " ",{t:"I have already restarted twice.", flag:true, why:"Saying what you’ve tried saves the helper from repeating it."},
        " ",{t:"Please fix it ASAP!!", flag:false, why:"Urgency is fine to mention, but on its own it gives no information about the problem."}
      ], why:"Device and system, the exact message, when it started, and what you’ve tried: that is a description someone can act on."},
      {id:"t1u1-l5-x6", type:"mcq", q:"While browsing, Fumiko sees a full-screen warning: “Your computer is infected! Call Microsoft Support now on this number.” What should she do?", options:[
        {t:"Not call, and close the browser tab or window", ok:true, why:"She can use Task Manager if it won’t close, and run her normal security scan if she’s worried. Microsoft says its error and warning messages never include a phone number. This is a tech support scam page, not a real infection report."},
        {t:"Call the number quickly before the infection spreads", why:"The number connects to scammers who try to get control of her computer or payment. Real Microsoft warnings don’t include phone numbers."},
        {t:"Download the cleaning tool the page offers", why:"Tools offered by scam pages are often malware themselves."},
        {t:"Turn off her antivirus so the page can fix the problem", why:"Never turn off protection because a web page tells you to. That is a classic scam instruction."}
      ]},
      {id:"t1u1-l5-x7", type:"mcq", q:"Tomás notices his phone’s back is bulging and the screen is lifting at one edge. What is the right first step?", options:[
        {t:"Stop using and charging it, and contact the maker or an authorized repair shop", ok:true, why:"A swollen battery is a physical safety risk. It is not a first-aid job for you to fix."},
        {t:"Restart it to see if the problem goes away", why:"Restarting is for software problems. A swollen battery is physical damage, and restarting won’t help."},
        {t:"Press the screen back into place", why:"Pressing on a swollen battery can damage it further and is dangerous."},
        {t:"Install the latest software update", why:"Updates fix software, not a physically damaged battery. And an update needs charging, which you should avoid."}
      ]}
    ],
    apply:{
      intro:"Do this last, after the rest of the lesson. It installs updates, which can take up to an hour and will restart your device. Choose your device with the buttons above the steps (on a phone or tablet: **Phone or tablet**).",
      tasks:[
        {t:"Check for updates and install them (works on a phone, 5 minutes to start, then up to an hour)", how:{
          phone:["**Do this last.** Connect to Wi-Fi and plug in your charger. Your place in the lesson is saved, so you can come back when the phone is on again. If an update is large, you can let it run overnight.","**iPhone:** **Settings → General → Software Update**. If an update is offered, tap **Update Now** (or **Install Now**).","**Android:** **Settings → System → Software updates** (or search Settings for “update”). Follow the steps on screen.","Then update your apps. **iPhone:** **App Store → your profile picture → Update All**. **Android:** **Google Play → your profile picture → Manage apps & device → Update all**."],
          win:["**Do this last.** Save your work and plug in the charger. Your place in the lesson is saved.","These steps are for Windows 11. Open **Settings → Windows Update** and select **Check for updates**. (Windows 10: **Settings → Update & Security → Windows Update**.)","Install anything found. If Windows asks, choose **Restart now** (not Shut down)."],
          mac:["**Do this last.** Save your work and plug in the charger.","Open **Apple menu → System Settings → General → Software Update** and install anything waiting. Your Mac restarts by itself when needed."],
          chromeos:["**Do this last.** Save your work and plug in the charger.","Open **Settings → About ChromeOS** and select **Check for updates**.","If an update downloads, select **Restart** when it appears."]
        }, write:"The date, and what was updated (or “already up to date”)."}
      ],
      proof:"A note with three things: the biggest user of your storage, the top two apps for battery or processor, and a filled-in problem report with a screenshot. Plus the date you last updated your device."
    },
    read:[
      {book:"wss", where:"Chapter 2, Section 2.1 “Software Basics”: “Installing and Maintaining Software” (updates and getting help)"},
      {book:"ics", where:"Background reading: Chapter 6, Section 6.6 “Reliability and Security”"}
    ]
  }
  ],
  checkpoint:["t1u1-q02","t1u1-q07","t1u1-q11","t1u1-q14","t1u1-q17","t1u1-q20","t1u1-q23","t1u1-q26","t1u1-q30","t1u1-q34","t1u1-q38","t1u1-q43"],
  cpBank:[
    {id:"t1u1-cp01", lesson:"t1u1-l1", level:1, q:"A smart doorbell has a camera, a press button, a small chip running a program, a memory card and a chime. Which part does the **processing** job?", options:[
      {t:"The camera that films visitors", why:"The camera captures images coming in, so it does the input job, not the processing."},
      {t:"The memory card that keeps clips", why:"The memory card keeps video clips for later. That is the storage job."},
      {t:"The chip that runs a program", ok:true, why:"Processing means following instructions to work on the data. The chip runs the doorbell’s program, so it does this job."},
      {t:"The chime that rings inside the house", why:"The chime makes a sound for people in the house. That is output."}
    ]},
    {id:"t1u1-cp02", lesson:"t1u1-l3", level:1, q:"A podcast app says an episode is **40 MB**. Jamal’s friend writes it down as **40 Mb**. What is the difference?", options:[
      {t:"40 MB is eight times more: B means bytes, b means bits", ok:true, why:"Capital B is bytes and lowercase b is bits. One byte is eight bits, so 40 MB is eight times more data than 40 Mb."},
      {t:"There is no difference; letter case doesn’t matter in units", why:"Case matters here. Mb is megabits and MB is megabytes, and they differ by a factor of eight."},
      {t:"40 Mb is bigger, because the lowercase b stands for binary", why:"The lowercase b stands for bits, not binary. Bits are smaller than bytes, so 40 Mb is the smaller amount."},
      {t:"40 MB is 1,024 times bigger, because MB is a binary unit", why:"1,024 is the step between binary prefixes such as KiB and MiB. Bits and bytes differ by eight."}
    ]},
    {id:"t1u1-cp03", lesson:"t1u1-l9", level:1, q:"Rania’s college gives her a link. She opens it in her browser and writes essays there, with nothing installed on her laptop. What kind of software is she using?", options:[
      {t:"A driver", why:"A driver lets the operating system talk to one piece of hardware, such as a printer. It isn’t something you write essays in."},
      {t:"Firmware", why:"Firmware is software stored inside a piece of hardware, such as a router or the start-up program. It doesn’t open from a link in a browser."},
      {t:"An installed app", why:"An installed app is downloaded onto the device and runs from its storage. Rania installed nothing."},
      {t:"A web app", ok:true, why:"A web app runs inside the browser and loads from a server. You just visit the address, and your work is often saved online."}
    ]},
    {id:"t1u1-cp04", lesson:"t1u1-l6", level:2, q:"Kwame edits videos on his laptop while it rests on a soft cushion. After about 15 minutes it gets very hot and suddenly becomes sluggish. What is the most likely explanation?", options:[
      {t:"His storage is filling up with the large video files he is working on", why:"A full drive gives “storage full” messages. The heat and the soft cushion point to a cooling problem instead."},
      {t:"The cushion blocks the vents, so the chip gets too hot and slows down", ok:true, why:"Processors turn electricity into heat. When a chip gets too hot, it slows down to protect itself. Keeping vents clear on a hard, flat surface helps."},
      {t:"His internet connection is too slow for video editing", why:"Editing a video already on the laptop happens on the device. The internet speed has nothing to do with this slowdown."},
      {t:"The laptop’s GPU has worn out and needs replacing", why:"Parts don’t usually fail after 15 minutes and then recover. The pattern (heat after a while on a cushion) points to blocked cooling."}
    ]},
    {id:"t1u1-cp05", lesson:"t1u1-l3", level:2, q:"Leilani’s camera has a **128 GB** memory card. Her high-quality photos average **25 MB** each. Using decimal units (1 GB = 1,000 MB), about how many photos fit?", options:[
      {t:"About 5", why:"This divides 128 by 25 without first turning 128 GB into 128,000 MB. A memory card holding five photos is not a sensible answer."},
      {t:"About 640", why:"This divides by 8 as if bits were involved. There is no speed in this question, so no ×8 or ÷8 is needed."},
      {t:"About 5,120", ok:true, why:"128 GB = 128,000 MB, and 128,000 ÷ 25 = 5,120. Real photos vary in size, so it is a rough count."},
      {t:"About 3,200,000", why:"This multiplies 128,000 by 25 instead of dividing. To find how many fit, divide the space by the size of one photo."}
    ]},
    {id:"t1u1-cp06", lesson:"t1u1-l1", level:2, q:"In a video call, Nadia can see and hear everyone, and they can see her. But nobody can hear her. Using the four jobs, where should she look first?", options:[
      {t:"Input: check her microphone is on, selected and allowed for the app", ok:true, why:"Her sound is not getting into the computer, so this is an input problem. The app also needs the operating system’s microphone permission."},
      {t:"Output: turn up her speaker volume", why:"She can hear the others, so her output works. The problem is her voice getting in, not sound coming out."},
      {t:"Storage: delete files to make room for the call", why:"A call doesn’t need free storage to send her voice. Nothing points to a storage problem."},
      {t:"Processing: her processor is too slow to send sound during a video call", why:"Her video and the others’ sound work fine, so the processor is coping. Only her voice is missing, which points to input."}
    ]},
    {id:"t1u1-cp07", lesson:"t1u1-l4", level:2, q:"Chen’s home Wi-Fi router shows a notice: “New firmware available.” What should he understand about this?", options:[
      {t:"Routers have no software, so the notice must be a scam", why:"A router is a computer with no screen. It runs firmware, and makers do release updates for it."},
      {t:"Installing it will raise his internet plan’s speed", why:"Firmware updates fix bugs and security holes. They can’t change the speed his provider sells him."},
      {t:"It is safe to unplug the router halfway through if the update is slow", why:"Interrupting a firmware update can leave a device unable to start. Keep it powered until the update finishes."},
      {t:"The router is a small computer; updates fix its bugs and security holes", ok:true, why:"Anything that runs software can have bugs and security risks. Installing the router’s firmware update, and keeping it powered during it, is a good habit."}
    ]},
    {id:"t1u1-cp08", lesson:"t1u1-l5", level:2, q:"Kofi’s laptop Wi-Fi kept dropping. In one evening he updated a driver, changed two network settings, reset his router and installed a new browser. It worked, but a week later the problem returns. What did his method cost him?", options:[
      {t:"Nothing; doing many fixes at once is the fastest way to solve problems", why:"It can feel faster, but when the problem comes back he has no idea which change mattered."},
      {t:"He can’t tell which change fixed it, so he can’t repeat the right fix later", ok:true, why:"Changing one thing at a time, and checking after each one, shows what actually fixed the problem, or what made it worse."},
      {t:"He should have deleted files to free up storage first", why:"Nothing here points to a storage problem. The issue with his method is that he changed many things at once."},
      {t:"He should have used a “driver updater” tool from a search ad", why:"Drivers should come from the maker’s official site, never from advertised updater tools. And the real problem was changing many things at once."}
    ]},
    {id:"t1u1-cp09", lesson:"t1u1-l8", level:3, q:"Elif must upload a **1.5 GB** video for a class. Her plan is **200 Mbps** download and **20 Mbps** upload. At best, about how long will the upload take? (1 GB = 1,000 MB)", options:[
      {t:"About 1 minute", why:"This uses the download speed. Sending a file uses the upload speed, which is much slower on her plan."},
      {t:"About 75 seconds", why:"This divides 1,500 MB by 20 without changing bytes to bits. Multiply by 8 first, because speeds are in megabits."},
      {t:"About 10 minutes", ok:true, why:"1.5 GB = 1,500 MB = 12,000 megabits. 12,000 ÷ 20 = 600 seconds, which is 10 minutes at best. Real life will be a little slower."},
      {t:"About 7.5 seconds", why:"This makes two mistakes: it uses the download speed and forgets the ×8 from bytes to bits."}
    ]},
    {id:"t1u1-cp10", lesson:"t1u1-l8", level:3, q:"Rosa’s external drive says **2 TB** on the box. Her Windows PC shows its total size as about **1.8 TB**. What total will her brother’s Mac most likely show for it?", options:[
      {t:"About 1.6 TB, because macOS also keeps a share of external drives", why:"The operating system’s share mostly reduces free space on the drive it runs from. It doesn’t shrink the total size of an external drive."},
      {t:"About 1.8 TB, because every computer counts the same bytes the same way", why:"The bytes are the same, but the counting isn’t. Windows divides by 1,024 at each step and still writes “TB”; current macOS divides by 1,000."},
      {t:"About 1.8 TB, but labeled “TiB” instead of “TB”", why:"Current macOS calculates in decimal, matching the box, so it shows about 2 TB. Honest binary names like “GiB” appear in some Linux tools and apps."},
      {t:"About 2 TB, because current macOS divides by 1,000 like the box", ok:true, why:"2,000,000,000,000 bytes ÷ 1,000⁴ = 2 TB on the Mac. Windows divides by 1,024⁴ instead (≈ 1.82) but still writes “TB”. Same bytes, different counting."}
    ]},
    {id:"t1u1-cp11", lesson:"t1u1-l10", level:3, q:"Yusuf’s phone camera says it can’t save photos, and an app update failed yesterday. A salesclerk says, “You need a new phone with more RAM.” What is the best response?", options:[
      {t:"Storage is full, not RAM: free space by removing unused apps or backed-up videos", ok:true, why:"Can’t save and failed updates are signs of full storage. RAM shortage makes a device slow with many things open. Freeing storage is the first-aid step."},
      {t:"Agree, because RAM is where the phone keeps photos and app updates", why:"RAM empties when the power goes off, so photos can’t live there. Photos are kept in storage."},
      {t:"Restart the phone, because restarting frees up room on its storage for new photos", why:"A restart clears RAM and finishes stuck tasks, but it doesn’t make room on a full drive."},
      {t:"Delete system files you don’t recognize, since they are the quickest space to free", why:"Never delete system files to make room. Remove things you recognize, such as unused apps or videos that are already backed up."}
    ]},
    {id:"t1u1-cp12", lesson:"t1u1-l7", level:3, q:"Ravi’s course needs a program that runs only on Windows. He compares a Chromebook (16 GB RAM, 512 GB SSD) with a Windows laptop (8 GB RAM, 256 GB SSD). Which one should he choose, and why?", options:[
      {t:"The Chromebook, because more RAM and storage always matter most", why:"Bigger numbers don’t help if the program can’t run at all. The operating system decides which apps you can use."},
      {t:"The Windows laptop, because its operating system can run the program", ok:true, why:"Check the operating system first. If the course needs a Windows program, that settles it, and 8 GB RAM with an SSD is fine for everyday study."},
      {t:"The Chromebook, because any Windows program can run inside the Chrome browser", why:"ChromeOS runs web apps, and many models run Android and Linux apps. It doesn’t run Windows programs just because it has a browser."},
      {t:"Either one, because the processor’s GHz is what decides which programs run", why:"GHz describes speed, not which programs a device can run. The operating system decides that."}
    ]},
  ],
  codex:[
    {id:"what-is-a-computer", title:"What a computer is", aka:["computer","input-process-output","IPO model"], tags:["hardware","basics"],
     summary:"A machine that takes input, processes it by following a program, stores it and produces output.",
     levels:{
       starter:[
         "A [[computer]] is a machine that follows instructions. You give it information (typing, tapping, speaking, taking a photo), it works on that information by following a program, it keeps things for later, and it shows or sends you a result.",
         "Think of a cook with a recipe. Ingredients come in, the cook follows the recipe, leftovers go in the fridge, and a dish comes out. A computer does the same four jobs: **input**, **processing**, **storage** and **output**.",
         "Computers are in many places besides desks: phones, tablets, smart TVs, game consoles, watches, cars, Wi-Fi routers and the servers that run websites. If it runs software, it is a computer, and it can have bugs and need updates.",
         {key:"Input → processing → output, with storage keeping things for later."}
       ],
       builder:[
         "The four jobs are the most useful lens for understanding and fixing any device:",
         {table:[["Job","Parts that do it"],["Input","Keyboard, touchscreen, microphone, camera, sensors, network"],["Processing","CPU and GPU, using RAM as working space"],["Storage","SSD, hard disk, flash storage, memory cards"],["Output","Screen, speakers, printer, vibration, network"]]},
         "What makes a computer different from a fixed machine is that it is **programmable**. Load a different program and the same hardware becomes a word processor, a map, a music player or a game. And it works on any kind of **data**, because text, images and sound are all turned into numbers (see {{bits-bytes}}).",
         "Some parts do two jobs: a touchscreen is input and output; a network connection carries data both ways. That is fine. The model describes what is happening, not which box a part belongs in.",
         "When something goes wrong, ask which job is failing. Keyboard does nothing? Input. “Storage full”? Storage. Sound but black screen? Output. Freezing under load? Processing and memory. That question alone points you to the right first fix (see {{device-first-aid}}).",
         "Two more terms you will see: a [[server]] is a computer that serves others over a network, and a [[motherboard]] is the board that wires the parts together. Both fit the same model: a server does input (requests), processing, storage and output (responses), just at a much larger scale."
       ],
       pro:[
         "Most computers today follow the **stored-program** design usually credited to John von Neumann’s 1945 report: instructions and data are both stored in the same memory, and the processor repeatedly **fetches** an instruction, **decodes** it and **executes** it. Programs are therefore just data that can be loaded, replaced or updated, which is what makes software updates and app stores possible.",
         "Real systems blur the simple four-box picture in a few ways:",
         {list:[
           "**Systems on a chip (SoCs)** in phones, tablets and many laptops combine CPU cores, GPU, memory controller and other processors on one chip, sometimes with RAM in the same package.",
           "**Embedded computers** inside appliances, cars and routers run fixed firmware with little or no user interface, yet they still process input and produce output, and still need security updates.",
           "**Client and server.** Much processing and storage now happens on servers in data centers. Your device is the client that sends requests and shows results. The “cloud” is this arrangement offered as a service.",
           "**Virtual machines** let one physical computer behave like several separate computers, each with its own operating system. Cloud providers rely on this heavily."
         ]},
         "For troubleshooting, professionals extend the four jobs with a fifth: **communication** (network). Many “the computer is broken” reports turn out to be a network problem between a perfectly working client and server."
       ]
     },
     related:["hardware-software","cpu","ram","storage-drives","operating-system"],
     read:[{book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”"},{book:"ics", where:"Chapter 5, Section 5.1 “Computer Systems Organization”"}],
     sources:[{t:"OpenStax Workplace Software and Skills, 1.2 Computer Hardware and Networks", url:"https://openstax.org/books/workplace-software-skills/pages/1-2-computer-hardware-and-networks"},{t:"OpenStax Introduction to Computer Science, 5.1 Computer Systems Organization", url:"https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization"}],
     checked:"2026-10"},

    {id:"hardware-software", title:"Hardware and software", aka:["hardware","software","firmware"], tags:["basics"],
     summary:"Hardware is the physical parts; software is the instructions; firmware is software built into hardware.",
     levels:{
       starter:[
         "[[hardware|Hardware]] is everything physical: the screen, keyboard, chips, battery, cables. [[software|Software]] is the instructions that tell the hardware what to do: the operating system, apps, games.",
         "A piano and sheet music make a good picture. The piano is hardware; the music is software. One piano can play thousands of pieces, and new music doesn’t need a new piano. That’s why a phone can gain new features through an update: the hardware stays the same, the software changes.",
         "In between sits [[firmware]]: software stored inside a piece of hardware to control it, such as the start-up program of a computer or the software inside a router or printer.",
         {tip:"Before blaming old hardware for slowness, check the software side: too many apps open, a stuck update, or something running in the background."}
       ],
       builder:[
         {table:[["","Hardware","Software"],["Nature","Physical parts","Instructions and data"],["Failure","Wears out, breaks, overheats","Bugs, crashes, corrupted files, malware"],["Fix","Repair or replace","Restart, update, reinstall"],["Copying","Each copy must be manufactured","Copies cost almost nothing"]]},
         "Software comes in layers. **System software** (the operating system, drivers, firmware) runs the machine. **Application software** (apps) does tasks for you. Apps rely on the operating system, which relies on drivers and firmware to reach the hardware (see {{operating-system}}).",
         "Why the distinction matters in practice:",
         {list:[
           "Many problems that look like hardware faults are software: a restart or update fixes them (see {{device-first-aid}}).",
           "Some limits really are hardware: you can’t download more RAM or a bigger battery. Knowing which is which saves money.",
           "Hardware stops getting software support eventually. When a maker ends updates for a device, the hardware may still work but becomes a security risk."
         ]},
         "Updates show the split clearly. A **software update** changes the instructions: new features, bug fixes, security fixes. It can be undone or replaced. A **hardware upgrade** (more RAM, a bigger drive) changes the machine itself and is often impossible on phones and thin laptops, where parts are soldered in place. When a device feels old, ask first whether a software fix (restart, update, removing unneeded apps) is enough."
       ],
       pro:[
         "The line between hardware and software is a design choice. The same function can be built into a chip (fast, efficient, fixed) or written as software (flexible, updatable). Video decoding, encryption and AI acceleration have all moved partly into dedicated hardware over the years, while things like modems moved partly into software.",
         "**Firmware** deserves more attention than it usually gets. A PC’s UEFI firmware initializes hardware and starts the operating system; Secure Boot uses it to check that the boot software is signed by a trusted party. Storage drives, network cards, keyboards and batteries contain their own firmware. Because firmware runs before and beneath the operating system, flaws in it can be hard to detect and hard to remove, which is why makers ship firmware updates and why interrupting one can leave a device unable to start.",
         "**Microcode** is a further layer inside the CPU itself; processor makers occasionally patch it through firmware or OS updates to fix bugs and security issues.",
         "For support work, the practical rule is to rule out software first: it is cheaper and faster to test. Restart, update, try another account or a clean boot, and only then suspect the hardware. Built-in diagnostics (many PC makers ship them, and Chromebooks have a Diagnostics app) can test hardware directly."
       ]
     },
     related:["what-is-a-computer","operating-system","installing-apps"],
     read:[{book:"wss", where:"Chapter 2, Section 2.1 “Software Basics”"}],
     sources:[{t:"OpenStax Workplace Software and Skills, 2.1 Software Basics", url:"https://openstax.org/books/workplace-software-skills/pages/2-1-software-basics"},{t:"OpenStax Introduction to Computer Science, 6.1 What Is an Operating System?", url:"https://openstax.org/books/introduction-computer-science/pages/6-1-what-is-an-operating-system"}],
     checked:"2026-10"},

    {id:"cpu", title:"The processor (CPU)", aka:["CPU","processor","central processing unit","cores","clock speed"], tags:["hardware"],
     summary:"The chip that carries out a program’s instructions; described by its cores and clock speed.",
     levels:{
       starter:[
         "The [[cpu|CPU]] (central processing unit), or processor, is the part of a computer that actually carries out instructions. If a computer were a kitchen, the CPU would be the cook, working through the recipe one tiny step at a time, billions of times a second.",
         "Two words appear on spec sheets. A [[core]] is one complete cook inside the chip; four cores can work on four things at once. [[clock-speed|Clock speed]], in gigahertz (GHz), is how many steps per second each core can take; 1 GHz is a billion.",
         {warn:"Don’t compare processors by GHz alone. A newer chip at a lower GHz can be faster than an older one at a higher GHz, because it does more work in each step."},
         "For documents, browsing and video calls, almost any current processor is enough. More RAM or an SSD often makes a bigger difference."
       ],
       builder:[
         "The CPU repeats a simple cycle: **fetch** the next instruction from memory, **decode** what it means, **execute** it (add, compare, move data, jump to another step), and move on. Everything from scrolling to video calls is built from these simple steps.",
         {list:[
           "**Cores.** Each core runs its own stream of instructions. More cores help when many things run at once or when software splits work up (video export, big spreadsheets). Many current chips mix **performance cores** for heavy work with **efficiency cores** for light tasks, to save battery.",
           "**Clock speed.** Shown as a base and a boost (“up to 4.5 GHz”). Chips speed up for short bursts and slow down when hot or on battery.",
           "**Cache.** A small, very fast memory on the chip that holds data the cores are likely to need next."
         ]},
         "In phones, tablets and many laptops, the CPU is part of a **system on a chip (SoC)** with the GPU and other processors. To compare processors, use the full model name and generation, and look at independent reviews or benchmark results for the tasks you care about.",
         "A CPU that is constantly near 100% (see {{task-manager}}) usually means one program is busy or stuck, not that the processor is too slow."
       ],
       pro:[
         "Performance is roughly **instructions per cycle × cycles per second × number of cores that the work can use**. Clock frequency stopped rising quickly in the mid-2000s, when power and heat limits (the end of Dennard scaling) made faster clocks impractical. Designers turned instead to more cores, wider cores that do more per cycle, bigger caches and specialized units.",
         "Things professionals keep in mind:",
         {list:[
           "**Amdahl’s law:** the part of a task that can’t be split up limits how much extra cores help. Many everyday apps use only a few cores.",
           "**Thermal and power limits:** thin laptops may run the same chip slower than thicker ones because they can’t remove heat as fast. Sustained performance can differ a lot from short-burst figures.",
           "**Instruction set architecture:** most PCs use x86-64 (Intel, AMD); phones, tablets, Apple-silicon Macs and some newer Windows laptops use Arm. Software must be built for the architecture, or translated, which is why app compatibility can differ between otherwise similar laptops.",
           "**Heterogeneous computing:** GPUs and neural processing units (NPUs) take over specific kinds of work, so the CPU is no longer the only processor that matters."
         ]},
         "Practical diagnostics: sustained 100% CPU from one process usually points to a busy or stuck program rather than a weak processor, while high temperatures with low clock speeds point to cooling problems (dust in fans, blocked vents)."
       ]
     },
     related:["ram","gpu","reading-specs","task-manager"],
     read:[{book:"ics", where:"Chapter 5, Section 5.6 “Processor Architectures”"}],
     sources:[{t:"OpenStax Introduction to Computer Science, 5.1 Computer Systems Organization", url:"https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization"},{t:"OpenStax Introduction to Computer Science, 5.6 Processor Architectures", url:"https://openstax.org/books/introduction-computer-science/pages/5-6-processor-architectures"}],
     checked:"2026-10"},

    {id:"ram", title:"Memory (RAM)", aka:["RAM","memory","random-access memory","working memory"], tags:["hardware"],
     summary:"Fast working memory that holds what is open right now and empties when the power goes off.",
     levels:{
       starter:[
         "[[ram|RAM]] (random-access memory) is a computer’s **working memory**. Whatever you have open right now (apps, browser tabs, the document you’re typing) is held in RAM so the processor can reach it instantly.",
         "Think of a countertop in a kitchen. The cook (the processor) works on the countertop, not inside the fridge. A bigger countertop lets you have more things out at once. When the kitchen closes (the power goes off) the countertop is cleared. RAM is the same: it **empties when the power goes off**. That is why you save your work: saving copies it to [[storage]].",
         {warn:"People often say “memory” when they mean storage. A phone’s “128 GB” is storage. RAM is usually a much smaller number."},
         "A quick test: if your device gets slow only when lots of things are open, and speeds up when you close some, RAM is the likely limit. If it complains it can’t save or update, storage is the limit."
       ],
       builder:[
         {table:[["","RAM","Storage"],["Holds","What is open now","Files, apps, operating system"],["Power off","Empties","Keeps everything"],["Speed","Very fast","Slower"],["Shortage symptom","Slow with many things open","Can’t save, install or update"]]},
         "When you open a file or app, it is copied from storage into RAM. The processor works on it there. When you save, the changes are written back to storage.",
         "If RAM fills up, the operating system moves less-used parts of memory out to storage (called **swap**, **paging** or a **page file**) and some systems compress memory. Things keep working, but more slowly, because storage is far slower than RAM. That is the main reason a device with too little RAM feels sluggish when you have many tabs and apps open.",
         "What to do when memory is the bottleneck (check with {{task-manager}}): close apps and tabs you aren’t using, restart to clear leftovers, and when buying, choose enough RAM, because in most phones and many laptops it is soldered on and can’t be upgraded.",
         "Phones manage RAM for you: when memory runs low, the system closes apps in the background without asking, which is why an app sometimes reloads when you switch back to it. On computers you are more in charge, so closing what you don’t need matters more."
       ],
       pro:[
         "Main memory in PCs and phones is **DRAM** (dynamic RAM), which stores each bit as a charge in a tiny capacitor that must be refreshed many times a second; that is why it is volatile. The CPU’s caches use faster, more expensive **SRAM**. Together with registers and storage they form the **memory hierarchy**: each level is bigger, slower and cheaper per byte than the one above, and caching exploits the fact that programs tend to reuse recently used data (locality).",
         {list:[
           "**Capacity is binary.** RAM is manufactured in powers of two, so “16 GB” of RAM is 16 GiB (see {{file-size-units}}).",
           "**Unified memory.** Many SoCs share one pool of RAM between CPU and GPU. Graphics then use part of the system RAM, which counts against what apps can use.",
           "**Memory pressure** is a better guide than “percentage used”. Modern operating systems deliberately fill spare RAM with cached data to speed things up, so high usage alone isn’t a problem. Heavy swapping and compression are the real signs of shortage (macOS Activity Monitor shows a Memory Pressure graph).",
           "**Memory leaks** are bugs where a program keeps claiming memory and never releases it. A restart (or restarting that app) clears them, which is one reason restarts help."
         ]}
       ]
     },
     related:["cpu","storage-drives","task-manager","file-size-units"],
     read:[{book:"ics", where:"Chapter 5, Section 5.5 “Memory Hierarchy”"}],
     sources:[{t:"OpenStax Introduction to Computer Science, 5.5 Memory Hierarchy", url:"https://openstax.org/books/introduction-computer-science/pages/5-5-memory-hierarchy"},{t:"OpenStax Introduction to Computer Science, 5.1 Computer Systems Organization", url:"https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization"}],
     checked:"2026-10"},

    {id:"storage-drives", title:"Storage drives: SSD and HDD", aka:["storage","SSD","HDD","hard drive","flash storage","eMMC","UFS"], tags:["hardware","storage"],
     summary:"Where files, apps and the operating system are kept when the power is off: fast flash SSDs or larger, cheaper spinning hard disks.",
     levels:{
       starter:[
         "[[storage|Storage]] is where a device keeps things permanently: your files, photos, apps and the operating system itself. Unlike RAM, it **keeps everything when the power is off**. In the kitchen picture, storage is the pantry and fridge.",
         "There are two main kinds of drive. A [[hdd|hard disk drive (HDD)]] stores data on spinning magnetic platters, read by a moving arm. An [[ssd|SSD]] (solid-state drive) stores data on flash memory chips with no moving parts, like a big, fast USB stick.",
         "SSDs are much faster, silent and tougher. Hard disks give more space for the money, so they are still popular for big backup drives.",
         {tip:"An SSD as the main drive makes the biggest single difference to how quickly a computer starts and opens apps."}
       ],
       builder:[
         {table:[["","SSD / flash","HDD"],["Technology","Flash memory chips","Spinning magnetic platters"],["Speed","Much faster, especially for many small files","Slower; must move the arm to each spot"],["Durability","No moving parts; handles bumps well","Sensitive to drops while running"],["Noise","Silent","Can hum or click"],["Cost per TB","Higher","Lower"]]},
         "On spec sheets you may see:",
         {list:[
           "**NVMe SSD:** a fast SSD that connects over the high-speed PCIe interface; common in current laptops.",
           "**SATA SSD:** an older, slower connection, still far faster than a hard disk.",
           "**eMMC** and **UFS:** flash storage soldered to the board, used in phones, tablets and low-cost laptops. eMMC in particular is slower than a proper SSD.",
           "**rpm** (5,400 or 7,200): the spinning speed of a hard disk. Higher is faster."
         ]},
         "Capacity on the box uses decimal units (1 GB = 1,000,000,000 bytes). Your system may show less, partly because of units and partly because the operating system takes a share (see {{file-size-units}}). Keep a comfortable amount free: a nearly full drive stops updates and slows the system.",
         "External storage works the same way: USB sticks and memory cards are flash; big external drives may be SSDs or hard disks. Whatever the type, a drive can fail without warning, so important files need a second copy somewhere else (Unit 2 covers backups)."
       ],
       pro:[
         "Flash memory stores charge in cells that wear out after a limited number of write cycles. SSD controllers spread writes evenly (**wear leveling**), keep spare cells, and use the **TRIM** command from the operating system to learn which blocks are free. For normal personal use, modern SSDs typically outlast the rest of the device, but the wear is real, and makers state endurance as total terabytes written (TBW).",
         {list:[
           "**Failure modes differ.** Hard disks often give warning signs (clicking, grinding, slowdowns, SMART warnings). SSDs more often fail suddenly. Either way, the defense is a backup, not a better drive.",
           "**Deleting is not erasing.** On a hard disk, deleted data can often be recovered until overwritten. On SSDs, TRIM and encryption make recovery harder, but before selling or recycling a device use the operating system’s full reset or the maker’s secure-erase method, ideally with encryption already on.",
           "**Formatted capacity.** The file system, a recovery partition and spare areas use some raw capacity. Apple notes that formatting uses some storage space and that the operating system uses more.",
           "**Speed figures.** Sequential speeds (MB/s for big files) look impressive in ads; random small-file performance matters more for how responsive a computer feels."
         ]},
         "Encryption (BitLocker or Device Encryption on Windows, FileVault on Mac, on by default on modern phones) protects a lost device’s data."
       ]
     },
     related:["ram","file-size-units","reading-specs","device-first-aid"],
     read:[{book:"ics", where:"Chapter 5, Section 5.5 “Memory Hierarchy”: “Storage Technologies”"}],
     sources:[{t:"OpenStax Introduction to Computer Science, 5.5 Memory Hierarchy", url:"https://openstax.org/books/introduction-computer-science/pages/5-5-memory-hierarchy"},{t:"Apple Support: How storage capacity is measured on Apple devices", url:"https://support.apple.com/102119"}],
     checked:"2026-10"},

    {id:"gpu", title:"Graphics processor (GPU)", aka:["GPU","graphics card","integrated graphics","dedicated graphics"], tags:["hardware"],
     summary:"A processor built to do many simple calculations at once: drawing the screen, video, games, editing and AI.",
     levels:{
       starter:[
         "The [[gpu|GPU]] (graphics processing unit) is a processor specialized in doing many simple calculations at the same time. Its first job was drawing pictures on the screen, which means working out the color of millions of pixels many times a second.",
         "If the CPU is one very clever cook, the GPU is a huge team of kitchen helpers all chopping at once. Each helper is simpler, but together they finish repetitive work fast.",
         "Most phones and laptops have an **integrated** GPU built into the main chip. That is fine for everyday work, video calls and streaming. A **dedicated** GPU (a separate chip or graphics card) adds power for gaming, 3D design, video editing and some AI work, but costs more, uses more power and makes more heat."
       ],
       builder:[
         "What GPUs do in everyday devices:",
         {list:[
           "**Draw the interface:** windows, animations, scrolling and multiple monitors.",
           "**Video:** dedicated video engines decode and encode formats such as H.264, HEVC and AV1, so video plays smoothly without draining the battery. Whether a device supports a format in hardware affects battery life during streaming.",
           "**Games and 3D:** rendering scenes in real time.",
           "**Editing:** photo filters and video effects.",
           "**AI and science:** training and running neural networks, which consist of huge numbers of similar calculations."
         ]},
         {table:[["","Integrated GPU","Dedicated GPU"],["Where","Inside the main chip","Separate chip or card"],["Memory","Shares system RAM","Has its own fast video memory (VRAM)"],["Good for","Everyday work, video, light editing","Gaming, 3D, heavy video, AI"],["Downsides","Less power","Cost, heat, battery life"]]},
         "For everyday study and work, an integrated GPU is enough. If a course or job needs a particular design, video or AI program, check its stated graphics requirements before buying.",
         "A quick sign of which you have: Windows Task Manager’s **Performance** tab names the graphics processor (on Macs with Apple silicon the GPU is part of the chip shown in **About This Mac**; Intel-based Macs list **Graphics** separately). Many laptops with a dedicated GPU list both an integrated and a dedicated one.",
         "For most learners the GPU is something to notice, not something to shop for."
       ],
       pro:[
         "Architecturally, a GPU has thousands of simple arithmetic units organized to run the same instruction across many data items at once (often called SIMD or SIMT). That suits **data-parallel** work: pixels, vertices, matrix multiplication. It is poor at branching, sequential logic, which stays on the CPU. This is an example of **heterogeneous computing**, where different processors handle the work they are best at.",
         {list:[
           "**VRAM** capacity often limits what a dedicated GPU can do (texture-heavy games, large AI models) more than its raw speed.",
           "**Unified memory** SoCs let CPU and GPU share one pool, which avoids copying but means graphics use system RAM.",
           "**Drivers matter.** GPU drivers are large and updated often; outdated drivers are a common cause of display glitches and game crashes. Get them through the operating system’s updates or the GPU maker’s official site.",
           "**NPUs** (neural processing units) are now appearing beside GPUs to run AI features efficiently on battery."
         ]},
         "Laptops with both an integrated and a dedicated GPU switch between them to save power; when a program uses the wrong one, the operating system’s graphics settings let you choose per app.",
         "When comparing GPUs, model names and independent benchmarks for the specific games or programs you use are far more useful than headline figures such as core counts, which aren’t comparable between makers."
       ]
     },
     related:["cpu","ram","reading-specs"],
     read:[{book:"ics", where:"Chapter 5, Section 5.6 “Processor Architectures”: “Heterogeneous Processor Architectures”"}],
     sources:[{t:"OpenStax Introduction to Computer Science, 5.6 Processor Architectures", url:"https://openstax.org/books/introduction-computer-science/pages/5-6-processor-architectures"}],
     checked:"2026-10"},

    {id:"ports-peripherals", title:"Ports, cables and peripherals", aka:["ports","USB","USB-C","USB-A","HDMI","Bluetooth","peripherals","Thunderbolt"], tags:["hardware"],
     summary:"The sockets and wireless links that connect a computer to keyboards, screens, drives and more, and why USB-C needs care.",
     levels:{
       starter:[
         "A [[port]] is a socket on a device where you plug something in. A [[peripheral]] is any extra device you connect: a mouse, keyboard, monitor, printer, headset or external drive.",
         "The ones you’ll meet most: [[usb|USB-A]] (flat rectangle that only fits one way), [[usb|USB-C]] (small oval that fits either way, used for charging, data and screens), [[hdmi|HDMI]] (for monitors and TVs), a headphone jack, and sometimes Ethernet for wired internet. Wireless links do the same job without a plug: [[bluetooth|Bluetooth]] for headphones, mice and watches; Wi-Fi for networks.",
         {warn:"USB-C is a shape, not a promise. Two USB-C ports or cables can look identical but differ in charging power, data speed and whether they carry a picture to a monitor."},
         "Before buying a cable, charger or adapter, check what your device’s ports support. The maker’s spec sheet or support page usually has a port diagram."
       ],
       builder:[
         {table:[["Connection","Typical use","Watch for"],["USB-A","Mice, keyboards, USB sticks","Older but still common; slower versions exist"],["USB-C","Charging, data, monitors, docks","Features depend on port, cable and device"],["Thunderbolt (USB-C shape)","Fast docks, displays, external drives","Lightning-bolt symbol; also works with ordinary USB-C devices"],["HDMI","Monitors, TVs, projectors","Cable version matters for very high resolutions"],["Bluetooth","Headphones, keyboards, mice","Needs pairing; short range"],["Ethernet","Wired network","Often more stable than Wi-Fi"]]},
         "When a USB-C connection doesn’t do what you expect, check three things: does the **port** support it (look for symbols next to it or the maker’s spec sheet), does the **cable** support it (many cheap cables are charge-only or slow), and does the **device** support it. Microsoft’s USB-C troubleshooting advice says the cable must support the same USB-C features as the connected device, and display output depends on “Alternate Modes” supported by the PC and the connected device.",
         "Adapters and docks can add ports, but buy from reputable makers: a poor charger or cable can damage a device or be a fire risk.",
         "Wireless peripherals need a little care too. Bluetooth devices must be **paired** once; if one stops connecting, turn Bluetooth off and on, or remove the device from the list and pair it again. Wireless keyboards and mice also run on batteries, so a dead battery is the first thing to check when one stops working."
       ],
       pro:[
         "USB names are confusing because the **connector** (Type-A, Type-C) and the **protocol** (USB 2.0, USB 3.x, USB4, with speeds from 480 Mbit/s up to tens of Gbit/s) are separate. A USB-C port might carry only USB 2.0 data, or USB4 with display and high-power charging. **USB Power Delivery** negotiates voltage and current between charger and device, which is why a high-wattage laptop charger can safely charge a phone.",
         {list:[
           "**Alternate Modes** let a USB-C port carry DisplayPort (and some other) signals. Without them, a USB-C port can’t drive a monitor directly.",
           "**Thunderbolt 3, 4 and 5** use the USB-C connector and add guaranteed features (such as minimum speed and display support). Apple’s port guide shows Thunderbolt, USB 4 and USB-C ports sharing the same shape.",
           "**Cable markings** (speed and wattage logos) help; unmarked cables are often the most limited kind.",
           "**Bluetooth** versions and codecs affect audio quality, range and battery. Pairing creates a trusted link between two devices; forget and re-pair to fix many connection glitches.",
           "**Security:** unknown USB sticks can carry malware, and some charging-station attacks have been demonstrated. Use your own charger and cable where possible."
         ]},
         "Docking stations turn one USB-C or Thunderbolt connection into many ports (power, monitors, Ethernet, USB-A). Compatibility depends on the laptop’s port capabilities, so check the dock maker’s compatibility list."
       ]
     },
     related:["reading-specs","what-is-a-computer"],
     sources:[{t:"Apple Support: Identify the ports on your Mac", url:"https://support.apple.com/109523"},{t:"Microsoft Support: Fix USB-C problems in Windows", url:"https://support.microsoft.com/en-au/windows/fix-usb-c-problems-in-windows-f4e0e529-74f5-cdae-3194-43743f30eed2"}],
     checked:"2026-10"},

    {id:"bits-bytes", title:"Bits, bytes and binary", aka:["bit","byte","binary","base 2"], tags:["data","units"],
     summary:"Computers store everything as bits (0 or 1); eight bits make a byte.",
     levels:{
       starter:[
         "Inside a computer, every piece of information is stored as rows of tiny switches that are either off or on. We write them as **0** and **1**. One of these is a [[bit]] (binary digit). This two-digit number system is called [[binary]].",
         "One bit can only say yes or no, but bits add up fast: every extra bit doubles the number of patterns. Eight bits make a [[byte]], which has 256 possible patterns: enough for one basic letter, digit or symbol.",
         "Everything you see on a computer is numbers in disguise. A letter has a numeric code, each pixel’s color is three numbers, and sound is a long list of numbers measuring the wave.",
         {warn:"Lowercase **b** = bits, uppercase **B** = bytes. Mb (megabits) and MB (megabytes) differ by a factor of 8."}
       ],
       builder:[
         "In decimal, each place is worth ten times the place to its right (1, 10, 100…). In binary, each place is worth twice as much: 1, 2, 4, 8, 16, 32, 64, 128.",
         {ex:"01000001 = 64 + 1 = 65. In common text encodings, 65 is the code for the capital letter A.\n1101 = 8 + 4 + 1 = 13.", label:"Reading binary", mono:true},
         {table:[["Bits","Patterns","Used for"],["1","2","on/off, yes/no"],["8 (1 byte)","256","one basic character"],["16","65,536","one sample of CD-quality sound"],["24","about 16.7 million","one pixel’s color (8 bits each for red, green, blue)"]]},
         "Text uses a standard called **Unicode** to give every character in the world’s writing systems a number. The web mostly stores those numbers using **UTF-8**, where basic Latin letters take 1 byte and other characters and emoji take 2 to 4 bytes.",
         "Sizes are measured in bytes (kilobytes, megabytes…; see {{file-size-units}}); speeds in bits per second.",
         "Why this matters to you: it explains why file sizes grow with quality. A photo with more pixels, more color depth or less compression needs more bytes; a longer or sharper video needs many more. Units of size and speed are all just ways of counting bits and bytes.",
         "Keep the lowercase-b and uppercase-B rule in mind and most unit mistakes disappear."
       ],
       pro:[
         "**n bits give 2ⁿ patterns.** That single rule explains a lot: 32-bit systems could address about 4 GiB of memory (2³²), IPv4 has about 4.3 billion addresses, and an 8-bit color channel has 256 levels.",
         {list:[
           "**Hexadecimal** (base 16, digits 0–9 and A–F) is a compact way to write binary: one hex digit is exactly 4 bits, so a byte is two hex digits (01000001 = 0x41). You’ll see hex in error codes such as 0x80070070, color codes like #FF8800, and MAC addresses.",
           "**Integers** are usually stored in two’s complement so the same circuits can add positive and negative numbers. **Real numbers** use floating point (IEEE 754), which is why some decimals, such as 0.1, can’t be stored exactly and spreadsheet results occasionally show tiny rounding errors.",
           "**Bits vs bytes in practice:** storage and memory are measured in bytes; network links and some audio and video bitrates in bits per second.",
           "**Compression** reduces the number of bits needed, losslessly (ZIP, PNG) or by discarding detail people barely notice (JPEG, MP3, most video)."
         ]},
         "Endianness, the order in which the bytes of a larger number are stored, is one more detail you will meet only in programming and file-format work.",
         "Checksums and hashes, used to verify downloads, are also just fixed-length strings of bits."
       ]
     },
     related:["file-size-units","what-is-a-computer"],
     read:[{book:"ics", where:"Chapter 5, Section 5.3 “Machine-Level Information Representation”"}],
     sources:[{t:"OpenStax Introduction to Computer Science, 5.3 Machine-Level Information Representation", url:"https://openstax.org/books/introduction-computer-science/pages/5-3-machine-level-information-representation"},{t:"NIST Reference on Constants, Units and Uncertainty: Prefixes for binary multiples", url:"https://www.physics.nist.gov/cgi-bin/cuu/Info/Units/binary.html"}],
     checked:"2026-10"},

    {id:"file-size-units", title:"File sizes and speeds: KB, MB, GB, GiB, Mbps", aka:["kilobyte","megabyte","gigabyte","terabyte","gibibyte","KiB","MiB","GiB","Mbps","MB/s"], tags:["data","units"],
     summary:"Decimal units (1,000) vs binary units (1,024), why drives look smaller, and how to convert Mbps to MB/s.",
     levels:{
       starter:[
         "File and drive sizes are measured in bytes, with prefixes for big numbers: a [[kilobyte]] (kB) is 1,000 bytes, a [[megabyte]] (MB) a million, a [[gigabyte]] (GB) a billion, a [[terabyte]] (TB) a trillion. Each step is ×1,000, just like meters and kilometers.",
         "Two traps catch almost everyone:",
         {list:[
           "**The “missing” space.** Windows measures in steps of 1,024 but still writes “GB”, so a 512 GB drive shows as about 476 GB. Nothing is missing; it’s a different ruler.",
           "**Bits vs bytes.** Internet speeds are sold in [[mbps|Mbps]] (megabits per second). Downloads show MB/s (megabytes). Divide Mbps by 8: 100 Mbps is at most 12.5 MB/s."
         ]},
         "Rule of thumb: **sizes** use bytes (B), **speeds** use bits (b). If the units don’t match, multiply or divide by 8 before comparing."
       ],
       builder:[
         {table:[["Decimal (SI)","Bytes","Binary (IEC)","Bytes"],["kB","1,000","KiB","1,024"],["MB","1,000,000","MiB","1,048,576"],["GB","1,000,000,000","GiB","1,073,741,824"],["TB","10¹²","TiB","1,099,511,627,776"]]},
         "Who uses which: drive makers and current Apple systems (macOS, iOS, iPadOS) use decimal. Windows calculates in binary units but labels them KB, MB and GB. Linux tools and apps vary; some show GiB explicitly. RAM sizes are counted in binary units.",
         {ex:"How many 4 MB photos fit in 64 GB?  64 × 1,000 = 64,000 MB; 64,000 ÷ 4 = 16,000.\nHow long does 5 GB take at 50 Mbps?  5,000 MB × 8 = 40,000 Mb; 40,000 ÷ 50 = 800 s ≈ 13 min 20 s.\nWhat does Windows show for 512 GB?  512,000,000,000 ÷ 1,073,741,824 ≈ 476.8.", label:"Three calculations", mono:true},
         "Method: put both sides in the same unit, convert bits↔bytes (×8 or ÷8) for speeds, divide, then sanity-check. Real downloads are slower than the best case because of Wi-Fi, shared connections, servers and network overhead.",
         "A useful cross-check for speeds: Mbps ÷ 8 ≈ MB/s, so 100 Mbps ≈ 12.5 MB/s, 300 Mbps ≈ 37.5 MB/s and 1,000 Mbps (1 Gbps) ≈ 125 MB/s. If a calculation gives an answer far from these, look for a missing ×8 or a GB that wasn’t converted to MB.",
         "When in doubt, state which convention you used."
       ],
       pro:[
         "The IEC introduced the binary prefixes kibi, mebi, gibi and tebi in December 1998 (published in 1999), and they are now part of the international standard IEC 80000-13. The SI prefixes kilo, mega and giga strictly mean powers of ten. The gap grows with size: about 2.4% at kilo, 7.4% at giga, 10% at tera, which is why the confusion became noticeable as drives grew.",
         {list:[
           "**Apple** says older systems (iOS 10 and earlier, OS X Leopard and earlier) reported binary values; current ones report decimal, matching packaging.",
           "**Lowercase k** is the correct SI symbol (kB); “KB” is common but informal. Some writers use KB to mean 1,024 bytes, which is exactly the ambiguity the IEC prefixes fix.",
           "**Network speeds** use decimal prefixes: 1 Gbit/s = 1,000,000,000 bits per second. Protocol overhead (headers, encryption, retransmissions) means usable throughput is a few percent lower even on a perfect link, and Wi-Fi adds more.",
           "**Size on disk** can exceed a file’s size because file systems allocate space in blocks (often 4 KiB); compression and cloud placeholders can make it smaller.",
           "**Mixed units in one tool** happen: a download manager might show MiB/s while the provider quotes Mbps. When precision matters, check the documentation."
         ]},
         "Precision rarely matters day to day; consistency does."
       ]
     },
     related:["bits-bytes","storage-drives","reading-specs"],
     sources:[{t:"NIST Reference on Constants, Units and Uncertainty: Prefixes for binary multiples", url:"https://www.physics.nist.gov/cgi-bin/cuu/Info/Units/binary.html"},{t:"Apple Support: How storage capacity is measured on Apple devices", url:"https://support.apple.com/102119"}],
     checked:"2026-10"},

    {id:"operating-system", title:"Operating systems", aka:["OS","Windows","macOS","ChromeOS","Linux","iOS","iPadOS","Android","drivers","firmware"], tags:["software"],
     summary:"The main program that runs a device: it manages hardware, runs apps, keeps files and users in order, and protects the system.",
     levels:{
       starter:[
         "The [[operating-system|operating system (OS)]] is the main program on a device. It starts when you turn the device on and runs everything else. Picture a hotel manager: apps are the guests, the hardware is the building, and the manager hands out rooms, keeps guests apart, keeps the records and calls the technicians.",
         "The main ones are **Windows** (PCs from many makers), **macOS** (Macs), **ChromeOS** (Chromebooks), **Linux** (servers and some PCs), **iOS and iPadOS** (iPhone, iPad) and **Android** (phones and tablets from many makers).",
         "Apps are written for particular operating systems, so “Does it run on my system?” is the first question when choosing software.",
         "The OS also handles updates. Security fixes for the OS are among the most important updates you can install, which is why Lesson 10 and Unit 3 come back to them."
       ],
       builder:[
         "The operating system’s main jobs:",
         {list:[
           "**Hardware:** uses [[driver|drivers]] to talk to each device, so apps don’t need to know the details of every printer or camera.",
           "**Processes and memory:** switches the processor between programs many times a second and gives each its own protected share of RAM.",
           "**Files:** organizes storage into files and folders, with names, permissions and search.",
           "**Users:** separate accounts, sign-in, and rights (see {{user-accounts}}).",
           "**Security:** permissions, app isolation, built-in protection and security updates.",
           "**Interface:** the desktop or home screen, windows, notifications and settings."
         ]},
         "Underneath sits [[firmware]], which starts the hardware and loads the OS (on PCs called UEFI or BIOS). The process of starting up is called [[boot|booting]].",
         "Each OS gets regular updates, and makers stop supporting old versions eventually. An unsupported OS no longer gets security fixes, so check how long your device will be supported.",
         "Day to day, you meet the OS when you change settings, manage files, install or remove apps, connect a new device, sign in, or install updates. If a problem appears in every app (no sound anywhere, no internet anywhere), suspect an OS setting, a driver or the hardware; if it appears in one app only, suspect that app.",
         "Learning where your OS keeps its main settings pays off quickly."
       ],
       pro:[
         "The core of an OS is the **kernel**, which runs with full hardware privileges. Apps run in a restricted **user mode** and must ask the kernel (through system calls) to open files, use the network or reach devices. This separation is what lets the OS stop one app from crashing or spying on another. Windows uses the NT kernel; macOS and iOS share Apple’s XNU kernel; Android and ChromeOS build on the Linux kernel.",
         {list:[
           "**Scheduling:** the kernel decides which thread runs on which core and for how long, balancing responsiveness, throughput and battery.",
           "**Virtual memory:** each process sees its own address space; the kernel maps it onto physical RAM and, when needed, onto storage (paging).",
           "**Drivers** often run with kernel privileges, so a faulty driver can crash the whole system. That is why driver updates come through vetted channels.",
           "**Sandboxing:** mobile systems (and increasingly desktop ones) confine each app to its own data and require explicit permission for sensors and personal data.",
           "**Boot chain:** firmware → boot loader → kernel → system services → sign-in. Secure Boot and similar mechanisms check each stage’s signature."
         ]},
         "Mobile operating systems are tightly controlled by their makers, which simplifies security but limits what you can change. Desktop operating systems allow more freedom, and more risk."
       ]
     },
     related:["hardware-software","installing-apps","user-accounts","task-manager"],
     read:[{book:"ics", where:"Chapter 6, Section 6.1 “What Is an Operating System?”"},{book:"wss", where:"Chapter 1, Section 1.2 “Computer Hardware and Networks”: “Operating Systems”"}],
     sources:[{t:"OpenStax Introduction to Computer Science, 6.1 What Is an Operating System?", url:"https://openstax.org/books/introduction-computer-science/pages/6-1-what-is-an-operating-system"},{t:"OpenStax Workplace Software and Skills, 1.2 Computer Hardware and Networks", url:"https://openstax.org/books/workplace-software-skills/pages/1-2-computer-hardware-and-networks"}],
     checked:"2026-10"},

    {id:"installing-apps", title:"Installing apps safely", aka:["app store","apps","web apps","downloads","sideloading"], tags:["software","security"],
     summary:"Get apps from official stores or developers’ official sites, read prompts and permissions, and remove what you don’t use.",
     levels:{
       starter:[
         "An [[app]] is a program that does a task for you. You can **install** apps onto your device, or use [[web-app|web apps]] that run in your browser with nothing to install.",
         "The safest places to get installed apps are your system’s official [[app-store|app store]] (the Microsoft Store, Apple’s App Store, Google Play) or the developer’s **official website**. Avoid “free download” ads, look-alike sites, files sent in chats, and “cracked” paid software: these are common ways to spread [[malware]].",
         "When an app asks for permission to use your camera, location or contacts, ask: **does it need this to do its job?** If not, say no.",
         {tip:"Uninstall apps you no longer use. Fewer apps means fewer updates and fewer risks."},
         "If an app’s source is unclear, don’t install it: ask someone you trust or look for an alternative in the official store."
       ],
       builder:[
         {ol:[
           "**Check compatibility:** the app supports your OS and version.",
           "**Find the official source:** the store, or the developer’s site reached by typing its address.",
           "**Check the listing:** developer name, recent reviews, download count, permissions requested. Fake look-alike apps do appear even in official stores.",
           "**Install,** answering an administrator prompt only for an install you started.",
           "**Review permissions** after installing, choosing “while using the app” or “selected photos only” where offered, and keep updates on."
         ]},
         "Built-in protections help: macOS lets you choose in **System Settings → Privacy & Security** whether apps may come from the App Store only or also from developers identified by Apple, and Apple notarizes apps it has checked for malicious software. Android requires you to grant a special “install unknown apps” permission before installing from outside Google Play, and Google Play Protect scans apps. Windows warns about unrecognized downloads with Microsoft Defender SmartScreen.",
         "Installed apps vs web apps: installed apps work offline and use the hardware fully; web apps need no installation, update themselves on the server and work across systems, but usually need a connection.",
         "Keep installed apps up to date: most stores update apps automatically, and many desktop apps have an update option in their settings or Help menu. An app that is no longer updated by its developer is a reason to look for a maintained alternative."
       ],
       pro:[
         "App stores add several layers: developer identity verification, automated and human review, code signing (so tampering is detectable), and the ability to remove a malicious app from sale and sometimes from devices. None is perfect; malicious apps occasionally pass review, often by adding harmful behavior in a later update or by imitating a popular app.",
         {list:[
           "**Code signing** ties software to a developer certificate. Windows shows the verified publisher in its administrator prompt; an “Unknown publisher” is a reason to pause.",
           "**Sideloading** (installing outside the store) bypasses review. It has legitimate uses (open-source apps, workplace apps) but needs a trusted source; some regions now require platforms to allow alternative stores.",
           "**Package managers** (winget on Windows, Homebrew on macOS, apt or dnf on Linux) install from curated repositories and are common among professionals.",
           "**Permissions** are increasingly granular: one-time access, approximate location, selected photos, and automatic reset of permissions for unused apps (Google Play Protect does this on some Android versions).",
           "**Bundleware:** some free installers include extra offers. Choose “custom” install and uncheck extras, or prefer the store version."
         ]},
         "Unit 3 covers {{app-permissions}} and malware in depth.",
         "In workplaces, IT teams often restrict installs to an approved catalog, which is the same principle applied at scale."
       ]
     },
     related:["operating-system","user-accounts","hardware-software"],
     sources:[{t:"Apple Support: Safely open apps on your Mac", url:"https://support.apple.com/en-us/102445"},{t:"Google Play Help: Use Google Play Protect to help keep your apps safe & your data private", url:"https://support.google.com/googleplay/answer/2812853"},{t:"OpenStax Workplace Software and Skills, 2.1 Software Basics", url:"https://openstax.org/books/workplace-software-skills/pages/2-1-software-basics"}],
     checked:"2026-10"},

    {id:"reading-specs", title:"Reading a spec sheet", aka:["specifications","specs","buying a laptop","choosing a device"], tags:["hardware","buying"],
     summary:"How to read the list of parts on a device listing and decide what matters for your own work.",
     levels:{
       starter:[
         "A [[spec-sheet|spec sheet]] lists a device’s parts: processor, memory, storage, screen, ports, battery, operating system. It looks technical, but a few lines matter most for everyday study and work:",
         {ol:["**Operating system:** does it run the apps you need?","**RAM:** more lets you keep more open at once.","**Storage:** an SSD, with room to spare.","**Ports:** can you plug in what you already own?"]},
         "The processor’s GHz is rarely the deciding number for everyday use. And “meets the minimum requirements” is not the same as comfortable.",
         "A worked approach: list what you will actually do (documents, video calls, photo editing), look up what those programs recommend, and only then compare listings. Read independent reviews for battery, screen and keyboard, which spec sheets describe poorly.",
         {tip:"Think about the next few years as well as today. RAM and storage that feel generous now will feel normal later, and many devices can’t be upgraded."}
       ],
       builder:[
         {ex:"Processor:  8-core, up to 4.4 GHz        → fine for everyday work\nMemory:     16 GB RAM                    → room for many tabs + video calls\nStorage:    512 GB NVMe SSD              → fast, space to grow\nGraphics:   Integrated                   → fine unless you game or edit video\nPorts:      2 × USB-C (charging + display), USB-A, HDMI\nBattery:    up to 12 h (maker’s claim)  → expect less in real use", label:"Annotated spec sheet", mono:true},
         "A checklist:",
         {list:[
           "**Requirements of your software:** look up the recommended (not minimum) requirements for the apps your course or job uses.",
           "**RAM and storage can’t always be upgraded.** In phones and many laptops they are soldered on, so buy enough now.",
           "**Minimums are minimums.** Microsoft lists 4 GB of RAM and 64 GB of storage as Windows 11 minimums and notes that updates may need more storage over time. A laptop that only just meets them will feel cramped.",
           "**Ports and adapters:** count what you need to plug in at once.",
           "**Support period:** check how long the maker promises operating system and security updates.",
           "**Independent reviews** for battery life, screen quality, keyboard and noise."
         ]},
         "For phones and tablets, the same logic applies: storage size (it can’t be added later on many models), how long the maker promises software updates, battery life in independent tests, and camera or screen quality if they matter to you. RAM is less visible but affects how many apps stay open in the background."
       ],
       pro:[
         "Spec sheets are written to sell, so read them critically:",
         {list:[
           "**“Up to” figures** (clock speed, battery life, internet speed) are best cases under ideal conditions.",
           "**Processor names** encode generation and class; compare like with like using independent benchmarks for the workloads you care about (office, browser, video export, compiling).",
           "**Storage type** matters as much as size: eMMC is much slower than NVMe SSD. Some listings say “SSD” for any flash storage.",
           "**RAM configuration:** dual-channel memory performs better than single-channel, especially with integrated graphics. Listings rarely say which.",
           "**Display:** resolution, brightness (nits), color coverage and refresh rate affect comfort more than many processor upgrades.",
           "**Ports:** “USB-C” may or may not include display output or charging; look for Thunderbolt or DisplayPort symbols or detailed port tables.",
           "**Total cost:** add adapters, a case, extended warranty and software subscriptions."
         ]},
         "For organizations, standardizing on a few models simplifies support, spare parts and security management. For individuals, the most common regret is too little RAM or storage, not too slow a processor.",
         "Second-hand and refurbished devices can be good value, but check the remaining update support period first and whether the battery has been replaced or tested.",
         "Return policies matter too: test a new device early and return it if it doesn’t suit you."
       ]
     },
     related:["cpu","ram","storage-drives","ports-peripherals","file-size-units"],
     sources:[{t:"Microsoft Learn: Windows 11 requirements", url:"https://learn.microsoft.com/windows/whats-new/windows-11-requirements"},{t:"Apple Support: Identify the ports on your Mac", url:"https://support.apple.com/109523"}],
     checked:"2026-10"},

    {id:"device-first-aid", title:"Device first aid", aka:["troubleshooting","restart","fast startup","updates","free up storage","error messages"], tags:["troubleshooting"],
     summary:"A safe routine for common problems: restart, update, free storage, check resources, describe the problem, and know when to stop.",
     levels:{
       starter:[
         "Most device problems are small and temporary. A calm routine fixes many of them:",
         {ol:["Save your work and note any message on screen.","Close and reopen the app.","[[restart|Restart]] the device.","Check for updates.","Check you have free storage.","See what is using the device ({{task-manager}}).","Search the exact error message, or ask for help."]},
         "Change one thing at a time and check whether it helped.",
         {warn:"Stop and get help right away if there’s smoke, a burning smell, a swollen battery, liquid damage, or a message demanding payment to unlock your files."},
         "Most of these steps take less than five minutes, and none of them risks your files. Save anything risky (resets, repairs, deleting system files) for when you have a backup and proper guidance."
       ],
       builder:[
         "**Why restart works:** it empties RAM, ends stuck programs, reloads drivers and finishes pending updates, giving a clean start.",
         "**Windows Fast Startup:** with [[fast-startup|Fast Startup]] on (the default on many PCs), Shut down saves the Windows kernel session to storage like hibernation, so some stuck states survive. Microsoft states that Restart performs a full boot cycle and that Fast Startup doesn’t apply to it. On Windows, choose **Restart** to fix problems.",
         {table:[["Task","Windows","Mac"],["Restart","Start → Power → Restart","Apple menu → Restart"],["Updates","Settings → Windows Update","System Settings → General → Software Update"],["Storage","Settings → System → Storage","System Settings → General → Storage"],["Resources","Task Manager (Ctrl + Shift + Esc)","Activity Monitor"]]},
         "On Chromebooks: **Settings → About ChromeOS → Check for updates**; storage in **Settings → System preferences → Storage management**. On phones: updates and storage are in Settings (iPhone: **General**; Android: varies by maker; use the Settings search).",
         "**Describe the problem:** device and system, what you did, what you expected, what happened, the exact message, when it started, what you’ve tried. Search the exact error in quotation marks with your system name, and prefer official support sites.",
         "**What to do with a frozen app:** wait a minute, then close it normally; if that fails, end it with Task Manager (Windows) or Force Quit (Mac: [[kbd:Option]] + [[kbd:Cmd]] + [[kbd:Esc]]). Unsaved work in that app is lost, so give it a chance first. On a phone: iPhone, swipe up from the bottom, pause, then swipe the app’s card up; Android, open the app switcher and swipe the card up, or use **Settings → Apps → Force stop**; Chromebook, Task Manager (**Search + Esc**) → **End process**.",
         "**When the whole screen is frozen,** force a restart. iPhone: press and release volume up, then volume down, then hold the side button until the Apple logo appears. Android: hold the power button until it restarts (Google says up to about a minute); Samsung: side key and volume down together. Mac: hold the power button up to 10 seconds. Windows PC or Chromebook: hold the power button until it turns off, then press it again. Unsaved work is lost."
       ],
       pro:[
         "Professional troubleshooting follows a cycle: identify the problem (and its scope), form a theory of probable cause, test it, plan and apply a fix, verify full functionality, and document what you found. The first-aid routine is the simple, safe end of that cycle.",
         {list:[
           "**Reproduce and isolate:** does it happen in another app, another account, another network, safe mode? Each answer halves the search space.",
           "**Logs and diagnostics:** Windows Event Viewer and Reliability Monitor, macOS Console, and Chromebook Diagnostics show what failed and when.",
           "**Full shutdown on Windows** without Fast Startup: Microsoft documents `shutdown /s /t 0` as a full shutdown, useful when you need a complete power-off rather than a restart.",
           "**Error codes:** hexadecimal codes such as 0x8007xxxx often wrap a standard Windows error number; searching the exact code with the product name finds the vendor’s documentation.",
           "**Scams:** Microsoft says its error and warning messages never include a phone number and that it doesn’t make unsolicited support calls. Never grant remote access to someone who contacted you first.",
           "**Data first:** before resets, repairs or drive replacements, confirm a working backup exists. A fix that loses data isn’t a fix."
         ]},
         "Know your escalation path in advance: who supports this device (the maker, a shop, a workplace IT team), where to find the warranty details, and where your backups are."
       ]
     },
     related:["task-manager","storage-drives","ram","operating-system"],
     sources:[{t:"Microsoft Learn: Fast Startup causes hibernation or shutdown to fail", url:"https://learn.microsoft.com/en-us/troubleshoot/windows-client/setup-upgrade-and-drivers/fast-startup-causes-system-hibernation-shutdown-fail"},{t:"Microsoft Support: Avoid tech support scams", url:"https://support.microsoft.com/en-US/security/avoid-tech-support-scams"},{t:"Chromebook Help: Fix hardware and system problems", url:"https://support.google.com/chromebook/answer/6309225"}],
     checked:"2026-10"},

    {id:"task-manager", title:"Task Manager and Activity Monitor", aka:["Task Manager","Activity Monitor","resource monitor","end task","force quit"], tags:["troubleshooting","software"],
     summary:"Built-in tools that show which apps are using the processor, memory, disk, network and battery, and let you close a frozen app.",
     levels:{
       starter:[
         "When a device is slow, hot, noisy or losing battery fast, look before you guess. Every system has a tool that shows what is running and how much it uses.",
         {table:[["Device","Tool"],["Windows","[[task-manager|Task Manager]]: [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:Esc]]"],["Mac","Activity Monitor (search for it with [[kbd:Cmd]] + [[kbd:Space]])"],["Chromebook","Task Manager ([[kbd:Search]] + [[kbd:Esc]], on some models [[kbd:Shift]] + [[kbd:Esc]], or Chrome’s **⋮ → More tools → Task manager**)"],["Phones","Settings → Battery, and the Storage screen"]]},
         "Sort by CPU or Memory to see the biggest users. If one app is frozen, you can end it from here (Windows: **End task**; Mac: **Force Quit**). Only end apps you recognize.",
         "Tip: on phones, the Battery screen is the most useful “what’s using my device” view. An app you rarely open that uses lots of battery deserves a closer look at its permissions and background activity."
       ],
       builder:[
         "What the columns mean:",
         {list:[
           "**CPU:** how much processor time each app uses. A single app stuck near the top for a long time is a likely culprit.",
           "**Memory:** how much RAM each app holds. If total memory is near full, close apps or tabs.",
           "**Disk:** how busy storage is. Constant 100% disk on a hard-disk PC explains a lot of slowness.",
           "**Network:** data sent and received; useful when the internet feels slow.",
           "**Energy / battery:** which apps cost the most battery."
         ]},
         "Windows Task Manager also has **Performance** (live graphs, including total RAM and how many cores) and **Startup apps** (programs that launch at sign-in; turning off unneeded ones speeds up start-up). On a Mac, Activity Monitor has CPU, Memory, Energy, Disk and Network tabs; the Memory tab’s **Memory Pressure** graph is a better guide than raw usage. On a Chromebook, the browser’s **⋮ → More tools → Task manager** shows tabs, extensions and apps.",
         {warn:"Long lists of system processes are normal. Ending unknown system processes can crash the device; restarting is the safer fix."},
         "Look for patterns rather than single snapshots: an app that is briefly busy is normal; one that stays at the top for many minutes while you aren’t using it is worth closing, updating or uninstalling."
       ],
       pro:[
         "A **process** is a running instance of a program; one app may run many processes (browsers give each tab or site its own for stability and security). Threads within a process run on the CPU’s cores.",
         {list:[
           "**CPU % semantics:** Windows shows a share of the whole processor; macOS Activity Monitor shows per-core percentages, so one process can exceed 100% on a multi-core Mac.",
           "**Memory figures** vary: working set, private bytes, compressed memory and cached files are all counted differently. High usage is normal because the OS caches aggressively; sustained swapping or memory pressure is the real signal.",
           "**Deeper tools:** Windows Resource Monitor and Performance Monitor, Reliability Monitor for crash history, and Microsoft’s Sysinternals Process Explorer; macOS `top` and Console; Linux `top`, `htop` and `free`.",
           "**Suspicious processes:** a name you don’t recognize using lots of CPU could be legitimate (indexing, updates, antivirus scans) or malicious. Look up the exact name and file location on official sources before acting, and run a security scan rather than deleting files by hand."
         ]},
         "Background activity after an update is normal. Operating systems often index files, optimize apps and scan for malware for a while after a big update, using noticeable CPU and disk until they finish."
       ]
     },
     related:["device-first-aid","ram","cpu","operating-system"],
     sources:[{t:"Apple Support: View information about Mac processes in Activity Monitor", url:"https://support.apple.com/guide/activity-monitor/view-information-about-processes-actmntr1001/mac"},{t:"Chromebook Help: Fix hardware and system problems", url:"https://support.google.com/chromebook/answer/6309225"}],
     checked:"2026-10"},

    {id:"user-accounts", title:"User accounts and administrator rights", aka:["standard account","administrator","admin","UAC","least privilege"], tags:["software","security"],
     summary:"Each person gets their own account; use a standard account for daily work and an administrator account only for system changes.",
     levels:{
       starter:[
         "A [[user-account|user account]] is your identity on a device: your sign-in, files and settings. On shared computers each person should have their own.",
         "Windows and macOS have two main types. A **standard** account can do everyday work. An [[admin-account|administrator]] account can also install software for everyone, change security settings and manage other accounts.",
         "Microsoft, the US agency CISA and the Australian Signals Directorate all advise using a **standard account for day-to-day work**. If something harmful runs while you’re signed in, it gets only a standard account’s limited powers, and system changes trigger a password prompt that gives you a chance to stop.",
         {warn:"Don’t switch your only administrator account to standard. Create a second administrator account first."},
         "Setting this up takes about ten minutes and is one of the simplest security improvements you can make."
       ],
       builder:[
         "Setting it up on Windows 11: open **Settings → Accounts → Other users**, add an account, then use **Change account type** to make it an Administrator. Sign in to it to confirm it works, then change your everyday account to Standard. On a Mac: **System Settings → Users & Groups**, where each account shows Admin or Standard.",
         "What changes in daily life:",
         {list:[
           "Most apps, browsing, email and documents work exactly the same.",
           "Installing software for all users, changing security settings or system files asks for an administrator name and password.",
           "An unexpected prompt becomes a warning sign: if you didn’t start an install or change, say no."
         ]},
         "A standard account is not a complete shield. Malware running as you can still reach your own files, so backups (Unit 2) and updates (Unit 3) are still essential.",
         "Chromebooks and phones work differently: Chromebooks have an owner account and no everyday admin rights; phones have one owner and isolate apps from each other, so the same principle appears as app permissions.",
         "Shared family computers benefit most: give each person a standard account of their own, and keep one administrator account (with a strong password) for the person who manages the machine.",
         "It costs nothing and changes very little day to day."
       ],
       pro:[
         "This is the **principle of least privilege**: every user and program should have only the rights it needs. It appears in security frameworks such as NIST SP 800-53 (access control) and in national guidance for home and business users.",
         {list:[
           "**User Account Control (UAC)** on Windows: even administrators run most programs with standard rights; elevation requires consent (for admins) or credentials (for standard users). Elevation prompts show the verified publisher when the program is signed.",
           "**Separate admin accounts** in organizations: IT staff use a normal account for email and browsing and a separate privileged account only for administration, because email and the web are the main ways attacks arrive.",
           "**Managed devices:** work and school devices are often enrolled in device management (such as Microsoft Intune or Google Admin), which controls who has administrator rights.",
           "**macOS and Linux** use `sudo` or an authorization dialog to grant temporary administrator rights for one action."
         ]},
         "Account hygiene also means removing accounts that are no longer needed, giving each person their own sign-in instead of sharing one, and protecting administrator accounts with strong, unique passwords.",
         "Remember that rights apply to programs too: anything you run inherits your account’s permissions, which is the core reason this principle protects you."
       ]
     },
     related:["operating-system","installing-apps"],
     sources:[{t:"Microsoft Support: Manage user accounts in Windows", url:"https://support.microsoft.com/en-us/accounts-billing/manage/how-to-determine-your-user-account-type-in-windows"},{t:"CISA: Implement User Account Control to Protect Your Personal Computer", url:"https://cisa.gov/resources-tools/training/implement-user-account-control-protect-your-personal-computer"},{t:"Australian Cyber Security Centre: Managing user accounts", url:"https://www.cyber.gov.au/protect-yourself/securing-your-devices/how-secure-your-device/managing-user-accounts"}],
     checked:"2026-10"}
  ],
  terms:[
    {id:"browser-tab", term:"tab (browser tab)", def:"One open web page inside a web browser. You can have many tabs open at once and switch between them; each one uses some of the device’s working memory (RAM)."},
    {id:"pixel", term:"pixel", def:"One dot of a picture or screen. A screen listed as 1920 × 1200 has 1920 pixels across and 1200 down."},
    {id:"sleep-mode", term:"sleep", def:"A low-power state: the screen turns off and work pauses, but open apps stay in RAM so the device wakes in a second. Closing a laptop lid usually means sleep."},
    {id:"hibernate", term:"hibernate", def:"On some Windows PCs, saving everything that is open to storage and then turning off, so the next start brings your work back where you left it."},
    {id:"force-restart", term:"force restart", def:"Restarting a frozen device with its buttons when the screen doesn’t respond, for example volume up, volume down, then hold the side button on an iPhone. Unsaved work is lost.", codex:"device-first-aid"},
    {id:"computer", term:"computer", def:"A machine that takes **input**, **processes** it by following a program, **stores** it and produces **output**. Phones, tablets, smart TVs, routers and servers are all computers.", codex:"what-is-a-computer"},
    {id:"hardware", term:"hardware", def:"The physical parts of a computer that you could touch: chips, screen, keyboard, battery, cables.", codex:"hardware-software"},
    {id:"software", term:"software", def:"The instructions (programs) and data that tell hardware what to do, such as the operating system and apps.", codex:"hardware-software"},
    {id:"input", term:"input", def:"Information going **into** a computer, for example from a keyboard, touchscreen, microphone, camera or sensor.", codex:"what-is-a-computer"},
    {id:"output", term:"output", def:"Information coming **out** of a computer to you or another device, for example on a screen, through speakers or on a printer.", codex:"what-is-a-computer"},
    {id:"cpu", term:"CPU (processor)", def:"The central processing unit: the chip that carries out a program’s instructions, step by step, billions of times a second.", codex:"cpu"},
    {id:"core", term:"core", def:"One complete processing unit inside a CPU. A 4-core processor can work on four streams of instructions at once.", codex:"cpu"},
    {id:"clock-speed", term:"clock speed", def:"How many steps per second a processor core can take, in gigahertz (GHz). 1 GHz is one billion cycles per second. Not a reliable way to compare different processors on its own.", codex:"cpu"},
    {id:"system-on-chip", term:"system on a chip (SoC)", def:"A single chip that combines the CPU, graphics processor and other parts. Used in phones, tablets and many laptops.", codex:"cpu"},
    {id:"ram", term:"RAM (memory)", def:"Random-access memory: fast working memory that holds what is open right now. It empties when the power goes off.", codex:"ram"},
    {id:"storage", term:"storage", def:"Where a device keeps files, apps and the operating system permanently, even with the power off, such as an SSD or hard disk.", codex:"storage-drives"},
    {id:"ssd", term:"SSD", def:"Solid-state drive: storage that uses flash memory chips with no moving parts. Much faster and tougher than a hard disk.", codex:"storage-drives"},
    {id:"hdd", term:"HDD (hard disk drive)", def:"Storage that keeps data on spinning magnetic platters read by a moving arm. Slower than an SSD but cheaper per terabyte.", codex:"storage-drives"},
    {id:"gpu", term:"GPU", def:"Graphics processing unit: a processor that does many simple calculations at once, used for the display, video, games, editing and AI.", codex:"gpu"},
    {id:"motherboard", term:"motherboard", def:"The main circuit board that connects the processor, memory, storage, ports and other parts. Also called the main board or logic board.", codex:"what-is-a-computer"},
    {id:"port", term:"port", def:"A socket on a device where you plug in a cable, such as USB-C, USB-A or HDMI.", codex:"ports-peripherals"},
    {id:"peripheral", term:"peripheral", def:"An extra device you connect to a computer, such as a mouse, keyboard, monitor, printer or external drive.", codex:"ports-peripherals"},
    {id:"usb", term:"USB (USB-A, USB-C)", def:"Universal Serial Bus: the most common way to connect devices. USB-A is the flat rectangle; USB-C is the small reversible oval whose features (charging, data speed, video) vary by port and cable.", codex:"ports-peripherals"},
    {id:"hdmi", term:"HDMI", def:"A connection that carries picture and sound to monitors, TVs and projectors.", codex:"ports-peripherals"},
    {id:"bluetooth", term:"Bluetooth", def:"Short-range wireless connection for headphones, keyboards, mice, watches and similar devices. Devices must be paired first.", codex:"ports-peripherals"},
    {id:"binary", term:"binary", def:"A number system with only two digits, 0 and 1. Computers store all data in binary.", codex:"bits-bytes"},
    {id:"bit", term:"bit", def:"A binary digit: the smallest unit of data, either 0 or 1. Written with a lowercase **b** (as in Mbps).", codex:"bits-bytes"},
    {id:"byte", term:"byte", def:"A group of 8 bits, enough to store one basic letter or digit. Written with an uppercase **B** (as in MB).", codex:"bits-bytes"},
    {id:"kilobyte", term:"kilobyte (kB)", def:"1,000 bytes in decimal (SI) units. Some software uses “KB” for 1,024 bytes, which is properly called a kibibyte (KiB).", codex:"file-size-units"},
    {id:"megabyte", term:"megabyte (MB)", def:"1,000,000 bytes (a million) in decimal units. A phone photo is usually a few MB.", codex:"file-size-units"},
    {id:"gigabyte", term:"gigabyte (GB)", def:"1,000,000,000 bytes (a billion) in decimal units, as printed on drive boxes. Windows uses “GB” for the binary gibibyte.", codex:"file-size-units"},
    {id:"terabyte", term:"terabyte (TB)", def:"1,000,000,000,000 bytes (a trillion), or 1,000 GB, in decimal units.", codex:"file-size-units"},
    {id:"gibibyte", term:"gibibyte (GiB)", def:"A binary unit: 1,073,741,824 bytes (1,024 × 1,024 × 1,024), about 7.4% more than a gigabyte. Windows shows this amount but calls it “GB”.", codex:"file-size-units"},
    {id:"mbps", term:"Mbps (megabits per second)", def:"A speed: millions of **bits** per second, used for internet plans. Divide by 8 to get megabytes per second (MB/s).", codex:"file-size-units"},
    {id:"operating-system", term:"operating system (OS)", def:"The main program that runs a device: it manages hardware, runs apps, organizes files and users, and keeps the system secure. Examples: Windows, macOS, ChromeOS, Linux, iOS, Android.", codex:"operating-system"},
    {id:"app", term:"app", def:"An application or program that does a task for you, such as writing, messaging or editing photos.", codex:"installing-apps"},
    {id:"web-app", term:"web app", def:"An app that runs inside a web browser, loaded from a server, with nothing to install.", codex:"installing-apps"},
    {id:"app-store", term:"app store", def:"An operating system’s official place to get apps, such as the Microsoft Store, Apple’s App Store or Google Play. Apps there are checked before listing.", codex:"installing-apps"},
    {id:"driver", term:"driver", def:"A small piece of software that lets the operating system control a particular piece of hardware, such as a printer or graphics chip.", codex:"operating-system"},
    {id:"firmware", term:"firmware", def:"Software stored inside a piece of hardware to control it at a low level, such as a computer’s start-up firmware (UEFI/BIOS) or a router’s software.", codex:"hardware-software"},
    {id:"boot", term:"boot (start up)", def:"The process of starting a computer: firmware checks the hardware, then loads the operating system from storage into memory.", codex:"operating-system"},
    {id:"user-account", term:"user account", def:"Your identity on a device: your sign-in, files and settings, plus the rights that decide what you can change.", codex:"user-accounts"},
    {id:"admin-account", term:"administrator account", def:"An account that can make system-wide changes, such as installing software for everyone or changing security settings. Best used only when needed.", codex:"user-accounts"},
    {id:"task-manager", term:"Task Manager", def:"The Windows tool (Ctrl + Shift + Esc) that shows what is running and how much processor, memory, disk and network each app uses. Macs have Activity Monitor; Chromebooks have their own Task Manager (Search + Esc).", codex:"task-manager"},
    {id:"restart", term:"restart", def:"Turning a device off and on again in one step. It clears memory, ends stuck programs and reloads the operating system. On Windows it does a fuller reset than Shut down when Fast Startup is on.", codex:"device-first-aid"},
    {id:"fast-startup", term:"Fast Startup", def:"A Windows feature that, at Shut down, saves the core of Windows to storage so the next start is quicker. This is like hibernating, which means saving what is running to storage so it can be brought back instead of started fresh. Restart is not affected by it.", codex:"device-first-aid"},
    {id:"spec-sheet", term:"spec sheet", def:"A list of a device’s specifications: processor, RAM, storage, screen, ports, battery and operating system.", codex:"reading-specs"},
    {id:"server", term:"server", def:"A computer whose job is to provide services (web pages, email, files) to other computers over a network, usually in a data center.", codex:"what-is-a-computer"}
  ],
  bank:[
    /* ---- Lesson 1 · What a computer is (t1u1-l1) ---- */
    {id:"t1u1-q01", lesson:"t1u1-l1", level:1, q:"Which list gives the four jobs every computer does?", options:[
      {t:"Input, processing, storage, output", ok:true, why:"Information comes in, is worked on, is kept for later and goes out as a result."},
      {t:"Typing, clicking, saving, printing", why:"These are examples of a few jobs, not the general model. Printing is just one kind of output."},
      {t:"Hardware, software, internet, cloud", why:"These are categories of things, not the jobs a computer does."},
      {t:"Downloading, uploading, streaming, sharing", why:"These are network activities, which are only part of input and output."}
    ]},
    {id:"t1u1-q02", lesson:"t1u1-l1", level:2, q:"Ana moves her wireless mouse, but the pointer on the screen doesn’t move. Everything else on the screen still updates. Which of the four jobs should she suspect first?", options:[
      {t:"Input", ok:true, why:"The mouse’s movements aren’t getting in. Check its battery, its switch and its wireless connection first."},
      {t:"Storage", why:"Storage keeps files for later. It isn’t involved in moving the pointer."},
      {t:"Output", why:"The screen still updates, so output works. The mouse’s movements aren’t arriving."},
      {t:"Processing", why:"If the processor were stuck, the whole screen would usually freeze, not only the pointer."}
    ]},
    {id:"t1u1-q03", lesson:"t1u1-l1", level:1, q:"Which of these is software?", options:[
      {t:"A web browser", ok:true, why:"A browser is a program: instructions you install and update."},
      {t:"A keyboard", why:"A keyboard is a physical device, so it is hardware."},
      {t:"A Wi-Fi chip", why:"A chip is a physical part on the circuit board: hardware."},
      {t:"A laptop charger", why:"A charger is a physical object: hardware."}
    ]},
    {id:"t1u1-q05", lesson:"t1u1-l1", level:3, q:"Sione keeps his small business’s invoices in an online drive. His friend says, “Those files aren’t on any computer; they’re just on the internet.” What is the most accurate reply?", options:[
      {t:"They are files in storage on the company’s servers, in its data centers", ok:true, why:"An online drive is cloud storage: real computers run by a company, which you reach over the internet."},
      {t:"The friend is right: online files exist only as signals on the network", why:"Data always has to be stored on physical hardware somewhere. The network only carries it."},
      {t:"They are kept inside his web browser", why:"The browser only shows the files. They are stored on the company’s servers."},
      {t:"They are on his own laptop, and the online drive is only a shortcut", why:"An online drive copies files to the company’s servers, which is why he can open them from another device."}
    ]},
    {id:"t1u1-q06", lesson:"t1u1-l1", level:2, q:"Which of these does **not** count as a computer?", options:[
      {t:"A hand-operated can opener", ok:true, why:"It works with gears and a blade. There is no program and no data processing."},
      {t:"An e-book reader", why:"It runs an operating system, stores books and shows them on its screen, so it is a computer."},
      {t:"A smart thermostat", why:"It runs a program on a small processor that reads a sensor and controls the heating, so it is a computer."},
      {t:"A card reader at a store checkout", why:"It runs software that reads your card and talks to the bank, so it is a computer."}
    ]},
    {id:"t1u1-q07", lesson:"t1u1-l1", level:3, q:"Oluwaseun’s desktop computer is on: its fan spins, its power light is on, and his keyboard lights up when he presses Caps Lock. But the monitor shows nothing. Where should he look first?", options:[
      {t:"The output: the monitor’s power, its cable and its input setting", ok:true, why:"The fan, the light and the keyboard show the computer is running. The picture isn’t reaching him, so check the output path."},
      {t:"The storage drive, because a full drive can stop the monitor working", why:"A full drive gives error messages. It doesn’t stop the monitor from showing anything at all."},
      {t:"The keyboard, because input must be broken", why:"The Caps Lock light responds, so the keyboard is working."},
      {t:"The processor, because the computer must be completely dead", why:"A dead computer wouldn’t spin its fan or answer the Caps Lock key. Something is running."}
    ]},
    {id:"t1u1-q08", lesson:"t1u1-l1", level:2, q:"A touchscreen does which of the four jobs?", options:[
      {t:"Input and output", ok:true, why:"It senses your touch (input) and displays the picture (output)."},
      {t:"Only input", why:"It also shows the picture, which is output."},
      {t:"Only output", why:"It also senses your finger, which is input."},
      {t:"Storage", why:"A touchscreen doesn’t keep files."}
    ]},
    {id:"t1u1-q09", lesson:"t1u1-l1", level:1, q:"What is a server?", options:[
      {t:"A computer that answers requests from other computers over a network", ok:true, why:"It provides services, such as web pages or email. Your device is the client that asks; the server answers."},
      {t:"A special cable that connects a laptop or phone to the internet", why:"Cables carry data, but a server is a computer."},
      {t:"The Wi-Fi router in your home", why:"A router passes traffic between your devices and the internet. A server is a computer that provides services, such as web pages."},
      {t:"A program that makes your web browser faster by saving pages in advance", why:"That isn’t what the word means. A server is a computer that serves others."}
    ]},
    /* ---- Lesson 2 · The processor and memory (t1u1-l2) ---- */
    {id:"t1u1-q10", lesson:"t1u1-l2", level:1, q:"What happens to the contents of RAM when the power goes off?", options:[
      {t:"They are lost; RAM empties", ok:true, why:"RAM is volatile: it needs power to hold data. That’s why you save to storage."},
      {t:"They are moved to the cloud automatically", why:"Nothing is sent anywhere. Unsaved work in RAM is simply lost."},
      {t:"They stay until you delete them", why:"That describes storage, not RAM."},
      {t:"They are compressed and kept", why:"RAM can’t keep anything without power."}
    ]},
    {id:"t1u1-q11", lesson:"t1u1-l2", level:2, q:"A laptop listing says “12 GB RAM, 512 GB SSD”. How much storage does it have for files and apps?", options:[
      {t:"512 GB", ok:true, why:"The SSD is the storage. RAM is working memory, not space for files."},
      {t:"12 GB", why:"12 GB is the RAM, which holds what is open right now and empties at power-off."},
      {t:"524 GB", why:"RAM and storage do different jobs; you can’t add them together."},
      {t:"500 GB, because the RAM takes 12 GB of it", why:"RAM is a separate part. It doesn’t use up any of the storage."}
    ]},
    {id:"t1u1-q12", lesson:"t1u1-l2", level:1, q:"What does the CPU do?", options:[
      {t:"Carries out the instructions of programs", ok:true, why:"It is the cook following the recipe."},
      {t:"Keeps your files when the power is off", why:"That’s the storage drive."},
      {t:"Connects the computer to Wi-Fi", why:"That’s the job of the wireless chip."},
      {t:"Supplies power to the other parts", why:"That’s the battery or power supply."}
    ]},
    {id:"t1u1-q14", lesson:"t1u1-l2", level:3, q:"Lucía’s phone keeps restarting her apps: when she goes back to a map or a chat, it loads again from the beginning. Her storage screen shows 90 GB free out of 128 GB. What is the most likely reason?", options:[
      {t:"Too little RAM for everything she keeps open, so the phone closes apps in the background", ok:true, why:"When RAM is full, a phone closes apps you aren’t using, so they start again when you go back. Her storage has plenty of room."},
      {t:"Her storage is full, so apps can’t stay open", why:"90 GB of 128 GB is free, so storage isn’t the problem."},
      {t:"Her apps are out of date, so they must reload each time", why:"Old app versions can have bugs, but reloading when you go back is the classic sign of full RAM."},
      {t:"Her mobile data plan is running out", why:"Her plan affects internet use, not whether apps stay open on the phone."}
    ]},
    {id:"t1u1-q15", lesson:"t1u1-l2", level:2, q:"Why can’t you compare two processors by their GHz alone?", options:[
      {t:"Chips differ in how much work they do in each step", ok:true, why:"Newer designs can do more in each step, so a lower-GHz chip can be faster. The number of cores matters too."},
      {t:"GHz measures storage space, not processing speed", why:"GHz measures steps per second. Storage is measured in bytes."},
      {t:"All modern processors run at the same GHz", why:"Clock speeds vary widely between processors."},
      {t:"GHz only matters for phones, not for laptops", why:"Clock speed applies to processors in every kind of device."}
    ]},
    {id:"t1u1-q46", lesson:"t1u1-l2", level:2, q:"A spec sheet says a processor has **6 cores**. What does that mean?", options:[
      {t:"It has six complete processing units that can work on different tasks at the same time", ok:true, why:"Each core is like one cook in the kitchen. Six cores can work on six streams of instructions at once."},
      {t:"It runs at 6 GHz", why:"Speed is the clock speed, in GHz. The number of cores is a separate number."},
      {t:"It has 6 GB of RAM built in", why:"RAM is measured in GB and is a separate part. Cores are inside the processor."},
      {t:"It can only run six apps", why:"The operating system switches between programs many times a second, so far more than six can run."}
    ]},
    /* ---- Lesson 3 · Storage, graphics and cooling (t1u1-l6) ---- */
    {id:"t1u1-q13", lesson:"t1u1-l6", level:2, q:"Which upgrade usually makes the biggest difference to how fast an old laptop with a hard disk starts up and opens apps?", options:[
      {t:"Replacing the hard disk with an SSD", ok:true, why:"SSDs are many times faster than hard disks at loading the system and apps."},
      {t:"A faster processor fan", why:"A fan helps with cooling. It doesn’t make loading from a slow hard disk faster."},
      {t:"A faster internet plan", why:"Starting up and opening installed apps happen on the device, not over the internet."},
      {t:"A larger hard disk of the same type", why:"More space on the same slow technology doesn’t make loading faster."}
    ]},
    {id:"t1u1-q17", lesson:"t1u1-l6", level:2, q:"What does a GPU mainly do?", options:[
      {t:"Many simple calculations at once, for graphics, video and AI", ok:true, why:"GPUs are built to do many small jobs at the same time, like working out millions of pixels for the screen, video, games, editing and AI."},
      {t:"Stores the photos and videos that you see on the screen", why:"That’s storage. The GPU processes images; it doesn’t keep them."},
      {t:"Provides the Wi-Fi connection", why:"That’s the wireless chip."},
      {t:"Holds the apps you have open so that you can switch between them", why:"That’s the job of RAM, the working memory."}
    ]},
    {id:"t1u1-q47", lesson:"t1u1-l6", level:2, q:"Kenji wants an external drive to keep a backup of many years of family videos, far more than his laptop can hold, as cheaply as possible. Speed doesn’t matter much. Which is the sensible choice?", options:[
      {t:"A hard disk drive, because it gives the most space for the money", ok:true, why:"Hard disks are slower but cheaper for the same space, which suits a large backup drive."},
      {t:"An SSD, because hard disks can’t store video", why:"Any drive can store video. The choice here is about cost for a lot of space."},
      {t:"More RAM, because videos are kept in RAM", why:"RAM empties when the power goes off, so it can’t keep a backup."},
      {t:"A dedicated graphics card, because the files are videos", why:"A GPU processes images; it doesn’t store files."}
    ]},
    {id:"t1u1-q48", lesson:"t1u1-l6", level:3, q:"Hana edits long, high-quality videos for her small business and plays 3D games. Fatima writes reports and joins video calls. Who is most likely to benefit from a dedicated GPU?", options:[
      {t:"Hana, because video editing and 3D games need a lot of graphics power", ok:true, why:"A dedicated GPU adds power for heavy video and 3D work. Integrated graphics are fine for Fatima’s tasks."},
      {t:"Fatima, because video calls need a dedicated GPU", why:"Integrated graphics handle video calls well."},
      {t:"Both equally, because every laptop needs one to show a picture", why:"Integrated graphics draw the screen on most laptops."},
      {t:"Neither, because GPUs are only for AI", why:"GPUs are used for the screen, video, games and editing as well as AI."}
    ]},
    {id:"t1u1-q49", lesson:"t1u1-l6", level:3, q:"Ravi is choosing between two versions of the same phone: 128 GB or 256 GB. He films a lot of video. Why does the choice matter more on a phone than on many desktop PCs?", options:[
      {t:"Phone storage is fixed to the main board, so it usually can’t be upgraded later", ok:true, why:"Phones, tablets and many thin laptops use flash storage fixed onto the main board. The size you buy is the size you keep."},
      {t:"Phone storage is a hard disk, so it fills faster", why:"Phones use flash storage, not hard disks, and every kind of storage fills at the same rate."},
      {t:"The bigger version also has a faster internet connection", why:"Storage size doesn’t change the internet speed."},
      {t:"Videos are kept in RAM, so more storage gives more RAM", why:"RAM and storage are separate. Videos are kept in storage."}
    ]},
    {id:"t1u1-q50", lesson:"t1u1-l6", level:1, q:"Why do most laptops have vents?", options:[
      {t:"To let air carry heat away from the processor", ok:true, why:"Processors turn electricity into heat. Fans push warm air out through the vents so the chip doesn’t have to slow down."},
      {t:"To let the speakers be heard", why:"Speakers have their own small holes. Vents are for air flow and cooling."},
      {t:"To keep the Wi-Fi signal strong", why:"Wi-Fi uses antennas inside the case. Vents are for cooling."},
      {t:"To make the laptop lighter", why:"Vents are there for air flow, not to save weight."}
    ]},
    /* ---- Lesson 4 · Ports, connections and spec sheets (t1u1-l7) ---- */
    {id:"t1u1-q16", lesson:"t1u1-l7", level:3, q:"Kwame connects his tablet to a TV with a USB-C to HDMI adapter. The adapter worked with his friend’s laptop, but with his tablet the TV says “No signal”. What is the most likely explanation?", options:[
      {t:"His tablet’s USB-C port doesn’t send video", ok:true, why:"The plug fits, but USB-C is only a shape. Video needs support from the port as well as the cable or adapter."},
      {t:"The adapter must be broken, since it doesn’t work with his tablet", why:"It worked with his friend’s laptop, so the adapter is fine. The tablet’s port is the likely limit."},
      {t:"His tablet needs more storage to show a picture on a TV", why:"Storage has nothing to do with sending a video signal."},
      {t:"HDMI can only carry sound, not pictures", why:"HDMI carries both picture and sound."}
    ]},
    {id:"t1u1-q18", lesson:"t1u1-l7", level:3, q:"Sione wants a laptop for study: documents, browsing with many tabs and weekly video calls. Which spec matters most to check?", options:[
      {t:"That it has enough RAM and an SSD with room to spare", ok:true, why:"For this kind of work, RAM and fast storage affect everyday comfort most."},
      {t:"That it has the highest GHz processor available", why:"GHz alone says little, and almost any current processor handles this workload."},
      {t:"That it has a dedicated graphics card", why:"Integrated graphics are fine for documents, browsing and video calls."},
      {t:"That it has the largest possible hard disk for storing files", why:"A big hard disk is slower than an SSD and isn’t what this workload needs."}
    ]},
    {id:"t1u1-q51", lesson:"t1u1-l7", level:2, q:"Priya buys new wireless headphones. Her phone can’t find them in its Bluetooth list. What is usually the first step?", options:[
      {t:"Put the headphones into pairing mode, as their instructions say, then look again", ok:true, why:"Bluetooth devices must be paired once. New headphones usually need a button held to make them visible."},
      {t:"Connect them to Wi-Fi first", why:"Headphones like these use Bluetooth, not Wi-Fi."},
      {t:"Free up storage on her phone", why:"Pairing doesn’t need free storage."},
      {t:"Plug them into an HDMI port", why:"HDMI is for screens and TVs, not wireless headphones."}
    ]},
    {id:"t1u1-q52", lesson:"t1u1-l7", level:2, q:"Tomás’s laptop has a USB-C port with a small lightning-bolt symbol. Can he plug an ordinary USB-C stick into it?", options:[
      {t:"Yes. A Thunderbolt port has the same shape and also works with ordinary USB-C devices", ok:true, why:"Thunderbolt adds speed and features to the USB-C shape, and ordinary USB-C devices still work in it."},
      {t:"No. The lightning bolt means the port is only for charging", why:"The lightning bolt marks Thunderbolt, a faster kind of USB-C port. It isn’t charging-only."},
      {t:"No. It is a Lightning port for iPhones", why:"Lightning is a different, older iPhone plug. A lightning-bolt symbol next to USB-C means Thunderbolt."},
      {t:"Only with a USB-A adapter", why:"The stick is USB-C and the port is USB-C, so no adapter is needed."}
    ]},
    {id:"t1u1-q53", lesson:"t1u1-l7", level:2, q:"A spec sheet says “Battery: up to 15 hours (maker’s claim)”. What should a careful buyer expect?", options:[
      {t:"Real everyday use is usually shorter, so check independent reviews", ok:true, why:"Battery figures are the maker’s best case under light use. Reviews measure real use."},
      {t:"At least 15 hours in every situation, because it is printed", why:"“Up to” means the best case. Video calls, a bright screen or many tabs use more power."},
      {t:"15 hours of charging time", why:"The figure is how long the battery lasts, not how long it takes to charge."},
      {t:"That the battery can never wear out", why:"All batteries slowly lose capacity over the years."}
    ]},
    {id:"t1u1-q54", lesson:"t1u1-l7", level:3, q:"Mei films her children’s school events and keeps every video. She is choosing a cheap phone with **64 GB** of storage that can’t be upgraded. What is the main problem?", options:[
      {t:"Phone video takes a lot of space, so 64 GB with no upgrade will fill quickly", ok:true, why:"At high quality, a few minutes of phone video can take about 1 GB. The system and apps take a share too. 128 GB or 256 GB would suit her better."},
      {t:"64 GB phones can’t record video at all", why:"They can record video. The issue is how quickly the space fills."},
      {t:"Its screen will have too few pixels for video", why:"The storage size says nothing about the screen."},
      {t:"There is no problem, because videos are kept in RAM", why:"Videos are kept in storage. RAM empties at power-off."}
    ]},
    /* ---- Lesson 5 · Bits and bytes (t1u1-l3) ---- */
    {id:"t1u1-q19", lesson:"t1u1-l3", level:1, q:"How many bits are in one byte?", options:[
      {t:"8", ok:true, why:"Eight bits make a byte."},
      {t:"2", why:"Two is the number of values one bit can have, not the bits in a byte."},
      {t:"10", why:"There is no 10-bit byte; it’s 8."},
      {t:"1,024", why:"1,024 is a binary step used for sizes like KiB, not the bits in a byte."}
    ]},
    {id:"t1u1-q21", lesson:"t1u1-l3", level:1, q:"In decimal (SI) units, 1 GB equals…", options:[
      {t:"1,000 MB", ok:true, why:"Decimal prefixes go up by 1,000 at each step."},
      {t:"1,024 MB", why:"That’s the binary relationship, 1 GiB = 1,024 MiB."},
      {t:"100 MB", why:"Ten times too small."},
      {t:"8 MB", why:"8 is the bits-per-byte factor, not a size prefix."}
    ]},
    {id:"t1u1-q23", lesson:"t1u1-l3", level:3, q:"Mei has 32 GB free. Her videos average 500 MB each. Using decimal units, how many more fit?", options:[
      {t:"64", ok:true, why:"32 GB = 32,000 MB; 32,000 ÷ 500 = 64."},
      {t:"0.064", why:"That divides 32 by 500 without converting GB to MB first. 32 GB is 32,000 MB, and 32,000 ÷ 500 = 64."},
      {t:"640", why:"That’s ten times too many; check the zeros: 32,000 ÷ 500 = 64."},
      {t:"65", why:"That uses 1 GB = 1,024 MB (32,768 ÷ 500 ≈ 65.5). The question asks for decimal units, so use 1,000."}
    ]},
    {id:"t1u1-q27", lesson:"t1u1-l3", level:2, q:"Which number of patterns can 8 bits represent?", options:[
      {t:"256", ok:true, why:"Each bit doubles the patterns: 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256."},
      {t:"8", why:"That’s the number of bits, not the number of patterns they can make."},
      {t:"16", why:"16 patterns need only 4 bits."},
      {t:"1,000", why:"Binary doubles with each bit; 1,000 isn’t one of the doubling steps."}
    ]},
    {id:"t1u1-q55", lesson:"t1u1-l3", level:2, q:"What is binary **0111** as an ordinary number?", options:[
      {t:"7", ok:true, why:"The places, from the right, are worth 1, 2, 4 and 8. The 1s are in the 4, 2 and 1 places: 4 + 2 + 1 = 7."},
      {t:"111", why:"That reads the digits as an ordinary number. In binary, each place is worth twice the place to its right."},
      {t:"3", why:"That counts the 1s. Add the values of the places that have a 1 instead."},
      {t:"14", why:"That reads the places from the wrong end. The right-hand place is worth 1."}
    ]},
    {id:"t1u1-q56", lesson:"t1u1-l3", level:2, q:"Dmitri’s external drive holds **2 TB**. In decimal units, how many GB is that?", options:[
      {t:"2,000 GB", ok:true, why:"Each decimal step is ×1,000, so 1 TB = 1,000 GB and 2 TB = 2,000 GB."},
      {t:"2,048 GB", why:"That uses 1,024, the binary step. In decimal units, use 1,000."},
      {t:"200 GB", why:"Ten times too small: 1 TB is 1,000 GB, not 100."},
      {t:"16 GB", why:"That multiplies by 8, the bits-per-byte factor, which has nothing to do with GB and TB."}
    ]},
    /* ---- Lesson 6 · Sizes on screen and internet speeds (t1u1-l8) ---- */
    {id:"t1u1-q20", lesson:"t1u1-l8", level:2, q:"An internet plan is 80 Mbps. What is the best-case download speed in MB/s?", options:[
      {t:"10 MB/s", ok:true, why:"Divide megabits by 8 to get megabytes: 80 ÷ 8 = 10."},
      {t:"80 MB/s", why:"Mbps (bits) and MB/s (bytes) aren’t the same unit; divide by 8."},
      {t:"640 MB/s", why:"That multiplies by 8. Bytes are bigger than bits, so the number gets smaller."},
      {t:"1 MB/s", why:"That divides by 80. The conversion factor is 8."}
    ]},
    {id:"t1u1-q22", lesson:"t1u1-l8", level:3, q:"Hana’s new external drive says **1 TB** on the box. Her Windows laptop shows its total as about **931 GB**. What explains most of the difference?", options:[
      {t:"Windows divides by 1,024 at each step but still labels the result “GB”", ok:true, why:"1,000,000,000,000 bytes ÷ 1,073,741,824 ≈ 931.3. It’s the same number of bytes on a different ruler."},
      {t:"The store sold her a smaller drive than advertised", why:"The numbers match exactly once you convert units."},
      {t:"Windows took 69 GB of the drive for its own system files", why:"The system’s share reduces free space on the drive Windows runs from. It doesn’t shrink the total of an external drive."},
      {t:"The drive’s formatting wastes about 7% of every drive", why:"Formatting uses very little space. The gap is the 1,000 versus 1,024 difference."}
    ]},
    {id:"t1u1-q24", lesson:"t1u1-l8", level:2, q:"How long does a 2 GB download take at a steady 40 Mbps, at best? (1 GB = 1,000 MB)", options:[
      {t:"400 seconds (about 6 minutes 40 seconds)", ok:true, why:"2,000 MB × 8 = 16,000 megabits; 16,000 ÷ 40 = 400 seconds."},
      {t:"50 seconds", why:"That forgets the ×8 for bytes to bits: 2,000 ÷ 40 = 50."},
      {t:"3,200 seconds", why:"That multiplies by 8 twice, or by 64 overall. 16,000 ÷ 40 = 400."},
      {t:"6.25 seconds", why:"That divides by 8 instead of multiplying. Megabytes become more megabits, not fewer."}
    ]},
    {id:"t1u1-q25", lesson:"t1u1-l8", level:1, q:"What does the “i” in GiB or MiB tell you?", options:[
      {t:"It is a binary unit, counted in steps of 1,024", ok:true, why:"The IEC binary prefixes (kibi, mebi, gibi) were created so people don’t confuse them with decimal units."},
      {t:"It means “internet” and is used for speeds", why:"GiB measures data amounts, not speeds; the i marks a binary prefix."},
      {t:"It is a decimal unit, counted in steps of 1,000", why:"Decimal units have no i (kB, MB, GB)."},
      {t:"It means the size includes the operating system’s share", why:"The i says how the bytes are counted (steps of 1,024). It says nothing about what is stored."}
    ]},
    {id:"t1u1-q26", lesson:"t1u1-l8", level:3, q:"Kenji pays for **300 Mbps** internet. His game store shows a download at **35 MB/s**. What should he conclude?", options:[
      {t:"He is getting close to his full speed, because 300 Mbps ÷ 8 = 37.5 MB/s", ok:true, why:"The plan is in bits and the store in bytes. 35 MB/s × 8 = 280 Mbps, which is near the best case."},
      {t:"He is getting only about 12% of what he pays for", why:"That compares megabytes with megabits. 35 MB/s × 8 = 280 Mbps."},
      {t:"The game store is showing the wrong number", why:"It is showing a correct number in a different unit."},
      {t:"His plan must really be 35 Mbps", why:"35 Mbps would be only about 4.4 MB/s, far slower than he sees."}
    ]},
    {id:"t1u1-q57", lesson:"t1u1-l8", level:3, q:"Ana’s plan is **200 Mbps download, 10 Mbps upload**. Her video calls freeze for the people she is talking to, but movies stream perfectly. What is the most likely limit?", options:[
      {t:"Her upload speed, because her camera picture has to be sent out", ok:true, why:"Streaming a movie uses download. In a call, her video goes out over her much slower upload."},
      {t:"Her download speed, because 200 Mbps is too slow for calls", why:"200 Mbps download is plenty; movies stream fine, which proves it."},
      {t:"Her storage, because calls are saved while they happen", why:"Calls are not normally saved. The video is sent live over the connection."},
      {t:"The 1,024 rule, because Windows shows speeds in binary", why:"Speeds are measured in bits per second; the 1,000 or 1,024 question is about storage sizes."}
    ]},
    /* ---- Lesson 7 · Operating systems (t1u1-l4) ---- */
    {id:"t1u1-q04", lesson:"t1u1-l4", level:1, q:"What is firmware?", options:[
      {t:"Software built into a device that controls its hardware", ok:true, why:"It is stored inside the hardware and controls it at a low level. Examples are a computer’s start-up program or a router’s built-in software."},
      {t:"Any hardware that is fixed firmly inside the case", why:"Firmware is software, not a physical part."},
      {t:"Apps that a company installs on all of its work computers", why:"Those are ordinary apps. Firmware is stored inside the hardware itself."},
      {t:"The operating system’s list of user accounts", why:"Accounts are managed by the operating system. Firmware is software stored inside a piece of hardware."}
    ]},
    {id:"t1u1-q28", lesson:"t1u1-l4", level:1, q:"Which of these is a job of the operating system?", options:[
      {t:"Sharing the processor and memory between programs", ok:true, why:"Deciding which program gets the processor and how much memory each one uses is a core OS job."},
      {t:"Writing your essay for you", why:"That’s what a writing app helps with; the OS runs the app."},
      {t:"Supplying the internet connection that your apps use", why:"Your internet company and router do that; the OS just uses the connection."},
      {t:"Editing the colors of your photos", why:"That is a photo app’s job. The OS runs the app and gives it access to the photos."}
    ]},
    {id:"t1u1-q29", lesson:"t1u1-l4", level:1, q:"Which operating system runs on Chromebooks?", options:[
      {t:"ChromeOS", ok:true, why:"Google’s ChromeOS is built around the Chrome browser and web apps."},
      {t:"macOS", why:"macOS runs only on Apple’s Mac computers."},
      {t:"iOS", why:"iOS runs on iPhones."},
      {t:"Windows", why:"Windows runs on PCs; Chromebooks come with ChromeOS."}
    ]},
    {id:"t1u1-q32", lesson:"t1u1-l4", level:1, q:"What is a driver?", options:[
      {t:"Software that lets the operating system control a device", ok:true, why:"A driver translates between the OS and a particular piece of hardware, such as a printer."},
      {t:"An app that you use to print documents", why:"The app asks the operating system to print. The driver is the software the OS uses to control the printer."},
      {t:"The main circuit board", why:"That’s the motherboard."},
      {t:"A type of storage drive that holds the operating system files", why:"Storage drives are hardware; drivers are software."}
    ]},
    {id:"t1u1-q34", lesson:"t1u1-l4", level:3, q:"Fatima uses an administrator account for everything. A friend suggests a standard account for daily work. What is the main benefit?", options:[
      {t:"Harmful software running as her can’t make system changes", ok:true, why:"System changes need an admin password, so anything harmful that runs as her gets limited rights. Microsoft and government cybersecurity agencies in the US and Australia all recommend standard accounts for day-to-day use for this reason."},
      {t:"Her computer will run faster", why:"Account type doesn’t change speed."},
      {t:"She will never need to update anything", why:"Updates are still needed whatever the account type."},
      {t:"It makes it impossible for any harmful software to reach her computer", why:"It limits damage but isn’t a complete shield; her own files can still be reached."}
    ]},
    {id:"t1u1-q35", lesson:"t1u1-l4", level:3, q:"Hana wants to make her everyday Windows account a standard account. It is currently the **only** administrator. What should she do first?", options:[
      {t:"Create a second administrator account and test it", ok:true, why:"She should check she can sign in to it. Otherwise she could be left with no account able to make system changes."},
      {t:"Change her account to standard right away in Settings", why:"With no other administrator, she couldn’t install software or change settings afterwards."},
      {t:"Delete her account and start again", why:"That would remove her files and settings for no reason."},
      {t:"Turn off all security prompts", why:"Prompts are part of the protection; turning them off defeats the purpose."}
    ]},
    {id:"t1u1-q36", lesson:"t1u1-l4", level:2, q:"Why should you keep a device plugged in during a firmware update?", options:[
      {t:"Interrupting a firmware update can leave the device unable to start", ok:true, why:"Firmware controls start-up; a half-written update can break it."},
      {t:"Firmware updates need extra internet speed", why:"Power, not internet speed, is the risk during installation."},
      {t:"Firmware updates delete your files unless plugged in", why:"Firmware updates don’t normally touch your files; the risk is the device itself."},
      {t:"Firmware can only be installed while the battery is charging", why:"Some devices refuse to start a firmware update on a low battery, but the real reason is the risk of the power running out halfway."}
    ]},
    /* ---- Lesson 8 · Installing apps safely (t1u1-l9) ---- */
    {id:"t1u1-q30", lesson:"t1u1-l9", level:3, q:"Oluwaseun searches for a popular free video editor. The first result is an ad for “Free Video Editor Download” on a site he doesn’t recognize. What should he do?", options:[
      {t:"Skip the ad and use the official store or developer’s site", ok:true, why:"Get the app from the official store or the developer’s own website. Look-alike sites in search ads sometimes bundle unwanted or harmful software."},
      {t:"Download from the ad, since ads are checked by the search engine", why:"Checks on ads aren’t perfect, and look-alike download sites do appear in them."},
      {t:"Ask a friend to send him the installer file in a chat", why:"A file passed around in chats has no trustworthy source."},
      {t:"Download it and turn off his antivirus if it complains", why:"Never turn off protection to install something; a warning is a reason to stop."}
    ]},
    {id:"t1u1-q31", lesson:"t1u1-l9", level:2, q:"A simple flashlight app asks for access to your contacts. What does that suggest?", options:[
      {t:"It wants data it doesn’t need, so refuse or pick another app", ok:true, why:"A flashlight app has no reason to read your contacts. It is asking for data it doesn’t need for its job."},
      {t:"All apps need contacts access to work", why:"Most apps work fine without it; only apps that deal with contacts need it."},
      {t:"It needs your contacts list so it can switch on the light", why:"The light doesn’t depend on your address book at all."},
      {t:"It shows the app comes from an official store that checks apps", why:"Permission requests don’t show where an app came from."}
    ]},
    {id:"t1u1-q33", lesson:"t1u1-l9", level:2, q:"Which is a key difference between a web app and an installed app?", options:[
      {t:"A web app runs in the browser; an installed app is on your device", ok:true, why:"Web apps load from a server each time, with nothing to install; installed apps are stored in your device’s storage."},
      {t:"Web apps always work offline, but installed apps need the internet", why:"Web apps usually need a connection; installed apps more often work offline."},
      {t:"Installed apps never need updates", why:"Installed apps need updates; web apps are updated on the server."},
      {t:"Only phones can use web apps", why:"Any device with a modern browser can use web apps."}
    ]},
    {id:"t1u1-q58", lesson:"t1u1-l9", level:3, q:"In Google Play, Tomás finds two apps with the same name and logo as his bank’s app. One is made by his bank. The other is made by “Mobile Money Tools”, with a few reviews. What should he do?", options:[
      {t:"Install only the one whose developer is his bank", ok:true, why:"Look-alike apps exist even in official stores. The developer’s name is the strongest clue."},
      {t:"Install the one with fewer reviews, because it is newer", why:"Few reviews and an unknown developer are warning signs, not reasons to choose it."},
      {t:"Install both and keep whichever works better", why:"A fake banking app can steal his sign-in details. Never try an app you have doubts about."},
      {t:"Either is fine, because Google Play checks every app perfectly", why:"Store checks catch a lot, but not everything. Checking the developer is still his job."}
    ]},
    {id:"t1u1-q59", lesson:"t1u1-l9", level:2, q:"Lucía wants to free space on her iPhone by removing a game she may play again, without losing her saved progress on the phone. Which option fits?", options:[
      {t:"Offload the app, which removes it but keeps its documents and data", ok:true, why:"Offloading frees the app’s space. When she reinstalls it, her data is still there."},
      {t:"Delete the app, which always keeps its data", why:"Deleting an app can remove the data stored with it on the phone."},
      {t:"Close the app in the app switcher", why:"Closing an app doesn’t free any storage. It only stops it running."},
      {t:"Restart the phone", why:"A restart clears RAM, not storage."}
    ]},
    {id:"t1u1-q60", lesson:"t1u1-l9", level:2, q:"Mei will be on a long flight with no internet and wants to keep writing. Which kind of writing app is the safer choice?", options:[
      {t:"An installed app that saves files on her device", ok:true, why:"Installed apps usually work offline. Web apps usually need a connection."},
      {t:"A web app, because web apps don’t need the internet", why:"Web apps load from a server, so most need a connection."},
      {t:"Either one, because they always work the same", why:"They differ: offline use is a key difference between them."},
      {t:"An app installed from a link in an email", why:"Apps sent by link or file can be harmful. Use the official store, and choose one that works offline."}
    ]},
    /* ---- Lesson 9 · First aid: close, restart, unfreeze (t1u1-l5) ---- */
    {id:"t1u1-q37", lesson:"t1u1-l5", level:1, q:"Why does restarting fix so many problems?", options:[
      {t:"It clears memory and starts the system fresh", ok:true, why:"It clears memory, ends stuck programs and loads the system again from a clean state, so small problems that build up while a device runs are wiped away."},
      {t:"It deletes temporary files and old caches from storage", why:"A restart clears RAM, not your stored files."},
      {t:"It reinstalls the operating system", why:"A restart only loads the existing system again; reinstalling is much bigger."},
      {t:"It installs a newer version of every app", why:"App updates come from the app store. A restart only finishes updates that were already downloaded and waiting."}
    ]},
    {id:"t1u1-q38", lesson:"t1u1-l5", level:3, q:"Sione’s Windows laptop loses its Wi-Fi every morning. Each evening he chooses **Shut down**, and the problem returns the next day. A friend suggests trying **Restart** once. Why might that help?", options:[
      {t:"With Fast Startup on, Shut down keeps the Windows core, but Restart gives a full fresh start", ok:true, why:"With Fast Startup on, Shut down saves the core of Windows (including drivers, such as the Wi-Fi driver) to storage. Microsoft says Fast Startup doesn’t apply to Restart."},
      {t:"Restart is identical to Shut down, so it won’t help", why:"On Windows with Fast Startup on, they behave differently."},
      {t:"Restart frees storage space", why:"Restart clears memory, not storage."},
      {t:"Restart contacts Microsoft online so they can repair the PC", why:"Restart works on the laptop itself; nothing is sent for repair."}
    ]},
    {id:"t1u1-q61", lesson:"t1u1-l5", level:2, q:"Amara closes her laptop’s lid every evening and never restarts it. After two weeks it is slow and glitchy. Why?", options:[
      {t:"Closing the lid only puts it to sleep, which keeps everything in RAM, so small problems build up", ok:true, why:"Sleep keeps your apps in RAM. Only a restart (or shut down) clears it and starts fresh. A restart every few days helps."},
      {t:"Sleep fills the storage drive a little more each night", why:"Sleep keeps things in RAM, not storage. The problem is what builds up in RAM."},
      {t:"Closing the lid shuts the laptop down fully each time", why:"On most laptops, closing the lid means sleep, not shut down."},
      {t:"Laptops always slow down after two weeks, whatever you do", why:"A restart usually brings the speed back. The cause is that it never got a fresh start."}
    ]},
    {id:"t1u1-q62", lesson:"t1u1-l5", level:2, q:"Kenji closes every app in his iPhone’s app switcher many times a day to save battery. What does Apple say about this?", options:[
      {t:"You only need to close an app if it isn’t responding", ok:true, why:"Apple says closing apps you aren’t using doesn’t improve the phone’s overall performance. Close an app when it misbehaves."},
      {t:"Closing all apps every hour doubles battery life", why:"Apple says it doesn’t improve overall performance. Apps in the background use little until they are active."},
      {t:"Apps must be closed or the phone will run out of storage", why:"Open apps use RAM, not storage."},
      {t:"Closing apps deletes their data", why:"Closing an app doesn’t delete it or its saved data."}
    ]},
    {id:"t1u1-q63", lesson:"t1u1-l5", level:2, q:"Ravi forces his frozen Windows laptop to turn off by holding the power button. What should he expect?", options:[
      {t:"Any work he hadn’t saved is lost, but his saved files are fine", ok:true, why:"A forced power-off ends everything at once, so unsaved work in RAM is lost. Files already saved in storage stay."},
      {t:"All his files are deleted", why:"Saved files are kept in storage, which a power-off doesn’t erase."},
      {t:"Windows will be reinstalled automatically", why:"A forced power-off just turns the computer off. It starts normally next time."},
      {t:"The laptop’s battery will be damaged", why:"Holding the power button is a normal way to force a frozen computer off."}
    ]},
    {id:"t1u1-q64", lesson:"t1u1-l5", level:3, q:"Fatima’s browser has frozen on her Mac, but other apps still work. What is the best first step?", options:[
      {t:"Press Option + Cmd + Esc, select the browser and choose Force Quit", ok:true, why:"Only one app is frozen, so ending that app is enough. A restart of the whole Mac is not needed yet."},
      {t:"Hold the power button for 10 seconds", why:"That forces the whole Mac off. It is for when the whole computer is frozen, not one app."},
      {t:"Erase the Mac and reinstall macOS", why:"Far too drastic for one frozen app. Try the gentle steps first."},
      {t:"Delete the browser’s files from the Applications folder at once", why:"Removing the app doesn’t unfreeze it. Force Quit first, then open it again."}
    ]},
    /* ---- Lesson 10 · First aid: updates, space and help (t1u1-l10) ---- */
    {id:"t1u1-q39", lesson:"t1u1-l10", level:1, q:"On Windows, which keys open Task Manager directly?", options:[
      {t:"Ctrl + Shift + Esc", ok:true, why:"That shortcut opens Task Manager right away."},
      {t:"Ctrl + C", why:"That copies the selected item."},
      {t:"Alt + F4", why:"That closes the current window."},
      {t:"Windows key + L", why:"That locks the computer."}
    ]},
    {id:"t1u1-q40", lesson:"t1u1-l10", level:2, q:"An update keeps failing with “not enough space”. What should you check first?", options:[
      {t:"Storage settings, to see what is using space", ok:true, why:"Updates need free storage to download and install, so find what is using space and free some."},
      {t:"The battery screen, to see which app uses most power", why:"The battery screen helps with battery drain. The message is about space, so start with storage."},
      {t:"The Wi-Fi settings, to connect to a faster network", why:"A faster network won’t make room. The update needs free space to install."},
      {t:"How much RAM the open apps are using right now", why:"The message is about storage space, not working memory."}
    ]},
    {id:"t1u1-q41", lesson:"t1u1-l10", level:3, q:"Kwame needs space on his Windows PC. He finds a big folder of system files he doesn’t recognize inside the Windows folder. What should he do?", options:[
      {t:"Leave them alone and use Storage settings instead", ok:true, why:"System files keep Windows running. Storage settings shows safe things to remove, such as downloads, unused apps and items in the Recycle Bin."},
      {t:"Delete them, since he didn’t create them and doesn’t use them", why:"Deleting system files can stop Windows from starting."},
      {t:"Move them to a USB stick", why:"Windows still needs them in place; moving them can break the system."},
      {t:"Rename them so Windows ignores them", why:"Renaming system files can also break Windows."}
    ]},
    {id:"t1u1-q42", lesson:"t1u1-l10", level:2, q:"Hana asks a friend for help. Which description gives the friend the most to work with?", options:[
      {t:"“MacBook with macOS 27. Since Monday, Wi-Fi disconnects every few minutes, only at home. Restarted the Mac and the router.”", ok:true, why:"It has the device and system, what happens, when it started, where, and what was tried."},
      {t:"“My Mac’s internet is bad. Can you help?”", why:"It doesn’t say what happens, since when, or what she has tried."},
      {t:"“Wi-Fi problem again, same as before.”", why:"The friend may not remember “before”, and there is no device, system or detail."},
      {t:"“It disconnects. I think the Mac is too old.”", why:"A guess at the cause is not a description. There is no system, no timing and nothing about what was tried."}
    ]},
    {id:"t1u1-q43", lesson:"t1u1-l10", level:3, q:"Dmitri’s browser suddenly shows a beeping page: “Windows Defender alert! Do not close this window. Call this number for help.” What should he do?", options:[
      {t:"Not call, and close the tab or the browser", ok:true, why:"Use Task Manager if it won’t close. Microsoft says its error and warning messages never include a phone number. This is a tech support scam."},
      {t:"Call quickly, because it says not to close the window", why:"The number reaches scammers who try to get control of the computer or payment. “Do not close” is part of the trick."},
      {t:"Download the repair tool the page offers", why:"Tools from scam pages are often malware."},
      {t:"Give them remote access so they can check", why:"Never let someone you didn’t contact yourself control your device."}
    ]},
    {id:"t1u1-q44", lesson:"t1u1-l10", level:2, q:"Which situation means you should stop first aid and get professional help?", options:[
      {t:"The battery is swollen and the case is bulging", ok:true, why:"A swollen battery is a physical safety risk; stop using and charging the device."},
      {t:"An app froze once and then worked after a restart", why:"Close and reopen it, or restart: normal first aid."},
      {t:"An update is waiting to install", why:"Install it; that’s routine maintenance."},
      {t:"Storage is 80% full", why:"Tidying up storage is normal first aid."}
    ]},
    {id:"t1u1-q45", lesson:"t1u1-l10", level:1, q:"What is the Mac’s equivalent of Windows Task Manager?", options:[
      {t:"Activity Monitor", ok:true, why:"It shows CPU, memory, energy, disk and network use for each process."},
      {t:"Finder", why:"Finder is for browsing files."},
      {t:"System Settings", why:"System Settings changes preferences; it doesn’t list running processes."},
      {t:"Spotlight", why:"Spotlight searches; you can use it to open Activity Monitor, but it isn’t the monitor itself."}
    ]}
  ]
});

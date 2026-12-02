/* Track 1 · Unit 2 · Files, folders, cloud and backups */
ICA.addUnit({
  id:"t1u2", track:"t1", n:2, title:"Files, folders, cloud and backups", icon:"🗂️",
  blurb:"What a file really is, and what its name and extension tell you. How folders and paths work on your phone and computer, and how to copy, move and get deleted files back. How cloud sync differs from a backup, and how to build a backup you have actually tested. Ten short lessons, each with tasks you do on your own device, most of them on a phone.",
  goals:[
    "Explain what a file is and read its extension to know what it is and what opens it",
    "Find your way around the folder tree, read a path, and move, copy and recover files on purpose",
    "Name and organize files so you and others can find the right version years later",
    "Use cloud storage and sharing links safely, with the right permissions",
    "Set up backups that survive deletion, theft and ransomware, and prove they work"
  ],
  read:[
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders”", note:"The whole section matches this unit: folders, file types, compressing, recovering, best practices and cloud storage."},
    {book:"wss", where:"Chapter 2, Section 2.6 “Collaboration”", note:"See “File Sharing and Transferring” and “Sharing a Document” for permissions and links."},
    {book:"ics", where:"Chapter 6, Section 6.5 “File Systems”", note:"A deeper, computer-science view of files, directories and file systems."}
  ],
  lessons:[
  /* ================= LESSON 1 · What a file is ================= */
  {id:"t1u2-l1", title:"What a file is: name, extension, details", minutes:65,
   hook:{q:"You email someone the original photo of your new bike, straight from your phone. Apart from the picture, what else might the file carry with it?", options:["Nothing: a photo file is just the picture","The place where the photo was taken","Your phone’s passcode","Your list of contacts"], answer:1, reveal:"Possibly **the place it was taken**. Every file is more than its content. It has a name and [[metadata]], which is data about the data. A phone photo’s metadata often records the date, the camera and sometimes the GPS location. This lesson opens up the three parts of a file and shows what the part after the dot really does."},
   goals:["Describe a file as data plus a name plus metadata","Find a file’s details, and share a photo without its location","Show file extensions on your own device and read them","Spot a file that pretends to be something else"],
   learn:[
    {h:"Three parts of every file", body:[
      {lead:"Everything you keep on a phone or computer, such as a photo, a letter, a song or a spreadsheet, is stored as a **file**."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. The practice is three Your turn tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      "Think of a file as a sealed envelope. Inside the envelope is the content. On the outside is a label with its name. The post office has also stamped a few notes on the outside: when it was sent, how heavy it is. You can read the outside without opening the envelope.",
      "The precise version: a [[file]] is a named collection of data kept on [[storage]], such as your phone’s storage, a laptop’s drive or a USB stick. It has three parts:",
      {list:["**The data:** the content itself, stored as bytes (Unit 1, Lesson 5). A 3 MB photo is about 3 million bytes of color information.","**The name:** what you see in a list of files, such as `garden-club-minutes.docx`. The last part, after the final dot, is the **extension**.","**The [[metadata]]:** data *about* the data. Size, the date it was made, the date it was last changed. A phone photo usually also records the camera model, and sometimes the place where it was taken."]},
      {"fig":"<svg viewBox=\"0 0 340 312\"><rect class=\"d-panel\" x=\"5.7\" y=\"6\" width=\"328.7\" height=\"298\" rx=\"12\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">One file = name + data + metadata</text><rect class=\"d-lup\" x=\"37.8\" y=\"44\" width=\"188.9\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"132.2\" y=\"69\" text-anchor=\"middle\">vacation-beach</text><rect class=\"d-gold\" x=\"226.7\" y=\"44\" width=\"75.6\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"264.4\" y=\"69\" text-anchor=\"middle\">.jpg</text><text class=\"s\" x=\"132.2\" y=\"102\" text-anchor=\"middle\">name you choose</text><text class=\"s\" x=\"264.4\" y=\"102\" text-anchor=\"middle\">extension = type</text><rect class=\"d-sage\" x=\"20.8\" y=\"116\" width=\"298.4\" height=\"56\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"140\" text-anchor=\"middle\">Data: about 3 million bytes</text><text class=\"s\" x=\"170\" y=\"160\" text-anchor=\"middle\">the picture itself, as numbers</text><rect class=\"d-rose\" x=\"20.8\" y=\"184\" width=\"298.4\" height=\"106\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"206\" text-anchor=\"middle\">Metadata</text><text class=\"s\" x=\"35.9\" y=\"230\">Size: 3 MB</text><text class=\"s\" x=\"35.9\" y=\"252\">Created: 2026-07-14</text><text class=\"s\" x=\"35.9\" y=\"274\">Modified: 2026-07-15</text><text class=\"s\" x=\"188.9\" y=\"230\">Camera: phone</text><text class=\"s\" x=\"188.9\" y=\"252\">Location: maybe!</text></svg>","alt":"A file drawn as three parts. Part one is a name made of “vacation-beach” plus the extension “.jpg”. Part two is the data, about 3 million bytes of picture. Part three is metadata that lists size, created and modified dates, camera and possibly location.","cap":"The name and metadata travel with the data. Metadata can reveal more than you expect, such as where a photo was taken."},
      {key:"File = data + a name + metadata. Renaming changes only the name. Copying makes a second envelope. Sending a file sends its metadata too."}
    ]},
    {h:"Look at a file’s details", body:[
      "Every system can show you a file’s metadata without opening the file. The menu is usually called **Info**, **Details** or **Properties**.",
      {ex:"Lucía opens a photo from last summer and looks at its details.\nName: `PXL_20250712_101544.jpg` (Pixel phones name photos with the date: 2025-07-12, at 10:15:44)\nSize: 3.1 MB\nDate taken: July 12, 2025\nCamera: the phone model\nLocation: a small map of the beach where she took it\nThe picture is the data. Everything in this list is metadata.", label:"Worked example"},
      {warn:"Photo metadata can include the GPS location where the photo was taken. Many social sites remove it when you post. But sending the original file by email or chat may keep it. For a photo taken at home, that is your home address."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Open the details of one of your own photos.",
      {list:[
        "**Android (Google Photos):** open a photo and swipe up. The details show the date, the file name, the size and, if it was saved, a location. **Samsung Gallery:** open a photo and swipe up (or tap **ⓘ**).",
        "**iPhone:** in **Photos**, open a photo and swipe up (or tap **ⓘ**). You see the date, the camera and, if it was saved, a map.",
        "**Windows 11 and 10:** in **File Explorer**, right-click a photo (on a laptop touchpad: tap with two fingers) → **Properties** → **Details** tab.",
        "**Mac:** select the photo in **Finder** and press [[kbd:Cmd]] + [[kbd:I]] (**Get Info**).",
        "**Chromebook:** in the **Files** app, select the photo and press [[kbd:Space]] for a preview with details."
      ]},
      "**What you should find:** a date, a size (usually 1 to 12 MB for a phone photo) and, on a phone, often a place. Write down whether your photo has a location. Your turn 2 uses it."
    ]},
    {h:"Share a photo without its location", body:[
      "You don’t have to stop your camera saving locations. Many people like them for finding photos later. You can leave the location out when you **share** a photo instead.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Prepare to share one photo without its location. You don’t have to send it.",
      {list:[
        "**iPhone:** in **Photos**, open the photo and tap the share button. Tap **Options** at the top, and turn off **Location**. The words **Location Not Included** appear. Now you could send it. Tap **×** to stop without sending.",
        "**Samsung (Gallery):** touch and hold the photo, tap **Share**, and tick **Remove location data** in the share panel (One UI 3 and later). Then you could send it. Tap back to stop without sending.",
        "**Other Android phones (Pixel):** there is no switch when sharing. To stop **new** photos saving a location, open your **Camera** app, open its settings (a gear icon) and look for a setting with **location** in its name (on Pixel phones, **Save location**; on Samsung, **Location tags**). Names vary by maker and app version.",
        "**Any phone:** a screenshot of a photo has no camera location in its metadata. It is lower quality, but fine for many purposes."
      ]},
      "**Check:** on iPhone, the share screen says **Location Not Included**. On Samsung, **Remove location data** is ticked. On a Pixel, you found the camera’s location setting and know whether it is on or off. Each is a correct result."
    ]},
    {h:"The extension: a label that says what’s inside", body:[
      "The [[file-extension]] is the short code after the last dot: `.docx`, `.pdf`, `.jpg`. Your [[operating-system]] reads it to decide which app opens the file and which icon to show. Tap or double-click `budget.xlsx`, and the system sees “.xlsx” and starts a spreadsheet app.",
      "Many people are surprised by this: **Windows, Mac and iPhone hide most extensions** unless you switch them on. You see “budget” with a spreadsheet icon, not “budget.xlsx”. That looks tidy. But it hides useful information, and criminals use it (next section).",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Make your device show extensions, then find three different ones.",
      {list:[
        "**Android:** file apps such as **Files by Google** and Samsung **My Files** already show the full name with its extension. Open the app, tap **Downloads**, and look at the names.",
        "**iPhone (iOS 16 and later):** open **Files**, open a folder, tap the **⋯** button (top right) → **View Options** → turn on **Show All Extensions**.",
        "**Windows 11:** in **File Explorer**, select **View → Show → File name extensions**.",
        "**Windows 10:** in **File Explorer**, open the **View** tab at the top and tick **File name extensions**.",
        "**Mac:** in **Finder**, choose **Finder → Settings → Advanced**, then tick **Show all filename extensions**.",
        "**Chromebook:** the **Files** app already shows full names. Nothing to change."
      ]},
      "**What you should have:** names that end in a dot and a few letters, such as `.jpg`, `.png` or `.pdf`. Write down three different extensions you found. Screenshots usually end in `.png` and phone photos in `.jpg` or `.heic`. Lesson 2 explains what each one means.",
      {tip:"Once extensions are visible, be careful when you rename: change only the part **before** the dot. Your system warns you if you try to change the extension itself. That warning is worth listening to."}
    ]},
    {h:"The double extension trick", body:[
      "The real extension is only the part after the **last** dot. Everything before it is just name, even if it looks like an extension. Criminals use this.",
      {ex:"invoice_march.pdf.exe", label:"Worked example: the double extension trick", mono:true},
      "With extensions hidden, the file above appears as `invoice_march.pdf`. It looks like a harmless PDF document. But the **real** extension is `.exe`, a Windows program. Opening it would run whatever the program does, which is how some {{malware|malware}} (harmful software) spreads. With extensions shown, the disguise is obvious.",
      "Extensions that start a program deserve extra care when they arrive by email or chat: `.exe`, `.msi`, `.bat` and `.scr` on Windows, `.app`, `.pkg` and `.dmg` on a Mac, and `.apk` on Android. An invoice, a résumé or a photo should never be one of these.",
      {key:"Read a file name from the right. The letters after the last dot tell you what the file really is."}
    ]}
   ],
   try:[
    {id:"t1u2-l1-x9", after:1, type:"sort", q:"Lucía’s photo file is called `beach-day.jpg`. Is each item part of the file’s **name**, its **data** or its **metadata**?", buckets:["Name","Data","Metadata"], items:[
      {t:"beach-day", b:0, why:"The words chosen by a person or an app. You can change them by renaming."},
      {t:".jpg", b:0, why:"The extension is the last part of the name, after the final dot."},
      {t:"The colors of the sand and the sea", b:1, why:"That is the content itself: the picture stored as bytes."},
      {t:"Taken July 12, 2025", b:2, why:"The date is stored alongside the picture. You can see it in the details without opening the image."},
      {t:"3.1 MB", b:2, why:"Size is information about the file, kept by the system."},
      {t:"A map pin at the beach", b:2, why:"The location is metadata, recorded by the camera when the photo was taken."}
    ]},
    {id:"t1u2-l1-x5", after:2, type:"mcq", q:"Which of these are metadata about a photo file (not the picture itself)? Choose all that apply.", options:[
      {t:"The date and time it was taken", ok:true, why:"Stored alongside the picture data; you can see it in the file’s info without opening the image."},
      {t:"The location where it was taken, if the camera recorded it", ok:true, why:"GPS location is a common piece of photo metadata, and a privacy concern."},
      {t:"The file size", ok:true, why:"Size is metadata the file system keeps about every file."},
      {t:"The colors of the pixels in the sunset", why:"That is the data: the content of the picture itself."}]},
    {id:"t1u2-l1-x3", after:4, type:"spot", q:"Ana gets an email attachment from someone she doesn’t know. Her computer shows extensions. Which parts of the file name should worry her?", ask:"is a warning sign", mono:true, parts:[
      {t:"delivery", flag:false, why:"An ordinary word. Names can say anything, so it neither proves nor disproves anything."},"_",
      {t:"2026-05", flag:false, why:"A normal date. Not suspicious on its own."},
      {t:".pdf", flag:true, why:"This is a decoy. It is not the extension; it’s part of the name, placed there so that with extensions hidden the file looks like a PDF."},
      {t:".scr", flag:true, why:"The real extension is always after the last dot. `.scr` is a Windows program type (a screen saver). A delivery note should never be a program."}]}
   ],
   apply:{
    intro:"Use what you learned on a few of your own files. Everything works on a phone. Choose your device with the buttons above the steps (on a phone or tablet: **Phone or tablet**).",
    tasks:[
     {t:"Read the full names of five files (works on a phone, about 10 minutes)", how:{
       phone:["**Android:** open **Files by Google** (or **My Files** on Samsung) → **Downloads**.","**iPhone:** open **Files** → **Browse** → **On My iPhone** or **iCloud Drive**, with **Show All Extensions** turned on (Your turn 3).","Pick five files. For each, write the extension and what kind of file you think it is (photo, document, PDF, something else)."],
       win:["Open **File Explorer** ([[kbd:Win]] + [[kbd:E]]) → **Downloads**, with extensions shown (Your turn 3).","Pick five files. For each, write the extension and what kind of file you think it is."],
       mac:["Open **Finder** → **Downloads**, with extensions shown (Your turn 3).","Pick five files. For each, write the extension and what kind of file you think it is."],
       chromeos:["Open **Files** → **My files** → **Downloads**.","Pick five files. For each, write the extension and what kind of file you think it is."]
     }, write:"Five extensions, each with the kind of file."},
     {t:"Check one file for a hidden surprise (works on a phone, about 5 minutes)", how:["Look at the five names again. Does any name contain **two** dots with letters after them, such as `photo.jpg.zip`?","If so, read the part after the **last** dot. That is what the file really is.","If a file ends in a program extension (such as `.exe` or `.apk`) and you don’t know where it came from, don’t open it."], write:"Any file whose real type surprised you, or “none found”."}
    ],
    proof:"The details of one of your photos, including whether it has a location. A photo ready to share without its location (iPhone), or your camera’s location setting (Android). Three extensions you found on your device."
   },
   read:[
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — subsection “File Types”"},
    {book:"ics", where:"Chapter 6, Section 6.5 “File Systems” — “Files, File Systems, Directories, and File Management”", note:"Optional deeper reading on how an operating system stores files."}
   ]
  },
  /* ================= LESSON 2 · File formats (new, split from the old Lesson 1) ================= */
  {id:"t1u2-l7", title:"File formats: which one to use", minutes:65,
   hook:{q:"Your colleague says: “I can’t open your .docx file, I don’t have Microsoft Word.” What is true?", options:["Only Word can open a .docx file","Several free apps can open .docx files","She needs to rename it to .pdf first","The file is broken"], answer:1, reveal:"**Several free apps can open it**, such as Google Docs, LibreOffice Writer and Apple Pages. A file format is not owned by one app. This lesson shows the formats you meet most, what opens them, and which one to choose when you send something."},
   goals:["Recognize the most common file formats and what opens them","Choose between a PDF and an editable file when you send something","Explain why a CSV file loses formulas","Find out which format your own photos use"],
   learn:[
    {h:"Formats you meet every day", body:[
      {lead:"A [[file-format]] is the agreed way the data inside a file is arranged. The extension is the label on the outside. The format is what is really inside."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. Everything **works on a phone**.",
      "Think of formats as languages. A spreadsheet app “speaks” the spreadsheet format. A photo app speaks photo formats. These are the ones you will meet most:",
      {table:[
        ["Extension","What it is","Opened by"],
        ["`.docx`","A document you can edit","Word, Google Docs, LibreOffice, Pages"],
        ["`.xlsx`","A spreadsheet that keeps formulas","Excel, Google Sheets, LibreOffice, Numbers"],
        ["`.pdf`","A fixed page that looks the same everywhere","Any web browser and most phones"],
        ["`.txt`","Plain text, no styles","Any text app"],
        ["`.csv`","A table stored as plain text","Any spreadsheet or text app"],
        ["`.jpg`","A photo, made small by dropping some detail","Every device"],
        ["`.png`","An image that keeps every dot exactly","Every device"],
        ["`.heic`","A space-saving photo format (HEIF), the iPhone default","Apple devices and many newer apps"],
        ["`.mp4`","A video","Every device"]
      ]},
      "Notice the right-hand column: **a format is not owned by one app**. A `.docx` opens in several programs. Older Microsoft files end without the x (`.doc`, `.xls`). They still open in modern apps.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Find three files of different formats in your file app.",
      {list:[
        "**Android:** open **Files by Google** (or Samsung **My Files**). Tap **Downloads**, then **Images** or **Documents** at the bottom or on the main screen.",
        "**iPhone:** open **Files** → **Browse** → **Downloads** (or **On My iPhone**).",
        "**Computer:** open **File Explorer**, **Finder** or **Files**, then **Downloads**."
      ]},
      "For each file, write its extension and the matching row of the table. **What you should have:** three rows, for example `.png` (a screenshot), `.pdf` (a ticket) and `.jpg` (a photo). If a file has an extension that isn’t in the table, write “not in the table”. That is fine."
    ]},
    {h:"Which format is your camera using?", body:[
      "Phone cameras save photos as `.jpg` or `.heic`. **HEIC** (also called HEIF) stores the same quality in about half the space. iPhones use it by default, and some Android phones offer it. But some websites and older programs don’t accept it.",
      {ex:"Priya uploads an iPhone photo to a job website. The site says “Only JPG or PNG files”. Her photo is `IMG_2041.heic`.\nShe shares the photo by email instead, and the copy that arrives is a `.jpg`: iPhones often convert to JPEG automatically when the other side may not support HEIC.\nFor the future, she sets **Settings → Camera → Formats → Most Compatible**. New photos are then saved as JPEG.", label:"Worked example"},
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Find out which format your camera uses.",
      {list:[
        "**iPhone:** open **Settings → Camera → Formats**. **High Efficiency** means HEIC. **Most Compatible** means JPEG. Don’t change it unless you want to.",
        "**Android:** open the details of a photo you took (swipe up on it in your photos app). The file name ends in `.jpg` on most phones. Some phones (including some Samsung models) can also save `.heic` if you turned that on in the camera settings."
      ]},
      "**What you should have:** one word: HEIC or JPEG. Most Android phones give JPEG. Most iPhones give HEIC."
    ]},
    {h:"PDF or editable file? Choosing what to send", body:[
      "A [[pdf]] is like a printed page in digital form. It looks the same on every device, fonts and layout included, and it is awkward to change. An editable file (`.docx`, `.xlsx` or a shared online document) is like handing over your working draft.",
      {table:[
        ["Situation","Send","Why"],
        ["A finished résumé, invoice, form or flyer","PDF","The layout stays fixed"],
        ["A draft for a colleague to correct","Editable file or shared document","They need to change it"],
        ["A budget others will keep using","Spreadsheet (`.xlsx`)","Formulas keep working"],
        ["Something to print at a shop","PDF","The printer sees exactly what you see"]
      ]},
      {warn:"A PDF is **not** secret just because it is hard to edit. Text can be copied, and many apps can edit PDFs. A black box drawn over a number may leave the number underneath, where anyone can copy it. Remove private details from the original **before** you make the PDF."},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Test the warning yourself. Open any PDF you have (a ticket, a bill or a manual from **Downloads**). Touch and hold a word in it (on a computer, drag across a few words).",
      "**What you should see:** on most PDFs the word is highlighted, and **Copy** appears. So the text inside is real text that anyone can copy. If nothing is highlighted, your PDF is a scanned picture of a page. Picture-only PDFs exist too, so the result can differ."
    ]},
    {h:"Why a CSV file loses your formulas", body:[
      "Two formats confuse people: `.csv` and `.txt` hold **only text**. A CSV opened in a spreadsheet app looks like a spreadsheet. But colors, formulas and extra sheets are not saved in it. Only the values are.",
      {ex:"Kenji builds a shop budget with a formula: the total cell adds the column above it.\nSaved as `budget.xlsx`: the total updates when he changes a price.\nSaved as `budget.csv`: the total is stored as a plain number, such as 1240. Change a price, and the total stays 1240.", label:"Worked example"},
      "So keep your working copy as `.xlsx` (or `.ods`, the open format that LibreOffice uses). Save a CSV copy only when someone asks for the raw table, for example to load it into another program.",
      {key:"For files you want to open in 10 or 20 years, or send to people whose software you don’t know, choose widely supported formats: PDF for finished documents, CSV or plain text for simple data, JPEG or PNG for images."},
      "Some formats are published openly, so anyone may build apps for them: plain text, CSV, PNG, PDF and the OpenDocument formats. Others belong to one company, such as Apple Pages’ `.pages`, and open fully only in that company’s apps. The Codex entry {{file-formats}} has the details."
    ]}
   ],
   try:[
    {id:"t1u2-l1-x1", after:0, type:"match", q:"Match each extension to what the file is.", pairs:[
      [".xlsx","A spreadsheet that can keep formulas","The x-formats are Microsoft’s current Office formats; .xlsx is the spreadsheet one, and it stores formulas as well as numbers."],
      [".csv","A table stored as plain text","CSV means comma-separated values: rows of text with commas between columns. No formulas or colors are saved."],
      [".pdf","A fixed-layout document that looks the same everywhere","PDF keeps fonts and layout fixed, which is why it’s used for finished documents."],
      [".heic","A space-saving photo format, the iPhone default","HEIC (HEIF) stores photos in about half the space of JPEG. Some older software can’t open it."],
      [".png","An image that keeps every pixel exactly","PNG is lossless: good for screenshots and logos where sharp edges matter."]]},
    {id:"t1u2-l1-x4", after:2, type:"sort", q:"Send as a PDF, or as an editable file?", buckets:["PDF","Editable file"], items:[
      {t:"Oluwaseun’s finished résumé for a job application", b:0, why:"Finished and must look identical on the employer’s screen. PDF keeps the layout fixed."},
      {t:"A draft report Mei wants her colleague to correct", b:1, why:"The colleague needs to change text and add comments. A PDF makes that awkward."},
      {t:"A household budget with formulas the family will keep updating", b:1, why:"A PDF freezes formulas into plain numbers. A spreadsheet file keeps them working."},
      {t:"A flyer going to a print shop", b:0, why:"Print shops want PDF so fonts and layout print exactly as designed."},
      {t:"A signed invoice for a customer", b:0, why:"A finished record that shouldn’t change. PDF is the usual choice."},
      {t:"A slide deck that three volunteers will each add slides to", b:1, why:"Several people need to edit, so send the editable .pptx or share an online version."}]},
    {id:"t1u2-l1-x7", after:3, type:"mcq", q:"Priya saves her club’s membership spreadsheet, full of formulas, as `members.csv` and closes it. What happens to the formulas?", options:[
      {t:"They are lost; CSV stores only the values as plain text", ok:true, why:"Right. CSV has no place for formulas, colors or extra sheets. Keep a .xlsx or .ods master copy and export CSV only when someone needs the raw data."},
      {t:"They are kept, because CSV is a spreadsheet format", why:"CSV opens in spreadsheet apps but is plain text. Most apps warn you that some features will be lost."},
      {t:"They are kept as text, and the totals still update when she opens the file", why:"A CSV keeps only each cell’s value. The total is stored as a fixed number, so it no longer changes."},
      {t:"They are kept only if the file is zipped", why:"Zipping wraps a file without changing what’s in it. Lost formulas stay lost."}]}
   ],
   apply:{
    intro:"Make one real decision about formats. This works on a phone.",
    tasks:[
     {t:"Choose the right format for three of your own files (works on a phone, about 10 minutes)", how:["Think of three things you might send this month: for example a form, a photo and a list or budget.","For each, write: who gets it, whether they need to change it, and the format you would send (PDF, editable file, JPEG or PNG).","Check your choices against the table in the section “PDF or editable file?”. Change any that don’t match."], write:"Three files, each with the format you would send and why."}
    ],
    proof:"Three files of different formats from your device. Your camera’s format (HEIC or JPEG). The result of trying to copy text from a PDF. Your three format choices."
   },
   read:[
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — subsection “File Types”"}
   ]
  },
  /* ================= LESSON 3 · Converting and zipping (new, split from the old Lesson 1) ================= */
  {id:"t1u2-l8", title:"Converting and zipping", minutes:70,
   hook:{q:"A website accepts only JPG photos. You rename `photo.heic` to `photo.jpg`. What have you done?", options:["Converted the photo to JPG","Changed only the label; the data is still HEIC","Damaged the photo forever","Made the photo smaller"], answer:1, reveal:"**Changed only the label.** The data inside is still arranged as HEIC, like orange juice poured into a milk carton. Apps that trust the label may refuse it. Converting needs an app that rewrites the data. This lesson shows how to convert properly, and how to bundle files into one zip file."},
   goals:["Explain why renaming an extension doesn’t convert a file","Convert a file properly with Export, Save As or Print to PDF","Zip and unzip files on your phone or computer","Know when zipping makes files smaller and when it doesn’t"],
   learn:[
    {h:"Renaming is not converting", body:[
      {lead:"Changing a file’s extension changes the label. It does not change what is inside."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. Most of it **works on a phone**.",
      "A very common belief: “The website only accepts JPG, so I’ll rename `photo.heic` to `photo.jpg`.” The name changes. The data does not. It is still HEIC data with a JPG label, like orange juice poured into a milk carton. Apps that trust the label may refuse the file or show an error.",
      "**Converting** means an app reads the data and writes it out again in the new arrangement. That makes a new file, usually next to the old one.",
      {ex:"Wrong: rename photo.heic → photo.jpg\n       (label changed, data unchanged)\nRight: open photo.heic in an app\n       → Export or Save As → JPEG\n       → a new file, photo.jpg", label:"Worked example", mono:true},
      {tip:"If you rename an extension by accident, rename it back. Nothing inside was harmed."}
    ]},
    {h:"Three ways to convert", body:[
      "Most apps can write a file in another format. Look for one of these words:",
      {list:[
        "**Export** or **Save As**, then choose the format. For example, Word’s **File → Save As → PDF**, or **File → Export** in Preview on a Mac.",
        "**Download as** in online apps. In Google Docs: **File → Download →** choose PDF or Word.",
        "**Print → Save as PDF.** Almost anything you can print can become a PDF this way, including a web page."
      ]},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Convert a web page into a PDF file, and find the new file.",
      {list:[
        "**Android (Chrome):** open any web page. Tap **⋮** → **Share** → **Print**. At the top, choose **Save as PDF** as the printer. Tap the round **PDF** button, choose **Downloads**, and tap **Save**. On some phones the menu names differ slightly.",
        "**iPhone (Safari):** open a web page and take a screenshot (side button + volume up). Tap the preview in the corner, tap **Full Page** at the top, then **Done** → **Save PDF to Files** → choose **On My iPhone** → **Save**.",
        "**Computer (any browser):** press [[kbd:Ctrl]] + [[kbd:P]] ([[kbd:Cmd]] + [[kbd:P]] on a Mac). Choose **Save as PDF** as the printer, then **Save**, and pick **Downloads**."
      ]},
      "**Check:** open your file app → **Downloads** (iPhone: **On My iPhone**). A new file ending in `.pdf` is there, with today’s date. Open it: it shows the web page as fixed pages."
    ]},
    {h:"Zipping: many files in one parcel", body:[
      "A [[zip]] file is a parcel: one file that holds many files and folders. It is handy for sending a folder of 30 documents as one attachment, or for downloading a set of files in one go.",
      "Zipping usually also makes the contents smaller. That squeezing is called [[compression]]. Zip uses **lossless** compression: it finds repetition in the data and writes it more briefly. When you unzip, it rebuilds every byte exactly. Nothing is lost.",
      "JPEG photos and MP4 videos use the other kind, **lossy** compression. They throw away detail you are unlikely to notice. That can’t be undone.",
      {key:"Zipping text, documents and spreadsheets often makes them much smaller. Zipping photos, videos and PDFs barely helps, because they are already compressed."},
      {h:"Your turn 2 · works on a phone (iPhone, many Samsung phones) or a computer · about 6 minutes"},
      "Zip three screenshots, then unzip them. Take three screenshots first if you need to.",
      {list:[
        "**iPhone:** screenshots are in **Photos**. Select three, tap share → **Save to Files** → **On My iPhone** → **Save**. In **Files**, tap **⋯** → **Select**, choose the three, tap **⋯** (bottom right) → **Compress**. An `Archive.zip` appears. Tap it to unzip into a new folder.",
        "**Samsung (My Files):** open **Images** → **Screenshots**. Touch and hold one, tick two more, then tap **More** → **Compress** (on many models). To unzip, tap the zip → **Extract**.",
        "**Other Android phones:** **Files by Google** can unzip (tap a zip → **Extract**) but many versions can’t make a zip. Use a computer for this part, or skip to Your turn 3.",
        "**Windows 11 and 10:** select three files, right-click → **Send to** → **Compressed (zipped) folder** (on Windows 11, first **Show more options**; newer Windows 11 versions also offer **Compress to → ZIP File**). To unzip: right-click the zip → **Extract All**.",
        "**Mac:** select three files, Control-click → **Compress**. Double-click the zip to unzip it.",
        "**Chromebook:** in **Files**, select three files (hold [[kbd:Ctrl]]), right-click → **Zip**. To unzip, right-click the zip → **Extract all**."
      ]},
      "**Check:** you have a `.zip` file, and after unzipping you have the same three screenshots again."
    ]},
    {h:"When zipping helps, and when it doesn’t", body:[
      "Compare the sizes. Find the size of the zip and of each screenshot in the details (Lesson 1, Your turn 1).",
      {ex:"Three screenshots: 0.6 MB + 0.8 MB + 0.7 MB = 2.1 MB in total.\nThe zip: 2.0 MB.\nAlmost no saving, because PNG screenshots are already compressed.\nA folder of text documents of the same total size might zip to about half of it.", label:"Worked example"},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Add up the sizes of your three screenshots. Compare the total with the size of your zip. **What you should find:** the zip is about the same size as the total, perhaps a little smaller. If you couldn’t make a zip, use the worked example: 2.1 MB of screenshots became 2.0 MB.",
      {warn:"Unzip (extract) before you work on the files. If you open a document inside a zip and save it, the changes may go to a temporary copy and seem to vanish. Treat zips from strangers with care, too: a zip can hide a program inside."},
      "So when should you zip? To send many files as **one** attachment, or to keep a finished project as one archive file. To send big photo or video sets, a cloud sharing link (Lesson 8) works better than zipping."
    ]}
   ],
   try:[
    {id:"t1u2-l1-x2", after:0, type:"mcq", q:"A job website accepts only JPG images. Tomás renames `profile.heic` to `profile.jpg` and uploads it. What has he actually done?", options:[
      {t:"Changed only the label; the data inside is still HEIC", ok:true, why:"Right. The extension is a label, so the upload may fail or show a broken image. Converting needs an app to rewrite the data as JPEG, for example with Export or Save As."},
      {t:"Converted the photo to JPG, because the extension controls the format", why:"This is the core misconception. The extension describes the format; changing the description doesn’t change the contents."},
      {t:"Damaged the photo so it can never be opened again", why:"Renaming doesn’t touch the data. Renaming it back to .heic restores it fully."},
      {t:"Made the photo smaller, because JPG files are smaller", why:"Nothing about the data changed, so the size is identical. (In fact HEIC is usually the smaller format.)"}]},
    {id:"t1u2-l1-x8", after:1, type:"explain", q:"Daniel made a poster in Apple Pages and sends `poster.pages` to a friend who uses Windows. She can’t open it, so Daniel renames it `poster.pdf`. It still won’t open. Explain why renaming didn’t work and what he should do instead.", hint:"What is the difference between a file’s extension and its format?", model:"The extension is only a label at the end of the file’s name. The format is how the data inside is actually arranged. Renaming changes the label but not the data. So the file is still Pages data with a PDF label, and a PDF reader can’t read it. To convert, an app has to read the data and write it out again in the new format. Daniel should open the poster in Pages and use Export (or Print → Save as PDF) to make a real PDF, then send that.", points:["Says the extension is just a label in the name","Says the data inside is still in the Pages format","Explains that converting means an app rewrites the data in the new format","Names a way to convert, such as Export or Print → Save as PDF"]},
    {id:"t1u2-l1-x6", after:3, type:"mcq", q:"Kenji zips a folder of 200 vacation JPEG photos (900 MB) to email it. The zip is still about 890 MB. Why?", options:[
      {t:"JPEG photos are already compressed", ok:true, why:"Correct. JPEG has already removed redundancy, so zip finds little left to squeeze. Zip works best on text and documents. For big photo sets, a cloud sharing link is better than email."},
      {t:"He zipped it wrong; a correct zip always halves the size", why:"There is no fixed ratio. How much zip saves depends entirely on how repetitive the data is."},
      {t:"Zip only shrinks files on a Mac, not on Windows", why:"Zip works the same way on Windows, macOS, ChromeOS and phones. The platform isn’t the issue."},
      {t:"Zipping removed photos, so it can’t be smaller", why:"Zip is lossless and keeps every file. The size barely changed because the photos were already compressed."}]}
   ],
   apply:{
    intro:"Practice converting on a real file of your own. Choose your device with the buttons above the steps.",
    tasks:[
     {t:"Turn one document into a PDF (works on a phone, about 10 minutes)", how:{
       phone:["Open a document you have in **Google Docs** (Android or iPhone app). Tap **⋮** → **Share & export** → **Save as** → **PDF document** → **OK**. Names vary a little between app versions.","No document? Use Your turn 1: save a web page as PDF instead.","Open the new PDF and check it looks like the original."],
       win:["Open a document in Word, LibreOffice or Google Docs.","Word: **File → Save As**, choose **PDF** in the type list, then **Save**. Google Docs: **File → Download → PDF document**. LibreOffice: **File → Export as PDF**.","Open the new PDF from **Downloads** or the folder you chose."],
       mac:["Open a document in Pages, Word or Google Docs.","Pages: **File → Export To → PDF**. Word: **File → Save As**, format **PDF**. Google Docs: **File → Download → PDF document**.","Open the new PDF and check it."],
       chromeos:["Open a document in Google Docs.","Choose **File → Download → PDF document**.","Open **Files → Downloads** and open the PDF."]
     }, write:"The name of your new PDF, with its extension."}
    ],
    proof:"A PDF you made from a web page, and one made from a document. A zip of three screenshots, unzipped again (or a note that your phone can only unzip). The sizes before and after zipping."
   },
   read:[
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — subsection “Compressing and Extracting Files”"}
   ]
  },
  /* ================= LESSON 4 · Folders and paths ================= */
  {id:"t1u2-l2", title:"Folders and paths", minutes:75,
   hook:{q:"Your phone says a file is in “Download”. Your laptop also has a “Downloads” folder, and so does your cloud storage. Where is the file?", options:["In all three at once","In exactly one of them, and only its full path says which","In the cloud, because everything goes there","Nowhere until you open it"], answer:1, reveal:"**In exactly one of them.** Many folders share a name, so a name alone is vague. A **path** lists every folder from the top down to the file, like a postal address from country to apartment number. This lesson shows the folder tree on your phone and computer, how to read a path, and how to make a folder and save into it."},
   goals:["Picture storage as a folder tree, on a phone and on a computer","Make a folder and save a file into the folder you choose","Read a path, and say exactly where one of your files is","Avoid the Downloads and Desktop traps"],
   learn:[
    {h:"The folder tree", body:[
      {lead:"If files are envelopes, a [[folder]] is a box you put envelopes in. Boxes can go inside other boxes."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice. Your turns 1 and 2 **work on a phone**. Your turn 3 works on an iPhone or a computer.",
      "Storage starts with one top-level container. On Windows that is a drive letter such as `C:`. On a Mac, a Chromebook and Android it is a single top called the **root**, written `/`. Everything else branches out from there, like an upside-down tree. Files are the leaves.",
      "Folders are also called **directories**; the words mean the same thing. A folder inside another is a **subfolder**, and the folder that holds it is its **parent**.",
      {"fig":"<svg viewBox=\"0 0 340 380\"><defs><marker id=\"t1u2-l2-mk\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"3.5\" markerHeight=\"3.5\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L8,4 L0,8 z\"/></marker></defs><path class=\"d-ink\" d=\"M24.6,98 V326 H45.3 M24.6,60 H45.3\" stroke-width=\"2\" fill=\"none\"/><path class=\"d-ink\" d=\"M24.6,36 V98 H43.4\" stroke-width=\"3\" fill=\"none\" marker-end=\"url(#t1u2-l2-mk)\"/><path class=\"d-ink\" d=\"M62.3,112 V136 H81.2\" stroke-width=\"3\" fill=\"none\" marker-end=\"url(#t1u2-l2-mk)\"/><path class=\"d-ink\" d=\"M100.1,212 V288 H120.9 M100.1,174 H120.9\" stroke-width=\"2\" fill=\"none\"/><path class=\"d-ink\" d=\"M100.1,150 V212 H119\" stroke-width=\"3\" fill=\"none\" marker-end=\"url(#t1u2-l2-mk)\"/><path class=\"d-ink\" d=\"M137.9,226 V250 H156.8\" stroke-width=\"3\" fill=\"none\" marker-end=\"url(#t1u2-l2-mk)\"/><rect class=\"d-soft\" x=\"9.4\" y=\"8\" width=\"56.7\" height=\"28\" rx=\"8\" stroke-width=\"2\"/><text x=\"37.8\" y=\"27\" text-anchor=\"middle\">C:\\</text><rect class=\"d-soft\" x=\"47.2\" y=\"46\" width=\"117.1\" height=\"28\" rx=\"8\" stroke-width=\"2\"/><text x=\"105.8\" y=\"65\" text-anchor=\"middle\">Program Files</text><rect class=\"d-gold\" x=\"47.2\" y=\"84\" width=\"75.6\" height=\"28\" rx=\"8\" stroke-width=\"3\"/><text x=\"85\" y=\"103\" text-anchor=\"middle\">Users</text><rect class=\"d-gold\" x=\"85\" y=\"122\" width=\"79.3\" height=\"28\" rx=\"8\" stroke-width=\"3\"/><text x=\"124.7\" y=\"141\" text-anchor=\"middle\">Amara</text><rect class=\"d-soft\" x=\"122.8\" y=\"160\" width=\"94.4\" height=\"28\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"179\" text-anchor=\"middle\">Desktop</text><rect class=\"d-gold\" x=\"122.8\" y=\"198\" width=\"103.9\" height=\"28\" rx=\"8\" stroke-width=\"3\"/><text x=\"174.7\" y=\"217\" text-anchor=\"middle\">Documents</text><rect class=\"d-lup\" x=\"160.6\" y=\"236\" width=\"122.8\" height=\"28\" rx=\"8\" stroke-width=\"3\"/><text x=\"221.9\" y=\"255\" text-anchor=\"middle\">minutes.docx</text><rect class=\"d-soft\" x=\"122.8\" y=\"274\" width=\"103.9\" height=\"28\" rx=\"8\" stroke-width=\"2\"/><text x=\"174.7\" y=\"293\" text-anchor=\"middle\">Downloads</text><rect class=\"d-soft\" x=\"47.2\" y=\"312\" width=\"90.7\" height=\"28\" rx=\"8\" stroke-width=\"2\"/><text x=\"92.6\" y=\"331\" text-anchor=\"middle\">Windows</text><text class=\"s\" x=\"170\" y=\"366\" text-anchor=\"middle\">Path: C:\\Users\\Amara\\Documents\\minutes.docx</text></svg>","alt":"A folder tree drawn like a file explorer, each level indented under the one above. C: contains Program Files, Users and Windows. Users contains Amara, which contains Desktop, Documents and Downloads. A highlighted route runs C:, Users, Amara, Documents, to the file minutes.docx.","cap":"A path is the route from the top of the tree to one file. The highlighted route is the path written underneath."}
    ]},
    {h:"Where your files are on a phone", body:[
      "A phone has the same tree, but it shows you less of it. There are two kinds of places:",
      {list:[
        "**Your file app.** Android: **Files by Google** or Samsung **My Files**, which show **Internal storage** with folders such as **Download**, **Pictures** and **DCIM** (camera photos). iPhone: the **Files** app, with **On My iPhone** (kept on the phone) and **iCloud Drive** (kept online).",
        "**Inside apps.** Photos on an iPhone are in the **Photos** library, not in Files. Messages, notes and many app files are kept inside their app. To get one out as a separate file, use the app’s **Share** → **Save to Files** (iPhone) or **Download** / **Save** (Android)."
      ]},
      "Some Android phones also take a memory card (an **SD card**). It shows as a second top-level place next to **Internal storage**.",
      {ex:"Fatima’s Android phone, in Files by Google → Internal storage:\nDCIM / Camera → her photos\nDownload → files from the web and from chat apps\nPictures / Screenshots → her screenshots\nDocuments → files she saved there", label:"Worked example"},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Make a folder called `practice`. You will use it for the rest of this unit.",
      {tip:"**Quick refresher (skip it if you know this).** To make a folder, look for **New folder** (or **Create folder**) in the app’s **⋮** or **⋯** menu, or in a computer’s right-click menu. **Save** keeps a file where it already is. **Save As** (or **Save to Files**) lets you choose a new name and folder."},
      {list:[
        "**Android (Files by Google):** go to **Images** → **Screenshots**, touch and hold one screenshot, tap **⋮** → **Copy to** → **Internal storage** → **Add new folder**. Type `practice`, then tap **Copy to folder**. This makes the folder and puts a copy inside.",
        "**Samsung (My Files):** tap **Internal storage** → **⋮** → **Create folder**, type `practice`, tap **Create**.",
        "**iPhone (Files):** tap **Browse** → **On My iPhone**, tap **⋯** → **New Folder**, type `practice`, tap **Done**.",
        "**Windows 11:** in **File Explorer**, open **Documents** and select **New → Folder** (or press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:N]]). **Windows 10:** **Home** tab → **New folder**, or right-click an empty space → **New → Folder**. Type the name and press [[kbd:Enter]].",
        "**Mac:** in **Finder**, open **Documents** and choose **File → New Folder** ([[kbd:Shift]] + [[kbd:Cmd]] + [[kbd:N]]). Type the name and press [[kbd:Return]].",
        "**Chromebook:** in **Files** → **My files**, right-click an empty space → **New folder** (or press [[kbd:Ctrl]] + [[kbd:E]])."
      ]},
      "**Check:** a folder called `practice` appears in the list. On Android with Files by Google, open it: it holds one screenshot copy."
    ]},
    {h:"Your home folder and the standard folders", body:[
      "On a computer, each person who signs in gets their own [[home-folder]], named after their [[user-account]]. Your personal files are inside it, separate from other users and from the system’s own files.",
      {table:[
        ["Folder","Meant for","Watch out for"],
        ["Desktop","Today’s work","It soon becomes a cluttered pile"],
        ["Documents","Your own files, in subfolders","Some apps add their own files here"],
        ["Downloads","Files saved from the web and email","Everything goes here, and it is rarely sorted"],
        ["Pictures, Videos, Music","Media","Big; check they are in your backups"]
      ]},
      "On **Windows**, File Explorer lists these folders on the left. On a **Mac**, Finder’s sidebar lists them, and the home folder has a house icon. On a **Chromebook**, **My files** (with **Downloads** inside) is kept on the Chromebook, and **Google Drive** is kept online.",
      {h:"The Downloads and Desktop traps"},
      "**Downloads** collects everything you save from the web or open from email. Open an attachment, edit it and press Save, and the edited copy may be in Downloads with a name like `Report (3).docx`. Weeks later you can’t tell which of five copies is the real one. On a Chromebook, files in Downloads may even be deleted to make space.",
      {key:"Treat Downloads like a doormat: things arrive there, then you move them to where they belong, or delete them. Keep only today’s work on the Desktop."}
    ]},
    {h:"Reading a path", body:[
      "A [[path]] is the full address of a file: every folder from the top down to the file, in order, with a separator between each one.",
      {table:[
        ["System","Example path"],
        ["Windows","`C:\\Users\\Amara\\Documents\\minutes.docx`"],
        ["Mac","`/Users/amara/Documents/minutes.docx`"],
        ["Android","`/storage/emulated/0/Documents/minutes.docx`, shown as Internal storage › Documents"],
        ["iPhone, Chromebook","On My iPhone › Documents, or My files › Downloads"]
      ]},
      "Notice three things. Windows starts with a drive letter, and the others start at `/`. Windows uses backslashes `\\`; everything else, web addresses included, uses forward slashes `/`. Phones and Chromebooks show a **breadcrumb** at the top of the file app (Internal storage › Documents) instead of a typed path. It is the same route.",
      "Because slashes separate folders, avoid them in file names. Windows refuses `\\ / : * ? \" < > |` in names.",
      {ex:"Path: /Users/kenji/Documents/Shop/2026/invoices/2026-03-04_invoice_0147.pdf\nRead it as: start at the top → Users → kenji’s home folder → Documents → Shop → 2026 → invoices → the file.\nThe folder that directly holds the file is the last one before the file name: invoices.", label:"Worked example: reading a path", mono:true},
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "Write the path of the `practice` folder you made.",
      {list:[
        "**Android:** open the folder. The breadcrumb at the top shows the route, such as **Internal storage › practice**.",
        "**iPhone:** open the folder. Tap and hold the back arrow at the top left to see the folders above it.",
        "**Windows:** open the folder and click once in the address bar at the top. The full path appears, such as `C:\\Users\\Amara\\Documents\\practice`.",
        "**Mac:** choose **View → Show Path Bar** in Finder. The route appears at the bottom.",
        "**Chromebook:** the breadcrumb at the top of **Files** shows **My files › practice**."
      ]},
      "**What you should have:** a route that ends in `practice`, with one or more folders before it. On a phone it is often just two parts: **Internal storage › practice** or **On My iPhone › practice**."
    ]},
    {h:"Save into the folder you choose", body:[
      "Most lost files are not lost. They were saved somewhere the person didn’t choose. The fix is **Save As**: every time you save a new file, look at **where** it is going before you press Save.",
      "The Save As window has the same parts everywhere: a **name** box, a **location** (a list of folders, or a **Where** menu on a Mac), and a **Save** button. Choose the folder first, then the name, then save.",
      {ex:"Oluwaseun opens a form from an email, fills it in and presses Save. It goes to Downloads as `form (2).pdf`.\nNext time he uses Save As: he chooses Documents › Tax › 2026, types `2026-04-10_tax-form.pdf`, and presses Save. He can find it a year later.", label:"Worked example"},
      {h:"Your turn 3 · works on an iPhone or a computer · about 6 minutes"},
      "Save a new file into your `practice` folder, choosing the folder yourself.",
      {list:[
        "**iPhone:** in **Photos**, open a screenshot, tap share → **Save to Files**. Tap **On My iPhone** → **practice**, then **Save**.",
        "**Windows 11 and 10:** open **Notepad**, type one line, then **File → Save as**. On the left, choose **Documents**, open **practice**, type the name `hello.txt` and select **Save**.",
        "**Mac:** open **TextEdit**, choose **File → New**, type one line, then **Format → Make Plain Text**. Choose **File → Save**, type `hello`, choose **practice** in the **Where** menu, and click **Save**.",
        "**Chromebook:** open the **Text** app, type one line, press [[kbd:Ctrl]] + [[kbd:S]], choose **My files › practice**, name it `hello.txt` and select **Save**.",
        "**Android only, no computer:** with Files by Google, Your turn 1 already put a file in `practice`. Open the folder and check it is there. **Samsung (My Files):** open **Images** → **Screenshots**, touch and hold one → **Copy**, then open **Internal storage** → **practice** → **Copy here**."
      ]},
      "**Check:** open the `practice` folder in your file app. The new file is inside, with the name you typed. If it isn’t, look in **Downloads** or **Documents**: that is where it went instead, and that is the trap this section is about."
    ]}
   ],
   try:[
    {id:"t1u2-l2-x1", after:3, type:"order", q:"Put the parts of this Windows path in order, from the top of the tree down to the file.", items:[
      {t:"C:\\", why:"The drive letter is the root on Windows: every path on that drive starts here."},
      {t:"Users", why:"The folder that holds every person’s home folder."},
      {t:"Priya", why:"Priya’s home folder, named after her user account."},
      {t:"Documents", why:"A standard folder inside her home folder."},
      {t:"Garden club", why:"A subfolder she made inside Documents."},
      {t:"minutes.docx", why:"The file itself comes last: it’s the leaf at the end of the route."}]},
    {id:"t1u2-l2-x4", after:3, type:"mcq", q:"Which of these is a correctly written Mac path?", options:[
      {t:"`/Users/sione/Pictures/2026/fale.jpg`", ok:true, why:"Starts at the root `/`, uses forward slashes, and runs from Users to the home folder to the file."},
      {t:"`C:\\Users\\sione\\Pictures\\fale.jpg`", why:"That’s a Windows path: drive letter and backslashes."},
      {t:"Users > sione > Pictures > fale.jpg", why:"That’s a breadcrumb, the way some apps display a location, not a path a program can use."},
      {t:"`sione/Pictures:fale.jpg`", why:"It doesn’t start at the root and mixes in a colon, which isn’t a folder separator."}]},
    {id:"t1u2-l2-x6", after:2, type:"match", q:"Match each place to what it’s best used for.", pairs:[
      ["Downloads","A landing spot to sort out regularly","Browsers save here by default; move things on to where they belong."],
      ["Documents","Organized subfolders for lasting work","The standard place for your own files."],
      ["Desktop","Today’s work only","Visible all the time, so it quickly becomes cluttered."],
      ["Home folder","The folder that holds all your personal folders","Named after your user account; Documents, Desktop and Downloads are inside it."],
      ["Photos library (iPhone)","Camera photos, kept inside the Photos app","Photos are kept in the app’s library, not in the Files app, until you save a copy to Files."]]},
    {id:"t1u2-l2-x8", after:4, type:"explain", q:"A colleague says “the file’s in Documents”, but you can’t find it. Explain why that isn’t enough, and how a path fixes the problem.", size:"2–3 sentences", hint:"How many folders called Documents might you have?", model:"“Documents” is vague, because there may be several folders with that name: one on the computer, one in OneDrive, one on a USB stick. A path is the file’s full address. It lists every folder from the top down to the file itself, in order, with a separator between each. The top is a drive letter such as `C:` on Windows, or `/` on a Mac or Chromebook. A path is like a postal address from country to apartment number. It points to exactly one place, so a person or a program can find it.", points:["Says several folders can share the same name","Says a path lists every folder from the top down to the file","Says a path points to exactly one place (or compares it to a postal address)"]}
   ],
   apply:{
    intro:"Tidy one small corner of your device. Choose your device with the buttons above the steps (on a phone or tablet: **Phone or tablet**).",
    tasks:[
     {t:"Sort your ten newest downloads (works on a phone, about 15 minutes)", how:{
       phone:["**Android:** open **Files by Google** (or **My Files**) → **Downloads**. Tap the sort button and choose newest first (**Date**, newest on top). Names vary by app.","**iPhone:** open **Files** → **Browse** → **Downloads** (in **On My iPhone** or **iCloud Drive**). Tap **⋯** and sort by **Date**.","Look at the ten newest files only. For each one, decide: keep it (it goes into a proper folder in Lesson 5), delete it, or leave it for later.","Write down how many you will keep and how many you will delete. Don’t move anything yet: Lesson 5 shows how."],
       win:["Open **File Explorer** → **Downloads**. Click the **Date modified** column heading so the newest file is at the top.","Look at the ten newest files only. Decide for each: keep, delete, or later.","Write down how many you will keep and how many you will delete. Lesson 5 shows how to move them."],
       mac:["Open **Finder** → **Downloads**. Choose **View → as List**, then click the **Date Added** column so the newest is at the top.","Look at the ten newest files only. Decide for each: keep, delete, or later.","Write down how many you will keep and how many you will delete. Lesson 5 shows how to move them."],
       chromeos:["Open **Files** → **My files** → **Downloads**. Switch to list view and click **Date modified**.","Look at the ten newest files only. Decide for each: keep, delete, or later. Remember that a Chromebook may delete downloads when space runs low.","Write down how many you will keep and how many you will delete."]
     }, write:"How many of your ten newest downloads you will keep, delete or leave for later."}
    ],
    proof:"A folder called `practice`, the path to it written down, and one file you saved into it yourself. Your plan for your ten newest downloads."
   },
   read:[
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Using and Organizing Folders and Files” (What Is a Folder?)"},
    {book:"ics", where:"Chapter 6, Section 6.5 “File Systems”", note:"Explains directories and how an operating system looks up a file by its path."}
   ]
  },
  /* ================= LESSON 5 · Copy, move, delete and restore (new, split from the old Lesson 2) ================= */
  {id:"t1u2-l9", title:"Copy, move, delete and get it back", minutes:70,
   hook:{q:"Dragging a file with the mouse sometimes moves it and sometimes copies it. How can you tell which will happen before you let go?", options:["You can’t: you find out afterwards","From the small label next to the pointer as you drag","From the file’s size","From the color of the file’s icon"], answer:1, reveal:"**From the small label next to the pointer.** While you drag, it says something like “Move to Documents” or “Copy to …” (on a Mac, a green plus sign means copy). Which one you get depends on where you drop the file. This lesson explains that rule, how copy and move work on a phone, and how to get a deleted file back."},
   goals:["Tell copying from moving, and do each on purpose on a phone and a computer","Undo a wrong move, rename or delete","Restore a deleted file from the bin on your device","Know which deletions skip the bin"],
   learn:[
    {h:"Copy or move?", body:[
      {lead:"**Copying** makes a second, separate file; the original stays where it was. **Moving** changes a file’s place; afterwards there is still only one."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. Your turns 1 and 3 **work on a phone**. Your turn 2 needs a computer.",
      "Both are useful. Mixing them up causes confusion. If you copy a file and then edit one copy, the other copy does not change.",
      {"fig":"<svg viewBox=\"0 0 340 268\"><defs><marker id=\"t1u2-l9-mk\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><text x=\"170\" y=\"20\" text-anchor=\"middle\">Copy</text><rect class=\"d-lup\" x=\"14\" y=\"32\" width=\"124\" height=\"72\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"76\" y=\"52\" text-anchor=\"middle\">Screenshots</text><rect class=\"d-gold\" x=\"54\" y=\"62\" width=\"44\" height=\"32\" rx=\"4\" stroke-width=\"2\"/><text x=\"76\" y=\"83\" text-anchor=\"middle\">A</text><path class=\"d-ink\" d=\"M142,68 L196,68\" stroke-width=\"2\" marker-end=\"url(#t1u2-l9-mk)\"/><rect class=\"d-sage\" x=\"202\" y=\"32\" width=\"124\" height=\"72\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"264\" y=\"52\" text-anchor=\"middle\">practice</text><rect class=\"d-gold\" x=\"242\" y=\"62\" width=\"44\" height=\"32\" rx=\"4\" stroke-width=\"2\"/><text x=\"264\" y=\"83\" text-anchor=\"middle\">A</text><text class=\"s\" x=\"170\" y=\"124\" text-anchor=\"middle\">A stays. A second, separate A appears.</text><text x=\"170\" y=\"156\" text-anchor=\"middle\">Move</text><rect class=\"d-lup\" x=\"14\" y=\"168\" width=\"124\" height=\"72\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"76\" y=\"188\" text-anchor=\"middle\">Screenshots</text><text class=\"s\" x=\"76\" y=\"219\" text-anchor=\"middle\">(empty)</text><path class=\"d-ink\" d=\"M142,204 L196,204\" stroke-width=\"2\" marker-end=\"url(#t1u2-l9-mk)\"/><rect class=\"d-sage\" x=\"202\" y=\"168\" width=\"124\" height=\"72\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"264\" y=\"188\" text-anchor=\"middle\">practice</text><rect class=\"d-gold\" x=\"242\" y=\"198\" width=\"44\" height=\"32\" rx=\"4\" stroke-width=\"2\"/><text x=\"264\" y=\"219\" text-anchor=\"middle\">B</text><text class=\"s\" x=\"170\" y=\"260\" text-anchor=\"middle\">B leaves its old place. Still only one B.</text></svg>","alt":"Diagram in two rows. Copy: file A is in the Screenshots folder; an arrow points to the practice folder, which now also holds A, while the original A stays in Screenshots. Move: file B has left the Screenshots folder, which is empty, and is now only in the practice folder.","cap":"Copying leaves the original and adds a second file. Moving changes the place, and there is still only one file."},
      {table:[
        ["Device","Copy","Move"],
        ["Android (Files by Google)","Select → **⋮** → **Copy to**","Select → **⋮** → **Move to**"],
        ["Samsung (My Files)","Touch and hold → **Copy**","Touch and hold → **Move**"],
        ["iPhone (Files)","Touch and hold → **Copy**, then paste","Touch and hold → **Move**"],
        ["Windows, Chromebook","[[kbd:Ctrl]] + [[kbd:C]], then [[kbd:Ctrl]] + [[kbd:V]]","[[kbd:Ctrl]] + [[kbd:X]] (cut), then [[kbd:Ctrl]] + [[kbd:V]]"],
        ["Mac","[[kbd:Cmd]] + [[kbd:C]], then [[kbd:Cmd]] + [[kbd:V]]","[[kbd:Cmd]] + [[kbd:C]], then [[kbd:Option]] + [[kbd:Cmd]] + [[kbd:V]]"]
      ]},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Copy one screenshot into `practice`, then move a second one there. Count the results.",
      {list:[
        "**Android (Files by Google):** open **Images** → **Screenshots**. Touch and hold one, tap **⋮** → **Copy to** → **Internal storage** → **practice** → **Copy here**. Then touch and hold a different screenshot → **⋮** → **Move to** → the same folder → **Move here**.",
        "**Samsung (My Files):** open **Images** → **Screenshots**. Touch and hold one → **Copy**, open **Internal storage** → **practice** → **Copy here**. Do the same with another one using **Move**.",
        "**iPhone (Files):** open **On My iPhone** → **practice**. Touch and hold the screenshot you saved there in Lesson 4 → **Duplicate**. Then touch and hold the copy → **Move** → **On My iPhone** → **Move**."
      ]},
      "**What you should see (Android):** the Screenshots album still has the copied screenshot, but **not** the moved one. `practice` has both. **iPhone:** `practice` now has one file again, and the moved copy is in **On My iPhone**. Button names can differ a little between app versions."
    ]},
    {h:"Dragging on a computer, and undo", body:[
      "On a computer, **dragging** surprises people, because the result depends on where you drop the file:",
      {list:[
        "Drag to another folder **on the same drive** → the file is **moved**.",
        "Drag to a **different drive** (a USB stick, external drive or memory card) → the file is **copied**; the original stays.",
        "Windows: hold [[kbd:Ctrl]] while dragging to force a copy, or [[kbd:Shift]] to force a move. Mac: hold [[kbd:Option]] to force a copy, or [[kbd:Cmd]] to move to another drive."
      ]},
      "While you drag, a small label next to the pointer says “Move to Documents” or “Copy to USB drive”. On a Mac, a green plus sign means copy. It tells you what will happen before you let go.",
      "Made a mistake? Press [[kbd:Ctrl]] + [[kbd:Z]] (Mac: [[kbd:Cmd]] + [[kbd:Z]]) straight away in File Explorer or Finder. It undoes the last move, rename or delete. Phone file apps usually show an **Undo** button for a few seconds instead.",
      {warn:"Copying files to a USB stick and then deleting them from the computer leaves only one copy, on the stick, the easiest thing you own to lose. It is not a backup unless two copies remain (Lesson 9)."},
      {h:"Your turn 2 · needs a computer · about 5 minutes"},
      "Watch the label. In your `practice` folder on the computer (make one in **Documents** if you only made it on your phone), make a second folder called `test`. Drag `hello.txt` (or any file) onto `test`, but **don’t let go** yet. Read the label. Let go, then press [[kbd:Ctrl]] + [[kbd:Z]] (Mac: [[kbd:Cmd]] + [[kbd:Z]]).",
      "**What you should see:** the label says **Move to test** (Mac: no plus sign). After you let go, the file is only inside `test`. After undo, it is back where it was. Now try again holding [[kbd:Ctrl]] (Mac: [[kbd:Option]]): the label changes to **Copy**."
    ]},
    {h:"Shortcuts: signs, not files", body:[
      "A [[shortcut]] (Windows and Chromebook) or **alias** (Mac) is a small pointer that opens something stored elsewhere. It is like a sign saying “the cups are in the kitchen”. It is not the cups. Phones have the same idea: an app icon on the home screen is a shortcut to the app.",
      {list:["Deleting the shortcut leaves the real file untouched.","Deleting or moving the real file can break the shortcut.","Copying a shortcut to a USB stick copies only the sign. The real file is not on the stick."]},
      "Shortcut icons on Windows and Mac have a small curved arrow, so you can tell them apart."
    ]},
    {h:"The bin: your undo for deleting", body:[
      "When you delete a file normally, it is not destroyed at once. It goes to a bin, so you can get it back. The name differs by device:",
      {table:[
        ["Device","Where deleted files go","How long"],
        ["Android (Files by Google)","Menu (**☰**) → **Trash**","30 days"],
        ["Samsung (My Files)","**Recycle bin**","30 days"],
        ["iPhone (Files)","**Browse** → **Recently Deleted**","30 days"],
        ["Windows","[[recycle-bin|Recycle Bin]] on the desktop","Until emptied or full"],
        ["Mac","**Trash** in the Dock","Until emptied, or 30 days if you turned that on"],
        ["Chromebook","**Files** → **Trash**","30 days"]
      ]},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Delete the screenshot copy in `practice`, then get it back.",
      {list:[
        "**Android (Files by Google):** select the file, tap the bin icon → **Move 1 file to Trash**. Then tap **☰** → **Trash**, select the file and tap **Restore**.",
        "**Samsung (My Files):** touch and hold the file → **Delete** → **Move to Recycle bin**. Then open **My Files** → **Recycle bin** → **Edit**, select it and tap **Restore**.",
        "**iPhone (Files):** touch and hold the file → **Delete**. Then **Browse** → **Recently Deleted**, touch and hold the file → **Recover**.",
        "**Windows:** select the file and press [[kbd:Delete]]. Open **Recycle Bin**, right-click the file → **Restore**.",
        "**Mac:** drag the file to the **Trash**. Open the Trash, select the file → **File → Put Back**.",
        "**Chromebook:** right-click → **Move to trash**. Open **Trash**, select it → **Restore from trash**."
      ]},
      "**Check:** the file is back in `practice` with its old name. Restored files return to the folder they were deleted from.",
      {warn:"Some deletions skip the bin. On Windows: [[kbd:Shift]] + [[kbd:Delete]], and files deleted from many USB sticks and memory cards. On a Mac: **Delete Immediately**. On any device: emptying the bin, or deleting from the bin itself. Cloud services have their own separate bins (Lesson 9)."},
      {key:"The bin is a safety net for recent mistakes. It is on the same device, so it doesn’t help if the device is lost, stolen or broken."}
    ]}
   ],
   try:[
    {id:"t1u2-l2-x2", after:1, type:"mcq", q:"Yến drags `essay.docx` from her laptop’s Documents folder onto her USB stick. What is now true?", options:[
      {t:"There are two copies: one on the laptop and one on the stick", ok:true, why:"Dragging to a different drive copies by default. The original stays in Documents."},
      {t:"The file has moved; it’s now only on the stick", why:"That’s what happens when you drag within the same drive. Between drives, the default is to copy."},
      {t:"Only a shortcut was put on the stick", why:"Dragging copies the actual file. A shortcut is only made if you ask for one (for example, holding Alt on Windows)."},
      {t:"The stick now syncs with the laptop automatically", why:"Copying is a one-time action. If Yến edits the laptop copy, the stick copy won’t change."}]},
    {id:"t1u2-l2-x3", after:1, type:"sort", q:"Does each action move the file (one copy, new place) or copy it (original stays)?", buckets:["Moves","Copies"], items:[
      {t:"Dragging a file into another folder on the same drive", b:0, why:"Same drive, so the default is move."},
      {t:"Dragging a file onto an external drive", b:1, why:"Different drive, so the default is copy."},
      {t:"Ctrl + X, then Ctrl + V on Windows", b:0, why:"X is cut: the file leaves its old place when you paste."},
      {t:"Ctrl + C, then Ctrl + V", b:1, why:"C is copy: the original stays."},
      {t:"Holding Option while dragging in Finder on a Mac", b:1, why:"Option forces a copy, even within the same drive. A green plus sign appears."},
      {t:"Cmd + C, then Option + Cmd + V on a Mac", b:0, why:"Adding Option at paste time turns the copy into a move."}]},
    {id:"t1u2-l2-x5", after:2, type:"mcq", q:"Dmitri has a shortcut on his desktop to `Budget 2026.xlsx`, which is in Documents. He deletes the shortcut. What happens to the spreadsheet?", options:[
      {t:"Nothing; deleting a shortcut only removes the pointer", ok:true, why:"A shortcut is a signpost, not the file. The spreadsheet is still in Documents."},
      {t:"The spreadsheet goes to the Recycle Bin too", why:"Only the shortcut file goes to the bin. The real file is separate."},
      {t:"The spreadsheet is deleted permanently", why:"Deleting a shortcut never deletes its target."},
      {t:"The spreadsheet moves to the desktop", why:"Nothing moves; the shortcut just pointed at it."}]},
    {id:"t1u2-l2-x7", after:3, type:"mcq", q:"Lucía deletes a folder of photos from a USB stick on her Windows laptop, then realizes she needed them. She opens the Recycle Bin. What will she most likely find?", options:[
      {t:"Not the photos: on many USB sticks, deletions skip the bin", ok:true, why:"Windows usually deletes removable-drive files immediately. Her best hope is another copy elsewhere, which is why backups matter."},
      {t:"The photos, ready to restore", why:"That’s true for the laptop’s own drive, but files on most USB sticks bypass the bin on Windows."},
      {t:"A shortcut to the photos", why:"The Recycle Bin holds deleted files, not shortcuts to them."},
      {t:"The photos, but only for 24 hours after they were deleted", why:"There’s no 24-hour rule here; they never went to the bin at all."}]}
   ],
   apply:{
    intro:"Finish the clean-up you planned in Lesson 4. Choose your device with the buttons above the steps.",
    tasks:[
     {t:"Move your keepers out of Downloads (works on a phone, about 15 minutes)", how:{
       phone:["Open **Downloads** in your file app, newest first.","Make one folder for the files you decided to keep, for example **Documents › 2026** (Lesson 4, Your turn 1).","**Move** (not copy) each keeper into it. **Delete** the files you don’t need.","Open the bin and check the deleted ones are there, in case you change your mind in the next 30 days."],
       win:["Open **Downloads**, sorted by **Date modified**.","Make a folder for your keepers inside **Documents**.","Drag each keeper into it (same drive, so it moves). Delete the others.","Open the **Recycle Bin** and check the deleted files are there."],
       mac:["Open **Downloads**, sorted by **Date Added**.","Make a folder for your keepers inside **Documents**.","Drag each keeper into it (same drive, so it moves). Move the others to the Trash.","Open the **Trash** and check the deleted files are there."],
       chromeos:["Open **Files** → **Downloads**, sorted by **Date modified**.","Make a folder for your keepers in **Google Drive** (so they are also kept online) or in **My files**.","Move each keeper there. Move the others to the trash.","Open **Trash** and check they are there."]
     }, write:"How many files you moved, how many you deleted, and the name of the folder you moved them to."}
    ],
    proof:"Your `practice` folder with one copied and one moved screenshot. A deleted file you restored from the bin. On a computer: the drag label you saw, and an undo. Downloads with your ten newest files sorted out."
   },
   read:[
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Using and Organizing Folders and Files” (Moving and Deleting a File, Recovering a File)"}
   ]
  },
  /* ================= LESSON 6 · Naming and organizing ================= */
  {id:"t1u2-l3", title:"Naming and organizing", minutes:75,
   hook:{q:"A file is named `05-06-2026_minutes`. Which day was the meeting?", options:["May 6, 2026","June 5, 2026","It depends which country it was written in","It isn’t a real date"], answer:2, reveal:"**It depends on the country.** Some places read it as June 5, others as May 6, so the name alone can’t tell you. The fix is the international format, year then month then day (`2026-06-05` for June 5), which also sorts neatly into time order. This lesson shows that and the other naming habits that end the “final_FINAL” mess."},
   goals:["Name files so they sort in date and version order and make sense to others","Use YYYY-MM-DD dates and zero-padded version numbers","Set up a simple folder structure for a project, a household or a small business","Decide when tags or albums help more than folders"],
   learn:[
    {h:"Why names matter", body:[
      {lead:"Picture a folder holding `report.docx`, `report final.docx`, `report final FINAL.docx` and `Copy of report final v2 USE THIS.docx`."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. Everything **works on a phone**. You will use your `practice` folder from Lesson 4.",
      "Which one went to the client? Nobody knows, including the person who made them. People call this mess the “final_FINAL problem”. It costs real time: you send the wrong version, redo work and lose track of what was agreed.",
      "Good names fix most of this, and they cost nothing. Research data managers at universities worked out a set of habits. The same habits work for a family’s tax papers or a café’s invoices. A good name has three qualities:",
      {list:["**People can read it.** It says what the file is, in words you’ll still understand next year: `garden-club_budget` beats `gcb` or `stuff`.","**Every system can handle it.** It avoids characters that some systems refuse or that break web links (the table later in this lesson lists them).","**It sorts in a useful order.** Sorted by name, the files line up in date or version order by themselves."]},
      {key:"A good file name answers three questions without opening the file: **what is it, when is it from, and which version is it?**"}
    ]},
    {h:"Dates: write them as YYYY-MM-DD", body:[
      "Is `03-04-2026` March 4 or April 3? It depends on the country. The international standard [[iso-8601]] removes the doubt: **year, then month, then day, with leading zeros**: `2026-04-03`. Some people use the short form `20260403`. Pick one and keep to it.",
      "ISO dates have a second, useful property. When you sort them as plain text, they also sort **in time order**, because the biggest unit comes first.",
      {table:[
        ["Day-month-year names, sorted","ISO names, sorted"],
        ["02-03-2026_minutes","2025-11-30_minutes"],
        ["15-01-2026_minutes","2026-01-15_minutes"],
        ["30-11-2025_minutes","2026-03-02_minutes"]
      ]},
      "On the left, sorting mixes up the years. On the right, the order is the timeline.",
      {tip:"Put the date at the **start** when time order matters most (meeting notes, invoices, photos of an event). Put the topic first when you mostly look for files by subject."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Rename the screenshot in your `practice` folder using today’s date. For example, on April 3, 2026: `2026-04-03_practice-screenshot`. Change only the part **before** the dot.",
      {list:[
        "**Android (Files by Google):** touch and hold the file → **⋮** → **Rename**. **Samsung (My Files):** touch and hold → **More** → **Rename**.",
        "**iPhone (Files):** touch and hold the file → **Rename**.",
        "**Windows 11 and 10:** select the file and press [[kbd:F2]]. **Mac:** select it and press [[kbd:Return]]. **Chromebook:** select it and press [[kbd:Ctrl]] + [[kbd:Enter]]."
      ]},
      "**Check:** the name starts with four digits for the year, then the month and day with leading zeros, and still ends in `.png` (or `.jpg`)."
    ]},
    {h:"Versions: numbers with leading zeros, not “final”", body:[
      "“Final” is a promise that the future rarely keeps. Instead, number your versions: `v01`, `v02`, `v03`. When one version is the agreed one, record that somewhere other than the name: a note in the document, a folder called `sent`, or a copy such as `2026-05-30_grant-application_v07_sent.pdf`.",
      "Why the leading zero? Many programs sort names **character by character**, like a dictionary. They compare `v1` and `v10` one character at a time: `v`, then `1`, then `0` against nothing. So the list comes out as `v1, v10, v11, v2, v3`. With zero-padding (`v01, v02 … v10`), every program sorts correctly.",
      {ex:"Character by character:  plan_v1  plan_v10  plan_v11  plan_v2  plan_v3\nWith leading zeros:      plan_v01  plan_v02  plan_v03  plan_v10  plan_v11", label:"Worked example", mono:true},
      "Windows File Explorer and Mac Finder are clever: they sort numbers inside names by value, so `v2` comes before `v10` there. But websites, cloud upload lists, zip listings and many phone apps don’t. Pad with zeros, and the order is right everywhere. Use enough digits for the biggest number you expect: two digits reach 99, three reach 999.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "On paper or in a note, sort these five names **character by character**, the way a website would. Then write how you would rename them.",
      {ex:"photo_12.jpg\nphoto_3.jpg\nphoto_1.jpg\nphoto_20.jpg\nphoto_2.jpg", label:"Your five names", mono:true},
      "**Answer:** character by character the order is `photo_1, photo_12, photo_2, photo_20, photo_3`. Renamed with two digits (`photo_01, photo_02, photo_03, photo_12, photo_20`), they sort in number order everywhere. If you put `photo_2` before `photo_12`, you sorted by value, like Finder or File Explorer. Look again at the first character after the underscore."
    ]},
    {h:"Characters to avoid", body:[
      {table:[
        ["Avoid","Why","Use instead"],
        ["Spaces","Break some links and older apps; web links turn them into `%20`","Hyphens `-` or underscores `_`"],
        ["`/ \\ : * ? \" < > |`","Windows refuses them; slashes separate folders","Leave them out"],
        ["`& $ # % ! @ ( ) [ ]`","Have special meanings in web addresses","Leave them out"],
        ["Accented letters (é, ñ, ü)","Usually fine on modern systems; can be garbled between systems","Plain letters, if you share files widely"],
        ["Very long names","Get cut off on screen; paths have length limits","About 25 to 40 characters"]
      ]},
      "Names in your own writing system (Japanese, Arabic, Hindi and so on) are fine for your own files on modern devices. For files you send to many people or upload to websites, plain Latin letters and digits cause the fewest problems.",
      "A common pattern: **underscores separate the parts** of a name (date, project, description, version), and **hyphens join words inside a part**: `2026-03-04_food-bank_shift-plan_v02.xlsx`. What matters most is using one pattern every time.",
      {"fig":"<svg viewBox=\"0 0 340 228\"><text x=\"170\" y=\"22\" text-anchor=\"middle\">Anatomy of a well-made file name</text><rect class=\"d-gold\" x=\"36.8\" y=\"38\" width=\"103.9\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"88.8\" y=\"63\" text-anchor=\"middle\">2026-03-04</text><text x=\"147.3\" y=\"63\" text-anchor=\"middle\">_</text><rect class=\"d-lup\" x=\"153.9\" y=\"38\" width=\"94.4\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"201.2\" y=\"63\" text-anchor=\"middle\">food-bank</text><text x=\"255\" y=\"63\" text-anchor=\"middle\">_</text><text class=\"s\" x=\"88.8\" y=\"96\" text-anchor=\"middle\">when (ISO 8601)</text><text class=\"s\" x=\"201.2\" y=\"96\" text-anchor=\"middle\">project</text><rect class=\"d-sage\" x=\"36.8\" y=\"110\" width=\"132.2\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"102.9\" y=\"135\" text-anchor=\"middle\">shift-plan</text><text x=\"175.7\" y=\"135\" text-anchor=\"middle\">_</text><rect class=\"d-rose\" x=\"182.3\" y=\"110\" width=\"51\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"207.8\" y=\"135\" text-anchor=\"middle\">v02</text><rect class=\"d-soft\" x=\"237.1\" y=\"110\" width=\"66.1\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"270.1\" y=\"135\" text-anchor=\"middle\">.xlsx</text><text class=\"s\" x=\"102.9\" y=\"168\" text-anchor=\"middle\">what it is</text><text class=\"s\" x=\"207.8\" y=\"168\" text-anchor=\"middle\">version</text><text class=\"s\" x=\"270.1\" y=\"168\" text-anchor=\"middle\">format</text><text class=\"s\" x=\"170\" y=\"196\" text-anchor=\"middle\">underscores between parts</text><text class=\"s\" x=\"170\" y=\"214\" text-anchor=\"middle\">hyphens inside a part · no spaces</text></svg>","alt":"The name 2026-03-04_food-bank_shift-plan_v02.xlsx split over two rows into five labeled boxes. The boxes show the date in ISO 8601 format, the project, a description, the version number with a leading zero, and the extension that shows the format.","cap":"Each part answers a question. Underscores separate the parts; hyphens join words inside a part."}
    ]},
    {h:"A simple folder structure", body:[
      "Names do most of the work, but folders give everything a home. A good structure is **shallow** (three or four levels at most), **predictable** (the same pattern for every project or year) and **boring**.",
      {ex:"2026_food-bank-survey/\n  00_README.txt   ← what this is, what codes mean\n  01_admin/       ← plans, budgets, agreements\n  02_raw-data/    ← originals, never edited\n  03_working/     ← drafts in progress\n  04_outputs/     ← finished reports\n  99_archive/     ← old versions", label:"Worked example: one project", mono:true},
      "The numbers at the front keep the folders in a sensible order instead of alphabetical order. The `README` file is a short plain-text note that explains the project and any short codes. It is the most useful thing you can leave for a colleague or your future self.",
      {ex:"Household/\n  2026_bills/\n  2026_tax/\n  insurance/\nPhotos/\n  2025/\n    2025-08-12_lake-trip/\n    2025-12-25_family-dinner/", label:"Worked example: at home", mono:true},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Inside `practice`, build a small structure for one real area of your life (a club, a year of bills, a trip). Make a top folder with an ISO year, and three numbered subfolders.",
      {ex:"2026_household/\n  01_bills/\n  02_tax/\n  03_receipts/", label:"Example", mono:true},
      "Use the folder steps from Lesson 4, Your turn 1. **Check:** open the top folder. The three subfolders are listed in your number order, 01, 02, 03, whatever their names are.",
      {tip:"Don’t reorganize everything at once. Start new work in the new structure, and move old files over only when you use them."}
    ]},
    {h:"Tags and albums vs folders", body:[
      "A folder puts a file in **one** place. Life is not always that tidy: a photo of Grandma at the beach belongs in both “Grandma” and “Beach 2025”. Copying it into two folders makes two files that drift apart (crop one, and the other stays uncropped).",
      "**Tags** (also called labels) and **albums** solve this. The file stays in one place but belongs to several groups, and you can list everything in a group. Examples: albums in photo apps (Google Photos, Samsung Gallery, iPhone Photos), Finder tags on a Mac, labels in Gmail.",
      {table:[
        ["","Folders","Tags and albums"],
        ["A file can be in…","One place","Many groups at once"],
        ["Works everywhere?","Yes, on every system and copy","Often only inside one app; may be lost when files are copied"],
        ["Best for","The main structure: project, year, client","Themes across folders: people, topics, “to do”"]
      ]},
      {key:"Use folders for the main structure and names for the detail. Add tags or albums for themes across folders, but don’t rely on them alone if the files will be moved, shared or backed up somewhere else."}
    ]}
   ],
   try:[
    {id:"t1u2-l3-x8", after:1, type:"explain", q:"Explain why naming files with dates written as YYYY-MM-DD (for example `2026-04-03_minutes.docx`) works better than dates like `03-04-2026`.", hint:"Think about two things: what the date means in different countries, and what happens when a folder sorts names alphabetically.", model:"A date like `03-04-2026` is ambiguous. It is the 3rd of April in some countries and the 4th of March in others. Writing year, then month, then day (the ISO 8601 standard) means the same thing everywhere. It also sorts properly. The biggest unit comes first, and leading zeros keep every date the same length. So sorting the names as plain text puts them in time order. With the day first, sorting mixes up different months and years.", points:["Says day-and-month order means different things in different countries","Names the year-month-day order (ISO 8601)","Explains that biggest-unit-first makes alphabetical order match time order","Mentions leading zeros (keeping the parts the same length)"]},
    {id:"t1u2-l3-x2", after:2, type:"mcq", q:"Kenji saved 12 drafts named `plan_v1.docx` to `plan_v12.docx`. He uploads them to a website that sorts names character by character. What appears directly after `plan_v1.docx`?", options:[
      {t:"plan_v10.docx", ok:true, why:"Character by character, “v1” followed by “0” comes before “v2”. Naming them v01–v12 would fix it."},
      {t:"plan_v2.docx", why:"That’s numeric order, which Windows File Explorer and macOS Finder use. But this site compares one character at a time, so v10, v11 and v12 come first."},
      {t:"plan_v12.docx", why:"After “plan_v1” the next character decides. “0” comes before “1” and “2”, so v10 is first."},
      {t:"plan_v11.docx", why:"v10 comes before v11, because “0” sorts before “1”."}]},
    {id:"t1u2-l3-x3", after:2, type:"number", q:"A lab will save up to 250 numbered samples, named like `sample_001`. What is the smallest number of digits that keeps every number the same length?", answer:3, tol:0, unit:"digits", why:"The largest number, 250, has three digits, so every number needs three: 001 to 250. Then character-by-character sorting matches numeric order.", wrongs:[
      {v:2, tol:0, why:"Two digits only reach 99. Sample 100 would have three digits and sort between 10 and 11."},
      {v:4, tol:0, why:"Four digits (0001) work, but they aren’t the smallest that does. Three are enough for up to 999."},
      {v:250, tol:0, why:"250 is the number of samples, not the number of digits. Count the digits in 250."}], hint2:"Count the digits in the biggest number you’ll need."},
    {id:"t1u2-l3-x1", after:3, type:"spot", q:"This is a shared folder on a community project. Tap the parts of the file names that break good naming practice.", ask:"breaks good naming practice", mono:true, parts:[
      {t:"2026-03-04", flag:false, why:"An ISO 8601 date: unambiguous and sorts in time order."},"_survey-results_",
      {t:"v03", flag:false, why:"A version number with a leading zero sorts correctly everywhere."},".csv\n","report ",
      {t:"final FINAL (2)", flag:true, why:"The final_FINAL problem: nobody can tell which version is which. Use version numbers and record the agreed one separately. It also has spaces and parentheses."},".docx\n","minutes ",
      {t:"03-04-26", flag:true, why:"Ambiguous date: 3 April or 4 March? Two-digit years add more doubt. Use 2026-04-03 (or whichever is meant) in ISO 8601 form."},".docx\n",
      {t:"Copy of ", flag:true, why:"An automatic name that says nothing about why the copy exists. Rename it to say what it is, or delete it."},"budget.xlsx\n",
      {t:"what-do-you-think?", flag:true, why:"The question mark is banned in Windows file names and has a special meaning in web addresses. The name also doesn’t say what the file is."},".docx\n","2026-02-11_",
      {t:"food-bank", flag:false, why:"A clear project name, with a hyphen joining the words: readable by people and machines."},"_schedule_v01.xlsx"]},
    {id:"t1u2-l3-x4", after:3, type:"mcq", q:"Fatima needs to name the minutes of the residents’ association meeting held on February 9, 2026, second draft. Which name follows the guidance best?", options:[
      {t:"`2026-02-09_residents-assoc_minutes_v02.docx`", ok:true, why:"ISO date first, clear project and content, padded version number, no spaces or special characters."},
      {t:"Minutes 9 Feb (draft 2).docx", why:"Spaces and parentheses, a date that won’t sort, and “draft 2” without a leading zero."},
      {t:"`09-02-2026_minutes_v2.docx`", why:"Day-month-year is ambiguous internationally and doesn’t sort in time order; v2 needs a leading zero."},
      {t:"`residents_association_minutes_final.docx`", why:"No date at all, and “final” will stop being true the moment someone suggests a change."}]},
    {id:"t1u2-l3-x6", after:3, type:"order", q:"Build a name following the recipe in this lesson. Put the parts in the recommended order.", items:[
      {t:"2026-05-30", why:"The ISO 8601 date goes first, so files sort into time order."},
      {t:"grant-application", why:"Next, the project or subject."},
      {t:"budget", why:"Then what this particular file is."},
      {t:"v07", why:"The padded version number goes near the end, so versions of the same file are listed together."},
      {t:".xlsx", why:"The extension always comes last; it’s added by the app when you save."}]},
    {id:"t1u2-l3-x5", after:4, type:"sort", q:"Sort these files into the project folders from the lesson.", buckets:["01_admin","02_raw-data","03_working","04_outputs"], items:[
      {t:"The funding agreement, saved as PDF", b:0, why:"Agreements, plans and budgets are admin."},
      {t:"The survey responses exactly as downloaded", b:1, why:"Original data goes in raw-data and is never edited, so you can always start again."},
      {t:"A spreadsheet where you are cleaning the survey data", b:2, why:"Work in progress belongs in working, separate from the untouched original."},
      {t:"The final report sent to the community board", b:3, why:"Finished, shared products go in outputs."},
      {t:"A draft chart you’re still adjusting", b:2, why:"Still changing, so it’s working material. Once final, a copy goes to outputs."},
      {t:"The project budget", b:0, why:"Budgets are admin."}]},
    {id:"t1u2-l3-x7", after:5, type:"mcq", q:"Lucía has a photo of her grandmother at the beach. She wants to find it when browsing “Grandma” and when browsing “Beach 2025”. What’s the best approach?", options:[
      {t:"Keep one copy and give it two tags or albums", ok:true, why:"Keep it in one folder and give it two tags (or put it in two albums in her photo app). One file, many groups: edits show up everywhere, and there’s no duplicate to drift apart."},
      {t:"Copy it into both folders", why:"Two separate files: crop or rotate one and the other stays unchanged, and backups store it twice."},
      {t:"Rename it to “Grandma Beach 2025” so search finds it", why:"A good name helps search, but it doesn’t put the photo in two browsing groups. Spaces in the name also break naming practice."},
      {t:"Put the Beach 2025 folder inside the Grandma folder", why:"Then every beach photo, even of other people, is filed under Grandma. Folders can’t express “belongs to both”."}]}
   ],
   apply:{
    intro:"Put the naming rules to work on something real. Choose your device with the buttons above the steps.",
    tasks:[
     {t:"Rename five of your own files using the recipe (works on a phone, about 10 minutes)", how:{
       phone:["Pick five files you will keep, such as the ones you moved out of Downloads in Lesson 5.","**Android:** touch and hold a file → **⋮** (Samsung: **More**) → **Rename**. **iPhone:** touch and hold → **Rename**.","Type a name such as `2026-03-04_topic_description_v01`. Change only the part before the dot."],
       win:["In **File Explorer**, select a file and press [[kbd:F2]].","Type a name such as `2026-03-04_topic_description_v01`. Change only the part before the dot."],
       mac:["In **Finder**, select a file and press [[kbd:Return]].","Type the new name, leaving the extension as it is."],
       chromeos:["In **Files**, select a file and press [[kbd:Ctrl]] + [[kbd:Enter]].","Type the new name and press [[kbd:Enter]]."]
     }, write:"Your five new names."},
     {t:"Group photos without copying them (optional, works on a phone, about 5 minutes)", how:["Open your photo app: **Photos** on iPhone, **Google Photos** or your maker’s **Gallery** on Android.","Make a new album (look for **Album** or **+ → Album**), and add three photos to it.","Check the photos are still in your main photo list too. An album groups photos without making copies."], write:"The name of your album."}
    ],
    proof:"A screenshot renamed with an ISO date. Your five names sorted character by character, and renamed with leading zeros. A numbered folder structure inside `practice`. Five of your own files renamed with the recipe."
   },
   read:[
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Best Practices in Using and Organizing Folders and Files” and “Tips for Organizing and Maintaining Files”"}
   ]
  },
  /* ================= LESSON 7 · The cloud and sync ================= */
  {id:"t1u2-l4", title:"The cloud and sync", minutes:75,
   hook:{q:"Your laptop’s cloud folder shows a 2 GB video, yet it takes up almost no space on the laptop. How can that be?", options:["The cloud app squeezes it down to almost nothing","It’s only a placeholder, and the real file stays in the cloud until you open it","The laptop leaves cloud files out of its storage count","The video file is damaged"], answer:1, reveal:"It’s a **placeholder**. Modern sync apps can keep files online-only: you see something that looks like the file, and the real thing downloads when you open it. Handy for saving space, but those files need the internet, and deleting one can delete it everywhere. This lesson explains which cloud you have, how sync works and how to free space safely."},
   goals:["Find out which cloud storage you already use, and how full it is","Explain how sync keeps copies identical, including deletions","Free space on a phone or computer without deleting the cloud copy","Recognize and fix a sync conflict"],
   learn:[
    {h:"Which cloud do you already have?", body:[
      {lead:"“The cloud” sounds weightless. It is buildings full of computers."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice. Everything **works on a phone**.",
      "When you save a file to [[cloud-storage]], it travels over the internet to a company’s **data centers**: large buildings of servers with their own power, cooling and guards. The company keeps several copies on different machines, so one broken disk doesn’t lose your file. A fair short definition: the [[cloud]] is **someone else’s computers, which you use through the internet**.",
      "Most people already have a cloud account through their phone or computer:",
      {table:[
        ["If you use…","You probably have","Free storage (checked Nov 2026)"],
        ["Android or a Chromebook","Google (Drive, Photos, Gmail)","Up to 15 GB, shared by Gmail, Drive and Photos"],
        ["iPhone or a Mac","Apple iCloud","5 GB, also used by iPhone backups and iCloud Photos"],
        ["Windows","Microsoft OneDrive","5 GB, shared by OneDrive files and photos and Outlook.com attachments"]
      ]},
      "Google’s help page says “up to” 15 GB. Since 2026, some new Google accounts start with 5 GB and get the full 15 GB only after a phone number is added. Paid plans give more. Plans and prices change, so check your own account.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Find which cloud you use and how full it is.",
      {list:[
        "**Google (Android):** open **Google Photos** or **Google Drive**, tap your profile picture (top right). The storage line shows, for example, “3.2 GB of 15 GB used”. Or visit **one.google.com/storage** in a browser.",
        "**iPhone:** open **Settings** → tap your name → **iCloud**. The bar at the top shows what is used and by what.",
        "**OneDrive (Windows or phone app):** open the OneDrive app or **onedrive.live.com**. The storage bar is at the bottom of the left menu (in the app: your profile picture)."
      ]},
      "**What you should have:** a number like “X GB of Y GB used”, and the biggest user (usually photos and videos, or backups). Write it down. If you have more than one account, write each."
    ]},
    {h:"How sync works", body:[
      "Most people use cloud storage through **[[sync]]** (short for synchronize). An app on each device keeps a local folder and the cloud copy identical. Change a file on your laptop, and the app uploads the change. Your phone then downloads it.",
      {"fig":"<svg viewBox=\"0 0 340 322\"><defs><marker id=\"t1u2-l4-mk\" viewBox=\"0 0 8 8\" refX=\"7\" refY=\"4\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0,0 L8,4 L0,8 z\"/></marker></defs><rect class=\"d-lup\" x=\"89.7\" y=\"10\" width=\"160.6\" height=\"70\" rx=\"30\" stroke-width=\"2\"/><text x=\"170\" y=\"40\" text-anchor=\"middle\">Cloud copy</text><text class=\"s\" x=\"170\" y=\"60\" text-anchor=\"middle\">provider’s data center</text><rect class=\"d-sage\" x=\"9.4\" y=\"170\" width=\"132.2\" height=\"60\" rx=\"8\" stroke-width=\"2\"/><text x=\"75.6\" y=\"196\" text-anchor=\"middle\">Laptop</text><text class=\"s\" x=\"75.6\" y=\"215\" text-anchor=\"middle\">local copy</text><rect class=\"d-sage\" x=\"198.3\" y=\"170\" width=\"132.2\" height=\"60\" rx=\"8\" stroke-width=\"2\"/><text x=\"264.4\" y=\"196\" text-anchor=\"middle\">Phone</text><text class=\"s\" x=\"264.4\" y=\"215\" text-anchor=\"middle\">local copy</text><path class=\"d-ink\" d=\"M85,167 L120.9,86\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t1u2-l4-mk)\"/><text class=\"s\" x=\"90.7\" y=\"122\" text-anchor=\"end\">1 upload</text><text class=\"s\" x=\"90.7\" y=\"138\" text-anchor=\"end\">change</text><path class=\"d-ink\" d=\"M219.1,84 L255,165\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#t1u2-l4-mk)\"/><text class=\"s\" x=\"249.3\" y=\"122\">2 download</text><text class=\"s\" x=\"249.3\" y=\"138\">change</text><rect class=\"d-rose\" x=\"28.3\" y=\"246\" width=\"283.3\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"270\" text-anchor=\"middle\">Edits, renames and deletions</text><text class=\"s\" x=\"170\" y=\"292\" text-anchor=\"middle\">all travel the same way</text></svg>","alt":"A laptop and a phone each hold a local copy. A change on the laptop is uploaded to the cloud copy (step 1), then downloaded to the phone (step 2). A note says edits, renames and deletions all travel the same way.","cap":"Sync copies every change, including mistakes and deletions, to every device."},
      "Three things follow from this design:",
      {list:["**Changes appear everywhere.** That is the point.","**Deletions appear everywhere too.** Delete a file on your phone, and it disappears from your laptop and from the cloud. Rename it, and it is renamed everywhere. A deleted file usually waits in the cloud service’s own bin, on its website or app, for about 30 days (Lesson 9).","**Sync needs the app to run and the device to be online.** A laptop that was off for a week catches up when it next connects. Until then, the copies differ."]},
      "Sync apps show their status with small icons: a cloud, a check mark, circling arrows for “syncing now”, or a red cross for “something is wrong”. Look at yours before you shut a laptop after saving something important.",
      {key:"Sync makes copies **identical**. That is great for working on several devices, and it is why sync on its own is not a backup (Lesson 9)."}
    ]},
    {h:"Online-only files, and freeing space safely", body:[
      "To save space, sync apps can keep some files **only in the cloud** and show a placeholder that looks like the file. Open it, and it downloads. This is often called [[files-on-demand]]. Each service names it differently:",
      {table:[
        ["Where","Free space safely","Keep a full copy on the device"],
        ["Google Photos (Android)","Profile → **Free up space on this device**","Don’t use Free up space"],
        ["iPhone Photos","**Optimize iPhone Storage** (Settings → your name → iCloud → Photos)","**Download and Keep Originals**"],
        ["OneDrive (Windows)","Right-click → **Free up space** (blue cloud icon)","Right-click → **Always keep on this device**"],
        ["iCloud Drive (Mac)","Control-click → **Remove Download**","Control-click → **Keep Downloaded**"],
        ["Google Drive (Chromebook, phone)","Online by default","Turn on **Available offline**"]
      ]},
      {ex:"Wei’s Android phone says “Storage full”. Google Photos shows that his photos are backed up.\nHe taps his profile picture → **Free up space on this device**. It offers to remove 4.1 GB.\nThe photos are deleted **from the phone only**. They stay in Google Photos, where he can still see them in the app or at photos.google.com. Photos from the last 30 days may stay on the phone.", label:"Worked example"},
      {warn:"Deleting is not the same as freeing space. If Wei had deleted the photos in Google Photos, they would be deleted from the cloud too. Microsoft’s help says the same for OneDrive: deleting an online-only file deletes it from all your devices and online. To save space, always use the **Free up space** or **Optimize** option."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Look at your phone’s space-saving setting. You don’t have to change anything.",
      {list:[
        "**Android (Google Photos):** tap your profile picture → **Free up space on this device**. Read how much it would free. Tap back if you don’t want to do it now.",
        "**iPhone:** **Settings** → your name → **iCloud** → **Photos**. See whether **Optimize iPhone Storage** or **Download and Keep Originals** is selected."
      ]},
      "**What you should have:** a number of GB that Google Photos could free (it may say 0 if nothing is backed up yet), or the name of your iPhone’s photo setting.",
      {tip:"Online-only files need the internet. Before a flight, mark what you need as available offline, and check one opens with Wi-Fi turned off."}
    ]},
    {h:"When the account is full", body:[
      "Every cloud account has a [[storage-quota]]. When it is full, new files stop uploading or syncing. Phone backups stop too. With Google, Gmail can also stop receiving mail, because it shares the same space. You will see warnings first.",
      {ex:"Sione has a free Google account with 15 GB.\nGmail uses 2.1 GB and Google Photos 10.4 GB.\nUsed: 2.1 + 10.4 = 12.5 GB.\nLeft for everything else: 15 − 12.5 = 2.5 GB.", label:"Worked example"},
      "You have four choices. Delete large files you don’t need (videos are usually the biggest). Empty the cloud bin (deleted files often still count). Move old material to a computer or an external drive. Or pay for more space.",
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Use your numbers from Your turn 1. Work out how much free space is left: total minus used.",
      "**Check your method** with Sione first: 15 − 12.5 = 2.5 GB. Then do yours. If your answer is less than 1 GB, your account is nearly full. Lesson 10 explains what to do if a phone backup doesn’t fit."
    ]},
    {h:"Sync conflicts", body:[
      "A [[sync-conflict]] happens when the same file is changed in two places before sync can compare them. For example, Tomás updates the club schedule on his tablet on a bus with no signal. At the same time, his co-organizer updates it on her laptop. When the tablet reconnects, which version wins?",
      "Sync apps don’t guess. They usually **keep both**, renaming one copy, often by adding the device’s name or the word “conflict”, so no work is lost. You then compare and merge them by hand:",
      {ol:["Open both copies side by side.","Copy anything missing from one into the other.","Keep the merged one with the proper name.","Delete the extra copy once you’re sure."]},
      {tip:"Online editors such as Google Docs, Microsoft 365 on the web and iWork for iCloud let several people edit **one** copy at the same time, which avoids most conflicts. Conflicts come from working offline on shared files."}
    ]}
   ],
   try:[
    {id:"t1u2-l4-x1", after:0, type:"mcq", q:"Which description of cloud storage is most accurate?", options:[
      {t:"Files kept on a company’s servers, reached over the internet", ok:true, why:"The cloud is physical: buildings of computers in data centers, run by a provider."},
      {t:"Files stored in the air between your devices, carried by Wi-Fi", why:"Wi-Fi only carries data to the internet; the files have to be stored on some computer’s storage."},
      {t:"A part of your own hard drive set aside for sharing", why:"A sync app keeps a local copy on your drive, but the cloud copy itself is on the provider’s servers."},
      {t:"A backup that can never be lost", why:"Providers protect against hardware failure. But you can still lose files by deleting them, through sync mistakes, or by losing access to your account."}]},
    {id:"t1u2-l4-x8", after:2, type:"explain", q:"Wei deletes a large video from his synced cloud folder on his phone to free up space. The next day it has vanished from his laptop too. Explain why, and what he could have done instead.", hint:"What is sync’s whole job? Does it know the difference between an edit and a deletion?", model:"A sync app keeps a local folder on each device identical to the copy in the cloud. When Wei deleted the video on his phone, the app treated that as a change like any other. It removed the cloud copy, and his laptop then removed its copy too. Deletions travel everywhere, just as edits do. To save space on his phone only, he could have used the app’s space-saving option instead of deleting, for example Google Photos’ “Free up space on this device” or making the file online-only.", points:["Says sync keeps every device’s copy identical to the cloud copy","Says deletions sync just like edits","Suggests a space-saving option (Free up space, online-only) instead of deleting"]},
    {id:"t1u2-l4-x2", after:2, type:"sort", q:"Could Mei open each file on her laptop with no internet connection?", buckets:["Yes, works offline","No, needs internet"], items:[
      {t:"A OneDrive file that is online-only (it shows a blue cloud icon)", b:1, why:"Online-only means only a placeholder is on the laptop. The real file is in the cloud."},
      {t:"A OneDrive file she set to stay on the device (“Always keep on this device”)", b:0, why:"A full copy is kept on the laptop, shown with a solid green circle and white check mark."},
      {t:"Her Google Drive files, with a full copy kept on the computer (“Mirror files”)", b:0, why:"Mirroring keeps a full copy on the computer."},
      {t:"A Google Drive file she has never opened, kept online only (“Stream files”)", b:1, why:"Streamed files are in the cloud until opened or made available offline."},
      {t:"An iCloud Drive file whose local copy she removed (“Remove Download”)", b:1, why:"Remove Download keeps it in iCloud only, freeing space on the Mac."},
      {t:"A file saved in her Documents folder that isn’t synced anywhere", b:0, why:"It’s only on the laptop, so it works offline (but has no cloud copy at all)."}]},
    {id:"t1u2-l4-x3", after:2, type:"mcq", q:"Tomás’s laptop is nearly full. He deletes a big OneDrive folder that shows blue cloud icons, thinking it will just free space. What happens?", options:[
      {t:"The folder is deleted from OneDrive and every synced device, not just the laptop", ok:true, why:"Deleting a synced item deletes it everywhere. He should restore it from the OneDrive recycle bin quickly, and use “Free up space” next time."},
      {t:"Nothing useful: online-only files take no space, so deleting them only removes placeholders", why:"Deleting a placeholder isn’t a local-only action. Microsoft states it deletes the file from OneDrive on all devices and online."},
      {t:"The files move to the cloud permanently and disappear from the laptop only", why:"That’s what “Free up space” does. Delete is different."},
      {t:"OneDrive refuses to delete online-only files", why:"It allows it; the deletion syncs like any other."}]},
    {id:"t1u2-l4-x6", after:3, type:"number", q:"Oluwaseun has a free Google Account with 15 GB of storage. Gmail uses 3.2 GB and Google Photos uses 9.5 GB. How much is left for Google Drive files?", answer:2.3, tol:0.05, unit:"GB", why:"The 15 GB is shared across Gmail, Drive and Photos: 15 − 3.2 − 9.5 = 2.3 GB.", wrongs:[
      {v:11.8, tol:0.05, why:"That subtracts only Gmail. Photos uses the same 15 GB too."},
      {v:5.5, tol:0.05, why:"That subtracts only Photos. Gmail also counts against the same shared space."},
      {v:15, tol:0.05, why:"Drive doesn’t get its own 15 GB; the allowance is shared across three services."},
      {v:12.7, tol:0.05, why:"That’s how much is used (3.2 + 9.5). Subtract it from 15 to find what’s left."}]},
    {id:"t1u2-l4-x7", after:4, type:"mcq", q:"Hana edits `shopping-list.docx` on her laptop on a train with no signal, while her roommate edits the same file at home. When the laptop reconnects, Hana sees two files, one with her laptop’s name added. What happened and what should she do?", options:[
      {t:"A sync conflict; she should merge the two, then delete the extra", ok:true, why:"The app kept both versions rather than silently throwing one away. Comparing and merging by hand is the fix; editing online together avoids it."},
      {t:"A virus copied the file; she should delete both", why:"Duplicates with a device name added are the normal sign of a sync conflict, not malware. Deleting both would lose both people’s work."},
      {t:"The cloud is broken; she should stop using sync", why:"This is the expected, safe behavior when two edits happen apart."},
      {t:"Her version automatically replaced her roommate’s; she can ignore the extra file", why:"Nothing was merged. Each file holds only one person’s changes, so ignoring the extra one loses work."}]}
   ],
   apply:{
    intro:"Look at how your own cloud storage behaves. Choose your device with the buttons above the steps.",
    tasks:[
     {t:"Find your sync status and offline settings (works on a phone, about 10 minutes)", how:{
       phone:["**iPhone:** open **Files** → **Browse** → **iCloud Drive**. A small cloud icon next to an item means it isn’t downloaded yet. Tap one to download it.","**Android:** open **Google Drive**, tap **⋮** next to a file → **Make available offline**. Then turn on airplane mode and check it opens. Turn airplane mode off again."],
       win:["These steps are for Windows 11 and 10. Click the **OneDrive** cloud icon at the right end of the taskbar to see whether files are up to date. (If you use Google Drive for desktop, open its icon instead.)","In File Explorer, open your OneDrive folder and look at the **Status** column: blue cloud, green check mark or solid green circle.","Right-click a folder you need on trips → **Always keep on this device**."],
       mac:["In Finder, select **iCloud Drive** in the sidebar and look for status icons next to items.","Control-click a file → **Keep Downloaded** (macOS Sequoia and later) or **Download Now** for things you need offline."],
       chromeos:["Open **Files** → **Google Drive**.","Select a file you need offline and turn on **Available offline** at the top.","If the option is missing, first turn on **Offline** in Google Drive’s settings on the web (drive.google.com → Settings)."]
     }, write:"Which of your files are online-only, and one file you made available offline."}
    ],
    proof:"Your cloud service, how much of it is used, and what uses the most. Your phone’s space-saving setting. How much free cloud space you have left."
   },
   read:[
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Google Drive, SharePoint, and OneDrive”"},
    {book:"ics", where:"Background reading: Chapter 6, Section 6.5 “File Systems” — “Distributed File Systems”", note:"How a file system can spread files across many networked computers, the idea underneath cloud storage."}
   ]
  },
  /* ================= LESSON 8 · Sharing files safely (new, split from the old Lesson 4) ================= */
  {id:"t1u2-l10", title:"Sharing files safely", minutes:65,
   hook:{q:"You post a cloud link set to “Anyone with the link can edit” in a big group chat. Who can now change the file?", options:["Only the people you meant to invite","Anyone who sees the link, including people it was forwarded to","Nobody, until you approve them","Only people with the same phone as you"], answer:1, reveal:"**Anyone who sees the link.** An “anyone” link works like a house key: whoever holds it can open the door, and links get forwarded. This lesson shows the two ways to share, the three permission levels, and how to stop sharing when you’re done."},
   goals:["Choose between inviting named people and sharing a link","Give the lowest permission that does the job: view, comment or edit","Share a harmless file, check what the other person can do, and remove access","Know when to send a link instead of an attachment"],
   learn:[
    {h:"Two ways to share", body:[
      {lead:"Cloud storage makes sharing easy, so be deliberate about **who** can open a file and **what** they can do with it."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. Everything **works on a phone**. You need a second email address (your own, or a friend’s who agrees to help) for the Your turn tasks.",
      {list:[
        "**Invite named people.** You type their email addresses. Only they can open the file, usually after signing in, and you can see exactly who has access.",
        "**Share a link.** You copy a [[sharing-link]] and send it. Who can use it depends on the link setting. In Google Drive: **Restricted** (only people you added) or **Anyone with the link**. In OneDrive: **Only people added** or **Anyone** (work and school accounts also offer **People in** your organization)."
      ]},
      {"fig":"<svg viewBox=\"0 0 340 262\"><defs><marker id=\"t1u2-l10-mk\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path class=\"d-inkf\" d=\"M0,0 L10,5 L0,10 z\"/></marker></defs><rect class=\"d-gold\" x=\"110\" y=\"12\" width=\"120\" height=\"50\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"42\" text-anchor=\"middle\">Your file</text><path class=\"d-ink\" d=\"M140,64 L84,104\" stroke-width=\"2\" marker-end=\"url(#t1u2-l10-mk)\"/><path class=\"d-ink\" d=\"M200,64 L256,104\" stroke-width=\"2\" marker-end=\"url(#t1u2-l10-mk)\"/><rect class=\"d-sage\" x=\"8\" y=\"108\" width=\"152\" height=\"98\" rx=\"10\" stroke-width=\"2\"/><text x=\"84\" y=\"132\" text-anchor=\"middle\">Invite</text><text class=\"s\" x=\"84\" y=\"154\" text-anchor=\"middle\">Only the people</text><text class=\"s\" x=\"84\" y=\"172\" text-anchor=\"middle\">you added,</text><text class=\"s\" x=\"84\" y=\"190\" text-anchor=\"middle\">after signing in</text><rect class=\"d-rose\" x=\"180\" y=\"108\" width=\"152\" height=\"98\" rx=\"10\" stroke-width=\"2\"/><text x=\"256\" y=\"132\" text-anchor=\"middle\">Anyone link</text><text class=\"s\" x=\"256\" y=\"154\" text-anchor=\"middle\">Anyone who has</text><text class=\"s\" x=\"256\" y=\"172\" text-anchor=\"middle\">the link, even if</text><text class=\"s\" x=\"256\" y=\"190\" text-anchor=\"middle\">it was forwarded</text><text class=\"s\" x=\"170\" y=\"232\" text-anchor=\"middle\">Then choose what they can do:</text><text class=\"s\" x=\"170\" y=\"250\" text-anchor=\"middle\">view, comment or edit.</text></svg>","alt":"Diagram: your file at the top, with two arrows. Left: Invite, which lets in only the people you added, after they sign in. Right: Anyone link, which lets in anyone who has the link, even if it was forwarded. Below: then choose what they can do: view, comment or edit.","cap":"Two ways in. An invitation names the people; an anyone-link works for whoever holds it."},
      {key:"An “Anyone with the link” link works like a house key: whoever holds it can get in, without signing in and without you knowing who they are."},
      {h:"A link or an attachment?"},
      "An email attachment sends a **copy**. Big files may not fit: many email services limit attachments to about 20 to 25 MB. A sharing link sends no copy, just the way in. So a link suits big photo or video sets, and files that people will keep updating. An attachment suits a small finished file, such as a PDF form."
    ]},
    {h:"Permissions: view, comment, edit", body:[
      "[[permissions]] say what each person may do. The names differ a little between services, but the three levels are the same idea:",
      {table:[
        ["Level","Can do","Good for"],
        ["Viewer (Can view)","Open and read; usually download and copy","Final versions, things to read"],
        ["Commenter (Can review)","Read and add comments or suggestions","Feedback while you keep control"],
        ["Editor (Can edit)","Change and delete content; in Google Drive, also reshare","Real co-authors"]
      ]},
      "Give the **lowest level that does the job**. In Google Drive, editors can also share the file with others and change its settings, unless the owner turns that off. So “edit” hands over more than people expect.",
      {ex:"Sione’s sports club budget needs feedback from five committee members, but only the treasurer should change it.\n→ Invite the five by email as Commenters.\n→ Invite the treasurer as Editor.\n→ Don’t post an “Anyone with the link can edit” link in the club’s group chat.", label:"Worked example"},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Share one harmless file (for example, a screenshot from `practice`, uploaded to your cloud) with your second email address, as a **Viewer**.",
      {list:[
        "**Google Drive app (Android or iPhone):** tap **+** → **Upload** and choose the screenshot. Then tap **⋮** next to it → **Share**. Type the second email address, set the role to **Viewer**, and tap **Send**.",
        "**OneDrive app or onedrive.live.com:** upload the file, select it → **Share**. Choose who can open it (**Only people added**), set **Can view**, type the email address and send.",
        "**iPhone (iCloud Drive):** save the screenshot to **iCloud Drive** in Files. Touch and hold it → **Share**. Tap the menu under the file’s name, set who can open it to **People you choose**, and under **New Participants Can** choose to view only. Then send the invitation to the second address. Names vary between iOS versions."
      ]},
      "**Check:** the second inbox gets an email with a link to the file. Menu names change from time to time; look for **Share** and the word **Viewer** or **view**."
    ]},
    {h:"The risks of “anyone with the link”", body:[
      "Link sharing is convenient and fine for things that aren’t private: a flyer, a public reading list, vacation photos for friends. For anything personal, it carries risks people underestimate:",
      {list:[
        "**Links get forwarded.** A message is passed on, pasted into a group chat or posted publicly. The link still works for whoever ends up with it.",
        "**There’s no sign-in.** Google notes that people who aren’t signed in appear anonymously, so you can’t tell who opened it.",
        "**Your name shows.** Anyone who opens a Google Drive link you shared can see your name and email as the owner.",
        "**Links last.** A link shared years ago may still work today, unless you removed it.",
        "**Folder links include everything.** Sharing a folder shares every file you later add to it."
      ]},
      {warn:"Never share passport scans, medical records, tax files or anything with ID numbers through an “anyone” link. Invite named people instead."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Open the shared file from your **second** email account (another phone, a browser, or a private browser window signed in to that account). Try to change it: look for an edit button or a pencil, or try to rename it.",
      "**What you should see:** the file opens, but there is no way to edit it. You may see **View only** or a **Request edit access** button. That is what Viewer means."
    ]},
    {h:"Stop sharing when you’re done", body:[
      "Sharing has no end date unless you set one. So remove access when the job is finished, and look through your shared files a few times a year.",
      {list:[
        "**Google Drive:** open the file’s **Share** settings. Next to a person, change their role to **Remove access**. Under **General access**, choose **Restricted** to turn off an anyone-link.",
        "**OneDrive:** open the file’s sharing settings. Select **×** next to a person, or change the link to **Only people added**. **Remove access** makes the file private again.",
        "**iCloud Drive (Files app):** touch and hold the file → **Manage Shared File** → **Stop Sharing**."
      ]},
      "Most services also have a **Shared** list. In Google Drive, **Shared** (at the bottom of the app) lists files other people shared **with you**; files **you** shared show a small people icon next to their names in **Files**. On the OneDrive website, **Shared** in the left menu shows both. In the iPhone **Files** app, **Shared** is a tab at the bottom.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Remove the second account’s access to your test file. Then open it again from the second account.",
      "**What you should see:** the second account gets a message such as “You need access” or “This item might not exist or is no longer available”. Your own copy is untouched."
    ]}
   ],
   try:[
    {id:"t1u2-l10-x1", after:0, type:"sort", q:"For each file, should the owner invite named people, or is an “anyone with the link” link fine?", buckets:["Invite named people","An anyone-link is fine"], items:[
      {t:"A scan of Amara’s passport for a travel agent", b:0, why:"An ID document. If the link is forwarded, anyone could open it. Invite the one person who needs it."},
      {t:"A flyer for the neighborhood clean-up day", b:1, why:"It is meant to be seen widely. Nothing private is inside, so a view-only anyone-link is fine."},
      {t:"A family’s medical insurance papers for a sister", b:0, why:"Private and sensitive. Invite the sister’s account, so only she can open it."},
      {t:"A public reading list for a book club", b:1, why:"Nothing private, and the more people find it, the better."},
      {t:"A spreadsheet of club members’ phone numbers", b:0, why:"Personal details of other people. Invite only the organizers who need it."}]},
    {id:"t1u2-l4-x4", after:1, type:"match", q:"Match each sharing need to the right permission.", pairs:[
      ["The final school newsletter for every family","Viewer","They need to read it, not change it."],
      ["Feedback on a draft from five committee members","Commenter","They can suggest and comment while you keep control of the text."],
      ["A co-author writing half the report","Editor","They need to change the document itself."],
      ["A passport scan for one travel agent","Invite that one person only, never an “anyone” link","Sensitive documents go only to named people, with the lowest permission they need."]]},
    {id:"t1u2-l4-x5", after:2, type:"mcq", q:"Ana shares her family’s medical-insurance folder with “Anyone with the link can view” and sends the link to her sister. What is the main risk?", options:[
      {t:"Anyone who gets the link can open the files", ok:true, why:"Through forwarding or a screenshot of the chat, anyone can get the link and open the files without signing in. An anyone-link is like a house key. Inviting her sister by email would limit access to her sister’s account."},
      {t:"Her sister can delete the files", why:"With view permission, nobody using the link can delete or edit. The risk is who can read them."},
      {t:"Her sister will see the files only after Ana approves each visit", why:"An anyone-link needs no approval. That is exactly why it is risky for private files."},
      {t:"There’s no risk because the link is long and random", why:"Long links are hard to guess, but they’re easy to forward. Most leaks happen through forwarding and posting, not guessing."}]}
   ],
   apply:{
    intro:"Check what you have already shared. This works on a phone or in a browser.",
    tasks:[
     {t:"Review your shared files (works on a phone, about 10 minutes)", how:["Open your cloud app or website: **Google Drive**, **OneDrive** or **iCloud Drive**.","Find what you shared: in Google Drive, look for the people icon next to names in **Files** (the **Shared** tab lists files shared **with** you); in OneDrive, open **Shared**; on iPhone, tap **Shared** at the bottom of the **Files** app.","Open the sharing settings of up to five items. For each, note: named people or an anyone-link, and the permission level.","Remove any anyone-link you no longer need. Lower any permission that is higher than necessary. If you have never shared anything, write “nothing shared yet”: that is a fine result."], write:"Each item you checked, and what you changed."}
    ],
    proof:"A harmless file you shared as Viewer, opened from a second account, and then unshared. The result of your shared-files review."
   },
   read:[
    {book:"wss", where:"Chapter 2, Section 2.6 “Collaboration” — “File Sharing and Transferring” and “Sharing a Document”"}
   ]
  },
  /* ================= LESSON 9 · Backups: what really counts ================= */
  {id:"t1u2-l5", title:"Backups: what really counts", minutes:75,
   hook:{q:"Backup experts have a simple rule of thumb. How many copies of a file you really care about should exist?", options:["One, kept somewhere safe","Two: the original plus one backup","Three: the original plus two backups","As many as your storage allows"], answer:2, reveal:"**Three.** That’s the [[rule-321|3-2-1 rule]]: 3 copies, on 2 different kinds of storage, with 1 kept somewhere else, so a single fire, theft or ransomware attack can’t take them all. This lesson shows what counts as a copy, and why a synced cloud folder doesn’t count on its own."},
   goals:["Explain why sync, bins and version history are not complete backups","Find how long your cloud bin keeps deleted files","Open a file’s version history","Count your own copies with the 3-2-1 rule"],
   learn:[
    {h:"What a backup is, and what it isn’t", body:[
      {lead:"The UK’s National Cyber Security Centre (NCSC) defines a [[backup]] as a copy of your important data that’s stored in a separate, safe location. It is a **copy**, kept **separate**, somewhere **safe**."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice. Your turns 1 and 3 **work on a phone**. Your turn 2 needs a computer or a tablet.",
      "Ask yourself: if this phone or laptop were stolen tonight, or dropped in water, what would I lose? Photos of the children growing up, a business’s invoices, the only copy of a parent’s recipes: whatever comes to mind needs a backup.",
      "Several things *feel* like backups but don’t meet the definition:",
      {table:[
        ["It feels like a backup…","…but","Good for"],
        ["A synced cloud folder","Deletions and damage sync too, within minutes","Reaching files on every device"],
        ["A second copy on the same drive","One theft or spill destroys both","Nothing, as protection"],
        ["The bin or Recently Deleted","It is on the same device or account and empties itself","Undoing a recent deletion"],
        ["Version history","Kept for a limited time, in the same account","Undoing a bad edit"],
        ["A USB stick you **moved** files to","There is still only one copy","Carrying files"]
      ]},
      {key:"**Sync is not a backup.** Sync makes copies *identical*, including mistakes. A backup is a copy that *doesn’t* change when the original does, so you can go back."}
    ]},
    {h:"Bins and version history: helpful, but limited", body:[
      "Cloud services give you two safety nets. Know how long each lasts. These were checked on each provider’s help pages in November 2026. **Limits vary by plan and can change, so check your own.**",
      {table:[
        ["Service","Deleted files kept","Earlier versions of a file"],
        ["Google Drive","Trash: 30 days","Docs, Sheets and Slides keep a full history; uploaded files keep older versions for about 30 days"],
        ["Google Photos","Trash: 30 days","None"],
        ["OneDrive (personal)","Recycle bin: 30 days","Version history: 30 days"],
        ["iCloud Drive","Recently Deleted: 30 days","Pages, Numbers and Keynote keep versions"]
      ]},
      "[[version-history]] is a list of earlier versions of a file, saved automatically, so you can go back to how it was yesterday. It is excellent for “I typed over the good paragraph this morning.” It is weak against things you notice late (“this album was deleted four months ago”), and against losing the account itself.",
      {ex:"Mei deleted a photo in Google Photos 17 days ago. The Google Photos trash keeps deleted photos for 30 days.\nDays left: 30 − 17 = 13 days.\nShe should restore it soon: open the **Trash**, touch and hold the photo and tap **Restore**.", label:"Worked example"},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Open the bin of your photo app and find the item that will be deleted soonest.",
      {list:[
        "**Google Photos:** tap **Collections** → **Trash** (called **Bin** in some countries). Each item shows how many days are left.",
        "**iPhone Photos:** tap **Albums** (or scroll down in Collections) → **Recently Deleted**. You may need Face ID or your passcode. Each item shows the days left.",
        "**Samsung Gallery:** tap **☰** → **Recycle bin**."
      ]},
      "**What you should have:** a number of days for the oldest item, or an empty bin. If it shows 5 days, that item will be gone for good in 5 days, unless you restore it. Restore anything you didn’t mean to delete."
    ]},
    {h:"Open a file’s version history once", body:[
      "Version history only helps if you know where it is **before** you need it. Here is where to find it:",
      {list:[
        "**Google Docs, Sheets, Slides (in a browser):** **File → Version history → See version history**.",
        "**Microsoft 365 apps (Word, Excel):** **File → Info → Version History**. On the OneDrive website: right-click a file → **Version history**.",
        "**Mac apps such as Pages and TextEdit:** **File → Revert To → Browse All Versions**."
      ]},
      {h:"Your turn 2 · needs a computer or tablet browser · about 8 minutes"},
      "Make a version history yourself, then go back in time.",
      {ol:[
        "Go to **docs.google.com** and start a blank document. Type the line `Version one`. Then choose **File → Version history → Name current version**, type `one` and select **Save**.",
        "Change it to `Version two`. Wait a minute.",
        "Open **File → Version history → See version history**. Click the entry named **one** on the right.",
        "Click **Restore this version**."
      ]},
      "**What you should see:** the list shows at least two times. After restoring, the document says `Version one` again, and the history now has a new entry for the restore. Nothing was lost on the way."
    ]},
    {h:"The 3-2-1 rule", body:[
      "Backup professionals use a simple test, the [[rule-321|3-2-1 rule]]. The US Cybersecurity and Infrastructure Security Agency (CISA) calls it “a trusted guideline”.",
      {list:["**3 copies** of important files: the original plus two backups.","**2 different kinds of storage**, for example an [[external-drive]] and the cloud. One kind of failure is unlikely to hit both.","**1 copy off-site**, in a different place from the others, so a fire, flood or burglary can’t take everything. This is an [[offsite-copy]]."]},
      {"fig":"<svg viewBox=\"0 0 340 372\"><text x=\"170\" y=\"22\" text-anchor=\"middle\">3 copies · 2 kinds of storage · 1 off-site</text><rect class=\"d-panel\" x=\"9.4\" y=\"36\" width=\"321.1\" height=\"220\" rx=\"12\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"56\" text-anchor=\"middle\">At home or the office</text><rect class=\"d-sage\" x=\"20.8\" y=\"68\" width=\"141.7\" height=\"70\" rx=\"8\" stroke-width=\"2\"/><text x=\"91.6\" y=\"98\" text-anchor=\"middle\">1 · Original</text><text class=\"s\" x=\"91.6\" y=\"120\" text-anchor=\"middle\">laptop drive</text><rect class=\"d-gold\" x=\"177.6\" y=\"68\" width=\"141.7\" height=\"70\" rx=\"8\" stroke-width=\"2\"/><text x=\"248.4\" y=\"98\" text-anchor=\"middle\">2 · Backup</text><text class=\"s\" x=\"248.4\" y=\"120\" text-anchor=\"middle\">external drive</text><text class=\"s\" x=\"248.4\" y=\"156\" text-anchor=\"middle\">storage type A</text><text class=\"s\" x=\"248.4\" y=\"172\" text-anchor=\"middle\">unplugged when</text><text class=\"s\" x=\"248.4\" y=\"188\" text-anchor=\"middle\">not in use</text><rect class=\"d-rose\" x=\"20.8\" y=\"204\" width=\"298.4\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text class=\"s\" x=\"170\" y=\"220\" text-anchor=\"middle\">a fire here destroys copies 1 and 2…</text><text class=\"s\" x=\"170\" y=\"236\" text-anchor=\"middle\">but not 3</text><rect class=\"d-lup\" x=\"89.7\" y=\"270\" width=\"160.6\" height=\"70\" rx=\"30\" stroke-width=\"2\"/><text x=\"170\" y=\"300\" text-anchor=\"middle\">3 · Backup</text><text class=\"s\" x=\"170\" y=\"322\" text-anchor=\"middle\">cloud backup</text><text class=\"s\" x=\"170\" y=\"360\" text-anchor=\"middle\">storage type B · off-site</text></svg>","alt":"Three copies: the original on a laptop and a backup on an external drive, both at home; a third copy in a cloud backup, off-site. The external drive and the cloud are two different kinds of storage. A note says a fire at home would destroy copies 1 and 2 but not copy 3.","cap":"The 3-2-1 rule protects against one disaster taking every copy at once."},
      {h:"How to count your copies"},
      "Use one counting rule: **a copy counts only if it keeps its contents when the original is deleted or damaged.** A synced copy (iCloud Photos, Google Photos, a OneDrive folder) follows the original, deletions included. So it is linked to the original. It protects you well against a lost or broken phone. It does not protect against a deletion, because the deletion reaches it within minutes.",
      {ex:"Kenji’s photos:\n1. On his phone: the original. Count 1.\n2. Google Photos, synced: protects against a lost phone, but a deletion reaches it. Not an independent copy.\n3. A copy on an external drive, made each month: independent, at home. Count 2.\nResult: 2 independent copies, both at home. Google Photos adds an off-site place, so a lost phone or a fire still leaves him a copy. To reach full 3-2-1, he could also copy the photos once a month to a second service, or keep a second drive at a relative’s home.", label:"Worked example: counting"},
      "The rule fits any life:",
      {list:["**A family:** photos on the phones (1), also synced to a cloud photo service. Every month they are copied to an external drive (2). A second drive is kept at a relative’s house and swapped a few times a year (3, off-site).","**A student:** a long essay on the laptop (1), backed up by Time Machine or File History to an external drive (2). Each week, a dated copy goes to a university cloud account, in a folder they don’t work in (3, off-site).","**A small business:** the office computer (1) and two drives, swapped each week: one plugged in for the nightly backup (2), the other at the owner’s home (3, off-site). A cloud backup service adds a further copy."]},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Pick your most important group of files (often your photos). On paper or in a note, list every place a copy exists. Mark each place: **independent** or **linked** (synced), and **home** or **off-site**.",
      "**Check:** count only the independent copies. Many people find they have **1**: the phone, plus a synced cloud copy. That is a common result, and it is exactly what Lesson 10 fixes. If you have 3 independent copies with one off-site, you already meet 3-2-1."
    ]},
    {h:"Ransomware: why separate copies matter", body:[
      "[[ransomware|Ransomware]] is harmful software that scrambles (encrypts) your files so you can’t open them, then demands payment to unscramble them. It affects families, schools, hospitals and businesses of every size. From a backup point of view, it is the perfect test:",
      {list:["The original files are scrambled.","Sync uploads the scrambled versions to the cloud.","Any drive that is plugged in may be scrambled too.","What survives: an **unplugged** drive, an off-site copy, and older versions the ransomware can’t reach."]},
      "CISA advises keeping offline copies, and testing that you can restore data both fully and in part. With a good backup, you can wipe the device and restore your files without paying anyone.",
      {warn:"Many people find that their only “backup” is the copy that sync creates. That is two linked copies at best: a deletion or ransomware on one reaches the other."}
    ]}
   ],
   try:[
    {id:"t1u2-l5-x1", after:3, type:"sort", q:"Is each one a backup on its own?", buckets:["A backup","Not a backup on its own"], items:[
      {t:"Time Machine copying a Mac to an external drive", b:0, why:"A separate copy, on separate storage, with older versions kept."},
      {t:"A Documents folder synced to cloud storage, with no other copies", b:1, why:"Sync mirrors deletions and damage. Version history and bins help for a while, but it’s one linked set of copies in one account."},
      {t:"A second copy of a file in another folder on the same laptop", b:1, why:"Same drive, same device: one theft or failure takes both."},
      {t:"An iPhone’s iCloud Backup", b:0, why:"A separate copy of the phone’s data, stored off the device, that you can restore to a new phone."},
      {t:"The Recycle Bin", b:1, why:"It’s on the same device and gets emptied. It undoes recent deletions; it doesn’t protect against losing the device."},
      {t:"File History saving to an external drive", b:0, why:"A separate copy on separate storage, with versions you can restore."}]},
    {id:"t1u2-l5-x4", after:1, type:"number", q:"Fatima deleted a file from Google Drive 26 days ago. Google empties the Drive Trash automatically after 30 days. How many days does she have left to restore it?", answer:4, tol:0, unit:"days", why:"30 − 26 = 4 days. After that it’s gone from Drive for good, so she should restore it today.", wrongs:[
      {v:26, tol:0, why:"26 is how long ago she deleted it. Subtract it from the 30-day limit."},
      {v:30, tol:0, why:"The 30 days started when she deleted it, not today."},
      {v:56, tol:0, why:"That adds the numbers. The time left is the limit minus the time already passed."}]},
    {id:"t1u2-l5-x3", after:3, type:"mcq", q:"Dmitri keeps his photo collection on his laptop and backs it up weekly to an external drive kept on the same desk. Which part of 3-2-1 is he missing?", options:[
      {t:"An off-site copy, plus a third copy overall", ok:true, why:"He has two copies, both in one place. A fire or burglary could take both. Adding a cloud backup (or a drive kept elsewhere) fixes both gaps at once."},
      {t:"A copy on a separate device from the laptop", why:"He already has one: the external drive is a separate device. What’s missing is a third copy, kept somewhere else."},
      {t:"Nothing; two copies is enough", why:"3-2-1 asks for three copies with one off-site. His setup fails against any disaster at his home."},
      {t:"A faster external drive", why:"Speed doesn’t matter to the rule. Location and number of copies do."}]},
    {id:"t1u2-l5-x8", after:3, type:"explain", q:"A friend says: “All my photos sync to the cloud, so I don’t need a backup.” Explain why that is risky, and what they should add.", hint:"Sync makes copies identical. What happens to the cloud copy if the original is deleted or scrambled?", model:"Sync is not a backup. Sync keeps the copies identical, so mistakes travel too. If a photo is deleted on the phone, it is deleted from the cloud. If ransomware scrambles the files, sync uploads the scrambled versions. A backup is a separate copy that does not change when the original does, so you can go back. Following the 3-2-1 rule, my friend should add an independent copy. An example is a backup to an external drive kept unplugged, plus one copy somewhere else. Then there are three copies on two kinds of storage, with one off-site.", points:["Says sync makes copies identical, including mistakes","Gives an example: a deletion or ransomware spreads to the cloud copy","Says a backup is a separate copy that doesn’t change with the original","Suggests an independent copy or the 3-2-1 rule"]},
    {id:"t1u2-l5-x5", after:4, type:"mcq", q:"Ransomware scrambles every file on Kenji’s shop computer, including the OneDrive folder, which syncs. Which copy is most likely to be safe?", options:[
      {t:"An external drive that was unplugged and in a drawer", ok:true, why:"Malware can’t reach a disconnected drive. This is why the NCSC says to unplug backup drives when not in use."},
      {t:"The OneDrive copy, because it’s safely stored in the cloud", why:"Sync uploads the scrambled files. Version history may help roll back, but the synced copy itself is scrambled."},
      {t:"An external drive that’s always plugged in", why:"Ransomware can spread to attached drives automatically."},
      {t:"The Recycle Bin", why:"It holds deleted files, not clean copies of scrambled ones, and is on the infected computer."}]}
   ],
   apply:{
    intro:"Write a short backup plan for yourself. It works on a phone, with a note app or paper.",
    tasks:[
     {t:"Your backup plan on one page (works on a phone, about 15 minutes)", how:["List three groups of files you would hate to lose (for example: photos, documents, a business’s invoices).","For each group, write where every copy is, and whether it is independent or linked (Your turn 3).","For each group, write the one copy you would add to reach 3-2-1. Keep it realistic: an external drive, a second cloud service, or a drive at a relative’s home.","Write when you will do it. Lesson 10 shows the steps."], write:"Your three groups, their copies, and the copy you will add for each."}
    ],
    proof:"How many days are left for the oldest item in your photo bin. A document you restored from version history (or the menu path, written down). Your copies counted with the 3-2-1 rule, and your one-page plan."
   },
   read:[
    {book:"ncsc", where:"“Backing up your data”", note:"Short official advice from the UK’s National Cyber Security Centre."},
    {book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Recovering a File” and “Tips for Organizing and Maintaining Files”"}
   ]
  },
  /* ================= LESSON 10 · Turn on a backup and test it (new, split from the old Lesson 5) ================= */
  {id:"t1u2-l11", title:"Turn on a backup and test it", minutes:90,
   hook:{q:"Your backup app has said “Backup complete” every night for a year. What does that prove?", options:["That every file you care about can be restored","Only that the app finished copying what it was told to copy","That the backup drive will never fail","Nothing at all; the message is random"], answer:1, reveal:"**Only that the app finished what it was told to do.** It doesn’t prove the right folders were included, that the copies open, or that you know how to get them back. Only a test restore proves that. This lesson turns on the backups already on your devices, then tests one."},
   goals:["Turn on your phone’s built-in backup and run it once","Check that your photos really are in the cloud","Set up a computer backup to an external drive, and use it safely","Test a restore, so you know your backup works"],
   learn:[
    {h:"Turn on your phone’s backup", body:[
      {lead:"You don’t need to buy software to start. Every phone and computer has a built-in backup tool."},
      "**Time for this lesson:** about 15 minutes of reading and about 75 minutes of practice, plus waiting time: a first backup can take hours, so you may finish it overnight. Your turns 1, 2 and 3 **work on a phone**. The computer steps are in the Apply section.",
      {table:[
        ["Device","Built-in tool","Where"],
        ["Android","Google backup: apps, contacts, call history, settings, texts","Settings → Google → All services → Backup"],
        ["iPhone","iCloud Backup: almost everything on the phone","Settings → your name → iCloud → iCloud Backup"],
        ["Photos (both)","Google Photos backup, or iCloud Photos","In the photo app’s settings"]
      ]},
      "Phone backups need cloud space. Android’s backup is stored in your Google account; iCloud Backup uses your 5 GB of free iCloud storage, which often isn’t enough for a whole iPhone.",
      {h:"Your turn 1 · works on a phone · about 10 minutes, then wait"},
      "Turn on your phone’s backup and run it once, on Wi-Fi.",
      {list:[
        "**Android (Pixel and most phones):** open **Settings → Google → All services → Backup** (on some versions **Settings → Google services → All services**). Make sure backup is on, then tap **Back up now**.",
        "**Samsung:** the same Google backup is at **Settings → Google → All services → Backup**. Samsung’s own **Samsung Cloud** backup (in **Settings → Accounts and backup**) is a second option; menu names vary by model.",
        "**iPhone:** connect to Wi-Fi. Open **Settings** → tap your name → **iCloud** → **iCloud Backup**. Turn on **Back Up This iPhone**, then tap **Back Up Now**. Stay on Wi-Fi until it finishes."
      ]},
      "**Check:** the screen shows the date and time of the last backup: today. Automatic backups then run by themselves, usually at night while the phone is charging, locked and on Wi-Fi.",
      {h:"If it says there isn’t enough storage"},
      {list:["Back up less: in the backup settings, turn off apps you don’t need backed up (iPhone: the list of apps under iCloud Backup).","Free space in the account first (Lesson 7, “When the account is full”).","Back up the phone to a computer instead. An iPhone backs up to a Mac in **Finder**, or to Windows with the **Apple Devices** app. An Android phone can copy its files to a computer over a USB cable.","Or pay for more cloud space. Check your provider’s current prices."]}
    ]},
    {h:"Check your photos are really in the cloud", body:[
      "Photo backup is separate from phone backup. Google Photos and iCloud Photos copy your photos to the cloud by themselves, **if** they are turned on and there is space.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Take a new photo of anything. Wait a few minutes on Wi-Fi. Then look for it **outside** your phone:",
      {list:[
        "**Google Photos:** on a computer, or in a private browser tab, sign in at **photos.google.com**.",
        "**iCloud Photos:** sign in at **icloud.com/photos**."
      ]},
      "**What you should see:** today’s photo at the top of the list. If it isn’t there, open the photo app on your phone: it usually shows why (backup turned off, waiting for Wi-Fi, or storage full). Remember from Lesson 9: this copy is synced, so it protects you against a lost phone, not against deleting the photo."
    ]},
    {h:"Computer backups and external drives", body:[
      "On a computer, the built-in tools copy your files to an [[external-drive]]: a hard drive or SSD in a small case that plugs into a [[usb]] port. Unlike sync, they keep **older versions**, so a deletion doesn’t reach the backup.",
      {table:[
        ["Computer","Tool","Where"],
        ["Windows 11 and 10","[[file-history|File History]], to an external drive","Control Panel → System and Security → File History"],
        ["Windows 11 and 10","Windows Backup: Desktop, Documents, Pictures and more to OneDrive","Start → type “backup” → Windows Backup"],
        ["Mac","[[time-machine|Time Machine]], to an external drive","System Settings → General → Time Machine"],
        ["Chromebook","No built-in drive backup; keep files in Google Drive, and copy **My files** to a drive","Files app"]
      ]},
      "Windows Backup works by sync to OneDrive, and the free 5 GB fills quickly. Treat it as the off-site copy, not the only one.",
      {list:[
        "**Unplug the drive when the backup is finished.** The NCSC warns that ransomware can spread to attached drives. A drive that isn’t connected can’t be infected.",
        "**Eject before unplugging**, so nothing is half-written. Windows: right-click the drive in File Explorer → **Eject**. Mac: the eject button next to the drive in Finder. Chromebook: **Eject** in Files.",
        "**Encrypt it if it holds personal data.** Time Machine offers [[encryption]] when you add the drive. A lost unencrypted drive is a lost copy of your life.",
        "**No drive?** Use a USB stick for your most important folder only, or copy it to a second cloud service. It is far better than nothing."
      ]},
      {tip:"The first computer backup can take hours. Start it in the evening and leave the computer on, plugged in, overnight."}
    ]},
    {h:"Test a restore: the step most people skip", body:[
      "A backup you have never restored from is a hope, not a plan. Drives fail without warning, settings switch off after updates, accounts fill up, and backups sometimes leave out the folder you care about. The only proof is to [[restore]] something: get a file back from the backup and open it.",
      {ol:["Pick one or two files you know well (a photo, a document).","Check the date of the last backup in the tool. Is it recent?","Restore the files to a **different** place, such as a new folder called `restore-test`, so nothing current is replaced. In Windows File History, use **Restore to…**: Microsoft warns that a plain **Restore** replaces the current file and can’t be undone.","Open each restored file. Does it open? Is it the right version?","Write down the date and what you checked, then delete the test folder.","Repeat every few months, and after any big change (new computer, new phone, new cloud plan)."]},
      {ex:"Mei’s calendar note, every three months:\n☐ Phone backup: last date ______\n☐ Today’s photo visible on photos.google.com\n☐ File History: restored 2 files to restore-test, both opened\n☐ External drive ejected and back in the drawer", label:"Worked example: a restore-test checklist"},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Do a restore test of your photo backup. On the website you used in Your turn 2, open a photo from **at least a month ago** and download it (look for **⋮** or the download arrow). Open the downloaded file.",
      "**What you should see:** the photo opens in full quality, with the right date in its details (Lesson 1). That proves the cloud copy is complete and readable. A message that says “done” can’t prove that.",
      {key:"Three copies, two kinds of storage, one off-site, and **one restore test** to prove it works."}
    ]}
   ],
   try:[
    {id:"t1u2-l5-x6", after:2, type:"match", q:"Match each built-in tool to what it does.", pairs:[
      ["Time Machine","Backs up a Mac to an external drive, with hourly, daily and weekly versions","Apple’s built-in Mac backup."],
      ["File History","Copies a Windows PC’s files to an external or network drive, keeping versions","Found in Control Panel → System and Security."],
      ["Windows Backup","Syncs main Windows folders and settings to OneDrive","Convenient off-site copy, but it works by sync."],
      ["iCloud Backup","Backs up an iPhone when charging, on Wi-Fi and locked","Needs enough iCloud storage."],
      ["Google backup on Android","Backs up apps, contacts, call history, settings and texts","Photos are handled separately by a photo app."]]},
    {id:"t1u2-l5-x2", after:3, type:"order", q:"Put the steps of a restore test in a sensible order.", items:[
      {t:"Choose one or two files you know well", why:"You need files you can recognize, to judge whether the restore is right."},
      {t:"Find those files in the backup tool and check how recent the newest backup is", why:"You can only look them up once you’ve chosen them. If the newest backup is weeks old, you’ve already found a problem before restoring anything."},
      {t:"Restore them to a new, separate folder", why:"Restoring to a separate place avoids overwriting the current files."},
      {t:"Open each restored file and check it’s the right version", why:"A file that exists but won’t open, or is an old version, means the backup isn’t doing its job."},
      {t:"Note the date and result, then delete the test folder", why:"A record tells you when to test again; deleting the test copy avoids confusion with the real files."}]},
    {id:"t1u2-l5-x7", after:3, type:"mcq", q:"Amara has Time Machine set up. Which of these are good evidence that her backup is working? Choose all that apply.", options:[
      {t:"She restored two files to a separate folder and opened them", ok:true, why:"Opening restored files is the real proof."},
      {t:"Time Machine shows a backup from earlier today", ok:true, why:"A recent date shows backups are running. (Combine it with a restore to be sure.)"},
      {t:"She checked the restored version was the one she expected", ok:true, why:"Restoring the wrong version is a common surprise; checking catches it."},
      {t:"The external drive’s light comes on when plugged in", why:"Power doesn’t mean the backup is complete, recent, or readable."}]}
   ],
   apply:{
    intro:"Set up a backup for your computer, and test it. You need an external drive or a USB stick with enough space. Choose your device with the buttons above the steps.",
    tasks:[
     {t:"Turn on a computer backup (needs a computer and a drive, about 15 minutes, then a few hours of waiting)", how:{
       win:["These steps are for Windows 11 and 10. Plug in the external drive.","Open **Control Panel** (press Start and type “control panel”) → **System and Security** → **File History**. Select **Turn on**. If the wrong drive is chosen, use **Select drive**.","Leave the computer on until the first backup finishes. Then eject the drive and unplug it.","Optional off-site copy: press Start, type `backup`, open **Windows Backup**, and choose folders to back up to OneDrive (if there is space)."],
       mac:["Plug in the external drive.","Open **Apple menu → System Settings → General → Time Machine**, click **Add Backup Disk** (or **+**), choose the drive and turn on encryption.","Let the first backup finish, then eject the drive in Finder and unplug it."],
       chromeos:["Make sure files you care about are in **Google Drive**, not only in **My files**.","Plug in a drive. In **Files**, copy your important folders from **My files** to it.","Select **Eject** next to the drive, then unplug it."],
       phone:["This task needs a computer. On a phone, make sure Your turns 1 and 2 are done: phone backup on, and photos visible on the web."]
     }, write:"Your backup tool, the drive you used, and the date of the first backup."},
     {t:"Do a restore test on the computer (about 15 minutes)", how:{
       win:["Put a test file in a folder that File History backs up (for example **Documents › practice › restore-me.txt**). Plug in the drive and wait for the next backup (or select **Run now** in File History).","Delete the test file. Then right-click the **practice** folder → **Restore previous versions** (Windows 11: right-click → **Show more options** → **Restore previous versions**).","Choose the newest version, select the arrow next to **Restore** → **Restore to…**, and pick a new folder called `restore-test`.","Open `restore-test`: `restore-me.txt` is there and opens."],
       mac:["Put a test file called `restore-me.txt` in your **practice** folder. Plug in the drive and wait for a backup (Time Machine menu → **Back Up Now**).","Delete the test file and empty it from the Trash.","Open the **practice** folder. Open Time Machine with Spotlight ([[kbd:Cmd]] + [[kbd:Space]], type **Time Machine**).","Go back to a time before you deleted it, select `restore-me.txt` and click **Restore**. Restored items return to their original folder. Open it."],
       chromeos:["Open the drive in **Files** and copy one important file from it back to **My files › restore-test**.","Open it and check it is the right version."],
       phone:["Done in Your turn 3: a photo downloaded from the cloud and opened."]
     }, write:"The date of your restore test, and which file you restored."}
    ],
    proof:"Your phone’s last backup date (today or yesterday). Today’s photo found on the photo website. A computer backup running to a drive that you unplug afterwards (if you have a computer and a drive). A restored file that opened, with the date written down."
   },
   read:[
    {book:"ncsc", where:"“Backing up your data”"},
    {book:"ics", where:"Background reading: Chapter 6, Section 6.6 “Reliability and Security” — “Recovery”", note:"How operating systems recover a file system after a crash; it doesn’t cover personal backups."}
   ]
  }

  ],
  checkpoint:["t1u2-q02","t1u2-q05","t1u2-q06","t1u2-q11","t1u2-q18","t1u2-q23","t1u2-q28","t1u2-q31","t1u2-q33","t1u2-q38","t1u2-q41","t1u2-q44"],
  cpBank:[
    {id:"t1u2-cp01", lesson:"t1u2-l7", level:1, q:"Bao takes a screenshot of an error message with very small text to send to his IT team. Which format keeps every pixel exactly as it was?", options:[
      {t:"`.jpg`", why:"JPEG makes photos small by throwing away some detail. Small text can come out blurry."},
      {t:"`.png`", ok:true, why:"PNG keeps every pixel exactly, which is why it suits screenshots and logos."},
      {t:"`.csv`", why:"A CSV is a table stored as plain text. It can’t hold a picture."},
      {t:"`.zip`", why:"A zip is a container for other files. It is not an image format itself."}
    ]},
    {id:"t1u2-cp02", lesson:"t1u2-l2", level:1, q:"On a Mac, Ayşe’s file has this path: `/Users/ayse/Documents/Choir/2026/schedule.pdf`. Which folder directly contains `schedule.pdf`?", options:[
      {t:"`Choir`", why:"`Choir` is one level higher. It contains the `2026` folder, which contains the file."},
      {t:"`Documents`", why:"`Documents` is further up the path. Read from the right: the folder just before the file name holds it."},
      {t:"`ayse`", why:"`ayse` is her home folder, near the top of the path, not the folder that holds the file."},
      {t:"`2026`", ok:true, why:"A path lists folders from the top down. The last folder before the file name is the one that contains it."}
    ]},
    {id:"t1u2-cp03", lesson:"t1u2-l3", level:1, q:"In the name `2026-01-20_choir_rehearsal-notes_v03.txt`, what job do the underscores and hyphens do?", options:[
      {t:"Underscores separate the parts; hyphens join words inside one part", ok:true, why:"This is the common convention: `_` between date, project, description and version, and `-` inside a part such as `rehearsal-notes`."},
      {t:"They are only decoration, and spaces would do the same job just as well", why:"Spaces break some links and scripts. Underscores and hyphens keep the name readable by machines as well as people."},
      {t:"Hyphens mark the version number and underscores mark the date", why:"The version is shown by `v03`, and the date by its ISO format. The separators have a different job."},
      {t:"They tell the computer which app should open the file", why:"The app is chosen by the extension after the last dot, here `.txt`. Separators don’t affect that."}
    ]},
    {id:"t1u2-cp04", lesson:"t1u2-l7", level:2, q:"Grace sends a report as a `.docx` file. Her colleague replies, “I don’t have Microsoft Word, so I can’t open it.” What is the most useful reply?", options:[
      {t:"“Then I’ll rename it to `.pdf` so you can read it.”", why:"Renaming changes only the label, not the data inside. To make a PDF she would need to export or save as PDF."},
      {t:"“You need to buy Word, because `.docx` files only open in Word.”", why:"A format is not owned by one app. Several programs can open `.docx` files."},
      {t:"“LibreOffice Writer, Google Docs and Pages can open `.docx` too.”", ok:true, why:"The `.docx` format is published as a standard, so many programs open it. Complex layouts may look slightly different."},
      {t:"“I’ll zip it first, and then any app on your computer can open it.”", why:"Zipping puts the file in a container. The document inside is still a `.docx`."}
    ]},
    {id:"t1u2-cp05", lesson:"t1u2-l9", level:2, q:"On his Windows laptop, Owen holds **Ctrl** while he drags `budget.xlsx` from Documents to the Desktop. Both folders are on the same drive. What is the result?", options:[
      {t:"The file moves to the Desktop, so only one copy remains", why:"A plain drag on the same drive moves the file. Holding Ctrl changes that and forces a copy."},
      {t:"A shortcut to the file appears on the Desktop", why:"On Windows, holding Alt while dragging makes a shortcut. Ctrl makes a copy."},
      {t:"There are now two separate copies, one in each of the folders", ok:true, why:"Holding Ctrl while dragging forces a copy. The two files are independent, so editing one won’t change the other."},
      {t:"The file goes to the Recycle Bin", why:"Dragging to the Desktop doesn’t delete anything. Ctrl + drag makes a copy."}
    ]},
    {id:"t1u2-cp06", lesson:"t1u2-l10", level:2, q:"Luca shares a Google Drive folder of rental documents with his landlord as an **Editor**, only so the landlord can read the lease. What has he handed over that he might not expect?", options:[
      {t:"Nothing extra; Editor and Viewer are the same in Google Drive", why:"They are different levels. A Viewer can only read; an Editor can change and delete content."},
      {t:"The landlord can change or delete files and share them with others", ok:true, why:"Editors can change content and, in Google Drive, reshare by default. Give the lowest level that does the job, which here is Viewer."},
      {t:"The landlord can now see every file in Luca’s Drive, not just this folder", why:"Sharing a folder gives access to that folder and what is added to it, not the whole Drive."},
      {t:"The landlord now owns the folder and Luca loses access", why:"Giving Editor access doesn’t change the owner. The risk is the extra power to change and reshare."}
    ]},
    {id:"t1u2-cp07", lesson:"t1u2-l3", level:2, q:"Tavita saves recipes as PDFs. She almost always looks for them by dish name, and the date she saved them rarely matters. Which naming pattern suits her best?", options:[
      {t:"`2025-06-14_banana-bread.pdf`", why:"Date first is best when time order matters most. Tavita browses by dish, so the topic should come first."},
      {t:"`Banana Bread (final).pdf`", why:"Spaces, parentheses and “final” are habits to avoid. They cause problems in links and tell her nothing useful."},
      {t:"`bb1.pdf`", why:"Short codes are not readable by people. Next year she may not remember what “bb” means."},
      {t:"`banana-bread_2025-06-14.pdf`", ok:true, why:"Putting the topic first makes files sort by dish name. The ISO date later still records when she saved it."}
    ]},
    {id:"t1u2-cp08", lesson:"t1u2-l4", level:2, q:"Tomorrow Marta will work on a long flight with no internet. Her three presentations in OneDrive show a **blue cloud** icon. What should she do tonight?", options:[
      {t:"Right-click them and choose **Always keep on this device**", ok:true, why:"A blue cloud means online-only, so they can’t open without internet. Keeping them on the device downloads full copies."},
      {t:"Choose **Free up space** so they’re ready for the flight", why:"Free up space does the opposite: it makes files online-only, which she can’t open offline."},
      {t:"Nothing; they will download on the plane when she opens them", why:"Online-only files download when opened only if there is a connection. With no internet, they won’t open."},
      {t:"Copy shortcuts to the files onto her Desktop", why:"A shortcut is only a pointer. It still points to online-only files, so it doesn’t help offline."}
    ]},
    {id:"t1u2-cp09", lesson:"t1u2-l7", level:3, q:"Jun must email a PDF of a contract but hide a bank account number. He draws a black box over the number in a PDF editor and sends it. What is the problem?", options:[
      {t:"No problem; a PDF can’t be edited, so the hidden number is safe", why:"PDFs are hard to change, not secure. Text can be copied, and many apps can edit PDFs."},
      {t:"The black box will make the PDF file too large to send by email", why:"A black box adds almost nothing to the size. The real risk is the hidden text."},
      {t:"PDFs can’t contain black boxes, so the file will break when opened", why:"PDFs can show shapes like boxes. The issue is what may still be underneath."},
      {t:"The number may still be under the box, where anyone can copy it", ok:true, why:"Covering text with a box can leave it in the file, where it can be copied. He should delete it from the source document, then create the PDF again."}
    ]},
    {id:"t1u2-cp10", lesson:"t1u2-l5", level:3, q:"Ifeoma keeps her music recordings on her desktop PC at home. Which setup meets the 3-2-1 rule?", options:[
      {t:"The PC, plus two external drives that both stay on her desk", why:"That is three copies, but none is off-site. A fire, flood or burglary at home could take all three."},
      {t:"The PC, plus a second folder on the PC, plus a USB stick kept in the same room", why:"The second folder is on the same drive as the original, and the stick is in the same room. Nothing is off-site."},
      {t:"The PC, a cloud backup service, and a backup drive she plugs in each Friday", ok:true, why:"Three copies, two kinds of storage (an external drive and the cloud) and one off-site (the cloud backup). That is 3-2-1."},
      {t:"The PC and a cloud folder that syncs with it, and nothing else", why:"That is only two copies, and they are linked: a deletion or ransomware on one reaches the other."}
    ]},
    {id:"t1u2-cp11", lesson:"t1u2-l4", level:3, q:"Hugo’s laptop has been switched off for a week. Meanwhile, on his phone, he deleted a folder from his synced cloud storage. He now regrets it. What happens when the laptop goes online?", options:[
      {t:"The laptop uploads its old copy of the folder, so it comes back on the phone", why:"Sync copies the latest change, and the latest change was the deletion. It will spread to the laptop, not undo it."},
      {t:"Sync deletes it on the laptop too; the cloud bin online can bring it back", ok:true, why:"Deletions sync everywhere once a device connects. The cloud service keeps deleted files in its own bin on the website for a while, so that is where to restore from."},
      {t:"Nothing; sync only works for files created on the same device", why:"Sync keeps every connected device identical, whichever device made the change."},
      {t:"Sync deletes it on the laptop too, and the folder is now gone for good", why:"The deletion does sync, but it isn’t final yet. Cloud services keep deleted files in a separate bin on their website for a limited time, so he should look there soon."}
    ]},
    {id:"t1u2-cp12", lesson:"t1u2-l5", level:3, q:"An hour ago, Kavya replaced a good paragraph in her cloud document and saved it. The file still exists. What is the quickest way to get the paragraph back?", options:[
      {t:"Look in the Recycle Bin or Trash", why:"The bin holds deleted files. Her file was changed, not deleted, so it isn’t there."},
      {t:"Open the synced copy on her phone, which still has the old text", why:"Sync makes copies identical within minutes, so the phone copy has the same change."},
      {t:"Rename the file with `_v02` so the old version returns", why:"Renaming changes only the name. The content inside stays the same."},
      {t:"Open version history and restore the version from before the edit", ok:true, why:"Version history is made for undoing a bad edit, especially a recent one like this."}
    ]},
  ],
  codex:[
   {id:"files", title:"Files", aka:["document","data file"], tags:["files","basics"], summary:"A file is a named collection of data on storage, with metadata describing it.",
    levels:{
     starter:[
      "A **file** is one item you keep on a device: a photo, a letter, a song, a spreadsheet. Think of it as a sealed envelope. Inside is the content. On the outside is a label with its name, plus a few notes stamped on automatically: when it was made, when it was last changed, how big it is.",
      "Those outside notes are called [[metadata]]. You can see them without opening the file: right-click it and choose **Properties** (Windows) or **Get Info** (Mac).",
      "Files are kept on [[storage]]: the drive inside your computer or phone, a USB stick, or a company’s servers in the cloud. They stay there when the power is off, which is what makes them different from the work you have open in an app but haven’t saved yet.",
      {key:"File = data + a name + metadata."},
      "Why it matters: once you see files as data plus a name plus labels, everyday puzzles make sense. Renaming changes only the name. Copying makes a second, separate envelope. Deleting removes the envelope from its drawer. And sending a file sends its labels too, which is why a photo can reveal where it was taken."
     ],
     builder:[
      "Precisely, a [[file]] is a sequence of bytes stored by the [[operating-system]] under a name, inside a [[folder]]. The OS keeps a record (in the **file system**) of where on the drive those bytes are, so it can find them again.",
      {list:[
        "**Data** — the content, as bytes. A plain-text file with the word `hello` is 5 bytes; a phone photo is a few million.",
        "**Name** — chosen by you or the app, ending in an [[file-extension|extension]] that hints at the format.",
        "**Metadata** — size, created and modified dates, owner and permissions; often format-specific details too. Photos can carry camera settings and GPS location; documents can carry the author’s name."
      ]},
      "Where to see metadata: Windows File Explorer’s **Details** view or right-click → **Properties** → **Details**; Mac Finder’s **Get Info** ([[kbd:Cmd]] + [[kbd:I]]); the info or details view in phone file and photo apps.",
      {warn:"Metadata can reveal more than you intend: a photo’s location, or the previous author of a document you reuse. Many apps have an option to remove personal information before sharing (for example Word’s Document Inspector, or turning off location when sharing a photo on a phone)."},
      "A useful habit: before you share an important file, look at its properties. Check the size (will it fit as an attachment?), the modified date (is this really the latest version?) and, for photos, whether location is included. Thirty seconds of checking prevents the two most common sharing mistakes: sending an old version and sending more information than you meant to."
     ],
     pro:[
      "File systems store a file’s metadata separately from its content. Unix-like systems use an **inode** per file holding size, timestamps, owner, permissions and pointers to data blocks; the file’s name is just a directory entry pointing at that inode. That’s why a single file can have several names (hard links) on such systems, and why renaming within one drive is instant: only the directory entry changes, not the data. Windows NTFS uses a similar Master File Table.",
      "Timestamps vary: most systems keep **modified** (content changed) and **accessed**; “created” is kept by NTFS and APFS but semantics differ, and copying a file often resets the created date while keeping the modified date. Don’t rely on file-system dates as evidence of when a document was written; embedded metadata (EXIF in photos, document properties) can be more informative but is also editable.",
      "Format-level metadata lives *inside* the data: EXIF/XMP in JPEG and HEIC, document properties in Office files, info dictionaries and XMP in PDF. Stripping file-system metadata doesn’t touch it, and vice versa.",
      "Size on screen vs size on disk differ: storage is allocated in blocks (commonly 4 KiB), so a 1-byte file still occupies a block. See {{file-size-units}} for how sizes are counted.",
      "Practical consequence for backups and sync: tools decide what to copy by comparing metadata (size and modified time) and sometimes content hashes. If a program changes a file without updating its modified time, or two machines’ clocks disagree, incremental backups and sync can miss or misjudge changes. When something “didn’t back up”, timestamps are one of the first things professionals inspect."
     ]},
    related:["file-extensions","file-formats","folders-paths"], read:[{book:"ics", where:"Chapter 6, Section 6.5 “File Systems”"}],
    sources:[{t:"OpenStax, Introduction to Computer Science, 6.5 File Systems", url:"https://openstax.org/books/introduction-computer-science/pages/6-5-file-systems"},{t:"OpenStax, Workplace Software and Skills, 2.2 Files and Folders", url:"https://openstax.org/books/workplace-software-skills/pages/2-2-files-and-folders"}], checked:"2026-10"},

   {id:"file-extensions", title:"File extensions", aka:["file name extension","file suffix"], tags:["files","safety"], summary:"The letters after the last dot in a file name, which tell the system what kind of file it is.",
    levels:{
     starter:[
      "A [[file-extension]] is the short code at the end of a file name, after the last dot: `.docx`, `.jpg`, `.pdf`. It’s like the label on a jar: it tells your computer what’s inside, so it can pick the right app and icon.",
      "Windows and Mac **hide** most extensions unless you switch them on. That looks tidy, but it hides useful clues. Criminals use this: a file called `invoice.pdf.exe` shows up as `invoice.pdf` when extensions are hidden, but it is really a program.",
      {tip:"Turn extensions on. Windows 11: File Explorer → **View → Show → File name extensions**. Windows 10: File Explorer → **View** tab → tick **File name extensions**. Mac: Finder → **Settings → Advanced → Show all filename extensions**. iPhone (iOS 16 and later): Files → **⋯** → **View Options** → **Show All Extensions**. ChromeOS and most Android file apps already show them."},
      "Remember the one rule: the real extension is whatever comes after the **last** dot. Everything before it is just name. And changing an extension doesn’t change what’s inside. It’s like relabeling a jar of jam as honey. The jam is still jam."
     ],
     builder:[
      "The operating system keeps a list linking each extension to a default app. That’s why double-clicking `notes.txt` opens a text editor while `notes.docx` opens a word processor. You can change the default: Windows **Settings → Apps → Default apps**, or right-click → **Open with → Choose another app**; Mac **Get Info → Open with → Change All**.",
      {h:"Reading names correctly"},
      {list:[
        "Only the part after the **last** dot is the extension. `2026.03.report.pdf` is a PDF; `photo.jpg.zip` is a zip.",
        "Extensions aren’t case-sensitive on Windows or by default on Mac: `.JPG` and `.jpg` are the same.",
        "Some files have no extension (common on Mac and Linux for programs and system files)."
      ]},
      {h:"Renaming is not converting"},
      "Changing `.heic` to `.jpg` changes only the label; the data stays HEIC, and apps that trust the label may fail. Convert with an app instead: **Export** or **Save As** and choose the new format. Your computer warns before you change an extension. If you didn’t mean to, cancel.",
      {warn:"Be wary of attachments ending in `.exe`, `.msi`, `.bat`, `.cmd`, `.js`, `.vbs`, `.scr` (Windows), `.app`, `.pkg`, `.dmg` (Mac) or `.apk` (Android). These run or install programs. An invoice, résumé or photo should never be one."},
      "Common pairs worth recognizing: `.docx` (Word), `.xlsx` (Excel), `.pptx` (PowerPoint), `.pdf`, `.txt`, `.csv`, `.jpg`/`.jpeg`, `.png`, `.heic`, `.mp4`, `.mov`, `.mp3`, `.zip`. If a file has an extension you don’t recognize, search the extension on a reputable site before opening it, and don’t install software just because a stranger’s file needs it."
     ],
     pro:[
      "Extensions are a convention, not a guarantee. Systems also identify files by content: many formats begin with a **magic number** (PDF starts with `%PDF`, PNG with the bytes `89 50 4E 47`, ZIP-based formats with `PK`). That’s why `.docx`, `.xlsx`, `.pptx`, `.odt` and `.epub` files are all zip containers inside. Rename a `.docx` to `.zip` and you can browse its XML parts (do it on a copy).",
      "macOS also tracks types with Uniform Type Identifiers and can hide an extension per file (Get Info → **Hide extension**), so two files can look identical while one shows its real extension and one doesn’t. The Finder-wide **Show all filename extensions** overrides this.",
      "Security tooling inspects content as well as the extension, but users remain the last line: the double-extension trick, Unicode right-to-left override characters (an invisible character that reverses the text after it, so a name really ending in `.exe` can appear to end in `.pdf`), and icons copied from document apps are all used to disguise executables. Showing extensions everywhere and checking a file’s **Type** column in Details view are cheap, effective habits.",
      "Web servers send a MIME type (`application/pdf`, `image/png`) that browsers use instead of the extension; mismatches explain some “downloaded file won’t open” cases.",
      "Default-app associations can be changed by software you install, which is why a PDF might suddenly open in a different app after an update. In managed workplaces, administrators set these associations centrally. On phones, the share sheet and “Open in” menus play the same role, routing a file to apps that declare they handle its type."
     ]},
    related:["files","file-formats","compression-zip"],
    sources:[{t:"Microsoft Support: File Explorer in Windows", url:"https://support.microsoft.com/en-gb/windows/file-explorer-in-windows-ef370130-1cca-9dc5-e0df-2f7416fe1cb1"},{t:"Apple Support: Show or hide filename extensions on Mac", url:"https://support.apple.com/guide/mac-help/mchlp2304"}], checked:"2026-11"},

   {id:"file-formats", title:"File formats", aka:["file types","open formats","proprietary formats"], tags:["files","formats"], summary:"How data is arranged inside a file, and why open, widely supported formats last longer.",
    levels:{
     starter:[
      "A [[file-format]] is the agreed way the data inside a file is arranged, like the grammar of a language. The extension is the label on the outside; the format is what’s really inside.",
      "Everyday formats: `.docx` (documents), `.xlsx` (spreadsheets), `.pptx` (slides), `.pdf` (fixed-layout documents), `.txt` and `.csv` (plain text and simple tables), `.jpg`, `.png` and `.heic` (images), `.mp4` (video), `.zip` (a bundle of files).",
      "Some formats are **open** — anyone may read the rules and make software for them. Others are **proprietary** — owned by one company. Open, widely used formats are safer for things you want to read in 20 years or share with anyone.",
      {tip:"Send finished things as PDF; send things others must edit in the editable format."},
      "A quick test before you send: will the other person be able to open this, and do they need to change it? If they only need to read it, a PDF is safest. If they need to edit it, send the editable file, or share an online document. If you don’t know what software they have, choose a widely supported format."
     ],
     builder:[
      {table:[
        ["Format","Best for","Keep in mind"],
        ["PDF","Finished documents, forms, print","Layout fixed; not fully secure; editing is awkward"],
        ["DOCX / ODT","Documents to edit","Complex layouts can shift between apps"],
        ["XLSX / ODS","Spreadsheets with formulas","CSV loses formulas, formatting and extra sheets"],
        ["CSV / TXT","Simple data and notes","Opens anywhere; no formatting"],
        ["JPEG","Photos","Lossy: re-saving many times loses quality"],
        ["PNG","Screenshots, logos, diagrams","Lossless; large for photos"],
        ["HEIC","iPhone photos (space-saving)","Not every app or website accepts it"]
      ]},
      "An [[open-format]] has a published specification anyone may implement: plain text, CSV, PNG, OpenDocument (`.odt`, `.ods`) and [[pdf|PDF]] (ISO 32000). A [[proprietary-format]] is controlled by one vendor and may not be fully documented, such as Apple Pages’ `.pages` files; they open well only in the vendor’s apps.",
      "Office’s `.docx`, `.xlsx` and `.pptx` are in between: created by Microsoft, but published as the international standard ISO/IEC 29500, which the US Library of Congress lists as an open standard. That’s why LibreOffice, Google Docs and Apple’s apps open them.",
      {h:"Converting properly"},
      "Use **Save As**, **Export** or **Download as** to rewrite the data in a new format. On iPhone, **Settings → Camera → Formats → Most Compatible** captures JPEG instead of HEIC; Apple notes that photos are often converted to JPEG automatically when shared with or imported to devices that don’t support HEIF.",
      "When a file won’t open, the cause is usually one of three things: the app doesn’t support that format (try another app or an online viewer), the file was renamed with the wrong extension, or the download didn’t finish (check the size against what you expected)."
     ],
     pro:[
      "For long-term keeping, archives assess formats on **disclosure** (is the spec public?), **adoption**, **transparency** (can it be read with basic tools?), **self-documentation**, **external dependencies** (fonts, codecs) and **patents**. The Library of Congress’s Sustainability of Digital Formats site documents these factors format by format.",
      "Preservation-oriented variants exist: **PDF/A** (ISO 19005) forbids features that depend on the outside world, such as external fonts and some active content, so a document renders the same decades later. Research repositories often prefer CSV with a data dictionary over XLSX, and TIFF or PNG over proprietary camera formats, for the same reason.",
      "Lossy vs lossless matters in workflows: JPEG re-encoding accumulates artifacts, so edit from a lossless master and export JPEG at the end. HEIF is a container standard (ISO/IEC 23008-12); Apple’s HEIC uses HEVC-coded images, whose patent licensing is one reason support is patchy outside Apple.",
      "CSV has no single strict standard (RFC 4180 describes common practice); delimiters, quoting, text encoding (use UTF-8) and decimal separators vary by locale. Document them in a README when sharing data.",
      "When choosing formats for a team or project, write the choice down: master copies in an editable, well-supported format; exchange copies in PDF or CSV; archive copies in preservation formats such as PDF/A. This avoids a slow drift into dozens of formats that only one person’s software can open."
     ]},
    related:["file-extensions","files","compression-zip"], read:[{book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “File Types”"}],
    sources:[{t:"Library of Congress: DOCX Transitional (Office Open XML), ISO 29500", url:"https://loc.gov/preservation/digital/formats/fdd/fdd000397.shtml"},{t:"Library of Congress: PDF/A-2, use of ISO 32000-1", url:"https://loc.gov/preservation/digital/formats/fdd/fdd000319.shtml"},{t:"Apple Support: Using HEIF or HEVC media on Apple devices", url:"https://support.apple.com/en-us/116944"}], checked:"2026-10"},

   {id:"compression-zip", title:"Compression and zip files", aka:["zipping","archives","extract"], tags:["files","compression"], summary:"Zip bundles files into one and shrinks them without losing anything; already-compressed files barely shrink.",
    levels:{
     starter:[
      "A [[zip]] file is a parcel: one file that holds many files and folders. It’s handy for emailing a folder as a single attachment or downloading many files at once.",
      "Zipping usually also squeezes the contents smaller. That squeezing is [[compression]]. Zip compression is **lossless**: when you unzip, you get back every file exactly as it was.",
      "Documents and text often shrink a lot. Photos, videos and PDFs hardly shrink, because they are already compressed.",
      {tip:"Unzip (extract) before you work on the files. Editing a file while it’s still inside the zip can make your changes seem to vanish."},
      "Zip is also how many websites deliver several files at once: “Download all” often gives you a single .zip. Remember to extract it before using the files, then delete the zip if you don’t need it, so you don’t end up with two copies of everything taking up space."
     ],
     builder:[
      {table:[
        ["System","Zip","Unzip"],
        ["Windows 11 and 10","Right-click → **Send to → Compressed (zipped) folder** (Windows 11: first **Show more options**; newer Windows 11 also has **Compress to → ZIP File**)","Right-click → **Extract All**"],
        ["macOS","Control-click → **Compress**","Double-click the .zip"],
        ["ChromeOS","Select, right-click → **Zip**","Double-click to open; right-click → **Extract all**"],
        ["iPhone (Files)","Touch and hold → **Compress**","Tap the .zip"],
        ["Android","Depends on the app; Files by Google can **Extract**","Tap the .zip → **Extract**"]
      ]},
      "How it works, roughly: lossless compression finds repetition (the same words, runs of identical pixels) and writes it once with a note saying “repeat here”. Unzipping follows the notes to rebuild every byte. **Lossy** compression (JPEG, MP3, MP4) instead throws away detail people are unlikely to notice; it can’t be undone, and running zip on it finds little repetition left.",
      {warn:"A zip can hide a program inside. Treat zips from unexpected senders like any suspicious attachment, and look at the extensions of the files inside before opening anything."},
      "Recent Windows 11 versions can also create 7z and TAR archives, and open several other archive formats such as RAR. Other free tools (such as 7-Zip on Windows or The Unarchiver on Mac) handle more.",
      "Good uses for zip: sending a folder of documents as one attachment; keeping a finished project as a single archive file; and getting under an email size limit when the files are text-heavy. Poor uses: trying to shrink photos or videos (use a cloud sharing link instead) and “protecting” files, which zip doesn’t do on its own."
     ],
     pro:[
      "ZIP stores each file compressed independently (usually with DEFLATE) plus a central directory at the end of the archive, which is why you can list or extract one file without decompressing the rest, and why a truncated download often fails to open at all. Formats like `.tar.gz` instead compress the whole stream, often achieving better ratios on many small similar files but requiring sequential reading.",
      "Compression ratio depends on entropy. Text and CSV commonly compress to a fraction of their size; JPEG, MP4, PDF (which usually compresses internally), and Office x-files (already zip containers) barely change. Encrypted data is incompressible by design, so compress *before* encrypting.",
      "ZIP’s legacy “ZipCrypto” password protection is weak; AES-256 zip encryption (supported by 7-Zip and others) is far stronger, but the standard Compress options in File Explorer and Finder don’t create password-protected zips. For sensitive sharing, a cloud link limited to named people is often more practical than a password-protected zip sent by email.",
      "Watch for path problems when unzipping archives made on another system: long paths, characters illegal on Windows, and macOS’s `__MACOSX` metadata folders are common annoyances.",
      "Archives can be spanned or split into parts (`.z01`, `.001`) for size limits; all parts must be present to extract. Self-extracting archives (`.exe`) are programs and deserve the same caution as any executable. Integrity is checked with CRC-32 per file in ZIP, which detects accidental corruption but not deliberate tampering; for that, compare a published cryptographic hash such as SHA-256."
     ]},
    related:["file-formats","file-extensions","files"], read:[{book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Compressing and Extracting Files”"}],
    sources:[{t:"Google Chromebook Help: Open, save, or delete files on your Chromebook", url:"https://support.google.com/chromebook/answer/1700055?hl=en"},{t:"OpenStax, Workplace Software and Skills, 2.2 Files and Folders", url:"https://openstax.org/books/workplace-software-skills/pages/2-2-files-and-folders"}], checked:"2026-11"},

   {id:"folders-paths", title:"Folders and paths", aka:["directories","file path","home folder"], tags:["files","navigation"], summary:"Folders form a tree; a path is the route from the top of the tree to one file.",
    levels:{
     starter:[
      "A [[folder]] (also called a directory) is a container for files and other folders, like a drawer holding labeled boxes. Folders inside folders form a tree, from one top level down to every file.",
      "Each person who signs in has a [[home-folder]] holding their Desktop, Documents, Downloads and Pictures.",
      "A [[path]] is a file’s full address: every folder from the top down to the file. On Windows it looks like `C:\\Users\\Amara\\Documents\\minutes.docx`; on a Mac, `/Users/amara/Documents/minutes.docx`.",
      {tip:"Use Downloads as a doormat, not a filing cabinet: move files on to where they belong."},
      "Think of a path as directions: “start at the top, go into Users, then Amara, then Documents, and the file is there.” When someone asks where a file is, a path is the precise answer.",
      "Moving and copying are different. Copying leaves the original and makes a second one; moving takes it from one place to another. Dragging to a USB stick copies; dragging within the same drive moves."
     ],
     builder:[
      {table:[
        ["","Windows","macOS / Linux"],
        ["Top of tree","A drive letter, such as `C:\\`","The root `/`"],
        ["Separator","Backslash `\\`","Forward slash `/`"],
        ["Home folder","`C:\\Users\\name`","`/Users/name` (Mac), `/home/name` (Linux)"],
        ["Copy a path","Right-click → **Copy as path**","Control-click, hold Option → **Copy … as Pathname**"]
      ]},
      "ChromeOS’s Files app shows locations as a breadcrumb (My files › Downloads) rather than a typed path. Files in **My files** are kept only on the Chromebook; **Google Drive** is online.",
      {h:"Moving vs copying"},
      "Dragging within the same drive **moves**; dragging to another drive **copies**. Force a copy with [[kbd:Ctrl]] (Windows) or [[kbd:Option]] (Mac) while dragging; force a move with [[kbd:Shift]] (Windows) or [[kbd:Cmd]] (Mac). Keyboard: copy with Ctrl/Cmd + C then V; move with Ctrl + X then V on Windows, or Cmd + C then Option + Cmd + V on a Mac.",
      {h:"Shortcuts"},
      "A [[shortcut]] (Mac: alias) points to a file elsewhere. Deleting it doesn’t delete the file; copying it to a USB stick copies only the pointer.",
      "Windows forbids `\\ / : * ? \" < > |` in names. Mac Finder forbids the colon. Keep names free of these everywhere for safety.",
      "Searching beats remembering: File Explorer’s search box, Spotlight on a Mac ([[kbd:Cmd]] + [[kbd:Space]]) and the Launcher on ChromeOS find files by name and often by words inside them. Sorting a folder by **Date modified** finds what you worked on recently."
     ],
     pro:[
      "**Absolute** paths start at the root (`/Users/amara/…`, `C:\\Users\\…`); **relative** paths start from the current folder (`../data/raw.csv`, where `..` means the parent). Relative paths make project folders portable, which is why research projects keep code and data under one top folder.",
      "Windows also uses UNC paths for network shares (`\\\\server\\share\\folder`) and environment variables such as `%USERPROFILE%`; macOS and Linux use `~` for the home folder in terminals. Windows paths historically had a 260-character limit (MAX_PATH); newer Windows can lift it, but some apps still fail on long paths, especially deep cloud-synced folders.",
      "Case sensitivity differs: Windows (NTFS) and macOS (APFS default) are case-insensitive but case-preserving; Linux is case-sensitive, so `Report.pdf` and `report.pdf` can coexist there and collide when synced to a Mac or PC.",
      "Moves within one volume are a metadata update (instant, permissions kept); moves across volumes are copy-then-delete (slow, and can fail midway). Windows known folders (Desktop, Documents, Pictures) can be **redirected** (OneDrive’s folder backup does exactly this), so the path may become `C:\\Users\\name\\OneDrive\\Documents`. Check the address bar when a file seems to have ‘moved’.",
      "Search indexes are a separate database the OS maintains; files in excluded or unindexed locations (some external drives, network shares, online-only placeholders) may not appear, and rebuilding the index fixes many “search can’t find it” problems. On macOS, Spotlight can be limited per volume in Settings; on Windows, indexing options are in Settings → Privacy & security → Searching Windows."
     ]},
    related:["files","file-naming","recycle-bin"], read:[{book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “What Is a Folder?”"},{book:"ics", where:"Chapter 6, Section 6.5 “File Systems”"}],
    sources:[{t:"Microsoft Support: File Explorer in Windows", url:"https://support.microsoft.com/en-gb/windows/file-explorer-in-windows-ef370130-1cca-9dc5-e0df-2f7416fe1cb1"},{t:"Google Chromebook Help: Open, save, or delete files", url:"https://support.google.com/chromebook/answer/1700055?hl=en"}], checked:"2026-10"},

   {id:"recycle-bin", title:"Recycle Bin and Trash", aka:["Trash","Recently Deleted","deleted items"], tags:["files","recovery"], summary:"Where deleted files wait before being removed for good, and the cases that skip it.",
    levels:{
     starter:[
      "When you delete a file, it usually goes to the [[recycle-bin]] (Windows) or Trash (Mac, ChromeOS), not straight into oblivion. It waits there so you can restore it if you change your mind.",
      {list:["Windows: open **Recycle Bin** → right-click the file → **Restore**.","Mac: open **Trash** in the Dock → select → **File → Put Back**.","ChromeOS: **Files → Trash** → **Restore from trash**.","iPhone: **Files → Browse → Recently Deleted** → **Recover**.","Android, Files by Google: menu → **Trash** → **Restore**. Samsung My Files: **Recycle bin** → **Edit** → **Restore**. Both keep files for 30 days."]},
      "The bin is for quick “oops” moments. It isn’t a backup: if the device is lost or broken, the bin goes with it.",
      "Good habits: check the bin before you empty it, empty it only when you’re sure, and remember that a cloud service has its **own** bin on its website, separate from the one on your computer. If something vanished from a synced folder, look there too."
     ],
     builder:[
      {table:[
        ["Bin","How long items stay"],
        ["Windows Recycle Bin","Until emptied, until it reaches its size limit (oldest go first), or as set in Storage Sense"],
        ["macOS Trash","Until emptied, or 30 days if **Remove items from the Trash after 30 days** is on (Finder Settings → Advanced)"],
        ["ChromeOS Trash","30 days"],
        ["OneDrive (cloud)","30 days for personal accounts; 93 days by default for work or school"],
        ["Google Drive (cloud)","30 days"],
        ["iCloud Drive Recently Deleted","30 days"]
      ]},
      {warn:"Deletions that skip the bin: on Windows, [[kbd:Shift]] + [[kbd:Delete]], and files deleted from many USB sticks, memory cards and network drives; on a Mac, **Delete Immediately**. Deleting on one synced device also deletes the cloud copy, so check the **cloud** bin on the website."},
      "Cloud bins usually count against your storage quota until emptied.",
      "Restoring from a bin puts the file back in its original folder. If that folder no longer exists, the system usually recreates it. If you can’t find a restored file, search for its name or sort its original folder by **Date modified**.",
      "Tip: the Windows Recycle Bin has a maximum size per drive (right-click → **Properties**). If you often delete big files, the oldest deleted items are removed sooner than you might expect."
     ],
     pro:[
      "Deleting usually removes only the file system’s pointer; the data blocks stay until overwritten. On hard drives this is why recovery tools sometimes work after the bin is emptied. On SSDs, the TRIM command lets the drive erase freed blocks in the background, so emptied-bin recovery is much less likely, so don’t count on it.",
      "Conversely, “deleted” doesn’t mean “gone” for privacy: before selling or giving away a device, use the system’s full reset (which on modern encrypted devices discards the encryption key) rather than just emptying the bin.",
      "Organizations often add their own retention: Microsoft 365 administrators can change OneDrive’s retention, and some cloud services have a second-stage bin that administrators can restore from after the user’s bin is emptied. Apple suggests checking iCloud.com’s **Data Recovery** page (**Restore Files**) if a file isn’t in iCloud Drive’s Recently Deleted.",
      "Cleaning tools (Storage Sense on Windows, “empty Trash automatically” on Mac) shorten your safety window without telling you. Know whether they’re on.",
      "Bins are per-volume on most systems: an external hard drive usually keeps its own hidden bin (`$RECYCLE.BIN` on Windows, `.Trashes` on Mac; many USB sticks on Windows have none, which is why deletions there skip the bin), so deleted files there still use the drive’s space until emptied, and plugging the drive into another computer may show or hide them differently. That’s also why “I deleted everything but the USB drive is still full” happens."
     ]},
    related:["version-history","backup","folders-paths"], read:[{book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Recovering a File”"}],
    sources:[{t:"Apple Support: Delete files and folders on Mac", url:"https://support.apple.com/en-al/guide/mac-help/mchlp1093/26/mac"},{t:"Microsoft Support: Restore deleted files or folders in OneDrive", url:"https://support.microsoft.com/en-us/office/restore-deleted-files-or-folders-in-onedrive-949ada80-0026-4db3-a953-c99083e6a84f"},{t:"Apple Support: If you’re missing files in iCloud Drive", url:"https://support.apple.com/en-au/111763"},{t:"Files by Google Help: Move files to Trash & restore files from Trash", url:"https://support.google.com/files/answer/10607740?hl=en"}], checked:"2026-11"},

   {id:"file-naming", title:"File naming conventions", aka:["naming files","ISO 8601 dates","version numbers"], tags:["organizing","research data"], summary:"Names that people and computers can read, that sort by date and version, and that avoid troublesome characters.",
    levels:{
     starter:[
      "A good file name tells you what a file is, when it’s from, and which version it is, without opening it.",
      {list:[
        "Dates as **YYYY-MM-DD** ([[iso-8601]]): `2026-04-03`. No confusion between countries, and files sort in time order.",
        "Versions with leading zeros: `v01`, `v02` … `v10`.",
        "No spaces or special characters: use hyphens and underscores.",
        "Short but meaningful words, not codes only you understand."
      ]},
      {ex:"2026-04-03_food-bank_shift-plan_v02.xlsx", label:"Example", mono:true},
      "Avoid “final”. It’s never final.",
      "Why bother? Because in a year you won’t remember what `doc3_new.docx` was, and a colleague never knew. A name like the example above tells anyone what the file is, when it’s from and which version it is, and it lines up neatly in date order when the folder is sorted by name.",
      "Start small: use the pattern for new files from today, and rename old ones only when you touch them."
     ],
     builder:[
      "Research data-management guides (The Turing Way; university libraries such as Boston University, UC Davis and the University of British Columbia) agree on three qualities: names should be **readable by people**, **readable by machines**, and **sort in a useful order**.",
      {table:[
        ["Rule","Why"],
        ["ISO 8601 dates (YYYY-MM-DD or YYYYMMDD)","Unambiguous internationally; sorts chronologically as text"],
        ["Zero-padded numbers (001, 002…)","Character-by-character sorting puts v10 before v2 otherwise"],
        ["Underscores between parts, hyphens within","Easy to read and to split into parts by software"],
        ["No spaces, `/ \\ : * ? \" < > | & $ # %` or accents","Avoids errors on Windows, in web links and in scripts"],
        ["Short (about 25–40 characters), consistent order","Readable on screen; fits within path-length limits"]
      ]},
      "Windows File Explorer and macOS Finder sort numbers by value, so `v2` appears before `v10` there, but websites, cloud listings and scripts often don’t. Padding makes order correct everywhere.",
      "Put the date first when time order matters (minutes, invoices, events); put the topic first when you browse by subject. Write your convention in a `README` so others follow it.",
      "Worked example for different lives: a family might name scans `2026-01-15_electricity-bill.pdf`; a café, `2026-03-04_invoice_0147.pdf`; a student, `2026-05-02_essay_part-03_v05.docx`; a researcher, `20260710_site-A_survey-results_v01.csv`. The same rules work across all of them, which is exactly why research guides recommend them."
     ],
     pro:[
      "Design names to be **parseable**: if every name is `date_project_content_version.ext`, a script (or a spreadsheet formula) can split on underscores into columns. That’s why guides reserve underscores as field separators and use hyphens inside fields. Keep fields in a fixed order and define controlled vocabularies (site codes, sample types) in the README.",
      "Separate **identity** from **status**: a name should say what a file is, not whether it’s approved. Track status through folders (`working/`, `submitted/`), version history, or a log. For collaborative work, a version-control system (such as Git, for code and text) or the version history in cloud editors records who changed what, which file names never can.",
      "Edge cases: avoid leading dots (hidden on Mac/Linux), trailing spaces or dots (Windows strips them), reserved Windows names (`CON`, `PRN`, `AUX`, `NUL`, `COM1`…) and names differing only by case (collide on Windows and Mac). Non-ASCII characters can be stored in different Unicode normalization forms on different systems, so `café` may not match `café` after syncing between Mac and Linux.",
      "For photos and scanned records, camera names (`IMG_4821`) are unique-ish but meaningless; batch-rename tools (built into Finder, PowerToys on Windows, photo managers) can prefix ISO dates taken from metadata.",
      "For large collections, consider a short code list in the README (site codes, people’s initials, sample types) and validate names automatically: a simple pattern such as `^\\d{4}-\\d{2}-\\d{2}_[a-z0-9-]+_[a-z0-9-]+_v\\d{2}\\.[a-z]+$` can flag names that break the convention before they spread."
     ]},
    related:["folders-paths","version-history","files"], read:[{book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Best Practices in Using and Organizing Folders and Files”"}],
    sources:[{t:"The Turing Way: Naming files, folders and other things", url:"https://book.the-turing-way.org/project-design/filenaming"},{t:"UBC Library Research Data Management: Organize", url:"https://researchdata.library.ubc.ca/plan/organize-your-data"},{t:"Boston University Libraries: Research Data Management, Naming Conventions", url:"https://library.bu.edu/data_management/naming"}], checked:"2026-10"},

   {id:"cloud-storage", title:"Cloud storage", aka:["the cloud","online storage","Google Drive, OneDrive, iCloud Drive, Dropbox"], tags:["cloud","storage"], summary:"Keeping files on a provider’s servers, reached through the internet, with sync, sharing and limits.",
    levels:{
     starter:[
      "[[cloud-storage]] means keeping your files on a company’s computers in data centers, reached over the internet. Examples include Google Drive, iCloud Drive, OneDrive and Dropbox.",
      "The [[cloud]] is not in the sky: it is buildings full of servers. The benefit is that your files survive a lost laptop and can be opened from any device. The trade-offs: you need internet for files not stored on your device, you depend on your account, and free space is limited.",
      {tip:"Protect the account that holds your cloud files with a strong password and two-step sign-in. Losing the account can mean losing the files."},
      "Cloud storage is most useful for three things: reaching files from any device, sharing with other people, and keeping a copy away from your home or office. It’s less good when you have poor internet, when the files are very sensitive and you don’t trust the provider, or when it’s your only copy.",
      "Before relying on it, check how much free space you have and what happens when it fills up."
     ],
     builder:[
      "Most people use cloud storage through a **sync app**, which keeps a local folder and the cloud copy identical (see {{sync}}). You can also use it just through a website or phone app.",
      {table:[
        ["Free tier (checked Nov 2026)","Shared with"],
        ["Google: up to 15 GB","Gmail, Google Drive and Google Photos together"],
        ["Apple iCloud: 5 GB","iPhone/iPad backups, iCloud Photos, iCloud Drive, other app data"],
        ["Microsoft OneDrive: 5 GB","OneDrive files and photos, Outlook.com attachments and Microsoft 365 apps"]
      ]},
      "Plans and prices change, so check your provider. When an account is full, uploads and syncing stop; with Google, Gmail can stop receiving mail. Look at what uses your space before paying: videos and old phone backups are common culprits, and cloud bins often still count.",
      "Cloud storage makes sharing easy ({{sharing-permissions}}) and gives you an off-site copy, but synced storage alone is not a full backup ({{backup}}).",
      "Choosing a service: the one built into your devices is usually simplest (iCloud on Apple devices, Google Drive on Android and Chromebooks, OneDrive on Windows), but they all work across platforms through apps and websites. Consider: free space and price, how sharing works for the people you work with, whether your school or employer provides one, and how you would export your files if you leave."
     ],
     pro:[
      "Providers achieve durability by replicating or erasure-coding data across disks, servers and often sites; that protects against hardware failure, not against user actions that the system is designed to faithfully replicate (deletion, overwrite, ransomware encryption).",
      "Consider: **jurisdiction and data residency** (where data is stored and which laws apply), **encryption** (most services encrypt in transit and at rest but hold the keys; options such as Apple’s Advanced Data Protection provide end-to-end encryption where the provider can’t read most data, at the cost of harder recovery), **account recovery** (recovery codes and trusted contacts), **organizational policies** (work accounts are controlled by administrators and may be removed when you leave), and **exit** (Google Takeout and similar tools export your data).",
      "Shared storage pools (Google’s free storage of up to 15 GB across services) and family plans complicate quotas: one member’s videos can fill shared space. Business and education plans often have different retention, sharing restrictions and administrator recovery options than personal ones.",
      "Availability is not the same as durability: providers publish service-level targets for uptime, and outages, while rare, happen. If you must reach certain files during an outage or with no connectivity (travel, emergencies), keep them pinned offline or on local storage as well.",
      "Finally, read what a provider does with inactive accounts: some delete content from accounts unused for a long period, which matters for archives you rarely open."
     ]},
    related:["sync","files-on-demand","sharing-permissions"], read:[{book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Google Drive, SharePoint, and OneDrive”"}],
    sources:[{t:"Google One Help: How your storage works", url:"https://support.google.com/googleone/answer/9312312?hl=en"},{t:"Apple Support: Manage your iCloud storage", url:"https://support.apple.com/en-us/108922"},{t:"Microsoft Support: Microsoft storage FAQs", url:"https://support.microsoft.com/en-us/onedrive/microsoft-storage-faqs"},{t:"Microsoft Support: Back up and restore with Windows Backup", url:"https://support.microsoft.com/en-us/windows/back-up-and-restore-with-windows-backup-87a81f8a-78fa-456e-b521-ac0560e32338"}], checked:"2026-11"},

   {id:"sync", title:"Sync", aka:["synchronization","syncing","sync conflict"], tags:["cloud"], summary:"Keeping copies on several devices identical, including deletions and mistakes.",
    levels:{
     starter:[
      "[[sync]] (short for synchronize) keeps the same files identical on all your devices. Change a file on your laptop, and the change appears on your phone and in the cloud.",
      "It’s like several assistants who watch every copy of your notebook and update the others whenever one changes.",
      {warn:"Sync copies **everything**, including deletions and mistakes. Delete a photo on one device and it disappears from all of them. That’s why sync is not a backup."},
      "Sync is wonderful when it works: write a shopping list on the laptop, see it on the phone at the shop. Just remember what it is: a mirror, not a safe. A mirror shows every change, good or bad.",
      "Keep the sync app running, and check its icon now and then for warnings."
     ],
     builder:[
      "A sync app runs on each device, watches a folder, uploads changes to the provider and downloads changes made elsewhere. It needs to be running and online; a device that’s been off catches up later.",
      "Status icons tell you what’s happening: typically a check mark (up to date), circling arrows (syncing), a cloud (online-only) and a red cross or warning (problem). Check them before shutting the laptop when you’ve saved something important.",
      {h:"Sync conflicts"},
      "A [[sync-conflict]] happens when the same file is changed in two places before sync can compare them (for example, offline on a train). Services avoid data loss by **keeping both copies**, renaming one (often adding the device name or “conflict”). Compare, merge into one, then delete the extra. Online co-editing (Google Docs, Microsoft 365 on the web, iWork for iCloud) avoids most conflicts by having everyone edit one copy.",
      {tip:"When switching a computer from one sync setting to another, Google’s advice is to make sure everything has finished syncing first, so nothing is lost."},
      "Common sync problems and fixes: a file won’t sync because it’s open in another app (close it); the name has characters another system doesn’t allow (rename it); the account is full (free space or upgrade); or the computer was offline (connect and wait). Most sync apps have a status panel listing items that failed and why. Open it before assuming files are lost."
     ],
     pro:[
      "Sync engines compare state (timestamps, hashes, change journals) between client and server; most use a “last writer wins with conflict copy” policy for binary files, because they can’t merge their contents. Real-time editors use operational transformation or CRDT-style algorithms to merge edits character by character, which is why online documents rarely conflict.",
      "Failure modes: clock skew and offline edits produce conflicts; long paths, illegal characters or files open in another app can block sync silently; very large folders slow initial scans; and moving a synced folder outside the sync root looks like a mass deletion to the server.",
      "Sync propagates destructive events by design. Ransomware that encrypts local files triggers uploads of the encrypted versions; mass deletions propagate likewise. Providers mitigate with version history, bulk-restore features (for example OneDrive’s whole-OneDrive restore for Microsoft 365 subscribers) and mass-deletion prompts, but these are time-limited. Pair sync with independent backups.",
      "Selective sync (choosing which folders download to a device) and files-on-demand change what “the local copy” means: some folders may not exist locally at all. Scripts or apps that expect a full local tree can fail or trigger mass downloads. In shared team folders, one person’s accidental move can appear to everyone as a mass deletion, which is why many services warn or let administrators restore in bulk."
     ]},
    related:["cloud-storage","files-on-demand","backup"],
    sources:[{t:"Microsoft Support: Save disk space with OneDrive Files On-Demand", url:"https://support.microsoft.com/en-us/office/0e6860d3-d9f3-4971-b321-7092438fb38e"},{t:"Google Drive Help: Stream & mirror files with Drive for desktop", url:"https://support.google.com/drive/answer/13401938?hl=en"}], checked:"2026-10"},

   {id:"files-on-demand", title:"Online-only files (files on demand)", aka:["Files On-Demand","Optimize Mac Storage","Stream files","Available offline"], tags:["cloud","storage"], summary:"Placeholders that look like files but download only when opened, and the safe way to free space.",
    levels:{
     starter:[
      "To save space, cloud apps can keep some files **only online** and show a placeholder on your device. It looks like the file, but it downloads only when you open it. This is called [[files-on-demand]].",
      "That’s great for space, but online-only files won’t open without internet. Before a trip, mark the files you need as available offline.",
      {warn:"To free space, use the app’s **Free up space** or **Remove Download** option. Never delete. Deleting a placeholder deletes the file everywhere."},
      "How to tell: look for a little cloud icon next to the file. A check mark or a solid circle usually means it’s on your device. Opening an online-only file downloads it, which can take a while for large files on slow connections.",
      "Online-only files still count toward your cloud storage, even though they take no space on your device."
     ],
     builder:[
      {table:[
        ["Service","Online-only","Kept on device"],
        ["OneDrive (Windows)","Blue cloud icon; **Free up space**","Green check (downloaded) or solid green circle (**Always keep on this device**)"],
        ["iCloud Drive (Mac)","Cloud icon; **Remove Download**; **Optimize Mac Storage** moves older files to iCloud when space is needed","**Download Now**, or **Keep Downloaded** to pin (macOS Sequoia and later)"],
        ["Google Drive for desktop","**Stream files** (default for My Drive; shared drives are always streamed)","**Mirror files**: full local copy"],
        ["ChromeOS Files","Google Drive items by default","Turn on **Available offline**"],
        ["Phones","Google Photos: profile → **Free up space on this device**. iPhone: **Optimize iPhone Storage** (Settings → your name → iCloud → Photos). Cloud icon in Files (iPhone)","**Make available offline** in the Google Drive app; **Download and Keep Originals** on iPhone"]
      ]},
      "Microsoft’s documentation states plainly that deleting an online-only file from your device deletes it from OneDrive on all devices and online. Google notes that streamed files still count toward your Google storage, while mirrored files use local disk space too.",
      "Before traveling, mark the folders you need as always available, let them download fully (watch the icons), and then check one opens with Wi-Fi turned off. On a Chromebook, also make sure offline access is switched on in Google Drive’s web settings first, or the **Available offline** switch may not appear.",
      "Phones behave the same way: the iPhone Files app shows a cloud icon on items in iCloud Drive that aren’t downloaded yet, and the Google Drive app keeps files online unless you mark them for offline use."
     ],
     pro:[
      "Technically, these use OS-level placeholder frameworks: Windows Cloud Files API (cfapi) and macOS File Provider. Placeholders carry metadata (size, dates) so apps and search can see them; reading the data triggers a **hydration** download. Some apps (backup tools, antivirus, indexers) can trigger mass hydration unintentionally, filling the disk.",
      "Backup implications: a local backup tool (File History, Time Machine) can only back up what’s physically present. Time Machine and others may skip online-only files or back up only placeholders, so files that exist only in the cloud are protected only by the cloud provider. If you rely on local backups for 3-2-1, pin important folders as always available and check that your backup tool really includes them, since some tools exclude cloud-sync folders entirely.",
      "Streaming modes also depend on the sync app running; Google notes streamed files are only accessible while Drive for desktop is running. Enterprise admins can enforce files-on-demand or set storage-sense policies that dehydrate files not opened for a set number of days.",
      "When migrating to a new computer, remember that online-only files aren’t on the old machine’s disk: copying the old disk won’t carry them, but they don’t need carrying: signing in to the sync app on the new machine restores the placeholders. Conversely, files outside the sync root are not in the cloud and must be moved deliberately.",
      "If disk space suddenly fills after installing a new tool, check whether it read every file in a synced folder and so downloaded them all."
     ]},
    related:["sync","cloud-storage","backup"],
    sources:[{t:"Microsoft Support: Save disk space with OneDrive Files On-Demand", url:"https://support.microsoft.com/en-us/office/0e6860d3-d9f3-4971-b321-7092438fb38e"},{t:"Apple Support: Work with folders and files in iCloud Drive on Mac", url:"https://support.apple.com/en-au/guide/mac-help/-mchl1a02d711/mac"},{t:"Google Chromebook Help: Use Google Drive files offline", url:"https://support.google.com/chromebook/answer/2809731?hl=en"}], checked:"2026-11"},

   {id:"sharing-permissions", title:"Sharing links and permissions", aka:["share","anyone with the link","viewer, commenter, editor"], tags:["cloud","privacy","collaboration"], summary:"Invite named people or share a link, and give the lowest permission that does the job.",
    levels:{
     starter:[
      "There are two ways to share a cloud file:",
      {list:["**Invite people** by email. Only they get in.","**Share a [[sharing-link]].** Depending on settings, anyone who has the link may get in."]},
      "Then choose [[permissions]]: **view** (read only), **comment** (suggest, but not change) or **edit** (change everything).",
      {key:"An “anyone with the link” link is like a house key: whoever holds it can open the door, and links get forwarded."},
      "Give the lowest level that works, and never use an “anyone” link for ID documents, medical or money matters.",
      "A quick checklist before you share: Who exactly needs this? What do they need to do: read, comment or change? Is there anything sensitive inside? Then pick named people and the lowest permission that works. For a public flyer, an anyone-link is fine; for a passport, never."
     ],
     builder:[
      {table:[
        ["Service","Link options","Roles"],
        ["Google Drive","**Restricted** (only people added) or **Anyone with the link**; some files can be **Public** on the web","Viewer, Commenter, Editor"],
        ["OneDrive","**Anyone**, **People in your organization** (work/school), **Only people added** (older screens: **Specific people**)","Can view, Can review, Can edit"]
      ]},
      "Things people don’t expect: Google Drive editors can reshare and change permissions by default (the owner can turn this off); viewers and commenters can download unless you turn that off; anyone who opens a link you shared can see your name and email as owner; and people who open an anyone-link without signing in appear anonymously.",
      "On OneDrive, **expiry dates** and **passwords** on links are available to Microsoft 365 subscribers. To stop sharing: OneDrive → select the item → **Share** → remove the link or person, or choose **Remove access** to make it private again (older screens: details pane → **Manage access**). Google Drive → **Share** → change General access to **Restricted** or remove people.",
      {tip:"Review your **Shared** list a few times a year and remove links you no longer need."},
      "Teaching example: a parents’ group sharing a fundraising spreadsheet. The treasurer gets **Editor**; committee members get **Commenter**; everyone else gets a separate PDF summary, or **Viewer**. When the fundraiser ends, the owner removes access or changes the link to **Restricted**, so the list of families and payments doesn’t stay open indefinitely."
     ],
     pro:[
      "Apply **least privilege** and **need to know**. Prefer named-user sharing for anything personal: it leaves an audit trail (who opened, in many business plans), can be revoked per person, and requires authentication. Anyone-links are bearer tokens: security rests entirely on the link staying private, and they leak through forwarding, chat previews, browser history, shared screens and public posts.",
      "Folder sharing is inherited: files later added to a shared folder are shared too, and in Google Drive an anyone-link on a file isn’t restricted by the folder’s own settings. Moving a file into a shared folder may widen access; moving it out may not remove access granted directly.",
      "In organizations, administrators can disable external or anonymous links, force expiry, and apply sensitivity labels; personal accounts lack these controls. When a collaborator leaves, remove them explicitly, and when *you* leave an organization, files you own in a work account may be deleted or transferred, breaking links others rely on.",
      "Ownership matters as much as access: in many services the owner’s storage holds the file and the owner’s account deletion removes it. For shared team resources, use shared drives or team sites owned by the organization rather than an individual’s personal folder, so work survives people leaving."
     ]},
    related:["cloud-storage","sync","files"], read:[{book:"wss", where:"Chapter 2, Section 2.6 “Collaboration” — “Sharing a Document”"}],
    sources:[{t:"Google Drive Help: Share files from Google Drive", url:"https://support.google.com/drive/answer/2494822?hl=en"},{t:"Microsoft Support: Share files and folders in Microsoft OneDrive", url:"https://support.microsoft.com/en-us/office/share-files-and-folders-in-microsoft-onedrive-9fcc2f7d-de0c-4cec-93b0-a82024800c07"}], checked:"2026-10"},

   {id:"version-history", title:"Version history", aka:["previous versions","revision history","Keep forever"], tags:["cloud","recovery"], summary:"Earlier versions of a file that you can view and restore, for a limited time.",
    levels:{
     starter:[
      "[[version-history]] is a list of earlier versions of a file, saved automatically, so you can go back to how it was yesterday or last week. It’s like being able to rewind a document.",
      "It’s perfect for “I deleted the good paragraph by mistake” or “someone overwrote my spreadsheet”.",
      "But old versions are kept only for a limited time, and they are kept in the same account as the file. It’s an undo button, not a backup.",
      "How it helps in real life: Hana’s colleague accidentally typed over a whole column of a shared budget. Instead of rebuilding it, Hana opened the version history, found yesterday’s version and restored it in a minute.",
      "Think of version history as a time-limited rewind. Your backups are the long-term safety net."
     ],
     builder:[
      {table:[
        ["Where","How to open it","How long (check your plan)"],
        ["OneDrive","Right-click the file (on the web or in File Explorer) → **Version history**","Kept for 30 days"],
        ["Google Docs, Sheets, Slides","**File → Version history**","Their own history; you can name versions"],
        ["Google Drive (uploaded files)","Right-click or **More** (⋮) → **Manage versions** (in some layouts under **File information**)","A version may be deleted after 30 days or once 100 newer ones exist, unless you choose **Keep forever**"],
        ["Windows File History","Right-click a folder → **Show more options** → **Restore previous versions**","As long as the external drive keeps them"],
        ["Mac Time Machine; Mac apps","Time Machine, or **File → Revert To → Browse All Versions** in many apps","Until the backup drive is full"]
      ]},
      "Restoring an older version usually makes it the current version; the one you replaced becomes another entry in the history. To be safe, download or copy the old version instead of restoring over the current one when unsure.",
      "Naming versions: Google Docs, Sheets and Slides let you name a version (File → Version history → Name current version), such as “sent to funder 2026-05-30”. Named versions are easier to find later and are a cleaner way to mark milestones than adding “final” to the file name. Many Microsoft 365 apps show versions through **File → Info → Version History**."
     ],
     pro:[
      "Version history in a cloud service is retained **within the same account and system** as the live file. It does not protect against account loss, provider-side policy changes, retention expiry, or an attacker with account access who can purge versions. Business plans often allow longer, admin-configured retention (and legal holds); personal plans typically don’t.",
      "Version history also has privacy implications: removed text, earlier figures or a deleted photo in a document may remain visible to anyone with edit access via the history. Before sharing a document with outsiders, consider making a fresh copy (which typically starts a new history) or exporting a PDF.",
      "Local versioning (File History, Time Machine, APFS snapshots) complements cloud history because it’s independent of the account. Ransomware recovery commonly combines a bulk restore of cloud history to a point before the attack with local, disconnected backups.",
      "Storage accounting differs: some services count stored versions against your quota and some don’t; business plans often let admins set the number of versions kept. For large binary files edited often (videos, databases), version history can consume significant space or be capped quickly, so don’t assume long histories for those.",
      "Treat version history as one layer among several, never the only way back."
     ]},
    related:["backup","recycle-bin","sync"],
    sources:[{t:"Microsoft Support: Restore a previous version of a file stored in OneDrive", url:"https://support.microsoft.com/office/159cad6d-d76e-4981-88ef-de6e96c93893"},{t:"Google Drive Help: Check activity & file versions", url:"https://support.google.com/drive/answer/2409045?hl=en"},{t:"Microsoft Support: Backup and restore with File History", url:"https://support.microsoft.com/en-us/windows/backup-and-restore-with-file-history-7bf065bf-f1ea-0a78-c1cf-7dcf51cc8bfc"}], checked:"2026-10"},

   {id:"backup", title:"Backups", aka:["back up","Time Machine","File History","iCloud Backup"], tags:["backup","security"], summary:"A separate copy of your important data in a separate, safe place, and the tools that make one.",
    levels:{
     starter:[
      "A [[backup]] is a copy of your important data kept in a separate, safe place. If your device is lost, stolen, broken or hit by [[ransomware]], you can get your files back.",
      "Things that *aren’t* backups on their own: a synced folder (deletions sync too), the Recycle Bin, a second copy on the same drive.",
      {list:["Mac: **Time Machine** to an external drive.","Windows: **File History** to an external drive, and **Windows Backup** to OneDrive.","iPhone: **iCloud Backup**.","Android: **Google backup**, plus a photo backup app."]},
      {key:"Back up anything you’d miss — and unplug the backup drive when it’s done."},
      "Where to start if you have nothing: turn on your phone’s backup and photo backup today, then set up Time Machine or File History with an inexpensive external drive this week. Those two steps alone cover most of what people lose: photos, documents and contacts."
     ],
     builder:[
      {table:[
        ["Tool","Where to find it","Notes"],
        ["Time Machine (Mac)","System Settings → General → Time Machine","Hourly for 24 hours, daily for a month, weekly before that; deletes the oldest when full"],
        ["File History (Windows)","Control Panel → System and Security → File History","External or network drive; restore via right-click → **Show more options** → **Restore previous versions**"],
        ["Windows Backup","Start → type “backup”, or Settings → Accounts → Windows backup","Desktop, Documents, Pictures, Videos, Music to OneDrive, plus settings"],
        ["iCloud Backup (iPhone)","Settings → [your name] → iCloud → iCloud Backup","Runs when charging, on Wi-Fi and locked"],
        ["Google backup (Android)","Settings → Google → All services → Backup (varies)","Apps, contacts, call history, settings, SMS; photos via Google Photos"]
      ]},
      "Chromebooks keep most things in Google’s cloud, but files in **My files** are local only: move important ones to Google Drive or copy them to an external drive.",
      "The NCSC’s practical points: back up anything you value; use the cloud or removable media; set backups to run automatically; and **disconnect removable backups when not in use**, because malware can spread to attached drives.",
      "Then follow {{rule-321}} and test with {{restore-test}}.",
      "How often? Ask how much work you could bear to redo. Most built-in tools back up automatically (Time Machine hourly while the drive is connected; phones daily when charging on Wi-Fi). If your external drive only gets plugged in on Sundays, then up to a week of work is at risk until then, which may be fine for family photos, but not for a business’s invoices."
     ],
     pro:[
      "Distinguish **sync** (replicates current state), **versioned backup** (keeps point-in-time copies), and **archive** (long-term, rarely changing copies). A strong personal setup has at least one versioned backup independent of the primary account, plus an offline or immutable copy.",
      "Define what you can tolerate: how much recent work can you afford to lose (sets backup frequency) and how fast must you recover (sets method: a full-disk image restores a whole machine quickly; file-level backups are slower to rebuild a system but simpler).",
      "Security: encrypt backups (Time Machine offers encryption; phone backups to iCloud are encrypted, with end-to-end options); protect cloud-backup accounts with multi-factor sign-in; keep at least one copy offline, since ransomware actively seeks network shares and attached drives. CISA advises offline copies, encryption, and testing that data can be restored fully and partially.",
      "Watch for silent gaps: online-only cloud files, app libraries stored outside backed-up folders, excluded folders, full backup drives, and backups that stopped after an OS update or password change. Monitoring the last-backup date is as important as setting it up.",
      "Don’t forget data that isn’t in ordinary files: email stored only in a desktop app, password-manager vaults, two-factor authenticator apps (save recovery codes), messaging histories (each app has its own backup setting), and website or social-media content you created. Each needs its own export or backup plan."
     ]},
    related:["rule-321","restore-test","version-history","sync"], read:[{book:"wss", where:"Chapter 2, Section 2.2 “Files and Folders” — “Tips for Organizing and Maintaining Files”"},{book:"ncsc", where:"“Backing up your data”"}],
    sources:[{t:"NCSC: Backing up your data", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/always-back-up-your-most-important-data"},{t:"Apple Support: Back up your Mac with Time Machine", url:"https://support.apple.com/en-us/104984"},{t:"Android Help: Back up or restore data on your Android device", url:"https://support.google.com/android/answer/2819582?hl=en"}], checked:"2026-10"},

   {id:"rule-321", title:"The 3-2-1 backup rule", aka:["3-2-1 rule","three copies two media one off-site"], tags:["backup"], summary:"Three copies of important files, on two kinds of storage, with one copy off-site.",
    levels:{
     starter:[
      "The [[rule-321]] is a simple test for your backups:",
      {list:["**3** copies of important files (the original and two backups)","**2** different kinds of storage (for example, an external drive and the cloud)","**1** copy off-site, away from where you live or work"]},
      "Why? So that no single disaster (a broken laptop, a burglary, a fire, a cloud account problem) can take every copy at once. The US agency CISA calls it “a trusted guideline”.",
      {ex:"Photos on your phone (1) · copied every month to an external drive at home (2) · a second drive kept at a relative’s house, swapped a few times a year (3, off-site). A synced cloud photo service adds protection against a lost phone, but it follows deletions, so it doesn’t count as an independent copy.", label:"Example"},
      "The point is to spread risk. Any one place can fail: a laptop gets dropped, a drive dies, a house floods, an account gets locked. With three copies in different places, it takes several unlucky events at once to lose everything.",
      "You don’t need to reach 3-2-1 on day one. Two good copies is far better than one; add the third when you can."
     ],
     builder:[
      "Check each part:",
      {list:[
        "**Three copies?** A synced cloud folder and the laptop folder are linked; a deletion removes both. Count only copies that keep their contents when the original changes.",
        "**Two kinds of storage?** Two partitions on one drive are one kind (and one drive). An internal drive plus an external drive count as two physical devices; the cloud counts as another kind.",
        "**One off-site?** Cloud backup qualifies. So does an [[external-drive]] kept at a relative’s house or at work, swapped regularly: an [[offsite-copy]]."
      ]},
      {table:[
        ["Situation","Copy 1","Copy 2","Copy 3 (off-site)"],
        ["Student","Laptop","Time Machine / File History drive","University or personal cloud backup"],
        ["Family","Phone and computer","External drive at home","Cloud photo service, or a drive at a relative’s"],
        ["Small business","Office PC","Nightly external-drive backup","Cloud backup service or a rotated drive taken home"]
      ]},
      "Keep the local backup drive unplugged when not in use, as the NCSC advises, and test restores.",
      "Cost-conscious ways to get there: use the cloud storage you already have for the off-site copy of your most important files; buy one external drive for Time Machine or File History; and for the irreplaceable items (photos, scans of key documents), make a once-a-year copy to a second drive kept at a trusted relative’s or friend’s home."
     ],
     pro:[
      "3-2-1 was popularized in digital-photography and IT practice and is now standard guidance; some backup vendors extend it to **3-2-1-1-0**: add one **offline, air-gapped or immutable** copy (which ransomware can’t alter) and **zero** errors on verified restore tests.",
      "Immutable options include write-once object storage with retention locks, backup services with deletion delays, and drives physically disconnected. Rotation schemes (for example, two drives alternating weekly, one always off-site) give both off-site and offline copies cheaply.",
      "Count copies by **failure domain**, not by file count: same account, same device, same building, same credentials and same ransomware reach are each domains. A cloud backup tied to the same compromised account as your sync service may share a failure domain. CISA’s guidance adds: encrypt and physically secure backups, keep offline copies, and ensure you can roll back at least seven days and restore both fully and partially.",
      "For small organizations, document the scheme: what is backed up, by which tool, how often, where each copy lives, who checks it and when restores were last tested. Auditors, insurers and incident responders will ask, and the document is what lets someone else restore the business if the usual person is unavailable.",
      "Review the scheme whenever equipment, staff or providers change."
     ]},
    related:["backup","restore-test","cloud-storage"], read:[{book:"ncsc", where:"“Backing up your data”"}],
    sources:[{t:"CISA: Back Up Government Data", url:"https://www.cisa.gov/back-government-data"},{t:"NCSC: Backing up your data", url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/always-back-up-your-most-important-data"}], checked:"2026-11"},

   {id:"restore-test", title:"Testing a restore", aka:["restore","backup test","recovery drill"], tags:["backup"], summary:"Prove your backup works by actually getting files back, regularly.",
    levels:{
     starter:[
      "A backup you’ve never restored from is a hope, not a plan. To [[restore]] means getting files back from a backup.",
      {ol:["Pick a file or two you know well.","Check the date of the last backup.","Restore them to a new folder, so nothing current is replaced.","Open them. Are they right?","Write down the date. Repeat every few months."]},
      {tip:"Do a test right after setting up a backup, and again after any big change such as a new computer or phone."},
      "Why bother if the backup app says “completed”? Because “completed” only means the app finished copying what it was told to copy. It doesn’t prove the right folders were included, that the drive is readable, or that you remember how to get files back. A five-minute test answers all three.",
      "Put a reminder in your calendar every three months."
     ],
     builder:[
      {table:[
        ["Tool","How to restore a file"],
        ["File History (Windows)","Right-click the folder → **Show more options** → **Restore previous versions** → pick a version → **Restore → Restore to…** a new location"],
        ["Time Machine (Mac)","Open the folder, open Time Machine with Spotlight, pick a date, select the file → **Restore**. Restored items return to their original folder, so test with a file you deleted on purpose"],
        ["OneDrive","Website → **Recycle bin** for deleted items; right-click a file → **Version history** for older versions"],
        ["Google Drive","**Trash** → **Restore**; for uploaded files, **Manage versions**"],
        ["iCloud Drive","**Recently Deleted** → **Recover**, or icloud.com/recovery → **Restore Files**"],
        ["Phones","A full restore happens when setting up a phone; check backup dates and that photos appear on the web"]
      ]},
      "Microsoft notes that File History’s Restore replaces the current file and can’t be undone, so use **Restore to…** a separate folder when testing.",
      "Also check what *isn’t* covered: are your photo library, email archive and that one folder on the Desktop included? Restore tests reveal gaps that settings screens hide.",
      "What a failed test usually reveals: a folder that was never included (often the Desktop or a photo library), a backup drive that stopped being plugged in months ago, a phone backup that failed because cloud storage was full, or a forgotten encryption password. Each is easy to fix once found, and painful to discover during a real emergency."
     ],
     pro:[
      "Test at three levels: **file** (single item, frequently), **folder or app** (a project or photo library, occasionally) and **full system** (a whole device onto spare hardware or a virtual machine, rarely but realistically). CISA advises being able to restore both fully and partially, and to roll back at least seven days.",
      "Measure what matters: time taken, data loss window (age of the newest restorable version), and whether you could do it without the original device, e.g., do you know the encryption password for the backup drive and the cloud account’s recovery codes if your phone (the second factor) is the thing that’s lost?",
      "Keep a restore runbook: where backups are, credentials stored safely (a password manager plus an offline copy), steps for each tool, and contacts. For small organizations, schedule tests and record results; an untested backup should be treated as failed.",
      "For phones, a realistic test is restoring a backup onto a spare or reset device, or at least confirming in the provider’s web interface that backups are recent and include the expected data types. Because phone restores are usually all-or-nothing, rehearse the sign-in and two-factor steps you would need on a new phone, including where your recovery codes are."
     ]},
    related:["backup","rule-321","version-history"],
    sources:[{t:"Microsoft Support: Backup and restore with File History", url:"https://support.microsoft.com/en-us/windows/backup-and-restore-with-file-history-7bf065bf-f1ea-0a78-c1cf-7dcf51cc8bfc"},{t:"CISA: Back Up Government Data", url:"https://www.cisa.gov/back-government-data"},{t:"Apple Support: If you’re missing files in iCloud Drive", url:"https://support.apple.com/en-au/111763"}], checked:"2026-11"}
  ],
  terms:[
   {id:"file", term:"File", def:"A named collection of data kept on storage, such as a photo, document or song. It has data, a name and metadata.", codex:"files"},
   {id:"folder", term:"Folder", def:"A container for files and other folders, also called a directory. Folders inside folders form a tree.", codex:"folders-paths"},
   {id:"file-extension", term:"File extension", def:"The letters after the last dot in a file name, such as `.pdf` or `.jpg`. They tell the system what kind of file it is and which app should open it.", codex:"file-extensions"},
   {id:"file-format", term:"File format", def:"The agreed way data is arranged inside a file. The extension is the label; the format is the actual arrangement.", codex:"file-formats"},
   {id:"pdf", term:"PDF", def:"Portable Document Format: a fixed-layout document that looks the same on every device. An international standard (ISO 32000).", codex:"file-formats"},
   {id:"path", term:"Path", def:"The full address of a file: every folder from the top of the tree down to the file, such as `/Users/amara/Documents/minutes.docx`.", codex:"folders-paths"},
   {id:"file-explorer", term:"File Explorer", def:"The Windows app for browsing, opening, moving and organizing files and folders.", codex:"folders-paths"},
   {id:"finder", term:"Finder", def:"The Mac app for browsing, opening, moving and organizing files and folders.", codex:"folders-paths"},
   {id:"zip", term:"Zip file", def:"One file that bundles many files and folders, usually compressed. Unzipping (extracting) gives back the originals exactly.", codex:"compression-zip"},
   {id:"compression", term:"Compression", def:"Storing data in fewer bytes. Lossless compression (zip) rebuilds every byte; lossy compression (JPEG, MP4) throws some detail away.", codex:"compression-zip"},
   {id:"cloud", term:"The cloud", def:"Computers in a provider’s data centers that you use over the internet, instead of your own device.", codex:"cloud-storage"},
   {id:"cloud-storage", term:"Cloud storage", def:"Keeping files on a provider’s servers, reached over the internet, such as Google Drive, iCloud Drive, OneDrive or Dropbox.", codex:"cloud-storage"},
   {id:"sync", term:"Sync", def:"Short for synchronize: keeping copies on several devices identical, so a change (or deletion) on one appears on all.", codex:"sync"},
   {id:"sharing-link", term:"Sharing link", def:"A web link that opens a cloud file or folder. Depending on its setting, it works only for named people or for anyone who has it.", codex:"sharing-permissions"},
   {id:"permissions", term:"Permissions", def:"Rules about what each person may do with a file or folder, such as view, comment or edit.", codex:"sharing-permissions"},
   {id:"version-history", term:"Version history", def:"Earlier versions of a file, saved automatically for a limited time, that you can view and restore.", codex:"version-history"},
   {id:"backup", term:"Backup", def:"A copy of your important data kept in a separate, safe place, so you can get it back if the original is lost or damaged.", codex:"backup"},
   {id:"restore", term:"Restore", def:"Getting files back from a backup, a bin or version history.", codex:"restore-test"},
   {id:"rule-321", term:"3-2-1 rule", def:"Keep 3 copies of important data, on 2 different kinds of storage, with 1 copy off-site.", codex:"rule-321"},
   {id:"external-drive", term:"External drive", def:"A hard drive or SSD in a small case that plugs into a computer, often by USB. Commonly used for backups.", codex:"backup"},
   {id:"iso-8601", term:"ISO 8601", def:"The international standard for writing dates as year-month-day, such as 2026-04-03. Unambiguous, and sorts in time order.", codex:"file-naming"},
   {id:"metadata", term:"Metadata", def:"Data about data: a file’s size, dates, owner, and for photos sometimes the camera and location.", codex:"files"},
   {id:"open-format", term:"Open format", def:"A file format whose specification is published so anyone may build software to read and write it, such as CSV, PNG or PDF.", codex:"file-formats"},
   {id:"proprietary-format", term:"Proprietary format", def:"A file format controlled by one company, which may not publish full details, so it opens well mainly in that company’s apps.", codex:"file-formats"},
   {id:"home-folder", term:"Home folder", def:"Your personal folder on a computer, named after your user account, holding Desktop, Documents, Downloads and more.", codex:"folders-paths"},
   {id:"shortcut", term:"Shortcut (alias)", def:"A small pointer file that opens a file or folder stored elsewhere. Called an alias on a Mac. Deleting it doesn’t delete the original.", codex:"folders-paths"},
   {id:"recycle-bin", term:"Recycle Bin / Trash", def:"Where deleted files wait before being removed for good, so you can restore them. Some deletions skip it.", codex:"recycle-bin"},
   {id:"files-on-demand", term:"Online-only files", def:"Placeholders that look like files on your device but download only when opened, saving space. Called Files On-Demand in OneDrive.", codex:"files-on-demand"},
   {id:"sync-conflict", term:"Sync conflict", def:"When the same file is changed in two places before sync can compare them. Apps usually keep both copies for you to merge.", codex:"sync"},
   {id:"storage-quota", term:"Storage quota", def:"The amount of space your cloud account allows. When it’s full, new files stop uploading or syncing.", codex:"cloud-storage"},
   {id:"offsite-copy", term:"Off-site copy", def:"A backup kept in a different place from the original, so one fire, flood or theft can’t destroy every copy.", codex:"rule-321"},
   {id:"file-history", term:"File History", def:"A Windows tool that copies your files to an external or network drive and keeps earlier versions you can restore.", codex:"backup"},
   {id:"time-machine", term:"Time Machine", def:"The Mac’s built-in backup tool. It backs up to an external drive and keeps hourly, daily and weekly versions.", codex:"backup"}
  ],
  bank:[
   /* Lesson 1 */
   {id:"t1u2-q01", lesson:"t1u2-l1", level:1, q:"Which three parts make up a file?", options:[
     {t:"Data, a name and metadata", ok:true, why:"The content (data), the name (including the extension), and information about the file (metadata)."},
     {t:"A folder, a path and an app", why:"Those describe where a file lives and what opens it, not the file itself."},
     {t:"Text, pictures and sound", why:"Those are kinds of content. Any file, whatever its content, has data, a name and metadata."},
     {t:"An icon, a size and a color", why:"The icon is chosen by the system from the extension; size is one piece of metadata; files don’t have colors."}]},
   {id:"t1u2-q02", lesson:"t1u2-l1", level:2, q:"In the file name `2026.03.trip.photos.zip`, what is the extension?", options:[
     {t:".zip", ok:true, why:"The extension is only the part after the last dot. This is a zip archive."},
     {t:".2026", why:"Dots earlier in the name are just part of the name."},
     {t:".photos", why:"That’s part of the name. Only the text after the final dot counts."},
     {t:".03.trip.photos.zip", why:"The extension is a single part after the last dot, not everything after the first."}]},
   {id:"t1u2-q03", lesson:"t1u2-l1", level:3, q:"Sione receives `delivery_note.pdf.exe` by email from an unknown sender. With extensions hidden it showed as `delivery_note.pdf`. What should he do?", options:[
     {t:"Not open it: it’s a Windows program pretending to be a PDF", ok:true, why:"The real extension (.exe) is after the last dot. A delivery note should never be a program. Delete it or report it."},
     {t:"Open it, because it says .pdf", why:"The .pdf is part of the name, put there to fool people with extensions hidden."},
     {t:"Rename it to .pdf and then open it", why:"Renaming changes the label, not the content. It’s still a program inside."},
     {t:"Zip it before opening to make it safe", why:"Zipping wraps the file; it doesn’t remove what it does when run."}]},
   {id:"t1u2-q04", lesson:"t1u2-l7", level:1, q:"What does a PDF do best?", options:[
     {t:"Keep a document looking the same on every device", ok:true, why:"PDF fixes fonts and layout, which is why it’s used for finished documents and printing."},
     {t:"Make a document impossible to copy or edit", why:"Text in PDFs can often be copied, and many apps can edit PDFs. It isn’t a security tool."},
     {t:"Store spreadsheets with working formulas", why:"A PDF freezes a spreadsheet into a picture of numbers. Use .xlsx or .ods for formulas."},
     {t:"Shrink photos to the smallest size", why:"That’s a job for image formats such as JPEG or HEIC."}]},
   {id:"t1u2-q05", lesson:"t1u2-l7", level:2, q:"Which file is the best example of an open format to keep a simple table readable for decades?", options:[
     {t:"inventory.csv", ok:true, why:"CSV is plain text with a widely documented layout; almost any software, now or later, can read it."},
     {t:"inventory.pages", why:"A single-company format that opens properly mainly in Apple’s apps."},
     {t:"inventory.exe", why:"That’s a program, not a data format at all."},
     {t:"inventory.zip with no information about what’s inside", why:"A zip is just a container. What matters for the long term is the format of the files inside it."}]},
   {id:"t1u2-q06", lesson:"t1u2-l8", level:3, q:"Priya’s iPhone photos are .heic, and a city website rejects them. What’s the most reliable fix?", options:[
     {t:"Export or share them as JPEG", ok:true, why:"Converting rewrites the data as JPEG. For future photos, Camera → Formats → Most Compatible makes the iPhone capture JPEG from now on."},
     {t:"Rename each file from .heic to .jpg", why:"That changes only the label; the data stays HEIC, so the site may still fail."},
     {t:"Zip the photos and upload the zip", why:"The site wants JPEG images, not a zip. The photos inside would still be HEIC."},
     {t:"Take screenshots of the photos and upload those", why:"It can work, but it lowers quality and loses detail. Exporting as JPEG is the proper way."}]},
   {id:"t1u2-q07", lesson:"t1u2-l8", level:1, q:"What kind of compression does zip use?", options:[
     {t:"Lossless: unzipping gives back every byte exactly", ok:true, why:"Zip finds repetition and rebuilds it perfectly. Nothing is lost."},
     {t:"Lossy: it removes detail you won’t notice", why:"That’s how JPEG and MP4 work. Zip never throws data away."},
     {t:"Encryption: it hides the contents with a password", why:"Compression and encryption are different. Built-in zip tools don’t encrypt."},
     {t:"Conversion: it changes files into a smaller format", why:"Zip doesn’t change the files’ formats; it wraps them."}]},
   {id:"t1u2-q08", lesson:"t1u2-l8", level:2, q:"Mei double-clicks a zip on Windows, opens a document inside it, edits it and saves. Later her changes seem to be missing. What’s the most likely reason?", options:[
     {t:"She edited a temporary copy, not the file in the zip", ok:true, why:"Files opened from inside a zip are often opened from a temporary location. Extract the zip first, then edit the extracted copy."},
     {t:"Zip files undo any changes made to the files inside them", why:"Zip doesn’t undo changes; the edited copy simply wasn’t saved back into the zip."},
     {t:"Her document turned into a PDF", why:"Nothing converts the format. The issue is where the saved copy went."},
     {t:"Windows can’t open documents inside zips at all", why:"It can open them for reading; saving is where the trouble starts."}]},
   {id:"t1u2-q09", lesson:"t1u2-l7", level:3, q:"Tomás must send a volunteer schedule that three coordinators will keep updating, and a finished poster for a printer. What should he send?", options:[
     {t:"The schedule as an editable or shared file; the poster as a PDF", ok:true, why:"Editable for things others will change; PDF for finished things that must look exact."},
     {t:"Both as PDFs, so that nobody can change either of them by mistake", why:"The coordinators need to change the schedule, which PDFs make awkward."},
     {t:"Both as editable files", why:"A printer needs fixed layout and fonts; an editable file may shift or lack fonts."},
     {t:"Both as .txt files", why:"Plain text loses the poster’s design and the schedule’s layout."}]},
   /* Lesson 2 */
   {id:"t1u2-q10", lesson:"t1u2-l2", level:1, q:"What is a path?", options:[
     {t:"The full address of a file on the computer", ok:true, why:"For example `C:\\Users\\Amara\\Documents\\minutes.docx`."},
     {t:"The app that opens a file when you double-click it", why:"That’s the default app, chosen from the extension."},
     {t:"A shortcut on the desktop", why:"A shortcut points to a path, but it’s a separate small file."},
     {t:"The size of a file in bytes", why:"Size is metadata, not location."}]},
   {id:"t1u2-q11", lesson:"t1u2-l2", level:2, q:"Which is a Windows path?", options:[
     {t:"`C:\\Users\\Kenji\\Documents\\shop\\prices.xlsx`", ok:true, why:"Drive letter at the start, backslashes between folders: Windows style."},
     {t:"`/Users/kenji/Documents/shop/prices.xlsx`", why:"Starts at / with forward slashes: macOS style."},
     {t:"`/home/kenji/Documents/shop/prices.xlsx`", why:"That’s the Linux style, with home folders under /home."},
     {t:"`https://kenji/Documents/prices.xlsx`", why:"That’s shaped like a web address, not a file path on a computer."}]},
   {id:"t1u2-q12", lesson:"t1u2-l9", level:1, q:"By default, what happens when you drag a file to another folder on the same drive?", options:[
     {t:"It moves", ok:true, why:"Same drive: the file changes location and there’s still only one."},
     {t:"It copies", why:"Copying is the default when dragging to a different drive."},
     {t:"A shortcut is made", why:"Shortcuts are only made if you ask (for example, holding Alt on Windows)."},
     {t:"A copy is made, and the original is renamed", why:"Dragging never renames anything. On the same drive the file simply moves to the new folder."}]},
   {id:"t1u2-q13", lesson:"t1u2-l9", level:3, q:"Ana copies a shortcut to her `Tax 2025` folder onto a USB stick and takes it to her accountant. What will the accountant find?", options:[
     {t:"A shortcut that doesn’t open anything", ok:true, why:"A shortcut is just a pointer. The real folder is still on Ana’s computer; the files themselves weren’t copied."},
     {t:"All her tax files", why:"Only the pointer was copied, not the folder it points to."},
     {t:"A zip of the folder", why:"Copying a shortcut doesn’t create a zip."},
     {t:"An empty folder with the same name as hers", why:"It’s a shortcut file, not a folder, and it doesn’t contain anything."}]},
   {id:"t1u2-q14", lesson:"t1u2-l2", level:3, q:"Oluwaseun opened an emailed form, filled it in and clicked Save. Now he can’t find it. Where should he look first?", options:[
     {t:"The Downloads folder, sorted by Date modified", ok:true, why:"Attachments are usually saved to Downloads (or a temporary folder). Sorting by date shows the newest first."},
     {t:"The Recycle Bin", why:"Saving doesn’t delete anything, so the bin is unlikely to have it."},
     {t:"The Windows or System folder", why:"Apps don’t save personal files there."},
     {t:"Nowhere: saved attachments are always lost", why:"They’re rarely lost, just saved somewhere unexpected. Next time, use Save As to choose the folder."}]},
   {id:"t1u2-q15", lesson:"t1u2-l2", level:1, q:"Which character can’t be used in a Windows file name?", options:[
     {t:"?", ok:true, why:"Windows forbids \\ / : * ? \" < > | in names."},
     {t:"-", why:"Hyphens are fine and recommended to join words."},
     {t:"_", why:"Underscores are fine and often used to separate parts of a name."},
     {t:"7", why:"Digits are fine anywhere in a name."}]},
   {id:"t1u2-q16", lesson:"t1u2-l9", level:2, q:"On a Mac, how do you restore a file from the Trash to where it was?", options:[
     {t:"Open Trash, select the file, choose File → Put Back", ok:true, why:"Put Back returns it to its original folder."},
     {t:"Empty the Trash", why:"Emptying deletes everything in it permanently."},
     {t:"Search for it with Spotlight and open it", why:"Spotlight doesn’t search the Trash, and opening a file wouldn’t put it back in its folder."},
     {t:"Open Time Machine settings and turn off automatic backups", why:"That would stop backups. The Trash is the place to restore from."}]},
   {id:"t1u2-q17", lesson:"t1u2-l9", level:3, q:"Dmitri moved his photo folder to a USB stick to free space, then deleted it from the laptop. What’s the problem?", options:[
     {t:"The stick now holds the only copy, and it is easy to lose", ok:true, why:"Moving isn’t backing up. He has one copy in a fragile place, since sticks are easily lost or damaged. He needs at least one more copy elsewhere."},
     {t:"The photos lost quality when they were moved", why:"Moving and copying don’t change a file’s data. The problem is that only one copy is left."},
     {t:"The photos were converted to a different format", why:"Copying or moving doesn’t change formats."},
     {t:"No problem: the Recycle Bin keeps a copy of the folder forever", why:"The bin isn’t permanent and may be emptied; and it’s not a backup."}]},
   {id:"t1u2-q18", lesson:"t1u2-l9", level:2, q:"Which keyboard method moves (not copies) a file on Windows?", options:[
     {t:"Ctrl + X, then Ctrl + V", ok:true, why:"X cuts the file; pasting puts it in the new place and removes it from the old."},
     {t:"Ctrl + C, then Ctrl + V", why:"That copies; the original stays."},
     {t:"Ctrl + Z", why:"That undoes the last action."},
     {t:"Ctrl + S", why:"That saves an open document."}]},
   /* Lesson 3 */
   {id:"t1u2-q19", lesson:"t1u2-l3", level:1, q:"How is 3 April 2026 written in ISO 8601?", options:[
     {t:"2026-04-03", ok:true, why:"Year, month, day, each with leading zeros."},
     {t:"03-04-2026", why:"Day-month-year: ambiguous between countries, and doesn’t sort in time order."},
     {t:"04-03-2026", why:"Month-day-year: also ambiguous and doesn’t sort correctly."},
     {t:"2026-4-3", why:"ISO 8601 uses two digits for month and day: 04 and 03."}]},
   {id:"t1u2-q20", lesson:"t1u2-l3", level:2, q:"Why do research data guides recommend `v01`, `v02` … instead of `v1`, `v2`?", options:[
     {t:"So versions sort in the right order in every program", ok:true, why:"Some programs compare names character by character and list v1, v10, v11, v2. With padding, the order is right everywhere."},
     {t:"Because computers can’t read single digits", why:"Single digits are fine; the issue is sorting order."},
     {t:"So the newest version is always listed first", why:"Padding makes the order right, oldest to newest. It doesn’t put the newest at the top."},
     {t:"Because Windows doesn’t allow single-digit numbers in names", why:"Windows allows any digits in names."}]},
   {id:"t1u2-q21", lesson:"t1u2-l3", level:1, q:"Which file name follows the naming guidance best?", options:[
     {t:"`2026-02-11_choir_concert-program_v03.pdf`", ok:true, why:"ISO date, project, content, padded version, no spaces or special characters."},
     {t:"Choir program FINAL!!.pdf", why:"Spaces, exclamation marks, no date, and “final”."},
     {t:"cp3.pdf", why:"Machine-friendly but meaningless to people."},
     {t:"11/02/2026 choir.pdf", why:"Slashes aren’t allowed in names and the date format is ambiguous."}]},
   {id:"t1u2-q22", lesson:"t1u2-l3", level:3, q:"Fatima’s folder has `notes final.docx`, `notes final2.docx` and `notes FINAL use this.docx`. What change would stop this happening again?", options:[
     {t:"Number the versions and note which one was sent", ok:true, why:"Version numbers (v01, v02…) always move forward, unlike “final”. Status like “sent” belongs in a note, a folder or the version history."},
     {t:"Use capital letters in the name of the newest version", why:"Capitals carry no reliable meaning and some systems ignore case."},
     {t:"Put all the versions in a zip", why:"Zipping hides the mess but doesn’t say which is current."},
     {t:"Save every version to the Desktop", why:"Location doesn’t fix ambiguous names; the Desktop just gets cluttered."}]},
   {id:"t1u2-q23", lesson:"t1u2-l3", level:3, q:"Hana names monthly reports `report_03-2026`, `report_11-2025` and `report_01-2026`. Sorted by name, which comes first?", options:[
     {t:"report_01-2026", ok:true, why:"The month comes first in her names, so sorting compares months before years: 01, then 03, then 11. Year-first (2025-11, 2026-01, 2026-03) would sort in time order."},
     {t:"report_11-2025", why:"That’s the oldest report, but sorting looks at 11 before 2025, so it lands last."},
     {t:"report_03-2026", why:"03 comes after 01 when sorting."},
     {t:"They sort in time order automatically", why:"Only year-first dates sort in time order."}]},
   {id:"t1u2-q24", lesson:"t1u2-l3", level:2, q:"Why do many guides recommend avoiding spaces in file names?", options:[
     {t:"Some software, scripts and web links handle spaces badly", ok:true, why:"Spaces can break commands and become %20 in links. Hyphens or underscores avoid that."},
     {t:"Spaces make files much larger", why:"A name’s characters don’t change the file’s size meaningfully."},
     {t:"Windows and macOS forbid spaces", why:"Both allow spaces; the problems come from other tools."},
     {t:"Spaces stop a file from being backed up", why:"Backup tools copy names with spaces without trouble. The problems come from links and some older tools."}]},
   {id:"t1u2-q25", lesson:"t1u2-l3", level:1, q:"In a project folder, what is a README file for?", options:[
     {t:"Explaining the project and what goes where", ok:true, why:"It’s a short note for colleagues and your future self, including what any codes in names mean."},
     {t:"Storing a backup copy of every file in the folder", why:"A README is a text note, not a backup."},
     {t:"Listing the passwords for the files in the folder", why:"A README is a plain note that anyone with the folder can read. Never put passwords in it."},
     {t:"Locking the folder from edits", why:"It doesn’t change permissions."}]},
   {id:"t1u2-q26", lesson:"t1u2-l3", level:2, q:"When are tags more useful than folders?", options:[
     {t:"When one file belongs to several groups at once", ok:true, why:"A file is in one folder but can carry many tags."},
     {t:"When files must keep their grouping on any system they’re copied to", why:"Tags are often app- or system-specific and can be lost when copied; folders travel everywhere."},
     {t:"When you want a backup", why:"Tags organize; they don’t copy anything."},
     {t:"When you need to shrink files", why:"Tags don’t affect size."}]},
   {id:"t1u2-q27", lesson:"t1u2-l3", level:3, q:"Lucía runs a cleaning business and keeps invoices named `invoice1.pdf` to `invoice240.pdf` in one folder. What naming change helps most?", options:[
     {t:"Add an ISO date and padded number: `2026-03-04_invoice_0147.pdf`", ok:true, why:"Dates sort in time order; four-digit padding keeps numbers in order everywhere and leaves room to grow."},
     {t:"Rename them invoiceA, invoiceB…", why:"Letters run out at 26 and say nothing about the date."},
     {t:"Add the customer’s full name and home address to the start of each name", why:"Very long names are hard to read and can hit path limits; put details inside the file."},
     {t:"Keep the names and add the word FINAL", why:"“Final” adds no information and invites confusion."}]},
   /* Lesson 4 */
   {id:"t1u2-q28", lesson:"t1u2-l4", level:1, q:"Physically, where are files in “the cloud” stored?", options:[
     {t:"On servers in a provider’s data centers", ok:true, why:"Cloud storage is other people’s computers, reached through the internet."},
     {t:"In your Wi-Fi router", why:"The router passes data along; it doesn’t store your cloud files."},
     {t:"Only on your own device, with a link to it saved online", why:"Then a lost device would lose the files. Cloud storage copies them onto the provider’s servers."},
     {t:"Nowhere; they exist only while you are online", why:"They’re stored on disks in data centers, whether or not you’re online."}]},
   {id:"t1u2-q29", lesson:"t1u2-l4", level:2, q:"Kenji renames a folder in his synced cloud storage on his phone, from `Trip` to `2026_trip`. What happens on his laptop?", options:[
     {t:"The folder is renamed there too, once sync runs", ok:true, why:"Sync copies every change to every device: edits, renames and deletions alike."},
     {t:"Nothing; the laptop keeps the old name", why:"That’s how a separate backup behaves. Sync makes the copies identical."},
     {t:"The laptop asks whether to accept the new name", why:"Normal changes sync without asking."},
     {t:"The laptop now has two folders, `Trip` and `2026_trip`", why:"A rename is one change to one folder. Two folders appear only in a conflict, when the same item is changed in two places at once."}]},
   {id:"t1u2-q30", lesson:"t1u2-l4", level:2, q:"In OneDrive on Windows, what does a blue cloud icon next to a file mean?", options:[
     {t:"It’s online-only: it needs internet to open", ok:true, why:"Microsoft uses the blue cloud for online-only files, which take no local space."},
     {t:"It’s also backed up to an external hard drive", why:"The icon describes OneDrive status, not external backups."},
     {t:"It’s shared with everyone", why:"Sharing has its own indicator; the cloud means online-only."},
     {t:"It is still uploading to the cloud", why:"Uploading is usually shown with circling arrows. The blue cloud means online-only."}]},
   {id:"t1u2-q31", lesson:"t1u2-l4", level:3, q:"Amara needs space on her laptop. Which action frees space without losing her OneDrive files?", options:[
     {t:"Right-click the folder → Free up space", ok:true, why:"This turns files into online-only placeholders; they stay safe in OneDrive."},
     {t:"Delete the folder from File Explorer", why:"Deleting synced files deletes them from OneDrive and every device."},
     {t:"Turn off the internet and delete the folder", why:"The deletion will sync as soon as she reconnects."},
     {t:"Rename the folder", why:"Renaming doesn’t free any space."}]},
   {id:"t1u2-q32", lesson:"t1u2-l10", level:1, q:"Which permission lets someone add comments but not change the content?", options:[
     {t:"Commenter", ok:true, why:"Commenters can read and comment or suggest, but can’t edit the content."},
     {t:"Viewer", why:"Viewers can read but not comment."},
     {t:"Editor", why:"Editors can change everything and, in Google Drive, usually reshare."},
     {t:"Owner", why:"Owners have full control, more than needed for commenting."}]},
   {id:"t1u2-q33", lesson:"t1u2-l10", level:3, q:"A school club posts a Google Drive folder link set to “Anyone with the link can edit” in a public group chat. What’s the biggest risk?", options:[
     {t:"Anyone who sees the link can change or delete files", ok:true, why:"An anyone-edit link gives full editing to whoever gets it, without an invitation. Invite named members instead, or at least set it to view."},
     {t:"The folder will use more storage", why:"Sharing doesn’t change storage use."},
     {t:"Google will delete the folder for breaking its rules", why:"Anyone-links are allowed. The risk is who can get in, not the service removing the folder."},
     {t:"Only the club leader will be able to open the folder", why:"An anyone-link is the opposite of restricted."}]},
   {id:"t1u2-q34", lesson:"t1u2-l4", level:2, q:"Tomás has a free Google Account. His Google Photos backups have filled it. What else may stop working?", options:[
     {t:"Gmail and Google Drive, which share the same free storage", ok:true, why:"Google’s free storage (up to 15 GB) is shared across Gmail, Drive and Photos. When it is full, new mail and uploads can stop."},
     {t:"Nothing else, because each Google service has its own free storage", why:"It’s one shared allowance."},
     {t:"His phone’s camera", why:"The camera keeps working; only cloud uploads stop."},
     {t:"He can no longer see the photos already backed up", why:"Photos already in his library stay visible. What stops is new uploads, and mail and Drive that share the space."}]},
   {id:"t1u2-q35", lesson:"t1u2-l4", level:3, q:"Mei edits the family’s shared `holiday-plan.xlsx` on her phone with no signal, while her brother edits it on his laptop. Afterwards the folder holds two copies, one with her phone’s name added. What should she do?", options:[
     {t:"Compare the two and merge the changes into one", ok:true, why:"That’s a sync conflict: both versions were kept so no work is lost. Merging by hand, then deleting the extra copy, completes it."},
     {t:"Delete the one with her phone’s name", why:"That throws away her own changes."},
     {t:"Delete both and start again", why:"That loses everyone’s work."},
     {t:"Ignore it, because sync will merge them later on its own", why:"Sync apps can’t merge most file contents; the duplicate stays until someone resolves it."}]},
   {id:"t1u2-q36", lesson:"t1u2-l10", level:1, q:"What is the difference between inviting someone and sending an “anyone with the link” link?", options:[
     {t:"An invite works only for that person; a link works for anyone", ok:true, why:"Invites are tied to an account; anyone-links work like a key that can be passed on to whoever has it."},
     {t:"There’s no difference", why:"The difference in who can get in is the whole point."},
     {t:"Anyone-links always allow editing", why:"You choose view, comment or edit for links too."},
     {t:"An invite makes the file public on search engines; a link doesn’t", why:"Invites are the most restricted way to share."}]},
   /* Lesson 5 */
   {id:"t1u2-q37", lesson:"t1u2-l5", level:1, q:"Why isn’t sync a backup?", options:[
     {t:"It copies deletions and damage to every copy", ok:true, why:"Sync makes copies identical, including mistakes. A backup keeps a copy that doesn’t change when the original does."},
     {t:"It’s too slow", why:"Speed isn’t the issue; what it copies is."},
     {t:"It only copies files once a day", why:"Sync copies changes within minutes. The problem is that it copies deletions and damage too."},
     {t:"It deletes files after 30 days", why:"Sync doesn’t delete files on a timer; bins do."}]},
   {id:"t1u2-q38", lesson:"t1u2-l5", level:1, q:"What does the 3-2-1 rule ask for?", options:[
     {t:"3 copies, on 2 kinds of storage, with 1 off-site", ok:true, why:"That’s how CISA describes it."},
     {t:"3 passwords, 2 devices, 1 account", why:"That mixes up account security with backups."},
     {t:"Back up 3 times a day, 2 days a week, 1 week a month", why:"The numbers count copies, storage types and off-site copies, not schedules."},
     {t:"3 external drives, all kept next to the computer", why:"Three drives in one place fail the off-site part."}]},
   {id:"t1u2-q39", lesson:"t1u2-l11", level:2, q:"Which built-in tool backs up a Mac to an external drive?", options:[
     {t:"Time Machine", ok:true, why:"Found in System Settings → General → Time Machine."},
     {t:"File History", why:"That’s the Windows tool."},
     {t:"iCloud Backup", why:"That backs up iPhones and iPads to iCloud."},
     {t:"Finder", why:"Finder browses files; it doesn’t schedule backups."}]},
   {id:"t1u2-q40", lesson:"t1u2-l5", level:2, q:"On a personal OneDrive account, how long can you usually restore a deleted file from the recycle bin?", options:[
     {t:"30 days", ok:true, why:"Microsoft states 30 days for personal accounts (93 days by default for work or school). Check your plan."},
     {t:"Forever", why:"Bins are emptied automatically after a set time."},
     {t:"24 hours", why:"Much longer than that, but not unlimited."},
     {t:"One year", why:"Personal accounts keep deleted items for 30 days."}]},
   {id:"t1u2-q41", lesson:"t1u2-l5", level:3, q:"A fire destroys a small shop overnight, including its computer and the backup drive next to it. Which copy most likely survives?", options:[
     {t:"A second backup drive kept at the owner’s home", ok:true, why:"It is off-site: in a different building, so one fire can’t reach it. That is the “1” in 3-2-1."},
     {t:"A USB stick in the shop’s desk drawer", why:"Same building, so the same fire reaches it."},
     {t:"The Recycle Bin on the shop computer", why:"It is part of the computer that burned."},
     {t:"A copy in another folder on the same computer’s drive", why:"Same drive, same building: it is lost with the original."}]},
   {id:"t1u2-q42", lesson:"t1u2-l5", level:3, q:"Sione’s only copies of his family photos are on his phone and in a cloud photo service that syncs with it. He accidentally deletes an album and doesn’t notice for three months. Why might the photos be gone?", options:[
     {t:"The deletion synced and the cloud bin’s time limit passed", ok:true, why:"Sync removed them everywhere, and recently-deleted bins only keep items for a limited time (often 30 days). An independent backup would still have them."},
     {t:"Cloud services automatically delete photos older than three months", why:"They don’t delete photos on their own; the deletion came from him and synced."},
     {t:"The cloud service removed them for using too much space", why:"Services don’t delete your photos when space runs out; new uploads stop. The deletion came from Sione and synced."},
     {t:"They aren’t gone; synced photos can never be deleted", why:"Synced deletions are real deletions everywhere."}]},
   {id:"t1u2-q43", lesson:"t1u2-l11", level:2, q:"When should you unplug an external backup drive?", options:[
     {t:"After each backup finishes, ejecting it first", ok:true, why:"The NCSC advises disconnecting backup media so malware can’t reach it; ejecting first avoids half-written data."},
     {t:"Never; it should stay plugged in", why:"A permanently attached drive can be hit by the same ransomware or power surge as the computer."},
     {t:"Only when it’s full", why:"Connection, not space, decides whether malware can reach it."},
     {t:"While a backup is running, to make it faster", why:"That interrupts the backup and can corrupt it."}]},
   {id:"t1u2-q44", lesson:"t1u2-l11", level:3, q:"Priya set up File History a year ago and never checked it. What’s the best way to know it works?", options:[
     {t:"Restore a few files and open them", ok:true, why:"Restore a couple of files to a new folder, open them, and check the last backup date. Only a real restore proves the backup is complete, recent and readable."},
     {t:"Look at the drive’s light when it’s plugged in", why:"Power tells you nothing about whether backups run or are readable."},
     {t:"Assume it works because there were no error messages", why:"Backups often fail silently, after updates, when drives fill or when settings change."},
     {t:"Check that the drive still has free space", why:"Free space doesn’t show that backups ran, or that the copies open."}]},
   {id:"t1u2-q45", lesson:"t1u2-l11", level:2, q:"When restoring with File History during a test, why choose “Restore to…” a new folder?", options:[
     {t:"So the restored files don’t replace the current ones", ok:true, why:"Microsoft notes a normal restore replaces the current version and can’t be undone."},
     {t:"Because restoring to the original folder is impossible", why:"It’s possible; it just overwrites."},
     {t:"So the backup drive keeps more versions", why:"Where you restore to doesn’t change what the backup drive keeps."},
     {t:"So they upload to OneDrive automatically", why:"Where you restore doesn’t decide that; it depends on whether the folder syncs."}]},
   /* New questions for the split lessons (Dec 2026) */
   {id:"t1u2-q46", lesson:"t1u2-l1", level:2, q:"Hana wants to send a photo of her garden to an online group without showing where she lives. She uses an iPhone. What should she do before sending?", options:[
     {t:"In the share screen, tap Options and turn off Location", ok:true, why:"The share sheet’s Options let you leave the location out. “Location Not Included” then appears above the button."},
     {t:"Rename the photo so the name doesn’t mention her street", why:"The location is in the metadata, not in the name. Renaming changes only the name."},
     {t:"Zip the photo before sending it", why:"A zip wraps the file without changing it. The metadata inside is still there."},
     {t:"Send it at night, when location services are off", why:"The location was recorded when the photo was taken. The time of sending doesn’t change it."}]},
   {id:"t1u2-q47", lesson:"t1u2-l1", level:1, q:"In the Files app on an iPhone, where do you turn on file extensions?", options:[
     {t:"The ⋯ button → View Options → Show All Extensions", ok:true, why:"Since iOS 16, the Files app can show the full name of every file, extension included."},
     {t:"Settings → General → About", why:"That screen shows the phone’s model and iOS version, not file names."},
     {t:"Settings → Camera → Formats", why:"That chooses the format for new photos (HEIC or JPEG). It doesn’t show extensions."},
     {t:"Photos → Albums → Recently Deleted", why:"That holds deleted photos. It has nothing to do with extensions."}]},
   {id:"t1u2-q48", lesson:"t1u2-l1", level:3, q:"Tomás finds a download on his Android phone called `bus-ticket.pdf.apk`. He didn’t ask for an app. What is it, and what should he do?", options:[
     {t:"An Android app pretending to be a PDF; he shouldn’t open it", ok:true, why:"The real extension is after the last dot: .apk, an Android app installer. A ticket should never be an app. Delete it."},
     {t:"A PDF ticket; the .apk part is only extra information", why:"The part after the last dot is the real type. Here that is .apk, not .pdf."},
     {t:"A PDF that will become an app if he renames it", why:"Renaming doesn’t change what is inside. It is already an app installer."},
     {t:"A zip that holds a PDF and an app", why:"A zip ends in .zip. This file ends in .apk."}]},
   {id:"t1u2-q49", lesson:"t1u2-l7", level:1, q:"Which format keeps a spreadsheet’s formulas working?", options:[
     {t:"`.xlsx`", ok:true, why:"The Excel format stores formulas as well as values, so totals update when numbers change."},
     {t:"`.csv`", why:"CSV is plain text. It keeps only the values, so formulas are lost."},
     {t:"`.pdf`", why:"A PDF shows the numbers as a fixed page. Nothing updates."},
     {t:"`.txt`", why:"Plain text has no place for formulas."}]},
   {id:"t1u2-q50", lesson:"t1u2-l7", level:2, q:"Amara’s iPhone camera is set to **High Efficiency** (Settings → Camera → Formats). In which format are her new photos saved?", options:[
     {t:"HEIC", ok:true, why:"High Efficiency saves photos as HEIC (HEIF), which takes about half the space of JPEG."},
     {t:"JPEG", why:"JPEG is what the **Most Compatible** setting gives."},
     {t:"PNG", why:"PNG is common for screenshots, not for camera photos."},
     {t:"PDF", why:"PDF is a document format. Cameras don’t save photos as PDFs."}]},
   {id:"t1u2-q51", lesson:"t1u2-l7", level:3, q:"A print shop asks Priya for her flyer “exactly as designed”. She made it in Word. What should she send?", options:[
     {t:"A PDF made from the Word file", ok:true, why:"A PDF keeps fonts and layout fixed, so the printer sees exactly what she sees."},
     {t:"The `.docx` file", why:"The shop may lack her fonts or use a different app, so the layout can shift."},
     {t:"A `.txt` copy of the text", why:"Plain text loses all the design."},
     {t:"A `.csv` file", why:"CSV is for tables of data, not for designed pages."}]},
   {id:"t1u2-q52", lesson:"t1u2-l8", level:1, q:"What does converting a file to another format actually do?", options:[
     {t:"An app reads the data and writes a new file arranged in the new format", ok:true, why:"That is why converting uses Export, Save As or Print → Save as PDF, and usually gives a second file."},
     {t:"It changes the letters after the last dot", why:"That is renaming. The data inside stays the same."},
     {t:"It zips the file so other apps can open it", why:"Zipping wraps files. It doesn’t change their format."},
     {t:"It moves the file to a folder for that format", why:"Moving changes where a file is, not how its data is arranged."}]},
   {id:"t1u2-q53", lesson:"t1u2-l8", level:2, q:"On a Windows 10 laptop, how do you make a zip file of a folder?", options:[
     {t:"Right-click the folder → Send to → Compressed (zipped) folder", ok:true, why:"Microsoft gives this path for Windows 10 and 11 (on Windows 11, first choose Show more options)."},
     {t:"Rename the folder so its name ends in `.zip`", why:"Renaming changes only the name. The folder isn’t compressed or bundled."},
     {t:"Right-click the folder → Extract All", why:"Extract All unzips a zip file. It doesn’t make one."},
     {t:"Copy the folder to a USB stick", why:"That copies the folder as it is. No zip is made."}]},
   {id:"t1u2-q54", lesson:"t1u2-l8", level:3, q:"Fatima zips two folders: 40 text documents (20 MB in total) and 40 phone videos (2 GB in total). Which zip will be noticeably smaller than its folder?", options:[
     {t:"The documents", ok:true, why:"Text has lots of repetition, so lossless compression shrinks it well. The videos are already compressed."},
     {t:"The videos", why:"Phone videos (MP4) are already compressed, so zip finds little left to squeeze."},
     {t:"Both, by about half", why:"There is no fixed saving. It depends on how much repetition is left in the data."},
     {t:"Neither; zipping never makes files smaller", why:"Zipping usually compresses. It just helps little with photos, videos and PDFs."}]},
   {id:"t1u2-q55", lesson:"t1u2-l2", level:2, q:"Lucía took a screenshot on her iPhone, but it isn’t in the Files app. Where is it, and how does she get it into Files?", options:[
     {t:"In the Photos library; she can use Share → Save to Files", ok:true, why:"iPhone photos and screenshots are kept inside the Photos app. Save to Files makes a copy in the folder she chooses."},
     {t:"Nowhere; screenshots aren’t saved", why:"Screenshots are saved in Photos, under Media Types → Screenshots."},
     {t:"In iCloud Drive → Downloads", why:"Downloads holds files saved from the web. Screenshots go to the Photos library."},
     {t:"In Recently Deleted, until she saves it", why:"Recently Deleted holds files that were deleted, not new screenshots."}]},
   {id:"t1u2-q56", lesson:"t1u2-l2", level:3, q:"Each time Bao saves a new letter, he can’t find it later. Which habit fixes this?", options:[
     {t:"Use Save As and choose the folder before pressing Save", ok:true, why:"Save As shows where the file will go. Choosing the folder (and a clear name) means he knows where to look."},
     {t:"Press Save several times to be sure", why:"Save keeps the file in the same place. Pressing it again doesn’t tell him where that is."},
     {t:"Save everything to the Desktop so it is always visible", why:"The Desktop soon becomes a cluttered pile, and nothing has a proper place."},
     {t:"Empty the Recycle Bin after saving", why:"The bin holds deleted files. It has nothing to do with where new files are saved."}]},
   {id:"t1u2-q57", lesson:"t1u2-l9", level:2, q:"Ana deleted a PDF in Files by Google on her Android phone ten days ago. Where can she get it back?", options:[
     {t:"In the app’s Trash (menu → Trash), which keeps files for 30 days", ok:true, why:"Files by Google moves deleted files to Trash for 30 days. She can select the PDF and tap Restore."},
     {t:"In the Downloads folder, where deleted files are kept", why:"Downloads holds files saved from the web, not deleted ones."},
     {t:"Nowhere; phone deletions can’t be undone", why:"Most phone file apps now have a Trash or Recycle bin for 30 days."},
     {t:"In the Screenshots folder", why:"Screenshots are kept there, not deleted files."}]},
   {id:"t1u2-q58", lesson:"t1u2-l10", level:1, q:"A colleague only needs to read the final version of a report. Which permission should she get?", options:[
     {t:"Viewer", ok:true, why:"Viewers can open and read. Give the lowest level that does the job."},
     {t:"Commenter", why:"She doesn’t need to suggest changes, so commenting is more than she needs."},
     {t:"Editor", why:"Editors can change and delete content, and in Google Drive usually reshare it. Far more than reading needs."},
     {t:"Owner", why:"Ownership is full control, and moves the file to her account. Not needed to read it."}]},
   {id:"t1u2-q59", lesson:"t1u2-l10", level:2, q:"Kenji wants to send 300 vacation photos (1.5 GB) to his family. What works best?", options:[
     {t:"Share a cloud folder or album with them as Viewers", ok:true, why:"A link sends no copy, so size doesn’t matter, and they can see the photos straight away."},
     {t:"Attach all the photos to one email", why:"Many email services limit attachments to about 20 to 25 MB. 1.5 GB is far too big."},
     {t:"Zip the photos first so they fit in an email", why:"JPEG photos are already compressed, so the zip would still be about 1.5 GB."},
     {t:"Share an anyone-link with edit permission", why:"Editing lets people delete or change his photos. Viewing is enough."}]},
   {id:"t1u2-q60", lesson:"t1u2-l10", level:3, q:"Hugo once shared a Google Drive folder with a former roommate as an Editor. They no longer live together. How does Hugo stop the roommate from opening it?", options:[
     {t:"Open the folder’s Share settings and remove the roommate’s access", ok:true, why:"Removing the person (and keeping General access Restricted) ends their access. Sharing doesn’t end by itself."},
     {t:"Delete the email in which he sent the invitation", why:"The access is stored with the folder, not in the email. It still works."},
     {t:"Rename the folder", why:"Access follows the folder, whatever its name."},
     {t:"Wait; shared access ends after a year", why:"Sharing has no end date unless the owner sets one."}]},
   {id:"t1u2-q61", lesson:"t1u2-l5", level:2, q:"Mei’s photos are on her phone and synced to iCloud Photos. Nothing else. Using the lesson’s counting rule, how many independent copies does she have?", options:[
     {t:"1", ok:true, why:"The phone holds the original. The iCloud copy is synced, so a deletion reaches it too: it is linked, not independent."},
     {t:"2", why:"That counts the synced copy as independent. A deletion on the phone removes it from iCloud as well."},
     {t:"3", why:"There are only two places, and one of them is linked to the other."},
     {t:"0", why:"The original on her phone counts as one copy."}]},
   {id:"t1u2-q62", lesson:"t1u2-l11", level:2, q:"Sione’s iPhone says there isn’t enough iCloud storage to complete the backup. Which of these is a real fix?", options:[
     {t:"Back up the iPhone to a computer with Finder (Mac) or the Apple Devices app (Windows)", ok:true, why:"A computer backup needs no iCloud space. He could also back up fewer apps, free space, or buy more storage."},
     {t:"Turn Wi-Fi off and on again", why:"The problem is space in the account, not the connection."},
     {t:"Turn off Back Up This iPhone", why:"That stops the backup altogether, which makes things worse."},
     {t:"Restart the phone and try again", why:"Restarting doesn’t add any iCloud space."}]},
   {id:"t1u2-q63", lesson:"t1u2-l11", level:1, q:"On most Android phones, where do you turn on Google’s phone backup?", options:[
     {t:"Settings → Google → All services → Backup", ok:true, why:"That is the path in Google’s help. Some versions say Google services; menu names vary by maker."},
     {t:"Settings → Display → Backup", why:"Display settings control the screen, not backups."},
     {t:"The camera app’s settings", why:"The camera settings control photos, not the phone backup."},
     {t:"Files by Google → Trash", why:"Trash holds deleted files for 30 days. It is not a backup."}]}
  ]
});

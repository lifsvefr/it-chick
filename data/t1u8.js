/* Track 1 · Unit 8 · Documents that work */
ICA.addUnit({
  id:"t1u8", track:"t1", n:8, title:"Documents that work", icon:"📄",
  apps:{ms:"Word", google:"Google Docs", libre:"LibreOffice Writer", apple:"Pages"},
  blurb:"Make documents that stay tidy when they change. In eleven short lessons you build one practice document, mostly on your phone in the free Google Docs app. You learn styles and headings, pages that lay themselves out, real lists, tables and pictures, reviewing with other people, and files that everyone can open, read and trust.",
  goals:[
    "Use styles and heading levels so the outline and table of contents look after themselves",
    "Set paper size, margins, page breaks, sections, headers, footers and page numbers instead of pushing text around with spaces",
    "Make real lists, data tables with header rows, and pictures with sensible placement, captions and alt text",
    "Review with others using comments and suggestions, version history, comparison and one shared file",
    "Check accessibility, choose the right file format, export a good PDF, and know when templates and mail merge save time"
  ],
  read:[
    {book:"wss", where:"Chapter 3, “Creating and Working in Documents”: Sections 3.1–3.4 (Word) and 3.6–3.9 (Google Docs)", note:"The book’s main document chapter. It uses Word and Google Docs; the ideas carry over to LibreOffice Writer and Pages. Some menu names have changed since 2023: the lessons say where."},
    {book:"wss", where:"Chapter 4, “Document Preparation”: Section 4.2 “Working with Graphics and Text Tools in Microsoft Word” and Section 4.3 “Managing Long Documents in Microsoft Word”", note:"Tables, pictures, captions and the table of contents. Sections 4.5 and 4.6 cover the same in Google Docs."},
    {book:"wss", where:"Chapter 5, “Advanced Document Preparation”: Section 5.1 “Creating Different Document Types in Microsoft Word” and Section 5.2 “Mail Merge in Microsoft Word”", note:"Templates and mail merge, for Lesson 11."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Styles and headings ===================== */
  {id:"t1u8-l1", title:"Styles and headings", minutes:80,
   hook:{q:"You make a line big and bold so it looks like a heading. What does your word processor think that line is?", options:["A heading","Just an ordinary paragraph that happens to look big","The document’s title","A level 1 heading, because it’s the biggest text"], answer:1, reveal:"**Just an ordinary paragraph.** Big and bold only changes how it looks. Giving it a heading style says what it is. That label is what builds a clickable map of the document, and it lets people who listen to documents jump from heading to heading. This lesson shows how styles work, and you start a practice document on your phone."},
   goals:[
     "Explain why styles beat formatting each paragraph by hand",
     "Give a document a title and heading levels, without skipping levels",
     "Open the outline (navigation pane) and use it to check your headings",
     "Change one style and watch every heading that uses it change"
   ],
   learn:[
    {h:"What you need for this unit", body:[
      {lead:"A document looks like a page of text. Underneath, it is a list of paragraphs, and each paragraph carries a label saying what kind of paragraph it is. This unit is about using those labels well."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The practice is four Your turn tasks, the Try questions, the check questions and the Apply tasks. Typing on a phone takes about 15 to 35 percent longer than most people expect, so allow for that.",
      "A [[word-processor]] is an app for writing and laying out documents. The best-known are Microsoft Word, Google Docs, LibreOffice Writer and Apple Pages. They look different, but they share the same ideas. Learn the ideas once and you can move between them.",
      {table:[
        ["You have","What works"],
        ["An Android phone or an iPhone","The free **Google Docs** app. The Your turn tasks marked **works on a phone** use it."],
        ["Any computer with a web browser","Google Docs at docs.google.com, in Chrome, Edge, Safari or Firefox. On a Windows 11 laptop, that is the easiest start."],
        ["A Windows, Mac or Linux computer","**LibreOffice Writer**, free to download. It has every feature in this unit."],
        ["Paid Microsoft 365","Word on the desktop. The free Word in a web browser lacks several features this unit uses, such as section breaks and captions."]
      ]},
      "This unit uses Google Docs for its examples, because it’s free on phones and computers. Tasks marked **needs a computer** use a feature that the phone app doesn’t have. If you only have a phone, each of those tasks has a **Phone only?** line that says what to do instead. You can answer every Try and check question without a computer. The Apply tab at the end of each lesson has steps for all four apps.",
      {h:"Words for the parts of the window"},
      "A **menu** is a list of commands that opens when you tap or click a word or a button, such as **File** or **Insert**. A **toolbar** is a row of buttons along the top. A **panel** (also called a **pane** or **sidebar**) is an area at the side or bottom that shows extra options. A **dialog** is a small window that asks you to choose settings and then click **OK**.",
      "In the Google Docs phone app, the buttons you need most are at the top of the screen while you edit. **A** (with small lines) is **Format**: it opens a panel with a **Text** tab and a **Paragraph** tab. **+** is **Insert**. **⋮** (three dots) is **More**, with settings such as page setup. Icons move a little between app versions, so look for these names if a picture looks different."
    ]},
    {h:"Styles: say what it is", body:[
      "Think of moving house. You could write “KITCHEN” in big red letters on one box, “kitchen” in small blue letters on the next, and draw a fork on the third. People would probably work it out. Or you could put the same printed label on every kitchen box. Then anyone, including a machine sorting boxes, knows exactly what each one is.",
      "Documents work the same way. When you make a line big and bold by hand, you change how it **looks**. When you give it the label **Heading 1**, you say what it **is**. Your app can do far more with the second.",
      "A [[style]] is a named set of formatting (font, size, color, spacing) that you apply in one step. Every word processor has built-in styles such as **Normal text**, **Title**, **Heading 1** and **Heading 2**. Formatting you add by hand, such as selecting a line and tapping Bold, is called [[direct-formatting|direct formatting]].",
      {table:[
        ["Job","By hand","With styles"],
        ["Make 30 headings look the same","Format each one and hope you remember the size","Apply Heading 2 to each; they match"],
        ["Change how all 30 look","Find and change each one","Change the Heading 2 style once"],
        ["Build a map of the document","Impossible: bold text isn’t a heading to the app","Built from the headings"]
      ]},
      {ex:"Priya writes a 40-page handbook for her community garden. She formats each section title by hand: 16 point, bold, dark green. The committee then asks for blue headings.\n\nBy hand: she scrolls through 40 pages to find 23 titles, and misses two.\nWith styles: she changes the Heading 2 style once. All 23 titles change in a second.", label:"Worked example: why styles save hours"},
      {tip:"A little direct formatting is fine, such as one bold word for emphasis. The trouble starts when headings and spacing are done by hand."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Start the practice document that you’ll use for the whole unit. Open the Google Docs app and tap **+** (bottom right), then **New document** (some versions say **Blank document**). Tap the title at the top and name it **Garden handbook practice**. (If tapping the title does nothing, go back to your list of documents, tap **⋮** next to this one and choose **Rename**.) Then copy the practice text below with its **Copy** button and paste it into the document.",
      {code:"Riverside Garden Handbook\nGetting a plot\nAnyone who lives in the town can apply for a plot. Plots are given out in March.\nWho can apply\nYou must be 16 or older. Each household can have one plot.\nFees\nA full plot costs $40 a year. A half plot costs $25 a year.\nLooking after your plot\nKeep the paths clear and pull up weeds every week.\nWatering\nUse the rain barrels first. You may use the hose before 9:00 and after 18:00.\nTools\nShared tools are kept in the green shed by the main gate. Please return them clean.", lang:"txt", label:"Practice text"},
      "**Expected result:** 13 lines of plain text, all the same size. Nothing looks like a heading yet. The document saves by itself, so you can close it and come back."
    ]},
    {h:"Heading levels: an outline in disguise", body:[
      "A [[heading-style|heading style]] marks a paragraph as a heading at a certain level. The levels work like the parts of a book. **Heading 1** is for the main sections (like chapters), **Heading 2** for the sections inside them, and **Heading 3** for the parts inside those. Most documents need only two or three levels. The document’s own name gets the **Title** style.",
      {ex:"Title: Riverside Garden Handbook\n  Heading 1: Getting a plot\n    Heading 2: Who can apply\n    Heading 2: Fees\n  Heading 1: Looking after your plot\n    Heading 2: Watering\n    Heading 2: Tools", label:"Worked example: the practice text as an outline", mono:true},
      "Two rules keep an outline healthy. First, **choose the level by its place in the outline, not by how big you want the text.** If Heading 3 looks too small, change the Heading 3 style; don’t use Heading 1 instead. Second, **don’t skip levels**: a Heading 3 belongs inside a Heading 2, not straight under a Heading 1.",
      "The second rule matters most for people who listen to documents. A [[screen-reader|screen reader]] is software that reads the screen aloud, for people who can’t see it well. Its users can jump from heading to heading, and they hear the level (“heading level 2”). The levels tell them how the sections fit together. A skipped level sounds like a missing section.",
      {fig:'<svg viewBox="0 0 340 344"><defs><marker id="m81" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="20" width="150" height="270" rx="8" stroke-width="2"/><text x="85" y="44" text-anchor="middle">Your document</text><text x="22" y="76">H1 Plots</text><rect class="d-softf" x="22" y="84" width="124" height="6" rx="3"/><text x="36" y="112">H2 Water</text><rect class="d-softf" x="36" y="120" width="110" height="6" rx="3"/><text x="36" y="148">H2 Tools</text><rect class="d-softf" x="36" y="156" width="110" height="6" rx="3"/><text x="22" y="190">H1 Rules</text><rect class="d-softf" x="22" y="198" width="124" height="6" rx="3"/><text x="36" y="226">H2 Fees</text><rect class="d-softf" x="36" y="234" width="110" height="6" rx="3"/><rect class="d-softf" x="36" y="248" width="90" height="6" rx="3"/><rect class="d-lup" x="196" y="20" width="134" height="54" rx="8" stroke-width="2"/><text x="263" y="43" text-anchor="middle">Outline</text><text class="s" x="263" y="61" text-anchor="middle">tap to jump</text><rect class="d-sage" x="196" y="92" width="134" height="54" rx="8" stroke-width="2"/><text x="263" y="115" text-anchor="middle">Table of contents</text><text class="s" x="263" y="133" text-anchor="middle">built for you</text><rect class="d-gold" x="196" y="164" width="134" height="54" rx="8" stroke-width="2"/><text x="263" y="187" text-anchor="middle">PDF bookmarks</text><text class="s" x="263" y="205" text-anchor="middle">made on export</text><rect class="d-rose" x="196" y="236" width="134" height="54" rx="8" stroke-width="2"/><text x="263" y="259" text-anchor="middle">Screen readers</text><text class="s" x="263" y="277" text-anchor="middle">jump by heading</text><path class="d-ink" d="M162,155 L192,49" stroke-width="2" fill="none" marker-end="url(#m81)"/><path class="d-ink" d="M162,155 L192,120" stroke-width="2" fill="none" marker-end="url(#m81)"/><path class="d-ink" d="M162,155 L192,190" stroke-width="2" fill="none" marker-end="url(#m81)"/><path class="d-ink" d="M162,155 L192,261" stroke-width="2" fill="none" marker-end="url(#m81)"/><text class="s" x="170" y="314" text-anchor="middle">Headings made with styles feed all four.</text><text class="s" x="170" y="332" text-anchor="middle">Text that only looks like a heading feeds none.</text></svg>', alt:"On the left, a document with headings marked H1 Plots, H2 Water, H2 Tools, H1 Rules and H2 Fees, with gray lines of text under each. Arrows lead from the document to four boxes on the right: Outline (tap to jump); Table of contents (built for you); PDF bookmarks (made on export); Screen readers (jump by heading). Below: headings made with styles feed all four. Text that only looks like a heading feeds none.", cap:"One set of styled headings does four jobs. This lesson covers the outline; later lessons cover the other three."},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Give your practice document its structure. Tap the edit button (a pencil) if you see one. Tap anywhere in the line **Riverside Garden Handbook**. Tap **A** (Format), open the **Text** tab, tap the style name (it says **Normal text**) and choose **Title**. Then do the same for the other headings, following the worked outline: **Heading 1** for **Getting a plot** and **Looking after your plot**, and **Heading 2** for **Who can apply**, **Fees**, **Watering** and **Tools**.",
      "**Expected result:** the title is the largest line. “Getting a plot” and “Looking after your plot” look the same as each other. The four Heading 2 lines all match each other, and are smaller than the Heading 1 lines. The other six lines stay as Normal text. On a computer the style box is in the toolbar and usually shows **Normal text**."
    ]},
    {h:"The outline: a map of your headings", body:[
      "Once your headings are styled, your app can list them as a clickable map. Google Docs calls it the **outline** (on a phone, the **document outline**). Word calls it the [[navigation-pane|Navigation pane]], LibreOffice the **Navigator**, and Pages the **Table of Contents** sidebar. Tap or click a heading in the map to jump to it.",
      {table:[
        ["App","Open the map of headings"],
        ["Google Docs app (phone)","**⋮** (More) → **Document outline**"],
        ["Google Docs (computer)","**View → Show outline**, or the outline button at the left edge"],
        ["Word (desktop)","**View → Navigation Pane**. You can drag a heading here to move its whole section"],
        ["LibreOffice Writer","**View → Navigator**, then open **Headings**"],
        ["Pages (Mac)","The **View** button in the toolbar → **Table of Contents**"]
      ]},
      "The map is also a quick test. If a heading you expected is missing, it was never given a heading style: it only looks like a heading. If a heading appears at the wrong level, its style is wrong. Fix the style, and the map corrects itself.",
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "In your practice document, tap **⋮** (More) and then **Document outline**. If your version of the app doesn’t show it, open the same document on a computer at docs.google.com and choose **View → Show outline**. Tap **Watering** in the outline.",
      "**Expected result:** the outline lists the title and six headings, with the four Heading 2 lines indented under their Heading 1. Tapping **Watering** jumps to that section. If a heading is missing, give it a heading style and look again. Some versions leave the title out of the outline; that is normal."
    ]},
    {h:"Change a style once", body:[
      "The biggest payoff of styles is changing one style and watching every heading follow. Each app does it a little differently:",
      {table:[
        ["App","Change a style for the whole document"],
        ["Google Docs (computer)","Format one Heading 2 the way you want. Then choose **Format → Paragraph styles → Heading 2 → Update ‘Heading 2’ to match**"],
        ["Word (desktop)","On the **Home** tab, right-click **Heading 2** in the row of styles and choose **Modify**"],
        ["LibreOffice Writer","Open the Styles sidebar (**View → Styles**), right-click **Heading 2** and choose **Edit Style**"],
        ["Pages (Mac)","Change one heading, then click **Update** next to the style’s name at the top of the Format sidebar"]
      ]},
      "The Google Docs phone app can apply styles but can’t change them, so this task needs a computer.",
      {h:"Your turn 4 · needs a computer · about 8 minutes"},
      "Open your practice document at docs.google.com. Select the word **Fees** (a Heading 2). Make it a different color and italic. Then choose **Format → Paragraph styles → Heading 2 → Update ‘Heading 2’ to match**.",
      "**Expected result:** all four Heading 2 lines (Who can apply, Fees, Watering, Tools) change to the new color and italic at the same moment. The Heading 1 lines don’t change. That is one change, applied everywhere.",
      "**Phone only?** Read the steps and the expected result now, and do the task next time you’re at a computer (a library computer is fine).",
      {key:"Choose the level by the outline. Change the look in the style."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Styles are only for long documents.”** Even a one-page letter benefits: consistent spacing, a quick change of font, and a real title for people using a screen reader.",
        "**“A heading is any big, bold line.”** To your app, a big bold line is an ordinary paragraph with direct formatting. Only a heading style makes it a heading.",
        "**“Pick the heading level that looks right.”** Pick the level that matches the outline, then change the style’s look if needed.",
        "**“Changing one heading’s color changes the style.”** It changes only that heading, until you update the style to match it."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l1-x1", after:1, type:"sort", q:"Sort each action: does it use a style, or is it done by hand?", buckets:["Uses a style","Done by hand"], items:[
      {t:"Choosing **Heading 2** for “Fees”", b:0, why:"Heading 2 is a named style. It tells the app this is a second-level heading, so it appears in the outline."},
      {t:"Selecting a section title and making it 16 pt, bold and green", b:1, why:"This changes only how it looks. The app still treats it as an ordinary paragraph."},
      {t:"Changing the **Heading 2** style to blue so every Heading 2 updates", b:0, why:"Changing the style itself is the point of styles: one change, applied everywhere the style is used."},
      {t:"Making one important word bold inside a sentence", b:1, why:"That’s direct formatting. It’s fine for one word of emphasis, but it’s still done by hand."},
      {t:"Applying the **Title** style to the document’s name", b:0, why:"Title is a built-in style, so the title stays consistent and can be restyled in one step."},
      {t:"Making every section title bigger, one at a time", b:1, why:"Each change is by hand, so the titles can easily end up different sizes. A heading style does it in one step."}
    ]},
    {id:"t1u8-l1-x7", after:2, type:"mcq", q:"Sione’s report goes Heading 1 → Heading 3, because Heading 2 “looks too big”. What’s the best fix?", options:[
      {t:"Use Heading 2, and make the Heading 2 style smaller", ok:true, why:"The level follows the outline; the look follows the style. Changing Heading 2 once fixes every Heading 2 and keeps the outline correct."},
      {t:"Keep Heading 3; levels don’t matter as long as it looks right", why:"Levels matter to the outline and to screen-reader users. A skipped level sounds like a missing section."},
      {t:"Use Normal text made bold instead", why:"Then it isn’t a heading at all: it disappears from the outline."},
      {t:"Use Heading 1 for every heading", why:"That flattens the structure: sections inside other sections look like main sections in the outline and to screen-reader users."}
    ]},
    {id:"t1u8-l1-x2", after:3, type:"mcq", q:"Hana made her section titles bold and 18 pt. When she opens the outline (or navigation pane), it’s empty. Why?", options:[
      {t:"Her titles only look like headings; they don’t have heading styles", ok:true, why:"Right. The outline lists paragraphs with heading styles. Bold 18 pt text is still Normal text to the app. Applying Heading 1 or 2 fixes it at once."},
      {t:"The outline only works in documents longer than 20 pages", why:"There’s no length limit. It shows the headings of any document that has heading styles."},
      {t:"She has to type the outline herself first", why:"The outline is built for you, from heading styles. There’s nothing to type."},
      {t:"The titles need to be underlined as well", why:"Underlining is more direct formatting. No amount of formatting turns a paragraph into a heading; only a heading style does."}
    ]},
    {id:"t1u8-l1-x8", after:4, type:"explain", q:"A colleague makes every heading in a report big and bold by hand. Explain why giving those lines the Heading 1 or Heading 2 style is better.", hint:"Think of labeling moving boxes the same way every time. What can the app do once it knows what a line is?", model:"Making a line big and bold only changes how it looks. To the app it is still an ordinary paragraph. A heading style says what the line is. Once the app knows that, it can do the work. Change the Heading 1 style once, and every Heading 1 updates to match. The headings appear in the outline or navigation pane, so you can jump around and check the structure. Screen-reader users can move from heading to heading and hear the levels. None of that works for hand-formatted headings.", points:["Says hand formatting changes only the look, not what the line is", "Says changing a style updates every heading at once", "Mentions the outline or navigation pane", "Mentions screen readers using headings"]}
   ],
   apply:{intro:"Finish the structure of your practice document (from Your turn 1), or use a real document of your own: a letter, notes or a report. Choose your app below.", tasks:[
     {t:"Give a document a title and heading levels, then open its map (works on a phone, about 15 minutes)", app:{
       google:["**Phone (Google Docs app):** open the document and tap the pencil to edit. Tap in the title line, tap **A** (Format) → **Text** → the style name → **Title**.","Tap in each main section title and choose **Heading 1**. Choose **Heading 2** for the sections inside them.","Tap **⋮** → **Document outline** and check every heading is there, at the right level.","**Computer:** the style box is in the toolbar (it usually says **Normal text**). The outline is under **View → Show outline**."],
       ms:["Click in the title and choose **Title** in the row of styles on the **Home** tab.","Click in each section title and choose **Heading 1** (Windows shortcut: [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:1]]). Use **Heading 2** for sections inside them ([[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:2]]).","Choose **View → Navigation Pane**. In Word for the web, look on the **View** tab for the navigation option.","In desktop Word, drag one heading in the pane to a new place and watch its whole section move. Undo with [[kbd:Ctrl]] + [[kbd:Z]] (Mac: [[kbd:Cmd]] + [[kbd:Z]])."],
       libre:["Click in the title and choose **Styles → Title** from the menu bar.","Click in each section title and press [[kbd:Ctrl]] + [[kbd:1]] for Heading 1 (Mac: [[kbd:Cmd]] + [[kbd:1]]). Use [[kbd:Ctrl]] + [[kbd:2]] for Heading 2.","Open **View → Navigator** ([[kbd:F5]]) and open **Headings**. Double-click one to jump to it."],
       apple:["Click in a section title. Click **Format** (the paintbrush) in the toolbar. If the sidebar shows tabs, choose **Text**. Choose a style from the paragraph style menu at the top of the sidebar.","Use **Heading** for main sections and **Heading 2** for the sections inside them.","Click the **View** button in the toolbar and choose **Table of Contents** to see the map."]
     }},
     {t:"Change one heading style and watch every heading follow (needs a computer, about 10 minutes)", app:{
       google:["Open the document at docs.google.com on a computer.","Select one Heading 2 and change its color or font.","Choose **Format → Paragraph styles → Heading 2 → Update ‘Heading 2’ to match**.","Check that every Heading 2 changed, and nothing else did.","**Phone only?** The phone app can’t change a style. Read these steps now and do them next time you’re at a computer, such as a library computer."],
       ms:["On the **Home** tab, right-click **Heading 2** in the row of styles and choose **Modify**.","Change the color or font and click **OK**.","Check that every Heading 2 changed."],
       libre:["Open the Styles sidebar with **View → Styles** ([[kbd:F11]]).","Right-click **Heading 2** and choose **Edit Style**. Change the font or color on the **Font** or **Font Effects** tab and click **OK**.","Check that every Heading 2 changed."],
       apple:["Change the color or font of one heading that uses **Heading 2**.","Click **Update** next to the style name at the top of the **Format** sidebar.","Check that every heading with that style changed."]
     }, write:"What you changed, and how many headings followed"}
   ], proof:"A document whose map (outline, navigation pane, Navigator or Table of Contents sidebar) shows every section at the right level, and one style change that reached every heading using it."},
   read:[
     {book:"wss", where:"Section 3.3 “Formatting Document Content in Microsoft Word”: “Formatting Paragraphs” and “Headings”"},
     {book:"wss", where:"Section 3.1 “Navigating Microsoft Word”: “Navigation Pane”"}
   ]
  },
  /* ===================== LESSON 2 · Tables of contents and hidden marks (new id l6) ===================== */
  {id:"t1u8-l6", title:"Tables of contents and hidden marks", minutes:75,
   hook:{q:"You press Enter at the end of a line. What have you made?", options:["Just a new line","A new paragraph, with its own style and spacing","A page break","Nothing: Enter only moves the cursor"], answer:1, reveal:"**A new paragraph.** Every press of Enter ends one paragraph and starts another, and each paragraph has its own style and spacing. That’s why some lines refuse to line up and some gaps won’t go away. This lesson shows the hidden marks behind that, and the table of contents your headings can build for you."},
   goals:[
     "Insert an automatic table of contents and update it before you share",
     "Tell a paragraph break from a line break",
     "Turn on formatting marks and read what they show",
     "Put space between paragraphs with spacing, not empty lines"
   ],
   learn:[
    {h:"A table of contents that builds itself", body:[
      {lead:"Your headings from Lesson 1 can do more than fill the outline. They can build a table of contents."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice: four Your turn tasks, the Try questions, the check questions and the Apply tasks. Two of the Your turn tasks need a computer.",
      "A [[table-of-contents|table of contents]] (TOC) lists the headings, usually with their page numbers. Typing one by hand is a trap: the moment you add a paragraph, the page numbers drift, and nothing warns you. An automatic TOC is built from your heading styles, and each entry is a link you can click.",
      {table:[
        ["App","Insert a TOC","Update it after changes"],
        ["Google Docs (computer)","**Insert → Page elements → Table of contents** (older versions: **Insert → Table of contents**)","Click the table, then **Refresh** (the circular arrow)"],
        ["Word","**References → Table of Contents**, then an automatic style","**References → Update Table**"],
        ["LibreOffice Writer","**Insert → Table of Contents and Index → Table of Contents, Index or Bibliography**","Right-click it → **Update Index**"],
        ["Pages (Mac)","**Insert → Table of Contents**","Updates by itself"]
      ]},
      "Google Docs, Word and LibreOffice don’t update the TOC on their own. They wait for you, because updating can move pages around. So make it a habit: **update the TOC just before you print, export or send**. The Google Docs phone app can show a TOC and its links, but it can’t add one.",
      {ex:"Tomás finishes a 12-page report, inserts a TOC and sends it. Then he adds a two-page introduction.\nThe TOC still shows the old page numbers until he updates it. He updates it, checks that each entry matches the page it points to, and only then sends the new copy.", label:"Worked example: update before you send"},
      {h:"Your turn 1 · needs a computer · about 8 minutes"},
      "Open your practice document at docs.google.com. Click at the start of the line **Getting a plot** and press Enter, then click in the new empty line. Choose **Insert → Page elements → Table of contents** and pick the style with page numbers (or the one with links if your document is pageless). Then add a new line at the end, type **Contact us** and make it Heading 1. Click the table of contents and click **Refresh**.",
      "**Expected result:** before Refresh, “Contact us” is missing from the TOC. After Refresh, it appears at the bottom. Click an entry: the document jumps to that heading.",
      "**Phone only?** Read the steps now and do them next time you’re at a computer (a library computer is fine). On the phone, the document outline (**⋮** → **Document outline**) gives you the same clickable list of headings."
    ]},
    {h:"Every Enter makes a paragraph", body:[
      "Pressing [[kbd:Enter]] (Return on a Mac) does more than move to a new line. It ends the paragraph and starts a new one: a [[paragraph-break|paragraph break]]. Each paragraph has its own style, its own alignment (left, center or right) and its own spacing before and after.",
      "Pressing [[kbd:Shift]] + [[kbd:Enter]] on a computer keyboard inserts a [[line-break|line break]] instead. The text moves to the next line, but stays in the **same** paragraph, with the same style and no extra space. It’s useful for the lines of a postal address, a poem, or a second line inside one list item. Most phone keyboards have no way to type a line break, so practice it on a computer.",
      {fig:'<svg viewBox="0 0 340 236"><rect class="d-panel" x="10" y="10" width="320" height="100" rx="8" stroke-width="2"/><text x="24" y="34">Enter: a new paragraph</text><text x="24" y="64">Amara Okafor¶</text><text x="24" y="96">12 Hill Road¶</text><text class="s" x="318" y="64" text-anchor="end">2 paragraphs,</text><text class="s" x="318" y="80" text-anchor="end">space after each</text><rect class="d-lup" x="10" y="124" width="320" height="100" rx="8" stroke-width="2"/><text x="24" y="148">Shift+Enter: a line break</text><text x="24" y="178">Amara Okafor↵</text><text x="24" y="198">12 Hill Road¶</text><text class="s" x="318" y="178" text-anchor="end">1 paragraph,</text><text class="s" x="318" y="194" text-anchor="end">lines stay close</text></svg>', alt:"Two panels. Top: Enter makes a new paragraph. The lines Amara Okafor and 12 Hill Road each end with a ¶ mark and have extra space between them. This is two paragraphs, with space after each. Bottom: Shift+Enter makes a line break. Amara Okafor ends with a bent-arrow line-break mark, and 12 Hill Road follows closely, ending with a ¶ mark. This is one paragraph, and the lines stay close.", cap:"¶ ends a paragraph. ↵ only starts a new line inside the same paragraph."},
      "The ¶ sign in the picture is called a **pilcrow**. Word processors use it to show where a paragraph ends.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "At the end of your practice document, type these three lines, pressing Enter after the first two: **Riverside Garden**, **Mill Lane 4**, **Open every day from 7:00 to 19:00**. Tap in the middle line only. Tap **A** (Format) → **Paragraph** and choose center alignment. Then tap at the very start of the middle line and press the delete key (⌫) once.",
      "**Expected result:** after the first step, only the middle line is centered, because each Enter made a separate paragraph. After the delete key, “Mill Lane 4” joins the end of the first line. You deleted the hidden paragraph break, so the two lines became one paragraph. Undo, or retype the Enter, to split them again."
    ]},
    {h:"Seeing the hidden marks", body:[
      "Paragraph breaks, spaces and tabs are normally invisible. Every word processor on a computer can show these [[formatting-marks|formatting marks]]. Seeing them is like an X-ray of your document: you can see why something won’t line up. (A **tab** is the gap you get by pressing the Tab key. Lesson 4 explains it.)",
      {table:[
        ["Mark","What it means"],
        ["¶","End of a paragraph (you pressed Enter)"],
        ["↵","Line break inside a paragraph (Shift+Enter)"],
        ["·","A space"],
        ["→","A tab"],
        ["A dotted line labeled Page Break or Section Break","A break you inserted (Lessons 3 and 4)"]
      ]},
      {table:[
        ["App","Show formatting marks"],
        ["Google Docs (computer)","**View → Show non-printing characters** (not in the phone app)"],
        ["Word","**Home → ¶** (Show/Hide), or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:8]] on Windows"],
        ["LibreOffice Writer","**View → Formatting Marks**, or [[kbd:Ctrl]] + [[kbd:F10]]"],
        ["Pages (Mac)","**View → Show Invisibles** (in the menu bar at the top of the screen)"]
      ]},
      "With marks showing, you’ll often spot the same habits. There may be a row of empty ¶ marks used to push a heading down, spaces typed to indent a line, or tabs pressed again and again to line up columns. Each one breaks as soon as the text changes.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "This is what Mei sees with formatting marks on. On paper or in a notes app, answer two questions. **(a)** How many paragraphs are there, and how many of them are empty? **(b)** Which three habits will break when the text changes?",
      {code:"Opening hours¶\n········Monday to Friday¶\nBread→→→→3.50¶\n¶\n¶\n¶\nMill Lane Bakery↵\nMill Lane 4¶", lang:"txt", label:"Mei’s document with marks on"},
      {h:"Answer to Your turn 3"},
      {table:[
        ["Question","Answer"],
        ["(a) Paragraphs","**7 paragraphs**, because there are 7 ¶ marks. **3** of them are empty. The bakery name and street are one paragraph, joined by a line break (↵)."],
        ["(b) Habits that break","The **8 typed spaces** before “Monday”, the **4 tabs** before the price, and the **3 empty paragraphs**. The line break in the address is a good use."]
      ]}
    ]},
    {h:"Space belongs in the style", body:[
      "Empty paragraphs used for spacing cause real trouble. When text above them grows, they slide onto the next page and leave a gap at the top. Screen readers read them as “blank”, again and again.",
      "Space between paragraphs belongs in the paragraph settings: **spacing before** and **spacing after**. Set it once in a style, and every paragraph with that style gets the same gap. Indents work the same way: an **indent** pushes a paragraph in from the margin, and stays right in any font, unlike typed spaces. A **first-line indent** pushes in only the first line of each paragraph, as in many books.",
      {table:[
        ["App","Space before and after a paragraph"],
        ["Google Docs (computer)","**Format → Line & paragraph spacing → Custom spacing**"],
        ["Word","**Layout → Spacing Before** and **After**, or **Home → Paragraph settings**"],
        ["LibreOffice Writer","**Format → Paragraph → Indents & Spacing → Below paragraph**"],
        ["Pages (Mac)","**Format** sidebar → **Style** → **Spacing**"]
      ]},
      {tip:"Text pasted from a web page often brings its own fonts and colors. Paste it without formatting, then apply your own styles. In Google Docs on a computer, press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:V]] ([[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:V]] on a Mac). In Word, choose **Keep Text Only** from the paste options."},
      {h:"Your turn 4 · needs a computer · about 10 minutes"},
      "Open your practice document at docs.google.com. Click at the end of **Who can apply** and press Enter three times, so there are empty lines under it. Now choose **View → Show non-printing characters**. Find the empty ¶ marks and delete them. Then click in the line **Who can apply** and choose **Format → Line & paragraph spacing → Custom spacing**. Set **After** to **12** and click **Apply**.",
      "**Expected result:** with marks on, you see three empty ¶ marks, then none after you delete them. After the spacing change, there is a clear gap under “Who can apply”, but no ¶ marks in the gap. Choose **View → Show non-printing characters** again to hide the marks. To give every Heading 2 the same gap, you would then update the Heading 2 style to match, as in Lesson 1.",
      "**Phone only?** The phone app can’t show the marks or set exact spacing. Delete the three empty lines (tap at the start of the line after them and press ⌫ three times), and do the rest next time you’re at a computer."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The table of contents keeps itself up to date.”** In Google Docs, Word and LibreOffice you update it. Pages updates by itself.",
        "**“A new line is always a new paragraph.”** Enter makes a new paragraph; Shift+Enter makes a new line inside the same one.",
        "**“Blank lines are a harmless way to add space.”** They move when text changes and confuse screen readers. Use paragraph spacing.",
        "**“Formatting marks will print.”** They only show on screen, and only when you turn them on."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l1-x3", after:0, type:"order", q:"Put the steps for making a reliable table of contents in order.", items:[
      {t:"Apply heading styles (Heading 1, Heading 2…) to every section title", why:"First, because the TOC is built from heading styles. Without them there’s nothing to list."},
      {t:"Open the outline or navigation pane and check every heading is there at the right level", why:"Second: the map is a quick test. Missing or misplaced headings are fixed now, before they reach the TOC."},
      {t:"Insert an automatic table of contents built from those checked headings", why:"Third: the app builds it from the headings you have just checked."},
      {t:"Keep writing and editing", why:"Fourth: page numbers will drift as you add and remove text. That’s fine; the TOC isn’t final yet."},
      {t:"Update the table of contents just before printing, exporting or sending", why:"Last: in most apps the TOC only changes when you update it, so do it at the end."}
    ]},
    {id:"t1u8-l1-x6", after:1, type:"mcq", q:"Kenji is writing a numbered list of instructions on his laptop. In step 3 he wants a second line (“Tip: wear gloves.”) without creating a new number. What should he press at the end of the first line?", options:[
      {t:"Shift+Enter, for a line break in the same item", ok:true, why:"A line break starts a new line in the same paragraph, so the list item keeps one number."},
      {t:"Enter", why:"Enter starts a new paragraph, which in a list means a new item with the next number."},
      {t:"Space until the cursor wraps round to the next line", why:"Typed spaces only look right at one width. Change the font or the window and the line breaks somewhere else."},
      {t:"Tab", why:"Tab in a list usually moves the item down a level, or adds a gap. It doesn’t start a new line."}
    ]},
    {id:"t1u8-l1-x4", after:2, type:"match", q:"With formatting marks turned on, match each mark to its meaning.", pairs:[
      ["¶","End of a paragraph (Enter)","The pilcrow appears wherever you pressed Enter (Return) and started a new paragraph."],
      ["↵","Line break inside a paragraph (Shift+Enter)","A line break starts a new line but keeps the same paragraph, style and spacing."],
      ["·","A space","Each dot is one space character, which makes runs of typed spaces easy to spot."],
      ["→","A tab","Each arrow is one tab. Several in a row often mean someone is lining text up by hand."]
    ]},
    {id:"t1u8-l1-x5", after:3, type:"spot", q:"This is what Tomás sees with formatting marks on. Tap every habit that will break when the text changes.", ask:"will break", mono:true, parts:[
      {t:"Price List¶", flag:false, why:"A title on its own paragraph is fine, especially if it uses the Title style."},
      "\n",
      {t:"········Opening hours: 7–15¶", flag:true, why:"Eight typed spaces used to indent. Change the font or size and the indent changes too. Use a paragraph indent instead."},
      "\n",
      {t:"Bread→→→→→3.50¶", flag:true, why:"Several tabs to push the price across. If the item name gets longer, the price jumps to the next tab position. One tab with a tab stop (Lesson 4), or a table, is reliable."},
      "\n",
      {t:"Mill Lane Bakery↵Mill Lane 4¶", flag:false, why:"A line break between the lines of an address is a good use: they stay together as one paragraph."},
      "\n",
      {t:"¶ ¶ ¶ ¶ ¶ ¶", flag:true, why:"Six empty paragraphs to push the next heading down. Add one line above and it moves; add many and it leaves a gap at the top of a page. Use paragraph spacing, or a page break (Lesson 3)."},
      "\n",
      {t:"Cakes¶  (style: Heading 1)", flag:false, why:"A section title with a heading style: exactly right."}
    ]}
   ],
   apply:{intro:"Use your practice document, or a real document of your own. These tasks need a computer, because the phone apps can’t add a table of contents or show formatting marks. **Phone only?** Read the steps now and do them next time you’re at a computer, such as a library computer.", tasks:[
     {t:"Insert an automatic table of contents and update it (needs a computer, about 10 minutes)", app:{
       google:["Click just below the title.","Choose **Insert → Page elements → Table of contents** (in older versions, **Insert → Table of contents**) and pick a look.","Add a new Heading 1 section at the end.","Click the table of contents and select **Refresh**. If the document is pageless, the TOC shows links but no page numbers; that’s expected."],
       ms:["Click just below the title.","Choose **References → Table of Contents** and pick an automatic style.","Add a new Heading 1 section at the end.","Choose **References → Update Table**, then **Update entire table**. Check the new heading appears."],
       libre:["Click just below the title.","Choose **Insert → Table of Contents and Index → Table of Contents, Index or Bibliography**, keep **Type: Table of Contents** and click **OK**.","Add a new Heading 1 section at the end.","Right-click the TOC and choose **Update Index**."],
       apple:["Click just below the title.","Choose **Insert → Table of Contents**.","Add a new heading at the end, using one of the styles checked in the Table of Contents sidebar.","Watch the table of contents update by itself."]
     }},
     {t:"X-ray a document with formatting marks (needs a computer, about 15 minutes)", write:"What you found (empty paragraphs, typed spaces, tab chains) and how you fixed it", app:{
       google:["Choose **View → Show non-printing characters**.","Look for rows of empty ¶ marks, runs of spaces and tabs.","Delete empty paragraphs used for spacing. For space after paragraphs, use **Format → Line & paragraph spacing → Custom spacing**.","Choose the same menu item again to hide the marks."],
       ms:["Click **Home → ¶** (Show/Hide), or press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:8]] on Windows ([[kbd:Cmd]] + [[kbd:8]] on a Mac).","Look for rows of empty ¶ marks, runs of · spaces and → tabs.","Delete empty paragraphs used for spacing. For space after a heading, use **Layout → Spacing After**, then update the style if you want every heading to match.","Click ¶ again to hide the marks."],
       libre:["Choose **View → Formatting Marks** ([[kbd:Ctrl]] + [[kbd:F10]]).","Look for rows of empty ¶ marks, runs of spaces and tabs.","Delete empty paragraphs used for spacing. For space below a paragraph, use **Format → Paragraph → Indents & Spacing → Below paragraph**, or change the paragraph style.","Turn the marks off the same way."],
       apple:["Choose **View → Show Invisibles** from the menu bar.","Look for rows of empty ¶ marks, runs of spaces and tabs.","Delete empty paragraphs used for spacing. For space between paragraphs, click **Format** in the toolbar, then **Style**, open **Spacing** and set **After Paragraph**.","Choose **View → Hide Invisibles** to turn them off."]
     }}
   ], proof:"An automatic table of contents that you have updated at least once, and a document with no empty paragraphs used as spacing."},
   read:[
     {book:"wss", where:"Section 4.3 “Managing Long Documents in Microsoft Word”: “Table of Contents” (and Section 4.6 for Google Docs)", note:"The book’s Google Docs steps put the table of contents straight in the Insert menu; current Docs puts it under Insert → Page elements."},
     {book:"wss", where:"Section 3.3 “Formatting Document Content in Microsoft Word”: “Formatting Paragraphs”"}
   ]
  },
  /* ===================== LESSON 3 · The page (id l2) ===================== */
  {id:"t1u8-l2", title:"The page: size, margins and page breaks", minutes:80,
   hook:{q:"A4 paper and US Letter paper look almost the same. Which one is wider?", options:["A4","US Letter","Neither: they’re exactly the same width"], answer:1, reveal:"**US Letter**, by about 6 mm. Letter is about 216 × 279 mm. A4 is 210 × 297 mm, narrower and taller. That small difference is enough to cut off a footer or squash a form. So this lesson starts with the page itself (paper size, orientation and margins), then moves on to page breaks and page numbers."},
   goals:[
     "Set paper size, orientation and margins for where the document will be printed or read",
     "Work out the width of the text area from the paper width and margins",
     "Use page breaks instead of empty lines",
     "Add headers, footers and automatic page numbers"
   ],
   learn:[
    {h:"The page is a frame", body:[
      {lead:"Before a single word is typed, every page-based document has a frame: the size of the paper, which way up it is, and how much empty border surrounds the text."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice: four Your turn tasks (all work on a phone), the Try questions, the check questions and the Apply tasks.",
      "Three settings make the frame. **Paper size** is the sheet the document is designed for. [[orientation|Orientation]] is which way up it is: **portrait** (tall) or **landscape** (wide). The [[margin|margins]] are the empty borders between the edge of the paper and the text.",
      "There are two common paper sizes. Most of the world uses **A4**, an international standard size. The United States, Canada and some other countries mostly use **US Letter**. They are close, but not the same.",
      {table:[
        ["Size","Millimeters","Inches"],
        ["A4","210 × 297","about 8.3 × 11.7"],
        ["US Letter","about 216 × 279","8.5 × 11"]
      ]},
      "A Letter document printed on A4 paper has to be shrunk, or it loses a strip at the side. An A4 document printed on Letter loses some at the bottom. Printers offer “fit to page”, which shrinks everything slightly. Set the paper size to what the reader will actually print on, and the problem disappears.",
      {fig:'<svg viewBox="0 0 340 352"><rect class="d-panel" x="70" y="10" width="200" height="283" rx="4" stroke-width="2"/><rect class="d-soft" x="100" y="50" width="140" height="203" fill="none" stroke-width="1.5" stroke-dasharray="5 4"/><text class="s" x="170" y="36" text-anchor="middle">Garden handbook</text><rect class="d-softf" x="108" y="62" width="124" height="6" rx="3"/><rect class="d-softf" x="108" y="76" width="124" height="6" rx="3"/><rect class="d-softf" x="108" y="90" width="100" height="6" rx="3"/><rect class="d-softf" x="108" y="112" width="124" height="6" rx="3"/><rect class="d-softf" x="108" y="126" width="124" height="6" rx="3"/><rect class="d-softf" x="108" y="140" width="124" height="6" rx="3"/><rect class="d-softf" x="108" y="154" width="80" height="6" rx="3"/><rect class="d-softf" x="108" y="176" width="124" height="6" rx="3"/><rect class="d-softf" x="108" y="190" width="124" height="6" rx="3"/><rect class="d-softf" x="108" y="204" width="110" height="6" rx="3"/><text class="s" x="170" y="280" text-anchor="middle">Page 3 of 8</text><path class="d-ink" d="M72,232 L98,232" stroke-width="1.5"/><path class="d-ink" d="M72,226 L72,238 M98,226 L98,238" stroke-width="1.5"/><text class="s" x="64" y="228" text-anchor="end">margin</text><text class="s" x="64" y="244" text-anchor="end">(left)</text><text class="s" x="64" y="36" text-anchor="end">header</text><path class="d-ink" d="M66,32 L112,32" stroke-width="1" fill="none"/><text class="s" x="278" y="150">text area</text><path class="d-ink" d="M276,146 L242,146" stroke-width="1" fill="none"/><text class="s" x="278" y="284">footer</text><path class="d-ink" d="M276,280 L218,280" stroke-width="1" fill="none"/><text x="170" y="318" text-anchor="middle">A4: 210 × 297 mm</text><text x="170" y="340" text-anchor="middle">Letter: 8.5 × 11 in (216 × 279 mm)</text></svg>', alt:"A portrait page. A dashed rectangle inside it marks the text area, with gray lines of text. Above it, in the top margin, the header reads Garden handbook. Below it, in the bottom margin, the footer reads Page 3 of 8. A small measurement on the left marks the left margin. Below the page: A4 is 210 by 297 millimeters; Letter is 8.5 by 11 inches, about 216 by 279 millimeters.", cap:"The parts of a page. Headers and footers go in the top and bottom margins, outside the main text area."}
    ]},
    {h:"Margins and the text area", body:[
      "The margins decide how wide your lines of text can be. Many apps start with margins of about 2.5 cm (1 inch) on every side. Take the left and right margins away from the paper width, and you get the width of the **text area**: the space where text and pictures go.",
      {ex:"A4 paper is 210 mm wide. With 25 mm margins on the left and right:\n210 − 25 − 25 = 160 mm of text width.\n\nUS Letter is 8.5 in wide. With 1 in margins:\n8.5 − 1 − 1 = 6.5 in of text width.", label:"Worked example: how wide is the text?", mono:true},
      "Why it matters: a picture or table wider than the text area sticks out into the margin, or the app shrinks it. Very narrow margins can also be cut off, because most printers can’t print right to the edge of the paper.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "Work these out on paper or with your phone’s calculator. **(a)** US Letter (8.5 in wide) with margins of 0.75 in on the left and right. **(b)** A4 (210 mm wide) with a left margin of 25 mm and a right margin of 20 mm.",
      {h:"Pages or pageless"},
      "Google Docs offers a [[pageless|pageless]] format. It is one long page that fits the screen, with no paper size or margins to set. It’s comfortable for reading on screens. But Google says headers, footers, page numbers and some other page features aren’t available while a document is pageless. So choose the **Pages** format for anything that will be printed. On a computer it is under **File → Page setup**.",
      {h:"Answer to Your turn 1"},
      {table:[
        ["Question","Working","Text width"],
        ["(a) Letter","8.5 − 0.75 − 0.75","**7 in**"],
        ["(b) A4","210 − 25 − 20","**165 mm**"]
      ]},
      "If you got 7.75 in, or 185 or 190 mm, you took off only one margin. Both side margins come off the width.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "In your practice document, tap **⋮** (More) → **Page setup**. Look at **Paper size** and **Orientation**, and choose the paper you would print on (A4 or Letter) and **Portrait**. If you see a **Pageless** option, make sure it is off. Then go back, tap **⋮** again and turn on **Print layout** if you see it.",
      "**Expected result:** with Print layout on, the document shows separate pages with gaps between them, like sheets of paper. Your text fits on one page so far. If your app shows no Page setup, open the document on a computer and use **File → Page setup**."
    ]},
    {h:"Breaks: let the text flow", body:[
      "Text in a word processor **flows**: add a sentence on page 1 and everything after it moves down, across the page edges, by itself. Good layout works with that flow. Bad layout fights it.",
      "The classic fight is pressing Enter until a heading reaches the top of the next page. It works until someone adds or removes a line above. Then the heading ends up in the middle of a page, or a blank page appears. A [[page-break|page break]] says “start a new page here”, and stays correct however the text above changes.",
      {table:[
        ["App","Insert a page break"],
        ["Google Docs app (phone)","**+** (Insert) → **Page break**"],
        ["Google Docs (computer)","**Insert → Break → Page break**, or [[kbd:Ctrl]] + [[kbd:Enter]] ([[kbd:Cmd]] + [[kbd:Enter]] on a Mac)"],
        ["Word","**Insert → Page Break**, or [[kbd:Ctrl]] + [[kbd:Enter]]"],
        ["LibreOffice Writer","**Insert → Page Break**, or [[kbd:Ctrl]] + [[kbd:Enter]]"],
        ["Pages (Mac)","**Insert → Page Break**"]
      ]},
      {tip:"For a long report, you can go one step further: set the Heading 1 style to start on a new page. Then every chapter starts a page by itself. Google Docs (computer): **Format → Line & paragraph spacing → Add page break before**. Word: **Home → Paragraph settings → Line and Page Breaks → Page break before**. LibreOffice: **Format → Paragraph → Text Flow → Breaks → Insert**, with type **Page** and position **Before**. Then update the Heading 1 style to match, as in Lesson 1."},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "In your practice document, with Print layout on, tap at the very start of the heading **Looking after your plot**. Tap **+** (Insert) → **Page break**. Then go back to the top and add a new sentence under **Getting a plot**: “Ask at the shed for an application form.”",
      "**Expected result:** “Looking after your plot” starts at the top of page 2. After you add the sentence on page 1, it **still** starts at the top of page 2. With empty lines instead, it would have moved down."
    ]},
    {h:"Headers, footers and page numbers", body:[
      "A [[header-footer|header and footer]] are areas in the top and bottom margins. They repeat on every page. They often hold the document title, the author or group, a date, and very often the page number.",
      "Never type page numbers. Insert a page-number **field** instead. A field is a placeholder that the app fills in for you: here, with the right number on each page. It stays correct as pages move. Most apps can also show the total (“Page 3 of 8”).",
      {table:[
        ["App","Header or footer","Page numbers"],
        ["Google Docs app (phone)","Turn on **Print layout**, then look for **Header** or **Footer** in the **+** (Insert) menu, or tap in the top or bottom margin","**+** (Insert) → **Page number**, then a position"],
        ["Google Docs (computer)","**Insert → Page elements → Header** or **Footer**","**Insert → Page elements → Page number**"],
        ["Word","**Insert → Header** or **Footer**, or double-click the top or bottom margin","**Insert → Page Number**"],
        ["LibreOffice Writer","**Insert → Header and Footer → Header** (or **Footer**) → the page style’s name","**Insert → Page Number**"],
        ["Pages (Mac)","Turn on **Header** and **Footer** in the **Document** sidebar","Click in a header or footer and add the page number"]
      ]},
      "A common setting is **Different first page**, so a cover page has no number. In Google Docs on a computer, it is a checkbox that appears when you click in a header or footer.",
      {h:"Your turn 4 · works on a phone in most versions · about 5 minutes"},
      "In your practice document (Print layout on), tap **+** (Insert) → **Page number** and choose a position at the bottom of the page. If your app doesn’t offer it, do this on a computer: **Insert → Page elements → Page number**.",
      "**Expected result:** page 1 shows **1** and page 2 shows **2** in the footer. You typed neither number: the field filled them in. If you remove the page break from Your turn 3, page 2 disappears and its number goes with it."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A4 and Letter are basically the same.”** They differ by about 6 mm in width and 18 mm in height: enough to cut off a footer or squash a form.",
        "**“Pressing Enter a few times is a page break.”** It only looks like one until the text above changes.",
        "**“Page numbers are typed into the footer.”** They’re a field the app updates. Typed numbers are wrong as soon as a page is added.",
        "**“Pageless is just a different look.”** In Google Docs it also turns off headers, footers and page numbers."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l2-x5", after:0, type:"mcq", q:"Oluwaseun designs a form on US Letter paper. It will be printed by people in a country that uses A4. What’s the best thing to do?", options:[
      {t:"Set the paper size to A4 before laying out the form", ok:true, why:"Designing for the paper people actually use avoids cut-off edges and squashed pages. Do it first: changing it at the end can push boxes and lines onto new pages. Then check the margins."},
      {t:"Nothing: A4 and Letter are the same size", why:"They aren’t. A4 is about 6 mm narrower and 18 mm taller than Letter."},
      {t:"Tell everyone to print at 90 percent", why:"Shrinking makes everything smaller and still won’t match the page shape. Set the right size instead."},
      {t:"Use landscape orientation so the form fits either size", why:"Orientation doesn’t solve a size mismatch; the page shape still differs."}
    ]},
    {id:"t1u8-l2-x1", after:1, type:"number", q:"Ana’s document uses A4 paper (210 mm wide) with a left margin of 30 mm and a right margin of 20 mm. How wide, in millimeters, can a picture be before it sticks out into a margin?", answer:160, tol:0, unit:"mm", why:"Text width = paper width − left margin − right margin = 210 − 30 − 20 = 160 mm. A picture wider than that pushes into a margin or gets shrunk.", wrongs:[
      {v:180, tol:0, why:"That subtracts only one margin (210 − 30). Both the left and right margins come off the width."},
      {v:190, tol:0, why:"That subtracts only the right margin (210 − 20). Both margins come off the width."},
      {v:297, tol:0, why:"297 mm is the height of A4, not its width. The question is about width: start from 210 mm."},
      {v:247, tol:0, why:"That uses the A4 height (297 − 30 − 20). Use the width, 210 mm."}
    ], hint2:"Start with the paper width and take off both side margins."},
    {id:"t1u8-l2-x2", after:2, type:"mcq", q:"Dmitri pressed Enter 14 times to push the heading “Appendix” to the top of a new page. Then he added a paragraph near the start. What happens, and what should he use?", options:[
      {t:"The heading slides down; he should use a page break", ok:true, why:"The heading slides to the middle of the next page, because empty paragraphs move with the text above them. He should delete the empty lines and insert a page break, which always starts a new page."},
      {t:"Nothing changes, because the app remembers where the heading should be", why:"The app only sees 14 empty paragraphs. It has no idea they were meant to start a page."},
      {t:"The heading stays put, but the new paragraph is hidden", why:"Text isn’t hidden; it flows. Everything after the new paragraph moves down."},
      {t:"He should add a 15th empty line to fix it", why:"That fixes it only until the next edit. The reliable fix is a page break (or a heading style set to start on a new page)."}
    ]},
    {id:"t1u8-l2-x8", after:2, type:"explain", q:"Explain why pressing Enter several times to push a heading onto the next page causes problems, and what to do instead.", size:"2–3 sentences", hint:"What happens to the text when someone adds a sentence higher up?", model:"Text in a word processor flows: add or remove a line above, and everything below moves. Empty paragraphs only push the heading to the top of the next page for the text as it is now. As soon as someone edits above, the heading ends up in the middle of a page, or a blank page appears. Screen readers also announce the empty lines. Instead, insert a page break (for example Ctrl + Enter), or set the heading style to always start on a new page.", points:["Says text flows when content above changes", "Says the heading ends up in the wrong place after an edit", "Suggests a page break or a heading style that starts a new page", "Mentions that empty paragraphs also confuse screen readers"]},
    {id:"t1u8-l2-x9", after:3, type:"mcq", q:"Kofi typed “Page 1” into the footer of his 6-page report. What will readers see?", options:[
      {t:"“Page 1” at the bottom of every page", ok:true, why:"A footer repeats on every page, and typed text never changes. A page-number field would fill in 1, 2, 3 and so on by itself."},
      {t:"Page 1, Page 2 and so on, because the app counts for him", why:"The app only counts when you insert a page-number field. Typed text stays exactly as typed."},
      {t:"“Page 1” on the first page only", why:"Footers repeat on every page (unless you choose a different first page), so the same words appear on all six."},
      {t:"Nothing, because footers don’t print", why:"Footers print like the rest of the page. That’s what makes them useful."}
    ]}
   ],
   apply:{intro:"Set up the pages of your practice document or a real document (a report, a newsletter, a form).", tasks:[
     {t:"Set the paper size, orientation and margins (works on a phone for size and orientation, about 10 minutes)", app:{
       google:["**Phone:** tap **⋮** → **Page setup**. Set **Paper size** and **Orientation**. Margins may only be available on a computer.","**Computer:** choose **File → Page setup**. At the top, make sure **Pages** is selected (not Pageless).","Set **Orientation**, **Paper size** and **Margins**, then click **OK**.","Optional: click **Set as default** first, so new documents use the same settings."],
       ms:["Go to **Layout → Size** and choose **A4** or **Letter** (whichever you’d print on).","Go to **Layout → Orientation** and choose **Portrait**.","Go to **Layout → Margins** and pick a preset, or **Custom Margins** to type exact values."],
       libre:["Choose **Format → Page Style** and open the **Page** tab.","Under **Paper format**, choose **A4** or **Letter** and an **Orientation**.","Set the **Margins** (left, right, top, bottom) and click **OK**."],
       apple:["Click the **Document** button in the toolbar, then the **Document** tab in the sidebar.","Choose a paper size from the pop-up menu and click an orientation under **Page Orientation**.","Under **Document Margins**, set Top, Bottom, Left and Right."]
     }},
     {t:"Replace empty lines with a page break (works on a phone, about 10 minutes)", app:{
       google:["Find a place where empty lines push text onto a new page. On a computer, **View → Show non-printing characters** shows them.","Delete the empty lines.","Put the cursor at the start of the heading that should begin the new page. **Phone:** **+** → **Page break**. **Computer:** **Insert → Break → Page break**.","Add a sentence above it and check the heading still starts a new page."],
       ms:["Turn on **Home → ¶** to see the empty lines, and delete them.","Click at the start of the heading and choose **Insert → Page Break** ([[kbd:Ctrl]] + [[kbd:Enter]]).","Add a sentence above it and check the heading still starts a new page."],
       libre:["Turn on **View → Formatting Marks** and delete the empty lines.","Click at the start of the heading and choose **Insert → Page Break** ([[kbd:Ctrl]] + [[kbd:Enter]]).","Add a sentence above it and check the heading still starts a new page."],
       apple:["Choose **View → Show Invisibles** and delete the empty lines.","Click at the start of the heading and choose **Insert → Page Break**.","Add a sentence above it and check the heading still starts a new page."]
     }},
     {t:"Add a footer with automatic page numbers (works on a phone in most versions, about 10 minutes)", app:{
       google:["Make sure the document uses **Pages**, not Pageless.","**Phone:** turn on **Print layout**, then **+** → **Page number**. **Computer:** **Insert → Page elements → Page number** and pick a position.","Optional (computer): click in the header or footer and check **Different first page**."],
       ms:["Choose **Insert → Page Number** and pick a position at the bottom of the page.","In the desktop app, double-click the footer to edit it, and check **Different First Page** on the **Header & Footer** tab if your first page is a cover.","Double-click the main text to leave the footer."],
       libre:["Choose **Insert → Page Number**.","Set **Position** to **Bottom of page (Footer)**, choose an alignment, and check **Include page total** if you want “Page 3 of 8”.","Click **OK**."],
       apple:["Click the **Document** button in the toolbar, then the **Document** tab, and check **Footer**.","Move the pointer over the bottom of a page until the footer fields appear, click one, then click **Insert Page Number** and choose a style.","Check the number changes from page to page."]
     }}
   ], proof:"A document with the paper size you actually print on, a page break that holds when text above it changes, and page numbers that change from page to page."},
   read:[
     {book:"wss", where:"Section 3.2 “Formatting Document Layout in Microsoft Word” (page size, margins, orientation and breaks)"},
     {book:"wss", where:"Section 3.7 “Formatting Layout and Content in Google Docs” (page setup in Docs)", note:"Written before Google added pageless documents and moved headers, footers and page numbers into Insert → Page elements."}
   ]
  },
  /* ===================== LESSON 4 · Sections, columns and tab stops (new id l7) ===================== */
  {id:"t1u8-l7", title:"Tab stops, sections and columns", minutes:80,
   hook:{q:"Mei lines up the prices on her bakery price list with spaces. It looks perfect on her laptop. What will her business partner see on a phone?", options:["Exactly the same, because spaces are spaces","Prices in different places on each line","No prices at all","A blank page"], answer:1, reveal:"**Prices in different places.** In most fonts each letter has its own width, and so does a space. A line-up made with spaces only works in one font, at one size, on one screen. This lesson shows the tools that keep things lined up anywhere: tab stops, tables and columns. It also shows sections, for when one part of a document needs different page settings."},
   goals:[
     "Explain why spaces and repeated tabs break layout",
     "Set a tab stop to line up a short list",
     "Use section breaks to give part of a document its own page settings, such as one landscape page",
     "Choose between tab stops, tables and columns"
   ],
   learn:[
    {h:"Why spaces can’t line things up", body:[
      {lead:"Most of what goes wrong with layout comes from one fact: letters have different widths."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice: four Your turn tasks, the Try questions, the check questions and the Apply tasks. Two of the Your turn tasks need a computer.",
      "Most [[font|fonts]] are **proportional**: an “i” is narrower than an “m”, and the width of a space depends on the font and size. So when you line things up with spaces, they only line up for that exact font, size and screen. Change any of them, or open the file in a different app, and the columns drift.",
      {h:"Your turn 1 · works on a phone · about 3 minutes"},
      "At the end of your practice document, type two lines. The first is ten small i’s and a bar: **iiiiiiiiii|**. The second is ten capital M’s and a bar: **MMMMMMMMMM|**. (The bar | is on the symbols page of most phone keyboards. If you can’t find it, use a period.) Each line has 11 characters. If your keyboard turns the first i into a capital I, change it back.",
      "**Expected result:** the second bar is far to the right of the first, although both lines have the same number of characters. That is why typed spaces never line up reliably. Delete the two lines when you’ve seen it."
    ]},
    {h:"Tab stops: one tab, one fixed position", body:[
      "Pressing the **Tab** key moves the text to the next **tab stop**. A [[tab-stop|tab stop]] is a fixed position across the page. Apps put default stops every 1.25 cm or half inch or so. Pressing Tab several times is better than spaces, but still fragile: one longer word pushes the text past a stop, and the line-up breaks.",
      "The reliable way is **one tab per line, plus one tab stop that you set yourself**. On a computer, you set tab stops on the **ruler**: the scale along the top of the page, marked in centimeters or inches. A stop can be **left**, **center** or **right** aligned. A **right** tab stop at the right margin lines up prices along their right edge. Some apps add a **dot leader**, a row of dots leading the eye across: “Sourdough ........ 4.50”.",
      {table:[
        ["App","Set a right tab stop"],
        ["Google Docs (computer)","Turn on **View → Show ruler**. Click the ruler where you want the stop and choose **Add right tab-stop**. There is no dot-leader option here (at the time of writing), so use Word or LibreOffice if you need the dots. A two-column table also lines prices up, without dots"],
        ["Word","**Home → Paragraph settings → Tabs**: type a position, choose **Right** and a leader, click **Set**"],
        ["LibreOffice Writer","**Format → Paragraph → Tabs**: type a position, choose **Right** and a **Fill character**, click **New**"],
        ["Pages (Mac)","**Format** sidebar → **Layout** → **Tabs**: click **+**, then set the alignment to **Right**"]
      ]},
      "The phone apps can’t set tab stops, and most phone keyboards have no Tab key. On a phone, use a table instead (Lesson 5).",
      {ex:"Mei’s bakery price list uses spaces between each item and its price. Her business partner opens it on a phone with a different font, and every price is in a different place.\n\nFix: select the list, set one right tab stop at the right margin, and put exactly one tab between each item and its price. Now every price lines up on any device.", label:"Worked example: a price list that stays lined up"},
      {h:"Your turn 2 · needs a computer · about 8 minutes"},
      "Open your practice document at docs.google.com and turn on **View → Show ruler**. Click at the end of the heading **Fees** and press Enter. Type **Full plot**, press Tab, type **40**, press Enter. Type **Half plot**, press Tab, type **25**. Select both lines. Click the ruler near its right end and choose **Add right tab-stop**.",
      "**Expected result:** **40** and **25** jump to the right and line up along their right edges, under each other. A small blue marker appears on the ruler. Drag the marker left and both numbers move together, because they share one stop.",
      "**Phone only?** The phone app can’t set tab stops. Read the steps now and try them next time you’re at a computer. On a phone, a two-column table lines prices up instead (Lesson 5 shows tables)."
    ]},
    {h:"Sections: different rules for different parts", body:[
      "Some page settings apply to a whole **section** of a document. Most documents have just one section. A [[section-break|section break]] starts a new one, so that part can have different settings: a different orientation, different margins, a different header or footer, a different number of columns, or page numbers that start again or use a different style. For example, a report’s introduction can be numbered i, ii, iii and the main text 1, 2, 3, because each part is its own section.",
      {fig:'<svg viewBox="0 0 340 196"><rect class="d-panel" x="10" y="30" width="80" height="110" rx="3" stroke-width="2"/><rect class="d-softf" x="20" y="44" width="60" height="5" rx="2"/><rect class="d-softf" x="20" y="56" width="60" height="5" rx="2"/><rect class="d-softf" x="20" y="68" width="48" height="5" rx="2"/><rect class="d-softf" x="20" y="86" width="60" height="5" rx="2"/><rect class="d-softf" x="20" y="98" width="60" height="5" rx="2"/><rect class="d-lup" x="115" y="45" width="110" height="80" rx="3" stroke-width="2"/><rect class="d-panel" x="124" y="56" width="92" height="58" stroke-width="1"/><path class="d-ink" d="M124,70 L216,70 M124,84 L216,84 M124,98 L216,98 M147,56 L147,114 M170,56 L170,114 M193,56 L193,114" stroke-width="1"/><rect class="d-panel" x="250" y="30" width="80" height="110" rx="3" stroke-width="2"/><rect class="d-softf" x="260" y="44" width="60" height="5" rx="2"/><rect class="d-softf" x="260" y="56" width="60" height="5" rx="2"/><rect class="d-softf" x="260" y="68" width="48" height="5" rx="2"/><rect class="d-softf" x="260" y="86" width="60" height="5" rx="2"/><path class="d-rose" d="M102,30 L102,140 M237,30 L237,140" stroke-width="2" stroke-dasharray="5 4" fill="none"/><text class="s" x="102" y="22" text-anchor="middle">break</text><text class="s" x="237" y="22" text-anchor="middle">break</text><text x="50" y="164" text-anchor="middle">Section 1</text><text class="s" x="50" y="182" text-anchor="middle">portrait</text><text x="170" y="164" text-anchor="middle">Section 2</text><text class="s" x="170" y="182" text-anchor="middle">landscape table</text><text x="290" y="164" text-anchor="middle">Section 3</text><text class="s" x="290" y="182" text-anchor="middle">portrait</text></svg>', alt:"Three pages in a row. Section 1 is a portrait page of text. A dashed line labeled break separates it from Section 2, a landscape page holding a wide table. Another dashed break separates that from Section 3, a portrait page of text again.", cap:"Two section breaks put one landscape page between portrait pages."},
      "There are two main kinds of section break. **Next page** starts the new section on a new page, for a landscape page or a chapter with its own footer. **Continuous** starts it on the same page, for example to switch from one column to two halfway down a page.",
      {table:[
        ["App","Section breaks"],
        ["Google Docs (computer)","**Insert → Break → Section break (next page)** or **(continuous)**. **View → Show section breaks** shows them. Not in pageless format or the phone app"],
        ["Word (desktop)","**Layout → Breaks → Next Page** or **Continuous**. Word for the web can’t insert section breaks"],
        ["LibreOffice Writer","Uses **page styles** instead: **Insert → More Breaks → Manual Break**, choose **Page break** and a page style such as **Landscape**"],
        ["Pages (Mac)","**Insert → Section Break**. But Pages allows only one orientation per document"]
      ]},
      {ex:"Lucía’s volunteer report is portrait, but one page holds a wide table of shift times.\n1. She clicks just before the table and inserts a next-page section break.\n2. She clicks just after the table and inserts another one.\n3. She clicks inside the middle section and sets its orientation to landscape, for this section only.\nOnly that page turns sideways.", label:"Worked example: one landscape page"},
      {warn:"In Word, a new section’s header and footer start out **linked to the previous section** (“Link to Previous”), so editing one edits both. Turn the link off in the new section first if you want it to be different."},
      {h:"Your turn 3 · needs a computer · about 10 minutes"},
      "Open your practice document at docs.google.com. Click at the start of **Watering** and choose **Insert → Break → Section break (next page)**. Click at the start of **Tools** and insert another one. Click inside **Watering** and choose **Format → Page orientation**. Set **Apply to** to **This section**, choose **Landscape** and click **OK**.",
      "**Expected result:** the Watering page turns sideways, and the pages before and after it stay portrait. If the menu has no **Page orientation**, use **File → Page setup**, which has the same **Apply to** choice. Undo afterwards if you prefer your document all portrait.",
      "**Phone only?** The phone app can only turn the whole document sideways, not one section. Read the steps and the expected result now, and do the task next time you’re at a computer (a library computer is fine)."
    ]},
    {h:"Columns, and choosing the right tool", body:[
      "**Columns** make text flow down one column and continue at the top of the next, like a newsletter. Choose **Format → Columns** in Google Docs (computer) and LibreOffice, **Layout → Columns** in Word, and the **Format** sidebar → **Layout** → **Columns** in Pages. A **column break** moves the next text to the top of the next column. To use columns for only part of a page, put that part in its own section with continuous section breaks.",
      {table:[
        ["You want…","Use"],
        ["A short list with prices lined up at the right","One tab per line and a right tab stop"],
        ["Rows and columns of information","A table (Lesson 5)"],
        ["Text that flows from one column into the next","Columns"],
        ["The first line of each paragraph pushed in","A first-line indent (Lesson 2)"],
        ["One landscape page, or different footers in one part","A section break"]
      ]},
      {h:"Your turn 4 · works on a phone · about 5 minutes"},
      "Plan the breaks for Hana’s 8-page club report, on paper or in a notes app. Page 1 is a cover. Pages 2 to 5 are text. Page 6 holds one very wide table. Pages 7 and 8 are text again. Every page except the cover should show a page number. Where do section breaks go, and which kind?",
      {h:"Answer to Your turn 4"},
      {table:[
        ["Where","What and why"],
        ["Before page 6 and before page 7","**Next page** section breaks, so page 6 can be landscape and the pages after it go back to portrait"],
        ["The cover","Usually no section break: the **Different first page** setting hides its number"],
        ["Between text pages","No section breaks needed; text flows, and page breaks only where a new chapter must start a page"]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If it looks lined up on my screen, it is lined up.”** With spaces, it’s only lined up for your font, size and app.",
        "**“More tabs fix it.”** One tab and one tab stop fix it. A chain of tabs breaks as soon as a word gets longer.",
        "**“Landscape is for the whole document or nothing.”** A section break (or, in LibreOffice, a page style) lets one page turn sideways.",
        "**“A section break and a page break are the same.”** A page break only starts a new page. A section break can change the page settings, and the continuous kind doesn’t start a new page at all."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l2-x7", after:0, type:"mcq", q:"Fatima lined up a list of names and phone numbers using spaces. On her screen it’s perfect, but her colleague sees jagged columns. What’s the root cause?", options:[
      {t:"Spaces have different widths in different fonts and sizes", ok:true, why:"That’s why the line-up only holds on her setup. In proportional fonts each character, including a space, has its own width. A different font, size or app changes every line differently."},
      {t:"Her colleague’s screen is broken", why:"The screen is fine. The document only appeared lined up in one exact font and size."},
      {t:"Phone numbers can’t be lined up neatly in a word processor at all", why:"They can: with a table, or a single tab and a tab stop."},
      {t:"She didn’t type enough spaces", why:"More spaces can’t fix it; the widths still differ between fonts."}
    ]},
    {id:"t1u8-l2-x3", after:2, type:"sort", q:"Which break does each situation need?", buckets:["Page break","Section break"], items:[
      {t:"Each chapter of a novel should start on a new page", b:0, why:"Only “new page” is needed; all chapters share the same page settings. (Even simpler: set Heading 1 to start on a new page.)"},
      {t:"One page with a wide table must be landscape in a portrait report", b:1, why:"Orientation is a section setting, so the landscape page needs its own section."},
      {t:"The appendix should start on a new page", b:0, why:"Same settings, new page: a page break is enough."},
      {t:"The introduction is numbered i, ii, iii and the main text 1, 2, 3", b:1, why:"Restarting and changing the number style needs a new section."},
      {t:"Halfway down page 2, the text switches from one column to two", b:1, why:"Columns are a section setting. A continuous section break changes them without starting a new page."},
      {t:"A cover letter and the form that follows should be on separate pages", b:0, why:"Nothing about the page setup changes, so a page break does it."}
    ]},
    {id:"t1u8-l2-x6", after:2, type:"order", q:"Put the steps for making one landscape page in a portrait document (Google Docs or desktop Word) in order.", items:[
      {t:"Click just before the wide table", why:"The new section must start where the landscape page begins."},
      {t:"Insert a next-page section break", why:"This starts a new section (and page) for the table."},
      {t:"Click just after the table and insert another next-page section break", why:"This ends the landscape section, so the pages after it can go back to portrait."},
      {t:"Click inside the table’s section and set its orientation to landscape (applying it to this section only)", why:"Orientation is a section setting, so only the middle section turns sideways."},
      {t:"Check the pages before and after are still portrait, and check headers and page numbers", why:"Check your work. In Word, linked headers and footers may need attention in the new sections."}
    ]},
    {id:"t1u8-l2-x4", after:3, type:"match", q:"Match each layout need to the right tool.", pairs:[
      ["Prices lined up at the right edge with dots leading to them","A right tab stop with dot leaders","One tab per line jumps to the fixed stop, so every price lines up whatever the font."],
      ["“Page 3 of 8” at the bottom of every page","A page-number field in the footer","The field fills in the right number on each page and updates as pages change."],
      ["A newsletter where text flows from one column into the next","Columns","Columns let text flow down one column and continue in the next, unlike a table."],
      ["Opening hours and prices for 12 items, in rows and columns","A table","Information in rows and columns belongs in a table, with a header row."],
      ["The first line of each paragraph pushed in a little","A paragraph first-line indent","An indent is part of the paragraph format, so it stays right in any font, unlike typed spaces."]
    ]}
   ],
   apply:{intro:"Use your practice document or a real one. Section breaks and tab stops need a computer. **Phone only?** Read the steps now and do them next time you’re at a computer, such as a library computer.", tasks:[
     {t:"Line up a short price list with one right tab stop (needs a computer, about 10 minutes)", app:{
       google:["Turn on **View → Show ruler**.","Type each item, then one tab, then its price. Select all the lines.","Click the ruler near the right margin and choose **Add right tab-stop**.","Check that the prices line up. Google Docs can’t add dot leaders; if you need them, do this task in Word or LibreOffice."],
       ms:["Type each item, then one tab, then its price. Select all the lines.","Choose **Home → Paragraph settings → Tabs**. Type a position near the right margin, choose **Right**, pick leader **2** (dots) and click **Set**, then **OK**.","Check that the prices line up with dots before them."],
       libre:["Type each item, then one tab, then its price. Select all the lines.","Choose **Format → Paragraph → Tabs**. Type a position, choose **Right**, choose a **Fill character** (dots), click **New**, then **OK**.","Check that the prices line up."],
       apple:["Type each item, then one tab, then its price. Select all the lines.","In the **Format** sidebar, open **Layout**, then **Tabs**. Click **+** and change the new stop’s alignment to **Right**.","Drag the stop on the ruler if needed, and check the prices line up."]
     }},
     {t:"Make one page landscape without changing the others (needs a computer, about 15 minutes)", appNote:"Apple’s Pages guide says a document can have only one page orientation, so Pages can’t mix portrait and landscape pages. Try this task in Google Docs or LibreOffice (both free), or make the wide table narrower instead.", app:{
       google:["Make sure the document uses **Pages**, not Pageless (**File → Page setup**).","Click before the page’s content and choose **Insert → Break → Section break (next page)**. Click after it and do the same.","Click inside the middle section and choose **Format → Page orientation** (or **File → Page setup**), set **Apply to** to **This section**, choose **Landscape** and click **OK**.","Optional: **View → Show section breaks** to see the breaks."],
       ms:["This needs **desktop** Word: Word for the web can’t insert section breaks.","Click before the page’s content and choose **Layout → Breaks → Next Page**. Click after it and do the same.","Click inside the middle section and choose **Layout → Orientation → Landscape**.","Check the pages before and after are still portrait."],
       libre:["Click at the start of the content that should be landscape.","Choose **Insert → More Breaks → Manual Break**, select **Page break**, set **Page style** to **Landscape**, and click **OK**.","Click at the start of the content after it, insert another manual page break, and set **Page style** back to **Default Page Style**.","Check that only the middle pages are landscape."]
     }}
   ], proof:"A short list lined up with one tab stop, and (in an app that supports it) one landscape page between portrait pages."},
   read:[
     {book:"wss", where:"Section 3.2 “Formatting Document Layout in Microsoft Word” (section breaks, columns and tabs)"},
     {book:"wss", where:"Section 3.7 “Formatting Layout and Content in Google Docs” (section breaks and columns in Docs)"}
   ]
  },
  /* ===================== LESSON 5 · Lists and tables (id l3) ===================== */
  {id:"t1u8-l3", title:"Lists and tables", minutes:75,
   hook:{q:"Priya typed “1.”, “2.”, “3.” in front of ten instructions. She now needs a new step between 4 and 5. What happens to the numbers after it?", options:["They renumber themselves","Nothing: she has to change six numbers by hand","They all turn into bullets","The new step gets the number 4.5"], answer:1, reveal:"**Nothing.** Typed numbers are just characters, so she fixes six of them by hand, and mistakes slip in. A list made with the app’s list button renumbers itself. This lesson covers real lists, and tables that hold information in rows and columns."},
   goals:[
     "Make real bulleted and numbered lists, with sub-items, instead of typed hyphens and numbers",
     "Choose numbers or bullets for a list",
     "Build a table for information, and mark its header row",
     "Explain why tables shouldn’t be used just to place things side by side"
   ],
   learn:[
    {h:"Real lists, not typed ones", body:[
      {lead:"A list typed with hyphens looks like a list. A list made with the list button **is** one, and the difference shows the moment the list changes."},
      "**Time for this lesson:** about 12 minutes of reading and about 60 minutes of practice: four Your turn tasks (three work on a phone), the Try questions, the check questions and the Apply tasks.",
      "Typing “- ” or “1. ” at the start of lines makes text that only looks like a list. The app’s **bulleted list** and **numbered list** buttons make paragraphs that the app knows are list items. That brings real advantages:",
      {list:[
        "**Numbers renumber themselves.** Insert a new step 3 and the old 3 becomes 4.",
        "**Indents are consistent**, and long items wrap neatly under the text, not under the number.",
        "**Levels are easy.** A **sub-item** is an item that belongs under another one, pushed in a little further. On a computer, press [[kbd:Tab]] at the start of an item to make it a sub-item, and [[kbd:Shift]] + [[kbd:Tab]] to move it back.",
        "**Screen readers announce it**, for example “list, 5 items”, so listeners know how much is coming."
      ]},
      "Use **numbers** when order or count matters: steps, rankings, instructions people will refer to (“see step 4”). Use **bullets** when it doesn’t: things to bring, features, reminders.",
      {tip:"Most word processors turn “1. ” or “* ” at the start of a line into a real list by themselves. If you didn’t want that, undo right away and it becomes plain text again."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In your practice document, tap at the end of the sentence under **Watering** and press Enter. Type three lines, pressing Enter after the first two: **Check the rain barrels**, **Fill a watering can**, **Water the roots, not the leaves**. Select all three. Tap **A** (Format) → **Paragraph** and tap the numbered list button (it shows 1, 2, 3). Then tap at the end of line 1, press Enter and type **Lift the barrel lid**.",
      "**Expected result:** the new line becomes step **2**, and the old steps 2 and 3 become **3** and **4** by themselves.",
      {h:"Your turn 2 · works on a phone · about 3 minutes"},
      "Tap at the end of step 3 (“Fill a watering can”), press Enter and type **Use rainwater when you can**. With the cursor in that new line, tap **A** → **Paragraph** and tap the increase-indent button (an arrow pointing right).",
      "**Expected result:** the line moves in under step 3 and gets its own marker, often **a.** instead of a number. Step 4 keeps its number. You made a sub-item."
    ]},
    {h:"Tables are for information in rows and columns", body:[
      "A table is the right tool when you have **data**: several things that share the same details. Each **row** is one thing (a person, a product, a shift). Each **column** is one detail (name, price, time). Each box where a row and a column meet is a **cell**. The first row, the **header row**, names the columns.",
      {table:[
        ["Plot","Gardener","Size (m²)"],
        ["A1","Kenji","12"],
        ["A2","Amara","8"],
        ["B1","Tomás","12"]
      ]},
      {fig:'<svg viewBox="0 0 340 218"><rect class="d-lup" x="20" y="20" width="300" height="40" stroke-width="2"/><rect class="d-panel" x="20" y="60" width="300" height="120" stroke-width="2"/><path class="d-ink" d="M20,60 L320,60 M20,100 L320,100 M20,140 L320,140 M90,20 L90,180 M210,20 L210,180" stroke-width="1.5" fill="none"/><text x="55" y="45" text-anchor="middle">Plot</text><text x="150" y="45" text-anchor="middle">Gardener</text><text x="265" y="45" text-anchor="middle">Size (m²)</text><text x="55" y="85" text-anchor="middle">A1</text><text x="150" y="85" text-anchor="middle">Kenji</text><text x="265" y="85" text-anchor="middle">12</text><text x="55" y="125" text-anchor="middle">A2</text><text x="150" y="125" text-anchor="middle">Amara</text><text x="265" y="125" text-anchor="middle">8</text><text x="55" y="165" text-anchor="middle">B1</text><text x="150" y="165" text-anchor="middle">Tomás</text><text x="265" y="165" text-anchor="middle">12</text><text class="s" x="170" y="202" text-anchor="middle">Top row (shaded): the header row. Each later row: one plot.</text></svg>', alt:"The plot table drawn as a grid of 3 columns and 4 rows. The shaded top row is the header row: Plot, Gardener, Size (m²). The rows below are A1, Kenji, 12; A2, Amara, 8; and B1, Tomás, 12.", cap:"The same table as a grid. Each column holds one detail all the way down."},
      "Mark the header row as a header in your app; bold alone isn’t enough. Then a screen reader can say “Gardener: Amara” as someone moves through the cells. A long table can also **repeat the header row** at the top of every page.",
      {table:[
        ["App","Mark the header row"],
        ["Google Docs (computer)","Right-click the table → **Table properties**, or **Format → Table → Table options** (the name depends on the version). Then pin **1** header row (**Pin header row** or **Pin header row(s)**)"],
        ["Word","Click in the table. On the **Table Design** tab, check **Header Row**. To repeat it on each page, select the row and use the second **Layout** tab (next to Table Design) → **Repeat Header Rows**"],
        ["LibreOffice Writer","When you insert the table (**Table → Insert Table**), check **Heading** and **Repeat heading rows on new pages**"],
        ["Pages (Mac)","Select the table, then **Format → Table → Headers & Footer**"]
      ]},
      "Keep data tables **simple**: one header row, no merged or split cells, and no empty rows or columns used to add space. People who move through a table cell by cell get lost in them.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "In your practice document, tap at the end of the sentence under **Getting a plot** and press Enter. Tap **+** (Insert) → **Table**. Choose **3** columns and **4** rows and tap **Insert table** (or OK). Type the plot table from this lesson into it, one cell at a time, moving left to right:\n**Row 1:** Plot, Gardener, Size (m²)\n**Row 2:** A1, Kenji, 12\n**Row 3:** A2, Amara, 8\n**Row 4:** B1, Tomás, 12\n(To type ², use **m2** if your keyboard has no small 2.)",
      "**Expected result:** a grid of 12 cells, with a header row and three rows of data. Each column holds the same kind of detail all the way down."
    ]},
    {h:"Don’t use tables just to place things side by side", body:[
      "People often use a table to put a photo next to a paragraph, or to make a two-column résumé. That is a **layout table**, and it causes trouble. Google’s accessibility advice says: “Use tables to present data, not to change the visual layout of the page.”",
      {list:[
        "**Screen readers** read a table cell by cell, row by row, so a layout table is often read in the wrong order.",
        "**Phones** don’t reflow tables the way they reflow paragraphs. A wide table forces readers to scroll sideways.",
        "**Editing** a layout table is hard: add a line in one cell and the whole row grows."
      ]},
      "For layout, use columns (Lesson 4) or a picture placed with text wrapping (Lesson 6).",
      {h:"Your turn 4 · needs a computer · about 5 minutes"},
      "Open your practice document at docs.google.com. Right-click your plot table and choose **Table properties**. (If you don’t see it, click in the table and choose **Format → Table → Table options**. The name depends on the version.) Find **Pin header row** (or **Pin header row(s)**), pin **1** row, and close the panel or click **Okay**.",
      "**Expected result:** nothing seems to change on screen, because the table fits on one page. But the app now knows the first row names the columns. If the table ever grows across a page break, that row repeats at the top of the next page.",
      "**Phone only?** Your header row still names the columns. Pin it next time you’re at a computer; until then, nothing else in this unit depends on it."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Hyphens at the start of lines make a list.”** They make lines that look like one. Real lists renumber, indent and get announced properly.",
        "**“Tables are the easiest way to lay out a page.”** They’re easy to make and hard for screen readers, phones and editors. Use them for data.",
        "**“Bold is enough for a header row.”** Mark it as a header row so screen readers and page breaks treat it properly.",
        "**“Every list should be numbered.”** Numbers suggest an order. Use bullets when there isn’t one."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l3-x2", after:0, type:"mcq", q:"Priya typed her 10 instructions as “1.”, “2.”, “3.”… by hand. She needs to add a new step between 4 and 5. What’s the main advantage of converting the steps to a real numbered list first?", options:[
      {t:"The steps renumber themselves automatically", ok:true, why:"A real list numbers itself, so inserting a step updates everything after it, with consistent indents. Typed numbers must be fixed by hand. Screen readers also announce it as a list."},
      {t:"It makes the numbers bigger", why:"Size has nothing to do with it; the list feature is about structure and automatic numbering."},
      {t:"It stops anyone from changing the steps by mistake", why:"Lists don’t lock anything. They just make editing safer."},
      {t:"Typed numbers are invisible to printers", why:"Typed numbers print fine. The problem is keeping them right when the list changes."}
    ]},
    {id:"t1u8-l3-x9", after:0, type:"match", q:"Match each need to the list tool that fits.", pairs:[
      ["Steps that people will refer to as “step 4”","A numbered list","Numbers show order and let people refer to one step."],
      ["Things to bring to a picnic, in any order","A bulleted list","No order matters, so bullets fit."],
      ["A detail that belongs under one item","A sub-item (increase the indent)","A sub-item is pushed in under its item and gets its own marker."],
      ["You typed “1. ” and didn’t want a list","Undo right after it turns into a list","Undo straight away turns the automatic list back into plain text."]
    ]},
    {id:"t1u8-l3-x10", after:1, type:"number", q:"Fatima’s table lists 12 volunteers. It has a header row and four columns: name, phone, day and time. How many cells does the table have?", answer:52, tol:0, unit:"cells", why:"There are 12 data rows plus 1 header row, so 13 rows. 13 rows × 4 columns = 52 cells.", wrongs:[
      {v:48, tol:0, why:"That’s 12 × 4: the data rows only. Add the header row: 13 × 4 = 52."},
      {v:16, tol:0, why:"That adds 12 and 4. A table has rows × columns cells: 13 × 4 = 52."},
      {v:17, tol:0, why:"That adds 13 and 4. Multiply rows by columns instead: 13 × 4 = 52."}
    ], hint2:"Count the rows first, including the header row, then multiply by the columns."},
    {id:"t1u8-l3-x1", after:2, type:"sort", q:"Should each of these be a table?", buckets:["Yes, a table (data)","No, use something else"], items:[
      {t:"Twelve volunteers with their phone number, shift day and shift time", b:0, why:"Each row is a volunteer and each column a detail: classic data. Give it a header row."},
      {t:"A photo on the left and a paragraph about it on the right", b:1, why:"That’s layout. Use image wrapping (or columns) instead, so the reading order stays right."},
      {t:"A price list of 30 items with size and price", b:0, why:"Items sharing the same details (name, size, price) are data. A table, or tab stops for a simple two-column list."},
      {t:"A two-column résumé with skills down the left side", b:1, why:"That’s visual layout. Screen readers and job-application systems can read table-based résumés out of order. Use headings and lists, or real columns."},
      {t:"A newsletter with text flowing between two columns", b:1, why:"Text that flows from one column to the next needs columns. Table cells don’t flow into each other."},
      {t:"Monthly rainfall for each of four garden plots", b:0, why:"Rows (plots) and columns (months) of numbers: data, with a header row."}
    ]}
   ],
   apply:{intro:"Add a real list and a data table to your practice document or a real document, and make both work for everyone.", tasks:[
     {t:"Make a real list with a sub-item (works on a phone, about 10 minutes)", app:{
       google:["**Phone:** select some lines, tap **A** → **Paragraph** and tap the bulleted or numbered list button. Use the indent buttons to make a sub-item.","**Computer:** select some lines and press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:8]] for bullets or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:7]] for numbers ([[kbd:Cmd]] instead of Ctrl on a Mac). Press [[kbd:Tab]] to make a sub-item.","Add an item in the middle and check the numbers update."],
       ms:["Type four or five items, select them, and click **Home → Bullets** (or **Numbering**).","Press [[kbd:Tab]] at the start of one item to make it a sub-item.","Add an item in the middle and check the numbers update."],
       libre:["Select some lines and choose **Format → Bullets and Numbering**, or click the bullet or numbering button on the toolbar.","Press [[kbd:Tab]] to make an item a sub-item.","Add an item in the middle and check the numbers update."],
       apple:["Select some lines, click **Format** in the toolbar, click **Text**, then choose from the **Bullets & Lists** menu.","Press [[kbd:Tab]] to make an item a sub-item.","Add an item in the middle and check the numbers update."]
     }},
     {t:"Make a data table with a marked header row (phone for the table, computer for the header row; about 15 minutes)", app:{
       google:["**Phone:** tap **+** → **Table**, choose columns and rows, and type column names in the top row.","**Computer:** right-click the table → **Table properties**, or choose **Format → Table → Table options** (the name depends on the version), and pin 1 header row."],
       ms:["Choose **Insert → Table** and drag over the grid to make a small table (for example 3 columns × 4 rows). Type column names in the top row.","With the cursor in the table, open **Table Design** and make sure **Header Row** is checked.","Desktop only: select the top row, open the second **Layout** tab (next to Table Design) and choose **Repeat Header Rows**."],
       libre:["Choose **Table → Insert Table**, set columns and rows, check **Heading** and **Repeat heading rows on new pages**, and click **Insert**.","Type column names in the heading row."],
       apple:["Click the **Table** button in the toolbar and choose a table. Type column names in the top row.","Select the table, click **Format → Table**, and use **Headers & Footer** to set one header row."]
     }}
   ], proof:"A real list that renumbers itself, with a sub-item, and a data table whose header row is marked as a header."},
   read:[
     {book:"wss", where:"Section 4.2 “Working with Graphics and Text Tools in Microsoft Word”: “Tables”"},
     {book:"wss", where:"Section 4.5 “Working with Graphics and Text Tools in Google Docs” (tables)", note:"Google Docs table menus may have moved since the book was written in 2023."}
   ]
  },
  /* ===================== LESSON 6 · Pictures (new id l8) ===================== */
  {id:"t1u8-l8", title:"Pictures: placement, captions and alt text", minutes:75,
   hook:{q:"Some apps can now write a description of your pictures automatically, using AI, for people who can’t see them. How should you treat it?", options:["Trust it: the AI can see the picture","As a draft to check, because it can’t know why you included the picture","Delete it: pictures don’t need descriptions","Move it into the caption instead"], answer:1, reveal:"**As a draft to check.** An automatic description may be vague or simply wrong, and it can’t know what the picture is for in your document. Good alt text gives that meaning in a sentence or two. This lesson covers it, along with where a picture goes on the page and the caption under it."},
   goals:[
     "Place a picture so it stays with its text, and know why pictures sometimes jump",
     "Add a caption to a picture",
     "Write alt text that says what a picture means, and handle decorative pictures"
   ],
   learn:[
    {h:"Placing a picture", body:[
      {lead:"When you insert a picture, the app has to decide how it relates to the text around it."},
      "**Time for this lesson:** about 12 minutes of reading and about 60 minutes of practice: four Your turn tasks (three work on a phone), the Try questions, the check questions and the Apply tasks.",
      "How a picture and the text around it share the page is called [[text-wrapping|text wrapping]]. The names differ, but every app offers the same basic choices.",
      {table:[
        ["Choice","Google Docs name","Word name","What happens"],
        ["In line","In line","In Line with Text","The picture is part of a line of text, like a very big letter, and moves with it"],
        ["Wrap around","Wrap text","Square, Tight","Text flows around the sides of the picture"],
        ["Above and below","Break text","Top and Bottom","Text stops above the picture and continues below it"],
        ["Behind or in front","Behind text, In front of text","Behind Text, In Front of Text","The picture overlaps the text, like a watermark or a sticker"]
      ]},
      {fig:'<svg viewBox="0 0 340 380"><rect class="d-panel" x="10" y="10" width="90" height="110" rx="3" stroke-width="2"/><rect class="d-softf" x="18" y="22" width="74" height="5" rx="2"/><rect class="d-softf" x="18" y="32" width="74" height="5" rx="2"/><rect class="d-lup" x="18" y="44" width="34" height="30" stroke-width="1.5"/><rect class="d-softf" x="56" y="69" width="36" height="5" rx="2"/><rect class="d-softf" x="18" y="84" width="74" height="5" rx="2"/><rect class="d-softf" x="18" y="94" width="74" height="5" rx="2"/><rect class="d-softf" x="18" y="104" width="56" height="5" rx="2"/><text x="115" y="40">In line</text><text class="s" x="115" y="60">Stays in a line like a big letter</text><text class="s" x="115" y="76">and moves with the text.</text><text class="s" x="115" y="92">The safest choice for most</text><text class="s" x="115" y="108">pictures, charts and photos.</text><rect class="d-panel" x="10" y="135" width="90" height="110" rx="3" stroke-width="2"/><rect class="d-softf" x="18" y="147" width="74" height="5" rx="2"/><rect class="d-lup" x="18" y="161" width="36" height="36" stroke-width="1.5"/><rect class="d-softf" x="58" y="163" width="34" height="5" rx="2"/><rect class="d-softf" x="58" y="173" width="34" height="5" rx="2"/><rect class="d-softf" x="58" y="183" width="34" height="5" rx="2"/><rect class="d-softf" x="58" y="193" width="34" height="5" rx="2"/><rect class="d-softf" x="18" y="207" width="74" height="5" rx="2"/><rect class="d-softf" x="18" y="217" width="74" height="5" rx="2"/><rect class="d-softf" x="18" y="227" width="50" height="5" rx="2"/><text x="115" y="165">Wrapped (square)</text><text class="s" x="115" y="185">Text flows around the sides.</text><text class="s" x="115" y="201">Fine for a small side picture,</text><text class="s" x="115" y="217">but it can shift when the</text><text class="s" x="115" y="233">text above it changes.</text><rect class="d-panel" x="10" y="260" width="90" height="110" rx="3" stroke-width="2"/><rect class="d-softf" x="18" y="272" width="74" height="5" rx="2"/><rect class="d-softf" x="18" y="282" width="74" height="5" rx="2"/><rect class="d-lup" x="33" y="294" width="44" height="34" stroke-width="1.5"/><rect class="d-softf" x="18" y="336" width="74" height="5" rx="2"/><rect class="d-softf" x="18" y="346" width="74" height="5" rx="2"/><rect class="d-softf" x="18" y="356" width="50" height="5" rx="2"/><text x="115" y="290">Top and bottom</text><text class="s" x="115" y="310">Text stops above the picture</text><text class="s" x="115" y="326">and carries on below it.</text><text class="s" x="115" y="342">Good for figures with</text><text class="s" x="115" y="358">a caption underneath.</text></svg>', alt:"Three small pages, one above the other, each with gray lines for text and a blue box for a picture. First, In line: the picture is in a line of text like a big letter, with a short line of text beside its bottom edge. It moves with the text and is the safest choice. Second, Wrapped (square): short lines of text run down the right side of the picture. This is fine for a small side picture, but it can shift when text above changes. Third, Top and bottom: text stops above the picture and continues below. This is good for figures with a caption underneath.", cap:"Three common ways to place a picture. In line is the most predictable."},
      "**In line** is the most predictable: the picture behaves like part of the text, stays in reading order, and never ends up on top of a paragraph. That’s why it is usually the starting choice, and a good one for most photos and charts.",
      "A wrapped picture is attached to a paragraph by an invisible [[image-anchor|anchor]]. The anchor decides which page the picture is on: if its paragraph moves to the next page, the picture follows. In Word, you can see the anchor (a small anchor icon) when formatting marks are on. Pictures that are in line have no anchor at all.",
      {tip:"Picture jumps to another page, or hides behind text? Switch it to **In line** and put it in its own paragraph. That usually ends the trouble."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In your practice document, tap at the end of the sentence under **Tools** and press Enter. Tap **+** (Insert) → **Image** → **From photos** (or **Photos**) and choose any photo. Then tap at the end of the heading **Tools**, press Enter and type a new sentence: “The shed is open every day.”",
      "**Expected result:** the photo appears on its own line, in line with the text. When you add the sentence above, the photo moves down with the text. It never covers any words."
    ]},
    {h:"Captions", body:[
      "A [[caption]] is the visible line of text with a figure or table: “Figure 2: Water use by month, 2025”. It helps **everyone**: it tells readers what to look for, and other text can refer to it (“see Figure 2”). Captions made with a caption tool are numbered automatically and renumber when you add a figure earlier.",
      {table:[
        ["App","Add a caption"],
        ["Google Docs","**Insert → Page elements → Inline caption** on a computer (new in late 2026, so you may not have it yet). Otherwise, keep the picture in line and type the caption in the paragraph just below it"],
        ["Word (desktop)","Select the picture, then **References → Insert Caption**. Word for the web has no caption tool: type the caption below the picture"],
        ["LibreOffice Writer","Select the picture, then **Insert → Caption**"],
        ["Pages","Select the picture; in the **Format** sidebar’s **Style** tab, check **Caption**, then type over the placeholder"]
      ]},
      {h:"Your turn 2 · works on a phone · about 3 minutes"},
      "Tap at the end of the line with your photo, press Enter, and type **Figure 1: The shared tool shed by the main gate.**",
      "**Expected result:** the caption is on the line directly under the photo. Because the photo is in line, the two will always move together. (If your photo isn’t of a shed, write a caption that fits it.)"
    ]},
    {h:"Alt text: what the picture means", body:[
      "[[alt-text|Alt text]] (alternative text) is a short written description attached to a picture. It isn’t visible on the page. A screen reader reads it out in place of the picture. Alt text also appears if the picture can’t load.",
      "A caption is **not** the same as alt text. The caption is for everyone and usually adds context. The alt text describes what the picture shows, for people who can’t see it. Most pictures that carry information need both.",
      "Good alt text says **what the picture is for** in this document, as well as what’s in it. Microsoft’s advice is one or two sentences. Ask yourself: if I had to replace this picture with a sentence, what would I write?",
      {table:[
        ["Picture","Weak alt text","Better alt text"],
        ["A photo of the shed in a garden handbook","“image1.jpg” or “photo”","The green tool shed by the main gate, where shared tools are kept."],
        ["A bar chart of monthly water use","“chart”","Bar chart: water use rose from 2 m³ in April to a peak of 9 m³ in July, then fell to 3 m³ by October."],
        ["A decorative swirl between sections","“decorative swirl line”","None: mark it as decorative, so screen readers skip it"]
      ]},
      {list:[
        "**Don’t start with “Image of” or “Picture of”.** Screen readers already say that it’s an image.",
        "**Include any words that appear in the picture**, or better, put important words in the document as real text.",
        "**For a complex chart**, give the main message in the alt text and the full numbers in a table or the text nearby.",
        "**Decorative pictures** (borders, swirls, background shapes) carry no information. Word and LibreOffice have a **Decorative** checkbox. If your app has no such option, leave the description empty.",
        "**Check automatic alt text.** If an app suggests a description, treat it as a draft: it may be vague or wrong, and it can’t know why you included the picture."
      ]},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Write alt text for these three pictures, in a notes app or on paper. **(a)** In a school newsletter, a photo of four students holding up a trophy they won in a science competition. **(b)** In a café menu, a thin line of small coffee beans between two sections. **(c)** In a club report, a pie chart: 60% of members joined online, 30% at events and 10% through friends.",
      {h:"Model answers to Your turn 3"},
      {table:[
        ["Picture","Model alt text"],
        ["(a) Trophy photo","Four students holding the trophy they won at the regional science competition."],
        ["(b) Line of coffee beans","None: it’s decorative. Mark it as decorative, or leave the description empty."],
        ["(c) Pie chart","Pie chart: 60% of members joined online, 30% at events and 10% through friends."]
      ]},
      "Your wording can be different. Check that yours says what matters, in a sentence or two, and doesn’t start with “Image of”.",
      {table:[
        ["App","Add alt text"],
        ["Google Docs (computer)","Select the picture, then **Image options → Alt text**, or right-click it → **Alt text**, or [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Y]] ([[kbd:Cmd]] + [[kbd:Option]] + [[kbd:Y]] on a Mac)"],
        ["Word","Right-click the picture → **View Alt Text**; check **Mark as decorative** if it is"],
        ["LibreOffice Writer","**Format → Alt Text** (in some versions **Format → Image → Properties → Options**)"],
        ["Pages","Select the picture, then in the **Format** sidebar’s **Image** tab type in the **Description** box"]
      ]},
      {h:"Your turn 4 · needs a computer · about 5 minutes"},
      "Open your practice document at docs.google.com. Click your photo and press [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Y]] (or right-click it → **Alt text**). Write one sentence that says what the photo shows and why it is in a garden handbook. Click **OK**.",
      "**Expected result:** nothing changes on the page, because alt text is hidden. Open the alt text box again: your sentence is saved there. When an app makes a tagged PDF (Lesson 10), the alt text goes into the PDF with the picture.",
      "**Phone only?** Write your sentence in a notes app now, and add it to the photo next time you’re at a computer (a library computer is fine).",
      {tip:"Using someone else’s photo? Alt text doesn’t give you permission to use it. Unit 5’s {{copyright-basics}} and {{creative-commons}} entries explain how to check and how to give credit."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A wrapped picture stays where I put it.”** It follows its anchor’s paragraph. In line is more predictable.",
        "**“The caption is the alt text.”** They do different jobs. Most pictures that carry information need both.",
        "**“Alt text should describe every detail.”** It should give the meaning in a sentence or two. Put long details in the text or a table.",
        "**“Every picture needs a description.”** Decorative pictures should be skipped, not described."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l3-x3", after:0, type:"match", q:"Match each wrapping choice with what it does.", pairs:[
      ["In line with text","The picture is in a line of text and moves with it like a big letter","In-line pictures have no separate anchor; they’re part of the text flow."],
      ["Square (Wrap text)","Text flows around the sides of the picture","Wrapping fits text beside the picture; good for small side pictures."],
      ["Top and bottom (Break text)","Text stops above the picture and continues below it","The picture gets its own band across the page, which suits figures with captions."],
      ["Behind text","The picture is under the text, like a watermark","The text is printed over it, so the text can be harder to read. Use it with care."]
    ]},
    {id:"t1u8-l3-x7", after:0, type:"mcq", q:"In Word, Lucía’s photo keeps jumping to the next page when she edits the paragraph above it. What’s the most likely explanation?", options:[
      {t:"It’s wrapped and anchored to a paragraph that moves", ok:true, why:"The photo is anchored to a paragraph that moves to the next page. A wrapped picture follows its anchor’s paragraph. Moving the anchor, or setting the photo to In Line with Text, fixes it."},
      {t:"The photo file is damaged", why:"A damaged file wouldn’t display at all. Movement comes from wrapping and anchoring."},
      {t:"Word can’t show photos on the same page as a lot of text", why:"It can; wrapping and anchoring decide where."},
      {t:"She needs a faster computer", why:"Speed doesn’t affect layout rules. The picture is following its anchor."}
    ]},
    {id:"t1u8-l3-x6", after:2, type:"mcq", q:"Ana adds a caption “Figure 3: Plot map” under a map, and decides it doesn’t need alt text. What’s wrong with that?", options:[
      {t:"The caption doesn’t say what the map shows", ok:true, why:"The caption names the figure, but someone who can’t see it still doesn’t know what the map shows. Captions and alt text do different jobs. The alt text should give what matters: for example, where the plots are and which ones are free."},
      {t:"Nothing: captions are read instead of alt text", why:"Screen readers read the caption as ordinary text, but it doesn’t describe the map’s content."},
      {t:"Captions aren’t allowed on maps", why:"Captions are fine on any figure."},
      {t:"She should delete the caption and use only alt text", why:"The caption helps everyone and lets text refer to “Figure 3”. Keep it and add alt text."}
    ]},
    {id:"t1u8-l3-x4", after:2, type:"mcq", q:"Kenji’s community garden report has a photo of volunteers building a new raised bed. Which alt text is best?", options:[
      {t:"Six volunteers building the new raised bed for wheelchair users next to the shed.", ok:true, why:"It gives the content and why it matters in this report, in one sentence, without “image of”."},
      {t:"Image of people", why:"“Image of” is wasted words, and “people” misses the point of the photo."},
      {t:"IMG_4021.jpg", why:"A file name tells a listener nothing about the picture."},
      {t:"A sunny day with blue sky, green grass, three people in hats, two in gloves, a wheelbarrow, some wood, a spade, a fence and a shed in the background.", why:"A list of every detail is long and hides the point. Say what it shows and why it’s there."}
    ]},
    {id:"t1u8-l3-x5", after:2, type:"sort", q:"Informative (needs alt text) or decorative (skip it)?", buckets:["Informative","Decorative"], items:[
      {t:"A chart showing this year’s membership numbers", b:0, why:"It carries information. Give the main message in the alt text and the numbers in the text or a table."},
      {t:"A thin swirl line between two sections", b:1, why:"It’s purely visual. Mark it as decorative (or leave the description empty) so screen readers skip it."},
      {t:"A photo of the venue entrance in an event invitation", b:0, why:"It helps people find the place, so describe what matters (for example, the blue door beside the café)."},
      {t:"A background watercolor wash behind the title", b:1, why:"Decoration only. Make sure the title text itself is easy to read on it."},
      {t:"A screenshot of the settings screen in a how-to guide", b:0, why:"It shows the reader what to look for. Describe the key part (which option, where) in the alt text or the steps."}
    ]},
    {id:"t1u8-l3-x8", after:2, type:"explain", q:"In a report, the alt text for a bar chart says only “Image of a chart”. Explain why that isn’t enough, and what good alt text would do instead.", hint:"Who reads alt text, and what do they need to get from the chart?", model:"Alt text is what a screen reader reads out for people who can’t see the picture, so it has to do the picture’s job. “Image of a chart” tells them nothing. Also, “image of” is wasted words, because the screen reader already says that it is an image. Good alt text says what the chart means in this document, in a sentence or two. For example: “Water use peaked in July at about twice the January level.” For a detailed chart, the full numbers can go in a table or the text nearby.", points:["Says screen readers read alt text aloud for people who can’t see the picture", "Says it should give the picture’s meaning or message, not just name it", "Says not to start with “Image of”", "Suggests putting the full data in a table or the text"]}
   ],
   apply:{intro:"Add a picture to your practice document or a real document, and make it work for everyone.", tasks:[
     {t:"Insert a picture, place it in line and caption it (works on a phone, about 10 minutes)", app:{
       google:["**Phone:** tap **+** → **Image** → **From photos**. The picture goes in line. Press Enter after it and type the caption.","**Computer:** choose **Insert → Image → Upload from computer**. Click the picture and choose **In line** in the small bar under it.","Computer: add the caption with **Insert → Page elements → Inline caption** if you have it; otherwise type it just below the picture."],
       ms:["Choose **Insert → Pictures → This Device** and pick a photo.","Click the **Layout Options** button beside the picture and choose **In Line with Text** (or **Top and Bottom**).","Desktop: right-click → **Insert Caption** and type the caption. Word for the web: type it below the picture."],
       libre:["Choose **Insert → Image** and pick a photo.","Right-click it and choose **Anchor → As Character** to keep it in line with the text.","With the picture selected, choose **Insert → Caption**, type the caption and click **Insert**."],
       apple:["Drag a photo into the document, or use the **Media** button in the toolbar.","Click **Format** → **Arrange** and choose a **Text Wrap** option such as **Inline with Text**.","Open the **Style** tab, check **Caption**, and type over the placeholder caption."]
     }},
     {t:"Write and add alt text (needs a computer to add it, about 10 minutes)", write:"Your alt text, and why you chose those words", app:{
       google:["Select the picture and press [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Y]], or right-click it → **Alt text** (or **Image options → Alt text**).","Write one or two sentences: what it shows and why it’s there.","If the picture is decorative and you see a decorative option, use it; otherwise leave the description empty.","**Phone only?** Write the alt text in a notes app now, and add it next time you’re at a computer."],
       ms:["Right-click the picture → **View Alt Text**.","Write one or two sentences about what it shows and why it’s there.","Check **Mark as decorative** only if it adds no information."],
       libre:["Choose **Format → Alt Text** (in some versions **Format → Image → Properties → Options**).","Type a short description in **Text**, or check **Decorative**."],
       apple:["In the **Format** sidebar, open the **Image** tab.","Type in the **Description** box."]
     }}
   ], proof:"A picture that stays with its text, with a caption under it and alt text you’d be happy for a screen reader to read aloud."},
   read:[
     {book:"wss", where:"Section 4.2 “Working with Graphics and Text Tools in Microsoft Word”: “Illustrations Command Group”"},
     {book:"wss", where:"Section 3.3 “Formatting Document Content in Microsoft Word”: “Adjusting Graphic and Text Layouts” (wrapping options)"},
     {book:"wss", where:"Section 4.3 “Managing Long Documents in Microsoft Word”: “Captions”", note:"The book doesn’t cover alt text; this lesson does."}
   ]
  },
  /* ===================== LESSON 7 · Comments and suggestions (id l4) ===================== */
  {id:"t1u8-l4", title:"Comments and suggestions", minutes:75,
   hook:{q:"A colleague suggested a wording change to your document that you don’t want to keep. What’s the kindest way to handle it?", options:["Reject it without a word and move on","Accept it anyway, to avoid an argument","Reject it and add a short reply saying why","Delete their suggestion along with any comments"], answer:2, reveal:"**Reject it, with a short reply.** Something like “Keeping the original: the funder requires this wording” takes seconds and saves an argument later, because the reviewer isn’t left guessing. This lesson covers comments and suggested changes, and how to review kindly and clearly. Everything in it works on a phone."},
   goals:[
     "Choose between a comment and a tracked change or suggestion",
     "Turn on suggesting mode (or track changes), then accept or reject each change",
     "Reply to and resolve comments, and check nothing is left before you share",
     "Write review comments that are specific and kind"
   ],
   learn:[
    {h:"Two kinds of feedback", body:[
      {lead:"When someone reviews your document, they want to do one of two things: talk about it, or change it. Word processors have a tool for each."},
      "**Time for this lesson:** about 12 minutes of reading and about 60 minutes of practice: four Your turn tasks (all work on a phone), the Try questions, the check questions and the Apply tasks. You can do every task alone, in your own practice document.",
      "A [[comment]] is a note attached to a piece of text, shown in the margin (on a phone, at the bottom or in a side list). It doesn’t change the document. Use it to ask a question, explain a concern, or suggest something too big to write yourself. People can **reply** to a comment, which makes a **thread** (a conversation). When the point is dealt with, someone **resolves** it: the comment is hidden but kept in the history.",
      "A **tracked change** (in Google Docs, a **suggestion**) is a real edit to the text. It is recorded with who made it and when, and shown in color: new words underlined, deleted words crossed out. The edit is only a proposal. It becomes final when the document’s owner **accepts** it, and it disappears if they **reject** it.",
      {table:[
        ["Use a comment when…","Use a tracked change or suggestion when…"],
        ["You have a question or a doubt","You know exactly what the new words should be"],
        ["The fix needs the author’s knowledge","It’s a typo, a wrong date or a missing word"],
        ["You want to discuss a whole section","The change is small and specific"]
      ]},
      {table:[
        ["App","Add a comment"],
        ["Google Docs app (phone)","Select the words, then tap **Comment** in the menu that appears, or **+** (Insert) → **Comment**"],
        ["Google Docs (computer)","Select the words, then **Insert → Comment**, or [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:M]]"],
        ["Word","**Review → New Comment**"],
        ["LibreOffice Writer","**Insert → Comment**"],
        ["Pages (Mac)","**Insert → Comment**"]
      ]},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      "In your practice document, select the sentence **Plots are given out in March.** Add a comment: **Which day in March?** Post it.",
      "**Expected result:** the sentence is highlighted, and your comment appears with your name and the time. The text of the document hasn’t changed."
    ]},
    {h:"Tracked changes and suggestions", body:[
      "[[track-changes|Track changes]] is a mode: while it’s on, every edit is recorded instead of simply happening. Google Docs’ version is [[suggesting-mode|suggesting mode]]: each edit appears as a suggestion, with its own small card to accept or reject.",
      {table:[
        ["App","Turn it on","Accept or reject"],
        ["Google Docs app (phone)","**⋮** (More) → turn on **Suggest changes**","Tap a suggestion, then ✓ or ✗"],
        ["Google Docs (computer)","The mode button at the top right (it says **Editing**) → **Suggesting**","Click ✓ or ✗ on the suggestion card"],
        ["Word","**Review → Track Changes**","**Review → Accept** or **Reject**, with **Next** to move on"],
        ["LibreOffice Writer","**Edit → Track Changes → Record**","**Edit → Track Changes → Manage**"],
        ["Pages (Mac)","**Edit → Track Changes**","The review bar above the document"]
      ]},
      "Word lets you choose how much **markup** (the colors, lines and comments) you see. **All Markup** shows everything. **Simple Markup** shows only a line in the margin where something changed. **No Markup** looks like the final text. Pages has a similar choice: **Markup** and **Final**.",
      {warn:"**No Markup** and **Final** only change your **view**. The changes and comments are still inside the file. Send it like that, and the reader can switch the view back and see deleted text, such as an earlier price or a colleague’s blunt comment. Before you share a final version, accept or reject every change, and resolve or delete every comment. Then check with all markup showing."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Tap **⋮** → turn on **Suggest changes**. Now, in the sentence “A full plot costs $40 a year”, change **40** to **45**. Then delete the word **Please** from “Please return them clean.” Then turn **Suggest changes** off again.",
      "**Expected result:** “40” is crossed out and “45” appears next to it in color. “Please” is crossed out, not gone. Two suggestions with your name appear. The document isn’t really changed until someone accepts them."
    ]},
    {h:"Accept, reject, decide", body:[
      "Deciding on changes is the author’s job, and it deserves attention. Go through them one by one: on a computer, the **Next** button jumps from change to change, so nothing is missed.",
      "Apps also offer **Accept all** (and Reject all). It’s handy when you trust every change, such as a proofreader’s typo fixes. But one accepted change can alter a number, delete a sentence you needed, or change a meaning without you noticing.",
      {ex:"Amara’s grant application comes back from three reviewers with 64 suggestions.\n• She deals with one reviewer at a time. Each suggestion shows the reviewer’s name.\n• She accepts the proofreader’s 40 spelling fixes in one pass, checking as she goes.\n• She goes through the treasurer’s budget changes one by one, because each one affects a number.\n• She rejects two wording changes and replies to explain why.", label:"Worked example: a review with many changes"},
      "In Google Docs, people with **commenter** access (Lesson 8) can make suggestions, but only editors can accept them.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "In your practice document, tap the **45** suggestion and accept it (✓). Tap the **Please** suggestion and reject it (✗). Then open your comment on the March sentence, reply **The first Saturday**, and tap **Resolve** (a check mark ✓ on the comment).",
      "**Expected result:** the fee now reads **45** in normal black text. “Please” is back, uncolored. The comment disappears from view, but it is kept in the document’s comment history. Nothing colored is left."
    ]},
    {h:"Reviewing kindly and clearly", body:[
      "Reviewing is a conversation. A few habits keep it useful:",
      {list:[
        "**Be specific.** “Unclear” helps nobody. “Who is ‘they’ here: the council or the volunteers?” can be fixed in a minute.",
        "**Explain big changes.** If you rewrite a paragraph, add a comment saying why.",
        "**Separate must-fix from nice-to-have.** For example, start comments with “Must:” or “Optional:”.",
        "**Respect the author’s voice.** Suggest; don’t rewrite everything in your own style.",
        "**Close the loop.** Authors reply to and resolve comments, so reviewers know they were read."
      ]},
      {tip:"In Google Docs and in Word files stored online, typing @ and a person’s name in a comment notifies that person. It’s the polite way to get one person’s attention."},
      {h:"Your turn 4 · works on a phone · about 5 minutes"},
      "Rewrite these two weak comments so they are specific and kind, in a notes app or on paper. **(a)** “This bit is wrong.” (The deadline says March 15, but the cover letter says March 12.) **(b)** “Too long.” (A paragraph about parking is 180 words; the newsletter has room for about 80.)",
      {h:"Model answers to Your turn 4"},
      {table:[
        ["Weak","Better"],
        ["(a) This bit is wrong.","Must: the deadline here says March 15, but the cover letter says March 12. Which is right?"],
        ["(b) Too long.","Optional: this paragraph is about 180 words and we have room for about 80. Could we keep just the parking times and the map link?"]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“No Markup means the changes are gone.”** It only hides them. Accept or reject them, and resolve comments, before sharing.",
        "**“Accept all is the quick, safe option.”** It’s quick. It’s only safe if you trust every single change.",
        "**“Resolving a comment deletes it.”** Resolving hides it and keeps it in the history; deleting removes it.",
        "**“A comment changes the text.”** It only adds a note. The text changes when someone edits it or accepts a suggestion."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l4-x1", after:0, type:"sort", q:"Comment, or tracked change/suggestion?", buckets:["Comment","Tracked change or suggestion"], items:[
      {t:"The date says 2025 but should clearly be 2026", b:1, why:"You know the exact fix and it’s small. A tracked change lets the author accept it with one tap."},
      {t:"You’re not sure whether the budget figure includes tax", b:0, why:"That’s a question only the author can answer, so it’s a comment."},
      {t:"“recieve” is misspelled", b:1, why:"A clear, specific correction: make it as a tracked change or suggestion."},
      {t:"You think the whole section on fees might be better near the start", b:0, why:"A big idea about structure is something to discuss first. Comment, and let the author decide."},
      {t:"A missing word: “the plot be renewed” should be “the plot will be renewed”", b:1, why:"A specific small edit. Suggest it."},
      {t:"The tone of a paragraph seems too harsh for volunteers", b:0, why:"A judgment call worth discussing. A comment explains your concern without forcing your wording."}
    ]},
    {id:"t1u8-l4-x2", after:1, type:"mcq", q:"Tomás finishes reviewing, switches Word to **No Markup** so the document looks clean, and emails it to a client. What’s the risk?", options:[
      {t:"The changes and comments are still in the file", ok:true, why:"The client can display them again. No Markup only changes the view. Deleted text and comments travel with the file. He should accept or reject every change, remove comments, and ideally send a PDF of the clean version."},
      {t:"None: No Markup removes all changes permanently", why:"It doesn’t remove anything; it hides markup on his screen only."},
      {t:"The client won’t be able to open a document that had tracked changes", why:"They can open it fine, which is exactly the problem: they can also show the markup."},
      {t:"Word will automatically reject all changes when the file is emailed", why:"Word never accepts or rejects changes on its own."}
    ]},
    {id:"t1u8-l4-x5", after:2, type:"mcq", q:"Mei shares a Google Doc with a volunteer and gives them **Commenter** access. The volunteer wants to fix a typo. What can they do?", options:[
      {t:"Make a suggestion for Mei to accept or reject", ok:true, why:"People with commenter access can make suggestions. Their edits arrive as suggestions, and an editor such as Mei decides."},
      {t:"Nothing at all, because commenters can only read", why:"That describes Viewer access. Commenters can comment and suggest."},
      {t:"Fix it directly, the same as an editor", why:"Commenters can’t change the text directly; their changes become suggestions."},
      {t:"Accept their own suggestion", why:"Accepting suggestions needs edit access, so Mei (an editor) decides."}
    ]},
    {id:"t1u8-l4-x3", after:2, type:"order", q:"Put a review round in a sensible order.", items:[
      {t:"The author shares the draft, giving reviewers comment (or suggest) access", why:"Reviewers need access, and commenter access lets them comment and suggest without changing the text directly."},
      {t:"Reviewers add comments and tracked changes or suggestions", why:"With tracking on, every edit is recorded as a proposal."},
      {t:"The author goes through each change, accepting or rejecting it", why:"Deciding one by one avoids accepting a change that alters meaning or numbers."},
      {t:"With the edits decided, the author replies to and resolves the remaining comments", why:"Closing the loop shows reviewers their points were considered."},
      {t:"The author checks with all markup showing that nothing is left, then shares the final", why:"A last check catches any remaining changes or comments before the final goes out."}
    ]},
    {id:"t1u8-l4-x8", after:3, type:"explain", q:"Explain when a reviewer should leave a comment and when they should make a tracked change (a suggestion), and why both leave the author in control.", hint:"One talks about the document; the other changes it.", model:"A comment is a note in the margin that doesn’t change the text. It suits questions, concerns and bigger ideas the author should decide on, such as “Is this the 2025 figure?” A tracked change, or a suggestion in Google Docs, is a real edit, recorded with who made it and when and shown in color. It suits specific wording fixes, such as a typo or a clearer sentence. Either way, nothing is final until the author reads it: they reply to comments and accept or reject each change.", points:["Says a comment is a note that doesn’t change the text", "Says a tracked change is a real edit recorded with who made it", "Matches each to a suitable use (question versus wording fix)", "Says the author accepts or rejects changes and replies to comments"]}
   ],
   apply:{intro:"Practice a full review round on your own, in your practice document or a copy of a real one. If a friend or family member can review it, even better.", tasks:[
     {t:"Comment, and make tracked edits or suggestions (works on a phone, about 10 minutes)", app:{
       google:["**Phone:** select a phrase, tap **Comment**, type a question and post it. Then tap **⋮** → turn on **Suggest changes**.","**Computer:** select a phrase and choose **Insert → Comment**. Then switch the mode button at the top right from **Editing** to **Suggesting**.","Delete a word, add a sentence and change a date. Each edit appears as a suggestion.","Turn suggesting off when you’re done."],
       ms:["Select a phrase and choose **Review → New Comment**. Type a question and post it.","Choose **Review → Track Changes**.","Delete a word, add a sentence and change a date. Notice the colors and the lines in the margin.","Switch between **All Markup**, **Simple Markup** and **No Markup**, and notice the changes are still there."],
       libre:["Select a phrase and choose **Insert → Comment**. Type a question.","Choose **Edit → Track Changes → Record**.","Delete a word, add a sentence and change a date. Notice the colored markup."],
       apple:["Select a phrase and choose **Insert → Comment**. Type a question.","Choose **Edit → Track Changes**. A review bar appears above the document.","Delete a word, add a sentence and change a date.","Switch between **Markup** and **Final** in the review bar, and notice the changes are still there."]
     }},
     {t:"Accept, reject and clean up (works on a phone, about 10 minutes)", app:{
       google:["Tap or click a suggestion and choose ✓ (accept) or ✗ (reject). Do at least one of each.","Reply to the comment, then resolve it.","Computer: **Tools → Review suggested edits** steps through any that are left."],
       ms:["Go to the start of the document and click **Review → Next** to jump to the first change.","Accept one and reject one (**Review → Accept** / **Reject**).","Reply to the comment, then resolve it (or delete it).","With **All Markup** showing, check there’s nothing left."],
       libre:["Choose **Edit → Track Changes → Manage**.","Select each change in the list and click **Accept** or **Reject**.","Right-click the comment to reply, then resolve or delete it."],
       apple:["Hover over a change and click **Accept** or **Reject**.","Reply to or delete the comment.","Apple says every change must be accepted or rejected before you can turn tracking off."]
     }}
   ], proof:"A document that went through a full round: one comment replied to and resolved, one change accepted and one rejected, and nothing left with all markup showing."},
   read:[
     {book:"wss", where:"Section 3.4 “Collaborative Editing and Reviewing in Microsoft Word”: “Comments” and “Tracking Changes”"},
     {book:"wss", where:"Section 3.8 “Collaborative Editing and Reviewing in Google Docs”: “Suggesting Mode” and “Reviewing Suggested Edits”"}
   ]
  },
  /* ===================== LESSON 8 · Versions, comparing and sharing (new id l9) ===================== */
  {id:"t1u8-l9", title:"Shared files, versions and comparing", minutes:75,
   hook:{q:"Sione emails a newsletter draft to four volunteers. What usually comes back?", options:["One updated file with everyone’s changes in it","Four different edited copies, which he has to combine by hand","Nothing, because email can’t carry documents","A file that Word has merged by itself"], answer:1, reveal:"**Four different copies.** Each person edits their own copy, two of them change the same paragraph, and nobody knows which version is current. This lesson shows the better way, one shared file with the right roles, plus two tools for answering “what changed?”: version history and compare."},
   goals:[
     "Explain why one shared file beats emailed copies, and when a copy is still right",
     "Share a document with the right role: viewer, commenter or editor",
     "Use version history to see or restore an earlier version",
     "Compare two copies of a document to find what changed"
   ],
   learn:[
    {h:"One shared file, not a pile of copies", body:[
      {lead:"The old way to work together was to email a document, wait for edited copies to come back, and combine them by hand."},
      "**Time for this lesson:** about 12 minutes of reading and about 60 minutes of practice: four Your turn tasks (two need a computer), the Try questions, the check questions and the Apply tasks.",
      "Emailed copies cause the same problems every time. Nobody knows which copy is current. Two people edit the same paragraph differently. Someone works for an hour on an old version.",
      {fig:'<svg viewBox="0 0 340 345"><defs><marker id="m85" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="10" width="320" height="160" rx="9" stroke-width="2"/><text x="24" y="34">Emailed copies</text><text class="s" x="318" y="34" text-anchor="end">Which one is current?</text><rect class="d-lup" x="20" y="70" width="96" height="40" rx="6" stroke-width="2"/><text x="68" y="95" text-anchor="middle">plan.docx</text><rect class="d-rose" x="170" y="48" width="150" height="30" rx="6" stroke-width="2"/><text x="245" y="68" text-anchor="middle">plan-Ana.docx</text><rect class="d-rose" x="170" y="88" width="150" height="30" rx="6" stroke-width="2"/><text x="245" y="108" text-anchor="middle">plan v2 Kenji.docx</text><rect class="d-rose" x="170" y="128" width="150" height="30" rx="6" stroke-width="2"/><text x="245" y="148" text-anchor="middle">plan FINAL(2).docx</text><path class="d-ink" d="M117,86 L167,63" stroke-width="2" fill="none" marker-end="url(#m85)"/><path class="d-ink" d="M117,90 L167,103" stroke-width="2" fill="none" marker-end="url(#m85)"/><path class="d-ink" d="M117,94 L167,143" stroke-width="2" fill="none" marker-end="url(#m85)"/><rect class="d-panel" x="10" y="185" width="320" height="150" rx="9" stroke-width="2"/><text x="24" y="209">One shared file</text><text class="s" x="318" y="209" text-anchor="end">history and comments kept</text><rect class="d-sage" x="118" y="245" width="104" height="40" rx="6" stroke-width="2"/><text x="170" y="270" text-anchor="middle">plan (shared)</text><circle class="d-gold" cx="52" cy="265" r="22" stroke-width="2"/><text x="52" y="270" text-anchor="middle">Ana</text><circle class="d-gold" cx="288" cy="265" r="22" stroke-width="2"/><text x="288" y="270" text-anchor="middle">Kenji</text><circle class="d-gold" cx="170" cy="312" r="18" stroke-width="2"/><text x="170" y="317" text-anchor="middle">Mei</text><path class="d-ink" d="M75,265 L115,265" stroke-width="2" fill="none" marker-end="url(#m85)"/><path class="d-ink" d="M265,265 L225,265" stroke-width="2" fill="none" marker-end="url(#m85)"/><path class="d-ink" d="M170,293 L170,289" stroke-width="2" fill="none"/></svg>', alt:"Two panels. Top, Emailed copies: one file, plan.docx, has arrows to three different copies called plan-Ana.docx, plan v2 Kenji.docx and plan FINAL(2).docx, with the question: which one is current? Bottom, One shared file: Ana, Kenji and Mei all connect to a single file, plan (shared). History and comments are kept.", cap:"Copies multiply and drift apart. A shared file stays one file."},
      "Google Docs, Word files stored in OneDrive, and Pages documents shared through iCloud let several people edit **the same file** at the same time. Everyone sees the latest text, often with other people’s cursors moving. Comments stay attached to the right words, and the history records everything.",
      "LibreOffice Writer is different: only one person at a time can edit a Writer file, even in [[cloud-storage|cloud storage]]. Others can only read it. So take turns, or use track changes and compare (later in this lesson)."
    ]},
    {h:"Sharing with the right role", body:[
      "You share a document by inviting people by email, or by sending a [[sharing-link|sharing link]]. Unit 2’s {{sharing-permissions}} entry explains links and [[permissions]] in detail. The main choice is the **role** you give each person:",
      {list:[
        "**Viewer:** can read only. Good for the final version.",
        "**Commenter:** can add comments and, in Google Docs, suggestions. Good for reviewers.",
        "**Editor:** can change anything, including other people’s work and (unless the owner stops it) who else can see the file. Give it to co-authors you trust."
      ]},
      {table:[
        ["App","Share a document"],
        ["Google Docs app (phone)","The **Share** button (a person with +) at the top, or **⋮** → **Share & export** → **Share**"],
        ["Google Docs (computer)","The **Share** button at the top right"],
        ["Word","**Share** at the top right (the file must be stored in OneDrive)"],
        ["Pages (Mac)","The **Collaborate** button in the toolbar (the file is stored in iCloud)"]
      ]},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Open your practice document and open its Share screen. Type an email address of your own (or a friend’s, if they agree), but don’t send yet. Tap the role next to the name and look at the choices. Then look at **General access**, the setting for anyone who has the link.",
      "**Expected result:** the role list shows **Viewer**, **Commenter** and **Editor**. General access probably says **Restricted**: only people you add can open the file. You can send the invitation as **Commenter**, or simply go back without sending."
    ]},
    {h:"Version history: go back in time", body:[
      "[[version-history|Version history]] keeps snapshots of the whole document over time: who changed it, and when. You can look at an older version, copy text back from it, or restore it. It works even if nobody turned on suggesting mode or track changes. Unit 2 explains it in more detail ({{version-history}}).",
      {table:[
        ["App","Open version history"],
        ["Google Docs (computer)","**File → Version history → See version history**. Not in the phone app"],
        ["Word (file in OneDrive)","**File → Info → Version History**, or the file name at the top → **Version History**"],
        ["Pages (Mac)","**File → Revert To → Browse All Versions**"],
        ["LibreOffice Writer","**File → Versions** saves versions inside the file; cloud storage may also keep older copies"]
      ]},
      {h:"Your turn 2 · needs a computer · about 6 minutes"},
      "Open your practice document at docs.google.com and choose **File → Version history → See version history**. Click an older version from earlier in this unit. Then go back to the newest version, open its **⋮** menu in the list and choose **Name this version**. Call it **After first review**.",
      "**Expected result:** the older version shows the document as it was, with colors marking what changed since. Your named version appears at the top of the list with its name. Click the back arrow to return to the document; nothing has changed.",
      "**Phone only?** The phone app has no version history. Read the steps and the expected result now, and do the task next time you’re at a computer (a library computer is fine)."
    ]},
    {h:"Compare two documents", body:[
      "Sometimes someone edits a **copy** without suggestions or tracking, and you need to know what they changed. **Compare** answers that. You give the app the original and the edited copy. It makes a third document that shows every difference as a tracked change or suggestion, which you can then accept or reject.",
      {table:[
        ["App","Compare two documents"],
        ["Google Docs (computer)","**Tools → Compare documents**. Both files must be Google Docs; convert a Word file first with **File → Save as Google Docs**"],
        ["Word (desktop)","**Review → Compare → Compare**. Word for the web can’t compare"],
        ["LibreOffice Writer","Open the newer version, then **File → Compare Document** (older versions: **Edit → Track Changes → Compare Document**)"],
        ["Pages","No compare tool: look through version history instead"]
      ]},
      {table:[
        ["Tool","Answers"],
        ["Suggestions or tracked changes","“Do I accept this edit?” (before it’s final)"],
        ["Version history","“What did it look like on Tuesday?” (snapshots of the whole file)"],
        ["Compare documents","“What’s different between these two files?” (when nothing was tracked)"]
      ]},
      {h:"Your turn 3 · needs a computer · about 8 minutes"},
      "At docs.google.com, open your practice document and choose **File → Make a copy**. In the copy, change two words, for example **March** to **April** and **green** to **blue**. Close it. In the original, choose **Tools → Compare documents**, choose the copy and click **Compare**, then **Open**.",
      "**Expected result:** a third document opens. “March” is crossed out with “April” next to it, and the same for “green” and “blue”, each as a suggestion with a name on it. Nothing else is marked.",
      "**Phone only?** The phone app can’t compare documents. Read the steps and the expected result now, and do the task next time you’re at a computer (a library computer is fine)."
    ]},
    {h:"When an emailed copy is still right", body:[
      "Sometimes you do need to send a copy. The reader may be outside your organization and unable to open your shared files. You may need a fixed record of what was sent on a date. Or it may simply be a final document to read. Then send a **PDF** (Lesson 10), so the copy can’t be confused with the working file.",
      "If you must pass files around, name them clearly, with the date written year-month-day so they sort in order (Unit 2’s {{file-naming}}): `2026-11-05 garden plan v3.docx`, not `plan FINAL final(2).docx`.",
      {h:"Your turn 4 · works on a phone · about 3 minutes"},
      "Write a clear file name for this copy: the fourth draft of the garden handbook, sent on December 2, 2026, as a Word file.",
      {h:"Model answer to Your turn 4"},
      {table:[
        ["Part","Model answer"],
        ["Date, year-month-day","2026-12-02"],
        ["Whole file name","`2026-12-02 garden handbook v4.docx`"]
      ]},
      "Yours is fine if it has the date first (year-month-day), says what the document is and which draft, and ends in .docx. Words like “final” don’t help: there is always another final."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Version history and track changes are the same thing.”** History saves snapshots of the whole document; tracking records each edit as a proposal.",
        "**“If tracking wasn’t on, the changes can’t be found.”** Compare the two files, or check version history.",
        "**“Emailing copies is safer than sharing.”** It creates confusion about which copy is current. Share one file with the right roles, and send PDFs for fixed copies.",
        "**“Any app in cloud storage lets people edit together.”** Google Docs, Word in OneDrive and Pages in iCloud do. LibreOffice Writer lets only one person edit at a time."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l4-x6", after:0, type:"mcq", q:"Sione emails a newsletter draft to four volunteers. Four edited copies come back, two with changes to the same paragraph. What would have avoided most of the trouble?", options:[
      {t:"Sharing one file with suggestions or tracking turned on", ok:true, why:"Share one file with the volunteers as commenters or editors. Everyone works on the same file, sees each other’s changes, and Sione accepts or rejects each one in one place."},
      {t:"Asking the volunteers to reply faster", why:"Speed doesn’t stop copies drifting apart. The problem is having four separate copies."},
      {t:"Sending the draft as a PDF so that nobody could edit it at all", why:"A PDF suits a final version, but reviewers then can’t suggest edits directly."},
      {t:"Giving each copy a different font color", why:"That doesn’t combine anything. Sione would still compare four files by hand."}
    ]},
    {id:"t1u8-l9-x1", after:0, type:"mcq", q:"Ana and Dmitri keep a LibreOffice Writer file (.odt) in a shared cloud folder and want to edit it together this afternoon. What should they expect?", options:[
      {t:"Only one of them can edit it at a time", ok:true, why:"LibreOffice Writer lets one person edit a text document at a time. The second person can only read it, so they should take turns, or use track changes and compare."},
      {t:"They can both type at once and see each other’s cursors", why:"That is how Google Docs, Word in OneDrive and Pages in iCloud work. LibreOffice Writer doesn’t edit a file together like that."},
      {t:"The cloud folder will combine their edits by itself", why:"A cloud folder only stores and copies files. Two people saving the same file can end up with conflicting copies."},
      {t:"The file will be deleted if two people open it", why:"Nothing is deleted. The second person just gets a read-only copy or a warning."}
    ]},
    {id:"t1u8-l4-x4", after:3, type:"match", q:"Match each situation with the tool that fits best.", pairs:[
      ["You want to go back to the document as it was last Tuesday","Version history","History keeps snapshots of the whole document over time, so you can view or restore an older one."],
      ["A reviewer edited a copy without tracking, and you need to see what changed","Compare documents","Compare marks the differences between two files as tracked changes."],
      ["You want your proofreader’s edits to wait for your approval","Track changes or suggesting mode","Each edit is recorded as a proposal you accept or reject."],
      ["You want to ask the treasurer whether a figure is final","A comment","A question goes in a comment; it doesn’t change the text."]
    ]},
    {id:"t1u8-l4-x7", after:3, type:"mcq", q:"Hana uses Word for the web with a free account. She has two versions of a file (no tracked changes) and wants to see the differences. What can she do?", options:[
      {t:"Use a Compare tool in desktop Word, Google Docs or LibreOffice", ok:true, why:"Word for the web can’t compare documents. In Google Docs, convert both files and use Tools → Compare documents; in LibreOffice, use Compare Document. Both are free."},
      {t:"Turn on Track Changes now, and it will show what changed earlier", why:"Tracking only records edits made after it’s turned on."},
      {t:"Switch to No Markup view", why:"Markup views show existing tracked changes; there are none to show."},
      {t:"She can’t compare documents without paying", why:"Free options exist: Google Docs and LibreOffice both compare documents."}
    ]}
   ],
   apply:{intro:"Share your practice document (or a real one) with the right role, and use the two “what changed?” tools.", tasks:[
     {t:"Share a document with a reviewer as a commenter (works on a phone, about 10 minutes)", app:{
       google:["Tap or click **Share**.","Add the person’s email address and set their role to **Commenter**.","Check **General access**: keep it **Restricted** unless anyone with the link should open it.","Send, or go back without sending if you’re only practicing."],
       ms:["Save the file in OneDrive, then click **Share** at the top right.","Add the person’s email address and choose **Can review** or **Can view** (names vary by version).","Send, or close without sending if you’re only practicing."],
       libre:["LibreOffice has no sharing button of its own. Save the file in a cloud folder (for example OneDrive or Google Drive) and share it from there.","Agree who edits when: only one person can edit a Writer file at a time."],
       apple:["Save the document in iCloud Drive, then click **Collaborate** in the toolbar.","Choose who can access it and whether they can make changes or only view.","Send, or close without sending if you’re only practicing."]
     }},
     {t:"Compare two versions of a document (needs a computer, about 15 minutes)", appNote:"Pages has no compare tool. Use **File → Revert To → Browse All Versions** to look back through saved versions instead, or export both versions to Word format and compare them in LibreOffice or Google Docs.", app:{
       google:["Make a copy of a Google Doc (**File → Make a copy**) and change a few words in it.","Open the original, choose **Tools → Compare documents**, and choose the copy.","Click **Compare**, then **Open**. The new document shows every difference as a suggestion.","**Phone only?** The phone app can’t compare documents. Read these steps now and do them next time you’re at a computer."],
       ms:["This needs **desktop** Word.","Save a copy of a document, then change a few words in the copy (without tracking).","Choose **Review → Compare → Compare**. Pick the original as **Original** and the copy as **Revised**.","Word opens a new document showing the differences as tracked changes."],
       libre:["Save a copy of a document under a new name and change a few words in it.","With the edited copy open, choose **File → Compare Document** (older versions: **Edit → Track Changes → Compare Document**).","Choose the original. The differences appear as tracked changes you can accept or reject."]
     }}
   ], proof:"A document shared (or ready to share) with the right role, and a comparison of two versions in an app that supports it."},
   read:[
     {book:"wss", where:"Section 3.9 “Versions and Version History”", note:"Version limits and prices quoted there may have changed since 2023; Unit 2’s version history entry has current details."},
     {book:"wss", where:"Section 5.6 “Advanced Collaboration in Google Docs” (sharing, link types and permissions)"}
   ]
  },
  /* ===================== LESSON 9 · Accessible documents (id l5) ===================== */
  {id:"t1u8-l5", title:"Accessible documents", minutes:80,
   hook:{q:"A link in a newsletter says “click here”. A blind reader’s screen reader lists all the links on the page. What does the reader hear?", options:["Where the link goes","“Click here”, with no idea where it leads","Nothing, because screen readers skip links","The full web address, read clearly"], answer:1, reveal:"**“Click here”.** Out of context it says nothing, and a page with five of them gives a list of five identical links. Small choices like this decide whether a document works for every reader. This lesson pulls together what you’ve learned into one checklist, and adds link text, contrast, and a document’s title and language."},
   goals:[
     "Check a document for accessibility, with a checker and by hand",
     "Write link text that says where the link goes",
     "Use a contrast checker, and never use color as the only signal",
     "Set a document’s title and language"
   ],
   learn:[
    {h:"Who reads your document, and how", body:[
      {lead:"You picture someone reading your document the way you do. But many readers meet it differently, and small choices decide whether it works for them."},
      "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice: four Your turn tasks (three work on a phone), the Try questions, the check questions and the Apply tasks.",
      "Some readers are blind and use a screen reader, such as NVDA or Narrator on Windows, VoiceOver on Apple devices, or TalkBack on Android. Some readers have low vision and zoom in a long way, or use high-contrast colors. Some are color-blind. Some read on a phone, through a translation tool, or on a black-and-white printout. Some have dyslexia or are reading in a second language.",
      "An **accessible** document works for all of them. The good news: you’ve already learned most of it. Heading styles, real lists, simple tables with header rows, in-line pictures with alt text: every one of those is an accessibility skill. Accessible documents are also easier for **everyone** to skim, search and reuse.",
      {key:"Accessibility isn’t an extra layer added at the end. It’s what you get when the structure is real."}
    ]},
    {h:"The checklist", body:[
      "Official advice from Microsoft, Google, Apple and the W3C (the group that writes the web’s standards) mostly agrees on these points:",
      {table:[
        ["Check","Why"],
        ["Headings use heading styles, in order, without skipped levels","Screen-reader users jump by heading and use the levels to understand the structure"],
        ["Every picture that carries information has alt text; decorative ones are skipped","Otherwise the picture is silent, or read out as a file name"],
        ["Lists are real lists","Screen readers announce the list and its length"],
        ["Tables hold data, have a header row, and no merged cells or blank rows","People move through tables cell by cell, using the headers to know where they are"],
        ["Link text says where the link goes","Screen-reader users often list all the links; ten links called “click here” are useless"],
        ["Text has enough contrast with its background","Low contrast is hard to read for many people, and on phones in sunlight"],
        ["Color is never the only signal","Color-blind readers, and black-and-white printouts, lose it"],
        ["The document has a title and its language is set","Screen readers announce the title, and use the language to pronounce words correctly"]
      ]},
      "The first four rows are Lessons 1 to 6. The rest of this lesson covers the last four."
    ]},
    {h:"Link text that makes sense alone", body:[
      "**Link text** is the words you tap to follow a link. Google’s advice is to use the name of the page as the link text: for example, “my profile” rather than “click here”. Compare “To apply, [click here]” with “Read the [plot application guide]”. The second makes sense on its own, in a list of links.",
      "A raw web address is not good link text either. A screen reader reads it out letter by letter, and it’s long to listen to.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Rewrite the link text in these three sentences, in a notes app or on paper. The link text is in brackets. **(a)** “For the rules, [click here].” (It goes to the garden rules, a 2-page PDF.) **(b)** “Book a plot [here].” (It goes to the online booking form.) **(c)** “Our photos are at [https://example.org/gallery/2026].”",
      {h:"Model answers to Your turn 1"},
      {table:[
        ["Sentence","Better link text"],
        ["(a)","Read the [garden rules (PDF, 2 pages)]."],
        ["(b)","Use the [online plot booking form]."],
        ["(c)","See our [2026 photo gallery]."]
      ]},
      "Your words can differ. Check that each link names its destination and still makes sense if you read only the bracketed words."
    ]},
    {h:"Contrast and color", body:[
      "**Contrast** is how different the text color is from the background. It is measured as a [[contrast-ratio|contrast ratio]], from 1:1 (no difference: white on white) to 21:1 (black on white).",
      "[[wcag|WCAG]] (Web Content Accessibility Guidelines) is the W3C’s accessibility standard. It was written for the web, but document checkers and accessibility advice use it too. Its current version, WCAG 2.2, asks for at least **4.5:1** for normal text and **3:1** for large text (at least 18 point, or 14 point bold). That is its level **AA**, the level most organizations aim for. Its stricter level **AAA** asks for 7:1.",
      {table:[
        ["Gray text on white","Ratio","Normal text (AA)"],
        ["#595959 (dark gray)","7.0:1","Passes, even AAA"],
        ["#767676","4.54:1","Passes"],
        ["#777777 (one shade lighter)","4.48:1","Fails, just"],
        ["#999999 (light gray)","2.85:1","Fails"]
      ]},
      "The codes in the table are **hex color codes**: six characters that give the amount of red, green and blue. Contrast checkers and most apps’ color pickers accept them.",
      {ex:"Fatima marks overdue invoices in red in a payment table. A colleague with red–green color blindness can’t tell them apart, and the black-and-white printout loses the color entirely.\nFix: add a Status column that says “Overdue”. The red can stay as an extra signal.", label:"Worked example: color as the only signal"},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "In your phone’s web browser, search for **WebAIM contrast checker** and open it. Type **777777** as the foreground (text) color and **FFFFFF** (white) as the background. Read the ratio and the result for normal text. Then change the foreground to **767676**.",
      "**Expected result:** 777777 gives **4.48:1** (some checkers round it down to 4.47:1), and normal text **fails** at level AA. 767676 gives **4.54:1** and **passes**. One shade makes the difference, which is why a checker beats guessing."
    ]},
    {h:"A title and a language", body:[
      "A screen reader announces a document’s **title** when it opens. The title is stored in the document’s **properties** (hidden details about the file), not in the Title style from Lesson 1. A styled title line is good structure, but it doesn’t set this property by itself. The **language** setting tells screen readers and spelling checkers which language the text is in.",
      {table:[
        ["App","Title","Language"],
        ["Google Docs (computer)","The document’s name, at the top left","**File → Language**"],
        ["Word","**File → Info → Properties → Title**","**Review → Language → Set Proofing Language**"],
        ["LibreOffice Writer","**File → Properties → Description → Title**","**Tools → Language → For All Text**"],
        ["Pages (Mac)","The file name","**File → Advanced → Language & Region**"]
      ]},
      {h:"Your turn 3 · needs a computer · about 4 minutes"},
      "Open your practice document at docs.google.com. Check that its name at the top left is **Garden handbook practice**. Then choose **File → Language** and check that the language with the check mark is the one the document is written in, such as **English (United States)**.",
      "**Expected result:** the name and the language are both right. If the language was wrong, choosing the right one also changes which words the spelling check marks.",
      "**Phone only?** Check the name now in the Google Docs app’s list of documents. Check the language next time you’re at a computer."
    ]},
    {h:"Accessibility checkers: helpful, not complete", body:[
      "An [[accessibility-checker|accessibility checker]] scans a document for problems a computer can find: missing alt text, skipped heading levels, tables without headers, low contrast, a missing title.",
      {table:[
        ["App","Built-in checker?"],
        ["Word","Yes: **Review → Check Accessibility**. Current Word for Windows opens the **Accessibility Assistant** pane; other versions show a list of errors and warnings. Work through each issue and use the fix it suggests"],
        ["LibreOffice Writer","Yes: **Tools → Accessibility Check**, with a panel that links to each issue and offers **Fix** buttons for some"],
        ["Google Docs","No built-in checker. Check by hand with the checklist"],
        ["Pages","No built-in checker. Check by hand: Apple’s advice covers heading styles, image descriptions, table header rows and a table of contents"]
      ]},
      {warn:"A checker can tell that alt text **exists**, not whether it makes sense. “photo” passes. It can’t tell whether your headings describe their sections or whether a chart’s message gets across. Always finish with a human read-through."},
      {h:"Your turn 4 · works on a phone · about 10 minutes"},
      "Check your practice document by hand against the checklist. Open the document outline: are all the headings there, in order? Is your table’s first row a header row (you set this in Lesson 5)? Does your photo have alt text (Lesson 6)? Is any text pale? Write down anything you’d still fix.",
      "**Expected result:** if you did the earlier Your turn tasks, the headings, list, table header and alt text pass. Things a phone can’t show, such as the alt text box and whether the header row is pinned, you can check later on a computer."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The checker says it’s fine, so it’s accessible.”** Checkers find missing things, not meaningless ones. Read it through as a person.",
        "**“Click here is friendly link text.”** Out of context it says nothing. Name the destination.",
        "**“Red means overdue; everyone can see that.”** Not color-blind readers, and not black-and-white printers. Add words.",
        "**“The Title style gives the file its title.”** The title a screen reader announces comes from the document’s properties or name."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l5-x2", after:2, type:"mcq", q:"Which link text is best in a document about renting a garden plot?", options:[
      {t:"Read the plot rental terms (PDF, 2 pages)", ok:true, why:"It says where the link goes and what to expect, and makes sense when read alone in a list of links."},
      {t:"Click here", why:"Out of context it says nothing about the destination."},
      {t:"https://example.org/terms.pdf", why:"A raw web address is long and hard to listen to. LibreOffice’s accessibility check flags link text that is just the address."},
      {t:"More", why:"“More” of what? Listeners hearing a list of links can’t tell."}
    ]},
    {id:"t1u8-l5-x5", after:3, type:"mcq", q:"Hana wants gray text on a white background for a newsletter. A contrast checker says the ratio is 3.1:1. The text is normal 11 pt body text. What does WCAG 2.2 say?", options:[
      {t:"It fails: normal-size text needs at least 4.5:1", ok:true, why:"3:1 is only enough for large text (18 pt, or 14 pt bold). Body text needs 4.5:1, so she should choose a darker gray."},
      {t:"It passes, because anything above 3:1 is fine", why:"3:1 is the minimum for large text only. Normal text needs 4.5:1."},
      {t:"It passes if she makes it italic", why:"Italic doesn’t count as large text, and can make reading harder."},
      {t:"Contrast rules only apply to websites", why:"WCAG was written for the web. But document checkers and accessibility advice use it too, and low contrast is just as hard to read on paper."}
    ]},
    {id:"t1u8-l5-x1", after:5, type:"spot", q:"Lucía’s event flyer, described part by part. Tap each accessibility problem.", ask:"is an accessibility problem", parts:[
      {t:"Title uses the Title style", flag:false, why:"A styled title is good structure. (The title that screen readers announce also comes from the file’s name or properties, so check those too.)"},
      "\n",
      {t:"Photo’s alt text: “IMG_2231.jpg”", flag:true, why:"A file name tells a listener nothing. Describe what the photo shows and why it’s there."},
      "\n",
      {t:"Sections use Heading 1, then Heading 2", flag:false, why:"Headings in order, no skipped levels: good structure."},
      "\n",
      {t:"Link text: “click here”", flag:true, why:"Out of context it says nothing. Use the destination, such as “booking form”."},
      "\n",
      {t:"Pale yellow text on white", flag:true, why:"Very low contrast, far below WCAG’s 4.5:1 for normal text. Use a darker color."},
      "\n",
      {t:"Table of session times with a marked header row", flag:false, why:"A data table with a real header row is accessible."},
      "\n",
      {t:"“Sold-out sessions are shown in red”", flag:true, why:"Color is the only signal. Add the words “sold out”."},
      "\n",
      {t:"Decorative border marked as decorative", flag:false, why:"Correct: screen readers skip it."}
    ]},
    {id:"t1u8-l5-x7", after:5, type:"mcq", q:"Word’s accessibility checker reports no issues for Tomás’s report. Every picture’s alt text is “picture”. What’s true?", options:[
      {t:"It still isn’t accessible: “picture” describes nothing", ok:true, why:"The checker can only see that alt text exists, not whether it’s useful. “picture” tells a listener nothing; each picture needs a real description (or to be marked decorative)."},
      {t:"It’s fully accessible, because the checker passed it", why:"Checkers can’t judge meaning. A human read-through is still needed."},
      {t:"Alt text doesn’t matter if there are captions", why:"Captions and alt text do different jobs; and he doesn’t have captions either."},
      {t:"He should delete the alt text so the checker reports an error", why:"That makes things worse. Write useful descriptions instead."}
    ]},
    {id:"t1u8-l5-x8", after:5, type:"explain", q:"Explain what it means to say that accessibility “isn’t an extra layer added at the end”. Use examples from this unit.", hint:"What do screen readers and other tools rely on? Where did that come from?", model:"Readers who use screen readers and other tools rely on the structure inside the document, not on how it looks. If the structure is real, most of the accessibility is already there. Heading styles let a listener jump between sections. Real lists are announced with how many items they have. Table header rows let a screen reader name each column. Pictures carry alt text. If headings are just big bold text and lists are typed hyphens, the document looks fine but doesn’t work for these readers. That is hard to fix at the end.", points:["Says assistive tools rely on the document’s real structure", "Gives heading styles as an example", "Gives another example, such as lists, table header rows or alt text", "Says faked formatting looks right but doesn’t work for these readers"]}
   ],
   apply:{intro:"Make one real document ready for every reader: your practice document, or something you’ll actually share.", tasks:[
     {t:"Check accessibility and fix at least three issues (checker on a computer; hand check works on a phone; about 20 minutes)", write:"The issues you found and how you fixed them", app:{
       google:["Docs has no built-in checker, so check by hand.","Open the outline (**⋮ → Document outline** on a phone, **View → Show outline** on a computer): are all headings there, in order, without skipped levels?","On a computer, click each picture → **Alt text**: is there a useful description?","Look at every link: does its text name the destination? Look at colored text: is it dark enough, and is color never the only signal?","Check the document’s name (title) and **File → Language**."],
       ms:["Choose **Review → Check Accessibility**.","Work through each issue in the pane and use the fix it suggests.","Then check by hand what the checker can’t judge: do the headings describe their sections? Is each alt text useful? Does every link name its destination?","Set **File → Info → Properties → Title** if it’s empty."],
       libre:["Choose **Tools → Accessibility Check**.","Work through the list in the panel: click an issue to jump to it, and use **Fix** where it’s offered.","Set the document title in **File → Properties → Description** if the check asks for it.","Then check by hand what it can’t judge: useful alt text, clear headings and link text."],
       apple:["Pages has no built-in checker, so check by hand.","Open the **Table of Contents** sidebar (**View** button → **Table of Contents**): are all headings there, using heading styles?","Select each picture: is there a **Description** in the **Format → Image** tab?","Check tables have header rows, link text names its destination, and color is never the only signal."]
     }},
     {t:"Test two color pairs with a contrast checker (works on a phone, about 10 minutes)", how:["Open a free contrast checker in your browser (search for “contrast checker”).","Test the text color and background of one heading or colored text you actually use. If you don’t know its code, test 777777 on FFFFFF.","Write down the ratio, and whether it passes 4.5:1 for normal text or 3:1 for large text."], write:"The colors you tested and their ratios"}
   ], proof:"A document that passes your own hand check (and a checker, where your app has one), with link text that names its destinations, enough contrast, and a title and language set."},
   read:[
     {book:"wss", where:"Background reading: Section 3.3 “Formatting Document Content in Microsoft Word”: “Headings”", note:"The book doesn’t have a section on accessibility; it does advise not using color alone to show heading levels."}
   ]
  },
  /* ===================== LESSON 10 · File formats and good PDFs (new id l10) ===================== */
  {id:"t1u8-l10", title:"File formats and good PDFs", minutes:70,
   hook:{q:"A paper form is scanned and saved as a PDF, with nothing else done to it. Can a screen reader read the words on it?", options:["Yes: every PDF can be read aloud","No: it’s a picture of text, so screen readers and search can’t read the words","Yes, as long as the scan is in color","Yes, if the file is small enough"], answer:1, reveal:"**No.** A scanned page saved as PDF is a picture of text. Screen readers can’t read it and search can’t find words in it, unless an app has run text recognition on it. A PDF is only as good as the way it was made. This lesson shows how to choose a file format, and how to make a good PDF from your original."},
   goals:[
     "Choose between .docx, .odt, .pages, PDF and PDF/A for a situation",
     "Export a PDF and check that its text and headings came through",
     "Explain why a scanned PDF can’t be read aloud, and why PDFs are awkward on small phones"
   ],
   learn:[
    {h:"Choosing a file format", body:[
      {lead:"When you send or store a document, its file format decides who can open it, whether they can edit it, and whether it looks the same."},
      "**Time for this lesson:** about 12 minutes of reading and about 55 minutes of practice: three Your turn tasks (all work on a phone), the Try questions, the check questions and the Apply tasks.",
      "Unit 2’s {{file-formats}} entry explains [[file-format|file formats]] in general. For documents, these are the main ones.",
      {table:[
        ["Format","What it is","Use it when"],
        ["[[docx|.docx]]","Word’s format, an international standard","People will edit it. It is the most widely accepted editable format"],
        ["[[odt|.odt]]","OpenDocument Text, an [[open-format|open]] international standard; LibreOffice’s usual format","Editing with free tools. Word and Google Docs can open it, sometimes with small layout differences"],
        [".pages","Apple Pages’ own format","Only between Pages users. Others may not be able to open it, so export to .docx or PDF"],
        ["Google Docs","Stored online in Google Drive, not a file on your device","Working together. Download a copy (.docx, .odt or PDF) to send elsewhere"],
        ["[[pdf|PDF]]","A fixed layout that looks the same on every device","Final versions to read, print or sign. On a small phone, readers must zoom and scroll"],
        ["[[pdf-a|PDF/A]]","A PDF made for long-term storage","Records that must still open correctly in many years"]
      ]},
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="m86" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-lup" x="10" y="10" width="186" height="52" rx="9" stroke-width="2"/><text x="103" y="32" text-anchor="middle">Will they need to</text><text x="103" y="50" text-anchor="middle">edit it?</text><rect class="d-sage" x="236" y="10" width="96" height="52" rx="9" stroke-width="2"/><text class="s" x="284" y="32" text-anchor="middle">.docx or .odt,</text><text class="s" x="284" y="48" text-anchor="middle">or a share link</text><path class="d-ink" d="M197,36 L233,36" stroke-width="2" marker-end="url(#m86)"/><text class="s" x="215" y="28" text-anchor="middle">yes</text><path class="d-ink" d="M103,63 L103,90" stroke-width="2" marker-end="url(#m86)"/><text class="s" x="112" y="81">no</text><rect class="d-lup" x="10" y="92" width="186" height="52" rx="9" stroke-width="2"/><text x="103" y="114" text-anchor="middle">Must it open the same</text><text x="103" y="132" text-anchor="middle">in many years?</text><rect class="d-gold" x="236" y="92" width="96" height="52" rx="9" stroke-width="2"/><text class="s" x="284" y="114" text-anchor="middle">PDF/A</text><text class="s" x="284" y="130" text-anchor="middle">archive copy</text><path class="d-ink" d="M197,118 L233,118" stroke-width="2" marker-end="url(#m86)"/><text class="s" x="215" y="110" text-anchor="middle">yes</text><path class="d-ink" d="M103,145 L103,172" stroke-width="2" marker-end="url(#m86)"/><text class="s" x="112" y="163">no</text><rect class="d-rose" x="10" y="174" width="322" height="52" rx="9" stroke-width="2"/><text x="171" y="196" text-anchor="middle">PDF</text><text class="s" x="171" y="214" text-anchor="middle">tagged, with bookmarks from your headings</text></svg>', alt:"A decision tree. Will they need to edit it? Yes: send .docx or .odt, or a share link. No: must it open the same in many years? Yes: PDF/A archive copy. No: PDF, tagged, with bookmarks from your headings.", cap:"A quick way to choose. Keep your editable original either way."},
      {key:"Keep the editable original. A PDF is for reading; when something changes, edit the original and make a new PDF."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Choose a format for each, on paper or in a notes app. **(a)** A job application form that the employer asked for “in Word format”. **(b)** The final program for a concert, for people to print. **(c)** Signed meeting minutes a club must keep for 20 years. **(d)** A draft that two friends will edit with you this week.",
      {h:"Answer to Your turn 1"},
      {table:[
        ["Situation","Format"],
        ["(a) “In Word format”","**.docx**: they asked for an editable Word file"],
        ["(b) Final program to print","**PDF**: it looks the same everywhere and can’t change by accident"],
        ["(c) Minutes kept for 20 years","**PDF/A**, plus the editable original"],
        ["(d) Draft for three people","A **shared online document** (or .docx/.odt if you can’t share one)"]
      ]}
    ]},
    {h:"Exporting a good PDF", body:[
      "Every word processor can turn a document into a PDF, but not every PDF is equally good. A good PDF has three things:",
      {list:[
        "**Real text** that you can select and search, not a picture of text.",
        "**Tags**: hidden labels that tell screen readers what is a heading, a list, a table or a picture (with its alt text). A PDF with them is a [[tagged-pdf|tagged PDF]].",
        "**Bookmarks** built from your headings, so readers can jump around, like the outline in Lesson 1."
      ]},
      "If your document has real structure, a good export carries it over. If it doesn’t, no export setting can add the structure afterwards.",
      {table:[
        ["App","Export a PDF"],
        ["Google Docs app (phone)","**⋮** → **Share & export** → **Send a copy** (or **Save as**) → **PDF**"],
        ["Google Docs (computer)","**File → Download → PDF document (.pdf)**"],
        ["Word (Windows)","**File → Save a Copy** (or **Save As**) → **PDF** → **More options → Options**. Keep **Document structure tags for accessibility** checked and choose **Create bookmarks using: Headings**"],
        ["Word (Mac)","**File → Save As** → **File Format: PDF** → **Best for electronic distribution and accessibility**"],
        ["Word for the web","**File → Export → Download as PDF**"],
        ["LibreOffice Writer","**File → Export As → Export as PDF**. Check **Universal Accessibility (PDF/UA)** for a tagged, checked PDF"],
        ["Pages (Mac)","**File → Export To → PDF**. Apple says picture descriptions are included"]
      ]},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Make a PDF of your practice document. In the Google Docs app, tap **⋮** → **Share & export** → **Send a copy**, choose **PDF** and tap **OK**. Save it to your phone or Drive (or send it to yourself). Open the PDF. Try to select a word, then use the viewer’s search to find **barrel**.",
      "**Expected result:** the PDF shows the same pages, page break and page numbers as Print layout. You can select words, and search finds “barrel”. That means it has real text. If your app shows **Save as** instead of **Send a copy**, use that. On a computer, use **File → Download → PDF document**."
    ]},
    {h:"PDFs on small screens", body:[
      "A PDF keeps its page size. That is its strength for printing, and its weakness on a phone. An A4 or Letter page shrunk to a phone screen is too small to read, so readers zoom in and then scroll left and right along every line. A Google Doc, a web page or an email **reflows**: the lines rewrap to fit the screen.",
      "So for something people will mostly read on phones, such as a short notice, a reflowing format is often kinder: a shared Google Doc set to Viewer, a web page, or the text in an email. Send a PDF as well when people also need to print it.",
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "Open your PDF from Your turn 2 and zoom in until the text is comfortable to read. Then open the same document in the Google Docs app with **Print layout** off.",
      "**Expected result:** in the PDF, at a readable size, you have to scroll sideways to read each line. In the app with Print layout off, the lines rewrap to fit your screen, and you only scroll down."
    ]},
    {h:"PDF/A, and scanned pages", body:[
      "[[pdf-a|PDF/A]] is a version of PDF designed for long-term storage. Everything needed to show the file, including the fonts, is stored inside it, and features that could stop it opening in the future, such as passwords, aren’t allowed. Organizations that keep official records often ask for it. Word’s PDF options and LibreOffice’s export dialog each have a PDF/A checkbox. [[pdf-ua|PDF/UA]] is a related standard for accessible PDFs: everything meaningful is tagged, in a sensible reading order.",
      {warn:"A scanned page saved as PDF is a **picture** of text. Screen readers can’t read it, and search can’t find words in it. If you have the original document, export that instead. If not, some apps can run [[ocr|OCR]] (optical character recognition), which turns the picture of text into real text. Check the result: OCR makes mistakes, especially with handwriting."},
      {tip:"After exporting, open the PDF and test it: can you select and search the text? Do links work? Does the bookmarks (or outline) panel show your headings? A minute of checking catches most export problems."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“PDF is always the most accessible format.”** A PDF is only as good as its tags. An untagged or scanned PDF can be the least accessible format of all.",
        "**“A PDF works well everywhere.”** It looks the same everywhere, which is different. On a small phone it needs zooming and sideways scrolling.",
        "**“I can just edit the PDF later.”** Keep the editable original. Edit that and make a new PDF.",
        "**“Everyone can open a .pages file.”** Only Apple’s apps open it reliably. Export to .docx or PDF for others."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l5-x4", after:0, type:"sort", q:"Which format should each go out as?", buckets:["Editable (.docx or .odt, or a shared link)","PDF","PDF/A"], items:[
      {t:"A draft policy that three committee members will edit", b:0, why:"People need to change it, so send an editable format (or better, share one file)."},
      {t:"The final event program for people to read and print", b:1, why:"Readers shouldn’t change it, and it must look the same everywhere."},
      {t:"Signed minutes that the association must keep for many years", b:2, why:"Long-term records are what PDF/A is for: everything needed to display them is inside the file."},
      {t:"A résumé that a recruiter asked for “in Word format”", b:0, why:"They asked for an editable format; .docx is what they mean."},
      {t:"A final price list that customers will download and print", b:1, why:"A fixed, final document to print: PDF. (For reading on phones only, a web page reflows better.)"}
    ]},
    {id:"t1u8-l10-x1", after:2, type:"mcq", q:"Kofi’s club sends a one-page notice that members will only read on their phones, never print. Which choice is easiest for them to read?", options:[
      {t:"The text in the email itself, or a shared document set to Viewer", ok:true, why:"Both reflow: the lines rewrap to fit a small screen. A PDF of an A4 or Letter page needs zooming and sideways scrolling on a phone."},
      {t:"A PDF, because it looks the same on every device", why:"Looking the same is the problem here: a full page shrunk to a phone is too small, so readers zoom and scroll sideways."},
      {t:"A .pages file", why:"Many members won’t be able to open it at all."},
      {t:"A photo of the printed notice", why:"A photo of text can’t be searched or read aloud, and it doesn’t reflow either."}
    ]},
    {id:"t1u8-l10-x2", after:3, type:"mcq", q:"Ana scanned a 10-page contract on a copier and got a PDF. She can’t search it for the word “deposit”. Why not?", options:[
      {t:"The scan is a picture of the text, not real text", ok:true, why:"A scanner takes a picture of each page. Until OCR turns the picture of text into real text, search and screen readers find no words."},
      {t:"PDFs can never be searched", why:"PDFs exported from a word processor contain real text and can be searched. A scan is different."},
      {t:"The file is too big to search", why:"Size isn’t the reason. There’s no text inside to search, only pictures."},
      {t:"She needs the PDF/A version to search it", why:"PDF/A is about long-term storage. It doesn’t turn pictures into text."}
    ]},
    {id:"t1u8-l5-x6", after:3, type:"match", q:"Match each format to its description.", pairs:[
      [".docx","Word’s editable format, widely accepted","The format most organizations expect for editable documents."],
      [".odt","OpenDocument Text, the open standard LibreOffice uses by default","An open international standard, readable by many apps."],
      [".pages","Apple Pages’ own format, which other apps may not open","Export to .docx or PDF before sending to people who don’t use Pages."],
      ["PDF/A","A PDF for long-term storage, with fonts inside the file","Designed so files still display correctly years from now."]
    ]}
   ],
   apply:{intro:"Make a good PDF of your practice document or a real one, and check it.", tasks:[
     {t:"Export a PDF and test it (works on a phone, about 15 minutes)", app:{
       google:["**Phone:** **⋮** → **Share & export** → **Send a copy** (or **Save as**) → **PDF**. **Computer:** **File → Download → PDF document (.pdf)**.","Open the PDF: check you can select and search the text, and that links work.","Look at the PDF viewer’s outline or bookmarks panel (if it has one) and note whether your headings appear."],
       ms:["Windows: **File → Save a Copy** (or **Save As**), choose **PDF**, then **More options → Options**. Keep **Document structure tags for accessibility** checked and choose **Create bookmarks using: Headings**. Check **ISO 19005-1 compliant (PDF/A)** only for an archive copy.","Mac: **File → Save As**, **File Format: PDF**, **Best for electronic distribution and accessibility**.","Word for the web: **File → Export → Download as PDF**.","Open the PDF: check the bookmarks panel shows your headings, and that you can search for a word."],
       libre:["Choose **File → Export As → Export as PDF**.","On the **General** tab, check **Universal Accessibility (PDF/UA)** (it runs the accessibility check first), or **Archive (PDF/A, ISO 19005)** for an archive copy. Click **Export**.","Open the PDF and check the bookmarks, search and links."],
       apple:["Choose **File → Export To → PDF**.","Choose an **Image Quality** (higher quality means a bigger file), click **Save**, name it and click **Export**.","Open the PDF: check the table of contents appears in the viewer’s sidebar and that you can search for a word."]
     }},
     {t:"Download an editable copy in another format (works on a phone, about 5 minutes)", app:{
       google:["**Phone:** **⋮** → **Share & export** → **Save as Word (.docx)** (names vary by version). **Computer:** **File → Download → Microsoft Word (.docx)** or **OpenDocument (.odt)**.","Remember: the download is a separate copy. Later edits online don’t change it."],
       ms:["Choose **File → Save As** (or **Save a Copy**) and choose **OpenDocument Text (.odt)** as the type.","Open the copy and check the headings and lists came through."],
       libre:["Choose **File → Save As** and choose **Word 2007–365 (.docx)** as the type.","Click **Use Word 2007–365!** if LibreOffice asks which format to keep."],
       apple:["Choose **File → Export To → Word**.","Open the .docx in another app if you can, and check the headings came through."]
     }}
   ], proof:"A PDF whose text you can select and search, made from an editable original that you kept."},
   read:[
     {book:"wss", where:"Background reading: Chapter 3, “Creating and Working in Documents”", note:"The book doesn’t have a section on PDF export or PDF/A; this lesson does."}
   ]
  },
  /* ===================== LESSON 11 · Templates, word count, file size, mail merge (new id l11) ===================== */
  {id:"t1u8-l11", title:"Templates, word count, file size and mail merge", minutes:70,
   hook:{q:"Hana must send 60 award certificates, each with a different name and achievement. What is the fastest way that avoids typing mistakes?", options:["Copy the certificate 60 times and edit each name","Mail merge: one certificate plus a list of names","Use track changes to edit each name","Make a template and open it 60 times"], answer:1, reveal:"**Mail merge.** You make one certificate with placeholders, and a list with one row per person. The app makes one copy per row and fills in the details. This last lesson covers four time-savers for everyday documents: templates, word count, smaller files and mail merge."},
   goals:[
     "Start documents from a template, and make your own reusable starting copy",
     "Count the words in a document or in part of it",
     "Work out roughly how much photos add to a file, and make it smaller",
     "Explain what mail merge needs and what it produces"
   ],
   learn:[
    {h:"Templates: start from a clean copy", body:[
      {lead:"Many documents are made again and again: meeting minutes every month, the same letter for different people, a newsletter every season."},
      "**Time for this lesson:** about 12 minutes of reading and about 55 minutes of practice: four Your turn tasks (all work on a phone), the Try questions, the check questions and the Apply tasks.",
      "A [[template]] is a starting document that you open as a **fresh copy** each time. The styles, page setup, header and footer, logo and **placeholder text** (short notes like “[Date of meeting]” that tell people what to write) are already in place. Every document made from it looks the same, and nobody has to rebuild the styles. The template itself stays clean.",
      {table:[
        ["App","Use a template","Save your own"],
        ["Google Docs app (phone)","**+** → **Choose template**","Keep a master document and make copies of it: **⋮** → **Share & export** → **Make a copy**"],
        ["Google Docs (computer)","The **Template gallery** on the Docs home screen","Work and school accounts can add to the gallery; personal accounts keep a master and use **File → Make a copy**"],
        ["Word","**File → New**","**File → Save As** → **Word Template (.dotx)** (desktop)"],
        ["LibreOffice Writer","**File → New → Templates**","**File → Templates → Save as Template** (an .ott file)"],
        ["Pages","The template chooser when you create a document","**File → Save as Template**"]
      ]},
      "Check a ready-made template before you rely on it. Some use tables to place things side by side, which hurts accessibility (Lesson 5).",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "In the Google Docs app, tap **+** → **Choose template** and open a letter or report template. Tap in its biggest line and open **A** (Format) → **Text** to see the style name. Look for placeholder text such as a name or date in brackets.",
      "**Expected result:** in most templates, the main lines use real styles (Title or a Heading) rather than big text, and there are placeholders to replace. If your app has no **Choose template**, use a computer: the Template gallery is at the top of docs.google.com. You can delete the copy afterwards."
    ]},
    {h:"Word count", body:[
      "[[word-count|Word count]] matters when there’s a limit, such as a grant application, an essay or a 250-word summary. Select some text first to count only that part.",
      {table:[
        ["App","Word count"],
        ["Google Docs app (phone)","**⋮** → **Word count**"],
        ["Google Docs (computer)","**Tools → Word count**, or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:C]]"],
        ["Word","**Review → Word Count**, or the count at the bottom of the window"],
        ["LibreOffice Writer","**Tools → Word Count**, or the count at the bottom of the window"],
        ["Pages (Mac)","The **View** button → **Show Word Count**"]
      ]},
      "Apps count slightly differently. Google Docs, for example, leaves out headers, footers and footnotes. If a limit is strict, check what the organization counts.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      "In your practice document, tap **⋮** → **Word count** and note the total. Then select only the sentence **Keep the paths clear and pull up weeds every week.** and check the word count again.",
      "**Expected result:** the total depends on what you have added during the unit. The selected sentence counts **10 words**."
    ]},
    {h:"File size: pictures are the heavy part", body:[
      "Text takes up very little space, but pictures take a lot. A photo straight from a phone is often 2 to 5 [[megabyte|megabytes]] (MB). A document with a dozen of them can be tens of megabytes: too big for some email systems and slow to open on a phone. Unit 1’s {{file-size-units}} entry explains the units.",
      {ex:"Kenji’s newsletter has 12 photos, each about 4 MB straight from his phone:\n12 × 4 = 48 MB, before any text.\n\nCompressed for screen and print, each photo drops to about 0.3 MB:\n12 × 0.3 = 3.6 MB in total.\nThe newsletter looks the same on a screen and is easy to email.", label:"Worked example: why compress pictures", mono:true},
      {h:"Your turn 3 · works on a phone · about 3 minutes"},
      "Use your phone’s calculator. Sione’s report has 18 photos of about 3.5 MB each. **(a)** Roughly how many megabytes do the photos add? **(b)** After compressing, each is about 0.25 MB. How many megabytes now?",
      {h:"Answer to Your turn 3"},
      {table:[
        ["Question","Working","Answer"],
        ["(a) Before","18 × 3.5","**63 MB**"],
        ["(b) After","18 × 0.25","**4.5 MB**"]
      ]},
      {h:"How to make pictures smaller"},
      "Shrink pictures before or after you insert them. Word has **Picture Format → Compress Pictures** (desktop), LibreOffice has **Compress** on a picture’s right-click menu, and Pages has **File → Reduce File Size**. PDF exports often let you choose a lower picture quality too. Google Docs has no compress command, so insert smaller photos to begin with: crop them, or resize them in a photo app first."
    ]},
    {h:"Mail merge in one picture", body:[
      "**Mail merge** makes many personal copies of one document: letters, certificates, envelopes or labels. It combines two things:",
      {list:[
        "A **data source**: a list with one row per person and one column per detail, usually a spreadsheet table (Unit 9) or a contacts list.",
        "A **main document**: the letter, with placeholders called [[merge-field|merge fields]] such as «First name» or «Plot»."
      ]},
      "The app makes one copy of the main document for each row, and fills each field from that row. Make the data source first: its header row gives the field names that you insert into the letter. Then write the main document and insert the fields. Before you print or send, preview a few copies, including one for a row with an empty cell (a **missing value**, such as a member with no plot number), to see how the letter reads with a gap.",
      {ex:"Main document:\nDear «First name», your plot «Plot» is renewed until «End date».\n\nData source:\nFirst name | Plot | End date\nAmara      | B4   | 2027-03-31\nKenji      | A1   | 2027-03-31\n\nResult: two letters.\nDear Amara, your plot B4 is renewed until 2027-03-31.\nDear Kenji, your plot A1 is renewed until 2027-03-31.", label:"Worked example: a two-letter merge", mono:true},
      "Where to find it: in desktop Word, the **Mailings** tab (not in Word for the web). In LibreOffice, **Tools → Mail Merge Wizard**. In Pages, the **Document** sidebar → **Mail Merge**. Google Docs has no built-in mail merge for documents, though add-ons exist; Gmail has a mail merge for emails on some paid Google Workspace plans. The {{mail-merge}} Codex entry walks through it.",
      {h:"Your turn 4 · works on a phone · about 4 minutes"},
      "Here is a main document and a data source. Write out, on paper or in a notes app, the letter that the merge makes for the **second** row.",
      {code:"Main document:\nHello «Name», your «Item» is ready. Please collect it from «Place» by «Day».\n\nData source:\nName  | Item         | Place      | Day\nMei   | seed order   | the shed   | Friday\nTomás | new key      | the office | Monday\nFatima| plot sign    | the shed   | Saturday", lang:"txt", label:"A small merge"},
      {h:"Answer to Your turn 4"},
      {table:[
        ["Row","The letter the merge makes"],
        ["2 (Tomás)","Hello Tomás, your new key is ready. Please collect it from the office by Monday."]
      ]},
      "Each field is replaced by the value in the same column of that row. The header row (Name, Item, Place, Day) is not a person: it names the fields."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A template is just last month’s document.”** Reusing an old document copies its old content and risks overwriting it. A template gives a clean copy each time.",
        "**“Text makes files big.”** Text is tiny. Pictures are almost always the reason a document is large.",
        "**“Mail merge sends emails.”** It can, but mostly it makes documents: letters, certificates, labels.",
        "**“The header row of the data source makes a letter too.”** It names the merge fields. Each row below it makes one copy."
      ]}
    ]}
   ],
   try:[
    {id:"t1u8-l11-x1", after:1, type:"mcq", q:"Lucía’s grant application allows 250 words for the summary section, but her whole document is 1,900 words. How does she check the summary alone?", options:[
      {t:"Select just the summary, then open the word count", ok:true, why:"With text selected, the word count shows the count for the selection (and usually the whole document too)."},
      {t:"Divide 1,900 by the number of sections", why:"Sections differ in length, so that gives a guess, not a count."},
      {t:"Count the lines and multiply by ten", why:"Line lengths vary. The app can count exactly."},
      {t:"Export a PDF and look at its file size", why:"File size measures storage, not words."}
    ]},
    {id:"t1u8-l5-x3", after:2, type:"number", q:"Kenji’s report contains 15 photos of about 3.2 MB each, straight from his phone. Roughly how many megabytes do the photos add to the file?", answer:48, tol:1, unit:"MB", why:"15 × 3.2 MB = 48 MB. That’s why compressing pictures matters: at around 0.3 MB each, the same photos would add only about 4.5 MB.", wrongs:[
      {v:18.2, tol:0.5, why:"That adds 15 and 3.2 instead of multiplying. Each of the 15 photos adds 3.2 MB."},
      {v:4.8, tol:0.3, why:"That’s ten times too small: 15 × 3.2 is 48, not 4.8."},
      {v:480, tol:5, why:"That’s ten times too big: 15 × 3.2 is 48."}
    ], hint2:"Multiply the number of photos by the size of each one."},
    {id:"t1u8-l11-x2", after:3, type:"order", q:"Put the steps of a mail merge for club membership letters in order.", items:[
      {t:"Make a spreadsheet with a header row and one row per member", why:"The data source comes first: each row becomes one letter, and the header row names the fields."},
      {t:"Write the letter as the main document", why:"The main document is the text that every member gets."},
      {t:"Insert merge fields such as «First name» where each detail goes", why:"The fields mark where each row’s values will appear."},
      {t:"Preview a few letters, including one with a missing value", why:"Checking a few catches empty fields or odd spacing before you make them all."},
      {t:"Finish the merge, then print or send", why:"Only now does the app make one letter per row."}
    ]},
    {id:"t1u8-l11-x3", after:3, type:"sort", q:"Template or mail merge?", buckets:["Template","Mail merge"], items:[
      {t:"Monthly meeting minutes that should always look the same", b:0, why:"One new document each month, written by a person: a template gives the same styles and layout every time."},
      {t:"Name badges for 120 people at a conference", b:1, why:"The same layout filled with a different name from a list: mail merge."},
      {t:"A standard letterhead for any letter the club writes", b:0, why:"A clean starting copy with the logo and styles: a template."},
      {t:"Renewal letters to 80 plot holders, each with their own plot and date", b:1, why:"One letter plus a list with one row per person: mail merge."}
    ]}
   ],
   apply:{intro:"Set up two time-savers you’ll use again.", tasks:[
     {t:"Make a reusable starting copy and check a word count (works on a phone, about 15 minutes)", app:{
       google:["Set up a document with your styles, page setup and footer, and delete the content you don’t want to repeat. Add placeholders such as “[Date]”.","Name it clearly, for example **TEMPLATE meeting minutes**. Each time, make a copy (**⋮ → Share & export → Make a copy** on a phone, **File → Make a copy** on a computer) instead of editing the master.","Open the word count: **⋮ → Word count** on a phone, **Tools → Word count** on a computer. Select one paragraph and check again."],
       ms:["Set up a document with your styles, page setup and footer, and delete the content you don’t want to repeat.","In desktop Word, choose **File → Save As** and pick **Word Template (*.dotx)** as the type. (Word for the web doesn’t save .dotx files; keep a master document and make copies instead.)","Open a normal document and choose **Review → Word Count**. Select one paragraph and check again."],
       libre:["Set up a document with your styles, page setup and footer.","Choose **File → Templates → Save as Template**, give it a name and a category, and save.","Choose **Tools → Word Count**, or look at the count at the bottom of the window."],
       apple:["Set up a document with your styles, page setup and footer.","Choose **File → Save as Template** and add it to the template chooser.","Click the **View** button in the toolbar and choose **Show Word Count**."]
     }},
     {t:"Shrink the pictures in a document (needs a computer for most apps, about 10 minutes)", appNote:"Google Docs has no compress command. Crop or resize large photos in a photo app before you insert them, then insert the smaller copies. Your phone’s photo app can crop, so this part works on a phone.", app:{
       ms:["Note the file size (in File Explorer on Windows 11, or **File → Info**).","Select a picture, then **Picture Format → Compress Pictures**. Clear **Apply only to this picture**, choose a resolution such as **Web (150 ppi)**, and click **OK**.","Save, and compare the file size."],
       libre:["Note the file size.","Right-click a picture and choose **Compress**. Lower the quality or resolution and click **OK**. Repeat for large pictures.","Save, and compare the file size."],
       apple:["Note the file size.","Choose **File → Reduce File Size**, choose the options and click **Reduce**.","Compare the file size."]
     }}
   ], proof:"A clean starting copy you can reuse, a word count for part of a document, and a document whose pictures are no bigger than they need to be."},
   read:[
     {book:"wss", where:"Section 5.1 “Creating Different Document Types in Microsoft Word” (templates) and Section 5.4 “Creating Different Document Types in Google Docs”"},
     {book:"wss", where:"Section 5.2 “Mail Merge in Microsoft Word”"}
   ]
  }
  ],
  checkpoint:["t1u8-q02","t1u8-q05","t1u8-q12","t1u8-q16","t1u8-q20","t1u8-q23","t1u8-q30","t1u8-q33","t1u8-q37","t1u8-q40","t1u8-q41","t1u8-q44"],
  cpBank:[
    {id:"t1u8-cp01", lesson:"t1u8-l1", level:1, q:"In Marta’s report, “Introduction” uses Heading 1. “Background” is a smaller section inside the Introduction. Which style should “Background” use?", options:[
      {t:"Heading 1", why:"Heading 1 is for main sections. “Background” is inside one, so it belongs a level down."},
      {t:"Heading 2", ok:true, why:"A section inside a Heading 1 section is a Heading 2. Choose the level by its place in the outline."},
      {t:"Heading 3", why:"Going from Heading 1 straight to Heading 3 skips a level, which confuses screen-reader users."},
      {t:"Normal text made bold", why:"Bold Normal text only looks like a heading. It won’t appear in the navigation pane or table of contents."}
    ]},
    {id:"t1u8-cp02", lesson:"t1u8-l2", level:1, q:"Ngozi lives in a country that uses A4 paper. A colleague sends a form designed on US Letter. When Ngozi prints it at full size, a strip down one side is cut off. What is the cause?", options:[
      {t:"Her printer is running low on ink, so part of the page is blank", why:"Low ink makes printing faint or streaky. It doesn’t cut off a strip of the page."},
      {t:"The form uses too many heading styles", why:"Heading styles don’t change the paper size. The page frame was set for a different sheet."},
      {t:"The form has too few page breaks", why:"Page breaks decide where new pages start. They don’t change the size of each page."},
      {t:"Letter and A4 are different sizes, so the page doesn’t fit", ok:true, why:"Letter is wider and shorter than A4, so a Letter page printed on A4 loses a strip at the side (or has to be squeezed). Setting the paper size the reader uses avoids this."}
    ]},
    {id:"t1u8-cp03", lesson:"t1u8-l3", level:1, q:"Kofi is writing a list of things to bring to a picnic. The order doesn’t matter. Which kind of list fits best?", options:[
      {t:"A bulleted list made with the list feature", ok:true, why:"Use bullets when order and count don’t matter. A real list also indents neatly and is announced by screen readers."},
      {t:"A numbered list made with the list feature", why:"Numbers suggest order or steps people refer to. A picnic list has no order."},
      {t:"Lines that start with typed hyphens", why:"Typed hyphens only look like a list. They don’t indent properly or get announced as a list."},
      {t:"A table with one item per row", why:"Tables are for data with several attributes. A simple list of items needs a list."}
    ]},
    {id:"t1u8-cp04", lesson:"t1u8-l1", level:2, q:"In the navigation pane of Ruth’s report, “Costs” appears as a main section. It should go inside the “Budget” section, which uses Heading 1. What is the right fix?", options:[
      {t:"Make the “Costs” text smaller by hand", why:"Changing the size by hand doesn’t change its level. The navigation pane follows heading styles, not looks."},
      {t:"Change “Costs” from Heading 1 to Heading 2", ok:true, why:"The pane shows the outline built from heading styles. With the right level, “Costs” moves under “Budget” automatically."},
      {t:"Add empty lines before “Costs”", why:"Empty paragraphs add nothing to the outline and cause layout problems."},
      {t:"Delete the navigation pane and type a table of contents", why:"A typed table of contents gets out of date. Fixing the style corrects the pane and any automatic table of contents."}
    ]},
    {id:"t1u8-cp05", lesson:"t1u8-l7", level:2, q:"In Word, Anil’s report has a cover page and a contents page. These should show no page numbers, and numbering should start at 1 on the Introduction. What should he do?", options:[
      {t:"Type the page numbers into the footer by hand, starting at 1 on the Introduction", why:"Typed numbers are wrong as soon as pages move. Page numbers should be fields the app keeps up to date."},
      {t:"Check “Different first page” and nothing else", why:"That only removes the number from the cover. The contents page would still be numbered, and the Introduction wouldn’t start at 1."},
      {t:"Add a section break before the Introduction, unlink its footer, start at 1", ok:true, why:"A next-page section break starts a new section, which can have its own footer and restart page numbers at 1. Turning off “Link to Previous” keeps the earlier pages unnumbered."},
      {t:"Delete the footer on the cover and contents pages", why:"While the footers are linked, deleting one deletes it everywhere. A section break separates the two parts."}
    ]},
    {id:"t1u8-cp06", lesson:"t1u8-l3", level:2, q:"Elena’s volunteer table runs over four pages. On pages 2 to 4, readers can’t tell which column is which, and a screen-reader user hears cell contents with no column names. What fixes both problems?", options:[
      {t:"Make the first row bold and a bigger size", why:"Bold only changes the look. Screen readers and page breaks don’t treat it as a header."},
      {t:"Add an empty row between each group of volunteers", why:"Blank rows confuse people moving cell by cell. They don’t name the columns."},
      {t:"Split the table into four separate tables, each with a typed title", why:"That makes the data harder to use. Marking and repeating a header row keeps one clear table."},
      {t:"Mark the first row as a header row that repeats on each page", ok:true, why:"A real header row lets screen readers announce the column names. Repeating it shows the headings at the top of every page."}
    ]},
    {id:"t1u8-cp07", lesson:"t1u8-l9", level:2, q:"Two days ago, Rafael’s co-author deleted a whole section from their shared online document. Tracking was not on. How can Rafael get the section back?", options:[
      {t:"Switch the view to All Markup to show the deleted text", why:"All Markup shows tracked changes. Since tracking was off, there are none to show."},
      {t:"Copy the section back from an earlier version in version history", ok:true, why:"Version history saves snapshots of the whole document over time. It works even when tracking wasn’t on."},
      {t:"Turn on Track Changes now to see what the co-author deleted", why:"Tracking records only edits made after it is turned on. It can’t show earlier changes."},
      {t:"Accept all suggestions", why:"There are no suggestions to accept, because tracking was off. Accepting all changes is also risky."}
    ]},
    {id:"t1u8-cp08", lesson:"t1u8-l5", level:2, q:"A newsletter heading is 20 point text. A contrast checker gives its colors a ratio of 3.4:1. Under WCAG 2.2 level AA, does it pass?", options:[
      {t:"Yes: large text (18 point or more) needs only 3:1", ok:true, why:"Large text needs at least 3:1, and 3.4:1 is above that. Normal-size body text would need 4.5:1."},
      {t:"No, because all text, whatever its size, needs at least 4.5:1", why:"4.5:1 is for normal-size text. Large text, at least 18 point or 14 point bold, needs 3:1."},
      {t:"No, because all text needs at least 7:1", why:"7:1 is the stricter AAA level. Level AA asks for 3:1 for large text."},
      {t:"Contrast rules apply only to websites, not documents", why:"Low contrast is hard to read in any document. Guidance for documents uses the same idea."}
    ]},
    {id:"t1u8-cp09", lesson:"t1u8-l2", level:3, q:"Rosa’s 20-chapter handbook uses Heading 1 for chapter titles. Every chapter should start on a new page, even after more editing. What is the most reliable way?", options:[
      {t:"Press Enter until each chapter title reaches the top of a page", why:"Empty paragraphs move as soon as text above changes, leaving titles mid-page or blank pages."},
      {t:"Insert a continuous section break before every chapter", why:"A continuous section break starts a new section on the same page, so the chapter title wouldn’t move to a new page."},
      {t:"Turn on “Page break before” in the Heading 1 style", ok:true, why:"Setting it once in the style means every Heading 1 starts a new page by itself, however the text changes. Google Docs, Word and LibreOffice all have this setting."},
      {t:"Switch the document to pageless format", why:"Pageless documents have no pages at all, so chapters can’t start on a new one."}
    ]},
    {id:"t1u8-cp10", lesson:"t1u8-l3", level:3, q:"Abena built her résumé as a two-column table: skills on the left, jobs on the right. She will upload it to a system that may use a screen reader. What is the best change?", options:[
      {t:"Keep the table but make its borders invisible", why:"Hiding the borders doesn’t change how it is read. Screen readers still read it cell by cell, often in the wrong order."},
      {t:"Rebuild it without a table, using heading styles for its sections", ok:true, why:"Tables are for data, not layout. Real headings and normal text keep a clear reading order for screen readers and phones."},
      {t:"Turn the whole résumé into one image", why:"An image of text can’t be read by screen readers or searched. It makes the résumé less accessible."},
      {t:"Add more empty rows so the sections are spaced out more clearly", why:"Blank rows add confusion for people moving cell by cell. The problem is using a table for layout."}
    ]},
    {id:"t1u8-cp11", lesson:"t1u8-l4", level:3, q:"Yusuf’s grant application has three reviewers’ tracked changes and several comments. It must go to the funder today as a final, fixed copy. What should he do?", options:[
      {t:"Switch to No Markup and send the .docx", why:"No Markup only hides changes. The funder could show them again, including deleted text and comments."},
      {t:"Accept All, then send the .docx with the comments still in it", why:"Accepting everything without checking can slip in unwanted edits, and the comments would still be in the file."},
      {t:"Send it as it is; funders expect to see the review", why:"Reviewers’ notes and old wording shouldn’t go to an outside reader. Clean the file first."},
      {t:"Settle every change and comment, then export a PDF", ok:true, why:"Accept or reject each change, resolve or delete the comments, and check with All Markup that nothing is left. A PDF of the clean file is a fixed copy that can’t be confused with the working file."}
    ]},
    {id:"t1u8-cp12", lesson:"t1u8-l11", level:3, q:"Leon’s newsletter has 20 photos of about 5 MB each. After compressing, each is about 0.4 MB. Members will read it on a computer screen, and some will print it. About how much do the photos add now, and what should he send?", options:[
      {t:"About 100 MB, as a PDF", why:"100 MB is the size before compressing (20 × 5). After compressing, it is 20 × 0.4 = 8 MB."},
      {t:"About 8 MB, as an editable .docx", why:"8 MB is right, but members only need to read or print it. A PDF looks the same everywhere and can’t be changed by accident."},
      {t:"About 8 MB, as a PDF", ok:true, why:"20 × 0.4 = 8 MB, small enough to email. A PDF suits a final version for reading and printing."},
      {t:"About 0.4 MB, as a PDF", why:"0.4 MB is the size of one photo. Twenty photos add about 8 MB."}
    ]},
  ],
  codex:[
   {id:"styles-headings", title:"Styles and headings", aka:["paragraph styles","heading styles","Heading 1","document outline","table of contents"], tags:["documents","structure"],
    summary:"Named formatting that says what text is, so headings, the outline, the table of contents and accessibility all work from one source.",
    levels:{
     starter:[
      "A [[style]] is a saved set of formatting with a name, such as **Heading 1** or **Normal**. Instead of making each heading big and bold by hand, you give it the Heading 1 style. Every Heading 1 then looks the same, and if you change the style, all of them change at once.",
      "Styles also tell your app what each paragraph **is**. That’s why styled headings can appear in a clickable map of the document (the navigation pane or outline), in an automatic table of contents, as bookmarks in a PDF, and as headings that screen-reader users can jump between.",
      "Use **Heading 1** for main sections, **Heading 2** for the sections inside them, and **Heading 3** below that. Don’t skip a level, and don’t choose a level because of its size: if a heading looks too big or small, change the style.",
      {key:"Format by saying what something is, not how it should look."}
     ],
     builder:[
      {table:[["App","Apply a heading","See the outline","Insert a TOC"],["Word","**Home** → Styles gallery ([[kbd:Ctrl]]+[[kbd:Alt]]+[[kbd:1]])","**View → Navigation Pane**","**References → Table of Contents**"],["Google Docs","Style box or **Format → Paragraph styles** ([[kbd:Ctrl]]+[[kbd:Alt]]+[[kbd:1]])","**View → Show outline**","**Insert → Page elements → Table of contents**"],["LibreOffice Writer","**Styles** menu ([[kbd:Ctrl]]+[[kbd:1]])","**View → Navigator** ([[kbd:F5]])","**Insert → Table of Contents and Index**"],["Pages","**Format → Text** → paragraph style menu","**View** button → **Table of Contents**","**Insert → Table of Contents**"]]},
      "Change a style rather than individual headings: in Word, right-click the style → **Modify**; in Google Docs, format one heading, then **Format → Paragraph styles → Heading N → Update to match**; in LibreOffice, right-click the style in the Styles sidebar ([[kbd:F11]]) → **Edit Style**; in Pages, change one, then click **Update** beside the style name.",
      "Update the table of contents before sharing: **References → Update Table** in Word, **Refresh** in Google Docs, **Update Index** in LibreOffice. Pages updates its TOC automatically.",
      "Spacing between paragraphs belongs in the style (space before and after), not in empty paragraphs. Turn on formatting marks to find empty ¶ marks, typed spaces and tab chains.",
      "**Pasting brings formatting with it.** Text pasted from a web page or another document often arrives with its own fonts and styles. Paste without formatting instead ([[kbd:Ctrl]]+[[kbd:Shift]]+[[kbd:V]] in Google Docs; **Keep Text Only** in Word’s paste options; [[kbd:Ctrl]]+[[kbd:Alt]]+[[kbd:Shift]]+[[kbd:V]] in LibreOffice), then apply your own styles."
     ],
     pro:[
      "Technically, each heading style carries an **outline level** (1–9 in Word and LibreOffice; Google Docs offers Heading 1–6). The navigation pane, TOC, PDF bookmarks and tagged PDF structure all read that level, not the font size. You can also give a custom style an outline level, or (in LibreOffice’s TOC dialog) assign extra styles to TOC levels with **Additional Styles**.",
      {list:["**Style inheritance:** in Word and LibreOffice, styles are usually based on other styles (Heading 2 on Heading 1, or headings on a common base). Change the base font and everything built on it follows.","**Paragraph vs character styles:** paragraph styles apply to whole paragraphs; character styles (such as Emphasis or Strong) to selected words. Using Strong instead of direct bold makes emphasis consistent and changeable.","**Pagination settings in styles:** set Heading 1 to “page break before” and all headings to “keep with next”, so chapters start on new pages and headings never sit alone at the bottom of a page.","**Heading numbering:** numbered headings (1, 1.1, 1.2) should come from the app’s heading-numbering feature (LibreOffice: **Tools → Heading Numbering**; Word: multilevel lists linked to heading styles), not typed numbers, so they renumber when sections move.","**Templates carry styles:** define the styles once in a template and every document made from it inherits them (see {{templates}})."]},
      {tip:"When documents are pasted together from many sources, they collect stray styles and direct formatting. Pasting as plain text, then applying your own styles, is often faster than cleaning up."}
     ]
    },
    related:["page-layout","document-accessibility","templates","pdf-export"],
    read:[{book:"wss", where:"Section 3.3 “Formatting Document Content in Microsoft Word”: “Headings”; Section 4.3 “Managing Long Documents in Microsoft Word”: “Table of Contents”"}],
    sources:[{t:"Microsoft Support: Insert a table of contents", url:"https://support.microsoft.com/en-us/word/training/insert-a-table-of-contents"},{t:"Google Docs Editors Help: Add a title, heading, or table of contents in a document", url:"https://support.google.com/docs/answer/116338?hl=en&co=GENIE.Platform%3DDesktop"},{t:"LibreOffice Help: Creating a Table of Contents", url:"https://help.libreoffice.org/latest/en-US/text/swriter/guide/indices_toc.html"}], checked:"2026-11"},

   {id:"page-layout", title:"Page layout: size, margins, breaks and sections", aka:["page setup","A4","US Letter","margins","section break","page break","headers and footers","page numbers"], tags:["documents","layout"],
    summary:"The page frame (paper size, orientation, margins), breaks that let text flow, sections for different settings, and headers, footers and page numbers.",
    levels:{
     starter:[
      "Every page-based document has a frame: the **paper size**, the [[orientation]] (portrait or landscape), and the [[margin|margins]] around the text. Most of the world uses **A4** paper (210 × 297 mm); the United States, Canada and some other countries mostly use **US Letter** (8.5 × 11 in). Set the size to what your readers will print on.",
      "Text in a document flows from page to page by itself. Work with that flow: use a [[page-break|page break]] to start a new page, not a row of empty lines, and use a [[section-break|section break]] when part of the document needs different settings, such as one landscape page.",
      "Page numbers go in the [[header-footer|header or footer]] as an automatic field, never typed by hand. And don’t line things up with spaces: their width changes with the font. Use tab stops, tables or columns."
     ],
     builder:[
      {table:[["App","Size, orientation, margins","Section break","Page numbers"],["Word","**Layout → Size / Orientation / Margins**","**Layout → Breaks** (desktop only)","**Insert → Page Number**"],["Google Docs","**File → Page setup** (Pages, not Pageless)","**Insert → Break → Section break**","**Insert → Page elements → Page number**"],["LibreOffice Writer","**Format → Page Style → Page**","Manual break with another page style","**Insert → Page Number**"],["Pages","**Document** sidebar → **Document** tab","**Insert → Section Break**","In the header or footer"]]},
      "A page break is [[kbd:Ctrl]]+[[kbd:Enter]] in Word, Google Docs and LibreOffice on Windows, or **Insert → Page Break** (Google Docs: **Insert → Break → Page break**) in all four apps.",
      "Section breaks: **Next page** starts the new section on a new page; **Continuous** starts it on the same page (handy for changing the number of columns). Each section can have its own orientation, margins, columns, headers and footers, and page numbering.",
      "In Word, a new section’s headers and footers start linked to the previous section (“Link to Previous”); unlink them before making them different. In Google Docs, headers, footers, page numbers, columns and page setup options aren’t available in **pageless** format.",
      "For aligned lists such as price lists, use one tab and a **tab stop** (right-aligned, with dot leaders), or a table.",
      "**Columns:** **Layout → Columns** in Word, **Format → Columns** in Google Docs and LibreOffice, the **Format** sidebar → **Layout** → **Columns** in Pages. A **column break** (Google Docs: **Insert → Break → Column break**; Word: **Layout → Breaks → Column**) moves the next text to the top of the next column. To change columns for only part of a page, put it in its own section with continuous section breaks."
     ],
     pro:[
      "LibreOffice handles page settings through **page styles** rather than section breaks: each page style (Default Page Style, First Page, Left Page, Right Page, Landscape, and any you create) holds paper size, margins, headers, footers and columns. A manual page break can switch to another page style, and a page style can name its **Next style** (First Page → Default Page Style), which is how a different first page works.",
      {list:["**Different first page / odd and even pages:** Word and Google Docs have checkboxes in the header options; Google’s different odd and even option applies to the whole document. Pages and LibreOffice use per-section or per-page-style settings.","**Restarting numbers:** usually needs a new section (Word, Pages, Google Docs). In LibreOffice, a paragraph’s **Text Flow** settings can insert a break with a page style and a new page number.","**Mirror margins and gutters** add space on the binding side for printed booklets.","**Printer limits:** most printers can’t print to the very edge, so very small margins can clip text.","**Widow and orphan control** and **keep with next / keep lines together** stop single lines or headings being stranded at a page boundary; they’re paragraph settings, best set in styles.","**Paper size and PDF:** a PDF keeps its page size. A Letter PDF printed on A4 needs “fit to page” (slight shrinking) or loses an edge."]},
      {tip:"When a layout misbehaves, turn on formatting marks (and, in Google Docs, **View → Show section breaks**). Most mysteries are a hidden break, a typed space or an empty paragraph."}
     ]
    },
    related:["styles-headings","lists-tables-images","pdf-export"],
    read:[{book:"wss", where:"Section 3.2 “Formatting Document Layout in Microsoft Word”; Section 3.7 “Formatting Layout and Content in Google Docs”"}],
    sources:[{t:"Microsoft Support: Insert a section break", url:"https://support.microsoft.com/en-us/word/insert-a-section-break"},{t:"Google Docs Editors Help: Change page settings on Google Docs", url:"https://support.google.com/docs/answer/10296604?hl=en&co=GENIE.Platform%3DDesktop"},{t:"LibreOffice Help: Page Numbers", url:"https://help.libreoffice.org/latest/en-US/text/swriter/guide/pagenumbers.html"}], checked:"2026-11"},

   {id:"lists-tables-images", title:"Lists, tables and images", aka:["bulleted list","numbered list","header row","text wrapping","anchor","captions"], tags:["documents","structure"],
    summary:"Real lists that renumber themselves, tables for data with header rows, and images placed with predictable wrapping and captions.",
    levels:{
     starter:[
      "**Lists:** use the bulleted and numbered list buttons, not typed hyphens or numbers. Real lists renumber when you add a step, indent neatly, and are announced as lists by screen readers. Press [[kbd:Tab]] for a sub-item and [[kbd:Shift]]+[[kbd:Tab]] to go back.",
      "**Tables:** use them for data, where each row is one thing and each column one detail. Mark the top row as a **header row**. Don’t use tables just to put things side by side.",
      "**Images:** the safest placement is **in line with text**, where the picture moves with the text like a very big letter. Wrapped pictures are attached to a paragraph by an [[image-anchor|anchor]] and can jump pages when text changes. Add a [[caption]] for everyone and [[alt-text|alt text]] for people who can’t see the picture."
     ],
     builder:[
      {table:[["App","Header row","Wrap a picture","Caption"],["Word","**Table Design → Header Row**; the second **Layout** tab (next to Table Design) → **Repeat Header Rows**","**Layout Options** button","**References → Insert Caption** (desktop)"],["Google Docs","**Format → Table → Table options → Pin header row(s)**","Toolbar under the image","**Insert → Page elements → Inline caption** (rolling out from late 2026); otherwise type it below the image"],["LibreOffice Writer","Check **Heading** and **Repeat heading rows** when inserting","Right-click → **Wrap** or **Anchor**","**Insert → Caption**"],["Pages","**Format → Table → Headers & Footer**","**Format → Arrange → Text Wrap**","**Format → Style → Caption**"]]},
      "Keep data tables simple: one header row, no merged or split cells, no empty rows or columns for spacing. If a table is complex, consider splitting it into two simpler tables.",
      "Word’s **Layout Options** offer **Move with text** (the picture moves when text is added above it) or **Fix position on page**. With formatting marks on, Word shows the anchor icon for wrapped pictures; in-line pictures have no anchor.",
      "Captions made with a caption tool number themselves (Figure 1, Figure 2) and can build a **table of figures**. Microsoft lists captions as a desktop-only feature in Word, so type the caption as text in Word for the web. Google Docs began rolling out a caption tool in November 2026 (**Insert → Page elements → Inline caption**); until it reaches you, type the caption as text there too.",
      "**Numbering control:** to restart a numbered list at 1, or continue the numbering from an earlier list, right-click a number: Word offers **Restart at 1** and **Continue Numbering**, and Google Docs offers **Restart numbering**. Never retype numbers to fix a list."
     ],
     pro:[
      {list:["**List levels and styles:** numbered lists can be tied to styles (Word’s list styles, LibreOffice’s list styles), so every procedure in a manual numbers the same way. Restarting or continuing numbering is a list setting, not retyping.","**Tables and phones:** tables don’t reflow on narrow screens the way paragraphs do. For documents mainly read on phones, prefer short tables, or lists of label: value pairs.","**Header columns:** some tables need a header **column** too (a schedule with days down the side). Pages can add header columns; Word’s Table Design has a **First Column** option.","**Table summaries:** a sentence before a complex table (“The table lists each plot’s size and tenant”) helps everyone, and long tables benefit from a caption.","**Anchors and wrapping in LibreOffice:** anchoring **As Character** keeps an image in the text flow; **To Paragraph** and **To Character** let text wrap; **To Page** fixes it on a page.","**Image resolution:** pictures straight from a phone are much larger than a page needs. Compress them (see {{document-file-formats}}) so the file stays small."]},
      {tip:"If a picture keeps misbehaving, switch it to in line, put it in its own paragraph, and use the paragraph’s alignment (center) to place it. Most layout problems disappear."},
      "Screen readers usually announce a table’s size (“table with 4 rows and 3 columns”) and then read cell by cell, using the header row to say which column each cell belongs to. That only works if the table is a real, simple table with its header row marked."
     ]
    },
    related:["alt-text","page-layout","document-accessibility"],
    read:[{book:"wss", where:"Section 4.2 “Working with Graphics and Text Tools in Microsoft Word”; Section 4.5 “Working with Graphics and Text Tools in Google Docs”"}],
    sources:[{t:"Microsoft Support: Wrap text and move pictures in Word", url:"https://support.microsoft.com/en-us/word/wrap-text-and-move-pictures-in-word"},{t:"Google Docs Editors Help: Add and edit tables", url:"https://support.google.com/docs/answer/1696711?co=GENIE.Platform%3DDesktop&hl=en"},{t:"Apple Support: Add a caption or title to objects in Pages on Mac", url:"https://support.apple.com/guide/pages/add-a-caption-or-title-taneb1d1f4a5/mac"}], checked:"2026-11"},

   {id:"alt-text", title:"Alt text", aka:["alternative text","image description","decorative images"], tags:["accessibility","images"],
    summary:"A short written description of an image, read aloud by screen readers in place of the picture.",
    levels:{
     starter:[
      "[[alt-text|Alt text]] (alternative text) is a description attached to an image. It isn’t shown on the page. A [[screen-reader|screen reader]] reads it aloud instead of the picture, so people who can’t see the image still get its meaning.",
      "Good alt text says what the picture shows **and why it’s there**, in a sentence or two. Imagine phoning someone and replacing the picture with one sentence: what would you say?",
      {list:["Weak: “photo”, “image1.jpg”, “chart”.","Better: “Bar chart: water use peaked at 9 m³ in July and fell to 3 m³ by October.”"]},
      "Purely decorative images, such as a border or a flourish, should be **marked as decorative** so screen readers skip them. Word and LibreOffice have a Decorative checkbox; in an app without one, leave the description empty.",
      "Alt text isn’t only for screen readers. It can also appear when an image fails to load, and it travels with the image when the document is exported to a tagged PDF."
     ],
     builder:[
      {table:[["App","Where"],["Word","Right-click → **View Alt Text**, or **Picture Format → Alt Text**; **Mark as decorative** checkbox"],["Google Docs","Select the image → **Image options → Alt text** ([[kbd:Ctrl]]+[[kbd:Alt]]+[[kbd:Y]]; Mac [[kbd:Cmd]]+[[kbd:Option]]+[[kbd:Y]])"],["LibreOffice Writer","**Format → Alt Text** (older versions: **Format → Image → Properties → Options**): **Text** (short), **Alt Text** (longer), **Decorative**"],["Pages","**Format** sidebar → **Image** tab → **Description**"]]},
      {list:["**Don’t start with “image of”**: screen readers already say it’s an image.","**Context decides.** The same photo of a shed might be “The tool shed by the main gate” in a handbook and “The shed after the storm, roof missing” in an insurance claim.","**Text in images:** include it in the alt text, or better, put it in the document as real text.","**Charts and diagrams:** give the main message; put full data in a table or the text.","**Links on images:** describe where the link goes, not the picture.","**AI suggestions:** some apps can generate alt text. Microsoft lets you approve it in the Alt Text pane; check it’s accurate and fits your purpose first."]},
      "**Test it yourself.** Turn on your device’s screen reader for a minute and listen to your document: Narrator on Windows ([[kbd:Win]]+[[kbd:Ctrl]]+[[kbd:Enter]]), VoiceOver on a Mac ([[kbd:Cmd]]+[[kbd:F5]]). Hearing “IMG_4021.jpg” read aloud makes the point better than any rule. Press the same keys to turn it off."
     ],
     pro:[
      "The W3C’s images guidance sorts images by job: **informative** (convey a fact or idea: describe it), **decorative** (no information: mark decorative, or an empty alt in web pages), **functional** (a linked image or button: describe the action), **images of text** (repeat the text), and **complex images** such as charts and maps (short alt text plus a longer description nearby).",
      {list:["**Length:** Microsoft suggests one or two sentences. Long descriptions belong in the body text or a linked description, so all readers benefit.","**Don’t repeat the caption:** if the caption already says “Figure 3: Plot map”, the alt text should say what the map shows, not the same words again.","**Exported PDFs:** alt text carries into tagged PDFs from Word, LibreOffice (with PDF/UA or tagged export) and Pages (descriptions are exported automatically). Check after export.","**Titles vs descriptions:** some apps also have a separate image **title** or name field. Screen readers may treat it differently; put the essential description in the main alt text field.","**Groups and SmartArt:** in Word, select the border of a chart or SmartArt graphic to give the whole thing alt text, not each piece."]},
      {tip:"Read your alt text aloud without looking at the picture. If it leaves you asking “so what?”, add the point the picture is making."}
     ]
    },
    related:["document-accessibility","lists-tables-images","pdf-export"],
    sources:[{t:"Microsoft Support: Add alternative text to a shape, picture, chart, SmartArt graphic, or other object", url:"https://support.microsoft.com/en-us/accessibility/office-accessibility/add-alternative-text-to-a-shape-picture-chart-smartart-graphic-or-other-object"},{t:"Google Docs Editors Help: Make your document, presentation, sheets & videos more accessible", url:"https://support.google.com/docs/answer/6199477?hl=en"},{t:"Apple Support: Add an image in Pages on Mac", url:"https://support.apple.com/guide/pages/add-an-image-tanb3bc78786/mac"}], checked:"2026-11"},

   {id:"track-changes-comments", title:"Comments, tracked changes and suggestions", aka:["track changes","suggesting mode","review","accept all","compare documents","redlining"], tags:["documents","collaboration"],
    summary:"Comments to discuss, tracked changes or suggestions to propose edits, and accept, reject and compare to decide what stays.",
    levels:{
     starter:[
      "A [[comment]] is a note in the margin: a question or remark that doesn’t change the text. [[track-changes|Track changes]] (in Google Docs, [[suggesting-mode|suggesting mode]]) records each edit with who made it and when, and shows it in color. Each one waits until the document’s owner **accepts** or **rejects** it.",
      "Use comments for questions and big ideas; use tracked changes or suggestions for small, specific fixes.",
      {warn:"Hiding markup (Word’s **No Markup**, Pages’ **Final** view) doesn’t remove it. Before you share a final version, accept or reject every change and remove or resolve every comment. Then check with all markup showing, or send a PDF."},
      "Comments can be **replied** to, making a thread, and **resolved** when they’re dealt with. Resolving hides a comment but keeps it in the document’s history; deleting removes it."
     ],
     builder:[
      {table:[["App","Turn on","Review"],["Word","**Review → Track Changes → For Everyone / Just Mine**","**Review → Next**, **Accept**, **Reject**"],["Google Docs","Mode menu (top right) → **Suggesting**","Click ✓ or ✗; **Tools → Review suggested edits**"],["LibreOffice Writer","**Edit → Track Changes → Record**","**Edit → Track Changes → Manage**"],["Pages","**Edit → Track Changes**","Hover → **Accept** / **Reject**; review toolbar"]]},
      "Accept or reject one by one with **Next**. **Accept All** is fine for a trusted proofreader’s typo fixes, but one accepted change can alter a number or a meaning.",
      "**Compare** finds differences between two files when tracking wasn’t on: Word desktop **Review → Compare**, Google Docs **Tools → Compare documents** (which makes a third document of suggestions), LibreOffice **File → Compare Document**. Microsoft lists Compare as desktop-only.",
      "In Google Docs, people with **commenter** access can suggest; only editors can accept. Version history ({{version-history}}) is different again: it keeps snapshots of the whole document you can restore.",
      "**What you see is a choice.** Word’s **Display for Review** offers All Markup, Simple Markup, No Markup and Original; Pages offers Markup, Markup Without Deletions and Final. None of these accept or reject anything. Word’s **For Everyone** tracks all users’ edits, **Just Mine** only yours."
     ],
     pro:[
      {list:["**Filtering:** Word’s **Show Markup → Specific People** lets an author deal with one reviewer at a time; in Google Docs, each suggestion card names its reviewer.","**Locking tracking:** Word can lock Track Changes with a password (**Review → Track Changes → Lock Tracking**, desktop), so reviewers can’t switch it off; a document shared for review may already be locked.","**Formatting changes** can be tracked too, and in long documents create a lot of noise. Word’s Show Markup lets you hide formatting revisions while reviewing text.","**Pages and iCloud:** Apple notes that when a shared document has tracking on, people using Pages for iCloud can only view it, and you must resolve all changes before turning tracking off.","**Hidden data:** comments, tracked changes, document properties and earlier text can all travel with an editable file. Word’s **Inspect Document** (desktop: **File → Info → Check for Issues**) finds and removes them; exporting a clean PDF is another safeguard.","**Compare limits:** compare tools concentrate on text. Check layout details (columns, table widths, picture positions) by eye, and in Google Docs convert Word files to Google Docs before comparing."]},
      {tip:"Agree the rules of a review at the start: who edits directly, who only suggests, who decides, and the deadline. Most review chaos is a missing agreement, not a missing feature."},
      "**Who decides:** agree in advance that one person (usually the author or an editor) accepts and rejects, so two people don’t undo each other’s decisions."
     ]
    },
    related:["version-history","sharing-permissions","document-file-formats"],
    read:[{book:"wss", where:"Section 3.4 “Collaborative Editing and Reviewing in Microsoft Word”; Section 3.8 “Collaborative Editing and Reviewing in Google Docs”"}],
    sources:[{t:"Microsoft Support: Track changes in Word", url:"https://support.microsoft.com/en-us/office/track-changes-in-word-197ba630-0f5f-4a8e-9a77-3712475e806a"},{t:"Google Docs Editors Help: Suggest edits in Google Docs", url:"https://support.google.com/docs/answer/6033474?hl=en&co=GENIE.Platform%3DDesktop"},{t:"Apple Support: Track changes in Pages on Mac", url:"https://support.apple.com/guide/pages/track-changes-tan2685b84ff/mac"}], checked:"2026-11"},

   {id:"document-accessibility", title:"Accessible documents", aka:["accessibility checker","WCAG","contrast","link text","screen readers"], tags:["accessibility","documents"],
    summary:"Structure, alt text, clear links, enough contrast and simple tables, so documents work for screen readers, magnifiers, phones and print.",
    levels:{
     starter:[
      "An accessible document works for everyone: people using a [[screen-reader|screen reader]], people who zoom in or are color-blind, people reading on phones or in a second language, and people printing in black and white.",
      {list:["Use **heading styles** in order.","Give every informative image **alt text**; mark decorative ones as decorative.","Use **real lists** and **simple tables with header rows**.","Make **link text** say where it goes (“plot rental terms”, not “click here”).","Use **dark enough text**, and never color alone to show meaning.","Give the document a **title**."]},
      "Word and LibreOffice have a built-in [[accessibility-checker|accessibility checker]]. Google Docs and Pages don’t, so check by hand. Even with a checker, read it through yourself: checkers can’t judge meaning.",
      "None of this is extra work at the end: it’s what you get by using styles, real lists, simple tables and alt text from the start."
     ],
     builder:[
      {table:[["App","Checker"],["Word","**Review → Check Accessibility** (on current Word for Windows this opens the Accessibility Assistant; other versions list errors and warnings with suggested fixes)"],["LibreOffice Writer","**Tools → Accessibility Check**, sidebar panel linking to each issue, with **Fix** buttons for some; also runs on PDF/UA export"],["Google Docs","None built in; third-party add-ons exist"],["Pages","None built in; follow Apple’s accessibility guidance"]]},
      "**Contrast:** WCAG 2.2 Success Criterion 1.4.3 (level AA) requires a contrast ratio of at least **4.5:1** for normal text and **3:1** for large-scale text, defined as at least 18 point or 14 point bold. The stricter AAA level (SC 1.4.6) uses 7:1. Logos and purely decorative text are exempt. Use a contrast checker to test color pairs.",
      "**Tables:** Microsoft advises a simple structure for data only, with column headers, and no completely blank rows or columns. LibreOffice’s check flags split and merged cells.",
      "**Language and title:** set the document language (so screen readers pronounce it correctly) and a document title (LibreOffice: **File → Properties**; Word: **File → Info → Properties**).",
      "**Checking by hand** (essential in Google Docs and Pages, and a good final step everywhere): open the outline and check every heading is there, in order; select each image and read its description; read each link’s text on its own; look at colored text and ask whether it’s dark enough and whether color is the only signal; check each table has a header row."
     ],
     pro:[
      "WCAG (Web Content Accessibility Guidelines) was written for web content, but document checkers, public-sector rules in many countries and the PDF/UA standard all lean on it. Many organizations require documents they publish to meet WCAG level AA. Check your own organization’s or country’s rules rather than assuming.",
      {list:["**What checkers catch:** missing alt text, skipped headings, missing table headers, merged cells, low contrast, missing title or language, typed numbering, links shown as raw addresses (LibreOffice’s list).","**What they miss:** alt text that is present but useless, headings that don’t describe their sections, confusing instructions, reading order in complex layouts, meaning carried by color in images.","**Reading order:** floating text boxes and wrapped shapes can be read out of order. Keep important content in the main text flow.","**Tagged PDFs:** a document’s structure only reaches PDF readers if the export creates tags (Word’s “Document structure tags”, LibreOffice’s PDF/UA option). Pages exports image descriptions and the TOC automatically.","**Plain language:** short sentences, common words and defined terms help people with cognitive disabilities and second-language readers, and are part of good accessibility practice."]},
      {tip:"The fastest real-world test: navigate your document using only its headings (navigation pane or a screen reader’s heading list). If you can find everything, the structure is doing its job."}
     ]
    },
    related:["alt-text","styles-headings","pdf-export","lists-tables-images"],
    sources:[{t:"Microsoft Support: Improve accessibility with the Accessibility Checker", url:"https://support.microsoft.com/en-us/accessibility/office-accessibility/improve-accessibility-with-the-accessibility-checker"},{t:"LibreOffice Help: Accessibility Check", url:"https://help.libreoffice.org/latest/en-US/text/swriter/01/accessibility_check.html?DbPAR=WRITER"},{t:"W3C: Understanding Success Criterion 1.4.3: Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"}], checked:"2026-11"},

   {id:"document-file-formats", title:"Document file formats", aka:[".docx",".odt",".pages","PDF/A","Office Open XML","OpenDocument","file size"], tags:["documents","files"],
    summary:"Which document format to send or keep: .docx and .odt to edit, PDF to read, PDF/A to archive, and how to keep files small.",
    levels:{
     starter:[
      "**Editable formats** let the reader change the document: [[docx|.docx]] (Word’s format, the most widely accepted) and [[odt|.odt]] (OpenDocument, the open standard LibreOffice uses). Apple Pages saves **.pages** files, which people without Pages may not be able to open, so export to .docx or PDF when sharing. Google Docs keeps documents online; download a copy in another format to send it.",
      "**Fixed formats** keep the layout identical everywhere: [[pdf|PDF]] for final versions, and [[pdf-a|PDF/A]] for documents that must still open correctly many years from now.",
      "Keep your editable original. If something changes, edit the original and export a new PDF. Unit 2’s {{file-formats}} entry explains formats in general.",
      "Unsure? Send **.docx** when people need to edit, and **PDF** when they only need to read."
     ],
     builder:[
      {table:[["Format","Standard","Notes"],[".docx","Office Open XML (ECMA-376, ISO/IEC 29500)","Default in Word; opened and saved by Google Docs, LibreOffice and Pages, sometimes with small layout differences"],[".odt","OpenDocument (ISO/IEC 26300)","Default in LibreOffice; Word and Google Docs can open and save it"],[".pages","Apple’s own format","Pages can export to PDF, Word, EPUB, plain text, RTF and images"],["PDF","ISO 32000","Fixed layout for reading and printing"],["PDF/A","ISO 19005","Archive PDF: fonts and resources embedded, no encryption"]]},
      "**Saving and exporting:** Word: **File → Save As** (or **Save a Copy**) and choose a type. Google Docs: **File → Download**. LibreOffice: **File → Save As** for editable formats and **File → Export As** for PDF. Pages: **File → Export To**.",
      "**When formats convert,** complex layouts suffer most: unusual fonts, floating text boxes, advanced tables, macros and fields. Simple documents built with styles convert best. After converting, open the result and check it.",
      "**File size:** images are usually what makes documents large. Compress them: Word **Picture Format → Compress Pictures** (desktop), LibreOffice right-click → **Compress**, Pages **File → Reduce File Size**, and choose a lower image quality when exporting PDFs.",
      "**Downloads are copies.** Google Docs’ **File → Download** creates a separate file; later edits online don’t change it, and edits to the downloaded copy don’t reach the online document. The same is true of any exported PDF."
     ],
     pro:[
      {list:["**Older formats:** `.doc` is Word’s pre-2007 binary format; `.rtf` (Rich Text Format) is old but widely readable; `.txt` keeps text only. Open them, but save new work in .docx or .odt.","**Inside the file:** both .docx and .odt are zip archives of XML files plus embedded images. That’s why images dominate their size, and why a damaged file can sometimes be partly recovered.","**Fonts:** editable formats usually don’t carry fonts with them. If the reader lacks your font, their app substitutes another and the layout shifts. PDFs embed fonts; Word can optionally embed fonts in a .docx.","**Templates and macros:** `.dotx` and `.ott` are template versions of .docx and .odt; `.docm` holds macros (and so can carry malicious code: be wary of unexpected ones).","**Metadata:** documents store [[metadata]] such as author, comments and editing time. Check document properties before publishing.","**Long-term archiving:** PDF/A comes in several parts and levels (for example PDF/A-1, -2, -3). Word’s option produces an ISO 19005-1 file; LibreOffice lets you choose the version. If an organization specifies a version, use theirs."]},
      {tip:"For anything official you must keep, store both the editable original (.docx or .odt) and a PDF/A copy, with a clear file name and date."}
     ]
    },
    related:["file-formats","pdf-export","templates","file-wont-open"],
    sources:[{t:"Apple Support: Convert to Word, PDF, or another file format in Pages on Mac", url:"https://support.apple.com/guide/pages/export-to-word-pdf-or-another-file-format-tance1161f26/mac"},{t:"Google Docs Editors Help: Create, view, or download a file", url:"https://support.google.com/docs/answer/49114?hl=en&co=GENIE.Platform%3DDesktop"},{t:"Microsoft Support: Save or convert to PDF or XPS in Office desktop apps", url:"https://support.microsoft.com/en-us/office/save-or-convert-to-pdf-or-xps-in-office-desktop-apps-d85416c5-7d77-4fd6-a216-6f4bf7c7c110"}], checked:"2026-11"},

   {id:"pdf-export", title:"Exporting a good PDF", aka:["save as PDF","tagged PDF","PDF/UA","PDF/A","bookmarks"], tags:["documents","accessibility"],
    summary:"How to export PDFs with searchable text, tags, bookmarks from headings and, when needed, the PDF/A archive format.",
    levels:{
     starter:[
      "A good PDF is more than a picture of your pages. It has **text** you can select and search, **tags** that tell screen readers what is a heading, list, table or image (with its alt text), and **bookmarks** made from your headings so readers can jump around.",
      "If your document uses styles, real lists and alt text, a good export carries all of that into the PDF. If it doesn’t, no export setting can add the structure afterwards.",
      "After exporting, open the PDF: check the bookmarks panel, search for a word, and click a link.",
      "Every app in this unit can export PDFs for free: Word (desktop and web), Google Docs, LibreOffice Writer and Pages. What differs is how much structure the PDF keeps, so check your app’s options."
     ],
     builder:[
      {table:[["App","How","Useful options"],["Word desktop (Windows)","**File → Save a Copy / Save As → PDF → More options → Options**","**Document structure tags for accessibility**; **Create bookmarks using: Headings**; **ISO 19005-1 compliant (PDF/A)**; **Document showing markup** prints tracked changes"],["Word for the web","**File → Export → Download as PDF**","Or **Download as PDF with comments**"],["Google Docs","**File → Download → PDF document (.pdf)**","Check the result’s bookmarks and links"],["LibreOffice Writer","**File → Export As → Export as PDF**","**Universal Accessibility (PDF/UA)**; **Archive (PDF/A, ISO 19005)**; image compression"],["Pages","**File → Export To → PDF**","**Image Quality**; include comments; **Require password to open**; descriptions export automatically"]]},
      "Microsoft recommends running the Accessibility Checker before saving as PDF and keeping **Document structure tags for accessibility** checked. LibreOffice runs its accessibility check automatically when PDF/UA is checked.",
      "**What to check after exporting:**",
      {list:["The bookmarks or outline panel lists your headings.","You can select and search the text.","Links work and go to the right places.","Images are sharp enough but the file isn’t huge (lower the image quality if it is).","No tracked changes or comments were exported by mistake (Word’s **Publish what** setting, Pages’ comments checkbox)."]}
     ],
     pro:[
      {list:["**PDF/UA** (ISO 14289) is the standard for accessible PDFs: everything meaningful tagged, a logical reading order, alt text for figures, a document title and language.","**PDF/A** (ISO 19005) is for archiving: fonts embedded, no encryption, no dependence on outside resources. It can be combined with PDF/UA in some tools.","**Password protection** stops casual opening, but it isn’t compatible with PDF/A, and it can get in the way of assistive technology if it restricts copying text. Use it only when needed.","**Tracked changes in exports:** Word can export “Document showing markup”, which prints the changes and comments into the PDF. Make sure that’s what you want.","**Print to PDF vs export:** a system “print to PDF” option may produce a PDF without tags or bookmarks. Prefer the app’s own export when accessibility matters, and check the result.","**Scanned PDFs** contain images of text; they need OCR to become searchable, and even then need checking for accessibility."]},
      {tip:"Name exported PDFs so they can’t be confused with the editable file: `2026-11-05 garden handbook.pdf` beside `garden handbook.docx`."},
      "**Accessibility checks on PDFs:** dedicated PDF tools can check tags and reading order. LibreOffice runs its own document check when you check PDF/UA, which catches many problems before the PDF is even made. Fixing the source document and exporting again is almost always easier than repairing a PDF."
     ]
    },
    related:["document-file-formats","document-accessibility","alt-text","styles-headings"],
    sources:[{t:"Microsoft Support: Create accessible PDFs", url:"https://support.microsoft.com/en-us/topic/create-accessible-pdfs-064625e0-56ea-4e16-ad71-3aa33bb4b7ed?ad=us&rs=en-us&ui=en-us"},{t:"Microsoft Support: Export Word document as PDF (Word for the web)", url:"https://support.microsoft.com/en-us/word/export-word-document-as-pdf"},{t:"Apple Support: Convert to Word, PDF, or another file format in Pages on Mac", url:"https://support.apple.com/guide/pages/export-to-word-pdf-or-another-file-format-tance1161f26/mac"}], checked:"2026-11"},

   {id:"templates", title:"Templates", aka:[".dotx",".ott","template gallery","Save as Template"], tags:["documents","productivity"],
    summary:"A reusable starting document with styles, layout and placeholder text, opened as a fresh copy each time.",
    levels:{
     starter:[
      "A [[template]] is a starting point you reuse: the styles, page setup, header, footer, logo and placeholder text are already there. Each time you use it, you get a **new copy**, so the template itself stays clean.",
      "Templates save time and keep documents consistent. A volunteer group might keep one for meeting minutes and one for letters; a small business, one for invoices and one for quotes.",
      "Every word processor comes with ready-made templates (résumés, letters, newsletters). Check them before use: some depend on fonts or layouts that don’t survive conversion, and some use tables for layout, which hurts accessibility.",
      "A template is different from simply reopening last month’s document: with a template you can’t accidentally overwrite the original, and you don’t inherit last month’s content."
     ],
     builder:[
      {table:[["App","Save your own","Use one"],["Word","**File → Save As → Word Template (*.dotx)**","**File → New**"],["Google Docs","Personal accounts: keep a master and use **File → Make a copy**; Workspace organizations can add to the gallery","**Template gallery** on the Docs home screen"],["LibreOffice Writer","**File → Templates → Save as Template** (.ott)","**File → New → Templates**"],["Pages","**File → Save as Template**","The template chooser when you create a document"]]},
      "Build a template from a finished, clean document: correct styles (headings, body, captions), page size and margins, header and footer with fields (page numbers, maybe the date), and placeholder text that tells people what to write (“[Meeting date]”). Delete one-off content.",
      "OpenStax’s *Workplace Software and Skills* notes that, when it was written, Google Docs’ default Template Gallery had no built-in templates for some business document types (such as a business memo or envelopes), though you can make your own.",
      "**Good placeholder text** is short and clear: “[Date of meeting]”, “[Names of people present]”, “[Decisions and who will act on them]”. Some apps can make placeholders that are replaced as soon as you click and type (Word’s content controls, Pages’ placeholder text).",
      "**Keep one master.** Store the template where everyone who needs it can find it, and tell people to start from it rather than copying old documents, which spreads outdated wording and stray formatting."
     ],
     pro:[
      {list:["**Word’s Normal template** (`Normal.dotm`) holds the defaults for every new blank document. Changing a style with “New documents based on this template” checked changes that default.","**Attached templates:** a Word document remembers which template it came from; organizations use this to update styles across many documents.","**Google Docs defaults:** **Format → Paragraph styles → Options → Save as my default styles** sets your personal default styles for new documents, a lightweight alternative to a template.","**LibreOffice default template:** in the Templates dialog you can set any template as the default for new documents.","**Locked content:** forms and templates can protect some regions so people only fill in the blanks (Word: content controls and Restrict Editing; see the textbook’s Section 5.3).","**Accessibility from the start:** a template with correct heading styles, a document title, alt text on its logo and good contrast makes every document made from it more accessible."]},
      {tip:"Version your templates like any shared file: one master, a clear name, a date, and a note of what changed."},
      "**Sharing templates:** a .dotx or .ott file can be sent like any other file; the receiver opens it to create a new document, or saves it in their app’s templates folder to see it in the template chooser."
     ]
    },
    related:["styles-headings","document-file-formats","mail-merge"],
    read:[{book:"wss", where:"Section 5.1 “Creating Different Document Types in Microsoft Word”; Section 5.4 “Creating Different Document Types in Google Docs”"}],
    sources:[{t:"Google Docs Editors Help: Add a title, heading, or table of contents in a document (default styles)", url:"https://support.google.com/docs/answer/116338?hl=en&co=GENIE.Platform%3DDesktop"},{t:"Apple Support: Pages User Guide for Mac", url:"https://support.apple.com/guide/pages/welcome-tand2703708a/mac"}], checked:"2026-11"},

   {id:"mail-merge", title:"Mail merge", aka:["merge fields","form letters","data source","labels"], tags:["documents","productivity"],
    summary:"Combine one document with placeholders and a list of people to produce one personalized copy per person.",
    levels:{
     starter:[
      "**Mail merge** makes many personalized copies of one document: letters, certificates, envelopes, name badges or emails. You need two things:",
      {list:["A **main document**: the letter, with placeholders called [[merge-field|merge fields]] such as «First name» and «Plot».","A **data source**: a list with one row per person and one column per detail, usually a spreadsheet table or a contacts list."]},
      "The app fills the fields from each row and produces one copy per person. Always **preview** a few before finishing, to catch empty fields or odd spacing.",
      {ex:"Main document: “Dear «First name», your plot «Plot» is renewed until «End date».”\nData: Amara | B4 | 2027-03-31 ; Kenji | A1 | 2027-03-31\nResult: two letters, “Dear Amara, your plot B4…” and “Dear Kenji, your plot A1…”", label:"Example", mono:true}
     ],
     builder:[
      {table:[["App","Where","Notes"],["Word (desktop)","**Mailings** tab: **Start Mail Merge**, **Select Recipients**, **Insert Merge Field**, **Preview Results**, **Finish & Merge**","Microsoft lists mail merge as desktop-only; a step-by-step wizard is also available"],["LibreOffice Writer","**Tools → Mail Merge Wizard**","Five steps: base document, document type, recipients and address block, salutation, layout"],["Pages","**Document** sidebar → **Mail Merge**, then **Merge**","Data from a Contacts group or a Numbers spreadsheet"],["Google Docs","No built-in mail merge","Gmail’s mail merge for emails needs a paid Google Workspace plan; add-ons exist"]]},
      "The data source matters most. Use one header row with clear column names, one row per person, no merged cells, and consistent formats (all dates the same way). Spreadsheets are covered in Unit 9.",
      "**In Word desktop**, the steps follow the order of the **Mailings** tab: **Start Mail Merge** (choose Letters, Envelopes, Labels or Email Messages); **Select Recipients** (use an existing list such as a spreadsheet, or **Type a New List**); **Insert Merge Field** where each detail goes (also **Address Block** and **Greeting Line**); **Preview Results** and use the arrows to check several recipients; then **Finish & Merge** to edit individual documents, print, or send email messages. A **Step-by-Step Mail Merge Wizard** walks through the same stages.",
      "**In LibreOffice**, the Mail Merge Wizard asks for the base document, the type of document, the recipients and address block, the salutation, and the layout, then lets you save, print or send the merged documents."
     ],
     pro:[
      {list:["**Field formatting:** numbers and dates from a spreadsheet can arrive in a different format (a date as a number, or month and day swapped in another locale). Format the column as text in the data source, or use the app’s field formatting options.","**Rules and conditions:** Word can insert conditional text (“If…Then…Else”) so, for example, members and non-members get different paragraphs.","**Filtering recipients:** merge only the rows you need (paid-up members, one street) using the app’s recipient filter rather than deleting rows.","**Email merges** send personal data to many people at once. Test with your own address first, and check every field is correct: a merge error can send one person’s details to another.","**Privacy:** a data source is personal data. Keep it as private as the letters themselves, and delete copies you no longer need (Unit 5’s {{data-protection-laws}})."]},
      {tip:"Do a test merge of three rows, including your own name and one row with a missing value. If those come out right, the rest will too."},
      "**Labels and envelopes:** merges can fill sheets of address labels as well as letters. Check the label sheet’s product code or measurements against the app’s label settings, and print one test sheet on plain paper first."
     ]
    },
    related:["templates","document-file-formats"],
    read:[{book:"wss", where:"Section 5.2 “Mail Merge in Microsoft Word”"}],
    sources:[{t:"LibreOffice Help: Mail Merge Wizard", url:"https://help.libreoffice.org/latest/en-US/text/swriter/01/mailmerge00.html"},{t:"Apple Support: Populate and create customized documents in Pages on Mac", url:"https://support.apple.com/guide/pages/populate-and-create-customized-documents-tane1871866b/mac"},{t:"Gmail Help: Send personalized emails with mail merge", url:"https://support.google.com/mail/answer/12921167?hl=en"}], checked:"2026-11"}
  ],
  terms:[
   {id:"word-processor", term:"Word processor", def:"An app for writing, formatting and laying out documents, such as Microsoft Word, Google Docs, LibreOffice Writer or Apple Pages.", codex:"styles-headings"},
   {id:"style", term:"Style", def:"A named set of formatting (font, size, spacing and more) that you apply in one step. Change the style and all text using it changes too.", codex:"styles-headings"},
   {id:"direct-formatting", term:"Direct formatting", def:"Formatting applied by hand to selected text, such as clicking Bold or choosing a size, rather than through a style.", codex:"styles-headings"},
   {id:"heading-style", term:"Heading style", def:"A style such as Heading 1 or Heading 2 that marks a paragraph as a heading at a level of the document’s outline.", codex:"styles-headings"},
   {id:"navigation-pane", term:"Navigation pane", def:"A side panel that lists a document’s styled headings so you can jump to (and in Word, drag) sections. Called the outline in Google Docs and the Navigator in LibreOffice.", codex:"styles-headings"},
   {id:"table-of-contents", term:"Table of contents", def:"A list of a document’s headings with page numbers or links, built automatically from heading styles and updated when you ask (or by itself in Pages).", codex:"styles-headings"},
   {id:"paragraph-break", term:"Paragraph break", def:"What pressing Enter (Return) inserts: the end of one paragraph and the start of a new one, shown as ¶ when formatting marks are on.", codex:"styles-headings"},
   {id:"line-break", term:"Line break", def:"A new line inside the same paragraph, inserted with Shift+Enter. Useful for address lines or a second line in one list item.", codex:"styles-headings"},
   {id:"formatting-marks", term:"Formatting marks", def:"Normally hidden symbols for paragraph ends (¶), spaces (·), tabs (→) and breaks. Showing them reveals why a layout misbehaves.", codex:"styles-headings"},
   {id:"page-break", term:"Page break", def:"An instruction to start the following text on a new page, which stays correct however the text before it changes.", codex:"page-layout"},
   {id:"section-break", term:"Section break", def:"A break that starts a new section of a document, which can have its own orientation, margins, columns, headers, footers and page numbering.", codex:"page-layout"},
   {id:"margin", term:"Margin", def:"The empty border between the edge of the page and the text. Headers and footers go in the top and bottom margins.", codex:"page-layout"},
   {id:"orientation", term:"Orientation", def:"Which way up a page is: portrait (taller than wide) or landscape (wider than tall).", codex:"page-layout"},
   {id:"header-footer", term:"Header and footer", def:"Areas in the top and bottom margins that repeat on every page, often holding a title and an automatic page number.", codex:"page-layout"},
   {id:"tab-stop", term:"Tab stop", def:"A fixed position on the ruler that a tab jumps to. Right-aligned tab stops with dot leaders line up prices or page numbers neatly.", codex:"page-layout"},
   {id:"pageless", term:"Pageless format", def:"A Google Docs setting that shows a document as one continuous page, with no paper size and no headers, footers or page numbers.", codex:"page-layout"},
   {id:"font", term:"Font", def:"A design of letters, numbers and symbols, such as Arial or Times New Roman. In most fonts each character has its own width.", codex:"page-layout"},
   {id:"text-wrapping", term:"Text wrapping", def:"How text flows around a picture or other object: in line with the text, around it, above and below it, or behind or in front of it.", codex:"lists-tables-images"},
   {id:"image-anchor", term:"Anchor (image)", def:"The paragraph or position a wrapped picture is attached to. When the anchor moves to another page, the picture follows.", codex:"lists-tables-images"},
   {id:"caption", term:"Caption", def:"A visible label for a figure or table, such as “Figure 2: Water use by month”. Caption tools number them automatically.", codex:"lists-tables-images"},
   {id:"alt-text", term:"Alt text", def:"Alternative text: a short description of an image that screen readers read aloud in its place. It isn’t shown on the page.", codex:"alt-text"},
   {id:"screen-reader", term:"Screen reader", def:"Software that reads the screen aloud (or sends it to a braille display) for people who can’t see it well, such as NVDA, Narrator, VoiceOver or TalkBack.", codex:"document-accessibility"},
   {id:"comment", term:"Comment", def:"A note attached to part of a document, shown in the margin, that doesn’t change the text. People can reply to and resolve it.", codex:"track-changes-comments"},
   {id:"track-changes", term:"Track changes", def:"A mode that records every edit with who made it and when, so the author can accept or reject each one.", codex:"track-changes-comments"},
   {id:"suggesting-mode", term:"Suggesting mode", def:"Google Docs’ version of track changes: edits appear as suggestions that an editor accepts or rejects. People with commenter access can suggest.", codex:"track-changes-comments"},
   {id:"accessibility-checker", term:"Accessibility checker", def:"A built-in tool (in Word and LibreOffice, for example) that scans a document for problems such as missing alt text or skipped headings.", codex:"document-accessibility"},
   {id:"docx", term:".docx", def:"Word’s standard editable document format (Office Open XML), opened by most word processors.", codex:"document-file-formats"},
   {id:"odt", term:".odt", def:"OpenDocument Text: an open, international standard format for editable documents, and LibreOffice’s default.", codex:"document-file-formats"},
   {id:"pdf-a", term:"PDF/A", def:"A version of PDF for long-term archiving (ISO 19005): fonts and everything needed to display it are stored inside, and encryption isn’t allowed.", codex:"pdf-export"},
   {id:"pdf-ua", term:"PDF/UA", def:"The international standard for accessible PDFs (ISO 14289): content is tagged so assistive technology can read it in a logical order.", codex:"pdf-export"},
   {id:"template", term:"Template", def:"A reusable starting document with styles, layout and placeholder text. Each use creates a new copy and leaves the template unchanged.", codex:"templates"},
   {id:"word-count", term:"Word count", def:"A count of the words (and often characters) in a document or selection. Apps differ slightly in what they include, such as footnotes.", codex:"templates"},
   {id:"merge-field", term:"Merge field", def:"A placeholder in a mail-merge document, such as «First name», that is filled in from each row of a list of recipients.", codex:"mail-merge"},
   {id:"wcag", term:"WCAG", def:"Web Content Accessibility Guidelines: the W3C’s accessibility standard. Document checkers and accessibility advice use it too. Level AA asks for a contrast ratio of at least 4.5:1 for normal text.", codex:"document-accessibility"},
   {id:"tagged-pdf", term:"Tagged PDF", def:"A PDF with hidden labels (tags) that tell screen readers what is a heading, a list, a table or a picture, and in what order to read it.", codex:"pdf-export"},
   {id:"ocr", term:"OCR", def:"Optical character recognition: software that turns a picture of text, such as a scanned page, into real text that can be searched and read aloud. It can make mistakes.", codex:"pdf-export"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"t1u8-q01", lesson:"t1u8-l1", level:1, q:"What is a style in a word processor?", options:[
     {t:"A named set of formatting you can apply in one step", ok:true, why:"When you change the style, every paragraph using it updates. Styles give consistency and one-place changes."},
     {t:"Any text that has been made bold", why:"Bold text is direct formatting. A style is a named, reusable set of formatting."},
     {t:"A font", why:"A font is one part of a style; a style also sets size, spacing, color and more."},
     {t:"A template that controls the look of the whole document", why:"A template contains styles (and more), but a style applies to paragraphs or words."}
   ]},
   {id:"t1u8-q02", lesson:"t1u8-l1", level:2, q:"Why do headings made with heading styles appear in the navigation pane but bold, large text doesn’t?", options:[
     {t:"The pane lists only paragraphs that have heading styles", ok:true, why:"Bold text is still an ordinary paragraph. The app knows a paragraph is a heading only from its style, not from how it looks."},
     {t:"Bold text is too small to show", why:"Size isn’t the test. Even huge bold text isn’t a heading without a heading style."},
     {t:"The pane only shows headings that are in the first 10 pages", why:"There’s no such limit."},
     {t:"Bold text must be underlined to count", why:"No formatting makes something a heading; only a heading style does."}
   ]},
   {id:"t1u8-q03", lesson:"t1u8-l6", level:1, q:"What does pressing Shift+Enter insert?", options:[
     {t:"A line break: a new line in the same paragraph", ok:true, why:"The text continues on the next line with the same style and no paragraph spacing."},
     {t:"A page break", why:"A page break is usually Ctrl+Enter, not Shift+Enter."},
     {t:"A new paragraph", why:"That’s plain Enter."},
     {t:"A section break", why:"Section breaks are inserted from a menu (for example Layout → Breaks)."}
   ]},
   {id:"t1u8-q04", lesson:"t1u8-l1", level:2, q:"In Mei’s handbook, “Opening times” is a section inside “Visiting”, which uses Heading 1. She gave “Opening times” Heading 3, because she dislikes the Heading 2 font. What should she do?", options:[
     {t:"Use Heading 2, and change the Heading 2 style’s font", ok:true, why:"Choose the level by its place in the outline, then change the look in the style. A skipped level confuses the outline and screen-reader users."},
     {t:"Keep Heading 3, since only the look of headings matters", why:"Levels carry the structure for the outline and for screen readers. Heading 3 straight under Heading 1 sounds like a missing section."},
     {t:"Use bold Normal text instead", why:"Then it isn’t a heading at all, and it disappears from the outline."},
     {t:"Make “Opening times” Heading 1 as well", why:"That makes it look like a main section, not a part of “Visiting”."}
   ]},
   {id:"t1u8-q05", lesson:"t1u8-l6", level:3, q:"Priya added two new sections to her report after inserting the table of contents. She’s about to export a PDF. What should she do first?", options:[
     {t:"Update the table of contents and check the entries", ok:true, why:"Google Docs, Word and LibreOffice don’t update the TOC by themselves. Updating adds the new sections and fixes the page numbers."},
     {t:"Nothing: the TOC always updates by itself", why:"Only Pages updates by itself. In Google Docs, Word and LibreOffice the TOC changes when you update it."},
     {t:"Delete the TOC and type a new one by hand", why:"A typed TOC goes out of date at the next change. Update the automatic one."},
     {t:"Type the two new sections into the TOC herself", why:"Typed entries are lost at the next update and have no links. Update the table instead."}
   ]},
   {id:"t1u8-q06", lesson:"t1u8-l6", level:2, q:"Kenji can’t see why a heading keeps sliding down the page whenever he edits above it. What should he turn on to see the hidden cause?", options:[
     {t:"Formatting marks (non-printing characters)", ok:true, why:"They show the hidden ¶ marks, spaces and tabs. A row of empty ¶ marks above the heading is the usual cause."},
     {t:"Suggesting mode", why:"Suggesting mode records new edits for review. It doesn’t show hidden marks."},
     {t:"The word count", why:"A word count says how long the text is, not why it moves."},
     {t:"Landscape orientation", why:"Orientation turns the page sideways. It doesn’t show what is pushing the heading down."}
   ]},
   {id:"t1u8-q07", lesson:"t1u8-l6", level:3, q:"With formatting marks on, Kenji sees eight empty ¶ marks between a paragraph and a heading. What’s the problem and fix?", options:[
     {t:"Empty paragraphs used for spacing; set spacing in the style", ok:true, why:"He should delete them and set spacing in the style (or use a page break if the heading should start a page). Empty paragraphs move with the text and are read as blank lines by screen readers. Spacing and page breaks do the job reliably."},
     {t:"It’s fine: empty paragraphs are the standard way to add space", why:"They’re a common habit, but they break when text changes."},
     {t:"The heading is corrupt and must be retyped", why:"Nothing is corrupt; the spacing method is the problem."},
     {t:"He should add more empty paragraphs so the heading starts a new page", why:"That works only until the next edit. Use a page break."}
   ]},
   {id:"t1u8-q08", lesson:"t1u8-l1", level:2, q:"Hana wants all 30 headings in her handbook to change from green to blue. What’s the quickest reliable way?", options:[
     {t:"Change the heading style once", ok:true, why:"Every heading using the style updates, with none missed."},
     {t:"Select each heading and change its color", why:"That works but is slow and easy to get wrong; that’s exactly what styles avoid."},
     {t:"Use Find and Replace on the word “green”", why:"Find and Replace changes text, not formatting colors applied to headings."},
     {t:"Insert a table of contents", why:"A TOC lists headings; it doesn’t change how they look."}
   ]},
   {id:"t1u8-q09", lesson:"t1u8-l1", level:2, q:"Lucía needs to jump to the “Budget” section of a 30-page report that uses heading styles. What is the quickest way?", options:[
     {t:"Open the outline (navigation pane) and tap or click “Budget”", ok:true, why:"The outline lists every styled heading, and each one takes you straight to its section."},
     {t:"Scroll until she sees it", why:"That works, but slowly. The outline is built for exactly this."},
     {t:"Turn on formatting marks", why:"Formatting marks show hidden characters. They don’t help you find a section."},
     {t:"Insert a page break before “Budget”", why:"A page break changes the layout. It doesn’t move you to the section."}
   ]},
   {id:"t1u8-q10", lesson:"t1u8-l2", level:1, q:"Which paper size is 210 × 297 mm?", options:[
     {t:"A4", ok:true, why:"A4 is 210 × 297 mm, the standard size in most of the world."},
     {t:"US Letter", why:"Letter is 8.5 × 11 in, about 216 × 279 mm: wider and shorter."},
     {t:"A3", why:"A3 is twice the size of A4 (297 × 420 mm)."},
     {t:"Legal", why:"US Legal is 8.5 × 14 in, much taller."}
   ]},
   {id:"t1u8-q11", lesson:"t1u8-l2", level:2, q:"US Letter paper is 8.5 in wide. With 1.25 in margins on both sides, how wide is the text area?", options:[
     {t:"6 in", ok:true, why:"8.5 − 1.25 − 1.25 = 6 in."},
     {t:"7.25 in", why:"That subtracts only one margin."},
     {t:"6.5 in", why:"That’s the width with 1 in margins, not 1.25 in."},
     {t:"8.5 in", why:"That ignores the margins."}
   ]},
   {id:"t1u8-q12", lesson:"t1u8-l2", level:2, q:"Ruth wants her appendix to start at the top of a new page, even if the report above it grows later. What should she use?", options:[
     {t:"A page break before the appendix heading", ok:true, why:"A page break always starts a new page, however the text before it changes."},
     {t:"Empty lines until the heading reaches the next page", why:"Empty lines move with the text above. The heading will end up mid-page after the next edit."},
     {t:"A bigger font for the appendix heading", why:"Size doesn’t decide which page a heading is on."},
     {t:"Landscape orientation for the appendix", why:"Orientation turns the page sideways. It doesn’t start a new page by itself."}
   ]},
   {id:"t1u8-q13", lesson:"t1u8-l7", level:1, q:"What does a section break let you do that a page break doesn’t?", options:[
     {t:"Use different page settings for part of the document", ok:true, why:"Each section has its own page settings, such as orientation, columns, headers and footers, or page numbering."},
     {t:"Start a new page", why:"A page break does that too (and a continuous section break doesn’t)."},
     {t:"Make the text in just one part of the document bigger", why:"Text size comes from styles, not breaks."},
     {t:"Add comments", why:"Comments are a review feature, unrelated to breaks."}
   ]},
   {id:"t1u8-q14", lesson:"t1u8-l7", level:3, q:"Amara uses Word for the web and needs one landscape page in a portrait report. What should she know?", options:[
     {t:"Word for the web can’t add section breaks, so she needs another app", ok:true, why:"Word for the web can’t insert section breaks. Desktop Word, Google Docs (in Pages format) and LibreOffice (page styles) can do it; the last two are free."},
     {t:"She can make the whole document landscape, which is the only option anywhere", why:"Section breaks (or LibreOffice page styles) let one page change."},
     {t:"Pressing Enter several times will turn the page", why:"Empty lines never change orientation."},
     {t:"She must convert the document to PDF first", why:"PDFs aren’t edited that way. Change the layout in the source document."}
   ]},
   {id:"t1u8-q15", lesson:"t1u8-l2", level:2, q:"Why shouldn’t page numbers be typed into the footer by hand?", options:[
     {t:"Typed numbers don’t change from page to page", ok:true, why:"Typed numbers are the same on every page and go wrong when pages move. A page-number field fills in the right number for each page and stays correct."},
     {t:"Footers can’t contain text", why:"They can hold any text, including titles and dates."},
     {t:"Typed numbers are invisible when printed", why:"They print; they’re just wrong."},
     {t:"Page numbers are only allowed in headers, not footers", why:"They can go in either a header or a footer."}
   ]},
   {id:"t1u8-q16", lesson:"t1u8-l7", level:3, q:"Dmitri wants a café menu with each dish on the left and its price at the right edge, lined up on every device. Which is most reliable?", options:[
     {t:"One tab per line and a right tab stop, or a two-column table", ok:true, why:"Tab stops and tables are fixed positions that don’t depend on the width of letters or spaces in a font."},
     {t:"Spaces between each dish and its price", why:"Space widths differ between fonts and sizes, so the prices drift on other devices."},
     {t:"Pressing Tab several times on each line", why:"A chain of tabs breaks when a dish name gets longer and passes a tab position."},
     {t:"A bigger font for the prices", why:"Size doesn’t line anything up; the positions still depend on the text before them."}
   ]},
   {id:"t1u8-q17", lesson:"t1u8-l2", level:2, q:"In Google Docs, Tomás can’t find headers, footers or page numbers. What’s the likely reason?", options:[
     {t:"The document is in pageless format; switch to Pages in File → Page setup", ok:true, why:"Google’s help says headers, footers and page numbers aren’t available in pageless documents."},
     {t:"Google Docs doesn’t support headers or footers at all", why:"It does, under Insert → Page elements, in Pages format."},
     {t:"He needs a paid account", why:"Headers and footers work with free accounts."},
     {t:"Headers only work in landscape orientation", why:"Orientation doesn’t affect headers."}
   ]},
   {id:"t1u8-q18", lesson:"t1u8-l7", level:1, q:"Which kind of section break starts the new section on the same page, for example to switch from one column to two?", options:[
     {t:"Continuous", ok:true, why:"Microsoft notes continuous breaks are often used to change the number of columns without starting a new page."},
     {t:"Next page", why:"That starts the new section on a new page."},
     {t:"Odd page", why:"That starts the section on the next odd-numbered page."},
     {t:"Line break", why:"A line break isn’t a section break; it only starts a new line."}
   ]},
   {id:"t1u8-q19", lesson:"t1u8-l3", level:1, q:"Sione deletes step 3 from a list of 8 safety steps. What happens if it’s a real numbered list made with the list button?", options:[
     {t:"The steps after it renumber themselves", ok:true, why:"The app manages the numbers, so steps 4 to 8 become 3 to 7. With typed numbers he would fix five numbers by hand."},
     {t:"Nothing: he must renumber them by hand", why:"That’s what happens with typed numbers. A real list renumbers itself."},
     {t:"The whole list turns into bullets", why:"Deleting an item doesn’t change the kind of list."},
     {t:"A blank step 3 stays in the list", why:"The item is gone, and the numbering closes the gap."}
   ]},
   {id:"t1u8-q20", lesson:"t1u8-l3", level:2, q:"When is a table the right choice?", options:[
     {t:"For data: rows of similar things with the same details", ok:true, why:"Each column holds the same detail for every row. Tables are for data. Google: “Use tables to present data, not to change the visual layout of the page.”"},
     {t:"To put a photo next to a paragraph", why:"That’s layout; use image wrapping instead."},
     {t:"To make a two-column résumé", why:"Layout tables are read cell by cell and can come out in the wrong order."},
     {t:"Whenever text needs to look tidy, for example in a letter", why:"Tidy layout comes from styles, tab stops and columns. Tables are for data."}
   ]},
   {id:"t1u8-q21", lesson:"t1u8-l3", level:1, q:"Why mark the first row of a data table as a header row (not just make it bold)?", options:[
     {t:"Screen readers can announce the column name for each cell", ok:true, why:"A marked header row is structure the app can use: screen readers name the column for each cell, and the row can repeat at the top of each page."},
     {t:"Header rows are required before you can type in a table at all", why:"You can type without one; it just helps readers."},
     {t:"Bold text can’t be printed", why:"Bold prints fine; it simply isn’t structure."},
     {t:"It makes the table load faster", why:"Speed isn’t affected."}
   ]},
   {id:"t1u8-q22", lesson:"t1u8-l8", level:2, q:"Which image placement is the most predictable when the text around it changes?", options:[
     {t:"In line with text", ok:true, why:"The image is part of the text flow and moves with it like a very big letter."},
     {t:"In front of text", why:"It floats over the text and can cover it."},
     {t:"Behind text", why:"It is under the text, which can make the text hard to read and the image hard to select."},
     {t:"Square wrapping with a fixed position on the page", why:"A fixed position stays put while text moves past it, which can leave the picture beside the wrong paragraph."}
   ]},
   {id:"t1u8-q23", lesson:"t1u8-l8", level:3, q:"A park newsletter has a map showing where three new recycling bins are. Which alt text is best?", options:[
     {t:"Map: the three new recycling bins are at the north gate, the playground and the pond.", ok:true, why:"It gives what the map is for, the bins’ places, in one sentence."},
     {t:"Map", why:"It says nothing about what the map shows."},
     {t:"Image of a map of the park", why:"“Image of” is wasted words, and it still doesn’t say where the bins are."},
     {t:"park_map_final_v2.png", why:"A file name isn’t a description."}
   ]},
   {id:"t1u8-q24", lesson:"t1u8-l8", level:2, q:"What should you do with a purely decorative border image?", options:[
     {t:"Mark it as decorative so screen readers skip it", ok:true, why:"Decorative images carry no information. Word and LibreOffice have a Decorative checkbox."},
     {t:"Write a long description of its pattern", why:"That wastes listeners’ time; it adds no information."},
     {t:"Leave the alt text as the file name", why:"Screen readers would read the file name aloud: noise."},
     {t:"Delete it, because decorative images aren’t allowed", why:"Decoration is fine; it just shouldn’t be announced."}
   ]},
   {id:"t1u8-q25", lesson:"t1u8-l8", level:1, q:"How is a caption different from alt text?", options:[
     {t:"A caption is visible; alt text is read by screen readers", ok:true, why:"A caption is visible to everyone; alt text is hidden and read in place of the image. They do different jobs, and most informative images benefit from both."},
     {t:"They are exactly the same thing, just with two different names", why:"One is visible text; the other is a hidden description."},
     {t:"Captions are only for tables", why:"Figures, tables and equations can all have captions."},
     {t:"Alt text is printed under the image", why:"Alt text isn’t shown on the page."}
   ]},
   {id:"t1u8-q26", lesson:"t1u8-l8", level:2, q:"Kenji set his logo to “Behind text”. Now a paragraph covers it and he can’t easily click it. What is the simplest fix?", options:[
     {t:"Set the logo to In line, in its own paragraph", ok:true, why:"An in-line picture is part of the text flow, so it never hides behind or covers words."},
     {t:"Delete the paragraph on top of it", why:"That loses text to fix a placement problem."},
     {t:"Make the paragraph’s text white", why:"Hiding the text causes a new problem and doesn’t fix the placement."},
     {t:"Compress the logo", why:"Compressing makes the file smaller. It doesn’t change where the picture sits."}
   ]},
   {id:"t1u8-q27", lesson:"t1u8-l8", level:3, q:"Dmitri needs a caption under a figure in free Word for the web. What can he do?", options:[
     {t:"Place the image in line and type the caption below it", ok:true, why:"Word for the web has no caption tool. So a caption typed in the paragraph directly below an in-line image is the practical way, and it stays with the image."},
     {t:"Use References → Insert Caption", why:"That’s desktop Word’s command; Word for the web doesn’t have it."},
     {t:"Put the caption in the alt text", why:"Alt text isn’t visible, so sighted readers wouldn’t see it."},
     {t:"Captions are impossible in Word for the web, so he should skip it", why:"There’s no caption tool, but a typed caption works fine."}
   ]},
   {id:"t1u8-q28", lesson:"t1u8-l4", level:1, q:"What does a tracked change (or suggestion) do?", options:[
     {t:"Records an edit, waiting to be accepted or rejected", ok:true, why:"It’s a proposal: the edit waits until the owner accepts or rejects it. It also records who made it and when."},
     {t:"Saves a copy of the whole document", why:"That’s version history."},
     {t:"Adds a note in the margin without changing any of the text", why:"That’s a comment."},
     {t:"Locks the document so nobody else can edit", why:"Tracking doesn’t lock anything."}
   ]},
   {id:"t1u8-q29", lesson:"t1u8-l4", level:2, q:"You’re not sure whether a figure in a colleague’s report includes tax. What should you add?", options:[
     {t:"A comment asking the question", ok:true, why:"Questions go in comments; only the author knows the answer."},
     {t:"A tracked change replacing the figure with your guess", why:"Changing a number you’re unsure about could introduce an error."},
     {t:"Nothing; it’s probably fine", why:"If you have a doubt, asking costs little."},
     {t:"A new version in version history", why:"Version history saves snapshots; it doesn’t ask questions."}
   ]},
   {id:"t1u8-q30", lesson:"t1u8-l4", level:3, q:"Before sending a final .docx, Kenji wants to be sure no tracked changes or comments are left in it. Which check works?", options:[
     {t:"Show all markup and step through with Next until nothing is left", ok:true, why:"With all markup showing, every remaining change and comment is visible, and Next jumps to each one."},
     {t:"Switch to No Markup and read it through", why:"No Markup hides changes from view. They would still be in the file."},
     {t:"Turn off Track Changes", why:"That only stops new edits being tracked. Existing changes stay in the file."},
     {t:"Check the word count", why:"A word count can’t tell you whether changes are waiting for a decision."}
   ]},
   {id:"t1u8-q31", lesson:"t1u8-l4", level:2, q:"Amara wants the club treasurer to propose edits to the budget section of a Google Doc, but not change it directly. Which access should she give?", options:[
     {t:"Commenter", ok:true, why:"Commenters can comment and suggest. Their edits arrive as suggestions that Amara accepts or rejects."},
     {t:"Viewer", why:"Viewers can only read. They can’t suggest anything."},
     {t:"Editor", why:"Editors can change the text directly (they can also choose to suggest)."},
     {t:"Owner", why:"Ownership is control of the whole file. It’s far more than she needs to give."}
   ]},
   {id:"t1u8-q32", lesson:"t1u8-l9", level:2, q:"A reviewer edited a copy of your document without turning on tracking. Which tool shows exactly what they changed?", options:[
     {t:"Compare documents", ok:true, why:"Compare marks the differences between the two files as tracked changes."},
     {t:"Accept All", why:"There are no tracked changes to accept."},
     {t:"Word count", why:"A word count can hint something changed, but not what."},
     {t:"Turning on Track Changes now", why:"Tracking only records edits made after it’s turned on."}
   ]},
   {id:"t1u8-q33", lesson:"t1u8-l9", level:1, q:"How is version history different from tracked changes?", options:[
     {t:"Versions are snapshots; tracked changes are proposals", ok:true, why:"Version history keeps snapshots of the whole document over time; tracked changes record each edit as a proposal to accept or reject. They answer different questions: “what did it look like before?” versus “do I accept this edit?”"},
     {t:"They are the same feature", why:"They’re separate features with different jobs."},
     {t:"Version history only works for PDFs", why:"It works for documents in cloud storage and online editors."},
     {t:"Tracked changes are deleted automatically after 24 hours", why:"Tracked changes stay until accepted or rejected."}
   ]},
   {id:"t1u8-q34", lesson:"t1u8-l4", level:3, q:"Ana gets 50 suggestions from three reviewers. Which approach is best?", options:[
     {t:"Accept trusted typo fixes, then check the rest one by one", ok:true, why:"Accept the proofreader’s typo fixes, then go through number and wording changes one by one with Next. Bulk-accept only what you fully trust; check changes that affect meaning or numbers individually."},
     {t:"Accept All immediately to save time", why:"One wrong accepted change can alter a figure or meaning unnoticed."},
     {t:"Reject All and rewrite it herself", why:"That throws away useful work and annoys reviewers."},
     {t:"Hide the markup and send it as it is, since it looks clean", why:"Hidden changes are still in the file and unresolved."}
   ]},
   {id:"t1u8-q35", lesson:"t1u8-l9", level:2, q:"Why is one shared file usually better than emailing copies for review?", options:[
     {t:"Everyone works on the current version, in one place", ok:true, why:"Changes stay in one place and history is kept. Copies drift apart; a shared file stays one file."},
     {t:"Emailed files can’t contain comments or tracked changes", why:"They can; the problem is merging several copies."},
     {t:"Shared files can’t be printed", why:"They print normally."},
     {t:"Email is never allowed for documents", why:"Email is fine for final copies, ideally as PDF."}
   ]},
   {id:"t1u8-q36", lesson:"t1u8-l4", level:1, q:"What happens when you resolve a comment?", options:[
     {t:"It’s hidden from view but kept in the comment history", ok:true, why:"Resolving marks the point as dealt with. Deleting is what removes a comment completely."},
     {t:"The text it was attached to is deleted", why:"Comments never change the text, and resolving doesn’t either."},
     {t:"Its suggestion is accepted", why:"Comments and suggestions are separate. You accept suggestions; you resolve comments."},
     {t:"It is emailed to everyone who has the file", why:"Resolving doesn’t send anything. Some apps may notify the person who wrote it."}
   ]},
   {id:"t1u8-q37", lesson:"t1u8-l5", level:1, q:"Under WCAG 2.2 level AA, what is the minimum contrast ratio for normal-size text?", options:[
     {t:"4.5:1", ok:true, why:"Success Criterion 1.4.3 requires at least 4.5:1, or 3:1 for large text."},
     {t:"3:1", why:"That’s the minimum for large text (18 pt, or 14 pt bold) only."},
     {t:"7:1", why:"That’s the stricter AAA level."},
     {t:"21:1", why:"21:1 is black on white, the maximum possible, not the minimum."}
   ]},
   {id:"t1u8-q38", lesson:"t1u8-l5", level:2, q:"A newsletter says: “Our meeting papers are [here].” Which change helps screen-reader users most?", options:[
     {t:"Make the link text “meeting papers (PDF)”", ok:true, why:"The link now names where it goes, so it makes sense in a list of links."},
     {t:"Make “here” bold", why:"Bold doesn’t change what a screen reader says. “Here” still means nothing on its own."},
     {t:"Replace “here” with the full web address", why:"A raw address is long and hard to listen to."},
     {t:"Change “here” to “click here”", why:"That still doesn’t say where the link goes."}
   ]},
   {id:"t1u8-q39", lesson:"t1u8-l5", level:2, q:"Hana’s app has no built-in accessibility checker. What should she do before sharing her report?", options:[
     {t:"Check it by hand against the checklist", ok:true, why:"Look at the outline, each picture’s alt text, the link text, the contrast, color-only signals, table header rows, and the title and language."},
     {t:"Nothing: without a checker, accessibility can’t be checked", why:"Most of the checklist is easy to check by hand, and a person’s check is needed anyway."},
     {t:"Export it as a PDF, because PDFs are always accessible", why:"A PDF is only as accessible as the document it came from."},
     {t:"Make all the text bigger", why:"Size alone doesn’t fix headings, alt text, links or tables."}
   ]},
   {id:"t1u8-q40", lesson:"t1u8-l5", level:3, q:"The accessibility checker passes Mei’s document. Which problem could it still have?", options:[
     {t:"Headings that are styled correctly but say only “Part 1”, “Part 2”, “Part 3”", ok:true, why:"A checker sees that headings exist and are in order. It can’t tell that they don’t describe their sections. A person has to judge that."},
     {t:"A missing heading style that the checker reported", why:"If the checker reported it, the document didn’t pass."},
     {t:"Too many pages", why:"Length isn’t an accessibility error."},
     {t:"A PDF/A setting", why:"PDF/A is an export option, not an accessibility problem."}
   ]},
   {id:"t1u8-q41", lesson:"t1u8-l10", level:2, q:"The committee will edit a draft policy next week. Which format should Oluwaseun send (if they can’t share one online file)?", options:[
     {t:".docx or .odt", ok:true, why:"They need to edit it, so send an editable format."},
     {t:"PDF/A", why:"PDF/A is for archiving final versions."},
     {t:"A screenshot", why:"A picture of text can’t be edited or read by screen readers."},
     {t:".pages, so the layout is kept", why:"People without Pages may not be able to open it."}
   ]},
   {id:"t1u8-q42", lesson:"t1u8-l10", level:1, q:"What is PDF/A for?", options:[
     {t:"Long-term archiving, so files still open years later", ok:true, why:"Everything needed to display the file is inside it. PDF/A (ISO 19005) is designed so files still open correctly years later."},
     {t:"Making PDFs editable", why:"PDF/A is still a fixed-layout format."},
     {t:"Adding animations", why:"PDF/A excludes features that could stop it displaying in the future."},
     {t:"Password protecting PDFs so only some people can open them", why:"Encryption isn’t allowed in PDF/A."}
   ]},
   {id:"t1u8-q43", lesson:"t1u8-l11", level:2, q:"Why might a document full of phone photos be too big to email, and what helps?", options:[
     {t:"Full-size photos are large; compress them", ok:true, why:"Full-size photos take many megabytes each, and images dominate file size. Compress Pictures (Word), Compress (LibreOffice) or Reduce File Size (Pages) helps."},
     {t:"Text takes up most of the space; delete some paragraphs", why:"Text is tiny compared with photos."},
     {t:"Fonts make files huge; change the font", why:"Fonts usually aren’t embedded in editable documents; photos are the issue."},
     {t:"Headings add megabytes; remove them", why:"Headings add almost nothing, and they’re needed for structure."}
   ]},
   {id:"t1u8-q44", lesson:"t1u8-l11", level:3, q:"Hana must send 60 personalized award certificates, each with a name and an achievement. What’s the best approach?", options:[
     {t:"Mail merge: one certificate plus a list of names", ok:true, why:"One certificate with merge fields, plus a list with one row per person. Mail merge makes one personalized copy per row and avoids typing errors."},
     {t:"Copy and paste the certificate 60 times and edit each by hand", why:"Slow and error-prone: names end up on the wrong certificates."},
     {t:"Use track changes to edit each name", why:"Track changes records edits; it doesn’t generate copies."},
     {t:"Make a template and open it 60 times", why:"A template helps, but she’d still type every name; mail merge fills them in automatically."}
   ]},
   {id:"t1u8-q45", lesson:"t1u8-l11", level:2, q:"Why use a template for monthly meeting minutes?", options:[
     {t:"Every month starts with the same styles and layout", ok:true, why:"Each new copy starts with the right styles, layout and placeholders, so every month looks consistent. Templates save setup time, and the template itself stays unchanged."},
     {t:"Templates automatically write the minutes", why:"They provide structure; people still write the content."},
     {t:"Templates can’t be edited, so mistakes are impossible", why:"Documents made from templates are fully editable."},
     {t:"Templates make the file a PDF", why:"Templates create editable documents."}
   ]},
   /* ---- New questions for the split lessons (Dec 2026) ---- */
   {id:"t1u8-q46", lesson:"t1u8-l1", level:3, q:"Ana changed the color of one Heading 2 by hand. The other Heading 2 lines didn’t change. Why not?", options:[
     {t:"She changed only that heading, not the Heading 2 style", ok:true, why:"Changing one heading is direct formatting. To change them all, she updates the Heading 2 style to match, or changes the style itself."},
     {t:"Heading 2 can’t be changed at all", why:"Every built-in style can be changed."},
     {t:"Colors only work on Heading 1", why:"Any style can have any color."},
     {t:"She needs to insert a table of contents first", why:"A TOC lists headings. It doesn’t change how they look."}
   ]},
   {id:"t1u8-q47", lesson:"t1u8-l6", level:2, q:"Amara pressed Enter after each line of her postal address, and there are big gaps between the lines. On a computer, what should she press instead at the end of each line?", options:[
     {t:"Shift+Enter, for a line break inside one paragraph", ok:true, why:"A line break keeps the address as one paragraph, so no paragraph spacing appears between its lines."},
     {t:"Tab", why:"Tab moves along the line to the next tab position; it doesn’t start a new line."},
     {t:"Enter twice", why:"That adds empty paragraphs as well, so the gaps get even bigger."},
     {t:"Space until the text wraps", why:"Typed spaces only work at one width and break when anything changes."}
   ]},
   {id:"t1u8-q48", lesson:"t1u8-l6", level:2, q:"Fatima pastes a paragraph from a website into her report, and it arrives in a different font and color. What is the cleanest fix?", options:[
     {t:"Paste it again without formatting, then apply her own style", ok:true, why:"Pasting without formatting brings only the words. Her style then makes it match the rest of the report."},
     {t:"Change the font and color of every pasted word by hand", why:"That’s slow, easy to get wrong, and leaves hidden formatting behind."},
     {t:"Leave it, because readers won’t notice", why:"Mixed fonts look untidy and can carry odd spacing too."},
     {t:"Turn on formatting marks", why:"Marks show spaces and breaks. They don’t remove the website’s font."}
   ]},
   {id:"t1u8-q49", lesson:"t1u8-l2", level:1, q:"Which orientation suits a single wide table with ten columns?", options:[
     {t:"Landscape", ok:true, why:"Landscape is wider than it is tall, so a wide table has more room."},
     {t:"Portrait", why:"Portrait is tall and narrow, so ten columns would be squeezed."},
     {t:"Pageless", why:"Pageless is a Google Docs format for screens. It isn’t an orientation, and it doesn’t print well."},
     {t:"Letter", why:"Letter is a paper size, not an orientation."}
   ]},
   {id:"t1u8-q50", lesson:"t1u8-l7", level:3, q:"Mei sets one right tab stop near the right margin for her price list. Then she presses Tab three times on each line. What happens to the prices?", options:[
     {t:"They don’t line up neatly; one tab per line would jump straight to her stop", ok:true, why:"The first tab already reaches her stop. The extra tabs push each price past it, to a later tab position or onto the next line, so the prices end up out of place. One tab per line plus one stop is the reliable way."},
     {t:"They line up perfectly, because more tabs make it safer", why:"More tabs make it more fragile, not safer."},
     {t:"The prices disappear", why:"Tabs move text; they never delete it."},
     {t:"The page turns landscape", why:"Tabs don’t change page settings."}
   ]},
   {id:"t1u8-q51", lesson:"t1u8-l7", level:1, q:"What is a tab stop?", options:[
     {t:"A fixed position across the page that the Tab key jumps to", ok:true, why:"You can set your own, for example a right tab stop at the right margin for prices."},
     {t:"A setting that stops people pressing Tab", why:"It doesn’t block anything. It decides where a tab lands."},
     {t:"The end of a section", why:"That’s a section break."},
     {t:"A row of dots between words", why:"That’s a dot leader, which some apps add before a tab stop."}
   ]},
   {id:"t1u8-q52", lesson:"t1u8-l3", level:1, q:"Which is a good reason to use a numbered list rather than bullets?", options:[
     {t:"People will follow the steps in order or refer to “step 4”", ok:true, why:"Numbers show order and let people point to one item."},
     {t:"The list has more than three items", why:"Length doesn’t decide it. Order does."},
     {t:"Numbers look more serious", why:"Looks aren’t the reason. Numbers suggest an order, so use them when there is one."},
     {t:"Bullets can’t be read by screen readers", why:"Screen readers announce both kinds of real list."}
   ]},
   {id:"t1u8-q53", lesson:"t1u8-l3", level:1, q:"On a computer, how do you make an item in a real list into a sub-item?", options:[
     {t:"Press Tab at the start of the item", ok:true, why:"Tab moves the item down a level, and Shift+Tab moves it back. On a phone, use the increase-indent button."},
     {t:"Type spaces before it", why:"Spaces only push the text along; the app doesn’t treat it as a sub-item."},
     {t:"Press Enter twice", why:"Enter twice usually ends the list."},
     {t:"Make it smaller", why:"Size doesn’t change the level."}
   ]},
   {id:"t1u8-q54", lesson:"t1u8-l3", level:3, q:"Elena’s data table has an empty row between each month to make it look less crowded. What is the problem?", options:[
     {t:"People moving through the table cell by cell meet empty cells and lose their place", ok:true, why:"Blank rows confuse screen-reader users and break sorting and copying. Use spacing in the cells instead."},
     {t:"Nothing: empty rows are the standard way to add space", why:"Keep data tables simple: no empty rows or columns used to add space."},
     {t:"Empty rows make the file much bigger", why:"File size isn’t the issue. Reading the table is."},
     {t:"Tables can’t have more than 12 rows", why:"Tables can have many rows. Blank ones are the problem."}
   ]},
   {id:"t1u8-q55", lesson:"t1u8-l9", level:1, q:"Which role should you give people who only need to read the final version of a shared document?", options:[
     {t:"Viewer", ok:true, why:"Viewers can read but not change or comment, which is all a final version needs."},
     {t:"Commenter", why:"Commenters can add comments and suggestions, which a final version doesn’t need."},
     {t:"Editor", why:"Editors can change anything, including the sharing settings. Too much for readers."},
     {t:"Owner", why:"There is one owner, and readers don’t need that control."}
   ]},
   {id:"t1u8-q56", lesson:"t1u8-l9", level:3, q:"Tomás must send the final report to an outside funder who can’t open his club’s shared files. What should he send?", options:[
     {t:"A PDF of the final version, with a clear, dated file name", ok:true, why:"A PDF is a fixed copy that can’t be confused with the working file, and a dated name shows which version it is."},
     {t:"An editor link to the working document", why:"The funder can’t open the shared files, and an editor link would let them change the working copy."},
     {t:"The .docx with tracked changes still in it", why:"Old wording and comments shouldn’t go to an outside reader."},
     {t:"A screenshot of each page", why:"Pictures of text can’t be searched or read aloud."}
   ]},
   {id:"t1u8-q57", lesson:"t1u8-l9", level:1, q:"What does a compare tool produce?", options:[
     {t:"A third document that shows the differences as tracked changes or suggestions", ok:true, why:"You give it the original and the edited copy; it marks every difference so you can accept or reject each one."},
     {t:"A list of who opened each file", why:"That is closer to version history or sharing activity."},
     {t:"A PDF of both files", why:"Compare works on editable documents and marks their differences."},
     {t:"A merged copy with every change already accepted", why:"Nothing is accepted for you. You decide each difference."}
   ]},
   {id:"t1u8-q58", lesson:"t1u8-l5", level:1, q:"What is WCAG?", options:[
     {t:"The W3C’s accessibility guidelines, also used for documents", ok:true, why:"WCAG (Web Content Accessibility Guidelines) sets measures such as the 4.5:1 contrast ratio for normal text."},
     {t:"A file format for accessible documents", why:"WCAG is a set of guidelines, not a format."},
     {t:"Word’s accessibility checker", why:"Word’s checker is a tool; WCAG is the standard behind much accessibility advice."},
     {t:"A kind of screen reader", why:"Screen readers are software such as NVDA or VoiceOver."}
   ]},
   {id:"t1u8-q59", lesson:"t1u8-l5", level:2, q:"Where does the title that a screen reader announces when a document opens come from?", options:[
     {t:"The document’s properties or name, not the Title style", ok:true, why:"The Title style marks the title line on the page. The announced title is stored in the file’s properties (Word, LibreOffice) or is its name (Google Docs)."},
     {t:"The biggest line on the first page", why:"Size means nothing to a screen reader."},
     {t:"The first heading in the outline", why:"The outline lists headings; the document title is stored separately."},
     {t:"The footer", why:"Footers hold things like page numbers, not the document’s title property."}
   ]},
   {id:"t1u8-q60", lesson:"t1u8-l10", level:2, q:"Why keep the editable original after you’ve made a PDF?", options:[
     {t:"So you can change it later and make a new PDF", ok:true, why:"PDFs are for reading. When something changes, edit the original and export again."},
     {t:"Because PDFs delete themselves after a year", why:"PDFs don’t expire."},
     {t:"Because the PDF has no text in it", why:"An exported PDF has real text. It just isn’t meant for editing."},
     {t:"There’s no reason; delete it to save space", why:"Without the original, every future change is much harder."}
   ]},
   {id:"t1u8-q61", lesson:"t1u8-l10", level:1, q:"What makes a PDF a tagged PDF?", options:[
     {t:"Hidden labels that tell screen readers what is a heading, list, table or picture", ok:true, why:"Tags carry the document’s structure into the PDF, including alt text, in a sensible reading order."},
     {t:"A password", why:"A password controls who can open it. It adds no structure."},
     {t:"Colored highlights on the headings", why:"Colors change the look only."},
     {t:"A file name with keywords", why:"The name doesn’t change what’s inside the file."}
   ]},
   {id:"t1u8-q62", lesson:"t1u8-l10", level:3, q:"Sione downloads a Google Doc as a .docx file, then keeps editing the online document. What happens to the .docx?", options:[
     {t:"It doesn’t change: it’s a separate copy", ok:true, why:"A download is a copy from that moment. Later online edits don’t reach it, so download again when he needs the new version."},
     {t:"It updates by itself whenever the online document changes", why:"Downloaded files aren’t linked to the online document."},
     {t:"It is deleted after the next edit", why:"Nothing deletes it; it just goes out of date."},
     {t:"It becomes a PDF", why:"The format stays .docx."}
   ]},
   {id:"t1u8-q63", lesson:"t1u8-l10", level:2, q:"What is OCR for?", options:[
     {t:"Turning a picture of text, such as a scan, into real text", ok:true, why:"After OCR the words can be searched, copied and read aloud. Check the result, because OCR makes mistakes."},
     {t:"Making a PDF smaller", why:"That’s compression."},
     {t:"Locking a PDF with a password", why:"That’s encryption, which OCR doesn’t do."},
     {t:"Turning a document into PDF/A", why:"PDF/A is an export setting for long-term storage."}
   ]},
   {id:"t1u8-q64", lesson:"t1u8-l11", level:1, q:"In a mail merge, what is the data source?", options:[
     {t:"A list with one row per person and one column per detail", ok:true, why:"Each row becomes one copy, and each column fills one merge field."},
     {t:"The letter with placeholders in it", why:"That’s the main document."},
     {t:"The printer", why:"The printer comes at the end. The data source is the list."},
     {t:"A template", why:"A template is a clean starting document. A merge needs a list of people."}
   ]},
   {id:"t1u8-q65", lesson:"t1u8-l11", level:2, q:"What belongs in a template for monthly meeting minutes?", options:[
     {t:"Styles, page setup, header and footer, and placeholders such as “[Date]”", ok:true, why:"A template holds what stays the same, plus short notes on what to fill in."},
     {t:"Last month’s decisions and names", why:"One-off content should be deleted from a template, or every copy starts with old information."},
     {t:"Nothing but the title", why:"Then it saves very little work. The point is to reuse the setup."},
     {t:"A PDF of last month’s minutes", why:"A PDF isn’t a starting document you can type into."}
   ]},
   {id:"t1u8-q66", lesson:"t1u8-l11", level:3, q:"A mail merge for 80 members makes 81 letters, and the first one starts “Dear First name”. What most likely went wrong?", options:[
     {t:"The header row of the list was treated as a person", ok:true, why:"The header row names the fields. When the app is told the list has no header row, it makes a letter from it too."},
     {t:"One member’s name is missing", why:"A missing name would give a gap in one letter, not an extra letter."},
     {t:"The main document has too many merge fields", why:"More fields don’t make more letters. The number of rows does."},
     {t:"The printer printed one page twice", why:"The extra letter comes from the merge, with the column names in it."}
   ]}
  ]
});

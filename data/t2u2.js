/* Track 2 · Unit 2 · Structuring pages with HTML */
ICA.addUnit({
  id:"t2u2", track:"t2", n:2, title:"Structuring pages with HTML", icon:"🧱",
  blurb:"How HTML really works, in eleven short lessons with practice that works on a phone. You learn elements, tags and attributes, and the skeleton every page needs. You learn the elements that give text, links, images, tables and forms their meaning. Then you check your page with a validator, so that browsers, search engines and screen readers all understand it.",
  goals:[
    "Read and write HTML elements with correct nesting, quoted attributes, comments and character references, and predict what a browser does with mistakes",
    "Build a complete page skeleton with a doctype, a language, a character set, a viewport and a title, and explain what each part is for",
    "Mark up text by meaning: headings in order, paragraphs, lists, emphasis, quotations and dates",
    "Write links that make sense out of context, and add images with useful alt text, a real size and a sensible format",
    "Divide a page into regions, and build an accessible data table and a labeled form",
    "Check a page with the W3C validator and a short accessibility check"
  ],
  read:[
    {book:"mdn", where:"Core modules → “Structuring content with HTML” (the module overview and its first pages: “Basic HTML syntax”, “What’s in the head? Web page metadata”, “Headings and paragraphs”)", note:"MDN’s HTML module covers everything in this unit, with live examples and short tests. Each lesson names the exact pages."},
    {book:"mdn", where:"Structuring content with HTML → “Creating links”, “HTML images”, “Structuring documents”, “HTML table basics”, “HTML table accessibility”, “Forms and buttons in HTML” and “Debugging HTML”"}
  ],
  lessons:[
  /* ===================== LESSON 1 · Elements, tags and attributes ===================== */
  {id:"t2u2-l1", title:"Elements, tags and attributes", minutes:60,
   hook:{q:"An HTML file has a mistake: one closing tag is missing. What does the browser do when it opens the page?", options:["It shows an error message instead of the page","It refuses to open the file","It shows the page anyway, and guesses where the element ends","It shows the HTML code as plain text"], answer:2, reveal:"**It shows the page anyway, and guesses.** Browsers never refuse to show a page because of an HTML mistake. They follow repair rules and carry on, but their guess may not be what you meant. In this lesson you learn how an element is built, so you can write it correctly and spot the mistakes that the browser hides."},
   goals:[
     "Name the parts of an element: opening tag, content, closing tag",
     "Add attributes to an opening tag, with the value in straight quotes",
     "Nest elements correctly: last opened, first closed",
     "Predict what a browser does with overlapping or unclosed tags, and fix them"
   ],
   learn:[
    {h:"Labels around content", body:[
      {lead:"HTML doesn’t draw a page. It labels the parts of your content, and the browser decides how to show each kind of part."},
      "**Time for this lesson:** about 20 minutes of reading and about 40 minutes of practice. All four **Your turn** tasks **work on a phone**, in the Web Lab.",
      "Imagine printing a recipe and marking it up with a pen. You draw a line around the title and write “heading” beside it. You mark the shopping items and write “list”. You mark a warning and write “important”. HTML (HyperText Markup Language) does the same thing. The only difference is that the labels are typed into the text itself.",
      "Here is plain text, then the same text marked up:",
      {code:'Lemon drizzle cake\nA soft sponge with a sharp, sweet glaze.', lang:"txt", label:"Plain text"},
      {code:'<h1>Lemon drizzle cake</h1>\n<p>A soft sponge with a sharp, sweet glaze.</p>', lang:"html", label:"The same text in HTML", weblab:"wl-first-page"},
      "You met these two labels in Unit 1. `<h1>` labels the main heading of the page, and `<p>` labels a paragraph. The browser reads them and shows a big heading and a normal paragraph. Search engines read them too, and so do [[screen-reader|screen readers]], the programs that read a page aloud for people who are blind or have low vision. That is why this unit is about choosing the label that matches the **meaning**, not the look.",
      {key:"HTML says what each piece of content is. CSS (Unit 3) says how it looks. JavaScript (Unit 4) says how it behaves."}
    ]},
    {h:"Anatomy of an element", body:[
      "Each labeled piece is an [[element]]. Most elements have three parts. Here is a link, which you also met in Unit 1:",
      {fig:'<svg viewBox="0 0 340 186"><text x="106" y="50" text-anchor="middle">opening tag</text><text x="239" y="50" text-anchor="middle">content</text><text x="304" y="32" text-anchor="middle">closing</text><text x="304" y="50" text-anchor="middle">tag</text><rect class="d-gold" x="8" y="60" width="188" height="42" rx="6" stroke-width="2"/><rect class="d-lup" x="34" y="67" width="138" height="28" rx="4" stroke-width="1.5"/><text x="12" y="86" font-family="monospace">&lt;a</text><text x="40" y="86" font-family="monospace" textLength="126" lengthAdjust="spacing">href="menu.html"</text><text x="178" y="86" font-family="monospace">&gt;</text><rect class="d-sage" x="202" y="60" width="74" height="42" rx="6" stroke-width="2"/><text x="239" y="86" text-anchor="middle" font-family="monospace">Our menu</text><rect class="d-gold" x="282" y="60" width="44" height="42" rx="6" stroke-width="2"/><text x="304" y="86" text-anchor="middle" font-family="monospace">&lt;/a&gt;</text><text class="s" x="56" y="118" text-anchor="middle">name</text><text class="s" x="122" y="118" text-anchor="middle">value</text><text x="103" y="136" text-anchor="middle">attribute</text><path class="d-ink" d="M8,148 L8,156 L326,156 L326,148" stroke-width="1.5"/><text x="167" y="176" text-anchor="middle">all of it together is one element</text></svg>', alt:"The link element <a href=\"menu.html\">Our menu</a> split into parts. The opening tag, <a href=\"menu.html\">, is outlined in gold, and inside it the attribute href=\"menu.html\" is outlined in lupine, with href labeled name and \"menu.html\" labeled value. The words Our menu, outlined in sage, are the content. </a>, in gold, is the closing tag. A bracket underneath says all of it together is one element.", cap:"An element is the opening tag, the content and the closing tag together. Attributes go inside the opening tag."},
      {list:[
        "The [[opening-tag|opening tag]], such as `<a>`: the element’s name between angle brackets `< >`. It says “this kind of thing starts here”.",
        "The **content**: the text (or other elements) that the label applies to. Here it is **Our menu**, the words visitors see and tap.",
        "The [[closing-tag|closing tag]], such as `</a>`: the same name with a forward slash `/` after the `<`. It says “it ends here”."
      ]},
      "People often say “tag” when they mean “element”. Keep the two apart: a [[tag]] is only the marker in angle brackets, while the element is the whole thing, from the opening tag to the closing tag, including the content. So a paragraph element has two tags.",
      "Element names are not case-sensitive, so `<P>` works too. But almost everyone writes them in lowercase, and so do MDN and this course.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Open your scratch page, **Your first page**, in the Web Lab (the Practice link below). In Unit 1 you used it to try out HTML. Delete everything except the first line, the note that starts with `<!--`. Then type these three lines under it. Use the Lab’s symbol keys for `<`, `>` and `/`:",
      {code:'<h1>Riverside Café</h1>\n<p>Fresh bread every morning.</p>\n<p>Open from 8 am.</p>', lang:"html", label:"Type this in your scratch page"},
      {ol:[
        "Look at the Preview. You should see **Riverside Café** as a large, bold heading, and two lines of normal text under it.",
        "Now count what you typed. How many **elements** are there, and how many **tags**? Write both numbers down before you look at the answer."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"},
      {h:"Answer to Your turn 1"},
      {table:[
        ["Count","Answer","Why"],
        ["Elements","3","One heading and two paragraphs"],
        ["Tags","6","Each element has an opening tag and a closing tag"]
      ]}
    ]},
    {h:"Attributes: extra information", body:[
      "An [[attribute]] adds information about an element that isn’t part of its visible content. It goes inside the opening tag, after the element’s name and a space. It is written as a **name**, an equals sign and a **value** in quotes: `name=\"value\"`.",
      {code:'<a href="menu.html" lang="en">Our menu</a>\n<img src="cake.jpg" alt="Lemon drizzle cake">', lang:"html"},
      {list:[
        "`href` says where the link goes, and `lang` says which language the text is in.",
        "`src` says which image file to show, and `alt` gives words that are shown or read aloud when people can’t see the image.",
        "`<img>` has no closing tag, because it holds no text. Lesson 2 explains elements like this."
      ]},
      "Separate several attributes with spaces. Their order doesn’t matter. Lessons 6 and 7 cover links and images in detail.",
      {h:"Always quote the value"},
      "Quotes are optional when a value has no spaces and no special characters such as `=`, `<`, `>` or quote marks. So `href=menu.html` works. But a value with a space breaks without quotes, and the browser gives no warning:",
      {code:'<img src="cake.jpg" alt=Lemon drizzle cake>', lang:"html", label:"Broken on purpose", cap:"The browser reads this as `alt=\"Lemon\"` plus two extra attributes named `drizzle` and `cake`, which mean nothing. A screen reader would say only “Lemon”."},
      "The space ends a value that has no quotes. Single quotes (`'…'`) and double quotes (`\"…\"`) both work. Pick one style and keep it; most people use double quotes.",
      {warn:"Quotes in code must be **straight**, like `\"`. Phones and word processors often change them into curly quotes (“ ”), and HTML doesn’t accept those (Unit 1, Lesson 7). In the Web Lab, the `\"` key under the editor always types a straight quote."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Stay in your scratch page. Under your paragraphs, add this image. The Lab has no file called cake.jpg, so the browser shows the alt words in its place:",
      {code:'<img src="cake.jpg" alt="Lemon drizzle cake">', lang:"html", label:"Add this line"},
      {ol:[
        "The Preview should show the words **Lemon drizzle cake** where the photo would be. Some browsers also show a small broken-picture icon.",
        "Now delete the two quote marks around `Lemon drizzle cake`. The Preview should show only **Lemon**. The rest of the value is lost.",
        "Press **Check**. Ignore the checklist about Green Corner Garden under it: it belongs to the old challenge. At the top, read the message under **HTML · line 5**. It starts “In <img>, the value of alt has a space but no quotes”.",
        "Put the quotes back. **Lemon drizzle cake** should appear again."
      ]}
    ]},
    {h:"Elements inside elements", body:[
      "Elements can contain other elements. This is called [[nesting]], and it is how a page gets its structure. A paragraph can contain a link, and a link can contain words marked as important.",
      {code:'<p>We are open <strong>every day</strong> until 6 pm.</p>', lang:"html"},
      "`<strong>` marks words as important, and browsers show them in bold. Here the `<strong>` element is a **child** of the `<p>` element, and the `<p>` is its **parent**. The rule is simple: an element must close inside the element that contains it. Think of boxes inside boxes. A box can be inside another box, but two boxes can’t half-overlap. So you close tags in reverse order: **last opened, first closed**.",
      {fig:'<svg viewBox="0 0 340 266"><text x="8" y="18">Right: one box fully inside another</text><rect class="d-sage" x="8" y="28" width="324" height="64" rx="6" stroke-width="2"/><text x="16" y="48" font-family="monospace">&lt;p&gt;</text><rect class="d-lup" x="100" y="42" width="150" height="38" rx="5" stroke-width="2"/><text x="175" y="66" text-anchor="middle" font-family="monospace">&lt;strong&gt;</text><text x="8" y="114" font-family="monospace">&lt;p&gt;Open &lt;strong&gt;daily&lt;/strong&gt;.&lt;/p&gt;</text><text x="8" y="146">Wrong: the boxes overlap</text><rect class="d-sage" x="8" y="156" width="200" height="64" rx="6" stroke-width="2"/><text x="16" y="176" font-family="monospace">&lt;p&gt;</text><rect class="d-rose" x="120" y="170" width="212" height="38" rx="5" stroke-width="2"/><text x="270" y="194" text-anchor="middle" font-family="monospace">&lt;strong&gt;</text><text x="8" y="242" font-family="monospace">&lt;p&gt;Open &lt;strong&gt;daily.&lt;/p&gt;&lt;/strong&gt;</text><text class="s" x="8" y="262">Close in reverse order: last opened, first closed.</text></svg>', alt:"Two diagrams. Top, labeled right: a sage box marked p contains a lupine box marked strong entirely inside it, with the code <p>Open <strong>daily</strong>.</p>. Bottom, labeled wrong: a sage box marked p and a rose box marked strong overlap. The strong box sticks out past the end of p, with the code <p>Open <strong>daily.</p></strong>. A note says close in reverse order: last opened, first closed.", cap:"Correct nesting and overlapping tags."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "At the bottom of your scratch page, type the line from the box above: `<p>We are open <strong>every day</strong> until 6 pm.</p>`. In the Preview, **every day** should be bold.",
        "Now break the nesting on purpose. Move `</strong>` to the very end, after `</p>`, so the line reads `<p>We are open <strong>every day until 6 pm.</p></strong>`.",
        "In the Preview, the bold now runs to the end of the sentence. Press **Check** and read the first **HTML · line** message. It starts “</p> closes <p> while <strong> … is still open inside it”.",
        "Put `</strong>` back straight after **every day**. Check again: the nesting messages should be gone."
      ]}
    ]},
    {h:"What a browser does with mistakes", body:[
      "Browsers never refuse to show a page. The HTML standard gives them rules for repairing broken markup, so you get **something**, but not always what you meant. Here are three real results from Chromium, the engine inside Chrome and Edge:",
      {table:[
        ["You write","The browser builds"],
        ["`<p>Doors open at <strong>7 pm.</p><p>Bring a cushion.</p>`","It closes the `<strong>` at the end of the first paragraph, then opens it again: “Bring a cushion.” comes out bold too."],
        ["`<p>Shopping:<ul><li>Eggs</li></ul></p>`","A list (`<ul>`, Lesson 4) can’t go inside a paragraph. So the `<p>` ends before the list, and the extra `</p>` becomes a new, empty paragraph."],
        ["`<p>Visit <a href=\"https://example.org/>our site</a> today.</p>` (a quote is missing)","Everything after the missing quote becomes part of the attribute value. Here the link and all the text after it disappear."]
      ]},
      "So mistakes in HTML don’t produce error messages on the page. They produce strange formatting, missing text or broken structure. The Web Lab’s **Check** button finds many of them, and Lesson 11 shows a free tool that finds them on any page.",
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      "The Web Lab challenge **Fix it: tangled tags** has a short text with two mistakes.",
      {ol:[
        "Open **Fix it: tangled tags** (the Practice link below). Press **Check** before you change anything, and read the **HTML · line** messages.",
        "Fix the order of `</strong>` and `</em>` on line 1: last opened, first closed. (`<em>` marks stressed words, shown in italics. Lesson 5 explains it.)",
        "Add the missing `</p>` at the end of line 1.",
        "Press **Check** again until every check is ticked and you see “✓”."
      ]},
      {lab:"wl-fix-nesting", t:"Challenge: Fix it: tangled tags (works on a phone)"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A tag and an element are the same thing.”** The tag is the marker. The element is the opening tag, the content and the closing tag together.",
        "**“If it looks right, the HTML is right.”** Browsers repair mistakes without telling you. Broken nesting can look fine today and cause problems when you add CSS or JavaScript.",
        "**“Quotes are optional, so I can leave them out.”** Only when the value has no spaces. Quoting every value is the safe habit.",
        "**“The browser will tell me about mistakes.”** It won’t: it guesses and carries on. Use the Lab’s **Check** button, and later a validator (Lesson 11)."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l1-x1", type:"mcq", q:"Look at `<p>Open daily</p>`. Which statement is accurate?", after:1, options:[
      {t:"The two tags and the text form one element", ok:true, why:"Right. `<p>` and `</p>` are two tags, the markers. The element is everything from the opening tag to the closing tag, content included."},
      {t:"It contains two elements: `<p>` and `</p>`", why:"Those are the opening and closing tags of a **single** paragraph element, not two elements."},
      {t:"“Open daily” is an attribute of the paragraph", why:"Attributes are inside the opening tag, like `lang=\"en\"`. The words between the tags are the element’s content."},
      {t:"The closing tag is optional, so it isn’t part of the element", why:"When a closing tag is written, it belongs to the element. Writing it is the clearest habit."}
    ]},
    {id:"t2u2-l1-x2", type:"mcq", q:"Kenji writes `<img src=\"stall.jpg\" alt=Our market stall>`. What does the browser do with the alt attribute?", after:2, options:[
      {t:"It reads `alt=\"Our\"`, plus two extra attributes called `market` and `stall`", ok:true, why:"A value without quotes ends at the first space. The rest becomes meaningless attribute names, so a screen reader would announce just “Our”. Quoting the value fixes it."},
      {t:"It reads the whole phrase “Our market stall”, because quotes are optional", why:"Quotes are only optional when the value has no spaces. Here the space cuts the value short."},
      {t:"It refuses to show the image", why:"Browsers don’t refuse; they repair. The image still shows, but its alt text is wrong."},
      {t:"It shows an error message on the page", why:"HTML mistakes never show error messages on the page, which is why they’re easy to miss. The Lab’s Check button or a validator would report it."}
    ]},
    {id:"t2u2-l1-x3", type:"mcq", q:"Ana’s event page contains `<p>Entry is <strong>free.</p><p>Doors open at 7 pm.</p>`. How will it look?", after:4, options:[
      {t:"“free.” and the whole next paragraph are bold", ok:true, why:"The `<strong>` was never closed. The browser closes it at the end of the first paragraph and then opens it again in the next one, so the bold spreads. Closing `</strong>` before `</p>` fixes it."},
      {t:"Only “free.” is bold; the browser knows where it should stop", why:"The browser can only follow its repair rules; it can’t read Ana’s mind. Those rules carry the open `<strong>` into the next paragraph."},
      {t:"Nothing is bold, because the element is broken", why:"Browsers don’t throw away a broken element; they repair it. The repair here makes more text bold, not less."},
      {t:"The page shows the tags as text", why:"Tags are only shown as text when written with references like `&lt;` (Lesson 2). These are real tags, just badly nested."}
    ]},
      {id:"t2u2-l1-x9", type:"explain", q:"Explain what is wrong with `<p>This is <strong>very important</p></strong>`, and why the browser showing something doesn’t mean the HTML is fine.", after:4, hint:"Think of boxes inside boxes. What does a browser do with broken markup?", model:"Elements nest like boxes. An element must close inside the element that contains it, and two boxes can’t half-overlap. Here `<strong>` opens inside the `<p>`, so `</strong>` should come before `</p>`. Browsers never refuse to show a page. The HTML standard gives them repair rules, so they guess and carry on. But the guess may not be what you meant. There is no error message, only odd formatting or broken structure. This is why a checking tool is useful for finding mistakes like this.", points:["States the rule: an element must close inside the element that contains it", "Says `</strong>` should come before `</p>`", "Says browsers repair or guess without showing an error", "Says the guess may not be what was meant (odd formatting or broken structure)"]}
   ],
   apply:{intro:"Write a small page of your own and check that the browser builds what you meant.", tasks:[
     {t:"A mini page for a place you know (works on a phone, about 10 minutes)", how:[
       "Open your scratch page, **Your first page**, in the Web Lab. Delete everything except the first line.",
       "Write a heading with `<h1>` and two paragraphs with `<p>` about a place you know: a café, a park, a shop.",
       "In one paragraph, mark two or three words as important with `<strong>`, nested correctly.",
       "Add one image with `src` and a quoted `alt` of at least three words, such as `alt=\"The park gate in spring\"`.",
       "Press **Check**. You are done when no **HTML · line** messages appear at the top. The unticked Green Corner Garden items don’t matter here."
     ], write:"Paste your HTML."},
     {t:"Optional, needs a computer: see the repaired code", how:{
       win:["Save the broken line from Your turn 3 in a file called `test.html` (in Notepad, choose **Save as type: All files** so it doesn’t become test.html.txt). Double-click it to open it in your browser.","Press [[kbd:F12]] (or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:I]]) to open the developer tools and choose the **Elements** tab (Chrome, Edge) or **Inspector** (Firefox).","Find the paragraph. The tools show the code the browser **built**, with its repairs, not the code you typed (Unit 1, Lesson 8)."],
       mac:["Save the broken line in `test.html`. In TextEdit, first choose **Format → Make Plain Text**; a code editor such as VS Code avoids this step. Double-click the file to open it in your browser.","In Chrome, Edge or Firefox press [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]]. In Safari, first turn on **Settings → Advanced → Show features for web developers**, then press [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]].","Find the paragraph and compare the repaired code with what you typed."],
       chromeos:["Use an editor from Unit 1 to create `test.html` and open it in Chrome (from the Files app, double-click it).","Press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:I]] and choose **Elements**.","Find the paragraph and compare the repaired code with what you typed."],
       phone:["Mobile browsers don’t include developer tools, so stay in the Web Lab. Its Preview shows the result of the browser’s repairs, and **Check** lists the mistakes in words."]
     }}
   ], proof:"A small page with a heading, two paragraphs, a correctly nested `<strong>` and an image with a quoted alt. The Lab’s Check shows no **HTML · line** messages."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Basic HTML syntax” (sections: Anatomy of an HTML element, Attributes)"}
   ]
  },
  /* ===================== LESSON 2 · Spaces, comments and special characters ===================== */
  {id:"t2u2-l6", title:"Spaces, comments and special characters", minutes:55,
   hook:{q:"In HTML you type `<p>Open      Monday` then press Enter twice and type `to Friday</p>`. What does the browser show?", options:["The words exactly as typed, with the six spaces and the blank line","“Open Monday to Friday” on one line, with single spaces","An error message, because the spacing is wrong","Two separate paragraphs"], answer:1, reveal:"The browser shows “Open Monday to Friday” with single spaces. In HTML, any run of spaces, tabs and line breaks becomes one space, so the spacing in your file is for you, not the reader. This lesson shows how to make real line breaks, how to leave notes in your code, and how to show characters such as `<` that HTML uses itself."},
   goals:[
     "Predict what the browser does with extra spaces and line breaks, and use `<br>` for a real line break",
     "Recognize void elements, which have no closing tag",
     "Write an HTML comment, and know that anyone can read it",
     "Show `<`, `>` and `&` on a page with character references"
   ],
   learn:[
    {h:"Spaces and line breaks in your file", body:[
      {lead:"The spaces and line breaks you type are for you. The browser shows text with single spaces."},
      "**Time for this lesson:** about 15 minutes of reading and about 40 minutes of practice. All four **Your turn** tasks **work on a phone**, in your scratch page.",
      "When the browser shows text, it turns every run of spaces, tabs and line breaks into a single space. The warm-up showed this. It means you can spread your code over several lines and indent it, and the reader never sees it:",
      {code:'<p>\n  We are open\n  <strong>every day</strong>\n  until 6 pm.\n</p>', lang:"html", cap:"The page shows one line: We are open **every day** until 6 pm."},
      "Indenting, or starting a line with a few spaces, shows which element is inside which. The usual style is two spaces for each level of nesting. On a phone you can leave the spaces out, because the browser ignores them. If you want them, the **⇥** key under the Web Lab’s editor types two spaces. Pressing Enter in the Lab always starts the new line at the left edge.",
      "Two results surprise beginners. Pressing Enter in your file doesn’t start a new line on the page. And typing ten spaces doesn’t indent text on the page; that is a job for CSS (Unit 3). For a new paragraph, use a new `<p>`. For a line break inside a paragraph, as in an address or a poem, use `<br>`.",
      {tip:"One element is different: `<pre>` keeps spaces and line breaks exactly as typed. It is useful for showing code or text art."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "Open your scratch page, **Your first page**, and delete everything except the first line.",
        "Type `<p>Open      Monday` with six spaces before Monday. Press Enter twice, then type `to Friday</p>`.",
        "Look at the Preview: **Open Monday to Friday** on one line, with single spaces.",
        "Type `<br>` straight after **Monday**. Now **to Friday** should start on a new line.",
        "Add a second paragraph under it: `<p>Closed on Sundays.</p>`. It should appear with a small gap above it, because browsers put space between paragraphs."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"Void elements", body:[
      "`<br>` has no closing tag, because it can’t hold any content: it only marks a point in the text. Elements like this are called [[void-element|void elements]]. You have now met three:",
      {table:[
        ["Element","What it does"],
        ["`<br>`","A line break inside text, as in an address or a poem"],
        ["`<img>`","Shows an image; all its information is in attributes"],
        ["`<hr>`","A line between two topics (Lesson 4 explains what it means)"]
      ]},
      "Three more come later in this unit: `<meta>` and `<link>` in Lesson 3, and `<input>` in Lesson 10.",
      "You may see void elements written with a slash, like `<br />`. That style comes from XHTML, an older and stricter way of writing HTML. In HTML the slash is allowed on void elements, and the browser ignores it. So `<br>` and `<br />` do exactly the same thing. Choose one style and keep it.",
      {warn:"The slash doesn’t close other elements. `<strong />` doesn’t make an empty bold element: the browser reads it as an opening `<strong>`, so all the text after it turns bold."},
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      {ol:[
        "At the bottom of your scratch page, type `<p>Bring a <strong />cushion.</p>` and, on the next line, `<p>Doors open at 7.</p>`.",
        "Look at the Preview: **cushion.** is bold, and so is the whole next paragraph. The slash didn’t close anything.",
        "Press **Check**. Under **HTML · line**, the Lab says that `<strong/>` doesn’t close itself in HTML.",
        "Fix it: `<p>Bring a <strong>cushion</strong>.</p>`. Only **cushion** should be bold now."
      ]}
    ]},
    {h:"Comments: notes in your code", body:[
      "An [[html-comment|HTML comment]] is a note for people who read the code. The browser skips it:",
      {code:'<!-- Opening hours change in winter -->\n<p>Open 8 am to 6 pm.</p>', lang:"html", cap:"The page shows only: Open 8 am to 6 pm."},
      "A comment starts with `<!--` and ends with `-->`. The first line of your scratch page is a comment: that is why you never see it in the Preview. Comments are useful for leaving notes, and for hiding a piece of HTML for a while without deleting it. Programmers call this “commenting out”.",
      {warn:"Comments are invisible on the page, but they are **not** private. Anyone can read them in the page’s source (Unit 1, Lesson 8). Never put passwords, keys or private notes in a comment."},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      "On a phone, `!` and `-` are on your keyboard’s symbol page, not on the Lab’s keys.",
      {ol:[
        "Above your first paragraph, add the comment `<!-- Check the hours in October -->`. The Preview shouldn’t change.",
        "Now comment out the paragraph **Closed on Sundays.**: type `<!--` before its `<p>` and `-->` after its `</p>`. The paragraph should disappear from the Preview.",
        "Delete the `<!--` and the `-->` again. The paragraph comes back."
      ]}
    ]},
    {h:"Special characters", body:[
      "Because `<` starts a tag, you can’t always type it as ordinary text. Write `a<b` in a paragraph, and the browser tries to read `<b` as the start of a tag, so your text is damaged. A [[character-reference|character reference]] solves this. It is a short code that starts with `&`, ends with `;`, and stands for one character:",
      {table:[
        ["To show","Write","When you need it"],
        ["<","`&lt;`","Always, in text. A bare `<` only survives by luck (before a digit or a space), and a validator reports it"],
        [">","`&gt;`","Optional in text, but often used with `&lt;` so the pair matches"],
        ["&","`&amp;`","When the & is followed by letters that could be read as a reference. Writing `&amp;` every time is the simplest habit"],
        ["\"","`&quot;`","Inside an attribute value that is wrapped in double quotes"]
      ]},
      "`lt` stands for “less than” and `gt` for “greater than”, and `amp` is short for ampersand, the name of the & sign. So to write about HTML in HTML, you use the references:",
      {code:'<p>Start each paragraph with &lt;p&gt;.</p>\n<p>Fish &amp; chips: 9.50</p>', lang:"html", cap:"The page shows: Start each paragraph with <p>. Fish & chips: 9.50"},
      "You don’t need references for accented letters, other alphabets or symbols such as é, ñ, ü, 日本, € or emoji. Type them directly, as long as the page declares the [[utf-8|UTF-8]] character encoding. Lesson 3 shows the line that does this, and the Web Lab always includes it.",
      {tip:"Some named references exist for convenience, such as `&copy;` (©) and `&nbsp;`, a “no-break space” that keeps two words on the same line, as in “10 kg”. On a phone, `&` is on your keyboard’s symbol page; `;` is on the Lab’s keys."},
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, type `<p>Start each paragraph with <p>.</p>`.",
        "Look at the Preview: it shows **Start each paragraph with**, and then a lonely period on a new line. The browser read the second `<p>` as a new paragraph.",
        "Replace the inner `<p>` with `&lt;p&gt;`. The Preview should now show **Start each paragraph with <p>.**",
        "Add one more line: `<p>&copy; 2026 Riverside Café</p>`. The Preview should show **© 2026 Riverside Café**."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Extra spaces and blank lines will show on the page.”** They become one space. Use `<p>` and `<br>` for structure, and CSS for spacing.",
        "**“`<br />` is the modern, correct way.”** The slash is optional on void elements and ignored. Neither style is more correct.",
        "**“A slash at the end closes any element.”** Only void elements have no closing tag. `<strong />` stays open.",
        "**“Comments are hidden.”** They are hidden from the page, but anyone who views the source can read them.",
        "**“I need a reference for every special letter.”** With UTF-8, type é, ñ or 日本 directly. References are for `<`, `&` and quotes inside attributes."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l1-x6", type:"mcq", q:"Sione’s file says:\n`<p>Line one`\n(blank line)\n`Line two</p>`\nHe wants “Line two” on a new line inside the same paragraph. What should he do?", after:0, options:[
      {t:"Put `<br>` after “Line one”", ok:true, why:"`<br>` is the element for a line break that belongs to the content, as in an address or a poem. Line breaks in the file become a single space."},
      {t:"Add more blank lines in the file", why:"All the spaces and line breaks in the file become one space, however many there are."},
      {t:"Type spaces until the text wraps", why:"Runs of spaces also become one space, and the wrap point would change on every screen size anyway."},
      {t:"Wrap the text in `<!-- -->`", why:"That’s a comment: the browser would hide both lines."}
    ]},
    {id:"t2u2-l1-x4", type:"sort", q:"Sort these elements: which are void (no content, no closing tag) and which need a closing tag?", after:1, buckets:["Void: no closing tag","Has content and a closing tag"], items:[
      {t:"`<br>`", b:0, why:"A line break holds nothing; it only marks a point in the text."},
      {t:"`<img>`", b:0, why:"An image’s information is all in attributes (`src`, `alt`), so there’s no content to wrap."},
      {t:"`<hr>`", b:0, why:"A break between topics holds nothing; it only marks a point between two parts."},
      {t:"`<p>`", b:1, why:"A paragraph wraps text, so it has content and a closing tag."},
      {t:"`<a>`", b:1, why:"A link wraps its link text: `<a href=\"…\">Our menu</a>`."},
      {t:"`<strong>`", b:1, why:"It wraps the words that are important."},
      {t:"`<h1>`", b:1, why:"It wraps the heading text: `<h1>Menu</h1>`."}
    ]},
    {id:"t2u2-l1-x5", type:"number", q:"How many **elements** are in this snippet?\n`<p>Open <strong>daily</strong>, see <a href=\"hours.html\">our hours</a>.<br>Closed in August.</p>`", after:1, answer:4, tol:0, unit:"elements", why:"`<p>`, `<strong>`, `<a>` and `<br>`: four elements. The paragraph contains the other three. `<br>` is a void element: one tag, but still a whole element.", wrongs:[
      {v:3, tol:0, why:"You probably skipped `<br>`. It has no closing tag, but it’s still an element (a void element)."},
      {v:7, tol:0, why:"That counts tags, not elements. Paired tags (opening and closing) make one element each: p, strong and a, plus the void br."},
      {v:1, tol:0, why:"The paragraph is the outer element, but the elements nested inside it count too."}
    ], hint2:"Count each opening tag once; closing tags don’t start new elements."},
    {id:"t2u2-l1-x7", type:"match", q:"Hana is writing a page that explains HTML. Match what she wants the reader to see with what she should type.", after:3, pairs:[
      ["<","&lt;","`lt` stands for “less than”. A bare `<` before a letter starts a tag."],
      ["&","&amp;","Every character reference starts with &, so the & itself needs a reference when it could be misread."],
      [">","&gt;","“Greater than”. Often optional in text, but it pairs neatly with `&lt;`."],
      ["\" inside a double-quoted attribute","&quot;","A plain \" would end the attribute value early."],
      ["é in “café”","é (just type it)","With UTF-8 declared, accented letters and other alphabets need no reference."]
    ]},
    {id:"t2u2-l1-x8", type:"spot", q:"Mei’s snippet has some mistakes. Tap every part that is wrong.", after:3, ask:"This is a mistake", mono:true, parts:[
      {t:"<p>", flag:false, why:"A correct opening tag."}, "Come to our ", {t:"<a href=\"quiz.html\">", flag:false, why:"A correct opening tag with a quoted attribute value."}, "quiz night", {t:"</a>", flag:false, why:"Closes the link correctly."}, " at the ", {t:"<strong>library</p></strong>", flag:true, why:"Overlapping tags: `<strong>` was opened inside the paragraph, so it must close before `</p>`: `<strong>library</strong></p>`."}, "\n", {t:"<img src=\"quiz.png\" alt=Quiz night poster>", flag:true, why:"The alt value has spaces but no quotes, so it becomes `alt=\"Quiz\"` plus junk attributes. Write `alt=\"Quiz night poster\"`."}, "\n<p>Teams ", {t:"&amp;", flag:false, why:"The correct way to show an & in text."}, " snacks", {t:"<br>", flag:false, why:"A void element: it doesn’t need a closing tag."}, "Ages 5 ", {t:"<", flag:true, why:"This one happens to display, because a digit follows it. But a validator reports it as an error, and before a letter it would start a tag. Write `&lt;` to show the symbol."}, "12 welcome</p>"
    ]}
   ],
   apply:{intro:"Use line breaks, a comment and references in one small piece of real text.", tasks:[
     {t:"An address card (works on a phone, about 10 minutes)", how:[
       "In your scratch page, delete everything except the first line.",
       "Write a heading with the name of a place, such as a café or a library. Under it, write its address in **one** paragraph, with `<br>` between the lines.",
       "Add a comment above the address with a note for yourself, such as `<!-- check the postal code -->`. It must not appear in the Preview.",
       "Add a paragraph that uses `&amp;`, such as `Tea &amp; cake every Sunday`, and one that uses `&lt;`, such as `Children &lt;12 free`.",
       "Press **Check**. You are done when no **HTML · line** messages appear at the top."
     ], write:"Paste your HTML."}
   ], proof:"An address in one paragraph with line breaks, a hidden comment, and `&amp;` and `&lt;` showing as & and < in the Preview."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Basic HTML syntax” (sections: Void elements, Whitespace in HTML, Character references, HTML comments)"}
   ]
  },
  /* ===================== LESSON 3 · A whole page ===================== */
  {id:"t2u2-l2", title:"A whole page", minutes:70,
   hook:{q:"You delete the `<html>`, `<head>` and `<body>` tags from a working page, but keep everything between them. What happens when you open it?", options:["A blank white page","An error message from the browser","The page looks the same, because the browser adds those elements back","Only the title shows, in the middle of the page"], answer:2, reveal:"The page looks the same. The HTML standard lets you leave out those three pairs of tags, and the browser builds the html, head and body elements anyway. Other parts of the skeleton are not so forgiving: leave out the doctype, the character set or the viewport line and you’ll see real problems. This lesson goes through each line and what it protects you from."},
   goals:[
     "Write a complete HTML page from memory: doctype, html with lang, head, body",
     "Explain what the character set, viewport and title lines do, and what goes wrong without them",
     "Decide whether a piece of HTML belongs in the head or the body",
     "Check a page’s skeleton with the W3C validator, on a phone or a computer"
   ],
   learn:[
    {h:"The smallest complete page", body:[
      {lead:"Every web page, from a one-line note to a huge shop, starts from the same skeleton of about ten lines."},
      "**Time for this lesson:** about 25 minutes of reading and about 45 minutes of practice. All three **Your turn** tasks **work on a phone**; the third needs an internet connection.",
      "In Unit 1, Lesson 4, you saw a page with a `<head>` and a `<body>`. Here is the full skeleton. Read it once; the sections below explain every line.",
      {code:'<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport"\n      content="width=device-width, initial-scale=1">\n    <title>Opening hours · Riverside Café</title>\n  </head>\n  <body>\n    <h1>Opening hours</h1>\n    <p>Monday to Saturday, 8 am to 4 pm.</p>\n  </body>\n</html>', lang:"html", label:"HTML · index.html", weblab:"wl-first-page"},
      {fig:'<svg viewBox="0 0 340 352"><text x="8" y="18" font-family="monospace">&lt;!doctype html&gt;</text><text class="s" x="332" y="18" text-anchor="end">first line</text><rect class="d-panel" x="8" y="30" width="324" height="314" rx="8" stroke-width="2"/><text x="18" y="50" font-family="monospace">&lt;html lang="en"&gt;</text><text class="s" x="322" y="50" text-anchor="end">the root</text><rect class="d-lup" x="20" y="62" width="300" height="130" rx="6" stroke-width="2"/><text x="30" y="82" font-family="monospace">&lt;head&gt;</text><text class="s" x="310" y="82" text-anchor="end">about the page,</text><text class="s" x="310" y="96" text-anchor="end">not shown in it</text><text x="34" y="118" font-family="monospace">&lt;meta charset="utf-8"&gt;</text><text x="34" y="140" font-family="monospace">&lt;meta name="viewport" …&gt;</text><text x="34" y="162" font-family="monospace">&lt;title&gt;…&lt;/title&gt;</text><text x="34" y="184" font-family="monospace">&lt;link rel="stylesheet" …&gt;</text><rect class="d-sage" x="20" y="204" width="300" height="128" rx="6" stroke-width="2"/><text x="30" y="224" font-family="monospace">&lt;body&gt;</text><text class="s" x="310" y="224" text-anchor="end">everything people</text><text class="s" x="310" y="238" text-anchor="end">see and use</text><text x="34" y="262" font-family="monospace">&lt;h1&gt;Opening hours&lt;/h1&gt;</text><text x="34" y="286" font-family="monospace">&lt;p&gt;Monday to …&lt;/p&gt;</text><text x="34" y="310" font-family="monospace">&lt;img src="…" alt="…"&gt;</text></svg>', alt:"Nested boxes. The doctype line is on top, outside everything. A large box labeled <html lang=\"en\">, the root, contains two boxes. The first, in lupine, is <head>, about the page and not shown in it, holding meta charset, meta viewport, title and link stylesheet. The second, in sage, is <body>, everything people see and use, holding an h1, a p and an img.", cap:"The page as boxes: one root, containing the head (information about the page) and the body (the page itself)."},
      {tip:"Most code editors can write this skeleton for you. In VS Code, type `!` in an empty .html file and press [[kbd:Tab]] or [[kbd:Enter]]. Still, type it by hand a few times so you know what each line does."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      {ol:[
        "Open your scratch page, **Your first page**, and delete everything except the first line.",
        "Type the whole skeleton from the box above. You can leave out the spaces at the start of lines. Type it rather than copying it: typing it once helps you remember it.",
        "Look at the Preview. You should see **Opening hours** as a heading and the paragraph under it. Nothing from the head appears on the page."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"},
      "The Web Lab always wraps your code in a skeleton of its own, so the Preview looks the same whether your head is right or not. Your turn 3, at the end of this lesson, shows a tool that checks it."
    ]},
    {h:"The doctype", body:[
      "The first line, `<!doctype html>`, is the [[doctype]]. It isn’t an element. It is an instruction that says “this is a modern HTML document”. It isn’t case-sensitive (`<!DOCTYPE html>` is the same), and it must come first.",
      "Why keep a line that seems to do nothing? Without it, browsers switch to [[quirks-mode|quirks mode]]. In this mode they copy the bugs of browsers from the late 1990s, so that very old pages still look the way they did. Sizes, spacing and some CSS rules then behave differently from the standards you’ll learn in Unit 3.",
      "On a computer you can see the mode for yourself. In the Console (Unit 1, Lesson 9), type `document.compatMode`. It says `CSS1Compat` in standards mode and `BackCompat` in quirks mode.",
      {key:"One short line keeps your page in standards mode. Always start with `<!doctype html>`."}
    ]},
    {h:"The html element and the page’s language", body:[
      "`<html>` is the root: every other element is inside it. Its most important attribute is `lang`, the language of the page’s content, written as a language code:",
      {table:[
        ["Code","Language"],
        ["`en`","English"],
        ["`es`","Spanish"],
        ["`ja`","Japanese"],
        ["`pt-BR`","Portuguese as used in Brazil (language + region)"],
        ["`sw`","Swahili"]
      ]},
      "Lucía’s bakery page is in Spanish. If it says `lang=\"en\"`, a screen reader tries to read the Spanish words with English pronunciation, which can be hard to understand. With `lang=\"es\"`, it switches to a Spanish voice. The same setting helps browsers offer translation and choose correct hyphenation, and it helps search engines show the page to the right readers.",
      "If one phrase is in a different language, mark just that phrase:",
      {code:'<p>Our motto: <span lang="fr">joie de vivre</span>.</p>', lang:"html"},
      "`<span>` is an element with no meaning of its own. It only marks a few words, so that you can give them an attribute. Lesson 8 says more about it.",
      "Setting the page language is part of WCAG 2.2, the Web Content Accessibility Guidelines: the international rules for making web pages usable by disabled people. WCAG is a list of numbered rules called **success criteria**. This one is success criterion 3.1.1, “Language of Page”.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Turn your skeleton into a page for Lucía’s bakery, in Spanish. In your scratch page, change three things:",
      {ol:[
        "In the `<html>` tag, change `lang=\"en\"` to `lang=\"es\"`.",
        "Change the title to `<title>Horario · Panadería Lucía</title>`. To type an accented letter such as á or í on a phone, touch and hold the plain letter.",
        "Change the heading to `<h1>Horario</h1>` and the paragraph to `<p>Abrimos de lunes a sábado, de 8 a 14.</p>`.",
        "In the Preview you should see **Horario** and the Spanish sentence, with **sábado** spelled correctly."
      ]}
    ]},
    {h:"Head and body", body:[
      "Inside `<html>` there are exactly two children. The [[head-element|head]] holds information **about** the page: its title, its character set, and links to style sheets and scripts. Nothing in the head appears in the page itself. The [[body-element|body]] holds everything people see and use.",
      {table:[
        ["Belongs in the head","Belongs in the body"],
        ["`<meta charset>` and other `<meta>`","Headings and paragraphs"],
        ["`<title>`","Lists, links and images"],
        ["`<link>` to style sheets and icons","Tables and forms"],
        ["`<script>` (usually with `defer`)","Everything else people see or use"]
      ]},
      "If you put visible content such as an `<h1>` in the head, the browser ends the head early and moves the heading into the body. It still shows, but your structure is now different from what you wrote.",
      {h:"Style sheets and scripts: a reminder"},
      "You met these two lines in Unit 1, Lesson 4. They go in the head and connect files of CSS and JavaScript to the page:",
      {code:'<link rel="stylesheet" href="style.css">\n<script src="app.js" defer><\/script>', lang:"html"},
      {list:[
        "`<link>` is a void element. `rel=\"stylesheet\"` says what kind of link it is, and `href` is the path to the CSS file.",
        "`<script>` always needs its closing tag, even when it loads a file. `defer` tells the browser to run the script only after it has read the whole page, so the script can find every element."
      ]},
      {tip:"The small icon on a browser tab is called a favicon. It is another `<link>`: `<link rel=\"icon\" href=\"icon.png\">`. Unit 5 comes back to it when you publish a site."}
    ]},
    {h:"Character set and viewport", body:[
      "`<meta charset=\"utf-8\">` tells the browser how the bytes in your file become letters. [[utf-8|UTF-8]] is a character encoding that covers practically every writing system, plus symbols and emoji. If the browser guesses a different encoding, text gets garbled: “café” saved as UTF-8 but read as an old Western encoding shows as “cafÃ©”. Put the charset line first in the head, and save your files as UTF-8 (most editors do this by default).",
      "The viewport line is for phones and tablets:",
      {code:'<meta name="viewport"\n  content="width=device-width, initial-scale=1">', lang:"html"},
      "Without it, mobile browsers assume the page was designed for a computer. They lay it out as if the screen were about 980 pixels wide, then shrink the whole thing to fit. So the text is tiny, and people have to pinch and zoom. We tested this on a simulated phone screen 393 pixels wide. Without the line, the page was laid out at 980 pixels; with it, at 393. `width=device-width` means “use the device’s real width”, and `initial-scale=1` means “start at normal zoom”.",
      {warn:"You may find code that adds `user-scalable=no` or `maximum-scale=1`. Don’t copy it: it stops people from zooming in, which many people with low vision need. MDN’s viewport guide warns against it, and current iPhone Safari ignores it anyway."}
    ]},
    {h:"The title", body:[
      "The `<title>` is the page’s name. It appears on the browser tab and in bookmarks and history. It is the headline in most search results, and it is the first thing a screen reader announces when a page opens. It’s required: a page without one fails validation (Your turn 3).",
      "A good title is short, specific and different from every other page on your site. Put the specific part first, because tabs cut titles off:",
      {table:[
        ["Weak","Better"],
        ["Home","Riverside Café · Fresh bread in Hilltown"],
        ["Page 2","Opening hours · Riverside Café"],
        ["Untitled document","Quiz night, 14 March · Hilltop Library"]
      ]},
      "Giving each page a title that describes its topic is WCAG 2.2 success criterion 2.4.2, “Page Titled”. The title is different from the `<h1>`. The title names the page from the outside (tabs, search results); the `<h1>` is the main heading inside it. They are often similar, and that is normal."
    ]},
    {h:"What if a piece is missing?", body:[
      "Browsers are forgiving, but each line in the skeleton is there for a reason. Here is what really happens without each one:",
      {table:[
        ["Missing","What happens"],
        ["`<!doctype html>`","Quirks mode: old, inconsistent layout rules"],
        ["`<html>`, `<head>`, `<body>` tags","Nothing visible. The browser creates the elements anyway (but keep `<html>` for its `lang`)"],
        ["`lang`","Screen readers use the listener’s default voice, which mispronounces a page in another language"],
        ["`<meta charset>`","The browser guesses the encoding; accents and symbols may turn into junk"],
        ["Viewport `<meta>`","On phones the page is laid out for a computer and shrunk: tiny text"],
        ["`<title>`","The tab shows the file name or address; search results and bookmarks have no useful name; validation fails"]
      ]},
      {key:"Missing pieces rarely break a page completely. They make it worse for some people, on some devices, in ways you won’t notice on your own screen."}
    ]},
    {h:"Check your skeleton with a validator", body:[
      "The Web Lab’s Preview can’t show you whether your head is right. A [[validator]] can. It is a free tool that reads your HTML, compares it with the rules of the HTML standard, and lists every problem. The best known is run by the W3C, the group that writes many web standards. Lesson 11 shows it in full; here you use it for the skeleton.",
      {h:"Your turn 3 · works on a phone, needs internet · about 10 minutes"},
      {ol:[
        "In your scratch page, delete the note on line 1 (the line that starts with `<!--`), so that your page starts with the doctype, as a real page does.",
        "Touch and hold inside the editor, choose **Select all**, then **Copy**. (On a computer: [[kbd:Ctrl]] + [[kbd:A]], then [[kbd:Ctrl]] + [[kbd:C]]; on a Mac, use [[kbd:Cmd]].)",
        "Open [validator.w3.org](https://validator.w3.org/) in a new tab. Choose the tab **Validate by Direct Input**, paste your page into the box, and press **Check**.",
        "With Lucía’s page, the result should report no errors. You may see a short **Info** note about the parser; that isn’t a problem.",
        "Go back to the Lab, delete the whole `<title>` line, copy the page again and check it again. Now you should see an **Error**: “Element “head” is missing a required instance of child element “title”.” In plain words: the head has no title, and it must have one.",
        "Put the title back. Then change `lang=\"es\"` to `lang=\"spanish\"` and check again. You should see an error about the value of `lang`: it needs a language code, not a name. Change it back to `es` and check once more: no errors."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l2-x1", type:"order", q:"Put the lines of a minimal page in the order they appear in the file.", after:0, items:[
      {t:"`<!doctype html>`", why:"The doctype always comes first, before any element."},
      {t:"`<html lang=\"en\">`", why:"The root element opens next and wraps everything else."},
      {t:"`<head>`", why:"The head is the first child of html."},
      {t:"`<meta charset=\"utf-8\">`", why:"The character set goes first in the head, so the browser knows the encoding before it reads any text."},
      {t:"`<title>Opening hours</title>`", why:"The title is inside the head, after the charset."},
      {t:"`</head>`", why:"The head closes before the body opens."},
      {t:"`<body>`", why:"The body comes second and holds the visible content."},
      {t:"`</html>`", why:"After `</body>`, the root closes last."}
    ]},
    {id:"t2u2-l2-x5", type:"mcq", q:"Lucía’s bakery site is written entirely in Spanish, but her editor generated `<html lang=\"en\">`. Who is most affected?", after:2, options:[
      {t:"Screen reader users, who will hear English pronunciation", ok:true, why:"Screen readers choose a voice from `lang`. The wrong code makes the text hard to understand. It can also confuse translation offers and search engines. The fix is `lang=\"es\"`."},
      {t:"No one: `lang` is only for search engines", why:"Search engines use it, but its most direct effect is on speech: screen readers pick their pronunciation from it."},
      {t:"Visitors on phones, whose screens will show English letters", why:"`lang` doesn’t change which characters are shown; the encoding does that."},
      {t:"Visitors outside Spain, who will be blocked from the page", why:"`lang` never blocks anyone. It describes the content’s language."}
    ]},
    {id:"t2u2-l2-x2", type:"sort", q:"Oluwaseun is building a page for a community garden. Head or body?", after:3, buckets:["In the head","In the body"], items:[
      {t:"`<meta charset=\"utf-8\">`", b:0, why:"Information about how to read the file, not content."},
      {t:"`<title>Hilltown Community Garden</title>`", b:0, why:"The title names the page for tabs and search results; it isn’t shown inside the page."},
      {t:"`<link rel=\"stylesheet\" href=\"garden.css\">`", b:0, why:"Connecting a style sheet is information about the page."},
      {t:"The viewport `<meta>` line", b:0, why:"An instruction to mobile browsers, so it belongs with the other information about the page."},
      {t:"`<h1>Hilltown Community Garden</h1>`", b:1, why:"The main heading is visible content."},
      {t:"A photo of the vegetable beds", b:1, why:"Images people see go in the body."},
      {t:"A list of volunteer days", b:1, why:"Lists are content."}
    ]},
    {id:"t2u2-l2-x3", type:"mcq", q:"Tomás opens his new page on his phone. The layout is correct but the text is tiny, and he has to pinch to read it. On his laptop it looks fine. What’s the most likely cause?", after:4, options:[
      {t:"The viewport meta line is missing", ok:true, why:"Without it, mobile browsers lay the page out at about 980 pixels wide and shrink it to fit the screen. Adding `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` fixes it."},
      {t:"The doctype is missing", why:"A missing doctype causes quirks mode on every device, not only phones, and it doesn’t usually shrink the whole page."},
      {t:"The character set is wrong", why:"A wrong encoding garbles accents and symbols; it doesn’t change text size."},
      {t:"The title is too long", why:"The title only affects the tab, bookmarks and search results, not the size of the page content."}
    ]},
    {id:"t2u2-l2-x4", type:"mcq", q:"Priya’s page should say “Crème brûlée, 4.50”, but a visitor sees “CrÃ¨me brÃ»lÃ©e, 4.50”. What should she check first?", after:4, options:[
      {t:"That the page is declared and saved as UTF-8", ok:true, why:"Those odd pairs of letters are typical signs of UTF-8 bytes being read with another encoding. Check that the head starts with `<meta charset=\"utf-8\">` and the file is saved as UTF-8; then the browser reads them correctly."},
      {t:"That every accented letter is written as a character reference", why:"That would work around it, but it’s unnecessary: with UTF-8 declared you can type accents directly."},
      {t:"That the `lang` attribute says `fr`", why:"`lang` tells software which language the words are in; it doesn’t control how bytes become letters."},
      {t:"That the viewport line is present", why:"The viewport affects layout width on phones, not how characters are read."}
    ]},
      {id:"t2u2-l2-x8", type:"explain", q:"Explain what happens on a phone when a page leaves out the viewport line, `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`.", after:4, size:"2–3 sentences", hint:"What width do mobile browsers assume a page was designed for?", model:"Without the viewport line, mobile browsers assume the page was designed for a computer. They lay it out as if the screen were about 980 pixels wide. Then they shrink the whole thing to fit. The text ends up tiny, and people have to pinch and zoom to read it. With the line, `width=device-width` tells the browser to use the phone’s real width. `initial-scale=1` tells it to start at normal zoom. So the page is laid out for the screen it is actually on.", points:["Says mobile browsers then assume a computer-width layout (about 980 pixels)", "Says the page is shrunk, so text is tiny and needs zooming", "Explains that the line makes the page use the device’s real width"]},
    {id:"t2u2-l2-x6", type:"match", q:"Match each missing piece with what actually happens.", after:6, pairs:[
      ["No `<!doctype html>`","The browser switches to quirks mode","Browsers use the doctype to choose between standards mode and quirks mode."],
      ["No `<title>`","The tab shows the file name or address","There’s no page name, so the browser falls back to the address. Validation fails too."],
      ["No `<body>` tags","Nothing visible changes","The browser creates the body element itself; the tags are optional."],
      ["No viewport `<meta>`","Phones show a shrunken computer layout","Mobile browsers assume a wide page and zoom out."],
      ["No `<meta charset>`","Accents may turn into junk characters","The browser has to guess the encoding, and can guess wrong."]
    ]},
    {id:"t2u2-l2-x7", type:"spot", q:"Fatima wrote this head for her library’s event page. Tap every line that is a mistake.", after:6, ask:"is a mistake", mono:true, parts:[
      {t:"<!doctype html>", flag:false, why:"The correct modern doctype, on the first line."}, "\n", {t:"<html lang=\"english\">", flag:true, why:"`lang` needs a language code, such as `en`, not the language’s name."}, "\n<head>\n  ", {t:"<meta charset=\"utf-8\">", flag:false, why:"Correct, and in the right place: first in the head."}, "\n  ", {t:"<meta name=\"viewport\" content=\"width=device-width, user-scalable=no\">", flag:true, why:"`user-scalable=no` stops people from zooming in. Use `width=device-width, initial-scale=1` instead."}, "\n  ", {t:"<title>Quiz night · Hilltop Library</title>", flag:false, why:"A specific, descriptive title with the most specific part first."}, "\n  ", {t:"<h1>Quiz night</h1>", flag:true, why:"A heading is visible content and belongs in the body. The browser would end the head here and move it."}, "\n  ", {t:"<script src=\"quiz.js\" defer><\/script>", flag:false, why:"Correct: a script in the head with `defer` and its closing tag."}, "\n</head>"
    ]}
   ],
   apply:{intro:"Build a page from memory, then find out what each line protects you from.", tasks:[
     {t:"From memory: a page about a club (works on a phone, needs internet, about 15 minutes)", how:[
       "In your scratch page, delete everything except the first line.",
       "Without looking back, type the doctype, `<html lang=\"…\">` with the code of the page’s language, a head with charset, viewport and a specific title, and a body.",
       "In the body, add an `<h1>` and two paragraphs about a club or group you know.",
       "Copy the page into the validator’s **Validate by Direct Input** box and press **Check**. Fix any error and check again, until no errors are left."
     ], write:"Which line, if any, did you forget? What did the validator say?"},
     {t:"Predict, then test: what does each line do? (phone or computer, about 10 minutes)", how:{
       phone:["Cover the right-hand column of the table “What if a piece is missing?” with your hand, or scroll so you can’t see it. For each missing piece, write what you think happens.","Uncover the table and compare. Correct any prediction that was wrong.","Test the title with the validator, as in Your turn 3, and note what it reports. (The doctype, charset and viewport problems show only on a real page opened in a browser, so the Lab can’t show them. On a computer you can test the doctype too.)"],
       win:["Save your club page as `index.html` with an editor from Unit 1 and open it in Chrome or Edge.","Remove the title and reload: what does the tab show now? Put it back.","Press [[kbd:F12]], open the **Console**, type `document.compatMode` and press [[kbd:Enter]]. Then delete the doctype, save, reload and try again."],
       mac:["Save your club page as `index.html` with an editor from Unit 1 and open it in your browser.","Remove the title and reload: what does the tab show now? Put it back.","Press [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:J]] in Chrome (in Safari, turn on the developer features first, then [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:C]]). Type `document.compatMode` and press [[kbd:Return]]. Delete the doctype, save, reload and try again."],
       chromeos:["Save your club page as `index.html` with an editor from Unit 1 and open it in Chrome.","Remove the title and reload: what does the tab show now? Put it back.","Press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:J]] for the Console, type `document.compatMode` and press [[kbd:Enter]]. Delete the doctype, save, reload and try again."]
     }, write:"Your predictions, and what you found when you tested."},
     {t:"Optional: see the viewport difference", how:{
       phone:["If you can publish or open a test page on your phone (Unit 5 shows how to publish), make two versions: one with the viewport line and one without.","Open both. On iPhone (Safari) and Android (Chrome or Samsung Internet) alike, the version without the line appears zoomed out, with tiny text."],
       win:["In Chrome or Edge, open your page, press [[kbd:F12]], then press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]] to turn on the device toolbar (phone view).","Choose a phone from the list at the top and reload. Compare the page with and without the viewport line."],
       mac:["In Chrome or Edge, press [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]], then [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:M]] for the device toolbar. In Safari, use **Develop → Enter Responsive Design Mode** (turn on the Develop menu first in **Settings → Advanced**).","Choose a phone size and reload. Compare the page with and without the viewport line."],
       chromeos:["In Chrome, press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:I]], then [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]] for the device toolbar.","Choose a phone size and reload. Compare the page with and without the viewport line."]
     }}
   ], proof:"A complete page you typed from memory, with doctype, language, charset, viewport, a specific title and some content, and a validator result with no errors. Notes on what each line protects you from."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Basic HTML syntax”, section “Anatomy of an HTML document”"},
     {book:"mdn", where:"Structuring content with HTML → “What’s in the head? Web page metadata” (listed in the module menu as “Web page metadata”)", note:"MDN’s page doesn’t cover the viewport line; this lesson does."}
   ]
  },
  /* ===================== LESSON 4 · Headings, paragraphs and lists ===================== */
  {id:"t2u2-l3", title:"Headings, paragraphs and lists", minutes:70,
   hook:{q:"Kenji makes a line of text large and bold so it looks exactly like a heading, but it’s inside a `<p>`. A screen reader user asks for a list of the page’s headings. Is Kenji’s line in it?", options:["Yes: large bold text counts as a heading","Yes, if it’s on a line of its own","No: only real heading elements (`<h1>` to `<h6>`) are headings","Only if it ends without a period"], answer:2, reveal:"No. Software can’t see what text looks like; it reads the elements. Kenji’s line is a paragraph, so it’s missing from the headings list, and nobody can jump to it. This lesson is about choosing elements for what text **is**: headings, paragraphs and lists."},
   goals:[
     "Build a heading outline with one `<h1>` and no skipped levels",
     "Choose between `<p>`, `<br>` and `<hr>`",
     "Choose between `<ul>` and `<ol>`, and put a nested list in the right place",
     "Explain how structure helps screen reader users, search engines and anyone skimming"
   ],
   learn:[
    {h:"Meaning first, looks later", body:[
      {lead:"HTML elements carry meaning. Browsers give them a default look, but the meaning is the point."},
      "**Time for this lesson:** about 25 minutes of reading and about 45 minutes of practice. All four **Your turn** tasks **work on a phone**, in the Web Lab.",
      "An `<h2>` looks big and bold because that is the browser’s default style for headings. With CSS (Unit 3) you can make it look like anything. What CSS can’t do is turn a paragraph into a heading. Elements that describe what content **is** are called [[semantic-element|semantic elements]], from a Greek word for “meaning”.",
      "Other software works from the meaning. A screen reader announces “heading level 2, Ingredients” and lets people jump from heading to heading. Search engines treat heading text as a strong clue about the page’s topic. Reader modes and translation tools use the same structure, and so will your own CSS.",
      {key:"Choose the element that says what the content is. Never choose an element for how it looks by default."}
    ]},
    {h:"Headings: one outline for the whole page", body:[
      "HTML has six [[heading-element|heading elements]], `<h1>` to `<h6>`. Together they form the page’s outline, like the table of contents of a book chapter:",
      {list:[
        "`<h1>` is the main heading: what the whole page is about. MDN recommends **one** per page.",
        "`<h2>` headings divide the page into its main sections.",
        "`<h3>` headings divide an `<h2>` section, and so on down. Most pages never need `<h5>` or `<h6>`."
      ]},
      {code:'<h1>Lemon drizzle cake</h1>\n<h2>Ingredients</h2>\n<h2>Method</h2>\n<h3>Making the syrup</h3>\n<h3>Glazing the cake</h3>\n<h2>Storing</h2>', lang:"html", weblab:"wl-first-page"},
      {fig:'<svg viewBox="0 0 340 290"><text x="8" y="18">A screen reader’s list of headings</text><rect class="d-gold" x="8" y="30" width="324" height="26" rx="5" stroke-width="2"/><text x="16" y="48" font-family="monospace">h1</text><text x="48" y="48">Lemon drizzle cake</text><rect class="d-lup" x="28" y="62" width="304" height="26" rx="5" stroke-width="1.5"/><text x="36" y="80" font-family="monospace">h2</text><text x="68" y="80">Ingredients</text><rect class="d-lup" x="28" y="94" width="304" height="26" rx="5" stroke-width="1.5"/><text x="36" y="112" font-family="monospace">h2</text><text x="68" y="112">Method</text><rect class="d-sage" x="48" y="126" width="284" height="26" rx="5" stroke-width="1.5"/><text x="56" y="144" font-family="monospace">h3</text><text x="88" y="144">Making the syrup</text><rect class="d-sage" x="48" y="158" width="284" height="26" rx="5" stroke-width="1.5"/><text x="56" y="176" font-family="monospace">h3</text><text x="88" y="176">Glazing the cake</text><rect class="d-lup" x="28" y="190" width="304" height="26" rx="5" stroke-width="1.5"/><text x="36" y="208" font-family="monospace">h2</text><text x="68" y="208">Storing</text><rect class="d-rose" x="8" y="230" width="324" height="52" rx="6" stroke-width="1.5" stroke-dasharray="5 4"/><text x="18" y="251" font-family="monospace">&lt;p&gt;&lt;b&gt;Serving ideas&lt;/b&gt;&lt;/p&gt;</text><text class="s" x="18" y="272">Looks like a heading but isn’t in the list.</text></svg>', alt:"A list of headings as a screen reader can show it, indented like a table of contents: h1 Lemon drizzle cake; h2 Ingredients; h2 Method; under Method, h3 Making the syrup and h3 Glazing the cake; then h2 Storing. Below, in a dashed rose box, is a paragraph with bold text, Serving ideas. It looks like a heading but isn’t in the list.", cap:"Heading levels build an outline. Bold paragraphs don’t take part."},
      {h:"Two rules of thumb"},
      {list:[
        "**Don’t skip levels going down.** After an `<h2>`, the next level down is `<h3>`, not `<h4>`. A skipped level makes a screen reader user wonder whether they missed a section. Going back **up** any number of levels is fine: an `<h4>` can be followed by an `<h2>`.",
        "**Pick the level by its place in the outline, never by size.** If an `<h2>` looks too big, change its size with CSS later. Don’t swap it for an `<h4>`."
      ]},
      "The W3C validator (Lesson 11) reports a skipped level going down as an error. WCAG doesn’t count a skipped level as a failure on its own. Both rules are strong advice from the W3C’s accessibility tutorials and from MDN, and they are what make an outline easy to use.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "The Web Lab challenge **Heading levels** is a banana bread recipe that uses bold text instead of headings.",
      {ol:[
        "Open **Heading levels** (the Practice link below).",
        "Replace each whole `<p><b>…</b></p>` line with a real heading: **Banana Bread** becomes an `<h1>`, and **Ingredients** and **Method** become `<h2>` headings.",
        "Press **Check**. You should see “✓” and five green ticks."
      ]},
      {lab:"wl-headings", t:"Challenge: Heading levels (works on a phone)"},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {ol:[
        "Open your scratch page, **Your first page**, and delete everything except the first line. Type the six heading lines of the lemon cake from the first code box in this section, before the drawing.",
        "Look at the Preview: each level is smaller than the one above it. Read only the headings, top to bottom. They should work as a table of contents.",
        "Change **Making the syrup** from `<h3>` to `<h4>` (both tags). It just looks a little smaller. Press **Check**: the Lab doesn’t complain, because the HTML is still readable. Only the outline is wrong now, and Lesson 11’s validator would report it. Change it back to `<h3>`."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"Paragraphs, line breaks and breaks between topics", body:[
      "`<p>` is a paragraph: a block of text about one idea. Browsers add space between paragraphs by default.",
      "`<br>` (Lesson 2) is a line break **inside** a piece of text, where the break is part of the content: the lines of an address, a poem, song lyrics.",
      {code:'<p>Riverside Café<br>\n  12 Mill Lane<br>\n  Hilltown</p>', lang:"html"},
      "Don’t use `<br><br>` to separate paragraphs, and don’t use empty `<p></p>` elements to make gaps. Both create fake structure: a screen reader may announce “blank”, and the gaps are hard to control with CSS. If you want more space, that is CSS’s job (Unit 3).",
      "`<hr>` marks a **thematic break**: a change of topic inside a section, like the row of stars between two scenes in a novel. Browsers draw a line for it, but use it for the meaning, not for the line."
    ]},
    {h:"Lists", body:[
      "When content is a set of items, use a list. Screen readers announce “list, 5 items”, which tells people what is coming and how long it is.",
      {table:[
        ["Element","Use it when","Example"],
        ["`<ul>`","Order doesn’t matter","Ingredients, opening days, features"],
        ["`<ol>`","Order matters","Steps in a recipe, directions, a top 10"],
        ["`<li>`","Each item, inside either","One ingredient, one step"]
      ]},
      "`ul` stands for “unordered list”: the browser shows a bullet point before each item. `ol` is an “ordered list”, and the browser numbers the items for you. `li` is a “list item”.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Two short Web Lab challenges. In each, press **Check** when you think you’re done, and read any message.",
      {ol:[
        "Open **A bulleted list** (the first Practice link below). Turn the three packing notes into a `<ul>` with one `<li>` for each item, and delete the typed dashes and `<br>`s. Check: “✓” and four ticks.",
        "Open **Numbered steps** (the second Practice link). The steps are in a `<ul>`, but their order matters. Change the opening and the closing tag to `ol`. Check: “✓” and four ticks."
      ]},
      {lab:"wl-list", t:"Challenge: A bulleted list (works on a phone)"},
      {lab:"wl-ol", t:"Challenge: Numbered steps (works on a phone)"},
      {h:"Lists inside lists"},
      "A list item can hold another list. Look at where the inner `<ul>` is: **inside** the third `<li>`, after its text, and before that item’s `</li>`. A list’s only children can be `<li>` elements, so a sub-list always goes inside the item it belongs to.",
      {code:'<ol>\n  <li>Heat the oven.</li>\n  <li>Mix the dry ingredients.</li>\n  <li>Add the eggs and milk.\n    <ul>\n      <li>For a dairy-free cake, use oat milk.</li>\n    </ul>\n  </li>\n</ol>', lang:"html", weblab:"wl-first-page"},
      "Ordered lists accept two useful attributes. `start=\"4\"` begins counting at 4. `reversed` counts down. `reversed` has no value at all: being there turns it on, like a switch. Lesson 10 explains attributes like this.",
      {tip:"There is a third kind of list, the description list, for terms and their descriptions, as in a glossary. `<dl>` wraps the list, `<dt>` holds each term and `<dd>` holds its description."},
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, type the nested list from the box above. You can leave out the spaces at the start of lines.",
        "The Preview should show steps numbered 1 to 3, with an indented bullet point under step 3.",
        "Add `reversed` to the opening tag: `<ol reversed>`. The steps should now be numbered 3, 2, 1. Remove it again."
      ]}
    ]},
    {h:"Why structure matters", body:[
      "Picture Amara, who is blind and uses a screen reader, arriving at a long recipe page. She doesn’t listen from the top. She asks for the list of headings, hears “Ingredients, Method, Storing”, and jumps straight to Method. Then she moves through the numbered steps one item at a time. Every one of those moves depends on real `<h2>`, `<ol>` and `<li>` elements.",
      "WCAG 2.2 says the same thing in a formal way. Success criterion 1.3.1, “Info and Relationships”, says that structure people can see (headings, lists, tables) must also be in the code, so that software can pass it on.",
      "Structure helps everyone else too:",
      {list:[
        "**Skimmers.** Many readers scan the headings before they decide to read; clear headings help them find their part.",
        "**Search engines** use headings to understand what each part of a page is about.",
        "**Reader view and translation** keep the structure when they rebuild the page.",
        "**You.** CSS and JavaScript are far easier to write for well-structured HTML."
      ]},
      "Word processors use the same idea for documents: see {{styles-headings|heading styles}}."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Headings are just big text.”** Size is a default style. The meaning is what screen readers and search engines use.",
        "**“I can pick heading levels by how big I want the text.”** Levels follow the outline. Size comes from CSS.",
        "**“`<br>` is a quick way to make paragraphs.”** It makes one paragraph with line breaks. Use separate `<p>` elements.",
        "**“Any list can be a `<ul>`.”** If the order matters (steps, rankings), use `<ol>`, so the numbers are announced and stay correct when items move.",
        "**“I should type the bullets and numbers myself.”** The browser adds them. Typed ones show twice and mean nothing to software."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l3-x1", type:"mcq", q:"Ana’s page has an `<h1>` (the club’s name) and an `<h2>` called “Events”. She wants a subheading “Summer picnic” inside the Events section. Which element?", after:1, options:[
      {t:"`<h3>`", ok:true, why:"A subsection of an `<h2>` section is one level down: `<h3>`. Its size can be changed later with CSS."},
      {t:"`<h2>`", why:"That would make “Summer picnic” a main section of the page, next to Events, rather than part of it."},
      {t:"`<h5>`, because it’s a small heading", why:"Levels follow the outline, not size. Jumping from h2 to h5 skips levels."},
      {t:"`<p><strong>Summer picnic</strong></p>`", why:"It may look like a heading, but it isn’t one, so it won’t appear in a screen reader’s headings list."}
    ]},
    {id:"t2u2-l3-x2", type:"number", q:"How many items would a screen reader’s headings list show for this page?\n`<h1>Hilltown Garden</h1>`\n`<p><b>Latest news</b></p>`\n`<h2>Volunteer days</h2>`\n`<h3>Spring</h3>`\n`<p>Big, bold text styled with CSS</p>`\n`<h2>Allotment plots</h2>`", after:1, answer:4, tol:0, unit:"headings", why:"Only heading elements count: the `<h1>`, two `<h2>`s and one `<h3>`, so **4**. The bold paragraph and the styled paragraph are paragraphs, however they look.", wrongs:[
      {v:6, tol:0, why:"That counts every line. The two `<p>` lines aren’t headings, however they look."},
      {v:5, tol:0, why:"One of the paragraphs has slipped in. Bold or big text in a `<p>` is still a paragraph."},
      {v:3, tol:0, why:"You may have left out the `<h3>`. Every level, from `<h1>` to `<h6>`, appears in the list."}
    ]},
      {id:"t2u2-l3-x9", type:"explain", q:"A friend uses `<h4>` for a section title because `<h2>` “looks too big”. Explain why heading levels should follow the page’s outline, not the size you want.", after:1, hint:"How does a screen reader user find their way around a long page? What can change the size?", model:"A heading’s size is only the browser’s default style. CSS can make any heading look however you like. What CSS can’t change is the meaning, and other software works from the meaning. A screen reader user often calls up the list of headings to understand the page and jump to a section. Levels that skip or don’t match the outline give a false picture of how the page is organized. Search engines use headings too. So choose the level by the heading’s place in the outline. If `<h2>` looks too big, change its CSS.", points:["Says size is only a default style that CSS can change", "Says screen readers (or search engines) use heading levels to understand structure", "Says wrong or skipped levels give a misleading outline", "Says to fix the look with CSS instead"]},
    {id:"t2u2-l3-x3", type:"spot", q:"Dmitri’s page outline is below. Tap each heading that breaks the advice in this lesson.", after:2, ask:"breaks the advice", mono:true, parts:[
      {t:"<h1>Dmitri’s Bike Repairs</h1>", flag:false, why:"One main heading for the page: good."}, "\n", {t:"<h2>Services</h2>", flag:false, why:"A main section, one level below the h1."}, "\n", {t:"<h4>Puncture repair</h4>", flag:true, why:"This skips from h2 to h4. A subsection of Services should be h3."}, "\n", {t:"<h2>Prices</h2>", flag:false, why:"Back up to a new main section: going up levels is fine."}, "\n", {t:"<h2>Find us</h2>", flag:false, why:"Another main section."}, "\n", {t:"<h6>© 2026 Dmitri’s Bike Repairs</h6>", flag:true, why:"A copyright line isn’t a heading; h6 was chosen for its small size. Use a paragraph (in the page’s footer, Lesson 8) and CSS for the size."}
    ]},
    {id:"t2u2-l3-x4", type:"sort", q:"Hana is marking up a recipe site. For each list, `<ul>` or `<ol>`?", after:3, buckets:["`<ul>`: order doesn’t matter","`<ol>`: order matters"], items:[
      {t:"Ingredients for a lentil soup", b:0, why:"You can gather ingredients in any order; the list is a set."},
      {t:"The steps to make the soup", b:1, why:"Steps happen in sequence, so the numbers carry meaning."},
      {t:"Allergens in the dish", b:0, why:"A set of facts with no sequence."},
      {t:"The five most popular recipes this month, most popular first", b:1, why:"A ranking: position 1 means something different from position 5."},
      {t:"Directions from the bus stop to a cooking class", b:1, why:"Directions only work in order."},
      {t:"Kitchen tools you’ll need", b:0, why:"Another set where order doesn’t matter."}
    ]},
    {id:"t2u2-l3-x5", type:"mcq", q:"Kenji wants “Add the eggs” to have two sub-points. Which markup is correct?", after:3, options:[
      {t:"`<ol><li>Add the eggs<ul><li>One at a time</li><li>Beat well</li></ul></li></ol>`", ok:true, why:"The sub-list is inside the `<li>` it belongs to. A list’s only children are `<li>` elements, so this is the only valid place for it."},
      {t:"`<ol><li>Add the eggs</li><ul><li>One at a time</li><li>Beat well</li></ul></ol>`", why:"Here the `<ul>` is a direct child of the `<ol>`, which isn’t allowed. A validator reports it, and screen readers may announce the list oddly."},
      {t:"`<ol><li>Add the eggs<br>- One at a time<br>- Beat well</li></ol>`", why:"Dashes and line breaks only look like a list. Software sees one item of text, not two sub-points."},
      {t:"`<ol><li>Add the eggs</li><li>  One at a time</li><li>  Beat well</li></ol>`", why:"Extra spaces become one space, so these become ordinary steps 2 and 3, not sub-points of step 1."}
    ]},
    {id:"t2u2-l3-x8", type:"mcq", q:"Sione’s club page uses bold paragraphs instead of headings, and lines starting with “•” instead of lists. A member who uses a screen reader says the page is “one long block”. What’s the root cause?", after:4, options:[
      {t:"The structure is only visual, not in the code", ok:true, why:"Screen readers move around a page by its elements. Without `<h2>`s and `<ul>`s there’s nothing to jump to, and the page is read as continuous paragraphs. WCAG 1.3.1 asks for visible structure to exist in the code."},
      {t:"The member’s screen reader is out of date", why:"No screen reader can find headings that aren’t marked up. The fix is in the HTML."},
      {t:"The text is too long, so it should be shortened", why:"Length isn’t the problem; long pages are easy to move around when headings and lists are real elements."},
      {t:"The bold text should be made bigger", why:"Size and weight are invisible to a screen reader. Only the element type changes what it can do."}
    ]}
   ],
   apply:{intro:"Mark up a real text by its meaning. A recipe, a club newsletter, a set of house rules or instructions for a hobby all work well.", tasks:[
     {t:"Mark up a real text by meaning (works on a phone, about 20 minutes)", how:[
       "Choose a text of about 200 words that you know well, such as a family recipe or the rules for a game.",
       "In your scratch page, delete everything except the first line. Mark up your text: one `<h1>`, `<h2>`s for sections, `<p>` for paragraphs, and `<ul>` or `<ol>` for lists.",
       "Check your outline: read **only** your headings, top to bottom. Do they work as a table of contents? Is any level skipped?",
       "Look for any `<br><br>` or empty `<p>` you used for spacing, and replace them with real paragraphs.",
       "Press **Check**. You are done when no **HTML · line** messages appear at the top."
     ], write:"Paste your heading outline here."},
     {t:"Optional: hear your structure", how:{
       phone:["Both kinds of phone have a built-in screen reader. On iPhone it is **VoiceOver** (Settings → Accessibility → VoiceOver). On Android it is **TalkBack** (Settings → Accessibility → TalkBack). On some phones it’s under **Installed apps** or **Installed services**.","Turning one on changes how touch works. Read its built-in tutorial first, and learn how to turn it off before you start (on iPhone, you can set **Accessibility Shortcut** to triple-click the side button).","Both let you move from heading to heading: VoiceOver with its rotor, TalkBack with its reading controls. Try it on a long article on a news or encyclopedia site."],
       win:["Windows includes **Narrator**: press [[kbd:Win]] + [[kbd:Ctrl]] + [[kbd:Enter]] to turn it on and off.","Open a long article, then press [[kbd:H]] to jump between headings. This works in Narrator’s scan mode, which usually turns on by itself in a browser; if it doesn’t, press [[kbd:Caps Lock]] + [[kbd:Space]]."],
       mac:["macOS includes **VoiceOver**: press [[kbd:Cmd]] + [[kbd:F5]] to turn it on and off (on some keyboards, hold [[kbd:Fn]] too).","Open a long article in Safari and use the VoiceOver rotor ([[kbd:Control]] + [[kbd:Option]] + [[kbd:U]]) to see the list of headings."],
       chromeos:["ChromeOS includes **ChromeVox**: press [[kbd:Ctrl]] + [[kbd:Alt]] + [[kbd:Z]] to turn it on and off.","Open a long article and press [[kbd:Search]] + [[kbd:H]] to jump to the next heading (ChromeVox’s built-in tutorial lists more keys)."]
     }}
   ], proof:"A short page marked up by meaning, with a heading outline that reads like a table of contents and lists of the right kind."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Headings and paragraphs” and “Lists”"}
   ]
  },
  /* ===================== LESSON 5 · Emphasis, quotations and dates ===================== */
  {id:"t2u2-l7", title:"Emphasis, quotations and dates", minutes:55,
   hook:{q:"A page shows a few words in italics. Can a screen reader tell whether they are a book title, a word in another language or a stressed word?", options:["Yes: italics are always read in a special voice","Only if the HTML uses an element that says which one it is","No, never: software can’t tell meanings apart","Only on phones"], answer:1, reveal:"**Only if the HTML says so.** Italics are just a look, and the same look can mean several things. HTML has a different element for each meaning: stress, a title, a foreign phrase. This lesson shows the elements for words inside a sentence: emphasis, quotations, abbreviations and dates."},
   goals:[
     "Use `<em>` for stress and `<strong>` for importance, and know when `<i>` and `<b>` still fit",
     "Mark up quotations with `<blockquote>`, `<q>` and `<cite>`",
     "Give a date a version that software can read, with `<time datetime>`"
   ],
   learn:[
    {h:"Stress and importance", body:[
      {lead:"Two elements change what a sentence means. The browser also shows them differently."},
      "**Time for this lesson:** about 15 minutes of reading and about 40 minutes of practice. All four **Your turn** tasks **work on a phone**, in your scratch page.",
      {list:[
        "`<em>` is **stress emphasis**: the words you would stress when speaking, which can change the meaning. “I said *Tuesday*” (not another day) means something different from “*I* said Tuesday” (not someone else).",
        "`<strong>` is **strong importance**: seriousness or urgency, as in `<strong>Contains nuts.</strong>` or `<strong>Do not unplug during the update.</strong>`. You met it in Lesson 1."
      ]},
      "Browsers show `<em>` in italics and `<strong>` in bold. But MDN is clear: don’t use them just to get italics or bold. MDN also notes that screen readers can be set to speak them in a different tone. Many people’s screen readers don’t announce them at all, though. So never let emphasis be the **only** way a warning stands out. Put the important words first, where everyone can see them.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Open your scratch page, **Your first page**, and delete everything except the first line. Type these two lines:",
      {code:'<p>I said <em>Tuesday</em>, not Wednesday.</p>\n<p><strong>Contains nuts.</strong> Ask us about allergies.</p>', lang:"html", label:"Type this in your scratch page"},
      {ol:[
        "In the Preview, **Tuesday** should be in italics, and **Contains nuts.** in bold.",
        "Change the first line to `<p><em>I</em> said Tuesday.</p>`. Read it aloud with the stress on “I”: now the sentence is about who said it, not which day."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"What about i, b and u?", body:[
      "`<i>` and `<b>` began as “italic” and “bold”. Today’s HTML gives them narrower meanings. Use them only when no better element fits:",
      {table:[
        ["Element","Today it means","Example"],
        ["`<i>`","Text in a different voice: a foreign phrase, a scientific name, a technical term, a thought","*Citrus limon*; *joie de vivre*"],
        ["`<b>`","Drawing attention without extra importance: keywords, product names in a review","The **Lunch Box** menu starts at 12."],
        ["`<u>`","A mark shown by underlining, such as a spelling mistake","Use rarely: readers may think underlined text is a link"]
      ]},
      "For a foreign phrase, add `lang` too, as in `<i lang=\"fr\">joie de vivre</i>`, so that a screen reader pronounces it correctly (Lesson 3). And if you only want italics for decoration, use CSS.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      {code:'<p>Our lemon tree (<i lang="la">Citrus limon</i>) flowers in spring.</p>\n<p>Try the <b>Lunch Box</b> menu, from 12.</p>', lang:"html", label:"Add these two lines"},
      {ol:[
        "Add the two lines to your scratch page. **Citrus limon** should be in italics, and **Lunch Box** in bold.",
        "Notice that they look exactly like `<em>` and `<strong>`. The difference is only in the meaning, which software can read: `la` tells a screen reader that the name is Latin."
      ]}
    ]},
    {h:"Quotations", body:[
      "Three elements are about quoting:",
      {table:[
        ["Element","Meaning"],
        ["`<blockquote>`","A long quotation, shown as its own block. Its `cite` attribute can hold the address of the source, but browsers don’t display it"],
        ["`<q>`","A short quotation inside a sentence. Browsers add the quotation marks for you"],
        ["`<cite>`","The title of a work: a book, film, article or song"]
      ]},
      {code:'<blockquote>\n  <p>The best cake I have had all year.</p>\n</blockquote>\n<p>From <cite>Hilltown Weekly</cite>. As Mei put it,\n  <q>worth the walk</q>.</p>', lang:"html", weblab:"wl-first-page"},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "Type the code from the box above into your scratch page.",
        "In the Preview, the quotation should be indented on both sides. **Hilltown Weekly** should be in italics. **worth the walk** should appear with quotation marks around it, although you didn’t type any.",
        "Type your own quotation marks inside the `<q>` too. Now you see them twice, so remove the ones you typed: with `<q>`, the browser adds them."
      ]}
    ]},
    {h:"Abbreviations, dates and times", body:[
      "`<abbr>` marks an abbreviation, such as `<abbr>WCAG</abbr>`. Spell it out in the text the first time it appears: “the Web Content Accessibility Guidelines (WCAG)”.",
      "`<time>` marks a date or a time. Its `datetime` attribute gives a version that software can read without guessing. Dates are written year, month, day:",
      {code:'<p>Seed swap: <time datetime="2026-04-11">Saturday 11 April</time>.</p>', lang:"html"},
      "Calendars and search engines can then read the date. They don’t have to guess whether “04/05” means April or May.",
      {h:"Your turn 4 · works on a phone · about 3 minutes"},
      {ol:[
        "Add the seed swap line to your scratch page. The Preview shows ordinary text: `datetime` is for software, not for readers.",
        "Change it to a date of your own, such as your next birthday. Write `datetime` as year-month-day with two digits for the month and the day, like `2026-09-03`."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`<b>` and `<i>` are banned.”** They have specific modern meanings, and they’re fine when that meaning fits. `<strong>` and `<em>` are right more often.",
        "**“`<em>` and `<strong>` are just italics and bold.”** They carry meaning. For a look only, use CSS.",
        "**“Emphasis makes a warning safe.”** Many screen readers don’t announce emphasis. Put important words first, in plain sight.",
        "**“I should type quotation marks around a `<q>`.”** The browser adds them, so typed ones appear twice."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l3-x6", type:"mcq", q:"Amara is writing a notice for her community hall: “Fire doors must be kept closed.” Which markup fits the meaning best?", after:0, options:[
      {t:"`<p><strong>Fire doors must be kept closed.</strong></p>`", ok:true, why:"This is a matter of seriousness and safety, which is exactly what `<strong>` means: strong importance."},
      {t:"`<p><em>Fire doors must be kept closed.</em></p>`", why:"`<em>` is stress emphasis, the way you’d stress a word to change a sentence’s meaning. Importance is `<strong>`."},
      {t:"`<p><b>Fire doors must be kept closed.</b></p>`", why:"`<b>` draws attention **without** adding importance. This sentence is important, so `<strong>` fits."},
      {t:"`<h1>Fire doors must be kept closed.</h1>`", why:"A heading names a section; it isn’t a way to make a sentence stand out. The page probably already has its own `<h1>`."}
    ]},
    {id:"t2u2-l7-x1", type:"sort", q:"Hana is marking up a page about her garden. Which element fits each piece of text?", after:1, buckets:["`<em>`","`<strong>`","`<i>`","`<b>`"], items:[
      {t:"“Water the seedlings *every* day, not every week.” (spoken stress on “every”)", b:0, why:"Stressing “every” changes the meaning of the sentence: that is stress emphasis."},
      {t:"“Never use weed killer near the pond.” (a safety warning)", b:1, why:"A serious warning is strong importance."},
      {t:"The Latin name *Solanum lycopersicum*", b:2, why:"A scientific name is text in a different voice. Add `lang=\"la\"` as well."},
      {t:"The seed brand “Sunny Seeds” in a review, to help readers find it", b:3, why:"A product name that should catch the eye, without being more important, fits `<b>`."}
    ]},
    {id:"t2u2-l7-x2", type:"mcq", q:"Kenji’s review page has one long paragraph quoted from a newspaper, and later a three-word phrase quoted inside one of his own sentences. Which pair of elements fits?", after:2, options:[
      {t:"`<blockquote>` for the long paragraph, `<q>` for the short phrase", ok:true, why:"`<blockquote>` is for a long quotation shown as its own block; `<q>` is for a short one inside a sentence, and the browser adds the quotation marks."},
      {t:"`<q>` for the long paragraph, `<blockquote>` for the short phrase", why:"That is the wrong way round: a `<blockquote>` would break his sentence into a separate block."},
      {t:"`<cite>` for both", why:"`<cite>` is for the title of a work, such as the newspaper’s name, not for the quoted words."},
      {t:"`<em>` for both, so they stand out", why:"`<em>` is stress emphasis. It doesn’t tell software that the words are quoted from someone else."}
    ]},
    {id:"t2u2-l3-x7", type:"match", q:"Match each piece of text on a library’s page with the element that fits its meaning.", after:3, pairs:[
      ["The scientific name *Quercus robur* in a nature article","<i lang=\"la\">","A different voice (a Latin name), with `lang` so it’s pronounced correctly."],
      ["A two-line quote from a reader, shown as its own block","<blockquote>","Block quotations get their own element, usually indented by the browser."],
      ["The title of a novel being reviewed","<cite>","`<cite>` is for the title of a creative work."],
      ["The opening date, 2026-09-01, for calendar tools","<time datetime>","`datetime` gives software a date it can read without guessing."],
      ["“WCAG” the second time it appears","<abbr>","An abbreviation; spell it out in full in the text the first time."]
    ]}
   ],
   apply:{intro:"Use the new elements in a short text of your own.", tasks:[
     {t:"A short review (works on a phone, about 15 minutes)", how:[
       "In your scratch page, delete everything except the first line.",
       "Write a short review of a book, a film or a café, about 80 words, with an `<h1>` and two paragraphs.",
       "Use `<cite>` for the title of the book or film, or `<b>` for the café’s name. Use `<em>` for one word you would stress when speaking. Use `<strong>` for one important warning or tip.",
       "Add one short quotation with `<q>` and the date you visited or read it with `<time datetime=\"…\">`.",
       "Press **Check**. You are done when no **HTML · line** messages appear at the top."
     ], write:"Paste your review, and say why you chose each element."}
   ], proof:"A short review that uses `<cite>` or `<b>`, `<em>`, `<strong>`, `<q>` and `<time datetime>`, each for its meaning."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Emphasis and importance”"},
     {book:"mdn", where:"Structuring content with HTML → “Advanced text features” (quotations, abbreviations, times and dates)", note:"Then try MDN’s short test, “Test: HTML text basics”."}
   ]
  },
  /* ===================== LESSON 6 · Links ===================== */
  {id:"t2u2-l4", title:"Links", minutes:60,
   hook:{q:"A page has five links that all say “click here”. Screen readers can list every link on a page so people can pick one. What does that list sound like?", options:["Each link’s destination is read out instead of its text","“Click here, click here, click here, click here, click here”","The screen reader skips links with vague text","It reads the sentence around each link"], answer:1, reveal:"It sounds like “click here” five times, with no way to tell them apart. A links list gives each link’s own text, out of context, and sighted people skim links the same way. This lesson shows how to point links anywhere, and how to write link text that makes sense on its own."},
   goals:[
     "Write links with absolute, relative, fragment, `mailto:` and `tel:` addresses",
     "Give an element an `id` and link to it from the same page",
     "Write link text that makes sense out of context",
     "Decide carefully whether a link should open a new tab"
   ],
   learn:[
    {h:"Anatomy of a link", body:[
      {lead:"Links are what make the web a web. One element does it: `<a>`."},
      "**Time for this lesson:** about 20 minutes of reading and about 40 minutes of practice. All four **Your turn** tasks **work on a phone**, in your scratch page.",
      "The [[anchor]] element, `<a>`, turns its content into a link. The [[href]] attribute (“hypertext reference”) says where the link goes. You wrote one in Unit 1:",
      {code:'<p>See our <a href="menu.html">full menu</a>\n  before you visit.</p>', lang:"html"},
      "Only “full menu” is a link. The words inside `<a>` are the **link text**: the part people see, tap and hear read aloud. Without `href`, an `<a>` isn’t a link at all.",
      "You can also put an image inside a link, as a logo that leads to the home page often is. Then the image’s alt text becomes the link text (Lesson 7).",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      {ol:[
        "Open your scratch page, **Your first page**, and delete everything except the first line.",
        "Type `<p>Read the <a href=\"https://developer.mozilla.org/\">MDN Web Docs</a> about HTML.</p>`.",
        "In the Preview, **MDN Web Docs** should be blue and underlined: the browser’s default look for a link.",
        "Tap the link. Nothing opens: the Web Lab keeps every link inside the Lab, so that you never lose your code. On a real page, it would open MDN."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"Where a link can point", body:[
      "The value of `href` is an address. There are several kinds:",
      {list:[
        "`https://example.org/menu.html`: an **absolute URL**, the full address, on any site",
        "`menu.html`: a file in the same folder as this page",
        "`events/quiz.html`: a file inside the `events` folder",
        "`../index.html`: up one folder, then `index.html`",
        "`/about.html`: from the top (root) of this site. This works only once the site is on a web server (Unit 5), not when you open a file from your own computer",
        "`#opening-hours`: the element with `id=\"opening-hours\"` on this page",
        "`mailto:hello@example.org`: a new email to that address",
        "`tel:+442079460123`: offers to call that number"
      ]},
      "Addresses without `https://` are **relative**. They are worked out from where the current page is, like directions from where you are standing. Unit 1, Lesson 6 taught these paths, and {{file-paths-urls}} sums them up. Use relative links between the pages of your own site, so that the site keeps working if it moves to a new address.",
      {fig:'<svg viewBox="0 0 340 340"><text x="8" y="18">One site folder, two starting points</text><text x="12" y="46" font-family="monospace">cafe-site/</text><path class="d-soft" d="M20,52 L20,172 M20,66 L34,66 M20,90 L34,90 M20,114 L34,114 M20,162 L34,162 M48,120 L48,140 M48,140 L62,140 M48,168 L48,188 M48,188 L62,188" stroke-width="1.5"/><rect class="d-gold" x="36" y="54" width="104" height="22" rx="4" stroke-width="1.5"/><text x="42" y="70" font-family="monospace">index.html</text><text x="42" y="94" font-family="monospace">menu.html</text><text x="42" y="118" font-family="monospace">images/</text><text x="68" y="144" font-family="monospace">lemon-cake.jpg</text><text x="42" y="166" font-family="monospace">events/</text><rect class="d-lup" x="64" y="176" width="92" height="22" rx="4" stroke-width="1.5"/><text x="70" y="192" font-family="monospace">quiz.html</text><rect class="d-gold" x="8" y="214" width="324" height="56" rx="6" stroke-width="1.5"/><text x="18" y="232">From index.html:</text><text x="18" y="256" font-family="monospace">menu.html · images/lemon-cake.jpg</text><rect class="d-lup" x="8" y="280" width="324" height="56" rx="6" stroke-width="1.5"/><text x="18" y="298">From events/quiz.html (one level down):</text><text x="18" y="322" font-family="monospace">../index.html · ../images/lemon-cake.jpg</text></svg>', alt:"A folder tree: cafe-site contains index.html, menu.html, an images folder holding lemon-cake.jpg, and an events folder holding quiz.html. index.html is highlighted in gold and quiz.html in lupine. From index.html, the paths are menu.html and images/lemon-cake.jpg. From events/quiz.html, one level down, they are ../index.html and ../images/lemon-cake.jpg.", cap:"The same files need different relative paths, depending on where the linking page is. `..` means “up one folder”."}
    ]},
    {h:"Jumping within a page", body:[
      "Any element with an `id` can be a link target. `id` is an attribute that gives one element a name. This is how a “Skip to opening hours” link, or a table of contents at the top of a long page, works:",
      {code:'<a href="#hours">Opening hours</a>\n…\n<h2 id="hours">Opening hours</h2>', lang:"html"},
      "The part after `#` is a [[url-fragment|fragment]]. It must match the `id` exactly, including capital letters. A fragment works from other pages too: `about.html#hours` opens about.html at that heading. Each `id` must be used only once on its page.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {code:'<p><a href="#hours">Jump to opening hours</a></p>\n<h2>Our story</h2>\n<p>We opened in 2019.</p>\n<h2 id="hours">Opening hours</h2>\n<p>Monday to Friday, 8 to 4.</p>', lang:"html", label:"Type this in your scratch page"},
      {ol:[
        "Type the five lines under your MDN line. The Preview should show the link at the top and two headings under it.",
        "Check the match: the `href` says `#hours` and the heading says `id=\"hours\"`. The `#` goes only in the link, never in the `id`.",
        "In the Web Lab, tapping the link won’t jump, because the Lab stops every link. On a real page it scrolls to **Opening hours**, and the address bar ends in `#hours`."
      ]}
    ]},
    {h:"Email and phone links", body:[
      "`mailto:` opens the visitor’s email app with the address filled in. `tel:` lets phones offer to call. Write phone numbers in international format, with `+`, the country code and no spaces, so they work from anywhere. Show a readable version as the link text:",
      {code:'<p>Call us: <a href="tel:+442079460123">+44 20 7946 0123</a></p>\n<p><a href="mailto:hello@example.org">Email the café</a></p>', lang:"html"},
      {warn:"An email address in a `mailto:` link is visible in the page’s code, and automated tools collect addresses from web pages to send spam. Many sites use a contact form or a shared address instead of a personal one."},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      {ol:[
        "Add the two lines from the box above to your scratch page. The Preview should show two links.",
        "Change the phone link to a number in your own country. For example, a Japanese number that starts 03 becomes `tel:+81` followed by the number without its first 0: `tel:+81312345678`. Keep the readable version as the link text."
      ]}
    ]},
    {h:"Link text that makes sense on its own", body:[
      "People rarely read every word. Sighted visitors scan the page for links, and screen reader users often call up a list of all the links. Either way, each link is met **out of context**. MDN’s rule is that the text inside a link should say where it goes, even out of context.",
      {list:[
        "**Weak:** “To see our menu, click here.” **Better:** “See our full menu.”",
        "**Weak:** “Read more” **Better:** “Read more about the spring quiz”",
        "**Weak:** a bare address such as example.org/rules-v3.pdf **Better:** “Club rules (PDF, 200 KB)”",
        "**Weak:** “Link to our opening hours” **Better:** “Opening hours”"
      ]},
      {list:[
        "Put the meaning in the link words themselves, not in the sentence around them.",
        "Don’t write “link” or “link to”: screen readers already announce “link”.",
        "Avoid bare addresses as link text: a screen reader may read them out letter by letter.",
        "Say when a link opens a file rather than a page, and give its type and size: “(PDF, 2 MB)”."
      ]},
      "WCAG 2.2 success criterion 2.4.4, “Link Purpose (In Context)”, asks that a link’s purpose is clear from its text or from what is around it. Clear link text on its own is the friendliest way to meet it.",
      {h:"Your turn 4 · works on a phone · about 4 minutes"},
      {ol:[
        "Add this weak line to your scratch page: `<p>To see our menu, <a href=\"menu.html\">click here</a>.</p>`.",
        "Rewrite it so that the link text says where it goes, for example `<p>See our <a href=\"menu.html\">full menu</a>.</p>`. In the Preview, only **full menu** should be a link."
      ]}
    ]},
    {h:"New tabs: think twice", body:[
      "Adding `target=\"_blank\"` makes a link open in a new tab. It’s tempting (“so people don’t leave my site”), but it has costs:",
      {list:[
        "The Back button no longer returns to your page, which confuses many people, especially on phones, where tabs are hidden.",
        "Screen reader users may not realize that a new tab opened, and lose their place.",
        "It takes a choice away. Anyone who wants a new tab can open one: touch and hold on a phone, or middle-click or [[kbd:Ctrl]]-click on a computer ([[kbd:Cmd]]-click on a Mac)."
      ]},
      "Good reasons do exist. One is a help page opened from the middle of a long form, where leaving would lose what someone typed. When you do it, tell people. MDN recommends a clear sign for such links, and the simplest is to say so in the link text:",
      {code:'<a href="https://example.org/help"\n   target="_blank">Form help (opens in new tab)</a>', lang:"html"},
      {tip:"You may see `rel=\"noopener\"` added to such links. It stops the new page from reaching back to yours, which a bad site could use to swap your page for a fake one. Current browsers already do this for every `target=\"_blank\"` link; writing it out does no harm and protects people on older browsers."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The address is enough; link text doesn’t matter.”** People choose links by their text. Make it say where the link goes.",
        "**“`example.org` is a full address.”** Without `https://`, the browser reads it as a file or folder on your own site.",
        "**“A fragment goes in the `id` too.”** The `#` is only in the link: `href=\"#hours\"` and `id=\"hours\"`.",
        "**“New tabs keep people on my site.”** They break the Back button and confuse many people. Use them rarely, and say so."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l4-x1", type:"mcq", q:"Kenji’s site has `index.html` at the top, and a folder `events` containing `quiz.html`. Which `href` in **index.html** links to the quiz page, both on Kenji’s computer and once the site is online?", after:1, options:[
      {t:"`events/quiz.html`", ok:true, why:"From index.html, go into the events folder, then to quiz.html. It’s relative, so it keeps working wherever the site folder is kept."},
      {t:"`../events/quiz.html`", why:"`..` goes **up** a folder. index.html is already at the top of the site, so on Kenji’s computer this looks outside the site folder, and the link breaks. Online, the browser can’t go above the top of the site, so it drops the extra `..`. Don’t rely on that luck."},
      {t:"`quiz.html`", why:"That looks for quiz.html in the **same** folder as index.html, where it doesn’t exist."},
      {t:"`quiz/events.html`", why:"The folder and the file are the wrong way round: this looks for a folder called quiz containing a file called events.html. The folder comes first, then a forward slash, then the file."}
    ]},
    {id:"t2u2-l4-x2", type:"match", q:"Match each `href` with what happens when someone follows the link.", after:3, pairs:[
      ["`#opening-hours`","Jumps to the element with that id on this page","A fragment on its own stays on the current page."],
      ["`mailto:hello@example.org`","Opens a new email to that address","The `mailto:` scheme hands the address to the visitor’s email app."],
      ["`tel:+442079460123`","Offers to call the number","Phones (and some computer apps) handle the `tel:` scheme."],
      ["`../index.html`","Goes up one folder, to that folder’s index.html","`..` means the folder above."],
      ["`https://example.org/menu.html`","Opens that exact address, from anywhere","An absolute URL doesn’t depend on where the linking page is."]
    ]},
    {id:"t2u2-l4-x3", type:"spot", q:"These are the link texts on Priya’s yoga studio page, as a screen reader’s links list would read them. Tap every one that doesn’t make sense out of context.", after:4, ask:"doesn’t make sense on its own", parts:[
      {t:"Class schedule", flag:false, why:"Clear on its own: it’s a link to the schedule."}, " · ", {t:"Click here", flag:true, why:"Out of context, this says nothing about where it goes. Use the destination’s name instead."}, " · ", {t:"Price list (PDF, 150 KB)", flag:false, why:"Says what it is and warns that it’s a file, with its size."}, " · ", {t:"Read more", flag:true, why:"Read more about what? If several links say this, they’re impossible to tell apart. “Read more about beginners’ classes” works."}, " · ", {t:"https://example.org/tt-v2.html", flag:true, why:"A long address is hard to listen to (it may be read letter by letter) and doesn’t say what the page is."}, " · ", {t:"Directions to the studio (opens in new tab)", flag:false, why:"Clear destination, plus a warning about the new tab."}, " · ", {t:"Contact us", flag:false, why:"Short and clear."}
    ]},
      {id:"t2u2-l4-x9", type:"explain", q:"A page says: “To see our menu, click here.” Explain why “click here” is weak link text, and how to fix it.", after:4, size:"2–3 sentences", hint:"How do people usually meet links: in the middle of a sentence, or on their own?", model:"People usually meet links out of context: sighted visitors scan the page for links, and screen reader users often call up a list of every link. A list full of “click here” tells them nothing about where each one goes. The fix is to put the meaning in the link words themselves, as in “See our full menu”, without adding “link”, which screen readers already announce. If the link opens a file, say its type and size, such as “(PDF, 2 MB)”.", points:["Says links are often met out of context (scanning or a list of links)", "Says “click here” doesn’t say where the link goes", "Puts the destination in the link text itself", "Mentions not writing “link”, or saying the file type and size"]}
   ],
   apply:{intro:"Use every kind of link in one small page. On a computer, you can also build two real pages that link to each other.", tasks:[
     {t:"A links page (works on a phone, about 10 minutes)", how:[
       "In your scratch page, delete everything except the first line.",
       "Write a short page for a club or café. Add one link to another website (with `https://`) and one link to a page of the same site, such as `events.html`. Add one `tel:` link and one `mailto:` link.",
       "Add a “Jump to” link at the top that points to a heading lower down, which has a matching `id`.",
       "Read only your link texts, one after another. Does each make sense on its own? Press **Check** until no **HTML · line** messages appear."
     ], write:"Paste your link texts, one per line."},
     {t:"Optional, needs a computer: two real pages", how:{
       win:["In your site folder (Unit 1), create `index.html` and `about.html`, each with a full skeleton (Lesson 3).","In index.html, add a link to about.html, and on about.html, a link back. Add a `#` link at the top of one page to a heading further down that has an `id`.","Open index.html in your browser and test every link. After the `#` link, the address ends in the fragment."],
       mac:["In your site folder (Unit 1), create `index.html` and `about.html`, each with a full skeleton (Lesson 3).","Link the two pages to each other, and add a `#` link to a heading with an `id`.","Open index.html in your browser and test every link."],
       chromeos:["Use your editor from Unit 1 to create `index.html` and `about.html` in your site folder, each with a full skeleton.","Link the pages to each other and add a `#` link to a heading with an `id`.","Open index.html in Chrome and test every link."],
       phone:["Building linked files needs a computer, or the publishing lesson in Unit 5. For now, the links page in the first task covers every kind of link."]
     }}
   ], proof:"A page with five kinds of link: absolute, relative, `#` to an `id`, `tel:` and `mailto:`. Each has link text that makes sense on its own."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Creating links” (especially “A quick primer on URLs and paths” and “Link best practices”)", note:"Then try MDN’s short test, “Test: Links”."}
   ]
  },
  /* ===================== LESSON 7 · Images ===================== */
  {id:"t2u2-l8", title:"Images", minutes:60,
   hook:{q:"A page has a decorative swirl between two sections. It adds nothing to the meaning. What should its alt be?", options:["`alt=\"swirl\"`","`alt=\"\"`, empty, with nothing between the quotes","No alt attribute at all","`alt=\"decorative image\"`"], answer:1, reveal:"**An empty alt, `alt=\"\"`.** It tells screen readers to skip the image. Leaving alt out completely is different: some screen readers then read out the file name. This lesson shows how to add images that everyone can understand, at the right size and in a sensible format."},
   goals:[
     "Add images with useful alt text, or an empty alt for decoration",
     "Give images their real width and height, and add captions with `<figure>`",
     "Choose an image format, and use only images you have the right to use"
   ],
   learn:[
    {h:"The img element", body:[
      {lead:"An image is a separate file. The `<img>` element tells the browser which file to fetch and what it shows."},
      "**Time for this lesson:** about 20 minutes of reading and about 40 minutes of practice. All four **Your turn** tasks **work on a phone**.",
      {code:'<img src="images/lemon-cake.jpg"\n     alt="A slice of lemon cake with white icing"\n     width="1200" height="900">', lang:"html"},
      "`<img>` is a void element (Lesson 2): everything is in its attributes. [[src]] is the image file’s address, written exactly like an `href` (Lesson 6). The [[alt-attribute|alt]] attribute is the text alternative. A screen reader reads it aloud, search engines use it, and the browser shows it when the image can’t load. `width` and `height` come later in this lesson.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      {ol:[
        "Open your scratch page, **Your first page**, and delete everything except the first line.",
        "Type `<img src=\"tomatoes.jpg\" alt=\"A basket of red tomatoes\">`. The Lab has no file called tomatoes.jpg, so the Preview shows the alt words instead: **A basket of red tomatoes**.",
        "Delete the whole alt attribute. Now the Preview shows only a small broken-picture icon. A screen reader user would get nothing useful, or the file name. Put the alt back."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"Writing good alt text", body:[
      {list:[
        "**Say what the image adds here.** The same photo might need “Our café’s front door, with a ramp to the left” on a page about access. As a logo in the header, it might need only “Riverside Café”.",
        "**Be brief:** usually one short sentence. Long details belong in the page text or a caption.",
        "**Skip “image of” or “picture of”:** screen readers already say it’s an image.",
        "**If the image contains text** (a poster, a sign), include that text.",
        "**If the image is a link,** describe where it goes: a logo that links to the home page gets `alt=\"Riverside Café home\"`."
      ]},
      {h:"Decorative images: alt=\"\""},
      "Some images add nothing that the text doesn’t already say: a decorative swirl, a photo that only sets the mood, or an icon next to a word that says the same thing. Give these a [[decorative-image|decorative]] empty alt, `alt=\"\"`, with no space between the quotes. Screen readers then skip them.",
      {warn:"Never leave `alt` out completely. MDN notes that with no alt at all, some screen readers announce the file name instead, which might be “IMG_20260314_0932.jpg”. An empty alt and a missing alt mean different things."},
      "For alt text in documents and slides, see {{alt-text}}.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "You solved the challenge **Add an image with alt text** in Unit 1. Open it again: your answer is still there.",
      {ol:[
        "Imagine the tomato photo is now on a page about a cooking class for children. Rewrite the alt for that page, for example `alt=\"Tomatoes the children picked for Saturday’s class\"`.",
        "Press **Check**. It should still pass with “✓”: your alt describes the photo and still mentions tomatoes.",
        "Now try a weak alt, `alt=\"image\"`, and press **Check**. The Lab says that words like “image” or “photo” don’t help. Put your good alt back."
      ]},
      {lab:"wl-image", t:"Challenge: Add an image with alt text (works on a phone)"}
    ]},
    {h:"Size, captions and layout shift", body:[
      "Give every image its real `width` and `height` in pixels. The browser reads them before the image arrives and keeps a space of the right shape. So the text below doesn’t jump down when the picture appears. That jump is called **layout shift**, and on a phone it makes people tap the wrong thing.",
      "With CSS you’ll usually make images shrink to fit the screen (Unit 3), and the browser keeps the same proportions. A 1200 × 900 photo shown 400 pixels wide gets a space 300 pixels tall, because 900 ÷ 1200 × 400 = 300.",
      {warn:"Don’t use `width` and `height` to shrink a huge photo. A 6000-pixel camera image still downloads in full, however small it is shown. Make the file smaller first in a photo app; that can turn several megabytes into a few hundred kilobytes."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "You can see the kept space in the Lab. For this test only, use an empty alt, because Chrome shows the alt words instead of a space when an image is missing.",
      {ol:[
        "Under your tomato image, type `<img src=\"garden.jpg\" alt=\"\" width=\"300\" height=\"200\">` and then `<p>Text under the photo.</p>`.",
        "In the Preview, there should be an empty box, 300 pixels wide and 200 tall, above **Text under the photo.** In Chrome it has a thin outline and a small broken-picture icon. That is the space the browser keeps for the photo.",
        "Delete `width=\"300\" height=\"200\"`. The text jumps up, because the browser no longer knows how big the photo will be."
      ]},
      {h:"Captions"},
      "When an image has a caption, use `<figure>` and `<figcaption>`. They tie the image and its caption together in the code:",
      {code:'<figure>\n  <img src="images/garden.jpg"\n       alt="Raised vegetable beds with bean poles"\n       width="1200" height="800">\n  <figcaption>Volunteers built the beds in\n    April 2026.</figcaption>\n</figure>', lang:"html", weblab:"wl-first-page"},
      "The caption is visible to everyone; the alt is read instead of the image. They shouldn’t repeat each other: here the alt describes the picture, and the caption adds the story.",
      {h:"Your turn 4 · works on a phone · about 4 minutes"},
      {ol:[
        "Type the figure from the box above into your scratch page. You can leave out the spaces at the start of lines.",
        "In the Preview, the alt words appear (there is no real photo) with the caption under them, and the whole figure is indented from the left."
      ]}
    ]},
    {h:"Image formats", body:[
      "The format affects quality, file size and what the image can do. MDN’s image format guide recommends these choices:",
      {table:[
        ["Format","Good for","Notes"],
        ["JPEG (.jpg)","Photos","Lossy: small files, but it blurs sharp edges and text"],
        ["PNG (.png)","Screenshots, logos, line art","Lossless and supports transparency; large for photos"],
        ["SVG (.svg)","Logos, icons, diagrams","Drawn from shapes, so it stays sharp at any size"],
        ["WebP (.webp)","Photos and graphics","Lossy or lossless; usually smaller than JPEG or PNG"],
        ["AVIF (.avif)","Photos and graphics","Often the smallest; supported by current major browsers"]
      ]},
      "**Lossy** formats make files smaller by throwing away detail that is hard to see; **lossless** formats keep every pixel ({{file-formats}} explains both). For a beginner’s site, JPEG for photos, PNG for screenshots and SVG for logos and icons are safe choices that every browser shows. WebP and AVIF make pages lighter. MDN suggests keeping a WebP, JPEG or PNG fallback for AVIF, because older browsers don’t support it."
    ]},
    {h:"Whose image is it?", body:[
      "Finding an image online doesn’t make it free to use. In most countries **copyright** applies automatically the moment a work is created; no © symbol is needed. MDN’s advice: if an image has no license information, assume it’s protected, with all rights reserved.",
      "Safe sources:",
      {list:[
        "**Your own photos and drawings** (and permission from anyone recognizable in them).",
        "**{{creative-commons|Creative Commons}} images**, for example from Wikimedia Commons or Openverse. Use them under the license’s conditions.",
        "**Public domain and CC0 images**, which need no permission (crediting them is still kind)."
      ]},
      "Most Creative Commons licenses require credit. A simple pattern for a caption is TASL: the **T**itle, the **A**uthor, the **S**ource (with a link) and the **L**icense (with a link). See also {{copyright-basics}}.",
      {warn:"Don’t point `src` at an image on someone else’s website without permission. This is called “hotlinking”. You use their bandwidth, and they can change or remove the image at any time. Download it, if the license allows, and use your own copy."},
      {tip:"HTML can also play video and sound, with the `<video>` and `<audio>` elements. This course doesn’t cover them; MDN’s “Video and audio” page is a good start."}
    ]}
   ],
   try:[
    {id:"t2u2-l4-x4", type:"sort", q:"Fatima is adding images to her community choir’s site. Which images need descriptive alt text, and which are decorative (`alt=\"\"`)?", after:1, buckets:["Describe it in alt","Decorative: `alt=\"\"`"], items:[
      {t:"A photo of the choir performing, on the “About us” page", b:0, why:"It’s content: it shows who the choir is. Something like “The choir singing in the town hall, about thirty people in blue” works."},
      {t:"A curly divider line between sections", b:1, why:"Pure decoration; it carries no information."},
      {t:"A phone icon right next to the words “Phone: +44 20 7946 0000”", b:1, why:"The text already says “Phone”, so describing the icon would only repeat it."},
      {t:"A poster image announcing the concert date and venue", b:0, why:"The poster holds information. The alt must include its text: the date and the venue."},
      {t:"The choir’s logo, which is a link to the home page", b:0, why:"An image link needs alt that says where it goes, such as “Hilltown Choir home”. With an empty alt, the link would have no name."},
      {t:"A soft background photo of sheet music, used only for mood", b:1, why:"It adds atmosphere, not information. Screen reader users lose nothing by skipping it."}
    ]},
    {id:"t2u2-l4-x5", type:"mcq", q:"Tomás’s event page reads: “Join our beach clean-up on Saturday.” Next to it is a photo of last year’s volunteers holding full garbage bags on the beach. Which alt is best?", after:1, options:[
      {t:"`alt=\"Volunteers on the beach holding full garbage bags at last year’s clean-up\"`", ok:true, why:"It says what the photo adds in this context: what the event looks like and what was achieved. It’s brief and specific."},
      {t:"`alt=\"Image of people\"`", why:"“Image of” repeats what screen readers already say, and “people” leaves out everything that matters here."},
      {t:"`alt=\"\"`", why:"An empty alt is for decoration. This photo shows what the event is like, which the text doesn’t say, so it’s content."},
      {t:"`alt=\"beach_cleanup_2025_final.jpg\"`", why:"A file name tells listeners nothing useful. That’s what some screen readers fall back to when alt is **missing**; don’t copy it on purpose."}
    ]},
    {id:"t2u2-l4-x6", type:"number", q:"Ana’s photo is 1200 pixels wide and 900 pixels tall, and her `<img>` has `width=\"1200\" height=\"900\"`. Her CSS shows it 400 pixels wide, keeping its shape. How tall, in pixels, is the space the browser keeps before the photo loads?", after:2, answer:300, tol:0, unit:"px", why:"The shape (aspect ratio) is 1200 : 900, so height = 900 ÷ 1200 × 400 = 0.75 × 400 = **300** pixels. Because width and height are in the HTML, the browser can work this out before the file arrives, so nothing jumps.", wrongs:[
      {v:900, tol:0, why:"That’s the photo’s full height. Shown 400 pixels wide, it’s scaled down in proportion."},
      {v:533, tol:1, why:"That divides the wrong way round (1200 ÷ 900 × 400). A landscape photo is shorter than it is wide."},
      {v:400, tol:0, why:"That would make it square. The photo is wider than it is tall."}
    ], hint2:"Height ÷ width stays the same: 900 ÷ 1200 = 0.75."},
    {id:"t2u2-l4-x7", type:"mcq", q:"Oluwaseun needs his bakery’s logo on the site: a simple shape with two colors and the bakery’s name. It should look sharp on a phone and on a huge screen. Which format suits it best?", after:3, options:[
      {t:"SVG", ok:true, why:"A logo made of shapes and text is ideal for SVG: it’s drawn from instructions, so it stays sharp at any size, and the file is usually tiny."},
      {t:"JPEG", why:"JPEG is for photos. Its lossy compression blurs sharp edges and text, and it can’t be scaled up without getting fuzzy."},
      {t:"A very large PNG, shrunk with width and height", why:"PNG keeps edges sharp, but a big file costs download time, and at bigger sizes it still blurs in the end. A format drawn from shapes avoids both."},
      {t:"A photo of the printed logo", why:"A photo adds blur, shadows and background. Ask whoever designed it for the original SVG file."}
    ]},
    {id:"t2u2-l4-x8", type:"mcq", q:"Mei finds a lovely photo of a mountain through an image search for her hiking club’s page. The page it came from shows no license or © notice. What should she do?", after:4, options:[
      {t:"Assume it’s protected; use her own photo or a clearly licensed one", ok:true, why:"Copyright applies automatically, notice or not. A Creative Commons image credited with Title, Author, Source and License, or her own photo, avoids the problem."},
      {t:"Use it, because with no © notice it’s public domain", why:"No notice is needed for copyright to apply. Missing information means “ask, or assume all rights reserved”, not “free”."},
      {t:"Use it, but point `src` at the original site so she isn’t copying it", why:"That’s hotlinking: it still uses the work without permission, uses their bandwidth, and the image can change or disappear."},
      {t:"Use it, as long as the club’s site isn’t making money", why:"Non-commercial use doesn’t remove copyright. Some licenses allow non-commercial use, but only if the owner has given that license."}
    ]}
   ],
   apply:{intro:"Write alt text for real photos, and credit an image correctly.", tasks:[
     {t:"Alt text for three photos (works on a phone, about 10 minutes)", how:[
       "Pick three photos from your own camera roll.",
       "In your scratch page, add one `<img>` for each. Give it a lowercase file name without spaces (Unit 1, Lesson 5), its real `width` and `height`, and alt text for one specific page, such as a club’s events page. To see a photo’s size in pixels on Android, open it in the Gallery or Photos app and look at its details or information (the words differ between phones). On iPhone, swipe up on the photo.",
       "Put one of them in a `<figure>` with a `<figcaption>` that adds something the alt doesn’t say.",
       "Press **Check** until no **HTML · line** messages appear."
     ], write:"Your three alt texts."},
     {t:"Credit a Creative Commons image (works on a phone, about 10 minutes)", how:[
       "Find one Creative Commons image on Wikimedia Commons or Openverse.",
       "In your scratch page, write a `<figure>` for it with good alt text. Add a `<figcaption>` that credits it with TASL: Title, Author, Source (as a link) and License (as a link)."
     ], write:"Your TASL credit."}
   ], proof:"Three images with real width, height and context-specific alt text, one inside a `<figure>` with a caption, and a correctly credited Creative Commons image."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “HTML images” (alternative text, width and height, licensing, figures and figure captions)", note:"Then try MDN’s short test, “Test: Images”."}
   ]
  },
  /* ===================== LESSON 8 · Page regions ===================== */
  {id:"t2u2-l5", title:"Page regions", minutes:55,
   hook:{q:"A screen reader user opens a page. Before the content, every page of the site repeats a logo and a menu of 20 links. What lets her jump straight to the content?", options:["A `<main>` element around the content","A very large font for the first heading","Putting the menu at the bottom of the file","Nothing: she has to listen to the menu every time"], answer:0, reveal:"**A `<main>` element.** Screen readers can list the main regions of a page and jump straight to one, much as they jump between headings. HTML has an element for each common region: the top, the menu, the main content and the bottom. This lesson shows them."},
   goals:[
     "Divide a page into regions with `<header>`, `<nav>`, `<main>`, `<aside>` and `<footer>`",
     "Choose between `<article>`, `<section>` and `<div>`",
     "Explain how regions help people who use screen readers"
   ],
   learn:[
    {h:"Landmarks: the regions of a page", body:[
      {lead:"Most pages share the same big regions: a top bar, navigation, the main content, perhaps a sidebar, and a footer. HTML has an element for each."},
      "**Time for this lesson:** about 15 minutes of reading and about 40 minutes of practice. All three **Your turn** tasks **work on a phone**, in the Web Lab.",
      {code:'<body>\n  <header>\n    <p>Hilltown Community Garden</p>\n    <nav>\n      <a href="index.html">Home</a>\n      <a href="plots.html">Plots</a>\n    </nav>\n  </header>\n  <main>\n    <h1>Volunteer days</h1>\n    <p>Every Saturday, 9 to 12.</p>\n  </main>\n  <footer>\n    <p>&copy; 2026 Hilltown Community Garden</p>\n  </footer>\n</body>', lang:"html", weblab:"wl-first-page"},
      {fig:'<svg viewBox="0 0 340 352"><rect class="d-panel" x="8" y="8" width="324" height="336" rx="8" stroke-width="2"/><rect class="d-gold" x="16" y="16" width="308" height="72" rx="6" stroke-width="2"/><text x="24" y="36" font-family="monospace">&lt;header&gt;</text><text class="s" x="316" y="36" text-anchor="end">banner</text><rect class="d-lup" x="24" y="46" width="292" height="34" rx="5" stroke-width="1.5"/><text x="32" y="68" font-family="monospace">&lt;nav&gt;</text><text class="s" x="308" y="68" text-anchor="end">navigation</text><rect class="d-sage" x="16" y="98" width="308" height="178" rx="6" stroke-width="2"/><text x="24" y="118" font-family="monospace">&lt;main&gt;</text><text class="s" x="316" y="118" text-anchor="end">main</text><rect class="d-panel" x="24" y="128" width="176" height="140" rx="5" stroke-width="1.5"/><text x="32" y="148" font-family="monospace">&lt;article&gt;</text><text class="s" x="32" y="172">makes sense alone:</text><text class="s" x="32" y="188">a post, an event,</text><text class="s" x="32" y="204">a recipe</text><rect class="d-rose" x="208" y="128" width="108" height="140" rx="5" stroke-width="1.5"/><text x="216" y="148" font-family="monospace">&lt;aside&gt;</text><text class="s" x="216" y="172">complementary:</text><text class="s" x="216" y="188">related links,</text><text class="s" x="216" y="204">a short bio</text><rect class="d-gold" x="16" y="286" width="308" height="50" rx="6" stroke-width="2"/><text x="24" y="316" font-family="monospace">&lt;footer&gt;</text><text class="s" x="316" y="316" text-anchor="end">contentinfo</text></svg>', alt:"A page wireframe. At the top, a gold header box labeled banner contains a lupine nav box labeled navigation. Below, a sage main box labeled main holds two boxes. One is an article box, for content that makes sense alone, such as a post, an event or a recipe. The other is a rose aside box, labeled complementary, for related links or a short bio. At the bottom is a gold footer box labeled contentinfo.", cap:"Each region element becomes a landmark that screen readers can list and jump to. The small labels are the landmark names that screen readers use."},
      {table:[
        ["Element","Holds","Landmark"],
        ["`<header>`","The site name or logo, often the navigation","banner (when it isn’t inside main, article, section, aside or nav)"],
        ["`<nav>`","The main sets of navigation links","navigation"],
        ["`<main>`","The content that is special to this page. Only one per page","main"],
        ["`<aside>`","Related but separate content: a sidebar, related links","complementary"],
        ["`<footer>`","Copyright, contact details, small print","contentinfo (same condition as header)"]
      ]},
      "Screen readers can list a page’s [[landmark|landmarks]] and jump straight to one, much as they do with headings. So someone can go straight to `<main>` without hearing the logo and the menu that repeat on every page. Like headings, these elements change almost nothing in how the page looks.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "The Web Lab challenge **Page landmarks** is a book club page built from `<div>` elements: plain boxes with no meaning (more about them in the next section). Each `class=\"…\"` is a name for CSS (Unit 3); you can keep or delete them.",
      {ol:[
        "Open **Page landmarks** (the Practice link below).",
        "Change `<div class=\"top\">` to `<header>` and its closing `</div>` to `</header>`. Do the same for the links (`<nav>`), the middle part (`<main>`) and the bottom part (`<footer>`). Change both tags each time.",
        "Press **Check**. You should see “✓” and five green ticks. If a message says the order is wrong, check that each closing tag comes before the next opening tag."
      ]},
      {lab:"wl-semantic", t:"Challenge: Page landmarks (works on a phone)"}
    ]},
    {h:"article, section, div and span", body:[
      "Inside `<main>`, three elements group content. They are easy to confuse:",
      {list:[
        "`<article>`: a complete piece that would make sense on its own, even on another site. Examples are a blog post, a news story, an event listing, a product card or a comment.",
        "`<section>`: a part of something bigger, with its own topic. It normally begins with a heading. “Opening hours” and “Find us” on a café page are sections.",
        "`<div>`: no meaning at all. It is a box you use when you need to wrap something for styling or layout, and no meaningful element fits. `<span>` (Lesson 3) is the same idea inside a line of text."
      ]},
      "A quick test: if you would naturally give it a heading, it is probably a `<section>` or an `<article>`. If it could be printed alone and still make sense, it’s an `<article>`. If neither, a `<div>` is honest. A page built only from `<div>` elements works, but it gives software nothing to work with. Some people call that “div soup”.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {code:'<main>\n  <h1>Events</h1>\n  <article>\n    <h2>Seed swap</h2>\n    <p>Bring seeds, take seeds.</p>\n  </article>\n  <article>\n    <h2>Pizza night</h2>\n    <p>Bake in the garden oven.</p>\n  </article>\n</main>', lang:"html", label:"Type this in your scratch page"},
      {ol:[
        "Open your scratch page, **Your first page**, delete everything except the first line, and type the code above.",
        "The Preview should show a heading **Events** and two smaller headings, each with a paragraph. It looks exactly as it would without `<main>` and `<article>`: their value is in what they tell software.",
        "Add a third event of your own, as another `<article>` with an `<h2>` and a `<p>`, before `</main>`."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"A whole page with regions", body:[
      "Now put the regions together. Most pages have this shape: a `<header>` with the site name and a `<nav>`, then one `<main>`, then a `<footer>`. An `<aside>`, if there is one, usually goes inside `<main>` next to the content it relates to, or between `<main>` and `<footer>`.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      {ol:[
        "In your scratch page, above `<main>`, add a `<header>`. Put a `<p>` with the site name in it, and a `<nav>` with two links, as in the box at the top of this lesson.",
        "Under `</main>`, add a `<footer>` with `<p>&copy; 2026</p>` and your club’s name.",
        "Look at the Preview: from top to bottom, the site name and the two links, the events, then the © line.",
        "Press **Check**. You are done when no **HTML · line** messages appear at the top."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Regions make the page look different.”** They barely change the look. Their value is in what they tell software; appearance comes from CSS.",
        "**“Every page needs several `<main>` elements, one for each part.”** There is one `<main>` per page. Use `<section>` or `<article>` for its parts.",
        "**“`<div>` is wrong.”** It is the right choice when nothing else fits, for example a wrapper for styling.",
        "**“Every group of links is a `<nav>`.”** `<nav>` is for the main sets of navigation, such as the site menu, not for a single link in a sentence."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l5-x1", type:"match", q:"Match each element with what belongs in it.", after:0, pairs:[
      ["`<header>`","The site name or logo at the top","A top-level header becomes the banner landmark."],
      ["`<nav>`","The main menu of links to other pages","Navigation landmarks are for the main sets of links, not every link."],
      ["`<main>`","The content that is special to this page","There’s one main per page, and screen readers can jump straight to it."],
      ["`<aside>`","A box of related links beside an article","Related but separate content is complementary."],
      ["`<footer>`","Copyright and contact details","A top-level footer becomes the contentinfo landmark."]
    ]},
    {id:"t2u2-l5-x2", type:"mcq", q:"Hana’s recipe site shows several recipe cards on its home page. Each has a heading, a photo and a short description, and each could be shared on its own. Which element should wrap each card?", after:1, options:[
      {t:"`<article>`", ok:true, why:"Each card is complete and would make sense on its own, which is exactly what `<article>` means."},
      {t:"`<main>`", why:"There’s only one `<main>` per page, for the page’s whole main content. The cards are inside it."},
      {t:"`<aside>`", why:"`<aside>` is for content that’s related but secondary. The recipes are the main content here."},
      {t:"`<nav>`", why:"Even if each card links somewhere, the cards are content, not the site’s navigation menu."}
    ]},
    {id:"t2u2-l5-x10", type:"mcq", q:"Lucía’s café page has a part with the heading “Find us”, the address and a few lines about parking. It wouldn’t make sense on another site. Which element fits that part best?", after:1, options:[
      {t:"`<section>`", ok:true, why:"It’s a part of the page with its own topic and a heading, but it only makes sense on this page: a section."},
      {t:"`<article>`", why:"An article makes sense on its own, like a post or an event. “Find us” only makes sense as part of the café’s page."},
      {t:"`<div>`", why:"A div has no meaning. Here there is a better choice, because the part has a topic and a heading."},
      {t:"`<footer>`", why:"The footer is for small print at the bottom of the page, not for a main part of the content."}
    ]}
   ],
   apply:{intro:"Give a page of your own its regions.", tasks:[
     {t:"Regions for your own page (works on a phone, about 15 minutes)", how:[
       "In your scratch page, start from your text from Lesson 4 or Lesson 5 (paste it from your notes in the Apply tab), or write a new short page.",
       "Wrap the site name and a small menu of two or three links in `<header>` and `<nav>`, your content in `<main>`, and a copyright line in `<footer>`.",
       "Inside `<main>`, use `<section>` for parts with their own heading, or `<article>` for complete pieces such as events.",
       "Press **Check** until no **HTML · line** messages appear."
     ], write:"Paste the outline of your regions, for example: header (nav), main (section, section), footer."}
   ], proof:"Your page with a header, a nav, one main and a footer, and sections or articles inside main."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Structuring documents”"}
   ]
  },
  /* ===================== LESSON 9 · Data tables ===================== */
  {id:"t2u2-l9", title:"Data tables", minutes:55,
   hook:{q:"A screen reader moves into a table of opening hours and reads one cell: “14:00”. What lets it also say which day and which column that time belongs to?", options:["Making the first row bold","Header cells, written with `<th>`","Putting the table inside a `<div>`","Writing the times in a larger font"], answer:1, reveal:"**Header cells.** When the first row and the first column use `<th>`, a screen reader can announce “Saturday, Closes, 14:00” instead of a bare “14:00”. Bold text only looks like a header. This lesson builds a data table step by step."},
   goals:[
     "Decide when information belongs in a table, and why tables aren’t for layout",
     "Build a table from rows, data cells and header cells",
     "Add a caption and `scope`, so that screen readers can announce each cell with its headers"
   ],
   learn:[
    {h:"Tables are for data", body:[
      {lead:"A table is for information with rows and columns, where each cell is understood through its row and its column."},
      "**Time for this lesson:** about 15 minutes of reading and about 40 minutes of practice. All three **Your turn** tasks **work on a phone**, in the Web Lab.",
      "A bus timetable, a price comparison and sports results are all tables. If the information would make sense in a spreadsheet, with headings across the top or down the side, it is probably a data table.",
      {h:"Not for layout"},
      "Before CSS layout was reliable, people built whole page designs out of invisible tables: a logo in one cell, a menu in another. Don’t. MDN gives three reasons. Screen readers announce layout tables as data, which is confusing. The code is hard to maintain. And tables don’t adapt to small screens. CSS layout (Unit 3) does the job properly."
    ]},
    {h:"Rows and cells", body:[
      "A table is built row by row:",
      {code:'<table>\n  <tr>\n    <td>Monday</td>\n    <td>8:00</td>\n  </tr>\n  <tr>\n    <td>Saturday</td>\n    <td>9:00</td>\n  </tr>\n</table>', lang:"html", weblab:"wl-first-page"},
      {list:[
        "`<table>` wraps the whole table.",
        "`<tr>` is a **t**able **r**ow. Each row is one `<tr>`.",
        "`<td>` is a **t**able **d**ata cell. The cells in a row go inside its `<tr>`, from left to right."
      ]},
      "Browsers draw no lines around the cells by default. The columns line up, but the table looks like plain text in a grid. CSS can add lines and colors later (Unit 3).",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {ol:[
        "Open your scratch page, **Your first page**, delete everything except the first line, and type the table from the box above. You can leave out the spaces at the start of lines.",
        "The Preview should show two rows: **Monday 8:00** and **Saturday 9:00**, with the times lined up in a column.",
        "Add a third row for **Sunday** and **Closed**: a new `<tr>` with two `<td>` cells, before `</table>`. It should appear under Saturday."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"Header cells, scope and a caption", body:[
      "Your table has a problem: nothing says what the columns are. Add a row of **header cells** at the top with `<th>`, a **t**able **h**eader cell. Browsers show header cells in bold and centered. More importantly, screen readers know that they name the other cells.",
      {code:'<table>\n  <caption>Café opening hours</caption>\n  <tr>\n    <th scope="col">Day</th>\n    <th scope="col">Opens</th>\n    <th scope="col">Closes</th>\n  </tr>\n  <tr>\n    <th scope="row">Monday</th>\n    <td>8:00</td>\n    <td>16:00</td>\n  </tr>\n  <tr>\n    <th scope="row">Saturday</th>\n    <td>9:00</td>\n    <td>14:00</td>\n  </tr>\n</table>', lang:"html", weblab:"wl-first-page"},
      {list:[
        "`<caption>` is the table’s title. It goes first inside `<table>`, and it tells everyone what the table is before they read it.",
        "`<th>` is a header cell. The days are header cells too: each one names its row.",
        "`scope=\"col\"` says “I am the header for this column”, and `scope=\"row\"` says “for this row”. A screen reader can then announce “Saturday, Closes, 14:00” instead of a bare “14:00”. The exact words differ between screen readers."
      ]},
      {tip:"Long tables often group their rows: `<thead>` wraps the header row and `<tbody>` wraps the rest. They help with styling, but you don’t need them for a small table."},
      "Keep tables small and simple, especially for phones. Use three or four columns and one value in each cell. Put the unit in the header, as in “Price (€)”, not in every cell. A specific caption, such as “Bus times from Mill Lane, weekdays”, tells people more than “Schedule”.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "The Web Lab challenge **A data table** is a small opening-hours table, like yours.",
      {ol:[
        "Open **A data table** (the Practice link below).",
        "Change the two cells of the first row, **Day** and **Hours**, from `<td>` to `<th>` (both tags of each).",
        "Add a third row: `<tr><td>Sunday</td><td>Closed</td></tr>`, before `</table>`.",
        "Press **Check**. You should see “✓” and three green ticks."
      ]},
      {lab:"wl-table", t:"Challenge: A data table (works on a phone)"},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      {ol:[
        "Go back to your scratch page. Above the Monday row, add a header row: `<tr><th scope=\"col\">Day</th><th scope=\"col\">Opens</th></tr>`.",
        "Make each day a row header: change `<td>Monday</td>` to `<th scope=\"row\">Monday</th>`, and the same for Saturday and Sunday.",
        "Add `<caption>Opening hours</caption>` straight after `<table>`.",
        "The Preview should show the caption above the table, and the headers and days in bold. Press **Check** until no **HTML · line** messages appear."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Bold text in the first row makes a header.”** Only `<th>` tells software that a cell is a header.",
        "**“Tables are a quick way to put things side by side.”** That is layout, and layout belongs to CSS.",
        "**“A list of names is a table.”** One column of items is a list (`<ul>`). A table needs rows and columns that work together.",
        "**“The caption is optional decoration.”** It names the table for everyone, and screen readers usually announce it."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l5-x3", type:"sort", q:"Dmitri is deciding where to use an HTML table. Data table, or not a table?", after:0, buckets:["A data table","Not a table"], items:[
      {t:"Bus times: stops down the side, departure times across the top", b:0, why:"Each time is understood by its stop and its column: real rows and columns."},
      {t:"Comparing three phone plans by price, data and minutes", b:0, why:"A comparison grid is typical table data."},
      {t:"Putting a photo to the left of a paragraph", b:1, why:"That’s layout. Use CSS (Unit 3), not a table."},
      {t:"A two-column page with a sidebar", b:1, why:"Page layout is CSS’s job. Layout tables confuse screen readers and don’t adapt to phones."},
      {t:"League results: team, played, won, points", b:0, why:"Rows of teams with the same columns of figures: a data table."},
      {t:"A list of volunteers’ names", b:1, why:"One column of items is a list (`<ul>`), not a table."}
    ]},
    {id:"t2u2-l9-x1", type:"number", q:"Mei’s table of opening hours has a header row with **Day** and **Hours**, then one row for each day from Monday to Friday. How many `<tr>` elements does it have?", after:1, answer:6, tol:0, unit:"rows", why:"Each row is one `<tr>`: 1 header row + 5 days (Monday to Friday) = **6**. Header cells don’t change that: a row of `<th>` cells is still a `<tr>`.", wrongs:[
      {v:5, tol:0, why:"That counts only the days. The header row is a `<tr>` too."},
      {v:12, tol:0, why:"That counts cells (6 rows × 2 cells), not rows. Each `<tr>` holds two cells."},
      {v:2, tol:0, why:"That counts columns. Rows go down the table: one for the headers and one for each day."}
    ], hint2:"Count the header row as well as the days."},
    {id:"t2u2-l5-x4", type:"spot", q:"Ana built a price table for her bike repair stall. Tap the parts that should be fixed.", after:2, ask:"should be fixed", mono:true, parts:[
      "<table>\n  ", {t:"<caption>Repair prices</caption>", flag:false, why:"A caption first inside the table: exactly right."}, "\n  <tr>\n    ", {t:"<td>Repair</td>", flag:true, why:"This is a column header, so it should be `<th scope=\"col\">Repair</th>`. As a `<td>`, a screen reader treats it as ordinary data."}, "\n    ", {t:"<th scope=\"col\">Price</th>", flag:false, why:"A correct column header."}, "\n  </tr>\n  <tr>\n    ", {t:"<th scope=\"row\">Puncture</th>", flag:false, why:"A correct row header: it names what this row is about."}, "\n    ", {t:"<td>8.00</td>", flag:false, why:"An ordinary data cell."}, "\n  </tr>\n  <tr>\n    ", {t:"<td><b>Brakes</b></td>", flag:true, why:"Bold only makes it look like a header. It should be `<th scope=\"row\">Brakes</th>`, like Puncture above."}, "\n    <td>15.00</td>\n  </tr>\n</table>"
    ]}
   ],
   apply:{intro:"Build a table for information you really use.", tasks:[
     {t:"A table of your own (works on a phone, about 15 minutes)", how:[
       "Choose real information with rows and columns: a weekly plan, prices you compare, a training schedule.",
       "In your scratch page, build it with a `<caption>`, a header row of `<th scope=\"col\">` cells, and a `<th scope=\"row\">` at the start of each row.",
       "Keep it small: three or four columns read best on a phone.",
       "Press **Check** until no **HTML · line** messages appear."
     ], write:"What is your table about, and what are its column headers?"}
   ], proof:"A data table with a caption, column headers and row headers, all with `scope`."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “HTML table basics” and “HTML table accessibility”", note:"Then try MDN’s challenge “Planet data table”."}
   ]
  },
  /* ===================== LESSON 10 · Forms ===================== */
  {id:"t2u2-l10", title:"Forms", minutes:65,
   hook:{q:"A form has a checkbox with the words “Send me the newsletter” beside it, connected properly with a `<label>`. What happens when you tap the words, not the tiny box?", options:["Nothing: only the box itself responds","The checkbox checks, just as if you’d tapped the box","The words get selected for copying","A help message pops up"], answer:1, reveal:"The checkbox checks. A properly connected label becomes part of the control. So the whole phrase is a big, easy target, and screen readers read the label when the box is in use. This lesson shows how to build forms like this: labels, the right kind of field, and the browser’s own checks."},
   goals:[
     "Build a form field with a connected label, a `name` and a button",
     "Use boolean attributes such as `required`, `checked` and `disabled`",
     "Choose input types, and make a group of radio buttons",
     "Explain why browser checks help visitors but don’t protect anything"
   ],
   learn:[
    {h:"Forms: labels first", body:[
      {lead:"Forms collect information: a sign-up, a search, a booking request. Every field needs a label that says what to enter."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. All three **Your turn** tasks **work on a phone**, in the Web Lab.",
      "Each field in a form is a [[form-control|form control]]: a text box, a checkbox, a button. Every control needs a [[label-element|label]], the visible text that says what to enter:",
      {code:'<form>\n  <label for="email">Email address</label>\n  <input type="email" id="email" name="email">\n  <button>Sign up</button>\n</form>', lang:"html", weblab:"wl-form"},
      {list:[
        "`<form>` wraps the whole form.",
        "`<input>` is a field. It is a void element (Lesson 2): everything is in its attributes. `type` says what kind of field it is.",
        "`<label>` is the field’s visible name. Its `for` must match the input’s `id` exactly. You met `id` in Lesson 6.",
        "`name` is the name the value is sent under when the form is sent, like a column heading in the data you receive.",
        "`<button>` inside a form sends the form."
      ]},
      "The `for`–`id` connection does three things. Tapping the label puts the cursor in the field, or checks a checkbox (the warm-up). Screen readers read the label when the field is in use. And people who control their device by voice can say the label’s words to reach the field.",
      {warn:"A `placeholder` is the gray hint text inside an empty box. It is **not** a label. It disappears as soon as someone types, it often has low contrast, and screen readers don’t always read it. MDN: don’t use it instead of a `<label>`. If you use one at all, use it for an example, such as “e.g. 07700 900123”, next to a real label."},
      "Giving every control a label meets WCAG 2.2 success criterion 3.3.2, “Labels or Instructions”.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "The Web Lab never really sends a form: it blocks sending, so pressing a form’s button in the Preview does nothing there. Tapping labels works normally.",
      {ol:[
        "Open the challenge **A labeled form field** (the Practice link below). Inside `<form>`, type the label, the input and the button from the first box in this lesson, but make the label say **Email** and the button say **Join**.",
        "In the Preview, tap the word **Email**. The cursor should jump into the box: the label is connected.",
        "Press **Check**. You should see “✓” and four green ticks."
      ]},
      {lab:"wl-form", t:"Challenge: A labeled form field (works on a phone)"}
    ]},
    {h:"Checkboxes and switch attributes", body:[
      "A checkbox is an `<input>` with `type=\"checkbox\"`. Its label usually comes after it:",
      {code:'<input type="checkbox" id="news" name="news">\n<label for="news">Send me the newsletter</label>', lang:"html"},
      "Some attributes are switches: if the attribute is there, it is on. These are called [[boolean-attribute|boolean attributes]]. You write just the name:",
      {list:[
        "`checked` makes a checkbox start checked: `<input type=\"checkbox\" checked>`.",
        "`required` means the form can’t be sent until the field is filled in (next sections).",
        "`disabled` turns a field off: it is grayed out, and nobody can use it.",
        "`reversed`, from Lesson 4, makes a numbered list count down."
      ]},
      {warn:"`checked=\"false\"` does **not** uncheck a checkbox. The attribute is there, so it is on, whatever its value says. To turn it off, remove the whole attribute."},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {ol:[
        "Open your scratch page, **Your first page**, delete everything except the first line, and type the two checkbox lines from the box above.",
        "Tap the words **Send me the newsletter**. The box should check. Tap again to uncheck it.",
        "Add `checked` to the input, before its `>`. The box should start checked.",
        "Change it to `checked=\"false\"`. The box is **still** checked: the value doesn’t matter. Remove the whole attribute, and the box starts empty.",
        "Add `disabled` instead. The box turns gray, and tapping the box or its label does nothing. Remove `disabled`."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"Input types", body:[
      "The `type` attribute changes what an `<input>` is. On many phones, it also changes which keyboard appears:",
      {table:[
        ["type","For","What you get"],
        ["`text`","Names, short answers","A plain text box (the default)"],
        ["`email`","Email addresses","Checks for an @; phones often show an @ key"],
        ["`tel`","Phone numbers","A number keypad on phones; no format checking"],
        ["`number`","Amounts, such as tickets","Number entry, with `min` and `max` limits"],
        ["`date`","Dates","A date picker, in the visitor’s own format"],
        ["`checkbox`","Yes/no choices, or choosing several","A box to check"],
        ["`radio`","Choosing one from a few","Round buttons; give them all the same `name`"]
      ]},
      "Radio buttons work as a group. All the buttons in a group share the same `name`, so choosing one clears the others. Each button still has its own `id` and its own label:",
      {code:'<input type="radio" id="am" name="session">\n<label for="am">Morning</label>\n<input type="radio" id="pm" name="session">\n<label for="pm">Afternoon</label>', lang:"html"},
      "For longer text, such as a message, there is `<textarea>`; for a drop-down list there is `<select>`. Both get a label in the same way; the Codex entry {{html-forms}} shows them.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      {ol:[
        "In your scratch page, under the checkbox, add a labeled field for each type: `email`, `tel` and `date`. For example: `<label for=\"phone\">Phone</label>` then `<input type=\"tel\" id=\"phone\" name=\"phone\">`.",
        "On a phone, tap into each field in turn. The **email** field should bring a keyboard with an @ key, the **tel** field a number keypad, and the **date** field a date picker. (Keyboards differ a little between phones.)",
        "Add the two radio buttons from the box above. Tap **Morning**, then **Afternoon**: only one can be chosen at a time.",
        "Change the second button’s `name` to `session2`. Now both can be chosen: they are no longer one group. Change it back."
      ]}
    ]},
    {h:"Built-in checks, and their limits", body:[
      "Add `required` and the browser won’t send the form until the field is filled in. With `type=\"email\"`, it also checks the format. We tested this in Chrome on a normal web page: with “abc” typed in a required email field, Chrome refused to send the form and explained that the address was missing an @. (You can’t see this in the Web Lab, because the Lab blocks sending.)",
      {warn:"Browser checks help honest visitors; they don’t protect anything. Anyone can get around them, so whatever receives the form must check the data again. MDN puts it simply: you need both. And collect only what you need: every extra field is personal data you have to look after (see {{data-protection-laws}})."},
      "Where does the data go? Something on a web server must receive it and do something with it. That is beyond this unit, so the forms you build here are for practicing labels, types and checks. The Codex entry {{html-forms}} explains the attributes that send a form, and how to group questions with `<fieldset>` and `<legend>`."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A label next to the box is connected.”** Only a matching `for` and `id` connect them in the code.",
        "**“The placeholder can be the label.”** It disappears as people type, and isn’t reliably read aloud.",
        "**“`checked=\"false\"` unchecks the box.”** Any value turns a boolean attribute on. Remove it to turn it off.",
        "**“`required` keeps bad data out.”** It helps honest visitors. The receiving end must check everything again."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l5-x5", type:"mcq", q:"Lucía’s sign-up form has `<label for=\"email\">Email</label>` and `<input type=\"email\" id=\"e-mail\" name=\"email\">`. What’s the effect?", after:0, options:[
      {t:"The label isn’t connected to the input", ok:true, why:"`for` must match the input’s `id` exactly. “email” and “e-mail” are different, so the connection is lost even though the label looks right: tapping it does nothing, and screen readers may announce a field with no label."},
      {t:"It works, because the `name` matches the label’s `for`", why:"`for` connects to `id`, not `name`. `name` only names the data when it’s sent."},
      {t:"It works, because the label is right next to the input", why:"Being next to each other on screen doesn’t connect them in the code."},
      {t:"The form can’t be sent", why:"The form can still be sent; the problem is that the field has no connected label."}
    ]},
      {id:"t2u2-l5-x9", type:"explain", q:"Explain why every form field needs a real `<label>` connected to it with `for` and `id`, and why gray placeholder text inside the box isn’t a substitute.", after:0, hint:"What three things does the for–id connection do? What happens to a placeholder when you type?", model:"When a label’s `for` matches the input’s `id`, three things happen. First, tapping the label puts the cursor in the field or checks the box, which gives a bigger target. Second, screen readers read the label when the field is in use, so people know what to enter. Third, people who use voice control can say the label’s words to reach the field. A placeholder can’t do that job. It disappears as soon as someone types. It often has low contrast. Screen readers don’t always read it. So people can forget what the field was for.", points:["Says `for` must match the input’s `id`", "Says tapping the label focuses the field or checks the box", "Says screen readers (or voice control) use the label", "Says a placeholder disappears when typing and isn’t reliably read"]},
    {id:"t2u2-l5-x6", type:"match", q:"Sione is building a booking form for a community workshop. Match each piece of information with the best input type.", after:2, pairs:[
      ["Email address","type=\"email\"","The browser checks for an @, and many phones show an @ key."],
      ["Cell phone number","type=\"tel\"","Phones show a number keypad. Formats differ by country, so the browser doesn’t check it."],
      ["Number of tickets (1 to 6)","type=\"number\"","With `min=\"1\" max=\"6\"`, the browser checks the range."],
      ["Workshop date","type=\"date\"","A date picker, shown in the visitor’s own date format."],
      ["“I agree to the hall rules”","type=\"checkbox\"","A yes/no choice is a checkbox. Add `required` if it must be checked."]
    ]}
   ],
   apply:{intro:"Build a small form for something real, and check every label.", tasks:[
     {t:"A booking form (works on a phone, about 15 minutes)", how:[
       "In your scratch page, delete everything except the first line, and start a `<form>`.",
       "Add a labeled name field (`text`) and a labeled email field (`email`) with `required`.",
       "Add a group of two or three radio buttons for a choice, such as a time or a size, all with the same `name`.",
       "Add one checkbox, such as “Send me a reminder”, and a `<button>`.",
       "Tap every label in the Preview: each one should reach its own field. Press **Check** until no **HTML · line** messages appear."
     ], write:"Which label, if any, didn’t reach its field at first, and why?"}
   ], proof:"A form with labeled text and email fields, a working radio group, a checkbox and a button, where every label reaches its field."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Forms and buttons in HTML”", note:"Then try MDN’s challenge “Feedback form”."}
   ]
  },
  /* ===================== LESSON 11 · Checking your page ===================== */
  {id:"t2u2-l11", title:"Checking your page", minutes:65,
   hook:{q:"Your page looks perfect on your phone. Can its HTML still have mistakes?", options:["No: if it looks right, the HTML is right","Yes: browsers repair many mistakes without telling you","Only if the page uses images","Only if a link is broken"], answer:1, reveal:"**Yes.** Browsers repair mistakes by their own rules and show something, often something that looks fine. The mistakes are still in the code, and they can confuse screen readers, CSS and JavaScript later. This lesson shows the two kinds of checking every page needs: a validator for the rules, and a person for the meaning."},
   goals:[
     "Check a page with the W3C validator on a phone or a computer, and fix the first error first",
     "Read a validator message: its type, its words and its line number",
     "Run a short accessibility check that finds what a validator can’t"
   ],
   learn:[
    {h:"Validating your HTML", body:[
      {lead:"Browsers repair mistakes silently, so you need a tool that doesn’t."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. All three **Your turn** tasks **work on a phone** and need an internet connection. The keyboard check at the end needs a computer.",
      "In Lesson 3 you used a [[validator]] to check a page’s skeleton. Now you use it for the whole page. The best known is free: **the W3C Markup Validation Service** at [validator.w3.org](https://validator.w3.org/).",
      "It has three tabs. **Validate by URI** checks a page that is already online (URI is another word for a web address). **Validate by File Upload** checks a file from your device. **Validate by Direct Input** checks code that you paste. For Direct Input, paste the whole page, from the doctype to `</html>`.",
      "It catches the mistakes you can’t see:",
      {list:[
        "Wrongly nested or unclosed elements, and closing tags with no opening tag",
        "A missing `<title>`, or an `<img>` without an `alt` attribute",
        "The same `id` used twice",
        "Elements in places they can’t go, such as a `<ul>` directly inside another `<ul>`",
        "A heading level skipped going down, such as an `<h2>` followed by an `<h4>`",
        "Misspelled element or attribute names, and wrong values such as `lang=\"english\"`"
      ]},
      {tip:"Fix the **first** error first, then check again. One mistake, such as an unclosed tag, can cause a chain of later messages that disappear once it’s fixed. MDN’s “Debugging HTML” page shows this."}
    ]},
    {h:"Reading a message", body:[
      "Each message has three parts. A **type**: **Error** means the code breaks a rule, while **Warning** and **Info** are advice. Then the **words** of the message, which name the problem. Then **where**: the line number and a short piece of your code, with the problem highlighted.",
      "Messages use the standard’s own words, so they can sound technical. Here is a real message type, for a page where an `<h4>` comes straight after an `<h2>`:",
      {ex:"Error: The heading “Chocolate cake” (with computed level 4) follows the heading “Desserts” (with computed level 2), skipping 1 heading level.", label:"A validator message", mono:true},
      {ol:[
        "**Error**: it breaks a rule, so fix it.",
        "“Computed level” is the level the validator worked out: here, 4 for the `<h4>` and 2 for the `<h2>`.",
        "“Skipping 1 heading level” means level 3 is missing between them.",
        "The fix: make “Chocolate cake” an `<h3>`. The line number in the message tells you where it is."
      ]},
      {h:"Your turn 1 · works on a phone, needs internet · about 10 minutes"},
      "This page has three mistakes on purpose. You will find them with the validator.",
      {code:'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Recipe book</title>\n</head>\n<body>\n<h1>Recipe book</h1>\n<h2>Desserts</h2>\n<h4>Chocolate cake</h4>\n<p>Our <strong>favorite cake.</p>\n<img src="cake.jpg">\n</body>\n</html>', lang:"html", label:"Broken on purpose", weblab:"wl-first-page"},
      {ol:[
        "Open your scratch page, **Your first page**, and delete **everything**, including the first line, so that the page starts with the doctype. Type the page above, or tap **Copy** on the box and paste it.",
        "Select all the code in the editor and copy it. Open [validator.w3.org](https://validator.w3.org/), choose **Validate by Direct Input**, paste, and press **Check**.",
        "Read the list of errors. One is the heading message above. Others are about `strong` (it is opened but never closed) and about the `img` (it has no `alt` attribute). There may be more than three messages, because one mistake can cause others.",
        "Write down the line number of each error before you look at the next card."
      ]},
      {lab:"wl-first-page", t:"Open your scratch page: Your first page (works on a phone)"}
    ]},
    {h:"Fix, then check again", body:[
      "Here is what was wrong, line by line:",
      {table:[
        ["Line","Mistake","Fix"],
        ["11","`<h4>` straight after an `<h2>`: level 3 is skipped","`<h3>Chocolate cake</h3>`"],
        ["12","`<strong>` is never closed, so the bold continues","`<p>Our <strong>favorite</strong> cake.</p>`"],
        ["13","`<img>` has no `alt` attribute","`<img src=\"cake.jpg\" alt=\"A slice of chocolate cake\">`"]
      ]},
      {h:"Your turn 2 · works on a phone, needs internet · about 8 minutes"},
      {ol:[
        "In the Lab, fix the **first** error only. Copy the page again, paste it into the validator (the box still holds your old code: select it all and paste over it) and press **Check**.",
        "Notice that the list got shorter, perhaps by more than one message.",
        "Fix the next error, and check again. Repeat until the validator reports no errors.",
        "Look at the Preview: now only **favorite** is bold, and the alt words **A slice of chocolate cake** appear where the photo would be."
      ]}
    ]},
    {h:"What a validator can’t check", body:[
      "A validator checks the rules, not the sense. It can tell that an image has an `alt` attribute. It can’t tell that `alt=\"photo\"` is useless, that link text says “click here”, or that your headings don’t describe their sections. So after validating, spend five minutes on these checks:",
      {ol:[
        "**Title and language:** a specific `<title>` and the right `lang`.",
        "**Headings:** one `<h1>`, levels in order, and the headings alone work as a table of contents.",
        "**Images:** every `<img>` has alt; decorative ones have `alt=\"\"`; the rest say what matters.",
        "**Links:** every link’s text makes sense on its own.",
        "**Forms:** every control has a connected `<label>`. Tap each label and check that it reaches its field.",
        "**Keyboard (on a computer):** press [[kbd:Tab]] again and again. Can you reach every link and field, in a sensible order, and always see where you are?",
        "**Zoom:** zoom to 200%. Can you still read and use everything?"
      ]},
      "Free automated checkers help too, such as WAVE (from WebAIM) and the Lighthouse panel in Chrome’s developer tools. They can’t judge meaning either, so they find only some of the problems. The checklist above, done by a person, finds what they miss.",
      {h:"Your turn 3 · works on a phone, needs internet · about 8 minutes"},
      {ol:[
        "In your fixed recipe page, change the alt to `alt=\"photo\"`. Before `</body>`, add `<p><a href=\"cakes.html\">Click here</a> for more cakes.</p>`.",
        "Validate the page again. It should still report **no errors**: both changes break no rule.",
        "Now do checks 3 and 4 from the list above. Both fail: the alt says nothing about the cake, and the link text says nothing about where it goes.",
        "Fix them: put back a real alt, and change the line to `<p>See <a href=\"cakes.html\">more cake recipes</a>.</p>`. Validate once more: still no errors, and now the page passes the human checks too."
      ]},
      {key:"Valid HTML is the starting point, not the finish. Correct elements plus a few human checks make a page work for far more people."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If it looks right, the HTML is right.”** Browsers hide their repairs. Only a validator shows the mistakes.",
        "**“Fourteen errors means fourteen mistakes.”** One early mistake often causes many messages. Fix the first one and check again.",
        "**“No errors means the page is accessible.”** The validator can’t judge alt text, link text or whether headings make sense.",
        "**“Warnings must all be fixed.”** Read them, but only errors break the rules."
      ]}
    ]}
   ],
   try:[
    {id:"t2u2-l5-x8", type:"order", q:"Put Priya’s steps for checking her finished page in a sensible order.", after:0, items:[
      {t:"Copy the whole document, from `<!doctype html>` to `</html>`", why:"The validator needs the complete page to check things like the title and doctype."},
      {t:"Paste it into **Validate by Direct Input** and press **Check**", why:"Direct Input works on any device without publishing the page."},
      {t:"Fix the first error in the list", why:"The first error can cause several later messages, so start at the top."},
      {t:"Check again, and repeat until there are no errors", why:"Checking again shows which messages disappeared with each fix."},
      {t:"Do the human checks: headings, alt text, link text, labels, keyboard", why:"Last, because the validator can’t judge meaning. These find what it misses."}
    ]},
    {id:"t2u2-l11-x1", type:"mcq", q:"The validator shows: “Error: The heading “Prices” (with computed level 5) follows the heading “Services” (with computed level 3), skipping 1 heading level.” How should Dmitri fix it?", after:1, options:[
      {t:"Make “Prices” an `<h4>`", ok:true, why:"After an `<h3>`, the next level down is `<h4>`. The message says one level (level 4) was skipped between them."},
      {t:"Make “Services” an `<h5>`", why:"That would hide the problem higher up: “Services” would then skip levels after the heading above it."},
      {t:"Delete the heading “Prices”", why:"The heading is useful. Only its level is wrong."},
      {t:"Ignore it, because it’s only a warning", why:"The message says **Error**, so it breaks a rule. Warnings and Info notes are advice."}
    ]},
    {id:"t2u2-l5-x7", type:"mcq", q:"Kenji’s page passes the W3C validator with no errors. His friend says, “Great, so it’s accessible.” What’s the most accurate reply?", after:3, options:[
      {t:"Not necessarily: valid isn’t the same as accessible", ok:true, why:"The validator checks that the HTML follows the rules, not whether alt text, link text or headings make sense. Valid code is a good foundation, but `alt=\"image\"` and “click here” are perfectly valid. Human checks are still needed."},
      {t:"Yes: valid HTML is accessible by definition", why:"Validity is about the code’s rules. Meaningless alt text or a confusing heading text can be valid."},
      {t:"No: the validator only checks spelling", why:"It checks much more than spelling: nesting, required elements and attributes, duplicate ids and where elements may go."},
      {t:"It depends on the browser the friend uses", why:"Problems like vague link text affect people in every browser. It’s about the content, not the browser."}
    ]}
   ],
   apply:{intro:"Check a page you built in this unit, with the validator and with your own eyes.", tasks:[
     {t:"Validate a page of your own (works on a phone, needs internet, about 15 minutes)", how:[
       "Take one page you made in this unit, for example your booking form or your page with regions. Make sure it has the full skeleton from Lesson 3.",
       "Paste it into **Validate by Direct Input** and press **Check**.",
       "Fix the first error, check again, and repeat until it reports no errors. Read any warnings."
     ], write:"Which errors did the validator find, and what caused them?"},
     {t:"Five-minute accessibility check", how:{
       win:["Read only your headings, top to bottom: do they make sense as a table of contents?","Read only your link texts: does each make sense alone?","Save the page as a file and open it in your browser. Press [[kbd:Tab]] again and again from the top: can you reach every link and field, and see where you are?","Press [[kbd:Ctrl]] + [[kbd:+]] until the browser shows 200%: is everything still readable?"],
       mac:["Read only your headings, then only your link texts: do they make sense alone?","Open the page in your browser and press [[kbd:Tab]] again and again: can you reach every link and field? (In Safari, links are skipped unless you turn on **Settings → Advanced → Press Tab to highlight each item on a webpage**, or use [[kbd:Option]] + [[kbd:Tab]].)","Press [[kbd:Cmd]] + [[kbd:+]] until the browser shows 200%: is everything still readable?"],
       chromeos:["Read only your headings, then only your link texts: do they make sense alone?","Open the page in Chrome and press [[kbd:Tab]] again and again: can you reach every link and field, and see where you are?","Press [[kbd:Ctrl]] + [[kbd:+]] until Chrome shows 200%: is everything still readable?"],
       phone:["Read only your headings, then only your link texts: do they make sense alone?","In the Web Lab Preview, tap each form label and check that it reaches its field.","The keyboard and zoom checks need a page opened in a browser of its own. Do them on a computer, or after you publish a page in Unit 5."]
     }, write:"What did your check find, and what did you change?"}
   ], proof:"A page of your own with a “no errors” result from the W3C validator, and notes from your five-minute check."},
   read:[
     {book:"mdn", where:"Structuring content with HTML → “Debugging HTML”"}
   ]
  }
  ],
  checkpoint:["t2u2-q02","t2u2-q05","t2u2-q12","t2u2-q15","t2u2-q20","t2u2-q23","t2u2-q28","t2u2-q31","t2u2-q37","t2u2-q40","t2u2-q43","t2u2-q44"],
  cpBank:[
    {id:"t2u2-cp01", lesson:"t2u2-l6", level:1, q:"Lena leaves a note in her page’s HTML: `<!-- Wi-Fi password: tulip22 -->`. Once the page is online, who can read it?", options:[{t:"Nobody, because the browser skips comments", why:"The browser skips comments when it draws the page, but they are still in the file it receives. Anyone can read them in the source."}, {t:"Anyone who views the page’s source", ok:true, why:"Comments are hidden from the page but not private. Every visitor downloads the file, and view source shows them."}, {t:"Only Lena, because she wrote it in her editor", why:"Once published, the whole file goes to every visitor’s browser. This includes the comments."}, {t:"Only people who know the site’s password", why:"View source needs no password. Never put passwords, keys or private notes in a comment."}]},
    {id:"t2u2-cp02", lesson:"t2u2-l6", level:2, q:"Kofi writes `<div class=\"note\" />` and then three paragraphs. What does the browser do with that slash?", options:[{t:"Treats it as an empty div, closed before the paragraphs start", why:"That would be true in XHTML, an older, stricter way of writing HTML, but not in HTML. In HTML the slash doesn’t close an element that isn’t void."}, {t:"Shows the slash as text on the page", why:"The slash is inside the tag, so it is never shown. The browser simply ignores it."}, {t:"Ignores it, so the paragraphs end up inside the div", ok:true, why:"The slash is only allowed (and ignored) on void elements. `<div />` is treated as an opening `<div>`, and what follows goes inside it."}, {t:"Refuses to show the page until it is fixed", why:"Browsers never refuse to show a page. They repair mistakes by rules, often not the way you meant."}]},
    {id:"t2u2-cp03", lesson:"t2u2-l10", level:3, q:"Chris wants his top-10 list to count up as normal, so he writes `<ol reversed=\"no\">` with ten items. What do visitors see?", options:[{t:"The list counts up, because the value is `no`", why:"Boolean attributes ignore their value. Being present means on, just as `checked=\"false\"` still checks a checkbox."}, {t:"The browser hides the list because the value is wrong", why:"An odd attribute value never hides an element. The list shows, counting down."}, {t:"The numbers change to bullet points", why:"Bullets come from `<ul>`. An `<ol>` keeps its numbers; `reversed` only changes their direction."}, {t:"The list counts down from 10 to 1", ok:true, why:"`reversed` is a boolean attribute: if it is present, it is on, whatever its value. To count up, remove it."}]},
    {id:"t2u2-cp04", lesson:"t2u2-l2", level:2, q:"Ama’s page is in English, but one sentence quotes a proverb in Swahili. What should she add so screen readers pronounce the proverb correctly?", options:[{t:"`lang=\"sw\"` on the `<html>` element", why:"That tells software the whole page is in Swahili, so all the English text would be read with the wrong pronunciation."}, {t:"An HTML comment saying the proverb is in Swahili", why:"Browsers and screen readers skip comments. Only a `lang` attribute tells them the language."}, {t:"`lang=\"sw\"` on an element around just the proverb", ok:true, why:"Mark a phrase in another language with its own `lang`, for example `<span lang=\"sw\">`. The rest of the page stays English."}, {t:"Nothing, because screen readers detect each language", why:"Screen readers rely on the language the code declares. Without `lang`, the proverb is read with English pronunciation."}]},
    {id:"t2u2-cp05", lesson:"t2u2-l2", level:3, q:"Tomás put `<h1>Spring fair</h1>` inside the `<head>` by mistake. The heading still shows on the page. Why does it still matter?", options:[{t:"The browser silently moved it, changing his structure", ok:true, why:"Visible content can’t stay in the head, so the browser ends the head early and moves the heading into the body. The page is no longer what he wrote, and a validator reports it."}, {t:"It doesn’t matter, because headings are allowed in the head", why:"Nothing in the head is shown. The heading only appears because the browser moved it into the body."}, {t:"The heading will disappear on phones", why:"The repair works the same on every device. The problem is hidden structure, not missing text."}, {t:"The whole page will switch to quirks mode", why:"Quirks mode comes from a missing doctype, not from a heading in the wrong place."}]},
    {id:"t2u2-cp06", lesson:"t2u2-l2", level:2, q:"The page `events/quiz.html` has `<link rel=\"stylesheet\" href=\"style.css\">`, but `style.css` is at the top of the site. The quiz page shows only default styles. What’s the fix?", options:[{t:"`href=\"events/style.css\"`", why:"From inside `events/`, this asks for `events/events/style.css`. The path must go up, not down."}, {t:"`href=\"../style.css\"`", ok:true, why:"Stylesheet paths work like links: they start from the page’s own folder. `../` goes up from `events/` to where `style.css` is."}, {t:"`rel=\"style\"` instead of `rel=\"stylesheet\"`", why:"`rel=\"stylesheet\"` is already right. The browser found no file because the path is wrong."}, {t:"Moving the `<link>` line into the `<body>`", why:"Stylesheet links belong in the head. Moving the line wouldn’t change where the browser looks for the file."}]},
    {id:"t2u2-cp07", lesson:"t2u2-l7", level:1, q:"Mira writes “I asked for green tea, not black.” She wants to mark the stress on “green”, the way she would say it aloud. Which element fits?", options:[{t:"`<em>`", ok:true, why:"`<em>` is stress emphasis: the words you would stress when speaking, which can change the meaning."}, {t:"`<strong>`", why:"`<strong>` means seriousness or urgency, such as a warning. This is spoken stress, not importance."}, {t:"`<b>`", why:"`<b>` draws attention without extra meaning, like a keyword. It doesn’t mark spoken stress."}, {t:"`<i>`", why:"`<i>` is for text in a different voice, such as a foreign phrase or a scientific name."}]},
    {id:"t2u2-cp08", lesson:"t2u2-l7", level:2, q:"Kemi’s quiz night is on 4 May 2026. She wrote the date as “04/05”, which some readers take as 5 April. Which markup lets calendars and search engines read it correctly?", options:[{t:"`<abbr>04/05</abbr>`", why:"`<abbr>` marks an abbreviation. It gives software no date it can read."}, {t:"`<strong>04/05</strong>`", why:"Marking it as important doesn’t say which date it is. It stays ambiguous."}, {t:"`<cite>4 May</cite>`", why:"`<cite>` holds the title of a work, such as a book or a film, not a date."}, {t:"`<time datetime=\"2026-05-04\">4 May</time>`", ok:true, why:"`<time>` with a machine-readable `datetime` lets software read the date without guessing. “4 May” is also clearer for people."}]},
    {id:"t2u2-cp09", lesson:"t2u2-l4", level:1, q:"A UK bakery’s number is 020 7946 0555. Which link lets phones call it from any country?", options:[{t:"`href=\"tel:020 7946 0555\"`", why:"Without `+` and the country code, it fails from other countries. Write the number with `+`, the country code and no spaces."}, {t:"`href=\"+442079460555\"`", why:"Without `tel:`, this is a relative path: the browser looks for a file with that name on the site."}, {t:"`href=\"tel:+442079460555\"`", ok:true, why:"`tel:` makes phones offer to call. International format, with `+`, the country code and no spaces, works from anywhere."}, {t:"`href=\"phone:+442079460555\"`", why:"The scheme is `tel:`, not `phone:`. Phones won’t treat this as a number to call."}]},
    {id:"t2u2-cp10", lesson:"t2u2-l8", level:2, q:"Pedro’s 6000-pixel camera photo has `width=\"600\" height=\"400\"`. It looks small on the page, but the page loads slowly on phones. Why?", options:[{t:"The full-size file still downloads; he should resize the photo first", ok:true, why:"`width` and `height` reserve space; they don’t shrink the file. Resizing in a photo app can turn megabytes into a few hundred kilobytes."}, {t:"`width` and `height` make the browser download the photo twice", why:"The file downloads once, but at full size. The attributes only reserve a space of the right shape."}, {t:"He should delete `width` and `height` to make it faster", why:"Those attributes are useful: they prevent layout shift. The slow part is the huge file."}, {t:"He should save it as PNG, which is always smaller", why:"PNG is lossless and usually larger for photos. Resizing is the fix, and JPEG suits photos."}]},
    {id:"t2u2-cp11", lesson:"t2u2-l8", level:3, q:"Amira finds a CC BY photo on another club’s site. She plans `<img src=\"https://other-club.example/lake.jpg\">` with a credit underneath. What should she do instead?", options:[{t:"Nothing, because the credit makes hotlinking fine", why:"The credit meets the license, but hotlinking still uses their bandwidth, and the picture can change or vanish."}, {t:"Serve her own copy, with the credit, as the license allows", ok:true, why:"Pointing `src` at someone else’s site is hotlinking: it uses their bandwidth, and they can change or remove the image at any time."}, {t:"Drop the credit, because linking to it isn’t copying the file", why:"CC BY requires credit however the image is shown. And hotlinking has problems of its own."}, {t:"Take a screenshot of the photo and upload that", why:"A screenshot is still their photo, at lower quality. Download the original, as the license allows, and credit it."}]},
    {id:"t2u2-cp12", lesson:"t2u2-l10", level:3, q:"Pablo’s page has a contact form and a newsletter form. Both email boxes use `id=\"email\"`, each with `<label for=\"email\">`. Tapping the second label puts the cursor in the first box. What’s the fix?", options:[{t:"Change the second box to `type=\"text\"`", why:"The type doesn’t decide which box a label reaches. The repeated `id` does."}, {t:"Put the second label after its input", why:"Position doesn’t matter for a `for` label. It still points to the first element with that `id`."}, {t:"Give the two inputs different `name` values, keeping the `id`s", why:"`name` is what the value is sent under. Labels connect through `id`, so the duplicate `id` is the problem."}, {t:"Give each input its own `id` and match each label’s `for`", ok:true, why:"An `id` must be unique on its page. With two the same, both labels reach the first box. A validator also reports the duplicate."}]}
  ],
  codex:[
   {id:"html-elements", title:"HTML elements, tags and attributes", aka:["element","tag","attribute","void element","nesting","character reference","HTML entity","comment","whitespace"], tags:["html","basics"],
    summary:"An element is an opening tag, content and a closing tag; attributes add information; elements nest like boxes; a few special characters need references.",
    levels:{
     starter:[
      "HTML labels the parts of your content so browsers, search engines and screen readers know what each part is. Each labeled part is an **element**.",
      {code:'<a href="menu.html">Our menu</a>', lang:"html"},
      {list:["`<a href=\"menu.html\">` is the **opening tag**. `href=\"menu.html\"` is an **attribute**: extra information, written as name=\"value\".","“Our menu” is the **content**.","`</a>` is the **closing tag**, with a slash.","All of it together is the **element**."]},
      "Elements go inside other elements (nesting), like boxes inside boxes. Close them in reverse order: last opened, first closed.",
      {key:"Tags are the markers; the element is the whole thing."},
      "A real page is many elements nested together: the body holds everything you see, a list holds its items, a paragraph can hold a link. There are many elements, but a couple of dozen cover most pages, and MDN’s element reference lists them all."
     ],
     builder:[
      "**Void elements** can’t have content, so they have no closing tag: `<br>`, `<img>`, `<input>`, `<meta>`, `<link>`, `<hr>`. Writing `<br />` is allowed but the slash does nothing; on non-void elements such as `<div />` it is ignored, and the element stays open.",
      "**Attributes:** always quote values. An unquoted value ends at the first space, so `alt=Our stall` becomes `alt=\"Our\"` plus junk. Single or double quotes both work; be consistent. **Boolean attributes** (`required`, `checked`, `disabled`, `reversed`) are on when present, whatever their value: `checked=\"false\"` is still checked.",
      "**Whitespace:** runs of spaces, tabs and line breaks collapse to a single space when shown (except inside `<pre>`). Indent for readability; use elements for structure.",
      "**Comments:** `<!-- … -->`. Hidden on the page, visible in the source, so never put secrets in them.",
      {table:[["Character","Reference"],["<","`&lt;`"],[">","`&gt;`"],["&","`&amp;`"],["\" (in a double-quoted attribute)","`&quot;`"],["' (in a single-quoted attribute)","`&apos;`"]]},
      "With UTF-8 declared, type accented letters, other scripts and emoji directly.",
      "Some attributes work on any element. `id` gives one element a unique name (for `#` links and scripts); `class` gives a group name for styling (Unit 3); `lang` sets the language; `hidden` hides an element. `title` adds a tooltip, but it only appears on mouse hover, so never put important information in it.",
      "Indent nested elements by two spaces per level. Most code editors indent and close tags for you, which prevents most nesting mistakes."
     ],
     pro:[
      "Browsers never reject a page. The WHATWG HTML standard defines exact error-recovery rules, so every browser builds the same tree (the DOM) from the same broken markup. Some repairs are harmless; others surprise you:",
      {list:["An unclosed formatting element such as `<strong>` is closed at the end of its paragraph and then **reopened** in following blocks, so bold spreads.","A block element such as `<ul>` or `<div>` inside a `<p>` closes the paragraph first; the stray `</p>` then creates an empty paragraph.","A missing closing quote in an attribute swallows everything up to the next matching quote; if there isn’t one, the rest of the file can vanish.","`<` followed by a letter starts a tag, so `a<b` in text becomes a broken `<b` element. `5<6` survives, because a digit can’t start a tag; use `&lt;` anyway."]},
      "Element and attribute names are case-insensitive in HTML (lowercase by convention); attribute **values** may be case-sensitive (file names in `src`, `id` values).",
      "Some end tags are optional by the standard (for example `</li>`, `</p>`, and the html, head and body tags). Writing them is still the clearer habit, and it keeps validators and colleagues happy.",
      "Inspect the repaired tree in the browser’s developer tools (Elements or Inspector), not with View Source, which shows the file as sent. See {{browser-devtools}} and {{view-source}} in Unit 1.",
      "Keep two layers apart: the HTML **source** (the text you write and the server sends) and the **DOM** (the tree of elements the browser builds from it). CSS and JavaScript work on the DOM, so a silent repair, such as a reopened `<strong>`, can change which elements your styles and scripts find."
     ]
    },
    related:["html-document-structure","html-validation","headings-paragraphs"],
    read:[{book:"mdn", where:"Structuring content with HTML → “Basic HTML syntax”"}],
    sources:[{t:"MDN: Basic HTML syntax", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax"},{t:"MDN: Debugging HTML", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Debugging_HTML"}], checked:"2026-11"},

   {id:"html-document-structure", title:"The HTML page skeleton", aka:["doctype","html lang","head","body","meta charset","viewport meta","title element","boilerplate"], tags:["html","basics"],
    summary:"Every page needs a doctype, an html element with lang, a head (charset, viewport, title) and a body; each line prevents a specific problem.",
    levels:{
     starter:[
      "Every web page starts from the same skeleton:",
      {code:'<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport"\n      content="width=device-width, initial-scale=1">\n    <title>Page name</title>\n  </head>\n  <body>\n    …what people see…\n  </body>\n</html>', lang:"html"},
      "The **head** holds information about the page (not shown in it). The **body** holds everything people see. Change `lang` to your page’s language and write a specific title, because the title appears on the tab, in bookmarks and in search results.",
      {list:["`<!doctype html>`: use modern rules.","`lang`: the language of the text.","`charset`: how to read the letters.","`viewport`: lay out at phone width on phones.","`<title>`: the page’s name on tabs and in search results."]},
      "Save the skeleton as a template and start every new page from it."
     ],
     builder:[
      {table:[["Line","Why it’s there","Without it"],["`<!doctype html>`","Standards mode","Quirks mode: old, inconsistent layout"],["`lang`","Pronunciation, translation, search","Screen readers may use the wrong voice"],["`<meta charset>`","Bytes read as the right letters","Accents can become junk such as “cafÃ©”"],["Viewport `<meta>`","Phone-width layout","Phones lay out about 980 px wide and shrink it"],["`<title>`","The page’s name","Tab shows the file name; validation fails"]]},
      "Head contents: `<meta>`, `<title>`, `<link>` (stylesheets, icons), `<script>` (with `defer`). Body contents: headings, text, links, images, tables, forms, landmarks.",
      {code:'<link rel="stylesheet" href="style.css">\n<script src="app.js" defer><\/script>', lang:"html"},
      "`<script>` always needs its closing tag. `defer` runs the script after the page has been read.",
      {warn:"Don’t add `user-scalable=no` or `maximum-scale=1` to the viewport: they block zooming that people with low vision need."},
      "Order inside the head: the charset first, then viewport and title, then stylesheets and scripts. Only the charset’s position really matters (it must come early), but a consistent order makes pages easy to compare.","The `<title>` and the `<h1>` do different jobs: the title names the page from outside (tabs, bookmarks, search results), and the `<h1>` is the main heading inside it. They’re often similar; the title usually adds the site’s name."
     ],
     pro:[
      "The doctype only selects a rendering mode. `document.compatMode` returns `CSS1Compat` (standards) or `BackCompat` (quirks). Put it first; only whitespace and comments may come before it.",
      "The html, head and body tags are optional in the standard: the parser creates those elements anyway. Keep the `<html>` start tag so it can carry `lang`. If visible content appears in the head, the parser closes the head and moves it into the body.",
      "The character-encoding declaration must be complete within the first 1024 bytes of the file, so put `<meta charset=\"utf-8\">` first in the head. HTTP headers from the server can also declare an encoding; the meta element is your safety net when a file is opened locally or a server says nothing.",
      "`lang` takes a BCP 47 language tag: a language subtag, optionally followed by a script or region (`zh-Hant`, `pt-BR`). Set it on parts in another language too (`<span lang=\"fr\">`). Relevant WCAG 2.2 criteria: 3.1.1 Language of Page, 3.1.2 Language of Parts, 2.4.2 Page Titled.",
      "Mobile browsers without a viewport meta use a virtual layout width (commonly 980 px) and scale down; media queries written for small screens then never apply. `initial-scale=1` is common but, per MDN, usually unnecessary; `width=device-width` is the essential part.",
      "A site’s home page is usually called `index.html`: when an address ends in a folder, most web servers send that folder’s index.html (see Unit 1)."
     ]
    },
    related:["html-elements","html-validation","how-a-page-loads"],
    read:[{book:"mdn", where:"Structuring content with HTML → “What’s in the head? Web page metadata”"}],
    sources:[{t:"MDN: What’s in the head? Web page metadata", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Webpage_metadata"},{t:"MDN: Viewport meta element", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Viewport_meta_element"},{t:"MDN: Quirks mode and standards mode", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Quirks_mode_and_standards_mode"}], checked:"2026-11"},

   {id:"headings-paragraphs", title:"Headings, paragraphs and text meaning", aka:["h1","h2","heading levels","p","br","em","strong","i","b","blockquote","semantic text"], tags:["html","accessibility"],
    summary:"Headings h1–h6 build the page outline; p, br and hr structure text; em, strong, i, b and quotation elements carry meaning as well as looks.",
    levels:{
     starter:[
      "Headings are the page’s table of contents. `<h1>` is the main heading (one per page), `<h2>` headings are the main sections, `<h3>` headings divide those, and so on to `<h6>`.",
      "Choose the level by **position in the outline**, never by size: CSS can make any heading any size. Text that only looks like a heading (big, bold) isn’t one to a screen reader or a search engine.",
      {list:["`<p>`: a paragraph.","`<br>`: a line break inside text, such as an address.","`<em>`: the words you’d stress when speaking.","`<strong>`: words that are important, serious or urgent."]},
      {key:"Pick elements for meaning; looks come later from CSS."},
      "Why it matters: screen reader users can list the headings and jump between them, search engines treat headings as clues to the topic, and many readers skim headings before deciding what to read."
     ],
     builder:[
      {list:["**Don’t skip levels going down** (h2 → h4). Going back up is fine.","**One `<h1>`** per page is MDN’s recommendation.","**Don’t fake structure:** no `<br><br>` between paragraphs, no empty `<p>` for spacing.","`<hr>` is a thematic break (a change of topic), not a plain line."]},
      {table:[["Element","Use for"],["`<em>`","Stress emphasis that changes meaning"],["`<strong>`","Importance, seriousness, urgency"],["`<i>`","A different voice: foreign phrases, scientific names, technical terms"],["`<b>`","Attention without importance: keywords, product names"],["`<blockquote>`","A long, block quotation"],["`<q>`","A short inline quotation (quotes added)"],["`<cite>`","The title of a work"],["`<abbr>`","An abbreviation (expand it in text first)"],["`<time datetime>`","A machine-readable date or time"]]},
      "Add `lang` to foreign phrases: `<i lang=\"fr\">joie de vivre</i>`. Avoid `<u>` for decoration: people expect underlined text to be a link.",
      {code:'<h1>Hilltown Garden</h1>\n<h2>Volunteer days</h2>\n<h3>Spring</h3>\n<h3>Autumn</h3>\n<h2>Allotment plots</h2>', lang:"html"},
      "The outline test: read only the headings, top to bottom. If they work as a table of contents, the structure is right.",
      "Keep paragraphs short on the web: one idea per paragraph. People read on small screens, and short paragraphs with clear headings are easier to scan.",
      "Write headings that describe what follows (WCAG 2.2 2.4.6 asks for this): “Opening hours” tells people more than “Information”. Keep them short, put the key word first, and make each one different from its neighbors. A heading starts a section, so it should have content under it; a bold line on its own that introduces nothing is just emphasized text."
     ],
     pro:[
      "Screen readers expose headings as a navigable list and usually offer a single key to move to the next heading (H in the common Windows screen readers). That makes heading structure one of the most important accessibility features of a long page.",
      "WCAG 2.2 links: 1.3.1 Info and Relationships (structure shown visually must exist in the markup), 2.4.6 Headings and Labels (headings describe their topic), and the AAA criterion 2.4.10 Section Headings. The W3C validator reports a skipped level going down as an error. WCAG doesn’t count a skipped level as a failure on its own. Either way, the rules are strong guidance from the W3C’s accessibility tutorials and MDN.",
      "The HTML standard once described an “outline algorithm” based on nested `<section>` elements that would re-level headings automatically. Browsers and screen readers never implemented it and it was removed from the standard, so a `<h1>` inside a `<section>` is still a level-1 heading. Use explicit levels.",
      "MDN notes that `<em>` and `<strong>` can be configured to be spoken differently by screen readers; in practice many users don’t have that switched on, so emphasis must never be the only signal for critical information. `<mark>` highlights text relevant in the current context, such as search matches.",
      "Default styles (`<h1>` size, `<blockquote>` indent, `<cite>` italics) come from the browser’s built-in stylesheet and can all be changed with CSS."
     ]
    },
    related:["html-lists","semantic-html","html-accessibility","styles-headings"],
    read:[{book:"mdn", where:"Structuring content with HTML → “Headings and paragraphs”, “Emphasis and importance”, “Advanced text features”"}],
    sources:[{t:"MDN: Headings and paragraphs", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs"},{t:"MDN: Emphasis and importance", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Emphasis_and_importance"},{t:"MDN: Advanced text features", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Advanced_text_features"}], checked:"2026-11"},

   {id:"html-lists", title:"HTML lists", aka:["ul","ol","li","nested list","description list","dl","dt","dd"], tags:["html"],
    summary:"Use ul when order doesn’t matter, ol when it does, li for each item, nested lists inside an li, and dl for terms with descriptions.",
    levels:{
     starter:[
      "When content is a set of items, mark it up as a list. Screen readers then announce “list, 4 items”, which helps people know what’s coming.",
      {list:["`<ul>`: an unordered list, where order doesn’t matter (ingredients, features).","`<ol>`: an ordered list, where order matters (steps, directions, rankings).","`<li>`: each item, inside either kind."]},
      {code:'<ul>\n  <li>Flour</li>\n  <li>Lemons</li>\n</ul>', lang:"html"},
      "Don’t type bullet symbols or numbers yourself: the browser adds them, and keeps numbers right when items move.",
      "Bullets and numbers are only the default look. CSS can change them (other symbols, letters, no markers at all) without changing what the list means.",
      {key:"Order matters? `<ol>`. Order doesn’t matter? `<ul>`."}
     ],
     builder:[
      "A list’s only children are `<li>` elements, so a sub-list goes **inside** the item it belongs to, after that item’s text:",
      {code:'<ol>\n  <li>Add the eggs\n    <ul>\n      <li>One at a time</li>\n    </ul>\n  </li>\n</ol>', lang:"html"},
      "Useful `<ol>` attributes: `start=\"4\"` begins numbering at 4; `reversed` counts down; `type=\"a\"` or `type=\"i\"` uses letters or Roman numerals (where the numbering style is part of the meaning, as in legal documents; otherwise use CSS).",
      "Description lists pair terms with descriptions: `<dl>` wraps the list, `<dt>` holds a term, `<dd>` its description. A term can have several descriptions. Good for glossaries, FAQs and specification sheets.",
      {code:'<dl>\n  <dt>Sourdough</dt>\n  <dd>Bread raised with a fermented starter.</dd>\n</dl>', lang:"html"},
      "Don’t use a list just to indent text, and never put an `<li>` outside a list: both create structure that isn’t really there.",
      "Each item can hold more than text: links, images, even paragraphs. A list of events, for example, might have a link and a date inside each `<li>`. Screen readers still announce the number of items, so the reader knows how long the list is before starting.",
      "Keep items parallel: each one the same kind of thing, written the same way. “Flour, eggs, bake for 40 minutes” mixes ingredients with a step, which is a sign the content is really two lists (ingredients in a `<ul>`, steps in an `<ol>`).",
      "Choose by meaning, not looks. A ranking stays an `<ol>` even if your design hides the numbers, and a set of tags stays a `<ul>` even if CSS lays the items out in a row."
     ],
     pro:[
      "Navigation menus are commonly marked up as a `<ul>` of links inside `<nav>`, so screen readers announce how many items the menu has. It’s a convention, not a requirement: links directly inside `<nav>` are valid.",
      "Removing list bullets with CSS (`list-style: none`) can make Safari with VoiceOver stop announcing the element as a list. If list semantics matter there, a common fix is adding `role=\"list\"` to the `<ul>`. This is a known browser behavior rather than part of the standard; test with real assistive technology when it matters.",
      "A `<ul>` or `<ol>` placed directly inside another list (rather than inside an `<li>`) is invalid; the validator reports it, and the browser keeps it where you wrote it, so screen readers may count items wrongly.",
      "`<li>` has a `value` attribute inside `<ol>` to set that item’s number, and numbering continues from it.",
      "Screen readers announce a list’s length and, for nested lists, its level (“list, 3 items”, “level 2”), so correct nesting tells listeners exactly where they are.","`start` also lets a numbered list carry on after an interruption, such as a photo between steps 3 and 4: the second list gets `start=\"4\"`.",
      "`<menu>` is a semantic alternative to `<ul>` for a toolbar of commands (buttons that act on the page); browsers display and expose it like a `<ul>`. For site navigation, `<nav>` with a `<ul>` remains the usual pattern."
     ]
    },
    related:["headings-paragraphs","semantic-html"],
    read:[{book:"mdn", where:"Structuring content with HTML → “Lists”"}],
    sources:[{t:"MDN: Lists", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Lists"}], checked:"2026-11"},

   {id:"html-links", title:"Links and URLs in HTML", aka:["a element","anchor","href","relative URL","absolute URL","fragment","mailto","tel","target _blank","link text"], tags:["html","accessibility","web"],
    summary:"The a element with href makes a link; addresses can be absolute, relative, fragments, mailto: or tel:; link text must make sense on its own.",
    levels:{
     starter:[
      {code:'<a href="menu.html">See our full menu</a>', lang:"html"},
      "`<a>` makes a link; `href` says where it goes; the words inside are the link text people tap and hear.",
      {list:["`https://…`: a full address on any site.","`menu.html`: a page in the same folder.","`#hours`: a spot on the same page (an element with `id=\"hours\"`).","`mailto:` and `tel:`: start an email or a call."]},
      "Write link text that makes sense on its own, such as “See our full menu”, never “click here”: many people scan or list links out of context.",
      "Links between pages of your own site usually use short relative addresses such as `about.html`; links to other sites use the full address starting `https://`. If a link opens a file, say so: “Menu (PDF)”."
     ],
     builder:[
      {table:[["href","Meaning"],["`events/quiz.html`","Down into a folder"],["`../index.html`","Up one folder"],["`/about.html`","From the site’s root (on a web server only)"],["`about.html#team`","Another page, at a fragment"]]},
      "Use relative links within your own site so it keeps working when it moves; use absolute URLs for other sites. Web addresses use forward slashes.",
      {list:["Say what a non-page link does: “Annual report (PDF, 2 MB)”.","Don’t include “link” in link text; screen readers announce it.","Avoid raw URLs as link text.","Write `tel:` numbers in international form: `tel:+442079460123`."]},
      "`target=\"_blank\"` opens a new tab. It breaks the Back button and can disorient screen reader users, so use it rarely, and say “(opens in new tab)” in the link text when you do.",
      {code:'<a href="#hours">Opening hours</a>\n<h2 id="hours">Opening hours</h2>\n<a href="mailto:hello@example.org">Email us</a>', lang:"html"},
      "Navigation menus are usually a `<nav>` containing a list of links. Keep menu link text short and identical to the destination page’s main heading where possible, so people know they arrived.",
      "Check links after moving or renaming files: a renamed file breaks every relative link that pointed to it. Unit 5 covers checking a whole site for broken links.",
      "A link to another site must include the scheme. `href=\"example.org/menu\"` without `https://` is read as a relative path on **your** site, so the browser looks for a folder called example.org and the link breaks. Copy addresses from the browser’s address bar to get them exactly right, including capital letters in the path."
     ],
     pro:[
      "MDN notes that in current browsers `target=\"_blank\"` implicitly behaves like `rel=\"noopener\"`, so the opened page can’t control the opener through `window.opener`. Adding `rel=\"noopener\"` explicitly is harmless and protects older browsers; `rel=\"noreferrer\"` also withholds the Referer header.",
      "The `download` attribute suggests that the browser save the file rather than open it, optionally with a file name: `<a href=\"report.pdf\" download>`. It only works for same-origin URLs (and `blob:`/`data:` URLs).",
      "WCAG 2.2: 2.4.4 Link Purpose (In Context) at level A; 2.4.9 Link Purpose (Link Only) at AAA. Identical text for different destinations fails users who list links. An image link’s accessible name comes from the image’s alt.",
      "Don’t use links as buttons: `<a href=\"#\">` with JavaScript, or `javascript:` URLs, are announced as links and don’t respond to the keys people expect. Use `<button>` for actions and `<a href>` for navigation.",
      "Fragments match an element’s `id` exactly (case-sensitive). Duplicate ids make the target unpredictable and are a validation error.",
      "Browsers style links (underlined, a different color for visited ones) by default. CSS can change this, but links in a block of text must stay distinguishable by more than color alone: WCAG 2.2 1.4.1 Use of Color. Keeping the underline is the simplest way."
     ]
    },
    related:["file-paths-urls","url-anatomy","html-images","html-accessibility"],
    read:[{book:"mdn", where:"Structuring content with HTML → “Creating links”"}],
    sources:[{t:"MDN: Creating links", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links"},{t:"MDN: <a>: The Anchor element", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a"}], checked:"2026-11"},

   {id:"html-images", title:"Images in HTML: alt, size and formats", aka:["img","src","alt","decorative image","figure","figcaption","width height","layout shift","JPEG","PNG","SVG","WebP","AVIF","hotlinking"], tags:["html","accessibility","media"],
    summary:"img needs src and alt (empty for decoration), real width and height to prevent layout shift, a sensible format and images you have the right to use.",
    levels:{
     starter:[
      {code:'<img src="images/cake.jpg" alt="A slice of lemon cake"\n     width="1200" height="900">', lang:"html"},
      "`src` is the image file’s address. `alt` is the text alternative: read aloud by screen readers, shown if the image fails, used by search engines.",
      {list:["Describe what the image contributes on **this** page, briefly.","Don’t start with “image of”.","Purely decorative images get `alt=\"\"` (empty), so screen readers skip them.","Never leave alt out: some screen readers then read the file name."]},
      "Only use images you own or have permission to use, such as Creative Commons images, credited.",
      "Before adding an image, ask: does it add information, or only decoration? Information gets descriptive alt; decoration gets `alt=\"\"`. If you can’t think what the alt should say, ask what you’d lose if the image vanished."
     ],
     builder:[
      "**Width and height:** give the image’s real pixel size. The browser reserves a space of the right shape before the file arrives, preventing layout shift. CSS can then scale it; proportions are kept. Don’t use the attributes to shrink a huge file: resize the file itself.",
      "**Figures:** `<figure>` with `<figcaption>` ties an image to its caption. Caption and alt shouldn’t repeat each other.",
      {table:[["Format","Best for"],["JPEG","Photos (lossy)"],["PNG","Screenshots, line art, transparency (lossless)"],["SVG","Logos, icons, diagrams (vector, any size)"],["WebP","Photos and graphics, smaller files (lossy or lossless)"],["AVIF","Photos and graphics, often smallest; keep a fallback"]]},
      "**Image links:** the alt names the destination (“Riverside Café home”). **Text in images:** repeat it in the alt.",
      {table:[["Same photo: a café’s front door with a ramp","Alt text"],["On the “Getting here” page","The café entrance, with a ramp to the left of the steps"],["In a gallery of the street","Riverside Café’s blue front door"],["Beside a heading that already says “Our café”, purely as decoration","`alt=\"\"`"]]},
      "Resize photos before using them: phone and camera photos are often several thousand pixels wide, far more than a page needs."
     ],
     pro:[
      "Since 2019–2020, browsers map the width and height attributes to a default CSS `aspect-ratio`, which is why reserving space works even when CSS sets `width: 100%; height: auto`. MDN recommends explicit dimensions for all images and especially lazy-loaded ones (`loading=\"lazy\"`).",
      "Responsive images: `srcset` and `sizes` offer several resolutions of the same image, and `<picture>` with `<source type=\"image/avif\">` offers alternative formats with a JPEG or PNG fallback in the `<img>`.",
      "MDN’s format guide notes support details: AVIF arrived in Chrome 85, Firefox 93, Safari 16.1 and Edge 121; WebP is supported by current major browsers, though Safari on macOS needs macOS 11 or later. SVG files can contain scripts, so treat SVGs from untrusted sources with care.",
      "Alt and WCAG 2.2: 1.1.1 Non-text Content (level A). Complex images such as charts need a short alt plus a longer description nearby (in text, a table or a linked page). The `title` attribute is not a substitute for alt: it’s shown only on mouse hover and inconsistently announced.",
      "Copyright applies automatically; no notice is required. MDN calls pointing `src` at someone else’s server without permission “hotlinking”: it uses their bandwidth and leaves your page at their mercy. See {{copyright-basics}} and {{creative-commons}} (which covers TASL attribution).",
      "`loading=\"lazy\"` asks the browser to wait until the reader scrolls near an image before downloading it; avoid it for images at the top of the page, which should appear straight away."
     ]
    },
    related:["alt-text","html-links","file-formats","creative-commons","html-accessibility"],
    read:[{book:"mdn", where:"Structuring content with HTML → “HTML images”"}],
    sources:[{t:"MDN: HTML images", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images"},{t:"MDN: <img>: The Image Embed element", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img"},{t:"MDN: Image file type and format guide", url:"https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types"}], checked:"2026-11"},

   {id:"semantic-html", title:"Semantic HTML and landmarks", aka:["semantic elements","header","nav","main","article","section","aside","footer","div","span","landmarks","ARIA roles"], tags:["html","accessibility"],
    summary:"Elements that describe meaning (header, nav, main, article, section, aside, footer) give pages landmarks; div and span are meaning-free wrappers.",
    levels:{
     starter:[
      "Semantic elements say what content **is**. Most pages have the same regions, and HTML has an element for each:",
      {list:["`<header>`: the top: site name, logo, often the menu.","`<nav>`: the main navigation links.","`<main>`: the content unique to this page (one per page).","`<aside>`: related but separate content.","`<footer>`: copyright, contact details."]},
      "Screen readers can jump between these regions, called landmarks, so people can skip straight to the main content. A page made only of `<div>` elements gives them nothing to jump to.",
      "These elements barely change how a page looks; their value is in what they tell software. Appearance comes from CSS.",
      {key:"Use the element that names the region; keep `<div>` for when nothing else fits."}
     ],
     builder:[
      {table:[["Element","Use when","Landmark"],["`<article>`","Self-contained: a post, event, card, comment","(none by default)"],["`<section>`","A themed part with a heading","region, if it has an accessible name"],["`<div>`","Only a wrapper for styling or layout","none"],["`<span>`","A wrapper inside a line of text","none"]]},
      "Tests: would you give it a heading? Then `<section>` or `<article>`. Would it make sense on its own, even elsewhere? `<article>`. Neither? `<div>`.",
      "`<header>` and `<footer>` can also appear inside an `<article>` or `<section>` (for a post’s title and date, say). There they’re ordinary groupings, not page-level landmarks.",
      {code:'<main>\n  <article>\n    <header>\n      <h2>Seed swap on Saturday</h2>\n      <p><time datetime="2026-04-11">11 April</time></p>\n    </header>\n    <p>Bring seeds, take seeds.</p>\n  </article>\n</main>', lang:"html"},
      "Here the `<header>` belongs to the article (its title and date), so it isn’t the page’s banner. One article can have its own header and footer.",
      "Don’t wrap everything in `<section>` either. A section without a heading is usually a sign that a `<div>` (for styling) or no wrapper at all is the better choice.",
      "A habit worth building: before typing `<div>`, ask what the content is. A heading with its text is a section; a stand-alone item is an article; a group of links to other pages is a nav; an image with a caption is a `<figure>`; contact details for the page’s owner can go in `<address>`. Only when the honest answer is “a box for styling” is `<div>` the right element."
     ],
     pro:[
      {table:[["Element","Implicit ARIA role"],["`<header>` (top level)","banner"],["`<nav>`","navigation"],["`<main>`","main"],["`<aside>`","complementary"],["`<footer>` (top level)","contentinfo"],["`<section>` with a name","region"],["`<form>` with a name","form"],["`<search>`","search"]]},
      "Per MDN, `<header>` and `<footer>` are generic (not landmarks) when inside `<article>`, `<aside>`, `<main>`, `<nav>` or `<section>`. A `<section>` becomes a region landmark only with an accessible name, for example `aria-labelledby` pointing at its heading.",
      "When a page has several `<nav>` elements, give each an accessible name (`aria-label=\"Breadcrumb\"`) so they can be told apart in a landmarks list.",
      "Only one `<main>` may be visible at a time, and the standard limits where it can sit: its only ancestors may be `<html>`, `<body>`, `<div>`, a `<form>` without an accessible name, and custom elements. So it must not be inside `<article>`, `<aside>`, `<footer>`, `<header>`, `<nav>` or `<section>`.",
      "The first rule of ARIA is to prefer native HTML elements over adding `role` attributes: `<nav>` beats `<div role=\"navigation\">`. Native elements bring keyboard behavior and semantics for free.",
      "Landmarks work best in moderation: a page with a dozen unnamed regions is nearly as hard to move around as one with none. Check what you’ve built in the accessibility tree in your browser’s developer tools, or with a screen reader’s landmarks list.",
      "Screen readers announce landmarks by their role, such as “navigation” or “main”; the exact wording differs between screen readers. That’s another reason to name repeated landmarks, such as two `<nav>` elements."
     ]
    },
    related:["headings-paragraphs","html-accessibility","html-lists"],
    read:[{book:"mdn", where:"Structuring content with HTML → “Structuring documents”"}],
    sources:[{t:"MDN: Structuring documents", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents"},{t:"MDN: <header>: The Header element", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header"},{t:"MDN: <section>: The Generic Section element", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section"}], checked:"2026-11"},

   {id:"html-tables", title:"HTML data tables", aka:["table","tr","td","th","caption","scope","thead","tbody","layout tables"], tags:["html","accessibility","data"],
    summary:"Tables are for data in rows and columns: give them a caption, header cells with scope, and never use them for page layout.",
    levels:{
     starter:[
      "Use a table when information has rows and columns and each cell is understood by its headers: a schedule, a price comparison, results.",
      {list:["`<table>` wraps it; `<caption>` names it (first inside the table).","`<tr>` is a row; `<td>` a data cell; `<th>` a header cell."]},
      "Header cells let a screen reader say “Saturday, Closes, 14:00” instead of just “14:00”.",
      {warn:"Never use a table to arrange a page (photo beside text, sidebars). That’s CSS’s job."},
      "A quick test: if the information would make sense in a spreadsheet, with headings across the top or down the side, it’s probably a data table. If you only want things side by side, it isn’t.",
      {key:"Caption, header cells, scope: the three things every data table needs."}
     ],
     builder:[
      {code:'<table>\n  <caption>Repair prices</caption>\n  <tr>\n    <th scope="col">Repair</th>\n    <th scope="col">Price</th>\n  </tr>\n  <tr>\n    <th scope="row">Puncture</th>\n    <td>8.00</td>\n  </tr>\n</table>', lang:"html"},
      "`scope=\"col\"` marks a column header, `scope=\"row\"` a row header. `<thead>`, `<tbody>` and `<tfoot>` group rows (in that order); they help styling and long tables but don’t add accessibility on their own. `<tbody>` is created automatically if you leave it out.",
      "Cells can span: `colspan=\"2\"` across two columns, `rowspan=\"2\"` down two rows. Keep tables simple where you can; split a complicated table into two.",
      "Keep cells simple: one value per cell, and don’t merge cells for looks. On phones, wide tables are hard to read, so keep the number of columns small; Unit 3 shows how CSS can let a table scroll inside its own box instead of making the whole page scroll.",
      "Write numbers consistently (the same decimal places and units) so columns compare easily, and put units in the header (“Price (€)”) rather than in every cell.",
      "Make the caption specific: “Bus times from Mill Lane, weekdays” tells people more than “Schedule”. It is the table’s name for everyone, and screen readers usually announce it as someone enters the table.",
      "A table can be read cell by cell, row by row or column by column with a screen reader, and the headers are announced as the reader moves. That only works when header cells are real `<th>` elements, not bold `<td>`s."
     ],
     pro:[
      "For headers spanning groups, use `scope=\"colgroup\"` or `scope=\"rowgroup\"`. For irregular tables where scope isn’t enough, give header cells `id`s and list them in each data cell’s `headers` attribute.",
      "MDN’s three reasons against layout tables: they confuse screen reader output, produce hard-to-maintain markup, and aren’t responsive (tables size to their content rather than their container).",
      "The old `summary` attribute is obsolete; use `<caption>` or a nearby paragraph. Don’t put block content you want read as a heading into a caption; captions should be short.",
      "On narrow screens, wide tables need care: CSS can let the table scroll inside its own container or reflow rows into stacked cards. WCAG 2.2 1.4.10 Reflow allows two-dimensional scrolling for content such as data tables that needs it.",
      "WCAG 2.2 1.3.1 Info and Relationships is the criterion behind header cells: relationships visible in a grid must be programmatically available.",
      "Sortable tables need JavaScript; mark the currently sorted column header with `aria-sort` so screen readers can announce the order.",
      "Avoid empty header cells where possible (the top-left corner is a common one); if one is needed, a `<td>` there is clearer than an empty `<th>`. Keep captions short; put longer explanations in a paragraph before the table."
     ]
    },
    related:["semantic-html","html-accessibility","tidy-data"],
    read:[{book:"mdn", where:"Structuring content with HTML → “HTML table basics” and “HTML table accessibility”"}],
    sources:[{t:"MDN: HTML table basics", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics"},{t:"MDN: HTML table accessibility", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Table_accessibility"}], checked:"2026-11"},

   {id:"html-forms", title:"HTML forms and labels", aka:["form","input","label","button","input types","required","placeholder","fieldset","legend","form validation"], tags:["html","accessibility","forms"],
    summary:"Every form control needs a connected label; choose input types for the data, add required where needed, and remember browser checks aren’t security.",
    levels:{
     starter:[
      {code:'<label for="email">Email address</label>\n<input type="email" id="email" name="email"\n       required>\n<button>Sign up</button>', lang:"html"},
      "The label’s `for` matches the input’s `id`. Then tapping the label focuses the field, and screen readers read the label.",
      {list:["`type` sets the kind of field: email, tel, date, number, checkbox and more.","`name` is what the value is called when it’s sent.","`required` stops the form being sent while the field is empty."]},
      {warn:"Gray placeholder text inside a box is not a label: it disappears as you type."},
      "Labels do three jobs: they make a bigger tap target, give the field a name that screen readers and voice control use, and remind people what the field is for after they’ve typed."
     ],
     builder:[
      {table:[["type","Notes"],["`text`","Default; unknown types fall back to text"],["`email`","Format check; @ key on many phones"],["`tel`","Phone keypad; no format check"],["`url`","Format check"],["`number`","`min`, `max`, `step`"],["`date`","Native date picker"],["`checkbox`","Several choices; each its own name"],["`radio`","One choice; same name for the group"],["`password`","Hidden characters"]]},
      "Group related radios or checkboxes in `<fieldset>` with a `<legend>` asking the question. A `<button>` inside a form submits it by default; use `type=\"button\"` for buttons that run JavaScript instead.",
      "Labels can also wrap the control (`<label><input type=\"checkbox\"> Yes</label>`). MDN recommends the explicit `for`/`id` form because some assistive technologies handle it more reliably.",
      "Data goes to the address in `action`, using `method` (GET, the default, puts it in the URL; POST sends it in the request body). Something on that server must process it.",
      "Good labels are short, visible, and placed just above or beside the field. Write “(optional)” or “(required)” in the label text: an asterisk alone isn’t clear to everyone.",
      "Two more controls you’ll meet: `<textarea>` for longer text such as a message, and `<select>` with `<option>` elements for a drop-down list. Both are labeled exactly like an `<input>`, with `for` and `id`. A drop-down hides its choices, so for two to five options, radio buttons are often easier to use."
     ],
     pro:[
      "Built-in constraint validation: `required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern` and type checks. The browser blocks submission and shows a message; CSS can style `:invalid` and `:user-invalid`. It improves the experience, but anyone can bypass it, so the server must validate everything again.",
      "The `autocomplete` attribute with standard tokens (`name`, `email`, `tel`, `street-address`) lets browsers fill fields; it’s also how forms meet WCAG 2.2 1.3.5 Identify Input Purpose. WCAG 3.3.2 requires labels or instructions; 3.3.1 requires errors to be identified in text; 3.3.7 Redundant Entry and 3.3.8 Accessible Authentication are new in 2.2.",
      "Never use placeholder as the only label (MDN: it isn’t accessible and vanishes). If a hint is needed, put it in visible text connected with `aria-describedby`.",
      "Privacy and security: collect the minimum data; serve forms over HTTPS; never ask for passwords or payment details on a page you’re only practicing with. See {{data-protection-laws}}.",
      "When a check fails, say what’s wrong and how to fix it in text next to the field (“Enter an email address, like name@example.org”), not with color alone. Keep what people typed, so they don’t have to start again.",
      "Ask for less: every field is extra effort and extra data to protect.",
      "For groups of radio buttons or checkboxes, `<fieldset>` and `<legend>` give the group a name (the question), and each control keeps its own label (the answer)."
     ]
    },
    related:["html-accessibility","semantic-html","html-validation"],
    read:[{book:"mdn", where:"Structuring content with HTML → “Forms and buttons in HTML”"}],
    sources:[{t:"MDN: Forms and buttons in HTML", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms"},{t:"MDN: <input>: The HTML Input element", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input"}], checked:"2026-11"},

   {id:"html-accessibility", title:"Accessible HTML: quick checks", aka:["web accessibility","a11y","WCAG","screen reader","keyboard test","accessibility checklist"], tags:["html","accessibility"],
    summary:"Most accessibility comes from using the right HTML: title and lang, ordered headings, alt text, clear links, labels, keyboard access and zoom.",
    levels:{
     starter:[
      "Accessibility means people can use your page however they browse: with a screen reader, a keyboard, voice control, zoom, a small phone or a slow connection. Most of it comes free when you use the right HTML elements.",
      {ol:["A specific `<title>` and the right `lang`.","One `<h1>` and headings in order.","Alt text on every image (empty for decoration).","Link text that makes sense alone.","A label for every form field.","Everything reachable with the [[kbd:Tab]] key.","Still usable at 200% zoom."]},
      {key:"Right element, real text: the two habits behind most accessible pages."},
      "It helps far more people than you might expect: someone with a broken arm, someone in bright sunlight, someone on an old phone, someone getting older. Clear headings help skimmers, labels help on small screens, alt text helps when images fail to load."
     ],
     builder:[
      "How to check each point quickly: read only the headings (do they work as contents?); read only the link texts; tap each label (does it reach its field?); press [[kbd:Tab]] through the page on a computer and watch the focus outline; zoom to 200%.",
      "Free automated tools such as WAVE (WebAIM) or the Lighthouse panel in Chrome’s developer tools find many issues (missing alt, missing labels, low contrast) but can’t judge whether alt text or link text is meaningful. Treat a clean automated report as a start, not a finish.",
      "Trying a screen reader for a few minutes is eye-opening. All major systems include one: Narrator (Windows), VoiceOver (macOS and iPhone), TalkBack (Android), ChromeVox (ChromeOS). Learn how to turn it off before you start.",
      "See Digital Foundations’ {{document-accessibility}}: the same principles apply to documents.",
      "Contrast matters too: WCAG 2.2 asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text (level AA). Unit 3 shows how to check colors.",
      "Repeated menus are tiring to get past on every page. Landmarks and headings let screen reader users skip them; a “Skip to main content” link at the very top (`<a href=\"#main\">`, pointing at an `id` on `<main>`) helps sighted keyboard users too. WCAG 2.2 2.4.1, “Bypass Blocks”, asks for a way to skip blocks that repeat on many pages."
     ],
     pro:[
      "The standard is WCAG 2.2 (W3C, 2023), organized under four principles (perceivable, operable, understandable, robust), with levels A, AA and AAA. Many laws and policies reference level AA. Criteria this unit touches: 1.1.1 Non-text Content, 1.3.1 Info and Relationships, 2.4.2 Page Titled, 2.4.4 Link Purpose (In Context), 2.4.6 Headings and Labels, 3.1.1 Language of Page, 3.3.2 Labels or Instructions, 4.1.2 Name, Role, Value.",
      "WCAG 2.2 marked the old 4.1.1 Parsing criterion obsolete and removed it, because assistive technology no longer parses HTML itself: it reads the tree the browser builds. Validation still matters: broken nesting changes that tree, and so the structure assistive technology receives.",
      "Native elements carry their roles, names and keyboard behavior into the accessibility tree that assistive technology reads. Chrome, Edge and Firefox developer tools can show this tree (an Accessibility pane or Accessibility Inspector), which is the fastest way to see what a screen reader will get.",
      "Rules of thumb (one `<h1>`, no skipped levels, short alt) are guidance, not WCAG requirements. Explain them as good practice.",
      "Checklists and tools catch common problems; testing with disabled people catches the rest. Where you can, ask real users of assistive technology to try key tasks, such as finding opening hours or sending a form.",
      "Accessibility is part of quality, not an extra step at the end: fixing structure while you write HTML costs minutes; retrofitting a finished site costs days."
     ]
    },
    related:["semantic-html","headings-paragraphs","html-images","html-forms","html-validation","alt-text"],
    read:[{book:"mdn", where:"Structuring content with HTML → “Headings and paragraphs” (section “Why do we need semantics?”) and “Structuring documents”"}],
    sources:[{t:"MDN: Headings and paragraphs (Why do we need semantics?)", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs"},{t:"MDN: <a> element, Accessibility section", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a"},{t:"MDN: <img> element, Accessibility section", url:"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img"}], checked:"2026-11"},

   {id:"html-validation", title:"Validating HTML", aka:["W3C validator","Markup Validation Service","Nu Html Checker","HTML errors","debugging HTML"], tags:["html","tools"],
    summary:"A validator checks HTML against the standard and lists hidden mistakes; fix the first error first, then do the human checks it can’t.",
    levels:{
     starter:[
      "Browsers repair broken HTML without telling you. A validator doesn’t: it lists every place your code breaks the rules.",
      "The free W3C Markup Validation Service is at validator.w3.org. Choose **Validate by Direct Input**, paste your whole page, and press **Check**. It works in any browser, including on a phone.",
      "A green message saying there are no errors means your HTML follows the rules. It doesn’t mean the page is good: the validator can’t tell whether your alt text or link text makes sense.",
      "Running the validator often while you learn is a fast way to learn the rules: each message names the problem and the line it’s on."
     ],
     builder:[
      "Three ways in: **Validate by URI** (a published page), **File Upload**, **Direct Input** (paste the full document, not just the body).",
      "Typical errors: stray or missing end tags, misnested elements, a missing `<title>`, an `<img>` without `alt`, duplicate `id`s, a list inside a list without an `<li>`, unknown attributes, bad `lang` values. It also reports a skipped heading level going down (an `<h2>` followed by an `<h4>`).",
      {tip:"Fix the first error, then re-check. One unclosed element can produce many later messages that vanish once it’s fixed."},
      "Messages come as **Error**, **Warning** or **Info**. Errors break the rules; warnings and info notes are advice. Each message gives the line and column, and a snippet of your code.",
      "Each message says what’s wrong in words, gives the line number and highlights your code. For a published page, Validate by URI checks exactly what the server sends, which can differ from your local file.",
      "Validate early and often, not only once at the end: a page with three errors is quick to fix; a page with forty, all caused by one early mistake, is discouraging. If a message makes no sense, search for its exact wording on MDN or a web search; many people have met it before."
     ],
     pro:[
      "The service at validator.w3.org links to the W3C’s newer non-DTD-based checker (the Nu Html Checker at validator.w3.org/nu/), which checks HTML against the current living standard. The Nu checker is open source and can be run locally or in build pipelines.",
      "MDN’s “Debugging HTML” explains why validation still matters even though HTML “doesn’t suffer from syntax errors”: the browser’s repairs follow fixed rules, which may not match your intent, and the result is what CSS, JavaScript and assistive technology work from.",
      "Code editors can lint HTML as you type (for example with extensions in VS Code), and browser developer tools show the repaired tree. Use all three: editor hints while writing, the validator before publishing, devtools when something looks wrong.",
      "WCAG 2.2 removed 4.1.1 Parsing as a requirement, but clean markup remains the foundation of 1.3.1 and 4.1.2.",
      "A validator checks one page at a time. On a larger site, check each template or page type. Treat the result as one tool among several: some errors display fine today and break later, and some valid pages are still hard to use.",
      "Validators know the rules of HTML, not your intentions. A `<div>` used as a button is valid; it just doesn’t work with a keyboard. Pair validation with the manual checks in {{html-accessibility}}."
     ]
    },
    related:["html-elements","html-accessibility","browser-devtools"],
    read:[{book:"mdn", where:"Structuring content with HTML → “Debugging HTML”"}],
    sources:[{t:"The W3C Markup Validation Service", url:"https://validator.w3.org/"},{t:"MDN: Debugging HTML", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Debugging_HTML"}], checked:"2026-11"}
  ],
  terms:[
   {id:"element", term:"Element", def:"One labeled piece of an HTML page: an opening tag, its content and a closing tag, such as `<p>Hello</p>`. Void elements have only the opening tag.", codex:"html-elements"},
   {id:"tag", term:"Tag", def:"The marker in angle brackets that starts or ends an element, such as `<p>` or `</p>`. Two tags plus the content between them make one element.", codex:"html-elements"},
   {id:"opening-tag", term:"Opening tag", def:"The tag that starts an element: its name in angle brackets, plus any attributes, such as `<a href=\"menu.html\">`.", codex:"html-elements"},
   {id:"closing-tag", term:"Closing tag", def:"The tag that ends an element: a slash and the element’s name, such as `</a>`.", codex:"html-elements"},
   {id:"attribute", term:"Attribute", def:"Extra information about an element, written inside its opening tag as name=\"value\", such as `href=\"menu.html\"` or `alt=\"A lemon cake\"`.", codex:"html-elements"},
   {id:"boolean-attribute", term:"Boolean attribute", def:"An attribute that works like a switch: present means on, absent means off, whatever value it’s given. Examples: `required`, `checked`, `disabled`.", codex:"html-elements"},
   {id:"void-element", term:"Void element", def:"An element that can’t have content, so it has no closing tag, such as `<br>`, `<img>`, `<input>` and `<meta>`.", codex:"html-elements"},
   {id:"nesting", term:"Nesting", def:"Putting elements inside other elements. Each element must close inside the one that contains it, like boxes inside boxes: last opened, first closed.", codex:"html-elements"},
   {id:"html-comment", term:"HTML comment", def:"A note in the code, written between `<!--` and `-->`. Browsers don’t show it on the page, but anyone can read it in the source.", codex:"html-elements"},
   {id:"character-reference", term:"Character reference", def:"A code starting with & and ending with ; that stands for one character, such as `&lt;` for < or `&amp;` for &. Used for characters that would otherwise be read as code.", codex:"html-elements"},
   {id:"doctype", term:"Doctype", def:"The line `<!doctype html>` at the very top of a page. It tells the browser to use modern standards mode instead of quirks mode.", codex:"html-document-structure"},
   {id:"quirks-mode", term:"Quirks mode", def:"A compatibility mode browsers use for pages without a doctype, imitating very old browsers’ layout behavior so ancient pages still look as they did.", codex:"html-document-structure"},
   {id:"head-element", term:"Head (HTML)", def:"The `<head>` part of a page: information about the page, such as its title, character set and linked stylesheets. Nothing in it is shown in the page itself.", codex:"html-document-structure"},
   {id:"body-element", term:"Body (HTML)", def:"The `<body>` part of a page: everything people see and use, from headings and text to images, links and forms.", codex:"html-document-structure"},
   {id:"heading-element", term:"Heading element", def:"One of `<h1>` to `<h6>`, which mark headings and build the page’s outline. The number is the level in the outline, not the size.", codex:"headings-paragraphs"},
   {id:"semantic-element", term:"Semantic element", def:"An HTML element that says what its content means, such as `<h2>`, `<nav>` or `<strong>`, as opposed to `<div>` or `<span>`, which mean nothing.", codex:"semantic-html"},
   {id:"anchor", term:"Anchor element (a)", def:"The `<a>` element, which makes a link when it has an `href` attribute. Its content is the link text.", codex:"html-links"},
   {id:"href", term:"href", def:"The attribute on a link that holds its destination: a full address, a relative path, a #fragment, or a scheme such as `mailto:` or `tel:`.", codex:"html-links"},
   {id:"url-fragment", term:"Fragment (#)", def:"The part of an address after #, which points to the element with that id on the page, such as `#hours`.", codex:"html-links"},
   {id:"src", term:"src", def:"The attribute that gives the address of the file to load, as in `<img src=\"images/cake.jpg\">` or `<script src=\"app.js\">`.", codex:"html-images"},
   {id:"alt-attribute", term:"alt attribute", def:"The text alternative for an image, read by screen readers and shown if the image doesn’t load. Empty (`alt=\"\"`) marks an image as decorative.", codex:"html-images"},
   {id:"decorative-image", term:"Decorative image", def:"An image that adds nothing the text doesn’t already say, such as a divider or a mood photo. Give it `alt=\"\"` so screen readers skip it.", codex:"html-images"},
   {id:"landmark", term:"Landmark", def:"A major region of a page, such as the header, navigation, main content or footer, that assistive technology can list and jump to. Created by elements like `<nav>` and `<main>`.", codex:"semantic-html"},
   {id:"form-control", term:"Form control", def:"Any part of a form that people fill in or operate: text boxes, checkboxes, radio buttons, drop-down lists and buttons.", codex:"html-forms"},
   {id:"label-element", term:"Label (form)", def:"The `<label>` element: the visible name of a form control, connected to it by matching `for` and `id`. Tapping it focuses the control.", codex:"html-forms"},
   {id:"validator", term:"Validator", def:"A tool that checks code against the rules of its standard and lists every mistake, such as the W3C Markup Validation Service for HTML.", codex:"html-validation"}
  ],
  bank:[
   /* ---- Lesson 1 · Elements, tags and attributes ---- */
   {id:"t2u2-q01", lesson:"t2u2-l1", level:1, q:"In `<a href=\"menu.html\">Our menu</a>`, what is `href=\"menu.html\"`?", options:[
     {t:"An attribute", ok:true, why:"An attribute is a name and a value inside the opening tag. Attributes add information about an element; this one says where the link goes."},
     {t:"The element’s content", why:"The content is “Our menu”, the text between the tags."},
     {t:"The closing tag", why:"The closing tag is `</a>`, with a slash."},
     {t:"A separate element", why:"It has no tags of its own; it goes inside the `<a>` opening tag."}
   ]},
   {id:"t2u2-q02", lesson:"t2u2-l1", level:2, q:"Which line is correctly nested?", options:[
     {t:"`<p>Open <strong>every</strong> day</p>`", ok:true, why:"`<strong>` opens and closes entirely inside the paragraph: last opened, first closed."},
     {t:"`<p>Open <strong>every day</p></strong>`", why:"The paragraph closes while `<strong>` is still open: the tags overlap."},
     {t:"`<strong><p>Open every day</strong></p>`", why:"`<strong>` opened first, so it must close last, after `</p>`. Here they cross."},
     {t:"`<p>Open <strong>every day</p>`", why:"`<strong>` is never closed, so the browser has to guess where the importance ends."}
   ]},
   {id:"t2u2-q08", lesson:"t2u2-l1", level:3, q:"Priya’s paragraph reads `<p>Order online at <a href=\"https://example.org/order>our shop</a>. Delivery is free.</p>` Everything after “Order online at” disappears, including the next sentence. Why?", options:[
     {t:"The `href` value is missing its closing quote, so the rest of the file is swallowed into the attribute", ok:true, why:"Without the second `\"`, the browser keeps reading the attribute value until it finds one, taking the link and text with it. Adding the quote fixes it."},
     {t:"Links can’t appear inside paragraphs", why:"Links inside paragraphs are completely normal."},
     {t:"The word “Delivery” is reserved in HTML", why:"Ordinary words are never reserved; HTML only reacts to markup characters."},
     {t:"The address must be relative", why:"Absolute addresses are fine in `href`; the problem is the missing quote."}
   ]},
   {id:"t2u2-q46", lesson:"t2u2-l1", level:1, q:"What is the closing tag for `<strong>`?", options:[
     {t:"`</strong>`", ok:true, why:"A closing tag repeats the element’s name, with a forward slash straight after the `<`."},
     {t:"`<strong/>`", why:"A slash at the end isn’t a closing tag. In a closing tag, the slash goes straight after the `<`."},
     {t:"`<\\strong>`", why:"Closing tags use a forward slash `/`, not a backslash `\\`."},
     {t:"`<strong>`, written a second time", why:"Writing the opening tag again opens a second strong element instead of closing the first one."}
   ]},
   {id:"t2u2-q47", lesson:"t2u2-l1", level:2, q:"Kofi writes `<a href=menu.html>Our menu</a>`, with no quotes around the value. What happens?", options:[
     {t:"The link works, because the value has no spaces", ok:true, why:"Quotes are optional when a value has no spaces or special characters. Quoting every value is still the safer habit."},
     {t:"The link text becomes “menu.html”", why:"The link text is the content between the tags: “Our menu”. The value of href is never shown."},
     {t:"The browser shows an error message on the page", why:"Browsers never show HTML errors on the page. And this value is read correctly anyway."},
     {t:"The link goes nowhere, because href always needs quotes", why:"Without spaces or special characters, the browser reads the whole value correctly."}
   ]},
   {id:"t2u2-q48", lesson:"t2u2-l1", level:2, q:"In `<p>See <a href=\"menu.html\">our menu</a> today.</p>`, which element is the parent of the link?", options:[
     {t:"`<p>`", ok:true, why:"The link is inside the paragraph, so the paragraph is its parent and the link is its child."},
     {t:"`<a>`", why:"That is the link itself. An element isn’t its own parent."},
     {t:"“our menu”", why:"That is the link’s content: text inside it, not an element around it."},
     {t:"`href`", why:"`href` is an attribute of the link, not an element."}
   ]},
   /* ---- Lesson 2 · Spaces, comments and special characters ---- */
   {id:"t2u2-q03", lesson:"t2u2-l6", level:1, q:"Which of these is a void element (it has no closing tag)?", options:[
     {t:"`<img>`", ok:true, why:"An image is described entirely by attributes, so it has no content and no closing tag."},
     {t:"`<p>`", why:"A paragraph wraps text, so it has content and a closing tag."},
     {t:"`<h1>`", why:"A heading wraps its text: `<h1>Menu</h1>`."},
     {t:"`<strong>`", why:"It wraps the important words, so it needs `</strong>`."}
   ]},
   {id:"t2u2-q04", lesson:"t2u2-l6", level:2, q:"What does the browser show for `<p>Fresh    bread,` followed by three blank lines and `daily.</p>`?", options:[
     {t:"Fresh bread, daily. (on one line, single spaces)", ok:true, why:"All runs of spaces, tabs and line breaks collapse into one space when shown."},
     {t:"The text with four spaces and three blank lines kept", why:"Spacing is only kept inside `<pre>`. Elsewhere it collapses."},
     {t:"Two paragraphs", why:"Only a new `<p>` element starts a new paragraph; blank lines in the file don’t."},
     {t:"An error message about spacing", why:"HTML never shows error messages on the page; and extra spacing isn’t an error anyway."}
   ]},
   {id:"t2u2-q05", lesson:"t2u2-l6", level:3, q:"Amara’s page about math for children says `<p>Is 3<b or b<3?</p>`, and the text after “3” vanishes. What’s the fix?", options:[
     {t:"Write `&lt;` instead of `<`: `3&lt;b`", ok:true, why:"A `<` followed by a letter starts a tag, so `<b` was read as the start of a bold element. The reference `&lt;` shows the symbol safely."},
     {t:"Put the whole sentence in quotation marks", why:"Quotation marks are just text; the browser still reads `<b` as a tag."},
     {t:"Add more spaces around the `<`", why:"`3 < b` with spaces happens to survive, but only by luck, and `3 <b` would still break. `&lt;` is reliable."},
     {t:"Use a capital B", why:"Element names aren’t case-sensitive, so `<B` would also start a bold element."}
   ]},
   {id:"t2u2-q07", lesson:"t2u2-l6", level:1, q:"What is an HTML comment for?", options:[
     {t:"A note for people reading the code", ok:true, why:"Comments, written `<!-- … -->`, are for explanations and reminders in the code. The browser doesn’t show them."},
     {t:"Hiding passwords and other secrets from visitors", why:"Comments are visible to anyone who views the source. Never put secrets in them."},
     {t:"Showing a small note in gray on the page", why:"Comments produce nothing on the page at all; they exist only in the code."},
     {t:"Making the browser load the page faster", why:"Comments don’t change speed in any useful way; they’re for people."}
   ]},
   {id:"t2u2-q09", lesson:"t2u2-l6", level:1, q:"Which is true about `<br>` and `<br />`?", options:[
     {t:"They mean the same; the slash is optional", ok:true, why:"In HTML the slash on void elements is optional and ignored. It is left over from XHTML, an older, stricter way of writing HTML. Both are valid; pick one style."},
     {t:"Only `<br />` is valid in modern HTML", why:"`<br>` is perfectly valid; it’s what MDN and the HTML standard use in most examples."},
     {t:"`<br />` makes two line breaks instead of one", why:"Both make a single line break."},
     {t:"`<br>` needs a closing `</br>`", why:"`<br>` is a void element: it never has a closing tag."}
   ]},
   {id:"t2u2-q49", lesson:"t2u2-l6", level:2, q:"Mei wants to hide a paragraph for a while, without deleting it. Which line does that?", options:[
     {t:"`<!-- <p>Closed in August.</p> -->`", ok:true, why:"A comment hides everything between `<!--` and `-->`, so the paragraph is “commented out”. Delete the two markers to bring it back."},
     {t:"`<-- <p>Closed in August.</p> -->`", why:"Without the `!`, it isn’t a comment. The `<--` appears as text, and the paragraph still shows."},
     {t:"`/* <p>Closed in August.</p> */`", why:"That is how comments are written in CSS (Unit 3), not in HTML. The paragraph still shows, with the symbols around it."},
     {t:"`# <p>Closed in August.</p>`", why:"`#` has no special meaning in HTML text. It appears on the page, and so does the paragraph."}
   ]},
   /* ---- Lesson 3 · A whole page ---- */
   {id:"t2u2-q10", lesson:"t2u2-l2", level:1, q:"What must the first line of an HTML page be?", options:[
     {t:"`<!doctype html>`", ok:true, why:"The doctype comes first and keeps the browser in standards mode."},
     {t:"`<html>`", why:"The html element comes right after the doctype."},
     {t:"`<head>`", why:"The head is inside the html element, after the doctype and the html start tag."},
     {t:"`<title>`", why:"The title belongs inside the head."}
   ]},
   {id:"t2u2-q11", lesson:"t2u2-l2", level:1, q:"Which of these belongs in the `<head>`?", options:[
     {t:"`<meta charset=\"utf-8\">`", ok:true, why:"The character set is information about the page, so it goes in the head, first."},
     {t:"`<h1>Opening hours</h1>`", why:"Headings are visible content: they belong in the body."},
     {t:"`<img src=\"cafe.jpg\" alt=\"Our café\">`", why:"Images shown on the page go in the body."},
     {t:"`<p>Welcome!</p>`", why:"Paragraphs are visible content, so they belong in the body."}
   ]},
   {id:"t2u2-q12", lesson:"t2u2-l2", level:2, q:"What does `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` do?", options:[
     {t:"Makes phones lay the page out at their real width", ok:true, why:"It tells mobile browsers to use the device’s real width, at normal zoom. Without it, phones lay pages out for a desktop width (often 980 pixels) and shrink them."},
     {t:"Makes the page download faster on phones and tablets", why:"It doesn’t change download speed; it changes the layout width."},
     {t:"Stops people zooming in", why:"That’s what `user-scalable=no` does, and you shouldn’t use it. This line doesn’t block zoom."},
     {t:"Sets the page’s language", why:"Language is set with the `lang` attribute on `<html>`."}
   ]},
   {id:"t2u2-q13", lesson:"t2u2-l2", level:2, q:"Which is the most useful page title for a café’s page about opening hours?", options:[
     {t:"`<title>Opening hours · Riverside Café</title>`", ok:true, why:"Specific, with the most specific part first, so it’s still clear when a tab cuts it short."},
     {t:"`<title>Home</title>`", why:"“Home” doesn’t say what the page is, and many sites use it."},
     {t:"`<title>Page 2</title>`", why:"A number tells people nothing about the content."},
     {t:"`<title>Welcome to our website!</title>`", why:"Friendly, but it doesn’t say which page this is or whose site it is, and many sites use the same words."}
   ]},
   {id:"t2u2-q14", lesson:"t2u2-l2", level:2, q:"Hana’s page is in Japanese. Which opening tag is right?", options:[
     {t:"`<html lang=\"ja\">`", ok:true, why:"`ja` is the language code for Japanese. Screen readers, translation tools and search engines use it."},
     {t:"`<html lang=\"japanese\">`", why:"`lang` takes a language code, not the language’s name."},
     {t:"`<html lang=\"jp\">`", why:"JP is the country code for Japan; the language code is `ja`."},
     {t:"`<html language=\"ja\">`", why:"The attribute is called `lang`."}
   ]},
   {id:"t2u2-q15", lesson:"t2u2-l2", level:3, q:"Dmitri removed the first line of his page, `<!doctype html>`, to “tidy up”. Now some sizes and spacing look slightly different. What happened?", options:[
     {t:"The browser switched to quirks mode", ok:true, why:"Without a doctype, browsers use quirks mode, imitating the layout rules of very old browsers. Putting the line back restores standards mode."},
     {t:"The browser couldn’t find where the body starts", why:"The browser creates html, head and body whether or not the tags are there; the doctype is about mode, not structure."},
     {t:"The character encoding changed", why:"The encoding comes from the charset declaration, not the doctype."},
     {t:"Nothing changed; it’s a coincidence", why:"The doctype has one job, choosing standards mode, and removing it does change some layout rules."}
   ]},
   {id:"t2u2-q16", lesson:"t2u2-l2", level:3, q:"Sione’s page shows “PiÃ±a colada” instead of “Piña colada”. The file was saved as UTF-8. What is most likely missing?", options:[
     {t:"`<meta charset=\"utf-8\">` in the head", ok:true, why:"Without it, the browser may guess an older encoding and read UTF-8’s two-byte ñ as two separate characters."},
     {t:"`lang=\"es\"` on the html element", why:"`lang` affects pronunciation and translation, not how bytes become characters."},
     {t:"A character reference for every accented letter", why:"References would work around it, but with UTF-8 declared they’re unnecessary."},
     {t:"The viewport line", why:"The viewport controls layout width on phones, not characters."}
   ]},
   {id:"t2u2-q17", lesson:"t2u2-l2", level:1, q:"Which line correctly connects a stylesheet called style.css?", options:[
     {t:"`<link rel=\"stylesheet\" href=\"style.css\">`", ok:true, why:"`<link>` with `rel=\"stylesheet\"` and an `href` is the standard way, placed in the head."},
     {t:"`<style src=\"style.css\">`", why:"`<style>` holds CSS written directly in the page; it has no `src`."},
     {t:"`<link src=\"style.css\">`", why:"`<link>` uses `href`, and needs `rel` to say what kind of link it is."},
     {t:"`<css href=\"style.css\">`", why:"There’s no `<css>` element."}
   ]},
   {id:"t2u2-q18", lesson:"t2u2-l2", level:2, q:"Why is `defer` useful in `<script src=\"app.js\" defer><\/script>`?", options:[
     {t:"The script runs after the whole page is read", ok:true, why:"Then it can find every element. Without it, a script in the head runs before the body exists and can fail to find elements."},
     {t:"It stops the script from ever running", why:"Deferred scripts do run, just later."},
     {t:"It makes the script optional for old browsers", why:"`defer` is about timing, not optionality."},
     {t:"It lets you leave out the closing `<\/script>` tag", why:"`<script>` always needs its closing tag."}
   ]},
   /* ---- Lesson 4 · Headings, paragraphs and lists ---- */
   {id:"t2u2-q19", lesson:"t2u2-l3", level:1, q:"How should you choose between `<h2>` and `<h3>`?", options:[
     {t:"By the heading’s position in the page’s outline", ok:true, why:"Levels describe structure: an h3 is a subsection of the h2 above it. Size comes from CSS."},
     {t:"By how big you want the text", why:"Size is a default style that CSS can change; choosing by size breaks the outline."},
     {t:"Alternate them for variety", why:"Levels carry meaning; alternating would make nonsense of the outline."},
     {t:"Use `<h3>` for shorter headings", why:"Length doesn’t matter; position in the outline does."}
   ]},
   {id:"t2u2-q20", lesson:"t2u2-l3", level:2, q:"A page goes `<h1>`, `<h2>`, `<h4>`, `<h2>`. What’s the problem?", options:[
     {t:"It skips from h2 to h4; the h4 should be an h3", ok:true, why:"Going down, levels shouldn’t be skipped, or listeners may think they missed a section."},
     {t:"There must never be two h2s on a page", why:"Several h2s are normal: one per main section."},
     {t:"An h2 can’t follow an h4", why:"Going back up any number of levels is fine."},
     {t:"The h1 should come last", why:"The h1 is the main heading and normally comes first."}
   ]},
   {id:"t2u2-q21", lesson:"t2u2-l3", level:1, q:"Which list type fits the steps of a recipe?", options:[
     {t:"`<ol>`", ok:true, why:"Order matters in steps, so an ordered list is right, and its numbers stay correct when steps move."},
     {t:"`<ul>`", why:"Unordered lists are for sets where order doesn’t matter, such as ingredients."},
     {t:"Several `<p>` elements starting with “1.”, “2.”", why:"Typed numbers only look like a list; software sees separate paragraphs."},
     {t:"`<dl>`", why:"Description lists pair terms with descriptions; steps aren’t terms."}
   ]},
   {id:"t2u2-q22", lesson:"t2u2-l3", level:2, q:"Where does a nested list go?", options:[
     {t:"Inside the `<li>` it belongs to, after that item’s text", ok:true, why:"A list’s only children are `<li>` elements, so a sub-list is inside an item."},
     {t:"Directly inside the outer `<ul>`, between two `<li>` elements", why:"That’s invalid: a `<ul>` can only contain `<li>` elements directly."},
     {t:"After the outer list has closed", why:"Then it isn’t nested; it’s a separate list."},
     {t:"In the head", why:"Lists are visible content, so they belong in the body."}
   ]},
   {id:"t2u2-q24", lesson:"t2u2-l3", level:2, q:"When is `<br>` the right choice?", options:[
     {t:"For line breaks that are part of the content", ok:true, why:"For example, the lines of an address or a poem. That’s exactly its purpose."},
     {t:"To separate paragraphs", why:"Separate paragraphs need separate `<p>` elements."},
     {t:"To add some space above a heading or an image", why:"Spacing is a job for CSS."},
     {t:"To start a new list item", why:"List items are `<li>` elements."}
   ]},
   {id:"t2u2-q26", lesson:"t2u2-l3", level:3, q:"Oluwaseun’s recipe page shows the steps as separate paragraphs that start with “1.”, “2.” and “3.”. A member who uses a screen reader can’t tell how many steps there are. What should he change?", options:[
     {t:"Put the steps in an `<ol>`, with one `<li>` for each step", ok:true, why:"Then the screen reader announces a list and its number of items, and the browser numbers the steps itself. Typed numbers only look like a list."},
     {t:"Make the typed numbers bold", why:"Bold is only a look. The steps are still separate paragraphs, with no list to count."},
     {t:"Add the word “Step” before each number", why:"It helps a little when read aloud, but it’s still not a list: no item count, and no moving from item to item."},
     {t:"Put the paragraphs in a `<ul>`, keeping the typed numbers", why:"Paragraphs can’t be list items, and `<ul>` says the order doesn’t matter. Steps need an `<ol>` with `<li>` items and no typed numbers."}
   ]},
   {id:"t2u2-q27", lesson:"t2u2-l3", level:1, q:"What does WCAG 2.2 success criterion 1.3.1, “Info and Relationships”, ask for?", options:[
     {t:"Structure you can see must also exist in the code", ok:true, why:"Visible structure, like headings, lists and tables, must be marked up, so that software, such as screen readers, can pass it on."},
     {t:"Every page must have exactly six levels of headings", why:"Most pages use two or three levels; there’s no such rule."},
     {t:"Text must be at least 16 pixels", why:"WCAG has no fixed text-size rule; 1.3.1 is about structure."},
     {t:"Pages must load within a set time", why:"1.3.1 isn’t about speed."}
   ]},
   /* ---- Lesson 5 · Emphasis, quotations and dates ---- */
   {id:"t2u2-q23", lesson:"t2u2-l7", level:3, q:"Lucía writes a review of the breads at her bakery. She wants the product names, such as “Rye Round”, to catch the eye without making them more important than the rest of the text. Which element fits?", options:[
     {t:"`<b>Rye Round</b>`", ok:true, why:"`<b>` draws attention without adding importance. Product names in a review are one of its typical uses."},
     {t:"`<strong>Rye Round</strong>`", why:"`<strong>` means importance, seriousness or urgency, as in a warning. A product name isn’t more important than the rest."},
     {t:"`<em>Rye Round</em>`", why:"`<em>` is stress you would hear when speaking, which changes a sentence’s meaning. That isn’t the case here."},
     {t:"`<i>Rye Round</i>`", why:"`<i>` is for text in a different voice, such as a foreign phrase or a scientific name."}
   ]},
   {id:"t2u2-q25", lesson:"t2u2-l7", level:2, q:"Which element fits the title of a book mentioned in a review?", options:[
     {t:"`<cite>`", ok:true, why:"`<cite>` marks the title of a creative work: a book, film, song or article."},
     {t:"`<blockquote>`", why:"That’s for a long quotation, not a title."},
     {t:"`<abbr>`", why:"That’s for abbreviations."},
     {t:"`<h1>`", why:"A heading names a section of your page, not a work you mention."}
   ]},
   {id:"t2u2-q50", lesson:"t2u2-l7", level:1, q:"Which markup lets a screen reader pronounce the French phrase “joie de vivre” correctly?", options:[
     {t:"`<i lang=\"fr\">joie de vivre</i>`", ok:true, why:"`<i>` marks a phrase in a different voice, and `lang=\"fr\"` tells the screen reader to use French pronunciation."},
     {t:"`<i>joie de vivre</i>`", why:"The italics mark it as a different voice, but without `lang` the screen reader uses the page’s language, here English."},
     {t:"`<b>joie de vivre</b>`", why:"`<b>` only draws attention. Without `lang`, the phrase is still read with English pronunciation."},
     {t:"`<em>joie de vivre</em>`", why:"`<em>` is stress emphasis, and there is no `lang` to change the pronunciation."}
   ]},
   {id:"t2u2-q51", lesson:"t2u2-l7", level:2, q:"Kenji writes `<p>The sign said <q>“No dogs”</q>.</p>`, with quotation marks typed inside the `<q>`. What do visitors see?", options:[
     {t:"Two pairs of quotation marks around “No dogs”", ok:true, why:"`<q>` adds its own quotation marks, so the typed ones appear as well. He should remove the typed ones."},
     {t:"One pair of quotation marks, because the browser removes the typed ones", why:"The browser never removes text you typed. It adds its own marks as well."},
     {t:"“No dogs” in bold", why:"`<q>` doesn’t make text bold. It marks a short quotation and adds quotation marks."},
     {t:"An error message about the quotation marks", why:"Browsers don’t show error messages for HTML. Typed quotation marks are ordinary text."}
   ]},
   {id:"t2u2-q52", lesson:"t2u2-l7", level:2, q:"Hana’s page spells out “the Web Content Accessibility Guidelines (WCAG)” near the top, then uses “WCAG” several times later. Which element fits the later ones?", options:[
     {t:"`<abbr>WCAG</abbr>`", ok:true, why:"`<abbr>` marks an abbreviation. She already spelled it out in full the first time, as she should."},
     {t:"`<strong>WCAG</strong>`", why:"`<strong>` means importance. The word isn’t more important than the text around it."},
     {t:"`<time>WCAG</time>`", why:"`<time>` is for dates and times."},
     {t:"`<q>WCAG</q>`", why:"`<q>` is for a short quotation, and it would add quotation marks around the word."}
   ]},
   {id:"t2u2-q53", lesson:"t2u2-l7", level:2, q:"Kemi’s event page says `Doors open: <time datetime=\"2026-10-03\">3 October</time>`. What does `datetime` add?", options:[
     {t:"A version of the date that software, such as a calendar, can read without guessing", ok:true, why:"The page still shows “3 October”. `datetime` gives software the exact date, written year, month, day."},
     {t:"It shows the date in each visitor’s own format", why:"The attribute isn’t displayed at all. Visitors see the text between the tags."},
     {t:"It makes the date bold", why:"`<time>` doesn’t change the look; it adds meaning for software."},
     {t:"It counts down to the event", why:"HTML alone can’t count. `datetime` is only a label for software."}
   ]},
   /* ---- Lesson 6 · Links ---- */
   {id:"t2u2-q28", lesson:"t2u2-l4", level:2, q:"From `events/quiz.html`, which `href` reaches `index.html` at the top of the site?", options:[
     {t:"`../index.html`", ok:true, why:"`..` goes up one folder, from events to the top, where index.html is."},
     {t:"`index.html`", why:"That looks in the events folder, where there’s no index.html."},
     {t:"`events/index.html`", why:"From inside events, this looks for events/events/index.html."},
     {t:"`.index.html`", why:"A single dot with no slash is part of a file name, not a path step."}
   ]},
   {id:"t2u2-q29", lesson:"t2u2-l4", level:1, q:"Kenji links to his café’s lunch menu, which is a PDF file of 300 KB. Which link text is best?", options:[
     {t:"“Lunch menu (PDF, 300 KB)”", ok:true, why:"It makes sense out of context, and it warns that the link opens a file, with its size."},
     {t:"“Lunch menu”", why:"It says where the link goes, but it doesn’t warn people that it opens a PDF file rather than a page."},
     {t:"“Link to our lunch menu”", why:"Screen readers already announce “link”, so the word only adds noise."},
     {t:"“lunch-menu-v2.pdf”", why:"A file name is hard to listen to and doesn’t say clearly what the file is."}
   ]},
   {id:"t2u2-q30", lesson:"t2u2-l4", level:1, q:"What does `<a href=\"#prices\">` link to?", options:[
     {t:"The element with `id=\"prices\"` on the same page", ok:true, why:"A fragment on its own points to an id on the current page."},
     {t:"A file called prices.html", why:"That would be `href=\"prices.html\"`."},
     {t:"A site called prices.com", why:"An external site needs a full address starting with https://."},
     {t:"Nothing: # links are broken", why:"Fragment links work whenever an element with the matching id exists."}
   ]},
   {id:"t2u2-q35", lesson:"t2u2-l4", level:3, q:"Tomás adds `target=\"_blank\"` to every link on his volunteer site “so people don’t leave”. Several older volunteers say the Back button “stopped working”. What’s the best advice?", options:[
     {t:"Open links in the same tab unless there’s a good reason", ok:true, why:"A new tab breaks the Back button and can confuse people. Use new tabs only for good reasons, and say so in the link text: “(opens in new tab)”."},
     {t:"Keep it, and tell the volunteers to use the tab bar instead", why:"The problem is caused by the design, not the people. Taking away the Back button makes the site harder for everyone."},
     {t:"Add `rel=\"noopener\"` and the Back button will work", why:"`noopener` is about security; it doesn’t give the new tab the old page’s history."},
     {t:"Make every link bold, so people notice them", why:"Bold doesn’t change where a link opens. The new tabs are the problem."}
   ]},
   {id:"t2u2-q54", lesson:"t2u2-l4", level:2, q:"Priya writes `<a href=\"www.example.org\">Our partner</a>`. The link breaks. Why?", options:[
     {t:"Without `https://`, the browser treats it as a path on her own site", ok:true, why:"An address without a scheme is relative. The browser looks for a folder or file called www.example.org on Priya’s site. Write `https://www.example.org`."},
     {t:"The link text must be the same as the address", why:"Link text should say where the link goes, in words. It doesn’t have to match the address."},
     {t:"Addresses that start with www need `mailto:`", why:"`mailto:` is only for email addresses."},
     {t:"Links to other sites need `target=\"_blank\"`", why:"New tabs are optional, and usually best avoided. The missing `https://` is the problem."}
   ]},
   {id:"t2u2-q55", lesson:"t2u2-l4", level:2, q:"Ana’s heading is `<h2 id=\"#hours\">Opening hours</h2>` and her link is `<a href=\"#hours\">Opening hours</a>`. The link doesn’t jump to the heading. What’s wrong?", options:[
     {t:"The `#` belongs only in the link; the id should be `hours`", ok:true, why:"The fragment `#hours` points to `id=\"hours\"`. With the # inside the id too, they no longer match."},
     {t:"The link needs `../` before the #", why:"`../` goes up a folder. A fragment on its own already stays on the same page."},
     {t:"An id must be a number", why:"An id can be a word, and words are easier to read."},
     {t:"Headings can’t be link targets", why:"Any element with an id can be a link target. Headings are the most common ones."}
   ]},
   /* ---- Lesson 7 · Images ---- */
   {id:"t2u2-q31", lesson:"t2u2-l8", level:2, q:"What’s the difference between `alt=\"\"` and no alt attribute at all?", options:[
     {t:"Empty alt marks it as decorative; missing alt is an omission", ok:true, why:"Empty alt tells screen readers to skip the image; with no alt, some read the file name instead. Empty alt is a deliberate choice; missing alt is an omission, and validators flag it."},
     {t:"There’s no difference", why:"MDN notes that with no alt, some screen readers announce the file name; empty alt tells them to skip."},
     {t:"Empty alt hides the image from sighted visitors", why:"The image still shows; alt only affects the text alternative."},
     {t:"Missing alt is better for search engines, so pages rank higher", why:"Search engines use alt text to understand images; leaving it out gives them nothing."}
   ]},
   {id:"t2u2-q32", lesson:"t2u2-l8", level:3, q:"Ana’s site logo is an image inside a link to the home page, with `alt=\"\"`. A screen reader user hears “link” with no name, or the web address read out. What’s the fix?", options:[
     {t:"Give the image alt text that names the destination", ok:true, why:"For an image link, the alt becomes the link’s name, such as `alt=\"Riverside Café home\"`. An empty alt leaves the link without a name."},
     {t:"Add `title=\"Home\"` to the image", why:"`title` is announced inconsistently and shown only when a mouse points at it; alt is the reliable fix."},
     {t:"Remove the alt attribute completely, so it isn’t empty", why:"Then some screen readers read the file name, which is no better."},
     {t:"Rename the image file to riverside-cafe-home.png", why:"Screen readers use the alt, not the file name, when alt is there. The empty alt is the problem."}
   ]},
   {id:"t2u2-q33", lesson:"t2u2-l8", level:2, q:"Why give an image its real `width` and `height`?", options:[
     {t:"So the page doesn’t jump as the image loads", ok:true, why:"The browser uses the two numbers to work out the shape and reserve the right space before the image loads, preventing layout shift."},
     {t:"To make a large file download faster", why:"The full file still downloads. Resize the file itself to make it smaller."},
     {t:"Because the image won’t show on the page without them", why:"Images show without them, but the page may jump as they load."},
     {t:"To stop people zooming in on the image", why:"They don’t affect zoom."}
   ]},
   {id:"t2u2-q34", lesson:"t2u2-l8", level:1, q:"Which format suits a photo of a market stall?", options:[
     {t:"JPEG, or WebP or AVIF for smaller files", ok:true, why:"Photos suit lossy formats, which keep files small with little visible loss."},
     {t:"SVG", why:"SVG draws shapes from instructions; it isn’t suited to photographs."},
     {t:"A screenshot of the photo, saved as PNG", why:"A screenshot adds nothing, and PNG makes photos much larger files than needed."},
     {t:"PNG, always", why:"PNG works, but it is lossless, so photos become much larger files than necessary."}
   ]},
   {id:"t2u2-q36", lesson:"t2u2-l8", level:3, q:"Mei wants to use a Creative Commons BY photo from Wikimedia Commons on her hiking club’s site. What does the license require?", options:[
     {t:"Credit: title, author, source and license", ok:true, why:"CC BY allows reuse with attribution, for example in a caption. The TASL pattern covers what’s needed."},
     {t:"Nothing at all", why:"That’s CC0 or public domain. CC BY requires credit."},
     {t:"Paying a fee to the photographer", why:"Creative Commons licenses are free to use under their conditions."},
     {t:"Linking `src` directly to the Wikimedia file instead of copying it", why:"Hotlinking doesn’t replace attribution and makes her page depend on another server."}
   ]},
   {id:"t2u2-q56", lesson:"t2u2-l8", level:2, q:"Under a photo of raised vegetable beds, Ana’s `<figcaption>` says “Volunteers built the beds in April.” What should the photo’s alt say?", options:[
     {t:"What the photo shows, such as “Raised vegetable beds with bean poles”", ok:true, why:"The alt replaces the image; the caption adds the story. They shouldn’t repeat each other."},
     {t:"The same words as the caption", why:"Screen reader users would hear the same sentence twice and still not know what the photo shows."},
     {t:"Nothing (`alt=\"\"`), because there is a caption", why:"The photo is content, not decoration, and the caption doesn’t describe what it shows."},
     {t:"“Photo of a garden”", why:"“Photo of” repeats what screen readers already say, and “a garden” leaves out what matters."}
   ]},
   /* ---- Lesson 8 · Page regions ---- */
   {id:"t2u2-q37", lesson:"t2u2-l5", level:1, q:"How many visible `<main>` elements should a page have?", options:[
     {t:"One", ok:true, why:"`<main>` holds the content unique to the page; there’s one visible main per page."},
     {t:"One per section", why:"Sections go inside main; they don’t each get their own."},
     {t:"None: it’s optional decoration", why:"It’s optional to the browser, but it creates the main landmark people jump to."},
     {t:"As many as there are articles", why:"Articles are inside the single main."}
   ]},
   {id:"t2u2-q38", lesson:"t2u2-l5", level:2, q:"A block of “related posts” links beside a blog post belongs in which element?", options:[
     {t:"`<aside>`", ok:true, why:"Related but separate content is complementary: `<aside>`."},
     {t:"`<main>`", why:"The post is the main content; the related links are secondary."},
     {t:"`<header>`", why:"The header is for introductory content such as the site name."},
     {t:"`<table>`", why:"Tables are for data in rows and columns, not a box of links."}
   ]},
   {id:"t2u2-q57", lesson:"t2u2-l5", level:2, q:"A blog post is wrapped in `<article>`, and it starts with `<header><h2>Seed swap</h2><p>11 April</p></header>`. Is this header the page’s banner landmark?", options:[
     {t:"No: a header inside an article belongs to that article", ok:true, why:"Only a header that isn’t inside main, article, section, aside or nav becomes the banner. Here it is the article’s own title area."},
     {t:"Yes: every header is the banner", why:"Only the page’s top-level header is the banner. A page can have many headers."},
     {t:"Yes, because it contains a heading", why:"Containing a heading doesn’t matter. Where the header is decides whether it’s the banner."},
     {t:"No, because headers aren’t allowed inside articles", why:"They are allowed and common, for a post’s title and date."}
   ]},
   {id:"t2u2-q58", lesson:"t2u2-l5", level:1, q:"When is `<div>` the right choice?", options:[
     {t:"When you need a wrapper for styling and no meaningful element fits", ok:true, why:"A div has no meaning, so it is the honest choice only when nothing else describes the content."},
     {t:"For the page’s main content", why:"That is `<main>`, which screen readers can jump to."},
     {t:"For the site’s menu of links", why:"That is `<nav>`, which becomes the navigation landmark."},
     {t:"For a complete blog post", why:"A piece that makes sense on its own is an `<article>`."}
   ]},
   {id:"t2u2-q59", lesson:"t2u2-l5", level:2, q:"How do region elements such as `<header>`, `<main>` and `<footer>` change the way a page looks?", options:[
     {t:"Hardly at all: their value is in what they tell software", ok:true, why:"They look like plain boxes. Screen readers use them as landmarks, and CSS can style them later."},
     {t:"They add colored boxes around each region", why:"Browsers add no colors or borders for them. CSS does that, if you want it."},
     {t:"They make the text in each region larger", why:"Text size comes from the elements inside, such as headings, and from CSS."},
     {t:"They hide the header and footer on phones", why:"Nothing is hidden. They only mark what each region is."}
   ]},
   {id:"t2u2-q60", lesson:"t2u2-l5", level:3, q:"Fatima’s café page has the site menu at the top. Further down, one paragraph contains a link to a map. Which links belong in a `<nav>`?", options:[
     {t:"Only the site menu", ok:true, why:"`<nav>` is for the main sets of navigation links. A single link inside a sentence stays in its paragraph."},
     {t:"Both the site menu and the map link", why:"Wrapping every link in nav would fill the page with navigation landmarks and make the real menu harder to find."},
     {t:"Only the map link", why:"The site menu is exactly what `<nav>` is for."},
     {t:"Neither: links never go in a `<nav>`", why:"A nav holds links; that is its whole job."}
   ]},
   /* ---- Lesson 9 · Data tables ---- */
   {id:"t2u2-q39", lesson:"t2u2-l9", level:1, q:"What does `<th scope=\"col\">Price</th>` tell a screen reader?", options:[
     {t:"“Price” is the header for the cells in its column", ok:true, why:"Then each price is announced with its column header."},
     {t:"“Price” is a normal data cell", why:"`<th>` marks a header; `<td>` is for data."},
     {t:"The column should be sorted by price", why:"`scope` describes relationships; it doesn’t sort."},
     {t:"Price is the table’s caption", why:"The caption goes in `<caption>`, first inside `<table>`."}
   ]},
   {id:"t2u2-q40", lesson:"t2u2-l9", level:3, q:"Dmitri lays out his whole page with an invisible table: logo in one cell, menu in another, text in a third. What’s the main problem?", options:[
     {t:"It confuses screen readers and won’t adapt to phones", ok:true, why:"These are MDN’s reasons against layout tables: screen readers may announce it as a data table, it’s hard to maintain, and it won’t adapt to phones. CSS layout does the job properly."},
     {t:"Tables can’t contain images", why:"Table cells can contain images; the problem is using tables for layout at all."},
     {t:"Browsers no longer support tables", why:"Tables are fully supported, for data."},
     {t:"Nothing, as long as the table has a caption describing it", why:"A caption would make it worse: it would announce a layout as if it were data."}
   ]},
   {id:"t2u2-q61", lesson:"t2u2-l9", level:1, q:"Where does a table’s `<caption>` go?", options:[
     {t:"First inside `<table>`, before the first row", ok:true, why:"The caption is the table’s title, so it comes first and tells everyone what the table is."},
     {t:"After `</table>`", why:"Outside the table, it isn’t connected to the table at all."},
     {t:"Inside the first `<td>`", why:"A cell holds data. The caption belongs to the whole table."},
     {t:"In the page’s `<head>`", why:"The head holds information about the page. A caption is visible content."}
   ]},
   {id:"t2u2-q62", lesson:"t2u2-l9", level:1, q:"What does `<tr>` mark in a table?", options:[
     {t:"One row", ok:true, why:"`tr` stands for table row. The cells of the row go inside it."},
     {t:"One data cell", why:"A data cell is `<td>`."},
     {t:"One header cell", why:"A header cell is `<th>`."},
     {t:"The table’s title", why:"The title is `<caption>`."}
   ]},
   {id:"t2u2-q63", lesson:"t2u2-l9", level:2, q:"In a table of train times, the first column lists one station on each row. How should each station name be marked up?", options:[
     {t:"`<th scope=\"row\">`", ok:true, why:"Each station names its row, so it is a row header. Then a time can be announced with its station."},
     {t:"`<td><b>…</b></td>`", why:"Bold only looks like a header. Software still sees an ordinary data cell."},
     {t:"`<th scope=\"col\">`", why:"`col` says the cell names a column. The stations name rows."},
     {t:"`<caption>`", why:"A table has one caption, its title. It can’t name each row."}
   ]},
   {id:"t2u2-q64", lesson:"t2u2-l9", level:3, q:"Kenji’s table has `<th>` cells in its first row, but no `scope`. To make sure each data cell can be announced with its column header, what should he add?", options:[
     {t:"`scope=\"col\"` on each header cell in the first row", ok:true, why:"`scope=\"col\"` says that each header names its column, so a screen reader can announce it with every cell below."},
     {t:"A `<caption>`", why:"A caption names the whole table. It doesn’t connect cells to their headers."},
     {t:"Bold text in the first row", why:"The cells are already `<th>`. Bold changes only the look."},
     {t:"An extra empty row under the headers", why:"An empty row adds a row of nothing. It doesn’t connect anything."}
   ]},
   /* ---- Lesson 10 · Forms ---- */
   {id:"t2u2-q06", lesson:"t2u2-l10", level:2, q:"Kenji wants an unchecked checkbox and writes `<input type=\"checkbox\" checked=\"false\">`. What do visitors see?", options:[
     {t:"A checked checkbox, because `checked` is a boolean attribute and is present", ok:true, why:"Boolean attributes are on whenever they’re present, whatever the value. Remove `checked` to leave the box unchecked."},
     {t:"An unchecked checkbox, because the value is false", why:"The value of a boolean attribute is ignored; only its presence matters."},
     {t:"An error message", why:"Browsers don’t show error messages for HTML. A validator would report the odd value, though."},
     {t:"No checkbox at all", why:"The input still appears; the attribute only affects whether it starts checked."}
   ]},
   {id:"t2u2-q41", lesson:"t2u2-l10", level:2, q:"What connects a `<label>` to an `<input>`?", options:[
     {t:"The label’s `for` matches the input’s `id`", ok:true, why:"Then tapping the label focuses the input, and screen readers announce the label. Wrapping the input inside the label also works."},
     {t:"The label’s `for` matches the input’s `name`", why:"`for` points to `id`; `name` is for the submitted data."},
     {t:"Placing them on the same line", why:"Visual position doesn’t create a connection in the code."},
     {t:"A `placeholder` with the same words", why:"A placeholder isn’t a label and disappears as people type."}
   ]},
   {id:"t2u2-q42", lesson:"t2u2-l10", level:2, q:"Which input type gives a phone keypad but does no format checking?", options:[
     {t:"`type=\"tel\"`", ok:true, why:"Phone formats differ so much by country that browsers don’t validate them."},
     {t:"`type=\"email\"`", why:"Email fields do check the format, for an @ and more."},
     {t:"`type=\"url\"`", why:"URL fields check that the value looks like a full address."},
     {t:"`type=\"date\"`", why:"Date fields give a date picker, not a keypad."}
   ]},
   {id:"t2u2-q43", lesson:"t2u2-l10", level:3, q:"Fatima added `required` and `type=\"email\"` to her sign-up form and says, “Now nobody can send bad data.” Is she right?", options:[
     {t:"No: the checks can be bypassed", ok:true, why:"Browser checks help honest visitors but can be bypassed, so whatever receives the data must check it too. MDN: you need both client-side and server-side validation."},
     {t:"Yes: browsers always enforce `required`", why:"Anyone can send data without using the form, or edit the page in developer tools."},
     {t:"Yes, but only on phones", why:"There’s no difference by device; client checks are bypassable everywhere."},
     {t:"No: `required` only works in one browser", why:"`required` works in all current browsers; the issue is that it can be bypassed."}
   ]},
   {id:"t2u2-q65", lesson:"t2u2-l10", level:2, q:"Kenji’s form has two radio buttons, Morning and Afternoon, but visitors can choose both. What’s the most likely cause?", options:[
     {t:"The two buttons have different `name` values", ok:true, why:"Radio buttons form a group only when they share the same `name`. Then choosing one clears the other."},
     {t:"Neither button has `checked`", why:"`checked` only chooses which button starts selected. It doesn’t make a group."},
     {t:"They should be checkboxes", why:"Checkboxes allow several choices, which is the opposite of what he wants."},
     {t:"Their labels are missing", why:"Labels matter, but they don’t decide whether buttons form a group. The `name` does."}
   ]},
   {id:"t2u2-q66", lesson:"t2u2-l10", level:1, q:"Which attribute makes a form field grayed out, so that nobody can use it?", options:[
     {t:"`disabled`", ok:true, why:"`disabled` is a boolean attribute: when it is present, the field is turned off."},
     {t:"`required`", why:"`required` means the field must be filled in before the form is sent."},
     {t:"`checked`", why:"`checked` makes a checkbox or radio button start selected."},
     {t:"`placeholder`", why:"A placeholder is gray hint text inside an empty box. The field still works."}
   ]},
   /* ---- Lesson 11 · Checking your page ---- */
   {id:"t2u2-q44", lesson:"t2u2-l11", level:2, q:"Ana pastes her page into the validator and gets 14 errors. She fixes only the first one, an unclosed `<p>`, and checks again. Now there are 3. Why did so many disappear?", options:[
     {t:"Many later messages were caused by that one early mistake", ok:true, why:"One unclosed element can confuse everything after it, so it causes a chain of messages. That’s why you fix the first error first."},
     {t:"The validator only shows a few errors at a time", why:"It lists every error it finds in the code you paste."},
     {t:"The validator stopped checking after the first fix", why:"It checks the whole page every time you press Check."},
     {t:"Her browser fixed the other errors", why:"The validator checks the code you paste. The browser isn’t involved, and its repairs never change your file."}
   ]},
   {id:"t2u2-q45", lesson:"t2u2-l11", level:2, q:"Which of these problems does the W3C validator report?", options:[
     {t:"An `<h2>` followed straight away by an `<h4>`", ok:true, why:"Skipping a heading level going down is reported as an error."},
     {t:"`alt=\"photo\"` on a photo of a cake", why:"The alt attribute is there, so the code follows the rules. Judging whether it is useful takes a person."},
     {t:"A link whose text is “click here”", why:"The code is valid. Whether link text makes sense is a human check."},
     {t:"Headings that don’t describe their sections", why:"A validator can’t judge what words mean. Reading the headings as a table of contents is a human check."}
   ]},
   {id:"t2u2-q67", lesson:"t2u2-l11", level:1, q:"What should you paste into the validator’s **Validate by Direct Input** box?", options:[
     {t:"The whole page, from the doctype to `</html>`", ok:true, why:"The validator needs the complete page to check things like the doctype and the title."},
     {t:"Only the part inside `<body>`", why:"Then the validator would report a missing doctype and title, which are only missing from what you pasted."},
     {t:"Only the line you think is wrong", why:"Many mistakes depend on what comes before and after. Paste the whole page."},
     {t:"The page’s web address", why:"Addresses go in **Validate by URI**, for pages that are already online."}
   ]},
   {id:"t2u2-q68", lesson:"t2u2-l11", level:2, q:"A validator message is labeled **Warning**, not **Error**. What does that mean?", options:[
     {t:"It’s advice: read it, but the code doesn’t break a rule", ok:true, why:"Errors break the rules of HTML. Warnings and Info notes point out things worth a look."},
     {t:"The page won’t open in browsers", why:"Even pages with errors open in browsers; browsers repair what they can."},
     {t:"It means the same as an error", why:"The validator uses different labels on purpose. Only errors break the rules."},
     {t:"The validator couldn’t read the page", why:"Then it couldn’t list anything. A warning is about one part of your code."}
   ]},
   {id:"t2u2-q69", lesson:"t2u2-l11", level:1, q:"Why does the five-minute check include pressing the Tab key again and again on a computer?", options:[
     {t:"To check that people who use a keyboard can reach every link and field", ok:true, why:"Many people can’t use a mouse or a touch screen. Tab moves from one link or field to the next, so you can check that nothing is out of reach."},
     {t:"To check the spelling of the page", why:"Tab moves between links and fields; it doesn’t check spelling."},
     {t:"To send the page to the validator", why:"The validator needs the code pasted in or an address."},
     {t:"To see how the page looks on a phone", why:"For that you use a phone or the device toolbar in the developer tools."}
   ]},
   {id:"t2u2-q70", lesson:"t2u2-l11", level:3, q:"The validator finds an unclosed `<strong>` on Kenji’s page, which looked fine before. Why is it still worth fixing?", options:[
     {t:"The browser’s repair can change the structure that screen readers, CSS and JavaScript work with", ok:true, why:"Browsers repair by their own rules. The repaired page can carry bold into the wrong places, or behave strangely when styles and scripts are added."},
     {t:"It isn’t worth fixing, because the page looks fine", why:"Looking fine today doesn’t mean the structure is right, or that it will stay fine when CSS is added."},
     {t:"Unclosed tags make pages download much more slowly", why:"A few missing characters don’t change download speed in any way people notice."},
     {t:"Search engines refuse to list pages with any validator error", why:"Search engines don’t reject pages for HTML errors. The problem is the hidden change in structure."}
   ]}
  ]
});

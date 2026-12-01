/* Track 2 · Unit 3 · Styling with CSS */
ICA.addUnit({
  id:"t2u3", track:"t2", n:3, title:"Styling with CSS", icon:"🎨",
  blurb:"How CSS turns plain HTML into a designed page. In twelve short lessons you write real CSS from the first lesson, on a phone or a computer. You learn rules and selectors, and why one style wins over another. You choose colors and text that everyone can read, and you learn the box that every element is in. Then you lay out rows and grids that fit a phone and a wide screen alike.",
  goals:[
    "Write CSS rules with type, class, id, descendant and grouped selectors, and link a stylesheet the recommended way",
    "Work out which rule wins a conflict using source order, specificity and inheritance, and check it in DevTools",
    "Choose colors that meet WCAG contrast minimums, set up a font stack, and size text in rem so it respects the reader’s settings",
    "Predict an element’s size from its content, padding, border and margin, and center a block on the page",
    "Lay out rows with flexbox and grids with grid, and make a page responsive with the viewport tag, relative units and mobile-first media queries"
  ],
  read:[
    {book:"mdn", where:"Core modules → “CSS styling basics” (What is CSS?, Getting started with CSS, Basic CSS selectors, Combinators, The box model, Handling conflicts, CSS values and units, Debugging CSS)", note:"MDN’s own beginner pathway, with small “Test your skills” exercises along the way that you can do in the browser."},
    {book:"mdn", where:"Core modules → “CSS text styling” (Fundamental text and font styling, Web fonts)"},
    {book:"mdn", where:"Core modules → “CSS layout” (Flexbox, CSS grid layout, Responsive web design, Media query fundamentals)", note:"The Floats and Positioning pages in the same module are worth a look later. Floats are no longer the main way to lay out pages, and this unit does not cover positioning."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Your first CSS rule ===================== */
  {id:"t2u3-l1", title:"Your first CSS rule", minutes:60,
   goals:[
     "Say what CSS does and what HTML does",
     "Name the parts of a CSS rule: selector, declaration, property and value",
     "Write CSS inside a `<style>` element in the Web Lab and see the result",
     "Use six everyday properties: `color`, `background-color`, `font-size`, `font-weight`, `font-style` and `text-align`"
   ],
   hook:{q:"A page has no CSS of its own. Its main heading is still big and bold, and its links are blue. Where does that look come from?", options:["The `<h1>` tag contains the size and the color","The browser’s own built-in styles","The web server adds a style to each page","The font file decides it"], answer:1, reveal:"**The browser’s own built-in styles.** Every browser has a small stylesheet of its own. It makes headings big and bold and links blue and underlined. HTML only says what each part **is**. In this lesson you write your first CSS rule and change that look yourself."},
   learn:[
    {h:"What CSS is for", body:[
      {lead:"HTML says what each part of a page is. CSS says how it should look."},
      "**Time for this lesson:** about 15 minutes of reading and about 45 minutes of practice. The practice includes three short **Your turn** tasks, a Lab challenge, the Try questions, the check questions and a small Apply task. Every hands-on task **works on a phone**.",
      "In Unit 2 you wrote HTML: headings, paragraphs, lists, links. Even without any styling, the page has a look. Headings are big and bold. Links are blue and underlined. Everything runs down the left side in one font. That look comes from the browser’s own built-in styles, which every browser applies to every page.",
      "[[css|CSS]] (Cascading Style Sheets) is the language you use to change that look: colors, fonts, sizes, spacing, and where boxes appear on the screen. Think of a café’s menu. The HTML is the text of the menu: the title, the dishes, the prices. The CSS is the café’s house style: which font, which colors, how much space around each part. You can change the house style without rewriting a single dish.",
      "That separation is useful. One set of CSS can style a hundred pages, so a community garden group can change its whole site’s colors in one place. And the HTML stays clean and meaningful, which helps screen readers, search engines and anyone who edits it later.",
      {key:"HTML for meaning and structure. CSS for the look."}
    ]},
    {h:"The parts of a rule", body:[
      "CSS is written as [[rule|rules]]. Here is one:",
      {code:"h1 {\n  color: teal;\n  font-size: 32px;\n}", lang:"css", cap:"Makes every `<h1>` on the page teal (a blue-green) and 32 pixels tall."},
      "Read it from the top:",
      {ol:[
        "`h1` is the [[selector]]. It picks **which elements** the rule styles: here, every `<h1>` on the page.",
        "The curly braces `{` and `}` open and close the **declaration block**: the list of changes.",
        "`color: teal;` is one [[declaration]]. `color` is the [[property]]: the thing you change. `teal` is the [[css-value|value]]: what you change it to. A colon `:` joins them.",
        "A semicolon `;` ends each declaration. `font-size: 32px;` is the second one.",
        "`px` means pixels, a small fixed length. Normal text in a browser is 16px, so 32px is twice that size. Lesson 7 shows a unit that suits text better."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-rose" x="10" y="14" width="112" height="32" rx="6" stroke-width="2"/><text x="66" y="35" text-anchor="middle">.menu-price</text><text x="132" y="35">{</text><text class="s" x="160" y="27">selector: which</text><text class="s" x="160" y="42">elements to style</text><rect class="d-ink" x="22" y="62" width="160" height="72" rx="8" stroke-width="1.5" stroke-dasharray="5 4"/><rect class="d-lup" x="30" y="70" width="58" height="32" rx="6" stroke-width="2"/><text x="59" y="91" text-anchor="middle">color</text><text x="94" y="91">:</text><rect class="d-sage" x="104" y="70" width="56" height="32" rx="6" stroke-width="2"/><text x="132" y="91" text-anchor="middle">teal</text><text x="166" y="91">;</text><text class="s" x="59" y="122" text-anchor="middle">property</text><text class="s" x="132" y="122" text-anchor="middle">value</text><text x="194" y="90">one declaration</text><text class="s" x="194" y="106">property: value;</text><rect class="d-panel" x="30" y="148" width="152" height="32" rx="6" stroke-width="1.5"/><text x="106" y="169" text-anchor="middle">font-weight: bold;</text><text x="194" y="162">another</text><text x="194" y="177">declaration</text><text x="10" y="210">}</text><text class="s" x="10" y="240">Everything between { and } is the</text><text class="s" x="10" y="256">declaration block. Selector + block = a rule.</text><text class="s" x="10" y="280">A colon joins property and value;</text><text class="s" x="10" y="296">a semicolon ends each declaration.</text></svg>', alt:"A CSS rule taken apart. The selector .menu-price, outlined in rose, is followed by an opening brace. Inside, a dashed outline surrounds one declaration: the property color in a lupine box, a colon, the value teal in a sage box, and a semicolon. Below it is another declaration, font-weight: bold;, then the closing brace. Notes say everything between the braces is the declaration block, and a selector plus its block is a rule.", cap:"The parts of a rule. This selector starts with a dot; Lesson 2 explains what the dot means."},
      "Spaces and line breaks between the parts don’t matter to the browser: `h1{color:teal}` works too. But one declaration per line, indented by two spaces, is much easier to read and to fix. This unit always writes CSS that way.",
      "Property names and values must be spelled exactly as CSS defines them. CSS uses American spelling: `color`, not `colour`; `center`, not `centre`. A selector like `h1` that names an HTML element is called a **type selector**. It styles every element of that type."
    ]},
    {h:"Where to type CSS for now: the style element", body:[
      "CSS needs a place on the page. The simplest place is a `<style>` element. Everything between `<style>` and `</style>` is CSS, not HTML:",
      {code:'<style>\nh1 {\n  color: teal;\n}\n</style>\n<h1>Green Corner Garden</h1>\n<p>We grow vegetables together every weekend.</p>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      "On a finished website, the `<style>` element goes inside the page’s `<head>`. Lesson 3 shows that, and the better choice for real sites: a separate CSS file. The Web Lab puts everything you type into the page’s body, and browsers still apply a `<style>` element there. So for practice, you write the `<style>` element at the top of the HTML box.",
      {tip:"**Your scratch page.** The CSS challenges in the Web Lab only let you change their CSS, not their HTML. For free practice, this unit uses the HTML challenge **Your first page** as a scratch page, as Unit 1 did. Whatever you type there replaces what was there before. **Start again** brings back the challenge’s first line."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {ol:[
        "Open the Web Lab challenge **Your first page** (the **Try in Web Lab** link above the code, or the Practice link below).",
        "Tap **Start again**. The editor now shows only one line, a note that starts with `<!--`. Leave it there.",
        "Under that line, type the seven lines from the box above. Use the Lab’s symbol keys for `<`, `>`, `/`, `{`, `}`, `:` and `;`. The two spaces before `color` are optional: tap **⇥** once to type them.",
        "Look at the **Preview**. You should see **Green Corner Garden** in teal, a blue-green. The paragraph stays in the normal dark gray.",
        "Change `teal` to `crimson`. The heading should turn deep red as you type. Then change it back to `teal`."
      ]},
      "If the heading stays black, look for a missing `}` or a typing mistake in `color`. If you see the CSS printed as text on the page, check that you typed `<style>` and `</style>` exactly.",
      {lab:"wl-first-page", t:"Scratch page: Your first page (works on a phone)"}
    ]},
    {h:"Six properties to start with", body:[
      "There are hundreds of CSS properties, but a few do most of the everyday work. This unit uses these six from the start:",
      {table:[
        ["Property","What it changes","Example values"],
        ["`color`","The color of the text","`teal`, `navy`, `crimson`"],
        ["`background-color`","The color behind the element","`lightyellow`, `honeydew`"],
        ["`font-size`","The size of the text","`20px`, `32px`"],
        ["`font-weight`","How thick the letters are","`bold`, `normal`"],
        ["`font-style`","Slanted or upright letters","`italic`, `normal`"],
        ["`text-align`","Where lines of text start","`left`, `center`, `right`"]
      ]},
      "Colors like `teal` and `crimson` are **named colors**. CSS knows more than 140 names, from `black` to `papayawhip`. Lesson 6 shows other ways to write colors.",
      "A rule can hold as many declarations as you like, and a stylesheet can hold as many rules as you like:",
      {code:"h1 {\n  color: teal;\n  background-color: lightyellow;\n  text-align: center;\n}\n\np {\n  font-size: 20px;\n  font-style: italic;\n}", lang:"css", cap:"The heading is teal on a pale yellow band and centered. Every paragraph is 20px and italic."},
      "The heading’s yellow band reaches across the whole width of the page. That is normal: a heading’s box is as wide as the page, even if its words are short. Lesson 8 explains these boxes.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {ol:[
        "Stay in your scratch page. Inside the `h1` rule, after `color: teal;`, add two new lines: `background-color: lightyellow;` and `text-align: center;`.",
        "The Preview should show the heading centered, on a pale yellow band that runs across the page.",
        "Under the `h1` rule but still before `</style>`, add a second rule for `p` with `font-size: 20px;` and `font-style: italic;`.",
        "The paragraph should grow a little and lean to the right. The heading should not change.",
        "Now type `colour` instead of `color` in the `h1` rule. The heading turns dark again, because the browser doesn’t know that property. Change it back."
      ]}
    ]},
    {h:"A first Lab challenge", body:[
      "Lab challenges check your work for you. The first CSS challenge asks for one rule. Its HTML is given and read-only, so you only write CSS in the **CSS** box.",
      "The challenge uses a **hex code**, `#8b3a3a`, instead of a color name. A hex code is a `#` followed by six digits and letters. It names one exact color, here a warm brick red. Lesson 6 explains how to read hex codes. For now, copy it exactly, with the `#` at the front.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "Open the challenge **Color a heading** (link below).",
        "Read the HTML box by tapping **HTML (given)**. It has an `h1` that says Café Lumen, a paragraph and a list.",
        "Tap **CSS**. Delete the comment line `/* your CSS here */` or leave it: the browser ignores it either way (Lesson 3 explains comments).",
        "Write a rule for `h1` that sets `color` to `#8b3a3a`. Use the same shape as before: selector, `{`, the declaration, `}`.",
        "In the Preview, Café Lumen should turn brick red. Press **Check**. You should see a ✓ message and two green ticks."
      ]},
      {lab:"wl-color", t:"Challenge: Color a heading (works on a phone)"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“HTML decides how text looks.”** HTML says what each part is. The browser’s built-in styles give the first look, and your CSS changes it.",
        "**“A rule can style only one element.”** A type selector such as `p` styles every paragraph on the page at once.",
        "**“The spaces and line breaks are part of the rule.”** The browser ignores them. They are there to help people read the code.",
        "**“British spellings work too.”** CSS only understands `color` and `center`. (Color names are one small exception: `grey` and `gray` both work.)",
        "**“I need to install something to write CSS.”** You just wrote CSS in the Web Lab, in a browser."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l1-x1", type:"match", q:"Here’s a rule from a bakery’s stylesheet: `.menu-price { color: teal; }`. Match each piece to its name.", after:1, pairs:[
      [".menu-price","Selector","It comes before the braces and picks which elements the rule applies to: here, everything with the class `menu-price`."],
      ["color","Property","The property names what you’re changing. It comes before the colon."],
      ["teal","Value","The value is what you set the property to. It comes after the colon."],
      ["color: teal;","Declaration","A property, a colon, a value and a semicolon together make one declaration."]
    ]},
    {id:"t2u3-l1-x9", type:"mcq", q:"Hana wants every paragraph on her page to be navy. Which rule is written correctly?", after:1, options:[
      {t:"`p { color: navy; }`", ok:true, why:"Right. The selector `p`, then braces holding one declaration: the property, a colon, the value and a semicolon."},
      {t:"`<p> { color: navy; }`", why:"Angle brackets belong to HTML tags. In CSS, a type selector is just the element’s name: `p`."},
      {t:"`p { color = navy; }`", why:"CSS joins a property and its value with a colon, not an equals sign. The browser skips this declaration."},
      {t:"`p ( color: navy; )`", why:"The declaration block uses curly braces `{ }`, not round brackets. The browser can’t read this rule."}
    ]},
    {id:"t2u3-l1-x10", type:"spot", q:"Tap every **property** in Kenji’s rule. Leave the selector and the values alone.", ask:"a property", mono:true, after:3, parts:[
      {t:"h2", flag:false, why:"`h2` is the selector. It comes before the braces and picks the elements."},
      " {\n  ",
      {t:"color", flag:true, why:"A property: it comes before a colon and names what changes."},
      ": ",
      {t:"navy", flag:false, why:"A value: it comes after the colon."},
      ";\n  ",
      {t:"text-align", flag:true, why:"A property: where the lines of text start."},
      ": ",
      {t:"center", flag:false, why:"A value of `text-align`."},
      ";\n  ",
      {t:"font-weight", flag:true, why:"A property: how thick the letters are."},
      ": ",
      {t:"normal", flag:false, why:"A value. `normal` makes the bold heading upright and thin, like ordinary text."},
      ";\n}"
    ]},
    {id:"t2u3-l1-x11", type:"mcq", q:"Ana’s rule is `p { background-color: honeydew; font-style: italic; }`. Her page has a heading and three paragraphs. What changes?", after:3, options:[
      {t:"All three paragraphs get a pale green background and slanted letters; the heading doesn’t change", ok:true, why:"Right. The type selector `p` matches every paragraph, and only paragraphs."},
      {t:"Only the first paragraph changes", why:"A type selector matches every element of that type, including the first one and all the others."},
      {t:"The whole page, heading included, turns pale green", why:"The rule’s selector is `p`, so only paragraphs change. The heading is an `h1`."},
      {t:"The paragraphs’ text turns pale green", why:"`background-color` colors the space behind the text. The text color is set with `color`."}
    ]},
    {id:"t2u3-l1-x12", type:"sort", q:"Lucía wants to change these things. Sort each one by the property she needs.", buckets:["color","background-color","text-align"], after:3, items:[
      {t:"Make the heading’s letters dark green", b:0, why:"`color` sets the color of the text itself."},
      {t:"Put a pale yellow band behind the heading", b:1, why:"`background-color` fills the space behind the element."},
      {t:"Put the heading in the middle of the line", b:2, why:"`text-align: center` moves lines of text to the middle."},
      {t:"Make the links in the footer white", b:0, why:"Link text is text, so `color` changes it."},
      {t:"Make the page behind everything light gray", b:1, why:"A background color on the page’s `body` colors everything behind the content."},
      {t:"Line the prices up on the right", b:2, why:"`text-align: right` starts lines of text from the right edge."}
    ]}
   ],
   apply:{intro:"Make your scratch page look like your own. Both tasks work in the Web Lab’s scratch page, **Your first page**.", tasks:[
     {t:"Style a small page (works on a phone, about 10 minutes)", how:[
       "Open **Your first page**. Keep your `<style>` element at the top. Under it, write a page about something you like: one `<h1>` and at least two `<p>` paragraphs.",
       "Write one rule for `h1` and one for `p`. Use at least four of the six properties from this lesson.",
       "Check each change in the Preview before you make the next one. If something doesn’t change, look for a missing `;` or `}`, or a spelling mistake in the property."
     ], write:"Paste your CSS rules."},
     {t:"Find the browser’s own look (works on a phone, about 3 minutes)", how:[
       "Delete your two rules but keep the empty `<style>` and `</style>` lines. Look at the Preview: the heading is big and bold again. That is the browser’s built-in style.",
       "Undo the delete ([[kbd:Ctrl]] + [[kbd:Z]] on a computer; on a phone, type the rules again)."
     ], write:"Which parts of the look came from the browser, and which from your CSS?"}
   ], proof:"A small page in your scratch page with a styled heading and styled paragraphs, using at least four of the six properties."},
   read:[
     {book:"mdn", where:"CSS styling basics → “What is CSS?”", note:"Shows the parts of a rule with the same names this lesson uses."}
   ]
  },
  /* ===================== LESSON 2 · Classes, ids and other selectors ===================== */
  {id:"t2u3-l6", title:"Classes, ids and other selectors", minutes:65,
   goals:[
     "Style chosen elements with a class selector, and give one element several classes",
     "Tell class and id selectors apart, and say why classes are the usual choice",
     "Use a space for “inside” (descendant) and a comma for “and also” (group)",
     "Recognize `:hover` and `*` when you see them"
   ],
   hook:{q:"A page has three paragraphs. You want a yellow background on the second one only. The rule `p { background-color: lightyellow; }` would color all three. What do you need?", options:["A different property","A way to name that one paragraph, so CSS can point at it","A second stylesheet","Nothing: CSS can only style all paragraphs or none"], answer:1, reveal:"**A way to name that one paragraph.** HTML has attributes for that: `class` and `id`. CSS can then select by that name instead of by element type. This lesson shows how, and how to combine selectors to point at exactly the parts you want."},
   learn:[
    {h:"Pointing at some elements, not all", body:[
      {lead:"A type selector such as `p` styles every paragraph. Often you want only some of them."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. The practice includes three **Your turn** tasks, a Lab challenge, the Try questions, the check questions and a small Apply task. Every hands-on task **works on a phone**.",
      "In Unit 2 you met [[attribute|attributes]]: extra information inside an opening tag, such as `href` on a link. The `class` attribute gives an element a name that CSS can use:",
      {code:'<p>We meet every Saturday.</p>\n<p class="note">Bring your own cup.</p>\n<p>Everyone is welcome.</p>', lang:"html", label:"HTML"},
      {code:".note {\n  background-color: lightyellow;\n}", lang:"css", cap:"Only the middle paragraph gets the yellow background. The other two have no class, so the rule doesn’t match them."},
      "A dot `.` in front of a name makes a **class selector**. `.note` means “every element whose class is `note`”. In the HTML you write the name **without** the dot: `class=\"note\"`. In the CSS you write it **with** the dot: `.note`.",
      "Classes are reusable. You can put `class=\"note\"` on ten paragraphs, a list item and a heading, and the one rule styles all of them.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {ol:[
        "Open your scratch page, **Your first page**, and tap **Start again**.",
        "Under the note line, type a `<style>` element with the `.note` rule above. Then type the three paragraphs from the HTML box.",
        "The Preview should show three paragraphs, and only **Bring your own cup.** on a pale yellow band.",
        "Add `class=\"note\"` to the third paragraph too: `<p class=\"note\">Everyone is welcome.</p>`. Now two paragraphs should be yellow, from one rule.",
        "In the CSS, change `.note` to `.Note`, with a capital N. Both yellow bands disappear. Change it back. (The next section explains why.)"
      ]}
    ]},
    {h:"Several classes, and why spelling matters", body:[
      "An element can have **several classes**, separated by spaces. `class=\"price special\"` gives the element two classes, `price` and `special`. Both `.price` and `.special` match it. This is how you build up styles: one class for what all prices share, another for what makes the special one different.",
      {code:'<li>Toast <span class="price">3.50</span></li>\n<li>Soup <span class="price special">5.00</span></li>', lang:"html", label:"HTML", cap:"Both prices match `.price`. Only the soup’s price also matches `.special`."},
      "Class names must match exactly:",
      {list:[
        "**Capitals count.** `.price` doesn’t match `class=\"Price\"`. Pick one style, such as lowercase words joined with hyphens (`menu-price`), and use it everywhere.",
        "**Whole names only.** `.price` doesn’t match `class=\"prices\"`. That is a different name.",
        "**No spaces inside a name.** `class=\"menu price\"` is two classes, not one class called “menu price”."
      ]},
      "The Web Lab challenge below asks for a class rule with two declarations: a background color and `font-style: italic` from Lesson 1. Its color is a hex code, `#fff6d5`, a pale yellow. Copy it exactly.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "Open the challenge **Style one thing with a class** (link below).",
        "Tap **HTML (given)** and find the paragraph with `class=\"note\"`. Then tap **CSS**.",
        "Write one rule with the selector `.note` and two declarations: `background-color: #fff6d5;` and `font-style: italic;`.",
        "In the Preview, only **Open daily, 8 to 4.** should be italic on pale yellow. Press **Check**: you should see four green ticks."
      ]},
      {lab:"wl-class", t:"Challenge: Style one thing with a class (works on a phone)"}
    ]},
    {h:"Ids: a name for one element", body:[
      "The `id` attribute also names an element, but an [[id-attribute|id]] must be **unique**: only one element on the page may have it. CSS selects it with a hash `#`:",
      {code:'<h1 id="top">Sunrise Café</h1>', lang:"html", label:"HTML"},
      {code:"#top {\n  color: darkgreen;\n}", lang:"css", cap:"Only the element with `id=\"top\"` turns dark green."},
      "Ids are useful as link targets: a link with `href=\"#top\"` jumps to that heading. For styling, though, a [[class-attribute|class]] is usually the better choice. A class can be reused and combined. An id rule is also very hard to override later; Lesson 4 shows why.",
      {key:"Dot for a class (many elements). Hash for an id (one element). For styling, prefer classes."}
    ]},
    {h:"Inside and also: the space and the comma", body:[
      "Two small symbols let you combine selectors. They look alike in code, so read them slowly.",
      {list:[
        "**A space means “inside”.** `.menu li` selects every `li` that is somewhere inside an element with the class `menu`. This is a **descendant selector**.",
        "**A comma means “and also”.** `h1, h2` selects every `h1` and also every `h2`. This is a **group** (or selector list). One rule styles both."
      ]},
      {code:'<h1>Sunrise Café</h1>\n<h2>Menu</h2>\n<ul class="menu">\n  <li>Toast</li>\n  <li>Soup</li>\n</ul>\n<ul>\n  <li>Open daily from 7</li>\n</ul>', lang:"html", label:"HTML"},
      {code:".menu li {\n  font-weight: bold;\n}\n\nh1, h2 {\n  color: teal;\n}", lang:"css", cap:"Toast and Soup turn bold. Open daily from 7 is also an `li`, but it isn’t inside `.menu`, so it stays normal. Both headings turn teal."},
      {fig:'<svg viewBox="0 0 340 250"><text x="10" y="20">.menu li { font-weight: bold; }</text><rect class="d-lup" x="10" y="32" width="320" height="104" rx="8" stroke-width="2"/><text x="20" y="52">ul class="menu"</text><rect class="d-sage" x="30" y="62" width="290" height="28" rx="6" stroke-width="2"/><text x="40" y="81">li: Toast</text><text x="306" y="81" text-anchor="end">matches</text><rect class="d-sage" x="30" y="98" width="290" height="28" rx="6" stroke-width="2"/><text x="40" y="117">li: Soup</text><text x="306" y="117" text-anchor="end">matches</text><rect class="d-panel" x="10" y="148" width="320" height="64" rx="8" stroke-width="1.5"/><text x="20" y="168">ul (no class)</text><rect class="d-panel" x="30" y="176" width="290" height="28" rx="6" stroke-width="1.5" stroke-dasharray="5 4"/><text x="40" y="195">li: Open daily from 7</text><text class="s" x="306" y="195" text-anchor="end">no match</text><text class="s" x="10" y="234">Only list items inside .menu match.</text></svg>', alt:"Two lists drawn as boxes. The first, ul with class menu, holds two list items, Toast and Soup, both marked as matching. The second list has no class; its item, Open daily from 7, is marked no match. A note says only list items inside .menu match the selector .menu li.", cap:"`.menu li` matches list items **inside** `.menu`, and no others."},
      "Watch the difference between these three:",
      {table:[
        ["Written","Means"],
        ["`.menu li`","an `li` inside `.menu` (a space)"],
        ["`li.special`","an `li` that itself has the class `special` (no space)"],
        ["`.menu, li`","the menu itself, and also every `li` on the page (a comma)"]
      ]},
      {h:"Your turn 3 · works on a phone · about 7 minutes"},
      {ol:[
        "In your scratch page, tap **Start again**. Type a `<style>` element with the two rules above, then the HTML from the box above. (On a long sample, the **Copy** button above the box can save typing. Typing it yourself is better practice.)",
        "Check the Preview: both headings teal; **Toast** and **Soup** bold; **Open daily from 7** normal.",
        "Change `.menu li` to `.menu, li` (add a comma). Now **Open daily from 7** turns bold too, because the comma means “every `li` on the page”.",
        "Change it back to `.menu li`. Then change `h1, h2` to `h1 h2` (remove the comma). Both headings lose their teal, because no `h2` is inside an `h1`."
      ]}
    ]},
    {h:"Two you will see often: :hover and *", body:[
      "You will meet two more selectors in other people’s CSS, and in later lessons. You only need to recognize them for now.",
      {list:[
        "**`a:hover`** styles a link while the mouse pointer is over it. `:hover` is a [[pseudo-class]]: a word after a colon that matches an element in a certain **state**. On a phone, a tap can trigger it for a moment, so never hide anything important behind it.",
        "**`*`** is the universal selector. It means “every element”. `* { color: navy; }` would make all text navy."
      ]},
      {code:"a:hover {\n  color: crimson;\n}", lang:"css", cap:"Links turn crimson while the pointer is over them, and go back when it moves away."},
      "Here is the café page from this lesson with every selector kind in one place:",
      {table:[
        ["Selector","Written as","Selects"],
        ["Type","`p`","Every element of that type"],
        ["Class","`.price`","Every element whose class list includes `price`"],
        ["ID","`#top`","The one element with `id=\"top\"`"],
        ["Descendant","`.menu li`","`li` elements anywhere inside `.menu`"],
        ["Group","`h1, h2`","Each selector in the list"],
        ["Pseudo-class","`a:hover`","Links while the pointer is over them"]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`#id` and `.class` are interchangeable.”** An id is for one unique element; a class can be reused anywhere and combined. Prefer classes for styling.",
        "**“`.menu li` and `.menu, li` are the same.”** The space means “inside”; the comma means “and also”. `.menu, li` styles the menu itself **and** every list item on the page.",
        "**“Write the dot in the HTML too.”** The dot is only for CSS. In HTML, write `class=\"note\"`, not `class=\".note\"`.",
        "**“`class=\"price special\"` is one long class name.”** The space separates two classes. Each one can be selected on its own.",
        "**“Capital letters don’t matter.”** In class and id names, they do: `.Note` and `.note` are different."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l1-x2", type:"spot", q:"Tomás’s stylesheet has the rule `.price { font-weight: bold; }`. Tap every element in his page (which starts with `<!doctype html>`) that the rule makes bold.", ask:"the rule styles", mono:true, after:1, parts:[
      {t:"<p class=\"price\">4.00</p>", flag:true, why:"Its class list is exactly `price`, so `.price` matches."},
      "\n",
      {t:"<p class=\"Price\">2.50</p>", flag:false, why:"Class names are case-sensitive: `Price` with a capital P isn’t `price`."},
      "\n",
      {t:"<span class=\"sale price\">1.99</span>", flag:true, why:"An element can have several classes separated by spaces. `price` is one of them, so it matches."},
      "\n",
      {t:"<p id=\"price\">3.00</p>", flag:false, why:"This is an id, not a class. It would need the selector `#price`."},
      "\n",
      {t:"<div class=\"prices\">…</div>", flag:false, why:"`prices` is a different class name. A class selector matches whole class names only, not part of one."}
    ]},
    {id:"t2u3-l6-x1", type:"mcq", q:"Fatima writes `<p class=\".intro\">Welcome!</p>` and the CSS rule `.intro { font-size: 20px; }`. The paragraph doesn’t change. Why?", after:1, options:[
      {t:"The HTML has a dot in the class name; it should be `class=\"intro\"`", ok:true, why:"Right. The dot belongs only in the CSS selector. With the dot in the HTML, the class name is literally “.intro”, which `.intro` doesn’t match."},
      {t:"The CSS needs `#intro` instead of `.intro`", why:"`#` selects an id. This is a class, so the dot is right in the CSS. The problem is the extra dot in the HTML."},
      {t:"`font-size` can’t be used with a class selector", why:"Any property works with any selector. The selector simply doesn’t match the element."},
      {t:"Classes only work on `div` elements", why:"Any element can have a class, including paragraphs."}
    ]},
    {id:"t2u3-l1-x3", type:"mcq", q:"Mei wants to style only the links inside her site’s `<nav>`, not the links in the rest of the page. Which selector does that?", after:3, options:[
      {t:"`nav a`", ok:true, why:"The space makes it a descendant selector: any `a` that is somewhere inside a `nav`."},
      {t:"`nav, a`", why:"The comma makes a group: it styles the `nav` itself **and** every link on the whole page."},
      {t:"`nav.a`", why:"With no space, this means a `nav` element that has the class `a`. It doesn’t select any links."},
      {t:"`a nav`", why:"This is reversed: it means a `nav` inside a link, which isn’t what she has."}
    ]},
    {id:"t2u3-l6-x2", type:"match", q:"Match each selector with what it styles.", after:3, pairs:[
      ["#top","The one element with id=\"top\"","A hash selects by id, and an id is unique on the page."],
      [".menu li","List items inside the element with class menu","The space means “inside”: a descendant selector."],
      ["li.special","List items that have the class special","No space: the `li` itself must have the class."],
      ["h1, h2","Every h1 and also every h2","The comma makes a group: one rule for both."],
      ["a:hover","Links while the pointer is over them","`:hover` is a pseudo-class: it matches an element in a certain state."]
    ]},
    {id:"t2u3-l6-x3", type:"sort", q:"Kenji’s rule is `.card p { color: gray; }`. Which of these paragraphs turn gray?", buckets:["Turns gray","Doesn’t change"], after:3, items:[
      {t:"A `<p>` inside `<div class=\"card\">`", b:0, why:"It’s a `p` inside an element with the class `card`."},
      {t:"A `<p>` inside a `<section>` that is inside `<div class=\"card\">`", b:0, why:"“Inside” means anywhere inside, at any depth, not only directly."},
      {t:"A `<p class=\"card\">` on its own", b:1, why:"The selector needs a `p` **inside** a `.card`. This paragraph is the card itself, with nothing around it."},
      {t:"A `<p>` inside `<div class=\"cards\">`", b:1, why:"`cards` is a different class name from `card`."},
      {t:"A `<p>` inside `<div id=\"card\">`", b:1, why:"That’s an id, not a class. `.card` only matches the class."}
    ]},
    {id:"t2u3-l6-x4", type:"mcq", q:"Lucía sees `* { color: navy; }` at the top of a stylesheet. What does it do?", after:4, options:[
      {t:"Makes the text of every element navy", ok:true, why:"Right. `*` is the universal selector: it matches every element on the page."},
      {t:"Nothing: `*` is a comment", why:"CSS comments use `/* … */`. A `*` on its own is the universal selector."},
      {t:"Makes only elements with a class navy", why:"Class selectors start with a dot. `*` matches every element, with or without a class."},
      {t:"Makes links navy while the pointer is over them", why:"That would be `a:hover`. `*` matches all elements, all the time."}
    ]}
   ],
   apply:{intro:"Use classes on your own page.", tasks:[
     {t:"Mark up a menu with classes (works on a phone, about 10 minutes)", how:[
       "In your scratch page, write a short menu or price list: an `h1`, and a `ul` with `class=\"menu\"` holding at least four `li` items.",
       "Give one item a class of its own, such as `class=\"special\"`, and write a `.special` rule with a background color.",
       "Write a `.menu li` rule that changes the font size of every item.",
       "Add one more `li` in a second list without the class, and check that the `.menu li` rule doesn’t reach it."
     ], write:"Paste your CSS. Which selector reached which items?"}
   ], proof:"A menu styled with a descendant selector and a class of its own on one item, and a list item outside the menu that stays unstyled."},
   read:[
     {book:"mdn", where:"CSS styling basics → “Basic CSS selectors” and “Combinators” (the descendant combinator)"}
   ]
  },
  /* ===================== LESSON 3 · Stylesheets, comments and typos ===================== */
  {id:"t2u3-l7", title:"Stylesheets, comments and typos", minutes:70,
   goals:[
     "Connect CSS to a page in three ways, and explain why a linked `.css` file is preferred",
     "Write CSS comments with `/* */`, and use them to switch a declaration off",
     "Predict what the browser skips after a typo, a missing semicolon or a missing brace",
     "Work through a short checklist when a style doesn’t show up"
   ],
   hook:{q:"Nadia’s rule for her headings has five declarations. One of them has a typo: `colr: navy;`. What does the browser do?", options:["Shows an error message and stops loading the page","Ignores the whole stylesheet","Skips that one declaration and applies the other four","Guesses she meant `color` and makes the headings navy"], answer:2, reveal:"**It skips that one declaration and applies the other four.** That’s forgiving, but nothing warns you: the headings just aren’t navy. This lesson shows what the browser skips for each kind of mistake, so you can find them yourself."},
   learn:[
    {h:"Three places for CSS", body:[
      {lead:"So far you have written CSS in a `<style>` element. Real sites usually keep it in a file of its own."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The practice includes three **Your turn** tasks, a Lab challenge, the Try questions and the check questions. They all **work on a phone**. One Apply task **needs a computer** and is optional.",
      {h:"1. A separate file, linked from the page (preferred)"},
      "A [[stylesheet]] is a set of CSS rules. On a real site you save them in a plain-text file ending in `.css`, such as `styles.css`. Then you connect it with a `<link>` element inside the page’s `<head>`:",
      {code:'<head>\n  <meta charset="utf-8">\n  <title>Sunrise Café</title>\n  <link rel="stylesheet" href="styles.css">\n</head>', lang:"html", cap:"`rel=\"stylesheet\"` says what the file is. `href` says where it is: here, in the same folder as the page."},
      "The `href` is a [[relative-path|path]], just like a link’s. If the file is in a folder called `css`, write `href=\"css/styles.css\"`. A wrong path is the most common reason a whole stylesheet seems to do nothing.",
      {h:"2. A `<style>` element in the head"},
      "This is what you have been using. The rules apply to this one page only. It is handy for a quick test or a one-page project. But every page needs its own copy, so a change to the whole site means editing every page.",
      {h:"3. A style attribute on one element (inline)"},
      {code:'<p style="color: crimson; font-weight: bold;">\n  Closed on Monday\n</p>', lang:"html", cap:"An inline style has no selector and no braces: only declarations."},
      "Inline styles affect one element only. They mix the look into your HTML, and they are very hard to override from a stylesheet (Lesson 4 explains why). MDN calls them bad practice for everyday use. You will still meet them in HTML emails and in styles that JavaScript sets.",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="t2u3ar4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="10" width="206" height="226" rx="8" stroke-width="2"/><text x="20" y="32">index.html</text><rect class="d-sage" x="20" y="44" width="186" height="50" rx="6" stroke-width="2"/><text x="30" y="65">1. link to a file</text><text class="s" x="30" y="83">in the head</text><rect class="d-gold" x="20" y="104" width="186" height="50" rx="6" stroke-width="2"/><text x="30" y="125">2. style element</text><text class="s" x="30" y="143">this page only</text><rect class="d-rose" x="20" y="164" width="186" height="60" rx="6" stroke-width="2"/><text x="30" y="185">3. style attribute</text><text class="s" x="30" y="203">inside one tag</text><text class="s" x="30" y="217">one element only</text><path class="d-ink" d="M206,69 L240,69" stroke-width="2" marker-end="url(#t2u3ar4)"/><rect class="d-sage" x="244" y="44" width="86" height="50" rx="6" stroke-width="2"/><text x="287" y="65" text-anchor="middle">styles.css</text><text class="s" x="287" y="83" text-anchor="middle">every page</text></svg>', alt:"A page called index.html drawn as a tall box. Inside it, from top to bottom: 1, a link to a file, in the head, with an arrow to a separate file called styles.css that serves every page; 2, a style element, for this page only; 3, a style attribute inside one tag, for one element only.", cap:"Three places for CSS. Only the linked file can style every page of a site from one place."},
      {table:[
        ["Where","Reaches","Best for"],
        ["Linked `.css` file","Every page that links it","Real sites: the default"],
        ["`<style>` element","One page","Quick tests, one-page demos"],
        ["`style` attribute","One element","Rare cases; avoid"]
      ]},
      {tip:"A linked stylesheet also makes later pages load faster. The browser keeps a copy in its **cache** (a store of recently downloaded files) and reuses it instead of downloading it again."}
    ]},
    {h:"Comments: notes for people", body:[
      "A comment is text the browser ignores. In CSS it starts with `/*` and ends with `*/`, and it can run over several lines:",
      {code:'<style>\n/* Headings */\nh1 {\n  color: teal; /* matches the logo */\n  /* text-align: center; */\n}\n</style>\n<h1>Green Corner Garden</h1>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      "This sample uses comments in three ways. `/* Headings */` labels a section, which helps in a long stylesheet. `/* matches the logo */` explains a choice. And `/* text-align: center; */` **switches a declaration off** without deleting it, which is useful while you test.",
      {warn:"`//` is **not** a comment in CSS (it is in JavaScript). The browser treats it as broken CSS, and it swallows what comes next. Inside a rule, it eats the next declaration. Before a rule, it breaks that whole rule. Only `/* … */` is safe."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again** and type the eight lines above. The `*` is on your phone’s symbol keyboard.",
        "The Preview should show **Green Corner Garden** in teal, on the left. None of the comment text appears on the page.",
        "Delete the `/*` and the `*/` around `text-align: center;`. The heading should move to the middle.",
        "Now type `// test` on a new line just above `h1 {`. The heading turns dark and goes back to the left, because `//` broke the whole rule. Change `// test` to `/* test */`: the teal comes back."
      ]}
    ]},
    {h:"When there’s a typo", body:[
      "CSS is forgiving: when the browser meets something it doesn’t understand, it skips it and carries on. There is no error message on the page. The style just doesn’t appear. That can be puzzling until you know what gets skipped.",
      {code:".notice {\n  colr: navy;\n  background-color: lightyellow;\n  font-size: 20px;\n}", lang:"css", cap:"`colr` isn’t a property, so only that line is skipped. The notice still gets its yellow background and its size; its text keeps the default color."},
      {table:[
        ["Mistake","What the browser skips"],
        ["Misspelled property (`colr`, `colour`)","That one declaration"],
        ["Invalid value (`text-align: centre`, `18 px` with a space)","That one declaration"],
        ["Missing semicolon","That declaration **and the next one**, which run together into one invalid value"],
        ["`//` used as a comment","The declaration or rule that follows it"],
        ["Missing closing brace `}`","The rules after it stop working as you meant"]
      ]},
      "A number and its unit must touch: `20px`, never `20 px`. (Zero is the one length that can go without a unit.)",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, tap **Start again**. Type a `<style>` element with the `.notice` rule above, then `<p class=\"notice\">The garden is closed on Monday.</p>`.",
        "Check the Preview: a pale yellow band, slightly larger text, and dark gray text (not navy), because `colr` was skipped.",
        "Fix `colr` to `color`. The text should turn navy.",
        "Now change `20px` to `20 px`, with a space. The text shrinks back to normal size, because that declaration is now skipped. Remove the space again."
      ]}
    ]},
    {h:"Missing semicolons and braces", body:[
      "The missing semicolon is the sneakiest mistake, because the line that looks broken isn’t the only one affected:",
      {code:"h1 {\n  color: navy\n  font-size: 48px;\n  text-align: center;\n}", lang:"css", cap:"Without the semicolon after `navy`, the browser reads `color: navy font-size: 48px` as one declaration. That is nonsense, so both lines are skipped. Only `text-align: center` works."},
      "The browser reads a declaration up to the next semicolon. So without the `;` after `navy`, it keeps reading into the next line. After the semicolon at the end of `48px`, it starts fresh, so `text-align` works.",
      "The semicolon after the **very last** declaration in a rule is optional, because the closing brace ends it. Writing it anyway saves trouble when you add a line later.",
      "A missing closing brace `}` is worse. The browser thinks the rule is still open, and it reads the rules that follow as if they were inside it. So they stop working the way you meant. If several rules in a row fail at once, look for a missing brace first.",
      {tip:"In the Web Lab’s CSS challenges, press **Check** and a **line checker** lists each problem with its line number, such as “line 6: no semicolon at the end”. Tap a message to jump to that line. (Your scratch page doesn’t check the CSS inside a `<style>` element, so there you look for mistakes yourself.)"},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      {ol:[
        "Open the challenge **Fix it: three CSS typos** (link below). Its CSS has three mistakes: a British spelling, a missing semicolon and a missing closing brace.",
        "Before you change anything, press **Check** and read the line checker’s three messages.",
        "Fix each mistake. The Preview should show a dark green heading, a light gray border with space inside it around the note, and bold menu items.",
        "Press **Check** again. You should see a ✓ message and four green ticks."
      ]},
      {lab:"wl-fix-css", t:"Challenge: Fix it: three CSS typos (works on a phone)"}
    ]},
    {h:"A checklist when a style doesn’t show", body:[
      "When a style doesn’t appear, work through these questions in order:",
      {ex:"1. Is the CSS reaching the page?\n   (the link path, or the <style> tags)\n2. Does the selector match? (dot for class,\n   hash for id, same spelling and case)\n3. Are the property and value spelled right?\n   Does every number touch its unit?\n4. Is there a semicolon after each declaration\n   and a } after each rule?", label:"Worked example: a style isn’t showing up", mono:true},
      "Lesson 4 adds the next question: “is another rule winning?” Lesson 5 shows how a computer’s developer tools point straight at skipped declarations."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A typo breaks the whole page.”** Usually only the declaration with the typo is skipped. The exceptions are missing semicolons, missing braces and `//`.",
        "**“The line that looks wrong is the only one affected.”** A missing semicolon also takes the next declaration with it.",
        "**“`//` works as a comment because my editor colors it gray.”** Some editors do, but browsers don’t accept it in CSS. Use `/* … */`.",
        "**“Inline styles are simpler, so they’re better for beginners.”** They are quicker for one element and much harder to manage for a whole site.",
        "**“The browser will warn me about mistakes.”** Not on the page. The Web Lab’s line checker and a computer’s developer tools can show them."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l1-x4", type:"mcq", q:"Oluwaseun’s community garden site has 12 pages. He wants all the headings in the same dark green, and next year he’ll probably change the color again. Where should the CSS go?", after:0, options:[
      {t:"In one `styles.css` file linked from every page with `<link rel=\"stylesheet\">`", ok:true, why:"One rule in one file reaches all 12 pages, so next year’s change is a single edit. The browser also caches the file between pages."},
      {t:"In a `<style>` element at the top of each page", why:"It works, but there would be 12 copies to keep identical, and next year he’d have to edit all 12."},
      {t:"In a `style` attribute on every heading", why:"That’s one copy per heading, possibly dozens, mixed into the HTML. It’s the hardest of the three to change."},
      {t:"It doesn’t matter, all three are equally easy to maintain", why:"They all display the same, but they differ hugely in how many places you must edit for one change."}
    ]},
    {id:"t2u3-l1-x7", type:"sort", q:"Sort these into valid CSS comments and things that are not CSS comments.", buckets:["A CSS comment","Not a CSS comment"], after:1, items:[
      {t:"`/* header styles */`", b:0, why:"Starts with `/*` and ends with `*/`: the only comment syntax CSS has."},
      {t:"`// header styles`", b:1, why:"That’s JavaScript’s line comment. In CSS it’s broken syntax that swallows the next declaration or rule."},
      {t:"A comment that opens with `/*` on one line and closes with `*/` two lines later", b:0, why:"CSS comments can span several lines, as long as they end with `*/`."},
      {t:"`<!-- header styles -->`", b:1, why:"That’s an HTML comment. It works in HTML files, not inside a stylesheet."},
      {t:"`/* logo color */` at the end of a line, after `color: teal;`", b:0, why:"A comment can be at the end of a line, after the declaration it explains."}
    ]},
    {id:"t2u3-l1-x5", type:"spot", q:"Priya’s rule isn’t working as she expected. Tap every declaration the browser will **skip**.", ask:"the browser skips", mono:true, after:3, parts:[
      ".notice {\n  ",
      {t:"colour: navy;", flag:true, why:"CSS uses the American spelling `color`. `colour` isn’t a property, so this declaration is skipped."},
      "\n  ",
      {t:"font-size: 18 px;", flag:true, why:"A number and its unit must touch: `18px`. With a space, the value is invalid and skipped."},
      "\n  ",
      {t:"font-weight: bold;", flag:false, why:"Valid: a real property with a valid value."},
      "\n  ",
      {t:"text-align: centre;", flag:true, why:"The keyword is `center`. `centre` is an invalid value, so the declaration is skipped."},
      "\n  ",
      {t:"background-color: lightyellow;", flag:false, why:"A valid property and a valid named color."},
      "\n  ",
      {t:"font-style: italic", flag:false, why:"Valid. The semicolon after the last declaration is optional, because the closing brace ends it."},
      "\n}"
    ]},
    {id:"t2u3-l1-x6", type:"mcq", q:"Kenji’s heading rule is below. Which declarations does the browser actually apply?\n`h1 {`\n`  color: navy`\n`  font-size: 48px;`\n`  text-align: center;`\n`}`", after:3, options:[
      {t:"Only `text-align: center`", ok:true, why:"With no semicolon after `navy`, the browser reads `color: navy font-size: 48px` as one declaration with a nonsense value and skips it. Reading starts again after that semicolon, so `text-align` works."},
      {t:"All three; the browser adds the missing semicolon", why:"Browsers don’t repair missing semicolons. They read on until the next semicolon, which joins two lines into one invalid declaration."},
      {t:"`font-size` and `text-align`, but not `color`", why:"It looks as if only the first line is broken. But the missing semicolon pulls the next line into the same invalid declaration, so `font-size` is lost too."},
      {t:"None of them; the whole rule is skipped", why:"Problems inside a declaration block only affect the declarations involved. A missing semicolon doesn’t drop the whole rule."}
    ]},
    {id:"t2u3-l1-x8", type:"explain", q:"A club’s website has 30 pages. Explain why keeping its CSS in one linked `.css` file is better than putting `style` attributes on the elements of each page.", after:0, hint:"What happens when the club wants to change its main color?", model:"A linked stylesheet keeps the look separate from the HTML, so one file can style every page. To change the club’s colors, you edit one rule in one file, and all 30 pages update. Inline `style` attributes affect one element each and are mixed into the HTML. So the same change means hunting through every page. They are also hard to override from a stylesheet. A linked file also loads faster on later pages, because the browser reuses its cached copy.", points:["Says one linked file can style every page", "Says a site-wide change means editing one file", "Says inline styles affect one element and must be changed page by page", "Mentions inline styles being hard to override or the cache benefit"]}
   ],
   apply:{intro:"The first task works on a phone. The second needs a computer and shows how real sites keep their CSS; it is optional.", tasks:[
     {t:"Break it on purpose (works on a phone, about 8 minutes)", how:["In your scratch page, write a rule with four declarations for an `h1` or a `p`, and check that all four work.","Remove one semicolon in the middle. Which declarations stop working?","Put it back, then misspell a property (`colr`). What still works?","Finally, delete the closing `}` of the rule and add a second rule below it. What happens to the second rule?"], write:"Write down what each mistake broke. Did any result surprise you?"},
     {t:"Make a page with a linked stylesheet (needs a computer, optional, about 15 minutes)", how:{
       win:["These steps are for Windows 10 and 11. Make a folder called `cafe`. In your code editor (from Unit 1), create `index.html` inside it with a basic page, and add `<link rel=\"stylesheet\" href=\"styles.css\">` inside `<head>`.","Create `styles.css` in the same folder with one rule, such as `h1 { color: teal; }`. If you use Notepad, choose **Save as type: All files** so it doesn’t become `styles.css.txt`.","Double-click `index.html` to open it in your browser. Edit the CSS, save, then press [[kbd:F5]] in the browser to reload."],
       mac:["Make a folder called `cafe`. In your code editor (from Unit 1), create `index.html` with a basic page, and add `<link rel=\"stylesheet\" href=\"styles.css\">` inside `<head>`.","Create `styles.css` in the same folder with one rule, such as `h1 { color: teal; }`. If you use TextEdit, first choose **Format → Make Plain Text**, otherwise it saves formatted text that browsers can’t read as CSS.","Double-click `index.html` to open it in your browser. Edit the CSS, save, then press [[kbd:Cmd]] + [[kbd:R]] in the browser to reload."],
       chromeos:["Open a browser-based code editor that can open local folders, such as vscode.dev in Chrome. Then open (or create) a folder called `cafe` in **My files**.","Create `index.html` with a basic page and `<link rel=\"stylesheet\" href=\"styles.css\">` inside `<head>`, and `styles.css` with `h1 { color: teal; }`.","Open **Files**, double-click `index.html` to view it in Chrome, and press [[kbd:Ctrl]] + [[kbd:R]] to reload after each change."],
       phone:["Phones don’t make it easy to keep two linked files side by side, so this task needs a computer. On a phone, keep using the `<style>` element in your scratch page: it follows the same rules as a linked file."]
     }, write:"Which path did you write in `href`, and did the style appear the first time?"}
   ], proof:"Your notes on what a missing semicolon, a misspelled property and a missing brace each broke. Optional: a page on your computer styled by a linked `styles.css`."},
   read:[
     {book:"mdn", where:"CSS styling basics → “Getting started with CSS”", note:"Walks through linking a stylesheet, internal and inline styles, and comments."}
   ]
  },
  /* ===================== LESSON 4 · The cascade ===================== */
  {id:"t2u3-l2", title:"Which rule wins? The cascade", minutes:70,
   goals:[
     "Explain how the cascade picks one winning value for each property when rules conflict",
     "Use source order to settle a tie between equally specific selectors",
     "Count specificity in three columns (ID, class, type) and compare two selectors",
     "Explain what inline styles and `!important` do, and why `!important` causes more problems than it solves"
   ],
   hook:{q:"A page has `<p class=\"note\">Bring gloves</p>`. The stylesheet says `.note { color: green; }` first, and then, further down, `p { color: purple; }`. What color is the text?", options:["Green","Purple","A mix of the two","The browser’s default black, because the rules conflict"], answer:0, reveal:"**Green.** You might expect the later rule to win, and order does matter, but only between equally specific selectors. A class selector is more specific than a type selector, so `.note` wins wherever it appears. This lesson shows exactly how the browser decides, and you test each step yourself."},
   learn:[
    {h:"Conflicts are normal", body:[
      {lead:"On a real page, several rules often want to style the same element. The browser needs one answer for every property."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The practice includes three **Your turn** tasks, the Try questions, the check questions and a small Apply task. Every hands-on task **works on a phone**.",
      "Say your stylesheet makes all paragraphs gray, but one paragraph also has the class `note`, which makes text dark red. Both rules match that paragraph. Which color does it get?",
      "The process that settles this is called the [[cascade]]. It is the “cascading” in Cascading Style Sheets. It works **one property at a time**, not rule against rule:",
      {code:"p {\n  color: dimgray;\n  font-size: 18px;\n}\n\n.note {\n  color: darkred;\n}", lang:"css", cap:"For `<p class=\"note\">`, the color comes from `.note` (dark red). The font size still comes from `p` (18px), because nothing else sets it."},
      "So a “losing” rule doesn’t disappear. Only its conflicting declarations lose; everything else it sets still applies.",
      "The browser asks its questions in this order, strongest first:",
      {ol:[
        "Is one of the declarations marked `!important`? (Rare; see below.)",
        "Is one of them in an inline `style` attribute?",
        "Which selector is more **specific**?",
        "If they’re equally specific, which comes **later** in the CSS?"
      ]},
      "Any rule you write beats the browser’s built-in styles. That is why your `h1` rules in Lesson 1 worked."
    ]},
    {h:"Order: the last one wins (when it’s a tie)", body:[
      "When two selectors are equally specific, the declaration that comes later wins:",
      {code:".button {\n  background-color: steelblue;\n}\n\n.button {\n  background-color: seagreen;\n}", lang:"css", cap:"Buttons are sea green: the second rule comes later."},
      "“Later” covers the order of files too. If a page links `base.css` and then `theme.css`, the rules in `theme.css` count as coming after the ones in `base.css`. A `<style>` element placed after the `<link>` comes later again.",
      {code:'<style>\np {\n  color: purple;\n}\n\np {\n  color: green;\n}\n</style>\n<p class="note" id="first">Bring gloves</p>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again**. Under the note line, type the code from the box above.",
        "The text should be **green**: both selectors are `p`, so the later rule wins.",
        "Swap the two colors, so `green` comes first and `purple` second. The text should turn **purple**."
      ]},
      "Keep this page: the next two tasks build on it."
    ]},
    {h:"Specificity: counting the selector", body:[
      "[[specificity|Specificity]] measures how precisely a selector points at an element. An id points at one element; a class at a group; a type at every element of its kind. The more precise selector wins, wherever it is in the file.",
      "You can work it out by counting the pieces of a selector into three columns:",
      {table:[
        ["Column","Counts one for each…"],
        ["ID","id selector, such as `#top`"],
        ["Class","class selector (`.note`) or pseudo-class (`:hover`)"],
        ["Type","type selector, such as `p` or `li`"]
      ]},
      "Write the counts as three numbers, ID-CLASS-TYPE. The universal selector `*`, the spaces and the commas count nothing.",
      {table:[
        ["Selector","ID-CLASS-TYPE"],
        ["`p`","0-0-1"],
        ["`article p`","0-0-2"],
        ["`.note`","0-1-0"],
        ["`p.note`","0-1-1"],
        ["`nav a:hover`","0-1-2"],
        ["`#intro`","1-0-0"],
        ["`#intro .note`","1-1-0"]
      ]},
      "To compare two selectors, look at the ID column first. If one has more, it wins. Only if they tie do you move to the Class column, and only if that ties too do you look at Type. It works like a medal table: one gold medal ranks above any number of silvers. So `#intro` (1-0-0) beats `.page .main .content .note` (0-4-0).",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="t2u3ar1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><path class="d-ink" d="M16,252 L16,26" stroke-width="2" marker-end="url(#t2u3ar1)"/><text class="s" x="26" y="30">stronger</text><rect class="d-rose" x="106" y="20" width="224" height="32" rx="6" stroke-width="2"/><text x="116" y="41">!important</text><text class="s" x="320" y="41" text-anchor="end">beats all; avoid</text><rect class="d-rose" x="90" y="60" width="240" height="32" rx="6" stroke-width="1.5"/><text x="100" y="81">inline style</text><text class="s" x="320" y="81" text-anchor="end">attribute</text><rect class="d-gold" x="74" y="100" width="256" height="32" rx="6" stroke-width="2"/><text x="84" y="121">#top</text><text x="320" y="121" text-anchor="end">1-0-0</text><rect class="d-lup" x="58" y="140" width="272" height="32" rx="6" stroke-width="2"/><text x="68" y="161">.price   :hover</text><text x="320" y="161" text-anchor="end">0-1-0</text><rect class="d-sage" x="42" y="180" width="288" height="32" rx="6" stroke-width="2"/><text x="52" y="201">p   h1   li</text><text x="320" y="201" text-anchor="end">0-0-1</text><rect class="d-panel" x="26" y="220" width="304" height="32" rx="6" stroke-width="1.5"/><text x="36" y="241">*</text><text x="320" y="241" text-anchor="end">0-0-0</text><rect class="d-panel" x="10" y="260" width="320" height="32" rx="6" stroke-width="1.5" stroke-dasharray="5 4"/><text x="20" y="281">inherited from a parent</text><text class="s" x="320" y="281" text-anchor="end">weakest</text><text class="s" x="10" y="316">Compare ID, then class, then type.</text></svg>', alt:"A staircase of selector strengths, strongest at the top. From the top: !important, which beats all and is best avoided; inline style attributes; an id selector #top scoring 1-0-0; class and pseudo-class selectors such as .price and :hover scoring 0-1-0; type selectors such as p, h1 and li scoring 0-0-1; the universal selector * scoring 0-0-0. At the bottom is a value inherited from a parent, the weakest of all.", cap:"The specificity ladder. Scores are compared column by column, never added up. Lesson 5 explains the bottom step, inherited values."},
      {warn:"Don’t turn the scores into a single number such as “11 points”. Eleven classes (0-11-0) still lose to one id (1-0-0)."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "In the same scratch page, change your two rules to `.note { color: green; }` first and `p { color: purple; }` second.",
        "The text should be **green**, even though the `p` rule comes later: `.note` (0-1-0) beats `p` (0-0-1).",
        "Add a third rule at the very top of the `<style>` element: `#first { color: navy; }`. The text should turn **navy**. The id rule wins from the top of the file, because 1-0-0 beats 0-1-0."
      ]},
      {tip:"Because ids are so strong, a rule written with an id is hard to override later without another id. That’s a big reason to style with classes and keep selectors short."}
    ]},
    {h:"Inline styles and !important", body:[
      "An inline `style` attribute isn’t a selector at all, and it beats any selector in a stylesheet. That’s the main reason Lesson 3 steered you away from inline styles: once a color is set inline, no class or id rule can change it.",
      "Add `!important` after a value, and that one declaration beats all normal declarations. This includes inline styles:",
      {code:".price {\n  color: firebrick !important;\n}", lang:"css", cap:"Every `.price` is now firebrick red, even ones with an inline color or a more specific rule."},
      "It’s tempting when a style “won’t work”, but it’s a trap. In your own stylesheets, there is only one way to beat an `!important` declaration: another `!important` one that is more specific, or equally specific and later. So each use invites the next. Soon nobody can tell why anything looks the way it does. MDN’s advice is to never use it unless you absolutely have to.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "In the same scratch page, add `style=\"color: orange\"` to the paragraph’s opening tag: `<p class=\"note\" id=\"first\" style=\"color: orange\">`.",
        "The text should turn **orange**: the inline style beats even the `#first` rule.",
        "Now change the `.note` rule to `color: green !important;`. The text should turn **green** again: `!important` beats the inline style.",
        "Remove `!important` and the `style` attribute again. In real work you would fix the cause instead, as the next section shows."
      ]}
    ]},
    {h:"Fixing a losing rule, the clean way", body:[
      "When your rule is losing, find out why. Then either move it later, or make its selector a little more specific:",
      {code:"/* instead of !important */\n.menu .price {\n  color: firebrick;\n}", lang:"css", cap:"0-2-0 beats a plain `.price` (0-1-0) without breaking the cascade."},
      "Lesson 5 shows how a computer’s developer tools tell you which rule is winning, so you don’t have to guess.",
      {tip:"There are fair uses of `!important`. One is a small set of helper classes in a large design system. Another is overriding styles you can’t edit in a content-management system. They’re exceptions you’ll recognize later."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“The last rule always wins.”** Only between equally specific selectors. A class beats a type selector wherever they are.",
        "**“Specificity is a single number.”** It’s three columns compared from the left. One id beats any number of classes.",
        "**“The losing rule is ignored completely.”** Only its conflicting declarations lose. Its other declarations still apply.",
        "**“`!important` is the fix.”** It hides the cause and makes the next change harder. Find out why the rule is losing instead.",
        "**“More words in a selector always win.”** `article section p` (0-0-3) still loses to one class, `.note` (0-1-0)."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l2-x1", type:"mcq", q:"Amara’s stylesheet contains `.button { background-color: steelblue; }` near the top and `.button { background-color: seagreen; }` near the bottom. What color are her buttons?", after:1, options:[
      {t:"Sea green", ok:true, why:"Both selectors are `.button`, so they’re equally specific (0-1-0). On a tie, the later declaration wins."},
      {t:"Steel blue", why:"The first rule would only win if it were more specific or marked `!important`. With identical selectors, order decides, and seagreen comes later."},
      {t:"Neither; the conflict cancels both", why:"Conflicts never cancel. The cascade always picks exactly one winning value."},
      {t:"It depends on the browser", why:"The cascade is defined by the CSS standard, and every current browser follows it. Equal specificity means the later declaration wins."}
    ]},
    {id:"t2u3-l2-x2", type:"order", q:"Put these selectors in order of specificity, from **least** specific to **most** specific.", after:2, items:[
      {t:"`p`", why:"One type selector: 0-0-1."},
      {t:"`article p`", why:"Two type selectors: 0-0-2. More types, but still no class."},
      {t:"`.note`", why:"One class: 0-1-0. Any class beats any number of type selectors."},
      {t:"`p.note`", why:"A class plus a type: 0-1-1. Ties `.note` on classes, then wins on types."},
      {t:"`#intro`", why:"One id: 1-0-0. Beats every selector without an id."},
      {t:"`#intro .note`", why:"An id plus a class: 1-1-0. Ties `#intro` on ids, then wins on classes."}
    ]},
    {id:"t2u3-l2-x3", type:"mcq", q:"What is the specificity of `nav ul li.active a:hover`, written as ID-CLASS-TYPE?", after:2, options:[
      {t:"0-2-4", ok:true, why:"No ids. Classes column: `.active` and the pseudo-class `:hover` make 2. Type column: `nav`, `ul`, `li` and `a` make 4."},
      {t:"0-1-5", why:"`:hover` is a pseudo-class, and pseudo-classes count in the class column, not the type column."},
      {t:"0-2-3", why:"Count the type selectors again: `nav`, `ul`, `li` and `a` are four."},
      {t:"1-2-4", why:"There’s no `#` in the selector, so the ID column is 0. A class named `active` isn’t an id."}
    ]},
    {id:"t2u3-l2-x6", type:"mcq", q:"Dmitri’s `.price` color wasn’t showing, so a teammate added `!important`, and it worked. Now Dmitri wants sale prices (`.price.sale`) in a different color, and his new rule does nothing. What’s the best way forward?", after:4, options:[
      {t:"Remove `!important`, find the rule that was beating `.price`, and fix it by order or a slightly more specific selector", ok:true, why:"That fixes the real cause and keeps the cascade predictable, so his `.price.sale` rule (0-2-0) can work normally."},
      {t:"Add `!important` to the sale rule as well", why:"It would work this time, but each `!important` forces the next one. The stylesheet becomes a contest nobody can follow."},
      {t:"Use an inline style on every sale price", why:"Even inline styles lose to `!important`, so this wouldn’t work, and it would scatter styling through the HTML."},
      {t:"Give every price an id and style the ids", why:"Ids can’t beat `!important` either, and styling with ids makes future overrides even harder."}
    ]},
    {id:"t2u3-l2-x8", type:"explain", q:"A stylesheet has `#main p { color: gray; }` near the top and `.note { color: darkred; }` further down. A paragraph with `class=\"note\"` inside `#main` stays gray. Explain why, and how to fix it without `!important`.", after:4, hint:"Count each selector in three columns: ID, class, type. When does order matter?", model:"When rules conflict, the cascade compares specificity before order. Counting ID-class-type, `#main p` is 1-0-1 and `.note` is 0-1-0. The ID column is compared first. One id beats any number of classes, so the gray rule wins even though `.note` comes later. Order only decides between equally specific selectors. Don’t add `!important`. It hides the cause and makes later changes harder. Instead, make the selector specific enough, such as `#main .note`. Or better, style with classes instead of ids.", points:["Counts the specificity of both selectors (1-0-1 and 0-1-0)", "Says the ID column is compared first, so the id rule wins", "Says order only matters when specificity ties", "Gives a fix that adjusts the selector rather than using `!important`"]}
   ],
   apply:{intro:"Practice the cascade on a page of your own. Works on a phone.", tasks:[
     {t:"Predict, then test (works on a phone, about 10 minutes)", how:[
       "In your scratch page, write a heading and two paragraphs. Give the second paragraph `class=\"tip\"`.",
       "Write three rules that all set `color` on that paragraph: one with `p`, one with `.tip`, and one with `p.tip`. Put them in the order you think is most confusing.",
       "Before you look at the Preview, write down which color you expect and why. Then look.",
       "Move the rules around. Does the result ever change? It shouldn’t: `p.tip` (0-1-1) wins in any order."
     ], write:"Your three rules, their specificity scores and the winner."},
     {t:"Work out three specificities (works on a phone, about 5 minutes)", how:["Pick three selectors from this unit, or from any stylesheet you find.","Write each one’s specificity as ID-CLASS-TYPE.","Predict which of the three would win if they all set the same property on the same element."], write:"Your three selectors, their scores and your prediction."}
   ], proof:"Three conflicting rules with their specificity scores, and a note on which one won and why."},
   read:[
     {book:"mdn", where:"CSS styling basics → “Handling conflicts” (cascade, specificity, inheritance and !important)"}
   ]
  },
  /* ===================== LESSON 5 · Inheritance and developer tools ===================== */
  {id:"t2u3-l8", title:"Inheritance, and seeing which rule won", minutes:65,
   goals:[
     "Predict which properties pass from a parent element to the elements inside it",
     "Explain why a rule aimed at an element always beats a value it inherits",
     "Use `inherit` to make links follow the color around them",
     "Use a computer’s developer tools to see which declaration won and which were crossed out, and follow a debugging routine"
   ],
   hook:{q:"Lucía sets `body { color: navy; }`. The paragraphs turn navy. But the links inside those paragraphs stay blue. Why?", options:["Links can’t be colored with CSS","The browser’s own styles give links a color directly, and that beats a color passed down from body","Her rule needs `!important`","`color` doesn’t pass from body to the elements inside"], answer:1, reveal:"**The browser’s own styles give links a color directly.** The paragraphs get navy only because it is passed down from `body`, and anything passed down is weaker than a rule aimed at the element itself. This lesson explains what passes down, and how to see which rule won."},
   learn:[
    {h:"What passes down", body:[
      {lead:"Some properties pass from a parent element to everything inside it. This is called inheritance."},
      "**Time for this lesson:** about 20 minutes of reading and about 45 minutes of practice. The practice includes three **Your turn** tasks, the Try questions, the check questions and a small Apply task. They all **work on a phone**. The developer tools section and one Apply task **need a computer**.",
      "In HTML, elements are inside other elements: a link inside a paragraph, a paragraph inside the `body`. The outer element is the **parent**; the ones inside are its **children**. With [[inheritance]], some properties set on a parent reach every element inside it, unless something sets their own value:",
      {code:"body {\n  color: navy;\n  font-family: Georgia, serif;\n  border: 2px solid gray;\n}", lang:"css", cap:"Headings and paragraphs inside the body get the color and the font. They don’t each get a border: borders aren’t inherited, so only the body has one."},
      {table:[
        ["Usually inherited (text)","Not inherited (boxes)"],
        ["`color`","`margin`, `padding`"],
        ["`font-family`, `font-size`, `font-weight`","`border`"],
        ["`line-height`, `text-align`","`width`, `height`"],
        ["`font-style`","`background-color`, `display`"]
      ]},
      "A rough guide: properties about **text** inherit; properties about **boxes** don’t. You will meet `line-height` in Lesson 7, and `margin`, `padding`, `border`, `width` and `display` in Lessons 8 and 9. Every property’s MDN page says whether it is inherited.",
      {fig:'<svg viewBox="0 0 340 262"><rect class="d-lup" x="90" y="10" width="160" height="48" rx="8" stroke-width="2"/><text x="170" y="31" text-anchor="middle">body</text><text class="s" x="170" y="48" text-anchor="middle">color: navy; border</text><path class="d-ink" d="M140,58 L85,96 M200,58 L255,96" stroke-width="2"/><rect class="d-sage" x="10" y="96" width="150" height="48" rx="8" stroke-width="2"/><text x="85" y="117" text-anchor="middle">h1: navy</text><text class="s" x="85" y="134" text-anchor="middle">inherited, no border</text><rect class="d-sage" x="180" y="96" width="150" height="48" rx="8" stroke-width="2"/><text x="255" y="117" text-anchor="middle">p: navy</text><text class="s" x="255" y="134" text-anchor="middle">inherited, no border</text><path class="d-ink" d="M255,144 L255,178" stroke-width="2"/><rect class="d-rose" x="180" y="178" width="150" height="48" rx="8" stroke-width="2"/><text x="255" y="199" text-anchor="middle">a: blue</text><text class="s" x="255" y="216" text-anchor="middle">browser’s a rule wins</text><text class="s" x="10" y="186">Text properties pass</text><text class="s" x="10" y="202">down; box properties</text><text class="s" x="10" y="218">such as border don’t.</text><text class="s" x="10" y="250">A rule aimed at an element beats what it inherits.</text></svg>', alt:"A tree. At the top, body with color navy and a border. Lines lead down to h1 and p, both navy by inheritance and with no border of their own. From p a line leads to a link, which stays blue because the browser’s own rule for links wins. Notes say text properties pass down, box properties such as border don’t, and a rule aimed at an element beats what it inherits.", cap:"Inheritance in a small page. The link breaks the pattern because a rule aims at it directly."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again**. Type a `<style>` element with the `body` rule above. Under it, type `<h1>Club news</h1>` and `<p>Read <a href=\"#\">the rules</a> first.</p>`.",
        "The Preview should show the heading and the paragraph in navy, in a serif font (letters with small feet). One gray border runs around the whole page, not around each element.",
        "Look at **the rules**: it is still blue and underlined. The next two sections explain why."
      ]}
    ]},
    {h:"A direct rule beats an inherited value", body:[
      "Here is the rule that explains a lot of confusion: **an inherited value is weaker than any rule that targets the element directly**. This is true however specific the parent’s rule was.",
      {code:'<style>\n#main {\n  color: navy;\n}\n\np {\n  color: dimgray;\n}\n</style>\n<div id="main">\n  <p>Opening hours</p>\n</div>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      "The paragraph is dim gray. The `p` rule targets it directly. `#main`’s navy only reaches it by inheritance.",
      "Specificity, from Lesson 4, only compares rules that match the **same** element. The `#main` rule matches the `div`, not the paragraph. So its 1-0-0 doesn’t enter the contest for the paragraph at all.",
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      {ol:[
        "In your scratch page, tap **Start again** and type the code above. (`div` is a plain box with no meaning of its own.)",
        "**Opening hours** should be dim gray, not navy.",
        "Delete the whole `p` rule. Now nothing targets the paragraph directly, so it inherits navy from the `div`."
      ]}
    ]},
    {h:"Links, and inheriting on purpose", body:[
      "That’s why links stay blue when you change the body’s color. The browser’s own stylesheet has a rule aimed straight at `a` elements, and it beats inheritance. To make links follow their surroundings, ask for inheritance on purpose:",
      {code:"a {\n  color: inherit;\n}", lang:"css", cap:"`inherit` works with any property. It means “use my parent’s value”."},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      {ol:[
        "Go back to the page from Your turn 1, or type it again.",
        "Add the `a` rule above inside the `<style>` element. **the rules** should turn navy, like the text around it, and keep its underline.",
        "Change `inherit` to `crimson`. The link turns red, because a rule aimed at it wins."
      ]},
      {warn:"If you make links the same color as the text around them, keep the underline, or use another visible cue that isn’t color alone. Then people can still tell what’s a link."}
    ]},
    {h:"See the winner: developer tools (needs a computer)", body:[
      "You don’t have to work out the cascade in your head. Every desktop browser has built-in [[devtools|developer tools]] (Unit 1 introduced them). For any element, they show which rules match and which declarations won.",
      {ol:[
        "Right-click the element on the page and choose **Inspect** (Safari: **Inspect Element**, after turning on Safari’s developer features). Or press [[kbd:F12]] or [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:I]]; on a Mac, [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]].",
        "The element is highlighted in the HTML. Beside it, the **Styles** pane (Firefox calls it **Rules**) lists every rule that matches. The winning rules are at the top. It also shows the file and line each rule came from.",
        "A declaration with a **line through it** lost to another declaration. A line through it **plus a warning icon** means the browser didn’t understand it: a misspelled property or an invalid value.",
        "Values under a heading such as **Inherited from body** came down from a parent.",
        "The **Computed** tab shows the final value of every property. Expand one to see which rule set it.",
        "You can check declarations off and on, and click any value to edit it. Changes are temporary: reload the page and they’re gone."
      ]},
      "If your rule isn’t listed at all, the problem is earlier: the selector doesn’t match this element, or the stylesheet isn’t loading.",
      {tip:"Phone browsers don’t include developer tools. On a phone, the Web Lab is your testing ground: change one thing and look at the Preview. In the CSS challenges, the line checker does the job of the warning icon. (Phones can be inspected from a desktop browser over a cable, which is useful later.)"}
    ]},
    {h:"A debugging routine", body:[
      "When a style doesn’t show up, work through the questions in order. The first two catch most problems:",
      {ol:[
        "**Is the CSS loading?** Check the `<link>` path. A quick test: add `body { background-color: yellow; }`. If nothing turns yellow, the file isn’t reaching the page.",
        "**Does the selector match?** Dot for a class, hash for an id, same spelling and case as the HTML. In developer tools, your rule should appear in the Styles pane.",
        "**Is the declaration valid?** Look for a warning icon. Check semicolons and braces.",
        "**Is something else winning?** Look for the line through your declaration, then find the rule above it that isn’t crossed out.",
        "**Is the value only inherited?** If a parent sets it, a direct rule on the element (even the browser’s own) beats it."
      ]},
      "Then fix the cause rather than piling on `!important`: move the rule, adjust the selector, or remove the competing rule.",
      {tip:"Edited your CSS file but the page looks the same? The browser may be showing a copy from its cache. Reload without the cached copy: [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:R]] (Mac: [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:R]]) works in most browsers. This is often called a **hard reload**."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“A more specific parent rule beats the child’s rule.”** Specificity compares rules that match the same element. Inherited values always lose to direct rules.",
        "**“Everything is inherited.”** Mostly text properties are. Borders, backgrounds, margins and padding are not.",
        "**“The paragraph looks ivory, so it inherited the background.”** Its own background is transparent, so the parent’s background shows through it.",
        "**“Links ignore CSS.”** They follow CSS like any element. The browser’s own `a` rule just beats inherited colors.",
        "**“I need developer tools to learn CSS.”** They help a lot on a computer, but a phone and the Web Lab are enough to practice."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l2-x5", type:"sort", q:"Hana sets each of these properties on a `<section>`. Which ones do the paragraphs inside the section inherit?", buckets:["Inherited by the paragraphs","Not inherited"], after:0, items:[
      {t:"`color: darkslategray`", b:0, why:"Text color is inherited, which is why setting it on `body` colors the whole page."},
      {t:"`font-family: Georgia, serif`", b:0, why:"Font properties inherit. So one declaration on a container sets the font for everything inside."},
      {t:"`font-style: italic`", b:0, why:"A text property, so it inherits."},
      {t:"`padding: 32px`", b:1, why:"Padding belongs to the section’s own box. If it were inherited, every nested element would get its own padding too."},
      {t:"`border: 1px solid gray`", b:1, why:"Borders aren’t inherited; otherwise every paragraph would get its own border."},
      {t:"`background-color: ivory`", b:1, why:"Not inherited, even though the paragraphs **look** ivory. Their own background is transparent, so the section’s background shows through them."}
    ]},
    {id:"t2u3-l2-x4", type:"mcq", q:"Lucía’s page has `<div id=\"main\"><p>Opening hours</p></div>`. Her CSS is `#main { color: navy; }` and, further up, `p { color: dimgray; }`. What color is the paragraph?", after:1, options:[
      {t:"Dim gray", ok:true, why:"The `p` rule targets the paragraph directly. Navy would only reach the paragraph by inheritance from the div. An inherited value always loses to a direct rule, whatever the parent rule’s specificity is."},
      {t:"Navy, because `#main` is more specific", why:"Specificity only compares rules that match the same element. `#main` matches the div, not the paragraph, so it isn’t in that contest."},
      {t:"Navy, because `#main` comes later", why:"Order only breaks ties between rules that match the same element. Here only the `p` rule matches the paragraph."},
      {t:"Black, because the rules conflict", why:"The rules don’t conflict on the paragraph: only one of them targets it."}
    ]},
    {id:"t2u3-l8-x1", type:"mcq", q:"Sione’s footer has `footer { color: white; background-color: darkslategray; }`. The footer text is white, but its links are blue and hard to read. Which rule makes the links white too, and keeps working if he changes the footer color later?", after:2, options:[
      {t:"`footer a { color: inherit; }`", ok:true, why:"Right. `inherit` takes the parent’s value, so the links follow whatever color the footer has, now and later."},
      {t:"`footer { color: white !important; }`", why:"`!important` only strengthens the footer’s own declaration. The links still have the browser’s rule aimed at them, which beats anything they inherit."},
      {t:"`#footer { color: white; }`", why:"A more specific rule on the footer doesn’t help: the links only inherit from it, and the browser’s `a` rule targets them directly."},
      {t:"`footer a { color: blue; }`", why:"That sets the links to blue on purpose, which is the problem he wants to fix."}
    ]},
    {id:"t2u3-l2-x7", type:"match", q:"Match what you see in the browser’s developer tools (Styles or Rules pane) with what it tells you.", after:3, pairs:[
      ["A declaration with a line through it","Another declaration beat it in the cascade","Overridden declarations are struck through, and the winning one is shown without a line."],
      ["A line through it and a warning icon","The browser didn’t understand the property or value","Invalid declarations are skipped, and the tools flag them so you can spot typos."],
      ["Values under “Inherited from body”","They came down from a parent element","These values reach the element only by inheritance, so any direct rule would beat them."],
      ["Your rule isn’t listed at all","Its selector doesn’t match, or the file isn’t loading","The pane lists every rule that matches the element. A missing rule points to the selector or the link."],
      ["The Computed tab","The final value the browser actually uses","It shows the result of the whole cascade for each property, and which rule it came from."]
    ]},
    {id:"t2u3-l8-x2", type:"order", q:"Amara’s heading won’t turn teal. Put the debugging routine in the order this lesson recommends.", after:4, items:[
      {t:"Check that the CSS is loading at all", why:"First, because if the file never reaches the page, nothing else matters."},
      {t:"Check that the selector matches the heading", why:"Second: a selector that misses the element is the next most common cause."},
      {t:"Check the declaration for typos, semicolons and braces", why:"Third: a matching rule can still contain a declaration the browser skips."},
      {t:"Look for another rule that wins the conflict", why:"Fourth: a valid, matching declaration can still lose the cascade."},
      {t:"Check whether the color is only inherited", why:"Last: a value from a parent loses to any rule aimed at the element itself."}
    ]}
   ],
   apply:{intro:"The first task works on a phone. The second needs a computer.", tasks:[
     {t:"Make the links follow the text (works on a phone, about 8 minutes)", how:[
       "In your scratch page, write a short page with a heading, a paragraph and two links inside the paragraph.",
       "Set `color` and `font-family` on `body`, and check that the heading and paragraph follow them.",
       "Make the links follow the text color with `inherit`, and keep their underline.",
       "Then give one link a class and a color of its own, and check that it wins."
     ], write:"Paste your CSS. Which values were inherited, and which came from a direct rule?"},
     {t:"Inspect a real page with developer tools (needs a computer, about 10 minutes)", how:{
       win:["On Windows 10 or 11, open any website in Chrome, Edge or Firefox. Right-click a heading and choose **Inspect** (or press [[kbd:F12]]).","In the **Styles** pane (Firefox: **Rules**), find a declaration with a line through it. Which rule beat it?","Check a declaration’s checkbox off, then on again, and watch the page.","Click a color value, type a new one such as `crimson`, and press [[kbd:Enter]].","Open the **Computed** tab, type `color` in its filter box and expand the result to see which rule set it. Reload the page to undo your changes."],
       mac:["Chrome, Edge or Firefox: right-click a heading and choose **Inspect** (or press [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]]). Safari: first choose **Safari → Settings → Advanced** and turn on **Show features for web developers**, then right-click and choose **Inspect Element**.","In the **Styles** pane (Firefox: **Rules**), find a declaration with a line through it. Which rule beat it?","Check a declaration off and on, then click a color value and type `crimson`.","Open the **Computed** tab and find `color`. Reload the page to undo your changes."],
       chromeos:["Open any website in Chrome. Right-click (two-finger tap) a heading and choose **Inspect**, or press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:I]].","In the **Styles** pane, find a declaration with a line through it. Which rule beat it?","Check a declaration off and on, then click a color value and type `crimson`.","Open the **Computed** tab, filter for `color` and expand it. Reload the page to undo."],
       phone:["Phone browsers have no built-in developer tools, so this task needs a computer. On a phone, do the first task instead.","Optional, with a computer: you can inspect Chrome on Android from desktop Chrome over USB. Visit `chrome://inspect` on the computer. You can inspect an iPhone’s Safari from Safari on a Mac. First turn on **Web Inspector** in the iPhone’s Safari settings (under **Advanced**)."]
     }, write:"One crossed-out declaration you found, and the rule that beat it."}
   ], proof:"A page whose links follow the text color with `inherit`. If you have a computer: one crossed-out declaration you found in developer tools, and why it lost."},
   read:[
     {book:"mdn", where:"CSS styling basics → “Handling conflicts” (the inheritance section)"},
     {book:"mdn", where:"CSS styling basics → “Debugging CSS”", note:"Uses Firefox’s tools in its screenshots; Chrome, Edge and Safari have the same ideas under similar names."}
   ]
  },
  /* ===================== LESSON 6 · Color and contrast ===================== */
  {id:"t2u3-l3", title:"Color and contrast", minutes:75,
   goals:[
     "Write the same color as a name, a hex code, `rgb()` and `hsl()`",
     "Read a hex code as three pairs of red, green and blue",
     "Store a color once in a custom property and reuse it with `var()`",
     "Check text and background colors against the WCAG 2.2 contrast minimums (4.5:1, and 3:1 for large text and interface parts)"
   ],
   hook:{q:"Light gray text, `#999999`, on a white background is a popular “subtle” look. Does it meet the WCAG minimum contrast for ordinary body text?", options:["Yes, easily","Yes, just barely","No: it’s about 2.85:1, well under the 4.5:1 minimum","Contrast rules only cover images, not text"], answer:2, reveal:"**No.** `#999999` on white has a contrast ratio of about 2.85:1, and WCAG asks for at least 4.5:1 for normal-size text. It may look fine to you on a bright screen. But for many people (low vision, older eyes, sunlight on a phone) it’s hard to read. This lesson shows how colors are written, and how to pick colors that work for everyone."},
   learn:[
    {h:"Four ways to write a color", body:[
      {lead:"CSS has several notations for color. They’re different ways of writing the same thing, like “twelve”, “12” and “XII”."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice. The practice includes three **Your turn** tasks, the Try questions, the check questions and an Apply task with a contrast checker. Everything **works on a phone**.",
      "You have used `color` for text and `background-color` for the space behind it. Both take any color notation. Here is one purple, called `rebeccapurple`, written four ways:",
      {table:[
        ["Notation","Example","How it works"],
        ["Named","`rebeccapurple`","One of more than 140 keywords, from `black` to `papayawhip`"],
        ["Hex","`#663399`","Red, green, blue as two-digit hexadecimal numbers"],
        ["`rgb()`","`rgb(102 51 153)`","Red, green, blue, each from 0 to 255"],
        ["`hsl()`","`hsl(270 50% 40%)`","Hue, saturation, lightness"]
      ]},
      "Named colors are easy to read, but there are only about 140 of them. The other three notations can describe millions of colors. A short rule may be written on one line, as in the next sample: `.a { color: rebeccapurple; }`.",
      {code:'<style>\n.a { color: rebeccapurple; }\n.b { color: #663399; }\n.c { color: rgb(102 51 153); }\n.d { color: hsl(270 50% 40%); }\n</style>\n<p class="a">Named</p>\n<p class="b">Hex</p>\n<p class="c">rgb</p>\n<p class="d">hsl</p>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again** and type the code above. The `%` sign is on your phone’s symbol keyboard.",
        "All four words should be the **same** purple. If one stays dark gray, look at its rule for a typo: a missing `#`, a missing `)`, or a comma where a space should be.",
        "Change the `.b` rule to `#ff0000`. **Hex** should turn bright red. Change it back."
      ]}
    ]},
    {h:"Reading a hex code", body:[
      "**Hex codes** are the notation you will meet most. After the `#` come three pairs of characters: red, green, blue. Each pair says how much of that light to use, from `00` (none) to `ff` (full).",
      "Each pair is a number in [[hex-color|hexadecimal]], or base 16. Ordinary numbers use ten digits, 0 to 9. Hexadecimal needs sixteen, so after 9 it uses the letters a to f: a is 10, b is 11, and so on up to f, which is 15.",
      "In a pair, the first character counts **sixteens** and the second counts **ones**. So `66` is 6 × 16 + 6 = 102. `ff` is 15 × 16 + 15 = 255, the most. `00` is 0, none at all.",
      {fig:'<svg viewBox="0 0 340 210"><text x="170" y="26" text-anchor="middle">#663399</text><rect class="d-rose" x="10" y="44" width="100" height="96" rx="8" stroke-width="2"/><text x="60" y="68" text-anchor="middle">66</text><text class="s" x="60" y="88" text-anchor="middle">red</text><text class="s" x="60" y="108" text-anchor="middle">6 × 16 + 6</text><text x="60" y="130" text-anchor="middle">= 102</text><rect class="d-sage" x="120" y="44" width="100" height="96" rx="8" stroke-width="2"/><text x="170" y="68" text-anchor="middle">33</text><text class="s" x="170" y="88" text-anchor="middle">green</text><text class="s" x="170" y="108" text-anchor="middle">3 × 16 + 3</text><text x="170" y="130" text-anchor="middle">= 51</text><rect class="d-lup" x="230" y="44" width="100" height="96" rx="8" stroke-width="2"/><text x="280" y="68" text-anchor="middle">99</text><text class="s" x="280" y="88" text-anchor="middle">blue</text><text class="s" x="280" y="108" text-anchor="middle">9 × 16 + 9</text><text x="280" y="130" text-anchor="middle">= 153</text><text x="170" y="170" text-anchor="middle">rgb(102 51 153)</text><text class="s" x="170" y="194" text-anchor="middle">00 = none, ff = 15 × 16 + 15 = 255 = full</text></svg>', alt:"The hex code #663399 split into three pairs. Red 66 is 6 times 16 plus 6, which is 102. Green 33 is 3 times 16 plus 3, which is 51. Blue 99 is 9 times 16 plus 9, which is 153. Together they make rgb(102 51 153). A note says 00 means none and ff, 15 times 16 plus 15, is 255, full.", cap:"A hex code is three numbers in base 16. This one is the same color as `rgb(102 51 153)`."},
      {list:[
        "`#ffffff` is white: all three lights full. `#000000` is black: no light at all.",
        "`#ff0000` is pure red: full red, no green, no blue.",
        "When each pair is a repeated character, there is a three-character shorthand: `#639` means `#663399`.",
        "Upper or lower case both work: `#8B3A3A` and `#8b3a3a` are the same color."
      ]},
      "`rgb()` gives the same three numbers in everyday decimal. You will also see an older style with commas, `rgb(102, 51, 153)`, which still works everywhere. A fourth value after a slash sets **opacity**, how see-through the color is: `rgb(102 51 153 / 0.15)` is a very pale purple tint, because 0 is invisible and 1 is solid."
    ]},
    {h:"HSL: hue, saturation, lightness", body:[
      "`hsl()` describes color the way people tend to think about it:",
      {list:[
        "**Hue**: an angle around the color wheel, from 0 to 360. 0 is red, 120 green, 240 blue, and 270 is the purple above.",
        "**Saturation**: 0% is gray, 100% is the most vivid version of the hue.",
        "**Lightness**: 0% is black, 100% white, 50% the pure color."
      ]},
      "That makes HSL handy for a set of related colors: keep the hue and saturation, and change only the lightness. `hsl(270 50% 40%)` is the purple. `hsl(270 50% 90%)` is a pale lilac background to go with it. `hsl(270 50% 25%)` is a deep shade.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, tap **Start again**. Write three paragraphs with the classes `pale`, `mid` and `deep`.",
        "Write three rules that give them the background colors `hsl(270 50% 90%)`, `hsl(270 50% 40%)` and `hsl(270 50% 25%)`.",
        "You should see three bands of the same purple: pale lilac, medium, deep. The text on the two darker bands is hard to read. Add `color: white;` to the `mid` and `deep` rules.",
        "Change the first number in all three rules from `270` to `140`. All three bands turn green, from pale to deep."
      ]}
    ]},
    {h:"Naming a color once: custom properties", body:[
      "A real site uses its main colors in many rules. If the brand color changes, you don’t want to edit thirty rules. Store each color once in a [[custom-property|custom property]] (often called a CSS variable) and use it everywhere:",
      {code:":root {\n  --brand: #663399;\n}\n\nh1 {\n  color: var(--brand);\n}\n\n.note {\n  background-color: var(--brand);\n  color: white;\n}", lang:"css", cap:"Both the heading and the note use `--brand`. Change it in one place and both change."},
      {list:[
        "`:root` selects the `<html>` element, the outermost element of the page. A custom property set there can be used by every element.",
        "The name starts with two hyphens: `--brand`. You choose the rest of the name.",
        "`var(--brand)` reads the value wherever you need it."
      ]},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, tap **Start again**. Type a `<style>` element with the three rules above, then `<h1>Garden Club</h1>` and `<p class=\"note\">New members welcome.</p>`.",
        "The heading should be purple, and the note white text on a purple band.",
        "Change `#663399` in the `:root` rule to `seagreen`. Both the heading and the band should turn green, from one edit."
      ]}
    ]},
    {h:"Contrast: can everyone read it?", body:[
      "**Contrast** is the difference in brightness between text and its background. It is measured as a [[contrast-ratio|contrast ratio]], from 1:1 (identical colors, invisible) to 21:1 (black on white). The Web Content Accessibility Guidelines, **WCAG** 2.2, set minimums at level AA. Most laws and organizations ask for this level:",
      {table:[
        ["What","Minimum ratio","WCAG 2.2"],
        ["Normal text","4.5:1","1.4.3 Contrast (Minimum)"],
        ["Large text: 18 pt (about 24 px), or 14 pt (about 18.7 px) bold","3:1","1.4.3"],
        ["Parts of buttons, inputs and icons needed to see and use them; meaningful parts of graphics","3:1 against what’s next to them","1.4.11 Non-text Contrast"]
      ]},
      "Real examples, all on a white background:",
      {table:[
        ["Text color","Ratio","Normal text?"],
        ["`#000000` black","21:1","Passes"],
        ["`#595959` dark gray","7.0:1","Passes"],
        ["`#767676` mid gray","4.54:1","Passes, just"],
        ["`#777777` mid gray","4.48:1","Fails (passes for large text)"],
        ["`#1e90ff` `dodgerblue`","3.24:1","Fails (passes for large text)"],
        ["`#999999` light gray","2.85:1","Fails, even for large text"]
      ]},
      "The thresholds are exact: WCAG says not to round, so 4.48:1 fails. Your eyes are a poor judge, because your screen, your room and your own vision differ from your readers’. Use a checker instead: the WebAIM Contrast Checker website works on a phone. On a computer, the color picker in Chrome’s and Edge’s developer tools also shows a contrast ratio for text colors.",
      {warn:"Placeholder text in form fields and text that appears on hover must meet the same minimums. And never use color alone to carry meaning (“required fields are in red”). Add a word, a symbol or an underline as well, for people who can’t tell the colors apart."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“If I can read it, the contrast is fine.”** Check the ratio. Readers have different eyes and screens, and the rules are exact thresholds.",
        "**“Hex codes are random.”** Each one is three numbers: red, green and blue, in base 16.",
        "**“`#663399` and `rgb(102 51 153)` are slightly different colors.”** They are the same color written two ways.",
        "**“A custom property is a new kind of CSS property I must look up.”** You invent its name. It only stores a value for `var()` to read.",
        "**“Red text is enough to show an error.”** Color alone fails people who can’t see the difference. Add a word or a symbol."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l3-x1", type:"number", q:"In the hex color `#1e90ff`, what is the **green** value as an ordinary decimal number (0–255)?", answer:144, tol:0, unit:"", after:1, why:"The pairs are red `1e`, green `90`, blue `ff`. In hexadecimal, `90` is 9 sixteens plus 0: 9 × 16 = **144**.", wrongs:[
      {v:90, tol:0, why:"That reads `90` as a decimal number. Hex pairs are base 16: `90` means 9 × 16 + 0 = 144."},
      {v:30, tol:0, why:"30 is the decimal value of `1e`, which is the **red** pair (1 × 16 + 14). Green is the middle pair, `90`."},
      {v:255, tol:0, why:"255 is `ff`, the **blue** pair, the last two digits. Green is the middle pair."}
    ], hint2:"Split it into three pairs: red, green, blue. Then the first digit of the pair counts sixteens."},
    {id:"t2u3-l3-x2", type:"mcq", q:"Fatima sees the color `#3a7` in a stylesheet. Which six-digit hex code means exactly the same color?", after:1, options:[
      {t:"`#33aa77`", ok:true, why:"Three-digit hex doubles each digit: 3 → 33, a → aa, 7 → 77."},
      {t:"`#3a7000`", why:"Short hex isn’t padded with zeros at the end. Each of the three digits is doubled in place."},
      {t:"`#03a007`", why:"Short hex isn’t padded with zeros in front of each digit either. `3` becomes `33`."},
      {t:"`#3a73a7`", why:"The whole code isn’t repeated; each digit is doubled: `33`, `aa`, `77`."}
    ]},
    {id:"t2u3-l3-x3", type:"mcq", q:"Ana’s buttons are `hsl(270 50% 40%)`. She wants a pale background of the **same** hue that’s much lighter. Which color should she use?", after:2, options:[
      {t:"`hsl(270 50% 90%)`", ok:true, why:"Same hue (270) and saturation; only the lightness rises from 40% to 90%, giving a pale lilac."},
      {t:"`hsl(270 90% 40%)`", why:"This raises the **saturation**, making the purple more vivid, not lighter. Lightness is the third value."},
      {t:"`hsl(300 50% 40%)`", why:"Changing the first value moves round the color wheel, so this is a different hue (toward magenta), not a lighter purple."},
      {t:"`hsl(270 50% 20%)`", why:"Lower lightness makes it **darker**. 0% is black; 100% is white."}
    ]},
    {id:"t2u3-l3-x10", type:"mcq", q:"Kenji wrote `:root { --accent: crimson; }`. Which declaration uses that color for a heading’s text?", after:3, options:[
      {t:"`color: var(--accent);`", ok:true, why:"Right. `var()` reads a custom property, and the name keeps its two hyphens."},
      {t:"`color: --accent;`", why:"The bare name isn’t a color. You need `var()` around it to read the stored value."},
      {t:"`color: var(accent);`", why:"The name of a custom property always includes its two hyphens: `var(--accent)`."},
      {t:"`--accent: color;`", why:"That would set the custom property to the word “color”. It doesn’t color anything."}
    ]},
    {id:"t2u3-l3-x4", type:"sort", q:"Sort these color pairs by whether they meet WCAG 2.2 level AA.", buckets:["Meets AA","Fails AA"], after:4, items:[
      {t:"Ratio 4.6:1, paragraph text at 16 px", b:0, why:"Normal text needs at least 4.5:1, and 4.6 is above it."},
      {t:"Ratio 4.48:1, paragraph text at 16 px", b:1, why:"The threshold is exact: WCAG says not to round, so 4.48:1 is below 4.5:1 and fails."},
      {t:"Ratio 3.2:1, heading text at 32 px", b:0, why:"32 px is large text (18 pt is about 24 px), which needs only 3:1."},
      {t:"Ratio 3.2:1, paragraph text at 16 px", b:1, why:"16 px regular text is normal-size, so it needs 4.5:1."},
      {t:"Ratio 2.5:1, the outline that shows where a text box is", b:1, why:"Parts of a control that people need to see it need at least 3:1 against what’s next to them (1.4.11 Non-text Contrast)."},
      {t:"Ratio 21:1, black text on white", b:0, why:"The highest possible contrast."}
    ]}
   ],
   apply:{intro:"Choose colors for a small page, such as a sports club or a café, and check them properly. Everything works on a phone, in your scratch page and a contrast checker website.", tasks:[
     {t:"Pick a palette that passes contrast (works on a phone, about 15 minutes)", how:["Choose a text color, a background color and an accent color for headings.","Check each text/background pair in a contrast checker, such as the WebAIM Contrast Checker website. It works on phones: type or paste the two hex codes.","Adjust until body text reaches at least 4.5:1, and headings at least 3:1 (4.5:1 if they’re smaller than about 24 px, or smaller than about 18.7 px when bold).","In your scratch page, write the colors as custom properties in `:root`, and use `var()` in your rules for `body` and `h1`."], write:"Your three colors and their contrast ratios."}
   ], proof:"A small page whose colors are stored as custom properties and pass the contrast minimums, with the ratios noted."},
   read:[
     {book:"mdn", where:"CSS styling basics → “CSS values and units” (the color section)"}
   ]
  },
  /* ===================== LESSON 7 · Fonts, sizes and units ===================== */
  {id:"t2u3-l9", title:"Fonts, text sizes and units", minutes:75,
   goals:[
     "Write a font stack that ends in a generic family",
     "Choose between `px`, `rem`, `em` and `%` for sizes, and work out the size each one gives",
     "Explain why `rem` respects the reader’s text-size setting, and predict how `em` compounds",
     "Set a comfortable line height and line length for reading"
   ],
   hook:{q:"A heading is set to `font-size: 20px`. A reader with weak eyesight has set her browser’s text size to “Very large”. Does the heading grow?", options:["Yes, every size on the page grows","No: a size in px ignores that setting","Only on a phone","Only if the page is reloaded twice"], answer:1, reveal:"**No.** A size in `px` ignores the reader’s text-size setting. (Zooming the whole page still works.) A size in `rem` follows the setting. In this lesson you test that yourself, and learn the units and font settings that keep text readable for everyone."},
   learn:[
    {h:"Fonts and font stacks", body:[
      {lead:"You can ask for a font, but the reader’s device decides what it actually has."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice. The practice includes three **Your turn** tasks, a Lab challenge, the Try questions, the check questions and a small Apply task. Everything **works on a phone**.",
      "`font-family` takes a list of fonts, called a [[font-stack|font stack]]. The browser uses the first one it has, so the list goes from the font you’d like best to a safe fallback:",
      {code:'body {\n  font-family: "Atkinson Hyperlegible",\n    Verdana, sans-serif;\n}', lang:"css", cap:"If the device has neither of the first two fonts, the browser uses its own sans-serif font."},
      "Always end with a [[generic-font-family|generic family]]. This is a keyword that means “whatever font of this kind you have”:",
      {table:[
        ["Generic family","Looks like"],
        ["`serif`","Letters with small feet, like many printed books"],
        ["`sans-serif`","Plain letters without feet, like most apps"],
        ["`monospace`","Every letter the same width, like code"],
        ["`system-ui`","The device’s own interface font"]
      ]},
      "Write generic names **without** quotes: `\"sans-serif\"` in quotes would mean a font literally named sans-serif. Quote real font names that contain spaces, such as `\"Times New Roman\"`.",
      "A few fonts are installed on nearly every Windows and Mac computer: Arial, Verdana, Georgia, Times New Roman, Courier New. Phones have different sets, which is exactly why the generic fallback matters.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again**. Type a `<style>` element with `body { font-family: Georgia, serif; }`, then an `h1` and a `p` of your choice.",
        "Both should change to a font with small feet. On an iPhone it is Georgia. Many Android phones don’t have Georgia, so they use their own serif font instead.",
        "Change the stack to `monospace`. Every letter should now take the same width, like code.",
        "Try `\"sans-serif\"` **with** quotes. The text falls back to the browser’s default font, because no font is literally called sans-serif."
      ]}
    ]},
    {h:"Web fonts, in brief", body:[
      "A site can also make the browser **download** a font. This is a [[web-font|web font]]. It comes from the site itself or from a font service. Each style (regular, bold, italic) is another download, so sites use as few as they can. And a font service learns each visitor’s IP address, which is a privacy question. The {{css-typography|Typography}} entry in the Codex explains how to set one up and why many sites now host their fonts themselves.",
      "Even with a web font, always keep the fallbacks in the stack. Downloads fail, get blocked, or arrive slowly, and then the fallbacks are what people see."
    ]},
    {h:"Sizes and units: px, rem, em and %", body:[
      "CSS lengths always have a unit, written straight after the number: `16px`, `1.5rem`. These four cover most needs:",
      {table:[
        ["Unit","Relative to","Typical use"],
        ["`px`","A fixed CSS pixel (not a screen dot)","Borders, small fixed details"],
        ["[[rem]]","The root (`<html>`) font size: 16 px unless the reader has changed it","Font sizes, spacing"],
        ["[[em-unit|em]]","For `font-size`: the parent’s font size. For other properties: the element’s own font size","Space that grows with the text"],
        ["`%`","The parent’s value (for `width`, the containing box’s width)","Widths of boxes"]
      ]},
      "`rem` means “root em”. With the usual 16 px default, `1rem` is 16 px, `1.5rem` is 1.5 × 16 = 24 px and `0.875rem` is 0.875 × 16 = 14 px.",
      "Why prefer `rem` for text? Browsers let people choose a larger default text size in their settings, and many people do. A heading set to `1.25rem` grows with that choice. A heading set to `20px` ignores it. (Page zoom enlarges both.)",
      {code:'<style>\n.a {\n  font-size: 20px;\n}\n\n.b {\n  font-size: 1.25rem;\n}\n</style>\n<p class="a">Twenty pixels</p>\n<p class="b">One and a quarter rem</p>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, tap **Start again** and type the code above. The two lines should look the same size: 1.25 × 16 = 20 px.",
        "Phones handle text-size settings in different ways, so pretend to be a reader who chose bigger text. Add one more rule at the top of the `<style>` element: `html { font-size: 125%; }`. This makes the root size 125% of 16 px, which is 20 px.",
        "The **rem** line should grow to 1.25 × 20 = 25 px. The **px** line should stay at 20 px.",
        "Delete the `html` rule again."
      ]}
    ]},
    {h:"em compounds", body:[
      "`em` is useful, but it **compounds**: each nested element multiplies its parent’s size again.",
      {code:"li {\n  font-size: 0.8em;\n}", lang:"css", cap:"In a list inside a list, the outer items are 0.8 × 16 = 12.8 px. The inner items are 0.8 × 12.8 = 10.24 px. With `0.8rem`, both levels would be 12.8 px."},
      {fig:'<svg viewBox="0 0 340 280"><text x="87" y="20" text-anchor="middle">em compounds</text><text x="253" y="20" text-anchor="middle">rem stays put</text><rect class="d-panel" x="10" y="32" width="155" height="198" rx="8" stroke-width="1.5"/><text x="20" y="54">body: 16px</text><rect class="d-lup" x="20" y="66" width="135" height="154" rx="8" stroke-width="2"/><text x="30" y="88">li 0.8em</text><text class="s" x="30" y="104">= 0.8 × 16 = 12.8px</text><rect class="d-rose" x="30" y="120" width="115" height="90" rx="8" stroke-width="2"/><text x="40" y="142">li 0.8em</text><text class="s" x="40" y="160">= 0.8 × 12.8</text><text class="s" x="40" y="176">= 10.24px</text><rect class="d-panel" x="175" y="32" width="155" height="198" rx="8" stroke-width="1.5"/><text x="185" y="54">body: 16px</text><rect class="d-sage" x="185" y="66" width="135" height="154" rx="8" stroke-width="2"/><text x="195" y="88">li 0.8rem</text><text class="s" x="195" y="104">= 0.8 × 16 = 12.8px</text><rect class="d-sage" x="195" y="120" width="115" height="90" rx="8" stroke-width="2"/><text x="205" y="142">li 0.8rem</text><text class="s" x="205" y="160">= 0.8 × 16</text><text class="s" x="205" y="176">= 12.8px</text><text class="s" x="10" y="254">em: a share of the parent’s font size</text><text class="s" x="10" y="272">rem: a share of the root (html) font size</text></svg>', alt:"Two columns comparing nested list items. Left, em compounds: body text is 16 px; a list item at 0.8em is 12.8 px; a list item nested inside it at 0.8em is 0.8 times 12.8, which is 10.24 px. Right, rem stays put: the same nesting with 0.8rem gives 12.8 px at both levels, because rem always refers to the root font size.", cap:"Nested list items with `0.8em` shrink at every level; with `0.8rem` they stay the same size."},
      "For properties other than `font-size`, such as space around a button’s text, `em` means the element’s **own** font size. A button with `font-size: 24px` and space of `1em` gets 24 px of space, so bigger text gets more room.",
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, tap **Start again**. Type a `<style>` element with the `li` rule above.",
        "Under it, write a list inside a list: `<ul>`, then `<li>Fruit`, then a second `<ul>` with `<li>Apples</li>` and `<li>Pears</li>`, then `</ul></li>`, then `</ul>`.",
        "**Apples** and **Pears** should be clearly smaller than **Fruit**: 10.24 px against 12.8 px.",
        "Change `0.8em` to `0.8rem`. All three items should now be the same size."
      ]}
    ]},
    {h:"Comfortable reading: line height and line length", body:[
      "Two settings make the biggest difference to how easy a page is to read.",
      "**Line height** is the distance from one line of text to the next. Browsers default to about 1.2 times the font size, which feels cramped for paragraphs. Around 1.5 is much easier to follow, and WCAG success criterion 1.4.8 (level AAA) asks for at least that within paragraphs. Write it **without a unit**: `line-height: 1.5` means 1.5 times each element’s own font size, so headings and small print all get a fitting gap.",
      "**Line length** is how many characters fit on one line. On a wide monitor, a paragraph can stretch to 150 characters or more, and the eye loses its place jumping back to the start of the next line. WCAG 1.4.8 suggests lines no wider than 80 characters. A `max-width` sets the largest width a box may have. Measured in `ch` (the width of the digit 0 in the current font), it keeps lines readable on big screens, and on a phone the text just uses the narrower width:",
      {code:"body {\n  font-family: Verdana, sans-serif;\n  line-height: 1.5;\n}\n\nmain {\n  max-width: 60ch;\n}\n\nh1 {\n  font-size: 2rem;\n  line-height: 1.2;\n}", lang:"css", weblab:"wl-font", cap:"A calm starting point for a club or café page. Most letters are narrower than a 0, so a `60ch` column holds a few more than 60 characters per line."},
      {tip:"The Web Lab’s preview starts with a few tidy defaults of its own, including a line height of 1.45 and a system font. So in the Lab, line height looks less cramped than on a bare page."},
      {h:"Your turn 4 · works on a phone · about 5 minutes"},
      {ol:[
        "Open the challenge **Fonts and sizes** (link below). Its CSS box already has an empty `body` rule and an empty `h1` rule.",
        "Inside `body`, write `font-family: Georgia, serif;`. Inside `h1`, write `font-size: 2.5rem;`.",
        "The whole page should change to a serif font, and Café Lumen should grow to 2.5 × 16 = 40 px. Press **Check**: you should see two green ticks."
      ]},
      {lab:"wl-font", t:"Challenge: Fonts and sizes (works on a phone)"}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`px` is a dot on the screen.”** A CSS pixel is a reference size. On a high-resolution phone, one CSS pixel may be drawn with two or three physical dots.",
        "**“`em` and `rem` are the same.”** `rem` always looks at the root; `em` looks at the parent (for font size) and compounds when nested.",
        "**“Setting text in `px` stops it being resized.”** Zoom still works. But `px` text ignores the reader’s default text-size setting, which `rem` respects.",
        "**“A font stack is optional when I use a web font.”** Downloads fail, are blocked, or are slow. The fallbacks are what many people actually see.",
        "**“Smaller text fits more on a phone, so it’s better.”** It is harder to read. Keep body text at the 16 px default or larger."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l3-x7", type:"mcq", q:"Sione’s CSS says `font-family: \"Atkinson Hyperlegible\", Verdana, sans-serif;`. A visitor’s phone has neither Atkinson Hyperlegible nor Verdana installed, and no web font is loaded. What happens?", after:0, options:[
      {t:"The browser uses its default sans-serif font", ok:true, why:"The browser tries each font in order and falls back to the generic family at the end, which always exists."},
      {t:"The text is invisible", why:"Missing fonts never hide text. That’s what the generic family at the end of the stack guarantees."},
      {t:"The browser downloads Atkinson Hyperlegible automatically", why:"Browsers only download fonts the page tells them about, as a web font."},
      {t:"The browser uses its default serif font, such as Times", why:"The stack ends in `sans-serif`, so the fallback is a sans-serif font. The browser’s own default font (often a serif such as Times New Roman) is used only when no font in the stack can be used, which the generic family at the end prevents."}
    ]},
    {id:"t2u3-l3-x5", type:"number", q:"Kenji sets `h2 { font-size: 1.5rem; }`. The reader hasn’t changed their browser’s default text size, and nothing in the stylesheet changes the root font size. How many pixels tall is the h2’s font size?", answer:24, tol:0, unit:"px", after:2, why:"`rem` is relative to the root font size, which is 16 px by default. 1.5 × 16 = **24 px**.", wrongs:[
      {v:15, tol:0, why:"That assumes 1rem is 10 px. The default root font size is 16 px, so 1.5rem is 24 px."},
      {v:1.5, tol:0, why:"The question asks for pixels. 1.5rem means 1.5 times the root size of 16 px."},
      {v:36, tol:0, why:"That multiplies 1.5 by an h2’s default size (24 px). `rem` ignores the element’s own default and always uses the root size."}
    ]},
    {id:"t2u3-l3-x9", type:"explain", q:"Explain why `rem` is usually a better unit than `px` for font sizes.", size:"2–3 sentences", after:2, hint:"Many people change the default text size in their browser settings. What happens to each unit?", model:"Browsers let people choose a larger default text size in their settings. Many people do, often because they need bigger text to read comfortably. A size in `rem` is relative to the root font size. So a heading at `1.25rem` grows with that choice. One set to `20px` ignores it (page zoom enlarges both). With the usual 16 px default, `1rem` is 16 px. So `rem` sizes look the same as pixels for most people. They still respect those who need bigger text.", points:["Says people can set a larger default text size", "Says `rem` is relative to the root (default) size, so it grows with that setting", "Says `px` text ignores the setting", "Notes that 1rem is normally 16 px"]},
    {id:"t2u3-l3-x6", type:"number", q:"Mei’s stylesheet has `li { font-size: 0.8em; }`. Her page’s body text is 16 px, and she has a list inside a list item. What font size, in px, do the items of the **inner** list get?", answer:10.24, tol:0.01, unit:"px", after:3, why:"`em` is relative to the parent’s font size. Outer items: 0.8 × 16 = 12.8 px. Inner items are inside an outer item, so 0.8 × 12.8 = **10.24 px**.", wrongs:[
      {v:12.8, tol:0.01, why:"That’s the outer items’ size. The inner items multiply again by 0.8, because `em` compounds: 0.8 × 12.8 = 10.24."},
      {v:9.6, tol:0.01, why:"That subtracts 0.2 × 16 twice (16 − 3.2 − 3.2). `em` multiplies the parent’s size each time: 0.8 × 0.8 × 16 = 10.24."}
    ], hint2:"Work out the outer items first, then use their size as the parent for the inner ones."},
    {id:"t2u3-l3-x8", type:"mcq", q:"On a wide monitor, the paragraphs on Tomás’s recipe blog stretch to about 160 characters per line and readers lose their place. Which change fixes this best?", after:4, options:[
      {t:"Give the main content area `max-width: 60ch`", ok:true, why:"It caps lines at a comfortable length on big screens and changes nothing on narrow ones, where the text is already shorter."},
      {t:"Make the font size smaller", why:"Smaller text fits **more** characters on each line, making the problem worse and the text harder to read."},
      {t:"Use `text-align: justify`", why:"Justifying spreads words to fill the line but doesn’t shorten it, and the uneven gaps can make reading harder. WCAG 1.4.8 lists unjustified text as an aid to reading."},
      {t:"Set `line-height: 3`", why:"More space between lines helps a little, but triple spacing looks broken and the lines are still far too long."}
    ]}
   ],
   apply:{intro:"Set up readable type for a small page. Everything works on a phone, in your scratch page. A computer adds one optional step.", tasks:[
     {t:"Set comfortable type (works on a phone, about 10 minutes)", how:["In your scratch page, write a heading and three paragraphs of text inside a `<main>` element.","Give `body` a font stack ending in a generic family and `line-height: 1.5`.","Give `main` a `max-width` in `ch`, and size the heading in `rem`.","Turn your phone sideways: the lines should stop growing once they reach your `max-width`."], write:"Paste your CSS. How many characters fit on one line when your phone is sideways?"},
     {t:"See rem follow the browser setting (needs a computer, optional, about 5 minutes)", how:{
       win:["On Windows 10 or 11, put the two lines from Your turn 2 in your scratch page (without the `html` rule).","Open Chrome’s **Settings → Appearance → Font size** and choose **Very large**. In Edge, use **Settings → Appearance → Fonts**. In Firefox, use **Settings**, then the **Fonts** section, under **General** or, in newer versions, **Accessibility**. Look at the Web Lab page again. The rem line grows; the px line doesn’t.","Set the font size back to **Medium** (the recommended default)."],
       mac:["Put the two lines from Your turn 2 in your scratch page (without the `html` rule).","In Chrome choose **Settings → Appearance → Font size → Very large** (Firefox: **Settings**, then the **Fonts** section, under **General** or, in newer versions, **Accessibility**). Look at the page again: only the rem line grows.","Set it back to **Medium** afterwards."],
       chromeos:["Put the two lines from Your turn 2 in your scratch page (without the `html` rule).","In Chrome choose **Settings → Appearance → Font size → Very large**. Look at the page again: only the rem line grows.","Set it back to **Medium** afterwards."],
       phone:["Mobile browsers handle text-size settings in different ways, so this step needs a computer. Your turn 2 already showed the same result with `html { font-size: 125%; }`."]
     }, write:"What changed, and what didn’t?"}
   ], proof:"A small page with a font stack ending in a generic family, line height around 1.5, a heading sized in `rem` and a line length limit in `ch`."},
   read:[
     {book:"mdn", where:"CSS styling basics → “CSS values and units” (lengths and percentages)"},
     {book:"mdn", where:"CSS text styling → “Fundamental text and font styling”"}
   ]
  },
  /* ===================== LESSON 8 · The box model ===================== */
  {id:"t2u3-l4", title:"The box model", minutes:70,
   goals:[
     "Name the four layers of every element’s box (content, padding, border, margin) and set each one",
     "Read the one-, two-, three- and four-value shorthands for padding and margin",
     "Calculate how wide a box appears, with and without `box-sizing: border-box`",
     "Explain what the reset rule `*, *::before, *::after` does"
   ],
   hook:{q:"A box has `width: 200px; padding: 20px; border: 5px solid;` and no other styles. How wide is it on screen, from the outside of one border to the outside of the other?", options:["200 px","225 px","245 px","250 px"], answer:3, reveal:"**250 px.** By default, `width` sets only the content area. Padding (20 px on each side) and border (5 px on each side) are added outside it: 200 + 40 + 10 = 250. It surprises nearly everyone, and it’s behind a lot of “why is my layout too wide?” moments. In this lesson you measure it yourself, and learn the one-line setting most developers use to make it simpler."},
   learn:[
    {h:"Every element is a box", body:[
      {lead:"To the browser, every element on the page is a rectangle. Even a single word in a link has a box around it."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice. The practice includes three **Your turn** tasks, a Lab challenge, the Try questions, the check questions and a small Apply task. They all **work on a phone**. One Apply task **needs a computer** and is optional.",
      "The [[box-model|box model]] describes four layers, from the inside out. Think of a framed picture on a wall:",
      {list:[
        "**Content**: the picture itself. The text or image, sized by `width` and `height` (or by what’s inside it).",
        "**[[padding|Padding]]**: the mount around the picture. Space **inside** the border. The box’s background color fills it.",
        "**[[border-css|Border]]**: the frame. A line around the padding, with a width, a style and a color.",
        "**[[margin-css|Margin]]**: the gap between this frame and the next one on the wall. Space **outside** the border. It’s always transparent."
      ]},
      {fig:'<svg viewBox="0 0 340 270"><rect class="d-soft" x="10" y="10" width="320" height="226" rx="4" stroke-width="1.5" stroke-dasharray="6 4"/><text class="s" x="20" y="31">margin: outside, transparent</text><rect class="d-lup" x="44" y="44" width="252" height="158" stroke-width="0"/><rect class="d-ink" x="44" y="44" width="252" height="158" stroke-width="7"/><text x="58" y="70">padding</text><text class="s" x="58" y="86">inside the border</text><rect class="d-sage" x="96" y="98" width="148" height="70" rx="2" stroke-width="2"/><text x="170" y="128" text-anchor="middle">content</text><text class="s" x="170" y="146" text-anchor="middle">width × height</text><text class="s" x="20" y="226">border: the frame line</text><path class="d-ink" d="M148,218 L182,207" stroke-width="1.5"/><text class="s" x="10" y="258">Background color fills content + padding.</text></svg>', alt:"A box drawn as nested layers. The innermost sage rectangle is the content, sized by width and height. Around it is a lupine-tinted padding area inside a thick dark border line. Outside the border, a dashed outline marks the transparent margin. A note says the background color fills the content and padding.", cap:"The four layers of the box model, from the content outwards."},
      "Every element has all four layers, even if some are zero. Many elements start with margins from the browser’s built-in styles. Paragraphs and headings have space above and below. On a bare page, `body` has an 8 px margin all round, so your content never quite touches the edge of the window. (The Web Lab’s preview uses 12 px instead.)"
    ]},
    {h:"Setting padding, borders and margins", body:[
      "Padding and margin can be set one side at a time (`padding-top`, `margin-left` and so on) or all at once with a **shorthand**: one property that sets several sides. The shorthand takes one to four values:",
      {table:[
        ["You write","Top","Right","Bottom / Left"],
        ["`padding: 10px`","10","10","10 / 10"],
        ["`padding: 10px 20px`","10","20","10 / 20"],
        ["`padding: 10px 20px 30px`","10","20","30 / 20"],
        ["`padding: 10px 20px 30px 40px`","10","20","30 / 40"]
      ]},
      "With four values, they go clockwise from the top: top, right, bottom, left. With two, the first is top and bottom, the second left and right. With three, the missing left copies the right. `margin` works the same way.",
      "A border needs a **style**, or there is nothing to see. The `border` shorthand takes a width, a style and a color, in any order:",
      {code:".card {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid teal;\n  margin: 16px;\n}", lang:"css", cap:"Content 200 px wide, 20 px of padding inside a 5 px teal frame, and 16 px of space around the outside."},
      "Common styles are `solid`, `dashed`, `dotted` and `double`. The default style is `none`, so `border: 5px teal` (no style) draws nothing at all. `border-radius: 8px` rounds the corners; it works even without a border, on the background.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "Open the challenge **The box model** (link below). Its HTML is a `<div class=\"card\">` with a heading and a paragraph. The CSS box has an empty `.card` rule.",
        "Inside the rule, write three declarations: `padding: 16px;`, `border: 2px solid #c9a66b;` and `margin: 24px;`.",
        "In the Preview, the card should get a thin tan frame, with space between the frame and the text, and more space outside it. Press **Check**: three green ticks.",
        "Then try `padding: 16px 40px;`. The text should move further from the left and right edges only."
      ]},
      {lab:"wl-box", t:"Challenge: The box model (works on a phone)"}
    ]},
    {h:"How wide is the box?", body:[
      "Here is the surprise from the warm-up. By default, `width` and `height` set the size of the **content** only. Padding and border are added on the outside:",
      {ex:"Visible width = width + padding (left + right)\n               + border (left + right)\n\n.card: 200 + 20 + 20 + 5 + 5 = 250 px\n\nMargin is outside the visible box: it adds\nspace around it, but isn’t part of its width.", label:"Worked example: the default (content-box)", mono:true},
      "You can see this on your phone. Use a **ruler**: a thin bar that is exactly 250 px wide, placed above the card, so you can compare.",
      {code:'<style>\n.ruler {\n  width: 250px;\n  height: 10px;\n  background-color: crimson;\n}\n\n.card {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid teal;\n}\n</style>\n<div class="ruler"></div>\n<div class="card">Seed swap on Saturday</div>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again** and type the code above.",
        "Compare the red bar with the teal frame. They should end at exactly the same point on the right: the card is 250 px wide on screen, although its `width` says 200px.",
        "Change the card’s padding to `10px`. Work out the new width before you look: 200 + 10 + 10 + 5 + 5 = 230 px. The frame should now end 20 px before the end of the red bar.",
        "Put the padding back to `20px`. Keep this page for Your turn 3."
      ]}
    ]},
    {h:"An easier model: border-box", body:[
      "That default is called `box-sizing: content-box`. It makes simple sums awkward: if you want a 200 px card with padding, you have to subtract the padding and border yourself. So most developers switch every element to the other model, `border-box`, with one rule at the top of their stylesheet:",
      {code:"*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}", lang:"css", cap:"With `border-box`, `width` includes the padding and the border. The `.card` above becomes exactly 200 px wide, and its content shrinks to 150 px to make room."},
      "Read the selector piece by piece. `*` is the universal selector from Lesson 2: every element. `::before` and `::after` are **pseudo-elements**: extra pieces that CSS can add to an element, before or after its content. Including them in this rule is a habit, so that those pieces follow the same model if you ever use them. You don’t need them yet.",
      {fig:'<svg viewBox="0 0 340 236"><text x="10" y="20">content-box (the default)</text><text class="s" x="10" y="38">width: 200px → 250 px on screen</text><rect class="d-inkf" x="20" y="48" width="6" height="40"/><rect class="d-lup" x="26" y="48" width="24" height="40" stroke-width="1"/><rect class="d-sage" x="50" y="48" width="240" height="40" stroke-width="1.5"/><rect class="d-lup" x="290" y="48" width="24" height="40" stroke-width="1"/><rect class="d-inkf" x="314" y="48" width="6" height="40"/><text x="170" y="73" text-anchor="middle">content 200</text><text class="s" x="38" y="104" text-anchor="middle">20</text><text class="s" x="302" y="104" text-anchor="middle">20</text><text x="10" y="138">border-box</text><text class="s" x="10" y="156">width: 200px → 200 px on screen</text><rect class="d-inkf" x="20" y="166" width="6" height="40"/><rect class="d-lup" x="26" y="166" width="24" height="40" stroke-width="1"/><rect class="d-sage" x="50" y="166" width="180" height="40" stroke-width="1.5"/><rect class="d-lup" x="230" y="166" width="24" height="40" stroke-width="1"/><rect class="d-inkf" x="254" y="166" width="6" height="40"/><text x="140" y="191" text-anchor="middle">content 150</text><text class="s" x="38" y="222" text-anchor="middle">20</text><text class="s" x="242" y="222" text-anchor="middle">20</text></svg>', alt:"Two bars drawn to scale. Top, content-box, the default: 5 px border, 20 px padding, 200 px content, 20 px padding, 5 px border, so width 200px shows as 250 px on screen. Bottom, border-box: the same border and padding, but the content shrinks to 150 px so the whole box is exactly 200 px.", cap:"Same CSS, two box-sizing models: `width: 200px; padding: 20px; border: 5px solid`. Dark ends are the border."},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      {ol:[
        "In the page from Your turn 2, add the reset rule above at the top of the `<style>` element.",
        "The teal frame should shrink: it now ends 50 px before the end of the red bar, because the whole card is 200 px wide.",
        "The text inside has less room: 200 − 20 − 20 − 5 − 5 = 150 px. If the words no longer fit on one line, they wrap."
      ]},
      "The same thing explains a classic bug. An input box set to `width: 100%` with some padding pokes out past the edge of its container. On a phone, the page starts to scroll sideways. With `border-box`, `width: 100%` means the whole box fits exactly."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`width` is the width you see.”** Only with `border-box`. By default, padding and border are added to it.",
        "**“Margin is part of the box’s size.”** Margin is space outside the border. It affects layout but not the box’s own width or background.",
        "**“Padding and margin are the same thing.”** Padding is inside the border and shows the background. Margin is outside and is always transparent.",
        "**“`border: 2px red` should work.”** Without a style such as `solid`, the border style is `none` and nothing is drawn.",
        "**“Four values go top, bottom, left, right.”** They go clockwise: top, right, bottom, left."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l4-x1", type:"order", q:"Put the four layers of the box model in order, from the **innermost** to the **outermost**.", after:0, items:[
      {t:"Content", why:"The text or image itself, at the center."},
      {t:"Padding", why:"Space inside the border, around the content. The background shows through it."},
      {t:"Border", why:"The frame line around the padding."},
      {t:"Margin", why:"Transparent space outside the border, separating this box from others."}
    ]},
    {id:"t2u3-l4-x8", type:"mcq", q:"Oluwaseun writes `padding: 10px 20px 30px;`. How much padding does the **left** side get?", after:1, options:[
      {t:"20px", ok:true, why:"With three values, they mean top, left-and-right, bottom. So the left copies the right: 20px."},
      {t:"30px", why:"30px is the bottom. With three values the order is top, then left and right together, then bottom."},
      {t:"0, because no fourth value was given", why:"A missing fourth value isn’t zero: the left side copies the right side’s value."},
      {t:"10px", why:"10px is the top. The left side copies the right side’s value, 20px."}
    ]},
    {id:"t2u3-l4-x5", type:"mcq", q:"Lucía writes `.notice { border: 3px teal; }` but no border appears. Why?", after:1, options:[
      {t:"There’s no border style, and the default style is `none`", ok:true, why:"A border needs a style such as `solid` to be drawn. `border: 3px solid teal` works."},
      {t:"`teal` isn’t a valid CSS color", why:"`teal` is one of the named colors. The problem is the missing style."},
      {t:"Borders need `border-width`, `border-style` and `border-color` written separately", why:"The `border` shorthand is fine; it just needs a style among its values."},
      {t:"3 px is too thin to see", why:"A 3 px solid border is clearly visible. With no style, though, its width is treated as 0."}
    ]},
    {id:"t2u3-l4-x2", type:"number", q:"Priya’s card has `width: 300px; padding: 16px; border: 2px solid gray; margin: 16px;` and uses the default `box-sizing`. How wide is the card on screen, from the outer edge of one border to the other?", answer:336, tol:0, unit:"px", after:2, why:"With the default `content-box`, width is the content only. Add padding and border on both sides: 300 + 16 + 16 + 2 + 2 = **336 px**. The margin is outside the border, so it isn’t part of the visible width.", wrongs:[
      {v:300, tol:0, why:"That’s the content width. By default, padding and border are added outside it."},
      {v:318, tol:0, why:"That adds the padding and border on one side only. Both left and right count: 300 + 32 + 4."},
      {v:332, tol:0, why:"That adds the padding but forgets the 2 px border on each side."},
      {v:368, tol:0, why:"That includes the margin as well. Margin is space outside the border, not part of the card’s visible width."}
    ]},
    {id:"t2u3-l4-x3", type:"number", q:"Now Priya adds `box-sizing: border-box` to the same card (`width: 300px; padding: 16px; border: 2px solid gray;`). How wide is the **content area** inside the padding?", answer:264, tol:0, unit:"px", after:3, why:"With `border-box`, the 300 px includes padding and border, so the content gets what’s left: 300 − 16 − 16 − 2 − 2 = **264 px**.", wrongs:[
      {v:300, tol:0, why:"With `border-box`, 300 px is the whole box including padding and border. The content area is smaller."},
      {v:268, tol:0, why:"That subtracts the padding but forgets the 2 px border on each side."},
      {v:282, tol:0, why:"That subtracts padding and border from one side only. Both sides count: 300 − 32 − 4."}
    ]},
    {id:"t2u3-l4-x9", type:"explain", q:"A box has `width: 300px; padding: 16px; border: 2px solid`. Explain how wide it appears by default, and what `box-sizing: border-box` changes.", after:3, hint:"By default, which layer does `width` set?", model:"By default (`box-sizing: content-box`), `width` sets only the content. Padding and border are added outside it, so the visible width is 300 + 16 + 16 + 2 + 2 = 336 px. Margin isn’t part of that width; it is space outside the border. With `box-sizing: border-box`, `width` includes the padding and the border, so the box is exactly 300 px wide and the content shrinks to 264 px to make room. That makes sizes much easier to plan, which is why many developers set it for every element.", points:["Says by default `width` sets the content only", "Adds padding and border on both sides to get 336 px", "Says with border-box the whole box is 300 px", "Says the content shrinks (to 264 px) to make room"]}
   ],
   apply:{intro:"Build and measure boxes until the sums feel natural. The first task works on a phone; the second needs a computer and is optional.", tasks:[
     {t:"Predict a card’s size (works on a phone, about 10 minutes)", how:["In your scratch page, keep the red ruler from Your turn 2, but set its width to the size you predict.","Give `.card` your own width, padding and border. Before you look, work out how wide it will be on screen, and set the ruler to that number.","Look: do the ruler and the frame end at the same point? Then add `box-sizing: border-box` to the card, predict again, and change the ruler."], write:"Your two predictions and what you saw."},
     {t:"See the box model in developer tools (needs a computer, optional, about 5 minutes)", how:{
       win:["On Windows 10 or 11, open any page, right-click a paragraph and choose **Inspect**.","In Chrome or Edge, open the **Computed** tab: a diagram at the top shows the element’s margin, border, padding and content sizes. Firefox shows the same diagram in its **Layout** tab.","Hover over elements in the HTML panel: the page highlights content, padding and margin in different colors."],
       mac:["On any page, right-click a paragraph and choose **Inspect** (Safari: **Inspect Element**).","Chrome and Edge show a box-model diagram in the **Computed** tab; Firefox in its **Layout** tab; Safari in its **Computed** or **Layout** section.","Hover over elements in the HTML panel and watch the colored highlights for padding and margin."],
       chromeos:["On any page, right-click (two-finger tap) a paragraph and choose **Inspect**.","Open the **Computed** tab and look at the box-model diagram at the top.","Hover over elements in the HTML panel and watch the colored highlights for padding and margin."],
       phone:["Without developer tools, add `* { outline: 1px solid red; }` to your scratch page to see where each box ends. Outlines don’t take up space, so they don’t change the layout."]
     }}
   ], proof:"A card whose on-screen width you predicted correctly under both box-sizing models, checked against a ruler."},
   read:[
     {book:"mdn", where:"CSS styling basics → “The box model”", note:"Covers block and inline boxes, the two box models, margin collapsing and inline-block, with live examples."}
   ]
  },
  /* ===================== LESSON 9 · Block, inline and centering ===================== */
  {id:"t2u3-l10", title:"Block and inline boxes, and centering", minutes:65,
   goals:[
     "Tell block, inline and inline-block boxes apart, and change them with `display`",
     "Hide an element completely with `display: none`",
     "Predict the gap between two blocks when their margins collapse",
     "Center a block on the page with a maximum width and automatic margins"
   ],
   hook:{q:"Sione gives a `<span>` the declarations `width: 120px; background-color: lightyellow;`. What happens?", options:["The yellow box becomes 120 px wide","The yellow box stays as wide as its words","The span moves onto a new line","The page shows an error"], answer:1, reveal:"**The yellow box stays as wide as its words.** A `span` is an **inline** box: it flows inside a line of text, and `width` doesn’t apply to it. This lesson explains the two main kinds of box, how to switch between them, and how to put a box in the middle of the page."},
   learn:[
    {h:"Block boxes and inline boxes", body:[
      {lead:"Boxes don’t all behave the same way. The `display` property decides, and every HTML element comes with a default."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. The practice includes four **Your turn** tasks with a Lab challenge, the Try questions, the check questions and a small Apply task. Everything **works on a phone**.",
      {table:[
        ["","Block","Inline"],
        ["Examples","`p`, `h1`–`h6`, `div`, `section`, `ul`, `li`","`a`, `span`, `strong`, `em`, `code`"],
        ["Starts a new line?","Yes","No: flows within the text"],
        ["Width if you don’t set one","Fills its container","Only as wide as its content"],
        ["`width` and `height`","Respected","Ignored"],
        ["Top and bottom margin","Pushes other boxes away","Ignored; top and bottom padding overlaps nearby lines"]
      ]},
      {fig:'<svg viewBox="0 0 340 214"><text x="10" y="20">block: own line, full width</text><rect class="d-sage" x="10" y="30" width="320" height="30" rx="4" stroke-width="2"/><text x="20" y="50">p</text><rect class="d-sage" x="10" y="66" width="320" height="30" rx="4" stroke-width="2"/><text x="20" y="86">h2</text><text x="10" y="126">inline: inside a line of text</text><rect class="d-panel" x="10" y="136" width="320" height="36" rx="4" stroke-width="1.5"/><text x="18" y="159">Read</text><rect class="d-rose" x="56" y="143" width="72" height="24" rx="4" stroke-width="2"/><text x="92" y="159" text-anchor="middle">a link</text><text x="136" y="159">and</text><rect class="d-lup" x="168" y="143" width="52" height="24" rx="4" stroke-width="2"/><text x="194" y="159" text-anchor="middle">em</text><text x="228" y="159">text.</text><text class="s" x="10" y="196">Inline boxes are only as wide as their</text><text class="s" x="10" y="210">content; width and height don’t apply.</text></svg>', alt:"Top: two block boxes, p and h2, each on its own line and as wide as the container. Bottom: one line of text in a paragraph, containing two small inline boxes, a link and an em, each only as wide as its words. A note says inline boxes are only as wide as their content, and width and height don’t apply to them.", cap:"Block boxes stack and fill the width. Inline boxes stay inside a line of text."},
      "That is why a heading’s background color reaches across the page, as you saw in Lesson 1: a heading is a block box, so it fills its container.",
      {code:'<style>\n.tag {\n  width: 120px;\n  background-color: lightyellow;\n}\n</style>\n<p>Today: <span class="tag">Sale</span> on tomatoes.</p>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again** and type the code above.",
        "**Sale** should have a small yellow box only as wide as the word. The `width` is ignored, because a `span` is inline.",
        "Add `display: inline-block;` to the `.tag` rule. The yellow box should grow to 120 px wide, and it stays inside the line of text. The next section explains this value."
      ]}
    ]},
    {h:"inline-block, and display: none", body:[
      "`display: inline-block` is the middle ground. The box stays in a line of text like an inline element, but it respects width, height, padding and margin like a block. It’s handy for buttons and tags. For example, to make menu links into comfortable tap targets:",
      {code:".menu a {\n  display: inline-block;\n  padding: 8px 12px;\n}", lang:"css", cap:"The links stay side by side, and their padding now pushes neighboring lines away instead of overlapping them."},
      "Setting `display: none` removes an element from the page completely, as if it weren’t there. The space it used closes up. Screen readers skip it too.",
      {tip:"`display` changes only how an element is drawn, not what it means. A link styled as a block is still a link to screen readers and keyboards. Choose HTML elements for their meaning (Unit 2), then use CSS for the look."},
      {h:"Your turn 2 · works on a phone · about 4 minutes"},
      {ol:[
        "In the same scratch page, add a second paragraph under the first one: `<p class=\"old\">Last week’s offer has ended.</p>`.",
        "Add a rule `.old { display: none; }`. The second paragraph should disappear, and nothing is left where it was.",
        "Change `none` to `block`. It comes back."
      ]},
      "Lesson 10 adds two more values, `flex` and `grid`, which arrange an element’s children."
    ]},
    {h:"When margins collapse", body:[
      "One quirk to know about. When two block boxes are one above the other, their top and bottom margins don’t add up. They overlap, and the gap is the **larger** of the two. This is called **margin collapsing**:",
      {code:"h2 {\n  margin-bottom: 24px;\n}\n\np {\n  margin-top: 16px;\n}", lang:"css", cap:"The gap between the heading and the paragraph below it is 24 px, not 40 px."},
      "It was designed for text: a heading’s space below and a paragraph’s space above shouldn’t double up. A few things to know:",
      {list:[
        "It only happens to **vertical** margins (top and bottom), never left and right.",
        "It doesn’t happen between items in a flex or grid layout (Lessons 10 and 11).",
        "A child’s top margin can collapse through its parent and appear above the parent instead, if the parent has no border or padding on that side. A little padding on the parent stops it."
      ]}
    ]},
    {h:"Centering a block", body:[
      "A block fills its container’s width, so there’s nothing to center until you limit its width. Then set the left and right margins to `auto`. The browser shares the leftover space equally between them:",
      {code:".page {\n  max-width: 20rem;\n  margin: 0 auto;\n}", lang:"css", cap:"On a wide screen, the content is a centered column 20rem (320 px) wide. On a narrower screen, it fills the width, with nothing to scroll sideways."},
      "`margin: 0 auto` is a two-value shorthand from Lesson 8: 0 for the top and bottom, `auto` for the left and right. `max-width` is better than `width` here: `width: 40rem` would force a column wider than a phone’s screen. You’ll also see `margin-inline: auto`, which sets just the left and right margins (more precisely, the start and end of a line, which also suits right-to-left languages).",
      {table:[
        ["To center…","Use"],
        ["Text and inline content inside a box","`text-align: center` on the box"],
        ["A block, horizontally","A `max-width` (or `width`) plus `margin: 0 auto`"],
        ["Anything, in both directions","Flexbox or grid on the parent (Lessons 10 and 11)"]
      ]},
      {h:"Your turn 3 · works on a phone · about 4 minutes"},
      {ol:[
        "Open the challenge **Center a box** (link below). The `.box` rule already has a background and padding.",
        "Add `width: 300px;` and `margin: 0 auto;`. Upright on a phone, the box nearly fills the preview, so the centering is hard to see. Turn your phone sideways: the box should be in the middle.",
        "Press **Check**: two green ticks. Then try `text-align: center;` instead of the margin. The words move to the middle, but the box stays on the left, and the centering tick fails. Put the margin back."
      ]},
      {lab:"wl-center", t:"Challenge: Center a box (works on a phone)"},
      {h:"Your turn 4 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, tap **Start again**. Type a `<style>` element with the `.page` rule above, plus `background-color: lightyellow;` so you can see the column.",
        "Under it, type `<main class=\"page\">`, two paragraphs of your own, and `</main>`.",
        "Upright, the yellow column should almost fill the preview. Turn your phone sideways: the column stays 320 px wide and moves to the middle, with white space on both sides. At no width should the page scroll sideways."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`width` works on every element.”** Inline boxes such as `span` and `a` ignore it, unless you change their `display`.",
        "**“Two margins of 24 px and 16 px make a 40 px gap.”** Vertical margins between blocks collapse to the larger, 24 px.",
        "**“`text-align: center` centers the box.”** It centers the content inside the box. To center the box itself, use automatic margins or the parent’s layout.",
        "**“`display: block` makes a link stop being a link.”** It changes only how it is drawn.",
        "**“`width: 40rem` is fine for a reading column.”** On a narrow phone it forces sideways scrolling. Use `max-width`."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l4-x4", type:"sort", q:"Without any CSS of your own, which of these elements are block boxes and which are inline?", buckets:["Block","Inline"], after:0, items:[
      {t:"`<p>`", b:0, why:"Paragraphs start on a new line and fill the width of their container."},
      {t:"`<h2>`", b:0, why:"All headings are block boxes."},
      {t:"`<section>`", b:0, why:"Sectioning elements are blocks that group content."},
      {t:"`<li>`", b:0, why:"List items display as `list-item`, which is a block box with a marker (the bullet or number)."},
      {t:"`<a>`", b:1, why:"Links are inside a line of text. That’s why setting their width does nothing unless you change `display`."},
      {t:"`<span>`", b:1, why:"A span is a meaning-free inline wrapper, made for marking part of a line."},
      {t:"`<strong>`", b:1, why:"Strong importance is marked inline, within a sentence."},
      {t:"`<em>`", b:1, why:"Emphasis is inline, within a sentence."}
    ]},
    {id:"t2u3-l10-x1", type:"mcq", q:"Ana gives her links `padding: 8px 12px;` but the padding above and below overlaps the lines of text around them. Which declaration fixes that and keeps the links side by side?", after:1, options:[
      {t:"`display: inline-block;`", ok:true, why:"Right. An inline-block stays in the line like inline, but its padding and margins push other lines away like a block."},
      {t:"`display: block;`", why:"That would stop the overlap, but each link would start on a new line and fill the width. They would no longer be side by side."},
      {t:"`display: none;`", why:"That removes the links from the page completely."},
      {t:"`margin: 0 auto;`", why:"Automatic margins center a block that has a width. They don’t change how an inline box’s padding behaves."}
    ]},
    {id:"t2u3-l10-x2", type:"mcq", q:"Priya adds `.banner { display: none; }`. What happens to the banner?", after:1, options:[
      {t:"It disappears, and the space it used closes up", ok:true, why:"Right. `display: none` removes the element from the layout, as if it weren’t in the HTML."},
      {t:"It becomes invisible, but leaves an empty space", why:"`display: none` takes no space at all. Nothing is left where the banner was."},
      {t:"It shrinks to the width of its text", why:"That describes an inline box. `none` removes the box completely."},
      {t:"It is deleted from the HTML file", why:"CSS never changes the HTML file. Remove the rule and the banner comes back."}
    ]},
    {id:"t2u3-l4-x6", type:"number", q:"A heading has `margin-bottom: 32px`. The paragraph straight after it has `margin-top: 20px`. Both are ordinary blocks in normal page flow (not flex or grid). How big is the gap between them?", answer:32, tol:0, unit:"px", after:2, why:"Vertical margins between blocks one above the other collapse: they overlap, and the gap is the larger of the two, **32 px**.", wrongs:[
      {v:52, tol:0, why:"That adds the two margins. Vertical margins between blocks collapse to the larger one instead."},
      {v:20, tol:0, why:"The gap is the **larger** margin, not the smaller."},
      {v:26, tol:0, why:"Margins aren’t averaged. The larger one, 32 px, wins."}
    ]},
    {id:"t2u3-l4-x7", type:"mcq", q:"Hana wants her `.card` to be in the middle of the page, horizontally, as a box about 20rem wide. Which CSS does that?", after:3, options:[
      {t:"`.card { max-width: 20rem; margin: 0 auto; }`", ok:true, why:"Limiting the width leaves spare space, and `auto` left and right margins share it equally, centering the box."},
      {t:"`.card { text-align: center; }`", why:"That centers the text **inside** the card. The card itself still fills the full width."},
      {t:"`.card { margin: 0 auto; }`", why:"Without a width limit, a block already fills its container, so there’s no spare space for the auto margins to share."},
      {t:"`.card { max-width: 20rem; padding: 0 auto; }`", why:"Padding can’t be `auto`, so that declaration is invalid and skipped. Only margins share out spare space."}
    ]}
   ],
   apply:{intro:"Use display and centering on a page of your own. Works on a phone.", tasks:[
     {t:"A centered page with tags (works on a phone, about 10 minutes)", how:[
       "In your scratch page, wrap a heading and two paragraphs in `<main class=\"page\">`, and center it with a `max-width` in `rem` and `margin: 0 auto`.",
       "In the first paragraph, mark two words with `<span class=\"tag\">`. Make the tags `inline-block` with a background color, padding and a fixed width.",
       "Turn your phone sideways and back. The column should stay centered, the tags should stay inside their line, and nothing should scroll sideways."
     ], write:"Paste your CSS. What changed when you switched the tags from inline to inline-block?"}
   ], proof:"A centered reading column that fits a phone screen without sideways scrolling, with inline-block tags inside the text."},
   read:[
     {book:"mdn", where:"CSS styling basics → “The box model” (block and inline boxes, margin collapsing)"},
     {book:"mdn", where:"CSS styling basics → “Sizing items in CSS” (min- and max- sizes)"}
   ]
  },
  /* ===================== LESSON 10 · Flexbox ===================== */
  {id:"t2u3-l5", title:"Layout in a row: flexbox", minutes:70,
   goals:[
     "Line items up in a row with `display: flex` on their parent",
     "Space items with `gap`, and place them along the row with `justify-content`",
     "Line items up across the row with `align-items`",
     "Let items wrap with `flex-wrap`, share space with `flex: 1`, and stack them with `flex-direction: column`"
   ],
   hook:{q:"A café’s `<nav>` holds three links, styled as blocks, so they are stacked one under another. You want them side by side. Where does the fix go?", options:["On each link","On the `<nav>`, their parent","On the `<body>`","In the HTML: the links must be rewritten"], answer:1, reveal:"**On the `<nav>`, their parent.** Flexbox, the layout tool in this lesson, is switched on in the container. Its direct children then line up in a row. You’ll do exactly this in the first Lab challenge."},
   learn:[
    {h:"From stacked boxes to layouts", body:[
      {lead:"Left alone, block boxes stack down the page and inline boxes flow along lines of text. That’s called normal flow."},
      "**Time for this lesson:** about 20 minutes of reading and about 50 minutes of practice. The practice includes four **Your turn** tasks with a Lab challenge, the Try questions, the check questions and a small Apply task. Everything **works on a phone**.",
      "Normal flow is a good default, because it’s readable on any screen. But real pages also need things side by side. Think of a row of links, a header with a logo on the left and a menu on the right, or a gallery of photos in columns.",
      "Modern CSS has two layout systems built for this, and every current browser supports both:",
      {list:[
        "**[[flexbox|Flexbox]]** lays items out in **one direction**: a row, or a column. It suits navigation bars, toolbars, a row of buttons, a card’s contents. This lesson.",
        "**[[grid-layout|Grid]]** lays items out in **two directions**: rows and columns at once. It suits galleries, card grids and whole-page layouts. Lesson 11."
      ]},
      "Both work the same way: you set `display` on the **parent** (the container), and its direct children are laid out. You may see older sites using floats or HTML tables for layout. Those methods are outdated for this job; floats are still used for wrapping text around an image."
    ]},
    {h:"Flexbox: a row of items", body:[
      "Here’s a café’s navigation, three links in a `<nav>`:",
      {code:'<nav class="links">\n  <a href="#menu">Menu</a>\n  <a href="#hours">Hours</a>\n  <a href="#find">Find us</a>\n</nav>', lang:"html", label:"HTML"},
      {code:".links {\n  display: flex;\n  gap: 1rem;\n}", lang:"css", weblab:"wl-flex-row", cap:"The links are in a row, with exactly 1rem between neighbors and no extra space at the ends."},
      "`display: flex` makes `.links` a **flex container** and each child a **flex item**. Items line up along the **main axis**, which is a row by default. The other direction, across the row, is the **cross axis**.",
      "`gap` sets the space **between** items. That is cleaner than putting margins on each item: there’s no extra space before the first item or after the last.",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="t2u3ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="40" y="30" width="290" height="116" rx="6" stroke-width="2"/><text class="s" x="48" y="24">.links { display: flex; }</text><rect class="d-lup" x="47" y="58" width="76" height="76" rx="6" stroke-width="2"/><text x="85" y="101" text-anchor="middle">item 1</text><rect class="d-lup" x="147" y="58" width="76" height="76" rx="6" stroke-width="2"/><text x="185" y="101" text-anchor="middle">item 2</text><rect class="d-lup" x="247" y="58" width="76" height="76" rx="6" stroke-width="2"/><text x="285" y="101" text-anchor="middle">item 3</text><path class="d-rose" d="M123,46 L147,46 M123,40 L123,52 M147,40 L147,52" stroke-width="2"/><text class="s" x="155" y="50">gap</text><path class="d-ink" d="M40,166 L328,166" stroke-width="2" marker-end="url(#t2u3ar2)"/><path class="d-ink" d="M20,30 L20,144" stroke-width="2" marker-end="url(#t2u3ar2)"/><text x="10" y="194">→ main axis (the row):</text><text class="s" x="26" y="210">justify-content spreads items along it</text><text x="10" y="232">↓ cross axis: align-items</text><text class="s" x="26" y="248">lines items up across the row</text></svg>', alt:"A flex container drawn as a wide panel holding three equal items side by side, with a small bracket marking the gap between items 1 and 2. A horizontal arrow under the container is the main axis, controlled by justify-content. A vertical arrow beside it is the cross axis, controlled by align-items.", cap:"A flex container and its two axes. `justify-content` works along the row; `align-items` works across it."},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      {ol:[
        "Open the challenge **A row with flexbox** (link below). Its CSS already makes each link a block, so they stack.",
        "Under the existing rule, add a new rule for `.links` with `display: flex;` and `gap: 16px;`.",
        "The three links should line up in a row, 16 px apart. Press **Check**: three green ticks.",
        "Try putting `display: flex;` in the `.links a` rule instead, and remove it from `.links`. The links stack again: flexbox goes on the parent. Put it back."
      ]},
      {lab:"wl-flex-row", t:"Challenge: A row with flexbox (works on a phone)"}
    ]},
    {h:"Placing items along the row: justify-content", body:[
      "When the row has spare space, `justify-content` on the container decides where the items go:",
      {table:[
        ["Value","Where the items go"],
        ["`flex-start` (how the default behaves)","Bunched at the start; spare space at the end"],
        ["`center`","Bunched in the middle"],
        ["`flex-end`","Bunched at the end"],
        ["`space-between`","First item at the start, last at the end, equal gaps between"],
        ["`space-evenly`","Equal space before, between and after every item"]
      ]},
      {code:'<style>\n.links {\n  display: flex;\n  gap: 1rem;\n  justify-content: space-between;\n}\n</style>\n<nav class="links">\n  <a href="#">Menu</a>\n  <a href="#">Hours</a>\n  <a href="#">Find us</a>\n</nav>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again** and type the code above.",
        "With `space-between`, **Menu** should touch the left edge, **Find us** the right edge, and **Hours** sit halfway between.",
        "Change the value to `center`: all three links bunch in the middle. Then try `flex-end` and `space-evenly`, and compare with the table.",
        "Keep the page for Your turn 3."
      ]}
    ]},
    {h:"Lining items up across the row: align-items", body:[
      "`align-items` works across the row. Its default, `stretch`, makes every item as tall as the row. Other values are `center`, `flex-start` and `flex-end`.",
      "A common pattern is a header with a site name on the left and the opening hours on the right, their middles lined up:",
      {code:'<style>\n.header {\n  display: flex;\n  justify-content: space-between;\n  background-color: honeydew;\n}\n\n.header p {\n  background-color: white;\n}\n</style>\n<div class="header">\n  <h1>Sunrise Café</h1>\n  <p>Open 7 to 3</p>\n</div>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, tap **Start again** and type the code above. The white background shows the edges of the paragraph’s box.",
        "The white box should be much taller than the words **Open 7 to 3**, with the words at its top. That is `stretch`, the default.",
        "Add `align-items: center;` to the `.header` rule. The white box should shrink to fit its words and move to the middle, level with **Sunrise Café**."
      ]},
      {tip:"Easy way to remember: `justify-content` follows the direction items flow (the main axis); `align-items` works across it. In a row, `align-items: center` is how you center things vertically."}
    ]},
    {h:"Wrapping, sharing and stacking", body:[
      "When there isn’t enough room, flex items squeeze onto one line by default. If they can’t squeeze enough, they stick out and the page scrolls sideways. For a set of tags or buttons, let them wrap onto new lines instead:",
      {code:'<style>\n.tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n\n.tags span {\n  background-color: lavender;\n  padding: 4px 8px;\n}\n</style>\n<div class="tags">\n  <span>tomatoes</span>\n  <span>beans</span>\n  <span>pumpkins</span>\n  <span>herbs</span>\n  <span>strawberries</span>\n  <span>sunflowers</span>\n</div>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, tap **Start again** and type the code above, but leave out the line `flex-wrap: wrap;` at first.",
        "With your phone upright, the six tags should try to fit on one line, and the preview should scroll sideways.",
        "Add `flex-wrap: wrap;`. The tags should flow onto two lines, with 0.5rem between them in both directions, and the sideways scrolling should stop."
      ]},
      "Two more settings you will use often:",
      {list:[
        "**`flex: 1`** on each item makes the items share the row’s space equally. Three items with `flex: 1` in a 620 px row with 10 px gaps are each (620 − 20) ÷ 3 = 200 px wide, however long their text is. An item without `flex: 1` keeps its own size, and the `flex: 1` items share what is left.",
        "**`flex-direction: column`** on the container turns the main axis downwards, so the items stack. That sounds like normal flow, but `gap` and `align-items` still work, which is handy inside a card. Lesson 12 uses it to stack two columns on narrow screens."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`display: flex` goes on the items.”** It goes on the parent. The children become flex items automatically.",
        "**“`justify-content` centers vertically.”** In a row, it works horizontally (the main axis). `align-items` works across.",
        "**“Flex items wrap by themselves.”** By default they stay on one line. Add `flex-wrap: wrap`.",
        "**“`gap` adds space around the outside too.”** It only goes between items.",
        "**“Flexbox needs a fixed width on every item.”** Items size themselves from their content, or share space with `flex: 1`."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l5-x1", type:"mcq", q:"Kaito wants the four `<li>` items of his `<ul class=\"steps\">` side by side in a row. Where does `display: flex` go?", after:1, options:[
      {t:"On the `ul`: `.steps { display: flex; }`", ok:true, why:"Flexbox is set on the container. Its direct children, the four `li` elements, become flex items and line up in a row."},
      {t:"On each `li`: `.steps li { display: flex; }`", why:"That makes each `li` a flex container for its own contents. The `li` elements themselves still stack, because their parent isn’t a flex container."},
      {t:"On the `body`", why:"Only direct children of a flex container become flex items. The `li` elements are inside the `ul`, so a flex `body` would lay out the `ul` and its siblings, not the list items."},
      {t:"On the `ul` and on every `li`, or it won’t work", why:"Only the container needs it. Adding it to the items too changes how each item’s own contents are arranged."}
    ]},
    {id:"t2u3-l5-x2", type:"match", q:"A flex container in its default row direction has three items and plenty of spare space. Match each `justify-content` value with what you’d see.", after:2, pairs:[
      ["flex-start","All three items bunched at the start of the row","It’s what the default does: items start at the beginning of the main axis, and the spare space is left at the end."],
      ["center","The items bunched together in the middle","The spare space is split equally before the first item and after the last."],
      ["flex-end","The items bunched at the end of the row","The spare space goes before the first item."],
      ["space-between","First item at the start, last at the end, equal gaps between the items","The spare space is shared out equally between the items, with none at the two ends."]
    ]},
    {id:"t2u3-l5-x3", type:"mcq", q:"Amara’s header is a flex row containing a small logo and a taller block of links. She wants their **vertical** centers lined up. Which declaration on the header does that?", after:3, options:[
      {t:"`align-items: center`", ok:true, why:"In a row, the cross axis runs vertically, and `align-items` positions items along the cross axis."},
      {t:"`justify-content: center`", why:"In a row, `justify-content` works horizontally, along the main axis. It would move both items to the middle of the row instead."},
      {t:"`text-align: center`", why:"That centers lines of text inside each box. It doesn’t align flex items with each other."},
      {t:"`vertical-align: middle`", why:"`vertical-align` applies to inline boxes and table cells, not to flex items."}
    ]},
    {id:"t2u3-l5-x10", type:"mcq", q:"Mei’s 12 category buttons are in a flex row. On her phone, the row sticks out past the screen and the page scrolls sideways. What should she add to the container?", after:4, options:[
      {t:"`flex-wrap: wrap;`", ok:true, why:"Right. Flex items stay on one line by default. `flex-wrap: wrap` lets them flow onto new lines, so they fit the screen."},
      {t:"`justify-content: center;`", why:"That moves the items to the middle of the row, but they still stay on one line that is too long."},
      {t:"`gap: 0;`", why:"Removing the gap saves a little space, but 12 buttons still won’t fit on one line of a phone screen."},
      {t:"`align-items: center;`", why:"That lines the items up across the row. It doesn’t start new lines."}
    ]},
    {id:"t2u3-l5-x11", type:"number", q:"A flex container is 920 px wide with `gap: 20px`. Its four items each have `flex: 1`. How wide is each item?", answer:215, tol:0.5, unit:"px", after:4, why:"Take the gaps out first: four items have three gaps, 3 × 20 = 60 px. That leaves 920 − 60 = 860 px, shared equally: 860 ÷ 4 = **215 px**.", wrongs:[
      {v:230, tol:0.5, why:"That divides the full 920 px by 4 and forgets the gaps. Take out the three 20 px gaps first."},
      {v:210, tol:0.5, why:"That takes out four gaps. Four items in a row have only three gaps between them."},
      {v:20, tol:0.5, why:"That’s the gap, the space between items, not the width of an item."}
    ], hint2:"Count the gaps between four items, subtract them, then share what’s left equally."}
   ],
   apply:{intro:"Build a page header with flexbox. Works on a phone.", tasks:[
     {t:"A header with a menu (works on a phone, about 12 minutes)", how:[
       "In your scratch page, make a `<header class=\"top\">` with a site name in a `<p>` and a `<nav>` holding four links.",
       "Make `.top` a flex row with `justify-content: space-between` and `align-items: center`.",
       "Make the `nav` a flex row too, with a `gap`, and add `flex-wrap: wrap` so the links can wrap on a narrow screen.",
       "Turn your phone sideways and back. Nothing should stick out past the edge."
     ], write:"Paste your CSS. Which property placed the site name and the menu at opposite ends?"}
   ], proof:"A header with a site name and a menu at opposite ends, centered vertically, whose links wrap on a narrow screen."},
   read:[
     {book:"mdn", where:"CSS layout → “Flexbox”"}
   ]
  },
  /* ===================== LESSON 11 · Grid ===================== */
  {id:"t2u3-l11", title:"Rows and columns: grid", minutes:65,
   goals:[
     "Build a grid of columns with `display: grid`, `grid-template-columns` and `gap`",
     "Work out column widths from the `fr` unit, and read `repeat()`",
     "Read `repeat(auto-fit, minmax(12rem, 1fr))` piece by piece, and predict how many columns it gives",
     "Choose between flexbox and grid for a layout"
   ],
   hook:{q:"A gallery has six photos. You want them in neat columns that line up, three across on a laptop and one on a phone. Which tool fits best?", options:["Flexbox, because it makes rows","Grid, because it controls rows and columns together","A table element","Six separate `<div>`s with fixed widths"], answer:1, reveal:"**Grid.** Flexbox arranges items in one direction, so items on different rows don’t line up with each other. Grid controls columns and rows at once. In this lesson you build grids, and one line of grid CSS that changes the number of columns to fit the screen."},
   learn:[
    {h:"A grid of columns", body:[
      {lead:"Grid is for layouts where columns matter. You describe the columns on the container, and the children fill the cells in order."},
      "**Time for this lesson:** about 15 minutes of reading and about 50 minutes of practice. The practice includes three **Your turn** tasks with a Lab challenge, the Try questions, the check questions and a small Apply task. Everything **works on a phone**.",
      {code:'<div class="gallery">\n  <div>Seeds</div>\n  <div>Tools</div>\n  <div>Soil</div>\n  <div>Pots</div>\n</div>', lang:"html", label:"HTML"},
      {code:".gallery {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}", lang:"css", weblab:"wl-grid", cap:"Three equal columns, 1rem apart. Seeds, Tools and Soil fill the first row. Pots starts the second row."},
      "Read it line by line:",
      {list:[
        "`display: grid` makes `.gallery` a grid container. Its direct children become grid items.",
        "`grid-template-columns` lists the columns, one value for each. `repeat(3, 1fr)` is shorthand for `1fr 1fr 1fr`: three columns of one share each.",
        "**`fr`** means a fraction of the free space: what’s left after the gaps. Three columns of `1fr` get a third each.",
        "**`gap`** works just as in flexbox: space between rows and columns, never around the outside."
      ]},
      "The children fill the cells from left to right, then start a new row when one is full. You don’t need to say which item goes where.",
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      {ol:[
        "Open the challenge **A three-column grid** (link below). Its HTML has six `div`s inside `<div class=\"cards\">`.",
        "Under the existing rule, add a `.cards` rule with `display: grid;`, `grid-template-columns: repeat(3, 1fr);` and `gap: 12px;`.",
        "The six cards should form two rows of three equal columns. Press **Check**: three green ticks.",
        "Change `3` to `2`. You should see three rows of two. Change it back."
      ]},
      {lab:"wl-grid", t:"Challenge: A three-column grid (works on a phone)"}
    ]},
    {h:"Sharing out the space: fr", body:[
      "Columns don’t have to be equal. `1fr 2fr` makes two columns, and the second gets twice the share of the first. To work out the widths, take the gaps out first, then share the rest:",
      {ex:"Container: 940 px wide\ngrid-template-columns: 1fr 2fr;\ngap: 40px;\n\nFree space: 940 − 40 = 900 px\n3 shares (1 + 2): 900 ÷ 3 = 300 px each\nColumns: 300 px and 600 px", label:"Worked example: sharing out fr", mono:true},
      {fig:'<svg viewBox="0 0 340 170"><text x="10" y="20">940 px wide, gap 40 px</text><rect class="d-sage" x="10" y="32" width="102" height="64" rx="6" stroke-width="2"/><text x="61" y="60" text-anchor="middle">1fr</text><text class="s" x="61" y="80" text-anchor="middle">300 px</text><path class="d-rose" d="M112,64 L126,64 M112,56 L112,72 M126,56 L126,72" stroke-width="2"/><rect class="d-lup" x="126" y="32" width="204" height="64" rx="6" stroke-width="2"/><text x="228" y="60" text-anchor="middle">2fr</text><text class="s" x="228" y="80" text-anchor="middle">600 px</text><text class="s" x="10" y="124">Take out the gap: 940 − 40 = 900.</text><text class="s" x="10" y="142">Share by fractions: 900 ÷ 3 = 300 per fr.</text><text class="s" x="10" y="160">The gap itself is never part of a column.</text></svg>', alt:"A grid 940 px wide with a 40 px gap. The first column, 1fr, is 300 px; a small bracket marks the gap; the second column, 2fr, is 600 px. Notes: take out the gap, 940 minus 40 is 900; share by fractions, 900 divided by 3 is 300 per fr; the gap is never part of a column.", cap:"`1fr 2fr` with a gap: the gap comes out first, then the fractions share the rest."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again**. Write a `<style>` element with a `.two` rule: `display: grid;`, `grid-template-columns: 1fr 2fr;` and `gap: 1rem;`. Add `.two div { background-color: lightyellow; }` so you can see the columns.",
        "Under it, write `<div class=\"two\">` with two `div`s inside, **Small** and **Big**, then `</div>`.",
        "**Big** should be exactly twice as wide as **Small**. Upright on most phones, they are about 105 px and 211 px.",
        "Change the columns to `1fr 1fr 2fr` and add a third `div`. The last one should be the widest, because it has 2 of the 4 shares."
      ]}
    ]},
    {h:"As many columns as fit", body:[
      "One pattern does a lot of responsive work on its own. It fits as many columns as there’s room for, each at least 12rem (192 px) wide:",
      {code:".cards {\n  display: grid;\n  grid-template-columns: repeat(\n    auto-fit, minmax(12rem, 1fr)\n  );\n  gap: 1rem;\n}", lang:"css", cap:"On a phone held upright that’s one column. On a laptop, as many as fit: six items at 1280 px wide make six columns."},
      "It packs three new words into one line, so take them one at a time:",
      {ol:[
        "**`minmax(12rem, 1fr)`** describes one column: **at least** 12rem wide, and **at most** one share of the free space.",
        "**`auto-fit`** in place of a number tells `repeat()`: “make as many of these columns as fit in the width”.",
        "So the browser asks: how many 12rem columns, plus gaps, fit? Then it stretches them with `1fr` to fill the row exactly."
      ]},
      {code:'<style>\n.cards {\n  display: grid;\n  grid-template-columns: repeat(\n    auto-fit, minmax(12rem, 1fr)\n  );\n  gap: 1rem;\n}\n\n.cards div {\n  background-color: lightyellow;\n  padding: 8px;\n}\n</style>\n<div class="cards">\n  <div>Seeds</div>\n  <div>Tools</div>\n  <div>Soil</div>\n  <div>Pots</div>\n  <div>Gloves</div>\n  <div>Labels</div>\n</div>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, tap **Start again** and type the code above. (The **Copy** button above the box can save typing.)",
        "With your phone upright, the six cards should stack in **one** column. The preview is about 330 px wide inside, and two columns would need 192 + 16 + 192 = 400 px.",
        "Turn your phone sideways. On most phones you should now see **three** columns, because the preview is about 720 px wide inside and four columns would need 816 px.",
        "No media query was needed: the columns change by themselves."
      ]}
    ]},
    {h:"Flexbox or grid?", body:[
      {table:[
        ["Choose","When"],
        ["Flexbox","Items in one line that wraps: menus, toolbars, tags, the inside of a card"],
        ["Grid","You care about rows and columns lining up: galleries, card grids, page layout"]
      ]},
      "They combine well: a grid of cards, where each card uses flexbox inside.",
      "One difference from normal flow: margins don’t collapse between grid items (or flex items). Two grid items one above the other, each with `margin: 20px`, are 40 px apart. That is one reason to space grid items with `gap` instead of margins."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“`display: grid` goes on each item.”** Like flexbox, it goes on the container.",
        "**“`3fr` means three columns.”** The number of values is the number of columns. `3fr` alone is one column; `1fr 1fr 1fr` is three.",
        "**“`fr` shares out the whole width.”** It shares what’s left after the gaps and any fixed sizes.",
        "**“I must say where each item goes.”** Items fill the cells in order by themselves.",
        "**“Responsive columns always need a media query.”** `repeat(auto-fit, minmax(…))` adjusts the number of columns on its own."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l5-x5", type:"mcq", q:"Which of these means exactly the same as `grid-template-columns: repeat(3, 1fr);`?", after:0, options:[
      {t:"`grid-template-columns: 1fr 1fr 1fr;`", ok:true, why:"`repeat(3, 1fr)` writes `1fr` three times: three equal columns."},
      {t:"`grid-template-columns: 3fr;`", why:"That’s a single column taking all the free space. The number of values is the number of columns."},
      {t:"`grid-template-columns: 33%;`", why:"That’s one column a third wide, with nothing for the other two. Percentages also ignore the gap, so three 33% columns plus gaps could overflow."},
      {t:"`grid-template-rows: 1fr 1fr 1fr;`", why:"That defines three rows, not three columns."}
    ]},
    {id:"t2u3-l5-x4", type:"number", q:"A grid container is exactly 620 px wide (no padding or border) with `grid-template-columns: 1fr 2fr;` and `gap: 20px;`. How wide is the **second** column?", answer:400, tol:0.5, unit:"px", after:1, why:"First take the gap out: 620 − 20 = 600 px of free space. There are 3 fractions (1 + 2), so 1fr = 200 px and the second column, 2fr, is **400 px**.", wrongs:[
      {v:413.33, tol:0.5, why:"That shares out all 620 px without taking the 20 px gap out first. `fr` divides the space left **after** gaps."},
      {v:310, tol:0.5, why:"That splits the width in half. `1fr 2fr` gives the second column twice the share of the first, not an equal share."},
      {v:200, tol:0.5, why:"200 px is one fraction, the width of the **first** column. The second column is 2fr: 400 px."}
    ], hint2:"Subtract the gap, then divide by the total number of fractions."},
    {id:"t2u3-l11-x1", type:"mcq", q:"In `grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));`, what does `minmax(10rem, 1fr)` say about each column?", after:2, options:[
      {t:"At least 10rem wide, and at most one share of the free space", ok:true, why:"Right. `minmax()` gives a smallest and a largest size. The columns never get narrower than 10rem, and they stretch to fill the row."},
      {t:"Exactly 10rem wide", why:"10rem is only the smallest size. With `1fr` as the largest, the columns stretch when there is spare room."},
      {t:"At most 10rem wide", why:"It’s the other way round: 10rem is the minimum, the first value in `minmax()`."},
      {t:"Ten columns, each one share wide", why:"`10rem` is a length, not a count. The number of columns comes from `auto-fit`."}
    ]},
    {id:"t2u3-l11-x2", type:"number", q:"A grid container is 650 px wide inside, with `gap: 16px` and `grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));`. The root font size is 16 px, and there are eight items. How many columns does the first row have?", answer:3, tol:0, unit:"columns", after:2, why:"Each column needs at least 12 × 16 = 192 px. Three columns need 3 × 192 + 2 × 16 = 608 px, which fits in 650. Four would need 4 × 192 + 3 × 16 = 816 px, which doesn’t. So **3**.", wrongs:[
      {v:4, tol:0, why:"Four columns need 4 × 192 = 768 px plus three 16 px gaps, 816 px in all. That is more than 650."},
      {v:8, tol:0, why:"With `auto-fit`, the number of columns comes from the width, not from the number of items. The other items move to the next rows."},
      {v:1, tol:0, why:"One column is what a phone held upright shows. 650 px has room for more 192 px columns."}
    ], hint2:"Work out one column’s minimum in px, then try 3 columns and 4 columns with their gaps."},
    {id:"t2u3-l11-x3", type:"sort", q:"Sort these layouts by the tool that fits them best.", buckets:["Flexbox","Grid"], after:3, items:[
      {t:"A row of five links in a site’s header", b:0, why:"Items in one line: flexbox’s main job."},
      {t:"A set of tags that wraps onto new lines", b:0, why:"One direction with wrapping: flexbox with `flex-wrap: wrap`."},
      {t:"A photo gallery whose columns line up", b:1, why:"Columns and rows lining up in both directions is grid’s job."},
      {t:"A page with a sidebar column and a main column", b:1, why:"A page layout of columns is a typical grid use."},
      {t:"A logo on the left and a menu on the right", b:0, why:"Two items at opposite ends of one row: flexbox with `justify-content: space-between`."},
      {t:"Twelve product cards in equal columns", b:1, why:"A card grid, where every column should line up: grid."}
    ]}
   ],
   apply:{intro:"Build a gallery that fits any screen. Works on a phone.", tasks:[
     {t:"A card grid (works on a phone, about 12 minutes)", how:[
       "In your scratch page, make a `<div class=\"cards\">` with at least six cards. Each card is a `div` with a short heading and one line of text.",
       "Give `.cards` `display: grid`, a `gap` and `grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))`.",
       "Give each card a background color and some padding.",
       "Count the columns upright and sideways. Then change `10rem` to `14rem` and count again."
     ], write:"How many columns did you see upright and sideways, with 10rem and with 14rem?"}
   ], proof:"A grid of at least six cards that shows a different number of columns upright and sideways, with no media query."},
   read:[
     {book:"mdn", where:"CSS layout → “CSS grid layout”"}
   ]
  },
  /* ===================== LESSON 12 · Responsive pages ===================== */
  {id:"t2u3-l12", title:"Responsive pages and media queries", minutes:75,
   goals:[
     "Explain what the viewport tag does and why every page needs it",
     "Use flexible widths and shrinking images so nothing makes a phone scroll sideways",
     "Write a media query and say at which widths its rules apply",
     "Build a mobile-first layout that adds columns on wider screens, and read the desktop-first `max-width` version"
   ],
   hook:{q:"A page has no viewport `<meta>` tag. How wide do many phone browsers, including Safari on iPhone, pretend the screen is when they lay it out?", options:["Exactly as wide as the phone","About 360 px","About 980 px","1920 px, a full desktop screen"], answer:2, reveal:"**About 980 px.** Without the tag, many phone browsers assume the page was designed for a desktop. They lay it out about 980 px wide and shrink the whole thing to fit, so text becomes tiny. One line in the `<head>` fixes it. It is the first step of responsive design, the topic of this lesson."},
   learn:[
    {h:"One page, every screen", body:[
      {lead:"Responsive design means one page that adapts to any screen, from a small phone to a wide monitor."},
      "**Time for this lesson:** about 20 minutes of reading and about 55 minutes of practice. The practice includes four **Your turn** tasks with a Lab challenge, the Try questions, the check questions and an Apply task. They all **work on a phone**, and turning your phone sideways is the test. One optional Apply step **needs a computer**.",
      "[[responsive|Responsive design]] is one page for every screen, instead of a separate mobile site. It rests on a few habits. You already know some of them: `max-width`, `rem`, flexbox and grid all adapt to the space they have.",
      "**1. The viewport tag.** This line belongs in every page’s `<head>`:",
      {code:'<meta name="viewport"\n  content="width=device-width, initial-scale=1">', lang:"html", cap:"It tells phone browsers to use the device’s real width as the [[viewport]] width, instead of pretending to be about 980 px wide. `initial-scale=1` starts the page at normal zoom."},
      "The [[viewport]] is the area of the browser window where the page is shown. Without the tag, a phone’s viewport is a pretend desktop width, so none of your narrow-screen CSS ever applies. The Web Lab adds this tag to every preview for you, so you can’t forget it there. On your own pages, you write it yourself."
    ]},
    {h:"Flexible widths and images", body:[
      "**2. Flexible widths.** Use `max-width`, percentages, `fr` and `rem` instead of fixed pixel widths for big boxes. A box set to `width: 500px` makes a phone scroll sideways; `max-width: 500px` never does.",
      {code:'<style>\n.banner {\n  width: 500px;\n  background-color: gold;\n}\n</style>\n<div class="banner">Spring fair on Saturday</div>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {h:"Your turn 1 · works on a phone · about 4 minutes"},
      {ol:[
        "In your scratch page, **Your first page**, tap **Start again** and type the code above.",
        "With your phone upright, the gold banner should stick out past the right edge of the preview, and the preview scrolls sideways.",
        "Change `width` to `max-width`. The banner should now fit the preview exactly, with no sideways scrolling. Turn your phone sideways: the banner stops at 500 px."
      ]},
      "**3. Images that shrink.** By default an image shows at its natural size, so a 2000 px photo pokes far out of a phone screen. This rule makes images shrink to fit their container, but never grow past their natural size:",
      {code:"img {\n  max-width: 100%;\n  height: auto;\n}", lang:"css", cap:"`height: auto` keeps the proportions when the width shrinks, even if the HTML gives the image `width` and `height` attributes."},
      {tip:"The Web Lab’s preview already gives every image `max-width: 100%`, as one of its tidy defaults. So in the Lab, adding this rule changes nothing you can see. On your own pages, it matters."}
    ]},
    {h:"Media queries", body:[
      "**4. Media queries where the layout needs to change.** Sometimes something should change at a certain width, such as going from one column to three. A [[media-query|media query]] applies the rules inside it only when a condition is true:",
      {code:'<style>\nbody {\n  background-color: white;\n}\n\n@media (min-width: 40rem) {\n  body {\n    background-color: lightyellow;\n  }\n}\n</style>\n<p>Turn your phone sideways.</p>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      "Read `@media (min-width: 40rem)` as “when the viewport is **at least** 40rem wide”. The rules inside its own braces only apply while that is true. So the media query has two sets of braces: its own, and the rule’s.",
      "In media queries, `rem` means the browser’s default font size, normally 16 px. So 40rem is 40 × 16 = 640 px, and the condition includes exactly 640. Current browsers also accept a newer form, `@media (width >= 40rem)`, which means the same thing.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      {ol:[
        "In your scratch page, tap **Start again** and type the code above. Count the braces: the `@media` line opens one, the `body` rule inside opens another, and both must be closed.",
        "Upright, most phones are narrower than 640 px, so the background should stay **white**.",
        "Turn your phone sideways. On most phones the preview is now wider than 640 px, and the background should turn **pale yellow**. Turn it back: white again.",
        "If your phone is still white when sideways, it is narrower than 640 px sideways. Change `40rem` to `30rem` (480 px) and try again."
      ]}
    ]},
    {h:"Mobile-first layouts", body:[
      "The usual approach is **[[mobile-first]]**: write the simple, one-column layout for narrow screens as your base CSS. Then add media queries that adjust it when there’s more room. Here a community garden page shows its plots in one column on phones and three on wider screens:",
      {code:'<style>\n/* Base: every screen */\n.plots {\n  display: grid;\n  gap: 1rem;\n}\n\n.plots div {\n  background-color: honeydew;\n  padding: 8px;\n}\n\n/* 40rem (640 px) and up */\n@media (min-width: 40rem) {\n  .plots {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n</style>\n<div class="plots">\n  <div>Plot A</div>\n  <div>Plot B</div>\n  <div>Plot C</div>\n</div>', lang:"html", label:"HTML with a style element", weblab:"wl-first-page"},
      {fig:'<svg viewBox="0 0 340 260"><defs><marker id="t2u3ar3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-panel" x="10" y="16" width="90" height="196" rx="10" stroke-width="2"/><rect class="d-sage" x="20" y="30" width="70" height="50" rx="4" stroke-width="1.5"/><rect class="d-sage" x="20" y="90" width="70" height="50" rx="4" stroke-width="1.5"/><rect class="d-sage" x="20" y="150" width="70" height="50" rx="4" stroke-width="1.5"/><text x="10" y="234">base CSS:</text><text class="s" x="10" y="250">one column</text><path class="d-ink" d="M108,114 L136,114" stroke-width="2" marker-end="url(#t2u3ar3)"/><rect class="d-panel" x="144" y="16" width="186" height="120" rx="8" stroke-width="2"/><rect class="d-lup" x="154" y="30" width="50" height="92" rx="4" stroke-width="1.5"/><rect class="d-lup" x="212" y="30" width="50" height="92" rx="4" stroke-width="1.5"/><rect class="d-lup" x="270" y="30" width="50" height="92" rx="4" stroke-width="1.5"/><text x="144" y="160">@media (min-width: 40rem)</text><text class="s" x="144" y="178">adds three columns when the</text><text class="s" x="144" y="194">screen is 640 px or wider</text></svg>', alt:"On the left, a tall narrow phone screen with three boxes stacked in one column, labeled base CSS, one column. An arrow points right to a wide screen with the same three boxes side by side in three columns. It is labeled at-media min-width 40rem, which adds three columns when the screen is 640 px or wider.", cap:"Mobile-first: the base CSS is the phone layout; the media query adds columns when there’s room."},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      {ol:[
        "In your scratch page, tap **Start again** and type the code above.",
        "Upright, the three plots should be stacked in one column. A grid with no `grid-template-columns` has one column.",
        "Turn your phone sideways: the plots should move into three columns side by side.",
        "Move the whole `@media` block to the top of the `<style>` element, above the base rules, and turn sideways again. The plots still form three columns, because the base rule doesn’t set `grid-template-columns`, so nothing competes with the media query. (A check question looks at what happens when the base rule **does** set it.)"
      ]},
      "Why mobile-first? The base CSS stays simple. Phones don’t have to apply wide-screen rules only to undo them. And you’re pushed to decide what really matters on a small screen.",
      "Choose **[[breakpoint|breakpoints]]** (the widths where your layout changes) by looking at your content. Make the window wider until the design starts to look stretched or empty, and add a query there. Don’t chase the sizes of particular phone models: there are far too many."
    ]},
    {h:"The other way round: max-width", body:[
      "You’ll also meet the opposite, `max-width`, which means “**at most**”. `@media (max-width: 600px)` applies at 600 px and narrower, including exactly 600. That is the **desktop-first** way: the base CSS is the wide layout, and the query fixes it for narrow screens.",
      {code:".cols {\n  display: flex;\n  gap: 16px;\n}\n\n@media (max-width: 600px) {\n  .cols {\n    flex-direction: column;\n  }\n}", lang:"css", weblab:"wl-responsive", cap:"Two columns side by side on wide screens. At 600 px or narrower, `flex-direction: column` from Lesson 10 stacks them."},
      "The Web Lab challenge below asks for exactly this. (The mobile-first version would start stacked and use `@media (min-width: 601px)` to go side by side.)",
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      {ol:[
        "Open the challenge **Stack on small screens** (link below). Its CSS already makes `.cols` a flex row of two sections.",
        "At the end of the CSS, add the `@media (max-width: 600px)` block from the box above, with the `.cols` rule inside it.",
        "Upright, the preview is narrower than 600 px, so the two sections should stack. Sideways, on most phones they go back to side by side.",
        "Press **Check**: three green ticks. The Lab tests the page at 700, 400 and exactly 600 px wide."
      ]},
      {lab:"wl-responsive", t:"Challenge: Stack on small screens (works on a phone)"},
      {tip:"On a computer, test by dragging the browser window narrower. Or use the device toolbar in developer tools ([[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]] in Chrome and Edge with the tools open; [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:M]] on a Mac). Firefox calls it Responsive Design Mode: [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]], or [[kbd:Cmd]] + [[kbd:Option]] + [[kbd:M]] on a Mac. Look for anything that makes the page scroll sideways."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Responsive means a separate mobile site.”** It means one page whose layout adapts to the space it has.",
        "**“I need a media query for every phone model.”** Flexible layouts adapt on their own; add breakpoints only where your content needs them.",
        "**“Without the viewport tag, my media queries will still work on phones.”** Many phone browsers then pretend the screen is about 980 px wide, so your narrow-screen rules never apply.",
        "**“A media query makes its rules stronger.”** It only decides whether they apply. Inside, they follow the normal cascade.",
        "**“`min-width: 40rem` means narrower than 40rem.”** It means at least 40rem wide. `max-width` means at most."
      ]}
    ]}
   ],
   try:[
    {id:"t2u3-l5-x7", type:"mcq", q:"Fatima’s layout switches to one column below 640 px, and it works when she narrows her laptop’s browser window. On her phone, though, she sees a tiny three-column page. What’s the most likely cause?", after:0, options:[
      {t:"The page is missing `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`", ok:true, why:"Without it, the phone lays the page out as if it were about 980 px wide and shrinks it, so the narrow-screen rules never apply."},
      {t:"Phones don’t support media queries", why:"Every current phone browser supports media queries. They’re just measuring a pretend width of about 980 px here."},
      {t:"She needs a separate stylesheet for phones", why:"One stylesheet with media queries is enough. The phone just needs to report its real width."},
      {t:"Her breakpoint should use px instead of rem", why:"Either unit works in media queries. The real issue is the width the phone reports."}
    ]},
    {id:"t2u3-l5-x8", type:"mcq", q:"Tomás’s 1600 px wide photo makes his page scroll sideways on phones. The HTML gives it `width=\"1600\" height=\"900\"`. Which CSS fixes it without distorting the photo?", after:1, options:[
      {t:"`img { max-width: 100%; height: auto; }`", ok:true, why:"The image can shrink to its container’s width but never grows past its natural size, and `height: auto` keeps its proportions."},
      {t:"`img { width: 100%; height: 100%; }`", why:"`width: 100%` would stretch small images too, and `height: 100%` doesn’t keep the proportions, so photos can be squashed."},
      {t:"`img { max-width: 100%; }` on its own", why:"The width shrinks, but the `height=\"900\"` attribute still sets the height to 900 px, so the photo is squashed. `height: auto` is needed too."},
      {t:"`body { overflow: hidden; }`", why:"That hides the overflow instead of fixing it: the right part of the photo (and anything else wide) is cut off and can’t be reached."}
    ]},
    {id:"t2u3-l5-x6", type:"sort", q:"Ana’s stylesheet has `@media (min-width: 40rem) { … }`. The browsers use the usual default font size of 16 px. At which viewport widths do the rules inside apply?", buckets:["Rules apply","Rules don’t apply"], after:2, items:[
      {t:"360 px (a phone held upright)", b:1, why:"360 is less than 640 (40 × 16), so the condition is false and the base styles are used."},
      {t:"639 px", b:1, why:"Just short: the viewport has to be at least 640 px."},
      {t:"640 px", b:0, why:"`min-width` means “at least”, so exactly 640 px counts."},
      {t:"800 px (a phone held sideways, or a small tablet)", b:0, why:"800 is at least 640."},
      {t:"1280 px (a laptop)", b:0, why:"Any width of 640 or more matches."},
      {t:"412 px", b:1, why:"Below 640, so the rules don’t apply."}
    ]},
    {id:"t2u3-l5-x9", type:"explain", q:"Explain what “mobile-first” CSS means and why it is the usual approach to responsive design.", after:3, hint:"Which layout goes in the base CSS? What does `@media (min-width: 40rem)` add?", model:"Mobile-first means writing the simple, single-column layout for narrow screens as the base CSS. Then you add media queries such as `@media (min-width: 40rem)`. They adjust the layout when there is more room, for example by switching to three columns. This keeps the base CSS simple. Phones don’t have to apply wide-screen rules only to undo them. It also pushes you to decide what really matters on a small screen.", points:["Says the base CSS is the narrow, single-column layout", "Says `min-width` media queries add changes for wider screens", "Gives a reason, such as simpler CSS or phones not undoing wide rules", "Says it makes you decide what matters most on a small screen"]},
    {id:"t2u3-l12-x1", type:"mcq", q:"Kenji’s CSS has `@media (max-width: 600px) { .menu { flex-direction: column; } }`. His window is exactly 600 px wide. Is the menu stacked?", after:4, options:[
      {t:"Yes: `max-width` means “at most”, so 600 px counts", ok:true, why:"Right. The rules apply at 600 px and at every narrower width."},
      {t:"No: the window must be narrower than 600 px", why:"`max-width: 600px` includes 600 itself. Only 601 px and wider are left out."},
      {t:"No: `max-width` queries only work on phones", why:"Media queries test the viewport width on any device, including a laptop window."},
      {t:"Only if the page is mobile-first", why:"A media query works the same in any stylesheet. This one is desktop-first, and it still applies at 600 px."}
    ]}
   ],
   apply:{intro:"Build a small responsive page, such as a club’s event page. Everything works on a phone; turning it sideways is your test. A computer adds one optional step.", tasks:[
     {t:"A mobile-first event page (works on a phone, about 15 minutes)", how:[
       "In your scratch page, make a page with a header, a flexbox navigation row from Lesson 10 and a grid of at least three event cards.",
       "Write the base CSS for a phone: the cards in one column, nothing wider than the screen.",
       "Add `@media (min-width: 40rem)` that puts the cards in three columns.",
       "Upright, check that nothing scrolls sideways. Sideways, check that the columns appear (or use `30rem` if your phone is narrow)."
     ], write:"At what width did your layout change, and did anything stick out?"},
     {t:"Test with the device toolbar (needs a computer, optional, about 5 minutes)", how:{
       win:["On Windows 10 or 11, open your scratch page in Chrome or Edge and press [[kbd:F12]]. Then press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]] for the device toolbar. (In Firefox, use Responsive Design Mode, [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]].)","Drag the width slowly across 640 px and watch the layout change.","At 360 px wide, check that nothing makes the page scroll sideways."],
       mac:["Open your scratch page. In Chrome or Edge, open the developer tools ([[kbd:Cmd]] + [[kbd:Option]] + [[kbd:I]]), then press [[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:M]] for the device toolbar. In Safari, choose **Develop → Enter Responsive Design Mode**.","Drag the width across 640 px.","At 360 px wide, check that nothing makes the page scroll sideways."],
       chromeos:["Open your scratch page. Open the developer tools ([[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:I]]), then press [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:M]] for the device toolbar.","Drag the width across 640 px.","At 360 px wide, check that nothing makes the page scroll sideways."],
       phone:["Phones have no device toolbar. Turning the phone sideways, as in the first task, is the phone version of this test."]
     }}
   ], proof:"A page with a flexbox navigation row, a grid of cards and a mobile-first media query. Nothing scrolls sideways on a phone held upright."},
   read:[
     {book:"mdn", where:"CSS layout → “Responsive web design” and “Media query fundamentals”", note:"Then try the module’s “Challenge: mobile-first”."}
   ]
  }
  ],
  checkpoint:["t2u3-q48","t2u3-q05","t2u3-q07","t2u3-q11","t2u3-q14","t2u3-q24","t2u3-q22","t2u3-q34","t2u3-q35","t2u3-q39","t2u3-q43","t2u3-q42"],
  cpBank:[
    {id:"t2u3-cp01", lesson:"t2u3-l6", level:2, q:"Sam wants to color the `h2` and `h3` headings inside his `.sidebar`, and no other headings. Which selector does exactly that?", options:[{t:"`.sidebar h2, h3`", why:"After a comma, a new selector starts from scratch. This styles the `h2`s inside `.sidebar` and also every `h3` on the whole page."}, {t:"`h2.sidebar, h3.sidebar`", why:"With no space, `h2.sidebar` means an `h2` that itself has the class `sidebar`. Headings inside the sidebar don’t match."}, {t:"`.sidebar h2, .sidebar h3`", ok:true, why:"Each part of a comma list stands alone, so each needs its own `.sidebar` and a space, meaning “inside”."}, {t:"`.sidebar, h2, h3`", why:"Commas only: this styles the sidebar itself, and every `h2` and `h3` on the page, wherever they are."}]},
    {id:"t2u3-cp02", lesson:"t2u3-l8", level:2, q:"Tomás’s CSS has `.price { color: teal; }`, and his HTML says `<span class=\"Price\">`. In DevTools, his rule isn’t listed at all for that span. What’s the most likely cause?", options:[{t:"The capital P: class names are case-sensitive", ok:true, why:"If a rule isn’t listed, its selector doesn’t match (or the file isn’t loading). Here the capital P is the difference."}, {t:"Another, more specific rule is winning over it", why:"A losing rule is still listed in the Styles pane, with a line through it. Not being listed means it doesn’t match."}, {t:"The value `teal` isn’t a valid CSS color", why:"`teal` is a named color. And an invalid declaration would still be listed, with a warning icon."}, {t:"It needs `!important` before it will show", why:"`!important` only helps a rule that matches. This selector never matches the span."}]},
    {id:"t2u3-cp03", lesson:"t2u3-l2", level:1, q:"Kim’s page links `theme.css` first and `base.css` second. Both contain an `h1` rule with a different color. Which color do the headings get?", options:[{t:"The one in `theme.css`, because it is linked first", why:"Coming first doesn’t win. When specificity ties, the later rule wins."}, {t:"The one in `base.css`, because it comes later", ok:true, why:"The selectors are equally specific, so the later declaration wins. This includes the order of linked files."}, {t:"A mix of the two colors", why:"The cascade picks one value for each property. Colors are never blended."}, {t:"Whichever file is shorter", why:"File length has nothing to do with it. Here only the order decides."}]},
    {id:"t2u3-cp04", lesson:"t2u3-l2", level:2, q:"Early in Ana’s CSS: `.card { background-color: white; font-weight: bold; }`. Later: `.card { background-color: ivory; }`. What does a card get?", options:[{t:"An ivory background and normal-weight text", why:"A losing rule doesn’t vanish. Only its conflicting declaration loses, so the bold text stays."}, {t:"A white background and bold text", why:"The selectors are equally specific, so the later declaration, ivory, wins."}, {t:"No background at all, because the rules conflict", why:"Conflicts are normal. The browser always settles them and picks one value."}, {t:"An ivory background and bold text", ok:true, why:"The cascade works one property at a time. The later rule wins the background; the font weight has no rival, so it still applies."}]},
    {id:"t2u3-cp05", lesson:"t2u3-l2", level:3, q:"Near the top of Leo’s CSS is `a:hover { color: crimson; }`. Further down is `nav a { color: navy; }`. A visitor points at a link in the nav. What color is it?", options:[{t:"Navy, because `nav a` comes later", why:"Order only decides between equally specific selectors, and 0-1-1 beats 0-0-2."}, {t:"Navy, because two type selectors outweigh one pseudo-class", why:"Columns are compared from the left. One in the class column beats any number of type selectors."}, {t:"Crimson: `a:hover` (0-1-1) beats `nav a` (0-0-2)", ok:true, why:"A pseudo-class counts in the class column. Specificity is compared before order, so the earlier rule wins."}, {t:"Crimson, but only if he adds `!important`", why:"No `!important` is needed: `a:hover` already wins on specificity."}]},
    {id:"t2u3-cp06", lesson:"t2u3-l3", level:1, q:"Lin’s club site uses the same teal in 30 rules, and the committee may change it next year. What’s the best way to write it?", options:[{t:"Write `teal` in all 30 rules and use find-and-replace later", why:"That works, but it’s easy to miss one. A custom property needs only one edit."}, {t:"Store it once as `--club: teal;` and use `var(--club)`", ok:true, why:"Declare the custom property once, in a `:root` rule, and write `color: var(--club);` in each rule. Change it there and every rule that uses it changes too."}, {t:"Put an inline `style` on each element instead", why:"Inline styles scatter the color through the HTML, which makes it harder to change, not easier."}, {t:"Add `!important` so nothing can override the color", why:"`!important` makes styles harder to change later. It doesn’t store the color in one place."}]},
    {id:"t2u3-cp07", lesson:"t2u3-l9", level:2, q:"Kemal writes only `font-family: \"Garden Sans\";` and loads that font from a font service. Some visitors’ browsers block the download. What do they see?", options:[{t:"No text at all, ever, because the font never arrives", why:"Browsers don’t hide text for good when a font fails. They show a font they have; the question is which one."}, {t:"Verdana, because browsers pick the most similar font they have", why:"Browsers don’t look for a similar font. They try only the fonts listed, then use their default."}, {t:"Garden Sans, because the font is built into the page", why:"A web font is a separate download. If it’s blocked, the visitor doesn’t have it."}, {t:"Text in the browser’s default font, which may be a serif", ok:true, why:"With no fallbacks and no generic family, the browser uses its own default. End every stack with a generic family such as `sans-serif`."}]},
    {id:"t2u3-cp08", lesson:"t2u3-l10", level:2, q:"Nina’s `.card` has `max-width: 20rem`. She adds `text-align: center` to the card, hoping to put it in the middle of the page. What happens?", options:[{t:"The card moves to the middle of the page", why:"A common mix-up: `text-align` works on the content, not on the box’s position."}, {t:"Nothing, because `text-align` needs a width in px", why:"`text-align` works with any width. It centers the content, not the card."}, {t:"The text centers; the card stays on the left", ok:true, why:"`text-align` centers the content inside a box. To center the box itself, give it `margin: 0 auto`."}, {t:"The card stretches to fill the page", why:"`text-align` doesn’t change the width. The card keeps its `max-width`."}]},
    {id:"t2u3-cp09", lesson:"t2u3-l4", level:3, q:"A button has `font-size: 1.5rem` and `padding: 0.5em 1em`. The reader uses the usual 16 px default. How much padding does the button get on its **left** side?", options:[{t:"16 px", why:"That treats `em` like `rem`. Here `em` follows the button’s own 24 px text."}, {t:"24 px", ok:true, why:"For properties other than `font-size`, `em` means the element’s own font size: 1.5 × 16 = 24 px. The left and right padding is `1em`, so 24 px."}, {t:"12 px", why:"12 px is the top and bottom padding (`0.5em`). With two values, the second one sets left and right."}, {t:"8 px", why:"That is 0.5 × 16, which mixes up both the side and the unit. The left side gets `1em` of 24 px."}]},
    {id:"t2u3-cp10", lesson:"t2u3-l11", level:3, q:"Two cards sit one above the other in a one-column grid with no `gap`. Each card has `margin: 20px`. How much space is there between them?", options:[{t:"20 px, because vertical margins collapse to the larger one", why:"That’s true for blocks in normal flow, but it doesn’t happen between flex or grid items."}, {t:"0 px, because grid ignores margins", why:"Grid items keep their margins. `gap` is the usual way to space them, but margins still apply."}, {t:"60 px, because the grid adds a gap of its own", why:"With no `gap` set, the grid adds no space. Only the two margins count."}, {t:"40 px, because margins don’t collapse between grid items", ok:true, why:"Margin collapsing happens only between blocks in normal flow. In a grid, the bottom margin and the top margin both count."}]},
    {id:"t2u3-cp11", lesson:"t2u3-l5", level:1, q:"Ayo’s 15 tag links are in a flex row. On phones they squeeze onto one cramped line. Which declaration on the container lets them flow onto new lines?", options:[{t:"`flex-wrap: wrap;`", ok:true, why:"Flex items squeeze onto one line by default. `flex-wrap: wrap` lets them move onto new lines, and `gap` still spaces them."}, {t:"`justify-content: space-between;`", why:"That shares out space along the row, but the items still stay on one line."}, {t:"`align-items: center;`", why:"That lines items up across the row. It doesn’t start new lines."}, {t:"`display: inline;`", why:"That stops the container being a flex container at all. Wrapping is done with `flex-wrap`."}]},
    {id:"t2u3-cp12", lesson:"t2u3-l12", level:3, q:"Hana’s CSS has `@media (min-width: 40rem) { .plots { grid-template-columns: repeat(3, 1fr); } }` and, **below** it, `.plots { grid-template-columns: 1fr; }`. On a wide laptop, the plots stay in one column. Why?", options:[{t:"Media queries don’t work on laptop screens", why:"They work on every screen. The query applies here, but its rule loses to the later one."}, {t:"40rem is wider than a laptop screen", why:"With the usual 16 px default, 40rem is 640 px, much narrower than a laptop."}, {t:"Media queries add no specificity, so the later rule wins", ok:true, why:"Both selectors are 0-1-0. The query only decides whether its rules apply; then order settles the tie. Mobile-first CSS puts the base rule first."}, {t:"Rules inside a media query always lose to rules outside it", why:"They follow the normal cascade. They lose here only because the rule outside is equally specific and comes later."}]}
  ],
  codex:[
   {id:"css-rules", title:"CSS rules and where CSS goes", aka:["CSS syntax","declaration","property","value","stylesheet","link rel stylesheet","style element","inline style","CSS comments"], tags:["css","basics"],
    summary:"A CSS rule is a selector plus a block of property: value declarations; rules are best kept in a linked .css file.",
    levels:{
     starter:[
      "CSS (Cascading Style Sheets) is the language that controls how a web page looks: colors, fonts, spacing and layout. HTML says what things **are**; CSS says how they **look**.",
      "A stylesheet is a list of rules. Each rule names some elements and says how to style them:",
      {code:"h1 {\n  color: teal;\n  font-size: 2.5rem;\n}", lang:"css"},
      {list:["`h1` is the **selector**: which elements to style.","Inside the braces are **declarations**, each a **property** (`color`), a colon, a **value** (`teal`) and a semicolon."]},
      "Put your CSS in its own file, such as `styles.css`, and link it from each page’s `<head>` with `<link rel=\"stylesheet\" href=\"styles.css\">`. Then one file styles the whole site.",
      {key:"Selector, braces, property: value; — that’s every CSS rule."},
      "Browsers are forgiving with CSS: if you misspell something, they skip just that piece and carry on, without showing any error on the page. That’s kind, but it means a typo can go unnoticed, so check your spelling (CSS uses `color`, not `colour`) and your semicolons."
     ],
     builder:[
      "**Three places for CSS.** A linked file (`<link rel=\"stylesheet\" href=\"…\">` in the `<head>`) reaches every page that links it and is cached by the browser. A `<style>` element in the `<head>` affects one page. A `style` attribute affects one element and is the hardest to override or maintain; MDN calls it bad practice except where unavoidable (HTML email, styles set by JavaScript, some content-management systems).",
      "**Syntax details.** Spaces and line breaks between parts don’t matter. Property names and keywords use American spelling (`color`, `center`). The last semicolon in a block is optional, but writing it prevents mistakes later. Lengths need a unit touching the number (`16px`, not `16 px`), except zero.",
      "**Comments** are written `/* like this */` and can span lines. `//` is not a CSS comment: the parser treats it as invalid content, which swallows the next declaration (inside a block) or the next rule (outside one).",
      "**Errors.** Browsers skip what they can’t parse and carry on. An unknown property or invalid value loses just that declaration. A missing semicolon joins two declarations into one invalid one, so both are lost. One invalid selector in a comma-separated list drops the whole rule. Developer tools mark invalid declarations with a warning icon.",
      {tip:"If a whole stylesheet seems to do nothing, check the `href` path first, then look for an unclosed brace or comment near the top."}
     ],
     pro:[
      "**Error recovery is specified.** The CSS Syntax specification defines how parsers recover: a declaration is consumed up to the next `;` at the same nesting level (or the end of the block), and the whole thing is dropped if it doesn’t match the property’s grammar. That’s why `color: navy` followed by a newline and `font-size: 3rem;` drops both. An unclosed block, string or comment is auto-closed at the end of the stylesheet, so a missing `}` makes later rules part of the open block.",
      "**Nesting changes what a missing brace does.** Current browsers support CSS nesting, so rules accidentally left inside an unclosed block are now read as nested rules (matching only inside the outer selector) rather than as garbage. Either way, they stop applying as intended.",
      "**Selector lists.** `h1, p:hovr { … }` is dropped entirely because `:hovr` is invalid. The forgiving lists inside `:is()` and `:where()` are the exception: there, an invalid selector simply matches nothing. Use that only deliberately.",
      "**At-rules** start with `@`: `@media` (Lesson 12), `@font-face` (web fonts), `@import` (load another stylesheet; it must come before other rules and delays loading, so a second `<link>` is usually better), `@layer` (cascade layers), `@supports` (apply rules only if the browser supports a feature).",
      "**Shorthands** such as `margin`, `padding`, `border`, `font` and `background` set several longhands at once, and reset any longhand you leave out to its initial value. `background: teal` after `background-image: url(…)` removes the image.",
      "**Performance.** A linked stylesheet blocks rendering until it loads, so keep CSS lean and served from your own site. Inline styles don’t, but they can’t be cached across pages."
     ]
    },
    related:["css-selectors","cascade-specificity","css-debugging"],
    read:[{book:"mdn", where:"CSS styling basics → “What is CSS?” and “Getting started with CSS”"}],
    sources:[{t:"MDN: Getting started with CSS", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"},{t:"MDN: CSS error handling", url:"https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_syntax/Error_handling"}], checked:"2026-11"},

   {id:"css-selectors", title:"CSS selectors", aka:["type selector","class selector","id selector","descendant combinator","selector list","grouping","combinators","universal selector"], tags:["css","selectors"],
    summary:"Selectors choose which elements a rule styles: by type, class, id, position inside other elements, or several at once.",
    levels:{
     starter:[
      "A selector is the part of a CSS rule that points at elements. The five you’ll use most:",
      {table:[["Selector","Example","Styles"],["Type","`p`","every paragraph"],["Class","`.price`","everything with `class=\"price\"`"],["ID","`#top`","the one element with `id=\"top\"`"],["Descendant","`nav a`","links inside a nav"],["Group","`h1, h2`","both h1 and h2"]]},
      "Classes are the everyday choice: you can put the same class on many elements, and an element can have several classes (`class=\"price special\"`).",
      {tip:"Class names are case-sensitive and must match exactly. `.price` won’t style `class=\"Price\"`."},
      "Ids are marked with `#` and must be unique on a page; classes are marked with `.` and can be reused as often as you like. Selectors can also be combined: `.menu li` (a space) means list items inside the menu, while `h1, h2` (a comma) applies one rule to both kinds of heading.",
      {key:"Dot for a class, hash for an id, space for “inside”, comma for “and also”."}
     ],
     builder:[
      "**Spaces, commas and no space.** These three look alike and mean very different things:",
      {table:[["Written","Means"],["`li.special`","an `li` that has the class `special`"],["`li .special`","something with class `special` inside an `li`"],["`li, .special`","every `li`, and also everything with class `special`"]]},
      "**More combinators.** Besides the descendant space, `>` selects direct children only (`ul > li`), `+` the next sibling (`h2 + p`, the paragraph straight after a heading) and `~` any later sibling.",
      "**Attribute selectors** match by attributes: `[type=\"email\"]`, `a[href^=\"https\"]` (starts with). **Pseudo-classes** match states and positions: `:hover`, `:focus-visible`, `:first-child`, `:nth-child(odd)`, `:checked`. **Pseudo-elements** style a part of an element: `::first-line`, `::before`, `::marker`.",
      "**The universal selector** `*` matches every element. It’s common in resets such as `*, *::before, *::after { box-sizing: border-box; }`.",
      "**Ids versus classes.** An id must be unique on its page, and it has much higher specificity than a class (see {{cascade-specificity}}). Use ids for link targets and form labels; use classes for styling.",
      "**Combining type and class.** `p.intro` matches only paragraphs with the class `intro`, while `.intro` matches any element with it. Adding the type makes the selector more specific and more limited, so only do it when you need to: a plain class is easier to reuse on another element later."
     ],
     pro:[
      "**Matching runs right to left.** Browsers evaluate selectors starting from the rightmost part (the key selector), then check ancestors. Modern engines are fast enough that selector performance rarely matters, but very broad key selectors combined with deep descendant chains are still the slowest kind.",
      "**Case.** In standards mode (pages starting with `<!doctype html>`), class and id names are case-sensitive; in quirks mode they aren’t. Type selectors are case-insensitive for HTML elements. Attribute values can be matched case-insensitively with an `i` flag: `[type=\"email\" i]`.",
      "**Functional pseudo-classes.** `:is(a, b)` and `:where(a, b)` match any selector in their list; `:is()` takes the specificity of its most specific argument, `:where()` always has zero specificity, which makes it ideal for default styles that are easy to override. `:not(…)` excludes, and `:has(…)` selects an element by what it contains, such as `form:has(:invalid)`. All are in current browsers.",
      "**Naming conventions.** Larger projects use naming schemes such as BEM (`card__title--large`) or utility classes to keep specificity flat and names predictable. Whatever you choose, keep selectors as short as they can be while still being clear: long chains tie your CSS to the HTML structure, so a small HTML change breaks the styling.",
      "**Testing selectors.** In developer tools, `document.querySelectorAll(\"nav a\")` in the console returns exactly the elements a selector matches, which is a quick way to check one."
     ]
    },
    related:["css-rules","cascade-specificity"],
    read:[{book:"mdn", where:"CSS styling basics → “Basic CSS selectors”, “Attribute selectors”, “Pseudo-classes and pseudo-elements” and “Combinators”"}],
    sources:[{t:"MDN: Basic CSS selectors", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors"},{t:"MDN: Combinators", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Combinators"}], checked:"2026-11"},

   {id:"cascade-specificity", title:"The cascade, specificity and inheritance", aka:["cascade","specificity","inheritance","!important","source order","inherit","cascade layers"], tags:["css","cascade"],
    summary:"When rules conflict, the browser picks a winner per property: importance, then inline styles, then specificity, then source order; inherited values are weakest.",
    levels:{
     starter:[
      "Often more than one rule styles the same element. The browser settles each property separately:",
      {ol:["`!important` declarations win (avoid them).","Inline `style` attributes beat stylesheet rules.","The more **specific** selector wins: an id beats a class, a class beats a type selector.","If it’s still a tie, the rule that comes **later** wins."]},
      "Some properties, mostly text ones like `color` and `font-family`, are **inherited**: children take their parent’s value unless a rule sets their own. Box properties like `margin`, `padding` and `border` aren’t inherited.",
      {key:"Specificity first, order second. And any direct rule beats an inherited value."},
      "So `.note { color: green; }` beats `p { color: purple; }` on `<p class=\"note\">`, even if the `p` rule comes later, because a class is more specific than a type selector."
     ],
     builder:[
      "**Counting specificity.** Count three columns, written ID-CLASS-TYPE: ids; classes, attribute selectors and pseudo-classes; type selectors and pseudo-elements. `*` and combinators count nothing. Compare columns from the left, like a medal table: `#nav a` (1-0-1) beats `.menu .item a` (0-2-1), because one id outranks any number of classes.",
      {table:[["Selector","Score"],["`li`","0-0-1"],["`ul li`","0-0-2"],["`.item`","0-1-0"],["`li.item:hover`","0-2-1"],["`#nav .item`","1-1-0"]]},
      "**Inheritance is weakest.** Specificity only compares rules matching the same element. `#main { color: navy }` reaches a paragraph inside only by inheritance, so `p { color: dimgray }` wins on the paragraph. That’s also why links ignore the body’s color: the browser’s own stylesheet targets `a` directly. Use `color: inherit` to opt in.",
      "**`!important`** raises one declaration above all normal ones. In a stylesheet, only a more specific `!important`, or an equally specific later one, can beat it, so it tends to spread. Fix the cause instead: reorder rules or raise specificity slightly.",
      "**Keywords.** Every property accepts `inherit` (use the parent’s value), `initial` (the property’s default from the specification), `unset` (inherit if the property normally inherits, otherwise initial) and `revert` (back to the browser’s own style).",
      "**Only conflicting declarations lose.** If the losing rule also sets a property nobody else sets, that declaration still applies."
     ],
     pro:[
      "**The full cascade order.** The CSS Cascading and Inheritance specification sorts declarations by: origin and importance; context (for example, shadow DOM); whether they’re attached to the element (inline styles); cascade layers; specificity; and finally order of appearance. Origins run user-agent (the browser), user, author (you). For normal declarations, author beats user beats user-agent; for `!important` ones the order reverses, so a reader’s own important accessibility styles beat yours.",
      "**Cascade layers.** `@layer reset, base, components;` declares named layers; rules in later layers beat earlier ones regardless of specificity, and unlayered styles beat all layers. Layers let a team (or a third-party library) keep specificity contests contained. Important declarations reverse layer order too.",
      "**Specificity edge cases.** `:is()`, `:not()` and `:has()` take the specificity of their most specific argument; `:where()` contributes zero. `:nth-child()` counts as a pseudo-class. The inline `style` attribute isn’t a selector; it’s handled earlier in the cascade, which is why no selector can beat it.",
      "**Computed versus used values.** Inheritance passes the **computed** value. That’s why `line-height: 1.5` (a number) inherits as a ratio and adapts to each child’s font size, while `line-height: 1.5em` inherits as a fixed length computed on the parent, which can make headings’ lines overlap.",
      {tip:"Some developer tools, including Chrome’s and Firefox’s, show a selector’s specificity as three numbers when you hover over it in the Styles or Rules pane."}
     ]
    },
    related:["css-selectors","css-debugging","css-rules"],
    read:[{book:"mdn", where:"CSS styling basics → “Handling conflicts”, and the additional tutorial “Cascade layers”"}],
    sources:[{t:"MDN: Handling conflicts", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts"}], checked:"2026-11"},

   {id:"css-colors", title:"Colors in CSS and contrast", aka:["color","hex color","rgb","hsl","named colors","alpha","opacity","contrast ratio","WCAG contrast","custom properties","CSS variables"], tags:["css","color","accessibility"],
    summary:"Write colors as names, hex, rgb() or hsl(); store them in custom properties; and keep text at 4.5:1 contrast (3:1 for large text and interface parts).",
    levels:{
     starter:[
      "`color` sets text color; `background-color` sets the background. The same purple can be written four ways: `rebeccapurple`, `#663399`, `rgb(102 51 153)` or `hsl(270 50% 40%)`.",
      "Hex codes are the most common: `#` then two digits each for red, green and blue, from `00` (none) to `ff` (full). `#ffffff` is white and `#000000` black.",
      "Whatever colors you choose, text must stand out clearly from its background. The international accessibility guidelines (WCAG 2.2, level AA) ask for a **contrast ratio** of at least **4.5:1** for normal text and **3:1** for large text. Light gray `#999999` on white is only about 2.85:1, so it fails.",
      {tip:"Check color pairs with a contrast checker rather than by eye."},
      "Store your main colors once as custom properties, such as `--brand: #663399;`, so a change is made in one place."
     ],
     builder:[
      {table:[["Notation","Notes"],["Named","More than 140 keywords; easy to read, limited choice"],["Hex","`#rrggbb`; `#rgb` shorthand doubles each digit; 8 digits add opacity"],["`rgb()`","0–255 per channel; `/ 0.5` adds opacity; old comma form still works"],["`hsl()`","Hue angle, saturation %, lightness %; easy to make lighter and darker shades"]]},
      "**Custom properties** hold a value once and reuse it: declare `--brand: #663399;` in a `:root` rule and use `color: var(--brand);`. They inherit, can be changed inside any selector (a `.dark` section can redefine them), and take a fallback: `var(--brand, purple)`.",
      "**Contrast minimums (WCAG 2.2, AA):**",
      {list:["1.4.3: text 4.5:1; large text 3:1 (at least 18 pt, about 24 px, or 14 pt bold, about 18.7 px). Logos and purely decorative text are exempt; placeholder text isn’t.","1.4.11: visual parts needed to identify controls and their states (an input’s border, a checkbox outline, an icon button), and graphics needed to understand content, 3:1 against adjacent colors.","1.4.1 (level A): color must not be the only way information is shown."]},
      "Thresholds aren’t rounded: `#777777` on white is 4.48:1 and fails; `#767676` is 4.54:1 and passes. Check with the WebAIM Contrast Checker or the color picker in Chrome or Edge developer tools.",
      "Choose a palette with contrast in mind from the start; adjusting colors after a design is finished is much harder."
     ],
     pro:[
      "**How the ratio is calculated.** Each color’s relative luminance L is computed from linearized sRGB channels (L = 0.2126 R + 0.7152 G + 0.0722 B). The ratio is (L1 + 0.05) / (L2 + 0.05), with the lighter color on top, giving 1 to 21. Green dominates luminance, which is why yellow on white fails badly while blue on white often passes.",
      "**Opacity.** `rgb(… / 0.5)` makes only that color translucent; the `opacity` property fades the whole element including its text and children. Contrast for translucent colors must be measured on the color actually shown, after blending with what’s behind.",
      "**Modern color.** CSS Color Level 4 adds `oklch()` and `oklab()` (perceptually even lightness, so palettes made by changing lightness look evenly spaced), `color()` for wide-gamut spaces such as Display P3, and `color-mix()`. Current browsers support them; keep an sRGB fallback earlier in the rule if you need older ones.",
      "**Dark mode.** `@media (prefers-color-scheme: dark)` lets you redefine your custom properties for readers who chose a dark theme, and `color-scheme: light dark` tells the browser to adapt form controls and scrollbars. Check contrast in both themes.",
      "**Beyond WCAG 2.** The draft WCAG 3 work has explored a different contrast method (APCA) that accounts for font size and weight. It isn’t a standard; WCAG 2.2’s ratios remain what laws and audits use."
     ]
    },
    related:["css-typography","css-units"],
    read:[{book:"mdn", where:"CSS styling basics → “CSS values and units”, section “Color”"}],
    sources:[{t:"W3C WAI: Understanding Success Criterion 1.4.3 Contrast (Minimum)", url:"https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"},{t:"W3C WAI: Understanding Success Criterion 1.4.11 Non-text Contrast", url:"https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"},{t:"MDN: CSS values and units", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units"}], checked:"2026-11"},

   {id:"css-units", title:"CSS units: px, rem, em, % and more", aka:["units","rem","em","px","percentage","ch","vw","vh","CSS pixel"], tags:["css","units"],
    summary:"Lengths need units: px for fixed details, rem for text and spacing that respect the reader’s settings, em for sizes that follow the local text, % and fr for shares of space.",
    levels:{
     starter:[
      "Most sizes in CSS are a number with a unit, written together: `16px`, `1.5rem`, `50%`.",
      {list:["`px`: a fixed size. Good for thin borders.","`rem`: a multiple of the page’s base text size, normally 16 px. `1.5rem` = 24 px.","`em`: a multiple of the nearby text size.","`%`: a share of the parent, such as `width: 50%`."]},
      "Use `rem` for font sizes. Many people set a bigger default text size in their browser, and `rem` sizes grow with it; `px` font sizes don’t.",
      {key:"rem looks at the root; em looks at the parent."},
      "Some values have no unit at all: `line-height: 1.5` means one and a half times the font size, and `0` can be written without a unit because zero is zero in any unit. A space between number and unit (`16 px`) makes the value invalid, and the browser skips it."
     ],
     builder:[
      {table:[["Unit","Relative to"],["`px`","A reference pixel: 1/96 of an inch at arm’s length; often 2–3 physical dots on phones"],["`rem`","The root element’s font size"],["`em`","For `font-size`, the parent’s font size; for other properties, the element’s own font size"],["`%`","Depends on the property: parent’s font size, containing block’s width…"],["`ch`","Width of the digit 0 in the current font"],["`vw` / `vh`","1% of the viewport’s width / height"]]},
      "**em compounds.** `li { font-size: 0.8em; }` makes nested list items shrink at every level: 12.8 px, then 10.24 px. `rem` avoids that.",
      "**em for padding** is handy on buttons: `padding: 0.5em 1em` grows with the button’s own text size.",
      "**Percentages of what?** For `width` and also for `padding` and `margin` (even top and bottom), a percentage is of the containing block’s **width**. For `height`, it’s of the container’s height, which only works if that height is set.",
      "**Unitless numbers** are not lengths: `line-height: 1.5` and `flex: 1` take plain numbers. Zero lengths need no unit.",
      "**px is not a screen dot.** A CSS pixel is defined so that things look about the same size on different screens. A high-resolution phone may use two or three physical dots for each CSS pixel, which is why `1px` borders still look thin and crisp there."
     ],
     pro:[
      "**Reader settings.** Browser text-size settings change the initial font size that `rem` (and `em` at the root) are based on. Avoid `html { font-size: 10px }`; if you want convenient math, a percentage such as `62.5%` at least keeps scaling, but it makes every unset size small, so most teams simply work in rem with the 16 px default.",
      "**Media queries** resolve `em` and `rem` against the browser’s **initial** font size, not your `html` rule. A breakpoint of `40rem` is 640 px at the default setting and moves wider when the reader enlarges text, which keeps line lengths comfortable.",
      "**Viewport units.** On phones, `100vh` can be taller than the visible area when browser toolbars show. Newer units fix this: `svh` (small viewport, toolbars shown), `lvh` (large) and `dvh` (dynamic). Never size text in `vw` alone: it can’t be enlarged by text-size settings; combine it, as in `calc(1rem + 1vw)` or `clamp(1.25rem, 1rem + 2vw, 2.5rem)`.",
      "**Other units.** `lh` and `rlh` (line heights), `cap` and `ex` (font metrics), and container query units `cqw`/`cqi` (a share of a container’s size) are all available in current browsers. Absolute physical units (`cm`, `in`, `pt`) are mainly for print stylesheets.",
      "**`calc()`, `min()`, `max()` and `clamp()`** mix units: `width: min(100%, 40rem)` is a one-line responsive column."
     ]
    },
    related:["css-typography","responsive-design","box-model"],
    read:[{book:"mdn", where:"CSS styling basics → “CSS values and units” and “Sizing items in CSS”"}],
    sources:[{t:"MDN: CSS values and units", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units"},{t:"MDN: Fundamental text and font styling", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Fundamentals"}], checked:"2026-11"},

   {id:"css-typography", title:"Typography: fonts, web fonts and readable text", aka:["font-family","font stack","generic family","web fonts","@font-face","Google Fonts","line-height","line length","measure"], tags:["css","typography"],
    summary:"A font stack ending in a generic family, text sized in rem, line height around 1.5 and lines under about 80 characters make text readable everywhere.",
    levels:{
     starter:[
      "`font-family` takes a list of fonts. The browser uses the first one available and falls back along the list, so always end with a generic family such as `sans-serif`:",
      {code:"body {\n  font-family: Verdana, sans-serif;\n  line-height: 1.5;\n}", lang:"css"},
      "Three settings matter most for comfortable reading: a clear font at a decent size (the default 16 px is a good minimum for body text), line height around 1.5, and lines that aren’t too long. WCAG suggests no more than 80 characters per line.",
      {tip:"`max-width: 60ch` on your main text column keeps lines comfortable on wide screens."},
      "Size body text in `rem` (1rem is 16 px by default) so it grows when readers choose a bigger text size in their browser settings. And give every font stack a fallback: web fonts can fail to load, and many phones don’t have the fonts a desktop has."
     ],
     builder:[
      "**Generic families:** `serif`, `sans-serif`, `monospace`, `cursive`, `fantasy`, plus `system-ui` (the device’s interface font). Never quote them. Quote family names that contain spaces.",
      "**Web fonts.** Either self-host with `@font-face` (a WOFF2 file in your site, described by `font-family`, `src` and usually `font-display: swap`), or link a font service. Every weight and style is another file, so load only what you use, and check the license allows web use.",
      {code:'@font-face {\n  font-family: "Garden Sans";\n  src: url("fonts/garden-sans.woff2")\n    format("woff2");\n  font-display: swap;\n}\n\nbody {\n  font-family: "Garden Sans",\n    Verdana, sans-serif;\n}', lang:"css", cap:"Self-hosting: the font file is in the site’s `fonts` folder. WOFF2 is the compressed format every current browser supports. `font-display: swap` shows text in a fallback font until the download finishes, instead of hiding it."},
      "**Privacy.** Fonts loaded from a third-party server reveal each visitor’s IP address to that server. On 20 January 2022 the Munich Regional Court (Landgericht München I) ruled that a site breached the GDPR by passing visitors’ IP addresses to Google through embedded Google Fonts without consent, granted an injunction and awarded the visitor who sued €100 in damages. It is one regional court’s decision in one case, not a general rule (and not legal advice), but it is widely cited. Self-hosting the same files (Google Fonts are openly licensed) avoids the transfer.",
      "**Line height** should be unitless (`1.5`), so each element multiplies its own font size. Headings look better tighter (about 1.1–1.3).",
      "**Other text properties:** `font-weight` (100–900; `bold` is 700), `font-style: italic`, `text-align`, `letter-spacing`, `text-transform`, `text-decoration`. Avoid `text-align: justify` for body text: uneven word gaps hurt readability, and WCAG 1.4.8 lists unjustified text as an aid.",
      "**Vertical rhythm.** Consistent spacing helps readers: a margin below paragraphs of about `1em`, and more space above headings than below them, so each heading sits with the text it introduces."
     ],
     pro:[
      "**WCAG text guidance.** 1.4.4 Resize Text (AA): text can be enlarged to 200% without loss of content. 1.4.12 Text Spacing (AA): nothing breaks when readers override line height to 1.5, paragraph spacing to 2× the font size, letter spacing to 0.12 em and word spacing to 0.16 em, so avoid fixed heights on text boxes. 1.4.8 Visual Presentation (AAA): lines no wider than 80 characters (40 for Chinese, Japanese and Korean), no justification, line spacing at least 1.5.",
      "**Loading behavior.** `font-display: swap` shows fallback text immediately and swaps when the font arrives; `optional` uses the web font only if it loads almost instantly, avoiding layout shifts. `size-adjust`, `ascent-override` and related descriptors in a fallback `@font-face` can make the fallback take the same space as the web font, reducing jumps. Preload the most important file with `<link rel=\"preload\" as=\"font\" type=\"font/woff2\" crossorigin>`.",
      "**Variable fonts** pack many weights (and sometimes widths or slants) into one file, controlled by `font-weight: 350` or `font-variation-settings`. One variable file can replace several static ones.",
      "**Subsetting** removes characters you don’t need, but be careful with multilingual sites: a Latin-only subset leaves names such as Łukasz or Nguyễn in a fallback font. `unicode-range` in `@font-face` lets the browser download a subset only when a page uses those characters.",
      "**System font stacks** (`font-family: system-ui, sans-serif`) cost nothing to load and look native, though the font differs between devices."
     ]
    },
    related:["css-units","css-colors"],
    read:[{book:"mdn", where:"CSS text styling → “Fundamental text and font styling” and “Web fonts”"}],
    sources:[{t:"MDN: Web fonts", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Web_fonts"},{t:"W3C WAI: Understanding Success Criterion 1.4.8 Visual Presentation", url:"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html"},{t:"Bayern.Recht: LG München I, judgment of 20 January 2022, 3 O 17493/20 (in German)", url:"https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612"}], checked:"2026-11"},

   {id:"box-model", title:"The box model", aka:["content box","padding","border","margin","box-sizing","border-box","content-box","display","block","inline","inline-block","margin collapsing","centering"], tags:["css","layout"],
    summary:"Every element is a box of content, padding, border and margin; box-sizing decides whether width includes padding and border.",
    levels:{
     starter:[
      "Every element on a page is a rectangle with four layers: the **content**, then **padding** (space inside the border), the **border** (a line), and **margin** (space outside, between this box and others).",
      {code:".card {\n  padding: 1rem;\n  border: 2px solid gray;\n  margin-bottom: 1.5rem;\n}", lang:"css"},
      "By default, `width` sets only the content, so padding and border make the box wider than you asked. Most sites add `box-sizing: border-box` to every element, so `width` means the whole visible box.",
      {key:"Padding is inside the border; margin is outside."},
      "Think of a framed picture: the picture is the content, the mount around it is the padding, the frame is the border, and the gap to the next frame on the wall is the margin. The background color fills the content and padding, but never the margin, which is always transparent.",
      {tip:"To center a block on the page, give it a `max-width` and `margin: 0 auto`."}
     ],
     builder:[
      "**Widths.** Default (`content-box`): visible width = width + left and right padding + left and right border. With `border-box`: visible width = width, and the content shrinks to fit. Margin is never part of the visible width.",
      "**Shorthand order.** One value: all sides. Two: top/bottom, left/right. Three: top, left/right, bottom. Four: top, right, bottom, left (clockwise).",
      "**Borders** need a style (`solid`, `dashed`…); the default style `none` draws nothing, whatever the width.",
      "**Display types.** Block boxes (`p`, `div`, `h1`, `li`) start on a new line and fill their container’s width. Inline boxes (`a`, `span`, `em`) flow in text; `width`, `height` and vertical margins don’t apply. `inline-block` flows like inline but sizes like a block.",
      "**Margin collapsing.** Adjacent vertical margins between blocks in normal flow combine into the larger one (24 px and 16 px give 24 px). Not horizontal margins, and not between flex or grid items.",
      "**Centering a block:** give it a `max-width` and `margin: 0 auto` (or `margin-inline: auto`).",
      "**Width: 100% and phones.** An element with `width: 100%` plus padding is wider than its container under the default model, a common cause of sideways scrolling on phones. `border-box` fixes it.",
      "**Centering.** `text-align: center` centers inline content inside a box; it doesn’t move the box. Automatic margins center a block that has a width limit; flexbox or grid on the parent center in both directions."
     ],
     pro:[
      "**The reset.** MDN shows `html { box-sizing: border-box; } *, *::before, *::after { box-sizing: inherit; }`, which lets a component opt back into `content-box` for its whole subtree; the simpler `*, *::before, *::after { box-sizing: border-box; }` is just as common.",
      "**Collapsing details.** Margins also collapse between a parent and its first or last child when no border, padding, inline content or new formatting context separates them, and through empty blocks. Negative margins combine as: largest positive plus most negative. Any of `display: flow-root`, `overflow: hidden` or `auto` (but not `clip`), or flex or grid layout on the parent prevents parent-child collapsing.",
      "**Logical properties.** `margin-inline`, `padding-block`, `inline-size` and friends describe sides by writing direction instead of physical left and right, so layouts adapt automatically to right-to-left languages such as Arabic and Hebrew, and to vertical text.",
      "**Overflow.** When content is bigger than its box, `overflow: auto` adds scrollbars only when needed; `overflow-wrap: anywhere` lets long words and URLs break instead of pushing the page wider than a phone screen.",
      "**`display` has two parts.** Modern CSS describes an outer type (how the box behaves among its siblings: block or inline) and an inner type (how it lays out its children: flow, flex, grid). `display: inline flex` is an inline-level flex container. Note that `display: contents` and `display: none` can affect how assistive technology reads an element in some cases, so test with a screen reader if you use them on meaningful elements."
     ]
    },
    related:["css-units","flexbox","css-debugging"],
    read:[{book:"mdn", where:"CSS styling basics → “The box model” and “Sizing items in CSS”"}],
    sources:[{t:"MDN: The box model", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model"}], checked:"2026-11"},

   {id:"flexbox", title:"Flexbox", aka:["flex","display flex","justify-content","align-items","flex-wrap","flex-direction","gap","main axis","cross axis"], tags:["css","layout"],
    summary:"Flexbox lays a container’s children out in one direction, with gap for spacing and justify-content and align-items for alignment.",
    levels:{
     starter:[
      "Flexbox lines things up in a row (or a column). Put `display: flex` on the **parent**, and its children sit side by side:",
      {code:".links {\n  display: flex;\n  gap: 1rem;\n}", lang:"css"},
      "`gap` puts space between the items. `justify-content` spreads them along the row (`center`, `space-between`…) and `align-items` lines them up across it (`center` centers them vertically in a row).",
      {tip:"Flexbox is ideal for navigation bars, rows of buttons and tags, and arranging the inside of a card."},
      "Only the **direct children** of the flex container become flex items. Their own contents carry on as normal, unless you make them flex containers too.",
      "By default the items stay on one line and squeeze to fit. Add `flex-wrap: wrap` and they move onto new lines when there isn’t room, which is usually what you want on a phone.",
      {key:"Container gets `display: flex`; `justify-content` along the row, `align-items` across it."}
     ],
     builder:[
      {table:[["Property (on the container)","What it does"],["`flex-direction`","`row` (default) or `column`: the main axis"],["`justify-content`","Distributes items along the main axis"],["`align-items`","Aligns items on the cross axis; the default stretches them"],["`flex-wrap`","`wrap` lets items move to new lines instead of squeezing"],["`gap`","Space between items (and between wrapped lines)"]]},
      "**On the items**, `flex: 1` makes items share the free space equally; `flex: 2` on one item gives it twice the share. `align-self` overrides `align-items` for one item. `margin-left: auto` on one item pushes it, and everything after it, to the far end, a common trick for a menu with one link on the right.",
      "**Centering anything** in both directions: `display: flex; justify-content: center; align-items: center;` on the parent (give the parent a height if it needs one).",
      "**Accessibility.** The `order` property and `flex-direction: row-reverse` change the visual order but not the order screen readers and the Tab key follow. Keep the HTML in a sensible order instead.",
      "**Column direction.** With `flex-direction: column`, the main axis runs downwards, so `justify-content` works vertically and `align-items` horizontally. The names follow the axes, not the screen.",
      "**Wrapping and gaps.** With `flex-wrap: wrap`, `gap` also spaces the wrapped lines. That makes a set of tags or buttons that reflows neatly on any screen width without media queries."
     ],
     pro:[
      "**How sizes are worked out.** Each item starts at its `flex-basis` (by default its content or `width`), then free space is shared by `flex-grow`, or overflow is taken away by `flex-shrink` weighted by size. `flex: 1` is shorthand for `1 1 0%`: grow, shrink, start from zero, which is why items become equal widths regardless of content.",
      "**The min-width trap.** Flex items default to `min-width: auto`, so a long word or wide image can stop an item shrinking and overflow the container. `min-width: 0` on the item (or `overflow-wrap: anywhere` on its text) fixes it.",
      "**Defaults precisely.** `justify-content` and `align-items` both start as `normal`, which behaves as `flex-start`/`start` and `stretch` respectively in flex layout. With `flex-wrap: wrap`, `align-content` distributes the lines themselves.",
      "**Writing modes.** The main axis follows the text direction: in a right-to-left page, `row` runs right to left and `flex-start` is the right edge. That’s usually what you want.",
      "**`gap` in flexbox** is supported in all current browsers (it was grid-only until around 2021); older tutorials use margins instead.",
      "**Flex or grid inside?** Flexbox sizes items from their content outwards, so rows of different-length items look natural but don’t line up from row to row. When columns must align across rows, switch to grid."
     ]
    },
    related:["css-grid","responsive-design","box-model"],
    read:[{book:"mdn", where:"CSS layout → “Flexbox”"}],
    sources:[{t:"MDN: Flexbox", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox"}], checked:"2026-11"},

   {id:"css-grid", title:"CSS grid layout", aka:["grid","display grid","grid-template-columns","fr unit","repeat","minmax","auto-fit","gap"], tags:["css","layout"],
    summary:"Grid lays children out in rows and columns; fr shares out free space, repeat() saves typing, and auto-fit with minmax() makes responsive galleries.",
    levels:{
     starter:[
      "Grid arranges a container’s children in rows and columns. Describe the columns on the parent, and the children fill the cells in order:",
      {code:".gallery {\n  display: grid;\n  grid-template-columns:\n    repeat(3, 1fr);\n  gap: 1rem;\n}", lang:"css"},
      "`1fr` means one share of the free space, so `repeat(3, 1fr)` makes three equal columns. `gap` sets the space between them.",
      {tip:"Use grid when rows and columns should line up, as in galleries and card layouts; use flexbox for a single row of things."},
      "You can mix sizes: `grid-template-columns: 2fr 1fr` gives a wide main column and a narrower side column, and `15rem 1fr` gives a fixed-width sidebar next to a flexible area.",
      "Only the **direct children** of the grid container become grid items. Each item fills the next empty cell, row by row, and new rows are created as needed.",
      {key:"Columns on the parent; `fr` shares out the free space; `gap` spaces the cells."}
     ],
     builder:[
      "**fr math.** Gaps and fixed-size tracks are taken out first; the rest is divided by the total number of fractions. 620 px with a 20 px gap and `1fr 2fr` gives 200 px and 400 px.",
      "**Mixing units.** `grid-template-columns: 15rem 1fr` gives a fixed sidebar and a flexible main column.",
      "**Auto-responsive columns.** `repeat(auto-fit, minmax(12rem, 1fr))` creates as many columns of at least 12rem as fit, and shares out the leftover space. No media query needed. `auto-fill` is similar but keeps empty column slots when there are few items.",
      "**Placing items.** `grid-column: 1 / -1` makes an item span from the first line to the last (full width). `grid-column: span 2` spans two columns. `grid-template-areas` lets you name regions (`\"header header\" \"nav main\"`) and place items with `grid-area`.",
      "**Rows.** Rows are created automatically as items fill the columns; `grid-auto-rows: minmax(8rem, auto)` gives them a minimum height.",
      "**Gaps.** `gap: 1rem` sets both row and column gaps; `gap: 2rem 1rem` sets rows then columns; `row-gap` and `column-gap` set one each. Gaps never appear around the outside edge of the grid.",
      "**Grid or flexbox?** Grid is for two-dimensional layouts where things should line up both ways; flexbox is for one row or column of items. They combine well: a grid of cards whose insides use flexbox."
     ],
     pro:[
      "**`1fr` has a hidden minimum.** `1fr` means `minmax(auto, 1fr)`, so a column won’t shrink below its content’s minimum size; a long URL can blow a column wider than its share. `minmax(0, 1fr)` allows it to shrink (then handle the overflow inside).",
      "**`min()` in tracks.** `repeat(auto-fit, minmax(min(12rem, 100%), 1fr))` stops the 12rem minimum overflowing containers narrower than 12rem, such as on very small phones or in a sidebar.",
      "**Subgrid.** `grid-template-columns: subgrid` lets a nested grid use its parent’s tracks, so headings and footers in a row of cards line up with each other. It’s supported in all current browsers.",
      "**Source order.** Like flexbox, grid placement can move items visually away from their HTML order. Screen readers and keyboard focus follow the HTML, so keep the reading order meaningful.",
      "**Container queries.** `container-type: inline-size` on a parent plus `@container (min-width: 30rem) { … }` lets a component change its grid based on its own width rather than the viewport’s, which suits reusable components.",
      "**Implicit grid.** When items outnumber the cells you defined, grid creates extra rows (or columns, with `grid-auto-flow: column`) automatically; `grid-auto-rows` and `grid-auto-columns` size them. `grid-auto-flow: dense` backfills gaps left by large items, at the cost of the visual order no longer matching the HTML."
     ]
    },
    related:["flexbox","responsive-design","media-queries"],
    read:[{book:"mdn", where:"CSS layout → “CSS grid layout”"}],
    sources:[{t:"MDN: CSS grid layout", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids"}], checked:"2026-11"},

   {id:"responsive-design", title:"Responsive design", aka:["responsive web design","RWD","viewport meta tag","mobile-first","fluid layout","responsive images","sideways scrolling"], tags:["css","layout","mobile"],
    summary:"One page that adapts to every screen: the viewport tag, flexible widths, images that shrink, and media queries where the layout must change.",
    levels:{
     starter:[
      "A responsive page works on a small phone and a wide monitor alike, without a separate mobile site. Four habits get you most of the way:",
      {ol:["Add `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` to every page’s `<head>`.","Use flexible widths (`max-width`, `%`, `fr`, `rem`) instead of fixed pixel widths.","Make images shrink: `img { max-width: 100%; height: auto; }`.","Start with the phone layout, then add media queries for wider screens (mobile-first)."]},
      {key:"If anything makes the page scroll sideways on a phone, something has a fixed width that’s too big."},
      "Test as you build: make your browser window narrow, or turn your phone sideways, and look for text that’s too small, boxes that overflow, or anything that makes you scroll sideways. Then try it with a larger text size, too."
     ],
     builder:[
      "**Why the viewport tag?** Without it, many phone browsers lay pages out at a pretend width of about 980 px and shrink them, so text is tiny and narrow-screen media queries never apply.",
      "**Mobile-first CSS.** Base styles are the single-column layout; `@media (min-width: …)` blocks add columns and larger type as space allows. Pick breakpoints where your content starts to look stretched, not at particular device sizes.",
      "**Layouts that adapt without queries.** `repeat(auto-fit, minmax(12rem, 1fr))` grids, flexbox with `flex-wrap: wrap`, and `max-width` columns all adjust continuously.",
      "**Common causes of sideways scrolling:** fixed widths (`width: 800px`), `width: 100%` plus padding without `border-box`, wide tables, long unbroken URLs (fix with `overflow-wrap: anywhere`), and images or embedded videos without `max-width: 100%`.",
      "**Testing.** Developer tools have a device toolbar or responsive mode for trying widths. Test on real phones too, upright and sideways, and with a larger text size.",
      "**Mobile-first in practice.** Write the base CSS for a narrow screen with no media queries: one column, comfortable text, full-width images. Then widen the window and add a `min-width` media query only where the layout starts to look stretched. Most pages need just one to three breakpoints.",
      "**Relative units help.** Sizing text and spacing in `rem` and breakpoints in `rem` or `em` keeps the design in proportion when readers enlarge their text."
     ],
     pro:[
      "**Responsive images properly.** `srcset` with width descriptors and `sizes` lets the browser download a smaller file on small screens: `<img src=\"plot-800.jpg\" srcset=\"plot-400.jpg 400w, plot-800.jpg 800w\" sizes=\"(min-width: 40rem) 33vw, 100vw\" alt=\"…\">`. `<picture>` with `<source media=…>` switches crops (art direction). Always give `width` and `height` attributes so the browser reserves space and the page doesn’t jump.",
      "**Fluid type.** `font-size: clamp(1.5rem, 1rem + 2vw, 2.5rem)` scales headings smoothly between limits. Including a rem part keeps text-size settings working; text sized only in `vw` can’t be enlarged by them, which WCAG 1.4.4 would flag.",
      "**WCAG 1.4.10 Reflow (AA).** Content must work at a width of 320 CSS pixels without scrolling in two directions (except things like maps, data tables and diagrams that need two dimensions). That is the same as a 1280 px wide window zoomed to 400%, so a good mobile layout also serves people who zoom.",
      "**Container queries** (`@container`) respond to a component’s own width rather than the viewport, which fits reusable components better than page-level breakpoints.",
      "**Input as well as size.** `@media (hover: hover)` and `(pointer: coarse)` detect touch versus mouse, and `prefers-reduced-motion` and `prefers-color-scheme` respect reader preferences.",
      "**Performance is part of it.** Phones are often on slower connections; serving appropriately sized images, few web fonts and lean CSS matters as much as the layout itself."
     ]
    },
    related:["media-queries","css-grid","flexbox","css-units"],
    read:[{book:"mdn", where:"CSS layout → “Responsive web design”"}],
    sources:[{t:"MDN: Responsive web design", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design"}], checked:"2026-11"},

   {id:"media-queries", title:"Media queries", aka:["@media","breakpoints","min-width","max-width","range syntax","mobile-first","prefers-color-scheme"], tags:["css","layout","mobile"],
    summary:"@media blocks apply CSS only when a condition is true, usually a minimum viewport width in mobile-first design.",
    levels:{
     starter:[
      "A media query wraps rules that should only apply in certain conditions, most often when the screen is at least a certain width:",
      {code:"@media (min-width: 40rem) {\n  .plots {\n    grid-template-columns:\n      repeat(3, 1fr);\n  }\n}", lang:"css"},
      "Read it as “when the viewport is at least 40rem (640 px) wide, use three columns”. Below that width the rules inside are ignored.",
      {tip:"Write the phone layout first, then add `min-width` queries for bigger screens. That’s called mobile-first."},
      "Media queries are the main tool for **breakpoints**, the widths where a layout changes. The base CSS outside any query applies everywhere; the rules inside a query are extra rules that take part in the cascade only while the condition is true.",
      "Without the viewport meta tag, many phone browsers pretend the screen is about 980 px wide, so width-based media queries won’t behave as you expect there.",
      {key:"Base CSS for small screens; `@media (min-width: …)` to add to it."}
     ],
     builder:[
      "**Inclusive limits.** `min-width: 40rem` matches at exactly 640 px and wider; `max-width: 40rem` matches at 640 px and narrower. If you combine both kinds, avoid ranges that overlap or leave a gap at the boundary.",
      "**Range syntax.** Current browsers accept `@media (width >= 40rem)`, `(width < 40rem)` and `(30rem <= width <= 60rem)`, which are easier to read than min- and max-.",
      "**Units.** `em` and `rem` in media queries are based on the browser’s default font size (usually 16 px), so breakpoints move when readers enlarge text, keeping line lengths sensible. `px` works too.",
      "**Other conditions:** `orientation: landscape`, `prefers-color-scheme: dark`, `prefers-reduced-motion: reduce`, `hover: hover`, and the `print` media type (`@media print { nav { display: none; } }`).",
      "**Do you need one?** Often not: flexible grids and flexbox wrapping adapt by themselves. Add a query where the content needs a different arrangement.",
      "**Desktop-first** (the opposite approach) writes wide layouts first and uses `max-width` queries to undo them on small screens. It works, but tends to need more overriding CSS. Choose one approach per project so queries don’t fight each other.",
      "**Combining conditions.** `and` joins conditions (`(min-width: 40rem) and (orientation: landscape)`), a comma means “or” between whole queries, and `not` reverses a whole query."
     ],
     pro:[
      "**Specificity and order.** A media query adds no specificity. Its rules compete normally, so in mobile-first CSS the queries must come **after** the base rules they adjust, or the base rules will win on order.",
      "**Media types.** `screen`, `print` and `all` are the useful ones; old types like `handheld` and `tv` are deprecated and match nothing in current browsers.",
      "**Linking by condition.** `<link rel=\"stylesheet\" href=\"print.css\" media=\"print\">` applies a file only for printing; the browser still downloads it but at low priority, without blocking rendering.",
      "**Reduced motion.** Wrap large animations in `@media (prefers-reduced-motion: no-preference)` so they only run for people who haven’t asked their system to reduce motion. This supports WCAG 2.3.3 Animation from Interactions (AAA) and avoids discomfort for people with vestibular conditions.",
      "**Container queries** (`@container`) use similar syntax but test a parent container’s size, set up with `container-type: inline-size`.",
      "**Breakpoints by content.** Device widths change every year, so breakpoints tied to particular phones age badly. Widen the page until the content looks wrong (lines too long, a gallery too sparse) and add a breakpoint there; name them with custom properties or comments so the team uses the same few.",
      "**Testing.** Developer tools’ device toolbars emulate widths and touch, but test on at least one real phone too: browser toolbars, on-screen keyboards and text-size settings all affect the space you actually get."
     ]
    },
    related:["responsive-design","css-grid","css-units"],
    read:[{book:"mdn", where:"CSS layout → “Media query fundamentals”"}],
    sources:[{t:"MDN: Media query fundamentals", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Media_queries"}], checked:"2026-11"},

   {id:"css-debugging", title:"Debugging CSS", aka:["CSS not working","developer tools styles pane","computed styles","crossed out","invalid property value","hard reload","reduced test case"], tags:["css","debugging"],
    summary:"When a style doesn’t apply: check the file loads, the selector matches, the declaration is valid, and nothing else wins, using the browser’s developer tools.",
    levels:{
     starter:[
      "When a style doesn’t show up, ask in order:",
      {ol:["Is the CSS file loading? (Check the `<link>` path.)","Does the selector match the HTML exactly?","Is the property and value spelled right, with semicolons?","Is another rule winning?"]},
      "Desktop browsers have developer tools that answer all four. Right-click the element and choose **Inspect**: the Styles pane lists every matching rule, crosses out declarations that lost, and flags invalid ones with a warning icon.",
      {tip:"Phone browsers don’t have developer tools. Test in the Web Lab, changing one thing at a time."},
      "Most problems are one of a few things: a wrong file path, a selector that doesn’t match (a missing dot or a different capital letter), a typo or missing semicolon, or a more specific rule winning. Check them in that order and you’ll find most bugs in minutes."
     ],
     builder:[
      "**Reading the Styles pane** (Firefox calls it Rules): rules are listed with the strongest at the top, each with the file and line it came from. A line through a declaration means it was overridden; a line plus a warning icon means it’s invalid. Sections such as “Inherited from body” show inherited values. The **Computed** tab shows the final value of each property and which rule set it, and a box-model diagram.",
      "**Experiment live.** Untick declarations, edit values, add a property by clicking inside a rule, or add a class with the `.cls` button (Chrome and Edge). Changes vanish on reload, so copy the fix into your file.",
      "**Caching.** If an edited CSS file seems to have no effect, the browser may be using a cached copy: reload with [[kbd:Ctrl]] + [[kbd:Shift]] + [[kbd:R]] ([[kbd:Cmd]] + [[kbd:Shift]] + [[kbd:R]] on a Mac in Chrome, Edge and Firefox).",
      "**Quick visual checks.** `outline: 2px solid red` on a suspect element shows its box without changing layout (outlines take no space). A bright `background-color` on `body` confirms the stylesheet loads.",
      "**Work in small steps.** Change one thing, reload, look. If you change several things at once and it works (or breaks), you won’t know which change did it."
     ],
     pro:[
      "**Reduced test cases.** MDN’s advice: copy the problem into a minimal page (or an online editor), remove everything unrelated until it still fails, and the cause is usually obvious. If it isn’t, that minimal case is exactly what to share when asking for help.",
      "**Support problems.** A property or value can be valid CSS but not supported in a particular browser; developer tools may mark it differently from a typo. Check MDN’s browser compatibility table at the bottom of each property page, and use `@supports (display: grid) { … }` to apply rules only where supported.",
      "**Layout debugging.** Chrome, Edge and Firefox have flexbox and grid overlays (a badge next to the element in the HTML panel) that draw tracks, gaps and line numbers. Firefox’s Inspector also explains why some declarations have no effect, for example `width` on an inline element.",
      "**Validation.** The W3C CSS Validation Service checks syntax across a whole file, catching things that are easy to miss by eye. Code editors with CSS support underline many errors as you type.",
      "**Remote inspection.** Chrome on Android can be inspected from desktop Chrome via `chrome://inspect` over USB with USB debugging on; Safari on iPhone and iPad from Safari on a Mac after enabling Web Inspector in the device’s Safari settings."
     ]
    },
    related:["cascade-specificity","css-rules","box-model"],
    read:[{book:"mdn", where:"CSS styling basics → “Debugging CSS”"}],
    sources:[{t:"MDN: Debugging CSS", url:"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Debugging_CSS"},{t:"Chrome for Developers: View and change CSS", url:"https://developer.chrome.com/docs/devtools/css"}], checked:"2026-11"}
  ],
  terms:[
   {id:"rule", term:"Rule (CSS)", def:"One instruction in a stylesheet: a selector followed by a block of declarations in curly braces, such as h1 { color: teal; }.", codex:"css-rules"},
   {id:"selector", term:"Selector", def:"The part of a CSS rule that chooses which elements to style, such as p, .price or #top.", codex:"css-selectors"},
   {id:"declaration", term:"Declaration", def:"One property and its value inside a CSS rule, joined by a colon and ended with a semicolon, as in color: teal;.", codex:"css-rules"},
   {id:"property", term:"Property (CSS)", def:"The name of the thing a declaration changes, such as color, font-size or margin. It comes before the colon.", codex:"css-rules"},
   {id:"css-value", term:"Value (CSS)", def:"What a declaration sets its property to, such as teal, 1.5rem or center. It comes after the colon.", codex:"css-rules"},
   {id:"stylesheet", term:"Stylesheet", def:"A set of CSS rules, usually saved as a .css file and linked from web pages with a link element.", codex:"css-rules"},
   {id:"class-attribute", term:"Class (attribute)", def:"An HTML attribute that gives an element one or more reusable names, separated by spaces, for CSS to select with a dot, as in .price.", codex:"css-selectors"},
   {id:"id-attribute", term:"Id (attribute)", def:"An HTML attribute that gives one element a name unique on its page. CSS selects it with a hash, as in #top, and links can jump to it.", codex:"css-selectors"},
   {id:"cascade", term:"Cascade", def:"The process a browser uses to choose one value for each property when several rules apply: importance, inline styles, specificity, then order.", codex:"cascade-specificity"},
   {id:"specificity", term:"Specificity", def:"How precisely a selector targets an element, counted as ids, then classes, then types. The more specific selector wins a conflict.", codex:"cascade-specificity"},
   {id:"inheritance", term:"Inheritance (CSS)", def:"Some properties, mostly text ones like color and font-family, pass from a parent element to the elements inside it unless they’re set directly.", codex:"cascade-specificity"},
   {id:"hex-color", term:"Hex color", def:"A color written as # and hexadecimal digits for red, green and blue, from 00 to ff each, such as #663399. #639 is shorthand for the same color.", codex:"css-colors"},
   {id:"custom-property", term:"Custom property", def:"A value you name and reuse in CSS, often called a CSS variable: declared as --brand: #663399; and used as var(--brand).", codex:"css-colors"},
   {id:"font-stack", term:"Font stack", def:"The list of fonts in a font-family declaration. The browser uses the first one available, so the list ends with a generic family as a fallback.", codex:"css-typography"},
   {id:"generic-font-family", term:"Generic font family", def:"A keyword such as serif, sans-serif or monospace that means “any font of this kind”, used unquoted at the end of a font stack.", codex:"css-typography"},
   {id:"web-font", term:"Web font", def:"A font file the browser downloads to show a page, either from the site itself (with @font-face) or from a font service.", codex:"css-typography"},
   {id:"rem", term:"rem", def:"A CSS unit equal to the root (html) element’s font size, 16 px by default. 1.5rem is 24 px unless the reader changes their text size.", codex:"css-units"},
   {id:"em-unit", term:"em (unit)", def:"A CSS unit relative to font size: for font-size, the parent’s size; for other properties, the element’s own. Nested em sizes multiply.", codex:"css-units"},
   {id:"box-model", term:"Box model", def:"The idea that every element is a rectangle made of content, padding, border and margin, from the inside out.", codex:"box-model"},
   {id:"padding", term:"Padding", def:"Space inside an element’s border, between the border and the content. The element’s background shows through it.", codex:"box-model"},
   {id:"border-css", term:"Border (CSS)", def:"The line around an element’s padding, set with a width, a style such as solid, and a color. Without a style, no border is drawn.", codex:"box-model"},
   {id:"margin-css", term:"Margin (CSS)", def:"Transparent space outside an element’s border that separates it from other boxes. Vertical margins between blocks can collapse into one.", codex:"box-model"},
   {id:"box-sizing", term:"box-sizing", def:"The property that decides what width means: content-box (the default, content only) or border-box (content plus padding and border).", codex:"box-model"},
   {id:"flexbox", term:"Flexbox", def:"A CSS layout mode, switched on with display: flex on a parent, that lines its children up in a row or a column.", codex:"flexbox"},
   {id:"grid-layout", term:"Grid layout", def:"A CSS layout mode, switched on with display: grid on a parent, that places its children in rows and columns.", codex:"css-grid"},
   {id:"fr-unit", term:"fr (unit)", def:"A grid unit meaning one fraction of the free space left after gaps and fixed sizes. 1fr 2fr gives a third and two thirds.", codex:"css-grid"},
   {id:"viewport", term:"Viewport", def:"The area of the browser window where the page is shown. On phones, the viewport meta tag makes it match the screen’s real width.", codex:"responsive-design"},
   {id:"responsive", term:"Responsive design", def:"Building one web page that adapts its layout to any screen size, from a small phone to a wide monitor.", codex:"responsive-design"},
   {id:"media-query", term:"Media query", def:"A condition in CSS, written with @media, such as (min-width: 40rem), that applies the rules inside only when it’s true.", codex:"media-queries"},
   {id:"breakpoint", term:"Breakpoint", def:"A width at which a responsive layout changes, set with a media query, such as 40rem. Best chosen where the content needs it.", codex:"media-queries"},
   {id:"mobile-first", term:"Mobile-first", def:"Writing the small-screen layout as the base CSS, then adding media queries that adjust it for wider screens.", codex:"media-queries"},
   {id:"pseudo-class", term:"Pseudo-class", def:"A word after a colon in a CSS selector that matches elements in a certain state or position, such as :hover for a link under the mouse pointer.", codex:"css-selectors"},
   {id:"contrast-ratio", term:"Contrast ratio", def:"How much lighter one color is than another, from 1:1 (the same) to 21:1 (black on white). WCAG asks for at least 4.5:1 for normal text.", codex:"css-colors"}
  ],
  bank:[
   {id:"t2u3-q01", lesson:"t2u3-l1", level:1, q:"In the rule `p { color: navy; }`, what is `color`?", options:[
     {t:"A property", ok:true, why:"The property comes before the colon and names what you’re changing."},
     {t:"A selector", why:"The selector is `p`, before the braces. It chooses which elements to style."},
     {t:"A value", why:"The value is `navy`, after the colon."},
     {t:"A class", why:"A class selector starts with a dot, like `.note`. There’s no class here."}
   ]},
   {id:"t2u3-q02", lesson:"t2u3-l7", level:1, q:"Which is the recommended way to apply one set of styles to every page of a website?", options:[
     {t:"A separate `.css` file linked from each page", ok:true, why:"Link one `.css` file from each page with `<link rel=\"stylesheet\">`. One file reaches every page, is cached by the browser, and a change is made in one place."},
     {t:"A `<style>` element copied into the head of every page", why:"Every page would hold its own copy, so a change means editing every page."},
     {t:"A `style` attribute on each element", why:"That repeats the styling on every element and is the hardest approach to maintain or override."},
     {t:"A `<script>` that sets the styles", why:"JavaScript can set styles, but it’s the wrong tool for a site’s basic look and fails if scripts don’t run."}
   ]},
   {id:"t2u3-q03", lesson:"t2u3-l7", level:1, q:"Which of these is a valid CSS comment?", options:[
     {t:"`/* main colors */`", ok:true, why:"CSS comments open with `/*` and close with `*/`."},
     {t:"`// main colors`", why:"That’s a JavaScript comment. In CSS it’s invalid and swallows what follows it."},
     {t:"`<!-- main colors -->`", why:"That’s an HTML comment; it doesn’t work inside a stylesheet."},
     {t:"`# main colors`", why:"`#` starts an id selector in CSS, not a comment."}
   ]},
   {id:"t2u3-q04", lesson:"t2u3-l6", level:2, q:"Which selector matches `<p class=\"note warning\">` but **not** a plain `<p>`?", options:[
     {t:"`.warning`", ok:true, why:"The element’s class list includes `warning`, and a plain `<p>` has no classes."},
     {t:"`p`", why:"A type selector matches every paragraph, including plain ones."},
     {t:"`#note`", why:"`#` selects an id. This element has classes, not an id."},
     {t:"`.note-warning`", why:"That’s a single class name, `note-warning`. The element has two separate classes, `note` and `warning`."}
   ]},
   {id:"t2u3-q05", lesson:"t2u3-l6", level:2, q:"What does the selector `.menu li` select?", options:[
     {t:"Every `li` that is somewhere inside an element with the class `menu`", ok:true, why:"The space is the descendant combinator: the right-hand part must be inside the left-hand part."},
     {t:"Every element with the class `menu`, and every `li` on the page", why:"That would be `.menu, li`, with a comma. A space means “inside”."},
     {t:"Only `li` elements that have the class `menu` themselves", why:"That would be `li.menu`, with no space."},
     {t:"The first `li` inside `.menu` only", why:"Descendant selectors match all matching elements inside, not just the first."}
   ]},
   {id:"t2u3-q06", lesson:"t2u3-l7", level:3, q:"Ana’s rule is `.banner { colour: white; background-color: teal; font-size: 20px; }`. What will she see?", options:[
     {t:"A teal banner with 20px text in the default color", ok:true, why:"`colour` isn’t a CSS property (CSS uses `color`), so only that declaration is skipped. The other two apply."},
     {t:"Nothing styled at all, because the rule has an error", why:"An unknown property only loses its own declaration. The rest of the rule still works."},
     {t:"White 20px text on teal, because browsers read `colour` as `color`", why:"They don’t. Browsers only know the property `color`, so `colour: white;` is skipped and the text keeps its default color."},
     {t:"An error message in the page telling her about the typo", why:"Browsers never show CSS errors on the page. Developer tools would flag it with a warning icon."}
   ]},
   {id:"t2u3-q07", lesson:"t2u3-l7", level:3, q:"Kenji’s `h2` rule has four declarations in this order: `color: navy;`, `font-size: 24px;`, then `font-style: italic` with **no** semicolon, then `text-align: center;`. Which declarations apply?", options:[
     {t:"`color` and `font-size` only", ok:true, why:"The missing semicolon joins `font-style: italic` and the next line into one declaration with an invalid value, so both are lost. The two lines before it are fine."},
     {t:"All four", why:"Browsers don’t insert missing semicolons. They read on to the next one."},
     {t:"`color`, `font-size` and `font-style`", why:"The line without a semicolon is lost too: it swallows `text-align: center` into one invalid value."},
     {t:"None; the whole rule is dropped", why:"Errors inside a declaration block only affect the declarations involved."}
   ]},
   {id:"t2u3-q08", lesson:"t2u3-l7", level:3, q:"Mei’s page has `<link rel=\"stylesheet\" href=\"style.css\">`, but her file is saved as `css/style.css`. None of her styles appear. What’s the fix?", options:[
     {t:"Change the link to `href=\"css/style.css\"`", ok:true, why:"The `href` is a path relative to the page. The browser looked for `style.css` next to the page and found nothing."},
     {t:"Add `!important` to every declaration", why:"The file isn’t loading at all, so nothing inside it can apply, important or not."},
     {t:"Change `rel=\"stylesheet\"` to `rel=\"css\"`", why:"`stylesheet` is the correct value. The problem is the path."},
     {t:"Move the `<link>` to the end of the `<body>`", why:"The position isn’t the problem; the path points at a file that doesn’t exist."}
   ]},
   {id:"t2u3-q09", lesson:"t2u3-l6", level:2, q:"Why are classes usually preferred over ids for styling?", options:[
     {t:"A class can be reused on many elements, and an element can have several", ok:true, why:"Classes are made for sharing styles. An id must be unique, and its high specificity makes it hard to override later (Lesson 4)."},
     {t:"Ids don’t work in CSS", why:"Ids work fine with `#name`; they’re just less flexible for styling."},
     {t:"Class selectors load faster than id selectors", why:"The difference in speed is negligible. The reasons are reuse and specificity."},
     {t:"Ids can only be used in JavaScript", why:"Ids are used by CSS, JavaScript and links (`href=\"#top\"`) alike."}
   ]},
   {id:"t2u3-q10", lesson:"t2u3-l2", level:2, q:"A paragraph is `<p class=\"alert notice\">`. The stylesheet has `.alert { color: crimson; }` and, further down, `.notice { color: navy; }`. What color is the text?", options:[
     {t:"Navy", ok:true, why:"Both selectors are one class (0-1-0), so they tie on specificity. The later declaration wins."},
     {t:"Crimson, because `alert` comes first in the class attribute", why:"The order of the names inside `class=\"…\"` doesn’t matter. Only the order of the rules in the CSS does."},
     {t:"A mix of crimson and navy", why:"The cascade picks one value for each property. Colors are never blended."},
     {t:"The default color, because the rules conflict", why:"The cascade always picks a winner when rules match."}
   ]},
   {id:"t2u3-q11", lesson:"t2u3-l2", level:1, q:"What is the specificity of `.card .title`, as ID-CLASS-TYPE?", options:[
     {t:"0-2-0", ok:true, why:"Two class selectors, no ids, no type selectors. The space between them counts nothing."},
     {t:"0-1-1", why:"`.title` is a class, not a type selector. Type selectors are element names like `p`."},
     {t:"0-0-2", why:"Both parts start with a dot, so both count in the class column."},
     {t:"2-0-0", why:"The first column counts ids (`#`). There are none here."}
   ]},
   {id:"t2u3-q12", lesson:"t2u3-l2", level:2, q:"Which selector wins: `#sidebar a` or `.nav .list .item a`?", options:[
     {t:"`#sidebar a`, because 1-0-1 beats 0-3-1", ok:true, why:"Compare from the left: one id beats zero ids, however many classes the other has."},
     {t:"`.nav .list .item a`, because it has more parts", why:"The number of parts doesn’t matter. The ID column is compared first."},
     {t:"`.nav .list .item a`, because 3 classes add up to more than 1 id", why:"Columns are never added together. One id outranks any number of classes."},
     {t:"Whichever comes later", why:"Order only matters when specificity is equal, and here it isn’t."}
   ]},
   {id:"t2u3-q13", lesson:"t2u3-l8", level:2, q:"Which of these properties is inherited by default?", options:[
     {t:"`font-family`", ok:true, why:"Text properties such as `font-family` and `color` inherit, so setting them on `body` styles the whole page."},
     {t:"`border`", why:"Borders aren’t inherited. If they were, every nested element would get its own border."},
     {t:"`padding`", why:"Padding belongs to one box and isn’t passed down."},
     {t:"`margin`", why:"Margins aren’t inherited."}
   ]},
   {id:"t2u3-q14", lesson:"t2u3-l8", level:3, q:"Lucía sets `body { color: #333333; }`, but her links stay blue. Why?", options:[
     {t:"The browser’s own stylesheet targets links directly", ok:true, why:"A rule that targets links directly beats inheritance. Inherited values lose to any rule that targets the element itself, including the browser’s own `a` rule. `a { color: inherit; }` makes links follow the text color."},
     {t:"Links can’t be recolored with CSS", why:"They can: any rule targeting `a` can set its color."},
     {t:"Her `body` rule has too low a specificity; it needs an id", why:"Specificity doesn’t help here: the body rule matches the body, not the links, so it never competes with the link rule."},
     {t:"`color` isn’t an inherited property", why:"`color` is inherited, which is why her paragraphs turned dark gray. Links are different because something targets them directly."}
   ]},
   {id:"t2u3-q15", lesson:"t2u3-l2", level:3, q:"Priya’s `.alert { color: darkred; }` doesn’t work on `<p class=\"alert\" style=\"color: gray\">`. What’s happening?", options:[
     {t:"The inline style beats the stylesheet rule", ok:true, why:"Inline styles outrank all normal stylesheet rules, whatever their selector’s specificity. Removing the inline style is the clean fix."},
     {t:"Class selectors can’t set colors", why:"They can. The inline style is simply stronger."},
     {t:"The `.alert` rule needs to come before the HTML", why:"Where the stylesheet sits doesn’t matter here; inline styles beat stylesheet rules wherever they are."},
     {t:"`darkred` isn’t a valid color", why:"`darkred` is a named color. The problem is the inline style."}
   ]},
   {id:"t2u3-q16", lesson:"t2u3-l8", level:2, q:"In the browser’s developer tools, a declaration in the Styles pane has a line through it but no warning icon. What does that mean?", options:[
     {t:"Another declaration overrode it in the cascade", ok:true, why:"Struck-through declarations lost; look higher in the pane for the winning one."},
     {t:"It has a typo", why:"Invalid declarations are struck through **and** flagged with a warning icon."},
     {t:"Its stylesheet failed to load", why:"If the file hadn’t loaded, its rules wouldn’t be listed at all."},
     {t:"It’s been deleted from the file", why:"The tools show what the browser loaded; deleted code wouldn’t appear."}
   ]},
   {id:"t2u3-q17", lesson:"t2u3-l2", level:3, q:"Tomás’s teammate wants to fix a style that won’t apply by adding `!important`. What’s the best reply?", options:[
     {t:"Find out which rule is winning, and fix the cause", ok:true, why:"Find the rule that is winning (developer tools help, Lesson 5), then fix its order or specificity. That solves the cause. `!important` can only be beaten by another `!important`, so it makes every later change harder."},
     {t:"Fine, `!important` is the normal way to make styles work", why:"It’s a last resort. MDN advises never using it unless you absolutely have to."},
     {t:"Use an inline style instead; it’s stronger than `!important`", why:"An `!important` declaration in a stylesheet beats a normal inline style, and inline styles create their own maintenance problems."},
     {t:"Give the element an id and style that", why:"An id raises specificity, but piling on ids makes future overrides harder too. Understand the conflict first."}
   ]},
   {id:"t2u3-q18", lesson:"t2u3-l8", level:3, q:"Oluwaseun’s CSS has `.card { font-family: Georgia, serif; }` and `h2 { font-family: Verdana, sans-serif; }`. Which font does an `h2` inside a `.card` use?", options:[
     {t:"Verdana", ok:true, why:"The `h2` rule targets the heading directly. Georgia only reaches it by inheritance from the card, which always loses to a direct rule."},
     {t:"Georgia, because `.card` (0-1-0) beats `h2` (0-0-1)", why:"Specificity compares rules that match the same element. `.card` matches the card, not the heading."},
     {t:"Georgia, because the heading is inside the card", why:"Being inside the card only matters when nothing targets the heading directly."},
     {t:"It depends on which rule comes first", why:"Order isn’t needed: only one of the two rules matches the heading."}
   ]},
   {id:"t2u3-q19", lesson:"t2u3-l3", level:1, q:"What color is `#000000`?", options:[
     {t:"Black", ok:true, why:"All three channels (red, green, blue) are at zero: no light."},
     {t:"White", why:"White is `#ffffff`, every channel at full."},
     {t:"Transparent", why:"Six-digit hex codes are fully opaque. Only an eight-digit code (two extra digits for opacity) or a keyword like `transparent` can be see-through."},
     {t:"Mid gray", why:"A mid gray has equal middle values, such as `#808080`."}
   ]},
   {id:"t2u3-q20", lesson:"t2u3-l3", level:1, q:"Under WCAG 2.2 level AA, what is the minimum contrast ratio for normal-size body text?", options:[
     {t:"4.5:1", ok:true, why:"Success criterion 1.4.3 sets 4.5:1 for normal text."},
     {t:"3:1", why:"3:1 applies to large text (about 24 px, or about 18.7 px bold) and to interface parts, not to normal body text."},
     {t:"7:1", why:"7:1 is the stricter AAA level (1.4.6), not the AA minimum."},
     {t:"21:1", why:"21:1 is the maximum possible (black on white), not a minimum."}
   ]},
   {id:"t2u3-q21", lesson:"t2u3-l9", level:1, q:"Which `font-family` value is written correctly?", options:[
     {t:"`\"Open Sans\", Arial, sans-serif`", ok:true, why:"A quoted name with spaces, a common fallback, and an unquoted generic family at the end."},
     {t:"`\"Open Sans\", Arial, \"sans-serif\"`", why:"Quoting `sans-serif` makes it a font literally named “sans-serif”, not the generic family. So there’s no reliable fallback."},
     {t:"`Open Sans; Arial; sans-serif`", why:"Fonts in a stack are separated by commas. Semicolons end the whole declaration."},
     {t:"`sans-serif, \"Open Sans\", Arial`", why:"The browser uses the first available font, and a generic family is always available. So Open Sans and Arial would never be used."}
   ]},
   {id:"t2u3-q22", lesson:"t2u3-l9", level:2, q:"With the default root font size, how big is `0.875rem`?", options:[
     {t:"14 px", ok:true, why:"1rem is 16 px by default, and 0.875 × 16 = 14."},
     {t:"8.75 px", why:"That assumes 1rem is 10 px. The default root size is 16 px."},
     {t:"12 px", why:"0.75rem would be 12 px. 0.875 × 16 = 14."},
     {t:"It depends on the parent’s font size", why:"That’s true of `em`. `rem` always uses the root font size."}
   ]},
   {id:"t2u3-q23", lesson:"t2u3-l9", level:2, q:"Why is `rem` better than `px` for font sizes?", options:[
     {t:"`rem` follows the reader’s chosen text size", ok:true, why:"`rem` font sizes follow the reader’s browser text-size setting; `px` font sizes ignore it. People who need larger text often set a bigger default, and text in rem grows with it."},
     {t:"`px` can’t be used for fonts", why:"It can; it just ignores the reader’s default text-size preference."},
     {t:"`rem` text is sharper on high-resolution screens", why:"Both are drawn equally sharply. The difference is how they respond to settings."},
     {t:"Zoom doesn’t work on `px` text", why:"Page zoom enlarges `px` text too. The difference is the default text-size setting."}
   ]},
   {id:"t2u3-q24", lesson:"t2u3-l3", level:3, q:"Fatima’s design uses mid-gray text `#777777` on white for body copy. A checker says 4.48:1. Her colleague says “that rounds to 4.5, it passes”. Who’s right?", options:[
     {t:"The checker: thresholds aren’t rounded, so 4.48:1 fails", ok:true, why:"The WAI guidance says the ratios are exact thresholds. A slightly darker gray, such as `#767676` (4.54:1), solves it with no visible change in style."},
     {t:"The colleague: ratios are rounded to one decimal place", why:"WCAG explicitly says not to round; 4.499:1 fails."},
     {t:"It passes because gray is a neutral color", why:"Contrast depends only on brightness difference, not on which color is used."},
     {t:"It doesn’t matter; contrast rules only apply to headings", why:"1.4.3 covers all text, and body text most of all."}
   ]},
   {id:"t2u3-q25", lesson:"t2u3-l9", level:2, q:"A `<section>` has `font-size: 20px`. A paragraph inside it has `font-size: 1.5em`. How big is the paragraph’s text?", options:[
     {t:"30 px", ok:true, why:"`em` for `font-size` is relative to the parent’s size: 1.5 × 20 = 30."},
     {t:"24 px", why:"That uses the root size (1.5 × 16), which is what `rem` would do."},
     {t:"21.5 px", why:"`em` multiplies; it doesn’t add 1.5 px."},
     {t:"20 px", why:"The paragraph sets its own size, 1.5 times its parent’s, so it’s larger."}
   ]},
   {id:"t2u3-q26", lesson:"t2u3-l9", level:3, q:"Hana’s club site loads its font from a third-party font service. A member in the EU asks whether that shares their data. What’s accurate?", options:[
     {t:"The font service sees their IP address", ok:true, why:"Their browser contacts the font service, and any file loaded from another server reveals the visitor’s IP address to it. Hosting the font files on the club’s own site avoids that. In 2022 one German regional court ruled that doing this with Google Fonts without consent breached the GDPR."},
     {t:"Fonts are just files, so no data is shared", why:"Downloading any file means connecting to the server that sends it, which sees the visitor’s IP address."},
     {t:"Only visitors who click on text share data", why:"The font loads when the page loads, without any clicks."},
     {t:"Nothing can be done except removing all custom fonts", why:"Self-hosting the same font files keeps the custom look without contacting a third party."}
   ]},
   {id:"t2u3-q27", lesson:"t2u3-l9", level:2, q:"What does `line-height: 1.5` (with no unit) mean?", options:[
     {t:"Lines are spaced at 1.5 times each element’s own font size", ok:true, why:"A unitless value is a multiplier, and it’s inherited as a ratio, so every element gets spacing that fits its own text."},
     {t:"Lines are 1.5 px apart", why:"Unitless numbers here aren’t pixels; they multiply the font size."},
     {t:"There are 1.5 blank lines between paragraphs", why:"`line-height` sets the spacing between lines within text, not between paragraphs."},
     {t:"It’s invalid because lengths need a unit", why:"`line-height` accepts plain numbers, and they’re the recommended form."}
   ]},
   {id:"t2u3-q28", lesson:"t2u3-l4", level:1, q:"Which layer of the box model is between the content and the border?", options:[
     {t:"Padding", ok:true, why:"Padding is the space inside the border, around the content."},
     {t:"Margin", why:"Margin is outside the border."},
     {t:"Outline", why:"An outline is drawn outside the border and takes up no space. It isn’t one of the four layers."},
     {t:"Gap", why:"`gap` is space between flex or grid items, not a layer of a single box."}
   ]},
   {id:"t2u3-q29", lesson:"t2u3-l4", level:1, q:"What does `box-sizing: border-box` change?", options:[
     {t:"`width` and `height` include the padding and border", ok:true, why:"The box stays exactly the size you set, and the content area shrinks to make room."},
     {t:"It adds a border to every box", why:"It doesn’t draw anything; it changes how widths are calculated."},
     {t:"`width` includes the margin too", why:"Margin is never included in an element’s width."},
     {t:"It makes inline elements behave like blocks", why:"That’s `display: block` or `inline-block`."}
   ]},
   {id:"t2u3-q30", lesson:"t2u3-l4", level:2, q:"Two cards should sit side by side. Each has `width: 300px; padding: 10px; border: 1px solid black;` and the default box-sizing, and there is no space between them. How much width do the two cards need together?", options:[
     {t:"644 px", ok:true, why:"One card is 300 + 10 + 10 + 1 + 1 = 322 px on screen, so two need 644 px. By default, padding and border are added to the width."},
     {t:"600 px", why:"That would be true with `border-box`. By default, `width` is only the content."},
     {t:"622 px", why:"That adds the padding and border to one card only. Both cards have them."},
     {t:"640 px", why:"That adds the padding but forgets the 1 px border on each side of each card."}
   ]},
   {id:"t2u3-q31", lesson:"t2u3-l10", level:2, q:"Which element is an inline box by default?", options:[
     {t:"`<a>`", ok:true, why:"Links flow inside lines of text, so their default display is inline."},
     {t:"`<p>`", why:"Paragraphs are block boxes: they start on a new line."},
     {t:"`<section>`", why:"Sections are block boxes."},
     {t:"`<h3>`", why:"Headings are block boxes."}
   ]},
   {id:"t2u3-q32", lesson:"t2u3-l10", level:3, q:"Sione sets `width: 120px; height: 40px;` on a `<span>` but nothing changes. What’s the fix?", options:[
     {t:"Give it `display: inline-block` (or `block`)", ok:true, why:"Width and height don’t apply to inline boxes, and spans are inline by default. Inline-block keeps it in the line but respects the sizes."},
     {t:"Use `!important` on the width and height", why:"The declarations aren’t losing a conflict; they simply don’t apply to inline boxes."},
     {t:"Use `rem` instead of `px`", why:"The unit isn’t the problem. Inline boxes ignore width and height in any unit."},
     {t:"Add a border so the box’s new size can be seen", why:"A border would show the span’s actual size, which still follows its text, not 120 × 40."}
   ]},
   {id:"t2u3-q33", lesson:"t2u3-l10", level:2, q:"Every paragraph on a page has `margin: 16px 0;`. The paragraphs are ordinary blocks in normal flow. How big is the gap between two paragraphs, one above the other?", options:[
     {t:"16 px", ok:true, why:"The first paragraph’s 16 px bottom margin and the second’s 16 px top margin collapse into one gap of the larger size, 16 px."},
     {t:"32 px", why:"Vertical margins between blocks don’t add; they collapse."},
     {t:"0 px", why:"The margins collapse into one, but one gap is left: the larger margin."},
     {t:"8 px", why:"Collapsed margins aren’t halved or averaged. The larger one is kept."}
   ]},
   {id:"t2u3-q34", lesson:"t2u3-l4", level:3, q:"Dmitri’s search box has `width: 100%; padding: 12px;` and makes his page scroll sideways on phones. Which single change fixes it?", options:[
     {t:"Add `box-sizing: border-box`", ok:true, why:"Then the padding fits inside the 100%. With the default model, the box is 100% plus 24 px of padding (and any border), which is wider than its container."},
     {t:"Change `width: 100%` to `width: 110%`", why:"That makes it even wider."},
     {t:"Remove the `<meta name=\"viewport\">` tag", why:"That would make the whole page tiny on phones, hiding the problem rather than fixing it."},
     {t:"Add `margin: 0 auto`", why:"Automatic margins center a box that’s narrower than its container. This one is too wide."}
   ]},
   {id:"t2u3-q35", lesson:"t2u3-l10", level:3, q:"Amara’s article column is `.page { width: 45rem; margin: 0 auto; }`. It’s centered on her laptop but too wide for phones. What should she change?", options:[
     {t:"`width: 45rem` to `max-width: 45rem`", ok:true, why:"`max-width` caps the column on wide screens but lets it shrink to fit a phone; the auto margins still center it."},
     {t:"`margin: 0 auto` to `margin: 0`", why:"That stops the centering on wide screens and doesn’t make the column any narrower on phones."},
     {t:"Add `text-align: center`", why:"That centers the text inside the column, not the column’s width."},
     {t:"Change `45rem` to `720px`", why:"720 px is still wider than a phone; it just ignores the reader’s text size as well."}
   ]},
   {id:"t2u3-q36", lesson:"t2u3-l4", level:1, q:"In `margin: 5px 10px 15px 20px;`, which side gets 20px?", options:[
     {t:"Left", ok:true, why:"Four values go clockwise from the top: top 5px, right 10px, bottom 15px, left 20px."},
     {t:"Top", why:"The first value is the top: 5px."},
     {t:"Right", why:"The second value is the right: 10px."},
     {t:"Bottom", why:"The third value is the bottom: 15px."}
   ]},
   {id:"t2u3-q37", lesson:"t2u3-l5", level:1, q:"Where do you put `display: flex` to line up a set of items in a row?", options:[
     {t:"On their parent element, the container", ok:true, why:"The container becomes a flex container and its direct children become flex items."},
     {t:"On each item", why:"That makes each item a flex container for its own contents; the items themselves don’t line up."},
     {t:"On the `<html>` element", why:"Only the direct children of a flex container are laid out by it."},
     {t:"In a media query", why:"Media queries can contain any rules, but flexbox doesn’t need one to work."}
   ]},
   {id:"t2u3-q38", lesson:"t2u3-l5", level:1, q:"What does `gap: 1rem` do in a flex or grid container?", options:[
     {t:"Adds 1rem of space between items only", ok:true, why:"There’s no space around the outside: `gap` only goes between items (and between rows or lines)."},
     {t:"Adds 1rem of margin around every item", why:"Margins would also add space at the outer edges. `gap` doesn’t."},
     {t:"Adds 1rem of padding inside the container", why:"Padding is set with `padding`. `gap` is only between items."},
     {t:"Sets each item 1rem wide", why:"`gap` sets spacing, not item size."}
   ]},
   {id:"t2u3-q39", lesson:"t2u3-l5", level:2, q:"In a flex row, which declaration pushes the first item to the start, the last to the end, and shares the space between them?", options:[
     {t:"`justify-content: space-between`", ok:true, why:"It distributes items along the main axis with no space at the ends."},
     {t:"`align-items: space-between`", why:"`align-items` works across the row and doesn’t take `space-between`."},
     {t:"`justify-content: center`", why:"That groups the items in the middle."},
     {t:"`flex-wrap: wrap`", why:"That lets items move onto new lines; it doesn’t spread them out."}
   ]},
   {id:"t2u3-q40", lesson:"t2u3-l11", level:2, q:"A grid has `grid-template-columns: 1fr 1fr 2fr;`, no gap, and is 800 px wide. How wide is the last column?", options:[
     {t:"400 px", ok:true, why:"There are 4 fractions in total (1 + 1 + 2), so 1fr is 200 px and 2fr is 400 px."},
     {t:"266.67 px", why:"That divides by 3 columns. `fr` divides by the number of fractions, which is 4."},
     {t:"533.33 px", why:"That gives 2fr two thirds of the space. The total is 4 fractions, so 2fr is half."},
     {t:"200 px", why:"200 px is one fraction. The last column is two fractions."}
   ]},
   {id:"t2u3-q41", lesson:"t2u3-l12", level:1, q:"What does this line in a page’s `<head>` do: `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`?", options:[
     {t:"Tells phone browsers to use the device’s real width", ok:true, why:"It sets the width the page is laid out at. Without it, many phone browsers assume about 980 px and shrink the page, so mobile layouts never apply."},
     {t:"Makes the page responsive by itself, with no other CSS", why:"It’s needed, but you still need flexible CSS. It only sets the width the browser lays the page out at."},
     {t:"Stops readers zooming in", why:"`initial-scale=1` sets the starting zoom. It doesn’t block zooming, and you shouldn’t block it."},
     {t:"Sets the page’s width to 1 px", why:"`initial-scale=1` means a starting zoom level of 100%, not a width."}
   ]},
   {id:"t2u3-q42", lesson:"t2u3-l12", level:2, q:"In mobile-first CSS, which media query adds a layout for wider screens?", options:[
     {t:"`@media (min-width: 40rem) { … }`", ok:true, why:"Base styles serve phones; this block adds rules once the viewport is at least 40rem wide."},
     {t:"`@media (max-width: 40rem) { … }`", why:"`max-width` targets narrow screens, which is the desktop-first approach: wide styles first, then fixes for small screens."},
     {t:"`@media (width: 40rem) { … }`", why:"That matches only at exactly 40rem wide."},
     {t:"`@media mobile { … }`", why:"There’s no `mobile` media type. Media queries test features such as width."}
   ]},
   {id:"t2u3-q43", lesson:"t2u3-l11", level:3, q:"Mei’s gallery uses `grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));`. On a 360 px wide phone (with 16 px default text), how many columns does it show?", options:[
     {t:"One", ok:true, why:"Each column needs at least 12rem (192 px). Two would need at least 384 px plus the gap, more than the space available, so one column fills the width."},
     {t:"Two", why:"Two columns of at least 192 px need over 384 px, wider than a 360 px screen."},
     {t:"Three", why:"Three columns would need at least 576 px."},
     {t:"It depends on how many photos there are", why:"With `auto-fit`, the column count depends on the available width, not on the number of items (unless there are fewer items than columns that fit)."}
   ]},
   {id:"t2u3-q44", lesson:"t2u3-l12", level:3, q:"Kenji’s page scrolls sideways on phones. He finds `.banner { width: 900px; }`. What’s the best fix?", options:[
     {t:"`.banner { max-width: 900px; }`", ok:true, why:"A rem value works too. A fixed width wider than the screen forces sideways scrolling; `max-width` keeps the limit on wide screens and lets it shrink on phones."},
     {t:"Add a media query that sets `width: 900px` only on phones", why:"That keeps the problem exactly where it’s causing trouble."},
     {t:"`body { overflow-x: hidden; }`", why:"That hides the overflow, cutting off part of the banner, instead of fixing its size."},
     {t:"Remove the viewport meta tag", why:"Without it the whole page shrinks to fit a pretend width of about 980 px; text becomes tiny instead."}
   ]},
   {id:"t2u3-q45", lesson:"t2u3-l11", level:2, q:"Which layout tool fits a photo gallery where columns and rows should line up?", options:[
     {t:"Grid", ok:true, why:"Grid controls rows and columns together, so cells line up in both directions."},
     {t:"A table element", why:"HTML tables are for tabular data. Using them for layout is outdated and confuses screen readers."},
     {t:"Floats", why:"Floats were once used for layout but are outdated for it; they’re for wrapping text around an image."},
     {t:"Inline styles", why:"Inline styles are a place to put CSS, not a layout method."}
   ]},
   /* ---- New questions (added in the 2026-12 redo) ---- */
   {id:"t2u3-q46", lesson:"t2u3-l1", level:1, q:"In the rule `h1 { color: teal; }`, which part is the selector?", options:[
     {t:"`h1`", ok:true, why:"The selector comes before the braces and picks which elements the rule styles."},
     {t:"`color`", why:"`color` is the property: the thing that changes. It comes before the colon."},
     {t:"`teal`", why:"`teal` is the value, after the colon."},
     {t:"The curly braces `{ }`", why:"The braces hold the declaration block. The selector is the part in front of them."}
   ]},
   {id:"t2u3-q47", lesson:"t2u3-l1", level:2, q:"Which declaration is written correctly?", options:[
     {t:"`font-size: 20px;`", ok:true, why:"Property, colon, value, semicolon: the shape of every declaration."},
     {t:"`font-size = 20px;`", why:"CSS joins a property and its value with a colon, not an equals sign."},
     {t:"`font-size 20px;`", why:"The colon between the property and the value is missing, so the browser can’t read it."},
     {t:"`20px: font-size;`", why:"The property comes first and the value second."}
   ]},
   {id:"t2u3-q48", lesson:"t2u3-l1", level:2, q:"Amara adds `p { font-style: italic; }` to a page with a heading, three paragraphs and a list. What becomes italic?", options:[
     {t:"All three paragraphs, and nothing else", ok:true, why:"A type selector matches every element of that type: every `p`, and only paragraphs."},
     {t:"Only the first paragraph", why:"A type selector isn’t limited to the first match. It styles every paragraph."},
     {t:"The whole page", why:"The selector is `p`, so the heading and the list don’t change."},
     {t:"Nothing, because the paragraphs need a class first", why:"Classes are one way to choose elements, but a type selector such as `p` works on its own."}
   ]},
   {id:"t2u3-q49", lesson:"t2u3-l1", level:1, q:"On a finished web page, where does a `<style>` element normally go?", options:[
     {t:"Inside the page’s `<head>`", ok:true, why:"The head holds information about the page, including its styles. (The Web Lab lets you practice with it in the body.)"},
     {t:"Inside every paragraph it styles", why:"One `<style>` element holds rules for the whole page. Its selectors choose the elements."},
     {t:"After the closing `</html>` tag", why:"Nothing belongs after `</html>`. Styles go in the head."},
     {t:"In a separate file called style.html", why:"A separate file for CSS is a stylesheet ending in `.css`, connected with `<link>`. A `<style>` element is inside the page."}
   ]},
   {id:"t2u3-q50", lesson:"t2u3-l1", level:3, q:"Kenji’s page has no CSS at all, yet its main heading is big and bold. Lucía says the page must have hidden CSS somewhere. What’s accurate?", options:[
     {t:"The browser’s own built-in styles make headings big and bold", ok:true, why:"Every browser applies a small stylesheet of its own to every page. Kenji’s CSS can change that look."},
     {t:"The `<h1>` tag fixes the size and weight, and CSS can’t change them", why:"HTML only says it’s a main heading. CSS can change its size and weight."},
     {t:"The web server adds CSS to every page", why:"The server sends the files. The look comes from the browser’s built-in styles."},
     {t:"Lucía is right: there must be a hidden stylesheet", why:"No hidden file is needed. The browser’s built-in styles give every page a first look."}
   ]},
   {id:"t2u3-q51", lesson:"t2u3-l6", level:1, q:"Which selector matches `<h2 id=\"hours\">`?", options:[
     {t:"`#hours`", ok:true, why:"A hash selects by id."},
     {t:"`.hours`", why:"A dot selects by class. This element has an id, not a class."},
     {t:"`hours`", why:"A bare name is a type selector. There is no `<hours>` element."},
     {t:"`h2#`", why:"The id name must follow the hash: `h2#hours` would work, `h2#` doesn’t."}
   ]},
   {id:"t2u3-q52", lesson:"t2u3-l6", level:2, q:"Hana writes `<li class=\"sale new\">Basil</li>`. Which selector matches it?", options:[
     {t:"`.new`", ok:true, why:"The space in the class attribute separates two classes, `sale` and `new`. Either one on its own matches."},
     {t:"`.sale-new`", why:"That is one class name with a hyphen. The element has two separate classes."},
     {t:"`#sale`", why:"A hash selects by id. `sale` is a class here."},
     {t:"`.Sale`", why:"Class names are case-sensitive, so `.Sale` doesn’t match `sale`."}
   ]},
   {id:"t2u3-q53", lesson:"t2u3-l6", level:2, q:"What does `a:hover { text-decoration: none; }` do?", options:[
     {t:"Removes a link’s underline while the mouse pointer is over it", ok:true, why:"`:hover` is a pseudo-class: it matches a link only while the pointer is over it."},
     {t:"Removes the underline from every link, all the time", why:"That would be `a { text-decoration: none; }`. The `:hover` part limits it to the pointer moment."},
     {t:"Hides links until someone points at them", why:"It only changes the underline. The links stay visible."},
     {t:"Works only on phones", why:"Hover belongs to a mouse pointer. On a phone, a tap triggers it only briefly."}
   ]},
   {id:"t2u3-q54", lesson:"t2u3-l7", level:2, q:"Ravi writes `// main colors` on the line above his `h1` rule. What happens?", options:[
     {t:"The `h1` rule after it is skipped", ok:true, why:"`//` isn’t a CSS comment. The browser reads it as broken CSS that swallows the rule after it."},
     {t:"Nothing: it is a comment", why:"In CSS, only `/* … */` is a comment. `//` works in JavaScript, not here."},
     {t:"The whole stylesheet stops working", why:"Only the rule right after it is broken. Later rules still work."},
     {t:"The words “main colors” appear on the page", why:"CSS never prints text on the page. The rule after it is skipped."}
   ]},
   {id:"t2u3-q55", lesson:"t2u3-l2", level:2, q:"A paragraph is `<p class=\"note\" style=\"color: gray\">`, and the stylesheet has `.note { color: green !important; }`. What color is its text?", options:[
     {t:"Green", ok:true, why:"`!important` lifts that declaration above all normal ones, including an inline style."},
     {t:"Gray, because inline styles beat everything", why:"Inline styles beat every normal stylesheet rule, but not an `!important` one."},
     {t:"A mix of green and gray", why:"The cascade picks one value. Colors are never blended."},
     {t:"The default color, because the two clash", why:"Clashes are normal. The browser always picks a winner."}
   ]},
   {id:"t2u3-q56", lesson:"t2u3-l8", level:1, q:"In a computer’s developer tools, which part shows the final value the browser uses for each property of an element?", options:[
     {t:"The Computed tab", ok:true, why:"It shows the result of the whole cascade, and you can expand a property to see which rule set it."},
     {t:"The list of crossed-out declarations", why:"Crossed-out declarations are the ones that lost."},
     {t:"The page’s HTML file", why:"The HTML shows the elements, not the final styles."},
     {t:"The browser’s address bar", why:"The address bar shows where the page came from, not its styles."}
   ]},
   {id:"t2u3-q57", lesson:"t2u3-l8", level:2, q:"Mei edits `styles.css`, saves it and reloads the page, but nothing changes. Her selectors are correct. What should she try first?", options:[
     {t:"A hard reload, such as Ctrl + Shift + R, to skip the cached copy", ok:true, why:"The browser may be showing a copy of the old file from its cache. A hard reload fetches it again."},
     {t:"Add `!important` to every declaration", why:"If the browser is using an old copy, nothing in the new file applies, important or not."},
     {t:"Rename every class", why:"The selectors are correct. The problem is which copy of the file the browser uses."},
     {t:"Move the CSS into inline styles", why:"That avoids the question instead of answering it, and makes the site harder to manage."}
   ]},
   {id:"t2u3-q58", lesson:"t2u3-l3", level:1, q:"Which color is the same as `#ff0000`?", options:[
     {t:"`rgb(255 0 0)`", ok:true, why:"`ff` is 255, full red; `00` and `00` are no green and no blue."},
     {t:"`rgb(0 0 255)`", why:"That is full blue. The first pair in a hex code is red."},
     {t:"`rgb(100 0 0)`", why:"`ff` is 255, not 100. Hex pairs count sixteens and ones."},
     {t:"`hsl(0 0% 100%)`", why:"Lightness 100% is white, whatever the hue."}
   ]},
   {id:"t2u3-q59", lesson:"t2u3-l3", level:2, q:"Where do people usually declare a custom property such as `--brand: teal;` so that every element can use it?", options:[
     {t:"In a `:root` rule", ok:true, why:"`:root` selects the `<html>` element, the outermost one, so every element inside can read the value with `var()`."},
     {t:"In the HTML, as an attribute", why:"Custom properties are CSS. They are declared in a rule."},
     {t:"Inside a comment, so the browser remembers it", why:"The browser ignores comments completely."},
     {t:"In each rule that uses it", why:"That would repeat the value everywhere, which is what a custom property avoids."}
   ]},
   {id:"t2u3-q60", lesson:"t2u3-l3", level:3, q:"A sign-up form shows required fields only by making their labels red. What’s the accessibility problem?", options:[
     {t:"Color alone carries the meaning, so people who can’t tell red apart miss it", ok:true, why:"Add a word or a symbol, such as “(required)” or an asterisk with an explanation."},
     {t:"Red text is never allowed on the web", why:"Red is fine if it has enough contrast and isn’t the only cue."},
     {t:"Labels must always be black", why:"Labels can be any color with enough contrast."},
     {t:"There is no problem, because red means required everywhere", why:"Not everyone can see the red, and not everyone reads it the same way."}
   ]},
   {id:"t2u3-q61", lesson:"t2u3-l4", level:1, q:"Which layers of a box does its background color fill?", options:[
     {t:"The content and the padding", ok:true, why:"The background shows through the padding. The border is drawn on top, and the margin is always transparent."},
     {t:"Only the content", why:"The padding shows the background too. That is how you can see where the padding ends."},
     {t:"The content, padding and margin", why:"The margin is always transparent."},
     {t:"Only the margin", why:"The margin never takes a background color."}
   ]},
   {id:"t2u3-q62", lesson:"t2u3-l10", level:1, q:"What does `display: none` do to an element?", options:[
     {t:"Removes it from the page, and the space it used closes up", ok:true, why:"The element isn’t drawn and takes no space, as if it weren’t there."},
     {t:"Makes it transparent but keeps its space", why:"`display: none` keeps no space at all."},
     {t:"Deletes it from the HTML file", why:"CSS never changes the HTML. Remove the rule and it comes back."},
     {t:"Turns it into an inline box", why:"That would be `display: inline`."}
   ]},
   {id:"t2u3-q63", lesson:"t2u3-l10", level:2, q:"A `.column` has `max-width: 30rem`. Which declaration centers it horizontally on a wide screen?", options:[
     {t:"`margin-inline: auto;`", ok:true, why:"It sets the left and right margins to `auto`, which share the spare space equally, like `margin: 0 auto`."},
     {t:"`text-align: center;`", why:"That centers the content inside the column, not the column itself."},
     {t:"`padding: 0 auto;`", why:"Padding can’t be `auto`, so the browser skips it."},
     {t:"`display: inline;`", why:"An inline box ignores `max-width` and flows inside a line of text."}
   ]},
   {id:"t2u3-q64", lesson:"t2u3-l5", level:1, q:"A flex container has `flex-direction: column`. How are its items arranged?", options:[
     {t:"Stacked one under another", ok:true, why:"`column` turns the main axis downwards."},
     {t:"Side by side in a row", why:"That is the default, `flex-direction: row`."},
     {t:"In a grid of columns and rows", why:"That is grid’s job. Flexbox works in one direction."},
     {t:"Hidden until there is room", why:"`flex-direction` only changes the direction."}
   ]},
   {id:"t2u3-q65", lesson:"t2u3-l5", level:2, q:"In a flex container with the default row direction, which way does `justify-content` move the items?", options:[
     {t:"Horizontally, along the row", ok:true, why:"`justify-content` works along the main axis, and in a row the main axis is horizontal."},
     {t:"Vertically, across the row", why:"That is `align-items`, which works across the main axis."},
     {t:"Both ways at once", why:"Each property works on one axis."},
     {t:"It changes the order of the items", why:"It changes where the items sit, not their order."}
   ]},
   {id:"t2u3-q66", lesson:"t2u3-l5", level:3, q:"A flex row is 600 px wide with no gap. It holds three items: two have `flex: 1` and one has no flex setting and is 100 px wide from its content. Roughly how wide is each `flex: 1` item?", options:[
     {t:"250 px", ok:true, why:"The 100 px item keeps its size. The two `flex: 1` items share the other 500 px equally: 250 px each."},
     {t:"200 px", why:"That shares 600 px among all three. The third item doesn’t take a share."},
     {t:"300 px", why:"That forgets the 100 px item, which keeps its own width."},
     {t:"500 px", why:"500 px is what the two items share together, not each."}
   ]},
   {id:"t2u3-q67", lesson:"t2u3-l11", level:1, q:"What does `grid-template-columns: repeat(4, 1fr);` make?", options:[
     {t:"Four equal columns", ok:true, why:"It is shorthand for `1fr 1fr 1fr 1fr`."},
     {t:"One column four times wider", why:"`repeat()` writes the value several times. Each value is one column."},
     {t:"Four rows", why:"Rows would be `grid-template-rows`."},
     {t:"Columns 4 px wide", why:"`fr` is a share of the free space, not a pixel size."}
   ]},
   {id:"t2u3-q68", lesson:"t2u3-l11", level:2, q:"A grid is 500 px wide with `grid-template-columns: 1fr 1fr;` and `gap: 20px;`. How wide is each column?", options:[
     {t:"240 px", ok:true, why:"Take the gap out first: 500 − 20 = 480 px, shared by two columns."},
     {t:"250 px", why:"That shares all 500 px and forgets the gap."},
     {t:"230 px", why:"That takes out two gaps. Two columns have only one gap between them."},
     {t:"260 px", why:"The gap is taken out, not added."}
   ]},
   {id:"t2u3-q69", lesson:"t2u3-l11", level:2, q:"A grid has three columns and seven items, with no other settings. How many items are in the last row?", options:[
     {t:"One", ok:true, why:"Items fill the cells in order: three, three, then one left over."},
     {t:"Three, because the grid adds empty items", why:"The grid doesn’t invent items. The last row has one, and two cells are empty."},
     {t:"Seven, all in one row", why:"Three columns means a new row starts after every three items."},
     {t:"None, because seven doesn’t divide by three", why:"The left-over item gets its own row."}
   ]},
   {id:"t2u3-q70", lesson:"t2u3-l12", level:1, q:"Which media query applies only on screens 480 px wide or narrower?", options:[
     {t:"`@media (max-width: 480px)`", ok:true, why:"`max-width` means “at most”, and it includes 480 itself."},
     {t:"`@media (min-width: 480px)`", why:"`min-width` means “at least”: 480 px and wider."},
     {t:"`@media (width: 480px)`", why:"That matches only at exactly 480 px."},
     {t:"`@media (max-width: 479px)`", why:"That leaves out 480 px itself, which the question includes."}
   ]},
   {id:"t2u3-q71", lesson:"t2u3-l12", level:2, q:"How should you choose the breakpoints for a responsive page?", options:[
     {t:"Widen the window until the content starts to look stretched, and add a breakpoint there", ok:true, why:"Breakpoints should follow your content, not particular devices."},
     {t:"Look up the screen width of every popular phone", why:"There are far too many models, and new ones appear every year."},
     {t:"Always use 320, 768 and 1024 px", why:"Fixed lists don’t know your content. Some pages need fewer or different breakpoints."},
     {t:"Add one for every 100 px", why:"Most of those would change nothing. Add a breakpoint only where the layout needs it."}
   ]},
   {id:"t2u3-q72", lesson:"t2u3-l12", level:2, q:"Which media query means the same as `@media (min-width: 40rem)`?", options:[
     {t:"`@media (width >= 40rem)`", ok:true, why:"The newer range form says “width at least 40rem”, the same as `min-width`."},
     {t:"`@media (width <= 40rem)`", why:"That means at most 40rem, like `max-width`."},
     {t:"`@media (width > 40rem)`", why:"That leaves out exactly 40rem, which `min-width` includes."},
     {t:"`@media (max-width: 40rem)`", why:"`max-width` means “at most”, the opposite direction."}
   ]}
  ]
});

/* IT CHICK Academy · Bug Hunt (Arcade, retro games). A Space Invaders-style debugging game.
   Each wave is a tiny program (2–4 lines) with ONE broken line. The card at the top says the GOAL in plain words, what
   the program should show (WANT) and what it really shows (GOT). The lines march down like invaders; each line carries
   a numbered bug. Steer the cannon under the bug of the broken line and fire. Shooting a line that works costs you; if the program
   reaches the line at the bottom, the bug got through.
   The Python is the Python of Making with Code, Unit 8 (data/t2u8.js): print, variables, numbers, text, f-strings, lists,
   if/elif, for and range(), while, functions with return, dictionaries, and the errors those lessons name
   (SyntaxError, NameError, IndentationError, TypeError, KeyError). The HTML and CSS lines come from Units 2 and 3.
   Every Python puzzle is run by tools/check_bughunt.py: the broken program must print GOT (and raise the error it names),
   and the program with the fix must print WANT.
   A standard game is 3 stages of 4 waves (about 2–3 minutes):
     Stage 1 spot the difference (a typo, a wrong number, a missing quote or bracket), Stage 2 logic (a wrong operator or
     name, off by one), Stage 3 tricky (indentation, = and ==, loops that stop one early, return).
   Modes (arcade.modes.bug): Normal (default: no clock; shooting a line that works freezes the cannon and the bugs jump closer; hints),
   Time Attack (150 seconds; a line that works costs a life when shot), Endless (waves keep coming, faster; shooting a line that works costs a life;
   every 4 clears give a life back). Boards: arcade.boards["bug.<mode>"]. Tuning: TUNE below. */
(function(root){
"use strict";

/* =====================================================================
   CORE: the puzzles and the game plan (no DOM; tools/check_bughunt.py loads it in node)
   ===================================================================== */
var CORE = (function(){
  /* s stage, l language (py, html, css), goal (plain words), code (2–4 lines, 24 characters at most), bug (index of the
     ONE broken line), fix (that line, mended), want / got (Python: the printed lines), err + eline (the error Python
     stops with, and the line it names; the card shows "Error on line N"), ws / gs (what the card shows instead, for HTML,
     CSS and long output), hw / hg (the key words the hint lights up in WANT / GOT), clue (a plain-words fact shown under
     the card from the start, for waves a non-coder couldn't solve from the output alone), lock (lines whose values the
     GOAL or clue gives, so changing them isn't a fix: the check in tools/ tries other one-line fixes on every other
     line), why (one line, shown after the hit), tip (a nudge in Normal, never the answer), k (the "what you learned" note) */
  var P = [
    /* ---------- Stage 1: spot the difference ---------- */
    {id:"hello", s:1, l:"py", goal:"Say Hello, then Bye.", code:['print("Helo")', 'print("Bye")'], bug:0, fix:'print("Hello")',
      want:["Hello", "Bye"], got:["Helo", "Bye"], why:"\"Helo\" is missing an l. Python prints exactly what you type.", tip:"Compare WANT and GOT letter by letter.", k:"exact"},
    {id:"count", s:1, l:"py", goal:"Count 1, 2, 3.", code:['print(1)', 'print(2)', 'print(4)'], bug:2, fix:'print(3)',
      want:["1", "2", "3"], got:["1", "2", "4"], why:"The last line prints 4. It should print 3.", tip:"Which number in GOT is wrong?", k:"exact"},
    {id:"night", s:1, l:"py", goal:"Wish a good night.", code:['print("Good nihgt!")', 'print("Sleep!")'], bug:0, fix:'print("Good night!")',
      want:["Good night!", "Sleep!"], got:["Good nihgt!", "Sleep!"], why:"\"nihgt\" has two letters swapped. It's night.", tip:"Read the first word of GOT slowly.", k:"exact"},
    {id:"quote", s:1, l:"py", goal:"Say Hi two times.", code:['print("Hi)', 'print("Hi")'], bug:0, fix:'print("Hi")',
      want:["Hi", "Hi"], got:[], err:"SyntaxError", eline:1, clue:"Text needs a \" at both ends.", why:"The quotes don't match: \"Hi needs a closing \" too.", tip:"Both lines should look the same.", k:"quotes"},
    {id:"paren", s:1, l:"py", goal:"Print Cats, then Dogs.", code:['print("Cats"', 'print("Dogs")'], bug:0, fix:'print("Cats")',
      want:["Cats", "Dogs"], got:[], err:"SyntaxError", eline:1, clue:"Every ( needs a ) to close it.", why:"The ( is never closed. Every ( needs a ) at the end.", tip:"Count the brackets on each line.", k:"quotes"},
    {id:"twenty", s:1, l:"py", goal:"Show 10, then 20.", code:['print(100)', 'print(20)'], bug:0, fix:'print(10)',
      want:["10", "20"], got:["100", "20"], why:"100 has one 0 too many. The goal is 10.", tip:"Look at the first number.", k:"exact"},
    {id:"green", s:1, l:"py", goal:"Name three colors.", code:['print("red")', 'print("gren")', 'print("blue")'], bug:1, fix:'print("green")',
      want:["red", "green", "blue"], got:["red", "gren", "blue"], why:"\"gren\" is missing an e. It's green.", tip:"One color is spelled wrong.", k:"exact"},
    {id:"sum", s:1, l:"py", goal:"Show 3 + 4 = 7.", code:['print("3 + 4 =")', 'print(3 + 5)'], bug:1, fix:'print(3 + 4)',
      want:["3 + 4 =", "7"], got:["3 + 4 =", "8"], why:"The sum adds 5, but the goal is 3 + 4.", tip:"Where does the 8 come from?", k:"math"},
    {id:"monday", s:1, l:"py", goal:"Say what day it is.", code:['day = "Munday"', 'print("Today is")', 'print(day)'], bug:0, fix:'day = "Monday"',
      want:["Today is", "Monday"], got:["Today is", "Munday"], why:"The day is spelled wrong on line 1, where it's stored.", tip:"print(day) prints what line 1 stored.", k:"names"},
    {id:"bye", s:1, l:"py", goal:"Say Hi, then Bye.", code:['print("Hi")', 'print(Bye")'], bug:1, fix:'print("Bye")',
      want:["Hi", "Bye"], got:[], err:"SyntaxError", eline:2, clue:"Text needs a \" at both ends.", why:"Bye\" needs a quote at the start too: \"Bye\".", tip:"Both lines should look the same.", k:"quotes"},
    {id:"extra", s:1, l:"py", goal:"Ask, then say Yes.", code:['print("Ready?")', 'print("Yes"))'], bug:1, fix:'print("Yes")',
      want:["Ready?", "Yes"], got:[], err:"SyntaxError", eline:2, clue:"Each ( needs exactly one ).", why:"There's one ) too many at the end.", tip:"Count the brackets on each line.", k:"quotes"},
    {id:"prnt", s:1, l:"py", goal:"Say Hi, then Yay.", code:['print("Hi")', 'prnt("Yay")'], bug:1, fix:'print("Yay")',
      want:["Hi", "Yay"], got:["Hi"], err:"NameError", eline:2, clue:"Python's command for showing text is print.", why:"Python has no command called prnt. It's print.", tip:"Hi worked. What's different on the next line?", k:"names"},
    {id:"blu", s:1, l:"css", goal:"Make the heading blue.", code:['h1 {', '  color: blu;', '}'], bug:1, fix:'  color: blue;',
      ws:"a blue heading", gs:"a black heading", hw:"blue", hg:"black", why:"\"blu\" isn't a color name. Write blue.", tip:"Read the color name carefully.", k:"css"},
    {id:"jgp", s:1, l:"html", goal:"Show the photo cat.jpg.", code:['<h1>My cat</h1>', '<img alt="My cat"', '  src="cat.jgp">'], bug:2, fix:'  src="cat.jpg">',
      ws:"the cat photo", gs:"a broken image", hw:"photo", hg:"broken", why:"\"cat.jgp\" isn't the file. The photo is cat.jpg.", tip:"Compare the file name in the GOAL.", k:"img"},
    {id:"h1h2", s:1, l:"html", goal:"A big heading: Hi", code:['<p>Welcome!</p>', '<h1>Hi</h2>'], bug:1, fix:'<h1>Hi</h1>',
      ws:"h1 opens, h1 closes", gs:"h1 opens, h2 closes", why:"The tags don't match: <h1> must close with </h1>.", tip:"A tag closes with the same name.", k:"html"},
    {id:"backgroud", s:1, l:"css", goal:"Make the page pink.", code:['body {', '  backgroud: pink;', '}'], bug:1, fix:'  background: pink;',
      ws:"a pink page", gs:"a white page", hw:"pink", hg:"white", why:"\"backgroud\" is missing an n: background.", tip:"Spell each word out loud.", k:"css"},

    /* ---------- Stage 2: logic ---------- */
    {id:"minus", s:2, l:"py", goal:"Add 2 and 3.", code:['a = 2', 'b = 3', 'print(a - b)'], bug:2, fix:'print(a + b)', lock:[0, 1],
      want:["5"], got:["-1"], why:"- takes away. To add, use +.", tip:"Which sign does the sum use?", k:"math"},
    {id:"bags", s:2, l:"py", goal:"Apples: 3 bags of 4.", code:['bags = 3', 'apples = 4', 'print(bags + apples)'], bug:2, fix:'print(bags * apples)', lock:[0, 1],
      want:["12"], got:["7"], clue:"In Python, * means times.", why:"+ adds them: 7. Three bags of 4 is 3 * 4.", tip:"3 bags of 4 means 3 times 4.", k:"math"},
    {id:"cats", s:2, l:"py", goal:"Print how many cats.", code:['cats = 3', 'dogs = 5', 'print(dogs)'], bug:2, fix:'print(cats)', lock:[0, 1],
      want:["3"], got:["5"], clue:"There are 3 cats and 5 dogs.", why:"It prints dogs. The cat count is in cats.", tip:"Where does the 5 come from?", k:"names"},
    {id:"pets", s:2, l:"py", goal:"Count the pets.", code:['pets = ["cat", "dog"]', 'print(len(pets) + 1)'], bug:1, fix:'print(len(pets))',
      want:["2"], got:["3"], clue:"len() counts the items in a list.", why:"len(pets) is already 2. The + 1 counts one too many.", tip:"There are 2 pets. Who adds one?", k:"lists"},
    {id:"names", s:2, l:"py", goal:"Print the name: Mia Ito", code:['first = "Mia"', 'last = "Ito"', 'print(last, first)'], bug:2, fix:'print(first, last)', lock:[0, 1],
      want:["Mia Ito"], got:["Ito Mia"], why:"The names are swapped. Print first, then last.", tip:"Which word comes first in GOT?", k:"names"},
    {id:"less", s:2, l:"py", goal:"8 is over 5: say big.", code:['n = 8', 'if n < 5:', '    print("big")'], bug:1, fix:'if n > 5:', lock:[0],
      want:["big"], got:[], clue:"< means less than. > means more than.", why:"< means less than. For over 5, use >.", tip:"Is 8 less than 5?", k:"ifs"},
    {id:"lower", s:2, l:"py", goal:"Shout hello in capitals.", code:['word = "hello"', 'print(word.lower())'], bug:1, fix:'print(word.upper())', lock:[0],
      want:["HELLO"], got:["hello"], clue:"CAPITALS are upper case; small letters are lower case.", why:".lower() makes small letters. Use .upper().", tip:"Small letters or capitals?", k:"text"},
    {id:"fstr", s:2, l:"py", goal:"Greet Kai by name.", code:['name = "Kai"', 'print("Hi {name}")'], bug:1, fix:'print(f"Hi {name}")', lock:[0],
      want:["Hi Kai"], got:["Hi {name}"], clue:"An f before the quote fills in {name}.", why:"Without an f before the quote, {name} prints as it is.", tip:"Why does {name} show up?", k:"text"},
    {id:"index", s:2, l:"py", goal:"Print the first day.", code:['days = ["Mon", "Tue"]', 'print(days[1])'], bug:1, fix:'print(days[0])',
      want:["Mon"], got:["Tue"], clue:"Python counts list items from 0: days[0] is the first.", why:"Lists count from 0, so days[0] is the first day.", tip:"Lists start counting at 0.", k:"lists"},
    {id:"upper", s:2, l:"py", goal:"Print: Ice cream", code:['food = "Ice cream"', 'print(food.upper())'], bug:1, fix:'print(food)', lock:[0],
      want:["Ice cream"], got:["ICE CREAM"], clue:".upper() turns text into CAPITALS.", why:".upper() turned it into capitals. Just print(food).", tip:"Why is GOT in capitals?", k:"text"},
    {id:"temp", s:2, l:"py", goal:"Turn 20 °C into °F.", code:['c = 20', 'f = c * 9 / 5 + 23', 'print(f)'], bug:1, fix:'f = c * 9 / 5 + 32', lock:[0],
      want:["68.0"], got:["59.0"], clue:"°F = °C times 9, divided by 5, plus 32.", why:"To turn °C into °F, add 32, not 23.", tip:"Compare the line with the clue.", k:"math"},
    {id:"laugh", s:2, l:"py", goal:"Laugh three times.", code:['laugh = "ha" * 2', 'print(laugh)'], bug:0, fix:'laugh = "ha" * 3',
      want:["hahaha"], got:["haha"], why:"\"ha\" * 2 repeats it twice. Three times is * 3.", tip:"How many ha's in GOT?", k:"math"},
    {id:"half", s:2, l:"py", goal:"Print half of 10.", code:['n = 10', 'print(n * 2)'], bug:1, fix:'print(n / 2)', lock:[0],
      want:["5.0"], got:["20"], clue:"* means times; / means divided by.", why:"* 2 doubles it. Halve with / 2 (/ always gives a decimal: 5.0).", tip:"Double or half?", k:"math"},
    {id:"nmae", s:2, l:"py", goal:"Say Hi to Ana.", code:['name = "Ana"', 'print("Hi", nmae)'], bug:1, fix:'print("Hi", name)', lock:[0],
      want:["Hi Ana"], got:[], err:"NameError", eline:2, clue:"Python can't find a name that's spelled differently.", why:"\"nmae\" is a typo. The name is name.", tip:"Compare the names on both lines.", k:"names"},
    {id:"colon", s:2, l:"css", goal:"Make the text 20px.", code:['p {', '  font-size 20px;', '}'], bug:1, fix:'  font-size: 20px;',
      ws:"20px text", gs:"normal-size text", hw:"20px", hg:"normal-size", clue:"CSS lines look like this: color: blue;", why:"A colon (:) must go between font-size and 20px.", tip:"Compare with the clue.", k:"css"},
    {id:"bslash", s:2, l:"html", goal:"Make only Sale bold.", code:['<p>Big news!</p>', '<b>Sale<b>', '<p>Ends Friday</p>'], bug:1, fix:'<b>Sale</b>',
      ws:"only Sale is bold", gs:"all after Sale is bold", hw:"only", hg:"all after", clue:"A closing tag has a slash: </p>.", why:"The closing tag needs a slash: </b>. Without it, bold never stops.", tip:"How does a tag close?", k:"html"},
    {id:"colour", s:2, l:"css", goal:"Make the heading red.", code:['h1 {', '  colour: red;', '}'], bug:1, fix:'  color: red;',
      ws:"a red heading", gs:"a black heading", hw:"red", hg:"black", clue:"CSS uses American spelling.", why:"CSS only knows color, the American spelling.", tip:"Look at how color is spelled.", k:"css"},
    {id:"selector", s:2, l:"css", goal:"Make paragraphs blue.", code:['h1 {', '  color: blue;', '}'], bug:0, fix:'p {',
      ws:"a blue paragraph", gs:"a blue heading", hw:"paragraph", hg:"heading", clue:"In HTML, p is a paragraph and h1 is a heading.", why:"h1 picks the heading. For paragraphs, the selector is p.", tip:"Which part says WHAT turns blue?", k:"css"},
    {id:"herf", s:2, l:"html", goal:"Link to the About page.", code:['<p>Learn more:</p>', '<a herf="about.html">', 'About us</a>'], bug:1, fix:'<a href="about.html">',
      ws:"a link to about.html", gs:"plain text, no link", hw:"link", hg:"no link", clue:"A link's address goes in href.", why:"\"herf\" is a typo. The link's address goes in href.", tip:"Compare the word with the clue.", k:"html"},

    /* ---------- Stage 3: tricky ---------- */
    {id:"indent", s:3, l:"py", goal:"Print Yes, because 5 > 2.", code:['x = 5', 'if x > 2:', 'print("Yes")'], bug:2, fix:'    print("Yes")', lock:[0],
      want:["Yes"], got:[], err:"IndentationError", eline:3, clue:"Lines inside an if need 4 spaces in front.", why:"The line under the if needs 4 spaces in front.", tip:"Lines inside an if move right.", k:"indent"},
    {id:"eq", s:3, l:"py", goal:"Say three if x is 3.", code:['x = 3', 'if x = 3:', '    print("three")'], bug:1, fix:'if x == 3:', lock:[0],
      want:["three"], got:[], err:"SyntaxError", eline:2, clue:"x = 3 stores 3. x == 3 asks \"is x 3?\"", why:"One = stores a value. To compare, use ==.", tip:"Storing or asking?", k:"ifs"},
    {id:"range13", s:3, l:"py", goal:"Count 1, 2, 3.", code:['for n in range(1, 3):', '    print(n)'], bug:0, fix:'for n in range(1, 4):',
      want:["1", "2", "3"], got:["1", "2"], clue:"range(1, 3) stops BEFORE 3: it gives 1 and 2.", why:"range(1, 3) stops before 3. Use range(1, 4).", tip:"Where does range stop?", k:"range"},
    {id:"cheer", s:3, l:"py", goal:"Cheer Go! three times.", code:['for n in range(2):', '    print("Go!")'], bug:0, fix:'for n in range(3):',
      want:["Go!", "Go!", "Go!"], got:["Go!", "Go!"], clue:"range(2) repeats a loop 2 times.", why:"range(2) runs the loop twice. Three times is range(3).", tip:"How many times does the loop run?", k:"range"},
    {id:"while", s:3, l:"py", goal:"Count up to 3.", code:['n = 1', 'while n < 3:', '    print(n)', '    n = n + 1'], bug:1, fix:'while n <= 3:', lock:[0],
      want:["1", "2", "3"], got:["1", "2"], clue:"< 3 means less than 3. <= 3 means up to 3.", why:"n < 3 stops at 2. Use n <= 3 to include 3.", tip:"When does the loop stop?", k:"range"},
    {id:"hooray", s:3, l:"py", goal:"Cheer for the team.", code:['for i in range(3):', '    print("Hip")', '    print("Hooray!")'], bug:2, fix:'print("Hooray!")',
      want:["Hip", "Hip", "Hip", "Hooray!"], got:["Hip", "Hooray!", "Hip", "Hooray!", "Hip", "Hooray!"], ws:"Hip Hip Hip Hooray!", gs:"(Hip Hooray!) ×3", hw:"Hooray!", hg:"×3",
      clue:"Indented lines repeat in the loop. Others run once.", why:"Hooray! is indented, so it's inside the loop. Move it left.", tip:"Which lines are inside the loop?", k:"indent"},
    {id:"forcolon", s:3, l:"py", goal:"Say Hi two times.", code:['for n in range(2)', '    print("Hi")'], bug:0, fix:'for n in range(2):',
      want:["Hi", "Hi"], got:[], err:"SyntaxError", eline:1, clue:"A line that starts a block (if, for) ends with a colon :", why:"A for line must end with a colon :", tip:"Look at the end of each line.", k:"indent"},
    {id:"return", s:3, l:"py", goal:"Double 4 and print 8.", code:['def double(n):', '    n * 2', 'print(double(4))'], bug:1, fix:'    return n * 2',
      want:["8"], got:["None"], clue:"None means nothing came back. Use return to send it.", why:"It works out n * 2 but never returns it. Add return.", tip:"Which line should send the answer back?", k:"func"},
    {id:"call", s:3, l:"py", goal:"Run hi to say Hi!", code:['def hi():', '    print("Hi!")', 'hi'], bug:2, fix:'hi()',
      want:["Hi!"], got:[], clue:"To run a function, write its name and (): hi()", why:"hi without () doesn't run it. Write hi().", tip:"How do you run a function?", k:"func"},
    {id:"total", s:3, l:"py", goal:"Add up 2 and 3 in a loop.", code:['total = 0', 'for n in [2, 3]:', '    total = n', 'print(total)'], bug:2, fix:'    total = total + n', lock:[1],
      want:["5"], got:["3"], clue:"To add n to total, write total = total + n.", why:"total = n throws the old total away. Use total + n.", tip:"Does the total grow?", k:"loops"},
    {id:"str", s:3, l:"py", goal:"Print the text: Age 9", code:['age = 9', 'print("Age " + age)'], bug:1, fix:'print("Age " + str(age))', lock:[0],
      want:["Age 9"], got:[], err:"TypeError", eline:2, clue:"+ can't join text and a number. str() makes it text.", why:"+ can't join text and a number. Use str(age).", tip:"Read the error's line number.", k:"text"},
    {id:"key", s:3, l:"py", goal:"Print Ana's age.", code:['ages = {"Ana": 9}', 'print(ages["ana"])'], bug:1, fix:'print(ages["Ana"])', lock:[0],
      want:["9"], got:[], err:"KeyError", eline:2, clue:"Names must match exactly, capital letters too.", why:"Keys must match exactly: \"Ana\" has a capital A.", tip:"Check the capital letters.", k:"dict"},
    {id:"indent2", s:3, l:"py", goal:"Say Big, then Done.", code:['n = 7', 'if n > 5:', '    print("Big")', '  print("Done")'], bug:3, fix:'print("Done")',
      want:["Big", "Done"], got:[], err:"IndentationError", eline:4, clue:"Lines start with 0 or 4 spaces, never 2.", why:"2 spaces is neither in nor out. Use 0 or 4.", tip:"Count the dots at the start of each line.", k:"indent"},
    {id:"semi", s:3, l:"css", goal:"A red, 40px heading.", code:['h1 {', '  color: red', '  font-size: 40px;', '}'], bug:1, fix:'  color: red;',
      ws:"red, 40px heading", gs:"black, normal size", hw:"red, 40px", hg:"black, normal size", clue:"Every CSS line inside { } ends with ;", why:"color: red needs a ; or the next line breaks too.", tip:"Every line inside { } ends the same way.", k:"css"},
    {id:"unit", s:3, l:"css", goal:"A box 100px wide.", code:['.box {', '  width: 100 px;', '}'], bug:1, fix:'  width: 100px;',
      ws:"a 100px-wide box", gs:"a full-width box", hw:"100px-wide", hg:"full-width", clue:"No space between a number and its unit: 100px.", why:"No space between the number and the unit: 100px.", tip:"Look closely at 100 px.", k:"css"},
    {id:"titel", s:3, l:"css", goal:"Make class=\"title\" red.", code:['.titel {', '  color: red;', '}'], bug:0, fix:'.title {',
      ws:"a red title", gs:"a black title", hw:"red", hg:"black", clue:"A class selector is a dot and the exact class name.", why:"\".titel\" doesn't match the class title. Spell it .title.", tip:"Compare the class name in the GOAL.", k:"css"},
    {id:"comment", s:3, l:"html", goal:"Show the menu.", code:['<!-- menu ->', '<p>Tea</p>', '<p>Cake</p>'], bug:0, fix:'<!-- menu -->',
      ws:"Tea and Cake", gs:"an empty page", hw:"Tea and Cake", hg:"empty", clue:"A hidden note starts with <!-- and ends with -->", why:"A comment ends with -->. Without it, the rest is hidden.", tip:"Where does the comment end?", k:"html"}
  ];
  /* the how-to demo's own puzzle (never in a game) */
  var DEMO = {id:"demo", s:1, l:"py", goal:"Say Hi to Mugi.", code:['print("Hi")', 'print("Mgui")', 'print("Bye")'], bug:1, fix:'print("Mugi")',
    want:["Hi", "Mugi", "Bye"], got:["Hi", "Mgui", "Bye"], why:"\"Mgui\" has two letters swapped. It's Mugi.", tip:"", k:"exact"};

  var STAGES = [null,
    {name:"SPOT THE DIFFERENCE", text:"Compare WANT and GOT. One word, number or mark is off."},
    {name:"LOGIC BUGS", text:"Every line looks right, but one does the wrong thing. Read the clue!"},
    {name:"TRICKY BUGS", text:"Spaces, colons and loops. The clue and the error's line number help."}];

  /* what the card shows */
  function wantShow(p){ return p.ws || p.want.join("\n"); }
  function gotShow(p){ if (p.gs) return p.gs; var a = p.got.slice(); if (p.err) a.push("Error on line " + p.eline); return a.length ? a.join("\n") : "(nothing)"; }
  /* what the hint lights up: for an error, "line N" in GOT; for a description, its key words; otherwise the characters that differ */
  function hints(p){
    var ws = wantShow(p), gs = gotShow(p), d;
    if (p.err){ var k = gs.lastIndexOf("line " + p.eline); return {a: null, b: [k, k + ("line " + p.eline).length]}; }
    if (p.hw || p.hg){ var i = p.hw ? ws.indexOf(p.hw) : -1, j = p.hg ? gs.indexOf(p.hg) : -1;
      return {a: i < 0 ? null : [i, i + p.hw.length], b: j < 0 ? null : [j, j + p.hg.length]}; }
    d = diff(ws, gs); return {a: d.a, b: d.b, caret: true};
  }
  function fixed(p){ var c = p.code.slice(); c[p.bug] = p.fix; return c; }
  /* the part that differs: common start and end trimmed off; returns [start, end) in each */
  function diff(a, b){
    var i = 0, n = Math.min(a.length, b.length); while (i < n && a[i] === b[i]) i++;
    var j = 0; while (j < n - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    return {a: [i, a.length - j], b: [i, b.length - j]};
  }
  function shuffle(rng, a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pool(s, web){ return P.filter(function(p){ return p.s === s && (web == null || (p.l !== "py") === web); }); }
  /* where the bug sits: top, middle or bottom line */
  function pos(p){ return p.bug === 0 ? 0 : p.bug === p.code.length - 1 ? 2 : 1; }
  /* the standard game: 4 waves a stage, one HTML/CSS wave in each, shorter programs first. Of a few random draws it keeps
     the one with the bug in the most different places and the fewest puzzles from the last games (avoid: their ids). */
  function standard(rng, avoid){
    var out = []; avoid = avoid || [];
    for (var s = 1; s <= 3; s++){
      var best = null, bs = -99;
      for (var t = 0; t < 40; t++){
        var py = shuffle(rng, pool(s, false)).slice(0, 3), web = shuffle(rng, pool(s, true))[0], c = py.concat([web]), seenP = {}, sc = 0;
        c.forEach(function(p){ if (!seenP[pos(p)]){ seenP[pos(p)] = 1; sc += 3; } if (avoid.indexOf(p.id) > -1) sc -= 2; });
        if (sc > bs){ bs = sc; best = c; }
      }
      var four = best;
      shuffle(rng, four); four.sort(function(a, b){ return a.code.length - b.code.length; });
      /* never open the game with a syntax error: the first wave should show a real difference in the output */
      if (s === 1){ var k = four.findIndex(function(p){ return p.l === "py" && !p.err; }); if (k > 0) four.unshift(four.splice(k, 1)[0]); }
      out = out.concat(four);
    }
    return out;
  }
  /* Endless: the standard order for 12 waves, then stage 2 and 3 waves (a stage 1 now and then), never a repeat in 10 */
  function endlessPick(rng, n, recent){
    var s = n < 12 ? Math.floor(n / 4) + 1 : (rng() < .15 ? 1 : rng() < .5 ? 2 : 3);
    var c = pool(s).filter(function(p){ return recent.indexOf(p.id) < 0 && (n > 0 || !p.err); });
    if (!c.length) c = pool(s);
    return c[Math.floor(rng() * c.length)];
  }
  function stageOf(mode, n, p){ return mode === "endless" && n >= 12 ? p.s : Math.floor(n / 4) + 1; }

  /* "what you learned": one note per topic, with the Making with Code lesson that teaches it */
  var LEARN = {
    exact: {t:"A program does exactly what it says, letter for letter and number for number. When the output is wrong, compare it with what you want, then find the line that makes it.", l:"t2u8-l1", lt:"Python basics: Meet Python"},
    quotes:{t:"Text needs a quote at both ends, and every ( needs its ). One missing mark is a SyntaxError, and then nothing runs at all.", l:"t2u8-l10", lt:"Python basics: Errors and tracebacks"},
    names: {t:"A name must match exactly: nmae isn’t name, and prnt isn’t print. When Python can’t find a name, it says NameError.", l:"t2u8-l6", lt:"Python basics: Variables and input"},
    math:  {t:"+ adds, - takes away, * multiplies and / divides (and / always gives a decimal, like 5.0).", l:"t2u8-l2", lt:"Python basics: Numbers and types"},
    text:  {t:"Text has its own tools: .upper() for capitals, f\"Hi {name}\" to put a value inside text, and str() to join a number to text.", l:"t2u8-l7", lt:"Python basics: Working with text"},
    lists: {t:"Lists count from 0, so days[0] is the first item, and len() tells you how many items there are.", l:"t2u8-l4", lt:"Python basics: Lists and for loops"},
    loops: {t:"Inside a loop, total = total + n adds up; total = n throws the old total away.", l:"t2u8-l4", lt:"Python basics: Lists and for loops"},
    ifs:   {t:"Compare with <, >, <=, >= and ==. One = stores a value; == asks whether two values are equal.", l:"t2u8-l3", lt:"Python basics: Decisions: if, elif and else"},
    indent:{t:"In Python, indentation is grammar: the line before a block ends with a colon, and the lines inside it move right by 4 spaces.", l:"t2u8-l3", lt:"Python basics: Decisions: if, elif and else"},
    range: {t:"range(1, 4) gives 1, 2, 3: it stops before the end number. A loop that runs one time too few is an off-by-one error.", l:"t2u8-l9", lt:"Python basics: Repeating: range() and while"},
    func:  {t:"A function runs only when you call it with (), and it gives back a value only with return.", l:"t2u8-l5", lt:"Python basics: Functions and modules"},
    dict:  {t:"Dictionary keys must match exactly, capital letters too, or Python stops with a KeyError.", l:"t2u8-l8", lt:"Python basics: Dictionaries"},
    html:  {t:"HTML tags come in pairs: <b> opens and </b> closes, and a comment ends with -->. Browsers don’t show HTML errors, so check your page.", l:"t2u2-l1", lt:"HTML: Elements, tags and attributes"},
    img:   {t:"A file name must match exactly: cat.jgp isn’t cat.jpg, so the browser shows a broken image.", l:"t2u2-l8", lt:"HTML: Images"},
    css:   {t:"A CSS declaration is a real property, a colon, a real value and a semicolon: color: blue;. A typo isn’t an error message; the browser just skips the line.", l:"t2u3-l7", lt:"CSS: Stylesheets, comments and typos"}
  };
  return {P: P, DEMO: DEMO, STAGES: STAGES, LEARN: LEARN, wantShow: wantShow, gotShow: gotShow, fixed: fixed, diff: diff, hints: hints, pos: pos,
    standard: standard, endlessPick: endlessPick, stageOf: stageOf, shuffle: shuffle, MAXLEN: 24, MAXSHOW: 20};
})();
if (typeof module !== "undefined" && module.exports) module.exports = CORE;
if (!root || !root.document) return;

/* =====================================================================
   GAME
   ===================================================================== */
var R = root.Retro, AFX = root.ArcadeFX, P = R.PAL, ICA = root.ICA;
var TUNE = {
  descend:   {normal: 44, timeattack: 30, endless: 32},   /* seconds for a program to march from the top to the line */
  endlessFaster: 1.1, endlessMin: 15,                     /* Endless: each wave is this much quicker, down to this */
  lives: 3, maxLives: 5, endlessBonus: 4,                 /* Endless: a life back every 4 clears */
  freeze: 1.5,                                            /* Normal: the cannon waits after shooting a line that works */
  wrongDrop: {normal: .3, timeattack: .1, endless: .1},  /* after a line that works is shot, the bugs jump this share of the way down */
  clock: 150,                                             /* Time Attack: seconds for the 12 waves */
  hintAt: 5, tipAt: 11,                                   /* Normal: the difference lights up, then a tip */
  bullet: 280, keySpeed: 100, keyMax: 180, keyAccel: 420, magnet: 5,
  clearSecs: 3.4, breachSecs: 4, stageSecs: 3, introSecs: 1.1,
  pts: {clear: 200, speed: 300, streak: 50, clean: 250, wrong: 100}   /* a first-shot clear is worth far more than a lucky one */
};
var W = 160, H = 240, CARD = 11, FY0 = 55, PITCH = 21, DL = 200, CY = 206, BAR = 219, X0 = 4, XW = 152, CELL = 6;
var MODES = [["normal", "Normal", "No clock. Shoot a line that works and your cannon freezes while the bugs jump closer. Hints light up if you wait."],
  ["timeattack", "Time Attack", "150 seconds for 12 waves. 3 lives: shooting a line that works, or letting a bug through, costs one. Time left is bonus."],
  ["endless", "Endless", "Waves keep coming, faster each time. 3 lives; every 4 clears give one back."]];
var BOARD = {normal: "bug.normal", timeattack: "bug.timeattack", endless: "bug.endless"};
var LANG = {py: "PYTHON", html: "HTML", css: "CSS"};
var RM = R.reduced();

var app, cv, scr, screen, g, inp, loop, live, thumb, fireBtn, SP = {};
var G = null, paused = false, state = "title", demo = null, title = {t: 0}, afterDemo = null;

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.bug = a.bug || {}; return a.bug; }
function modeOf(){ var m = (store().arcade.modes || {}).bug; return BOARD[m] ? m : "normal"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.bug = m; ICA.save(); }
function crtOn(){ var c = cfg(); return c.crt == null ? !RM : !!c.crt; }
function mugiTop(key){ return (AFX.MUGI && AFX.MUGI[key]) || 99999; }
function esc(s){ return ICA.esc ? ICA.esc(s) : String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[c]; }); }
function say(t){ if (!live) return; live.textContent = ""; setTimeout(function(){ live.textContent = t; }, 30); }

/* ---------- text: the shell's bitmap font (with the code marks _ [ ] { } | since retro.js v4), proportional, or monospace ---------- */
function gw(ch){ return ch === "\n" ? 5 : R.measure(ch, 1); }
/* code: leading spaces are drawn as faint dots, 4 px each, so indentation is easy to see (as an editor shows whitespace) */
function lead(s){ var n = 0; while (s[n] === " ") n++; return n; }
function widthOf(s, o){ if (o && o.mono) return s.length * CELL; if (o && o.code){ var n = lead(s); return n * 4 + measure(s.slice(n)); } return measure(s); }
function measure(s){ s = String(s); var w = 0; for (var i = 0; i < s.length; i++) w += gw(s[i]) + 1; return Math.max(0, w - 1); }
function wrap(s, maxW){ var words = String(s).split(/\s+/), lines = [], cur = ""; words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (cur && measure(t) > maxW){ lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); return lines; }
var TXC = {}, TXn = 0;
/* o: {mono, cols (a color per character), shadow, hl:[a, b] (drawn inverse: ink box, gold letters)} */
function textCv(s, color, o){
  o = o || {}; s = String(s);
  var key = s + "\u0001" + color + "\u0001" + (o.mono ? 1 : o.code ? 2 : 0) + (o.cols ? o.cols.join(",") : "") + "\u0001" + (o.shadow || "") + "\u0001" + (o.hl ? o.hl.join("-") : "");
  var c = TXC[key]; if (c) return c; if (TXn > 500){ TXC = {}; TXn = 0; }
  var sh = o.shadow ? 1 : 0, w = widthOf(s, o), ld = o.code ? lead(s) : 0; c = document.createElement("canvas"); c.width = Math.max(1, w + sh + 1); c.height = 10 + sh;
  var q = c.getContext("2d"), x = 0;
  for (var i = 0; i < s.length; i++){
    if (i < ld){ q.fillStyle = P.stone2; q.fillRect(x + 1, 6, 1, 1); x += 4; continue; }
    var ch = s[i], cw = gw(ch), col = o.cols ? o.cols[i] || color : color, ox = o.mono ? x + Math.floor((CELL - 1 - cw) / 2) : x, inHl = o.hl && i >= o.hl[0] && i < o.hl[1];
    if (inHl){ q.fillStyle = P.ink; q.fillRect(x - (o.mono ? 0 : 1), 0, o.mono ? CELL : cw + 2, 9); col = P.gold; }
    if (ch === "\n"){ q.fillStyle = inHl ? P.gold : P.stone; q.fillRect(ox + 2, 3, 2, 2); }
    else if (ch !== " ") q.drawImage(R.textCanvas(ch, col, 1, o.shadow), ox, 0);
    x += o.mono ? CELL : cw + 1;
  }
  TXC[key] = c; TXn++; return c;
}
function txt(s, x, y, color, o){ o = o || {}; var c = textCv(s, color, o), w = widthOf(String(s), o);
  x = Math.round(o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x); g.drawImage(c, x, Math.round(y)); return w; }
/* code colors: text in quotes is gold (an unclosed quote runs to the end of the line, as in a real editor), the rest cream */
var CCOL = {};
function codeCols(s, base){
  var k = s + "\u0001" + base; if (CCOL[k]) return CCOL[k]; var out = [], q = null;
  for (var i = 0; i < s.length; i++){ var ch = s[i];
    if (q){ out.push(P.gold); if (ch === q) q = null; }
    else if (ch === '"' || ch === "'"){ q = ch; out.push(P.gold); }
    else if (ch === "#" && /^\s*#/.test(s.slice(0, i + 1))){ out.push(P.stone3); }
    else out.push(base); }
  return (CCOL[k] = out);
}

/* ---------- sprites ---------- */
var BUG_A = ["..K.....K..", "...K...K...", "..KKKKKKK..", ".KK.KKK.KK.", "KKKKKKKKKKK", "K.KKKKKKK.K", "K.K.....K.K", "...KK.KK..."];
var BUG_B = ["..K.....K..", "K..K...K..K", "K.KKKKKKK.K", "KKK.KKK.KKK", "KKKKKKKKKKK", ".KKKKKKKKK.", "..K.....K..", ".K.......K."];
var CANNON = ["......Y......", ".....YYY.....", ".....YyY.....", ".KKKKKKKKKKK.", "KWWWWWWWWWWWK", "KWwwwwwwwwwWK", "KKKKKKKKKKKKK"];
function sprites(){
  ["sage", "gold", "stone2", "pink", "teal"].forEach(function(k){ SP["a_" + k] = R.sprite(BUG_A, {K: P[k]}); SP["b_" + k] = R.sprite(BUG_B, {K: P[k]}); });
  SP.cannon = R.sprite(CANNON, {K: P.ink, Y: P.gold, y: P.gold2, W: P.wood2, w: P.wood});
  SP.cold = R.sprite(CANNON, {K: P.ink, Y: P.stone3, y: P.stone, W: P.stone3, w: P.stone2});
  var cp = R.sprites(); SP.mugi = cp.mugi; SP.chick = cp.chick; SP.step = cp.step;
  var c = document.createElement("canvas"); c.width = W; c.height = H; var q = c.getContext("2d");
  q.fillStyle = P.night; q.fillRect(0, 0, W, H); q.fillStyle = P.dot;
  for (var y = 3; y < H; y += 9) for (var x = 3 + ((y / 9) % 2) * 5; x < W; x += 10) q.fillRect(x, y, 1, 1);
  SP.floor = c;
}

/* ---------- pools ---------- */
var PARTS = [], POPS = [];
for (var i0 = 0; i0 < 70; i0++) PARTS.push({life: 0, x: 0, y: 0, vx: 0, vy: 0, c: "#fff"});
for (var j0 = 0; j0 < 8; j0++) POPS.push({life: 0, x: 0, y: 0, t: "", c: "#fff"});
function burst(x, y, n){ if (RM) return; var cols = [P.gold, P.teal, P.sage, P.cream, P.orange];
  for (var k = 0, m = 0; k < PARTS.length && m < n; k++){ var p = PARTS[k]; if (p.life > 0) continue; m++;
    var a = Math.random() * Math.PI * 2, v = 25 + Math.random() * 55; p.life = .5 + Math.random() * .35; p.x = x + (Math.random() - .5) * 60; p.y = y; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 25; p.c = cols[k % 5]; } }
function popup(x, y, t, col){ for (var k = 0; k < POPS.length; k++){ var p = POPS[k]; if (p.life > 0) continue; p.life = 1; p.x = x; p.y = y; p.t = t; p.c = col || P.gold; return; } }

/* ---------- a game ---------- */
function newGame(mode, plan){
  var seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0, rng = R.rng(seed);
  G = {mode: mode, rng: rng, plan: plan || (mode === "endless" ? null : CORE.standard(rng, cfg().recent || [])), recent: [], n: -1, stage: 0, p: null, lines: [],
    fy: FY0, fy0: FY0, fyEnd: FY0, travel: 1, speed: 0, t: 0, sub: "stage", cx: W / 2, keyT: 0, frozen: 0, bullet: {on: false, x: 0, y: 0},
    lives: TUNE.lives, clock: TUNE.clock, score: 0, streak: 0, wrongW: 0, shots: 0, hits: 0, wrongs: 0, breaches: 0, clears: 0, log: [],
    toast: null, toastT: 0, hint: false, tip: false, beat: 0, beatN: 0, shake: 0, end: "", aim: -1, flash: -1, flashT: 0};
  nextWave();
}
function nextWave(){
  G.n++;
  if (G.mode !== "endless" && G.n >= 12) return over("ALL CLEAR!");
  if (G.mode === "timeattack" && G.clock <= 0) return over("TIME UP!");
  var p = G.plan ? G.plan[G.n] : CORE.endlessPick(G.rng, G.n, G.recent);
  G.recent.push(p.id); if (G.recent.length > 10) G.recent.shift();
  var st = CORE.stageOf(G.mode, G.n, p), newStage = st !== G.stage && (G.mode !== "endless" || G.n < 12 || G.n === 12);
  G.stage = st; G.p = p; G.wrongW = 0; G.hint = false; G.tip = false; G.toast = null; G.toastT = 0; G.bullet.on = false; G.frozen = 0; G.aim = -1; G.flash = -1;
  G.lines = p.code.map(function(t){ return {t: t, fine: false, fixed: false, bug: false}; });
  var N = p.code.length; G.fy0 = FY0 + clueH(p); G.fyEnd = DL - N * PITCH + 1; G.travel = G.fyEnd - G.fy0;
  var secs = G.mode === "endless" ? Math.max(TUNE.endlessMin, TUNE.descend.endless - TUNE.endlessFaster * G.n) : TUNE.descend[G.mode];
  G.speed = G.travel / secs; G.fy = G.fy0 - 46; G.beat = 0;
  /* the cannon starts under no bug: halfway between two columns (or at the edge for one), and the pull waits for the player */
  var zw = (XW - 8) / N; G.cx = Math.round(X0 + 4 + zw * Math.max(1, Math.floor(N / 2))); if (N % 2 === 0) G.cx = Math.round(X0 + 4 + zw * (N / 2)); G.moved = false;
  G.sub = newStage ? "stage" : "intro"; G.t = 0;
  if (newStage) say("Stage " + st + ": " + CORE.STAGES[st].name.toLowerCase() + ". " + CORE.STAGES[st].text);
  else announce();
}
function waveLabel(){ return G.mode === "endless" ? "WAVE " + (G.n + 1) : "WAVE " + G.stage + "-" + (G.n % 4 + 1); }
function announce(){
  var p = G.p;
  say(waveLabel() + ". Goal: " + p.goal + " Want: " + CORE.wantShow(p).replace(/\n/g, ", ") + ". Got: " + CORE.gotShow(p).replace(/\n/g, ", ") + ". " +
    p.code.map(function(l, i){ return "Line " + (i + 1) + ": " + l.trim(); }).join(". ") + ". Press a line number to aim, then Space to fire.");
}
function badgeX(i){ var N = G.lines.length, zw = (XW - 8) / N; return Math.round(X0 + 4 + zw * (i + .5) + sway()); }
function sway(){ return RM ? 0 : Math.round(Math.sin(G.t * 1.6) * 3); }
function rowY(i){ return Math.round(G.fy) + i * PITCH; }
function aimed(){ var best = -1, bd = 99; for (var i = 0; i < G.lines.length; i++){ if (G.lines[i].fine) continue; var d = Math.abs(badgeX(i) - G.cx); if (d < bd){ bd = d; best = i; } } return bd <= 7 ? best : -1; }
function toast(t, secs){ G.toast = t; G.toastT = secs || 2.6; say(t); }

function fire(){
  if (!G || G.sub !== "live" || G.frozen > 0 || G.bullet.on) return;
  G.bullet.on = true; G.bullet.x = Math.round(G.cx); G.bullet.y = CY - 2; R.sfx("launch");
}
function hitLine(i){
  var L = G.lines[i], p = G.p; G.shots++;
  if (i === p.bug){
    G.hits++; G.clears++; G.streak++; L.fixed = true;
    var frac = Math.max(0, 1 - (G.fy - G.fy0) / G.travel), pts = TUNE.pts.clear + Math.round(TUNE.pts.speed * frac) + TUNE.pts.streak * Math.min(5, G.streak - 1) + (G.wrongW ? 0 : TUNE.pts.clean);
    if (G.mode === "endless") pts = Math.round(pts * (1 + .05 * G.n));
    G.score += pts; R.sfx("clear"); burst(W / 2, rowY(i) + 14, 30); popup(badgeX(i), rowY(i) - 2, "+" + pts, P.gold);
    if (G.mode === "endless" && G.clears % TUNE.endlessBonus === 0 && G.lives < TUNE.maxLives){ G.lives++; popup(W - 20, 16, "+1 ♥", P.pink); }
    log(true); G.sub = "clear"; G.t = 0; G.bullet.on = false;
    toast("Line " + (i + 1) + " was the bug! " + p.why, TUNE.clearSecs);
  } else {
    G.wrongs++; G.wrongW++; G.streak = 0; L.fine = true; G.flash = i; G.flashT = 1.2; G.score = Math.max(0, G.score - TUNE.pts.wrong);
    R.sfx("wrong"); popup(badgeX(i), rowY(i) - 2, "-" + TUNE.pts.wrong, P.pink);
    G.fy = Math.min(G.fyEnd, G.fy + G.travel * TUNE.wrongDrop[G.mode]);
    if (G.mode === "normal"){ G.frozen = TUNE.freeze; toast("Line " + (i + 1) + " works! Your cannon freezes and the bugs jump closer.", 2.4); }
    else { G.lives--; if (!RM) G.shake = .25; toast("Line " + (i + 1) + " works! You lose a life.", 2.2); if (G.lives <= 0){ log(false); G.sub = "breach"; G.t = 0; G.lines[G.p.bug].bug = true; G.endAfter = true; } }
  }
}
function log(ok){ var p = G.p; G.log.push({id: p.id, goal: p.goal, l: p.l, k: p.k, ok: ok, wrong: G.wrongW, stage: G.stage, why: p.why, bad: p.code[p.bug], fix: p.fix, line: p.bug + 1}); }
function breach(){
  G.breaches++; G.lives--; G.streak = 0; G.lines[G.p.bug].bug = true; log(false); R.sfx("lose"); if (!RM) G.shake = .35;
  G.sub = "breach"; G.t = 0; G.bullet.on = false;
  toast("It got through! The bug was line " + (G.p.bug + 1) + ". " + G.p.why, TUNE.breachSecs);
  if (G.lives <= 0) G.endAfter = true;
}
function over(label){
  if (G.sub === "end") return;
  if (G.mode === "timeattack" && label === "ALL CLEAR!" && G.clock > 0){ var tb = 10 * Math.ceil(G.clock); G.score += tb; popup(W / 2, 128, "TIME +" + tb, P.teal); G.timeBonus = tb; }
  G.end = label; G.sub = "end"; G.t = 0; AFX.musicStop(); R.session.off(); R.sfx(label === "ALL CLEAR!" ? "clear" : "lose");
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time's up." : "All waves clear!");
}

/* ---------- one fixed step (1/120 s) ---------- */
function step(dt){
  if (state === "title"){ title.t += dt; return; }
  if (state === "demo"){ demoStep(dt); return; }
  if (state !== "play" || paused || !G) return;
  var k; G.t += dt; if (G.shake > 0) G.shake -= dt; if (G.toastT > 0) G.toastT -= dt; if (G.flashT > 0) G.flashT -= dt;
  particles(dt); steer(dt);
  var sub = G.sub;
  if (sub === "stage"){ if (G.t > TUNE.stageSecs){ G.sub = "intro"; G.t = 0; announce(); } return; }
  if (sub === "intro"){ G.fy = Math.min(G.fy0, G.fy0 - 46 + 46 * Math.min(1, G.t / TUNE.introSecs)); if (G.t > TUNE.introSecs){ G.fy = G.fy0; G.sub = "live"; G.t = 0; } return; }
  if (sub === "clear"){ if (G.t > TUNE.clearSecs) nextWave(); return; }
  if (sub === "breach"){ if (G.t > TUNE.breachSecs){ if (G.endAfter) over("GAME OVER"); else nextWave(); } return; }
  if (sub === "end"){ if (G.t > 1.8) results(); return; }
  /* live */
  if (G.mode === "timeattack"){ var before = Math.ceil(G.clock); G.clock -= dt; if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) R.sfx("tick"); if (G.clock <= 0){ G.clock = 0; return over("TIME UP!"); } }
  if (G.mode === "normal"){ if (!G.hint && G.t > TUNE.hintAt){ G.hint = true; R.sfx("tick"); } if (!G.tip && G.t > TUNE.tipAt && G.p.tip){ G.tip = true; } }
  if (G.frozen > 0) G.frozen -= dt;
  G.fy += G.speed * dt;
  /* the march: a low beat that speeds up in the last stretch */
  var prog = (G.fy - G.fy0) / G.travel; G.beat -= dt;
  if (prog > .5 && G.beat <= 0){ G.beat = .95 - .6 * prog; AFX.tone(R.mf([45, 43, 41, 40][G.beatN++ % 4]), 0, .09, "square", .09); }
  if (G.bullet.on){ var b = G.bullet; b.y -= TUNE.bullet * dt;
    for (k = 0; k < G.lines.length; k++){ if (G.lines[k].fine) continue; var by = rowY(k), bx = badgeX(k);
      if (b.y <= by + 8 && b.y >= by - 2 && Math.abs(b.x - bx) <= 7){ b.on = false; hitLine(k); break; } }
    if (b.y < CARD + 40) b.on = false; }
  if (G.sub === "live" && G.fy >= G.fyEnd) breach();
}
function particles(dt){
  for (var k = 0; k < PARTS.length; k++){ var p = PARTS[k]; if (p.life <= 0) continue; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 110 * dt; }
  for (k = 0; k < POPS.length; k++){ var q = POPS[k]; if (q.life <= 0) continue; q.life -= dt * .9; q.y -= 14 * dt; }
}
function steer(dt){
  var mv = (inp.right ? 1 : 0) - (inp.left ? 1 : 0), d = inp.take();
  if (G.frozen > 0) return;
  if (mv || d) G.moved = true;
  if (mv){ G.keyT += dt; G.cx += mv * Math.min(TUNE.keyMax, TUNE.keySpeed + TUNE.keyAccel * G.keyT) * dt; }
  else { G.keyT = 0; if (d) G.cx += d; else if (inp.aimX != null) G.cx += R.clamp(inp.aimX - G.cx, -4, 4);
    /* a gentle pull onto a bug that's very close, so a thumb doesn't have to be pixel-perfect */
    else if (G.moved && G.lines.length && G.sub === "live"){ for (var i = 0; i < G.lines.length; i++){ if (G.lines[i].fine) continue; var dx = badgeX(i) - G.cx; if (Math.abs(dx) <= TUNE.magnet && Math.abs(dx) > .3){ G.cx += R.clamp(dx, -30 * dt, 30 * dt); break; } } } }
  G.cx = R.clamp(G.cx, 8, W - 8);
}
/* number keys: put the cannon right under that line's bug */
function aimAt(i){ if (!G || i < 0 || i >= G.lines.length || G.frozen > 0) return; G.cx = badgeX(i); G.moved = true; R.sfx("tick"); }

/* ---------- the how-to demo (15 s): Mugi plays one wave ---------- */
var DEMO_T = 15;
function startDemo(then){
  afterDemo = then; state = "demo"; paused = false; R.play(true); R.unlock();
  var m = "normal"; G = null; newGame(m, [CORE.DEMO]); G.sub = "live"; G.fy = G.fy0 + 4; G.hint = false; G.speed = 0;
  G.cx = 18; demo = {t: 0, fired: false}; setFire(true); screen.fit(); cv.focus({preventScroll: true});
  say("How to play. 1: read the goal. WANT is what the program should show; GOT is what it shows. 2: find the line that makes GOT wrong. 3: move under that line's bug and fire. Press Space to skip.");
}
function demoStep(dt){
  var d = demo; d.t += dt; G.t += dt; particles(dt);
  if (G.toastT > 0) G.toastT -= dt;
  if (d.t > 3) G.hint = true;
  if (d.t > 5.5 && d.t < 9.6){ var tx = badgeX(1); G.cx += R.clamp(tx - G.cx, -40 * dt, 40 * dt); }
  if (d.t > 9.6 && !d.fired){ d.fired = true; G.bullet.on = true; G.bullet.x = Math.round(G.cx); G.bullet.y = CY - 2; R.sfx("launch"); }
  if (G.bullet.on){ G.bullet.y -= TUNE.bullet * dt; var by = rowY(1); if (G.bullet.y <= by + 8){ G.bullet.on = false; G.lines[1].fixed = true; R.sfx("clear"); burst(W / 2, by + 14, 30); G.toast = "Line 2 was the bug! " + CORE.DEMO.why; G.toastT = 99; } }
  if (d.t > DEMO_T) endDemo();
}
function endDemo(){ if (state !== "demo") return; cfg().seen = true; ICA.save(); demo = null; var t = afterDemo; afterDemo = null; if (t) t(); else toTitle(); }
function demoCaption(){
  var t = demo.t;
  return t < 5.5 ? ["1. READ THE CARD", "WANT: what it should show. GOT: what it shows. ▪ = new line."] :
    t < 9.6 ? ["2. FIND THE LINE", "Mgui in GOT comes from line 2. Move under its bug."] :
    t < 12.6 ? ["3. SHOOT IT!", "Hit the broken line and the bug is fixed."] :
    ["YOUR TURN!", "Shooting a line that works costs you, so read first!"];
}

/* ---------- drawing ---------- */
function draw(now){
  if (state === "title"){ drawTitle(now); return; }
  if (!G) return;
  var sx = 0, sy = 0, i;
  if (G.shake > 0 && !RM){ sx = Math.random() < .5 ? -1 : 1; sy = Math.random() < .5 ? -1 : 0; }
  g.save(); g.translate(sx, sy);
  g.drawImage(SP.floor, 0, 0);
  hud(); card(now);
  /* the line at the bottom: a dashed rule, in pink but readable by its pattern */
  var danger = G.sub === "live" && (G.fy - G.fy0) / G.travel > .7;
  g.fillStyle = danger ? P.pink : P.stone2; for (i = 2; i < W - 2; i += 6) g.fillRect(i, DL + 1, 3, 1);
  if (G.sub !== "stage") formation(now);
  aimLine(); cannon();
  if (G.bullet.on){ g.fillStyle = P.cream; g.fillRect(G.bullet.x, Math.round(G.bullet.y), 1, 5); g.fillStyle = P.gold; g.fillRect(G.bullet.x - 1, Math.round(G.bullet.y) + 1, 3, 2); }
  for (i = 0; i < PARTS.length; i++){ var p = PARTS[i]; if (p.life <= 0) continue; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
  for (i = 0; i < POPS.length; i++){ var q = POPS[i]; if (q.life <= 0) continue; txt(q.t, q.x, q.y, q.c, {align: "center", shadow: P.ink}); }
  bottomBar();
  if (G.sub === "stage") stageCard();
  else if (G.sub === "intro") big(waveLabel(), P.cream, LANG[G.p.l], 170);
  else if (G.sub === "clear") big(G.wrongW ? "BUG FIXED!" : "BUG SQUASHED!", P.gold, "", DL - 20);
  else if (G.sub === "breach") big(G.endAfter && G.lives <= 0 ? "OUT OF LIVES" : "IT GOT THROUGH", P.pink, "", DL + 4);
  else if (G.sub === "end") big(G.end, G.end === "ALL CLEAR!" ? P.gold : P.pink, "", 150);
  if (state === "demo") demoOverlay(now);
  if (paused){ g.fillStyle = "rgba(34,20,14,.85)"; g.fillRect(0, 0, W, H); }
  g.restore();
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  g.fillStyle = P.night2; g.fillRect(0, 0, W, CARD);
  txt(pad6(G.score), 4, 2, P.gold);
  if (G.mode === "timeattack"){ var s = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + s % 60, W / 2 + 4, 2, s <= 10 ? P.orange : P.cream, {align: "center"}); }
  else if (state !== "demo") txt(waveLabel(), W / 2 + 4, 2, P.cream, {align: "center"});
  var max = Math.max(TUNE.lives, G.lives);
  for (var i = 0; i < max; i++) txt("♥", W - 4 - (max - i) * 7, 2, i < G.lives ? P.pink : P.dot);
}
/* the card: GOAL, WANT and GOT (or Mugi's note), and under it the clue band when the wave has one */
function clueLines(p){ return p && p.clue ? wrap(p.clue, 146).slice(0, 2) : []; }
function clueH(p){ var n = clueLines(p).length; return n ? 3 + n * 9 : 0; }
function card(now){
  var y = CARD + 1, p = G.p, cl = clueLines(p);
  if (cl.length){ var cy = y + 38, ch = clueH(p); g.fillStyle = P.ink; g.fillRect(3, cy, W - 6, ch + 1); g.fillStyle = P.woodDk; g.fillRect(4, cy, W - 8, ch);
    cl.forEach(function(l, k){ txt(l, W / 2, cy + 2 + k * 9, P.cream, {align: "center"}); }); }
  if (G.toast && G.toastT > 0 && G.sub !== "stage"){
    g.fillStyle = P.ink; g.fillRect(3, y, W - 6, 38); g.fillStyle = P.night2; g.fillRect(4, y + 1, W - 8, 36);
    if (SP.mugi) g.drawImage(SP.mugi, 0, 0, 20, 16, 6, y + 4, 20, 16);
    var lines = wrap(G.toast, 124); if (lines.length > 4) lines = lines.slice(0, 4);
    var y0 = y + (lines.length >= 4 ? 2 : lines.length === 3 ? 5 : lines.length === 2 ? 9 : 14);
    lines.forEach(function(l, k){ txt(l, 30, y0 + k * 9 - (lines.length >= 4 ? 0 : 0), k === 0 ? P.gold : P.cream); });
    return;
  }
  g.fillStyle = P.ink; g.fillRect(3, y, W - 6, 38); g.fillStyle = P.paper; g.fillRect(4, y + 1, W - 8, 36);
  g.fillStyle = P.paper2; g.fillRect(4, y + 12, W - 8, 1);
  txt("GOAL", 7, y + 2, P.wood); txt(p.goal, 7 + measure("GOAL") + 5, y + 2, P.ink);
  var ws = CORE.wantShow(p), gs = CORE.gotShow(p), h = CORE.hints(p), lit = G.hint;
  txt("WANT", 7, y + 15, "#1f5a5c"); txt("GOT", 7, y + 26, "#a24a28");
  var vx = 7 + measure("WANT") + 6;
  txt(ws, vx, y + 15, P.ink, {hl: lit && h.a && h.a[1] > h.a[0] ? h.a : null});
  txt(gs, vx, y + 26, P.ink, {hl: lit && h.b && h.b[1] > h.b[0] ? h.b : null});
  /* something missing in one of them: a caret where it should be */
  if (lit && h.caret){ [[h.a, y + 15, ws], [h.b, y + 26, gs]].forEach(function(r){ if (r[0][1] === r[0][0]){ g.fillStyle = P.ink; var cx = vx + (r[0][0] ? measure(r[2].slice(0, r[0][0])) + 1 : -1); g.fillRect(cx, r[1] - 1, 1, 10); g.fillRect(cx - 1, r[1] + 9, 3, 1); } }); }
}
function formation(now){
  var N = G.lines.length, fr = RM ? 0 : Math.floor(G.t * 2) % 2, aim = G.sub === "live" ? aimed() : -1; G.aim = aim;
  for (var i = 0; i < N; i++){
    var L = G.lines[i], by = rowY(i), sy = by + 9, bx = badgeX(i), t = L.fixed ? G.p.fix : L.t;
    /* the strip */
    var edge = L.fixed ? P.teal : L.bug ? P.pink : i === aim ? P.gold : L.fine ? P.stone2 : P.woodDk;
    g.fillStyle = edge; g.fillRect(X0 - 1, sy - 1, XW + 2, 12);
    g.fillStyle = L.fine ? "#2a1d17" : P.night2; g.fillRect(X0, sy, XW, 10);
    if (i === aim || L.bug || L.fixed){ g.fillStyle = edge; g.fillRect(X0 - 1, sy - 1, 2, 12); g.fillRect(X0 + XW - 1, sy - 1, 2, 12); }
    if (L.fine){ g.fillStyle = P.stone2; for (var dx = X0; dx < X0 + XW; dx += 4) g.fillRect(dx, sy + 10, 2, 1); }
    txt(t, X0 + 3, sy + 1, L.fine ? P.stone3 : P.cream, {code: true, cols: L.fine ? null : codeCols(t, L.fixed ? P.sage : P.cream)});
    /* the bug that carries the line, with its number */
    if (L.fixed){ txt("✓", bx, by, P.teal, {align: "center"}); txt("FIXED", bx + 5, by, P.teal); }
    else if (L.fine){ txt("✓ works", bx - 4, by, P.stone3); if (G.flash === i && G.flashT > 0) txt("WORKS", X0 + XW - 3, sy + 1, P.cream, {align: "right", shadow: P.ink}); }
    else { var col = L.bug ? "pink" : i === aim ? "gold" : "sage";
      g.drawImage(SP[(fr ? "b_" : "a_") + col], bx - 5, by);
      txt(String(i + 1), bx + 8, by, L.bug ? P.pink : i === aim ? P.gold : P.cream);
      if (L.bug) txt("BUG", bx - 8, by, P.pink, {align: "right"}); }
  }
}
function aimLine(){
  if (!G.lines.length || (G.sub !== "live" && state !== "demo")) return;
  var a = state === "demo" ? (Math.abs(badgeX(1) - G.cx) <= 7 ? 1 : -1) : G.aim, top = a >= 0 ? rowY(a) + 9 : CARD + 40, x = Math.round(G.cx);
  g.fillStyle = a >= 0 ? "rgba(255,214,92,.55)" : "rgba(169,157,149,.22)";
  for (var y = CY - 4; y > top; y -= 4) g.fillRect(x, y, 1, 2);
}
function cannon(){ var x = Math.round(G.cx) - 6; g.drawImage(G.frozen > 0 ? SP.cold : SP.cannon, x, CY);
  if (G.frozen > 0) txt("WAIT", x + 6, CY - 10, P.cream, {align: "center", shadow: P.ink}); }
function bottomBar(){
  g.fillStyle = P.night2; g.fillRect(0, BAR, W, H - BAR); g.fillStyle = P.ink; g.fillRect(0, BAR, W, 1);
  if (state === "demo") return;
  var t1, t2 = "";
  if (G.sub === "live" && G.tip){ var lines = wrap("TIP: " + G.p.tip, 150); t1 = lines[0]; t2 = lines[1] || ""; }
  else if (G.sub === "live" && G.n === 0 && G.mode === "normal" && G.t < 8){ t1 = R.coarse() ? "Tap a line or slide to aim," : "Aim: arrows, mouse or 1-" + G.lines.length; t2 = R.coarse() ? "then press FIRE." : "Fire: Space or click."; }
  else { t1 = "STAGE " + G.stage + " · " + CORE.STAGES[G.stage].name; t2 = LANG[G.p.l] + (G.mode === "normal" && G.sub === "live" && !G.hint ? "  ·  hint soon" : ""); }
  txt(t1, W / 2, BAR + 3, G.tip && G.sub === "live" ? P.gold : P.stone3, {align: "center"}); if (t2) txt(t2, W / 2, BAR + 12, P.stone3, {align: "center"});
}
function big(t, col, sub, y){ g.fillStyle = "rgba(34,20,14,.88)"; g.fillRect(0, y - 4, W, sub ? 34 : 22); var sc = R.measure(t, 2) > W - 10 ? 1 : 2; R.text(g, t, W / 2, y, col, {align: "center", scale: sc, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 18, P.cream, {align: "center", shadow: P.ink}); }
function panelBox(x, y, w, h){ g.fillStyle = P.ink; g.fillRect(x + 2, y + 2, w, h); g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = P.paper; g.fillRect(x, y, w, h); }
function stageCard(){
  var S = CORE.STAGES[G.stage], lines = wrap(S.text, 120), h = 46 + lines.length * 9, y = 80;
  panelBox(14, y, W - 28, h);
  R.text(g, "STAGE " + G.stage, W / 2, y + 5, P.wood, {align: "center", scale: 2});
  g.fillStyle = P.ink; g.fillRect(14, y + 22, W - 28, 11); txt(S.name, W / 2, y + 24, P.gold, {align: "center"});
  lines.forEach(function(l, k){ txt(l, W / 2, y + 37 + k * 9, P.ink, {align: "center"}); });
}
function demoOverlay(now){
  var c = demoCaption(), lines = wrap(c[1], 112), y = 140, h = 18 + lines.length * 9;
  panelBox(6, y, W - 12, h);
  if (SP.mugi) g.drawImage(SP.mugi, 9, y + 3);
  txt(c[0], 33, y + 3, P.wood); lines.forEach(function(l, k){ txt(l, 33, y + 13 + k * 9, P.ink); });
  /* an arrow at what the caption is about */
  var t = demo.t; g.fillStyle = P.gold;
  if (t < 5.5) txt("▲", 140, CARD + 40, P.gold, {shadow: P.ink});
  else if (t < 9.6) txt("◀", X0 + XW - 8, rowY(1) + 10, P.gold, {shadow: P.ink});
  txt(R.coarse() ? "TAP TO SKIP" : "SPACE TO SKIP", W / 2, BAR + 7, P.stone3, {align: "center"});
  var w = Math.round((W - 8) * Math.min(1, t / DEMO_T)); g.fillStyle = P.stone2; g.fillRect(4, H - 3, W - 8, 1); g.fillStyle = P.gold; g.fillRect(4, H - 3, w, 1);
}
/* the title: the logo, a marching row of bugs, a line of code and the cannon */
function drawTitle(now){
  g.drawImage(SP.floor, 0, 0);
  var t = title.t, fr = RM ? 0 : Math.floor(t * 2) % 2;
  R.text(g, "BUG", W / 2, 16, P.sage, {align: "center", scale: 3, shadow: P.ink});
  R.text(g, "HUNT", W / 2, 44, P.gold, {align: "center", scale: 3, shadow: P.ink});
  var off = RM ? 0 : Math.round(Math.sin(t * 1.2) * 6);
  for (var i = 0; i < 5; i++) g.drawImage(SP[(fr ? "b_" : "a_") + (i === 2 ? "pink" : "sage")], 22 + i * 25 + off, 78);
  g.fillStyle = P.woodDk; g.fillRect(X0 - 1, 93, XW + 2, 12); g.fillStyle = P.night2; g.fillRect(X0, 94, XW, 10);
  var code = 'print("Helo")'; txt(code, X0 + 3, 95, P.cream, {code: true, cols: codeCols(code, P.cream)});
  txt("One line is broken.", W / 2, 112, P.cream, {align: "center"});
  txt("Find it and shoot it!", W / 2, 122, P.cream, {align: "center"});
  var cx = RM ? 82 : 82 + Math.round(Math.sin(t * .9) * 26); g.drawImage(SP.cannon, cx - 6, 176);
  if (!RM){ var by = 170 - ((t * 120) % 60); g.fillStyle = P.gold; g.fillRect(cx, Math.round(by), 1, 4); }
  if (SP.mugi) g.drawImage(SP.mugi, 8, 196);
  if (SP.chick) g.drawImage(RM || Math.floor(now / 400) % 2 ? SP.chick : (SP.step || SP.chick), W - 30, 200);
  var b = AFX.top(store(), BOARD[modeOf()]); if (b != null) txt("BEST " + AFX.num(b), W / 2, 214, P.pink, {align: "center"});
  if (RM || Math.floor(now / 600) % 2 === 0) R.text(g, "TAP TO START", W / 2, 226, P.gold, {align: "center", shadow: P.ink});
}

/* ---------- page ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3 L17 10 L5 17 Z" fill="currentColor"/></svg>';
function setFire(on){ if (fireBtn) fireBtn.hidden = !on; }
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  setFire(!b);
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); inp.left = inp.right = false; say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { inp.take(); R.session.on(); AFX.musicStart(song()); say("Playing."); cv.focus({preventScroll: true}); }
}
function howHTML(){
  return '<p class="rg-keys">' + (R.coarse() ? 'Slide your thumb in the <b>strip under the screen</b> to move the cannon, then press <b>FIRE</b>. Taps on the code do nothing, so you can’t shoot by accident.' :
    'Move the mouse or press <kbd>←</kbd> <kbd>→</kbd> to aim, or press <kbd>1</kbd>–<kbd>4</kbd> to jump under a line. Click or press <kbd>Space</kbd> to fire.') + ' <kbd>P</kbd> pauses.</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume">▶ Resume</button>' + howHTML() +
    '<p class="rg-keys">Read the card: <b>GOAL</b> says what the program is for, <b>WANT</b> is what it should show, <b>GOT</b> is what it shows. Shoot the bug on the one line that makes GOT wrong.</p>' +
    '<div class="mrow"><button class="btn" id="quit">Quit to title</button><a class="btn" href="index.html" id="back2">‹ Arcade</a></div></div>';
}
/* taps: the title screen starts; in a game only the control zone counts, and it only aims (FIRE fires). A mouse click fires. */
var nudgeAt = 0, downAt = null;
function tapAt(i){
  R.unlock();
  if (state === "title"){ start(); return; }
  if (state === "demo"){ endDemo(); return; }
  if (state !== "play" || paused || !G) return;
  if (G.sub === "stage" && G.t > .6){ G.t = TUNE.stageSecs; return; }
  if ((G.sub === "clear" || G.sub === "breach") && G.t > 1.2){ G.t = 99; return; }
  if (i.mouse || i.key){ fire(); return; }
  /* a tap on a line (its bug, number or code) moves the cannon under it; only FIRE shoots */
  if (!i.zone && G.sub === "live" && downAt){ var sp = screen.toScreen(downAt.x, downAt.y), hitL = -1;
    for (var k = 0; k < G.lines.length; k++){ var ry = rowY(k); if (sp.y >= ry - 3 && sp.y <= ry + 20) hitL = k; }
    if (hitL > -1 && !G.lines[hitL].fine){ aimAt(hitL); return; } }
  if (!i.zone && G.sub === "live" && performance.now() - nudgeAt > 4000){ nudgeAt = performance.now(); toast("Tap a line or slide below to aim, then press FIRE.", 2); }
}
function start(){
  R.unlock();
  if (!cfg().seen){ startDemo(start); return; }
  R.sfx("start"); state = "play"; paused = false; inp.active = true; var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false;
  panelPlay(); newGame(modeOf()); R.play(true); setFire(true); AFX.musicStart(song()); R.session.on(); cv.focus({preventScroll: true}); screen.fit(); sizeCrt(); window.scrollTo(0, 0);
}
function toTitle(){ state = "title"; paused = false; G = null; demo = null; AFX.musicStop(); R.play(false); setFire(false); var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; } document.getElementById("res").innerHTML = ""; document.getElementById("cab").hidden = false; document.getElementById("panel").hidden = false; panelTitle(); screen.fit(); sizeCrt(); }
function sndBtns(){
  var on = AFX.soundOn(), mu = AFX.musicOn();
  return '<button class="iconbtn" id="snd" aria-pressed="' + on + '" aria-label="Sound effects" title="Sound ' + (on ? "on" : "off") + '"><span aria-hidden="true">' + (on ? "🔊" : "🔇") + '</span></button>' +
    '<button class="iconbtn' + (mu ? "" : " off") + '" id="mus" aria-pressed="' + mu + '" aria-label="Music" title="Music ' + (mu ? "on" : "off") + '"><span aria-hidden="true">♪</span></button>';
}
function syncSnd(){ var s = document.getElementById("sndw"); if (s) s.innerHTML = sndBtns(); }
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], best = AFX.top(store(), BOARD[m]);
  document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML =
    '<div><h2 id="md-l">Mode</h2></div><div class="segs" role="group" aria-labelledby="md-l">' + MODES.map(function(x){ return '<button type="button" data-bmode="' + x[0] + '" aria-pressed="' + (x[0] === m) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="mdh" aria-live="polite">' + esc(row[2]) + '</p>' +
    '<div class="rg-best" id="best"><span>HI SCORE <b>MUGI ' + AFX.num(mugiTop(BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START ▶</button><button class="btn" id="how">How to play</button></div>' +
    '<p class="intro">Each wave is a tiny program with <b>one broken line</b>. The card says the <b>GOAL</b>, what the program should show (<b>WANT</b>) and what it really shows (<b>GOT</b>). Find the line that makes GOT wrong and <b>shoot its bug</b> before the program reaches the bottom. No coding needed: just compare carefully!</p>' +
    '<div class="rg-opts"><label><input type="checkbox" id="optcrt"' + (crtOn() ? " checked" : "") + '> Scanlines</label></div>' + howHTML();
}
function panelPlay(){
  document.getElementById("pz").hidden = false; document.getElementById("pz").innerHTML = PAUSE_SVG;
  document.getElementById("panel").innerHTML = '<p class="rg-note" id="note" aria-hidden="true"></p>';
}
function sizeCrt(){ if (scr) scr.classList.toggle("crt-on", crtOn()); }

/* ---------- results: score, accuracy, the waves, what you learned ---------- */
function results(){
  state = "res"; paused = false; AFX.musicStop(); R.session.off(); R.play(false); setFire(false);
  var mn = document.getElementById("menu"); if (mn){ mn.hidden = true; mn.innerHTML = ""; }
  var st = store(), key = BOARD[G.mode], prev = AFX.top(st, key), isBest = G.score > 0 && (prev == null || G.score > prev), first = prev == null && G.score > 0;
  var entry = G.score > 0 ? AFX.add(st, key, G.score) : null;
  cfg().recent = G.log.map(function(x){ return x.id; }).concat(cfg().recent || []).slice(0, 24);   /* the next standard game avoids these */
  ICA.save();
  var acc = G.shots ? Math.round(100 * G.hits / G.shots) : 0, waves = G.log.length;
  var grade = AFX.grade(G.clears, waves + G.wrongs, 6);
  AFX.sfx(isBest ? "best" : G.wrongs === 0 && G.breaches === 0 ? "clear" : "end");
  var mood = (isBest && !first) || grade === "S" || grade === "A" ? "yay" : grade === "B" ? "hello" : "think";
  var line = first ? "First score saved! Play again to beat it." : isBest ? "New best! You’ve got a real eye for bugs." : grade === "S" ? "Every bug on the first shot. That’s how real debugging feels!" :
    grade === "A" ? "Sharp eyes! You read the output like a pro." : grade === "B" ? "Nice hunting. The notes above explain the tricky ones." : "Good practice. Compare WANT and GOT slowly, then try again.";
  /* notes: topics you slipped on first, then the rest in the order played; one note per lesson, three at most */
  var order = [], seen = {};
  G.log.filter(function(x){ return !x.ok || x.wrong; }).concat(G.log).forEach(function(x){ if (!seen[x.k]){ seen[x.k] = 1; order.push(x.k); } });
  var byL = [], idx = {};
  order.forEach(function(k){ var L = CORE.LEARN[k]; if (idx[L.l] == null){ idx[L.l] = byL.length; byL.push({l: L.l, lt: L.lt, t: [L.t]}); } else byL[idx[L.l]].t.push(L.t); });
  var notes = byL.slice(0, 3).map(function(L){ return '<li>' + esc(L.t.join(" ")) + ' <a href="../quests/index.html#' + L.l + '">' + esc(L.lt) + '</a></li>'; }).join("");
  var rows = G.log.map(function(x){
    var res = x.ok ? '<span class="ok">' + (x.wrong ? "✓ " + (x.wrong + 1) + " shots" : "✓ 1st shot") + '</span>' : '<span class="no">✗ got through</span>';
    return '<div class="rg-rule"><span class="sw bh-lang" aria-label="' + LANG[x.l] + '">' + (x.l === "py" ? "PY" : x.l.toUpperCase()) + '</span><span>' + esc(x.goal) +
      '<span class="bh-fix"><span><b aria-hidden="true">✗</b> <s>' + codeHTML(x.bad) + '</s></span><span><b aria-hidden="true">✓</b> ' + codeHTML(x.fix) +
      (x.bad.trim() === x.fix.trim() ? ' <em>' + (x.fix.length > x.bad.length ? "→ indent this line" : "← move this line left") + '</em>' : '') + '</span></span></span>' + res + '</div>'; }).join("");
  var brow = AFX.board(st, key).slice(0, 4), base = "../";
  var board = '<div class="rg-board" aria-label="Top five"><h3>BUG HUNT · ' + esc(MODES.filter(function(m){ return m[0] === G.mode; })[0][1].toUpperCase()) + ' · TOP 5</h3>' +
    '<div class="brow mugi"><span>1</span><img src="' + base + 'shared/mascot/pixel/mugi-px-hello.webp" alt=""><span class="n">MUGI</span><span class="s">' + AFX.num(mugiTop(key)) + '</span></div>' +
    brow.map(function(e, i){ return '<div class="brow' + (e === entry ? ' you' : '') + '"><span>' + (i + 2) + '</span><span></span><span class="n">' + esc(e.n) + '</span><span class="s">' + AFX.num(e.s) + '</span></div>'; }).join("") + '</div>';
  var label = G.mode === "endless" ? "ENDLESS · " + G.clears + " BUGS" : G.mode === "timeattack" ? "TIME ATTACK" : "NORMAL";
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh"><h2 class="rt" id="rh">BUG HUNT · ' + esc(label) + '</h2>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade" aria-label="Grade ' + grade + '">' + grade + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.clears + ' of ' + waves + ' bugs fixed · accuracy ' + acc + '%' + (G.timeBonus ? '<br>time bonus +' + AFX.num(G.timeBonus) : '') + '</div></div>' +
    '<div class="rg-rules"><h3>YOUR WAVES</h3>' + rows + '</div>' +
    '<div class="rg-learn"><h3>WHAT YOU LEARNED</h3><ul>' + notes + '</ul></div>' + board +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt="Mugi"><p><b>Mugi:</b> ' + esc(line) + '</p></div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. Score " + G.score + ". You fixed " + G.clears + " of " + waves + " bugs. Accuracy " + acc + " percent.");
  var a = document.getElementById("again"); if (a) a.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
/* code on the results: leading spaces shown as dots, as in the game, so an indentation fix is visible */
function codeHTML(l){ var n = 0; while (l[n] === " ") n++; return (n ? '<i class="bh-ind" aria-label="' + n + ' spaces">' + new Array(n + 1).join("·") + '</i>' : '') + esc(l.slice(n)); }
function confirmQuit(then){
  if (state !== "play" || !G || G.sub === "end"){ then(); return; }
  setPaused(true);
  var d = document.createElement("dialog"); d.className = "rg-dlg"; d.setAttribute("aria-labelledby", "qdt");
  d.innerHTML = '<h2 id="qdt">Quit Bug Hunt?</h2><p>Your score for this game won’t be saved.</p><div class="row"><button class="btn" value="stay" autofocus>Keep playing</button><button class="btn primary" value="quit">Quit</button></div>';
  document.body.appendChild(d);
  d.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", function(){ var v = d.returnValue; d.parentNode.removeChild(d); if (v === "quit"){ AFX.musicStop(); R.session.off(); then(); } else { cv.focus({preventScroll: true}); } });
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}

function mount(){
  app = document.getElementById("app");
  app.innerHTML = '<div class="rg-bar"><a class="btn small bk" href="index.html" id="back">‹ Arcade</a><span class="gt">BUG HUNT</span>' +
    '<button class="iconbtn" id="pz" aria-label="Pause" aria-pressed="false" hidden>' + PAUSE_SVG + '</button><span id="sndw" style="display:contents">' + sndBtns() + '</span></div>' + R.session.card("../") +
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="Bug Hunt game screen. Each wave is read out: the goal, what the program should show, what it shows, and its lines. Press a line number to aim at it, Space to fire, P to pause." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<button type="button" class="bh-fire" id="fire" aria-label="Fire" hidden>FIRE</button><div class="rg-menu" id="menu" hidden></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live"); fireBtn = document.getElementById("fire");
  var cab = document.getElementById("cab");
  thumb = R.Pad(scr, cv, "Slide here to aim");
  screen = R.Screen(cv, W, H, {box: scr, thumb: 150, overlays: [scr.querySelector(".crt")], onFit: function(){ thumb.fit(); },
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});
  g = screen.ctx; sprites();
  /* the control zone: the cannon's row and the strip under the screen. The code above never takes a touch. */
  inp = R.Input(scr, screen, {zone: .83, sens: 1.1, onTap: tapAt, onKey: function(k){
    if (k === " " || k === "Spacebar" || (k === "Enter" && document.activeElement === cv)){ if (document.activeElement && document.activeElement.tagName === "BUTTON" && document.activeElement !== cv && document.activeElement !== fireBtn) return false; tapAt({key: true, tap: true}); return true; }
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); return true; }
    if (/^[1-4]$/.test(k) && state === "play" && !paused && G && G.sub === "live"){ aimAt(+k - 1); return true; }
    return false; }});
  scr.addEventListener("pointerdown", function(e){ downAt = {x: e.clientX, y: e.clientY}; });
  /* FIRE: pointerdown, so a thumb tap fires at once */
  fireBtn.addEventListener("pointerdown", function(e){ e.preventDefault(); R.unlock(); if (state === "demo"){ endDemo(); return; } if (state === "play" && !paused && G){ if ((G.sub === "clear" || G.sub === "breach") && G.t > 1.2) G.t = 99; else if (G.sub === "stage" && G.t > .6) G.t = TUNE.stageSecs; else fire(); } });
  fireBtn.addEventListener("click", function(e){ if (e.detail === 0 && state === "play" && !paused) fire(); });
  loop = R.Loop(step, function(t){ draw(t); screen.present(); if ((state === "play" || state === "demo") && G) thumb.set(G.cx / W); }); loop.start();
  panelTitle(); sizeCrt();
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ setPaused(true); loop.stop(); } else loop.start(); });
  root.addEventListener("blur", function(){ if (state === "play") setPaused(true); });
  ICA.onSheet = function(open){ if (open && state === "play") setPaused(true); };
  ICA.onSettings = function(k){ if (k === "sound" || k === "vol"){ syncSnd(); AFX.applyVolume(); if (!AFX.soundOn()) AFX.musicStop(); } };
  app.addEventListener("click", function(e){
    var t;
    if ((t = e.target.closest("[data-bmode]"))){ setMode(t.getAttribute("data-bmode")); R.sfx("tick"); panelTitle(); var nb = app.querySelector('[data-bmode="' + modeOf() + '"]'); if (nb) nb.focus(); return; }
    if (e.target.closest("#start")){ start(); return; }
    if (e.target.closest("#how")){ startDemo(toTitle); return; }
    if (e.target.closest("#again")){ start(); return; }
    if (e.target.closest("#quit")){ confirmQuit(toTitle); return; }
    if (e.target.closest("#pz")){ setPaused(!paused); return; }
    if (e.target.closest("#resume")){ setPaused(false); return; }
    if (e.target.closest("#snd")){ R.setSound(!AFX.soundOn()); syncSnd(); R.sfx("tick"); if (AFX.soundOn() && state === "play" && !paused) AFX.musicStart(song()); return; }
    if (e.target.closest("#mus")){ R.setMusic(!AFX.musicOn()); syncSnd(); if (AFX.musicOn() && state === "play" && !paused) AFX.musicStart(song()); return; }
    if ((t = e.target.closest("[data-brk]"))){ R.session.reset(); var bc = t.closest(".brk"); bc.parentNode.removeChild(bc); return; }
    if ((t = e.target.closest("#back, #back2"))){ if (state === "play" && G && G.sub !== "end"){ e.preventDefault(); confirmQuit(function(){ location.href = "index.html"; }); } }
  });
  app.addEventListener("change", function(e){ if (e.target.id === "optcrt"){ cfg().crt = e.target.checked; ICA.save(); sizeCrt(); } });
}

/* the music (owner, 11 Dec 2026): her mix "mix-amber" from shared/chipmusic-styles.js; the game's own tune "swarm" if that file is missing */
function song(){ var CM = root.ChipMusic; return CM && CM.has && CM.has("mix-amber") ? "mix-amber" : "swarm"; }
/* the game's own tune: E minor, 150 bpm, a marching bass under a bright lead (original, made with ChipMusic) */
if (root.ChipMusic && root.ChipMusic.add) root.ChipMusic.add("swarm", {bpm: 150, prog: ["Em", "C", "D", "B", "Em", "C", "Am", "B"],
  lead: [[76,1],[0,1],[79,1],[76,1],[83,2],[81,1],[79,1], [76,1],[72,1],[76,1],[79,1],[84,2],[79,2], [74,1],[0,1],[78,1],[81,1],[86,2],[81,2], [78,2],[75,2],[71,4],
         [76,1],[79,1],[83,1],[88,1],[86,1],[83,1],[79,2], [84,1],[79,1],[76,1],[72,1],[76,2],[79,2], [81,1],[84,1],[88,1],[84,1],[81,2],[76,2], [78,2],[83,2],[87,4]],
  bass: [[0,0],[2,12],[4,0],[6,12],[8,0],[10,12],[12,0],[14,7]], k: [0,8,10], s: [4,12]});

root.BugHunt = {mount: mount, CORE: CORE, TUNE: TUNE,
  /* for tests (tools/check_bughunt.py) */
  _g: function(){ return G; }, _state: function(){ return state; }, _tap: function(){ tapAt({key: true, tap: true}); }, _fire: fire, _aim: aimAt,
  _badge: function(i){ return badgeX(i); }, _row: function(i){ return rowY(i); }, _wrap: wrap, _demo: function(){ return demo; }, _start: start, _skipDemo: endDemo,
  _new: function(mode){ cfg().seen = true; setMode(mode); start(); },
  /* runs the game without drawing, as fast as it goes, with bot(G, dt) called every step */
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && (state === "play" || state === "demo"); k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

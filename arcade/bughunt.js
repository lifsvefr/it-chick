/* IT CHICK Academy · Bug Hunt (Arcade, retro games). A debugging game in a vegetable garden (the owner's "garden" look, Dec 2026).
   Each wave is a tiny program (2–4 lines) with ONE broken line. The card at the top says the GOAL in plain words, what
   the program should show (WANT) and what it really shows (GOT). Each line is a wooden sign over its own garden bed; the
   beds stay put, and on each one a numbered bug crawls from left to right, eating the crops it passes, toward a little
   flag at the end of its bed. The IT Chick walks along the path (tap a line, slide, or press 1–4) to just under the bug of
   the broken line, then PECK: she hops up and pecks it. Pecking a line that works costs points (and an egg in Time Attack and Endless); if the real bug reaches the
   flag, it escapes into the garden and you lose an egg.
   The Python is the Python of Making with Code, Unit 8 (data/t2u8.js): print, variables, numbers, text, f-strings, lists,
   if/elif, for and range(), while, functions with return, dictionaries, and the errors those lessons name
   (SyntaxError, NameError, IndentationError, TypeError, KeyError). The HTML and CSS lines come from Units 2 and 3.
   Every Python puzzle is run by tools/check_bughunt.py: the broken program must print GOT (and raise the error it names),
   and the program with the fix must print WANT.
   A standard game is 3 stages of 4 waves (about 2–3 minutes):
     Stage 1 spot the difference (a typo, a wrong number, a missing quote or bracket), Stage 2 logic (a wrong operator or
     name, off by one), Stage 3 tricky (indentation, = and ==, loops that stop one early, return).
   Modes (arcade.modes.bug): Normal (default: no clock; pecking a line that works leaves the chick dizzy and the bugs jump ahead; hints),
   Time Attack (150 seconds; a line that works costs an egg when pecked), Endless (waves keep coming, faster; pecking a line that works costs an egg;
   every 4 clears give an egg back). Boards: arcade.boards["bug.<mode>"]. Tuning: TUNE below. */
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
      want:["Cats", "Dogs"], got:[], err:"SyntaxError", eline:1, clue:"Every opening bracket ( needs a closing bracket ).", why:"The opening bracket ( is never closed. Add a ) at the end.", tip:"Count the brackets on each line.", k:"quotes"},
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
      want:["Ready?", "Yes"], got:[], err:"SyntaxError", eline:2, clue:"Each opening bracket ( needs exactly one closing bracket ).", why:"There’s one closing bracket ) too many at the end.", tip:"Count the brackets on each line.", k:"quotes"},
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
    {id:"coat", s:1, l:"py", goal:"Say: Bring a coat.", code:['print("Cold today!")', 'print("Bring a caot")'], bug:1, fix:'print("Bring a coat")',
      want:["Cold today!", "Bring a coat"], got:["Cold today!", "Bring a caot"], why:"\"caot\" has two letters swapped. It's coat.", tip:"Read the last word of GOT slowly.", k:"exact"},
    {id:"year", s:1, l:"py", goal:"Print the year 2026.", code:['print("Year:")', 'print(2062)'], bug:1, fix:'print(2026)',
      want:["Year:", "2026"], got:["Year:", "2062"], why:"2062 has two numbers swapped. The goal is 2026.", tip:"Compare the number with the GOAL.", k:"exact"},
    {id:"updown", s:1, l:"py", goal:"Say Up, then Down.", code:['print("Up")', 'print "Down")'], bug:1, fix:'print("Down")',
      want:["Up", "Down"], got:[], err:"SyntaxError", eline:2, clue:"print needs an opening bracket ( right after it.", why:"The opening bracket ( is missing after print.", tip:"Both lines should look the same.", k:"quotes"},
    {id:"capname", s:1, l:"py", goal:"Print the pet: dog", code:['pet = "dog"', 'print(Pet)'], bug:1, fix:'print(pet)', lock:[0],
      want:["dog"], got:[], err:"NameError", eline:2, clue:"For Python, pet and Pet are two different names.", why:"Pet has a capital P, but the name on line 1 is pet.", tip:"Compare the names on both lines.", k:"names"},
    {id:"lessthan", s:1, l:"html", goal:"Show Menu, then Soup.", code:['<h1>Menu</h1>', 'p>Soup</p>'], bug:1, fix:'<p>Soup</p>',
      ws:"Menu, then Soup", gs:"Menu, then p>Soup", hw:"Soup", hg:"p>Soup", why:"The tag is missing its <. Write <p>.", tip:"Compare the start of both lines.", k:"html"},
    {id:"il", s:1, l:"html", goal:"List Milk and Eggs.", code:['<ul>', '  <li>Milk</li>', '  <li>Eggs</il>', '</ul>'], bug:2, fix:'  <li>Eggs</li>',
      ws:"li opens, li closes", gs:"li opens, il closes", hw:"li closes", hg:"il closes", why:"\"il\" has two letters swapped. The tag closes with </li>.", tip:"Compare the two list lines.", k:"html"},
    {id:"twoh", s:1, l:"html", goal:"Show two small headings.", code:['<h2>Pets</h2>', '<h2>Food</2h>'], bug:1, fix:'<h2>Food</h2>',
      ws:"h2 opens, h2 closes", gs:"h2 opens, 2h closes", hw:"h2 closes", hg:"2h closes", why:"\"2h\" is swapped. The tag closes with </h2>.", tip:"Compare the ends of both lines.", k:"html"},
    {id:"nogt", s:1, l:"html", goal:"Show Lunch, then Rice.", code:['<h1>Lunch</h1>', '<p Rice</p>'], bug:1, fix:'<p>Rice</p>',
      ws:"Lunch, then Rice", gs:"only Lunch", hw:"Rice", hg:"only", clue:"Every tag starts with < and ends with >.", why:"<p needs a > to end the tag. Without it, Rice is lost.", tip:"Count the < and > marks.", k:"html"},
    {id:"gren", s:1, l:"css", goal:"Make the text green.", code:['p {', '  color: gren;', '}'], bug:1, fix:'  color: green;',
      ws:"green text", gs:"black text", hw:"green", hg:"black", why:"\"gren\" is missing an e. Write green.", tip:"Read the color name carefully.", k:"css"},
    {id:"yelow", s:1, l:"css", goal:"Make the page yellow.", code:['body {', '  background: yelow;', '}'], bug:1, fix:'  background: yellow;',
      ws:"a yellow page", gs:"a white page", hw:"yellow", hg:"white", why:"\"yelow\" is missing an l. Write yellow.", tip:"Spell each word out loud.", k:"css"},
    {id:"colr", s:1, l:"css", goal:"Make the heading navy.", code:['h1 {', '  colr: navy;', '}'], bug:1, fix:'  color: navy;',
      ws:"a navy heading", gs:"a black heading", hw:"navy", hg:"black", why:"\"colr\" is missing an o. Write color.", tip:"Read the word before the colon.", k:"css"},
    {id:"sise", s:1, l:"css", goal:"Make the text 30px.", code:['p {', '  font-sise: 30px;', '}'], bug:1, fix:'  font-size: 30px;',
      ws:"30px text", gs:"normal-size text", hw:"30px", hg:"normal-size", why:"\"font-sise\" has an s where the z goes: font-size.", tip:"Spell each word out loud.", k:"css"},

    {id:"listclose", s:1, l:"py", goal:"Print the list 1, 2, 3.", code:['nums = [1, 2, 3', 'print(nums)'], bug:0, fix:'nums = [1, 2, 3]',
      want:["[1, 2, 3]"], got:[], err:"SyntaxError", eline:1, clue:"Every opening bracket [ needs a closing bracket ].", why:"The list opens with [ but never closes. Add a ] at the end.", tip:"Count the brackets on each line.", k:"quotes"},
    {id:"fcurly", s:1, l:"py", goal:"Say Hi to Zoe.", code:['name = "Zoe"', 'print(f"Hi {name")'], bug:1, fix:'print(f"Hi {name}")', lock:[0],
      want:["Hi Zoe"], got:[], err:"SyntaxError", eline:2, clue:"In an f-string, every { needs a closing }.", why:"{name needs a closing }. Write {name}.", tip:"Count the curly brackets.", k:"text"},
    {id:"dictcolon", s:1, l:"py", goal:"Print Ali's age: 7", code:['ages = {"Ali" 7}', 'print(ages["Ali"])'], bug:0, fix:'ages = {"Ali": 7}',
      want:["7"], got:[], err:"SyntaxError", eline:1, clue:"A colon : goes between a key and its value.", why:"A colon must go between \"Ali\" and 7.", tip:"Compare the line with the clue.", k:"dict"},
    {id:"listcall", s:1, l:"py", goal:"Print the first day: Sat", code:['days = ["Sat", "Sun"]', 'print(days(0))'], bug:1, fix:'print(days[0])',
      want:["Sat"], got:[], err:"TypeError", eline:2, clue:"To get a list item, use square brackets: days[0].", why:"Round brackets run a function. A list item needs [ ].", tip:"Look at the brackets around the 0.", k:"lists"},
    {id:"pare", s:1, l:"py", goal:"Print the fruit: pear", code:['fruit = ["fig", "pare"]', 'print(fruit[1])'], bug:0, fix:'fruit = ["fig", "pear"]',
      want:["pear"], got:["pare"], why:"\"pare\" has two letters swapped. It's pear.", tip:"Read the word in GOT slowly.", k:"exact"},
    {id:"eggs", s:1, l:"py", goal:"Print: 12 eggs", code:['n = 21', 'print(f"{n} eggs")'], bug:0, fix:'n = 12',
      want:["12 eggs"], got:["21 eggs"], why:"21 has its two numbers swapped. The goal is 12.", tip:"Compare the number with the GOAL.", k:"exact"},
    {id:"rang", s:1, l:"py", goal:"Say Hop three times.", code:['for n in rang(3):', '    print("Hop")'], bug:0, fix:'for n in range(3):',
      want:["Hop", "Hop", "Hop"], got:[], err:"NameError", eline:1, clue:"Python's command for counting is range().", why:"Python has no command called rang. It's range.", tip:"Spell each word out loud.", k:"names"},
    {id:"hexsix", s:1, l:"css", goal:"Color the text #ff8800.", code:['p {', '  color: #ff880;', '}'], bug:1, fix:'  color: #ff8800;',
      ws:"orange text", gs:"black text", hw:"orange", hg:"black", clue:"A hex color has 6 characters after the #.", why:"#ff880 has only 5 characters. Write #ff8800.", tip:"Count what comes after the #.", k:"css"},
    {id:"paddng", s:1, l:"css", goal:"Add 20px padding.", code:['.box {', '  paddng: 20px;', '}'], bug:1, fix:'  padding: 20px;',
      ws:"space inside the box", gs:"no space inside", hw:"space inside", hg:"no space", why:"\"paddng\" is missing an i. Write padding.", tip:"Spell each word out loud.", k:"css"},
    {id:"xp", s:1, l:"css", goal:"Add a 10px margin.", code:['.box {', '  margin: 10xp;', '}'], bug:1, fix:'  margin: 10px;',
      ws:"10px of space around", gs:"no space around", hw:"10px", hg:"no space", why:"\"xp\" has two letters swapped. The unit is px.", tip:"Look at the unit after 10.", k:"css"},
    {id:"widht", s:1, l:"css", goal:"A box 50% wide.", code:['.box {', '  widht: 50%;', '}'], bug:1, fix:'  width: 50%;',
      ws:"a half-width box", gs:"a full-width box", hw:"half-width", hg:"full-width", why:"\"widht\" has two letters swapped. Write width.", tip:"Read the word before the colon.", k:"css"},
    {id:"lo", s:1, l:"html", goal:"A numbered list: Tea", code:['<ol>', '  <li>Tea</li>', '</lo>', '<p>Bye</p>'], bug:2, fix:'</ol>',
      ws:"Bye under the list", gs:"Bye inside the list", hw:"under", hg:"inside", why:"\"lo\" has two letters swapped. The list closes with </ol>.", tip:"Compare the first and third lines.", k:"html"},
    {id:"strnog", s:1, l:"html", goal:"Make only Hot! bold.", code:['<strong>Hot!</strnog>', '<p>Sale</p>'], bug:0, fix:'<strong>Hot!</strong>',
      ws:"only Hot! is bold", gs:"Sale is bold too", hw:"only Hot!", hg:"Sale", why:"\"strnog\" is a typo. The tag closes with </strong>.", tip:"Compare the two tag names.", k:"html"},
    {id:"emme", s:1, l:"html", goal:"Make only love slanted.", code:['<p>I <em>love</me>', 'it!</p>'], bug:0, fix:'<p>I <em>love</em>',
      ws:"only love is slanted", gs:"love it! is slanted", hw:"only love", hg:"it!", why:"\"me\" is swapped. The tag closes with </em>.", tip:"Compare the two tag names.", k:"html"},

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
    {id:"cookies", s:2, l:"py", goal:"5 cookies, eat 2: 3 left.", code:['cookies = 5', 'eaten = 2', 'print(eaten - cookies)'], bug:2, fix:'print(cookies - eaten)', lock:[0, 1],
      want:["3"], got:["-3"], why:"2 - 5 is -3. Take the eaten ones away from cookies.", tip:"Which number comes first in a take-away?", k:"math"},
    {id:"pass", s:2, l:"py", goal:"Say pass for 50 or more.", code:['score = 50', 'if score > 50:', '    print("pass")'], bug:1, fix:'if score >= 50:', lock:[0],
      want:["pass"], got:[], clue:"> means more than. >= means more than or the same.", why:"50 isn't more than 50. Use >= to include 50.", tip:"Is 50 more than 50?", k:"ifs"},
    {id:"quotename", s:2, l:"py", goal:"Say Hi to Sam.", code:['name = "Sam"', 'print("Hi", "name")'], bug:1, fix:'print("Hi", name)', lock:[0],
      want:["Hi Sam"], got:["Hi name"], clue:"In quotes, name is just the word name.", why:"\"name\" in quotes is text. Drop the quotes to print what name stores.", tip:"Where does the word name come from?", k:"names"},
    {id:"addfn", s:2, l:"py", goal:"Add 2 and 5 with add().", code:['def add(a, b):', '    return a - b', 'print(add(2, 5))'], bug:1, fix:'    return a + b', lock:[2],
      want:["7"], got:["-3"], why:"- takes away. The function should add, so use +.", tip:"Which sign does add() use?", k:"func"},
    {id:"aclose", s:2, l:"html", goal:"Link Home to a.html.", code:['<a href="a.html">', 'Home</b>', '<p>Bye</p>'], bug:1, fix:'Home</a>',
      ws:"only Home is a link", gs:"Bye is a link too", hw:"only Home", hg:"Bye", clue:"A tag closes with the same name it opened with.", why:"The link opened with <a>, so it must close with </a>.", tip:"Which tag opened the link?", k:"html"},
    {id:"olul", s:2, l:"html", goal:"A list with dots: Tea", code:['<ul>', '  <li>Tea</li>', '</ol>'], bug:2, fix:'</ul>',
      ws:"ul opens, ul closes", gs:"ul opens, ol closes", hw:"ul closes", hg:"ol closes", clue:"ul is a list with dots. ol is a numbered list.", why:"The list opened with <ul>, so it closes with </ul>.", tip:"Which list opened first?", k:"html"},
    {id:"ib", s:2, l:"html", goal:"Make only Wow slanted.", code:['<i>Wow</b>', '<p>Calm text</p>'], bug:0, fix:'<i>Wow</i>',
      ws:"only Wow is slanted", gs:"all is slanted", hw:"only Wow", hg:"all", clue:"<i> makes text slanted. It closes with </i>.", why:"</b> can't close <i>, so the slant never stops.", tip:"Does the closing tag match?", k:"html"},
    {id:"h2p", s:2, l:"html", goal:"A small heading: Fruit", code:['<h2>Fruit</p>', '<p>Apples</p>'], bug:0, fix:'<h2>Fruit</h2>',
      ws:"Fruit is a heading", gs:"Apples is a heading too", hw:"Fruit", hg:"Apples", clue:"A heading that never closes swallows the next lines.", why:"<h2> must close with </h2>. </p> can't end it.", tip:"Which tag opened first?", k:"html"},
    {id:"bgtext", s:2, l:"css", goal:"Make the page yellow.", code:['body {', '  color: yellow;', '}'], bug:1, fix:'  background: yellow;',
      ws:"a yellow page", gs:"yellow text", hw:"page", hg:"text", clue:"color is for text. background is behind it.", why:"color paints the letters. The page needs background.", tip:"Text or page?", k:"css"},
    {id:"nounit", s:2, l:"css", goal:"A box 200px wide.", code:['.box {', '  width: 200;', '}'], bug:1, fix:'  width: 200px;',
      ws:"a 200px-wide box", gs:"a full-width box", hw:"200px-wide", hg:"full-width", clue:"A size in CSS needs a unit, like px.", why:"200 alone means nothing to CSS. Write 200px.", tip:"200 what?", k:"css"},
    {id:"fontcolor", s:2, l:"css", goal:"Make the text 18px.", code:['p {', '  font-color: 18px;', '}'], bug:1, fix:'  font-size: 18px;',
      ws:"18px text", gs:"normal-size text", hw:"18px", hg:"normal-size", clue:"font-size sets how big the text is.", why:"There's no font-color. The size of text is font-size.", tip:"Is 18px a color or a size?", k:"css"},
    {id:"textprop", s:2, l:"css", goal:"Make the text teal.", code:['p {', '  text: teal;', '}'], bug:1, fix:'  color: teal;',
      ws:"teal text", gs:"black text", hw:"teal", hg:"black", clue:"In CSS, the color of text is set with color.", why:"CSS has no text property. Use color.", tip:"Compare the word with the clue.", k:"css"},

    {id:"lastpet", s:2, l:"py", goal:"Print the last pet.", code:['p = ["cat", "dog", "ox"]', 'print(p[0])'], bug:1, fix:'print(p[-1])',
      want:["ox"], got:["cat"], clue:"p[-1] is the last item of a list.", why:"p[0] is the first item. The last one is p[-1].", tip:"Which end of the list does 0 count from?", k:"lists"},
    {id:"title", s:2, l:"py", goal:"Print the name: Ana", code:['n = "ana"', 'print(n.upper())'], bug:1, fix:'print(n.title())',
      want:["Ana"], got:["ANA"], clue:".upper() makes all capitals. .title() makes one.", why:".upper() made every letter a capital. Use .title().", tip:"How many capitals does the GOAL have?", k:"text"},
    {id:"fdog", s:2, l:"py", goal:"Print the dog's name.", code:['cat = "Tom"', 'dog = "Rex"', 'print(f"Dog: {cat}")'], bug:2, fix:'print(f"Dog: {dog}")', lock:[0, 1],
      want:["Dog: Rex"], got:["Dog: Tom"], clue:"The cat is Tom. The dog is Rex.", why:"{cat} fills in the cat's name. Use {dog}.", tip:"Where does Tom come from?", k:"text"},
    {id:"noteq", s:2, l:"py", goal:"Say four if n is 4.", code:['n = 4', 'if n != 4:', '    print("four")'], bug:1, fix:'if n == 4:', lock:[0],
      want:["four"], got:[], clue:"!= means not equal. == means equal.", why:"!= asks if n is NOT 4. To check that it is 4, use ==.", tip:"Is 4 not equal to 4?", k:"ifs"},
    {id:"pie", s:2, l:"py", goal:"Print the pie price: 5", code:['p = {"tea": 2, "pie": 5}', 'print(p["tea"])'], bug:1, fix:'print(p["pie"])', lock:[0],
      want:["5"], got:["2"], clue:"A tea costs 2. A pie costs 5.", why:"p[\"tea\"] looks up the tea. The pie's key is \"pie\".", tip:"Which key does line 2 look up?", k:"dict"},
    {id:"avg", s:2, l:"py", goal:"Average 4 and 6: 5.0", code:['a = 4', 'b = 6', 'print(a + b / 2)'], bug:2, fix:'print((a + b) / 2)', lock:[0, 1],
      want:["5.0"], got:["7.0"], clue:"Python divides before it adds. Brackets go first.", why:"b / 2 runs first. Put brackets around a + b.", tip:"Which part does Python work out first?", k:"math"},
    {id:"biggest", s:2, l:"py", goal:"Print the biggest: 9", code:['nums = [4, 9, 2]', 'print(min(nums))'], bug:1, fix:'print(max(nums))',
      want:["9"], got:["2"], clue:"max() gives the biggest. min() gives the smallest.", why:"min() picks the smallest. For the biggest, use max().", tip:"Smallest or biggest?", k:"lists"},
    {id:"padmargin", s:2, l:"css", goal:"20px of space inside.", code:['.box {', '  space: 20px;', '}'], bug:1, fix:'  padding: 20px;',
      ws:"space inside the box", gs:"space outside the box", hw:"inside", hg:"outside", clue:"padding is space inside a box. margin is outside.", why:"CSS has no space property. Space inside is padding.", tip:"Inside or outside?", k:"css"},
    {id:"pct", s:2, l:"css", goal:"A box, half the page.", code:['.box {', '  width: half;', '}'], bug:1, fix:'  width: 50%;',
      ws:"half the page wide", gs:"a full-width box", hw:"half", hg:"full-width", clue:"CSS sizes are numbers with a unit, like 50% or 20px.", why:"CSS doesn't know the word half. Half the page is 50%.", tip:"How do you write half as a number?", k:"css"},
    {id:"textcolor", s:2, l:"css", goal:"White text, blue page.", code:['body {', '  background: blue;', '  text-color: white;', '}'], bug:2, fix:'  color: white;',
      ws:"white text, blue page", gs:"black text, blue page", hw:"white text", hg:"black text", clue:"color is for text. background is behind it.", why:"CSS has no text-color. The text's color is set with color.", tip:"Compare the words with the clue.", k:"css"},
    {id:"rem", s:2, l:"css", goal:"Make the text 2rem.", code:['p {', '  font-size: 2x;', '}'], bug:1, fix:'  font-size: 2rem;',
      ws:"text twice as big", gs:"normal-size text", hw:"twice", hg:"normal-size", clue:"1rem is the normal text size. 2rem is twice that.", why:"CSS has no unit x. Twice the normal size is 2rem.", tip:"2 what?", k:"css"},
    {id:"ulli", s:2, l:"html", goal:"A list, then End below it.", code:['<ul>', '  <li>Red</li>', '</li>', '<p>End</p>'], bug:2, fix:'</ul>',
      ws:"End under the list", gs:"End inside the list", hw:"under", hg:"inside", clue:"The tag that opened the list must close it.", why:"</li> was already closed. The list needs </ul>.", tip:"Which tag is still open?", k:"html"},
    {id:"strongem", s:2, l:"html", goal:"Make only Wow! bold.", code:['<strong>Wow!</em>', '<p>Sale</p>'], bug:0, fix:'<strong>Wow!</strong>',
      ws:"only Wow! is bold", gs:"Sale is bold too", hw:"only Wow!", hg:"Sale", clue:"<strong> makes text bold. It closes with </strong>.", why:"</em> can't close <strong>, so the bold never stops.", tip:"Does the closing tag match?", k:"html"},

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
      ws:"Tea and Cake", gs:"an empty page", hw:"Tea and Cake", hg:"empty", clue:"A hidden note starts with <!-- and ends with -->", why:"A comment ends with -->. Without it, the rest is hidden.", tip:"Where does the comment end?", k:"html"},
    {id:"plusspace", s:3, l:"py", goal:"Print: Hi Leo", code:['name = "Leo"', 'print("Hi" + name)'], bug:1, fix:'print("Hi " + name)', lock:[0],
      want:["Hi Leo"], got:["HiLeo"], clue:"+ joins text with no space between.", why:"+ adds no space. Put one inside the quotes: \"Hi \".", tip:"What's between Hi and Leo in GOT?", k:"text"},
    {id:"defcolon", s:3, l:"py", goal:"Make hi() say Hi.", code:['def hi()', '    print("Hi")', 'hi()'], bug:0, fix:'def hi():',
      want:["Hi"], got:[], err:"SyntaxError", eline:1, clue:"A def line ends with a colon :", why:"A def line must end with a colon :", tip:"Look at the end of each line.", k:"indent"},
    {id:"evens", s:3, l:"py", goal:"Print 2, 4, 6.", code:['for n in range(1, 5):', '    print(n * 2)'], bug:0, fix:'for n in range(1, 4):',
      want:["2", "4", "6"], got:["2", "4", "6", "8"], clue:"range(1, 5) gives 1, 2, 3, 4: it stops before 5.", why:"range(1, 5) runs once too many. Use range(1, 4).", tip:"Where does range stop?", k:"range"},
    {id:"printloop", s:3, l:"py", goal:"Add 1, 2, 3; print 6 once.", code:['total = 0', 'for n in [1, 2, 3]:', '    total = total + n', '    print(total)'], bug:3, fix:'print(total)', lock:[1],
      want:["6"], got:["1", "3", "6"], clue:"Indented lines run on every turn of the loop.", why:"print(total) is indented, so it runs every turn. Move it left.", tip:"Which lines are inside the loop?", k:"indent"},
    {id:"comment2", s:3, l:"html", goal:"Show Hi and Bye.", code:['<p>Hi</p>', '<!-- note --', '<p>Bye</p>'], bug:1, fix:'<!-- note -->',
      ws:"Hi and Bye", gs:"only Hi", hw:"Bye", hg:"only", clue:"A hidden note starts with <!-- and ends with -->", why:"The comment ends with --, not -->. So it hides Bye too.", tip:"Look at the end of the comment.", k:"html"},
    {id:"spacetag", s:3, l:"html", goal:"Show Hi in a paragraph.", code:['<h1>Menu</h1>', '< p>Hi</p>'], bug:1, fix:'<p>Hi</p>',
      ws:"Hi", gs:"< p>Hi", hw:"Hi", hg:"< p>", clue:"No space is allowed right after <.", why:"The space after < stops it being a tag. Write <p>.", tip:"Look closely after each <.", k:"html"},
    {id:"closespace", s:3, l:"html", goal:"Make only Note: slanted.", code:['<i>Note:</ i>', '<p>Read me</p>'], bug:0, fix:'<i>Note:</i>',
      ws:"only Note: is slanted", gs:"all is slanted", hw:"only Note:", hg:"all", clue:"No spaces inside a closing tag: </i>.", why:"</ i> has a space, so it doesn't close <i>. Write </i>.", tip:"Look closely at the closing tag.", k:"html"},
    {id:"closeorder", s:3, l:"html", goal:"Make only Hi bold.", code:['<p>Say:', '<b>Hi</p></b>'], bug:1, fix:'<b>Hi</b></p>',
      ws:"b closes, then p", gs:"p closes before b", hw:"b closes", hg:"p closes", clue:"The last tag opened is the first to close.", why:"<b> opened last, so </b> must come before </p>.", tip:"Which tag opened last?", k:"html"},
    {id:"nodot", s:3, l:"css", goal:"Make class=\"note\" blue.", code:['note {', '  color: blue;', '}'], bug:0, fix:'.note {',
      ws:"a blue note", gs:"a black note", hw:"blue", hg:"black", clue:"A class selector starts with a dot: .name", why:"Without the dot, note looks for a <note> tag. Write .note.", tip:"Compare the selector with the clue.", k:"css"},
    {id:"semi2", s:3, l:"css", goal:"Make the text green.", code:['p {', '  color; green;', '}'], bug:1, fix:'  color: green;',
      ws:"green text", gs:"black text", hw:"green", hg:"black", clue:"A colon : goes after the property, and a ; at the end.", why:"After color comes a colon :, not a ;.", tip:"Look at the mark after color.", k:"css"},
    {id:"fontspace", s:3, l:"css", goal:"Make the text 24px.", code:['p {', '  font size: 24px;', '}'], bug:1, fix:'  font-size: 24px;',
      ws:"24px text", gs:"normal-size text", hw:"24px", hg:"normal-size", clue:"CSS words are joined with a dash, not a space.", why:"font size has a space. The property is font-size.", tip:"Look between font and size.", k:"css"},
    {id:"endcolon", s:3, l:"css", goal:"Make the heading 32px.", code:['h1 {', '  font-size: 32px:', '}'], bug:1, fix:'  font-size: 32px;',
      ws:"a 32px heading", gs:"a normal heading", hw:"32px", hg:"normal", clue:"Every CSS line inside { } ends with ;", why:"The line ends with a colon : but it needs a ;.", tip:"Look at the very end of the line.", k:"css"},
    {id:"whilecolon", s:3, l:"py", goal:"Count up to 2 with while.", code:['n = 0', 'while n < 2', '    n = n + 1', 'print(n)'], bug:1, fix:'while n < 2:',
      want:["2"], got:[], err:"SyntaxError", eline:2, clue:"A while line ends with a colon :", why:"A while line must end with a colon :", tip:"Look at the end of each line.", k:"indent"},
    {id:"loopnames", s:3, l:"py", goal:"Print each name.", code:['names = ["Al", "Bo"]', 'for n in names:', '    print(names)'], bug:2, fix:'    print(n)',
      want:["Al", "Bo"], got:["['Al', 'Bo']", "['Al', 'Bo']"], ws:"Al, then Bo", gs:"the whole list, twice", hw:"Al", hg:"whole list",
      clue:"In the loop, n holds one name at a time.", why:"print(names) prints the whole list each time. Print n.", tip:"Which name holds one item?", k:"loops"},
    {id:"strloop", s:3, l:"py", goal:"Print h, then i.", code:['for c in "hi":', 'print(c)'], bug:1, fix:'    print(c)',
      want:["h", "i"], got:[], err:"IndentationError", eline:2, clue:"The line inside a for loop needs 4 spaces.", why:"print(c) is inside the loop, so it needs 4 spaces in front.", tip:"Lines inside a loop move right.", k:"indent"},
    {id:"fspace", s:3, l:"py", goal:"Print: 3 cats", code:['n = 3', 'print(f"{n}cats")'], bug:1, fix:'print(f"{n} cats")', lock:[0],
      want:["3 cats"], got:["3cats"], clue:"An f-string prints spaces exactly as you type them.", why:"There's no space between {n} and cats. Add one.", tip:"What's between 3 and cats in GOT?", k:"text"},
    {id:"retindent", s:3, l:"py", goal:"Square 3 and print 9.", code:['def sq(n):', 'return n * n', 'print(sq(3))'], bug:1, fix:'    return n * n',
      want:["9"], got:[], err:"IndentationError", eline:2, clue:"Lines inside a def need 4 spaces in front.", why:"return is inside the function, so it needs 4 spaces.", tip:"Lines inside a def move right.", k:"indent"},
    {id:"strip", s:3, l:"py", goal:"Say OK, spaces or not.", code:['ans = " yes"', 'if ans == "yes":', '    print("OK")'], bug:1, fix:'if ans.strip() == "yes":', lock:[0],
      want:["OK"], got:[], clue:"The answer is \" yes\". .strip() cuts spaces at the ends.", why:"\" yes\" starts with a space, so it isn't \"yes\". Use .strip().", tip:"Is \" yes\" the same as \"yes\"?", k:"text"},
    {id:"keyspace", s:3, l:"py", goal:"Print the ice price: 2", code:['d = {"ice": 2}', 'print(d["ice "])'], bug:1, fix:'print(d["ice"])', lock:[0],
      want:["2"], got:[], err:"KeyError", eline:2, clue:"A key must match exactly, spaces too.", why:"\"ice \" has a space at the end. The key is \"ice\".", tip:"Look closely inside the quotes.", k:"dict"},
    {id:"nobrace", s:3, l:"css", goal:"Make paragraphs red.", code:['p', '  color: red;', '}'], bug:0, fix:'p {',
      ws:"red paragraphs", gs:"black paragraphs", hw:"red", hg:"black", clue:"After a selector comes an opening {.", why:"The selector p needs a { after it to start the rule.", tip:"Count the curly brackets.", k:"css"},
    {id:"quoted", s:3, l:"css", goal:"Make the text pink.", code:['p {', '  color: "pink";', '}'], bug:1, fix:'  color: pink;',
      ws:"pink text", gs:"black text", hw:"pink", hg:"black", clue:"CSS values don't take quotes.", why:"\"pink\" in quotes isn't a color for CSS. Drop the quotes.", tip:"Compare the line with the clue.", k:"css"},
    {id:"nohash", s:3, l:"css", goal:"Make the text blue: #00f", code:['p {', '  color: 00f;', '}'], bug:1, fix:'  color: #00f;',
      ws:"blue text", gs:"black text", hw:"blue", hg:"black", clue:"A hex color starts with a #.", why:"Without the #, 00f isn't a color. Write #00f.", tip:"Compare the color with the GOAL.", k:"css"},
    {id:"dotp", s:3, l:"css", goal:"Make paragraphs teal.", code:['.p {', '  color: teal;', '}'], bug:0, fix:'p {',
      ws:"teal paragraphs", gs:"black paragraphs", hw:"teal", hg:"black", clue:"A dot picks a class. A tag name has no dot.", why:".p looks for class=\"p\". For paragraphs, write p.", tip:"What does the dot mean?", k:"css"},
    {id:"h1space", s:3, l:"html", goal:"A big heading: News", code:['<h 1>News</h1>', '<p>Rain today</p>'], bug:0, fix:'<h1>News</h1>',
      ws:"a big heading", gs:"plain small text", hw:"big heading", hg:"plain", clue:"No spaces inside a tag name.", why:"<h 1> has a space, so it isn't a heading. Write <h1>.", tip:"Look closely inside each < >.", k:"html"},
    {id:"commentspace", s:3, l:"html", goal:"Show Hello and Bye.", code:['<p>Hello</p>', '<!-- note -- >', '<p>Bye</p>'], bug:1, fix:'<!-- note -->',
      ws:"Hello and Bye", gs:"only Hello", hw:"Bye", hg:"only", clue:"A hidden note ends with -->, with no spaces.", why:"\"-- >\" has a space. The comment ends only at -->.", tip:"Look closely at the end of the comment.", k:"html"},
    {id:"ahome", s:3, l:"html", goal:"Link Home to /", code:['<p>Go to:</p>', '<a href="/"Home</a>'], bug:1, fix:'<a href="/">Home</a>',
      ws:"a link: Home", gs:"an empty link", hw:"Home", hg:"empty", clue:"A tag ends with > before its text starts.", why:"The > after href=\"/\" is missing, so Home is lost.", tip:"Count the < and > marks.", k:"html"}
  ];
  /* the how-to demo's own puzzle (never in a game) */
  var DEMO = {id:"demo", s:1, l:"py", goal:"Say Hi to Mugi.", code:['print("Hi")', 'print("Mgui")', 'print("Bye")'], bug:1, fix:'print("Mugi")',
    want:["Hi", "Mugi", "Bye"], got:["Hi", "Mgui", "Bye"], why:"\"Mgui\" has two letters swapped. It's Mugi.", tip:"", k:"exact"};

  var STAGES = [null,
    {name:"SPOT THE DIFFERENCE", text:"Compare WANT and GOT. One word, number or mark is off."},
    {name:"LOGIC BUGS", text:"Every line looks right, but one does the wrong thing. Read the clue!"},
    {name:"TRICKY BUGS", text:"This stage has bugs in spaces, colons and loops. The clue and the line number in the error message will help."}];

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
  /* where the bug is: top, middle or bottom line */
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
    exact: {t:"A program does exactly what it says, letter for letter and number for number. When the output is wrong, compare it with what you want, then find the line that causes the difference.", l:"t2u8-l1", lt:"Python basics: Meet Python"},
    quotes:{t:"Text needs a quote at both ends, and every opening bracket ( needs a closing bracket ). One missing mark is a SyntaxError, and then nothing runs at all.", l:"t2u8-l10", lt:"Python basics: Errors and tracebacks"},
    names: {t:"A name must match exactly: nmae isn’t name, and prnt isn’t print. When Python can’t find a name, it says NameError.", l:"t2u8-l6", lt:"Python basics: Variables and input"},
    math:  {t:"+ adds, - takes away, * multiplies and / divides (and / always gives a decimal, like 5.0).", l:"t2u8-l2", lt:"Python basics: Numbers and types"},
    text:  {t:"Text has its own tools: .upper() for capitals, f\"Hi {name}\" to put a value inside text, and str() to turn a number into text, so you can join it to other text.", l:"t2u8-l7", lt:"Python basics: Working with text"},
    lists: {t:"Lists count from 0, so days[0] is the first item, and len() tells you how many items there are.", l:"t2u8-l4", lt:"Python basics: Lists and for loops"},
    loops: {t:"Inside a loop, total = total + n adds up; total = n throws the old total away.", l:"t2u8-l4", lt:"Python basics: Lists and for loops"},
    ifs:   {t:"Compare with <, >, <=, >= and ==. One = stores a value; == asks whether two values are equal.", l:"t2u8-l3", lt:"Python basics: Decisions: if, elif and else"},
    indent:{t:"In Python, indentation is grammar: the line before a block ends with a colon, and the lines inside it move right by 4 spaces.", l:"t2u8-l3", lt:"Python basics: Decisions: if, elif and else"},
    range: {t:"range(1, 4) gives 1, 2, 3: it stops before the end number. A loop that runs one time too few is an off-by-one error.", l:"t2u8-l9", lt:"Python basics: Repeating: range() and while"},
    func:  {t:"A function runs only when you call it with (), and it gives back a value only with return.", l:"t2u8-l5", lt:"Python basics: Functions and modules"},
    dict:  {t:"Dictionary keys must match exactly, capital letters too, or Python stops with a KeyError.", l:"t2u8-l8", lt:"Python basics: Dictionaries"},
    html:  {t:"Most HTML tags come in pairs: <b> opens and </b> closes, and a comment ends with -->. Browsers don’t show HTML errors, so check your page.", l:"t2u2-l1", lt:"HTML: Elements, tags and attributes"},
    img:   {t:"A file name must match exactly: cat.jgp isn’t cat.jpg, so the browser shows a broken image.", l:"t2u2-l8", lt:"HTML: Images"},
    css:   {t:"A CSS declaration is a real property, a colon, a real value and a semicolon: color: blue;. A typo doesn’t give an error message; the browser just skips the line.", l:"t2u3-l7", lt:"CSS: Stylesheets, comments and typos"}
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
  crawl:     {normal: 44, timeattack: 30, endless: 32},   /* seconds for the bugs to crawl from the start of their beds to the flag */
  endlessFaster: 1.1, endlessMin: 15,                     /* Endless: each wave is this much quicker, down to this */
  lives: 3, maxLives: 5, endlessBonus: 4,                 /* eggs (the lives); Endless: an egg back every 4 clears */
  freeze: 1.5,                                            /* Normal: the chick waits (dizzy) after pecking a line that works */
  wrongDrop: {normal: .3, timeattack: .1, endless: .1},  /* after a line that works is pecked, the bugs jump this share of the way ahead */
  clock: 150,                                             /* Time Attack: seconds for the 12 waves */
  hintAt: 5, tipAt: 11,                                   /* Normal: the difference lights up, then a tip */
  bullet: 280, keySpeed: 100, keyMax: 180, keyAccel: 420, magnet: 5,   /* bullet: how fast the chick's hop rises (px/s) */
  clearSecs: 3.4, breachSecs: 4, stageSecs: 3, introSecs: 1.1,
  pts: {clear: 200, speed: 300, streak: 50, clean: 250, wrong: 100}   /* a first-peck clear is worth far more than a lucky one */
};
/* the screen, 160 x 240: the bar (0-10), the card (12-49), the garden beds (they never move; PITCH apart, so a strip of
   grass about 8 px high shows between two beds; a little closer when 4 lines and a long clue need the room), the path's edge (DL), the chick on the path (CHY), the hint line on the path (BAR).
   The beds take X0..X0+XW; the strip on the right holds the props (the watering can, the tree, the stepping stones). */
var W = 160, H = 240, CARD = 11, FY0 = 55, PITCH = 33, DL = 200, CY = 206, BAR = 219, X0 = 4, XW = 136, CELL = 6, CHY = 198;
var MODES = [["normal", "Normal", "No game clock. Peck a line that works and the chick gets dizzy while the bugs jump ahead. Hints light up if you wait."],
  ["timeattack", "Time Attack", "150 seconds for 12 waves. 3 eggs: pecking a line that works, or letting a bug escape, costs one. Any time left gives bonus points."],
  ["endless", "Endless", "Waves keep coming, faster each time. You have 3 eggs. Each time you clear 4 waves, you win an egg back."]];
var BOARD = {normal: "bug.normal", timeattack: "bug.timeattack", endless: "bug.endless"};
var LANG = {py: "PYTHON", html: "HTML", css: "CSS"};
var RM = R.reduced();
/* the garden palette (the owner's "garden" mockup, Dec 2026) */
var INK = "#3b2419", PAPER = "#fffcf0", PAPER2 = "#f0e2c4", EDGE = "#1e120c", BROWN = "#7a3f2c", LEAF = "#3f7a46", RED = "#b0473a",
  PLANK = "#dcaa70", PLANK_HI = "#ebc48f", PLANK_DK = "#b98450", SOIL = "#7a4a2a", SOIL2 = "#6b3f22", CODE = "#2a1810", STR = "#8e3512";

var app, cv, scr, screen, g, inp, loop, live, thumb, fireBtn, SP = {}, BASE = null, TOP = null, TG = null;
var G = null, paused = false, state = "title", demo = null, title = {t: 0}, afterDemo = null;

function store(){ return ICA.load(); }
function cfg(){ var a = store().arcade; a.bug = a.bug || {}; return a.bug; }
function modeOf(){ var m = (store().arcade.modes || {}).bug; return BOARD[m] ? m : "normal"; }
function setMode(m){ var a = store().arcade; a.modes = a.modes || {}; a.modes.bug = m; ICA.save(); }
function crtOn(){ var c = cfg(); return !!c.crt; }   /* the garden look: screen lines off unless chosen */
function mugiTop(key){ return AFX.mugiScore(store(), key); }   /* Mugi's rung today (arcadefx.js) */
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
/* code colors on the wooden signs: text in quotes is rust (an unclosed quote runs to the end of the line, as in a real
   editor), a comment is faded, the rest dark ink */
var CCOL = {};
function codeCols(s, base){
  var k = s + "\u0001" + base; if (CCOL[k]) return CCOL[k]; var out = [], q = null;
  for (var i = 0; i < s.length; i++){ var ch = s[i];
    if (q){ out.push(STR); if (ch === q) q = null; }
    else if (ch === '"' || ch === "'"){ q = ch; out.push(STR); }
    else if (ch === "#" && /^\s*#/.test(s.slice(0, i + 1))){ out.push("#7d6a58"); }
    else out.push(base); }
  return (CCOL[k] = out);
}

/* ---------- crisp text: the code, the card and Mugi's notes in VT323 ----------
   The game draws on a 160 x 240 canvas that Retro.Screen blows up k times. Text queued with hq() is drawn after that,
   straight onto the big canvas at k times the size, so the letters stay sharp at any phone width; then the top layer
   (the chick, pops, banners, pause) goes over it. Sizes and places are in game pixels; the font is monospaced. */
var FONT = '"VT323", "JetBrains Mono", ui-monospace, monospace', HQ = [], HCV = {}, HCn = 0, ADVc = null, MCX = null, fontGen = 0, SX = 0, SY = 0;
function adv(size){
  if (ADVc == null){ if (!MCX) MCX = document.createElement("canvas").getContext("2d"); MCX.font = "100px " + FONT; ADVc = (MCX.measureText("0").width / 100) || .5; }
  return ADVc * size;
}
function hq(s, x, cy, size, color, o){ HQ.push({s: String(s), x: x + SX, cy: cy + SY, size: size, color: color, o: o || {}}); }
/* the size (at most big) at which n characters fit in maxW */
function fitSize(n, maxW, big){ return Math.max(5, Math.min(big, maxW / (Math.max(1, n) * adv(1)))); }
function hwrap(s, size, maxW){ var n = Math.max(6, Math.floor(maxW / adv(size))), lines = [], cur = "";
  String(s).split(/\s+/).forEach(function(w){ var t = cur ? cur + " " + w : w; if (cur && t.length > n){ lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); return lines; }
/* wrapped to maxW, as large as fits in maxH (line pitch = size) */
function fitWrap(s, maxW, maxH, big, small){
  for (var z = big; z >= small; z -= .5){ var L = hwrap(s, z, maxW); if (L.length * z <= maxH) return {z: z, lines: L}; }
  return {z: small, lines: hwrap(s, small, maxW).slice(0, Math.max(1, Math.floor(maxH / small)))};
}
function hiCv(it, k){
  var o = it.o, key = [it.s, it.size, it.color, o.cols ? o.cols.join(",") : "", o.hl ? o.hl.join("-") : "", o.code ? 1 : 0, o.caret == null ? "" : o.caret, k, fontGen].join("\u0001");
  var c = HCV[key]; if (c) return c; if (HCn > 400){ HCV = {}; HCn = 0; }
  var s = it.s, a = adv(it.size) * k, fs = it.size * k, h = Math.ceil(fs * 1.3) + 2, mid = h / 2, ld = o.code ? lead(s) : 0;
  c = document.createElement("canvas"); c.width = Math.max(1, Math.ceil(a * s.length) + 4); c.height = h;
  var q = c.getContext("2d"); q.font = fs + "px " + FONT; q.textBaseline = "middle"; q.textAlign = "center";
  for (var i = 0; i < s.length; i++){
    var x = 2 + i * a, ch = s[i], inHl = o.hl && i >= o.hl[0] && i < o.hl[1], col = o.cols ? o.cols[i] || it.color : it.color;
    if (inHl){ q.fillStyle = INK; q.fillRect(Math.floor(x), Math.round(mid - fs * .5), Math.ceil(a) + 1, Math.round(fs)); col = P.gold; }
    if (i < ld){ q.fillStyle = "rgba(59,36,25,.45)"; var d = Math.max(1, Math.round(k * .9)); q.fillRect(Math.round(x + a / 2 - d / 2), Math.round(mid), d, d); continue; }
    if (ch === "\n"){ q.fillStyle = inHl ? P.gold : "#a08c78"; var d2 = Math.max(2, Math.round(fs * .22)); q.fillRect(Math.round(x + a / 2 - d2 / 2), Math.round(mid - d2 / 2), d2, d2); continue; }
    if (ch !== " "){ q.fillStyle = col; q.fillText(ch, x + a / 2, mid + fs * .04); }
  }
  if (o.caret != null){ q.fillStyle = INK; var cw = Math.max(1, Math.round(k)), cx = Math.round(2 + o.caret * a - cw / 2); q.fillRect(cx, Math.round(mid - fs * .5), cw, Math.round(fs)); q.fillRect(cx - cw, Math.round(mid + fs * .5) - cw, cw * 3, cw); }
  HCV[key] = c; HCn++; return c;
}
/* after Screen.present(): the queued text, then the top layer, both onto the big canvas */
function hiPass(){
  var k = screen.k, o = screen.canvas.getContext("2d"); o.imageSmoothingEnabled = false;
  for (var i = 0; i < HQ.length; i++){ var it = HQ[i], c = hiCv(it, k); o.drawImage(c, Math.round(it.x * k) - 2, Math.round(it.cy * k - c.height / 2)); }
  HQ.length = 0;
  if (TOP) o.drawImage(TOP, 0, 0, W * k, H * k);
}
function fontsReady(){ ADVc = null; HCV = {}; HCn = 0; fontGen++; if (G) G.lay = null; }

/* ---------- sprites ---------- */
/* BUG-ART:BEGIN the bugs (second redraw, Dec 2026, after the owner's art direction): four kinds, 17 x 13, top-down with the head
   up, ChickPix ink outline, distinct by shape as well as color (for color-blind players): a round red LADYBUG with seven
   black spots, a white shine and white cheek dots on its black head (the bug, once it is found; frames idle, crawl 1,
   crawl 2, shell peek), a narrow oval GOLDEN BEETLE with shading bands (the one the chick is under; idle, crawl 1, crawl 2,
   glisten), a gray-blue ROLY-POLY with eight bands and many little legs (a decoy; idle, crawl 1, crawl 2, rolled up) and a
   square-shouldered orange-brown LEAF BEETLE with dark blotches (a decoy; idle, crawl 1, crawl 2). Made with
   dev/arcade/garden-art/bugs2.js, which writes this block; the Arcade home's Bug Hunt picture (arcade/index.html, picBug)
   copies the idle frames, and tools/check_bughunt.py keeps the copies the same. */
var BUG = {
  lady: [["......K...K......", ".......KKK.......", "......KhhhK......", ".....KWhhhWK.....", "...K.KKKKKKK.K...", "....KHHDKDRrK....", "...KHHRRKRRRrK...", "...KHDRRKRRDrK...", ".KKKRRRRKRRRrKKK.", "...KRRRDKDRRrK...", "...KrDRRKRRDrK...", "...KKrrRKRrrKK...", "..K..KKKKKKK..K.."],
    [".....KK...K......", ".......KKK.......", "......KhhhK......", "...K.KWhhhWK.....", "....KKKKKKKK.....", "....KHHDKDRrK....", "...KHHRRKRRRrKK..", "...KHDRRKRRDrK.K.", "..KKRRRRKRRRrKK..", ".K.KRRRDKDRRrK...", "...KrDRRKRRDrK...", "..KKKrrRKRrrK....", ".....KKKKKKKKK..."],
    ["......K...KK.....", ".......KKK.......", "......KhhhK......", ".....KWhhhWK.K...", ".....KKKKKKKK....", "....KHHDKDRrK....", "..KKHHRRKRRRrK...", ".K.KHDRRKRRDrK...", "..KKRRRRKRRRrKK..", "...KRRRDKDRRrK.K.", "...KrDRRKRRDrK...", "....KrrRKRrrKKK..", "...KKKKKKKKK....."],
    [".....K.....K.....", "......KKKKK......", "......KhhhK......", ".....KWhhhWK.....", "....KKKKKKKKK....", "...KHHDKwKDRrK...", "..KHHRRKwKRRRrK..", ".KHDRRKwvwKRRDrK.", ".KRRRRKwvwKRRRrK.", "KRRRDKwwvwwKDRRrK", "KrRRRKwwvwwKRRRrK", ".KrrKKwwvwwKKrrK.", "..KK..KwvwK..KK.."]],
  gold: [["......K...K......", ".......KKK.......", "......KhhhK......", "...K..KKKKK..K...", "....KKHLKSsKK....", "....KHLSKSSsK....", "....KHbbKbbsK....", "..KKKLSSKSSsKKK..", "....KSbbKbbsK....", "....KSSSKSSsK....", "....KSbbKbbsK....", "....KKsSKssKK....", "...K..KKKKK..K..."],
    [".....KK...K......", ".......KKK.......", "...K..KhhhK......", "....K.KKKKK......", "....KKHLKSsK.....", "....KHLSKSSsKKK..", "....KHbbKbbsK.K..", "...KKLSSKSSsKK...", "..K.KSbbKbbsK....", "....KSSSKSSsK....", "....KSbbKbbsK....", "...KKKsSKssK.....", "......KKKKKKK...."],
    ["......K...KK.....", ".......KKK.......", "......KhhhK..K...", "......KKKKK.K....", ".....KHLKSsKK....", "..KKKHLSKSSsK....", "..K.KHbbKbbsK....", "...KKLSSKSSsKK...", "....KSbbKbbsK.K..", "....KSSSKSSsK....", "....KSbbKbbsK....", ".....KsSKssKKK...", "....KKKKKKK......"],
    ["......K...K......", ".......KKK.......", "......KhhhK......", "..GK..KKKKK..K...", ".GXGKKHLKSsKK....", "..G.KHLSKSSsK....", "....KHbbKbbsK....", "..KKKLSSKSSsKKK..", "....KSbbKbbsK.G..", "....KSSSKSSsKGXG.", "....KSbbKbbsK.G..", "....KKsSKssKK....", "...K..KKKKK..K..."]],
  roly: [["....K.......K....", ".....KKKKKKK.....", ".....KhhhhhK.....", "....KdhhhhhdK....", "...KKLSSSSSsKK...", "....KLdddddsK....", "...KKLSSSSSsKK...", "....KLdddddsK....", "...KKLSSSSSsKK...", "....KLdddddsK....", "...KKLSSSSSsKK...", "....KKdddddKK....", "......KKKKK......"],
    [".....K...........", ".....KKKKKKKK....", ".....KhhhhhK.....", "....KdhhhhhdK....", "..KKKLSSSSSsKK...", "....KLdddddsK....", "...KKLSSSSSsKKK..", "....KLdddddsK....", "..KKKLSSSSSsKK...", "....KLdddddsK....", "...KKLSSSSSsKKK..", "...KKKdddddKK....", "......KKKKK......"],
    ["...........K.....", "....KKKKKKKK.....", ".....KhhhhhK.....", "....KdhhhhhdK....", "...KKLSSSSSsKKK..", "....KLdddddsK....", "..KKKLSSSSSsKK...", "....KLdddddsK....", "...KKLSSSSSsKKK..", "....KLdddddsK....", "..KKKLSSSSSsKK...", "....KKdddddKKK...", "......KKKKK......"],
    [".................", ".................", "......KKKKK......", ".....KHLSSsK.....", "....KLdddddsK....", "....KLSSSSSsK....", "....KdddddddK....", "....KSSSSSSsK....", "....KdddddddK....", "....KsSSSSssK....", ".....KdddddK.....", "......KKKKK......", "................."]],
  leaf: [[".....K.....K.....", "......KKKKK......", "......KhhhK......", ".....KKpppKK.....", "..K..KppppqK..K..", "...KKKKKKKKKKK...", "...KHLSSKSTTsK...", "...KLTTSKSSTsK...", ".KKKSTSSKSSSsKKK.", "...KSSSSKTTSsK...", "...KSSTSKSTSsK...", "...KKsSSKSSsKK...", "..K..KKKKKKK..K.."],
    ["......K.....K....", "......KKKKKK.....", "......KhhhK......", "..K..KKpppKK.....", "...K.KppppqK.....", "...KKKKKKKKKK....", "...KHLSSKSTTsKKK.", "...KLTTSKSSTsK.K.", "..KKSTSSKSSSsKK..", ".K.KSSSSKTTSsK...", "...KSSTSKSTSsK...", "..KKKsSSKSSsK....", ".....KKKKKKKKK..."],
    ["....K.....K......", ".....KKKKKK......", "......KhhhK......", ".....KKpppKK..K..", ".....KppppqK.K...", "....KKKKKKKKKK...", ".KKKHLSSKSTTsK...", ".K.KLTTSKSSTsK...", "..KKSTSSKSSSsKK..", "...KSSSSKTTSsK.K.", "...KSSTSKSTSsK...", "....KsSSKSSsKKK..", "...KKKKKKKKK....."]]};
var BUGPAL = {
  lady: {K: "#3b2419", W: "#fffcf0", h: "#2b1a12", R: "#e05a4a", r: "#b8403a", H: "#ffe0d6", D: "#2b1a12", w: "#f3e9d8", v: "#cdbfa8"},
  gold: {K: "#3b2419", W: "#fffcf0", h: "#6e4630", S: "#ffd65c", s: "#ecaa3e", b: "#d39a2a", L: "#ffe89a", H: "#fffcf0", X: "#fffcf0", G: "#ffd65c"},
  roly: {K: "#3b2419", h: "#5f6f84", S: "#93a3b8", s: "#76869c", d: "#6a7a90", L: "#c3cfdc", H: "#e8eef4"},
  leaf: {K: "#3b2419", h: "#5a3424", p: "#a8603a", q: "#86492c", S: "#df9150", s: "#b8703a", L: "#f2b878", H: "#fbe2c0", T: "#7a4a2a"}};
/* BUG-ART:END */
/* where a bug is drawn for a line whose badge is at bx: feet on the bed's front plank (by + 23), its middle on bx; a bed is
   BEDH rows tall (its shadow is one more) */
var BDX = -8, BDY = 11, BEDH = 25, POST = [2, 176];
/* the crops in the beds (ChickPix outline): carrots (feathery tops, orange shoulders), radishes (pink-red), round cabbages,
   seedlings and tiny flowers; b is the bed row their bottom sits on */
var CROP = {
  carrot:  {b: 19, rows: ["L.G.L", ".GLG.", "..G..", ".KOK.", "..o.."]},
  radish:  {b: 19, rows: ["G.L.G", ".GLG.", ".KRK.", "KRRrK", ".KrK."]},
  cabbage: {b: 19, rows: [".KKK.", "KLGLK", "KGWGK", "KLGLK", ".KKK."]},
  seed:    {b: 19, rows: ["L.L", ".G."]},
  bloom:   {b: 19, rows: [".P.", "PYP", ".G."]}};
var CROPPAL = {K: INK, G: "#4f8a3c", L: "#8cc46b", O: "#f28434", o: "#d06a28", R: "#e0607a", r: "#b8405a", W: "#fff1e6", P: "#f6968c", Y: "#ffd65c"};
var BFLY = [["PP.PP", "PPKPP", "PPKPP", ".P.P."], [".P.P.", ".PKP.", ".PKP.", "..K.."]];
var EGG = ["..X..", ".XXX.", "XXXXX", "XXXXX", "XXXXX", ".XXX."];
/* the galvanized watering can by the fence (spout to the left, handle over the top) */
var CAN = ["........KKKK...", ".......K....K..", "K.....KKKKKKKK.", "KK...KLLMMMMMdK", ".KK..KLMMMMMMdK", "..KKKKLMMMMMMdK", "...KKMLMMMMMMdK", "....KMLMMMMMMdK", ".....KLMMMMMMdK", ".....KdddddddDK", "......KKKKKKKK."];
/* stepping stones: gray, outlined, a light top */
var STONE = ["..KKKKK..", ".KLLLMMK.", "KLLMMMMdK", "KMMMMMMdK", ".KddddddK", "..KKKKKK."], STONE2 = [".KKKKK.", "KLLMMMK", "KLMMMdK", "KMMMMdK", ".KKKKK."];
/* the BUG HUNT letters for the garden's sign post, 3 x 5 */
var PF = {B: ["##.", "#.#", "##.", "#.#", "##."], U: ["#.#", "#.#", "#.#", "#.#", "###"], G: ["###", "#..", "#.#", "#.#", "###"],
  H: ["#.#", "#.#", "###", "#.#", "#.#"], N: ["#..#", "##.#", "#.##", "#..#", "#..#"], T: ["###", ".#.", ".#.", ".#.", ".#."]};
function grid(q, x0, y0, rows, pal){ rows.forEach(function(r, j){ for (var i = 0; i < r.length; i++){ var c = pal[r[i]]; if (!c) continue; q.fillStyle = c; q.fillRect(x0 + i, y0 + j, 1, 1); } }); }
function sprites(){
  for (var k in BUG){ SP[k] = BUG[k].map(function(f){ return R.sprite(f, BUGPAL[k]); }); }
  /* the rolled-up roly-poly turned four ways, so it looks like it rolls */
  SP.ball = [0, 1, 2, 3].map(function(r){ var c = document.createElement("canvas"); c.width = c.height = 13; var q = c.getContext("2d");
    q.translate(6.5, 6.5); q.rotate(r * Math.PI / 2); q.drawImage(SP.roly[3], -8.5, -6.5); return c; });
  SP.egg = R.sprite(EGG, {X: "#fff6e0"}); SP.egg0 = R.sprite(EGG, {X: "#6e4630"});
  SP.bf = ["#f6968c", "#c0a8cc", "#ffd65c"].map(function(c){ return [R.sprite(BFLY[0], {P: c, K: INK}), R.sprite(BFLY[1], {P: c, K: INK})]; });
  var cp = R.sprites(); SP.mugi = cp.mugi; SP.chick = cp.chick; SP.step = cp.step; SP.happy = cp.happy || cp.chick; SP.wings = cp.wings || cp.chick; SP.bonk = cp.bonk || cp.chick;
  SP.floor = garden(); SP.beds = [0, 1, 2].map(bedCv);
}
/* the garden behind the beds (the owner's art direction, Dec 2026): grass with flowers, a picket fence under the card with
   climbing vines and pink flowers, a galvanized watering can by the fence, a small tree standing on the grass in the right
   strip (below the card and the clue note, clear of the fence and the beds, so nothing hides it), bushes and a curving
   path of gray stepping stones down the right, a little wooden BUG HUNT sign post, and the cream path at the bottom where
   the chick walks. The beds cover the left part. */
function garden(){
  var c = document.createElement("canvas"); c.width = W; c.height = H; var q = c.getContext("2d"), CP = root.ChickPix, x, y, i;
  function px(a, b, w, h, col){ q.fillStyle = col; q.fillRect(a, b, w, h); }
  function hash(a, b){ var h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  px(0, 0, W, H, "#a9d18e");
  if (CP){ CP.use(q);
    for (y = 40; y < H; y += 20) for (x = 0; x < W; x += 20) CP.grass(x, y, x + y * 7);
    for (x = 0; x < W; x += 20){ CP.pathTile(x, DL, x, [false, true, true, true]); CP.pathTile(x, DL + 20, x + 3, [true, true, true, true]); }
  }
  /* flowers in the grass: little five-pixel blooms on a stem, in four colors, and a few clover leaves */
  var FC = ["#f6968c", "#fffcf0", "#ffd65c", "#c0a8cc"];
  for (i = 0; i < 70; i++){ x = 2 + Math.floor(hash(i, 7) * 154); y = 64 + Math.floor(hash(i, 13) * 132);
    if (x > 138 && y < 200) continue;
    var fc = FC[i % 4]; px(x, y + 2, 1, 2, "#4f8a3c"); px(x - 1, y, 3, 1, fc); px(x, y - 1, 1, 3, fc); px(x, y, 1, 1, i % 4 === 2 ? "#ec8a3a" : "#ffd65c"); if (i % 3 === 0) px(x + 1, y + 3, 1, 1, "#7fb26c"); }
  /* the picket fence: rails behind, pointed pickets, a vine with leaves and pink flowers along the top rail */
  var fy = CARD + 39;
  px(0, fy + 4, W, 3, INK); px(0, fy + 5, W, 1, "#b0773f"); px(0, fy + 9, W, 3, INK); px(0, fy + 10, W, 1, "#b0773f");
  for (x = 1; x < W; x += 7){
    px(x + 1, fy, 3, 1, INK); px(x, fy + 1, 5, 12, INK); px(x + 1, fy + 1, 3, 11, "#d9a066"); px(x + 2, fy, 1, 1, INK);
    px(x + 1, fy + 2, 1, 9, "#ebc48f"); px(x + 3, fy + 2, 1, 10, "#b98450"); px(x + 2, fy + 1, 1, 1, "#ebc48f"); }
  px(0, fy + 13, W, 1, "rgba(59,36,25,.25)");
  for (x = 0; x < W; x++){ y = fy + 6 + Math.round(2.2 * Math.sin(x / 5.5)); px(x, y, 1, 1, "#3f7a46");
    if (x % 5 === 2) px(x, y - 1, 2, 1, x % 10 === 2 ? "#86c072" : "#5e9e58");
    if (x % 5 === 4) px(x - 1, y + 1, 2, 1, "#5e9e58");
    if (x % 13 === 6){ px(x - 1, y - 2, 3, 1, "#f6968c"); px(x, y - 3, 1, 3, "#f6968c"); px(x, y - 2, 1, 1, "#ffd65c"); }
    if (x % 23 === 11){ px(x, y - 4, 1, 3, "#3f7a46"); px(x + 1, y - 5, 1, 1, "#5e9e58"); } }
  /* the watering can by the fence on the right (high enough that a two-line clue note hides all of it, not a sliver) */
  grid(q, 143, fy + 10, CAN, {K: INK, L: "#dfe4e8", M: "#a9b2bb", d: "#7f8a95", D: "#66707a"});
  px(149, fy + 21, 13, 1, "rgba(59,36,25,.25)");
  /* the tree in the right strip: its trunk on the grass at y 100, its crown (x 141-159, y 75-93) clear of the fence (which
     ends at y 63), the clue note (y 72 at most) and the beds (x 140 at most) */
  if (CP){ CP.shadow(150, 101, 7, 2);
    px(147, 88, 6, 13, INK); px(148, 88, 4, 13, "#8c5c3e"); px(148, 90, 1, 9, "#a8744f"); px(151, 88, 1, 13, "#6e4630"); px(145, 100, 2, 1, INK); px(153, 100, 2, 1, INK);
    CP.blob(150, 84, 9, 8, "#3f7a46", INK); CP.blob(149, 83, 7, 6, "#5e9e58"); CP.blob(147, 80, 4, 3, "#86c072"); CP.blob(154, 85, 2, 2, "#86c072");
    px(145, 78, 2, 1, "#b9e19c"); px(152, 81, 2, 1, "#b9e19c");
    [[144, 84], [153, 79], [150, 88]].forEach(function(p){ px(p[0], p[1], 2, 2, "#f6968c"); px(p[0], p[1], 1, 1, "#fffcf0"); }); }
  /* stepping stones curving down the right to the path (where an escaping bug runs off), with bushes beside them */
  if (CP){ CP.bush(143, 106); CP.bush(141, 148); }
  [[141, 128, 0], [144, 136, 1], [148, 143, 0], [151, 168, 1], [148, 175, 0], [143, 182, 1], [146, 190, 0]].forEach(function(s){
    grid(q, s[0], s[1], s[2] ? STONE2 : STONE, {K: INK, L: "#d3d5cf", M: "#aaada6", d: "#878a84"}); });
  /* the little wooden sign post that says BUG HUNT, on its own canvas (SP.post, drawn at POST): a game draws it only when
     no bed stands in front of it */
  var pc = document.createElement("canvas"), q0 = q; pc.width = 22; pc.height = 25; q = pc.getContext("2d"); var sx = 0, sy = 0;
  px(sx + 9, sy + 14, 3, 10, INK); px(sx + 10, sy + 14, 1, 9, "#8c5c3e"); px(sx + 7, sy + 23, 7, 1, "rgba(59,36,25,.3)");
  px(sx + 1, sy, 19, 15, INK); px(sx, sy + 1, 21, 13, INK); px(sx + 1, sy + 1, 19, 13, "#d9a066"); px(sx + 1, sy + 1, 19, 1, "#ebc48f"); px(sx + 1, sy + 13, 19, 1, "#b98450");
  px(sx + 1, sy + 7, 19, 1, "#c48d55");
  function word(s, X, Y){ for (var n = 0; n < s.length; n++){ PF[s[n]].forEach(function(r, j){ for (var m = 0; m < r.length; m++) if (r[m] === "#") px(X + m, Y + j, 1, 1, INK); }); X += PF[s[n]][0].length + 1; } }
  word("BUG", sx + 5, sy + 1); word("HUNT", sx + 2, sy + 8); q = q0; SP.post = pc;
  /* the extra garden under the path on tall phones: a strip of grass with flowers, clover and a few bushes and stones */
  for (i = 0; i < Math.floor((H - 240) * 0.7); i++){ x = 3 + Math.floor(hash(i, 31) * 152); y = 246 + Math.floor(hash(i, 37) * Math.max(1, H - 252));
    var fd = FC[i % 4]; px(x, y + 2, 1, 2, "#4f8a3c"); px(x - 1, y, 3, 1, fd); px(x, y - 1, 1, 3, fd); px(x, y, 1, 1, i % 4 === 2 ? "#ec8a3a" : "#ffd65c"); }
  if (CP && H >= 262){ CP.bush(14, H - 22); CP.bush(118, H - 18); }
  if (H >= 270){ grid(q, 70, H - 12, STONE, {K: INK, L: "#d3d5cf", M: "#aaada6", d: "#878a84"}); grid(q, 84, H - 17, STONE2, {K: INK, L: "#d3d5cf", M: "#aaada6", d: "#878a84"}); }
  /* pebbles on the path */
  for (i = 0; i < 10; i++) px(6 + i * 16, DL + 10 + (i % 3) * 3, 2, 1, "#cbb48a");
  return c;
}
/* a raised bed, cached (three soil patterns): a wooden frame with darker ends and wood grain on its front plank, dark soil
   with a back row of leaves. Rows are relative to the line's row y: the sign covers rows 0-11 on the left, the frame runs
   from row 3 to row 24 (the bed is BEDH tall), and the bugs crawl on rows 11-23, under the sign. The front row of crops (the ones the bugs eat) is drawn each frame by crops(). */
function bedCv(v){
  var c = document.createElement("canvas"); c.width = XW; c.height = BEDH + 1; var q = c.getContext("2d"), x;
  function px(a, b, w, h, col){ q.fillStyle = col; q.fillRect(a, b, w, h); }
  px(1, 3, XW - 2, 22, INK); px(0, 4, XW, 20, INK);
  px(2, 4, XW - 4, 1, PLANK_HI); px(2, 5, XW - 4, 15, SOIL); px(2, 5, XW - 4, 1, SOIL2);
  /* soil: furrows and crumbs */
  for (x = 3; x < XW - 3; x++){ if ((x * 7 + v * 3) % 11 < 2) px(x, 8, 1, 1, SOIL2); if ((x * 5 + v) % 13 < 2) px(x, 12, 1, 1, SOIL2); if ((x * 3 + v * 5) % 17 === 0) px(x, 10, 1, 1, "#946038"); if ((x * 11 + v) % 19 === 0) px(x, 15, 1, 1, "#946038"); if ((x * 13 + v * 7) % 23 === 0) px(x, 18, 1, 1, "#946038"); }
  /* the front plank: a lit top edge, wood grain, a shaded bottom, two seams with nails */
  px(1, 20, XW - 2, 1, INK); px(1, 21, XW - 2, 1, PLANK_HI); px(1, 22, XW - 2, 1, PLANK); px(1, 23, XW - 2, 1, PLANK_DK);
  for (x = 5; x < XW - 5; x += 6){ var l = 2 + (x * 3 + v) % 3; px(x + (v % 2), 22, l, 1, "#c99560"); }
  [45, 91].forEach(function(s){ px(s, 20, 1, 4, INK); px(s - 2, 22, 1, 1, "#8c5c3e"); px(s + 2, 22, 1, 1, "#8c5c3e"); });
  /* the corner posts, darker */
  [[1, 4], [XW - 5, XW - 2]].forEach(function(p){ px(p[0], 3, 4, 21, "#b98450"); px(p[0], 3, 4, 1, PLANK_HI); px(p[0] + 1, 4, 1, 19, PLANK); px(p[1], 3, 1, 21, INK); });
  px(4, 3, 1, 21, INK); px(XW - 5, 3, 1, 21, INK); px(0, 3, 1, 21, INK); px(XW - 1, 3, 1, 21, INK); px(1, 2, 4, 1, INK); px(XW - 5, 2, 4, 1, INK); px(1, 24, XW - 2, 1, INK);
  px(2, 25, XW - 4, 1, "rgba(59,36,25,.22)");
  /* a back row of leaves (seen right of the sign) */
  for (var n = 0, X = 10 + v * 3; X < XW - 9; X += 18, n++) grid(q, X + 3, 6, ["G.L", ".G."], CROPPAL);
  return c;
}
function bed(by, i){ g.drawImage(SP.beds[((i % 3) + 3) % 3], X0, by); }
/* the front row of crops on bed v at row by, every 9 px from x0 to x1 (their middles): baby carrots, radishes, cabbages,
   seedlings and tiny flowers. A crop whose middle is at or left of eat has been nibbled: a dark bite hole and a chewed stalk
   are left, so the trail behind a bug shows how far it has come. */
var CPAT = ["carrot", "cabbage", "radish", "seed", "carrot", "bloom", "radish", "cabbage", "seed"];
function crops(x0, x1, by, v, eat){
  /* the chewed trail: pale crumbs along the soil from the start to the bug */
  g.fillStyle = "#c08a55"; for (var T = x0 - 4; T < Math.min(eat, x1 + 6); T += 3) g.fillRect(T, by + 19, 2, 1);
  for (var n = 0, X = x0; X <= x1; X += 9, n++){
    if (X <= eat){ g.fillStyle = "#4a2a16"; g.fillRect(X - 2, by + 17, 5, 2);
      g.fillStyle = "#e0c98e"; g.fillRect(X, by + 14, 1, 3); g.fillStyle = "#8cc46b"; g.fillRect(X - 2, by + 16, 1, 1); g.fillRect(X + 2, by + 15, 1, 1); continue; }
    var cr = CROP[CPAT[(n + v * 3) % CPAT.length]], wd = cr.rows[0].length; grid(g, X - (wd >> 1), by + cr.b - cr.rows.length + 1, cr.rows, CROPPAL); }
}

/* ---------- pools ---------- */
var PARTS = [], POPS = [];
for (var i0 = 0; i0 < 70; i0++) PARTS.push({life: 0, x: 0, y: 0, vx: 0, vy: 0, c: "#fff"});
for (var j0 = 0; j0 < 8; j0++) POPS.push({life: 0, x: 0, y: 0, t: "", c: "#fff", box: false});
function burst(x, y, n){ if (RM) return; var cols = [P.gold, "#86c072", P.pink, P.cream, "#c0a8cc"];
  for (var k = 0, m = 0; k < PARTS.length && m < n; k++){ var p = PARTS[k]; if (p.life > 0) continue; m++;
    var a = Math.random() * Math.PI * 2, v = 25 + Math.random() * 55; p.life = .5 + Math.random() * .35; p.x = x + (Math.random() - .5) * 30; p.y = y; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 25; p.c = cols[k % 5]; } }
/* the PECK! (or MISS) bubble, one line, in the grass to the right of line i's sign (its own row, so it covers no bed),
   beside the chick but never on her; the points join it when there's room */
function bubble(i, t, sub){
  var lo = X0 + layout().w + 3, cx = badgeX(i), best = null;
  [sub ? t + " " + sub : t, t].some(function(s){ var bw = measure(s) + 6;
    return [cx + 12, cx - 12 - bw].some(function(x){ if (x >= lo && x + bw <= W - 1){ best = {x: x, s: s, w: bw}; return true; } return false; }); });
  if (!best){ var bw = measure(t) + 6; best = {x: W - 1 - bw, s: t, w: bw}; }
  G.bub = {x: best.x, i: i, t: best.s, w: best.w, bad: t === "MISS", life: 1.1};
}
function popup(x, y, t, col, box){ for (var k = 0; k < POPS.length; k++){ var p = POPS[k]; if (p.life > 0) continue; p.life = 1; p.x = x; p.y = y; p.t = t; p.c = col || P.gold; p.box = !!box; return; } }

/* ---------- a game ---------- */
function newGame(mode, plan){
  var seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0, rng = R.rng(seed);
  G = {mode: mode, rng: rng, plan: plan || (mode === "endless" ? null : CORE.standard(rng, cfg().recent || [])), recent: [], n: -1, stage: 0, p: null, lines: [],
    fy: FY0, fy0: FY0, prog: 0, speed: 0, esc: null, t: 0, sub: "stage", cx: W / 2, keyT: 0, frozen: 0, bullet: {on: false, x: 0, y: 0},
    lives: TUNE.lives, clock: TUNE.clock, score: 0, streak: 0, wrongW: 0, shots: 0, hits: 0, wrongs: 0, breaches: 0, clears: 0, log: [],
    toast: null, toastT: 0, hint: false, tip: false, beat: 0, beatN: 0, shake: 0, end: "", aim: -1, flash: -1, flashT: 0,
    /* looks only (never read by the rules): the chick's hop and peck, beetles hopping away, the bed layout */
    vis: {mode: "ground", x: W / 2, y: CHY, y0: CHY, t: 0, walk: 0, lx: W / 2}, pk: null, away: [], lay: null};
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
  /* the beds never move: they sit under the card (and its clue), a few px lower when there's room */
  var N = p.code.length; G.fy0 = FY0 + clueH(p); G.pitch = N > 1 ? Math.min(PITCH, Math.floor((BEDS_MAX - BEDH - G.fy0) / (N - 1))) : PITCH;
  G.fy = G.fy0 + Math.max(0, Math.min(6, BEDS_MAX - (G.fy0 + (N - 1) * G.pitch + BEDH)));
  var secs = G.mode === "endless" ? Math.max(TUNE.endlessMin, TUNE.crawl.endless - TUNE.endlessFaster * G.n) : TUNE.crawl[G.mode];
  G.prog = 0; G.speed = 1 / secs; G.esc = null; G.beat = 0; G.ln = lanes(N);
  /* the chick starts in the middle of the path, under no bug (the last bug starts at x 62 at most), and the pull waits for the player */
  G.cx = Math.round(W / 2); G.moved = false;
  G.sub = newStage ? "stage" : "intro"; G.t = 0;
  G.lay = null; G.pk = null; G.away = []; G.bub = null; G.vis.mode = "ground"; G.vis.y = CHY; G.vis.x = G.vis.lx = G.cx;
  if (newStage) say("Stage " + st + ": " + CORE.STAGES[st].name.toLowerCase() + ". " + CORE.STAGES[st].text);
  else announce();
}
function waveLabel(){ return G.mode === "endless" ? "WAVE " + (G.n + 1) : "WAVE " + (G.n % 4 + 1) + " OF 4"; }
function waveSay(){ return G.mode === "endless" ? "Wave " + (G.n + 1) : "Stage " + G.stage + ", wave " + (G.n % 4 + 1) + " of 4"; }
/* a line of code for a screen reader: most screen readers skip punctuation, and many bugs are a missing quote, colon or
   bracket, so every mark is said as a word ("print, open bracket, quote, Hi, quote, close bracket") */
var SAYMARK = {"(": "open bracket", ")": "close bracket", "[": "open square bracket", "]": "close square bracket", "{": "open curly bracket", "}": "close curly bracket",
  "\"": "quote", "'": "single quote", ":": "colon", ";": "semicolon", ",": "comma", ".": "dot", "=": "equals", "<": "less than", ">": "greater than",
  "+": "plus", "*": "star", "/": "slash", "!": "exclamation mark", "?": "question mark", "#": "hash", "_": "underscore", "%": "percent", "°": "degrees"};
function speakCode(l){
  var n = lead(l), s = l.slice(n), out = [], word = "";
  function flush(){ if (word){ out.push(word); word = ""; } }
  for (var i = 0; i < s.length; i++){ var ch = s[i];
    if (/[A-Za-z0-9]/.test(ch)){ word += ch; continue; }
    if (ch === " "){ if (word && /\d$/.test(word) && /[A-Za-z]/.test(s[i + 1] || "")){ flush(); out.push("space"); } else if (word && /[A-Za-z0-9]/.test(s[i + 1] || "")) word += " "; else flush(); continue; }
    flush();
    if (ch === "-") out.push(s[i - 1] === " " && s[i + 1] === " " ? "minus" : "dash");
    else out.push(SAYMARK[ch] || ch);
  }
  flush();
  return (n ? n + " spaces, " : "") + out.join(", ");
}
function announce(){
  var p = G.p;
  say(waveSay() + ". Goal: " + p.goal + " Want: " + CORE.wantShow(p).replace(/\n/g, ", ") + ". Got: " + CORE.gotShow(p).replace(/\n/g, ", ") + ". " +
    (p.clue ? "Clue: " + p.clue + " " : "") +
    p.code.map(function(l, i){ return "Line " + (i + 1) + ": " + speakCode(l) + "."; }).join(" ") + " Press a line number to peck that line.");
}
/* the crawl lanes: every bug crawls the same distance d (so the real bug is as far from its flag as the others, whatever its
   line), line i's bug starting s px right of line i-1's, so no two bugs are ever within reach of the same peck */
var BEDS_MAX = 197, LANE_A = X0 + 10, LANE_END = X0 + XW - 18;
function lanes(N){ var s = N <= 2 ? 24 : 16; return {a: LANE_A, s: s, d: LANE_END - LANE_A - (N - 1) * s}; }
function bugX(i, pr){ var L = G.ln || lanes(G.lines.length); return Math.round(L.a + L.s * i + L.d * Math.min(1, Math.max(0, pr))); }
function badgeX(i){ return bugX(i, G.prog); }
function rowY(i){ return Math.round(G.fy) + i * (G.pitch || PITCH); }
function aimed(){ var best = -1, bd = 99; for (var i = 0; i < G.lines.length; i++){ if (G.lines[i].fine) continue; var d = Math.abs(badgeX(i) - G.cx); if (d < bd){ bd = d; best = i; } } return bd <= 7 ? best : -1; }
function toast(t, secs){ G.toast = t; G.toastT = secs || 2.6; say(t); }

/* PECK: the chick hops straight up from the path; the first line whose beetle is in its way is the one it pecks */
function fire(){
  if (!G || G.sub !== "live" || G.frozen > 0 || G.bullet.on) return;
  G.bullet.on = true; G.bullet.x = Math.round(G.cx); G.bullet.y = CY - 2; R.sfx("launch");
}
function hitLine(i){
  var L = G.lines[i], p = G.p; G.shots++;
  G.pk = {i: i, x: badgeX(i), y: rowY(i), t: 0, ok: i === p.bug, fresh: true};
  if (i === p.bug){
    G.hits++; G.clears++; G.streak++; L.fixed = true;
    var frac = Math.max(0, 1 - G.prog), pts = TUNE.pts.clear + Math.round(TUNE.pts.speed * frac) + TUNE.pts.streak * Math.min(5, G.streak - 1) + (G.wrongW ? 0 : TUNE.pts.clean);
    if (G.mode === "endless") pts = Math.round(pts * (1 + .05 * G.n));
    G.score += pts; R.sfx("clear"); burst(badgeX(i), rowY(i) + 15, 30); bubble(i, "PECK!", "+" + pts); spark(TG, badgeX(i), rowY(i) + 8, 9);
    if (G.mode === "endless" && G.clears % TUNE.endlessBonus === 0 && G.lives < TUNE.maxLives){ G.lives++; popup(W - 24, 16, "+1 EGG", P.cream); }
    log(true); G.sub = "clear"; G.t = 0; G.bullet.on = false;
    toast("Line " + (i + 1) + " was the bug! " + p.why, TUNE.clearSecs);
  } else {
    G.wrongs++; G.wrongW++; G.streak = 0; L.fine = true; G.flash = i; G.flashT = 1.2; G.score = Math.max(0, G.score - TUNE.pts.wrong);
    G.prog = Math.min(1, G.prog + TUNE.wrongDrop[G.mode]);
    G.away.push({i: i, x: badgeX(i), t: 0});
    R.sfx("wrong"); bubble(i, "MISS", "-" + TUNE.pts.wrong);
    if (G.mode === "normal"){ G.frozen = TUNE.freeze; toast("Line " + (i + 1) + " has no bug. The chick is dizzy for a moment, and the bugs jump ahead.", 2.4); }
    else { G.lives--; if (!RM) G.shake = .25; toast("Line " + (i + 1) + " has no bug. You lose an egg.", 2.2); if (G.lives <= 0){ log(false); G.sub = "breach"; G.t = 0; G.lines[G.p.bug].bug = true; G.endAfter = true; } }
  }
}
function log(ok){ var p = G.p; G.log.push({id: p.id, goal: p.goal, l: p.l, k: p.k, ok: ok, wrong: G.wrongW, stage: G.stage, why: p.why, bad: p.code[p.bug], fix: p.fix, line: p.bug + 1}); }
/* the real bug reached the flag at the end of its bed: it escapes into the garden, and an egg is lost */
function breach(){
  G.breaches++; G.lives--; G.streak = 0; G.lines[G.p.bug].bug = true; log(false); R.sfx("lose"); if (!RM) G.shake = .35;
  G.sub = "breach"; G.t = 0; G.bullet.on = false; G.esc = {i: G.p.bug, x: badgeX(G.p.bug)};
  toast("The bug escaped! It was on line " + (G.p.bug + 1) + ". " + G.p.why, TUNE.breachSecs);
  if (G.lives <= 0) G.endAfter = true;
}
function over(label){
  if (G.sub === "end") return;
  if (G.mode === "timeattack" && label === "ALL CLEAR!" && G.clock > 0){ var tb = 10 * Math.ceil(G.clock); G.score += tb; popup(W / 2, 128, "TIME BONUS +" + tb, P.teal); G.timeBonus = tb; }
  G.end = label; G.sub = "end"; G.t = 0; AFX.musicStop(); R.session.off(); R.sfx(label === "ALL CLEAR!" ? "clear" : "lose");
  say(label === "GAME OVER" ? "Game over." : label === "TIME UP!" ? "Time’s up." : "All waves clear!");
}

/* ---------- one fixed step (1/120 s) ---------- */
function step(dt){
  if (state === "title"){ title.t += dt; return; }
  if (state === "demo"){ demoStep(dt); return; }
  if (state !== "play" || paused || !G) return;
  var k; G.t += dt; if (G.shake > 0) G.shake -= dt; if (G.toastT > 0) G.toastT -= dt; if (G.flashT > 0) G.flashT -= dt;
  particles(dt); steer(dt); looks(dt);
  var sub = G.sub;
  if (sub === "stage"){ if (G.t > TUNE.stageSecs){ G.sub = "intro"; G.t = 0; announce(); } return; }
  if (sub === "intro"){ if (G.t > TUNE.introSecs){ G.sub = "live"; G.t = 0; } return; }
  if (sub === "clear"){ if (G.t > TUNE.clearSecs) nextWave(); return; }
  if (sub === "breach"){ if (G.t > TUNE.breachSecs){ if (G.endAfter) over("GAME OVER"); else nextWave(); } return; }
  if (sub === "end"){ if (G.t > 1.8) results(); return; }
  /* live */
  if (G.mode === "timeattack"){ var before = Math.ceil(G.clock); G.clock -= dt; if (G.clock <= 10 && Math.ceil(G.clock) < before && G.clock > 0) R.sfx("tick"); if (G.clock <= 0){ G.clock = 0; return over("TIME UP!"); } }
  if (G.mode === "normal"){ if (!G.hint && G.t > TUNE.hintAt){ G.hint = true; R.sfx("tick"); } if (!G.tip && G.t > TUNE.tipAt && G.p.tip){ G.tip = true; } }
  if (G.frozen > 0) G.frozen -= dt;
  G.prog = Math.min(1, G.prog + G.speed * dt);
  /* the crawl: a low beat that speeds up in the last stretch */
  var prog = G.prog; G.beat -= dt;
  if (prog > .5 && G.beat <= 0){ G.beat = .95 - .6 * prog; AFX.tone(R.mf([45, 43, 41, 40][G.beatN++ % 4]), 0, .09, "square", .09); }
  if (G.bullet.on){ var b = G.bullet; b.y -= TUNE.bullet * dt;
    for (k = 0; k < G.lines.length; k++){ if (G.lines[k].fine) continue; var by = rowY(k), bx = badgeX(k);
      if (b.y <= by + 12 && b.y >= by + 2 && Math.abs(b.x - bx) <= 7){ b.on = false; hitLine(k); break; } }
    if (b.y < CARD + 40) b.on = false; }
  if (G.sub === "live" && G.prog >= 1) breach();
}
function particles(dt){
  for (var k = 0; k < PARTS.length; k++){ var p = PARTS[k]; if (p.life <= 0) continue; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 110 * dt; }
  for (k = 0; k < POPS.length; k++){ var q = POPS[k]; if (q.life <= 0) continue; q.life -= dt * .9; q.y -= 14 * dt; }
  if (G && G.bub && (G.bub.life -= dt) <= 0) G.bub = null;
}
/* looks only: the chick walks (a little hop each step), rises with its hop, pecks for a moment where it landed, then drops
   back to the path; a beetle on a line that works hops off the bed */
function looks(dt){
  var v = G.vis; v.t += dt;
  var walking = v.mode === "ground" && Math.abs(G.cx - v.lx) > .15; v.walk = walking ? v.walk + dt : 0; v.lx = G.cx;
  if (G.pk) G.pk.t += dt;
  for (var i = G.away.length - 1; i >= 0; i--){ G.away[i].t += dt; if (G.away[i].t > .9) G.away.splice(i, 1); }
  if (G.bullet.on){ v.mode = "hop"; v.x = G.bullet.x; v.y = Math.max(G.fy - 8, G.bullet.y - 12); return; }
  if (v.mode === "hop"){ v.t = 0; v.y0 = v.y;
    if (G.pk && G.pk.fresh){ G.pk.fresh = false; v.mode = "peck"; v.x = G.pk.x; v.y = G.pk.y + 2; } else v.mode = "fall"; }
  if (v.mode === "peck" && G.pk && G.pk.i != null) v.y = rowY(G.pk.i) + 2;
  if (v.mode === "peck" && v.t > .45){ v.mode = "fall"; v.t = 0; v.y0 = v.y; }
  if (v.mode === "fall"){ var f = Math.min(1, v.t / .3); v.y = v.y0 + (CHY - v.y0) * f * f; v.x += (G.cx - v.x) * Math.min(1, dt * 12); if (f >= 1){ v.mode = "ground"; v.y = CHY; } }
  if (v.mode === "ground"){ v.x = G.cx; v.y = CHY; }
}
function steer(dt){
  var mv = (inp.right ? 1 : 0) - (inp.left ? 1 : 0), d = inp.take();
  if (G.frozen > 0) return;
  if (mv || d) G.moved = true;
  if (mv){ G.keyT += dt; G.cx += mv * Math.min(TUNE.keyMax, TUNE.keySpeed + TUNE.keyAccel * G.keyT) * dt; }
  else { G.keyT = 0; if (d) G.cx += d; else if (inp.aimX != null) G.cx += R.clamp(inp.aimX - G.cx, -4, 4);
    /* a gentle pull onto a beetle that's very close, so a thumb doesn't have to be pixel-perfect */
    else if (G.moved && G.lines.length && G.sub === "live"){ for (var i = 0; i < G.lines.length; i++){ if (G.lines[i].fine) continue; var dx = badgeX(i) - G.cx; if (Math.abs(dx) <= TUNE.magnet && Math.abs(dx) > .3){ G.cx += R.clamp(dx, -30 * dt, 30 * dt); break; } } } }
  G.cx = R.clamp(G.cx, 8, W - 8);
}
/* the chick hops along the path to just under that line's beetle */
function aimAt(i){ if (!G || i < 0 || i >= G.lines.length || G.frozen > 0) return; G.cx = badgeX(i); G.moved = true; R.sfx("tick"); }
/* a tap on a line, or its number key: hop there and peck */
function peckLine(i){ if (!G || G.sub !== "live" || G.frozen > 0 || G.bullet.on || i < 0 || i >= G.lines.length || G.lines[i].fine) return; aimAt(i); fire(); }

/* ---------- the how-to demo (15 s): Mugi plays one wave ---------- */
var DEMO_T = 15;
function startDemo(then){
  afterDemo = then; state = "demo"; paused = false; R.play(true); R.unlock();
  var m = "normal"; G = null; newGame(m, [CORE.DEMO]); G.sub = "live"; G.hint = false; G.speed = 0;
  G.cx = 22; G.vis.x = G.vis.lx = 22; demo = {t: 0, fired: false}; setFire(true); screen.fit(); cv.focus({preventScroll: true});
  say("How to play. 1: read the goal. WANT is what the program should show; GOT is what it shows. 2: find the line that makes GOT wrong. 3: tap that line, or press its number, and the chick pecks its bug. Peck the bug before it eats its way to the end of the bed! Press Space to skip.");
}
function demoStep(dt){
  var d = demo; d.t += dt; G.t += dt; particles(dt); looks(dt);
  if (G.toastT > 0) G.toastT -= dt;
  if (d.t > 3) G.hint = true;
  if (!d.fired) G.prog = Math.min(.3, d.t * .03);   /* the bugs crawl a little, eating as they go */
  if (d.t > 5.5 && d.t < 9.6){ var tx = badgeX(1); G.cx += R.clamp(tx - G.cx, -40 * dt, 40 * dt); }
  if (d.t > 9.6 && !d.fired){ d.fired = true; G.bullet.on = true; G.bullet.x = Math.round(G.cx); G.bullet.y = CY - 2; R.sfx("launch"); }
  if (G.bullet.on){ G.bullet.y -= TUNE.bullet * dt; var by = rowY(1); if (G.bullet.y <= by + 12){ G.bullet.on = false; G.lines[1].fixed = true; R.sfx("clear");
    G.pk = {i: 1, x: badgeX(1), y: by, t: 0, ok: true, fresh: true}; burst(badgeX(1), by + 15, 30); bubble(1, "PECK!", "");
    G.toast = "Line 2 was the bug! " + CORE.DEMO.why; G.toastT = 99; } }
  if (d.t > DEMO_T) endDemo();
}
function endDemo(){ if (state !== "demo") return; cfg().seen = true; ICA.save(); demo = null; var t = afterDemo; afterDemo = null; if (t) t(); else toTitle(); }
function demoCaption(){
  var t = demo.t;
  return t < 5.5 ? ["1. READ THE CARD", "WANT: what it should show. GOT: what it shows. The ▪ mark shows a new line."] :
    t < 9.6 ? ["2. FIND THE LINE", "Mgui in GOT comes from line 2. Tap that line."] :
    t < 12.6 ? ["3. PECK!", "The chick hops there and pecks the beetle. Bug fixed!"] :
    ["YOUR TURN!", "Peck the bug before it eats its way to the end of the bed!"];
}

/* ---------- drawing ---------- */
/* two layers: the garden, beds, signs and card on the low-res screen (g = BASE), their text queued in VT323 (hq), and on
   TOP the chick, pops and banners, laid over the sharp text by hiPass() */
function draw(now){
  HQ.length = 0; g = BASE; TG.clearRect(0, 0, W, H);
  if (state === "title"){ drawTitle(now); return; }
  if (!G) return;
  var i;
  SX = 0; SY = 0; if (G.shake > 0 && !RM){ SX = Math.random() < .5 ? -1 : 1; SY = Math.random() < .5 ? -1 : 0; }
  g.save(); g.translate(SX, SY);
  g.drawImage(SP.floor, 0, 0);
  if (G.sub === "stage" || !G.lines.length || rowY(G.lines.length - 1) + BEDH <= POST[1]) g.drawImage(SP.post, POST[0], POST[1]);
  if (G.sub !== "stage") butterflies(now);
  hud(); card(now);
  /* the edge of the path: a row of pebbles */
  g.fillStyle = "#c4a77c"; for (i = 2; i < W - 2; i += 6) g.fillRect(i, DL + 1, 3, 2);
  if (G.sub !== "stage") formation(now);
  bottomBar();
  g.restore();
  /* the top layer */
  g = TG; g.save(); g.translate(SX, SY);
  aimLine(); away(now); flyOff(); escape(); if (state === "demo") demoOverlay(now); chick(now); sparks();
  for (i = 0; i < PARTS.length; i++){ var p = PARTS[i]; if (p.life <= 0) continue; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); }
  for (i = 0; i < POPS.length; i++){ var q = POPS[i]; if (q.life <= 0) continue;
    if (q.box){ var bw = measure(q.t) + 5, bx = Math.round(R.clamp(q.x - bw / 2, 1, W - bw - 1)), by = Math.round(q.y);
      g.fillStyle = INK; g.fillRect(bx - 1, by - 2, bw + 2, 12); g.fillStyle = PAPER; g.fillRect(bx, by - 1, bw, 10); txt(q.t, bx + 3, by, q.c); }
    else txt(q.t, q.x, q.y, q.c, {align: "center", shadow: P.ink}); }
  if (G.bub){ var B = G.bub, Y = rowY(B.i) + 1;
    g.fillStyle = B.bad ? RED : INK; g.fillRect(B.x - 1, Y - 1, B.w + 2, 12); g.fillStyle = PAPER; g.fillRect(B.x, Y, B.w, 10);
    txt(B.t, B.x + 3, Y + 1, B.bad ? RED : INK); }
  if (G.sub === "stage") stageCard();
  else if (G.sub === "intro") big(waveLabel(), P.cream, LANG[G.p.l], DL + 2);
  else if (G.sub === "clear") big(G.wrongW ? "BUG FIXED!" : "BUG SQUASHED!", P.gold, "", DL + 4);
  else if (G.sub === "breach") big(G.endAfter && G.lives <= 0 ? "OUT OF EGGS" : "BUG ESCAPED!", P.pink, "", DL + 4);
  else if (G.sub === "end") big(G.end, G.end === "ALL CLEAR!" ? P.gold : P.pink, "", 150);
  if (paused){ g.fillStyle = "rgba(34,20,14,.85)"; g.fillRect(-2, -2, W + 4, H + 4); }
  g.restore();
}
function pad6(n){ var s = String(n); while (s.length < 6) s = "0" + s; return s; }
function hud(){
  g.fillStyle = INK; g.fillRect(0, 0, W, CARD);
  txt(pad6(G.score), 4, 2, P.gold);
  if (G.mode === "timeattack"){ var s = Math.max(0, Math.ceil(G.clock)); txt(Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + s % 60, W / 2 + 4, 2, s <= 10 ? P.orange : P.cream, {align: "center"}); }
  else if (state !== "demo") txt(waveLabel(), W / 2 + 4, 2, P.cream, {align: "center"});
  /* lives are eggs */
  var max = Math.max(TUNE.lives, G.lives);
  for (var i = 0; i < max; i++) g.drawImage(i < G.lives ? SP.egg : SP.egg0, W - 3 - (max - i) * 7, 3);
}
/* a cream note: dark edge with clipped corners, a pale line along the bottom */
function note(x, y, w, h, fill){
  g.fillStyle = EDGE; g.fillRect(x + 1, y, w - 2, h); g.fillRect(x, y + 1, w, h - 2);
  g.fillStyle = fill || PAPER; g.fillRect(x + 1, y + 1, w - 2, h - 2);
  g.fillStyle = PAPER2; g.fillRect(x + 2, y + h - 2, w - 4, 1);
}
/* the card: GOAL, WANT and GOT (or Mugi's note), and under it the clue note when the wave has one */
function clueLines(p){ return p && p.clue ? wrap(p.clue, 146).slice(0, 2) : []; }
function clueH(p){ var n = clueLines(p).length; return n ? 3 + n * 9 : 0; }
function card(now){
  var y = CARD + 1, p = G.p, cl = clueLines(p);
  if (cl.length){ var cy = y + 38, ch = clueH(p); note(3, cy, W - 6, ch + 1, "#fff3c4");
    var fw = fitWrap(p.clue, 148, ch - 2, 9.5, 6); fw.lines.forEach(function(l, k){ hq(l, W / 2 - l.length * adv(fw.z) / 2, cy + 1 + (ch - 1 - fw.lines.length * fw.z) / 2 + fw.z * (k + .5), fw.z, INK); }); }
  if (G.toast && G.toastT > 0 && G.sub !== "stage"){
    note(3, y, W - 6, 38);
    if (SP.mugi) g.drawImage(SP.mugi, 0, 0, 20, 16, 6, y + 4, 20, 16);
    txt("MUGI", 16, y + 26, BROWN, {align: "center"});
    var f = fitWrap(G.toast, 124, 35, 10, 6.5), y0 = y + 1.5 + (35 - f.lines.length * f.z) / 2;
    f.lines.forEach(function(l, k){ hq(l, 30, y0 + f.z * (k + .5), f.z, k === 0 ? BROWN : INK); });
    return;
  }
  note(3, y, W - 6, 38);
  g.fillStyle = PAPER2; g.fillRect(5, y + 13, W - 10, 1);
  var ws = CORE.wantShow(p), gs = CORE.gotShow(p), h = CORE.hints(p), lit = G.hint;
  var lz = 10, vx = 7 + 5 * adv(lz), vw = W - 6 - vx;
  hq("GOAL", 7, y + 7, lz, BROWN); hq(p.goal, vx, y + 7, fitSize(p.goal.length, vw, lz), INK);
  hq("WANT", 7, y + 20, lz, LEAF); hq("GOT", 7, y + 31.5, lz, RED);
  var z = fitSize(Math.max(ws.length, gs.length), vw, lz);
  function opts(r){ if (!lit || !r) return {}; if (r[1] > r[0]) return {hl: r}; return h.caret ? {caret: r[0]} : {}; }
  hq(ws, vx, y + 20, z, INK, opts(h.a)); hq(gs, vx, y + 31.5, z, INK, opts(h.b));
}
/* the signs' size for this wave: the longest line (or its fix) decides, the same for every sign */
function layout(){
  if (G.lay) return G.lay;
  var n = 0; G.p.code.concat([G.p.fix]).forEach(function(l){ n = Math.max(n, l.length); });
  var z = fitSize(n, XW - 20, 11), w = Math.min(XW, Math.max(64, Math.ceil(n * adv(z)) + 20));
  return (G.lay = {z: z, w: w});
}
/* a wooden sign: st 0 plain, 1 the chick is under its beetle, 2 fixed, 3 works (faded), 4 the bug */
function sign(x, y, w, st){
  var h = 12, edge = st === 1 ? P.gold : st === 2 ? "#5e9e58" : st === 4 ? "#e0583a" : INK;
  g.fillStyle = INK; g.fillRect(x + 6, y + h, 3, 2); g.fillRect(x + w - 9, y + h, 3, 2);
  g.fillStyle = edge; g.fillRect(x, y, w, h); if (st === 1 || st === 2 || st === 4){ g.fillRect(x - 1, y + 1, w + 2, h - 2); g.fillStyle = INK; g.fillRect(x + 1, y + 1, w - 2, h - 2); }
  var inset = st === 1 || st === 2 || st === 4 ? 2 : 1;
  g.fillStyle = st === 3 ? "#eadcc4" : PLANK; g.fillRect(x + inset, y + inset, w - 2 * inset, h - 2 * inset);
  g.fillStyle = st === 3 ? "#f3e9d8" : PLANK_HI; g.fillRect(x + inset, y + inset, w - 2 * inset, 1);
  g.fillStyle = st === 3 ? "#d9c7a8" : PLANK_DK; g.fillRect(x + inset, y + h - inset - 1, w - 2 * inset, 1);
  g.fillStyle = st === 3 ? "#c4b294" : "#8c5c3e"; g.fillRect(x + inset + 1, y + 5, 1, 1); g.fillRect(x + w - inset - 2, y + 5, 1, 1);
}
/* the decoys: a leaf beetle or a roly-poly, by line (looks only) */
function kindOf(i){ return (i + Math.max(0, G.n)) % 2 ? "roly" : "leaf"; }
/* the crawl: crawl 1, idle, crawl 2, idle (frames 1, 0, 2, 0) */
function crawl(t){ return RM || !t ? 0 : [1, 0, 2, 0][Math.floor(t * 7) % 4]; }
/* gold corner brackets around the aimed bug, outlined in ink */
function brackets(bx, by){
  var x0 = bx - 10, x1 = bx + 9, y0 = by + BDY - 1, y1 = by + BDY + 13;
  [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(function(c){
    var x = c[0], y = c[1], dx = c[2], dy = c[3];
    g.fillStyle = INK; g.fillRect(Math.min(x, x + dx * 4) - 1, y - 1, 6, 3); g.fillRect(x - 1, Math.min(y, y + dy * 4) - 1, 3, 6);
    g.fillStyle = P.gold; g.fillRect(Math.min(x, x + dx * 3), y, 4, 1); g.fillRect(x, Math.min(y, y + dy * 3), 1, 4); });
}
/* the flag at the end of a bed (where a bug gets away): a little stake with a pennant, under the sign's row; it waves red
   and gold in the last stretch (and the low beat speeds up) */
function flag(x, by, hot){
  g.fillStyle = INK; g.fillRect(x - 1, by + 13, 3, 10); g.fillStyle = "#8c5c3e"; g.fillRect(x, by + 14, 1, 8);
  var c = hot && !RM && Math.floor(G.t * 4) % 2 ? P.gold : "#e0583a";
  grid(g, x + 2, by + 13, ["KKKK.", "KcccK", "KccK.", "KK..."], {K: INK, c: c});
}
function formation(now){
  var N = G.lines.length, fr = crawl(G.sub === "live" || G.sub === "breach" ? G.t : 0), aim = G.sub === "live" ? aimed() : -1, lay = layout(); G.aim = aim;
  var hot = G.sub === "live" && G.prog > .7;
  for (var i = 0; i < N; i++){
    var L = G.lines[i], by = rowY(i), bx = badgeX(i), t = L.fixed ? G.p.fix : L.t, x0 = bugX(i, 0), x1 = bugX(i, 1);
    bed(by, i);
    /* the crops along this bug's way, nibbled up to where it is now; the flag where the way ends */
    crops(x0 + 6, x1 + 4, by, i % 3, bx); flag(x1 + 12, by, hot);
    var st = L.fixed ? 2 : L.bug ? 4 : i === aim ? 1 : L.fine ? 3 : 0;
    sign(X0, by, lay.w, st);
    hq(t, X0 + 4, by + 6, lay.z, L.fine ? "#8d7a66" : CODE, {code: true, cols: L.fine ? null : codeCols(t, L.fixed ? "#2f5d2a" : CODE)});
    /* fixed or works: a check mark on the sign's right end (the toast says which); the bug is gone */
    if (L.fixed || L.fine){ var ck = X0 + lay.w - 11; g.fillStyle = L.fixed ? "#3f7a46" : "#b9a58a"; g.fillRect(ck, by + 2, 9, 8);
      txt("✓", ck + 5, by + 2, PAPER, {align: "center"}); }
    else if (G.esc && G.esc.i === i){ txt("BUG", x1 - 10, by + 14, P.pink, {align: "right", shadow: P.ink}); }   /* it ran off: escape() draws it */
    else { var kd = L.bug ? "lady" : i === aim ? "gold" : kindOf(i), f = fr;
      /* the one the chick is under: the golden beetle, glistening now and then, in gold corner brackets (a shape, not only a color) */
      if (kd === "gold"){ if (!f && !RM && Math.floor(G.t * 2.5) % 2) f = 3; brackets(bx, by); }
      g.drawImage(SP[kd][f], bx + BDX, by + BDY);
      /* its number on the trail behind it (the flag is in front) */
      txt(L.bug ? "BUG" : String(i + 1), bx - (kd === "gold" ? 11 : 9), by + 14, L.bug ? P.pink : i === aim ? P.gold : P.cream, {align: "right", shadow: P.ink}); }
  }
}
/* the bug that got away: the ladybug scurries past the flag, off the bed and away over the stepping stones, fading out */
function escape(){
  var e = G.esc; if (!e || G.sub !== "breach") return;
  var f = Math.min(1, G.t / 1.6), x = e.x + BDX + 70 * f, y = rowY(e.i) + BDY + 30 * f * f;
  g.globalAlpha = f < .6 ? 1 : Math.max(0, (1 - f) / .4); g.drawImage(SP.lady[crawl(G.t + .01) || 1], Math.round(x), Math.round(y)); g.globalAlpha = 1;
}
/* a few butterflies over the grass, slow and small */
function butterflies(now){
  var t = RM ? 0 : now / 1000;
  [[150, 40, .5, 0], [60, 120, .35, 1], [150, 175, .42, 2]].forEach(function(b, n){
    var x = b[0] + Math.round(Math.sin(t * b[2] + n * 2) * (n === 1 ? 50 : 6)), y = b[1] + Math.round(Math.sin(t * b[2] * 1.7 + n) * 6);
    g.drawImage(SP.bf[n][RM ? 0 : Math.floor(t * 5 + n) % 2], x, y); });
}
/* a bug on a line that works leaves (away from the MISS bubble on the right): a roly-poly rolls up into a ball and rolls
   down off the bed into the grass, bouncing; a leaf beetle hops off to the upper left */
function away(now){
  for (var i = 0; i < G.away.length; i++){ var a = G.away[i], f = a.t / .9, y0 = rowY(a.i) + BDY;
    g.globalAlpha = f < .7 ? 1 : Math.max(0, (1 - f) / .3);
    if (kindOf(a.i) === "roly"){
      if (a.t < .1) g.drawImage(SP.roly[3], Math.round(a.x + BDX), y0);
      else { var r = (a.t - .1) / .8, bx = a.x - 6 - 14 * r, by = y0 + 1 + 46 * r - Math.round(9 * Math.abs(Math.sin(r * 7.5)) * (1 - r));
        g.drawImage(SP.ball[RM ? 0 : 3 - Math.floor(a.t * 14) % 4], Math.round(bx), Math.round(by)); }
    }
    else g.drawImage(SP.leaf[Math.floor(a.t * 12) % 2 + 1], Math.round(a.x + BDX - 60 * f), Math.round(y0 - 26 * Math.sin(Math.PI * Math.min(1, f * 1.4)) - 8 * f)); }
  g.globalAlpha = 1;
}
/* the bug that was pecked: a ladybug peeks out of its shell and flies away, wings fluttering */
function flyOff(){
  var k = G.pk; if (!k || !k.ok || k.t < .12 || k.t > 1.5) return;
  var f = (k.t - .12) / 1.38, x = k.x + BDX + 46 * f, y = rowY(k.i) + BDY - 6 - 60 * f * f - 10 * f;
  g.globalAlpha = Math.max(0, Math.min(1, 1.6 - 1.6 * f)); g.drawImage(SP.lady[RM || Math.floor(k.t * 14) % 2 ? 3 : 0], Math.round(x), Math.round(y)); g.globalAlpha = 1;
}
function aimLine(){
  if (!G.lines.length || (G.sub !== "live" && state !== "demo") || G.vis.mode !== "ground") return;
  var a = state === "demo" ? (Math.abs(badgeX(1) - G.cx) <= 7 ? 1 : -1) : G.aim; if (a < 0) return;
  var top = rowY(a) + BEDH - 1, x = Math.round(G.cx);
  for (var y = CHY - 3; y > top; y -= 4){ g.fillStyle = INK; g.fillRect(x, y, 1, 2); g.fillStyle = P.gold; g.fillRect(x + 1, y, 1, 2); }
}
/* the chick with the Prize Counter hat (shared/prizes.js ICAPrizes.drawWorn) */
function worn(spr, x, y){ var PZ = root.ICAPrizes; if (PZ && PZ.drawWorn) PZ.drawWorn(g, spr, x, y); else g.drawImage(spr, x, y); }
/* peck sparkles from the Prize Counter (shared/prizes.js): a burst where the chick pecks, drawn on the top layer */
function spark(q, x, y, n){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkle) try { PZ.sparkle(q, x, y, {n: n}); } catch(e){} }
function sparks(){ var PZ = root.ICAPrizes; if (PZ && PZ.sparkles) try { PZ.sparkles(g); } catch(e){} }
function chick(now){
  var v = G.vis, x = Math.round(v.x) - 10, y = Math.round(v.y), spr = SP.chick;
  if (v.mode === "ground"){ if (v.walk > 0 && !RM){ var ph = Math.floor(v.walk * 8) % 2; y -= ph ? 2 : 0; spr = ph ? SP.step : SP.chick; } if (G.frozen > 0) spr = SP.bonk; }
  else { g.globalAlpha = .25; g.fillStyle = INK; g.fillRect(Math.round(G.vis.x) - 6, CHY + 19, 12, 1); g.globalAlpha = 1;
    if (v.mode === "hop" || v.mode === "fall") spr = SP.wings; else { spr = SP.happy; if (!RM && Math.floor(v.t * 10) % 2) y += 2; } }
  worn(spr, x, y);
  if (G.frozen > 0 && v.mode === "ground") txt("WAIT", x + 10, y - 16, P.cream, {align: "center", shadow: P.ink});
}
function bottomBar(){
  if (state === "demo"){ return; }
  var lines, tipOn = G.sub === "live" && G.tip;
  if (tipOn) lines = wrap("TIP: " + G.p.tip, 150).slice(0, 2);
  else if (G.sub === "live" && G.n === 0 && G.mode === "normal" && G.t < 10) lines = [R.coarse() ? "Tap a line to hop there." : "Click a line, or press 1–" + G.lines.length + ".", "Peck the bug before it escapes!"];
  else lines = ["STAGE " + G.stage + ": " + CORE.STAGES[G.stage].name];
  var y0 = lines.length > 1 ? BAR + 2 : BAR + 7;
  lines.forEach(function(l, k){ txt(l, W / 2, y0 + k * 10, tipOn ? BROWN : INK, {align: "center"}); });
}
function big(t, col, sub, y){ g.fillStyle = "rgba(59,36,25,.9)"; g.fillRect(0, y - 4, W, sub ? 34 : 22); var sc = R.measure(t, 2) > W - 10 ? 1 : 2; R.text(g, t, W / 2, y, col, {align: "center", scale: sc, shadow: P.ink}); if (sub) txt(sub, W / 2, y + 18, P.cream, {align: "center", shadow: P.ink}); }
function panelBox(x, y, w, h){ g.fillStyle = "rgba(30,18,12,.35)"; g.fillRect(x + 2, y + 2, w, h); note(x - 1, y - 1, w + 2, h + 2); }
function stageCard(){
  var S = CORE.STAGES[G.stage], lines = wrap(S.text, 120), h = 46 + lines.length * 9, y = 80;
  panelBox(14, y, W - 28, h);
  R.text(g, "STAGE " + G.stage, W / 2, y + 5, BROWN, {align: "center", scale: 2});
  g.fillStyle = INK; g.fillRect(14, y + 22, W - 28, 11); txt(S.name, W / 2, y + 24, P.gold, {align: "center"});
  lines.forEach(function(l, k){ txt(l, W / 2, y + 37 + k * 9, P.ink, {align: "center"}); });
}
function demoOverlay(now){
  var c = demoCaption(), lines = wrap(c[1], 112), h = 18 + lines.length * 9, y = Math.max(142, rowY(G.lines.length - 1) + BEDH + 2);
  panelBox(6, y, W - 12, h);
  if (SP.mugi) g.drawImage(SP.mugi, 9, y + 3);
  txt(c[0], 33, y + 3, BROWN); lines.forEach(function(l, k){ txt(l, 33, y + 13 + k * 9, P.ink); });
  /* an arrow at what the caption is about */
  var t = demo.t;
  if (t < 5.5) txt("▲", 140, CARD + 40, P.gold, {shadow: P.ink});
  else if (t < 9.6) txt("◀", X0 + layout().w + 2, rowY(1) + 2, P.gold, {shadow: P.ink});
  txt(R.coarse() ? "TAP TO SKIP" : "SPACE TO SKIP", W / 2, BAR + 7, INK, {align: "center"});
  var w = Math.round((W - 8) * Math.min(1, t / DEMO_T)); g.fillStyle = PAPER2; g.fillRect(4, H - 3, W - 8, 1); g.fillStyle = BROWN; g.fillRect(4, H - 3, w, 1);
}
/* the title: the logo on a cream note, a bed with beetles, a sign with a broken line, the chick and Mugi on the path */
function drawTitle(now){
  g.drawImage(SP.floor, 0, 0); g.drawImage(SP.post, POST[0], POST[1]);
  var t = title.t, fr = RM ? 0 : Math.floor(t * 4) % 2;
  SX = 0; SY = 0;
  g.fillStyle = INK; g.fillRect(0, 0, W, CARD);
  note(14, 14, W - 28, 56);
  R.text(g, "BUG", W / 2, 18, LEAF, {align: "center", scale: 3});
  R.text(g, "HUNT", W / 2, 44, RED, {align: "center", scale: 3});
  titleBirds(t);
  /* a bed with crawling beetles; one of them, red, is the bug */
  var off = RM ? 0 : Math.round(Math.sin(t * 1.2) * 6), by = 76;
  bed(by - 12, 1); crops(16, 130, by - 12, 1, -99);
  var tf = crawl(t), kinds = ["leaf", "roly", "lady", "leaf"];
  for (var i = 0; i < 4; i++) g.drawImage(SP[kinds[i]][tf], 10 + i * 32 + off, by - 12 + BDY);
  /* the broken line on its sign, over its own bed, with the chick pecking its beetle */
  var code = 'print("Helo")', sy = 104, z = 11, sw = Math.max(64, Math.ceil(code.length * adv(z)) + 8);
  bed(sy, 0); crops(16, 130, sy, 0, X0 + sw + 20); sign(X0 + 6, sy, sw, 0); hq(code, X0 + 10, sy + 6, z, CODE, {code: true, cols: codeCols(code, CODE)});
  var peck = !RM && Math.floor(t * 3) % 3 === 0;
  g.drawImage(SP.lady[peck ? 3 : tf], X0 + 6 + sw + 6, sy + BDY);
  worn(peck ? SP.happy : SP.chick, X0 + 6 + sw + 16, sy - 6 + (peck ? 2 : 0));
  if (peck){ g.fillStyle = INK; g.fillRect(X0 + sw + 27, sy - 14, 25, 10); g.fillStyle = PAPER; g.fillRect(X0 + sw + 28, sy - 13, 23, 8); txt("PECK!", X0 + sw + 30, sy - 13, INK); }
  note(14, 138, W - 28, 24);
  txt("One line is broken.", W / 2, 141, INK, {align: "center"});
  txt("Hop there and peck it!", W / 2, 151, BROWN, {align: "center"});
  if (SP.mugi) g.drawImage(SP.mugi, 26, 196);
  /* the start card (Retro.StartCard) on the bottom of the screen: mode, your best and Start */
}
/* two butterflies on the title */
function titleBirds(t){ if (!SP.bf) return; var tt = RM ? 0 : t;
  g.drawImage(SP.bf[0][RM ? 0 : Math.floor(tt * 5) % 2], 6 + Math.round(Math.sin(tt * .5) * 3), 86 + Math.round(Math.sin(tt * .8) * 4));
  g.drawImage(SP.bf[2][RM ? 0 : Math.floor(tt * 5 + 1) % 2], 146 + Math.round(Math.sin(tt * .4) * 4), 170 + Math.round(Math.sin(tt * .7) * 5)); }

/* ---------- page ---------- */
var PAUSE_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>';
var PLAY_SVG = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 3 L17 10 L5 17 Z" fill="currentColor"/></svg>';
function setFire(on){ if (fireBtn) fireBtn.hidden = !on; }   /* the PECK button (id "fire") */
function setPaused(b){
  if (state !== "play" || !G || G.sub === "end") b = false;
  if (paused === b) return; paused = b; var pz = document.getElementById("pz"), mn = document.getElementById("menu");
  if (pz){ pz.setAttribute("aria-pressed", String(b)); pz.setAttribute("aria-label", b ? "Resume" : "Pause"); pz.innerHTML = b ? PLAY_SVG : PAUSE_SVG; }
  if (mn){ mn.innerHTML = b ? menuHTML() : ""; mn.hidden = !b; }
  setFire(!b);
  if (b){ R.sfx("pause"); AFX.musicStop(); R.session.off(); inp.left = inp.right = false; say("Paused."); var rb = document.getElementById("resume"); if (rb) rb.focus({preventScroll: true}); }
  else { inp.take(); R.session.on(); AFX.musicStart(song()); say("Game resumed."); cv.focus({preventScroll: true}); }
}
function howHTML(){
  return '<p class="rg-keys">' + (R.coarse() ? '<b>Tap a line</b>: the chick hops there and pecks its beetle. Read first, because pecking a line that works costs points (and an egg in Time Attack and Endless).' :
    'Click a line, or press <kbd>1</kbd>–<kbd>4</kbd>: the chick hops there and pecks its beetle. You can also walk with the mouse or the <kbd><span aria-hidden="true">←</span><span class="sr-only">left arrow</span></kbd> <kbd><span aria-hidden="true">→</span><span class="sr-only">right arrow</span></kbd> keys and press <kbd>Space</kbd> to peck.') + ' <kbd>P</kbd> pauses.</p>';
}
function menuHTML(){
  return '<div class="in" role="group" aria-labelledby="mnt"><h2 id="mnt">PAUSED</h2>' +
    '<button class="btn primary" id="resume"><span aria-hidden="true">▶ </span>Resume</button>' + howHTML() +
    '<p class="rg-keys">Read the card: <b>GOAL</b> says what the program is for, <b>WANT</b> is what it should show, <b>GOT</b> is what it shows. Peck the bug on the one line that makes GOT wrong, before it eats its way to the end of the bed.</p>' +
    '<div class="mrow"><button class="btn" id="quit">Game menu</button><a class="btn" href="index.html" id="back2" aria-label="Back to the Arcade"><span aria-hidden="true">‹ </span>Arcade</a></div></div>';
}
/* taps: the title screen starts; in a game a tap or click on a line (its sign, bed or beetle) sends the chick under it and
   she pecks at once. Space (or a click off the lines, with a mouse) pecks where she stands. */
var nudgeAt = 0, downAt = null;
function tapAt(i){
  R.unlock();
  if (state === "title") return;   /* the start card's Start button starts a game */
  if (state === "demo"){ endDemo(); return; }
  if (state !== "play" || paused || !G) return;
  if (G.sub === "stage" && G.t > .6){ G.t = TUNE.stageSecs; return; }
  if ((G.sub === "clear" || G.sub === "breach") && G.t > 1.2){ G.t = 99; return; }
  if (i.key){ fire(); return; }
  if (G.sub === "live" && downAt){ var sp = screen.toScreen(downAt.x, downAt.y), hitL = -1;
    for (var k = 0; k < G.lines.length; k++){ var ry = rowY(k); if (sp.y >= ry - 3 && sp.y <= ry + BEDH) hitL = k; }
    if (hitL > -1 && !G.lines[hitL].fine){ peckLine(hitL); return; } }
  if (i.mouse){ fire(); return; }
  if (G.sub === "live" && performance.now() - nudgeAt > 4000){ nudgeAt = performance.now(); toast("Tap a line to hop there and peck its beetle.", 2); }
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
var startCard = null;
function panelTitle(){
  var m = modeOf(), row = MODES.filter(function(x){ return x[0] === m; })[0], best = AFX.top(store(), BOARD[m]);
  document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML =
    '<div><h2 id="md-l">Mode</h2></div><div class="segs" role="group" aria-labelledby="md-l">' + MODES.map(function(x){ return '<button type="button" data-bmode="' + x[0] + '" aria-pressed="' + (x[0] === m) + '">' + x[1] + '</button>'; }).join("") + '</div>' +
    '<p class="rg-hint" id="mdh" aria-live="polite">' + esc(row[2]) + '</p>' +
    '<div class="rg-best" id="best"><span>MUGI’S BEST <b>' + AFX.num(mugiTop(BOARD[m])) + '</b></span>' + (best != null ? '<span>YOUR BEST ' + AFX.num(best) + '</span>' : '') + '</div>' +
    '<div class="rg-go"><button class="btn primary" id="start">START<span aria-hidden="true"> ▶</span></button><button class="btn" id="how">How to play</button></div>' +
    '<p class="intro">Each wave is a tiny program with <b>one broken line</b>. The card says the <b>GOAL</b>, what the program should show (<b>WANT</b>) and what it really shows (<b>GOT</b>). Find the line that makes GOT wrong, <b>hop there and peck its bug</b>. The bugs crawl along their beds, eating the crops: peck the bug before it eats its way to the end of the bed! No coding needed: just compare carefully!</p>' +
    '<div class="rg-opts">' + R.crtOpt(crtOn()) + '</div>' + howHTML();
  if (startCard) startCard.refresh();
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
  var line = first ? "First score saved! Play again to beat it." : isBest ? "New best! You’ve got a real eye for bugs." : grade === "S" ? "Every bug on the first peck. You debug like a pro!" :
    grade === "A" ? "Sharp eyes! You read the output like a pro." : grade === "B" ? "Nice hunting. The notes above explain the tricky ones." : "Good practice. Compare WANT and GOT slowly, then try again.";
  /* notes: topics you slipped on first, then the rest in the order played; one note per lesson, three at most */
  var order = [], seen = {};
  G.log.filter(function(x){ return !x.ok || x.wrong; }).concat(G.log).forEach(function(x){ if (!seen[x.k]){ seen[x.k] = 1; order.push(x.k); } });
  var byL = [], idx = {};
  order.forEach(function(k){ var L = CORE.LEARN[k]; if (idx[L.l] == null){ idx[L.l] = byL.length; byL.push({l: L.l, lt: L.lt, t: [L.t]}); } else byL[idx[L.l]].t.push(L.t); });
  var notes = byL.slice(0, 3).map(function(L){ return '<li>' + esc(L.t.join(" ")) + ' <a href="../quests/index.html#' + L.l + '">' + esc(L.lt) + '</a></li>'; }).join("");
  var rows = G.log.map(function(x){
    var res = x.ok ? '<span class="ok"><span aria-hidden="true">✓ </span>' + (x.wrong ? (x.wrong + 1) + " pecks" : "1st peck") + '</span>' : '<span class="no"><span aria-hidden="true">✗ </span>escaped</span>';
    return '<div class="rg-rule"><span class="sw bh-lang" aria-label="' + LANG[x.l] + '">' + (x.l === "py" ? "PY" : x.l.toUpperCase()) + '</span><span>' + esc(x.goal) +
      '<span class="bh-fix"><span><b aria-hidden="true">✗</b> <span class="sr-only">Broken line: </span><s>' + codeHTML(x.bad) + '</s></span><span><b aria-hidden="true">✓</b> <span class="sr-only">Fixed line: </span>' + codeHTML(x.fix) +
      (x.bad.trim() === x.fix.trim() ? ' <em>' + (x.fix.length > x.bad.length ? '<span aria-hidden="true">→ </span>move this line right (indent)' : '<span aria-hidden="true">← </span>move this line left') + '</em>' : '') + '</span></span></span>' + res + '</div>'; }).join("");
  var brow = AFX.board(st, key).slice(0, 4), base = "../";
  var board = '<div class="rg-board" aria-label="Top five"><h3>BUG HUNT · ' + esc(MODES.filter(function(m){ return m[0] === G.mode; })[0][1].toUpperCase()) + ' · TOP 5</h3>' +
    AFX.boardRows(st, key, entry, base) + '</div>';
  var label = G.mode === "endless" ? "ENDLESS · " + G.clears + " BUGS" : G.mode === "timeattack" ? "TIME ATTACK" : "NORMAL";
  document.getElementById("cab").hidden = true; document.getElementById("pz").hidden = true;
  document.getElementById("panel").innerHTML = ""; document.getElementById("panel").hidden = true;
  document.getElementById("res").innerHTML = '<section class="rg-res" aria-labelledby="rh"><h2 class="rt" id="rh">BUG HUNT · ' + esc(label) + '</h2>' +
    (first ? '<div class="newhi">FIRST SCORE SAVED!</div>' : isBest ? '<div class="newhi">NEW HIGH SCORE!</div>' : '') +
    '<div class="grow"><div class="grade"><span class="sr-only">Grade </span>' + grade + (grade === "S" ? '<span class="sr-only">, the top grade</span>' : '') + '</div><div class="final">SCORE<b>' + AFX.num(G.score) + '</b>' +
    G.clears + ' of ' + waves + ' bugs fixed · accuracy ' + acc + '%' + (G.timeBonus ? '<br>time bonus +' + AFX.num(G.timeBonus) : '') + '</div></div>' +
    '<div class="rg-rules"><h3>YOUR WAVES</h3>' + rows + '</div>' +
    '<div class="rg-learn"><h3>WHAT YOU LEARNED</h3><ul>' + notes + '</ul></div>' + board +
    '<div class="mline"><img src="' + base + 'shared/mascot/pixel/mugi-px-' + mood + '.webp" alt=""><p><b>Mugi:</b> ' + esc(AFX.mugiSay(st, key, G.score, line)) + '</p></div>' +
    '<div class="row"><button class="btn primary" id="again">Play again</button><a class="btn" href="index.html" id="done">Done</a></div>' + R.session.card(base) + '</section>';
  say("Results. Score " + G.score + ". You fixed " + G.clears + " of " + waves + " bugs. Accuracy " + acc + " percent.");
  var a = document.getElementById("again"); if (a) a.focus({preventScroll: true});
  window.scrollTo(0, 0);
}
/* code on the results: leading spaces shown as dots, as in the game, so an indentation fix is visible */
function codeHTML(l){ var n = 0; while (l[n] === " ") n++; return (n ? '<i class="bh-ind" aria-hidden="true">' + new Array(n + 1).join("·") + '</i><span class="sr-only">' + n + ' spaces, </span>' : '') + esc(l.slice(n)); }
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
    '<div class="rg-cab" id="cab"><div class="rg-scr" id="scr"><canvas id="cv" tabindex="0" role="img" aria-label="Bug Hunt game screen. Each wave is read out: the goal, what the program should show, what it shows, and its lines. Press a line number to peck that line, P to pause." aria-describedby="live"></canvas><div class="crt" aria-hidden="true"></div>' +
    '<button type="button" class="bh-fire" id="fire" aria-label="Peck" hidden>PECK</button><div class="rg-menu" id="menu" hidden></div></div></div>' +
    '<p class="sr-only" id="live" aria-live="polite"></p>' +
    '<section class="rg-panel" id="panel"></section><div id="res"></div>';
  cv = document.getElementById("cv"); scr = document.getElementById("scr"); live = document.getElementById("live"); fireBtn = document.getElementById("fire");
  var cab = document.getElementById("cab");
  /* a tall phone used to show an empty dark band under the 160 x 240 garden: the canvas now grows taller (up to 320) to
     fill the screen, and the extra rows are more garden below the path (owner, 14 Dec 2026). Everything else keeps its
     place, measured from the top. */
  (function(){ var r = cab.getBoundingClientRect(), aw = r.width || window.innerWidth, ah = window.innerHeight - (r.top + window.scrollY) - 12;
    if (aw > 0 && ah > 0) H = Math.max(240, Math.min(320, Math.floor(W * ah / aw))); })();
  thumb = {fit: function(){}, set: function(){}};   /* no thumb strip: a tap on a line hops there and pecks */
  screen = R.Screen(cv, W, H, {box: scr, thumb: 0, overlays: [scr.querySelector(".crt")], onFit: function(){ thumb.fit(); },
    maxH: function(){ var top = cab.getBoundingClientRect().top + window.scrollY; return Math.max(320, window.innerHeight - top - 28); }});   /* the same as every retro game (one size for all) */
  g = BASE = screen.ctx; TOP = document.createElement("canvas"); TOP.width = W; TOP.height = H; TG = TOP.getContext("2d"); TG.imageSmoothingEnabled = false; sprites();
  if (document.fonts && document.fonts.load) document.fonts.load('20px "VT323"').then(fontsReady, function(){});
  /* the control zone: the path and the strip under the screen (a slide walks the chick); a tap on a line sends her under it */
  inp = R.Input(scr, screen, {zone: 199 / H, sens: 1.1, onTap: tapAt, onKey: function(k){
    if (k === " " || k === "Spacebar" || (k === "Enter" && document.activeElement === cv)){ if (document.activeElement && document.activeElement.tagName === "BUTTON" && document.activeElement !== cv && document.activeElement !== fireBtn) return false; tapAt({key: true, tap: true}); return true; }
    if ((k === "p" || k === "P" || k === "Escape") && state === "play"){ setPaused(!paused); return true; }
    if (/^[1-4]$/.test(k) && state === "play" && !paused && G && G.sub === "live"){ peckLine(+k - 1); return true; }
    return false; }});
  scr.addEventListener("pointerdown", function(e){ downAt = {x: e.clientX, y: e.clientY}; });
  /* PECK: pointerdown, so a thumb tap pecks at once */
  fireBtn.addEventListener("pointerdown", function(e){ e.preventDefault(); R.unlock(); if (state === "demo"){ endDemo(); return; } if (state === "play" && !paused && G){ if ((G.sub === "clear" || G.sub === "breach") && G.t > 1.2) G.t = 99; else if (G.sub === "stage" && G.t > .6) G.t = TUNE.stageSecs; else fire(); } });
  fireBtn.addEventListener("click", function(e){ if (e.detail === 0 && state === "play" && !paused) fire(); });
  startCard = R.StartCard(scr, cv, {
    groups: function(){ return [{label: "Mode", opts: MODES.map(function(x){ return [x[0], x[1]]; }), cur: modeOf(), set: function(m){ setMode(m); panelTitle(); }}]; },
    hint: function(){ return MODES.filter(function(x){ return x[0] === modeOf(); })[0][2]; },
    note: function(){ var b = AFX.top(store(), BOARD[modeOf()]); return b != null ? "Your best: " + AFX.num(b) : ""; },
    start: function(){ start(); }});
  loop = R.Loop(step, function(t){ draw(t); screen.present(); startCard.frame(state === "title"); hiPass(); if ((state === "play" || state === "demo") && G) thumb.set(G.cx / W); }); loop.start();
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
  _badge: function(i){ return badgeX(i); }, _row: function(i){ return rowY(i); }, _bedH: BEDH, _escape: function(){ return G && G.esc; }, _wrap: wrap, _demo: function(){ return demo; }, _start: start, _skipDemo: endDemo,
  _new: function(mode){ cfg().seen = true; setMode(mode); start(); },
  /* runs the game without drawing, as fast as it goes, with bot(G, dt) called every step */
  _run: function(secs, bot){ var n = Math.round(secs * 120); for (var k = 0; k < n && (state === "play" || state === "demo"); k++){ if (bot) bot(G, 1 / 120); step(1 / 120); } return state; }};
R.bindSettings();
})(typeof window !== "undefined" ? window : null);

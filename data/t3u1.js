/* Data Literacy · Unit 1 · Reading numbers critically */
ICA.addUnit({
  id:"t3u1", track:"t3", n:1, title:"Reading numbers critically", icon:"🔢",
  apps:{ms:"Excel", google:"Google Sheets", libre:"LibreOffice Calc", apple:"Numbers"},
  blurb:"Learn the questions that turn a number in a headline, a report or a spreadsheet into something you can judge. Percent of what? Compared with what? Out of how many? Which average? How big in real terms? How sure? Who is missing? Every lesson has you calculate and type formulas yourself, and almost everything works on a phone. The spreadsheet steps use the basics taught in Digital Foundations Unit 9.",
  goals:[
    "Work out percentages and percent changes, and tell a percentage-point change from a percent change",
    "Chain and reverse percent changes with multipliers, and turn counts into fair rates",
    "Translate relative changes and relative risks into absolute numbers, including the number needed to treat",
    "Find the mean, median and mode, and spot averages that mislead: skew, averages of averages and Simpson’s paradox",
    "Work out what a positive test result really means, using base rates and natural frequencies",
    "Put numbers in context: big numbers per person, money adjusted for inflation, uncertainty in estimates, and who is missing from the data"
  ],
  read:[
    {book:"ostat", where:"Chapter 2, Section 2.5 “Measures of the Center of the Data” and Section 2.6 “Skewness and the Mean, Median, and Mode”; Chapter 3, Section 3.4 “Contingency Tables” and Section 3.5 “Tree and Venn Diagrams”"},
    {book:"openintro", where:"Chapter 3, Section 3.2 “Conditional probability” (subsections “Tree diagrams” and “Bayes’ Theorem”)", note:"Uses probability notation; Lessons 7 and 8 teach the same reasoning with natural frequencies first."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Percent of what? ===================== */
  {id:"t3u1-l1", title:"Percent of what? Percentages and percentage points", minutes:85,
   hook:{q:"At a town meeting, 8 of the 20 people volunteered to help. In a city vote, 800,000 of 2 million people voted yes. Which is the bigger percentage?", options:["The town meeting","The city vote","They are the same","You can’t compare them"], answer:2, reveal:"**They are the same: 40%.** 8 ÷ 20 = 0.4 and 800,000 ÷ 2,000,000 = 0.4. A percentage tells you the size of the slice, not the size of the whole. So the first question about any percentage is: **40% of what?** This lesson starts there."},
   goals:[
     "Turn a count into a percentage, and move between percents and decimals",
     "Say what a percentage is a percentage of: its denominator",
     "Work out a percent change by hand and with a spreadsheet formula",
     "Tell a change in percentage points from a change in percent"
   ],
   learn:[
    {h:"Percent means “out of 100”", body:[
      {lead:"“Percent” means “per hundred”. 40% means 40 out of every 100."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice is four **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**. You need a calculator (your phone has one) and a spreadsheet app, such as the free Google Sheets app. New to spreadsheets? Digital Foundations Unit 9 teaches the basics. This lesson shows the two phone skills the unit uses: copying a formula down and showing a number as a percentage.",
      "To turn a count into a percentage, divide the part by the whole. Then multiply by 100.",
      {ex:"8 of the 20 people at a meeting volunteered.\n\nStep 1, divide the part by the whole: 8 ÷ 20 = 0.4\nStep 2, multiply by 100:            0.4 × 100 = 40\nAnswer: 40% volunteered.", label:"Worked example: from a count to a percentage", mono:true},
      "The number you divide by, here the 20 people, is the [[denominator]]. It is the whole that the percentage is a share of. Every percentage has one, even when nobody tells you what it is.",
      "The same share can be written in three ways. To go from a percent to a decimal, divide by 100 (move the decimal point two places to the left). To go back, multiply by 100.",
      {table:[
        ["Percent","Decimal","“1 in …”"],
        ["50%","0.5","1 in 2"],
        ["25%","0.25","1 in 4"],
        ["10%","0.1","1 in 10"],
        ["4%","0.04","1 in 25"],
        ["0.5%","0.005","1 in 200"]
      ]},
      {tip:"A spreadsheet cell that shows 40% holds the number 0.4. The % sign is only a display format. You use this fact in Lesson 2."},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Use your phone’s calculator. Write down each answer, then compare with the answers on the next card.",
      {ex:"a) 9 of the 36 members of a club voted yes. What percentage is that?\nb) 3 of 120 parcels arrived late. What percentage is that?\nc) Write 15% as a decimal.\nd) Write 0.5% as a decimal.", label:"Your turn 1", mono:true}
    ]},
    {h:"Percent of what?", body:[
      {h:"Answers to Your turn 1"},
      {table:[
        ["Question","Working","Answer"],
        ["a) 9 of 36","9 ÷ 36 = 0.25, then × 100","25%"],
        ["b) 3 of 120","3 ÷ 120 = 0.025, then × 100","2.5%"],
        ["c) 15%","15 ÷ 100","0.15"],
        ["d) 0.5%","0.5 ÷ 100","0.005"]
      ]},
      "If you got 400 for a), you divided the whole by the part (36 ÷ 9 = 4). Always divide the **part** by the **whole**.",
      "A percentage tells you the size of a slice, not the size of the whole. 40% of 20 people is 8 people. 40% of 2 million people is 800,000. So the first question to ask about any percentage is: **percent of what?**",
      {list:[
        "“30% of users prefer the new design.” 30% of all users, or of the 50 people who answered a pop-up survey?",
        "“Sales up 200%!” Up from what? From 1 sale to 3 sales is up 200%.",
        "“Only 12% of the budget goes on staff.” Which budget, and for which year?"
      ]},
      {tip:"When you can, find the count behind a percentage and write both: “40% (8 of 20 people)”. This is a good habit in your own reports too."},
      {h:"Your turn 2 · works on a phone · about 15 minutes"},
      "Open a blank spreadsheet, or the Formula Lab’s practice sheet (link below). Type this small monthly budget: `Item` in A1 and `Amount` in B1, then `Rent` 600, `Food` 450, `Transport` 150 and `Other` 300 in rows 2 to 5. In A6 type `Total`, and in B6 type `=SUM(B2:B5)`.",
      "In C2 type `=B2/$B$6`. Then **fill it down** to C5: copy C2 into C3, C4 and C5. In each copy, B2 moves down one row (B3, B4, B5). The `$` signs lock the total, so every row still divides by B6.",
      {h:"On a phone: fill down and show a percentage"},
      {list:[
        "**Google Sheets app.** Fill down: tap C2, tap it again and choose **Copy**. Tap C3, drag the blue dot down to C5, tap the selection and choose **Paste**. Percent: select C2:C5, tap **Format** (the “A” icon), then **Cell** > **Number format** > **Percent**.",
        "**Excel app.** Fill down: tap C2 and choose **Copy**. Tap C3, drag the round handle down to C5, then tap **Paste**. Percent: select C2:C5, open the menu with the pencil-and-A icon, then **Home** > **Number Format** > **Percentage**.",
        "**Formula Lab practice sheet.** Tap C2. Choose **Show as** > **Percent**. Then tap **Copy down ↓** three times. Each tap copies the cell one row down."
      ]},
      "Want more on the `$` signs? See Digital Foundations Unit 9, lesson “Copying formulas: relative and absolute references”.",
      {ex:"B6:  1500\nC2:  0.4\nC3:  0.3\nC4:  0.1\nC5:  0.2", label:"Expected result (as plain numbers)", mono:true},
      "Shown as percentages, C2:C5 read 40%, 30%, 10% and 20%. The four shares add up to 100%, because each amount is a share of the same whole. Keep this spreadsheet open: you use it again in Your turn 3.",
      {lab:"practice", t:"Your turn 2: shares of a budget (practice sheet)"},
      {lab:"fl-share", t:"More practice: shares of a total in the Formula Lab (works on a phone)"}
    ]},
    {h:"Percent change", body:[
      "When a number changes, the **percent change** compares the change with where it started. It is also called the [[relative-change|relative change]].",
      {ex:"percent change = (new − old) ÷ old × 100", label:"The formula", mono:true},
      {ex:"A bus fare rises from 2.00 to 2.50.\n\nStep 1, the change:            2.50 − 2.00 = 0.50\nStep 2, divide by the old value: 0.50 ÷ 2.00 = 0.25\nStep 3, multiply by 100:         0.25 × 100 = 25\nThe fare rose 25%.", label:"Worked example: a percent change", mono:true},
      "The plain difference, 0.50, is the [[absolute-change|absolute change]]. It is in the same units as the fare. The 25% is the relative change.",
      "Always divide by the **old** value, the one you started from. Dividing by the new value is the most common mistake: 0.50 ÷ 2.50 = 0.2, which gives a wrong 20%.",
      "A fall gives a negative answer. A price that drops from 50 to 40 changes by (40 − 50) ÷ 50 = −0.2. That is a fall of 20%.",
      {ex:"Old value in B2, new value in C2:\n\n=(C2-B2)/B2", label:"Percent change in a spreadsheet", mono:true},
      "The parentheses matter. A spreadsheet divides before it subtracts. Without them, `=C2-B2/B2` works out `B2/B2` first. That is always 1, so the formula just takes 1 away from C2. With 2 in B2 and 2.5 in C2 it gives 1.5 instead of 0.25.",
      {lab:"fl-order", t:"Practice: parentheses make one part happen first (Formula Lab, works on a phone)"},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "In the same spreadsheet, type `Item`, `Old` and `New` in E1, F1 and G1, and `Change` in H1. Then type three rows: `Bus fare` 2 and 2.5; `Rent` 800 and 840; `Coffee` 4 and 3.6. (In the practice sheet, tap **+ Column** three times first, to add columns G, H and I.)",
      "In H2 type `=(G2-F2)/F2` and fill it down to H4, as in Your turn 2.",
      {ex:"H2:  0.25    (the fare rose 25%)\nH3:  0.05    (the rent rose 5%)\nH4:  -0.1    (the coffee fell 10%)", label:"Expected result", mono:true},
      "Now type the wrong formula `=G2-F2/F2` in I2. It shows 1.5. Delete it again. If you show H2:H4 as percentages, they read 25%, 5% and −10%."
    ]},
    {h:"Percentage points and percent", body:[
      "When the thing that changes is already a percentage, there are two honest ways to describe the change.",
      {list:[
        "The **absolute change**, in [[percentage-point|percentage points]]: new − old. An unemployment rate that goes from 4% to 5% rises by **1 percentage point**.",
        "The **relative change**, in percent: (new − old) ÷ old. From 4% to 5% is (5 − 4) ÷ 4 = 0.25, a rise of **25%**."
      ]},
      "Both are true. A careful report says which one it means. “Points” means you subtracted. “Percent” means you divided by the starting value.",
      {ex:"Turnout at a local election was 60%. A report says turnout “fell 10%”.\n\nIf it means 10 percentage points: 60 − 10 = 50%\nIf it means 10 percent:          60 × 0.90 = 54%\n\nThe two readings differ by 4 points. In a big town, that is thousands of voters.", label:"Worked example: an unclear “fell 10%” (invented figures)", mono:true},
      "Relative change also depends on the direction. From 4% to 5% is a 25% rise. From 5% back to 4% is (4 − 5) ÷ 5 = −0.2, a **20%** fall. The gap is 1 point both times, but the starting value is different.",
      {key:"Use points for the gap between two percentages. Use percent for the change compared with where you started. If a source says “up 3%” about something that is already a percentage, ask which one it means."},
      {h:"Your turn 4 · works on a phone · about 6 minutes"},
      "For each change, write the change in percentage points and the change in percent. Then compare with the answers on the next card.",
      {ex:"a) A savings rate goes from 12% to 15%.\nb) A club’s share of members under 30 goes from 50% to 45%.", label:"Your turn 4", mono:true}
    ]},
    {h:"Percentages that don’t add up to 100", body:[
      {h:"Answers to Your turn 4"},
      {table:[
        ["Change","Points","Percent"],
        ["a) 12% → 15%","15 − 12 = +3 points","3 ÷ 12 = +25%"],
        ["b) 50% → 45%","45 − 50 = −5 points","−5 ÷ 50 = −10%"]
      ]},
      "Shares of one whole add up to 100%, like the budget in Your turn 2. Some percentages are not meant to add up to 100 at all:",
      {list:[
        "**Choose-all-that-apply questions.** If people could check several reasons, the shares can add up to 160%. Each share is out of all the people who answered, and one person can be in several.",
        "**Rounding.** Three equal groups each round to 33%, for a total of 99%. That is honest rounding, not a mistake.",
        "**Different wholes.** “40% of women and 30% of men” can’t be added into 70% of anything."
      ]},
      {h:"Common mistakes"},
      {list:[
        "**Dividing the whole by the part.** 36 ÷ 9 = 4 is not a percentage. Part ÷ whole: 9 ÷ 36 = 0.25.",
        "**Dividing by the new value** in a percent change. Always divide by the starting value.",
        "**Calling points “percent”.** From 20% to 25% is 5 points, but a 25% rise.",
        "**Forgetting the parentheses** in `=(C2-B2)/B2`."
      ]},
      {key:"When in doubt, go back to the counts: how many, out of how many. Percentages are summaries of counts, and the counts always show the denominator."}
    ]}
   ],
   try:[
    {id:"t3u1-l1-x8", after:1, type:"number", q:"A choir has 60 members. 27 of them came to the last practice. What percentage of the members came?", answer:45, tol:0.1, unit:"%", why:"Part ÷ whole: 27 ÷ 60 = 0.45. Multiply by 100: 45%.", wrongs:[
      {v:0.45, tol:0.001, why:"0.45 is the share as a decimal. Multiply by 100 to write it as a percentage: 45%."},
      {v:222.2, tol:0.5, why:"You divided the whole by the part (60 ÷ 27). Divide the part by the whole: 27 ÷ 60."},
      {v:33, tol:0.1, why:"33 is the number who didn’t come (60 − 27). The question asks what share came: 27 ÷ 60 = 45%."}
    ]},
    {id:"t3u1-l1-x1", after:1, type:"mcq", q:"A survey finds that 45% of people who answered prefer evening classes. Which piece of information do you most need before you can judge this claim?", options:[
      {t:"Who answered and how many: the denominator", ok:true, why:"Right. 45% of 20 volunteers who saw a poster is very different from 45% of 2,000 randomly chosen residents. The percentage only means something once you know what it is a percentage of."},
      {t:"Whether 45% is rounded", why:"Rounding changes the figure by less than one point. It matters far less than knowing who the 45% are 45% of."},
      {t:"Whether the result is written as 45% or 0.45", why:"These are the same number written two ways. The format doesn’t affect whether the claim is meaningful."},
      {t:"Nothing: 45% is close to half, so the claim is clear", why:"A percentage without its denominator can describe 9 people or 900,000. Being close to half doesn’t tell you who was asked."}
    ]},
    {id:"t3u1-l1-x9", after:2, type:"number", q:"A monthly phone plan goes up from 25 to 30. By what **percent** did the price rise?", answer:20, tol:0.1, unit:"%", why:"The change is 30 − 25 = 5. Divide by the old price: 5 ÷ 25 = 0.2. Multiply by 100: a 20% rise.", wrongs:[
      {v:5, tol:0.01, why:"5 is the change in money (the absolute change). The question asks for the percent change: 5 ÷ 25 = 20%."},
      {v:16.7, tol:0.1, why:"You divided by the new price (5 ÷ 30). Percent change divides by the starting price: 5 ÷ 25 = 20%."},
      {v:120, tol:0.1, why:"30 is 120% *of* 25. The **rise** is the part above 100%: 20%."}
    ]},
    {id:"t3u1-l1-x2", after:4, type:"number", q:"A country’s youth unemployment rate falls from 8% to 6%. By what **percent** did the rate fall? (Give a positive number.)", answer:25, tol:0.1, unit:"%", why:"Relative change = (new − old) ÷ old = (6 − 8) ÷ 8 = −0.25, a fall of 25%. The gap itself is 2 percentage points; the percent change compares that gap with the starting value of 8.", wrongs:[
      {v:2, tol:0.1, why:"2 is the change in **percentage points** (8 − 6). The question asks for the percent change, which divides the 2-point fall by the starting rate of 8."},
      {v:33.3, tol:0.5, why:"You divided by the new value (2 ÷ 6). Percent change always divides by the **starting** value: 2 ÷ 8."},
      {v:75, tol:0.1, why:"6 is 75% *of* 8, so the rate is now three-quarters of what it was. The **fall** is the other quarter: 25%."}
    ]},
    {id:"t3u1-l1-x7", after:4, type:"explain", q:"A news site says a party’s vote share “rose 5%” when it went from 20% to 25%. Explain why that wording is unclear, and give the two honest ways to describe the change.", hint:"One way subtracts; the other divides by where it started.", model:"From 20% to 25% the gap is 25 − 20 = **5 percentage points**: points measure the difference between two percentages. The relative change is that gap divided by the starting value, 5 ÷ 20 = 0.25, a **25% rise**. “Rose 5%” could mean either reading, and as a percent change it’s wrong. A careful writer says “up 5 percentage points” or “up 25%”, so readers know which denominator is meant.", points:["Gives the 5 percentage-point gap (25 − 20)", "Gives the 25% relative change (5 ÷ 20)", "Explains that points subtract, while percent divides by the starting value", "Suggests clear wording that says which one is meant"]},
   ],
   apply:{intro:"Use percentages on numbers from your own life. Both tasks work on a phone.", tasks:[
     {t:"Shares of your week (works on a phone, about 15 minutes)", app:{all:[
       "A week has 168 hours. In a new sheet, list five things you spend time on in a normal week, with hours in column B: sleep, work or study, travel, screens, and everything else. Make the “everything else” row whatever is left, so the hours add up to 168.",
       "In B7 type `=SUM(B2:B6)`. It should show 168.",
       "In C2 type `=B2/$B$7`, fill it down to C6, and show C2:C6 as percentages (the phone steps are in Your turn 2).",
       "Check: the shares add up to 100%. For example, 56 hours of sleep is 56 ÷ 168 = 0.333, so 33.3%."
     ]}, write:"Your biggest share, as a count and a percentage: “Sleep: 56 of 168 hours (33%)”"},
     {t:"Find a percentage in the news (works on a phone, about 15 minutes, optional)", how:[
       "Find one news story, report or advert that uses a percentage.",
       "Write down: percent of what (the denominator)? Is a change given in points or in percent? Are the counts given?",
       "If the counts aren’t given, look for them in the original source, or write what you would need to know."
     ], write:"The claim, its denominator, and what was missing"}
   ], proof:"A sheet with shares that add up to 100%, and notes on one real percentage you checked (if you did the optional task)."},
   read:[
     {book:"ostat", where:"Chapter 1, Section 1.3 “Frequency, Frequency Tables, and Levels of Measurement” (relative frequency)", note:"Background reading: relative frequency is the textbook name for a share of the total."},
     {book:"openintro", where:"Chapter 2, Section 2.2 “Considering categorical data” (subsection “Row and column proportions”)", note:"Shows how the same table gives different percentages depending on the denominator you choose."}
   ]
  },
  /* ===================== LESSON 2 · Chaining and reversing changes ===================== */
  {id:"t3u1-l6", title:"Chaining and reversing percent changes", minutes:75,
   hook:{q:"A shop raises a price by 50%, then a month later cuts the new price by 50%. Compared with where it started, the price is now…", options:["Back where it started","25% lower than at the start","25% higher than at the start","50% lower than at the start"], answer:1, reveal:"**25% lower.** Start at 100: up 50% is 150. Half of 150 is 75. The cut was 50% of a *bigger* number, so it took off more than the rise added. This lesson shows a simple tool that gets this right every time: the multiplier."},
   goals:[
     "Turn a percent change into a multiplier, such as 1.10 for a 10% rise and 0.85 for a 15% fall",
     "Apply several changes one after another by multiplying",
     "Undo a change by dividing by its multiplier"
   ],
   learn:[
    {h:"From a percent change to a multiplier", body:[
      {lead:"There is a quick way to apply a percent change: multiply by one number, called the [[pct-multiplier|multiplier]]."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      "Here is how to find the multiplier, step by step.",
      {ex:"A 10% rise\n10% as a decimal is 10 ÷ 100 = 0.10.\nYou keep the whole (1) and add 0.10: 1 + 0.10 = 1.10.\nSo a 10% rise means “multiply by 1.10”.\n\nA 15% fall\n15% as a decimal is 0.15.\nYou keep the whole (1) and take away 0.15: 1 − 0.15 = 0.85.\nSo a 15% fall means “multiply by 0.85”.", label:"Worked example: two multipliers", mono:true},
      "Check it with a jacket that costs 80 and has 15% off. With the multiplier: 80 × 0.85 = 68. The long way: 15% of 80 is 80 × 0.15 = 12, and 80 − 12 = 68. Same answer, one step.",
      {table:[
        ["Change","Multiplier"],
        ["Up 5%","1.05"],
        ["Up 50%","1.5"],
        ["Up 100% (doubles)","2"],
        ["Down 20%","0.8"],
        ["Down 50% (halves)","0.5"]
      ]},
      "In a spreadsheet, a cell that shows 15% holds 0.15. So with the price in B2 and the percent in B3, `=B2*(1-B3)` takes the percent off and `=B2*(1+B3)` adds it.",
      {lab:"fl-pct", t:"Practice: take a percentage off a price (Formula Lab, works on a phone)"},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "In a blank spreadsheet, type `Price` in A1 and 120 in B1, and `Discount` in A2 and `25%` in B2. In A3 type `Sale price`, and in B3 type `=B1*(1-B2)`.",
      "Then type `Bill` in D1 and 50 in E1, and `Tax` in D2 and `8%` in E2. In D3 type `With tax`, and in E3 type `=E1*(1+E2)`.",
      {ex:"B3:  90    (120 × 0.75)\nE3:  54    (50 × 1.08)", label:"Expected result", mono:true},
      "If B3 shows −2880, you typed 25 without the % sign, so the cell holds 25 and not 0.25. Type `25%` instead."
    ]},
    {h:"Changes multiply; they don’t add", body:[
      "When one change follows another, multiply the multipliers. Then subtract 1 to see the total change.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="20" text-anchor="middle">Up 50%, then down 50%</text><line class="d-soft" x1="20" y1="140" x2="322" y2="140" stroke-width="1.5" stroke-dasharray="5 4"/><text class="s" x="322" y="132" text-anchor="end">start level</text><rect class="d-lup" x="30" y="140" width="80" height="140" stroke-width="2"/><rect class="d-gold" x="130" y="70" width="80" height="210" stroke-width="2"/><rect class="d-rose" x="230" y="175" width="80" height="105" stroke-width="2"/><text x="70" y="160" text-anchor="middle">100</text><text x="170" y="62" text-anchor="middle">150</text><text x="270" y="167" text-anchor="middle">75</text><line class="d-ink" x1="20" y1="280" x2="322" y2="280" stroke-width="2"/><text class="s" x="70" y="298" text-anchor="middle">Start</text><text class="s" x="170" y="298" text-anchor="middle">+50% of 100</text><text class="s" x="270" y="298" text-anchor="middle">−50% of 150</text><text class="s" x="170" y="316" text-anchor="middle">= +50</text><text class="s" x="270" y="316" text-anchor="middle">= −75</text></svg>', alt:"Three bars. Start at 100. After a 50% rise the bar is 150. After a 50% fall from 150 the bar is 75, below a dashed line marking the starting level of 100.", cap:"The fall is 50% of a bigger number, so it removes more than the rise added: 100 × 1.5 × 0.5 = 75."},
      {list:[
        "**Up 50%, then down 50%:** 1.5 × 0.5 = 0.75. Subtract 1: −0.25, so the price ends **25% lower**.",
        "**Up 10% three years running:** 1.10 × 1.10 × 1.10 = 1.331. Subtract 1: 0.331, a total rise of **33.1%**, not 30%.",
        "**Up 20%, then down 20%:** 1.20 × 0.80 = 0.96. You end **4% below** where you started."
      ]},
      "Why don’t they add? Each change is a percent of a different number. The second change applies to the result of the first.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Use a calculator and multipliers. Write down each total change in percent, then compare with the answers on the next card.",
      {ex:"a) A town’s population grows 5% a year for two years. What is the total change?\nb) A share price falls 30%, then rises 30%. What is the total change?", label:"Your turn 2", mono:true}
    ]},
    {h:"Going back: undoing a change", body:[
      {h:"Answers to Your turn 2"},
      {table:[
        ["Question","Working","Total change"],
        ["a) +5%, +5%","1.05 × 1.05 = 1.1025","+10.25%"],
        ["b) −30%, +30%","0.70 × 1.30 = 0.91","−9%"]
      ]},
      "If you know the number **after** a change, divide by the multiplier to find the number before it.",
      {ex:"A coat costs 80 after a 20% discount. What was the original price?\n\nThe multiplier for 20% off is 0.80.\nOriginal price: 80 ÷ 0.80 = 100\n\nCheck: 20% of 100 is 20, and 100 − 20 = 80. ✓\nWrong way: 80 × 1.20 = 96. That adds 20% of the sale price, not of the original price.", label:"Worked example: undoing a discount", mono:true},
      "Prices that include a tax work the same way. A price of 120 includes 20% tax. The price before tax is 120 ÷ 1.20 = 100, so the tax is 20. That 20 is 20% of the price before tax, but only 20 ÷ 120 ≈ 16.7% of the price you pay. Both numbers are true. They have different denominators.",
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "In your spreadsheet, type 63 in B6 (a sale price after a discount) and `10%` in B7 (the discount). In B8 type `=B6/(1-B7)` to find the original price.",
      "Then type 230 in E6 (a price that includes tax) and `15%` in E7 (the tax). In E8 type `=E6/(1+E7)` to find the price before tax.",
      {ex:"B8:  70     (63 ÷ 0.90)\nE8:  200    (230 ÷ 1.15)", label:"Expected result", mono:true},
      "Check B8 the long way: 10% of 70 is 7, and 70 − 7 = 63. ✓"
    ]},
    {h:"Common mistakes", body:[
      {list:[
        "**Adding percent changes.** Two 10% rises are 21%, not 20%: 1.10 × 1.10 = 1.21.",
        "**Undoing a change with the same percent.** A 25% rise is undone by a 20% cut, because 1.25 × 0.80 = 1. To undo, divide by the multiplier.",
        "**Averaging yearly changes.** Up 50% one year and down 50% the next has an average change of 0%, but the price ends 25% lower.",
        "**Forgetting the 1.** A 6% rise multiplies by 1.06, not by 0.06."
      ]},
      {key:"Turn every percent change into a multiplier. To apply changes, multiply. To undo a change, divide."}
    ]}
   ],
   try:[
    {id:"t3u1-l6-x3", after:0, type:"match", q:"Match each change to its multiplier.", pairs:[
      ["Up 30%","1.3","Keep the whole (1) and add 0.3."],
      ["Down 30%","0.7","Keep the whole (1) and take away 0.3."],
      ["Up 3%","1.03","3% is 0.03, so 1 + 0.03."],
      ["Down 3%","0.97","1 − 0.03 = 0.97."],
      ["Doubles","2","Doubling is a 100% rise: 1 + 1 = 2."]
    ]},
    {id:"t3u1-l1-x3", after:2, type:"mcq", q:"Kenji’s rent rose 10% last year and another 10% this year. Altogether it rose by…", options:[
      {t:"21%", ok:true, why:"Correct. 1.10 × 1.10 = 1.21. The second rise is 10% of the already higher rent, so it adds a little more than the first. A rent of 1,000 becomes 1,100, then 1,210."},
      {t:"20%", why:"Adding 10 + 10 ignores that the second rise is taken on a bigger number. Changes multiply: 1.10 × 1.10 = 1.21."},
      {t:"11%", why:"That would mean the second rise added only 1% of the original rent. The second rise is 10% of the new, higher rent, so two 10% rises compound to 21%."},
      {t:"It depends on how high the rent was", why:"Percent changes work the same for any rent. Every rent ends up 1.10 × 1.10 = 1.21 times as high: a 21% rise."}
    ]},
    {id:"t3u1-l6-x1", after:2, type:"number", q:"After a 15% discount, a lamp costs 68. What was its price before the discount?", answer:80, tol:0.01, unit:"", why:"15% off means × 0.85. To go back, divide: 68 ÷ 0.85 = 80. Check: 15% of 80 is 12, and 80 − 12 = 68.", wrongs:[
      {v:78.2, tol:0.05, why:"68 × 1.15 adds 15% of the **sale** price. The discount was 15% of the original price, so divide by 0.85 instead."},
      {v:83, tol:0.01, why:"Adding 15 treats the percent as an amount of money. Divide by the multiplier: 68 ÷ 0.85 = 80."},
      {v:57.8, tol:0.05, why:"That takes another 15% off. To undo a discount, divide by its multiplier: 68 ÷ 0.85 = 80."}
    ]},
    {id:"t3u1-l6-x2", after:2, type:"number", q:"A walking club had 150 members. Membership rose 20% one year and fell 20% the next. How many members does it have now?", answer:144, tol:0, unit:"members", why:"Multiply the multipliers: 1.20 × 0.80 = 0.96. Then 150 × 0.96 = 144. Step by step: 150 × 1.2 = 180, and 180 × 0.8 = 144.", wrongs:[
      {v:150, tol:0, why:"The two changes don’t cancel. The fall is 20% of the **bigger** number (180), so it takes off 36 members, more than the 30 that were added."},
      {v:6, tol:0, why:"6 is how many members were lost overall (150 − 144). The question asks how many are left: 144."},
      {v:96, tol:0, why:"96 is the result as a percent of the start (0.96). Multiply it by 150: 144 members."}
    ]}
   ],
   apply:{intro:"Follow a price through several changes. Works on a phone.", tasks:[
     {t:"A price through three changes (works on a phone, about 10 minutes)", app:{all:[
       "In a new sheet, type `Start` in A1 and 200 in B1.",
       "In A2:A4 type `Up 10%`, `Down 10%` and `Up 5%`. In C2:C4 type the changes as `10%`, `-10%` and `5%`.",
       "In B2 type `=B1*(1+C2)` and fill it down to B4 (on a phone: copy B2, select B3:B4 and paste; Lesson 1 shows the steps). A fall works too, because 1 + (−0.10) = 0.90.",
       "Check: B2 220, B3 198, B4 207.9. In B6 type `=B4/B1-1` and show it as a percentage: 3.95%. That is the total change, and it isn’t 10 − 10 + 5 = 5%."
     ]}, write:"Your three results and the total change"},
     {t:"Check a sale price (works on a phone, about 10 minutes, optional)", how:[
       "Find a price with a percent off, in a shop, an advert or an app.",
       "Work out the sale price with a multiplier and check it against the one shown.",
       "Then start from the sale price and divide by the multiplier. Do you get back the original price?"
     ], write:"The price, the discount, your two calculations"}
   ], proof:"Three changes applied with one formula filled down, and a total change of 3.95%."},
   read:[
     {book:"ostat", where:"Chapter 1, Section 1.3 “Frequency, Frequency Tables, and Levels of Measurement” (relative frequency)", note:"Background reading. Textbooks rarely cover multipliers; the Codex entry “Percentages, percentage points and rates” has more."}
   ]
  },
  /* ===================== LESSON 3 · Rates ===================== */
  {id:"t3u1-l7", title:"Rates: fair comparisons between groups", minutes:80,
   hook:{q:"Last winter, Hillside had 120 cases of flu and Riverton had 900. Where was a person more likely to catch flu?", options:["Riverton, with 900 cases","Hillside, with 120 cases","Both the same","You can’t tell from the counts alone"], answer:3, reveal:"**You can’t tell yet.** A big town has more of everything, simply because more people live there. Hillside has 40,000 people and Riverton 600,000. Per 100,000 people, Hillside had **300** cases and Riverton **150**. A person in Hillside was twice as likely to catch it. This lesson shows how to make that fair comparison."},
   goals:[
     "Turn a count into a rate per 1,000 or per 100,000 people",
     "Move between rates, percentages and “1 in X”",
     "Choose a fair denominator, and be careful with rates from small groups",
     "Combine groups of different sizes by going back to the counts"
   ],
   learn:[
    {h:"Counts need a denominator", body:[
      {lead:"A count on its own can’t tell you how common something is. A city has more births, burglaries and bus users than a village because more people live there."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      "A [[rate-per|rate]] divides the count by the size of the group. Then it multiplies by a round number, such as 1,000 or 100,000, so the result is easy to read. A rate per person is called [[per-capita|per capita]] (Latin for “by heads”).",
      {ex:"Hillside: 120 cases, 40,000 people.\n\nStep 1, cases per person:  120 ÷ 40,000 = 0.003\nStep 2, per 100,000 people: 0.003 × 100,000 = 300\n\nRiverton: 900 cases, 600,000 people.\nStep 1: 900 ÷ 600,000 = 0.0015\nStep 2: 0.0015 × 100,000 = 150", label:"Worked example: rates per 100,000", mono:true},
      {table:[
        ["Place (invented)","Cases","Population","Per 100,000"],
        ["Hillside","120","40,000","300"],
        ["Riverton","900","600,000","150"]
      ]},
      "Riverton has 7.5 times as many cases (900 ÷ 120). But Hillside’s **rate** is twice as high. Rates per person are tiny decimals, like 0.003. Multiplying by 100,000 turns them into numbers people can read. Use the same base (per 1,000 or per 100,000) for every place you compare.",
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "In a blank spreadsheet, type `Place`, `Cases`, `Population` and `Per 100k` in A1:D1. Then type four rows: `Hillside` 120, 40000; `Riverton` 900, 600000; `Lakeview` 45, 9000; `Port Amara` 2600, 1300000.",
      "In D2 type `=B2/C2*100000` and fill it down to D5 (on a phone: copy D2, select D3:D5 and paste, as in Lesson 1). Check one row by hand.",
      {ex:"D2:  300    (Hillside)\nD3:  150    (Riverton)\nD4:  500    (Lakeview)\nD5:  200    (Port Amara)", label:"Expected result", mono:true},
      "Port Amara has by far the most cases, but Lakeview, the smallest place, has the highest rate. Keep this sheet: the Apply task uses it."
    ]},
    {h:"Rates, percentages and “1 in X”", body:[
      "Rates are often written as “1 in X”. The three forms say the same thing in different ways.",
      {ex:"1 in 400\n\nAs a decimal:      1 ÷ 400 = 0.0025\nAs a percent:       0.0025 × 100 = 0.25%\nPer 100,000:        100,000 ÷ 400 = 250\n\nGoing back: 250 per 100,000 is 1 in (100,000 ÷ 250) = 1 in 400.", label:"Worked example: one rate in three forms", mono:true},
      {table:[
        ["1 in X","Percent","Per 100,000"],
        ["1 in 50","2%","2,000"],
        ["1 in 400","0.25%","250"],
        ["1 in 2,000","0.05%","50"]
      ]},
      "In the “1 in X” form, a **bigger** X means a **smaller** risk. 1 in 2,000 is much rarer than 1 in 50. That makes “1 in X” figures hard to compare at a glance. Before you compare, turn them all into the same form.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Use a calculator. Write down each answer, then compare with the answers on the next card.",
      {ex:"a) Write 1 in 250 as a rate per 100,000.\nb) Write 1 in 20 as a percentage.\nc) Write 80 per 100,000 as “1 in X”.\nd) Which is the bigger risk: 1 in 300 or 1 in 3,000?", label:"Your turn 2", mono:true}
    ]},
    {h:"Choosing a fair denominator", body:[
      {h:"Answers to Your turn 2"},
      {table:[
        ["Question","Working","Answer"],
        ["a) 1 in 250","100,000 ÷ 250","400 per 100,000"],
        ["b) 1 in 20","1 ÷ 20 = 0.05, × 100","5%"],
        ["c) 80 per 100,000","100,000 ÷ 80","1 in 1,250"],
        ["d) 1 in 300 or 1 in 3,000","Smaller X is the bigger risk","1 in 300"]
      ]},
      "The denominator is a choice, and different choices answer different questions.",
      {list:[
        "**Road safety.** You can count deaths per person, per kilometer traveled or per journey. These rates can put the same kinds of transport in a different order, because people travel very different distances by each.",
        "**Spending.** Total spending or spending per person? Per person is fairer when you compare places of different sizes.",
        "**Health.** A town with many older people has more deaths per 1,000 people, even if its care is excellent. The plain rate for everyone is called a [[crude-rate|crude rate]]. Statistics offices also publish **age-standardized** rates, which adjust for the age of each population. Compare crude rates with crude rates, and age-standardized with age-standardized."
      ]},
      "Rates from small groups jump around. A village of 2,000 people has 3 cases one year and 6 the next. Its rate “doubles” from 150 to 300 per 100,000, but 3 extra cases could easily be chance.",
      {warn:"Only compare rates with the same denominator. Watch for per 1,000 against per 100,000, per year against per month, and all residents against adults only."}
    ]},
    {h:"Combining groups: go back to the counts", body:[
      "Percentages from groups of **different sizes** can’t simply be averaged. Add up the counts instead.",
      {ex:"Two classes took a test.\nClass A: 9 of 10 passed (90%).\nClass B: 20 of 40 passed (50%).\n\nWrong: (90% + 50%) ÷ 2 = 70%\nRight: (9 + 20) ÷ (10 + 40) = 29 ÷ 50 = 0.58, so 58%\n\nClass B has four times as many students, so it should count four times as much.", label:"Worked example: combining groups (invented figures)", mono:true},
      "The same goes for rates. The rate for two towns together is all their cases ÷ all their people. It is not the average of the two rates.",
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "In a new part of your sheet, type `Team`, `On time` and `Jobs` in F1:H1. Then `Team A` 18, 20 and `Team B` 42, 80. In I2 type `=G2/H2` and copy it down to I3.",
      "In I4 type `=SUM(G2:G3)/SUM(H2:H3)` for both teams together. In I5 type `=AVERAGE(I2:I3)` to see the wrong method.",
      {ex:"I2:  0.9      (Team A, 90%)\nI3:  0.525    (Team B, 52.5%)\nI4:  0.6      (both teams: 60 of 100 jobs, 60%)\nI5:  0.7125   (the average of the two shares: wrong)", label:"Expected result", mono:true},
      "The average of the two shares is 71%, but only 60 of the 100 jobs were on time. Team B did four times as many jobs, so it counts four times as much.",
      {key:"When groups differ in size, rebuild the counts: how many, out of how many. Then divide."}
    ]}
   ],
   try:[
    {id:"t3u1-l1-x4", after:0, type:"number", q:"A region recorded 1,250 cases of an illness in a year and has 500,000 residents. What is its rate **per 100,000** residents?", answer:250, tol:0, unit:"per 100,000", why:"1,250 ÷ 500,000 = 0.0025 cases per person. Multiply by 100,000: 0.0025 × 100,000 = 250 per 100,000.", wrongs:[
      {v:2.5, tol:0, why:"2.5 is the rate **per 1,000** (0.0025 × 1,000). Multiply by 100,000 instead."},
      {v:0.0025, tol:0, why:"That’s the rate per **person**. To get a rate per 100,000, multiply by 100,000."},
      {v:400, tol:0, why:"You divided the population by the cases (500,000 ÷ 1,250 = 400), which means “1 case per 400 people”. That’s a valid way to say it, but the rate per 100,000 is cases ÷ population × 100,000 = 250."}
    ]},
    {id:"t3u1-l7-x1", after:2, type:"number", q:"A road guide says the risk of a serious crash on one route is 1 in 500 trips. What is that **per 100,000 trips**?", answer:200, tol:0, unit:"per 100,000", why:"Divide 100,000 by 500: 200 per 100,000 trips. Check: 1 ÷ 500 = 0.002, and 0.002 × 100,000 = 200.", wrongs:[
      {v:0.2, tol:0, why:"0.2 is the risk as a **percent** (1 ÷ 500 × 100). The question asks per 100,000: 100,000 ÷ 500 = 200."},
      {v:0.002, tol:0, why:"That is the risk per single trip. Multiply by 100,000: 200."},
      {v:500, tol:0, why:"500 is the X in “1 in X”, not the rate. Divide 100,000 by it: 200."}
    ]},
    {id:"t3u1-l1-x6", after:3, type:"number", q:"Two branches of a library ran a reading challenge. Branch A: 30 of 40 children finished (75%). Branch B: 12 of 60 children finished (20%). What percentage of **all** the children finished?", answer:42, tol:0.1, unit:"%", why:"Rebuild the counts: (30 + 12) ÷ (40 + 60) = 42 ÷ 100 = 42%. Branch B is bigger, so it pulls the overall figure toward its 20%.", wrongs:[
      {v:47.5, tol:0.1, why:"That’s the average of 75% and 20%. Averaging percentages treats the two branches as equal in size, but Branch B has 60 children and Branch A only 40."},
      {v:95, tol:0.1, why:"You added the two percentages. Percentages from different groups can’t be added; combine the counts instead."}
    ]},
    {id:"t3u1-l1-x5", after:3, type:"spot", q:"A local newsletter writes about a youth club. Tap the phrases that could mislead a reader.", ask:"could mislead", parts:[
      "“",{t:"Membership is up 100%", flag:true, why:"Up from what? The club in fact grew from 4 members to 8. A 100% rise in a tiny group sounds dramatic; give the counts."}," this year, and ",{t:"the attendance rate fell 10%", flag:true, why:"Unclear. The attendance rate is a percentage (say 70% of members came). Does it mean 10 percentage points (to 60%) or 10 percent (to 63%)? Say which."}," ",{t:"as some members moved away", flag:false, why:"This gives a reason, not a number. Nothing here misleads."},". The club’s ",{t:"rate of 2 members per 1,000 young people", flag:false, why:"A rate with a stated denominator is a fair way to compare with other towns."}," is ",{t:"higher than the city’s, which has 900 members", flag:true, why:"This compares a rate with a raw count. To compare fairly, you need the city’s rate per 1,000 young people too."},".”"
    ]},
   ],
   apply:{intro:"Use the sheet from Your turn 1. Works on a phone.", tasks:[
     {t:"Add a “1 in X” column (works on a phone, about 10 minutes)", app:{all:[
       "Open the sheet from Your turn 1. In E1 type `1 in X`.",
       "In E2 type `=C2/B2` (people ÷ cases) and fill it down to E5 (copy E2, then paste into E3:E5).",
       "Check: Hillside 333.3, Riverton 666.7, Lakeview 200, Port Amara 500 (your app may show more decimal places).",
       "Compare columns D and E. The place with the highest rate per 100,000 has the **smallest** X."
     ]}, write:"One sentence that compares Lakeview and Port Amara fairly"},
     {t:"Make a rate from the news (works on a phone, about 15 minutes, optional)", how:[
       "Find a count in the news for a town, region or country: crimes, accidents, new businesses, cases of an illness.",
       "Find the population from your national statistics office (search for its name and “population”).",
       "Work out the rate per 100,000 people. Then find the same count for a second place and compare the rates."
     ], write:"The two counts, the two populations and the two rates"}
   ], proof:"Rates per 100,000 and “1 in X” for four places, and a fair sentence comparing them."},
   read:[
     {book:"ostat", where:"Chapter 1, Section 1.3 “Frequency, Frequency Tables, and Levels of Measurement” (relative frequency)", note:"Background reading: a rate is a relative frequency scaled to a round number of people."}
   ]
  },
  /* ===================== LESSON 4 · Absolute and relative risk ===================== */
  {id:"t3u1-l2", title:"Absolute and relative risk", minutes:85,
   hook:{q:"A headline says a new pill “cuts the risk of a heart attack by 50%”. If 1,000 people like you took it for five years, how many fewer would have a heart attack?", options:["500","50","5","You can’t tell from the headline"], answer:3, reveal:"**You can’t tell.** “Cuts by 50%” is a relative change: it halves whatever the risk was. If 100 in 1,000 would have had a heart attack, that’s 50 fewer. If 10 in 1,000 would have, it’s 5 fewer. This lesson shows how to find the starting number and turn any relative claim into one you can weigh."},
   goals:[
     "Describe any change both as an absolute and as a relative change, and say when each is useful",
     "Write a risk as a natural frequency, with its group and time period",
     "Work out the absolute risk difference, risk ratio, relative risk reduction and number needed to treat from two groups",
     "Explain why the same relative effect can mean very different absolute benefits",
     "Translate “times as likely” and “% more likely” correctly, and spot mismatched framing"
   ],
   learn:[
    {h:"Two ways to describe any change", body:[
      {lead:"Any change can be described in two ways: by how much it moved, or by how much it moved compared with where it started."},
      "**Time for this lesson:** about 25 minutes of reading and about 60 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      {ex:"A bus fare rises from 2.00 to 2.50. A taxi fare rises from 20 to 21.\n\nAbsolute change: bus +0.50, taxi +1.00. The taxi rose more.\nRelative change: bus 0.50 ÷ 2.00 = +25%, taxi 1 ÷ 20 = +5%. The bus rose more.", label:"Worked example: which rose more? (invented figures)", mono:true},
      "Both answers are correct. They answer different questions.",
      {list:[
        "The **absolute change** (new − old) is in real units: money, people, cases. It tells you the practical effect: how much more you pay each trip.",
        "The **relative change** ((new − old) ÷ old) compares the change with the start. It lets you compare things of very different sizes: compared with its starting price, the bus fare rose five times as much as the taxi fare."
      ]},
      "A claim that gives only one of the two leaves out half the picture. A relative change alone hides how big the change is in real units. An absolute change alone hides how big it is *compared with the starting point*.",
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "A small shop’s weekly sales go from 400 to 500. A large shop’s weekly sales go from 20,000 to 21,000. Work out the absolute change and the relative change for each shop. Which shop grew more? Write your answers, then compare with the answers on the next card."
    ]},
    {h:"Risk is a count out of a group, over a time", body:[
      {h:"Answers to Your turn 1"},
      {table:[
        ["Shop","Absolute change","Relative change"],
        ["Small","500 − 400 = +100","100 ÷ 400 = +25%"],
        ["Large","21,000 − 20,000 = +1,000","1,000 ÷ 20,000 = +5%"]
      ]},
      "The large shop grew more in sales; the small shop grew more compared with its size. Both are true.",
      "In everyday speech “risk” means danger. In statistics, a **risk** is a share of a group: how many people in a group had an outcome during a stated period.",
      "The clearest way to say a risk is as a [[natural-frequency|natural frequency]]: a count out of a round number of people. “20 in every 1,000 people over five years” is the same as 2%. But it is much easier to picture: imagine a crowd of 1,000 and count off 20.",
      {list:[
        "**Which group?** Adults over 60, all residents, people who already had the condition?",
        "**Over what time?** A risk of 2% per year and 2% over a lifetime are very different.",
        "**Of what outcome?** Getting a disease, being told you have it, or dying of it?"
      ]},
      {tip:"If a risk has no time period, you can’t compare it with anything. “Your risk is 5%” needs “over the next ten years” or similar."}
    ]},
    {h:"Four numbers from one comparison", body:[
      "Suppose an invented five-year trial follows 1,000 people who took a medicine and 1,000 similar people who didn’t. In the untreated group, 20 had a stroke. In the treated group, 15 did. From those two counts you can work out every figure a headline might use.",
      {table:[["Measure","How to work it out","Result"],["Absolute risk difference","20 − 15 per 1,000","5 per 1,000 (0.5 percentage points)"],["Risk ratio","15 ÷ 20","0.75"],["Relative risk reduction","5 ÷ 20","25%"],["Number needed to treat","1,000 ÷ 5","200"]]},
      "The **absolute risk difference** is the plain gap: 5 people per 1,000.",
      "The [[risk-ratio|risk ratio]] divides one risk by the other. 0.75 means the treated group’s risk was three-quarters of the untreated group’s. A risk ratio of 1 means no difference.",
      "The [[relative-risk-reduction|relative risk reduction]] is the gap compared with the untreated risk: 5 ÷ 20 = 0.25, so 25%. It is also 1 − 0.75. Headlines usually give this one: “cuts the risk by 25%”.",
      "The [[number-needed-to-treat|number needed to treat]] (NNT) turns the absolute difference around. How many people must take the medicine for one of them to avoid a stroke? If 5 in 1,000 benefit, 1,000 ÷ 5 = **200** people take it for five years for one stroke to be prevented. (5 per 1,000 is 0.005, and 1 ÷ 0.005 = 200: the same thing.) The other 199 took it without that benefit. Some of them would never have had a stroke anyway, and some had one despite the medicine.",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Build a risk calculator. In a blank spreadsheet, type these headers in A1:F1: `Group`, `Untreated`, `Treated`, `Difference`, `Relative cut`, `NNT`. In row 2 type `Trial` and the risks per 1,000 from a second invented trial: 12 untreated and 9 treated.",
      "Then type these formulas: D2 `=B2-C2`, E2 `=(B2-C2)/B2`, F2 `=1000/D2`.",
      {ex:"D2:  3          (3 fewer per 1,000)\nE2:  0.25       (a 25% relative cut)\nF2:  333.33…    (about 333 people treated for one to benefit)", label:"Expected result", mono:true},
      "Keep this sheet: you use it again in the Apply task."
    ]},
    {h:"Same relative effect, different benefit", body:[
      "A relative effect often stays roughly the same across groups. The absolute benefit depends on how high the risk was to begin with. Suppose (invented again) the same medicine is given to people at much higher risk: 200 in 1,000 would have a stroke without it.",
      {fig:'<svg viewBox="0 0 340 290"><text x="170" y="20" text-anchor="middle">Both groups: risk cut by 25%</text><text x="10" y="52">Lower-risk group (per 1,000)</text><text class="s" x="10" y="80">Untreated</text><rect class="d-rose" x="88" y="68" width="19" height="16" stroke-width="1.5"/><text class="s" x="113" y="80">20</text><text class="s" x="10" y="106">Treated</text><rect class="d-sage" x="88" y="94" width="14.25" height="16" stroke-width="1.5"/><text class="s" x="108" y="106">15</text><text x="10" y="134">5 fewer per 1,000 · NNT 200</text><line class="d-soft" x1="10" y1="152" x2="330" y2="152" stroke-width="1"/><text x="10" y="180">Higher-risk group (per 1,000)</text><text class="s" x="10" y="208">Untreated</text><rect class="d-rose" x="88" y="196" width="190" height="16" stroke-width="1.5"/><text class="s" x="284" y="208">200</text><text class="s" x="10" y="234">Treated</text><rect class="d-sage" x="88" y="222" width="142.5" height="16" stroke-width="1.5"/><text class="s" x="236" y="234">150</text><text x="10" y="264">50 fewer per 1,000 · NNT 20</text></svg>', alt:"Two pairs of bars drawn to the same scale. Lower-risk group: 20 untreated and 15 treated per 1,000, so 5 fewer and a number needed to treat of 200. Higher-risk group: 200 untreated and 150 treated per 1,000, so 50 fewer and a number needed to treat of 20.", cap:"The same 25% relative reduction prevents ten times as many strokes in the higher-risk group (invented figures)."},
      "Now 150 in 1,000 treated people have a stroke. The relative risk reduction is still 50 ÷ 200 = **25%**, but the absolute difference is **50 per 1,000** and the NNT is **20**. For the higher-risk group, the medicine prevents ten times as many strokes.",
      {key:"A relative risk tells you how strong an effect is. Only the absolute risk tells you how much it matters to a person, and for that you need the starting risk of people like them."}
    ]},
    {h:"Reading a health headline", body:[
      "In 2015 the International Agency for Research on Cancer (IARC), part of the World Health Organization, reported on processed meat. Each 50-gram portion eaten daily increases the risk of colorectal (bowel) cancer by about **18%**. That is a relative figure. IARC’s own question-and-answer sheet says these risks are small but could be important for public health, because many people worldwide eat meat.",
      {ex:"Suppose, for illustration only, that 50 in 1,000 people in some group would get bowel cancer during their lifetime. (Real lifetime risks differ between countries, sexes and generations. This number is not a statistic.)\n\n18% more: 50 × 1.18 = 59 in 1,000\nAbsolute difference: 59 − 50 = 9 more people per 1,000 who ate an extra 50 g every day", label:"Worked example: from relative to absolute (illustrative starting risk)", mono:true},
      "The 18% is what IARC measured. The absolute figure depends on the starting risk, so it changes from group to group.",
      "Watch the wording of ratios, too.",
      {list:[
        "“**3 times as likely**” means the risk ratio is 3: from 1 in 1,000 to 3 in 1,000. As a percent change, that is **200% more**, not 300% more.",
        "“**50% more likely**” means 1.5 times as likely: 10 in 1,000 becomes 15 in 1,000.",
        "“**Halves the risk**” is a 50% relative reduction, whatever the starting risk."
      ]},
      {warn:"Watch for **mismatched framing**: benefits given as relative figures (“cuts risk by 25%”) and harms as absolute ones (“side effects in 1 in 100”). The benefit sounds big and the harm small, even if, in counts of people, the harm is larger. Put both in the same form, ideally natural frequencies, before you compare them."},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "A news story says a habit raises the risk of a condition by 30%. For people like Tomás, 20 in 1,000 get the condition over ten years. Work out: a) how many in 1,000 would get it with the habit, and b) how many more per 1,000 that is. Then compare with the answers on the next card."
    ]},
    {h:"Beyond health: relative claims everywhere", body:[
      {ex:"a) 30% more means × 1.30:  20 × 1.30 = 26 in 1,000\nb) 26 − 20 = 6 more people per 1,000, over ten years", label:"Answer to Your turn 3", mono:true},
      "“Raises the risk by 30%” sounds alarming. “6 more people in 1,000 over ten years” lets Tomás weigh it.",
      "The same two lenses apply to crime, money, the environment and business.",
      {list:[
        "“**Burglaries halved!**” From 2 to 1 in a small village is a 50% fall and one fewer burglary. Ask for the counts.",
        "“**Profits up 400%**” could mean from 1,000 to 5,000. A large relative change in a small number is still a small number.",
        "“**Only a 0.5% rise**” in a national budget can be billions in absolute terms. A small relative change in a huge number can be a big number."
      ]},
      {tip:"Research papers sometimes report **odds ratios** instead of risk ratios. **Odds** compare the people with an outcome to the people without it. A risk of 40% means 40 with and 60 without, so the odds are 40 ÷ 60 ≈ 0.67. A risk of 20% gives odds of 20 ÷ 80 = 0.25. The odds ratio is 0.67 ÷ 0.25 ≈ 2.67, while the risk ratio is 40 ÷ 20 = 2. When an outcome is rare, the two ratios are close. When it is common, the odds ratio is further from 1. So don’t read an odds ratio as “times as likely”."}
    ]}
   ],
   try:[
    {id:"t3u1-l2-x1", after:1, type:"mcq", q:"A city’s population rises from 2,000,000 to 2,040,000. A village grows from 500 to 600. Which statement is correct?", options:[
      {t:"The city grew more in absolute terms, the village in relative terms", ok:true, why:"Right. 2,040,000 − 2,000,000 = 40,000, and 40,000 ÷ 2,000,000 = 2%. The village added 100 people, and 100 ÷ 500 = 20%. Each lens gives a different winner."},
      {t:"The village grew more in every sense, because 20% is far bigger than 2%", why:"20% is the bigger relative change, but the village added only 100 people against the city’s 40,000. In absolute terms, the city grew far more."},
      {t:"The city grew more in every sense, because 40,000 is bigger than 100", why:"40,000 is the bigger absolute change, but compared with its size the city grew only 2%, while the village grew 20%."},
      {t:"They can’t be compared, because they are different sizes", why:"They can be compared: that’s exactly what relative change is for. You just need to say which kind of comparison you are making."}
    ]},
    {id:"t3u1-l2-x4", after:1, type:"sort", q:"Sort each claim: does it give an absolute or a relative figure?", buckets:["Absolute","Relative"], items:[
      {t:"“Cuts the risk of flu by 40%”", b:1, why:"A percentage of the starting risk, so it’s relative. Without the starting risk you can’t tell how many people are protected."},
      {t:"“3 fewer cases for every 1,000 people vaccinated”", b:0, why:"A plain difference in counts per 1,000: absolute."},
      {t:"“Twice as likely to be late”", b:1, why:"A ratio of two risks (a risk ratio of 2): relative."},
      {t:"“Prices rose by 12 cents a liter”", b:0, why:"A difference in real units (cents): absolute."},
      {t:"“Unemployment rose 1.5 percentage points”", b:0, why:"Percentage points are the plain gap between two percentages: absolute."},
      {t:"“Unemployment rose 30%”", b:1, why:"30% of the starting rate: relative. From 5% to 6.5% is +1.5 points and +30%."}
    ]},
    {id:"t3u1-l2-x2", after:2, type:"number", q:"In an invented trial, 8 in every 1,000 people given a dummy pill had a fracture over three years, against 6 in every 1,000 given a real medicine. What is the **number needed to treat** for three years to prevent one fracture?", answer:500, tol:0, unit:"people", why:"The absolute difference is 8 − 6 = 2 per 1,000. NNT = 1,000 ÷ 2 = 500. Five hundred people take the medicine for three years for one of them to avoid a fracture.", wrongs:[
      {v:25, tol:0, why:"25 is the relative risk reduction as a percentage (2 ÷ 8 = 25%). The NNT comes from the **absolute** difference: 1,000 ÷ 2."},
      {v:4, tol:0, why:"That’s 1 ÷ 0.25, using the relative reduction. The NNT uses the absolute difference, 2 in 1,000, so 1,000 ÷ 2 = 500."},
      {v:2, tol:0, why:"2 is the absolute difference per 1,000 people. NNT is its reciprocal: 1,000 ÷ 2 = 500."}
    ]},
    {id:"t3u1-l2-x3", after:2, type:"match", q:"Using the same trial (8 in 1,000 untreated, 6 in 1,000 treated), match each measure to its value.", pairs:[
      ["Absolute risk difference","0.2 percentage points","2 in 1,000 is 0.2% of people: 0.8% − 0.6% = 0.2 percentage points."],
      ["Risk ratio","0.75","6 ÷ 8 = 0.75: the treated group’s risk is three-quarters of the untreated group’s."],
      ["Relative risk reduction","25%","2 ÷ 8 = 0.25, or 1 − 0.75. The risk fell by a quarter of its starting size."],
      ["Number needed to treat","500","1,000 ÷ 2 = 500 people treated for one fracture prevented."]
    ]},
    {id:"t3u1-l2-x5", after:5, type:"mcq", q:"A study reports that a habit makes a condition “three times as likely”. Without the habit, 2 in 10,000 people develop the condition each year. Which description is accurate?", options:[
      {t:"With the habit, 6 in 10,000 a year: 4 more cases per 10,000, a 200% increase", ok:true, why:"Correct. A risk ratio of 3 triples 2 to 6. The absolute increase is 6 − 2 = 4 per 10,000, and as a relative change (6 − 2) ÷ 2 = 200%."},
      {t:"With the habit, 6 in 10,000 a year: a 300% increase", why:"“Three times as likely” is 3 times the risk, which is 200% *more*. A 300% increase would mean four times the risk (2 to 8)."},
      {t:"With the habit, 3 in 10,000 a year", why:"That adds one rather than multiplying by three. Three times 2 in 10,000 is 6 in 10,000."},
      {t:"Three in every ten people with the habit get the condition", why:"“Three times as likely” multiplies the existing risk (2 in 10,000). It doesn’t turn into 3 in 10."}
    ]},
    {id:"t3u1-l2-x6", after:5, type:"mcq", q:"An advert for a supplement says: “Reduces the risk of a cold by 50%! Side effects in only 2% of users.” What is the main problem with comparing these two figures?", options:[
      {t:"The benefit is relative but the harm is absolute", ok:true, why:"Right. They can’t be compared until both are in the same form. Say 4 in 100 people would get a cold in the period, and the supplement makes it 2 in 100. The benefit is 2 in 100, the same as the 2 in 100 who get side effects. Put both as natural frequencies before you weigh them."},
      {t:"There is no problem: 50% is much bigger than 2%", why:"That compares a relative change with an absolute risk. The 50% might mean only a small number of colds prevented."},
      {t:"The side-effect figure must be wrong, because side effects can’t be a percentage", why:"Side effects can be described as a percentage of users. The problem is the mismatch in framing, not the use of percentages."},
      {t:"The cold figure should be given in percentage points instead of percent", why:"Points would help only if we knew the starting risk. The core problem is that one figure is relative and the other absolute."}
    ]},
    {id:"t3u1-l2-x7", after:5, type:"explain", q:"A medicine cuts the risk of a heart attack over five years by 25% (a relative reduction). Without it, 8 in 1,000 people in one group would have a heart attack, and 80 in 1,000 in another. Explain why the medicine matters far more to the second group.", hint:"Turn the 25% into people per 1,000 for each group.", model:"A 25% cut is a relative figure, so how many heart attacks it prevents depends on the starting risk. In the first group it prevents 25% of 8 = **2 per 1,000**, so about 500 people must take it for one to benefit. In the second it prevents 25% of 80 = **20 per 1,000**, a number needed to treat of 50. The relative effect is the same, but the absolute benefit is ten times larger for the higher-risk group.", points:["Says 25% is a relative change that depends on the starting risk", "Works out the absolute benefit for each group (2 and 20 per 1,000)", "Uses the number needed to treat (500 and 50) or a similar absolute comparison", "Concludes the absolute benefit is ten times larger for the higher-risk group"]},
   ],
   apply:{intro:"Practice turning relative claims into counts of people.", tasks:[
     {t:"Extend your risk calculator (works on a phone, about 10 minutes)", app:{all:[
       "Open the sheet from Your turn 2. In row 3 type `Lower risk`, 20, 15. In row 4 type `Higher risk`, 200, 150.",
       "Fill D2:F2 down to row 4: copy D2:F2, select D3:F4 and paste (Lesson 1 shows the phone steps).",
       "Check: row 3 gives 5, 0.25 and 200. Row 4 gives 50, 0.25 and 20."
     ]}, write:"What stays the same between the rows, and what changes?"},
     {t:"Rewrite a headline (works on a phone, about 15 minutes, optional)", how:[
       "Find a news story that reports a risk as “cuts”, “raises”, “doubles” or “% more likely”.",
       "Find the starting risk in the story, its source or the study it is based on. If you can’t find it, note that.",
       "Rewrite the claim as natural frequencies: “Out of 1,000 people like this, about X would … without it and Y with it, over Z years.”"
     ], write:"The original claim and your rewritten version"}
   ], proof:"A calculator with all three rows correct, and one headline rewritten as natural frequencies (or a note on what was missing)."},
   read:[
     {book:"openintro", where:"Chapter 1, Section 1.1 “Case study: using stents to prevent strokes”", note:"A real trial reported as shares in each group: practice working out the absolute difference yourself."}
   ]
  },
  /* ===================== LESSON 5 · Mean, median and mode ===================== */
  {id:"t3u1-l3", title:"Mean, median and mode", minutes:80,
   hook:{q:"A small firm has 10 staff. Nine earn 30,000 a year and the owner earns 300,000. What is the mean (the usual “average”) salary?", options:["30,000","57,000","165,000","33,000"], answer:1, reveal:"**57,000.** The total is 9 × 30,000 + 300,000 = 570,000, and 570,000 ÷ 10 = 57,000. Nine of the ten people earn barely half the “average salary”. One big value pulled the mean up. This lesson shows three kinds of average and how to choose between them."},
   goals:[
     "Find the mean, median and mode of a small list by hand and with a spreadsheet",
     "Explain why a few very large values pull the mean away from the median",
     "Say which average fits a question: a typical case or a total",
     "Ask for the spread as well as the average"
   ],
   learn:[
    {h:"Three kinds of average", body:[
      {lead:"“Average” is a family name, not a single measure. Three members do most of the work."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      {list:[
        "The [[mean-stat|mean]]: add up the values, then divide by how many there are.",
        "The [[median-stat|median]]: the middle value when the values are sorted from smallest to largest.",
        "The [[mode-stat|mode]]: the value that appears most often."
      ]},
      {ex:"Seven values: 8, 3, 12, 5, 20, 5, 10\n\nMean\n  Add them:        8 + 3 + 12 + 5 + 20 + 5 + 10 = 63\n  Divide by 7:     63 ÷ 7 = 9\n\nMedian\n  Sort them:       3, 5, 5, 8, 10, 12, 20\n  Middle place:    (7 + 1) ÷ 2 = the 4th value\n  The 4th value:   8\n\nMode\n  5 appears twice; every other value once. Mode = 5", label:"Worked example: an odd number of values", mono:true},
      "With an even number of values there is no single middle value. The median is halfway between the two middle ones.",
      {ex:"Eight values (add 25 to the list): 3, 5, 5, 8, 10, 12, 20, 25\n\nThe two middle values are the 4th and 5th: 8 and 10\nMedian = (8 + 10) ÷ 2 = 9\nMean = 88 ÷ 8 = 11", label:"Worked example: an even number of values", mono:true},
      "Spreadsheets do all three for you: `=AVERAGE(A2:A9)` gives the mean, `=MEDIAN(A2:A9)` the median and `=MODE(A2:A9)` the mode.",
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Six friends walk to the station. Their times, in minutes, are 12, 7, 15, 7, 30 and 9. On paper, find the mean, the median and the mode. Then compare with the answers on the next card."
    ]},
    {h:"Skew pulls the mean", body:[
      {ex:"Sorted:  7, 7, 9, 12, 15, 30\nMean:    80 ÷ 6 = 13.3 minutes\nMedian:  6 values, so halfway between the 3rd and 4th: (9 + 12) ÷ 2 = 10.5 minutes\nMode:    7 minutes (it appears twice)", label:"Answer to Your turn 1", mono:true},
      "Five of the six friends walk for less than the mean of 13.3 minutes. The one 30-minute walk pulls the mean up.",
      "When most values are modest and a few are very large, the data are [[skewness|skewed]]: they have a long tail on one side. Incomes, house prices, waiting times and social media followers are like this. The few large values drag the mean toward them. The median hardly moves.",
      {fig:'<svg viewBox="0 0 340 200"><text x="170" y="18" text-anchor="middle">15 household incomes (invented)</text><line class="d-rose" x1="79.7" y1="72" x2="79.7" y2="150" stroke-width="2" stroke-dasharray="4 3"/><line class="d-sage" x1="59.6" y1="32" x2="59.6" y2="150" stroke-width="2"/><text class="s" x="64" y="42">median 33</text><text class="s" x="84" y="66">mean 49.7</text><circle class="d-lup" cx="41.6" cy="142" r="5" stroke-width="1.5"/><circle class="d-lup" cx="45.2" cy="131" r="5" stroke-width="1.5"/><circle class="d-lup" cx="48.8" cy="120" r="5" stroke-width="1.5"/><circle class="d-lup" cx="51.2" cy="109" r="5" stroke-width="1.5"/><circle class="d-lup" cx="52.4" cy="142" r="5" stroke-width="1.5"/><circle class="d-lup" cx="54.8" cy="98" r="5" stroke-width="1.5"/><circle class="d-lup" cx="57.2" cy="131" r="5" stroke-width="1.5"/><circle class="d-lup" cx="59.6" cy="120" r="5" stroke-width="1.5"/><circle class="d-lup" cx="62.0" cy="109" r="5" stroke-width="1.5"/><circle class="d-lup" cx="65.6" cy="142" r="5" stroke-width="1.5"/><circle class="d-lup" cx="70.4" cy="131" r="5" stroke-width="1.5"/><circle class="d-lup" cx="76.4" cy="142" r="5" stroke-width="1.5"/><circle class="d-lup" cx="86.0" cy="131" r="5" stroke-width="1.5"/><circle class="d-lup" cx="116.0" cy="142" r="5" stroke-width="1.5"/><circle class="d-lup" cx="308.0" cy="142" r="5" stroke-width="1.5"/><line class="d-ink" x1="20" y1="150" x2="322" y2="150" stroke-width="2"/><line class="d-ink" x1="20" y1="150" x2="20" y2="155" stroke-width="1.5"/><text class="s" x="20" y="170" text-anchor="middle">0</text><line class="d-ink" x1="80" y1="150" x2="80" y2="155" stroke-width="1.5"/><text class="s" x="80" y="170" text-anchor="middle">50</text><line class="d-ink" x1="140" y1="150" x2="140" y2="155" stroke-width="1.5"/><text class="s" x="140" y="170" text-anchor="middle">100</text><line class="d-ink" x1="200" y1="150" x2="200" y2="155" stroke-width="1.5"/><text class="s" x="200" y="170" text-anchor="middle">150</text><line class="d-ink" x1="260" y1="150" x2="260" y2="155" stroke-width="1.5"/><text class="s" x="260" y="170" text-anchor="middle">200</text><line class="d-ink" x1="320" y1="150" x2="320" y2="155" stroke-width="1.5"/><text class="s" x="320" y="170" text-anchor="middle">250</text><text class="s" x="304" y="126" text-anchor="end">one very high income</text><text class="s" x="170" y="190" text-anchor="middle">income, thousands per year</text></svg>', alt:"A dot plot of 15 invented household incomes in thousands. Fourteen dots cluster between 18 and 80; one dot sits far to the right at 240. A solid line marks the median at 33 and a dashed line marks the mean at 49.7, to the right of most dots.", cap:"One very high income pulls the mean to 49.7 thousand. The median stays at 33 thousand. Twelve of the 15 households earn less than the mean."},
      "So most households in this group earn **less than the average** (the mean). That isn’t a contradiction. It is what skew does.",
      "A mean can also be a value that nobody has. If 10 families have 18 children between them, the mean is 1.8 children per family, though every family has a whole number. That is fine for planning school places, but it doesn’t describe any real family.",
      {key:"For questions about a typical case of something skewed (incomes, house prices, waiting times), the median is usually the fairer summary. When a claim uses the mean, ask what the median is."},
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "In a blank spreadsheet, type `Price` in A1. In A2:A10 type nine home prices on one street, in thousands: 150, 160, 170, 175, 180, 190, 200, 210, 1500.",
      "In C1 type `=AVERAGE(A2:A10)`, in C2 `=MEDIAN(A2:A10)` and in C3 `=MODE(A2:A10)`.",
      {ex:"C1:  326.11…   (the mean)\nC2:  180       (the median)\nC3:  #N/A      (an error: no price appears twice, so there is no mode)", label:"Expected result", mono:true},
      "Numbers on iPhone shows a red warning triangle instead of #N/A. It means the same thing.",
      "Now change 1500 to 15000. The mean jumps to about 1,826. The median stays at 180. Change it back, then delete the 1500 so only eight prices are left. The median becomes 177.5: halfway between 175 and 180, the two middle values. The mean becomes 179.375.",
      {lab:"fl-average", t:"Practice: AVERAGE in the Formula Lab (works on a phone)"}
    ]},
    {h:"When the mean is the right choice", body:[
      "The mean isn’t the villain. It is the right average whenever you care about **totals**, because mean × count = total.",
      {list:[
        "A village planning its water supply needs the **mean** use per household. 400 households × mean use gives the total the reservoir must supply. The median can’t do that.",
        "A business forecasting next year’s sales needs the mean spent per customer, big spenders included.",
        "A person asking “what will a home like mine cost?” is better served by the **median**, or better still by the prices of similar homes."
      ]},
      "The honest approach is to give both when they differ a lot, and to say which one you used. When a headline says “the average family” or “the average price”, it often doesn’t say which average it means. Official statistics usually do, and they often publish more than one."
    ]},
    {h:"An average hides the spread", body:[
      "Two invented places have the same mean monthly temperature over a year: **15 °C**.",
      {table:[["Place (invented)","Mean","Coldest month","Warmest month"],["Coastal town","15 °C","11 °C","20 °C"],["Inland town","15 °C","1 °C","30 °C"]]},
      "Pack the same clothes for both and you’ll be wrong in one of them for most of the year. An average describes the center, never the whole story. Ask also for the **spread**: how far apart the values are. The simplest measure is the [[range-stat|range]], the highest value minus the lowest. Unit 5 teaches better measures of spread.",
      "The same goes for averages about people. “On average, the training raised scores by 4 points” could mean everyone gained about 4 points. It could also mean a few people gained 20 and most gained nothing. Both give the same mean. When a decision depends on what will happen to *you*, ask how much the results varied from person to person.",
      {lab:"fl-minmax", t:"Practice: highest minus lowest in the Formula Lab (works on a phone)"},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "In a blank part of your sheet, type `Town A` in E1 and `Town B` in F1. Type six daily temperatures for each, in E2:E7 and F2:F7. Town A: 14, 15, 16, 15, 14, 16. Town B: 3, 27, 15, 5, 25, 15.",
      "In E8 type `=AVERAGE(E2:E7)` and in E9 type `=MAX(E2:E7)-MIN(E2:E7)`. Copy E8:E9 into F8:F9 (or type them again with F).",
      {ex:"E8:  15    E9:  2     (Town A: mean 15, range 2)\nF8:  15    F9:  24    (Town B: mean 15, range 24)", label:"Expected result", mono:true},
      "Same mean, very different weather. The range shows it."
    ]}
   ],
   try:[
    {id:"t3u1-l3-x8", after:1, type:"number", q:"Eight bus journeys took 22, 18, 25, 40, 19, 21, 23 and 20 minutes. What is the **median** journey time?", answer:21.5, tol:0.01, unit:"minutes", hint2:"Sort the times first. With eight values, the median is halfway between the 4th and the 5th.", why:"Sorted: 18, 19, 20, 21, 22, 23, 25, 40. With eight values the two middle ones are the 4th and 5th: 21 and 22. The median is (21 + 22) ÷ 2 = 21.5 minutes.", wrongs:[
      {v:23.5, tol:0.01, why:"23.5 is the **mean** (188 ÷ 8). The median is the middle of the sorted list: (21 + 22) ÷ 2 = 21.5."},
      {v:29.5, tol:0.01, why:"You took the middle of the list without sorting it (40 and 19). Sort first: 18, 19, 20, 21, 22, 23, 25, 40."},
      {v:22, tol:0.01, why:"22 is only the 5th value. With an even count, the median is halfway between the two middle values: (21 + 22) ÷ 2."}
    ]},
    {id:"t3u1-l3-x1", after:1, type:"mcq", q:"The asking prices of nine homes on a street (in thousands) are 150, 160, 170, 175, 180, 190, 200, 210 and 1,500. A real estate agent’s flyer says “average price on this street: 326 thousand”. What is the best response?", options:[
      {t:"It’s the mean, pulled up by one mansion; the median is 180 thousand", ok:true, why:"Right. The mean is 2,935 ÷ 9 ≈ 326, but eight of the nine homes cost 210 thousand or less. The middle value of the sorted list is 180, which describes a typical home here much better."},
      {t:"The flyer must have made an arithmetic error", why:"The arithmetic is correct: the nine prices add up to 2,935, and 2,935 ÷ 9 ≈ 326. The issue is the choice of average, not the sum."},
      {t:"Use the mode instead, because it is always the fairest average", why:"Here every price is different, so there is no single mode. The median is the useful summary for typical prices."},
      {t:"Remove the 1,500 price, because a price that high must be a typing mistake", why:"A very high value isn’t automatically an error; mansions exist. Keep it and choose a summary that isn’t dragged by it, or report both."}
    ]},
    {id:"t3u1-l3-x6", after:1, type:"sort", q:"Sort each data set: is its mean likely to be well above its median (skewed to the right), or close to its median (roughly symmetric)?", buckets:["Mean well above median","Mean close to median"], items:[
      {t:"Annual incomes of everyone in a country", b:0, why:"A small number of very high incomes stretch the right-hand tail, pulling the mean above the median."},
      {t:"Heights of adult women in one country", b:1, why:"Heights cluster around the middle with roughly equal tails on both sides, so mean and median are close."},
      {t:"Number of followers of social media accounts", b:0, why:"Most accounts have few followers; a handful have millions. Extreme right skew."},
      {t:"Times to wait for a doctor’s appointment", b:0, why:"Waiting times can’t go below zero but can be very long, so a long right tail pulls the mean up."},
      {t:"Scores on a well-designed test where most people score in the middle", b:1, why:"If scores spread fairly evenly either side of the middle, mean and median nearly coincide."}
    ]},
    {id:"t3u1-l3-x3", after:3, type:"match", q:"Match each question to the summary that answers it best.", pairs:[
      ["What does a typical home in this town cost?","The median price","House prices are skewed by a few expensive homes; the median shows the middle of the market."],
      ["How much water will the whole village use?","The mean use per household","Mean × number of households = total, which is what the supply must meet."],
      ["Which shoe size should a shop stock most of?","The mode","The most common size is the one most customers need."],
      ["Do the students’ scores vary a lot?","The range (highest minus lowest)","The range describes spread, which no average shows."]
    ]},
    {id:"t3u1-l3-x7", after:3, type:"explain", q:"A council reports that the average (mean) household income in its town is 52,000, but most households a resident knows earn well below that. Explain how both can be true, and which figure you would ask for.", prompt:"Incomes are…", model:"Incomes are skewed: most households earn modest amounts and a few earn very large ones. Those few big values drag the mean upwards, while the median, the income of the middle household, barely moves. So the mean can be above what most households earn, and most can earn “less than the average” without any contradiction. For a question about a typical household, I’d ask for the median, and ideally for both figures and the spread.", points:["Says income data are skewed (a long tail of high values)", "Explains that a few large values pull the mean up", "Says the median is the middle value and barely moves", "Recommends the median for a “typical household” question"]},
   ],
   apply:{intro:"See the difference between averages in data of your own.", tasks:[
     {t:"Mean and median of your own numbers (works on a phone, about 15 minutes)", app:{all:[
       "Pick something you can count for ten days or ten items. Good choices are steps each day (a phone’s health app keeps these), money spent on food or messages received. Minutes on your phone also work, but screen-time settings show only about the last week, so note the other days yourself.",
       "Type the ten values in A2:A11.",
       "Type `=AVERAGE(A2:A11)`, `=MEDIAN(A2:A11)` and `=MAX(A2:A11)-MIN(A2:A11)` in three empty cells.",
       "Check one of them by hand: sort the values and find the middle (with ten values, halfway between the 5th and 6th)."
     ]}, write:"Your mean, median and range, and which one describes a typical day best"},
     {t:"Find an average in the news (works on a phone, about 15 minutes, optional)", how:[
       "Find a story that uses “average” (pay, price, rent, time, age).",
       "Find out which average it is (the original source usually says). If it is a mean, look for the median too."
     ], write:"The claim, which average it used, and the other average if you found it"}
   ], proof:"Mean, median and mode reacting differently to one extreme value, the same mean with two different ranges, and the three figures for your own data."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.5 “Measures of the Center of the Data” and Section 2.6 “Skewness and the Mean, Median, and Mode”"},
     {book:"openintro", where:"Chapter 2, Section 2.1 “Examining numerical data” (subsection “Robust statistics”)"}
   ]
  },
  /* ===================== LESSON 6 · Averages of groups ===================== */
  {id:"t3u1-l8", title:"Averages of groups and Simpson’s paradox", minutes:80,
   hook:{q:"Clinic A saw 400 patients, with a mean wait of 10 minutes. Clinic B saw 100 patients, with a mean wait of 30 minutes. What was the mean wait for all 500 patients?", options:["20 minutes","14 minutes","40 minutes","25 minutes"], answer:1, reveal:"**14 minutes.** Most patients went to the quick clinic, so the overall mean is closer to 10 than to 30. Averaging the two means (20) treats the clinics as if they were the same size. This lesson shows how to combine groups correctly, and how combining them can even reverse a result."},
   goals:[
     "Combine group averages with a weighted mean, by hand and with SUMPRODUCT",
     "Rebuild a combined rate from the counts",
     "Recognize Simpson’s paradox and explain it with a confounder (a hidden third factor)",
     "Notice when an average changes because the group changed"
   ],
   learn:[
    {h:"Averages of averages", body:[
      {lead:"Averaging two averages from groups of different sizes gives the wrong answer. Each group has to count according to its size."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      "An average in which each value counts according to its group’s size is a [[weighted-mean|weighted mean]]. The group sizes are the **weights**.",
      {ex:"Clinic A: 400 patients, mean wait 10 minutes.\nClinic B: 100 patients, mean wait 30 minutes.\n\nStep 1, total minutes in each clinic:  400 × 10 = 4,000   and   100 × 30 = 3,000\nStep 2, add them:                       4,000 + 3,000 = 7,000 minutes\nStep 3, divide by all patients:         7,000 ÷ 500 = 14 minutes\n\nWrong: (10 + 30) ÷ 2 = 20 minutes.", label:"Worked example: a weighted mean (invented figures)", mono:true},
      "Spreadsheets have a function that does steps 1 and 2 at once. `SUMPRODUCT` multiplies each pair of values and adds the results. With group sizes in B2:B3 and group means in C2:C3:",
      {ex:"=SUMPRODUCT(B2:B3,C2:C3)/SUM(B2:B3)", label:"Weighted mean in a spreadsheet", mono:true},
      "It works in Excel, Google Sheets, LibreOffice Calc and Numbers. The same idea applies to rates: the rate for two towns together is all events ÷ all people, not the average of the two rates.",
      {h:"Your turn 1 · works on a phone · about 10 minutes"},
      "In a blank spreadsheet, type `Section`, `Students` and `Mean score` in A1:C1. Row 2: `Morning`, 30, 70. Row 3: `Evening`, 10, 90.",
      "In C5 type `=SUMPRODUCT(B2:B3,C2:C3)/SUM(B2:B3)`. In C6 type `=AVERAGE(C2:C3)` to see the unweighted answer.",
      {ex:"C5:  75    (the weighted mean: (30 × 70 + 10 × 90) ÷ 40)\nC6:  80    (the plain average of 70 and 90: wrong here)", label:"Expected result", mono:true},
      "Now change the evening students from 10 to 30. Both cells show 80. When the groups are the same size, the weights don’t matter."
    ]},
    {h:"Simpson’s paradox", body:[
      "Sometimes a comparison points one way in every group, and the opposite way when the groups are combined. This is [[simpsons-paradox|Simpson’s paradox]]. A real example comes from a 1986 study in the *British Medical Journal* (Charig and colleagues). It compared two treatments for kidney stones.",
      {table:[["Stones","Open surgery","Keyhole surgery"],["Small","81 of 87 (93%)","234 of 270 (87%)"],["Large","192 of 263 (73%)","55 of 80 (69%)"]]},
      "“81 of 87” means 81 of the 87 patients were treated successfully. Open surgery had the higher success rate for small stones **and** for large stones.",
      {h:"Your turn 2 · works on a phone · about 6 minutes"},
      "Rebuild the overall success rate for each treatment from the counts. Add the successes, add the patients, then divide. Write both percentages, then compare with the answers on the next card."
    ]},
    {h:"How the paradox happens", body:[
      {ex:"Open surgery:     (81 + 192) ÷ (87 + 263) = 273 ÷ 350 = 0.78, so 78%\nKeyhole surgery:  (234 + 55) ÷ (270 + 80) = 289 ÷ 350 = 0.826, so about 83%", label:"Answer to Your turn 2", mono:true},
      "Overall, keyhole surgery looks better: 83% against 78%. Yet open surgery was better for both kinds of stone. How?",
      "Large stones are harder to treat. Most of the open-surgery patients had large stones (263 of 350). Most keyhole patients had small ones (270 of 350). Open surgery was given the harder cases, which pulled its overall rate down.",
      "Stone size here is a [[confounder]]: a third factor that affected both which treatment people got and how likely success was. When there is a confounder like this, the comparison inside each group is usually the fairer one. But splitting data isn’t always right. Which comparison answers your question depends on what causes what, so experts think about the causes before they decide.",
      {warn:"Whenever groups are combined (regions, years, hospitals, schools), ask whether they differ in a way that also affects the outcome. A combined figure can reverse what is true in every part."}
    ]},
    {h:"When the group changes, not the people", body:[
      "An average can move because **who is in the group** changed, even if nothing happened to anyone in it. This is called a [[composition-effect|composition effect]].",
      {ex:"A firm has 10 staff: 6 earn 25,000 and 4 earn 50,000.\nMean pay: (6 × 25,000 + 4 × 50,000) ÷ 10 = 350,000 ÷ 10 = 35,000\n\nThree of the lower-paid staff leave. Now 3 earn 25,000 and 4 earn 50,000.\nMean pay: (3 × 25,000 + 4 × 50,000) ÷ 7 = 275,000 ÷ 7 ≈ 39,286\n\nThe mean rose about 12%, but nobody got a raise.", label:"Worked example: a rise with no raises (invented figures)", mono:true},
      "Composition effects appear in school results (which students took the exam?), hospital results (which patients were admitted?) and average pay in a recession (who lost their jobs?). When an average changes, ask: **did the values change, or did the group change?**",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "A team has 10 people. Five earn 20 an hour and five earn 40 an hour. a) What is the mean hourly pay? b) Three of the people who earn 20 an hour leave. What is the new mean? Write both, then compare with the answers on the next card."
    ]},
    {h:"Questions to ask about any average", body:[
      {ex:"a) (5 × 20 + 5 × 40) ÷ 10 = 300 ÷ 10 = 30\nb) (2 × 20 + 5 × 40) ÷ 7 = 240 ÷ 7 ≈ 34.29", label:"Answer to Your turn 3", mono:true},
      "The mean rose from 30 to about 34.29, but nobody’s pay changed.",
      {list:[
        "**Which average?** Mean, median or mode (Lesson 5)?",
        "**Were groups of different sizes combined?** Then a weighted mean, or the counts, is needed.",
        "**Do the groups differ in a way that affects the result?** Then compare inside each group too.",
        "**Did the group change?** A different mix of people can move an average on its own."
      ]},
      {key:"Combine groups by counts and weights, never by averaging their averages, and check whether the mix of the groups explains the result."}
    ]}
   ],
   try:[
    {id:"t3u1-l3-x2", after:0, type:"number", q:"A school has two classes. Class A has 25 students with a mean score of 72. Class B has 15 students with a mean score of 80. What is the mean score of **all 40 students**?", answer:75, tol:0.01, unit:"points", why:"Weight by size: (25 × 72 + 15 × 80) ÷ 40 = (1,800 + 1,200) ÷ 40 = 3,000 ÷ 40 = 75.", wrongs:[
      {v:76, tol:0.01, why:"76 is the simple average of 72 and 80. It treats both classes as equal in size, but Class A has 25 students and Class B only 15."},
      {v:152, tol:0.01, why:"You added the two means. Means from groups can’t be added; multiply each by its group size, add, and divide by the total number of students."}
    ]},
    {id:"t3u1-l8-x1", after:2, type:"number", q:"A school has two exam rooms. In Room 1, 27 of 30 students passed. In Room 2, 33 of 60 passed. What percentage of **all** the students passed? (Round to one decimal place.)", answer:66.7, tol:0.1, unit:"%", why:"Add the counts: (27 + 33) ÷ (30 + 60) = 60 ÷ 90 = 0.667, so about 66.7%. Room 2 is twice as big, so it pulls the overall figure toward its 55%.", wrongs:[
      {v:72.5, tol:0.1, why:"72.5% is the average of 90% and 55%. That treats the rooms as the same size, but Room 2 has twice as many students. Add the counts instead."},
      {v:145, tol:0.1, why:"You added the two percentages. Percentages from different groups can’t be added; add the counts and divide."},
      {v:60, tol:0.1, why:"60 is the number of students who passed. Divide it by all 90 students: 66.7%."}
    ]},
    {id:"t3u1-l3-x4", after:2, type:"mcq", q:"In an invented study, Hospital X has a lower survival rate than Hospital Y overall. But Hospital X has a higher survival rate for patients admitted in a mild condition, and also for patients admitted in a severe condition. What is the most likely explanation?", options:[
      {t:"Hospital X treats a much larger share of severe patients", ok:true, why:"Severe patients are less likely to survive anywhere. That is Simpson’s paradox. Severity affects both which hospital patients go to and their chances, so the combined rate mostly reflects the mix of patients. Within each severity group, X does better."},
      {t:"The figures must contain an error, because this is mathematically impossible", why:"It is entirely possible, as the kidney stone study shows. It can happen whenever the two hospitals treat very different mixes of patients, and the mix also affects survival."},
      {t:"Hospital Y is better, because the overall figure is the one that counts", why:"The overall figure mixes in a difference in patients. For someone with a given condition, the within-group comparison shows X doing better."},
      {t:"The two hospitals must have exactly the same quality of care", why:"The within-group rates differ, with X higher in both. Nothing here suggests equal quality."}
    ]},
    {id:"t3u1-l3-x5", after:4, type:"mcq", q:"A report says “average earnings at the company rose 8% this year” in a year when the company laid off many of its lowest-paid workers. What should you ask first?", options:[
      {t:"Did people’s pay rise, or did the average rise because lower-paid workers left?", ok:true, why:"Right. Removing lower values from a group raises its mean even if nobody’s pay changes: a composition effect. Ask for the change in pay for people who stayed."},
      {t:"Was the 8% calculated with the correct formula?", why:"The arithmetic may be perfect. The issue is that the group itself changed, so the average compares different sets of people."},
      {t:"Is the median also up 8%?", why:"A good second question, but not the first: the median can rise for the same reason, when lower-paid workers leave. First ask whether the pay of the people who stayed changed."},
      {t:"Nothing: an 8% rise in average earnings is clearly good news for staff", why:"Not necessarily. If the rise comes from lower-paid staff leaving, the people still there may have had no rise at all, and the people who left lost their jobs."}
    ]},
   ],
   apply:{intro:"Combine groups correctly with your own numbers.", tasks:[
     {t:"A weighted mean you can change (works on a phone, about 10 minutes)", app:{all:[
       "In a new sheet, type `Clinic`, `Patients` and `Mean wait` in A1:C1. Row 2: `A`, 400, 10. Row 3: `B`, 100, 30.",
       "In C5 type `=SUMPRODUCT(B2:B3,C2:C3)/SUM(B2:B3)`. Check: 14.",
       "Add a third clinic in row 4: `C`, 500, 20. Change the formula to use rows 2 to 4: `=SUMPRODUCT(B2:B4,C2:C4)/SUM(B2:B4)`. Check: 17.",
       "Work out the plain average of the three means (10, 30, 20) in your head: 20. Why is the weighted mean lower?"
     ]}, write:"Your two weighted means and the reason the weighted mean is lower than 20"},
     {t:"Spot a changing group (works on a phone, about 10 minutes, optional)", how:[
       "Think of an average you have seen change: a team’s average age, a school’s average score, a shop’s average sale.",
       "Write down one way the group itself might have changed: who joined, who left, who was counted."
     ], write:"The average, and how the group may have changed"}
   ], proof:"A weighted mean of 14 for two clinics and 17 for three, and one example of a group that changed."},
   read:[
     {book:"ostat", where:"Chapter 2, Section 2.5 “Measures of the Center of the Data”", note:"See the part on finding a mean from a frequency table: each value counts according to how often it appears, which is a weighted mean."},
     {book:"openintro", where:"Chapter 2, Section 2.2 “Considering categorical data” (subsection “Row and column proportions”)"}
   ]
  },
  /* ===================== LESSON 7 · Tests and false alarms ===================== */
  {id:"t3u1-l4", title:"Tests and false alarms", minutes:85,
   hook:{q:"A condition affects 1 in 1,000 people. A test finds 99% of people who have it, and wrongly flags 1% of people who don’t. Someone picked at random tests positive. Roughly what is the chance they have the condition?", options:["About 99%","About 90%","About 50%","About 9%"], answer:3, reveal:"**About 9%.** Picture 100,000 people. 100 have the condition, and 99 of them test positive. The other 99,900 don’t, but 1% of them, 999 people, test positive too. So 99 of the 1,098 positives really have it: about 9%. Most people guess far higher, and so do many professionals. This lesson shows the counting method that makes it clear."},
   goals:[
     "Explain in plain words why the chance of A given B differs from the chance of B given A",
     "Name the four outcomes of a test, and say what sensitivity, specificity and the false positive rate mean",
     "Count people through a test with natural frequencies, by hand and in a spreadsheet",
     "Work out the share of positive results that are right"
   ],
   learn:[
    {h:"“Of whom?”: conditional probability", body:[
      {lead:"Many mistakes with chances come from swapping two questions that sound alike."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      "Most professional basketball players are tall. But most tall people are not professional basketball players. “The chance someone is tall, **given** they play professionally” is high. “The chance someone plays professionally, **given** they are tall” is tiny. The words are the same; the group you start from is different.",
      "A chance that applies only inside a group is a [[conditional-probability|conditional probability]]. Its denominator is that group, not everyone. Words that signal one: *given*, *among*, *of those who*, *if*.",
      {key:"Before you trust a chance or a percentage, ask “out of whom?” The chance of A among Bs and the chance of B among As can be very different."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In a class of 30 students, 12 play a sport. 9 of those 12 also play music. Of the 18 who don’t play a sport, 6 play music. Work out: a) of the students who play a sport, what share play music? b) of the students who play music, what share play a sport? Write both as percentages, then compare with the answers on the next card."
    ]},
    {h:"The four outcomes of a test", body:[
      {ex:"a) Sport players who play music:  9 of 12 = 9 ÷ 12 = 0.75, so 75%\nb) Music players: 9 + 6 = 15.  Of them, 9 play a sport: 9 ÷ 15 = 0.6, so 60%", label:"Answer to Your turn 1", mono:true},
      "Same 9 students, two different denominators, two different answers.",
      "Any yes-or-no test (a medical test, a spam filter, a fraud alarm, a smoke detector) can be right or wrong in two ways each.",
      {table:[["","Test says yes","Test says no"],["Really yes","True positive","**False negative** (missed)"],["Really no","**False positive** (false alarm)","True negative"]]},
      "A [[false-positive|false positive]] is a false alarm. A [[false-negative|false negative]] is a miss. Three numbers describe the test and the group it is used in.",
      {list:[
        "[[test-sensitivity|Sensitivity]]: of the people who really have the condition, the share the test catches. A test with 90% sensitivity misses 10 in 100 of them.",
        "[[test-specificity|Specificity]]: of the people who don’t have the condition, the share the test correctly clears. 95% specificity means a [[false-positive-rate|false positive rate]] of 100% − 95% = 5%: 5 in 100 of them get a false alarm.",
        "The [[base-rate|base rate]], also called the [[prevalence]]: how common the condition is in the group being tested, before any test."
      ]},
      "Sensitivity and specificity are conditional probabilities. Each starts from people whose true condition is known. But a person with a result wants the reverse: **given my positive result, how likely is it that I have the condition?** That is the [[predictive-value|positive predictive value]], and it depends strongly on the base rate."
    ]},
    {h:"Counting it out: natural frequencies", body:[
      "Researchers such as Gerd Gigerenzer and Ulrich Hoffrage (1995) found that people reason far better about tests when the information comes as **natural frequencies** (counts of people) than as percentages. Here is the method, with an invented test: base rate 1%, sensitivity 90%, false positive rate 5%.",
      {fig:'<svg viewBox="0 0 340 362"><rect class="d-panel" x="95" y="8" width="150" height="46" rx="8" stroke-width="2"/><text x="170" y="29" text-anchor="middle">10,000 people</text><text class="s" x="170" y="46" text-anchor="middle">all tested</text><path class="d-ink" d="M150 54 L90 88 M190 54 L250 88" fill="none" stroke-width="2"/><rect class="d-rose" x="30" y="88" width="120" height="46" rx="8" stroke-width="2"/><text x="90" y="108" text-anchor="middle">100</text><text class="s" x="90" y="125" text-anchor="middle">have it (1%)</text><rect class="d-lup" x="190" y="88" width="120" height="46" rx="8" stroke-width="2"/><text x="250" y="108" text-anchor="middle">9,900</text><text class="s" x="250" y="125" text-anchor="middle">don’t (99%)</text><path class="d-ink" d="M75 134 L45 184 M105 134 L130 184 M235 134 L210 184 M265 134 L295 184" fill="none" stroke-width="2"/><text class="s" x="48" y="164" text-anchor="end">90%</text><text class="s" x="126" y="164">10%</text><text class="s" x="214" y="164" text-anchor="end">5%</text><text class="s" x="292" y="164">95%</text><rect class="d-gold" x="7" y="184" width="76" height="46" rx="8" stroke-width="2"/><text x="45" y="204" text-anchor="middle">90</text><text class="s" x="45" y="221" text-anchor="middle">positive</text><rect class="d-panel" x="92" y="184" width="76" height="46" rx="8" stroke-width="2"/><text x="130" y="204" text-anchor="middle">10</text><text class="s" x="130" y="221" text-anchor="middle">negative</text><rect class="d-gold" x="172" y="184" width="76" height="46" rx="8" stroke-width="2"/><text x="210" y="204" text-anchor="middle">495</text><text class="s" x="210" y="221" text-anchor="middle">positive</text><rect class="d-panel" x="257" y="184" width="76" height="46" rx="8" stroke-width="2"/><text x="295" y="204" text-anchor="middle">9,405</text><text class="s" x="295" y="221" text-anchor="middle">negative</text><path class="d-ink" d="M45 230 L110 262 M210 230 L200 262" fill="none" stroke-width="1.5" stroke-dasharray="4 3"/><rect class="d-gold" x="30" y="262" width="280" height="92" rx="8" stroke-width="2"/><text x="170" y="286" text-anchor="middle">Positives: 90 + 495 = 585</text><text x="170" y="310" text-anchor="middle">Really have it: 90 of 585</text><text x="170" y="334" text-anchor="middle">90 ÷ 585 ≈ 15%</text></svg>', alt:"A tree. 10,000 people split into 100 who have the condition and 9,900 who don’t. The 100 split into 90 positive (90%) and 10 negative (10%). The 9,900 split into 495 positive (5%) and 9,405 negative (95%). The two positive groups combine: 585 positives, of whom 90 really have it, about 15%.", cap:"Natural frequencies: count people, not probabilities. Only about 15% of positives are true positives (invented test)."},
      {ol:["Start with a round number of people: **10,000**.","Apply the base rate: 1% have the condition (**100**); **9,900** don’t.","Apply the sensitivity to the 100: 90% test positive (**90**); **10** are missed.","Apply the false positive rate to the 9,900: 5% test positive (**495**); **9,405** are cleared.","Count all positives: 90 + 495 = **585**. Of those, 90 have the condition: 90 ÷ 585 ≈ **15.4%**."]},
      "So a positive result from this test, used on people with no special reason to suspect the condition, is right only about 1 time in 6 or 7 (90 of 585). The test isn’t bad: it catches 90% of cases. There are simply far more healthy people for false alarms to happen to.",
      "A **negative** result is very reassuring here. 9,405 of the 9,415 negatives (99.9%) really don’t have the condition.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Use the same test (sensitivity 90%, false positive rate 5%) in a group where the base rate is **2%**. Start with 10,000 people and follow the five steps above. How many test positive, and what share of them have the condition? Write your counts, then compare with the answers on the next card."
    ]},
    {h:"A spreadsheet that counts people", body:[
      {ex:"Have it:          2% of 10,000 = 200\nTrue positives:   90% of 200 = 180\nDon’t have it:    10,000 − 200 = 9,800\nFalse positives:  5% of 9,800 = 490\nAll positives:    180 + 490 = 670\nShare that is real: 180 ÷ 670 ≈ 0.269, so about 26.9%", label:"Answer to Your turn 2", mono:true},
      "Doubling the base rate from 1% to 2% took the share of real positives from about 15% to about 27%. The test didn’t change.",
      {h:"Your turn 3 · works on a phone · about 12 minutes"},
      "Build the same counting in a spreadsheet, so you can change the numbers. In a blank sheet, type the labels and starting values:",
      {table:[["Column A","Column B"],["A1 `People`","B1 `10000`"],["A2 `Base rate`","B2 `1%`"],["A3 `Sensitivity`","B3 `90%`"],["A4 `False positive rate`","B4 `5%`"]]},
      "Then type five labels in A6:A10 and five formulas in B6:B10:",
      {table:[["Label in column A","Formula in column B"],["A6 `Have it`","B6 `=B1*B2`"],["A7 `True positives`","B7 `=B6*B3`"],["A8 `Don’t have it`","B8 `=B1-B6`"],["A9 `False positives`","B9 `=B8*B4`"],["A10 `Share that is real`","B10 `=B7/(B7+B9)`"]]},
      {ex:"B6:   100\nB7:   90\nB8:   9900\nB9:   495\nB10:  0.1538…   (shown as a percentage: about 15.4%)", label:"Expected result", mono:true},
      "Now change B2 to `2%`. B10 should show about 0.2687, the answer to Your turn 2. Keep this sheet: Lesson 8 adds to it.",
      {lab:"practice", t:"Your turn 3: a calculator that counts people (practice sheet; it holds one sheet at a time, so tap Clear the sheet first)"}
    ]}
   ],
   try:[
    {id:"t3u1-l4-x2", after:1, type:"sort", q:"For the smoke alarm, “positive” means the alarm sounds. For the spam filter, “positive” means the filter puts an email in the spam folder. Sort each event into the right outcome.", buckets:["True positive","False positive","False negative","True negative"], items:[
      {t:"A pan of oil catches fire on the stove, and the alarm sounds", b:0, why:"There really is a fire and the alarm sounded: a true positive."},
      {t:"The alarm sounds because steam from a shower drifted under it", b:1, why:"No smoke, but the alarm went off: a false alarm, which is a false positive."},
      {t:"A fire starts in the room and the alarm stays silent because its battery is dead", b:2, why:"There was smoke but the alarm missed it: a false negative, the dangerous kind of error here."},
      {t:"A quiet night, no smoke, no alarm", b:3, why:"Nothing happened and the alarm correctly stayed silent: a true negative."},
      {t:"A spam filter puts a real message from your doctor into the spam folder", b:1, why:"The filter said “spam” (a positive) about a real email: a false positive."},
      {t:"A spam filter lets a scam email into your inbox", b:2, why:"It was spam, but the filter said “not spam” (a negative): a false negative."}
    ]},
    {id:"t3u1-l4-x3", after:3, type:"number", q:"A screening test is used on 1,000 people. 2% have the condition. The test catches 95% of people who have it and wrongly flags 10% of people who don’t. **How many people test positive in total?**", answer:117, tol:0, unit:"people", why:"Have it: 2% of 1,000 = 20; 95% of 20 = 19 true positives. Don’t have it: 980; 10% of 980 = 98 false positives. Total positives: 19 + 98 = 117.", wrongs:[
      {v:19, tol:0, why:"19 is the true positives only. Add the false positives: 10% of the 980 people without the condition, which is 98."},
      {v:98, tol:0, why:"98 is the false positives only. Add the 19 true positives (95% of the 20 who have it)."},
      {v:119, tol:0, why:"You took 10% of all 1,000 (100) instead of 10% of the 980 who don’t have it. False positives can only come from people without the condition: 98, plus 19 true positives = 117."},
      {v:118, tol:0, why:"You counted all 20 people with the condition as positives. The test catches 95% of them, so 19 test positive: 19 + 98 = 117."}
    ]},
    {id:"t3u1-l4-x4", after:3, type:"number", q:"Same test and group as before (19 true positives, 98 false positives). If someone in this group tests positive, what is the chance they have the condition? Give a percentage to one decimal place.", answer:16.2, tol:0.15, unit:"%", hint2:"Divide the true positives by all positives.", why:"19 ÷ 117 ≈ 0.162, so about 16.2%. Roughly 1 positive in 6 is a real case: the false positives from the large healthy group outnumber the true positives five to one.", wrongs:[
      {v:95, tol:0.5, why:"95% is the sensitivity: the chance of a positive **given** the condition. The question asks the reverse: the chance of the condition **given** a positive, 19 ÷ 117."},
      {v:19.4, tol:0.15, why:"You divided 19 by 98 (the false positives). Divide by all positives: 19 + 98 = 117."},
      {v:90, tol:0.5, why:"90% is the specificity (the share of healthy people correctly cleared). It doesn’t tell you what a positive means without the base rate."}
    ]},
    {id:"t3u1-l4-x7", after:3, type:"explain", q:"A screening test catches 90% of people with a condition and gives a false alarm to 5% of people without it. The condition affects 1 in 200 people with no symptoms. Explain to a friend why a positive result for such a person is still probably a false alarm.", hint:"Imagine 20,000 people and count both kinds of positive result.", model:"Picture 20,000 people. Only 1 in 200, so **100**, have the condition, and the test catches 90 of them. But 19,900 don’t have it, and 5% of them, **995** people, get a false alarm. That makes 1,085 positives, of whom only 90 really have it: about **8%**. The test is good, but healthy people far outnumber sick ones, so false alarms swamp the true cases. That’s why a positive screen is followed by a more accurate test.", points:["Starts from a round number of people and applies the base rate", "Counts the true positives (90) and the false positives (995)", "Works out that only about 8% of positives have the condition", "Explains that the low base rate is why false alarms dominate"]},
   ],
   apply:{intro:"Use your calculator sheet from Your turn 3.", tasks:[
     {t:"Explore the base rate (works on a phone, about 10 minutes)", app:{all:[
       "Open the sheet from Your turn 3.",
       "Change B2 (the base rate) to `0.1%`, then `10%`, then `50%`. Each time, write down B10 as a percentage.",
       "Check: about 1.8% at 0.1%, about 66.7% at 10%, and about 94.7% at 50%.",
       "Set B2 back to `1%`. Then change B4 (the false positive rate) to `1%`. B10 becomes about 47.6%. A test with fewer false alarms helps a lot when the condition is rare."
     ]}, write:"Your four results, and one sentence on what the base rate does"},
     {t:"Explain it to someone (works on a phone, about 10 minutes, optional)", how:[
       "Pick the lesson’s example or Your turn 2.",
       "Explain to a friend or family member, with a crowd of 10,000 people, why a positive result can be wrong more often than right.",
       "Notice which part they found surprising."
     ], write:"How you explained it, and what surprised them"}
   ], proof:"A calculator that gives about 15.4% for the lesson’s example, and your four results from the Apply task."},
   read:[
     {book:"ostat", where:"Chapter 3, Section 3.1 “Terminology” (conditional probability), Section 3.4 “Contingency Tables” and Section 3.5 “Tree and Venn Diagrams”"},
     {book:"openintro", where:"Chapter 3, Section 3.2 “Conditional probability” (subsection “Tree diagrams”)", note:"Its mammogram example uses the same reasoning with probabilities instead of counts."}
   ]
  },
  /* ===================== LESSON 8 · The base rate changes everything ===================== */
  {id:"t3u1-l10", title:"The base rate changes everything", minutes:80,
   hook:{q:"The test from Lesson 7 (sensitivity 90%, false positive rate 5%) is used on 100,000 people who already have symptoms. In this group, 20% have the condition. Roughly what share of the positive results are right?", options:["About 15%","About 50%","About 82%","About 98%"], answer:2, reveal:"**About 82%.** 20,000 people have the condition and 18,000 of them test positive. Of the 80,000 who don’t, 5% (4,000) test positive. So 18,000 of 22,000 positives are right. Same test as in Lesson 7, very different meaning. This lesson shows why, and where else it matters."},
   goals:[
     "Show with counts how the same test means different things at different base rates",
     "Work out what a negative result means, and when it is less reassuring",
     "Apply the same counting to fraud alerts, spam filters and detectors",
     "Recognize base-rate neglect and the prosecutor’s fallacy"
   ],
   learn:[
    {h:"Same test, different groups", body:[
      {lead:"In Lesson 7, the share of real positives rose from about 15% to about 27% when the base rate went from 1% to 2%. This lesson follows that idea further."},
      "**Time for this lesson:** about 20 minutes of reading and about 60 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      "Take the same test (sensitivity 90%, false positive rate 5%) and use it in different groups of 100,000 people.",
      {ex:"Base rate 0.1%: 100 have it, 99,900 don’t\n  True positives:  90% of 100 = 90\n  False positives: 5% of 99,900 = 4,995\n  Share real:      90 ÷ (90 + 4,995) ≈ 1.8%\n\nBase rate 1%: 1,000 have it, 99,000 don’t\n  True positives:  90% of 1,000 = 900\n  False positives: 5% of 99,000 = 4,950\n  Share real:      900 ÷ (900 + 4,950) ≈ 15.4%", label:"Worked example: two base rates, same test", mono:true},
      {h:"Your turn 1 · works on a phone · about 6 minutes"},
      "Now do the third group yourself: 100,000 people with a base rate of **20%**. Work out the true positives, the false positives and the share of positives that are real. Then compare with the answers on the next card."
    ]},
    {h:"What a negative result means", body:[
      {ex:"Have it:          20% of 100,000 = 20,000\nTrue positives:   90% of 20,000 = 18,000\nDon’t have it:    80,000\nFalse positives:  5% of 80,000 = 4,000\nShare real:       18,000 ÷ 22,000 ≈ 0.818, so about 82%", label:"Answer to Your turn 1", mono:true},
      {table:[["Base rate","True positives","False positives","Positives who have it"],["0.1%","90","4,995","about 1.8%"],["1%","900","4,950","about 15%"],["20%","18,000","4,000","about 82%"]]},
      "Where the condition is rare, most positives are false alarms. Where it is common (for example, among people who already have symptoms), a positive is usually right. The test didn’t change; the base rate did.",
      {list:[
        "This is why a positive result from **screening** (testing people who have no symptoms) is usually followed by a more accurate test. Only then is anyone told they have the condition.",
        "It is why testing everyone for a rare problem can create many false alarms, with real costs: worry, more tests, and sometimes treatment that wasn’t needed.",
        "And it is why one positive result means different things for different people, depending on their risk before the test."
      ]},
      "The base rate also changes what a **negative** means. Take 10,000 people from the 20% group. 2,000 have the condition, and the test misses 10% of them: 200 people. 8,000 don’t have it, and 95% of them test negative: 7,600 people. So there are 7,800 negatives, and 200 of them are missed cases: about 1 in 39.",
      "In 10,000 people from the 1% group, only 10 of the 9,415 negatives are missed cases: about 1 in 940. For someone at high risk, a negative from a test that misses 10% of cases may need a repeat or a different test.",
      {warn:"Ignoring the base rate (“the test is 95% accurate, so a positive means a 95% chance”) is called [[base-rate-neglect|base-rate neglect]]. It is one of the most common reasoning errors, and it isn’t a matter of intelligence: percentages hide the crowd of false alarms."},
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "Open your sheet from Lesson 7, Your turn 3. (If you don’t have it, build it again from that lesson: it takes about 10 minutes. In the practice sheet, tap **+ Row** once to get row 13.) Add three rows for negative results:",
      {table:[["Label in column A","Formula in column B"],["A11 `Missed`","B11 `=B6-B7`"],["A12 `True negatives`","B12 `=B8-B9`"],["A13 `Share of negatives that are wrong`","B13 `=B11/(B11+B12)`"]]},
      {ex:"Base rate 1%:   B11 10    B12 9405   B13 0.00106…  (about 1 in 940)\nBase rate 20%:  B11 200   B12 7600   B13 0.0256…   (about 1 in 39)", label:"Expected result (with 10,000 people in B1)", mono:true},
      "Change B2 from `1%` to `20%` to see the second line. Your numbers match the counts above: 10 missed among 9,415 negatives, and 200 missed among 7,800."
    ]},
    {h:"Far beyond medicine", body:[
      "The same counting works for any detector. All the examples here are invented.",
      {list:[
        "**Fraud alerts.** A bank checks 50,000 card payments; 1 in 500 (**100**) are fraud. Its system catches 90% (**90**) and flags 2% of genuine payments (**998** of 49,900). Of 1,088 alerts, only 90 are fraud: about 8%. This is one reason banks often ask you to confirm a flagged payment instead of simply blocking your card.",
        "**Spam filters.** If 30 in 100 emails are spam (3,000 of 10,000), a filter that catches 98% (**2,940**) and wrongly flags 1% of real emails (**70** of 7,000) is right about 98% of the time when it flags something: 2,940 of 3,010. When the thing is common, flags are usually right.",
        "**AI-writing or copying detectors.** If a detector wrongly flags 1% of honest essays, a teacher who runs 1,000 honest essays through it can expect about **10** false accusations. A flag is a reason to look closer and talk to the writer, never proof on its own."
      ]},
      {h:"Your turn 3 · works on a phone · about 6 minutes"},
      "A bank checks 40,000 payments. 1 in 400 are fraud. Its system catches 90% of the fraud and wrongly flags 1% of genuine payments. How many alerts are there, and what share of them are fraud? Work it out on paper, then compare with the answers on the next card."
    ]},
    {h:"The prosecutor’s fallacy", body:[
      {ex:"Fraud:              40,000 ÷ 400 = 100\nCaught (true alerts): 90% of 100 = 90\nGenuine:            40,000 − 100 = 39,900\nFalse alerts:       1% of 39,900 = 399\nAll alerts:         90 + 399 = 489\nShare that is fraud: 90 ÷ 489 ≈ 0.184, so about 18%", label:"Answer to Your turn 3", mono:true},
      "Courts face the same trap. Suppose a forensic test finds that a suspect matches a sample from a crime scene. An expert says a random innocent person would match by chance only **1 time in 100,000**.",
      "It is tempting to conclude: “so the chance this person is innocent is 1 in 100,000”. That swaps the two conditional probabilities. The chance of a **match, given innocence** is not the chance of **innocence, given a match**. This error is called the [[prosecutors-fallacy|prosecutor’s fallacy]].",
      {ex:"Suppose 2,000,000 people could have committed the crime.\n\nInnocent people who would match by chance: about 2,000,000 ÷ 100,000 = 20\nSo, besides the real culprit, about 20 innocent people match.\n\nIf the match were the only evidence, the suspect would be one of about 21 people who match.", label:"Worked example: what a match means (invented figures)", mono:true},
      "Other evidence (where the person was, witnesses, a reason to do it) changes the picture. That is the point: a match makes the group smaller, but it doesn’t settle the question alone. Real cases also have to consider lab errors and close relatives, which can make a misleading match more likely than the headline figure suggests.",
      {tip:"For any “1 in a million” claim, ask: out of how many people or events? If each of the world’s 8 billion people faced a one-in-a-million chance once a day, it would happen to about 8,000 people every day."}
    ]}
   ],
   try:[
    {id:"t3u1-l4-x1", after:1, type:"mcq", q:"A news story says: “70% of people in the hospital with the illness were unvaccinated.” Which conclusion follows from this figure alone?", options:[
      {t:"None yet: you also need the share of everyone who is unvaccinated", ok:true, why:"Right. The 70% is “unvaccinated, given in the hospital”. To judge the vaccine, compare the chance of a hospital stay in each group. Picture 100 patients from a town of 1,000. If only 10% of the town (100 people) were unvaccinated, they supply 70 patients and the other 900 supply 30: the unvaccinated were far more at risk. If 90% of the town (900 people) were unvaccinated, they supply 70 patients and the 100 vaccinated people supply 30: then the vaccinated were more at risk. The base rate decides."},
      {t:"An unvaccinated person has a 70% chance of going to the hospital with the illness", why:"That swaps the conditional probability. 70% describes people who are already in the hospital. It is not the chance that an unvaccinated person ends up there, which is far smaller."},
      {t:"The vaccine prevents 70% of hospital stays", why:"A share of patients isn’t an effectiveness figure. You would need hospital rates in both vaccinated and unvaccinated groups."},
      {t:"Vaccinated people make up 30% of the population", why:"The 30% describes patients, not the population. The population share could be quite different."}
    ]},
    {id:"t3u1-l10-x1", after:1, type:"number", q:"A shop’s security gate wrongly beeps for 0.5% of shoppers who have paid. In one week, 3,000 shoppers who have paid walk through it. About how many false alarms should the shop expect?", answer:15, tol:0, unit:"false alarms", why:"0.5% as a decimal is 0.005. 3,000 × 0.005 = 15. A small rate times many people still gives real false alarms.", wrongs:[
      {v:150, tol:0, why:"150 would be 5% of 3,000. 0.5% is ten times smaller: 3,000 × 0.005 = 15."},
      {v:1.5, tol:0, why:"1.5 would be 0.05%. 0.5% of 3,000 is 3,000 × 0.005 = 15."},
      {v:0, tol:0, why:"0.5% is small but not zero. Across 3,000 shoppers it adds up to about 15 false alarms."}
    ]},
    {id:"t3u1-l4-x5", after:3, type:"mcq", q:"Fatima’s bank texts her about a “suspicious payment”. The bank’s system flags about 2% of genuine payments, and fraud is rare. What is the most sensible reading of the alert?", options:[
      {t:"It could well be a false alarm; check the payment through the bank’s app or official number, then confirm or report it", ok:true, why:"Right. When fraud is rare, most alerts are false positives, but some are real, so she should check it. She should use the bank’s app or the number on her card, not a link or number in the message. This also protects her from scam texts that pretend to be the bank."},
      {t:"It is almost certainly fraud, because the system is very accurate", why:"Accurate at what? With rare fraud, even a 2% false alarm rate on genuine payments produces many more false alerts than real ones."},
      {t:"It can be ignored, because most alerts are false alarms", why:"Most may be false, but a real fraud is costly. The alert is a reason to check, not to panic or ignore."},
      {t:"She should reply to the text with her card details so the bank can check", why:"Never send card details by text. Contact the bank through a route you already trust."}
    ]},
    {id:"t3u1-l4-x6", after:3, type:"mcq", q:"An expert tells a jury: “The chance that an innocent person would match this sample is 1 in 50,000.” A juror concludes: “So there’s only a 1 in 50,000 chance the defendant is innocent.” What is wrong with the juror’s reasoning?", options:[
      {t:"It swaps “match given innocent” for “innocent given match”", ok:true, why:"Right: the prosecutor’s fallacy. In a large population, several innocent people would match too. In a city of 1,000,000 possible suspects, about 20 innocent people would match by chance. The match alone puts the defendant in a group of about 21, not near certainty."},
      {t:"Nothing: the two statements mean the same thing", why:"They have different denominators. One is about innocent people; the other is about people who match."},
      {t:"The chance should be 1 in 25,000, because there are two possibilities", why:"Two possible outcomes don’t make them equally likely. The real issue is swapping the conditional probability."},
      {t:"Forensic matches are never meaningful evidence", why:"They can be strong evidence, especially combined with other evidence. The problem is how the number is read."}
    ]},
   ],
   apply:{intro:"Use the counting method on situations from your own life.", tasks:[
     {t:"Test the spam example (works on a phone, about 10 minutes)", app:{all:[
       "Open your calculator sheet. Set B1 to `10000`, B2 (the base rate) to `30%`, B3 (sensitivity) to `98%` and B4 (false positive rate) to `1%`.",
       "Check: B7 shows 2940, B9 shows 70 and B10 about 0.977 (about 98%). This is the spam filter from the lesson.",
       "Now set B2 to `1%`, as if almost none of your email were spam. B10 drops to about 0.497 (about 50%)."
     ]}, write:"B10 at 30% and at 1%, and what this means for a spam folder"},
     {t:"Find a “1 in a million” claim (works on a phone, about 10 minutes, optional)", how:[
       "Find a claim that something is very rare: “1 in a million”, “one in ten thousand”.",
       "Ask: out of how many people or events? Multiply to see how many times it would happen in a whole country or in a year."
     ], write:"The claim and how often it would really happen"}
   ], proof:"Negative-result rows added to your calculator, and the spam example worked at two base rates."},
   read:[
     {book:"openintro", where:"Chapter 3, Section 3.2 “Conditional probability” (subsections “Tree diagrams” and “Bayes’ Theorem”)", note:"Uses probability notation; the natural-frequency method in this lesson gives the same answers."},
     {book:"ostat", where:"Chapter 3, Section 3.5 “Tree and Venn Diagrams”"}
   ]
  },
  /* ===================== LESSON 9 · Big numbers and real money ===================== */
  {id:"t3u1-l5", title:"Big numbers and real money", minutes:85,
   hook:{q:"How long is a million seconds? And a billion seconds?", options:["About 12 days, and about 32 years","About 12 days, and about 120 days","About 1 year, and about 10 years","About 3 hours, and about 1 month"], answer:0, reveal:"**About 12 days, and about 32 years.** A million seconds is 1,000,000 ÷ 86,400 seconds a day ≈ 11.6 days. A billion is a thousand times more: about 31.7 years. In headlines “million” and “billion” sound like neighbors, but they are as far apart as twelve days and thirty-two years. This lesson is about getting a feel for size, and about money that changes value over time."},
   goals:[
     "Read thousands, millions, billions and trillions as powers of ten, including the spreadsheet’s E+09 form",
     "Make big numbers meaningful: per person, per day, and as a share of a total",
     "Convert money between years with a price index, and tell nominal from real changes"
   ],
   learn:[
    {h:"Thousand, million, billion, trillion", body:[
      {lead:"Thousand, million, billion and trillion are each a thousand times the one before."},
      "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and an Apply task. Everything **works on a phone**. One optional step in the Apply task is easier on a computer, and it has a **Phone only?** line.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="18" text-anchor="middle">Counting seconds</text><rect class="d-sage" x="40" y="30" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="51" text-anchor="middle">1 thousand seconds</text><text class="s" x="170" y="69" text-anchor="middle">about 17 minutes</text><rect class="d-lup" x="40" y="110" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="131" text-anchor="middle">1 million seconds</text><text class="s" x="170" y="149" text-anchor="middle">about 11.6 days</text><rect class="d-gold" x="40" y="190" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="211" text-anchor="middle">1 billion seconds</text><text class="s" x="170" y="229" text-anchor="middle">about 31.7 years</text><rect class="d-rose" x="40" y="270" width="260" height="50" rx="8" stroke-width="2"/><text x="170" y="291" text-anchor="middle">1 trillion seconds</text><text class="s" x="170" y="309" text-anchor="middle">about 31,700 years</text><text class="s" x="178" y="99">× 1,000</text><text class="s" x="178" y="179">× 1,000</text><text class="s" x="178" y="259">× 1,000</text><path class="d-ink" d="M170 80 L170 108 M170 160 L170 188 M170 240 L170 268" stroke-width="2" fill="none"/></svg>', alt:"Four stacked boxes, each a thousand times the one above. 1 thousand seconds is about 17 minutes. 1 million seconds is about 11.6 days. 1 billion seconds is about 31.7 years. 1 trillion seconds is about 31,700 years.", cap:"Each step is a thousand times bigger (years of 365.25 days)."},
      "Big numbers have many zeros, so people count the zeros instead. **10³** (say “ten to the power of three”) means 10 × 10 × 10 = 1,000: a 1 followed by 3 zeros. **10⁹** means a 1 followed by 9 zeros: a billion.",
      {table:[["Name · power of ten · spreadsheet","Written out"],["Thousand · 10³ · `1E+03`","1,000"],["Million · 10⁶ · `1E+06`","1,000,000"],["Billion · 10⁹ · `1E+09`","1,000,000,000"],["Trillion · 10¹² · `1E+12`","1,000,000,000,000"]]},
      "Each step of 10 is one [[order-of-magnitude|order of magnitude]]. A million and a billion are three orders of magnitude apart. Getting the order of magnitude right matters more than any decimal place.",
      "Scientists write big numbers in [[scientific-notation|scientific notation]]: a number times a power of ten. 3,200,000,000 is 3.2 × 10⁹, “3.2 billion”. A spreadsheet writes the same number as `3.2E+09`: the **E+09** means “× 10⁹”. You see this when a cell is formatted as scientific, or when a number is too long for its cell.",
      {warn:"Words for big numbers differ between languages. In English a **billion** means a thousand million (10⁹). But Spanish *billón*, German *Billion* and French *billion* mean a **million million** (10¹²). Their word for 10⁹ is *mil millones* (Spanish) or *Milliarde* / *milliard* (German, French). Translate one wrongly and a figure becomes a thousand times too big."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Write each number in words and with all its zeros. Then compare with the answers on the next card.",
      {ex:"a) 4.5E+06\nb) 7E+09\nc) 2.5 × 10¹²\nd) Write 60 million in the spreadsheet’s E form.", label:"Your turn 1", mono:true}
    ]},
    {h:"Make big numbers human-sized", body:[
      {h:"Answers to Your turn 1"},
      {table:[["Question","In words","Written out"],["a) 4.5E+06","4.5 million","4,500,000"],["b) 7E+09","7 billion","7,000,000,000"],["c) 2.5 × 10¹²","2.5 trillion","2,500,000,000,000"],["d) 60 million","6E+07","60,000,000"]]},
      "For d), 60 million has 7 zeros. In the E form the number in front is kept between 1 and 10, so 60 million is 6 × 10⁷: `6E+07`.",
      "A figure in millions or billions means little on its own. Three quick divisions help.",
      {list:["**Per person**: divide by the population.","**Per day or per year**: divide by the time period.","**As a share of a total**: divide by the whole budget, market or population."]},
      {ex:"A country of 25 million people spends 500 million a year on a program.\nTotal government spending is 100 billion.\n\nPer person:   500,000,000 ÷ 25,000,000 = 20 a year\nPer day:      20 ÷ 365 ≈ 0.05 per person\nShare:        500,000,000 ÷ 100,000,000,000 = 0.005, so 0.5%\n\n“Half a billion” sounds huge. “20 each a year, half a percent of the budget” lets readers judge it.", label:"Worked example: a big number made human-sized (invented figures)", mono:true},
      "One real anchor helps: the United Nations marked the world’s population passing **8 billion** on 15 November 2022. So 1 billion of anything shared across the world is about one-eighth each: a billion dollars is about 12.5 cents per person.",
      {tip:"Do a quick check on any big figure: does it mean something impossible per person? A claim that “each resident drinks 2,000 liters of water a day” fails at once."},
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "In a blank spreadsheet, type `Program cost` in A1 and 750000000 in B1. Type `Population` in A2 and 30000000 in B2. Type `Total budget` in A3 and 150000000000 in B3. Count the zeros carefully: 7, 7 and 10.",
      "Then type three formulas: B5 `=B1/B2`, B6 `=B1/B2/365` and B7 `=B1/B3`.",
      {ex:"B5:  25         (per person per year)\nB6:  0.0684…   (per person per day)\nB7:  0.005      (a share of the budget: 0.5%)", label:"Expected result", mono:true},
      "If B5 shows 2.5 or 250, one of your numbers has a zero too few or too many. Some apps show B3 as `1.5E+11` if the column is narrow. That is the same number."
    ]},
    {h:"Nominal and real money", body:[
      "Money changes value. In most countries prices rise over time ([[inflation]]), so the same amount buys less. A **nominal** amount is the number of currency units at the time. A **real** amount has been adjusted for inflation, so that different years can be compared fairly ([[nominal-vs-real|nominal and real values]]).",
      "Statistics offices measure inflation with a [[price-index|price index]], such as a consumer price index (CPI). A price index tracks the cost of a typical basket of goods and services. For example, the US Bureau of Labor Statistics says the CPI is used to work out how much a dollar buys.",
      "To move an amount from year A into year B money: amount × index in year B ÷ index in year A.",
      {ex:"An invented price index is 100 in 2015 and 135 in 2025: prices rose 35%.\nDana earned 30,000 in 2015 and 40,000 in 2025.\n\nNominal rise:          (40,000 − 30,000) ÷ 30,000 ≈ 0.333, so 33.3%\n2025 pay in 2015 money: 40,000 × 100 ÷ 135 ≈ 29,630\nReal change:           (29,630 − 30,000) ÷ 30,000 ≈ −0.012, so 1.2% less\n\nShortcut: divide the pay multiplier by the price multiplier.\n1.333 ÷ 1.35 ≈ 0.988, which is about 1.2% less.", label:"Worked example: a real pay cut (invented index)", mono:true},
      "Dana’s pay rose by 10,000, but it buys about 1.2% less than in 2015. Looked at the other way, 30,000 in 2015 is worth 30,000 × 135 ÷ 100 = 40,500 in 2025 money.",
      {ex:"Amount in B2, from the year whose index is in C2.\nIndex for the target year in C3.\n\n=B2*C3/C2", label:"Convert money between years in a spreadsheet", mono:true},
      "This is why “record” figures often aren’t records in real terms: the highest-earning movie, the biggest budget, the most expensive house. With prices rising, nominal records are broken almost automatically.",
      {tip:"Official indexes describe an average basket. Your own costs may rise faster or slower, depending on what you buy and where you live."},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "In your sheet, type 2.50 in B10 (a bus fare in an old year), 92 in C10 (that year’s price index) and 115 in C11 (this year’s index). In B11 type `=B10*C11/C10`.",
      "Then work out a real change with the shortcut. A wage went from 15 to 18 an hour while prices rose 10%. In B13 type `=(18/15)/1.10-1`.",
      {ex:"B11:  3.125      (the old fare in today’s money)\nB13:  0.0909…    (a real rise of about 9.1%)", label:"Expected result", mono:true},
      "If today’s fare is 3.00, it rose more slowly than prices: in real terms it is cheaper. The wage rose 20% in nominal terms, but only about 9.1% in real terms."
    ]}
   ],
   try:[
    {id:"t3u1-l5-x1", after:1, type:"number", q:"A government plans to spend 1.2 trillion over ten years. The country has 60 million people. How much is that **per person, over the ten years**?", answer:20000, tol:0, unit:"per person", why:"1.2 trillion = 1,200,000,000,000. Divide by 60,000,000: 1,200,000,000,000 ÷ 60,000,000 = 20,000 per person over ten years, which is 2,000 per person per year.", wrongs:[
      {v:2000, tol:0, why:"2,000 is per person **per year**. The question asks for the whole ten years: 20,000."},
      {v:20, tol:0, why:"That would be 1.2 **billion** ÷ 60 million. A trillion is a thousand billion, so the answer is 1,000 times larger: 20,000."},
      {v:20000000, tol:0, why:"That would need 1.2 quadrillion, a thousand times more. Check the zeros: 1,200,000,000,000 ÷ 60,000,000 = 20,000. A quick way: cross out 7 zeros from each number, which leaves 120,000 ÷ 6 = 20,000."}
    ]},
    {id:"t3u1-l5-x2", after:1, type:"mcq", q:"Lucía is translating a Spanish news report that says a project will cost “2 billones de euros”. What should the English say?", options:[
      {t:"2 trillion euros", ok:true, why:"Right. In Spanish, un billón is a million million (10¹²), which is an English trillion. An English billion is mil millones in Spanish."},
      {t:"2 billion euros", why:"That’s the classic false friend. Spanish billón means 10¹², a thousand times more than an English billion (10⁹)."},
      {t:"2 million euros", why:"Far too small: billón means a million million."},
      {t:"200 million euros", why:"No reading of billón gives this. Spanish billón is 10¹², an English trillion."}
    ]},
    {id:"t3u1-l5-x3", after:2, type:"number", q:"Rent on an apartment was 800 a month in 2018 and 950 in 2025. An invented price index was 110 in 2018 and 140 in 2025. What was the 2018 rent worth **in 2025 money**? (Round to the nearest whole number.)", answer:1018, tol:1, unit:"per month", hint2:"Multiply by the later index and divide by the earlier one.", why:"800 × 140 ÷ 110 ≈ 1,018.18, so about 1,018 a month in 2025 money. The actual 2025 rent, 950, is lower than that: in real terms the rent fell, even though it rose by 150 in nominal terms.", wrongs:[
      {v:629, tol:1, why:"You divided by the later index and multiplied by the earlier one (800 × 110 ÷ 140). To bring an old amount forward, multiply by the newer index and divide by the older one."},
      {v:950, tol:1, why:"950 is the actual 2025 rent. The question asks what 800 in 2018 would be worth in 2025 prices: 800 × 140 ÷ 110."},
      {v:830, tol:1, why:"You added the 30-point index difference to the rent. Indexes work by ratio: multiply by 140 ÷ 110."}
    ]},
    {id:"t3u1-l5-x8", after:2, type:"number", q:"Over five years, Ana’s pay rose from 20 to 23 an hour. Over the same years, prices rose 10%. By about what percent did her pay rise **in real terms**? (Round to one decimal place.)", answer:4.5, tol:0.1, unit:"%", hint2:"Pay multiplier ÷ price multiplier, then subtract 1.", why:"Pay multiplier: 23 ÷ 20 = 1.15. Price multiplier: 1.10. Real: 1.15 ÷ 1.10 ≈ 1.045, a real rise of about 4.5%.", wrongs:[
      {v:5, tol:0.05, why:"15 − 10 = 5 subtracts the percentages. Changes multiply, so divide the multipliers: 1.15 ÷ 1.10 ≈ 1.045, about 4.5%."},
      {v:15, tol:0.1, why:"15% is the **nominal** rise (3 ÷ 20). Adjust it for the 10% rise in prices: 1.15 ÷ 1.10 ≈ 1.045."},
      {v:26.5, tol:0.1, why:"You multiplied the multipliers (1.15 × 1.10). To remove inflation, divide by the price multiplier instead."}
    ]}
   ],
   apply:{intro:"Put real numbers from your own country in context.", tasks:[
     {t:"Make a big number human-sized (works on a phone, about 15 minutes)", how:[
       "Find a big number in the news: a budget, a fine, a company’s profit, a number of people.",
       "Find your country’s population on your national statistics office’s website (search for its name and “population”).",
       "Divide to get a per-person figure, and per year if the number covers several years. If you can, also find it as a share of a total (the whole budget, the whole market)."
     ], write:"The number, your per-person figure, and whether it changed how big it felt"},
     {t:"Adjust a price for inflation (works on a phone, about 20 minutes, optional)", app:{all:[
       "Search for your country’s official consumer price index (CPI) from its national statistics office or central bank. You need the **index values** for two years from the **same table**, not the yearly inflation rate.",
       "Pick something you remember the price of from some years ago (a bus fare, a coffee, a rent). Put the old price in B2, the old year’s index in C2 and this year’s index in C3.",
       "In B3 type `=B2*C3/C2`. That is the old price in today’s money. Compare it with today’s price: did it rise faster or slower than prices in general?",
       "**Phone only?** Index tables are often spreadsheet downloads that are hard to read on a phone. If you can only find an official **inflation calculator**, use it instead: type the old price and the two years, and write down its answer."
     ]}, write:"The item, the old price, its value in today’s money (and how you found it), today’s price, and your conclusion"}
   ], proof:"Big numbers read in E form, a per-person figure for a real number, and (optionally) one price converted with an official index or inflation calculator."},
   read:[
     {book:"ostat", where:"Chapter 1, Section 1.2 “Data, Sampling, and Variation in Data and Sampling”", note:"Background reading. Textbooks rarely cover price indexes; the Codex entry “Numbers in context” has more."}
   ]
  },
  /* ===================== LESSON 10 · How sure, and who is missing ===================== */
  {id:"t3u1-l9", title:"How sure? And who is missing?", minutes:85,
   hook:{q:"Two polls a month apart say support for a plan rose from 41% to 43%. Each poll has a margin of error of about 3 points. Did support rise?", options:["Yes, by 2 points","Yes, by about 5%","We can’t be sure it rose at all","No, it fell"], answer:2, reveal:"**We can’t be sure.** Each poll could be about 3 points off by chance alone, so a 2-point change can easily be noise. This lesson covers how sure a number is, what it is compared with, and who might be missing from it. It ends with a checklist you can use on any number."},
   goals:[
     "Turn an estimate and its margin into a range, and say whether a change is bigger than the uncertainty",
     "Ask “compared with what?” and spot a start date chosen to tell a story",
     "Recognize survivorship bias: conclusions drawn only from the cases that made it through",
     "Use a short checklist of questions on any number"
   ],
   learn:[
    {h:"Estimates come with a range", body:[
      {lead:"Many numbers in the news are **estimates**. They come from a sample (a smaller group that was asked or counted), not from everyone."},
      "**Time for this lesson:** about 25 minutes of reading and about 60 minutes of practice. The practice is three **Your turn** tasks, the Try questions, the check questions and a short Apply task. Everything **works on a phone**.",
      "Unemployment, jobs, inflation, crime surveys and opinion polls are usually estimates. A different sample would give a slightly different number, so a good estimate comes with a range. Polls call it the [[margin-of-error|margin of error]].",
      {ex:"A poll finds 43% support, with a margin of error of ±3 points (“plus or minus 3”).\n\nLow end:   43 − 3 = 40%\nHigh end:  43 + 3 = 46%\nThe true support is probably somewhere from 40% to 46%.", label:"Worked example: from an estimate to a range", mono:true},
      "Official statistics often give a [[confidence-interval|confidence interval]] instead. A **90% confidence interval** comes from a method that catches the true value in about 9 out of 10 uses. It doesn’t promise anything about one particular month.",
      "The US monthly jobs report is a well-documented example. It comes from a survey of more than 100,000 businesses and government agencies. In its technical notes, the US Bureau of Labor Statistics (BLS) has put the 90% confidence interval for the monthly change in jobs at more than 100,000 jobs either way. The exact figure is updated each year; this lesson uses a round **±120,000**.",
      {ex:"Jobs rise by 50,000 in a month, with an interval of ±120,000.\n\nLow end:   50,000 − 120,000 = −70,000\nHigh end:  50,000 + 120,000 = 170,000\n\nThe range includes values below zero, so we can’t say with confidence that jobs rose at all.", label:"Worked example: a small rise in jobs", mono:true},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Work out each range, then compare with the answers on the next card.",
      {ex:"a) A poll gives 52% for a plan, with a margin of error of ±3 points. Can you be sure that more than half support it?\nb) Jobs rise by 150,000, with an interval of ±120,000. Can you be confident that jobs rose?", label:"Your turn 1", mono:true}
    ]},
    {h:"Changes and revisions", body:[
      {h:"Answers to Your turn 1"},
      {table:[["Question","Range","Conclusion"],["a) 52% ± 3","49% to 55%","Not sure: the range includes values under 50%"],["b) +150,000 ± 120,000","+30,000 to +270,000","Yes: the whole range is above zero"]]},
      "Polls work the same way as the jobs survey. If a party goes from 41% to 43% in two polls, each with a margin of error of about 3 points, the change may be nothing but chance. The uncertainty of a **change** between two separate polls is larger than the margin of either poll alone.",
      "The margin of error covers only chance in who was picked for the sample. It doesn’t cover people who refused to answer, badly worded questions, or groups that were never on the list.",
      "Official figures are also **revised**. The jobs report routinely revises the two previous months as more employers reply, and the figures are checked once a year against fuller records. The first number you hear is often not the last.",
      {key:"A small change in an estimate is news only if it is bigger than the uncertainty. Even then, it may be revised."}
    ]},
    {h:"Compared with what?", body:[
      "Every change has a starting point, and the starting point is a choice. “Down 20% since last year” can be true and still mislead if last year was unusual. Choosing only the data or the dates that support a point is called [[cherry-picking]].",
      {table:[["Year (invented)","Bike thefts"],["2019","400"],["2020","380"],["2021","450"],["2022","500"],["2023","400"]]},
      "A council says “bike thefts down 20%”. From 2022 to 2023 that is true: (400 − 500) ÷ 500 = −0.2. But 2022 was the highest year. Compared with 2019, thefts are exactly the same. Compared with 2020, they are up about 5%.",
      "Other “compared with what?” questions: compared with a similar place? With a group that didn’t get the treatment? With the size of the population, now and then?",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "In a blank spreadsheet, type `Year` and `Thefts` in A1:B1 and the five rows from the table in A2:B6.",
      "In D2 type `=(B6-B2)/B2` (from 2019), in D3 `=(B6-B3)/B3` (from 2020), and in D4 `=(B6-B5)/B5` (from 2022).",
      {ex:"D2:  0           (no change since 2019)\nD3:  0.0526…    (up about 5% since 2020)\nD4:  -0.2        (down 20% since 2022)", label:"Expected result", mono:true},
      "Same data, three honest calculations, three different headlines. A fair report shows the whole series, or says why it starts where it does."
    ]},
    {h:"Survivorship bias: who isn’t in the data?", body:[
      "[[survivorship-bias|Survivorship bias]] happens when you study only the things that made it through some filter and forget the ones that didn’t. The survivors look special, but you can’t see the failures that looked just like them.",
      {fig:'<svg viewBox="0 0 340 280"><rect class="d-panel" x="70" y="10" width="200" height="46" rx="8" stroke-width="2"/><text x="170" y="31" text-anchor="middle">100 planes fly out</text><text class="s" x="170" y="48" text-anchor="middle">(invented numbers)</text><path class="d-ink" d="M130 56 L90 96 M210 56 L250 96" fill="none" stroke-width="2"/><rect class="d-sage" x="10" y="96" width="155" height="76" rx="8" stroke-width="2"/><text x="87" y="118" text-anchor="middle">70 return</text><text class="s" x="87" y="138" text-anchor="middle">you can inspect</text><text class="s" x="87" y="155" text-anchor="middle">their damage</text><rect class="d-rose" x="175" y="96" width="155" height="76" rx="8" stroke-width="2" stroke-dasharray="6 4"/><text x="252" y="118" text-anchor="middle">30 lost</text><text class="s" x="252" y="138" text-anchor="middle">their damage is</text><text class="s" x="252" y="155" text-anchor="middle">never seen</text><rect class="d-gold" x="10" y="194" width="320" height="76" rx="8" stroke-width="2"/><text x="170" y="216" text-anchor="middle">Holes on returning planes show</text><text x="170" y="236" text-anchor="middle">where a plane can be hit and survive.</text><text class="s" x="170" y="257" text-anchor="middle">Few holes in a spot may mean hits there were fatal.</text></svg>', alt:"100 planes fly out. 70 return and can be inspected; 30 are lost and their damage is never seen. The holes on returning planes show where a plane can be hit and survive; few holes in a spot may mean hits there were fatal.", cap:"Only the survivors are in the data (invented numbers)."},
      "The classic story comes from the Second World War. The statistician Abraham Wald worked with the Statistical Research Group at Columbia University. He developed methods to estimate how easily aircraft could be brought down, using the damage on planes that came back. The popular retelling simplifies his mathematics, but the idea is real. Damage on survivors shows where planes **can** be hit and still return. The missing planes hold the answer to where they **can’t**.",
      {list:[
        "**Success stories.** Study successful founders who left university, and you ignore the many who left and whose businesses failed.",
        "**“They built things better back then.”** The old buildings and objects we see today are the ones strong enough to last. The poorly made ones are long gone.",
        "**Investment funds.** Funds that do badly are often closed or merged. Averaging only the funds still open makes the industry look better than investors really did.",
        "**Reviews and testimonials.** People who quit a course or a diet rarely write about it."
      ]},
      "Survivorship bias is one kind of [[selection-bias|selection bias]]: the data were filtered by the very outcome you are studying.",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "On one street, 12 restaurants are open today, and 10 of them have been open for more than ten years. A guide says: “83% of restaurants here last over ten years.” Town records show that 30 restaurants opened on the street between ten and twenty years ago. 20 of them have closed; the other 10 are the long-running ones still open today. What share of those 30 restaurants are still open? Write your answer, then compare with the answer on the next card."
    ]},
    {h:"A checklist for any number", body:[
      {ex:"Opened 10–20 years ago: 30\nStill open:             30 − 20 = 10\nShare still open:       10 ÷ 30 ≈ 0.333, so about 33%", label:"Answer to Your turn 3", mono:true},
      "The guide’s 83% counts only the survivors. Of the restaurants that opened ten to twenty years ago, two in three have closed.",
      "Everything in this unit comes down to a handful of questions. You can ask them of any number: in a headline, a report, a spreadsheet or your own work.",
      {ol:["**Of what?** What is the denominator, and who was counted? (Lesson 1)","**Compared with what?** Last year, another place, a group that didn’t get it, the whole population? (this lesson)","**Absolute and relative?** Points or percent? How many people, and not only what share? (Lessons 1 and 4)","**Which average,** and how spread out are the values? (Lessons 5 and 6)","**What’s the base rate?** How common was this before the test, the alert or the claim? (Lessons 7 and 8)","**How big, really?** Per person, per day, as a share of the total, adjusted for inflation? (Lessons 3 and 9)","**How sure?** Is there a range or a margin of error? Will it be revised? (this lesson)","**Who’s missing?** Who dropped out, closed down or was never asked? (this lesson)"]},
      {key:"You don’t need advanced math to read numbers critically. You need the habit of asking what each number is a number *of*, and what it is being compared with."}
    ]}
   ],
   try:[
    {id:"t3u1-l5-x4", after:1, type:"mcq", q:"The US jobs report says employment rose by 60,000 last month. Take the 90% confidence interval for a monthly change to be ±120,000, as in the lesson. Which statement is best?", options:[
      {t:"We can’t be confident jobs rose at all: the interval runs from −60,000 to +180,000, and the figure may be revised", ok:true, why:"Right. 60,000 − 120,000 = −60,000 and 60,000 + 120,000 = 180,000. Because the range includes values below zero, the survey can’t show with confidence that employment increased. The figure will also be revised in the next two monthly reports."},
      {t:"Exactly 60,000 more people have jobs than a month ago", why:"60,000 is an estimate from a survey of employers. The real change could be quite different, and BLS revises it as more responses arrive."},
      {t:"Employment fell, because the margin is bigger than the rise", why:"The interval includes falls, but also rises up to 180,000. The data can’t tell us the direction confidently, which is different from showing a fall."},
      {t:"The survey is unreliable and should be ignored", why:"A survey of more than 100,000 employers gives useful estimates; it just can’t pin down small monthly changes. Larger changes, and trends over several months, are much clearer."}
    ]},
    {id:"t3u1-l9-x1", after:1, type:"number", q:"A monthly jobs estimate says jobs rose by 90,000. The 90% confidence interval is ±120,000. The range runs from below zero up to 210,000. **How far below zero** does its low end go?", answer:30000, tol:0, unit:"jobs below zero", why:"Low end: 90,000 − 120,000 = −30,000, which is 30,000 below zero. The range runs from −30,000 to +210,000. It includes zero, so we can’t be confident jobs rose.", wrongs:[
      {v:210000, tol:0, why:"210,000 is the **high** end (90,000 + 120,000). The low end is 90,000 − 120,000 = −30,000: 30,000 below zero."},
      {v:90000, tol:0, why:"90,000 is the central estimate. Subtract the 120,000 to find the low end: −30,000."},
      {v:120000, tol:0, why:"120,000 is the size of the interval on each side. The low end is 90,000 − 120,000 = −30,000: 30,000 below zero."}
    ]},
    {id:"t3u1-l5-x6", after:4, type:"match", q:"Match each claim to the most useful first question.", pairs:[
      ["“Record box-office takings for this year’s top movie”","Is that adjusted for inflation?","Box-office totals are usually nominal. With rising prices, nominal records are broken easily."],
      ["“Jobs up 40,000 last month”","Is that bigger than the uncertainty, and will it be revised?","Monthly survey estimates have wide intervals and are revised as more data arrive."],
      ["“Every graduate we surveyed says the course changed their life”","Who dropped out or wasn’t asked?","Only satisfied survivors may have been surveyed."],
      ["“The scheme will cost 300 million”","How much is that per person, and out of what total?","A big number needs a denominator: per person, per year, or as a share of the budget."]
    ]},
    {id:"t3u1-l5-x5", after:4, type:"sort", q:"Which of these are likely to suffer from survivorship bias?", buckets:["Survivorship bias likely","Survivorship bias unlikely"], items:[
      {t:"Studying the habits of companies still trading after 30 years to find the “secrets of success”", b:0, why:"Companies with the same habits that went bust aren’t in the sample, so you can’t tell whether the habits made any difference."},
      {t:"Judging a fitness program by the before-and-after photos of people who finished it", b:0, why:"People who dropped out, perhaps because it didn’t work for them, are missing."},
      {t:"Following up everyone who enrolled in a course, including those who left, to see how it went", b:1, why:"Including everyone who started, dropouts too, is exactly how to avoid survivorship bias."},
      {t:"Average past returns of the investment funds that are still open today", b:0, why:"Funds that did badly were often closed or merged and have dropped out of the list, so the average looks better than investors’ experience."},
      {t:"Concluding that old songs were better because the old songs you still hear are great", b:0, why:"The forgettable songs from the past have been forgotten; today’s forgettable ones are still on the radio."},
      {t:"A health study that randomly samples residents from the population register", b:1, why:"A random sample from a full list includes people whatever their outcome. Nobody is filtered out by success or failure. (Non-response is still worth checking.)"}
    ]},
    {id:"t3u1-l5-x7", after:4, type:"explain", q:"A gym advertises: “Members who have been with us for three years have lost an average of 8 kg.” Explain what is wrong with judging the gym from this figure.", model:"This is survivorship bias. Only people who stayed for three years are counted, and they’re likely to be the ones it worked for. Members who joined, didn’t lose weight and quit are missing, so the data were filtered by the very outcome being measured. The survivors look better than a typical new member would do. A fair figure would follow everyone who joined over the same period, including those who left.", points:["Names survivorship bias (or selection bias)", "Says who is missing: members who quit", "Explains why the missing people would probably change the result", "Suggests a fairer comparison, such as following everyone who joined"]},
   ],
   apply:{intro:"Use the checklist on numbers you meet this week.", tasks:[
     {t:"Run the checklist on one news number (works on a phone, about 20 minutes)", how:[
       "Find one news story with a number in its headline.",
       "Go through the eight questions in the checklist. For each one, write a short answer, or “not given” if the story doesn’t say.",
       "If you can, find the original source (a statistics office, a study, a company report) and see whether it answers any of the missing ones."
     ], write:"The headline, your eight short answers, and what the source added"},
     {t:"Hunt for a missing group (works on a phone, about 10 minutes, optional)", how:[
       "Find a claim based on success stories: a testimonial, a “habits of successful people” article, a review page.",
       "Ask: who might be missing from this evidence? What would the claim look like if they were included?"
     ], write:"The claim and who might be missing"}
   ], proof:"Eight checklist answers for one real number, and (optionally) one claim where someone may be missing from the data."},
   read:[
     {book:"openintro", where:"Chapter 1, Section 1.3 “Sampling principles and strategies” (subsections “Anecdotal evidence” and “Sampling from a population”)", note:"Background reading on why data from people who happen to be easy to find, or who survived some filter, can mislead."},
     {book:"ostat", where:"Chapter 1, Section 1.2 “Data, Sampling, and Variation in Data and Sampling”", note:"Background reading on samples and how estimates vary from sample to sample."}
   ]
  }
  ],

  checkpoint:["t3u1-q02","t3u1-q06","t3u1-q11","t3u1-q15","t3u1-q20","t3u1-q24","t3u1-q29","t3u1-q32","t3u1-q34","t3u1-q38","t3u1-q41","t3u1-q44"],
  checkpoint:["t3u1-q02","t3u1-q06","t3u1-q11","t3u1-q15","t3u1-q20","t3u1-q24","t3u1-q29","t3u1-q32","t3u1-q34","t3u1-q38","t3u1-q41","t3u1-q44"],
  cpBank:[
   {id:"t3u1-cp01", lesson:"t3u1-l1", level:1, q:"The share of a choir’s members who are under 25 falls from 40% to 30%. A newsletter says it “fell 10%”. What is the clearest accurate description?", options:[
     {t:"It fell 10%, so the share is now 36%", why:"That reads “10%” as a relative fall: 40% × 0.90 = 36%. But the share actually went to 30%, which is a 10-point gap."},
     {t:"It fell by 10 percentage points, which is a 25% relative fall", ok:true, why:"The gap is 40 − 30 = 10 points. Relative to the start it is 10 ÷ 40 = 25%. Saying both removes the doubt."},
     {t:"It fell by 25 percentage points", why:"25 is the relative change in percent, not a gap in points. The gap between 40% and 30% is 10 points."},
     {t:"It fell by about 33%, because 10 ÷ 30 is one third", why:"Percent change divides by the starting value (40), not the new value (30): 10 ÷ 40 = 25%."}]},
   {id:"t3u1-cp02", lesson:"t3u1-l7", level:2, q:"Over one season, a youth soccer league had 18 injuries among its 120 players, and an adult league had 45 injuries among its 500 players. Which league was riskier for a player?", options:[
     {t:"The adult league, because it had more than twice as many injuries", why:"A raw count ignores group size. The adult league had more players, so more injuries are expected even at the same risk."},
     {t:"They are equally risky, because both are soccer leagues", why:"The same sport can still have different injury rates. Divide each count by its number of players to compare."},
     {t:"You can’t compare them, because the leagues are different sizes", why:"Different sizes are exactly what a rate fixes. Count ÷ group size puts both on the same scale."},
     {t:"The youth league: 15 injuries per 100 players, against 9 per 100", ok:true, why:"18 ÷ 120 × 100 = 15 and 45 ÷ 500 × 100 = 9. Per player, the youth league had the higher injury rate."}]},
   {id:"t3u1-cp03", lesson:"t3u1-l6", level:2, q:"A cycling club’s membership grows 20% in its first year and 25% in its second year. By how much has it grown over the two years?", options:[
     {t:"45%", why:"Percentage changes multiply; they don’t add. Adding 20 and 25 ignores that the second rise applies to a bigger number."},
     {t:"50%", ok:true, why:"1.20 × 1.25 = 1.50, so membership is 50% higher. For example, 100 members become 120, then 150."},
     {t:"22.5%, the average of the two rises", why:"Averaging the yearly changes gives a typical yearly rise, not the total. The total comes from multiplying 1.20 × 1.25."},
     {t:"5%, the gap between the two rises", why:"The gap between 20% and 25% says how the years compare, not how much the club grew overall."}]},
   {id:"t3u1-cp04", lesson:"t3u1-l2", level:1, q:"Ravi’s doctor tells him his risk of a heart problem is “about 1 in 50”. Which extra detail does Ravi most need before he can compare it with other risks?", options:[
     {t:"The same figure written as a percentage (2%)", why:"1 in 50 and 2% are the same number in two formats. Changing the format adds no information."},
     {t:"How many people were in the study behind the figure", why:"Study size affects how sure the estimate is, but even a precise risk can’t be compared without knowing its time period."},
     {t:"The time period, such as “over the next ten years”", ok:true, why:"A risk is a count out of a group over a time. 1 in 50 per year and 1 in 50 over ten years are very different."},
     {t:"A relative figure, such as “30% higher than average”", why:"A relative figure needs a baseline to make sense. Ravi’s absolute risk is more useful once its time period is known."}]},
   {id:"t3u1-cp05", lesson:"t3u1-l2", level:2, q:"In an invented three-year study, 50 in 1,000 people without a vaccine caught an illness, against 40 in 1,000 people with it. Which pair of figures describes this same result?", options:[
     {t:"A 20% relative risk reduction, and 10 fewer cases per 1,000", ok:true, why:"10 ÷ 50 = 20% relative reduction; 50 − 40 = 10 fewer per 1,000 (1 percentage point). Both describe the same counts."},
     {t:"A 10% relative risk reduction, and 10 fewer cases per 1,000", why:"10% treats the 10-case gap as if it were relative. Relative reduction divides by the untreated risk: 10 ÷ 50 = 20%."},
     {t:"A 20% relative risk reduction, and 20 fewer cases per 1,000", why:"20% is relative; it can’t be turned straight into 20 people. The plain gap is 50 − 40 = 10 per 1,000."},
     {t:"A 25% relative risk reduction, and a number needed to treat of 10", why:"25% divides by the treated risk (10 ÷ 40). The NNT is 1,000 ÷ 10 = 100, not 10."}]},
   {id:"t3u1-cp06", lesson:"t3u1-l2", level:3, q:"In an invented study, a night-shift pattern is linked to a sleep disorder: the risk goes from 2 in 1,000 to 5 in 1,000 workers over five years. Which description is correct?", options:[
     {t:"It makes the disorder 250% more likely", why:"5 ÷ 2 = 2.5 is the ratio. “More likely” compares with the start: (5 − 2) ÷ 2 = 150% more."},
     {t:"It raises the risk by 3 percentage points", why:"3 in 1,000 is 0.3%, so the gap is 0.3 percentage points, not 3."},
     {t:"It raises the risk by 3%", why:"The absolute gap is 3 in 1,000 (0.3 points); the relative rise is 150%. “3%” is neither."},
     {t:"It makes the disorder 2.5 times as likely, or 150% more likely", ok:true, why:"Risk ratio 5 ÷ 2 = 2.5. Relative change (5 − 2) ÷ 2 = 1.5, so 150% more. In counts, 3 more cases per 1,000 workers."}]},
   {id:"t3u1-cp07", lesson:"t3u1-l3", level:2, q:"A creator’s nine videos got these views, in thousands: 2, 3, 3, 3, 4, 5, 6, 7 and 120. A sponsor asks how many views a typical video gets. Which figure is the fairest answer?", options:[
     {t:"17 thousand, the mean, because it uses every video", why:"The mean is right for totals, but the one 120-thousand video pulls it far above eight of the nine videos."},
     {t:"4 thousand, the median", ok:true, why:"Sorted, the middle (5th) value is 4. One huge video barely moves the median, so it describes a typical video."},
     {t:"61 thousand, halfway between the lowest and highest", why:"The midpoint of the range depends only on the two extremes. Here it is higher than eight of the nine videos."},
     {t:"120 thousand, because it shows what a video can reach", why:"That is the best case, not the typical case. Only one video in nine got near it."}]},
   {id:"t3u1-cp08", lesson:"t3u1-l8", level:3, q:"Courier P delivered on time on 45 of 50 city routes and 120 of 200 rural routes. Courier Q managed 170 of 200 city and 25 of 50 rural. Which conclusion is fairest?", options:[
     {t:"Q is better: 78% on time overall, against P’s 66%", why:"The overall figures are right, but P beats Q on each type of route. Q’s lead comes from doing mostly easier city routes."},
     {t:"They are equal, because each did 250 deliveries", why:"Equal totals don’t make equal performance. On-time rates differ in both route types and overall."},
     {t:"P is better on both route types; it simply did more of the hard rural routes", ok:true, why:"P: 90% city, 60% rural. Q: 85% city, 50% rural. Route type is a confounder, so this is Simpson’s paradox."},
     {t:"P is better, because its average of 90% and 60% is 75%, above Q’s 67.5%", why:"Averaging percentages from groups of different sizes is the wrong method. Compare within each route type instead."}]},
   {id:"t3u1-cp09", lesson:"t3u1-l4", level:2, q:"A screening test is used on 20,000 people. 0.5% have the condition. The test catches 80% of cases and wrongly flags 2% of people without it. Roughly what share of positives really have the condition?", options:[
     {t:"About 80%, the share of cases the test catches", why:"80% is the sensitivity: of people with the condition, how many test positive. The question asks the reverse."},
     {t:"About 98%, because only 2% of results are false alarms", why:"2% of the 19,900 people without the condition is 398 false alarms, which is far more than the 80 true positives."},
     {t:"About 17%: 80 of the 478 positives", ok:true, why:"100 have it; 80 test positive. 2% of 19,900 = 398 false positives. 80 ÷ (80 + 398) ≈ 16.7%."},
     {t:"About 0.5%, the base rate", why:"A positive result does change the chance. Among positives it rises from 0.5% to about 17%."}]},
   {id:"t3u1-cp10", lesson:"t3u1-l10", level:3, q:"A city report says: “80% of cyclists hurt in crashes wore no bright clothing.” Does bright clothing protect cyclists? What do you most need to know first?", options:[
     {t:"What share of **all** cyclists in the city ride without bright clothing", ok:true, why:"That is the base rate. If about 80% of all cyclists ride without it, the figure shows no link at all."},
     {t:"How many crashes there were in total", why:"The total sets the scale, but the 80% would mean the same thing for 100 or 1,000 crashes. The comparison group is missing."},
     {t:"Whether the 80% is in percent or percentage points", why:"80% here is a simple share of injured cyclists. The real gap is that it has no comparison with cyclists in general."},
     {t:"Nothing more: 80% is a large majority, so the link is clear", why:"This is base-rate neglect. A large share among the injured means little if the same share of all cyclists dress that way."}]},
   {id:"t3u1-cp11", lesson:"t3u1-l5", level:1, q:"A spreadsheet cell showing a country’s yearly spending displays `2.4E+09`. How would you read this out in English?", options:[
     {t:"2.4 million", why:"A million is 10⁶ (E+06). E+09 is three orders of magnitude bigger."},
     {t:"24 billion", why:"2.4 × 10⁹ keeps the 2.4; it is 2.4 billion, not 24 billion."},
     {t:"2.4 trillion", why:"A trillion is 10¹² (E+12). E+09 is a thousand times smaller."},
     {t:"2.4 billion", ok:true, why:"E+09 means × 10⁹, and in English a billion is a thousand million (10⁹)."}]},
   {id:"t3u1-cp12", lesson:"t3u1-l5", level:3, q:"From 2016 to 2026, a library’s budget rose 26% and an invented price index rose 40%. A council member says the budget “fell 14% in real terms”. What is the real change?", options:[
     {t:"It rose 26%, because real terms means the actual money received", why:"26% is the nominal rise. “Real” means adjusted for prices, and prices rose faster than the budget, so its real value fell."},
     {t:"It fell about 10%, because 1.26 ÷ 1.40 = 0.90", ok:true, why:"Divide by the price change: 1.26 ÷ 1.40 = 0.90. For example, 50,000 becomes 63,000, which is worth 63,000 × 100 ÷ 140 = 45,000 in 2016 money."},
     {t:"It fell 14%, as the council member says, because 40 − 26 = 14", why:"Changes multiply; they don’t subtract. Turning the budget into 2016 money means dividing by the price rise: 1.26 ÷ 1.40 = 0.90, a 10% fall."},
     {t:"It fell about 11%, because 1.40 ÷ 1.26 is about 1.11", why:"That division is upside down. What the budget buys now is budget growth ÷ price growth: 1.26 ÷ 1.40 = 0.90, a 10% fall."}]},
  ],
  codex:[
   {id:"percentages-rates", title:"Percentages, percentage points and rates", aka:["percent change","percentage points","rate per 100,000","per capita","denominator"], tags:["numbers","data literacy","statistics"],
    summary:"What a percentage is a percentage of, points versus percent, chained changes, and fair rates per person.",
    levels:{
     starter:[
      "A percentage is a share out of 100. “40% of the group” means 40 out of every 100 people in it. The important word is *of*: every percentage is a percentage **of something**, called the [[denominator]]. Forty percent of 20 people is 8; forty percent of 2 million is 800,000.",
      "When a percentage changes, there are two ways to say how much. From 4% to 5% is a rise of **1 [[percentage-point|percentage point]]** (the simple gap) or a rise of **25%** (the gap compared with the starting 4%). Both are true. A good report says which it means.",
      "Counts on their own don’t show how common something is: a big city always has more of everything than a village. A **rate** divides the count by the population: “300 cases per 100,000 people”. A rate per person is called **per capita**.",
      {key:"Ask “percent of what?” and “out of how many?” before trusting any percentage or count."}
     ],
     builder:[
      "**Points and percent.** For two percentages, the [[absolute-change|absolute change]] is new − old, in percentage points. The [[relative-change|relative change]] is (new − old) ÷ old, in percent. Relative change isn’t symmetric: 4% → 5% is +25%, but 5% → 4% is −20%.",
      "**Chaining.** Changes multiply. A 10% rise multiplies by 1.10, a 15% fall by 0.85. Three 10% rises give 1.10³ = 1.331 (+33.1%). Up 20% then down 20% gives 1.20 × 0.80 = 0.96 (−4%). To undo a change, divide by its multiplier: a price of 80 after a 20% discount was 80 ÷ 0.80 = 100.",
      "**Rates.** Rate = count ÷ population × a convenient base (1,000, 100,000). In a spreadsheet: `=B2/C2*100000`. “1 in X” is the same idea upside down: 1 in 400 = 0.25% = 250 per 100,000. In “1 in X” form a bigger X is a smaller risk, so convert everything to one format before comparing. Rates from small populations are noisy: a village going from 3 to 6 cases “doubles” its rate without anything changing.",
      "**Combining groups.** Never average percentages from groups of different sizes. Rebuild the counts: 9 of 10 and 20 of 40 together are 29 of 50 = 58%, not the 70% you get by averaging 90% and 50%.",
      "**Not adding to 100%** is often fine: choose-all-that-apply questions, rounding (three groups of 33%), or shares with different bases.",
      {lab:"fl-share", t:"Practice: shares of a total in a spreadsheet"}
     ],
     pro:[
      "**Rates, proportions and ratios.** In epidemiology a *proportion* is a part of a whole (prevalence: the share of people with a condition at a point in time); a *rate* strictly has time in its denominator (incidence: new cases per 1,000 person-years); a *ratio* compares two separate quantities (doctors per 1,000 residents). Everyday usage blurs these, but in papers the difference matters.",
      "**Basis points.** Finance often uses basis points for small changes in rates: 1 basis point = 0.01 percentage points, so “a 25 basis-point rise” is 0.25 points (for example, 4.00% to 4.25%).",
      "**Age standardization.** Places with older populations have more deaths per 1,000 people even with excellent care. Statistics offices therefore publish age-standardized rates, which apply each place’s age-specific rates to a common standard population, so that differences in age structure don’t drive the comparison. Compare crude with crude and standardized with standardized, never one with the other.",
      "**Averaging growth.** Average percentage changes over several periods with the geometric mean, not the arithmetic mean. +50% then −50% has an arithmetic average of 0% but a real result of −25% overall, which is √(1.5 × 0.5) − 1 ≈ −13.4% per period.",
      "**Doubling time.** At steady growth of r% per period, doubling takes about 70 ÷ r periods (the “rule of 70”). At 7% a year: 70 ÷ 7 = 10 years; the exact value is ln 2 ÷ ln 1.07 ≈ 10.2 years.",
      "**Choosing the denominator is a choice of question.** Deaths per journey, per kilometer and per hour of travel answer different questions about transport safety, and can rank modes differently. State the one you used and why."
     ]},
    related:["misleading-numbers","absolute-relative-risk","averages-misleading","numbers-in-context"],
    read:[{book:"ostat", where:"Chapter 1, Section 1.3 “Frequency, Frequency Tables, and Levels of Measurement”"}],
    sources:[{t:"OpenStax, Introductory Statistics 2e", url:"https://openstax.org/details/books/introductory-statistics-2e"},{t:"US Bureau of Labor Statistics: Consumer Price Index Frequently Asked Questions (how to calculate percent changes)", url:"https://www.bls.gov/cpi/questions-and-answers.htm"}], checked:"2026-11"},

   {id:"absolute-relative-risk", title:"Absolute and relative risk", aka:["relative risk","risk ratio","number needed to treat","NNT","relative risk reduction","odds ratio"], tags:["numbers","health","statistics","data literacy"],
    summary:"Turning “cuts risk by 25%” into how many people out of 1,000 it actually helps (or harms).",
    levels:{
     starter:[
      "A **risk** is how many people in a group have something happen over a period: “20 in every 1,000 people over five years”.",
      "A **relative** change compares the new risk with the old one: “cuts the risk by 25%”, “twice as likely”. An **absolute** change is the plain difference in people: “5 fewer in every 1,000”.",
      "Relative figures sound bigger and are common in headlines and adverts. But a 50% cut in a tiny risk is still a tiny difference: from 2 in 10,000 to 1 in 10,000 is one person in ten thousand.",
      "To judge any claim about risk, you need the **starting risk** of people like you. Then you can turn it into counts: “Out of 1,000 people like me, about X would have this without it, and Y with it.”",
      {key:"Relative risk tells you how strong an effect is. Absolute risk tells you how much it matters."}
     ],
     builder:[
      "From two groups (risk without, risk with), you can derive every common measure. Invented example: 20 per 1,000 untreated, 15 per 1,000 treated, over five years.",
      {table:[["Measure","Formula","Example"],["Absolute risk difference","without − with","5 per 1,000 (0.5 points)"],["Risk ratio","with ÷ without","0.75"],["Relative risk reduction","difference ÷ without","25%"],["Number needed to treat","1 ÷ absolute difference (1 ÷ 0.005)","200"]]},
      "The same relative effect in a group at higher risk gives a much bigger absolute benefit: 200 → 150 per 1,000 is still 25% relative, but 50 fewer per 1,000 and an NNT of 20.",
      "For harms, the same logic gives the **number needed to harm**: if side effects go from 1 in 100 to 3 in 100, that’s 2 extra per 100, so about 1 in 50 people treated has a side effect because of the treatment.",
      "Ratio wording: “3 times as likely” is a 200% increase. “50% more likely” is 1.5 times as likely. Watch for **mismatched framing**, with benefits in relative terms and harms in absolute terms; convert both to natural frequencies before comparing.",
      "Real example: the International Agency for Research on Cancer (2015) reported that each 50 g of processed meat eaten daily increases colorectal cancer risk by about 18%, a relative figure; its Q&A says these risks are small but could be important for public health because many people worldwide eat meat."
     ],
     pro:[
      "**Odds ratios.** Many studies (especially case-control studies and logistic regression) report odds ratios. Odds = with outcome ÷ without outcome. For rare outcomes the odds ratio approximates the risk ratio: risks of 2% and 1% give a risk ratio of 2 and an odds ratio of about 2.02. For common outcomes they diverge: 40% against 20% gives a risk ratio of 2 but an odds ratio of about 2.67. Reading an odds ratio as “times as likely” overstates the effect when the outcome is common.",
      "**Hazard ratios** (from survival analysis) compare instantaneous event rates over time; they are not risk ratios either, though for modest effects and short follow-up they are often similar.",
      "**Confidence intervals** apply to each measure. A relative risk reduction of 25% (95% CI −5% to 45%) is compatible with no effect. The NNT’s interval is awkward when the risk difference’s interval crosses zero, because 1 ÷ a number near zero is huge; good reports then give the absolute difference with its interval instead.",
      "**Baseline risk is the key input** for personal decisions and it varies by age, sex, history and setting. Trials often report relative effects because those tend to be more stable across groups; the absolute benefit for an individual then comes from applying the relative effect to that person’s own baseline.",
      "**Time window.** An NNT of 200 over five years is not the same as 200 over one year. Always state the period. Relative effects can also change with follow-up length.",
      "**Communicating risk.** The US Food and Drug Administration’s *Communicating Risks and Benefits: An Evidence-Based User’s Guide* (edited by Baruch Fischhoff, Noel Brewer and Julie Downs) gathers the research behind good practice in presenting numbers to the public. A practical habit drawn from that body of work: give the absolute risk in each group, over a stated time, with the same denominator for benefits and harms."
     ]},
    related:["percentages-rates","base-rates","misleading-numbers","reading-results"],
    read:[{book:"openintro", where:"Chapter 1, Section 1.1 “Case study: using stents to prevent strokes”"}],
    sources:[{t:"IARC Monographs evaluate consumption of red meat and processed meat: Q&A (2015)", url:"https://www.iarc.who.int/wp-content/uploads/2018/07/Monographs-QA_Vol114.pdf"},{t:"US FDA: Communicating Risks and Benefits: An Evidence-Based User’s Guide", url:"https://www.fda.gov/about-fda/reports/communicating-risks-and-benefits-evidence-based-users-guide"}], checked:"2026-11"},

   {id:"averages-misleading", title:"Averages that mislead", aka:["mean vs median","weighted mean","Simpson’s paradox","composition effect"], tags:["statistics","data literacy","numbers"],
    summary:"Skew, averages of averages, Simpson’s paradox and changing groups: how a correct average can give a false picture.",
    levels:{
     starter:[
      "“Average” usually means the **[[mean-stat|mean]]** (add up, divide by how many), but it can also mean the **[[median-stat|median]]** (the middle value) or the **[[mode-stat|mode]]** (the most common).",
      "They can be very different. If nine people earn 30,000 and one earns 300,000, the mean is 57,000 but the median is 30,000. One large value pulls the mean up; the median shows the typical person.",
      "So when you see “the average price” or “the average income”, ask **which average**. For incomes, house prices and waiting times, the median usually describes a typical case better. For totals, like how much water a whole village will use, the mean is the right one.",
      "An average also hides the **spread**: two towns can have the same average temperature and completely different weather.",
      {key:"Ask which average, and ask how spread out the values are."}
     ],
     builder:[
      "**Skew.** In right-skewed data (incomes, wealth, house prices, followers) the mean is above the median, and most values are below the mean. That isn’t a paradox; it’s the shape of the data. Lesson 5 of this unit shows how to find each one by hand.",
      "**Weighted means.** To combine group averages, weight each by its group size: `=SUMPRODUCT(sizes,means)/SUM(sizes)`. Clinic A (400 patients, 10 minutes) and Clinic B (100 patients, 30 minutes) average 14 minutes overall, not 20.",
      "**[[simpsons-paradox|Simpson’s paradox]].** A real example: a 1986 *British Medical Journal* study of kidney stone treatments (Charig and colleagues). Open surgery succeeded in 93% of small-stone cases and 73% of large-stone cases; keyhole surgery in 87% and 69%. Yet overall, keyhole looked better (83% against 78%), because open surgery was given far more of the hard, large-stone cases. Stone size was a [[confounder]].",
      "**A mean nobody has.** 18 children in 10 families is a mean of 1.8, a value no family has; useful for totals, not as a description of a family. **Rates of different-sized groups** combine as total events ÷ total population, never as an unweighted average of the rates.",
      "**Composition effects.** An average changes when the group changes. If lower-paid staff leave, mean pay rises without anyone getting a raise. Ask whether the values changed or the membership did.",
      {lab:"fl-average", t:"Practice: AVERAGE in a spreadsheet"}
     ],
     pro:[
      "**Which comparison is right in Simpson’s paradox?** It depends on the causal structure, not on arithmetic. If the splitting variable causes both the treatment choice and the outcome (stone size), compare within groups. If it is itself caused by the treatment (say, a side effect that then affects survival), splitting by it can introduce bias. Thinking in terms of causal diagrams is the standard way to decide.",
      "**Robust summaries.** The median and [[interquartile-range|interquartile range]] are [[robust-statistic|robust]]: a few extreme values barely move them. A trimmed mean (dropping, say, the top and bottom 5% before averaging) is a compromise used in some official statistics. Report the choice.",
      "**Geometric means** are the right average for growth factors and ratios. Average annual growth from +50% and −50% is √(1.5 × 0.5) − 1 ≈ −13.4% a year, not 0%.",
      "**Ecological fallacy.** An average for a group doesn’t describe its members. Regions with higher average incomes may vote a certain way without richer individuals voting that way.",
      "**Means of rates need weights too.** Averaging the rates of a small and a large town as if equal gives each person in the small town far more weight. Population-weighted means, or the overall rate (total events ÷ total population), avoid this.",
      "**Distributions matter.** Unit 5 of this track covers distributions, boxplots and spread ({{distributions}}, {{centre-spread}}, {{boxplots}}); the habit to build here is never to accept a single center without asking for its spread and shape."
     ]},
    related:["percentages-rates","descriptive-statistics","numbers-in-context","centre-spread"],
    read:[{book:"ostat", where:"Chapter 2, Section 2.6 “Skewness and the Mean, Median, and Mode”"},{book:"openintro", where:"Chapter 2, Section 2.1 “Examining numerical data” (subsection “Robust statistics”)"}],
    sources:[{t:"Charig CR et al. (1986), Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy, BMJ 292:879–882", url:"https://doi.org/10.1136/bmj.292.6524.879"},{t:"OpenIntro Statistics, 4th edition", url:"https://www.openintro.org/book/os/"}], checked:"2026-11"},

   {id:"base-rates", title:"Base rates, false positives and natural frequencies", aka:["base rate neglect","false positive","sensitivity and specificity","positive predictive value","prosecutor’s fallacy","Bayes’ theorem"], tags:["statistics","probability","health","data literacy"],
    summary:"Why a positive result from a good test can still usually be wrong, and how counting people makes it clear.",
    levels:{
     starter:[
      "Tests make two kinds of mistake. A **[[false-positive|false positive]]** is a false alarm (the test says yes, but the answer is no). A **[[false-negative|false negative]]** is a miss.",
      "How often a positive result is right depends on the test and also on how common the thing is in the group tested: the **[[base-rate|base rate]]**.",
      "Picture 10,000 people. 1% (100) have a condition. A test catches 90 of them. Of the 9,900 who don’t have it, the test wrongly flags 5%: 495 people. So 585 test positive, and only 90 of them have the condition: about 15%.",
      "The test is good. There are just far more healthy people for false alarms to happen to. When something is rare, most alarms are false.",
      {key:"To understand a test result, count people: start with 10,000, split by the base rate, then by the test."}
     ],
     builder:[
      "**Vocabulary.** [[test-sensitivity|Sensitivity]] = true positives ÷ everyone with the condition. [[test-specificity|Specificity]] = true negatives ÷ everyone without it; the false positive rate is 100% − specificity. [[predictive-value|Positive predictive value]] (PPV) = true positives ÷ all positives. Negative predictive value = true negatives ÷ all negatives.",
      "**Natural frequencies** (counts out of a round number) make these calculations transparent; Gigerenzer and Hoffrage (1995) showed that people solve such problems far more often when they are given as frequencies than as probabilities.",
      {table:[["Base rate (same test)","True positives","False positives","PPV"],["0.1% of 100,000","90","4,995","about 1.8%"],["1% of 100,000","900","4,950","about 15%"],["20% of 100,000","18,000","4,000","about 82%"]]},
      "**Accuracy is not one number.** A claim that a test is “95% accurate” usually hides two figures (sensitivity and specificity), and neither tells you the chance that a positive is right until you add the base rate.",
      "**Where it matters.** Screening people without symptoms (positives are followed by diagnostic tests), fraud and security alerts, AI-text and plagiarism detectors, spam filters (where spam is common, flags are usually right), and forensic evidence.",
      "**Negatives.** When the base rate is high, a negative is less reassuring. With the same test in 10,000 people at a 20% base rate, 200 of 7,800 negatives (about 1 in 39) are missed cases; at 1%, it’s 10 of 9,415 (about 1 in 940).",
      "**The prosecutor’s fallacy** swaps “the chance of a match if innocent” (say 1 in 100,000) for “the chance of innocence given a match”. Among 2,000,000 possible suspects, about 20 innocent people would match."
     ],
     pro:[
      "**Bayes’ theorem** in probability form: P(condition | positive) = P(positive | condition) × P(condition) ÷ P(positive). With natural frequencies it is just “true positives ÷ all positives”.",
      "**Odds form.** Posterior odds = prior odds × likelihood ratio. The positive likelihood ratio is sensitivity ÷ false positive rate: 0.90 ÷ 0.05 = 18. Prior odds at a 1% base rate are 1 : 99. Posterior odds = 18 : 99 ≈ 0.18, which is a probability of 0.18 ÷ 1.18 ≈ 15.4%, matching the tree.",
      "**Repeat testing.** After a positive, the base rate for a second test is the PPV of the first. With 40,000 people, a 1% base rate, 90% sensitivity and a 5% false positive rate: 360 true and 1,980 false positives. If those 2,340 are retested and errors are independent, 324 true and 99 false positives remain: PPV ≈ 76.6%. Real errors are often **not** independent (the same feature fools the test twice), so a different kind of confirmatory test is usually used.",
      "**Spectrum effects.** Sensitivity and specificity measured in clinical studies may not hold in other populations (milder cases, other equipment), so the numbers themselves have uncertainty.",
      "**Thresholds.** Many tests produce a score, and the cut-off trades sensitivity against specificity. Lowering the threshold catches more true cases and raises false alarms. The right balance depends on the cost of each kind of error.",
      "OpenIntro Statistics works a mammogram example in probability notation; comparing it with a natural-frequency tree is good practice."
     ]},
    related:["absolute-relative-risk","estimates-uncertainty-news","percentages-rates"],
    read:[{book:"openintro", where:"Chapter 3, Section 3.2 “Conditional probability” (subsections “Tree diagrams” and “Bayes’ Theorem”)"},{book:"ostat", where:"Chapter 3, Section 3.5 “Tree and Venn Diagrams”"}],
    sources:[{t:"OpenIntro Statistics, 4th edition", url:"https://www.openintro.org/book/os/"},{t:"OpenStax, Introductory Statistics 2e", url:"https://openstax.org/details/books/introductory-statistics-2e"}], checked:"2026-11"},

   {id:"numbers-in-context", title:"Numbers in context: magnitude, real money and who’s missing", aka:["orders of magnitude","per capita","nominal vs real","inflation adjustment","survivorship bias","billion"], tags:["numbers","data literacy","economics"],
    summary:"Making big numbers meaningful, adjusting money for inflation, and noticing who has been filtered out of the data.",
    levels:{
     starter:[
      "Million, billion and trillion are each a thousand times the one before. A million seconds is about 11.6 days; a billion seconds is about 31.7 years.",
      "Big numbers become meaningful when you divide them: **per person**, **per year**, or as a **share of a total**. 500 million a year in a country of 25 million people is 20 per person per year.",
      "Money also needs context. Prices usually rise over time (**[[inflation]]**), so 100 today buys less than 100 did ten years ago. Comparing money across years needs a **real** (inflation-adjusted) figure, not the **nominal** one.",
      "Finally, ask **who’s missing**. If you only look at success stories, you miss the failures that looked just the same. That is **[[survivorship-bias|survivorship bias]]**.",
      {key:"Divide big numbers by people and time, adjust money for inflation, and ask who isn’t in the data."}
     ],
     builder:[
      "**Language.** In English, a billion means 10⁹ (a thousand million). In Spanish (*billón*), German (*Billion*) and French (*billion*) the same-looking word means 10¹²; 10⁹ is *mil millones*, *Milliarde* or *milliard*.",
      "**Per person, per day.** 500 million a year in a country of 25 million is 20 per person per year, about 0.05 per day; as a share of a 100 billion budget it is 0.5%. Dividing by time as well as people often makes a figure feel very different.",
      "**Anchors.** The UN marked world population passing 8 billion on 15 November 2022. Your national statistics office publishes your country’s population; use it for per-person figures.",
      "**Real money.** A [[price-index|price index]] such as a consumer price index tracks the cost of a typical basket. To express an amount from year A in year B money: amount × index(B) ÷ index(A). In a spreadsheet: `=B2*C3/C2`. With an index of 100 in 2015 and 135 in 2025, 30,000 in 2015 is 40,500 in 2025 money.",
      "**Records.** Nominal records (box office, budgets, prices) are broken routinely under inflation. Ask for the real figure.",
      "**Survivorship bias** examples: studying only companies still trading, investment funds still open, buildings still standing, testimonials from people who finished a program. The aircraft story from the Second World War (Abraham Wald’s work for the Statistical Research Group at Columbia University) is the classic, often simplified, illustration."
     ],
     pro:[
      "**Which index?** Consumer price indexes measure household prices; a GDP deflator covers the whole economy; specialized indexes exist for housing, wages and construction. Use the one that matches the thing being adjusted, and state the base year.",
      "**Real interest and growth rates.** The exact real rate is (1 + nominal) ÷ (1 + inflation) − 1. At 5% nominal and 3% inflation: 1.05 ÷ 1.03 − 1 ≈ 1.94%; the common shortcut (5 − 3 = 2%) is close when rates are small.",
      "**Comparing countries.** Converting at market exchange rates ignores that prices differ between countries. Purchasing power parity (PPP) conversions adjust for this and are used by international organizations to compare living standards.",
      "**Orders of magnitude for checking.** A Fermi estimate (rough reasoning with round numbers) catches impossible claims quickly: if a figure implies each resident drinks 2,000 liters a day, something is wrong by about three orders of magnitude.",
      "**Survivorship bias is a selection bias.** In research it shows up as attrition (people dropping out of a study for reasons linked to the outcome). Randomized trials guard against it with intention-to-treat analysis, which analyzes everyone as randomized, including those who stopped. In finance, fund databases that drop closed funds overstate average returns.",
      "**False precision.** An estimate written as 1,203,457 suggests accuracy to the last person. If it is really an estimate, round it and give its uncertainty."
     ]},
    related:["percentages-rates","estimates-uncertainty-news","averages-misleading"],
    sources:[{t:"United Nations: Day of Eight Billion", url:"https://www.un.org/en/dayof8billion"},{t:"US Bureau of Labor Statistics: Consumer Price Index Frequently Asked Questions", url:"https://www.bls.gov/cpi/questions-and-answers.htm"}], checked:"2026-11"},

   {id:"estimates-uncertainty-news", title:"Estimates and uncertainty in the news", aka:["margin of error","revisions","confidence interval in news","jobs report"], tags:["statistics","news","data literacy"],
    summary:"Reading survey-based official figures and polls with their ranges and revisions, so small changes aren’t mistaken for news.",
    levels:{
     starter:[
      "Many numbers in the news are **estimates**: they come from a sample, not a count of everyone. Unemployment, jobs, inflation, crime surveys and opinion polls are usually estimates.",
      "Estimates come with **uncertainty**: a range of values that fit the data reasonably well. Polls describe it as a [[margin-of-error|margin of error]].",
      "If a party moves from 41% to 43% in two polls with a margin of about 3 points each, that change could be just chance. If monthly jobs rise by 50,000 but the uncertainty is more than 100,000 either way, we can’t even be sure jobs rose.",
      "Official figures are also **revised** as more data come in. The first number you hear is often not the last.",
      {key:"A small change in an estimate is news only if it’s bigger than the uncertainty, and it may still be revised."}
     ],
     builder:[
      "**A real example.** The US Bureau of Labor Statistics (BLS) publishes a technical note with each *Employment Situation* report. It says the payroll survey covers more than 100,000 businesses and government agencies, and it gives a 90% confidence interval for the monthly change in total nonfarm employment (all jobs except farm work). In recent years that interval has been more than 100,000 jobs either way. With a round ±120,000, a reported rise of 50,000 has a range of −70,000 to +170,000, so one could not say with confidence that employment increased. A rise of 250,000 would be clearly positive. Check the current note for the exact figure.",
      "The same note says the previous two months are routinely revised, and the estimates are adjusted once a year to fuller payroll counts (a benchmark revision). It also gives an interval for the monthly change in the unemployment rate, from a separate survey of households.",
      "**Polls.** The margin of error covers only chance in who was sampled. It doesn’t cover people who refused, questions that were poorly worded, or groups that weren’t on the list. The uncertainty of a change between two polls is larger than either poll’s margin.",
      "**Language.** “Up to 3,000” gives only the top of a range. “At least” gives the bottom. Look for the full range and the central estimate. A 90% [[confidence-interval|confidence interval]] comes from a method that catches the true value about 9 times out of 10."
     ],
     pro:[
      "**Sampling and non-sampling error.** Confidence intervals and margins of error quantify sampling error under a model. Non-sampling errors (coverage, non-response, measurement, processing) are often larger and are not included. Statistics offices describe them in quality or methodology notes.",
      "**The 90% level.** BLS uses 90% intervals (about ±1.6 standard errors) for these releases, while many polls and papers use 95% (about ±1.96 standard errors). Check the level before comparing ranges.",
      "**Changes between independent estimates.** If two independent estimates each have standard error s, their difference has standard error √2 × s, about 1.41 times as large. For overlapping samples (the same households interviewed in consecutive months), the correlation between estimates usually makes the change more precise than that, which is why offices publish the interval for the change directly.",
      "**Seasonal adjustment.** Many monthly series are seasonally adjusted so that regular patterns (holiday hiring, harvests) don’t look like news; seasonal factors are re-estimated and can revise past months.",
      "**Significance notes.** Some statistics offices say in their releases whether a change is statistically significant, or mark which changes are. Look for that note before treating a small move as real.",
      "**Trends over single months.** Because single-month changes are noisy, analysts often look at three-month averages or at changes over a year.",
      "**Projections and models** usually come as scenarios or ranges. Reporting only the most extreme scenario, or only the central one, misleads in different directions."
     ]},
    related:["numbers-in-context","base-rates","reading-results","survey-sampling"],
    sources:[{t:"US Bureau of Labor Statistics: The Employment Situation, Technical Note", url:"https://www.bls.gov/news.release/empsit.tn.htm"}], checked:"2026-11"}
  ],
  terms:[
   {id:"rate-per", term:"Rate (per 1,000 or per 100,000)", def:"A count divided by the size of the group, scaled to a convenient size: cases ÷ population × 100,000 gives cases per 100,000 people.", codex:"percentages-rates"},
   {id:"per-capita", term:"Per capita", def:"Per person (Latin, “by heads”): a total divided by the number of people, such as spending per capita.", codex:"percentages-rates"},
   {id:"relative-change", term:"Relative change", def:"The change compared with the starting value: (new − old) ÷ old, usually given as a percentage. From 4 to 5 is a 25% relative rise.", codex:"percentages-rates"},
   {id:"absolute-change", term:"Absolute change", def:"The plain difference, new − old, in the original units: people, money, or percentage points for a change between two percentages.", codex:"percentages-rates"},
   {id:"denominator", term:"Denominator", def:"The number you divide by: the bottom of a fraction. In “8 of 20 people”, 20 is the denominator. Every percentage and rate has one.", codex:"percentages-rates"},
   {id:"base-rate", term:"Base rate", def:"How common something is in a group before any test or new evidence, such as 1 in 100 people having a condition.", codex:"base-rates"},
   {id:"false-positive", term:"False positive", def:"A false alarm: the test says yes, but the true answer is no.", codex:"base-rates"},
   {id:"false-negative", term:"False negative", def:"A miss: the test says no, but the true answer is yes.", codex:"base-rates"},
   {id:"conditional-probability", term:"Conditional probability", def:"The chance of something within a particular group or situation (“given B”). The chance of A given B is usually different from the chance of B given A.", codex:"base-rates"},
   {id:"test-sensitivity", term:"Sensitivity (of a test)", def:"Of the people who really have the condition, the share the test correctly flags. A 90% sensitive test misses 10 in 100 of them.", codex:"base-rates"},
   {id:"test-specificity", term:"Specificity (of a test)", def:"Of the people who don’t have the condition, the share the test correctly clears. 100% − specificity is the false positive rate.", codex:"base-rates"},
   {id:"predictive-value", term:"Positive predictive value", def:"Of everyone who tests positive, the share who really have the condition. It depends strongly on the base rate.", codex:"base-rates"},
   {id:"prevalence", term:"Prevalence", def:"The share of a group who have a condition at a given time. Used as the base rate when thinking about tests.", codex:"base-rates"},
   {id:"natural-frequency", term:"Natural frequency", def:"A risk or probability given as a count out of a round number of people, such as “15 in every 1,000”, which is easier to reason with than a percentage.", codex:"base-rates"},
   {id:"risk-ratio", term:"Risk ratio", def:"One group’s risk divided by another’s. 15 in 1,000 against 20 in 1,000 is a risk ratio of 0.75; 1 means no difference. Also called relative risk.", codex:"absolute-relative-risk"},
   {id:"number-needed-to-treat", term:"Number needed to treat (NNT)", def:"How many people need a treatment, over a stated time, for one of them to benefit: 1 ÷ the absolute risk difference.", codex:"absolute-relative-risk"},
   {id:"weighted-mean", term:"Weighted mean", def:"An average in which each value counts according to its weight, such as group size: the right way to combine averages from groups of different sizes.", codex:"averages-misleading"},
   {id:"simpsons-paradox", term:"Simpson’s paradox", def:"When a comparison goes one way in every subgroup but the other way when the groups are combined, usually because the groups being compared have very different mixes of a factor that also affects the outcome.", codex:"averages-misleading"},
   {id:"order-of-magnitude", term:"Order of magnitude", def:"A factor of ten. 3,000 and 30,000 differ by one order of magnitude; a million and a billion by three.", codex:"numbers-in-context"},
   {id:"nominal-vs-real", term:"Nominal and real values", def:"A nominal amount is money as it was at the time; a real amount is adjusted for inflation so different years can be compared fairly.", codex:"numbers-in-context"},
   {id:"inflation", term:"Inflation", def:"A general rise in prices over time, so the same amount of money buys less. Usually measured as the yearly percentage change in a price index.", codex:"numbers-in-context"},
   {id:"price-index", term:"Price index", def:"A number tracking the cost of a fixed basket of goods and services over time, relative to a base year (often set to 100). A consumer price index (CPI) is the usual example.", codex:"numbers-in-context"},
   {id:"survivorship-bias", term:"Survivorship bias", def:"Drawing conclusions only from the cases that made it through some filter (survived, succeeded, stayed open), ignoring the ones that didn’t.", codex:"numbers-in-context"},
    {id:"pct-multiplier", term:"Multiplier (for a percent change)", def:"The number you multiply by to apply a percent change: 1 plus the change written as a decimal. A 10% rise multiplies by 1.10; a 15% fall multiplies by 0.85.", codex:"percentages-rates"},
    {id:"relative-risk-reduction", term:"Relative risk reduction", def:"How much a risk falls compared with the starting risk: (risk without − risk with) ÷ risk without. From 20 to 15 in 1,000 is a 25% relative risk reduction.", codex:"absolute-relative-risk"},
    {id:"composition-effect", term:"Composition effect", def:"A change in an average caused by a change in who is in the group, not by a change in anyone’s values. If lower-paid staff leave, mean pay rises with no raises.", codex:"averages-misleading"},
    {id:"false-positive-rate", term:"False positive rate", def:"Of the people who don’t have a condition, the share who still test positive. It is 100% − specificity: a test with 95% specificity has a 5% false positive rate.", codex:"base-rates"},
    {id:"base-rate-neglect", term:"Base-rate neglect", def:"Judging what a test result means from the test’s accuracy alone, and ignoring how common the condition is. It makes positives from tests for rare things look far more certain than they are.", codex:"base-rates"},
    {id:"prosecutors-fallacy", term:"Prosecutor’s fallacy", def:"Mixing up the chance of the evidence if someone is innocent with the chance they are innocent, given the evidence. A 1 in 100,000 match among 2 million people still matches about 20 innocent people.", codex:"base-rates"},
  ],
  bank:[
   /* ---- Lesson 1 · Percent of what? ---- */
   {id:"t3u1-q01", lesson:"t3u1-l1", level:1, q:"A share rises from 30% to 33%. Which description is correct?", options:[
     {t:"A rise of 3 percentage points, which is a 10% rise", ok:true, why:"33 − 30 = 3 points, and 3 ÷ 30 = 0.10, so 10% relative to the start. Both descriptions are true."},
     {t:"A rise of 3%", why:"It rose 3 percentage points. As a percent change it rose 3 ÷ 30 = 10%. “3%” mixes the two up."},
     {t:"A rise of 10 percentage points", why:"The gap between 30% and 33% is 3 points. 10 is the percent change, not the points change."},
     {t:"A rise of 33%", why:"33% is the new level, not the change."}
   ]},
   {id:"t3u1-q02", lesson:"t3u1-l1", level:2, q:"Amara reads that a savings rate rose from 2% to 3%, “a 50% rise”. Is the headline right?", options:[
     {t:"Yes: 1 point is 50% of the starting 2%", ok:true, why:"(3 − 2) ÷ 2 = 0.5, a 50% relative rise. It would be clearer to say “up 1 point, from 2% to 3%”."},
     {t:"No: it rose by 1%, which is 3% minus 2%", why:"It rose by 1 percentage point. As a percent change, it rose 50%."},
     {t:"No: it rose by 33%, since 1 ÷ 3 ≈ 0.33", why:"33% comes from dividing by the new value (1 ÷ 3). Percent change divides by the starting value: 1 ÷ 2 = 50%."},
     {t:"No: it rose by 150%, since 3% is 150% of 2%", why:"3% is 150% *of* 2%, but the *rise* is 50%."}
   ]},
   {id:"t3u1-q03", lesson:"t3u1-l1", level:1, q:"In “12 of the club’s 48 members voted yes (25%)”, what is the denominator?", options:[
     {t:"48, the number of members", ok:true, why:"The denominator is what you divide by: 12 ÷ 48 = 0.25."},
     {t:"12, the number who voted yes", why:"12 is the part (the numerator). The whole it is divided by is 48."},
     {t:"25, the percentage", why:"25% is the result of the division, not the denominator."},
     {t:"100, because it’s a percentage", why:"Percentages are scaled to 100, but the real denominator of this claim is the 48 members."}
   ]},
   {id:"t3u1-q06", lesson:"t3u1-l1", level:3, q:"A community group’s survey report says 60% of members want more events and 55% want lower fees. A member writes in: “That adds up to 115%, so the survey is wrong.” What is the most likely explanation?", options:[
     {t:"Members could choose more than one option", ok:true, why:"With choose-all-that-apply questions, the shares can add up to more than 100%. Each percentage is out of all members separately, and one person can be counted in both."},
     {t:"The survey must have counted some members twice by mistake", why:"That’s possible but unnecessary as an explanation. Choose-all-that-apply questions add up to more than 100% when everything is correct."},
     {t:"The figures were rounded badly", why:"Rounding can shift a total by a point or two, not by 15 points."},
     {t:"Percentages in a report must always add up to 100%", why:"Only shares of a single whole, where each person is in exactly one category, must add to 100%."}
   ]},
   {id:"t3u1-q46", lesson:"t3u1-l1", level:2, q:"A gym’s monthly fee goes from 40 to 50. Hana says it rose 20%, because 10 ÷ 50 = 0.2. What is the correct percent change?", options:[
     {t:"25%, because the rise of 10 is divided by the old fee of 40", ok:true, why:"Percent change divides by the starting value: 10 ÷ 40 = 0.25, so 25%."},
     {t:"20%, as Hana says", why:"Hana divided by the new fee (50). Percent change always divides by the old value: 10 ÷ 40 = 25%."},
     {t:"10%, because the fee went up by 10", why:"10 is the rise in money (the absolute change), not a percentage. As a percent of the old fee it is 10 ÷ 40 = 25%."},
     {t:"125%, because 50 ÷ 40 = 1.25", why:"The new fee is 125% *of* the old one. The **rise** is the part above 100%: 25%."}
   ]},
   {id:"t3u1-q47", lesson:"t3u1-l1", level:3, q:"Kofi has an old value in B2 (200) and a new value in C2 (250). He types `=C2-B2/B2` to get the percent change and sees 249. What went wrong?", options:[
     {t:"The spreadsheet divided B2 by B2 first; he needs `=(C2-B2)/B2`", ok:true, why:"Spreadsheets divide before they subtract. `B2/B2` is 1, so the formula gave 250 − 1 = 249. With parentheses, (250 − 200) ÷ 200 = 0.25, a 25% rise."},
     {t:"He should divide by C2 instead of B2", why:"Percent change divides by the old value (B2). The real problem is the order: without parentheses, the division happens before the subtraction."},
     {t:"The spreadsheet has a bug, because 249 is impossible", why:"The spreadsheet did exactly what the formula says: B2/B2 first (1), then 250 − 1. Parentheses fix it."},
     {t:"He needs to multiply by 100 before dividing", why:"Multiplying by 100 only changes 0.25 into 25. The wrong answer comes from the missing parentheses."}
   ]},
   /* ---- Lesson 2 · Chaining and reversing ---- */
   {id:"t3u1-q04", lesson:"t3u1-l6", level:2, q:"A ticket price rises 25%, then the new price is cut by 20%. Compared with the original price, it is now…", options:[
     {t:"The same as the original price", ok:true, why:"1.25 × 0.80 = 1.00. A 20% cut of the higher price takes off exactly the 25% that was added."},
     {t:"5% higher", why:"Subtracting 20 from 25 assumes changes add. They multiply: 1.25 × 0.80 = 1.00."},
     {t:"5% lower", why:"The changes multiply to exactly 1.00, so the price is back where it started."},
     {t:"It depends on the original price", why:"Multipliers work the same for every price: any price × 1.25 × 0.80 is back where it started."}
   ]},
   {id:"t3u1-q07", lesson:"t3u1-l6", level:2, q:"After a 25% discount, a pair of shoes costs 60. What was the original price?", options:[
     {t:"80", ok:true, why:"The sale price is 75% of the original, so original = 60 ÷ 0.75 = 80. Check: 25% of 80 is 20, and 80 − 20 = 60."},
     {t:"75", why:"60 × 1.25 adds 25% of the *sale* price, but the discount was 25% of the *original*. Divide by 0.75 instead."},
     {t:"85", why:"Adding 25 to 60 treats the percentage as an amount of money."},
     {t:"45", why:"That takes another 25% off. To undo a discount, divide by the multiplier (0.75)."}
   ]},
   {id:"t3u1-q48", lesson:"t3u1-l6", level:1, q:"Which multiplier applies a 6% rise?", options:[
     {t:"1.06", ok:true, why:"6% is 0.06. Keep the whole (1) and add 0.06: 1.06."},
     {t:"0.06", why:"Multiplying by 0.06 gives only the 6% part (the size of the rise). Keep the whole too: 1 + 0.06 = 1.06."},
     {t:"1.6", why:"1.6 would be a 60% rise. 6% is 0.06, so the multiplier is 1.06."},
     {t:"0.94", why:"0.94 is the multiplier for a 6% **fall** (1 − 0.06)."}
   ]},
   {id:"t3u1-q49", lesson:"t3u1-l6", level:2, q:"A restaurant bill of 90 already includes a 20% service charge. What was the bill before the charge?", options:[
     {t:"75", ok:true, why:"Adding 20% means × 1.20. To go back, divide: 90 ÷ 1.20 = 75. Check: 20% of 75 is 15, and 75 + 15 = 90."},
     {t:"72", why:"90 × 0.80 takes 20% of the **final** bill. The charge was 20% of the bill before it, so divide by 1.20."},
     {t:"70", why:"Subtracting 20 treats the percentage as an amount of money. Divide by the multiplier: 90 ÷ 1.20 = 75."},
     {t:"108", why:"90 × 1.20 adds the charge a second time. To undo it, divide by 1.20."}
   ]},
   {id:"t3u1-q50", lesson:"t3u1-l6", level:2, q:"A savings account grows 4% a year for three years. Mei says that is 12% in total. Which is right?", options:[
     {t:"A little more than 12%: 1.04 × 1.04 × 1.04 ≈ 1.125, so about 12.5%", ok:true, why:"Each year’s 4% is taken on a bigger amount, so the changes multiply. 1.04³ ≈ 1.1249."},
     {t:"Exactly 12%, because 3 × 4 = 12", why:"Adding assumes each year’s 4% is taken on the starting amount. It is taken on the new, higher amount, so the total is a little more."},
     {t:"Less than 12%, because each year’s growth is smaller", why:"Each year’s growth is 4% of a **bigger** amount, so it is a little larger, not smaller."},
     {t:"64%, because 4 × 4 × 4 = 64", why:"Multiply the multipliers (1.04), not the percentages (4)."}
   ]},
   {id:"t3u1-q51", lesson:"t3u1-l6", level:3, q:"A shop raises every price by 25%. Later it wants to go back to the old prices. By what percent must it cut the new prices?", options:[
     {t:"20%", ok:true, why:"To undo × 1.25, divide by 1.25, which is the same as × 0.80. A multiplier of 0.80 is a 20% cut. Check: 100 → 125 → 125 × 0.80 = 100."},
     {t:"25%", why:"A 25% cut of the higher price goes too far: 1.25 × 0.75 = 0.9375, about 6% below the old price."},
     {t:"80%", why:"0.80 is the multiplier. The cut is what it takes away: 1 − 0.80 = 0.20, so 20%."},
     {t:"It depends on the price of each item", why:"Multipliers work the same for every price. Any price × 1.25 × 0.80 is back where it started."}
   ]},
   /* ---- Lesson 3 · Rates ---- */
   {id:"t3u1-q05", lesson:"t3u1-l7", level:3, q:"Town A (population 6,000) had 30 burglaries last year. City B (population 200,000) had 600. A resident of which place was more likely to be burgled?", options:[
     {t:"Town A: 500 per 100,000 residents, against City B’s 300", ok:true, why:"30 ÷ 6,000 × 100,000 = 500; 600 ÷ 200,000 × 100,000 = 300. The rate, not the count, tells you the chance for a resident (assuming one burglary per victim)."},
     {t:"City B, because it had 20 times as many burglaries", why:"City B is over 33 times bigger, so more burglaries are expected. Compare rates, not counts."},
     {t:"They are equally likely, because both are small percentages", why:"Small percentages can still differ: 0.5% against 0.3% of residents."},
     {t:"It can’t be compared, because the populations are different", why:"Different populations are exactly what rates fix. Divide each count by its population."}
   ]},
   {id:"t3u1-q08", lesson:"t3u1-l7", level:3, q:"Priya combines results from two sites. Site 1: 45 of 50 people improved (90%). Site 2: 30 of 150 improved (20%). What share of all participants improved?", options:[
     {t:"37.5%", ok:true, why:"(45 + 30) ÷ (50 + 150) = 75 ÷ 200 = 37.5%. Site 2 is three times bigger, so it pulls the overall figure toward 20%."},
     {t:"55%", why:"That’s the average of 90% and 20%, which treats both sites as the same size."},
     {t:"110%", why:"Percentages from different groups can’t be added. Combine the counts."},
     {t:"20%", why:"That’s Site 2 alone. Site 1’s 45 improvers also count."}
   ]},
   {id:"t3u1-q09", lesson:"t3u1-l7", level:1, q:"What does “per capita” mean?", options:[
     {t:"Per person", ok:true, why:"From Latin for “by heads”: a total divided by the number of people."},
     {t:"Per household", why:"Per capita means per single person, not per household. A household can have several people."},
     {t:"Per 100 people", why:"That would be a percentage. Per capita means per single person."},
     {t:"In total", why:"Per capita is the opposite: a total divided among people."}
   ]},
   {id:"t3u1-q52", lesson:"t3u1-l7", level:2, q:"A risk is given as 1 in 2,500. What is that per 100,000 people?", options:[
     {t:"40", ok:true, why:"100,000 ÷ 2,500 = 40. Check: 1 ÷ 2,500 = 0.0004, and 0.0004 × 100,000 = 40."},
     {t:"2,500", why:"2,500 is the X in “1 in X”, not the rate. Divide 100,000 by it."},
     {t:"0.04", why:"0.04 is the risk as a **percent** (1 ÷ 2,500 × 100). Per 100,000 it is 40."},
     {t:"250", why:"250 per 100,000 would be 1 in 400. Divide 100,000 by 2,500: 40."}
   ]},
   {id:"t3u1-q53", lesson:"t3u1-l7", level:3, q:"In a village of 1,500 people, cases of an illness go from 2 one year to 4 the next. A headline says the village’s rate “doubled”. What is the fairest comment?", options:[
     {t:"With such small counts, a change of 2 cases could easily be chance", ok:true, why:"Rates from small groups jump around. The rate did go from about 133 to about 267 per 100,000, but that is only 2 extra cases."},
     {t:"The village clearly has a serious new problem", why:"Doubling sounds dramatic, but it is 2 extra cases. In a small group, that can easily happen by chance."},
     {t:"A rate can’t be worked out for a village", why:"It can: 2 ÷ 1,500 × 100,000 ≈ 133 per 100,000. The problem is how much small counts jump around."},
     {t:"The rate rose by 2 percentage points", why:"2 extra cases out of 1,500 is about 0.13 percentage points, not 2."}
   ]},
   {id:"t3u1-q54", lesson:"t3u1-l7", level:3, q:"Country A has more road deaths per person than Country B, but fewer road deaths per kilometer driven. How can both be true?", options:[
     {t:"People in Country A drive much further each year", ok:true, why:"More kilometers per person means more deaths per person, even if each kilometer is safer. The two denominators answer different questions."},
     {t:"One of the two figures must be wrong", why:"Both can be right. Per person and per kilometer are different denominators, and they can rank countries differently."},
     {t:"Country A has more people", why:"Rates per person already allow for the number of people. The difference comes from how far people drive."},
     {t:"Figures per kilometer are always lower than figures per person", why:"The size of the numbers doesn’t matter here. The point is that each denominator answers a different question."}
   ]},
   /* ---- Lesson 4 · Absolute and relative risk ---- */
   {id:"t3u1-q10", lesson:"t3u1-l2", level:1, q:"What is an absolute risk difference?", options:[
     {t:"One risk minus the other, such as 20 minus 15 in 1,000", ok:true, why:"Here the gap is 5 in 1,000. It tells you how many people per 1,000 (or per 100) are affected by the difference."},
     {t:"The risk in one group divided by the risk in another", why:"That’s the risk ratio, a relative measure."},
     {t:"The percentage by which the risk fell from its starting level", why:"That’s the relative risk reduction, the gap divided by the starting risk."},
     {t:"A risk that is certain to happen, with no chance involved", why:"“Absolute” here means a plain difference, not certainty."}
   ]},
   {id:"t3u1-q11", lesson:"t3u1-l2", level:2, q:"Mei reads that a treatment “halves the risk” of a condition. In people like her, 4 in 1,000 would get it over ten years without treatment. How many fewer people per 1,000 would get it with treatment?", options:[
     {t:"2 fewer per 1,000", ok:true, why:"Half of 4 is 2, so the risk goes from 4 to 2 in 1,000: an absolute difference of 2 per 1,000 (an NNT of 500 over ten years)."},
     {t:"500 fewer per 1,000", why:"500 is the number needed to treat, not the number of cases prevented. Only 4 in 1,000 would get the condition in the first place."},
     {t:"50 fewer per 1,000", why:"“Halves” is a relative change of 50%. Applied to 4 in 1,000, it means 2 fewer."},
     {t:"4 fewer per 1,000", why:"That would mean the treatment prevents every case. Halving 4 leaves 2."}
   ]},
   {id:"t3u1-q12", lesson:"t3u1-l2", level:2, q:"Over two years, 30 in 1,000 untreated people and 20 in 1,000 treated people had a fall. What is the number needed to treat for two years to prevent one fall?", options:[
     {t:"100", ok:true, why:"The absolute difference is 10 per 1,000, so 1,000 ÷ 10 = 100."},
     {t:"33", why:"10 ÷ 30 = a 33% relative reduction. NNT uses the absolute difference: 1,000 ÷ 10."},
     {t:"10", why:"10 is the absolute difference per 1,000. Its reciprocal, 1,000 ÷ 10, gives the NNT."},
     {t:"50", why:"1,000 ÷ 20 uses the treated group’s risk instead of the difference between the groups."}
   ]},
   {id:"t3u1-q13", lesson:"t3u1-l2", level:1, q:"“Twice as likely” means the same as…", options:[
     {t:"A risk ratio of 2, which is a 100% increase", ok:true, why:"Twice the risk is the risk plus 100% of itself: from 5 in 1,000 to 10 in 1,000, for example."},
     {t:"A 200% increase", why:"A 200% increase is three times the risk. Twice as likely is 100% more."},
     {t:"A 2 percentage point increase", why:"Doubling 5 in 1,000 (0.5%) to 10 in 1,000 (1%) is only 0.5 points. A ratio doesn’t tell you the points."},
     {t:"A 50% chance", why:"“Twice as likely” multiplies an existing risk; it doesn’t set the risk to 50%."}
   ]},
   {id:"t3u1-q14", lesson:"t3u1-l2", level:3, q:"Drug A cuts the risk of a rare condition by 50% (from 2 to 1 in 1,000). Drug B cuts the risk of a common condition by 20% (from 100 to 80 in 1,000). Which prevents more cases per 1,000 people treated?", options:[
     {t:"Drug B: 20 fewer cases per 1,000, against Drug A’s 1", ok:true, why:"The absolute differences are 100 − 80 = 20 and 2 − 1 = 1. Drug B has the smaller relative effect but the bigger absolute benefit, because its condition is far more common."},
     {t:"Drug A, because 50% is more than 20%", why:"50% of a tiny risk is still tiny: one case per 1,000. Compare absolute differences."},
     {t:"They are the same, because both cut the risk", why:"They cut it by very different amounts in absolute terms: 1 against 20 per 1,000."},
     {t:"It can’t be worked out without the risk ratios", why:"You have everything you need: subtract the treated risk from the untreated risk for each drug."}
   ]},
   {id:"t3u1-q15", lesson:"t3u1-l2", level:3, q:"A leaflet for a medicine says: “Reduces hip fractures by 40%. Serious side effects in 1 in 200 users.” Before Dmitri can weigh the benefit against the harm, what does he most need?", options:[
     {t:"His starting risk of a hip fracture over the same period", ok:true, why:"He needs it to turn 40% into a number per 1,000 people. The benefit is relative and the harm absolute. With a baseline of, say, 10 in 1,000, a 40% cut prevents 4 per 1,000, while side effects affect 5 per 1,000 (1 in 200). The baseline decides which is bigger."},
     {t:"Nothing more: a 40% cut is clearly bigger than a 1 in 200 risk", why:"That compares a relative change with an absolute risk. Put both in the same form first."},
     {t:"The side-effect rate given as a relative figure, like the benefit", why:"Converting the harm to relative terms would keep them comparable but still hide how many people are affected. The missing piece is the baseline fracture risk."},
     {t:"The price of the medicine", why:"Cost matters for decisions, but it doesn’t fix the mismatched framing of the benefit and harm."}
   ]},
   {id:"t3u1-q16", lesson:"t3u1-l2", level:2, q:"A headline says cases of an infection “rose 300%” in a town, from 5 cases. How many cases are there now?", options:[
     {t:"20", ok:true, why:"A 300% rise adds three times the starting value: 5 + 15 = 20, which is four times the original."},
     {t:"15", why:"15 is the increase (300% of 5). Add it to the starting 5."},
     {t:"305", why:"300% is a percentage of the starting value, not 300 extra cases."},
     {t:"8", why:"That adds 3, as if 300% meant 3 cases. 300% of 5 is 15."}
   ]},
   {id:"t3u1-q17", lesson:"t3u1-l2", level:1, q:"What is the main drawback of reporting **only** a relative change in risk?", options:[
     {t:"It hides how many people are actually affected", ok:true, why:"A 50% cut could mean 500 fewer cases per 1,000 or 1 fewer per 10,000. That number depends on the starting risk, so without the baseline you can’t tell."},
     {t:"Relative changes are always calculated wrongly", why:"They can be calculated perfectly. The problem is what they leave out."},
     {t:"Relative changes can’t be compared between studies", why:"They are often easier to compare between studies. The drawback is for judging practical impact."},
     {t:"Relative changes are only used for money", why:"They are used for risks, prices, populations and more."}
   ]},
   {id:"t3u1-q18", lesson:"t3u1-l2", level:3, q:"A study of a common outcome reports an odds ratio of 3. A journalist writes that the exposure makes the outcome “three times as likely”. Why might this overstate it?", options:[
     {t:"For common outcomes, odds ratios are further from 1 than risk ratios", ok:true, why:"For example, risks of 50% and 25% give an odds ratio of 3 but a risk ratio of 2. Odds are with ÷ without: 50% gives odds of 1, 25% gives odds of 1/3, and 1 ÷ (1/3) = 3. The risk is only twice as high. The two ratios are close only for rare outcomes."},
     {t:"Odds ratios are always smaller than risk ratios", why:"For a harmful exposure, the odds ratio is further from 1, so it is larger than the risk ratio, not smaller."},
     {t:"An odds ratio of 3 means 3 extra cases per 100 people", why:"An odds ratio is relative; it doesn’t give extra cases directly."},
     {t:"There’s no difference, because “odds” and “risk” are two words for the same thing", why:"Odds compare people with the outcome to people without it; risk compares them to everyone. They differ, especially when the outcome is common."}
   ]},
   /* ---- Lesson 5 · Mean, median and mode ---- */
   {id:"t3u1-q19", lesson:"t3u1-l3", level:1, q:"Why is the median often preferred to the mean for describing typical incomes?", options:[
     {t:"A few very high incomes pull the mean up", ok:true, why:"Incomes are right-skewed. The median stays at the middle person and is little affected by extreme values, so it describes the typical case better."},
     {t:"The median is always larger than the mean", why:"For incomes the median is usually smaller than the mean, because the high values pull the mean up."},
     {t:"The mean can’t be calculated for money", why:"It can. It just gives a misleading picture of a typical person when the data are skewed."},
     {t:"The median includes everyone’s income and the mean doesn’t", why:"Both use everyone’s data. The mean adds every value; the median finds the middle one."}
   ]},
   {id:"t3u1-q20", lesson:"t3u1-l3", level:2, q:"Seven patients waited 2, 3, 3, 4, 5, 6 and 40 days for an appointment. Which figure best describes a typical wait?", options:[
     {t:"The median, 4 days", ok:true, why:"Sorted, the middle (4th) value is 4. The mean, 63 ÷ 7 = 9 days, is pulled up by one 40-day wait and is longer than six of the seven waits."},
     {t:"The mean, 9 days", why:"The mean is correct arithmetic but describes almost nobody: six of seven people waited 6 days or less."},
     {t:"The mode, 40 days", why:"The mode is the most common value, which here is 3 (it appears twice), not 40."},
     {t:"The total, 63 days", why:"The total doesn’t describe a typical patient’s wait."}
   ]},
   {id:"t3u1-q21", lesson:"t3u1-l3", level:1, q:"In data skewed to the right (a long tail of high values), how do the mean and median usually compare?", options:[
     {t:"The mean is higher than the median", ok:true, why:"The high values in the tail pull the mean toward them; the median stays near the middle of the bulk."},
     {t:"The median is higher than the mean", why:"That is usual for left-skewed data, with a long tail of low values."},
     {t:"They are always equal", why:"They are close only for roughly symmetric data."},
     {t:"It is impossible to say anything in general", why:"Right skew has a typical, though not universal, signature: mean above median."}
   ]},
   {id:"t3u1-q25", lesson:"t3u1-l3", level:2, q:"A festival organizer wants to estimate the total amount of food needed for 5,000 visitors. Which summary of past visitors’ food purchases should she use?", options:[
     {t:"The mean amount per visitor, because mean × number of visitors = total", ok:true, why:"For totals, the mean is the right average: it includes the big eaters, who really do need food."},
     {t:"The median, because it isn’t affected by extremes", why:"The median ignores how much the big eaters buy. So median × 5,000 would underestimate the total if purchases are right-skewed."},
     {t:"The mode, because it’s the most common amount", why:"The most common purchase doesn’t tell you the total."},
     {t:"The largest purchase, to be safe", why:"Largest × 5,000 would hugely overestimate. The mean gives the expected total."}
   ]},
   {id:"t3u1-q26", lesson:"t3u1-l3", level:1, q:"Two towns both have an average yearly temperature of 15 °C. What does this tell you about their weather?", options:[
     {t:"Only the center: one town could stay mild all year while the other has cold winters and hot summers", ok:true, why:"An average says nothing about spread. You need the range or another measure of spread to compare."},
     {t:"Their weather is the same", why:"Same average, possibly very different spread: 11 to 20 °C in one town and 1 to 30 °C in another."},
     {t:"Both towns have mild weather all year", why:"A 15 °C average can come from extreme seasons that average out."},
     {t:"Their coldest months are the same", why:"The average doesn’t tell you the coldest or warmest month."}
   ]},
   {id:"t3u1-q27", lesson:"t3u1-l3", level:3, q:"Hana is house-hunting with a budget of 250,000. A website says the average home price in a neighborhood is 400,000, so she rules it out. What should she check first?", options:[
     {t:"The median and range of prices for homes like the one she wants", ok:true, why:"A few expensive homes can make the mean high, because house prices are right-skewed. Many homes may cost far less than the mean. The median and the prices of similar homes answer her real question."},
     {t:"Nothing: if the average is 400,000, nothing costs 250,000", why:"An average doesn’t tell you the lowest prices. Many homes could be well below it."},
     {t:"Whether the average includes homes for rent", why:"Possibly useful, but the bigger issue is that the mean may be pulled up by a few expensive homes."},
     {t:"The mode, because it is always the most reliable kind of average for prices", why:"No average is always the most reliable, and with prices that are all different there may be no useful mode. The median and similar homes matter more."}
   ]},
   /* ---- Lesson 6 · Averages of groups ---- */
   {id:"t3u1-q22", lesson:"t3u1-l8", level:2, q:"A library has two branches. Branch 1: 300 visitors with a mean visit of 20 minutes. Branch 2: 100 visitors with a mean of 40 minutes. What is the mean visit length across all 400 visitors?", options:[
     {t:"25 minutes", ok:true, why:"(300 × 20 + 100 × 40) ÷ 400 = (6,000 + 4,000) ÷ 400 = 25."},
     {t:"30 minutes", why:"That’s the unweighted average of 20 and 40, which treats both branches as equal in size."},
     {t:"60 minutes", why:"Means can’t be added; weight each by its number of visitors."},
     {t:"20 minutes", why:"That’s Branch 1 alone. Branch 2’s longer visits pull the overall mean up to 25."}
   ]},
   {id:"t3u1-q23", lesson:"t3u1-l8", level:3, q:"In the 1986 kidney stone study, open surgery had a higher success rate than keyhole surgery for small stones and for large stones, but a lower rate overall. Why?", options:[
     {t:"Open surgery was used for many more of the large, harder stones", ok:true, why:"This pulled its overall rate down: 263 of its 350 patients had large stones, against 80 of 350 keyhole patients. Stone size affected both which treatment was chosen and the chance of success: a confounder."},
     {t:"The study made an arithmetic mistake when adding up the results", why:"The figures are consistent: 81 + 192 = 273 of 350 and 234 + 55 = 289 of 350. This is Simpson’s paradox, not an error."},
     {t:"Keyhole surgery was better for every type of stone", why:"Within each stone size, open surgery had the higher success rate."},
     {t:"The two groups had different numbers of patients", why:"Both groups had 350 patients. The issue is how each group’s patients were split between small and large stones."}
   ]},
   {id:"t3u1-q24", lesson:"t3u1-l8", level:3, q:"A school’s average exam score rose this year. Ana learns that the school encouraged students expected to do badly not to take the exam. What is the best conclusion?", options:[
     {t:"The rise may be a composition effect: a different group took the exam", ok:true, why:"The average can rise without anyone doing better: removing lower scorers raises the mean on its own. To judge teaching, you’d compare students like-for-like, or include everyone who would normally have taken it."},
     {t:"The teaching must have improved, because the school’s average score rose", why:"The average rose, but the group being averaged changed. That alone can explain the rise."},
     {t:"The average must have been calculated wrongly", why:"The arithmetic may be fine. The problem is which students were included."},
     {t:"Averages are meaningless and should never be used for schools", why:"Averages are useful when the groups compared are similar. Here, they aren’t."}
   ]},
   {id:"t3u1-q55", lesson:"t3u1-l8", level:2, q:"Town A has 10,000 people and an unemployment rate of 4%. Town B has 40,000 people and a rate of 9%. What is the rate for both towns together?", options:[
     {t:"8%", ok:true, why:"Rebuild the counts: 400 + 3,600 = 4,000 unemployed out of 50,000 people, and 4,000 ÷ 50,000 = 8%. Town B is four times bigger, so it pulls the figure toward 9%."},
     {t:"6.5%", why:"6.5% is the plain average of 4% and 9%. That treats both towns as the same size."},
     {t:"13%", why:"Rates from different groups can’t be added. Add the counts and divide by all the people."},
     {t:"9%", why:"9% is Town B alone. Town A’s lower rate still counts, for 10,000 of the 50,000 people."}
   ]},
   {id:"t3u1-q56", lesson:"t3u1-l8", level:1, q:"In Simpson’s paradox, what is the confounder?", options:[
     {t:"A third factor that affects both which group a case is in and the outcome", ok:true, why:"In the kidney stone study, stone size affected both which surgery patients got and how likely success was."},
     {t:"An arithmetic mistake in the combined figures", why:"Simpson’s paradox happens with correct arithmetic. The reversal comes from a hidden third factor."},
     {t:"The group with the most cases", why:"Group size matters, but the confounder is a factor linked to both the grouping and the outcome."},
     {t:"The overall average of all the groups", why:"The overall figure is where the paradox shows up. The confounder is what causes it."}
   ]},
   {id:"t3u1-q57", lesson:"t3u1-l8", level:3, q:"A hospital’s average patient age falls from 60 to 52 in one year. Lan wonders whether the local population got younger. What should she check first?", options:[
     {t:"Whether the mix of patients changed, for example a new children’s ward opened", ok:true, why:"An average can move because the group changed: a composition effect. A new group of young patients lowers the mean without anyone getting younger."},
     {t:"Whether the average was calculated with the right formula", why:"The arithmetic may be fine. The bigger question is whether the same kinds of patients are being averaged."},
     {t:"Nothing: the average fell, so the patients are younger people from the same population", why:"The patients may be younger, but because a different group is now counted, not because the population changed."},
     {t:"Whether the median also fell to 52", why:"The median can shift with a changing group too. The first question is whether the group itself changed."}
   ]},
   /* ---- Lesson 7 · Tests and false alarms ---- */
   {id:"t3u1-q28", lesson:"t3u1-l4", level:1, q:"What is a false positive?", options:[
     {t:"A test says “yes”, but the true answer is “no”", ok:true, why:"A false alarm: for example, a healthy person whose test says they have a condition."},
     {t:"A test says “no”, but the true answer is “yes”", why:"That’s a false negative, a miss."},
     {t:"A test result that is good news", why:"“Positive” here means the test detected something, not that the news is good."},
     {t:"A positive result that a second test has confirmed", why:"A second test is a way to sort out false positives. A false positive is a positive result that is wrong."}
   ]},
   {id:"t3u1-q29", lesson:"t3u1-l4", level:2, q:"10,000 people are tested. 2% have a condition. The test catches 80% of cases and wrongly flags 10% of people without it. How many **false positives** are there?", options:[
     {t:"980", ok:true, why:"9,800 people don’t have the condition, and 10% of 9,800 = 980. (There are also 160 true positives, so only 160 of 1,140 positives, about 14%, are real.)"},
     {t:"1,000", why:"That’s 10% of all 10,000. False positives can only come from the 9,800 who don’t have the condition."},
     {t:"160", why:"160 is the number of true positives (80% of 200)."},
     {t:"40", why:"40 is the number of false negatives: the 20% of the 200 cases that the test misses."}
   ]},
   {id:"t3u1-q30", lesson:"t3u1-l4", level:1, q:"A test’s sensitivity is 90%. What does that mean?", options:[
     {t:"Of people who have the condition, 90% test positive", ok:true, why:"Sensitivity is about people who really have it: the share the test catches."},
     {t:"Of people who test positive, 90% have the condition", why:"That’s the positive predictive value, which depends on the base rate as well as the test."},
     {t:"Of people without the condition, 90% test negative", why:"That’s specificity."},
     {t:"The test is right 90% of the time for everyone", why:"Sensitivity describes only people with the condition. Accuracy for others is a separate figure."}
   ]},
   {id:"t3u1-q36", lesson:"t3u1-l4", level:1, q:"Which of these is a natural frequency?", options:[
     {t:"“15 in every 1,000 people”", ok:true, why:"A count out of a round number of people: easy to picture and to combine with other counts."},
     {t:"“A probability of 0.015”", why:"Same value, but as a probability. Natural frequencies are counts of people."},
     {t:"“1.5%”", why:"A percentage. Natural frequencies are counts out of a round number."},
     {t:"“A risk ratio of 1.5”", why:"A ratio compares two risks; it isn’t a count of people."}
   ]},
   {id:"t3u1-q58", lesson:"t3u1-l4", level:1, q:"A test’s specificity is 97%. What is its false positive rate?", options:[
     {t:"3%", ok:true, why:"Specificity is the share of people without the condition who are correctly cleared. The rest get a false alarm: 100% − 97% = 3%."},
     {t:"97%", why:"97% is the specificity itself: the share correctly cleared. The false positive rate is the rest: 3%."},
     {t:"0.97%", why:"Take 97% away from 100%, not from 1%: the false positive rate is 3%."},
     {t:"It can’t be known without the base rate", why:"The false positive rate comes from the specificity alone. The base rate is needed for a different question: how many positives are right."}
   ]},
   {id:"t3u1-q59", lesson:"t3u1-l4", level:2, q:"Out of 5,000 people, 100 have a condition. A test catches 80 of them and gives false alarms to 245 of the others. What share of the positive results are right?", options:[
     {t:"About 25%: 80 of 325 positives", ok:true, why:"All positives: 80 + 245 = 325. Real ones: 80. 80 ÷ 325 ≈ 0.246, so about 25%."},
     {t:"80%", why:"80% is the sensitivity (80 of the 100 people with the condition). The question asks what share of **positives** are right: 80 ÷ 325."},
     {t:"About 2%", why:"2% is the base rate (100 of 5,000). Among the positives, the share is much higher: 80 ÷ 325 ≈ 25%."},
     {t:"About 5%", why:"That is 245 ÷ 5,000, the false alarms as a share of everyone. Divide the true positives by all positives instead."}
   ]},
   /* ---- Lesson 8 · The base rate ---- */
   {id:"t3u1-q31", lesson:"t3u1-l10", level:2, q:"The same test is used in two groups: one where a condition is rare and one where it is common. In which group is a positive result more likely to be correct?", options:[
     {t:"The group where the condition is common", ok:true, why:"With more real cases, true positives make up a larger share of all positives. With a 20% base rate the lesson’s test is right about 82% of the time; at 1%, about 15%."},
     {t:"The group where it is rare", why:"When it’s rare, false alarms from the large healthy group outnumber true positives."},
     {t:"It’s the same in both, because the test is the same", why:"Sensitivity and specificity are the same, but the meaning of a positive depends on the base rate."},
     {t:"It can’t be known without testing everyone twice", why:"A natural-frequency calculation with the base rate gives the answer."}
   ]},
   {id:"t3u1-q32", lesson:"t3u1-l10", level:3, q:"Oluwaseun, who has no symptoms, gets a positive result from a screening test described as “95% accurate” for a condition that is rare in people like him. What is the most sensible interpretation?", options:[
     {t:"It needs a follow-up test: it could well be a false alarm", ok:true, why:"With a rare condition, many positives are false alarms, whatever the accuracy figure. When the base rate is low, false positives from the large healthy group can outnumber true positives. That’s why positive screening results lead to diagnostic tests."},
     {t:"There is a 95% chance he has the condition, since the test is 95% accurate", why:"That confuses the test’s accuracy with the chance a positive is right. The base rate matters."},
     {t:"The result is meaningless and can be ignored", why:"A positive does raise the chance he has it. It just doesn’t settle it."},
     {t:"There is only a 5% chance he has the condition, the test’s error rate", why:"5% is the error rate, not the chance he has it. You need the base rate to work that out."}
   ]},
   {id:"t3u1-q33", lesson:"t3u1-l10", level:3, q:"A face-recognition camera wrongly matches a random innocent face to a wanted person’s photo 1 time in 10,000. It scans 500,000 faces at a festival. If a match were the only evidence, roughly how many innocent people would it match?", options:[
     {t:"About 50", ok:true, why:"500,000 ÷ 10,000 = 50. So a person it matches is one of about 50 innocent matches (plus the wanted person, if they were there), which is why a match alone proves nothing."},
     {t:"About 1", why:"That assumes the 1 in 10,000 applies to the whole case. It applies to each innocent person, and there are 500,000 of them."},
     {t:"None, because the chance is so small", why:"A small chance repeated across many people adds up."},
     {t:"About 10,000", why:"10,000 is the size of the odds, not the number of matches. Divide the population by 10,000."}
   ]},
   {id:"t3u1-q34", lesson:"t3u1-l10", level:3, q:"A college runs 4,000 honestly written assignments through a copying checker that wrongly flags 0.25% of honest work. How many false accusations should staff expect, and what follows?", options:[
     {t:"About 10, so a flag should prompt a conversation and other evidence, not a penalty on its own", ok:true, why:"0.25% of 4,000 = 4,000 × 0.0025 = 10. Even a checker that is usually right produces false flags when it checks many assignments."},
     {t:"None, because 0.25% is so small", why:"A small rate times a large number gives real people: about 10 here."},
     {t:"About 100", why:"0.25% of 4,000 is 10. 100 would be 2.5%."},
     {t:"It can’t be estimated without knowing how many assignments were copied", why:"For **honest** essays, the false positive rate alone gives the number of false flags. You’d need the share of copied work only to work out what share of all flags are false."}
   ]},
   {id:"t3u1-q35", lesson:"t3u1-l10", level:2, q:"A report says most car crashes happen within 10 km of home. Someone concludes that long trips are safer. What’s wrong with this?", options:[
     {t:"Most driving happens near home, so most crashes would too", ok:true, why:"That would be true even if every kilometer were equally risky. The base rate of driving near home is high. To compare safety, you need crashes per kilometer (or per hour) driven in each setting."},
     {t:"Nothing: if most crashes are near home, home is more dangerous", why:"That ignores how much driving happens near home. Raw counts follow exposure."},
     {t:"The report must be wrong, because crashes are random", why:"The report may be accurate. The problem is the conclusion drawn from it."},
     {t:"Long trips involve faster roads, so the report is irrelevant", why:"Road type may matter, but the main flaw is ignoring exposure: how much driving happens where."}
   ]},
   {id:"t3u1-q60", lesson:"t3u1-l10", level:2, q:"In Lan’s inbox, 60% of emails are spam. In Kenji’s, 1% are. They use the same spam filter. Whose filter warnings are more likely to be right?", options:[
     {t:"Lan’s, because spam is common in her inbox", ok:true, why:"With a high base rate, true flags far outnumber false alarms. In Kenji’s inbox there are so few spam emails that false alarms make up a bigger share of the flags."},
     {t:"Kenji’s, because his inbox is cleaner", why:"A clean inbox means few spam emails to catch, so false alarms on real emails make up a bigger share of the warnings."},
     {t:"Both the same, because it is the same filter", why:"Sensitivity and false positive rate are the same, but the share of right warnings depends on the base rate."},
     {t:"Neither: spam filters are never right", why:"Filters are often right. How often a warning is right depends on how common spam is."}
   ]},
   /* ---- Lesson 9 · Big numbers and real money ---- */
   {id:"t3u1-q37", lesson:"t3u1-l5", level:1, q:"In English today, a billion is…", options:[
     {t:"A thousand million (10⁹)", ok:true, why:"1,000,000,000. A trillion is a thousand billion (10¹²)."},
     {t:"A million million (10¹²)", why:"That’s an English trillion, and the meaning of Spanish billón or German Billion."},
     {t:"A hundred million (10⁸)", why:"Too small by a factor of ten."},
     {t:"Ten million (10⁷)", why:"Too small by a factor of a hundred."}
   ]},
   {id:"t3u1-q38", lesson:"t3u1-l5", level:2, q:"A country of 40 million people announces a 2 billion program for one year. How much is that per person?", options:[
     {t:"50", ok:true, why:"2,000,000,000 ÷ 40,000,000 = 50 per person for the year."},
     {t:"5", why:"Check the zeros: 2 billion has nine zeros, 40 million has seven. (2 × 10⁹) ÷ (4 × 10⁷) = 50."},
     {t:"500", why:"Too large by ten times. 2,000,000,000 ÷ 40,000,000 = 50."},
     {t:"50,000", why:"That would need 2 trillion. 2 billion ÷ 40 million is 50."}
   ]},
   {id:"t3u1-q39", lesson:"t3u1-l5", level:2, q:"A price index was 120 in one year and 150 now. What is 1,000 from that year worth in today’s money?", options:[
     {t:"1,250", ok:true, why:"1,000 × 150 ÷ 120 = 1,250. Prices rose by a quarter, so you need 1,250 today to buy what 1,000 bought then."},
     {t:"800", why:"That divides by the new index and multiplies by the old one (1,000 × 120 ÷ 150), which converts in the wrong direction."},
     {t:"1,030", why:"Adding the 30-point difference treats index points as money. Use the ratio 150 ÷ 120."},
     {t:"1,500", why:"That multiplies by 1.5 (150 ÷ 100), assuming the old index was 100. It was 120."}
   ]},
   {id:"t3u1-q40", lesson:"t3u1-l5", level:1, q:"What is the difference between a nominal and a real amount of money?", options:[
     {t:"Nominal is the amount at the time; real is adjusted for inflation", ok:true, why:"Adjusting lets you compare different years. Real amounts are expressed in the money of one chosen year, using a price index."},
     {t:"Nominal is cash in your hand; real is money held in a bank account", why:"Both terms can apply to any money. The difference is inflation adjustment."},
     {t:"Nominal is an estimated amount; real is an exact count of money", why:"Both can be exact or estimated. Real means inflation-adjusted."},
     {t:"Real is the amount after tax", why:"After-tax amounts are “net”. Real means adjusted for price changes."}
   ]},
   {id:"t3u1-q44", lesson:"t3u1-l5", level:3, q:"Sione earned 25,000 when a price index was 80. Now he earns 35,000 and the index is 120. How has his pay changed in real terms?", options:[
     {t:"It fell: 25,000 then is worth 37,500 in today’s money, so 35,000 buys about 6.7% less", ok:true, why:"25,000 × 120 ÷ 80 = 37,500. (35,000 − 37,500) ÷ 37,500 ≈ −6.7%. A 40% nominal rise didn’t keep up with 50% inflation."},
     {t:"It rose by 40%", why:"That’s the nominal rise (10,000 ÷ 25,000). Prices rose 50% (120 ÷ 80), so in real terms his pay fell."},
     {t:"It rose by 10,000", why:"That’s the nominal difference. Adjusting for inflation shows a real fall."},
     {t:"It stayed the same in real terms", why:"His pay would need to be 37,500 to keep the same buying power."}
   ]},
   {id:"t3u1-q45", lesson:"t3u1-l5", level:2, q:"A German report says a project costs “3 Milliarden Euro”. How should it be translated into English?", options:[
     {t:"3 billion euros", ok:true, why:"German Milliarde means 10⁹, an English billion."},
     {t:"3 million euros", why:"Milliarde is a thousand million, not a million (Million in German)."},
     {t:"3 trillion euros", why:"That would be German Billionen (10¹²)."},
     {t:"300 million euros", why:"No reading of Milliarde gives this; it’s 10⁹."}
   ]},
   /* ---- Lesson 10 · How sure, who is missing ---- */
   {id:"t3u1-q41", lesson:"t3u1-l9", level:3, q:"Kenji sees a headline: “Support for the plan jumps from 38% to 40%.” Each poll had a margin of error of about ±3 points. What is the fairest summary?", options:[
     {t:"Support may be unchanged: 2 points is within the margin of error", ok:true, why:"Each poll could be about 3 points off by chance alone, and the uncertainty of a change between two polls is even larger. A 2-point change can easily be noise."},
     {t:"Support has definitely risen by 2 points", why:"The change is smaller than either poll’s margin of error, so chance can explain it."},
     {t:"Support has risen by 5%", why:"2 ÷ 38 ≈ 5% relative, but the bigger point is that the change may not be real at all."},
     {t:"The polls are useless, because their margin of error is bigger than the change", why:"They give useful ranges. They just can’t detect a change this small."}
   ]},
   {id:"t3u1-q42", lesson:"t3u1-l9", level:2, q:"The US monthly jobs estimate has a 90% confidence interval of about ±120,000 for the monthly change. One month it reports a rise of 300,000. What can you say?", options:[
     {t:"Jobs very likely rose: the interval, 180,000 to 420,000, is entirely above zero", ok:true, why:"300,000 − 120,000 = 180,000 and 300,000 + 120,000 = 420,000. The exact size is uncertain and may be revised, but a rise is clear."},
     {t:"Exactly 300,000 jobs were added", why:"300,000 is the central estimate; the true change could be anywhere in a wide range, and it will be revised."},
     {t:"Nothing, because all survey estimates are unreliable", why:"A change this large is well outside the uncertainty. The survey can’t pin the exact number, but it can show the direction."},
     {t:"Jobs could have fallen", why:"The whole interval is above zero, so the data don’t fit a fall."}
   ]},
   {id:"t3u1-q43", lesson:"t3u1-l9", level:3, q:"Tomás reads: “90% of the restaurants on this street have been open more than ten years, so restaurants here rarely fail.” What’s the flaw?", options:[
     {t:"Survivorship bias: failed restaurants aren’t there to be counted", ok:true, why:"Only survivors are visible. To know the failure rate, you’d count all restaurants that opened there, including those that closed."},
     {t:"90% is too high to be believable", why:"The figure may be accurate. The problem is what it’s used to conclude."},
     {t:"Ten years is too short a period", why:"Any period has the same problem: failed restaurants are missing from the count."},
     {t:"There is no flaw; long-lasting restaurants show the street is a safe bet", why:"The street could see many openings fail within a year; those wouldn’t be in today’s count."}
   ]},
   {id:"t3u1-q61", lesson:"t3u1-l9", level:1, q:"A poll has a margin of error of ±3 points. What does that margin cover?", options:[
     {t:"Only chance in which people happened to be picked for the sample", ok:true, why:"It measures sampling chance. It doesn’t cover refusals, badly worded questions or people who were never on the list."},
     {t:"Every possible kind of error in the poll", why:"Errors from refusals, wording or missing groups are not included, and they can be bigger."},
     {t:"People who refused to answer", why:"Refusals are a separate problem that the margin of error doesn’t include."},
     {t:"How much opinion will change before the vote", why:"The margin describes the poll at the time it was taken, not future changes."}
   ]},
   {id:"t3u1-q62", lesson:"t3u1-l9", level:3, q:"A council says: “Litter fines up 50% since last year!” Over the last five years the fines were 200, 180, 120, 100 and 150. What is the fairest comment?", options:[
     {t:"It rose from the lowest year; fines are still below where they were in the first year", ok:true, why:"From 100 to 150 is a 50% rise, but 150 is below the 200 of the first year. Comparing with the lowest year makes the rise look bigger."},
     {t:"The claim is false, because 150 − 100 is 50, not 50%", why:"(150 − 100) ÷ 100 = 0.5, so “up 50%” is correct arithmetic. The problem is the choice of starting year."},
     {t:"Fines are clearly rising fast", why:"One rise from an unusually low year doesn’t make a trend. Over five years, fines fell."},
     {t:"Nothing can be said without the population", why:"A population would help, but the series already shows the claim leaves out the longer picture."}
   ]},
   {id:"t3u1-q63", lesson:"t3u1-l9", level:3, q:"A course website shows reviews only from students who finished the course. 9 of its 10 reviews give 5 stars. What should Fatima ask before she signs up?", options:[
     {t:"How many students started the course and didn’t finish", ok:true, why:"Only the students who finished are in the reviews. If many people dropped out, the 5-star reviews describe the survivors, not a typical new student."},
     {t:"Whether 9 of 10 is a good score", why:"9 of 10 sounds good, but it describes only the survivors. The missing group is the students who quit."},
     {t:"Whether the reviews are written in good English", why:"How the reviews are written doesn’t tell her who is missing from them."},
     {t:"Nothing: reviews from real students can be trusted", why:"They may be honest, but they come only from people who finished. That is survivorship bias."}
   ]},
  ]
});

/* Track 3 · Unit 6 · Chance and distributions (redone Dec 2026: 13 lessons) */
ICA.addUnit({
  id:"t3u11",
  track:"t3",
  n:6,
  title:"Chance and distributions",
  icon:"🎯",
  apps:{ms:"Excel", google:"Google Sheets", libre:"LibreOffice Calc", apple:"Numbers"},
  blurb:"Put numbers on uncertainty. Learn what a probability means, simulate chance in a spreadsheet and in R, combine chances with two-way tables and trees, and work out what to expect on average from a bet or a policy. Then use the binomial and normal distributions to judge claims and find areas. Thirteen lessons; almost everything works on a phone. This is the groundwork for confidence intervals and tests in Unit 7.",
  goals:[
    "Explain probability as a long-run share, count equally likely outcomes, and spot the gambler’s fallacy",
    "Simulate chance with RAND and RANDBETWEEN, and write short R programs with <-, c(), sample() and mean()",
    "Use the complement, addition and multiplication rules with two-way tables and trees, and check independence",
    "Calculate the expected value and SD of a random variable, and the SD of a total of many repeats",
    "Find binomial probabilities with BINOM.DIST, dbinom and pbinom, and use them to judge a claim",
    "Find normal areas and percentiles with NORM.DIST, NORM.INV, pnorm and qnorm, and explain why counts and averages look normal"
  ],
  read:[
    {
      book:"ostat",
      where:"Chapter 3 “Probability Topics”, Chapter 4 “Discrete Random Variables” (Sections 4.1–4.3), Chapter 5 “Continuous Random Variables” (Section 5.1) and Chapter 6 “The Normal Distribution”",
      note:"Each lesson below points to the exact sections."
    },
    {
      book:"openintro",
      where:"Chapter 3 “Probability” (Sections 3.1, 3.2, 3.4 and 3.5) and Chapter 4 “Distributions of random variables” (Sections 4.1 and 4.3)",
      note:"A second telling with more formulas and real data sets."
    }
  ],
  lessons:[
    {
      id:"t3u11-l1",
      title:"What a probability means",
      minutes:90,
      hook:{
        q:"Two fair coins are flipped. What is the chance of **one head and one tail**?",
        options:["1/4", "1/3", "1/2", "2/3"],
        answer:2,
        reveal:"**1/2.** Many people say 1/3, because they list three results: two heads, two tails, or one of each. But those three are not equally likely. List the coins one at a time: HH, HT, TH, TT. These four are equally likely, and two of them (HT and TH) give one of each: 2 of 4, or 1/2. This lesson shows how to count chances carefully, and where other probabilities come from."
      },
      goals:[
        "Write a probability as a fraction, a decimal, a percentage and “1 in …”",
        "Find a probability by counting equally likely outcomes, listing them one coin or die at a time",
        "Explain a probability as a long-run share of cases, and name three places probabilities come from",
        "Turn betting odds into a probability"
      ],
      read:[
        {book:"ostat", where:"Chapter 3, Section 3.1 “Terminology”", note:"Sample space, events, equally likely outcomes and relative frequency."},
        {book:"openintro", where:"Chapter 3, Section 3.1 “Defining probability” (3.1.1 “Introductory examples” and 3.1.2 “Probability”)"}
      ],
      learn:[
        {
          h:"Putting a number on chance",
          body:[
            {lead:"Chance is part of all data: who happened to be asked, how a measurement wobbled, whether a parcel arrived late. Probability is the language for it."},
            "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. The practice is four **Your turn** tasks, the Try questions, the check questions and two short Apply tasks. Everything **works on a phone**. You need your phone’s calculator and the Formula Lab in this app.",
            "A [[probability]] is a number from 0 to 1 that says how likely something is. 0 means it can’t happen. 1 means it is certain. 0.5 is an even chance, like a coin landing heads.",
            {
              fig:"<svg viewBox=\"0 0 340 284\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">The probability scale</text><path class=\"d-ink\" d=\"M70 236 L70 40\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"70\" cy=\"40\" r=\"5\" stroke-width=\"2\"/><text x=\"56\" y=\"44\" text-anchor=\"end\">1</text><text x=\"88\" y=\"39\">A die shows a number</text><text class=\"s\" x=\"88\" y=\"54\">from 1 to 6: certain</text><circle class=\"d-lup\" cx=\"70\" cy=\"72.7\" r=\"5\" stroke-width=\"2\"/><text x=\"56\" y=\"76.7\" text-anchor=\"end\">0.83</text><text x=\"88\" y=\"71.7\">A die does not show 6</text><text class=\"s\" x=\"88\" y=\"86.7\">5 chances in 6</text><circle class=\"d-lup\" cx=\"70\" cy=\"138\" r=\"5\" stroke-width=\"2\"/><text x=\"56\" y=\"142\" text-anchor=\"end\">0.5</text><text x=\"88\" y=\"137\">A fair coin lands heads</text><text class=\"s\" x=\"88\" y=\"152\">1 chance in 2</text><circle class=\"d-lup\" cx=\"70\" cy=\"203.3\" r=\"5\" stroke-width=\"2\"/><text x=\"56\" y=\"207.3\" text-anchor=\"end\">0.17</text><text x=\"88\" y=\"202.3\">A die shows 6</text><text class=\"s\" x=\"88\" y=\"217.3\">1 chance in 6</text><circle class=\"d-lup\" cx=\"70\" cy=\"236\" r=\"5\" stroke-width=\"2\"/><text x=\"56\" y=\"240\" text-anchor=\"end\">0</text><text x=\"88\" y=\"235\">A die shows 7</text><text class=\"s\" x=\"88\" y=\"250\">impossible</text><text class=\"s\" x=\"170\" y=\"276\" text-anchor=\"middle\">Probabilities run from 0 to 1 (0% to 100%)</text></svg>",
              alt:"A vertical scale from 0 at the bottom to 1 at the top. At 1: a die shows a number from 1 to 6, certain. At 0.83: a die does not show 6, 5 chances in 6. At 0.5: a fair coin lands heads, 1 chance in 2. At 0.17: a die shows 6, 1 chance in 6. At 0: a die shows 7, impossible.",
              cap:"Every probability is somewhere between impossible (0) and certain (1)."
            },
            "The same probability can be written in four ways. To go from a fraction to a decimal, divide the top by the bottom. To get a percentage, multiply the decimal by 100.",
            {
              table:[
                ["Fraction", "Decimal", "Percent", "In words"],
                ["1/2", "0.5", "50%", "1 in 2"],
                ["1/4", "0.25", "25%", "1 in 4"],
                ["1/6", "0.167", "16.7%", "1 in 6"],
                ["1/20", "0.05", "5%", "1 in 20"]
              ]
            },
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "Use your phone’s calculator. Write each answer down, then compare with the answers on the next card.",
            {
              ex:"a) Write 3/8 as a decimal and as a percentage.\nb) Write 0.04 as a percentage and as “1 in …”.\nc) Write 1 in 50 as a decimal.\nd) Which is more likely: 0.3 or 1 in 4?",
              label:"Your turn 1",
              mono:true
            }
          ]
        },
        {
          h:"Outcomes, events and counting",
          body:[
            {h:"Answers to Your turn 1"},
            {
              table:[
                ["Question", "Working", "Answer"],
                ["a) 3/8", "3 ÷ 8 = 0.375, then × 100", "0.375 and 37.5%"],
                ["b) 0.04", "0.04 × 100 = 4; and 1 ÷ 0.04 = 25", "4%, or 1 in 25"],
                ["c) 1 in 50", "1 ÷ 50", "0.02"],
                ["d) 0.3 or 1 in 4", "1 in 4 = 0.25, which is less than 0.3", "0.3 is more likely"]
              ]
            },
            "A few words make the rest of the unit easier. A chance process, such as rolling a die, has **outcomes**: one roll might give a 4. The list of all possible outcomes is the [[sample-space|sample space]]: 1, 2, 3, 4, 5, 6. An [[chance-event|event]] is any set of outcomes you care about, such as “an even number” (2, 4 or 6).",
            "When every outcome is **equally likely**, a probability is a count. Divide the number of outcomes in the event by the number of all possible outcomes:",
            {
              ex:"P(event) = outcomes in the event\n           ÷ all possible outcomes\n\nA fair die shows an even number:\n  3 ÷ 6 = 0.5\nA fair die shows 5 or more:\n  2 ÷ 6 = 0.33\nYou hold 5 of 500 raffle tickets;\none is drawn at random:\n  5 ÷ 500 = 0.01",
              label:"Worked example",
              mono:true
            },
            "“P(…)” is short for “the probability of …”. So P(even) means “the probability of an even number”. You will see this in every textbook.",
            {h:"Your turn 2 · works on a phone · about 5 minutes"},
            "A box holds 12 raffle tickets numbered 1 to 12. One ticket is drawn at random, so all 12 are equally likely. Write each answer as a fraction and as a decimal, then compare with the answers on the next card.",
            {ex:"a) P(the number is even)\nb) P(the number is 10 or more)\nc) P(the number can be divided by 3)\nd) P(the number is 13)", label:"Your turn 2", mono:true}
          ]
        },
        {
          h:"Listing outcomes carefully",
          body:[
            {h:"Answers to Your turn 2"},
            {
              table:[
                ["Event", "Outcomes", "Answer"],
                ["a) Even", "2, 4, 6, 8, 10, 12", "6/12 = 0.5"],
                ["b) 10 or more", "10, 11, 12", "3/12 = 0.25"],
                ["c) Divides by 3", "3, 6, 9, 12", "4/12 = 0.333"],
                ["d) 13", "none", "0/12 = 0: impossible"]
              ]
            },
            "The counting rule only works if the outcomes you count really are equally likely. This is the most common trap in probability.",
            "Flip two fair coins. A tempting answer lists three results (two heads, two tails, one of each) and says each has a chance of 1 in 3. But those three are not equally likely. List the outcomes coin by coin instead: **HH, HT, TH, TT**. These four are equally likely. Two of them (HT and TH) give one of each, so the probability is 2 ÷ 4 = **1/2**.",
            "The same care matters with two dice. There are 6 × 6 = 36 equally likely pairs, such as (1, 6) and (6, 1). But the totals 2 to 12 are not equally likely:",
            {
              ex:"Total: 2 3 4 5 6 7 8 9 10 11 12\nWays:  1 2 3 4 5 6 5 4  3  2  1\n(36 ways in all)\n\nP(total 7)  = 6 ÷ 36 = 1/6 ≈ 0.167\nP(total 12) = 1 ÷ 36 ≈ 0.028",
              label:"Two dice",
              mono:true
            },
            "A total of 7 can happen six ways: 1+6, 2+5, 3+4, 4+3, 5+2 and 6+1. A total of 12 can happen only one way: 6+6. A list like this, with every possible value and its probability, is a [[probability-distribution|probability distribution]]. Its probabilities always add up to 1. Lesson 6 builds on it.",
            {key:"Before you count, make sure each outcome you count is equally likely. List outcomes one coin, one die or one person at a time."},
            {h:"Your turn 3 · works on a phone · about 12 minutes"},
            "This task uses the **Formula Lab practice sheet**. Read the steps first: the link to the sheet is under them. In the sheet, tap a cell, type in the bar under the grid, then tap **Enter**. In this task you build the two-dice table and let the sheet do the dividing. Use your browser’s Back button to return here.",
            {
              ol:[
                "In A1 type `Total`, in B1 type `Ways` and in C1 type `P`.",
                "In A2 to A12 type the totals 2 to 12, one per cell. In B2 to B12 type the ways: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1.",
                "In C2 type `=B2/36` and tap **Enter**. Tap C2 again, type 10 in the **rows** box next to **Copy down ↓**, then tap **Copy down ↓** once. The formula is copied into the 10 cells below, and the cell address changes with each row: C3 gets `=B3/36`, C4 gets `=B4/36`.",
                "Tap **+ Row** once to add row 13. In A13 type `Sum`. In B13 type `=SUM(B2:B12)` and in C13 type `=SUM(C2:C12)`."
              ]
            },
            {lab:"practice", t:"Your turn 3: the two-dice table (practice sheet)"},
            {
              ex:"C2  (total 2):  0.02777777778\nC7  (total 7):  0.1666666667\nC12 (total 12): 0.02777777778\nB13: 36\nC13: 1",
              label:"Expected result (the sheet shows up to 10 digits)",
              mono:true
            },
            "If B13 is not 36, one of the ways is mistyped. C13 shows 1, because the probabilities of all possible totals add up to 1. You use this idea again in Lesson 6."
          ]
        },
        {
          h:"Probability as a long-run share",
          body:[
            "Most real probabilities don’t come from equally likely outcomes. Nobody can list equally likely outcomes for “this parcel arrives late”. Instead, you look at what happened many times before.",
            "If 6% of a delivery firm’s parcels arrived late last year, then 0.06 is a sensible estimate of the chance that a similar parcel arrives late. That 6% is a [[relative-frequency|relative frequency]]: a count divided by the number of cases. OpenStax puts the idea in one sentence: “The probability of any outcome is the long-term relative frequency of that outcome.”",
            {
              table:[
                ["Where it comes from", "How you get it", "Example"],
                ["Equally likely outcomes", "Count outcomes", "A fair die; a name drawn at random from a list"],
                ["Long-run frequency in data", "Count past cases", "The share of flights that left on time last year"],
                ["Judgment or a model", "Weigh the evidence", "A forecaster’s “70% chance of rain”"]
              ]
            },
            "Judgments can still be checked against counts. A forecaster is **well calibrated** if, on all the days they say 70%, it rains on about 70% of them. One dry day after a 70% forecast doesn’t prove the forecast wrong. A 70% chance means it stays dry on about 3 days in 10.",
            {
              tip:"When someone gives you a probability, ask where it came from: counting, past data, or judgment. Each can be good or bad, but they deserve different questions."
            },
            {h:"Your turn 4 · works on a phone · about 10 minutes"},
            "A weather app said “70% chance of rain” on ten days. Here is what happened. In the Formula Lab practice sheet, tap **Clear the sheet** (tap it twice to confirm), then type the results in column A.",
            {ex:"A1: Rain?\nA2 to A11: yes, no, yes, yes, no,\n           yes, no, yes, yes, no", label:"Type this", mono:true},
            "In B1 type `=COUNTIF(A2:A11,\"yes\")` (the quote key is in the key row under the grid). It counts the cells that say yes. In B2 type `=B1/10`: the share of those days with rain.",
            {ex:"B1: 6\nB2: 0.6", label:"Expected result", mono:true},
            "It rained on 6 of the 10 days, 60%, against the promised 70%. Ten days is too few to judge: 6 in 10 is quite normal for a true 70% chance. A fair check needs many more days with the same forecast, which is exactly how forecasters are tested."
          ]
        },
        {
          h:"Odds are not probabilities",
          body:[
            "Betting sites and some news reports give **odds** instead of probabilities. Odds compare the losing chances with the winning chances. “Odds of 3 to 1 against” means 3 losing chances for every 1 winning chance. That makes 4 chances in all, and 1 of them wins:",
            {
              ex:"Odds of 3 to 1 against\n  chances in all: 3 + 1 = 4\n  probability of winning: 1 ÷ 4 = 0.25\n\nOdds of 9 to 1 against\n  chances in all: 9 + 1 = 10\n  probability of winning: 1 ÷ 10 = 0.1",
              label:"Worked example: odds to a probability",
              mono:true
            },
            "The probability is 1 in 4, not 1 in 3. Dividing by the losing number only is the usual slip. Betting odds are also set so the bookmaker keeps a margin, so they don’t turn exactly into fair probabilities.",
            {h:"Common mistakes"},
            {
              list:[
                "**Counting outcomes that aren’t equally likely.** Two heads, two tails and one of each are not three equal chances. List coin by coin.",
                "**Treating a probability above 1 as possible.** Every probability is between 0 and 1. A result of 1.2 means a slip somewhere.",
                "**Judging a forecast from one day.** A 70% forecast is checked over many 70% days, not one.",
                "**Reading odds as a probability.** 3 to 1 against is 1 in 4."
              ]
            },
            {
              key:"A probability is a number from 0 to 1. Get it by counting equally likely outcomes, by counting past cases, or by judgment, and always ask which one was used."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l1-x2",
          type:"number",
          q:"Two fair dice are rolled. What is the probability that the total is **7**? Give a decimal to three places.",
          answer:0.167,
          tol:0.002,
          unit:"",
          why:"There are 6 × 6 = 36 equally likely pairs. Six of them total 7: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. So P = 6 ÷ 36 = 1/6 ≈ 0.167.",
          wrongs:[
            {
              v:0.091,
              tol:0.002,
              why:"0.091 is 1 ÷ 11, treating the 11 possible totals (2 to 12) as equally likely. They aren’t: 7 can happen six ways and 12 only one way."
            },
            {v:0.028, tol:0.002, why:"0.028 is 1 ÷ 36, the chance of one particular pair. A total of 7 comes from six different pairs."},
            {
              v:0.083,
              tol:0.002,
              why:"0.083 is 3 ÷ 36, counting 1+6, 2+5 and 3+4 but not 6+1, 5+2 and 4+3. With two dice, a 1 then a 6 is a different outcome from a 6 then a 1."
            }
          ],
          hint2:"List the pairs that make 7, counting (1, 6) and (6, 1) separately. How many pairs are there in all?",
          after:2
        },
        {
          id:"t3u11-l1-x9",
          type:"number",
          q:"A library recorded 1,250 loans last month, and 75 of them came back late. Using this relative frequency, estimate the probability that the next loan comes back late. Give a decimal.",
          answer:0.06,
          tol:0.0005,
          unit:"",
          why:"Relative frequency = late loans ÷ all loans = 75 ÷ 1,250 = 0.06. Past data like this is a sensible estimate of the chance for a similar loan.",
          wrongs:[
            {v:6, tol:0.01, why:"6 is the percentage. The question asks for a decimal: 6% = 0.06."},
            {v:16.67, tol:0.05, why:"That is 1,250 ÷ 75, the whole divided by the part. Divide the late loans by all loans: 75 ÷ 1,250."},
            {v:0.0625, tol:0.0005, why:"Check the division: 75 ÷ 1,250 = 0.06."}
          ],
          after:3
        },
        {
          id:"t3u11-l1-x3",
          type:"sort",
          q:"Where does each probability most likely come from?",
          buckets:["Equally likely outcomes", "Long-run frequency in data", "Judgment or a model"],
          items:[
            {t:"The chance a fair die shows 6", b:0, why:"Six equally likely faces, one of which is a 6: 1/6 by counting."},
            {t:"The chance your name is drawn when 5 of 500 tickets are yours", b:0, why:"A random draw makes every ticket equally likely: 5 ÷ 500 = 0.01."},
            {
              t:"A delivery firm’s 6% chance that a parcel is late, from last year’s records",
              b:1,
              why:"It is a relative frequency: late parcels ÷ all parcels in the past."
            },
            {
              t:"The share of patients readmitted within 30 days last year, used to plan next year",
              b:1,
              why:"Again a count from past cases, used as an estimate of the chance."
            },
            {
              t:"A weather service’s “70% chance of rain” tomorrow",
              b:2,
              why:"Forecasts combine models and expert judgment. Their calibration can be checked against frequencies, but each one is a judgment about one day."
            },
            {
              t:"An investor’s view that a new business has a 1 in 5 chance of succeeding",
              b:2,
              why:"Nobody can count equally likely outcomes or repeat this exact business. It is a reasoned judgment."
            }
          ],
          after:3
        },
        {
          id:"t3u11-l1-x1",
          type:"mcq",
          q:"A website says the odds of a particular horse winning are “4 to 1 against”. If those odds were fair, what probability would they mean?",
          options:[
            {t:"0.2 (1 chance in 5)", ok:true, why:"4 to 1 against means 4 losing chances for every 1 winning chance: 5 chances in all, 1 of them a win. 1 ÷ 5 = 0.2."},
            {t:"0.25 (1 chance in 4)", why:"That divides by 4, but 4 counts only the losing chances. Add the 1 winning chance: 1 in 5."},
            {t:"0.8 (4 chances in 5)", why:"That is the chance the horse **loses**. “Against” means the 4 is on the losing side."},
            {t:"4, because odds are already a probability", why:"A probability can’t be above 1. Odds compare losing to winning chances; you must convert them."}
          ],
          after:4
        }
      ],
      apply:{
        intro:"Two short tasks with real chances. Both **work on a phone**.",
        tasks:[
          {
            t:"Roll a die 30 times and compare with 1/6 (works on a phone, about 15 minutes)",
            how:[
              "Roll a real die 30 times. No die? Search for “roll a die” in your phone’s browser: Google shows a die you can tap.",
              "Open the Formula Lab practice sheet and tap **Clear the sheet**. The sheet starts with 12 rows, so add rows first: type your first roll in A1, type 29 in the **rows** box, then tap **Copy down ↓**. The sheet now runs to row 30. Type your other 29 rolls over the copies in A2 to A30.",
              "In B1 type `=COUNTIF(A1:A30,6)`: how many 6s. In B2 type `=B1/30`: the relative frequency of a 6.",
              "Compare B2 with 1/6 ≈ 0.167. With only 30 rolls, anything from about 0.03 to 0.30 is ordinary. Lesson 2 shows why small samples wobble so much."
            ],
            write:"Number of 6s in 30 rolls… Relative frequency… How far from 0.167…"
          },
          {
            t:"Where did this probability come from? (works on a phone, about 10 minutes)",
            how:[
              "Open your weather app and find a “chance of rain” for tomorrow. Or find any probability in a news story or an app.",
              "Write down which of the three sources it most likely comes from: equally likely outcomes, past data, or judgment and models.",
              "Write one sentence on how someone could check it. For a forecast: collect many days with the same forecast and count how often it rained."
            ],
            write:"The probability… Its source… How it could be checked…"
          }
        ],
        proof:"A two-dice table whose probabilities add to 1, your 30 rolls with the share of 6s, and one real probability with its source."
      }
    },
    {
      id:"t3u11-l6",
      title:"Simulating chance and the law of large numbers",
      minutes:100,
      hook:{
        q:"A fair coin is flipped. Which is more likely: getting **70% or more heads in 10 flips**, or getting **70% or more heads in 1,000 flips**?",
        options:["In 10 flips", "In 1,000 flips", "Equally likely: it’s the same coin", "Neither can happen with a fair coin"],
        answer:0,
        reveal:"**In 10 flips, by far.** Seven or more heads in 10 flips happens about 17% of the time. Seven hundred or more heads in 1,000 flips is so unlikely that nobody would ever see it. Small samples wobble a lot; large ones settle close to the true chance. This settling is the **law of large numbers**. In this lesson you watch it happen in a spreadsheet, and see what it does and doesn’t promise."
      },
      goals:[
        "Make random numbers in a spreadsheet with RANDBETWEEN, RAND and IF(RAND()<p,1,0)",
        "Simulate coin flips and watch the share of heads settle",
        "Say what the law of large numbers promises, and what it doesn’t",
        "Recognize the gambler’s fallacy, and say when past results do matter"
      ],
      read:[
        {book:"ostat", where:"Chapter 3, Section 3.1 “Terminology”", note:"The law of large numbers and relative frequency."},
        {book:"openintro", where:"Chapter 3, Section 3.1.2 “Probability”", note:"Includes a die-rolling simulation of the law of large numbers."}
      ],
      learn:[
        {
          h:"Random numbers in a spreadsheet",
          body:[
            {lead:"A computer can flip a thousand coins in a blink. That lets you see what chance does over many repeats."},
            "**Time for this lesson:** about 20 minutes of reading and about 80 minutes of practice. Everything **works on a phone**: the Your turn tasks and the Apply tasks use the Formula Lab practice sheet in this app. One Apply task also has a bigger version for a computer.",
            "A [[chance-simulation|simulation]] uses random numbers to imitate a chance process many times, then counts what happens. Three spreadsheet formulas do most of the work:",
            {
              table:[
                ["Formula", "What it gives", "Use it for"],
                ["`=RANDBETWEEN(0,1)`", "0 or 1, each with chance 1/2", "A coin flip (call 1 “heads”)"],
                ["`=RANDBETWEEN(1,6)`", "A whole number from 1 to 6", "A die roll"],
                ["`=RAND()`", "A decimal from 0 up to (not including) 1", "Any other chance"]
              ]
            },
            "`=IF(RAND()<0.3,1,0)` gives 1 with probability 0.3 and 0 otherwise. It works because RAND() is below 0.3 on 30% of tries. Change 0.3 to any probability you need.",
            "These formulas **recalculate**: they give new numbers every time the sheet changes. That is the point. Each change is a new run of the experiment. The formulas work in Excel, Google Sheets, LibreOffice Calc, Numbers and the Formula Lab.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "Read the steps first, then open the Formula Lab practice sheet with the link under them. Tap **Clear the sheet** before you start (tap it twice if it asks). Use your browser’s Back button to return here.",
            {
              ol:[
                "In A1 type `=RANDBETWEEN(1,6)` and tap **Enter**. You see a whole number from 1 to 6.",
                "In A2 type `=IF(RAND()<0.3,1,0)` and tap **Enter**.",
                "Now tap any empty cell, type `x` and tap **Enter**. The sheet recalculates, so A1 and A2 change. Do this five more times and write down what A2 shows each time."
              ]
            },
            {lab:"practice", t:"Your turn 1: random numbers that change (practice sheet)"},
            {ex:"A1: a whole number from 1 to 6, new each time\nA2: mostly 0, with a 1 about 3 times in 10", label:"Expected result", mono:true},
            "Your exact numbers will differ from anyone else’s: they are random."
          ]
        },
        {
          h:"Watch the share settle",
          body:[
            "One flip tells you little. The interesting part is what happens to the **share** of heads as flips pile up. Here is one run of 1,000 simulated flips. After each flip, the chart shows the share of heads so far:",
            {
              fig:"<svg viewBox=\"0 0 340 252\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Share of heads so far, in one run</text><text x=\"170\" y=\"34\" text-anchor=\"middle\">of 1,000 simulated flips</text><path class=\"d-ink\" d=\"M50 196 L322 196\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M50 196 L50 40\" stroke-width=\"1.5\"/><text class=\"s\" x=\"44\" y=\"200\" text-anchor=\"end\">0%</text><text class=\"s\" x=\"44\" y=\"122\" text-anchor=\"end\">50%</text><text class=\"s\" x=\"44\" y=\"44\" text-anchor=\"end\">100%</text><path class=\"d-soft\" d=\"M50 118 L322 118\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><path class=\"d-ink\" d=\"M50 196 L50 201\" stroke-width=\"1\"/><text class=\"s\" x=\"50\" y=\"215\" text-anchor=\"middle\">1</text><path class=\"d-ink\" d=\"M140.7 196 L140.7 201\" stroke-width=\"1\"/><text class=\"s\" x=\"140.7\" y=\"215\" text-anchor=\"middle\">10</text><path class=\"d-ink\" d=\"M231.3 196 L231.3 201\" stroke-width=\"1\"/><text class=\"s\" x=\"231.3\" y=\"215\" text-anchor=\"middle\">100</text><path class=\"d-ink\" d=\"M322 196 L322 201\" stroke-width=\"1\"/><text class=\"s\" x=\"322\" y=\"215\" text-anchor=\"middle\">1,000</text><path class=\"d-ink\" d=\"M50 40 L77.3 40 L93.3 92 L104.6 118 L113.4 133.6 L120.6 144 L126.6 129.1 L131.9 118 L136.5 109.3 L140.7 118 L144.4 110.9 L147.8 105 L151 112 L153.9 106.9 L156.6 102.4 L159.2 98.5 L161.6 104.2 L163.8 109.3 L165.9 113.9 L168 118 L169.9 114.3 L171.7 110.9 L173.5 107.8 L175.1 111.5 L176.7 108.6 L178.3 106 L179.8 109.3 L181.2 106.9 L182.6 109.9 L183.9 112.8 L185.2 110.4 L186.5 113.1 L187.7 110.9 L188.9 113.4 L190 115.8 L191.1 118 L192.2 115.9 L193.2 118 L194.3 120 L195.3 121.9 L196.2 119.9 L197.2 118 L198.1 116.2 L199 118 L199.9 116.3 L200.8 114.6 L201.6 116.3 L202.4 118 L203.2 119.6 L204 118 L204.8 119.5 L205.6 118 L206.3 119.5 L207.1 118 L207.8 116.6 L208.5 115.2 L209.2 116.6 L209.9 115.3 L210.6 114 L211.2 112.8 L211.9 111.6 L213.8 115.6 L214.4 114.4 L215.6 116.8 L217.3 118 L218.9 116.9 L220.5 118 L222.1 119 L223 120.9 L223.5 119.9 L224.9 120.7 L226.3 123.3 L226.7 122.4 L227.6 120.6 L228.9 121.3 L230.1 120.4 L231.3 119.6 L232.5 118.8 L233.3 118.7 L233.6 118 L234.7 118.7 L235.8 118 L236.1 117.3 L236.8 116 L237.9 116.7 L238.8 114.8 L239.8 115.5 L240.7 114.9 L241.4 116.2 L241.7 115.6 L242.6 117.4 L243.4 116.8 L243.7 116.3 L244.3 117.4 L245.1 116.9 L246 116.4 L246.8 114.8 L247.6 114.4 L248.1 114.4 L248.3 113.9 L249.1 113.5 L249.8 112.2 L250.1 111.7 L250.6 111.8 L251.3 112.4 L252 112.9 L252.7 114.4 L253.4 113.1 L253.8 112.3 L254 111.9 L254.7 113.3 L255.3 113.8 L255.6 114.2 L256 113.4 L256.6 113.9 L257.2 113.6 L257.8 114 L258.4 112.9 L258.8 113 L260.4 114.6 L261.8 116.2 L263.3 116.3 L264.6 116.3 L266 117 L267.3 118.3 L268.5 118.3 L269.7 118.9 L270.9 118.9 L272 118.8 L273.1 119.4 L274.2 117.7 L275.2 119.3 L276.3 120.7 L277.3 120.2 L278.2 121.1 L279.2 121 L280.1 121.8 L281 121.3 L281.9 120.4 L282.7 119.5 L283.6 119.5 L284.4 119.4 L285.2 118.6 L286 119 L286.8 117.8 L287.6 117.1 L288.3 117.8 L289 117.5 L289.8 117.5 L290.5 117.5 L291.2 117.5 L291.8 117.8 L292.5 118.2 L293.2 118.5 L293.8 119.4 L294.5 119.1 L295.1 119.1 L295.7 118.8 L296.3 119 L296.9 118.1 L297.5 118.1 L298.1 118.1 L298.7 117.6 L299.2 117.3 L299.8 117.9 L300.3 117.9 L300.9 117.6 L301.4 117.6 L302 117.1 L302.5 117.1 L303 117.9 L303.5 118.1 L304 118.6 L304.5 119.1 L305 118.6 L305.5 118.6 L305.9 118.4 L306.4 118.3 L306.9 118.3 L307.3 118.3 L307.8 118.8 L308.2 118.3 L308.7 118.1 L309.1 118.3 L309.6 117.9 L310 118.3 L310.4 118.5 L310.8 118.9 L311.2 118.5 L311.7 118.9 L312.1 118.9 L312.5 118.9 L312.9 118.9 L313.3 118.7 L313.7 118.9 L314 118.7 L314.4 118.7 L314.8 118.8 L315.2 118.8 L315.6 119.2 L315.9 119.4 L316.3 118.8 L316.7 118.8 L317 119.2 L317.4 119.1 L317.7 119.3 L318.1 119.5 L318.4 120 L318.8 119.4 L319.1 118.9 L319.4 118.9 L319.8 118.9 L320.1 118.9 L320.4 118.7 L320.8 118.6 L321.1 118.6 L321.4 118.6 L321.7 118.9 L322 118.6\" fill=\"none\" stroke-width=\"2\"/><text class=\"s\" x=\"85.3\" y=\"45\">2 flips: 100%</text><text class=\"s\" x=\"122.6\" y=\"160\">6 flips: 33%</text><text class=\"s\" x=\"322\" y=\"140.6\" text-anchor=\"end\">1,000 flips: 49.6%</text><text class=\"s\" x=\"186\" y=\"236\" text-anchor=\"middle\">number of flips (log scale)</text></svg>",
              alt:"A line chart of the share of heads after each flip, for one simulated run of 1,000 flips. The number of flips is on a log scale from 1 to 1,000. The share starts at 100% after 2 flips and drops to 33% after 6 flips. It swings between about 43% and 63% over the next 50 flips. Then it settles close to a dashed line at 50%, ending at 49.6% after 1,000 flips.",
              cap:"Early on, the share jumps around. As flips pile up, it settles near 50%. (The flips axis is a log scale, so the early wobble is visible.)"
            },
            "Early on, the share jumps around: 100% after 2 flips, 33% after 6. As flips pile up, it settles near 50%. A share like this is a relative frequency (Lesson 1), and it is your simulation’s estimate of the probability.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the practice sheet, tap **Clear the sheet**. You will flip 50 coins.",
            {
              ol:[
                "In A1 type `=RANDBETWEEN(0,1)` and tap **Enter**.",
                "Tap A1 again. Type 49 in the **rows** box next to **Copy down ↓**, then tap **Copy down ↓** once. A2 to A50 now each hold a flip, and the sheet grows to row 50 by itself.",
                "In C1 type `=AVERAGE(A1:A10)`: the share of heads in the first 10 flips. The average of 0s and 1s is the share of 1s.",
                "In C2 type `=AVERAGE(A1:A50)`: the share in all 50 flips.",
                "Make the sheet recalculate five times (type `x` in an empty cell and tap **Enter**). Each time, write down C1 and C2."
              ]
            },
            {ex:"C1: often anywhere from 0.2 to 0.8\nC2: usually between about 0.36 and 0.64", label:"Expected result", mono:true},
            "C1 (10 flips) should jump around much more than C2 (50 flips). That difference is the whole lesson in five numbers."
          ]
        },
        {
          h:"The law of large numbers",
          body:[
            "What you just saw has a name. The [[law-of-large-numbers|law of large numbers]] says this: repeat a chance process more and more times, and the share of times an outcome happens gets closer and closer to its probability. The statistician Karl Pearson once flipped a coin 24,000 times and got 12,012 heads. That is a share of 0.5005 (OpenStax, Section 4.2).",
            "How close is “close”? Here is what happens over many runs of a fair coin:",
            {
              table:[
                ["Flips", "Heads in about 95% of runs", "As a share"],
                ["10", "2 to 8", "20% to 80%"],
                ["100", "40 to 60", "40% to 60%"],
                ["1,000", "469 to 531", "46.9% to 53.1%"],
                ["10,000", "4,902 to 5,098", "49.0% to 51.0%"]
              ]
            },
            "(With only 10 flips no range covers exactly 95%; 2 to 8 heads covers about 98% of runs.) Two things happen at the same time, and the second one surprises most people:",
            {
              list:[
                "**The share settles.** Each time the number of flips grows a hundredfold, the range of shares gets about ten times narrower. This square-root pattern returns in Lesson 7 and in Unit 7.",
                "**The count does not even out.** The gap between the number of heads and exactly half usually *grows*: up to about 3 heads off with 10 flips, 10 with 100, 31 with 1,000 and 98 with 10,000. Pearson ended 12 heads above half. The gap only becomes small compared with the number of flips."
              ]
            },
            {
              key:"The law of large numbers works by **swamping**, not by **correcting**. Nothing pushes the coin to cancel an early run of heads. Later flips are as likely to add to it as to shrink it. The early run is simply diluted by thousands of later flips."
            },
            "The law is about the long run only. It says nothing about the next flip, and nothing comforting about small samples: 10 flips giving 3 or 7 heads is completely ordinary.",
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "In your 50-flip sheet, type `=SUM(A1:A50)` in C3: the number of heads. In C4 type `=C3-25`: how far the count is from exactly half. Recalculate a few times.",
            {ex:"C3: usually 18 to 32\nC4: usually −7 to +7", label:"Expected result", mono:true},
            "A count that is 5 away from half is a share that is 5 ÷ 50 = 0.1 away. With 1,000 flips, a count 5 away would be a share only 0.005 away. That is swamping."
          ]
        },
        {
          h:"The gambler’s fallacy",
          body:[
            "A roulette wheel shows black five times in a row, and a player bets on red because red is “due”. This is the [[gamblers-fallacy|gambler’s fallacy]]: the belief that past results of an independent chance process change the next one. **Independent** means one result doesn’t change the chances of the next. Lesson 5 tests this idea with data. OpenIntro has a roulette exercise on exactly this mistake.",
            "The wheel has no memory. A European-style wheel has 37 pockets: 18 red, 18 black and one green zero. So the chance of red is 18/37 on every spin, whatever came before.",
            "Streaks feel meaningful, but chance makes them all the time. In 100 flips of a fair coin, the chance of at least one run of **6 or more** identical results in a row is about 81%. The longest run is most often 6 or 7. In some studies, people write down sequences that “look random”. They switch between heads and tails too often, so their runs come out too short (Falk and Konold, 1997). Real randomness is streakier than people expect.",
            "When can the past matter? In two cases:",
            {
              list:[
                "**When events aren’t independent.** Drawing tickets from a box without putting them back changes what is left (Lesson 5).",
                "**When the probability is unknown.** A coin that gives 90 heads in 100 flips is almost certainly not fair. With a fair coin, that would happen about 1.5 times in 100 million billion tries. (Textbooks write this as 1.5 × 10⁻¹⁷. A negative power means “divide”: 10⁻¹⁷ is 1 divided by 1 followed by 17 zeros.) But the right conclusion is that heads is *more* likely in future, not that tails is due."
              ]
            },
            {
              table:[
                ["Belief", "What’s actually true"],
                ["“After five blacks, red is due.”", "Spins are independent: red stays 18/37."],
                ["“Things even out, so the count of heads will catch up.”", "The share settles; the count gap usually grows."],
                ["“A small sample will look like the whole.”", "Small samples vary a lot: 10 flips often give 3 or 7 heads."],
                ["“A streak of six means the coin is rigged.”", "Runs of 6 turn up in most sets of 100 fair flips."]
              ]
            },
            {key:"Chance has no memory. Over many repeats the share settles near the probability, by swamping early luck, never by correcting it."}
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l1-x4",
          type:"mcq",
          q:"Kenji flips a fair coin 20 times and gets 14 heads (70%). He plans to keep going until he has 2,000 flips. What is most likely?",
          options:[
            {
              t:"The share of heads will very likely end close to 50%.",
              ok:true,
              why:"The law of large numbers works by swamping: 1,980 more flips dilute the early lead. Heads need not ever “catch up” to exactly half. The count gap usually stays a few dozen either way; only the share settles."
            },
            {
              t:"The coin will produce extra tails to make up for the early heads.",
              why:"That is the gambler’s fallacy. Each flip is still 50–50; nothing pushes the coin back toward balance."
            },
            {
              t:"The share will stay near 70%, because the coin has shown it favors heads.",
              why:"14 of 20 is not unusual for a fair coin: 14 or more heads, or 14 or more tails, happens in about 12% of runs of 20 flips. It isn’t strong evidence of a bias."
            },
            {t:"He will end with exactly 1,000 heads.", why:"Exactly half is possible but unlikely: with 2,000 flips the chance of exactly 1,000 heads is under 2%."}
          ],
          after:2
        },
        {
          id:"t3u11-l1-x5",
          type:"number",
          q:"Karl Pearson flipped a coin 24,000 times and got 12,012 heads. What was the relative frequency of heads, **as a percentage** to two decimal places?",
          answer:50.05,
          tol:0.005,
          unit:"%",
          why:"Relative frequency = 12,012 ÷ 24,000 = 0.5005 = 50.05%. Very close to 50%, even though there were 12 more heads than exactly half.",
          wrongs:[
            {v:12, tol:0.5, why:"12 is how many heads above half Pearson got (12,012 − 12,000). The question asks for the share."},
            {v:0.05, tol:0.005, why:"0.05 is how far the share is from 50%, in percentage points. The share itself is 50.05%."},
            {v:0.5005, tol:0.0001, why:"0.5005 is right as a decimal. As a percentage, multiply by 100: 50.05%."}
          ],
          hint2:"Divide heads by flips, then multiply by 100.",
          after:2
        },
        {
          id:"t3u11-l1-x6",
          type:"mcq",
          q:"A European-style roulette wheel (18 red, 18 black, 1 green zero) has just come up red six times in a row. What is the probability that the next spin is black?",
          options:[
            {t:"18/37, the same as always", ok:true, why:"Spins are independent and the wheel has no memory. Black has 18 of the 37 pockets on every spin."},
            {t:"Higher than 18/37, because black is due", why:"That is the gambler’s fallacy. Past spins don’t change the wheel."},
            {
              t:"Lower than 18/37, because the wheel is on a red streak",
              why:"A streak of six is ordinary for a fair wheel. Treating it as a trend is the mirror image of the gambler’s fallacy."
            },
            {t:"Exactly 1/2, because it is red or black", why:"There are 37 equally likely pockets, and the green zero is neither red nor black: 18/37 ≈ 0.486."}
          ],
          after:3
        },
        {
          id:"t3u11-l1-x7",
          type:"spot",
          q:"A local newsletter writes about luck. Tap each sentence that misreads probability.",
          ask:"misreads probability",
          parts:[
            {t:"No ticket bought in our town has won the jackpot for 15 years,", flag:false, why:"A statement about past draws. Nothing wrong with reporting it."},
            " ",
            {
              t:"so our town is now overdue for a big win.",
              flag:true,
              why:"The gambler’s fallacy. Each draw is independent; 15 years without a win doesn’t raise the chance in the next one."
            },
            " ",
            {
              t:"Every ticket has the same chance of the jackpot in every draw,",
              flag:false,
              why:"Correct for a fixed game: the chance per ticket doesn’t change from draw to draw."
            },
            " ",
            {
              t:"and across thousands of draws the share of winning tickets settles near that chance.",
              flag:false,
              why:"That is the law of large numbers, stated correctly."
            },
            " ",
            {
              t:"At the summer fair, a coin landed heads six times in a row, so it must have been rigged.",
              flag:true,
              why:"Six in a row has a probability of 1/64 for any given six flips, and in a long afternoon of flipping, runs that long are expected. One streak is weak evidence."
            },
            " ",
            {
              t:"If a coin ever gave 90 heads in 100 flips, that would be strong evidence it isn’t fair.",
              flag:false,
              why:"Correct. For a fair coin, 90 or more heads in 100 happens about 1.5 times in 100 million billion tries."
            }
          ],
          after:3
        },
        {
          id:"t3u11-l1-x8",
          type:"explain",
          q:"A roulette wheel has come up black five times in a row, and a friend says red is now “due” because things even out in the long run. Explain what’s wrong, using the law of large numbers.",
          model:"Each spin is independent: the wheel has no memory, so on a European wheel the chance of red is 18/37 on every spin, whatever came before. The law of large numbers says the **share** of reds settles near its probability over many spins, but it works by swamping, not correcting. Nothing makes later spins cancel the run of blacks; it is diluted by thousands of later spins. The count can even drift further from half while the share settles. That’s the gambler’s fallacy.",
          points:[
            "Says spins are independent, so the chance of red doesn’t change",
            "States what the law of large numbers says about the long-run share",
            "Explains that it works by swamping, not correcting",
            "Names the gambler’s fallacy"
          ],
          after:3
        }
      ],
      apply:{
        intro:"Watch chance at a bigger scale. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"Flip a real coin, and compare with your imagination (works on a phone, about 25 minutes)",
            how:[
              "Before touching a coin, write down 50 made-up flips (H or T) that look random to you.",
              "Now flip a real coin 50 times and write down the results. (No coin? Search for “flip a coin” in your phone’s browser.)",
              "For each list, find the longest run of identical results in a row, and the share of heads.",
              "Compare: which list has the longer runs? In 50 real flips, a run of 4 or more turns up about 98% of the time, and a run of 5 or more about 82% of the time."
            ],
            write:"Made-up: longest run… share of heads… Real: longest run… share of heads…"
          },
          {
            t:"Roll two dice many times in a spreadsheet (works on a phone in the Formula Lab, about 20 minutes)",
            how:[
              "Open the Formula Lab practice sheet and tap **Clear the sheet**. In A1 type `=RANDBETWEEN(1,6)+RANDBETWEEN(1,6)` and tap **Enter**: the total of two dice, in one cell.",
              "Tap A1 again, type 49 in the **rows** box and tap **Copy down ↓**. A1 to A50 now hold 50 rolls of two dice.",
              "In C1 type `=COUNTIF(A1:A50,7)/50`: the share of 7s in 50 rolls.",
              "Compare C1 with the exact answer from Lesson 1, 6/36 ≈ 0.167. Recalculate a few times (type `x` in an empty cell and tap **Enter**). With 50 rolls, the share usually stays between about 0.08 and 0.28.",
              "**Bigger version, on a computer** (selecting 500 rows by dragging is too fiddly on a phone): in Excel or Google Sheets, type `=RANDBETWEEN(1,6)+RANDBETWEEN(1,6)` in A2. Select A2 and copy it. Click the **Name box** (the small box left of the formula bar), type `A3:A501`, press Enter, then paste. In C1 type `=COUNTIF(A2:A501,7)/500`. With 500 rolls, the share usually stays between about 0.13 and 0.20: closer to 0.167, as the law of large numbers says. (In LibreOffice use `;` between arguments: `=RANDBETWEEN(1;6)`.)"
            ],
            write:"My share of 7s in 50 rolls… after recalculating… How close to 0.167…"
          }
        ],
        proof:"Your 50 made-up and 50 real flips with their longest runs, and a simulated share of 7s from 50 (or 500) rolls of two dice."
      }
    },
    {
      id:"t3u11-l7",
      title:"First steps in R: flipping coins in the Data Lab",
      minutes:100,
      hook:{
        q:"Two people run the same coin-flipping program, and both start it with the same **seed** number. What happens?",
        options:[
          "They get exactly the same “random” flips",
          "They get different flips, because random means different",
          "Only the first few flips match",
          "It depends on the phone"
        ],
        answer:0,
        reveal:"**Exactly the same flips.** Computers make “random” numbers with a recipe that starts from a number called the seed. The same seed gives the same numbers, every time, on every device. That sounds like a flaw, but it is useful: anyone can rerun your simulation and check it. This lesson is your first R code: you flip coins, store results and read R’s answers."
      },
      goals:[
        "Run R code in the Data Lab and read its output, including the [1] at the start of a line",
        "Store a value under a name with <-, and print it by typing the name",
        "Make a vector with c() and use the functions mean(), sum() and length()",
        "Flip coins with sample(), count heads with == and mean(), and make a simulation repeatable with set.seed()"
      ],
      read:[
        {book:"openintro", where:"Chapter 3, Section 3.1.2 “Probability”", note:"Background reading: the die-rolling simulation that this lesson builds in R."}
      ],
      learn:[
        {
          h:"Meet the Data Lab",
          body:[
            {lead:"R is a free programming language made for statistics. In this lesson you type your first R code and run it on your phone."},
            "**Time for this lesson:** about 20 minutes of reading and about 80 minutes of practice. Typing code on a phone is slow at first, so the times allow for that. Everything **works on a phone**. The first time R starts, the Data Lab downloads up to 46 MB, so use Wi-Fi if you can.",
            "[[r-language|R]] is the language this track teaches fully in Unit 8. This unit uses only the small part you need for chance: about ten pieces, each explained here. You run R in the app’s **Data Lab**. It has a box for code, a **▶ Run** button and an **Output** area below.",
            "For trying code, the Data Lab has a blank page called the **R scratchpad**. Nothing there is checked or graded, and your code is saved on this device. Its link is under Your turn 1 below, and in every lesson that uses it. Delete the note line in the box before you type. To come back here, use your browser’s Back button. Every Your turn in this unit that uses R runs in the R scratchpad.",
            "Start with R as a calculator. Type these lines in the box, one per line, and press **▶ Run**:",
            {code:"2 + 3\n18 / 37\n# a note: R skips this line\n1 - 18 / 37", lang:"r", label:"R as a calculator"},
            {ex:"[1] 5\n[1] 0.4864865\n[1] 0.5135135", label:"Output", mono:true},
            {
              ol:[
                "`2 + 3` gives 5. The `[1]` in front means “this line starts with answer number 1”. It is R’s way of numbering answers, not part of the answer.",
                "`18 / 37` is the chance of red at roulette from Lesson 2: 0.486.",
                "A line that starts with `#` is a **note** (a comment). R skips it. Notes are for people reading the code.",
                "`1 - 18 / 37` is the chance of not red. R divides before it subtracts, as a calculator does."
              ]
            },
            "Powers use `^`: `0.5^3` means 0.5 × 0.5 × 0.5. You need powers in Lesson 5.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "In the R scratchpad, delete what is in the box. Type these three lines and press **▶ Run**. The `^` and `/` are in the key row under the box.",
            {code:"18 / 37\n(5 / 6)^4\n1 - (5 / 6)^4", lang:"r", label:"Type this"},
            {ex:"[1] 0.4864865\n[1] 0.4822531\n[1] 0.5177469", label:"Expected output", mono:true},
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"},
            "If you see an error, compare your line with the one above, symbol by symbol. The last two numbers come back in Lesson 5: they are the chances of no 6, and of at least one 6, in four rolls of a die."
          ]
        },
        {
          h:"Storing values with <-",
          body:[
            "Typing 18 / 37 again and again is slow. R can store a value under a name. The arrow `<-` (a less-than sign and a minus, read “gets”) is called [[assignment-r|assignment]]:",
            {code:"p <- 18 / 37\np\n1 - p", lang:"r", label:"Store, then use"},
            {ex:"[1] 0.4864865\n[1] 0.5135135", label:"Output", mono:true},
            {
              ol:[
                "`p <- 18 / 37` works out 18 / 37 and stores it under the name `p`. Storing prints nothing, so this line shows no output.",
                "`p` on a line of its own **prints** the stored value.",
                "`1 - p` uses the stored value in a calculation."
              ]
            },
            "Three details save a lot of trouble. Names are case-sensitive: `p` and `P` are different names. The Data Lab’s key row has a **<-** key that types the arrow with spaces around it. And each press of **▶ Run** starts fresh, so keep every line you need in the box: a name stored in an earlier run is gone.",
            {h:"Your turn 2 · works on a phone · about 6 minutes"},
            "Delete the box, then type and run:",
            {code:"price <- 12.5\nqty <- 4\ntotal <- price * qty\ntotal", lang:"r", label:"Type this"},
            {ex:"[1] 50", label:"Expected output", mono:true},
            "Only one line printed, because only the last line asks R to print something. Now delete the last line (`total`) and run again: the Output says the code ran but printed nothing. Put `total` back. This is exactly the first real Data Lab challenge, so try it there and press **Check**:",
            {lab:"dl-r-calc", t:"Challenge: Store and calculate. Store two values and their product, then print it (works on a phone)"}
          ]
        },
        {
          h:"Vectors: many values at once",
          body:[
            "`c()` combines values into one list, called a [[r-vector|vector]]. The `c` stands for “combine”. A vector can hold numbers, such as `c(2, 4, 9)`, or text in quotes, such as `c(\"H\", \"T\")`.",
            "R does math on a whole vector at once, and has [[r-function|functions]] that summarize it. A function is a name followed by parentheses. The values inside the parentheses are its **arguments**: the things you give it to work on.",
            {code:"c(2, 4, 9)\nc(2, 4, 9) * 10\nmean(c(2, 4, 9))\nsum(c(2, 4, 9))\nlength(c(2, 4, 9))", lang:"r", label:"Vectors and three functions"},
            {ex:"[1] 2 4 9\n[1] 20 40 90\n[1] 5\n[1] 15\n[1] 3", label:"Output", mono:true},
            "`* 10` multiplied every value. `mean()` gives the average, `sum()` the total and `length()` the number of values.",
            "Next, comparing. Two equals signs, `==`, ask “is this equal to?”. R answers TRUE or FALSE for every value. (One `=` is not a comparison, so always type two.) And here is a trick you will use all through this unit: **R counts TRUE as 1 and FALSE as 0.** So `sum()` of TRUE/FALSE values counts the TRUEs, and `mean()` gives the share that are TRUE.",
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "Five rolls of a die gave 6, 2, 6, 3 and 1. Type and run:",
            {code:"rolls <- c(6, 2, 6, 3, 1)\nrolls == 6\nsum(rolls == 6)\nmean(rolls == 6)", lang:"r", label:"Type this"},
            {ex:"[1]  TRUE FALSE  TRUE FALSE FALSE\n[1] 2\n[1] 0.4", label:"Expected output", mono:true},
            "Line 2 checks each roll. Line 3 counts the 6s: 2. Line 4 gives their share: 2 of 5 = 0.4, the relative frequency of a 6. Now change the first line to five rolls of your own and run again."
          ]
        },
        {
          h:"Let R flip the coins",
          body:[
            "The function `sample()` draws at random from a vector. This line flips a coin 10 times:",
            {code:"sample(c(\"H\", \"T\"), 10, replace = TRUE)", lang:"r", label:"Ten flips"},
            {ex:" [1] \"H\" \"H\" \"H\" \"T\" \"T\" \"T\" \"H\" \"T\" \"T\" \"H\"", label:"One possible output", mono:true},
            {
              list:[
                "The first argument, `c(\"H\", \"T\")`, is what to draw from: a coin’s two sides.",
                "The second, `10`, is how many draws.",
                "`replace = TRUE` puts each result back before the next draw, so H and T stay possible every time. Without it, R would stop after 2 draws, because a two-item vector runs out. An argument written as `name = value` is a **named argument**. The single `=` is not in the Data Lab’s key row: use your phone’s symbol keys (on an iPhone, tap **123**, then **#+=**)."
              ]
            },
            "Run that line twice and you get different flips. That is right for chance, but awkward when you want to check someone’s work. So computers make **pseudo-random** numbers: numbers that look random but come from a fixed recipe. The recipe starts from a number called the [[random-seed|seed]]. `set.seed(2)` sets the seed to 2. After it, the same code gives the same flips every time, on every device.",
            "Here is a whole simulation: 1,000 flips, then the share of heads after 10, 100 and 1,000 flips.",
            {
              code:"set.seed(2)\nflips <- sample(c(\"H\", \"T\"), 1000, replace = TRUE)\nflips[1:10]\nmean(flips[1:10] == \"H\")\nmean(flips[1:100] == \"H\")\nmean(flips == \"H\")",
              lang:"r",
              label:"1,000 flips"
            },
            {ex:" [1] \"H\" \"H\" \"T\" \"T\" \"T\" \"T\" \"H\" \"H\" \"H\" \"T\"\n[1] 0.5\n[1] 0.49\n[1] 0.496", label:"Output", mono:true},
            {
              ol:[
                "`set.seed(2)` fixes the random numbers, so your output matches this one.",
                "The second line stores 1,000 flips under the name `flips`. Nothing prints.",
                "`flips[1:10]` shows the first ten flips. `1:10` means the numbers 1 to 10, and the square brackets pick those positions from the vector.",
                "`mean(flips[1:10] == \"H\")` is the share of heads in the first 10 flips: 0.5.",
                "The next line does the same for the first 100 flips: 0.49.",
                "The last line uses all 1,000: 0.496. The law of large numbers from Lesson 2, in six lines of code."
              ]
            },
            {h:"Your turn 4 · works on a phone · about 12 minutes"},
            "Type the six lines above and run them. Check that your output matches. Then change `set.seed(2)` to `set.seed(5)` and run again:",
            {ex:"[1] 0.8\n[1] 0.48\n[1] 0.496", label:"Expected output with seed 5 (after the ten flips)", mono:true},
            "With seed 5, the first 10 flips gave 8 heads. That early lead was swamped: by 1,000 flips the share is close to 0.5. Try one more seed of your own and write down the three shares."
          ]
        },
        {
          h:"Reading R’s error messages",
          body:[
            "Everyone gets errors. The Data Lab shows R’s message and explains it in plain words. These four cause most beginner errors in this unit:",
            {
              table:[
                ["You typed", "R says", "Fix"],
                ["`Mean(x)`", "could not find function \"Mean\"", "Names are case-sensitive: `mean`"],
                ["`x <- 1,000`", "unexpected ','", "No commas inside numbers: `1000`"],
                ["`c(“H”, “T”)`", "unexpected input", "Use straight quotes \" \", not curly ones “ ”"],
                ["`total` (in a new run)", "object 'total' not found", "Store it in the same run first"]
              ]
            },
            "The comma rule matters later in this unit. Lesson texts write large numbers with commas, such as 1,010 g. In R, always type them without the comma: `1010`. In R, a comma separates the parts of a function, so a comma inside a number splits it into two parts. On a line of its own, like `x <- 1,000`, that gives the error in the table. Inside a function it is worse: often there is **no error**, just a wrong answer. `c(1,000, 2,500)` gives four values (1, 0, 2 and 500), not two. In Lesson 11, `pnorm(1,000, 1010, 6)` prints 0.500395 instead of 0.0478, with no warning. So check every number for commas before you press Run.",
            "Curly quotes come from some phone keyboards, mostly on iPhone (Settings → General → Keyboard → Smart Punctuation turns them off). On Android they are rare, but check if you see “unexpected input”.",
            {
              key:"Five pieces of R carry you through this unit: `<-` stores, a name on its own line prints, `c()` makes a vector, functions take arguments in parentheses, and `mean(x == value)` gives a share."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l7-x1",
          type:"mcq",
          q:"In the Data Lab you run these two lines:\n\n`p <- 0.25`\n`1 - p`\n\nWhat does the Output show?",
          options:[
            {
              t:"`[1] 0.75`",
              ok:true,
              why:"The first line stores 0.25 under `p` and prints nothing. The second line works out 1 − 0.25 and prints it. `[1]` only numbers the answer."
            },
            {t:"`[1] 0.25` and then `[1] 0.75`", why:"Storing with `<-` prints nothing. Only the second line prints."},
            {t:"Nothing at all", why:"`1 - p` is a calculation on a line of its own, so R prints its result."},
            {t:"An error, because p is not a number", why:"`p` holds the number 0.25, stored by the first line in the same run."}
          ],
          after:1
        },
        {
          id:"t3u11-l7-x2",
          type:"number",
          q:"What number does R print for this line? Work it out first, then check in the Data Lab.\n\n`mean(c(\"H\", \"T\", \"H\", \"H\") == \"H\")`",
          answer:0.75,
          tol:0.001,
          unit:"",
          why:"`== \"H\"` gives TRUE, FALSE, TRUE, TRUE. R counts TRUE as 1 and FALSE as 0, so the mean is 3 ÷ 4 = 0.75: the share of heads.",
          wrongs:[
            {v:3, tol:0.001, why:"3 is the number of heads, which `sum()` would give. `mean()` gives the share: 3 ÷ 4."},
            {v:0.25, tol:0.001, why:"0.25 is the share of tails. The comparison asks for \"H\"."},
            {v:0.5, tol:0.001, why:"0.5 is a fair coin’s probability. This line uses these four flips: 3 of 4 are heads."}
          ],
          after:2
        },
        {
          id:"t3u11-l7-x3",
          type:"match",
          q:"Match each piece of R to what it does.",
          pairs:[
            [
              "`flips <- sample(c(\"H\", \"T\"), 100, replace = TRUE)`",
              "Stores 100 random flips under a name",
              "`<-` stores the result of `sample()`; nothing is printed."
            ],
            ["`flips[1:10]`", "Shows the first ten values", "`1:10` is the numbers 1 to 10; square brackets pick those positions."],
            [
              "`set.seed(7)`",
              "Makes the random numbers repeatable",
              "The same seed gives the same pseudo-random numbers every time."
            ],
            ["`# flips for Lesson 3`", "Nothing: R skips it", "A line starting with `#` is a note for people."]
          ],
          after:3
        },
        {
          id:"t3u11-l7-x4",
          type:"spot",
          q:"Kenji typed this code on his phone. Tap each line that will give an error.",
          ask:"will give an error",
          mono:true,
          parts:[
            {t:"set.seed(3)", flag:false, why:"Correct: sets the seed to 3."},
            "\n",
            {
              t:"rolls <- sample(1:6, 1,000, replace = TRUE)",
              flag:true,
              why:"`1,000` has a comma, and a comma separates the parts of a function. So R reads `1` and `000` as two separate parts. Here the line stops with an error (“incorrect number of probabilities”) that does not even mention the comma. In other lines there is no error at all, just a wrong answer. Type `1000`."
            },
            "\n",
            {t:"sixes <- rolls == 6", flag:false, why:"Correct: stores TRUE or FALSE for each roll."},
            "\n",
            {t:"Mean(sixes)", flag:true, why:"R names are case-sensitive. The function is `mean`, so `Mean` gives “could not find function”."},
            "\n",
            {t:"sum(sixes)", flag:false, why:"Correct: counts the TRUE values, the number of 6s."}
          ],
          after:4
        },
        {
          id:"t3u11-l7-x5",
          type:"order",
          q:"Put the lines of this simulation in an order that works.",
          items:[
            {t:"`set.seed(4)`", why:"The seed comes first, before any random numbers are drawn."},
            {t:"`flips <- sample(c(\"H\", \"T\"), 500, replace = TRUE)`", why:"Next, make and store the flips."},
            {t:"`heads <- flips == \"H\"`", why:"Then mark each flip TRUE (heads) or FALSE; this needs `flips` to exist."},
            {t:"`mean(heads)`", why:"Last, the share of heads, which needs `heads`."}
          ],
          after:4
        }
      ],
      apply:{
        intro:"Two more small programs. Both **work on a phone** in the R scratchpad.",
        tasks:[
          {
            t:"Three seeds, three runs (works on a phone, about 10 minutes)",
            how:[
              "Type the six-line coin program from the section “Let R flip the coins”.",
              "Run it with three seeds of your own choice, such as 1, 10 and 42. For each, write down the shares of heads after 10, 100 and 1,000 flips.",
              "Which of the three columns changes most from seed to seed? (It should be the 10-flip share. For example, seed 10 gives 0.5, 0.53 and 0.515.)"
            ],
            write:"Seed… shares after 10, 100, 1,000 flips… Which changes most…"
          },
          {
            t:"Roll a die 600 times (works on a phone, about 10 minutes)",
            how:[
              "Type and run these lines: `set.seed(1)` · `rolls <- sample(1:6, 600, replace = TRUE)` · `mean(rolls == 6)` · `table(rolls)`. (Type each one on its own line, without the dots. `1:6` means the numbers 1 to 6.)",
              "`table()` counts how often each value appears. With seed 1 you should see 0.1633333, then the counts 106, 95, 90, 102, 109 and 98 for the faces 1 to 6.",
              "Each face should come up about 600 ÷ 6 = 100 times. Change the seed and run again: how far from 100 do the counts go?"
            ],
            write:"Share of 6s… Counts for my own seed… Biggest gap from 100…"
          }
        ],
        proof:"Your shares of heads for three seeds, and the counts from 600 die rolls."
      }
    },
    {
      id:"t3u11-l2",
      title:"Not and or: two-way tables and the addition rule",
      minutes:85,
      hook:{
        q:"In a group, 60% like tea and 50% like coffee. What share like **tea or coffee** (or both)?",
        options:["110%", "55%", "You can’t tell without knowing how many like both", "50%"],
        answer:2,
        reveal:"**You can’t tell yet.** 110% is impossible: no share can be above 100%. The people who like both were counted twice, once with tea and once with coffee. If 30% like both, the answer is 60 + 50 − 30 = 80%. This lesson shows how a two-way table makes the overlap visible, and gives the rules for “not” and “or”."
      },
      goals:[
        "Use the complement rule: P(not A) = 1 − P(A)",
        "Read joint and marginal probabilities from a two-way table of counts",
        "Build table cells from raw rows with COUNTIFS",
        "Use the addition rule for “or”, and recognize mutually exclusive events"
      ],
      read:[
        {book:"ostat", where:"Chapter 3, Section 3.3 “Two Basic Rules of Probability” (the addition rule) and Section 3.4 “Contingency Tables”"},
        {
          book:"openintro",
          where:"Chapter 3, Sections 3.1.3 to 3.1.5 (disjoint outcomes, the addition rule and complements) and 3.2.1 “Exploring probabilities with a contingency table”"
        }
      ],
      learn:[
        {
          h:"Not: the complement rule",
          body:[
            {lead:"Three small words, “not”, “or” and “and”, each come with a rule. This lesson covers “not” and “or”. Lesson 5 covers “and”."},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Everything **works on a phone**. You need your phone’s calculator and the Formula Lab practice sheet.",
            "The [[complement-event|complement]] of an event is everything else in the sample space. The complement of “a die shows 6” is “a die doesn’t show 6”. One or the other must happen, so their probabilities add up to 1:",
            {ex:"P(not A) = 1 − P(A)\n\nP(not a 6) = 1 − 1/6 = 5/6 ≈ 0.833\nP(no rain) = 1 − 0.3 = 0.7", label:"The complement rule", mono:true},
            "Use the rule when “not” is easier to count than the event itself. It is also a quick check: an event and its complement always add up to exactly 1.",
            {h:"Your turn 1 · works on a phone · about 4 minutes"},
            "Write each answer down, then compare with the answers on the next card.",
            {
              ex:"a) A bus is late with probability 0.15. P(not late)?\nb) A fair die. P(not 1 or 2)?\nc) 8% of parcels are damaged. P(a parcel arrives undamaged)?",
              label:"Your turn 1",
              mono:true
            }
          ]
        },
        {
          h:"Two-way tables: counts first",
          body:[
            {h:"Answers to Your turn 1"},
            {
              table:[
                ["Question", "Working", "Answer"],
                ["a) Not late", "1 − 0.15", "0.85"],
                ["b) Not 1 or 2", "1 − 2/6 = 4/6", "0.667"],
                ["c) Undamaged", "1 − 0.08", "0.92"]
              ]
            },
            "Many real questions involve two things at once: a reminder and attendance, a vaccine and an infection, a course format and a pass. A [[crosstab|two-way table]] of counts is the clearest way to handle them. Here are 1,000 clinic appointments (invented data):",
            {
              table:[
                ["", "Attended", "Missed", "Total"],
                ["Reminder sent", "552", "48", "600"],
                ["No reminder", "340", "60", "400"],
                ["Total", "892", "108", "1,000"]
              ]
            }
          ]
        },
        {
          h:"Joint and marginal probabilities",
          body:[
            "The four inside cells are counts of appointments with **both** features. The **Total** row and column are in the margins of the table. Pick one appointment at random, and every count becomes a probability:",
            {
              list:[
                "A **[[joint-probability|joint]]** probability uses an inside cell: P(reminder **and** missed) = 48 ÷ 1,000 = 0.048.",
                "A **[[marginal-probability|marginal]]** probability uses a total in the margin: P(missed) = 108 ÷ 1,000 = 0.108."
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 322\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">1,000 appointments as one square</text><text x=\"114\" y=\"48\" text-anchor=\"middle\">Reminder: 600</text><text x=\"254\" y=\"48\" text-anchor=\"middle\">None: 400</text><rect class=\"d-sage\" x=\"30\" y=\"60\" width=\"168\" height=\"174.8\" stroke-width=\"1.5\"/><rect class=\"d-rose\" x=\"30\" y=\"234.8\" width=\"168\" height=\"15.2\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"198\" y=\"60\" width=\"112\" height=\"161.5\" stroke-width=\"1.5\"/><rect class=\"d-rose\" x=\"198\" y=\"221.5\" width=\"112\" height=\"28.5\" stroke-width=\"1.5\"/><text x=\"114\" y=\"130\" text-anchor=\"middle\">552 attended</text><text class=\"s\" x=\"114\" y=\"147\" text-anchor=\"middle\">92% of 600</text><text x=\"254\" y=\"130\" text-anchor=\"middle\">340 attended</text><text class=\"s\" x=\"254\" y=\"147\" text-anchor=\"middle\">85% of 400</text><text class=\"s\" x=\"114\" y=\"270\" text-anchor=\"middle\">48 missed (8%)</text><text class=\"s\" x=\"254\" y=\"270\" text-anchor=\"middle\">60 missed (15%)</text><text class=\"s\" x=\"170\" y=\"294\" text-anchor=\"middle\">Width = share with a reminder.</text><text class=\"s\" x=\"170\" y=\"310\" text-anchor=\"middle\">Pink height = share missed within each group.</text></svg>",
              alt:"A square divided into two columns: 60% of its width for the 600 appointments with a reminder, 40% for the 400 without. In the reminder column, 552 attended (92%) fill most of the height and a thin strip at the bottom shows 48 missed (8%). In the no-reminder column, 340 attended (85%) and a thicker strip shows 60 missed (15%).",
              cap:"Each area is a share of all 1,000 appointments. The missed strip is visibly thicker for appointments without a reminder."
            },
            "This counts-first method is the same [[natural-frequency|natural-frequency]] method that Unit 1 of this track used for medical tests. Counts keep the denominators visible, and wrong denominators cause most probability mistakes.",
            {h:"Your turn 2 · works on a phone · about 12 minutes"},
            "Read the steps first, then open the Formula Lab practice sheet with the link under them and tap **Clear the sheet**. Type the inside of the clinic table, then let the sheet add the totals. Use your browser’s Back button to return here.",
            {
              ol:[
                "In B1 type `Attended`, in C1 `Missed`, in D1 `Total`. In A2 type `Reminder` and in A3 `None`.",
                "In B2 type 552, in C2 48, in B3 340 and in C3 60.",
                "Row totals: in D2 type `=B2+C2` and in D3 type `=B3+C3`.",
                "Column totals: in A4 type `Total`. In B4 type `=B2+B3`, in C4 `=C2+C3` and in D4 `=D2+D3`.",
                "In A6 type `Joint`, and in B6 `=C2/D4`: P(reminder and missed). In A7 type `Marginal`, and in B7 `=C4/D4`: P(missed)."
              ]
            },
            {lab:"practice", t:"Your turn 2: the clinic table (practice sheet)"},
            {ex:"D2: 600   D3: 400\nB4: 892   C4: 108   D4: 1000\nB6: 0.048\nB7: 0.108", label:"Expected result", mono:true},
            "Keep this sheet: you add to it in Your turn 4."
          ]
        },
        {
          h:"From raw rows to a table: COUNTIFS",
          body:[
            "Real data rarely come as a finished table. They come as rows, one per appointment, with a column for each feature. A spreadsheet builds each cell of the table with COUNTIFS. It counts the rows that meet **all** the conditions you give it, in pairs of (range to check, what to look for):",
            {
              ex:"=COUNTIFS(A2:A11,\"yes\",B2:B11,\"missed\")\n\ncounts rows where column A says yes\nAND column B says missed",
              label:"COUNTIFS with two conditions",
              mono:true
            },
            "Text conditions go in straight quotes. COUNTIFS works in Excel, Google Sheets, LibreOffice Calc (with `;` between parts in some countries), Numbers and the Formula Lab.",
            {h:"Your turn 3 · works on a phone · about 12 minutes"},
            "In a fresh practice sheet (tap **Clear the sheet**), type ten appointments. Column A says whether a reminder was sent; column B says what happened. Type the heading in row 1 and one appointment per row below it.",
            {
              ex:"A1: Reminder   B1: Result\nA2: yes        B2: attended\nA3: yes        B3: missed\nA4: no         B4: attended\nA5: yes        B5: attended\nA6: no         B6: missed\nA7: no         B7: missed\nA8: yes        B8: attended\nA9: no         B9: attended\nA10: yes       B10: attended\nA11: no        B11: attended",
              label:"Type this",
              mono:true
            },
            "Then type these three formulas in column D:",
            {
              ex:"D1: =COUNTIFS(A2:A11,\"yes\",B2:B11,\"missed\")\nD2: =COUNTIFS(A2:A11,\"no\",B2:B11,\"missed\")\nD3: =COUNTIF(B2:B11,\"missed\")",
              label:"Type this",
              mono:true
            },
            {ex:"D1: 1\nD2: 2\nD3: 3", label:"Expected result", mono:true},
            "D1 and D2 are two inside cells of the table. D3 is a margin total, and it equals D1 + D2. If a count is off by one, look for a typo such as `Yes` with a capital or `mised`."
          ]
        },
        {
          h:"Or: the addition rule",
          body:[
            "In probability, “A **or** B” means A happens, B happens, or both do. To find it, add the two probabilities and subtract the overlap, because the overlap was counted twice:",
            {
              ex:"P(A or B) = P(A) + P(B) − P(A and B)\n\nP(reminder or missed)\n  = 0.6 + 0.108 − 0.048 = 0.66\nCheck with counts:\n  552 + 48 + 60 = 660 of 1,000",
              label:"The addition rule",
              mono:true
            },
            "The 48 reminded-and-missed appointments are in the reminder row **and** in the missed column. Without the subtraction they would be counted twice.",
            "Two events are [[mutually-exclusive|mutually exclusive]] (also called disjoint) if they can’t happen together, like “attended” and “missed” for one appointment. Then P(A and B) = 0, and the rule becomes a plain sum: P(attended or missed) = 0.892 + 0.108 = 1.",
            {
              warn:"Adding without subtracting the overlap is a common slip. A quick alarm: if an “or” probability comes out above 1, or larger than it could possibly be, you have counted an overlap twice."
            },
            {h:"Your turn 4 · works on a phone · about 8 minutes"},
            "Go back to your clinic sheet from Your turn 2. If you cleared it, type it again. Work out P(no reminder or missed) in two ways, then compare with the answers on the next card.",
            {
              ex:"a) With the rule, in B9:\n   P(no reminder) + P(missed) − P(no reminder and missed)\n   Hint: =D3/D4+C4/D4-C3/D4\nb) With counts, in B10: add the cells that are\n   “no reminder” or “missed” (each one once),\n   then divide by 1,000.",
              label:"Your turn 4",
              mono:true
            }
          ]
        },
        {
          h:"Common mistakes with not and or",
          body:[
            {h:"Answers to Your turn 4"},
            {
              table:[
                ["Way", "Working", "Answer"],
                ["a) The rule", "0.4 + 0.108 − 0.060", "0.448"],
                ["b) Counts", "(340 + 60 + 48) ÷ 1,000 = 448 ÷ 1,000", "0.448"]
              ]
            },
            "Both ways agree. In b), the 60 appointments with no reminder that were missed are counted once, not twice. One formula for b) is `=(B3+C3+C2)/D4`.",
            {
              list:[
                "**Forgetting the overlap.** “Or” is not a plain sum unless the events are mutually exclusive.",
                "**Mixing up joint and marginal.** Joint uses an inside cell (both features). Marginal uses a total (one feature).",
                "**Using the wrong total.** Before you divide, say in words which group you are counting from. Here, it is all 1,000 appointments.",
                "**Reading “or” as “one but not the other”.** In probability, “or” includes both."
              ]
            },
            {key:"Not: subtract from 1. Or: add, then subtract the overlap. Start from a table of counts whenever you can."}
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l2-x9",
          type:"number",
          q:"A survey finds that 0.35 of adults in a town own a dog (invented). What is the probability that a randomly chosen adult does **not** own a dog?",
          answer:0.65,
          tol:0.001,
          unit:"",
          why:"The complement rule: P(not dog) = 1 − 0.35 = 0.65.",
          wrongs:[
            {v:0.35, tol:0.001, why:"0.35 is P(owns a dog). The complement is everything else: 1 − 0.35."},
            {v:65, tol:0.01, why:"That is the percentage. Give the decimal: 0.65."}
          ],
          after:2
        },
        {
          id:"t3u11-l2-x10",
          type:"number",
          q:"A gym records 400 members (invented): 150 swim and use weights, 90 swim only, 100 use weights only, and 60 do neither. What is the **marginal** probability that a randomly chosen member swims? Give a decimal.",
          answer:0.6,
          tol:0.001,
          unit:"",
          why:"Swimmers are in two cells: 150 + 90 = 240. Marginal means one feature, ignoring the other, so divide by everyone: 240 ÷ 400 = 0.6.",
          wrongs:[
            {v:0.375, tol:0.001, why:"0.375 is 150 ÷ 400, the joint probability P(swims and uses weights). Add the 90 who swim only."},
            {v:0.225, tol:0.001, why:"0.225 is 90 ÷ 400, the swimmers who don’t use weights. Swimmers who also use weights count too."},
            {v:0.625, tol:0.001, why:"0.625 is 250 ÷ 400, the members who use weights. The question asks about swimming."}
          ],
          hint2:"Add the two cells that include swimming, then divide by the grand total.",
          after:3
        },
        {
          id:"t3u11-l2-x2",
          type:"number",
          q:"A college records 200 students’ results by course format (invented): online 80 students (60 passed, 20 failed); in person 120 students (96 passed, 24 failed). A student is picked at random. What is **P(online or failed)**?",
          answer:0.52,
          tol:0.001,
          unit:"",
          why:"P(online) = 80/200 = 0.40, P(failed) = 44/200 = 0.22, P(online and failed) = 20/200 = 0.10. So 0.40 + 0.22 − 0.10 = 0.52. Check with counts: 80 online students plus the 24 in-person students who failed = 104 of 200.",
          wrongs:[
            {v:0.62, tol:0.001, why:"0.62 adds 0.40 and 0.22 without subtracting the 20 students who are both online and failed, so they are counted twice."},
            {v:0.1, tol:0.001, why:"0.10 is the “and” probability. “Or” includes everyone who is online, failed, or both."},
            {v:0.4, tol:0.001, why:"0.40 is only P(online). Add the in-person students who failed as well."}
          ],
          hint2:"Use P(A) + P(B) − P(A and B), or count the students who are online, failed, or both.",
          after:5
        },
        {
          id:"t3u11-l2-x11",
          type:"mcq",
          q:"Which pair of events is **mutually exclusive**?",
          options:[
            {t:"One appointment is attended; the same appointment is missed", ok:true, why:"One appointment can’t be both, so P(both) = 0."},
            {t:"A reminder is sent; the appointment is missed", why:"Both can happen: 48 appointments in the clinic table had a reminder and were still missed."},
            {t:"A patient is under 40; the patient missed an appointment", why:"A patient can be both. Mutually exclusive means the two can never happen together."},
            {t:"It rains; a bus is late", why:"Both can happen on the same day."}
          ],
          after:5
        }
      ],
      apply:{
        intro:"Make a two-way table from something on your phone. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"A two-way table from your photos (works on a phone, about 20 minutes)",
            how:[
              "Open your photo gallery and look at your last 40 photos.",
              "Sort each one by two features: indoors or outdoors, and with people or without. Keep a tally of the four combinations.",
              "Type the four counts into the Formula Lab practice sheet as a table, with row and column totals worked out by formulas, as in Your turn 2.",
              "Work out one joint probability, one marginal probability and P(outdoors or with people). Check the “or” answer by adding counts."
            ],
            write:"My four counts… Joint… Marginal… Outdoors or with people, by the rule and by counts…"
          },
          {
            t:"COUNTIFS on a bigger list (works on a phone, about 15 minutes)",
            how:[
              "In the practice sheet, use **Load example data** (tap twice if it asks). It fills a small Name, Team, Score, Date table.",
              "The example sheet has only five columns, so tap **+ Column** once to add column F. In F1 type `=COUNTIFS(B2:B7,\"Red\",C2:C7,\">70\")`: people in the Red team with a score above 70. You should see 1. (`\">70\"` means “more than 70”.)",
              "In F2 type `=COUNTIF(C2:C7,\">70\")` (4) and in F3 type `=COUNTIF(B2:B7,\"Red\")` (3). For one person picked at random from the six, work out P(Red or score above 70) with the addition rule: 3/6 + 4/6 − 1/6. You should get 1: each of the six is in the Red team, scored above 70, or both."
            ],
            write:"F1… F2… P(Red or above 70)…"
          }
        ],
        proof:"A two-way table of your own photos with joint, marginal and “or” probabilities, and a COUNTIFS formula that counts rows meeting two conditions."
      }
    },
    {
      id:"t3u11-l8",
      title:"Given and and: conditional chances, trees and independence",
      minutes:100,
      hook:{
        q:"Two events **can’t happen together**: a booked appointment is either attended or missed, never both. Are two events like that independent of each other?",
        options:[
          "Yes: if they never overlap, they can’t affect each other",
          "No: if one happens, the other’s chance drops to zero",
          "Only if they are equally likely",
          "It depends on the sample size"
        ],
        answer:1,
        reveal:"**No.** Independent means that knowing one event happened doesn’t change the chance of the other. If you know an appointment was attended, the chance it was missed drops to zero: one tells you everything about the other. “Can’t happen together” (mutually exclusive) and “independent” are different ideas, and mixing them up is a very common probability error. This lesson untangles them."
      },
      goals:[
        "Find a conditional probability P(A | B) from a table, and see why P(A | B) and P(B | A) differ",
        "Turn a table into proportions in R with prop.table()",
        "Use the multiplication rule and a tree, with and without replacement, and the “at least one” shortcut",
        "Check whether two events are independent, and explain why assuming independence wrongly can mislead badly"
      ],
      read:[
        {
          book:"ostat",
          where:"Chapter 3, Section 3.2 “Independent and Mutually Exclusive Events”, Section 3.3 “Two Basic Rules of Probability” (the multiplication rule) and Section 3.5 “Tree and Venn Diagrams”"
        },
        {
          book:"openintro",
          where:"Chapter 3, Section 3.2 “Conditional probability” (3.2.3 “Defining conditional probability”, 3.2.6 “Independence considerations in conditional probability” and 3.2.7 “Tree diagrams”)"
        }
      ],
      learn:[
        {
          h:"Given: a chance inside one group",
          body:[
            {
              lead:"Lesson 4 asked about all 1,000 clinic appointments. Often the question is about one group only: of the appointments that got a reminder, how many were missed?"
            },
            "**Time for this lesson:** about 25 minutes of reading and about 75 minutes of practice. Everything **works on a phone**: the Formula Lab practice sheet, the Data Lab and a pen and paper for one tree.",
            "A **[[conditional-probability|conditional probability]]** is a chance inside one group. P(A | B) is read “the probability of A **given** B”. The upright line `|` means “given”. You divide by the group’s total, not by everyone. Unit 1 of this track used the same idea for medical tests.",
            {
              table:[
                ["", "Attended", "Missed", "Total"],
                ["Reminder sent", "552", "48", "600"],
                ["No reminder", "340", "60", "400"],
                ["Total", "892", "108", "1,000"]
              ]
            },
            {
              ex:"P(A | B) = P(A and B) ÷ P(B)\n          = (A-and-B count) ÷ (B count)\n\nP(missed | reminder)    = 48 ÷ 600 = 0.08\nP(missed | no reminder) = 60 ÷ 400 = 0.15\nP(reminder | missed)    = 48 ÷ 108 = 0.44",
              label:"Conditional probability",
              mono:true
            },
            "Look at the first and last lines. Only 8% of reminded appointments were missed. Yet 44% of missed appointments had a reminder. Both are true. Swapping what you condition on changes the answer completely. In a courtroom, this swap is called the prosecutor’s fallacy.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "A garden club has 120 members (invented). 40 grow tomatoes, and 30 of those also grow beans. In all, 50 members grow beans. Work these out with your calculator, then compare with the answers on the next card.",
            {ex:"a) P(beans | tomatoes)\nb) P(tomatoes | beans)\nc) P(beans), for any member", label:"Your turn 1", mono:true}
          ]
        },
        {
          h:"Tables in R: prop.table()",
          body:[
            {h:"Answers to Your turn 1"},
            {
              table:[
                ["Question", "Working", "Answer"],
                ["a) Beans given tomatoes", "30 ÷ 40 (the tomato growers)", "0.75"],
                ["b) Tomatoes given beans", "30 ÷ 50 (the bean growers)", "0.6"],
                ["c) Beans", "50 ÷ 120 (everyone)", "0.417"]
              ]
            },
            "a) and b) use the same 30 people but different groups, so they differ. And a) is much higher than c): growing tomatoes goes with growing beans in this club.",
            "R can do all the dividing at once. First it needs the table. `matrix()` makes a grid of numbers. Here is the clinic table, line by line:",
            {
              code:"appts <- matrix(c(552, 48, 340, 60), nrow = 2, byrow = TRUE)\nrownames(appts) <- c(\"reminder\", \"none\")\ncolnames(appts) <- c(\"attended\", \"missed\")\nappts",
              lang:"r",
              label:"The clinic table in R"
            },
            {ex:"         attended missed\nreminder      552     48\nnone          340     60", label:"Output", mono:true},
            {
              ol:[
                "`matrix(c(552, 48, 340, 60), nrow = 2, byrow = TRUE)` takes the four counts, makes **2 rows**, and fills them **row by row** (`byrow = TRUE`): 552 and 48 in the first row, 340 and 60 in the second. Without `byrow = TRUE`, R would fill column by column.",
                "`rownames(appts) <- c(\"reminder\", \"none\")` gives the rows names.",
                "`colnames(appts) <- c(\"attended\", \"missed\")` names the columns.",
                "`appts` prints the table."
              ]
            },
            "Now `prop.table()` turns counts into proportions. With one argument it divides by the grand total. Add `1` to divide each row by its row total, or `2` for each column:",
            {code:"prop.table(appts)\nprop.table(appts, 1)\nprop.table(appts, 2)", lang:"r", label:"Three kinds of proportion"},
            {
              ex:"         attended missed\nreminder    0.552  0.048\nnone        0.340  0.060\n         attended missed\nreminder     0.92   0.08\nnone         0.85   0.15\n          attended    missed\nreminder 0.6188341 0.4444444\nnone     0.3811659 0.5555556",
              label:"Output",
              mono:true
            },
            "The first table holds the joint probabilities. The second holds P(result | reminder status): 0.08 missed with a reminder, 0.15 without. The third holds P(reminder status | result): 0.444 of missed appointments had a reminder.",
            {h:"Your turn 2 · works on a phone · about 12 minutes"},
            "In the R scratchpad (link below), type the four lines of the clinic table, then the three `prop.table()` lines. Run them and check your output against the one above. Then find these three numbers in your output: P(missed | none) (0.15), P(reminder | missed) (0.4444444) and P(none and attended) (0.340).",
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"}
          ]
        },
        {
          h:"And: the multiplication rule and trees",
          body:[
            "Turn the conditional formula around and you get the [[multiplication-rule|multiplication rule]] for “and”:",
            {ex:"P(A and B) = P(A) × P(B | A)\n\nP(reminder and missed)\n  = 0.6 × 0.08 = 0.048", label:"The multiplication rule", mono:true},
            "A [[tree-diagram|tree diagram]] shows this step by step. Each branch carries a probability, and the second branches carry conditional ones. Multiply along a path for “and”:",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><rect class=\"d-panel\" x=\"105\" y=\"10\" width=\"130\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">1,000 appointments</text><path class=\"d-ink\" d=\"M150 44 L85 96 M190 44 L255 96\" fill=\"none\" stroke-width=\"2\"/><text class=\"s\" x=\"104\" y=\"70\" text-anchor=\"end\">0.6</text><text class=\"s\" x=\"236\" y=\"70\">0.4</text><rect class=\"d-panel\" x=\"30\" y=\"96\" width=\"110\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"85\" y=\"118\" text-anchor=\"middle\">600 reminder</text><rect class=\"d-panel\" x=\"200\" y=\"96\" width=\"110\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"255\" y=\"118\" text-anchor=\"middle\">400 none</text><path class=\"d-ink\" d=\"M70 130 L45 186 M100 130 L125 186 M240 130 L215 186 M270 130 L295 186\" fill=\"none\" stroke-width=\"2\"/><text class=\"s\" x=\"52\" y=\"160\" text-anchor=\"end\">0.92</text><text class=\"s\" x=\"118\" y=\"160\">0.08</text><text class=\"s\" x=\"222\" y=\"160\" text-anchor=\"end\">0.85</text><text class=\"s\" x=\"288\" y=\"160\">0.15</text><rect class=\"d-sage\" x=\"9\" y=\"186\" width=\"72\" height=\"44\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"45\" y=\"205\" text-anchor=\"middle\">552</text><text class=\"s\" x=\"45\" y=\"222\" text-anchor=\"middle\">attended</text><rect class=\"d-rose\" x=\"89\" y=\"186\" width=\"72\" height=\"44\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"125\" y=\"205\" text-anchor=\"middle\">48</text><text class=\"s\" x=\"125\" y=\"222\" text-anchor=\"middle\">missed</text><rect class=\"d-sage\" x=\"179\" y=\"186\" width=\"72\" height=\"44\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"215\" y=\"205\" text-anchor=\"middle\">340</text><text class=\"s\" x=\"215\" y=\"222\" text-anchor=\"middle\">attended</text><rect class=\"d-rose\" x=\"259\" y=\"186\" width=\"72\" height=\"44\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"295\" y=\"205\" text-anchor=\"middle\">60</text><text class=\"s\" x=\"295\" y=\"222\" text-anchor=\"middle\">missed</text><text x=\"170\" y=\"256\" text-anchor=\"middle\">P(reminder and missed)</text><text class=\"s\" x=\"170\" y=\"274\" text-anchor=\"middle\">= 0.6 × 0.08 = 0.048, that is 48 in 1,000</text></svg>",
              alt:"A tree. 1,000 appointments split into 600 with a reminder (branch 0.6) and 400 without (branch 0.4). The 600 split into 552 attended (0.92) and 48 missed (0.08). The 400 split into 340 attended (0.85) and 60 missed (0.15). Below: P(reminder and missed) = 0.6 × 0.08 = 0.048, that is 48 in 1,000.",
              cap:"Multiply along a path to get an “and” probability; add the ends of paths to get an “or”."
            },
            "Trees help most when the second chance depends on the first. A box holds 10 raffle tickets, and 3 are winners. Draw two **without replacement**, which means the first ticket is not put back:",
            {
              ex:"P(first wins) = 3/10\nP(second wins | first won) = 2/9\n  (2 winners left among 9)\nP(both win) = 3/10 × 2/9\n            = 6/90 ≈ 0.067\n\nWith replacement (put back):\n  3/10 × 3/10 = 0.09",
              label:"Worked example",
              mono:true
            },
            "Without replacement, the first draw changes the box, so the second chance changes too. With replacement, the box is the same each time.",
            {h:"Your turn 3 · works on a phone (pen and paper) · about 10 minutes"},
            "A bag holds 12 sweets, and 4 are lemon. You take two without putting the first back. Draw the tree on paper: first sweet lemon or not, then second sweet lemon or not, with a probability on each of the six branches. Then answer, and compare with the answers on the next card.",
            {ex:"a) P(both lemon)\nb) P(exactly one lemon)\nc) P(both lemon) if you DID put the first back", label:"Your turn 3", mono:true}
          ]
        },
        {
          h:"At least one: use the complement",
          body:[
            {h:"Answers to Your turn 3"},
            {
              table:[
                ["Question", "Working", "Answer"],
                ["a) Both lemon", "4/12 × 3/11 = 12/132", "0.091"],
                ["b) Exactly one", "4/12 × 8/11 + 8/12 × 4/11 = 64/132", "0.485"],
                ["c) Both, with replacement", "4/12 × 4/12 = 1/9", "0.111"]
              ]
            },
            "In b), two paths end with exactly one lemon: lemon then other, and other then lemon. Multiply along each path, then **add** the ends of the paths. Your tree’s branches: first 4/12 and 8/12; after a lemon 3/11 and 8/11; after another sweet 4/11 and 7/11.",
            "What is the chance of **at least one** 6 in four rolls of a die? Counting one, two, three or four 6s is slow. The complement is a single case: **no 6 at all**. Each roll avoids a 6 with probability 5/6. The rolls are independent, so multiply (more on that below):",
            {
              ex:"P(no 6 in 4 rolls) = (5/6)^4 = 0.482\nP(at least one 6)  = 1 − 0.482 = 0.518\n\nIn a spreadsheet: =1-(5/6)^4\nIn R:            1 - (5/6)^4",
              label:"Worked example",
              mono:true
            },
            "`^` means “to the power of”: (5/6)^4 is 5/6 × 5/6 × 5/6 × 5/6. A simulation agrees: in R, 10,000 sets of four rolls (with seed 3) gave at least one 6 in 51.35% of sets.",
            {
              warn:"The chance of at least one 6 in four rolls is **not** 4 × 1/6 = 0.67. Adding counts the sets with two or more 6s more than once. Whenever you see “at least one”, try 1 − P(none)."
            },
            {h:"Your turn 4 · works on a phone · about 5 minutes"},
            "In the R scratchpad (or the Formula Lab practice sheet, with `=` in front of each line; the practice sheet’s key row has no `^`, so use the one on your phone’s symbol keyboard), type and run:",
            {code:"1 - (5/6)^4\n1 - 0.95^10\n4/12 * 3/11", lang:"r", label:"Type this"},
            {ex:"[1] 0.5177469\n[1] 0.4012631\n[1] 0.09090909", label:"Expected output", mono:true},
            "The second line is the chance of at least one failure in 10 tries when each try fails 5% of the time, independently. The third checks your Your turn 3 answer a)."
          ]
        },
        {
          h:"Independence",
          body:[
            "Two events are [[independent-events|independent]] if knowing that one happened doesn’t change the probability of the other: P(A | B) = P(A). An equal test, easier with a table, is that the “and” probability equals the plain product: **P(A and B) = P(A) × P(B)**.",
            "Check the clinic. P(missed) = 0.108 overall, but P(missed | reminder) = 0.08. Knowing about the reminder changes the chance, so the events are **not** independent. Another way to see it: if they were independent, about 0.6 × 0.108 × 1,000 = **64.8** appointments would be reminded and missed. The table has 48.",
            "Is a gap like 48 against 64.8 bigger than chance alone would make? Unit 7 answers that with the chi-square test. The 64.8 is called an [[expected-count|expected count]] there.",
            {
              table:[
                ["", "Mutually exclusive", "Independent"],
                ["Meaning", "Can’t happen together", "One doesn’t change the other’s chance"],
                ["Test", "P(A and B) = 0", "P(A and B) = P(A) × P(B)"],
                ["Example", "One roll shows 2; the same roll shows 5", "Two separate coin flips both land heads"]
              ]
            },
            "So two events that each have some chance of happening can’t be both mutually exclusive and independent. If they are mutually exclusive, knowing one happened makes the other impossible. That is as dependent as events get.",
            {
              warn:"Dependence isn’t cause. Reminders may have been sent only to patients whose phone numbers were on file, and those patients could differ in other ways. A hidden factor like that is a [[confounder]]."
            }
          ]
        },
        {
          h:"When independence is assumed wrongly",
          body:[
            "Multiplying plain probabilities is only valid for independent events. Assuming independence that isn’t there can make something look far rarer than it is.",
            "The best-known case is a tragedy. In 1999 Sally Clark, a British mother, was convicted of murdering her two baby sons, who had died suddenly. An expert witness told the court that the chance of one sudden infant death in a family like hers was 1 in 8,543. He **squared** it to get about 1 in 73 million for two. The Royal Statistical Society later wrote (in a 2001 statement and a 2002 letter to the Lord Chancellor) that this was invalid. Squaring assumes the two deaths were independent, and there are strong reasons, such as shared genetic and environmental factors, to think they were not. It also warned against reading 1 in 73 million as the chance that the deaths were accidents, which is the prosecutor’s fallacy. Her convictions were overturned on appeal in 2003, mainly because medical evidence had not been shared at the trial.",
            "Everyday versions are common too. Three backup copies that each fail 1 time in 10 would all fail together only 1 time in 1,000 **if** failures were independent. Keep all three in one building and a single fire breaks that assumption.",
            {
              key:"Multiply chances only when you have a real reason to think the events are independent. Shared causes, such as genes, the weather, one building or one software bug, break independence."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l2-x3",
          type:"number",
          q:"Same college table: online 80 (60 passed, 20 failed), in person 120 (96 passed, 24 failed). What is **P(failed | online)**?",
          answer:0.25,
          tol:0.001,
          unit:"",
          why:"Condition on online students: there are 80, and 20 of them failed. 20 ÷ 80 = 0.25.",
          wrongs:[
            {v:0.1, tol:0.001, why:"0.1 is 20 ÷ 200, the joint probability P(online and failed). “Given online” means divide by the 80 online students."},
            {v:0.455, tol:0.002, why:"0.455 is 20 ÷ 44, which is P(online | failed): the condition is the wrong way round."},
            {v:0.22, tol:0.001, why:"0.22 is 44 ÷ 200, the failure rate of all students. The question asks only about online students."}
          ],
          hint2:"Which group are you inside? Divide by that group’s total.",
          after:1
        },
        {
          id:"t3u11-l2-x7",
          type:"match",
          q:"Match each piece of notation to its meaning.",
          pairs:[
            ["P(A and B)", "Both A and B happen", "A joint probability: an inside cell of a two-way table ÷ the grand total."],
            ["P(A or B)", "A happens, B happens, or both do", "Use P(A) + P(B) − P(A and B)."],
            [
              "P(A | B)",
              "A happens, among the cases where B happens",
              "A conditional probability: B’s row or column is the new denominator."
            ],
            ["P(not A)", "A doesn’t happen", "The complement: 1 − P(A)."]
          ],
          after:3
        },
        {
          id:"t3u11-l2-x4",
          type:"number",
          q:"A drawer holds 8 batteries, 3 of them dead. Mei takes two at random, without putting the first back. What is the probability that **both** are dead? Give a decimal to three places.",
          answer:0.107,
          tol:0.001,
          unit:"",
          why:"P(first dead) = 3/8. Then 2 dead batteries remain among 7, so P(second dead | first dead) = 2/7. Multiply: 3/8 × 2/7 = 6/56 ≈ 0.107.",
          wrongs:[
            {v:0.141, tol:0.001, why:"0.141 is 3/8 × 3/8, as if the first battery were put back. Without replacement, only 2 dead ones are left among 7."},
            {v:0.375, tol:0.001, why:"0.375 is 3/8, the chance that the first one is dead. Both must be dead."},
            {v:0.75, tol:0.001, why:"0.75 adds 3/8 twice. “Both” needs the multiplication rule."}
          ],
          hint2:"Multiply along the tree: P(first dead) × P(second dead | first dead).",
          after:3
        },
        {
          id:"t3u11-l2-x1",
          type:"number",
          q:"Amara enters a raffle at three separate events. At each she has a 1 in 20 chance of winning, independently. What is the probability that she wins **at least once**? Give a decimal to three places.",
          answer:0.143,
          tol:0.001,
          unit:"",
          why:"P(no win at one event) = 0.95. P(no win at all three) = 0.95³ = 0.857. So P(at least one win) = 1 − 0.857 = 0.143.",
          wrongs:[
            {v:0.15, tol:0.0005, why:"0.15 adds 0.05 three times. That counts the chance of winning twice or three times more than once; use 1 − P(no wins)."},
            {v:0.857, tol:0.001, why:"0.857 is the chance of winning **nothing**. Subtract it from 1."},
            {v:0.000125, tol:0.00001, why:"0.000125 is 0.05³, the chance of winning at **all three** events."}
          ],
          hint2:"Find the chance of no win at all, then use the complement.",
          after:4
        },
        {
          id:"t3u11-l2-x5",
          type:"mcq",
          q:"A café looks at 200 orders (invented). 50 used oat milk, and 20 of those also included cake. Of the 150 orders without oat milk, 60 included cake. What can you say about “oat milk” and “cake”?",
          options:[
            {
              t:"They are independent in these data: 40% of orders include cake, with or without oat milk.",
              ok:true,
              why:"P(cake) = 80/200 = 0.4; P(cake | oat) = 20/50 = 0.4; P(cake | no oat) = 60/150 = 0.4. Knowing about the oat milk doesn’t change the chance of cake."
            },
            {
              t:"They are mutually exclusive, because most oat-milk orders had no cake.",
              why:"Mutually exclusive means they can’t happen together. Here 20 orders had both."
            },
            {
              t:"They are dependent, because 20 is not equal to 60.",
              why:"Raw counts come from groups of different sizes (50 and 150). Compare rates: 20/50 and 60/150 are both 0.4."
            },
            {t:"Oat milk makes people buy cake, because 20 oat-milk orders had cake.", why:"The rates are identical, so there is no link at all here, let alone a cause."}
          ],
          after:5
        },
        {
          id:"t3u11-l2-x6",
          type:"sort",
          q:"Sort each pair of events. (A standard pack has 52 playing cards in 4 suits of 13: hearts, diamonds, clubs and spades. Each suit has one king, so there are 4 kings. Hearts and diamonds are red, so half the cards, 26, are red.)",
          buckets:["Mutually exclusive", "Independent", "Neither: can both happen, but are linked"],
          items:[
            {t:"A single die roll shows 2; the same roll shows 5", b:0, why:"One roll shows one face, so both can’t happen. P(both) = 0."},
            {t:"A randomly chosen adult is under 30; the same adult is over 60", b:0, why:"No one is in both age groups at once."},
            {t:"One coin flip lands heads; a second, separate flip lands heads", b:1, why:"Separate flips don’t affect each other: P(both) = 0.5 × 0.5 = 0.25."},
            {
              t:"A card from a standard 52-card pack is a heart; the same card is a king",
              b:1,
              why:"P(king) = 4/52 = 1/13, and among hearts P(king) = 1/13 too. Knowing it’s a heart doesn’t change the chance of a king."
            },
            {t:"Rain today; rain tomorrow in the same city", b:2, why:"Both can happen, and weather comes in spells, so rain today makes rain tomorrow more likely."},
            {
              t:"First ticket drawn is a winner; second ticket drawn (first not put back) is a winner",
              b:2,
              why:"Both can win, but without replacement the first draw changes what is left: 2/9 instead of 3/10."
            }
          ],
          after:5
        },
        {
          id:"t3u11-l2-x8",
          type:"explain",
          q:"Three backup copies of some files each fail 1 time in 10. Someone says the chance of losing all three is 1 in 1,000. Explain when that is right, and when it badly misleads.",
          model:"Multiplying 1/10 × 1/10 × 1/10 = 1/1,000 is only valid if the failures are independent, meaning one failing doesn’t change the chance of another. If all three copies are kept in one building, a single fire or flood can destroy them together. That shared cause breaks independence, so the real chance of losing everything can be far higher than 1 in 1,000. Keeping copies in separate places, on different systems, makes independence more believable. Multiply chances only when you have a real reason to think the events are independent.",
          points:[
            "Says multiplying is valid only for independent events",
            "Gives a shared cause that breaks independence, such as one building",
            "Concludes the real risk can be much higher than 1 in 1,000",
            "Suggests making the copies more independent, such as separate places"
          ],
          after:6
        }
      ],
      apply:{
        intro:"Use conditional chances on the clinic table and on your own life. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"Make the clinic independent (works on a phone, about 15 minutes)",
            how:[
              "In the Formula Lab practice sheet, type the clinic table with totals as in Lesson 4, Your turn 2 (B2 552, C2 48, B3 340, C3 60, with totals in row 4 and column D).",
              "In F2 type `=C2/D2` for P(missed | reminder) (0.08) and in F3 type `=C3/D3` for P(missed | none) (0.15). In F4 type `=C2/C4` for P(reminder | missed) (0.444).",
              "In F5 type `=D2*C4/D4`: the count of reminded-and-missed appointments you would expect if the two were independent (64.8). Compare it with the 48 in C2.",
              "Now change C2 to 90 and B2 to 510 (still 600 reminders). F2 and F3 should both show 0.15, and F5 should equal C2 (90). In this version, missing is independent of the reminder."
            ],
            write:"F2… F3… F4… Expected if independent… What changed when I edited the table…"
          },
          {
            t:"Draw a tree from your own records (works on a phone or on paper, about 20 minutes)",
            how:[
              "Choose a two-step situation you can count. For example: did it rain on a commute day (yes/no), then were you late (yes/no)? Or did a plant get fertilizer, then did it flower?",
              "Use at least 20 past cases from a diary, your photos or memory. Count each of the four paths. If you can’t find 20, keep a short daily note and finish this task later, when you have them.",
              "Draw the tree with counts at the ends and conditional proportions on the branches.",
              "Is “late” independent of “rain” in your data? Compare P(late | rain) with P(late | no rain), and say why a small sample might mislead you."
            ],
            write:"My four counts… P(late | rain)… P(late | no rain)… Independent?…"
          }
        ],
        proof:"A sheet with conditional probabilities and an expected count for the clinic, an edited version where the events are independent, and a tree of your own."
      }
    },
    {
      id:"t3u11-l3",
      title:"Random variables and expected value",
      minutes:85,
      hook:{
        q:"A charity raffle sells 1,000 tickets at 5 each, with one prize of 2,000. On average, what is one ticket worth to the buyer, after paying for it?",
        options:["+2: the prize is bigger than the price", "0: a raffle is fair", "−3", "−5: you lose what you paid"],
        answer:2,
        reveal:"**−3.** Each ticket has a 1 in 1,000 chance of winning 2,000. That is worth 2,000 ÷ 1,000 = 2 on average. Take away the 5 it cost, and a ticket is worth −3 on average. That long-run average is the **expected value**. (The charity keeps the other 3,000, which is the point of a charity raffle.) This lesson shows how to calculate expected values for any table of chances."
      },
      goals:[
        "Tell discrete from continuous random variables, and write a probability distribution as a table",
        "Calculate an expected value by hand, with SUMPRODUCT and in R, and read it as a long-run average",
        "Use expected value to judge games and lotteries, including the house edge"
      ],
      read:[
        {
          book:"ostat",
          where:"Chapter 4, Section 4.1 “Probability Distribution Function (PDF) for a Discrete Random Variable” and Section 4.2 “Mean or Expected Value and Standard Deviation”",
          note:"Section 4.2 has several worked games and a table method for expected values."
        },
        {book:"openintro", where:"Chapter 3, Section 3.4 “Random variables” (3.4.1 “Expectation”)"}
      ],
      learn:[
        {
          h:"Numbers that come from chance",
          body:[
            {lead:"Lessons 1 to 5 asked whether events happen. Often the question is “how many?” or “how much?”"},
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Everything **works on a phone**: the Formula Lab practice sheet and the Data Lab.",
            "A [[random-variable|random variable]] is a number whose value depends on chance. Examples are the number of heads in 10 flips, the number of customers in the next hour, the minutes a delivery takes, and the money you win or lose on a bet. Textbooks name it with a capital letter, such as X. They write its possible values with small letters, such as x.",
            {
              list:[
                "A [[discrete-variable|discrete]] random variable has separate values you can list, usually counts: 0, 1, 2, 3…",
                "A [[continuous-variable|continuous]] random variable can take any value in a range, such as a time or a weight. Lesson 11 handles those."
              ]
            },
            "A discrete random variable is described by its [[probability-distribution|probability distribution]] (Lesson 1). That is a list of every possible value with its probability. Each probability is between 0 and 1, and together they add up to exactly 1.",
            "A small bakery recorded how many custom cakes were ordered per day over 200 days (invented data). It uses the shares as probabilities:",
            {
              table:[
                ["Cakes ordered (x)", "Probability P(x)"],
                ["0", "0.10"],
                ["1", "0.25"],
                ["2", "0.35"],
                ["3", "0.20"],
                ["4", "0.10"],
                ["Total", "1.00"]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 262\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Custom cakes ordered in a day</text><path class=\"d-ink\" d=\"M16 196 L324 196\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"30\" y=\"156\" width=\"48\" height=\"40\" stroke-width=\"1.5\"/><text class=\"s\" x=\"54\" y=\"150\" text-anchor=\"middle\">0.10</text><text x=\"54\" y=\"214\" text-anchor=\"middle\">0</text><rect class=\"d-lup\" x=\"90\" y=\"96\" width=\"48\" height=\"100\" stroke-width=\"1.5\"/><text class=\"s\" x=\"114\" y=\"90\" text-anchor=\"middle\">0.25</text><text x=\"114\" y=\"214\" text-anchor=\"middle\">1</text><rect class=\"d-lup\" x=\"150\" y=\"56\" width=\"48\" height=\"140\" stroke-width=\"1.5\"/><text class=\"s\" x=\"174\" y=\"50\" text-anchor=\"middle\">0.35</text><text x=\"174\" y=\"214\" text-anchor=\"middle\">2</text><rect class=\"d-lup\" x=\"210\" y=\"116\" width=\"48\" height=\"80\" stroke-width=\"1.5\"/><text class=\"s\" x=\"234\" y=\"110\" text-anchor=\"middle\">0.20</text><text x=\"234\" y=\"214\" text-anchor=\"middle\">3</text><rect class=\"d-lup\" x=\"270\" y=\"156\" width=\"48\" height=\"40\" stroke-width=\"1.5\"/><text class=\"s\" x=\"294\" y=\"150\" text-anchor=\"middle\">0.10</text><text x=\"294\" y=\"214\" text-anchor=\"middle\">4</text><path class=\"d-gold\" d=\"M171 220 L160 240 L182 240 Z\" stroke-width=\"2\"/><text class=\"s\" x=\"189\" y=\"236\">balance point:</text><text class=\"s\" x=\"189\" y=\"252\">expected value 1.95</text><text class=\"s\" x=\"54\" y=\"236\" text-anchor=\"middle\">number of</text><text class=\"s\" x=\"54\" y=\"252\" text-anchor=\"middle\">cakes</text></svg>",
              alt:"A bar chart of the cake distribution: 0 cakes 0.10, 1 cake 0.25, 2 cakes 0.35, 3 cakes 0.20, 4 cakes 0.10. A small triangle under the axis at 1.95 marks the balance point, labeled expected value 1.95.",
              cap:"The expected value is where the chart would balance if the bars were weights on a ruler."
            }
          ]
        },
        {
          h:"Expected value: the long-run average",
          body:[
            "The [[expected-value|expected value]] of a random variable is the average value you would get over a very long run of repeats. It is written E(X), or μ (the Greek letter mu, said “mew”). To find it, multiply each value by its probability, then add up the results:",
            {
              ex:"E(X) = Σ x × P(x)   (Σ means “add up”)\n\n0 × 0.10 = 0.00\n1 × 0.25 = 0.25\n2 × 0.35 = 0.70\n3 × 0.20 = 0.60\n4 × 0.10 = 0.40\n           ────\nE(X)     = 1.95 cakes per day",
              label:"Worked example",
              mono:true
            },
            "Why does that work? Over 100 typical days you would expect about 10 days with 0 cakes, 25 with 1, 35 with 2, 20 with 3 and 10 with 4. That is 0 + 25 + 70 + 60 + 40 = 195 cakes in 100 days, or 1.95 a day. An expected value is a [[weighted-mean|weighted mean]] of the values, with the probabilities as the weights. The law of large numbers (Lesson 2) says the real average settles near it.",
            {
              list:[
                "**It isn’t the most likely value.** The most likely day has 2 cakes.",
                "**It needn’t be a possible value.** No day has 1.95 cakes. It is an average, like “1.8 children per family”.",
                "**It is the balance point** of the distribution, as the chart shows."
              ]
            },
            "In a spreadsheet, put the values in A2:A6 and the probabilities in B2:B6. Then `=SUMPRODUCT(A2:A6,B2:B6)` multiplies each pair and adds them up: 1.95. SUMPRODUCT works in Excel, Google Sheets, LibreOffice Calc, Numbers and the Formula Lab.",
            "In R, multiplying two vectors multiplies them pair by pair. So `sum(x * p)` is the whole formula:",
            {code:"x <- c(0, 1, 2, 3, 4)\np <- c(0.10, 0.25, 0.35, 0.20, 0.10)\nsum(p)\nx * p\nmu <- sum(x * p)\nmu", lang:"r", label:"Expected value in R"},
            {ex:"[1] 1\n[1] 0.00 0.25 0.70 0.60 0.40\n[1] 1.95", label:"Output", mono:true},
            "`sum(p)` checks that the probabilities add up to 1. `x * p` shows the five products, the same as the worked example. `mu <- sum(x * p)` stores their total, and `mu` prints it."
          ]
        },
        {
          h:"Your turn: expected value in the sheet",
          body:[
            {h:"Your turn 1 · works on a phone · about 10 minutes"},
            "Read the steps first, then open the Formula Lab practice sheet with the link under them and tap **Clear the sheet**. In A1 type `Cakes` and in B1 type `P`. Type 0 to 4 in A2:A6 and 0.10, 0.25, 0.35, 0.20, 0.10 in B2:B6. Then:",
            {ex:"B7: =SUM(B2:B6)\nD1: =SUMPRODUCT(A2:A6,B2:B6)", label:"Type this", mono:true},
            {lab:"practice", t:"Your turn 1: expected cakes per day (practice sheet)"},
            {ex:"B7: 1\nD1: 1.95", label:"Expected result", mono:true},
            "Now a festival week: change B2:B6 to 0.05, 0.15, 0.30, 0.30, 0.20. B7 should still be 1, and D1 should show 2.45: busier days push the balance point to the right."
          ]
        },
        {
          h:"Your turn: expected value in R",
          body:[
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "In the R scratchpad, type the six lines of R above and run them. Check your output. Then change `p` to the festival-week probabilities and run again: the last line should be `[1] 2.45`.",
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"}
          ]
        },
        {
          h:"Fair games and the house edge",
          body:[
            "When the random variable is money won or lost, its expected value says what a bet is worth on average. A game is **fair** if its expected value is 0.",
            "Take a European-style roulette wheel: 37 pockets, of which 18 are red. A bet of 1 on red wins 1 if red comes up and loses the 1 otherwise:",
            {
              ex:"Bet 1 on red:\nE(gain) = (+1) × 18/37 + (−1) × 19/37\n        = −1/37 ≈ −0.027\n\nBet 1 on one number (pays 35 to 1):\nE(gain) = (+35) × 1/37 + (−1) × 36/37\n        = −1/37 ≈ −0.027",
              label:"Worked example",
              mono:true
            },
            "Both bets lose about 2.7% of the stake on average. That built-in negative expected value is the [[house-edge|house edge]]. American-style wheels add a second green pocket (38 in all), which nearly doubles it to 2/38 ≈ 5.3%. In R, the bet on red is `x <- c(1, -1)`, `p <- c(18, 19) / 37` and `sum(x * p)`, which prints −0.02702703.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "At a fair, you pay 2 to spin a wheel. One spin in 5 wins a prize of 8 (you don’t get your 2 back). Work out your expected **gain** per game, after paying. Then compare with the answer on the next card.",
            {ex:"Hint: average prize per spin − price", label:"Your turn 3", mono:true}
          ]
        },
        {
          h:"Lotteries: the price of hope",
          body:[
            {h:"Answer to Your turn 3"},
            {ex:"Average prize per spin = 8 × 1/5 = 1.60\nExpected gain          = 1.60 − 2 = −0.40 per game", label:"Answer", mono:true},
            "Over 100 games you would pay 200 and win about 20 prizes worth 160, losing about 40. If you got +6, you used the gain on a win (8 − 2) without weighting it by its chance.",
            "Lotteries work the same way. Here is an **invented**, simplified lottery: pick 6 numbers from 49; a ticket costs 2; matching all 6 wins 5,000,000 and matching exactly 3 wins 10. There are 13,983,816 equally likely sets of 6 numbers. The chance of matching exactly 3 is about 0.01765, roughly 1 in 57. (It comes from counting the ways to match exactly 3 of the 6; you don’t need to do that count here.)",
            {
              ex:"Jackpot: 5,000,000 × 1/13,983,816\n           ≈ 0.3576\nThree:     10 × 0.01765 ≈ 0.1765\nPrizes on average       ≈ 0.5341\nE(gain) = 0.5341 − 2    ≈ −1.47\n          per ticket",
              label:"An invented lottery",
              mono:true
            },
            "Real lotteries have more prize levels and jackpots that change, but the pattern is typical: on average, a large share of the ticket price isn’t paid back. That doesn’t make playing silly for everyone, since people buy fun and hope. Expected value tells you the price of that hope.",
            {key:"Expected value = each value × its probability, all added up. It is the long-run average over many repeats, not a prediction for one."}
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l3-x1",
          type:"number",
          q:"Over a long season, a soccer team’s goals per match have this distribution (invented): 0 goals 0.25, 1 goal 0.35, 2 goals 0.25, 3 goals 0.15. What is the expected number of goals per match?",
          answer:1.3,
          tol:0.001,
          unit:"goals",
          why:"E(X) = 0 × 0.25 + 1 × 0.35 + 2 × 0.25 + 3 × 0.15 = 0 + 0.35 + 0.50 + 0.45 = 1.30 goals per match.",
          wrongs:[
            {v:1.5, tol:0.001, why:"1.5 is the plain average of the values 0, 1, 2 and 3. They aren’t equally likely, so weight each by its probability."},
            {v:1, tol:0.001, why:"1 is the most likely number of goals (0.35). The expected value is the long-run average, which here is a little higher."},
            {v:0.25, tol:0.001, why:"0.25 is the average of the four probabilities. Multiply each value by its probability, then add."}
          ],
          hint2:"Multiply each number of goals by its probability, then add the four results.",
          after:3
        },
        {
          id:"t3u11-l3-x2",
          type:"mcq",
          q:"The team’s expected number of goals per match is 1.3. What does that mean?",
          options:[
            {
              t:"Over many matches, the team averages about 1.3 goals per match.",
              ok:true,
              why:"An expected value is a long-run average. Over 40 matches you would expect about 52 goals, with every single match ending 0, 1, 2 or 3."
            },
            {t:"The team will probably score 1.3 goals in its next match.", why:"No match can end with 1.3 goals. The expected value describes many matches, not one."},
            {t:"1.3 goals is the most common result.", why:"The most common result is 1 goal. The expected value is a weighted average, not the mode."},
            {t:"The team scores at least 1.3 goals in exactly half its matches.", why:"That would describe a median. Here the team scores 2 or more in 40% of matches."}
          ],
          after:3
        },
        {
          id:"t3u11-l3-x3",
          type:"number",
          q:"At a school fair, you pay 1 to roll a die. If it shows 6 you receive 4 (and nothing otherwise). What is your expected **gain** per game, after paying? Give a decimal to two places. (A loss is a negative gain: tap ± for a minus sign.)",
          answer:-0.33,
          tol:0.005,
          unit:"",
          why:"You receive 4 with probability 1/6, so you get back 4 ÷ 6 ≈ 0.67 on average. Subtract the 1 you paid: 0.67 − 1 = −0.33 per game.",
          wrongs:[
            {v:0.67, tol:0.005, why:"0.67 is what you get back on average. The question asks for the gain after paying the 1."},
            {v:0.33, tol:0.005, why:"Right size, wrong sign: on average you lose 0.33 per game, so the gain is −0.33."},
            {v:3, tol:0.005, why:"3 is your gain when you win (4 − 1). You win only 1 time in 6."},
            {v:-1, tol:0.005, why:"−1 is what you lose on a game with no 6. Average over both outcomes."}
          ],
          hint2:"Average amount received = 4 × 1/6. Then subtract the cost.",
          after:5
        },
        {
          id:"t3u11-l3-x4",
          type:"sort",
          q:"Sort each bet by its expected value for **you**.",
          buckets:["Positive for you", "Zero (fair)", "Negative for you"],
          items:[
            {t:"A friend pays you 3 if a die shows 1 or 2; you pay 1 otherwise", b:0, why:"3 × 2/6 − 1 × 4/6 = 1 − 0.67 = +0.33 per game."},
            {t:"Pay 2 to roll a die; receive 12 if it shows 6", b:1, why:"You get back 12 × 1/6 = 2 on average, exactly the price. Expected gain 0."},
            {t:"Pay 1 to flip a fair coin; receive 2 on heads", b:1, why:"2 × 1/2 = 1 back on average, the same as the price."},
            {t:"Bet 1 on red at European-style roulette", b:2, why:"18/37 − 19/37 = −1/37 ≈ −0.027: the house edge."},
            {t:"Pay 5 for one of 1,000 raffle tickets with a single 2,000 prize", b:2, why:"2,000 ÷ 1,000 − 5 = −3 per ticket."},
            {t:"Receive 5 if a die shows 6, pay 0.50 otherwise", b:0, why:"5 × 1/6 − 0.50 × 5/6 = 0.83 − 0.42 = +0.42 per game."}
          ],
          after:5
        }
      ],
      apply:{
        intro:"Expected values for a real choice. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"Your own expected value table (works on a phone, about 15 minutes)",
            how:[
              "Pick something you can count per day or per week: messages from one friend, buses you catch, cups of coffee. Estimate how often each count happens, as probabilities that add up to 1. For example 0: 0.2, 1: 0.5, 2: 0.3.",
              "Put the values in column A and the probabilities in column B of the Formula Lab practice sheet. Check `=SUM(B2:B6)` (or however many rows you used) is 1.",
              "Find the expected value with SUMPRODUCT. Then check it in R with `sum(x * p)`.",
              "Write one sentence that says what the expected value means, using the words “on average”."
            ],
            write:"My values and probabilities… E(X)… What it means…"
          },
          {
            t:"The expected value of something real (works on a phone, about 15 minutes)",
            how:[
              "Find a real raffle, prize draw or competition whose rules list the prizes and the number of tickets or entries. Charity raffles and community draws often publish them. Or use a warranty you have been offered.",
              "Calculate the expected value per ticket, or the expected repair cost against the price, using your best estimate of the chances.",
              "Write two sentences: what the expected value says, and what it leaves out (how much a loss would hurt, the fun of playing). Lesson 7 looks at that second part."
            ],
            write:"Prizes and chances… Expected value… What it leaves out…"
          }
        ],
        proof:"A table of your own with E(X) worked out in a sheet and in R, and an expected value for a real raffle, draw or warranty."
      }
    },
    {
      id:"t3u11-l9",
      title:"Spread, insurance and many repeats",
      minutes:85,
      hook:{
        q:"Two roulette bets both lose about 2.7% of the stake on average: 1 on red, or 1 on a single number (which pays 35 to 1). Which gives the wilder ride?",
        options:[
          "The bet on red",
          "The bet on a single number",
          "They are the same, because the averages are the same",
          "You can’t say without playing"
        ],
        answer:1,
        reveal:"**The single number.** A bet on red wins or loses 1, almost an even chance each time. A bet on one number almost always loses 1, but now and then wins 35. The averages match; the spread is very different. This lesson measures spread with the standard deviation, shows why insurance can make sense, and explains why casinos are so sure of their profits."
      },
      goals:[
        "Calculate the variance and standard deviation of a random variable, by hand and in R",
        "Explain insurance as paying for less spread",
        "Use the rules for totals: expected total n × μ and SD of the total σ × √n",
        "Simulate many bets in R with sample() and its prob argument"
      ],
      read:[
        {book:"ostat", where:"Chapter 4, Section 4.2 “Mean or Expected Value and Standard Deviation”"},
        {book:"openintro", where:"Chapter 3, Section 3.4.2 “Variability in random variables” and 3.4.3 “Linear combinations of random variables”"}
      ],
      learn:[
        {
          h:"Same average, different spread",
          body:[
            {lead:"Expected value says where results balance. It says nothing about how far single results swing."},
            "**Time for this lesson:** about 25 minutes of reading and about 60 minutes of practice. Everything **works on a phone**: the Data Lab, the Formula Lab practice sheet and your calculator.",
            "Unit 5 measured the spread of data with the [[standard-deviation|standard deviation]] (SD): the typical distance of values from their mean. A random variable has an SD too, written σ (the Greek letter sigma). It is worked out in the same way, with probabilities in place of counts:",
            {
              ol:[
                "Find each value’s gap from the expected value μ.",
                "Square each gap, so that gaps below and above both count as positive.",
                "Weight each squared gap by its probability and add them up. This total is the **variance**.",
                "Take the square root of the variance. That is the SD, back in the original units."
              ]
            },
            {
              ex:"σ = √( Σ (x − μ)² × P(x) )\n\nCakes (μ = 1.95):\nx  (x − μ)²  × P(x)\n0  3.8025 × 0.10 = 0.380250\n1  0.9025 × 0.25 = 0.225625\n2  0.0025 × 0.35 = 0.000875\n3  1.1025 × 0.20 = 0.220500\n4  4.2025 × 0.10 = 0.420250\n                  ─────────\nvariance        = 1.247500\nσ = √1.2475 ≈ 1.12 cakes",
              label:"Worked example",
              mono:true
            },
            "So the bakery should plan for about 2 cakes a day, but with an SD of 1.12 it should be ready for anything from 0 to 4. In R, `sqrt()` takes a square root, and the whole formula fits on one line:",
            {
              code:"x <- c(0, 1, 2, 3, 4)\np <- c(0.10, 0.25, 0.35, 0.20, 0.10)\nmu <- sum(x * p)\n(x - mu)^2 * p\nsqrt(sum((x - mu)^2 * p))",
              lang:"r",
              label:"SD of a random variable in R"
            },
            {ex:"[1] 0.380250 0.225625 0.000875 0.220500 0.420250\n[1] 1.116915", label:"Output", mono:true},
            "For the two roulette bets, the same code gives SDs of about **1.00** (red) and **5.84** (single number): the same average loss, very different rides.",
            {h:"Your turn 1 · works on a phone · about 10 minutes"},
            "In the R scratchpad, type and run the five lines above. Then work out the SD of the bet on a single number. Replace the first two lines with these and run again:",
            {code:"x <- c(35, -1)\np <- c(1, 36) / 37", lang:"r", label:"Type this"},
            {ex:"[1] 33.1592601  0.9210906\n[1] 5.837838", label:"Expected output", mono:true},
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"},
            "The first line of output is the two weighted squared gaps. Almost all the variance comes from the rare win of 35."
          ]
        },
        {
          h:"Insurance: paying for less spread",
          body:[
            "Insurance turns expected value around. Suppose (invented figures) phone insurance costs 60 a year, and there is a 5% chance in a year that the phone needs a 600 repair.",
            {
              table:[
                ["Choice", "Expected cost", "Spread (SD)", "Worst case"],
                ["No insurance", "0.05 × 600 = 30", "about 131", "600"],
                ["Insurance", "60 for sure", "0", "60"]
              ]
            },
            "On average, insurance costs more: 60 against 30. The insurer expects to keep the difference, which pays for its running costs and profit. So why buy it? Because it removes the spread. If a sudden 600 bill would be hard to pay, swapping it for a certain 60 can be a sensible choice, even though it loses money on average. If you could easily cover 600, going without may suit you better.",
            {
              key:"Expected value tells you what happens on average over many repeats. When you only get one try, and a bad outcome would really hurt, the spread matters too."
            },
            {h:"Your turn 2 · works on a phone · about 5 minutes"},
            "Screen insurance for a tablet costs 40 a year. You estimate a 10% chance of a 250 screen repair in a year. Work out the expected repair cost without insurance, and how much more insurance costs on average. Then compare with the answer on the next card.",
            {ex:"a) Expected repair cost without insurance\nb) Extra average cost of insuring", label:"Your turn 2", mono:true}
          ]
        },
        {
          h:"Totals of many repeats",
          body:[
            {h:"Answer to Your turn 2"},
            {ex:"a) 0.10 × 250 = 25 a year\nb) 40 − 25 = 15 a year more, on average", label:"Answer", mono:true},
            "You pay 15 a year, on average, to remove a 10% chance of a 250 bill.",
            "One bet is unpredictable. Thousands are not. When many independent repeats are added up, two rules hold. Here n is the number of repeats, μ the expected value of one, and σ the SD of one:",
            {
              ex:"Expected total = n × μ\nSD of the total = σ × √n\n\n√ is the square root: √100 = 10.\nIn a spreadsheet =SQRT(100); in R sqrt(100).",
              label:"Two rules for totals",
              mono:true
            },
            "Why the square root? For independent repeats, the **variances** add up, so the variance of the total is n × σ². Its square root is σ × √n. Ups and downs partly cancel, so the spread grows much more slowly than the total.",
            {
              ex:"An insurer sells 1,000 phone policies like the one above.\nOne policy: expected claim 30, SD about 131.\n\nExpected total = 1,000 × 30 = 30,000\nSD of total    = 131 × √1,000\n               = 131 × 31.6 ≈ 4,140\n\nAbout 95% of years: 30,000 ± 2 × 4,140,\nroughly 21,700 to 38,300 in claims.",
              label:"Worked example: an insurer’s year",
              mono:true
            },
            "For one policy the SD (131) is four times the expected claim (30). For 1,000 policies the SD (4,140) is only about a seventh of the expected total. The insurer can plan; the single customer can’t. Casinos work the same way. Here is a player who bets 1 on red again and again (one bet: μ = −0.027, σ ≈ 1):",
            {
              table:[
                ["Bets", "Expected total", "SD of total", "Chance the player is ahead"],
                ["100", "−2.7", "10.0", "36%"],
                ["1,000", "−27", "31.6", "19%"],
                ["10,000", "−270", "100", "0.3%"]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 300\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Bets of 1 on red: the total after n bets</text><text class=\"s\" x=\"170\" y=\"36\" text-anchor=\"middle\">bar = expected total ± 2 SDs (about 95% of players)</text><path class=\"d-ink\" d=\"M305 50 L305 250\" stroke-width=\"1.5\"/><text class=\"s\" x=\"305\" y=\"266\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"305\" y=\"282\" text-anchor=\"middle\">break even</text><text x=\"12\" y=\"62\">100 bets</text><path class=\"d-lup\" d=\"M293.6 70 L313.6 70 L313.6 90 L293.6 90 Z\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M303.6 66 L303.6 94\" stroke-width=\"3\"/><text class=\"s\" x=\"282\" y=\"114\" text-anchor=\"end\">−3 ± 20</text><text x=\"12\" y=\"128\">1,000 bets</text><path class=\"d-lup\" d=\"M259.9 136 L323.1 136 L323.1 156 L259.9 156 Z\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M291.5 132 L291.5 160\" stroke-width=\"3\"/><text class=\"s\" x=\"252\" y=\"180\" text-anchor=\"end\">−27 ± 63</text><text x=\"12\" y=\"194\">10,000 bets</text><path class=\"d-lup\" d=\"M70.0 202 L270.0 202 L270.0 222 L70.0 222 Z\" stroke-width=\"1.5\"/><path class=\"d-gold\" d=\"M170.0 198 L170.0 226\" stroke-width=\"3\"/><text class=\"s\" x=\"170\" y=\"246\" text-anchor=\"middle\">−270 ± 200</text></svg>",
              alt:"Three horizontal bars on one scale, with a vertical line at 0 (break even) near the right edge. For 100 bets on red, a short bar runs from about −23 to +17 around an expected total of −3, across zero. For 1,000 bets the bar runs from about −90 to +36 around −27, still across zero. For 10,000 bets a long bar runs from about −470 to −70 around −270, entirely to the left of zero.",
              cap:"The expected loss grows with n, the spread only with √n. After 10,000 bets, almost every player is behind."
            },
            "Over 100 bets the expected loss is small next to the spread, so about a third of players come out ahead. Over 10,000, the expected loss (270) is almost three SDs below zero, and almost nobody is ahead. For the casino, which takes millions of bets, the result is close to certain."
          ]
        },
        {
          h:"Your turn: 400 bets on one number",
          body:[
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "A player makes 400 bets of 1 on a single number (one bet: μ = −1/37, σ = 5.84). In R or the practice sheet, work out:",
            {code:"400 * -1/37\n5.84 * sqrt(400)", lang:"r", label:"Type this"},
            {ex:"[1] -10.81081\n[1] 116.8", label:"Expected output", mono:true},
            "The expected loss (about 11) is tiny next to the SD of the total (about 117). After 400 such bets, plenty of players are still ahead: single-number bets are a much wilder ride than bets on red."
          ]
        },
        {
          h:"Simulate 10,000 bets in R",
          body:[
            "A simulation shows the same thing without formulas. `sample()` can draw with chances you choose, using its `prob` argument:",
            {code:"set.seed(4)\nspins <- sample(c(1, -1), 10000, replace = TRUE, prob = c(18, 19) / 37)\nmean(spins)\nsum(spins)", lang:"r", label:"10,000 bets on red"},
            {ex:"[1] -0.0276\n[1] -276", label:"Output", mono:true},
            {
              list:[
                "`c(1, -1)` are the two results of one bet: win 1 or lose 1.",
                "`prob = c(18, 19) / 37` gives their chances: 18/37 to win and 19/37 to lose. Without `prob`, both would be 50–50.",
                "`mean(spins)` is the average result per bet, close to −1/37 ≈ −0.027.",
                "`sum(spins)` is the player’s total, close to the expected −270 (the SD of the total is about 100)."
              ]
            },
            {h:"Your turn 4 · works on a phone · about 8 minutes"},
            "Type the four lines in the R scratchpad and run them. Check you see −0.0276 and −276. Then change the seed to 8: the total should be −238. Try three seeds of your own. How many of your players ended ahead after 10,000 bets?",
            "The same square-root pattern runs the other way for **averages**: the average of n independent values has SD σ ÷ √n. Unit 7 calls that the [[standard-error|standard error]], and Lesson 13 of this unit gives you a first look.",
            {
              key:"Totals of many independent repeats are predictable: the expected total grows with n, the SD only with √n. That is why insurers and casinos can plan, and single customers can’t."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l3-x5",
          type:"number",
          q:"A bet pays **+9** with probability 0.1 and **−1** with probability 0.9. Its expected value is 0. What is its standard deviation?",
          answer:3,
          tol:0.01,
          unit:"",
          why:"μ = 0. Squared gaps: (9 − 0)² = 81 and (−1 − 0)² = 1. Weighted: 81 × 0.1 + 1 × 0.9 = 8.1 + 0.9 = 9. That is the variance. σ = √9 = 3.",
          wrongs:[
            {v:9, tol:0.01, why:"9 is the variance (the weighted sum of squared gaps). Take the square root to get back to the original units: 3."},
            {v:0, tol:0.01, why:"An expected value of 0 doesn’t mean no spread. The outcomes are +9 and −1, far from 0."},
            {v:5, tol:0.01, why:"5 is the plain average of the two distances (9 and 1). Square them, weight by probability, add, then take the square root."}
          ],
          hint2:"σ = √( Σ (x − μ)² × P(x) ), with μ = 0.",
          after:0
        },
        {
          id:"t3u11-l3-x6",
          type:"mcq",
          q:"Lucía can buy a 2-year warranty on a washing machine for 90. She estimates a 10% chance of a 500 repair in that time (and no other repairs). Which statement is right?",
          options:[
            {
              t:"The warranty costs 40 more than expected repairs, on average.",
              ok:true,
              why:"0.1 × 500 = 50 < 90. She pays 40 on average to remove a 10% chance of a 500 bill: a trade of average cost for less spread. It is worth it mainly if a 500 bill would be hard for her to pay."
            },
            {
              t:"It is a good deal, because 500 is much more than 90.",
              why:"The 500 happens only 10% of the time. Weighted by its probability, it is worth 50, less than the 90 price."
            },
            {
              t:"Expected value proves she should never buy warranties.",
              why:"Expected value shows the average cost, not whether reducing risk is worth it to her. Spread and her ability to pay matter too."
            },
            {
              t:"The warranty is fair, because the seller takes on all the risk.",
              why:"Fair would mean an expected value of 0 for her. The price (90) is above the expected repair cost (50)."
            }
          ],
          after:3
        },
        {
          id:"t3u11-l3-x8",
          type:"explain",
          q:"Phone insurance costs 60 a year. Without it, there’s a 5% chance in a year of needing a 600 repair. Explain why buying the insurance can be sensible even though it costs more on average.",
          model:"Without insurance the expected cost is 0.05 × 600 = **30**, half the 60 premium, so on average insurance loses money; the insurer keeps the difference. But expected value describes the average over many repeats. You get one year, and the outcome is either 0 or 600: a large spread (an SD of about 131) with a painful worst case. Insurance swaps that spread for a certain 60. If a sudden 600 bill would really hurt, paying for less spread is reasonable; if you could easily cover it, going without may suit you better.",
          points:[
            "Calculates the expected cost without insurance (30)",
            "Says insurance costs more on average",
            "Explains that the spread or worst case matters when you get one try",
            "Says the choice depends on whether you could afford the bad outcome"
          ],
          after:3
        },
        {
          id:"t3u11-l9-x9",
          type:"number",
          q:"A delivery driver’s tips on one day have an expected value of 20 and an SD of 6, independently from day to day. What is the **SD of the total** tips over 25 days?",
          answer:30,
          tol:0.01,
          unit:"",
          why:"SD of a total = σ × √n = 6 × √25 = 6 × 5 = 30. (The expected total is 25 × 20 = 500, so most 25-day totals fall within about 500 ± 60.)",
          wrongs:[
            {v:150, tol:0.01, why:"150 is 6 × 25, which adds up the SDs. For independent days the variances add, so the SD grows with √25 = 5, not 25."},
            {v:1.2, tol:0.01, why:"1.2 is 6 ÷ 5, the SD of the **average** daily tip. The question asks about the total."},
            {v:500, tol:0.01, why:"500 is the expected total (25 × 20). The question asks for its SD."}
          ],
          hint2:"σ × √n, with σ = 6 and n = 25.",
          after:3
        },
        {
          id:"t3u11-l3-x7",
          type:"mcq",
          q:"A casino’s roulette tables take about a million 1-unit bets on red in a month. Each bet has expected value −1/37 for the player. Why is the casino’s monthly result so predictable, when each player’s is not?",
          options:[
            {
              t:"Expected values add, while the SD of the total grows only with the square root of the number of bets.",
              ok:true,
              why:"A million bets: expected total for players about −27,000, SD about 1,000. The edge dominates the chance wobble."
            },
            {
              t:"The wheel corrects itself, so wins and losses even out over the month.",
              why:"Nothing corrects itself; that’s the gambler’s fallacy. Random wobble is swamped, not canceled."
            },
            {t:"Players lose more often as the month goes on.", why:"The chance of red is 18/37 on every spin, early or late."},
            {t:"With a million bets the house edge becomes larger.", why:"The edge per bet stays 1/37. What changes is how small the wobble is compared with the total."}
          ],
          after:4
        }
      ],
      apply:{
        intro:"Build an expected value and SD calculator, then watch totals settle. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"An expected value and SD calculator (works on a phone, about 15 minutes)",
            how:[
              "In the Formula Lab practice sheet, type `Cakes` in A1 and `P` in B1, then 0 to 4 in A2:A6 and 0.10, 0.25, 0.35, 0.20, 0.10 in B2:B6.",
              "In E1 type `=SUMPRODUCT(A2:A6,B2:B6)`. You should see 1.95.",
              "In C1 type `Gap2P`. In C2 type `=(A2-$E$1)^2*B2` (the `^` is on your phone’s symbol keyboard), then type 4 in the **rows** box and tap **Copy down ↓**. The `$` signs keep E1 fixed while the row changes.",
              "In E2 type `=SQRT(SUM(C2:C6))`. You should see about 1.117.",
              "Festival week: change B2:B6 to 0.05, 0.15, 0.30, 0.30, 0.20. The expected value moves to 2.45, but the SD stays at 1.117. That is not a mistake: for these two tables the variance happens to come out the same (1.2475). Moving the balance point to the right doesn’t have to change how far values spread around it."
            ],
            write:"E(X) = … SD = … Festival week: E(X) = … SD = …"
          },
          {
            t:"Ten players, 1,000 bets each (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, type: `spins <- sample(c(1, -1), 1000, replace = TRUE, prob = c(18, 19) / 37)` and, on the next line, `sum(spins)`. Leave out `set.seed()` so each run is new.",
              "Run it 10 times and write down each total. Each run is one player making 1,000 bets on red.",
              "How many of your 10 players ended ahead (a total above 0)? The table in the lesson says about 19% of players are ahead after 1,000 bets, so 1 to 3 of 10 is typical."
            ],
            write:"My 10 totals… Number ahead…"
          }
        ],
        proof:"A sheet that gives E(X) = 1.95 and SD ≈ 1.12 for the cakes, and ten simulated totals of 1,000 bets with the number of players ahead."
      }
    },
    {
      id:"t3u11-l4",
      title:"The binomial distribution: exactly k successes",
      minutes:105,
      hook:{
        q:"A quiz has 10 multiple-choice questions, each with 4 options. Someone guesses every answer at random. Which number of right answers is **most likely**?",
        options:["0", "2", "2.5", "5"],
        answer:1,
        reveal:"**2.** It happens about 28% of the time (0.282), more often than any other number. 2.5 is the **average** number right (10 × 0.25), but nobody gets half a question right. And 5 or more right happens only about 8% of the time. Counts like this follow the **binomial distribution**. This lesson builds it first by simulation, then by counting paths."
      },
      goals:[
        "Check whether a count fits the binomial model, using the four BINS conditions",
        "Simulate a binomial count in R with replicate()",
        "Count paths with C(n, k), by hand and with COMBIN or choose(), and use the binomial formula",
        "Find P(exactly k) with BINOM.DIST(…, FALSE) and dbinom()"
      ],
      read:[
        {
          book:"ostat",
          where:"Chapter 4, Section 4.3 “Binomial Distribution”",
          note:"Uses calculator functions binompdf and binomcdf, which match BINOM.DIST with FALSE and TRUE."
        },
        {book:"openintro", where:"Chapter 4, Section 4.2.1 “Bernoulli distribution” and Section 4.3.1 “The binomial distribution”"}
      ],
      learn:[
        {
          h:"Counting successes: the binomial setting",
          body:[
            {
              lead:"Many questions count how often something happens in a fixed number of tries: right answers when guessing, seeds that sprout, customers who buy, parcels that arrive late."
            },
            "**Time for this lesson:** about 25 minutes of reading and about 80 minutes of practice. Everything **works on a phone**: the Data Lab, the Formula Lab practice sheet and a calculator.",
            "Each single try with two possible outcomes is a [[bernoulli-trial|Bernoulli trial]]. Call the outcome you are counting a **success** and the other a **failure**, even when the “success” is something bad, like a faulty part. The number of successes X in n trials follows a [[binomial-distribution|binomial distribution]] when four conditions hold. A memory aid is **BINS**:",
            {
              ol:[
                "**Binary**: each trial is a success or a failure.",
                "**Independent**: trials don’t affect each other (Lesson 5).",
                "**Number** of trials, n, is fixed in advance.",
                "**Same** probability of success, p, on every trial."
              ]
            },
            "Textbooks write X ~ B(n, p), read “X has a binomial distribution with n trials and success probability p”. Guessing 10 four-option questions gives X ~ B(10, 0.25).",
            {
              table:[
                ["Situation", "Binomial?", "Why"],
                ["Right answers when guessing 10 four-option questions", "Yes", "n = 10, p = 0.25, guesses independent"],
                ["Seeds that sprout out of 20 planted", "Roughly", "If each seed has the same chance and they don’t affect each other"],
                ["Rolling a die until the first 6", "No", "n isn’t fixed: you count rolls, not successes"],
                [
                  "Women among 4 people picked from a group of 6 women and 4 men",
                  "No",
                  "Picking without replacement from a small group changes p each time"
                ],
                ["Total minutes of 10 phone calls", "No", "Not a count of successes"]
              ]
            },
            {
              tip:"Picking without replacement from a **large** population is close enough to independent. Picking 50 people from a city of a million barely changes the chances for the next pick. OpenIntro’s rule of thumb is a sample of under 10% of the population."
            }
          ]
        },
        {
          h:"Simulate first",
          body:[
            "Before any formula, let R guess. One quiz is 10 guesses, each right with probability 0.25. Write 1 for right and 0 for wrong, and use `sample()` with `prob` (Lesson 7):",
            {code:"set.seed(1)\none_quiz <- sample(c(1, 0), 10, replace = TRUE, prob = c(0.25, 0.75))\none_quiz\nsum(one_quiz)", lang:"r", label:"One simulated quiz"},
            {ex:" [1] 0 0 0 1 0 1 1 0 0 0\n[1] 3", label:"Output", mono:true},
            "This guesser got 3 right. To see the whole pattern, repeat the quiz 10,000 times. `replicate(10000, …)` runs the code inside it 10,000 times and keeps every result:",
            {
              code:"set.seed(1)\nright <- replicate(10000, sum(sample(c(1, 0), 10, replace = TRUE, prob = c(0.25, 0.75))))\ntable(right) / 10000\nmean(right)",
              lang:"r",
              label:"10,000 quizzes"
            },
            {
              ex:"right\n     0      1      2      3      4      5      6      7      8 \n0.0498 0.1943 0.2804 0.2517 0.1436 0.0613 0.0158 0.0026 0.0005 \n[1] 2.5081",
              label:"Output",
              mono:true
            },
            {
              list:[
                "The second line is one long line: type it without pressing Enter in the middle. It stores 10,000 quiz scores under `right`.",
                "`table(right)` counts how often each score appeared; dividing by 10,000 turns the counts into shares.",
                "`mean(right)` is the average score, 2.5081: close to 10 × 0.25 = 2.5."
              ]
            },
            {
              table:[
                ["Right answers", "Simulated share", "Exact probability"],
                ["0", "0.0498", "0.0563"],
                ["1", "0.1943", "0.1877"],
                ["2", "0.2804", "0.2816"],
                ["3", "0.2517", "0.2503"],
                ["4", "0.1436", "0.1460"],
                ["5", "0.0613", "0.0584"],
                ["6 or more", "0.0189", "0.0197"]
              ]
            },
            "The simulation is within about one percentage point of the exact values. More runs would bring it closer: the law of large numbers again. The exact column comes from the formula later in this lesson.",
            {h:"Your turn 1 · works on a phone · about 10 minutes"},
            "In the R scratchpad, type the four lines of the 10,000-quiz simulation and run them. Check that your output matches. Then change `set.seed(1)` to `set.seed(2)` and replace the last two lines with `mean(right == 2)`: the share of quizzes with exactly 2 right.",
            {ex:"[1] 0.2793", label:"Expected output with seed 2", mono:true},
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"}
          ]
        },
        {
          h:"Counting paths: three guesses",
          body:[
            "Now the exact answer. Start small: three guesses, each right (R) with probability 0.25 and wrong (W) with probability 0.75. What is the chance of exactly 2 right?",
            {
              fig:"<svg viewBox=\"0 0 340 312\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Three guesses, each right with p = 0.25</text><text class=\"s\" x=\"300\" y=\"52\" text-anchor=\"middle\">R = right</text><text class=\"s\" x=\"300\" y=\"68\" text-anchor=\"middle\">W = wrong</text><circle class=\"d-panel\" cx=\"170\" cy=\"40\" r=\"6\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M170 46 L90 92\" stroke-width=\"1.5\"/><circle class=\"d-sage\" cx=\"90\" cy=\"100\" r=\"9\" stroke-width=\"1.5\"/><text class=\"s\" x=\"90\" y=\"104\" text-anchor=\"middle\">R</text><path class=\"d-ink\" d=\"M170 46 L250 92\" stroke-width=\"1.5\"/><circle class=\"d-panel\" cx=\"250\" cy=\"100\" r=\"9\" stroke-width=\"1.5\"/><text class=\"s\" x=\"250\" y=\"104\" text-anchor=\"middle\">W</text><path class=\"d-ink\" d=\"M90 106 L50 152\" stroke-width=\"1.5\"/><circle class=\"d-sage\" cx=\"50\" cy=\"160\" r=\"9\" stroke-width=\"1.5\"/><text class=\"s\" x=\"50\" y=\"164\" text-anchor=\"middle\">R</text><path class=\"d-ink\" d=\"M90 106 L130 152\" stroke-width=\"1.5\"/><circle class=\"d-panel\" cx=\"130\" cy=\"160\" r=\"9\" stroke-width=\"1.5\"/><text class=\"s\" x=\"130\" y=\"164\" text-anchor=\"middle\">W</text><path class=\"d-ink\" d=\"M250 106 L210 152\" stroke-width=\"1.5\"/><circle class=\"d-sage\" cx=\"210\" cy=\"160\" r=\"9\" stroke-width=\"1.5\"/><text class=\"s\" x=\"210\" y=\"164\" text-anchor=\"middle\">R</text><path class=\"d-ink\" d=\"M250 106 L290 152\" stroke-width=\"1.5\"/><circle class=\"d-panel\" cx=\"290\" cy=\"160\" r=\"9\" stroke-width=\"1.5\"/><text class=\"s\" x=\"290\" y=\"164\" text-anchor=\"middle\">W</text><path class=\"d-ink\" d=\"M50 166 L30 212\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M50 166 L70 212\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M130 166 L110 212\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M130 166 L150 212\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M210 166 L190 212\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M210 166 L230 212\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M290 166 L270 212\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M290 166 L310 212\" stroke-width=\"1.5\"/><rect class=\"d-panel\" x=\"12\" y=\"210\" width=\"36\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"30\" y=\"225\" text-anchor=\"middle\">RRR</text><text x=\"30\" y=\"250\" text-anchor=\"middle\">3</text><rect class=\"d-rose\" x=\"52\" y=\"210\" width=\"36\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"70\" y=\"225\" text-anchor=\"middle\">RRW</text><text x=\"70\" y=\"250\" text-anchor=\"middle\">2</text><rect class=\"d-rose\" x=\"92\" y=\"210\" width=\"36\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"110\" y=\"225\" text-anchor=\"middle\">RWR</text><text x=\"110\" y=\"250\" text-anchor=\"middle\">2</text><rect class=\"d-panel\" x=\"132\" y=\"210\" width=\"36\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"150\" y=\"225\" text-anchor=\"middle\">RWW</text><text x=\"150\" y=\"250\" text-anchor=\"middle\">1</text><rect class=\"d-rose\" x=\"172\" y=\"210\" width=\"36\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"190\" y=\"225\" text-anchor=\"middle\">WRR</text><text x=\"190\" y=\"250\" text-anchor=\"middle\">2</text><rect class=\"d-panel\" x=\"212\" y=\"210\" width=\"36\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"230\" y=\"225\" text-anchor=\"middle\">WRW</text><text x=\"230\" y=\"250\" text-anchor=\"middle\">1</text><rect class=\"d-panel\" x=\"252\" y=\"210\" width=\"36\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"270\" y=\"225\" text-anchor=\"middle\">WWR</text><text x=\"270\" y=\"250\" text-anchor=\"middle\">1</text><rect class=\"d-panel\" x=\"292\" y=\"210\" width=\"36\" height=\"22\" rx=\"4\" stroke-width=\"1.5\"/><text class=\"s\" x=\"310\" y=\"225\" text-anchor=\"middle\">WWW</text><text x=\"310\" y=\"250\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"10\" y=\"268\">number right</text><text class=\"s\" x=\"170\" y=\"288\" text-anchor=\"middle\">Exactly 2 right: 3 paths, each 0.25 × 0.25 × 0.75</text><text x=\"170\" y=\"304\" text-anchor=\"middle\">3 × 0.046875 = 0.140625</text></svg>",
              alt:"A tree with three levels of branches, R for right and W for wrong, ending in eight paths: RRR, RRW, RWR, RWW, WRR, WRW, WWR, WWW. The number right under each is 3, 2, 2, 1, 2, 1, 1, 0. The three paths with exactly 2 right (RRW, RWR, WRR) are highlighted. Below: each has probability 0.25 × 0.25 × 0.75, and 3 × 0.046875 = 0.140625.",
              cap:"Every path with 2 right has the same probability. Count the paths, then multiply."
            },
            "Each path with exactly 2 right has probability 0.25 × 0.25 × 0.75 = 0.046875. The guesses are independent, so you multiply along the path (Lesson 5). There are 3 such paths, so P(X = 2) = 3 × 0.046875 = 0.140625.",
            {key:"Every path with the same number of successes has the same probability. So: count the paths, then multiply by the probability of one path."},
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "Now four guesses, each right with probability 0.25. Use the same method, then compare with the answers on the next card.",
            {
              ex:"a) List the paths with exactly 1 right (such as RWWW).\nb) What is the probability of one such path?\nc) What is P(exactly 1 right)?",
              label:"Your turn 2",
              mono:true
            }
          ]
        },
        {
          h:"The binomial formula",
          body:[
            {h:"Answers to Your turn 2"},
            {
              table:[
                ["Question", "Working", "Answer"],
                ["a) Paths", "The R can be 1st, 2nd, 3rd or 4th", "RWWW, WRWW, WWRW, WWWR: 4 paths"],
                ["b) One path", "0.25 × 0.75 × 0.75 × 0.75", "0.105469"],
                ["c) Exactly 1", "4 × 0.105469", "0.421875"]
              ]
            },
            "For 10 questions, listing paths is too slow. The [[binomial-coefficient|binomial coefficient]] C(n, k), read “n choose k”, counts the ways to choose which k of the n trials are the successes. For 2 right answers out of 10:",
            {
              ex:"C(10, 2): choose 2 of 10 questions\n  10 choices for the first right one\n× 9 choices for the second\n÷ 2, because each pair was counted twice\n    (questions 3 and 7 = questions 7 and 3)\n= 10 × 9 ÷ 2 = 45",
              label:"Counting C(10, 2) by hand",
              mono:true
            },
            "Spreadsheets give it with `=COMBIN(10,2)` and R with `choose(10, 2)`. Both give 45. Then the whole formula is: number of paths × probability of one path.",
            {
              ex:"P(X = k) = C(n, k) × p^k × (1 − p)^(n − k)\n\nGuessing, n = 10, k = 2:\nC(10, 2) = 45\n0.25^2 = 0.0625\n0.75^8 = 0.10011\nP(X = 2) = 45 × 0.0625 × 0.10011\n         = 0.28157 ≈ 0.2816",
              label:"The binomial formula",
              mono:true
            },
            "`^` means “to the power of”: 0.75^8 is eight 0.75s multiplied together, the 8 wrong answers. Type `=0.75^8` in a spreadsheet or `0.75^8` in R. (With 0.75^8 rounded to 0.1001, a calculator gives 0.2815 instead, so keep the extra digits until the end.)",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "In the R scratchpad, type and run:",
            {code:"choose(10, 2)\n0.75^8\nchoose(10, 2) * 0.25^2 * 0.75^8\ndbinom(2, 10, 0.25)", lang:"r", label:"Type this"},
            {ex:"[1] 45\n[1] 0.1001129\n[1] 0.2815676\n[1] 0.2815676", label:"Expected output", mono:true},
            "The last line does the whole formula in one step. `dbinom(2, 10, 0.25)` takes three arguments in this order: number of successes (2), number of trials (10), probability of success (0.25). The `d` stands for “one exact value”."
          ]
        },
        {
          h:"Exactly k in a spreadsheet: BINOM.DIST",
          body:[
            "Spreadsheets have one function for all binomial chances. For **exactly** k successes, its last argument is FALSE:",
            {ex:"Exactly 2 right of 10, p = 0.25  → 0.2816\n=BINOM.DIST(2,10,0.25,FALSE)\ndbinom(2, 10, 0.25)", label:"Spreadsheet and R", mono:true},
            "The first three arguments are in the same order in both: number of successes, number of trials, probability. Lesson 9 shows what TRUE does.",
            {
              list:[
                "**Excel** (2010 and later), **Google Sheets**, **LibreOffice Calc** and the **Formula Lab** all have BINOM.DIST. The older name BINOMDIST works in the three apps too.",
                "**Numbers** has only BINOMDIST: `=BINOMDIST(2,10,0.25,FALSE)`.",
                "Excel requires the fourth argument; Google Sheets lets you leave it out and then assumes FALSE. Always type it, so the formula means the same everywhere."
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 262\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Right answers when guessing 10 questions</text><text class=\"s\" x=\"170\" y=\"34\" text-anchor=\"middle\">(4 options each: p = 0.25)</text><path class=\"d-ink\" d=\"M16 200 L326 200\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"24\" y=\"171.8\" width=\"24\" height=\"28.2\" stroke-width=\"1.2\"/><text class=\"s\" x=\"36\" y=\"217\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"36\" y=\"165.8\" text-anchor=\"middle\">.056</text><rect class=\"d-lup\" x=\"52.4\" y=\"106.1\" width=\"24\" height=\"93.9\" stroke-width=\"1.2\"/><text class=\"s\" x=\"64.4\" y=\"217\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"64.4\" y=\"100.1\" text-anchor=\"middle\">.188</text><rect class=\"d-lup\" x=\"80.8\" y=\"59.2\" width=\"24\" height=\"140.8\" stroke-width=\"1.2\"/><text class=\"s\" x=\"92.8\" y=\"217\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"92.8\" y=\"53.2\" text-anchor=\"middle\">.282</text><rect class=\"d-lup\" x=\"109.2\" y=\"74.9\" width=\"24\" height=\"125.1\" stroke-width=\"1.2\"/><text class=\"s\" x=\"121.2\" y=\"217\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"121.2\" y=\"68.9\" text-anchor=\"middle\">.250</text><rect class=\"d-lup\" x=\"137.6\" y=\"127\" width=\"24\" height=\"73\" stroke-width=\"1.2\"/><text class=\"s\" x=\"149.6\" y=\"217\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"149.6\" y=\"121\" text-anchor=\"middle\">.146</text><rect class=\"d-rose\" x=\"166\" y=\"170.8\" width=\"24\" height=\"29.2\" stroke-width=\"1.2\"/><text class=\"s\" x=\"178\" y=\"217\" text-anchor=\"middle\">5</text><rect class=\"d-rose\" x=\"194.4\" y=\"191.9\" width=\"24\" height=\"8.1\" stroke-width=\"1.2\"/><text class=\"s\" x=\"206.4\" y=\"217\" text-anchor=\"middle\">6</text><rect class=\"d-rose\" x=\"222.8\" y=\"198.5\" width=\"24\" height=\"1.5\" stroke-width=\"1.2\"/><text class=\"s\" x=\"234.8\" y=\"217\" text-anchor=\"middle\">7</text><rect class=\"d-rose\" x=\"251.2\" y=\"199.8\" width=\"24\" height=\"0.6\" stroke-width=\"1.2\"/><text class=\"s\" x=\"263.2\" y=\"217\" text-anchor=\"middle\">8</text><rect class=\"d-rose\" x=\"279.6\" y=\"200\" width=\"24\" height=\"0.6\" stroke-width=\"1.2\"/><text class=\"s\" x=\"291.6\" y=\"217\" text-anchor=\"middle\">9</text><rect class=\"d-rose\" x=\"308\" y=\"200\" width=\"24\" height=\"0.6\" stroke-width=\"1.2\"/><text class=\"s\" x=\"320\" y=\"217\" text-anchor=\"middle\">10</text><text class=\"s\" x=\"250\" y=\"128\" text-anchor=\"middle\">5 or more right:</text><text class=\"s\" x=\"250\" y=\"144\" text-anchor=\"middle\">0.078 in total</text><path class=\"d-ink\" d=\"M250 150 L232 176\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"240\" text-anchor=\"middle\">number of right answers (k)</text></svg>",
              alt:"A bar chart of the number of right answers when guessing 10 questions with p = 0.25. Bar heights: 0 right 0.056, 1 right 0.188, 2 right 0.282, 3 right 0.250, 4 right 0.146, then small bars for 5 to 10. The bars for 5 or more are shaded differently and labeled 0.078 in total.",
              cap:"The whole binomial distribution B(10, 0.25). It is skewed right: most guessers get 1 to 4 right."
            },
            {h:"Your turn 4 · works on a phone · about 12 minutes"},
            "Build the whole distribution in the Formula Lab practice sheet (link below; tap **Clear the sheet** first).",
            {lab:"practice", t:"Your turn 4: the whole binomial table (practice sheet)"},
            {
              ol:[
                "In A1 type `k` and in B1 type `P`. Type 0 to 10 in A2:A12.",
                "In B2 type `=BINOM.DIST(A2,10,0.25,FALSE)` and tap **Enter**. Tap B2 again, type 10 in the **rows** box, then tap **Copy down ↓**. The formula moves down with the rows: B3 uses A3, and so on down to B12.",
                "Tap **+ Row** once to add row 13, then in B13 type `=SUM(B2:B12)`."
              ]
            },
            {ex:"B2 (k = 0): 0.0563\nB4 (k = 2): 0.2816\nB5 (k = 3): 0.2503\nB13: 1", label:"Expected result (rounded)", mono:true},
            "The values match the bar chart. B13 shows 1, because 0 to 10 right covers every possible result."
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l4-x1",
          type:"sort",
          q:"Does each count fit the binomial model (fixed n, two outcomes, independent trials, same p)? (A standard pack has 52 playing cards in 4 suits of 13: hearts, diamonds, clubs and spades. Each suit has one king, so there are 4 kings. Hearts and diamonds are red, so half the cards, 26, are red.)",
          buckets:["Binomial", "Not binomial"],
          items:[
            {t:"Number of heads in 12 flips of a fair coin", b:0, why:"n = 12 fixed, heads or tails, independent flips, p = 0.5 each time."},
            {t:"Number of 6s in 30 rolls of a die", b:0, why:"n = 30, “6” or “not 6”, independent rolls, p = 1/6 every roll."},
            {
              t:"How many of 50 randomly chosen adults in a city of a million support a proposal",
              b:0,
              why:"50 is a tiny share of a million, so picks are close to independent with nearly the same p: binomial is a good model."
            },
            {t:"Number of rolls needed to get the first 6", b:1, why:"The number of trials isn’t fixed; this counts rolls until a success (a geometric distribution)."},
            {
              t:"Number of red cards among 5 cards dealt from one 52-card pack",
              b:1,
              why:"Cards aren’t put back, so after each red card the chance of red changes (26/52, then 25/51…)."
            },
            {t:"Total minutes of 10 phone calls", b:1, why:"A total of times isn’t a count of successes in yes/no trials."}
          ],
          after:0
        },
        {
          id:"t3u11-l4-x9",
          type:"number",
          q:"How many ways are there to choose which 2 of 8 trials are the successes? Work out C(8, 2) by hand.",
          answer:28,
          tol:0,
          unit:"ways",
          why:"8 choices for the first success × 7 for the second = 56. Each pair was counted twice (trials 1 and 5 = trials 5 and 1), so divide by 2: 28. `=COMBIN(8,2)` or `choose(8, 2)` agrees.",
          wrongs:[
            {v:56, tol:0, why:"56 is 8 × 7, which counts every pair twice: once in each order. Divide by 2."},
            {v:16, tol:0, why:"16 is 8 × 2. Multiply 8 by 7 (one trial is already used), then divide by 2."},
            {v:64, tol:0, why:"64 is 8 × 8, which lets the same trial be chosen twice. The second choice has only 7 trials left."}
          ],
          hint2:"8 × 7, then divide by 2.",
          after:3
        },
        {
          id:"t3u11-l4-x2",
          type:"number",
          q:"A courier’s parcels are each late with probability 0.1, independently. In a round of 12 parcels, what is the probability that **exactly 2** are late? Use the Formula Lab, a spreadsheet or the Data Lab, and give a decimal to three places.",
          answer:0.23,
          tol:0.001,
          unit:"",
          why:"P(X = 2) = C(12, 2) × 0.1² × 0.9¹⁰ = 66 × 0.01 × 0.3487 = 0.230. In a spreadsheet: `=BINOM.DIST(2,12,0.1,FALSE)`; in R: `dbinom(2, 12, 0.1)`.",
          wrongs:[
            {v:0.0035, tol:0.0002, why:"0.0035 is 0.1² × 0.9¹⁰, the probability of one particular order (say, the first two late). There are C(12, 2) = 66 such orders."},
            {v:0.889, tol:0.001, why:"0.889 is P(X ≤ 2), which the TRUE version gives (Lesson 9). “Exactly 2” needs FALSE, or dbinom."},
            {v:0.341, tol:0.001, why:"0.341 is P(X ≥ 2), at least 2 late. The question asks for exactly 2."}
          ],
          hint2:"C(12, 2) = 66. Multiply by 0.1² and by 0.9¹⁰.",
          after:4
        },
        {
          id:"t3u11-l4-x10",
          type:"mcq",
          q:"Which formula gives the probability of **exactly 4** heads in 6 flips of a fair coin?",
          options:[
            {t:"`=BINOM.DIST(4,6,0.5,FALSE)`", ok:true, why:"Successes (4), trials (6), probability (0.5), and FALSE for exactly. It gives 0.234."},
            {t:"`=BINOM.DIST(6,4,0.5,FALSE)`", why:"The first two arguments are swapped. Successes come first, then trials."},
            {t:"`=0.5^4`", why:"That is the chance that four particular flips all land heads. It leaves out the two tails, and the 15 different orders: C(6, 4) = 15."},
            {t:"`=COMBIN(6,4)`", why:"That counts the paths (15) but is not a probability. Multiply by the probability of one path, 0.5^6."}
          ],
          after:4
        }
      ],
      apply:{
        intro:"Check the formula against a simulation, and see how the shape changes. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"A simulation in the Formula Lab (works on a phone, about 25 minutes)",
            how:[
              "Open the Formula Lab practice sheet and tap **Clear the sheet**. Tap **+ Column** five times, so the columns run from A to K.",
              "In A1 type `=IF(RAND()<0.25,1,0)`: one guess, 1 if it is right. Tap A1 again, type 49 in the **rows** box and tap **Copy down ↓**. Do the same in B1, C1 and so on up to J1. Now each row holds ten guesses: one quiz. There are 50 rows, so 50 quizzes.",
              "In K1 type `=SUM(A1:J1)`: the right answers on one quiz. Copy it down 49 rows in the same way.",
              "Tap **+ Row** once to add row 51. In K51 type `=COUNTIF(K1:K50,2)/50`: the share of the 50 quizzes with exactly 2 right. Compare it with 0.2816.",
              "Recalculate a few times (type `x` in an empty cell and tap **Enter**). With only 50 quizzes, the share usually stays between about 0.16 and 0.40.",
              "**Bigger version, on a computer**: in Excel or Google Sheets, put the same formulas in A2:J2 and K2 (use `=SUM(A2:J2)`). Select A2:K2 and copy. Click the **Name box** (the small box left of the formula bar), type `A3:K501`, press Enter, then paste. In M2 type `=COUNTIF(K2:K501,2)/500`. With 500 quizzes, the share usually stays between about 0.24 and 0.32. (In LibreOffice use `;` between arguments.)"
            ],
            write:"My simulated shares… How close to 0.2816…"
          },
          {
            t:"How the shape changes (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, type `barplot(dbinom(0:10, 10, 0.25), names.arg = 0:10)` and run it. A bar chart appears below the Output. `0:10` gives all the k values at once, and `names.arg` labels the bars.",
              "Change 0.25 to 0.5 and run again. Then try 0.9. Describe each shape: is it lopsided to the right, symmetric, or lopsided to the left?",
              "Check one bar against your Formula Lab table from Your turn 4."
            ],
            write:"Shape with p = 0.25… 0.5… 0.9…"
          }
        ],
        proof:"A table of P(X = k) for B(10, 0.25) that adds up to 1, simulated shares compared with 0.2816, and three bar charts with their shapes described."
      }
    },
    {
      id:"t3u11-l10",
      title:"Binomial: at most, at least, center and spread",
      minutes:90,
      hook:{
        q:"Someone guesses all 10 questions of a quiz with 4 options each. About how likely is it that they get **at least 5** right?",
        options:["About 8%", "About 6%", "About 25%", "About 92%"],
        answer:0,
        reveal:"**About 8% (0.0781).** “At least 5” means 5, 6, 7, 8, 9 or 10, so you add six bars of the distribution. 6% is roughly the chance of exactly 5 alone, and 92% is the chance of 4 or fewer. This lesson turns phrases like “at least”, “at most” and “fewer than” into the right formula, which is where most binomial mistakes happen."
      },
      goals:[
        "Find P(at most k) with BINOM.DIST(…, TRUE) and pbinom()",
        "Turn “at least”, “more than”, “fewer than” and “between” into the right formula, without the off-by-one slip",
        "Store binomial results in R and solve the Data Lab challenge “Binomial chances”",
        "Use the mean np and SD √(np(1 − p)), and describe the shape of a binomial distribution"
      ],
      read:[
        {book:"ostat", where:"Chapter 4, Section 4.3 “Binomial Distribution”", note:"The worked examples with binomcdf match BINOM.DIST(…, TRUE) and pbinom."},
        {book:"openintro", where:"Chapter 4, Section 4.3.1 “The binomial distribution”"}
      ],
      learn:[
        {
          h:"Cumulative: this many or fewer",
          body:[
            {lead:"Lesson 8 found the chance of exactly k successes. Most real questions ask about a range: at most 4 late parcels, at least 15 seeds sprouting."},
            "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. Everything **works on a phone**: the Data Lab and the Formula Lab practice sheet.",
            "A [[cumulative-probability|cumulative]] probability adds up everything **up to and including** k: P(X ≤ k), read “X is k or less”. In a spreadsheet, the last argument of BINOM.DIST becomes TRUE. In R, the function is `pbinom()`, with the same three arguments as `dbinom()`:",
            {ex:"At most 4 right of 10 (0, 1, 2, 3 or 4)\n  → 0.9219\n=BINOM.DIST(4,10,0.25,TRUE)\npbinom(4, 10, 0.25)", label:"Cumulative: at most k", mono:true},
            "`pbinom` simply adds the `dbinom` bars from 0 to k. You can see that in R. `0:4` makes the vector 0, 1, 2, 3, 4, so `dbinom(0:4, 10, 0.25)` gives five bars at once.",
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "In the R scratchpad, type and run:",
            {code:"pbinom(4, 10, 0.25)\nsum(dbinom(0:4, 10, 0.25))\n0:4", lang:"r", label:"Type this"},
            {ex:"[1] 0.9218731\n[1] 0.9218731\n[1] 0 1 2 3 4", label:"Expected output", mono:true},
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"},
            "The first two lines agree: “at most 4” is the sum of the bars for 0 to 4."
          ]
        },
        {
          h:"From words to formulas",
          body:[
            "Every other range comes from “at most”. Say the question in words as a list of counts first (“5, 6, … or 10”), then pick the row:",
            {
              table:[
                ["The question says", "Counts included", "Spreadsheet", "R"],
                ["exactly k", "k only", "`=BINOM.DIST(k,n,p,FALSE)`", "`dbinom(k, n, p)`"],
                ["at most k (k or fewer)", "0 to k", "`=BINOM.DIST(k,n,p,TRUE)`", "`pbinom(k, n, p)`"],
                ["fewer than k", "0 to k − 1", "`=BINOM.DIST(k-1,n,p,TRUE)`", "`pbinom(k - 1, n, p)`"],
                ["at least k (k or more)", "k to n", "`=1-BINOM.DIST(k-1,n,p,TRUE)`", "`1 - pbinom(k - 1, n, p)`"],
                ["more than k", "k + 1 to n", "`=1-BINOM.DIST(k,n,p,TRUE)`", "`1 - pbinom(k, n, p)`"]
              ]
            },
            {
              ex:"At least 5 (5 to 10)    → 0.0781\n=1-BINOM.DIST(4,10,0.25,TRUE)\n1 - pbinom(4, 10, 0.25)\n\nFrom 2 to 4             → 0.6778\n=BINOM.DIST(4,10,0.25,TRUE)-BINOM.DIST(1,10,0.25,TRUE)\npbinom(4, 10, 0.25) - pbinom(1, 10, 0.25)",
              label:"Worked examples, X ~ B(10, 0.25)",
              mono:true
            },
            "“From 2 to 4” is everything up to 4, minus everything up to 1. That leaves 2, 3 and 4.",
            {
              warn:"**The off-by-one trap.** “At least 5” is everything except 0 to 4, so it is 1 − P(X ≤ **4**). Writing 1 − P(X ≤ 5) gives P(6 or more) = 0.0197 instead of 0.0781. R also has `pbinom(4, 10, 0.25, lower.tail = FALSE)`, which gives P(X > 4), strictly more than 4: so “at least 5” uses 4 there too."
            },
            "Excel (2013 and later) and Google Sheets also have BINOM.DIST.RANGE for “between” questions. The subtraction above works in every app, including the Formula Lab.",
            {h:"Your turn 2 · works on a phone · about 10 minutes"},
            "Hana plants 15 seeds, and each sprouts with probability 0.8, independently. Use the table to write each formula, then work it out in the Data Lab or the Formula Lab. Compare with the answers on the next card.",
            {ex:"a) P(fewer than 12 sprout)\nb) P(more than 13 sprout)\nc) P(at least 12 sprout)", label:"Your turn 2", mono:true}
          ]
        },
        {
          h:"Fewer than, more than, at least",
          body:[
            {h:"Answers to Your turn 2"},
            {
              table:[
                ["Question", "Counts", "Formula", "Answer"],
                ["a) Fewer than 12", "0 to 11", "`pbinom(11, 15, 0.8)`", "0.352"],
                ["b) More than 13", "14, 15", "`1 - pbinom(13, 15, 0.8)`", "0.167"],
                ["c) At least 12", "12 to 15", "`1 - pbinom(11, 15, 0.8)`", "0.648"]
              ]
            },
            "a) and c) add up to 1: “fewer than 12” and “at least 12” are complements (Lesson 4). In a spreadsheet, a) is `=BINOM.DIST(11,15,0.8,TRUE)`."
          ]
        },
        {
          h:"The Binomial chances challenge",
          body:[
            "Now the first real Data Lab challenge of this unit. A seed packet claims that 90% of its seeds sprout, and Ana plants 20. The challenge asks you to **store** three answers with `<-` (Lesson 3), then print one of them. Three tips:",
            {
              list:[
                "The box starts with two note lines (they begin with `#`), then the three names, each followed by `<-`. Finish each of those three lines, then add a fourth line, `at_most_14`, to print it.",
                "Use the names exactly as the task writes them: `exactly_18`, `at_most_14` and `at_least_19`, with underscores.",
                "Store the full values R gives. Round only when you print, if at all."
              ]
            },
            {
              ex:"exactly_18 <- dbinom(18, 20, 0.9)\n…two more lines for at_most_14 and at_least_19…\nat_most_14\n\nExpected output when it is right:\n[1] 0.01125313",
              label:"How your answer starts and ends",
              mono:true
            },
            {lab:"dl-r-binom", t:"Challenge: Binomial chances. Store P(exactly 18), P(at most 14) and P(at least 19) for 20 seeds (works on a phone)"},
            "If Check shows a box without a tick, read its message: the off-by-one in “at least 19” is the most common slip. Use your browser’s Back button to come back here."
          ]
        },
        {
          h:"Center, spread and shape",
          body:[
            "A binomial count has a simple mean and SD (OpenStax, Section 4.3). They are the expected value and SD from Lessons 6 and 7, worked out once and for all for this case:",
            {
              ex:"Mean  μ = n × p\nSD    σ = √( n × p × (1 − p) )\n\nGuessing, n = 10, p = 0.25:\nμ = 2.5 right answers\nσ = √(10 × 0.25 × 0.75)\n  = √1.875 ≈ 1.37",
              label:"Mean and SD",
              mono:true
            },
            {
              list:[
                "**Shape.** With p = 0.5 the distribution is symmetric. With p far from 0.5 and a small n, it is lopsided. When p is below 0.5, the long tail is on the right, as with guessing; when p is above 0.5, it is on the left.",
                "**Large n.** As n grows, the bars form a bell shape. A common check is the **success–failure condition**: n × p ≥ 10 and n × (1 − p) ≥ 10. For n = 100 and p = 0.25, n × p = 25 and n × (1 − p) = 75, so the distribution (mean 25, SD 4.33) looks close to normal. Lesson 13 uses this.",
                "**Shares instead of counts.** Divide by n: the share of successes has mean p and SD √(p(1 − p) ÷ n). For 100 guesses that is 0.25 with SD 0.043. Unit 7 calls this the standard error of a proportion, and it is the basis of a poll’s [[margin-of-error|margin of error]]."
              ]
            }
          ]
        },
        {
          h:"Your turn: check the mean and SD",
          body:[
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "Check the numbers in the box above. In the R scratchpad, type and run:",
            {code:"10 * 0.25\nsqrt(10 * 0.25 * 0.75)\n100 * 0.25\nsqrt(100 * 0.25 * 0.75)", lang:"r", label:"Type this"},
            {ex:"[1] 2.5\n[1] 1.369306\n[1] 25\n[1] 4.330127", label:"Expected output", mono:true},
            "Ten times as many guesses gives ten times the mean, but only about three times the SD (√10 ≈ 3.16): the square-root rule from Lesson 7 again.",
            {key:"Say the counts in words, then choose: exactly → FALSE or dbinom; at most → TRUE or pbinom; at least k → 1 minus “at most k − 1”."}
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l4-x3",
          type:"mcq",
          q:"Same courier: 12 parcels, each late with probability 0.1. Which formula gives the probability that **at least 3** are late?",
          options:[
            {t:"=1-BINOM.DIST(2,12,0.1,TRUE)", ok:true, why:"“At least 3” is everything except 0, 1 and 2, so subtract P(X ≤ 2) from 1. The answer is 0.111."},
            {t:"=1-BINOM.DIST(3,12,0.1,TRUE)", why:"That subtracts P(X ≤ 3), so it gives P(4 or more) = 0.026. The off-by-one trap."},
            {t:"=BINOM.DIST(3,12,0.1,FALSE)", why:"FALSE gives exactly 3 late (0.085), not 3 or more."},
            {t:"=BINOM.DIST(3,12,0.1,TRUE)", why:"TRUE gives P(X ≤ 3), at most 3 (0.974): the opposite end."}
          ],
          after:3
        },
        {
          id:"t3u11-l4-x4",
          type:"number",
          q:"In a taste test, 8 people each choose between two drinks that are actually identical, so each picks drink A with probability 0.5, independently. What is the probability that **6 or more** pick drink A? Use the Formula Lab, a spreadsheet or the Data Lab, and give a decimal to three places.",
          answer:0.145,
          tol:0.001,
          unit:"",
          why:"P(X ≥ 6) = P(6) + P(7) + P(8) = (28 + 8 + 1) ÷ 256 = 37 ÷ 256 ≈ 0.145. In a spreadsheet: `=1-BINOM.DIST(5,8,0.5,TRUE)`; in R: `pbinom(5, 8, 0.5, lower.tail = FALSE)`.",
          wrongs:[
            {v:0.109, tol:0.001, why:"0.109 is P(X = 6) only. “6 or more” also includes 7 and 8."},
            {v:0.035, tol:0.001, why:"0.035 is P(X ≥ 7). That is the off-by-one trap: subtract P(X ≤ 5), not P(X ≤ 6)."},
            {v:0.855, tol:0.001, why:"0.855 is P(X ≤ 5), the complement. Subtract it from 1."}
          ],
          hint2:"1 − P(X ≤ 5), with n = 8 and p = 0.5.",
          after:3
        },
        {
          id:"t3u11-l10-x9",
          type:"mcq",
          q:"12 parcels, each late with probability 0.1. Which R line gives P(**fewer than 3** late)?",
          options:[
            {t:"`pbinom(2, 12, 0.1)`", ok:true, why:"“Fewer than 3” means 0, 1 or 2, so it is “at most 2”. The answer is 0.889."},
            {t:"`pbinom(3, 12, 0.1)`", why:"That is at most 3, which includes exactly 3. “Fewer than 3” stops at 2."},
            {t:"`1 - pbinom(2, 12, 0.1)`", why:"That is 3 or more: the opposite end."},
            {t:"`dbinom(2, 12, 0.1)`", why:"That is exactly 2 only. “Fewer than 3” also includes 0 and 1."}
          ],
          after:3
        },
        {
          id:"t3u11-l4-x5",
          type:"match",
          q:"Match each R call (for 10 trials with p = 0.2) to what it calculates.",
          pairs:[
            ["dbinom(3, 10, 0.2)", "P(exactly 3 successes)", "The d functions give the probability of one exact value."],
            ["pbinom(3, 10, 0.2)", "P(3 or fewer successes)", "The p functions are cumulative: everything up to and including 3."],
            [
              "pbinom(3, 10, 0.2, lower.tail = FALSE)",
              "P(4 or more successes)",
              "lower.tail = FALSE gives P(X > 3), which for counts means 4 or more."
            ],
            ["choose(10, 3)", "The number of ways to pick which 3 of the 10 trials succeed", "The binomial coefficient: 120 here."]
          ],
          after:3
        },
        {
          id:"t3u11-l4-x6",
          type:"number",
          q:"A help line takes 400 calls a week. Each call, independently, has a 0.15 chance of being a complaint. What is the **standard deviation** of the weekly number of complaints? Give one decimal place.",
          answer:7.1,
          tol:0.05,
          unit:"complaints",
          why:"σ = √(n × p × (1 − p)) = √(400 × 0.15 × 0.85) = √51 ≈ 7.1. The mean is 400 × 0.15 = 60, so most weeks have roughly 46 to 74 complaints.",
          wrongs:[
            {v:60, tol:0.05, why:"60 is the mean, n × p. The question asks for the SD."},
            {v:51, tol:0.05, why:"51 is the variance, n × p × (1 − p). Take its square root."},
            {v:0.0179, tol:0.0005, why:"0.0179 is the SD of the **share** of complaints, √(p(1 − p) ÷ n). For the count, use √(np(1 − p))."}
          ],
          hint2:"σ = √(n × p × (1 − p)).",
          after:5
        }
      ],
      apply:{
        intro:"A full cumulative table, and a count from your own life. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"A cumulative column in the Formula Lab (works on a phone, about 15 minutes)",
            how:[
              "Open your table from Lesson 8, Your turn 4 (k in A2:A12, P(X = k) in column B). If you cleared it, type it again.",
              "In C1 type `atmost`. In C2 type `=BINOM.DIST(A2,10,0.25,TRUE)`, then with 10 in the **rows** box tap **Copy down ↓**. C6 (k = 4) should show 0.9219, and C12 should show 1.",
              "Put p in a cell: type 0.25 in E1, and change B2 to `=BINOM.DIST(A2,10,$E$1,FALSE)` and C2 to `=BINOM.DIST(A2,10,$E$1,TRUE)`, then copy each down again. Now change E1 to 0.5: every value updates. Which k now has the biggest bar?",
              "Use the table to answer: with p = 0.5, what is P(at least 7)? (Answer: 1 − C8 = 0.172.)"
            ],
            write:"P(X ≤ 4) with p = 0.25… Biggest bar with p = 0.5… P(at least 7)…"
          },
          {
            t:"A binomial count from your own life (works on a phone, about 15 minutes)",
            how:[
              "Choose something with a yes/no result that repeats: a bus on time, a plant seed sprouting, a free throw going in. Estimate p from past experience, for example “my bus is on time 80% of the time”.",
              "Count the next (or last) 15 tries. That is your X. Counting the next 15 can take days: write down your p now and come back to finish this task later.",
              "In R, work out the chance of a result **this low or lower** if your p were right: `pbinom(X, 15, p)`, with your own numbers in place of X and p. Lesson 10 explains what a small answer means."
            ],
            write:"My p… n = 15… X… P(X or fewer)…"
          }
        ],
        proof:"A cumulative table for a binomial that updates when p changes, the Binomial chances challenge solved in the Data Lab, and a cumulative probability for a count of your own."
      }
    },
    {
      id:"t3u11-l11",
      title:"Does the claim fit? A first taste of testing",
      minutes:80,
      hook:{
        q:"A seed packet says 90% of its seeds sprout. You plant 20 and only 14 sprout. What is the best **first** question to ask?",
        options:[
          "If 90% were true, how often would 14 or fewer sprout?",
          "Is 14 less than 18?",
          "What is 14 ÷ 20?",
          "Were the seeds broken?"
        ],
        answer:0,
        reveal:"**How often would a result this bad happen if the claim were true?** 14 is less than the expected 18, but counts always wobble. The useful question is how surprising 14 would be under the claim. The binomial from Lessons 8 and 9 answers it: only about 1 packet in 90. This way of thinking is the start of every statistical test, and Unit 7 builds on it."
      },
      goals:[
        "Judge a claim by asking how often a result this extreme would happen if the claim were true",
        "Choose the right tail: “this many or fewer” or “this many or more”",
        "Say what a small probability means, and what it doesn’t prove",
        "Name the conditions to check before blaming the claim"
      ],
      read:[
        {book:"ostat", where:"Chapter 4, Section 4.3 “Binomial Distribution”", note:"Background reading: the worked examples that ask whether a result is unusual."},
        {
          book:"openintro",
          where:"Chapter 4, Section 4.3.1 “The binomial distribution”",
          note:"Background reading. Chapter 5 of OpenIntro starts the full story of testing, which Unit 7 covers."
        }
      ],
      learn:[
        {
          h:"Assume the claim, then ask how surprising",
          body:[
            {lead:"A seed packet claims that 90% of its seeds sprout. Ana plants 20, and only 14 sprout. Bad luck, or a false claim?"},
            "**Time for this lesson:** about 15 minutes of reading and about 65 minutes of practice. Everything **works on a phone**: the Data Lab and the Formula Lab practice sheet.",
            "You can’t prove anything from one packet. But you can ask a sharp question: **if the claim were true**, how often would 14 or fewer sprout? If each seed sprouts independently with p = 0.9, then the count is X ~ B(20, 0.9), with mean 20 × 0.9 = 18 and SD √(20 × 0.9 × 0.1) = 1.34.",
            {
              ex:"P(X ≤ 14) = 0.0113\n=BINOM.DIST(14,20,0.9,TRUE)\npbinom(14, 20, 0.9)\n\nAbout 1 packet in 90 would do this badly\nif the claim were true.",
              label:"Worked example",
              mono:true
            },
            {
              fig:"<svg viewBox=\"0 0 340 300\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Seeds that sprout, out of 20,</text><text x=\"170\" y=\"36\" text-anchor=\"middle\">if the 90% claim is true</text><path class=\"d-ink\" d=\"M20 220 L330 220\" stroke-width=\"1.5\"/><rect class=\"d-rose\" x=\"30\" y=\"219.0\" width=\"28\" height=\"1.0\" stroke-width=\"1.5\"/><text x=\"44\" y=\"238\" text-anchor=\"middle\">12</text><rect class=\"d-rose\" x=\"64\" y=\"219.0\" width=\"28\" height=\"1.0\" stroke-width=\"1.5\"/><text x=\"78\" y=\"238\" text-anchor=\"middle\">13</text><rect class=\"d-rose\" x=\"98\" y=\"215.6\" width=\"28\" height=\"4.4\" stroke-width=\"1.5\"/><text x=\"112\" y=\"238\" text-anchor=\"middle\">14</text><rect class=\"d-lup\" x=\"132\" y=\"204.0\" width=\"28\" height=\"16.0\" stroke-width=\"1.5\"/><text x=\"146\" y=\"238\" text-anchor=\"middle\">15</text><rect class=\"d-lup\" x=\"166\" y=\"175.1\" width=\"28\" height=\"44.9\" stroke-width=\"1.5\"/><text x=\"180\" y=\"238\" text-anchor=\"middle\">16</text><text class=\"s\" x=\"180\" y=\"169.1\" text-anchor=\"middle\">0.09</text><rect class=\"d-lup\" x=\"200\" y=\"124.9\" width=\"28\" height=\"95.1\" stroke-width=\"1.5\"/><text x=\"214\" y=\"238\" text-anchor=\"middle\">17</text><text class=\"s\" x=\"214\" y=\"118.9\" text-anchor=\"middle\">0.19</text><rect class=\"d-lup\" x=\"234\" y=\"77.4\" width=\"28\" height=\"142.6\" stroke-width=\"1.5\"/><text x=\"248\" y=\"238\" text-anchor=\"middle\">18</text><text class=\"s\" x=\"248\" y=\"71.4\" text-anchor=\"middle\">0.29</text><rect class=\"d-lup\" x=\"268\" y=\"84.9\" width=\"28\" height=\"135.1\" stroke-width=\"1.5\"/><text x=\"282\" y=\"238\" text-anchor=\"middle\">19</text><text class=\"s\" x=\"282\" y=\"78.9\" text-anchor=\"middle\">0.27</text><rect class=\"d-lup\" x=\"302\" y=\"159.2\" width=\"28\" height=\"60.8\" stroke-width=\"1.5\"/><text x=\"316\" y=\"238\" text-anchor=\"middle\">20</text><text class=\"s\" x=\"316\" y=\"153.2\" text-anchor=\"middle\">0.12</text><path class=\"d-ink\" d=\"M112 210 L112 126\" fill=\"none\" stroke-width=\"1\"/><text class=\"s\" x=\"30\" y=\"100\">14 or fewer (pink): 0.0113,</text><text class=\"s\" x=\"30\" y=\"116\">about 1 packet in 90</text><text class=\"s\" x=\"170\" y=\"262\" text-anchor=\"middle\">number of seeds that sprout</text><text class=\"s\" x=\"170\" y=\"282\" text-anchor=\"middle\">mean 18, SD 1.34</text></svg>",
              alt:"A bar chart of the number of seeds that sprout out of 20 if each sprouts with probability 0.9, for 12 to 20 seeds. The bars rise from almost nothing at 12, 13 and 14 to 0.09 at 16, 0.19 at 17, 0.29 at 18 and 0.27 at 19, then 0.12 at 20. The tiny bars for 12, 13 and 14 are pink, with a label: 14 or fewer, 0.0113, about 1 packet in 90.",
              cap:"Under the claim, 14 or fewer sprouting is far out in the left tail."
            },
            "Ask about **14 or fewer**, not exactly 14. Any single count is fairly unlikely, even the most likely one (18 has a chance of only 0.29). What makes 14 surprising is that it and everything worse together are rare.",
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "In the R scratchpad, type and run:",
            {code:"pbinom(14, 20, 0.9)\npbinom(17, 20, 0.9)", lang:"r", label:"Type this"},
            {ex:"[1] 0.01125313\n[1] 0.3230732", label:"Expected output", mono:true},
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"},
            "The second line is the chance of 17 or fewer. A packet with 17 sprouts is ordinary under the claim: about a third of packets would do that badly."
          ]
        },
        {
          h:"Evidence, not proof",
          body:[
            "So what does 0.0113 tell Ana? A result this bad would be rare if the claim were true. That makes the claim doubtful. It does not prove the claim false: rare things happen, about 1 time in 90 here.",
            "There is a second possibility: one of the BINS conditions (Lesson 8) failed. Old seeds, cold soil or a waterlogged tray could lower p for her seeds only. Seeds sharing one tray aren’t fully independent: one bad tray can spoil many at once. Check the conditions before blaming the claim.",
            "The 0.0113 has a name. It is a [[p-value]]: the chance of a result at least as extreme as the one you saw, if the claim were true. Textbooks call the claim being tested the **null hypothesis**. Unit 7 builds the full method, called a hypothesis test.",
            {
              key:"A small probability under the claim is evidence against the claim, not proof. A large one means the data fit the claim, not that the claim is proved true."
            },
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "A bakery claims that 80% of customers choose its new bread over the old one. In a random sample of 25 customers, 15 choose the new bread. If the claim were true, how often would 15 or fewer choose it? Work it out in R or the Formula Lab, decide what it suggests, then compare with the answer on the next card."
          ]
        },
        {
          h:"Too few or too many?",
          body:[
            {h:"Answer to Your turn 2"},
            {
              ex:"pbinom(15, 25, 0.8)              → 0.0173\n=BINOM.DIST(15,25,0.8,TRUE)\n\nUnder the claim: mean 20, SD 2.\nAbout 1 sample in 58 would do this badly.",
              label:"Answer",
              mono:true
            },
            "15 is well below the expected 20, and a result this low happens less than 2% of the time if the claim is true. That is fairly strong evidence that fewer than 80% of customers prefer the new bread. It isn’t proof, and the sample must really be random.",
            "Which tail you look at depends on the claim and on what you saw. The seed packet and the bakery got **too few** successes, so you asked about “this many or fewer”. Sometimes the worry is **too many**:",
            {
              ex:"A supplier claims 2% of its parts are faulty.\nIn a random sample of 100 parts, 6 are faulty.\nUnder the claim: mean 100 × 0.02 = 2, SD 1.4.\n\nP(6 or more) = 1 − P(5 or fewer)\n=1-BINOM.DIST(5,100,0.02,TRUE)\n1 - pbinom(5, 100, 0.02)   → 0.0155",
              label:"Worked example: too many",
              mono:true
            },
            "“6 or more” is everything except 0 to 5, so subtract P(X ≤ 5). That is the off-by-one rule from Lesson 9.",
            {h:"Your turn 3 · works on a phone · about 6 minutes"},
            "Check the supplier example. In the Data Lab, type and run `1 - pbinom(5, 100, 0.02)`. You should see `[1] 0.01548364`. Then try the wrong version, `1 - pbinom(6, 100, 0.02)`, and see how much smaller it is: it leaves out exactly 6."
          ]
        },
        {
          h:"What a small probability does and doesn’t mean",
          body:[
            "The same few slips cause most mistakes with this kind of reasoning:",
            {
              table:[
                ["People say", "More accurate"],
                ["“0.0113 is the chance the claim is true.”", "It is the chance of data this extreme **if** the claim is true."],
                ["“0.0113 proves the claim false.”", "It is evidence against the claim. Rare results do happen."],
                ["“0.32, so the claim is proved.”", "The data fit the claim. Other values of p could fit them too."],
                ["“Ask about exactly 14.”", "Ask about 14 or fewer: the result and everything more extreme."]
              ]
            },
            "Simulation gives the same answer without any formula. In R, `packets <- replicate(10000, sum(sample(c(1, 0), 20, replace = TRUE, prob = c(0.9, 0.1))))` makes 10,000 packets under the claim. Then `mean(packets <= 14)` is the share that did as badly as Ana’s. With `set.seed(1)` first, it gives 0.0093, close to the exact 0.0113.",
            {
              key:"To judge a claim: assume it is true, work out how often a result at least this extreme would happen, then check the conditions. Small means doubt; it never means proof."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l4-x7",
          type:"mcq",
          q:"A shop’s website claims that 30% of visitors buy something. In a random sample of 50 visitors, only 5 bought. If the claim were true, P(X ≤ 5) = `pbinom(5, 50, 0.3)` = 0.0007. What is the best conclusion?",
          options:[
            {
              t:"The data cast serious doubt on the 30% claim.",
              ok:true,
              why:"A result this low would be very rare if 30% were true (for visitors like these). Under the claim, the expected count is 15 with SD 3.2; 5 or fewer happens about 7 times in 10,000. That is strong evidence against 30%, though not proof."
            },
            {t:"The claim is proved false, because 5 is less than 15.", why:"Any count can occur by chance. A small probability is evidence against the claim, not proof."},
            {
              t:"The claim is probably true, because 0.0007 is very small.",
              why:"The small probability is the chance of data this low **if the claim were true**. Small means the claim fits the data badly."
            },
            {t:"Nothing can be said from a sample of 50.", why:"50 visitors is plenty to see that 5 buyers is far below what a 30% rate would usually give."}
          ],
          after:2
        },
        {
          id:"t3u11-l11-x9",
          type:"number",
          q:"A friend says their coin is fair. You flip it 20 times and get 16 heads. If the coin were fair, what is the probability of **16 or more** heads? Use the Data Lab or the Formula Lab, and give a decimal to three places.",
          answer:0.0059,
          tol:0.0006,
          unit:"",
          why:"16 or more is everything except 0 to 15: `1 - pbinom(15, 20, 0.5)` or `=1-BINOM.DIST(15,20,0.5,TRUE)` = 0.0059, about 6 times in 1,000. That is strong evidence against a fair coin, though not proof.",
          wrongs:[
            {v:0.0013, tol:0.0003, why:"0.0013 is P(17 or more). That is the off-by-one slip: subtract P(X ≤ 15), not P(X ≤ 16)."},
            {v:0.0046, tol:0.0003, why:"0.0046 is P(exactly 16). The question asks about 16 **or more**."},
            {v:0.9941, tol:0.0006, why:"0.9941 is P(15 or fewer). Subtract it from 1."}
          ],
          hint2:"1 − pbinom(15, 20, 0.5).",
          after:2
        },
        {
          id:"t3u11-l4-x8",
          type:"explain",
          q:"A courier claims that 95% of its parcels arrive on time. Of 40 parcels you sent, 34 arrived on time. Explain how a binomial probability helps you judge the claim, and why the result isn’t proof.",
          hint:"Assume the claim is true. How often would 34 or fewer happen?",
          model:"Assume the claim is true and ask how often a result this bad would happen. If each parcel is on time independently with p = 0.95, the number on time out of 40 is binomial, B(40, 0.95), with mean 38. The chance of **34 or fewer** is `pbinom(34, 40, 0.95)` ≈ 0.014, about 1 time in 70. That’s surprising enough to doubt the claim. But it’s evidence, not proof: a rare result can still happen, and the conditions may fail, for example if parcels on one delayed van aren’t independent.",
          points:[
            "Assumes the claim is true and models the count as binomial (n = 40, p = 0.95)",
            "Calculates the chance of 34 or fewer (not exactly 34), about 0.014",
            "Says a small probability is evidence against the claim",
            "Says it isn’t proof, and the independence (BINS) conditions should be checked"
          ],
          after:3
        },
        {
          id:"t3u11-l11-x10",
          type:"mcq",
          q:"A call center claims 95% of calls are answered within a minute. In a random sample of 60 calls, 52 were. If the claim were true, P(52 or fewer) = 0.0098. Which statement is right?",
          options:[
            {
              t:"A result this low would be rare if the claim were true, so the data cast doubt on the claim.",
              ok:true,
              why:"0.0098 is the chance of data at least this bad **if** the claim holds: about 1 sample in 100. That is evidence against 95%, not proof."
            },
            {
              t:"There is a 0.0098 chance that the claim is true.",
              why:"The probability is worked out **assuming** the claim is true. It is the chance of the data, not of the claim."
            },
            {
              t:"The claim is proved false.",
              why:"Rare results do happen, and the sample could break a BINS condition (calls on one busy morning aren’t independent). It is evidence, not proof."
            },
            {
              t:"The probability should be for exactly 52, not 52 or fewer.",
              why:"Any exact count is fairly unlikely. What matters is the result and everything more extreme together."
            }
          ],
          after:3
        }
      ],
      apply:{
        intro:"Test a claim from your own life, and check one by simulation. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"Test a claim you can count (works on a phone, about 20 minutes)",
            how:[
              "Pick a claim with a percentage you can check: “80% of my buses are on time”, “a free throw goes in 70% of the time”, “90% of my plant cuttings root”.",
              "Count the next (or last) 15 to 20 tries. Write n and the number of successes. If you have no past results, start counting now and come back to finish this task later.",
              "If you got fewer than expected, work out P(this many or fewer) with `pbinom()`. If more, work out P(this many or more) with `1 - pbinom(… - 1, …)`.",
              "Write two sentences: how surprising your result is under the claim, and one BINS condition that might not hold."
            ],
            write:"The claim… n… successes… The probability… What it suggests… A condition to check…"
          },
          {
            t:"Check a claim by simulation (works on a phone, about 10 minutes)",
            how:[
              "In the R scratchpad, type: `set.seed(1)`, then `packets <- replicate(10000, sum(sample(c(1, 0), 20, replace = TRUE, prob = c(0.9, 0.1))))`, then `mean(packets <= 14)`. Each goes on its own line.",
              "You should see 0.0093. Compare it with the exact 0.0113.",
              "Change the seed to 2 and run again. Then change `<= 14` to `<= 17`: the answer should be near the exact 0.323."
            ],
            write:"Simulated share with seed 1… seed 2… with 17 or fewer…"
          }
        ],
        proof:"A claim of your own checked with a binomial probability, with an honest note on the conditions, and a simulation that agrees with the exact answer."
      }
    },
    {
      id:"t3u11-l5",
      title:"The normal distribution: probabilities as areas",
      minutes:85,
      hook:{
        q:"A machine fills bags of rice. Their weights are roughly normal, with mean 1,010 g and standard deviation 6 g. The label says 1,000 g. About what share of bags weigh **less than the label**?",
        options:["About 0.5%", "About 5%", "About 16%", "About 32%"],
        answer:1,
        reveal:"**About 5% (4.8%).** 1,000 g is 10 g below the mean: 10 ÷ 6 ≈ 1.67 standard deviations. For a normal distribution, about 4.8% of values are more than 1.67 SDs below the mean. The 68–95–99.7 rule from Unit 5 can only bracket this (somewhere between 2.5% and 16%). This lesson shows how to find the exact area with NORM.DIST or pnorm."
      },
      goals:[
        "Explain why probabilities for a continuous variable are areas under a density curve",
        "Use z-scores and a table of the standard normal to find areas",
        "Find left, right and between areas with NORM.DIST(…, TRUE) and pnorm()",
        "Tell an area from the height of the curve (FALSE in NORM.DIST, dnorm in R)"
      ],
      read:[
        {
          book:"ostat",
          where:"Chapter 5, Section 5.1 “Continuous Probability Functions”; Chapter 6, Section 6.1 “The Standard Normal Distribution” and Section 6.2 “Using the Normal Distribution”",
          note:"OpenStax uses calculator functions such as normalcdf, which match NORM.DIST(…, TRUE)."
        },
        {book:"openintro", where:"Chapter 4, Section 4.1 “Normal distribution” (4.1.3 “Finding tail areas” and 4.1.4 “Normal probability examples”)"}
      ],
      learn:[
        {
          h:"From bars to curves",
          body:[
            {
              lead:"Lessons 6 to 10 had separate values you could list, each with a bar. Weights, times and heights can take any value in a range, so they need a different picture."
            },
            "**Time for this lesson:** about 20 minutes of reading and about 65 minutes of practice. Everything **works on a phone**: the Formula Lab practice sheet, the Data Lab and your calculator.",
            "For a [[continuous-variable|continuous]] variable, the chance of one exact value, such as a bag weighing exactly 1,000.000… g, is 0. What has a probability is a **range**: “under 1,000 g”, or “between 1,000 and 1,020 g”.",
            "Imagine a histogram of millions of bag weights. Make the bars narrower and narrower, and scale them so that their total area is 1. The outline becomes a smooth [[density-curve|density curve]]. OpenStax states the rule in three words: for continuous distributions, **probability = area**.",
            {
              list:[
                "The total area under the curve is 1.",
                "P(a < X < b) is the area under the curve between a and b.",
                "A single point has no area, so P(X < 1,000) and P(X ≤ 1,000) are the same. (For counts in Lesson 9, “<” and “≤” differ; here they don’t.)",
                "The **height** of the curve is not a probability. It only shows where values are most crowded."
              ]
            }
          ]
        },
        {
          h:"The normal curve and z",
          body:[
            "The [[normal-distribution|normal distribution]] from Unit 5 is the most used density curve: symmetric and bell-shaped. It is fully described by its mean μ and its standard deviation σ, and textbooks write X ~ N(μ, σ).",
            "Every normal curve has the same shape, just moved and stretched. A [[z-score|z-score]] undoes the move and the stretch. It says how many SDs a value is from the mean: z = (x − μ) ÷ σ. That turns any normal variable into the [[standard-normal|standard normal]], with mean 0 and SD 1. So an area depends only on z. For the rice, z = (1,000 − 1,010) ÷ 6 = −1.67.",
            {
              fig:"<svg viewBox=\"0 0 340 266\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Bag weights: mean 1,010 g, SD 6 g</text><path class=\"d-rose\" d=\"M22 180 L22 179.5 L23.2 179.4 L24.5 179.4 L25.7 179.3 L26.9 179.3 L28.2 179.2 L29.4 179.1 L30.6 179.1 L31.9 179 L33.1 178.9 L34.3 178.8 L35.6 178.7 L36.8 178.6 L38 178.4 L39.3 178.3 L40.5 178.2 L41.7 178 L43 177.8 L44.2 177.7 L45.4 177.5 L46.7 177.3 L47.9 177 L49.1 176.8 L50.4 176.6 L51.6 176.3 L52.8 176 L54.1 175.7 L55.3 175.4 L56.5 175 L57.8 174.7 L59 174.3 L60.2 173.9 L61.5 173.4 L62.7 173 L63.9 172.5 L65.2 172 L66.4 171.5 L67.6 170.9 L68.9 170.3 L70.1 169.7 L71.3 169 L72.6 168.3 L73.8 167.6 L75 166.8 L76.3 166 L77.5 165.2 L78.7 164.3 L80 163.4 L81.2 162.4 L82.4 161.4 L83.7 160.4 L84.9 159.3 L86.1 158.2 L87.4 157 L88.6 155.8 L89.8 154.5 L91.1 153.2 L92.3 151.9 L93.5 150.5 L94.8 149.1 L96 147.6 L96 180 Z\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M22 179.5 L24.5 179.4 L26.9 179.3 L29.4 179.1 L31.9 179 L34.3 178.8 L36.8 178.6 L39.3 178.3 L41.7 178 L44.2 177.7 L46.7 177.3 L49.1 176.8 L51.6 176.3 L54.1 175.7 L56.5 175 L59 174.3 L61.5 173.4 L63.9 172.5 L66.4 171.5 L68.9 170.3 L71.3 169 L73.8 167.6 L76.3 166 L78.7 164.3 L81.2 162.4 L83.7 160.4 L86.1 158.2 L88.6 155.8 L91.1 153.2 L93.5 150.5 L96 147.6 L98.5 144.5 L100.9 141.2 L103.4 137.8 L105.9 134.2 L108.3 130.4 L110.8 126.6 L113.3 122.5 L115.7 118.4 L118.2 114.2 L120.7 109.9 L123.1 105.5 L125.6 101.2 L128.1 96.8 L130.5 92.4 L133 88.1 L135.5 83.9 L137.9 79.8 L140.4 75.9 L142.9 72.1 L145.3 68.6 L147.8 65.3 L150.3 62.2 L152.7 59.5 L155.2 57 L157.7 54.9 L160.1 53.2 L162.6 51.8 L165.1 50.8 L167.5 50.2 L170 50 L172.5 50.2 L174.9 50.8 L177.4 51.8 L179.9 53.2 L182.3 54.9 L184.8 57 L187.3 59.5 L189.7 62.2 L192.2 65.3 L194.7 68.6 L197.1 72.1 L199.6 75.9 L202.1 79.8 L204.5 83.9 L207 88.1 L209.5 92.4 L211.9 96.8 L214.4 101.2 L216.9 105.5 L219.3 109.9 L221.8 114.2 L224.3 118.4 L226.7 122.5 L229.2 126.6 L231.7 130.4 L234.1 134.2 L236.6 137.8 L239.1 141.2 L241.5 144.5 L244 147.6 L246.5 150.5 L248.9 153.2 L251.4 155.8 L253.9 158.2 L256.3 160.4 L258.8 162.4 L261.3 164.3 L263.7 166 L266.2 167.6 L268.7 169 L271.1 170.3 L273.6 171.5 L276.1 172.5 L278.5 173.4 L281 174.3 L283.5 175 L285.9 175.7 L288.4 176.3 L290.9 176.8 L293.3 177.3 L295.8 177.7 L298.3 178 L300.7 178.3 L303.2 178.6 L305.7 178.8 L308.1 179 L310.6 179.1 L313.1 179.3 L315.5 179.4 L318 179.5\" fill=\"none\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M22 180 L318 180\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M36.8 180 L36.8 185\" stroke-width=\"1\"/><text class=\"s\" x=\"36.8\" y=\"199\" text-anchor=\"middle\">992</text><path class=\"d-ink\" d=\"M81.2 180 L81.2 185\" stroke-width=\"1\"/><text class=\"s\" x=\"81.2\" y=\"199\" text-anchor=\"middle\">998</text><path class=\"d-ink\" d=\"M125.6 180 L125.6 185\" stroke-width=\"1\"/><text class=\"s\" x=\"125.6\" y=\"199\" text-anchor=\"middle\">1,004</text><path class=\"d-ink\" d=\"M170 180 L170 185\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"199\" text-anchor=\"middle\">1,010</text><path class=\"d-ink\" d=\"M214.4 180 L214.4 185\" stroke-width=\"1\"/><text class=\"s\" x=\"214.4\" y=\"199\" text-anchor=\"middle\">1,016</text><path class=\"d-ink\" d=\"M258.8 180 L258.8 185\" stroke-width=\"1\"/><text class=\"s\" x=\"258.8\" y=\"199\" text-anchor=\"middle\">1,022</text><path class=\"d-ink\" d=\"M303.2 180 L303.2 185\" stroke-width=\"1\"/><text class=\"s\" x=\"303.2\" y=\"199\" text-anchor=\"middle\">1,028</text><text class=\"s\" x=\"36.8\" y=\"218\" text-anchor=\"middle\">−3</text><text class=\"s\" x=\"81.2\" y=\"218\" text-anchor=\"middle\">−2</text><text class=\"s\" x=\"125.6\" y=\"218\" text-anchor=\"middle\">−1</text><text class=\"s\" x=\"170\" y=\"218\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"214.4\" y=\"218\" text-anchor=\"middle\">+1</text><text class=\"s\" x=\"258.8\" y=\"218\" text-anchor=\"middle\">+2</text><text class=\"s\" x=\"303.2\" y=\"218\" text-anchor=\"middle\">+3</text><path class=\"d-rose\" d=\"M96 180 L96 50\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><text class=\"s\" x=\"92\" y=\"46\" text-anchor=\"middle\">label: 1,000 g</text><text class=\"s\" x=\"36.8\" y=\"118\" text-anchor=\"middle\">4.8% of</text><text class=\"s\" x=\"36.8\" y=\"134\" text-anchor=\"middle\">bags</text><path class=\"d-ink\" d=\"M44.2 140 L73.8 170\" stroke-width=\"1\"/><text x=\"170\" y=\"242\" text-anchor=\"middle\">Area to the left of 1,000 g (z = −1.67): 0.048</text><text class=\"s\" x=\"170\" y=\"260\" text-anchor=\"middle\">grams; z-scores below</text></svg>",
              alt:"A normal curve of bag weights centered on 1,010 g, with an axis marked 992, 998, 1,004, 1,010, 1,016, 1,022 and 1,028 grams and, below each, z-scores from −3 to +3. A dashed line marks the 1,000 g label, and the small area to its left is shaded and labeled 4.8% of bags. Caption line: area to the left of 1,000 g (z = −1.67) is 0.048.",
              cap:"The share of bags under the label is the shaded area: 0.048."
            },
            "Before computers, people looked areas up in printed tables of the standard normal. OpenStax links to such tables in an appendix. A few values come up again and again:",
            {
              table:[
                ["z", "Area to the left", "What it gives you"],
                ["−2", "0.0228", "2.3% are more than 2 SDs below"],
                ["−1.5", "0.0668", "6.7% are more than 1.5 SDs below"],
                ["−1", "0.1587", "15.9% are more than 1 SD below"],
                ["0", "0.5000", "Half are below the mean"],
                ["1", "0.8413", "68.3% are within 1 SD (0.8413 − 0.1587)"],
                ["1.5", "0.9332", "86.6% are within 1.5 SDs"],
                ["1.96", "0.9750", "95% are within 1.96 SDs"],
                ["2", "0.9772", "95.4% are within 2 SDs"]
              ]
            },
            "The 68–95–99.7 rule from Unit 5 is just these areas, rounded, for z = 1, 2 and 3. (For z = 3 the left area is 0.9987, which leaves 99.7% within 3 SDs.)"
          ]
        },
        {
          h:"Your turn: areas from the table",
          body:[
            {h:"Your turn 1 · works on a phone · about 8 minutes"},
            "Exam scores are roughly normal with mean 65 and SD 10. For each score, work out z with your calculator, then read the area to the left from the table. Compare with the answers on the next card.",
            {ex:"a) What share score below 45?\nb) What share score below 75?\nc) What share score above 80?", label:"Your turn 1", mono:true}
          ]
        },
        {
          h:"Areas in a spreadsheet: NORM.DIST",
          body:[
            {h:"Answers to Your turn 1"},
            {
              table:[
                ["Question", "z", "Answer"],
                ["a) Below 45", "(45 − 65) ÷ 10 = −2", "0.0228, about 2.3%"],
                ["b) Below 75", "(75 − 65) ÷ 10 = 1", "0.8413, about 84%"],
                ["c) Above 80", "(80 − 65) ÷ 10 = 1.5", "1 − 0.9332 = 0.0668, about 6.7%"]
              ]
            },
            "For c), the table gives the area to the **left** of 1.5. “Above” is the area to the right, so subtract it from 1.",
            "Spreadsheets do the z-score and the table lookup in one step. `NORM.DIST(x, mean, SD, TRUE)` gives the area to the **left** of x. Every other area is built from it:",
            {
              fig:"<svg viewBox=\"0 0 340 360\"><text x=\"20\" y=\"22\">Left of a value</text><path class=\"d-gold\" d=\"M40 86 L40 85.9 L42 85.8 L44 85.8 L46 85.8 L48 85.7 L50 85.7 L52 85.6 L54 85.6 L56 85.5 L58.1 85.4 L60.1 85.3 L62.1 85.1 L64.1 85 L66.1 84.8 L68.1 84.7 L70.1 84.4 L72.1 84.2 L74.1 83.9 L76.1 83.6 L78.1 83.3 L80.1 82.9 L82.1 82.5 L84.1 82 L86.1 81.5 L88.1 80.9 L90.1 80.3 L92.1 79.6 L94.2 78.8 L96.2 78 L98.2 77.1 L100.2 76.1 L102.2 75.1 L104.2 73.9 L106.2 72.7 L108.2 71.5 L110.2 70.1 L112.2 68.7 L114.2 67.2 L116.2 65.7 L118.2 64 L120.2 62.4 L122.2 60.6 L124.2 58.8 L126.2 57 L128.3 55.2 L130.3 53.3 L132.3 51.4 L134.3 49.5 L136.3 47.6 L138.3 45.7 L140.3 43.9 L140.3 86 Z\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M40 85.9 L42.6 85.8 L45.2 85.8 L47.8 85.7 L50.4 85.7 L53 85.6 L55.6 85.5 L58.2 85.4 L60.8 85.2 L63.4 85.1 L66 84.8 L68.6 84.6 L71.2 84.3 L73.8 84 L76.4 83.6 L79 83.1 L81.6 82.6 L84.2 82 L86.8 81.3 L89.4 80.5 L92 79.6 L94.6 78.6 L97.2 77.5 L99.8 76.3 L102.4 74.9 L105 73.5 L107.6 71.9 L110.2 70.1 L112.8 68.3 L115.4 66.3 L118 64.2 L120.6 62 L123.2 59.8 L125.8 57.4 L128.4 55 L131 52.6 L133.6 50.1 L136.2 47.7 L138.8 45.2 L141.4 42.9 L144 40.6 L146.6 38.4 L149.2 36.4 L151.8 34.6 L154.4 32.9 L157 31.4 L159.6 30.2 L162.2 29.3 L164.8 28.6 L167.4 28.1 L170 28 L172.6 28.1 L175.2 28.6 L177.8 29.3 L180.4 30.2 L183 31.4 L185.6 32.9 L188.2 34.6 L190.8 36.4 L193.4 38.4 L196 40.6 L198.6 42.9 L201.2 45.2 L203.8 47.7 L206.4 50.1 L209 52.6 L211.6 55 L214.2 57.4 L216.8 59.8 L219.4 62 L222 64.2 L224.6 66.3 L227.2 68.3 L229.8 70.1 L232.4 71.9 L235 73.5 L237.6 74.9 L240.2 76.3 L242.8 77.5 L245.4 78.6 L248 79.6 L250.6 80.5 L253.2 81.3 L255.8 82 L258.4 82.6 L261 83.1 L263.6 83.6 L266.2 84 L268.8 84.3 L271.4 84.6 L274 84.8 L276.6 85.1 L279.2 85.2 L281.8 85.4 L284.4 85.5 L287 85.6 L289.6 85.7 L292.2 85.7 L294.8 85.8 L297.4 85.8 L300 85.9\" fill=\"none\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M40 86 L300 86\" stroke-width=\"1.5\"/><text class=\"s\" x=\"170\" y=\"106\" text-anchor=\"middle\">=NORM.DIST(x, mean, SD, TRUE)</text><text x=\"20\" y=\"140\">Right of a value</text><path class=\"d-gold\" d=\"M199.7 204 L199.7 161.9 L201.7 163.7 L203.7 165.6 L205.7 167.5 L207.7 169.4 L209.7 171.3 L211.7 173.2 L213.8 175 L215.8 176.8 L217.8 178.6 L219.8 180.4 L221.8 182 L223.8 183.7 L225.8 185.2 L227.8 186.7 L229.8 188.1 L231.8 189.5 L233.8 190.7 L235.8 191.9 L237.8 193.1 L239.8 194.1 L241.8 195.1 L243.8 196 L245.8 196.8 L247.9 197.6 L249.9 198.3 L251.9 198.9 L253.9 199.5 L255.9 200 L257.9 200.5 L259.9 200.9 L261.9 201.3 L263.9 201.6 L265.9 201.9 L267.9 202.2 L269.9 202.4 L271.9 202.7 L273.9 202.8 L275.9 203 L277.9 203.1 L279.9 203.3 L281.9 203.4 L284 203.5 L286 203.6 L288 203.6 L290 203.7 L292 203.7 L294 203.8 L296 203.8 L298 203.8 L300 203.9 L300 204 Z\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M40 203.9 L42.6 203.8 L45.2 203.8 L47.8 203.7 L50.4 203.7 L53 203.6 L55.6 203.5 L58.2 203.4 L60.8 203.2 L63.4 203.1 L66 202.8 L68.6 202.6 L71.2 202.3 L73.8 202 L76.4 201.6 L79 201.1 L81.6 200.6 L84.2 200 L86.8 199.3 L89.4 198.5 L92 197.6 L94.6 196.6 L97.2 195.5 L99.8 194.3 L102.4 192.9 L105 191.5 L107.6 189.9 L110.2 188.1 L112.8 186.3 L115.4 184.3 L118 182.2 L120.6 180 L123.2 177.8 L125.8 175.4 L128.4 173 L131 170.6 L133.6 168.1 L136.2 165.7 L138.8 163.2 L141.4 160.9 L144 158.6 L146.6 156.4 L149.2 154.4 L151.8 152.6 L154.4 150.9 L157 149.4 L159.6 148.2 L162.2 147.3 L164.8 146.6 L167.4 146.1 L170 146 L172.6 146.1 L175.2 146.6 L177.8 147.3 L180.4 148.2 L183 149.4 L185.6 150.9 L188.2 152.6 L190.8 154.4 L193.4 156.4 L196 158.6 L198.6 160.9 L201.2 163.2 L203.8 165.7 L206.4 168.1 L209 170.6 L211.6 173 L214.2 175.4 L216.8 177.8 L219.4 180 L222 182.2 L224.6 184.3 L227.2 186.3 L229.8 188.1 L232.4 189.9 L235 191.5 L237.6 192.9 L240.2 194.3 L242.8 195.5 L245.4 196.6 L248 197.6 L250.6 198.5 L253.2 199.3 L255.8 200 L258.4 200.6 L261 201.1 L263.6 201.6 L266.2 202 L268.8 202.3 L271.4 202.6 L274 202.8 L276.6 203.1 L279.2 203.2 L281.8 203.4 L284.4 203.5 L287 203.6 L289.6 203.7 L292.2 203.7 L294.8 203.8 L297.4 203.8 L300 203.9\" fill=\"none\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M40 204 L300 204\" stroke-width=\"1.5\"/><text class=\"s\" x=\"170\" y=\"224\" text-anchor=\"middle\">=1-NORM.DIST(x, mean, SD, TRUE)</text><text x=\"20\" y=\"258\">Between two values</text><path class=\"d-gold\" d=\"M147.7 322 L147.7 273.6 L149.1 272.5 L150.4 271.5 L151.7 270.6 L153.1 269.7 L154.4 268.9 L155.7 268.1 L157.1 267.4 L158.4 266.8 L159.7 266.2 L161.1 265.6 L162.4 265.2 L163.8 264.8 L165.1 264.5 L166.4 264.3 L167.8 264.1 L169.1 264 L170.4 264 L171.8 264.1 L173.1 264.2 L174.5 264.4 L175.8 264.7 L177.1 265.1 L178.5 265.5 L179.8 266 L181.1 266.6 L182.5 267.2 L183.8 267.9 L185.2 268.6 L186.5 269.4 L187.8 270.3 L189.2 271.2 L190.5 272.2 L191.8 273.2 L193.2 274.3 L194.5 275.4 L195.9 276.5 L197.2 277.6 L198.5 278.8 L199.9 280 L201.2 281.2 L202.5 282.5 L203.9 283.7 L205.2 285 L206.5 286.3 L207.9 287.5 L209.2 288.8 L210.6 290 L211.9 291.3 L213.2 292.5 L214.6 293.8 L214.6 322 Z\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M40 321.9 L42.6 321.8 L45.2 321.8 L47.8 321.7 L50.4 321.7 L53 321.6 L55.6 321.5 L58.2 321.4 L60.8 321.2 L63.4 321.1 L66 320.8 L68.6 320.6 L71.2 320.3 L73.8 320 L76.4 319.6 L79 319.1 L81.6 318.6 L84.2 318 L86.8 317.3 L89.4 316.5 L92 315.6 L94.6 314.6 L97.2 313.5 L99.8 312.3 L102.4 310.9 L105 309.5 L107.6 307.9 L110.2 306.1 L112.8 304.3 L115.4 302.3 L118 300.2 L120.6 298 L123.2 295.8 L125.8 293.4 L128.4 291 L131 288.6 L133.6 286.1 L136.2 283.7 L138.8 281.2 L141.4 278.9 L144 276.6 L146.6 274.4 L149.2 272.4 L151.8 270.6 L154.4 268.9 L157 267.4 L159.6 266.2 L162.2 265.3 L164.8 264.6 L167.4 264.1 L170 264 L172.6 264.1 L175.2 264.6 L177.8 265.3 L180.4 266.2 L183 267.4 L185.6 268.9 L188.2 270.6 L190.8 272.4 L193.4 274.4 L196 276.6 L198.6 278.9 L201.2 281.2 L203.8 283.7 L206.4 286.1 L209 288.6 L211.6 291 L214.2 293.4 L216.8 295.8 L219.4 298 L222 300.2 L224.6 302.3 L227.2 304.3 L229.8 306.1 L232.4 307.9 L235 309.5 L237.6 310.9 L240.2 312.3 L242.8 313.5 L245.4 314.6 L248 315.6 L250.6 316.5 L253.2 317.3 L255.8 318 L258.4 318.6 L261 319.1 L263.6 319.6 L266.2 320 L268.8 320.3 L271.4 320.6 L274 320.8 L276.6 321.1 L279.2 321.2 L281.8 321.4 L284.4 321.5 L287 321.6 L289.6 321.7 L292.2 321.7 L294.8 321.8 L297.4 321.8 L300 321.9\" fill=\"none\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M40 322 L300 322\" stroke-width=\"1.5\"/><text class=\"s\" x=\"170\" y=\"342\" text-anchor=\"middle\">=NORM.DIST(b,…)-NORM.DIST(a,…)</text></svg>",
              alt:"Three small normal curves stacked vertically. Left of a value: the area left of a point is shaded, with the formula =NORM.DIST(x, mean, SD, TRUE). Right of a value: the area right of a point is shaded, with =1-NORM.DIST(x, mean, SD, TRUE). Between two values: the area between two points is shaded, with =NORM.DIST(b,…)-NORM.DIST(a,…).",
              cap:"One function, three kinds of area: left, right (1 minus left) and between (a difference of two lefts)."
            },
            {
              ex:"Under 1,000 g → 0.0478\n=NORM.DIST(1000,1010,6,TRUE)\n\nOver 1,020 g → 0.0478\n=1-NORM.DIST(1020,1010,6,TRUE)\n\nBetween 1,000 and 1,020 g → 0.9044\n=NORM.DIST(1020,1010,6,TRUE)\n -NORM.DIST(1000,1010,6,TRUE)",
              label:"Rice bags, mean 1,010 g, SD 6 g",
              mono:true
            },
            {
              warn:"**TRUE, not FALSE.** `=NORM.DIST(1000,1010,6,FALSE)` gives 0.0166: the **height** of the curve at 1,000 g, not a probability. For areas, the last argument must be TRUE."
            },
            {
              list:[
                "**Excel** (2010 and later), **Google Sheets**, **LibreOffice Calc** and the **Formula Lab** have NORM.DIST. The older name NORMDIST works in the three apps too.",
                "**Numbers** has only the older name: `=NORMDIST(1000,1010,6,TRUE)`.",
                "Type numbers in formulas without commas: 1000, not 1,000. A comma separates the parts of a formula."
              ]
            }
          ]
        },
        {
          h:"Your turn: rice-bag areas in the sheet",
          body:[
            {h:"Your turn 2 · works on a phone · about 10 minutes"},
            "Read the steps first, then open the Formula Lab practice sheet with the link under them and tap **Clear the sheet**. Put the mean and SD in cells, so you can change them later:",
            {
              ex:"A1: Mean   B1: 1010\nA2: SD     B2: 6\nB4: =NORM.DIST(1000,B1,B2,TRUE)\nB5: =1-NORM.DIST(1020,B1,B2,TRUE)\nB6: =NORM.DIST(1020,B1,B2,TRUE)-NORM.DIST(1000,B1,B2,TRUE)",
              label:"Type this",
              mono:true
            },
            {lab:"practice", t:"Your turn 2: rice-bag areas (practice sheet)"},
            {ex:"B4: 0.0478\nB5: 0.0478\nB6: 0.9044", label:"Expected result (rounded)", mono:true},
            "B4 and B5 match because the curve is symmetric: 1,000 and 1,020 are both 10 g from the mean. Now change B2 to 4 (a steadier machine). B4 should drop to about 0.0062."
          ]
        },
        {
          h:"Areas in R: pnorm",
          body:[
            "R’s names follow the same pattern as the binomial ones. `pnorm()` gives the area to the left, like `pbinom()`:",
            {
              code:"pnorm(1000, mean = 1010, sd = 6)\npnorm(1020, 1010, 6) - pnorm(1000, 1010, 6)\npnorm(1020, 1010, 6, lower.tail = FALSE)\npnorm(1.96)\ndnorm(1000, 1010, 6)",
              lang:"r",
              label:"Normal areas in R"
            },
            {ex:"[1] 0.04779035\n[1] 0.9044193\n[1] 0.04779035\n[1] 0.9750021\n[1] 0.01657952", label:"Output", mono:true},
            {
              ol:[
                "`pnorm(1000, mean = 1010, sd = 6)` is the area to the left of 1,000 g. The arguments are the value, the mean and the SD (not the variance).",
                "Between: the left area at 1,020 minus the left area at 1,000.",
                "`lower.tail = FALSE` gives the area to the **right**, the same as `1 - pnorm(1020, 1010, 6)`.",
                "Without a mean and SD, `pnorm()` uses the standard normal. So `pnorm(1.96)` is the area left of z = 1.96: 0.975.",
                "`dnorm()` gives the **height** of the curve, like FALSE in NORM.DIST. You rarely need it, and it is not a probability."
              ]
            },
            {h:"Your turn 3 · works on a phone · about 8 minutes"},
            "In the R scratchpad, type and run these three lines. Remember: no commas inside numbers. In R a comma inside a number gives no error here, just a wrong answer: `pnorm(1,000, 1010, 6)` prints 0.500395.",
            {code:"pnorm(18, 20, 1.5)\npnorm(80, 65, 10) - pnorm(50, 65, 10)\npnorm(500, 505, 4)", lang:"r", label:"Type this"},
            {ex:"[1] 0.09121122\n[1] 0.8663856\n[1] 0.1056498", label:"Expected output", mono:true},
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"},
            "Line 1: phones whose battery lasts under 18 hours, if battery life is normal with mean 20 and SD 1.5. Line 2: exam scores between 50 and 80. Line 3: cereal boxes under 500 g, if the mean is 505 g and the SD 4 g.",
            {key:"Left area: NORM.DIST(…, TRUE) or pnorm. Right area: 1 minus the left area. Between: the larger left area minus the smaller one."}
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l5-x3",
          type:"mcq",
          q:"Kaito types `=NORM.DIST(1000,1010,6,FALSE)` to find the share of rice bags under 1,000 g and gets 0.0166. What went wrong?",
          options:[
            {
              t:"FALSE gives the height of the curve at 1,000 g, not an area; with TRUE he would get 0.0478.",
              ok:true,
              why:"The last argument chooses between the density (FALSE) and the cumulative probability (TRUE). Areas need TRUE."
            },
            {t:"Nothing: 1.66% of bags are under 1,000 g.", why:"0.0166 is a density, not a share. The share under 1,000 g is 4.78%."},
            {
              t:"He should have typed the z-score, −1.67, instead of 1,000.",
              why:"NORM.DIST takes the original value with the mean and SD; it works out z itself. With z you would also need mean 0 and SD 1."
            },
            {t:"NORM.DIST only works for the standard normal.", why:"NORM.DIST takes any mean and SD. (NORM.S.DIST is the standard-normal version.)"}
          ],
          after:4
        },
        {
          id:"t3u11-l5-x1",
          type:"number",
          q:"A phone’s battery life is roughly normal with mean 20 hours and SD 1.5 hours. What is the probability that a phone lasts **less than 18 hours**? Use the Formula Lab, a spreadsheet or the Data Lab (or a z-score and the table, roughly), and give a decimal to three places.",
          answer:0.091,
          tol:0.001,
          unit:"",
          why:"z = (18 − 20) ÷ 1.5 = −1.33. The area to the left is `=NORM.DIST(18,20,1.5,TRUE)` = `pnorm(18, 20, 1.5)` = 0.091, about 9 phones in 100.",
          wrongs:[
            {v:0.909, tol:0.001, why:"0.909 is the area to the **right** of 18 hours, the share lasting longer. “Less than” is the left area."},
            {v:-1.33, tol:0.01, why:"−1.33 is the z-score. Turn it into an area with NORM.DIST(…, TRUE) or pnorm."},
            {v:0.159, tol:0.001, why:"0.159 is the area below z = −1. Here z is −1.33, a little further out, so the area is smaller."}
          ],
          hint2:"Area to the left of 18: NORM.DIST(18, 20, 1.5, TRUE).",
          after:5
        },
        {
          id:"t3u11-l5-x2",
          type:"number",
          q:"Exam scores are roughly normal with mean 65 and SD 10. What share of students score **between 50 and 80**? Use the table, the Formula Lab or the Data Lab, and give a decimal to three places.",
          answer:0.866,
          tol:0.001,
          unit:"",
          why:"Between = left of 80 minus left of 50: `=NORM.DIST(80,65,10,TRUE)-NORM.DIST(50,65,10,TRUE)` = 0.9332 − 0.0668 = 0.866. Both scores are 1.5 SDs from the mean.",
          wrongs:[
            {v:0.933, tol:0.001, why:"0.933 is the area to the left of 80 only. Subtract the area to the left of 50."},
            {v:0.067, tol:0.001, why:"0.067 is the area above 80 (or below 50). The question asks for the middle."},
            {v:0.95, tol:0.001, why:"95% is the rule for ±2 SDs. 50 and 80 are only ±1.5 SDs from 65."}
          ],
          hint2:"Find the left area at 80 and at 50, then subtract.",
          after:5
        },
        {
          id:"t3u11-l5-x8",
          type:"explain",
          q:"Cereal boxes are filled with weights that are normally distributed, mean 505 g and SD 4 g. Explain why the chance that a box weighs exactly 500 g is 0, and how you would find the chance that a box weighs under 500 g.",
          model:"Weight is continuous, so probabilities are areas under the density curve, and a single exact value has no width and therefore no area. What has a probability is a range, such as “under 500 g”. Convert it to a z-score: (500 − 505) ÷ 4 = −1.25. The area to the left of z = −1.25 under the standard normal curve is about **0.106**, so roughly 11% of boxes weigh under 500 g. `=NORM.DIST(500,505,4,TRUE)` or `pnorm(500, 505, 4)` does it in one step.",
          points:[
            "Says probability equals area for a continuous variable",
            "Explains that one exact value has zero area",
            "Calculates the z-score (−1.25)",
            "Finds the area to the left, about 0.106, with a table, NORM.DIST(…, TRUE) or pnorm"
          ],
          after:5
        }
      ],
      apply:{
        intro:"Use normal areas on two real-looking questions. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"Rice bags with a steadier machine (works on a phone, about 10 minutes)",
            how:[
              "Open your rice sheet from Your turn 2 in the Formula Lab practice sheet.",
              "Fill in a small table for SD = 6, 5, 4 and 3 (change B2 each time): the share under 1,000 g (B4) and the share between 1,000 and 1,020 g (B6).",
              "Write one sentence: what does a steadier machine do to the share of bags under the label?"
            ],
            write:"SD 6: under… between… SD 5… SD 4… SD 3… What a steadier machine does…"
          },
          {
            t:"Your own area questions (works on a phone, about 15 minutes)",
            how:[
              "Pick something that is roughly normal and has a known mean and SD, or use these invented commute times: mean 34 minutes, SD 5.",
              "In the Data Lab, store them first: `m <- 34` and `s <- 5`. Then use `pnorm(…, m, s)` for three questions: a left area (under 30 minutes), a right area (over 45) and a between area (30 to 40).",
              "Check one answer with a z-score and the table in the lesson."
            ],
            write:"My variable, mean and SD… Left area… Right area… Between… z-score check…"
          }
        ],
        proof:"A sheet that gives normal areas for rice bags, with how they change as the SD shrinks, and three areas of your own worked out in R."
      }
    },
    {
      id:"t3u11-l12",
      title:"Percentiles, targets and when a normal model fits",
      minutes:100,
      hook:{
        q:"Rice bags have SD 6 g. The company wants **at most 1%** of bags under the 1,000 g label. Roughly where should the machine’s mean be?",
        options:["About 1,006 g", "About 1,010 g", "About 1,014 g", "About 1,030 g"],
        answer:2,
        reveal:"**About 1,014 g.** The bottom 1% of a normal curve starts about 2.33 SDs below the mean. So 1,000 g must be 2.33 × 6 ≈ 14 g below the mean. 1,010 g (the mean in Lesson 11) leaves about 4.8% of bags short. 1,030 g would work but gives away a lot of rice. This lesson works backward from an area to a value, then asks when a normal model can be trusted at all."
      },
      goals:[
        "Find the value with a given area to its left using NORM.INV and qnorm()",
        "Set a target, such as a mean that keeps short bags to 1%",
        "Solve the Data Lab challenge “Normal areas”",
        "Decide when a normal model is reasonable, and spot warning signs that it isn’t"
      ],
      read:[
        {book:"ostat", where:"Chapter 6, Section 6.2 “Using the Normal Distribution”", note:"Its percentile examples use invNorm, which matches NORM.INV and qnorm."},
        {book:"openintro", where:"Chapter 4, Section 4.1.4 “Normal probability examples” and 4.1.5 “68-95-99.7 rule”"}
      ],
      learn:[
        {
          h:"Working backward: NORM.INV and qnorm",
          body:[
            {lead:"Lesson 11 went from a value to an area. Often you need the reverse: which value has 90% of the area below it?"},
            "**Time for this lesson:** about 20 minutes of reading and about 80 minutes of practice. Everything **works on a phone**: the Formula Lab practice sheet and the Data Lab. The second Apply task needs 30 real measurements.",
            "A value with a given share of the distribution below it is a [[percentile|percentile]], as in Unit 5. R calls it a **quantile**. For a normal model, two functions find it:",
            {
              ex:"The weight with 99% of bags below it  → 1023.96\n=NORM.INV(0.99,1010,6)\nqnorm(0.99, mean = 1010, sd = 6)\n\nThe z with 97.5% of the area below it → 1.96\n=NORM.INV(0.975,0,1)\nqnorm(0.975)",
              label:"From an area to a value",
              mono:true
            },
            "The first argument is always an **area to the left**, written as a decimal. So about 99% of bags weigh less than 1,024 g. The second example explains a number you will meet often in Unit 7: 1.96 has 97.5% of the area below it, so ±1.96 holds the middle 95%.",
            {
              fig:"<svg viewBox=\"0 0 340 290\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Exam scores: mean 65, SD 10</text><path class=\"d-rose\" d=\"M229.8 200.0 L229.8 138.4 L231.0 140.4 L232.1 142.3 L233.3 144.2 L234.5 146.1 L235.6 147.9 L236.8 149.8 L238.0 151.5 L239.1 153.3 L240.3 155.0 L241.5 156.7 L242.6 158.3 L243.8 159.9 L245.0 161.5 L246.1 163.0 L247.3 164.5 L248.5 165.9 L249.6 167.4 L250.8 168.7 L252.0 170.1 L253.1 171.4 L254.3 172.6 L255.5 173.8 L256.6 175.0 L257.8 176.2 L259.0 177.3 L260.1 178.3 L261.3 179.4 L262.5 180.3 L263.6 181.3 L264.8 182.2 L266.0 183.1 L267.1 184.0 L268.3 184.8 L269.5 185.6 L270.6 186.3 L271.8 187.0 L273.0 187.7 L274.1 188.4 L275.3 189.0 L276.5 189.6 L277.6 190.2 L278.8 190.8 L280.0 191.3 L281.1 191.8 L282.3 192.3 L283.5 192.7 L284.6 193.1 L285.8 193.6 L287.0 193.9 L288.1 194.3 L289.3 194.7 L290.5 195.0 L291.6 195.3 L292.8 195.6 L294.0 195.9 L295.1 196.2 L296.3 196.4 L297.5 196.6 L298.6 196.9 L299.8 197.1 L301.0 197.3 L302.1 197.5 L303.3 197.6 L304.5 197.8 L305.6 198.0 L306.8 198.1 L308.0 198.2 L309.1 198.4 L310.0 200.0 Z\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M30.0 198.4 L32.3 198.2 L34.7 197.9 L37.0 197.6 L39.3 197.2 L41.7 196.8 L44.0 196.3 L46.3 195.8 L48.7 195.2 L51.0 194.6 L53.3 193.8 L55.7 193.0 L58.0 192.1 L60.3 191.2 L62.7 190.1 L65.0 188.9 L67.3 187.6 L69.7 186.1 L72.0 184.6 L74.3 182.9 L76.7 181.1 L79.0 179.1 L81.3 177.0 L83.7 174.7 L86.0 172.3 L88.3 169.7 L90.7 167.0 L93.0 164.1 L95.3 161.1 L97.7 157.9 L100.0 154.5 L102.3 151.1 L104.7 147.5 L107.0 143.7 L109.3 139.9 L111.7 135.9 L114.0 131.9 L116.3 127.7 L118.7 123.5 L121.0 119.3 L123.3 115.1 L125.7 110.8 L128.0 106.6 L130.3 102.4 L132.7 98.3 L135.0 94.3 L137.3 90.4 L139.7 86.7 L142.0 83.1 L144.3 79.7 L146.7 76.5 L149.0 73.5 L151.3 70.8 L153.7 68.3 L156.0 66.2 L158.3 64.3 L160.7 62.8 L163.0 61.6 L165.3 60.7 L167.7 60.2 L170.0 60.0 L172.3 60.2 L174.7 60.7 L177.0 61.6 L179.3 62.8 L181.7 64.3 L184.0 66.2 L186.3 68.3 L188.7 70.8 L191.0 73.5 L193.3 76.5 L195.7 79.7 L198.0 83.1 L200.3 86.7 L202.7 90.4 L205.0 94.3 L207.3 98.3 L209.7 102.4 L212.0 106.6 L214.3 110.8 L216.7 115.1 L219.0 119.3 L221.3 123.5 L223.7 127.7 L226.0 131.9 L228.3 135.9 L230.7 139.9 L233.0 143.7 L235.3 147.5 L237.7 151.1 L240.0 154.5 L242.3 157.9 L244.7 161.1 L247.0 164.1 L249.3 167.0 L251.7 169.7 L254.0 172.3 L256.3 174.7 L258.7 177.0 L261.0 179.1 L263.3 181.1 L265.7 182.9 L268.0 184.6 L270.3 186.1 L272.7 187.6 L275.0 188.9 L277.3 190.1 L279.7 191.2 L282.0 192.1 L284.3 193.0 L286.7 193.8 L289.0 194.6 L291.3 195.2 L293.7 195.8 L296.0 196.3 L298.3 196.8 L300.7 197.2 L303.0 197.6 L305.3 197.9 L307.7 198.2 L310.0 198.4\" fill=\"none\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M30 200 L310 200\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M30.0 200 L30.0 205\" stroke-width=\"1\"/><text class=\"s\" x=\"30.0\" y=\"219\" text-anchor=\"middle\">35</text><path class=\"d-ink\" d=\"M76.7 200 L76.7 205\" stroke-width=\"1\"/><text class=\"s\" x=\"76.7\" y=\"219\" text-anchor=\"middle\">45</text><path class=\"d-ink\" d=\"M123.3 200 L123.3 205\" stroke-width=\"1\"/><text class=\"s\" x=\"123.3\" y=\"219\" text-anchor=\"middle\">55</text><path class=\"d-ink\" d=\"M170.0 200 L170.0 205\" stroke-width=\"1\"/><text class=\"s\" x=\"170.0\" y=\"219\" text-anchor=\"middle\">65</text><path class=\"d-ink\" d=\"M216.7 200 L216.7 205\" stroke-width=\"1\"/><text class=\"s\" x=\"216.7\" y=\"219\" text-anchor=\"middle\">75</text><path class=\"d-ink\" d=\"M263.3 200 L263.3 205\" stroke-width=\"1\"/><text class=\"s\" x=\"263.3\" y=\"219\" text-anchor=\"middle\">85</text><path class=\"d-ink\" d=\"M310.0 200 L310.0 205\" stroke-width=\"1\"/><text class=\"s\" x=\"310.0\" y=\"219\" text-anchor=\"middle\">95</text><path class=\"d-gold\" d=\"M229.8 60 L229.8 200\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"229.8\" y=\"52\" text-anchor=\"middle\">cut-off 77.8</text><text class=\"s\" x=\"306\" y=\"150\" text-anchor=\"end\">top 10%</text><text class=\"s\" x=\"306\" y=\"166\" text-anchor=\"end\">(pink)</text><text class=\"s\" x=\"150\" y=\"150\" text-anchor=\"middle\">90% below</text><text class=\"s\" x=\"170\" y=\"246\" text-anchor=\"middle\">=NORM.INV(0.9,65,10) or qnorm(0.9, 65, 10)</text><text class=\"s\" x=\"170\" y=\"266\" text-anchor=\"middle\">gives the score with 90% of the area to its left</text></svg>",
              alt:"A normal curve of exam scores with mean 65 and SD 10, on an axis from 35 to 95. A dashed line marks the cut-off at 77.8. The area to its right, the top 10 percent, is shaded pink; the 90 percent below it is labeled. Under the chart: =NORM.INV(0.9,65,10) or qnorm(0.9, 65, 10) gives the score with 90 percent of the area to its left.",
              cap:"For the top 10%, ask for the value with 90% of the area to its left."
            },
            {tip:"For a “top 10%” cut-off, use 0.9, not 0.1. NORM.INV and qnorm always work with the area to the **left**."},
            {h:"Your turn 1 · works on a phone · about 6 minutes"},
            "In the R scratchpad, type and run:",
            {code:"qnorm(0.99, mean = 1010, sd = 6)\nqnorm(0.975)\nqnorm(0.9, 65, 10)\nqnorm(0.01)", lang:"r", label:"Type this"},
            {ex:"[1] 1023.958\n[1] 1.959964\n[1] 77.81552\n[1] -2.326348", label:"Expected output", mono:true},
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"},
            "The third line is the scholarship cut-off in the chart. The last line is the z for the 1st percentile: 2.326 SDs below the mean. You use it next. (In the Formula Lab the same four are `=NORM.INV(0.99,1010,6)`, `=NORM.INV(0.975,0,1)`, `=NORM.INV(0.9,65,10)` and `=NORM.INV(0.01,0,1)`.)"
          ]
        },
        {
          h:"Setting a target",
          body:[
            "Percentiles let you set targets. Suppose the rice company wants **no more than 1%** of bags under 1,000 g. With an SD of 6 g, where should the machine’s mean be?",
            {
              ex:"1,000 g must be the 1st percentile.\nz for the 1st percentile = −2.326\n  =NORM.INV(0.01,0,1)  or  qnorm(0.01)\n\nmean = 1,000 + 2.326 × 6\n     = 1,013.96 ≈ 1,014 g\n\nWith a steadier machine (SD 4 g):\nmean = 1,000 + 2.326 × 4\n     = 1,009.3 g",
              label:"Worked example",
              mono:true
            },
            "In R, the first calculation is `1000 - qnorm(0.01) * 6`. The minus sign is right: `qnorm(0.01)` is negative (−2.326), and taking away a negative number adds it.",
            "This is a real trade-off. A higher mean gives away more rice in every bag. A steadier machine costs money but lets the mean come down. The same calculation sets passing scores, safety margins for loads, or stock levels that run out on no more than 1 day in 20.",
            {h:"Your turn 2 · works on a phone · about 8 minutes"},
            "A coffee packer fills 500 g bags with SD 5 g. It wants at most **2%** of bags under 500 g. What mean does it need? Work it out with `qnorm()` or `NORM.INV`, then compare with the answer on the next card."
          ]
        },
        {
          h:"Practice: the Normal areas challenge",
          body:[
            {h:"Answer to Your turn 2"},
            {
              ex:"z for the 2nd percentile: qnorm(0.02) = −2.054\nmean = 500 + 2.054 × 5 = 510.27 g\n\nIn one line of R:  500 - qnorm(0.02) * 5\nIn a spreadsheet: =500-NORM.INV(0.02,0,1)*5",
              label:"Answer",
              mono:true
            },
            "If you got 489.7, you subtracted 2.054 × 5 instead of adding it: that mean would put 98% of bags under 500 g.",
            "Now the Data Lab challenge for normal areas. It uses the rice bags from Lessons 11 and 12, and asks you to **store** three values with `<-` (Lesson 3), then print each one. Before you start:",
            {
              list:[
                "Some weights in the task have commas, such as 1,000 g. In R, type them **without** commas: `1010`, `1000`, `1020`. A comma splits the number into two parts, and R gives a wrong answer without any warning.",
                "Use the names in the task exactly: `under_1000`, `between` and `target_mean`. The underscore `_` is not in the key row: use your phone’s symbol keys (on an iPhone, tap **123**, then **#+=**).",
                "For `target_mean`, use the worked example above. Print each value by typing its name on a line of its own."
              ]
            },
            {ex:"Expected output when it is right:\n[1] 0.04779035\n[1] 0.9044193\n[1] 1013.958", label:"What you should see", mono:true},
            {lab:"dl-r-pnorm", t:"Challenge: Normal areas. Store the share under 1,000 g, the share between 1,000 and 1,020 g, and a target mean (works on a phone)"}
          ]
        },
        {
          h:"When is a normal model reasonable?",
          body:[
            "A normal model is a tool, not a fact about the world. Look at the data first, with a histogram, before you trust normal areas.",
            {
              table:[
                ["Often roughly normal", "Usually not normal"],
                ["Repeated measurements on a good instrument", "Waiting times and durations"],
                ["Many physical measurements in one group, such as adult heights", "Incomes, house prices, wealth"],
                ["Sums and averages of many independent values", "Counts of rare events, near zero"]
              ]
            },
            "One warning sign is a model that predicts impossible values. Suppose a clinic’s waiting times (invented) have mean 13.1 minutes and SD 9.0. A normal model would put `pnorm(0, 13.1, 9)` = 0.073, or 7.3% of waits, **below zero minutes**. That is nonsense. Waiting times have a long right tail, and the normal model doesn’t fit.",
            "A second check uses the 68–95–99.7 rule: count the share of your data within 1, 2 and 3 SDs of the mean. Shares far from 68%, 95% and 99.7% mean the shape isn’t normal. Real data also often have more extreme values than a normal curve predicts, so treat normal areas far out in the tails (beyond about 3 SDs) with extra care.",
            {h:"Your turn 3 · works on a phone · about 5 minutes"},
            "In the Data Lab, type and run `pnorm(0, 13.1, 9)`. You should see `[1] 0.07275776`. Then try a model for adult heights (invented): mean 165 cm, SD 7. Type `pnorm(0, 165, 7)`. You should see `[1] 3.785123e-123`. R writes very small numbers this way: `e-123` means the decimal point moves 123 places to the left, so the number is practically 0. The model predicts no negative heights, so there is no warning sign here.",
            {key:"NORM.INV and qnorm turn an area to the left into a value. Use them for cut-offs and targets, but only after checking that a normal model fits the data."}
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l12-x9",
          type:"number",
          q:"Test scores are roughly normal with mean 100 and SD 15. What score has 25% of scores below it (the lower quartile)? Use `qnorm()` or NORM.INV, and give one decimal place.",
          answer:89.9,
          tol:0.06,
          unit:"points",
          why:"`qnorm(0.25, 100, 15)` or `=NORM.INV(0.25,100,15)` = 89.9. The z for the 25th percentile is −0.674, and 100 − 0.674 × 15 = 89.9.",
          wrongs:[
            {v:110.1, tol:0.06, why:"110.1 is the 75th percentile. The function wants the area to the left: 0.25."},
            {v:-0.7, tol:0.03, why:"That is the z-score (−0.674). Turn it into a score: 100 − 0.674 × 15."},
            {v:85, tol:0.06, why:"85 is 1 SD below the mean, which has about 16% below it, not 25%."}
          ],
          after:0
        },
        {
          id:"t3u11-l5-x4",
          type:"number",
          q:"Exam scores are roughly normal with mean 65 and SD 10. A scholarship goes to the **top 10%**. What is the lowest score that qualifies? Give one decimal place.",
          answer:77.8,
          tol:0.06,
          unit:"points",
          why:"The top 10% starts at the 90th percentile: `=NORM.INV(0.9,65,10)` = `qnorm(0.9, 65, 10)` = 77.8 (z = 1.28).",
          wrongs:[
            {v:52.2, tol:0.06, why:"52.2 is the 10th percentile, the cut-off for the **bottom** 10%. NORM.INV works with the area to the left, so use 0.9."},
            {v:1.28, tol:0.01, why:"1.28 is the z-score. Convert back: 65 + 1.28 × 10 = 77.8."},
            {v:75, tol:0.06, why:"75 is 1 SD above the mean, which leaves about 16% above it, not 10%."}
          ],
          hint2:"NORM.INV(0.9, 65, 10): 90% lie below the cut-off.",
          after:2
        },
        {
          id:"t3u11-l5-x5",
          type:"match",
          q:"Match each R call (for a normal variable with mean m and SD s) to what it gives.",
          pairs:[
            ["pnorm(x, m, s)", "The area to the left of x", "p is for cumulative probability: P(X ≤ x)."],
            ["pnorm(x, m, s, lower.tail = FALSE)", "The area to the right of x", "Same as 1 − pnorm(x, m, s)."],
            ["qnorm(0.9, m, s)", "The value with 90% of the area below it", "q is for quantile: the reverse of pnorm."],
            ["dnorm(x, m, s)", "The height of the curve at x", "d is for density, like FALSE in NORM.DIST. It is not a probability."]
          ],
          after:2
        },
        {
          id:"t3u11-l5-x6",
          type:"sort",
          q:"Would a normal model be a reasonable description?",
          buckets:["Reasonable", "Not reasonable"],
          items:[
            {t:"Heights of adult women in one country", b:0, why:"A classic roughly normal, symmetric measurement within one group."},
            {t:"Errors when the same object is weighed many times on a good scale", b:0, why:"Random measurement errors tend to be symmetric and bell-shaped."},
            {t:"The average of 50 rolls of a die, repeated many times", b:0, why:"Averages of many independent values are close to normal, even though one roll is flat."},
            {
              t:"Household incomes in a city",
              b:1,
              why:"Strongly skewed right with a long tail; a normal model would badly misdescribe the top and could predict negative incomes."
            },
            {t:"Minutes waited at a walk-in clinic", b:1, why:"Skewed right with a floor at zero; Unit 5’s clinic data would give 7% negative waits under a normal model."},
            {t:"Number of heads in 4 coin flips", b:1, why:"Only five possible values (0 to 4), and np = 2 is far below 10. Use the binomial directly."}
          ],
          after:3
        }
      ],
      apply:{
        intro:"A target sheet, and a check of the normal model on real data. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"A target calculator (works on a phone, about 10 minutes)",
            how:[
              "In the Formula Lab practice sheet, type `Mean` in A1 and 1010 in B1, `SD` in A2 and 6 in B2, and `Max share short` in A3 and 0.01 in B3.",
              "In B5 type `=NORM.INV(0.99,B1,B2)`: the 99th percentile (1023.96).",
              "In B6 type `=1000-NORM.INV(B3,0,1)*B2`: the mean needed for at most 1% of bags under 1,000 g (1013.96).",
              "Change B2 to 4: B6 falls to about 1009.3. Change B3 to 0.05: how far can the mean come down if 5% short bags were allowed?"
            ],
            write:"99th percentile… Mean needed with SD 6… with SD 4… with 5% allowed…"
          },
          {
            t:"Test the 68–95 rule on real data (works on a phone, about 30 minutes)",
            how:[
              "Collect at least 30 values of one measurement: daily step counts from your phone’s health app, the weights of 30 eggs, your commute times, or a column from an open data set.",
              "Type them into column A of the Formula Lab practice sheet, A1 to A30. The sheet starts with 12 rows: type your first value in A1, type 29 in the **rows** box and tap **Copy down ↓**, and the sheet grows to row 30. Then type your other values over the copies. In C1 find the mean with `=AVERAGE(A1:A30)` and in C2 the SD with `=STDEV.S(A1:A30)`.",
              "Count the values within 1 SD of the mean: `=COUNTIFS(A1:A30,\">=\"&(C1-C2),A1:A30,\"<=\"&(C1+C2))`. The `&` joins the sign to the number. Do the same with 2 × C2.",
              "Divide each count by 30 and compare with 68% and 95%. If they are far off, is the shape lopsided? Then decide whether a normal model is reasonable."
            ],
            write:"My variable… mean… SD… within 1 SD: …% within 2 SD: …% Is a normal model reasonable?…"
          }
        ],
        proof:"A sheet that sets a target mean and responds to the SD, the Normal areas challenge solved, and a check of the 68–95 rule on 30 real values with a verdict."
      }
    },
    {
      id:"t3u11-l13",
      title:"Why counts and averages look normal",
      minutes:90,
      hook:{
        q:"One rice bag (mean 1,010 g, SD 6 g) weighs under 1,008 g about 37% of the time. How often is the **average of 25 bags** under 1,008 g?",
        options:["About 37%, the same", "About 20%", "About 5%", "Almost never (0.01%)"],
        answer:2,
        reveal:"**About 5%.** Averages vary much less than single values: the average of 25 bags has an SD of only 6 ÷ √25 = 1.2 g. A shortfall of 2 g is ordinary for one bag but unusual for an average of 25. This lesson shows why counts and averages follow normal curves, which is the bridge to Unit 7."
      },
      goals:[
        "Use a normal curve to approximate a binomial count, with the half-step cut-off",
        "Use the two square-root rules: SD of a total σ × √n, and SD of an average σ ÷ √n",
        "Simulate averages in R with rnorm() and replicate(), and compare their spread with σ ÷ √n",
        "Explain in plain words why averages of many values look normal"
      ],
      read:[
        {
          book:"ostat",
          where:"Chapter 7, Section 7.1 “The Central Limit Theorem for Sample Means (Averages)”",
          note:"Background reading: a first look at the result that Unit 7 develops."
        },
        {book:"openintro", where:"Chapter 4, Section 4.3.2 “Normal approximation to the binomial distribution”"}
      ],
      learn:[
        {
          h:"Counts: the normal approximation",
          body:[
            {lead:"Lesson 9 said that binomial bars form a bell shape when n is large. Here is how close the bell gets."},
            "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. Everything **works on a phone**: the Data Lab, the Formula Lab practice sheet and your calculator.",
            "A binomial count is a **sum** of many 0s and 1s, one per trial. When n is large enough (n × p ≥ 10 and n × (1 − p) ≥ 10, the success–failure condition), its bars trace out a normal curve with mean n × p and SD √(n × p × (1 − p)). For 100 fair coin flips, that is mean 50 and SD 5:",
            {
              fig:"<svg viewBox=\"0 0 340 250\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Heads in 100 fair flips: bars = exact,</text><text x=\"170\" y=\"34\" text-anchor=\"middle\">curve = normal, mean 50, SD 5</text><rect class=\"d-lup\" x=\"27.6\" y=\"188.6\" width=\"7.4\" height=\"1.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"36.8\" y=\"187.5\" width=\"7.4\" height=\"2.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"46\" y=\"185.6\" width=\"7.4\" height=\"4.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"55.3\" y=\"182.7\" width=\"7.4\" height=\"7.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"64.5\" y=\"178.4\" width=\"7.4\" height=\"11.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"73.8\" y=\"172.3\" width=\"7.4\" height=\"17.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"83\" y=\"164.1\" width=\"7.4\" height=\"25.9\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"92.3\" y=\"153.6\" width=\"7.4\" height=\"36.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"101.5\" y=\"140.9\" width=\"7.4\" height=\"49.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"110.8\" y=\"126.4\" width=\"7.4\" height=\"63.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"120\" y=\"110.8\" width=\"7.4\" height=\"79.2\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"129.3\" y=\"95.3\" width=\"7.4\" height=\"94.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"138.6\" y=\"81.2\" width=\"7.4\" height=\"108.8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"147.8\" y=\"69.9\" width=\"7.4\" height=\"120.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"157.1\" y=\"62.5\" width=\"7.4\" height=\"127.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"166.3\" y=\"60\" width=\"7.4\" height=\"130\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"175.6\" y=\"62.5\" width=\"7.4\" height=\"127.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"184.8\" y=\"69.9\" width=\"7.4\" height=\"120.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"194.1\" y=\"81.2\" width=\"7.4\" height=\"108.8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"203.3\" y=\"95.3\" width=\"7.4\" height=\"94.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"212.6\" y=\"110.8\" width=\"7.4\" height=\"79.2\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"221.8\" y=\"126.4\" width=\"7.4\" height=\"63.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"231.1\" y=\"140.9\" width=\"7.4\" height=\"49.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"240.3\" y=\"153.6\" width=\"7.4\" height=\"36.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"249.6\" y=\"164.1\" width=\"7.4\" height=\"25.9\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"258.8\" y=\"172.3\" width=\"7.4\" height=\"17.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"268.1\" y=\"178.4\" width=\"7.4\" height=\"11.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"277.3\" y=\"182.7\" width=\"7.4\" height=\"7.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"286.6\" y=\"185.6\" width=\"7.4\" height=\"4.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"295.8\" y=\"187.5\" width=\"7.4\" height=\"2.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"305.1\" y=\"188.6\" width=\"7.4\" height=\"1.4\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M22 189.2 L24.5 189.1 L26.9 188.9 L29.4 188.7 L31.9 188.5 L34.3 188.2 L36.8 187.9 L39.3 187.6 L41.7 187.2 L44.2 186.8 L46.7 186.3 L49.1 185.7 L51.6 185.1 L54.1 184.4 L56.5 183.6 L59 182.7 L61.5 181.7 L63.9 180.6 L66.4 179.4 L68.9 178.1 L71.3 176.6 L73.8 175 L76.3 173.3 L78.7 171.4 L81.2 169.4 L83.7 167.2 L86.1 164.8 L88.6 162.3 L91.1 159.6 L93.5 156.8 L96 153.8 L98.5 150.6 L100.9 147.3 L103.4 143.8 L105.9 140.2 L108.3 136.4 L110.8 132.6 L113.3 128.6 L115.7 124.5 L118.2 120.4 L120.7 116.2 L123.1 112 L125.6 107.8 L128.1 103.6 L130.5 99.4 L133 95.4 L135.5 91.4 L137.9 87.5 L140.4 83.8 L142.9 80.3 L145.3 77 L147.8 73.9 L150.3 71 L152.7 68.4 L155.2 66.2 L157.7 64.2 L160.1 62.6 L162.6 61.3 L165.1 60.4 L167.5 59.9 L170 59.7 L172.5 59.9 L174.9 60.4 L177.4 61.3 L179.9 62.6 L182.3 64.2 L184.8 66.2 L187.3 68.4 L189.7 71 L192.2 73.9 L194.7 77 L197.1 80.3 L199.6 83.8 L202.1 87.5 L204.5 91.4 L207 95.4 L209.5 99.4 L211.9 103.6 L214.4 107.8 L216.9 112 L219.3 116.2 L221.8 120.4 L224.3 124.5 L226.7 128.6 L229.2 132.6 L231.7 136.4 L234.1 140.2 L236.6 143.8 L239.1 147.3 L241.5 150.6 L244 153.8 L246.5 156.8 L248.9 159.6 L251.4 162.3 L253.9 164.8 L256.3 167.2 L258.8 169.4 L261.3 171.4 L263.7 173.3 L266.2 175 L268.7 176.6 L271.1 178.1 L273.6 179.4 L276.1 180.6 L278.5 181.7 L281 182.7 L283.5 183.6 L285.9 184.4 L288.4 185.1 L290.9 185.7 L293.3 186.3 L295.8 186.8 L298.3 187.2 L300.7 187.6 L303.2 187.9 L305.7 188.2 L308.1 188.5 L310.6 188.7 L313.1 188.9 L315.5 189.1 L318 189.2\" fill=\"none\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M22 190 L318 190\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M31.2 190 L31.2 195\" stroke-width=\"1\"/><text class=\"s\" x=\"31.2\" y=\"209\" text-anchor=\"middle\">35</text><path class=\"d-ink\" d=\"M77.5 190 L77.5 195\" stroke-width=\"1\"/><text class=\"s\" x=\"77.5\" y=\"209\" text-anchor=\"middle\">40</text><path class=\"d-ink\" d=\"M123.8 190 L123.8 195\" stroke-width=\"1\"/><text class=\"s\" x=\"123.8\" y=\"209\" text-anchor=\"middle\">45</text><path class=\"d-ink\" d=\"M170 190 L170 195\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"209\" text-anchor=\"middle\">50</text><path class=\"d-ink\" d=\"M216.2 190 L216.2 195\" stroke-width=\"1\"/><text class=\"s\" x=\"216.2\" y=\"209\" text-anchor=\"middle\">55</text><path class=\"d-ink\" d=\"M262.5 190 L262.5 195\" stroke-width=\"1\"/><text class=\"s\" x=\"262.5\" y=\"209\" text-anchor=\"middle\">60</text><path class=\"d-ink\" d=\"M308.8 190 L308.8 195\" stroke-width=\"1\"/><text class=\"s\" x=\"308.8\" y=\"209\" text-anchor=\"middle\">65</text><text class=\"s\" x=\"170\" y=\"230\" text-anchor=\"middle\">number of heads</text></svg>",
              alt:"Bars showing the exact binomial probabilities for 35 to 65 heads in 100 fair flips, forming a symmetric bell peaking at 50. A smooth normal curve with mean 50 and SD 5 is drawn over the bars and follows their tops closely.",
              cap:"For 100 flips, the normal curve (mean 50, SD 5) almost exactly traces the binomial bars."
            },
            "So the chance of 60 or more heads is close to a normal area. Which cut-off? Each bar is 1 wide: the bar for 60 runs from 59.5 to 60.5. So “60 or more” starts at **59.5**, halfway between 59 and 60:",
            {
              ex:"Normal area above 59.5, mean 50, SD 5:\npnorm(59.5, 50, 5, lower.tail = FALSE)  → 0.0287\n=1-NORM.DIST(59.5,50,5,TRUE)\n\nExact binomial, 60 or more of 100:\n1 - pbinom(59, 100, 0.5)                → 0.0284",
              label:"Worked example",
              mono:true
            },
            "The two answers differ by only 0.0003. Software makes the exact answer easy today, but the approximation explains **why** so many counts in real data look normal.",
            {h:"Your turn 1 · works on a phone · about 5 minutes"},
            "In the R scratchpad, type and run both lines from the worked example:",
            {code:"pnorm(59.5, 50, 5, lower.tail = FALSE)\n1 - pbinom(59, 100, 0.5)", lang:"r", label:"Type this"},
            {ex:"[1] 0.02871656\n[1] 0.02844397", label:"Expected output", mono:true},
            "Now try 60 instead of 59.5 in the first line. The answer drops to about 0.023: without the half step, the normal area leaves out half of the bar for 60.",
            {lab:"dl-scratch", t:"Open the R scratchpad: a blank page for your own R code (works on a phone)"}
          ]
        },
        {
          h:"Totals and averages: two square-root rules",
          body:[
            "Lesson 7 showed that the SD of a **total** of n independent values grows with √n. The **average** is the total divided by n, so its SD shrinks with √n. Here are both rules side by side, for n independent values, each with mean μ and SD σ:",
            {
              table:[
                ["", "Mean", "SD"],
                ["One value", "μ", "σ"],
                ["Total of n", "n × μ", "σ × √n"],
                ["Average of n", "μ", "σ ÷ √n"]
              ]
            },
            {
              ex:"Single bags: mean 1,010 g, SD 6 g\n\nTotal of 25 bags:   mean 25,250 g, SD 6 × √25 = 30 g\nAverage of 25 bags: mean 1,010 g,  SD 6 ÷ √25 = 1.2 g\n\nP(one bag < 1,008 g)\n  = pnorm(1008, 1010, 6)   = 0.37\nP(average of 25 < 1,008 g)\n  = pnorm(1008, 1010, 1.2) = 0.048",
              label:"Worked example",
              mono:true
            },
            "A shortfall of 2 g is ordinary for one bag but rare for an average of 25. That is why a sample average can pin down a population mean, and it is the whole idea behind Unit 7.",
            "The shape gets better too. Averages of many independent values are close to normal **even when single values aren’t**: the average of 50 rolls of a die is bell-shaped, although one roll is flat (each face 1/6). This result is the [[central-limit|central limit theorem]], which Unit 7 builds by simulation.",
            {h:"Your turn 2 · works on a phone · about 6 minutes"},
            "Parcels weigh 2 kg on average, with SD 0.6 kg, independently. A van carries 36 of them. Work out both SDs with your calculator, then compare with the answers on the next card.",
            {ex:"a) The SD of the total weight of the 36 parcels\nb) The SD of their average weight", label:"Your turn 2", mono:true}
          ]
        },
        {
          h:"Simulate averages in R",
          body:[
            {h:"Answers to Your turn 2"},
            {
              table:[
                ["Question", "Working", "Answer"],
                ["a) SD of the total", "0.6 × √36 = 0.6 × 6", "3.6 kg"],
                ["b) SD of the average", "0.6 ÷ √36 = 0.6 ÷ 6", "0.1 kg"]
              ]
            },
            "The expected total is 36 × 2 = 72 kg, so most vans carry about 72 ± 7 kg (2 SDs). The average parcel weight hardly moves: 2 ± 0.2 kg.",
            "You can watch the rule work. `rnorm(25, mean = 1010, sd = 6)` draws 25 random values from a normal curve: 25 imaginary bags. Take their `mean()`, and repeat that 10,000 times with `replicate()` (Lesson 8):",
            {
              code:"set.seed(6)\nmeans <- replicate(10000, mean(rnorm(25, mean = 1010, sd = 6)))\nsd(means)\nmean(means < 1008)\nhist(means)",
              lang:"r",
              label:"10,000 averages of 25 bags"
            },
            {ex:"[1] 1.206788\n[1] 0.0491\n(and a histogram)", label:"Output", mono:true},
            {
              list:[
                "The second line is one long line. It stores 10,000 averages under `means`.",
                "`sd(means)` is the SD of those averages: 1.21, close to 6 ÷ √25 = 1.2.",
                "`mean(means < 1008)` is the share of averages under 1,008 g: 4.9%, close to the 4.8% from the formula.",
                "`hist(means)` draws a histogram: a narrow bell centered on 1,010."
              ]
            }
          ]
        },
        {
          h:"Your turn: averages of 25 and of 4 bags",
          body:[
            {h:"Your turn 3 · works on a phone · about 10 minutes"},
            "Type the five lines in the R scratchpad and run them. The histogram appears below the Output. Then change `25` to `4` (bags per average) and run again:",
            {ex:"[1] 3.007515", label:"Expected first line with 4 bags", mono:true},
            "6 ÷ √4 = 3, and the simulation gives 3.01. The histogram is wider. With 4 bags the average still varies a lot; with 25 it is pinned down.",
            {
              lab:"dl-r-sim",
              t:"Challenge (a preview of Unit 7): Simulate a sampling distribution. Store 1,000 averages of 10 dice rolls and draw their histogram (works on a phone)"
            },
            "That challenge uses only pieces from this unit: `set.seed()`, `sample()` with `replace = TRUE`, `replicate()`, `mean()` and `hist()`. Its averages come from dice, which are flat, yet the histogram is a bell."
          ]
        },
        {
          h:"The bridge to Unit 7",
          body:[
            "Unit 7 starts exactly here. The SD of an average, σ ÷ √n, gets its own name: the [[standard-error|standard error]]. And because averages are close to normal, about 95% of them fall within 1.96 standard errors of the true mean. (1.96 is `qnorm(0.975)` from Lesson 12.) Turning that around gives a [[confidence-interval|confidence interval]]: a range that probably contains the true mean.",
            {
              table:[
                ["You learned", "Unit 7 uses it for"],
                ["Probability as a long-run share (Lessons 1 and 2)", "What “95% confident” means"],
                ["Binomial counts and shares (Lessons 8 and 9)", "Margins of error for polls"],
                ["“How surprising if the claim were true?” (Lesson 10)", "Hypothesis tests and p-values"],
                ["σ ÷ √n and normal areas (Lessons 11 to 13)", "Standard errors and confidence intervals"]
              ]
            },
            {
              key:"Areas under the normal curve answer questions about single values when the data are normal, and about counts and averages almost always, once samples are large enough."
            }
          ]
        }
      ],
      try:[
        {
          id:"t3u11-l13-x9",
          type:"number",
          q:"A fair coin is flipped 400 times. For a normal approximation to the number of heads, what SD should you use?",
          answer:10,
          tol:0.01,
          unit:"heads",
          why:"SD = √(n × p × (1 − p)) = √(400 × 0.5 × 0.5) = √100 = 10. The mean is 200, and n × p = 200 is well above 10, so the approximation is good.",
          wrongs:[
            {v:100, tol:0.01, why:"100 is the variance, n × p × (1 − p). Take its square root."},
            {v:200, tol:0.01, why:"200 is the mean, n × p. The question asks for the SD."},
            {v:0.025, tol:0.001, why:"0.025 is the SD of the **share** of heads, √(0.25 ÷ 400). The question asks about the count."}
          ],
          after:0
        },
        {
          id:"t3u11-l5-x7",
          type:"mcq",
          q:"Single bags of rice have mean 1,010 g and SD 6 g, independently. What is the standard deviation of the **average** weight of 9 bags?",
          options:[
            {t:"2 g", ok:true, why:"SD of an average = σ ÷ √n = 6 ÷ √9 = 6 ÷ 3 = 2 g. Averages vary less than single values."},
            {t:"6 g, the same as one bag", why:"Averaging lets high and low bags partly cancel, so the average varies less than one bag."},
            {t:"0.67 g", why:"That is 6 ÷ 9. The SD shrinks with the **square root** of n, not with n."},
            {t:"18 g", why:"That is 6 × √9, which describes the SD of the **total** weight of 9 bags, not their average."}
          ],
          after:3
        },
        {
          id:"t3u11-l13-x10",
          type:"number",
          q:"Single rice bags have SD 6 g, independently. What is the SD of the **total** weight of 50 bags? Give one decimal place.",
          answer:42.4,
          tol:0.06,
          unit:"g",
          why:"SD of a total = σ × √n = 6 × √50 = 6 × 7.07 ≈ 42.4 g. The total varies more than one bag, but much less than 50 × 6 = 300 g, because ups and downs partly cancel.",
          wrongs:[
            {v:300, tol:0.1, why:"300 is 6 × 50: that adds up the SDs. For independent bags the variances add, so the SD grows with √50, not 50."},
            {v:0.85, tol:0.01, why:"0.85 is 6 ÷ √50, the SD of the **average** of 50 bags."},
            {v:6, tol:0.01, why:"6 g is the SD of one bag. A total of 50 bags varies more."}
          ],
          hint2:"σ × √n, with σ = 6 and n = 50.",
          after:3
        }
      ],
      apply:{
        intro:"See averages settle, with simulated and real values. Both tasks **work on a phone**.",
        tasks:[
          {
            t:"Averages of different sizes (works on a phone, about 15 minutes)",
            how:[
              "In the R scratchpad, run the five-line simulation from the lesson with 4, 25 and 100 bags per average (change the 25 each time).",
              "Write down `sd(means)` each time and compare with 6 ÷ √n: 3, 1.2 and 0.6.",
              "Look at the three histograms. How does the width change? Does the shape stay a bell?"
            ],
            write:"n = 4: SD… n = 25: SD… n = 100: SD… What the histograms showed…"
          },
          {
            t:"Averages of real dice (works on a phone, about 20 minutes)",
            how:[
              "Roll 5 dice (or roll one die 5 times; or search for “roll 5 dice” in your phone’s browser) and write down the average of the 5. Do this 20 times.",
              "Also write down the first die of each roll: 20 single values.",
              "Type the 20 averages in column A and the 20 single values in column B of the Formula Lab practice sheet (rows 1 to 20). The sheet starts with 12 rows: type your first average in A1, type 19 in the **rows** box and tap **Copy down ↓**, and the sheet grows to row 20. Then type your other values over the copies. In D1 type `=STDEV.S(A1:A20)` and in D2 type `=STDEV.S(B1:B20)`.",
              "One die has SD about 1.71, so averages of 5 should have SD about 1.71 ÷ √5 ≈ 0.76. How close are yours? With only 20 of each, expect some wobble."
            ],
            write:"SD of single values… SD of averages of 5… Compared with 1.71 and 0.76…"
          }
        ],
        proof:"Simulated averages whose SD matches σ ÷ √n for three sample sizes, and real dice averages that vary less than single rolls."
      }
    }
  ],
  checkpoint:[
    "t3u11-q04",
    "t3u11-q06",
    "t3u11-q50",
    "t3u11-q12",
    "t3u11-q15",
    "t3u11-q21",
    "t3u11-q26",
    "t3u11-q32",
    "t3u11-q34",
    "t3u11-q38",
    "t3u11-q40",
    "t3u11-q44"
  ],
  cpBank:[
    {
      id:"t3u11-cp01",
      lesson:"t3u11-l6",
      level:1,
      q:"A game says each loot box has a 0.04 chance of holding a rare item. Players open 2,500 boxes in all. About how many rare items should turn up?",
      options:[
        {t:"About 4", why:"0.04 is a share of all boxes, not a count. Multiply it by the number of boxes: 2,500 × 0.04."},
        {t:"About 1,000", why:"That uses 0.4 instead of 0.04. 0.04 is 4 in 100, so 2,500 × 0.04 = 100."},
        {t:"About 100", ok:true, why:"Over many boxes the share settles near the probability, so expect about 2,500 × 0.04 = 100, give or take some chance wobble."},
        {t:"About 40", why:"40 would be 4 in every 250 boxes. 0.04 means 4 in every 100, which is 100 in 2,500."}
      ]
    },
    {
      id:"t3u11-cp02",
      lesson:"t3u11-l8",
      level:2,
      q:"Ana has rolled a fair die 5 times without a 6. Her friend says her chance of at least one 6 in the next two rolls must now be higher than usual. What is that chance?",
      options:[
        {
          t:"About 0.31, the same as for any two rolls",
          ok:true,
          why:"The die has no memory. P(at least one 6) = 1 − (5/6)² = 1 − 0.694 = 0.306, whatever happened before."
        },
        {t:"Higher than 0.31, because a 6 is now due", why:"That is the gambler’s fallacy. Five rolls without a 6 don’t change the next roll."},
        {t:"Exactly 1/3, because 1/6 + 1/6 = 1/3", why:"Adding counts “6 on both rolls” twice. Use the complement: 1 − (5/6)² ≈ 0.306."},
        {
          t:"Lower than 0.31, because this die avoids 6",
          why:"Five rolls without a 6 happen about 40% of the time with a fair die, so they are no real evidence of bias."
        }
      ]
    },
    {
      id:"t3u11-cp03",
      lesson:"t3u11-l8",
      level:1,
      q:"A library’s records for 250 borrowers (invented): 100 are students, and 60 of those students borrowed e-books. In all, 90 borrowers borrowed e-books. Which fraction is **P(e-book | student)**?",
      options:[
        {t:"60 ÷ 250", why:"That is the joint probability P(student and e-book). “Given student” makes the 100 students the denominator."},
        {t:"60 ÷ 90", why:"That is P(student | e-book): of the e-book borrowers, the share who are students. The condition is reversed."},
        {t:"100 ÷ 250", why:"That is P(student), a marginal probability. It ignores e-books altogether."},
        {t:"60 ÷ 100", ok:true, why:"“Given student” means look only at the 100 students. 60 of them borrowed e-books: 0.6."}
      ]
    },
    {
      id:"t3u11-cp04",
      lesson:"t3u11-l8",
      level:2,
      q:"Over a year of commutes, P(the bus is late) = 0.2, P(it rains) = 0.3, and P(late and rain) = 0.06. What do these numbers say?",
      options:[
        {
          t:"Late buses and rain look independent: 0.2 × 0.3 = 0.06",
          ok:true,
          why:"For independent events P(A and B) = P(A) × P(B), and here it does: 0.06. Equivalently, P(late | rain) = 0.06 ÷ 0.3 = 0.2, the same as overall."
        },
        {t:"They are mutually exclusive, because 0.06 is small", why:"Mutually exclusive means P(A and B) = 0. Here both happen together 6% of the time."},
        {
          t:"They are dependent, because both can happen on the same day",
          why:"Events that can happen together can still be independent. The test is whether P(A and B) equals P(A) × P(B)."
        },
        {t:"Nothing can be said without the raw counts", why:"The three probabilities are enough for the independence test: compare 0.06 with 0.2 × 0.3."}
      ]
    },
    {
      id:"t3u11-cp05",
      lesson:"t3u11-l3",
      level:2,
      q:"A café gives a free drink worth 4 to one customer in 8, chosen at random. On average, how much does this cost the café per customer?",
      options:[
        {t:"0.125", why:"0.125 is the probability of winning (1 in 8). Multiply it by the value of the prize."},
        {t:"0.50", ok:true, why:"Expected cost = 4 × 1/8 = 0.50 per customer. Over 800 customers, about 100 free drinks, costing about 400."},
        {t:"4", why:"4 is the cost when a customer wins, which happens only 1 time in 8."},
        {t:"3.50", why:"3.50 is 4 − 0.50. The expected cost is 4 × 1/8 = 0.50."}
      ]
    },
    {
      id:"t3u11-cp06",
      lesson:"t3u11-l9",
      level:3,
      q:"A fair-ground game costs 2. A wheel has 10 equal sectors; landing on the 1 gold sector pays 15. The owner says, “Over 500 games today I’m almost certain to come out ahead.” Is that right?",
      options:[
        {
          t:"No: each game is a gamble, so 500 games are too",
          why:"Single games are unpredictable, but totals of many games are much steadier. That is why the owner can be confident."
        },
        {
          t:"Yes, because players lose 9 games out of 10",
          why:"Losing often isn’t enough: if the prize were 25, the owner would lose on average. What matters is the expected value."
        },
        {
          t:"Yes: +0.50 a game to the owner, and the expected 250 is about 2.5 SDs above zero",
          ok:true,
          why:"Players get 15 × 0.1 = 1.50 back for 2, so the owner expects +0.50 a game, 250 over 500. The SD of the total is about 4.5 × √500 ≈ 100, and the owner ends behind only about 1% of the time."
        },
        {
          t:"No: one lucky player could wipe out the whole day",
          why:"One win costs the owner 13 net. It would take 67 or more wins in 500 games (expected 50) to put the owner behind."
        }
      ]
    },
    {
      id:"t3u11-cp07",
      lesson:"t3u11-l4",
      level:1,
      q:"Which count fits the binomial model?",
      options:[
        {
          t:"How many eggs you check until you find a cracked one",
          why:"The number of trials isn’t fixed; you stop at the first success. That is a geometric situation."
        },
        {
          t:"How many of the 12 eggs in a box are cracked, when each egg cracks with chance 0.03, independently",
          ok:true,
          why:"Fixed n = 12, cracked or not, independent, same p = 0.03 for each egg: all four BINS conditions hold."
        },
        {t:"The total weight of the 12 eggs in a box", why:"A total weight isn’t a count of successes in yes/no trials."},
        {
          t:"How many cracked eggs you get taking 4 from a box of 6 that holds 2 cracked",
          why:"Taking eggs without putting them back from such a small box changes the chance each time."
        }
      ]
    },
    {
      id:"t3u11-cp08",
      lesson:"t3u11-l10",
      level:2,
      q:"Tomás guesses all 6 questions on a true/false quiz. What is the probability that he gets **at least 5** right?",
      options:[
        {t:"About 0.094", why:"That is P(exactly 5) = 6/64. “At least 5” also includes all 6 right (1/64)."},
        {t:"About 0.016", why:"That is P(all 6 right) = 1/64 only."},
        {t:"About 0.109", ok:true, why:"P(5) + P(6) = 6/64 + 1/64 = 7/64 ≈ 0.109. In a spreadsheet: =1-BINOM.DIST(4,6,0.5,TRUE)."},
        {t:"About 0.891", why:"That is P(4 or fewer), the complement. Subtract it from 1."}
      ]
    },
    {
      id:"t3u11-cp09",
      lesson:"t3u11-l13",
      level:3,
      q:"A poll asks 400 randomly chosen voters. If support were really 50%, the number in favor would have mean 200 and SD 10. The poll finds 230 in favor. How surprising is that if support is 50%?",
      options:[
        {t:"Ordinary: polls of 400 are often 30 people off", why:"30 is 3 SDs. With these numbers, typical misses are within about ±20 (2 SDs)."},
        {
          t:"Very surprising: 230 is 3 SDs above 200, about 1 or 2 polls in 1,000",
          ok:true,
          why:"The count is close to normal (np = 200 ≥ 10). The area beyond 3 SDs is about 0.0013–0.0016, so 50% support fits the poll badly."
        },
        {t:"A bit unusual: about 5% of polls would show this", why:"5% outside corresponds to about 2 SDs either side. 230 is 3 SDs above the mean, much rarer."},
        {t:"Impossible, so support cannot be 50%", why:"Rare isn’t impossible. A small probability is evidence against 50%, not proof."}
      ]
    },
    {
      id:"t3u11-cp10",
      lesson:"t3u11-l5",
      level:2,
      q:"Trips on a train line take a roughly normal time, mean 42 minutes and SD 4. Which formula gives the share of trips that take **more than 50 minutes**?",
      options:[
        {t:"=NORM.DIST(50,42,4,TRUE)", why:"That is the area to the **left** of 50: trips of 50 minutes or less (0.977)."},
        {t:"=NORM.DIST(50,42,4,FALSE)", why:"FALSE gives the height of the curve at 50, not an area."},
        {t:"=NORM.INV(0.5,42,4)", why:"NORM.INV returns a value, not a share: here the median, 42 minutes."},
        {t:"=1-NORM.DIST(50,42,4,TRUE)", ok:true, why:"The right-hand area is 1 minus the left: 1 − 0.977 = 0.023, about 2 trips in 100 (50 is 2 SDs above the mean)."}
      ]
    },
    {
      id:"t3u11-cp11",
      lesson:"t3u11-l13",
      level:3,
      q:"Adults’ weights have SD 15 kg (invented). For 12 people chosen independently, what is the SD of their **total** weight, the number an elevator engineer cares about?",
      options:[
        {t:"About 4.3 kg", why:"That is 15 ÷ √12, the SD of their **average** weight. For a total, the SD grows with √n."},
        {t:"180 kg", why:"That is 15 × 12. Spreads don’t simply add: high and low weights partly cancel."},
        {t:"About 52 kg", ok:true, why:"For a sum of n independent values, the SD is σ × √n = 15 × √12 ≈ 52 kg, as with totals of many bets."},
        {t:"15 kg, the same as for one person", why:"A total of 12 varies more than one person’s weight, just not 12 times more."}
      ]
    },
    {
      id:"t3u11-cp12",
      lesson:"t3u11-l12",
      level:3,
      q:"Mei checks a normal model on 200 measurements: 68% lie within 1 SD of the mean and 95% within 2 SDs, but 2% lie beyond 3 SDs. What does this suggest?",
      options:[
        {
          t:"The model fits perfectly, because the 68% and 95% match",
          why:"A normal curve puts only about 0.3% beyond 3 SDs. 2% is several times that, so the tails don’t fit."
        },
        {
          t:"The middle fits, but the tails are heavier than normal",
          ok:true,
          why:"About 0.3% should lie beyond 3 SDs; 2% is far more than chance would usually give in 200 values. Normal areas would understate extreme values."
        },
        {t:"The data must contain errors, which should be deleted", why:"Extreme values can be real. Unit 5’s advice holds: investigate before removing anything."},
        {
          t:"Nothing: with 200 values, any share beyond 3 SDs is fine",
          why:"With 200 values a normal model expects about 0.5 of a value beyond 3 SDs; 4 values (2%) is a real mismatch."
        }
      ]
    }
  ],
  codex:[
    {
      id:"probability-meaning",
      title:"What a probability means",
      aka:[
        "probability",
        "chance",
        "likelihood",
        "law of large numbers",
        "relative frequency",
        "gambler’s fallacy",
        "sample space",
        "odds"
      ],
      tags:["statistics", "probability"],
      summary:"Probability as a number from 0 to 1, where probabilities come from (counting, long-run data, judgment), the law of large numbers, and the gambler’s fallacy.",
      levels:{
        starter:[
          "A [[probability]] is a number from 0 to 1 that says how likely something is: 0 is impossible, 1 is certain, 0.5 is an even chance. You can write it as a fraction (1/4), a decimal (0.25), a percentage (25%) or “1 in 4”.",
          "When outcomes are equally likely, count: a fair die shows an even number with probability 3 ÷ 6 = 0.5. Most real probabilities come instead from **long-run frequency**: if 6% of a firm’s parcels were late last year, 0.06 is a sensible estimate for the next parcel.",
          "The [[law-of-large-numbers|law of large numbers]] says that over many repeats, the share of times something happens settles close to its probability. But it says nothing about the next try. Believing a result is “due” after a run of the opposite (red after five blacks) is the [[gamblers-fallacy|gambler’s fallacy]]: a fair coin or wheel has no memory.",
          {key:"Probability describes the long run. Single results, and small samples, can be far from it."}
        ],
        builder:[
          "**Vocabulary.** A chance process has outcomes; the [[sample-space|sample space]] lists them all; an [[chance-event|event]] is a set of outcomes. With equally likely outcomes, P(event) = outcomes in the event ÷ outcomes in the sample space.",
          "**List outcomes carefully.** Two coins give HH, HT, TH, TT, so one of each has probability 1/2, not 1/3. Two dice have 36 equally likely pairs; a total of 7 has 6 of them (1/6), a total of 12 only one (1/36).",
          "**Three sources of probabilities**: counting equally likely outcomes, [[relative-frequency|relative frequencies]] from past data, and judgment or models (such as forecasts). Judgments can be checked by **calibration**: on all the days a forecaster says 70%, it should rain on about 70%.",
          "**What the law of large numbers promises.** For a fair coin, about 95% of runs of 100 flips give 40% to 60% heads; runs of 10,000 give 49% to 51%. The share narrows roughly with the square root of the number of tries. But the **count** gap from exactly half tends to grow (about ±10 heads at 100 flips, ±98 at 10,000). Early luck is diluted, not corrected.",
          "**Odds are not probabilities.** Odds of 3 to 1 against mean 1 winning chance in 4, a probability of 0.25. Betting odds also include the bookmaker’s margin.",
          {tip:"Streaks are normal: in 100 fair flips, a run of 6 or more identical results turns up about 81% of the time."}
        ],
        pro:[
          "**Interpretations.** The frequency view defines probability as a long-run relative frequency (OpenStax: “the long-term relative frequency of that outcome”). The Bayesian, or subjective, view treats probability as a degree of belief that is updated with evidence; it handles one-off events (an election, a new business) where no long run exists. The same rules of probability apply to both.",
          "**Precise statement.** OpenIntro states the law of large numbers as: the proportion p̂ₙ of occurrences of an outcome converges to its probability p as n grows. The weak law says that for any margin, the chance that p̂ₙ is further than that margin from p goes to 0. It does not say convergence is fast, and it requires independent trials with the same p.",
          "**Rate of convergence.** The SD of p̂ₙ is √(p(1 − p) ÷ n), so precision improves with √n: four times the data halves the typical error. This is the standard error of a proportion used in Unit 7.",
          "**When the past is informative.** For independent trials with a known p, history is irrelevant to the next trial. When p is unknown, a long run of one outcome is evidence about p, which points toward more of the same, not less. When trials are dependent (drawing without replacement, contagious events, weather), history matters through the dependence.",
          "**Hot hand.** Whether success streaks in sport reflect real changes in p has been debated since a 1985 study of basketball shooting (Gilovich, Vallone and Tversky) called the “hot hand” an illusion. Miller and Sanjurjo (2018) showed that the usual way of measuring streaks in a finite sequence is subtly biased, which weakened that conclusion, and the debate continues. The general lesson stands: judge streaks against what chance alone produces, and expect chance to produce many. People asked to invent random sequences switch outcomes too often and make runs too short (Falk and Konold, 1997)."
        ]
      },
      related:["probability-rules", "simulating-chance", "random-variables-ev", "base-rates", "numbers-in-context"],
      read:[
        {book:"ostat", where:"Chapter 3, Section 3.1 “Terminology”"},
        {book:"openintro", where:"Chapter 3, Section 3.1 “Defining probability”"}
      ],
      sources:[
        {t:"OpenStax Introductory Statistics 2e, 3.1 Terminology", url:"https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology"},
        {
          t:"OpenStax Introductory Statistics 2e, 4.2 Mean or Expected Value and Standard Deviation (law of large numbers, Pearson’s 24,000 tosses)",
          url:"https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation"
        },
        {
          t:"Falk and Konold (1997), “Making sense of randomness: implicit encoding as a basis for judgment”, Psychological Review 104(2)",
          url:"https://srri.umass.edu/sites/srri/files/FalkKonold1997/index.pdf"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"probability-rules",
      title:"Probability rules and two-way tables",
      aka:[
        "complement rule",
        "addition rule",
        "multiplication rule",
        "joint probability",
        "marginal probability",
        "contingency table",
        "two-way table",
        "mutually exclusive",
        "disjoint events",
        "at least one"
      ],
      tags:["statistics", "probability"],
      summary:"The complement, addition and multiplication rules, and how a two-way table of counts gives joint, marginal and conditional probabilities.",
      levels:{
        starter:[
          "Three words, three rules:",
          {
            list:[
              "**Not**: P(not A) = 1 − P(A). The chance a die doesn’t show 6 is 5/6.",
              "**Or**: P(A or B) = P(A) + P(B) − P(A and B). Subtract the overlap, which would otherwise be counted twice.",
              "**And**: P(A and B) = P(A) × P(B | A): the chance of A, times the chance of B once A has happened."
            ]
          },
          "A [[crosstab|two-way table]] of counts makes all three easy to see. If 48 of 1,000 appointments had a reminder and were still missed, P(reminder and missed) = 0.048. If 600 had reminders, P(missed | reminder) = 48 ÷ 600 = 0.08.",
          "Why it matters: almost every statistic comparing two groups (vaccinated or not, online or in person, reminded or not) is a conditional probability, and comparing two of them is how you see whether the groups differ.",
          {key:"Start from counts whenever you can. Most probability mistakes are wrong denominators."}
        ],
        builder:[
          "**Kinds of probability in a table.** A [[joint-probability|joint]] probability is an inside cell ÷ the grand total. A [[marginal-probability|marginal]] probability is a row or column total ÷ the grand total. A conditional probability is an inside cell ÷ its row or column total.",
          "**The complement and “at least one”.** P(at least one) = 1 − P(none). For four rolls of a die, 1 − (5/6)⁴ = 0.518. Adding 1/6 four times (0.67) is wrong, because rolls with two or more 6s are counted more than once.",
          "**Mutually exclusive events** ([[mutually-exclusive|disjoint]]) can’t happen together, so P(A and B) = 0 and P(A or B) = P(A) + P(B). “Attended” and “missed” are mutually exclusive; “reminder” and “missed” are not.",
          "**The [[multiplication-rule|multiplication rule]] with trees.** Each branch carries a conditional probability; multiply along a path. Without replacement, the second branch changes: 3 winning tickets in 10, two drawn, P(both win) = 3/10 × 2/9 ≈ 0.067 (0.09 with replacement).",
          "**In a spreadsheet**, COUNTIFS builds each cell from raw data; divide by the right total. **In R**, `prop.table(tab)` gives joint proportions, `prop.table(tab, 1)` row proportions and `prop.table(tab, 2)` column proportions.",
          "**Quick checks.** Every probability lies between 0 and 1; an event and its complement add to 1; an “or” probability can’t be smaller than either part, and an “and” probability can’t be larger than either part. These checks catch most slips."
        ],
        pro:[
          "**General addition rule for three events**: P(A or B or C) = P(A) + P(B) + P(C) − P(A and B) − P(A and C) − P(B and C) + P(A and B and C) (inclusion–exclusion). In practice a table or a Venn diagram of counts is less error-prone.",
          "**Law of total probability.** If B and not-B split the sample space, P(A) = P(A | B)P(B) + P(A | not B)P(not B). In the clinic example, 0.08 × 0.6 + 0.15 × 0.4 = 0.108. This is the sum of the “A” leaves of a tree, and the denominator in Bayes’ theorem.",
          "**Bayes’ theorem** reverses a condition: P(B | A) = P(A | B)P(B) ÷ P(A). With counts it is simply “the A-and-B cell ÷ the A total”, which is why natural frequencies ({{base-rates}}) make it intuitive.",
          "**Sampling designs.** Probabilities read from a table describe the cases in the table. They estimate population probabilities only if the cases were sampled at random; a convenience sample can give a perfectly calculated but unrepresentative table.",
          "**From tables to tests.** Comparing observed cells with the counts expected under independence (row total × column total ÷ grand total) is the basis of the chi-square test ({{chi-square-tests}}).",
          "**Odds.** Many research papers report odds, p ÷ (1 − p), rather than probabilities, and compare groups with odds ratios. For rare outcomes odds and probabilities are close; for common ones they differ a lot (a probability of 0.5 is odds of 1), so check which one is reported."
        ]
      },
      related:["conditional-independence", "probability-meaning", "crosstabs", "base-rates", "chi-square-tests"],
      read:[
        {book:"ostat", where:"Chapter 3, Sections 3.3 “Two Basic Rules of Probability” and 3.4 “Contingency Tables”"},
        {book:"openintro", where:"Chapter 3, Section 3.2.1 “Exploring probabilities with a contingency table” and 3.2.2 “Marginal and joint probabilities”"}
      ],
      sources:[
        {
          t:"OpenStax Introductory Statistics 2e, 3.3 Two Basic Rules of Probability",
          url:"https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability"
        },
        {t:"OpenStax Introductory Statistics 2e, 3.4 Contingency Tables", url:"https://openstax.org/books/introductory-statistics-2e/pages/3-4-contingency-tables"}
      ],
      checked:"2026-11"
    },
    {
      id:"conditional-independence",
      title:"Conditional probability and independence",
      aka:[
        "independence",
        "independent events",
        "conditional probability",
        "dependent events",
        "tree diagram",
        "Sally Clark case",
        "multiplying probabilities"
      ],
      tags:["statistics", "probability"],
      summary:"What “given” changes, how to test whether two events are independent, how independence differs from mutual exclusivity, and what goes wrong when it is assumed.",
      levels:{
        starter:[
          "A conditional probability, P(A | B), is the chance of A **among** the cases where B happens. The “|” is read “given”.",
          "Two events are [[independent-events|independent]] when knowing that one happened doesn’t change the chance of the other. Two separate coin flips are independent; rain today and rain tomorrow usually are not.",
          "Independent is **not** the same as “can’t happen together”. Events that can’t happen together (mutually exclusive) are strongly dependent: if one happens, the other becomes impossible.",
          "Only for independent events can you multiply plain probabilities: P(A and B) = P(A) × P(B). Assume independence wrongly and you can make something look far rarer than it is.",
          {key:"Before multiplying chances, ask: could one event make the other more likely, or could both share a cause?"}
        ],
        builder:[
          "**Testing independence.** Any one of these shows it (OpenStax 3.2): P(A | B) = P(A); P(B | A) = P(B); P(A and B) = P(A) × P(B). With a table, compare conditional rates across rows: in a café, cake was bought with 40% of oat-milk orders and 40% of others, so in those data cake and oat milk are independent.",
          "**Expected counts.** If A and B were independent, the A-and-B cell would hold about P(A) × P(B) × total cases. In the clinic example, 0.6 × 0.108 × 1,000 = 64.8 reminded-and-missed appointments were expected; 48 were seen. Unit 7’s chi-square test asks whether such a gap is bigger than chance.",
          "**Reversing the condition.** P(missed | reminder) = 0.08 but P(reminder | missed) = 0.44. Confusing the two is the prosecutor’s fallacy (see {{base-rates}}).",
          "**A [[tree-diagram|tree diagram]]** puts conditional probabilities on branches. Multiply along a path for “and”; add the ends of several paths for “or”.",
          "**Dependence isn’t cause.** Two events can be linked because a third factor drives both (a [[confounder]]).",
          "**Independence in a process versus in data.** Coin flips are independent by design. In real data, two variables are rarely exactly independent; the useful questions are whether the dependence is big enough to matter, and whether it is bigger than chance alone would produce (a test answers the second)."
        ],
        pro:[
          "**The Sally Clark case.** In 1999 a British mother, Sally Clark, was convicted of murdering her two baby sons. An expert witness estimated the chance of one sudden infant death in a family like hers as 1 in 8,543 and squared it to give about 1 in 73 million for two. In a 2002 letter to the Lord Chancellor (following a 2001 statement), the Royal Statistical Society said the calculation was valid only if such deaths arose independently within families, which had not been justified and was very likely false because of shared genetic or environmental factors. It also warned that treating 1 in 73 million as the chance the deaths were accidental is the prosecutor’s fallacy: what matters is the relative likelihood of the deaths under each explanation. Her convictions were overturned on appeal in 2003, mainly because medical evidence had not been disclosed.",
          "**Common-cause failures.** Engineers and risk analysts treat “independent” safeguards with suspicion: backups in one building, two checks that share a blind spot, or software copies with the same bug can fail together. Real systems are designed for diversity (different places, methods or teams) so that the independence assumption is closer to true.",
          "**Conditional independence.** Two variables can be dependent overall but independent within groups, or the reverse. This is the probability side of Simpson’s paradox ({{averages-misleading}})."
        ]
      },
      related:["probability-rules", "base-rates", "chi-square-tests", "averages-misleading"],
      read:[
        {book:"ostat", where:"Chapter 3, Section 3.2 “Independent and Mutually Exclusive Events” and Section 3.5 “Tree and Venn Diagrams”"},
        {
          book:"openintro",
          where:"Chapter 3, Section 3.2.3 “Defining conditional probability”, 3.2.6 “Independence considerations in conditional probability” and 3.2.7 “Tree diagrams”"
        }
      ],
      sources:[
        {
          t:"OpenStax Introductory Statistics 2e, 3.2 Independent and Mutually Exclusive Events",
          url:"https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events"
        },
        {
          t:"Royal Statistical Society: letter from the President to the Lord Chancellor regarding the use of statistical evidence in court cases (23 January 2002)",
          url:"https://www.rss.org.uk/RSS/media/File-library/Membership/Sections/2020/Sally-Clark-RSS-letter-2002.pdf"
        },
        {t:"Court of Appeal judgment, R v Clark [2003] EWCA Crim 1020 (11 April 2003)", url:"https://caselaw.nationalarchives.gov.uk/ewca/crim/2003/1020"}
      ],
      checked:"2026-11"
    },
    {
      id:"random-variables-ev",
      title:"Random variables and expected value",
      aka:[
        "random variable",
        "expected value",
        "expectation",
        "mean of a random variable",
        "probability distribution",
        "house edge",
        "fair game",
        "standard deviation of a random variable",
        "insurance"
      ],
      tags:["statistics", "probability", "money"],
      summary:"Random variables and their distributions, expected value as a long-run average, the house edge, and why spread matters as well as the average.",
      levels:{
        starter:[
          "A [[random-variable|random variable]] is a number that depends on chance: goals in a match, customers in an hour, money won on a bet. Its [[probability-distribution|probability distribution]] lists every possible value with its probability; the probabilities add to 1.",
          "The [[expected-value|expected value]] is the long-run average: multiply each value by its probability and add. If a bakery sells 0 to 4 custom cakes a day with probabilities 0.10, 0.25, 0.35, 0.20 and 0.10, the expected value is 1.95 cakes a day. No single day has 1.95 cakes; it is an average over many days.",
          "For bets, a negative expected value means you lose on average. A bet of 1 on red at European-style roulette is worth −1/37 ≈ −0.027: the [[house-edge|house edge]].",
          {key:"Expected value is the average over many repeats. It doesn’t tell you what happens once, or how widely results swing."}
        ],
        builder:[
          "**Formulas.** E(X) = μ = Σ x × P(x). SD σ = √(Σ (x − μ)² × P(x)). For the cakes, μ = 1.95 and σ ≈ 1.12. In a spreadsheet, `=SUMPRODUCT(values,probabilities)` gives μ; a helper column of `(x − μ)² × P(x)` and SQRT(SUM(…)) gives σ. In R: `sum(x * p)` and `sqrt(sum((x - mu)^2 * p))`.",
          "**Discrete and continuous.** [[discrete-variable|Discrete]] variables have listable values (counts); [[continuous-variable|continuous]] ones take any value in a range, and their probabilities are areas under a curve ({{normal-calculations}}).",
          "**Same average, different risk.** Red and a single number at roulette both have expected value −1/37, but SDs of about 1.00 and 5.84.",
          "**Insurance** usually has a negative expected value for the buyer (premium above expected claims), because the insurer must cover costs and profit. Buying it trades a worse average for less spread, which can be sensible when a loss would be hard to absorb.",
          "**Lotteries** typically pay back well under the ticket price on average; expected value tells you the price of the hope and entertainment.",
          "**Check the distribution first.** Every probability must be between 0 and 1 and together they must add to 1; if not, a value is missing or a probability is wrong. A quick sketch of the bars shows roughly where the balance point should be, which catches arithmetic slips."
        ],
        pro:[
          "**Linearity.** E(aX + b) = aE(X) + b, and E(X + Y) = E(X) + E(Y) always, even for dependent variables. Variances add only for independent variables: Var(X + Y) = Var(X) + Var(Y). Hence the total of n independent copies has mean nμ and SD σ√n, and their average has SD σ ÷ √n, the [[standard-error|standard error]] ({{sampling-distributions}}).",
          "**Why casinos and insurers are confident.** For 10,000 bets of 1 on red, the expected total is −270 and the SD is about 100, so the player is ahead only about 0.3% of the time. For one bet, the outcome is close to a coin toss.",
          "**Limits of expected value.** People reasonably weigh losses more than gains and care about ruin (a loss you can’t recover from); decision theory handles this with utility, and finance with risk measures. Very rare, very large outcomes can dominate an expected value while almost never being seen in data, so estimates of their probabilities deserve scrutiny.",
          "**Variance shortcut.** Var(X) = E(X²) − μ². It is algebraically equal to the definition but can lose precision in floating-point arithmetic when μ is large compared with σ.",
          "**Decisions.** Comparing options by expected cost (overbooking seats, stocking food that spoils, staffing a help line) is routine in operations research, usually alongside the chance of very bad outcomes rather than instead of it."
        ]
      },
      related:["probability-meaning", "binomial-model", "normal-calculations", "sampling-distributions", "centre-spread"],
      read:[
        {book:"ostat", where:"Chapter 4, Section 4.2 “Mean or Expected Value and Standard Deviation”"},
        {book:"openintro", where:"Chapter 3, Section 3.4 “Random variables”"}
      ],
      sources:[
        {
          t:"OpenStax Introductory Statistics 2e, 4.2 Mean or Expected Value and Standard Deviation",
          url:"https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation"
        },
        {t:"OpenIntro Statistics, 4th edition", url:"https://www.openintro.org/book/os/"}
      ],
      checked:"2026-11"
    },
    {
      id:"binomial-model",
      title:"The binomial distribution",
      aka:[
        "binomial",
        "BINOM.DIST",
        "BINOMDIST",
        "dbinom",
        "pbinom",
        "rbinom",
        "Bernoulli trial",
        "n choose k",
        "COMBIN",
        "success–failure condition"
      ],
      tags:["statistics", "probability", "spreadsheets", "R"],
      summary:"When a count of successes is binomial (BINS), the formula, BINOM.DIST and R’s dbinom/pbinom, mean np and SD √(np(1 − p)), and using it to judge a claim.",
      levels:{
        starter:[
          "Many questions count successes in a fixed number of tries: right answers when guessing, seeds that sprout, parcels that arrive late. If four conditions hold, the count follows a [[binomial-distribution|binomial distribution]]. Remember **BINS**: **B**inary outcomes, **I**ndependent trials, a fixed **N**umber of trials, the **S**ame probability each time.",
          "Guessing 10 questions with 4 options each: X ~ B(10, 0.25). The most likely result is 2 right (probability 0.28); the average is 2.5; 5 or more right happens only about 8% of the time.",
          "Spreadsheets give these directly: `=BINOM.DIST(2,10,0.25,FALSE)` for exactly 2, and `=BINOM.DIST(4,10,0.25,TRUE)` for at most 4.",
          "Why it matters: binomial counts are behind polls (how many say yes), quality checks (how many parts are faulty) and online experiments (how many click), and their spread is the starting point for a poll’s margin of error.",
          {key:"FALSE means “exactly”; TRUE means “this many or fewer”."}
        ],
        builder:[
          "**Formula.** P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ. C(n, k), the [[binomial-coefficient|binomial coefficient]], counts the ways to place k successes among n trials: `=COMBIN(n,k)`, or `choose(n, k)` in R.",
          "**Functions.** Exactly k: `=BINOM.DIST(k,n,p,FALSE)` or `dbinom(k, n, p)`. At most k: `=BINOM.DIST(k,n,p,TRUE)` or `pbinom(k, n, p)`. At least k: `=1-BINOM.DIST(k-1,n,p,TRUE)` or `pbinom(k - 1, n, p, lower.tail = FALSE)`. Between a and b: subtract two [[cumulative-probability|cumulative]] values.",
          "**App differences.** BINOM.DIST is in Excel (2010 and later), Google Sheets and LibreOffice Calc; the older BINOMDIST works in all three and is the only version in Numbers. Excel requires the fourth argument; Google Sheets treats it as optional (default FALSE). BINOM.DIST.RANGE exists in Excel (2013 and later) and Google Sheets; LibreOffice Calc has a similar function, B, and Numbers has neither. LibreOffice may need `;` between arguments.",
          "**Center and spread.** Mean np, SD √(np(1 − p)). The share X ÷ n has mean p and SD √(p(1 − p) ÷ n).",
          "**Shape.** Skewed when p is near 0 or 1 and n is small; close to normal when np ≥ 10 and n(1 − p) ≥ 10 (the success–failure condition).",
          "**Checking BINS in practice.** Ask whether trials could influence each other (people in one household, seeds in one tray) and whether p could differ between trials (old and new seeds). If so, the binomial is only a rough guide.",
          {warn:"“At least 5” is 1 − P(X ≤ 4), not 1 − P(X ≤ 5)."}
        ],
        pro:[
          "**Simulation.** `rbinom(10000, size = 10, prob = 0.25)` draws 10,000 binomial counts directly; building them from `sample()` makes the 0/1 trials visible. Simulation is the safest check of a formula you are unsure of.",
          "**Without replacement.** Sampling from a small population gives the hypergeometric distribution; the binomial is a good approximation when the sample is under about 10% of the population.",
          "**Normal approximation.** For large n, P(X ≥ k) ≈ the normal area above k − 0.5 (a continuity correction). With n = 100 and p = 0.5, P(X ≥ 60) is 0.0284 exactly and 0.0287 by the approximation. Software makes exact binomial calculation easy, so the approximation matters mainly for understanding.",
          "**Tests.** The probability of a result at least as extreme as the one observed, under a claimed p, is a one-sided p-value: 14 or fewer sprouts in 20 under p = 0.9 has P = 0.0113. R’s `binom.test()` does exact two-sided versions; Unit 7 builds the general logic ({{hypothesis-tests}}).",
          "**Overdispersion.** Real counts often vary more than the binomial predicts because p differs between trials (some seeds are older) or trials cluster. The binomial SD is then too small, and so are the standard errors built on it.",
          "**Quantiles.** `qbinom(0.95, n, p)` gives the smallest count with at least 95% of the probability at or below it, useful for stock levels or alert thresholds. Excel’s BINOM.INV and the older CRITBINOM (also in Numbers) answer the same question."
        ]
      },
      related:["random-variables-ev", "normal-calculations", "simulating-chance", "hypothesis-tests"],
      read:[
        {book:"ostat", where:"Chapter 4, Section 4.3 “Binomial Distribution”"},
        {book:"openintro", where:"Chapter 4, Section 4.3 “Binomial distribution”"}
      ],
      sources:[
        {
          t:"OpenStax Introductory Statistics 2e, 4.3 Binomial Distribution",
          url:"https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution"
        },
        {t:"Microsoft Support: BINOM.DIST function", url:"https://support.microsoft.com/en-US/excel/functions/binom-dist-function"},
        {t:"R documentation: The Binomial Distribution (dbinom, pbinom, qbinom, rbinom)", url:"https://stat.ethz.ch/R-manual/R-devel/library/stats/html/Binomial.html"}
      ],
      checked:"2026-11"
    },
    {
      id:"normal-calculations",
      title:"Normal distribution calculations",
      aka:[
        "normal areas",
        "NORM.DIST",
        "NORMDIST",
        "NORM.INV",
        "NORMINV",
        "pnorm",
        "qnorm",
        "standard normal",
        "z table",
        "normal approximation",
        "density curve"
      ],
      tags:["statistics", "probability", "spreadsheets", "R"],
      summary:"Probabilities for continuous variables as areas, the standard normal and z, NORM.DIST/NORM.INV and pnorm/qnorm, checking whether a normal model fits, and why averages look normal.",
      levels:{
        starter:[
          "For a measurement like a weight or a time, probabilities are **areas under a curve** (a [[density-curve|density curve]]); the total area is 1. The chance of one exact value is 0, so only ranges have probabilities.",
          "For a [[normal-distribution|normal]] curve with mean μ and SD σ, the area depends only on the [[z-score|z-score]], z = (x − μ) ÷ σ. Rice bags with mean 1,010 g and SD 6 g: 1,000 g has z = −1.67, and 4.8% of bags weigh less.",
          "In a spreadsheet, `=NORM.DIST(1000,1010,6,TRUE)` gives that area to the left (0.0478). In R, `pnorm(1000, 1010, 6)` does the same.",
          "Why it matters: normal areas answer quality questions (what share of products is out of specification), set cut-offs (the top 10% of scores) and, above all, describe how sample averages vary, which is the basis of confidence intervals and tests.",
          {key:"Left area: NORM.DIST(…, TRUE). Right area: 1 minus that. Between: subtract two left areas."}
        ],
        builder:[
          "**The reverse question.** `=NORM.INV(p, mean, SD)` or `qnorm(p, mean, SD)` gives the value with an area p to its left: `=NORM.INV(0.99,1010,6)` = 1,023.96 g. For a “top 10%” cut-off use p = 0.9.",
          "**The [[standard-normal|standard normal]]** has mean 0 and SD 1. Useful values: P(Z < 1.645) = 0.95, P(Z < 1.96) = 0.975, so 95% lies within ±1.96. That 1.96 is the multiplier in 95% confidence intervals ({{standard-error-ci}}).",
          "**App differences.** NORM.DIST and NORM.INV are in Excel (2010 and later), Google Sheets and LibreOffice Calc; NORMDIST and NORMINV work in all three and are the only versions in Numbers. Excel’s NORM.S.DIST needs (z, TRUE), while Google Sheets’ function list shows it with one argument, so `=NORM.DIST(z,0,1,TRUE)` is the portable choice.",
          {warn:"With FALSE, NORM.DIST returns the curve’s height (density), not a probability. `dnorm` in R is the same."},
          "**Setting targets.** To have at most 1% of bags under 1,000 g with SD 6 g, set the mean to 1,000 + 2.326 × 6 ≈ 1,014 g.",
          "**Right and between in R.** `pnorm(x, m, s, lower.tail = FALSE)` gives the right-hand area (more precise than 1 − pnorm far out in the tail), and `pnorm(b, m, s) - pnorm(a, m, s)` the area between a and b."
        ],
        pro:[
          "**Checking fit.** Compare the shares within 1, 2 and 3 SDs with 68.3%, 95.4% and 99.7%; better, draw a normal quantile (Q–Q) plot, which is straight for normal data. Skewed data (waiting times, incomes) and heavy-tailed data (many financial returns) fit badly; a normal model that predicts impossible values, such as negative waiting times, is a clear warning.",
          "**Tails are where models break.** Even data that look normal in the middle often have more extreme values than the normal curve predicts. Probabilities computed far out in the tail (beyond about 3 SDs) are especially sensitive to the model.",
          "**Sums and averages.** The average of n independent values has SD σ ÷ √n and, by the central limit theorem, is close to normal for large enough n even when single values aren’t ({{central-limit-theorem}}). Normal data give exactly normal averages for any n.",
          "**Normal approximation to the binomial.** With np and n(1 − p) both at least 10, a binomial count is close to N(np, √(np(1 − p))); use k − 0.5 or k + 0.5 as the cut-off for counts.",
          "**Precision.** Spreadsheet and R functions compute these areas to many more digits than printed tables, and also handle extreme tails that tables omit.",
          "**Inverse limits.** NORM.INV and qnorm need a probability strictly between 0 and 1. Spreadsheets return an error for 0 or 1, and R returns -Inf or Inf, because the normal curve’s tails go on for ever."
        ]
      },
      related:["distributions", "z-scores", "binomial-model", "central-limit-theorem", "standard-error-ci"],
      read:[
        {book:"ostat", where:"Chapter 6, Sections 6.1 “The Standard Normal Distribution” and 6.2 “Using the Normal Distribution”"},
        {book:"openintro", where:"Chapter 4, Section 4.1 “Normal distribution”"}
      ],
      sources:[
        {
          t:"OpenStax Introductory Statistics 2e, 6.2 Using the Normal Distribution",
          url:"https://openstax.org/books/introductory-statistics-2e/pages/6-2-using-the-normal-distribution"
        },
        {t:"Microsoft Support: NORM.DIST function", url:"https://support.microsoft.com/en-US/Excel/functions/norm-dist-function"},
        {t:"R documentation: The Normal Distribution (dnorm, pnorm, qnorm, rnorm)", url:"https://search.r-project.org/R/refmans/stats/html/Normal.html"}
      ],
      checked:"2026-11"
    },
    {
      id:"simulating-chance",
      title:"Simulating chance in spreadsheets and R",
      aka:[
        "simulation",
        "Monte Carlo",
        "RAND",
        "RANDBETWEEN",
        "sample()",
        "replicate()",
        "set.seed",
        "random seed",
        "pseudo-random numbers"
      ],
      tags:["statistics", "probability", "spreadsheets", "R"],
      summary:"Using random numbers to imitate chance processes: RAND and RANDBETWEEN in spreadsheets, sample, replicate and set.seed in R, and how to read simulation results.",
      levels:{
        starter:[
          "A [[chance-simulation|simulation]] imitates a chance process with random numbers, repeats it many times and counts what happens. It answers probability questions without formulas and lets you watch the law of large numbers at work.",
          "In a spreadsheet: `=RANDBETWEEN(0,1)` flips a coin (1 = heads); `=RANDBETWEEN(1,6)` rolls a die; `=IF(RAND()<0.3,1,0)` gives 1 with probability 0.3. These recalculate whenever the sheet changes.",
          "In R, `sample(c(\"H\", \"T\"), 100, replace = TRUE)` flips 100 coins, and `replicate(1000, …)` repeats any experiment 1,000 times.",
          "Why it matters: simulation lets you check a formula, explore questions with no simple formula, and see how much results vary by chance alone, which is the central idea of statistical inference.",
          {key:"More repeats give more precise answers, but a simulation is only as good as the process it imitates."}
        ],
        builder:[
          "**Pseudo-random numbers.** Computers generate numbers that look random from a starting value, the [[random-seed|seed]]. In R, `set.seed(2)` before a simulation makes it repeatable: anyone running the same code gets the same numbers. Spreadsheet RAND has no simple seed, so record results you want to keep (copy and paste as values).",
          "**A simulation recipe.** (1) Model one trial (a flip, a roll, a guess with p = 0.25). (2) Model one repetition of the whole experiment (10 guesses, then count). (3) Repeat it many times. (4) Summarize: shares, averages, a histogram.",
          "**Useful R pieces.** `sample(x, n, replace = TRUE, prob = …)` draws with given probabilities; `mean(v == \"H\")` is the share of TRUE values; `table(v) / length(v)` gives the share of each value; `rle(v)$lengths` gives the lengths of runs; `rbinom()` and `rnorm()` draw binomial and normal values directly.",
          "**How precise?** A simulated share from N repeats has an SD of about √(p(1 − p) ÷ N): with 10,000 repeats and p near 0.3, about ±0.005. That is why simulated binomial shares in this unit land within about one percentage point of the exact values.",
          "**Spreadsheets recalculate.** Every edit redraws RAND and RANDBETWEEN values, so totals change under your eyes. To keep one set of results, copy the cells and paste them as values only (Paste special; the exact menu name differs slightly between apps)."
        ],
        pro:[
          "**Monte Carlo methods** use simulation for problems with no tidy formula: complicated risks, waiting lines, and many modern statistical methods (bootstrap intervals, permutation tests, Bayesian computation). Unit 7’s shuffling test is one.",
          "**Generators.** R’s default generator is the Mersenne Twister; since R 3.6.0 `sample()` uses a “Rejection” method by default, so very old code can give different results with the same seed. Spreadsheet apps use their own generators and don’t promise reproducibility across apps or versions.",
          "**Checking a simulation.** Compare it with a case you can solve exactly (a fair coin, B(10, 0.25)) before trusting it on a hard one; run it with more repeats and confirm the answer settles; and vary the seed to see the chance wobble.",
          "**Garbage in.** A simulation that assumes independence, a fixed p or a normal shape inherits every weakness of those assumptions. Simulations are honest about chance variation but say nothing about whether the model matches the world.",
          "**How many repeats?** Rare events need many. To estimate a 1-in-1,000 chance to within about ±10% of its value, 95% of the time, you need roughly 400,000 repeats, because the standard error √(p(1 − p) ÷ N) must be about 5% of p."
        ]
      },
      related:["probability-meaning", "binomial-model", "sampling-distributions", "r-intro"],
      read:[
        {book:"openintro", where:"Chapter 3, Section 3.1.2 “Probability” (simulating die rolls)"},
        {book:"ostat", where:"Chapter 3, Section 3.1 “Terminology”", note:"Background reading on the law of large numbers that simulations demonstrate."}
      ],
      sources:[
        {t:"Google Docs Editors Help: Google Sheets function list (RAND, RANDBETWEEN)", url:"https://support.google.com/docs/table/25273"},
        {t:"R documentation: The Binomial Distribution (rbinom)", url:"https://stat.ethz.ch/R-manual/R-devel/library/stats/html/Binomial.html"}
      ],
      checked:"2026-11"
    }
  ],
  terms:[
    {
      id:"probability",
      term:"Probability",
      def:"A number from 0 (impossible) to 1 (certain) that says how likely an event is. It can be written as a fraction, a decimal or a percentage.",
      codex:"probability-meaning"
    },
    {
      id:"sample-space",
      term:"Sample space",
      def:"The list of all possible outcomes of a chance process, such as 1 to 6 for one roll of a die.",
      codex:"probability-meaning"
    },
    {
      id:"chance-event",
      term:"Event (in probability)",
      def:"A set of outcomes you are interested in, such as “an even number” when a die is rolled.",
      codex:"probability-meaning"
    },
    {
      id:"relative-frequency",
      term:"Relative frequency",
      def:"How often something happened as a share of all cases: a count divided by the total. Over many repeats it estimates a probability.",
      codex:"probability-meaning"
    },
    {
      id:"law-of-large-numbers",
      term:"Law of large numbers",
      def:"As a chance process is repeated more and more times, the share of times an outcome happens gets closer to its probability. Early luck is diluted by later results, not canceled.",
      codex:"probability-meaning"
    },
    {
      id:"gamblers-fallacy",
      term:"Gambler’s fallacy",
      def:"The mistaken belief that past results of an independent chance process (one where a result doesn’t change the next) change the next one, such as thinking red is “due” after a run of blacks.",
      codex:"probability-meaning"
    },
    {
      id:"chance-simulation",
      term:"Simulation (of chance)",
      def:"Using random numbers on a computer to imitate a chance process many times, then counting what happens.",
      codex:"simulating-chance"
    },
    {
      id:"random-seed",
      term:"Random seed",
      def:"The starting value for a computer’s pseudo-random numbers. Setting it, for example with set.seed() in R, makes a simulation give the same results every time.",
      codex:"simulating-chance"
    },
    {id:"complement-event", term:"Complement", def:"Everything in the sample space except a given event: “not A”. P(not A) = 1 − P(A).", codex:"probability-rules"},
    {
      id:"addition-rule",
      term:"Addition rule",
      def:"P(A or B) = P(A) + P(B) − P(A and B). The overlap is subtracted so it isn’t counted twice.",
      codex:"probability-rules"
    },
    {
      id:"mutually-exclusive",
      term:"Mutually exclusive (disjoint)",
      def:"Describes events that can’t happen together, such as one roll of a die showing 2 and showing 5. For them, P(A and B) = 0.",
      codex:"probability-rules"
    },
    {
      id:"multiplication-rule",
      term:"Multiplication rule",
      def:"P(A and B) = P(A) × P(B | A). For independent events it becomes P(A) × P(B).",
      codex:"probability-rules"
    },
    {
      id:"joint-probability",
      term:"Joint probability",
      def:"The probability that two things both happen. In a two-way table: an inside cell divided by the grand total.",
      codex:"probability-rules"
    },
    {
      id:"marginal-probability",
      term:"Marginal probability",
      def:"The probability of one thing on its own, ignoring the other variable. In a two-way table: a row or column total divided by the grand total.",
      codex:"probability-rules"
    },
    {
      id:"tree-diagram",
      term:"Tree diagram",
      def:"A diagram of branching outcomes with a probability on each branch. Multiply along a path for “and”; add the ends of paths for “or”.",
      codex:"conditional-independence"
    },
    {
      id:"independent-events",
      term:"Independent events",
      def:"Events where knowing that one happened doesn’t change the probability of the other: P(A | B) = P(A), or equivalently P(A and B) = P(A) × P(B).",
      codex:"conditional-independence"
    },
    {
      id:"random-variable",
      term:"Random variable",
      def:"A number whose value depends on chance, such as the number of heads in 10 flips or the minutes a delivery takes.",
      codex:"random-variables-ev"
    },
    {
      id:"discrete-variable",
      term:"Discrete random variable",
      def:"A random variable with separate values you can list, usually counts such as 0, 1, 2, 3.",
      codex:"random-variables-ev"
    },
    {
      id:"continuous-variable",
      term:"Continuous random variable",
      def:"A random variable that can take any value in a range, such as a weight or a time. Its probabilities are areas under a curve.",
      codex:"normal-calculations"
    },
    {
      id:"probability-distribution",
      term:"Probability distribution",
      def:"Every possible value of a random variable together with its probability. The probabilities are between 0 and 1 and add up to 1.",
      codex:"random-variables-ev"
    },
    {
      id:"expected-value",
      term:"Expected value",
      def:"The long-run average of a random variable: each value times its probability, all added up. Written E(X) or μ.",
      codex:"random-variables-ev"
    },
    {
      id:"house-edge",
      term:"House edge",
      def:"The average share of each bet that a casino or lottery keeps: the player’s negative expected value, such as 1/37 (about 2.7%) on a bet on red at European-style roulette.",
      codex:"random-variables-ev"
    },
    {
      id:"bernoulli-trial",
      term:"Bernoulli trial",
      def:"A single chance trial with exactly two outcomes, called success and failure, such as one coin flip or one guessed question.",
      codex:"binomial-model"
    },
    {
      id:"binomial-distribution",
      term:"Binomial distribution",
      def:"The distribution of the number of successes in n independent trials, each with the same success probability p. Written B(n, p); mean np, SD √(np(1 − p)).",
      codex:"binomial-model"
    },
    {
      id:"binomial-coefficient",
      term:"Binomial coefficient",
      def:"C(n, k), read “n choose k”: the number of ways to choose which k of n trials are successes. COMBIN in spreadsheets, choose() in R.",
      codex:"binomial-model"
    },
    {
      id:"cumulative-probability",
      term:"Cumulative probability",
      def:"The probability of a value or anything below it, P(X ≤ x). It is the TRUE option of BINOM.DIST and NORM.DIST, and the p functions in R (pbinom, pnorm).",
      codex:"binomial-model"
    },
    {
      id:"density-curve",
      term:"Density curve",
      def:"A smooth curve for a continuous variable with a total area of 1. The area over a range is the probability of a value in that range.",
      codex:"normal-calculations"
    },
    {
      id:"standard-normal",
      term:"Standard normal distribution",
      def:"The normal distribution with mean 0 and SD 1. Any normal value converts to it with a z-score.",
      codex:"normal-calculations"
    }
  ],
  bank:[
    {
      id:"t3u11-q01",
      lesson:"t3u11-l1",
      level:1,
      q:"Which of these **cannot** be a probability?",
      options:[
        {t:"1.2", ok:true, why:"Probabilities run from 0 to 1. A value above 1 would mean “more than certain”, which is impossible."},
        {t:"0", why:"0 is a valid probability: the event is impossible, like a die showing 7."},
        {t:"0.999", why:"0.999 is a valid probability: very likely, but not certain."},
        {t:"1/3", why:"1/3 ≈ 0.333 lies between 0 and 1, so it is a valid probability."}
      ]
    },
    {
      id:"t3u11-q02",
      lesson:"t3u11-l6",
      level:1,
      q:"What does the law of large numbers say?",
      options:[
        {
          t:"As a process repeats, an outcome’s share gets closer to its probability.",
          ok:true,
          why:"That is the law. The share of times an outcome happens (its relative frequency) settles near the probability in the long run (OpenStax 3.1)."
        },
        {
          t:"After many repeats, the number of heads and tails becomes exactly equal.",
          why:"The count gap from exactly half usually grows; only the share settles. Pearson ended with 12 more heads than half."
        },
        {
          t:"After a run of one outcome, the opposite outcome becomes more likely so things balance out.",
          why:"That is the gambler’s fallacy. Independent trials have no memory."
        },
        {t:"Small samples show the same proportions as the whole population.", why:"Small samples vary a lot. The law is about large numbers of repeats."}
      ]
    },
    {
      id:"t3u11-q03",
      lesson:"t3u11-l1",
      level:2,
      q:"A spinner has 8 equal sectors: 3 blue, 4 yellow and 1 red. What is the probability that it does **not** land on yellow?",
      options:[
        {t:"0.5", ok:true, why:"Not yellow means blue or red: 3 + 1 = 4 of the 8 equal sectors. 4 ÷ 8 = 0.5."},
        {t:"0.375", why:"0.375 is 3 ÷ 8, blue only. Red is also “not yellow”."},
        {t:"0.67", why:"That treats the three colors as the outcomes (2 of 3 aren’t yellow). The colors don’t have equal-sized sectors; count the 8 sectors."},
        {t:"0.125", why:"0.125 is 1 ÷ 8, red only."}
      ]
    },
    {
      id:"t3u11-q04",
      lesson:"t3u11-l1",
      level:2,
      q:"Three fair coins are flipped. What is the probability of **exactly two heads**?",
      options:[
        {t:"3/8", ok:true, why:"There are 8 equally likely outcomes (HHH, HHT, HTH, THH, HTT, THT, TTH, TTT). Three have exactly two heads: 3/8."},
        {t:"1/4", why:"That treats 0, 1, 2 and 3 heads as equally likely. They aren’t: 1 or 2 heads can happen in three ways each, 0 or 3 heads in only one."},
        {t:"1/3", why:"There is no list of three equally likely outcomes here. List the 8 outcomes coin by coin."},
        {t:"1/8", why:"1/8 is the chance of one particular sequence, such as HHT. Three sequences give exactly two heads."}
      ]
    },
    {
      id:"t3u11-q05",
      lesson:"t3u11-l1",
      level:3,
      q:"Over two years, a weather service said “80% chance of rain” on 50 days. It rained on 22 of them. What does this suggest?",
      options:[
        {
          t:"On those days the forecasts were badly calibrated: it rained 44% of the time, far below 80%.",
          ok:true,
          why:"A well-calibrated 80% forecast should see rain on about 40 of 50 days. 22 of 50 (44%) suggests the service was overconfident on those days."
        },
        {
          t:"Nothing: a probability can never be checked.",
          why:"A single forecast can’t be checked, but many forecasts at the same level can be compared with how often it rained."
        },
        {
          t:"The forecasts were right whenever it rained and wrong whenever it didn’t.",
          why:"An 80% forecast expects dry days 20% of the time. Judge the share over many days, not each day."
        },
        {t:"The forecasts were good, because it rained on many of the days.", why:"Rain on 44% of days is a long way from the 80% promised."}
      ]
    },
    {
      id:"t3u11-q06",
      lesson:"t3u11-l6",
      level:2,
      q:"Fatima always chooses the lottery numbers that have come up least often in past draws, because she thinks they are “due”. What is the problem?",
      options:[
        {
          t:"Each draw is independent, so past draws don’t change which numbers come up next.",
          ok:true,
          why:"This is the gambler’s fallacy. In a fair draw every combination has the same chance every time."
        },
        {
          t:"She should choose the numbers that have come up most often, because they are “hot”.",
          why:"That is the same mistake in reverse. A fair draw has no hot or cold numbers."
        },
        {
          t:"Rare numbers are less likely, because they have shown they come up less.",
          why:"Small differences in past counts are normal chance variation in a fair draw, not evidence that some numbers are less likely."
        },
        {
          t:"There is no problem; the law of large numbers makes rare numbers catch up.",
          why:"The law of large numbers works by diluting early differences over many draws. It does not make lagging numbers more likely."
        }
      ]
    },
    {
      id:"t3u11-q07",
      lesson:"t3u11-l6",
      level:2,
      q:"Sione simulates 20 coin flips and gets 65% heads. Then he simulates 2,000 flips and gets 50.8%. Which statement is right?",
      options:[
        {
          t:"The 2,000-flip result is the more reliable estimate; short runs wobble much more.",
          ok:true,
          why:"By the law of large numbers, the share from many flips is usually close to the true probability, while 20 flips often give anywhere from 30% to 70%."
        },
        {t:"The coin must have changed between the two simulations.", why:"Both results are typical of a fair coin. 13 heads in 20 is common."},
        {
          t:"The two results cancel out, so the true answer is their average, 57.9%.",
          why:"Averaging the shares gives the small run far too much weight. Combined, there are 1,029 heads in 2,020 flips: about 50.9%."
        },
        {
          t:"Simulations can’t tell you anything about real coins.",
          why:"A simulation of a fair coin shows exactly how much a fair coin’s results wobble, which is what helps us judge real results."
        }
      ]
    },
    {
      id:"t3u11-q08",
      lesson:"t3u11-l7",
      level:1,
      q:"Why might an R simulation start with `set.seed(42)`?",
      options:[
        {
          t:"So the same “random” numbers come out every time it runs",
          ok:true,
          why:"This makes the results repeatable. Computers make pseudo-random numbers from a starting value. Fixing the seed lets anyone reproduce and check the results."
        },
        {t:"To make the results more accurate", why:"The seed doesn’t change accuracy; more repeats do. It only fixes which random numbers are used."},
        {t:"To make the numbers truly random instead of pseudo-random", why:"The opposite: a seed makes the sequence predictable and repeatable."},
        {t:"Because 42 gives the most even results", why:"Any number works as a seed. 42 is just a popular choice."}
      ]
    },
    {
      id:"t3u11-q09",
      lesson:"t3u11-l6",
      level:3,
      q:"A fair coin is flipped 10,000 times. Which result is most plausible?",
      options:[
        {
          t:"Somewhere between about 4,900 and 5,100 heads",
          ok:true,
          why:"About 95% of runs of 10,000 fair flips give between 4,902 and 5,098 heads: within about 1 percentage point of 50%."
        },
        {
          t:"Exactly 5,000 heads, by the law of large numbers",
          why:"Exactly 5,000 is possible but has a probability of under 1%. The law makes the share close to 50%, not the count exactly half."
        },
        {
          t:"Between 4,995 and 5,005 heads, because the gap from half almost disappears",
          why:"The count gap usually grows with more flips (typically dozens here). Only the share gets closer to 50%."
        },
        {
          t:"Any number from 4,000 to 6,000 is about equally likely",
          why:"Results near 5,000 are far more likely than results near 4,000 or 6,000; 4,000 heads would be almost impossible."
        }
      ]
    },
    {
      id:"t3u11-q10",
      lesson:"t3u11-l2",
      level:1,
      q:"In a two-way table of counts, how do you find a **marginal** probability?",
      options:[
        {
          t:"Divide a row or column total by the grand total.",
          ok:true,
          why:"A marginal probability is about one variable on its own, so it uses a total from the margin of the table."
        },
        {t:"Divide an inside cell by the grand total.", why:"That gives a joint probability: both things happening."},
        {t:"Divide an inside cell by its row total.", why:"That gives a conditional probability: within that row’s group."},
        {t:"Add up all the inside cells.", why:"That gives the grand total, a count, not a probability."}
      ]
    },
    {
      id:"t3u11-q11",
      lesson:"t3u11-l8",
      level:2,
      q:"A survey of 400 adults (invented): of 200 under 40, 50 cycle to work; of 200 aged 40 or over, 30 cycle. What is **P(cycles | under 40)**?",
      options:[
        {t:"0.25", ok:true, why:"Look only at the 200 people under 40: 50 of them cycle. 50 ÷ 200 = 0.25."},
        {t:"0.125", why:"0.125 is 50 ÷ 400, the joint probability P(under 40 and cycles)."},
        {t:"0.625", why:"0.625 is 50 ÷ 80, P(under 40 | cycles): the condition is reversed."},
        {t:"0.2", why:"0.2 is 80 ÷ 400, the share of everyone who cycles. The question is about people under 40 only."}
      ]
    },
    {
      id:"t3u11-q12",
      lesson:"t3u11-l2",
      level:2,
      q:"Same survey: 200 under 40 (50 cycle) and 200 aged 40 or over (30 cycle). One person is picked at random. What is **P(under 40 or cycles)**?",
      options:[
        {t:"0.575", ok:true, why:"0.5 + 0.2 − 0.125 = 0.575. With counts: the 200 under 40 plus the 30 older cyclists = 230 of 400."},
        {t:"0.7", why:"0.7 adds 0.5 and 0.2 without subtracting the 50 people who are both under 40 and cyclists."},
        {t:"0.125", why:"0.125 is the “and” probability. “Or” includes anyone in either group."},
        {t:"0.5", why:"0.5 is P(under 40). The older cyclists also count."}
      ]
    },
    {
      id:"t3u11-q13",
      lesson:"t3u11-l8",
      level:3,
      q:"Same survey: 25% of people under 40 cycle, 15% of people 40 or over cycle, and 20% cycle overall. Are “cycling” and “age group” independent?",
      options:[
        {
          t:"No: the chance of cycling changes with age group (25% against 15%).",
          ok:true,
          why:"Independence would need P(cycles | under 40) = P(cycles) = 0.2. It is 0.25, so knowing the age group changes the chance."
        },
        {t:"Yes, because both age groups have 200 people.", why:"Equal group sizes say nothing about independence. Compare the rates of cycling in each group."},
        {t:"No, because they are mutually exclusive.", why:"They aren’t mutually exclusive: 50 people are both under 40 and cyclists."},
        {
          t:"Yes, because the overall rate (20%) is between 15% and 25%.",
          why:"The overall rate is always a weighted average of the group rates. Independence needs the group rates to be equal."
        }
      ]
    },
    {
      id:"t3u11-q14",
      lesson:"t3u11-l2",
      level:1,
      q:"Which pair of events is **mutually exclusive**?",
      options:[
        {t:"A random month has 31 days; the same month has 30 days", ok:true, why:"A month can’t have both 31 and 30 days, so the events can’t happen together."},
        {t:"Two different people each roll a 6", why:"Both can happen. These events are independent, not mutually exclusive."},
        {t:"A customer buys bread; the same customer also buys some milk", why:"A customer can buy both, so they aren’t mutually exclusive."},
        {t:"It rains today; it rains tomorrow", why:"Both days can be rainy."}
      ]
    },
    {
      id:"t3u11-q15",
      lesson:"t3u11-l8",
      level:2,
      q:"A phone’s face unlock fails 5% of the time, independently each try. What is the probability of **at least one failure** in 10 tries?",
      options:[
        {t:"About 0.40", ok:true, why:"P(no failures) = 0.95¹⁰ ≈ 0.599, so P(at least one) = 1 − 0.599 ≈ 0.401."},
        {t:"0.50", why:"0.50 adds 0.05 ten times. That counts tries with two or more failures more than once; use 1 − P(none)."},
        {t:"About 0.60", why:"0.60 is the chance of **no** failures. Subtract it from 1."},
        {t:"0.05", why:"0.05 is the chance of failing on one particular try. Over ten tries, at least one failure is much more likely."}
      ]
    },
    {
      id:"t3u11-q16",
      lesson:"t3u11-l8",
      level:2,
      q:"A box holds 12 eggs, and 5 are cracked. Two eggs are taken at random, without putting the first back. What is the probability that **both** are cracked?",
      options:[
        {t:"About 0.15", ok:true, why:"5/12 × 4/11 = 20/132 ≈ 0.152. After one cracked egg is taken, 4 cracked remain among 11."},
        {t:"About 0.17", why:"0.17 is 5/12 × 5/12, as if the first egg were put back."},
        {t:"About 0.42", why:"0.42 is 5/12, the chance for the first egg only."},
        {t:"About 0.83", why:"0.83 adds 5/12 twice. “Both” needs the multiplication rule."}
      ]
    },
    {
      id:"t3u11-q17",
      lesson:"t3u11-l8",
      level:3,
      q:"A post says: “Most people hurt in serious car crashes were wearing seat belts, so seat belts don’t help.” What is the main error?",
      options:[
        {
          t:"It uses P(belt | hurt) when the question needs P(hurt | belt) compared with P(hurt | no belt).",
          ok:true,
          why:"If most people wear belts, most crash victims will too. Whether belts help depends on the injury rate among belted versus unbelted people."
        },
        {t:"It should have used the addition rule.", why:"The problem is which conditional probability is being used, not the rule for “or”."},
        {t:"Seat belts and injuries are mutually exclusive.", why:"Belted people can be hurt; the events can happen together."},
        {
          t:"There is no error if the numbers are accurate.",
          why:"Accurate numbers answer the wrong question. Swapping the condition is the same mistake as the prosecutor’s fallacy."
        }
      ]
    },
    {
      id:"t3u11-q18",
      lesson:"t3u11-l8",
      level:3,
      q:"A report says each of a bridge’s two support cables has a 1 in 1,000 chance of failing in a storm, so both failing has a 1 in a million chance. What is the main concern?",
      options:[
        {
          t:"Failures may share causes, so they aren’t independent.",
          ok:true,
          why:"The same storm, corrosion or a design flaw could hit both, so the real chance could be much higher. Multiplying is valid only for independent events. Shared causes make joint failure far more likely than the product suggests."
        },
        {t:"The probabilities should have been added: 2 in 1,000.", why:"Adding gives the chance that at least one fails (roughly), not that both fail."},
        {t:"1 in a million is too small to be a probability.", why:"Any number from 0 to 1 is a valid probability, however small."},
        {t:"The cables are mutually exclusive, so both can’t fail.", why:"Both cables can fail in the same storm; that is exactly the worry."}
      ]
    },
    {
      id:"t3u11-q19",
      lesson:"t3u11-l3",
      level:1,
      q:"Which is a **discrete** random variable?",
      options:[
        {t:"The number of emails you receive in the next hour", ok:true, why:"A count with separate values (0, 1, 2…) is discrete."},
        {t:"The time until your next email arrives", why:"Time can take any value in a range, so it is continuous."},
        {t:"The weight of a randomly chosen apple", why:"Weight is a measurement on a continuous scale."},
        {t:"Tomorrow’s highest temperature", why:"Temperature is measured on a continuous scale, even if it is rounded when reported."}
      ]
    },
    {
      id:"t3u11-q20",
      lesson:"t3u11-l3",
      level:2,
      q:"A table claims to show a probability distribution: x = 0, 1, 2 with P(x) = 0.5, 0.3, 0.3. What is wrong?",
      options:[
        {
          t:"The probabilities add to 1.1, not exactly 1.",
          ok:true,
          why:"Every possible value is listed, so their probabilities must total 1. One of them is too large."
        },
        {t:"Two values can’t have the same probability.", why:"Equal probabilities are fine (a fair die has six)."},
        {t:"A probability distribution can’t include 0 as a value.", why:"0 is a perfectly good value, for example zero customers."},
        {t:"Nothing is wrong; probabilities can add to more than 1.", why:"For a complete list of possible values, the total must be exactly 1."}
      ]
    },
    {
      id:"t3u11-q21",
      lesson:"t3u11-l3",
      level:2,
      q:"A small theater sells x late tickets per day with these probabilities: 0: 0.1, 1: 0.3, 2: 0.4, 3: 0.2. What is the expected number of late tickets per day?",
      options:[
        {t:"1.7", ok:true, why:"0 × 0.1 + 1 × 0.3 + 2 × 0.4 + 3 × 0.2 = 0 + 0.3 + 0.8 + 0.6 = 1.7."},
        {t:"1.5", why:"1.5 is the plain average of 0, 1, 2 and 3. Weight each value by its probability."},
        {t:"2", why:"2 is the most likely value (0.4), not the long-run average."},
        {t:"0.25", why:"0.25 is the average of the probabilities, which always comes out as 1 ÷ (number of values)."}
      ]
    },
    {
      id:"t3u11-q22",
      lesson:"t3u11-l3",
      level:2,
      q:"You pay 3 to draw one card from a box of 10. One card wins 20; the others win nothing. What is your expected gain per game?",
      options:[
        {t:"−1", ok:true, why:"Expected winnings: 20 × 1/10 = 2. Subtract the 3 you paid: 2 − 3 = −1."},
        {t:"+17", why:"17 is your gain when you win (20 − 3). That happens only 1 time in 10."},
        {t:"+2", why:"2 is the average amount you get back. Subtract the cost."},
        {t:"−3", why:"−3 is your result when you lose. Average over both outcomes."}
      ]
    },
    {
      id:"t3u11-q23",
      lesson:"t3u11-l3",
      level:2,
      q:"A bet of 1 wins 2 (plus your stake back) with probability 0.25, and otherwise loses the 1. What is its expected value?",
      options:[
        {t:"−0.25", ok:true, why:"(+2) × 0.25 + (−1) × 0.75 = 0.50 − 0.75 = −0.25 per bet."},
        {t:"+0.50", why:"That counts only the winning side. Include the 75% of bets that lose 1."},
        {t:"−0.75", why:"That counts only the losing side. Add the expected winnings of 0.50."},
        {t:"0, because the prize is twice the stake", why:"A prize of twice the stake would be fair only if you won 1 time in 3. Here you win 1 time in 4."}
      ]
    },
    {
      id:"t3u11-q24",
      lesson:"t3u11-l9",
      level:3,
      q:"Dmitri’s bike is worth 800. He estimates a 4% chance it is stolen this year. Theft insurance costs 50 a year. Which statement is right?",
      options:[
        {
          t:"On average insurance costs him 18 more than it pays back.",
          ok:true,
          why:"Expected loss = 0.04 × 800 = 32. He is paying to avoid a small chance of losing 800. Paying 50 for certain costs 18 more on average, in exchange for removing a 4% chance of a big loss."
        },
        {
          t:"Insurance is a good deal, because 800 is much more than 50.",
          why:"The 800 is lost only 4% of the time, so the expected loss is 32, less than the premium."
        },
        {
          t:"Insurance is fair, because the insurer takes the risk.",
          why:"A fair price would equal the expected loss (32). 50 is above it, which pays the insurer’s costs and profit."
        },
        {
          t:"Expected value proves he should not insure.",
          why:"Expected value shows the average cost. Whether reducing risk is worth 18 a year depends on how much an 800 loss would hurt him."
        }
      ]
    },
    {
      id:"t3u11-q25",
      lesson:"t3u11-l9",
      level:2,
      q:"Bet A wins 10 or loses 10, each with probability 0.5. Bet B wins 1 or loses 1, each with probability 0.5. Which statement is right?",
      options:[
        {
          t:"Both have expected value 0, but A is much riskier.",
          ok:true,
          why:"Each outcome is 10 (or 1) from the mean of 0, so A’s SD is 10 against B’s 1. Same average, very different spread."
        },
        {t:"A has the higher expected value, because it can win 10.", why:"A can also lose 10, equally often, so its expected value is 0, the same as B’s."},
        {t:"They are the same bet, because both are 50–50.", why:"The chances are the same, but the amounts differ, so the spreads differ."},
        {
          t:"B is riskier, because small bets are played more often.",
          why:"Risk here is the spread of one bet’s outcome. A’s outcomes are ten times as far from the average."
        }
      ]
    },
    {
      id:"t3u11-q26",
      lesson:"t3u11-l9",
      level:3,
      q:"An insurer sells 10,000 independent policies. Each has an expected claim of 30 and an SD of 130. What can it expect for total claims?",
      options:[
        {
          t:"Very likely between about 274,000 and 326,000",
          ok:true,
          why:"Expected total = 10,000 × 30 = 300,000. SD of the total = 130 × √10,000 = 13,000, so about 95% of years fall within 300,000 ± 26,000."
        },
        {t:"Exactly 300,000", why:"300,000 is the expected total, but chance still moves it by thousands each year."},
        {
          t:"As unpredictable as a single policy, anywhere from 0 to millions",
          why:"Independent policies average out. The SD of the total grows only with √n, so the total is relatively steady."
        },
        {
          t:"Between 0 and 1,600,000, because the SD of the total is 1,300,000",
          why:"130 × 10,000 adds up the SDs. For independent policies the variances add, so the SD of the total is 130 × √10,000 = 13,000."
        }
      ]
    },
    {
      id:"t3u11-q27",
      lesson:"t3u11-l3",
      level:1,
      q:"Which statement about an expected value is true?",
      options:[
        {
          t:"It is a long-run average and may not be a value that can actually happen.",
          ok:true,
          why:"An expected 1.95 cakes a day is an average; no single day has 1.95 cakes."
        },
        {t:"It is the most likely single outcome.", why:"That is the mode. The expected value is a weighted average, which can differ from the mode."},
        {t:"It is what will happen next time.", why:"It describes many repeats, not the next one."},
        {t:"It is always one of the listed values.", why:"Averages often fall between possible values."}
      ]
    },
    {
      id:"t3u11-q28",
      lesson:"t3u11-l4",
      level:2,
      q:"Which situation breaks a binomial condition?",
      options:[
        {
          t:"Picking 5 names without replacement from a class of 12 and counting the left-handed ones",
          ok:true,
          why:"From such a small class, each pick changes the chances for the next, so trials aren’t independent with the same p."
        },
        {t:"Counting heads in 20 flips of a fair coin", why:"Fixed n, two outcomes, independent flips, p = 0.5 every time: binomial."},
        {
          t:"Counting how many of 15 independent free throws go in, for a player with a steady 70% rate",
          why:"If each throw is independent with p = 0.7, this fits the binomial."
        },
        {t:"Counting 6s in 60 rolls of a fair die", why:"n = 60, “6 or not”, independent rolls, p = 1/6: binomial."}
      ]
    },
    {
      id:"t3u11-q29",
      lesson:"t3u11-l4",
      level:2,
      q:"A fair coin is flipped 5 times. What is the probability of **exactly 3 heads**?",
      options:[
        {t:"0.3125", ok:true, why:"C(5, 3) × 0.5³ × 0.5² = 10 × 1/32 = 10/32 = 0.3125. In a spreadsheet: =BINOM.DIST(3,5,0.5,FALSE)."},
        {t:"0.125", why:"0.125 is 0.5³, the chance of three heads in three particular flips. You need exactly 3 of 5, in any order, with the other two tails."},
        {t:"0.5", why:"Exactly 3 heads isn’t a 50–50 event; 0, 1, 2, 4 and 5 heads are also possible."},
        {t:"0.03125", why:"0.03125 is 1/32, the chance of one particular sequence, such as HHHTT. There are 10 such sequences."}
      ]
    },
    {
      id:"t3u11-q30",
      lesson:"t3u11-l10",
      level:1,
      q:"What does `=BINOM.DIST(3,20,0.1,TRUE)` calculate?",
      options:[
        {t:"The probability of at most 3 successes in 20 trials, each with probability 0.1", ok:true, why:"TRUE makes it cumulative: 0, 1, 2 or 3 successes."},
        {t:"The probability of exactly 3 successes in 20 trials", why:"Exactly 3 needs FALSE as the last argument."},
        {t:"The probability of at least 3 successes", why:"At least 3 is 1 − BINOM.DIST(2,20,0.1,TRUE)."},
        {t:"The expected number of successes", why:"The expected number is n × p = 20 × 0.1 = 2; BINOM.DIST gives probabilities."}
      ]
    },
    {
      id:"t3u11-q31",
      lesson:"t3u11-l10",
      level:2,
      q:"A count X follows B(50, 0.2). What are its mean and standard deviation?",
      options:[
        {t:"Mean 10, SD about 2.83", ok:true, why:"Mean = np = 50 × 0.2 = 10. SD = √(np(1 − p)) = √(50 × 0.2 × 0.8) = √8 ≈ 2.83."},
        {t:"Mean 10, SD 8", why:"8 is the variance, np(1 − p). Take the square root for the SD."},
        {t:"Mean 0.2, SD 0.4", why:"Those describe a single trial (a 0 or 1), not the count over 50 trials."},
        {t:"Mean 10, SD about 3.16", why:"3.16 is √10, which leaves out the factor (1 − p) = 0.8."}
      ]
    },
    {
      id:"t3u11-q32",
      lesson:"t3u11-l10",
      level:3,
      q:"Hana plants 10 seeds that each sprout with probability 0.7. To find P(at least 8 sprout), she types `=1-BINOM.DIST(8,10,0.7,TRUE)` and gets 0.149. What should she have done?",
      options:[
        {
          t:"Use `=1-BINOM.DIST(7,10,0.7,TRUE)`, which gives 0.383",
          ok:true,
          why:"“At least 8” is 8, 9 or 10, so subtract P(X ≤ 7). Her formula subtracted P(X ≤ 8), which leaves only 9 or 10."
        },
        {t:"Nothing: 0.149 is the right answer", why:"0.149 is P(9 or 10). It leaves out exactly 8, which is the most likely single result above 7."},
        {t:"Use `=BINOM.DIST(8,10,0.7,FALSE)`", why:"That gives exactly 8 (0.233), not 8 or more."},
        {t:"Use `=BINOM.DIST(8,10,0.7,TRUE)`", why:"That gives at most 8 (0.851), the wrong end of the distribution."}
      ]
    },
    {
      id:"t3u11-q33",
      lesson:"t3u11-l10",
      level:2,
      q:"Which binomial distribution will look most like a symmetric bell?",
      options:[
        {t:"n = 100, p = 0.4", ok:true, why:"np = 40 and n(1 − p) = 60 are both well above 10, so the bars form a near-normal bell."},
        {t:"n = 10, p = 0.05", why:"np = 0.5: most of the probability is at 0, giving a strongly right-skewed shape."},
        {t:"n = 20, p = 0.95", why:"n(1 − p) = 1: the probability piles up near 20, strongly skewed left."},
        {t:"n = 5, p = 0.5", why:"It is symmetric but has only six bars; np = 2.5 is too small for a smooth bell."}
      ]
    },
    {
      id:"t3u11-q34",
      lesson:"t3u11-l11",
      level:3,
      q:"A supplier claims 2% of its parts are faulty. In a random sample of 100 parts, 6 are faulty. If the claim were true, P(6 or more faulty) ≈ 0.015. What is the best conclusion?",
      options:[
        {
          t:"It is fairly strong evidence that the fault rate is above 2%.",
          ok:true,
          why:"Under the claim, the expected count is 2 with SD 1.4; 6 or more happens only about 1.5% of the time. That is evidence against 2%, not proof. (It could also mean the sample doesn’t match the claim’s conditions.)"
        },
        {t:"The claim is proved false.", why:"Unlikely results do happen. A small probability is evidence, not proof."},
        {
          t:"The claim is supported, because 0.015 is close to 0.02.",
          why:"0.015 isn’t a fault rate; it is the chance of this many faults if the claim were true. Being small counts against the claim."
        },
        {
          t:"Nothing can be concluded, because 6 is a small number of faults.",
          why:"6 faults out of 100 is three times the claimed rate, and the binomial says how surprising that is."
        }
      ]
    },
    {
      id:"t3u11-q35",
      lesson:"t3u11-l4",
      level:1,
      q:"Which R call gives the probability of **exactly 4** successes in 10 trials with p = 0.3?",
      options:[
        {t:"dbinom(4, 10, 0.3)", ok:true, why:"d functions give the probability of one exact value: about 0.200 here."},
        {t:"pbinom(4, 10, 0.3)", why:"pbinom is cumulative: it gives P(X ≤ 4), about 0.850."},
        {t:"dbinom(0.3, 10, 4)", why:"The arguments are in the wrong order: successes first, then trials, then probability."},
        {t:"choose(10, 4)", why:"choose gives the number of ways to pick 4 of 10 (210), not a probability."}
      ]
    },
    {
      id:"t3u11-q36",
      lesson:"t3u11-l10",
      level:3,
      q:"Lucía surveys 30 people about something that about 10% of people do. She plans to treat the count of “yes” answers as normal. Is that reasonable?",
      options:[
        {
          t:"No: np = 3 is well below 10, so the count is skewed; use the binomial directly.",
          ok:true,
          why:"The success–failure condition needs np ≥ 10 and n(1 − p) ≥ 10. With an expected 3 yeses, the distribution is lopsided and a normal curve would mislead."
        },
        {t:"Yes: any count with 30 or more people is normal.", why:"There is no magic 30 for counts. What matters is the expected numbers of successes and failures."},
        {
          t:"Yes, as long as the people are chosen at random.",
          why:"Random sampling makes the binomial apply, but the binomial still isn’t bell-shaped when np is small."
        },
        {t:"No, because counts can never be close to normal.", why:"Counts with large np and n(1 − p) are very close to normal (Lesson 13 shows 100 coin flips)."}
      ]
    },
    {
      id:"t3u11-q37",
      lesson:"t3u11-l5",
      level:1,
      q:"For a continuous random variable such as a weight, what is the probability of one exact value, say exactly 72.000… kg?",
      options:[
        {t:"0", ok:true, why:"Probability is area under the density curve, and a single point has no width, so its area is 0. Only ranges have probabilities."},
        {t:"The height of the density curve at 72", why:"The height is a density, not a probability."},
        {t:"1 divided by the number of possible weights", why:"A continuous variable has infinitely many possible values, so this doesn’t work."},
        {t:"It depends on how common 72 kg is", why:"However common values near 72 kg are, one exact value still has zero area."}
      ]
    },
    {
      id:"t3u11-q38",
      lesson:"t3u11-l5",
      level:2,
      q:"Commute times are roughly normal with mean 30 minutes and SD 5. About what share of commutes take **more than 40 minutes**?",
      options:[
        {t:"About 2.3%", ok:true, why:"40 is 2 SDs above the mean (z = 2). The area to the right is 1 − 0.9772 = 0.0228: `=1-NORM.DIST(40,30,5,TRUE)`."},
        {t:"About 97.7%", why:"That is the share taking **less** than 40 minutes."},
        {t:"About 5%", why:"About 5% lie more than 2 SDs away on **both** sides together. Only half of that is above 40."},
        {t:"About 16%", why:"About 16% lie more than 1 SD above the mean (35 minutes). 40 is 2 SDs above."}
      ]
    },
    {
      id:"t3u11-q39",
      lesson:"t3u11-l5",
      level:2,
      q:"Scores are normal with mean 100 and SD 15. Which formula gives the share **between 90 and 110**?",
      options:[
        {t:"=NORM.DIST(110,100,15,TRUE)-NORM.DIST(90,100,15,TRUE)", ok:true, why:"Left area at 110 minus left area at 90 leaves the area between them: about 0.495."},
        {t:"=NORM.DIST(110,100,15,TRUE)+NORM.DIST(90,100,15,TRUE)", why:"Adding the two left areas counts everything below 90 twice. Subtract instead."},
        {t:"=NORM.DIST(110,100,15,FALSE)-NORM.DIST(90,100,15,FALSE)", why:"FALSE gives curve heights, not areas. By symmetry this one is exactly 0."},
        {t:"=1-NORM.DIST(110,100,15,TRUE)", why:"That is the share **above** 110."}
      ]
    },
    {
      id:"t3u11-q40",
      lesson:"t3u11-l12",
      level:2,
      q:"In an invented population, newborn weights are normal with mean 3.4 kg and SD 0.5 kg. Below what weight are the lightest 5%?",
      options:[
        {t:"About 2.58 kg", ok:true, why:"`=NORM.INV(0.05,3.4,0.5)`: z = −1.645, so 3.4 − 1.645 × 0.5 ≈ 2.58 kg."},
        {t:"About 2.42 kg", why:"That uses z = −1.96, which leaves 2.5% below, not 5%."},
        {t:"2.9 kg", why:"That is 1 SD below the mean, which leaves about 16% below."},
        {t:"About 4.22 kg", why:"That is the 95th percentile: the heaviest 5% are above it."}
      ]
    },
    {
      id:"t3u11-q41",
      lesson:"t3u11-l12",
      level:1,
      q:"In R, `qnorm(0.975)` returns 1.96. What does that number mean?",
      options:[
        {
          t:"97.5% of the standard normal lies below z = 1.96",
          ok:true,
          why:"That leaves 2.5% in each tail beyond ±1.96. qnorm gives the value with the stated area to its left. ±1.96 holds the middle 95%, which is why 1.96 appears in 95% confidence intervals."
        },
        {t:"There is a 1.96% chance of a value above 0.975", why:"The input 0.975 is an area and the output 1.96 is a z-value, not a percentage."},
        {t:"The standard normal curve’s height at 0.975 is 1.96", why:"That would be dnorm. A standard normal curve is never taller than about 0.4."},
        {t:"97.5% of values lie within 1.96 SDs of the mean", why:"95% lie within ±1.96 SDs; 97.5% lie below +1.96."}
      ]
    },
    {
      id:"t3u11-q42",
      lesson:"t3u11-l12",
      level:3,
      q:"A report models house prices in a town as normal, with mean 300,000 and SD 200,000, and concludes that about 7% of houses cost less than zero. What does this show?",
      options:[
        {
          t:"The normal model doesn’t fit these prices.",
          ok:true,
          why:"Prices are skewed right and can’t be negative. A model that predicts impossible values is a warning sign. House prices usually have a long right tail; a normal curve misdescribes them."
        },
        {t:"About 7% of houses must be given away for free.", why:"The 7% is an artifact of a poor model, not a fact about the houses."},
        {t:"The SD must have been calculated wrongly.", why:"The SD may be right; the problem is the bell shape assumed around it."},
        {t:"Nothing: normal models are always approximately right.", why:"Normal models suit roughly symmetric data. Strongly skewed data need a different approach."}
      ]
    },
    {
      id:"t3u11-q43",
      lesson:"t3u11-l13",
      level:2,
      q:"A coffee machine pours cups with mean 250 ml and SD 8 ml, independently. What is the SD of the **average** volume of 16 cups?",
      options:[
        {t:"2 ml", ok:true, why:"σ ÷ √n = 8 ÷ √16 = 8 ÷ 4 = 2 ml."},
        {t:"8 ml", why:"That is the SD of one cup. Averages vary less."},
        {t:"0.5 ml", why:"That is 8 ÷ 16. The SD shrinks with the square root of n."},
        {t:"32 ml", why:"That is 8 × √16, the SD of the **total** of 16 cups."}
      ]
    },
    {
      id:"t3u11-q44",
      lesson:"t3u11-l13",
      level:3,
      q:"Same machine: one cup under 246 ml happens about 31% of the time. A health inspector measures 16 cups and finds an **average** under 246 ml. How unusual is that if the machine is working as described?",
      options:[
        {
          t:"Unusual: about 2% of the time, because the average has SD 2 ml and 246 is 2 SDs below 250",
          ok:true,
          why:"For the average, z = (246 − 250) ÷ 2 = −2, and `pnorm(246, 250, 2)` ≈ 0.023. Short cups are common; a short average of 16 is not."
        },
        {t:"Common: about 31% of the time, the same as for one cup", why:"The average of 16 cups varies far less than one cup (SD 2 ml rather than 8)."},
        {t:"Impossible, because the mean is 250 ml", why:"It is possible, just rare. Averages still vary around 250."},
        {t:"About 50%, because an average is as likely to be below 250 as above", why:"That is true for “below 250”, but 246 is 2 SDs below for the average."}
      ]
    },
    {
      id:"t3u11-q45",
      lesson:"t3u11-l13",
      level:2,
      q:"A website gets 1,000 visitors, and each independently buys with probability 0.1. For a normal approximation to the number of buyers, which mean and SD should you use?",
      options:[
        {
          t:"Mean 100, SD about 9.5",
          ok:true,
          why:"np = 100 and √(np(1 − p)) = √(1,000 × 0.1 × 0.9) = √90 ≈ 9.49. Both np and n(1 − p) exceed 10, so the approximation is reasonable."
        },
        {t:"Mean 100, SD 10", why:"10 is √100 = √(np), which leaves out (1 − p). The correct SD is √90 ≈ 9.49."},
        {t:"Mean 100, SD 90", why:"90 is the variance, np(1 − p). Take the square root."},
        {t:"Mean 0.1, SD 0.3", why:"Those describe a single visitor (buy = 1, not = 0), not the count of 1,000."}
      ]
    },
    {
      id:"t3u11-q46",
      lesson:"t3u11-l1",
      level:2,
      q:"A betting site gives odds of **9 to 1 against** a team winning. If those odds were fair, what probability of winning would they mean?",
      options:[
        {t:"0.1 (1 in 10)", ok:true, why:"9 losing chances and 1 winning chance make 10 in all; 1 of them wins: 1 ÷ 10 = 0.1."},
        {t:"0.11 (1 in 9)", why:"That divides by the losing chances only. Add the winning chance: 9 + 1 = 10."},
        {t:"0.9", why:"That is the chance the team **loses**. “Against” puts the 9 on the losing side."},
        {t:"9, because odds already are a probability", why:"A probability can’t be above 1. Odds compare losing with winning chances and must be converted."}
      ]
    },
    {
      id:"t3u11-q47",
      lesson:"t3u11-l1",
      level:2,
      q:"A clinic recorded 240 first visits last year, and 18 of the patients did not come back for their follow-up. What is the best estimate of the chance that a new patient misses the follow-up?",
      options:[
        {t:"0.075", ok:true, why:"Relative frequency = 18 ÷ 240 = 0.075. Past cases give an estimate of the chance for a similar new case."},
        {t:"0.18", why:"That treats 18 as a percentage. It is a count: divide it by the 240 visits."},
        {t:"13.3", why:"That is 240 ÷ 18, the whole divided by the part. Divide the part by the whole."},
        {
          t:"It can’t be estimated, because each patient is different",
          why:"Individuals differ, but past data still give a sensible estimate of the chance for a similar patient."
        }
      ]
    },
    {
      id:"t3u11-q48",
      lesson:"t3u11-l6",
      level:1,
      q:"What does the spreadsheet formula `=IF(RAND()<0.2,1,0)` give?",
      options:[
        {
          t:"1 about 20% of the time and 0 otherwise, with a new result each time the sheet recalculates",
          ok:true,
          why:"RAND() is a random decimal from 0 to 1, below 0.2 on about 20% of tries. Then IF gives 1."
        },
        {t:"Always 0.2", why:"RAND() changes each time; the formula gives 0 or 1, not 0.2."},
        {t:"A random whole number from 0 to 20", why:"That would be RANDBETWEEN(0,20). This formula only gives 0 or 1."},
        {t:"1 about 80% of the time", why:"RAND() is **below** 0.2 only 20% of the time, and that is when IF gives 1."}
      ]
    },
    {
      id:"t3u11-q49",
      lesson:"t3u11-l6",
      level:2,
      q:"Priya simulates 50 coin flips in a sheet. Every time she types in another cell, the share of heads changes. What is going on?",
      options:[
        {
          t:"RAND and RANDBETWEEN recalculate when the sheet changes, so each edit is a new run of 50 flips",
          ok:true,
          why:"That is how simulation formulas work. Each new run shows how much 50 flips can wobble."
        },
        {t:"The sheet is broken; the share should stay fixed", why:"The changing numbers are intended. To keep one run, copy the cells and paste them as values only."},
        {t:"The coin is becoming less fair over time", why:"Each run uses a fresh set of fair random flips. The wobble is ordinary chance."},
        {t:"She needs to add more columns", why:"More flips would make the share wobble less, but it would still change on every recalculation."}
      ]
    },
    {
      id:"t3u11-q50",
      lesson:"t3u11-l7",
      level:1,
      q:"In the Data Lab, what does the line `p <- 18 / 37` do?",
      options:[
        {t:"Works out 18 ÷ 37 and stores it under the name p, printing nothing", ok:true, why:"`<-` stores a value. To see it, type `p` on a line of its own."},
        {t:"Prints 0.4864865", why:"Storing prints nothing. Only a value on a line of its own (or `print()`) is shown."},
        {t:"Checks whether p is less than −18 ÷ 37", why:"`<-` is one symbol, the arrow. A comparison would need a space: `p < -18 / 37`."},
        {t:"Gives an error, because p has not been created yet", why:"`<-` creates p. It doesn’t need to exist first."}
      ]
    },
    {
      id:"t3u11-q51",
      lesson:"t3u11-l7",
      level:2,
      q:"`rolls <- c(4, 6, 6, 1, 6, 3)`. What does `mean(rolls == 6)` give?",
      options:[
        {t:"0.5", ok:true, why:"`rolls == 6` gives FALSE, TRUE, TRUE, FALSE, TRUE, FALSE. TRUE counts as 1, so the mean is 3 ÷ 6 = 0.5: the share of 6s."},
        {t:"3", why:"3 is the number of 6s, which `sum(rolls == 6)` gives. `mean()` gives the share."},
        {t:"4.33", why:"4.33 is `mean(rolls)`, the average roll. The `== 6` turns each roll into TRUE or FALSE first."},
        {t:"TRUE", why:"`mean()` returns a number, the share of TRUE values."}
      ]
    },
    {
      id:"t3u11-q52",
      lesson:"t3u11-l7",
      level:1,
      q:"Why does `sample(c(\"H\", \"T\"), 10, replace = TRUE)` need `replace = TRUE`?",
      options:[
        {
          t:"So H and T stay possible on every draw; without it R stops after two draws",
          ok:true,
          why:"Without replacement, a two-item vector runs out after 2 draws, so asking for 10 gives an error."
        },
        {t:"So the flips are the same every time", why:"That is what `set.seed()` does, not `replace`."},
        {t:"To make heads and tails equally likely", why:"They are equally likely anyway. `prob = …` would change that, not `replace`."},
        {t:"To replace the old flips stored in the vector", why:"`replace` is about putting each drawn item back before the next draw."}
      ]
    },
    {
      id:"t3u11-q53",
      lesson:"t3u11-l7",
      level:2,
      q:"Kenji types `x <- 1,000` in the Data Lab and gets “unexpected ','”. What should he type?",
      options:[
        {t:"`x <- 1000`", ok:true, why:"In R a comma separates the parts of a function, so a comma inside a number splits it in two. Type numbers without thousands commas."},
        {t:"`x <- 1.000`", why:"In R a period is the decimal point, so 1.000 is one, not one thousand."},
        {t:"`x <- \"1,000\"`", why:"Quotes make text, not a number, so math with x would fail."},
        {t:"`X <- 1,000`", why:"A capital X is a different name, and the comma is still a problem."}
      ]
    },
    {
      id:"t3u11-q54",
      lesson:"t3u11-l7",
      level:2,
      q:"Two people run the same R simulation that starts with `set.seed(42)`. What happens?",
      options:[
        {
          t:"They get exactly the same random numbers and the same results",
          ok:true,
          why:"The seed fixes the start of the pseudo-random sequence, so the results can be checked and repeated."
        },
        {t:"They get different results, because the numbers are random", why:"Without a seed they would. With the same seed the numbers are identical."},
        {t:"Only the first random number is the same", why:"The whole sequence follows from the seed."},
        {t:"The results are more accurate than without a seed", why:"A seed makes results repeatable, not more accurate. More repeats make them more accurate."}
      ]
    },
    {
      id:"t3u11-q55",
      lesson:"t3u11-l2",
      level:1,
      q:"The chance that a train is on time is 0.87. What is the chance that it is **not** on time?",
      options:[
        {t:"0.13", ok:true, why:"The complement rule: 1 − 0.87 = 0.13."},
        {t:"0.87", why:"That is the chance it **is** on time."},
        {t:"1.87", why:"Probabilities can’t be above 1. Subtract from 1 instead of adding."},
        {t:"It can’t be found without more data", why:"An event and its complement always add up to 1, so 0.87 is enough."}
      ]
    },
    {
      id:"t3u11-q56",
      lesson:"t3u11-l2",
      level:2,
      q:"A table of 500 shoppers (invented) has these inside cells: paid by card and used a bag 180; paid by card, no bag 120; paid cash and used a bag 80; paid cash, no bag 120. What is P(used a bag), the marginal probability?",
      options:[
        {t:"0.52", ok:true, why:"Add the bag cells first: 180 + 80 = 260. Then 260 ÷ 500 = 0.52."},
        {t:"0.36", why:"0.36 is 180 ÷ 500, the joint probability P(card and bag). Cash shoppers with bags count too."},
        {t:"0.6", why:"0.6 is 180 ÷ 300, P(bag | card). The marginal uses all 500 shoppers."},
        {t:"0.16", why:"0.16 is 80 ÷ 500, only the cash shoppers with a bag."}
      ]
    },
    {
      id:"t3u11-q57",
      lesson:"t3u11-l2",
      level:2,
      q:"In a survey, P(owns a bike) = 0.4, P(owns a car) = 0.7 and P(owns both) = 0.25. What is P(owns a bike or a car)?",
      options:[
        {t:"0.85", ok:true, why:"0.4 + 0.7 − 0.25 = 0.85. The people with both were counted twice, so subtract them once."},
        {t:"1.1", why:"1.1 adds without subtracting the overlap. A probability above 1 is the alarm."},
        {t:"0.25", why:"0.25 is the “and” probability. “Or” includes everyone with either."},
        {t:"0.28", why:"0.28 is 0.4 × 0.7, which would be P(both) only if the two were independent."}
      ]
    },
    {
      id:"t3u11-q58",
      lesson:"t3u11-l8",
      level:2,
      q:"A box has 5 tickets, 2 of them winners. You draw two without putting the first back. Using a tree, what is P(exactly one winner)?",
      options:[
        {t:"0.6", ok:true, why:"Two paths: win then lose 2/5 × 3/4 = 0.3, and lose then win 3/5 × 2/4 = 0.3. Add the paths: 0.6."},
        {t:"0.3", why:"0.3 is one path only. Exactly one winner can happen in either order."},
        {t:"0.1", why:"0.1 is 2/5 × 1/4, both winners."},
        {t:"0.48", why:"0.48 is 2 × 0.4 × 0.6, the answer **with** replacement. Without it, the second draw’s chances change."}
      ]
    },
    {
      id:"t3u11-q59",
      lesson:"t3u11-l9",
      level:3,
      q:"A phone shop sells 400 independent repair plans. Each costs it 20 on average, with an SD of 90. What is the SD of the shop’s total repair cost?",
      options:[
        {t:"1,800", ok:true, why:"SD of a total = σ × √n = 90 × √400 = 90 × 20 = 1,800. The expected total is 400 × 20 = 8,000."},
        {t:"36,000", why:"36,000 is 90 × 400, adding up the SDs. For independent plans the variances add, so the SD grows with √n."},
        {t:"4.5", why:"4.5 is 90 ÷ 20, the SD of the **average** cost per plan."},
        {t:"8,000", why:"8,000 is the expected total cost, not its SD."}
      ]
    },
    {
      id:"t3u11-q60",
      lesson:"t3u11-l9",
      level:1,
      q:"For a random variable, how are the variance and the standard deviation related?",
      options:[
        {
          t:"The SD is the square root of the variance, so it is back in the original units",
          ok:true,
          why:"The variance is the probability-weighted average of squared gaps; its square root is the SD."
        },
        {t:"They are two names for the same number", why:"The variance is in squared units; the SD is its square root."},
        {t:"The variance is the SD divided by n", why:"That mixes in the rule for averages. Variance = SD²."},
        {t:"The variance is always smaller than the SD", why:"Only when the SD is below 1. For an SD of 3, the variance is 9."}
      ]
    },
    {
      id:"t3u11-q61",
      lesson:"t3u11-l9",
      level:2,
      q:"Each of 50 independent bets has an expected value of −0.1. What is the expected total over the 50 bets?",
      options:[
        {t:"−5", ok:true, why:"Expected values add: 50 × (−0.1) = −5."},
        {t:"−0.1", why:"That is the expected value of one bet."},
        {t:"−0.71", why:"That multiplies by √50. The square root is for the SD of a total, not its expected value."},
        {t:"0, because wins and losses even out", why:"They don’t: the negative expected value adds up bet after bet."}
      ]
    },
    {
      id:"t3u11-q62",
      lesson:"t3u11-l4",
      level:2,
      q:"Work out C(6, 2), the number of ways to choose which 2 of 6 trials are the successes.",
      options:[
        {t:"15", ok:true, why:"6 choices for the first × 5 for the second = 30; each pair was counted twice, so 30 ÷ 2 = 15."},
        {t:"30", why:"30 counts every pair twice, once in each order. Divide by 2."},
        {t:"12", why:"12 is 6 × 2. The second choice has 5 trials left: 6 × 5 ÷ 2."},
        {t:"36", why:"36 is 6 × 6, which lets the same trial be picked twice."}
      ]
    },
    {
      id:"t3u11-q63",
      lesson:"t3u11-l4",
      level:1,
      q:"What does the last argument FALSE do in `=BINOM.DIST(2,10,0.25,FALSE)`?",
      options:[
        {
          t:"It asks for the probability of exactly 2 successes",
          ok:true,
          why:"FALSE gives one bar of the distribution: exactly k. In R, that is `dbinom(2, 10, 0.25)`."
        },
        {t:"It asks for the probability of 2 or fewer", why:"That is TRUE, the cumulative version."},
        {t:"It says the trials are not independent", why:"BINOM.DIST always assumes independent trials; the last argument chooses exactly or cumulative."},
        {t:"It switches off the formula", why:"FALSE is a setting of the function, not an off switch."}
      ]
    },
    {
      id:"t3u11-q64",
      lesson:"t3u11-l4",
      level:2,
      q:"A simulation of 10,000 guessed quizzes gives 0.2804 for exactly 2 right; the exact binomial value is 0.2816. What explains the difference?",
      options:[
        {
          t:"Ordinary chance wobble in the simulation; more runs would bring it closer",
          ok:true,
          why:"A simulated share has its own random error, which shrinks as the number of runs grows."
        },
        {t:"The binomial formula is wrong", why:"The formula is exact under the BINS conditions. The simulation is the estimate."},
        {t:"The simulation used the wrong probability", why:"A difference of 0.001 is normal for 10,000 runs; a wrong p would show a bigger, steady gap."},
        {t:"Simulations can’t estimate probabilities", why:"They can, and here it is within about one percentage point."}
      ]
    },
    {
      id:"t3u11-q65",
      lesson:"t3u11-l10",
      level:2,
      q:"A count X follows B(20, 0.3). Which spreadsheet formula gives P(**fewer than 5**)?",
      options:[
        {t:"`=BINOM.DIST(4,20,0.3,TRUE)`", ok:true, why:"“Fewer than 5” means 0 to 4, so it is “at most 4”."},
        {t:"`=BINOM.DIST(5,20,0.3,TRUE)`", why:"That includes exactly 5. “Fewer than 5” stops at 4."},
        {t:"`=1-BINOM.DIST(4,20,0.3,TRUE)`", why:"That is 5 or more, the opposite end."},
        {t:"`=BINOM.DIST(4,20,0.3,FALSE)`", why:"That is exactly 4 only."}
      ]
    },
    {
      id:"t3u11-q66",
      lesson:"t3u11-l11",
      level:1,
      q:"In judging a claim with a binomial probability, what do you assume while you calculate?",
      options:[
        {t:"That the claim is true", ok:true, why:"You ask how surprising the data would be **if** the claim were true."},
        {t:"That the claim is false", why:"You start from the claim, then see whether the data fit it badly."},
        {t:"That the sample is exactly typical", why:"Samples vary; the calculation measures how much."},
        {t:"Nothing at all", why:"The binomial needs a p, and that p comes from the claim."}
      ]
    },
    {
      id:"t3u11-q67",
      lesson:"t3u11-l11",
      level:2,
      q:"A claim says 60% of members support a plan. In a random sample of 30 members, only 12 do. Which probability judges the claim?",
      options:[
        {
          t:"P(12 or fewer support it) if p = 0.6: `pbinom(12, 30, 0.6)`",
          ok:true,
          why:"Fewer than expected were seen, so ask how often a count this low or lower happens under the claim. It is about 0.021."
        },
        {t:"P(exactly 12) if p = 0.6", why:"Any single count is fairly unlikely. Include everything as extreme or more extreme."},
        {t:"P(12 or more) if p = 0.6", why:"That looks at the wrong tail: the worry is too **few** supporters."},
        {t:"12 ÷ 30 = 0.4", why:"That is the sample share. It doesn’t say how surprising 0.4 is if 0.6 were true."}
      ]
    },
    {
      id:"t3u11-q68",
      lesson:"t3u11-l11",
      level:2,
      q:"Under a claim, a result at least as extreme as yours has probability 0.35. What is the best conclusion?",
      options:[
        {
          t:"The data fit the claim well; they give no evidence against it",
          ok:true,
          why:"Results like this happen about a third of the time under the claim. That doesn’t prove the claim, but it gives no reason to doubt it."
        },
        {t:"The claim is proved true", why:"Fitting the data is not proof; other values could fit too."},
        {t:"There is a 35% chance the claim is true", why:"0.35 is a chance of the data **given** the claim, not a chance of the claim."},
        {t:"The claim is probably false, because 0.35 is less than 0.5", why:"0.35 is a large probability for a result at least this extreme. It isn’t surprising."}
      ]
    },
    {
      id:"t3u11-q69",
      lesson:"t3u11-l11",
      level:3,
      q:"A seed company claims 90% of seeds sprout. Rui plants 20 seeds in one waterlogged tray and only 13 sprout; under the claim, P(13 or fewer) = 0.0024. What should he say?",
      options:[
        {
          t:"The result is very unlikely under the claim, but the waterlogged tray may have broken the conditions, so he should test again",
          ok:true,
          why:"A tiny probability is evidence against the claim **or** against a condition, such as all seeds sharing one bad tray."
        },
        {t:"The company lied, and the probability proves it", why:"Small probabilities are evidence, not proof, and the conditions are doubtful here."},
        {t:"Nothing: 13 is close enough to 18", why:"Under the claim, 13 or fewer happens about 1 time in 400. That is not close."},
        {t:"The chance the claim is true is 0.0024", why:"That number is the chance of the data if the claim is true, not the chance of the claim."}
      ]
    },
    {
      id:"t3u11-q70",
      lesson:"t3u11-l11",
      level:1,
      q:"Why do we ask about “14 or fewer” sprouting rather than “exactly 14”?",
      options:[
        {
          t:"Every single count is fairly unlikely; what matters is how rare this result and anything worse are together",
          ok:true,
          why:"Even the most likely count, 18, has a chance of only 0.29. The tail of results at least as extreme measures surprise."
        },
        {t:"Because exactly 14 can’t be calculated", why:"It can: `dbinom(14, 20, 0.9)`. It just answers the wrong question."},
        {
          t:"Because “or fewer” always gives a bigger number, which is safer",
          why:"Size isn’t the point; the tail matches the question “how surprising is this result or worse?”."
        },
        {t:"Because pbinom is more accurate than dbinom", why:"Both are exact. They answer different questions."}
      ]
    },
    {
      id:"t3u11-q71",
      lesson:"t3u11-l5",
      level:1,
      q:"What does `=NORM.DIST(170,165,7,FALSE)` give?",
      options:[
        {t:"The height of the normal curve at 170, which is not a probability", ok:true, why:"FALSE gives the density (the curve’s height). For an area, use TRUE."},
        {t:"The share of values below 170", why:"That needs TRUE as the last argument."},
        {t:"The share of values above 170", why:"That is 1 minus NORM.DIST(170,165,7,TRUE)."},
        {t:"The z-score of 170", why:"The z-score is (170 − 165) ÷ 7 ≈ 0.71; NORM.DIST returns an area or a height."}
      ]
    },
    {
      id:"t3u11-q72",
      lesson:"t3u11-l5",
      level:2,
      q:"Weights of apples are normal with mean 150 g and SD 20 g. Which is true?",
      options:[
        {
          t:"P(weight < 150 g) and P(weight ≤ 150 g) are both 0.5",
          ok:true,
          why:"For a continuous variable a single point has no area, so “<” and “≤” give the same area: half the curve."
        },
        {t:"P(weight = 150 g) is the biggest probability, about 0.4", why:"A single exact value has probability 0; only ranges have areas."},
        {t:"P(weight ≤ 150 g) is a little more than P(weight < 150 g)", why:"The extra point adds no area for a continuous variable."},
        {t:"P(weight < 150 g) is 0.68", why:"68% are within 1 SD of the mean (130 to 170 g); half are below the mean."}
      ]
    },
    {
      id:"t3u11-q73",
      lesson:"t3u11-l5",
      level:2,
      q:"Heights in a group are normal with mean 170 cm and SD 8 cm. Using z and the table (z = 1.5 has area 0.9332 to its left), what share are **taller than 182 cm**?",
      options:[
        {t:"About 6.7%", ok:true, why:"z = (182 − 170) ÷ 8 = 1.5. The area to the right is 1 − 0.9332 = 0.0668."},
        {t:"About 93.3%", why:"That is the share **shorter** than 182 cm."},
        {t:"About 1.5%", why:"1.5 is the z-score, not an area."},
        {t:"About 2.5%", why:"2.5% is above z = 1.96. Here z is only 1.5."}
      ]
    },
    {
      id:"t3u11-q74",
      lesson:"t3u11-l12",
      level:2,
      q:"Waiting times at a counter are roughly normal with mean 6 minutes and SD 2. A manager wants the time that only the slowest 5% exceed. Which formula?",
      options:[
        {
          t:"`=NORM.INV(0.95,6,2)`",
          ok:true,
          why:"The slowest 5% are above the 95th percentile, and NORM.INV takes the area to the left: 0.95. It gives about 9.3 minutes."
        },
        {t:"`=NORM.INV(0.05,6,2)`", why:"That is the 5th percentile, the quickest 5%."},
        {t:"`=NORM.DIST(0.95,6,2,TRUE)`", why:"NORM.DIST goes from a value to an area. Here you have an area and want a value."},
        {t:"`=6+0.05*2`", why:"The 5% must be turned into a z-value first (1.645), not multiplied by the SD."}
      ]
    },
    {
      id:"t3u11-q75",
      lesson:"t3u11-l12",
      level:3,
      q:"A juice machine has SD 4 ml. The company wants at most 1% of bottles under 330 ml. What mean should it set? (qnorm(0.01) = −2.326.)",
      options:[
        {t:"About 339.3 ml", ok:true, why:"330 must be 2.326 SDs below the mean: 330 + 2.326 × 4 = 339.3 ml."},
        {t:"About 320.7 ml", why:"That subtracts instead of adds: with that mean, 99% of bottles would be short."},
        {t:"330 ml", why:"With the mean at 330, half the bottles would be short."},
        {t:"About 334 ml", why:"That adds only 1 SD, which leaves about 16% short."}
      ]
    },
    {
      id:"t3u11-q76",
      lesson:"t3u11-l12",
      level:2,
      q:"Delivery times (invented) have mean 2 days and SD 1.5 days. A normal model says 9% of deliveries take less than 0 days. What does this suggest?",
      options:[
        {
          t:"A normal model fits badly: the times have a floor at 0 and are probably skewed",
          ok:true,
          why:"A model that predicts impossible values is a warning sign. Look at a histogram before using normal areas."
        },
        {t:"9% of deliveries arrive before they are sent", why:"Negative times are impossible; the 9% comes from the wrong model."},
        {t:"The SD must be wrong", why:"The SD may be right; the bell shape around it is what fails."},
        {t:"Nothing; normal models are always roughly right", why:"They suit roughly symmetric data, not data with a floor near the mean."}
      ]
    },
    {
      id:"t3u11-q77",
      lesson:"t3u11-l13",
      level:2,
      q:"For 100 fair coin flips, why do we use the cut-off 59.5 to approximate P(60 or more heads) with a normal curve?",
      options:[
        {
          t:"Each count is a bar 1 wide, and the bar for 60 starts at 59.5",
          ok:true,
          why:"Using 59.5 includes the whole bar for 60; using 60 would leave out its left half."
        },
        {t:"Because 59.5 is the mean", why:"The mean is 50."},
        {t:"To make the answer exactly equal to the binomial", why:"It brings the approximation very close (0.0287 against 0.0284), but not exactly equal."},
        {t:"Because normal curves can’t use whole numbers", why:"They can; the half step is about matching bars to areas."}
      ]
    },
    {
      id:"t3u11-q78",
      lesson:"t3u11-l13",
      level:2,
      q:"Single values have SD 12. Which is the SD of the **average** of 9 independent values, and which of their **total**?",
      options:[
        {t:"Average 4, total 36", ok:true, why:"Average: 12 ÷ √9 = 4. Total: 12 × √9 = 36."},
        {t:"Average 36, total 4", why:"The two are swapped: averages vary less than single values, totals more."},
        {t:"Average 1.33, total 108", why:"Those divide and multiply by 9 instead of by √9 = 3."},
        {t:"Average 12, total 12", why:"Averages and totals of independent values don’t keep the single-value SD."}
      ]
    },
    {
      id:"t3u11-q79",
      lesson:"t3u11-l13",
      level:1,
      q:"Why do averages of many independent values tend to follow a normal curve, even when single values don’t?",
      options:[
        {
          t:"Highs and lows partly cancel, and the central limit theorem says the average’s shape gets close to normal as n grows",
          ok:true,
          why:"Single die rolls are flat, but averages of 50 rolls are bell-shaped; Unit 7 builds on this."
        },
        {t:"Because every data set is normal", why:"Many are not: incomes and waiting times are skewed. Averages of them still become close to normal."},
        {t:"Because averages always equal the mean exactly", why:"Averages vary, but less than single values: SD σ ÷ √n."},
        {t:"Because computers round the values", why:"Rounding has nothing to do with it."}
      ]
    }
  ]
});

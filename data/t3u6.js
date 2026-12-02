/* Track 3 · Unit 7 · Samples, uncertainty and inference (redone Dec 2026: 11 lessons) */
ICA.addUnit({
  id: "t3u6",
  track: "t3",
  n: 7,
  title: "Samples, uncertainty and inference",
  icon: "🎲",
  apps: {
    ms: "Excel",
    google: "Google Sheets",
    libre: "LibreOffice Calc",
    apple: "Numbers"
  },
  blurb: "Learn how a sample can tell you about a whole population, and how sure it lets you be. Simulate sampling distributions in R, build confidence intervals, find p-values by shuffling and with t-tests, test tables with chi-square, fit a regression line, and see how tests go wrong. Eleven lessons; everything works on a phone, in the Formula Lab and the Data Lab.",
  goals: [
    "Simulate a sampling distribution, calculate a standard error, and state the central limit theorem with its conditions",
    "Build and interpret confidence intervals for a mean and a proportion",
    "Find and read p-values by shuffling and with one-sample, paired and Welch t-tests",
    "Test a two-way table with chi-square, and fit, read and test a regression line",
    "Explain type I and II errors and power, and apply the Bonferroni, Holm and Benjamini–Hochberg corrections"
  ],
  read: [
    {
      book: "ostat",
      where: "Chapters 7–12: “The Central Limit Theorem”, “Confidence Intervals”, “Hypothesis Testing with One Sample”, “Hypothesis Testing with Two Samples”, “The Chi-Square Distribution” and “Linear Regression and Correlation”",
      note: "Each lesson below points to the exact sections."
    },
    {
      book: "openintro",
      where: "Chapter 5, “Foundations for inference”; Chapter 7, “Inference for numerical data”; Section 6.4 and Chapter 8",
      note: "A second telling with real data sets, slightly more mathematical."
    }
  ],
  lessons: [
    {
      id: "t3u6-l1",
      title: "Sampling distributions and the standard error",
      minutes: 95,
      hook: {
        q: "Roll a fair die 10 times and work out the average of the 10 rolls. Now imagine doing that thousands of times. What shape does the collection of averages make?",
        options: [
          "Flat, like a single die: every average from 1 to 6 about equally common",
          "A bell shape centered on 3.5",
          "Skewed, with most averages near 1 or 6",
          "Two peaks, one near 2 and one near 5"
        ],
        answer: 1,
        reveal: "**A bell shape centered on 3.5.** A single roll is flat (each face 1 in 6), but averages of 10 rolls pile up near 3.5, because an extreme average needs almost every roll to be extreme. That pile of averages is called a sampling distribution. In this lesson you build one yourself in R and measure its spread."
      },
      goals: [
        "Tell a population parameter from a sample statistic, and explain sampling variability",
        "Build a sampling distribution by simulation in R, and say how it differs from the data",
        "Calculate the standard error of a mean with σ ÷ √n",
        "Use “about 95% of sample means fall within 2 standard errors” to judge how far off one sample mean is likely to be"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 7, Section 7.1 “The Central Limit Theorem for Sample Means (Averages)”"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.1 “Point estimates and sampling variability”, Sections 5.1.1 and 5.1.2"
        }
      ],
      learn: [
        {
          h: "One sample, many possible samples",
          body: [
            {
              lead: "Every sample is one draw from a huge number of possible samples, and each would give a slightly different answer."
            },
            "**Time for this lesson:** about 20 minutes of reading and about 75 minutes of practice. Everything **works on a phone**: the Data Lab’s R scratchpad, the Formula Lab and a calculator.",
            "Suppose a city wants the average commute time of its workers. Asking everyone is impossible, so it asks a [[random-sample|random sample]] of 400. The true average for all workers is a [[population-parameter|parameter]]: a fixed number that nobody knows. The sample’s average is a [[sample-statistic|statistic]]: a number calculated from the data. We use the statistic as an **estimate** of the parameter, our best guess at it.",
            "If the city drew a second random sample of 400, its average would differ a little, because different people were picked. This chance wobble is **sampling variability**. It isn’t a mistake. It happens whenever chance chooses who is measured.",
            "Statisticians write the population mean as μ (the Greek letter “mu”) and the population SD as σ (“sigma”), as in Unit 6. The mean of a sample is written x̄ (“x-bar”).",
            "**Statistical inference** means reasoning from a statistic back to a parameter, while taking the wobble into account. Its main tool is the [[sampling-distribution|sampling distribution]]: the distribution of a statistic (such as the mean) over all the possible samples of the same size.",
            {
              table: [
                [
                  "Distribution of…",
                  "What it shows",
                  "Do you see it?"
                ],
                [
                  "The population",
                  "Every individual value (all workers’ commutes)",
                  "Almost never"
                ],
                [
                  "One sample (your data)",
                  "The values you measured (400 commutes)",
                  "Yes: this is your data"
                ],
                [
                  "A statistic (the sampling distribution)",
                  "The values the mean could take across many samples of 400",
                  "No: you imagine it, or simulate it"
                ]
              ]
            },
            {
              warn: "These three are easy to mix up. A [[histogram-chart|histogram]] of your 400 commute times shows the *data*. A histogram of 1,000 sample means from 1,000 simulated samples shows a *sampling distribution*. They have very different spreads."
            }
          ]
        },
        {
          h: "Simulate it: rolling dice",
          body: [
            "In real life we get only one sample, so we never see a sampling distribution. But when we know the population, a computer can draw thousands of samples and show it to us. A fair die is a good first population: the values 1 to 6, equally likely, with mean 3.5 and [[standard-deviation|standard deviation]] (SD) 1.71.",
            "The figure shows 10,000 simulated results for three sample sizes: single rolls, averages of 2 rolls and averages of 10 rolls.",
            {
              fig: "<svg viewBox=\"0 0 340 392\"><text x=\"8\" y=\"22\">One roll</text><text class=\"s\" x=\"332\" y=\"22\" text-anchor=\"end\">SD 1.71</text><rect class=\"d-lup\" x=\"30\" y=\"37.6\" width=\"48.3\" height=\"76.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"78.3\" y=\"37.7\" width=\"48.3\" height=\"76.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"126.7\" y=\"36.9\" width=\"48.3\" height=\"77.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"175\" y=\"37.4\" width=\"48.3\" height=\"76.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"223.3\" y=\"38.5\" width=\"48.3\" height=\"75.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"271.7\" y=\"36\" width=\"48.3\" height=\"78\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M30 114 L320 114\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M54.2 114 L54.2 118\" stroke-width=\"1\"/><text class=\"s\" x=\"54.2\" y=\"131\" text-anchor=\"middle\">1</text><path class=\"d-ink\" d=\"M102.5 114 L102.5 118\" stroke-width=\"1\"/><text class=\"s\" x=\"102.5\" y=\"131\" text-anchor=\"middle\">2</text><path class=\"d-ink\" d=\"M150.8 114 L150.8 118\" stroke-width=\"1\"/><text class=\"s\" x=\"150.8\" y=\"131\" text-anchor=\"middle\">3</text><path class=\"d-ink\" d=\"M199.2 114 L199.2 118\" stroke-width=\"1\"/><text class=\"s\" x=\"199.2\" y=\"131\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M247.5 114 L247.5 118\" stroke-width=\"1\"/><text class=\"s\" x=\"247.5\" y=\"131\" text-anchor=\"middle\">5</text><path class=\"d-ink\" d=\"M295.8 114 L295.8 118\" stroke-width=\"1\"/><text class=\"s\" x=\"295.8\" y=\"131\" text-anchor=\"middle\">6</text><text x=\"8\" y=\"150\">Mean of 2 rolls</text><text class=\"s\" x=\"332\" y=\"150\" text-anchor=\"end\">SD 1.21</text><rect class=\"d-lup\" x=\"42.1\" y=\"228.2\" width=\"24.2\" height=\"13.8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"66.2\" y=\"215.6\" width=\"24.2\" height=\"26.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"90.4\" y=\"204.5\" width=\"24.2\" height=\"37.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"114.6\" y=\"188.7\" width=\"24.2\" height=\"53.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"138.8\" y=\"180.9\" width=\"24.2\" height=\"61.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"162.9\" y=\"164\" width=\"24.2\" height=\"78\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"187.1\" y=\"174.2\" width=\"24.2\" height=\"67.8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"211.2\" y=\"190.7\" width=\"24.2\" height=\"51.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"235.4\" y=\"204.7\" width=\"24.2\" height=\"37.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"259.6\" y=\"214.8\" width=\"24.2\" height=\"27.2\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"283.8\" y=\"227.3\" width=\"24.2\" height=\"14.7\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M30 242 L320 242\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M54.2 242 L54.2 246\" stroke-width=\"1\"/><text class=\"s\" x=\"54.2\" y=\"259\" text-anchor=\"middle\">1</text><path class=\"d-ink\" d=\"M102.5 242 L102.5 246\" stroke-width=\"1\"/><text class=\"s\" x=\"102.5\" y=\"259\" text-anchor=\"middle\">2</text><path class=\"d-ink\" d=\"M150.8 242 L150.8 246\" stroke-width=\"1\"/><text class=\"s\" x=\"150.8\" y=\"259\" text-anchor=\"middle\">3</text><path class=\"d-ink\" d=\"M199.2 242 L199.2 246\" stroke-width=\"1\"/><text class=\"s\" x=\"199.2\" y=\"259\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M247.5 242 L247.5 246\" stroke-width=\"1\"/><text class=\"s\" x=\"247.5\" y=\"259\" text-anchor=\"middle\">5</text><path class=\"d-ink\" d=\"M295.8 242 L295.8 246\" stroke-width=\"1\"/><text class=\"s\" x=\"295.8\" y=\"259\" text-anchor=\"middle\">6</text><text x=\"8\" y=\"278\">Mean of 10 rolls</text><text class=\"s\" x=\"332\" y=\"278\" text-anchor=\"end\">SD 0.54</text><rect class=\"d-lup\" x=\"85.6\" y=\"369.7\" width=\"4.8\" height=\"0.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"90.4\" y=\"369.5\" width=\"4.8\" height=\"0.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"95.3\" y=\"369.3\" width=\"4.8\" height=\"0.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"100.1\" y=\"368.6\" width=\"4.8\" height=\"1.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"104.9\" y=\"368\" width=\"4.8\" height=\"2\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"109.8\" y=\"364.8\" width=\"4.8\" height=\"5.2\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"114.6\" y=\"363.1\" width=\"4.8\" height=\"6.9\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"119.4\" y=\"359.8\" width=\"4.8\" height=\"10.2\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"124.3\" y=\"354.9\" width=\"4.8\" height=\"15.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"129.1\" y=\"347.7\" width=\"4.8\" height=\"22.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"133.9\" y=\"344.5\" width=\"4.8\" height=\"25.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"138.8\" y=\"337.4\" width=\"4.8\" height=\"32.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"143.6\" y=\"327.5\" width=\"4.8\" height=\"42.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"148.4\" y=\"317.1\" width=\"4.8\" height=\"52.9\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"153.3\" y=\"315.5\" width=\"4.8\" height=\"54.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"158.1\" y=\"306.4\" width=\"4.8\" height=\"63.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"162.9\" y=\"304.3\" width=\"4.8\" height=\"65.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"167.8\" y=\"296\" width=\"4.8\" height=\"74\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"172.6\" y=\"292\" width=\"4.8\" height=\"78\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"177.4\" y=\"302.9\" width=\"4.8\" height=\"67.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"182.3\" y=\"302.8\" width=\"4.8\" height=\"67.2\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"187.1\" y=\"306.9\" width=\"4.8\" height=\"63.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"191.9\" y=\"312.6\" width=\"4.8\" height=\"57.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"196.8\" y=\"320.9\" width=\"4.8\" height=\"49.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"201.6\" y=\"328.4\" width=\"4.8\" height=\"41.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"206.4\" y=\"335.6\" width=\"4.8\" height=\"34.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"211.3\" y=\"345.7\" width=\"4.8\" height=\"24.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"216.1\" y=\"350\" width=\"4.8\" height=\"20\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"220.9\" y=\"356.6\" width=\"4.8\" height=\"13.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"225.8\" y=\"360.9\" width=\"4.8\" height=\"9.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"230.6\" y=\"363.2\" width=\"4.8\" height=\"6.8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"235.4\" y=\"366.1\" width=\"4.8\" height=\"3.9\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"240.3\" y=\"368.1\" width=\"4.8\" height=\"1.9\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"245.1\" y=\"368.9\" width=\"4.8\" height=\"1.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"249.9\" y=\"369.3\" width=\"4.8\" height=\"0.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"254.8\" y=\"369.9\" width=\"4.8\" height=\"0.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"259.6\" y=\"369.7\" width=\"4.8\" height=\"0.3\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M30 370 L320 370\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M54.2 370 L54.2 374\" stroke-width=\"1\"/><text class=\"s\" x=\"54.2\" y=\"387\" text-anchor=\"middle\">1</text><path class=\"d-ink\" d=\"M102.5 370 L102.5 374\" stroke-width=\"1\"/><text class=\"s\" x=\"102.5\" y=\"387\" text-anchor=\"middle\">2</text><path class=\"d-ink\" d=\"M150.8 370 L150.8 374\" stroke-width=\"1\"/><text class=\"s\" x=\"150.8\" y=\"387\" text-anchor=\"middle\">3</text><path class=\"d-ink\" d=\"M199.2 370 L199.2 374\" stroke-width=\"1\"/><text class=\"s\" x=\"199.2\" y=\"387\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M247.5 370 L247.5 374\" stroke-width=\"1\"/><text class=\"s\" x=\"247.5\" y=\"387\" text-anchor=\"middle\">5</text><path class=\"d-ink\" d=\"M295.8 370 L295.8 374\" stroke-width=\"1\"/><text class=\"s\" x=\"295.8\" y=\"387\" text-anchor=\"middle\">6</text></svg>",
              alt: "Three histograms stacked vertically, all on the same scale from 1 to 6. One roll: six equal bars, flat. Mean of 2 rolls: a triangle peaking at 3.5, SD 1.21. Mean of 10 rolls: a narrow bell centered on 3.5, mostly between 2.5 and 4.5, SD 0.54.",
              cap: "10,000 simulated samples for each panel (computed in Python). Each panel’s bar heights are scaled to fit; compare the widths."
            },
            {
              list: [
                "**The center stays put.** All three are centered on 3.5, the population mean. The sample mean is **unbiased**: it isn’t too high or too low on average.",
                "**The spread shrinks.** The SD of the results falls from 1.71 to 1.21 to 0.54 as each sample gets bigger.",
                "**The shape changes.** Flat for one roll, a triangle for two, a bell for ten. Extreme averages need almost every roll to be extreme: the chance that ten rolls are all 6 is (1/6)¹⁰, about 1 in 60 million. Averages near 3.5 can happen in a huge number of ways."
              ]
            },
            "You can build the bottom panel yourself in [[r-language|R]], with the commands from Unit 6 (Lessons 3, 8 and 13). The app’s **Data Lab** runs R in your browser with [[webr|webR]]:",
            {
              code: "set.seed(1)\nmeans <- replicate(1000, mean(sample(1:6, 10, replace = TRUE)))\nmean(means)\nsd(means)\nhist(means)",
              lang: "r",
              label: "1,000 averages of 10 rolls"
            },
            {
              list: [
                "`set.seed(1)` fixes the random numbers, so your output matches the one below.",
                "`sample(1:6, 10, replace = TRUE)` rolls a die 10 times. (`1:6` means the numbers 1 to 6.) `mean(…)` averages the 10 rolls.",
                "`replicate(1000, …)` repeats that 1,000 times and keeps all 1,000 averages. `<-` stores them under the name `means`. The second line is one long line.",
                "`mean(means)` and `sd(means)` describe the 1,000 averages. `hist(means)` draws their histogram."
              ]
            },
            {
              h: "Your turn 1 · works on a phone · about 10 minutes"
            },
            "Open the R scratchpad with the link below. Delete the first line (`# Type R here…`), type the five lines and press **▶ Run**. The histogram appears below the Output. To come back, tap **‹ Back to the lesson** at the top.",
            "The first time you press **▶ Run**, the page loads R into your phone (about 45 MB). Use Wi-Fi if you can, and allow a minute or two. Later runs are quick.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              ex: "[1] 3.5138\n[1] 0.5467252\n(and a histogram: a bell centered near 3.5)",
              label: "Expected output",
              mono: true
            },
            "The 1,000 averages are centered on 3.51, very close to 3.5. Their SD is 0.55: averages of 10 rolls vary about a third as much as single rolls (1.71). That spread is the next section’s topic.",
            "These five lines are also the answer to the Data Lab challenge “Simulate a sampling distribution”, which Unit 6, Lesson 13 offered as a preview. If you didn’t solve it then, you can do it now; it checks your code when you press **Check**.",
            {
              lab: "dl-r-sim",
              t: "Optional challenge: Simulate a sampling distribution (works on a phone)"
            }
          ]
        },
        {
          h: "The square-root rule and the standard error",
          body: [
            "How fast does the spread shrink? For the mean of n independent values from a population with SD σ, the SD of the sampling distribution is:",
            {
              ex: "SD of the sample mean = σ ÷ √n\n\nDie, n = 10:  1.708 ÷ √10 = 1.708 ÷ 3.162 = 0.540\nYour simulation gave 0.547.",
              label: "Worked example",
              mono: true
            },
            "Unit 6, Lesson 13 met this rule as the SD of an average. When the average is used to estimate a population mean, its SD gets its own name: the [[standard-error|standard error]] (SE). It measures how far a sample mean typically falls from the population mean.",
            {
              list: [
                "**Square root, not n.** Four times the sample size only halves the standard error (√4 = 2). For the die, 40 rolls per sample gives 1.708 ÷ √40 = 0.27. Precision is expensive.",
                "**Why the square root?** In a bigger sample, high and low values partly cancel out, but only partly. The canceling grows with √n, not with n.",
                "**n is the size of each sample**, not the number of samples. Your 1,000 simulated samples only drew the picture in more detail; each mean was still a mean of 10 rolls."
              ]
            },
            {
              h: "Your turn 2 · works on a phone · about 8 minutes"
            },
            "In the R scratchpad, find `1:6, 10,` in the second line and change the `10` to `40` (40 rolls per sample). Leave `1000` as it is. Press **▶ Run** again.",
            {
              ex: "[1] 3.504275\n[1] 0.2701348",
              label: "Expected output with 40 rolls",
              mono: true
            },
            "The histogram is about half as wide, and the SD is 0.27, half of 0.54. Now check the rule with arithmetic. Open the Formula Lab practice sheet, tap **A1**, type `=1.708/SQRT(40)` and tap **Enter**. A1 should show 0.270… (`SQRT` means square root.)",
            {
              lab: "practice",
              t: "Your turn 2: the square-root rule (Formula Lab practice sheet)"
            },
            {
              h: "Your turn 3 · works on a phone · about 5 minutes"
            },
            "Use the practice sheet (or a calculator) to find the standard error of the mean for a fair die (σ = 1.708) with:",
            {
              ex: "a) n = 2 rolls per sample\nb) n = 90 rolls per sample\nc) Delivery times with σ = 15 minutes, n = 25 deliveries",
              label: "Your turn 3",
              mono: true
            },
            "Write down your three answers. They are on the next card."
          ]
        },
        {
          h: "How far off is one sample mean likely to be?",
          body: [
            {
              h: "Answers to Your turn 3"
            },
            {
              table: [
                [
                  "Question",
                  "Working",
                  "Standard error"
                ],
                [
                  "a) Die, n = 2",
                  "1.708 ÷ √2 = 1.708 ÷ 1.414",
                  "1.21"
                ],
                [
                  "b) Die, n = 90",
                  "1.708 ÷ √90 = 1.708 ÷ 9.487",
                  "0.18"
                ],
                [
                  "c) Deliveries, n = 25",
                  "15 ÷ √25 = 15 ÷ 5",
                  "3 minutes"
                ]
              ]
            },
            "Answer a) matches the middle panel of the dice figure (SD 1.21). Answer b) is a third of 0.54, because 90 rolls is nine times 10 and √9 = 3.",
            "The figure and your histogram showed that averages of 10 rolls form a bell. Unit 5 showed that about 95% of a normal curve lies within 2 SDs of its center. So about 95% of sample means should fall **within 2 standard errors** of the population mean. For averages of 10 rolls, that is 3.5 ± 2 × 0.54: from 2.42 to 4.58.",
            {
              h: "Your turn 4 · works on a phone · about 5 minutes"
            },
            "In the R scratchpad, change `1:6, 40,` back to `1:6, 10,`. Then add this line at the end and press **▶ Run**:",
            {
              code: "mean(abs(means - 3.5) <= 2 * 0.54)",
              lang: "r",
              label: "Add this line"
            },
            {
              list: [
                "`means - 3.5` is how far each average is from 3.5. `abs(…)` drops the minus signs, so −0.7 becomes 0.7.",
                "`<= 2 * 0.54` asks “within 2 standard errors?” for each average: TRUE or FALSE.",
                "`mean(…)` of TRUE/FALSE values is the share that are TRUE (Unit 6, Lesson 3)."
              ]
            },
            {
              ex: "[1] 0.942",
              label: "Expected last line",
              mono: true
            },
            "94.2% of the 1,000 averages fell within 2 standard errors of 3.5: close to the 95% the rule predicts. (With 10,000 samples, 95.0% did.)",
            {
              key: "The standard error tells you how far a sample mean is likely to be from the population mean. Within 2 SE is typical; much further would be unusual."
            },
            "That is the idea behind everything else in this unit. Lesson 3 turns it around: if the sample mean is probably within 2 SE of the population mean, then the population mean is probably within 2 SE of the sample mean. First, Lesson 2 asks when the bell shape can be trusted."
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l1-x1",
          type: "sort",
          q: "Sort each number. Is it a parameter (a fact about the whole population) or a statistic (calculated from a sample)?",
          buckets: [
            "Parameter (population)",
            "Statistic (sample)"
          ],
          items: [
            {
              t: "The average age of all members of a national library",
              b: 0,
              why: "It describes everyone in the population. It’s a fixed number, usually unknown."
            },
            {
              t: "The average age of 200 members chosen at random",
              b: 1,
              why: "It’s calculated from a sample and would change with a different sample."
            },
            {
              t: "52% of 1,000 people polled said yes",
              b: 1,
              why: "A sample percentage: an estimate of the population percentage."
            },
            {
              t: "The true mean weight of every loaf a bakery made today",
              b: 0,
              why: "It describes the whole day’s output: a parameter the bakery can only estimate unless it weighs every loaf."
            },
            {
              t: "The SD of the 12 loaves Lucía weighed",
              b: 1,
              why: "Calculated from the 12 loaves she measured, so a statistic."
            },
            {
              t: "The share of all households in a country that own a car",
              b: 0,
              why: "A population value. A survey would estimate it."
            }
          ],
          after: 0
        },
        {
          id: "t3u6-l1-x2",
          type: "match",
          q: "Mei measures the commute time of 400 randomly chosen workers. Then, in a simulation, she draws 2,000 samples of 400 from an invented city and records each sample’s mean. Match each histogram to what it is.",
          pairs: [
            [
              "A histogram of every worker’s commute in the city",
              "The population distribution",
              "It shows all individual values in the population, which in real life you almost never see."
            ],
            [
              "A histogram of Mei’s 400 commute times",
              "The data (one sample’s distribution)",
              "These are the values she actually measured: one sample."
            ],
            [
              "A histogram of the 2,000 simulated sample means",
              "A sampling distribution",
              "Each value is a statistic from one sample; together they show how the mean varies from sample to sample."
            ]
          ],
          after: 0
        },
        {
          id: "t3u6-l1-x3",
          type: "number",
          q: "Commute times in a city have an SD of 12 minutes. For random samples of 36 workers, what is the standard error of the sample mean?",
          answer: 2,
          tol: 0.01,
          unit: "minutes",
          why: "SE = σ ÷ √n = 12 ÷ √36 = 12 ÷ 6 = 2 minutes. Sample means of 36 typically land about 2 minutes from the true mean.",
          wrongs: [
            {
              v: 0.333,
              tol: 0.01,
              why: "That divides by n (12 ÷ 36). The standard error divides by the square root of n: √36 = 6."
            },
            {
              v: 12,
              tol: 0.01,
              why: "12 minutes is the SD of individual commutes. Means of 36 vary much less: divide by √36."
            },
            {
              v: 72,
              tol: 0.01,
              why: "That multiplies by √36 instead of dividing. Bigger samples make the mean *less* variable."
            }
          ],
          hint2: "Divide the population SD by the square root of the sample size.",
          after: 2
        },
        {
          id: "t3u6-l1-x4",
          type: "number",
          q: "Averages of 10 dice rolls have a standard error of 0.54. If each sample had 40 rolls instead, what would the standard error be (to two decimal places)?",
          answer: 0.27,
          tol: 0.006,
          unit: "",
          why: "40 is four times 10, and the standard error shrinks with the square root of n: √4 = 2. So 0.54 ÷ 2 = 0.27. (Directly: 1.708 ÷ √40 = 0.270.)",
          wrongs: [
            {
              v: 0.135,
              tol: 0.006,
              why: "That divides by 4, as if the standard error shrank in proportion to n. It shrinks with √n, so four times the rolls halves it."
            },
            {
              v: 1.08,
              tol: 0.01,
              why: "More rolls per sample make the average *more* stable, so the standard error goes down, not up."
            },
            {
              v: 0.54,
              tol: 0.005,
              why: "The standard error does depend on the sample size: bigger samples, smaller SE."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l1-x8",
          type: "number",
          q: "Exam scores in a large population have SD 10 points. For random samples of 25 students, about 95% of sample means fall within how many points of the population mean?",
          answer: 4,
          tol: 0.05,
          unit: "points",
          why: "SE = 10 ÷ √25 = 10 ÷ 5 = 2 points. About 95% of sample means fall within 2 SE: 2 × 2 = 4 points.",
          wrongs: [
            {
              v: 2,
              tol: 0.01,
              why: "2 points is one standard error. About 95% of means fall within **2** standard errors: 4 points."
            },
            {
              v: 20,
              tol: 0.05,
              why: "20 is 2 SDs of individual scores. Means of 25 vary much less: use the SE, 10 ÷ √25 = 2."
            },
            {
              v: 0.8,
              tol: 0.01,
              why: "That divides by n (2 × 10 ÷ 25). The SE divides by √25 = 5."
            }
          ],
          hint2: "First the standard error (σ ÷ √n), then double it.",
          after: 3
        }
      ],
      apply: {
        intro: "Watch a sampling distribution appear in two ways. Both tasks **work on a phone**.",
        tasks: [
          {
            t: "Means of 5 dice in the Formula Lab (works on a phone, about 20 minutes)",
            how: [
              "In Unit 6, Lesson 13 you rolled real dice 20 times by hand. Here the sheet rolls 150 dice for you. Open the Formula Lab practice sheet. If it has old work, tap **Clear the sheet** twice.",
              "In A1, B1, C1, D1 and E1 type `=RANDBETWEEN(1,6)`, tapping **Enter** after each one. Each cell is one roll of a die.",
              "In F1 type `=AVERAGE(A1:E1)`: the mean of 5 rolls.",
              "Tap A1, type `29` in the **rows** box and tap **Copy down ↓**. Do the same for B1, C1, D1, E1 and F1. You now have 30 samples of 5 rolls in rows 1 to 30.",
              "Tap **+ Column** once to get column G. In G1 type `=AVERAGE(F1:F30)` and in G2 type `=STDEV.S(F1:F30)`.",
              "G1 should be near 3.5 (usually 3.2 to 3.8). G2 should be near 1.708 ÷ √5 = 0.76 (usually 0.55 to 0.95). Every time you tap **Enter**, the dice roll again: tap G3 and **Enter** a few times and watch the numbers change."
            ],
            write: "Average of my 30 means… SD of my means… What changed each time the dice rolled again…"
          },
          {
            t: "Two new sample sizes in R (works on a phone, about 10 minutes)",
            how: [
              "You already ran the dice simulation with 10 and 40 rolls per sample. Now try a small and a large one. In the R scratchpad, change `1:6, 10,` in the second line to `1:6, 5,` and press **▶ Run**. Then change it to `1:6, 160,` and run again.",
              "Write down `sd(means)` each time. Work out 1.708 ÷ √n for each one: 1.708 ÷ √5 = 0.76 and 1.708 ÷ √160 = 0.135. Your two SDs should be close to these.",
              "Divide your first SD by your second. 160 rolls is 32 times as many as 5, so the square-root rule predicts about √32 ≈ 5.7. (R stretches each histogram to fit the screen, so read the numbers under it, not the width of the picture.)"
            ],
            write: "sd(means) for 5 rolls… for 160 rolls… compared with σ ÷ √n… first SD ÷ second SD…"
          }
        ],
        proof: "A practice sheet with 30 simulated means of 5 rolls (SD near 0.76), and SDs of simulated means for 5 and 160 rolls that match σ ÷ √n (about 0.76 and 0.135)."
      }
    },
    {
      id: "t3u6-l6",
      title: "The central limit theorem: shape, conditions and limits",
      minutes: 90,
      hook: {
        q: "Waiting times at a help desk are very skewed: most waits are short, a few are very long. You take the average of 30 waits, again and again. What shape do the averages make?",
        options: [
          "Very skewed, like the single waits",
          "Nearly a bell shape",
          "Flat",
          "It depends only on how many averages you take"
        ],
        answer: 1,
        reveal: "**Nearly a bell shape.** Averages of many values pile up near the true mean even when single values are skewed. This is the central limit theorem. But “nearly” matters: with only 5 waits per average the skew is still clear, and some situations break the theorem completely. This lesson shows when you can trust the bell."
      },
      goals: [
        "See by simulation that means of skewed data become bell-shaped as n grows, but more slowly",
        "State the central limit theorem accurately, with its conditions",
        "Calculate the standard error of a proportion and check the success–failure condition",
        "Spot the common misreadings of the central limit theorem"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 7, Section 7.1 “The Central Limit Theorem for Sample Means (Averages)” and Section 7.3 “Using the Central Limit Theorem”"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.1.3 “Central Limit Theorem” and Section 5.1.5 “More details regarding the Central Limit Theorem”"
        }
      ],
      learn: [
        {
          h: "A skewed population",
          body: [
            {
              lead: "Dice are symmetric, which makes things easy. Most real data aren’t."
            },
            "**Time for this lesson:** about 20 minutes of reading and about 70 minutes of practice. Everything **works on a phone**.",
            "Waiting times are a classic [[skewness|skewed]] case: most waits are short, a few are very long. This invented help desk has waiting times with a mean of 4 minutes and an SD of 4 minutes. Again, the figure shows 10,000 simulated samples per panel:",
            {
              fig: "<svg viewBox=\"0 0 340 416\"><text x=\"8\" y=\"22\">One waiting time</text><text class=\"s\" x=\"332\" y=\"22\" text-anchor=\"end\">SD 3.96</text><rect class=\"d-sage\" x=\"30\" y=\"36\" width=\"9.1\" height=\"78\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"39.1\" y=\"49.1\" width=\"9.1\" height=\"64.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"48.1\" y=\"57.7\" width=\"9.1\" height=\"56.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"57.2\" y=\"60\" width=\"9.1\" height=\"54\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"66.2\" y=\"68.1\" width=\"9.1\" height=\"45.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"75.3\" y=\"72.5\" width=\"9.1\" height=\"41.5\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"84.4\" y=\"78.1\" width=\"9.1\" height=\"35.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"93.4\" y=\"83.1\" width=\"9.1\" height=\"30.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"102.5\" y=\"85.1\" width=\"9.1\" height=\"28.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"111.6\" y=\"90.9\" width=\"9.1\" height=\"23.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"120.6\" y=\"92\" width=\"9.1\" height=\"22\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"129.7\" y=\"94.2\" width=\"9.1\" height=\"19.8\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"138.8\" y=\"96.5\" width=\"9.1\" height=\"17.5\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"147.8\" y=\"100.3\" width=\"9.1\" height=\"13.7\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"156.9\" y=\"99.6\" width=\"9.1\" height=\"14.4\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"165.9\" y=\"103.9\" width=\"9.1\" height=\"10.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"175\" y=\"102.3\" width=\"9.1\" height=\"11.7\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"184.1\" y=\"105.1\" width=\"9.1\" height=\"8.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"193.1\" y=\"105\" width=\"9.1\" height=\"9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"202.2\" y=\"106\" width=\"9.1\" height=\"8\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"211.2\" y=\"107.7\" width=\"9.1\" height=\"6.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"220.3\" y=\"107.5\" width=\"9.1\" height=\"6.5\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"229.4\" y=\"109.5\" width=\"9.1\" height=\"4.5\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"238.4\" y=\"109.8\" width=\"9.1\" height=\"4.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"247.5\" y=\"110.7\" width=\"9.1\" height=\"3.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"256.6\" y=\"110.3\" width=\"9.1\" height=\"3.7\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"265.6\" y=\"110.6\" width=\"9.1\" height=\"3.4\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"274.7\" y=\"111.2\" width=\"9.1\" height=\"2.8\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"283.8\" y=\"111.7\" width=\"9.1\" height=\"2.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"292.8\" y=\"112.1\" width=\"9.1\" height=\"1.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"301.9\" y=\"112.5\" width=\"9.1\" height=\"1.5\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"310.9\" y=\"112.4\" width=\"9.1\" height=\"1.6\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M30 114 L320 114\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M30 114 L30 118\" stroke-width=\"1\"/><text class=\"s\" x=\"30\" y=\"131\" text-anchor=\"middle\">0</text><path class=\"d-ink\" d=\"M102.5 114 L102.5 118\" stroke-width=\"1\"/><text class=\"s\" x=\"102.5\" y=\"131\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M175 114 L175 118\" stroke-width=\"1\"/><text class=\"s\" x=\"175\" y=\"131\" text-anchor=\"middle\">8</text><path class=\"d-ink\" d=\"M247.5 114 L247.5 118\" stroke-width=\"1\"/><text class=\"s\" x=\"247.5\" y=\"131\" text-anchor=\"middle\">12</text><path class=\"d-ink\" d=\"M320 114 L320 118\" stroke-width=\"1\"/><text class=\"s\" x=\"320\" y=\"131\" text-anchor=\"middle\">16</text><path class=\"d-ink\" d=\"M102.5 30 L102.5 114\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"8\" y=\"150\">Mean of 5 waits</text><text class=\"s\" x=\"332\" y=\"150\" text-anchor=\"end\">SD 1.78</text><rect class=\"d-sage\" x=\"30\" y=\"241.7\" width=\"9.1\" height=\"0.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"39.1\" y=\"235.9\" width=\"9.1\" height=\"6.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"48.1\" y=\"219.3\" width=\"9.1\" height=\"22.7\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"57.2\" y=\"195.3\" width=\"9.1\" height=\"46.7\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"66.2\" y=\"182\" width=\"9.1\" height=\"60\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"75.3\" y=\"169.2\" width=\"9.1\" height=\"72.8\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"84.4\" y=\"164\" width=\"9.1\" height=\"78\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"93.4\" y=\"172.1\" width=\"9.1\" height=\"69.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"102.5\" y=\"176.8\" width=\"9.1\" height=\"65.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"111.6\" y=\"187.4\" width=\"9.1\" height=\"54.6\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"120.6\" y=\"200.1\" width=\"9.1\" height=\"41.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"129.7\" y=\"209.1\" width=\"9.1\" height=\"32.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"138.8\" y=\"216.9\" width=\"9.1\" height=\"25.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"147.8\" y=\"223.9\" width=\"9.1\" height=\"18.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"156.9\" y=\"229.1\" width=\"9.1\" height=\"12.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"165.9\" y=\"234.2\" width=\"9.1\" height=\"7.8\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"175\" y=\"236.8\" width=\"9.1\" height=\"5.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"184.1\" y=\"238.7\" width=\"9.1\" height=\"3.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"193.1\" y=\"239\" width=\"9.1\" height=\"3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"202.2\" y=\"240\" width=\"9.1\" height=\"2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"211.2\" y=\"241.1\" width=\"9.1\" height=\"0.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"220.3\" y=\"241.4\" width=\"9.1\" height=\"0.6\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"229.4\" y=\"241.5\" width=\"9.1\" height=\"0.5\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"238.4\" y=\"241.7\" width=\"9.1\" height=\"0.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"247.5\" y=\"241.8\" width=\"9.1\" height=\"0.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"256.6\" y=\"241.8\" width=\"9.1\" height=\"0.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"274.7\" y=\"241.9\" width=\"9.1\" height=\"0.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"310.9\" y=\"241.9\" width=\"9.1\" height=\"0.1\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M30 242 L320 242\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M30 242 L30 246\" stroke-width=\"1\"/><text class=\"s\" x=\"30\" y=\"259\" text-anchor=\"middle\">0</text><path class=\"d-ink\" d=\"M102.5 242 L102.5 246\" stroke-width=\"1\"/><text class=\"s\" x=\"102.5\" y=\"259\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M175 242 L175 246\" stroke-width=\"1\"/><text class=\"s\" x=\"175\" y=\"259\" text-anchor=\"middle\">8</text><path class=\"d-ink\" d=\"M247.5 242 L247.5 246\" stroke-width=\"1\"/><text class=\"s\" x=\"247.5\" y=\"259\" text-anchor=\"middle\">12</text><path class=\"d-ink\" d=\"M320 242 L320 246\" stroke-width=\"1\"/><text class=\"s\" x=\"320\" y=\"259\" text-anchor=\"middle\">16</text><path class=\"d-ink\" d=\"M102.5 158 L102.5 242\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"8\" y=\"278\">Mean of 30 waits</text><text class=\"s\" x=\"332\" y=\"278\" text-anchor=\"end\">SD 0.73</text><rect class=\"d-sage\" x=\"57.2\" y=\"369.9\" width=\"4.5\" height=\"0.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"66.2\" y=\"368.9\" width=\"4.5\" height=\"1.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"70.8\" y=\"366\" width=\"4.5\" height=\"4\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"75.3\" y=\"358.7\" width=\"4.5\" height=\"11.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"79.8\" y=\"343.7\" width=\"4.5\" height=\"26.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"84.4\" y=\"330.9\" width=\"4.5\" height=\"39.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"88.9\" y=\"311.9\" width=\"4.5\" height=\"58.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"93.4\" y=\"299\" width=\"4.5\" height=\"71\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"98\" y=\"292\" width=\"4.5\" height=\"78\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"102.5\" y=\"300.4\" width=\"4.5\" height=\"69.6\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"107\" y=\"314.7\" width=\"4.5\" height=\"55.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"111.6\" y=\"323.7\" width=\"4.5\" height=\"46.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"116.1\" y=\"337.2\" width=\"4.5\" height=\"32.8\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"120.6\" y=\"350.1\" width=\"4.5\" height=\"19.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"125.2\" y=\"355.6\" width=\"4.5\" height=\"14.4\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"129.7\" y=\"362.7\" width=\"4.5\" height=\"7.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"134.2\" y=\"365.8\" width=\"4.5\" height=\"4.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"138.8\" y=\"368.4\" width=\"4.5\" height=\"1.6\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"143.3\" y=\"368.9\" width=\"4.5\" height=\"1.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"147.8\" y=\"369.5\" width=\"4.5\" height=\"0.5\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"152.3\" y=\"369.8\" width=\"4.5\" height=\"0.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"156.9\" y=\"369.9\" width=\"4.5\" height=\"0.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"165.9\" y=\"369.9\" width=\"4.5\" height=\"0.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"170.5\" y=\"369.9\" width=\"4.5\" height=\"0.1\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M30 370 L320 370\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M30 370 L30 374\" stroke-width=\"1\"/><text class=\"s\" x=\"30\" y=\"387\" text-anchor=\"middle\">0</text><path class=\"d-ink\" d=\"M102.5 370 L102.5 374\" stroke-width=\"1\"/><text class=\"s\" x=\"102.5\" y=\"387\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M175 370 L175 374\" stroke-width=\"1\"/><text class=\"s\" x=\"175\" y=\"387\" text-anchor=\"middle\">8</text><path class=\"d-ink\" d=\"M247.5 370 L247.5 374\" stroke-width=\"1\"/><text class=\"s\" x=\"247.5\" y=\"387\" text-anchor=\"middle\">12</text><path class=\"d-ink\" d=\"M320 370 L320 374\" stroke-width=\"1\"/><text class=\"s\" x=\"320\" y=\"387\" text-anchor=\"middle\">16</text><path class=\"d-ink\" d=\"M102.5 286 L102.5 370\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text class=\"s\" x=\"175\" y=\"408\" text-anchor=\"middle\">minutes (dashed line: true mean, 4)</text></svg>",
              alt: "Three histograms of waiting times on the same scale, 0 to 16 minutes, with a dashed line at the true mean of 4. One waiting time: tallest bar at 0, a long tail to the right, SD 3.96. Mean of 5 waits: a hump left of 4 with a clear tail to the right, SD 1.78. Mean of 30 waits: a narrow, nearly symmetric bell around 4, SD 0.73.",
              cap: "Means of skewed data become bell-shaped too, but more slowly. About 2% of single waits are longer than 16 minutes and run off the right edge of the top panel."
            },
            {
              list: [
                "**Single waits** are strongly skewed to the right: the tallest bar is at 0, with a long tail.",
                "**Means of 5 waits** are still clearly skewed. A normal curve would describe them poorly.",
                "**Means of 30 waits** look nearly bell-shaped, centered on 4, with SE = 4 ÷ √30 = 0.73, as the square-root rule from Lesson 1 predicts."
              ]
            },
            "R can draw random waiting times like these. `rexp(5, rate = 1/4)` gives 5 random waits from this help desk (`rate = 1/4` sets the mean to 4 minutes). The rest of the code is the same as Lesson 1’s dice:",
            {
              code: "set.seed(3)\nmeans <- replicate(1000, mean(rexp(5, rate = 1/4)))\nmean(means)\nsd(means)\nhist(means)",
              lang: "r",
              label: "1,000 averages of 5 waits"
            },
            {
              h: "Your turn 1 · works on a phone · about 10 minutes"
            },
            "In the R scratchpad, delete what is there, type the five lines and press **▶ Run**. Look at the histogram: is it a symmetric bell? Then change `5` to `30` in the second line and run again.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              ex: "5 waits:   [1] 4.070749\n           [1] 1.754954\n30 waits:  [1] 4.020793\n           [1] 0.7452014",
              label: "Expected output",
              mono: true
            },
            "Both runs are centered near 4. The SDs match 4 ÷ √5 = 1.79 and 4 ÷ √30 = 0.73 well. The first histogram is skewed right: most means are on the left, with a long tail to the right. The second is close to a bell."
          ]
        },
        {
          h: "The central limit theorem, stated carefully",
          body: [
            "What you have just watched is the [[central-limit|central limit theorem]] (CLT), one of the foundations of statistics. Unit 6, Lesson 13 named it and showed it with dice. Here is a careful plain-words version:",
            {
              key: "If a sample consists of independent observations from a population with mean μ and a finite SD σ, then as the sample size n grows, the sampling distribution of the sample mean gets closer and closer to a normal distribution with mean μ and standard error σ ÷ √n."
            },
            "Each part matters:",
            {
              list: [
                "**Independent observations.** One value doesn’t affect another. A [[simple-random-sampling|simple random sample]], or a random process such as rolling a die, gives this.",
                "**Sampling without putting people back** is close enough to independent while the sample is a small part of the population. OpenIntro’s rule of thumb is no more than 10% of it.",
                "**A finite SD.** This is true of almost any real measurement. The exceptions are mathematical oddities (see {{central-limit-theorem}}).",
                "**“As n grows”.** The theorem is about a limit. How big is big enough depends on the population. OpenIntro’s rules of thumb for a mean: if n is under 30, there should be no clear [[outlier|outliers]] in the data. If n is 30 or more, there should be no *particularly extreme* outliers.",
                "**A normal population is a special case.** Then the sample mean is exactly normal for any n, even n = 2."
              ]
            },
            {
              warn: "Nearly isn’t exactly. Worked out exactly for the help desk, about 1.4% of means of 30 fall more than 1.96 SE below 4, and 3.4% more than 1.96 SE above it. A perfect bell would give 2.5% on each side. The more skewed or outlier-prone the population, the bigger the samples must be before their means look normal."
            }
          ]
        },
        {
          h: "Proportions: the success–failure condition",
          body: [
            "The same theorem covers proportions, because a proportion is the mean of 0s and 1s (1 = “yes”, 0 = “no”). For a population proportion p and samples of n, Unit 6, Lesson 9 gave the SD of the share of successes. Here it is the standard error of a sample proportion:",
            {
              ex: "SE of a proportion = √(p × (1 − p) ÷ n)\n\nFair coin, p = 0.5, n = 100 flips:\n  √(0.5 × 0.5 ÷ 100) = √0.0025 = 0.05\n\nSo the share of heads in 100 flips is usually\nwithin 2 × 0.05 = 0.10 of 0.5: from 40% to 60%.",
              label: "Worked example",
              mono: true
            },
            "The bell shape needs enough “yes” **and** enough “no” answers. The usual check is the **success–failure condition** from Unit 6, Lesson 13: n × p ≥ 10 and n × (1 − p) ≥ 10. For the coin, 100 × 0.5 = 50 and 100 × 0.5 = 50: both well above 10.",
            {
              ex: "A rare answer: p = 0.02, n = 200\n  n × p = 200 × 0.02 = 4      (below 10)\n\nThe condition fails. With only about 4 “yes”\nanswers expected, the sampling distribution\nof the share is skewed, not a bell.",
              label: "Worked example: when it fails",
              mono: true
            },
            {
              h: "Your turn 2 · works on a phone · about 8 minutes"
            },
            "In the Formula Lab practice sheet (or with a calculator), work out each standard error and check the success–failure condition:",
            {
              lab: "practice",
              t: "Your turn 2: standard errors of proportions (Formula Lab practice sheet)"
            },
            {
              ex: "a) p = 0.2, n = 400: the SE?  (type =SQRT(0.2*0.8/400))\nb) p = 0.2, n = 400: are n × p and n × (1 − p) at least 10?\nc) p = 0.01, n = 500: does the condition hold?",
              label: "Your turn 2",
              mono: true
            },
            "Write down your answers. They are on the next card."
          ]
        },
        {
          h: "What the central limit theorem does not say",
          body: [
            {
              h: "Answers to Your turn 2"
            },
            {
              table: [
                [
                  "Question",
                  "Working",
                  "Answer"
                ],
                [
                  "a) SE",
                  "√(0.2 × 0.8 ÷ 400) = √0.0004",
                  "0.02 (2 percentage points)"
                ],
                [
                  "b) Condition",
                  "400 × 0.2 = 80 and 400 × 0.8 = 320",
                  "Holds: both are at least 10"
                ],
                [
                  "c) Condition",
                  "500 × 0.01 = 5",
                  "Fails: only about 5 expected “yes”"
                ]
              ]
            },
            "Answer c) is why surveys of rare answers need big samples. If only 1% say yes, you need at least 1,000 people to expect 10 “yes” answers.",
            {
              h: "Six misreadings of the CLT"
            },
            "The CLT is often quoted loosely. These are the misreadings to unlearn:",
            {
              table: [
                [
                  "Misreading",
                  "What’s true"
                ],
                [
                  "“With a big sample, the data become normal.”",
                  "The data keep their shape: 1,000 waiting times are still skewed. It’s the *means* of samples that become normal."
                ],
                [
                  "“n = 30 is always enough.”",
                  "30 is a rule of thumb. Symmetric populations need fewer; very skewed ones, or ones with extreme outliers, need more."
                ],
                [
                  "“A large sample fixes a biased sample.”",
                  "If the sampling method favors some people, the sampling distribution is centered on the wrong value. More data only make you confidently wrong (see [[nonresponse-bias-term|nonresponse bias]])."
                ],
                [
                  "“It works for any data.”",
                  "It needs independence. Students from one class, or repeated measurements of one person, are **clustered**: alike in ways that random draws wouldn’t be. Then σ ÷ √n understates the real uncertainty."
                ],
                [
                  "“It applies to every statistic.”",
                  "It applies to means, sums and proportions. A sample’s maximum, for example, does not become bell-shaped."
                ],
                [
                  "“n is the number of samples.”",
                  "n is the size of *each* sample. Simulating more samples draws the same sampling distribution in more detail."
                ]
              ]
            },
            {
              h: "Your turn 3 · works on a phone · about 5 minutes"
            },
            "See the first misreading for yourself. In the R scratchpad, delete everything and run:",
            {
              code: "set.seed(3)\nwaits <- rexp(1000, rate = 1/4)\nmean(waits)\nsd(waits)\nhist(waits)",
              lang: "r",
              label: "1,000 single waits"
            },
            {
              ex: "[1] 3.934902\n[1] 3.871464",
              label: "Expected output",
              mono: true
            },
            "This is one big sample of data: 1,000 waits. Its histogram is as skewed as the top panel of the figure, with a long tail to the right. A big sample shows the population’s shape more clearly. It doesn’t make it normal.",
            "Why does all this matter? Almost every method in the rest of this unit, from confidence intervals to t-tests, relies on the sampling distribution being roughly normal. Knowing when that’s true lets you trust, or question, the numbers those methods give."
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l1-x5",
          type: "mcq",
          q: "Which of these statements about the central limit theorem are accurate? Choose all that apply.",
          options: [
            {
              t: "Means of large random samples are approximately normal even when the population is skewed",
              ok: true,
              why: "That is the heart of the theorem, as the waiting-time simulation showed."
            },
            {
              t: "The standard error of the sample mean is σ ÷ √n",
              ok: true,
              why: "The theorem gives both the shape (approximately normal) and the spread (σ ÷ √n) of the sampling distribution."
            },
            {
              t: "A large enough sample makes the data themselves normally distributed",
              why: "The data keep their shape. A thousand waiting times are still skewed; only the means of samples become bell-shaped."
            },
            {
              t: "Samples of 30 always give a normal sampling distribution",
              why: "30 is a rule of thumb. For a very skewed population, means of 30 are still noticeably skewed."
            },
            {
              t: "With a big enough sample, it corrects a biased sampling method",
              why: "Bias moves the center of the sampling distribution. The CLT says nothing about that; more data can’t fix who was left out."
            }
          ],
          after: 3
        },
        {
          id: "t3u6-l1-x6",
          type: "sort",
          q: "For each plan, is the independence condition reasonable, or doubtful?",
          buckets: [
            "Reasonable",
            "Independence is doubtful"
          ],
          items: [
            {
              t: "200 households drawn at random from a list of 50,000",
              b: 0,
              why: "A simple random sample that is well under 10% of the population behaves like independent draws."
            },
            {
              t: "Rolling a fair die 30 times",
              b: 0,
              why: "Each roll is a separate random event: independent by design."
            },
            {
              t: "Testing all 30 students in one class to estimate a national average",
              b: 1,
              why: "Students in one class share a teacher and a school, so they are clustered, and they aren’t a random sample of the country either."
            },
            {
              t: "Measuring one person’s blood pressure 30 times to estimate the average for adults",
              b: 1,
              why: "Repeated measurements of one person are related to each other and only tell you about that person."
            },
            {
              t: "A café’s takings on 30 consecutive days to estimate its typical day",
              b: 1,
              why: "Neighboring days are often alike (weather, events, trends), so the days aren’t independent draws."
            },
            {
              t: "Choosing 80 people at random from a national register of 5 million adults",
              b: 0,
              why: "Random selection from a large population: independence is reasonable."
            }
          ],
          after: 1
        },
        {
          id: "t3u6-l6-x1",
          type: "number",
          q: "A poll asks 900 randomly chosen adults a yes/no question. If the true share saying yes is 0.4, what is the standard error of the sample proportion? (Three decimal places.)",
          answer: 0.016,
          tol: 0.0006,
          unit: "",
          why: "SE = √(p × (1 − p) ÷ n) = √(0.4 × 0.6 ÷ 900) = √0.000267 = 0.0163, about 0.016 (1.6 percentage points). The condition holds: 900 × 0.4 = 360 and 900 × 0.6 = 540.",
          wrongs: [
            {
              v: 0.00027,
              tol: 0.00003,
              why: "That is p × (1 − p) ÷ n before the square root. Take the square root: √0.000267 = 0.016."
            },
            {
              v: 0.49,
              tol: 0.01,
              why: "That is √(0.4 × 0.6) = 0.49, the SD of a single yes/no answer. Divide by n before taking the root."
            },
            {
              v: 0.0005,
              tol: 0.0001,
              why: "That divides √(0.4 × 0.6) by n (0.49 ÷ 900). Divide p × (1 − p) by n first, then take the square root."
            }
          ],
          hint2: "=SQRT(0.4*0.6/900) in the practice sheet.",
          after: 2
        },
        {
          id: "t3u6-l6-x2",
          type: "sort",
          q: "For each survey, does the success–failure condition (at least 10 expected “yes” and 10 expected “no”) hold?",
          buckets: [
            "Holds",
            "Fails"
          ],
          items: [
            {
              t: "n = 100, expected share 0.5",
              b: 0,
              why: "100 × 0.5 = 50 “yes” and 50 “no”: both well above 10."
            },
            {
              t: "n = 50, expected share 0.1",
              b: 1,
              why: "50 × 0.1 = 5 expected “yes”: below 10."
            },
            {
              t: "n = 1,000, expected share 0.02",
              b: 0,
              why: "1,000 × 0.02 = 20 “yes” and 980 “no”: both at least 10."
            },
            {
              t: "n = 200, expected share 0.97",
              b: 1,
              why: "200 × 0.03 = 6 expected “no”: below 10. The condition needs enough of both answers."
            },
            {
              t: "n = 40, expected share 0.25",
              b: 0,
              why: "40 × 0.25 = 10 and 40 × 0.75 = 30: both at least 10, just."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l1-x7",
          type: "explain",
          q: "A classmate says: “Thanks to the central limit theorem, once we collect 1,000 incomes the data will be normally distributed.” Explain the mistake.",
          model: "The central limit theorem is about the sampling distribution of the **mean**, not the data. A sample of 1,000 incomes keeps the population’s shape, so it is still skewed right. What becomes close to normal is the distribution of sample means you would get from many samples of 1,000. It is centered on the population mean, with a standard error of σ ÷ √n. That’s why normal-based methods can work for the mean even when the individual values aren’t normal. It also needs independent observations.",
          points: [
            "Says the data keep their own shape (incomes stay skewed)",
            "Says the theorem is about the sampling distribution of the mean",
            "Describes that distribution: centered on the population mean, spread σ ÷ √n",
            "Explains why this lets normal-based methods work for means"
          ],
          after: 3
        }
      ],
      apply: {
        intro: "Test the central limit theorem with a simulation, then check a claim about a sample. All tasks **work on a phone**. The third task is optional and isn’t counted in the lesson time.",
        tasks: [
          {
            t: "How big is big enough? (works on a phone, about 20 minutes)",
            how: [
              "In the R scratchpad, run the waiting-time simulation from Your turn 1 with 2, 5, 10, 30 and 100 waits per average (change the number after `rexp(` each time).",
              "For each run, write down `sd(means)` and compare it with 4 ÷ √n.",
              "Look at each histogram. At which n does it first look like a symmetric bell to you? There is no single right answer; describe what you see."
            ],
            write: "n = 2… n = 5… n = 10… n = 30… n = 100… When it first looked like a bell…"
          },
          {
            t: "Check a claim about a sample (works on a phone, about 10 minutes)",
            how: [
              "Read this invented news paragraph: “Sleep app users sleep better! Last month, 2,400 users of a sleep app answered a pop-up survey in the app, and 68% said they sleep better since they started using it.”",
              "Answer three questions in a sentence each: Is it a random sample, or did people choose to take part? Could the observations be clustered, or come from only one kind of person? Are there at least 10 “yes” and 10 “no” (n × p and n × (1 − p))?",
              "Write one sentence saying whether the central limit theorem helps here, and why or why not.",
              "Check your answers: the users chose to answer, so the sample is self-selected. They are all users of one app, probably the ones who like it. The condition holds easily: 2,400 × 0.68 = 1,632 and 2,400 × 0.32 = 768. So the CLT says the share would vary little from sample to sample, but it can’t fix who answered. 68% may be far from the truth for all users."
            ],
            write: "Random or self-selected… clustered or one kind of person?… success–failure… Does the CLT help?…"
          },
          {
            t: "Optional: check a real claim (works on a phone, about 25 to 40 minutes, not part of the lesson time)",
            how: [
              "Find a real news story, app review page or report that draws a conclusion from a sample: a poll, a survey or a set of ratings. Opinion poll write-ups and official statistics releases are good places to look. Finding one that says how the sample was chosen can take a while.",
              "Ask the same three questions as in the task above, and write one sentence about whether the central limit theorem helps."
            ],
            write: "Where I found it… random or self-selected… clustered?… success–failure… Does the CLT help?…"
          }
        ],
        proof: "Five simulated SDs of means of waiting times that follow 4 ÷ √n, a note on when the histogram became a bell, and a three-question check of the sleep app’s claim."
      }
    },
    {
      id: "t3u6-l2",
      title: "Confidence intervals for a mean",
      minutes: 90,
      hook: {
        q: "Lucía weighs 12 loaves from a bakery batch. Their average is 495.5 g. What is the best way to report what this says about the whole batch?",
        options: [
          "“The batch’s mean weight is 495.5 g.”",
          "“The batch’s mean weight is probably between about 492 g and 499 g.”",
          "“Every loaf weighs between 492 g and 499 g.”",
          "“Nothing can be said from only 12 loaves.”"
        ],
        answer: 1,
        reveal: "**A range.** 495.5 g is only an estimate: another 12 loaves would give a slightly different average. A confidence interval gives a range of plausible values for the batch’s true mean, and says how sure the method is. This lesson builds that range from the standard error, in a spreadsheet and in R."
      },
      goals: [
        "Tell a standard deviation from a standard error, and estimate the SE as s ÷ √n",
        "Explain why a t multiplier replaces 1.96 when the SD is estimated, and find it with T.INV.2T or qt()",
        "Build a 95% confidence interval for a mean by hand, in a spreadsheet and in R"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 8, Section 8.2 “A Single Population Mean using the Student t Distribution”"
        },
        {
          book: "openintro",
          where: "Chapter 7, Section 7.1 “One-sample means with the t-distribution”"
        }
      ],
      learn: [
        {
          h: "Estimating the standard error from one sample",
          body: [
            {
              lead: "In real life you get one sample, and you don’t know σ. You estimate the standard error from the sample itself."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 75 minutes of practice. Everything **works on a phone**.",
            "Lesson 1 used σ, the population SD, because we had built the population. In practice you replace it with **s**, the SD of your sample, and estimate the [[standard-error|standard error]] of the mean as **s ÷ √n**.",
            {
              ex: "Lucía checks a bakery’s 500 g loaves. She weighs 12 loaves picked at random from the day’s batch (invented data):\n497 489 502 494 486 499 505 492 496 488 501 497\n\nMean        x̄ = 495.5 g\nSample SD   s = 5.90 g\nSE          s ÷ √n = 5.90 ÷ √12 = 5.90 ÷ 3.464 = 1.70 g",
              label: "Worked example (invented data)",
              mono: true
            },
            "The two spreads answer different questions. Mixing them up is one of the most common errors in reports and charts:",
            {
              table: [
                [
                  "",
                  "Standard deviation (s)",
                  "Standard error (s ÷ √n)"
                ],
                [
                  "Describes",
                  "How much single loaves differ from each other",
                  "How much the *mean* would differ from sample to sample"
                ],
                [
                  "Here",
                  "5.90 g",
                  "1.70 g"
                ],
                [
                  "With more loaves",
                  "Stays about the same",
                  "Shrinks"
                ],
                [
                  "Use it to",
                  "Describe the data",
                  "Measure how precise an estimate is"
                ]
              ]
            },
            {
              warn: "Error bars on charts may show the SD, the SE or a confidence interval, and they look very different (see [[error-bar|error bars]]). SE bars are much shorter than SD bars, so a chart can look more certain than the data are. A good caption always says which one is drawn."
            },
            {
              h: "Your turn 1 · works on a phone · about 10 minutes"
            },
            "Open the Formula Lab practice sheet and clear it (tap **Clear the sheet** twice). Type the 12 weights in A1 to A12, tapping **Enter** after each one: 497, 489, 502, 494, 486, 499, 505, 492, 496, 488, 501, 497. Then type these three formulas in B1, B2 and B3:",
            {
              lab: "practice",
              t: "Your turn 1: Lucía’s loaves (Formula Lab practice sheet). Keep this sheet for the rest of the lesson"
            },
            {
              ex: "B1:  =AVERAGE(A1:A12)\nB2:  =STDEV.S(A1:A12)\nB3:  =B2/SQRT(12)",
              label: "Type these",
              mono: true
            },
            {
              ex: "B1:  495.5\nB2:  5.900693…\nB3:  1.703383…",
              label: "Expected result",
              mono: true
            }
          ]
        },
        {
          h: "From “within 2 standard errors” to an interval",
          body: [
            "The central limit theorem says sample means are roughly normal, centered on the true mean μ, with spread SE. For a normal curve, 95% of values lie within **1.96** SDs of the center. (1.96 is the more exact version of “2”; it is `qnorm(0.975)` from Unit 6, Lesson 12.) So in about 95% of samples, the sample mean lands within 1.96 SE of μ.",
            "Now turn it around. If x̄ is within 1.96 SE of μ, then μ is within 1.96 SE of x̄. So the range **x̄ ± 1.96 × SE** contains μ for about 95% of the samples we could have drawn. That range is a 95% [[confidence-interval|confidence interval]] (CI). The ± part is called the **margin of error**.",
            {
              key: "A confidence interval = estimate ± (a multiplier) × (standard error). The multiplier sets the confidence level; the standard error carries the sample’s precision."
            },
            "There is one catch. We used s, not σ, and with a small sample s itself is uncertain. The interval needs to be a little wider to make up for it."
          ]
        },
        {
          h: "The t distribution and degrees of freedom",
          body: [
            "In 1908 William Sealy Gosset published the fix under the pen name “Student”. He worked for the Guinness brewery in Dublin. When the SE is estimated from the data, the right reference curve is not the normal curve. It is the [[t-distribution|t distribution]]: also bell-shaped and centered on 0, but with heavier tails (more area far from the center).",
            {
              fig: "<svg viewBox=\"0 0 340 264\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Normal curve and t curves</text><path class=\"d-ink\" fill=\"none\" d=\"M20 170 L21.9 169.9 L23.8 169.9 L25.6 169.9 L27.5 169.9 L29.4 169.9 L31.2 169.9 L33.1 169.8 L35 169.8 L36.9 169.8 L38.8 169.7 L40.6 169.7 L42.5 169.6 L44.4 169.5 L46.3 169.4 L48.1 169.3 L50 169.2 L51.9 169.1 L53.8 168.9 L55.6 168.8 L57.5 168.6 L59.4 168.3 L61.2 168.1 L63.1 167.8 L65 167.4 L66.9 167 L68.8 166.6 L70.6 166.1 L72.5 165.6 L74.4 165 L76.2 164.3 L78.1 163.6 L80 162.7 L81.9 161.8 L83.8 160.8 L85.6 159.7 L87.5 158.5 L89.4 157.1 L91.3 155.7 L93.1 154.1 L95 152.5 L96.9 150.6 L98.8 148.7 L100.6 146.6 L102.5 144.3 L104.4 142 L106.3 139.4 L108.1 136.8 L110 134 L111.9 131 L113.8 127.9 L115.6 124.7 L117.5 121.3 L119.4 117.9 L121.2 114.3 L123.1 110.6 L125 106.9 L126.9 103.1 L128.8 99.2 L130.6 95.3 L132.5 91.4 L134.4 87.4 L136.2 83.5 L138.1 79.7 L140 75.9 L141.9 72.1 L143.8 68.5 L145.6 65 L147.5 61.7 L149.4 58.5 L151.2 55.6 L153.1 52.8 L155 50.3 L156.9 48 L158.8 46 L160.6 44.3 L162.5 42.9 L164.4 41.8 L166.2 41 L168.1 40.5 L170 40.3 L171.9 40.5 L173.8 41 L175.6 41.8 L177.5 42.9 L179.4 44.3 L181.2 46 L183.1 48 L185 50.3 L186.9 52.8 L188.8 55.6 L190.6 58.5 L192.5 61.7 L194.4 65 L196.2 68.5 L198.1 72.1 L200 75.9 L201.9 79.7 L203.8 83.5 L205.6 87.4 L207.5 91.4 L209.4 95.3 L211.3 99.2 L213.1 103.1 L215 106.9 L216.9 110.6 L218.8 114.3 L220.6 117.9 L222.5 121.3 L224.4 124.7 L226.2 127.9 L228.1 131 L230 134 L231.9 136.8 L233.8 139.4 L235.6 142 L237.5 144.3 L239.4 146.6 L241.2 148.7 L243.1 150.6 L245 152.5 L246.9 154.1 L248.8 155.7 L250.6 157.1 L252.5 158.5 L254.4 159.7 L256.2 160.8 L258.1 161.8 L260 162.7 L261.9 163.6 L263.8 164.3 L265.6 165 L267.5 165.6 L269.4 166.1 L271.2 166.6 L273.1 167 L275 167.4 L276.9 167.8 L278.8 168.1 L280.6 168.3 L282.5 168.6 L284.4 168.8 L286.2 168.9 L288.1 169.1 L290 169.2 L291.9 169.3 L293.8 169.4 L295.6 169.5 L297.5 169.6 L299.4 169.7 L301.2 169.7 L303.1 169.8 L305 169.8 L306.9 169.8 L308.8 169.9 L310.6 169.9 L312.5 169.9 L314.4 169.9 L316.2 169.9 L318.1 169.9 L320 170\" stroke-width=\"2.5\"/><path class=\"d-soft\" fill=\"none\" d=\"M20 169.4 L21.9 169.4 L23.8 169.3 L25.6 169.2 L27.5 169.2 L29.4 169.1 L31.2 169 L33.1 168.9 L35 168.8 L36.9 168.7 L38.8 168.6 L40.6 168.4 L42.5 168.3 L44.4 168.1 L46.3 168 L48.1 167.8 L50 167.6 L51.9 167.3 L53.8 167.1 L55.6 166.8 L57.5 166.5 L59.4 166.2 L61.2 165.8 L63.1 165.4 L65 165 L66.9 164.5 L68.8 164 L70.6 163.4 L72.5 162.8 L74.4 162.2 L76.2 161.5 L78.1 160.7 L80 159.9 L81.9 159 L83.8 158 L85.6 156.9 L87.5 155.8 L89.4 154.6 L91.3 153.2 L93.1 151.8 L95 150.3 L96.9 148.7 L98.8 146.9 L100.6 145.1 L102.5 143.1 L104.4 141 L106.3 138.7 L108.1 136.4 L110 133.9 L111.9 131.3 L113.8 128.5 L115.6 125.6 L117.5 122.6 L119.4 119.5 L121.2 116.2 L123.1 112.9 L125 109.4 L126.9 105.9 L128.8 102.2 L130.6 98.5 L132.5 94.8 L134.4 91 L136.2 87.2 L138.1 83.5 L140 79.7 L141.9 76 L143.8 72.4 L145.6 68.9 L147.5 65.5 L149.4 62.3 L151.2 59.2 L153.1 56.4 L155 53.8 L156.9 51.4 L158.8 49.3 L160.6 47.5 L162.5 46 L164.4 44.8 L166.2 43.9 L168.1 43.4 L170 43.3 L171.9 43.4 L173.8 43.9 L175.6 44.8 L177.5 46 L179.4 47.5 L181.2 49.3 L183.1 51.4 L185 53.8 L186.9 56.4 L188.8 59.2 L190.6 62.3 L192.5 65.5 L194.4 68.9 L196.2 72.4 L198.1 76 L200 79.7 L201.9 83.5 L203.8 87.2 L205.6 91 L207.5 94.8 L209.4 98.5 L211.3 102.2 L213.1 105.9 L215 109.4 L216.9 112.9 L218.8 116.2 L220.6 119.5 L222.5 122.6 L224.4 125.6 L226.2 128.5 L228.1 131.3 L230 133.9 L231.9 136.4 L233.8 138.7 L235.6 141 L237.5 143.1 L239.4 145.1 L241.2 146.9 L243.1 148.7 L245 150.3 L246.9 151.8 L248.8 153.2 L250.6 154.6 L252.5 155.8 L254.4 156.9 L256.2 158 L258.1 159 L260 159.9 L261.9 160.7 L263.8 161.5 L265.6 162.2 L267.5 162.8 L269.4 163.4 L271.2 164 L273.1 164.5 L275 165 L276.9 165.4 L278.8 165.8 L280.6 166.2 L282.5 166.5 L284.4 166.8 L286.2 167.1 L288.1 167.3 L290 167.6 L291.9 167.8 L293.8 168 L295.6 168.1 L297.5 168.3 L299.4 168.4 L301.2 168.6 L303.1 168.7 L305 168.8 L306.9 168.9 L308.8 169 L310.6 169.1 L312.5 169.2 L314.4 169.2 L316.2 169.3 L318.1 169.4 L320 169.4\" stroke-width=\"2.5\" stroke-dasharray=\"6 3\"/><path class=\"d-ink\" fill=\"none\" d=\"M20 165.7 L21.9 165.6 L23.8 165.4 L25.6 165.3 L27.5 165.1 L29.4 165 L31.2 164.8 L33.1 164.6 L35 164.4 L36.9 164.2 L38.8 164 L40.6 163.7 L42.5 163.5 L44.4 163.2 L46.3 163 L48.1 162.7 L50 162.4 L51.9 162.1 L53.8 161.8 L55.6 161.4 L57.5 161.1 L59.4 160.7 L61.2 160.3 L63.1 159.9 L65 159.5 L66.9 159 L68.8 158.5 L70.6 158 L72.5 157.5 L74.4 156.9 L76.2 156.3 L78.1 155.6 L80 155 L81.9 154.2 L83.8 153.5 L85.6 152.7 L87.5 151.8 L89.4 150.9 L91.3 150 L93.1 149 L95 147.9 L96.9 146.7 L98.8 145.5 L100.6 144.3 L102.5 142.9 L104.4 141.5 L106.3 139.9 L108.1 138.3 L110 136.6 L111.9 134.8 L113.8 132.9 L115.6 130.9 L117.5 128.8 L119.4 126.5 L121.2 124.1 L123.1 121.7 L125 119.1 L126.9 116.3 L128.8 113.5 L130.6 110.5 L132.5 107.5 L134.4 104.3 L136.2 101 L138.1 97.7 L140 94.2 L141.9 90.8 L143.8 87.3 L145.6 83.8 L147.5 80.4 L149.4 77 L151.2 73.7 L153.1 70.6 L155 67.6 L156.9 64.9 L158.8 62.4 L160.6 60.3 L162.5 58.5 L164.4 57 L166.2 56 L168.1 55.3 L170 55.1 L171.9 55.3 L173.8 56 L175.6 57 L177.5 58.5 L179.4 60.3 L181.2 62.4 L183.1 64.9 L185 67.6 L186.9 70.6 L188.8 73.7 L190.6 77 L192.5 80.4 L194.4 83.8 L196.2 87.3 L198.1 90.8 L200 94.2 L201.9 97.7 L203.8 101 L205.6 104.3 L207.5 107.5 L209.4 110.5 L211.3 113.5 L213.1 116.3 L215 119.1 L216.9 121.7 L218.8 124.1 L220.6 126.5 L222.5 128.8 L224.4 130.9 L226.2 132.9 L228.1 134.8 L230 136.6 L231.9 138.3 L233.8 139.9 L235.6 141.5 L237.5 142.9 L239.4 144.3 L241.2 145.5 L243.1 146.7 L245 147.9 L246.9 149 L248.8 150 L250.6 150.9 L252.5 151.8 L254.4 152.7 L256.2 153.5 L258.1 154.2 L260 155 L261.9 155.6 L263.8 156.3 L265.6 156.9 L267.5 157.5 L269.4 158 L271.2 158.5 L273.1 159 L275 159.5 L276.9 159.9 L278.8 160.3 L280.6 160.7 L282.5 161.1 L284.4 161.4 L286.2 161.8 L288.1 162.1 L290 162.4 L291.9 162.7 L293.8 163 L295.6 163.2 L297.5 163.5 L299.4 163.7 L301.2 164 L303.1 164.2 L305 164.4 L306.9 164.6 L308.8 164.8 L310.6 165 L312.5 165.1 L314.4 165.3 L316.2 165.4 L318.1 165.6 L320 165.7\" stroke-width=\"2.5\" stroke-dasharray=\"2 3\"/><path class=\"d-ink\" d=\"M20 170 L320 170\" stroke-width=\"1.5\"/><text class=\"s\" x=\"57.5\" y=\"187\" text-anchor=\"middle\">-3</text><text class=\"s\" x=\"95\" y=\"187\" text-anchor=\"middle\">-2</text><text class=\"s\" x=\"132.5\" y=\"187\" text-anchor=\"middle\">-1</text><text class=\"s\" x=\"170\" y=\"187\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"207.5\" y=\"187\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"245\" y=\"187\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"282.5\" y=\"187\" text-anchor=\"middle\">3</text><path class=\"d-ink\" d=\"M40 212 L80 212\" stroke-width=\"2.5\"/><text x=\"90\" y=\"216\">normal (z)</text><path class=\"d-soft\" d=\"M40 232 L80 232\" stroke-width=\"2.5\" stroke-dasharray=\"6 3\"/><text x=\"90\" y=\"236\">t, 11 df</text><path class=\"d-ink\" d=\"M40 252 L80 252\" stroke-width=\"2.5\" stroke-dasharray=\"2 3\"/><text x=\"90\" y=\"256\">t, 2 df</text><text class=\"s\" x=\"200\" y=\"216\">t curves: lower peak,</text><text class=\"s\" x=\"200\" y=\"234\">heavier tails</text></svg>",
              alt: "Three bell curves centered on zero. The solid normal curve is tallest. A dashed t curve with 11 degrees of freedom is almost identical. A dotted t curve with 2 degrees of freedom has a lower peak and noticeably thicker tails beyond about plus or minus 2.",
              cap: "The fewer degrees of freedom, the heavier the tails. By about 30 degrees of freedom, t and normal are hard to tell apart."
            },
            "Which t curve you use depends on the [[degrees-of-freedom|degrees of freedom]] (df). For one sample mean, df = n − 1. Of the n distances from the mean, only n − 1 are free to vary, because they must add up to zero. For Lucía’s 12 loaves, df = 11.",
            {
              table: [
                [
                  "Degrees of freedom",
                  "Multiplier for 95% (t*)"
                ],
                [
                  "2",
                  "4.303"
                ],
                [
                  "11",
                  "2.201"
                ],
                [
                  "29",
                  "2.045"
                ],
                [
                  "100",
                  "1.984"
                ],
                [
                  "Normal curve",
                  "1.960"
                ]
              ]
            },
            "Does it matter? A simulation answers. We drew 100,000 samples of 12 from an invented normal population and built two intervals from each. With the t multiplier (2.201), 94.9% captured the true mean. With 1.96 and s, only 92.4% did: the intervals were too narrow, so “95%” would have been a false promise.",
            "You don’t need a printed table. `=T.INV.2T(0.05,11)` gives the 95% multiplier for 11 df in Excel, Google Sheets, LibreOffice Calc and the Formula Lab (“2T” means two tails: 0.05 is split between both ends). In R, `qt(0.975, 11)` gives the same number.",
            {
              h: "Your turn 2 · works on a phone · about 5 minutes"
            },
            "In your loaf sheet, type `=T.INV.2T(0.05,11)` in B4. Then, to see the table above appear, type `=T.INV.2T(0.05,29)` in C1 and `=T.INV.2T(0.05,100)` in C2.",
            {
              ex: "B4:  2.200985…\nC1:  2.045229…\nC2:  1.983971…",
              label: "Expected result",
              mono: true
            },
            "As df grows, t* gets closer to 1.96. Leave B4 as it is; you need it next. You can empty C1 and C2."
          ]
        },
        {
          h: "Building the interval",
          body: [
            {
              ex: "Lucía’s loaves: n = 12, so df = 11 and t* = 2.201\n\nMargin  = t* × SE = 2.201 × 1.703 = 3.75 g\n95% CI  = 495.5 ± 3.75\n        = 491.75 g to 499.25 g",
              label: "Worked example",
              mono: true
            },
            "Reading it: the batch’s true mean weight is plausibly anywhere from about 491.8 g to 499.2 g. Every value in that range is below 500 g. That hints that the batch is running light. (Lesson 7 turns that hint into a test.)",
            {
              h: "Your turn 3 · works on a phone · about 8 minutes"
            },
            "In your loaf sheet, type these four formulas in B5 to B8:",
            {
              ex: "B5:  =B4*B3\nB6:  =B1-B5\nB7:  =B1+B5\nB8:  =CONFIDENCE.T(0.05,B2,12)",
              label: "Type these",
              mono: true
            },
            {
              ex: "B5:  3.749121…   (the margin)\nB6:  491.7508…   (lower end)\nB7:  499.2491…   (upper end)\nB8:  3.749121…   (the same margin in one step)",
              label: "Expected result",
              mono: true
            },
            "`CONFIDENCE.T(alpha, SD, n)` returns the margin directly. Alpha is 1 minus the confidence level: 0.05 for 95%. It works in Excel, Google Sheets, LibreOffice Calc and the Formula Lab. Apple Numbers has no CONFIDENCE.T; there, use `=TINV(0.05,11)*B3`.",
            {
              warn: "Watch out for the older `CONFIDENCE` function (CONFIDENCE.NORM in Excel). It uses 1.96 instead of t*, giving 3.34 here. That is too narrow for a small sample whose SD is estimated."
            },
            {
              h: "Your turn 4 · works on a phone · about 8 minutes"
            },
            "R does all of this in one step. `t.test()` runs a t-test, which Lesson 6 explains. For now, use only the confidence interval it reports: `$conf.int` picks that part out of the result. In the R scratchpad, delete what is there, then type and run:",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              code: "loaves <- c(497, 489, 502, 494, 486, 499, 505, 492, 496, 488, 501, 497)\nqt(0.975, 11)\nt.test(loaves)$conf.int",
              lang: "r",
              label: "Type this"
            },
            {
              ex: "[1] 2.200985\n[1] 491.7509 499.2491\nattr(,\"conf.level\")\n[1] 0.95",
              label: "Expected output",
              mono: true
            },
            "The interval matches your sheet. The last two lines only say that this is a 95% interval. The first line is one long line: `c(…)` puts the 12 weights together (Unit 6, Lesson 3)."
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l2-x1",
          type: "sort",
          q: "Lucía weighed 12 loaves. Does each description fit the standard deviation or the standard error of the mean?",
          buckets: [
            "Standard deviation",
            "Standard error of the mean"
          ],
          items: [
            {
              t: "How much individual loaves differ from each other",
              b: 0,
              why: "That’s the spread of the data themselves: the SD."
            },
            {
              t: "How much the average weight would change from one sample of 12 to another",
              b: 1,
              why: "The variability of a statistic across samples is its standard error."
            },
            {
              t: "Gets smaller as she weighs more loaves",
              b: 1,
              why: "SE = s ÷ √n, so it shrinks as n grows."
            },
            {
              t: "Stays about the same however many loaves she weighs",
              b: 0,
              why: "More loaves give a better estimate of the SD, but the loaves don’t become more alike."
            },
            {
              t: "Is multiplied by t* to make the confidence interval",
              b: 1,
              why: "Margin = t* × SE."
            },
            {
              t: "Describes the spread of incomes in a town",
              b: 0,
              why: "Describing individuals’ spread is the job of the SD."
            }
          ],
          after: 3
        },
        {
          id: "t3u6-l2-x8",
          type: "mcq",
          q: "Lucía weighs 30 loaves instead of 12. Which multiplier should her 95% interval for the mean use?",
          options: [
            {
              t: "t* for 29 degrees of freedom: 2.045",
              ok: true,
              why: "df = n − 1 = 29, and `=T.INV.2T(0.05,29)` gives 2.045. With an estimated SD, the t multiplier is the right one."
            },
            {
              t: "t* for 30 degrees of freedom",
              why: "For one mean, df = n − 1. One degree of freedom is used up by estimating the mean: 30 − 1 = 29."
            },
            {
              t: "1.96, because 30 counts as a large sample",
              why: "With 30 loaves t* (2.045) is close to 1.96, but s is still estimated, so t* is the right multiplier. Using 1.96 makes the interval a little too narrow."
            },
            {
              t: "2.201, the same as for 12 loaves",
              why: "2.201 is t* for 11 df. With more loaves the multiplier gets smaller, toward 1.96."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l2-x2",
          type: "number",
          q: "A random sample of 25 adults sleeps a mean of 7.2 hours with a sample SD of 1.0 hour. With t* = 2.064 for 24 degrees of freedom, what is the upper end of the 95% confidence interval for the mean? (Give 2 decimal places.)",
          answer: 7.61,
          tol: 0.006,
          unit: "hours",
          why: "SE = 1.0 ÷ √25 = 0.2. Margin = 2.064 × 0.2 = 0.413. Upper end = 7.2 + 0.413 = 7.61 hours (the interval is 6.79 to 7.61).",
          wrongs: [
            {
              v: 7.59,
              tol: 0.004,
              why: "That uses 1.96 instead of t* (7.2 + 1.96 × 0.2 = 7.592). With an estimated SD and 24 df, the t multiplier 2.064 is the right one."
            },
            {
              v: 9.26,
              tol: 0.01,
              why: "That uses the SD instead of the SE (7.2 + 2.064 × 1.0). Divide the SD by √25 first."
            },
            {
              v: 7.4,
              tol: 0.004,
              why: "That adds one SE (0.2) and forgets the multiplier. The margin is t* × SE."
            }
          ],
          hint2: "Standard error first (s ÷ √n), then multiply by t*, then add to the mean.",
          after: 3
        },
        {
          id: "t3u6-l2-x9",
          type: "number",
          q: "A random sample of 36 cyclists rides at a mean of 31.0 km/h, with a sample SD of 4.2 km/h. With t* = 2.030 (35 df), what is the **lower** end of the 95% confidence interval? (Two decimal places.)",
          answer: 29.58,
          tol: 0.006,
          unit: "km/h",
          why: "SE = 4.2 ÷ √36 = 4.2 ÷ 6 = 0.7. Margin = 2.030 × 0.7 = 1.421. Lower end = 31.0 − 1.421 = 29.58 km/h (the interval is 29.58 to 32.42).",
          wrongs: [
            {
              v: 32.42,
              tol: 0.006,
              why: "That is the upper end (31.0 + 1.421). The lower end subtracts the margin."
            },
            {
              v: 22.47,
              tol: 0.01,
              why: "That uses the SD instead of the SE (31.0 − 2.030 × 4.2). Divide the SD by √36 first."
            },
            {
              v: 30.3,
              tol: 0.006,
              why: "That subtracts one SE (0.7) and forgets the multiplier. The margin is t* × SE."
            }
          ],
          hint2: "SE = s ÷ √n, margin = t* × SE, lower end = mean − margin.",
          after: 3
        }
      ],
      apply: {
        intro: "Build an interval from your own measurements. Both tasks **work on a phone**.",
        tasks: [
          {
            t: "An interval from your own data (works on a phone, about 20 minutes)",
            how: [
              "Measure something 10 to 15 times: how many seconds your phone takes to open an app, the weight of 12 apples, or the minutes of your last 15 phone calls (your phone’s call history shows them).",
              "Type the values in column A of the Formula Lab practice sheet (clear it first), or in a spreadsheet app.",
              "Find the mean, the SD, the SE and the 95% margin with `=CONFIDENCE.T(0.05,SD,n)`, as in Your turn 3. Write the interval as “about X, plausibly from Y to Z”.",
              "Ask yourself: are my measurements a random sample of something? If not, say what the interval can and can’t tell you."
            ],
            write: "What I measured… n… mean… SD… SE… 95% interval… Is it a random sample?…"
          },
          {
            t: "Check the interval in R (works on a phone, about 10 minutes)",
            how: [
              "In the R scratchpad, put your values in `c(…)` and store them, for example `x <- c(12, 15, 11, …)`.",
              "Run `mean(x)`, `sd(x)` and `t.test(x)$conf.int`.",
              "Compare the interval with the one from your sheet. They should agree to the last decimal shown."
            ],
            write: "R’s interval… my sheet’s interval… Did they agree?…"
          }
        ],
        proof: "Lucía’s interval in your sheet (491.75 g to 499.25 g), and a 95% interval for your own measurements, found in the practice sheet and checked in R."
      }
    },
    {
      id: "t3u6-l7",
      title: "Reading confidence intervals: meaning, width and proportions",
      minutes: 85,
      hook: {
        q: "Twenty research teams each take their own random sample from the same population, and each calculates a 95% confidence interval for the mean. Roughly how many of the 20 intervals would you expect to miss the true mean?",
        options: [
          "None: that’s what 95% confidence means",
          "About 1",
          "About 5",
          "It’s impossible to say anything"
        ],
        answer: 1,
        reveal: "**About 1.** A 95% method captures the true value in about 95% of samples, so about 1 interval in 20 misses (5% of 20). Nobody can tell *which* one missed, because nobody knows the true value. This lesson simulates exactly this experiment, then looks at what makes intervals wider or narrower, and at intervals for percentages."
      },
      goals: [
        "Interpret a 95% confidence interval correctly, and spot the common misreadings",
        "Say how sample size, spread and confidence level change the width of an interval",
        "Build a confidence interval for a proportion and connect it to a poll’s margin of error",
        "Name what no confidence interval can fix"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 8, Section 8.3 “A Population Proportion”"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.2 “Confidence intervals for a proportion”, especially 5.2.5 “Interpreting confidence intervals”"
        }
      ],
      learn: [
        {
          h: "What “95%” means: a simulation",
          body: [
            {
              lead: "In a simulation we can do what real life never allows: know the true value, and check."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. Everything **works on a phone**.",
            "Below, an invented population of loaves has a true mean of 497 g and SD 6 g. We drew 20 samples of 12 loaves and built a 95% t-interval from each, as in Lesson 3.",
            {
              fig: "<svg viewBox=\"0 0 340 326\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">20 samples of 12 loaves</text><path class=\"d-ink\" d=\"M180 30 L180 274\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><path class=\"d-ink\" d=\"M164 40 L245.4 40\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"204.7\" cy=\"40\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M136.1 52 L223.2 52\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"179.6\" cy=\"52\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M78.6 64 L267.6 64\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"173.1\" cy=\"64\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-rose\" d=\"M94.3 76 L173.2 76\" stroke-width=\"3\"/><circle class=\"d-rose\" cx=\"133.7\" cy=\"76\" r=\"3\" stroke-width=\"1.5\"/><text class=\"s\" x=\"89.3\" y=\"80\" text-anchor=\"end\">misses</text><path class=\"d-ink\" d=\"M129.5 88 L236.8 88\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"183.1\" cy=\"88\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M112.4 100 L221.4 100\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"166.9\" cy=\"100\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M93.7 112 L211.1 112\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"152.4\" cy=\"112\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M132.1 124 L252.7 124\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"192.4\" cy=\"124\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M111.1 136 L227.4 136\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"169.2\" cy=\"136\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M139.3 148 L241.6 148\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"190.4\" cy=\"148\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M68.1 160 L254.7 160\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"161.4\" cy=\"160\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M103.4 172 L199.3 172\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"151.3\" cy=\"172\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M114.6 184 L226.7 184\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"170.7\" cy=\"184\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M115.7 196 L255.8 196\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"185.7\" cy=\"196\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M114.2 208 L225.3 208\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"169.7\" cy=\"208\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M108.1 220 L269.8 220\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"189\" cy=\"220\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M90.3 232 L280.1 232\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"185.2\" cy=\"232\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M91.8 244 L205 244\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"148.4\" cy=\"244\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M120 256 L190 256\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"155\" cy=\"256\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M74.3 268 L192.3 268\" stroke-width=\"2\"/><circle class=\"d-inkf\" cx=\"133.3\" cy=\"268\" r=\"3\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M40 282 L320 282\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M40 282 L40 286\" stroke-width=\"1\"/><text class=\"s\" x=\"40\" y=\"299\" text-anchor=\"middle\">489</text><path class=\"d-ink\" d=\"M110 282 L110 286\" stroke-width=\"1\"/><text class=\"s\" x=\"110\" y=\"299\" text-anchor=\"middle\">493</text><path class=\"d-ink\" d=\"M180 282 L180 286\" stroke-width=\"1\"/><text class=\"s\" x=\"180\" y=\"299\" text-anchor=\"middle\">497</text><path class=\"d-ink\" d=\"M250 282 L250 286\" stroke-width=\"1\"/><text class=\"s\" x=\"250\" y=\"299\" text-anchor=\"middle\">501</text><path class=\"d-ink\" d=\"M320 282 L320 286\" stroke-width=\"1\"/><text class=\"s\" x=\"320\" y=\"299\" text-anchor=\"middle\">505</text><text class=\"s\" x=\"180\" y=\"318\" text-anchor=\"middle\">grams (dashed line: true mean, 497)</text></svg>",
              alt: "Twenty horizontal interval lines stacked vertically, each with a dot for its sample mean, against a dashed vertical line at the true mean of 497 grams. Nineteen intervals cross the dashed line. One, the fourth from the top, lies entirely to the left of it and is highlighted and labeled misses.",
              cap: "20 simulated 95% confidence intervals: 19 capture the true mean of 497 g; one misses. Across 100,000 simulated samples, 94.9% captured it."
            },
            {
              list: [
                "**The 95% belongs to the method.** Over many samples, about 95% of intervals capture the true mean. Any single interval either does or doesn’t; we just can’t tell which.",
                "**Intervals move; the truth doesn’t.** Each sample gives a different center and width. The true mean stays at 497.",
                "**It’s not about single loaves.** About half of single loaves weigh outside the interval for the mean (6 of Lucía’s 12 did). The interval is about the average.",
                "**It’s not about the next sample’s mean.** OpenIntro stresses this: a CI gives plausible values for the parameter, not a prediction for future estimates."
              ]
            },
            "Values inside the interval are reasonably compatible with the data, given the assumptions. Research Skills Unit 3 returns to how to word this in reports ({{reading-results}}).",
            {
              h: "Your turn 1 · works on a phone · about 10 minutes"
            },
            "Run the experiment yourself, with 1,000 samples instead of 20. `rnorm(12, mean = 497, sd = 6)` draws 12 random loaves from the invented population (Unit 6, Lesson 13). The curly brackets `{ }` hold several lines that `replicate()` runs together; it keeps the result of the last line. That line is TRUE when the interval contains 497.",
            {
              code: "set.seed(4)\nhits <- replicate(1000, {\n  x <- rnorm(12, mean = 497, sd = 6)\n  ci <- t.test(x)$conf.int\n  ci[1] < 497 & 497 < ci[2]\n})\nmean(hits)",
              lang: "r",
              label: "1,000 intervals: how many catch 497?"
            },
            {
              list: [
                "`ci[1]` is the lower end of the interval and `ci[2]` the upper end.",
                "`&` means “and”: both comparisons must be TRUE.",
                "The two spaces at the start of the middle lines are optional; R ignores them. Find `{` and `}` on your phone’s symbol keyboard."
              ]
            },
            "In the R scratchpad, delete what is there, type the seven lines and press **▶ Run**.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              ex: "[1] 0.96",
              label: "Expected output",
              mono: true
            },
            "960 of the 1,000 intervals caught the true mean: close to 95%. Try `set.seed(5)` or another seed. The share wobbles around 0.95, because 1,000 samples is still a sample."
          ]
        },
        {
          h: "Wider or narrower?",
          body: [
            "Three things set the width of an interval for a mean:",
            {
              table: [
                [
                  "Change",
                  "Effect on width",
                  "Loaf example"
                ],
                [
                  "Sample size × 4",
                  "Roughly halves it",
                  "n = 48 would give SE ≈ 0.85 g"
                ],
                [
                  "More spread in the data",
                  "Wider",
                  "Twice the SD, twice the width"
                ],
                [
                  "Higher confidence level",
                  "Wider",
                  "See the next table"
                ]
              ]
            },
            "A higher confidence level needs a bigger multiplier. For Lucía’s 12 loaves (SE 1.703 g, 11 df):",
            {
              table: [
                [
                  "Level",
                  "t* (T.INV.2T)",
                  "Margin = t* × 1.703",
                  "Interval"
                ],
                [
                  "90%",
                  "1.796 (alpha 0.10)",
                  "± 3.06 g",
                  "492.44 to 498.56 g"
                ],
                [
                  "95%",
                  "2.201 (alpha 0.05)",
                  "± 3.75 g",
                  "491.75 to 499.25 g"
                ],
                [
                  "99%",
                  "3.106 (alpha 0.01)",
                  "± 5.29 g",
                  "490.21 to 500.79 g"
                ]
              ]
            },
            "The 99% interval *does* include 500 g. More confidence costs width. The only way to be both more confident and more precise is more data, or less noisy data.",
            {
              tip: "Report the confidence level with the interval (“95% CI 491.8 to 499.2 g”). Without it, readers can’t tell how much the range is worth."
            },
            {
              h: "Your turn 2 · works on a phone · about 8 minutes"
            },
            "Open your loaf sheet from Lesson 3. (If it’s gone, clear the practice sheet, type the weights in A1 to A12 again (497, 489, 502, 494, 486, 499, 505, 492, 496, 488, 501, 497) and type `=STDEV.S(A1:A12)/SQRT(12)` in B3.) In two empty cells, type:",
            {
              lab: "practice",
              t: "Your turn 2: 90% and 99% margins (Formula Lab practice sheet)"
            },
            {
              ex: "=T.INV.2T(0.10,11)*B3\n=T.INV.2T(0.01,11)*B3",
              label: "Type these",
              mono: true
            },
            {
              ex: "3.059080…\n5.290379…",
              label: "Expected result",
              mono: true
            },
            "These are the 90% and 99% margins in the table. Notice that the alpha you type is 1 minus the confidence level."
          ]
        },
        {
          h: "Intervals for a proportion",
          body: [
            "For a percentage, the standard error comes from Lesson 2: √(p̂ × (1 − p̂) ÷ n). Here p̂ (“p-hat”) is the proportion in the sample, used in place of the unknown p. The large-sample 95% interval is p̂ ± 1.96 × SE.",
            {
              ex: "A random sample of 400 residents: 240 (60%) support a new bike lane.\n\nSE      = √(0.60 × 0.40 ÷ 400) = 0.0245\nMargin  = 1.96 × 0.0245 = 0.048, that is 4.8 points\n95% CI  = 55.2% to 64.8%",
              label: "Worked example (invented)",
              mono: true
            },
            "That ± 4.8 points is exactly the [[margin-of-error|margin of error]] that polls report ({{survey-sampling}}). It needs a random sample and the success–failure condition from Lesson 2: at least 10 “yes” and 10 “no” answers. For small samples, or percentages near 0% or 100%, better methods exist. The **Wilson** interval is a common one; here it gives 55.1% to 64.7%, almost the same.",
            {
              h: "Your turn 3 · works on a phone · about 8 minutes"
            },
            "A random sample of 300 library members: 132 used the library’s app last month. In the practice sheet, type these in three empty cells (or use a calculator):",
            {
              ex: "=132/300\n=SQRT(0.44*0.56/300)\n=1.96*SQRT(0.44*0.56/300)",
              label: "Type these",
              mono: true
            },
            "Then write the 95% interval as two percentages, and check the success–failure condition. The answers are on the next card."
          ]
        },
        {
          h: "What no interval can fix",
          body: [
            {
              h: "Answers to Your turn 3"
            },
            {
              ex: "p̂      = 0.44   (44%)\nSE     = 0.02866\nMargin = 0.0562  (5.6 points)\n95% CI = 38.4% to 49.6%\n\nCondition: 132 “yes” and 168 “no”, both at least 10.",
              label: "Answers",
              mono: true
            },
            "To halve a margin of error you need four times as many people, because the margin shrinks with √n. A poll of 400 with a margin of 4.8 points would need about 1,600 people for 2.4 points.",
            {
              warn: "A confidence interval measures only **sampling error**: the chance wobble from who happened to be picked. It does nothing about a biased sample, people who refused to answer, a leading question or a broken scale. OpenIntro makes the same point: careful data collection, not formulas, protects against bias."
            },
            {
              h: "Your turn 4 · works on a phone · about 4 minutes"
            },
            "Check the “four times as many” rule. In the practice sheet, type `=1.96*SQRT(0.6*0.4/1600)`. You should see 0.024005…: a margin of 2.4 points, half of 4.8."
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l2-x3",
          type: "mcq",
          q: "Lucía’s 95% confidence interval for the batch’s mean loaf weight is 491.8 g to 499.2 g. Which statement is correct?",
          options: [
            {
              t: "About 95% of intervals made this way would contain the true mean",
              ok: true,
              why: "Imagine repeating the sampling many times. The 95% describes how often the method succeeds over repeated samples."
            },
            {
              t: "95% of the loaves in the batch weigh between 491.8 g and 499.2 g",
              why: "The interval is about the mean, not individual loaves. Loaves vary with SD about 6 g, so many lie outside it."
            },
            {
              t: "There’s a 95% chance that her next sample’s mean will be between 491.8 g and 499.2 g",
              why: "A CI gives plausible values for the parameter. It is not a prediction for future sample means (a new sample’s mean could easily fall outside)."
            },
            {
              t: "The batch’s true mean is 495.5 g",
              why: "495.5 g is the estimate from this sample. The interval exists precisely because the true mean is uncertain."
            }
          ],
          after: 0
        },
        {
          id: "t3u6-l2-x7",
          type: "explain",
          q: "A survey reports a 95% confidence interval of 24 to 29 minutes for the mean commute in a town. A colleague says: “So 95% of commuters take between 24 and 29 minutes.” Explain what the interval really tells you.",
          model: "The interval is about the **mean** commute, not individual commuters. Individual journeys vary far more than the average, so many people take much less or much more than 24 to 29 minutes. The 95% describes the method: if we drew many samples and built an interval from each, about 95% of those intervals would capture the true mean. So the true mean is plausibly between 24 and 29 minutes. The interval covers only sampling error, not bias from who answered.",
          points: [
            "Says the interval is about the mean, not individual commuters",
            "Explains that individuals vary much more than the mean",
            "Says the 95% refers to the method over many samples",
            "States a correct reading: the true mean is plausibly in this range"
          ],
          after: 0
        },
        {
          id: "t3u6-l2-x4",
          type: "mcq",
          q: "Which are legitimate ways to get a narrower confidence interval for a mean? Choose all that apply.",
          options: [
            {
              t: "Weighing more loaves",
              ok: true,
              why: "A bigger n shrinks the standard error s ÷ √n (and slightly reduces t*)."
            },
            {
              t: "Using a 90% confidence level instead of 95%",
              ok: true,
              why: "A lower confidence level uses a smaller multiplier, so the interval is narrower (and misses more often)."
            },
            {
              t: "Using a more precise scale, so measurements vary less",
              ok: true,
              why: "Less measurement noise lowers s, and the SE with it."
            },
            {
              t: "Using a 99% confidence level",
              why: "Higher confidence needs a bigger multiplier, so the interval gets wider."
            },
            {
              t: "Using 1.96 instead of t* to make it look tidier",
              why: "That would make it narrower, but not legitimately. With an estimated SD and a small sample, it no longer captures the truth 95% of the time."
            }
          ],
          after: 1
        },
        {
          id: "t3u6-l2-x5",
          type: "number",
          q: "In a random sample of 600 people, 150 (25%) say they cycle to work at least once a week. What is the 95% margin of error, in percentage points? (Use 1.96; give one decimal place.)",
          answer: 3.5,
          tol: 0.06,
          unit: "percentage points",
          why: "SE = √(0.25 × 0.75 ÷ 600) = √0.0003125 = 0.0177. Margin = 1.96 × 0.0177 = 0.0346, about 3.5 percentage points. The interval is roughly 21.5% to 28.5%.",
          wrongs: [
            {
              v: 1.8,
              tol: 0.06,
              why: "1.8 points is the standard error. Multiply by 1.96 for the 95% margin."
            },
            {
              v: 6.9,
              tol: 0.1,
              why: "6.9 points is the full width of the interval (both sides). The margin of error is half of that."
            },
            {
              v: 0.035,
              tol: 0.002,
              why: "That’s the margin as a proportion. In percentage points it is 0.035 × 100 = 3.5."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l2-x6",
          type: "spot",
          q: "A news story reports an invented poll. Tap each sentence that misreads or overstates the interval.",
          ask: "misreads the interval",
          parts: [
            {
              t: "“A random sample of 1,000 adults found 52% support the plan, with a margin of error of about 3 percentage points.”",
              flag: false,
              why: "Accurate: √(0.52 × 0.48 ÷ 1,000) × 1.96 ≈ 0.031."
            },
            "\n",
            {
              t: "“So a clear majority of adults support the plan.”",
              flag: true,
              why: "The interval runs from about 49% to 55%. Values below 50% are still reasonably compatible with the data, so “clear majority” overstates it."
            },
            "\n",
            {
              t: "“The margin of error covers chance in who was sampled, not problems such as people refusing to take part.”",
              flag: false,
              why: "Correct: intervals measure sampling error only, not bias."
            },
            "\n",
            {
              t: "“With only 1,000 people out of millions, the poll tells us nothing.”",
              flag: true,
              why: "Precision depends mainly on the sample size, not the share of the population sampled. A random sample of 1,000 gives a margin of about 3 points."
            },
            "\n",
            {
              t: "“95% of adults hold views between 49% and 55% support.”",
              flag: true,
              why: "Meaningless: the interval is about one population percentage, not a range of individual views."
            }
          ],
          after: 3
        }
      ],
      apply: {
        intro: "Read an interval in a news report, then plan a poll. All tasks **work on a phone**. The third task is optional and isn’t counted in the lesson time.",
        tasks: [
          {
            t: "Read an interval in the news (works on a phone, about 10 minutes)",
            how: [
              "Read this invented news paragraph: “41% of adults in the city use a public library at least once a month, says a new survey of 1,050 randomly chosen adults. The margin of error is ±3 percentage points at 95% confidence. The survey was done online, in English only.”",
              "Write the result as “about X, plausibly from Y to Z”, and say what the confidence level is.",
              "Check the margin in the practice sheet with `=1.96*SQRT(0.41*0.59/1050)`. Is it close to 3 percentage points?",
              "Name one problem the interval does *not* cover (for example who was left out, or who didn’t answer).",
              "Check your answers: about 41%, plausibly from 38% to 44%, at 95% confidence. The sheet gives 0.0297…, about 3 points. The interval covers only random sampling error. It says nothing about adults who aren’t online or don’t read English, or about people who were asked but didn’t answer."
            ],
            write: "The interval in my words… my margin from the sheet… What it doesn’t cover…"
          },
          {
            t: "Plan a poll (works on a phone, about 15 minutes)",
            how: [
              "Imagine a yes/no poll where you expect about 50% yes. In the practice sheet, find the 95% margin for n = 100, 400 and 1,600, with `=1.96*SQRT(0.5*0.5/100)` and so on.",
              "You should get about 9.8, 4.9 and 2.45 percentage points.",
              "Write one sentence about the cost of precision: what happens to the margin each time the sample is four times bigger?"
            ],
            write: "Margins for 100, 400 and 1,600 people… my sentence…"
          },
          {
            t: "Optional: read a real interval (works on a phone, about 25 to 40 minutes, not part of the lesson time)",
            how: [
              "Find a real report or news story that gives a confidence interval or a margin of error. Opinion poll write-ups and official statistics releases (for example on unemployment or health) often do. Look for words such as “margin of error”, “±” or “95% confidence interval”. Finding one can take a while.",
              "Do the same as in the first task: write it in your own words and name one problem the interval does not cover."
            ],
            write: "Where I found it… The interval in my words… What it doesn’t cover…"
          }
        ],
        proof: "The coverage simulation (about 0.95), the 90% and 99% loaf margins (3.06 g and 5.29 g), the library-app interval (38.4% to 49.6%), and a plain-words rewrite of the city survey’s interval (38% to 44%)."
      }
    },
    {
      id: "t3u6-l3",
      title: "Hypothesis tests and p-values: a test by shuffling",
      minutes: 105,
      hook: {
        q: "24 volunteers are split at random into two groups of 12, and both groups get exactly the same instructions. How often would chance alone make the two groups’ average task times differ by 3.5 minutes or more, if single times range from about 13 to 28 minutes?",
        options: [
          "About half the time",
          "About 1 time in 5",
          "About 1 time in 50",
          "Never: identical treatment means identical averages"
        ],
        answer: 2,
        reveal: "**About 1 time in 50.** You can find out by shuffling. Put all 24 times in a hat, deal them into two groups of 12 again and again, and see how often the averages differ that much. In this lesson you shuffle in a spreadsheet and in R. The share you get is called a p-value, and it is the idea behind every test in the rest of this unit."
      },
      goals: [
        "Set up a null and an alternative hypothesis before looking at the results",
        "Find a p-value by shuffling (a permutation test), in a spreadsheet and in R",
        "Say exactly what a p-value measures, and what it doesn’t"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 9, Sections 9.1 “Null and Alternative Hypotheses” and 9.4 “Rare Events, the Sample, Decision and Conclusion”"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.3 “Hypothesis testing for a proportion”, for the general framework (its example is a proportion, not a difference in means)"
        }
      ],
      learn: [
        {
          h: "The question a test asks",
          body: [
            {
              lead: "A hypothesis test asks one narrow question: would these data be surprising if nothing interesting were going on?"
            },
            "**Time for this lesson:** about 20 minutes of reading and about 85 minutes of practice. Everything **works on a phone**.",
            "Amara’s team writes a new onboarding guide for a booking system. Does it help? 24 volunteers are randomly assigned, 12 to the old guide and 12 to the new one. Each is timed doing the same task (invented data):",
            {
              ex: "Old guide: 18 22 15 25 20 17 24 19 28 16 21 23\n           mean 20.67 min, SD 3.92\nNew guide: 17 14 19 15 18 22 13 16 19 21 15 17\n           mean 17.17 min, SD 2.76\n\nDifference in means (old − new): 3.50 minutes",
              label: "Worked example (invented data)",
              mono: true
            },
            "The new group was faster on average. But even with two identical guides, two random groups of 12 would differ a little. Is a gap of 3.5 minutes bigger than that chance wobble? A test answers with three steps:",
            {
              list: [
                "**Hypotheses.** The [[null-hypothesis|null hypothesis]], written H₀ (“H-zero”), is the “nothing going on” claim: here, the guide makes no difference to task time. The [[alternative-hypothesis|alternative hypothesis]], H₁, is what you would conclude instead: the guide does make a difference.",
                "**A [[test-statistic|test statistic]]:** one number that measures how far the data are from what H₀ predicts. Here it is the difference in means, 3.5 minutes. H₀ predicts a difference near 0.",
                "**A yardstick:** how big the test statistic tends to be *if H₀ were true*. This lesson builds that yardstick by shuffling."
              ]
            },
            "Unit 6, Lesson 10 gave a first taste of this with a seed packet: if 90% of seeds really sprout, 14 or fewer out of 20 would happen only about 1 time in 90.",
            {
              h: "Your turn 1 · works on a phone · about 10 minutes"
            },
            "Clear the practice sheet (tap **Clear the sheet** twice) and tap **+ Row** 12 times, so the sheet has 24 rows. Type the old-guide times in A1 to A12 (18, 22, 15, 25, 20, 17, 24, 19, 28, 16, 21, 23) and the new-guide times in A13 to A24 (17, 14, 19, 15, 18, 22, 13, 16, 19, 21, 15, 17). Then type these in D1, D2 and D3:",
            {
              lab: "practice",
              t: "Your turn 1: the guide times (Formula Lab practice sheet). Keep this sheet for this lesson and the next"
            },
            {
              ex: "D1:  =AVERAGE(A1:A12)\nD2:  =AVERAGE(A13:A24)\nD3:  =D1-D2",
              label: "Type these",
              mono: true
            },
            {
              ex: "D1:  20.66666…\nD2:  17.16666…\nD3:  3.5",
              label: "Expected result",
              mono: true
            }
          ]
        },
        {
          h: "A test by shuffling",
          body: [
            "If H₀ is true, the guide made no difference: each person would have taken the same time with either guide. Then the labels “old” and “new” are arbitrary. Any other random split of the same 24 times was just as likely.",
            "So we can build the yardstick by **shuffling the labels**: deal the 24 times into two new random groups of 12, find the difference in means, and repeat many times. The shuffled differences show what chance alone produces. Then we see where the real 3.5 falls among them.",
            {
              h: "Your turn 2 · works on a phone · about 15 minutes"
            },
            "Shuffle in your guide sheet. Type these three formulas, then copy B1 and C1 down: tap B1, type `23` in the **rows** box and tap **Copy down ↓**; then do the same for C1.",
            {
              ex: "B1:  =RAND()\nC1:  =IF(COUNTIF($B$1:$B$24,\"<\"&B1)<12,\"X\",\"Y\")\nD5:  =AVERAGEIF(C1:C24,\"X\",A1:A24)-AVERAGEIF(C1:C24,\"Y\",A1:A24)",
              label: "Type these",
              mono: true
            },
            {
              list: [
                "`RAND()` gives each time a random number between 0 and 1, like a ticket drawn from a hat.",
                "`COUNTIF($B$1:$B$24,\"<\"&B1)` counts how many tickets are smaller than this row’s ticket. The 12 smallest tickets go to group X, the other 12 to group Y. (`&` joins “<” to the number in B1.)",
                "`AVERAGEIF` averages the times in each new group, so D5 is the difference for this shuffle.",
                "The `$` signs keep B1:B24 fixed when you copy down. The `\"`, `<`, `&` and `$` keys are in the key row under the sheet."
              ]
            },
            "Every time you tap **Enter**, the sheet recalculates and RAND() deals a new shuffle. Tap an empty cell such as F1 and tap **Enter** 10 times. Write down D5 each time.",
            {
              ex: "Most differences fall between about −3 and +3.\nFew, if any, of your 10 are as far out as ±3.5.",
              label: "What to expect",
              mono: true
            },
            "Your 10 shuffles are a small yardstick. The next section uses 10,000."
          ]
        },
        {
          h: "The p-value",
          body: [
            "A computer dealt the 24 times 10,000 times. The histogram shows the 10,000 shuffled differences:",
            {
              fig: "<svg viewBox=\"0 0 340 262\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">10,000 shuffles: differences by chance</text><rect class=\"d-rose\" x=\"54.6\" y=\"189.1\" width=\"11.5\" height=\"0.9\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"66.2\" y=\"187.8\" width=\"11.5\" height=\"2.2\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"77.7\" y=\"185.1\" width=\"11.5\" height=\"4.9\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"89.2\" y=\"177.2\" width=\"11.5\" height=\"12.8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"100.8\" y=\"161.5\" width=\"11.5\" height=\"28.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"112.3\" y=\"140.2\" width=\"11.5\" height=\"49.8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"123.8\" y=\"119.9\" width=\"11.5\" height=\"70.1\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"135.4\" y=\"94.7\" width=\"11.5\" height=\"95.3\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"146.9\" y=\"71.5\" width=\"11.5\" height=\"118.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"158.5\" y=\"56\" width=\"11.5\" height=\"134\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"170\" y=\"54\" width=\"11.5\" height=\"136\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"181.5\" y=\"63.5\" width=\"11.5\" height=\"126.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"193.1\" y=\"78.3\" width=\"11.5\" height=\"111.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"204.6\" y=\"109.3\" width=\"11.5\" height=\"80.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"216.2\" y=\"135.3\" width=\"11.5\" height=\"54.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"227.7\" y=\"152.3\" width=\"11.5\" height=\"37.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"239.2\" y=\"171.4\" width=\"11.5\" height=\"18.6\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"250.8\" y=\"181.2\" width=\"11.5\" height=\"8.8\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"262.3\" y=\"186.9\" width=\"11.5\" height=\"3.1\" stroke-width=\"1\"/><rect class=\"d-rose\" x=\"273.8\" y=\"188.8\" width=\"11.5\" height=\"1.2\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M20 190 L320 190\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M31.5 190 L31.5 194\" stroke-width=\"1\"/><text class=\"s\" x=\"31.5\" y=\"207\" text-anchor=\"middle\">−6</text><path class=\"d-ink\" d=\"M77.7 190 L77.7 194\" stroke-width=\"1\"/><text class=\"s\" x=\"77.7\" y=\"207\" text-anchor=\"middle\">−4</text><path class=\"d-ink\" d=\"M123.8 190 L123.8 194\" stroke-width=\"1\"/><text class=\"s\" x=\"123.8\" y=\"207\" text-anchor=\"middle\">−2</text><path class=\"d-ink\" d=\"M170 190 L170 194\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"207\" text-anchor=\"middle\">0</text><path class=\"d-ink\" d=\"M216.2 190 L216.2 194\" stroke-width=\"1\"/><text class=\"s\" x=\"216.2\" y=\"207\" text-anchor=\"middle\">+2</text><path class=\"d-ink\" d=\"M262.3 190 L262.3 194\" stroke-width=\"1\"/><text class=\"s\" x=\"262.3\" y=\"207\" text-anchor=\"middle\">+4</text><path class=\"d-ink\" d=\"M308.5 190 L308.5 194\" stroke-width=\"1\"/><text class=\"s\" x=\"308.5\" y=\"207\" text-anchor=\"middle\">+6</text><path class=\"d-ink\" d=\"M250.8 48 L250.8 190\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text class=\"s\" x=\"250.8\" y=\"44\" text-anchor=\"middle\">observed +3.5</text><path class=\"d-ink\" d=\"M89.2 48 L89.2 190\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text class=\"s\" x=\"89.2\" y=\"44\" text-anchor=\"middle\">−3.5</text><text class=\"s\" x=\"170\" y=\"232\" text-anchor=\"middle\">difference in mean minutes (old − new)</text><text class=\"s\" x=\"170\" y=\"252\" text-anchor=\"middle\">shaded: as far out as ±3.5 or further (2.1%)</text></svg>",
              alt: "A histogram of 10,000 differences in mean task time from randomly reshuffled groups, centered on zero and roughly bell-shaped, mostly between minus 3 and plus 3 minutes. Dashed lines mark the observed difference of plus 3.5 and its mirror at minus 3.5. Only thin shaded slivers lie beyond them.",
              cap: "Differences produced by chance alone (10,000 random shuffles, computed in Python). About 2% were 3.5 minutes or more in either direction."
            },
            "Shuffled differences pile up around 0, mostly between −3 and +3. Only thin slivers lie as far out as the real 3.5, on either side. That share is the [[p-value]]:",
            {
              key: "A p-value is the share of results at least as extreme as yours that chance alone would give, if the null hypothesis were true. Small p: your result would be surprising if nothing were going on."
            },
            "Read that carefully. A p-value is calculated by **assuming** H₀ is true. So it can’t be the chance that H₀ is true, and it is not the chance that the result is a fluke. The glossary pop-up for p-value says the same.",
            "In R, a shuffle is one line: `sample(times)` puts the 24 times in a random order. The first 12 then form one group and the last 12 the other:",
            {
              code: "old <- c(18, 22, 15, 25, 20, 17, 24, 19, 28, 16, 21, 23)\nnew <- c(17, 14, 19, 15, 18, 22, 13, 16, 19, 21, 15, 17)\ntimes <- c(old, new)\nset.seed(5)\ndiffs <- replicate(10000, {\n  s <- sample(times)\n  mean(s[1:12]) - mean(s[13:24])\n})\nmean(abs(diffs) >= 3.5)\nhist(diffs)",
              lang: "r",
              label: "10,000 shuffles in R"
            },
            {
              list: [
                "`c(old, new)` joins the two groups into one list of 24 times.",
                "`s[1:12]` is the first 12 values of the shuffle and `s[13:24]` the last 12 (Unit 6, Lesson 3 used `flips[1:10]` the same way).",
                "The curly brackets `{ }` hold two lines that `replicate()` runs together, 10,000 times. It keeps the last line: the difference.",
                "`abs(diffs) >= 3.5` asks, for each shuffle, “at least 3.5 away from 0, in either direction?” `mean(…)` gives the share that are TRUE."
              ]
            },
            {
              h: "Your turn 3 · works on a phone · about 10 minutes"
            },
            "In the R scratchpad, delete what is there, type the ten lines and press **▶ Run**.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              ex: "[1] 0.0238\n(and a histogram centered on 0)",
              label: "Expected output",
              mono: true
            },
            "238 of the 10,000 shuffles gave a gap of 3.5 minutes or more: **p ≈ 0.024**. If the guide made no difference, a gap this big would turn up only about 2% of the time, just from how people happened to be split. (Checking all 2,704,156 possible splits gives exactly 0.0225. A simulated p-value wobbles a little around the exact one: the figure’s 10,000 shuffles gave 0.021, and yours gave 0.024.)"
          ]
        },
        {
          h: "Reading and reporting a test",
          body: [
            "This is a [[permutation-test|permutation test]] (also called a randomization test). It needs no formula and no normal curve. It needs only one assumption: under H₀, the labels could have been shuffled. Random assignment makes that assumption fair.",
            "Before a study, researchers pick a cut-off called the [[significance-level|significance level]], written α (“alpha”), usually 0.05. A p-value below α is called **statistically significant**: the data fit poorly with H₀. Here p ≈ 0.024 is below 0.05.",
            {
              ol: [
                "Write down H₀, H₁ and α *before* you look at the results.",
                "Choose a test statistic.",
                "Find how it would vary if H₀ were true (by shuffling, or with a formula from Lesson 6).",
                "Work out the p-value.",
                "Report the size of the effect, its confidence interval and the p-value, in words a reader can use."
              ]
            },
            {
              tip: "Choosing the hypotheses, the test and α after seeing the results lets the data steer the test, and the p-value stops meaning what it claims."
            },
            {
              warn: "“Significant” is a technical word here. It means “unlikely under H₀”, not “large” or “important”. A tiny difference can be significant in a huge study, and a large one can miss significance in a small study."
            },
            {
              h: "Your turn 4 · works on a phone · about 5 minutes"
            },
            "In the R scratchpad, add one line at the end and run again: `mean(abs(diffs) >= 2)`. This asks how often chance alone gives a gap of 2 minutes or more. Before you run it, guess: bigger or smaller than 0.024? Write your guess down.",
            {
              ex: "[1] 0.0238\n[1] 0.2205",
              label: "Expected last two lines",
              mono: true
            },
            "A gap of 2 minutes happens in about 22% of shuffles: an ordinary result under H₀. The smaller the gap you ask about, the bigger the p-value. Only a large gap, compared with the chance wobble, gives a small p-value. Research Skills Unit 3 returns to the pitfalls of p-values in published papers ({{statistical-significance-basics}})."
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l3-x2",
          type: "mcq",
          q: "Amara’s shuffling test gives p ≈ 0.021. Which sentence states correctly what that means?",
          options: [
            {
              t: "Chance alone would give a gap this big about 2% of the time",
              ok: true,
              why: "If the guide made no difference, a gap of 3.5 minutes or more (either way) would arise from random splitting about 2% of the time. That is exactly what the shuffles measured: how often chance alone, with no guide effect, produces a gap this large."
            },
            {
              t: "There is a 2.1% chance that the new guide doesn’t really work at all",
              why: "The p-value is calculated by assuming the guide doesn’t work; it can’t also be the probability of that assumption."
            },
            {
              t: "The new guide saves 2.1% of the time",
              why: "The p-value says nothing about the size of the effect. The saving is 3.5 minutes (about 17% of 20.7)."
            },
            {
              t: "97.9% of people will be faster with the new guide",
              why: "p-values aren’t about individuals. Several people using the new guide were slower than some using the old one."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l3-x8",
          type: "number",
          q: "A permutation test uses 2,000 shuffles. 130 of them give a difference at least as large as the observed one, in either direction. What is the p-value? (Three decimal places.)",
          answer: 0.065,
          tol: 0.0006,
          unit: "",
          why: "p = 130 ÷ 2,000 = 0.065. If H₀ were true, a gap this big would appear in about 6.5% of random splits. That is above α = 0.05, so the result isn’t statistically significant at that level.",
          wrongs: [
            {
              v: 0.935,
              tol: 0.001,
              why: "That is the share of shuffles with a **smaller** difference (1,870 ÷ 2,000). The p-value counts those at least as extreme."
            },
            {
              v: 0.13,
              tol: 0.001,
              why: "That divides 130 by 1,000. There were 2,000 shuffles."
            },
            {
              v: 6.5,
              tol: 0.01,
              why: "6.5 is the percentage. As a proportion, the p-value is 0.065."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l3-x7",
          type: "explain",
          q: "Twenty-four volunteers were randomly given an old or a new guide, and the new-guide group finished a task 3.5 minutes faster on average. A permutation test gave p ≈ 0.021. Explain how the test works and what that p-value means.",
          model: "The null hypothesis says the guide makes no difference, so each person’s time didn’t depend on which guide they got and the “old” and “new” labels are arbitrary. Shuffling the 24 times into two random groups of 12, thousands of times, shows how big a gap chance alone produces. Only about 2.1% of shuffles gave a difference of 3.5 minutes or more in either direction. So p ≈ 0.021 says a gap this large would be surprising if the guide did nothing. Report the difference and its interval too.",
          points: [
            "States the null hypothesis: the guide makes no difference, so labels are arbitrary",
            "Describes shuffling the labels to build the null distribution",
            "Defines p as the share of shuffles at least as extreme as 3.5 minutes",
            "Says to report the size of the effect and its interval as well"
          ],
          after: 3
        },
        {
          id: "t3u6-l3-x1",
          type: "order",
          q: "Put the steps of a hypothesis test in a sensible order.",
          items: [
            {
              t: "Write down H₀, H₁ and α before looking at the results",
              why: "Fixing the question first stops the data from steering the test."
            },
            {
              t: "Choose a test statistic, such as the difference in means",
              why: "You need one number that measures how far the data are from H₀."
            },
            {
              t: "Find how that statistic would vary if H₀ were true (by shuffling or a formula)",
              why: "That null distribution is the yardstick for “surprising”."
            },
            {
              t: "Work out the p-value: the share of the null distribution at least as extreme as the data",
              why: "The p-value compares the observed statistic with the yardstick."
            },
            {
              t: "Report the effect size, its confidence interval and the p-value",
              why: "Finally, tell the reader how much, how sure and how surprising."
            }
          ],
          after: 3
        }
      ],
      apply: {
        intro: "Shuffle with your hands, then test a question of your own. The second task **works on a phone**; the first needs paper too.",
        tasks: [
          {
            t: "Shuffle by hand (needs 24 small pieces of paper and your phone’s calculator, about 15 minutes)",
            how: [
              "Write the 24 task times on 24 small pieces of paper and mix them well.",
              "Deal them into two piles of 12. Work out each pile’s mean and the difference (your phone’s calculator is fine).",
              "Repeat 3 times. Count how many of your 3 differences are 3.5 minutes or more, in either direction.",
              "You will probably get none. The computer’s 10,000 shuffles gave about 2%: the same idea, with many more repeats."
            ],
            write: "My 3 differences… How many were at least 3.5 either way…"
          },
          {
            t: "Test a small question of your own (works on a phone, about 15 minutes)",
            how: [
              "Collect 8 to 12 numbers in each of two groups: for example the minutes of your phone calls on weekdays and at weekends, or the price of the same items in two shops.",
              "Write H₀ and H₁ in words before you look at the means.",
              "In the R scratchpad, put the groups in `a <- c(…)` and `b <- c(…)`, then use the shuffle code from Your turn 3. Change `old` and `new` to `a` and `b`, the 12s and 24 to your group sizes, and 3.5 to your own difference.",
              "Write one sentence with the difference and the p-value. Were your groups random samples? Say what that means for your conclusion."
            ],
            write: "H₀… H₁… difference… p-value… my sentence…"
          }
        ],
        proof: "Ten spreadsheet shuffles, R’s p ≈ 0.024 for the guides, and a small test of your own with its hypotheses written down first."
      }
    },
    {
      id: "t3u6-l8",
      title: "The two-sample t-test: from t to p",
      minutes: 85,
      hook: {
        q: "A shuffling test needs thousands of shuffles. Before computers, how did statisticians find a p-value for a difference in means?",
        options: [
          "They didn’t: p-values were invented with computers",
          "They divided the difference by its standard error and looked up a curve",
          "They always used 1.96",
          "They compared the two medians"
        ],
        answer: 1,
        reveal: "**They divided the difference by its standard error and looked up a curve.** That ratio is the t statistic, and the curve is the t distribution from Lesson 3. For Amara’s guides, this shortcut gives p = 0.020, almost the same as shuffling. This lesson builds the t-test by hand, in a spreadsheet and in R."
      },
      goals: [
        "Calculate the standard error of a difference in means and the t statistic",
        "Explain a p-value as a tail area of the t curve, and find it with T.DIST.2T",
        "Run a Welch t-test with T.TEST and in R, and build the confidence interval for the difference",
        "Know which test each program runs by default"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 10, Section 10.1 “Two Population Means with Unknown Standard Deviations”",
          note: "OpenStax calls Welch’s test the Aspin-Welch t-test."
        },
        {
          book: "openintro",
          where: "Chapter 7, Section 7.3 “Difference of two means”",
          note: "Without software, OpenIntro uses the smaller of n₁ − 1 and n₂ − 1 as a cautious df; software uses Welch’s formula."
        }
      ],
      learn: [
        {
          h: "A formula instead of shuffling",
          body: [
            {
              lead: "Divide the difference by its standard error. The result says how many standard errors apart the two means are."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 70 minutes of practice. Everything **works on a phone**.",
            "Each group’s mean has its own standard error, s ÷ √n (Lesson 3). For a difference between two independent groups, the squared SEs add up. Then the [[t-test|t statistic]] divides the difference by the SE of the difference:",
            {
              ex: "SE of the difference = √(s₁²/n₁ + s₂²/n₂)\n                     = √(3.92²/12 + 2.76²/12)\n                     = √(1.278 + 0.634) = 1.383\n\nt = (3.50 − 0) ÷ 1.383 = 2.53",
              label: "Worked example: Amara’s guides",
              mono: true
            },
            {
              list: [
                "s₁ and n₁ belong to the old guide; s₂ and n₂ to the new one. s² (“s squared”) is the SD times itself.",
                "The “− 0” is what H₀ predicts for the difference: nothing.",
                "t = 2.53 says the observed gap is about 2.5 standard errors away from 0. Lesson 1 said that within 2 SE is typical, so 2.5 is unusual."
              ]
            },
            {
              h: "Your turn 1 · works on a phone · about 8 minutes"
            },
            "Open your guide sheet from Lesson 5. If it’s gone, clear the practice sheet (tap **Clear the sheet** twice) and tap **+ Row** 12 times, so the sheet has 24 rows. Type the old-guide times in A1 to A12 (18, 22, 15, 25, 20, 17, 24, 19, 28, 16, 21, 23) and the new-guide times in A13 to A24 (17, 14, 19, 15, 18, 22, 13, 16, 19, 21, 15, 17). In two empty cells in column E, type:",
            {
              lab: "practice",
              t: "Your turn 1: SE of the difference and t (Formula Lab practice sheet)"
            },
            {
              ex: "E1:  =SQRT(STDEV.S(A1:A12)^2/12+STDEV.S(A13:A24)^2/12)\nE2:  =(AVERAGE(A1:A12)-AVERAGE(A13:A24))/E1",
              label: "Type these",
              mono: true
            },
            {
              ex: "E1:  1.382612…\nE2:  2.531440…",
              label: "Expected result",
              mono: true
            },
            "`^2` squares a number: the `^` key is on your phone’s symbol keyboard. If you get a different E2, check the brackets: the whole difference must be divided by E1."
          ]
        },
        {
          h: "From t to p: a tail area",
          body: [
            "If H₀ were true, t would vary from study to study along a [[t-distribution|t curve]], centered on 0. The p-value is the share of that curve at least as far from 0 as your t, on both sides: the two shaded tails.",
            {
              fig: "<svg viewBox=\"0 0 340 262\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">t curve with 19.8 degrees of freedom</text><path class=\"d-rose\" d=\"M264.9 190 L264.9 182.4 L266.7 183.1 L268.6 183.8 L270.4 184.4 L272.3 184.9 L274.1 185.4 L275.9 185.9 L277.8 186.3 L279.6 186.6 L281.4 187 L283.3 187.3 L285.1 187.6 L286.9 187.8 L288.8 188 L290.6 188.2 L292.5 188.4 L294.3 188.6 L296.1 188.7 L298 188.9 L299.8 189 L301.6 189.1 L303.5 189.2 L305.3 189.3 L307.1 189.3 L309 189.4 L310.8 189.5 L312.7 189.5 L314.5 189.6 L316.3 189.6 L318.2 189.7 L320 189.7 L320 190 Z\" stroke-width=\"1\"/><path class=\"d-rose\" d=\"M20 190 L20 189.7 L21.8 189.7 L23.7 189.6 L25.5 189.6 L27.3 189.5 L29.2 189.5 L31 189.4 L32.9 189.3 L34.7 189.3 L36.5 189.2 L38.4 189.1 L40.2 189 L42 188.9 L43.9 188.7 L45.7 188.6 L47.5 188.4 L49.4 188.2 L51.2 188 L53.1 187.8 L54.9 187.6 L56.7 187.3 L58.6 187 L60.4 186.6 L62.2 186.3 L64.1 185.9 L65.9 185.4 L67.7 184.9 L69.6 184.4 L71.4 183.8 L73.3 183.1 L75.1 182.4 L75.1 190 Z\" stroke-width=\"1\"/><path class=\"d-ink\" fill=\"none\" d=\"M20 189.7 L21.9 189.7 L23.8 189.6 L25.6 189.6 L27.5 189.5 L29.4 189.5 L31.2 189.4 L33.1 189.3 L35 189.3 L36.9 189.2 L38.8 189.1 L40.6 189 L42.5 188.8 L44.4 188.7 L46.3 188.5 L48.1 188.4 L50 188.2 L51.9 187.9 L53.8 187.7 L55.6 187.4 L57.5 187.2 L59.4 186.8 L61.2 186.5 L63.1 186.1 L65 185.6 L66.9 185.2 L68.8 184.6 L70.6 184 L72.5 183.4 L74.4 182.7 L76.2 181.9 L78.1 181.1 L80 180.2 L81.9 179.2 L83.8 178.1 L85.6 176.9 L87.5 175.6 L89.4 174.2 L91.2 172.7 L93.1 171.1 L95 169.3 L96.9 167.5 L98.8 165.5 L100.6 163.3 L102.5 161 L104.4 158.6 L106.2 156.1 L108.1 153.3 L110 150.5 L111.9 147.5 L113.8 144.3 L115.6 141 L117.5 137.5 L119.4 134 L121.2 130.3 L123.1 126.5 L125 122.5 L126.9 118.5 L128.8 114.5 L130.6 110.3 L132.5 106.1 L134.4 101.9 L136.2 97.7 L138.1 93.6 L140 89.4 L141.9 85.4 L143.8 81.4 L145.6 77.6 L147.5 73.9 L149.4 70.4 L151.2 67.1 L153.1 64.1 L155 61.2 L156.9 58.7 L158.8 56.5 L160.6 54.5 L162.5 52.9 L164.4 51.6 L166.2 50.7 L168.1 50.2 L170 50 L171.9 50.2 L173.8 50.7 L175.6 51.6 L177.5 52.9 L179.4 54.5 L181.2 56.5 L183.1 58.7 L185 61.2 L186.9 64.1 L188.8 67.1 L190.6 70.4 L192.5 73.9 L194.4 77.6 L196.2 81.4 L198.1 85.4 L200 89.4 L201.9 93.6 L203.8 97.7 L205.6 101.9 L207.5 106.1 L209.4 110.3 L211.2 114.5 L213.1 118.5 L215 122.5 L216.9 126.5 L218.8 130.3 L220.6 134 L222.5 137.5 L224.4 141 L226.2 144.3 L228.1 147.5 L230 150.5 L231.9 153.3 L233.8 156.1 L235.6 158.6 L237.5 161 L239.4 163.3 L241.2 165.5 L243.1 167.5 L245 169.3 L246.9 171.1 L248.8 172.7 L250.6 174.2 L252.5 175.6 L254.4 176.9 L256.2 178.1 L258.1 179.2 L260 180.2 L261.9 181.1 L263.8 181.9 L265.6 182.7 L267.5 183.4 L269.4 184 L271.2 184.6 L273.1 185.2 L275 185.6 L276.9 186.1 L278.8 186.5 L280.6 186.8 L282.5 187.2 L284.4 187.4 L286.2 187.7 L288.1 187.9 L290 188.2 L291.9 188.4 L293.8 188.5 L295.6 188.7 L297.5 188.8 L299.4 189 L301.2 189.1 L303.1 189.2 L305 189.3 L306.9 189.3 L308.8 189.4 L310.6 189.5 L312.5 189.5 L314.4 189.6 L316.2 189.6 L318.1 189.7 L320 189.7\" stroke-width=\"2.5\"/><path class=\"d-ink\" d=\"M20 190 L320 190\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M20 190 L20 194\" stroke-width=\"1\"/><text class=\"s\" x=\"20\" y=\"207\" text-anchor=\"middle\">−4</text><path class=\"d-ink\" d=\"M95 190 L95 194\" stroke-width=\"1\"/><text class=\"s\" x=\"95\" y=\"207\" text-anchor=\"middle\">−2</text><path class=\"d-ink\" d=\"M170 190 L170 194\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"207\" text-anchor=\"middle\">0</text><path class=\"d-ink\" d=\"M245 190 L245 194\" stroke-width=\"1\"/><text class=\"s\" x=\"245\" y=\"207\" text-anchor=\"middle\">2</text><path class=\"d-ink\" d=\"M320 190 L320 194\" stroke-width=\"1\"/><text class=\"s\" x=\"320\" y=\"207\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M264.9 52 L264.9 190\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text class=\"s\" x=\"264.9\" y=\"46\" text-anchor=\"middle\">t = +2.53</text><path class=\"d-ink\" d=\"M75.1 52 L75.1 190\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text class=\"s\" x=\"75.1\" y=\"46\" text-anchor=\"middle\">−2.53</text><text class=\"s\" x=\"293.8\" y=\"166\" text-anchor=\"middle\">1%</text><text class=\"s\" x=\"46.3\" y=\"166\" text-anchor=\"middle\">1%</text><text class=\"s\" x=\"170\" y=\"232\" text-anchor=\"middle\">t values if the guide made no difference</text><text class=\"s\" x=\"170\" y=\"252\" text-anchor=\"middle\">shaded: both tails together = p = 0.020</text></svg>",
              alt: "A bell-shaped t curve centered on 0, from −4 to 4. Dashed lines mark t = +2.53 and −2.53. The thin areas beyond them in both tails are shaded, each labeled 1%, together p = 0.020.",
              cap: "The p-value of a two-sided t-test is the area in both tails beyond ±t. Here each tail holds about 1%."
            },
            "Software looks the area up. `=T.DIST.2T(t, df)` gives the two-tailed area: “2T” means two tails. Which t curve? For two groups with different SDs, a formula by Welch gives df = 19.76 here (not a whole number). Software works it out for you.",
            {
              tip: "A rough rule: with more than about 20 df, a t further than 2 from 0 gives p below 0.05, and a t of 1 or less gives a large p (above 0.3)."
            },
            {
              h: "Your turn 2 · works on a phone · about 6 minutes"
            },
            "In E3 type `=T.DIST.2T(E2,19.76)`. Then, to see how the tail area changes, type `=T.DIST.2T(1,19.76)` in E4 and `=T.DIST.2T(3,19.76)` in E5.",
            {
              ex: "E3:  0.019965…\nE4:  0.329399…\nE5:  0.007141…",
              label: "Expected result",
              mono: true
            },
            "t = 2.53 gives p = 0.020, close to the 0.024 from shuffling: two routes, almost the same answer. The formula is a shortcut for the simulation when its conditions hold. t = 1 leaves a third of the curve in the tails; t = 3 leaves less than 1%. (T.DIST.2T needs a positive t: for a negative t, use `ABS(…)` to drop the minus sign.)"
          ]
        },
        {
          h: "Welch, pooled, and the interval for the difference",
          body: [
            "This version is the [[welch-t-test|Welch t-test]]. It allows the two groups to have different SDs. The older **Student** (pooled) version assumes equal SDs and uses df = n₁ + n₂ − 2 = 22; here it gives p = 0.019. Many statisticians now recommend Welch as the default (for example Delacre, Lakens and Leys, 2017), because it does well whether or not the SDs are equal.",
            "In a spreadsheet, `=T.TEST(range1, range2, tails, type)` gives the p-value directly. Use tails = 2 for a two-sided test. Type 3 is Welch; type 2 is pooled. (Apple Numbers calls it `TTEST`.)",
            "The confidence interval for the difference uses the same SE, with t* for 19.76 df:",
            {
              ex: "t* = T.INV.2T(0.05, 19.76) = 2.088\nMargin = 2.088 × 1.383 = 2.89\n95% CI = 3.50 ± 2.89 = 0.61 to 6.39 minutes",
              label: "Worked example",
              mono: true
            },
            {
              h: "Your turn 3 · works on a phone · about 8 minutes"
            },
            "In your guide sheet, type these in E6 to E8. (E6 uses the SE in E1; the shuffling columns B and C don’t matter here.)",
            {
              ex: "E6:  =T.INV.2T(0.05,19.76)*E1\nE7:  =T.TEST(A1:A12,A13:A24,2,3)\nE8:  =T.TEST(A1:A12,A13:A24,2,2)",
              label: "Type these",
              mono: true
            },
            {
              ex: "E6:  2.886325…   (the margin)\nE7:  0.019966…   (Welch)\nE8:  0.019012…   (pooled)",
              label: "Expected result",
              mono: true
            },
            "Then work out 3.5 − E6 and 3.5 + E6 yourself: 0.61 and 6.39, the interval in the worked example.",
            {
              warn: "Software defaults differ. R’s `t.test()` runs Welch unless you add `var.equal = TRUE`. Python’s `scipy.stats.ttest_ind` runs the pooled version unless you add `equal_var=False`. Spreadsheets make you choose a type. Always say which test you ran."
            }
          ]
        },
        {
          h: "The t-test in R, and a good report",
          body: [
            "In R, `t.test(old, new)` runs Welch’s test on two groups and prints a full report. Read it line by line:",
            {
              code: "old <- c(18, 22, 15, 25, 20, 17, 24, 19, 28, 16, 21, 23)\nnew <- c(17, 14, 19, 15, 18, 22, 13, 16, 19, 21, 15, 17)\nt.test(old, new)",
              lang: "r",
              label: "Welch’s t-test in R"
            },
            {
              ex: "\tWelch Two Sample t-test\n\ndata:  old and new\nt = 2.5314, df = 19.758, p-value = 0.01997\nalternative hypothesis: true difference in means is not equal to 0\n95 percent confidence interval:\n 0.6136557 6.3863443\nsample estimates:\nmean of x mean of y \n 20.66667  17.16667 ",
              label: "Output",
              mono: true
            },
            {
              list: [
                "`t = 2.5314, df = 19.758, p-value = 0.01997`: the numbers from your sheet.",
                "`alternative hypothesis`: H₁, a difference in either direction (two-sided; Lesson 7 explains one-sided tests).",
                "`95 percent confidence interval`: 0.61 to 6.39 minutes, for old minus new.",
                "`sample estimates`: the two group means."
              ]
            },
            {
              h: "Your turn 4 · works on a phone · about 6 minutes"
            },
            "In the R scratchpad, delete what is there, type the three lines and run them. Check that your output matches. Then add `var.equal = TRUE` inside the brackets, `t.test(old, new, var.equal = TRUE)`, and run again: the title changes to “Two Sample t-test” (pooled), df becomes 22 and p becomes 0.01901.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            "A good report gives the size, the interval and the test: “The new guide cut the average task time by 3.5 minutes (95% CI 0.6 to 6.4 minutes; Welch t = 2.53, df = 19.8, p = 0.020).” That tells the reader how much, how sure, and how surprising under H₀."
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l3-x3",
          type: "number",
          q: "Two independent groups of 16 people: group A has mean 45 and SD 8; group B has mean 40 and SD 6. What is the Welch t statistic for the difference A − B?",
          answer: 2,
          tol: 0.01,
          unit: "",
          why: "SE = √(8²/16 + 6²/16) = √(4 + 2.25) = √6.25 = 2.5. t = (45 − 40) ÷ 2.5 = 2.0.",
          wrongs: [
            {
              v: 5.35,
              tol: 0.05,
              why: "That forgets to square the SDs (√(8/16 + 6/16) ≈ 0.935). The formula uses variances: s²/n."
            },
            {
              v: 0.5,
              tol: 0.01,
              why: "That divides by √(8² + 6²) = 10 and ignores the sample sizes. Each variance must be divided by its n."
            },
            {
              v: 2.83,
              tol: 0.01,
              why: "That divides each variance by all 32 people (√(64/32 + 36/32) ≈ 1.77). Each group’s variance is divided by its own size, 16."
            }
          ],
          hint2: "Work out the SE of the difference first: √(s₁²/n₁ + s₂²/n₂).",
          after: 0
        },
        {
          id: "t3u6-l8-x1",
          type: "mcq",
          q: "A Welch t-test comparing two groups gives t = 0.9 with about 40 df. Without software, what can you say about the two-sided p-value?",
          options: [
            {
              t: "It is well above 0.05, because t is less than 1 standard error from 0",
              ok: true,
              why: "A t of about 1 leaves roughly a third of the t curve in the two tails, as T.DIST.2T(1, df) showed. A gap this small is ordinary under H₀."
            },
            {
              t: "It is below 0.05, because t is positive",
              why: "The sign only says which group had the bigger mean. What matters is how far t is from 0: about 2 or more for p below 0.05."
            },
            {
              t: "It is exactly 0.9",
              why: "t and p are different numbers. p is the tail area beyond ±0.9 under the t curve, about 0.37."
            },
            {
              t: "Nothing: you need the raw data",
              why: "t and df are enough to find p: it is the tail area of the t curve. And the rough rule says t near 1 gives a large p."
            }
          ],
          after: 1
        },
        {
          id: "t3u6-l8-x2",
          type: "number",
          q: "Two independent groups differ in mean by 5.0 points, with a standard error of the difference of 2.5. Using t* = 2.04, what is the **upper** end of the 95% confidence interval for the difference? (One decimal place.)",
          answer: 10.1,
          tol: 0.06,
          unit: "points",
          why: "Margin = t* × SE = 2.04 × 2.5 = 5.1. Upper end = 5.0 + 5.1 = 10.1. (The lower end is −0.1, so the interval includes 0, and the two-sided p is a little above 0.05.)",
          wrongs: [
            {
              v: -0.1,
              tol: 0.06,
              why: "That is the lower end (5.0 − 5.1). The question asks for the upper end."
            },
            {
              v: 7.5,
              tol: 0.06,
              why: "That adds one SE (2.5) and forgets t*. The margin is t* × SE."
            },
            {
              v: 7.04,
              tol: 0.06,
              why: "That adds t* (2.04) without multiplying it by the SE."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l8-x3",
          type: "sort",
          q: "Which version of the two-sample t-test does each command run?",
          buckets: [
            "Welch (unequal SDs allowed)",
            "Pooled (Student, equal SDs)"
          ],
          items: [
            {
              t: "`t.test(a, b)` in R",
              b: 0,
              why: "R’s default is Welch."
            },
            {
              t: "`=T.TEST(A1:A12,B1:B12,2,3)`",
              b: 0,
              why: "Type 3 is Welch’s unequal-variance test."
            },
            {
              t: "`=T.TEST(A1:A12,B1:B12,2,2)`",
              b: 1,
              why: "Type 2 is the pooled, equal-variance test."
            },
            {
              t: "`scipy.stats.ttest_ind(a, b)` in Python",
              b: 1,
              why: "SciPy’s default is pooled, unless you add equal_var=False."
            },
            {
              t: "`t.test(a, b, var.equal = TRUE)` in R",
              b: 1,
              why: "var.equal = TRUE switches R to the pooled test."
            },
            {
              t: "`scipy.stats.ttest_ind(a, b, equal_var=False)`",
              b: 0,
              why: "equal_var=False switches SciPy to Welch."
            }
          ],
          after: 2
        }
      ],
      apply: {
        intro: "Run a full two-sample test on data of your own. Both tasks **work on a phone**.",
        tasks: [
          {
            t: "Shuffle and t-test on the same data (works on a phone, about 20 minutes)",
            how: [
              "Use the two groups you collected in Lesson 5’s Apply task, or these invented ones: bus journeys on route A (22, 25, 19, 30, 27, 24, 26, 23) and route B (28, 31, 26, 33, 29, 35, 30, 27) in minutes.",
              "In the R scratchpad, run `t.test(a, b)` and your shuffle code from Lesson 5 on the same two groups.",
              "Compare the two p-values. For the bus data, both are well below 0.05 (the t-test gives t = −3.37, p = 0.005)."
            ],
            write: "t… df… p from the t-test… p from shuffling… the 95% interval…"
          },
          {
            t: "Write a report sentence (works on a phone, about 10 minutes)",
            how: [
              "Write one sentence in the style of the lesson: the size of the difference, its 95% interval, and the test with t, df and p.",
              "Add one sentence about the design: were the groups randomly assigned or randomly sampled? If not, what else could explain the difference?"
            ],
            write: "My report sentence… my design sentence…"
          }
        ],
        proof: "A sheet with SE 1.383, t = 2.53, p = 0.020 (Welch) and 0.019 (pooled) for the guides; R’s matching output; and a report sentence for two groups of your own."
      }
    },
    {
      id: "t3u6-l9",
      title: "One-sample and paired t-tests, and one side or two",
      minutes: 95,
      hook: {
        q: "Eight people take a typing test before and after a week of practice. Seven of them got faster, by a few words per minute each. But people differ from each other by more than 20 words per minute. Which comparison shows the improvement best?",
        options: [
          "Compare the average before with the average after, as two separate groups",
          "Look at each person’s change, after minus before",
          "Compare the fastest person before with the fastest after",
          "Nothing: 8 people are too few"
        ],
        answer: 1,
        reveal: "**Each person’s change.** Pairing each person with themselves removes the big differences between people. For these data, a paired t-test gives p = 0.003, while treating them as two separate groups gives p = 0.53. This lesson covers tests on one mean and on pairs, and when a test may look in only one direction."
      },
      goals: [
        "Run a one-sample t-test and connect it to a confidence interval",
        "Run a paired t-test on before-and-after data, and explain why pairing matters",
        "Choose between one-sided and two-sided tests, and explain why the choice must come first",
        "Check a t-test’s conditions and report the result well"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 10, Section 10.4 “Matched or Paired Samples”"
        },
        {
          book: "openintro",
          where: "Chapter 7, Sections 7.1 “One-sample means with the t-distribution” and 7.2 “Paired data”"
        }
      ],
      learn: [
        {
          h: "One mean against a fixed value",
          body: [
            {
              lead: "A one-sample t-test compares one mean with a fixed value, such as the weight printed on a label."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 80 minutes of practice. Everything **works on a phone**.",
            "Lucía’s loaves (Lesson 3) should average 500 g. H₀: the batch’s true mean is 500 g. H₁: it isn’t. The t statistic has the same shape as before: (estimate − what H₀ says) ÷ standard error.",
            {
              ex: "t = (495.5 − 500) ÷ 1.703 = −2.64, df = 11, p = 0.023\n\nCompare Lesson 4: the 95% CI (491.8 to 499.2) excludes 500,\nbut the 99% CI (490.2 to 500.8) includes it.\nSo p must lie between 0.01 and 0.05. It does: 0.023.",
              label: "Worked example",
              mono: true
            },
            {
              key: "A two-sided test at α = 0.05 rejects H₀ exactly when the matching 95% confidence interval leaves out the H₀ value. The interval tells you more, because it also shows the size."
            },
            {
              h: "Your turn 1 · works on a phone · about 8 minutes"
            },
            "Clear the practice sheet and type the 12 loaf weights in A1 to A12 again: 497, 489, 502, 494, 486, 499, 505, 492, 496, 488, 501, 497. Then type:",
            {
              lab: "practice",
              t: "Your turn 1: a one-sample t-test (Formula Lab practice sheet)"
            },
            {
              ex: "B1:  =(AVERAGE(A1:A12)-500)/(STDEV.S(A1:A12)/SQRT(12))\nB2:  =T.DIST.2T(ABS(B1),11)",
              label: "Type these",
              mono: true
            },
            {
              ex: "B1:  -2.641800…\nB2:  0.022919…",
              label: "Expected result",
              mono: true
            },
            "`ABS(B1)` drops the minus sign, because T.DIST.2T needs a positive t. In Numbers use `=TDIST(ABS(B1),11,2)`. In R the whole test is `t.test(loaves, mu = 500)`, where `mu` is the H₀ value."
          ]
        },
        {
          h: "Paired data: the same people twice",
          body: [
            "A [[paired-t-test|paired t-test]] is for two measurements on the same people or things: before and after, left and right, twin and twin. Sione times 8 people’s typing speed before and after a week of practice (invented):",
            {
              fig: "<svg viewBox=\"0 0 340 280\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Typing speed of 8 people</text><path class=\"d-soft\" d=\"M70 200 L270 200\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"62\" y=\"204\" text-anchor=\"end\">40</text><path class=\"d-soft\" d=\"M70 140 L270 140\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"62\" y=\"144\" text-anchor=\"end\">50</text><path class=\"d-soft\" d=\"M70 80 L270 80\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"62\" y=\"84\" text-anchor=\"end\">60</text><path class=\"d-ink\" d=\"M100 40 L100 236\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M240 40 L240 236\" stroke-width=\"1.5\"/><path class=\"d-lup\" d=\"M100 212 L240 194\" stroke-width=\"2.5\"/><circle class=\"d-lup\" cx=\"100\" cy=\"212\" r=\"4\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"240\" cy=\"194\" r=\"4\" stroke-width=\"1.5\"/><path class=\"d-lup\" d=\"M100 170 L240 158\" stroke-width=\"2.5\"/><circle class=\"d-lup\" cx=\"100\" cy=\"170\" r=\"4\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"240\" cy=\"158\" r=\"4\" stroke-width=\"1.5\"/><path class=\"d-lup\" d=\"M100 128 L240 110\" stroke-width=\"2.5\"/><circle class=\"d-lup\" cx=\"100\" cy=\"128\" r=\"4\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"240\" cy=\"110\" r=\"4\" stroke-width=\"1.5\"/><path class=\"d-rose\" d=\"M100 194 L240 200\" stroke-width=\"2.5\"/><circle class=\"d-rose\" cx=\"100\" cy=\"194\" r=\"4\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"240\" cy=\"200\" r=\"4\" stroke-width=\"1.5\"/><path class=\"d-lup\" d=\"M100 80 L240 56\" stroke-width=\"2.5\"/><circle class=\"d-lup\" cx=\"100\" cy=\"80\" r=\"4\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"240\" cy=\"56\" r=\"4\" stroke-width=\"1.5\"/><path class=\"d-lup\" d=\"M100 158 L240 140\" stroke-width=\"2.5\"/><circle class=\"d-lup\" cx=\"100\" cy=\"158\" r=\"4\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"240\" cy=\"140\" r=\"4\" stroke-width=\"1.5\"/><path class=\"d-lup\" d=\"M100 110 L240 98\" stroke-width=\"2.5\"/><circle class=\"d-lup\" cx=\"100\" cy=\"110\" r=\"4\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"240\" cy=\"98\" r=\"4\" stroke-width=\"1.5\"/><path class=\"d-lup\" d=\"M100 182 L240 158\" stroke-width=\"2.5\"/><circle class=\"d-lup\" cx=\"100\" cy=\"182\" r=\"4\" stroke-width=\"1.5\"/><circle class=\"d-lup\" cx=\"240\" cy=\"158\" r=\"4\" stroke-width=\"1.5\"/><text x=\"100\" y=\"256\" text-anchor=\"middle\">Before</text><text x=\"240\" y=\"256\" text-anchor=\"middle\">After</text><text class=\"s\" x=\"8\" y=\"34\">words per minute</text><text class=\"s\" x=\"170\" y=\"274\" text-anchor=\"middle\">7 lines rise; 1 falls (41 to 40)</text></svg>",
              alt: "Two vertical axes, Before and After, from 35 to 65 words per minute. Eight lines join each person’s before and after speeds. Seven lines rise slightly; one falls from 41 to 40. The lines start at very different heights, from 38 to 60.",
              cap: "Each line is one person. People differ a lot from each other, but each person changes by only a few words per minute, almost always upward."
            },
            {
              ex: "Before: 38 45 52 41 60 47 55 43\nAfter:  41 47 55 40 64 50 57 47\nChange:  3  2  3 −1  4  3  2  4   mean 2.5, SD 1.60\n\nPaired:  t = 2.5 ÷ (1.60 ÷ √8) = 4.41, df = 7, p = 0.003\n         95% CI for the mean change: 1.2 to 3.8 words per minute\nWrongly treated as two independent groups: p = 0.53",
              label: "Worked example (invented data)",
              mono: true
            },
            "Why such a big difference? People differ from each other by more than 20 words per minute (38 to 60 before), but each person changed by only a few. Pairing removes the person-to-person differences and tests the changes directly: it is a one-sample t-test on the changes, with H₀ “the mean change is 0”. Ignoring the pairing buries a clear improvement in noise.",
            {
              h: "Your turn 2 · works on a phone · about 12 minutes"
            },
            "Clear the practice sheet. Type the before scores in A1 to A8 and the after scores in B1 to B8. In C1 type `=B1-A1`, then tap C1, type `7` in the **rows** box and tap **Copy down ↓**. Then type in E1 to E5:",
            {
              ex: "E1:  =AVERAGE(C1:C8)\nE2:  =STDEV.S(C1:C8)\nE3:  =E1/(E2/SQRT(8))\nE4:  =T.TEST(A1:A8,B1:B8,2,1)\nE5:  =T.TEST(A1:A8,B1:B8,2,3)",
              label: "Type these",
              mono: true
            },
            {
              ex: "C1 to C8:  3, 2, 3, -1, 4, 3, 2, 4\nE1:  2.5\nE2:  1.603567…\nE3:  4.409585…\nE4:  0.003120…   (type 1: paired)\nE5:  0.534061…   (type 3: two separate groups)",
              label: "Expected result",
              mono: true
            },
            "Same numbers, two very different p-values. Only the paired one fits how the data were collected."
          ]
        },
        {
          h: "Which t-test?",
          body: [
            {
              table: [
                [
                  "Design",
                  "Test",
                  "Spreadsheet",
                  "R"
                ],
                [
                  "One group vs a fixed value",
                  "One-sample t-test",
                  "Compute t; use T.DIST.2T",
                  "`t.test(x, mu = 500)`"
                ],
                [
                  "Same people measured twice",
                  "Paired t-test",
                  "T.TEST type 1",
                  "`t.test(after, before, paired = TRUE)`"
                ],
                [
                  "Two separate groups",
                  "Welch t-test (default)",
                  "T.TEST type 3",
                  "`t.test(a, b)`"
                ],
                [
                  "Two separate groups, SDs known to be equal",
                  "Student (pooled) t-test",
                  "T.TEST type 2",
                  "`t.test(a, b, var.equal = TRUE)`"
                ]
              ]
            },
            "`$p.value` picks the p-value out of a test result, just as `$conf.int` picked the interval in Lesson 3.",
            {
              h: "Your turn 3 · works on a phone · about 8 minutes"
            },
            "In the R scratchpad, delete what is there, type these lines and press **▶ Run**:",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              code: "before <- c(38, 45, 52, 41, 60, 47, 55, 43)\nafter  <- c(41, 47, 55, 40, 64, 50, 57, 47)\nafter - before\nt.test(after, before, paired = TRUE)$p.value\nt.test(after, before)$p.value",
              lang: "r",
              label: "Type this"
            },
            {
              ex: "[1]  3  2  3 -1  4  3  2  4\n[1] 0.003120383\n[1] 0.5340611",
              label: "Expected output",
              mono: true
            },
            "The same two p-values as your sheet. Remove `$p.value` from the paired line and run again to see the full report: t = 4.4096, df = 7, and the interval 1.16 to 3.84 for the mean change."
          ]
        },
        {
          h: "One side or two?",
          body: [
            "A **two-sided** test asks whether the means differ in either direction. A [[one-sided-test|one-sided test]] asks only about one stated direction (for example, “the new guide is faster”), and its p-value counts only that tail. When the result goes the predicted way, the one-sided p is half the two-sided one: 0.010 instead of 0.020 for the guides. In a spreadsheet, that is tails = 1 in T.TEST.",
            {
              list: [
                "**Decide before seeing the data**, and only if a result in the other direction would be treated the same as “no effect”.",
                "**Switching after the fact is not allowed.** Choosing the side that matches the data doubles the real false-alarm rate: a test labeled 5% becomes a 10% test.",
                "**Two-sided is the usual default** in research, and the one most readers assume."
              ]
            },
            {
              h: "Your turn 4 · works on a phone · about 5 minutes"
            },
            "Work this out with a calculator or the practice sheet. A paired study of 16 people finds a mean change of 3.0 points, with an SD of the changes of 4.0. What is the paired t statistic, and how many degrees of freedom does it have? Is t further than 2 from 0? The answer is on the next card."
          ]
        },
        {
          h: "Conditions and good reporting",
          body: [
            {
              h: "Answer to Your turn 4"
            },
            {
              ex: "SE = 4.0 ÷ √16 = 4.0 ÷ 4 = 1.0\nt  = 3.0 ÷ 1.0 = 3.0, df = 16 − 1 = 15\nt is well beyond 2, so p is below 0.05\n(T.DIST.2T(3,15) = 0.009).",
              label: "Answer",
              mono: true
            },
            "t-tests compare **means**, and they rest on a few conditions:",
            {
              list: [
                "**Independent observations:** a random sample, or random assignment, with each person counted once per group. (Pairs are handled by the paired test.)",
                "**A roughly normal sampling distribution:** fine for small samples from roughly symmetric data without outliers. For larger samples the central limit theorem helps (Lesson 2). One extreme outlier can still dominate a small sample.",
                "**A mean is a sensible summary.** For strongly skewed data such as incomes, comparing [[median-stat|medians]], a permutation test or analyzing logarithms may answer the question better."
              ]
            },
            "A good report gives the size, the interval and the test: “After a week of practice, typing speed rose by 2.5 words per minute on average (95% CI 1.2 to 3.8; paired t = 4.41, df = 7, p = 0.003).”",
            {
              warn: "A tiny p-value doesn’t mean a big effect. With huge samples, even a difference too small to matter can give p < 0.001. Always look at the size and the interval, not only at p."
            }
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l3-x6",
          type: "mcq",
          q: "Sione’s typing data give p = 0.003 with a paired t-test but p = 0.53 when the before and after scores are treated as two independent groups. Why the big difference?",
          options: [
            {
              t: "Pairing removes the large differences between people and tests each person’s change, which was consistently positive",
              ok: true,
              why: "People differ by more than 20 words per minute, but changes were small and mostly in the same direction. The paired test looks only at the changes."
            },
            {
              t: "The independent-groups test is always more accurate, so 0.53 is right",
              why: "It answers the wrong question for paired data and ignores the fact that the same people were measured twice."
            },
            {
              t: "The paired test uses a bigger sample",
              why: "Both use the same 8 people. The paired test actually has fewer degrees of freedom (7 instead of about 14)."
            },
            {
              t: "Typing speed isn’t normally distributed",
              why: "Nothing in the data suggests a problem with shape, and shape couldn’t explain a gap this large. The difference comes from the design: pairs versus independent groups."
            }
          ],
          after: 1
        },
        {
          id: "t3u6-l9-x1",
          type: "number",
          q: "Nine people try a new mattress. Their sleep score changes by a mean of 1.8 points, with an SD of the changes of 1.2. What is the paired t statistic?",
          answer: 4.5,
          tol: 0.01,
          unit: "",
          why: "SE of the mean change = 1.2 ÷ √9 = 1.2 ÷ 3 = 0.4. t = 1.8 ÷ 0.4 = 4.5, with df = 8. That is far beyond 2, so p is small (about 0.002).",
          wrongs: [
            {
              v: 1.5,
              tol: 0.01,
              why: "That divides 1.8 by the SD of the changes (1.2). Divide by the standard error, 1.2 ÷ √9 = 0.4."
            },
            {
              v: 13.5,
              tol: 0.01,
              why: "That multiplies by √9 twice over: 1.8 × 9 ÷ 1.2. The SE is 1.2 ÷ 3 = 0.4, and t = 1.8 ÷ 0.4."
            },
            {
              v: 0.5,
              tol: 0.01,
              why: "That divides the SE by the change, the wrong way round. t = mean change ÷ SE."
            }
          ],
          hint2: "A paired test is a one-sample test on the changes: t = mean change ÷ (SD of changes ÷ √n).",
          after: 1
        },
        {
          id: "t3u6-l3-x4",
          type: "match",
          q: "Match each study to the right test.",
          pairs: [
            [
              "Each patient’s pain score is recorded before and after a physiotherapy course",
              "Paired t-test",
              "The same people are measured twice, so analyze their changes."
            ],
            [
              "A sample of 30 phone batteries is compared with the advertised 20-hour life",
              "One-sample t-test",
              "One mean is compared with a fixed value."
            ],
            [
              "Students randomly assigned to two different review apps are compared on test scores",
              "Welch two-sample t-test",
              "Two separate groups; Welch doesn’t need equal SDs."
            ],
            [
              "Whether preferred drink (tea, coffee, neither) differs between two age groups",
              "Not a t-test: a chi-square test (Lesson 8)",
              "Both variables are categories, so there are no means to compare."
            ]
          ],
          after: 2
        },
        {
          id: "t3u6-l3-x5",
          type: "mcq",
          q: "Amara planned a two-sided test. After seeing that the new guide was faster, a colleague suggests switching to a one-sided test “since we know which way it went”, halving p to 0.010. What’s the problem?",
          options: [
            {
              t: "Choosing the side after seeing the data inflates false alarms",
              ok: true,
              why: "It doubles the real false-alarm rate, so the p-value no longer means what it says. If you always pick the side the data point to, a “5%” test rejects a true H₀ about 10% of the time."
            },
            {
              t: "One-sided tests are never allowed in statistics",
              why: "They are allowed when the direction is stated in advance for a good reason. The problem here is deciding afterwards."
            },
            {
              t: "Nothing: one-sided tests are more powerful, so they are always better",
              why: "More power in one direction comes at the price of ignoring the other, and only if chosen beforehand."
            },
            {
              t: "A one-sided p-value would be larger, not smaller",
              why: "When the result goes the predicted way, the one-sided p is half the two-sided p."
            }
          ],
          after: 3
        }
      ],
      apply: {
        intro: "Use the right test for the design. All tasks **work on a phone**. The third task is optional: it needs a week of measuring, so it isn’t counted in the lesson time.",
        tasks: [
          {
            t: "Morning and evening pulse (works on a phone, about 15 minutes)",
            how: [
              "Rafa counted his resting pulse (beats per minute) every morning and every evening for 8 days (invented). Mornings: 58, 66, 61, 70, 63, 59, 67, 64. Evenings on the same days: 64, 67, 66, 74, 64, 65, 69, 71.",
              "Write H₀ and H₁ before you look, and decide: two-sided or one-sided?",
              "Clear the practice sheet. Type the mornings in A1 to A8 and the evenings in B1 to B8. In C1 type `=B1-A1` and copy it down 7 rows. Then type the five formulas from Your turn 2 in E1 to E5: the mean and SD of the changes, t, the paired p-value (type 1) and the unpaired one (type 3). (In R: `t.test(evening, morning, paired = TRUE)`.)",
              "Compare the paired and the unpaired p-values.",
              "Check: mean change 4.0 beats per minute (E1), SD 2.39 (E2), t = 4.73 (E3), paired p = 0.0021 (E4, two-sided). Unpaired, p = 0.057 (E5). Rafa’s pulse differs a lot from day to day, and pairing removes those differences."
            ],
            write: "H₀ and H₁… one- or two-sided… mean change… paired p… unpaired p… why they differ…"
          },
          {
            t: "Check a label (works on a phone, about 15 minutes)",
            how: [
              "Weigh 8 to 10 items that have the same printed weight (eggs from one box, tea bags, chocolates), on a kitchen scale. Or use these invented tea bags (label 2.0 g): 2.1, 1.9, 2.0, 1.8, 2.0, 1.9, 1.9, 2.0.",
              "Run a one-sample t-test against the label value: in R, `t.test(x, mu = 2)`; or in the sheet, compute t and use T.DIST.2T.",
              "For the tea bags you should get mean 1.95 g, t = −1.53, df = 7, p = 0.17: not significant at α = 0.05, and the 95% interval (1.87 to 2.03 g) includes the label’s 2.0 g. Write one sentence with the mean, the 95% interval and the p-value."
            ],
            write: "Label value… my mean… t… p… my sentence…"
          },
          {
            t: "Optional: your own before and after (works on a phone, measure over a week, then about 15 minutes, not part of the lesson time)",
            how: [
              "Measure something twice a day on 6 to 10 days: your resting pulse in the morning and the evening, or your phone’s battery percentage at 9 a.m. and 1 p.m.",
              "When you have your pairs, test them as in the first task: write H₀ and H₁ first, then find the paired and the unpaired p-values."
            ],
            write: "What I measured… H₀ and H₁… mean change… paired p… unpaired p…"
          }
        ],
        proof: "A one-sample test of the loaves (t = −2.64, p = 0.023), the paired and unpaired p-values for the typing data (0.003 and 0.53), and Rafa’s pulse tested paired and unpaired (p = 0.0021 and 0.057)."
      }
    },
    {
      id: "t3u6-l4",
      title: "Chi-square tests for two-way tables",
      minutes: 100,
      hook: {
        q: "A survey of 300 people includes 160 under 40. Overall, 60 of the 300 prefer to be contacted by phone. If age made no difference at all to contact preference, how many of the under-40s would you expect to prefer phone?",
        options: [
          "20",
          "32",
          "60",
          "80"
        ],
        answer: 1,
        reveal: "**32.** If age didn’t matter, the under-40s would prefer phone at the same rate as everyone: 60 out of 300 is 20%, and 20% of 160 is 32. That “expected count” is the starting point of the chi-square test, which compares a whole table of real counts with the counts that “no relationship” predicts."
      },
      goals: [
        "Calculate expected counts for a two-way table, and say what independence predicts",
        "Calculate the chi-square statistic cell by cell, with its degrees of freedom",
        "Find and read the p-value in a spreadsheet and in R, and check the test’s conditions"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 11, Section 11.3 “Test of Independence”"
        },
        {
          book: "openintro",
          where: "Chapter 6, Section 6.4 “Testing for independence in two-way tables”"
        }
      ],
      learn: [
        {
          h: "What would “no relationship” look like?",
          body: [
            {
              lead: "A chi-square test compares the table you observed with the table you would expect if two categorical variables were unrelated."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 85 minutes of practice. Everything **works on a phone**.",
            "A library asks a random sample of 300 members their age group and how they prefer to be contacted (invented data). The result is a two-way table, or [[crosstab]] ({{crosstabs}}):",
            {
              table: [
                [
                  "Age group",
                  "Email",
                  "Phone",
                  "Text"
                ],
                [
                  "Under 40 (160)",
                  "64",
                  "22",
                  "74"
                ],
                [
                  "40 and over (140)",
                  "46",
                  "38",
                  "56"
                ],
                [
                  "Total (300)",
                  "110",
                  "60",
                  "130"
                ]
              ]
            },
            "Row percentages show a pattern: 13.8% of under-40s prefer phone, against 27.1% of those 40 and over. But is that gap bigger than random sampling would produce if age and preference were unrelated among all members?",
            "H₀ says the two variables are **independent**: every age group has the same mix of preferences. (This is the same idea as [[independent-events|independent events]] in Unit 6, Lesson 5.) If so, each group should mirror the overall mix. That gives each cell an [[expected-count|expected count]]:",
            {
              ex: "Expected count = row total × column total ÷ grand total\n\nUnder 40, phone: 160 × 60 ÷ 300 = 32\n\n                 Email   Phone   Text\nUnder 40         58.67   32.00   69.33\n40 and over      51.33   28.00   60.67",
              label: "Worked example",
              mono: true
            },
            "Expected counts needn’t be whole numbers: they are averages over imagined repeat samples. Each row and column of expected counts adds up to the same total as the observed table."
          ]
        },
        {
          h: "Expected counts in a sheet",
          body: [
            {
              h: "Your turn 1 · works on a phone · about 15 minutes"
            },
            "Clear the practice sheet. Type the observed counts in A1 to C2: 64, 22, 74 in row 1 and 46, 38, 56 in row 2. Then the totals:",
            {
              lab: "practice",
              t: "Your turn 1: expected counts (Formula Lab practice sheet). Keep this sheet for the whole lesson"
            },
            {
              ex: "D1:  =SUM(A1:C1)    then copy D1 down 1 row\nA3:  =SUM(A1:A2)\nB3:  =SUM(B1:B2)\nC3:  =SUM(C1:C2)\nD3:  =SUM(A1:C2)",
              label: "Type these: totals",
              mono: true
            },
            "Now the expected counts in rows 5 and 6. The `$` signs keep the totals fixed when you copy: `$D1` always uses column D, `A$3` always uses row 3. After typing each formula in row 5, copy it down 1 row (rows box `1`, then **Copy down ↓**):",
            {
              ex: "A5:  =$D1*A$3/$D$3\nB5:  =$D1*B$3/$D$3\nC5:  =$D1*C$3/$D$3",
              label: "Type these: expected counts",
              mono: true
            },
            {
              ex: "D1, D2:    160, 140\nA3 to D3:  110, 60, 130, 300\nA5 to C5:  58.666…, 32, 69.333…\nA6 to C6:  51.333…, 28, 60.666…",
              label: "Expected result",
              mono: true
            }
          ]
        },
        {
          h: "The chi-square statistic",
          body: [
            "The [[chi-square|chi-square statistic]] (χ², said “kai-square”) adds up how far each observed count O is from its expected count E, relative to E. Here are all six cells:",
            {
              ex: "          O   E      (O−E)²÷E\nUnder 40\n  email   64  58.67  0.485\n  phone   22  32.00  3.125\n  text    74  69.33  0.314\n40 and over\n  email   46  51.33  0.554\n  phone   38  28.00  3.571\n  text    56  60.67  0.359\n\nχ² = Σ (O − E)² ÷ E\n   = 0.485 + 3.125 + 0.314\n     + 0.554 + 3.571 + 0.359\n   = 8.41\n\ndf = (rows − 1) × (columns − 1)\n   = 1 × 2 = 2",
              label: "Worked example",
              mono: true
            },
            {
              list: [
                "**Σ** (the Greek letter sigma, written big) means “add up over all the cells”.",
                "**Why square?** So that cells above and below their expectation both count, instead of canceling out.",
                "**Why divide by E?** A gap of 10 matters more when you expected 28 than when you expected 600.",
                "**Degrees of freedom:** once the row and column totals are fixed, only (r − 1)(c − 1) cells are free to vary; the rest follow from the totals. Here, choose the two under-40 cells for email and phone, and every other cell is set."
              ]
            }
          ]
        },
        {
          h: "χ² in your sheet",
          body: [
            {
              h: "Your turn 2 · works on a phone · about 10 minutes"
            },
            "In your sheet from Your turn 1, type these three formulas in row 8 and copy each one down 1 row:",
            {
              ex: "A8:  =(A1-A5)^2/A5\nB8:  =(B1-B5)^2/B5\nC8:  =(C1-C5)^2/C5",
              label: "Type these",
              mono: true
            },
            "Then type `=SUM(A8:C9)` in D8. Compare each cell with the worked example on the card before.",
            {
              ex: "A8:  0.484848…\nB8:  3.125\nC8:  0.314102…\nA9:  0.554112…\nB9:  3.571428…\nC9:  0.358974…\nD8:  8.408466…",
              label: "Expected result",
              mono: true
            },
            "The two phone cells give 3.1 and 3.6 of the 8.41: the gap in phone preference is what drives the result."
          ]
        },
        {
          h: "From χ² to a p-value",
          body: [
            "If H₀ were true, χ² would vary from sample to sample along a **chi-square curve** with 2 degrees of freedom. The p-value is the area to the right of 8.41:",
            {
              fig: "<svg viewBox=\"0 0 340 262\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Chi-square curve with 2 degrees of freedom</text><path class=\"d-rose\" d=\"M233.2 190 L233.2 188.1 L236.1 188.2 L239 188.3 L241.9 188.4 L244.8 188.5 L247.7 188.6 L250.6 188.6 L253.4 188.7 L256.3 188.8 L259.2 188.9 L262.1 188.9 L265 189 L267.9 189.1 L270.8 189.1 L273.7 189.2 L276.6 189.2 L279.5 189.3 L282.4 189.3 L285.3 189.3 L288.2 189.4 L291.1 189.4 L294 189.4 L296.9 189.5 L299.7 189.5 L302.6 189.5 L305.5 189.6 L308.4 189.6 L311.3 189.6 L314.2 189.6 L317.1 189.7 L320 189.7 L320 190 Z\" stroke-width=\"1\"/><path class=\"d-ink\" fill=\"none\" d=\"M30 60 L32.4 66.3 L34.8 72.4 L37.2 78.1 L39.7 83.6 L42.1 88.8 L44.5 93.7 L46.9 98.4 L49.3 102.9 L51.8 107.1 L54.2 111.2 L56.6 115 L59 118.7 L61.4 122.1 L63.8 125.4 L66.2 128.6 L68.7 131.6 L71.1 134.4 L73.5 137.1 L75.9 139.7 L78.3 142.2 L80.8 144.5 L83.2 146.7 L85.6 148.8 L88 150.8 L90.4 152.8 L92.8 154.6 L95.2 156.3 L97.7 157.9 L100.1 159.5 L102.5 161 L104.9 162.4 L107.3 163.8 L109.8 165 L112.2 166.3 L114.6 167.4 L117 168.5 L119.4 169.6 L121.8 170.6 L124.2 171.5 L126.7 172.4 L129.1 173.3 L131.5 174.1 L133.9 174.9 L136.3 175.6 L138.8 176.3 L141.2 177 L143.6 177.6 L146 178.2 L148.4 178.8 L150.8 179.3 L153.2 179.8 L155.7 180.3 L158.1 180.8 L160.5 181.3 L162.9 181.7 L165.3 182.1 L167.8 182.5 L170.2 182.8 L172.6 183.2 L175 183.5 L177.4 183.8 L179.8 184.1 L182.2 184.4 L184.7 184.7 L187.1 185 L189.5 185.2 L191.9 185.4 L194.3 185.7 L196.8 185.9 L199.2 186.1 L201.6 186.3 L204 186.4 L206.4 186.6 L208.8 186.8 L211.2 186.9 L213.7 187.1 L216.1 187.2 L218.5 187.4 L220.9 187.5 L223.3 187.6 L225.7 187.7 L228.2 187.8 L230.6 188 L233 188.1 L235.4 188.1 L237.8 188.2 L240.3 188.3 L242.7 188.4 L245.1 188.5 L247.5 188.6 L249.9 188.6 L252.3 188.7 L254.8 188.8 L257.2 188.8 L259.6 188.9 L262 188.9 L264.4 189 L266.8 189 L269.2 189.1 L271.7 189.1 L274.1 189.2 L276.5 189.2 L278.9 189.2 L281.3 189.3 L283.8 189.3 L286.2 189.4 L288.6 189.4 L291 189.4 L293.4 189.4 L295.8 189.5 L298.3 189.5 L300.7 189.5 L303.1 189.5 L305.5 189.6 L307.9 189.6 L310.3 189.6 L312.8 189.6 L315.2 189.6 L317.6 189.7 L320 189.7\" stroke-width=\"2.5\"/><path class=\"d-ink\" d=\"M30 190 L320 190\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M30 190 L30 194\" stroke-width=\"1\"/><text class=\"s\" x=\"30\" y=\"207\" text-anchor=\"middle\">0</text><path class=\"d-ink\" d=\"M78.3 190 L78.3 194\" stroke-width=\"1\"/><text class=\"s\" x=\"78.3\" y=\"207\" text-anchor=\"middle\">2</text><path class=\"d-ink\" d=\"M126.7 190 L126.7 194\" stroke-width=\"1\"/><text class=\"s\" x=\"126.7\" y=\"207\" text-anchor=\"middle\">4</text><path class=\"d-ink\" d=\"M175 190 L175 194\" stroke-width=\"1\"/><text class=\"s\" x=\"175\" y=\"207\" text-anchor=\"middle\">6</text><path class=\"d-ink\" d=\"M223.3 190 L223.3 194\" stroke-width=\"1\"/><text class=\"s\" x=\"223.3\" y=\"207\" text-anchor=\"middle\">8</text><path class=\"d-ink\" d=\"M271.7 190 L271.7 194\" stroke-width=\"1\"/><text class=\"s\" x=\"271.7\" y=\"207\" text-anchor=\"middle\">10</text><path class=\"d-ink\" d=\"M320 190 L320 194\" stroke-width=\"1\"/><text class=\"s\" x=\"320\" y=\"207\" text-anchor=\"middle\">12</text><path class=\"d-ink\" d=\"M233.2 110 L233.2 190\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text class=\"s\" x=\"233.2\" y=\"104\" text-anchor=\"middle\">χ² = 8.41</text><text class=\"s\" x=\"281.3\" y=\"168\" text-anchor=\"middle\">area 0.015</text><text class=\"s\" x=\"175\" y=\"232\" text-anchor=\"middle\">χ² values if age and preference were unrelated</text><text class=\"s\" x=\"175\" y=\"252\" text-anchor=\"middle\">shaded: 8.41 or more = p = 0.015</text></svg>",
              alt: "A chi-square curve with 2 degrees of freedom, starting high at 0 and falling steadily to the right, from 0 to 12. A dashed line marks 8.41; the thin area to its right is shaded and labeled area 0.015.",
              cap: "Large values of χ² mean a poor fit to independence, so the chi-square test uses only the right tail."
            },
            "Only large χ² values count against H₀, so the test is always **right-tailed**. Small χ² values mean the table fits independence well.",
            "Spreadsheets give the area in two ways. `=CHISQ.DIST.RT(x, df)` gives the right-tail area for a χ² you have calculated (“RT” means right tail). `=CHISQ.TEST(observed, expected)` does the whole test from the two tables. Both work in Excel, Google Sheets, LibreOffice Calc and the Formula Lab; Apple Numbers calls the second one `CHITEST`.",
            {
              h: "Your turn 3 · works on a phone · about 5 minutes"
            },
            "In your table sheet, type these in two empty cells:",
            {
              ex: "=CHISQ.DIST.RT(D8,2)\n=CHISQ.TEST(A1:C2,A5:C6)",
              label: "Type these",
              mono: true
            },
            {
              ex: "0.014932…\n0.014932…",
              label: "Expected result",
              mono: true
            },
            "Both give p = 0.015. If age and contact preference were unrelated among all members, a χ² this large would arise in only about 1.5% of samples."
          ]
        },
        {
          h: "Reading the result, conditions and R",
          body: [
            "So the data give evidence of an association between age group and contact preference. Two cautions about what the test does **not** tell you:",
            {
              list: [
                "**How strong the association is.** For that, look at the row percentages (13.8% against 27.1% for phone), or a measure such as **Cramér’s V**, which runs from 0 (no association) to 1. Here it is 0.17, a modest association.",
                "**Why it exists.** Age isn’t necessarily the cause: habits, jobs or devices may differ by age."
              ]
            },
            "The test also has conditions:",
            {
              list: [
                "A random sample (or random assignment), with each person counted in exactly one cell.",
                "**Counts**, never percentages: percentages hide how many people there were.",
                "Large enough expected counts. OpenStax asks for at least 5 in every cell; here the smallest is 28. For smaller counts, combine categories or use an exact test."
              ]
            },
            "In R, `matrix()` turns the six counts into a table with 2 rows, filled row by row, and `chisq.test()` runs the test:",
            {
              code: "tab <- matrix(c(64, 22, 74,\n                46, 38, 56),\n              nrow = 2, byrow = TRUE)\nres <- chisq.test(tab)\nres\nres$expected",
              lang: "r",
              label: "A chi-square test in R"
            },
            {
              ex: "\tPearson's Chi-squared test\n\ndata:  tab\nX-squared = 8.4085, df = 2, p-value = 0.01493\n\n         [,1] [,2]     [,3]\n[1,] 58.66667   32 69.33333\n[2,] 51.33333   28 60.66667",
              label: "Output",
              mono: true
            },
            {
              h: "Your turn 4 · works on a phone · about 6 minutes"
            },
            "In the R scratchpad, delete what is there, type the six lines and run them. The first three lines are one command split over three lines; R waits for the closing bracket. Check that your output matches. `X-squared` is R’s way of writing χ².",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              warn: "For 2 × 2 tables, R’s `chisq.test()` and Python’s `scipy.stats.chi2_contingency` apply **Yates’ continuity correction** (a small adjustment for 2 × 2 tables) by default. It makes the p-value a little larger than the spreadsheet functions give. Neither answer is a bug; say which you used."
            }
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l4-x1",
          type: "number",
          q: "In the library table, 140 members are 40 and over, and 110 members in total prefer email (out of 300). Under independence, how many members 40 and over would you expect to prefer email? (Two decimal places.)",
          answer: 51.33,
          tol: 0.01,
          unit: "members",
          why: "Expected = row total × column total ÷ grand total = 140 × 110 ÷ 300 = 51.33.",
          wrongs: [
            {
              v: 46,
              tol: 0.01,
              why: "46 is the observed count. The expected count is what independence predicts: 140 × 110 ÷ 300."
            },
            {
              v: 55,
              tol: 0.01,
              why: "That splits the 110 email fans equally between the two age groups. But the groups differ in size (160 and 140), so use the row total."
            },
            {
              v: 36.67,
              tol: 0.01,
              why: "That is 110 ÷ 300 as a percentage (36.7%). Multiply that share by the 140 members in the row to get a count."
            }
          ],
          hint2: "Row total times column total, divided by the grand total.",
          after: 1
        },
        {
          id: "t3u6-l4-x8",
          type: "number",
          q: "In a survey of 200 people, 80 are in one age group and 50 people in total chose “bus”. 14 people in that age group chose “bus”. What does this cell add to χ²? (One decimal place.)",
          answer: 1.8,
          tol: 0.01,
          unit: "",
          why: "Expected = 80 × 50 ÷ 200 = 20. Contribution = (14 − 20)² ÷ 20 = 36 ÷ 20 = 1.8.",
          wrongs: [
            {
              v: -6,
              tol: 0.01,
              why: "−6 is the gap O − E. Square it and divide by E: 36 ÷ 20."
            },
            {
              v: 2.57,
              tol: 0.01,
              why: "That divides by the observed count (36 ÷ 14). Chi-square divides by the expected count, 20."
            },
            {
              v: 0.3,
              tol: 0.01,
              why: "That divides the gap by E without squaring it (6 ÷ 20). Square the gap first."
            }
          ],
          hint2: "First the expected count (row total × column total ÷ grand total), then (O − E)² ÷ E.",
          after: 3
        },
        {
          id: "t3u6-l4-x9",
          type: "number",
          q: "A chi-square test of independence uses a table with 2 rows (two shops) and 5 columns (five payment methods). How many degrees of freedom does it have?",
          answer: 4,
          tol: 0,
          unit: "",
          why: "df = (rows − 1) × (columns − 1) = 1 × 4 = 4.",
          wrongs: [
            {
              v: 10,
              tol: 0,
              why: "10 is the number of cells. The df is (2 − 1) × (5 − 1)."
            },
            {
              v: 7,
              tol: 0,
              why: "That adds rows and columns (2 + 5). The df multiplies (r − 1) and (c − 1)."
            },
            {
              v: 9,
              tol: 0,
              why: "That is cells minus one. For a two-way table, use (r − 1)(c − 1)."
            }
          ],
          after: 3
        },
        {
          id: "t3u6-l4-x2",
          type: "mcq",
          q: "The chi-square test for the library table gives χ² = 8.41, df = 2, p = 0.015. Which conclusion is best?",
          options: [
            {
              t: "The data suggest preference is associated with age group",
              ok: true,
              why: "The main difference is in preferring phone. A small p-value suggests the table fits poorly with independence, and the phone cells contribute most to χ²."
            },
            {
              t: "Being over 40 causes people to prefer phone calls",
              why: "A chi-square test detects association, not cause. Other factors that differ by age could explain the pattern."
            },
            {
              t: "There is a 1.5% chance that age group and preference are unrelated",
              why: "The p-value is calculated assuming they are unrelated; it isn’t the probability of that assumption."
            },
            {
              t: "The association is strong, because p is small",
              why: "p doesn’t measure strength. The gap in phone preference is 13 percentage points, and Cramér’s V is a modest 0.17."
            }
          ],
          after: 5
        },
        {
          id: "t3u6-l4-x7",
          type: "explain",
          q: "Explain how a chi-square test uses expected counts to judge whether age group and preferred contact method are related among a library’s members.",
          hint: "What would each age group’s mix of preferences look like if the two were unrelated?",
          model: "If age and preference were independent, every age group would have the same mix of preferences as the whole sample. So each cell’s expected count is row total × column total ÷ grand total: for 160 under-40s and 60 phone fans among 300, 160 × 60 ÷ 300 = 32. The test adds up (O − E)² ÷ E across cells: squaring stops gaps canceling, and dividing by E judges each gap against its size. A large total, here 8.41 with 2 df (p = 0.015), means the table fits independence poorly.",
          points: [
            "Says independence means every group has the overall mix",
            "Gives the expected-count rule (row total × column total ÷ grand total)",
            "Describes comparing observed with expected counts using (O − E)² ÷ E",
            "Says a large total (small p) means the data fit independence poorly, so the two look related"
          ],
          after: 4
        },
        {
          id: "t3u6-l4-x3",
          type: "sort",
          q: "Can you use a chi-square test of independence as described? Sort each situation.",
          buckets: [
            "Fine",
            "A problem"
          ],
          items: [
            {
              t: "A random sample of 300 members, each counted once",
              b: 0,
              why: "Random sampling and one cell per person are the basic conditions."
            },
            {
              t: "The smallest expected count in the table is 28",
              b: 0,
              why: "Well above the guideline of at least 5 in every cell."
            },
            {
              t: "The table contains row percentages instead of counts",
              b: 1,
              why: "χ² must be calculated from counts. Percentages hide the sample size, and the statistic would be wrong."
            },
            {
              t: "One cell has an expected count of 2",
              b: 1,
              why: "Below the usual minimum of 5: the chi-square approximation may be poor. Combining categories or an exact test can help."
            },
            {
              t: "People could check several contact methods, and every check was counted",
              b: 1,
              why: "The same person then appears in several cells, so the counts aren’t independent observations."
            },
            {
              t: "The table has 3 rows and 4 columns",
              b: 0,
              why: "Any size works; the degrees of freedom are just (3 − 1)(4 − 1) = 6."
            }
          ],
          after: 5
        }
      ],
      apply: {
        intro: "Run a chi-square test on a new table. Both tasks **work on a phone**.",
        tasks: [
          {
            t: "A café’s table (works on a phone, about 20 minutes)",
            how: [
              "A café records 200 orders (invented): before noon, 50 coffee, 30 tea, 20 juice; after noon, 35 coffee, 25 tea, 40 juice.",
              "In the practice sheet, build the observed table, the totals and the expected counts as in Your turn 1. Then the six contributions and χ², as in Your turn 2.",
              "Find the p-value with `=CHISQ.TEST(…)`. You should get χ² ≈ 9.77, df = 2, p ≈ 0.0076.",
              "Which cells contribute most? Write one sentence about what differs between morning and afternoon orders, without claiming a cause."
            ],
            write: "Expected counts… χ²… p… biggest contributions… my sentence…"
          },
          {
            t: "Check it in R (works on a phone, about 10 minutes)",
            how: [
              "In the R scratchpad, store the café counts as `tab <- matrix(c(…), nrow = 2, byrow = TRUE)`, as in Your turn 4.",
              "Run `res <- chisq.test(tab)`, then `res` and `res$expected`, and compare both with your sheet."
            ],
            write: "R’s X-squared… df… p… Did it match my sheet?…"
          }
        ],
        proof: "The library table’s expected counts, six contributions adding to 8.41 and p = 0.015 in your sheet and in R; and the café table’s χ² ≈ 9.77 and p ≈ 0.0076, with a sentence about the pattern."
      }
    },
    {
      id: "t3u6-l10",
      title: "Fitting and reading a regression line",
      minutes: 100,
      hook: {
        q: "Six learners’ weekly practice hours and test scores follow a rising straight-line pattern (r = 0.95). Which number tells you how many more points go with one extra hour of practice?",
        options: [
          "The correlation, 0.95",
          "The slope of the best-fitting line",
          "The average score",
          "The number of learners"
        ],
        answer: 1,
        reveal: "**The slope.** A correlation says how tightly the points follow a line, but not how steep the line is. Regression finds the line itself: its slope says how much the predicted score changes per hour. This lesson fits that line, reads it, and shows the two classic mistakes: predicting far outside the data, and reading the slope as a cause."
      },
      goals: [
        "Fit a least-squares line with SLOPE and INTERCEPT, and read slope, intercept and residuals",
        "Make a prediction from a line, and spot extrapolation",
        "Explain R² and its limits",
        "Read a slope’s standard error, test and interval from software, and avoid reading a slope as a cause"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 12, Sections 12.3 “The Regression Equation” and 12.4 “Testing the Significance of the Correlation Coefficient”"
        },
        {
          book: "openintro",
          where: "Chapter 8, Sections 8.1 “Fitting a line, residuals, and correlation”, 8.2 “Least squares regression” and 8.4 “Inference for linear regression”"
        }
      ],
      learn: [
        {
          h: "Fitting a line",
          body: [
            {
              lead: "Correlation measures how tightly points follow a line. Regression finds the line itself, so you can describe and predict."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 85 minutes of practice. Everything **works on a phone**.",
            "Unit 5, Lesson 10 measured how tightly six learners’ practice hours and test scores follow a straight line: r = 0.946 ({{correlation-coefficient}}).",
            "A [[regression-line|regression line]] has the form **ŷ = a + b × x**. Here ŷ (“y-hat”) is the predicted value, b is the [[slope]] and a is the [[intercept]]. For each point, the [[residual]] is the gap between what happened and what the line predicts: **residual = y − ŷ**. The [[least-squares|least-squares]] line is the one that makes the sum of the squared residuals as small as possible.",
            {
              fig: "<svg viewBox=\"0 0 340 282\"><path class=\"d-ink\" d=\"M56 230 L312 230\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M56 230 L56 40\" stroke-width=\"1.5\"/><text class=\"s\" x=\"77.3\" y=\"247\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"120\" y=\"247\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"162.7\" y=\"247\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"205.3\" y=\"247\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"248\" y=\"247\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"290.7\" y=\"247\" text-anchor=\"middle\">6</text><path class=\"d-ink\" d=\"M51 216.4 L56 216.4\" stroke-width=\"1\"/><text class=\"s\" x=\"48\" y=\"220.4\" text-anchor=\"end\">50</text><path class=\"d-ink\" d=\"M51 148.6 L56 148.6\" stroke-width=\"1\"/><text class=\"s\" x=\"48\" y=\"152.6\" text-anchor=\"end\">60</text><path class=\"d-ink\" d=\"M51 80.7 L56 80.7\" stroke-width=\"1\"/><text class=\"s\" x=\"48\" y=\"84.7\" text-anchor=\"end\">70</text><path class=\"d-lup\" d=\"M60.3 216.5 L307.7 51.2\" stroke-width=\"2.5\"/><path class=\"d-rose\" d=\"M77.3 202.9 L77.3 205.1\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><path class=\"d-rose\" d=\"M120 162.1 L120 176.6\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><path class=\"d-rose\" d=\"M162.7 182.5 L162.7 148.1\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><path class=\"d-rose\" d=\"M205.3 107.9 L205.3 119.6\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><path class=\"d-rose\" d=\"M248 80.7 L248 91.1\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><path class=\"d-rose\" d=\"M290.7 67.1 L290.7 62.6\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><circle class=\"d-rose\" cx=\"77.3\" cy=\"202.9\" r=\"5\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"120\" cy=\"162.1\" r=\"5\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"162.7\" cy=\"182.5\" r=\"5\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"205.3\" cy=\"107.9\" r=\"5\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"248\" cy=\"80.7\" r=\"5\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"290.7\" cy=\"67.1\" r=\"5\" stroke-width=\"2\"/><text class=\"s\" x=\"162.7\" y=\"202.5\" text-anchor=\"middle\">residual −5.07</text><text x=\"64.5\" y=\"46.8\">ŷ = 47.47 + 4.2x</text><text class=\"s\" x=\"64.5\" y=\"64.8\">R² = 0.895</text><text class=\"s\" x=\"184\" y=\"272\" text-anchor=\"middle\">hours of practice per week</text><text class=\"s\" x=\"8\" y=\"30\">score</text></svg>",
              alt: "A scatterplot of six learners, hours of practice per week from 1 to 6 against score from about 50 to 72. A rising straight line goes through them, labeled y-hat equals 47.47 plus 4.2 x, R squared 0.895. Dashed vertical segments join each point to the line. The longest, at 3 hours, is labeled residual minus 5.07.",
              cap: "The least-squares line for Unit 5’s practice data. Dashed segments are residuals; the line minimizes the sum of their squares."
            },
            {
              ex: "x̄ = 3.5, ȳ = 62.17, sx = 1.871, sy = 8.305, r = 0.946\n\nSlope      b = r × sy ÷ sx = 0.946 × 8.305 ÷ 1.871 = 4.20\nIntercept  a = ȳ − b × x̄ = 62.17 − 4.20 × 3.5 = 47.47",
              label: "Worked example (invented data)",
              mono: true
            },
            "sx and sy are the SDs of hours and scores. The line always passes through the point of means (3.5, 62.17).",
            {
              h: "Your turn 1 · works on a phone · about 10 minutes"
            },
            "Clear the practice sheet. Type the hours 1, 2, 3, 4, 5, 6 in A1 to A6 and the scores 52, 58, 55, 66, 70, 72 in B1 to B6. Then type:",
            {
              lab: "practice",
              t: "Your turn 1: a regression line (Formula Lab practice sheet). Keep this sheet for the whole lesson"
            },
            {
              ex: "D1:  =SLOPE(B1:B6,A1:A6)\nD2:  =INTERCEPT(B1:B6,A1:A6)\nD3:  =CORREL(A1:A6,B1:B6)",
              label: "Type these",
              mono: true
            },
            {
              ex: "D1:  4.2\nD2:  47.46666…\nD3:  0.946158…",
              label: "Expected result",
              mono: true
            },
            "SLOPE and INTERCEPT take the y range first, then the x range. They work the same in Excel, Google Sheets, LibreOffice Calc, Numbers and the Formula Lab."
          ]
        },
        {
          h: "Reading slope and intercept, and predicting",
          body: [
            {
              list: [
                "**Slope (4.2):** in these data, each extra hour of practice per week goes with a score about 4.2 points higher, on average. It has units: points per hour. Measure practice in minutes and the slope becomes 0.07 points per minute, though nothing real has changed.",
                "**Intercept (47.47):** the predicted score at 0 hours. Nobody in the data practiced less than 1 hour, so treat it as the line’s anchor point, not a finding about people who never practice.",
                "**Prediction:** for 3.5 hours, ŷ = 47.47 + 4.2 × 3.5 = 62.2 points. Predictions inside the range of the data (here 1 to 6 hours) are the trustworthy kind. `=FORECAST(3.5,B1:B6,A1:A6)` gives the same number."
              ]
            },
            {
              warn: "**[[extrapolation|Extrapolation]]** means predicting outside the range of the data. For 20 hours the line gives 47.47 + 4.2 × 20 = 131, which is impossible on a test marked out of 100. Nothing in six data points says the pattern continues. OpenIntro calls extrapolation “treacherous”."
            },
            {
              h: "Your turn 2 · works on a phone · about 8 minutes"
            },
            "In your regression sheet, type this residual formula in C1, then copy it down 5 rows. Then type `=SUM(C1:C6)` in E1.",
            {
              ex: "C1:  =B1-($D$2+$D$1*A1)",
              label: "Type this",
              mono: true
            },
            {
              ex: "C1 to C6:  0.333…  2.133…  -5.066…  1.733…  1.533…  -0.666…\nE1:  0 (or a tiny number such as 2.13163e-14, which is rounding)",
              label: "Expected result",
              mono: true
            },
            "The learner at 3 hours scored 5.07 points below the line. Least-squares residuals always add up to zero: the line goes through the middle of the points.",
            {
              h: "Your turn 3 · works on a phone · about 4 minutes"
            },
            "With ŷ = 47.47 + 4.2 × x, work out the predicted score for a) 4.5 hours and b) 10 hours. For each, say whether you would trust it. The answers are on the next card."
          ]
        },
        {
          h: "R²: how much variation the line accounts for",
          body: [
            {
              h: "Answers to Your turn 3"
            },
            {
              table: [
                [
                  "Hours",
                  "Prediction",
                  "Trust it?"
                ],
                [
                  "a) 4.5",
                  "47.47 + 4.2 × 4.5 = 66.4",
                  "Yes, reasonably: 4.5 is inside the data (1 to 6 hours)"
                ],
                [
                  "b) 10",
                  "47.47 + 4.2 × 10 = 89.5",
                  "No: 10 hours is outside the data, so this is extrapolation"
                ]
              ]
            },
            "[[r-squared|R²]], the **coefficient of determination**, compares the scatter around the line with the scatter around the mean:",
            {
              ex: "Total variation:       Σ (y − ȳ)² = 344.83\nLeft after the line:   Σ residual² = 36.13\n\nR² = 1 − 36.13 ÷ 344.83 = 0.895\n(and r² = 0.946² = 0.895: the same thing for a straight line)",
              label: "Worked example",
              mono: true
            },
            "OpenStax’s reading: about 89.5% of the variation in scores *in these data* is accounted for by the straight-line relationship with hours. Three cautions:",
            {
              list: [
                "**“Accounted for” isn’t “caused by”.** R² describes a statistical fit, not how much hours *make* scores rise.",
                "**A high R² doesn’t prove a line is the right model.** All four of Anscombe’s data sets from Unit 5 have R² ≈ 0.67, including the curved one. Plot the residuals against x: they should look like patternless scatter around zero.",
                "**A low R² doesn’t make a line useless.** In noisy fields, a real and important slope can come with a modest R²."
              ]
            },
            {
              h: "Your turn 4 · works on a phone · about 4 minutes"
            },
            "In your regression sheet, type `=RSQ(B1:B6,A1:A6)` in E2 and `=D3^2` in E3. Both should show 0.895215…: for one predictor, R² is r squared."
          ]
        },
        {
          h: "Is the slope real, and is it a cause?",
          body: [
            "With only six learners, a slope could arise by chance. The test of H₀ “the true slope is 0” uses the same idea as Lessons 6 and 7: t = estimate ÷ its standard error. Software calculates the standard error of the slope from the residuals; here it is 0.718.",
            {
              ex: "Slope 4.20, standard error 0.718\nt = 4.20 ÷ 0.718 = 5.85, df = n − 2 = 4, p = 0.004\n95% CI for the slope: 2.2 to 6.2 points per hour",
              label: "Worked example",
              mono: true
            },
            "The df is n − 2 because the line used up two numbers, a and b. This p-value is the same as for testing whether r differs from 0 (OpenStax, Section 12.4): for one predictor they are one test. The wide interval is the honest summary: with six points, “somewhere between 2 and 6 points per hour” is as precise as the data allow. The test also assumes residuals that are independent and roughly normal with similar spread, which six points can barely check.",
            "In R, `lm(score ~ hours)` fits the line (“lm” means linear model; `~` means “predicted from”). `summary(fit)` prints the slope, its standard error, t and p:",
            {
              code: "hours <- 1:6\nscore <- c(52, 58, 55, 66, 70, 72)\nfit <- lm(score ~ hours)\ncoef(fit)\nsummary(fit)",
              lang: "r",
              label: "A regression line in R"
            },
            {
              ex: "(Intercept)       hours \n   47.46667     4.20000 \n…\nCoefficients:\n            Estimate Std. Error t value Pr(>|t|)    \n(Intercept)  47.4667     2.7980  16.964 7.08e-05 ***\nhours         4.2000     0.7185   5.846  0.00427 ** \n…\nMultiple R-squared:  0.8952,\tAdjusted R-squared:  0.869 ",
              label: "Output (parts)",
              mono: true
            },
            {
              h: "Your turn 5 · works on a phone · about 8 minutes"
            },
            "In the R scratchpad, delete what is there, type the five lines and run them. Find the slope (4.2), its standard error (0.7185), its p-value (0.00427) and R² (0.8952) in the output. The `~` key is in the key row.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              lab: "dl-r-lm",
              t: "Preview of Unit 8 (optional): the challenge “A straight-line model” reads data from a file; its hints give the code"
            },
            {
              key: "A slope describes how y changes *with* x in the data. Whether changing x would change y is a question about study design, not about the line."
            },
            "These learners weren’t assigned their practice hours. Keener learners may practice more *and* learn faster in other ways: a [[confounder]]. To claim that practice causes higher scores, you would want [[random-assignment|random assignment]] or a careful design that rules out other explanations ({{correlation-causation}})."
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l4-x4",
          type: "number",
          q: "Using ŷ = 47.47 + 4.2x, what is the residual for the learner who practiced 3 hours and scored 55? (Two decimal places.)",
          answer: -5.07,
          tol: 0.01,
          unit: "points",
          why: "Predicted: 47.47 + 4.2 × 3 = 60.07. Residual = observed − predicted = 55 − 60.07 = −5.07. The negative sign means the learner scored below the line.",
          wrongs: [
            {
              v: 5.07,
              tol: 0.01,
              why: "That’s predicted minus observed. A residual is observed minus predicted, so it’s negative when the point is below the line."
            },
            {
              v: 60.07,
              tol: 0.01,
              why: "60.07 is the predicted score. The residual is the gap between that and the actual 55."
            },
            {
              v: -7.17,
              tol: 0.01,
              why: "That compares the score with the mean score (55 − 62.17). A residual compares it with the line’s prediction for 3 hours."
            }
          ],
          after: 1
        },
        {
          id: "t3u6-l10-x1",
          type: "number",
          q: "For deliveries between 2 km and 15 km, a shop’s delivery time follows ŷ = 12 + 1.5x, where x is the distance in km and ŷ is in minutes. What delivery time does the line predict for 8 km?",
          answer: 24,
          tol: 0.01,
          unit: "minutes",
          why: "ŷ = 12 + 1.5 × 8 = 12 + 12 = 24 minutes. 8 km is inside the range of the data (2 to 15 km), so this is a reasonable prediction.",
          wrongs: [
            {
              v: 13.5,
              tol: 0.01,
              why: "That is 12 + 1.5: the slope is multiplied by the distance, 1.5 × 8 = 12."
            },
            {
              v: 108,
              tol: 0.01,
              why: "That multiplies (12 + 1.5) by 8. Multiply only the slope by x, then add the intercept."
            },
            {
              v: 12,
              tol: 0.01,
              why: "12 is the intercept, the prediction at 0 km. Add 1.5 × 8."
            }
          ],
          after: 1
        },
        {
          id: "t3u6-l4-x6",
          type: "match",
          q: "Match each regression term to its meaning for the practice data.",
          pairs: [
            [
              "Slope, 4.2",
              "Average change in predicted score for each extra hour",
              "The slope is the rise in ŷ per unit of x, in points per hour."
            ],
            [
              "Intercept, 47.47",
              "The line’s predicted score at 0 hours",
              "The value of ŷ when x = 0, outside the data here."
            ],
            [
              "Residual, −5.07",
              "How far one learner scored below the line",
              "Observed minus predicted for the learner at 3 hours."
            ],
            [
              "R², 0.895",
              "Share of the variation in scores the line accounts for",
              "1 − (sum of squared residuals ÷ total sum of squares)."
            ]
          ],
          after: 2
        },
        {
          id: "t3u6-l4-x5",
          type: "spot",
          q: "Tomás summarizes the practice-hours regression in a report. Tap each sentence that misreads it.",
          ask: "misreads the regression",
          parts: [
            {
              t: "“Each extra hour of weekly practice was associated with about 4.2 more points (95% CI 2.2 to 6.2).”",
              flag: false,
              why: "A careful reading: association, slope with units, and its interval."
            },
            "\n",
            {
              t: "“So making a learner practice one more hour will raise their score by 4.2 points.”",
              flag: true,
              why: "That reads the slope as a cause. Practice hours weren’t assigned, so keener learners may differ in other ways."
            },
            "\n",
            {
              t: "“A learner who practices 20 hours a week should score about 131.”",
              flag: true,
              why: "Extrapolation far outside the data (1 to 6 hours), giving an impossible score on a 100-point test."
            },
            "\n",
            {
              t: "“The line accounts for about 90% of the variation in these six learners’ scores (R² = 0.895).”",
              flag: false,
              why: "A correct description of R², limited to these data."
            },
            "\n",
            {
              t: "“With R² this high, a straight line must be the right model.”",
              flag: true,
              why: "A high R² doesn’t rule out a curve or an influential point; Anscombe’s quartet shows why you check a residual plot."
            },
            "\n",
            {
              t: "“With only six learners, these figures are imprecise.”",
              flag: false,
              why: "True and worth saying: the slope’s interval runs from about 2 to 6 points per hour."
            }
          ],
          after: 3
        }
      ],
      apply: {
        intro: "Fit a line to data of your own. Both tasks **work on a phone**.",
        tasks: [
          {
            t: "A line for your own data (works on a phone, about 25 minutes)",
            how: [
              "Collect 6 to 12 pairs of numbers where one might go with the other: the distance and time of your trips this week, a recipe’s servings and cost, or your phone’s screen time and battery use per day.",
              "In the practice sheet, put x in column A and y in column B. Find SLOPE, INTERCEPT and RSQ, and the residuals as in Your turn 2.",
              "Write the line as ŷ = a + b × x with units, and say what the slope means in one sentence.",
              "Find your largest residual. Is there a reason that point is far from the line?"
            ],
            write: "My x and y… the line… what the slope means… R²… my largest residual…"
          },
          {
            t: "Test the slope in R (works on a phone, about 10 minutes)",
            how: [
              "In the R scratchpad, put your data in `x <- c(…)` and `y <- c(…)`, run `fit <- lm(y ~ x)` and `summary(fit)`.",
              "Find the slope’s standard error and p-value. Write one careful sentence about the slope that avoids claiming a cause."
            ],
            write: "Slope… its standard error… p… my careful sentence…"
          }
        ],
        proof: "A sheet with slope 4.2, intercept 47.47, R² 0.895 and residuals that add up to zero; R’s matching summary; and a line fitted to your own data, described without claiming cause."
      }
    },
    {
      id: "t3u6-l5",
      title: "Errors and power: how tests go wrong",
      minutes: 95,
      hook: {
        q: "A small study (20 people per group) tests a treatment that really works, with a medium-sized effect. What is the chance that it finds a “significant” result at p < 0.05?",
        options: [
          "About 95%",
          "About 80%",
          "About 34%",
          "About 5%"
        ],
        answer: 2,
        reveal: "**About 34%.** A real effect is no guarantee of a small p-value. With 20 per group, two studies in three miss a medium effect. This lesson covers the two ways a test can be wrong, what power is, and why small studies that do find something tend to exaggerate it."
      },
      goals: [
        "Name type I and type II errors in a real decision, and say what controls each",
        "Describe how p-values behave when there is, and isn’t, a real effect",
        "Explain power, what raises it, and why it must be planned before a study",
        "Explain why underpowered studies exaggerate the effects they do find"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 9, Section 9.2 “Outcomes and the Type I and Type II Errors”"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.3.3 “Decision errors”; Chapter 7, Section 7.4 “Power calculations for a difference of means”"
        }
      ],
      learn: [
        {
          h: "Two ways to be wrong",
          body: [
            {
              lead: "A test makes a yes-or-no decision from noisy data, so it can be wrong in two different ways."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 80 minutes of practice. Everything **works on a phone**.",
            "Think of a smoke alarm. H₀ is “there is no fire”. A false alarm while you make toast is one kind of error; staying silent during a real fire is the other.",
            {
              table: [
                [
                  "",
                  "H₀ is actually true",
                  "H₀ is actually false"
                ],
                [
                  "Reject H₀ (“significant”)",
                  "**Type I error** (false alarm)",
                  "Correct: a real effect found"
                ],
                [
                  "Don’t reject H₀",
                  "Correct: no false alarm",
                  "**Type II error** (a miss)"
                ]
              ]
            },
            {
              list: [
                "A [[type-i-error|type I error]] rejects a true H₀. If H₀ is true and the test’s assumptions hold, its probability is α, the significance level you chose (usually 0.05).",
                "A [[type-ii-error|type II error]] fails to reject a false H₀. Its probability is called β (“beta”). It depends on how big the real effect is, how much data you have and how noisy the data are.",
                "[[statistical-power|Power]] = 1 − β: the probability of detecting an effect of a given size if it exists."
              ]
            },
            "Lowering α to 0.01 makes false alarms rarer, but misses more common, for the same data. Which error is worse depends on the situation. A false alarm about a new medicine’s benefit can harm patients. A missed fault in aircraft parts can be a disaster.",
            {
              warn: "α is not “the chance that a significant result is a false alarm”. That chance also depends on how many of the tested ideas were true to begin with, and on power. It is the same base-rate logic as medical screening tests in Unit 1 ([[base-rate|base rates]], {{base-rates}})."
            },
            {
              h: "Your turn 1 · works on a phone · about 8 minutes"
            },
            "A research field tests 1,000 ideas. 900 of them are wrong (H₀ true) and 100 are right. Each test uses α = 0.05 and has 50% power. In the Formula Lab practice sheet (or with a calculator), work out:",
            {
              lab: "practice",
              t: "Your turn 1: false alarms and real finds (Formula Lab practice sheet)"
            },
            {
              ex: "a) How many false alarms?        =0.05*900\nb) How many real effects found?   =0.5*100\nc) Of all the significant results, what share are false alarms?",
              label: "Your turn 1",
              mono: true
            },
            "Write down your three answers. They are on the next card."
          ]
        },
        {
          h: "What p-values look like when nothing is going on",
          body: [
            {
              h: "Answers to Your turn 1"
            },
            {
              ex: "a) 0.05 × 900 = 45 false alarms\nb) 0.5 × 100  = 50 real effects found\nc) 45 ÷ (45 + 50) = 0.47: almost half of the\n   significant results are false alarms",
              label: "Answers",
              mono: true
            },
            "Each test had only a 5% false-alarm rate, yet 47% of the “discoveries” were false. Wrong ideas were common and power was low, so false alarms made up a big share of the hits.",
            "A simulation shows how p-values behave. We ran 10,000 imaginary studies comparing two groups of 20 people with **no real difference**, and 10,000 with a real, medium difference: half an SD, called Cohen’s d = 0.5 (see [[effect-size|effect size]]).",
            {
              fig: "<svg viewBox=\"0 0 340 362\"><text x=\"8\" y=\"40\">No real effect</text><text class=\"s\" x=\"332\" y=\"40\" text-anchor=\"end\">5.1% below 0.05</text><rect class=\"d-rose\" x=\"20\" y=\"136.3\" width=\"15\" height=\"13.7\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"35\" y=\"136.6\" width=\"15\" height=\"13.4\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"50\" y=\"135.9\" width=\"15\" height=\"14.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"65\" y=\"136.3\" width=\"15\" height=\"13.7\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"80\" y=\"136.3\" width=\"15\" height=\"13.7\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"95\" y=\"136.6\" width=\"15\" height=\"13.4\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"110\" y=\"136.7\" width=\"15\" height=\"13.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"125\" y=\"135.9\" width=\"15\" height=\"14.1\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"140\" y=\"137.8\" width=\"15\" height=\"12.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"155\" y=\"137\" width=\"15\" height=\"13\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"170\" y=\"136.2\" width=\"15\" height=\"13.8\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"185\" y=\"136.8\" width=\"15\" height=\"13.2\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"200\" y=\"136.6\" width=\"15\" height=\"13.4\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"215\" y=\"137.4\" width=\"15\" height=\"12.6\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"230\" y=\"136.5\" width=\"15\" height=\"13.5\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"245\" y=\"137.1\" width=\"15\" height=\"12.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"260\" y=\"136.7\" width=\"15\" height=\"13.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"275\" y=\"137.1\" width=\"15\" height=\"12.9\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"290\" y=\"136.7\" width=\"15\" height=\"13.3\" stroke-width=\"1\"/><rect class=\"d-sage\" x=\"305\" y=\"136.8\" width=\"15\" height=\"13.2\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M20 150 L320 150\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M20 150 L20 154\" stroke-width=\"1\"/><text class=\"s\" x=\"20\" y=\"167\" text-anchor=\"middle\">0</text><path class=\"d-ink\" d=\"M95 150 L95 154\" stroke-width=\"1\"/><text class=\"s\" x=\"95\" y=\"167\" text-anchor=\"middle\">0.2</text><path class=\"d-ink\" d=\"M170 150 L170 154\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"167\" text-anchor=\"middle\">0.5</text><path class=\"d-ink\" d=\"M245 150 L245 154\" stroke-width=\"1\"/><text class=\"s\" x=\"245\" y=\"167\" text-anchor=\"middle\">0.8</text><path class=\"d-ink\" d=\"M320 150 L320 154\" stroke-width=\"1\"/><text class=\"s\" x=\"320\" y=\"167\" text-anchor=\"middle\">1</text><text x=\"8\" y=\"200\">Real effect, d = 0.5</text><text class=\"s\" x=\"332\" y=\"200\" text-anchor=\"end\">33.5% below 0.05</text><rect class=\"d-rose\" x=\"20\" y=\"220.6\" width=\"15\" height=\"89.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"35\" y=\"277\" width=\"15\" height=\"33\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"50\" y=\"287.3\" width=\"15\" height=\"22.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"65\" y=\"292.2\" width=\"15\" height=\"17.8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"80\" y=\"296.4\" width=\"15\" height=\"13.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"95\" y=\"298.1\" width=\"15\" height=\"11.9\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"110\" y=\"300.4\" width=\"15\" height=\"9.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"125\" y=\"301.5\" width=\"15\" height=\"8.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"140\" y=\"302\" width=\"15\" height=\"8\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"155\" y=\"303.6\" width=\"15\" height=\"6.4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"170\" y=\"304.3\" width=\"15\" height=\"5.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"185\" y=\"304.3\" width=\"15\" height=\"5.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"200\" y=\"305.3\" width=\"15\" height=\"4.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"215\" y=\"305.4\" width=\"15\" height=\"4.6\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"230\" y=\"305.3\" width=\"15\" height=\"4.7\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"245\" y=\"305.5\" width=\"15\" height=\"4.5\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"260\" y=\"305.8\" width=\"15\" height=\"4.2\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"275\" y=\"306\" width=\"15\" height=\"4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"290\" y=\"306\" width=\"15\" height=\"4\" stroke-width=\"1\"/><rect class=\"d-lup\" x=\"305\" y=\"306.4\" width=\"15\" height=\"3.6\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M20 310 L320 310\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M20 310 L20 314\" stroke-width=\"1\"/><text class=\"s\" x=\"20\" y=\"327\" text-anchor=\"middle\">0</text><path class=\"d-ink\" d=\"M95 310 L95 314\" stroke-width=\"1\"/><text class=\"s\" x=\"95\" y=\"327\" text-anchor=\"middle\">0.2</text><path class=\"d-ink\" d=\"M170 310 L170 314\" stroke-width=\"1\"/><text class=\"s\" x=\"170\" y=\"327\" text-anchor=\"middle\">0.5</text><path class=\"d-ink\" d=\"M245 310 L245 314\" stroke-width=\"1\"/><text class=\"s\" x=\"245\" y=\"327\" text-anchor=\"middle\">0.8</text><path class=\"d-ink\" d=\"M320 310 L320 314\" stroke-width=\"1\"/><text class=\"s\" x=\"320\" y=\"327\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"170\" y=\"352\" text-anchor=\"middle\">p-value (shaded: below 0.05)</text></svg>",
              alt: "Two histograms of p-values from 0 to 1 on the same scale. Top, no real effect: twenty bars of almost equal, low height, a flat distribution; 5.1% of p-values are below 0.05. Bottom, real effect d equals 0.5 with 20 per group: a tall first bar below 0.05 holding 33.5% of studies, then bars decreasing steadily to the right.",
              cap: "10,000 simulated studies per panel (Welch t-tests on two groups of 20, computed in Python). Shaded bars: p below 0.05."
            },
            {
              list: [
                "**With no effect, p-values are spread evenly** between 0 and 1. A p of 0.04 is exactly as likely as 0.54 or 0.94. About 5% fall below 0.05, which is what α promises: 5.1% here.",
                "**With a real effect, small p-values become more common**, but they are not guaranteed. Here only 33.5% of studies reached p < 0.05; two-thirds of them missed a real effect.",
                "So a single p-value near 0.05 is weak evidence on its own, and a non-significant result from a small study tells you very little."
              ]
            },
            {
              h: "Your turn 2 · works on a phone · about 10 minutes"
            },
            "Run 1,000 such studies yourself. `rnorm(20)` draws 20 random values from a normal curve with mean 0 and SD 1 (one group). `t.test(…)$p.value` keeps only the p-value of Lesson 6’s test.",
            {
              code: "set.seed(6)\np <- replicate(1000, t.test(rnorm(20), rnorm(20))$p.value)\nmean(p < 0.05)\nhist(p)",
              lang: "r",
              label: "1,000 studies with no real effect"
            },
            "In the R scratchpad, delete what is there, type the four lines and run them. Then change the second group to `rnorm(20, mean = 0.5)`, a real effect of half an SD, and run again.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              ex: "No effect:      [1] 0.06\n                (a flat histogram)\nEffect d = 0.5: [1] 0.331",
              label: "Expected output",
              mono: true
            },
            "With no effect, 6% of the 1,000 studies were “significant”: close to 5%, as α promises. With a real effect, only 33% were."
          ]
        },
        {
          h: "Power: the chance of finding a real effect",
          body: [
            "Power is set mostly by four things: the true **effect size**, the **sample size**, the **noise** (the SD of the measurements) and **α**. A paired design, which removes person-to-person noise (Lesson 7), can raise it too.",
            {
              fig: "<svg viewBox=\"0 0 340 266\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Power at α = 0.05 (two groups)</text><path class=\"d-ink\" d=\"M44 216 L320 216\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M44 216 L44 46\" stroke-width=\"1.5\"/><text class=\"s\" x=\"38\" y=\"220\" text-anchor=\"end\">0</text><text class=\"s\" x=\"38\" y=\"186\" text-anchor=\"end\">0.2</text><text class=\"s\" x=\"38\" y=\"152\" text-anchor=\"end\">0.4</text><text class=\"s\" x=\"38\" y=\"118\" text-anchor=\"end\">0.6</text><text class=\"s\" x=\"38\" y=\"84\" text-anchor=\"end\">0.8</text><text class=\"s\" x=\"38\" y=\"50\" text-anchor=\"end\">1</text><path class=\"d-soft\" d=\"M44 80 L320 80\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text class=\"s\" x=\"44\" y=\"233\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"113\" y=\"233\" text-anchor=\"middle\">50</text><text class=\"s\" x=\"182\" y=\"233\" text-anchor=\"middle\">100</text><text class=\"s\" x=\"251\" y=\"233\" text-anchor=\"middle\">150</text><text class=\"s\" x=\"320\" y=\"233\" text-anchor=\"middle\">200</text><path class=\"d-ink\" fill=\"none\" d=\"M50.9 181.9 L52.3 175 L53.7 168.3 L55 161.6 L56.4 155.1 L57.8 148.8 L59.2 142.7 L60.6 136.8 L61.9 131.1 L63.3 125.7 L64.7 120.5 L66.1 115.5 L67.5 110.8 L68.8 106.3 L70.2 102.1 L71.6 98.1 L73 94.4 L74.4 90.8 L75.7 87.5 L77.1 84.4 L78.5 81.5 L79.9 78.7 L81.3 76.2 L82.6 73.8 L84 71.6 L85.4 69.6 L86.8 67.7 L88.2 65.9 L89.5 64.3 L90.9 62.7 L92.3 61.3 L93.7 60.1 L95.1 58.9 L96.4 57.8 L97.8 56.8 L99.2 55.8 L100.6 55 L102 54.2 L103.3 53.5 L104.7 52.8 L106.1 52.2 L107.5 51.6 L108.9 51.1 L110.2 50.7 L111.6 50.3 L113 49.9 L114.4 49.5 L115.8 49.2 L117.1 48.9 L118.5 48.6 L119.9 48.4 L121.3 48.2 L122.7 48 L124 47.8 L125.4 47.6 L126.8 47.4 L128.2 47.3 L129.6 47.2 L130.9 47.1 L132.3 47 L133.7 46.9 L135.1 46.8 L136.5 46.7 L137.8 46.6 L139.2 46.6 L140.6 46.5 L142 46.5 L143.4 46.4 L144.7 46.4 L146.1 46.3 L147.5 46.3 L148.9 46.3 L150.3 46.3 L151.6 46.2 L153 46.2 L154.4 46.2 L155.8 46.2 L157.2 46.1 L158.5 46.1 L159.9 46.1 L161.3 46.1 L162.7 46.1 L164.1 46.1 L165.4 46.1 L166.8 46.1 L168.2 46.1 L169.6 46.1 L171 46 L172.3 46 L173.7 46 L175.1 46 L176.5 46 L177.9 46 L179.2 46 L180.6 46 L182 46 L183.4 46 L184.8 46 L186.1 46 L187.5 46 L188.9 46 L190.3 46 L191.7 46 L193 46 L194.4 46 L195.8 46 L197.2 46 L198.6 46 L199.9 46 L201.3 46 L202.7 46 L204.1 46 L205.5 46 L206.8 46 L208.2 46 L209.6 46 L211 46 L212.4 46 L213.7 46 L215.1 46 L216.5 46 L217.9 46 L219.3 46 L220.6 46 L222 46 L223.4 46 L224.8 46 L226.2 46 L227.5 46 L228.9 46 L230.3 46 L231.7 46 L233.1 46 L234.4 46 L235.8 46 L237.2 46 L238.6 46 L240 46 L241.3 46 L242.7 46 L244.1 46 L245.5 46 L246.9 46 L248.2 46 L249.6 46 L251 46 L252.4 46 L253.8 46 L255.1 46 L256.5 46 L257.9 46 L259.3 46 L260.7 46 L262 46 L263.4 46 L264.8 46 L266.2 46 L267.6 46 L268.9 46 L270.3 46 L271.7 46 L273.1 46 L274.5 46 L275.8 46 L277.2 46 L278.6 46 L280 46 L281.4 46 L282.7 46 L284.1 46 L285.5 46 L286.9 46 L288.3 46 L289.6 46 L291 46 L292.4 46 L293.8 46 L295.2 46 L296.5 46 L297.9 46 L299.3 46 L300.7 46 L302.1 46 L303.4 46 L304.8 46 L306.2 46 L307.6 46 L309 46 L310.3 46 L311.7 46 L313.1 46 L314.5 46 L315.9 46 L317.2 46 L318.6 46 L320 46\" stroke-width=\"2.5\"/><text class=\"s\" x=\"320\" y=\"40\" text-anchor=\"end\">d = 0.8</text><path class=\"d-soft\" fill=\"none\" d=\"M50.9 197.7 L52.3 195.1 L53.7 192.4 L55 189.8 L56.4 187.2 L57.8 184.5 L59.2 181.9 L60.6 179.3 L61.9 176.6 L63.3 174 L64.7 171.4 L66.1 168.8 L67.5 166.2 L68.8 163.6 L70.2 161.1 L71.6 158.6 L73 156 L74.4 153.6 L75.7 151.1 L77.1 148.7 L78.5 146.3 L79.9 143.9 L81.3 141.6 L82.6 139.3 L84 137 L85.4 134.8 L86.8 132.6 L88.2 130.4 L89.5 128.2 L90.9 126.1 L92.3 124.1 L93.7 122.1 L95.1 120.1 L96.4 118.1 L97.8 116.2 L99.2 114.3 L100.6 112.5 L102 110.7 L103.3 108.9 L104.7 107.2 L106.1 105.5 L107.5 103.8 L108.9 102.2 L110.2 100.6 L111.6 99 L113 97.5 L114.4 96 L115.8 94.6 L117.1 93.2 L118.5 91.8 L119.9 90.5 L121.3 89.1 L122.7 87.9 L124 86.6 L125.4 85.4 L126.8 84.2 L128.2 83 L129.6 81.9 L130.9 80.8 L132.3 79.8 L133.7 78.7 L135.1 77.7 L136.5 76.7 L137.8 75.8 L139.2 74.8 L140.6 73.9 L142 73 L143.4 72.2 L144.7 71.3 L146.1 70.5 L147.5 69.7 L148.9 69 L150.3 68.2 L151.6 67.5 L153 66.8 L154.4 66.1 L155.8 65.5 L157.2 64.8 L158.5 64.2 L159.9 63.6 L161.3 63 L162.7 62.5 L164.1 61.9 L165.4 61.4 L166.8 60.9 L168.2 60.4 L169.6 59.9 L171 59.4 L172.3 58.9 L173.7 58.5 L175.1 58.1 L176.5 57.7 L177.9 57.3 L179.2 56.9 L180.6 56.5 L182 56.1 L183.4 55.8 L184.8 55.4 L186.1 55.1 L187.5 54.8 L188.9 54.5 L190.3 54.2 L191.7 53.9 L193 53.6 L194.4 53.3 L195.8 53.1 L197.2 52.8 L198.6 52.6 L199.9 52.4 L201.3 52.1 L202.7 51.9 L204.1 51.7 L205.5 51.5 L206.8 51.3 L208.2 51.1 L209.6 50.9 L211 50.7 L212.4 50.6 L213.7 50.4 L215.1 50.2 L216.5 50.1 L217.9 49.9 L219.3 49.8 L220.6 49.6 L222 49.5 L223.4 49.4 L224.8 49.3 L226.2 49.1 L227.5 49 L228.9 48.9 L230.3 48.8 L231.7 48.7 L233.1 48.6 L234.4 48.5 L235.8 48.4 L237.2 48.3 L238.6 48.2 L240 48.1 L241.3 48.1 L242.7 48 L244.1 47.9 L245.5 47.8 L246.9 47.8 L248.2 47.7 L249.6 47.6 L251 47.6 L252.4 47.5 L253.8 47.5 L255.1 47.4 L256.5 47.3 L257.9 47.3 L259.3 47.2 L260.7 47.2 L262 47.1 L263.4 47.1 L264.8 47.1 L266.2 47 L267.6 47 L268.9 46.9 L270.3 46.9 L271.7 46.9 L273.1 46.8 L274.5 46.8 L275.8 46.8 L277.2 46.7 L278.6 46.7 L280 46.7 L281.4 46.7 L282.7 46.6 L284.1 46.6 L285.5 46.6 L286.9 46.6 L288.3 46.5 L289.6 46.5 L291 46.5 L292.4 46.5 L293.8 46.5 L295.2 46.4 L296.5 46.4 L297.9 46.4 L299.3 46.4 L300.7 46.4 L302.1 46.4 L303.4 46.3 L304.8 46.3 L306.2 46.3 L307.6 46.3 L309 46.3 L310.3 46.3 L311.7 46.3 L313.1 46.3 L314.5 46.2 L315.9 46.2 L317.2 46.2 L318.6 46.2 L320 46.2\" stroke-width=\"2.5\" stroke-dasharray=\"6 3\"/><text class=\"s\" x=\"320\" y=\"67.6\" text-anchor=\"end\">d = 0.5</text><path class=\"d-ink\" fill=\"none\" d=\"M50.9 206 L52.3 205.6 L53.7 205.2 L55 204.8 L56.4 204.4 L57.8 204 L59.2 203.6 L60.6 203.2 L61.9 202.8 L63.3 202.4 L64.7 202 L66.1 201.5 L67.5 201.1 L68.8 200.7 L70.2 200.3 L71.6 199.9 L73 199.5 L74.4 199.1 L75.7 198.7 L77.1 198.3 L78.5 197.9 L79.9 197.5 L81.3 197.1 L82.6 196.6 L84 196.2 L85.4 195.8 L86.8 195.4 L88.2 195 L89.5 194.6 L90.9 194.2 L92.3 193.8 L93.7 193.3 L95.1 192.9 L96.4 192.5 L97.8 192.1 L99.2 191.7 L100.6 191.3 L102 190.8 L103.3 190.4 L104.7 190 L106.1 189.6 L107.5 189.2 L108.9 188.8 L110.2 188.3 L111.6 187.9 L113 187.5 L114.4 187.1 L115.8 186.7 L117.1 186.2 L118.5 185.8 L119.9 185.4 L121.3 185 L122.7 184.6 L124 184.1 L125.4 183.7 L126.8 183.3 L128.2 182.9 L129.6 182.5 L130.9 182 L132.3 181.6 L133.7 181.2 L135.1 180.8 L136.5 180.4 L137.8 179.9 L139.2 179.5 L140.6 179.1 L142 178.7 L143.4 178.3 L144.7 177.8 L146.1 177.4 L147.5 177 L148.9 176.6 L150.3 176.2 L151.6 175.7 L153 175.3 L154.4 174.9 L155.8 174.5 L157.2 174.1 L158.5 173.6 L159.9 173.2 L161.3 172.8 L162.7 172.4 L164.1 172 L165.4 171.6 L166.8 171.1 L168.2 170.7 L169.6 170.3 L171 169.9 L172.3 169.5 L173.7 169.1 L175.1 168.7 L176.5 168.2 L177.9 167.8 L179.2 167.4 L180.6 167 L182 166.6 L183.4 166.2 L184.8 165.8 L186.1 165.4 L187.5 164.9 L188.9 164.5 L190.3 164.1 L191.7 163.7 L193 163.3 L194.4 162.9 L195.8 162.5 L197.2 162.1 L198.6 161.7 L199.9 161.3 L201.3 160.9 L202.7 160.5 L204.1 160.1 L205.5 159.7 L206.8 159.2 L208.2 158.8 L209.6 158.4 L211 158 L212.4 157.6 L213.7 157.2 L215.1 156.8 L216.5 156.4 L217.9 156 L219.3 155.6 L220.6 155.2 L222 154.9 L223.4 154.5 L224.8 154.1 L226.2 153.7 L227.5 153.3 L228.9 152.9 L230.3 152.5 L231.7 152.1 L233.1 151.7 L234.4 151.3 L235.8 150.9 L237.2 150.5 L238.6 150.1 L240 149.8 L241.3 149.4 L242.7 149 L244.1 148.6 L245.5 148.2 L246.9 147.8 L248.2 147.4 L249.6 147.1 L251 146.7 L252.4 146.3 L253.8 145.9 L255.1 145.5 L256.5 145.2 L257.9 144.8 L259.3 144.4 L260.7 144 L262 143.6 L263.4 143.3 L264.8 142.9 L266.2 142.5 L267.6 142.1 L268.9 141.8 L270.3 141.4 L271.7 141 L273.1 140.7 L274.5 140.3 L275.8 139.9 L277.2 139.6 L278.6 139.2 L280 138.8 L281.4 138.5 L282.7 138.1 L284.1 137.7 L285.5 137.4 L286.9 137 L288.3 136.7 L289.6 136.3 L291 135.9 L292.4 135.6 L293.8 135.2 L295.2 134.9 L296.5 134.5 L297.9 134.2 L299.3 133.8 L300.7 133.4 L302.1 133.1 L303.4 132.7 L304.8 132.4 L306.2 132 L307.6 131.7 L309 131.4 L310.3 131 L311.7 130.7 L313.1 130.3 L314.5 130 L315.9 129.6 L317.2 129.3 L318.6 128.9 L320 128.6\" stroke-width=\"2.5\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"320\" y=\"154.6\" text-anchor=\"end\">d = 0.2</text><circle class=\"d-inkf\" cx=\"132.3\" cy=\"79.7\" r=\"4\"/><text class=\"s\" x=\"140.3\" y=\"95.7\">64 per group: 80%</text><text class=\"s\" x=\"182\" y=\"256\" text-anchor=\"middle\">people in each group</text></svg>",
              alt: "A line chart of power from 0 to 1 against people in each group from 0 to 200, for three effect sizes. The solid curve for d equals 0.8 rises steeply to nearly 1 by about 50 per group. The dashed curve for d equals 0.5 reaches 0.8 at 64 per group, marked with a dot. The dotted curve for d equals 0.2 rises slowly to only about 0.5 at 200 per group. A dashed horizontal line marks 0.8.",
              cap: "Power of a two-sided, two-sample t-test at α = 0.05, by effect size (computed with Python’s statsmodels; R’s power.t.test agrees)."
            },
            {
              table: [
                [
                  "True effect (d)",
                  "Per group for 80% power",
                  "Power with 20 per group"
                ],
                [
                  "0.8 (large)",
                  "26",
                  "69%"
                ],
                [
                  "0.5 (medium)",
                  "64",
                  "34%"
                ],
                [
                  "0.2 (small)",
                  "394",
                  "9%"
                ]
              ]
            }
          ]
        },
        {
          h: "Planning a sample size",
          body: [
            "The usual target is 80% power, a convention (like α = 0.05) rather than a law. Researchers do a **power analysis** before collecting data: they choose the smallest effect worth detecting, estimate the SD and work out the sample size. In R, `power.t.test()` does this:",
            {
              code: "power.t.test(power = 0.8, delta = 0.5, sd = 1)",
              lang: "r",
              label: "Sample size for 80% power"
            },
            {
              ex: "     Two-sample t test power calculation \n\n              n = 63.76576\n          delta = 0.5\n             sd = 1\n      sig.level = 0.05\n          power = 0.8\n    alternative = two.sided\n\nNOTE: n is number in *each* group",
              label: "Output",
              mono: true
            },
            "`delta` is the difference you want to detect and `sd` the SD of the measurements: 0.5 and 1 make d = 0.5. Round n up: 64 people in each group.",
            {
              h: "Your turn 3 · works on a phone · about 6 minutes"
            },
            "In the R scratchpad, run the line above. Then change `delta = 0.5` to `delta = 0.2`, and then to `delta = 0.8`. Write down n each time.",
            {
              ex: "delta = 0.2:  n = 393.4067\ndelta = 0.8:  n = 25.52463",
              label: "Expected n",
              mono: true
            },
            "A small effect needs about 394 people per group; a large one only 26. Small effects need large studies.",
            {
              tip: "Power calculations need an effect size *before* the study. Using the effect a study happened to find afterwards (“observed power”) adds nothing: it is only the p-value in another form."
            }
          ]
        },
        {
          h: "Low power exaggerates",
          body: [
            "Underpowered studies don’t only miss effects. When they *do* reach significance, they tend to overstate the effect. In a small, noisy study, only unusually large estimates cross the line.",
            {
              ex: "True effect in every simulated study: d = 0.5\n\n20 per group: 33.5% significant;\n  average estimated difference among those:\n  0.83 SD\n64 per group: 80.3% significant;\n  average estimated difference among those:\n  0.56 SD",
              label: "Simulation (10,000 studies each)",
              mono: true
            },
            {
              h: "Your turn 4 · works on a phone · about 3 minutes"
            },
            "How much too big are the significant estimates? In the practice sheet, type `=0.83/0.5-1` and `=0.56/0.5-1`. Show both cells as **Percent** (the **Show as** menu).",
            {
              ex: "66%\n12%",
              label: "Expected result",
              mono: true
            },
            "With 20 per group, the significant results overstated the true effect by 66% on average; with 64 per group, by only 12%. This is sometimes called the **winner’s curse**. Journals prefer significant results ([[publication-bias]]). Together with the winner’s curse, that means the published record can hold many inflated effects. They shrink when someone repeats the study ([[replication]]). Research Skills Unit 3 looks at this pattern in published papers ({{reading-results}})."
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l5-x1",
          type: "sort",
          q: "Each statement describes a mistake. Is it a type I error (false alarm) or a type II error (a miss)?",
          buckets: [
            "Type I error",
            "Type II error"
          ],
          items: [
            {
              t: "A trial concludes that a supplement improves memory, but in truth it does nothing",
              b: 0,
              why: "H₀ (no effect) was true and was rejected: a false alarm."
            },
            {
              t: "A small study finds “no significant difference” for a teaching method that really does help",
              b: 1,
              why: "H₀ was false but wasn’t rejected: a miss, typical of low power."
            },
            {
              t: "A spam filter (H₀: this message is genuine) moves a friend’s real email to the spam folder",
              b: 0,
              why: "It rejected a true H₀: a false alarm."
            },
            {
              t: "A quality check (H₀: this batch is fine) passes a batch that is actually faulty",
              b: 1,
              why: "It failed to reject a false H₀: a miss."
            },
            {
              t: "An A/B test declares a new button design better when it isn’t",
              b: 0,
              why: "A false alarm: no real difference, but significance was declared."
            },
            {
              t: "A smoke alarm stays silent during a real fire",
              b: 1,
              why: "H₀ (“no fire”) was false and the alarm didn’t reject it."
            }
          ],
          after: 0
        },
        {
          id: "t3u6-l5-x2",
          type: "number",
          q: "1,000 studies are run where there is no effect, each producing a p-value from a valid test. About how many of the p-values will lie between 0.90 and 1.00?",
          answer: 100,
          tol: 5,
          unit: "studies",
          why: "When H₀ is true, p-values are spread evenly from 0 to 1. The interval 0.90 to 1.00 is a tenth of that range, so about 1,000 × 0.10 = 100 studies.",
          wrongs: [
            {
              v: 0,
              tol: 0,
              why: "Large p-values aren’t rare when there is no effect. They are exactly as common as small ones."
            },
            {
              v: 50,
              tol: 3,
              why: "50 is the number expected *below 0.05* (5%). The range 0.90 to 1.00 is 10% wide, so expect about 100."
            },
            {
              v: 900,
              tol: 10,
              why: "That would be the number between 0 and 0.90. The question asks about the top tenth of the range."
            }
          ],
          after: 1
        },
        {
          id: "t3u6-l5-x3",
          type: "mcq",
          q: "Which changes would increase a study’s power to detect a real difference? Choose all that apply.",
          options: [
            {
              t: "Recruiting more people",
              ok: true,
              why: "Bigger samples shrink the standard error, so a real difference stands out more."
            },
            {
              t: "Using a more precise measurement, so scores are less noisy",
              ok: true,
              why: "Less noise means a smaller SD, so the same difference is a bigger standardized effect."
            },
            {
              t: "Using a paired design where it fits, measuring the same people twice",
              ok: true,
              why: "Pairing removes person-to-person differences, as in Lesson 7."
            },
            {
              t: "Using a stricter significance level, α = 0.01 instead of 0.05",
              why: "A stricter α makes false alarms rarer but misses more common: power goes down."
            },
            {
              t: "Calculating power after the study from the effect it found",
              why: "That changes nothing about the study; “observed power” is just the p-value in another form."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l5-x8",
          type: "number",
          q: "A study design has 34% power to detect a real effect. If 50 independent studies with this design were run, about how many would **miss** the effect (not reach p < 0.05)?",
          answer: 33,
          tol: 0.5,
          unit: "studies",
          why: "The chance of a miss is β = 1 − power = 1 − 0.34 = 0.66. Expect about 0.66 × 50 = 33 misses, and only about 17 significant results.",
          wrongs: [
            {
              v: 17,
              tol: 0.5,
              why: "17 is the number that would **find** the effect (0.34 × 50). A miss happens with probability 1 − 0.34 = 0.66."
            },
            {
              v: 2.5,
              tol: 0.1,
              why: "That uses α (0.05 × 50). α is the false-alarm rate when H₀ is true; here the effect is real, so misses depend on power."
            },
            {
              v: 66,
              tol: 0.5,
              why: "66 is the percentage of misses. Of 50 studies, that is 0.66 × 50 = 33."
            }
          ],
          after: 2
        },
        {
          id: "t3u6-l5-x6",
          type: "mcq",
          q: "Fatima reads that a small study (15 people per group) found a “surprisingly large” significant effect of a brain-training game. A later study with 200 per group finds an effect a third as big. Which explanation fits best?",
          options: [
            {
              t: "In small studies, only unusually large estimates reach significance, so significant small-study effects tend to be exaggerated",
              ok: true,
              why: "This is the winner’s curse shown in the simulation: at 20 per group, significant estimates averaged 66% too big."
            },
            {
              t: "The second study must have been done wrongly",
              why: "Shrinking effects in larger studies are exactly what statistics predicts after a significance filter. Nothing suggests an error."
            },
            {
              t: "Larger studies always find smaller effects, whatever the truth",
              why: "A large study estimates the true effect more precisely; it shrinks only an inflated estimate, not a real one."
            },
            {
              t: "The first study had too much power",
              why: "The opposite: with 15 per group it had low power, which is what causes the exaggeration."
            }
          ],
          after: 4
        }
      ],
      apply: {
        intro: "See power at work, then plan a study. Both tasks **work on a phone**.",
        tasks: [
          {
            t: "Power by simulation (works on a phone, about 20 minutes)",
            how: [
              "In the R scratchpad, run the p-value simulation from Your turn 2 with a real effect (`rnorm(20, mean = 0.5)`), but with 64 people per group: change both `20`s to `64`.",
              "`mean(p < 0.05)` should now be close to 0.80, the power the table gives for 64 per group. (With `set.seed(6)` you get 0.791.)",
              "Then try 10 per group (with `set.seed(6)`: 0.2). Write down the three shares (10, 20 and 64 per group) and describe the pattern in a sentence."
            ],
            write: "Share significant with 10, 20 and 64 per group… my sentence…"
          },
          {
            t: "Plan a sample size (works on a phone, about 15 minutes)",
            how: [
              "Imagine you want to test whether a new study app raises quiz scores. Scores have an SD of about 12 points, and a gain of 4 points would matter.",
              "In the R scratchpad, run `power.t.test(power = 0.8, delta = 4, sd = 12)`. Round n up. (You should get about 143 per group.)",
              "Write one sentence explaining why a study of 20 per group would be a poor plan here."
            ],
            write: "n per group… my sentence…"
          }
        ],
        proof: "Simulated shares of significant studies with no effect (about 0.05) and with d = 0.5 at 20 and 64 per group (about 0.33 and 0.80), and a planned sample size for the quiz study (about 143 per group)."
      }
    },
    {
      id: "t3u6-l11",
      title: "Many tests: false alarms and corrections",
      minutes: 90,
      hook: {
        q: "A researcher tests 20 different outcomes. In truth, none of them has any real effect. Each test uses p < 0.05. What is the chance that at least one comes out “statistically significant”?",
        options: [
          "5%",
          "About 25%",
          "About 64%",
          "100%"
        ],
        answer: 2,
        reveal: "**About 64%.** Each test has a 95% chance of (correctly) not being significant, so all 20 stay quiet with probability 0.95²⁰ ≈ 0.36, if the tests are independent. That leaves about a 64% chance of at least one false alarm. This lesson shows how to correct for running many tests."
      },
      goals: [
        "Work out the chance of at least one false alarm across many tests",
        "Apply the Bonferroni and Holm corrections",
        "Apply the Benjamini–Hochberg method, and say when to control the false discovery rate instead"
      ],
      read: [
        {
          book: "openintro",
          where: "Chapter 7, Section 7.5.6 “Multiple comparisons and controlling Type 1 Error rate”"
        },
        {
          book: "ostat",
          where: "Background reading: Chapter 9, Section 9.2 “Outcomes and the Type I and Type II Errors”"
        }
      ],
      learn: [
        {
          h: "Many tests, many false alarms",
          body: [
            {
              lead: "Each test at α = 0.05 has a 5% false-alarm rate when H₀ is true. Run many, and the chances add up."
            },
            "**Time for this lesson:** about 15 minutes of reading and about 75 minutes of practice. Everything **works on a phone**.",
            "If m independent tests all have true null hypotheses, the chance that none is significant is 0.95 × 0.95 × … (m times) = 0.95ᵐ. So the probability of **at least one** false alarm is 1 − 0.95ᵐ:",
            {
              table: [
                [
                  "Tests (m)",
                  "Chance of at least one false alarm"
                ],
                [
                  "1",
                  "5%"
                ],
                [
                  "5",
                  "22.6%"
                ],
                [
                  "10",
                  "40.1%"
                ],
                [
                  "20",
                  "64.2%"
                ],
                [
                  "100",
                  "99.4%"
                ]
              ]
            },
            "This probability, across a set of tests, is the [[family-wise-error-rate|family-wise error rate]] (FWER). Multiple testing creeps in without notice. A study may have many outcomes, many subgroups (“it worked for women over 50”) or many time points. Or someone tries many ways of analyzing the same data until one gives p < 0.05. That last habit is [[p-hacking]] ({{questionable-research-practices}}).",
            {
              h: "Your turn 1 · works on a phone · about 6 minutes"
            },
            "In the Formula Lab practice sheet, type these in three cells. `^` means “to the power of”: `0.95^10` is 0.95 multiplied by itself 10 times.",
            {
              lab: "practice",
              t: "Your turn 1: the family-wise error rate (Formula Lab practice sheet)"
            },
            {
              ex: "=1-0.95^10\n=1-0.95^20\n=1-0.95^100",
              label: "Type these",
              mono: true
            },
            {
              ex: "0.401263…\n0.641514…\n0.994079…",
              label: "Expected result",
              mono: true
            },
            {
              h: "Your turn 2 · works on a phone · about 8 minutes"
            },
            "When H₀ is true, a valid test’s p-value is equally likely to be anywhere from 0 to 1 (Lesson 10). So `runif(20)`, 20 random numbers between 0 and 1, can stand in for the p-values of 20 tests with no real effects. `any(…)` is TRUE if at least one of them is below 0.05.",
            {
              code: "set.seed(7)\nalarm <- replicate(10000, any(runif(20) < 0.05))\nmean(alarm)",
              lang: "r",
              label: "10,000 sets of 20 tests"
            },
            "In the R scratchpad, delete what is there, type the three lines and run them.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            },
            {
              ex: "[1] 0.6423",
              label: "Expected output",
              mono: true
            },
            "64% of the 10,000 sets had at least one false alarm, as 1 − 0.95²⁰ predicts. Change `0.05` to `0.0025` and run again: the share drops to about 5%. That is the Bonferroni correction, next."
          ]
        },
        {
          h: "Bonferroni and Holm",
          body: [
            "The simplest fix is the [[bonferroni-correction|Bonferroni correction]]: with m tests, call a result significant only if p < α ÷ m. For 20 tests: 0.05 ÷ 20 = 0.0025. That keeps the FWER at or below 5%, whatever the relationship between the tests.",
            "**Holm’s method** (step by step) is a little less strict, and also keeps the FWER at or below 5%. Sort the p-values from smallest to largest. Compare the smallest with 0.05 ÷ m, the next with 0.05 ÷ (m − 1), then 0.05 ÷ (m − 2), and so on. Stop at the first p-value that fails: it and every larger one are not significant.",
            "Worked example (invented): Hana’s team tests a new reading program on 10 outcomes, decided in advance. Their p-values, smallest first:",
            {
              ex: "Bonferroni: is p below 0.005?\nHolm: is p below its limit,\n0.05 ÷ (11 − rank)?\n\nRank  p      Bonf.  Holm\n1     0.001  yes    0.0050 yes\n2     0.004  yes    0.0056 yes\n3     0.006  no     0.0063 yes\n4     0.019  no     0.0071 stop\n5     0.031  no     no\n6     0.044  no     no\n7–10  0.09   no     no\n      to 0.78",
              label: "Hana’s 10 p-values",
              mono: true
            },
            {
              list: [
                "**No correction:** 6 of 10 are below 0.05. Some of those are probably false alarms.",
                "**Bonferroni** (0.05 ÷ 10 = 0.005): 2 survive.",
                "**Holm:** 3 survive. The third p-value, 0.006, fails Bonferroni’s 0.005 but passes Holm’s 0.05 ÷ 8 = 0.00625. Holm never finds fewer results than Bonferroni, which is why R’s documentation sees no reason to use plain Bonferroni."
              ]
            }
          ]
        },
        {
          h: "Bonferroni and Holm in a sheet",
          body: [
            {
              h: "Your turn 3 · works on a phone · about 12 minutes"
            },
            "Clear the practice sheet. Type Hana’s ten p-values in A1 to A10: 0.001, 0.004, 0.006, 0.019, 0.031, 0.044, 0.09, 0.21, 0.47, 0.78. Type the ranks 1 to 10 in B1 to B10. Then type these two formulas and copy each one down 9 rows:",
            {
              lab: "practice",
              t: "Your turn 3: Bonferroni and Holm (Formula Lab practice sheet). Keep this sheet for Your turn 4"
            },
            {
              ex: "C1:  =A1<0.05/10\nD1:  =A1<0.05/(11-B1)",
              label: "Type these",
              mono: true
            },
            {
              ex: "C1, C2:     TRUE\nC3 to C10:  FALSE\nD1 to D3:   TRUE\nD4 to D10:  FALSE",
              label: "Expected result",
              mono: true
            },
            "For Holm, count the TRUEs from the top down to the first FALSE: 3. (Here no TRUE appears below that FALSE. If one did, it still wouldn’t count, because Holm stops at the first failure.)"
          ]
        },
        {
          h: "Benjamini–Hochberg: controlling false discoveries",
          body: [
            "Bonferroni and Holm protect against even one false alarm. When you screen many possibilities to follow up later, that is often too strict. The **Benjamini–Hochberg** (BH) method controls the [[false-discovery-rate|false discovery rate]] instead: the expected share of false alarms among the results you call significant.",
            "BH compares each sorted p-value with a rising limit, rank × 0.05 ÷ m. Find the **largest** rank k whose p-value is at or below its limit. Ranks 1 to k are all significant, even if one of them was above its own limit.",
            {
              fig: "<svg viewBox=\"0 0 340 330\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Hana’s six smallest p-values</text><path class=\"d-soft\" d=\"M60 192 L320 192\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"54\" y=\"196\" text-anchor=\"end\">0.01</text><path class=\"d-soft\" d=\"M60 154 L320 154\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"54\" y=\"158\" text-anchor=\"end\">0.02</text><path class=\"d-soft\" d=\"M60 116 L320 116\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"54\" y=\"120\" text-anchor=\"end\">0.03</text><path class=\"d-soft\" d=\"M60 78 L320 78\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"54\" y=\"82\" text-anchor=\"end\">0.04</text><path class=\"d-soft\" d=\"M60 40 L320 40\" stroke-width=\"1\" stroke-dasharray=\"2 3\"/><text class=\"s\" x=\"54\" y=\"44\" text-anchor=\"end\">0.05</text><path class=\"d-ink\" d=\"M60 230 L320 230\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M60 30 L60 230\" stroke-width=\"1.5\"/><text class=\"s\" x=\"81.7\" y=\"247\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"125\" y=\"247\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"168.3\" y=\"247\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"211.7\" y=\"247\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"255\" y=\"247\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"298.3\" y=\"247\" text-anchor=\"middle\">6</text><path class=\"d-sage\" fill=\"none\" d=\"M60 220.5 L320 106.5\" stroke-width=\"2.5\"/><path class=\"d-gold\" fill=\"none\" d=\"M60 211 L103.3 211 L103.3 208.9 L146.7 208.9 L146.7 206.2 L190 206.2 L190 202.9 L233.3 202.9 L233.3 198.3 L276.7 198.3 L276.7 192 L320 192\" stroke-width=\"2.5\"/><path class=\"d-ink\" d=\"M60 211 L320 211\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><circle class=\"d-rose\" cx=\"81.7\" cy=\"226.2\" r=\"5\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"125\" cy=\"214.8\" r=\"5\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"168.3\" cy=\"207.2\" r=\"5\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"211.7\" cy=\"157.8\" r=\"5\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"255\" cy=\"112.2\" r=\"5\" stroke-width=\"1.5\"/><circle class=\"d-rose\" cx=\"298.3\" cy=\"62.8\" r=\"5\" stroke-width=\"1.5\"/><text class=\"s\" x=\"190\" y=\"266\" text-anchor=\"middle\">rank (smallest p first)</text><path class=\"d-ink\" d=\"M20 287 L44 287\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text class=\"s\" x=\"50\" y=\"291\">Bonferroni: 0.005 for every rank</text><path class=\"d-gold\" d=\"M20 305 L44 305\" stroke-width=\"2.5\"/><text class=\"s\" x=\"50\" y=\"309\">Holm: 0.05 ÷ 10, then ÷ 9, ÷ 8 …</text><path class=\"d-sage\" d=\"M20 323 L44 323\" stroke-width=\"2.5\"/><text class=\"s\" x=\"50\" y=\"327\">BH: rank × 0.005</text></svg>",
              alt: "A chart of Hana’s six smallest p-values, as dots at ranks 1 to 6 against a p-value axis from 0 to 0.05. A dashed horizontal Bonferroni line is at 0.005. A gold Holm line steps up slowly from 0.005 to 0.01. A green BH line rises steadily from 0.005 at rank 1 to 0.03 at rank 6. The first three dots are below the Holm line; the first four are on or below the BH line.",
              cap: "Three ways to set the limit for each rank. Dots below a line count as significant for that method: Bonferroni keeps 2, Holm 3 and BH 4."
            },
            {
              ex: "m = 10, so the BH limits are rank × 0.005:\n\nRank  p      Limit\n1     0.001  0.005  ✓\n2     0.004  0.010  ✓\n3     0.006  0.015  ✓\n4     0.019  0.020  ✓   ← largest rank that passes\n5     0.031  0.025  ✗\n6     0.044  0.030  ✗\n\nBH: ranks 1 to 4 are significant: 4 results.",
              label: "Worked example",
              mono: true
            },
            "BH is proved to work for independent tests and for some kinds of positively related tests (Benjamini and Yekutieli, 2001).",
            {
              h: "Your turn 4 · works on a phone · about 6 minutes"
            },
            "In your sheet from Your turn 3, type this in E1 and copy it down 9 rows:",
            {
              ex: "E1:  =A1<=B1*0.05/10",
              label: "Type this",
              mono: true
            },
            {
              ex: "E1 to E4:   TRUE\nE5 to E10:  FALSE",
              label: "Expected result",
              mono: true
            },
            "Find the lowest row that shows TRUE: row 4. That row and every row above it count: 4 results."
          ]
        },
        {
          h: "Which correction, and how in R",
          body: [
            "Which to use? When a few pre-planned tests each matter on their own (for example, a trial’s main outcomes), control the FWER with Holm or Bonferroni. When you screen many possibilities to follow up later (for example, thousands of genes), controlling the FDR with BH keeps more power.",
            {
              key: "Every correction costs power. The best defense is to test fewer, better questions: name a main outcome in advance ([[preregistration]]) and report every test you ran."
            },
            "In R, `p.adjust()` changes each p-value so that you can compare it with 0.05 directly:",
            {
              code: "p <- c(0.001, 0.004, 0.006, 0.019, 0.031,\n       0.044, 0.09, 0.21, 0.47, 0.78)\np.adjust(p, method = \"bonferroni\")\np.adjust(p, method = \"holm\")\np.adjust(p, method = \"BH\")\n# count adjusted values at or below 0.05: 2, 3 and 4",
              lang: "r",
              label: "Three corrections in R"
            },
            {
              ex: " [1] 0.01 0.04 0.06 0.19 0.31 0.44 0.90 1.00 1.00 1.00\n [1] 0.010 0.036 0.048 0.133 0.186 0.220 0.360 0.630 0.940 0.940\n [1] 0.01000000 0.02000000 0.02000000 0.04750000 0.06200000 0.07333333\n [7] 0.12857143 0.26250000 0.52222222 0.78000000",
              label: "Output",
              mono: true
            },
            {
              list: [
                "The first two lines are one command: R waits for the closing bracket.",
                "`#` starts a note. R ignores everything after it on that line.",
                "Bonferroni multiplies each p by 10 (and caps it at 1). Holm’s third value is 0.048 and BH’s fourth is 0.0475: both at or below 0.05."
              ]
            },
            {
              h: "Your turn 5 · works on a phone · about 5 minutes"
            },
            "In the R scratchpad, delete what is there, type the six lines and run them. Then add `sum(p.adjust(p, method = \"holm\") <= 0.05)` on a new line and run again. It counts the Holm results: `[1] 3`.",
            {
              lab: "dl-scratch",
              t: "Open the R scratchpad: a blank page for your own R code (works on a phone)"
            }
          ]
        }
      ],
      try: [
        {
          id: "t3u6-l5-x4",
          type: "number",
          q: "A survey team runs 10 independent tests at α = 0.05, and none of the null hypotheses is false. What is the chance, in percent, of at least one false alarm? (One decimal place.)",
          answer: 40.1,
          tol: 0.15,
          unit: "%",
          why: "The chance that all 10 stay non-significant is 0.95¹⁰ = 0.599. So at least one false alarm: 1 − 0.599 = 0.401, about 40.1%.",
          wrongs: [
            {
              v: 50,
              tol: 0.2,
              why: "That adds 10 × 5%. Adding overcounts, because some sets have more than one false alarm. Use 1 − 0.95¹⁰."
            },
            {
              v: 59.9,
              tol: 0.2,
              why: "59.9% is the chance of *no* false alarms (0.95¹⁰). Subtract it from 100%."
            },
            {
              v: 5,
              tol: 0.1,
              why: "5% is the false-alarm rate for one test. With ten tests the chances accumulate."
            }
          ],
          hint2: "Work out the chance that none of the 10 is significant, then take that away from 1.",
          after: 0
        },
        {
          id: "t3u6-l5-x7",
          type: "explain",
          q: "A team tests a new app on 20 different health outcomes and announces that one of them improved, with p = 0.03. Explain why you should be skeptical.",
          model: "Each test at α = 0.05 has a 5% chance of a false alarm when there’s no real effect. Across 20 independent tests with no real effects, the chance of at least one p below 0.05 is 1 − 0.95²⁰ ≈ **64%**, and about one such result is expected. So a single p = 0.03 among 20 is just what chance usually produces. A Bonferroni correction would need p below 0.05 ÷ 20 = 0.0025, which 0.03 fails. I’d ask whether this outcome was named in advance and whether all 20 results were reported.",
          points: [
            "Says each test has a 5% false-alarm rate when there’s no effect",
            "Works out the chance of at least one false alarm in 20 tests (about 64%)",
            "Mentions a correction such as Bonferroni (0.05 ÷ 20 = 0.0025)",
            "Asks whether the outcome was pre-specified and all tests reported"
          ],
          after: 2
        },
        {
          id: "t3u6-l11-x1",
          type: "number",
          q: "Five pre-planned tests give p = 0.002, 0.009, 0.011, 0.02 and 0.4. Using Holm’s method at an overall α of 0.05, how many results are significant?",
          answer: 4,
          tol: 0,
          unit: "results",
          why: "Holm’s limits are 0.05 ÷ 5 = 0.01, 0.05 ÷ 4 = 0.0125, 0.05 ÷ 3 = 0.0167, 0.05 ÷ 2 = 0.025 and 0.05. Then 0.002 < 0.01, 0.009 < 0.0125, 0.011 < 0.0167 and 0.02 < 0.025 all pass, and 0.4 fails: 4 results. (Bonferroni, with 0.01 for every test, would keep only 2.)",
          wrongs: [
            {
              v: 2,
              tol: 0,
              why: "2 is the Bonferroni count (0.002 and 0.009 are below 0.01). Holm’s limit rises at each step: 0.0125, then 0.0167, then 0.025."
            },
            {
              v: 3,
              tol: 0,
              why: "The fourth p-value, 0.02, is compared with 0.05 ÷ 2 = 0.025, so it passes too."
            },
            {
              v: 5,
              tol: 0,
              why: "0.4 is compared with 0.05 ÷ 1 = 0.05 and fails."
            }
          ],
          hint2: "Compare the sorted p-values with 0.05 ÷ 5, 0.05 ÷ 4, 0.05 ÷ 3, … and stop at the first failure.",
          after: 2
        },
        {
          id: "t3u6-l5-x5",
          type: "number",
          q: "A study reports five pre-planned tests with p = 0.003, 0.008, 0.02, 0.035 and 0.30. Using a Bonferroni correction at an overall α of 0.05, how many results remain significant?",
          answer: 2,
          tol: 0,
          unit: "results",
          why: "Bonferroni threshold: 0.05 ÷ 5 = 0.01. Only 0.003 and 0.008 are below it, so 2 remain. (Benjamini–Hochberg would keep 4: 0.035 ≤ 4 × 0.01.)",
          wrongs: [
            {
              v: 4,
              tol: 0,
              why: "4 is the number below 0.05 with no correction (or the Benjamini–Hochberg count). Bonferroni compares each p with 0.05 ÷ 5 = 0.01."
            },
            {
              v: 0,
              tol: 0,
              why: "The Bonferroni threshold is 0.01, not 0.0025 or smaller: two p-values are below it."
            },
            {
              v: 1,
              tol: 0,
              why: "0.008 is also below 0.01, so two results remain, not one."
            }
          ],
          after: 3
        },
        {
          id: "t3u6-l11-x2",
          type: "mcq",
          q: "A lab screens 5,000 genes to pick a shortlist for follow-up experiments. Which approach to multiple testing fits best?",
          options: [
            {
              t: "Benjamini–Hochberg, controlling the false discovery rate",
              ok: true,
              why: "For screening, a few false alarms on the shortlist are acceptable if most of it is real. BH controls that share and keeps far more power than Bonferroni with 5,000 tests."
            },
            {
              t: "No correction, because every gene is a separate question",
              why: "With 5,000 tests and α = 0.05, about 250 false alarms would be expected even if no gene mattered."
            },
            {
              t: "Bonferroni, so that not a single false alarm can happen",
              why: "Bonferroni would need p < 0.05 ÷ 5,000 = 0.00001, which costs a lot of power. And it limits the chance of any false alarm to 5%; it doesn’t make false alarms impossible."
            },
            {
              t: "Test only the genes whose p-values look smallest, and correct for those alone",
              why: "Choosing which tests to correct after seeing the p-values is a form of p-hacking. The correction must cover every test that was run."
            }
          ],
          after: 4
        }
      ],
      apply: {
        intro: "Correct an invented set of results. Both tasks **work on a phone**. The second task is optional and isn’t counted in the lesson time.",
        tasks: [
          {
            t: "Correct a trial’s results (works on a phone, about 20 minutes)",
            how: [
              "A trial reports 6 pre-planned outcomes with p = 0.001, 0.009, 0.011, 0.025, 0.2 and 0.6 (invented).",
              "In the practice sheet, set up the p-values and ranks as in Your turn 3, with m = 6. Use `=A1<0.05/6`, `=A1<0.05/(7-B1)` and `=A1<=B1*0.05/6`.",
              "Count the results for each method. You should get Bonferroni 1, Holm 3 and BH 4.",
              "Write one report sentence that says how many outcomes were tested, which correction you used and why."
            ],
            write: "Bonferroni… Holm… BH… my report sentence…"
          },
          {
            t: "Optional: spot multiple testing in the wild (works on a phone, about 25 to 40 minutes, not part of the lesson time)",
            how: [
              "Find a real news story or report that announces one striking result, such as “coffee linked to …” or “this works for people over 50”. Health news and university press releases about new studies are good places to look. Finding one with enough detail can take a while.",
              "Look for signs of many tests: many outcomes, many subgroups, or many time points. Does it say which result was planned in advance?",
              "Write two sentences: how many tests might lie behind the headline, and what a correction would change."
            ],
            write: "Where I found it… signs of many tests… what a correction would change…"
          }
        ],
        proof: "FWER values for 10, 20 and 100 tests, a simulation near 0.64, Hana’s p-values corrected three ways (2, 3 and 4 results), and the trial’s counts (1, 3 and 4) with a report sentence."
      }
    }
  ],
  checkpoint: [
    "t3u6-q04",
    "t3u6-q05",
    "t3u6-q11",
    "t3u6-q14",
    "t3u6-q20",
    "t3u6-q57",
    "t3u6-q23",
    "t3u6-q29",
    "t3u6-q32",
    "t3u6-q36",
    "t3u6-q40",
    "t3u6-q43"
  ],
  cpBank: [
    {
      id: "t3u6-cp01",
      lesson: "t3u6-l6",
      level: 1,
      q: "Carla records 1,000 taxi fares, and their histogram is strongly skewed right. A colleague says: “With 1,000 values, the central limit theorem says the fares should look normal.” What is the best reply?",
      options: [
        {
          t: "He is right: something must be wrong with the data",
          why: "Nothing is wrong. A large sample shows the population’s shape more clearly; it doesn’t change it."
        },
        {
          t: "He is right only if the fares were rounded",
          why: "Rounding has nothing to do with it. The theorem is about means of samples, not the data values."
        },
        {
          t: "The theorem needs at least 10,000 values to work",
          why: "No number of values makes the data themselves normal. It’s the sample mean whose distribution becomes bell-shaped."
        },
        {
          t: "The theorem is about sample means, not the data; the fares stay skewed",
          ok: true,
          why: "The data keep their shape however many you collect. The means of many samples are what become roughly normal."
        }
      ]
    },
    {
      id: "t3u6-cp02",
      lesson: "t3u6-l1",
      level: 2,
      q: "Journey times in a city have an SD of 15 minutes. For random samples of 225 journeys, about 95% of sample means fall within how many minutes of the true mean?",
      options: [
        {
          t: "About 2 minutes",
          ok: true,
          why: "SE = 15 ÷ √225 = 15 ÷ 15 = 1 minute. About 95% of sample means lie within 1.96 SE, roughly 2 minutes."
        },
        {
          t: "About 30 minutes",
          why: "That is 2 SDs, which describes individual journeys. Sample means vary far less: by the SE, 15 ÷ √225 = 1."
        },
        {
          t: "About 1 minute",
          why: "1 minute is one standard error. About 95% of means lie within 1.96 SE, so about 2 minutes."
        },
        {
          t: "About 0.13 minutes",
          why: "That divides by n (15 ÷ 225 × 2) instead of √n. The SE uses the square root: 15 ÷ 15 = 1."
        }
      ]
    },
    {
      id: "t3u6-cp03",
      lesson: "t3u6-l6",
      level: 3,
      q: "A school has 400 students. Ama samples 120 of them at random, without replacement, and uses s ÷ √n for the standard error. What is the main issue?",
      options: [
        {
          t: "Nothing: s ÷ √n is exact for any sample without replacement",
          why: "Sampling without replacement is close to independent only while the sample is a small part of the population."
        },
        {
          t: "Her sample is 30% of the school, so the formula overstates the error",
          ok: true,
          why: "OpenIntro’s rule of thumb is a sample of no more than 10% of the population. Beyond that, the usual formulas overstate the error."
        },
        {
          t: "Her standard error is too small, so her interval is too narrow",
          why: "It’s the other way round. Covering a big share of a finite population leaves less to be uncertain about."
        },
        {
          t: "She must use n = 400 in the formula, because that is the population",
          why: "n is always the sample size. The issue is that 120 is a large share of 400."
        }
      ]
    },
    {
      id: "t3u6-cp04",
      lesson: "t3u6-l7",
      level: 1,
      q: "A report gives a 95% confidence interval of 41% to 49% for the share of residents who use the library. What are the estimate and the margin of error?",
      options: [
        {
          t: "Estimate 49%, margin 8 points",
          why: "49% is the upper end. The estimate is in the middle, and the margin is half the width."
        },
        {
          t: "Estimate 45%, margin 8 points",
          why: "8 points is the full width of the interval. The margin goes each way from the estimate: 8 ÷ 2 = 4."
        },
        {
          t: "Estimate 45%, margin 4 points",
          ok: true,
          why: "The interval is estimate ± margin. The middle of 41 and 49 is 45, and each end is 4 points away."
        },
        {
          t: "Estimate 41%, margin 4 points",
          why: "41% is the lower end. The estimate is the center, 45%."
        }
      ]
    },
    {
      id: "t3u6-cp05",
      lesson: "t3u6-l2",
      level: 2,
      q: "A random sample of 9 parcels gives a 95% confidence interval for the mean weight of 77.4 to 86.6 g, using t* = 2.306. What was the sample SD?",
      options: [
        {
          t: "About 2 g",
          why: "2 g is the standard error: margin 4.6 ÷ 2.306 ≈ 2. The SD is the SE times √n: 2 × 3 = 6 g."
        },
        {
          t: "About 4.6 g",
          why: "4.6 g is the margin of error, half the interval’s width. Divide by t* for the SE, then multiply by √9 for the SD."
        },
        {
          t: "About 6 g",
          ok: true,
          why: "Margin = (86.6 − 77.4) ÷ 2 = 4.6. SE = 4.6 ÷ 2.306 ≈ 2. SE = s ÷ √n, so s = 2 × √9 = 6 g."
        },
        {
          t: "About 18 g",
          why: "That multiplies the SE by n (2 × 9). The SE divides the SD by √n, so going back multiplies by √9 = 3."
        }
      ]
    },
    {
      id: "t3u6-cp06",
      lesson: "t3u6-l7",
      level: 2,
      q: "A random poll of 400 people finds 60% support, with a 95% margin of error of about 4.8 points. Roughly how many people would be needed for a margin of about 2.4 points?",
      options: [
        {
          t: "800",
          why: "Doubling n divides the margin by √2 ≈ 1.41, not by 2. To halve it, you need four times as many people."
        },
        {
          t: "1,600",
          ok: true,
          why: "The margin shrinks with √n. Halving it needs √n twice as big, so n four times as big: 4 × 400 = 1,600."
        },
        {
          t: "200",
          why: "Fewer people make the margin wider, not narrower."
        },
        {
          t: "4,000",
          why: "That is ten times as many. Four times as many (1,600) already halves the margin."
        }
      ]
    },
    {
      id: "t3u6-cp07",
      lesson: "t3u6-l3",
      level: 2,
      q: "In a permutation test, 40 of 5,000 random shuffles of the group labels gave a difference at least as large as the observed one, in either direction. What is the approximate p-value?",
      options: [
        {
          t: "0.04",
          why: "That would be 40 out of 1,000. Here it is 40 out of 5,000."
        },
        {
          t: "0.992",
          why: "That is the share of shuffles with a smaller difference. The p-value counts those at least as extreme."
        },
        {
          t: "0.008",
          ok: true,
          why: "p ≈ 40 ÷ 5,000 = 0.008: if the labels didn’t matter, a gap this big would appear in under 1% of shuffles."
        },
        {
          t: "40%, the number of extreme shuffles as a percentage",
          why: "40 is a count, not a percentage. Divide by the 5,000 shuffles."
        }
      ]
    },
    {
      id: "t3u6-cp08",
      lesson: "t3u6-l9",
      level: 3,
      q: "A study with 50,000 people per group finds that an app raised a 100-point wellbeing score by 0.3 points. The 95% CI is 0.2 to 0.4, and p < 0.001. What is the fairest summary?",
      options: [
        {
          t: "The app has a large effect, because p is so small",
          why: "A tiny p shows the data fit poorly with “no difference”, not that the difference is big. The interval shows the size."
        },
        {
          t: "The result is probably a false alarm, because the effect is small",
          why: "With huge samples, power is high and small effects are detected reliably. Small isn’t the same as false."
        },
        {
          t: "Nothing can be concluded without a one-sided test",
          why: "A two-sided test is the usual default, and it already gives clear evidence here."
        },
        {
          t: "A real effect is likely, but it is tiny: 0.2 to 0.4 points",
          ok: true,
          why: "Report the size and interval with the p-value. Huge samples give high power, so even very small effects reach significance."
        }
      ]
    },
    {
      id: "t3u6-cp09",
      lesson: "t3u6-l4",
      level: 2,
      q: "Of 300 café customers, 120 are first-time visitors and 90 bought a drink. 45 first-time visitors bought a drink. Under independence, what does this cell add to χ²?",
      options: [
        {
          t: "9",
          why: "9 is the gap O − E (45 − 36). The contribution is (O − E)² ÷ E = 81 ÷ 36."
        },
        {
          t: "2.25",
          ok: true,
          why: "Expected = 120 × 90 ÷ 300 = 36. Contribution = (45 − 36)² ÷ 36 = 81 ÷ 36 = 2.25."
        },
        {
          t: "1.8",
          why: "That divides by the observed count (81 ÷ 45). Chi-square divides by the expected count, 36."
        },
        {
          t: "0.25",
          why: "That divides the gap by E without squaring it (9 ÷ 36). Each gap is squared first."
        }
      ]
    },
    {
      id: "t3u6-cp10",
      lesson: "t3u6-l10",
      level: 3,
      q: "For days between 12 °C and 30 °C, a kiosk’s ice-cream sales follow ŷ = −40 + 15x, where x is the temperature in °C. Which use of this line is sound?",
      options: [
        {
          t: "Predicting about 260 sales on a 20 °C day",
          ok: true,
          why: "−40 + 15 × 20 = 260, and 20 °C is inside the range of the data, where predictions are most trustworthy."
        },
        {
          t: "Predicting −10 sales on a 2 °C day",
          why: "2 °C is outside the data (extrapolation), and negative sales are impossible. The line can’t be trusted there."
        },
        {
          t: "Saying a 1 °C rise causes 15 more sales",
          why: "The slope describes how sales change with temperature in these data. Cause needs a study design that rules out other factors."
        },
        {
          t: "Saying the kiosk sells −40 ice creams at 0 °C",
          why: "The intercept is an anchor for the line. 0 °C is outside the data, and negative sales can’t happen."
        }
      ]
    },
    {
      id: "t3u6-cp11",
      lesson: "t3u6-l5",
      level: 1,
      q: "A spam filter tests each email against H₀: “this email is genuine.” It sends a real message from your bank to the spam folder. What kind of error is this?",
      options: [
        {
          t: "A type II error, because something was missed",
          why: "A type II error fails to reject a false H₀, such as letting real spam through. Here a true H₀ was rejected."
        },
        {
          t: "A type I error: a true H₀ was rejected, a false alarm",
          ok: true,
          why: "The email really was genuine (H₀ true), but the filter rejected that. That is a false alarm."
        },
        {
          t: "No error, because filters are allowed to be cautious",
          why: "Whatever the reason, rejecting a true H₀ is a type I error."
        },
        {
          t: "A power failure, because the filter lacked data",
          why: "Power is about detecting real effects. Flagging a genuine email is a false alarm, a type I error."
        }
      ]
    },
    {
      id: "t3u6-cp12",
      lesson: "t3u6-l11",
      level: 3,
      q: "A trial has 6 pre-planned outcomes with p = 0.004, 0.009, 0.011, 0.03, 0.2 and 0.6. At an overall level of 0.05, which statement is right?",
      options: [
        {
          t: "Holm keeps 1 result; Benjamini–Hochberg keeps 4",
          why: "1 is plain Bonferroni (only 0.004 < 0.05 ÷ 6 ≈ 0.0083). Holm loosens the threshold at each step: 0.009 < 0.05 ÷ 5 and 0.011 < 0.05 ÷ 4 pass too."
        },
        {
          t: "Holm keeps 3 results; Benjamini–Hochberg keeps 4",
          ok: true,
          why: "Holm: 0.004 < 0.0083, 0.009 < 0.01, 0.011 < 0.0125, then 0.03 > 0.0167, so stop at 3. BH: 0.03 ≤ 4 × 0.05 ÷ 6 ≈ 0.033, so ranks 1 to 4."
        },
        {
          t: "Holm keeps 4 results; Benjamini–Hochberg keeps 3",
          why: "This swaps them. BH controls the false discovery rate, which is less strict than Holm’s family-wise control, so BH never keeps fewer."
        },
        {
          t: "Both keep 3 results, because both control false alarms",
          why: "They control different things. Holm controls the chance of any false alarm; BH controls the expected share of false discoveries, and keeps 4 here."
        }
      ]
    }
  ],
  codex: [
    {
      id: "sampling-distributions",
      title: "Sampling distributions",
      aka: [
        "sampling distribution",
        "sampling variability",
        "parameter",
        "statistic",
        "simulation",
        "bootstrap"
      ],
      tags: [
        "statistics",
        "inference"
      ],
      summary: "How a statistic varies from sample to sample, why that variation is the foundation of inference, and how simulation lets you see it.",
      levels: {
        starter: [
          "When you study a [[sample]] instead of a whole [[population-research|population]], your answer depends partly on who happened to be picked. Draw a different sample and you get a slightly different answer. That wobble is **sampling variability**.",
          "A [[sampling-distribution|sampling distribution]] is the pattern of answers you would get from *all* the possible samples of the same size. Picture a thousand teams, each surveying 400 random people and each reporting an average: the histogram of their thousand averages is the sampling distribution of the mean.",
          "In real life you see only one sample, so the sampling distribution is imaginary. But when you know (or invent) the population, a computer can draw thousands of samples and show it. Dice are the classic example: averages of 10 rolls cluster around 3.5, mostly between 2.5 and 4.5.",
          {
            key: "The data show how individuals vary; the sampling distribution shows how an estimate varies. Inference is about the second."
          }
        ],
        builder: [
          "**Parameter and statistic.** A [[population-parameter|parameter]] is a fixed, usually unknown number about the population (the true mean μ, the true proportion p). A [[sample-statistic|statistic]] is calculated from a sample (x̄, p̂) and estimates it.",
          "**Three distributions.** The population distribution (all individual values), the sample’s distribution (your data) and the sampling distribution (a statistic across samples). The first two look alike when samples are random and large; the third is much narrower.",
          "**What the sampling distribution of the mean looks like** (for independent observations): centered on μ (no systematic error), with spread σ ÷ √n, the [[standard-error|standard error]], and a shape that approaches the normal curve as n grows ({{central-limit-theorem}}).",
          "**Simulating it.** In R: `means <- replicate(1000, mean(sample(1:6, 10, replace = TRUE)))`, then `hist(means)` and `sd(means)` (about 0.54). A spreadsheet works too: a row of `=RANDBETWEEN(1,6)` cells, an AVERAGE, filled down 100 rows.",
          {
            list: [
              "Bigger samples give narrower sampling distributions.",
              "More simulated samples give a *smoother picture* of the same sampling distribution; they don’t make it narrower.",
              "A biased sampling method shifts the whole sampling distribution away from the truth, whatever the sample size."
            ]
          },
          "**Why it matters.** Every standard error, confidence interval and p-value in this unit is a statement about a sampling distribution: how far estimates like yours would scatter if the study were repeated. A poll’s margin of error is a summary of exactly this imaginary distribution."
        ],
        pro: [
          "**Unbiased and consistent.** x̄ is an unbiased estimator of μ (its sampling distribution is centered on μ) and consistent (it concentrates around μ as n grows). The sample variance with divisor n − 1 is unbiased for σ²; the sample SD s is very slightly biased low for σ, which rarely matters.",
          "**Simulation-based inference.** Two families of methods use simulation directly. *Permutation tests* shuffle group labels to build a null distribution (Lesson 5 of Unit 7). The **bootstrap** resamples the observed data *with replacement* many times, recalculating the statistic each time; the spread of those bootstrap statistics approximates the standard error, and their middle 95% gives a simple percentile interval. The bootstrap works for statistics with no easy formula (medians, ratios, correlations), but it can do badly with very small samples or for extremes such as the maximum.",
          "**Monte Carlo error.** A simulated answer is itself an estimate. A p-value from R shuffles has standard error √(p(1 − p) ÷ R): for p = 0.021 from 10,000 shuffles, about ±0.0014. Report the number of repetitions and the seed so others can reproduce it.",
          "**Sampling designs matter.** The formulas in this unit assume simple random sampling. [[stratified-sampling|Stratified samples]] can have *smaller* standard errors; [[cluster-sampling|cluster samples]] usually have larger ones (the **design effect**). Survey software handles these designs; plain formulas don’t ({{sampling-methods}}, {{survey-sampling}})."
        ]
      },
      related: [
        "central-limit-theorem",
        "standard-error-ci",
        "hypothesis-tests",
        "survey-sampling",
        "sampling-methods",
        "distributions"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 7, Section 7.1 “The Central Limit Theorem for Sample Means (Averages)”"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.1 “Point estimates and sampling variability”"
        }
      ],
      sources: [
        {
          t: "OpenStax Introductory Statistics 2e, 7.1 The Central Limit Theorem for Sample Means (Averages)",
          url: "https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages"
        },
        {
          t: "OpenIntro Statistics 4e (source files)",
          url: "https://github.com/OpenIntroStat/openintro-statistics"
        }
      ],
      checked: "2026-11"
    },
    {
      id: "central-limit-theorem",
      title: "The central limit theorem",
      aka: [
        "CLT",
        "central limit theorem",
        "success-failure condition",
        "normal approximation"
      ],
      tags: [
        "statistics",
        "inference"
      ],
      summary: "Why means of independent observations are approximately normal for large samples, the conditions this needs, and what the theorem does not promise.",
      levels: {
        starter: [
          "Individual values can have any shape: flat like a die, skewed like waiting times, lumpy like ages in a family. But **averages of many independent values** tend to follow a bell-shaped [[normal-distribution|normal curve]]. That pattern is the [[central-limit|central limit theorem]] (CLT).",
          "Why? An extreme average needs nearly every value to be extreme at once, which is rare. Averages near the middle can happen in countless ways. So averages pile up in the middle and thin out symmetrically.",
          "Two cautions from the start. First, the theorem is about **averages** (and sums and proportions), not the data: a big sample of waiting times is still skewed. Second, it needs **independent** observations, such as a random sample. It can’t repair a biased sample.",
          {
            key: "Means of large random samples are roughly normal, centered on the true mean, with spread σ ÷ √n."
          }
        ],
        builder: [
          "**The statement.** If observations are independent draws from a population with mean μ and finite SD σ, then as n grows, the sampling distribution of x̄ approaches a normal distribution with mean μ and standard error σ ÷ √n (OpenStax 7.1).",
          "**How big is “large”?** It depends on the population. OpenIntro’s rules of thumb for a mean: with n < 30, there should be no clear outliers; with n ≥ 30, no particularly extreme outliers. A normal population gives a normal x̄ at any n.",
          "**Proportions.** A proportion is the mean of 0/1 values, so the CLT applies with SE = √(p(1 − p) ÷ n), provided np ≥ 10 and n(1 − p) ≥ 10 (the **success–failure condition**). With p = 0.02 and n = 200, np = 4: the normal approximation is poor.",
          "**Independence in practice.** Simple random samples, random assignment and random processes (dice) qualify. Sampling without replacement is fine while the sample is under about 10% of the population. Clustered data (students within classes, repeated measurements on one person) or time series (consecutive days) break it, and σ ÷ √n then understates the uncertainty.",
          {
            table: [
              [
                "It says",
                "It doesn’t say"
              ],
              [
                "Means become approximately normal",
                "Data become normal"
              ],
              [
                "Spread is σ ÷ √n",
                "n = 30 is always enough"
              ],
              [
                "For independent observations",
                "A large biased sample is fine"
              ],
              [
                "For means, sums, proportions",
                "Every statistic (for example a maximum) becomes normal"
              ]
            ]
          }
        ],
        pro: [
          "**Versions.** The classical (Lindeberg–Lévy) CLT covers independent, identically distributed values with finite variance; the Lindeberg and Lyapunov versions relax “identically distributed”; other versions handle weakly dependent sequences. All are limit statements: they say what happens as n → ∞, not how good the approximation is at a given n.",
          "**How fast?** The Berry–Esseen theorem bounds the error of the normal approximation by a constant times E|X − μ|³ ÷ (σ³√n): the error shrinks like 1/√n and is larger for skewed populations. For exponential data, the skewness of x̄ is 2 ÷ √n: 0.89 at n = 5 and still 0.37 at n = 30, which is why means of 30 still fall outside μ ± 1.96 SE unevenly: about 1.4% below and 3.4% above, worked out exactly, instead of 2.5% each. A t-interval, which also estimates σ from the same skewed data, is lopsided the other way: in simulation about 6.6% of 95% intervals from 30 exponential values lie wholly below μ and 0.7% wholly above.",
          "**When it fails.** If the variance is infinite, as for the Cauchy distribution, the mean of n values has the same spread as a single value and never settles. Heavy-tailed real data (insurance claims, city sizes, file sizes) can need very large n before x̄ behaves.",
          "**Finite populations.** When n is a sizeable share of a population of size N, multiply the standard error by √((N − n) ÷ (N − 1)) (the finite population correction, mentioned in OpenIntro Section 5.1).",
          "**Why t, not z.** The CLT concerns x̄ with known σ. Replacing σ by s adds extra variability that matters for small n; for normal data, (x̄ − μ) ÷ (s ÷ √n) follows a t distribution exactly, and for other data approximately ({{standard-error-ci}})."
        ]
      },
      related: [
        "sampling-distributions",
        "standard-error-ci",
        "t-tests",
        "distributions",
        "survey-sampling"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 7, “The Central Limit Theorem”, Sections 7.1–7.3"
        },
        {
          book: "openintro",
          where: "Chapter 5, Sections 5.1.3 “Central Limit Theorem” and 5.1.5 “More details regarding the Central Limit Theorem”; Chapter 7, Section 7.1.2 on the conditions for a mean"
        }
      ],
      sources: [
        {
          t: "OpenStax Introductory Statistics 2e, 7.1 The Central Limit Theorem for Sample Means (Averages)",
          url: "https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages"
        },
        {
          t: "OpenIntro Statistics 4e (source files)",
          url: "https://github.com/OpenIntroStat/openintro-statistics"
        }
      ],
      checked: "2026-11"
    },
    {
      id: "standard-error-ci",
      title: "Standard error and confidence intervals",
      aka: [
        "standard error",
        "SE",
        "confidence interval",
        "CI",
        "t distribution",
        "degrees of freedom",
        "CONFIDENCE.T",
        "Wilson interval"
      ],
      tags: [
        "statistics",
        "inference"
      ],
      summary: "How to calculate a standard error and a confidence interval for a mean or a proportion, what the confidence level means, and what intervals cannot fix.",
      levels: {
        starter: [
          "A sample gives you an estimate, such as an average loaf weight of 495.5 g. The [[standard-error|standard error]] (SE) says how much that estimate would typically change if you took another sample. For a mean it is **s ÷ √n**: the sample’s SD divided by the square root of the sample size.",
          "A [[confidence-interval|confidence interval]] turns that into a range: estimate ± about 2 SEs. Lucía’s 12 loaves give 491.8 g to 499.2 g at 95% confidence.",
          "The 95% describes the **method**: intervals made this way capture the true value in about 95% of samples. A simulation of 20 samples typically shows about 19 hits and 1 miss.",
          {
            warn: "Don’t confuse the SE (precision of an average) with the SD (spread of individual values). And remember that an interval covers only chance in who was sampled, not bias."
          }
        ],
        builder: [
          "**For a mean:** x̄ ± t* × s ÷ √n, where t* comes from the [[t-distribution|t distribution]] with n − 1 [[degrees-of-freedom|degrees of freedom]]: 2.201 for 11 df, 2.045 for 29, 1.984 for 100, approaching 1.96. Using 1.96 with a small sample makes intervals too narrow: with n = 12, they capture the truth only about 92.4% of the time.",
          "**For a proportion:** p̂ ± 1.96 × √(p̂(1 − p̂) ÷ n), with at least 10 successes and 10 failures. 240 of 400 gives 60% ± 4.8 points: the [[margin-of-error|margin of error]] of polls.",
          {
            table: [
              [
                "Task",
                "Excel, Google Sheets, LibreOffice",
                "Numbers"
              ],
              [
                "SE",
                "`=STDEV.S(r)/SQRT(COUNT(r))`",
                "`=STDEV(r)/SQRT(COUNT(r))`"
              ],
              [
                "Margin for a mean (95%)",
                "`=CONFIDENCE.T(0.05, s, n)`",
                "`=TINV(0.05, n−1)*SE`"
              ],
              [
                "t* for 95%",
                "`=T.INV.2T(0.05, df)`",
                "`=TINV(0.05, df)`"
              ]
            ]
          },
          "LibreOffice separates arguments with semicolons. The older CONFIDENCE (CONFIDENCE.NORM) uses 1.96, not t: avoid it for small samples with an estimated SD.",
          "**Width.** Four times the data halves the width; more spread or a higher confidence level widens it. To plan a study: n ≈ (1.96 × σ ÷ E)² for a margin E. For σ = 6 g and E = 2 g, n ≈ 34.6, so 35 loaves.",
          "**Reading one aloud.** “About 495.5 g, plausibly anywhere from 491.8 to 499.2 g.” Values inside the interval are reasonably compatible with the data; values outside are less compatible, not impossible."
        ],
        pro: [
          "**Interpretation.** In frequentist statistics the parameter is fixed and the interval is random, so “95% probability that μ is in this interval” is not what a confidence interval claims (Greenland and colleagues, 2016; OpenIntro 5.2.5). A Bayesian **credible interval** does make a probability statement, but only given a stated prior. With flat priors and simple models the numbers can coincide; the meaning doesn’t ({{reading-results}}).",
          "**Duality with tests.** A two-sided test at level α rejects H₀: μ = μ₀ exactly when μ₀ lies outside the matching (1 − α) interval from the same method. That’s why the loaf interval (excluding 500 at 95%, including it at 99%) implies 0.01 < p < 0.05.",
          "**Better intervals for proportions.** The simple (Wald) interval undercovers when n is small or p̂ is near 0 or 1, and can even give limits below 0%. The **Wilson** score interval behaves much better and is widely recommended. R’s `prop.test` reports a score (Wilson-type) interval with a continuity correction by default. For 240 of 400, Wilson gives 55.1% to 64.7% (`prop.test`, with its correction, 55.0% to 64.8%), almost the same as Wald’s 55.2% to 64.8%.",
          "**Differences.** For two independent estimates, SE of the difference = √(SE₁² + SE₂²), which is smaller than SE₁ + SE₂. This is why two 95% intervals can overlap while the difference is still statistically significant.",
          "**Robustness.** t-intervals tolerate moderate non-normality for moderate n, but skewness affects them more than symmetric heavy tails, and outliers can dominate small samples. Bootstrap intervals ({{sampling-distributions}}) or intervals on a log scale are alternatives for skewed data."
        ]
      },
      related: [
        "sampling-distributions",
        "central-limit-theorem",
        "t-tests",
        "reading-results",
        "survey-sampling",
        "showing-uncertainty"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 8, “Confidence Intervals”, Sections 8.1–8.3"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.2 “Confidence intervals for a proportion”; Chapter 7, Section 7.1"
        }
      ],
      sources: [
        {
          t: "OpenStax Introductory Statistics 2e, 8.2 A Single Population Mean using the Student t Distribution",
          url: "https://openstax.org/books/introductory-statistics-2e/pages/8-2-a-single-population-mean-using-the-student-t-distribution"
        },
        {
          t: "Apple Support, Formulas and Functions Help: TINV",
          url: "https://support.apple.com/en-il/guide/functions/ffa5a023a7/web"
        },
        {
          t: "Greenland et al. (2016), Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations",
          url: "https://doi.org/10.1007/s10654-016-0149-3"
        }
      ],
      checked: "2026-11"
    },
    {
      id: "hypothesis-tests",
      title: "Hypothesis tests: the logic",
      aka: [
        "hypothesis test",
        "significance test",
        "null hypothesis",
        "alternative hypothesis",
        "test statistic",
        "permutation test",
        "randomization test",
        "one-sided test",
        "two-sided test"
      ],
      tags: [
        "statistics",
        "inference"
      ],
      summary: "The parts of every hypothesis test, how a permutation (shuffling) test builds a p-value by simulation, and how tests relate to confidence intervals.",
      levels: {
        starter: [
          "A hypothesis test asks: **if nothing interesting were going on, how surprising would these data be?**",
          "You start with a [[null-hypothesis|null hypothesis]] (H₀), such as “the new guide makes no difference”. You measure how far the data are from what H₀ predicts with a [[test-statistic|test statistic]], such as the difference between two group averages. Then you work out how often a difference that big would happen by chance if H₀ were true. That share is the [[p-value]].",
          "You can find it by shuffling. If the guide makes no difference, the labels “old” and “new” are arbitrary, so deal everyone’s times into new random groups thousands of times. In Amara’s data, only 2.1% of shuffles gave a gap as big as the real 3.5 minutes: p ≈ 0.021.",
          {
            key: "A small p-value says the data fit poorly with H₀. It doesn’t say how big or important the effect is."
          }
        ],
        builder: [
          {
            ol: [
              "State H₀ and the [[alternative-hypothesis|alternative]] H₁ (two-sided “differs”, or one-sided “is larger”), and α, before seeing results.",
              "Choose a test statistic.",
              "Find its null distribution: by simulation ([[permutation-test|permutation test]]) or theory (t, χ², normal).",
              "Compute p: the share of the null distribution at least as extreme as the observed statistic (both tails for a two-sided test).",
              "Report the effect size, its confidence interval and p."
            ]
          },
          "**One-sided or two-sided.** A [[one-sided-test|one-sided test]] counts only one tail, so its p is half the two-sided one when the data go the predicted way. It is legitimate only if the direction was fixed in advance; choosing it after seeing the data doubles the real false-alarm rate.",
          "**Decisions.** If p < α, the result is called [[statistical-significance|statistically significant]] and H₀ is rejected. “Not rejecting” H₀ is not proving it: the study may simply be too small (see {{multiple-testing}} on power).",
          "**Tests and intervals agree.** A two-sided test at α = 0.05 rejects H₀ exactly when the 95% interval from the same method excludes the null value. The interval shows the size as well, so report it.",
          "**Simulation or formula?** A permutation test and a t-test usually agree closely when the t-test’s conditions hold (0.021 and 0.020 for Amara’s data). With skewed data or tiny samples, the permutation test is a useful check.",
          "The p-value’s classic misreadings are covered in {{statistical-significance-basics}}."
        ],
        pro: [
          "**Why permutation tests work.** Under H₀ in a randomized experiment, the outcomes are fixed and only the assignment was random, so every relabelling was equally likely. The permutation p-value is then exact (up to Monte Carlo error), with no normality assumption. In observational data, the justification is **exchangeability** under H₀, which needs more thought. Count the observed arrangement as one of the shuffles (p = (k + 1) ÷ (R + 1)) to avoid reporting p = 0.",
          "**p-values as random variables.** For a continuous test statistic and a true H₀, the p-value is uniformly distributed on 0 to 1; that is what makes P(p < α) = α. For discrete data (small counts) the distribution is lumpy and tests can be conservative.",
          "**Choosing a statistic.** Any statistic gives a valid permutation test; a good one is sensitive to the alternative you care about. A difference in means targets shifts in the mean; a difference in medians or a rank statistic is less affected by outliers.",
          "**Absence of evidence.** To show that an effect is *negligible*, test that directly: an **equivalence test** (for example two one-sided tests, TOST) asks whether the confidence interval lies entirely inside a pre-specified range of trivial effects.",
          "**Statistical and practical significance.** OpenIntro 5.3.6 separates the two: a huge study can make a trivial difference significant. Decide in advance what size of effect would matter."
        ]
      },
      related: [
        "t-tests",
        "chi-square-tests",
        "multiple-testing",
        "statistical-significance-basics",
        "standard-error-ci",
        "sampling-distributions"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 9, “Hypothesis Testing with One Sample”, Sections 9.1–9.5"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.3 “Hypothesis testing for a proportion”"
        }
      ],
      sources: [
        {
          t: "OpenIntro Statistics 4e (source files)",
          url: "https://github.com/OpenIntroStat/openintro-statistics"
        },
        {
          t: "Wasserstein & Lazar (2016), The ASA Statement on p-Values: Context, Process, and Purpose, The American Statistician 70(2):129–133",
          url: "https://doi.org/10.1080/00031305.2016.1154108"
        }
      ],
      checked: "2026-11"
    },
    {
      id: "t-tests",
      title: "t-tests: one-sample, paired and two-sample",
      aka: [
        "t-test",
        "Student’s t-test",
        "Welch’s t-test",
        "Aspin-Welch test",
        "paired t-test",
        "T.TEST",
        "TTEST"
      ],
      tags: [
        "statistics",
        "inference",
        "spreadsheets"
      ],
      summary: "Which t-test fits which design, how each is calculated, the software defaults that trip people up, and the conditions behind them.",
      levels: {
        starter: [
          "A [[t-test]] asks whether a mean, or a difference between means, is bigger than chance alone would easily produce. It divides the difference by its [[standard-error|standard error]] and compares the result, t, with a [[t-distribution|t distribution]].",
          {
            list: [
              "**One-sample:** one group’s mean against a fixed value (do the loaves average 500 g?).",
              "**Paired:** the same people measured twice (typing speed before and after practice). It analyzes each person’s change.",
              "**Two-sample:** two separate groups (old guide versus new guide). The [[welch-t-test|Welch]] version is the safe default."
            ]
          },
          "As a rough guide, |t| above about 2 gives p below 0.05 for moderate samples; software gives the exact p-value.",
          {
            tip: "Measuring the same people twice? Use the paired test. Treating pairs as separate groups can hide a clear effect: in Lesson 7, p = 0.003 paired became p = 0.53 unpaired."
          }
        ],
        builder: [
          {
            table: [
              [
                "Test",
                "t",
                "df"
              ],
              [
                "One-sample",
                "(x̄ − μ₀) ÷ (s ÷ √n)",
                "n − 1"
              ],
              [
                "Paired",
                "d̄ ÷ (s_d ÷ √n), on the differences",
                "n − 1 (pairs)"
              ],
              [
                "Welch",
                "(x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂)",
                "Welch’s formula (not whole)"
              ],
              [
                "Student (pooled)",
                "Same, with a pooled SD",
                "n₁ + n₂ − 2"
              ]
            ]
          },
          "**Spreadsheets.** `T.TEST(range1, range2, tails, type)` in Excel, Google Sheets and LibreOffice Calc (semicolons in LibreOffice), and `TTEST(…)` with the same arguments in Numbers. tails is 1 or 2; type is 1 = paired, 2 = equal variances (pooled), 3 = unequal variances (Welch). The result is the p-value. Welch’s df is usually not a whole number, and apps may handle it slightly differently, so the last digits can differ (LibreOffice Calc uses the fractional df; for Amara’s data every version gives 0.020). There’s no one-sample type: compute t, then `T.DIST.2T(ABS(t), df)` (Numbers: `TDIST(ABS(t), df, 2)`).",
          "**Software defaults.** R’s `t.test(x, y)` is Welch unless `var.equal = TRUE`. Python’s `scipy.stats.ttest_ind` is pooled unless `equal_var=False`. Always check which one you ran.",
          "**Conditions.** Independent observations; a roughly normal sampling distribution (fine for symmetric data without outliers, and increasingly fine for larger n by the central limit theorem); and a question about means.",
          "**Which test?** Decide from the design, not the results: the same cases measured twice, paired; one group against a benchmark, one-sample; two separate groups, Welch. Trying several and reporting the smallest p is a form of [[p-hacking]].",
          "**Reporting.** Size, interval and test: “3.5 minutes faster (95% CI 0.6 to 6.4; Welch t = 2.53, df = 19.8, p = 0.020).”"
        ],
        pro: [
          "**Welch–Satterthwaite df:** df = (v₁ + v₂)² ÷ (v₁²/(n₁ − 1) + v₂²/(n₂ − 1)), where vᵢ = sᵢ²/nᵢ. For Amara’s data, v₁ = 1.278 and v₂ = 0.634, giving df ≈ 19.76. Without software, OpenIntro uses the smaller of n₁ − 1 and n₂ − 1, which is conservative. OpenStax calls this the Aspin-Welch t-test.",
          "**Why Welch by default.** The pooled test can give badly wrong false-alarm rates when the SDs differ *and* the group sizes differ; Welch’s loses little when the SDs happen to be equal. Testing for equal variances first and then choosing is not recommended, because the two-step procedure has poor error rates of its own (Zimmerman, 2004; Delacre, Lakens and Leys, 2017).",
          "**Effect size.** Cohen’s d for two groups divides the difference by a pooled SD: for Amara’s data, 3.5 ÷ 3.39 ≈ 1.03. Report the raw difference too; minutes mean more to most readers.",
          "**Non-normal data.** For skewed data with small samples, consider a permutation test of the mean difference, a t-test on log-transformed values (which compares geometric means), or a rank-based test. The Wilcoxon rank-sum (Mann–Whitney) test asks whether values in one group tend to be larger than in the other; it is a test of medians only if the two distributions have the same shape.",
          "**Many groups.** Comparing three or more means with many pairwise t-tests inflates false alarms; use ANOVA and then corrected pairwise comparisons (OpenIntro 7.5; {{multiple-testing}})."
        ]
      },
      related: [
        "hypothesis-tests",
        "standard-error-ci",
        "multiple-testing",
        "comparing-groups",
        "central-limit-theorem"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 10, Sections 10.1 “Two Population Means with Unknown Standard Deviations” and 10.4 “Matched or Paired Samples”"
        },
        {
          book: "openintro",
          where: "Chapter 7, Sections 7.1–7.3"
        }
      ],
      sources: [
        {
          t: "Delacre, Lakens & Leys (2017), Why psychologists should by default use Welch’s t-test instead of Student’s t-test, International Review of Social Psychology 30(1):92–101",
          url: "https://doi.org/10.5334/irsp.82"
        },
        {
          t: "Microsoft Support: T.TEST function",
          url: "https://support.microsoft.com/en-us/office/t-test-function-d4e08ec3-c545-485f-962e-276f7cbed055"
        },
        {
          t: "Apple Support, Formulas and Functions Help: TTEST",
          url: "https://support.apple.com/en-il/guide/functions/ffa5b9da59/web"
        }
      ],
      checked: "2026-11"
    },
    {
      id: "chi-square-tests",
      title: "Chi-square tests for tables",
      aka: [
        "chi-square test",
        "χ² test",
        "test of independence",
        "expected counts",
        "CHISQ.TEST",
        "CHITEST",
        "Yates correction",
        "goodness of fit"
      ],
      tags: [
        "statistics",
        "inference",
        "spreadsheets"
      ],
      summary: "How a chi-square test compares observed counts with the counts independence predicts, its conditions, and how to run it in spreadsheets and R.",
      levels: {
        starter: [
          "A chi-square test asks whether two **categorical** variables are related, using a table of counts such as age group by preferred contact method.",
          "First imagine the variables were unrelated. Then every group would have the same mix as everyone together. If 20% of all members prefer phone, you’d expect 20% of the 160 under-40s, which is 32, to prefer phone. Those are the [[expected-count|expected counts]].",
          "The [[chi-square]] statistic adds up how far each observed count is from its expected count. A big total means the table doesn’t look like independence; the p-value says how often a total that big would arise by chance if the variables really were unrelated.",
          {
            warn: "Use counts, not percentages, and count each person once. A significant result shows an association, not a cause, and not how strong it is."
          }
        ],
        builder: [
          {
            ex: "Expected count = row total × column total ÷ grand total\nχ² = Σ (O − E)² ÷ E\ndf = (rows − 1) × (columns − 1)\np = right-tail area of the χ² distribution with that df",
            label: "The recipe",
            mono: true
          },
          "**Worked result:** the library table (2 × 3, n = 300) gives χ² = 8.41, df = 2, p = 0.015. Most of χ² comes from the phone cells: 13.8% of under-40s against 27.1% of over-40s prefer phone.",
          "**Conditions:** a random sample (or random assignment); independent observations, each in exactly one cell; and expected counts that aren’t too small. OpenStax requires at least 5 in every cell; Microsoft’s documentation says some statisticians suggest the same.",
          "**Spreadsheets:** build the expected table with a formula, then `=CHISQ.TEST(observed, expected)` (Excel, Google Sheets, LibreOffice Calc; older name CHITEST) or `=CHITEST(observed, expected)` in Numbers. The result is the p-value. `CHISQ.INV.RT(p, df)` (Numbers: `CHIINV`) turns it back into χ².",
          "**R:** `chisq.test(tab)` gives χ², df and p; `chisq.test(tab)$expected` shows the expected counts.",
          "Related tests use the same arithmetic: the **goodness-of-fit** test compares one row of counts with expected proportions (df = categories − 1), and the **test of homogeneity** compares several populations’ distributions.",
          "**Reporting:** give the percentages that show the pattern as well as the test: “13.8% of under-40s preferred phone, against 27.1% of those 40 and over (χ² = 8.41, df = 2, p = 0.015).”"
        ],
        pro: [
          "**Yates’ continuity correction.** For 2 × 2 tables, R’s `chisq.test` (`correct = TRUE`) and SciPy’s `chi2_contingency` (`correction=True`) subtract 0.5 from each |O − E| before squaring, by default. Spreadsheets don’t. The corrected test is conservative; many statisticians prefer the uncorrected test or an exact test, but either way, state what you used.",
          "**Small expected counts.** If expected counts are small, combine sensible categories, use **Fisher’s exact test** (R: `fisher.test`), or get a simulated p-value (`chisq.test(tab, simulate.p.value = TRUE)`).",
          "**Which cells drive it?** Standardized residuals, (O − E) ÷ √E (or the adjusted versions R reports as `stdres`), show which cells differ most from independence; values beyond about ±2 stand out.",
          "**Strength.** Cramér’s V = √(χ² ÷ (n × (k − 1))), where k is the smaller of the number of rows and columns: √(8.41 ÷ 300) ≈ 0.17 for the library table. With large n, a tiny V can still give a tiny p.",
          "**Degrees of freedom in goodness of fit.** Against fully specified proportions, df = categories − 1. If you first estimate parameters from the same data (for example, fitting a mean before testing a distribution’s shape), subtract one further degree of freedom for each estimated parameter.",
          "**Paired categorical data.** If the same people answer twice (before and after), the observations aren’t independent; McNemar’s test (R: `mcnemar.test`) is the paired counterpart for 2 × 2 tables."
        ]
      },
      related: [
        "crosstabs",
        "hypothesis-tests",
        "multiple-testing",
        "t-tests"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 11, “The Chi-Square Distribution”, Sections 11.1–11.5"
        },
        {
          book: "openintro",
          where: "Chapter 6, Sections 6.3 “Testing for goodness of fit using chi-square” and 6.4 “Testing for independence in two-way tables”"
        }
      ],
      sources: [
        {
          t: "OpenStax Introductory Statistics 2e, 11.3 Test of Independence",
          url: "https://openstax.org/books/introductory-statistics-2e/pages/11-3-test-of-independence"
        },
        {
          t: "Microsoft Support: CHISQ.TEST function",
          url: "https://support.microsoft.com/en-us/office/chisq-test-function-2e8a7861-b14a-4985-aa93-fb88de3f260f"
        },
        {
          t: "Apple Support, Formulas and Functions Help: CHITEST",
          url: "https://support.apple.com/en-il/guide/functions/ffa5b20557/web"
        }
      ],
      checked: "2026-11"
    },
    {
      id: "linear-regression",
      title: "Simple linear regression",
      aka: [
        "regression line",
        "least squares",
        "line of best fit",
        "slope",
        "intercept",
        "residual",
        "R²",
        "coefficient of determination",
        "SLOPE",
        "INTERCEPT",
        "RSQ",
        "LINEST"
      ],
      tags: [
        "statistics",
        "data",
        "spreadsheets"
      ],
      summary: "Fitting a least-squares line, reading slope, intercept, residuals and R², testing the slope, and the limits: extrapolation, influential points and causation.",
      levels: {
        starter: [
          "A [[regression-line|regression line]] summarizes how one numeric variable tends to change with another, as a straight line: **predicted y = a + b × x**.",
          "The [[slope]] b is how much the prediction goes up (or down) for each extra unit of x: for six learners, about 4.2 points per extra hour of practice. The [[intercept]] a is the prediction when x is 0.",
          "No line fits every point. Each point’s [[residual]] is its actual value minus the line’s prediction. The [[least-squares]] line is the one that makes the squared residuals as small as possible in total.",
          "[[r-squared|R²]] says how much of the variation in y the line accounts for: 0.895 (about 90%) for the practice data.",
          {
            warn: "A line describes a pattern in the data. It doesn’t show that x causes y, and it shouldn’t be used far beyond the range of x you measured."
          }
        ],
        builder: [
          "**Formulas:** b = r × s_y ÷ s_x and a = ȳ − b × x̄. The line passes through (x̄, ȳ), and least-squares residuals add up to zero.",
          {
            table: [
              [
                "Task",
                "Excel, Sheets, LibreOffice, Numbers"
              ],
              [
                "Slope",
                "`=SLOPE(y_range, x_range)`"
              ],
              [
                "Intercept",
                "`=INTERCEPT(y_range, x_range)`"
              ],
              [
                "R²",
                "`=RSQ(y_range, x_range)`"
              ],
              [
                "Prediction at x",
                "`=FORECAST(x, y_range, x_range)`"
              ]
            ]
          },
          "Note the order: y first, then x (LibreOffice uses semicolons). Chart trendlines can show the equation and R² too. In R: `fit <- lm(y ~ x)`, `coef(fit)`, `summary(fit)`.",
          "**Say it in words:** “In these data, each extra hour of practice went with about 4.2 more points, on average.” Keep the units, the word “average” and the scope.",
          "**R² = 1 − Σresidual² ÷ Σ(y − ȳ)²**, which equals r² for one predictor. It describes fit in these data, not cause and not whether a line is the right shape.",
          "**Check the residuals.** Plot them against x: a patternless band around zero is good; a curve means a straight line is the wrong model; a funnel means the scatter changes with x; one far point may be driving the line.",
          "**Testing the slope.** t = b ÷ SE(b), with n − 2 df. For the practice data, t = 5.85, p = 0.004, 95% CI for the slope 2.2 to 6.2. This is the same test as for r ≠ 0 (OpenStax 12.4)."
        ],
        pro: [
          "**Conditions for inference** (OpenIntro 8.2.3): a linear trend, nearly normal residuals, constant variability and independent observations. Time-ordered data often violate independence; transformations (such as logs) can fix curvature or a funnel.",
          "**Outliers, leverage and influence.** Points far out in x have high leverage; if they are also off the trend, they are influential and can swing the slope (OpenIntro 8.3). Fit with and without them and report both if they matter.",
          "**y on x isn’t x on y.** Regressing y on x minimizes vertical distances; regressing x on y minimizes horizontal ones. The two lines differ unless r = ±1.",
          "**Regression to the mean.** With r below 1, cases extreme on x are predicted to be less extreme on y in SD terms (the predicted z for y is r × z for x). Ignoring this produces fake “treatment effects” when the most extreme cases are selected and re-measured.",
          "**Software output.** `LINEST(y, x, TRUE, TRUE)` returns an array with the slope, intercept, their standard errors, R² and more; depending on the app and version, you may need to enter it as an array formula. Regression output from R or Python also reports the residual standard error (3.01 points here) and adjusted R² (0.869 here), which penalizes extra predictors in multiple regression.",
          "**Prediction versus confidence intervals.** A confidence interval for the mean of y at a given x is much narrower than a prediction interval for one new case, which must include individual scatter."
        ]
      },
      related: [
        "correlation-coefficient",
        "correlation-causation",
        "hypothesis-tests",
        "t-tests",
        "multiple-testing"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 12, “Linear Regression and Correlation”, Sections 12.3–12.6"
        },
        {
          book: "openintro",
          where: "Chapter 8, “Introduction to linear regression”, Sections 8.1–8.4"
        }
      ],
      sources: [
        {
          t: "OpenStax Introductory Statistics 2e, 12.3 The Regression Equation",
          url: "https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation"
        },
        {
          t: "NIST/SEMATECH e-Handbook of Statistical Methods, 4.1.4.1 Linear Least Squares Regression",
          url: "https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm"
        }
      ],
      checked: "2026-11"
    },
    {
      id: "multiple-testing",
      title: "Errors, power and multiple testing",
      aka: [
        "type I error",
        "type II error",
        "false positive",
        "false negative",
        "statistical power",
        "power analysis",
        "multiple comparisons",
        "Bonferroni",
        "Holm",
        "Benjamini–Hochberg",
        "false discovery rate",
        "family-wise error rate",
        "winner’s curse"
      ],
      tags: [
        "statistics",
        "inference",
        "research"
      ],
      summary: "The two kinds of testing error, what power is and how to plan for it, why small significant studies exaggerate, and how to handle many tests at once.",
      levels: {
        starter: [
          "A test can be wrong in two ways. A [[type-i-error|type I error]] is a false alarm: declaring an effect that isn’t there. A [[type-ii-error|type II error]] is a miss: failing to detect an effect that is there. α (usually 0.05) is the false-alarm rate when there is no effect.",
          "[[statistical-power|Power]] is the chance of detecting a real effect of a given size. Small studies often have low power: with 20 people per group and a moderate effect, only about a third of studies reach significance.",
          "Running many tests multiplies false alarms. With 20 tests of things that don’t work, the chance of at least one “significant” result is about 64%. Corrections such as [[bonferroni-correction|Bonferroni]] set a stricter bar for each test.",
          {
            key: "Ask three things of any significant finding: how many tests were run, how big the study was, and whether the main question was fixed in advance."
          }
        ],
        builder: [
          {
            table: [
              [
                "",
                "H₀ true",
                "H₀ false"
              ],
              [
                "Reject H₀",
                "Type I error (probability α)",
                "Correct (probability = power)"
              ],
              [
                "Don’t reject",
                "Correct (1 − α)",
                "Type II error (probability β)"
              ]
            ]
          },
          "**Power rises** with a larger true effect, a larger sample, less noisy measurement, a paired design where it fits, and a larger α. For a two-sample t-test at α = 0.05, 80% power needs about 26 per group for d = 0.8, 64 for d = 0.5 and 394 for d = 0.2. In R: `power.t.test(power = 0.8, delta = 0.5, sd = 1)`.",
          "**The winner’s curse.** In simulated studies with 20 per group and a true d of 0.5, the significant ones estimated the difference at 0.83 SD on average. Small significant studies overstate effects; expect replications to find less ([[replication]], [[publication-bias]]).",
          "**Family-wise error rate (FWER):** with m independent true nulls, 1 − (1 − α)ᵐ: 22.6% for 5 tests, 40.1% for 10, 64.2% for 20.",
          {
            list: [
              "**Bonferroni:** significant if p < α ÷ m. Simple, controls the FWER under any dependence.",
              "**Holm:** compare sorted p-values with α ÷ m, α ÷ (m − 1), … and stop at the first failure. Also controls the FWER, and is never less powerful than Bonferroni.",
              "**Benjamini–Hochberg:** the largest k with p₍k₎ ≤ k × α ÷ m, and all smaller p-values. Controls the [[false-discovery-rate|false discovery rate]], suited to screening many hypotheses."
            ]
          },
          "In R: `p.adjust(p, method = \"holm\")` (or \"bonferroni\", \"BH\") returns adjusted p-values to compare with 0.05."
        ],
        pro: [
          "**Which family?** Corrections apply to a family of tests that answer one question together (all outcomes of a trial, all pairwise comparisons after ANOVA). There is no single right family; say which one you corrected over and why.",
          "**Šidák and dependence.** Šidák’s threshold 1 − (1 − α)^(1/m) (0.00256 for 20 tests) is exact for independent tests and barely differs from Bonferroni’s 0.0025. R’s `p.adjust` documentation notes that Hochberg’s and Hommel’s methods are valid for independent or non-negatively associated tests, while Holm (like Bonferroni) is valid under arbitrary assumptions. Benjamini and Yekutieli (2001) proved that BH controls the FDR for independent tests and under a form of positive dependence (“positive regression dependency”); their BY variant works under any dependence, at a cost in power.",
          "**FDR versus FWER.** FWER control bounds the chance of *any* false alarm; FDR control bounds the expected *share* of false alarms among discoveries. With thousands of tests (genomics, A/B testing at scale) FWER control is so strict it finds almost nothing, so FDR is the norm.",
          "**What α doesn’t give you.** The share of significant results that are false depends on the prior share of true hypotheses and on power, as with screening tests ({{base-rates}}). Low power and long-shot hypotheses together can make most “discoveries” false.",
          "**Forking paths.** Multiplicity also hides in analysis choices: which covariates, which outliers to drop, which subgroup, when to stop collecting data. Corrections can’t count tests nobody reports. Preregistration ([[preregistration]]), a named primary outcome and full reporting are the real remedies ({{questionable-research-practices}}).",
          "**Observed power** computed from a study’s own estimate is a one-to-one function of its p-value and adds no information; plan power from the smallest effect that would matter."
        ]
      },
      related: [
        "hypothesis-tests",
        "t-tests",
        "statistical-significance-basics",
        "questionable-research-practices",
        "base-rates",
        "reading-results"
      ],
      read: [
        {
          book: "ostat",
          where: "Chapter 9, Section 9.2 “Outcomes and the Type I and Type II Errors”"
        },
        {
          book: "openintro",
          where: "Chapter 5, Section 5.3.3 “Decision errors”; Chapter 7, Sections 7.4 and 7.5.6"
        }
      ],
      sources: [
        {
          t: "OpenStax Introductory Statistics 2e, 9.2 Outcomes and the Type I and Type II Errors",
          url: "https://openstax.org/books/introductory-statistics-2e/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors"
        },
        {
          t: "NIST/SEMATECH e-Handbook of Statistical Methods, 7.4.7.3 Bonferroni’s method",
          url: "https://www.itl.nist.gov/div898/handbook/prc/section4/prc473.htm"
        },
        {
          t: "OpenIntro Statistics 4e (source files)",
          url: "https://github.com/OpenIntroStat/openintro-statistics"
        }
      ],
      checked: "2026-11"
    }
  ],
  terms: [
    {
      id: "sampling-distribution",
      term: "Sampling distribution",
      def: "The distribution of a statistic (such as a sample mean) over all possible samples of the same size from a population. It shows how much the statistic varies from sample to sample.",
      codex: "sampling-distributions"
    },
    {
      id: "central-limit",
      term: "Central limit theorem",
      def: "The result that means of independent observations from a population with finite spread become approximately normal as the sample size grows, centered on the true mean, with standard error σ ÷ √n.",
      codex: "central-limit-theorem"
    },
    {
      id: "population-parameter",
      term: "Parameter (statistics)",
      def: "A fixed number describing a whole population, such as the true mean or true proportion. Usually unknown, and estimated from a sample.",
      codex: "sampling-distributions"
    },
    {
      id: "sample-statistic",
      term: "Statistic",
      def: "A number calculated from sample data, such as a sample mean or percentage, often used to estimate a population parameter.",
      codex: "sampling-distributions"
    },
    {
      id: "t-distribution",
      term: "t distribution",
      def: "A bell-shaped curve with heavier tails than the normal curve, used when a standard error is estimated from the data. Its exact shape depends on the degrees of freedom.",
      codex: "standard-error-ci"
    },
    {
      id: "degrees-of-freedom",
      term: "Degrees of freedom (df)",
      def: "A number that sets which t or chi-square curve to use, roughly the amount of independent information left after estimating what the test needs: n − 1 for one mean, (rows − 1) × (columns − 1) for a two-way table.",
      codex: "standard-error-ci"
    },
    {
      id: "alternative-hypothesis",
      term: "Alternative hypothesis",
      def: "The claim a test considers if the null hypothesis is rejected, such as “the two means differ” (two-sided) or “the new method is faster” (one-sided). Written H₁ or Hₐ.",
      codex: "hypothesis-tests"
    },
    {
      id: "test-statistic",
      term: "Test statistic",
      def: "A single number, calculated from the data, that measures how far the data are from what the null hypothesis predicts (for example t or χ²).",
      codex: "hypothesis-tests"
    },
    {
      id: "significance-level",
      term: "Significance level (α)",
      def: "The threshold, chosen before the analysis and usually 0.05, below which a p-value is called significant. It is the test’s false-alarm rate when the null hypothesis is true.",
      codex: "hypothesis-tests"
    },
    {
      id: "permutation-test",
      term: "Permutation test",
      def: "A test that builds the null distribution by repeatedly shuffling group labels and recalculating the statistic. Also called a randomization test.",
      codex: "hypothesis-tests"
    },
    {
      id: "one-sided-test",
      term: "One-sided test",
      def: "A test whose alternative hypothesis names one direction (for example “greater than”), so only one tail counts toward the p-value. It must be chosen before seeing the data.",
      codex: "hypothesis-tests"
    },
    {
      id: "t-test",
      term: "t-test",
      def: "A test that compares a mean, or a difference in means, with what the null hypothesis predicts, by dividing the difference by its standard error and using a t distribution.",
      codex: "t-tests"
    },
    {
      id: "welch-t-test",
      term: "Welch t-test",
      def: "The two-sample t-test that doesn’t assume equal standard deviations in the two groups. The default in R and type 3 in spreadsheet T.TEST.",
      codex: "t-tests"
    },
    {
      id: "paired-t-test",
      term: "Paired t-test",
      def: "A t-test for two measurements on the same cases (before and after, for example): a one-sample t-test on the differences.",
      codex: "t-tests"
    },
    {
      id: "chi-square",
      term: "Chi-square (χ²)",
      def: "A statistic that adds up (observed − expected)² ÷ expected over the cells of a table of counts; large values mean the counts fit the null hypothesis poorly.",
      codex: "chi-square-tests"
    },
    {
      id: "expected-count",
      term: "Expected count",
      def: "The count a cell of a table would have, on average, if the null hypothesis were true. For independence: row total × column total ÷ grand total.",
      codex: "chi-square-tests"
    },
    {
      id: "regression-line",
      term: "Regression line",
      def: "A straight line, predicted y = a + b × x, that summarizes how y tends to change with x. Usually fitted by least squares.",
      codex: "linear-regression"
    },
    {
      id: "least-squares",
      term: "Least squares",
      def: "The method that chooses a line’s slope and intercept to make the sum of the squared residuals as small as possible.",
      codex: "linear-regression"
    },
    {
      id: "slope",
      term: "Slope",
      def: "In a regression line, the change in the predicted y for each one-unit increase in x. It has units (for example points per hour).",
      codex: "linear-regression"
    },
    {
      id: "intercept",
      term: "Intercept",
      def: "In a regression line, the predicted y when x is 0. Often outside the data, so not always meaningful on its own.",
      codex: "linear-regression"
    },
    {
      id: "residual",
      term: "Residual",
      def: "Observed value minus the value predicted by a model. Positive means the point lies above the line.",
      codex: "linear-regression"
    },
    {
      id: "r-squared",
      term: "R² (coefficient of determination)",
      def: "The share of the variation in y that a regression line accounts for in the data, from 0 to 1. For one predictor it equals r². It isn’t a measure of cause.",
      codex: "linear-regression"
    },
    {
      id: "extrapolation",
      term: "Extrapolation",
      def: "Using a model to predict outside the range of the data it was fitted to. Risky, because nothing shows the pattern continues.",
      codex: "linear-regression"
    },
    {
      id: "type-i-error",
      term: "Type I error",
      def: "Rejecting a null hypothesis that is actually true: a false alarm. Its probability, when the null is true, is the significance level α.",
      codex: "multiple-testing"
    },
    {
      id: "type-ii-error",
      term: "Type II error",
      def: "Failing to reject a null hypothesis that is actually false: a miss. Its probability is β, and power is 1 − β.",
      codex: "multiple-testing"
    },
    {
      id: "family-wise-error-rate",
      term: "Family-wise error rate (FWER)",
      def: "The probability of at least one false alarm across a set of tests. With 20 independent tests of true nulls at α = 0.05 it is about 64%.",
      codex: "multiple-testing"
    },
    {
      id: "bonferroni-correction",
      term: "Bonferroni correction",
      def: "A multiple-testing correction: with m tests, require p < α ÷ m (or multiply each p by m). Keeps the family-wise error rate at or below α.",
      codex: "multiple-testing"
    },
    {
      id: "false-discovery-rate",
      term: "False discovery rate (FDR)",
      def: "The expected share of false alarms among the results declared significant. The Benjamini–Hochberg method controls it.",
      codex: "multiple-testing"
    }
  ],
  bank: [
    {
      id: "t3u6-q01",
      lesson: "t3u6-l1",
      level: 1,
      q: "What is a sampling distribution?",
      options: [
        {
          t: "How a statistic, such as the mean, varies across samples",
          ok: true,
          why: "It is the distribution of the statistic across all possible samples of the same size."
        },
        {
          t: "The distribution of the individual values in your one sample",
          why: "That’s the data (one sample’s distribution), not the sampling distribution."
        },
        {
          t: "The list of people a sample is drawn from",
          why: "That’s a [[sampling-frame|sampling frame]], a different idea."
        },
        {
          t: "A normal curve fitted to the data",
          why: "A sampling distribution is about statistics across samples, and it isn’t always normal."
        }
      ]
    },
    {
      id: "t3u6-q02",
      lesson: "t3u6-l6",
      level: 2,
      q: "A poll asks 400 randomly chosen people a yes/no question. If the true share saying yes is 0.5, what is the standard error of the sample proportion?",
      options: [
        {
          t: "0.025",
          ok: true,
          why: "√(p × (1 − p) ÷ n) = √(0.5 × 0.5 ÷ 400) = √0.000625 = 0.025, or 2.5 percentage points."
        },
        {
          t: "0.000625",
          why: "That is p × (1 − p) ÷ n before the square root. Take the square root: 0.025."
        },
        {
          t: "0.00125",
          why: "That divides 0.5 by 400. The formula is the square root of p × (1 − p) ÷ n."
        },
        {
          t: "0.05",
          why: "0.05 is the SE for n = 100. With four times as many people, the SE halves to 0.025."
        }
      ]
    },
    {
      id: "t3u6-q03",
      lesson: "t3u6-l6",
      level: 3,
      q: "Kaito, a first-year information engineering student, simulates the average price of 5 houses drawn at random from a town where prices are very skewed (a few mansions). His histogram of 5,000 simulated averages is still clearly skewed right. What is the best explanation?",
      options: [
        {
          t: "Samples of 5 are too small for the CLT to give a bell shape here",
          ok: true,
          why: "The CLT is a large-sample result; the more skewed the population, the larger n must be."
        },
        {
          t: "He needs to simulate more than 5,000 averages",
          why: "More simulated samples make a smoother picture of the same skewed sampling distribution. The fix is a larger sample size per average."
        },
        {
          t: "The central limit theorem doesn’t apply to prices",
          why: "It applies to any population with finite spread; it just needs a larger n here."
        },
        {
          t: "His simulation must have a mistake, because averages are always normal",
          why: "Averages of small samples from skewed populations are skewed too, as the waiting-time example showed."
        }
      ]
    },
    {
      id: "t3u6-q04",
      lesson: "t3u6-l1",
      level: 2,
      q: "A study’s standard error for a mean is 3 with 25 people. About how many people would give a standard error of 1.5?",
      options: [
        {
          t: "100",
          ok: true,
          why: "The SE shrinks with √n. Halving it needs √n twice as big, so n four times as big: 4 × 25 = 100."
        },
        {
          t: "50",
          why: "Doubling n divides the SE by √2 ≈ 1.41, giving about 2.1. To halve it you need four times as many people."
        },
        {
          t: "12.5",
          why: "Fewer people make the SE bigger, not smaller."
        },
        {
          t: "625",
          why: "That is 25 × 25. Halving the SE needs n × 4, not n × 25."
        }
      ]
    },
    {
      id: "t3u6-q05",
      lesson: "t3u6-l6",
      level: 3,
      q: "A website asks visitors to rate a product, and 8,000 do. Ana says: “With 8,000 responses, the central limit theorem guarantees the average rating is close to what all customers think.” What is wrong?",
      options: [
        {
          t: "The responses are self-selected, and the CLT doesn’t fix bias",
          ok: true,
          why: "The sampling distribution may be centered on the wrong value. The CLT describes the spread and shape around the center. A biased selection moves the center, and more responses don’t move it back."
        },
        {
          t: "8,000 is still too small for the central limit theorem to apply",
          why: "It is plenty for the CLT. The problem is who chose to respond."
        },
        {
          t: "Ratings can’t be averaged",
          why: "Averaging ratings is common and can be informative. The flaw is the self-selected sample."
        },
        {
          t: "Nothing: large samples are always representative",
          why: "Size doesn’t make a sample representative; the selection method does."
        }
      ]
    },
    {
      id: "t3u6-q06",
      lesson: "t3u6-l1",
      level: 1,
      q: "In the formula σ ÷ √n for the standard error of a mean, what is n?",
      options: [
        {
          t: "The number of values in each sample",
          ok: true,
          why: "n is how many values are averaged together."
        },
        {
          t: "The number of samples you simulate",
          why: "Simulating more samples sharpens the picture but doesn’t change the standard error."
        },
        {
          t: "The size of the population",
          why: "The population size barely matters while the sample is a small part of it."
        },
        {
          t: "The number of groups compared",
          why: "That is a different quantity; this formula is for one mean."
        }
      ]
    },
    {
      id: "t3u6-q07",
      lesson: "t3u6-l6",
      level: 2,
      q: "A survey of 200 people estimates a proportion that is about 2%. Why might a normal-curve interval be unreliable here?",
      options: [
        {
          t: "np = 200 × 0.02 = 4, below 10, so the success–failure condition fails",
          ok: true,
          why: "With only about 4 expected “yes” answers, the sampling distribution of p̂ is skewed, not bell-shaped."
        },
        {
          t: "200 people is always too few for any survey",
          why: "200 can be fine for proportions nearer 50%. The problem is the very small proportion."
        },
        {
          t: "Proportions never follow the central limit theorem",
          why: "They do, because a proportion is a mean of 0s and 1s, once np and n(1 − p) are at least about 10."
        },
        {
          t: "The population is too large",
          why: "Population size isn’t the issue; the expected number of “yes” answers is."
        }
      ]
    },
    {
      id: "t3u6-q08",
      lesson: "t3u6-l6",
      level: 3,
      q: "Priya wants the average reading score of students in a region. She tests all 28 students in one class and uses σ ÷ √28 for the standard error. What is the main problem?",
      options: [
        {
          t: "One class isn’t a set of independent random draws from the region",
          ok: true,
          why: "So the formula understates the real uncertainty, and the class may not represent the region. Clustered observations share a teacher and school. Independence and representativeness both fail."
        },
        {
          t: "28 is under 30, so no standard error calculation is possible at all",
          why: "30 is only a rule of thumb, and small samples can be analyzed. The issue is clustering."
        },
        {
          t: "She should use the median instead",
          why: "Changing the summary doesn’t fix a non-random, clustered sample."
        },
        {
          t: "Nothing: any 28 students form a random sample",
          why: "A whole class chosen as a unit isn’t a random sample of students."
        }
      ]
    },
    {
      id: "t3u6-q09",
      lesson: "t3u6-l6",
      level: 2,
      q: "A population of waiting times is skewed right, with mean 20 minutes and SD 10 minutes. Describe the sampling distribution of the mean of 50 randomly chosen waits.",
      options: [
        {
          t: "Roughly normal, centered on 20, with standard error about 1.41 minutes",
          ok: true,
          why: "By the central limit theorem, means of 50 independent values are roughly normal, centered on μ = 20, with SE = 10 ÷ √50 ≈ 1.41."
        },
        {
          t: "Skewed right like the waits, centered on 20, with SD 10",
          why: "That describes single waits. Means of 50 are much less spread out (SE 1.41) and close to a bell shape."
        },
        {
          t: "Roughly normal, centered on 20, with standard error 0.2",
          why: "0.2 is 10 ÷ 50. The SE divides by √50 ≈ 7.07: about 1.41."
        },
        {
          t: "Exactly normal, because 50 is more than 30",
          why: "The CLT gives an approximation. With 50 values from a moderately skewed population it is close to normal, not exactly normal."
        }
      ]
    },
    {
      id: "t3u6-q10",
      lesson: "t3u6-l2",
      level: 1,
      q: "What is the difference between a standard deviation and a standard error of the mean?",
      options: [
        {
          t: "The SD describes individuals; the SE describes the sample mean",
          ok: true,
          why: "The SE is how much the sample mean would vary between samples. SE = SD ÷ √n: a measure of the estimate’s precision."
        },
        {
          t: "They are two names for the same thing",
          why: "They measure different things and differ by a factor of √n."
        },
        {
          t: "The SE is always larger than the SD",
          why: "For n > 1 the SE is smaller."
        },
        {
          t: "The SD is used for proportions, while the SE is used only for means",
          why: "Both ideas apply to means and proportions."
        }
      ]
    },
    {
      id: "t3u6-q11",
      lesson: "t3u6-l2",
      level: 2,
      q: "A random sample of 16 bus journeys has a mean of 50 minutes and an SD of 8 minutes. With t* = 2.131 (15 df), what is the 95% confidence interval for the mean?",
      options: [
        {
          t: "45.7 to 54.3 minutes",
          ok: true,
          why: "SE = 8 ÷ √16 = 2; margin = 2.131 × 2 = 4.26; 50 ± 4.26."
        },
        {
          t: "46.1 to 53.9 minutes",
          why: "That uses 1.96 instead of t* (50 ± 3.92). With 15 df the multiplier is 2.131."
        },
        {
          t: "33.0 to 67.0 minutes",
          why: "That uses the SD instead of the SE (50 ± 2.131 × 8)."
        },
        {
          t: "48.0 to 52.0 minutes",
          why: "That is ± one SE only. Multiply the SE by t*."
        }
      ]
    },
    {
      id: "t3u6-q12",
      lesson: "t3u6-l7",
      level: 3,
      q: "Ana’s chart shows two group averages with short error bars, and the caption says “bars show ± 1 SE”. A reader concludes that individuals in each group barely vary. What should Ana tell them?",
      options: [
        {
          t: "SE bars show how precise each average is, not spread",
          ok: true,
          why: "They don’t show the spread of individuals; the SD is about √n times larger. SE bars shrink as n grows, even though individuals vary as much as ever."
        },
        {
          t: "The reader is right: short bars mean similar individuals",
          why: "That would be true for SD bars, not SE bars."
        },
        {
          t: "SE bars are 95% confidence intervals",
          why: "± 1 SE gives only about 68% coverage for a normal sampling distribution. A 95% interval is about ± 2 SE."
        },
        {
          t: "Error bars always show the range of the data",
          why: "Error bars can show the SD, SE or a CI; the caption must say which."
        }
      ]
    },
    {
      id: "t3u6-q13",
      lesson: "t3u6-l2",
      level: 2,
      q: "Why do we use a t multiplier instead of 1.96 for a mean from a small sample?",
      options: [
        {
          t: "Because the SD is estimated from the sample",
          ok: true,
          why: "This adds uncertainty that the heavier-tailed t distribution allows for. With s in place of σ, a 1.96 interval would capture the truth less than 95% of the time."
        },
        {
          t: "Because small samples are always biased",
          why: "Small samples are imprecise, not necessarily biased. t deals with the estimated SD."
        },
        {
          t: "Because the population must be skewed",
          why: "t is used even for normal populations when σ is unknown."
        },
        {
          t: "Because t makes intervals narrower and so more precise",
          why: "t* is larger than 1.96, so t intervals are wider."
        }
      ]
    },
    {
      id: "t3u6-q14",
      lesson: "t3u6-l7",
      level: 3,
      q: "Two random samples from the same town give 95% confidence intervals for the mean commute of 28 to 34 minutes and 30 to 37 minutes. A councillor says one survey must be wrong, because the intervals differ. What is the best reply?",
      options: [
        {
          t: "Both can be right: intervals move from sample to sample, and each comes from a method that catches the true mean about 95% of the time",
          ok: true,
          why: "Different samples give different centers and widths. The true mean doesn’t move; each interval either contains it or not, and 95% of such intervals do."
        },
        {
          t: "The councillor is right: two correct 95% intervals must be identical",
          why: "Each sample gives its own estimate and its own SE, so the intervals differ even when both methods are done correctly."
        },
        {
          t: "The second survey is wrong, because its interval is wider",
          why: "A wider interval can come from more spread in that sample or fewer people. Width alone doesn’t make it wrong."
        },
        {
          t: "The true mean must be 30 to 34, where they overlap",
          why: "The overlap isn’t a 95% interval for anything. Combining two surveys properly needs both samples’ data."
        }
      ]
    },
    {
      id: "t3u6-q15",
      lesson: "t3u6-l7",
      level: 2,
      q: "With the same data, what happens to a confidence interval if you change from 95% to 99% confidence?",
      options: [
        {
          t: "It gets wider",
          ok: true,
          why: "A larger multiplier is needed to capture the truth more often."
        },
        {
          t: "It gets narrower",
          why: "Narrower intervals capture the truth less often, which would mean lower confidence."
        },
        {
          t: "It stays the same",
          why: "The multiplier changes with the confidence level, so the width does."
        },
        {
          t: "It moves to a different center",
          why: "The center is still the sample estimate; only the width changes."
        }
      ]
    },
    {
      id: "t3u6-q16",
      lesson: "t3u6-l2",
      level: 1,
      q: "How many degrees of freedom does a t-interval for one mean from 20 observations use?",
      options: [
        {
          t: "19",
          ok: true,
          why: "df = n − 1 = 19."
        },
        {
          t: "20",
          why: "One degree of freedom is used up by estimating the mean."
        },
        {
          t: "18",
          why: "n − 2 is for a regression slope, not one mean."
        },
        {
          t: "40",
          why: "Not related to doubling n."
        }
      ]
    },
    {
      id: "t3u6-q17",
      lesson: "t3u6-l7",
      level: 3,
      q: "A phone poll of 1,000 adults reports 45% ± 3 points. Only 8% of the numbers called agreed to take part. What does the ± 3 points not account for?",
      options: [
        {
          t: "Whether the 8% who answered differ from those who didn’t",
          ok: true,
          why: "The margin covers only sampling error. Nonresponse bias is a separate problem that formulas can’t fix."
        },
        {
          t: "Chance differences between random samples",
          why: "That is exactly what the margin of error does account for."
        },
        {
          t: "The sample size",
          why: "The sample size is built into the margin: about 1.96 × √(0.45 × 0.55 ÷ 1,000)."
        },
        {
          t: "The 95% confidence level",
          why: "The ± 3 is calculated at that level; it is part of the margin."
        }
      ]
    },
    {
      id: "t3u6-q18",
      lesson: "t3u6-l2",
      level: 2,
      q: "A Numbers user calculates a margin for 12 loaves with `CONFIDENCE(0.05, s, 12)` and gets 3.34 g instead of 3.75 g. Why?",
      options: [
        {
          t: "CONFIDENCE uses the normal multiplier 1.96, not t*, so the margin is too narrow for a small sample with an estimated SD",
          ok: true,
          why: "For 11 df the right multiplier is 2.201; TINV(0.05,11) × SE gives 3.75."
        },
        {
          t: "Numbers rounds the weights",
          why: "Rounding isn’t the cause; the multiplier is."
        },
        {
          t: "CONFIDENCE gives a 90% interval",
          why: "It gives a 95% interval with alpha 0.05, but based on the normal curve."
        },
        {
          t: "Numbers divides by n instead of √n",
          why: "It divides by √n correctly; the difference is 1.96 versus 2.201."
        }
      ]
    },
    {
      id: "t3u6-q19",
      lesson: "t3u6-l3",
      level: 1,
      q: "In a test of whether a new fertilizer changes crop yield, what is the alternative hypothesis (two-sided)?",
      options: [
        {
          t: "The mean yield differs with and without the fertilizer",
          ok: true,
          why: "The alternative is what you conclude if H₀ (no difference) is rejected."
        },
        {
          t: "The fertilizer makes no difference to the mean yield of the crop",
          why: "That is the null hypothesis."
        },
        {
          t: "The p-value is below 0.05",
          why: "That is a decision rule, not a hypothesis about the population."
        },
        {
          t: "The two sample means in the experiment are different",
          why: "Sample means almost always differ a little. Hypotheses are about population means."
        }
      ]
    },
    {
      id: "t3u6-q20",
      lesson: "t3u6-l3",
      level: 2,
      q: "In a permutation test, why do we shuffle the group labels?",
      options: [
        {
          t: "To see what differences arise when labels don’t matter",
          ok: true,
          why: "The null hypothesis claims the labels don’t matter. Shuffling builds the null distribution of the test statistic."
        },
        {
          t: "To make the groups more equal in size",
          why: "The group sizes stay the same in each shuffle."
        },
        {
          t: "To remove outliers",
          why: "Shuffling keeps every value; it only reassigns labels."
        },
        {
          t: "To estimate the size of the effect more precisely than a t-test",
          why: "The observed difference is the estimate; shuffling shows what chance alone produces."
        }
      ]
    },
    {
      id: "t3u6-q21",
      lesson: "t3u6-l9",
      level: 3,
      q: "Dmitri times the same 15 runners over 5 km twice, once in each of two shoe models, in random order. Which test fits?",
      options: [
        {
          t: "A paired t-test on each runner’s difference in time",
          ok: true,
          why: "Each runner is measured twice, so the differences remove runner-to-runner variation."
        },
        {
          t: "A Welch two-sample t-test",
          why: "That treats the times as two independent groups, ignoring that the same runners appear in both."
        },
        {
          t: "A chi-square test",
          why: "Times are numbers, not categories in a table of counts."
        },
        {
          t: "A one-sample t-test of all 30 times against 0",
          why: "That asks whether times differ from zero, which is meaningless here."
        }
      ]
    },
    {
      id: "t3u6-q22",
      lesson: "t3u6-l8",
      level: 2,
      q: "A colleague runs `scipy.stats.ttest_ind(a, b)` in Python and you run `t.test(a, b)` in R on the same data. Your p-values differ slightly. Why?",
      options: [
        {
          t: "SciPy’s default is the pooled (equal-variance) test; R’s default is Welch’s",
          ok: true,
          why: "Adding equal_var=False in SciPy (or var.equal = TRUE in R) makes them match."
        },
        {
          t: "One of the programs has a bug",
          why: "Both are correct; they run different versions of the test by default."
        },
        {
          t: "R always gives one-sided p-values",
          why: "R’s default is two-sided, like SciPy’s."
        },
        {
          t: "Python rounds the data",
          why: "Rounding isn’t the cause; the variance assumption is."
        }
      ]
    },
    {
      id: "t3u6-q23",
      lesson: "t3u6-l9",
      level: 3,
      q: "A study reports a difference in means of 1.8 points with a 95% confidence interval from −1.2 to 4.8. What can you say about the two-sided p-value from the matching t-test?",
      options: [
        {
          t: "It is above 0.05, because the 95% interval includes 0",
          ok: true,
          why: "A two-sided test at α = 0.05 rejects exactly when the 95% interval excludes the null value."
        },
        {
          t: "It is below 0.05, because the estimate is positive",
          why: "A positive estimate isn’t enough; the interval still includes zero."
        },
        {
          t: "It is exactly 0.05",
          why: "That would happen only if one end of the interval were exactly 0."
        },
        {
          t: "Nothing: intervals and tests are unrelated",
          why: "They come from the same calculation and always agree in this way."
        }
      ]
    },
    {
      id: "t3u6-q24",
      lesson: "t3u6-l8",
      level: 2,
      q: "A two-sample comparison gives a difference in means of 3.0 with a standard error of 1.5. What is the t statistic?",
      options: [
        {
          t: "2.0",
          ok: true,
          why: "t = difference ÷ SE = 3.0 ÷ 1.5 = 2.0."
        },
        {
          t: "4.5",
          why: "That multiplies rather than divides."
        },
        {
          t: "0.5",
          why: "That divides the SE by the difference, the wrong way round."
        },
        {
          t: "1.5",
          why: "That subtracts the SE from the difference."
        }
      ]
    },
    {
      id: "t3u6-q25",
      lesson: "t3u6-l9",
      level: 2,
      q: "Ten people try a new pillow. Their sleep score changes by a mean of 2.0 points, with an SD of the changes of 3.0. What is the paired t statistic?",
      options: [
        {
          t: "About 2.11",
          ok: true,
          why: "SE = 3.0 ÷ √10 = 0.949, and t = 2.0 ÷ 0.949 = 2.11, with df = 9. A paired test is a one-sample test on the changes."
        },
        {
          t: "About 0.67",
          why: "That divides 2.0 by the SD of the changes (3.0). Divide by the standard error, 3.0 ÷ √10."
        },
        {
          t: "About 6.67",
          why: "That divides 2.0 by 0.3 (3.0 ÷ 10). The SE divides by √10 ≈ 3.16, not by 10."
        },
        {
          t: "About 0.21",
          why: "That divides 2.0 by 9.49 (3.0 × √10). The SE divides the SD by √n."
        }
      ]
    },
    {
      id: "t3u6-q26",
      lesson: "t3u6-l3",
      level: 1,
      q: "What is a test statistic?",
      options: [
        {
          t: "A number measuring how far the data are from H₀",
          ok: true,
          why: "It is calculated from the data and compared with what the null hypothesis predicts. Examples: a difference in means, t, or χ²."
        },
        {
          t: "The probability that the null hypothesis is true",
          why: "No test statistic gives that; and the p-value isn’t that either."
        },
        {
          t: "The significance level chosen before the study",
          why: "That is α, a threshold fixed in advance, not something calculated from the data."
        },
        {
          t: "The number of people or observations in the study",
          why: "Sample size affects the statistic but isn’t the statistic."
        }
      ]
    },
    {
      id: "t3u6-q27",
      lesson: "t3u6-l9",
      level: 3,
      q: "Oluwaseun compares household incomes in two small samples (10 households each). One household earns ten times the others. What is the most sensible caution?",
      options: [
        {
          t: "One household can dominate a t-test of means in small samples",
          ok: true,
          why: "Consider a permutation test, a log scale or comparing medians, and report what you did. t-tests compare means and rely on a roughly normal sampling distribution. One huge value can break this in small samples."
        },
        {
          t: "Delete the extreme household and then run the t-test as planned",
          why: "Deleting real data to get a cleaner result is not justified without a reason, and should always be reported."
        },
        {
          t: "Use a paired t-test instead",
          why: "The households aren’t paired, so a paired test would be wrong."
        },
        {
          t: "Nothing: t-tests are unaffected by outliers",
          why: "Means and SDs are strongly affected by extreme values, especially in small samples."
        }
      ]
    },
    {
      id: "t3u6-q28",
      lesson: "t3u6-l4",
      level: 1,
      q: "How is the expected count for a cell calculated in a chi-square test of independence?",
      options: [
        {
          t: "Row total × column total ÷ grand total",
          ok: true,
          why: "That gives the count the cell would have if the row and column variables were unrelated."
        },
        {
          t: "Grand total ÷ number of cells",
          why: "That assumes all cells are equally likely, which independence doesn’t imply."
        },
        {
          t: "The observed count minus the row total",
          why: "That has no meaning in the test."
        },
        {
          t: "Row total ÷ number of columns",
          why: "That splits each row evenly, ignoring how the column totals differ."
        }
      ]
    },
    {
      id: "t3u6-q29",
      lesson: "t3u6-l4",
      level: 2,
      q: "A chi-square test of independence uses a table with 3 rows and 4 columns. How many degrees of freedom does it have?",
      options: [
        {
          t: "6",
          ok: true,
          why: "(3 − 1) × (4 − 1) = 2 × 3 = 6."
        },
        {
          t: "12",
          why: "That is the number of cells, not the degrees of freedom."
        },
        {
          t: "11",
          why: "Cells minus one applies to a goodness-of-fit test with 12 categories, not to a two-way table."
        },
        {
          t: "7",
          why: "That adds the rows and columns (3 + 4). The df multiply: (r − 1)(c − 1)."
        }
      ]
    },
    {
      id: "t3u6-q30",
      lesson: "t3u6-l4",
      level: 3,
      q: "Hana runs CHISQ.TEST on a table of row percentages (each row adds up to 100) instead of counts. What is wrong?",
      options: [
        {
          t: "χ² must be calculated from counts, not percentages",
          ok: true,
          why: "Percentages hide the sample size, so the p-value is meaningless. The same percentages from 30 or 3,000 people give very different evidence; only counts carry that."
        },
        {
          t: "Nothing: percentages and counts give the same p-value",
          why: "They don’t: χ² grows with the number of observations, which percentages remove."
        },
        {
          t: "She should use column percentages instead",
          why: "Any kind of percentage has the same problem."
        },
        {
          t: "CHISQ.TEST only works on 2 × 2 tables",
          why: "It works on tables of any size."
        }
      ]
    },
    {
      id: "t3u6-q31",
      lesson: "t3u6-l4",
      level: 2,
      q: "In a survey of 200 people, 120 are students and 50 prefer the evening session. Under independence, how many students would you expect to prefer the evening session?",
      options: [
        {
          t: "30",
          ok: true,
          why: "120 × 50 ÷ 200 = 30."
        },
        {
          t: "25",
          why: "That splits the 50 evenly between two groups, ignoring that students are 60% of the sample."
        },
        {
          t: "60",
          why: "That is 50% of 120; but only 25% of everyone (50 of 200) prefers the evening session."
        },
        {
          t: "50",
          why: "That is everyone who prefers the evening session, students or not."
        }
      ]
    },
    {
      id: "t3u6-q32",
      lesson: "t3u6-l10",
      level: 3,
      q: "A regression of monthly rent on apartment size, for 80 apartments in one city, gives a slope of 12 currency units per square meter. Which reading is correct?",
      options: [
        {
          t: "Each extra square meter goes with about 12 units more rent, on average",
          ok: true,
          why: "In these data, predicted monthly rent is about 12 units higher per square meter. The slope is the average change in predicted y per unit of x, in context and with units."
        },
        {
          t: "Every apartment’s rent is exactly 12 units higher for each extra square meter",
          why: "The slope is an average trend; individual apartments scatter around the line."
        },
        {
          t: "Adding a square meter to an apartment will raise its rent by 12",
          why: "That is a causal claim; the data describe apartments as they are, not the effect of extending one."
        },
        {
          t: "Rent is 12 times the apartment’s size",
          why: "That ignores the intercept: predicted rent = a + 12 × size."
        }
      ]
    },
    {
      id: "t3u6-q33",
      lesson: "t3u6-l10",
      level: 1,
      q: "What is a residual in regression?",
      options: [
        {
          t: "The observed value minus the value predicted by the line",
          ok: true,
          why: "Positive residuals lie above the line; negative ones below."
        },
        {
          t: "The slope of the line",
          why: "The slope is a single number for the whole line; each point has its own residual."
        },
        {
          t: "The value of y when x is zero",
          why: "That is the intercept."
        },
        {
          t: "The part of the data left out of the analysis",
          why: "Residuals come from every point used to fit the line."
        }
      ]
    },
    {
      id: "t3u6-q34",
      lesson: "t3u6-l10",
      level: 2,
      q: "A simple regression has a correlation of r = −0.7. What is R²?",
      options: [
        {
          t: "0.49",
          ok: true,
          why: "For one predictor, R² = r² = (−0.7)² = 0.49."
        },
        {
          t: "−0.49",
          why: "A square can’t be negative; R² is between 0 and 1."
        },
        {
          t: "0.7",
          why: "That is |r|, not r²."
        },
        {
          t: "−0.7",
          why: "That is r itself."
        }
      ]
    },
    {
      id: "t3u6-q35",
      lesson: "t3u6-l10",
      level: 3,
      q: "Mei fits a line to a child’s height from ages 2 to 10: height grows about 6 cm a year. She uses it to predict the height at age 40: over 2.6 meters. What went wrong?",
      options: [
        {
          t: "Extrapolation: the line describes ages 2 to 10 and growth stops in adulthood",
          ok: true,
          why: "Nothing in the data supports continuing the pattern far beyond the measured range."
        },
        {
          t: "The slope was calculated wrongly",
          why: "The slope may be right for ages 2 to 10; the error is using it far outside that range."
        },
        {
          t: "R² must have been low",
          why: "R² could be very high over ages 2 to 10; a good fit inside the range doesn’t justify extrapolation."
        },
        {
          t: "She should have used the intercept",
          why: "The intercept is part of the same line and doesn’t solve the problem."
        }
      ]
    },
    {
      id: "t3u6-q36",
      lesson: "t3u6-l10",
      level: 3,
      q: "An observational study of 2,000 adults finds that more hours of sleep go with higher reported wellbeing: slope 0.4 points per hour, p = 0.001. A headline says “Sleeping more makes you happier”. What is the best response?",
      options: [
        {
          t: "The slope is clearly not zero, but the design can’t show cause",
          ok: true,
          why: "Health, stress or work might affect both sleep and wellbeing. A small p-value says an association this strong would be surprising if there were none; it says nothing about which way, or whether a confounder explains it."
        },
        {
          t: "The headline is justified because p is so small",
          why: "p measures surprise under H₀, not cause."
        },
        {
          t: "The result is meaningless because R² wasn’t given in the report",
          why: "R² would help describe the fit, but the main problem is the causal leap."
        },
        {
          t: "The slope must be wrong because 0.4 is small",
          why: "A small slope can be real; size and cause are separate questions."
        }
      ]
    },
    {
      id: "t3u6-q37",
      lesson: "t3u6-l5",
      level: 1,
      q: "What is a type I error?",
      options: [
        {
          t: "Rejecting a true null hypothesis",
          ok: true,
          why: "It is a false alarm. Its probability, when H₀ is true, is α."
        },
        {
          t: "Failing to reject a false null hypothesis",
          why: "That is a type II error, a miss."
        },
        {
          t: "A mistake in typing the data",
          why: "Data-entry errors are a real problem, but not what the term means."
        },
        {
          t: "Using the wrong test",
          why: "That is a different kind of mistake."
        }
      ]
    },
    {
      id: "t3u6-q38",
      lesson: "t3u6-l5",
      level: 1,
      q: "What is statistical power?",
      options: [
        {
          t: "The chance of detecting a real effect of a given size",
          ok: true,
          why: "Power = 1 − β, the chance of avoiding a type II error."
        },
        {
          t: "The probability that the null hypothesis is true in the study",
          why: "No test gives that directly."
        },
        {
          t: "How large the effect is",
          why: "That is the effect size, which is one input to power."
        },
        {
          t: "The p-value of a significant result",
          why: "Power is a property of the study design, not of one result."
        }
      ]
    },
    {
      id: "t3u6-q39",
      lesson: "t3u6-l11",
      level: 2,
      q: "A study makes 8 pre-planned comparisons and wants an overall α of 0.05. What is the Bonferroni threshold for each test?",
      options: [
        {
          t: "0.00625",
          ok: true,
          why: "0.05 ÷ 8 = 0.00625."
        },
        {
          t: "0.4",
          why: "That multiplies by 8 instead of dividing."
        },
        {
          t: "0.05",
          why: "That is the uncorrected threshold."
        },
        {
          t: "0.0125",
          why: "That divides by 4, not by the 8 comparisons."
        }
      ]
    },
    {
      id: "t3u6-q40",
      lesson: "t3u6-l5",
      level: 3,
      q: "A pilot study of 12 people per group finds that a new physiotherapy routine is “not significantly better” (p = 0.30). The team concludes it doesn’t work. What is the best response?",
      options: [
        {
          t: "The result is inconclusive, since power is low",
          ok: true,
          why: "With so few people, power to detect a moderate effect is low, so look at the confidence interval. Not significant means not shown, not shown false; a small study can easily miss a real effect."
        },
        {
          t: "Correct: p > 0.05 shows that there is no effect at all",
          why: "That confuses absence of evidence with evidence of absence."
        },
        {
          t: "They should switch to a one-sided test to get a smaller p",
          why: "Switching after seeing the data would be a misuse, and wouldn’t make the study more informative."
        },
        {
          t: "They made a type I error",
          why: "A type I error is a false alarm. If the routine does help, the risk here is a type II error (a miss)."
        }
      ]
    },
    {
      id: "t3u6-q41",
      lesson: "t3u6-l11",
      level: 2,
      q: "Five pre-planned tests give p = 0.004, 0.011, 0.016, 0.03 and 0.5. Using Holm’s method at an overall α of 0.05, how many results are significant?",
      options: [
        {
          t: "3",
          ok: true,
          why: "Holm’s limits are 0.01, 0.0125, 0.0167, 0.025 and 0.05. 0.004, 0.011 and 0.016 pass; 0.03 > 0.025 fails, so Holm stops at 3."
        },
        {
          t: "1",
          why: "1 is the Bonferroni count (only 0.004 < 0.01). Holm’s limit rises at each step."
        },
        {
          t: "4",
          why: "4 is the Benjamini–Hochberg count (0.03 ≤ 4 × 0.01). Holm compares 0.03 with 0.05 ÷ 2 = 0.025, and it fails."
        },
        {
          t: "5",
          why: "Holm stops at the first failure, 0.03; and 0.5 is far above every limit."
        }
      ]
    },
    {
      id: "t3u6-q42",
      lesson: "t3u6-l11",
      level: 3,
      q: "A marketing team tests a new email design separately in 12 customer groups (by age, region and device). One group shows p = 0.03; the other 11 don’t. They plan to target that group. What should they consider first?",
      options: [
        {
          t: "One p near 0.03 is quite likely by chance across 12 tests",
          ok: true,
          why: "Correct for multiple testing or confirm it in a new test. With 12 true nulls, the chance of at least one p < 0.05 is about 46%. After Bonferroni (0.05 ÷ 12 ≈ 0.004), 0.03 isn’t significant."
        },
        {
          t: "The group with p = 0.03 is proven to respond",
          why: "One hit among 12 tests is weak evidence on its own."
        },
        {
          t: "The other 11 groups definitely don’t respond",
          why: "Non-significant results don’t show absence of an effect, especially in small subgroups."
        },
        {
          t: "They should combine the 12 p-values by averaging them together",
          why: "Averaging p-values isn’t a valid way to combine tests."
        }
      ]
    },
    {
      id: "t3u6-q43",
      lesson: "t3u6-l11",
      level: 2,
      q: "Five pre-planned tests give p = 0.003, 0.008, 0.02, 0.035 and 0.30. Using the Benjamini–Hochberg method with a false discovery rate of 0.05, how many results are declared significant?",
      options: [
        {
          t: "4",
          ok: true,
          why: "Limits are k × 0.01: 0.01, 0.02, 0.03, 0.04, 0.05. The largest rank with p ≤ its limit is 4 (0.035 ≤ 0.04), so ranks 1 to 4 count."
        },
        {
          t: "2",
          why: "2 is the Bonferroni (and Holm) count. BH compares each sorted p with a rising limit."
        },
        {
          t: "3",
          why: "0.035 is below its limit of 4 × 0.01 = 0.04, so rank 4 counts too."
        },
        {
          t: "5",
          why: "0.30 is far above its limit of 0.05."
        }
      ]
    },
    {
      id: "t3u6-q44",
      lesson: "t3u6-l5",
      level: 3,
      q: "Across many well-run studies of a treatment with no effect, which pattern of p-values would you expect?",
      options: [
        {
          t: "Spread evenly between 0 and 1, with about 5% below 0.05",
          ok: true,
          why: "Under a true null hypothesis (and a valid continuous test), p-values are uniformly distributed."
        },
        {
          t: "Mostly close to 1",
          why: "Large p-values aren’t especially common under H₀. Every range of the same width is equally likely."
        },
        {
          t: "Mostly close to 0.5",
          why: "There is no peak at 0.5; the distribution is flat."
        },
        {
          t: "Mostly below 0.05",
          why: "That pattern suggests a real effect (or p-hacking), not a true null."
        }
      ]
    },
    {
      id: "t3u6-q45",
      lesson: "t3u6-l5",
      level: 2,
      q: "A team lowers its significance level from 0.05 to 0.01 but keeps the same sample size. What happens?",
      options: [
        {
          t: "False alarms become rarer, but power falls",
          ok: true,
          why: "Real effects are missed more often. For the same data, a stricter threshold trades type I errors for type II errors."
        },
        {
          t: "Both kinds of error become rarer, because the test is stricter",
          why: "Only more (or better) data can reduce both at once."
        },
        {
          t: "Power goes up",
          why: "A stricter threshold is harder to cross, so power goes down."
        },
        {
          t: "Nothing changes except the p-values",
          why: "The p-values stay the same; the threshold for calling them significant changes."
        }
      ]
    },
    {
      id: "t3u6-q46",
      lesson: "t3u6-l1",
      level: 1,
      q: "What does “sampling variability” mean?",
      options: [
        {
          t: "Different random samples give slightly different statistics, just by chance",
          ok: true,
          why: "Different people are picked each time, so the sample mean changes a little from sample to sample. It isn’t a mistake."
        },
        {
          t: "A mistake made when the data were collected",
          why: "Sampling variability happens even when everything is done correctly. Mistakes are a separate problem."
        },
        {
          t: "The spread of the values within one sample",
          why: "That is the sample’s SD. Sampling variability is about how a statistic changes between samples."
        },
        {
          t: "The difference between the population and the sampling frame",
          why: "That is a coverage problem. Sampling variability is the chance wobble between random samples."
        }
      ]
    },
    {
      id: "t3u6-q47",
      lesson: "t3u6-l1",
      level: 2,
      q: "Means of random samples of 16 values have a standard error of 2.5. What is the SD of single values in the population?",
      options: [
        {
          t: "10",
          ok: true,
          why: "SE = σ ÷ √n, so σ = SE × √n = 2.5 × √16 = 2.5 × 4 = 10."
        },
        {
          t: "40",
          why: "That multiplies by n (2.5 × 16). Going back from the SE multiplies by √n = 4."
        },
        {
          t: "0.625",
          why: "That divides by 4. Single values vary **more** than means, so σ is bigger than the SE."
        },
        {
          t: "2.5",
          why: "2.5 is the SE of the mean. Single values vary more: σ = 2.5 × √16."
        }
      ]
    },
    {
      id: "t3u6-q48",
      lesson: "t3u6-l1",
      level: 3,
      q: "Kenji and Mei each take a random sample from the same population of commute times. Kenji asks 25 people; Mei asks 100. Whose sample mean is likely to be closer to the population mean?",
      options: [
        {
          t: "Mei’s: her standard error is half of Kenji’s",
          ok: true,
          why: "SE = σ ÷ √n. √100 = 10 and √25 = 5, so Mei’s SE is half of Kenji’s. Her mean is usually closer, though not always."
        },
        {
          t: "Mei’s: her standard error is a quarter of Kenji’s",
          why: "Four times the sample size halves the SE (√4 = 2); it doesn’t divide it by 4."
        },
        {
          t: "Neither: both are random samples, so both are equally close",
          why: "Both are unbiased, but the bigger sample’s mean varies less from sample to sample."
        },
        {
          t: "Kenji’s: smaller samples are easier to check for mistakes",
          why: "Checking is a separate issue. Chance variation is smaller in the bigger sample."
        }
      ]
    },
    {
      id: "t3u6-q49",
      lesson: "t3u6-l2",
      level: 2,
      q: "The SD of 20 measurements is in cell B2. Which formula gives the margin of error of a 95% confidence interval for their mean?",
      options: [
        {
          t: "=CONFIDENCE.T(0.05,B2,20)",
          ok: true,
          why: "CONFIDENCE.T takes alpha (1 − 0.95 = 0.05), the SD and n, and returns t* × s ÷ √n."
        },
        {
          t: "=CONFIDENCE.T(0.95,B2,20)",
          why: "The first argument is alpha, 1 minus the confidence level. 0.95 would ask for a 5% interval."
        },
        {
          t: "=CONFIDENCE(0.05,B2,20)",
          why: "CONFIDENCE uses the normal multiplier 1.96 instead of t*, so the margin is too narrow when the SD is estimated from 20 values."
        },
        {
          t: "=T.INV.2T(0.05,19)",
          why: "That is only the multiplier t* (2.093). The margin is t* times the SE, B2 ÷ √20."
        }
      ]
    },
    {
      id: "t3u6-q50",
      lesson: "t3u6-l7",
      level: 2,
      q: "A random sample of 400 people includes 180 who cycle at least once a week. What is the 95% confidence interval for the population percentage?",
      options: [
        {
          t: "About 40.1% to 49.9%",
          ok: true,
          why: "p̂ = 180 ÷ 400 = 0.45. SE = √(0.45 × 0.55 ÷ 400) = 0.0249. Margin = 1.96 × 0.0249 = 0.049. So 45% ± 4.9 points."
        },
        {
          t: "About 42.5% to 47.5%",
          why: "That is 45% ± one SE (2.5 points). The 95% margin is 1.96 × SE."
        },
        {
          t: "About 35.3% to 54.7%",
          why: "That uses a margin of 9.7 points, twice the right one. The margin is 1.96 × 0.0249 = 0.049."
        },
        {
          t: "About 175 to 185 people",
          why: "An interval for a proportion is about the population percentage, not a count in the sample."
        }
      ]
    },
    {
      id: "t3u6-q51",
      lesson: "t3u6-l7",
      level: 2,
      q: "A 95% confidence interval for a mean runs from 20 to 30. Which could be the 90% interval from the same data?",
      options: [
        {
          t: "21 to 29",
          ok: true,
          why: "A lower confidence level uses a smaller multiplier, so the interval is narrower. It keeps the same center, 25."
        },
        {
          t: "18 to 32",
          why: "That is wider. A wider interval goes with a **higher** confidence level, such as 99%."
        },
        {
          t: "20 to 30",
          why: "The width changes with the confidence level, because the multiplier changes."
        },
        {
          t: "22 to 31",
          why: "The center stays at the estimate, 25. Only the width changes."
        }
      ]
    },
    {
      id: "t3u6-q52",
      lesson: "t3u6-l3",
      level: 1,
      q: "Amara tests whether a new guide changes the time people need for a task. What does the null hypothesis say?",
      options: [
        {
          t: "The guide makes no difference to the average task time",
          ok: true,
          why: "H₀ is the “nothing going on” claim. The test asks how surprising the data would be if it were true."
        },
        {
          t: "The new guide makes the task faster",
          why: "That is a one-sided alternative hypothesis, not the null."
        },
        {
          t: "The two sample means are exactly equal",
          why: "Hypotheses are about the population, not the sample. Sample means almost always differ a little."
        },
        {
          t: "The p-value is below 0.05",
          why: "That is a decision rule, not a hypothesis."
        }
      ]
    },
    {
      id: "t3u6-q53",
      lesson: "t3u6-l3",
      level: 2,
      q: "A permutation test comparing two teaching methods gives p = 0.24. What is the best conclusion?",
      options: [
        {
          t: "A difference this large would be quite common by chance alone, so this test doesn’t show a real difference",
          ok: true,
          why: "About a quarter of random splits give a gap at least this big, so the data fit well with H₀. That isn’t proof of no difference."
        },
        {
          t: "The methods are proven to be equally good",
          why: "A large p-value means the data don’t show a difference. It can’t prove there is none; a small study can easily miss one."
        },
        {
          t: "There is a 24% chance that the methods differ",
          why: "A p-value is calculated assuming no difference; it isn’t the probability of a difference."
        },
        {
          t: "The new method is 24% better",
          why: "A p-value says nothing about the size of the difference."
        }
      ]
    },
    {
      id: "t3u6-q54",
      lesson: "t3u6-l3",
      level: 3,
      q: "A test of a new checkout design gives p = 0.03. The manager says: “So there’s a 97% chance the new design really works.” What is wrong?",
      options: [
        {
          t: "A p-value is calculated by assuming the design makes no difference, so it can’t be the chance that it works",
          ok: true,
          why: "p = 0.03 says that a result this extreme would happen about 3% of the time if the design did nothing. The chance that the design works also depends on things the test doesn’t know."
        },
        {
          t: "Nothing: 1 − p is the chance the effect is real",
          why: "That is a common misreading. p is a probability about the data, assuming H₀, not about H₀ itself."
        },
        {
          t: "The manager should have said 3% instead of 97%",
          why: "3% isn’t the chance the design fails either. A p-value isn’t a probability of any hypothesis."
        },
        {
          t: "p-values can only be used with very large samples",
          why: "Small samples can have valid p-values. The problem is the interpretation."
        }
      ]
    },
    {
      id: "t3u6-q55",
      lesson: "t3u6-l8",
      level: 2,
      q: "Group A: 9 people, SD 6. Group B: 16 people, SD 8. What is the standard error of the difference in means?",
      options: [
        {
          t: "About 2.83",
          ok: true,
          why: "√(6²/9 + 8²/16) = √(36/9 + 64/16) = √(4 + 4) = √8 ≈ 2.83."
        },
        {
          t: "4",
          why: "That adds the two SEs (6 ÷ 3 = 2 and 8 ÷ 4 = 2). Square each SE, add them, then take the square root: √8 ≈ 2.83."
        },
        {
          t: "8",
          why: "8 is the sum of the squared SEs (4 + 4). Take its square root: √8 ≈ 2.83."
        },
        {
          t: "About 2.0",
          why: "2 is the SE of one group alone (6 ÷ 3 or 8 ÷ 4). The difference combines both."
        }
      ]
    },
    {
      id: "t3u6-q56",
      lesson: "t3u6-l8",
      level: 1,
      q: "What does `=T.DIST.2T(t, df)` return?",
      options: [
        {
          t: "The area in both tails of the t curve beyond ±t: the two-sided p-value",
          ok: true,
          why: "“2T” means two tails. For a t statistic and its df, this area is the two-sided p-value."
        },
        {
          t: "The multiplier t* for a 95% interval",
          why: "That is T.INV.2T(0.05, df). T.DIST.2T goes the other way, from t to an area."
        },
        {
          t: "The t statistic itself",
          why: "You give it t; it returns an area."
        },
        {
          t: "The probability that H₀ is true",
          why: "No function gives that. The area is how often a t this extreme would happen if H₀ were true."
        }
      ]
    },
    {
      id: "t3u6-q57",
      lesson: "t3u6-l8",
      level: 3,
      q: "Which sentence reports a two-sample comparison best?",
      options: [
        {
          t: "“Group B scored 4.1 points higher on average (95% CI 1.1 to 7.1; Welch t = 2.80, df = 37.5, p = 0.008).”",
          ok: true,
          why: "It gives the size, the interval, the test used and the p-value: how much, how sure and how surprising under H₀."
        },
        {
          t: "“The difference was significant (p < 0.05).”",
          why: "It hides the size of the difference and the interval, and doesn’t say which test was used."
        },
        {
          t: "“Group B was proven better (p = 0.008).”",
          why: "A test doesn’t prove anything, and a p-value alone says nothing about how big the difference is."
        },
        {
          t: "“There is a 99.2% chance that Group B is better.”",
          why: "1 − p is not the probability that the effect is real."
        }
      ]
    },
    {
      id: "t3u6-q67",
      lesson: "t3u6-l8",
      level: 2,
      q: "A Welch t-test gives t = −3.1 with 40 degrees of freedom. Which spreadsheet formula gives the two-sided p-value?",
      options: [
        {
          t: "=T.DIST.2T(ABS(-3.1),40)",
          ok: true,
          why: "T.DIST.2T needs a positive t, so ABS drops the minus sign. It returns the area in both tails beyond ±3.1."
        },
        {
          t: "=T.DIST.2T(-3.1,40)",
          why: "T.DIST.2T doesn’t accept a negative t; it shows an error. Use ABS(-3.1) or type 3.1."
        },
        {
          t: "=T.INV.2T(0.05,40)",
          why: "That gives the 95% multiplier t* (2.02), not a p-value."
        },
        {
          t: "=T.TEST(-3.1,40,2,3)",
          why: "T.TEST needs the two ranges of raw data, not t and df."
        }
      ]
    },
    {
      id: "t3u6-q58",
      lesson: "t3u6-l9",
      level: 2,
      q: "A sample of 16 jars has a mean of 52 g; the label says 50 g. The sample SD is 4 g. What is the one-sample t statistic?",
      options: [
        {
          t: "2.0",
          ok: true,
          why: "SE = 4 ÷ √16 = 1. t = (52 − 50) ÷ 1 = 2.0, with df = 15."
        },
        {
          t: "0.5",
          why: "That divides by the SD (2 ÷ 4). Divide by the SE, 4 ÷ √16 = 1."
        },
        {
          t: "8.0",
          why: "That divides by 4 ÷ 16 = 0.25. The SE divides by √16 = 4."
        },
        {
          t: "1.0",
          why: "1.0 is the standard error (4 ÷ √16). t is the difference from 50 divided by the SE: 2 ÷ 1 = 2.0."
        }
      ]
    },
    {
      id: "t3u6-q59",
      lesson: "t3u6-l9",
      level: 1,
      q: "A paired t-test is the same as a one-sample t-test on what?",
      options: [
        {
          t: "The differences within each pair, tested against 0",
          ok: true,
          why: "Each pair gives one change; the test asks whether the mean change differs from 0."
        },
        {
          t: "All the measurements from both times together",
          why: "Pooling them would mix up people and throw away the pairing."
        },
        {
          t: "The before measurements only",
          why: "The test is about change, so it needs both measurements of each pair."
        },
        {
          t: "The two group means, tested against each other",
          why: "That is a two-sample test, which ignores the pairing."
        }
      ]
    },
    {
      id: "t3u6-q60",
      lesson: "t3u6-l9",
      level: 3,
      q: "Before any data are collected, a quality team writes down that it will act only if a new machine fills bottles **below** 500 ml on average; overfilling is not a concern. Which test fits?",
      options: [
        {
          t: "A one-sided test (“mean below 500 ml”), chosen in advance for a stated reason",
          ok: true,
          why: "The direction is fixed before seeing the data, and a result in the other direction would be treated as “no problem”. That is when a one-sided test is fair."
        },
        {
          t: "A two-sided test, because one-sided tests are never allowed",
          why: "One-sided tests are allowed when the direction is chosen in advance for a good reason, as here."
        },
        {
          t: "Run a two-sided test first, then switch to one-sided if p is close to 0.05",
          why: "Switching after seeing the data doubles the real false-alarm rate."
        },
        {
          t: "A paired t-test",
          why: "Nothing is measured twice here. One mean is compared with a fixed value."
        }
      ]
    },
    {
      id: "t3u6-q61",
      lesson: "t3u6-l4",
      level: 2,
      q: "A 2 × 2 table has these cell contributions (O − E)² ÷ E: 1.2, 0.4, 2.0 and 0.9. What is χ², and how many degrees of freedom does it have?",
      options: [
        {
          t: "χ² = 4.5 with 1 df",
          ok: true,
          why: "χ² adds the contributions: 1.2 + 0.4 + 2.0 + 0.9 = 4.5. df = (2 − 1) × (2 − 1) = 1."
        },
        {
          t: "χ² = 4.5 with 4 df",
          why: "4 is the number of cells. For a two-way table, df = (r − 1)(c − 1) = 1."
        },
        {
          t: "χ² = 1.125 with 1 df",
          why: "That is the average contribution. χ² is the sum."
        },
        {
          t: "χ² = 2.0 with 1 df",
          why: "2.0 is the largest single contribution. χ² adds all four."
        }
      ]
    },
    {
      id: "t3u6-q62",
      lesson: "t3u6-l4",
      level: 3,
      q: "A chi-square test of a 2 × 3 table of counts gives χ² = 1.1, df = 2, p = 0.58. What is the best conclusion?",
      options: [
        {
          t: "The counts fit well with no association; this test gives no evidence of one",
          ok: true,
          why: "A χ² this small is common when the variables are unrelated. That isn’t proof of independence, especially in a small sample."
        },
        {
          t: "The two variables are proven to be independent",
          why: "A large p-value means no evidence of association, not proof that there is none."
        },
        {
          t: "There is a strong association, because p is large",
          why: "A large p means the table fits independence well. Large χ² and small p would point to an association."
        },
        {
          t: "The test is invalid, because χ² is small",
          why: "A small χ² is a valid result: observed counts close to expected counts."
        }
      ]
    },
    {
      id: "t3u6-q63",
      lesson: "t3u6-l10",
      level: 2,
      q: "For students who studied 4 to 20 hours, exam scores follow ŷ = 30 + 2.5x, where x is hours of study. What score does the line predict for 10 hours?",
      options: [
        {
          t: "55",
          ok: true,
          why: "ŷ = 30 + 2.5 × 10 = 30 + 25 = 55. 10 hours is inside the data (4 to 20 hours), so this is a reasonable prediction."
        },
        {
          t: "32.5",
          why: "That adds the slope once (30 + 2.5). Multiply the slope by x first: 2.5 × 10 = 25."
        },
        {
          t: "325",
          why: "That multiplies (30 + 2.5) by 10. Only the slope is multiplied by x."
        },
        {
          t: "25",
          why: "25 is 2.5 × 10. Add the intercept, 30."
        }
      ]
    },
    {
      id: "t3u6-q64",
      lesson: "t3u6-l5",
      level: 2,
      q: "A lab runs 200 tests at α = 0.05, and in every one the null hypothesis is true. About how many tests will be “significant”?",
      options: [
        {
          t: "About 10",
          ok: true,
          why: "When H₀ is true, each test has a 5% chance of a false alarm: 0.05 × 200 = 10."
        },
        {
          t: "None",
          why: "Even when nothing is going on, about 5% of valid tests give p < 0.05. That is what α means."
        },
        {
          t: "About 190",
          why: "190 is the number expected **not** to be significant (95% of 200)."
        },
        {
          t: "About 50",
          why: "That would be a 25% false-alarm rate. With α = 0.05, expect 5% of 200."
        }
      ]
    },
    {
      id: "t3u6-q65",
      lesson: "t3u6-l11",
      level: 2,
      q: "Five tests give p = 0.001, 0.012, 0.014, 0.045 and 0.2. Using Benjamini–Hochberg with a false discovery rate of 0.05, how many results are significant?",
      options: [
        {
          t: "3",
          ok: true,
          why: "The limits are rank × 0.01: 0.01, 0.02, 0.03, 0.04, 0.05. The largest rank that passes is 3 (0.014 ≤ 0.03); 0.045 > 0.04 and 0.2 > 0.05 fail."
        },
        {
          t: "1",
          why: "1 is the Bonferroni count (only 0.001 < 0.01). BH’s limit rises with the rank."
        },
        {
          t: "4",
          why: "The fourth p-value, 0.045, is above its limit of 4 × 0.01 = 0.04, and no larger rank passes."
        },
        {
          t: "5",
          why: "0.2 is far above its limit of 0.05."
        }
      ]
    },
    {
      id: "t3u6-q66",
      lesson: "t3u6-l11",
      level: 1,
      q: "What does the false discovery rate measure?",
      options: [
        {
          t: "The expected share of false alarms among the results called significant",
          ok: true,
          why: "Benjamini–Hochberg controls this share, which allows a few false alarms in exchange for more power."
        },
        {
          t: "The chance of at least one false alarm in a set of tests",
          why: "That is the family-wise error rate, which Bonferroni and Holm control."
        },
        {
          t: "The share of real effects that a study misses",
          why: "That is about type II errors and power."
        },
        {
          t: "The significance level of each single test",
          why: "α is the false-alarm rate of one test when H₀ is true."
        }
      ]
    }
  ]
});

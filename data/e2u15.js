/* Social Science Primers · Unit 11 (e2u15) · The whole economy: GDP, inflation and jobs (Economics primer, Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u15", track:"e2", n:11, title:"The whole economy: GDP, inflation and jobs", icon:"📈",
  blurb:"Twelve lessons on macroeconomics, the study of the whole economy. Start with the circular flow of spending and income. Then measure output with GDP in three ways, take out price changes and ask what GDP misses. See where long-run growth and productivity come from, and why economies go through booms and recessions. Learn who counts as unemployed, the kinds of unemployment, and what causes inflation. Put it together with aggregate demand and supply and the Phillips curve debate, and finish by reading economic news and data releases with care.",
  goals:[
    "Explain the circular flow. Explain why total spending, total income and total output are equal for a whole economy",
    "Explain GDP and its three approaches, convert nominal figures to real ones with a base year, and calculate growth rates and GDP per person",
    "Say what GDP leaves out, such as unpaid work, much informal work, the environment and how income is shared",
    "Explain where long-run growth and productivity come from, and use the rule of 70. Describe how recessions are dated in different places",
    "Use the ILO rules to decide who is unemployed, and calculate the unemployment rate. Tell the three main kinds of unemployment apart",
    "Calculate inflation from a price index, explain demand-pull, cost-push and expectations, and say who wins and who loses",
    "Describe total demand and total supply in words, and outline the Phillips curve debate. Read economic data releases with care"
  ],
  read:[
    {book:"osecon", where:"Chapter 19 “The Macroeconomic Perspective”, Chapter 20 “Economic Growth”, Chapter 21 “Unemployment” and Chapter 22 “Inflation”", note:"The companion chapters for Lessons 1–10. The book’s data are mostly from the United States; the lessons add examples from other regions."},
    {book:"osecon", where:"Chapter 24 “The Aggregate Demand/Aggregate Supply Model” and Chapter 25, Section 25.3 “The Phillips Curve”", note:"For Lesson 11. The book uses more diagrams than this unit; read it after the lesson."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Macroeconomics and the circular flow ===================== */
  {id:"e2u15-l1", title:"The whole economy: macroeconomics and the circular flow", minutes:70,
   hook:{q:"In one year, the households, firms and government of an imaginary country spend 500 billion pesos on new goods and services made in that country. Roughly how much income do people in that country earn from making them?", options:["Much less, because shops keep most of the money","About 500 billion pesos","Much more, because each peso is spent many times","Nobody can know"], answer:1, reveal:"**About 500 billion pesos.** Every peso spent on something new is a peso of income for someone: wages for workers, profits for owners, rent, or taxes for the government. So, for the whole economy, spending and income are two views of the same total. This lesson draws that idea as a circle of money and goods, the starting point of all macroeconomics."},
   goals:[
     "Explain what macroeconomics studies and name its three big measures: output, prices and jobs",
     "Draw and explain a simple circular flow between households and firms",
     "Explain why, for a whole economy, total spending equals total income",
     "Tell leakages from the circle (such as saving) from injections into it (such as exports)"
   ],
   learn:[
    {h:"From one shop to the whole economy", body:[
      {lead:"So far in this primer you have looked at choices and markets one at a time. Now step back and look at a whole country."},
      "In Units 9 and 10 you studied [[microeconomics]]: how one person, one firm or one market makes choices. A bakery sets the price of bread. A student decides whether to take a part-time job. [[macroeconomics|Macroeconomics]] asks questions about the economy as a whole. How much does the whole country produce? Are prices in general rising? Can people who want a job find one?",
      "Think of a forest. Microeconomics studies single trees. Macroeconomics studies the forest: how big it is, whether it is growing, and what happens in a storm. Both views are useful, and they explain each other. A forest is made of trees. But some things, like a forest fire, only make sense when you look at the whole forest.",
      "Macroeconomics follows three big measures. This unit takes them one by one:",
      {table:[["Big question","Main measure","Lessons"],["How much does the economy produce?","Gross domestic product (GDP)","2–7"],["Are prices in general rising?","The inflation rate","10–11"],["Can people find work?","The unemployment rate","8–9"]]},
      "Economists also separate two time scales. In the **long run**, over decades, the question is growth: why some countries became much richer than others (Lessons 5 and 6). In the **short run**, over months and a few years, the question is ups and downs: why economies sometimes shrink and people lose jobs (Lessons 7 and 11)."
    ]},
    {h:"The simplest circular flow", body:[
      "To see the whole economy, economists use a simple picture called the [[circular-flow|circular flow]]. In its simplest form there are only two groups of actors:",
      {list:[
        "**Households**: people and families. They own the **factors of production**: their own work (labor), and any land or savings (capital) they have.",
        "**Firms**: businesses of every size, from a street food stall to a car maker. They use those factors to produce goods and services."
      ]},
      "The two groups meet in two kinds of market. In the **market for goods and services**, firms sell food, phones, haircuts and bus rides to households. In the **market for factors of production**, households sell their work to firms, and rent out land or lend savings.",
      {fig:'<svg viewBox="0 0 340 380"><defs><marker id="e2u15-l1-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="110" y="12" width="120" height="44" rx="10" stroke-width="2"/><text x="170" y="39" text-anchor="middle">Households</text><rect class="d-lup" x="110" y="324" width="120" height="44" rx="10" stroke-width="2"/><text x="170" y="351" text-anchor="middle">Firms</text><rect class="d-panel" x="6" y="148" width="132" height="84" rx="10" stroke-width="1.5"/><text x="72" y="174" text-anchor="middle">Market for</text><text x="72" y="192" text-anchor="middle">goods and</text><text x="72" y="210" text-anchor="middle">services</text><rect class="d-panel" x="202" y="148" width="132" height="84" rx="10" stroke-width="1.5"/><text x="268" y="174" text-anchor="middle">Market for</text><text x="268" y="192" text-anchor="middle">work, land</text><text x="268" y="210" text-anchor="middle">and capital</text><path class="d-ink" d="M112 50 Q60 70 60 144" fill="none" stroke-width="2.5" marker-end="url(#e2u15-l1-ar)"/><text class="s" x="80" y="100">spending</text><path class="d-ink" d="M60 236 Q60 310 110 330" fill="none" stroke-width="2.5" marker-end="url(#e2u15-l1-ar)"/><text class="s" x="84" y="282">sales</text><text class="s" x="84" y="298">revenue</text><path class="d-ink" d="M230 330 Q280 310 280 236" fill="none" stroke-width="2.5" marker-end="url(#e2u15-l1-ar)"/><text class="s" x="256" y="282" text-anchor="end">wages, rent,</text><text class="s" x="256" y="298" text-anchor="end">profits</text><path class="d-ink" d="M280 144 Q280 70 228 50" fill="none" stroke-width="2.5" marker-end="url(#e2u15-l1-ar)"/><text class="s" x="262" y="100" text-anchor="end">income</text></svg>', alt:"A circle of arrows. Households at the top send spending to the market for goods and services on the left, which passes it to firms at the bottom as sales revenue. Firms send wages, rent and profits through the market for work, land and capital on the right, which returns to households as income. Money flows counterclockwise around the circle.", cap:"The simplest circular flow. Money goes around one way; goods, services and work go around the other way."},
      "Follow the money around the circle. Households spend money in the goods market. That money becomes the firms’ sales revenue. Firms pay it out as wages, rent and profits in the factor market. Those payments become households’ income, which they spend again.",
      "Real things go the other way. Firms send goods and services to households. Households send their work to firms.",
      {ex:"Lucía drives a bus in Lima. Each month the bus company pays her a wage: money flows from a firm to a household, and her work flows from her to the firm.\nShe spends part of her wage at a market stall that sells fruit. Money flows from a household to a firm, and fruit flows the other way.\nThe stall owner pays her helper and keeps the rest as profit. Both are household income again, so the circle continues.", label:"Worked example: one wage around the circle"}
    ]},
    {h:"Spending is income", body:[
      "The circle shows one of the most useful ideas in economics. **Every purchase is also someone’s income.** When you pay for a haircut, the money becomes income for the hairdresser and the salon owner. It may also pay rent to the building’s owner and taxes to the government.",
      "So add up all the spending on new goods and services in a country in a year. Then add up all the income earned from producing them. The two totals are the same. Both totals also equal the value of everything produced. Lesson 2 shows that statisticians use exactly this idea to measure an economy in three ways.",
      {ex:"An imaginary island economy has one year of activity:\nHouseholds spend 70 million rupees on food, clothes and services.\nThe island government buys 20 million rupees of road repairs.\nFirms buy 10 million rupees of new fishing boats.\nTotal spending = 70 + 20 + 10 = 100 million rupees.\nThat 100 million is paid out as wages, rent, profits and taxes on production, so total income is also 100 million rupees.", label:"Worked example: spending equals income (invented figures)"},
      {key:"For the whole economy, total spending on new goods and services, total income from producing them, and the value of what is produced are three views of one total."},
      {h:"Your turn 1"},
      "Another imaginary economy. Households spend 450 billion naira, firms spend 120 billion on new machines and buildings, and the government buys 130 billion of services. In your notes, write the total spending and the total income. The answers are at the start of the next part."
    ]},
    {h:"Leaks and additions: saving, taxes and imports", body:[
      "**Answers to Your turn 1.** Total spending = 450 + 120 + 130 = **700 billion naira**. Total income is also **700 billion naira**, because every naira spent is someone’s income.",
      "The real economy has more than households and firms. Money can **leave** the simple circle in three ways. Economists call these **leakages**:",
      {list:[
        "**Saving.** Households do not spend all their income. They keep some in a bank or a pension fund.",
        "**Taxes.** Part of income goes to the government.",
        "**Imports.** Part of spending buys goods made in other countries, so that income goes to firms abroad."
      ]},
      "Money can also **enter** the circle in three ways, called **injections**:",
      {list:[
        "**Investment.** Firms borrow savings (through banks and financial markets) to buy new machines, buildings and equipment.",
        "**Government spending.** The government spends tax money on teachers, nurses, roads and much more.",
        "**Exports.** Buyers in other countries spend money on goods and services made here."
      ]},
      {table:[["Leakage (leaves the circle)","Matching injection (enters the circle)"],["Saving by households","Investment by firms"],["Taxes paid to the government","Government spending"],["Imports from abroad","Exports to buyers abroad"]]},
      "If injections are larger than leakages, total spending grows. If leakages are larger, total spending shrinks. Banks, which turn savings into loans, are a big topic of their own, so Unit 12 explains them. The government’s budget is also in Unit 12. Trade with other countries comes back in Lesson 11."
    ]},
    {h:"When spending falls: a chain reaction", body:[
      "Because spending is income, a fall in spending in one place can spread. Here is a simple chain:",
      {ol:[
        "Many households become worried about their jobs, so they spend less on restaurants and travel.",
        "Restaurants and travel firms earn less income, so they cut staff hours or jobs.",
        "Those workers now have less income, so they spend less in shops.",
        "Shops earn less, and the chain continues."
      ]},
      "The British economist John Maynard Keynes (see {{john-maynard-keynes}}) made this kind of chain central to his *General Theory* (1936), written during the Great Depression. One famous result is the **paradox of thrift**. For one family, saving more is sensible. But if everyone saves more at the same time, total spending falls, incomes fall, and the country may end up saving no more than before.",
      "Economists still debate how strong these chains are. Some stress that extra saving also pays for new investment through banks, which can make up for the fall in spending. Others stress that firms rarely invest more when sales are falling. Lessons 7 and 11 come back to this debate.",
      {warn:"The circular flow is a model: a simple picture that leaves out a lot. It ignores unpaid work at home, most informal work, and the environment. Lesson 4 looks at what these gaps mean for GDP."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Macroeconomics is just microeconomics with bigger numbers.","Some things, like a fall in total spending spreading from firm to firm, only appear when you look at the whole economy."],["When I spend money, it disappears.","Your spending becomes someone else’s income: wages, profits, rent or taxes."],["Saving is always good for the whole economy.","Saving is useful for one family and pays for investment. But if everyone saves more at once, total spending and incomes can fall."],["Imports are a leakage, so they are bad.","“Leakage” only means the money leaves the domestic circle. Imports also give people goods they want, and other countries buy our exports."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["macroeconomics","microeconomics","circular-flow","gdp"]}
    ]}
   ],
   try:[
    {id:"e2u15-l1-x1", after:0, type:"sort", q:"Is each question mainly about **microeconomics** or **macroeconomics**?", buckets:["Microeconomics","Macroeconomics"], items:[
      {t:"Why did the price of avocados rise at one market this month?", b:0, why:"One product in one market: a microeconomic question."},
      {t:"Why are prices across the whole country rising faster this year?", b:1, why:"A general rise in prices is inflation. It is a topic for macroeconomics."},
      {t:"Should a small café hire a second cook?", b:0, why:"One firm’s choice is microeconomics."},
      {t:"Why did the share of people without work rise across the country?", b:1, why:"The national unemployment rate is one of the three big macroeconomic measures."},
      {t:"How much did the whole economy produce last year?", b:1, why:"Total output, measured by GDP, is the core macroeconomic measure."},
      {t:"How does a tax on sugary drinks change what one family buys?", b:0, why:"How one household responds to one price is a microeconomic question."}
    ]},
    {id:"e2u15-l1-x2", after:1, type:"match", q:"Match each flow in the simple circular flow with its description.", pairs:[
      ["Households → goods market → firms","Spending that becomes firms’ sales revenue","Households pay for goods and services, and the money goes to the firms that sell them."],
      ["Firms → factor market → households","Wages, rent and profits that become household income","Firms pay for work, land and capital, which households own."],
      ["Firms → households, through the goods market","Goods and services","Real things flow from firms to the households that buy them."],
      ["Households → firms, through the factor market","Work, land and capital","Households supply the factors that firms use to produce."]
    ]},
    {id:"e2u15-l1-x3", after:2, type:"number", q:"Invented figures. In one year, households in a small country spend 340 million euros on new goods and services. Firms spend 90 million on new equipment. The government buys 70 million of services. Ignoring trade, what is the country’s total **income** from producing these things?", answer:500, tol:0, unit:"million euros", why:"Total spending = 340 + 90 + 70 = **500 million euros**. Every euro spent on new goods and services is someone’s income, so total income is also 500 million.", wrongs:[
      {v:340, why:"340 is household spending only. Firms’ and the government’s spending also become someone’s income."},
      {v:1000, why:"You counted the same money twice, once as spending and once as income. They are two views of the same 500 million, not two separate amounts."},
      {v:430, why:"You left out government spending. Payments to teachers or builders are income too."}
    ]},
    {id:"e2u15-l1-x4", after:3, type:"sort", q:"Is each item a **leakage** from the circular flow or an **injection** into it?", buckets:["Leakage","Injection"], items:[
      {t:"A family puts part of its income into a savings account", b:0, why:"Saving takes money out of the spending circle, at least for now."},
      {t:"A firm buys new machines for its factory", b:1, why:"Investment spending adds to demand for goods."},
      {t:"A tourist from abroad pays for hotel nights", b:1, why:"Spending by foreign buyers is an export, an injection."},
      {t:"A shopper buys a phone made in another country", b:0, why:"An import: the income goes to producers abroad."},
      {t:"Workers pay income tax", b:0, why:"Taxes take money out of households’ spending power."},
      {t:"The government pays nurses’ wages", b:1, why:"Government spending adds money to the circle."}
    ]},
    {id:"e2u15-l1-x5", after:4, type:"mcq", q:"A country’s households become worried and cut spending on travel and restaurants by a lot. According to the circular flow, what is most likely to happen next?", options:[
      {t:"Travel and restaurant firms earn less, cut jobs or hours, and those workers then spend less too", ok:true, why:"Right. Spending is income, so lower spending lowers firms’ income, then workers’ income, and the fall spreads."},
      {t:"Nothing changes, because the money they don’t spend stays in the country’s banks and can be spent later", why:"Money that is saved is not spent on goods, at least at first. Firms that relied on that spending earn less."},
      {t:"Prices rise, because people are saving", why:"Less spending usually puts downward, not upward, pressure on prices."},
      {t:"Total income rises, because saving makes the country richer", why:"Higher saving can pay for investment later, but in the short run lower spending means lower income for others."}
    ]},
    {id:"e2u15-l1-x6", after:4, type:"explain", q:"A friend says, “When I spend money, it’s gone. It doesn’t help anyone but me.” Use the circular flow to explain why, for the whole economy, spending and income are linked.", size:"3–4 sentences", model:"In the circular flow, every purchase is also someone’s income. When you pay a café, the money becomes wages for the staff, profit for the owner, rent for the landlord and taxes for the government. Those people then spend it again. So, for the whole economy, total spending on new goods and services equals total income from producing them. That is also why a big fall in spending can lower incomes and jobs elsewhere.", points:["Says one person’s spending is another person’s income", "Names at least two kinds of income (wages, profits, rent, taxes)", "Says total spending equals total income for the whole economy", "Mentions that a fall in spending can spread"]}
   ],
   apply:{
    intro:"These tasks help you see the circular flow in daily life. Keep your notes private; never share your own spending with anyone.",
    tasks:[
     {t:"Follow your money around the circle", how:[
       "Think of five things you (or an imaginary person) paid for this week. You do not need real amounts.",
       "For each one, list who probably earned income from it. It could be workers, owners, a landlord, the government (taxes) or makers abroad (an import).",
       "Mark any payment that was not for a new good or service, such as a gift to a relative or a second-hand item. Lesson 2 explains why these are treated differently."
     ], write:"Purchase… who earned income from it… import or made here… new or second-hand…"},
     {t:"Find the three big measures in the news", how:[
       "Look at the business or economy section of a news site you trust.",
       "Find one headline about output (GDP or growth), one about prices (inflation) and one about jobs (unemployment).",
       "For each, write the country, the date and the number given."
     ], write:"Output headline… Prices headline… Jobs headline… country, date and number for each…"}
    ],
    proof:"A list of five payments, each with who received income from it. Three headlines, one for each big measure, with country, date and number."
   },
   read:[
    {book:"osecon", where:"Chapter 1, Section 1.2 “Microeconomics and Macroeconomics”", note:"A short introduction to the two halves of economics."},
    {book:"osecon", where:"Chapter 1, Section 1.3 “How Economists Use Theories and Models to Understand Economic Issues”", note:"Read the part on the circular flow diagram after this lesson."}
   ]
  },
  /* ===================== LESSON 2 · GDP three ways ===================== */
  {id:"e2u15-l2", title:"GDP: three ways to count one economy", minutes:80,
   hook:{q:"Which of these adds to a country’s GDP this year?", options:["Buying a ten-year-old car from a neighbor","Getting a haircut at a salon","A government pension paid to a retired teacher","Buying shares in a company"], answer:1, reveal:"**The haircut.** GDP counts **new** goods and services produced this year. The used car was counted in the year it was made. A pension moves money from taxpayers to a retired person, but nothing new is produced in return. Buying shares changes who owns a company, and it produces nothing either. This lesson explains what GDP counts and the three ways statisticians add it up."},
   goals:[
     "Explain each part of the definition of GDP: market value, final, produced, within a country, in a period",
     "Tell final goods from intermediate goods, and calculate GDP as the sum of value added",
     "Calculate GDP from spending: C + I + G + (X − M)",
     "Explain why the production, expenditure and income approaches give the same total, and name things GDP does not count"
   ],
   learn:[
    {h:"What GDP measures", body:[
      {lead:"When a news report says “the economy grew 2% last year”, it almost always means one number: GDP."},
      "[[gdp|Gross domestic product]] (GDP) is the **market value** of all **final** goods and services **produced within a country** in a **period of time**. The period is usually a year or a quarter (three months). Each part of that sentence matters:",
      {table:[["Part of the definition","What it means"],["Market value","Things are added up at their prices, so apples and haircuts can be combined in one number."],["Final","Only goods and services bought by their last user count. Parts and materials are not counted separately."],["Produced","Only new production counts, not sales of old things."],["Within a country","Production inside the borders counts, whoever owns the firm."],["In a period","GDP is a flow, like water running through a tap per hour. It is not a stock, like the water in a bath."]]},
      "The idea is not old. In the 1930s, during the Great Depression, the economist Simon Kuznets built the first official estimates of national income for the United States. After the Second World War, the United Nations published a shared rulebook, the [[system-of-national-accounts|System of National Accounts]] (first version 1953; the newest is the 2025 SNA). Today almost every country follows it, so their figures can be compared. International Studies, Unit 14 looks at that system in more detail ({{national-accounts-gdp}})."
    ]},
    {h:"Final goods and value added", body:[
      "A [[final-goods|final good or service]] is bought by its last user: a family buying shoes, a firm buying a new delivery van, a government buying a bridge. An [[intermediate-goods|intermediate good]] is used up to make something else: the leather in the shoes, the flour in bread, the fuel a taxi burns.",
      "If we added up every sale, we would count the leather twice: once when the tannery sells it, and again inside the price of the shoes. To avoid this **double counting**, statisticians add up [[value-added|value added]]: what each producer sells, minus what it bought from other producers.",
      {fig:'<svg viewBox="0 0 340 318"><rect class="d-sage" x="40" y="200" width="120" height="60" stroke-width="2"/><text x="100" y="226" text-anchor="middle">Cocoa farm</text><text class="s" x="100" y="246" text-anchor="middle">adds 20</text><rect class="d-gold" x="40" y="110" width="120" height="90" stroke-width="2"/><text x="100" y="150" text-anchor="middle">Chocolate</text><text x="100" y="168" text-anchor="middle">maker</text><text class="s" x="100" y="188" text-anchor="middle">adds 30</text><rect class="d-lup" x="40" y="50" width="120" height="60" stroke-width="2"/><text x="100" y="76" text-anchor="middle">Shop</text><text class="s" x="100" y="96" text-anchor="middle">adds 20</text><path class="d-ink" d="M170 50 H184 V260 H170" fill="none" stroke-width="2"/><text x="194" y="142">Final price</text><text x="194" y="160">of chocolate:</text><text x="194" y="178">20 + 30 + 20</text><text x="194" y="196">= 70</text><text class="s" x="40" y="286">Adding every sale: 20 + 50 + 70 = 140.</text><text class="s" x="40" y="304">That counts some value twice.</text><text x="40" y="30">Value added (invented, in cedis)</text></svg>', alt:"A stack of three blocks. At the bottom, the cocoa farm adds 20. In the middle, the chocolate maker adds 30. At the top, the shop adds 20. A bracket beside the stack says the final price of the chocolate is 20 plus 30 plus 20, which is 70. A note below says that adding every sale, 20 plus 50 plus 70, gives 140, which is double counting.", cap:"Each producer’s value added stacks up to the price of the final good."},
      {ex:"A cocoa farm in Ghana sells beans to a chocolate maker for 20 cedis. The maker sells chocolate bars to a shop for 50 cedis. The shop sells them to customers for 70 cedis.\nFarm: value added 20 (it bought nothing in this simple example).\nChocolate maker: 50 − 20 = 30.\nShop: 70 − 50 = 20.\nGDP contribution = 20 + 30 + 20 = **70 cedis**, the price of the final chocolate.", label:"Worked example: value added (invented figures)"},
      {h:"Your turn 1"},
      "A cotton farm sells cotton to a weaver for 15 pesos. The weaver sells cloth to a tailor for 40 pesos. The tailor sells a shirt to a customer for 100 pesos. In your notes, write each producer’s value added and the total. The answers are at the start of the next part."
    ]},
    {h:"The production approach", body:[
      "**Answers to Your turn 1.** Farm 15. Weaver 40 − 15 = 25. Tailor 100 − 40 = 60. Total 15 + 25 + 60 = **100 pesos**, the price of the final shirt.",
      "The [[production-approach|production approach]] measures GDP exactly this way. Statisticians add up value added in every industry: farming, mining, factories, building, shops, transport, banks, schools, hospitals and so on. In many countries, services now make up most of GDP.",
      "This approach answers the question “**Who** produced the output?” It shows, for example, how much of a country’s GDP comes from farming and how much from tourism. That is useful when a drought or a fall in tourist numbers hits one industry."
    ]},
    {h:"The expenditure approach", body:[
      "The [[expenditure-approach|expenditure approach]] asks a different question: “Who **bought** the final output?” It adds up four kinds of spending:",
      {list:[
        "**Consumption (C)**: households buying goods and services, from food and rent to phone plans and bus fares.",
        "**Investment (I)**: firms buying new machines, buildings and software, plus new homes and changes in firms’ stocks of goods. In economics, “investment” means new physical things that help produce more later. It does not mean buying shares.",
        "**Government purchases (G)**: governments buying goods and services, such as teachers’ work, medicines and roads.",
        "**Net exports (X − M)**: exports (goods and services sold abroad) minus imports (goods and services bought from abroad). See [[net-exports]]."
      ]},
      {ex:"GDP = C + I + G + (X − M).\n\nAn invented country, in billions of rupees:\nC = 620, I = 210, G = 170, X = 250, M = 300.\nGDP = 620 + 210 + 170 + (250 − 300).\n    = 1,000 − 50.\n    = 950.", label:"Worked example: the expenditure approach", mono:true},
      "Why are imports subtracted? Not because imports are bad. Imported goods are already inside C, I and G. A family that buys an imported television adds to C, but the television was produced abroad. Subtracting imports takes that foreign production out again, so GDP counts only what was produced at home.",
      {h:"Your turn 2"},
      "An invented country, in billions of euros: C = 300, I = 90, G = 110, X = 160, M = 140. Work out GDP with the formula. You can use a calculator or the practice sheet (type `=300+90+110+160-140` in a cell). Write the answer in your notes. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: GDP from spending (practice sheet)"}
    ]},
    {h:"The income approach, and why the three agree", body:[
      "**Answer to Your turn 2.** GDP = 300 + 90 + 110 + (160 − 140) = 500 + 20 = **520 billion euros**.",
      "The [[income-approach|income approach]] adds up the incomes earned from production. The first main part is **wages and salaries** paid to workers. The second is **profits** and other income of firms and owners, including rent and interest. The third is **taxes on production and imports minus subsidies**. That last part is there because a sales tax is part of the price buyers pay, but it is not anyone’s wage or profit.",
      "In Lesson 1 you saw that spending is income. So all three approaches measure the same total from different sides:",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="e2u15-l2-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="6" y="10" width="102" height="96" rx="10" stroke-width="2"/><text x="57" y="36" text-anchor="middle">Production</text><text class="s" x="57" y="58" text-anchor="middle">value added</text><text class="s" x="57" y="74" text-anchor="middle">by every</text><text class="s" x="57" y="90" text-anchor="middle">industry</text><rect class="d-gold" x="119" y="10" width="102" height="96" rx="10" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Expenditure</text><text class="s" x="170" y="58" text-anchor="middle">C + I + G</text><text class="s" x="170" y="74" text-anchor="middle">+ (X − M)</text><rect class="d-lup" x="232" y="10" width="102" height="96" rx="10" stroke-width="2"/><text x="283" y="36" text-anchor="middle">Income</text><text class="s" x="283" y="58" text-anchor="middle">wages, profits,</text><text class="s" x="283" y="74" text-anchor="middle">taxes on</text><text class="s" x="283" y="90" text-anchor="middle">production</text><path class="d-ink" d="M57 110 L150 166" stroke-width="2" marker-end="url(#e2u15-l2-ar)"/><path class="d-ink" d="M170 110 L170 162" stroke-width="2" marker-end="url(#e2u15-l2-ar)"/><path class="d-ink" d="M283 110 L190 166" stroke-width="2" marker-end="url(#e2u15-l2-ar)"/><rect class="d-panel" x="70" y="172" width="200" height="66" rx="10" stroke-width="2"/><text x="170" y="200" text-anchor="middle">One total: GDP</text><text class="s" x="170" y="222" text-anchor="middle">in practice, a small gap</text></svg>', alt:"Three boxes side by side point down to one box. Production: value added by every industry. Expenditure: C plus I plus G plus X minus M. Income: wages, profits and taxes on production. All three arrows lead to one box, One total: GDP, with a note that in practice there is a small gap.", cap:"Three ways to measure GDP. In theory they match; in practice the data differ a little."},
      "In practice, the three totals never match exactly, because each one uses different data. Production uses business surveys. Spending uses shop sales and trade records. Income uses tax records. Statistics offices report the small gap as a **statistical discrepancy**, or they combine the three into one best estimate.",
      {key:"Production, spending and income are three doors into the same room. Each door gives different details, but the size of the room is the same."}
    ]},
    {h:"What GDP does not count", body:[
      "Some payments are left out of GDP on purpose, because nothing new is produced:",
      {list:[
        "**Second-hand sales.** A used car or an old house was counted when it was new. (A dealer’s fee for selling it is a new service, so that part counts.)",
        "**Buying shares, bonds or land.** These change who owns something. They do not produce anything new.",
        "**[[transfer-payment|Transfer payments]].** Pensions, unemployment benefits, student grants and gifts between family members move money from one person to another. GDP counts the goods and services the money is later spent on, but not the transfer itself."
      ]},
      "GDP counts production **within** a country’s borders. A car factory in Mexico owned by a Japanese firm adds to Mexico’s GDP, not Japan’s. A related measure, [[gni|gross national income]] (GNI), counts the income of a country’s residents wherever they earn it. GNI matters for countries where many people work abroad or many firms are foreign-owned.",
      "Other gaps are not on purpose. Most unpaid work at home and much informal work are missing from GDP. Lesson 4 looks at these gaps and why they matter."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["GDP adds up every sale in the economy.","It adds up final goods and services only, or value added at each stage, so nothing is counted twice."],["Imports are subtracted because they harm the economy.","They are subtracted because they were produced abroad and are already inside C, I and G."],["“Investment” in GDP means buying shares.","In GDP, investment means new machines, buildings, software and homes."],["A pension raises GDP when it is paid.","A pension is a transfer. GDP counts the goods and services bought with it, not the payment itself."],["The three approaches give three different GDPs.","They measure one total. Small gaps come from imperfect data."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["gdp","final-goods","intermediate-goods","value-added","production-approach","expenditure-approach","income-approach","net-exports","transfer-payment","gni"]}
    ]}
   ],
   try:[
    {id:"e2u15-l2-x1", after:0, type:"mcq", q:"Which of these adds to a country’s GDP this year?", options:[
      {t:"A builder finishes a new house this year", ok:true, why:"Right. A newly produced home counts in GDP (as investment) in the year it is built."},
      {t:"Ana sells her 2015 bicycle to a neighbor", why:"The bicycle was counted when it was made. A second-hand sale produces nothing new."},
      {t:"Kenji buys shares in a railway company", why:"Buying shares changes who owns part of a company. Nothing new is produced."},
      {t:"A student receives a government grant", why:"A grant is a transfer payment. GDP counts what the student later buys with it, not the grant itself."}
    ]},
    {id:"e2u15-l2-x2", after:1, type:"number", q:"Invented figures. A tea farm sells leaves to a factory for 60 shillings. The factory sells packed tea to a supermarket for 150 shillings. The supermarket sells it to shoppers for 210 shillings. What do these activities add to **GDP**?", answer:210, tol:0, unit:"shillings", why:"Value added: farm 60; factory 150 − 60 = 90; supermarket 210 − 150 = 60. Total 60 + 90 + 60 = **210 shillings**, the price of the final tea.", wrongs:[
      {v:420, why:"420 adds every sale (60 + 150 + 210). The leaves and the packed tea are counted twice."},
      {v:60, why:"60 is only the farm’s value added (or the supermarket’s). Add every stage."},
      {v:150, why:"150 is the factory’s selling price, an intermediate sale. GDP counts value up to the final sale."}
    ]},
    {id:"e2u15-l2-x3", after:3, type:"sort", q:"In the expenditure approach, which part of GDP does each purchase belong to?", buckets:["Consumption (C)","Investment (I)","Government purchases (G)","Net exports (X − M)"], items:[
      {t:"A family pays for a month of internet service", b:0, why:"Household spending on a service is consumption."},
      {t:"A clinic buys a new X-ray machine", b:1, why:"New equipment that a business uses to produce services later is investment."},
      {t:"A city pays workers to repair a bridge", b:2, why:"Government spending on goods and services."},
      {t:"A software company sells a program to a buyer abroad", b:3, why:"A sale to a buyer in another country is an export."},
      {t:"A couple buys a newly built apartment", b:1, why:"New homes count as investment, not consumption, in the national accounts."},
      {t:"Visitors from abroad pay for hotel rooms and guided tours", b:3, why:"Services sold to people from other countries are exports, even though the tourists buy them inside the country."}
    ]},
    {id:"e2u15-l2-x4", after:3, type:"number", q:"Invented figures, in billions of naira: consumption 5,400, investment 1,300, government purchases 900, exports 1,700, imports 2,100. What is GDP?", answer:7200, tol:0, unit:"billion naira", why:"GDP = C + I + G + (X − M) = 5,400 + 1,300 + 900 + (1,700 − 2,100) = 7,600 − 400 = **7,200 billion naira**.", wrongs:[
      {v:11400, why:"You added imports instead of subtracting them. Imports are taken away because they were produced abroad."},
      {v:9300, why:"You added exports but did not subtract imports."},
      {v:7600, why:"7,600 is C + I + G only. Add net exports, which here are −400."}
    ]},
    {id:"e2u15-l2-x6", after:4, type:"match", q:"Match each approach to GDP with what it adds up.", pairs:[
      ["Production approach","Value added in every industry","It asks who produced the output."],
      ["Expenditure approach","C + I + G + (X − M)","It asks who bought the final output."],
      ["Income approach","Wages, profits and taxes on production minus subsidies","It asks who earned income from production."]
    ]},
    {id:"e2u15-l2-x5", after:5, type:"sort", q:"Is each item **counted** in this year’s GDP or **not counted**?", buckets:["Counted","Not counted"], items:[
      {t:"A haircut at a salon", b:0, why:"A new service produced and sold this year."},
      {t:"A pension paid to a retired nurse", b:1, why:"A transfer payment: no new good or service is produced in return."},
      {t:"A second-hand phone sold online", b:1, why:"The phone was counted when it was made. (The website’s fee, if any, is a new service.)"},
      {t:"New software written for a bank", b:0, why:"New software is investment, part of GDP."},
      {t:"Buying land to build on later", b:1, why:"Land is not produced. Buying it changes who owns it."},
      {t:"A car made in the country by a foreign-owned factory", b:0, why:"GDP counts production within the country, whoever owns the factory."}
    ]},
    {id:"e2u15-l2-x7", after:5, type:"explain", q:"Explain why the three approaches to GDP should give the same total. Then explain why the published figures still differ a little.", size:"3–4 sentences", model:"Every final good is produced by someone and bought by someone, and the money paid becomes someone’s income. So value added, final spending and incomes all measure the same total from different sides. In practice, each approach uses different data. Examples are business surveys, sales and trade records, and tax records. These data are never perfect, so the totals differ a little, and statistics offices report a statistical discrepancy or combine them into one estimate.", points:["Says each final sale is production, spending and income at the same time", "Names all three approaches", "Explains that the data sources differ", "Mentions the statistical discrepancy or a combined estimate"]}
   ],
   apply:{
    intro:"Meet GDP at its source. Everything here is free and needs no account.",
    tasks:[
     {t:"Find GDP by industry or by spending", how:[
       "Choose a country. Search for its national statistics office and “GDP”, or use the OECD or World Bank data websites.",
       "Find one table that breaks GDP down, either by industry (production approach) or by type of spending (expenditure approach).",
       "Write down the year, the three largest parts, and roughly what share each is of the total."
     ], write:"Country and year… approach used… largest parts and their shares… source…"},
     {t:"Counted or not?", how:[
       "List ten payments you see in a normal week (yours or a family member’s, without amounts).",
       "Mark each one: counted in GDP, a second-hand sale, a financial purchase, or a transfer.",
       "For the counted ones, add C, I, G or X if you can."
     ], write:"Payment… counted or not… why… C, I, G or X…"}
    ],
    proof:"One real GDP breakdown with its year and source. Ten everyday payments sorted into counted and not counted, with reasons."
   },
   read:[
    {book:"osecon", where:"Chapter 19, Section 19.1 “Measuring the Size of the Economy: Gross Domestic Product”", note:"The same three ideas with US data and more worked tables."}
   ]
  },
  /* ===================== LESSON 3 · Nominal and real ===================== */
  {id:"e2u15-l3", title:"Taking out prices: nominal GDP, real GDP and growth rates", minutes:80,
   hook:{q:"In one year, a country’s GDP measured in its own money rises from 100 billion to 110 billion. Over the same year, the prices of everything it produces rise by 10%. By how much did the amount of goods and services produced grow?", options:["By 10%","By about 20%","By about 0%","It fell by 10%"], answer:2, reveal:"**By about 0%.** The whole 10% rise in measured GDP came from higher prices. The country made about the same amount of goods and services as before. To see real changes in production, economists take out the effect of prices. This lesson shows how, with a base year and a simple growth formula."},
   goals:[
     "Explain the difference between nominal GDP (current prices) and real GDP (base-year prices)",
     "Calculate real GDP for a simple economy using base-year prices",
     "Use a price index or the GDP deflator to turn a nominal figure into a real one",
     "Calculate a percentage growth rate and explain why real growth is roughly nominal growth minus inflation"
   ],
   learn:[
    {h:"Two reasons GDP can rise", body:[
      {lead:"GDP adds up things at their prices. So it can rise for two quite different reasons."},
      "Imagine a small economy that makes only rice. Its GDP is the number of bags of rice times the price of a bag. GDP can rise because farmers grow **more rice**. Or it can rise because the **price** of rice goes up, even if the harvest is the same. Only the first reason means that people have more to eat.",
      "GDP measured at the prices of the time is called [[nominal-gdp|nominal GDP]], or GDP at [[current-prices|current prices]]. It mixes both reasons. To see only the change in the amount produced, economists use [[real-gdp|real GDP]], or GDP at [[constant-prices|constant prices]]. Real GDP values each year’s output at the prices of one fixed year.",
      "You met this idea in Data Literacy, Unit 1 ([[nominal-vs-real|nominal and real values]]). Here we use it for a whole economy.",
      {key:"Nominal GDP changes when prices or quantities change. Real GDP changes only when quantities change."}
    ]},
    {h:"Real GDP with a base year", body:[
      "To build real GDP, statisticians choose a [[base-year|base year]]: a reference year whose prices are used to value every other year’s output. In the base year itself, nominal GDP and real GDP are the same.",
      {ex:"An invented economy makes rice and haircuts. The base year is 2020. Prices are in rupees.\n\n2020: 500 bags of rice at 40, and 200 haircuts at 50.\nNominal 2020 = 500 × 40 + 200 × 50 = 30,000.\nReal 2020 (base year) = 30,000.\n\n2025: 550 bags at 50, and 220 haircuts at 60.\nNominal 2025 = 550 × 50 + 220 × 60 = 40,700.\nReal 2025 = 550 × 40 + 220 × 50 = 33,000 (quantities of 2025, prices of 2020).", label:"Worked example: real GDP at base-year prices", mono:true},
      "Nominal GDP rose from 30,000 to 40,700. But most of that rise came from higher prices. Valued at 2020 prices, output rose only from 30,000 to 33,000.",
      {fig:'<svg viewBox="0 0 340 260"><text x="10" y="22">Invented economy (rupees)</text><line class="d-ink" x1="40" y1="220" x2="330" y2="220" stroke-width="1.5"/><rect class="d-soft" x="60" y="132" width="60" height="88" stroke-width="1.5"/><text x="90" y="124" text-anchor="middle">30,000</text><text class="s" x="90" y="240" text-anchor="middle">2020</text><text class="s" x="90" y="254" text-anchor="middle">nominal = real</text><rect class="d-gold" x="170" y="101" width="60" height="119" stroke-width="1.5"/><text x="200" y="93" text-anchor="middle">40,700</text><text class="s" x="200" y="240" text-anchor="middle">2025</text><text class="s" x="200" y="254" text-anchor="middle">nominal</text><rect class="d-sage" x="250" y="123" width="60" height="97" stroke-width="1.5"/><text x="280" y="115" text-anchor="middle">33,000</text><text class="s" x="280" y="240" text-anchor="middle">2025</text><text class="s" x="280" y="254" text-anchor="middle">real</text><text class="s" x="10" y="50">The gap between the two 2025 bars</text><text class="s" x="10" y="66">is the effect of higher prices.</text></svg>', alt:"Three bars. 2020, where nominal equals real: 30,000. 2025 nominal: 40,700. 2025 real: 33,000. A note says the gap between the two 2025 bars is the effect of higher prices.", cap:"Nominal GDP rose much more than real GDP, because prices rose."},
      {h:"Your turn 1"},
      "Another invented economy makes bread and bus rides, with base year 2020 (prices in euros). In 2020: 1,000 loaves at 3 and 500 rides at 2. In 2025: 1,100 loaves at 4 and 600 rides at 2.50. In your notes, work out nominal GDP for both years and real GDP for 2025. The answers are at the start of the next part."
    ]},
    {h:"Using a price index", body:[
      "**Answers to Your turn 1.** Nominal 2020 = 1,000 × 3 + 500 × 2 = **4,000**. Nominal 2025 = 1,100 × 4 + 600 × 2.50 = **5,900**. Real 2025 = 1,100 × 3 + 600 × 2 = **4,500** (2025 quantities at 2020 prices).",
      "Real economies make millions of products, so statisticians do not list every price. Instead they use a [[price-index|price index]]: one number that shows how much prices have risen since the base year. The base year is set to 100. An index of 125 means prices are 25% higher than in the base year.",
      "The broadest price index for the whole economy is the [[gdp-deflator|GDP deflator]]. It compares nominal and real GDP:",
      {ex:"GDP deflator = nominal GDP ÷ real GDP × 100.\nRice-and-haircuts economy, 2025: 40,700 ÷ 33,000 × 100 = 123.3.\n\nTo go the other way, divide by the index (as a decimal):\nReal GDP = nominal GDP ÷ (deflator ÷ 100).\n40,700 ÷ 1.233 ≈ 33,000.", label:"Worked example: the GDP deflator", mono:true},
      "So prices in this economy rose about 23% between 2020 and 2025. The same method works with any price index. Lesson 10 shows the consumer price index (CPI), which tracks prices that households pay."
    ]},
    {h:"Growth rates", body:[
      "News reports rarely give GDP levels. They give **growth rates**: the percentage change from one period to the next. The formula is the same one you use for any percentage change:",
      {ex:"Growth rate = (new value − old value) ÷ old value × 100.\n\nReal GDP, rice-and-haircuts economy:\n(33,000 − 30,000) ÷ 30,000 × 100 = 10%.\n\nNominal GDP, same economy:\n(40,700 − 30,000) ÷ 30,000 × 100 ≈ 35.7%.", label:"Worked example: a growth rate", mono:true},
      "[[economic-growth|Economic growth]] in the news almost always means the growth rate of **real** GDP. If a report says “the economy grew 3%”, it means real GDP was 3% higher than in the period before.",
      {h:"Your turn 2"},
      "Real GDP in an invented country was 800 billion pesos last year and 824 billion this year. What was the growth rate? Use the formula, a calculator or the practice sheet (type `=(824-800)/800*100`). The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: a growth rate (practice sheet)"}
    ]},
    {h:"A quick shortcut, and its limits", body:[
      "**Answer to Your turn 2.** (824 − 800) ÷ 800 × 100 = **3%**.",
      "Here is a useful shortcut. **Real growth is roughly nominal growth minus inflation.** If nominal GDP grows 7% and prices rise 4%, real GDP grew about 3%.",
      "The shortcut works well when the numbers are small. When inflation is high, use the exact method: divide instead of subtracting.",
      {ex:"Nominal GDP grows 12%; prices rise 5%.\nShortcut: 12 − 5 = 7%.\nExact: 1.12 ÷ 1.05 = 1.0667, so real growth ≈ 6.7%.\n\nNominal GDP grows 60%; prices rise 50%.\nShortcut: 60 − 50 = 10%.\nExact: 1.60 ÷ 1.50 = 1.0667, so real growth ≈ 6.7%.", label:"Worked example: shortcut and exact method", mono:true},
      "In the second case the shortcut is far off. That matters in countries with high inflation.",
      {warn:"Always ask three questions about any GDP number. Is it nominal or real? Is it for a year or a quarter? Is it a total or per person (Lesson 4)?"}
    ]},
    {h:"Choosing a base year", body:[
      "Which base year is used changes the **level** of real GDP, but it usually changes growth rates only a little. Statistics offices update their base year from time to time, so that the prices used are not too old. When they do, they often add new industries too. This is called [[gdp-rebasing|rebasing]], and it can change the measured size of an economy a lot. Lesson 12 shows a real case.",
      {ex:"Rice-and-haircuts economy again, now with 2025 as the base year.\nReal 2020 at 2025 prices = 500 × 50 + 200 × 60 = 37,000.\nReal 2025 at 2025 prices = 40,700.\nGrowth = (40,700 − 37,000) ÷ 37,000 × 100 = 10%.\nThe levels changed (37,000 instead of 30,000), but growth is still 10%. In real data the growth rate usually changes a little, not at all, as here.", label:"Worked example: a different base year"},
      "Many countries now use **chain-linking**. Instead of one fixed base year, each year’s growth is measured with the previous year’s prices, and the growth rates are then linked together. You don’t need to calculate this. Just know that published real GDP is often “chain-linked volumes”, and that the reference year named in the table is for scaling only."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["If nominal GDP rises 10%, the country produced 10% more.","Part or all of the rise may be higher prices. Look at real GDP."],["Real GDP is the “true” GDP and nominal GDP is false.","Both are correct; they answer different questions. Nominal GDP is right for comparing with debts or budgets in money."],["Real growth = nominal growth − inflation, exactly.","That is a shortcut. The exact method divides, and the gap grows when inflation is high."],["A new base year means the economy changed.","Rebasing changes how output is measured, not how much was produced."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["nominal-gdp","real-gdp","current-prices","constant-prices","base-year","price-index","gdp-deflator","economic-growth"]}
    ]}
   ],
   try:[
    {id:"e2u15-l3-x1", after:0, type:"mcq", q:"An invented country grows exactly the same harvest and makes exactly the same goods as last year, but every price is 6% higher. What happens?", options:[
      {t:"Nominal GDP rises about 6%; real GDP does not change", ok:true, why:"Right. Nominal GDP includes the price rise. Real GDP uses fixed prices, so with the same quantities it stays the same."},
      {t:"Real GDP rises about 6%; nominal GDP does not change", why:"This is the wrong way round. Nominal GDP follows prices; real GDP follows quantities."},
      {t:"Both rise about 6%", why:"Real GDP values output at fixed base-year prices, so a price rise alone does not change it."},
      {t:"Neither changes", why:"Nominal GDP is measured at current prices, so it rises when prices rise."}
    ]},
    {id:"e2u15-l3-x2", after:1, type:"number", q:"Invented economy, base year 2020. In 2020, apples cost 2 and bicycles cost 100. In 2024 it makes 1,500 apples (price 3) and 40 bicycles (price 130). What is **real** GDP in 2024, at 2020 prices?", answer:7000, tol:0, unit:"", why:"Real GDP uses 2024 quantities and 2020 prices: 1,500 × 2 + 40 × 100 = 3,000 + 4,000 = **7,000**.", wrongs:[
      {v:9700, why:"9,700 is nominal GDP for 2024 (1,500 × 3 + 40 × 130). Real GDP uses base-year prices."},
      {v:3000, why:"3,000 is only the apples. Add the bicycles at their 2020 price."},
      {v:102, why:"You added the prices instead of multiplying each quantity by its base-year price."}
    ]},
    {id:"e2u15-l3-x3", after:2, type:"number", q:"An invented country’s nominal GDP this year is 1,500 billion pesos. Its GDP deflator is 125 (base year = 100). What is real GDP, in base-year pesos?", answer:1200, tol:0, unit:"billion pesos", why:"Real GDP = nominal ÷ (deflator ÷ 100) = 1,500 ÷ 1.25 = **1,200 billion pesos**.", wrongs:[
      {v:1875, why:"You multiplied by 1.25 instead of dividing. To remove price rises, divide."},
      {v:1125, why:"You subtracted 25% of 1,500. Dividing by 1.25 is not the same as taking away 25%."},
      {v:12, why:"You divided by 125 without turning it into 1.25 first."}
    ]},
    {id:"e2u15-l3-x4", after:3, type:"number", q:"Real GDP in an invented country was 2,000 billion rand last year and 2,050 billion rand this year. What was the real growth rate, in percent?", answer:2.5, tol:0.01, unit:"%", why:"(2,050 − 2,000) ÷ 2,000 × 100 = 50 ÷ 2,000 × 100 = **2.5%**.", wrongs:[
      {v:50, why:"50 is the change in billions, not the growth rate. Divide by the old value and multiply by 100."},
      {v:2.44, tol:0.01, why:"You divided by the new value (2,050). Growth rates divide by the old value."},
      {v:102.5, tol:0.01, why:"102.5 is this year as a percentage of last year. Subtract 100 to get the growth rate."}
    ]},
    {id:"e2u15-l3-x5", after:4, type:"order", q:"Put the steps in order to find real growth from nominal GDP and a price index.", items:[
      {t:"Find nominal GDP for both years", why:"You start with the figures measured at current prices."},
      {t:"Divide each year’s nominal GDP by its price index (as a decimal)", why:"This turns each figure into base-year prices, that is, real GDP."},
      {t:"Subtract last year’s real GDP from this year’s", why:"This gives the change in real output."},
      {t:"Divide the change by last year’s real GDP and multiply by 100", why:"This turns the change into a percentage growth rate."}
    ]},
    {id:"e2u15-l3-x6", after:4, type:"spot", q:"A news paragraph about an invented country, where prices rose 40% last year. Tap each claim that **gets it wrong**.", ask:"gets it wrong", parts:[
      {t:"Nominal GDP rose 47% last year.", flag:false, why:"A plain statement of a nominal figure. Nothing wrong with reporting it."},
      " ",
      {t:"So the economy produced almost half as much again as the year before.", flag:true, why:"Wrong. Most of the 47% is higher prices. Real growth was about 1.47 ÷ 1.40 − 1 = 5%."},
      " ",
      {t:"Using the shortcut, real growth was 47 − 40 = 7%, and that is exact.", flag:true, why:"Wrong. The shortcut is only rough, and with 40% inflation it is far off. The exact figure is about 5%."},
      " ",
      {t:"To compare output across years, economists use real GDP at constant prices.", flag:false, why:"Correct: real GDP takes out the effect of price changes."}
    ]},
    {id:"e2u15-l3-x7", after:5, type:"explain", q:"A minister says, “Our GDP doubled in five years!” Explain what you would need to know before deciding whether the country really produced twice as much, and why.", size:"3–5 sentences", model:"I would first ask whether the figure is nominal or real. Nominal GDP uses current prices, so it can double just because prices rose a lot. Real GDP values output at the prices of a fixed base year, so it changes only when the amount produced changes. If prices also rose a lot over the five years, real GDP may have grown much less. I would also check whether the base year was changed (rebasing), because that can raise measured GDP without any change in production.", points:["Asks whether the figure is nominal or real", "Explains that nominal GDP can rise because prices rise", "Explains that real GDP uses base-year prices", "Mentions inflation over the period or rebasing"]}
   ],
   apply:{
    intro:"Practice with real published numbers. Everything here is free.",
    tasks:[
     {t:"Nominal and real side by side", how:[
       "Find a country’s GDP at current prices and at constant prices for two recent years. National statistics offices publish both; the World Bank data site does too (search “GDP (current LCU)” and “GDP (constant LCU)”; LCU means local currency units).",
       "Work out the growth rate of each.",
       "Divide one plus nominal growth by one plus real growth, then subtract 1, to estimate the rise in prices. For example, 1.07 ÷ 1.03 − 1 ≈ 0.039, or about 3.9%."
     ], write:"Country and years… nominal growth… real growth… implied price rise… source…"},
     {t:"Find the base year", how:[
       "In the same source, find the base year or reference year for the constant-price figures.",
       "Note whether the table says “chain-linked” anywhere."
     ], write:"Base or reference year… chain-linked or not… where I found it…"}
    ],
    proof:"Nominal and real growth for one country and year, the implied price rise, and the base year of the real series, with the source."
   },
   read:[
    {book:"osecon", where:"Chapter 19, Section 19.2 “Adjusting Nominal Values to Real Values”", note:"More practice with a price index and the GDP deflator, using US data."}
   ]
  },
  /* ===================== LESSON 4 · GDP per person and what GDP misses ===================== */
  {id:"e2u15-l4", title:"GDP per person, and what GDP misses", minutes:80,
   hook:{q:"Country A’s GDP is four times as large as Country B’s. But Country A has ten times as many people. On average, which country produces more per person?", options:["Country A, four times as much","Country B","They produce the same per person","You can’t tell without prices"], answer:1, reveal:"**Country B.** Divide GDP by population. If B’s GDP is 1 and its population is 1, it produces 1 per person. A produces 4 with 10 people, only 0.4 per person. Total GDP tells you the size of an economy, not how much there is for each person. This lesson turns totals into averages, and then asks what even the average leaves out."},
   goals:[
     "Calculate GDP per person and explain why it is better than total GDP for comparing living standards",
     "Explain why an average can hide inequality, using mean and median",
     "Describe what GDP misses: unpaid household work, much informal work, the environment and other parts of well-being",
     "Weigh what GDP is good for against its limits, and name other measures such as the Human Development Index"
   ],
   learn:[
    {h:"From the total to each person", body:[
      {lead:"A big economy is not the same as a rich one."},
      "Total GDP tells you the size of an economy. It is useful for some questions, such as how much tax a government could raise in total, or how large a market is. But a country with many people will usually have a large GDP even if most people are poor.",
      "To compare living standards, economists divide GDP by the number of people. The result is [[gdp-per-capita|GDP per person]], also called GDP per capita (see [[per-capita]]).",
      {ex:"Country A: GDP 800 billion, population 40 million.\nGDP per person = 800,000,000,000 ÷ 40,000,000 = 20,000.\n\nCountry B: GDP 200 billion, population 5 million.\nGDP per person = 200,000,000,000 ÷ 5,000,000 = 40,000.\n\nA’s economy is four times larger, but B produces twice as much per person.", label:"Worked example: GDP per person (invented figures, one currency)", mono:true},
      "Growth works the same way. If real GDP grows 3% in a year but the population grows 2%, real GDP per person grows only about 1% (exactly 1.03 ÷ 1.02 − 1 ≈ 0.98%). When a population grows fast, the economy has to grow fast just for the average person to stay level.",
      {h:"Your turn 1"},
      "An invented country has real GDP of 3,600 billion pesos and 120 million people. Another has 450 billion pesos and 9 million people. In your notes, work out GDP per person for each, and say which is higher. The answers are at the start of the next part."
    ]},
    {h:"Comparing countries with different money", body:[
      "**Answers to Your turn 1.** First country: 3,600 billion ÷ 120 million = **30,000 pesos** per person. Second: 450 billion ÷ 9 million = **50,000 pesos** per person. The smaller economy has the higher GDP per person.",
      "Real countries use different currencies, so their GDP must be converted into one currency, often US dollars. There are two main ways:",
      {list:[
        "**Market exchange rates** ([[market-exchange-rate]]): use the rate at which currencies are traded. This is right for things paid across borders, such as debts or imports.",
        "**[[purchasing-power-parity|Purchasing power parity]] (PPP)**: adjust for what money can buy in each country. A haircut, a bus ride or a meal often costs much less in a lower-income country. PPP rates take this into account, so they are better for comparing living standards."
      ]},
      "In lower-income countries, GDP per person at PPP is usually much higher than at market exchange rates, because many local prices are low. Neither number is wrong; they answer different questions. International Studies, Unit 14 compares the two in more detail ({{ppp-vs-market-rates}})."
    ]},
    {h:"An average can hide a lot", body:[
      "GDP per person is an **average** (a mean). It says nothing about how income is shared. In one country, a few people may earn a great deal while most earn very little. Another country may have more equal incomes. Both can have the same GDP per person.",
      {ex:"Five households in an invented village earn (in thousands of euros a year): 10, 12, 15, 18 and 95.\nMean (average) = (10 + 12 + 15 + 18 + 95) ÷ 5 = 150 ÷ 5 = 30.\nMedian (the middle value when sorted) = 15.\n\nFour of the five households earn less than the mean. One high income pulls the mean up.", label:"Worked example: mean and median"},
      "That is why many reports also give **median** household income: the income of the household in the middle. They also give measures of inequality such as the [[gini-coefficient|Gini coefficient]], which you met in Sociology ({{measuring-inequality|Unit 3}}).",
      {tip:"When you see “income per person rose 3%”, ask: did it rise for most people, or mostly for those at the top? The average alone cannot tell you."}
    ]},
    {h:"Work that GDP leaves out", body:[
      "GDP counts goods and services sold in markets, plus what governments provide. Much valuable work is never sold.",
      "**Unpaid care and household work.** Cooking, cleaning, caring for children and for older or sick relatives are mostly outside GDP when done at home without pay (see [[unpaid-care-work]]). The amounts are huge. The International Labour Organization (ILO) estimated in 2018 that people spend 16.4 billion hours a day on unpaid care work. (The data came from 64 countries with two-thirds of the world’s working-age people.) That is like 2 billion people working eight hours a day with no pay. Valued at a minimum wage, it would equal about 9% of world GDP. Women did about 76% of these hours. The New Zealand politician and economist Marilyn Waring made this criticism famous in her book *If Women Counted* (1988).",
      "A strange result follows. If you pay someone to cook and clean for you, GDP rises. If you do the same work yourself, GDP does not change.",
      "**Informal work.** In the [[informal-economy|informal economy]], people work without a contract, labor protection or tax registration. Examples are street vendors, small farmers and many domestic workers. In 2026, an ILO statistics blog said that almost 58% of all workers worldwide hold informal jobs, with much higher shares in low-income countries. Statistics offices try to estimate informal production, and the national accounts rules say it should be included. But the estimates are rough, so GDP is less certain in countries where informal work is common."
    ]},
    {h:"Other things GDP misses", body:[
      {list:[
        "**The environment.** GDP counts the timber from a cut forest, but not the loss of the forest. It counts spending to clean up pollution as a gain, but not the harm the pollution did.",
        "**Disasters.** Rebuilding after a flood adds to GDP, though people are not better off than before the flood.",
        "**Free time and health.** If everyone worked longer hours, GDP would rise, even if people were tired and unhappy. GDP does not measure how long or how healthy lives are.",
        "**Quality and free products.** Better medicines and free online maps or encyclopedias make life better in ways that prices do not fully capture."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-soft" x="6" y="6" width="328" height="318" rx="14" stroke-width="2" stroke-dasharray="6 4"/><text x="20" y="30">Well-being</text><text class="s" x="20" y="48">health, free time, safety, a clean</text><text class="s" x="20" y="64">environment, fairness, friendships</text><rect class="d-lup" x="30" y="80" width="200" height="120" rx="10" stroke-width="2"/><text x="130" y="106" text-anchor="middle">GDP</text><text class="s" x="130" y="128" text-anchor="middle">goods and services sold</text><text class="s" x="130" y="144" text-anchor="middle">in markets, plus what</text><text class="s" x="130" y="160" text-anchor="middle">governments provide</text><text class="s" x="130" y="182" text-anchor="middle">(informal work: rough estimate)</text><rect class="d-gold" x="96" y="216" width="228" height="94" rx="10" stroke-width="2"/><text x="210" y="240" text-anchor="middle">Mostly outside GDP</text><text class="s" x="210" y="260" text-anchor="middle">unpaid care and housework</text><text class="s" x="210" y="276" text-anchor="middle">loss of forests, fish, clean air</text><text class="s" x="210" y="292" text-anchor="middle">how income is shared</text></svg>', alt:"A large dashed box labeled well-being. It includes health, free time, safety, a clean environment, fairness and friendships. Inside it, a box labeled GDP covers goods and services sold in markets plus what governments provide. Informal work is only a rough estimate. Another box inside well-being but outside GDP is labeled mostly outside GDP: unpaid care and housework, loss of forests, fish and clean air, and how income is shared.", cap:"GDP measures one important part of life, not all of it."},
      {key:"GDP answers one question well: how much was produced and sold? It answers other questions, such as how well people live, only partly."}
    ]},
    {h:"So is GDP still useful?", body:[
      "Yes, for what it was built to do. GDP is measured in a similar way in almost every country, and it is available quickly, often every three months. Higher GDP per person usually goes with better health, schooling and public services, because it provides the income that pays for them. And when GDP falls sharply, jobs are usually lost. So governments and central banks watch it closely.",
      "But many economists argue that GDP should not be the only goal. The United Nations’ [[human-development-index|Human Development Index]] (HDI) combines income with health and education. In 2009 the [[stiglitz-sen-fitoussi-commission|Stiglitz–Sen–Fitoussi Commission]], set up by the French government, recommended measuring well-being and sustainability alongside GDP. Some countries now publish well-being reports next to their GDP figures.",
      "Others reply that GDP’s narrow focus is a strength: it measures one thing clearly, and well-being measures need choices about what matters most. International Studies, Unit 15 looks at this debate in depth ({{beyond-gdp}})."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A country with a large GDP must be rich.","Divide by population: a large GDP may be shared among very many people."],["GDP per person tells you what a typical person earns.","It is a mean. The median shows the middle person, and it can be much lower."],["GDP counts all work.","Most unpaid work at home is left out, and informal work is only roughly estimated."],["Higher GDP always means people are better off.","Rebuilding after a disaster raises GDP. So does cleaning up pollution. Neither makes people better off than before."],["Because GDP has limits, it is useless.","It measures production well and is linked to income, jobs and public services. It is one tool among several."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["gdp-per-capita","per-capita","purchasing-power-parity","gini-coefficient","unpaid-care-work","informal-economy","human-development-index"]}
    ]}
   ],
   try:[
    {id:"e2u15-l4-x1", after:0, type:"number", q:"An invented country has GDP of 1,200 billion yen and a population of 8 million. What is its GDP per person, in yen?", answer:150000, tol:0, unit:"yen", why:"1,200 billion ÷ 8 million = 1,200,000,000,000 ÷ 8,000,000 = **150,000 yen** per person.", wrongs:[
      {v:150, why:"You divided 1,200 by 8 without the billions and millions. A billion is a thousand millions, so multiply by 1,000."},
      {v:150000000, why:"You divided by 8 thousand instead of 8 million. Check the zeros: 8 million is 8,000,000."},
      {v:9600, why:"You multiplied instead of dividing. GDP per person is GDP divided by population."}
    ]},
    {id:"e2u15-l4-x2", after:0, type:"number", q:"An invented country’s real GDP grows 2.5% in a year, while its population grows 3%. Using the quick shortcut, by about how much does real GDP per person change, in percent?", answer:-0.5, tol:0.05, unit:"%", why:"Per-person growth ≈ GDP growth − population growth = 2.5 − 3 = **−0.5%**. The economy grew, but not as fast as the number of people, so the average person has a little less. (Exact: 1.025 ÷ 1.03 − 1 ≈ −0.49%.)", wrongs:[
      {v:0.5, tol:0.05, why:"The sign is wrong. The population grew faster than GDP, so GDP per person fell."},
      {v:5.5, tol:0.05, why:"You added population growth. More people means the output is shared among more, so subtract."},
      {v:2.5, tol:0.05, why:"2.5% is total GDP growth. Take away population growth to get growth per person."}
    ]},
    {id:"e2u15-l4-x3", after:2, type:"mcq", q:"Two invented countries have the same GDP per person. In Country X, median household income is close to the mean. In Country Y, median income is far below the mean. What does this suggest?", options:[
      {t:"Income is shared much more unequally in Country Y", ok:true, why:"Right. A median far below the mean means a few very high incomes are pulling the average up."},
      {t:"Country Y produces less per person than Country X does", why:"They have the same GDP per person. The difference is in how income is shared, not in total output."},
      {t:"Country X has more unpaid work", why:"Mean and median income say nothing directly about unpaid work."},
      {t:"Country Y must have high inflation", why:"Inflation affects all incomes in money terms. It does not explain a gap between mean and median."}
    ]},
    {id:"e2u15-l4-x4", after:4, type:"sort", q:"Is each activity **counted in GDP** or **mostly missing from GDP**?", buckets:["Counted in GDP","Mostly missing from GDP"], items:[
      {t:"A paid nanny looks after two children", b:0, why:"Paid childcare is a service sold in a market."},
      {t:"A grandfather looks after his grandchildren for free", b:1, why:"Unpaid care at home is outside GDP, even though it is the same work as the nanny’s."},
      {t:"A company sells timber from a cut forest", b:0, why:"The timber sale counts. The loss of the forest itself does not."},
      {t:"A river becomes too polluted for fishing", b:1, why:"The harm from pollution is not subtracted from GDP."},
      {t:"A construction firm rebuilds homes after a flood", b:0, why:"Rebuilding is new production, so it counts, even though people are not better off than before the flood."},
      {t:"Neighbors share a free community garden", b:1, why:"Food grown for free and shared, and the friendships, are not sold and are mostly not counted."}
    ]},
    {id:"e2u15-l4-x5", after:5, type:"match", q:"Match each question with the measure that fits it best.", pairs:[
      ["How big is this country’s economy in total?","Total GDP","Total GDP measures the size of the economy."],
      ["How much is produced for the average person?","GDP per person","Dividing by population allows fair comparison of averages."],
      ["How well off is the household in the middle?","Median household income","The median is not pulled up by a few very high incomes."],
      ["How do incomes, health and education compare?","Human Development Index","The HDI combines income with life expectancy and education."]
    ]},
    {id:"e2u15-l4-x6", after:5, type:"spot", q:"A speech about an invented country. Tap each claim that **gets it wrong**.", ask:"gets it wrong", parts:[
      {t:"Our GDP is the third largest in the region,", flag:false, why:"A statement about total size. Fine, if it is true."},
      " ",
      {t:"so our people are the third richest in the region.", flag:true, why:"Wrong. Total GDP does not tell you income per person. A country with many people can have a large GDP and low income per person."},
      " ",
      {t:"GDP per person rose 4% last year,", flag:false, why:"A clear per-person figure. Fine, if it is real GDP per person."},
      " ",
      {t:"which proves that every family is better off.", flag:true, why:"Wrong. An average can rise while many families earn the same or less. Look at the median and at inequality."},
      " ",
      {t:"Our statistics office also estimates informal production.", flag:false, why:"Correct. The rules for GDP say informal work should be counted. The estimates are rough, though."}
    ]},
    {id:"e2u15-l4-x7", after:5, type:"explain", q:"Fatima says, “GDP is useless because it ignores housework and pollution.” Give a balanced reply: say what GDP misses and what it is still good for.", size:"4–5 sentences", model:"Fatima is right that GDP misses a lot. It leaves out most unpaid care and housework, which the ILO valued at about 9% of world GDP. It counts timber or pollution clean-up, but it does not subtract the damage to nature. It also says nothing about how income is shared. But GDP measures production in a similar way across countries and is published quickly. It is closely linked to income, jobs and the taxes that pay for schools and hospitals. So it is a useful tool for some questions, best used alongside measures of well-being, inequality and the environment.", points:["Names at least two things GDP misses", "Explains at least one thing GDP is good for", "Mentions income sharing or inequality", "Concludes that GDP should be used with other measures"]}
   ],
   apply:{
    intro:"Look at real numbers for places you choose. Everything here is free and needs no account.",
    tasks:[
     {t:"Total GDP or GDP per person?", how:[
       "On the World Bank data site (data.worldbank.org), look up “GDP (current US$)” and “GDP per capita (current US$)” for three countries from different regions.",
       "Rank the three countries by total GDP, then by GDP per person.",
       "Write one sentence on why the two rankings differ (or don’t)."
     ], write:"Countries and year… total GDP ranking… per person ranking… why they differ…"},
     {t:"An hour of unpaid work", how:[
       "For one day, notice the unpaid work done in a household you know: cooking, cleaning, caring, repairs. Do not record or share anyone’s personal details.",
       "Estimate the total hours.",
       "Find a paid service that does the same work (a cleaner, a childminder, a cook) and note that GDP would count it if someone were paid."
     ], write:"Unpaid tasks… estimated hours… a paid service that does the same… what this shows about GDP…"}
    ],
    proof:"Two rankings of three countries, by total GDP and by GDP per person, with years. Notes on one day of unpaid work and what GDP leaves out."
   },
   read:[
    {book:"osecon", where:"Chapter 19, Section 19.4 “Comparing GDP among Countries” and Section 19.5 “How Well GDP Measures the Well-Being of Society”", note:"Per-person comparisons, currency conversion, and a list of what GDP leaves out."}
   ]
  },
  /* ===================== LESSON 5 · Long-run growth ===================== */
  {id:"e2u15-l5", title:"Long-run growth: where it comes from", minutes:80,
   hook:{q:"Over the last two centuries, GDP per person in the leading industrial economies grew about 2% a year on average. At that rate, about how long does it take for average living standards to double?", options:["About 10 years","About 35 years","About 50 years","About 100 years"], answer:1, reveal:"**About 35 years.** A quick rule says: divide 70 by the growth rate. 70 ÷ 2 = 35. So 2% a year doubles living standards in about one working life, and multiplies them about 50 times in two centuries. Small yearly rates add up to huge differences. This lesson explains that arithmetic, and what makes economies grow over the long run."},
   goals:[
     "Explain how small growth rates add up over time, and use the rule of 70",
     "Name the main sources of growth over the long run: workers, machines, skills, technology and natural resources",
     "Explain diminishing returns, and why new technology is needed for growth to last",
     "Describe the role of institutions, and the debates about why some countries grew faster than others"
   ],
   learn:[
    {h:"Small rates, big differences", body:[
      {lead:"Growth works like interest on savings: each year’s growth builds on the last."},
      "If GDP per person grows 2% this year, next year’s 2% is 2% of a bigger number. This is called **compound growth**. Over a few years it looks small. Over decades it changes everything.",
      {table:[["Yearly growth","After 35 years, an income of 100 becomes about…"],["1%","142"],["2%","200"],["3%","281"],["5%","552"],["7%","1,068"]]},
      "A quick way to see this is the [[rule-of-70|rule of 70]]: **the number of years for something to double is about 70 divided by its yearly growth rate in percent**. It works for GDP, population, prices or savings, as long as the rate stays about the same.",
      {ex:"Growth of 2% a year: 70 ÷ 2 = 35 years to double.\nGrowth of 7% a year: 70 ÷ 7 = 10 years to double.\nGrowth of 0.5% a year: 70 ÷ 0.5 = 140 years to double.", label:"Worked example: the rule of 70"},
      "The rule is an estimate. The exact doubling time at 7% is about 10.2 years. But it is close enough for quick thinking. International Studies, Unit 14 shows how to calculate average growth rates over many years ({{growth-arithmetic}}).",
      {h:"Your turn 1"},
      "Use the rule of 70. (1) An economy grows 3.5% a year. About how many years until its GDP doubles? (2) A country’s population grows 1.4% a year. About how many years until it doubles? Write your answers in your notes. The answers are at the start of the next part."
    ]},
    {h:"A short history of growth", body:[
      "**Answers to Your turn 1.** (1) 70 ÷ 3.5 = **20 years**. (2) 70 ÷ 1.4 = **50 years**.",
      "For most of human history, average incomes hardly grew at all. Good harvests and new tools raised output, but populations grew too, and wars, famines and epidemics often wiped out the gains. Most people, in every region, lived close to the level needed to survive.",
      "This changed with the **Industrial Revolution**. It began in Britain in the late 1700s. In the 1800s it spread through Europe, North America and Japan. Machines powered by water and steam, new ways of making iron and cloth, and railways raised the output of each worker. According to the OpenStax textbook, GDP per person in the leading industrial economies has grown about 2% a year on average over the last two centuries.",
      "Since the mid-1900s, some economies have grown much faster by catching up. In the 1950s, after the Korean War, South Korea was one of the poorest economies in the world. The OpenStax textbook gives its GDP per person then as 854 dollars a year. This is an estimate by the economic historian Angus Maddison. It uses 1990 international dollars, a unit that adjusts for prices. From the 1960s, for about four decades, it grew more than 6% a year per person. Today South Korea is a high-income country. China, Botswana, Singapore and others also had long periods of very fast growth.",
      {ex:"Growth of 6% a year for 40 years:\n1.06 multiplied by itself 40 times ≈ 10.3.\nSo GDP per person became about **ten times** larger.\nRule of 70 check: 70 ÷ 6 ≈ 11.7 years to double; 40 years is about 3.4 doublings, and 2 doubled 3.4 times is about 10.", label:"Worked example: catch-up growth"}
    ]},
    {h:"The ingredients of growth", body:[
      "Why does an economy produce more? Think of a farm. It can grow more food if it has more workers, more and better tools, workers with more skills, better farming methods, or more land and water. A whole economy is the same, on a larger scale:",
      {list:[
        "**Labor**: more workers, or more hours worked.",
        "**[[physical-capital|Physical capital]]**: machines, buildings, roads, ports, computers and networks. These are made by people and used to make other things.",
        "**[[human-capital|Human capital]]**: the knowledge, skills and health of workers, built through schooling, training and experience.",
        "**Technology**: knowledge about how to produce. Examples are new machines, new medicines and better ways to run a factory or a shop.",
        "**Natural resources**: land, water, minerals and energy."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u15-l5-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="10" y="10" width="150" height="40" rx="8" stroke-width="2"/><text x="85" y="35" text-anchor="middle">Labor</text><rect class="d-sage" x="180" y="10" width="150" height="40" rx="8" stroke-width="2"/><text x="255" y="35" text-anchor="middle">Physical capital</text><rect class="d-sage" x="10" y="62" width="150" height="40" rx="8" stroke-width="2"/><text x="85" y="87" text-anchor="middle">Human capital</text><rect class="d-sage" x="180" y="62" width="150" height="40" rx="8" stroke-width="2"/><text x="255" y="87" text-anchor="middle">Natural resources</text><rect class="d-gold" x="60" y="114" width="220" height="40" rx="8" stroke-width="2"/><text x="170" y="139" text-anchor="middle">Technology</text><path class="d-ink" d="M170 158 V188" stroke-width="2.5" marker-end="url(#e2u15-l5-ar)"/><rect class="d-lup" x="60" y="194" width="220" height="44" rx="10" stroke-width="2"/><text x="170" y="221" text-anchor="middle">Output (real GDP)</text><rect class="d-panel" x="10" y="256" width="320" height="64" rx="10" stroke-width="1.5"/><text x="170" y="280" text-anchor="middle">Institutions: the rules of the game</text><text class="s" x="170" y="302" text-anchor="middle">property rights, courts, stable government</text></svg>', alt:"Four input boxes: labor, physical capital, human capital and natural resources. Below them, a box labeled technology. An arrow leads down to output, real GDP. Underneath everything is a wide box: institutions, the rules of the game, such as property rights, courts and stable government.", cap:"The inputs to growth, combined through technology, on a base of institutions."},
      "Economists call the link between inputs and output a **production function**. It is like a recipe: it says how much output you get from given amounts of inputs. Better technology means a better recipe: more output from the same inputs."
    ]},
    {h:"Diminishing returns, and why technology matters", body:[
      "Imagine a small print shop with three workers and one printer. Buying a second printer helps a lot: two workers can print at the same time. A third printer helps a little more. By the tenth printer, the extra ones mostly stand idle, because there are not enough workers to use them. Each extra printer adds less output than the one before. This is called [[diminishing-returns|diminishing returns]].",
      "The economist Robert Solow used this idea in a famous growth model in 1956. If a country only adds more machines, without new technology, growth slows down and stops. Lasting growth in output per person needs better technology and skills. Solow received the Nobel Memorial Prize in Economic Sciences in 1987 for this work.",
      "Diminishing returns also suggest why poorer economies can grow faster. Where capital is scarce, each new road, port or factory adds a lot. Poorer countries can also adopt technologies that richer countries already use. This is called **catch-up growth**, and the idea that poorer economies grow faster and close the gap is called [[convergence]]. But convergence is not automatic. Many low-income countries have not caught up, which raises the question of what else matters."
    ]},
    {h:"Institutions and the big debates", body:[
      "Institutions are the rules of the game in an economy: laws, customs and organizations that shape what people can do. Examples are secure property rights, courts that enforce contracts fairly, honest tax systems and stable governments. Where people fear that their land, savings or business could be taken at any time, they invest less.",
      "Three economists, Daron Acemoglu, Simon Johnson and James Robinson, study this question. They argue that [[inclusive-institutions|inclusive institutions]] explain much of why some countries became rich. These are rules that give broad groups of people rights and chances. The three won the 2024 Nobel Memorial Prize in Economic Sciences for this work.",
      "Other economists stress other causes, and the debate continues:",
      {list:[
        "**Geography**: climate, disease, distance from the sea and natural resources.",
        "**Policy and the state**: some argue that East Asian governments guided investment with [[industrial-policy|industrial policy]]. Others give the credit to open trade, high saving and education.",
        "**History**: in many countries, colonial rule, the slave trade and borders drawn by outsiders shaped the rules."
      ]},
      "International Studies, Unit 15 looks at these debates in depth. No single cause explains every country’s path.",
      {warn:"Growth has costs as well as benefits. Faster growth has often meant more use of fossil fuels and more pollution. Some economists argue for “green growth”, others for slower growth or “degrowth” in rich countries. International Studies, Unit 17 covers this debate ([[green-growth]], [[degrowth]])."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A difference of 1% or 2% a year is too small to matter.","Over decades, compounding turns small differences into very large ones."],["Growth just means building more factories.","Adding capital alone runs into diminishing returns. Lasting growth also needs better technology and skills."],["Poor countries always catch up with rich ones.","Catch-up is possible but not automatic. Institutions, policy and history matter."],["Economists agree on one cause of growth.","Institutions, geography, policy and history are all debated, often in combination."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["economic-growth","rule-of-70","physical-capital","human-capital","diminishing-returns","convergence","inclusive-institutions"]}
    ]}
   ],
   try:[
    {id:"e2u15-l5-x1", after:0, type:"number", q:"Use the rule of 70. An economy’s real GDP grows 2.5% a year. About how many years until it doubles?", answer:28, tol:0.5, unit:"years", why:"70 ÷ 2.5 = **28 years**. (The exact figure is about 28.1 years.)", wrongs:[
      {v:175, tol:0.5, why:"You multiplied 70 by 2.5. Divide 70 by the growth rate instead."},
      {v:40, tol:0.5, why:"40 is 100 ÷ 2.5: how long it would take to add 100% with no compounding. The rule of 70 includes compounding."},
      {v:2.8, tol:0.05, why:"Check the decimal point: 70 ÷ 2.5 is 28, not 2.8."}
    ]},
    {id:"e2u15-l5-x2", after:1, type:"mcq", q:"Country A grows 1% a year and Country B grows 4% a year, both for 70 years. Using the rule of 70, which is closest?", options:[
      {t:"A doubles once; B doubles about four times, so B ends up about 16 times larger", ok:true, why:"Right. A: 70 ÷ 1 = 70 years, one doubling. B: 70 ÷ 4 = 17.5 years, so four doublings in 70 years: 2 × 2 × 2 × 2 = 16."},
      {t:"B ends up four times larger than A’s growth, so about 8 times larger", why:"Compound growth does not scale like that. Four doublings make 16 times, not 8."},
      {t:"Both double, because 70 years is a long time", why:"B’s faster rate means it doubles four times in the same period."},
      {t:"A doubles 70 times", why:"At 1% a year, doubling takes about 70 years, so A doubles only once."}
    ]},
    {id:"e2u15-l5-x3", after:2, type:"sort", q:"Which source of growth does each change mainly add to?", buckets:["Physical capital","Human capital","Technology"], items:[
      {t:"A country builds a new port", b:0, why:"A port is a structure made by people and used to produce and trade: physical capital."},
      {t:"More young people finish secondary school", b:1, why:"Education raises workers’ knowledge and skills: human capital."},
      {t:"Scientists develop a rice variety that gives bigger harvests", b:2, why:"New knowledge about how to produce more from the same inputs is technology."},
      {t:"A factory buys new sewing machines", b:0, why:"Machines are physical capital."},
      {t:"Nurses take a training course in new procedures", b:1, why:"Training builds workers’ skills: human capital."},
      {t:"Shops start using a new, faster system to track stock", b:2, why:"A better way of organizing work is a kind of technology."}
    ]},
    {id:"e2u15-l5-x4", after:3, type:"mcq", q:"An invented country keeps adding more and more machines, but its number of workers, their skills and its technology stay the same. What does the idea of diminishing returns predict?", options:[
      {t:"Each extra machine adds less output than the one before, so growth slows", ok:true, why:"Correct. With the same workers and methods, extra machines are used less and less, so they add less and less."},
      {t:"Output grows faster and faster", why:"That would need rising returns. With fixed workers and technology, returns to extra capital fall."},
      {t:"Output stops growing at once", why:"Extra machines still add something at first; they just add less each time."},
      {t:"Output falls, because the new machines replace the workers", why:"Diminishing returns means smaller gains, not losses."}
    ]},
    {id:"e2u15-l5-x5", after:4, type:"match", q:"Match each explanation of growth differences with its main claim.", pairs:[
      ["Institutions","Secure rights and fair courts encourage people to invest and invent","Acemoglu, Johnson and Robinson stress inclusive institutions."],
      ["Geography","Climate, disease and access to the sea shape what is possible","Geography explanations focus on natural conditions."],
      ["Diminishing returns and catch-up","Poorer countries can grow faster by adding capital and adopting known technology","Solow’s model predicts faster growth where capital is scarce."],
      ["History","Colonial rule and the slave trade shaped institutions in many countries","Historical explanations look at how past events built today’s rules."]
    ]},
    {id:"e2u15-l5-x6", after:4, type:"explain", q:"Explain why a country cannot keep growing for ever just by building more machines, and what else lasting growth in output per person needs.", size:"3–5 sentences", model:"With the same number of workers and the same skills and methods, each extra machine adds less output than the one before. This is diminishing returns: the extra machines end up standing idle. So growth from capital alone slows and stops, as Solow’s model shows. Lasting growth in output per person needs better technology, meaning better ways to produce, and more human capital, meaning workers with more skills. Good institutions help, because they encourage people to invest and invent.", points:["Explains diminishing returns with an example or in words", "Says growth from capital alone slows", "Names technology as necessary for lasting growth", "Mentions human capital or institutions"]}
   ],
   apply:{
    intro:"Explore growth with real data and your own family history. Keep personal details private.",
    tasks:[
     {t:"Two countries over 30 years", how:[
       "Choose two countries from different regions. On the World Bank data site, look up “GDP per capita, PPP (constant international $)” for each. Note a year about 30 years ago and the latest year.",
       "Work out how many times larger GDP per person has become in each.",
       "Use the rule of 70 in reverse: if it doubled once in 30 years, the growth rate was about 70 ÷ 30 ≈ 2.3% a year."
     ], write:"Countries… first and last year… values… times larger… rough yearly growth rate… source…"},
     {t:"Growth in one family’s life", how:[
       "Think of a family you know or have read about. How has daily life changed over three generations? Think about housing, transport, school, health care and phones.",
       "For each change, name the source of growth behind it: capital, human capital, technology or institutions."
     ], write:"Change… which source of growth… notes…"}
    ],
    proof:"A growth comparison of two countries with years and a rough growth rate. A list of everyday changes, each linked to a source of growth."
   },
   read:[
    {book:"osecon", where:"Chapter 20, Section 20.1 “The Relatively Recent Arrival of Economic Growth” and Section 20.3 “Components of Economic Growth”", note:"The history of growth and the parts of a production function. The chapter’s introduction tells the South Korea story."},
    {book:"osecon", where:"Chapter 20, Section 20.4 “Economic Convergence”", note:"Why some poorer countries catch up and others do not."}
   ]
  },
  /* ===================== LESSON 6 · Productivity ===================== */
  {id:"e2u15-l6", title:"Productivity: output per hour, and why it matters", minutes:75,
   hook:{q:"In one bakery, 4 workers make 400 loaves in an 8-hour day. In another, 5 workers make 600 loaves in an 8-hour day. Which bakery produces more per hour of work?", options:["The first bakery","The second bakery","They are the same","You can’t tell without prices"], answer:1, reveal:"**The second bakery.** The first uses 4 × 8 = 32 hours to make 400 loaves: 12.5 loaves an hour. The second uses 5 × 8 = 40 hours to make 600 loaves: 15 loaves an hour. Output per hour of work is called labor productivity. This lesson shows why it is the main reason living standards rise over time."},
   goals:[
     "Define labor productivity and calculate it for a firm and for a whole economy",
     "Explain why productivity growth is the main source of higher wages and living standards in the long run",
     "Name the things that raise productivity, including moving workers to more productive sectors",
     "Explain why productivity is hard to measure, and the debate about productivity and jobs"
   ],
   learn:[
    {h:"Output per hour", body:[
      {lead:"Producing more by working longer is different from producing more in each hour."},
      "[[productivity|Productivity]] means how much output is produced from a given amount of input. The most common measure is **labor productivity**: output per hour worked. Sometimes it is given per worker instead.",
      {ex:"Labor productivity = output ÷ hours worked.\n\nA furniture workshop: 25 workers, 8 hours a day, 5 days.\nHours worked = 25 × 8 × 5 = 1,000 hours.\nOutput = 1,500 chairs.\nProductivity = 1,500 ÷ 1,000 = 1.5 chairs per hour.", label:"Worked example: productivity in one workshop", mono:true},
      "If the workshop makes 1,650 chairs next week with the same 1,000 hours, productivity rises to 1.65 chairs per hour, an increase of 10%. The workers produced more without working longer.",
      {h:"Your turn 1"},
      "A call center has 10 staff who each work 36 hours a week. Together they answer 1,800 calls in the week. What is their productivity in calls per hour? Write the answer in your notes. It is at the start of the next part."
    ]},
    {h:"Productivity for a whole economy", body:[
      "**Answer to Your turn 1.** Hours = 10 × 36 = 360. Productivity = 1,800 ÷ 360 = **5 calls per hour**.",
      "For a whole economy, output is real GDP, and input is the total hours worked by everyone in jobs.",
      {ex:"An invented economy: real GDP 900 billion pesos.\n50 million workers, each working 1,600 hours a year.\nTotal hours = 50 million × 1,600 = 80 billion hours.\nProductivity = 900 billion ÷ 80 billion = 11.25 pesos of output per hour.", label:"Worked example: productivity of a whole economy", mono:true},
      "Why per hour and not per worker? Working hours differ a lot between countries and over time. In some countries many people work part-time; in others the normal working week is long. Output per worker would make long-hours countries look more productive than they are. Output per hour compares like with like.",
      "Productivity growth is a rate, like GDP growth. If output per hour grows 2% a year, the rule of 70 from Lesson 5 says it doubles in about 35 years. Over a working life, that is the difference between a parent’s and a child’s standard of living.",
      {tip:"Statistics offices and the OECD publish labor productivity as “GDP per hour worked”. When you see a ranking, check whether it is per hour or per worker."}
    ]},
    {h:"Why productivity matters so much", body:[
      "In Lesson 4 you saw that GDP per person is a common measure of living standards. GDP per person can rise in only a few ways: more people working, longer hours, or more output in each hour. The first two have limits. People need time to sleep, learn and care for others. Over the long run, **rising output per hour is the main way living standards rise**.",
      "The economist Paul Krugman said it well. In his 1990 book *The Age of Diminished Expectations*, he wrote: “Productivity isn’t everything, but in the long run it is almost everything.”",
      "Productivity is also linked to wages. A worker who produces more each hour is worth more to an employer, so over long periods wages and productivity tend to rise together. But they do not always rise at the same speed. In some countries, studies find that pay has grown more slowly than productivity in recent decades, so a larger share of income has gone to profits. Economists debate how large this gap is and why it happened.",
      {key:"In the long run, a country’s living standards depend mostly on how much its people can produce in each hour of work."}
    ]},
    {h:"What raises productivity", body:[
      "The sources of growth from Lesson 5 are also the sources of higher productivity:",
      {list:[
        "**More capital per worker**: a builder with a crane lifts more than one with a rope.",
        "**More skills** (human capital): trained nurses and mechanics work faster and make fewer mistakes.",
        "**Better technology**: new machines, software and methods.",
        "**Better organization**: a well-run shop or hospital gets more out of the same staff and equipment."
      ]},
      "Some growth cannot be explained by more machines and more skills. Economists call this part [[total-factor-productivity|total factor productivity]]. It mostly comes from better technology and better ways of working.",
      "There is one more source. Productivity is very different in different parts of an economy. When workers move from a low-productivity activity to a high-productivity one, average productivity rises, even if nothing changes inside each activity. Much of the fast growth in East Asia came this way, as people moved from small farms into factories and modern services.",
      {ex:"An invented economy has 100 workers, all working the same hours.\nFarm output per hour: 2. Factory output per hour: 6.\n\nBefore: 60 on farms, 40 in factories.\nAverage = (60 × 2 + 40 × 6) ÷ 100 = 3.6.\n\nAfter: 30 on farms, 70 in factories.\nAverage = (30 × 2 + 70 × 6) ÷ 100 = 4.8.\n\nAverage productivity rose by a third, with no change inside farms or factories.", label:"Worked example: moving to more productive work", mono:true},
      {fig:'<svg viewBox="0 0 340 250"><text x="10" y="22">Workers per 100 (invented)</text><text class="s" x="10" y="50">Before</text><rect class="d-sage" x="70" y="36" width="150" height="28" stroke-width="1.5"/><text x="145" y="55" text-anchor="middle">Farms 60</text><rect class="d-lup" x="220" y="36" width="100" height="28" stroke-width="1.5"/><text x="270" y="55" text-anchor="middle">Factories 40</text><text class="s" x="70" y="84">average output per hour: 3.6</text><text class="s" x="10" y="124">After</text><rect class="d-sage" x="70" y="110" width="75" height="28" stroke-width="1.5"/><text x="107" y="129" text-anchor="middle">Farms 30</text><rect class="d-lup" x="145" y="110" width="175" height="28" stroke-width="1.5"/><text x="232" y="129" text-anchor="middle">Factories 70</text><text class="s" x="70" y="158">average output per hour: 4.8</text><text class="s" x="10" y="198">Farm work: 2 per hour</text><text class="s" x="10" y="216">Factory work: 6 per hour</text><text class="s" x="10" y="234">Only the mix of jobs changed.</text></svg>', alt:"Two horizontal bars of 100 workers. Before: 60 on farms and 40 in factories, average output per hour 3.6. After: 30 on farms and 70 in factories, average output per hour 4.8. Notes say farm work produces 2 per hour, factory work 6 per hour, and only the mix of jobs changed.", cap:"Moving workers into more productive activities raises the average."}
    ]},
    {h:"Hard to measure", body:[
      "Productivity is easy to measure for chairs or loaves. It is much harder for many services. How do you measure the output of a teacher, a doctor or a software designer? Statistics offices often measure services by what they cost, which can hide real improvements.",
      "Quality is another problem. A phone today does far more than a phone of the same price ten years ago, and free online services such as maps add value without a price. Statisticians try to adjust for quality, but some economists think part of the improvement is missed.",
      "In a 1987 book review, Robert Solow wrote: “You can see the computer age everywhere but in the productivity statistics.” Productivity growth in the United States did speed up in the late 1990s, as firms learned to use computers well. In 2024, an IMF blog described a broad slowdown in productivity growth across almost all countries over the previous 20 years. Economists still debate why. Some point to measurement problems, some to weaker investment, and some to new technologies that take time to spread."
    ]},
    {h:"Does higher productivity destroy jobs?", body:[
      "When a machine lets one worker do the work of three, two jobs may go. Over the last two centuries, rising productivity on farms meant that a much smaller share of people needed to work in farming in many countries. Yet total employment did not fall over the long run. New industries grew, and people spent their higher incomes on new goods and services.",
      "The change can still be hard for the people affected. Workers whose skills are no longer needed may face long periods without work, especially if new jobs are in other places. Lesson 9 calls this structural unemployment. Today the same debate surrounds artificial intelligence and robots. Some economists expect new kinds of work to appear as before; others worry the change could be faster and harder this time."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Higher productivity means working longer hours.","It means producing more in each hour. Working longer raises output, not productivity."],["Output per worker and output per hour are the same.","They differ when working hours differ, for example with many part-time jobs."],["Productivity only matters to business owners.","Over the long run, it is the main source of higher wages and living standards."],["Higher productivity always destroys jobs overall.","It can end some jobs, but in the past new jobs grew elsewhere. The move can still be painful for the workers affected."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["productivity","total-factor-productivity","physical-capital","human-capital"]}
    ]}
   ],
   try:[
    {id:"e2u15-l6-x1", after:0, type:"number", q:"A workshop has 30 workers who each work 40 hours a week. In one week they make 2,400 chairs. What is labor productivity, in chairs per hour?", answer:2, tol:0, unit:"chairs per hour", why:"Hours = 30 × 40 = 1,200. Productivity = 2,400 ÷ 1,200 = **2 chairs per hour**.", wrongs:[
      {v:80, why:"80 is chairs per worker (2,400 ÷ 30). The question asks per hour."},
      {v:60, why:"60 is chairs per hour for the whole workshop (2,400 ÷ 40). Divide by the total hours of all workers: 1,200."},
      {v:0.5, why:"You divided hours by chairs. Productivity is output divided by hours."}
    ]},
    {id:"e2u15-l6-x2", after:0, type:"number", q:"The next year, the same workshop makes 2,700 chairs with the same 1,200 hours of work. By what percentage did productivity grow?", answer:12.5, tol:0.05, unit:"%", why:"New productivity = 2,700 ÷ 1,200 = 2.25 chairs per hour. Growth = (2.25 − 2) ÷ 2 × 100 = **12.5%**.", wrongs:[
      {v:300, tol:0.5, why:"300 is the extra chairs. Turn it into a percentage of the old output: 300 ÷ 2,400 × 100."},
      {v:0.25, tol:0.01, why:"0.25 is the rise in chairs per hour. Divide it by the old value, 2, and multiply by 100."},
      {v:11.1, tol:0.05, why:"You divided by the new value. Growth rates divide by the old value."}
    ]},
    {id:"e2u15-l6-x3", after:1, type:"mcq", q:"In Country L, most people work 50 hours a week. In Country M, many work part-time, and the average is 30 hours. Both produce the same output per worker. Which statement is right?", options:[
      {t:"Country M produces more per hour worked", ok:true, why:"Right. The same output per worker from fewer hours means more output per hour in M."},
      {t:"Country L produces more per hour worked", why:"L’s workers need more hours to produce the same output, so L produces less per hour."},
      {t:"They have the same productivity in every sense", why:"Output per worker is the same, but output per hour is not."},
      {t:"Productivity can only be measured per worker", why:"Per hour is the usual measure, because hours differ between countries."}
    ]},
    {id:"e2u15-l6-x4", after:3, type:"sort", q:"Does each change raise **output per hour**, or only **total output**?", buckets:["Raises output per hour","Raises total output only"], items:[
      {t:"Farmers start using a better irrigation system", b:0, why:"More crop from the same hours of work: higher productivity."},
      {t:"Workers agree to work an extra day each week", b:1, why:"More hours raise total output, but output per hour stays about the same."},
      {t:"A clinic reorganizes its booking system so doctors wait less between patients", b:0, why:"Better organization gets more out of the same hours."},
      {t:"More people join the labor force", b:1, why:"More workers mean more output, not necessarily more per hour."},
      {t:"Mechanics complete a training course", b:0, why:"More skills mean more work done per hour."},
      {t:"Workers move from small farms into factories with modern machines", b:0, why:"Moving into higher-productivity work raises the economy’s average output per hour."}
    ]},
    {id:"e2u15-l6-x5", after:4, type:"spot", q:"A short opinion piece. Tap each claim that **gets it wrong**.", ask:"gets it wrong", parts:[
      {t:"Measuring productivity is harder for services such as teaching than for making bread.", flag:false, why:"Correct: service output and quality are hard to measure."},
      " ",
      {t:"Our workers now work longer hours, so our productivity is rising fast.", flag:true, why:"Wrong. Longer hours raise output, not output per hour."},
      " ",
      {t:"In the long run, higher output per hour is the main source of higher living standards.", flag:false, why:"Correct: more workers and longer hours have limits; productivity does not."},
      " ",
      {t:"Every new machine has always reduced the total number of jobs in the economy.", flag:true, why:"Wrong. Machines ended some jobs, but over the long run new industries created others, and total employment grew."}
    ]},
    {id:"e2u15-l6-x6", after:5, type:"explain", q:"Explain how a country’s average output per hour can rise even if each farm and factory stays the same.", size:"3–4 sentences", model:"Output per hour differs a lot between kinds of work. An hour in a modern factory or office often produces much more than an hour on a small farm. If workers move to the kinds of work that produce more per hour, the average for the whole economy rises. This can happen even if each kind of work stays the same. This happened in many East Asian economies as people moved from farms into factories. For example, moving 30 of 100 workers from farms (2 per hour) to factories (6 per hour) raised the average from 3.6 to 4.8.", points:["Says productivity differs between activities or sectors", "Explains that moving workers changes the average", "Gives an example or a calculation", "Says this can happen with no change inside each activity"]}
   ],
   apply:{
    intro:"Notice productivity around you. Keep notes private and do not time or record anyone without their agreement.",
    tasks:[
     {t:"Spot a productivity change", how:[
       "Think of one task done at a place you know: a shop checkout, a clinic, a farm, an office.",
       "Compare how it was done some years ago with how it is done now (ask someone who agrees, or use your own memory).",
       "Say whether the change raised output per hour, and which source it came from: capital, skills, technology or organization."
     ], write:"Task… then… now… output per hour higher or not… source…"},
     {t:"Per hour or per worker?", how:[
       "Search for “GDP per hour worked” on the OECD data website for two countries.",
       "Compare with GDP per person for the same countries and year (World Bank or OECD).",
       "Note whether the order of the two countries changes, and think about why (hours worked, share of people in work)."
     ], write:"Countries and year… GDP per hour… GDP per person… does the order change… why…"}
    ],
    proof:"Notes on one task whose productivity changed, with its source. A comparison of two countries per hour and per person, with year and source."
   },
   read:[
    {book:"osecon", where:"Chapter 20, Section 20.2 “Labor Productivity and Economic Growth”", note:"Productivity, its causes and its link to wages, with US data."}
   ]
  },
  /* ===================== LESSON 7 · Business cycles and recessions ===================== */
  {id:"e2u15-l7", title:"Booms and recessions: the business cycle", minutes:80,
   hook:{q:"News reports often say a recession means “two quarters in a row of falling real GDP”. Does the committee that officially dates recessions in the United States use that rule?", options:["Yes, it is the official rule everywhere","No, it looks at many measures of activity","There is no such committee","Only for very large recessions"], answer:1, reveal:"**No.** The National Bureau of Economic Research (NBER), a private research organization, dates US recessions. It defines a recession as “a significant decline in economic activity that is spread across the economy and that lasts more than a few months”. It looks at jobs, income, spending and production as well as GDP. Different countries date recessions in different ways. This lesson explains the ups and downs of economies and how they are measured."},
   goals:[
     "Describe the four phases of the business cycle: expansion, peak, contraction and trough",
     "Use the two-quarter rule of thumb, and explain why official dating bodies look at more evidence",
     "Name the bodies that date recessions in several countries and regions, and why their dates come late",
     "Explain common causes of recessions and who is hurt most by them"
   ],
   learn:[
    {h:"Ups and downs around a rising trend", body:[
      {lead:"Over decades, most economies grow. But they do not grow smoothly."},
      "Lesson 5 showed growth over the long run. Over months and years, real GDP rises faster at some times and falls at others. These ups and downs are called the [[business-cycle|business cycle]]. A cycle has four parts:",
      {list:[
        "**Expansion**: real GDP, jobs and incomes rise.",
        "**Peak**: the highest point of activity before a fall.",
        "**Contraction**: activity falls. A broad and lasting contraction is a [[recession]].",
        "**Trough**: the lowest point, after which a new expansion begins."
      ]},
      {fig:'<svg viewBox="0 0 340 260"><line class="d-ink" x1="20" y1="220" x2="330" y2="220" stroke-width="1.5"/><line class="d-ink" x1="20" y1="220" x2="20" y2="20" stroke-width="1.5"/><text class="s" x="26" y="34">real GDP</text><text class="s" x="290" y="240">time</text><path class="d-soft" d="M20 190 L330 80" fill="none" stroke-width="2" stroke-dasharray="6 4"/><text class="s" x="300" y="74">trend</text><path class="d-ink" d="M20 190 C60 170 80 130 110 128 C140 126 150 170 180 172 C210 174 240 100 270 92 C290 88 300 110 330 104" fill="none" stroke-width="3"/><circle class="d-inkf" cx="110" cy="128" r="4"/><text x="110" y="112" text-anchor="middle">peak</text><circle class="d-inkf" cx="180" cy="172" r="4"/><text x="180" y="194" text-anchor="middle">trough</text><text class="s" x="24" y="140">expansion</text><text class="s" x="130" y="108">contraction</text><text class="s" x="226" y="60">expansion</text></svg>', alt:"A line graph of real GDP over time. A dashed trend line rises steadily. The real GDP line rises in an expansion to a peak. It falls in a contraction to a trough. Then it rises again in a new expansion. It stays close to the trend.", cap:"The business cycle: real GDP moves above and below its long-run trend."},
      "The word “cycle” can mislead. Business cycles are not regular like the seasons. An expansion may last one year or more than ten. A contraction may last two months or several years. No one can reliably predict when the next peak will come."
    ]},
    {h:"What counts as a recession?", body:[
      "A common rule of thumb says a recession is **two quarters in a row of falling real GDP**. (A quarter is three months.) This is sometimes called a “technical recession”. It is simple and easy to check, so news reports use it often, especially in countries without an official dating body.",
      {table:[["Quarter","Real GDP growth on the previous quarter"],["Q1","+0.4%"],["Q2","−0.2%"],["Q3","+0.1%"],["Q4","−0.3%"],["Q1 next year","−0.5%"],["Q2 next year","+0.2%"]]},
      {ex:"In the invented table, Q2 alone fell, then Q3 rose, so that is not two in a row.\nQ4 and Q1 of the next year both fell: two quarters in a row.\nBy the rule of thumb, a technical recession covered Q4 and Q1. The peak was Q3 and the trough was Q1 of the next year.", label:"Worked example: reading quarterly growth"},
      "The rule has weaknesses. A very sharp fall that lasts only one quarter does not count. Two small falls, while jobs keep growing, do count. And quarterly GDP figures are often revised later (Lesson 12), so a technical recession can appear or disappear after the fact.",
      {h:"Your turn 1"},
      "Quarterly real GDP growth in an invented country: Q1 −0.1%, Q2 +0.3%, Q3 −0.6%, Q4 −1.2%, next Q1 −0.2%, next Q2 +0.5%. In your notes, write which quarters form a technical recession, and name the peak and the trough. The answers are at the start of the next part."
    ]},
    {h:"Who decides, and how", body:[
      "**Answers to Your turn 1.** Q3, Q4 and the next Q1 all fell: three quarters in a row, so a technical recession. The **peak** was Q2 (the last quarter before the falls) and the **trough** was the next Q1 (the last fall before growth returned).",
      "Some countries have expert committees that date business cycles using many measures. Others have none, and the two-quarter rule fills the gap.",
      {table:[["Place","Who dates the cycle","How"],["United States","NBER Business Cycle Dating Committee (private, non-profit)","Monthly dates; many measures"],["Euro area","Euro Area Business Cycle Dating Committee (CEPR, since 2003)","Quarterly dates; GDP, jobs and more"],["Japan","Cabinet Office (ESRI), with expert advice","A monthly index of activity"],["Brazil","CODACE committee at the Getulio Vargas Foundation","Quarterly dates; many measures"]]},
      "The NBER looks at three things. **Depth**: how far activity fell. **Diffusion**: how widely the fall spread across the economy. **Duration**: how long it lasted. Each must be met to some degree. It looks at jobs, real income, spending and industrial production, as well as GDP. Japan’s Cabinet Office uses a monthly index made of many indicators, and it also looks at breadth, depth and duration.",
      "These bodies date recessions **after** they happen, using revised data. The NBER says its decisions have come between 4 and 21 months after the turning point. For example, the COVID-19 recession in the United States had its peak in February 2020 and its trough in April 2020: only two months, the shortest in the NBER’s records. But the NBER announced the April 2020 trough in July 2021, 15 months later.",
      {tip:"When a news report says “the country is in recession”, ask: by which rule? The two-quarter rule of thumb, or an official dating body? And are the figures first estimates that may be revised?"}
    ]},
    {h:"Recessions and depressions", body:[
      "There is no agreed definition of an [[economic-depression|economic depression]]. The word means a very deep and long downturn. The best-known case is the [[great-depression|Great Depression]] of the 1930s, when output fell sharply and unemployment rose to very high levels in many countries for several years.",
      "Most recessions are much smaller. Real GDP may fall by a few percent, and the economy recovers within one or two years. But some recessions leave lasting damage, especially after financial crises, such as the [[global-financial-crisis|global financial crisis]] of 2008.",
      {ex:"Two invented recessions.\nRecession A: real GDP falls from 1,000 to 970 over two quarters, then recovers within a year. Depth: (970 − 1,000) ÷ 1,000 × 100 = −3%.\nRecession B: real GDP falls from 1,000 to 880 over three years, and unemployment stays very high. Depth: −12%.\nA is a typical recession. B is deep and long enough that many people would call it a depression.", label:"Worked example: depth and duration"},
    ]},
    {h:"What causes recessions?", body:[
      "Recessions start in different ways. Economists group the causes into a few kinds of **shock**: a sudden event that changes spending or production.",
      {list:[
        "**A fall in spending (demand).** Households or firms become worried and cut spending. As Lesson 1 showed, lower spending means lower income for others, and the fall can spread.",
        "**A rise in costs (supply).** A sharp rise in the price of oil or another key input raises firms’ costs, so they produce less. In the 1970s, oil price rises came before deep recessions in many countries.",
        "**Financial crises.** When banks lose money and stop lending, firms and households cannot borrow, and spending falls. Unit 12 explains banks.",
        "**Other events**: pandemics, wars and large natural disasters. In 2020, lockdowns to slow COVID-19 stopped much activity at once."
      ]},
      "Economists still debate which causes matter most. Followers of Keynes stress falls in demand and argue that governments and central banks can soften recessions. Others, in the **real business cycle** tradition, stress changes in technology and productivity, and are more doubtful about policy. Many economists today combine parts of both views. Lesson 11 shows a simple model that includes both demand and supply shocks."
    ]},
    {h:"Who pays the cost?", body:[
      "In a recession, the economy produces less than it could. But the cost is not shared equally. Most people keep their jobs. Those who lose them carry a large share of the cost. Young people looking for their first job, workers on short contracts, and workers in industries such as building and travel are often hit first.",
      "Research in several countries finds that people who enter the job market during a recession can earn less for many years afterwards. Long periods without work can also harm health and skills. That is why governments often try to support jobs and incomes during recessions. Unit 12 explains the tools they use.",
      {key:"A recession is a broad, lasting fall in economic activity. Rules of thumb and official dating bodies measure it differently, and its costs fall unevenly."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A recession is officially two quarters of falling GDP everywhere.","That is a rule of thumb. Bodies such as the NBER and the euro area committee look at many measures."],["Business cycles are regular, so the next recession can be predicted.","Expansions and contractions vary a lot in length; turning points are hard to predict."],["Everyone is hurt equally in a recession.","The losses fall mostly on people who lose jobs or cannot find their first job."],["We know at once when a recession starts.","Official dates often come many months later, after data are revised."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["business-cycle","recession","economic-depression","great-depression","global-financial-crisis"]}
    ]}
   ],
   try:[
    {id:"e2u15-l7-x1", after:0, type:"order", q:"Put the phases of one business cycle in order, starting from the end of a trough.", items:[
      {t:"Expansion: output and jobs rise", why:"After a trough, activity starts to grow again."},
      {t:"Peak: the highest point of activity", why:"An expansion ends at a peak."},
      {t:"Contraction: activity falls", why:"After the peak, activity falls; a broad, lasting fall is a recession."},
      {t:"Trough: the lowest point", why:"The contraction ends at a trough, and a new expansion begins."}
    ]},
    {id:"e2u15-l7-x2", after:1, type:"mcq", q:"Which series of quarterly real GDP growth figures contains a **technical recession** (two quarters in a row of falling real GDP)?", options:[
      {t:"+0.5%, −0.4%, +0.2%, −0.1%, +0.3%", why:"Two quarters fell, but not in a row: a rise came between them."},
      {t:"+0.3%, +0.1%, −0.2%, −0.6%, +0.4%", ok:true, why:"Right. The third and fourth quarters both fell, one after the other."},
      {t:"−2.5%, +1.8%, +0.9%, +0.6%, +0.5%", why:"Only one quarter fell, even though it fell sharply. The rule of thumb needs two in a row."},
      {t:"+0.1%, +0.1%, 0.0%, +0.2%, +0.3%", why:"Growth of 0.0% is flat, not a fall. No quarter fell here."}
    ]},
    {id:"e2u15-l7-x3", after:1, type:"number", q:"An invented country’s real GDP was 500 billion at the peak and 485 billion at the trough. By what percentage did real GDP fall from peak to trough? (Give a negative number.)", answer:-3, tol:0.01, unit:"%", why:"(485 − 500) ÷ 500 × 100 = −15 ÷ 500 × 100 = **−3%**.", wrongs:[
      {v:3, tol:0.01, why:"The size is right, but it is a fall, so the answer is negative."},
      {v:-15, tol:0.01, why:"−15 is the fall in billions, not a percentage. Divide by 500 and multiply by 100."},
      {v:-3.09, tol:0.01, why:"You divided by the trough (485). Percentage changes divide by the starting value, the peak."}
    ]},
    {id:"e2u15-l7-x4", after:2, type:"match", q:"Match each place with the body that dates its business cycle.", pairs:[
      ["United States","NBER Business Cycle Dating Committee","A private, non-profit research organization dates US cycles by month."],
      ["Euro area","Euro Area Business Cycle Dating Committee (CEPR)","Set up in 2003; it dates the euro area cycle by quarter."],
      ["Japan","Cabinet Office (ESRI)","Japan’s government dates its cycle using a monthly index of activity."],
      ["Brazil","CODACE at the Getulio Vargas Foundation","A committee of economists dates Brazil’s cycle."]
    ]},
    {id:"e2u15-l7-x5", after:2, type:"mcq", q:"In an invented country, real GDP falls in one quarter, then rises a little in the next. But jobs, incomes and factory output fall sharply for eight months across most industries. Using the NBER’s approach, what is the best conclusion?", options:[
      {t:"It can be a recession, because the fall is deep, widespread and lasts more than a few months", ok:true, why:"Right. The NBER weighs depth, diffusion and duration across many measures, rather than two quarters of GDP."},
      {t:"It cannot be a recession, because GDP did not fall for two quarters in a row", why:"That is the rule of thumb. The NBER does not require two falling quarters of GDP."},
      {t:"It is a depression, because jobs fell", why:"A depression means a very deep and long downturn. Eight months of falling activity is more like a recession."},
      {t:"Nothing can be said until GDP falls again", why:"Many other measures of activity are falling, and a dating body would look at them."}
    ]},
    {id:"e2u15-l7-x6", after:4, type:"sort", q:"Is each event mainly a **fall in spending (demand shock)** or a **rise in costs or loss of production (supply shock)**?", buckets:["Demand shock","Supply shock"], items:[
      {t:"Households become worried about jobs and cut spending", b:0, why:"Lower spending is a fall in demand."},
      {t:"The world price of oil triples", b:1, why:"A key input becomes much more expensive, raising firms’ costs."},
      {t:"Firms cancel plans for new factories because they expect weak sales", b:0, why:"Lower investment spending is a fall in demand."},
      {t:"A drought destroys much of a country’s harvest", b:1, why:"Less can be produced: a supply shock."},
      {t:"Exports fall because trading partners are in recession", b:0, why:"Lower spending by foreign buyers is a fall in demand."},
      {t:"A big earthquake damages ports and factories", b:1, why:"Production capacity is lost: a supply shock."}
    ]},
    {id:"e2u15-l7-x7", after:5, type:"explain", q:"Explain why the two-quarter rule of thumb is useful. Then give two reasons why bodies such as the NBER look at more evidence.", size:"3–5 sentences", model:"The two-quarter rule is simple: if real GDP falls for two quarters in a row, it calls the period a recession. It is easy to check, so news reports use it, especially where there is no official dating body. But it can miss a very sharp fall that lasts only one quarter, and it can count two tiny falls while jobs are still growing. GDP figures are also revised, so the result can change. That is why the NBER weighs the depth, spread and length of the fall across many measures, such as jobs, income, spending and production.", points:["Says the rule is simple or easy to check", "Gives at least two weaknesses (a sharp one-quarter fall, small falls with rising jobs, revisions)", "Mentions depth, diffusion and duration, or many measures", "Names at least one measure other than GDP"]}
   ],
   apply:{
    intro:"Look at how recessions are reported where you live or in a country you choose.",
    tasks:[
     {t:"Find the last recession", how:[
       "Choose a country. Search for its latest quarterly GDP figures from its statistics office, and find the most recent period with two falling quarters in a row.",
       "Find out whether an official body dated a recession then, and what dates it gave. Examples are the NBER, the euro area committee, Japan’s Cabinet Office and Brazil’s CODACE.",
       "Write whether the two approaches agree."
     ], write:"Country… quarters with falling GDP… official dates (if any)… do they agree…"},
     {t:"Who was hit?", how:[
       "Find a news report or official note about that recession.",
       "List which industries and which groups of workers were hit hardest, according to the source."
     ], write:"Source and date… industries hit… groups of workers hit… my notes…"}
    ],
    proof:"The dates of one recession by the two-quarter rule and, if available, by an official body. Notes on who was hit hardest, with the source."
   },
   read:[
    {book:"osecon", where:"Chapter 19, Section 19.3 “Tracking Real GDP over Time”", note:"Recessions, peaks and troughs in US data."},
    {book:"osecon", where:"Chapter 21, Section 21.3 “What Causes Changes in Unemployment over the Short Run”", note:"Read it before Lesson 9: how recessions raise unemployment."}
   ]
  },
  /* ===================== LESSON 8 · Who counts as unemployed ===================== */
  {id:"e2u15-l8", title:"Jobs: who counts as unemployed", minutes:80,
   hook:{q:"The International Labour Organization (ILO) sets world rules for job statistics. Under these rules, which person counts as **unemployed**?", options:["A full-time student who is not looking for work","Someone who worked two hours for pay last week but wants more hours","Someone with no work who looked for a job last month and could start next week","A retired teacher who does not want a job"], answer:2, reveal:"**The third person.** To be unemployed, you must have no work, be looking for work and be able to start soon. The student and the retired teacher are not looking, so they are outside the labor force. The person who worked two hours counts as **employed**: one hour of paid work in the week is enough. This lesson explains these surprising rules and what the unemployment rate does and does not show."},
   goals:[
     "Sort working-age people into employed, unemployed and outside the labor force, using the ILO rules",
     "Calculate the labor force, the unemployment rate and the participation rate",
     "Explain that unemployment figures usually come from household surveys",
     "Explain what the jobless rate hides, such as people who gave up looking"
   ],
   learn:[
    {h:"Three groups", body:[
      {lead:"“How many people are unemployed?” sounds like a simple question. The answer depends on careful rules."},
      "Statistics offices start with the **working-age population**. Many countries use ages 15 and over; some use an upper limit too, such as 15 to 74 in the European Union. Every person of working age goes into exactly one of three groups:",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u15-l8-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="70" y="8" width="200" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">Working-age population</text><path class="d-ink" d="M130 54 L80 94" stroke-width="2" marker-end="url(#e2u15-l8-ar)"/><path class="d-ink" d="M210 54 L262 94" stroke-width="2" marker-end="url(#e2u15-l8-ar)"/><rect class="d-lup" x="6" y="100" width="168" height="44" rx="10" stroke-width="2"/><text x="90" y="127" text-anchor="middle">Labor force</text><rect class="d-soft" x="186" y="100" width="148" height="60" rx="10" stroke-width="2"/><text x="260" y="124" text-anchor="middle">Outside the</text><text x="260" y="142" text-anchor="middle">labor force</text><path class="d-ink" d="M60 146 L44 190" stroke-width="2" marker-end="url(#e2u15-l8-ar)"/><path class="d-ink" d="M120 146 L136 190" stroke-width="2" marker-end="url(#e2u15-l8-ar)"/><rect class="d-sage" x="6" y="196" width="80" height="44" rx="10" stroke-width="2"/><text x="46" y="223" text-anchor="middle">Employed</text><rect class="d-gold" x="94" y="196" width="96" height="44" rx="10" stroke-width="2"/><text x="142" y="223" text-anchor="middle">Unemployed</text><text class="s" x="200" y="186">students, retirees,</text><text class="s" x="200" y="202">unpaid carers, people</text><text class="s" x="200" y="218">who have stopped</text><text class="s" x="200" y="234">looking for work</text><text class="s" x="6" y="266">Unemployed = no work + looking</text><text class="s" x="6" y="284">+ able to start soon</text></svg>', alt:"A tree. The working-age population splits into the labor force and those outside the labor force. The labor force splits into employed and unemployed. A note lists people outside the labor force: students, retirees, unpaid carers and people who have stopped looking for work. Another note says unemployed means no work, looking, and able to start soon.", cap:"Every working-age person is employed, unemployed or outside the labor force."},
      "The **employed** and the **unemployed** together make up the [[labour-force|labor force]]: everyone who has work or is actively trying to get it. Everyone else of working age is **outside the labor force**."
    ]},
    {h:"Who counts as employed", body:[
      "The rules are agreed at the ILO’s International Conference of Labour Statisticians. The latest main set of rules is from 2013. Statistics offices pick a short reference period, such as one week. A person is **employed** if they did **at least one hour** of work for pay or profit in that period. People with a job who were away for a short time, for example on vacation or sick leave, also count as employed.",
      "This rule surprises many people. One hour seems very little. But the purpose is to measure whether people are taking part in paid work at all. How much work they do is measured separately, with other statistics. The rule covers employees, the self-employed and people who help in a family business."
    ]},
    {h:"Who counts as unemployed", body:[
      "A person is **unemployed** only if they pass all three tests:",
      {ol:[
        "**No work**: they were not employed in the reference week.",
        "**Looking**: they took active steps to find work in a recent period, such as applying for jobs or contacting employers. In the European Union, for example, the period is the last four weeks.",
        "**Available**: they could start work soon. In the European Union, this means within two weeks."
      ]},
      "Wanting a job is not enough. Someone who wants work but has stopped looking is outside the labor force, not unemployed.",
      {ex:"Amara lost her job and applied for three jobs this month. She could start on Monday. Unemployed.\nKenji drives for a delivery app for five hours a week and wants a full-time job. Employed (at least one hour of paid work).\nLucía wants a job, but she stopped looking after a year without replies. Outside the labor force.\nPriya is a full-time student and does not look for work. Outside the labor force.\nTomás has accepted a job that starts in three weeks. In the EU rules, people who have found a job starting within three months also count as unemployed.", label:"Worked example: applying the rules"},
      {h:"Your turn 1"},
      "Classify each person as employed, unemployed or outside the labor force. (1) Mei sells snacks at a market stall on weekends. (2) Oluwaseun has no work, sends job applications every week, and could start tomorrow. (3) Ana cares for her children full-time at home and is not looking for paid work. (4) Dmitri has no job and is looking, but he is in hospital for the next two months. Write your answers in your notes. They are at the start of the next part."
    ]},
    {h:"Calculating the rates", body:[
      "**Answers to Your turn 1.** (1) Mei: **employed** (work for profit). (2) Oluwaseun: **unemployed** (all three tests). (3) Ana: **outside the labor force** (not looking for paid work; her unpaid care is real work, but it is not counted as employment). (4) Dmitri: **outside the labor force** for now, because he is not available to start soon.",
      "Two rates are calculated from these groups: the [[unemployment-rate|unemployment rate]] and the [[labour-force-participation-rate|participation rate]].",
      {ex:"Labor force = employed + unemployed.\nUnemployment rate = unemployed ÷ labor force × 100.\nParticipation rate = labor force ÷ working-age population × 100.\n\nAn invented town: 8,000 people of working age.\nEmployed 4,950; unemployed 550; outside the labor force 2,500.\nLabor force = 4,950 + 550 = 5,500.\nUnemployment rate = 550 ÷ 5,500 × 100 = 10%.\nParticipation rate = 5,500 ÷ 8,000 × 100 = 68.75%.", label:"Worked example: the two rates", mono:true},
      "The unemployment rate divides by the labor force, **not** by the whole population. A 10% unemployment rate does not mean that 10% of all people have no job. Most people without a job are students, retirees or carers, who are outside the labor force.",
      {h:"Your turn 2"},
      "An invented country has 25,000 people of working age: 14,800 employed, 1,200 unemployed and 9,000 outside the labor force. Work out the unemployment rate and the participation rate. You can use the practice sheet: type `=1200/(14800+1200)*100` in one cell and `=(14800+1200)/25000*100` in another. The answers are at the start of the next part.",
      {lab:"practice", t:"Your turn 2: unemployment and participation rates (practice sheet)"}
    ]},
    {h:"Where the numbers come from", body:[
      "**Answers to Your turn 2.** Labor force = 14,800 + 1,200 = 16,000. Unemployment rate = 1,200 ÷ 16,000 × 100 = **7.5%**. Participation rate = 16,000 ÷ 25,000 × 100 = **64%**.",
      "Most countries measure unemployment with a **labor force survey**. Each month or quarter, interviewers ask a sample of households what each adult did in the reference week. Did they work? Did they look for work? Could they start soon? The answers are then scaled up to the whole population.",
      "Some countries also publish the number of people **registered** as unemployed with a public employment office or claiming benefits. This is a different measure. It depends on the rules for registering and for benefits, so it cannot be compared across countries. The survey measure, using the ILO rules, can be compared much better.",
      {tip:"When a news report gives an unemployment figure, check whether it is the survey (ILO) rate or a count of registered claimants. The two can move differently."}
    ]},
    {h:"What the rate hides", body:[
      "The unemployment rate is useful, but it leaves out some people who need more work:",
      {list:[
        "**[[discouraged-worker|Discouraged workers]]** want a job and could start, but have stopped looking because they think there is no work for them. They are outside the labor force. If many people stop looking, the unemployment rate can **fall** even though nobody found work.",
        "**[[underemployment|Time-related underemployment]]**: people who work part-time but want and could take more hours. They count as employed.",
        "**Informal work.** In many low-income countries, few people can afford to have no work at all. They take whatever informal work they can find, often for very low pay. Measured unemployment can then be low even when good jobs are scarce. Lesson 4 showed that almost 58% of workers worldwide hold informal jobs."
      ]},
      {ex:"In the invented town above, 200 of the 550 unemployed people give up looking.\nUnemployed = 350; labor force = 5,300.\nUnemployment rate = 350 ÷ 5,300 × 100 ≈ 6.6%.\nThe rate fell from 10% to about 6.6%, but nobody found a job.", label:"Worked example: when the rate falls for a bad reason", mono:true},
      "Because of these gaps, the ILO also publishes wider measures of **labor underutilization**. They add underemployed people and the “potential labor force” (people who want work and are looking but not available, or available but not looking). Analysts read the unemployment rate together with the participation rate and these wider measures. You can explore them in {{measuring-unemployment}}."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Anyone without a job is unemployed.","Only people who are looking for work and could start soon. Students, retirees and full-time carers who are not looking are outside the labor force."],["The unemployment rate is the share of all people without a job.","It is the share of the labor force: employed plus unemployed."],["You need a full-time job to count as employed.","One hour of paid work in the reference week is enough."],["A falling unemployment rate always means people found jobs.","It can fall because discouraged people stopped looking."],["Unemployment figures come from benefit claims.","Figures that compare well come from household surveys. These use the ILO rules."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["labour-force","unemployment-rate","labour-force-participation-rate","labor-force-survey","discouraged-worker","underemployment"]}
    ]}
   ],
   try:[
    {id:"e2u15-l8-x1", after:2, type:"sort", q:"Using the ILO rules, where does each person belong?", buckets:["Employed","Unemployed","Outside the labor force"], items:[
      {t:"Fatima works three hours a week tutoring for pay", b:0, why:"At least one hour of paid work in the reference week counts as employed."},
      {t:"Hana has no work, applies for jobs every week and could start at once", b:1, why:"No work, looking and available: all three tests are met."},
      {t:"Joseph, 70, has retired and does not want a job", b:2, why:"Not looking for work, so outside the labor force."},
      {t:"Rosa wants a job but stopped looking a year ago, thinking there is no work", b:2, why:"Wanting work is not enough. Without looking, she is a discouraged worker outside the labor force."},
      {t:"Ahmed is on two weeks’ paid vacation from his job", b:0, why:"People with a job who are away for a short time still count as employed."},
      {t:"Lin, a full-time student, is not looking for work", b:2, why:"Not looking, so outside the labor force."}
    ]},
    {id:"e2u15-l8-x2", after:3, type:"number", q:"An invented region: 864 thousand people are employed and 36 thousand are unemployed. What is the unemployment rate, in percent?", answer:4, tol:0.01, unit:"%", why:"Labor force = 864 + 36 = 900 thousand. Unemployment rate = 36 ÷ 900 × 100 = **4%**.", wrongs:[
      {v:4.17, tol:0.01, why:"You divided by the employed (864) only. Divide by the whole labor force: employed plus unemployed."},
      {v:36, tol:0.01, why:"36 thousand is the number of unemployed people, not a rate."},
      {v:96, tol:0.01, why:"96% is the share of the labor force that is employed. The unemployment rate is the other 4%."}
    ]},
    {id:"e2u15-l8-x3", after:3, type:"number", q:"An invented country has 80 million people of working age. 57.6 million are employed and 2.4 million are unemployed. What is the labor force participation rate, in percent?", answer:75, tol:0.01, unit:"%", why:"Labor force = 57.6 + 2.4 = 60 million. Participation rate = 60 ÷ 80 × 100 = **75%**.", wrongs:[
      {v:72, tol:0.01, why:"72% is the employed divided by the working-age population. The labor force also includes the unemployed."},
      {v:4, tol:0.01, why:"4% is the unemployment rate (2.4 ÷ 60 × 100), not the participation rate."},
      {v:3, tol:0.01, why:"You divided the jobless by everyone of working age. For participation, use the whole labor force on top."}
    ]},
    {id:"e2u15-l8-x4", after:4, type:"mcq", q:"Country A says its unemployment rate is 4%, based on people registered with its public employment office. Country B says 7%, from a labor force survey using ILO rules. What is the best conclusion?", options:[
      {t:"The figures use different methods, so they can’t be compared directly", ok:true, why:"Right. Registered counts depend on each country’s registration and benefit rules. Survey figures with ILO rules compare much better."},
      {t:"Country A clearly has lower unemployment", why:"Many unemployed people don’t register, so a registered count can be much lower than the survey rate."},
      {t:"Country B’s figure must be wrong, because it is so much higher than A’s", why:"Higher does not mean wrong. The two figures measure different things."},
      {t:"Both are survey figures, so they compare perfectly", why:"Only Country B’s figure comes from a survey."}
    ]},
    {id:"e2u15-l8-x5", after:5, type:"mcq", q:"In an invented country, the unemployment rate falls from 9% to 7% in a year when almost no new jobs appear. Which explanation fits best?", options:[
      {t:"Many unemployed people stopped looking for work and left the labor force", ok:true, why:"Correct. Discouraged workers leave the labor force, so the rate falls without anyone finding work. Check the participation rate."},
      {t:"The working-age population grew", why:"A larger population alone does not lower the share of the labor force that is unemployed."},
      {t:"Inflation fell", why:"Inflation is measured separately. It does not change how jobless people are counted."},
      {t:"More people started part-time jobs they don’t want", why:"That would need new jobs, which the question rules out. It would also show up as underemployment."}
    ]},
    {id:"e2u15-l8-x6", after:5, type:"spot", q:"A news paragraph about an invented low-income country. Tap each claim that **gets it wrong**.", ask:"gets it wrong", parts:[
      {t:"The labor force survey found an unemployment rate of 3%.", flag:false, why:"A plain report of a survey figure. Fine."},
      " ",
      {t:"This shows that almost everyone who wants a good job has one.", flag:true, why:"Wrong. Many people may be in low-paid informal work or underemployed. A low rate can hide a shortage of good jobs."},
      " ",
      {t:"The survey counts someone who worked one hour for pay last week as employed.", flag:false, why:"Correct: that is the ILO rule."},
      " ",
      {t:"The 3% means 3% of all the country’s people have no job.", flag:true, why:"Wrong. The rate is a share of the labor force, not of the whole population."}
    ]},
    {id:"e2u15-l8-x7", after:5, type:"explain", q:"Explain to a friend why the unemployment rate can fall even when no one finds a job, and what other figure you would check.", size:"3–4 sentences", model:"To count as unemployed, a person must have no work, be looking for work and be able to start soon. If some unemployed people give up looking, they become discouraged workers and leave the labor force. They are no longer counted as unemployed, so the unemployment rate falls, even though nobody found a job. To check, I would look at the participation rate, or at wider ILO measures of labor underutilization that include people who want work but have stopped looking.", points:["Gives the three tests for being unemployed", "Explains that people who stop looking leave the labor force", "Says the rate falls without new jobs", "Names the participation rate or a wider measure to check"]}
   ],
   apply:{
    intro:"Read real labor market figures. No personal details are needed or shared.",
    tasks:[
     {t:"Read a labor force survey release", how:[
       "Find the latest labor force survey release from a national statistics office. Search for “[country] labour force survey”.",
       "Write down the unemployment rate, the participation rate, the reference period and the age range used.",
       "Look for a wider measure of people who want more work. It may be called underemployment, potential labor force or a combined rate."
     ], write:"Country and period… unemployment rate… participation rate… age range… wider measure…"},
     {t:"Survey or register?", how:[
       "Find out whether the same country also counts people who register as jobless or claim benefits.",
       "Compare the two numbers and note which is larger."
     ], write:"Survey figure… registered figure… which is larger… why they might differ…"}
    ],
    proof:"The unemployment and participation rates from one real survey release, with period and age range. A note on any registered count and how it differs."
   },
   read:[
    {book:"osecon", where:"Chapter 21, Section 21.1 “How Economists Define and Compute Unemployment Rate” and Section 21.2 “Patterns of Unemployment”", note:"The same ideas with US data. The book’s survey is the US Current Population Survey; the ILO rules used here are the international ones."}
   ]
  },
  /* ===================== LESSON 9 · Kinds of unemployment ===================== */
  {id:"e2u15-l9", title:"Why people are unemployed: frictional, structural and cyclical", minutes:75,
   hook:{q:"Even in boom years, when many firms say they cannot find enough workers, is a country’s unemployment rate ever zero?", options:["Yes, it often reaches zero in booms","No: some people are always between jobs or have the wrong skills for the jobs on offer","Only in very small countries","Only when wages are very high"], answer:1, reveal:"**No.** Even in a strong economy, people leave jobs, move to new cities and finish school, and finding the right job takes time. Some people’s skills no longer match the jobs that exist. So some unemployment remains even in good times. This lesson sorts unemployment into kinds by cause, because each kind needs a different response."},
   goals:[
     "Explain the three kinds of unemployment, with an example of each",
     "Explain the natural rate of unemployment and why it is not fixed",
     "Calculate cyclical unemployment from the actual rate and an estimate of the natural rate",
     "Match each kind of unemployment with the kinds of policy that are debated for it"
   ],
   learn:[
    {h:"Not all unemployment is the same", body:[
      {lead:"Two people can both be unemployed for completely different reasons."},
      "Amara finished her nursing degree last month. Hospitals are hiring, and she has two interviews next week. Dmitri worked for 20 years in a coal mine that closed. There are jobs in his country, but they are in cities far away and need skills he does not have. Lucía lost her job at a hotel when a recession cut tourism. When the economy recovers, the hotel will hire again.",
      "All three are unemployed under the ILO rules from Lesson 8. But the causes are different, and so are the likely cures. Economists sort unemployment into three main kinds by cause: **frictional**, **structural** and **cyclical**.",
      "In real life the kinds can overlap. A recession can speed up changes that were coming anyway, such as a shift to online shopping. Then some jobs lost in the recession do not come back when it ends. So a person who first looked cyclically unemployed can turn out to be structurally unemployed."
    ]},
    {h:"Frictional unemployment: time to find a match", body:[
      "[[frictional-unemployment|Frictional unemployment]] is the time people spend between jobs, or looking for a first job, while jobs are available. Workers and employers need time to find each other. People apply, wait for replies, attend interviews and compare offers.",
      "Some frictional unemployment is healthy. It means people are free to leave a poor job and look for a better one. Young people can take time to find work that fits their skills. Amara is frictionally unemployed.",
      "Frictional unemployment can be reduced by helping workers and employers find each other. Job websites, public job centers and good information about open jobs all help. It can never be zero, because people always move between jobs."
    ]},
    {h:"Structural unemployment: a lasting mismatch", body:[
      "[[structural-unemployment|Structural unemployment]] happens when the skills or the location of workers do not match the jobs that exist. It lasts longer than frictional unemployment, because the worker needs new skills or must move.",
      "Its causes are changes in the structure of the economy:",
      {list:[
        "**New technology**: automated machines or software replace some tasks.",
        "**Changes in trade**: an industry moves to another country, or imports replace local production.",
        "**Changes in what people buy**: demand for some products falls for good.",
        "**Changes in energy use**: for example, coal mines close as countries move to other sources of energy."
      ]},
      "Dmitri is structurally unemployed. His mine is not coming back, even when the economy is strong. Whole towns can be hit when a main employer closes, and people may stay unemployed for years. Some give up looking and leave the labor force, as Lesson 8 showed.",
      {tip:"A simple test: if the economy grew strongly next year, would this person’s old job come back? If yes, it is probably cyclical. If no, it is probably structural."}
    ]},
    {h:"Cyclical unemployment: not enough demand", body:[
      "[[cyclical-unemployment|Cyclical unemployment]] is caused by a fall in total spending during a recession (Lesson 7). Firms sell less, so they need fewer workers. It rises in contractions and falls in expansions. Lucía is cyclically unemployed.",
      "Cyclical unemployment is the kind that governments and central banks try hardest to reduce in the short run. They do this by supporting spending during a recession, for example with lower interest rates or more government spending. Unit 12 explains these tools and the debates about them.",
      "A fourth, smaller kind is **seasonal unemployment**. Some work exists only at certain times of year: harvests, the tourist season, or building work in places with hard winters. Workers in these jobs may be unemployed in the off-season every year. Because the pattern repeats, statistics offices usually remove it with seasonal adjustment (Lesson 12).",
      "Whatever the kind, unemployment has costs beyond lost income. Research links long periods without work to poorer health and lost skills. Society loses the goods and services those workers could have produced. That is why economists care about how long people stay unemployed, as well as how many are unemployed.",
      {h:"Your turn 1"},
      "Sort these four people in your notes: frictional, structural or cyclical? (1) A factory worker laid off during a recession, whose factory plans to rehire when sales recover. (2) A typist whose job disappeared because of speech-recognition software. (3) A graduate who turned down one offer and is waiting for replies to other applications. (4) A shop assistant who moved to a new city to be near family and is looking for work there. The answers are at the start of the next part."
    ]},
    {h:"The natural rate of unemployment", body:[
      "**Answers to Your turn 1.** (1) **Cyclical**: the job will come back when demand recovers. (2) **Structural**: technology has removed the job for good. (3) **Frictional**: time spent finding a good match. (4) **Frictional**: moving and looking takes time, and jobs exist.",
      "Frictional and structural unemployment exist even in good times. So economists talk about a [[natural-rate-of-unemployment|natural rate of unemployment]]. This is the rate when there is no cyclical unemployment. In other words, the natural rate is frictional plus structural.",
      {ex:"An invented country:\nFrictional unemployment ≈ 2% of the labor force.\nStructural unemployment ≈ 3%.\nNatural rate ≈ 2% + 3% = 5%.\n\nIn a recession, the actual rate is 8%.\nCyclical unemployment ≈ actual − natural = 8% − 5% = 3%.", label:"Worked example: the parts of unemployment", mono:true},
      {fig:'<svg viewBox="0 0 340 280"><text x="10" y="20">Unemployment (% of labor force, invented)</text><line class="d-ink" x1="40" y1="236" x2="320" y2="236" stroke-width="1.5"/><rect class="d-sage" x="70" y="196" width="80" height="40" stroke-width="1.5"/><rect class="d-gold" x="70" y="136" width="80" height="60" stroke-width="1.5"/><text x="110" y="128" text-anchor="middle">5%</text><rect class="d-sage" x="210" y="196" width="80" height="40" stroke-width="1.5"/><rect class="d-gold" x="210" y="136" width="80" height="60" stroke-width="1.5"/><rect class="d-rose" x="210" y="76" width="80" height="60" stroke-width="1.5"/><text x="250" y="68" text-anchor="middle">8%</text><text class="s" x="110" y="256" text-anchor="middle">Normal year</text><text class="s" x="250" y="256" text-anchor="middle">Recession</text><text class="s" x="110" y="221" text-anchor="middle">frictional 2</text><text class="s" x="110" y="171" text-anchor="middle">structural 3</text><text class="s" x="250" y="221" text-anchor="middle">frictional 2</text><text class="s" x="250" y="171" text-anchor="middle">structural 3</text><text class="s" x="250" y="111" text-anchor="middle">cyclical 3</text><text class="s" x="10" y="274">Natural rate = frictional + structural</text></svg>', alt:"Two stacked bars. A normal year: frictional 2% plus structural 3%, total 5%. A recession: frictional 2%, structural 3% and cyclical 3%, total 8%. A note says the natural rate equals frictional plus structural.", cap:"In a recession, cyclical unemployment is added on top of the natural rate."},
      "The word “natural” can mislead. The natural rate is not fixed like a law of nature. It depends on how quickly people find jobs, how well training matches the jobs on offer, the ages of workers, and rules about hiring, firing and benefits. It differs between countries and changes over time.",
      "It also cannot be measured directly. Economists estimate it with models, and different estimates for the same country can differ by a percentage point or more. So the figure for cyclical unemployment is always an estimate too."
    ]},
    {h:"Matching responses to causes", body:[
      "Because the causes differ, so do the responses that governments consider:",
      {table:[["Kind","Main cause","Responses often discussed"],["Frictional","Time to find a match","Job websites, employment services, better information"],["Structural","Skills or place do not match jobs","Training, help with moving, education"],["Cyclical","Too little total spending","Supporting spending in recessions (Unit 12)"]]},
      "Many of these responses are debated. **Unemployment benefits** are one example. They support people’s income and give them time to find a job that fits their skills. Some studies find that more generous or longer benefits make people search less, so unemployment lasts a little longer. Other studies find this effect is smaller in recessions, when few jobs exist, and that benefits help keep spending up. Different countries make different choices.",
      "**Training programs** for structural unemployment have a mixed record too. Some programs help people find new jobs; others have little effect. A review of more than 200 studies by David Card, Jochen Kluve and Andrea Weber (2018) found average effects close to zero in the first year, but larger effects two to three years later, especially for programs that build skills.",
      {key:"Frictional unemployment is about time to match, structural about a lasting mismatch, and cyclical about a lack of demand. The right response depends on the cause."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The goal should be zero unemployment.","Some frictional unemployment is normal and even healthy, because people move between jobs."],["All unemployment is caused by recessions.","Only the cyclical kind is. The other two kinds exist in good times too."],["The natural rate is a fixed number.","It changes over time and between countries, and it can only be estimated."],["More economic growth will bring every lost job back.","Growth brings back cyclical jobs. Structural job losses need new skills or moves."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["frictional-unemployment","structural-unemployment","cyclical-unemployment","natural-rate-of-unemployment"]}
    ]}
   ],
   try:[
    {id:"e2u15-l9-x1", after:3, type:"sort", q:"Which kind of unemployment does each case show?", buckets:["Frictional","Structural","Cyclical"], items:[
      {t:"A builder loses work when a recession stops new construction projects", b:2, why:"The job loss comes from a fall in total spending; it should return when the economy recovers."},
      {t:"A bank clerk loses her job after most customers switch to online banking", b:1, why:"A lasting change in how the service is provided removed the job: structural."},
      {t:"A chef leaves one restaurant and spends three weeks choosing between offers", b:0, why:"Time spent finding a good match while jobs are available is frictional."},
      {t:"Textile workers lose jobs when the industry moves to another country", b:1, why:"A lasting change in trade means the jobs will not return: structural."},
      {t:"A new graduate spends two months applying for engineering jobs", b:0, why:"Looking for a first job while jobs exist is frictional."},
      {t:"Car factory workers are laid off as sales fall in a recession, with plans to rehire", b:2, why:"Falling demand in a downturn causes cyclical unemployment."}
    ]},
    {id:"e2u15-l9-x2", after:3, type:"mcq", q:"Dmitri’s coal mine has closed for good. Jobs exist in his country, but in other regions and needing different skills. Which response matches his kind of unemployment best?", options:[
      {t:"Training in new skills and help with moving", ok:true, why:"Right. Structural unemployment is a mismatch of skills or place, so training and help with moving address the cause."},
      {t:"Lower interest rates to raise total spending", why:"That targets cyclical unemployment. More spending will not reopen a mine that closed for good."},
      {t:"Doing nothing, because his unemployment is frictional and short", why:"His job is gone for good and he lacks the skills for available jobs, so it is structural, and it may last a long time."},
      {t:"Waiting for the next economic boom", why:"A boom brings back cyclical jobs, not jobs lost to a lasting change."}
    ]},
    {id:"e2u15-l9-x3", after:4, type:"number", q:"In an invented country, economists estimate the natural rate of unemployment at 4.5%. During a recession the actual rate is 7.0%. About how much of the unemployment rate is cyclical, in percentage points?", answer:2.5, tol:0.01, unit:"percentage points", why:"Cyclical ≈ actual − natural = 7.0 − 4.5 = **2.5 percentage points**.", wrongs:[
      {v:11.5, tol:0.01, why:"You added the two rates. Cyclical unemployment is the part above the natural rate, so subtract."},
      {v:4.5, tol:0.01, why:"4.5 is the natural rate itself: frictional plus structural."},
      {v:-2.5, tol:0.01, why:"The actual rate is above the natural rate, so cyclical unemployment is positive."}
    ]},
    {id:"e2u15-l9-x4", after:4, type:"mcq", q:"Why do economists say the natural rate of unemployment is not really “natural”?", options:[
      {t:"Because it changes with job-search speed, skills, ages of workers and labor market rules", ok:true, why:"Correct. It is the rate without cyclical unemployment, but it depends on many things and changes over time."},
      {t:"Because it is always zero", why:"It includes the frictional and structural kinds. Both exist even in good times, so it is above zero."},
      {t:"Because governments choose it by law", why:"No law sets it. It is estimated from data and models."},
      {t:"Because it only includes cyclical unemployment", why:"It is the opposite: the natural rate leaves out cyclical unemployment."}
    ]},
    {id:"e2u15-l9-x5", after:5, type:"match", q:"Match each kind of unemployment with the response most often discussed for it.", pairs:[
      ["Frictional","Better job websites and employment services","These help workers and employers find each other faster."],
      ["Structural","Training linked to jobs employers need","New skills address a lasting mismatch."],
      ["Cyclical","Supporting total spending during a recession","More demand brings back jobs lost in the downturn."]
    ]},
    {id:"e2u15-l9-x6", after:5, type:"explain", q:"Two people lose their jobs in the same month: one at a hotel during a recession, one at a factory replaced by robots. Explain why their unemployment is of different kinds, and why that matters for policy.", size:"3–5 sentences", model:"The hotel worker is cyclically unemployed. The job was lost because total spending fell in the recession. It is likely to come back when tourism recovers. The factory worker is structurally unemployed. Robots have replaced the job for good, so a recovery will not bring it back. This matters because the cures differ. Supporting total spending can help the hotel worker. The factory worker needs new skills or a job in another industry, so training or help with moving fits better.", points:["Identifies the hotel job loss as cyclical", "Identifies the robot job loss as structural", "Explains that only cyclical jobs return with recovery", "Matches each with a different policy response"]}
   ],
   apply:{
    intro:"Look for the kinds of unemployment in a place you know or read about. Do not ask anyone about their own job situation unless they offer to talk.",
    tasks:[
     {t:"Read job news through the three kinds", how:[
       "Find three recent news stories about job losses or hiring problems in any country.",
       "For each, decide which kind of unemployment it mainly describes, and give your reason.",
       "Note whether the story suggests any response, and whether it fits the kind of unemployment."
     ], write:"Story and date… kind of unemployment… why… response suggested… does it fit…"},
     {t:"One region’s change", how:[
       "Choose a town or region that lost a major industry (a mine, a port, a textile area), from news or history.",
       "Note what happened to jobs and people afterwards, and which responses were tried."
     ], write:"Place and industry… what happened… responses tried… what seemed to help…"}
    ],
    proof:"Three news stories, each labeled with a kind of unemployment and a reason. Notes on one region that lost an industry."
   },
   read:[
    {book:"osecon", where:"Chapter 21, Section 21.3 “What Causes Changes in Unemployment over the Short Run” and Section 21.4 “What Causes Changes in Unemployment over the Long Run”", note:"Cyclical unemployment in the first; frictional and structural unemployment and the natural rate in the second."}
   ]
  },
  /* ===================== LESSON 10 · Inflation ===================== */
  {id:"e2u15-l10", title:"Inflation: how it is measured, why it happens, who wins and loses", minutes:85,
   hook:{q:"In October 2022, yearly inflation in the euro area reached 10.6%. Which group of items added the most to that figure?", options:["Clothing and shoes","Energy, such as gas, electricity and fuel","Restaurants and hotels","Phones and computers"], answer:1, reveal:"**Energy.** Eurostat’s figures showed energy adding about 4.4 percentage points of the 10.6%, more than any other group. Food, alcohol and tobacco added about 2.7 points. Energy prices had jumped after Russia’s full-scale invasion of Ukraine in February 2022. A jump in the price of one key input can push up prices across the economy. This lesson explains how inflation is measured, what causes it, and who gains and loses."},
   goals:[
     "Explain inflation, and calculate it from a consumer price index",
     "Explain how a CPI basket and its weights work, and why households can face different inflation rates",
     "Explain three causes of inflation: demand-pull, cost-push and expectations",
     "Explain who tends to lose and who can gain from unexpected inflation, and the dangers of deflation and hyperinflation"
   ],
   learn:[
    {h:"What inflation is", body:[
      {lead:"When one thing gets more expensive, that is a price change. When most things get more expensive, that is inflation."},
      "[[inflation|Inflation]] is a general rise in prices across an economy over time. The price of tomatoes can rise after a bad harvest while the price of phones falls. Inflation is about the overall level of prices, measured across many goods and services.",
      "When prices rise, each unit of money buys less. Economists say its **purchasing power** falls. If prices rise 5% in a year, 100 euros at the end of the year buys what about 95 euros bought at the start.",
      "The opposite, a general fall in prices, is [[deflation|deflation]]. A slower rise, for example from 6% to 3% a year, is called **disinflation**: prices are still rising, just more slowly."
    ]},
    {h:"Measuring inflation with a basket", body:[
      "Statistics offices measure inflation for households with a [[consumer-price-index|consumer price index]] (CPI). They follow the prices of a **basket**. This is a long list of goods and services that typical households buy. Examples are rice, bread, rent, bus fares, school fees, phone plans and haircuts. Each month, staff and computer systems collect thousands of prices from shops, websites and service providers.",
      "Not every item counts equally. Each item has a **weight**: its share of household spending, taken from household spending surveys. If households spend far more on rent than on salt, a rise in rents moves the CPI much more.",
      {fig:'<svg viewBox="0 0 340 300"><text x="10" y="22">An invented CPI basket (weights)</text><rect class="d-sage" x="10" y="36" width="96" height="30" stroke-width="1.5"/><text class="s" x="116" y="56">Food 30%</text><rect class="d-lup" x="10" y="74" width="80" height="30" stroke-width="1.5"/><text class="s" x="100" y="94">Housing 25%</text><rect class="d-gold" x="10" y="112" width="48" height="30" stroke-width="1.5"/><text class="s" x="68" y="132">Transport 15%</text><rect class="d-rose" x="10" y="150" width="32" height="30" stroke-width="1.5"/><text class="s" x="52" y="170">Energy 10%</text><rect class="d-soft" x="10" y="188" width="64" height="30" stroke-width="1.5"/><text class="s" x="84" y="208">Other goods and services 20%</text><text class="s" x="10" y="246">Weights come from what households spend.</text><text class="s" x="10" y="264">A big price rise for an item with a large</text><text class="s" x="10" y="282">weight moves the index most.</text></svg>', alt:"A bar chart of an invented CPI basket. Food 30%, housing 25%, transport 15%, energy 10%, other goods and services 20%. A note says weights come from what households spend, and a big price rise for an item with a large weight moves the index most.", cap:"The CPI weights each item by its share of household spending."},
      "The cost of the basket in the base year is set to 100. If the same basket costs 6.5% more now, the index is 106.5. The inflation rate is the percentage change in the index, usually over 12 months.",
      {ex:"Inflation rate = (index now − index a year ago) ÷ index a year ago × 100.\n\nBasket cost: 2,000 pesos in the base year (index 100).\nSame basket a year later: 2,130 pesos (index 106.5).\nInflation = (106.5 − 100) ÷ 100 × 100 = 6.5%.", label:"Worked example: inflation from a price index", mono:true},
      {h:"Your turn 1"},
      "An invented country’s CPI was 118.0 a year ago and is 124.5 now. What is the inflation rate, to one decimal place? Write the answer in your notes. It is at the start of the next part."
    ]},
    {h:"Weights, and why your inflation may differ", body:[
      "**Answer to Your turn 1.** (124.5 − 118.0) ÷ 118.0 × 100 = 6.5 ÷ 118 × 100 ≈ **5.5%**. Note that you divide by 118, not 100, because the index is no longer at its base value.",
      "Because of weights, overall inflation is a weighted average of the price changes of the items:",
      {ex:"Food (weight 30%) rises 10%: 0.30 × 10 = 3.0.\nEnergy (weight 10%) rises 20%: 0.10 × 20 = 2.0.\nEverything else (weight 60%) rises 2%: 0.60 × 2 = 1.2.\nOverall inflation ≈ 3.0 + 2.0 + 1.2 = 6.2%.", label:"Worked example: a weighted average (invented)", mono:true},
      "The CPI reflects an average household. Poorer households usually spend a larger share of their budget on food and energy. So when food and energy prices jump, their own inflation rate can be much higher than the headline figure. Older people, renters and car owners may also face different rates.",
      "Many central banks also watch [[core-inflation|core inflation]], which leaves out food and energy because their prices jump up and down a lot. Core inflation shows the slower, underlying trend. But food and energy are real costs for households, so the headline rate matters too."
    ]},
    {h:"Cause 1: too much spending (demand-pull)", body:[
      "[[demand-pull-inflation|Demand-pull inflation]] happens when total spending in the economy grows faster than firms can raise production. Think of an auction: when more buyers bid for the same items, prices rise.",
      "This often happens late in a strong expansion. Jobs are plentiful, people spend more, and firms are already producing close to their limit. Firms cannot quickly hire more workers or build more factories, so many raise prices instead. Very fast growth in the amount of money and credit can feed this kind of inflation, because it lets people spend more. Unit 12 explains money, banks and how central banks try to control this."
    ]},
    {h:"Cause 2: rising costs (cost-push)", body:[
      "[[cost-push-inflation|Cost-push inflation]] happens when firms’ costs rise and they pass the higher costs on to customers. Common sources are energy, food, imported materials and, sometimes, wages that rise faster than productivity.",
      "The oil price shocks of the 1970s are the classic case. According to the OpenStax textbook, Japan had inflation of 23% in 1974, and the United Kingdom nearly 25% in 1975. In 2022, energy prices rose sharply in many countries, and that was the largest single part of euro area inflation that October, as the hook showed.",
      "Cost-push inflation is especially hard for policymakers. Higher costs push prices up and production down at the same time. Lesson 11 shows why this creates a hard choice."
    ]},
    {h:"Cause 3: expectations", body:[
      "[[inflation-expectations|Inflation expectations]] are what people and firms believe inflation will be in the future. They matter because they change behavior today. If workers expect prices to rise 8% next year, they ask for pay rises of 8%. If firms expect their costs to rise, they raise prices early. Expected inflation can then become real inflation.",
      "This can lead to a [[wage-price-spiral|wage-price spiral]]: prices rise, so workers ask for higher wages, so firms raise prices again to cover the wages, and so on. For this reason, central banks pay close attention to expectations and try to convince people that inflation will stay low (Unit 12).",
      {key:"Inflation can start from too much spending, from rising costs, or from expectations, and often from a mix of all three."}
    ]},
    {h:"Who wins and who loses", body:[
      "Inflation that people expect and plan for does less harm. **Unexpected** inflation moves purchasing power from some people to others:",
      {table:[["Tends to lose","Can gain"],["Savers with cash or fixed-interest savings","Borrowers with fixed-interest loans: they repay money that buys less"],["People on fixed incomes, such as some pensions that are not adjusted","Firms and workers whose prices or pay rise faster than average"],["Workers whose pay rises more slowly than prices","Governments with large debts in their own currency"]]},
      "Inflation also has costs for everyone. Firms spend time and money changing prices. People find it harder to compare prices and to plan. High and changing inflation makes long-term contracts and saving risky.",
      "Deflation has dangers too. If people expect prices to fall, they may delay buying, which lowers spending (Lesson 1). Debts become heavier, because the money owed is worth more. At the other extreme is [[hyperinflation|hyperinflation]], when prices rise extremely fast, often defined as more than 50% a month. Germany in 1923 and Zimbabwe in 2008 are well-known cases. Money then stops doing its job, and people switch to other currencies or to barter.",
      {warn:"Most central banks aim for low and stable inflation, not zero. Many aim for about 2% a year; some, often in middle-income countries, aim a little higher. Unit 12 explains why."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Inflation means one product got more expensive.","It is a general rise across many prices, measured with a basket."],["Falling inflation means prices are falling.","Falling inflation (disinflation) means prices rise more slowly. Falling prices is deflation."],["The CPI shows the inflation every household faces.","It is an average; households that spend more on food or energy can face higher rates."],["Inflation hurts everyone equally.","When inflation is a surprise, savers and people on fixed incomes lose. Borrowers with fixed-rate loans can gain."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["inflation","consumer-price-index","core-inflation","demand-pull-inflation","cost-push-inflation","inflation-expectations","wage-price-spiral","deflation","hyperinflation"]}
    ]}
   ],
   try:[
    {id:"e2u15-l10-x1", after:1, type:"number", q:"An invented country’s CPI rises from 216.0 to 230.4 in a year. What is the inflation rate, in percent, to one decimal place?", answer:6.7, tol:0.05, unit:"%", why:"(230.4 − 216.0) ÷ 216.0 × 100 = 14.4 ÷ 216 × 100 ≈ **6.7%**.", wrongs:[
      {v:14.4, tol:0.05, why:"14.4 is the rise in index points. Divide it by the starting index, 216, and multiply by 100."},
      {v:130.4, tol:0.05, why:"You subtracted 100 from the new index. That shows the rise since the base year, not over the last year."},
      {v:6.25, tol:0.02, why:"You divided by the new index (230.4). Percentage changes divide by the old value."}
    ]},
    {id:"e2u15-l10-x2", after:2, type:"number", q:"An invented basket: food (weight 25%) rises 12%, energy (weight 15%) rises 30%, and everything else (weight 60%) rises 3%. What is overall inflation, in percent?", answer:9.3, tol:0.05, unit:"%", why:"0.25 × 12 = 3.0; 0.15 × 30 = 4.5; 0.60 × 3 = 1.8. Total = 3.0 + 4.5 + 1.8 = **9.3%**.", wrongs:[
      {v:15, tol:0.05, why:"15 is the simple average of 12, 30 and 3. The CPI weights each price change by its share of spending."},
      {v:45, tol:0.05, why:"You added the three price changes. Multiply each by its weight first."},
      {v:7.5, tol:0.05, why:"You left out one group. Add all three weighted changes: 3.0 + 4.5 + 1.8."}
    ]},
    {id:"e2u15-l10-x3", after:2, type:"mcq", q:"Food and energy prices jump, while other prices rise slowly. Which household is likely to face the highest inflation?", options:[
      {t:"A low-income household that spends half its budget on food and energy", ok:true, why:"Right. The bigger the share of spending on the items that rose most, the higher a household’s own inflation."},
      {t:"A high-income household that spends a small share on food and energy each month", why:"A small share on the fast-rising items means a lower personal inflation rate."},
      {t:"All households face exactly the CPI rate", why:"The CPI is an average. Households with different spending face different rates."},
      {t:"A household that buys mostly services, such as haircuts and lessons", why:"If services rose slowly, this household’s inflation is lower than average."}
    ]},
    {id:"e2u15-l10-x4", after:5, type:"sort", q:"Which cause of inflation does each situation show best?", buckets:["Demand-pull","Cost-push","Expectations"], items:[
      {t:"A long boom leaves firms unable to keep up with orders, so they raise prices", b:0, why:"Spending is growing faster than production: demand-pull."},
      {t:"The world price of wheat doubles, and bakeries raise bread prices", b:1, why:"A key input became more expensive: cost-push."},
      {t:"Workers ask for 9% raises because they believe prices will rise 9% next year", b:2, why:"Beliefs about future inflation are changing behavior today."},
      {t:"A sharp fall in the currency makes imported fuel and parts more expensive", b:1, why:"Imports cost more, raising firms’ costs: cost-push."},
      {t:"Firms raise prices now because they expect their suppliers to raise prices soon", b:2, why:"Expected future costs are pushing up prices today."},
      {t:"Spending by the government and households jumps, but factories are already working at their limit", b:0, why:"More spending than the economy can supply: demand-pull."}
    ]},
    {id:"e2u15-l10-x5", after:6, type:"mcq", q:"Ana borrowed money at a fixed interest rate of 4% a year. Then inflation rises unexpectedly to 9%. Who is likely to gain from this, compared with what they expected?", options:[
      {t:"Ana, the borrower, because the money she repays buys less than expected", ok:true, why:"Right. With a fixed rate, unexpected inflation reduces the real value of what she repays. The lender loses."},
      {t:"The lender, because it receives 4% interest", why:"The 4% buys less than expected when prices rise 9%, so the lender loses purchasing power."},
      {t:"Neither of them, because inflation affects borrowers and lenders the same", why:"When inflation is a surprise, lenders lose and borrowers with fixed-rate loans gain."},
      {t:"Both gain, because everything is more valuable", why:"Prices rising does not make things more valuable in real terms; it makes money worth less."}
    ]},
    {id:"e2u15-l10-x6", after:6, type:"spot", q:"A short report on an invented economy. Tap each claim that **gets it wrong**.", ask:"gets it wrong", parts:[
      {t:"Inflation fell from 7% to 4% this year,", flag:false, why:"A plain description of two inflation rates."},
      " ",
      {t:"so prices in the shops are now lower than last year.", flag:true, why:"Wrong. 4% inflation means prices are still rising, just more slowly. Lower prices would be deflation."},
      " ",
      {t:"The CPI is a weighted average of many prices,", flag:false, why:"Correct: each item is weighted by its share of household spending."},
      " ",
      {t:"so every household faces exactly the same inflation rate.", flag:true, why:"Wrong. Households with different spending patterns face different rates."},
      " ",
      {t:"Pensioners on fixed incomes lose when inflation rises unexpectedly.", flag:false, why:"Correct: a fixed income buys less when prices rise."}
    ]},
    {id:"e2u15-l10-x7", after:6, type:"explain", q:"Explain how inflation expectations can turn into real inflation, and why central banks care about them.", size:"3–5 sentences", model:"Inflation expectations are what workers and firms believe inflation will be in the future. If workers expect prices to rise fast, they ask for bigger pay rises. If firms expect higher costs, they raise prices early. These actions push up costs and prices, so the expected inflation becomes real, and it can turn into a wage-price spiral. Central banks care because if people believe inflation will stay low, they set wages and prices in a way that helps keep it low.", points:["Defines inflation expectations", "Gives an example of how expectations change wages or prices", "Mentions the wage-price spiral or self-fulfilling inflation", "Explains why central banks want expectations to stay low"]}
   ],
   apply:{
    intro:"Read real inflation figures. Never share your own spending or income with anyone.",
    tasks:[
     {t:"Read your country’s latest CPI release", how:[
       "Find the latest consumer price index release from a national statistics office. It can be for any country.",
       "Write down the headline inflation rate, the period, the base year of the index, and the item groups that rose most.",
       "If the release gives a core inflation rate, note it too."
     ], write:"Country and month… headline rate… base year… groups that rose most… core rate…"},
     {t:"Your own basket", how:[
       "Choose five things a household you know buys often. You do not need real amounts.",
       "Give each one a rough weight (its share of what is spent on the five, adding to 100%).",
       "Find or estimate how much each price has changed over a year, and work out a weighted average. Compare it with the official rate."
     ], write:"Items… weights… price changes… my weighted average… official rate… why they differ…"}
    ],
    proof:"Notes on one real CPI release with base year and main item groups. A five-item basket with weights and a weighted inflation estimate."
   },
   read:[
    {book:"osecon", where:"Chapter 22, Section 22.1 “Tracking Inflation” and Section 22.2 “How to Measure Changes in the Cost of Living”", note:"Baskets, index numbers and the problems of measuring the cost of living."},
    {book:"osecon", where:"Chapter 22, Section 22.3 “How the U.S. and Other Countries Experience Inflation” and Section 22.4 “The Confusion Over Inflation”", note:"Inflation history in several countries, and who wins and loses."}
   ]
  },
  /* ===================== LESSON 11 · AD/AS and the Phillips curve ===================== */
  {id:"e2u15-l11", title:"The whole picture: aggregate demand, aggregate supply and the Phillips curve", minutes:85,
   hook:{q:"In the 1970s, many countries had high inflation and high unemployment at the same time. Many economists had thought this was unlikely. What name was given to this mix?", options:["Stagflation","Deflation","Hyperinflation","Disinflation"], answer:0, reveal:"**Stagflation**: a stagnant (slow or shrinking) economy together with inflation. Before the 1970s, many economists believed that lower unemployment came with higher inflation, and the reverse. The 1970s did not fit that simple picture. This lesson builds a simple model of the whole economy that explains both patterns, and outlines the debate it started."},
   goals:[
     "Describe aggregate demand and aggregate supply in words, and what their meeting point shows",
     "Predict what demand shocks and supply shocks do to output, prices and unemployment",
     "Explain in outline how exports, imports and exchange rates affect a country’s economy",
     "Explain the Phillips curve, the role of expectations, and why economists still debate it"
   ],
   learn:[
    {h:"Demand and supply for a whole economy", body:[
      {lead:"In Unit 10 you used demand and supply for one market. Now use the same idea for everything an economy produces."},
      "[[aggregate-demand|Aggregate demand]] (AD) is the total spending on a country’s goods and services at each overall price level. It is the expenditure approach from Lesson 2: consumption + investment + government purchases + net exports.",
      "[[aggregate-supply|Aggregate supply]] (AS) is the total amount of goods and services that firms are willing to produce at each overall price level. In the short run, when prices rise faster than firms’ costs, firms produce more. In the long run, how much an economy can produce depends on its workers, capital, skills and technology (Lessons 5 and 6).",
      "Where the two meet, the model gives the economy’s real GDP and its price level. When output is at the level that keeps unemployment at its natural rate (Lesson 9), economists call it [[potential-output|potential output]].",
      {fig:'<svg viewBox="0 0 340 300"><line class="d-ink" x1="40" y1="250" x2="320" y2="250" stroke-width="1.5"/><line class="d-ink" x1="40" y1="250" x2="40" y2="20" stroke-width="1.5"/><text class="s" x="46" y="30">price level</text><text class="s" x="230" y="272">real GDP</text><path class="d-ink" d="M70 60 L290 220" stroke-width="3"/><text x="294" y="226">AD</text><path class="d-ink" d="M70 220 L290 60" stroke-width="3"/><text x="294" y="64">AS</text><circle class="d-inkf" cx="180" cy="140" r="5"/><path class="d-soft" d="M40 140 H180 V250" fill="none" stroke-width="1.5" stroke-dasharray="5 4"/><text x="174" y="124">E</text><text class="s" x="40" y="292">E: meeting point. AD slopes down; AS up.</text></svg>', alt:"A diagram with the price level on the vertical axis and real GDP on the horizontal axis. The AD line slopes down; the AS line slopes up. They cross at point E, the meeting point. Dashed lines from E to the axes show the economy’s price level and real GDP.", cap:"Aggregate demand and aggregate supply. Their meeting point gives the economy’s output and price level."},
      "In words: the AD line slopes down because, at a lower price level, the same money buys more, so people buy more. The AS line slopes up because, in the short run, higher prices make producing more worthwhile. You do not need the diagram to use the model; the tables below say the same in words."
    ]},
    {h:"Demand shocks", body:[
      "A **demand shock** shifts aggregate demand: total spending rises or falls at every price level.",
      {table:[["Shock","Output and jobs","Prices"],["Spending rises (confidence, exports or government spending rise)","Output rises; unemployment falls","Inflation rises (demand-pull)"],["Spending falls (fear, falling exports, tighter credit)","Output falls; unemployment rises (cyclical)","Inflation falls"]]},
      "With demand shocks, output and prices move **in the same direction**. Unemployment moves the other way. So in a boom, unemployment is low and inflation tends to rise. In a recession caused by falling demand, unemployment is high and inflation tends to fall. This pattern is the basis of the Phillips curve, later in this lesson.",
      {ex:"Households in an invented country become worried about their jobs and cut spending.\nAggregate demand falls.\nFirms sell less, so they produce less and cut jobs: real GDP falls and cyclical unemployment rises.\nWith weak sales, firms raise prices less: inflation falls.", label:"Worked example: a fall in demand"}
    ]},
    {h:"Supply shocks", body:[
      "A **supply shock** shifts aggregate supply: firms can produce less (or more) at every price level.",
      {table:[["Shock","Output and jobs","Prices"],["Costs jump (oil, a drought, a pandemic)","Output falls; unemployment rises","Inflation rises (cost-push)"],["Costs fall or productivity rises (cheaper energy, new technology)","Output rises","Inflation falls"]]},
      "With supply shocks, output and prices move in **opposite directions**. A bad supply shock gives the worst of both: falling output and rising prices. This is [[stagflation]], the pattern of the 1970s oil shocks.",
      "Stagflation creates a hard choice. Raising spending would help jobs but push prices up further. Cutting spending would slow inflation but cost more jobs. Unit 12 shows how central banks and governments make this choice.",
      {key:"Demand shocks move output and prices in the same direction. Supply shocks move them in opposite directions."},
      {h:"Your turn 1"},
      "For each event, write in your notes whether it is a demand shock or a supply shock, and what happens to output and to prices. (1) A big trading partner falls into recession and buys fewer of the country’s exports. (2) A new technology lets factories produce much more with the same workers. (3) A war cuts gas supplies, and energy prices double. The answers are at the start of the next part."
    ]},
    {h:"The open economy in outline", body:[
      "**Answers to Your turn 1.** (1) Demand shock: AD falls, so output falls and inflation falls. (2) Good supply shock: output rises and prices fall (or rise more slowly). (3) Bad supply shock: output falls and prices rise, that is, stagflation.",
      "Every country trades with others, so events abroad affect demand at home. Exports are part of aggregate demand. When trading partners grow, they buy more, and AD rises. When they fall into recession, AD falls. Imports work the other way: spending on imports supports jobs abroad.",
      "The [[exchange-rate|exchange rate]], the price of one currency in another, matters too. Suppose a country’s currency falls in value (a [[currency-depreciation|depreciation]]):",
      {list:[
        "Its exports become cheaper for foreign buyers, so exports tend to rise. This raises aggregate demand.",
        "Its imports become more expensive at home. Imported fuel, food and parts cost more, which pushes up prices: a cost-push effect."
      ]},
      "So a weaker currency can support jobs and raise inflation at the same time. A stronger currency does the opposite. International Studies, Unit 14 explains trade balances and exchange rates in detail ({{exchange-rates}})."
    ]},
    {h:"The Phillips curve", body:[
      "In 1958 the New Zealand-born economist A. W. Phillips published a study of the United Kingdom from 1861 to 1957. He found that when unemployment was low, money wages tended to rise fast, and when unemployment was high, wages rose slowly. Other economists soon drew the same kind of link between unemployment and price inflation. This became known as the [[phillips-curve|Phillips curve]].",
      {fig:'<svg viewBox="0 0 340 280"><line class="d-ink" x1="44" y1="230" x2="320" y2="230" stroke-width="1.5"/><line class="d-ink" x1="44" y1="230" x2="44" y2="20" stroke-width="1.5"/><text class="s" x="50" y="30">inflation</text><text class="s" x="210" y="252">unemployment</text><path class="d-ink" d="M70 40 C100 150 170 200 300 214" fill="none" stroke-width="3"/><circle class="d-inkf" cx="100" cy="112" r="5"/><text x="110" y="104">A</text><text class="s" x="130" y="64">A: low unemployment,</text><text class="s" x="130" y="80">high inflation</text><circle class="d-inkf" cx="245" cy="205" r="5"/><text x="241" y="192">B</text><text class="s" x="190" y="150">B: high unemployment,</text><text class="s" x="190" y="166">low inflation</text><text class="s" x="44" y="272">The simple Phillips curve (short run)</text></svg>', alt:"A curve that slopes down from top left to bottom right, with inflation on the vertical axis and unemployment on the horizontal axis. Point A, high on the curve, shows low unemployment with high inflation. Point B, low on the curve, shows high unemployment with low inflation.", cap:"The simple Phillips curve: a short-run trade-off between unemployment and inflation."},
      "The curve fits the demand shocks you saw earlier. When demand is strong, unemployment is low and inflation rises (point A). When demand is weak, unemployment is high and inflation falls (point B).",
      "In 1960, the economists Paul Samuelson and Robert Solow described the curve for the United States. Some people began to treat it as a **menu**. A government could choose a bit more inflation to get a bit less unemployment."
    ]},
    {h:"The debate: expectations and after", body:[
      "In the late 1960s, Edmund Phelps (1967) and Milton Friedman (1968) argued, separately, that the menu would not last. If a government kept unemployment below its natural rate, inflation would rise, and people would come to **expect** it (Lesson 10). Workers would ask for higher wages and firms would raise prices sooner. The same unemployment would then come with ever higher inflation. In the long run, they argued, there is no lasting trade-off: unemployment returns to its natural rate, at whatever inflation people expect.",
      "The 1970s seemed to support them. In the United States, for example, average inflation rose from under 2.5% a year in the 1960s to about 7% in the 1970s. Average unemployment did not fall. It rose from just under 5% to just over 6% (US Bureau of Labor Statistics data). Supply shocks from oil added to the stagflation. Economists then added expectations to the Phillips curve. The unemployment rate at which inflation stays steady is often called the **NAIRU** (the non-accelerating inflation rate of unemployment), a close relative of the natural rate.",
      "The debate continues today. In the 2010s, unemployment fell to low levels in several high-income countries while inflation stayed low. Some economists argued the curve had become very flat. Then, in 2021–23, inflation rose fast as economies reopened after the pandemic and energy prices jumped. Economists still disagree about how much of that came from strong demand, how much from supply shocks, and what it says about the Phillips curve. Many see a short-run trade-off that depends on expectations and on the kind of shock.",
      {warn:"A model is a simple map. AD/AS and the Phillips curve help you think about the whole economy. But real economies are hit by many shocks at once, and economists disagree about how big each one is."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Aggregate demand is the same as demand in one market.","It is total spending on all of a country’s output, at each overall price level."],["High inflation always comes with low unemployment.","That holds for demand shocks. Bad supply shocks bring high inflation and high unemployment: stagflation."],["The Phillips curve is a menu governments can choose from for ever.","Phelps and Friedman argued that expectations remove any lasting trade-off."],["A weaker currency is simply good or bad.","It helps exporters and jobs, but it raises the prices of imports."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["aggregate-demand","aggregate-supply","potential-output","stagflation","exchange-rate","currency-depreciation","phillips-curve"]}
    ]}
   ],
   try:[
    {id:"e2u15-l11-x1", after:0, type:"sort", q:"Does each event mainly shift **aggregate demand** or **aggregate supply**?", buckets:["Aggregate demand","Aggregate supply"], items:[
      {t:"Households become confident and spend more", b:0, why:"More consumption is more total spending: AD."},
      {t:"The price of imported oil jumps", b:1, why:"Higher input costs change how much firms can produce at each price level: AS."},
      {t:"The government builds many new schools", b:0, why:"Government purchases are part of total spending: AD."},
      {t:"A new technology raises productivity across factories", b:1, why:"Firms can produce more with the same inputs: AS."},
      {t:"A trading partner’s recession cuts its imports from us", b:0, why:"Our exports, part of total spending, fall: AD."},
      {t:"A drought destroys a large part of the harvest", b:1, why:"Less can be produced: AS."}
    ]},
    {id:"e2u15-l11-x2", after:1, type:"mcq", q:"Firms in an invented country become pessimistic and cancel many investment plans. According to the AD/AS model, what is most likely?", options:[
      {t:"Output falls, unemployment rises and inflation falls", ok:true, why:"Right. Lower investment cuts aggregate demand. With a demand shock, output and prices move in the same direction, both down."},
      {t:"Output falls and inflation rises", why:"That is the pattern of a bad supply shock, not a fall in demand."},
      {t:"Output rises and inflation falls", why:"Lower spending reduces output; it doesn’t raise it."},
      {t:"Nothing changes, because investment is not part of GDP", why:"Investment is one of the four parts of spending in GDP."}
    ]},
    {id:"e2u15-l11-x3", after:2, type:"mcq", q:"Which event is most likely to cause **stagflation**?", options:[
      {t:"A sharp, lasting rise in world energy prices", ok:true, why:"Correct. A bad supply shock raises costs, so output falls while prices rise."},
      {t:"A big rise in household spending", why:"A demand rise raises output and prices together; unemployment falls, so it is not stagflation."},
      {t:"A new technology that lowers production costs", why:"That is a good supply shock: output rises and prices fall or rise more slowly."},
      {t:"A fall in exports to trading partners", why:"Falling demand lowers output and inflation together."}
    ]},
    {id:"e2u15-l11-x4", after:3, type:"mcq", q:"An invented country’s currency loses 20% of its value against other currencies. Which pair of effects is most likely?", options:[
      {t:"Exports rise and imported goods become more expensive", ok:true, why:"Right. A weaker currency makes exports cheaper abroad and imports dearer at home, which supports demand but raises prices."},
      {t:"Exports fall and imported goods become cheaper", why:"That is what a stronger currency tends to do."},
      {t:"Nothing changes, because exchange rates only affect tourists", why:"Exchange rates affect the prices of all traded goods and services."},
      {t:"Exports and imports both become cheaper", why:"A weaker currency moves them in opposite directions. Exports get cheaper abroad, and imports get dearer at home."}
    ]},
    {id:"e2u15-l11-x5", after:5, type:"match", q:"Match each economist with the idea from this lesson.", pairs:[
      ["A. W. Phillips (1958)","Low unemployment went with fast wage growth in UK data from 1861 to 1957","His study gave the curve its name."],
      ["Samuelson and Solow (1960)","The curve described as a set of policy choices for the United States","Some treated it as a menu of inflation and unemployment."],
      ["Phelps (1967) and Friedman (1968)","No lasting trade-off, because expectations adjust","They argued unemployment returns to its natural rate in the long run."]
    ]},
    {id:"e2u15-l11-x6", after:5, type:"order", q:"Put these steps of the Phillips curve debate in time order.", items:[
      {t:"Phillips finds a link between low unemployment and fast wage growth in UK data", why:"His study was published in 1958."},
      {t:"Some economists treat the curve as a menu of policy choices", why:"Samuelson and Solow’s 1960 paper is often linked to this view."},
      {t:"Phelps and Friedman argue that expectations remove any lasting trade-off", why:"Their papers appeared in 1967 and 1968."},
      {t:"Stagflation: high inflation and high unemployment together in the 1970s", why:"Oil shocks and rising expectations broke the simple curve."},
      {t:"Debate about a “flat” curve after low inflation with low unemployment in the 2010s", why:"Then the 2021–23 inflation surge opened the debate again."}
    ]},
    {id:"e2u15-l11-x7", after:5, type:"explain", q:"Explain why demand shocks fit the simple Phillips curve but bad supply shocks do not.", size:"3–5 sentences", model:"A demand shock moves output and prices in the same direction. When spending rises, output rises, unemployment falls and inflation rises; when spending falls, the opposite happens. That gives the Phillips curve pattern: low unemployment with high inflation, or high unemployment with low inflation. A bad supply shock, such as a jump in oil prices, cuts output and raises prices at the same time. So unemployment and inflation rise together, which is stagflation and does not fit the simple curve.", points:["Says demand shocks move output and prices in the same direction", "Links this to the unemployment–inflation trade-off", "Says supply shocks move output and prices in opposite directions", "Names stagflation or gives the 1970s oil shocks as an example"]}
   ],
   apply:{
    intro:"Use the model to read real events. No special data skills are needed.",
    tasks:[
     {t:"Demand or supply?", how:[
       "Find a recent news story about a country where inflation or unemployment changed a lot.",
       "Decide whether the story describes mainly a demand shock or a supply shock, using the tables in this lesson.",
       "Check whether output and prices moved in the same direction (demand) or in opposite directions (supply)."
     ], write:"Story and date… what happened to output… to prices… demand or supply shock… why…"},
     {t:"An exchange rate in the news", how:[
       "Find a news report about a currency that rose or fell sharply.",
       "List who the report says gains (for example exporters) and who loses (for example people buying imported goods)."
     ], write:"Currency and date… rose or fell… who gains… who loses…"}
    ],
    proof:"One news event classified as a demand or supply shock, with what happened to output and prices. Notes on one currency movement, its winners and its losers."
   },
   read:[
    {book:"osecon", where:"Chapter 24 “The Aggregate Demand/Aggregate Supply Model”, sections 24.1 to 24.5", note:"The model with diagrams; read Section 24.5 for growth, unemployment and inflation in one picture."},
    {book:"osecon", where:"Chapter 25, Section 25.3 “The Phillips Curve”", note:"The curve, its history and the 1970s."}
   ]
  },
  /* ===================== LESSON 12 · Reading economic news and data ===================== */
  {id:"e2u15-l12", title:"Reading economic news and data releases critically", minutes:80,
   hook:{q:"On October 31, 2022, Eurostat’s first (“flash”) estimate put euro area inflation for October at 10.7%. On November 17, its final figure was 10.6%. What most likely happened?", options:["A mistake that Eurostat had to hide","The estimate was revised as more price data arrived","The two figures were for different countries","Inflation fell during November"], answer:1, reveal:"**The estimate was revised.** A flash estimate comes out fast, before all the data are in. Later figures use more complete data, so they can change. This is normal and open: statistics offices publish when and why they revise. This lesson shows how to read economic numbers with care: revisions, seasonal adjustment, base years and the comparisons that news reports choose."},
   goals:[
     "Explain why economic data are first estimates that are later revised, and cite the release you use",
     "Explain seasonal adjustment and tell seasonally adjusted figures from unadjusted ones",
     "Tell three kinds of growth rate apart, and percent from percentage points",
     "Use a checklist to read an economic news story or data release critically"
   ],
   learn:[
    {h:"Where the numbers come from", body:[
      {lead:"Behind every headline about GDP, inflation or jobs is an official data release."},
      "Most of the numbers in this unit come from a [[national-statistics-office|national statistics office]]. Examples are Statistics South Africa, Mexico’s INEGI and Eurostat for the European Union. In India, a statistics ministry publishes them. In Japan, the Statistics Bureau and the Cabinet Office share the work. Central banks publish some data too.",
      "Good statistics offices publish a **release calendar**: the dates and times of upcoming releases, set in advance. This means no government can pick a good moment to release bad news. Many countries also have laws that protect the independence of their statistics office.",
      "A release is usually a short document with a headline number, a few tables and notes on methods. The notes say what the number measures, which period it covers and how it was adjusted. Reading those notes is the habit that makes a careful reader."
    ]},
    {h:"First estimates and revisions", body:[
      "Users want numbers quickly. But the full data take months to arrive: tax records, company surveys and trade figures come in slowly. So statistics offices publish **early estimates** first, and improve them later. A very early one is often called a [[flash-estimate|flash estimate]].",
      "A [[data-revision|data revision]] is a change to a figure that was already published. Revisions are a normal part of good statistics, not a sign of error. The US Bureau of Economic Analysis, for example, makes regular updates to recent quarters, annual updates, and occasional comprehensive updates that bring in new methods and data. Each published version is called a [[data-vintage|vintage]].",
      {fig:'<svg viewBox="0 0 340 262"><defs><marker id="e2u15-l12-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text x="10" y="22">One quarter’s GDP growth (invented)</text><path class="d-ink" d="M30 40 V254" stroke-width="2" marker-end="url(#e2u15-l12-ar)"/><circle class="d-inkf" cx="30" cy="60" r="5"/><text x="46" y="56">Flash estimate: −0.1%</text><text class="s" x="46" y="74">about a month after the quarter</text><circle class="d-inkf" cx="30" cy="114" r="5"/><text x="46" y="110">Second estimate: +0.1%</text><text class="s" x="46" y="128">more survey data</text><circle class="d-inkf" cx="30" cy="168" r="5"/><text x="46" y="164">Annual update: +0.2%</text><text class="s" x="46" y="182">tax records arrive</text><circle class="d-inkf" cx="30" cy="222" r="5"/><text x="46" y="218">Comprehensive update: +0.3%</text><text class="s" x="46" y="236">new methods, years later</text></svg>', alt:"A vertical timeline of one quarter’s GDP growth, with invented figures. Flash estimate, about a month after the quarter: minus 0.1%. Second estimate, with more survey data: plus 0.1%. Annual update, when tax records arrive: plus 0.2%. Comprehensive update, with new methods, years later: plus 0.3%.", cap:"An invented example: the same quarter’s growth across four vintages. A fall became a rise."},
      "Revisions matter. In the invented example, the first estimate showed a fall in GDP; later vintages showed growth. A “technical recession” in the first figures (Lesson 7) can disappear after revisions, or appear. That is one reason official dating bodies wait.",
      {tip:"When you quote an economic figure, give its source, the period it covers and the release date. If you compare figures, use the same vintage."}
    ]},
    {h:"Seasonal adjustment", body:[
      "Many economic series rise and fall with the seasons. Shops sell more before major holidays. Farm work peaks at harvest. Tourism rises in the holiday season. Unemployment often jumps when students finish school and start looking for jobs.",
      "These patterns repeat every year, so they tell us little about the direction of the economy. [[seasonal-adjustment|Seasonal adjustment]] is a statistical method that removes the usual seasonal pattern, so that one month or quarter can be compared with the one before. Statistics offices use standard software for this. One example is X-13ARIMA-SEATS from the US Census Bureau. Another is JDemetra+, which Eurostat recommends for official statistics in the European Union.",
      {ex:"Shop sales in an invented country (millions of rupees):\nNovember 400, December 520, January 360.\nUnadjusted, December looks like a boom and January a crash.\nWith seasonal adjustment, the usual holiday rise and January fall are removed.\nAdjusted: November 410, December 415, January 418.\nAfter adjustment, sales grew slowly and steadily.", label:"Worked example: what seasonal adjustment shows"},
      "There is a second way to avoid seasonal effects: compare with the **same period a year earlier**. That is why many reports give year-on-year changes. Both methods are fine, but don’t compare an adjusted figure with an unadjusted one."
    ]},
    {h:"Which comparison? Three growth rates", body:[
      "A single quarter of GDP can be described in three ways:",
      {table:[["Rate","Compares","Example"],["Quarter-on-quarter","This quarter with the previous quarter","+0.5%"],["Annualized","The quarter-on-quarter rate as if it continued for a year","about +2.0%"],["Year-on-year","This quarter with the same quarter a year earlier","+1.6%"]]},
      "An [[annualized-rate|annualized rate]] turns a quarterly change into a yearly pace. Growth of 0.5% a quarter for four quarters gives about 2.0% a year. The United States usually reports GDP growth this way; the euro area and many other places headline the quarter-on-quarter rate; Japan publishes both.",
      {ex:"Annualized rate = (1 + quarterly rate)⁴ − 1.\nQuarterly growth 0.5%: 1.005 × 1.005 × 1.005 × 1.005 = 1.0202.\nAnnualized ≈ 2.0%.\n\nQuarterly growth 1.2%: 1.012⁴ = 1.0489.\nAnnualized ≈ 4.9%.", label:"Worked example: annualizing", mono:true},
      "So “the economy grew 2%” in a US report and “the economy grew 0.5%” in a European report can describe the same pace. Always check which rate is meant.",
      "One more trap: **percent** and [[percentage-point|percentage points]]. If unemployment rises from 4% to 5%, it rose by **1 percentage point**, which is a **25%** increase in the rate. Both are true, but a headline can choose the one that sounds bigger."
    ]},
    {h:"Base years and rebasing", body:[
      "Lesson 3 showed that real GDP and price indexes use a [[base-year|base year]]. From time to time, statistics offices move to a newer base year and update what they cover. This is [[gdp-rebasing|rebasing]].",
      "Rebasing can change the measured size of an economy a lot, without any change in what is produced. When Nigeria rebased its GDP in 2014, moving the base year from 1990 to 2010, measured GDP for 2013 rose by about 89%, according to the UN Economic Commission for Africa. Much of the rise came from fast-growing services, such as telecommunications, banking and entertainment, that the old base had not captured well. International Studies, Unit 14 discusses this case.",
      "For price indexes, a new base year resets the index to 100 and usually updates the basket and its weights. When you compare index values, make sure they use the same base year."
    ]},
    {h:"A checklist for economic news", body:[
      "Use these questions for any economic number in the news:",
      {ol:[
        "**Source**: who published it, and when? Is it a first estimate or a revised figure?",
        "**Measure**: nominal or real? Total or per person? Seasonally adjusted or not?",
        "**Comparison**: quarter-on-quarter, annualized or year-on-year? Percent or percentage points?",
        "**Period**: why does the comparison start where it does? A start date chosen to make things look good is a kind of [[cherry-picking|cherry-picking]].",
        "**Context**: how does the number compare with other countries, earlier years and other measures? For example, read unemployment with participation, or GDP with GDP per person."
      ]},
      {ex:"Headline: “Economy grows 4%: best result in years!”.\nSource: statistics office flash estimate, released yesterday (may be revised).\nMeasure: real GDP, seasonally adjusted, total (not per person).\nComparison: annualized; the quarter-on-quarter rate was about 1%.\nContext: the previous quarter fell 1.5%, so output is about where it was six months ago.\nVerdict: true but incomplete. The economy is recovering, not booming.", label:"Worked example: checking a headline (invented)"},
      {key:"Economic numbers are careful estimates, not exact facts. Read the release notes, compare like with like, and expect revisions."}
    ]},
    {h:"Looking back, and ahead", body:[
      "This unit followed the whole economy. It began with the circular flow of spending and income, and GDP and its limits. Then came growth and productivity, recessions, jobs and prices. Last came a simple model that ties them together. You can now read a GDP, jobs or inflation release and ask the right questions.",
      "Several lessons pointed to Unit 12. Money, banks, central banks and government budgets are the main tools that countries use to respond to recessions and inflation. Unit 12 explains how they work and the debates about using them."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A revised figure means the first one was a mistake.","Revisions are normal: later figures use more complete data."],["A big jump in December sales means the economy is booming.","It may be the usual holiday pattern. Look at seasonally adjusted or year-on-year figures."],["2% growth in one country and 0.5% in another mean very different speeds.","One may be annualized and the other quarter-on-quarter: the same pace."],["A rise from 4% to 5% is a 1% increase.","It is 1 percentage point, or a 25% increase in the rate."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["national-statistics-office","flash-estimate","data-revision","data-vintage","seasonal-adjustment","annualized-rate","percentage-point","base-year","gdp-rebasing"]}
    ]}
   ],
   try:[
    {id:"e2u15-l12-x1", after:1, type:"mcq", q:"A statistics office first reported that GDP fell 0.2% last quarter. Three months later, it says GDP rose 0.1%. What is the best reading?", options:[
      {t:"The estimate was revised as more complete data arrived; quote the latest vintage with its date", ok:true, why:"Right. Revisions are normal. Use the latest figure and say which release it comes from."},
      {t:"The office made a mistake in its first report, so its figures cannot be trusted any more", why:"Revisions are a normal part of good statistics. Offices publish their revision policies openly."},
      {t:"Both figures are true at the same time", why:"They are two estimates of the same thing; the later one uses more data."},
      {t:"The economy changed during the three months", why:"The figures are about the same past quarter. What changed was the data, not the quarter."}
    ]},
    {id:"e2u15-l12-x2", after:2, type:"sort", q:"Does each comparison avoid the usual seasonal pattern, or not?", buckets:["Avoids seasonal effects","Does not avoid them"], items:[
      {t:"Unadjusted December sales compared with unadjusted November sales", b:1, why:"December usually has holiday shopping, so the jump may be only the season."},
      {t:"Seasonally adjusted December sales compared with seasonally adjusted November sales", b:0, why:"Adjustment removes the usual seasonal pattern."},
      {t:"This July’s unemployment compared with last July’s", b:0, why:"Year-on-year comparisons compare the same season."},
      {t:"Unadjusted jobless figures for July compared with May, where students finish school in June", b:1, why:"School leavers raise July unemployment every year, so the change may be seasonal."},
      {t:"Harvest-season farm jobs compared with the same season last year", b:0, why:"Same season, so the harvest effect is in both figures."}
    ]},
    {id:"e2u15-l12-x3", after:3, type:"number", q:"Real GDP grows 0.8% compared with the previous quarter. What is the annualized rate, in percent, to one decimal place?", answer:3.2, tol:0.05, unit:"%", why:"Annualized = 1.008⁴ − 1 = 1.0324 − 1 ≈ **3.2%**.", wrongs:[
      {v:0.8, tol:0.05, why:"0.8% is the quarter-on-quarter rate. Annualizing shows the yearly pace if it continued."},
      {v:0.2, tol:0.05, why:"You divided by four. Annualizing goes the other way: about four times the quarterly rate, with compounding."},
      {v:36, tol:0.2, why:"You used 1.08 instead of 1.008. A quarterly growth rate of 0.8% is 0.008 as a decimal."}
    ]},
    {id:"e2u15-l12-x4", after:3, type:"number", q:"An invented country’s unemployment rate rises from 6% to 7.5%. By what **percentage** did the rate increase?", answer:25, tol:0.01, unit:"%", why:"(7.5 − 6) ÷ 6 × 100 = 1.5 ÷ 6 × 100 = **25%**. The rise is also 1.5 percentage points.", wrongs:[
      {v:1.5, tol:0.01, why:"1.5 is the change in percentage points. The question asks for the percentage increase in the rate."},
      {v:20, tol:0.01, why:"You divided by the new rate (7.5). Percentage changes divide by the old value."},
      {v:7.5, tol:0.01, why:"7.5% is the new rate, not the change."}
    ]},
    {id:"e2u15-l12-x5", after:5, type:"spot", q:"A news story about an invented country. Tap each sentence that **needs a correction or a warning**.", ask:"needs a correction or a warning", parts:[
      {t:"According to the statistics office’s flash estimate, released today,", flag:false, why:"Good practice: it names the source, the kind of estimate and the date."},
      " ",
      {t:"sales jumped 30% in December compared with November, proving a boom.", flag:true, why:"December usually has holiday shopping. Without adjustment for the season, a December jump proves nothing."},
      " ",
      {t:"Unemployment rose from 5% to 6%, a 1% increase.", flag:true, why:"It rose 1 percentage point, which is a 20% increase in the rate."},
      " ",
      {t:"GDP growth was 0.4% on the previous quarter, seasonally adjusted.", flag:false, why:"Clear: it names the comparison and the adjustment."},
      " ",
      {t:"After the 2024 rebasing, GDP is 40% larger, so output grew 40%.", flag:true, why:"Rebasing changes how output is measured, not how much was produced."}
    ]},
    {id:"e2u15-l12-x6", after:5, type:"order", q:"Put the steps for checking an economic headline in a sensible order.", items:[
      {t:"Find the original release and its date", why:"Start with the source, not the headline."},
      {t:"Check what is measured: nominal or real, total or per person, adjusted or not", why:"Know what the number is before judging it."},
      {t:"Check the comparison: quarter-on-quarter, annualized or year-on-year", why:"The same pace can look very different in different forms."},
      {t:"Put it in context: earlier periods, other countries, other measures", why:"Context shows whether the number is unusual."},
      {t:"Write a short verdict on what the headline gets right and what it leaves out", why:"Finish with a balanced judgment."}
    ]},
    {id:"e2u15-l12-x7", after:5, type:"explain", q:"A friend shares a post: “GDP crashed last quarter! We’re in recession!” It is based on a flash estimate of −0.3%. Explain three things you would check before agreeing.", size:"3–5 sentences", model:"First, a flash estimate is an early figure that is often revised, so I would check later releases. Second, one falling quarter is not a recession, even by the two-quarter rule of thumb. Official dating bodies also look at many measures, such as jobs and income. Third, I would check whether −0.3% is a quarter-on-quarter, annualized or year-on-year rate, and whether it is seasonally adjusted. I would also compare it with earlier quarters, because a small fall after strong growth means something different from a long decline.", points:["Mentions that flash estimates are revised", "Says one quarter does not make a recession", "Checks which growth rate is meant or seasonal adjustment", "Puts the figure in context"]}
   ],
   apply:{
    intro:"Practice reading real releases with care. Everything here is free.",
    tasks:[
     {t:"Find a release calendar", how:[
       "Find the release calendar of one national statistics office (search “[office name] release calendar”).",
       "Note the next release dates for GDP, the consumer price index and the labor force survey."
     ], write:"Office… next GDP release… next CPI release… next labor force release…"},
     {t:"Check one headline", how:[
       "Choose a news story with an economic number from the last month.",
       "Find the original release and go through the five-question checklist in this lesson.",
       "Write a two-sentence verdict: what the headline got right, and what it left out."
     ], write:"Headline and outlet… source and date… measure… comparison… period… context… verdict…"},
     {t:"Look for a revision", how:[
       "In the same release or a later one, look for a table or note that compares the new figure with the earlier estimate.",
       "Note the size of the revision and the reason given."
     ], write:"Figure… first estimate… revised estimate… reason given…"}
    ],
    proof:"Three upcoming release dates from one statistics office. A checked headline with a two-sentence verdict. One revision with its size and stated reason."
   },
   read:[
    {book:"osecon", where:"Chapter 19, Section 19.3 “Tracking Real GDP over Time”", note:"Background for reading GDP over time; the textbook does not cover revisions in detail, so use the release notes of a statistics office alongside it."}
   ]
  }
  ],
  checkpoint:["e2u15-q02","e2u15-q10","e2u15-q15","e2u15-q21","e2u15-q27","e2u15-q33","e2u15-q39","e2u15-q45","e2u15-q51","e2u15-q57","e2u15-q63","e2u15-q69"],
  cpBank:[
   {id:"e2u15-cp01", lesson:"e2u15-l1", level:1, q:"Visitors from abroad spend money at a country’s markets and hotels. In the circular flow of that country, what is this spending?", options:[
     {t:"A leakage, because the money comes from abroad", why:"Leakages take money out of the domestic circle. Money arriving from foreign buyers adds to it."},
     {t:"An injection: export spending", ok:true, why:"Right. Spending by people from abroad on local goods and services counts as exports, which add to the circle."},
     {t:"A transfer payment", why:"The visitors receive goods and services in return, so this is a sale, not a transfer."},
     {t:"Saving by households", why:"The visitors are spending, not saving, and they are not the country’s households."}]},
   {id:"e2u15-cp02", lesson:"e2u15-l2", level:2, q:"Invented figures. A fisher sells fish to a restaurant for 300 pesos. A farmer sells vegetables to the same restaurant for 100. The restaurant sells meals to diners for 800. Neither the fisher nor the farmer bought anything. What do these activities add to GDP?", options:[
     {t:"1,200 pesos", why:"This adds every sale, so the fish and vegetables are counted twice: once alone and again inside the meals."},
     {t:"400 pesos", why:"400 is only the restaurant’s value added (800 − 300 − 100). Add the fisher’s and the farmer’s too."},
     {t:"800 pesos", ok:true, why:"Correct. Value added: fisher 300 + farmer 100 + restaurant 400 = 800, the value of the final meals."},
     {t:"500 pesos", why:"This subtracts only the fish. The restaurant also bought vegetables, and the producers’ value added must be included."}]},
   {id:"e2u15-cp03", lesson:"e2u15-l4", level:3, q:"In an invented country, nominal GDP grew 8% last year, prices rose 5%, and the population grew 3%. Roughly how did real GDP **per person** change?", options:[
     {t:"It grew about 8%", why:"8% is nominal growth. It includes the price rise and ignores population growth."},
     {t:"It grew about 3%", why:"About 3% is real GDP growth (8 − 5). It still needs to be divided among 3% more people."},
     {t:"It stayed about the same", ok:true, why:"Right. Real growth ≈ 8 − 5 = 3%, and per-person growth ≈ 3 − 3 = 0%. Output grew only as fast as the population."},
     {t:"It grew about 16%", why:"Adding all three rates goes the wrong way. Price rises and population growth must be taken out."}]},
   {id:"e2u15-cp04", lesson:"e2u15-l4", level:2, q:"Which event would raise measured GDP **without** making people better off than before?", options:[
     {t:"A firm pays workers to clean up oil spilled from its own pipeline", ok:true, why:"Right. The clean-up is paid work, so it counts in GDP, but it only repairs damage. The harm from the spill is never subtracted."},
     {t:"A family grows vegetables in its garden and eats them", why:"Food grown and eaten at home is mostly not counted, so measured GDP barely changes."},
     {t:"A parent stops paid work to care for a newborn at home", why:"Paid work stops, so measured GDP falls, though unpaid care is valuable."},
     {t:"A new vaccine is invented, made in local factories and sold widely", why:"This raises GDP and also makes people better off, so it doesn’t fit the question."}]},
   {id:"e2u15-cp05", lesson:"e2u15-l10", level:2, q:"In an invented country, prices rise steadily by 7% a year. Using the rule of 70, about how long until the price level doubles?", options:[
     {t:"About 7 years", why:"This confuses the rate with the time. Divide 70 by the rate."},
     {t:"About 10 years", ok:true, why:"Correct. 70 ÷ 7 = 10 years. The rule of 70 works for prices as well as for GDP."},
     {t:"About 14 years", why:"14 years is the doubling time at 5% a year, not 7%."},
     {t:"About 49 years", why:"This multiplies 7 by 7. The rule divides 70 by the yearly rate."}]},
   {id:"e2u15-cp06", lesson:"e2u15-l6", level:1, q:"An analyst wants to compare how productive workers are in two countries where working hours differ a lot. Which measure fits best?", options:[
     {t:"Total GDP, adjusted for inflation", why:"Total GDP also depends on how many people work and for how long."},
     {t:"GDP per person", why:"GDP per person also depends on how many people work and their hours, so it mixes in other things."},
     {t:"The unemployment rate in each country", why:"The unemployment rate measures who is looking for work, not output per hour."},
     {t:"Real GDP per hour worked", ok:true, why:"Right. Output per hour compares like with like when hours differ."}]},
   {id:"e2u15-cp07", lesson:"e2u15-l7", level:3, q:"A flash estimate shows real GDP falling for a second quarter in a row, and headlines say “technical recession”. Two months later, the revised figure shows that quarter grew 0.1%. What follows?", options:[
     {t:"The recession still counts, because the first estimate is always the official figure that everyone uses", why:"Later vintages replace earlier ones. The first estimate is not the final word."},
     {t:"No technical recession after all; this is one reason dating bodies wait for revised data", ok:true, why:"Correct. With only one falling quarter, the rule of thumb is not met, and committees such as the NBER weigh revised data on many measures."},
     {t:"The statistics office made an error and its data should be ignored", why:"Revisions are normal: later estimates use more complete data."},
     {t:"A recession is now certain, because revisions always point down", why:"Revisions can go either way; here it went up."}]},
   {id:"e2u15-cp08", lesson:"e2u15-l8", level:2, q:"A survey of an invented village finds 500 people of working age: 300 employed, 20 unemployed and 180 outside the labor force. What is the unemployment rate?", options:[
     {t:"About 6.7%", why:"This divides by the employed only (20 ÷ 300). The base is the labor force: 320."},
     {t:"4%", why:"This divides by the whole working-age population (20 ÷ 500). The unemployment rate uses the labor force."},
     {t:"6.25%", ok:true, why:"Right. Labor force = 300 + 20 = 320. 20 ÷ 320 × 100 = 6.25%."},
     {t:"36%", why:"36% is the share of working-age people outside the labor force (180 ÷ 500). The unemployment rate divides the unemployed by the labor force."}]},
   {id:"e2u15-cp09", lesson:"e2u15-l9", level:3, q:"During a deep recession, unemployment rises from 5% to 9% in a year. Economists estimate the natural rate at about 5%. A minister says, “This is all structural, so only retraining will help.” What is the best assessment?", options:[
     {t:"Agree: recessions mainly cause structural unemployment", why:"Recessions mainly raise cyclical unemployment, caused by too little total spending."},
     {t:"Agree: the natural rate must have jumped to 9% this year", why:"The natural rate changes slowly; a 4-point jump in one recession year is far more likely to be cyclical."},
     {t:"Disagree: most of the rise is probably cyclical, so supporting demand matters too", ok:true, why:"Right. The 4 points above the natural rate are probably cyclical. Retraining is aimed at a mismatch of skills."},
     {t:"Disagree: none of the rise can be reduced by any policy, so nothing should be done", why:"Jobs lost to weak demand come back when demand recovers, and policy may help. Training can help with a mismatch of skills."}]},
   {id:"e2u15-cp10", lesson:"e2u15-l10", level:1, q:"A central bank says it watches “core inflation”. What does that measure usually leave out?", options:[
     {t:"Rents and housing costs", why:"Housing is usually included. Core inflation leaves out the most changeable items."},
     {t:"Food and energy prices", ok:true, why:"Correct. Food and energy prices jump up and down a lot, so core inflation excludes them to show the trend."},
     {t:"All imported goods", why:"Core inflation is not about where goods come from."},
     {t:"Services such as haircuts", why:"Services are included in core inflation."}]},
   {id:"e2u15-cp11", lesson:"e2u15-l11", level:2, q:"World oil prices fall sharply and stay low. For a country that imports most of its oil, what does the AD/AS model predict?", options:[
     {t:"Output rises and inflation falls", ok:true, why:"Right. Cheaper energy is a good supply shock: firms can produce more at lower cost, so output rises and prices rise more slowly or fall."},
     {t:"Output falls and inflation rises", why:"That is a bad supply shock, such as an oil price jump."},
     {t:"Output and inflation both fall", why:"That pattern comes from a fall in demand, not from cheaper inputs."},
     {t:"Nothing changes, because oil is imported", why:"Imported oil is an input for transport and factories, so its price affects costs at home."}]},
   {id:"e2u15-cp12", lesson:"e2u15-l12", level:3, q:"Every July, an invented country’s unadjusted unemployment rate jumps when students finish school. This July it rose from 6% to 7.5%. A post says, “Unemployment up 25%: the economy is collapsing!” What is the best response?", options:[
     {t:"The post is right, because a 25% rise always signals a collapse", why:"The 25% describes the rate’s change, but a July jump happens every year here, so it may be the season."},
     {t:"Check the adjusted rate or last July’s; part of the 1.5-point (25%) rise may be seasonal", ok:true, why:"Correct. The arithmetic is right, but the comparison ignores the usual July pattern."},
     {t:"The post is wrong, because the rise is 1.5% and not 25%", why:"The rise is 1.5 percentage points, which is a 25% increase in the rate. The problem is the season, not the arithmetic."},
     {t:"Students are outside the labor force, so school leavers cannot change the unemployment rate at all", why:"Students who finish school and start looking for work join the labor force as unemployed."}]}
  ],
  codex:[
   {id:"circular-flow-model", title:"The circular flow of income and spending", aka:["circular flow","circular flow diagram","leakages and injections"], tags:["economics","macroeconomics"],
    summary:"A simple model of the whole economy: spending by households becomes income for firms, and firms’ payments become income for households, with leakages and injections.",
    levels:{
     starter:[
      "The **circular flow** is a picture of the whole economy as a circle of money. Households spend money on goods and services. That money becomes firms’ sales. Firms pay it out as wages, rent and profits. Those payments become households’ income, and households spend it again.",
      "Real things travel the other way: firms send goods and services to households, and households send their work to firms.",
      "The most useful lesson of the circle is simple: **one person’s spending is another person’s income**. So, for a whole country, total spending on new goods and services, total income from producing them, and the value of what is produced are three views of the same total.",
      {key:"Spending is income. When spending falls in one place, incomes fall somewhere else."}
     ],
     builder:[
      "A fuller circular flow adds three **leakages**, which take money out of the domestic spending circle, and three matching **injections**, which put money in:",
      {table:[["Leakage","Injection"],["Saving","Investment"],["Taxes","Government spending"],["Imports","Exports"]]},
      "When injections are larger than leakages, total spending grows; when leakages are larger, it shrinks. Banks and financial markets link saving and investment: they take in savings and lend them to firms and households (Unit 12).",
      "The circle explains why a fall in spending can spread. If households cut spending, firms earn less and cut hours or jobs. Those workers then spend less, and so on. John Maynard Keynes made this kind of chain central to his *General Theory* (1936). His **paradox of thrift** says that if everyone tries to save more at once, total spending and income may fall, so total saving may not rise.",
      "The same logic is the basis of national accounting: the production, expenditure and income approaches to GDP measure one total from three sides ({{gdp-three-approaches}})."
     ],
     pro:[
      "Like any model, the circular flow simplifies. It shows market transactions only. Unpaid household work, much informal activity and the use of nature are outside it, which is one reason GDP misses them ({{beyond-gdp}}).",
      "“Leakage” is a description, not a judgment. Saving pays for investment, taxes pay for public services, and imports give people goods they want while trading partners earn money to buy exports. Whether a fall in spending causes a recession depends on how the other flows respond: for example, whether extra saving is lent out for new investment, or whether firms hold back because sales are weak. Economists disagree about how quickly these flows adjust. Keynesian economists stress that they can stay out of balance for a long time; others stress forces that bring them back.",
      "The identity “spending = income = output” holds by definition in the national accounts, after small statistical discrepancies. It does not by itself say what causes what. Models such as aggregate demand and aggregate supply ({{ad-as-and-phillips-curve}}) add behavior to the identity."
     ]
    },
    related:["gdp-three-approaches","ad-as-and-phillips-curve","business-cycles"],
    read:[{book:"osecon", where:"Chapter 1, Section 1.3 “How Economists Use Theories and Models to Understand Economic Issues”"}],
    sources:[{t:"OpenStax, Principles of Economics 3e, 1.3 How Economists Use Theories and Models to Understand Economic Issues", url:"https://openstax.org/books/principles-economics-3e/pages/1-3-how-economists-use-theories-and-models-to-understand-economic-issues"}],
    checked:"2026-12"},

   {id:"gdp-three-approaches", title:"GDP: three approaches and what they leave out", aka:["production approach","expenditure approach","income approach","value added","C + I + G + (X − M)"], tags:["economics","measurement"],
    summary:"GDP can be measured by adding value added, final spending or incomes. In principle all three give one total; in practice they differ a little, and all leave out unpaid work.",
    levels:{
     starter:[
      "**Gross domestic product (GDP)** is the market value of all final goods and services produced within a country in a period, usually a year or a quarter.",
      "There are three ways to add it up, because every final sale is production, spending and income at the same time:",
      {list:["**Production**: add up the value added by every industry.","**Expenditure**: add up spending on final goods and services.","**Income**: add up wages, profits and taxes on production."]},
      "Only **new** production counts. Second-hand sales, buying shares and transfer payments such as pensions are not part of GDP. Most unpaid work at home is left out too.",
      {key:"Three doors into the same room: production, spending and income all measure GDP."}
     ],
     builder:[
      "**Value added** avoids double counting: each producer’s sales minus what it bought from other producers. A cocoa farm (20), a chocolate maker (50 − 20 = 30) and a shop (70 − 50 = 20) add 70 in total, the price of the final chocolate.",
      "**Expenditure**: GDP = C + I + G + (X − M). C is household consumption; I is investment in new machines, buildings, software and homes (not shares); G is government purchases of goods and services (not transfers); X − M is exports minus imports. Imports are subtracted because they are already inside C, I and G but were produced abroad.",
      "**Income**: compensation of employees, plus operating surplus and mixed income (profits and the income of the self-employed), plus taxes on production and imports minus subsidies.",
      "Because each approach uses different data (business surveys, sales and trade records, tax records), the published totals differ a little. Offices report a **statistical discrepancy** or combine the three. GDP counts production by location: a foreign-owned factory adds to the host country’s GDP. **GNI** counts residents’ income wherever it is earned.",
      "GDP per person divides by population. It is an average, so it says nothing about how income is shared; the median and the Gini coefficient help."
     ],
     pro:[
      "The rules come from the UN’s System of National Accounts (first version 1953; the 2025 SNA is the newest). The SNA says informal production should be included, and statistics offices estimate it from surveys, though often roughly. In 2026, an ILO statistics blog reported that almost 58% of workers worldwide hold informal jobs, so the quality of these estimates matters a great deal in many countries.",
      "Unpaid household services are outside the SNA production boundary on purpose. The ILO (2018) estimated 16.4 billion hours a day of unpaid care work, worth about 9% of world GDP at a minimum wage, with women doing about 76% of the hours. Many statistics offices now publish **satellite accounts** for unpaid work or for the environment, which are published next to the main accounts without changing GDP.",
      "GDP is a flow. It does not subtract the loss of natural capital or the damage from disasters, and it counts repairs as new output. For these debates, see {{beyond-gdp}}. For more on national accounts in an international setting, see {{national-accounts-gdp}}."
     ]
    },
    related:["circular-flow-model","reading-economic-data","sources-of-growth"],
    read:[{book:"osecon", where:"Chapter 19, Section 19.1 “Measuring the Size of the Economy: Gross Domestic Product” and Section 19.5 “How Well GDP Measures the Well-Being of Society”"}],
    sources:[{t:"OpenStax, Principles of Economics 3e, 19.1 Measuring the Size of the Economy: Gross Domestic Product", url:"https://openstax.org/books/principles-economics-3e/pages/19-1-measuring-the-size-of-the-economy-gross-domestic-product"},{t:"ILO: ILO calls for urgent action to prevent looming global care crisis (2018)", url:"https://www.ilo.org/resource/news/ilo-calls-urgent-action-prevent-looming-global-care-crisis"},{t:"ILOSTAT blog: Decent work reality check: informality is everywhere (May 2026)", url:"https://ilostat.ilo.org/blog/decent-work-reality-check-informality-is-everywhere/"}],
    checked:"2026-12"},

   {id:"sources-of-growth", title:"Sources of long-run growth and productivity", aka:["economic growth","labor productivity","production function","diminishing returns","Solow model","total factor productivity"], tags:["economics","growth"],
    summary:"Long-run growth comes from more labor, physical and human capital, better technology and natural resources, on a base of institutions; productivity is the main driver of living standards.",
    levels:{
     starter:[
      "Over decades, an economy produces more for four main reasons: more **workers and hours**, more **physical capital** (machines, buildings, roads), more **human capital** (skills and health), and better **technology** (better ways to produce). Natural resources help too.",
      "**Labor productivity** is output per hour worked. Over the long run, rising productivity is the main reason wages and living standards rise, because people cannot keep working longer hours.",
      "Small growth rates add up. The **rule of 70** says something growing 2% a year doubles in about 70 ÷ 2 = 35 years.",
      {key:"In the long run, living standards depend mostly on how much people can produce in each hour of work."}
     ],
     builder:[
      "A **production function** links inputs to output, like a recipe. Better technology is a better recipe: more output from the same inputs.",
      "**Diminishing returns**: adding more of one input, with others fixed, adds less and less. In Robert Solow’s 1956 growth model, capital alone cannot keep output per person growing; lasting growth needs technological progress. Solow received the 1987 Nobel Memorial Prize in Economic Sciences.",
      "**Total factor productivity** (TFP) is the part of growth not explained by more labor, capital and skills; it mostly reflects technology and organization. Average productivity also rises when workers move from low- to high-productivity activities, such as from small farms to factories and modern services, which was a large part of fast growth in East Asia.",
      "History: average incomes grew very slowly before the Industrial Revolution. According to OpenStax, GDP per person in the leading industrial economies has grown about 2% a year over the last two centuries. Some economies, such as South Korea from the 1960s, grew more than 6% a year per person for decades by catching up."
     ],
     pro:[
      "**Institutions.** Daron Acemoglu, Simon Johnson and James Robinson received the 2024 Nobel Memorial Prize for studies of how institutions are formed and affect prosperity. They argue that inclusive institutions, with secure rights and broad access to opportunity, support investment and innovation. Other researchers stress geography, culture, state policy (for example industrial policy in East Asia) or colonial history; most see several causes working together.",
      "**Convergence** is not automatic. Diminishing returns suggest poorer economies should grow faster, but many have not, so economists speak of conditional convergence: catching up among countries with similar institutions, saving and education.",
      "**Measurement.** Productivity is hard to measure in services and when quality improves or products are free. Robert Solow’s 1987 remark that computers were visible “everywhere but in the productivity statistics” is often quoted. An IMF blog in 2024 described a broad slowdown in productivity growth across almost all countries over the previous 20 years; the causes are debated.",
      "**Costs.** Growth has often meant more fossil fuel use and pollution. The debate between green growth and degrowth is covered in International Studies, Unit 17."
     ]
    },
    related:["gdp-three-approaches","ad-as-and-phillips-curve"],
    read:[{book:"osecon", where:"Chapter 20 “Economic Growth”, sections 20.1 to 20.4"}],
    sources:[{t:"OpenStax, Principles of Economics 3e, 20.2 Labor Productivity and Economic Growth", url:"https://openstax.org/books/principles-economics-3e/pages/20-2-labor-productivity-and-economic-growth"},{t:"IMF blog: Sustained economic growth hinges on productivity gains as populations age (September 2024)", url:"https://www.imf.org/en/blogs/articles/2024/09/04/sustained-economic-growth-hinges-on-productivity-gains-as-populations-age"},{t:"Nobel Prize: The Sveriges Riksbank Prize in Economic Sciences 2024, summary", url:"https://www.nobelprize.org/prizes/economic-sciences/2024/summary"}],
    checked:"2026-12"},

   {id:"business-cycles", title:"Business cycles and how recessions are dated", aka:["business cycle","recession","technical recession","NBER","peak and trough"], tags:["economics","macroeconomics"],
    summary:"Economies move through irregular expansions and contractions. A rule of thumb calls two falling quarters of real GDP a recession; dating committees such as the NBER weigh many measures.",
    levels:{
     starter:[
      "Real GDP grows over the long run, but not smoothly. The **business cycle** is the pattern of **expansion**, **peak**, **contraction** and **trough**.",
      "A **recession** is a broad and lasting fall in economic activity. Many news reports use a rule of thumb: two quarters in a row of falling real GDP.",
      "Some countries have expert committees that date recessions using many measures, such as jobs, income and spending. Their dates often come months later.",
      "Cycles are irregular. Expansions can last one year or more than ten, and nobody can reliably predict the next peak.",
      {key:"A recession is a broad, lasting fall in activity. Different bodies measure it in different ways."}
     ],
     builder:[
      {table:[["Place","Dating body","Approach"],["United States","NBER Business Cycle Dating Committee","Monthly; depth, diffusion, duration"],["Euro area","Euro Area Business Cycle Dating Committee (CEPR)","Quarterly; GDP, jobs and more"],["Japan","Cabinet Office (ESRI)","Monthly index of many indicators"],["Brazil","CODACE (Getulio Vargas Foundation)","Quarterly; many measures"]]},
      "The **NBER** defines a recession as “a significant decline in economic activity that is spread across the economy and that lasts more than a few months”. Depth, diffusion and duration must each be met to some degree. It does not use the two-quarter rule: it looks at a range of indicators, including real GDP and real gross domestic income, and its main chronology is monthly. The 2001 US recession did not include two quarters in a row of falling real GDP.",
      "Announcements are late on purpose: the NBER says its decisions have taken 4 to 21 months. The 2020 US recession ran from a peak in February to a trough in April, two months, and the trough was announced in July 2021.",
      "The euro area committee, set up in 2003, notes that recessions are usually visible in two or more quarters of falling GDP, employment and other measures, but it also weighs the evidence. Many countries have no committee, and the two-quarter rule fills the gap."
     ],
     pro:[
      "**Causes.** Recessions follow shocks: falls in demand (confidence, exports, credit), supply shocks (oil in the 1970s), financial crises (2008) and events such as pandemics. Keynesian economists stress demand and the case for stabilization policy; real business cycle theory stresses changes in technology and productivity. Many modern models combine both, with frictions that slow how prices and wages adjust.",
      "**Costs.** Losses fall unevenly: on people who lose jobs and on young people entering the job market, whose earnings can stay lower for years. Recoveries after financial crises have often been slow.",
      "**Data.** Early quarterly GDP figures are revised, so a technical recession can appear or vanish in later vintages ({{reading-economic-data}}). Analysts also watch monthly indicators such as employment, industrial production and surveys of firms to judge turning points in real time."
     ]
    },
    related:["ad-as-and-phillips-curve","kinds-of-unemployment","reading-economic-data"],
    read:[{book:"osecon", where:"Chapter 19, Section 19.3 “Tracking Real GDP over Time”"}],
    sources:[{t:"NBER: Business Cycle Dating Procedure, Frequently Asked Questions", url:"https://www.nber.org/research/business-cycle-dating/business-cycle-dating-procedure-frequently-asked-questions"},{t:"EABCN: Euro Area Business Cycle Dating Committee, FAQ", url:"https://eabcn.org/dc/faq"},{t:"The Conference Board: How Are Recessions Defined Outside of the US? (2022)", url:"https://conference-board.org/publications/How-Are-Recessions-Defined-Outside-of-the-US"}],
    checked:"2026-12"},

   {id:"measuring-unemployment", title:"Measuring unemployment: the ILO rules", aka:["ILO unemployment","labor force","unemployment rate","participation rate","labor underutilization"], tags:["economics","measurement","labor"],
    summary:"Under ILO standards, a person is unemployed if they have no work, are looking and are available; the rate is a share of the labor force, measured mainly by household surveys.",
    levels:{
     starter:[
      "Every working-age person is **employed**, **unemployed** or **outside the labor force**.",
      "You are **employed** if you did at least one hour of paid work in the reference week. You are **unemployed** only if you have no work, have looked for work recently, and could start soon. Students, retirees and carers who are not looking are outside the labor force.",
      "The **unemployment rate** is unemployed ÷ labor force × 100, where the labor force is the employed plus the unemployed. It is not a share of the whole population.",
      {key:"No work, looking, available: all three are needed to count as unemployed."}
     ],
     builder:[
      "The standards come from the International Conference of Labour Statisticians; the main current resolution on work, employment and labour underutilization was adopted in October 2013 (the 19th ICLS).",
      "Countries set the exact periods. Eurostat, for example, counts people aged 15 to 74 as unemployed if they were not employed in the reference week, were available to start within the next two weeks, and had actively looked for work in the past four weeks (or had found a job starting within three months).",
      "Most comparable figures come from a **labor force survey** of households. Registered unemployment, from employment offices or benefit claims, follows national rules and is not comparable across countries.",
      {ex:"Working age 8,000; employed 4,950; unemployed 550.\nLabor force 5,500.\nUnemployment rate 550 ÷ 5,500 = 10%.\nParticipation rate 5,500 ÷ 8,000 = 68.75%.", label:"Worked example", mono:true}
     ],
     pro:[
      "The unemployment rate misses people who need more work. **Discouraged jobseekers** want work and are available but have stopped looking, so they are outside the labor force; when many of them leave, the unemployment rate falls without new jobs. **Time-related underemployment** covers employed people who want and are available for more hours.",
      "The 2013 resolution introduced the **potential labour force**: people who are looking but not available, or available but not looking. The ILO publishes combined measures of labour underutilization that add these groups and the underemployed to the unemployed.",
      "In economies with much informal work, few people can afford to be without any work, so measured unemployment can be low while good jobs are scarce. Analysts read the unemployment rate together with the participation rate, underemployment, informality and youth rates. For the causes of unemployment, see {{kinds-of-unemployment}}."
     ]
    },
    related:["kinds-of-unemployment","business-cycles"],
    read:[{book:"osecon", where:"Chapter 21, Section 21.1 “How Economists Define and Compute Unemployment Rate”"}],
    sources:[{t:"ILOSTAT: Labour Force Statistics (LFS) database description", url:"https://ilostat.ilo.org/databases/lfs/description/"},{t:"Eurostat Statistics Explained: Glossary: Unemployed", url:"https://ec.europa.eu/eurostat/statistics-explained/index.php/Glossary:Unemployed"}],
    checked:"2026-12"},

   {id:"kinds-of-unemployment", title:"Kinds of unemployment and the natural rate", aka:["frictional unemployment","structural unemployment","cyclical unemployment","natural rate of unemployment","NAIRU"], tags:["economics","labor"],
    summary:"Unemployment is frictional (time to find a match), structural (a lasting mismatch) or cyclical (too little demand); the natural rate is frictional plus structural.",
    levels:{
     starter:[
      "People are unemployed for different reasons:",
      {list:["**Frictional**: time to find a suitable job while jobs exist, such as a new graduate searching.","**Structural**: skills or location no longer match the jobs available, such as a miner after a mine closes for good.","**Cyclical**: not enough total spending, such as hotel staff laid off in a recession."]},
      "The **natural rate of unemployment** is the rate with no cyclical unemployment: frictional plus structural. It is never zero, because people always move between jobs.",
      {key:"Find the cause first: the right response depends on the kind of unemployment."}
     ],
     builder:[
      {ex:"Natural rate estimate 5%; actual rate in a recession 8%.\nCyclical unemployment ≈ 8% − 5% = 3 percentage points.", label:"Worked example", mono:true},
      "**Responses that are often discussed**: better job matching (job websites, employment services) for frictional unemployment; training, education and help with moving for structural unemployment; support for total spending in recessions for cyclical unemployment (Unit 12).",
      "A simple test: if the economy grew strongly next year, would the old job come back? If yes, it is probably cyclical; if no, probably structural.",
      "Seasonal unemployment, from harvests, tourism or the end of the school year, repeats each year; statistics offices remove it with seasonal adjustment ({{reading-economic-data}})."
     ],
     pro:[
      "The natural rate is **not fixed**. It depends on how fast people find jobs, how well skills match vacancies, the age of the workforce, and rules about hiring, firing and benefits. It cannot be observed; estimates from different models for the same country can differ by a percentage point or more. A closely related idea, the **NAIRU** (non-accelerating inflation rate of unemployment), is the rate at which inflation stays steady ({{ad-as-and-phillips-curve}}).",
      "**Debates.** On unemployment benefits, some studies find that more generous or longer benefits lengthen job search somewhat; others find small effects, especially in recessions, and stress income support and spending. Evidence on training programs is mixed and seems better when training is tied to real vacancies. Long spells of unemployment can raise structural unemployment, as skills fade and people lose contact with employers; economists call this **hysteresis**."
     ]
    },
    related:["measuring-unemployment","business-cycles","ad-as-and-phillips-curve"],
    read:[{book:"osecon", where:"Chapter 21, Section 21.3 “What Causes Changes in Unemployment over the Short Run” and Section 21.4 “What Causes Changes in Unemployment over the Long Run”"}],
    sources:[{t:"OpenStax, Principles of Economics 3e, 21.4 What Causes Changes in Unemployment over the Long Run", url:"https://openstax.org/books/principles-economics-3e/pages/21-4-what-causes-changes-in-unemployment-over-the-long-run"},{t:"OpenStax, Principles of Economics 3e, 21.3 What Causes Changes in Unemployment over the Short Run", url:"https://openstax.org/books/principles-economics-3e/pages/21-3-what-causes-changes-in-unemployment-over-the-short-run"}],
    checked:"2026-12"},

   {id:"causes-of-inflation", title:"Inflation: measurement, causes and effects", aka:["CPI basket","demand-pull inflation","cost-push inflation","inflation expectations","core inflation","wage-price spiral"], tags:["economics","prices"],
    summary:"Inflation is measured with a weighted price basket. It can come from too much spending, rising costs or expectations, and unexpected inflation shifts purchasing power between groups.",
    levels:{
     starter:[
      "**Inflation** is a general rise in prices. It is usually measured with a **consumer price index** (CPI): the cost of a basket of goods and services that households buy, compared with a base year set to 100.",
      "Three causes are common: **demand-pull** (spending grows faster than production), **cost-push** (energy, food or other costs rise) and **expectations** (people expect inflation, so they raise wages and prices early).",
      "Unexpected inflation hurts savers and people on fixed incomes, and can help borrowers with fixed-rate loans.",
      {key:"Inflation is about the general level of prices, not one price."}
     ],
     builder:[
      "Each CPI item has a **weight**, its share of household spending. Overall inflation is a weighted average of price changes, so households with different spending, such as poorer households spending more on food and energy, can face different inflation rates. **Core inflation** leaves out food and energy to show the underlying trend.",
      {ex:"Inflation = (index now − index a year ago) ÷ index a year ago × 100.\nCPI 118.0 → 124.5: 6.5 ÷ 118 × 100 ≈ 5.5%.", label:"Worked example", mono:true},
      "**Cost-push in practice.** In October 2022, euro area inflation was 10.6% (Eurostat); energy added about 4.4 percentage points and food, alcohol and tobacco about 2.7. In the 1970s oil shocks, according to OpenStax, Japan had inflation of 23% in 1974 and the United Kingdom nearly 25% in 1975.",
      "**Expectations** can create a **wage-price spiral**, which is why central banks try to keep expected inflation low and stable (Unit 12)."
     ],
     pro:[
      "Measurement issues: CPIs can overstate the cost of living when people switch to cheaper substitutes, when quality improves, or when new products appear; offices update baskets and adjust for quality to reduce this bias. Housing costs are treated differently in different countries, which affects comparisons.",
      "The causes often mix. A supply shock can raise prices; if people then expect more inflation, wages and prices follow, and strong demand can let firms pass costs on. How much of the 2021–23 inflation came from demand and how much from supply is still debated.",
      "**Deflation** can lead people to delay buying and makes debts heavier; **hyperinflation**, often defined after Cagan (1956) as prices rising more than 50% a month (Germany 1923, Zimbabwe 2008), destroys money’s usefulness. For both, see International Studies, Unit 14 ({{inflation-and-unemployment}})."
     ]
    },
    related:["ad-as-and-phillips-curve","reading-economic-data"],
    read:[{book:"osecon", where:"Chapter 22 “Inflation”, sections 22.1 to 22.4"}],
    sources:[{t:"Eurostat: Annual inflation up to 10.6% in the euro area (euro indicators, 17 November 2022)", url:"https://ec.europa.eu/eurostat/documents/2995521/15265521/2-17112022-AP-EN.pdf/"},{t:"OpenStax, Principles of Economics 3e, 22.3 How the U.S. and Other Countries Experience Inflation", url:"https://openstax.org/books/principles-economics-3e/pages/22-3-how-the-u-s-and-other-countries-experience-inflation"}],
    checked:"2026-12"},

   {id:"ad-as-and-phillips-curve", title:"Aggregate demand, aggregate supply and the Phillips curve", aka:["AD/AS model","aggregate demand","aggregate supply","stagflation","Phillips curve","NAIRU"], tags:["economics","macroeconomics","models"],
    summary:"The AD/AS model shows how demand and supply shocks move output and prices; the Phillips curve links unemployment and inflation in the short run, with a long debate about expectations.",
    levels:{
     starter:[
      "**Aggregate demand** (AD) is total spending on a country’s output. **Aggregate supply** (AS) is how much firms are willing to produce. Where they meet, the model gives real GDP and the price level.",
      "A **demand shock** moves output and prices in the same direction: more spending raises both. A **supply shock** moves them in opposite directions: a jump in oil prices lowers output and raises prices. That mix is **stagflation**.",
      "The **Phillips curve** shows a short-run link: lower unemployment tends to go with higher inflation.",
      {key:"Demand shocks: output and prices move together. Supply shocks: they move apart."}
     ],
     builder:[
      {table:[["Shock","Output","Prices"],["Demand up","Up","Up"],["Demand down","Down","Down"],["Bad supply shock","Down","Up"],["Good supply shock","Up","Down"]]},
      "**Open economy.** Exports are part of AD, so trading partners’ booms and recessions spread. A currency **depreciation** makes exports cheaper abroad (raising AD) and imports dearer at home (a cost-push effect). See International Studies, Unit 14 ({{exchange-rates}}).",
      "**History of the curve.** A. W. Phillips (1958) found that UK money wages rose faster when unemployment was low (1861–1957). Samuelson and Solow (1960) described a similar US relationship, and some treated it as a menu of policy choices. Phelps (1967) and Friedman (1968) argued that expectations would adjust, so there is no lasting trade-off: unemployment returns to its natural rate."
     ],
     pro:[
      "The 1970s supported the expectations view: in the United States, average inflation rose from under 2.5% in the 1960s to about 7% in the 1970s, while average unemployment rose from just under 5% to just over 6% (US Bureau of Labor Statistics data), helped by oil supply shocks. Modern versions add expected inflation and supply shocks, and use the **NAIRU** as the unemployment rate at which inflation is steady.",
      "Later debates: low inflation with low unemployment in several high-income countries in the 2010s led some economists to describe a flat curve; the 2021–23 inflation surge reopened questions about how strong demand was, how large the supply shocks were, and how expectations behaved. The short-run trade-off seems to depend on expectations, the kind of shock and how credible central banks are.",
      "AD/AS is a simplification. In the long run, AS is set by potential output, which grows with labor, capital and technology ({{sources-of-growth}}). Economists from different traditions disagree about how quickly the economy returns to potential after shocks."
     ]
    },
    related:["causes-of-inflation","kinds-of-unemployment","business-cycles","circular-flow-model"],
    read:[{book:"osecon", where:"Chapter 24 “The Aggregate Demand/Aggregate Supply Model” and Chapter 25, Section 25.3 “The Phillips Curve”"}],
    sources:[{t:"Econlib: Phillips Curve, by Kevin D. Hoover", url:"https://www.econlib.org/library/Enc/PhillipsCurve.html"},{t:"OpenStax, Principles of Economics 3e, 25.3 The Phillips Curve", url:"https://openstax.org/books/principles-economics-3e/pages/25-3-the-phillips-curve"},{t:"OpenStax, Principles of Economics 3e, 24.5 How the AD/AS Model Incorporates Growth, Unemployment, and Inflation", url:"https://openstax.org/books/principles-economics-3e/pages/24-5-how-the-ad-as-model-incorporates-growth-unemployment-and-inflation"}],
    checked:"2026-12"},

   {id:"reading-economic-data", title:"Reading economic data releases", aka:["flash estimate","data revision","seasonal adjustment","annualized rate","base year","release calendar"], tags:["economics","data","measurement"],
    summary:"Economic figures are estimates: early versions are revised, many are seasonally adjusted, growth can be quarterly, annualized or yearly, and base years change.",
    levels:{
     starter:[
      "Economic numbers come from official **releases** by statistics offices and central banks, published on dates set in advance.",
      "Early figures, such as **flash estimates**, are revised later as more data arrive. That is normal.",
      "Many figures are **seasonally adjusted** to remove patterns that repeat every year, such as holiday shopping.",
      "Growth can be given as **quarter-on-quarter**, **annualized** or **year-on-year**. The same pace can look like 0.5% or 2.0%.",
      {key:"Always note the source, the period, the release date and the kind of rate."}
     ],
     builder:[
      "**Revisions.** The US Bureau of Economic Analysis describes three kinds: current updates for recent quarters, annual updates, and comprehensive updates with the best data and new methods. Each version is a **vintage**. Example: Eurostat’s flash estimate of euro area inflation for October 2022 was 10.7%; the final figure was 10.6%.",
      "**Seasonal adjustment** uses standard software such as X-13ARIMA-SEATS (US Census Bureau) or JDemetra+, recommended by Eurostat for official statistics in the European Union from 2015. Year-on-year comparisons are another way to avoid seasonal effects.",
      {ex:"Annualized = (1 + quarterly rate)⁴ − 1.\n0.5% a quarter → 1.005⁴ − 1 ≈ 2.0% a year.", label:"Worked example", mono:true},
      "**Percent and percentage points.** From 4% to 5% is a rise of 1 percentage point, or 25%."
     ],
     pro:[
      "**Base years and rebasing.** Real series and price indexes use a base or reference year; many countries now chain-link, measuring each year at the previous year’s prices. Rebasing also updates coverage and can change levels sharply: Nigeria’s 2014 rebasing (base year 1990 to 2010) raised measured GDP for 2013 by about 89%, according to the UN Economic Commission for Africa, largely through services such as telecommunications, banking and entertainment.",
      "**Practice.** Compare like with like: the same vintage, the same adjustment, the same kind of rate and the same base year. Watch for cherry-picked start dates, nominal figures presented as real, and totals presented as per person. Read the release’s methods notes, and check whether a figure is provisional.",
      "For international databases and their traps (vintages, fiscal years, exchange-rate conversions), see International Studies, Unit 14."
     ]
    },
    related:["gdp-three-approaches","business-cycles","causes-of-inflation"],
    sources:[{t:"BEA: Frequently asked question 130, on revisions to its estimates", url:"https://www.bea.gov/help/faq/130"},{t:"Eurostat: JDemetra+ officially recommended as software for the seasonal adjustment of official statistics", url:"https://ec.europa.eu/eurostat/web/european-statistical-system/-/jdemetra-officially-recommended-as-software-for-the-seasonal-adjustment-of-official-statistics"},{t:"UN Economic Commission for Africa: Nigeria’s new GDP a sign of progress (17 April 2014)", url:"https://archive.uneca.org/node/59"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"circular-flow", term:"Circular flow", def:"A simple model of the whole economy. Money flows from households to firms as spending and back to households as income, while goods, services and work flow the other way.", codex:"circular-flow-model"},
   {id:"final-goods", term:"Final goods and services", def:"Goods and services bought by their last user, such as a family, a firm buying new equipment or a government. GDP counts only these, to avoid double counting.", codex:"gdp-three-approaches"},
   {id:"intermediate-goods", term:"Intermediate goods", def:"Goods and services used up in making something else, such as flour in bread or fuel in a taxi. Their value is already inside the price of the final good.", codex:"gdp-three-approaches"},
   {id:"production-approach", term:"Production approach (to GDP)", def:"Measuring GDP by adding up the value added in every industry of the economy. Also called the output approach.", codex:"gdp-three-approaches"},
   {id:"expenditure-approach", term:"Expenditure approach (to GDP)", def:"Measuring GDP by adding up spending on final goods and services: consumption + investment + government purchases + exports − imports.", codex:"gdp-three-approaches"},
   {id:"income-approach", term:"Income approach (to GDP)", def:"Measuring GDP by adding up the incomes earned from production: wages, profits and other operating income, and taxes on production and imports minus subsidies.", codex:"gdp-three-approaches"},
   {id:"transfer-payment", term:"Transfer payment", def:"A payment for which no good or service is produced in return, such as a pension, an unemployment benefit or a gift. It is not counted in GDP.", codex:"gdp-three-approaches"},
   {id:"base-year", term:"Base year", def:"The reference year whose prices are used to value other years’ output (for real GDP), or whose index value is set to 100 (for a price index).", codex:"reading-economic-data"},
   {id:"gdp-per-capita", term:"GDP per person (GDP per capita)", def:"A country’s GDP divided by its population. It shows how much is produced for the average person, but not how it is shared.", codex:"gdp-three-approaches"},
   {id:"physical-capital", term:"Physical capital", def:"Things made by people and used to produce other goods and services, such as machines, buildings, roads, ports and computers.", codex:"sources-of-growth"},
   {id:"diminishing-returns", term:"Diminishing returns", def:"When more of one input is added while the others stay the same, each extra unit adds less output than the one before.", codex:"sources-of-growth"},
   {id:"productivity", term:"Productivity", def:"How much output is produced from a given amount of input. Labor productivity is output per hour worked (or per worker).", codex:"sources-of-growth"},
   {id:"total-factor-productivity", term:"Total factor productivity", def:"The part of output growth not explained by more labor, capital and skills. It mostly reflects better technology and organization.", codex:"sources-of-growth"},
   {id:"business-cycle", term:"Business cycle", def:"The repeated but irregular rise and fall of economic activity around its long-run trend: expansion, peak, contraction and trough.", codex:"business-cycles"},
   {id:"recession", term:"Recession", def:"A broad and lasting fall in economic activity. A common rule of thumb is two quarters in a row of falling real GDP; official dating bodies such as the NBER look at many measures.", codex:"business-cycles"},
   {id:"economic-depression", term:"Depression (economic)", def:"A very deep and long downturn in economic activity, such as the Great Depression of the 1930s. There is no agreed precise definition.", codex:"business-cycles"},
   {id:"labor-force-survey", term:"Labor force survey", def:"A regular household survey that asks people what they did in a reference week, used to measure employment and unemployment under ILO rules.", codex:"measuring-unemployment"},
   {id:"discouraged-worker", term:"Discouraged worker", def:"A person who wants a job and could start, but has stopped looking because they think no work is available. They are outside the labor force, so they are not counted as unemployed.", codex:"measuring-unemployment"},
   {id:"underemployment", term:"Underemployment (time-related)", def:"Working fewer hours than a person wants and is available to work, such as part-time workers who want full-time jobs. They count as employed.", codex:"measuring-unemployment"},
   {id:"frictional-unemployment", term:"Frictional unemployment", def:"Unemployment while people search for a suitable job and employers search for workers, even though jobs are available.", codex:"kinds-of-unemployment"},
   {id:"structural-unemployment", term:"Structural unemployment", def:"Unemployment caused by a lasting mismatch between workers’ skills or location and the jobs available, often after changes in technology, trade or demand.", codex:"kinds-of-unemployment"},
   {id:"cyclical-unemployment", term:"Cyclical unemployment", def:"Unemployment caused by a fall in total spending during a recession. It rises in contractions and falls in expansions.", codex:"kinds-of-unemployment"},
   {id:"natural-rate-of-unemployment", term:"Natural rate of unemployment", def:"The unemployment rate when there is no cyclical unemployment: frictional plus structural. It is estimated, not measured, and changes over time.", codex:"kinds-of-unemployment"},
   {id:"core-inflation", term:"Core inflation", def:"Inflation measured without food and energy prices, which jump up and down a lot. It shows the slower, underlying trend.", codex:"causes-of-inflation"},
   {id:"demand-pull-inflation", term:"Demand-pull inflation", def:"Inflation caused by total spending growing faster than the economy can raise production, so firms raise prices.", codex:"causes-of-inflation"},
   {id:"cost-push-inflation", term:"Cost-push inflation", def:"Inflation caused by rising costs for firms, such as energy, food, imported materials or wages, which they pass on to customers.", codex:"causes-of-inflation"},
   {id:"inflation-expectations", term:"Inflation expectations", def:"What people and firms believe inflation will be in the future. They affect wage demands and price setting today, so they can make inflation happen.", codex:"causes-of-inflation"},
   {id:"wage-price-spiral", term:"Wage-price spiral", def:"A cycle in which rising prices lead workers to ask for higher wages, and higher wages lead firms to raise prices again.", codex:"causes-of-inflation"},
   {id:"aggregate-demand", term:"Aggregate demand", def:"Total spending on a country’s goods and services at each overall price level: consumption + investment + government purchases + net exports.", codex:"ad-as-and-phillips-curve"},
   {id:"aggregate-supply", term:"Aggregate supply", def:"The total amount of goods and services firms are willing to produce at each overall price level. In the long run it depends on labor, capital, skills and technology.", codex:"ad-as-and-phillips-curve"},
   {id:"potential-output", term:"Potential output", def:"The level of real GDP an economy can produce when unemployment is at its natural rate. It is estimated, not measured.", codex:"ad-as-and-phillips-curve"},
   {id:"stagflation", term:"Stagflation", def:"Rising prices together with weak or falling output and high unemployment, often after a bad supply shock such as the oil shocks of the 1970s.", codex:"ad-as-and-phillips-curve"},
   {id:"phillips-curve", term:"Phillips curve", def:"A short-run link between unemployment and inflation: lower unemployment tends to go with higher inflation. Economists debate how stable it is and the role of expectations.", codex:"ad-as-and-phillips-curve"},
   {id:"flash-estimate", term:"Flash estimate", def:"A very early official estimate of an economic figure, published quickly with incomplete data and revised later.", codex:"reading-economic-data"},
   {id:"data-revision", term:"Data revision", def:"A change to an economic figure that was already published, usually because more complete data or better methods became available.", codex:"reading-economic-data"},
   {id:"seasonal-adjustment", term:"Seasonal adjustment", def:"A statistical method that removes the usual seasonal pattern from a data series, so that one month or quarter can be compared with the one before.", codex:"reading-economic-data"},
   {id:"annualized-rate", term:"Annualized rate", def:"A growth rate for a short period expressed as if it continued for a full year. Quarterly growth of 0.5% annualizes to about 2.0%.", codex:"reading-economic-data"}
  ],
  bank:[
   /* ---- Lesson 1 (e2u15-l1) ---- */
   {id:"e2u15-q01", lesson:"e2u15-l1", level:1, q:"Which question belongs to **macroeconomics**?", options:[
     {t:"How fast are prices rising across the whole country?", ok:true, why:"Right. The general rise in prices across an economy, inflation, is one of the three big macroeconomic measures."},
     {t:"How should a bakery price its new cake?", why:"One firm’s pricing choice is a microeconomic question."},
     {t:"Why did the price of rice rise at one market?", why:"One product in one market is microeconomics, even if the product is important."},
     {t:"How many hours should a student work each week during the school year?", why:"One person’s choice about work is microeconomics."}]},
   {id:"e2u15-q02", lesson:"e2u15-l1", level:1, q:"In the simple circular flow, what do households receive in the market for factors of production?", options:[
     {t:"Goods and services such as food and haircuts", why:"Households get goods and services in the goods market, not the factor market."},
     {t:"Income: wages, rent and profits", ok:true, why:"Correct. Households sell their work and rent out land or capital, and receive income in return."},
     {t:"Sales revenue from customers", why:"Sales revenue goes to firms, in the goods market."},
     {t:"New machines for their factories", why:"Machines are bought by firms as investment; households in this simple model own the factors and sell their services."}]},
   {id:"e2u15-q03", lesson:"e2u15-l1", level:2, q:"Which list contains only **injections** into the circular flow?", options:[
     {t:"Saving, taxes and imports", why:"These are the three leakages: money leaving the domestic spending circle."},
     {t:"Investment, taxes and exports", why:"Taxes are a leakage. The matching injection is government spending."},
     {t:"Investment, government spending and exports", ok:true, why:"Right. Each adds spending to the circle: firms buying equipment, the government buying services, and foreign buyers buying exports."},
     {t:"Consumption, saving and investment", why:"Saving is a leakage, and household consumption is part of the main circle, not an injection from outside it."}]},
   {id:"e2u15-q04", lesson:"e2u15-l1", level:2, q:"Invented figures. A country’s households spend 800 billion yen, firms invest 150 billion and the government buys 250 billion of goods and services. Ignoring trade, what is total income from producing these things?", options:[
     {t:"800 billion yen", why:"That is household spending only. Investment and government purchases are also someone’s income."},
     {t:"1,200 billion yen", ok:true, why:"Correct. Total spending is 800 + 150 + 250 = 1,200 billion yen, and every yen spent is someone’s income."},
     {t:"2,400 billion yen", why:"This counts the same money twice. Spending and income are two views of one total."},
     {t:"It cannot be known without wage data", why:"For the whole economy, total income equals total spending on new goods and services, so we can work it out."}]},
   {id:"e2u15-q05", lesson:"e2u15-l1", level:3, q:"During a crisis, Priya’s town hears that a large factory may close. Almost every family decides to save more and spend less at the same time. What does the circular flow suggest could happen to the town’s total income?", options:[
     {t:"It rises, because saving always makes a community richer", why:"Saving helps one family, but if everyone spends less at once, shops and firms earn less and pay out less income."},
     {t:"It falls, because one family’s lower spending is another family’s lower income", ok:true, why:"Right. This is the chain reaction behind Keynes’s paradox of thrift: total spending falls, so incomes fall too."},
     {t:"It stays the same, because the money saved is still in the town, in its banks and homes", why:"Money kept in savings is not spent on local goods, at least at first, so local firms earn less."},
     {t:"It rises, because prices fall and everyone can buy more", why:"Lower spending may push some prices down, but it also cuts jobs and wages. Total income usually falls."}]},
   {id:"e2u15-q06", lesson:"e2u15-l1", level:3, q:"Tomás says: “Imports are a leakage from the circular flow, so a country should stop all imports.” What is the best reply?", options:[
     {t:"He is right: leakages are always harmful", why:"“Leakage” only describes money leaving the domestic circle. Saving is also a leakage, and it pays for investment."},
     {t:"He is right, because a country’s exports are not affected by its imports, so they will continue just as before even if imports stop", why:"Other countries can only buy our exports if they earn money too, often by selling to us. Trade runs both ways."},
     {t:"“Leakage” only means money leaves the domestic circle; imports also bring goods people want, and trade partners buy exports", ok:true, why:"Correct. The word describes a direction of money, not a judgment. Lesson 11 and the trade lessons elsewhere show trade’s gains and costs."},
     {t:"Imports are not part of the circular flow at all", why:"They are: imports are one of the three leakages, money paid to producers abroad."}]},
   /* ---- Lesson 2 (e2u15-l2) ---- */
   {id:"e2u15-q07", lesson:"e2u15-l2", level:1, q:"Why does GDP count only **final** goods and services?", options:[
     {t:"Because intermediate goods are made abroad", why:"Intermediate goods can be made at home or abroad. The reason is to avoid counting them twice."},
     {t:"To avoid counting the same production twice", ok:true, why:"Right. The value of flour is already inside the price of bread, so counting both would double count."},
     {t:"Because final goods are more important for well-being", why:"GDP is not a judgment about importance. It counts final goods to avoid double counting."},
     {t:"Because intermediate goods are not sold for money", why:"They are sold, from one firm to another. That is exactly why they would be counted twice."}]},
   {id:"e2u15-q08", lesson:"e2u15-l2", level:1, q:"In the expenditure approach, what does “investment” (I) mean?", options:[
     {t:"Buying shares and bonds", why:"Financial purchases change ownership but produce nothing new, so they are not counted."},
     {t:"Putting money in a savings account or a pension fund for later years", why:"Saving is not spending on goods; it is a leakage from the circular flow."},
     {t:"Spending on new machines, buildings, software and homes", ok:true, why:"Correct. Investment in GDP means new physical and digital capital that helps produce more later, plus new homes."},
     {t:"Government spending on schools", why:"That is government purchases (G), not investment by firms and households."}]},
   {id:"e2u15-q09", lesson:"e2u15-l2", level:2, q:"Invented figures. A sawmill buys logs for 200 pesos and sells planks for 500 pesos to a furniture maker. The furniture maker sells a table for 900 pesos. What is the furniture maker’s value added?", options:[
     {t:"900 pesos", why:"900 is the table’s price. Value added subtracts what the maker bought from other producers."},
     {t:"400 pesos", ok:true, why:"Right. 900 − 500 = 400 pesos: the value the furniture maker added to the planks."},
     {t:"300 pesos", why:"300 is the sawmill’s value added (500 − 200), not the furniture maker’s."},
     {t:"700 pesos", why:"This subtracts the logs (900 − 200) instead of the planks the furniture maker actually bought."}]},
   {id:"e2u15-q10", lesson:"e2u15-l2", level:2, q:"Invented figures, in billions: C = 700, I = 250, G = 200, X = 150, M = 300. What is GDP?", options:[
     {t:"1,600 billion", why:"This adds imports instead of subtracting them."},
     {t:"1,150 billion", why:"This is C + I + G only. Net exports (150 − 300 = −150) must be added."},
     {t:"1,000 billion", ok:true, why:"Correct. 700 + 250 + 200 + (150 − 300) = 1,150 − 150 = 1,000 billion."},
     {t:"1,300 billion", why:"This adds exports but forgets to subtract imports."}]},
   {id:"e2u15-q11", lesson:"e2u15-l2", level:3, q:"A Korean company opens a phone factory in Vietnam. In the national accounts, which country’s GDP does the factory’s production add to?", options:[
     {t:"Korea’s, because a Korean company owns the factory and its profits", why:"GDP counts production by location, not by owner. Ownership matters for GNI, which counts residents’ income."},
     {t:"Vietnam’s, because the production happens there", ok:true, why:"Right. GDP is production within a country’s borders, whoever owns the firm. Profits sent home to Korea affect GNI, not GDP."},
     {t:"Both countries’ GDP equally", why:"Production is counted once, in the country where it happens."},
     {t:"Neither, until the phones are sold abroad", why:"Production counts when it happens, whether the phones are sold at home, exported or kept in stock."}]},
   {id:"e2u15-q12", lesson:"e2u15-l2", level:3, q:"A government raises pensions by 10 billion pesos this year. A news story says, “This adds 10 billion to GDP.” What is wrong with the claim?", options:[
     {t:"Nothing: all government payments are part of G", why:"G counts government purchases of goods and services. A pension buys nothing, so it is a transfer, not part of G."},
     {t:"Pensions are counted in investment, not GDP", why:"Pensions are not investment either; they are transfers."},
     {t:"A pension is a transfer; GDP rises only by whatever new goods and services are produced when pensioners spend it", ok:true, why:"Correct. The transfer itself produces nothing. Its effect on GDP depends on how much is spent on new domestic output."},
     {t:"Pensions reduce GDP instead, because money paid to pensioners is a leakage from the circular flow of spending and income", why:"Transfers are neither counted in GDP nor subtracted from it. Taxes, not pensions, are the leakage."}]},
   /* ---- Lesson 3 (e2u15-l3) ---- */
   {id:"e2u15-q13", lesson:"e2u15-l3", level:1, q:"What does **real** GDP measure?", options:[
     {t:"Output valued at the prices of the year it was produced", why:"That is nominal GDP, at current prices."},
     {t:"Output valued at the prices of a fixed base year", ok:true, why:"Correct. Fixed prices mean real GDP changes only when the amount produced changes."},
     {t:"GDP after taxes are taken out", why:"Real GDP removes the effect of price changes, not taxes."},
     {t:"GDP converted into US dollars", why:"Converting currencies is a different step. Real GDP is about removing price changes over time."}]},
   {id:"e2u15-q14", lesson:"e2u15-l3", level:1, q:"In the base year, how do nominal GDP and real GDP compare?", options:[
     {t:"Real GDP is always higher", why:"In the base year, both use the same prices, so they are equal."},
     {t:"They are equal", ok:true, why:"Right. Real GDP uses base-year prices, and in the base year those are also the current prices."},
     {t:"Nominal GDP is always higher", why:"Only after prices rise does nominal GDP move above real GDP."},
     {t:"Real GDP is zero", why:"Real GDP in the base year is the value of that year’s output, not zero."}]},
   {id:"e2u15-q15", lesson:"e2u15-l3", level:2, q:"An invented country’s nominal GDP rose 9% last year, and prices rose 4%. What is the best quick estimate of real growth?", options:[
     {t:"About 13%", why:"Adding inflation goes the wrong way. Higher prices explain part of the nominal rise, so take them out."},
     {t:"About 5%", ok:true, why:"Correct. Real growth is roughly nominal growth minus inflation: 9 − 4 = 5%. The exact figure is 1.09 ÷ 1.04 − 1 ≈ 4.8%."},
     {t:"About 9%", why:"9% is nominal growth, which still includes the price rise."},
     {t:"About 2.25%", why:"This divides 9 by 4. Real growth is roughly the difference, not the ratio."}]},
   {id:"e2u15-q16", lesson:"e2u15-l3", level:2, q:"An invented country’s GDP deflator is 150 (base year = 100) and its nominal GDP is 600 billion. What is real GDP?", options:[
     {t:"900 billion", why:"This multiplies by 1.5. To remove price rises, divide."},
     {t:"300 billion", why:"This takes away 50% of 600. Dividing by 1.5 is not the same as subtracting half."},
     {t:"400 billion", ok:true, why:"Right. 600 ÷ 1.5 = 400 billion in base-year prices."},
     {t:"4 billion", why:"This divides by 150 without converting it to 1.5."}]},
   {id:"e2u15-q17", lesson:"e2u15-l3", level:3, q:"Country A reports nominal GDP growth of 25% with inflation of 22%. Country B reports nominal growth of 6% with inflation of 2%. Which grew faster in **real** terms?", options:[
     {t:"Country A, because 25% is much higher than 6%", why:"Nominal growth includes price rises. A’s real growth is only about 1.25 ÷ 1.22 − 1 ≈ 2.5%."},
     {t:"Country B, with real growth of about 3.9% against about 2.5% for A", ok:true, why:"Correct. B: 1.06 ÷ 1.02 − 1 ≈ 3.9%. A: 1.25 ÷ 1.22 − 1 ≈ 2.5%. B produced more extra output."},
     {t:"They grew at the same real rate", why:"Working it out shows B grew faster: about 3.9% against about 2.5%."},
     {t:"It is impossible to compare countries that have such different rates of inflation", why:"Real growth rates remove inflation, which is exactly what makes them comparable."}]},
   {id:"e2u15-q18", lesson:"e2u15-l3", level:3, q:"Mei reads that her country’s statistics office moved its real GDP series to a new, more recent base year. What should she expect?", options:[
     {t:"The level of real GDP may change, while past growth rates usually change only a little", ok:true, why:"Right. A new base year changes the prices used for valuing output, so levels shift. Growth rates usually change only slightly, unless new industries were also added."},
     {t:"The economy has really grown, because rebasing adds output", why:"Rebasing changes how output is measured, not how much was produced."},
     {t:"Nothing at all can change, because quantities are the same", why:"Valuing the same quantities at different prices gives different levels, so figures do change."},
     {t:"Nominal GDP for all of the past years will be rewritten using the new base year’s prices", why:"Nominal GDP is always at the prices of its own year. Rebasing affects the real, constant-price series (and coverage, if new industries are added)."}]},
   /* ---- Lesson 4 (e2u15-l4) ---- */
   {id:"e2u15-q19", lesson:"e2u15-l4", level:1, q:"Why do economists use GDP **per person** to compare living standards?", options:[
     {t:"Because it removes the effect of inflation", why:"Removing inflation is what real GDP does. Per person removes the effect of population size."},
     {t:"Because total GDP is larger in countries with more people, even if each person has little", ok:true, why:"Right. Dividing by population shows how much is produced for the average person."},
     {t:"Because it shows exactly what a typical person in the country earns in a year, after tax", why:"It is an average (mean). The typical (median) person may earn much less."},
     {t:"Because it includes unpaid work", why:"Dividing by population does not add unpaid work. That is still mostly missing."}]},
   {id:"e2u15-q20", lesson:"e2u15-l4", level:1, q:"According to the ILO’s 2018 estimate, roughly what would unpaid care work be worth if valued at a minimum wage?", options:[
     {t:"About 1% of world GDP", why:"Much too low. The ILO’s estimate was about 9%."},
     {t:"About 9% of world GDP", ok:true, why:"Correct. The ILO estimated 16.4 billion hours a day of unpaid care work, worth about 9% of world GDP at a minimum wage."},
     {t:"About 50% of world GDP", why:"Too high for this estimate. The ILO figure was about 9%; other methods give other values."},
     {t:"Nothing, because it is not work", why:"Unpaid care is work: it takes time and produces valuable services. It is left out of GDP because it is not sold."}]},
   {id:"e2u15-q21", lesson:"e2u15-l4", level:2, q:"Five invented workers earn 20, 22, 24, 26 and 158 (thousand pesos a year). Which statement is true?", options:[
     {t:"The mean is 50 and the median is 24", ok:true, why:"Right. Mean = 250 ÷ 5 = 50. Median = the middle value, 24. One very high income pulls the mean far above most workers."},
     {t:"The mean and the median are both 24", why:"The median is 24, but the mean is (20 + 22 + 24 + 26 + 158) ÷ 5 = 50."},
     {t:"The mean is 24 and the median is 50", why:"These are swapped. The median is the middle value; the mean is the total divided by five."},
     {t:"The mean is 158 because it is the largest", why:"The largest value is the maximum, not the mean."}]},
   {id:"e2u15-q22", lesson:"e2u15-l4", level:2, q:"A cleaner is paid to clean an apartment. Later, the owner stops paying and cleans it herself. What happens to measured GDP?", options:[
     {t:"It rises, because she now works more hours", why:"Her unpaid hours are not sold in a market, so GDP does not count them."},
     {t:"It does not change, because exactly the same cleaning is done each week", why:"The cleaning is the same, but GDP only counted it when it was paid."},
     {t:"It falls, because a paid service has become unpaid work", ok:true, why:"Correct. GDP counted the paid service. The same work done without pay is left out, so measured GDP falls."},
     {t:"It is impossible to say", why:"GDP rules are clear: paid services count, unpaid household work does not."}]},
   {id:"e2u15-q23", lesson:"e2u15-l4", level:3, q:"After a big earthquake, an invented country spends heavily on rebuilding, and GDP grows 5% that year. A commentator says, “The earthquake was good for the economy.” What is the best reply?", options:[
     {t:"The commentator is right, because GDP rose", why:"GDP counts the rebuilding, but not the loss of homes and roads. People are not better off than before the earthquake."},
     {t:"GDP counts rebuilding but not the destruction, so a rise does not mean people are better off", ok:true, why:"Right. GDP measures new production in a period. It does not subtract the loss of things that already existed."},
     {t:"GDP must have fallen after such a big earthquake, so the reported 5% growth figure is wrong", why:"Rebuilding is new production, so GDP can rise after a disaster. The issue is what GDP means, not whether the figure is wrong."},
     {t:"Disasters never affect GDP", why:"They do: they can cut production at first and raise it later through rebuilding."}]},
   {id:"e2u15-q24", lesson:"e2u15-l4", level:3, q:"A report compares two countries. Real GDP grew 4% in Country P and 2% in Country Q. P’s population grew 3.5%; Q’s fell 0.5%. Which country’s real GDP **per person** grew faster?", options:[
     {t:"P, because its GDP grew faster", why:"P’s population grew almost as fast as its GDP, so per-person growth was only about 0.5%."},
     {t:"Q, with about 2.5% per person against about 0.5% for P", ok:true, why:"Correct. P: 4 − 3.5 ≈ 0.5%. Q: 2 − (−0.5) ≈ 2.5%. Q’s output is shared among fewer people."},
     {t:"They grew at the same rate per person", why:"Working it out gives about 0.5% for P and 2.5% for Q."},
     {t:"Neither grew, because population growth cancels GDP growth", why:"Only when population grows exactly as fast as GDP does per-person growth stop."}]},
   /* ---- Lesson 5 (e2u15-l5) ---- */
   {id:"e2u15-q25", lesson:"e2u15-l5", level:1, q:"What does the rule of 70 estimate?", options:[
     {t:"The growth rate needed to reach 70% employment", why:"The rule has nothing to do with employment. It estimates doubling time."},
     {t:"How many years it takes for something growing at a steady rate to double", ok:true, why:"Correct. Divide 70 by the yearly growth rate in percent."},
     {t:"How much GDP grows in 70 years", why:"It gives the time to double, not the growth over a fixed period."},
     {t:"The share of a country’s GDP that comes from capital, such as machines and buildings", why:"That is a different question. The rule of 70 is about doubling time."}]},
   {id:"e2u15-q26", lesson:"e2u15-l5", level:1, q:"Which is an example of **human capital**?", options:[
     {t:"A new railway line", why:"A railway is physical capital: a structure made by people."},
     {t:"A nurse’s training and experience", ok:true, why:"Right. Human capital is the knowledge, skills and health of workers."},
     {t:"Oil under the ground", why:"Oil is a natural resource, not human capital."},
     {t:"A factory’s robots", why:"Robots are machines, so they are physical capital."}]},
   {id:"e2u15-q27", lesson:"e2u15-l5", level:2, q:"An invented economy’s GDP per person grows 5% a year. Using the rule of 70, about how long until it doubles?", options:[
     {t:"About 5 years", why:"That would need growth of about 14% a year (70 ÷ 14 = 5)."},
     {t:"About 14 years", ok:true, why:"Correct. 70 ÷ 5 = 14 years."},
     {t:"About 20 years", why:"20 years is 100 ÷ 5, which ignores compounding. Use 70, not 100."},
     {t:"About 35 years", why:"35 years is the doubling time at 2%, not at 5%."}]},
   {id:"e2u15-q28", lesson:"e2u15-l5", level:2, q:"Why did Robert Solow’s growth model predict that growth from adding capital alone would slow down?", options:[
     {t:"Because of diminishing returns: each extra machine adds less when workers and technology stay the same", ok:true, why:"Right. Without new technology, extra capital adds less and less output."},
     {t:"Because machines always break down after a few years, so firms must keep spending to replace the old ones", why:"Machines do wear out, but the key idea in the model is diminishing returns."},
     {t:"Because governments tax investment", why:"Taxes are not the reason in the model. The reason is diminishing returns to capital."},
     {t:"Because population always falls", why:"The model does not assume a falling population."}]},
   {id:"e2u15-q29", lesson:"e2u15-l5", level:3, q:"Kwame compares two invented countries with the same GDP per person today. Country R grows 1.5% a year; Country S grows 3.5% a year. If these rates continue for 40 years, roughly how will they compare?", options:[
     {t:"About the same, because 2 percentage points is a small gap", why:"Compound growth makes small gaps large. S doubles about every 20 years; R about every 47 years."},
     {t:"S will be about 4 times richer than today, R about 1.8 times, so S will be roughly twice as rich as R", ok:true, why:"Correct. 1.035 to the power 40 ≈ 3.96; 1.015 to the power 40 ≈ 1.81. S ends up about 2.2 times as rich as R."},
     {t:"S will be about 80% richer than R, because the gap of 2 points a year × 40 years adds up to about 80%", why:"Adding up yearly gaps ignores compounding. Worked out properly, S ends about 2.2 times as rich as R, that is, about 120% richer."},
     {t:"R will catch up, because slower growth lasts longer", why:"Nothing in the figures suggests R catches up. The faster rate compounds into a widening gap."}]},
   {id:"e2u15-q30", lesson:"e2u15-l5", level:3, q:"A low-income country has received many new machines through aid, but growth stays slow. Investors say they fear their property could be taken and court cases take years. Which explanation from the lesson fits best?", options:[
     {t:"Diminishing returns: the country already has too much capital", why:"A low-income country usually has little capital, so new machines should add a lot. Something else is holding growth back."},
     {t:"Geography: the climate stops machines from working", why:"Nothing in the scenario points to climate. The investors talk about property and courts."},
     {t:"Weak institutions: insecure property rights and slow courts discourage investment", ok:true, why:"Right. Secure property rights and fair, working courts are institutions that encourage people to invest and use capital well."},
     {t:"The rule of 70: the country is growing too fast", why:"The rule of 70 estimates doubling times. It does not explain slow growth."}]},
   /* ---- Lesson 6 (e2u15-l6) ---- */
   {id:"e2u15-q31", lesson:"e2u15-l6", level:1, q:"What is **labor productivity**?", options:[
     {t:"The number of people who have jobs", why:"That is employment. Productivity is about how much each hour of work produces."},
     {t:"Output per hour worked", ok:true, why:"Correct. It is output divided by hours worked. Sometimes it is given per worker."},
     {t:"The total number of hours worked in a year", why:"Hours are the input. Productivity divides output by them."},
     {t:"The wage paid per hour", why:"Wages and productivity are linked over the long run, but they are not the same thing."}]},
   {id:"e2u15-q32", lesson:"e2u15-l6", level:1, q:"Why do economists usually compare output per **hour** rather than per worker?", options:[
     {t:"Because hours worked differ a lot between countries and jobs", ok:true, why:"Right. Per hour compares like with like when some people work part-time or longer weeks."},
     {t:"Because reliable data on the number of workers do not exist in most countries", why:"Worker numbers are widely available. Per hour is chosen because hours differ."},
     {t:"Because per-hour figures are always larger", why:"Size is not the reason. The reason is a fair comparison."},
     {t:"Because only full-time workers are counted", why:"Part-time workers are counted too; that is exactly why hours matter."}]},
   {id:"e2u15-q33", lesson:"e2u15-l6", level:2, q:"A team of 8 cleaners each works 30 hours a week and cleans 480 rooms. What is their productivity?", options:[
     {t:"60 rooms per hour", why:"60 is rooms per cleaner per week (480 ÷ 8). Divide by total hours instead."},
     {t:"16 rooms per hour", why:"16 is 480 ÷ 30, which ignores that 8 people each work 30 hours."},
     {t:"2 rooms per hour", ok:true, why:"Correct. Hours = 8 × 30 = 240. Productivity = 480 ÷ 240 = 2 rooms per hour."},
     {t:"0.5 rooms per hour", why:"This divides hours by rooms. Productivity is output divided by hours."}]},
   {id:"e2u15-q34", lesson:"e2u15-l6", level:2, q:"Which change raises **labor productivity** rather than only total output?", options:[
     {t:"Shops stay open two hours longer every day", why:"Longer hours raise total output, but output per hour stays about the same."},
     {t:"A port installs faster cranes, so the same dock workers load more containers each hour", ok:true, why:"Right. More output from the same hours of work is higher productivity."},
     {t:"The population grows and more people find jobs in the country’s shops, offices and factories", why:"More workers raise total output, not output per hour."},
     {t:"Workers give up a public holiday", why:"An extra working day adds hours, not output per hour."}]},
   {id:"e2u15-q35", lesson:"e2u15-l6", level:3, q:"Over 20 years, an invented country’s average productivity rises fast. Studies show that productivity inside farms and inside factories hardly changed. What is the most likely explanation?", options:[
     {t:"Workers moved from farm work into factory and service jobs that produce more per hour", ok:true, why:"Correct. Changing the mix of jobs raises the average, even with no change inside each activity."},
     {t:"Workers worked much longer hours", why:"Longer hours raise total output, not output per hour."},
     {t:"The statistics must be wrong, because average productivity can’t rise if no sector improves", why:"It can: the average depends on how many people work in each activity."},
     {t:"Prices rose, which raised measured productivity", why:"Productivity is measured with real output, so price rises alone don’t raise it."}]},
   {id:"e2u15-q36", lesson:"e2u15-l6", level:3, q:"Diego says: “AI will make workers more productive, so total employment is sure to fall.” Based on the lesson, what is the most balanced reply?", options:[
     {t:"He is right: higher productivity always means fewer jobs", why:"History shows otherwise. Farms needed far fewer workers, but new jobs appeared elsewhere, and total jobs grew."},
     {t:"In the past, some jobs ended and new ones grew elsewhere, though the change was hard for many; economists disagree about AI", ok:true, why:"Right. This states the historical pattern, the real costs for affected workers, and the open debate."},
     {t:"Productivity has no link to jobs at all", why:"It does: a machine can replace some tasks, so the link is real, even if total jobs have grown over time."},
     {t:"Total employment will certainly rise, so no worker will be affected", why:"Even when total jobs grow, some workers lose jobs and may stay unemployed for a long time."}]},
   /* ---- Lesson 7 (e2u15-l7) ---- */
   {id:"e2u15-q37", lesson:"e2u15-l7", level:1, q:"In the business cycle, what is a **trough**?", options:[
     {t:"The highest point of activity, just before output and jobs begin to fall", why:"That is a peak."},
     {t:"The lowest point of activity, after which an expansion begins", ok:true, why:"Correct. A contraction ends at the trough."},
     {t:"A period of rising output and jobs", why:"That is an expansion."},
     {t:"The long-run trend of GDP", why:"The trend is the smooth path that the cycle moves around."}]},
   {id:"e2u15-q38", lesson:"e2u15-l7", level:1, q:"How does the NBER define a recession?", options:[
     {t:"Two quarters in a row of falling real GDP", why:"That is the common rule of thumb, not the NBER’s definition."},
     {t:"Any single month in which the unemployment rate rises by more than a very small amount", why:"The NBER needs a significant, widespread and lasting decline, not one month’s change in one measure."},
     {t:"A big fall in activity, spread across the economy, that lasts more than a few months", ok:true, why:"Right. This is the NBER’s own wording."},
     {t:"A year in which inflation is above 10%", why:"High inflation is a different problem. A recession is about falling activity."}]},
   {id:"e2u15-q39", lesson:"e2u15-l7", level:2, q:"Quarterly real GDP growth in an invented country: +0.6%, −0.3%, −0.4%, −0.1%, +0.2%. Using the rule of thumb, when was the trough?", options:[
     {t:"The second quarter", why:"The second quarter was the first fall. The trough is the last quarter of falling output."},
     {t:"The fourth quarter", ok:true, why:"Correct. Output fell in the second, third and fourth quarters, then grew again, so the fourth quarter was the lowest point."},
     {t:"The first quarter", why:"The first quarter was the peak: the last quarter before output started falling."},
     {t:"The fifth quarter", why:"In the fifth quarter output grew again, so the expansion had already started."}]},
   {id:"e2u15-q40", lesson:"e2u15-l7", level:2, q:"Why are official recession dates, such as the NBER’s, often announced many months after the event?", options:[
     {t:"Because the committees wait for revised data and evidence from many measures", ok:true, why:"Right. Early figures change, and the committees want to be sure the fall was deep, widespread and lasting."},
     {t:"Because governments must approve the dates first", why:"The NBER is a private research organization; its committee does not need government approval."},
     {t:"Because recessions can only be dated once the next recession begins", why:"They date each turning point once the evidence is clear, usually within months, not years."},
     {t:"Because they use only yearly data", why:"The NBER uses monthly and quarterly data. The delay is about waiting for clear, revised evidence."}]},
   {id:"e2u15-q41", lesson:"e2u15-l7", level:3, q:"In an invented country, the price of imported fuel doubles. Transport and factory costs jump, firms cut production, and real GDP falls for three quarters. What kind of shock started this recession?", options:[
     {t:"A demand shock, because people bought less", why:"People may buy less later, but the trigger was a jump in firms’ costs."},
     {t:"A supply shock, because a key input became much more expensive", ok:true, why:"Right. Higher input costs made firms produce less, like the oil price rises of the 1970s."},
     {t:"A financial crisis, because firms had to pay much more for their fuel", why:"Nothing in the scenario involves banks or lending."},
     {t:"No shock: recessions happen on a fixed schedule", why:"Business cycles are irregular; recessions follow shocks, not a timetable."}]},
   {id:"e2u15-q42", lesson:"e2u15-l7", level:3, q:"Sione finished school during a deep recession and took a part-time job while he looked for full-time work. Ten years later, his earnings are still below those of people who started work in better times. What does this illustrate?", options:[
     {t:"Recessions affect everyone equally and briefly", why:"This case shows the opposite: some people feel effects for many years."},
     {t:"Recessions can hurt some people for years, especially those starting their first job", ok:true, why:"Right. Research in several countries finds that starting work in a recession can lower earnings for years."},
     {t:"Part-time work always raises earnings in the long run", why:"The scenario shows lower earnings, not higher ones."},
     {t:"Recessions only affect GDP and other national totals, not the pay of individual workers", why:"Recessions affect people through lost jobs, fewer hours and lower pay."}]},
   /* ---- Lesson 8 (e2u15-l8) ---- */
   {id:"e2u15-q43", lesson:"e2u15-l8", level:1, q:"Under the ILO rules, which three tests must a person pass to count as unemployed?", options:[
     {t:"No work, looking for work, and able to start soon", ok:true, why:"Correct. All three are needed: without work, actively seeking work, and available."},
     {t:"No work, wanting work, and receiving benefits", why:"Benefits are not part of the ILO definition, and wanting work is not enough without looking."},
     {t:"Under 65, no full-time job, and registered at an office", why:"Part-time work of one hour or more counts as employment, and registration is not required."},
     {t:"No work for at least a year, and looking for work", why:"There is no one-year rule. The tests are no work in the reference week, looking, and available."}]},
   {id:"e2u15-q44", lesson:"e2u15-l8", level:1, q:"The unemployment rate is the number of unemployed people divided by what?", options:[
     {t:"The whole population", why:"Children, retirees and students would make the rate look smaller. The base is the labor force."},
     {t:"The working-age population, ages 15 to 64", why:"That base is used for the participation rate, not the unemployment rate."},
     {t:"The labor force: employed plus unemployed", ok:true, why:"Right. Unemployment rate = unemployed ÷ labor force × 100."},
     {t:"The number of employed people", why:"Dividing by the employed only gives a slightly higher, incorrect figure."}]},
   {id:"e2u15-q45", lesson:"e2u15-l8", level:2, q:"An invented city has 450,000 employed and 50,000 unemployed people. What is its unemployment rate?", options:[
     {t:"About 11.1%", why:"This divides by the employed only (50,000 ÷ 450,000). Use the labor force, 500,000."},
     {t:"10%", ok:true, why:"Correct. Labor force = 500,000. 50,000 ÷ 500,000 × 100 = 10%."},
     {t:"50%", why:"This is not a share of anything in the question. Divide the unemployed by the labor force."},
     {t:"90%", why:"90% is the employed share of the labor force."}]},
   {id:"e2u15-q46", lesson:"e2u15-l8", level:2, q:"Kofi drives a taxi for six hours a week and would like a full-time job. How does the labor force survey classify him?", options:[
     {t:"Unemployed, because he wants more work", why:"He did at least one hour of paid work, so he is employed. Wanting more hours makes him underemployed."},
     {t:"Employed, and also time-related underemployed", ok:true, why:"Right. One hour of paid work counts as employment, and wanting and being able to work more hours is underemployment."},
     {t:"Outside the labor force", why:"He works for pay, so he is in the labor force."},
     {t:"Not counted at all, because taxi work is informal", why:"Informal workers who work for pay are counted as employed in labor force surveys."}]},
   {id:"e2u15-q47", lesson:"e2u15-l8", level:3, q:"In an invented country, 100,000 discouraged workers start looking for work again, but none finds a job yet. What happens to the unemployment rate and the participation rate?", options:[
     {t:"Both fall", why:"People joining the labor force raise participation, not lower it."},
     {t:"Unemployment rate rises; participation rate rises", ok:true, why:"Correct. They now count as unemployed, so the labor force and the number unemployed both grow, and both rates rise."},
     {t:"Unemployment rate falls; participation rate rises", why:"Adding unemployed people to the labor force raises, not lowers, the unemployment rate."},
     {t:"Neither changes, because no one found a job", why:"They move from outside the labor force into the unemployed group, so both rates change."}]},
   {id:"e2u15-q48", lesson:"e2u15-l8", level:3, q:"A low-income country reports 3% unemployment, lower than many rich countries. Most workers are self-employed farmers and street traders without contracts. What is the most careful reading?", options:[
     {t:"The country has a stronger job market than rich countries", why:"Low measured unemployment can hide low-paid informal work and underemployment."},
     {t:"The survey must have been done badly", why:"The figure can be accurate under the ILO rules. The issue is what the rate does and does not measure."},
     {t:"Few people can afford to have no work, so many take informal work; check underemployment and wider measures", ok:true, why:"Right. In economies with much informal work, the unemployment rate says little about the quality of jobs."},
     {t:"Informal workers are counted as unemployed, so the true unemployment rate must be even lower than 3%", why:"Informal workers who work for pay are counted as employed, not unemployed."}]},
   /* ---- Lesson 9 (e2u15-l9) ---- */
   {id:"e2u15-q49", lesson:"e2u15-l9", level:1, q:"Which kind of unemployment is caused by the time workers and employers need to find each other, while jobs are available?", options:[
     {t:"Cyclical", why:"Cyclical unemployment comes from too little total spending in a recession."},
     {t:"Structural", why:"Structural unemployment is a lasting mismatch of skills or place."},
     {t:"Frictional", ok:true, why:"Correct. Frictional unemployment is the time spent searching and matching."},
     {t:"Discouraged", why:"Discouraged workers have stopped looking, so they are outside the labor force, not a kind of unemployment."}]},
   {id:"e2u15-q50", lesson:"e2u15-l9", level:1, q:"The natural rate of unemployment is made up of which kinds?", options:[
     {t:"Frictional and structural", ok:true, why:"Right. The natural rate is the rate with no cyclical unemployment."},
     {t:"Cyclical and frictional", why:"Cyclical unemployment is exactly what the natural rate leaves out."},
     {t:"Only cyclical", why:"The natural rate excludes cyclical unemployment."},
     {t:"Structural and cyclical", why:"The natural rate excludes cyclical unemployment; it includes frictional and structural."}]},
   {id:"e2u15-q51", lesson:"e2u15-l9", level:2, q:"A newspaper’s printing staff lose their jobs as readers move to online news. Which kind of unemployment is this, mainly?", options:[
     {t:"Frictional, because they will find similar jobs quickly", why:"Printing jobs are shrinking for good, so similar jobs are scarce. This is more than a short search."},
     {t:"Structural, because a lasting change in technology and habits removed the jobs", ok:true, why:"Correct. The jobs will not come back when the economy grows, so new skills or moves may be needed."},
     {t:"Cyclical, because newspapers sell fewer copies and fewer adverts during recessions", why:"The cause here is a lasting move to online news, not a temporary fall in spending."},
     {t:"Seasonal, because printing slows in summer", why:"Nothing in the case is about seasons."}]},
   {id:"e2u15-q52", lesson:"e2u15-l9", level:2, q:"Economists estimate an invented country’s natural rate at 5%. The actual rate is 6.2%. About how much cyclical unemployment is there?", options:[
     {t:"11.2 percentage points", why:"This adds the two rates. Cyclical is the part above the natural rate."},
     {t:"6.2 percentage points", why:"6.2% is the whole unemployment rate, which includes frictional and structural unemployment."},
     {t:"1.2 percentage points", ok:true, why:"Right. 6.2 − 5 = 1.2 percentage points, as an estimate."},
     {t:"None, because the natural rate is fixed", why:"The natural rate is an estimate, and the actual rate is above it, so there is some cyclical unemployment."}]},
   {id:"e2u15-q53", lesson:"e2u15-l9", level:3, q:"During a deep recession, a government proposes only retraining programs to cut unemployment. An economist objects. What is her strongest argument?", options:[
     {t:"Most of the new unemployment is cyclical, so the main problem is too little demand, which retraining does not fix", ok:true, why:"Right. Retraining fits structural unemployment. In a recession, many jobs are lost because spending fell, and they return when demand recovers."},
     {t:"Retraining always fails, so it should never be used", why:"The evidence on training is mixed, not always negative. The issue is matching the response to the cause."},
     {t:"Unemployment in recessions is mostly frictional, so nothing needs to be done, as people will soon find new jobs again", why:"Recessions raise cyclical unemployment, not mainly frictional unemployment."},
     {t:"Retraining raises the natural rate", why:"Good training, if anything, lowers structural unemployment. The problem is that it doesn’t address cyclical unemployment."}]},
   {id:"e2u15-q54", lesson:"e2u15-l9", level:3, q:"Two countries debate unemployment benefits. Country N gives long, generous benefits; Country P gives short, small ones. Which statement best reflects the evidence described in the lesson?", options:[
     {t:"Benefits have no effect at all on how long people stay unemployed", why:"Some studies do find that more generous or longer benefits make spells of unemployment a little longer."},
     {t:"Generous benefits always cause high unemployment, so they should be cut", why:"Other studies find the effect is smaller in recessions, and benefits support income and spending. The choice involves trade-offs."},
     {t:"Studies differ: some find longer job search with generous benefits, others small effects; countries weigh income support against search", ok:true, why:"Right. This describes both sides of the evidence and the trade-off without taking a side."},
     {t:"Benefits only affect structural unemployment", why:"Benefits affect people who are unemployed for any reason; the debate is about search time and income support."}]},
   /* ---- Lesson 10 (e2u15-l10) ---- */
   {id:"e2u15-q55", lesson:"e2u15-l10", level:1, q:"What is **inflation**?", options:[
     {t:"A rise in the price of one important product, such as fuel", why:"One price rising is a price change. Inflation is a general rise across many prices."},
     {t:"A general rise in prices across the economy over time", ok:true, why:"Correct. It is usually measured as the yearly percentage change in a price index such as the CPI."},
     {t:"A rise in the amount people earn", why:"Higher wages can feed inflation, but inflation itself is about prices."},
     {t:"A fall in prices over time", why:"That is deflation, the opposite of inflation."}]},
   {id:"e2u15-q56", lesson:"e2u15-l10", level:1, q:"Inflation falls from 6% to 2%. What is happening to prices?", options:[
     {t:"Prices are falling", why:"Falling prices would be deflation, a negative inflation rate."},
     {t:"Prices are still rising, but more slowly", ok:true, why:"Right. This is disinflation: prices rise 2% a year instead of 6%."},
     {t:"Prices are unchanged", why:"Inflation of 2% means prices are still rising, by 2% a year."},
     {t:"Prices are rising faster than before", why:"A lower inflation rate means slower price rises, not faster."}]},
   {id:"e2u15-q57", lesson:"e2u15-l10", level:2, q:"An invented CPI is 150 one year and 159 the next. What is the inflation rate?", options:[
     {t:"9%", why:"9 is the rise in index points. Divide by the starting index, 150."},
     {t:"59%", why:"59 is the rise since the base year (100), not over the last year."},
     {t:"6%", ok:true, why:"Correct. (159 − 150) ÷ 150 × 100 = 6%."},
     {t:"About 5.7%", why:"This divides by the new index (159). Percentage changes divide by the old value."}]},
   {id:"e2u15-q58", lesson:"e2u15-l10", level:2, q:"Why does the CPI give each item a **weight**?", options:[
     {t:"Because heavier goods cost more to transport", why:"“Weight” here means importance in spending, not physical weight."},
     {t:"So that items households spend more on move the index more", ok:true, why:"Right. Weights come from household spending surveys, so rent counts more than salt."},
     {t:"So that every item counts equally", why:"That is the opposite: weights make items count unequally, by their share of spending."},
     {t:"To remove food and energy prices from the index, because they change so often", why:"That describes core inflation. Weights apply to all items in the basket."}]},
   {id:"e2u15-q59", lesson:"e2u15-l10", level:3, q:"After a drought and a rise in world oil prices, an invented country has rising prices and falling output at the same time. What kind of inflation is this mainly?", options:[
     {t:"Demand-pull, because people are spending too much", why:"Falling output does not fit too much spending. The trigger here is higher costs."},
     {t:"Cost-push, because key inputs became more expensive", ok:true, why:"Correct. Higher food and energy costs push prices up and production down at the same time."},
     {t:"Deflation, because output fell in the same period as the drought", why:"Prices are rising, so this is inflation, not deflation."},
     {t:"Hyperinflation, because two shocks came together", why:"Hyperinflation means extremely fast price rises, often over 50% a month. Nothing suggests that here."}]},
   {id:"e2u15-q60", lesson:"e2u15-l10", level:3, q:"Unexpected inflation of 10% hits an invented country. Pedro has cash savings; Grace has a large fixed-interest home loan; Wen receives a pension that is not adjusted for prices. Who is likely to gain, compared with what they expected?", options:[
     {t:"Pedro, because his savings are safe in cash", why:"Cash loses purchasing power when prices rise, so Pedro loses."},
     {t:"Wen, because pensions are steady", why:"A fixed pension buys less when prices rise, so Wen loses."},
     {t:"Grace, because she repays a fixed amount of money that now buys less", ok:true, why:"Right. Unexpected inflation lowers the real value of fixed debts, so borrowers like Grace gain and lenders lose."},
     {t:"All three lose equally", why:"Surprise inflation moves buying power between people. Borrowers with fixed rates can gain."}]},
   /* ---- Lesson 11 (e2u15-l11) ---- */
   {id:"e2u15-q61", lesson:"e2u15-l11", level:1, q:"What is **aggregate demand**?", options:[
     {t:"The demand for one product in one market", why:"That is demand in a single market (Unit 10). Aggregate demand covers the whole economy."},
     {t:"Total spending on a country’s goods and services at each overall price level", ok:true, why:"Correct. It is consumption + investment + government purchases + net exports."},
     {t:"The total amount of goods and services that firms are willing to produce at each price level", why:"That is aggregate supply."},
     {t:"The amount of money in the economy", why:"Money matters for spending, but aggregate demand is total spending on output."}]},
   {id:"e2u15-q62", lesson:"e2u15-l11", level:1, q:"What is **stagflation**?", options:[
     {t:"Falling prices and falling output", why:"Falling prices would be deflation. Stagflation has rising prices."},
     {t:"Rising prices together with weak or falling output and high unemployment", ok:true, why:"Right. It often follows a bad supply shock, such as the oil shocks of the 1970s."},
     {t:"Fast growth with low inflation", why:"That is the opposite of stagflation."},
     {t:"Extremely fast price rises of over 50% a month, with money losing its value", why:"That is hyperinflation."}]},
   {id:"e2u15-q63", lesson:"e2u15-l11", level:2, q:"In an invented country, the government greatly raises spending while factories are already busy. What does the AD/AS model predict?", options:[
     {t:"Output rises a little and inflation rises", ok:true, why:"Correct. Aggregate demand rises; with firms near their limit, much of the extra spending pushes up prices (demand-pull)."},
     {t:"Output falls and inflation falls", why:"More spending raises aggregate demand, so output and prices tend to rise, not fall."},
     {t:"Output falls and inflation rises", why:"That pattern comes from a bad supply shock, not a rise in demand."},
     {t:"Nothing changes, because government spending is not part of demand", why:"Government purchases are one of the four parts of aggregate demand."}]},
   {id:"e2u15-q64", lesson:"e2u15-l11", level:2, q:"What did Phelps and Friedman argue about the Phillips curve in the late 1960s?", options:[
     {t:"That there is a permanent menu of inflation and unemployment to choose from", why:"That was the view they challenged."},
     {t:"That unemployment and inflation are never related", why:"They accepted a short-run link; they denied a lasting trade-off."},
     {t:"That once people expect higher inflation, the trade-off ends in the long run and joblessness returns to its natural rate", ok:true, why:"Right. Expectations adjust, so keeping unemployment below the natural rate brings ever higher inflation."},
     {t:"That supply shocks cannot affect inflation", why:"Their argument was about expectations, not about ruling out supply shocks."}]},
   {id:"e2u15-q65", lesson:"e2u15-l11", level:3, q:"An invented country’s currency falls sharply. Exporters report more orders, while fuel and food imports become much more expensive. What is the most likely combined effect?", options:[
     {t:"Higher demand for exports supports output and jobs, while dearer imports push inflation up", ok:true, why:"Correct. A weaker currency raises aggregate demand through exports and adds cost-push inflation through imports."},
     {t:"Output and inflation both fall", why:"More export orders raise demand, and dearer imports raise prices, so neither is likely to fall."},
     {t:"Only tourists are affected", why:"Exchange rates change the prices of all traded goods and services, including travel."},
     {t:"Inflation falls, because imports cost more and people buy far fewer of them, so total spending drops", why:"Dearer imports raise prices, so they push inflation up, not down."}]},
   {id:"e2u15-q66", lesson:"e2u15-l11", level:3, q:"In one year, an invented country has unemployment rising from 5% to 8% and inflation rising from 3% to 9%. A commentator says, “The Phillips curve proves this cannot happen.” What is the best reply?", options:[
     {t:"The commentator is right, so the data must be wrong", why:"Rising inflation with rising unemployment is possible. It happened in the 1970s."},
     {t:"A bad supply shock or rising expectations can raise both at once; the simple curve fits demand shocks", ok:true, why:"Right. This is stagflation. The simple Phillips curve pattern fits demand shocks, not bad supply shocks."},
     {t:"This must be a demand shock, because inflation rose", why:"A demand rise would lower unemployment. Rising unemployment with rising inflation points to a supply shock or expectations."},
     {t:"The Phillips curve says unemployment and inflation always rise together", why:"The simple curve shows the opposite: lower unemployment with higher inflation."}]},
   /* ---- Lesson 12 (e2u15-l12) ---- */
   {id:"e2u15-q67", lesson:"e2u15-l12", level:1, q:"What is **seasonal adjustment**?", options:[
     {t:"Changing the figures to make the government look good just before an election season, when voters are watching", why:"It is a standard method. It is done the same way every time, and the release notes explain it."},
     {t:"A method that removes the usual seasonal pattern, so one period can be compared with the one before", ok:true, why:"Correct. It removes effects such as holiday shopping or harvest work that repeat every year."},
     {t:"Converting quarterly figures into yearly ones", why:"That is annualizing, a different step."},
     {t:"Updating the base year of an index", why:"That is rebasing, not seasonal adjustment."}]},
   {id:"e2u15-q68", lesson:"e2u15-l12", level:1, q:"Why do statistics offices publish early estimates and then revise them?", options:[
     {t:"Because users want figures quickly, but complete data arrive months later", ok:true, why:"Right. Early estimates use the data available; later vintages add tax records, surveys and trade data."},
     {t:"Because the first figures are only guesses, made before any data at all have arrived", why:"Early estimates use real data, just less complete data."},
     {t:"Because the law requires every figure to change", why:"No such rule exists; figures change when better data arrive."},
     {t:"To hide bad news until later", why:"Release calendars and published revision policies make the process open."}]},
   {id:"e2u15-q69", lesson:"e2u15-l12", level:2, q:"Quarterly real GDP growth is 1% compared with the previous quarter. About what is the annualized rate?", options:[
     {t:"About 1%", why:"That is the quarter-on-quarter rate. Annualizing shows the yearly pace."},
     {t:"About 0.25%", why:"This divides by four; annualizing goes the other way."},
     {t:"About 4.1%", ok:true, why:"Correct. 1.01⁴ − 1 ≈ 0.0406, about 4.1% a year."},
     {t:"About 12%", why:"This multiplies by twelve, as if the figure were monthly."}]},
   {id:"e2u15-q70", lesson:"e2u15-l12", level:2, q:"Inflation rises from 2% to 3%. Which description is accurate?", options:[
     {t:"Inflation rose by 1%", why:"The rise is 1 percentage point. As a percentage of the old rate, it is 50%."},
     {t:"Inflation rose by 1 percentage point, which is a 50% increase in the rate", ok:true, why:"Right. 3 − 2 = 1 point; 1 ÷ 2 × 100 = 50%."},
     {t:"Inflation rose by 3 percentage points, from 2% to 3%, which is a 150% rise in the rate", why:"3% is the new rate, not the change."},
     {t:"Inflation rose by about 33%", why:"This divides by the new rate (3). Percentage changes divide by the old value."}]},
   {id:"e2u15-q71", lesson:"e2u15-l12", level:3, q:"A headline says: “Retail sales soar 25% in December!” The figure compares unadjusted December sales with November’s. What is the most important check?", options:[
     {t:"Is it adjusted for the season, or set against last December? Holiday shopping lifts every December", ok:true, why:"Correct. Without adjustment, the jump may be the normal season, not a boom."},
     {t:"Whether the figure is nominal, because nominal figures are always wrong and should never be reported", why:"Nominal versus real matters, but nominal figures are not wrong. The bigger problem here is the season."},
     {t:"Whether shops were open in November", why:"Shops were open; the issue is the usual holiday pattern."},
     {t:"Nothing: a 25% rise always means a boom", why:"Seasonal patterns can create large swings that repeat every year."}]},
   {id:"e2u15-q72", lesson:"e2u15-l12", level:3, q:"Country A reports GDP growth of “2.0%” for a quarter; Country B reports “0.5%” for the same quarter. A reader says A is growing four times faster. What should the reader check first?", options:[
     {t:"Whether A’s figure is annualized and B’s is quarter-on-quarter: if so, they describe about the same pace", ok:true, why:"Right. 0.5% a quarter annualizes to about 2.0% a year."},
     {t:"Which country has the bigger population", why:"Population matters for per-person growth, but the first question is which kind of rate each figure is."},
     {t:"Which country published first", why:"Release timing does not explain the gap. The comparison type does."},
     {t:"Nothing: different numbers mean different speeds", why:"The same pace can be reported as 0.5% (quarterly) or 2.0% (annualized)."}]}
  ]
});

/* Social Science Primers · Economics primer Unit 12 (e2u16) · Money, banks and government budgets (Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u16", track:"e2", n:12, title:"Money, banks and government budgets", icon:"🏦",
  blurb:"How money works, and how governments raise and spend it, one idea per lesson. Start with what money is and how banks create most of it when they lend. Then work through interest, central banks and their tools, stocks and bonds, and why banks sometimes fail. Finish with taxes, budgets, deficits and debt, the debates about stimulus and austerity, and how taxes and transfers change who gets what. No financial advice: the unit explains how things work.",
  goals:[
    "Explain what money does, how its forms have changed, and what crypto-assets are and are not",
    "Show with a simple balance sheet how bank lending creates deposits, and what limits it",
    "Calculate simple and compound interest and real interest rates, step by step",
    "Describe what central banks do, compare the mandates of several of them, and trace how a change in the policy rate reaches prices",
    "Explain how stocks and bonds work, why banks can fail, and what deposit insurance and capital rules do",
    "Classify taxes, read a government budget and calculate a debt-to-GDP ratio. Present the main debates about debt, stimulus and sharing income fairly"
  ],
  read:[
    {book:"osecon", where:"Chapter 27 “Money and Banking”, Chapter 28 “Monetary Policy and Bank Regulation”, Chapter 30 “Government Budgets and Fiscal Policy” and Chapter 31 “The Impacts of Government Borrowing”", note:"The free companion textbook for this unit. Its examples are mostly from the United States; the lessons add examples from other regions. Read each chapter after the matching lessons."},
    {book:"osecon", where:"Chapter 17 “Financial Markets”, sections 17.1 “How Businesses Raise Financial Capital” and 17.2 “How Households Supply Financial Capital”, and Chapter 15 “Poverty and Economic Inequality”, section 15.5 “Government Policies to Reduce Income Inequality”", note:"For Lessons 6 and 12. Section 17.3 of the same chapter gives personal-finance tips; this unit does not cover personal finance."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What money is and does ===================== */
  {id:"e2u16-l1", title:"What money is and what it does", minutes:70,
   hook:{q:"On the Pacific island of Yap, people used huge stone discs as money. Some were too heavy to move. How could a stone that never moved pay for anything?", options:["It couldn’t: the big stones were only decoration","People broke off small pieces to pay","Everyone agreed who owned each stone, so ownership changed while the stone stayed put","A bank on the island held paper receipts for the stones"], answer:2, reveal:"**Ownership changed, and the stone stayed where it was.** The community remembered who owned each stone. When a stone was used to pay, everyone accepted that it now belonged to someone else. Money works because people trust it and agree on who owns it. This lesson looks at what money does and the forms it has taken, from stones to bank accounts and crypto-assets."},
   goals:[
     "Explain the problem money solves, using the double coincidence of wants",
     "Name and use the three functions of money: medium of exchange, unit of account and store of value",
     "Calculate how inflation reduces what saved money can buy",
     "Describe commodity, fiat and bank-deposit money, and say what crypto-assets are and are not"
   ],
   learn:[
    {h:"The problem money solves", body:[
      {lead:"Imagine a world with no money. Ana grows tomatoes and needs shoes. The shoemaker, Kofi, doesn’t want tomatoes. He wants a haircut."},
      "Without money, Ana must find a person who has shoes **and** wants tomatoes. Economists call this the **double coincidence of wants**: each side must want exactly what the other side has, at the same time. Trading goods directly for goods is called **[[barter]]**.",
      "Barter can work in a small group, but it gets hard fast. Ana might have to trade tomatoes for bread, then bread for a haircut voucher, then the voucher for shoes. Each step takes time and has a risk of failing.",
      "**[[money|Money]]** removes the problem. Ana sells tomatoes to anyone who wants them and gets money. Then she pays Kofi in money. Kofi doesn’t need to want tomatoes. He only needs to trust that other people will accept the money from him later.",
      {key:"Money is anything that people widely accept as payment, because they trust that others will accept it from them too."},
      "Many textbooks tell the story in that order: first barter, then money. Some anthropologists disagree. Caroline Humphrey (1985) and David Graeber, in *Debt: The First 5,000 Years* (2011), argued that no society has been found that ran mainly on barter. Early communities often used credit, gifts and records of who owed what. Barter appears more often when people who already know money lose access to it, for example in a crisis. Either way, the double coincidence problem shows why money is so useful."
    ]},
    {h:"The three jobs of money", body:[
      "Economists usually describe money by what it does. It has three functions.",
      {table:[["Function","What it means","Example"],["[[medium-of-exchange|Medium of exchange]]","People accept it as payment for goods and services","Mei pays 900 yen for lunch"],["[[unit-of-account|Unit of account]]","People use it to state prices and compare values","A bus ticket is 50 rupees; a meal is 300 rupees"],["[[store-of-value|Store of value]]","It keeps buying power over time, so you can spend it later","Tomás keeps 2,000 pesos to pay rent next month"]]},
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-gold" x="120" y="112" width="100" height="56" rx="28" stroke-width="2"/><text x="170" y="145" text-anchor="middle">Money</text><rect class="d-sage" x="8" y="14" width="152" height="70" rx="10" stroke-width="2"/><text x="84" y="42" text-anchor="middle">Medium of</text><text x="84" y="60" text-anchor="middle">exchange</text><text class="s" x="84" y="76" text-anchor="middle">used to pay</text><rect class="d-lup" x="180" y="14" width="152" height="70" rx="10" stroke-width="2"/><text x="256" y="42" text-anchor="middle">Unit of</text><text x="256" y="60" text-anchor="middle">account</text><text class="s" x="256" y="76" text-anchor="middle">used to state prices</text><rect class="d-rose" x="94" y="200" width="152" height="70" rx="10" stroke-width="2"/><text x="170" y="228" text-anchor="middle">Store of</text><text x="170" y="246" text-anchor="middle">value</text><text class="s" x="170" y="262" text-anchor="middle">used to save for later</text><path class="d-ink" d="M140 112L100 86" fill="none" stroke-width="2"/><path class="d-ink" d="M200 112L240 86" fill="none" stroke-width="2"/><path class="d-ink" d="M170 168L170 198" fill="none" stroke-width="2"/></svg>', alt:"A central oval labeled Money has lines to three boxes. Medium of exchange: used to pay. Unit of account: used to state prices. Store of value: used to save for later.", cap:"The three functions of money."},
      "The unit of account saves a great deal of work. With money, each good needs only one price. Without money, every pair of goods needs its own exchange rate: how many tomatoes for one pair of shoes, how many haircuts for one goat, and so on.",
      {ex:"How many prices does a market with 4 goods need without money?\n\nList every pair once:\nbread–fish, bread–rice, bread–soap,\nfish–rice, fish–soap, rice–soap\n= 6 exchange rates\n\nThe short way: n × (n − 1) ÷ 2\n4 × 3 ÷ 2 = 6\n\nWith money: one price per good = 4 prices.\n\nWith 100 goods: 100 × 99 ÷ 2 = 4,950 exchange rates,\nbut only 100 money prices.", label:"Worked example: counting prices", mono:true},
      "Something can do one job well and another badly. A cow in a herding community can be a good store of value and a rough unit of account. But it is a poor medium of exchange: you can’t pay for a cup of tea with a part of a cow."
    ]},
    {h:"When money stops storing value", body:[
      "Money is a good store of value only when prices are fairly stable. **[[inflation|Inflation]]** is a general rise in prices. When prices rise, the same amount of money buys less. You studied how inflation is measured in Unit 11.",
      {ex:"Lucía keeps 10,000 pesos in a drawer for one year. Over the year, prices rise by 5%.\n\nThe notes still say 10,000 pesos.\nBut a basket that cost 10,000 now costs:\n10,000 × 1.05 = 10,500 pesos.\n\nWhat her 10,000 buys, in last year’s prices:\n10,000 ÷ 1.05 = 9,523.81 pesos\n\nShe has lost about 476 pesos of buying power.\nAfter two years at 5%:\n10,000 ÷ 1.05 ÷ 1.05 = 9,070.29 pesos", label:"Worked example: inflation and saved money", mono:true},
      "Notice that you **divide** by 1.05. You don’t subtract 5% of 10,000. The difference is small at low inflation and large at high inflation. At 25% inflation, 200,000 naira buys what 200,000 ÷ 1.25 = 160,000 naira bought a year earlier, not 150,000.",
      "In [[hyperinflation]], money can stop doing all three jobs. Prices change so fast that people stop stating them in the local currency. They switch to a foreign currency, to goods, or to barter. Money that fails as a store of value soon fails as a unit of account and a medium of exchange too."
    ]},
    {h:"From shells and coins to bank accounts", body:[
      "Many things have served as money: shells, salt, cattle, metal, paper and, today, numbers in computers. They fall into a few broad kinds.",
      {list:[
        "**[[commodity-money|Commodity money]]** is a thing with its own use or value, such as gold, silver, salt or cowrie shells. The earliest known coins were made in Lydia, in what is now western Turkey, around the 7th century BCE.",
        "**Representative money** is paper that can be swapped for a fixed amount of gold, silver or another commodity. Paper money was first used widely in China under the Song dynasty, in the 11th century.",
        "**[[fiat-money|Fiat money]]** has value because a government declares it **legal tender** (money the law says must be accepted to pay debts) and people trust it. It can’t be exchanged for gold. The last big link between major currencies and gold ended on 15 August 1971, when the United States stopped exchanging dollars for gold with other governments. Since then, the world’s main currencies have been fiat money.",
        "**Bank deposits** are the money in bank accounts. In 2014 the Bank of England estimated that bank deposits made up 97% of broad money in the United Kingdom; notes and coins were only about 3%. Lesson 2 shows where deposits come from.",
        "**Digital ways to pay** include cards, bank transfers and mobile money, such as M-Pesa, launched in Kenya in 2007. They mostly move bank deposits or similar balances from one account to another."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u16-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text class="s" x="170" y="18" text-anchor="middle">Main forms of money, oldest at the top</text><rect class="d-gold" x="40" y="30" width="260" height="46" rx="10" stroke-width="2"/><text x="170" y="52" text-anchor="middle">Commodity money</text><text class="s" x="170" y="68" text-anchor="middle">shells, salt, gold and silver coins</text><rect class="d-sage" x="40" y="98" width="260" height="46" rx="10" stroke-width="2"/><text x="170" y="120" text-anchor="middle">Representative money</text><text class="s" x="170" y="136" text-anchor="middle">paper you can swap for gold or silver</text><rect class="d-lup" x="40" y="166" width="260" height="46" rx="10" stroke-width="2"/><text x="170" y="188" text-anchor="middle">Fiat money</text><text class="s" x="170" y="204" text-anchor="middle">valued by law and trust, not by gold</text><rect class="d-rose" x="40" y="234" width="260" height="46" rx="10" stroke-width="2"/><text x="170" y="256" text-anchor="middle">Bank deposits</text><text class="s" x="170" y="272" text-anchor="middle">most money today; moved by card or app</text><path class="d-ink" d="M170 77L170 96" fill="none" stroke-width="2" marker-end="url(#e2u16-l1-a)"/><path class="d-ink" d="M170 145L170 164" fill="none" stroke-width="2" marker-end="url(#e2u16-l1-a)"/><path class="d-ink" d="M170 213L170 232" fill="none" stroke-width="2" marker-end="url(#e2u16-l1-a)"/><text class="s" x="170" y="306" text-anchor="middle">Older forms often stay in use beside newer ones.</text></svg>', alt:"Four boxes from top to bottom, joined by arrows. Commodity money: shells, salt, gold and silver coins. Representative money: paper you can swap for gold or silver. Fiat money: valued by law and trust, not by gold. Bank deposits: most money today, moved by card or app. A note says older forms often stay in use.", cap:"A simplified history: the path was different in each region, and forms overlapped."},
      "Fiat money can seem strange. A banknote costs very little to print. It has value because people trust three things. Others will accept it. The government will accept it for taxes. And the central bank will keep its value fairly stable. When that trust breaks, as in hyperinflation, the money stops working."
    ]},
    {h:"Crypto-assets: what they are and are not", body:[
      "**[[crypto-asset|Crypto-assets]]** are digital tokens recorded on a shared database, often a blockchain, that many computers keep and check. No central bank or government issues them. Bitcoin, the first widely known one, began in January 2009. Thousands of others exist today.",
      "Are they money? Use the three functions to check, as many central banks and the IMF do:",
      {list:[
        "**Medium of exchange:** some people and shops accept them, but few prices are paid this way in most countries.",
        "**Unit of account:** very few prices are stated in crypto-assets.",
        "**Store of value:** their prices have often risen or fallen by large amounts within days or weeks, so their buying power is hard to predict."
      ]},
      "Supporters argue that crypto-assets let people pay without relying on banks or governments, and that a fixed supply can protect against inflation. Some also say they can help people in countries with high inflation or few banks to save or to send money abroad. Critics, including many central banks, point to large price swings, fraud and scams, high energy use for some systems, and use in crime. People also disagree about how they should be regulated. Treat claims from both sides with care, and look for the date of any figure.",
      {list:[
        "**[[stablecoin|Stablecoins]]** are crypto-assets designed to keep a fixed value against a currency, such as one US dollar, usually by holding reserves. They are only as safe as those reserves and the rules around them.",
        "**[[central-bank-digital-currency|Central bank digital currencies]] (CBDCs)** are different: they are digital money issued by a central bank, so they are fiat money in digital form. The Bahamas launched one in October 2020 and Nigeria launched the eNaira in October 2021. Many other central banks are studying or testing them.",
        "**Rules change often.** For example, the European Union’s Markets in Crypto-Assets Regulation has applied since 30 December 2024 (its rules for stablecoins since June 2024). Firms that were already working before then could continue under national rules until 1 July 2026 at the latest. El Salvador made bitcoin legal tender in September 2021; in early 2025 it changed the law so that businesses no longer have to accept it."
      ]},
      {warn:"This lesson explains how crypto-assets work. It doesn’t suggest buying, selling or avoiding them."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Money has value because it is backed by gold.","Today’s main currencies are fiat money. Their value rests on trust, law and the central bank’s policy."],["Most money is notes and coins.","Most money is bank deposits: about 97% of broad money in the UK in 2014."],["If you keep money safe, it keeps its value.","Inflation reduces what each unit can buy, even if the number of notes stays the same."],["Crypto-assets and central bank digital currencies are the same thing.","A CBDC is issued by a central bank. Crypto-assets are issued by private networks or companies."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["money","barter","medium-of-exchange","unit-of-account","store-of-value","commodity-money","fiat-money","crypto-asset","stablecoin","central-bank-digital-currency"]}
    ]}
   ],
   try:[
    {id:"e2u16-l1-x1", after:0, type:"mcq", q:"Hiroshi repairs bicycles and wants fresh fish. The fisher, Sione, has a working bicycle and wants his roof fixed. Why is barter hard here?", options:[
      {t:"There is no double coincidence of wants: Sione doesn’t want what Hiroshi offers.", ok:true, why:"Right. Hiroshi offers bicycle repairs, but Sione wants roof repairs. A direct swap fails, so Hiroshi must find a chain of trades. Money would let him sell repairs to anyone and pay Sione in money."},
      {t:"Fish is not valuable enough to be traded.", why:"Fish is valuable to Hiroshi. The problem is that the two people don’t want each other’s goods."},
      {t:"Barter is against the law in most places.", why:"Barter is legal almost everywhere. The difficulty is practical: matching what each side wants."},
      {t:"Sione has no unit of account, so he can’t put any price on the fish he catches.", why:"A missing unit of account makes comparing values harder. But the main problem here is that Sione doesn’t want bicycle repairs at all."}
    ]},
    {id:"e2u16-l1-x2", after:1, type:"sort", q:"Which function of money does each example show most clearly?", buckets:["Medium of exchange","Unit of account","Store of value"], items:[
      {t:"Fatima pays 1,500 naira for a taxi ride.", b:0, why:"She uses money to pay for a service: a medium of exchange."},
      {t:"A menu lists every dish in euros.", b:1, why:"Stating prices in one unit lets people compare them: a unit of account."},
      {t:"Dmitri keeps part of his wages to pay for a course next year.", b:2, why:"He holds money now to spend later: a store of value."},
      {t:"A company reports its yearly sales in rupees.", b:1, why:"Money is used to measure and compare values, even though nothing is being paid."},
      {t:"Hana sends 3,000 yen to a friend to pay back a lunch.", b:0, why:"She settles a debt with money: a medium of exchange."},
      {t:"A grandmother puts aside banknotes for a grandchild’s wedding.", b:2, why:"The money carries buying power into the future: a store of value."}
    ]},
    {id:"e2u16-l1-x3", after:1, type:"number", q:"A village market without money trades 10 different goods. Every pair of goods needs its own exchange rate. How many exchange rates are there?", answer:45, tol:0, unit:"exchange rates", why:"Each good pairs with every other good once: n × (n − 1) ÷ 2 = 10 × 9 ÷ 2 = **45**. With money, the market needs only 10 prices, one per good.", wrongs:[
      {v:90, tol:0, why:"90 is 10 × 9, which counts each pair twice (bread–fish and fish–bread). Divide by 2."},
      {v:10, tol:0, why:"10 is the number of prices **with** money. Without money, each pair of goods needs its own rate."},
      {v:100, tol:0, why:"100 is 10 × 10. It counts each good paired with itself and each pair twice."}
    ], hint2:"Number of goods × (number of goods − 1) ÷ 2."},
    {id:"e2u16-l1-x4", after:2, type:"number", q:"Kwame keeps 50,000 naira in cash for one year. Over that year, prices rise by 20%. In last year’s prices, how much can his 50,000 naira buy now? Round to the nearest naira.", answer:41667, tol:1, unit:"naira", why:"Divide by 1 plus the inflation rate: 50,000 ÷ 1.20 = **41,667 naira** (rounded). The notes still say 50,000, but they buy what 41,667 bought a year ago.", wrongs:[
      {v:40000, tol:1, why:"40,000 is 50,000 minus 20% of 50,000. That subtracts the price rise from the money. Prices went up by 20%, so divide by 1.20 instead."},
      {v:60000, tol:1, why:"60,000 is what the same basket now costs (50,000 × 1.20). The question asks what his 50,000 can buy in last year’s prices."},
      {v:50000, tol:1, why:"The number of naira hasn’t changed, but each naira buys less. Divide by 1.20 to find the buying power."}
    ], hint2:"Amount ÷ (1 + inflation rate as a decimal)."},
    {id:"e2u16-l1-x5", after:3, type:"match", q:"Match each kind of money to the example.", pairs:[
      ["Commodity money","Silver coins valued for the metal in them","The coin’s value comes from the commodity itself."],
      ["Representative money","A paper note that a bank promises to swap for a fixed weight of gold","The paper represents a claim on a commodity."],
      ["Fiat money","Today’s euro banknotes","They can’t be swapped for gold; law and trust give them value."],
      ["Bank deposit money","The balance in a checking account, spent with a card","Most money today is this kind of bank balance."],
      ["Central bank digital currency","The Bahamas’ Sand Dollar","Digital money issued directly by a central bank."]
    ]},
    {id:"e2u16-l1-x6", after:4, type:"mcq", q:"Which statement about crypto-assets matches this lesson?", options:[
      {t:"Their prices have often swung widely, so they are a poor unit of account in most places.", ok:true, why:"Correct. Large and fast price changes make it hard to state other prices in them, and few prices are stated that way."},
      {t:"They are issued by central banks, like the eNaira.", why:"The eNaira is a central bank digital currency. Crypto-assets such as bitcoin are not issued by any central bank."},
      {t:"Economists agree that they will replace national currencies.", why:"There is no such agreement. Supporters and critics disagree sharply, and rules differ between countries."},
      {t:"A stablecoin can never lose value, because it is linked to the US dollar by the firm that issues it.", why:"A stablecoin is only as safe as the reserves and rules behind it. If the reserves are weak, it can lose its link."}
    ]},
    {id:"e2u16-l1-x7", after:4, type:"explain", q:"A banknote costs very little to print. Explain why people still accept fiat money as payment, and what can make it stop working as money.", size:"3–4 sentences", model:"Fiat money has value because people trust it. They expect others to accept it, the government to take it for taxes, and the central bank to keep its value fairly stable. Its value doesn’t come from gold or from the paper. If trust collapses, for example in hyperinflation, the money no longer keeps its value. People then stop using it to save, to state prices and finally to pay, and they switch to a foreign currency or to goods.", points:["Says fiat money’s value rests on trust and acceptance, not on gold or paper", "Mentions the role of the government or central bank", "Explains that losing value (inflation or hyperinflation) breaks trust", "Links this to money failing at its functions"]}
   ],
   apply:{
    intro:"Look at how money works around you. Don’t write down or share account numbers, balances or other private financial details.",
    tasks:[
     {t:"Spot the three functions in one day", how:[
       "During one ordinary day, notice three moments when money is used. You can use your own day or watch a shop or market.",
       "For each moment, write which function it shows most. Paying is the medium of exchange. Stating a price is the unit of account. Keeping money for later is the store of value.",
       "Note one place where something other than your national currency is used, for example a foreign currency, points or vouchers. Which functions does it do well or badly?"
     ], write:"Moment 1… function… Moment 2… function… Moment 3… function… Something else used as money…"},
     {t:"Read your central bank’s page on money", how:[
       "Find the official website of the central bank that issues your country’s currency (or a currency you use).",
       "Find its page about banknotes, payments or digital currency.",
       "Note who issues the notes, whether the bank is studying a central bank digital currency, and the date of the page."
     ], write:"Central bank… Who issues notes… Anything on digital currency… Date of the page…"}
    ],
    proof:"A note with three money moments, each labeled by function. Add one example of something else used as money. Add what your central bank says about notes or digital currency, with the date."
   },
   read:[
    {book:"osecon", where:"Chapter 27 “Money and Banking”, section 27.1 “Defining Money by Its Functions”", note:"Read it after this lesson. It uses US examples and adds the idea of a “standard of deferred payment”."}
   ]
  },
  /* ===================== LESSON 2 · Banks and money creation ===================== */
  {id:"e2u16-l2", title:"Banks: deposits, loans and how lending creates money", minutes:75,
   hook:{q:"A bank lends Amara 500,000 naira to expand her bakery. The money appears in her account the same day. Where did it come from?", options:["From other customers’ savings, which the bank moved into her account","From banknotes stored in the bank’s vault","The bank created it: it wrote a new deposit into her account when it made the loan","From the government’s budget"], answer:2, reveal:"**The bank created it.** When a bank makes a loan, it adds the same amount to the borrower’s account as a new deposit. No one else’s balance goes down. The Bank of England explained this in a well-known 2014 article. This lesson shows how it works with a simple balance sheet, and what stops banks from creating money without limit."},
   goals:[
     "Read a simple bank balance sheet: assets, liabilities and capital",
     "Show with a balance sheet how a new loan creates a new deposit, and how repaying a loan removes money",
     "Compare the textbook “money multiplier” story with the Bank of England’s 2014 explanation",
     "Name the main limits on how much banks lend"
   ],
   learn:[
    {h:"What a commercial bank does", body:[
      {lead:"A [[commercial-bank|commercial bank]] is an ordinary bank that serves households and businesses. It keeps deposits, makes loans and moves payments."},
      "Credit unions, building societies and cooperative banks do similar work, though they are owned differently. In this lesson, “bank” means any of them.",
      "Banks make most of their income from a gap. They pay a low rate of interest on deposits, or none, and charge a higher rate on loans. The difference covers their costs, their losses on loans that are never repaid, and their profit.",
      "Not every lender is a bank. Microfinance institutions, for example, make small loans to people with few assets, often in low-income areas (see [[microfinance]]). Mobile-money providers such as M-Pesa let people store and send money by phone. In most countries, mobile-money providers must keep their customers’ balances in ordinary bank accounts, so they don’t create money by lending in the way banks do. The rules differ between countries.",
      "Banks also do **maturity transformation**. Deposits can be taken out at any time, but loans are often repaid over many years. This is useful: savers can get their money quickly while borrowers get long loans. But it also creates a risk. If too many depositors want their money at once, the bank can run short. Lesson 7 returns to this."
    ]},
    {h:"Reading a balance sheet", body:[
      "A **balance sheet** lists what a bank owns and what it owes. It has two sides, and they always balance.",
      {list:[
        "**Assets** are what the bank owns or is owed: loans to customers, bonds and **[[bank-reserves|reserves]]**. Reserves are the bank’s own deposits at the central bank, plus cash in its vaults.",
        "**Liabilities** are what the bank owes: above all, customers’ deposits. Your deposit is an asset for you and a debt (an IOU) of the bank to you.",
        "**Capital** (also called equity) is the owners’ stake: assets minus liabilities. It absorbs losses before depositors are hurt."
      ]},
      {ex:"Harbor Bank (invented), in naira:\n\nASSETS                 LIABILITIES AND CAPITAL\nLoans       800,000    Deposits      900,000\nReserves    200,000    Capital       100,000\nTotal     1,000,000    Total       1,000,000\n\nCheck: assets 1,000,000 = deposits 900,000 + capital 100,000.", label:"Worked example: a simple balance sheet", mono:true},
      {tip:"The two sides must always be equal. If a change adds to one side, it must add the same amount to the other side, or move value within one side."}
    ]},
    {h:"How a loan creates a deposit", body:[
      "Now Harbor Bank lends Amara 500,000 naira. It doesn’t take the money from anyone’s account. It makes two entries at the same time:",
      {ex:"Harbor Bank after the loan:\n\nASSETS                 LIABILITIES AND CAPITAL\nLoans     1,300,000    Deposits    1,400,000\n  (+500,000 to Amara)    (+500,000 for Amara)\nReserves    200,000    Capital       100,000\nTotal     1,500,000    Total       1,500,000\n\nDeposits before: 900,000. After: 1,400,000.\nNew money in the economy: 500,000 naira.", label:"Worked example: the loan creates a deposit", mono:true},
      "Amara owes the bank 500,000 (an asset for the bank). The bank owes Amara a deposit of 500,000 (a liability for the bank). Deposits are money, so the amount of money has grown by 500,000 naira. This is **[[money-creation|money creation]]** by a commercial bank.",
      "In 2014 the Bank of England published “Money creation in the modern economy” by Michael McLeay, Amar Radia and Ryland Thomas. It said that most money in the modern economy is created by commercial banks making loans. It also said that banks don’t simply lend out deposits that savers have placed with them.",
      "The process works in reverse too. When Amara repays 100,000 naira, the bank takes 100,000 from her deposit and reduces her loan by 100,000. Both sides shrink, and 100,000 naira of money disappears. **Repaying a loan destroys money.**",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="e2u16-l2-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="70" y="10" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="34" text-anchor="middle">1. Bank makes a loan</text><text class="s" x="170" y="52" text-anchor="middle">Amara’s loan: 500,000</text><rect class="d-sage" x="70" y="96" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="120" text-anchor="middle">2. New deposit appears</text><text class="s" x="170" y="138" text-anchor="middle">Amara’s account: +500,000</text><rect class="d-lup" x="70" y="182" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="206" text-anchor="middle">3. She pays a builder</text><text class="s" x="170" y="224" text-anchor="middle">deposit moves to his bank</text><rect class="d-rose" x="70" y="268" width="200" height="54" rx="10" stroke-width="2"/><text x="170" y="292" text-anchor="middle">4. She repays the loan</text><text class="s" x="170" y="310" text-anchor="middle">deposit and loan both shrink</text><path class="d-ink" d="M170 65L170 94" fill="none" stroke-width="2" marker-end="url(#e2u16-l2-a)"/><path class="d-ink" d="M170 151L170 180" fill="none" stroke-width="2" marker-end="url(#e2u16-l2-a)"/><path class="d-ink" d="M170 237L170 266" fill="none" stroke-width="2" marker-end="url(#e2u16-l2-a)"/><text class="s" x="170" y="346" text-anchor="middle">Steps 1–2 create money; step 4 destroys it.</text></svg>', alt:"Four boxes from top to bottom joined by arrows. 1. Bank makes a loan: Amara’s loan 500,000. 2. New deposit appears: Amara’s account plus 500,000. 3. She pays a builder: the deposit moves to his bank. 4. She repays the loan: deposit and loan both shrink. A note says steps 1 and 2 create money and step 4 destroys it.", cap:"A loan creates a deposit. Spending moves it. Repayment removes it."},
      "When Amara pays her builder, Bayo, who banks elsewhere, the deposit moves to Bayo’s bank. Harbor Bank must then send reserves to Bayo’s bank to settle the payment. Every day, payments flow both ways between banks, so most of them cancel out. But a bank that lends much faster than its rivals will keep losing reserves. That is one limit on lending."
    ]},
    {h:"The textbook story and the 2014 explanation", body:[
      "Many textbooks, including the OpenStax book for this unit, teach the **money multiplier**. In that story, the central bank decides how many reserves exist. Banks must keep a fixed share of deposits as reserves (the reserve requirement) and lend out the rest. The lent money is deposited again, part of it is lent again, and so on.",
      {ex:"Textbook money multiplier:\n\nmultiplier = 1 ÷ reserve requirement.\n\nReserve requirement 10%: 1 ÷ 0.10 = 10.\nReserve requirement 20%: 1 ÷ 0.20 = 5.\n\nIn this story, 1 million in new reserves could\nbecome at most 10 million (at 10%) in deposits.", label:"Worked example: the multiplier as textbooks show it", mono:true},
      "The Bank of England’s 2014 article said this story gets the order wrong. In practice, banks decide on loans first, based on profit and risk. In normal times the central bank doesn’t fix the amount of reserves; it sets an interest rate and supplies the reserves banks need at that rate. Some countries now have no reserve requirement at all: the United Kingdom has none, and the US Federal Reserve set its requirement to zero in March 2020.",
      "Central banks also count money in different ways. **Narrow money** usually means notes, coins and deposits that can be spent at once. **Broad money** adds savings deposits and similar accounts. The exact measures, often called M1, M2 or M3, are defined differently in each country. Check the definition before you compare two countries.",
      "Most central banks now describe money creation the 2014 way. The multiplier is still useful as a classroom model of how deposits can spread through the banking system, so it remains in many textbooks. When you read about it, remember that it is a simplified model."
    ]},
    {h:"What limits bank lending", body:[
      "If a bank can create money by lending, why doesn’t it lend without limit? The 2014 article and later central bank explanations give several reasons.",
      {table:[["Limit","How it works"],["Profit and competition","A bank must earn more on a loan than it costs. Other banks compete for the same good borrowers."],["Risk","Borrowers may not repay. Losses reduce the bank’s capital."],["Borrowers’ demand","People and firms must want to borrow at the rate offered."],["Rules","Rules require a cushion of capital and enough assets that are easy to sell (Lesson 7)."],["Monetary policy","The central bank’s interest rate changes the cost of borrowing for everyone (Lessons 4 and 5). The 2014 article called this the ultimate limit."]]},
      {h:"Your turn"},
      "Look again at Harbor Bank after the loan. Its capital stayed at 100,000, but its loans grew from 800,000 to 1,300,000. In your notes, work out capital as a percentage of loans, before and after. What does this suggest about the risk the bank now carries? The answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn.** Before: 100,000 ÷ 800,000 × 100 = **12.5%**. After: 100,000 ÷ 1,300,000 × 100 = about **7.7%**. The bank now has a thinner cushion: smaller losses would use up its capital. This is why rules limit how far lending can grow compared with capital (Lesson 7).",
      {table:[["Misconception","Closer to the truth"],["Banks lend out the savings people deposit.","Most new loans create new deposits. Banks don’t take money from savers’ accounts to make a loan."],["Only the central bank creates money.","The central bank creates notes and reserves, but commercial banks create most money, as deposits, when they lend."],["Banks can create unlimited money.","Profit, risk, borrowers’ demand, rules and the central bank’s interest rate all limit lending."],["Repaying a loan moves money back to the bank’s vault.","Repaying a loan removes the deposit and the loan together. The money no longer exists."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["commercial-bank","bank-reserves","money-creation","money"]}
    ]}
   ],
   try:[
    {id:"e2u16-l2-x1", after:1, type:"mcq", q:"On a bank’s balance sheet, where does a customer’s deposit appear?", options:[
      {t:"As a liability of the bank", ok:true, why:"Correct. The bank owes the deposit to the customer, so for the bank it is a debt. For the customer, it is an asset."},
      {t:"As an asset of the bank", why:"The deposit belongs to the customer. The bank owes it, so it is a liability for the bank."},
      {t:"As part of the bank’s capital", why:"Capital is the owners’ stake: assets minus liabilities. Deposits are owed to customers."},
      {t:"As reserves at the central bank", why:"Reserves are an asset the bank holds at the central bank. Customers’ deposits are on the other side."}
    ]},
    {id:"e2u16-l2-x2", after:2, type:"number", q:"A bank has customer deposits of 2,000,000 rupees. It then lends 300,000 rupees to Priya’s shop and credits her account. No other change happens. What are the bank’s total deposits now?", answer:2300000, tol:0, unit:"rupees", why:"The loan creates a new deposit of the same size: 2,000,000 + 300,000 = **2,300,000 rupees**. No other customer’s balance falls.", wrongs:[
      {v:2000000, tol:0, why:"That assumes the loan was taken from other deposits. In fact the bank wrote a new deposit for Priya, so total deposits rose."},
      {v:1700000, tol:0, why:"That subtracts the loan from deposits, as if savers lost money. A loan adds a deposit; it doesn’t remove one."},
      {v:300000, tol:0, why:"300,000 is only the new deposit. Add it to the deposits that were already there."}
    ], hint2:"A new loan adds the same amount to the borrower’s deposit."},
    {id:"e2u16-l2-x3", after:2, type:"sort", q:"Does each event create money, destroy money, or neither? (Money here means bank deposits plus notes and coins held by the public.)", buckets:["Creates money","Destroys money","Neither"], items:[
      {t:"A bank gives Lucía a new car loan and credits her account.", b:0, why:"The loan creates a new deposit."},
      {t:"Kenji repays the last 50,000 yen of his loan.", b:1, why:"Repayment removes the deposit and the loan together."},
      {t:"Fatima pays her landlord by bank transfer.", b:2, why:"The deposit moves from Fatima to the landlord. The total stays the same."},
      {t:"Dmitri takes 200 euros in cash from a cash machine.", b:2, why:"His deposit falls and his cash rises by the same amount. The form of money changes, not the total."},
      {t:"A bank approves a business loan and credits the firm’s account.", b:0, why:"Like any new loan, it creates a deposit."},
      {t:"A company pays back an overdraft in full.", b:1, why:"Paying back borrowing removes money, just like repaying a loan."}
    ]},
    {id:"e2u16-l2-x4", after:3, type:"number", q:"In the textbook money multiplier model, banks must keep 20% of deposits as reserves. What is the money multiplier?", answer:5, tol:0, unit:"", why:"Multiplier = 1 ÷ reserve requirement = 1 ÷ 0.20 = **5**. Remember that this is a simplified classroom model: the Bank of England’s 2014 article said lending decisions usually come first.", wrongs:[
      {v:20, tol:0, why:"20 is the reserve requirement in percent. The multiplier is 1 divided by the requirement as a decimal: 1 ÷ 0.20."},
      {v:0.2, tol:0, why:"0.2 is the requirement itself. The multiplier is its inverse: 1 ÷ 0.2 = 5."},
      {v:80, tol:0, why:"80% is the share that the model says banks lend out. The multiplier is 1 ÷ 0.20."}
    ], hint2:"1 ÷ (reserve requirement as a decimal)."},
    {id:"e2u16-l2-x5", after:3, type:"mcq", q:"According to the Bank of England’s 2014 article, what is the main problem with the textbook money multiplier story?", options:[
      {t:"It gets the order wrong: banks usually decide on loans first, and the central bank supplies reserves at its chosen interest rate.", ok:true, why:"Right. In normal times the central bank sets a price (the interest rate), not a fixed amount of reserves."},
      {t:"It says banks create money, but in fact only central banks do.", why:"The 2014 article says the opposite: commercial banks create most money when they lend."},
      {t:"It ignores banknotes, which are most of the money supply.", why:"Banknotes and coins were only about 3% of broad money in the UK in 2014."},
      {t:"Its arithmetic is wrong: the multiplier should be the reserve requirement times 10.", why:"The arithmetic (1 ÷ requirement) is correct inside the model. The problem is how well the model describes real banks."}
    ]},
    {id:"e2u16-l2-x6", after:4, type:"match", q:"Match each limit on bank lending to the example.", pairs:[
      ["Profit and competition","A rival bank offers small firms a lower rate, so Harbor Bank wins fewer customers","Banks must lend at a rate that is both profitable and competitive."],
      ["Risk","Several farm loans go unpaid after a drought, reducing the bank’s capital","Expected losses make banks more careful."],
      ["Borrowers’ demand","Families delay buying homes because they worry about their jobs","A bank can’t lend if people don’t want to borrow."],
      ["Rules","The regulator requires more capital for each loan","Capital rules limit lending compared with capital."],
      ["Monetary policy","The central bank raises its interest rate, and loan rates rise","A higher policy rate makes borrowing more expensive across the economy."]
    ]},
    {id:"e2u16-l2-x7", after:4, type:"explain", q:"A friend says: “When I take a loan, the bank is lending me other people’s savings.” Explain to your friend what happens on the bank’s balance sheet, and why the bank still can’t lend without limit.", size:"3–5 sentences", model:"When the bank makes the loan, it adds the loan to its assets. It also adds the same amount to your account as a new deposit, which is a liability. No saver’s balance goes down, so new money has been created. When you repay, the loan and the deposit both shrink and that money disappears. The bank still faces limits. It must lend at a profit against competitors, and it bears the risk that borrowers don’t repay. It must meet capital and liquidity rules. And the central bank’s interest rate affects how much people want to borrow.", points:["Says the loan is added to assets and a new deposit to liabilities", "States that no one else’s savings are reduced, so money is created", "Mentions that repayment destroys money", "Names at least two limits on lending"]}
   ],
   apply:{
    intro:"See how banks describe their own work. Don’t share any account details, and don’t apply for anything.",
    tasks:[
     {t:"Find money creation in a central bank’s own words", how:[
       "Search a central bank website for an explainer on how money is created. The Bank of England’s 2014 article is one example; many central banks have similar pages.",
       "Find one sentence that says who creates most money, and one that names a limit on it.",
       "Copy both sentences into your notes with the page title and date."
     ], write:"Central bank and page title… Who creates most money… A limit on it… Date…"},
     {t:"Read a bank’s balance sheet headline numbers", how:[
       "Choose any large bank that publishes an annual report (most do, free, on their websites).",
       "Find the balance sheet. Note the totals for loans to customers, customer deposits and total equity (capital).",
       "Work out equity as a percentage of total assets. You don’t need to understand every line: the goal is to see the shape."
     ], write:"Bank and year… Loans… Deposits… Equity… Equity as % of total assets…"}
    ],
    proof:"Two sentences from a central bank about money creation, with the source. The main balance sheet totals of one bank, with its equity as a share of total assets."
   },
   read:[
    {book:"osecon", where:"Chapter 27 “Money and Banking”, sections 27.3 “The Role of Banks” and 27.4 “How Banks Create Money”", note:"Section 27.4 teaches the money multiplier. Read it with this lesson’s comparison in mind."}
   ]
  },
  /* ===================== LESSON 3 · Interest rates ===================== */
  {id:"e2u16-l3", title:"Interest rates: simple, compound, nominal and real", minutes:75,
   hook:{q:"A bank pays 3% interest a year on savings, and prices rise by 7% that year. What happens to the buying power of the saved money?", options:["It grows by 3%","It grows by 10%","It stays the same","It falls by about 4%"], answer:3, reveal:"**It falls by about 4%.** The account grows by 3%, but prices grow by 7%, so the money buys less than before. The 3% is the **nominal** rate; after inflation, the **real** rate is about −4%. This lesson works through simple and compound interest step by step, then nominal and real rates."},
   goals:[
     "Explain what an interest rate is, from the borrower’s and the lender’s side",
     "Calculate simple and compound interest step by step",
     "Calculate a real interest rate from a nominal rate and inflation, with the quick and the exact method",
     "Explain why different loans have different interest rates"
   ],
   learn:[
    {h:"What interest is", body:[
      {lead:"An [[interest-rate|interest rate]] is the price of borrowing money, stated as a percentage of the amount borrowed, per year."},
      "For a borrower, interest is a cost: you pay it for using someone else’s money now. For a lender or saver, it is a reward: you receive it for giving up the use of your money for a while.",
      "Why should waiting earn a reward? In Unit 9 you met the idea that people usually value money now more than the same money later ([[discounting]]). The lender also takes a risk that the money won’t come back, and inflation may reduce what the money buys. Interest pays for all three: waiting, risk and expected inflation.",
      "Interest rates connect almost everything in this unit. Banks earn the gap between loan and deposit rates (Lesson 2). Central banks steer the economy by changing a key interest rate (Lessons 4 and 5). Bond prices move when interest rates move (Lesson 6). And governments pay interest on their debt (Lessons 9 and 10).",
      {tip:"Some people don’t charge or pay interest for religious reasons. Islamic finance, for example, avoids interest (riba) and uses other structures, such as sharing profits and losses or buying and reselling goods at an agreed markup. The economics of risk and waiting still applies; the contracts are designed differently."}
    ]},
    {h:"Simple interest", body:[
      "With **simple interest**, interest is paid only on the original amount, called the **principal**. Each year’s interest is the same.",
      {ex:"Ravi borrows 100,000 rupees at 8% simple interest a year for 3 years.\n\nInterest each year:\n100,000 × 0.08 = 8,000 rupees\n\nInterest for 3 years:\n8,000 × 3 = 24,000 rupees\n\nTotal to repay:\n100,000 + 24,000 = 124,000 rupees\n\nFormula: interest = principal × rate × years", label:"Worked example: simple interest", mono:true},
      "Notice the rate is turned into a decimal before multiplying: 8% becomes 0.08. Forgetting to do this is the most common mistake."
    ]},
    {h:"Compound interest", body:[
      "With **[[compound-interest|compound interest]]**, interest is added to the balance, and the next year’s interest is paid on the new, larger balance. Interest earns interest.",
      {ex:"The same 100,000 rupees at 8% a year, compounded once a year:\n\nYear 1: 100,000 × 1.08 = 108,000\nYear 2: 108,000 × 1.08 = 116,640\nYear 3: 116,640 × 1.08 = 125,971.20\n\nShort way: 100,000 × 1.08³ = 125,971.20\n\nCompared with simple interest (124,000),\ncompound interest adds 1,971.20 more.", label:"Worked example: compound interest", mono:true},
      "Over three years the difference is small. Over long periods it becomes large, because the balance grows faster every year.",
      {fig:'<svg viewBox="0 0 340 290"><text class="s" x="170" y="18" text-anchor="middle">100,000 at 8% a year: total after each period</text><line class="d-ink" x1="40" y1="240" x2="330" y2="240" stroke-width="1.5"/><line class="d-ink" x1="40" y1="40" x2="40" y2="240" stroke-width="1.5"/><text class="s" x="34" y="244" text-anchor="end">0</text><text class="s" x="34" y="158" text-anchor="end">200k</text><line class="d-soft" x1="40" y1="154" x2="330" y2="154" stroke-width="1" stroke-dasharray="4 4"/><text class="s" x="34" y="72" text-anchor="end">400k</text><line class="d-soft" x1="40" y1="68" x2="330" y2="68" stroke-width="1" stroke-dasharray="4 4"/><rect class="d-sage" x="58" y="187" width="34" height="53" stroke-width="1.5"/><rect class="d-gold" x="96" y="186" width="34" height="54" stroke-width="1.5"/><rect class="d-sage" x="158" y="163" width="34" height="77" stroke-width="1.5"/><rect class="d-gold" x="196" y="147" width="34" height="93" stroke-width="1.5"/><rect class="d-sage" x="256" y="128" width="34" height="112" stroke-width="1.5"/><rect class="d-gold" x="294" y="40" width="34" height="200" stroke-width="1.5"/><text class="s" x="94" y="258" text-anchor="middle">3 years</text><text class="s" x="194" y="258" text-anchor="middle">10 years</text><text class="s" x="292" y="258" text-anchor="middle">20 years</text><rect class="d-sage" x="60" y="270" width="12" height="12"/><text class="s" x="78" y="281">simple</text><rect class="d-gold" x="170" y="270" width="12" height="12"/><text class="s" x="188" y="281">compound</text></svg>', alt:"A bar chart of 100,000 at 8% a year. After 3 years, simple and compound totals are almost equal (124,000 and 125,971). After 10 years, simple is 180,000 and compound about 215,900. After 20 years, simple is 260,000 and compound about 466,100, so the compound bar is much taller.", cap:"Compound interest grows slowly at first and much faster later. After 20 years: simple 260,000; compound about 466,100."},
      "A quick way to see compounding is the **[[rule-of-70]]**, which you may know from Unit 11 or from International Studies, Unit 14. Divide 70 by the yearly rate to estimate how many years it takes to double. At 8%: 70 ÷ 8 = about 8.75 years. (The exact answer is about 9 years.) At 2%, doubling takes about 35 years.",
      "How often interest is added also matters. A rate of 12% a year added as 1% each month grows to 1.01¹² − 1 = about 12.68% over the year. That is why many countries require lenders to state an annual rate that includes compounding, so that people can compare loans. The names of these rates differ between countries.",
      "Compounding also works backward. If money grows by 10% a year, then 110,000 pesos received in one year is worth 110,000 ÷ 1.10 = 100,000 pesos today. This is how [[discounting]] puts a value today on money that arrives later. Banks, firms and governments use it to compare payments that happen at different times, for example when they decide whether a bridge or a factory is worth building.",
      {h:"Your turn 1"},
      "Ana borrows 200,000 pesos at 5% a year for 2 years. In your notes, work out what she owes at the end (a) with simple interest and (b) with interest compounded once a year. The answer is at the start of the next part."
    ]},
    {h:"Nominal and real interest rates", body:[
      "**Answer to Your turn 1.** (a) Simple: 200,000 × 0.05 × 2 = 20,000 interest, so **220,000 pesos**. (b) Compound: 200,000 × 1.05 × 1.05 = **220,500 pesos**. The extra 500 is interest on the first year’s interest.",
      "The rate a bank or lender states is the **nominal** interest rate. It tells you how many more pesos, yen or euros you get or pay. But if prices rise at the same time, each unit of money buys less. The **[[real-interest-rate|real interest rate]]** measures the change in buying power: the nominal rate adjusted for [[inflation]].",
      {ex:"Quick method: real rate ≈ nominal rate − inflation.\n\nNominal 6%, inflation 4%: real ≈ 6 − 4 = 2%.\nNominal 3%, inflation 7%: real ≈ 3 − 7 = −4%.\n\nExact method: (1 + nominal) ÷ (1 + inflation) − 1.\n\n1.06 ÷ 1.04 − 1 = 0.0192 = about 1.92%.\n1.03 ÷ 1.07 − 1 = −0.0374 = about −3.74%.", label:"Worked example: real interest rates", mono:true},
      "The quick method is close when rates are low. When inflation is high, use the exact method: the gap grows. At a nominal rate of 15% and inflation of 25%, the quick method gives −10%, but the exact answer is 1.15 ÷ 1.25 − 1 = −8%.",
      "Real rates can be negative. Then savers lose buying power even though their balance grows, and borrowers repay debts with money that buys less. Inflation that is higher than expected helps borrowers and hurts lenders; inflation that is lower than expected does the reverse.",
      {key:"Nominal rate: how much more money. Real rate: how much more buying power. Real ≈ nominal − inflation."}
    ]},
    {h:"Why interest rates differ", body:[
      "At any moment, many interest rates exist side by side. A government may borrow at one rate, a large company at a higher one, and a small shop at a higher one still. Four things explain most of the differences.",
      {table:[["Factor","Effect on the rate"],["Risk of not being repaid","Riskier borrowers pay more. The extra is called a risk premium."],["Length of the loan","Longer loans often, but not always, carry higher rates, because more can go wrong over time."],["Expected inflation","Lenders ask for more when they expect prices to rise faster."],["Collateral","A loan backed by property or goods the lender can take usually costs less."]]},
      "Behind all of them is the central bank’s **policy rate**, the rate it sets for banks. When it rises or falls, most other rates tend to follow (Lessons 4 and 5).",
      {ex:"In an invented market:\n\nGovernment bond, 1 year      4%\nLarge firm, 1 year           5.5%\nSmall shop, 1 year           9%\nSmall shop, unsecured        14%\n\nThe government is seen as least likely to default.\nThe shop is riskier, and riskier still with no collateral.\nThe gap over the government rate is the risk premium:\n9 − 4 = 5 percentage points for the shop’s secured loan.", label:"Worked example: a ladder of rates (invented)", mono:true},
      {warn:"This lesson explains how interest works. It doesn’t give advice about saving, borrowing or choosing a loan."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A positive interest rate always means savers gain.","Only if it is higher than inflation. Real rates can be negative."],["Compound and simple interest give about the same result.","Over a few years, yes. Over decades, compound interest gives much more."],["5% means multiply by 5.","Turn percentages into decimals first: 5% is 0.05, and growth by 5% is × 1.05."],["Everyone pays the same interest rate.","Rates differ by risk, length, expected inflation and collateral."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["interest-rate","compound-interest","real-interest-rate","discounting","rule-of-70"]}
    ]}
   ],
   try:[
    {id:"e2u16-l3-x1", after:1, type:"number", q:"Chidi borrows 40,000 naira at 6% simple interest a year for 4 years. How much interest does he pay in total?", answer:9600, tol:0, unit:"naira", why:"Interest = principal × rate × years = 40,000 × 0.06 × 4 = **9,600 naira**.", wrongs:[
      {v:2400, tol:0, why:"2,400 is one year’s interest (40,000 × 0.06). Multiply by 4 years."},
      {v:49600, tol:0, why:"49,600 is the total to repay (principal plus interest). The question asks for interest only."},
      {v:960000, tol:0, why:"That uses 6 instead of 0.06. Turn the percentage into a decimal first."}
    ], hint2:"principal × rate (as a decimal) × years"},
    {id:"e2u16-l3-x2", after:2, type:"number", q:"1,000 euros earns 7% a year, compounded once a year, for 10 years. What is the balance after 10 years? Round to the nearest euro.", answer:1967, tol:1, unit:"euros", why:"1,000 × 1.07¹⁰ = 1,000 × 1.967 = **1,967 euros** (rounded). The rule of 70 gives a quick check: at 7%, money doubles in about 70 ÷ 7 = 10 years.", wrongs:[
      {v:1700, tol:1, why:"1,700 is the simple-interest result (1,000 + 70 × 10). With compounding, each year’s interest also earns interest."},
      {v:700, tol:1, why:"700 is the simple interest only. The question asks for the balance with compound interest."},
      {v:1070, tol:1, why:"1,070 is the balance after one year. Multiply by 1.07 ten times."}
    ], hint2:"1,000 × 1.07 × 1.07 × … (10 times), or 1,000 × 1.07^10."},
    {id:"e2u16-l3-x3", after:2, type:"mcq", q:"Using the rule of 70, about how long does it take a balance to double at 5% a year, compounded?", options:[
      {t:"About 14 years", ok:true, why:"Correct: 70 ÷ 5 = 14. The rule of 70 is a quick estimate for compound growth."},
      {t:"About 20 years", why:"20 years is how long simple interest at 5% takes to add 100% (5 × 20 = 100). Compounding is faster."},
      {t:"About 35 years", why:"35 years is the doubling time at 2% (70 ÷ 2)."},
      {t:"About 5 years", why:"That would need a rate of about 14% (70 ÷ 5)."}
    ]},
    {id:"e2u16-l3-x4", after:3, type:"number", q:"A savings account pays a nominal rate of 10% a year. Inflation is 4%. What is the real interest rate, using the exact method? Give a percentage to one decimal place.", answer:5.8, tol:0.05, unit:"%", why:"(1 + nominal) ÷ (1 + inflation) − 1 = 1.10 ÷ 1.04 − 1 = 0.0577, so about **5.8%**. The quick method (10 − 4 = 6%) is close but slightly too high.", wrongs:[
      {v:6, tol:0.05, why:"6% is the quick approximation (10 − 4). The exact method divides: 1.10 ÷ 1.04 − 1."},
      {v:14, tol:0.05, why:"14% adds inflation to the nominal rate. Inflation reduces buying power, so subtract it (or divide)."},
      {v:2.5, tol:0.05, why:"2.5 is 10 ÷ 4. The real rate compares growth factors: 1.10 ÷ 1.04."}
    ], hint2:"1.10 ÷ 1.04, then subtract 1 and turn it into a percentage."},
    {id:"e2u16-l3-x5", after:3, type:"sort", q:"In each case, is the real interest rate positive or negative?", buckets:["Real rate positive","Real rate negative"], items:[
      {t:"Nominal rate 5%, inflation 2%", b:0, why:"5 is higher than 2, so buying power grows: about +3%."},
      {t:"Nominal rate 2%, inflation 6%", b:1, why:"Prices rise faster than the balance: about −4%."},
      {t:"Nominal rate 0%, inflation 1%", b:1, why:"No interest, but prices rise: about −1%."},
      {t:"Nominal rate 1%, prices fall by 1% (deflation)", b:0, why:"Falling prices add to buying power: about +2%."},
      {t:"Nominal rate 12%, inflation 15%", b:1, why:"A high nominal rate can still be negative in real terms: about −3%."}
    ]},
    {id:"e2u16-l3-x6", after:4, type:"match", q:"Match each loan to the main reason it has a higher or lower rate than a one-year government loan.", pairs:[
      ["A small new business with no track record","Higher: greater risk of not being repaid","Lenders add a risk premium for borrowers who are more likely to default."],
      ["A home loan backed by the house","Lower than an unsecured loan: collateral","If the borrower can’t pay, the lender can take the house, so the risk is lower."],
      ["A 30-year government loan","Often higher: a longer time for things to change","Over a longer period, inflation and other risks are harder to predict."],
      ["Any loan when people expect inflation to rise","Higher: lenders want to protect buying power","Lenders ask for a higher nominal rate when they expect higher inflation."]
    ]},
    {id:"e2u16-l3-x7", after:4, type:"explain", q:"Explain the difference between a nominal and a real interest rate. Then explain why a saver can lose buying power even when the bank pays interest.", size:"3–4 sentences", model:"The nominal rate says how much more money you will have, for example 3% more pesos after a year. The real rate adjusts for inflation and says how much more you can buy; roughly, it is the nominal rate minus inflation. If inflation is higher than the nominal rate, the real rate is negative. Then the balance grows in money terms but buys less than before, so the saver loses buying power.", points:["Defines the nominal rate as growth in money", "Defines the real rate as growth in buying power, adjusted for inflation", "Gives the rule real ≈ nominal − inflation or the exact method", "Explains that inflation above the nominal rate means a loss of buying power"]}
   ],
   apply:{
    intro:"Practice reading interest rates in the real world. This is for understanding only: don’t apply for anything and don’t share personal financial details.",
    tasks:[
     {t:"Compare a nominal rate with inflation", how:[
       "Find one published interest rate in your country. It could be a savings rate on a bank’s website. Or it could be a government bond rate from the central bank or finance ministry.",
       "Find the latest inflation rate from your national statistics office.",
       "Work out the real rate with the quick and the exact method. Note both sources and dates."
     ], write:"Rate found and source… Inflation and source… Real rate (quick)… Real rate (exact)…"},
     {t:"Watch compounding grow", how:[
       "Choose any amount and any rate between 2% and 10%.",
       "Using a calculator or the Formula Lab, work out the total after 5, 10 and 20 years with simple and with compound interest.",
       "Check one result with the rule of 70."
     ], write:"Amount and rate… After 5, 10, 20 years (simple)… (compound)… Rule of 70 check…"}
    ],
    proof:"A real interest rate worked out from two dated sources, and a small table comparing simple and compound growth over 5, 10 and 20 years."
   },
   read:[
    {book:"osecon", where:"Chapter 17 “Financial Markets”, section 17.2 “How Households Supply Financial Capital”", note:"Background reading: it explains interest on deposits and bonds, with US examples."}
   ]
  },
  /* ===================== LESSON 4 · Central banks ===================== */
  {id:"e2u16-l4", title:"Central banks: what they do and who they answer to", minutes:75,
   hook:{q:"In many countries, the government sets taxes and spending, but an unelected central bank sets the key interest rate. Why do many countries arrange it this way?", options:["Because governments are not allowed to understand interest rates","To stop politicians from using cheap money to win elections, which tends to cause inflation later","Because central banks are private companies that own the currency","Because international law requires it"], answer:1, reveal:"**To protect the value of money from short-term political pressure.** Cutting interest rates before an election can feel good at first, but it can lead to higher inflation later. Many countries therefore give an independent central bank a clear goal and let it choose how to reach it. This lesson looks at what central banks do, the goals several of them have, and the debate about how independent they should be."},
   goals:[
     "Describe the main jobs of a central bank, including lender of last resort",
     "Compare the mandates and inflation targets of several central banks, as of December 2026",
     "Explain the arguments for central bank independence and the main criticisms",
     "Tell goal independence apart from instrument independence"
   ],
   learn:[
    {h:"A bank for banks and for the government", body:[
      {lead:"A [[central-bank|central bank]] is a public institution that manages a country’s currency and its banking system. Most countries have one; some share one, like the 21 countries that use the euro (Bulgaria joined in January 2026)."},
      "The oldest central banks began as banks that lent to governments. Sweden’s Riksbank dates from 1668 and the Bank of England from 1694. Most central banks are much younger. The European Central Bank (ECB) was founded in 1998.",
      "You don’t open a savings account at a central bank. Its customers are commercial banks and the government. Commercial banks keep [[bank-reserves|reserves]] there and use them to settle payments with each other, the way you use a bank account to pay people.",
      {table:[["Job","What it means"],["Issue currency","It issues the banknotes, and usually the coins are made under its rules."],["Bank for banks","It holds banks’ reserves and runs or oversees the system that settles payments between them."],["Monetary policy","It sets a key interest rate and uses other tools to keep inflation low and stable (Lesson 5)."],["Lender of last resort","It lends to sound banks that run short of cash in a panic."],["Financial stability","It often supervises banks, or works with a separate supervisor, to keep the system safe."],["Bank for the government","It usually keeps the government’s accounts. It often looks after the country’s savings in foreign money."]]},
      {fig:'<svg viewBox="0 0 340 320"><defs><marker id="e2u16-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="90" y="130" width="160" height="60" rx="12" stroke-width="2"/><text x="170" y="156" text-anchor="middle">Central bank</text><text class="s" x="170" y="174" text-anchor="middle">sets the policy rate</text><rect class="d-lup" x="8" y="14" width="150" height="62" rx="10" stroke-width="2"/><text x="83" y="40" text-anchor="middle">Government</text><text class="s" x="83" y="58" text-anchor="middle">its bank account</text><rect class="d-sage" x="182" y="14" width="150" height="62" rx="10" stroke-width="2"/><text x="257" y="40" text-anchor="middle">Commercial banks</text><text class="s" x="257" y="58" text-anchor="middle">reserves, loans</text><rect class="d-rose" x="8" y="244" width="150" height="62" rx="10" stroke-width="2"/><text x="83" y="270" text-anchor="middle">Banknotes</text><text class="s" x="83" y="288" text-anchor="middle">issued to the public</text><rect class="d-panel" x="182" y="244" width="150" height="62" rx="10" stroke-width="2"/><text x="257" y="270" text-anchor="middle">Prices</text><text class="s" x="257" y="288" text-anchor="middle">inflation target</text><path class="d-ink" d="M130 129L95 78" fill="none" stroke-width="2" marker-end="url(#e2u16-l4-a)"/><path class="d-ink" d="M210 129L245 78" fill="none" stroke-width="2" marker-end="url(#e2u16-l4-a)"/><path class="d-ink" d="M130 191L95 242" fill="none" stroke-width="2" marker-end="url(#e2u16-l4-a)"/><path class="d-ink" d="M210 191L245 242" fill="none" stroke-width="2" marker-end="url(#e2u16-l4-a)"/></svg>', alt:"A box labeled Central bank, sets the policy rate, in the middle. Arrows go to four boxes: Government (its bank account), Commercial banks (reserves, loans), Banknotes (issued to the public) and Prices (inflation target).", cap:"A central bank serves the government and the banks, issues notes, and aims to keep prices stable."}
    ]},
    {h:"Lender of last resort", body:[
      "Lesson 2 showed that banks lend for long periods but owe deposits that people can take out at any time. If many depositors want their money at once, even a healthy bank can run short of cash. The central bank can then lend to it, so that the panic doesn’t spread.",
      "In 1873 the British writer Walter Bagehot described the classic rule in his book *Lombard Street*. In a panic, the central bank should lend freely to sound banks, against good collateral, at a high rate. The high rate discourages banks from relying on this help in normal times. The collateral protects the central bank.",
      "Critics point to a risk: if banks expect help, they may take more risks. This is [[moral-hazard|moral hazard]], which you may know from International Studies, Unit 16. Lesson 7 shows how deposit insurance and capital rules try to manage it."
    ]},
    {h:"Mandates: what central banks are told to do", body:[
      "A central bank’s **mandate** is the goal that the law gives it. Most mandates put **price stability** first: low and stable inflation. Some add other goals, such as jobs or growth. Many central banks state a number, an inflation target, so that the public can judge their work. This is [[inflation-targeting|inflation targeting]], which New Zealand began in 1990.",
      {table:[["Central bank","Mandate in short","Target (as of December 2026)"],["US Federal Reserve","Maximum employment and stable prices (a “dual mandate” set by Congress)","2% a year, measured by the personal consumption expenditures (PCE) price index"],["European Central Bank","Price stability in the euro area","2% over the medium term (HICP index), symmetric; confirmed in its 2025 strategy assessment"],["Bank of Japan","Price stability, contributing to the sound development of the economy","2% a year (consumer price index), set in January 2013"],["Bank of England","Low and stable inflation; then support the government’s economic aims","2% (consumer price index), a target set by the government"],["Reserve Bank of India","Price stability while keeping in mind the objective of growth","4% (consumer price index), with a band of 2% to 6%, renewed in 2026 to March 2031"],["Banco Central do Brasil","Price stability first; the target is set by Brazil’s National Monetary Council","3% (IPCA index), with a band of 1.5% to 4.5%, from January 2025"],["South African Reserve Bank","Protect the value of the currency","3% (headline consumer price index), plus or minus 1 percentage point, since 2025"]]},
      "Notice three differences. First, some mandates name jobs or growth as well as prices. Second, the price index differs: the Fed uses the PCE index, while most others use a consumer price index ([[consumer-price-index|CPI]]). Third, some targets are a point (2%) and others a point with a band around it.",
      {ex:"South Africa’s target is 3%, plus or minus 1 percentage point. So the band is 2% to 4%.\n\nSuppose inflation is 4.6%.\nDistance from the target: 4.6 − 3 = 1.6 percentage points\nDistance above the top of the band: 4.6 − 4 = 0.6 percentage points\n\nIndia’s band is 2% to 6% around 4%.\nThe same 4.6% would be above India’s target\nbut inside its band.", label:"Worked example: reading a target band (inflation figure invented)", mono:true},
      "Inflation is measured in **percentage points** when you compare two rates. Going from 4% to 4.6% is a rise of 0.6 percentage points, not 0.6%.",
      {tip:"Targets and mandates change. The figures above were checked on each bank’s website in December 2026. Before using one, check the bank’s own page and note the date."}
    ]},
    {h:"Why independence, and its critics", body:[
      "**[[central-bank-independence|Central bank independence]]** means the central bank sets policy without taking instructions from the government of the day. Its leaders usually serve fixed terms and can’t be removed for disagreeing with politicians.",
      "There are two kinds. With **goal independence**, the bank chooses its own target. With **instrument independence**, the government or law sets the goal, and the bank chooses how to reach it. The Bank of England has instrument independence: the government sets the 2% target, and the Bank sets interest rates. The ECB defines price stability itself, so it has more goal independence.",
      {h:"The case for independence"},
      "Economists such as Finn Kydland and Edward Prescott (1977) described a **time-inconsistency** problem. A government may promise low inflation, but later it is tempted to create a short boom with cheap money, especially before an election. People expect this, so they push up wages and prices in advance, and inflation ends up higher without lasting gains. Handing the decision to an independent bank with a clear target makes the promise more believable.",
      "Some evidence fits this. Alberto Alesina and Lawrence Summers (1993) found that rich countries with more independent central banks had lower average inflation between 1955 and 1988, with no clear cost in growth or unemployment.",
      {h:"The case against, or for limits"},
      "Critics make several points. Unelected officials make choices that affect jobs, house prices and who gains from asset prices, so some argue they need more democratic control. Others note that the evidence is mainly a correlation: countries that already disliked inflation may also have chosen independent central banks. A study of many countries by Carlos Campillo and Jeffrey Miron (1997) found that central bank independence mattered little for inflation once other factors, such as openness to trade, were taken into account. And after 2008, central banks took on bigger roles (Lesson 5), which some say stretched their mandate.",
      "Supporters answer that independence comes with **accountability**: central banks publish their decisions and reasons. They explain them to parliaments. And they can be judged against a public target. The debate continues, and the balance differs from country to country.",
      {key:"Most central banks aim for low, stable inflation. Many are independent in how they act, and answer for their results in public."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The central bank is the government’s treasury.","The finance ministry runs taxes and spending (fiscal policy). The central bank runs monetary policy."],["Every central bank has the same target.","Targets, price indexes and mandates differ. Check each bank’s own website."],["Independent means unaccountable.","Independent central banks publish decisions, explain them and report to parliaments."],["A central bank will rescue any bank in trouble.","Lender of last resort means lending to sound banks with good collateral, not saving every failing bank."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["central-bank","central-bank-independence","lender-of-last-resort","monetary-policy","inflation-targeting"]}
    ]}
   ],
   try:[
    {id:"e2u16-l4-x1", after:0, type:"sort", q:"Who usually does each job: the central bank or the government (finance ministry)?", buckets:["Central bank","Government"], items:[
      {t:"Sets the key interest rate", b:0, why:"Monetary policy is the central bank’s job."},
      {t:"Decides income tax rates", b:1, why:"Taxes are fiscal policy, decided by the government and parliament."},
      {t:"Holds commercial banks’ reserves", b:0, why:"The central bank is the bank for banks."},
      {t:"Decides how much to spend on schools", b:1, why:"Public spending is fiscal policy."},
      {t:"Issues banknotes", b:0, why:"In most countries the central bank issues the notes."},
      {t:"Lends to a sound bank during a panic", b:0, why:"This is the lender-of-last-resort role."}
    ]},
    {id:"e2u16-l4-x2", after:1, type:"mcq", q:"During a sudden panic, a healthy bank can’t meet depositors’ withdrawals. Following Bagehot’s rule, what should the central bank do?", options:[
      {t:"Lend freely to the bank against good collateral, at a high rate", ok:true, why:"Correct. This stops the panic spreading while protecting the central bank and discouraging banks from relying on help."},
      {t:"Give the bank money with no need to repay it", why:"Bagehot’s rule is about lending, against collateral, not gifts."},
      {t:"Refuse to lend, so that this bank and all the others learn to be more careful", why:"Refusing could let a healthy bank fail and spread panic to other banks."},
      {t:"Lend at a very low rate with no collateral", why:"Bagehot called for a high rate and good collateral, to limit moral hazard and protect the central bank."}
    ]},
    {id:"e2u16-l4-x3", after:2, type:"match", q:"Match each central bank to its target, as of December 2026.", pairs:[
      ["US Federal Reserve","2%, measured by the PCE price index","The Fed uses personal consumption expenditures, not the CPI."],
      ["Reserve Bank of India","4% CPI, with a band of 2% to 6%","India’s government renewed this target in 2026 to March 2031."],
      ["Banco Central do Brasil","3% IPCA, with a band of 1.5% to 4.5%","This target has applied since January 2025."],
      ["South African Reserve Bank","3% CPI, plus or minus 1 percentage point","South Africa moved from a 3–6% range to this point target in 2025."],
      ["European Central Bank","2% HICP over the medium term, symmetric","Confirmed in the ECB’s 2025 strategy assessment."]
    ]},
    {id:"e2u16-l4-x4", after:2, type:"number", q:"Brazil’s target is 3% with a tolerance band of plus or minus 1.5 percentage points. Inflation is 5.1% (an invented figure). How many percentage points is it above the **top of the band**?", answer:0.6, tol:0.001, unit:"percentage points", why:"Top of the band = 3 + 1.5 = 4.5%. Then 5.1 − 4.5 = **0.6 percentage points**.", wrongs:[
      {v:2.1, tol:0.001, why:"2.1 is the distance from the 3% target. The question asks about the top of the band, 4.5%."},
      {v:3.6, tol:0.001, why:"3.6 is 5.1 − 1.5. The top of the band is 3 + 1.5 = 4.5."},
      {v:1.5, tol:0.001, why:"1.5 is the width of the band on each side, not the distance above it."}
    ], hint2:"First find the top of the band: target + 1.5."},
    {id:"e2u16-l4-x5", after:3, type:"mcq", q:"In the United Kingdom, the government sets the 2% inflation target and the Bank of England decides interest rates. What kind of independence is this?", options:[
      {t:"Instrument independence", ok:true, why:"Correct. The goal comes from the government; the bank chooses the tools and settings to reach it."},
      {t:"Goal independence, set out in law", why:"Goal independence would mean the bank chooses its own target. Here the government sets it."},
      {t:"No independence", why:"The Bank sets interest rates without instructions from the government, so it is independent in how it acts."},
      {t:"Fiscal independence", why:"That isn’t a standard term here. Fiscal policy (taxes and spending) stays with the government."}
    ]},
    {id:"e2u16-l4-x6", after:3, type:"spot", q:"Tap the claims in this news paragraph that the lesson shows are wrong or unsupported.", ask:"wrong or unsupported", parts:[
      "The central bank kept its policy rate the same this week. ",
      {t:"Its job is to set the country’s income tax rates,", flag:true, why:"Taxes are set by the government and parliament (fiscal policy), not by the central bank."},
      " and ",
      {t:"its target is 2% inflation, as for every central bank in the world.", flag:true, why:"Targets differ. India’s is 4% and Brazil’s and South Africa’s are 3%, for example."},
      " ",
      {t:"The bank published the reasons for its decision", flag:false, why:"Publishing decisions and reasons is normal practice and part of accountability."},
      " and ",
      {t:"its governor will explain them to parliament next month.", flag:false, why:"Reporting to parliament is a common form of accountability."},
      " ",
      {t:"Studies prove that independence always causes lower inflation.", flag:true, why:"The evidence shows a correlation in rich countries, and critics question causation. “Prove” and “always” go too far."}
    ]},
    {id:"e2u16-l4-x7", after:3, type:"explain", q:"Explain why many countries make their central bank independent, and give one criticism of independence.", size:"3–5 sentences", model:"Before elections, governments may want lower interest rates to create a short boom. This leads to higher inflation later. Because people expect this, a government’s promise of low inflation is hard to believe; this is the time-inconsistency problem. An independent central bank with a clear target makes the promise more believable, and rich countries with more independent central banks have had lower inflation. A criticism is that unelected officials make decisions with large effects on jobs and wealth, so some argue they need more democratic control.", points:["Explains the temptation to use cheap money for short-term gains", "Names or describes the time-inconsistency problem or credibility", "Mentions the evidence linking independence to lower inflation", "Gives one criticism, such as democratic accountability or correlation versus causation"]}
   ],
   apply:{
    intro:"Read a central bank in its own words. Choose any central bank: your own country’s, or one from the table.",
    tasks:[
     {t:"Find the mandate and the target", how:[
       "Open the central bank’s official website. Find its page on monetary policy or on its goals.",
       "Copy the sentence that states its goal, and note the target (number and price index) if it has one.",
       "Note whether the government or the bank sets the target, and the date you checked."
     ], write:"Central bank… Its goal in its own words… Target and index… Who sets it… Date checked…"},
     {t:"Read the latest policy decision", how:[
       "Find the bank’s most recent monetary policy statement or press release.",
       "Note the decision (raise, cut or hold the policy rate) and the main reason the bank gives.",
       "Note one way the bank is accountable: published minutes, a report, a press conference or a hearing."
     ], write:"Date of decision… Decision… Main reason given… How it explains itself to the public…"}
    ],
    proof:"A note with one central bank’s goal and target in its own words. Add its latest decision and the reason given. Add one way it answers to the public. Include dates."
   },
   read:[
    {book:"osecon", where:"Chapter 28 “Monetary Policy and Bank Regulation”, section 28.1 “The Federal Reserve Banking System and Central Banks”", note:"Read it after this lesson. It describes the US Federal Reserve in detail; this lesson compared several central banks."}
   ]
  },
  /* ===================== LESSON 5 · Monetary policy tools ===================== */
  {id:"e2u16-l5", title:"Monetary policy: the policy rate, QE and how they reach prices", minutes:80,
   hook:{q:"A central bank raises its key interest rate today. When does it expect the full effect on inflation?", options:["The same day","Within a week","Usually a year or more later","Never: interest rates don’t affect prices"], answer:2, reveal:"**Usually a year or more later.** A rate change passes step by step through banks, borrowers, firms and prices, and each step takes time. That is why central banks must act on forecasts as well as on today’s inflation. This lesson follows that chain, then looks at what central banks do when rates are already near zero."},
   goals:[
     "Explain what a policy rate is and how a central bank keeps market rates close to it",
     "Trace how a change in the policy rate reaches spending and inflation, and why it takes time",
     "Explain quantitative easing and the zero lower bound",
     "Present the main arguments for and against QE fairly"
   ],
   learn:[
    {h:"The policy rate", body:[
      {lead:"**[[monetary-policy|Monetary policy]]** is what a central bank does with interest rates and its own balance sheet. It aims to change borrowing, spending and inflation."},
      "Its main tool is the **[[policy-rate|policy rate]]**: a key short-term interest rate that the central bank sets or aims for. It is usually the rate on overnight loans of reserves, or the rate the central bank pays on reserves. Different central banks give it different names:",
      {table:[["Central bank","Name of its policy rate"],["US Federal Reserve","Federal funds rate (a target range)"],["European Central Bank","Deposit facility rate"],["Bank of England","Bank Rate"],["Bank of Japan","Uncollateralized overnight call rate"],["Reserve Bank of India and South African Reserve Bank","Repo rate"],["Banco Central do Brasil","Selic rate"]]},
      "A committee usually decides the rate at regular meetings, often 6 to 12 times a year. It publishes the decision with its reasons (Lesson 4).",
      "How does the central bank make its rate matter? Commercial banks need reserves to settle payments. The central bank is the only source of reserves, so it can set their price. It lends reserves to banks at a rate near its policy rate and pays interest on the reserves banks keep with it. No bank will lend reserves to another bank for much less than the central bank pays. And no bank will borrow for much more than the central bank charges. So the short-term rates between banks stay close to the policy rate.",
      "**[[open-market-operations|Open market operations]]** are another tool. The central bank buys or sells bonds, usually short-term government bonds, in the market. When it buys, it pays with new reserves, so banks have more of them. When it sells, reserves fall. Central banks use these operations to keep the supply of reserves in line with their policy rate."
    ]},
    {h:"How a rate change reaches prices", body:[
      "Suppose inflation is above target. The central bank raises its policy rate. What happens next is called the **transmission** of monetary policy. It works through several channels at once.",
      {fig:'<svg viewBox="0 0 340 430"><defs><marker id="e2u16-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="80" y="10" width="180" height="46" rx="10" stroke-width="2"/><text x="170" y="38" text-anchor="middle">Policy rate rises</text><rect class="d-sage" x="8" y="96" width="102" height="64" rx="10" stroke-width="2"/><text x="59" y="120" text-anchor="middle">Loan and</text><text x="59" y="138" text-anchor="middle">deposit rates</text><text class="s" x="59" y="153" text-anchor="middle">go up</text><rect class="d-sage" x="119" y="96" width="102" height="64" rx="10" stroke-width="2"/><text x="170" y="120" text-anchor="middle">Asset</text><text x="170" y="138" text-anchor="middle">prices</text><text class="s" x="170" y="153" text-anchor="middle">often fall</text><rect class="d-sage" x="230" y="96" width="102" height="64" rx="10" stroke-width="2"/><text x="281" y="120" text-anchor="middle">Currency</text><text x="281" y="138" text-anchor="middle">often rises</text><text class="s" x="281" y="153" text-anchor="middle">imports cheaper</text><rect class="d-lup" x="40" y="206" width="260" height="58" rx="10" stroke-width="2"/><text x="170" y="230" text-anchor="middle">Less borrowing and spending,</text><text x="170" y="250" text-anchor="middle">more saving</text><rect class="d-lup" x="40" y="296" width="260" height="46" rx="10" stroke-width="2"/><text x="170" y="324" text-anchor="middle">Demand for goods and jobs slows</text><rect class="d-rose" x="40" y="374" width="260" height="46" rx="10" stroke-width="2"/><text x="170" y="402" text-anchor="middle">Inflation eases, after a lag</text><path class="d-ink" d="M120 57L64 94" fill="none" stroke-width="2" marker-end="url(#e2u16-l5-a)"/><path class="d-ink" d="M170 57L170 94" fill="none" stroke-width="2" marker-end="url(#e2u16-l5-a)"/><path class="d-ink" d="M220 57L276 94" fill="none" stroke-width="2" marker-end="url(#e2u16-l5-a)"/><path class="d-ink" d="M59 161L120 204" fill="none" stroke-width="2" marker-end="url(#e2u16-l5-a)"/><path class="d-ink" d="M170 161L170 204" fill="none" stroke-width="2" marker-end="url(#e2u16-l5-a)"/><path class="d-ink" d="M281 161L220 204" fill="none" stroke-width="2" marker-end="url(#e2u16-l5-a)"/><path class="d-ink" d="M170 265L170 294" fill="none" stroke-width="2" marker-end="url(#e2u16-l5-a)"/><path class="d-ink" d="M170 343L170 372" fill="none" stroke-width="2" marker-end="url(#e2u16-l5-a)"/></svg>', alt:"A flow chart. Policy rate rises at the top. Three arrows lead to: loan and deposit rates go up; asset prices often fall; currency often rises, making imports cheaper. All three lead to less borrowing and spending, more saving. That leads to demand for goods and jobs slows, and then to inflation eases, after a lag.", cap:"The main channels from a higher policy rate to lower inflation. A rate cut works the other way."},
      {list:[
        "**Interest rates on loans and deposits.** Banks raise the rates they charge and, often more slowly, the rates they pay. Borrowing costs more and saving pays more, so people and firms borrow and spend less.",
        "**Asset prices.** Higher rates often lower the prices of bonds, shares and houses (Lesson 6). People who feel less wealthy may spend less.",
        "**The exchange rate.** Higher rates can attract money from abroad, which tends to raise the value of the currency (see [[exchange-rate]]). Imports become cheaper and exports harder to sell.",
        "**Expectations.** If people believe the central bank will bring inflation down, they ask for smaller wage and price rises. This may be the most important channel of all."
      ]},
      {ex:"Mariko’s company has a loan of 2,000,000 yen. Its rate is the policy rate plus 2 percentage points, and it changes when the policy rate changes.\n\nPolicy rate rises by 0.5 percentage points.\nExtra interest per year:\n2,000,000 × 0.005 = 10,000 yen\n\nThat money is no longer available for new equipment or hiring.\nAcross millions of borrowers, spending slows.", label:"Worked example: one borrower feels the change (invented)", mono:true},
      "Each step takes time. Loan contracts reset slowly, firms change plans slowly, and prices adjust slowly. Central banks often say a change takes a year or more to have its full effect on inflation, though the timing differs between countries and periods. So they set rates by looking at **forecasts** of inflation as well as at today’s number."
    ]},
    {h:"Inflation targeting in practice", body:[
      "In Lesson 4 you met [[inflation-targeting|inflation targets]]. Here is how they guide decisions. If the central bank forecasts inflation above target, it usually raises the policy rate. If it forecasts inflation below target, or a deep downturn, it usually cuts.",
      "What matters for spending is mostly the **real** rate (Lesson 3). If inflation is 5% and the policy rate is 4%, the real policy rate is about −1%. Money is still cheap in real terms. To cool demand, the central bank may need a nominal rate above inflation.",
      {ex:"Inflation is 5%. The policy rate is 4%.\nReal policy rate ≈ 4 − 5 = −1%   (still loose)\n\nThe bank raises the policy rate to 6%.\nReal policy rate ≈ 6 − 5 = +1%   (now tighter)\n\nThe nominal rate rose by 2 percentage points;\nthe real rate moved from −1% to +1%.", label:"Worked example: real policy rates", mono:true},
      "Central banks also face **trade-offs**. If prices rise because of a supply shock, such as a jump in world energy prices, raising rates can lower inflation but also cost jobs and output. Central banks must judge how quickly to bring inflation back to target. People disagree about the right speed, and Unit 11’s discussion of inflation and unemployment applies here."
    ]},
    {h:"When rates are near zero: QE and other tools", body:[
      "After the 2008 crisis, many central banks cut their policy rates close to zero. They couldn’t cut much further: if banks charged very negative rates, people could take their money out as cash, which pays 0%. This limit is called the **zero lower bound**.",
      "Some central banks went a little below zero. The ECB set a negative deposit rate (−0.10%) in June 2014. The Bank of Japan used a negative rate from 2016 until March 2024. But they couldn’t go far below zero.",
      "So central banks used other tools:",
      {list:[
        "**[[quantitative-easing|Quantitative easing]] (QE).** The central bank creates new reserves and uses them to buy large amounts of longer-term bonds, mostly government bonds. Buying pushes bond prices up and long-term interest rates down. The Bank of Japan first used QE from 2001 to 2006. The US Federal Reserve and the Bank of England began large programs in 2008–09, and the ECB in 2015.",
        "**Forward guidance.** The central bank says what it expects to do with rates in future, for example “we expect to keep rates low for an extended period”. If people believe it, long-term rates fall today.",
        "**Quantitative tightening (QT).** The reverse of QE: the central bank lets its bonds mature without replacing them, or sells them. The Bank of England says the aim of QT is mainly to make room to use QE again if needed."
      ]},
      {h:"The debate about QE"},
      "Studies by central banks and academics generally find that QE lowered long-term interest rates, especially in the first programs during the crisis. Supporters argue that it helped prevent a deeper recession and deflation. Critics argue that it raised the prices of shares and houses, which benefits people who already own them, and that it made government borrowing look cheap. Some also worry about losses on central banks’ bond holdings when rates rise, and about blurring the line between monetary and fiscal policy. How large each effect was is still debated.",
      {key:"In normal times, the policy rate is the main tool. Near zero, central banks turned to QE and forward guidance."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The central bank sets every interest rate in the economy.","It sets the policy rate. Other rates usually follow it, adding premiums for risk and time."],["A rate rise lowers inflation right away.","The full effect usually takes a year or more."],["QE means printing banknotes and giving them to people.","QE creates bank reserves to buy bonds from the market. No notes are handed out."],["Raising rates has no cost.","Higher rates can slow growth and raise unemployment, at least for a time."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["monetary-policy","policy-rate","open-market-operations","quantitative-easing","inflation-targeting","exchange-rate"]}
    ]}
   ],
   try:[
    {id:"e2u16-l5-x1", after:0, type:"mcq", q:"A central bank buys 500 million euros of short-term government bonds from banks in the market. What happens to banks’ reserves?", options:[
      {t:"They rise by about 500 million euros, because the central bank pays with new reserves", ok:true, why:"Correct. Buying bonds in an open market operation adds reserves to the banking system."},
      {t:"They fall, because banks hand over money to the central bank", why:"The banks hand over bonds and receive reserves. Selling bonds to banks would reduce reserves."},
      {t:"They don’t change, because government bonds and bank reserves are really the same thing", why:"Bonds and reserves are different assets. Only reserves can settle payments between banks."},
      {t:"Banknotes in circulation rise by 500 million euros", why:"The central bank pays in reserves, not banknotes."}
    ]},
    {id:"e2u16-l5-x2", after:1, type:"order", q:"Put the steps in order, from a policy rate rise to its effect on inflation.", items:[
      {t:"The central bank raises its policy rate.", why:"This starts the chain."},
      {t:"Banks raise the rates on loans and deposits.", why:"Market rates follow the policy rate."},
      {t:"Households and firms borrow and spend less.", why:"Higher borrowing costs and better returns on saving change decisions."},
      {t:"Demand for goods, services and workers slows.", why:"Less spending means firms sell less and hire less."},
      {t:"Inflation eases, after a lag.", why:"Firms raise prices more slowly when demand is weaker. This takes time."}
    ]},
    {id:"e2u16-l5-x3", after:1, type:"number", q:"A shop owner, Tunde, has a 3,000,000-naira loan whose rate moves with the policy rate. The central bank raises its rate by 0.75 percentage points. How much extra interest does the loan cost per year?", answer:22500, tol:0, unit:"naira", why:"0.75 percentage points = 0.0075. 3,000,000 × 0.0075 = **22,500 naira** a year.", wrongs:[
      {v:2250000, tol:0, why:"That multiplies by 0.75 instead of 0.0075. Divide the percentage by 100 first."},
      {v:225000, tol:0, why:"That uses 0.075 (7.5%). 0.75 percentage points is 0.0075."},
      {v:3022500, tol:0, why:"That is the loan plus the extra interest. The question asks only for the extra interest."}
    ], hint2:"Loan × 0.0075."},
    {id:"e2u16-l5-x4", after:2, type:"mcq", q:"Inflation is 6%. The policy rate is 5%. The central bank wants to cool demand. Which statement is accurate?", options:[
      {t:"Policy is already tight, because 5% is a high rate", why:"In real terms the rate is about 5 − 6 = −1%, so money is still cheap."},
      {t:"The real policy rate is about −1%, so the bank may need to raise its rate above 6% to make policy tight", ok:true, why:"Right. What matters most for spending is the real rate. A nominal rate above inflation gives a positive real rate."},
      {t:"The bank should cut rates, because inflation is above the policy rate, so the policy is already too tight", why:"Cutting would make the real rate even more negative and add to demand."},
      {t:"The real rate is +11%", why:"That adds the two. The real rate is nominal minus inflation: about −1%."}
    ]},
    {id:"e2u16-l5-x5", after:3, type:"match", q:"Match each tool to what it does.", pairs:[
      ["Policy rate","Sets the price of overnight reserves, which other rates follow","This is the main tool in normal times."],
      ["Open market operations","Buy or sell short-term bonds to adjust the amount of reserves","They keep reserves in line with the policy rate."],
      ["Quantitative easing","Create reserves to buy large amounts of longer-term bonds","Used when the policy rate is near zero, to lower long-term rates."],
      ["Forward guidance","Tell the public what the bank expects to do with rates in future","If believed, it moves long-term rates today."],
      ["Quantitative tightening","Let bonds bought under QE mature without replacing them, or sell them","The reverse of QE."]
    ]},
    {id:"e2u16-l5-x6", after:3, type:"sort", q:"Sort these claims about QE into the arguments made by supporters and by critics.", buckets:["Supporters argue","Critics argue"], items:[
      {t:"It lowered long-term interest rates when the policy rate couldn’t go lower.", b:0, why:"Most studies find this effect, especially in the first programs."},
      {t:"It helped prevent a deeper recession and deflation after 2008.", b:0, why:"This is the main case made for QE."},
      {t:"It raised share and house prices, helping those who already own them.", b:1, why:"A common criticism about who gained."},
      {t:"It blurred the line between monetary and fiscal policy.", b:1, why:"Buying large amounts of government bonds made some worry about independence."},
      {t:"It can leave central banks with losses when interest rates rise.", b:1, why:"Bonds bought at low rates lose value when rates rise."}
    ]},
    {id:"e2u16-l5-x7", after:3, type:"explain", q:"Explain why a central bank that wants to lower inflation in two years’ time raises its rate today, and name two channels through which the rate rise works.", size:"3–5 sentences", model:"A change in the policy rate takes a year or more to have its full effect on inflation. So the bank must act on its forecast, not on today’s inflation. A higher policy rate raises the rates banks charge on loans, so households and firms borrow and spend less. It can also lower asset prices and raise the value of the currency, which makes imports cheaper. If people believe the bank will succeed, they also expect lower inflation and ask for smaller wage and price rises. Together these slow demand, and inflation eases later.", points:["Mentions the lag between a rate change and its effect", "Says the bank acts on forecasts", "Names at least two channels, such as loan rates, asset prices, the exchange rate or expectations", "Links the channels to slower demand and lower inflation"]}
   ],
   apply:{
    intro:"Follow a real monetary policy decision from the announcement to the news.",
    tasks:[
     {t:"Trace one decision", how:[
       "Find the latest policy decision of any central bank (its press release or statement).",
       "Note the decision and the reason, and find what the bank says about its inflation forecast.",
       "Find one news report of the decision. Note which channel of transmission it mentions (loan rates, house prices, the currency, expectations)."
     ], write:"Bank and date… Decision… Reason… Forecast… Channel mentioned in the news…"},
     {t:"Look for QE or QT", how:[
       "On the same central bank’s website, search for “asset purchases”, “quantitative easing” or “balance sheet”.",
       "Note whether the bank has used QE, when, and whether it is now shrinking its holdings (QT).",
       "If the bank has never used QE, note what other tools it describes."
     ], write:"Has it used QE?… When?… Is it doing QT now?… Other tools…"}
    ],
    proof:"A note on one central bank decision, with its reason, forecast and a channel named in the news. A short record of whether that bank has used QE or QT."
   },
   read:[
    {book:"osecon", where:"Chapter 28 “Monetary Policy and Bank Regulation”, sections 28.3 “How a Central Bank Executes Monetary Policy”, 28.4 “Monetary Policy and Economic Outcomes” and 28.5 “Pitfalls for Monetary Policy”", note:"Read it after this lesson. Its tools section focuses on the Federal Reserve; section 28.5 discusses lags and other problems."}
   ]
  },
  /* ===================== LESSON 6 · Stocks and bonds ===================== */
  {id:"e2u16-l6", title:"Financial markets: stocks, bonds and why prices move", minutes:75,
   hook:{q:"Interest rates across the economy rise. What usually happens to the prices of bonds that people already own?", options:["They rise","They fall","They stay the same, because the bond’s payments are fixed","They double"], answer:1, reveal:"**They fall.** An old bond pays a fixed amount. When new bonds pay more, nobody will pay the full old price for the old bond, so its price drops until its return matches the new rates. This lesson explains how bonds and stocks work and why their prices move. It explains how these markets work and doesn’t give investment advice."},
   goals:[
     "Explain what a stock and a bond are, and how they differ",
     "Calculate a bond’s price from its payment and the market interest rate, and explain why bond prices fall when rates rise",
     "Calculate a dividend yield and a company’s market value",
     "Explain why stock prices move, and the debate about how well markets price assets"
   ],
   learn:[
    {h:"Why financial markets exist", body:[
      {lead:"Firms and governments often need money now and can pay it back later. Savers have money now and want a return later. Financial markets connect the two."},
      "Lesson 2 showed one route: banks take deposits and make loans. Financial markets are a second route. Firms and governments sell **securities**, written claims to future payments, directly to savers and investors. The two main kinds are bonds and stocks.",
      {table:[["","Bond","Stock (share)"],["What you hold","A loan to the issuer","A small part of the ownership of a company"],["What you receive","Fixed interest payments, then the original amount back","A share of profits, if paid (dividends), and any rise in price"],["If the issuer fails","Bondholders are paid before shareholders","Shareholders are paid last and often get nothing"],["Who issues them","Governments and companies","Companies only"]]},
      "When a security is sold for the first time, the money goes to the issuer. This is the **primary market**. After that, investors trade it with each other on the **secondary market**, such as a stock exchange. Trading on the secondary market doesn’t give the company new money, but the prices there show what investors think the security is worth.",
      "Who buys these securities? Many are held by large organizations that invest other people’s money over long periods: pension funds, insurance companies and investment funds. Banks and central banks also hold large amounts of government bonds. So when bond or share prices change, the effects reach far beyond the people who trade every day.",
      {warn:"This lesson explains how markets work. It doesn’t recommend buying, selling or holding anything."}
    ]},
    {h:"Bonds: a loan you can sell", body:[
      "A **[[bond]]** is a loan in the form of a tradable paper (today, a digital record). It has three main features:",
      {list:[
        "**Face value**: the amount repaid at the end, for example 100,000 rupees.",
        "**Coupon**: the fixed interest paid each year, for example 5% of the face value, or 5,000 rupees.",
        "**Maturity**: the date when the face value is repaid, for example in one year or in ten years."
      ]},
      "Governments borrow by selling bonds. Their names differ: Treasury bonds in the United States, gilts in the United Kingdom, JGBs (Japanese government bonds) in Japan, and so on. Lessons 9 and 10 return to government debt.",
      {ex:"A bond pays 105,000 rupees in one year: the 100,000 face value plus a 5,000 coupon.\nWhat would a buyer pay for it today?\n\nIf the market interest rate is 5%:\nprice = 105,000 ÷ 1.05 = 100,000 rupees.\n\nIf market rates rise to 8%:\nprice = 105,000 ÷ 1.08 = 97,222 rupees.\n\nIf market rates fall to 2%:\nprice = 105,000 ÷ 1.02 = 102,941 rupees.", label:"Worked example: pricing a one-year bond", mono:true},
      "The bond’s payment doesn’t change. What changes is how much a buyer will pay today for that fixed payment. When rates rise, a buyer can get more elsewhere, so they pay less for the old bond. This is [[discounting]] at work: the price is the future payment divided by (1 + the market rate).",
      {fig:'<svg viewBox="0 0 340 262"><text class="s" x="170" y="20" text-anchor="middle">Bond prices and market interest rates</text><text class="s" x="170" y="36" text-anchor="middle">move in opposite directions</text><path class="d-gold" d="M160 168L180 168L170 148Z" stroke-width="2"/><line class="d-ink" x1="40" y1="178" x2="300" y2="118" stroke-width="5"/><rect class="d-lup" x="10" y="192" width="100" height="44" rx="8" stroke-width="2"/><text x="60" y="214" text-anchor="middle">Bond price</text><text class="s" x="60" y="230" text-anchor="middle">goes down</text><rect class="d-rose" x="230" y="68" width="100" height="44" rx="8" stroke-width="2"/><text x="280" y="90" text-anchor="middle">Interest rate</text><text class="s" x="280" y="106" text-anchor="middle">goes up</text><text class="s" x="170" y="254" text-anchor="middle">When one end rises, the other falls.</text></svg>', alt:"A seesaw balanced on a triangle. The right end, labeled interest rate goes up, is high. The left end, labeled bond price goes down, is low. A caption says when one end rises, the other falls.", cap:"Rates up, prices down; rates down, prices up."},
      "The **yield** is the return a buyer gets at today’s price. If you pay 97,222 rupees and receive 105,000 in a year, your yield is 8%. A simple version, the **current yield**, is the yearly coupon divided by the price: a 6,000 coupon on a bond priced at 120,000 gives 6,000 ÷ 120,000 = 5%. Price and yield always move in opposite directions.",
      "Long bonds react more than short ones. A ten-year bond locks in its coupon for ten years, so a change in rates affects many payments. That is why the rise in interest rates in 2022 caused large losses on long bonds around the world, and why Lesson 7 comes back to it."
    ]},
    {h:"Stocks: owning part of a company", body:[
      "A **share**, or **stock**, is a small part of the ownership of a company. Shareholders can vote on some company decisions and may receive **dividends**, a share of profits paid out. Companies don’t have to pay dividends; many young companies pay none.",
      "Shares of large companies are usually traded on a **[[stock-market|stock market]]**, or stock exchange. Examples are the Tokyo Stock Exchange, the National Stock Exchange of India, the Johannesburg Stock Exchange and B3 in Brazil. A **stock index** follows a group of shares to show how the market as a whole is moving. Examples are the Nikkei 225 (Japan), the Nifty 50 (India) and the Ibovespa (Brazil).",
      {ex:"A company has 10,000,000 shares. Each share trades at 1,500 yen.\n\nMarket value (market capitalization):\n10,000,000 × 1,500 = 15,000,000,000 yen (15 billion yen).\n\nThe company pays a dividend of 30 yen per share this year.\nDividend yield = 30 ÷ 1,500 = 0.02 = 2%.", label:"Worked example: market value and dividend yield (invented)", mono:true},
      "A company first sells shares to the public in an **initial public offering** (IPO). After that, it can raise more money by selling new shares or by borrowing. Selling new shares brings in money that never has to be repaid, but each existing owner then owns a smaller part of the company. Borrowing keeps ownership the same, but the interest must be paid even in bad years. Firms choose a mix of the two.",
      {h:"Your turn"},
      "A government bond pays 52,500 pesos in one year. In your notes, work out its price today if market interest rates are (a) 5% and (b) 10%. Round to the nearest peso. The answer is at the start of the next part."
    ]},
    {h:"Why prices move", body:[
      "**Answer to Your turn.** (a) 52,500 ÷ 1.05 = **50,000 pesos**. (b) 52,500 ÷ 1.10 = **47,727 pesos**. Higher rates, lower price.",
      "A share’s price reflects what buyers expect it to earn in future: profits and dividends, perhaps for many years. Those future amounts are discounted, like the bond’s payment. So share prices move when any of these change:",
      {list:[
        "**Expected profits.** News about sales, costs, new products or the economy changes what people expect a company to earn.",
        "**Interest rates.** Higher rates make future profits worth less today and make bonds more attractive, so share prices often fall when rates rise.",
        "**Risk.** When investors feel less sure about the future, they want a higher expected return, so they pay less today.",
        "**Mood and crowd behavior.** People copy each other. Prices can rise far above what profits seem to justify (a **bubble**) and then fall sharply. Examples often cited include internet companies around 2000."
      ]},
      {h:"How well do markets set prices?"},
      "Economists disagree about this. The **efficient markets** view, linked with Eugene Fama, says that prices quickly include all public information, so it is very hard to predict price changes from public news. The **behavioral** view, linked with Robert Shiller, says that prices often move much more than later profits justify, because of mood and crowd behavior. Fama and Shiller shared the Nobel Memorial Prize in Economic Sciences in 2013, with Lars Peter Hansen. Both views have strong evidence behind them.",
      {key:"Bonds are loans; stocks are ownership. Both are priced by discounting expected future payments, so interest rates, expectations and risk move them."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["When interest rates rise, existing bonds become worth more.","Their prices fall, because new bonds pay more."],["Buying shares on an exchange gives money to the company.","Usually it doesn’t. The money goes to the seller. The company gets money only when it first sells shares."],["Bonds are always safe.","Bond prices can fall, and issuers can fail to pay (default)."],["Share prices show exactly what a company is worth.","They show what buyers will pay today, based on expectations that can be wrong."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["bond","bond-yield","stock-market","interest-rate","discounting"]}
    ]}
   ],
   try:[
    {id:"e2u16-l6-x1", after:0, type:"sort", q:"Is each statement true of a bond or of a stock?", buckets:["Bond","Stock"], items:[
      {t:"The holder has lent money to the issuer.", b:0, why:"A bond is a loan."},
      {t:"The holder owns part of a company.", b:1, why:"A share is part ownership."},
      {t:"Pays a fixed coupon each year.", b:0, why:"Bonds usually have fixed interest payments."},
      {t:"May pay dividends if the company chooses.", b:1, why:"Dividends are paid to shareholders, and they are not guaranteed."},
      {t:"Governments can issue it.", b:0, why:"Governments borrow with bonds; they don’t issue shares in themselves."},
      {t:"Its holders are paid last if the company fails.", b:1, why:"Shareholders rank after lenders, including bondholders."}
    ]},
    {id:"e2u16-l6-x2", after:1, type:"number", q:"A one-year bond will pay 104,000 euros in one year (face value plus coupon). The market interest rate is 6%. What is its price today? Round to the nearest euro.", answer:98113, tol:1, unit:"euros", why:"Price = future payment ÷ (1 + rate) = 104,000 ÷ 1.06 = **98,113 euros** (rounded).", wrongs:[
      {v:97760, tol:1, why:"97,760 subtracts 6% of 104,000. Discounting divides by 1.06; it doesn’t subtract 6%."},
      {v:100000, tol:1, why:"100,000 is the price only if the market rate is 4%. At 6%, divide 104,000 by 1.06."},
      {v:110240, tol:1, why:"110,240 is 104,000 × 1.06. To find today’s price, divide instead of multiplying."}
    ], hint2:"104,000 ÷ 1.06."},
    {id:"e2u16-l6-x3", after:1, type:"mcq", q:"Kofi owns a ten-year government bond with a 3% coupon. New ten-year bonds now pay 5%. What happens to the price of Kofi’s bond if he wants to sell it?", options:[
      {t:"It falls, because buyers can get 5% on new bonds", ok:true, why:"Correct. Buyers will pay less for a bond that pays only 3%, until its yield matches market rates."},
      {t:"It rises, because rates are higher", why:"Higher market rates lower the prices of existing bonds."},
      {t:"It stays the same, because the coupon of 3% is fixed until maturity", why:"The coupon is fixed, which is exactly why the price must adjust."},
      {t:"He can’t sell it before maturity", why:"Government bonds are usually traded on the secondary market."}
    ]},
    {id:"e2u16-l6-x4", after:2, type:"number", q:"A company’s share trades at 800 rupees and it pays a dividend of 24 rupees per share. What is the dividend yield in percent?", answer:3, tol:0.01, unit:"%", why:"Dividend yield = dividend ÷ price = 24 ÷ 800 = 0.03 = **3%**.", wrongs:[
      {v:33.3, tol:0.1, why:"33.3 is 800 ÷ 24. Divide the dividend by the price, not the other way round."},
      {v:0.03, tol:0.001, why:"0.03 is the right decimal, but the question asks for a percentage: multiply by 100."},
      {v:24, tol:0.01, why:"24 is the dividend in rupees. Divide it by the price to get the yield."}
    ], hint2:"Dividend ÷ price × 100."},
    {id:"e2u16-l6-x5", after:3, type:"match", q:"Match each piece of news to its most likely first effect on a company’s share price.", pairs:[
      ["The company reports much higher profits than expected","Price tends to rise","Higher expected profits make the share worth more to buyers."],
      ["The central bank raises interest rates sharply","Price tends to fall as future profits are discounted more","Higher rates make future profits worth less today, and bonds become more attractive."],
      ["A war makes investors very unsure about the future","Price tends to fall as investors ask for a higher return for risk","More risk means buyers pay less today."],
      ["Investors rush to buy shares because prices have been rising","Price may rise above what profits justify","This crowd behavior can create a bubble."]
    ]},
    {id:"e2u16-l6-x6", after:3, type:"mcq", q:"Which statement fairly describes the debate between the two views of markets?", options:[
      {t:"Efficient markets: prices quickly include public information. Behavioral: prices often move more than later profits justify. Both have strong evidence.", ok:true, why:"Correct. Fama and Shiller, who are linked with these views, shared the 2013 Nobel Memorial Prize."},
      {t:"The efficient markets view has been proven wrong, so economists no longer use it.", why:"It is still widely used and tested. Neither view has defeated the other."},
      {t:"Behavioral economists say prices never move.", why:"Behavioral economists argue prices move too much, not that they don’t move."},
      {t:"Both views agree that bubbles are impossible.", why:"The behavioral view stresses that bubbles happen."}
    ]},
    {id:"e2u16-l6-x7", after:3, type:"explain", q:"Explain to a friend why bond prices fall when market interest rates rise. Use a short example with numbers.", size:"3–4 sentences", prompt:"A bond pays a fixed amount…", model:"A bond pays a fixed amount in future, so its price today is that payment divided by one plus the market interest rate. For example, a bond paying 110,000 in one year is worth 100,000 today if rates are 10%. If rates rise to 12%, it is worth only about 98,214, because a buyer could earn more on new bonds. The payment didn’t change; the value today of that fixed payment fell.", points:["Says the bond’s payments are fixed", "Explains that the price is the future payment discounted by the market rate", "Gives a correct numerical example", "Concludes that higher rates mean lower prices because new bonds pay more"]}
   ],
   apply:{
    intro:"Watch financial markets for a few days, as an observer. Don’t buy or sell anything for this task.",
    tasks:[
     {t:"Follow a stock index and a bond yield", how:[
       "Choose one stock index (for example the Nikkei 225, Nifty 50, JSE All Share or Ibovespa) and one ten-year government bond yield.",
       "Note both values on three different days, from the exchange’s, the central bank’s or a reliable news site.",
       "On each day, write one piece of news that might explain the movement. Check whether the bond yield and share prices moved in the way this lesson suggests."
     ], write:"Index and bond chosen… Day 1 values and news… Day 2… Day 3… Did they move as expected?"},
     {t:"Find a government bond’s features", how:[
       "Find your government’s debt office, finance ministry or central bank page that lists government bonds.",
       "Choose one bond and note its coupon, its maturity date and, if shown, its current yield.",
       "Is the yield above or below the coupon? Say what that tells you about its price compared with its face value."
     ], write:"Bond… Coupon… Maturity… Current yield… Price above or below face value, and why…"}
    ],
    proof:"Three days of notes on one stock index and one bond yield, with news that may explain the changes. The coupon, maturity and yield of one government bond."
   },
   read:[
    {book:"osecon", where:"Chapter 17 “Financial Markets”, sections 17.1 “How Businesses Raise Financial Capital” and 17.2 “How Households Supply Financial Capital”", note:"Read it after this lesson. Section 17.3 of the same chapter gives personal-finance tips, which this unit doesn’t cover."}
   ]
  },
  /* ===================== LESSON 7 · Financial crises ===================== */
  {id:"e2u16-l7", title:"Financial crises: bank runs, 2008 and the rules that followed", minutes:80,
   hook:{q:"In March 2023, depositors of Silicon Valley Bank in the United States tried to withdraw more than 40 billion dollars in a single day. What made a run this fast possible?", options:["The bank had no deposits at all","Many depositors could move money in minutes by phone, and news spread fast online","The central bank ordered everyone to withdraw","Banknotes had run out across the country"], answer:1, reveal:"**Fast apps and fast news.** In the past, a bank run meant long lines outside a branch. In 2023, many depositors could move their money with a few taps, and worry spread quickly online. The bank was closed the next day. This lesson explains why runs happen, what went wrong in 2008, and how deposit insurance and capital rules try to prevent crises."},
   goals:[
     "Explain how a bank run works, and the difference between a liquidity problem and a solvency problem",
     "Describe the main causes and events of the 2007–09 global financial crisis",
     "Explain what deposit insurance does, with dated limits from several countries",
     "Calculate a simple capital ratio and describe the Basel rules in outline"
   ],
   learn:[
    {h:"Why banks are fragile", body:[
      {lead:"Lesson 2 showed that banks lend for long periods but owe deposits that people can take out at any time. This is useful, and it is also risky."},
      "In normal times only a few depositors withdraw money each day, so a bank needs only a small amount of cash and reserves. But if many depositors want their money at once, the bank can’t call in its loans quickly. It may have to sell assets fast, at low prices.",
      "This creates a trap. If you think other people will withdraw, the safe choice is to withdraw first. If enough people think this way, the bank fails even if it was healthy. Douglas Diamond and Philip Dybvig described this in a 1983 model. In 2022 they shared the Nobel Memorial Prize in Economic Sciences with Ben Bernanke for research on banks and financial crises.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u16-l7-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text class="s" x="170" y="18" text-anchor="middle">A bank run feeds itself</text><rect class="d-rose" x="95" y="30" width="150" height="50" rx="10" stroke-width="2"/><text x="170" y="52" text-anchor="middle">Worry spreads</text><text class="s" x="170" y="70" text-anchor="middle">“Is my bank safe?”</text><rect class="d-gold" x="200" y="120" width="134" height="50" rx="10" stroke-width="2"/><text x="267" y="142" text-anchor="middle">Many people</text><text x="267" y="160" text-anchor="middle">withdraw</text><rect class="d-lup" x="95" y="220" width="150" height="50" rx="10" stroke-width="2"/><text x="170" y="242" text-anchor="middle">Bank sells assets</text><text class="s" x="170" y="260" text-anchor="middle">fast, at low prices</text><rect class="d-sage" x="6" y="120" width="134" height="50" rx="10" stroke-width="2"/><text x="73" y="142" text-anchor="middle">Losses grow;</text><text x="73" y="160" text-anchor="middle">news gets worse</text><path class="d-ink" d="M235 81L262 118" fill="none" stroke-width="2" marker-end="url(#e2u16-l7-a)"/><path class="d-ink" d="M262 171L235 218" fill="none" stroke-width="2" marker-end="url(#e2u16-l7-a)"/><path class="d-ink" d="M105 218L78 172" fill="none" stroke-width="2" marker-end="url(#e2u16-l7-a)"/><path class="d-ink" d="M78 119L105 82" fill="none" stroke-width="2" marker-end="url(#e2u16-l7-a)"/></svg>', alt:"A loop of four boxes joined by arrows. Worry spreads: is my bank safe? Then many people withdraw. Then the bank sells assets fast, at low prices. Then losses grow and news gets worse. This leads back to more worry.", cap:"A bank run can turn a cash shortage into real losses."},
      "Two kinds of problem are useful to separate:",
      {table:[["Problem","What it means","Usual help"],["Liquidity problem","The bank has enough value in total, but not enough cash today","The central bank lends against good collateral (Lesson 4)"],["Solvency problem","The bank’s assets are worth less than what it owes, so its capital is gone","Rescue, merger or closure; owners and some creditors take losses"]]},
      "In a panic it is hard to tell the two apart. A cash problem can become a solvency problem if the bank must sell assets at very low prices."
    ]},
    {h:"The 2007–09 global financial crisis", body:[
      "The [[global-financial-crisis|global financial crisis]] was the most serious financial crisis since the 1930s. A simplified story, in order:",
      {ol:[
        "**A housing boom.** In the early 2000s, house prices in the United States and several other countries rose fast. Lenders gave many mortgages to borrowers with weak credit histories, often called subprime loans.",
        "**Loans were packaged and sold.** Banks bundled many mortgages into securities and sold them to investors around the world. Many buyers didn’t understand the risks inside, and credit ratings often made them look safer than they were.",
        "**Thin cushions and short-term funding.** Many banks and similar firms held little capital and borrowed heavily for short periods, which made them fragile.",
        "**Prices fell.** From 2006–07 US house prices fell and many borrowers stopped paying. The securities lost value, and lenders stopped trusting each other. In September 2007, depositors queued outside Northern Rock in the United Kingdom. A UK parliamentary committee called it the first bank run in the country since Victorian times, more than 100 years before.",
        "**Panic.** On 15 September 2008 the US investment bank Lehman Brothers filed for bankruptcy. Lending between banks almost stopped worldwide.",
        "**Recession.** World trade and output fell sharply in 2008–09. Governments rescued banks, central banks cut rates and began QE (Lesson 5), and many governments used stimulus (Lesson 11)."
      ]},
      "Economists still debate how much each cause mattered. The list includes loose lending, complex securities, weak rules and very low interest rates. It also includes large flows of savings between countries, and the belief that big banks would be rescued. For the international side of the crisis, see {{financial-crises-ipe}} in International Studies, Unit 16."
    ]},
    {h:"Deposit insurance", body:[
      "**[[deposit-insurance|Deposit insurance]]** promises that depositors will get their money back up to a limit, even if their bank fails. If people know their deposits are safe, they have less reason to run. The United States created its federal scheme in 1933, after thousands of banks failed in the early 1930s.",
      {table:[["Place","Limit (as of December 2026)","Scheme"],["United States","250,000 dollars per depositor, per insured bank, per ownership category","FDIC"],["European Union","100,000 euros per depositor, per bank","National schemes under EU rules"],["United Kingdom","120,000 pounds per person, per bank (raised from 85,000 on 1 December 2025)","FSCS"],["Japan","10 million yen per person, per bank, plus interest. Accounts used only for payments are covered in full.","DICJ"]]},
      "Banks usually pay for these schemes through fees. The FDIC states that no depositor has lost a penny of insured funds since 1933.",
      "Deposit insurance has a cost. If depositors know they are protected, they have less reason to check whether their bank takes too many risks, and banks may take more. This is [[moral-hazard|moral hazard]] again. So deposit insurance comes with limits and with rules on how much risk banks can take.",
      "The 2023 run on Silicon Valley Bank showed why limits matter. Many of its depositors were firms with balances far above 250,000 dollars, so most of the bank’s deposits were not insured. The bank had also bought long-term bonds, which lost value as interest rates rose in 2022 (Lesson 6). When those losses became known, depositors ran."
    ]},
    {h:"Capital rules: the Basel framework", body:[
      "Capital is the cushion that absorbs losses before depositors are hurt (Lesson 2). Since the 1980s, regulators from many countries have agreed common minimum standards in the **Basel Committee on Banking Supervision**. It meets at the Bank for International Settlements in Basel, Switzerland. Countries then write the rules into their own laws, at different speeds.",
      "After the 2007–09 crisis, the Committee agreed **Basel III**. It raised the amount and quality of capital banks must hold. The core rule, announced in 2010, asks for common equity of at least 4.5% of **risk-weighted assets**, plus a buffer of 2.5%, so 7% in total. It also added a **leverage ratio** of at least 3%, which counts all assets without risk weights, and new rules on holding enough cash-like assets.",
      "**Risk-weighted** means that riskier assets need more capital. A loan to a new business counts in full; a loan backed by a house may count only partly; some government bonds may count as zero. The exact weights are set in the rules and differ by type of asset.",
      {ex:"An invented bank has 1,000 million in assets.\nThe weights below are invented for practice.\n\nGovernment bonds  400 × 0%   =   0\nHome loans        300 × 50%  = 150\nBusiness loans    300 × 100% = 300\nRisk-weighted assets         = 450\n\nCommon equity capital: 36 million.\nCapital ratio = 36 ÷ 450 = 0.08 = 8%. This is above 7%.\nLeverage ratio = 36 ÷ 1,000 = 3.6%. This is above 3%.", label:"Worked example: a capital ratio", mono:true},
      "Supporters of stronger rules say more capital makes crises less likely and less costly. Critics, often banks, say that higher rules make loans cost more. They also say lending moves to firms with fewer rules. Many studies after 2010 found that the long-run benefits outweigh the costs, but people still disagree about how high the requirements should be. For the related debate about development banks’ capital rules, see [[capital-adequacy-framework]] in International Studies, Unit 16.",
      {key:"Banks are fragile because they turn short-term deposits into long-term loans. Central bank lending, deposit insurance and capital rules are the main defenses."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Only badly run banks can suffer a run.","Fear alone can cause a run on a healthy bank, because withdrawing first is the safe choice for each depositor."],["Deposit insurance covers every amount.","It covers deposits up to a limit, which differs by country."],["The 2008 crisis had one simple cause.","Several causes combined, and economists still debate their weight."],["Capital is cash kept in the vault.","Capital is the owners’ stake: assets minus liabilities. Cash and reserves are assets."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["bank-run","deposit-insurance","global-financial-crisis","bank-capital","moral-hazard","capital-adequacy-framework"]}
    ]}
   ],
   try:[
    {id:"e2u16-l7-x1", after:0, type:"sort", q:"Is each bank facing mainly a liquidity problem or a solvency problem?", buckets:["Liquidity problem","Solvency problem"], items:[
      {t:"A healthy bank faces a sudden rush of withdrawals and can’t sell its loans fast enough.", b:0, why:"It has enough value in total, but not enough cash today."},
      {t:"Half of a bank’s loans will never be repaid, and its losses are bigger than its capital.", b:1, why:"Its assets are now worth less than what it owes."},
      {t:"A bank needs cash for one week and has good bonds to offer as collateral.", b:0, why:"This is the classic case for central bank lending."},
      {t:"A bank’s bond holdings lost so much value that its capital is used up.", b:1, why:"Capital gone means assets are worth less than liabilities."}
    ]},
    {id:"e2u16-l7-x2", after:1, type:"order", q:"Put these events of the global financial crisis in order.", items:[
      {t:"House prices rise fast and lenders give many risky mortgages.", why:"The boom came first, in the early 2000s."},
      {t:"Mortgages are bundled into securities and sold worldwide.", why:"Packaging spread the risk to investors around the world."},
      {t:"House prices fall and many borrowers stop paying.", why:"From 2006–07, falling prices exposed the weak loans."},
      {t:"Depositors queue outside Northern Rock in the UK.", why:"This run happened in September 2007."},
      {t:"Lehman Brothers files for bankruptcy.", why:"15 September 2008: the peak of the panic."},
      {t:"World output and trade fall sharply.", why:"The recession of 2008–09 followed the panic."}
    ]},
    {id:"e2u16-l7-x3", after:2, type:"mcq", q:"Why does deposit insurance make bank runs less likely?", options:[
      {t:"Insured depositors know they will get their money back up to the limit, so they have less reason to rush to withdraw", ok:true, why:"Correct. The run depends on fear of losing money; insurance removes that fear for most ordinary depositors."},
      {t:"It forbids people to withdraw more than a set amount each day", why:"Deposit insurance doesn’t limit withdrawals. It protects deposits up to a limit if the bank fails."},
      {t:"It guarantees that banks never make losses", why:"Banks can still make losses and fail. Insurance protects depositors, not the bank’s owners."},
      {t:"It is paid for only by taxpayers, so banks are careful to avoid failing and costing the public money", why:"Banks usually pay for deposit insurance through fees."}
    ]},
    {id:"e2u16-l7-x4", after:2, type:"match", q:"Match each place to its deposit insurance limit, as of December 2026.", pairs:[
      ["United States (FDIC)","250,000 dollars per depositor, per bank, per ownership category","The FDIC standard amount."],
      ["European Union","100,000 euros per depositor, per bank","Set by EU rules for national schemes."],
      ["United Kingdom (FSCS)","120,000 pounds per person, per bank","Raised from 85,000 on 1 December 2025."],
      ["Japan (DICJ)","10 million yen of principal, plus interest","Payment-only accounts are protected in full."]
    ]},
    {id:"e2u16-l7-x5", after:3, type:"number", q:"An invented bank has risk-weighted assets of 550 million and common equity capital of 44 million. What is its capital ratio in percent?", answer:8, tol:0.01, unit:"%", why:"Capital ratio = capital ÷ risk-weighted assets = 44 ÷ 550 = 0.08 = **8%**. That is above the Basel III total of 7% for common equity.", wrongs:[
      {v:12.5, tol:0.1, why:"12.5 is 550 ÷ 44. Divide capital by risk-weighted assets, not the other way round."},
      {v:0.08, tol:0.001, why:"0.08 is right as a decimal. The question asks for a percentage: multiply by 100."},
      {v:7, tol:0.01, why:"7% is the Basel III minimum with the buffer, not this bank’s ratio. Divide its capital by its risk-weighted assets: 44 ÷ 550."}
    ], hint2:"Capital ÷ risk-weighted assets × 100."},
    {id:"e2u16-l7-x6", after:3, type:"spot", q:"Tap the claims in this short opinion piece that the lesson shows are wrong or one-sided.", ask:"wrong or one-sided", parts:[
      "After 2008, regulators asked banks to hold more capital. ",
      {t:"Capital means cash locked in the vault, so it can’t be lent.", flag:true, why:"Capital is the owners’ stake (assets minus liabilities), not vault cash."},
      " ",
      {t:"Basel III asks for common equity of at least 4.5% of risk-weighted assets, plus a 2.5% buffer.", flag:false, why:"This matches the Basel III rule announced in 2010."},
      " ",
      {t:"Everyone now agrees that the rules have no costs at all.", flag:true, why:"Critics argue higher capital makes loans dearer and shifts lending elsewhere. People still disagree about the right level."},
      " ",
      {t:"Countries write the rules into their own laws, at different speeds.", flag:false, why:"Basel standards are agreed internationally but put into force by each country."},
      " ",
      {t:"With these rules, bank runs can never happen again.", flag:true, why:"Runs still happen, as Silicon Valley Bank showed in 2023. Rules reduce risks; they don’t remove them."}
    ]},
    {id:"e2u16-l7-x7", after:3, type:"explain", q:"Explain why a bank run can bring down even a healthy bank, and how deposit insurance and the central bank try to stop this.", size:"3–5 sentences", model:"A bank holds long-term loans but owes deposits that people can withdraw at any time. If depositors fear others will withdraw first, it is safest for each of them to withdraw too, so fear alone can start a run. The bank then has to sell assets quickly at low prices, and a cash shortage can become real losses. Deposit insurance removes the fear for most depositors up to a limit, so they have less reason to run. The central bank can also lend to a sound bank against good collateral, so it can pay depositors without selling assets cheaply.", points:["Explains the mismatch between long-term loans and short-term deposits", "Explains why fear can be self-fulfilling", "Explains how deposit insurance reduces the reason to run", "Mentions the central bank as lender of last resort"]}
   ],
   apply:{
    intro:"Learn how your own country protects deposits and watches banks, from official sources.",
    tasks:[
     {t:"Find your deposit insurance scheme", how:[
       "Search for “deposit insurance” or “deposit protection” and your country’s name. Open the official scheme’s website, not a news or sales site.",
       "Note the scheme’s name, the limit, what kinds of account it covers, and the date the page was updated.",
       "Note who pays for the scheme, if the page says."
     ], write:"Scheme… Limit… What it covers… Who pays… Date…"},
     {t:"Read a financial stability report", how:[
       "Find the latest financial stability report from your central bank or another central bank. Most publish one or two a year.",
       "Read its summary only. Note the two or three biggest risks it names.",
       "For each risk, write whether it is mainly about liquidity, solvency or something else."
     ], write:"Report and date… Risk 1… Risk 2… Risk 3… Liquidity, solvency or other…"}
    ],
    proof:"Your country’s deposit insurance limit, with its source and date. Two or three risks named in a central bank’s report, each with its type."
   },
   read:[
    {book:"osecon", where:"Chapter 28 “Monetary Policy and Bank Regulation”, section 28.2 “Bank Regulation”", note:"Read it after this lesson. It explains bank supervision, deposit insurance and the lender of last resort, with US examples."}
   ]
  },
  /* ===================== LESSON 8 · Taxes ===================== */
  {id:"e2u16-l8", title:"Taxes: kinds of tax, who pays and who really bears them", minutes:75,
   hook:{q:"Lin’s salary rises and pushes her into a higher income tax bracket. A friend warns: “Now all your income will be taxed at the higher rate, so you’ll take home less.” Is the friend right, in a typical bracket system?", options:["Yes: crossing a bracket raises the rate on all income","No: only the income above the bracket line is taxed at the higher rate","Yes, but only for one year","It depends on whether she is paid in cash"], answer:1, reveal:"**No.** In a typical bracket system, the higher rate applies only to the part of income above the line. Her take-home pay still rises. This mix-up between the **marginal** rate and the **average** rate is very common. This lesson explains kinds of taxes, progressive and regressive taxes, and who really bears a tax. It explains how taxes work; it doesn’t give tax advice."},
   goals:[
     "Tell direct taxes from indirect taxes, with examples",
     "Calculate tax in a bracket system, and tell the marginal rate from the average rate",
     "Classify a tax as progressive, proportional or regressive, using average rates",
     "Explain tax incidence: why the person who hands over a tax may not be the one who bears it"
   ],
   learn:[
    {h:"Why governments tax, and how much", body:[
      {lead:"Governments tax to pay for public services and transfers: schools, roads, health care, pensions, defense, courts. Taxes are also used to change behavior and to share income differently."},
      "This lesson and the next four are about **[[fiscal-policy|fiscal policy]]**: what governments do with taxes and spending. Governments and parliaments decide fiscal policy. Central banks mostly decide monetary policy (Lessons 4 and 5).",
      "Countries collect very different amounts. The OECD’s *Revenue Statistics 2026* found that tax revenue in its member countries averaged 34.2% of GDP in 2025, from 19.0% in Mexico to 44.2% in France. Many low-income countries collect less than 20% of GDP, partly because more of their economy is informal (see [[informal-economy]]) and harder to tax.",
      "Taxes are often grouped by who hands the money to the government:",
      {table:[["Kind","Who pays the government","Examples"],["Direct taxes","The person or firm the tax is on","Personal income tax, company (corporate) tax, property tax, some wealth taxes"],["Indirect taxes","A seller, who adds the tax to the price","Value added tax (VAT) or goods and services tax (GST), sales tax, excise taxes on fuel or tobacco, import tariffs"],["Social contributions","Workers and employers, usually from wages","Payments for public pensions, health and unemployment insurance"]]},
      "A **[[value-added-tax|value added tax]]** (VAT, called GST in some countries, such as India) is charged at each stage of production on the value added at that stage. Most countries in the world now use one.",
      {ex:"A baker buys flour for 100 and sells bread for 250. VAT is 10%.\n\nThe miller charges 100 + 10 VAT = 110.\nThe miller sends 10 to the tax office.\n\nThe baker charges 250 + 25 VAT = 275.\nThe baker sends 25 − 10 = 15 to the tax office.\n(The baker subtracts the VAT already paid on the flour.)\n\nTotal VAT collected: 10 + 15 = 25.\nThat is 10% of the final price of 250, paid by the customer.", label:"Worked example: how VAT is collected in steps", mono:true},
      "Each business can subtract the VAT it already paid. So the tax is collected bit by bit along the chain, and each business has a reason to keep records of what it buys. This makes VAT harder to avoid than a simple sales tax collected only at the end.",
      "The mix of taxes differs between countries. Richer countries usually collect more from personal income taxes and social contributions. Many lower-income countries rely more on VAT and on taxes on trade, which are easier to collect when many people work informally and few file tax returns."
    ]},
    {h:"Brackets: marginal and average rates", body:[
      "Most personal income taxes use **brackets**. Each slice of income has its own rate.",
      {ex:"An invented income tax, in pesos:\n\n0% on income up to 10,000.\n10% on income from 10,000 to 40,000.\n30% on income above 40,000.\n\nMarisol earns 60,000 pesos.\nFirst 10,000 at 0%:             0\nNext 30,000 at 10%:          3,000\nLast 20,000 at 30%:          6,000\nTotal tax:                   9,000\n\nAverage rate = 9,000 ÷ 60,000 = 15%.\nMarginal rate (on her last peso) = 30%.", label:"Worked example: tax in brackets", mono:true},
      "The **[[marginal-tax-rate|marginal tax rate]]** is the rate on the next unit of income. The **average tax rate** is total tax divided by total income. In a bracket system, the average rate is never above the marginal rate a person pays. Once income reaches a higher bracket, the average rate is below it, because the lower slices are taxed at lower rates.",
      "So in the hook, Lin’s friend was wrong. If Lin’s income rises from 40,000 to 45,000 pesos under this system, only the extra 5,000 is taxed at 30%: 1,500 pesos more tax. She keeps 3,500 of the 5,000.",
      {tip:"Real tax systems add allowances, credits and other details, and they differ a great deal between countries. Use your own country’s official tax website for real rules."}
    ]},
    {h:"Progressive, proportional and regressive", body:[
      "Economists classify a tax by how its **average** rate changes as income rises:",
      {table:[["Type","Average rate as income rises","Example"],["[[progressive-tax|Progressive]]","Rises: richer people pay a larger share of their income","The bracket tax above: 6% at 25,000, 15% at 60,000, 21% at 100,000"],["Proportional (flat)","Stays the same","A single 20% income tax with no allowance"],["[[regressive-tax|Regressive]]","Falls: poorer people pay a larger share of their income","A fixed charge per person, or often a tax on goods people with low incomes spend a lot on"]]},
      {fig:'<svg viewBox="0 0 340 240"><text class="s" x="170" y="16" text-anchor="middle">Tax as a share of income</text><line class="d-ink" x1="50" y1="210" x2="325" y2="210" stroke-width="1.5"/><line class="d-ink" x1="50" y1="30" x2="50" y2="210" stroke-width="1.5"/><text class="s" x="188" y="230" text-anchor="middle">Income rises →</text><text class="s" x="44" y="40" text-anchor="end">high</text><text class="s" x="44" y="206" text-anchor="end">low</text><path class="d-ink" d="M60 180L310 50" fill="none" stroke-width="3"/><path class="d-ink" d="M60 120L310 120" fill="none" stroke-width="3" stroke-dasharray="8 5"/><path class="d-ink" d="M60 60L310 180" fill="none" stroke-width="3" stroke-dasharray="2 5"/><text x="314" y="46" text-anchor="end">progressive</text><text x="314" y="112" text-anchor="end">proportional</text><text x="314" y="200" text-anchor="end">regressive</text></svg>', alt:"A chart with income rising to the right and tax as a share of income going up. A solid line rises, labeled progressive. A dashed flat line is labeled proportional. A dotted line falls, labeled regressive.", cap:"The classification uses the average rate: tax as a share of income."},
      "Indirect taxes are often regressive when measured against income. People with lower incomes spend most of what they earn, while people with higher incomes save part of it.",
      {ex:"VAT of 10% on everything people buy.\n\nHousehold A earns 20,000 and spends all 20,000.\nVAT paid: 2,000. Share of income: 10%.\n\nHousehold B earns 100,000 and spends 60,000.\nVAT paid: 6,000. Share of income: 6%.\n\nB pays more VAT in money, but a smaller share of income.\nAgainst income, this VAT is regressive.", label:"Worked example: is a VAT regressive?", mono:true},
      "This is debated. Some economists point out that savings are usually spent later, so over a whole lifetime a broad VAT looks closer to proportional. Many countries also exempt or reduce VAT on basic food or medicine. And what matters for fairness is the whole system: a regressive tax can pay for spending that mainly helps people with low incomes (Lesson 12)."
    ]},
    {h:"Who really bears a tax?", body:[
      "The person who hands a tax to the government isn’t always the one who bears its cost. Economists call this **[[tax-incidence|tax incidence]]**, a term you may know from International Studies, Unit 14.",
      "Suppose the government adds a tax of 10 rupees per liter on fuel, paid by sellers. Sellers will try to raise the price by 10. If buyers can’t easily cut their use (they still need to get to work), the price rises by most of the 10, and buyers bear most of the tax. If buyers can easily switch, sellers can raise the price only a little, and they bear more of it. The split depends on how strongly each side responds to price changes (see [[price-elasticity-of-demand]]), not on who writes the check.",
      "The same idea applies to company taxes. A tax on profits may in the end be borne partly by shareholders, partly by workers through lower wages and partly by customers through higher prices. Economists disagree about the shares, and studies give different answers for different countries and periods.",
      {h:"What makes a good tax?"},
      "In *The Wealth of Nations* (1776), Adam Smith proposed four maxims: taxes should be fair (in line with ability to pay), certain, convenient to pay, and cheap to collect. Economists today also ask how much a tax changes behavior. Taxes on work or saving can discourage them, while taxes on harmful things, such as pollution, can change behavior in a useful way (see [[pigouvian-tax]] in Unit 10). People weigh these aims differently, which is why tax debates are often about values as well as evidence.",
      {key:"Classify taxes by average rates. The marginal rate applies to the next unit of income. Who bears a tax depends on how buyers and sellers respond."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Moving into a higher bracket taxes all your income at the higher rate.","Only the income above the line is taxed at the higher rate."],["A flat tax rate means everyone pays the same amount.","Everyone pays the same share. Higher incomes still pay more money."],["Whoever pays the tax office bears the tax.","Incidence depends on how buyers and sellers respond. Taxes are often passed on."],["Regressive means poorer people pay more money.","It means they pay a larger share of their income."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["fiscal-policy","value-added-tax","marginal-tax-rate","progressive-tax","regressive-tax","tax-incidence"]}
    ]}
   ],
   try:[
    {id:"e2u16-l8-x1", after:0, type:"sort", q:"Is each tax direct or indirect?", buckets:["Direct","Indirect"], items:[
      {t:"Personal income tax", b:0, why:"The earner (or their employer on their behalf) pays tax on their own income."},
      {t:"A value added tax on purchases", b:1, why:"Sellers collect it and add it to prices."},
      {t:"A tax on company profits", b:0, why:"The company pays tax on its own profits."},
      {t:"An excise tax on tobacco", b:1, why:"It is collected through the seller and built into the price."},
      {t:"A yearly tax on the value of a home", b:0, why:"The owner pays tax on their own property."},
      {t:"An import tariff", b:1, why:"It is collected when goods enter the country and passed into prices."}
    ]},
    {id:"e2u16-l8-x2", after:1, type:"number", q:"Using the invented tax in this lesson (0% up to 10,000; 10% from 10,000 to 40,000; 30% above 40,000), how much tax does Kenji pay on 25,000 pesos?", answer:1500, tol:0, unit:"pesos", why:"First 10,000 at 0% = 0. The next 15,000 (from 10,000 to 25,000) at 10% = **1,500 pesos**. His average rate is 1,500 ÷ 25,000 = 6%.", wrongs:[
      {v:2500, tol:0, why:"2,500 taxes all 25,000 at 10%. The first 10,000 is taxed at 0%."},
      {v:7500, tol:0, why:"7,500 uses 30% on all income. Kenji’s income doesn’t reach the 30% bracket."},
      {v:15000, tol:0, why:"15,000 is the amount taxed at 10%, not the tax. Multiply it by 0.10."}
    ], hint2:"Tax only the slice from 10,000 to 25,000, at 10%."},
    {id:"e2u16-l8-x3", after:1, type:"mcq", q:"Under the same invented tax, Ana earns 100,000 pesos and pays 21,000. What are her average and marginal rates?", options:[
      {t:"Average 21%, marginal 30%", ok:true, why:"Correct. 21,000 ÷ 100,000 = 21% average. Her last peso is in the 30% bracket."},
      {t:"Average 30%, marginal 21%", why:"These are swapped. The marginal rate is the rate on the last peso (30%)."},
      {t:"Average 30%, marginal 30%", why:"Her lower slices are taxed at 0% and 10%, so her average is below 30%."},
      {t:"Average 13.3%, marginal 10%", why:"13.3% is the average of the three rates (0, 10, 30). The average tax rate is total tax ÷ income."}
    ]},
    {id:"e2u16-l8-x4", after:2, type:"sort", q:"Is each tax progressive, proportional or regressive? (Use the average rate as income rises.)", buckets:["Progressive","Proportional","Regressive"], items:[
      {t:"Average rate: 5% at low income, 12% at middle, 25% at high", b:0, why:"The share of income paid rises with income."},
      {t:"Everyone pays 15% of income, with no allowance", b:1, why:"The share stays the same."},
      {t:"Everyone pays the same fixed amount of 200 a year", b:2, why:"200 is a bigger share of a small income than of a large one."},
      {t:"A tax on salt, which all households buy in similar amounts", b:2, why:"Similar amounts of tax take a bigger share of lower incomes."},
      {t:"No tax on the first 15,000, then 20% on the rest", b:0, why:"The allowance means the average rate rises with income, even with one rate."}
    ]},
    {id:"e2u16-l8-x5", after:3, type:"mcq", q:"A government adds a tax of 10 rupees per liter on fuel, collected from fuel stations. Most drivers can’t easily drive less. Who bears most of the tax?", options:[
      {t:"Buyers, because they keep buying and the price rises by most of the tax", ok:true, why:"Right. When buyers can’t respond much, sellers can pass most of the tax on in higher prices."},
      {t:"Fuel stations, because they pay the government", why:"Paying the government is not the same as bearing the cost. Incidence depends on responses."},
      {t:"Nobody, because the tax is paid by the stations and then refunded to them later", why:"There is no refund in this example. Someone bears the tax."},
      {t:"Buyers and sellers always split a tax 50–50", why:"The split depends on how strongly each side responds to price. It is rarely exactly even."}
    ]},
    {id:"e2u16-l8-x6", after:3, type:"match", q:"Match each term to its meaning.", pairs:[
      ["Marginal tax rate","The rate on the next unit of income","It decides how much of a raise you keep."],
      ["Average tax rate","Total tax divided by total income","It decides whether a tax is progressive or regressive."],
      ["Tax incidence","Who really bears the cost of a tax","It can differ from who pays the tax office."],
      ["Indirect tax","A tax collected by sellers and built into prices","VAT, sales tax and excise taxes are examples."]
    ]},
    {id:"e2u16-l8-x7", after:3, type:"explain", q:"A VAT of 10% applies to everything people buy. Explain why it can be called regressive, and give one reason some economists think that view is incomplete.", size:"3–5 sentences", model:"People with lower incomes spend almost all their income, while people with higher incomes save part of it. So the same 10% VAT takes a larger share of a low income than of a high one, which makes it regressive when measured against yearly income. Some economists say that savings are usually spent later, so over a lifetime a broad VAT looks closer to proportional. Others add that exemptions on basic goods, and what the revenue pays for, also matter when judging fairness.", points:["Says lower-income households spend a larger share of income", "Concludes the VAT is a larger share of low incomes, so regressive", "Gives a counterpoint: lifetime view, exemptions, or what the revenue funds", "Uses the average rate (share of income) as the test"]}
   ],
   apply:{
    intro:"Look at taxes around you from official sources. Don’t share your income or any tax records.",
    tasks:[
     {t:"Find the taxes on one receipt", how:[
       "Take any shop receipt or an online order summary.",
       "Find whether it shows a VAT, GST or sales tax, its rate, and whether the price included it.",
       "Note one item that might be taxed at a different rate in your country (for example basic food), and check this on the official tax website."
     ], write:"Tax shown and rate… Included in the price or added?… Item with a different rate… Source…"},
     {t:"Read your country’s income tax brackets", how:[
       "Find the official tax authority’s page that lists income tax rates for the current year.",
       "Copy the brackets into your notes.",
       "For an invented income in the middle of the table, work out the tax, the average rate and the marginal rate."
     ], write:"Country and year… Brackets… Invented income… Tax… Average rate… Marginal rate…"}
    ],
    proof:"Notes on the indirect tax on one receipt. Your country’s income tax brackets, used for one invented income, with its average and marginal rates."
   },
   read:[
    {book:"osecon", where:"Chapter 30 “Government Budgets and Fiscal Policy”, section 30.2 “Taxation”", note:"Read it after this lesson. It uses US taxes as examples and defines progressive, proportional and regressive taxes."}
   ]
  },
  /* ===================== LESSON 9 · Budgets, deficits and debt ===================== */
  {id:"e2u16-l9", title:"Government budgets: deficits, debt and the debt-to-GDP ratio", minutes:75,
   hook:{q:"A government’s budget deficit falls this year, from 6% of GDP to 4%. What happens to its total debt this year?", options:["It falls","It still rises, because a deficit, even a smaller one, adds to the debt","It stays the same","It disappears"], answer:1, reveal:"**It still rises.** A deficit is the amount borrowed in one year; the debt is the total owed from all past years. As long as there is a deficit, the debt grows, just more slowly. This lesson separates these two ideas, the flow and the stock, and shows how to measure debt against the size of the economy."},
   goals:[
     "Read a simple government budget, including its overall and primary balance",
     "Explain the difference between a deficit (a flow) and debt (a stock)",
     "Calculate a debt-to-GDP ratio and how it changes from one year to the next",
     "Describe who lends to governments, and compare dated debt figures for several countries"
   ],
   learn:[
    {h:"What is in a government budget", body:[
      {lead:"A government budget is a plan for one year of revenue and spending. Many governments use a [[fiscal-year|fiscal year]] that doesn’t match the calendar year, such as April to March in India."},
      "**Revenue** comes mainly from taxes and social contributions (Lesson 8), plus fees and profits of state companies. In some countries it also comes from oil, gas or minerals.",
      "**Spending** has three main parts. The government **buys goods and services**: teachers’ and nurses’ pay, medicines, roads, defense. It makes **transfers**: pensions, unemployment benefits and other payments for which it receives nothing directly in return. And it pays **interest** on its debt.",
      "The **budget balance** is revenue minus spending. If spending is larger, the government has a **[[budget-deficit|budget deficit]]** and must borrow the difference. If revenue is larger, it has a **surplus**. The **[[primary-balance|primary balance]]** is the same calculation without interest payments. It shows whether today’s taxes cover today’s programs, before paying for past borrowing.",
      {ex:"An invented country, in billions of rupees:\n\nRevenue:                     420\nSpending on programs:        440\nInterest on debt:             40\nTotal spending:              480\n\nOverall balance = 420 − 480 = −60 (a deficit of 60).\nPrimary balance = 420 − 440 = −20 (a primary deficit of 20).\n\nTwo-thirds of the deficit (40 of 60) is interest on past debt.", label:"Worked example: overall and primary balance", mono:true},
      "Budgets are usually compared with GDP, the size of the economy. A deficit of 60 billion means little on its own. If GDP is 1,500 billion, the deficit is 60 ÷ 1,500 = 4% of GDP."
    ]},
    {h:"Deficit and debt: a flow and a stock", body:[
      "A **deficit** is a **flow**: it happens over a period, usually a year. **[[government-debt|Government debt]]** is a **stock**: the total amount owed at one moment, built up from all past deficits minus all past surpluses.",
      "Think of a bathtub. The deficit is the water running in from the tap this year. The debt is the water already in the tub. Turning the tap down (a smaller deficit) still adds water. Only a surplus, when water drains out, makes the level fall.",
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="e2u16-l9-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="10" y="14" width="150" height="56" rx="10" stroke-width="2"/><text x="85" y="38" text-anchor="middle">Deficit = flow</text><text class="s" x="85" y="56" text-anchor="middle">new borrowing this year</text><path class="d-ink" d="M85 71L120 120" fill="none" stroke-width="3" marker-end="url(#e2u16-l9-a)"/><path class="d-ink" d="M60 124L60 230Q60 250 80 250L260 250Q280 250 280 230L280 124" fill="none" stroke-width="3"/><rect class="d-lup" x="62" y="160" width="216" height="88" stroke-width="0"/><text x="170" y="198" text-anchor="middle">Debt = stock</text><text class="s" x="170" y="218" text-anchor="middle">all borrowing not yet repaid</text><rect class="d-sage" x="190" y="14" width="140" height="56" rx="10" stroke-width="2"/><text x="260" y="38" text-anchor="middle">Surplus</text><text class="s" x="260" y="56" text-anchor="middle">lets the level fall</text><path class="d-ink" d="M280 240L322 240L322 274" fill="none" stroke-width="3" marker-end="url(#e2u16-l9-a)"/><text class="s" x="200" y="280" text-anchor="end">repaying debt drains the tub</text></svg>', alt:"A bathtub. A box at top left, Deficit equals flow, new borrowing this year, has an arrow pouring into the tub. The water in the tub is labeled Debt equals stock, all borrowing not yet repaid. A box at top right says Surplus lets the level fall, and a drain pipe at the bottom right is labeled repaying debt drains the tub.", cap:"The deficit is what flows in this year. The debt is what has built up."},
      {ex:"Debt at the start of the year:      600 billion\nDeficit this year:                   60 billion\nDebt at the end of the year:   600 + 60 = 660 billion\n\nNext year the deficit falls to 40.\nDebt at the end of next year:  660 + 40 = 700 billion\n\nThe deficit fell, but the debt still rose.", label:"Worked example: from deficit to debt", mono:true},
      "Mixing up the two words causes many mistakes in news reports. “The government cut the deficit” doesn’t mean it reduced the debt.",
      {h:"Why do governments borrow at all?"},
      "Borrowing isn’t always a sign of trouble. Economists give several common reasons for it:",
      {list:[
        "**Long-lived investments.** A railway, a port or a school may serve people for 50 years. Some argue it is fair to spread the cost over the years when people use it, as a family spreads the cost of a house.",
        "**Recessions.** When the economy shrinks, tax revenue falls and spending on benefits rises. Borrowing lets the government avoid sharp tax rises or cuts at the worst moment (Lesson 11).",
        "**Emergencies.** Wars, natural disasters and pandemics bring sudden large costs. During the COVID-19 pandemic, for example, government debt rose in most countries.",
        "**Smoothing taxes.** Changing tax rates sharply from year to year can harm the economy. Borrowing in bad years and repaying in good years keeps rates steadier."
      ]},
      "Critics of heavy borrowing reply that governments often borrow for day-to-day spending too. They add that debt taken on in emergencies is rarely paid down later. Lesson 10 looks at this debate."
    ]},
    {h:"The debt-to-GDP ratio", body:[
      "A debt of 700 billion is huge for a small economy and small for a very large one. So economists usually compare debt with GDP, the yearly income of the whole economy. The **[[debt-to-gdp-ratio|debt-to-GDP ratio]]** is government debt divided by one year’s GDP.",
      "GDP is used because it shows the size of the base the government can tax over time. It isn’t the amount the government could repay in one year: no government repays all its debt at once. Most governments **roll over** their debt: they repay old bonds with money from new ones.",
      {ex:"Debt = 660 billion. GDP = 1,500 billion.\nDebt-to-GDP = 660 ÷ 1,500 = 0.44 = 44%.\n\nNext year: debt rises to 700, and GDP grows to 1,600.\nDebt-to-GDP = 700 ÷ 1,600 = 0.4375 = about 43.8%.\n\nThe debt rose by 40 billion, but the ratio fell,\nbecause GDP grew faster than the debt.", label:"Worked example: the ratio can fall while debt rises", mono:true},
      "This second case matters a lot, and Lesson 10 returns to it. A country can run deficits and still see its debt ratio fall if its GDP grows fast enough, including through inflation, which raises nominal GDP ([[nominal-gdp]]).",
      {h:"Your turn"},
      "A government has debt of 8,000 billion pesos. GDP is 12,500 billion pesos. In your notes, work out the debt-to-GDP ratio. Then suppose the government borrows another 1,000 billion while GDP stays the same. What is the new ratio? The answer is at the start of the next part."
    ]},
    {h:"Who lends to governments, and how much they owe", body:[
      "**Answer to Your turn.** 8,000 ÷ 12,500 = **64%**. After more borrowing: 9,000 ÷ 12,500 = **72%**.",
      "Governments borrow mainly by selling bonds (Lesson 6). The buyers include:",
      {list:[
        "**domestic banks, pension funds and insurers**, which want safe assets that pay interest;",
        "**households**, directly or through savings products;",
        "**the central bank**, which bought large amounts during QE (Lesson 5), usually from the market rather than directly from the government;",
        "**foreign investors and governments**, and international lenders such as the [[imf|IMF]] or the [[world-bank|World Bank]]."
      ]},
      "Who holds the debt and in which currency matter a great deal. Debt owed to local savers in the country’s own money is usually easier to manage. Debt owed to foreigners in a foreign currency is harder. It grows heavier if the local currency falls. International Studies, Unit 16 discusses this under [[sovereign-debt]] and [[original-sin-debt]].",
      {h:"Some dated figures"},
      "The IMF’s *Fiscal Monitor* (April 2026) gives gross general government debt for 2025:",
      {table:[["","Gross government debt, 2025 (% of GDP)"],["World (IMF estimate)","93.9%"],["Japan","206.5%"],["United States","123.9%"],["China","99.2%"],["Brazil","above 93%"],["India","above 84%"]]},
      "Read figures like these carefully. **Gross** debt counts everything owed; **net** debt subtracts the government’s own financial assets. **General** government includes regional and local governments; central government doesn’t. Definitions also change: the IMF notes that Japan’s figures were revised to a new basis, so they can’t be compared directly with older reports. The *Fiscal Monitor* also projected that global debt would reach 100% of GDP by 2029.",
      {key:"The deficit is a yearly flow; the debt is the stock. Divide debt by GDP to compare across countries and years, and always check the definition and date."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A smaller deficit means debt is falling.","Any deficit adds to debt. Only a surplus reduces it in money terms."],["Debt-to-GDP shows how much a country must repay this year.","It compares a stock of debt with one year’s income. Most debt is rolled over, not repaid at once."],["Government debt works just like household debt.","Governments can raise taxes and often borrow in their own currency. They also don’t retire or die. So the comparison only partly fits."],["All debt figures measure the same thing.","Gross or net, general or central government, and the date all change the number."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["budget-deficit","primary-balance","government-debt","debt-to-gdp-ratio","fiscal-year","sovereign-debt"]}
    ]}
   ],
   try:[
    {id:"e2u16-l9-x1", after:0, type:"number", q:"An invented government has revenue of 300 billion naira. It spends 320 billion on programs and 30 billion on interest. What is its primary balance? (Use a minus sign for a deficit.)", answer:-20, tol:0, unit:"billion naira", why:"Primary balance = revenue − spending on programs = 300 − 320 = **−20 billion naira** (a primary deficit). The overall balance, including interest, is 300 − 350 = −50.", wrongs:[
      {v:-50, tol:0, why:"−50 is the overall balance, which includes interest. The primary balance leaves interest out."},
      {v:20, tol:0, why:"The sign is wrong: spending on programs is larger than revenue, so it is a deficit (−20)."},
      {v:10, tol:0, why:"10 is 30 − 20, which mixes up the parts. Primary balance = revenue − spending on programs."}
    ], hint2:"Revenue − spending without interest."},
    {id:"e2u16-l9-x2", after:1, type:"sort", q:"Is each item a flow (measured over a period) or a stock (measured at a moment)?", buckets:["Flow","Stock"], items:[
      {t:"This year’s budget deficit", b:0, why:"A deficit is borrowing during one year."},
      {t:"Total government debt on 31 December", b:1, why:"Debt is an amount owed at one moment."},
      {t:"Interest paid during the year", b:0, why:"Interest is paid over a period."},
      {t:"GDP for the year", b:0, why:"GDP measures output during a year."},
      {t:"The value of bonds the central bank holds today", b:1, why:"A holding at a moment is a stock."}
    ]},
    {id:"e2u16-l9-x3", after:1, type:"number", q:"A government’s debt is 1,200 billion yen at the start of the year. It runs a deficit of 45 billion yen this year. What is its debt at the end of the year?", answer:1245, tol:0, unit:"billion yen", why:"The deficit adds to the stock: 1,200 + 45 = **1,245 billion yen**.", wrongs:[
      {v:1155, tol:0, why:"1,155 subtracts the deficit. A deficit means new borrowing, which adds to debt."},
      {v:45, tol:0, why:"45 is this year’s deficit (the flow). The question asks for the total debt (the stock)."},
      {v:1200, tol:0, why:"Debt doesn’t stay the same when there is a deficit. Add the new borrowing."}
    ]},
    {id:"e2u16-l9-x4", after:2, type:"number", q:"A country’s government debt is 2,100 billion pesos and its GDP is 3,500 billion pesos. What is the debt-to-GDP ratio in percent?", answer:60, tol:0.01, unit:"%", why:"2,100 ÷ 3,500 = 0.60 = **60%**.", wrongs:[
      {v:166.7, tol:0.1, why:"166.7 is GDP ÷ debt. Divide debt by GDP."},
      {v:0.6, tol:0.001, why:"0.6 is right as a decimal; the question asks for a percentage."},
      {v:1400, tol:0, why:"1,400 is the difference between GDP and debt. The ratio divides one by the other."}
    ], hint2:"Debt ÷ GDP × 100."},
    {id:"e2u16-l9-x5", after:2, type:"mcq", q:"Debt rises from 800 to 850 billion, and GDP rises from 2,000 to 2,200 billion. What happens to the debt-to-GDP ratio?", options:[
      {t:"It falls, from 40% to about 38.6%", ok:true, why:"Correct. 800 ÷ 2,000 = 40%; 850 ÷ 2,200 = 38.6%. GDP grew faster than debt."},
      {t:"It rises, because debt rose", why:"Debt rose by 6.25%, but GDP rose by 10%, so the ratio fell."},
      {t:"It stays at 40%", why:"The ratio would stay the same only if debt and GDP grew at the same rate."},
      {t:"It can’t be worked out without the interest rate", why:"The ratio needs only debt and GDP, which are given."}
    ]},
    {id:"e2u16-l9-x6", after:3, type:"spot", q:"Tap the claims in this news summary that mix up terms or misuse the numbers.", ask:"mixed up or misused", parts:[
      "The finance minister said the deficit fell from 5% to 3% of GDP. ",
      {t:"This means the national debt is now shrinking.", flag:true, why:"A smaller deficit still adds to debt. Only a surplus reduces it in money terms."},
      " ",
      {t:"The debt ratio could still fall if GDP grows faster than the debt.", flag:false, why:"Correct: the ratio depends on both debt and GDP."},
      " ",
      {t:"According to the IMF’s April 2026 Fiscal Monitor, world government debt was 93.9% of GDP in 2025.", flag:false, why:"This matches the source and gives its date."},
      " ",
      {t:"So every country must now repay 93.9% of its GDP this year.", flag:true, why:"The ratio compares a stock with a year’s GDP. Debt is mostly rolled over, not repaid in one year, and countries differ."},
      " ",
      {t:"Japan’s 206.5% can be compared directly with its figures from ten years ago.", flag:true, why:"The IMF says Japan’s debt is now measured in a new way. So older figures can’t be compared directly."}
    ]},
    {id:"e2u16-l9-x7", after:3, type:"explain", q:"Use the bathtub picture. Explain the difference between a budget deficit and government debt. Then explain why debt can rise while the deficit falls.", size:"3–4 sentences", model:"The deficit is a flow: the amount a government borrows during one year, like water running in from a tap. The debt is a stock: the total still owed from all past borrowing, like the water already in the tub. If the deficit falls, the tap runs more slowly, but water is still coming in, so the debt keeps rising. Only a surplus, like opening the drain, reduces the debt in money terms.", points:["Defines the deficit as a yearly flow of borrowing", "Defines debt as the total stock owed", "Explains that a smaller deficit still adds to debt", "Says only a surplus reduces debt in money terms"]}
   ],
   apply:{
    intro:"Read a real government budget and debt figure from official sources.",
    tasks:[
     {t:"Find three numbers in a budget", how:[
       "Find your country’s latest budget summary from the finance ministry. If you can’t find it, use another country’s.",
       "Note total revenue, total spending and interest payments, and the fiscal year they cover.",
       "Work out the overall balance and the primary balance. If the budget gives them as a share of GDP, note that too."
     ], write:"Country and fiscal year… Revenue… Spending… Interest… Overall balance… Primary balance…"},
     {t:"Check one debt figure two ways", how:[
       "Find your country’s government debt as a share of GDP in the IMF’s Fiscal Monitor or World Economic Outlook data.",
       "Find the same figure from your own government or central bank.",
       "If the two differ, look for the reason: gross or net, general or central government, or a different date."
     ], write:"IMF figure and date… National figure and date… Any difference and the likely reason…"}
    ],
    proof:"A note with one government’s revenue, spending, interest, overall balance and primary balance for one fiscal year. Also one debt-to-GDP figure from two sources, with any difference explained."
   },
   read:[
    {book:"osecon", where:"Chapter 30 “Government Budgets and Fiscal Policy”, sections 30.1 “Government Spending” and 30.3 “Federal Deficits and the National Debt”", note:"Read it after this lesson. It uses US figures; section 30.3 explains the flow and stock difference."}
   ]
  },
  /* ===================== LESSON 10 · How much debt is too much? ===================== */
  {id:"e2u16-l10", title:"How much debt is too much? Why countries differ", minutes:80,
   hook:{q:"In 2025, Japan’s government debt was over 200% of GDP, yet it could still borrow at low interest rates. Some other countries have faced debt crises with debt far below 100% of GDP. Which factor helps explain the difference?", options:["Japan’s debt is mostly owed in its own currency, largely to domestic lenders","Japan doesn’t pay interest on its debt","Countries in crisis had borrowed too little","There is a single safe debt limit for every country"], answer:0, reveal:"**Its own currency and its own lenders.** There is no single debt limit that fits every country. What matters includes the currency the debt is in, who holds it, interest rates compared with growth, and how much lenders trust the government. This lesson shows the arithmetic behind debt ratios and the main sides of the debate about how much debt is too much."},
   goals:[
     "Use a simple formula to see how interest rates, growth and the primary balance change the debt ratio",
     "Explain why some countries can carry much more debt than others",
     "Present the debate about high debt fairly, including the Reinhart–Rogoff study and its critics",
     "Describe what fiscal rules are, with one dated example"
   ],
   learn:[
    {h:"The arithmetic of the debt ratio", body:[
      {lead:"Lesson 9 showed that the debt ratio can fall while debt rises. Three numbers decide which way it moves."},
      {list:[
        "**r**: the average interest rate the government pays on its debt.",
        "**g**: the growth rate of nominal GDP (real growth plus inflation).",
        "**The primary balance** (Lesson 9): a surplus lowers the ratio. A deficit raises it."
      ]},
      "A simple way to estimate next year’s ratio is:",
      {ex:"next ratio ≈ this ratio × (1 + r) ÷ (1 + g) − primary balance\n(primary balance as % of GDP; a deficit is negative)\n\nCase A: ratio 100%, r = 3%, g = 5%, primary balance 0.\n100 × 1.03 ÷ 1.05 = 98.1%. The ratio falls.\n\nCase B: ratio 100%, r = 6%, g = 3%, primary balance 0.\n100 × 1.06 ÷ 1.03 = 102.9%. The ratio rises.\n\nCase C: as B, plus a primary deficit of 2% of GDP.\n102.9 − (−2) = 104.9%. The ratio rises faster.", label:"Worked example: debt dynamics", mono:true},
      "The key comparison is **r** against **g**. When the interest rate is below the growth rate, debt grows more slowly than the economy, so the ratio tends to fall unless primary deficits are large. When r is above g, the ratio rises unless the government runs primary surpluses. Economists call this the **r minus g** question.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="70" y="10" width="200" height="52" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Compare r and g</text><text class="s" x="170" y="50" text-anchor="middle">interest rate vs nominal growth</text><rect class="d-sage" x="8" y="96" width="156" height="92" rx="10" stroke-width="2"/><text x="86" y="122" text-anchor="middle">r below g</text><text class="s" x="86" y="144" text-anchor="middle">ratio tends to fall,</text><text class="s" x="86" y="162" text-anchor="middle">unless primary</text><text class="s" x="86" y="178" text-anchor="middle">deficits are large</text><rect class="d-rose" x="176" y="96" width="156" height="92" rx="10" stroke-width="2"/><text x="254" y="122" text-anchor="middle">r above g</text><text class="s" x="254" y="144" text-anchor="middle">ratio tends to rise,</text><text class="s" x="254" y="162" text-anchor="middle">unless there are</text><text class="s" x="254" y="178" text-anchor="middle">primary surpluses</text><path class="d-ink" d="M130 63L95 94" fill="none" stroke-width="2"/><path class="d-ink" d="M210 63L245 94" fill="none" stroke-width="2"/><rect class="d-gold" x="40" y="222" width="260" height="62" rx="10" stroke-width="2"/><text x="170" y="246" text-anchor="middle">The primary balance</text><text class="s" x="170" y="266" text-anchor="middle">a surplus pulls the ratio down</text><path class="d-ink" d="M86 189L130 220" fill="none" stroke-width="2"/><path class="d-ink" d="M254 189L210 220" fill="none" stroke-width="2"/></svg>', alt:"A box at the top reads Compare r and g: interest rate versus nominal growth. It branches to two boxes. In the first, r is below g, and the ratio tends to fall unless primary deficits are large. In the second, r is above g, and the ratio tends to rise unless there are primary surpluses. Both connect to a box at the bottom: the primary balance, a surplus pulls the ratio down.", cap:"Three forces move the debt ratio: the interest rate, nominal growth and the primary balance."}
    ]},
    {h:"A real case: Japan", body:[
      "Japan shows these forces at work. Its gross government debt was 206.5% of GDP in 2025, according to the IMF’s *Fiscal Monitor* (April 2026). Yet the IMF projected the ratio to fall by about 14 percentage points by 2031.",
      "Why? After many years of very low inflation, prices and nominal GDP in Japan began rising faster. Much of the debt had been borrowed earlier at very low rates for long periods, so the average interest rate rose only slowly. With r well below g, the ratio fell even though the government still ran an overall deficit.",
      "The IMF also warned that this help would shrink. Yields on Japanese government bonds had risen to their highest levels in many years: the 10-year yield reached 2% and the 30-year 3.4% in December 2025. As old bonds are replaced with new ones at higher rates, r rises and the gap with g narrows.",
      {tip:"The IMF notes that Japan’s debt figures were revised to a new basis, so they can’t be compared directly with older reports. Always compare figures from the same source and edition."}
    ]},
    {h:"Why countries differ", body:[
      "Japan’s experience doesn’t mean every country can carry debt of 200% of GDP. Several things make debt easier or harder to carry:",
      {table:[["Factor","Easier to carry when…","Harder to carry when…"],["Currency","The debt is in the country’s own currency","The debt is in a foreign currency, which grows heavier if the local currency falls"],["Who lends","Domestic savers, banks and pension funds hold most of it","Foreign investors who can leave quickly hold much of it"],["r and g","Interest rates are below nominal growth","Interest rates are above growth"],["Trust","The government has a long record of paying and strong institutions","Lenders fear default, inflation or sudden policy changes"],["Tax base","The government can raise revenue easily","Revenue is a small share of GDP"]]},
      "Some countries have faced crises at much lower debt ratios than Japan’s, often with debt in foreign currency. Sri Lanka stopped paying its external debt in April 2022, for example. Zambia and Ghana also went through restructurings. International Studies, Unit 16 discusses these cases in {{sovereign-debt-restructuring}}.",
      {h:"Your turn"},
      "A government has debt of 60% of GDP. It pays an average interest rate of 4%, nominal GDP grows by 8%, and its primary balance is zero. In your notes, estimate next year’s ratio with the formula. Then try a 10% interest rate and 4% growth on a ratio of 50%. The answer is at the start of the next part."
    ]},
    {h:"The debate: how much is too much?", body:[
      "**Answer to Your turn.** 60 × 1.04 ÷ 1.08 = **57.8%** (falls). 50 × 1.10 ÷ 1.04 = **52.9%** (rises). A lower starting ratio can still rise if r is well above g.",
      "Economists disagree about how worried to be. Both sides have serious evidence.",
      {h:"A famous study and its critics"},
      "In 2010, Carmen Reinhart and Kenneth Rogoff published “Growth in a Time of Debt”. They reported that countries with government debt above 90% of GDP had much slower average growth. The paper was widely cited in debates about cutting deficits after the 2008 crisis.",
      "In April 2013, Thomas Herndon, Michael Ash and Robert Pollin re-examined the data. They found a spreadsheet coding error, some data left out, and an unusual way of averaging. With these corrected, average growth for countries above 90% was 2.2%, not −0.1% as published. Reinhart and Rogoff accepted the coding error but said its effect was small. They also said the 90% figure was never meant as a sudden cliff, and that their later, fuller paper still found slower growth at high debt.",
      "A deeper question remains: does high debt cause slow growth, or does slow growth cause high debt? Both can happen, so a correlation alone can’t settle it (Unit 9 discussed correlation and causation).",
      {h:"Two broad views"},
      {table:[["Some economists stress the risks","Others stress more room to borrow"],["Interest payments take money from schools, health and investment.","When r is below g, debt can be carried at lower cost than many feared (Olivier Blanchard, 2019)."],["High debt leaves less room to respond to the next crisis.","Borrowing for investment with high returns can pay for itself over time."],["Lenders can lose trust suddenly, raising rates fast.","Countries borrowing in their own currency from domestic lenders face less risk of a sudden crisis."],["Future generations inherit the bill.","Cutting deficits during a recession can make the downturn worse (Lesson 11)."]]},
      "Blanchard also noted that interest rates could rise again. After 2022, interest rates rose in many countries, and the IMF warned in 2026 that global debt was on track to reach 100% of GDP by 2029. The debate is about weighing these risks for a particular country at a particular time, not finding one magic number."
    ]},
    {h:"Fiscal rules", body:[
      "Many governments limit themselves with **fiscal rules**: legal or political limits on deficits, debt or spending. Supporters say rules build trust and stop governments from borrowing too much before elections. Critics say rigid rules can force cuts at the wrong time, or lead governments to use accounting tricks.",
      "A well-known example is the European Union. Its treaties use reference values of a 3% deficit and 60% debt as shares of GDP. Reformed EU rules came into force in April 2024. They give each country a medium-term plan based mainly on a path for spending. Other countries have their own rules, such as limits on borrowing written into law. They also have independent fiscal councils that check the government’s forecasts.",
      {key:"No single debt number is safe for every country. The currency, the lenders, r against g, and trust all matter, and economists disagree about how to weigh the risks."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["There is one debt-to-GDP level above which every country is in danger.","Countries differ in currency, lenders, interest rates, growth and trust. Studies don’t show one safe line."],["A deficit always makes the debt ratio rise.","If nominal GDP grows faster than debt, the ratio can fall even with deficits."],["The Reinhart–Rogoff error showed that debt never matters.","The correction weakened the 90% result, but the wider debate about debt and growth continues."],["Low interest rates last forever.","Rates rose sharply after 2022, making debt more expensive to carry."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["debt-to-gdp-ratio","primary-balance","fiscal-rule","sovereign-debt","government-debt"]}
    ]}
   ],
   try:[
    {id:"e2u16-l10-x1", after:0, type:"number", q:"A government’s debt ratio is 102% of GDP. The average interest rate on its debt is 5% and nominal GDP grows by 2%. It runs a primary surplus of 1% of GDP. Estimate next year’s debt ratio.", answer:104, tol:0.1, unit:"% of GDP", why:"102 × 1.05 ÷ 1.02 = 105. Then subtract the primary surplus: 105 − 1 = **104% of GDP**. The ratio still rises, because r is above g by more than the surplus can offset.", wrongs:[
      {v:105, tol:0.1, why:"105 leaves out the primary surplus. A surplus of 1% of GDP lowers the ratio by about 1 point."},
      {v:106, tol:0.1, why:"106 adds the surplus instead of subtracting it."},
      {v:98.1, tol:0.1, why:"98.1 swaps r and g (102 × 1.02 ÷ 1.05 − 1). Interest makes debt grow; growth makes GDP grow."}
    ], hint2:"102 × 1.05 ÷ 1.02, then subtract 1."},
    {id:"e2u16-l10-x2", after:0, type:"sort", q:"In each case, with a primary balance of zero, does the debt ratio tend to rise or fall?", buckets:["Tends to fall","Tends to rise"], items:[
      {t:"Interest rate 2%, nominal growth 6%", b:0, why:"r is below g, so debt grows more slowly than GDP."},
      {t:"Interest rate 7%, nominal growth 3%", b:1, why:"r is above g, so debt grows faster than GDP."},
      {t:"Interest rate 4%, nominal growth 9% (high inflation)", b:0, why:"Inflation raises nominal GDP, so r is below g."},
      {t:"Interest rate 5%, nominal GDP falls by 1% in a recession", b:1, why:"r is far above g when GDP shrinks."}
    ]},
    {id:"e2u16-l10-x3", after:1, type:"mcq", q:"According to the IMF’s April 2026 Fiscal Monitor, why was Japan’s debt ratio expected to fall, and why might this help shrink?", options:[
      {t:"Nominal GDP was growing faster than the low average interest rate; but as old debt is replaced at higher rates, r rises", ok:true, why:"Correct. r below g lowered the ratio, and rising bond yields reduce that gap over time."},
      {t:"Japan was running very large primary surpluses; but these would end soon", why:"The IMF pointed to r below g, not large primary surpluses. Japan’s overall balance was a deficit."},
      {t:"Japan was repaying all its debt; but it would borrow again later", why:"Japan wasn’t repaying its debt in full. The ratio fell because GDP grew faster."},
      {t:"Japan’s debt was in foreign currency, which became cheaper", why:"Japan’s debt is mostly in its own currency."}
    ]},
    {id:"e2u16-l10-x4", after:2, type:"match", q:"Match each country situation to the factor it shows.", pairs:[
      ["Most debt is owed in US dollars by a country whose currency is falling","Currency: harder to carry","Foreign-currency debt grows heavier when the local currency falls."],
      ["Local pension funds and banks hold most of the bonds","Who lends: easier to carry","Domestic lenders are less likely to leave suddenly."],
      ["Nominal GDP grows 7% while debt costs 3%","r below g: easier to carry","The ratio tends to fall even without surpluses."],
      ["The government collects only a small share of GDP in taxes","Tax base: harder to carry","It is harder to raise revenue to pay interest."],
      ["Lenders fear the government may stop paying","Trust: harder to carry","Fear raises interest rates, which can make the fear come true."]
    ]},
    {id:"e2u16-l10-x5", after:3, type:"spot", q:"Tap the claims in this opinion column that the lesson shows are wrong or one-sided.", ask:"wrong or one-sided", parts:[
      "Government debt is high in many countries. ",
      {t:"Research proves that growth collapses once debt passes 90% of GDP.", flag:true, why:"Herndon, Ash and Pollin found errors that weakened the 90% result, and Reinhart and Rogoff said it was not a sudden cliff."},
      " ",
      {t:"Economists still debate whether high debt causes slow growth or slow growth causes high debt.", flag:false, why:"This states the causation question fairly."},
      " ",
      {t:"Japan’s high debt shows that any country can borrow without limit.", flag:true, why:"Japan’s currency, lenders and r below g are special. Other countries have faced crises at lower ratios."},
      " ",
      {t:"The IMF’s April 2026 Fiscal Monitor projected global debt to reach 100% of GDP by 2029.", flag:false, why:"This matches the source and gives its date."},
      " ",
      {t:"So debt doesn’t matter at all.", flag:true, why:"Both sides agree debt matters; they disagree about how much and when."}
    ]},
    {id:"e2u16-l10-x6", after:4, type:"mcq", q:"Which statement about fiscal rules is accurate?", options:[
      {t:"The EU treaties use reference values of a 3% deficit and 60% debt, and reformed EU rules came into force in April 2024", ok:true, why:"Correct. The reform added medium-term plans based mainly on a spending path."},
      {t:"Fiscal rules are set by the central bank", why:"Fiscal rules limit governments. Governments, parliaments or treaties set them."},
      {t:"Every country has the same fiscal rule", why:"Rules differ widely, and some countries have none."},
      {t:"Economists agree that strict rules are always best", why:"Supporters stress trust; critics say rigid rules can force cuts at the wrong time."}
    ]},
    {id:"e2u16-l10-x7", after:4, type:"explain", q:"A commentator asks: “What is the safe level of government debt?” Explain why economists don’t give one number, using at least two factors from this lesson.", size:"4–5 sentences", model:"There is no single safe number because the burden of debt depends on more than its size. If interest rates are below nominal growth, the debt ratio tends to fall even with some deficits; if rates are above growth, it rises. Debt in the country’s own currency held by domestic lenders is easier to carry than foreign-currency debt held by investors who can leave quickly. Trust and the ability to raise taxes also matter. That is why Japan carries debt above 200% of GDP, while some countries have had crises at much lower levels.", points:["Says the burden depends on more than the ratio", "Explains r versus g", "Mentions currency or who holds the debt", "Uses an example such as Japan compared with countries in crisis"]}
   ],
   apply:{
    intro:"Look at how a real government’s debt ratio is expected to change, and how the debate is reported.",
    tasks:[
     {t:"Find r, g and the primary balance", how:[
       "Choose a country. Find its debt-to-GDP ratio and primary balance from the IMF Fiscal Monitor or the finance ministry.",
       "Find its ten-year government bond yield (a rough guide to r for new borrowing) and its forecast nominal GDP growth.",
       "Use the lesson’s formula to estimate next year’s ratio. Compare your estimate with an official forecast, if there is one."
     ], write:"Country… Debt ratio… Primary balance… r (bond yield)… g (nominal growth)… My estimate… Official forecast…"},
     {t:"Compare two views", how:[
       "Find two articles or reports about government debt in one country: one that stresses risks and one that stresses room to borrow.",
       "List the main evidence each gives.",
       "Note which factors from this lesson each one uses, and which ones it leaves out."
     ], write:"Article 1 and its evidence… Article 2 and its evidence… Factors used… Factors left out…"}
    ],
    proof:"An estimate of one country’s next debt ratio from r, g and the primary balance, with sources. Notes comparing two views on that country’s debt."
   },
   read:[
    {book:"osecon", where:"Chapter 30 “Government Budgets and Fiscal Policy”, section 30.7 “The Question of a Balanced Budget”, and Chapter 31 “The Impacts of Government Borrowing”, sections 31.1 “How Government Borrowing Affects Investment and the Trade Balance” and 31.4 “Fiscal Policy, Investment, and Economic Growth”", note:"Read it after this lesson. Chapter 31 explains crowding out: how government borrowing can affect private investment."}
   ]
  },
  /* ===================== LESSON 11 · Stabilizers and stimulus ===================== */
  {id:"e2u16-l11", title:"Fiscal policy in booms and slumps: stabilizers, stimulus and austerity", minutes:80,
   hook:{q:"A recession starts. Without any new law or vote, a government’s deficit grows quickly. Why?", options:["Someone made a mistake in the accounts","Tax revenue falls and spending on benefits rises by themselves when incomes and jobs fall","The central bank orders the government to spend more","Deficits always rise at the start of a year"], answer:1, reveal:"**Taxes fall and benefits rise by themselves.** People earn less, so they pay less income tax and VAT. More people lose jobs, so more claim unemployment benefits. These automatic changes cushion the fall in spending. This lesson looks at these automatic stabilizers, then at deliberate stimulus and the long debate about austerity."},
   goals:[
     "Explain how automatic stabilizers work, with a worked example",
     "Use the simple spending multiplier and explain why real multipliers are smaller and uncertain",
     "Describe stimulus programs after 2008 with dated figures",
     "Present the austerity debate fairly, with evidence on each side"
   ],
   learn:[
    {h:"Fiscal policy and the business cycle", body:[
      {lead:"In Unit 11 you met the [[business-cycle|business cycle]]: periods of growth followed by slowdowns and [[recession|recessions]]. Fiscal policy can make these swings smaller or larger."},
      "When total spending in the economy ([[aggregate-demand]]) falls, firms sell less, cut jobs and invest less. Government taxes and spending can push in the other direction. There are two ways this happens:",
      {table:[["","Automatic stabilizers","Discretionary fiscal policy"],["What it is","Taxes and spending that change by themselves with the economy","New decisions to change taxes or spending"],["Example","Unemployment benefits rise as jobs are lost","A new program to build roads, or a temporary tax cut"],["Speed","Immediate","Slow: it needs a plan, a vote and time to spend"]]}
    ]},
    {h:"Automatic stabilizers", body:[
      "**[[automatic-stabilizers|Automatic stabilizers]]** are parts of the tax and benefit system that make the ups and downs of the economy smaller. They work without any new decision.",
      {list:[
        "**Taxes.** When incomes and spending fall, income tax and VAT receipts fall too. With progressive income taxes (Lesson 8), receipts fall even faster than incomes, because people drop into lower brackets.",
        "**Benefits.** When people lose jobs, more claim unemployment benefits and other support. When the economy recovers, these payments fall again."
      ]},
      {ex:"An invented country collects about 25% of GDP in taxes.\n\nGDP falls from 2,000 to 1,900 billion in a recession.\nTax revenue: 25% of 2,000 = 500.\nTax revenue: 25% of 1,900 = 475.\nRevenue falls by 25 billion, with no change in tax law.\n\nBenefit spending also rises by 10 billion.\nThe deficit grows by about 25 + 10 = 35 billion automatically.\n\nHouseholds keep 35 billion more than they would have\nif taxes and benefits had stayed fixed in money terms.", label:"Worked example: stabilizers at work", mono:true},
      {fig:'<svg viewBox="0 0 340 250"><text class="s" x="170" y="16" text-anchor="middle">Over the business cycle</text><line class="d-ink" x1="20" y1="110" x2="330" y2="110" stroke-width="1" stroke-dasharray="4 4"/><path class="d-ink" d="M20 110C60 50 100 50 140 110S220 170 260 110S310 60 330 80" fill="none" stroke-width="3"/><text x="80" y="42" text-anchor="middle">boom</text><text x="200" y="186" text-anchor="middle">recession</text><rect class="d-sage" x="10" y="198" width="150" height="44" rx="8" stroke-width="2"/><text class="s" x="85" y="216" text-anchor="middle">In a boom: taxes up,</text><text class="s" x="85" y="232" text-anchor="middle">benefits down</text><rect class="d-rose" x="180" y="198" width="150" height="44" rx="8" stroke-width="2"/><text class="s" x="255" y="216" text-anchor="middle">In a recession: taxes</text><text class="s" x="255" y="232" text-anchor="middle">down, benefits up</text></svg>', alt:"A wavy line for the economy rises to a peak labeled boom, falls to a trough labeled recession, then rises again. Below, two boxes: in a boom, taxes up and benefits down; in a recession, taxes down and benefits up.", cap:"Automatic stabilizers lean against the cycle: they take more out in booms and put more in during recessions."},
      "How strong are they? It depends on the size of the tax and benefit system. Where taxes take a large share of GDP and unemployment insurance covers most workers, stabilizers are strong. Where many people work informally and few receive benefits, they are weaker. This is one reason why recessions can hit some households much harder in some countries than in others.",
      "Stabilizers also explain why deficits rise in recessions and fall in booms even when policy doesn’t change. Economists often estimate a **structural** or **cyclically adjusted** balance. This is what the budget balance would be if the economy were at its normal level. It is only an estimate, because the “normal level” is uncertain."
    ]},
    {h:"Stimulus and the multiplier", body:[
      "In a deep recession, governments sometimes add **[[fiscal-stimulus|fiscal stimulus]]**. This means planned tax cuts or extra spending to support demand.",
      "Why might 100 billion of extra spending raise GDP by more than 100 billion? Because spending becomes someone’s income. The builder who is paid for a new school spends part of that income at shops, whose owners spend part of theirs, and so on. This chain is the **[[fiscal-multiplier|multiplier]]**.",
      {ex:"Simple textbook model: people spend 60% of each extra unit of income.\n\nRound 1: the government spends 100.\nRound 2: those paid spend 60% of 100 = 60.\nRound 3: 60% of 60 = 36.\nRound 4: 60% of 36 = 21.6.\n…and so on.\n\nTotal = 100 ÷ (1 − 0.6) = 100 × 2.5 = 250.\nMultiplier = 1 ÷ (1 − share spent) = 2.5.", label:"Worked example: the simple multiplier", mono:true},
      "Real multipliers are much smaller than this simple model suggests. Part of each extra unit of income goes on taxes, on imports from other countries, or into savings. Government borrowing may also push up interest rates and reduce private investment, which is called **crowding out**. And people may save more if they expect higher taxes later.",
      "Estimates of real multipliers vary widely between studies, countries and situations. Many studies find larger multipliers in deep recessions, especially when interest rates are near zero. In normal times they tend to be smaller, because the central bank may raise rates to offset the stimulus.",
      {h:"Stimulus after 2008"},
      "During the global financial crisis many governments used stimulus. China announced a package of 4 trillion yuan in November 2008, much of it for infrastructure. In February 2009 the United States passed the American Recovery and Reinvestment Act. It was estimated at 787 billion dollars when passed. The Congressional Budget Office later put its total cost at about 830 billion dollars over 2009–2019. Even larger programs followed the COVID-19 pandemic in 2020 in many countries.",
      "Discretionary policy has practical problems. It takes time to see a recession, agree a plan and spend the money; by then the recession may be ending. Temporary measures can be hard to remove later. And spending chosen in a hurry may be poorly chosen."
    ]},
    {h:"The austerity debate", body:[
      "**Austerity** means cutting spending or raising taxes to reduce a deficit. After 2010, many governments, especially in Europe, chose austerity because their debt had risen sharply in the crisis. Whether this helped or harmed growth is one of the biggest debates in recent economics.",
      {table:[["Some economists argued","Others argued"],["Cutting deficits restores lenders’ trust and lowers interest rates, which can support growth.","In a deep recession, cuts reduce demand further and can make the slump deeper."],["Alberto Alesina and Silvia Ardagna (2010) found that growth followed some deficit cuts. These were cuts made mainly in spending.","Olivier Blanchard and Daniel Leigh of the IMF (2013) found that forecasts of growth were too high where cuts were largest. So the multipliers were bigger than expected."],["Without early action, debt could reach levels that trigger a crisis (Lesson 10).","Cutting during a slump may even raise the debt ratio, because GDP falls too."]]},
      "There is some agreement now. Many economists accept that timing matters a great deal. Cuts tend to hurt more in a deep recession with interest rates near zero than in a boom. They still disagree about how large the effects are and what to do in a particular country.",
      {h:"Fiscal and monetary policy together"},
      "Fiscal and monetary policy act on the same economy. When interest rates are near zero, fiscal policy may have to do more of the work. When inflation is high, stimulus can add to it, and the central bank may respond by raising rates. Economists still debate, for example, how much the large US stimulus of 2021 added to the rise in inflation that followed, compared with supply problems and energy prices.",
      {key:"Automatic stabilizers cushion every downturn without a vote. Discretionary stimulus and austerity are deliberate choices, and economists disagree about their size and timing."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["If the deficit rises in a recession, the government must be spending carelessly.","Much of it comes from automatic stabilizers: lower tax revenue and more benefit claims."],["Every unit of stimulus raises GDP by 2.5 units.","That is the simplest textbook model. Real multipliers are smaller and vary by situation."],["Austerity always lowers the debt ratio.","If GDP falls a lot, the ratio can rise even as the deficit falls."],["Economists agree on whether austerity works.","They broadly agree that timing matters, but still disagree about the size of the effects."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["automatic-stabilizers","fiscal-stimulus","fiscal-multiplier","austerity","fiscal-policy","business-cycle"]}
    ]}
   ],
   try:[
    {id:"e2u16-l11-x1", after:1, type:"sort", q:"Is each change an automatic stabilizer or discretionary fiscal policy?", buckets:["Automatic stabilizer","Discretionary policy"], items:[
      {t:"Income tax receipts fall as wages fall in a recession.", b:0, why:"No decision was needed: lower incomes mean less tax."},
      {t:"Parliament votes for a new road-building program.", b:1, why:"This is a deliberate new spending decision."},
      {t:"More people claim unemployment benefits as jobs are lost.", b:0, why:"The existing rules pay out more when unemployment rises."},
      {t:"The government cuts VAT for six months to boost spending.", b:1, why:"A temporary tax cut is a deliberate choice."},
      {t:"VAT receipts rise in a boom as people spend more.", b:0, why:"Higher spending raises revenue automatically."}
    ]},
    {id:"e2u16-l11-x2", after:1, type:"number", q:"An invented country collects 30% of GDP in taxes. GDP falls from 1,000 billion to 950 billion pesos. With no change in tax rules, by how much does tax revenue fall?", answer:15, tol:0, unit:"billion pesos", why:"Before: 30% of 1,000 = 300. After: 30% of 950 = 285. Revenue falls by 300 − 285 = **15 billion pesos**.", wrongs:[
      {v:50, tol:0, why:"50 is the fall in GDP. Revenue falls by 30% of that."},
      {v:285, tol:0, why:"285 is the new revenue. The question asks how much it falls."},
      {v:5, tol:0, why:"5 would be 10% of the fall in GDP. The tax share here is 30%."}
    ], hint2:"30% of the fall in GDP."},
    {id:"e2u16-l11-x3", after:2, type:"number", q:"In the simple multiplier model, people spend 80% of each extra unit of income. What is the multiplier?", answer:5, tol:0.01, unit:"", why:"Multiplier = 1 ÷ (1 − 0.8) = 1 ÷ 0.2 = **5**. Real multipliers are much smaller, because of taxes, imports, saving and crowding out.", wrongs:[
      {v:1.25, tol:0.01, why:"1.25 is 1 ÷ 0.8. Divide by the share **not** spent: 1 − 0.8 = 0.2."},
      {v:0.8, tol:0.01, why:"0.8 is the share spent, not the multiplier."},
      {v:0.2, tol:0.01, why:"0.2 is the share not spent. The multiplier is 1 divided by it."}
    ], hint2:"1 ÷ (1 − 0.8)."},
    {id:"e2u16-l11-x4", after:2, type:"mcq", q:"Why are real fiscal multipliers usually smaller than the simple textbook model suggests?", options:[
      {t:"Part of each extra unit of income goes on taxes, imports or saving, and borrowing can crowd out private investment", ok:true, why:"Correct. Each of these reduces how much of the spending passes on to the next round."},
      {t:"Governments are not allowed to spend money in recessions", why:"Governments can and do spend in recessions."},
      {t:"Money spent by the government disappears from the economy, because it is not used to make anything new", why:"Government spending becomes someone’s income. The question is how much is passed on."},
      {t:"Multipliers are always exactly 1", why:"Estimates vary; many are below or above 1 depending on the situation."}
    ]},
    {id:"e2u16-l11-x5", after:3, type:"match", q:"Match each statement to the side of the austerity debate it supports.", pairs:[
      ["Cutting deficits restores lenders’ trust and lowers interest rates","For early deficit cuts","Lower rates could support investment and growth."],
      ["Growth forecasts were too high where cuts were largest (Blanchard and Leigh, 2013)","Against cuts in a slump: multipliers were bigger","It suggests multipliers were bigger than assumed."],
      ["Some spending-based cuts were followed by growth (Alesina and Ardagna, 2010)","For spending-based cuts","They argued the composition of cuts matters."],
      ["Cutting in a slump can raise the debt ratio because GDP falls","Against cuts in a slump: the ratio may not improve","The denominator, GDP, shrinks too."]
    ]},
    {id:"e2u16-l11-x6", after:3, type:"mcq", q:"Interest rates are near zero and the economy is in a deep recession. According to many studies, what is likely true about fiscal multipliers?", options:[
      {t:"They tend to be larger than in normal times", ok:true, why:"Correct. With rates near zero, the central bank isn’t raising rates to offset stimulus, and many resources are unused."},
      {t:"They are zero, because rates are near zero", why:"Low rates don’t make fiscal policy useless; many studies find bigger effects then."},
      {t:"They are exactly the same in every situation", why:"Estimates vary with the economy’s situation."},
      {t:"They are always negative", why:"Negative multipliers aren’t the usual finding, especially in deep recessions."}
    ]},
    {id:"e2u16-l11-x7", after:3, type:"explain", q:"Explain how automatic stabilizers cushion a recession. Then give one reason why a government may still choose extra stimulus, or choose austerity instead.", size:"4–5 sentences", model:"When incomes fall in a recession, people pay less income tax and VAT, and more people claim unemployment benefits. This happens without any new decision, so households keep more income and the fall in spending is smaller, while the deficit grows. In a deep recession, governments may add stimulus because stabilizers alone may not be enough, especially when interest rates are near zero and multipliers may be larger. Other governments choose austerity because they worry that high debt will lose lenders’ trust and raise interest rates. Economists disagree about which is better and agree that timing matters.", points:["Explains how taxes fall and benefits rise automatically", "Links this to a smaller fall in spending and a larger deficit", "Gives a reason for stimulus", "Gives a reason for austerity or notes the debate about timing"]}
   ],
   apply:{
    intro:"Look for fiscal policy over the business cycle in real data and debates.",
    tasks:[
     {t:"Spot stabilizers in the numbers", how:[
       "Find your country’s budget balance (as % of GDP) for a recession year and the years just before and after. The IMF Fiscal Monitor, OECD or finance ministry data will work.",
       "Note what happened to the deficit as the economy slowed and recovered.",
       "Find whether the government also passed a stimulus program that year, and how large it was."
     ], write:"Country and years… Budget balance each year… Did the deficit rise in the slump?… Any stimulus program, and its size…"},
     {t:"Read both sides", how:[
       "Find one article or report that supports deficit cuts in some country and one that opposes them.",
       "Note the evidence each gives: multipliers, interest rates, debt levels, growth forecasts.",
       "Write which arguments from this lesson each article uses, and what it leaves out."
     ], write:"Article for cuts and its evidence… Article against and its evidence… Lesson arguments used… What each leaves out…"}
    ],
    proof:"Budget balances for the years around one recession. A note on stabilizers and any stimulus. A comparison of two articles on cutting deficits."
   },
   read:[
    {book:"osecon", where:"Chapter 30 “Government Budgets and Fiscal Policy”, sections 30.4 “Using Fiscal Policy to Fight Recession, Unemployment, and Inflation”, 30.5 “Automatic Stabilizers” and 30.6 “Practical Problems with Discretionary Fiscal Policy”", note:"Read it after this lesson. The examples are from the United States."}
   ]
  },
  /* ===================== LESSON 12 · Redistribution, and where next ===================== */
  {id:"e2u16-l12", title:"Inequality and redistribution, and where to go next", minutes:80,
   hook:{q:"In 1975 the economist Arthur Okun described moving income from richer to poorer people through taxes and transfers. What did he compare it to?", options:["A sealed pipeline that loses nothing","Carrying water in a leaky bucket","Pouring water from a bigger glass into a smaller one, with no cost","A river that always flows downhill"], answer:1, reveal:"**A leaky bucket.** Okun argued that some income is lost on the way, through running costs and weaker incentives. Society must decide how much loss is worth accepting for more equality. Later research has argued about how big the leaks really are. This lesson looks at the tools governments use to change who gets what, how to measure their effect, and that debate. It ends with a look back at the whole Economics primer and where to go next."},
   goals:[
     "Tell market income from disposable income, and measure how taxes and transfers change the gap between rich and poor",
     "Describe the main tools for sharing income: progressive taxes, cash payments, social insurance and public services",
     "Present the debate about redistribution and growth fairly, with evidence on each side",
     "Use a checklist to read economic news critically"
   ],
   learn:[
    {h:"Before and after taxes and transfers", body:[
      {lead:"**[[redistribution|Redistribution]]** means government action that changes how income is shared. It uses taxes, transfers and public services."},
      "In Unit 3 of the Sociology primer you met ways to measure inequality. One was the [[gini-coefficient|Gini coefficient]] (see {{measuring-inequality}}). Economists often compare two kinds of income:",
      {list:[
        "**Market income**: what people earn from work, businesses and savings, before the government steps in.",
        "**Disposable income**: market income minus taxes, plus cash **transfers** such as pensions and benefits. It is what people can actually spend or save."
      ]},
      {ex:"Five invented households, incomes in thousands of rupees:\n\n     Market   Taxes   Transfers   Disposable\nA        5       0       10           15\nB       15       1        6           20\nC       30       4        2           28\nD       50      10        0           40\nE      100      30        0           70\n\nTop ÷ bottom, market income:      100 ÷ 5  = 20 times.\nTop ÷ bottom, disposable income:   70 ÷ 15 = about 4.7 times.\n\nTaxes collected: 45. Transfers paid: 18.\nThe other 27 pays for public services.", label:"Worked example: measuring redistribution", mono:true},
      {fig:'<svg viewBox="0 0 340 290"><text class="s" x="170" y="16" text-anchor="middle">Income of five invented households (thousands)</text><text x="14" y="54" text-anchor="middle">A</text><rect class="d-sage" x="40" y="32" width="12" height="16" stroke-width="1.5"/><text class="s" x="58" y="45">5</text><rect class="d-gold" x="40" y="50" width="36" height="16" stroke-width="1.5"/><text class="s" x="82" y="63">15</text><text x="14" y="100" text-anchor="middle">B</text><rect class="d-sage" x="40" y="78" width="36" height="16" stroke-width="1.5"/><text class="s" x="82" y="91">15</text><rect class="d-gold" x="40" y="96" width="48" height="16" stroke-width="1.5"/><text class="s" x="94" y="109">20</text><text x="14" y="146" text-anchor="middle">C</text><rect class="d-sage" x="40" y="124" width="72" height="16" stroke-width="1.5"/><text class="s" x="118" y="137">30</text><rect class="d-gold" x="40" y="142" width="67" height="16" stroke-width="1.5"/><text class="s" x="113" y="155">28</text><text x="14" y="192" text-anchor="middle">D</text><rect class="d-sage" x="40" y="170" width="120" height="16" stroke-width="1.5"/><text class="s" x="166" y="183">50</text><rect class="d-gold" x="40" y="188" width="96" height="16" stroke-width="1.5"/><text class="s" x="142" y="201">40</text><text x="14" y="238" text-anchor="middle">E</text><rect class="d-sage" x="40" y="216" width="240" height="16" stroke-width="1.5"/><text class="s" x="286" y="229">100</text><rect class="d-gold" x="40" y="234" width="168" height="16" stroke-width="1.5"/><text class="s" x="214" y="247">70</text><rect class="d-sage" x="40" y="266" width="14" height="14"/><text class="s" x="60" y="278">market income</text><rect class="d-gold" x="180" y="266" width="14" height="14"/><text class="s" x="200" y="278">disposable income</text></svg>', alt:"Paired bars for five invented households, A to E. Market income: 5, 15, 30, 50 and 100 thousand. Disposable income after taxes and transfers: 15, 20, 28, 40 and 70 thousand. The bars for A and B grow, and the bars for D and E shrink.", cap:"After taxes and transfers, the gap between the top and the bottom household shrinks from 20 times to about 4.7 times."},
      "The gap between the top and bottom household shrank from 20 times to about 4.7 times. Real systems also provide services **in kind**, such as public schools and health care. These aren’t counted in disposable income, but they often matter most to households with low incomes.",
      "How much redistribution happens differs greatly between countries. It depends on how progressive the taxes are, how large the transfers are, and who receives them. OECD research by Mikkel Hermansen (2017) looked at changes over time in its member countries. It found that the changes came mainly from cash transfers. Income taxes played a smaller and more varied role."
    ]},
    {h:"The main tools", body:[
      {table:[["Tool","How it works","Examples"],["Progressive taxes","Higher incomes pay a larger share (Lesson 8)","Income taxes with rising brackets"],["Means-tested transfers","Paid only to people below an income or wealth limit","Housing support; income support for low-income families"],["Universal transfers","Paid to everyone in a group, whatever their income","Child benefits in some countries; universal pensions"],["Conditional cash transfers","Paid to poor families who meet conditions, such as school attendance","Mexico’s Progresa (1997); Brazil’s Bolsa Família (2003)"],["Social insurance","People pay in while working and receive support when sick, old or unemployed","Public pensions; unemployment and health insurance"],["Public services","Provided free or cheaply to all","Schools, clinics, public transport"]]},
      "**[[social-insurance|Social insurance]]** has a long history. Germany, under Otto von Bismarck, started public health insurance in 1883. Accident and old-age insurance followed later in the 1880s. Many countries now combine social insurance with tax-funded pensions for people who never paid in (see [[social-pension]] and {{care-and-pensions}} in Unit 4 of the Sociology primer).",
      "Each tool has trade-offs. Means-tested transfers send help where it is most needed. But they can be complex and may not reach everyone who qualifies. They can also discourage extra work if benefits are withdrawn quickly as income rises. Universal transfers are simple and reach everyone, but they cost more for the same help to the poorest. Conditional transfers link help to school or health visits; research found positive effects on school attendance in several countries, though some critics question whether the conditions themselves are needed.",
      {h:"A new idea under test: basic income"},
      "A **universal basic income** would pay every adult a regular amount with no conditions. Finland tested a version from 2017 to 2018, paying 560 euros a month to 2,000 unemployed people. The study found small effects on employment and better reported well-being. Supporters see basic income as simple and dignified; critics point to its high cost and possible effects on work. Trials so far have been small and short, so the evidence is limited."
    ]},
    {h:"The debate: does redistribution cost growth?", body:[
      "In 1975 the economist Arthur Okun wrote *Equality and Efficiency: The Big Tradeoff*. He compared redistribution to carrying water in a **leaky bucket**. Some income is lost on the way through administration costs and weaker incentives to work, save and invest. Society must decide how much leakage is worth accepting for more equality.",
      {table:[["Some economists stress the costs","Others stress the benefits"],["High tax rates on extra income can reduce work, saving and investment. OECD research (Johansson and others, 2008) found that high top income tax rates can slow productivity growth, and that taxes on company profits harm growth most.","IMF staff (Ostry, Berg and Tsangarides, 2014) found little sign that sharing income harmed growth, except in extreme cases."],["Benefits withdrawn quickly as income rises can trap people in low work.","Lower inequality was linked with faster and longer-lasting growth in the same study."],["Complex systems are costly to run and may be misused.","Help with health and schooling builds skills ([[human-capital]]). That raises future incomes."]]},
      "Both sides use evidence. Studies of single programs often find real effects on work when benefits are withdrawn sharply. Studies across countries often find no clear harm to growth from usual levels of redistribution. How much equality to aim for is also a question of values, which economics alone can’t answer. Unit 9 called these normative questions."
    ]},
    {h:"Looking back: what the Economics primer covered", body:[
      "You have now finished the four units of the Economics primer. Here is the path you followed:",
      {list:[
        "**Unit 9** showed how economists think. It covered scarcity, trade-offs, the cost of choices, incentives and models.",
        "**Unit 10** looked inside markets: supply, demand, prices and what happens when markets fail.",
        "**Unit 11** stepped back to the whole economy: GDP, growth, inflation, jobs and the business cycle.",
        "**Unit 12**, this unit, covered money, banks, central banks, markets and crises. Then it covered taxes, budgets, debt and sharing income."
      ]},
      {h:"How to keep reading economic news"},
      "Economic news is full of numbers. A few habits from this primer will help you read it with care:",
      {ol:[
        "**Find the source and the date.** Is the figure from a statistics office, a central bank or the IMF? When was it published?",
        "**Nominal or real?** Has the number been adjusted for inflation (Lesson 3)?",
        "**Percent or percentage points?** A rate rising from 2% to 3% is a rise of 1 percentage point, or 50%.",
        "**Flow or stock?** Is it a deficit or a debt? Income or wealth (Lesson 9)?",
        "**Compared with what?** Per person? As a share of GDP? With which year or country?",
        "**Cause or correlation?** Does the story show that one thing caused another, or only that they happened together?",
        "**Whose view?** On contested questions, look for the strongest version of the other side."
      ]},
      {h:"Where next"},
      "Want to go further? **International Studies, Unit 14** (Economics for international affairs) uses these tools for trade, exchange rates and the balance of payments. **International Studies, Unit 16** (International political economy) looks at the dollar, the IMF, financial crises and debt between countries. The Political Science primer (Units 13–16 of the Social Science Primers) comes next. It looks at how the governments that make fiscal policy are chosen and held to account.",
      "Economics can seem like a world of experts and charts. But its basic questions are ones everyone faces: what to give up, what to save, who pays, and who benefits. You now have the words and the tools to follow those debates, check the numbers, and form your own views. Well done.",
      {key:"Taxes and transfers can greatly change who gets what. How much they should do is partly a question of evidence and partly a question of values."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Redistribution happens only through taxes on the rich.","Cash transfers such as pensions and benefits play a large part, and so do services in kind."],["Economists agree that redistribution always harms growth.","Evidence is mixed. Costs appear in some programs. Studies across countries often find little harm at usual levels."],["Means-tested benefits always reach everyone who qualifies.","Many people who could claim don’t. The rules may be hard, they may not know, or they may feel shame."],["Disposable income includes free schools and clinics.","Those are services in kind, usually counted separately."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["redistribution","social-insurance","gini-coefficient","social-pension","human-capital"]}
    ]}
   ],
   try:[
    {id:"e2u16-l12-x1", after:0, type:"number", q:"Before taxes and transfers, the richest household in an invented town earns 80,000 euros and the poorest 8,000. After taxes and transfers, the richest has 60,000 and the poorest 15,000. How many times the poorest household’s income does the richest have **after** taxes and transfers?", answer:4, tol:0.01, unit:"times", why:"60,000 ÷ 15,000 = **4 times**. Before, it was 80,000 ÷ 8,000 = 10 times, so the gap shrank a lot.", wrongs:[
      {v:10, tol:0.01, why:"10 is the ratio before taxes and transfers (80,000 ÷ 8,000)."},
      {v:45000, tol:0, why:"45,000 is the difference in euros. The question asks how many times larger."},
      {v:0.25, tol:0.01, why:"0.25 divides the poorest by the richest. Divide the richest by the poorest."}
    ], hint2:"Richest after ÷ poorest after."},
    {id:"e2u16-l12-x2", after:1, type:"match", q:"Match each program to the kind of tool it is.", pairs:[
      ["A monthly payment to poor families whose children attend school","Conditional cash transfer","Payment is linked to a condition, like Progresa or Bolsa Família."],
      ["A pension paid from contributions made during working life","Social insurance","People pay in while working and receive support later."],
      ["A payment to every family with a child, whatever its income","Universal transfer","Everyone in the group receives it."],
      ["Help with rent only for households below an income limit","Means-tested transfer","Eligibility depends on income or wealth."],
      ["Free primary schools for all children","Public service in kind","It is a service, not a cash payment."]
    ]},
    {id:"e2u16-l12-x3", after:1, type:"mcq", q:"A government replaces a means-tested benefit with a universal one of the same size. What is the main trade-off?", options:[
      {t:"It becomes simpler and reaches everyone, but costs more to give the same help to the poorest", ok:true, why:"Correct. Universal payments also go to people who don’t need them, so the cost rises."},
      {t:"It becomes cheaper, but reaches fewer people", why:"Benefits paid to everyone usually cost more, because everyone in the group gets them."},
      {t:"Nothing important changes, because the payment stays the same size for each person who receives it", why:"Who receives it changes, and so does the total cost."},
      {t:"It stops being a transfer and becomes a tax", why:"It is still a transfer: a payment from the government."}
    ]},
    {id:"e2u16-l12-x4", after:2, type:"sort", q:"Sort these points into the two sides of the redistribution debate.", buckets:["Stresses costs","Stresses benefits or little harm"], items:[
      {t:"High tax rates on extra income can reduce work and investment.", b:0, why:"This is the main efficiency concern."},
      {t:"IMF staff found little evidence that redistribution harmed growth, except in extreme cases.", b:1, why:"Ostry, Berg and Tsangarides (2014)."},
      {t:"Benefits withdrawn quickly as income rises can discourage extra work.", b:0, why:"A concern found in studies of some programs."},
      {t:"Support for health and education builds skills that raise future incomes.", b:1, why:"Redistribution can invest in human capital."},
      {t:"Okun’s “leaky bucket”: some income is lost on the way.", b:0, why:"Okun (1975) described the costs of moving income."}
    ]},
    {id:"e2u16-l12-x5", after:3, type:"spot", q:"Use the news-reading checklist. Tap the parts of this headline story that need checking or are misleading.", ask:"need checking or misleading", parts:[
      {t:"“Wages soared 8% last year!”", flag:true, why:"Nominal or real? If inflation was 7%, real wages rose only about 1%."},
      " says a report ",
      {t:"published by the national statistics office in March 2026.", flag:false, why:"A named official source and a date: good."},
      " ",
      {t:"Interest rates jumped from 2% to 3%, a 1% rise.", flag:true, why:"That is a 1 percentage point rise, or a 50% rise. The wording mixes the two."},
      " ",
      {t:"The government cut its deficit, so its debt is falling.", flag:true, why:"A smaller deficit still adds to debt."},
      " ",
      {t:"Debt was 75% of GDP, according to the IMF’s April 2026 Fiscal Monitor.", flag:false, why:"The figure is given relative to GDP with its source and date."}
    ]},
    {id:"e2u16-l12-x6", after:3, type:"explain", q:"Explain what redistribution is and name two tools a government can use. Then say why economists disagree about how much there should be.", size:"4–5 sentences", model:"Redistribution means the government changes how income is shared, so that disposable income is more equal than market income. Two tools are progressive taxes, where higher incomes pay a larger share, and cash transfers such as pensions or benefits; social insurance and free public services also help. Some economists stress costs: high tax rates and benefits withdrawn quickly can weaken incentives to work and invest, as in Okun’s leaky bucket. Others point to evidence, such as IMF staff research in 2014, that typical redistribution has not harmed growth. How much equality to aim for is also a question of values.", points:["Defines redistribution using market and disposable income", "Names two tools correctly", "Gives an argument about costs or incentives", "Gives evidence or an argument on the other side, or notes the role of values"]}
   ],
   apply:{
    intro:"Finish the Economics primer by looking at redistribution in your own country and reading one piece of economic news with your new checklist. Don’t share personal financial details.",
    tasks:[
     {t:"Find how much redistribution your country does", how:[
       "Find inequality figures for your country before and after taxes and transfers. Good sources are the OECD Income Distribution Database, the World Bank or your statistics office.",
       "Note the Gini coefficient (or another measure) for market income and for disposable income, with the year.",
       "Find one cash payment program in your country. Note who receives it. Is it means-tested, universal or conditional?"
     ], write:"Measure and source… Before taxes and transfers… After… Year… One program and its type…"},
     {t:"Read one economic news story with the checklist", how:[
       "Choose any news story with economic numbers: inflation, interest rates, the budget, debt or jobs.",
       "Go through the seven checklist questions from this lesson and note an answer to each.",
       "Write two sentences: what the story shows well, and what you would want to check before believing it."
     ], write:"Story and date… Source… Nominal or real… Percent or points… Flow or stock… Compared with what… Cause or correlation… Whose view… My two sentences…"}
    ],
    proof:"Inequality figures for one country, before and after taxes and transfers. One transfer program and its type. One news story checked with the seven questions."
   },
   read:[
    {book:"osecon", where:"Chapter 15 “Poverty and Economic Inequality”, sections 15.3 “The Safety Net” and 15.5 “Government Policies to Reduce Income Inequality”", note:"Read it after this lesson. The examples are from the United States."},
    {book:"soc", where:"Chapter 9 “Social Stratification in the United States”", note:"Optional: a sociology view of inequality, to connect with Unit 3 of the Sociology primer."}
   ]
  },
  ],
  checkpoint:["e2u16-q02","e2u16-q08","e2u16-q14","e2u16-q20","e2u16-q26","e2u16-q32","e2u16-q38","e2u16-q44","e2u16-q50","e2u16-q56","e2u16-q62","e2u16-q68"],
  cpBank:[
   {id:"e2u16-cp01", lesson:"e2u16-l1", level:1, q:"In a small town, many shops accept prepaid phone credit as payment for snacks and bus fares. Prices are still written in the national currency. Which function of money is phone credit mainly doing here?", options:[
     {t:"Unit of account", why:"Prices are still stated in the national currency, so the national currency is the unit of account."},
     {t:"Medium of exchange", ok:true, why:"Right. People use phone credit to pay, which is the medium-of-exchange function."},
     {t:"Store of value", why:"Nothing suggests people keep phone credit to spend much later. They use it to pay."},
     {t:"Legal tender status in law", why:"Legal tender is a legal status of official money, not one of the three functions."}]},
   {id:"e2u16-cp02", lesson:"e2u16-l2", level:2, q:"A bank with capital of 100 million rupees and loans of 1,000 million makes 200 million of new loans, crediting the borrowers’ accounts. Its capital doesn’t change. What happens?", options:[
     {t:"Deposits fall by 200 million, because savers’ money was lent out", why:"Loans create new deposits; they don’t take money from savers’ accounts."},
     {t:"Deposits rise by 200 million, and capital as a share of loans falls from 10% to about 8.3%", ok:true, why:"Correct. The loans create deposits, and the same capital now backs 1,200 million of loans: 100 ÷ 1,200 ≈ 8.3%."},
     {t:"Capital rises by 200 million, because the bank now has 200 million more assets on its balance sheet than before", why:"Both sides of the balance sheet rise together. So capital, the gap between them, stays the same."},
     {t:"Nothing changes until the borrowers spend the money", why:"The deposits exist as soon as the loans are made. Spending only moves them."}]},
   {id:"e2u16-cp03", lesson:"e2u16-l3", level:2, q:"A savings account pays 9% a year in a country where inflation is 12%. Using the exact method, what is the real interest rate?", options:[
     {t:"About +21%", why:"That adds inflation. Inflation reduces buying power, so the real rate is lower than the nominal rate."},
     {t:"About +3%", why:"That subtracts the wrong way round (12 − 9). The nominal rate is the smaller number here."},
     {t:"About −2.7%", ok:true, why:"Correct: 1.09 ÷ 1.12 − 1 ≈ −0.027. The quick method gives −3%."},
     {t:"Exactly 0%, because both rates are high", why:"High rates don’t cancel unless they are equal. Here inflation is higher."}]},
   {id:"e2u16-cp04", lesson:"e2u16-l4", level:3, q:"A central bank’s target is 2%. Inflation today is 2.1%, but its forecast shows 3.5% in 18 months because wages are rising fast. What is the bank most likely to do, and why?", options:[
     {t:"Raise its policy rate now, because rate changes take a year or more to work and it acts on forecasts", ok:true, why:"Right. Its mandate is about future inflation, and the lag means waiting until inflation reaches 3.5% would be too late."},
     {t:"Do nothing for now, because today’s inflation of 2.1% is almost exactly on its 2% target, so no action is needed yet", why:"Today’s figure matters less than the forecast, because policy works with a long lag."},
     {t:"Cut its policy rate to support wage growth", why:"Cutting would add to demand when the forecast already shows inflation above target."},
     {t:"Ask the finance ministry to set a new tax on wages", why:"Taxes are fiscal policy. The central bank uses its own tools to meet its mandate."}]},
   {id:"e2u16-cp05", lesson:"e2u16-l5", level:2, q:"With its policy rate near zero, a central bank begins buying large amounts of ten-year government bonds with newly created reserves. What is the most direct effect?", options:[
     {t:"Ten-year bond prices fall sharply and their yields rise to new highs", why:"Heavy buying pushes prices up, not down. Higher prices mean lower yields."},
     {t:"Households receive new banknotes in the mail", why:"QE creates reserves to buy bonds in the market. It doesn’t send out notes."},
     {t:"The policy rate rises above zero", why:"QE is used because the policy rate can’t be cut further. It doesn’t raise the policy rate."},
     {t:"Ten-year bond prices rise and long-term interest rates fall", ok:true, why:"Correct. This is how QE tries to lower long-term borrowing costs."}]},
   {id:"e2u16-cp06", lesson:"e2u16-l6", level:1, q:"A bond has a fixed coupon of 4% of its face value. Market interest rates on similar new bonds fall to 2%. What happens to the bond’s price?", options:[
     {t:"It falls below its face value", why:"Prices fall when market rates rise. Here rates fell."},
     {t:"It rises above its face value", ok:true, why:"Correct. Its 4% coupon is now more attractive than new bonds at 2%, so buyers pay more for it."},
     {t:"It stays exactly at its face value", why:"The price adjusts so that its yield matches market rates."},
     {t:"The coupon changes to 2%", why:"The coupon is fixed. The price changes instead."}]},
   {id:"e2u16-cp07", lesson:"e2u16-l7", level:3, q:"Bank Q’s deposits come mostly from large firms with balances far above the deposit insurance limit. It has put much of their money into long-term bonds. Interest rates then rise quickly. Why is Bank Q at special risk of a run?", options:[
     {t:"Rising rates automatically raise its deposit insurance limit", why:"Deposit insurance limits are set by law and don’t rise with interest rates."},
     {t:"Its bonds gain value when rates rise, which worries depositors who expect the bank to take on even more risk", why:"Bond prices fall when rates rise, which is the problem."},
     {t:"Its bonds lose value as rates rise, and uninsured depositors have a strong reason to withdraw first", ok:true, why:"Right. Losses on long bonds plus large uninsured balances are the mix that brought down Silicon Valley Bank in 2023."},
     {t:"Large firms are not allowed to keep money in banks", why:"Firms can keep deposits in banks; the risk comes from the size of their balances and the bond losses."}]},
   {id:"e2u16-cp08", lesson:"e2u16-l8", level:2, q:"A country taxes income at a single 20% rate, but only on income above 10,000 pesos. Elena earns 20,000; Bilal earns 50,000. What kind of tax is this?", options:[
     {t:"Proportional, because there is only one tax rate for everyone who pays", why:"With the tax-free allowance, Elena pays 2,000 (10% of income) and Bilal 8,000 (16%). The average rate rises."},
     {t:"Regressive, because both pay the same rate", why:"Regressive means lower incomes pay a larger share. Here they pay a smaller share."},
     {t:"Progressive, because the average rate rises from 10% to 16%", ok:true, why:"Correct. The tax-free first 10,000 makes the average rate rise with income, even with a single rate."},
     {t:"Indirect, because it has an allowance", why:"An income tax is a direct tax whatever its allowance."}]},
   {id:"e2u16-cp09", lesson:"e2u16-l9", level:1, q:"Which news headline mixes up a flow and a stock?", options:[
     {t:"“Deficit narrows to 3% of GDP as tax revenue rises”", why:"This correctly describes the deficit, a yearly flow, shrinking."},
     {t:"“Government debt reaches 70% of GDP at the end of the fiscal year”", why:"This correctly describes the debt as a stock at one moment."},
     {t:"“Smaller deficit means national debt is now shrinking”", ok:true, why:"Correct. A smaller deficit still adds to the debt. Only a surplus reduces it in money terms."},
     {t:"“Interest payments rise to 2% of GDP this year”", why:"Interest paid during a year is a flow, and the headline treats it as one."}]},
   {id:"e2u16-cp10", lesson:"e2u16-l10", level:3, q:"A country’s debt is 90% of GDP. It pays an average interest rate of 2%, nominal GDP grows by 6%, and it runs a primary deficit of 1% of GDP. What happens to its debt ratio next year?", options:[
     {t:"It rises, because any deficit raises the ratio", why:"A deficit adds to debt, but GDP growing faster than the interest rate can more than offset it."},
     {t:"It falls to about 87.6%: growth well above the interest rate outweighs the deficit", ok:true, why:"Correct: 90 × 1.02 ÷ 1.06 ≈ 86.6, plus the primary deficit of 1 gives about 87.6%."},
     {t:"It stays at 90%, because debt and GDP both grow", why:"They grow at different rates, so the ratio changes."},
     {t:"It falls to about 85.6%, because a primary deficit lowers the ratio as well as growth does", why:"A primary deficit raises the ratio. Add 1, don’t subtract it."}]},
   {id:"e2u16-cp11", lesson:"e2u16-l11", level:3, q:"Two invented countries enter the same recession. Country A has a strongly progressive income tax and unemployment insurance for most workers. Country B relies on a flat sales tax and has little unemployment support. In which country do automatic stabilizers cushion demand more, and why?", options:[
     {t:"Country B, because its sales tax receipts fall whenever people spend less in shops", why:"Sales tax receipts do fall, but B lacks benefits that rise and taxes that fall faster than income."},
     {t:"Both equally, because the recession is the same", why:"Stabilizers depend on the tax and benefit system, which differs between A and B."},
     {t:"Neither, because stabilizers need a new law to work", why:"Automatic stabilizers work without new decisions. That is what makes them automatic."},
     {t:"Country A: its taxes fall faster than incomes, and more benefits are paid", ok:true, why:"Right. Taxes that rise with income and wide unemployment insurance are the strongest stabilizers."}]},
   {id:"e2u16-cp12", lesson:"e2u16-l12", level:2, q:"A headline says: “Wages up 6% this year!” Inflation over the same year was 8%. Using the news-reading checklist, what is the best first comment?", options:[
     {t:"It is a nominal figure: in real terms, wages fell by about 2%", ok:true, why:"Correct. Checking nominal versus real is on the checklist; 1.06 ÷ 1.08 − 1 ≈ −1.9%."},
     {t:"Wages rose by 14%, because both numbers are rising", why:"Inflation reduces what wages buy. Don’t add it."},
     {t:"The headline must be false, because wages can’t rise during inflation", why:"Wages can rise in money terms during inflation. The question is whether they rise faster than prices."},
     {t:"It shows a stock, not a flow", why:"A yearly wage change is a flow. The key issue is nominal versus real."}]}
  ],
  codex:[
   {id:"money-and-its-forms", title:"Money: what it does and the forms it takes", aka:["functions of money","fiat money","crypto-assets","CBDC"], tags:["economics","money","foundations"],
    summary:"Money is whatever people widely accept as payment. It works as a medium of exchange, a unit of account and a store of value, and it has taken forms from shells and coins to bank deposits.",
    levels:{
     starter:[
      "Without money, people would have to barter: swap goods directly. That only works when each side wants exactly what the other has, which economists call the **double coincidence of wants**.",
      "Money solves this. You sell what you have to anyone, receive money, and use it to buy what you need from someone else. People accept money because they trust that others will accept it from them too.",
      "Money does three jobs. It is a **medium of exchange** (used to pay), a **unit of account** (used to state prices) and a **store of value** (kept to spend later). It does the third job well only when inflation is low.",
      {key:"Money is defined by what it does: it pays, it measures, and it keeps value over time."}
     ],
     builder:[
      "Money has taken several forms, which often existed side by side:",
      {table:[["Form","Where its value comes from","Example"],["Commodity money","The thing itself","Gold and silver coins, salt, shells"],["Representative money","A promise to swap it for a commodity","Paper notes once exchangeable for gold"],["Fiat money","Law and trust","Today’s yen, rupees, pesos, euros"],["Bank deposits","A bank’s promise to pay","Balances in bank accounts, spent by card or app"]]},
      "The last big link between major currencies and gold ended on 15 August 1971, when the United States stopped exchanging dollars for gold with other governments. Since then the world’s main currencies have been fiat money.",
      "Today most money is bank deposits, not notes and coins. In 2014 the Bank of England estimated that deposits made up 97% of broad money in the United Kingdom. Cards, transfers and mobile-money apps mostly move these deposits from one account to another.",
      "To judge whether something new is money, check the three functions one by one. Something can do one job well and another badly."
     ],
     pro:[
      "**Crypto-assets** are private digital tokens recorded on shared databases such as blockchains, with no central bank behind them. Bitcoin began in January 2009. Supporters value payment without banks and, for some tokens, a fixed supply. Central banks and the IMF have pointed to large price swings, which weaken them as a unit of account and store of value, along with fraud, energy use and use in crime. **Stablecoins** try to hold a fixed value against a currency by holding reserves; they are only as safe as those reserves and the rules around them.",
      "**Central bank digital currencies** (CBDCs) are different: they are fiat money issued by a central bank in digital form. The Bahamas launched the Sand Dollar in October 2020 and Nigeria the eNaira in October 2021; many other central banks are studying or testing them.",
      "Rules change fast and differ by country. The EU’s Markets in Crypto-Assets Regulation has applied since 30 December 2024 (Titles III and IV, on stablecoins, since 30 June 2024), with a transitional period for existing providers that ended by 1 July 2026 at the latest; and El Salvador, which made bitcoin legal tender in September 2021, made its acceptance voluntary in early 2025. Always date any claim about crypto-asset rules.",
      "A historical note: many textbooks say money grew out of barter. Anthropologists such as Caroline Humphrey (1985) and David Graeber (2011) argued that no society has been found that ran mainly on barter, and that credit and records of debts came early. The functional definition of money works either way."
     ]},
    related:["how-banks-create-money","central-banks","interest-and-compounding"],
    read:[{book:"osecon", where:"Chapter 27 “Money and Banking”, sections 27.1 “Defining Money by Its Functions” and 27.2 “Measuring Money: Currency, M1, and M2”"}],
    sources:[{t:"Bank of England, “Money in the modern economy: an introduction”, Quarterly Bulletin 2014 Q1", url:"https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-in-the-modern-economy-an-introduction"},{t:"Federal Reserve History, “Nixon Ends Convertibility of US Dollars to Gold and Announces Wage/Price Controls”", url:"https://www.federalreservehistory.org/essays/gold-convertibility-ends"},{t:"IMF, Finance & Development, “The Ascent of CBDCs” (September 2022)", url:"https://www.imf.org/en/Publications/fandd/issues/2022/09/Picture-this-The-ascent-of-CBDCs"}],
    checked:"2026-12"},
   {id:"how-banks-create-money", title:"How banks create money", aka:["money creation","bank lending","money multiplier"], tags:["economics","banking","money"],
    summary:"When a commercial bank makes a loan, it creates a matching deposit, which is new money. Repaying a loan destroys money. Profit, risk, demand, rules and the central bank’s interest rate limit this.",
    levels:{
     starter:[
      "Many people think a bank lends out the savings that other customers have deposited. In fact, when a bank makes a loan, it adds the amount to the borrower’s account as a **new deposit**. No one else’s balance goes down.",
      "Because bank deposits are money, a new loan creates new money. When the borrower repays, the loan and the deposit shrink together, and that money disappears.",
      "The Bank of England explained this in a 2014 article, “Money creation in the modern economy”. It said most money in the modern economy is created by commercial banks making loans.",
      {key:"Loans create deposits. Repayments destroy them."}
     ],
     builder:[
      "A bank’s balance sheet shows how this works. **Assets** are what the bank owns or is owed: loans, bonds and reserves at the central bank. **Liabilities** are what it owes: mainly customers’ deposits. **Capital** is assets minus liabilities, the owners’ stake.",
      {ex:"Before: loans 800, reserves 200 | deposits 900, capital 100.\nNew loan of 500:\nloans 1,300, reserves 200 | deposits 1,400, capital 100.\nDeposits, and so money, rose by 500.", label:"A loan on the balance sheet", mono:true},
      "When the borrower pays someone at another bank, the deposit moves, and the first bank must send reserves to the other bank to settle. Most payments between banks cancel out each day, but a bank that lends much faster than its rivals keeps losing reserves.",
      "What limits lending? The bank must lend **profitably** in competition with other banks; it bears the **risk** that borrowers don’t repay; borrowers must **want** loans; **rules** require capital and liquid assets; and the **central bank’s interest rate** affects the cost of borrowing for everyone. The 2014 article called monetary policy the ultimate limit."
     ],
     pro:[
      "Many textbooks, including OpenStax *Principles of Economics* 3e (section 27.4), teach the **money multiplier**: the central bank fixes reserves, banks must hold a share of deposits as reserves, and deposits grow to reserves ÷ reserve ratio. The Bank of England’s 2014 article argued that this gets the order wrong in normal times. Banks lend first, based on profit and risk, and central banks supply the reserves needed at their chosen interest rate.",
      "Reserve requirements are no longer the binding limit in many systems. The United Kingdom has none, and the US Federal Reserve cut its requirement to zero in March 2020. In systems with large excess reserves after quantitative easing, the multiplier relationship breaks down further.",
      "Two points help avoid confusion. First, the central bank still creates **central bank money**: notes and reserves. Second, quantitative easing creates reserves and, when the central bank buys bonds from non-banks, deposits too. Commercial banks, though, create the bulk of broad money.",
      "Other institutions matter by country. Microfinance lenders make small loans; mobile-money providers usually hold customers’ funds in ordinary bank accounts and don’t create money by lending. Measures of money (M1, M2, M3) are defined differently in each country."
     ]},
    related:["money-and-its-forms","central-banks","monetary-policy-tools","banking-crises"],
    read:[{book:"osecon", where:"Chapter 27 “Money and Banking”, sections 27.3 “The Role of Banks” and 27.4 “How Banks Create Money”"}],
    sources:[{t:"McLeay, Radia and Thomas, “Money creation in the modern economy”, Bank of England Quarterly Bulletin 2014 Q1", url:"https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy"},{t:"OpenStax, Principles of Economics 3e, 27.4 “How Banks Create Money”", url:"https://openstax.org/books/principles-economics-3e/pages/27-4-how-banks-create-money"}],
    checked:"2026-12"},
   {id:"interest-and-compounding", title:"Interest: simple, compound, nominal and real", aka:["interest rates","compound interest","real interest rate"], tags:["economics","money","math"],
    summary:"An interest rate is the price of borrowing and the reward for waiting. Compound interest earns interest on interest; the real rate adjusts the nominal rate for inflation.",
    levels:{
     starter:[
      "An **interest rate** is the price of borrowing money, as a percentage per year. For a saver or lender it is the reward for waiting, for taking a risk, and for the loss of buying power that inflation may cause.",
      "**Simple interest** is paid only on the original amount. **Compound interest** is added to the balance, so later interest is paid on earlier interest too. Over a few years the difference is small; over decades it is large.",
      "The **nominal** rate tells you how much more money you will have. The **real** rate tells you how much more you can buy: roughly the nominal rate minus inflation.",
      {key:"Compounding grows faster over time. Real rate ≈ nominal rate − inflation."}
     ],
     builder:[
      {ex:"Simple:   interest = principal × rate × years\n          100,000 × 0.08 × 3 = 24,000.\nCompound: balance = principal × (1 + rate)^years\n          100,000 × 1.08³ = 125,971.20.\nRule of 70: doubling time ≈ 70 ÷ rate.\n          70 ÷ 8 ≈ 8.75 years (exactly about 9).", label:"The main formulas", mono:true},
      "Always turn a percentage into a decimal before multiplying: 8% is 0.08, and growth by 8% is × 1.08.",
      "Compounding also works backward. A payment of 110 in one year is worth 110 ÷ 1.10 = 100 today when rates are 10%. This is **discounting**, and it is how bonds and other assets are priced.",
      "How often interest is added matters: 1% a month gives 1.01¹² − 1 ≈ 12.68% a year, not 12%. Many countries require lenders to show a yearly rate that includes compounding, under various names."
     ],
     pro:[
      "**Real rates.** The quick rule (real ≈ nominal − inflation) is close at low rates. The exact rule is real = (1 + nominal) ÷ (1 + inflation) − 1. At 15% nominal and 25% inflation, the quick rule gives −10% but the exact answer is −8%.",
      "Unexpected inflation moves real value from lenders to borrowers on fixed-rate contracts, and unexpected deflation does the reverse. Lenders therefore build **expected** inflation into nominal rates.",
      "**Why rates differ.** At one moment many rates exist: they differ by default risk (a risk premium), by length (the term), by expected inflation and by collateral. All tend to move with the central bank’s policy rate.",
      "**Different traditions.** Islamic finance avoids interest (riba) and uses contracts such as profit-and-loss sharing or sale at an agreed markup. The economic questions of risk and waiting remain; the contract design differs.",
      "This entry explains how interest works. It doesn’t give advice about saving or borrowing."
     ]},
    related:["money-and-its-forms","monetary-policy-tools","stocks-and-bonds"],
    read:[{book:"osecon", where:"Chapter 17 “Financial Markets”, section 17.2 “How Households Supply Financial Capital”"}],
    sources:[{t:"OpenStax, Principles of Economics 3e, 17.2 “How Households Supply Financial Capital”", url:"https://openstax.org/books/principles-economics-3e/pages/17-2-how-households-supply-financial-capital"}],
    checked:"2026-12"},
   {id:"central-banks", title:"Central banks: roles, mandates and independence", aka:["central bank","monetary authority","central bank independence"], tags:["economics","central banks","policy"],
    summary:"Central banks issue currency, act as banks for banks and governments, run monetary policy and lend in panics. Their mandates and targets differ; many are independent but accountable.",
    levels:{
     starter:[
      "A **central bank** manages a country’s currency and banking system. Its customers are commercial banks and the government, not ordinary households.",
      "It issues banknotes, holds banks’ reserves, sets a key interest rate to keep inflation low and stable, and lends to sound banks in a panic (the **lender of last resort**).",
      "Most central banks have a **mandate** in law. Most put price stability first, and many announce a numerical inflation target so that the public can judge their work.",
      {key:"A central bank is a bank for banks and for the government, with a public goal set in law."}
     ],
     builder:[
      "Mandates and targets differ. As checked on each bank’s website in December 2026:",
      {table:[["Central bank","Target"],["US Federal Reserve","2% (PCE price index); dual mandate of maximum employment and stable prices"],["European Central Bank","2% (HICP) over the medium term, symmetric; confirmed in 2025"],["Bank of Japan","2% (CPI), since January 2013"],["Bank of England","2% (CPI), set by the government"],["Reserve Bank of India","4% (CPI), band 2–6%, renewed to March 2031"],["Banco Central do Brasil","3% (IPCA), band 1.5–4.5%, from January 2025"],["South African Reserve Bank","3% (CPI), plus or minus 1 point, since 2025"]]},
      "In a panic, Walter Bagehot’s rule (*Lombard Street*, 1873) says: lend freely, to sound banks, against good collateral, at a high rate. The risk is moral hazard: banks that expect help may take more risk."
     ],
     pro:[
      "**Independence** comes in two kinds. With **goal independence** the bank sets its own target (the ECB defines price stability itself). With **instrument independence** the target is set for it and it chooses the tools (the Bank of England’s target is set by the government).",
      "The main argument for independence is **time inconsistency** (Kydland and Prescott, 1977): governments are tempted to create short booms with cheap money, so their promises of low inflation aren’t believed. Alesina and Summers (1993) found that rich countries with more independent central banks had lower average inflation in 1955–1988, without clear costs in growth. A St. Louis Fed summary notes that independence may be necessary but not sufficient, and that it mattered more in emerging and developing economies.",
      "Critics stress democratic accountability, correlation versus causation (Campillo and Miron, 1997, found that independence mattered little once other factors such as openness to trade were included), and the larger role central banks took on after 2008. In practice, independence comes with accountability: published decisions and minutes, reports, and hearings in parliament.",
      "Always date figures about targets and mandates: South Africa, Brazil and India all changed or renewed their targets in 2024–2026."
     ]},
    related:["monetary-policy-tools","how-banks-create-money","banking-crises"],
    read:[{book:"osecon", where:"Chapter 28 “Monetary Policy and Bank Regulation”, section 28.1 “The Federal Reserve Banking System and Central Banks”"}],
    sources:[{t:"Federal Reserve, “What economic goals does the Federal Reserve seek to achieve through its monetary policy?”", url:"https://www.federalreserve.gov/faqs/what-economic-goals-does-federal-reserve-seek-to-achieve-through-monetary-policy.htm"},{t:"European Central Bank, “ECB’s Governing Council updates its monetary policy strategy” (30 June 2025)", url:"https://www.ecb.europa.eu/press/pr/date/2025/html/ecb.pr250630~aabf988af8.en.html"},{t:"Bank of Japan, “Quantitative and Qualitative Monetary Easing” (price stability target)", url:"https://www.boj.or.jp/en/mopo/outline/qqe.htm"},{t:"Reserve Bank of India, RBI Bulletin (inflation target renewed to March 2031)", url:"https://www.rbi.org.in/scripts/bs_viewbulletin.aspx?Id=24174"},{t:"Federal Reserve Bank of St. Louis, “Central Bank Independence and Inflation”", url:"https://www.stlouisfed.org/about-us/resources/why-fed-is-well-designed-central-bank/central-bank-independence-inflation"}],
    checked:"2026-12"},
   {id:"monetary-policy-tools", title:"Monetary policy tools and how they work", aka:["policy rate","quantitative easing","open market operations","transmission mechanism"], tags:["economics","central banks","policy"],
    summary:"Central banks set a policy rate and use open market operations; near zero rates they turned to QE and forward guidance. Rate changes reach inflation through several channels, with long lags.",
    levels:{
     starter:[
      "A central bank’s main tool is its **policy rate**: a key short-term interest rate that it sets or aims for, usually for overnight loans of reserves. Other interest rates in the economy tend to follow it.",
      "To lower inflation, a central bank usually raises its rate. Borrowing costs more, people and firms spend less, and price rises slow down. To support a weak economy, it cuts the rate.",
      "This takes time. Central banks often say a change needs a year or more to have its full effect on inflation, so they act on forecasts.",
      {key:"Raise the policy rate to cool inflation; cut it to support demand; expect long lags."}
     ],
     builder:[
      "A rate change works through several **channels**: loan and deposit rates, asset prices (bonds, shares, houses), the exchange rate, and expectations of future inflation.",
      "**Open market operations** keep market rates near the policy rate: buying bonds adds reserves; selling them removes reserves. Central banks also pay interest on reserves, which sets a floor for short-term rates.",
      "Names differ: Bank Rate (UK), the federal funds rate target range (US), the deposit facility rate (ECB), the repo rate (India, South Africa), the Selic rate (Brazil), the uncollateralized overnight call rate (Japan).",
      "What matters for spending is mostly the **real** policy rate. With inflation at 5%, a 4% policy rate is still about −1% in real terms."
     ],
     pro:[
      "**The zero lower bound.** Because cash pays 0%, rates can’t go far below zero. The ECB set a deposit rate of −0.10% in June 2014; the Bank of Japan used a negative rate from 2016 to March 2024.",
      "**Quantitative easing** creates reserves to buy longer-term bonds, lowering long-term rates. The Bank of Japan first used QE from 2001 to 2006; the Federal Reserve and the Bank of England began large programs in 2008–09 (the Bank of England in March 2009), and the ECB in 2015. **Quantitative tightening** reverses it; the Bank of England says its main aim is to make room for QE in future.",
      "**Forward guidance** shapes expectations of future rates. Most studies find early QE lowered long-term yields. Critics point to effects on asset prices and wealth inequality, central bank losses when rates rise, and blurred lines with fiscal policy. The size of these effects is still debated.",
      "**Supply shocks** create hard trade-offs: raising rates after an energy price jump can lower inflation but cost jobs. **Inflation targeting**, begun in New Zealand in 1990, gives a framework but not an automatic answer."
     ]},
    related:["central-banks","interest-and-compounding","stocks-and-bonds","public-debt-debate"],
    read:[{book:"osecon", where:"Chapter 28 “Monetary Policy and Bank Regulation”, sections 28.3–28.5"}],
    sources:[{t:"Bank of England, “Quantitative easing”", url:"https://www.bankofengland.co.uk/monetary-policy/quantitative-easing"},{t:"European Central Bank, press release on monetary policy decisions, 5 June 2014", url:"https://www.ecb.europa.eu/press/pr/date/2014/html/pr140605.en.html"},{t:"Bank of Canada, “Understanding how monetary policy works” (lags of 18 to 24 months)", url:"https://www.bankofcanada.ca/2021/04/understanding-how-monetary-policy-works/"},{t:"South African Reserve Bank, “Inflation targeting framework”", url:"https://www.resbank.co.za/en/home/what-we-do/monetary-policy/inflation-targeting-framework"},{t:"Conselho Monetário Nacional, Resolution 5,141 (26 June 2024), via Banco Central do Brasil", url:"https://www.bcb.gov.br/content/about/legislation_norms_docs/CMN-Resolution-5141-June-26-2024.pdf"}],
    checked:"2026-12"},
   {id:"stocks-and-bonds", title:"Stocks and bonds: how financial markets price claims", aka:["financial markets","bond prices","stock market","yields"], tags:["economics","finance","markets"],
    summary:"Bonds are tradable loans; stocks are shares of ownership. Both are priced by discounting expected future payments, so interest rates, expectations and risk move their prices.",
    levels:{
     starter:[
      "A **bond** is a loan you can sell: the issuer pays fixed interest (the coupon) and repays the face value at maturity. Governments and companies issue bonds.",
      "A **stock** or **share** is part ownership of a company. Shareholders may receive dividends and gain if the price rises, but they are paid last if the company fails.",
      "When market interest rates rise, the prices of existing bonds fall, because new bonds pay more. Price and yield move in opposite directions.",
      {key:"Bonds: lending. Stocks: owning. Rates up, bond prices down."}
     ],
     builder:[
      {ex:"A bond pays 105,000 in one year.\nAt a 5% market rate: price = 105,000 ÷ 1.05 = 100,000.\nAt 8%: price = 105,000 ÷ 1.08 = 97,222.\nAt 2%: price = 105,000 ÷ 1.02 = 102,941.", label:"Bond prices and rates", mono:true},
      "Long bonds react more than short ones, because more payments are affected. The rate rises of 2022 caused large losses on long bonds worldwide.",
      "Shares are priced by expected future profits and dividends, discounted at a rate that reflects interest rates and risk. News about profits, rates and risk moves prices. Market value (market capitalization) is shares × price; dividend yield is dividend ÷ price.",
      "First sales of securities (the primary market) raise money for the issuer. Later trading (the secondary market) passes money between investors."
     ],
     pro:[
      "**How well do markets price assets?** The efficient markets view (Eugene Fama) holds that prices quickly reflect public information, making price changes hard to predict. The behavioral view (Robert Shiller) holds that prices often move more than later profits justify, and that bubbles occur. Fama, Shiller and Lars Peter Hansen shared the 2013 Nobel Memorial Prize “for their empirical analysis of asset prices”. Both views have strong evidence, often for different time horizons: prices are hard to predict over days but show some predictability over years.",
      "**Who holds securities?** Pension funds, insurers and investment funds hold large amounts on behalf of others; banks and central banks hold many government bonds. Price changes therefore affect pensions, bank capital and government borrowing costs.",
      "**Firms’ choices.** Issuing shares brings money that needn’t be repaid but spreads ownership; borrowing keeps ownership but requires interest in bad years.",
      "This entry explains how markets work. It isn’t investment advice."
     ]},
    related:["interest-and-compounding","monetary-policy-tools","banking-crises","government-budgets"],
    read:[{book:"osecon", where:"Chapter 17 “Financial Markets”, sections 17.1 and 17.2"}],
    sources:[{t:"The Nobel Prize, “The Prize in Economic Sciences 2013: Summary”", url:"https://www.nobelprize.org/prizes/economic-sciences/2013/summary/"},{t:"OpenStax, Principles of Economics 3e, 17.1 “How Businesses Raise Financial Capital”", url:"https://openstax.org/books/principles-economics-3e/pages/17-1-how-businesses-raise-financial-capital"},{t:"OpenStax, Principles of Economics 3e, 17.2 “How Households Supply Financial Capital”", url:"https://openstax.org/books/principles-economics-3e/pages/17-2-how-households-supply-financial-capital"}],
    checked:"2026-12"},
   {id:"banking-crises", title:"Banking crises, deposit insurance and capital rules", aka:["bank runs","financial crises","Basel III","deposit protection"], tags:["economics","banking","crises"],
    summary:"Banks turn short-term deposits into long-term loans, which makes them open to runs. Central bank lending, deposit insurance and capital rules such as Basel III are the main defenses.",
    levels:{
     starter:[
      "A **bank run** happens when many depositors try to withdraw at once because they fear the bank will fail. A bank can’t turn its long-term loans into cash quickly, so even a healthy bank can fail.",
      "Fear feeds itself: if you expect others to withdraw, withdrawing first is safest for you. Douglas Diamond and Philip Dybvig modeled this; with Ben Bernanke they received the 2022 Nobel Memorial Prize for research on banks and financial crises.",
      "**Deposit insurance** promises depositors their money up to a limit, so they have less reason to run.",
      {key:"Runs are about fear and timing. Insurance and central bank lending calm the fear."}
     ],
     builder:[
      "Separate a **liquidity** problem (enough value, not enough cash today) from a **solvency** problem (assets worth less than debts). Central banks lend in the first case; the second needs rescue, merger or closure.",
      "The 2007–09 global financial crisis combined a housing boom, risky mortgages, complex securities, thin capital and short-term funding. After Lehman Brothers failed on 15 September 2008, lending between banks almost stopped. Silicon Valley Bank (2023) showed that runs can be very fast: depositors withdrew more than 40 billion dollars in one day.",
      {table:[["Place","Deposit insurance limit (December 2026)"],["United States (FDIC)","250,000 dollars per depositor, per bank, per ownership category"],["European Union","100,000 euros per depositor, per bank"],["United Kingdom (FSCS)","120,000 pounds per person, per bank, since 1 December 2025"],["Japan (DICJ)","10 million yen of principal plus interest; payment-only accounts in full"]]}
     ],
     pro:[
      "**Basel III**, agreed by the Basel Committee on Banking Supervision after the 2007–09 crisis, raised the quantity and quality of capital. The core calibration announced in 2010: common equity of at least 4.5% of risk-weighted assets plus a 2.5% conservation buffer (7% in total), and a leverage ratio of at least 3% of all exposures without risk weights, plus liquidity standards. Countries implement the standards in their own laws, at different speeds.",
      {ex:"Risk-weighted assets = Σ (asset × risk weight).\nCapital ratio = common equity ÷ risk-weighted assets.\nLeverage ratio = capital ÷ total exposures.", label:"Two ratios", mono:true},
      "**Trade-offs.** Higher capital lowers the chance and cost of crises; critics, often banks, argue it raises lending costs and pushes lending to less regulated firms. Many post-2010 studies found net long-run benefits, but the right level is debated.",
      "**Moral hazard.** Insurance and expected rescues can encourage risk-taking; limits, fees based on risk and supervision try to contain it. For crises across borders, see International Studies, Unit 16."
     ]},
    related:["how-banks-create-money","central-banks","stocks-and-bonds"],
    read:[{book:"osecon", where:"Chapter 28 “Monetary Policy and Bank Regulation”, section 28.2 “Bank Regulation”"}],
    sources:[{t:"FDIC, “Understanding Deposit Insurance”", url:"https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance"},{t:"Bank of England (PRA), “PRA confirms FSCS deposit limit to be increased to £120,000 from 1 December” (November 2025)", url:"https://www.bankofengland.co.uk/news/2025/november/pra-confirms-fscs-deposit-limit-to-be-increased-to-120000-from-1-december"},{t:"Financial Services Agency (Japan), FAQ on deposit insurance", url:"https://www.fsa.go.jp/en/faq/banks/banks_c.html"},{t:"Bank for International Settlements, “Basel III: international regulatory framework for banks”", url:"https://www.bis.org/bcbs/basel3.htm"},{t:"Federal Reserve, testimony of Vice Chair for Supervision Michael S. Barr, 28 March 2023", url:"https://www.federalreserve.gov/newsevents/testimony/barr20230328a.htm"},{t:"The Nobel Prize, press release for the 2022 Prize in Economic Sciences", url:"https://www.nobelprize.org/prizes/economic-sciences/2022/press-release/"}],
    checked:"2026-12"},
   {id:"government-budgets", title:"Government budgets: deficits, debt and stabilizers", aka:["public finance","budget deficit","government debt","debt-to-GDP"], tags:["economics","fiscal policy","government"],
    summary:"A budget compares revenue and spending. The deficit is a yearly flow; debt is the stock it builds. Debt is compared with GDP, and automatic stabilizers make deficits rise in recessions.",
    levels:{
     starter:[
      "A government budget lists **revenue** (mostly taxes) and **spending** (services, transfers such as pensions, and interest on debt). If spending is larger, there is a **deficit**, covered by borrowing.",
      "The deficit is a **flow**: borrowing during one year. **Debt** is a **stock**: the total still owed. A smaller deficit still adds to debt; only a surplus reduces it.",
      "Debt is usually compared with **GDP**. A debt of 700 billion means different things in a small and a large economy.",
      {key:"Deficit = this year’s borrowing. Debt = everything still owed. Compare both with GDP."}
     ],
     builder:[
      "The **primary balance** leaves out interest, showing whether current taxes cover current programs. Example: revenue 420, programs 440, interest 40 → overall balance −60, primary balance −20.",
      "**Debt-to-GDP** = debt ÷ GDP. The ratio can fall while debt rises, if GDP grows faster. Example: 660 ÷ 1,500 = 44%; next year 700 ÷ 1,600 ≈ 43.8%.",
      "**Automatic stabilizers** change taxes and benefits without new decisions: revenue falls and benefit payments rise in recessions, so deficits widen and cushion demand. Economists estimate a cyclically adjusted (structural) balance to separate this from policy choices.",
      "Figures to read carefully (IMF *Fiscal Monitor*, April 2026, gross general government debt, 2025): world 93.9% of GDP; Japan 206.5% (on a revised basis); United States 123.9%; China 99.2%. The IMF projected global debt to reach 100% of GDP by 2029."
     ],
     pro:[
      "**Definitions change numbers.** Gross versus net debt, general versus central government, face value versus market value, and the fiscal year used all matter. The IMF noted that Japan’s series was revised to a consolidated face-value basis, so it isn’t directly comparable with earlier editions.",
      "**Why borrow?** Common arguments: spreading the cost of long-lived investment, cushioning recessions, meeting emergencies (wars, disasters, pandemics) and smoothing tax rates. Critics note that borrowing often funds current spending and that emergency debt is rarely paid down.",
      "**Who lends** matters: domestic banks, pension funds and households; the central bank (through QE, usually in the secondary market); and foreign investors and official lenders. Debt in foreign currency is riskier, as International Studies, Unit 16 explains under sovereign debt.",
      "For the debate on how much debt is sustainable, see the public debt entry."
     ]},
    related:["public-debt-debate","taxes-and-redistribution","stocks-and-bonds"],
    read:[{book:"osecon", where:"Chapter 30 “Government Budgets and Fiscal Policy”, sections 30.1, 30.3 and 30.5"}],
    sources:[{t:"IMF, Fiscal Monitor, April 2026, “Fiscal Policy under Pressure: High Debt, Rising Risks” (Executive Summary)", url:"https://www.imf.org/-/media/files/publications/fiscal-monitor/2026/april/english/execsum.pdf"},{t:"IMF, Fiscal Monitor, April 2026, full text", url:"https://www.imf.org/-/media/files/publications/fiscal-monitor/2026/april/english/text.pdf.md"}],
    checked:"2026-12"},
   {id:"public-debt-debate", title:"How much public debt is too much? Stimulus and austerity", aka:["debt sustainability","r minus g","austerity","fiscal multiplier","fiscal rules"], tags:["economics","fiscal policy","debate"],
    summary:"The debt ratio moves with the interest rate, growth and the primary balance. There is no single safe level; economists disagree about debt limits, stimulus and austerity, each side with evidence.",
    levels:{
     starter:[
      "Whether a government’s debt ratio rises or falls depends mainly on three things: the interest rate it pays (**r**), how fast nominal GDP grows (**g**), and its primary balance.",
      "If r is below g, debt grows more slowly than the economy. If r is above g, the ratio rises unless the government runs primary surpluses.",
      "There is no single debt level that is safe for every country. Japan carried debt above 200% of GDP with low interest rates, while some countries have faced crises at much lower levels.",
      {key:"No magic number: currency, lenders, r against g and trust all matter."}
     ],
     builder:[
      {ex:"next ratio ≈ ratio × (1 + r) ÷ (1 + g) − primary balance\n100 × 1.03 ÷ 1.05 = 98.1% (r below g).\n100 × 1.06 ÷ 1.03 = 102.9% (r above g).", label:"Debt dynamics", mono:true},
      "**Reinhart and Rogoff (2010)** reported much slower growth above 90% debt. **Herndon, Ash and Pollin (2013)** found a coding error, excluded data and unusual weighting; corrected, average growth above 90% was 2.2%, not −0.1%. Reinhart and Rogoff accepted the coding error, said its effect was small, and said 90% was never a cliff. Causation can also run from slow growth to high debt.",
      "**Blanchard (2019)** argued that with r below g, public debt may have lower fiscal costs than often thought, while warning that rates can change. Rates rose after 2022.",
      "**Fiscal rules**, such as the EU’s 3% deficit and 60% debt reference values (with reformed rules in force since April 2024), aim to build trust; critics say rigid rules can force cuts at the wrong time."
     ],
     pro:[
      "**Multipliers.** In the simple model the multiplier is 1 ÷ (1 − share of extra income spent). Real multipliers are smaller because of taxes, imports, saving and crowding out, and they vary with conditions; many studies find larger multipliers in deep recessions with rates near zero.",
      "**Stimulus examples.** China announced 4 trillion yuan in November 2008. The US American Recovery and Reinvestment Act (February 2009) was estimated at 787 billion dollars at passage; the CBO later put its 2009–2019 cost at about 830 billion.",
      "**Austerity.** Alesina and Ardagna (2010) argued that some spending-based consolidations were followed by growth. Blanchard and Leigh (IMF, January 2013) found that growth forecasts were too optimistic where consolidation was strongest, implying multipliers were larger than assumed early in the crisis. Many now agree that timing and conditions matter; the size of effects is still debated.",
      "**Japan, 2025–2031.** The IMF projected Japan’s ratio to fall by about 14 points by 2031 as nominal growth outpaced the slowly rising effective interest rate, an effect expected to fade as debt is refinanced at higher yields."
     ]},
    related:["government-budgets","monetary-policy-tools","taxes-and-redistribution"],
    read:[{book:"osecon", where:"Chapter 30, sections 30.4–30.7, and Chapter 31 “The Impacts of Government Borrowing”"}],
    sources:[{t:"Herndon, Ash and Pollin, “Does High Public Debt Consistently Stifle Economic Growth? A Critique of Reinhart and Rogoff”, PERI Working Paper (April 2013)", url:"https://peri.umass.edu/publication/does-high-public-debt-consistently-stifle-economic-growth-a-critique-of-reinhart-and-rogoff/"},{t:"Reinhart and Rogoff, response FAQ (2013)", url:"https://rogoff.scholars.harvard.edu/resource/faq"},{t:"Blanchard and Leigh, “Growth Forecast Errors and Fiscal Multipliers”, IMF Working Paper 13/1 (2013)", url:"https://www.imf.org/en/publications/wp/issues/2016/12/31/growth-forecast-errors-and-fiscal-multipliers-40200"},{t:"Blanchard, “Public Debt and Low Interest Rates”, American Economic Review 109(4), 2019", url:"https://www.aeaweb.org/articles?id=10.1257/aer.109.4.1197"},{t:"Congressional Budget Office, “Estimated Impact of the American Recovery and Reinvestment Act on Employment and Economic Output in 2013”", url:"https://www.cbo.gov/publication/45122"}],
    checked:"2026-12"},
   {id:"taxes-and-redistribution", title:"Taxes and redistribution", aka:["progressive tax","regressive tax","VAT","social insurance","transfers"], tags:["economics","fiscal policy","inequality"],
    summary:"Taxes are classified by average rates as progressive, proportional or regressive. Taxes, transfers, social insurance and public services together change how income is shared; how much they should is debated.",
    levels:{
     starter:[
      "Governments tax to pay for services and transfers, and sometimes to change behavior or share income differently. **Direct** taxes are on income, profits or property; **indirect** taxes, such as VAT, are collected by sellers and built into prices.",
      "A tax is **progressive** if richer people pay a larger share of their income, **regressive** if poorer people do, and **proportional** if everyone pays the same share.",
      "**Redistribution** compares market income (before the government) with disposable income (after taxes and transfers).",
      {key:"Judge taxes by the share of income paid, not the amount of money."}
     ],
     builder:[
      "**Brackets.** The marginal rate applies to the next unit of income; the average rate is total tax ÷ income. Crossing a bracket raises tax only on the income above the line.",
      "**Incidence.** The person who pays the tax office may not bear the tax. When buyers can’t easily cut back, sellers pass most of a tax on in prices.",
      "**How much countries tax.** The OECD’s *Revenue Statistics 2026* found an average tax-to-GDP ratio of 34.2% in 2025 in its member countries, from 19.0% in Mexico to 44.2% in France. Lower-income countries often collect much less and rely more on VAT and trade taxes.",
      "**Tools of redistribution**: progressive taxes; means-tested, universal and conditional cash transfers (Mexico’s Progresa, 1997; Brazil’s Bolsa Família, 2003); social insurance (Germany’s health insurance, 1883); and public services in kind."
     ],
     pro:[
      "**Is VAT regressive?** Against yearly income, usually yes, because lower-income households spend a larger share. Against lifetime income or consumption it looks closer to proportional, and exemptions and the use of revenue change the overall picture.",
      "**Transfers and taxes.** OECD work by Mikkel Hermansen (2017) found a widespread decline in redistribution across the OECD since the mid-1990s, mainly linked to a decline in cash transfer redistribution, with income taxes playing a smaller and more varied role.",
      "**The growth debate.** Arthur Okun (1975) compared redistribution to a leaky bucket. Ostry, Berg and Tsangarides (IMF, 2014) found little evidence that redistribution harmed growth except in extreme cases, and linked lower inequality to faster, more durable growth. Studies of specific programs find real work effects where benefits are withdrawn steeply. Values also matter: how much equality to aim for is a normative question.",
      "**Basic income.** Finland’s 2017–2018 experiment paid 560 euros a month to 2,000 unemployed people; it found small employment effects and better well-being. Trials so far are small and short."
     ]},
    related:["government-budgets","public-debt-debate"],
    read:[{book:"osecon", where:"Chapter 30, section 30.2 “Taxation”, and Chapter 15, section 15.5 “Government Policies to Reduce Income Inequality”"}],
    sources:[{t:"OECD, Revenue Statistics 2026, Executive summary", url:"https://www.oecd.org/en/publications/revenue-statistics-2026_a8a96038-en/full-report/executive-summary_edcade83"},{t:"Hermansen, “Income redistribution through taxes and transfers across OECD countries”, OECD Economics Department Working Paper (2017)", url:"https://www.oecd.org/en/publications/2017/12/income-redistribution-through-taxes-and-transfers-across-oecd-countries_2342ea51.html"},{t:"Ostry, Berg and Tsangarides, “Redistribution, Inequality, and Growth”, IMF Staff Discussion Note 14/02 (2014)", url:"https://www.imf.org/en/publications/staff-discussion-notes/issues/2016/12/31/redistribution-inequality-and-growth-41291"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"money", term:"Money", def:"Anything that people widely accept as payment for goods, services and debts. It works as a medium of exchange, a unit of account and a store of value.", codex:"money-and-its-forms"},
   {id:"barter", term:"Barter", def:"Trading goods or services directly for other goods or services, without money. It needs a double coincidence of wants.", codex:"money-and-its-forms"},
   {id:"medium-of-exchange", term:"Medium of exchange", def:"Something people accept as payment, so they don’t need to barter. The first function of money.", codex:"money-and-its-forms"},
   {id:"unit-of-account", term:"Unit of account", def:"The unit people use to state prices and compare values, such as yen, pesos or euros. The second function of money.", codex:"money-and-its-forms"},
   {id:"store-of-value", term:"Store of value", def:"Something that keeps its buying power over time, so it can be spent later. Money does this well only when inflation is low.", codex:"money-and-its-forms"},
   {id:"commodity-money", term:"Commodity money", def:"Money that is also a useful or valuable thing in itself, such as gold, silver, salt or shells.", codex:"money-and-its-forms"},
   {id:"fiat-money", term:"Fiat money", def:"Money that has value because a government declares it legal tender and people trust it, not because it can be exchanged for gold or another commodity.", codex:"money-and-its-forms"},
   {id:"crypto-asset", term:"Crypto-asset", def:"A private digital token recorded on a shared database, often a blockchain, and not issued by a central bank. Bitcoin is the best-known example.", codex:"money-and-its-forms"},
   {id:"stablecoin", term:"Stablecoin", def:"A crypto-asset designed to keep a fixed value against a currency or another asset, usually by holding reserves. It is only as safe as those reserves.", codex:"money-and-its-forms"},
   {id:"central-bank-digital-currency", term:"Central bank digital currency (CBDC)", def:"Digital money issued directly by a central bank, such as the Bahamas’ Sand Dollar (2020) or Nigeria’s eNaira (2021).", codex:"money-and-its-forms"},
   {id:"commercial-bank", term:"Commercial bank", def:"An ordinary bank that takes deposits from households and firms, makes loans and handles payments. Different from a central bank.", codex:"how-banks-create-money"},
   {id:"bank-reserves", term:"Bank reserves", def:"Money that commercial banks hold as deposits at the central bank, plus the cash in their vaults. Banks use reserves to settle payments with each other.", codex:"how-banks-create-money"},
   {id:"money-creation", term:"Money creation", def:"The process by which new money comes into existence. Most new money is created when commercial banks make loans and credit borrowers with new deposits; repaying loans destroys it.", codex:"how-banks-create-money"},
   {id:"interest-rate", term:"Interest rate", def:"The price of borrowing money, stated as a percentage of the amount borrowed per year. For a saver or lender, it is the reward for waiting and for taking a risk.", codex:"interest-and-compounding"},
   {id:"compound-interest", term:"Compound interest", def:"Interest that is added to the balance, so later interest is paid on earlier interest too. The balance grows faster each year.", codex:"interest-and-compounding"},
   {id:"real-interest-rate", term:"Real interest rate", def:"The interest rate after adjusting for inflation: the change in buying power. Roughly the nominal rate minus inflation; exactly (1 + nominal) ÷ (1 + inflation) − 1.", codex:"interest-and-compounding"},
   {id:"central-bank", term:"Central bank", def:"A public institution that issues a country’s currency, acts as the bank for commercial banks and the government, and runs monetary policy. Examples: the Bank of Japan, the European Central Bank, the Reserve Bank of India.", codex:"central-banks"},
   {id:"central-bank-independence", term:"Central bank independence", def:"An arrangement in which the central bank sets monetary policy without instructions from the government of the day. With goal independence it also chooses its target; with instrument independence the target is set for it.", codex:"central-banks"},
   {id:"lender-of-last-resort", term:"Lender of last resort", def:"The central bank’s role of lending to sound banks that run short of cash in a panic, classically by lending freely, against good collateral, at a high rate (Bagehot, 1873).", codex:"central-banks"},
   {id:"monetary-policy", term:"Monetary policy", def:"What a central bank does with interest rates and its balance sheet to influence borrowing, spending and inflation.", codex:"monetary-policy-tools"},
   {id:"policy-rate", term:"Policy rate", def:"The key short-term interest rate a central bank sets, usually for overnight lending of reserves to banks or for paying interest on them. Names differ: Bank Rate, repo rate, Selic rate, federal funds rate.", codex:"monetary-policy-tools"},
   {id:"open-market-operations", term:"Open market operations", def:"A central bank buying or selling bonds in the market to add or remove bank reserves, so that market interest rates stay close to its policy rate.", codex:"monetary-policy-tools"},
   {id:"quantitative-easing", term:"Quantitative easing (QE)", def:"A central bank creating new reserves to buy large amounts of longer-term bonds, to push long-term interest rates down when the policy rate is already near zero. The reverse is quantitative tightening (QT).", codex:"monetary-policy-tools"},
   {id:"bond", term:"Bond", def:"A tradable loan. The issuer, such as a government or company, pays fixed interest (the coupon) and repays the face value on a set date (maturity).", codex:"stocks-and-bonds"},
   {id:"bond-yield", term:"Bond yield", def:"The return a buyer earns on a bond at today’s price. When a bond’s price falls, its yield rises, and the other way round.", codex:"stocks-and-bonds"},
   {id:"stock-market", term:"Stock market", def:"A market, usually an exchange, where shares of companies are bought and sold. Prices there show what investors expect companies to earn.", codex:"stocks-and-bonds"},
   {id:"bank-run", term:"Bank run", def:"A rush by many depositors to withdraw their money from a bank at the same time, because they fear it will fail. A run can bring down even a healthy bank.", codex:"banking-crises"},
   {id:"deposit-insurance", term:"Deposit insurance", def:"A public scheme that repays depositors up to a set limit if their bank fails, such as the FDIC in the United States or the FSCS in the United Kingdom. Banks usually pay for it through fees.", codex:"banking-crises"},
   {id:"bank-capital", term:"Bank capital", def:"The owners’ stake in a bank: its assets minus its liabilities. It absorbs losses before depositors are hurt. Rules such as Basel III set minimum amounts.", codex:"banking-crises"},
   {id:"fiscal-policy", term:"Fiscal policy", def:"Government decisions about taxes, spending and borrowing, made by governments and parliaments. Compare monetary policy, made mostly by central banks.", codex:"government-budgets"},
   {id:"value-added-tax", term:"Value added tax (VAT)", def:"An indirect tax charged at each stage of production on the value added at that stage, and paid in the end through prices. Called GST (goods and services tax) in some countries.", codex:"taxes-and-redistribution"},
   {id:"marginal-tax-rate", term:"Marginal tax rate", def:"The tax rate on the next unit of income. In a bracket system it is the rate of the highest bracket a person reaches. Compare the average tax rate: total tax ÷ total income.", codex:"taxes-and-redistribution"},
   {id:"progressive-tax", term:"Progressive tax", def:"A tax whose average rate rises as income rises, so people with higher incomes pay a larger share of their income.", codex:"taxes-and-redistribution"},
   {id:"regressive-tax", term:"Regressive tax", def:"A tax whose average rate falls as income rises, so people with lower incomes pay a larger share of their income, even if they pay less money.", codex:"taxes-and-redistribution"},
   {id:"budget-deficit", term:"Budget deficit", def:"The amount by which a government’s spending is larger than its revenue in one period, usually a year. It is a flow, and it is covered by borrowing. The opposite is a surplus.", codex:"government-budgets"},
   {id:"primary-balance", term:"Primary balance", def:"A government’s revenue minus its spending, leaving out interest payments on debt. It shows whether current taxes cover current programs.", codex:"government-budgets"},
   {id:"government-debt", term:"Government debt", def:"The total amount a government owes at one moment, built up from past deficits minus past surpluses. It is a stock. Figures differ for gross or net debt and for central or general government.", codex:"government-budgets"},
   {id:"debt-to-gdp-ratio", term:"Debt-to-GDP ratio", def:"Government debt divided by one year’s GDP, as a percentage. It compares what a government owes with the size of the economy it can tax.", codex:"government-budgets"},
   {id:"fiscal-rule", term:"Fiscal rule", def:"A legal or political limit on a government’s deficit, debt or spending, such as the EU’s reference values of a 3% deficit and 60% debt as shares of GDP.", codex:"public-debt-debate"},
   {id:"automatic-stabilizers", term:"Automatic stabilizers", def:"Parts of the tax and benefit system that cushion the business cycle without any new decision: tax revenue falls and benefit payments rise in a recession, and the reverse in a boom.", codex:"government-budgets"},
   {id:"fiscal-stimulus", term:"Fiscal stimulus", def:"A deliberate tax cut or increase in government spending meant to support demand, usually in a recession.", codex:"public-debt-debate"},
   {id:"fiscal-multiplier", term:"Fiscal multiplier", def:"How much GDP changes for each unit of change in government spending or taxes. In the simplest model it is 1 ÷ (1 − the share of extra income people spend); real multipliers are smaller and vary by situation.", codex:"public-debt-debate"},
   {id:"austerity", term:"Austerity", def:"Cutting government spending or raising taxes to reduce a budget deficit. Whether it helps or harms growth, especially in a recession, is strongly debated.", codex:"public-debt-debate"},
   {id:"redistribution", term:"Redistribution", def:"Government action that changes how income is shared, using taxes, cash transfers, social insurance and public services. It is often measured by comparing inequality in market income and in disposable income.", codex:"taxes-and-redistribution"},
   {id:"social-insurance", term:"Social insurance", def:"Public programs that people pay into while working and that support them when they are sick, old, injured or unemployed, such as public pensions and unemployment insurance.", codex:"taxes-and-redistribution"},
  ],
  bank:[
   /* ---- Lesson 1 (e2u16-l1) ---- */
   {id:"e2u16-q01", lesson:"e2u16-l1", level:1, q:"What is the “double coincidence of wants”?", options:[
     {t:"In barter, each side must want exactly what the other side offers, at the same time", ok:true, why:"Correct. Barter needs this match, which is rare. Money removes the need for it."},
     {t:"Two people agreeing on a price in money", why:"Agreeing a money price is ordinary trade. The double coincidence is about matching goods in barter."},
     {t:"Prices rising and wages rising at the same time", why:"That describes inflation and wages, not barter."},
     {t:"A bank and a borrower both agreeing to the size and the interest rate of a new loan", why:"Loans are about credit. The term describes the matching problem in barter."}]},
   {id:"e2u16-q02", lesson:"e2u16-l1", level:2, q:"In a country with very high inflation, shops start listing prices in US dollars, though customers still pay in the local currency. Which function has the local currency lost first?", options:[
     {t:"Medium of exchange", why:"People still pay in the local currency, so it still works as a medium of exchange."},
     {t:"Unit of account", ok:true, why:"Right. Prices are now stated in dollars, so the local currency no longer serves as the unit for stating and comparing values."},
     {t:"Legal tender", why:"Legal tender is a legal status, not one of the three functions. The local currency is still accepted as payment."},
     {t:"Commodity value", why:"Fiat money has no commodity value to lose. The question is about the three functions."}]},
   {id:"e2u16-q03", lesson:"e2u16-l1", level:1, q:"What gives fiat money its value?", options:[
     {t:"A fixed amount of gold that the central bank holds for each note it prints", why:"That describes representative money. Fiat money can’t be exchanged for gold."},
     {t:"The cost of the paper and ink", why:"A note costs very little to print. Its value is far higher than its material."},
     {t:"Law and trust: people expect others, and the government, to accept it", ok:true, why:"Correct. Legal tender status, acceptance for taxes and a central bank that keeps its value fairly stable give fiat money its value."},
     {t:"The number of computers that check each payment", why:"That describes some crypto-asset systems, not fiat money."}]},
   {id:"e2u16-q04", lesson:"e2u16-l1", level:2, q:"Ngozi saves 100,000 naira for one year. Prices rise by 10% over the year. About how much can her savings buy, in last year’s prices?", options:[
     {t:"90,000 naira", why:"That subtracts 10% of the money. Prices rose by 10%, so divide by 1.10."},
     {t:"110,000 naira", why:"That is what last year’s 100,000-naira basket costs now. Her savings buy less, not more."},
     {t:"100,000 naira, because the number of notes is the same", why:"The number of notes is the same, but each note buys less."},
     {t:"About 90,909 naira", ok:true, why:"Correct: 100,000 ÷ 1.10 = 90,909 (rounded)."}]},
   {id:"e2u16-q05", lesson:"e2u16-l1", level:3, q:"A friend says: “Bitcoin is money now, because a café near me accepts it.” Using the three functions, which reply is most accurate?", options:[
     {t:"Yes: if anyone accepts it as payment, it does all three jobs of money.", why:"Being accepted by one café shows a little use as a medium of exchange. It says nothing about the other two functions."},
     {t:"One café shows limited use as payment, but few prices are stated in it and its value swings a lot, so it does the other two jobs poorly.", ok:true, why:"Right. Checking each function separately is how central banks and the IMF assess crypto-assets. Wide price swings weaken it as a store of value and a unit of account."},
     {t:"No: only things issued by a government can ever be used as payment.", why:"Many things have been used as payment without a government, such as shells and cigarettes. The test is how well it does the three jobs."},
     {t:"Yes: because its supply is fixed, its value is stable.", why:"A fixed supply doesn’t make the price stable. Its price has often moved by large amounts."}]},
   {id:"e2u16-q06", lesson:"e2u16-l1", level:2, q:"According to the Bank of England’s 2014 estimate, what made up about 97% of broad money in the United Kingdom?", options:[
     {t:"Banknotes", why:"Notes and coins together were only about 3% of broad money."},
     {t:"Gold held by the central bank", why:"The pound is fiat money. Gold isn’t part of the money people spend."},
     {t:"Bank deposits", ok:true, why:"Correct. Most money is the balances in bank accounts, which Lesson 2 shows are mostly created by bank lending."},
     {t:"Crypto-assets", why:"Crypto-assets are not counted in broad money, and they were a tiny share of payments."}]},
   /* ---- Lesson 2 (e2u16-l2) ---- */
   {id:"e2u16-q07", lesson:"e2u16-l2", level:1, q:"Which item is a **liability** for a commercial bank?", options:[
     {t:"A loan the bank made to a farmer", why:"The farmer owes the bank, so the loan is an asset for the bank."},
     {t:"The bank’s reserves at the central bank", why:"Reserves are money the bank holds, so they are an asset."},
     {t:"A customer’s deposit", ok:true, why:"Correct. The bank owes the deposit to the customer, so it is a liability."},
     {t:"Government bonds the bank owns", why:"Bonds the bank owns are assets: the government owes the bank."}]},
   {id:"e2u16-q08", lesson:"e2u16-l2", level:2, q:"A bank lends 1,000,000 yen to Takeshi’s café and credits the café’s account. What happens to the amount of money in the economy at that moment?", options:[
     {t:"It rises by 1,000,000 yen", ok:true, why:"Right. The loan creates a new deposit, and deposits are money. No one else’s balance fell."},
     {t:"It stays the same, because the yen came from other savers", why:"The bank didn’t reduce anyone’s deposit. It wrote a new one."},
     {t:"It falls, because the bank now has less money", why:"The bank’s assets (the loan) and liabilities (the deposit) both rose."},
     {t:"It rises only after the café spends the money", why:"The deposit exists as soon as the loan is made. Spending moves it; it doesn’t create it."}]},
   {id:"e2u16-q09", lesson:"e2u16-l2", level:2, q:"Olu repays a 200,000-naira loan in full from his bank account. What happens to the money supply?", options:[
     {t:"It rises, because the bank now has 200,000 more", why:"The bank’s loan asset and Olu’s deposit both shrink. The bank doesn’t gain new money."},
     {t:"It falls by 200,000 naira", ok:true, why:"Correct. Repaying a loan removes the deposit and the loan together, so that money no longer exists."},
     {t:"It stays the same, because the money moves to the bank’s vault", why:"No cash moves to a vault. The deposit is cancelled against the loan."},
     {t:"It falls by 20,000, the bank’s reserve share", why:"The whole 200,000-naira deposit is removed, not a share of it."}]},
   {id:"e2u16-q10", lesson:"e2u16-l2", level:1, q:"In a balance sheet, what is a bank’s capital?", options:[
     {t:"The cash in its vaults", why:"Vault cash is part of reserves, an asset."},
     {t:"The total of all deposits", why:"Deposits are liabilities: money the bank owes customers."},
     {t:"The total of all the loans it has made to households, firms and governments", why:"Loans are assets: money owed to the bank."},
     {t:"Assets minus liabilities: the owners’ stake, which absorbs losses first", ok:true, why:"Correct. Capital is what would be left for the owners if all assets were sold and all debts paid."}]},
   {id:"e2u16-q11", lesson:"e2u16-l2", level:3, q:"A news article says: “Banks can only lend what savers deposit, so higher saving will lead to more loans.” Which response best reflects the Bank of England’s 2014 explanation?", options:[
     {t:"The article is right: loans are made from existing deposits.", why:"The 2014 article says banks don’t simply lend out deposits that savers have placed with them."},
     {t:"Loans mostly create new deposits; lending depends on profit, risk, demand, rules and the central bank’s interest rate.", ok:true, why:"Right. Causation mostly runs from loans to deposits, and lending is limited by other factors, not by a fixed pool of savings."},
     {t:"Only the central bank can create deposits, so saving makes no difference.", why:"Commercial banks create most deposits when they lend."},
     {t:"Banks lend ten times what is saved, because of the money multiplier.", why:"The 2014 article argued the multiplier story gets the order wrong in practice."}]},
   {id:"e2u16-q12", lesson:"e2u16-l2", level:3, q:"Bank A grows its lending much faster than all the other banks. Its customers spend their new deposits by paying people at other banks. What problem does Bank A face first?", options:[
     {t:"It runs out of banknotes to print", why:"Commercial banks don’t print banknotes. The issue is settling payments."},
     {t:"Its capital automatically rises", why:"Capital doesn’t rise just because lending grows. If anything, the capital cushion becomes thinner."},
     {t:"It keeps losing reserves to other banks when payments are settled", ok:true, why:"Correct. Payments out exceed payments in, so Bank A must send reserves to other banks. This is one limit on lending much faster than rivals."},
     {t:"The money its customers spend disappears from the banking system altogether", why:"The money moves to other banks as deposits. It is destroyed only when loans are repaid."}]},
   /* ---- Lesson 3 (e2u16-l3) ---- */
   {id:"e2u16-q13", lesson:"e2u16-l3", level:1, q:"What is the main difference between simple and compound interest?", options:[
     {t:"Compound interest is always charged at a higher rate", why:"The rate can be the same. The difference is what the interest is calculated on."},
     {t:"With compound interest, interest is also earned on earlier interest", ok:true, why:"Correct. Simple interest is paid only on the principal; compound interest is paid on the growing balance."},
     {t:"Simple interest is only used by central banks", why:"Simple interest appears in many ordinary contracts. Central banks are not the point here."},
     {t:"Compound interest ignores inflation, while simple interest always includes it", why:"Neither one adjusts for inflation. That is the difference between nominal and real rates."}]},
   {id:"e2u16-q14", lesson:"e2u16-l3", level:2, q:"50,000 yen earns 4% a year, compounded once a year, for 5 years. Which calculation gives the final balance?", options:[
     {t:"50,000 × 0.04 × 5", why:"That gives the simple interest only (10,000 yen), not the compound balance."},
     {t:"50,000 × 1.20", why:"That adds 4% five times as simple interest (20%). Compounding multiplies by 1.04 each year."},
     {t:"50,000 × 1.04⁵", ok:true, why:"Correct. Multiply by 1.04 once for each year: about 60,833 yen."},
     {t:"50,000 × 4 × 5", why:"That uses 4 instead of 0.04 and is simple, not compound."}]},
   {id:"e2u16-q15", lesson:"e2u16-l3", level:2, q:"A bond pays a nominal rate of 2% a year. Inflation is 5%. About what is the real interest rate?", options:[
     {t:"About +7%", why:"That adds inflation. Inflation reduces buying power, so subtract it."},
     {t:"About +3%", why:"That subtracts the wrong way round (5 − 2). The nominal rate comes first."},
     {t:"About 0%, because the two cancel out", why:"They don’t cancel. 2% less 5% is negative."},
     {t:"About −3%", ok:true, why:"Correct: 2 − 5 = −3% (exactly 1.02 ÷ 1.05 − 1 = about −2.9%)."}]},
   {id:"e2u16-q16", lesson:"e2u16-l3", level:3, q:"Inflation turns out much higher than anyone expected when many fixed-rate loans were made. Who gains and who loses, in real terms?", options:[
     {t:"Borrowers gain and lenders lose, because debts are repaid with money that buys less", ok:true, why:"Right. The nominal payments are fixed, but each unit of money buys less, so the real burden falls for borrowers and the real return falls for lenders."},
     {t:"Lenders gain, because higher inflation raises all the interest rates on existing loans as well", why:"Fixed-rate loans keep their rate. Higher inflation lowers the real rate on them."},
     {t:"Neither gains, because nominal amounts don’t change", why:"Nominal amounts stay the same, but buying power changes. That shifts real value from lenders to borrowers."},
     {t:"Both gain, because prices rise for everyone", why:"Rising prices don’t make everyone better off. Here value shifts from one side to the other."}]},
   {id:"e2u16-q17", lesson:"e2u16-l3", level:1, q:"Why does a small new shop usually pay a higher interest rate than its national government?", options:[
     {t:"Shops always borrow for longer periods", why:"The loan length can be the same. The main reason is risk."},
     {t:"Lenders see a higher risk that the shop won’t repay, so they add a risk premium", ok:true, why:"Correct. The extra interest pays the lender for the greater chance of loss."},
     {t:"Inflation is higher for small shops than for governments, so lenders charge them more", why:"Expected inflation is the same for both borrowers in one economy."},
     {t:"Governments are not allowed to pay interest", why:"Governments pay interest on their bonds (Lessons 9 and 10)."}]},
   {id:"e2u16-q18", lesson:"e2u16-l3", level:3, q:"Two lenders both say “12% a year”. Lender A adds interest once a year. Lender B adds 1% every month. After one year, how do the two compare?", options:[
     {t:"They are the same: 12% is 12%", why:"How often interest is added matters. Monthly compounding adds interest on interest within the year."},
     {t:"Lender A costs more, because it adds the interest all at once", why:"Adding interest once a year means no interest on interest within the year, so it costs less."},
     {t:"Lender B costs a little more: about 12.68% over the year", ok:true, why:"Correct: 1.01¹² − 1 = 0.1268. This is why many countries require a yearly rate that includes compounding."},
     {t:"Lender B costs 144% a year (12 × 12)", why:"Each month adds 1%, not 12%. The yearly total is about 12.68%."}]},
   /* ---- Lesson 4 (e2u16-l4) ---- */
   {id:"e2u16-q19", lesson:"e2u16-l4", level:1, q:"Who are a central bank’s main customers?", options:[
     {t:"Households opening savings accounts", why:"In most countries, households can’t open accounts at the central bank. They use commercial banks."},
     {t:"Commercial banks and the government", ok:true, why:"Correct. Banks hold reserves there, and the government usually keeps its accounts there."},
     {t:"Foreign tourists changing money", why:"Tourists use commercial banks or exchange offices."},
     {t:"Companies listed on the stock market", why:"Companies bank with commercial banks, not the central bank."}]},
   {id:"e2u16-q20", lesson:"e2u16-l4", level:2, q:"As of December 2026, which price index does the US Federal Reserve use for its 2% inflation goal?", options:[
     {t:"The personal consumption expenditures (PCE) price index", ok:true, why:"Correct. The Fed states its goal as 2% annual change in the PCE price index."},
     {t:"The consumer price index (CPI), like most other central banks", why:"Most central banks use a CPI, but the Fed uses the PCE index."},
     {t:"The euro area HICP", why:"The HICP is the ECB’s index for the euro area."},
     {t:"The GDP deflator", why:"The GDP deflator covers the whole economy’s output. The Fed’s goal uses the PCE index."}]},
   {id:"e2u16-q21", lesson:"e2u16-l4", level:2, q:"India’s inflation target is 4% with a band of 2% to 6%. Inflation is 5.5% (an invented figure). Which statement is accurate?", options:[
     {t:"Inflation is below the target", why:"5.5% is above the 4% target."},
     {t:"Inflation is outside the band, because it is above the 4% target", why:"The band goes up to 6%, so 5.5% is inside it."},
     {t:"Inflation is above the target but inside the band", ok:true, why:"Correct: 5.5% is 1.5 percentage points above 4%, and below the 6% top of the band."},
     {t:"Inflation is exactly on target", why:"The target is 4%, not 5.5%."}]},
   {id:"e2u16-q22", lesson:"e2u16-l4", level:1, q:"What is the “time-inconsistency” argument for central bank independence?", options:[
     {t:"Central banks can’t predict inflation accurately over time", why:"Forecasting is hard, but that isn’t the argument."},
     {t:"Interest rates take time to affect the economy", why:"That describes lags (Lesson 5), not time inconsistency."},
     {t:"Governments change too often to set any policy", why:"The argument is about temptation and trust. It isn’t about how often governments change."},
     {t:"A government may promise low inflation but later be tempted to use cheap money for a short boom, so its promise isn’t believed", ok:true, why:"Correct. Giving the decision to an independent bank with a clear target makes low inflation more believable."}]},
   {id:"e2u16-q23", lesson:"e2u16-l4", level:3, q:"A politician says: “Our central bank is unelected, so it should simply follow the finance minister’s instructions on interest rates.” Which reply fairly states both sides?", options:[
     {t:"The politician is wrong, because independence is always better.", why:"This takes a side. The lesson presents arguments on both sides."},
     {t:"Supporters say independence guards against political pressure and lowers inflation. Critics say unelected officials need more control by voters. Public reporting tries to balance the two.", ok:true, why:"Right. This gives the main argument and evidence for independence, the main criticism, and how countries try to balance them."},
     {t:"The politician is right, because studies show independence does nothing to inflation.", why:"In rich countries, independence goes with lower inflation. Critics ask whether one causes the other."},
     {t:"Central banks are private companies, so the government has no say.", why:"Most central banks are public institutions. Governments or laws usually set their mandates."}]},
   {id:"e2u16-q24", lesson:"e2u16-l4", level:3, q:"Rosa reads that one country’s central bank “defines price stability itself”, while another’s target “is set by the government”. What does this tell her?", options:[
     {t:"The first has goal independence; the second has instrument independence at most", ok:true, why:"Correct. Choosing your own target is goal independence. When the government sets the target, the bank can at most choose how to reach it."},
     {t:"Both banks have the same kind of independence, because both set their own interest rates", why:"Who sets the goal is exactly what separates goal from instrument independence."},
     {t:"The second bank can’t set interest rates", why:"A bank can set rates freely even when the government sets the target, as the Bank of England does."},
     {t:"The first bank has no mandate", why:"It still has a mandate in law, such as price stability. It defines the number itself."}]},
   /* ---- Lesson 5 (e2u16-l5) ---- */
   {id:"e2u16-q25", lesson:"e2u16-l5", level:1, q:"What is a central bank’s policy rate?", options:[
     {t:"The rate that every bank must charge its customers on home loans and other long-term loans, set by law each year", why:"Banks set their own loan rates. They usually follow the policy rate but add a margin."},
     {t:"The key short-term interest rate that the central bank sets or aims for, usually for overnight loans of reserves", ok:true, why:"Correct. Other short-term rates stay close to it, and longer rates are influenced by it."},
     {t:"The inflation rate the central bank aims for", why:"That is the inflation target, not the policy rate."},
     {t:"The tax rate on interest income", why:"Taxes are set by the government, not the central bank."}]},
   {id:"e2u16-q26", lesson:"e2u16-l5", level:2, q:"Why do central banks base rate decisions on inflation forecasts rather than only on today’s inflation?", options:[
     {t:"Because today’s inflation is a secret", why:"Inflation figures are published by statistics offices."},
     {t:"Because forecasts are always accurate", why:"Forecasts are often wrong. Central banks use them because they must act ahead of time."},
     {t:"Because a rate change takes a year or more to have its full effect", ok:true, why:"Correct. A decision today mostly affects inflation in the future, so the bank must look ahead."},
     {t:"Because the law forbids them to look at past data when they decide", why:"Central banks study past data closely. The reason is the lag."}]},
   {id:"e2u16-q27", lesson:"e2u16-l5", level:2, q:"A central bank raises its rate, and foreign investors move money into the country to earn the higher return. What usually happens next through this channel?", options:[
     {t:"The currency tends to rise, making imports cheaper and helping to lower inflation", ok:true, why:"Right. This is the exchange-rate channel of monetary policy."},
     {t:"The currency tends to fall, making imports more expensive and pushing inflation up", why:"Money flowing in usually raises demand for the currency, so its value tends to rise."},
     {t:"Nothing: exchange rates don’t respond to interest rates", why:"Interest rates are one of the main things that move exchange rates."},
     {t:"Exports become easier to sell", why:"A stronger currency makes exports more expensive for foreign buyers."}]},
   {id:"e2u16-q28", lesson:"e2u16-l5", level:1, q:"What is quantitative easing?", options:[
     {t:"Printing new banknotes and sending them directly to every household, so that people can spend more in shops", why:"QE doesn’t hand out banknotes. It creates reserves to buy bonds."},
     {t:"Lowering taxes to increase spending", why:"That is fiscal policy, decided by the government."},
     {t:"Raising the policy rate in small steps", why:"QE is used when rates are near zero and can’t be cut further."},
     {t:"Creating central bank reserves to buy large amounts of longer-term bonds, to lower long-term interest rates", ok:true, why:"Correct. It was widely used after 2008, when policy rates were near zero."}]},
   {id:"e2u16-q29", lesson:"e2u16-l5", level:3, q:"After a jump in world energy prices, inflation rises to 7% while unemployment starts to rise. What dilemma does the central bank face?", options:[
     {t:"None: it should always cut rates when unemployment rises", why:"Cutting could push inflation even higher. The bank must weigh both goals."},
     {t:"Raising rates may bring inflation down but could cost more jobs; waiting may let high inflation become expected", ok:true, why:"Right. Supply shocks create this trade-off, and people disagree about how fast to bring inflation back."},
     {t:"It can lower world energy prices directly by raising its interest rate, which solves both problems at once", why:"Interest rates don’t set world energy prices. They work through demand and expectations."},
     {t:"It should use QE, because rates are near zero", why:"Nothing suggests rates are near zero, and QE adds stimulus, which isn’t what high inflation calls for."}]},
   {id:"e2u16-q30", lesson:"e2u16-l5", level:3, q:"Two people discuss QE. Ama says it lowered long-term interest rates and helped prevent a deeper recession. Ben says it raised house and share prices, helping people who already owned them. What is the fairest summary?", options:[
     {t:"Ama is right and Ben is wrong", why:"Both points are made in research and debate. The lesson doesn’t pick a side."},
     {t:"Ben is right and Ama is wrong", why:"Most studies find QE did lower long-term rates, as Ama says."},
     {t:"Both describe effects found or argued in research; economists still debate how large each was", ok:true, why:"Correct. The evidence that QE lowered long-term rates is fairly strong; the size of its effects on wealth and growth is still debated."},
     {t:"Neither is right, because QE has no effect on interest rates, house prices, share prices or anything else", why:"Studies generally find effects on long-term interest rates at least."}]},
   /* ---- Lesson 6 (e2u16-l6) ---- */
   {id:"e2u16-q31", lesson:"e2u16-l6", level:1, q:"What does a person who holds a company’s bond have?", options:[
     {t:"A loan to the company, with fixed interest and repayment", ok:true, why:"Correct. A bondholder is a lender, not an owner."},
     {t:"Part ownership of the company and a vote at its yearly meeting", why:"That describes a shareholder."},
     {t:"A right to all the company’s profits", why:"Bondholders receive fixed payments, not a share of profits."},
     {t:"A deposit protected by deposit insurance", why:"Bonds are not bank deposits and are not covered by deposit insurance."}]},
   {id:"e2u16-q32", lesson:"e2u16-l6", level:2, q:"A bond’s price falls from 100,000 to 95,000 while its coupon stays the same. What happens to its yield?", options:[
     {t:"It falls", why:"Paying less for the same payments gives a higher return, not a lower one."},
     {t:"It stays the same, because the coupon is fixed", why:"The coupon is fixed, but the yield depends on the price you pay."},
     {t:"It becomes zero", why:"The bond still pays its coupon and face value."},
     {t:"It rises", ok:true, why:"Correct. A buyer now pays less for the same payments, so the return is higher. Price and yield move in opposite directions."}]},
   {id:"e2u16-q33", lesson:"e2u16-l6", level:2, q:"Leila buys shares of a large company on the stock exchange from another investor. Who receives her money?", options:[
     {t:"The company, which uses it to build factories", why:"The company receives money only when it first sells shares (the primary market)."},
     {t:"The investor who sold the shares", ok:true, why:"Correct. On the secondary market, money passes between investors."},
     {t:"The central bank", why:"The central bank isn’t part of a share trade between investors."},
     {t:"The government, as a tax", why:"There may be a small tax or fee in some countries, but the price goes to the seller."}]},
   {id:"e2u16-q34", lesson:"e2u16-l6", level:2, q:"A bond pays 210,000 naira in one year. The market interest rate is 5%. What is its price today?", options:[
     {t:"199,500 naira", why:"That subtracts 5% of 210,000. Discounting divides by 1.05."},
     {t:"220,500 naira", why:"That multiplies by 1.05. To find the price today, divide."},
     {t:"200,000 naira", ok:true, why:"Correct: 210,000 ÷ 1.05 = 200,000."},
     {t:"210,000 naira", why:"A payment a year away is worth less today when rates are positive."}]},
   {id:"e2u16-q35", lesson:"e2u16-l6", level:3, q:"A central bank unexpectedly raises interest rates. Within minutes, both bond prices and share prices fall. Which explanation fits this lesson?", options:[
     {t:"Higher rates make fixed future payments and expected profits worth less today, and make new bonds more attractive", ok:true, why:"Right. Both kinds of security are priced by discounting future payments, so a higher rate lowers both."},
     {t:"The central bank sold all its shares", why:"Most central banks don’t hold company shares, and the effect works through discounting."},
     {t:"Companies must pay higher dividends to shareholders when interest rates rise, so their profits shrink", why:"Companies don’t have to raise dividends. Higher rates usually lower share prices."},
     {t:"Prices fell by chance and are unrelated to the rate rise", why:"The timing and the discounting logic link the two."}]},
   {id:"e2u16-q36", lesson:"e2u16-l6", level:3, q:"A commentator says: “Share prices doubled in a year, but profits barely changed. It must be a bubble.” Which response is fairest?", options:[
     {t:"It is certainly a bubble: prices can never rise faster than profits", why:"Prices can rise if expected future profits rise or interest rates fall. That alone doesn’t prove a bubble."},
     {t:"It can’t be a bubble, because markets always price assets correctly", why:"The behavioral view, supported by evidence, says prices can move far from what profits justify."},
     {t:"Bubbles only happen in housing, not shares", why:"Bubbles have been described in shares, too, for example internet companies around 2000."},
     {t:"It may be a bubble. Or buyers may expect higher profits, or rates may have fallen. Economists disagree about how often prices are wrong", ok:true, why:"Correct. This weighs both views and names other reasons prices can rise."}]},
   /* ---- Lesson 7 (e2u16-l7) ---- */
   {id:"e2u16-q37", lesson:"e2u16-l7", level:1, q:"Why are banks especially exposed to runs?", options:[
     {t:"They hold mostly banknotes in their vaults, which can easily be stolen, lost or burned", why:"Banks hold mostly loans and bonds, not banknotes. The problem is the mismatch between loans and deposits."},
     {t:"They make long-term loans but owe deposits that people can withdraw at any time", ok:true, why:"Correct. If many depositors withdraw at once, the bank can’t turn its loans into cash quickly."},
     {t:"They are not allowed to borrow from anyone", why:"Banks can borrow from other banks and from the central bank."},
     {t:"Their deposits are not counted as money", why:"Deposits are money. That isn’t why banks are fragile."}]},
   {id:"e2u16-q38", lesson:"e2u16-l7", level:2, q:"A bank has plenty of good loans and bonds, but a rumor causes heavy withdrawals and it is short of cash this week. What kind of problem is this, and who can help most directly?", options:[
     {t:"A solvency problem; the bank must close", why:"Its assets are worth enough. The problem is timing, not total value."},
     {t:"A liquidity problem; the central bank can lend against its good assets", ok:true, why:"Right. This is the case for the lender of last resort."},
     {t:"A liquidity problem; the bank should raise its interest rates on loans", why:"Raising loan rates won’t produce cash this week."},
     {t:"A solvency problem; deposit insurance must pay all depositors now", why:"Deposit insurance pays out when a bank fails. This bank is still sound."}]},
   {id:"e2u16-q39", lesson:"e2u16-l7", level:1, q:"What happened on 15 September 2008?", options:[
     {t:"The US Federal Reserve was founded", why:"The Fed was created in 1913."},
     {t:"Northern Rock faced a run by its many worried depositors in the United Kingdom", why:"That was in September 2007."},
     {t:"Basel III was announced", why:"The core Basel III capital rules were announced in 2010."},
     {t:"Lehman Brothers filed for bankruptcy, and lending between banks almost stopped", ok:true, why:"Correct. This was the most intense moment of the global financial crisis."}]},
   {id:"e2u16-q40", lesson:"e2u16-l7", level:2, q:"Under the UK’s FSCS, as of December 2026, Ama has 90,000 pounds in one bank and 50,000 pounds in another, unconnected bank. If both failed, how much is protected?", options:[
     {t:"All 140,000 pounds, because each bank’s balance is under 120,000", ok:true, why:"Correct. The limit is 120,000 pounds per person, per bank, and each balance is below it."},
     {t:"120,000 pounds in total", why:"The limit applies per bank, not to a person’s total across unconnected banks."},
     {t:"85,000 pounds from each bank", why:"85,000 was the old limit. It rose to 120,000 on 1 December 2025."},
     {t:"Nothing, because deposit insurance in the UK covers only businesses", why:"Deposit insurance covers individuals’ deposits too."}]},
   {id:"e2u16-q41", lesson:"e2u16-l7", level:3, q:"Silicon Valley Bank failed in 2023 after depositors ran. Which combination of facts from this lesson best explains why?", options:[
     {t:"It held no capital, and all its deposits were insured", why:"If deposits had been insured, depositors would have had little reason to run."},
     {t:"The central bank had raised deposit insurance limits too high", why:"Nothing in the lesson suggests this. Most of its deposits were above the limit."},
     {t:"Most deposits were uninsured, and its long-term bonds had lost value when rates rose, so depositors feared losses and withdrew fast", ok:true, why:"Right. Large uninsured balances, losses on long bonds and fast online communication combined."},
     {t:"It was forced to sell shares on the stock market every day", why:"The problem came from its deposits and bond losses, not daily share sales."}]},
   {id:"e2u16-q42", lesson:"e2u16-l7", level:3, q:"A banking group argues: “Higher capital rules only make loans more expensive.” Which reply fairly reflects the evidence and debate?", options:[
     {t:"The group is completely right: capital rules have no benefits", why:"More capital reduces the chance and cost of crises; that is a benefit."},
     {t:"Loans may cost a little more, but crises become rarer and less costly. Many studies find the gains larger; the right level is still debated", ok:true, why:"Correct. This states the cost, the benefit and the remaining disagreement."},
     {t:"Capital rules cost nothing, because capital is just cash in a vault", why:"Capital isn’t vault cash, and raising it can have costs."},
     {t:"Capital rules were removed after 2008", why:"They were strengthened after 2008, with Basel III."}]},
   /* ---- Lesson 8 (e2u16-l8) ---- */
   {id:"e2u16-q43", lesson:"e2u16-l8", level:1, q:"Which of these is an indirect tax?", options:[
     {t:"A tax on personal income", why:"Income tax is a direct tax on the earner."},
     {t:"A tax on company profits, paid by each firm", why:"A profits tax is direct: the company pays tax on its own profits."},
     {t:"A goods and services tax (GST) added to prices", ok:true, why:"Correct. Sellers collect it and pass it into prices, so it is indirect."},
     {t:"A yearly tax on land", why:"The owner pays it directly on their own property."}]},
   {id:"e2u16-q44", lesson:"e2u16-l8", level:2, q:"Under the lesson’s invented tax (0% up to 10,000; 10% to 40,000; 30% above), Oluwaseun earns 50,000 pesos. How much tax does he pay?", options:[
     {t:"15,000 pesos", why:"That taxes all 50,000 at 30%. Only the slice above 40,000 is taxed at 30%."},
     {t:"6,000 pesos", ok:true, why:"Correct: 0 + (30,000 × 10% = 3,000) + (10,000 × 30% = 3,000) = 6,000."},
     {t:"5,000 pesos", why:"That taxes all income at 10%. The slice above 40,000 is taxed at 30%."},
     {t:"4,000 pesos", why:"That misses part of a slice. Check: 3,000 in the 10% bracket plus 3,000 in the 30% bracket."}]},
   {id:"e2u16-q45", lesson:"e2u16-l8", level:1, q:"How do economists decide whether a tax is progressive or regressive?", options:[
     {t:"By how much money richer people pay compared with poorer people", why:"Richer people can pay more money under a regressive tax too. The test uses shares of income."},
     {t:"By whether the tax is direct or indirect", why:"Direct taxes can be regressive and indirect ones progressive. The test is the average rate."},
     {t:"By the highest marginal rate in the system", why:"The top marginal rate alone doesn’t say how the share of income changes."},
     {t:"By whether the average rate rises or falls as income rises", ok:true, why:"Correct. Rising average rate: progressive. Falling: regressive. Constant: proportional."}]},
   {id:"e2u16-q46", lesson:"e2u16-l8", level:2, q:"A country charges every adult the same yearly tax of 300 euros. What kind of tax is this?", options:[
     {t:"Progressive, because everyone pays", why:"Everyone paying doesn’t make a tax progressive. Look at the share of income."},
     {t:"Proportional, because the amount is exactly the same for every adult", why:"Proportional means the same share of income, not the same amount."},
     {t:"Regressive, because 300 euros is a larger share of a small income", ok:true, why:"Correct. A fixed amount takes a bigger share from lower incomes."},
     {t:"Neither, because it isn’t based on income", why:"Any tax can be classified by comparing it with income."}]},
   {id:"e2u16-q47", lesson:"e2u16-l8", level:3, q:"A government adds a tax on a medicine that patients can’t easily do without, collected from pharmacies. Which outcome does tax incidence predict?", options:[
     {t:"Pharmacies bear all of it, because they pay the tax office", why:"Who pays the tax office doesn’t decide who bears the cost."},
     {t:"Patients bear most of it, because they keep buying when the price rises", ok:true, why:"Right. When buyers can’t respond much to price, sellers can pass most of a tax on."},
     {t:"The tax disappears, because medicine prices are fixed", why:"Nothing in the scenario says prices are fixed. Prices usually adjust."},
     {t:"Manufacturers bear all of it, because they make the medicine that is taxed", why:"Manufacturers might bear part, but with buyers unable to respond, most falls on patients."}]},
   {id:"e2u16-q48", lesson:"e2u16-l8", level:3, q:"A politician says: “Our VAT is unfair to the poor, so it should be abolished.” Another says: “It is fair, because the rich pay more VAT in money.” Which statement best uses this lesson?", options:[
     {t:"The first is right: all indirect taxes are always unfair", why:"Fairness depends on the whole system, including exemptions and what the revenue pays for."},
     {t:"The second is right: paying more money means a tax is progressive", why:"Progressive and regressive depend on shares of income, not amounts of money."},
     {t:"Against yearly income, a VAT is often regressive. But exemptions, a lifetime view and what the money pays for also matter to fairness", ok:true, why:"Correct. This uses the share-of-income test and the main points of debate."},
     {t:"VAT can’t be judged, because it isn’t an income tax", why:"Any tax can be compared with income to judge whether it is progressive or regressive."}]},
   /* ---- Lesson 9 (e2u16-l9) ---- */
   {id:"e2u16-q49", lesson:"e2u16-l9", level:1, q:"What is the difference between a budget deficit and government debt?", options:[
     {t:"They are two names for the same thing", why:"They are different: one is a yearly flow, the other a total stock."},
     {t:"The deficit is borrowing in one year (a flow); the debt is the total owed (a stock)", ok:true, why:"Correct. Deficits add to the debt over time."},
     {t:"The deficit is owed to foreign lenders, while the debt is owed to the country’s own citizens", why:"Both can be owed to anyone. The difference is flow versus stock."},
     {t:"The debt is always smaller than the deficit", why:"Debt is usually far larger, because it adds up many years of deficits."}]},
   {id:"e2u16-q50", lesson:"e2u16-l9", level:2, q:"A government collects 500 billion, spends 470 billion on programs and pays 50 billion in interest. Which is correct?", options:[
     {t:"Primary surplus of 30; overall deficit of 20", ok:true, why:"Correct. Primary: 500 − 470 = +30. Overall: 500 − 520 = −20."},
     {t:"Primary deficit of 20; overall surplus of 30", why:"These are swapped. The primary balance excludes interest."},
     {t:"Overall surplus of 30, because revenue is larger than program spending", why:"The overall balance must include interest: 500 − 520 = −20."},
     {t:"Primary deficit of 50, equal to interest", why:"Interest isn’t the primary balance; it is what the primary balance leaves out."}]},
   {id:"e2u16-q51", lesson:"e2u16-l9", level:2, q:"Debt is 900 billion rupees and GDP is 3,000 billion rupees. What is the debt-to-GDP ratio?", options:[
     {t:"333%", why:"That divides GDP by debt. Divide debt by GDP."},
     {t:"2,100 billion", why:"That is the difference between GDP and debt, not a ratio."},
     {t:"9%", why:"Check the decimal: 900 ÷ 3,000 is 0.3, which is 30%."},
     {t:"30%", ok:true, why:"Correct: 900 ÷ 3,000 = 0.30 = 30%."}]},
   {id:"e2u16-q52", lesson:"e2u16-l9", level:1, q:"Why do economists usually compare government debt with GDP?", options:[
     {t:"Because GDP is the amount the government will repay this year", why:"No government repays all its debt in one year. Most debt is rolled over."},
     {t:"Because GDP shows the size of the economy the government can tax, so it allows fair comparisons across countries and years", ok:true, why:"Correct. A debt figure alone means little without the size of the economy."},
     {t:"Because the law requires debt to be equal to GDP", why:"There is no such general law."},
     {t:"Because GDP measures the government’s bank balance, which shows how much cash it has to repay its debts", why:"GDP measures the whole economy’s output, not the government’s bank balance."}]},
   {id:"e2u16-q53", lesson:"e2u16-l9", level:3, q:"Two reports give different debt figures for the same country and year: 58% and 71% of GDP. What is the most likely explanation?", options:[
     {t:"One report must contain an arithmetic mistake", why:"That is possible, but differences in definition are far more common."},
     {t:"Debt changed between morning and evening", why:"Yearly debt ratios don’t move by 13 points in a day."},
     {t:"They use different definitions, such as net versus gross debt, or central versus general government", ok:true, why:"Right. Always check which debt and which government level a figure covers."},
     {t:"One report uses euros and the other uses US dollars, which have a different value from one day to the next", why:"A ratio to GDP has no currency, so the currency doesn’t change it."}]},
   {id:"e2u16-q54", lesson:"e2u16-l9", level:3, q:"Country A owes most of its debt to domestic pension funds in its own currency. Country B owes most of its debt to foreign investors in US dollars. Both have the same debt-to-GDP ratio. Which statement fits this lesson?", options:[
     {t:"They face exactly the same risks, because the ratio is the same", why:"The ratio is only part of the picture. Who holds the debt and in which currency also matter."},
     {t:"Country B’s debt is likely harder to manage, because it becomes heavier if its currency falls against the dollar", ok:true, why:"Correct. Debt in a foreign currency grows in local terms when the local currency loses value."},
     {t:"Country A’s debt is riskier, because domestic lenders always demand higher rates", why:"Domestic lenders don’t always demand higher rates. The currency risk is mainly B’s."},
     {t:"Neither has any risk, because governments can never default", why:"Governments can and do default, especially on foreign-currency debt."}]},
   /* ---- Lesson 10 (e2u16-l10) ---- */
   {id:"e2u16-q55", lesson:"e2u16-l10", level:1, q:"With a primary balance of zero, when does a government’s debt-to-GDP ratio tend to fall?", options:[
     {t:"When the interest rate on its debt is below nominal GDP growth", ok:true, why:"Correct. Then debt grows more slowly than the economy."},
     {t:"When the interest rate on its debt is above nominal GDP growth", why:"Then debt grows faster than GDP, so the ratio rises."},
     {t:"Only when the government repays all its debt", why:"The ratio can fall without any repayment, if GDP grows faster than debt."},
     {t:"Never: the ratio can only rise", why:"Many countries have seen their ratios fall through growth and inflation."}]},
   {id:"e2u16-q56", lesson:"e2u16-l10", level:2, q:"Debt is 70% of GDP, the interest rate is 3%, nominal growth is 3%, and there is a primary deficit of 2% of GDP. About what is next year’s ratio?", options:[
     {t:"68%", why:"That subtracts the deficit. A primary deficit raises the ratio."},
     {t:"72%", ok:true, why:"Correct. With r equal to g, the ratio stays at 70; the primary deficit adds 2 points."},
     {t:"70%", why:"With r equal to g the ratio would stay at 70 only if the primary balance were zero."},
     {t:"76%", why:"That adds r and g as well. With r equal to g, they cancel."}]},
   {id:"e2u16-q57", lesson:"e2u16-l10", level:2, q:"What did Herndon, Ash and Pollin (2013) find when they re-examined Reinhart and Rogoff’s 2010 debt study?", options:[
     {t:"That the 90% threshold was exactly right", why:"They found problems that weakened the result."},
     {t:"That high debt always causes faster growth", why:"They didn’t claim this. They found average growth above 90% debt was 2.2%, not −0.1%."},
     {t:"A spreadsheet error, missing data and odd averaging. Corrected, growth above 90% debt was 2.2%, not −0.1%", ok:true, why:"Correct. Reinhart and Rogoff accepted the coding error but said its effect was small and that 90% was never a cliff."},
     {t:"That Reinhart and Rogoff had used no historical data at all, only their own guesses about future growth and debt", why:"The study used historical data; the critique was about how it was processed."}]},
   {id:"e2u16-q58", lesson:"e2u16-l10", level:1, q:"Why is the relationship between high debt and slow growth hard to interpret?", options:[
     {t:"Because growth can’t be measured", why:"Growth is measured, though imperfectly. The problem is the direction of cause."},
     {t:"Because high debt can slow growth, and slow growth can also raise debt", ok:true, why:"Correct. A correlation alone can’t tell us which way the cause runs."},
     {t:"Because only one country has ever had high debt", why:"Many countries have had high debt at different times."},
     {t:"Because government debt is always measured in a foreign currency such as dollars", why:"Debt ratios are measured against GDP in the same currency."}]},
   {id:"e2u16-q59", lesson:"e2u16-l10", level:3, q:"Country X has debt of 60% of GDP, mostly in US dollars and held by foreign investors, and a weak record of collecting taxes. Country Y has debt of 150% of GDP, mostly in its own currency and held by domestic pension funds. Which conclusion fits the lesson best?", options:[
     {t:"X is safer, because its ratio is lower", why:"The ratio alone doesn’t decide risk. X has foreign-currency debt, footloose lenders and a weak tax base."},
     {t:"Y is safer, because high debt never causes problems", why:"High debt can cause problems; Y’s currency and lenders reduce some risks."},
     {t:"Both face exactly the same risk", why:"Currency, lenders and the tax base differ, so the risks differ."},
     {t:"X may face a crisis at a lower ratio than Y, because of its foreign-currency debt, foreign lenders and weak tax base", ok:true, why:"Right. These factors help explain why some countries face crises at much lower ratios than others."}]},
   {id:"e2u16-q60", lesson:"e2u16-l10", level:3, q:"A finance minister wants a strict fiscal rule that bans any deficit in any year. Which response fairly reflects the debate?", options:[
     {t:"Rules build trust and limit borrowing before elections. But a ban in every year could force cuts in recessions, and deepen them", ok:true, why:"Correct. This gives the main argument for rules and the main criticism of rigid ones."},
     {t:"Such a rule is required by all international treaties", why:"No treaty bans deficits in every year. The EU uses reference values and medium-term plans."},
     {t:"Rules have no effect at all, so it doesn’t matter", why:"Rules can change behavior and trust; critics question rigid designs, not all effects."},
     {t:"A strict rule guarantees that debt will fall to zero quickly", why:"A balanced budget stops new borrowing but doesn’t repay the existing debt."}]},
   /* ---- Lesson 11 (e2u16-l11) ---- */
   {id:"e2u16-q61", lesson:"e2u16-l11", level:1, q:"Which of these is an automatic stabilizer?", options:[
     {t:"A new law to build a high-speed railway", why:"That is a deliberate (discretionary) decision."},
     {t:"Unemployment benefits that rise as more people lose their jobs", ok:true, why:"Correct. The existing rules pay out more in a downturn without any new decision."},
     {t:"A central bank cutting its policy rate", why:"That is monetary policy, not fiscal policy."},
     {t:"A one-time cash payment to every family, voted by parliament in a crisis", why:"That needs a new decision, so it is discretionary."}]},
   {id:"e2u16-q62", lesson:"e2u16-l11", level:2, q:"In the simple multiplier model, people spend half of each extra unit of income. The government spends an extra 50 billion. By how much does GDP rise in this model?", options:[
     {t:"50 billion, the same as the extra spending", why:"That ignores the rounds of spending that follow. The multiplier here is 2."},
     {t:"25 billion", why:"That is only the second round of spending."},
     {t:"75 billion", why:"That adds only the first two rounds (50 + 25). The rounds continue: 12.5, 6.25 and so on."},
     {t:"100 billion", ok:true, why:"Correct. Multiplier = 1 ÷ (1 − 0.5) = 2, so 50 × 2 = 100. Real effects are usually smaller."}]},
   {id:"e2u16-q63", lesson:"e2u16-l11", level:2, q:"Why is discretionary fiscal policy often slower than automatic stabilizers?", options:[
     {t:"It needs a plan, a decision and time to spend the money", ok:true, why:"Correct. Seeing the recession, agreeing a plan and carrying it out all take time."},
     {t:"It is decided by the central bank, which meets only a few times a year", why:"Discretionary fiscal policy is decided by governments and parliaments."},
     {t:"It can only start at the beginning of a calendar year", why:"There is no such rule; the delays come from planning and decisions."},
     {t:"It is always smaller than automatic stabilizers", why:"Size isn’t the reason for the delay; process is."}]},
   {id:"e2u16-q64", lesson:"e2u16-l11", level:1, q:"The US passed a stimulus law in 2009, the American Recovery and Reinvestment Act. What was its total cost over 2009–2019, according to the Congressional Budget Office?", options:[
     {t:"About 83 billion dollars", why:"That is ten times too small."},
     {t:"About 8.3 trillion dollars", why:"That is ten times too large."},
     {t:"About 830 billion dollars", ok:true, why:"Correct. It was estimated at 787 billion when passed in February 2009; the CBO later put the total at about 830 billion."},
     {t:"About 4 trillion dollars", why:"4 trillion was the size of China’s 2008 package, in yuan, not dollars."}]},
   {id:"e2u16-q65", lesson:"e2u16-l11", level:3, q:"After a crisis, Country Z cuts spending sharply during a deep recession, with interest rates near zero. GDP falls more than forecast, and the debt ratio rises. Which explanation fits the evidence in this lesson?", options:[
     {t:"The cuts were too small to matter", why:"The cuts were sharp. The problem is that they reduced demand during a slump."},
     {t:"The multiplier was larger than assumed in a deep slump, so cuts reduced GDP a lot, and the ratio rose because GDP fell", ok:true, why:"Right. This matches Blanchard and Leigh’s findings and the arithmetic of the debt ratio."},
     {t:"Austerity always raises GDP, so the forecast must have been wrong for other reasons", why:"Evidence doesn’t show austerity always raises GDP; in deep slumps it often reduces it."},
     {t:"Debt ratios can’t rise when spending is cut", why:"They can, if GDP falls faster than debt."}]},
   {id:"e2u16-q66", lesson:"e2u16-l11", level:3, q:"A columnist writes: “The deficit doubled in the recession, which proves the government lost control of spending.” What is the best reply?", options:[
     {t:"The columnist is right: deficits only rise when governments overspend, whatever the state of the wider economy", why:"Deficits also rise automatically when tax revenue falls and benefit claims rise."},
     {t:"Deficits never change in recessions", why:"They usually rise in recessions because of automatic stabilizers."},
     {t:"Only the central bank can change the deficit", why:"Governments set fiscal policy, and stabilizers change the deficit too."},
     {t:"Much of the rise may come from automatic stabilizers. An adjusted balance would show how much comes from choices", ok:true, why:"Correct. Separating the cyclical part from the structural part is how economists judge this."}]},
   /* ---- Lesson 12 (e2u16-l12) ---- */
   {id:"e2u16-q67", lesson:"e2u16-l12", level:1, q:"What is disposable income?", options:[
     {t:"Income from work only, before any taxes", why:"That is part of market income, before the government steps in."},
     {t:"Market income minus taxes, plus cash transfers", ok:true, why:"Correct. It is what households can actually spend or save."},
     {t:"The value of free public services a household uses", why:"Services in kind are usually counted separately from disposable income."},
     {t:"Income that is left after all spending", why:"That would be saving. Disposable income is before spending."}]},
   {id:"e2u16-q68", lesson:"e2u16-l12", level:2, q:"Before taxes and transfers, the top household earns 12 times the bottom one. After, it has 5 times as much. What does this show?", options:[
     {t:"Taxes and transfers made incomes less equal", why:"The ratio fell from 12 to 5, so incomes became more equal."},
     {t:"The top household’s income rose", why:"A lower ratio doesn’t show that; the top household probably has less after taxes."},
     {t:"Taxes and transfers reduced the gap between top and bottom", ok:true, why:"Correct. Comparing the ratio before and after measures redistribution."},
     {t:"Nothing, because ratios between incomes can’t measure inequality", why:"Ratios of top to bottom incomes are a common, simple measure."}]},
   {id:"e2u16-q69", lesson:"e2u16-l12", level:1, q:"Which is an example of a conditional cash transfer?", options:[
     {t:"Brazil’s Bolsa Família, paid to poor families whose children attend school and health checks", ok:true, why:"Correct. Payment depends on meeting conditions."},
     {t:"A pension paid to everyone over 65, whatever their income, as in some countries with a universal pension", why:"Paid to everyone in a group with no condition: a universal transfer."},
     {t:"A free public hospital", why:"That is a service in kind, not a cash transfer."},
     {t:"A lower tax rate for low incomes", why:"That is part of a progressive tax, not a transfer."}]},
   {id:"e2u16-q70", lesson:"e2u16-l12", level:2, q:"Which country started public health insurance in 1883? It was an early example of social insurance.", options:[
     {t:"Japan", why:"Japan’s national health insurance came much later."},
     {t:"Brazil", why:"Brazil’s Bolsa Família began in 2003 and is a cash transfer, not social insurance."},
     {t:"The United Kingdom, under Queen Victoria", why:"The UK’s national insurance began in the 20th century."},
     {t:"Germany, under Otto von Bismarck", ok:true, why:"Correct. Accident and old-age insurance followed later in the 1880s."}]},
   {id:"e2u16-q71", lesson:"e2u16-l12", level:3, q:"A means-tested benefit is withdrawn quickly: for every extra 100 pesos a person earns, they lose 80 pesos of benefit. What problem might this create?", options:[
     {t:"None, because the person still gains 20 pesos", why:"They do gain a little, but keeping only 20 of 100 weakens the reason to work more."},
     {t:"It weakens the incentive to earn more, because most of each extra peso is lost", ok:true, why:"Right. This is one of the cost concerns in the redistribution debate."},
     {t:"It makes the benefit universal", why:"A means-tested benefit stays means-tested however fast it is withdrawn."},
     {t:"It turns the benefit into social insurance, which is paid for by workers’ contributions", why:"Social insurance is based on contributions, not on how fast a benefit is withdrawn."}]},
   {id:"e2u16-q72", lesson:"e2u16-l12", level:3, q:"A friend says: “Economists have proven that redistribution always hurts growth.” Which reply is fairest?", options:[
     {t:"Right: Okun proved it in 1975", why:"Okun described possible costs; he didn’t prove that redistribution always hurts growth."},
     {t:"Wrong: redistribution always raises growth", why:"This overstates the other side. Costs appear in some programs."},
     {t:"Evidence is mixed. Some programs weaken incentives, but IMF staff (2014) found little harm to growth except in extreme cases. Values matter too", ok:true, why:"Correct. This gives evidence on both sides and separates evidence from values."},
     {t:"Economics can’t say anything about redistribution", why:"Economics gives evidence on costs and gains, even though values also matter."}]},
  ]
});

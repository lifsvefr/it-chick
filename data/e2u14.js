/* Social Science Primers · Economics primer · Unit 10 (e2u14) · Markets: supply, demand and prices (written Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u14", track:"e2", n:10, title:"Markets: supply, demand and prices", icon:"🛒",
  blurb:"Twelve lessons on how markets work, and where they fail. Build demand and supply from simple tables, see how prices signal and ration, and follow shocks step by step: a frost, a tax and a fashion. Measure how strongly people respond, then weigh the evidence on rent control and minimum wages. Meet firms and their costs, the four market structures and competition law, and labor markets. Finish with externalities, public goods and the commons, hidden information and the debate about nudges.",
  goals:[
    "Draw and read demand and supply curves, tell a shift of a curve from a movement along it, and find the equilibrium price and quantity",
    "Explain how prices signal, motivate and ration, and predict the effect of a shock with the four-step method",
    "Calculate a price elasticity with percentages, and use it to say what happens to revenue and who pays a tax",
    "Describe the evidence on each side of the rent control and minimum wage debates, with its source and date",
    "Calculate a firm’s revenue, costs and profit",
    "Compare the four market structures, and describe the main ideas of competition law in several regions",
    "Explain why wages differ between jobs and people",
    "Explain how pollution, shared resources and hidden information can make markets fail. Describe the fixes that are used and debated",
    "Say what behavioral economics adds and what a nudge is. Describe the evidence on each side of the debate about nudges"
  ],
  read:[
    {book:"osecon", where:"Chapter 3 “Demand and Supply”, Chapter 4 “Labor and Financial Markets”, Chapter 5 “Elasticity” and Section 6.3 “Behavioral Economics: An Alternative Framework for Consumer Choice”", note:"The textbook’s first look at markets. Read each part after the matching lesson. Its examples are mostly from the United States."},
    {book:"osecon", where:"Chapters 7–11: “Production, Costs, and Industry Structure”, “Perfect Competition”, “Monopoly”, “Monopolistic Competition and Oligopoly” and “Monopoly and Antitrust Policy”", note:"Firms, costs and market structures in more depth, with graphs. Use it after Lessons 7 and 8."},
    {book:"osecon", where:"Chapter 12 “Environmental Protection and Negative Externalities”, Chapter 13 “Positive Externalities and Public Goods”, Chapter 14 “Labor Markets and Income” and Chapter 16 “Information, Risk, and Insurance”", note:"Market failures and labor markets, for Lessons 9 to 12."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Demand ===================== */
  {id:"e2u14-l1", title:"Demand: what buyers want at each price", minutes:75,
   hook:{q:"The price of bus tickets in a city rises, and people buy fewer tickets. Which sentence would an economist use?", options:["“Demand for bus tickets fell.”","“The quantity demanded of bus tickets fell.”","“Supply of bus tickets fell.”","“Demand for bus tickets rose, because tickets are worth more now.”"], answer:1, reveal:"**“The quantity demanded fell.”** When a good’s own price changes, buyers move along the same demand curve. Economists keep the word “demand” for the whole relationship between price and quantity. “Demand fell” means something else changed, such as incomes or tastes. It sounds like a small point of vocabulary, but it prevents many mistakes in reading the news. This lesson builds the idea from a simple table."},
   goals:[
     "Explain what a market is and what economists mean by demand",
     "Read a demand schedule and a demand curve, and state the law of demand",
     "Add individual demands to get market demand",
     "Tell a movement along the demand curve from a shift of the curve, and name the five main things that shift it"
   ],
   learn:[
    {h:"Markets: where buyers and sellers meet", body:[
      {lead:"A fish market at dawn, an online shop, a job advert and the world oil trade have one thing in common. Buyers and sellers agree on a price and swap money for something."},
      "Economists call any such arrangement a [[market-economics|market]]. A market doesn’t need a building. It needs buyers, sellers and a way for them to agree on a price. Some markets are tiny, like one street’s vegetable sellers. Some cover the whole world, like the market for wheat or for smartphones.",
      "In Unit 9 you met [[scarcity]]: people want more than there is. Markets are one way a society decides who gets the scarce things, how much of them is made, and at what price. Governments, families and traditions are other ways. Most countries mix them.",
      "This unit builds the basic model of a market in small steps. If you studied International Studies, Unit 14, you met the same model in one fast lesson. Here we go slower and deeper, with more practice and more of the debates.",
      "The model has two halves. **Demand** describes buyers. **Supply** describes sellers. This lesson is about buyers. Lesson 2 is about sellers, and Lesson 3 puts them together."
    ]},
    {h:"The law of demand", body:[
      "[[demand-economics|Demand]] is the amount of a good that buyers are willing **and able** to buy at each possible price, in a given time. Wanting a car is not demand. Wanting it and being able to pay for it is.",
      "Here is an invented example. At a weekend market in a Ghanaian town, many stalls sell mangoes. The table shows how many kilograms buyers would want each day at different prices, in cedis (Ghana’s currency).",
      {table:[["Price per kg","Kilograms buyers want each day"],["5 cedis","100"],["10 cedis","80"],["15 cedis","60"],["20 cedis","40"],["25 cedis","20"]]},
      "A table like this is a **demand schedule**. The amount buyers want at one price is the [[quantity-demanded|quantity demanded]]. At 15 cedis, the quantity demanded is 60 kg a day.",
      "Notice the pattern: the higher the price, the less buyers want. This is the [[law-of-demand|law of demand]]. Other things being equal, a higher price lowers the quantity demanded, and a lower price raises it. “Other things being equal” has a Latin name, [[ceteris-paribus|*ceteris paribus*]]. It means we change only the price and keep incomes, tastes and everything else fixed.",
      "Why does the law hold? There are three everyday reasons.",
      {list:[
        "**Substitutes.** When mangoes cost more, some buyers switch to oranges or bananas.",
        "**Budgets.** A higher price means the same money buys less. Some buyers simply can’t afford as many.",
        "**Extra units are worth less.** The first mango of the day is a treat. The fifth is worth less to you. At a high price, only the first few are worth buying. Unit 9 called this kind of reasoning [[marginal-thinking|thinking at the margin]]."
      ]},
      "If we draw the table as a graph, we get a [[demand-curve|demand curve]]. Economists put price on the vertical axis (up) and quantity on the horizontal axis (across). This is a tradition. It can feel backward at first, because the price is the cause.",
      {fig:'<svg viewBox="0 0 340 310"><defs><marker id="e2u14-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M50 26 V256 H326" fill="none" stroke-width="2"/><text x="54" y="18">Price (cedis per kg)</text><text x="326" y="300" text-anchor="end">Kilograms a day</text><path class="d-rose" d="M286.2 228.5 L83.8 63.5" fill="none" stroke-width="3"/><circle class="d-inkf" cx="275.0" cy="219.3" r="4.5"/><text class="s" x="44" y="223.3" text-anchor="end">5</text><circle class="d-inkf" cx="230.0" cy="182.7" r="4.5"/><text class="s" x="44" y="186.7" text-anchor="end">10</text><circle class="d-inkf" cx="185.0" cy="146.0" r="4.5"/><text class="s" x="44" y="150.0" text-anchor="end">15</text><circle class="d-inkf" cx="140.0" cy="109.3" r="4.5"/><text class="s" x="44" y="113.3" text-anchor="end">20</text><circle class="d-inkf" cx="95.0" cy="72.7" r="4.5"/><text class="s" x="44" y="76.7" text-anchor="end">25</text><text x="292.2" y="232.5">D</text><path class="d-ink" d="M189.5 153.3 L149.0 113.0" fill="none" stroke-width="2" marker-end="url(#e2u14-l1-a)"/><text class="s" x="200" y="80">Price rises:</text><text class="s" x="200" y="96">move up the curve</text><text class="s" x="95.0" y="274" text-anchor="middle">20</text><text class="s" x="185.0" y="274" text-anchor="middle">60</text><text class="s" x="275.0" y="274" text-anchor="middle">100</text></svg>', alt:"A graph with price in cedis per kilogram going up and kilograms a day going across. Five dots from the mango table make a line that slopes down from the upper left (25 cedis, 20 kg) to the lower right (5 cedis, 100 kg), labeled D. An arrow points up along the line, labeled price rises: move up the curve.", cap:"The mango demand curve. Each dot is one row of the table."},
      "Read the curve in words: at 20 cedis, buyers want 40 kg a day. If the price falls to 10 cedis, they want 80 kg. The curve slopes **down** to the right. That downward slope is the law of demand in a picture.",
      {key:"Demand is the whole list of prices and quantities. The law of demand says that, other things equal, a higher price means a smaller quantity demanded."}
    ]},
    {h:"Movements along the curve, and market demand", body:[
      "When the price of mangoes changes, nothing about buyers has changed. They are the same people, with the same incomes and tastes. They simply respond to a new price. On the graph, we **move along** the same curve to a new point.",
      "Economists describe this as a change in the **quantity demanded**, not a change in demand. The difference matters, as the hook question showed. We keep the word “demand” for the whole curve.",
      "Where does a market’s demand curve come from? It is the sum of what every buyer wants at each price. Economists call it **market demand**.",
      {ex:"Three families buy rice at a small shop each week. At each price, add their quantities.\n\nPrice per kg   Ana   Bilal   Chen   Market\n2 euros        6     4       5      15\n3 euros        4     3       4      11\n4 euros        2     2       3       7\n\nAt 3 euros: 4 + 3 + 4 = 11 kg a week.\nEach family buys less when the price rises,\nso the market buys less too.", label:"Worked example: adding up market demand (invented)", mono:true},
      "Notice that the families respond differently. Ana cuts back a lot when the price rises. Chen hardly changes. Later, in Lesson 5, you will measure how strongly buyers respond. For now, remember that market demand adds them all together.",
      {h:"Your turn 1"},
      "At 2 euros, a fourth family, Diego’s, joins the shop and buys 5 kg a week. At 3 euros they buy 3 kg, and at 4 euros, 1 kg. In your notes, work out the new market quantity at each price. The answer is at the start of the next part."
    ]},
    {h:"What shifts the whole demand curve", body:[
      "**Answer to Your turn 1.** At 2 euros: 15 + 5 = **20 kg**. At 3 euros: 11 + 3 = **14 kg**. At 4 euros: 7 + 1 = **8 kg**. At every price, the market now wants more. The whole curve has moved to the right. That is a shift, the subject of this part.",
      "Many things besides the price change how much buyers want. When one of them changes, buyers want a different amount **at every price**. The whole curve moves. Economists call this a [[demand-shift|shift in demand]]. A move to the right is an **increase in demand**; a move to the left is a **decrease in demand**.",
      "Five main things shift demand:",
      {table:[["What changes","Example","Which way demand shifts"],["Income","People’s pay rises","Right for most goods; left for some cheap goods"],["Prices of related goods","Tea gets more expensive, so some people drink more coffee","Depends: substitute or complement"],["Tastes and fashion","A health study praises a food","Right if the good becomes popular"],["Number of buyers","A town’s population grows","Right"],["Expectations","People expect prices to rise next month","Right now (they buy early)"]]},
      "Two of these need a closer look.",
      "**Income.** For most goods, people buy more when their income rises. These are [[normal-good|normal goods]]: restaurant meals, travel, new clothes. For some goods, people buy **less** when they are richer, because they switch to something they like better. These are [[inferior-good|inferior goods]]. Examples depend on the place: in one country it might be the cheapest rice; in another, long bus trips instead of flights. “Inferior” is a technical word here, not a judgment about quality.",
      "**Related goods.** Two goods are [[substitute-good|substitutes]] if one can replace the other: tea and coffee, buses and shared taxis. If the price of a substitute rises, demand for the other good rises. Two goods are [[complementary-good|complements]] if people use them together: printers and ink, cars and fuel. If the price of a complement rises, demand for the other good falls.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u14-l1-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M50 26 V250 H326" fill="none" stroke-width="2"/><text x="54" y="18">Price</text><text x="326" y="272" text-anchor="end">Quantity</text><path class="d-rose" d="M70 60 L230 230" fill="none" stroke-width="3"/><path class="d-rose" d="M140 60 L300 230" fill="none" stroke-width="3" stroke-dasharray="7 4"/><text x="232" y="226">D1</text><text x="302" y="226">D2</text><path class="d-ink" d="M120 112 L180 112" fill="none" stroke-width="2" marker-end="url(#e2u14-l1-b)"/><path class="d-ink" d="M160 166 L220 166" fill="none" stroke-width="2" marker-end="url(#e2u14-l1-b)"/><text class="s" x="186" y="74">More wanted at</text><text class="s" x="186" y="90">every price</text><text class="s" x="60" y="284">A rise in demand: the whole curve moves right</text></svg>', alt:"A graph with price going up and quantity going across. A solid demand line D1 slopes down. A dashed line D2, the same shape, is further to the right. Two arrows point from D1 to D2, with the note more wanted at every price. The caption under the axis says a rise in demand moves the whole curve right.", cap:"An increase in demand: at every price, buyers want more."},
      {ex:"Four headlines, each about one market:\n\n1. “Mango prices rise after a poor harvest. Shoppers buy fewer.” A movement along the demand curve. The price changed; buyers responded. (The harvest affects sellers, which Lesson 2 covers.)\n2. “Wages rise across the region; restaurants report busy evenings.” Demand for restaurant meals shifts right (income, normal good).\n3. “Electric scooter prices fall; helmet shops see more customers.” Demand for helmets shifts right (a complement got cheaper).\n4. “Coffee gets more expensive; tea sales climb.” Demand for tea shifts right (a substitute got more expensive).", label:"Worked example: shift or movement?"},
      {key:"A change in the good’s own price moves you along the demand curve. A change in anything else that affects buyers shifts the whole curve."}
    ]},
    {h:"Where the simple model needs care", body:[
      "The law of demand holds for almost all goods in almost all studies. But three cautions help you use it well.",
      "**Other things don’t stay equal in real life.** Suppose a newspaper reports that the price of mobile phones rose and people bought more. Does that break the law of demand? Usually not. Incomes or tastes probably changed at the same time, shifting demand to the right. The law describes what happens when **only** the price changes.",
      "**Status goods.** Some luxury goods may be wanted partly because they are expensive. The sociologist and economist Thorstein Veblen wrote about such “[[conspicuous-consumption|conspicuous consumption]]” in 1899. Even here, the evidence for whole markets usually still shows the normal downward slope. The idea helps explain some buyers, not most markets.",
      "**Expectations.** If people expect a price to keep rising, they may buy more now, before it rises further. That is a shift caused by expectations, not a broken law. It helps explain sudden rushes on fuel or rice when rumors spread.",
      "Finally, remember that demand needs the ability to pay. A hungry family with no money has a need but no demand in this technical sense. That is one reason why markets alone may not meet basic needs, a theme of Unit 12 and of the Sociology units."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["“The price went up, so demand went down.”","The quantity demanded went down: a movement along the curve. Demand itself changes only when something other than the price changes."],["Demand means what people want.","Demand means what people want **and can pay for** at each price."],["“Inferior goods” are low-quality goods.","It is a technical word: people buy less of them when their income rises."],["If prices and sales both rose, the law of demand is wrong.","Usually demand shifted at the same time, for example because incomes rose."],["The demand curve shows what people will buy.","It shows what they **would** buy at each possible price. Only one price happens at a time."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["market-economics","demand-economics","quantity-demanded","law-of-demand","demand-curve","demand-shift","normal-good","inferior-good","substitute-good","complementary-good","ceteris-paribus"]}
    ]}
   ],
   try:[
    {id:"e2u14-l1-x1", after:1, type:"mcq", q:"Fatima buys four mangoes a week at 10 cedis a kilogram. When the price rises, she buys three and some oranges. Which reason for the law of demand does her choice show most clearly?", options:[
      {t:"She switches to a substitute", ok:true, why:"Right. Oranges can replace some of the mangoes, so a higher mango price pushes her toward them."},
      {t:"She expects mango prices to rise again", why:"Expectations would make her buy **more** now, not fewer. Nothing in the story mentions expectations."},
      {t:"Her income has gone up", why:"Nothing says her income changed. Only the price of mangoes changed."},
      {t:"Mangoes have become fashionable", why:"Fashion would raise demand at every price. Here she buys fewer because the price rose."}
    ]},
    {id:"e2u14-l1-x2", after:2, type:"number", q:"Three cafés in a town buy milk from local farms. At 1.50 euros a liter, Café A wants 40 liters a day, Café B wants 25 and Café C wants 35. What is the **market** quantity demanded at 1.50 euros, in liters a day?", answer:100, tol:0, unit:"liters a day", why:"Market demand adds every buyer’s quantity at the same price: 40 + 25 + 35 = **100 liters a day**.", wrongs:[
      {v:33.3, tol:0.5, why:"33.3 is the average café’s quantity. Market demand is the **sum** of all buyers, not the average."},
      {v:150, tol:0, why:"It looks as if you multiplied 100 by 1.50. That is the money spent (150 euros), not the quantity."},
      {v:40, tol:0, why:"40 is only Café A. Add all three cafés."}
    ], hint2:"Add the three cafés’ quantities at the same price."},
    {id:"e2u14-l1-x3", after:3, type:"sort", q:"Each event is about the market for **bicycles**. Is it a movement along the demand curve, or a shift of the curve?", buckets:["Movement along the curve","Shift of the curve"], items:[
      {t:"Bicycle shops cut their prices by 10%", b:0, why:"The bicycle’s own price changed, so buyers move along the same curve."},
      {t:"Bus fares in the city double", b:1, why:"Buses are a substitute. When they get more expensive, people want more bicycles at every price."},
      {t:"A new law requires a costly helmet for every rider", b:1, why:"Helmets are a complement. A costly extra makes cycling less attractive at every bicycle price."},
      {t:"A bicycle maker raises its prices after its costs rise", b:0, why:"For buyers, this is a change in the bicycle’s own price: a movement along the demand curve."},
      {t:"Cycling becomes fashionable after a popular TV series", b:1, why:"A change in tastes shifts demand to the right."},
      {t:"Many families in the city earn more than last year", b:1, why:"Higher incomes raise demand for normal goods such as bicycles."}
    ]},
    {id:"e2u14-l1-x4", after:3, type:"match", q:"Match each event to what it does to demand for **tea**.", pairs:[
      ["Coffee becomes much dearer","Demand for tea rises: coffee is a substitute","Some coffee drinkers switch to tea."],
      ["Sugar becomes much dearer, and many people take sugar in their tea","Demand for tea falls: sugar is a complement","Goods used together move together."],
      ["Incomes fall in a country where tea is a normal good","Demand for tea falls: less income","Normal goods are bought less when income falls."],
      ["A study says tea is good for the heart","Demand for tea rises: tastes change","New information changes what people want at every price."]
    ]},
    {id:"e2u14-l1-x5", after:4, type:"spot", q:"A student wrote this summary of the lesson. Tap each sentence that is **wrong**.", ask:"wrong", parts:[
      {t:"Demand is what buyers are willing and able to buy at each price.", flag:false, why:"Correct: both willing and able."},
      " ",
      {t:"When the price of a good rises, demand for it falls.", flag:true, why:"Wrong: the **quantity demanded** falls. The demand curve itself stays where it is."},
      " ",
      {t:"If people earn more and buy less of a good, it is an inferior good.", flag:false, why:"Correct: that is the technical meaning of an inferior good."},
      " ",
      {t:"If printers get cheaper, demand for printer ink falls.", flag:true, why:"Wrong. Printers and ink are complements. Cheaper printers mean more printers in use, so demand for ink **rises**."},
      " ",
      {t:"A demand curve shows quantities buyers would want at each possible price.", flag:false, why:"Correct: it is a list of possibilities, not one event."}
    ]},
    {id:"e2u14-l1-x6", after:5, type:"explain", q:"A news report says: “Smartphone prices rose last year, yet more smartphones were sold. So the law of demand doesn’t work for phones.” Explain to a friend why this conclusion doesn’t follow.", size:"3–4 sentences", prompt:"The law of demand says…", model:"The law of demand says that a higher price lowers the quantity demanded **if everything else stays the same**. Last year other things probably changed too. Incomes may have risen, phones may have become more useful, or more people may have wanted one. Those changes shift the whole demand curve to the right. So prices and sales can both rise without breaking the law: demand increased while the price rose.", points:["States that the law holds other things equal (ceteris paribus)","Names at least one other factor that could have changed","Explains that this factor shifts the demand curve","Concludes that both rising together doesn’t disprove the law"]}
   ],
   apply:{
    intro:"Look at demand in your own life. These tasks need no shopping and no spending. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Notice a price change and your response", how:[
       "Think of something you buy often whose price has changed in the last year: a food, a fare, a phone plan, a snack.",
       "Write the old and new price if you remember them, and how much you bought before and after.",
       "Decide whether your change was a movement along your demand curve or a shift. A movement comes from the price. A shift comes from something else, such as income or a new habit."
     ], write:"The good… Old price and new price… How much I bought before and after… Movement or shift, and why…"},
     {t:"Map substitutes and complements", how:[
       "Choose three things you use: for example, a way of getting to work or school, a drink and a device.",
       "For each, list two substitutes and two complements.",
       "For one of them, write what would happen to your demand if a complement doubled in price."
     ], write:"Good 1: substitutes… complements… Good 2:… Good 3:… If a complement doubled in price…"},
     {t:"Spot a shift in the news", how:[
       "Find one news story or advert about a product that is becoming more or less popular.",
       "Name which of the five shifters is at work: income, related goods, tastes, number of buyers or expectations.",
       "Write one sentence in the economist’s words: “Demand for … shifted to the … because …”."
     ], write:"The story and its source… Which shifter… My sentence…"}
    ],
    proof:"Notes with one price change you lived through, labeled as a movement or a shift. You also have substitutes and complements for three goods, and one news example rewritten in the language of demand shifts."
   },
   read:[
    {book:"osecon", where:"Chapter 3, Section 3.1 “Demand, Supply, and Equilibrium in Markets for Goods and Services” and Section 3.2 “Shifts in Demand and Supply for Goods and Services”", note:"Read the demand parts after this lesson. The book uses US examples and calls the shifters “factors affecting demand”."}
   ]
  },
  /* ===================== LESSON 2 · Supply ===================== */
  {id:"e2u14-l2", title:"Supply: what sellers offer at each price", minutes:70,
   hook:{q:"On a rainy Friday night, a ride-hailing app raises its fares in one busy city district. Besides making some riders wait or walk, what else does the higher fare do?", options:["Nothing else: it only adds profit for the app","It draws more drivers onto the road and into that district","It lowers the number of drivers, who dislike rain","It makes the app’s costs fall"], answer:1, reveal:"**It draws more drivers in.** A higher fare makes it worth more drivers’ time to start a shift, or to drive across town to the busy district. That is the law of supply: at a higher price, sellers offer more. The higher fare also makes some riders give up, which is demand at work. This lesson looks at the sellers’ side of every market."},
   goals:[
     "Explain why sellers usually offer more at higher prices",
     "Read a supply schedule and a supply curve, and add up market supply",
     "Tell a movement along the supply curve from a shift, and name the main things that shift supply",
     "Explain why supply responds more in the long run than in the short run"
   ],
   learn:[
    {h:"Why sellers offer more at higher prices", body:[
      {lead:"Buyers want less when the price rises. Sellers usually do the opposite: a higher price makes them want to sell more."},
      "[[supply-economics|Supply]] is the amount of a good that sellers are willing and able to offer at each possible price, in a given time. Sellers can be farmers, factories, shops, landlords or people offering their own work.",
      "The [[law-of-supply|law of supply]] says that, other things being equal, a higher price raises the amount sellers offer. Three everyday reasons explain it.",
      {list:[
        "**Making more usually costs more per extra unit.** A farmer’s best land is used first. To grow more, she must use poorer land, pay for overtime or buy more fertilizer. Only a higher price makes those extra costs worth paying.",
        "**New sellers join.** At a higher price, people who couldn’t cover their costs before can now make money. More sellers enter the market.",
        "**Sellers switch.** A farmer can grow tomatoes or peppers. If tomato prices rise, she plants more tomatoes and fewer peppers."
      ]},
      "The first reason is about the cost of **one more unit**, which economists call [[marginal-cost|marginal cost]]. You will calculate it in Lesson 7. For now, the idea is enough: extra output gets harder, so sellers need a better price to offer it."
    ]},
    {h:"The supply schedule and the supply curve", body:[
      "Here is an invented example. Farmers near a city in Mexico sell tomatoes at a wholesale market. The table shows how many kilograms they would offer each day at different prices, in pesos.",
      {table:[["Price per kg","Kilograms offered each day"],["10 pesos","20"],["20 pesos","40"],["30 pesos","60"],["40 pesos","80"],["50 pesos","100"]]},
      "This is a **supply schedule**. The amount offered at one price is the [[quantity-supplied|quantity supplied]]. At 30 pesos, the quantity supplied is 60 kg a day.",
      "Drawn as a graph, it becomes a [[supply-curve|supply curve]]. As before, price goes up the side and quantity goes across. The supply curve slopes **up** to the right.",
      {fig:'<svg viewBox="0 0 340 310"><defs><marker id="e2u14-l2-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M50 26 V256 H326" fill="none" stroke-width="2"/><text x="54" y="18">Price (pesos per kg)</text><text x="326" y="300" text-anchor="end">Kilograms a day</text><path class="d-sage" d="M72.5 237.7 L297.5 54.3" fill="none" stroke-width="3"/><circle class="d-inkf" cx="95.0" cy="219.3" r="4.5"/><text class="s" x="44" y="223.3" text-anchor="end">10</text><circle class="d-inkf" cx="140.0" cy="182.7" r="4.5"/><text class="s" x="44" y="186.7" text-anchor="end">20</text><circle class="d-inkf" cx="185.0" cy="146.0" r="4.5"/><text class="s" x="44" y="150.0" text-anchor="end">30</text><circle class="d-inkf" cx="230.0" cy="109.3" r="4.5"/><text class="s" x="44" y="113.3" text-anchor="end">40</text><circle class="d-inkf" cx="275.0" cy="72.7" r="4.5"/><text class="s" x="44" y="76.7" text-anchor="end">50</text><text x="283.5" y="58.3" text-anchor="end">S</text><path class="d-ink" d="M167.0 168.0 L212.0 131.3" fill="none" stroke-width="2" marker-end="url(#e2u14-l2-a)"/><text class="s" x="210" y="196">Price rises:</text><text class="s" x="210" y="212">more offered</text><text class="s" x="95.0" y="274" text-anchor="middle">20</text><text class="s" x="185.0" y="274" text-anchor="middle">60</text><text class="s" x="275.0" y="274" text-anchor="middle">100</text></svg>', alt:"A graph with price in pesos per kilogram going up and kilograms a day going across. Five dots from the tomato table form a line rising from the lower left (10 pesos, 20 kg) to the upper right (50 pesos, 100 kg), labeled S. An arrow points up along the line, with the note price rises: more offered.", cap:"The tomato supply curve. Each dot is one row of the table."},
      "Read it in words: at 20 pesos, farmers offer 40 kg a day. At 40 pesos, they offer 80 kg. When the price of tomatoes changes, we **move along** the curve. Economists call that a change in the quantity supplied.",
      "Market supply is the sum of what every seller offers at each price, just as market demand adds up every buyer.",
      {ex:"Three farms sell eggs in a town (prices in Indian rupees per tray).\n\nPrice     Farm A   Farm B   Farm C   Market\n150       10       0        6        16\n200       14       5        9        28\n250       18       9        12       39\n\nAt 200 rupees: 14 + 5 + 9 = 28 trays a day.\nFarm B offers nothing at 150 rupees: its costs\nare too high. At 200 it enters the market.\nThat is the “new sellers join” reason at work.", label:"Worked example: adding up market supply (invented)", mono:true},
      {h:"Your turn 1"},
      "In the egg example, a fourth farm, Farm D, would offer 0 trays at 150 rupees, 0 at 200 and 6 at 250. In your notes, write the new market quantity at each price. Then say why Farm D offers nothing at the lower prices. The answer is at the start of the next part."
    ]},
    {h:"What shifts the whole supply curve", body:[
      "**Answer to Your turn 1.** At 150 rupees: **16** trays (no change). At 200: **28** (no change). At 250: 39 + 6 = **45** trays. Farm D probably has higher costs than the others, so only a price of 250 covers them. A higher price brings in sellers with higher costs.",
      "Many things besides the price change how much sellers offer. When one of them changes, sellers offer a different amount **at every price**. The whole curve moves. This is a [[supply-shift|shift in supply]]. Right means more is offered at every price (an increase in supply). Left means less (a decrease).",
      {table:[["What changes","Example","Which way supply shifts"],["Cost of inputs","Fertilizer or fuel gets more expensive","Left"],["Technology","A better seed gives more tomatoes per plant","Right"],["Weather and nature","A frost, a drought, a plant disease","Usually left"],["Number of sellers","New farms open; a factory closes","Right; left"],["Taxes and subsidies","A tax per kilogram; a subsidy per kilogram","Left; right"],["Expectations","Sellers expect higher prices next month","Left now (they hold back stock)"],["Prices of other goods sellers could make","Pepper prices jump","Left for tomatoes (farmers switch)"]]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u14-l2-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M50 26 V250 H326" fill="none" stroke-width="2"/><text x="54" y="18">Price</text><text x="326" y="272" text-anchor="end">Quantity</text><path class="d-sage" d="M110 230 L290 60" fill="none" stroke-width="3"/><path class="d-sage" d="M60 230 L220 60" fill="none" stroke-width="3" stroke-dasharray="7 4"/><text x="292" y="76">S1</text><text x="196" y="56">S2</text><path class="d-ink" d="M240 120 L180 120" fill="none" stroke-width="2" marker-end="url(#e2u14-l2-b)"/><path class="d-ink" d="M180 180 L120 180" fill="none" stroke-width="2" marker-end="url(#e2u14-l2-b)"/><text class="s" x="60" y="284">Higher costs: supply moves left (S1 to S2)</text></svg>', alt:"A graph with price going up and quantity going across. A solid supply line S1 slopes up. A dashed line S2, the same shape, is further to the left. Two arrows point left from S1 to S2. The caption says higher costs move supply left, from S1 to S2.", cap:"A decrease in supply: at every price, sellers offer less."},
      "A left shift can also be read **upward**. At each quantity, sellers now need a higher price to cover their costs. Both readings describe the same move. Lesson 4 uses the upward reading for taxes.",
      {ex:"Four headlines, each about one market:\n\n1. “Diesel prices jump; fishing boats stay in port.” Supply of fish shifts left: a key input cost rose.\n2. “New solar panel factories cut production costs.” Supply of solar panels shifts right: better technology.\n3. “Tomato prices rise, so growers pick every last fruit.” A movement along the tomato supply curve: the price changed.\n4. “Government pays farmers a subsidy for each tonne of wheat.” Supply of wheat shifts right: a subsidy lowers costs.", label:"Worked example: shift or movement?"},
      {key:"A change in the good’s own price moves you along the supply curve. A change in costs, technology, weather, the number of sellers, taxes, expectations or other goods’ prices shifts the whole curve."}
    ]},
    {h:"Time changes how much supply can respond", body:[
      "How fast can sellers respond to a higher price? It depends on time.",
      "**Today**, a fish seller can only sell the fish already caught. The amount on offer hardly changes, whatever the price.",
      "**In a few weeks**, boats can go out more often and crews can work extra days. Supply responds more.",
      "**In a few years**, new boats can be built and new people can train as fishers. Supply can respond a lot.",
      "Some goods take a long time. A newly planted cocoa or coffee tree needs several years before it gives a harvest. New apartments can take years to plan and build. Nurses and doctors take years to train. In these markets, supply responds slowly. When demand rises suddenly, the price can jump before supply catches up.",
      "Lesson 5 puts a number on how strongly supply responds: the [[price-elasticity-of-supply|price elasticity of supply]]. Lesson 6 shows why slow supply matters in the debate about rent control.",
      {tip:"When you read a news story about a price, ask: how long would it take sellers to make more? The answer often explains why a price stayed high."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["“Prices rose, so supply rose.”","A higher price raises the **quantity supplied** (a movement along the curve). Supply itself shifts only when costs, technology or another shifter changes."],["Sellers set any price they like.","In most markets, sellers who charge more than others lose customers. Lesson 8 looks at sellers with real power over prices."],["A frost makes the supply curve steeper.","A frost shifts the curve to the left: less is offered at every price."],["More supply always arrives quickly.","Many goods need months or years: trees, buildings, trained workers."],["A tax on sellers doesn’t affect supply.","A tax per unit raises sellers’ costs, so supply shifts left (or up by the tax)."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["supply-economics","quantity-supplied","law-of-supply","supply-curve","supply-shift","marginal-cost","price-elasticity-of-supply"]}
    ]}
   ],
   try:[
    {id:"e2u14-l2-x1", after:0, type:"mcq", q:"A bakery can make 300 loaves a day with its normal staff. To make 400, it must pay overtime and run an old, slow oven. Which reason for the law of supply does this show?", options:[
      {t:"Extra output costs more per unit, so it needs a higher price", ok:true, why:"Right. Overtime and the slow oven raise the cost of each extra loaf. The bakery offers the extra loaves only if the price covers that cost."},
      {t:"New sellers enter the market", why:"This is one existing bakery deciding how much to make, not a new seller."},
      {t:"Sellers switch to another product", why:"Nothing in the story mentions another product."},
      {t:"Buyers want less bread at higher prices, so the bakery must charge more", why:"That is the law of demand, about buyers. This question is about the seller’s costs."}
    ]},
    {id:"e2u14-l2-x2", after:1, type:"number", q:"Three workshops make school chairs. At 2,000 naira a chair, they offer 30, 45 and 0 chairs a week. At 2,500 naira, they offer 40, 55 and 20. By how many chairs a week does the **market** quantity supplied rise when the price goes from 2,000 to 2,500 naira?", answer:40, tol:0, unit:"chairs a week", why:"Market supply at 2,000: 30 + 45 + 0 = 75. At 2,500: 40 + 55 + 20 = 115. The rise is 115 − 75 = **40 chairs a week**. Half of it comes from the third workshop, which starts selling only at the higher price.", wrongs:[
      {v:115, tol:0, why:"115 is the market quantity at 2,500 naira. The question asks for the **rise**: subtract the 75 at 2,000."},
      {v:20, tol:0, why:"20 is only the third workshop’s change. Add the changes of all three: 10 + 10 + 20."},
      {v:75, tol:0, why:"75 is the market quantity at 2,000 naira. Work out the quantity at 2,500 and subtract."}
    ], hint2:"Add the three workshops at each price, then subtract."},
    {id:"e2u14-l2-x3", after:2, type:"sort", q:"Each event is about the market for **rice**. Does supply shift **right**, shift **left**, or is it a movement along the curve?", buckets:["Supply shifts right","Supply shifts left","Movement along the curve"], items:[
      {t:"A new rice variety gives 20% more grain per hectare", b:0, why:"Better technology: more rice at every price."},
      {t:"Floods destroy part of the harvest", b:1, why:"Weather cuts the amount sellers can offer at every price."},
      {t:"The price of fertilizer doubles", b:1, why:"A key input costs more, so sellers offer less at every price."},
      {t:"The price of rice rises, so farmers sell more from their stores", b:2, why:"Rice’s own price changed: farmers move along the supply curve."},
      {t:"The government pays rice farmers a subsidy per tonne", b:0, why:"A subsidy lowers sellers’ costs, so they offer more at every price."},
      {t:"Many rice farmers switch to growing vegetables, which now pay better", b:1, why:"The price of another good they could grow rose, so they offer less rice at every price."}
    ]},
    {id:"e2u14-l2-x4", after:2, type:"match", q:"Match each event to the shifter of supply it shows.", pairs:[
      ["A new machine sews shirts twice as fast","Technology","A better method lowers the cost of each unit."],
      ["Wages for factory workers rise by law","Cost of inputs","Labor is an input; more expensive labor raises costs."],
      ["Ten new bakeries open in a town","Number of sellers","More sellers offer more at every price."],
      ["Shop owners hold back stock because they expect prices to rise","Expectations","Sellers offer less now, hoping to sell later at a better price."]
    ]},
    {id:"e2u14-l2-x5", after:3, type:"order", q:"A city suddenly needs many more nurses. Put these responses in the order they can happen, from fastest to slowest.", items:[
      {t:"Nurses already working take extra shifts", why:"This can happen within days: the people are already there."},
      {t:"Hospitals hire trained nurses from other regions", why:"Advertising, hiring and moving takes weeks or months."},
      {t:"Students already in nursing school finish their degrees", why:"Students who are part-way through still need a year or more to qualify."},
      {t:"New nursing schools open, and their first students graduate", why:"Building a school and training a whole class from the start takes many years: the slowest response."}
    ]},
    {id:"e2u14-l2-x6", after:4, type:"explain", q:"Lin says: “When the price of coffee rose, coffee supply rose too. So higher prices cause supply to increase.” Explain the mistake in economists’ words, and say what **would** shift coffee supply.", size:"3–4 sentences", prompt:"When the price of coffee rises…", model:"When the price of coffee rises, farmers offer more because of the law of supply. But that is a movement along the same supply curve: the **quantity supplied** rises. Supply itself doesn’t change. The whole supply curve shifts only when something other than the price changes. Examples are a frost, cheaper fertilizer, a new variety of coffee plant or more farms growing coffee.", points:["Says the price rise causes a movement along the curve","Uses the term quantity supplied","Says supply shifts only when something other than the price changes","Gives at least one correct shifter of coffee supply"]}
   ],
   apply:{
    intro:"Look at the sellers’ side of markets around you. These tasks need no spending. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Trace one shift in supply", how:[
       "Choose a product whose price changed recently because of something that happened to sellers. Examples: weather, fuel costs, a new factory, a strike or a disease.",
       "Write what happened, and whether supply shifted left or right.",
       "Note where you read about it (source and date)."
     ], write:"Product… What happened to sellers… Left or right shift… Source and date…"},
     {t:"Map one product’s inputs", how:[
       "Pick a product you can see now, such as bread, a T-shirt or a phone charger. Read its label or package.",
       "List at least five inputs that sellers need to make and deliver it: materials, energy, labor, transport, machines.",
       "Circle the one whose price change would shift supply the most, and say why."
     ], write:"Product… Inputs… The input that matters most, and why…"},
     {t:"How fast can supply respond?", how:[
       "Choose two very different things: for example, street food and apartments, or T-shirts and doctors.",
       "For each, write what sellers could do in a day, in a year and in ten years if the price doubled.",
       "Say which one has the slower supply response, and what that means for its price."
     ], write:"Good 1: a day… a year… ten years… Good 2:… Which is slower, and what it means…"}
    ],
    proof:"Notes with one real shift in supply, with its source and date. You also have the inputs of one product, and a comparison of how fast supply can respond for two goods."
   },
   read:[
    {book:"osecon", where:"Chapter 3, Section 3.1 “Demand, Supply, and Equilibrium in Markets for Goods and Services” and Section 3.2 “Shifts in Demand and Supply for Goods and Services”", note:"Read the supply parts after this lesson. The book calls the shifters “factors affecting supply”."}
   ]
  },
  /* ===================== LESSON 3 · Equilibrium and price signals ===================== */
  {id:"e2u14-l3", title:"Equilibrium: how prices signal and ration", minutes:75,
   hook:{q:"In 1945 the economist Friedrich Hayek imagined that tin suddenly becomes scarcer somewhere in the world. Millions of people who use tin don’t know why. What, in his argument, tells them to use less?", options:["A government announcement","The rising price of tin","Newspaper reports about the mines","Nothing: they keep using the same amount"], answer:1, reveal:"**The rising price.** In “The Use of Knowledge in Society” (1945), Hayek argued that a price passes on information that no single person or planner could collect. Users of tin don’t need to know about a mine accident or a new use for tin. They see a higher price and look for ways to save tin. Economists of many schools accept this idea, while they disagree about how far to rely on it. This lesson shows how a market finds its price, and the jobs that price does."},
   goals:[
     "Find the equilibrium price and quantity from a table or a graph",
     "Explain how shortages and surpluses push a price toward equilibrium",
     "Describe the three jobs of a price: signal, incentive and rationing",
     "Compare rationing by price with other ways of sharing scarce goods, and say what each side of the fairness debate argues"
   ],
   learn:[
    {h:"Putting buyers and sellers together", body:[
      {lead:"Lesson 1 gave us buyers. Lesson 2 gave us sellers. Now they meet."},
      "Here is an invented weekly market for maize flour in a town in Kenya. Prices are in Kenyan shillings for a 2-kg packet.",
      {table:[["Price (shillings)","Buyers want","Sellers offer","Result"],["100","900","500","Shortage of 400"],["120","800","600","Shortage of 200"],["140","700","700","Equilibrium"],["160","600","800","Surplus of 200"],["180","500","900","Surplus of 400"]]},
      "Only one price makes the two columns equal. At 140 shillings, buyers want 700 packets and sellers offer 700. Economists call this the [[market-equilibrium|equilibrium]]. “Equilibrium” means balance: at this price, nothing pushes the price up or down.",
      "The **equilibrium price** is 140 shillings. The **equilibrium quantity** is 700 packets. On a graph, it is the point where the demand curve and the supply curve cross.",
      {key:"The equilibrium is the price where the quantity demanded equals the quantity supplied. On a graph, it is where the two curves cross."}
    ]},
    {h:"How the market finds the equilibrium", body:[
      "Nobody calculates the equilibrium and announces it. The market reaches it through the choices of many buyers and sellers. Here is how.",
      "**If the price is too high**, say 180 shillings, sellers offer 900 packets but buyers want only 500. There is a [[market-surplus|surplus]] of 400 packets. Unsold flour piles up in shops. Sellers cut prices to clear their stock. As the price falls, buyers want more and sellers offer less, until the gap closes.",
      "**If the price is too low**, say 100 shillings, buyers want 900 packets but sellers offer only 500. There is a [[shortage|shortage]] of 400. Shelves empty early and lines form. Some buyers offer more to get flour; sellers notice they can charge more. As the price rises, buyers want less and sellers offer more, until the gap closes.",
      {fig:'<svg viewBox="0 0 340 330"><path class="d-ink" d="M50 26 V270 H326" fill="none" stroke-width="2"/><text x="54" y="18">Price</text><text x="326" y="292" text-anchor="end">Quantity</text><path class="d-rose" d="M70 50 L300 260" fill="none" stroke-width="3"/><path class="d-sage" d="M70 260 L300 50" fill="none" stroke-width="3"/><circle class="d-inkf" cx="185" cy="155" r="5"/><text x="198" y="166">E</text><text x="306" y="264">D</text><text x="306" y="54">S</text><path class="d-ink" d="M50 95 L320 95" fill="none" stroke-width="1.5" stroke-dasharray="6 4"/><path class="d-ink" d="M119 102 V108 H251 V102" fill="none" stroke-width="1.5"/><text class="s" x="185" y="124" text-anchor="middle">Surplus</text><path class="d-ink" d="M50 215 L320 215" fill="none" stroke-width="1.5" stroke-dasharray="6 4"/><path class="d-ink" d="M119 222 V228 H251 V222" fill="none" stroke-width="1.5"/><text class="s" x="185" y="246" text-anchor="middle">Shortage</text><text class="s" x="44" y="99" text-anchor="end">High</text><text class="s" x="44" y="219" text-anchor="end">Low</text><text class="s" x="56" y="300">Above E, sellers cut prices. Below E,</text><text class="s" x="56" y="318">buyers bid prices up. Both lead to E.</text></svg>', alt:"A graph with a downward demand line D and an upward supply line S that cross at point E. A dashed line at a high price crosses both lines, with a bracket between them labeled surplus. A dashed line at a low price crosses both lines, with a bracket labeled shortage. The note says above E sellers cut prices, below E buyers bid prices up, and both lead to E.", cap:"A surplus pushes the price down; a shortage pushes it up. Both move the market toward E."},
      {ex:"At 120 shillings:\nBuyers want 800. Sellers offer 600.\nShortage = 800 − 600 = 200 packets.\n\nAt 160 shillings:\nBuyers want 600. Sellers offer 800.\nSurplus = 800 − 600 = 200 packets.\n\nAlways subtract the smaller amount from the larger.\nIf buyers want more, it is a shortage.\nIf sellers offer more, it is a surplus.", label:"Worked example: measuring a gap", mono:true},
      "Real markets don’t jump to the equilibrium at once. A fish market can find it within a morning. A housing market can take years, because building new homes is slow. But the direction of the push is the same.",
      {h:"Your turn 1"},
      "Use the maize flour table. (a) At 150 shillings, would you expect a shortage or a surplus? (b) A shop sets its price at 110 shillings. In your notes, describe in two or three sentences what you would expect to see in the shop by the end of the week. The answer is at the start of the next part."
    ]},
    {h:"The three jobs of a price", body:[
      "**Answer to Your turn 1.** (a) 150 is above the equilibrium of 140, so expect a **surplus**: sellers offer more than buyers want. (b) 110 is below 140, so expect a **shortage**. Flour sells out early, lines form, and some customers go home without flour. The shop owner may raise the price next week, or customers may go to other shops.",
      "Once you see a price as the meeting point of supply and demand, you can see three jobs it does at the same time.",
      {list:[
        "**A signal.** A rising price tells everyone that something has become scarcer. A falling price tells them it has become more plentiful. This is a [[price-signal|price signal]].",
        "**An incentive.** A higher price rewards sellers who make more and buyers who use less. In Unit 9 you met [[incentive|incentives]]: rewards and costs that change what people do. Prices are the most common incentive in an economy.",
        "**Rationing.** A price decides who gets the good. At the equilibrium price, everyone who is willing and able to pay it gets the good. Others go without or choose a substitute."
      ]},
      "Hayek’s point in 1945 was about the first job. Information about the economy is spread among millions of people. A farmer knows her soil. A shopkeeper knows his customers. An engineer knows a new use for a metal. No planner can collect it all. A price sums up much of it in one number that everyone can see.",
      {ex:"Imagine a disease destroys many banana plants in one region.\n\n1. Fewer bananas reach the markets, so the price rises (a signal).\n2. Farmers elsewhere find it worth sending more bananas to that region, and some plant more (an incentive for sellers).\n3. Some shoppers buy fewer bananas and more papayas (an incentive for buyers).\n4. The bananas that remain go to those willing to pay the higher price (rationing).\n\nNo one needs to know about the disease for all of this to happen. Each person responds to the price.", label:"Worked example: one price, three jobs"},
      {key:"A price signals scarcity, gives people an incentive to respond, and decides who gets the good. It does all three at once."}
    ]},
    {h:"Other ways to share scarce goods", body:[
      "Rationing by price is not the only way. Societies use many others, often for goods they see as special.",
      {table:[["Method","Example","A common criticism"],["First come, first served","Free concert tickets; lines at a clinic","Rewards people with free time; wastes time in lines"],["Lottery","Some countries’ visa lotteries; school places","Ignores need and how much people value the good"],["Need or rules","Organ transplants by medical urgency","Someone must decide who qualifies"],["Coupons or quotas","Wartime food rationing","Can lead to black markets"],["Connections","Who you know","Unfair, and often corrupt"]]},
      "Whether price is the **fair** way to ration is a [[normative-statement|normative]] question: a question about values, as Unit 9 explained. Economists and others disagree.",
      "**Some argue** that price rationing is efficient. It gives goods to those who value them most, as shown by what they will pay. It also brings in more supply. For example, after a storm, high prices for generators may draw sellers from other regions.",
      "**Others argue** that willingness to pay depends on income. A rich person may pay more for a generator they hardly need than a poor family can pay for one they need badly. Many places have laws against “price gouging” after disasters for this reason. Critics of those laws reply that they can cause shortages just when goods are most needed.",
      "Both sides accept the same mechanism. They weigh fairness and efficiency differently. Lesson 6 looks at this debate for housing and wages."
    ]},
    {h:"What equilibrium does and doesn’t mean", body:[
      "Three cautions help you use the idea well.",
      {list:[
        "**Equilibrium is not the same as fair or good.** It only means the quantity demanded equals the quantity supplied. Whether the price is fair is a separate question.",
        "**Equilibrium is not fixed.** When demand or supply shifts, the equilibrium moves. Lesson 4 is about these shocks.",
        "**Equilibrium is a model.** Real markets have costs of searching, poor information, firms with power and rules. Later lessons in this unit add each of these."
      ]},
      "Economists also measure who gains from a market. Buyers gain when they pay less than the most they would have paid: that gain is called [[consumer-surplus|consumer surplus]]. Sellers gain when they receive more than the least they would have accepted: [[producer-surplus|producer surplus]]. At the equilibrium of a competitive market, the two gains together are as large as they can be, if nobody else is affected. International Studies, Unit 14 uses these ideas to study trade."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The equilibrium price is set by an authority.","In most markets it comes from many buyers’ and sellers’ choices."],["A shortage means there is little of the good.","A shortage means buyers want more than sellers offer **at the current price**. A cheap price can cause a shortage of something plentiful."],["Equilibrium means a fair price.","It means demand and supply are equal. Fairness is a separate, normative question."],["Markets always reach equilibrium quickly.","Some do. Others, such as housing, take years."],["High prices after a disaster have no use.","They ration and draw in supply. Whether that outweighs fairness concerns is debated."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["market-equilibrium","shortage","market-surplus","price-signal","incentive","consumer-surplus","producer-surplus"]}
    ]}
   ],
   try:[
    {id:"e2u14-l3-x1", after:0, type:"number", q:"An invented market for bus passes: at 30 dollars, buyers want 500 and sellers offer 300. At 40 dollars, buyers want 450 and sellers offer 450. At 50 dollars, buyers want 400 and sellers offer 600. What is the **equilibrium price**, in dollars?", answer:40, tol:0, unit:"dollars", why:"At 40 dollars, the quantity demanded (450) equals the quantity supplied (450). That is the equilibrium: **40 dollars**.", wrongs:[
      {v:450, tol:0, why:"450 is the equilibrium **quantity**. The question asks for the price."},
      {v:30, tol:0, why:"At 30 dollars, buyers want 500 but sellers offer 300: a shortage of 200, not an equilibrium."},
      {v:50, tol:0, why:"At 50 dollars, sellers offer 600 but buyers want 400: a surplus of 200."}
    ]},
    {id:"e2u14-l3-x2", after:1, type:"number", q:"Use the maize flour table in the lesson. A shop that sets its price at **100 shillings** faces what shortage, in packets a week?", answer:400, tol:0, unit:"packets", why:"At 100 shillings, buyers want 900 and sellers offer 500. Shortage = 900 − 500 = **400 packets**.", wrongs:[
      {v:200, tol:0, why:"200 is the shortage at 120 shillings. At 100 the gap is wider."},
      {v:900, tol:0, why:"900 is what buyers want at 100 shillings. Subtract what sellers offer."},
      {v:500, tol:0, why:"500 is what sellers offer. The shortage is the gap between the two amounts."}
    ]},
    {id:"e2u14-l3-x3", after:1, type:"mcq", q:"A market for second-hand textbooks has many unsold books at the end of each term. What does this suggest, and what usually happens next?", options:[
      {t:"The price is above equilibrium; sellers will lower prices", ok:true, why:"Right. Unsold stock is a surplus: sellers offer more than buyers want at that price. Cutting prices clears it."},
      {t:"The price is below equilibrium; sellers will raise prices", why:"A price below equilibrium causes a shortage, with buyers unable to get books, not unsold books."},
      {t:"The market is in equilibrium", why:"At equilibrium, the amount offered equals the amount wanted, so there would be no pile of unsold books."},
      {t:"Demand will rise to match the surplus", why:"A surplus doesn’t shift demand. The price falls, and buyers move along their curve."}
    ]},
    {id:"e2u14-l3-x4", after:2, type:"match", q:"After a poor olive harvest, olive oil prices rise. Match each response to the job of the price it shows.", pairs:[
      ["Cooks around the world notice olive oil costs more, without reading about the harvest","Signal","The price carries the news of scarcity to people who never heard the cause."],
      ["Producers in other regions send more oil to the market","Incentive for sellers","A higher price rewards offering more."],
      ["Some households switch to sunflower oil","Incentive for buyers","A higher price rewards using less or substituting."],
      ["The oil that remains goes to buyers willing to pay the higher price","Rationing","The price decides who gets the scarce good."]
    ]},
    {id:"e2u14-l3-x5", after:3, type:"sort", q:"Which statements are **positive** (about what is or what would happen) and which are **normative** (about what should be)?", buckets:["Positive","Normative"], items:[
      {t:"If a price is held below equilibrium, a shortage will appear.", b:0, why:"This is a testable prediction about what happens."},
      {t:"Life-saving medicines should not be rationed by price.", b:1, why:"“Should” signals a judgment about values."},
      {t:"After the storm, generator prices rose by half.", b:0, why:"This is a factual claim you can check."},
      {t:"Price gouging laws are unfair to sellers.", b:1, why:"It is a judgment about fairness."},
      {t:"Lotteries give every applicant the same chance.", b:0, why:"This describes how lotteries work."}
    ]},
    {id:"e2u14-l3-x6", after:4, type:"explain", q:"A friend says: “A shortage of apartments just means there aren’t enough apartments. Prices have nothing to do with it.” Using this lesson, explain what economists mean by a shortage and why the price matters.", size:"3–4 sentences", prompt:"To an economist, a shortage means…", model:"To an economist, a shortage means that at the current price, people want more apartments than owners offer. It is a gap between quantity demanded and quantity supplied, not a fixed number of homes. If rents are held below the equilibrium, more people want apartments and fewer are offered, so the gap grows. A higher price would shrink the gap from both sides, although whether that is fair is a separate question.", points:["Defines a shortage as quantity demanded greater than quantity supplied at the current price","Says the size of the gap depends on the price","Explains that a higher price would reduce the quantity demanded and raise the quantity supplied","Separates the economic point from the fairness question"]}
   ],
   apply:{
    intro:"Watch prices do their three jobs. No spending is needed. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Find a shortage or a surplus", how:[
       "Look for a sign of a gap between buyers and sellers. Examples: an item that is always sold out, a long line, a “sale” on unsold stock or empty seats at a show.",
       "Write whether it is a shortage or a surplus, and whether the price seems above or below equilibrium.",
       "Predict what will happen to the price, and check later if you can."
     ], write:"What I saw… Shortage or surplus… Price above or below equilibrium… My prediction… What happened…"},
     {t:"One price, three jobs", how:[
       "Choose a recent price change you know about, for food, fuel, transport or rent.",
       "Write how the price acted as a signal, as an incentive (for buyers and for sellers), and as a way to ration.",
       "Note one person who gained and one who lost from the change."
     ], write:"The price change… Signal… Incentive for buyers… for sellers… Rationing… Who gained… Who lost…"},
     {t:"How does your community share scarce things?", how:[
       "List three scarce things in your town, school or workplace: parking spaces, popular classes, clinic appointments, public housing.",
       "For each, write how it is rationed: by price, lines, lottery, need, rules or connections.",
       "Choose one and write one argument for and one against changing the method."
     ], write:"Thing 1 and its method… Thing 2… Thing 3… For one of them: an argument for changing… an argument against…"}
    ],
    proof:"Notes with three parts. First, one real shortage or surplus and a prediction. Second, one price change described through its three jobs. Third, three local examples of rationing, with an argument on each side for one of them."
   },
   read:[
    {book:"osecon", where:"Chapter 3, Section 3.1 “Demand, Supply, and Equilibrium in Markets for Goods and Services”, and Chapter 4, Section 4.3 “The Market System as an Efficient Mechanism for Information”", note:"Section 4.3 is a short discussion of prices as information, close to Hayek’s argument."},
    {book:"osecon", where:"Chapter 3, Section 3.5 “Demand, Supply, and Efficiency”", note:"Optional: consumer and producer surplus with graphs."}
   ]
  },
  /* ===================== LESSON 4 · Shocks step by step ===================== */
  {id:"e2u14-l4", title:"Shocks step by step: a frost, a tax and a fashion", minutes:80,
   hook:{q:"On 20 July 2021, severe frosts hit coffee farms in Brazil, the world’s largest coffee producer. What happened to the world price of arabica coffee in the following days?", options:["It fell, because buyers drank less coffee","It hardly changed, because other countries grow coffee too","It rose to its highest level in nearly seven years","It rose for one day and then returned to normal"], answer:2, reveal:"**It rose to its highest level in nearly seven years.** Al Jazeera reported on 27 July 2021 that arabica futures had risen about 35% since the end of June. The front-month price was the highest since October 2014. The frost cut the expected harvest: supply shifted left. This lesson gives you a four-step method to predict the effect of any shock like this one, and then applies it to a tax and a fashion."},
   goals:[
     "Use the four-step method to predict how a shock changes the equilibrium price and quantity",
     "Show the effect of a frost (a supply shock) and a fashion (a demand shock)",
     "Show how a tax per unit shifts supply, and calculate how much of the tax buyers pay",
     "Say which result is certain and which is uncertain when demand and supply shift together"
   ],
   learn:[
    {h:"A method for any shock", body:[
      {lead:"News is full of shocks to markets: storms, wars, new taxes, new fashions, new inventions. One method handles them all."},
      "A **shock** is any event that shifts demand or supply. To predict its effect, OpenStax’s *Principles of Economics* uses a four-step process. We use the same steps in this lesson.",
      {fig:'<svg viewBox="0 0 340 344"><defs><marker id="e2u14-l4-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="20" y="12" width="300" height="62" rx="10" stroke-width="2"/><circle class="d-gold" cx="50" cy="43" r="16" stroke-width="2"/><text x="50" y="48" text-anchor="middle">1</text><text x="78" y="39">Draw the market before</text><text x="78" y="59">the event (find E1)</text><path class="d-ink" d="M170 75 L170 94" fill="none" stroke-width="2" marker-end="url(#e2u14-l4-b)"/><rect class="d-panel" x="20" y="96" width="300" height="62" rx="10" stroke-width="2"/><circle class="d-gold" cx="50" cy="127" r="16" stroke-width="2"/><text x="50" y="132" text-anchor="middle">2</text><text x="78" y="123">Does the event change</text><text x="78" y="143">demand or supply?</text><path class="d-ink" d="M170 159 L170 178" fill="none" stroke-width="2" marker-end="url(#e2u14-l4-b)"/><rect class="d-panel" x="20" y="180" width="300" height="62" rx="10" stroke-width="2"/><circle class="d-gold" cx="50" cy="211" r="16" stroke-width="2"/><text x="50" y="216" text-anchor="middle">3</text><text x="78" y="207">Which way: more (right)</text><text x="78" y="227">or less (left)?</text><path class="d-ink" d="M170 243 L170 262" fill="none" stroke-width="2" marker-end="url(#e2u14-l4-b)"/><rect class="d-panel" x="20" y="264" width="300" height="62" rx="10" stroke-width="2"/><circle class="d-gold" cx="50" cy="295" r="16" stroke-width="2"/><text x="50" y="300" text-anchor="middle">4</text><text x="78" y="291">Find E2. Compare the</text><text x="78" y="311">price and quantity</text></svg>', alt:"Four boxes in a column, joined by downward arrows. Step 1: draw the market before the event and find E1. Step 2: does the event change demand or supply? Step 3: which way, more (right) or less (left)? Step 4: find E2 and compare the price and quantity.", cap:"The four-step process for any shock."},
      {ol:[
        "**Draw the market before the event.** Sketch demand and supply, and mark the starting equilibrium, E1.",
        "**Decide which curve the event affects.** Does it change what buyers want (demand) or what sellers offer (supply)? Use the shifters from Lessons 1 and 2.",
        "**Decide the direction.** More at every price means a shift to the right. Less means a shift to the left.",
        "**Find the new equilibrium, E2, and compare.** Did the price go up or down? Did the quantity go up or down?"
      ]},
      "Step 2 is where most mistakes happen. Ask: **who is directly affected?** A frost hits farms, so it is supply. A fashion changes buyers’ tastes, so it is demand. A change in the good’s own price is never a shock: it is the result we are trying to predict."
    ]},
    {h:"Shock 1: a frost", body:[
      "Take the July 2021 frost in Brazil.",
      {list:[
        "**Step 1.** Before the frost, the world coffee market was at some equilibrium, E1.",
        "**Step 2.** The frost damaged coffee trees, so it affected sellers: supply.",
        "**Step 3.** Farmers could offer less coffee at every price: supply shifted left.",
        "**Step 4.** At the old price there was now a shortage, so the price rose. At the new equilibrium, E2, the price is higher and the quantity sold is lower."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u14-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M50 26 V260 H326" fill="none" stroke-width="2"/><text x="54" y="18">Price of coffee</text><text x="326" y="282" text-anchor="end">Quantity</text><path class="d-rose" d="M70 50 L300 250" fill="none" stroke-width="3"/><path class="d-sage" d="M90 250 L300 60" fill="none" stroke-width="3"/><path class="d-sage" d="M50 210 L230 48" fill="none" stroke-width="3" stroke-dasharray="7 4"/><circle class="d-inkf" cx="197.6" cy="161.0" r="5"/><circle class="d-inkf" cx="145.6" cy="115.7" r="5"/><text x="206" y="170">E1</text><text x="116" y="108">E2</text><text x="306" y="254">D</text><text x="300" y="76">S1</text><text x="234" y="46">S2</text><path class="d-ink" d="M214 92 L176 92" fill="none" stroke-width="2" marker-end="url(#e2u14-l4-a)"/><text class="s" x="60" y="290">Frost: supply shifts left. Price rises</text><text class="s" x="60" y="308">(E1 to E2) and less coffee is sold.</text></svg>', alt:"A coffee market graph. A downward demand line D crosses an upward supply line S1 at E1. A dashed supply line S2 lies to the left of S1, with an arrow pointing left. S2 crosses D at E2, which is higher and further left than E1. The note says the frost shifts supply left, the price rises from E1 to E2, and less coffee is sold.", cap:"A frost shifts supply left. The price rises and the quantity falls."},
      "Notice that demand did **not** change. Coffee drinkers still wanted the same amount at each price. They bought less because the price rose: a movement along their demand curve.",
      "An early estimate by Conab, Brazil’s government crop agency, said the frosts hit about 11% of the country’s arabica growing area. Prices moved quickly, partly because traders also expected the damage to reduce the **next** harvests. Expectations can move prices as fast as the shock itself.",
      {ex:"An invented local coffee market, before and after a frost (prices in Brazilian reais per kg).\n\nPrice   Buyers want   Offered before   Offered after\n30      600           400              200\n40      500           500              300\n50      400           600              400\n60      300           700              500\n\nBefore: equilibrium at 40 reais, 500 kg.\nAfter: offered = wanted at 50 reais, 400 kg.\nPrice up by 10 reais; quantity down by 100 kg.", label:"Worked example: a frost in numbers (invented)", mono:true}
    ]},
    {h:"Shock 2: a new tax", body:[
      "Suppose a government adds a tax of a fixed amount on every unit sold, paid by sellers. This is a tax **per unit**.",
      {list:[
        "**Step 2.** The tax raises sellers’ costs. It affects supply.",
        "**Step 3.** For each quantity, sellers now need a higher price: the old price **plus the tax**. So the supply curve shifts **up** by the amount of the tax, which is the same as a shift to the left.",
        "**Step 4.** The price buyers pay rises, and the quantity sold falls."
      ]},
      "But the price usually rises by **less** than the tax. Buyers pay part of the tax through a higher price. Sellers pay the rest, because the price they keep, after paying the tax, is lower than before. How the burden is shared is called [[tax-incidence|tax incidence]].",
      {ex:"Invented: soft drinks sell for 1.00 a bottle, and 1,000 bottles a day are sold.\nThe government adds a tax of 0.20 a bottle, paid by sellers.\n\nNew price buyers pay:     1.15\nSellers keep (1.15 − 0.20): 0.95\nNew quantity:              900 bottles a day\n\nBuyers pay 1.15 − 1.00 = 0.15 more.\nSellers keep 1.00 − 0.95 = 0.05 less.\nBuyers’ share: 0.15 ÷ 0.20 × 100 = 75%.\nSellers’ share: 0.05 ÷ 0.20 × 100 = 25%.\nTax revenue: 0.20 × 900 = 180 a day.", label:"Worked example: who pays a tax (invented)", mono:true},
      "Who pays more depends on who can respond more easily. In the example, buyers bore most of the tax. That is what happens when buyers have few alternatives. Lesson 5 measures this with elasticity.",
      "A real case: on 1 January 2014, Mexico added a tax of 1 peso per liter on drinks with added sugar. A study in the *BMJ* (Colchero and others, 2016) compared purchases with the trend before the tax. Purchases of taxed drinks were about 6% lower on average in 2014, and about 12% lower by December. The fall was larger in poorer households. The aim was to improve health, and taxes like this one are discussed again in Lesson 10."
    ]},
    {h:"Shock 3: a fashion", body:[
      "Now an invented case. A popular cooking show praises fonio, a grain grown in West Africa, and it becomes fashionable in cities far away.",
      {list:[
        "**Step 2.** Buyers’ tastes changed. That affects demand.",
        "**Step 3.** Buyers want more at every price: demand shifts right.",
        "**Step 4.** At the old price there is a shortage, so the price rises. At the new equilibrium, the price **and** the quantity are both higher."
      ]},
      "The higher quantity comes from sellers moving **along** their supply curve: the higher price makes it worth offering more. Supply itself has not shifted.",
      "Over a longer time, more may happen. If the high price lasts, new farmers may start growing the grain. That is a second shock, to supply. Supply shifts right, and the price falls back part of the way. This is why many “fashion” prices rise quickly and then ease.",
      {key:"A demand shift moves price and quantity in the **same** direction. A supply shift moves them in **opposite** directions."}
    ]},
    {h:"When both curves move", body:[
      "Sometimes two shocks hit at once. Then one result is certain and the other depends on which shift is bigger.",
      {table:[["Demand","Supply","Price","Quantity"],["Right","Right","Uncertain","Up"],["Left","Left","Uncertain","Down"],["Right","Left","Up","Uncertain"],["Left","Right","Down","Uncertain"]]},
      {ex:"Coffee becomes fashionable (demand right) in the same year as a frost (supply left).\n\nBoth shocks push the price **up**: certain.\nThe fashion pushes the quantity up; the frost pushes it down. The quantity could rise, fall or stay the same: uncertain. We would need to know which shift is bigger.", label:"Worked example: two shocks at once"},
      {h:"Your turn 1"},
      "A new machine makes bicycles cheaper to produce. In the same year, a city builds many new cycle lanes and cycling becomes popular. In your notes, use the four steps for each event. Then say what happens to the price and quantity of bicycles, and which result is uncertain. The answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 1.** The machine lowers costs: supply shifts right. The cycle lanes and fashion raise demand: demand shifts right. The quantity of bicycles **rises** for certain. The price is **uncertain**: the supply shift pushes it down, the demand shift pushes it up.",
      {table:[["Misconception","Closer to the truth"],["“The frost raised the price, which reduced demand.”","The frost shifted supply. Buyers moved along the same demand curve; demand didn’t change."],["“A higher price will increase supply, which lowers the price again.”","A higher price raises the quantity supplied along the curve. It doesn’t shift supply and doesn’t start a cycle."],["A tax on sellers is paid only by sellers.","Part of it is usually passed to buyers through a higher price. The split depends on how easily each side can respond."],["When both curves shift, we can always predict both price and quantity.","One of them is uncertain unless we know the sizes of the shifts."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["demand-shift","supply-shift","market-equilibrium","tax-incidence"]}
    ]}
   ],
   try:[
    {id:"e2u14-l4-x1", after:0, type:"order", q:"Put the four steps for analyzing a shock in the right order.", items:[
      {t:"Draw the market before the event and find the first equilibrium", why:"You need a starting point to compare against."},
      {t:"Decide whether the event affects demand or supply", why:"Ask who is directly affected: buyers or sellers."},
      {t:"Decide whether that curve shifts right or left", why:"More at every price is right; less is left."},
      {t:"Find the new equilibrium and compare price and quantity", why:"The comparison is the prediction."}
    ]},
    {id:"e2u14-l4-x2", after:1, type:"mcq", q:"A disease kills many pigs in a large pork-producing country. Using the four steps, what happens in that country’s pork market?", options:[
      {t:"Supply shifts left; the price rises and the quantity falls", ok:true, why:"Right. The disease hits sellers, so supply shifts left. At the old price there is a shortage, so the price rises and less pork is sold."},
      {t:"Demand shifts left; the price falls and the quantity falls", why:"The disease affects producers, not what buyers want. (If people feared eating pork, demand could fall too, but the direct effect is on supply.)"},
      {t:"Supply shifts left; the price falls and the quantity rises", why:"A left shift in supply moves price and quantity in opposite directions, but the price goes **up**."},
      {t:"Supply shifts right; the price falls", why:"Fewer pigs means less is offered at every price: a left shift."}
    ]},
    {id:"e2u14-l4-x3", after:2, type:"number", q:"Invented: a tax of 0.40 euros is added to each liter of fuel, paid by sellers. The price at the pump rises from 1.60 to 1.90 euros. What **percentage** of the tax do buyers pay?", answer:75, tol:0, unit:"%", why:"Buyers pay 1.90 − 1.60 = 0.30 more. Their share is 0.30 ÷ 0.40 × 100 = **75%**. Sellers keep 1.90 − 0.40 = 1.50, which is 0.10 less than before: the other 25%.", wrongs:[
      {v:25, tol:0, why:"25% is the **sellers’** share. Buyers’ share is the price rise (0.30) divided by the tax (0.40)."},
      {v:18.75, tol:0.1, why:"18.75% is the price rise as a share of the old price (0.30 ÷ 1.60). The question asks about the share of the tax."},
      {v:100, tol:0, why:"Buyers would pay 100% only if the price rose by the full 0.40. It rose by 0.30."}
    ], hint2:"Price rise ÷ tax × 100."},
    {id:"e2u14-l4-x4", after:3, type:"sort", q:"For each event, what happens to the **equilibrium price** in the named market? (One shock each.)", buckets:["Price rises","Price falls"], items:[
      {t:"A celebrity makes a brand of sneakers fashionable (sneakers)", b:0, why:"Demand shifts right: price and quantity both rise."},
      {t:"A new factory doubles the world’s output of solar panels (solar panels)", b:1, why:"Supply shifts right: the price falls and the quantity rises."},
      {t:"A drought cuts the wheat harvest (wheat)", b:0, why:"Supply shifts left: the price rises and the quantity falls."},
      {t:"A health warning about sugary snacks spreads (sugary snacks)", b:1, why:"Demand shifts left: price and quantity both fall."},
      {t:"A new tax per bottle is charged to wine sellers (wine)", b:0, why:"Supply shifts up by the tax: the price buyers pay rises."},
      {t:"Many new bakeries open in a town (bread in that town)", b:1, why:"More sellers: supply shifts right, so the price falls."}
    ]},
    {id:"e2u14-l4-x5", after:4, type:"mcq", q:"In the same year, incomes rise (demand for restaurant meals shifts right) and cooks’ wages rise (supply shifts left). What can we say for certain about restaurant meals?", options:[
      {t:"The price rises; the quantity is uncertain", ok:true, why:"Right. Both shifts push the price up. The demand shift raises the quantity and the supply shift lowers it, so the quantity depends on which is bigger."},
      {t:"The quantity rises; the price is uncertain", why:"That pattern comes when both curves shift right. Here supply shifts left."},
      {t:"Both price and quantity rise", why:"The price rises for certain, but the supply shift pulls the quantity down, so the quantity is uncertain."},
      {t:"Nothing can be said", why:"One result is certain: both shifts push the price up."}
    ]},
    {id:"e2u14-l4-x6", after:5, type:"explain", q:"A news report says: “A frost raised coffee prices, so people demanded less coffee, so prices fell again.” Explain the mistake, using the four-step method.", size:"3–4 sentences", prompt:"The frost affects…", model:"The frost affects coffee farms, so it shifts **supply** to the left. At the old price there is a shortage, so the price rises until a new equilibrium is reached. Buyers buy less because of the higher price, but that is a movement along the same demand curve, not a fall in demand. Nothing in the story shifts demand, so there is no reason for the price to fall again: the new equilibrium has a higher price and a lower quantity.", points:["Says the frost shifts supply to the left","Explains the price rises to a new equilibrium","Says buyers move along the demand curve (quantity demanded falls), demand doesn’t shift","Concludes the price doesn’t fall back without another shock"]}
   ],
   apply:{
    intro:"Practice the four steps on real news. No spending is needed. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Analyze one shock from the news", how:[
       "Find a recent news story about a price that changed because of an event: weather, a disease, a new law, a fashion, a new technology.",
       "Write the four steps in your notes, with a quick sketch of the curves if you like.",
       "Check your prediction against what the story says happened to price and quantity."
     ], write:"The story, source and date… Step 1… Step 2… Step 3… Step 4… Did the story match my prediction?"},
     {t:"Follow a tax", how:[
       "Choose a good in your country with a special tax on it: fuel, tobacco, alcohol, sugary drinks or plastic bags, for example.",
       "Find out, from an official or news source, when the tax started or changed and roughly how large it is. If you can’t find it, write what you would look for.",
       "Write what the four steps predict for the price buyers pay and the quantity sold."
     ], write:"The good and the tax… Source and date… What the four steps predict…"}
    ],
    proof:"Notes with one real shock analyzed in four steps and checked against the news, and one real tax with a prediction of its effect on price and quantity."
   },
   read:[
    {book:"osecon", where:"Chapter 3, Section 3.3 “Changes in Equilibrium Price and Quantity: The Four-Step Process”", note:"The source of the method used in this lesson, with more worked examples."}
   ]
  },
  /* ===================== LESSON 5 · Elasticity ===================== */
  {id:"e2u14-l5", title:"Elasticity: how strongly people respond to prices", minutes:85,
   hook:{q:"A ferry company raises its fares by 10%. The number of trips sold falls by 3%. What happens to the company’s total fare revenue?", options:["It falls by about 3%","It falls by about 13%","It rises by about 7%","It stays exactly the same"], answer:2, reveal:"**It rises by about 7%.** Each ticket brings in 10% more, and only 3% fewer tickets are sold. New revenue = 1.10 × 0.97 = 1.067 times the old revenue: about 7% more. Passengers responded only weakly to the price, because they had few other ways to cross the water. How strongly buyers respond is called **elasticity**. This lesson shows you how to measure it with percentages, and why it decides what happens to revenue, taxes and prices."},
   goals:[
     "Explain price elasticity of demand in plain words",
     "Calculate it from two percentage changes, and say whether demand is elastic or inelastic",
     "Name what makes demand more or less elastic",
     "Predict what a price change does to total revenue, and explain why elasticity decides who pays a tax"
   ],
   learn:[
    {h:"How strongly do people respond?", body:[
      {lead:"The law of demand tells you the direction: a higher price means people buy less. It doesn’t tell you how much less."},
      "Compare two goods. When the price of insulin rises, people who need it keep buying almost the same amount. When the price of one brand of soft drink rises, many buyers switch to another brand. Both follow the law of demand. But the size of the response is very different.",
      "Economists measure the size with [[price-elasticity-of-demand|price elasticity of demand]]. Think of a rubber band. An elastic band stretches a lot when you pull it a little. A stiff band hardly moves. Elastic demand stretches a lot when the price changes. Inelastic demand hardly moves.",
      "International Studies, Unit 14 used elasticity to explain why oil and food prices can swing so far. Here we slow down and practice the calculation step by step. The {{elasticity}} Codex entry has a summary."
    ]},
    {h:"Calculating elasticity with percentages", body:[
      "Price elasticity of demand compares two percentage changes:",
      {ex:"Elasticity = % change in quantity demanded ÷ % change in price\n\n% change = (new − old) ÷ old × 100", label:"The formula", mono:true},
      "We use **percentages**, not amounts, so we can compare any goods in any currency. A rise of 10 yen and a rise of 10 euros are very different. A rise of 10% means the same thing everywhere.",
      {ex:"A shop raises the price of rice from 50 to 55 rupees a kg.\nWeekly sales fall from 200 kg to 190 kg.\n\nStep 1. % change in price:\n(55 − 50) ÷ 50 × 100 = 5 ÷ 50 × 100 = 10%\n\nStep 2. % change in quantity:\n(190 − 200) ÷ 200 × 100 = −10 ÷ 200 × 100 = −5%\n\nStep 3. Divide:\n5 ÷ 10 = 0.5\n\nThe minus sign only tells us that quantity moved the\nopposite way to price, which the law of demand already\nsays. Economists usually drop it. Elasticity = 0.5.", label:"Worked example: rice (invented)", mono:true},
      "An elasticity of 0.5 means: for every 1% rise in price, the quantity demanded falls by about 0.5%. Rice buyers here respond weakly.",
      {h:"Your turn 1"},
      "A cinema raises its ticket price from 8 to 10 euros. Tickets sold each week fall from 1,000 to 700. In your notes, find (a) the percentage change in price, (b) the percentage change in quantity and (c) the elasticity. The answer is at the start of the next part.",
      "Use a calculator, or open the Formula Lab practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. In A1 type `=(10-8)/8*100` and tap **Enter**. In A2 type `=(700-1000)/1000*100`. In A3 type `=-A2/A1`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Elastic, inelastic and in between", body:[
      "**Answer to Your turn 1.** (a) (10 − 8) ÷ 8 × 100 = **25%**. (b) (700 − 1,000) ÷ 1,000 × 100 = **−30%**. (c) 30 ÷ 25 = **1.2**. Cinema-goers respond strongly: the quantity falls by a bigger percentage than the price rises.",
      "The number 1 is the dividing line.",
      {table:[["Elasticity (minus sign dropped)","Name","What it means"],["More than 1","Elastic","Quantity changes by a bigger % than price"],["Exactly 1","Unit elastic","Quantity changes by the same % as price"],["Less than 1","Inelastic","Quantity changes by a smaller % than price"],["0","Perfectly inelastic","Quantity doesn’t change at all"]]},
      {fig:'<svg viewBox="0 0 340 372"><defs><marker id="e2u14-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="50" y="22">Inelastic: few substitutes</text><path class="d-ink" d="M50 34 V154 H320" fill="none" stroke-width="2"/><path class="d-ink" d="M50 74 L320 74" fill="none" stroke-width="1.2" stroke-dasharray="4 4"/><path class="d-ink" d="M50 104 L320 104" fill="none" stroke-width="1.2" stroke-dasharray="4 4"/><text class="s" x="44" y="78" text-anchor="end">1.10</text><text class="s" x="44" y="108" text-anchor="end">1.00</text><path class="d-rose" d="M178.0 39 L150.0 149" fill="none" stroke-width="3"/><circle class="d-inkf" cx="161.5" cy="104" r="4.5"/><circle class="d-inkf" cx="169.1" cy="74" r="4.5"/><path class="d-ink" d="M161.5 104 L161.5 154" fill="none" stroke-width="1.2" stroke-dasharray="3 3"/><path class="d-ink" d="M169.1 74 L169.1 154" fill="none" stroke-width="1.2" stroke-dasharray="3 3"/><path class="d-ink" d="M161.5 142 L172.1 142" fill="none" stroke-width="2" marker-end="url(#e2u14-l5-a)"/><text class="s" x="212" y="52">Quantity falls</text><text class="s" x="212" y="68">a little</text><text x="50" y="210">Elastic: many substitutes</text><path class="d-ink" d="M50 222 V342 H320" fill="none" stroke-width="2"/><path class="d-ink" d="M50 262 L320 262" fill="none" stroke-width="1.2" stroke-dasharray="4 4"/><path class="d-ink" d="M50 292 L320 292" fill="none" stroke-width="1.2" stroke-dasharray="4 4"/><text class="s" x="44" y="266" text-anchor="end">1.10</text><text class="s" x="44" y="296" text-anchor="end">1.00</text><path class="d-rose" d="M56.7 251 L313.3 328" fill="none" stroke-width="3"/><circle class="d-inkf" cx="193.3" cy="292" r="4.5"/><circle class="d-inkf" cx="93.3" cy="262" r="4.5"/><path class="d-ink" d="M193.3 292 L193.3 342" fill="none" stroke-width="1.2" stroke-dasharray="3 3"/><path class="d-ink" d="M93.3 262 L93.3 342" fill="none" stroke-width="1.2" stroke-dasharray="3 3"/><path class="d-ink" d="M193.3 330 L96.3 330" fill="none" stroke-width="2" marker-end="url(#e2u14-l5-a)"/><text class="s" x="212" y="240">Quantity falls</text><text class="s" x="212" y="256">a lot</text><text class="s" x="50" y="366">Same 10% price rise in both markets</text></svg>', alt:"Two small graphs, one above the other. In the top one, inelastic demand with few substitutes, a steep demand line: when the price rises from 1.00 to 1.10, the quantity moves only a short way left. In the bottom one, elastic demand with many substitutes, a flat demand line: the same price rise moves the quantity a long way left. The note says it is the same 10% price rise in both markets.", cap:"The same price rise: a small response with steep (inelastic) demand, a large one with flat (elastic) demand."},
      "On a graph, a steeper demand curve **usually** means more inelastic demand, and a flatter one more elastic demand, if the two graphs use the same scales. Be careful: elasticity can also change along one straight line. For exams, trust the calculation, not the picture."
    ]},
    {h:"What makes demand elastic or inelastic?", body:[
      "Five things explain most differences.",
      {list:[
        "**Substitutes.** The more close substitutes there are, the more elastic demand is. One brand of rice: elastic. Rice in general, in a place where it is the staple food: inelastic.",
        "**Need or luxury.** Necessities such as basic food, medicine and heating tend to be inelastic. Luxuries such as vacations and jewelry tend to be elastic.",
        "**Share of the budget.** A price rise on salt hardly matters to most budgets, so demand is inelastic. A price rise on cars or rent matters a lot.",
        "**Time.** Demand is more elastic in the long run. When fuel gets more expensive, people can’t change their car or job this week. Over years, they can buy a smaller car, move closer to work or use transit.",
        "**How narrowly the market is defined.** Demand for “food” is very inelastic. Demand for “mangoes from one stall” is very elastic, because the next stall sells mangoes too."
      ]},
      {ex:"Which is more elastic?\n\n1. Gasoline this week, or gasoline over five years? Five years: people have time to change cars, homes and habits.\n2. Bread, or one bakery’s bread? One bakery’s bread: there are other bakeries.\n3. A life-saving medicine, or a box of chocolates? Chocolates: there are many substitutes and no medical need.", label:"Worked example: comparing elasticities"}
    ]},
    {h:"Elasticity and revenue", body:[
      "A seller’s [[total-revenue|total revenue]] is the price times the quantity sold. When a seller raises the price, two things happen at once. Each unit brings in more money, but fewer units are sold. Elasticity tells you which effect wins.",
      {table:[["If demand is…","Raise the price and revenue…","Cut the price and revenue…"],["Inelastic (less than 1)","Rises","Falls"],["Unit elastic (1)","Stays about the same","Stays about the same"],["Elastic (more than 1)","Falls","Rises"]]},
      {ex:"Rice (elasticity 0.5)\nBefore: 50 × 200 = 10,000 rupees\nAfter: 55 × 190 = 10,450 rupees\nSo the shop takes in more.\n\nCinema (elasticity 1.2)\nBefore: 8 × 1,000 = 8,000 euros\nAfter: 10 × 700 = 7,000 euros\nSo the cinema takes in less.", label:"Worked example: revenue before and after", mono:true},
      "This explains a puzzle that surprises many people. Demand for most basic farm crops is inelastic. So in a year with a very large harvest, the price can fall so far that farmers **earn less in total** than in a normal year. A bumper harvest can be bad news for farm incomes. This is one reason many governments support farm prices.",
      {key:"With inelastic demand, a higher price raises revenue. With elastic demand, a higher price lowers it."}
    ]},
    {h:"Supply elasticity, and a note on method", body:[
      "Supply has an elasticity too. The [[price-elasticity-of-supply|price elasticity of supply]] is the % change in quantity supplied divided by the % change in price. As Lesson 2 showed, supply is usually inelastic in the short run (trees, buildings, trained workers take time) and more elastic in the long run.",
      "When **both** demand and supply are inelastic, a small shock causes a big price swing. Neither side can adjust much, so the price does all the work. That is why coffee prices jumped after the 2021 frost, and why oil and food prices can be so unstable.",
      "**A note on method.** A price rise from 50 to 55 is a 10% rise. But a fall from 55 back to 50 is only a 9.1% fall, because we divide by a different starting number. To avoid this, the OpenStax textbook uses the **midpoint method**, which divides by the average of the old and new values. For small changes, the two methods give similar answers. This unit uses the simple method, from the old value."
    ]},
    {h:"Why elasticity matters: taxes and policy", body:[
      "In Lesson 4 you saw that buyers paid 75% of a tax in one example. Elasticity explains why. **The side that can respond less easily pays more of the tax.** If buyers have no substitutes (inelastic demand), sellers can pass most of the tax on. If buyers can switch easily (elastic demand), sellers must absorb most of it.",
      "Governments use elasticity in both directions:",
      {list:[
        "To **raise money**, a tax on a good with inelastic demand works well: people keep buying, so revenue is steady. Fuel and tobacco are common examples.",
        "To **change behavior**, the tax needs a response. The Mexican tax on sugary drinks reduced purchases by about 6% on average in its first year (Colchero and others, *BMJ*, 2016). A tax with no response would raise money but not change health.",
        "Taxes on goods with inelastic demand can fall heavily on poorer households, who spend a larger share of their income on basics. This is a common criticism, and a reason why some governments return the money as cash transfers."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Elasticity is the slope of the demand curve.","It compares **percentage** changes. Slope compares amounts, so it changes with the units you use."],["Inelastic demand means people don’t care about the price.","They still buy less when the price rises, just by a smaller percentage."],["Raising prices always raises revenue.","Only if demand is inelastic. With elastic demand, revenue falls."],["A big harvest always helps farmers.","With inelastic demand, the price can fall so far that total revenue falls."],["Elasticity is fixed for a good.","It is usually larger in the long run, and differs between places and groups of buyers."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["price-elasticity-of-demand","price-elasticity-of-supply","total-revenue","tax-incidence"]}
    ]}
   ],
   try:[
    {id:"e2u14-l5-x1", after:2, type:"number", q:"A bakery raises the price of a cake from 400 to 500 yen. Daily sales fall from 60 cakes to 51. What is the price elasticity of demand? (Drop the minus sign.)", answer:0.6, tol:0.005, unit:"", why:"% change in price: (500 − 400) ÷ 400 × 100 = 25%. % change in quantity: (51 − 60) ÷ 60 × 100 = −15%. Elasticity = 15 ÷ 25 = **0.6**: inelastic.", wrongs:[
      {v:1.67, tol:0.01, why:"1.67 is 25 ÷ 15: you put the price change on top. Quantity change goes on top."},
      {v:0.09, tol:0.005, why:"0.09 is 9 ÷ 100: you divided the change in cakes by the change in yen. Use percentages, not amounts."},
      {v:0.88, tol:0.01, why:"0.88 comes from using the new values as the base (9 ÷ 51 = 17.6% and 100 ÷ 500 = 20%). Divide each change by the **old** value."}
    ], hint2:"Work out each percentage change from the old value, then divide quantity by price."},
    {id:"e2u14-l5-x2", after:2, type:"match", q:"Match each elasticity to its description.", pairs:[
      ["2.5","Elastic: quantity responds more than the price changes","2.5 is more than 1."],
      ["1","Unit elastic: quantity changes by the same percentage","Exactly 1 is the dividing line."],
      ["0.3","Inelastic: quantity responds less than the price changes","0.3 is less than 1."],
      ["0","Perfectly inelastic: quantity doesn’t change at all","Zero response to any price change."]
    ]},
    {id:"e2u14-l5-x3", after:3, type:"sort", q:"Would you expect demand for each to be **elastic** or **inelastic**?", buckets:["Probably elastic","Probably inelastic"], items:[
      {t:"One brand of bottled water in a supermarket", b:0, why:"Many close substitutes on the same shelf."},
      {t:"Insulin for a person with diabetes", b:1, why:"A medical need with no substitute."},
      {t:"Vacations abroad", b:0, why:"A luxury with many alternatives, such as vacations at home."},
      {t:"Salt", b:1, why:"A tiny share of the budget and few substitutes."},
      {t:"Gasoline this week", b:1, why:"In the short run, people can’t easily change how they travel."},
      {t:"Tickets for one airline on a route served by four airlines", b:0, why:"Other airlines are close substitutes."}
    ]},
    {id:"e2u14-l5-x4", after:4, type:"number", q:"A city’s bus fare rises from 1.20 to 1.50 (in its currency). Daily trips fall from 100,000 to 90,000. By how much does daily fare revenue **change**?", answer:15000, tol:0, unit:"a day", why:"Before: 1.20 × 100,000 = 120,000. After: 1.50 × 90,000 = 135,000. Change: 135,000 − 120,000 = **+15,000 a day**. Demand is inelastic (10% fewer trips for a 25% fare rise, elasticity 0.4), so revenue rises.", wrongs:[
      {v:-15000, tol:0, why:"Revenue rises, not falls. Each trip brings in more, and only 10% fewer trips are made."},
      {v:30000, tol:0, why:"30,000 is the extra 0.30 times 100,000 trips. But trips fell to 90,000, so use 1.50 × 90,000."},
      {v:135000, tol:0, why:"135,000 is the new revenue. The question asks for the **change**."}
    ], hint2:"Revenue = price × quantity. Work it out before and after, then subtract."},
    {id:"e2u14-l5-x5", after:6, type:"mcq", q:"A government puts the same tax per liter on two drinks. Buyers of drink A have many close substitutes. Buyers of drink B have almost none. In both markets supply responds the same way. Who bears most of each tax?", options:[
      {t:"Sellers bear most of the tax on A; buyers bear most of the tax on B", ok:true, why:"Right. Buyers of A can switch, so sellers can’t pass the tax on. Buyers of B can’t switch, so the price they pay rises by most of the tax."},
      {t:"Buyers bear most of both taxes, because sellers always pass taxes on", why:"Sellers can pass a tax on only when buyers can’t easily switch."},
      {t:"Sellers bear all of both taxes, because they pay the government", why:"Who hands the money to the government doesn’t decide who bears the burden."},
      {t:"Buyers bear most of the tax on A; sellers bear most of the tax on B", why:"This is reversed. The side that can respond less easily pays more."}
    ]},
    {id:"e2u14-l5-x6", after:7, type:"explain", q:"After an excellent harvest, farmers in a region grow 20% more potatoes than usual, but their total income falls. Explain how that can happen.", size:"3–4 sentences", prompt:"Demand for potatoes is…", model:"Demand for a basic food like potatoes is inelastic: people eat only a little more when the price falls. So to sell 20% more potatoes, the price must fall by much more than 20%. Revenue is price times quantity. When the price falls by a bigger percentage than the quantity rises, total revenue falls, so the farmers earn less even though they grew more.", points:["Says demand for potatoes is inelastic","Explains the price must fall a lot to sell the extra potatoes","Uses revenue = price × quantity","Concludes the price fall outweighs the quantity rise"]}
   ],
   apply:{
    intro:"Find elasticity in everyday life. No spending is needed. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Rank your own elasticities", how:[
       "List six things you buy, from essentials to treats.",
       "For each, imagine its price rose by 20% tomorrow. Write how much less you would buy: nothing, a little or a lot.",
       "Rank them from most inelastic to most elastic, and write which of the five reasons explains each."
     ], write:"Item… my response to a 20% rise… reason… (six items, then my ranking)"},
     {t:"Calculate an elasticity from a real price change", how:[
       "Think of a price change you experienced: a fare, a subscription, a snack. Note the old and new price.",
       "Estimate how much you bought before and after (per week or per month).",
       "Calculate your own elasticity with the formula from this lesson, showing each step."
     ], write:"Old and new price… Old and new quantity… % change in price… % change in quantity… My elasticity…"},
     {t:"Find a tax aimed at behavior", how:[
       "Find one tax in your country meant to change behavior, such as on tobacco, sugary drinks, plastic bags or fuel. Use an official or news source.",
       "Write whether demand for the good is likely to be elastic or inelastic.",
       "Say whether you expect the tax to raise a lot of money, change behavior a lot, or both."
     ], write:"The tax and source… Elastic or inelastic… Money raised, behavior changed, or both…"}
    ],
    proof:"Notes with six goods ranked by how strongly you respond to price. You also have your own elasticity for one real price change, worked step by step, and one tax looked at through elasticity."
   },
   read:[
    {book:"osecon", where:"Chapter 5, Section 5.1 “Price Elasticity of Demand and Price Elasticity of Supply” and Section 5.3 “Elasticity and Pricing”", note:"The book uses the midpoint method, explained at the end of this lesson. Section 5.2 “Polar Cases of Elasticity and Constant Elasticity” is optional."}
   ]
  },
  /* ===================== LESSON 6 · Price controls: rent control and minimum wages ===================== */
  {id:"e2u14-l6", title:"Price controls in debate: rent control and minimum wages", minutes:95,
   hook:{q:"In February 2020, the German city-state of Berlin froze most rents, in a law meant to last five years. In 2021, Germany’s Federal Constitutional Court declared the law void. On what grounds?", options:["Studies had shown that it caused a housing shortage","Berlin had no power to make it, because federal law already covered rents","Landlords had not been asked their opinion","It broke a European Union rule on prices"], answer:1, reveal:"**Berlin had no power to make the law.** The court’s order was dated 25 March 2021 and published on 15 April 2021. It found that federal rules on rents already covered the subject, so a state could not add its own. The economic debate wasn’t settled in court. A 2022 study by the ifo Institute found that rents of covered apartments grew more slowly, but advertised apartments for rent fell sharply. This lesson looks at the evidence on rent control and minimum wages, on each side."},
   goals:[
     "Use the supply-and-demand model to predict what a price ceiling and a price floor do",
     "Describe what rent control is, why people support it, and what studies have found, with dates and sources",
     "Explain the simple and the monopsony models of a minimum wage, and calculate a minimum wage as a share of the median wage",
     "Summarize the evidence on each side of the minimum wage debate, and ask good questions about a new study"
   ],
   learn:[
    {h:"Ceilings and floors: what the simple model predicts", body:[
      {lead:"Sometimes a government decides that the market price is too high or too low, and sets a limit by law."},
      "A [[price-ceiling|price ceiling]] is a legal **maximum** price. A [[price-floor|price floor]] is a legal **minimum** price. International Studies, Unit 14 introduced both; the {{price-interventions}} Codex entry summarizes them. Here we look closely at the two most debated examples: rent control (often a ceiling) and the minimum wage (a floor).",
      "A ceiling matters only if it is set **below** the equilibrium price; a floor matters only if it is set **above** it. Otherwise the market price is already allowed, and nothing changes. Economists call a control that changes the price “binding”.",
      {fig:'<svg viewBox="0 0 340 440"><text x="50" y="26">Rent ceiling below the market rent</text><path class="d-ink" d="M50 34 V184 H320" fill="none" stroke-width="2"/><path class="d-rose" d="M70 44 L300 179" fill="none" stroke-width="3"/><path class="d-sage" d="M70 179 L300 44" fill="none" stroke-width="3"/><circle class="d-inkf" cx="185" cy="111.5" r="4.5"/><path class="d-ink" d="M50 146 L320 146" fill="none" stroke-width="2" stroke-dasharray="7 4"/><text class="s" x="318" y="140" text-anchor="end">Ceiling</text><text class="s" x="56" y="202">Up: rent</text><text class="s" x="320" y="202" text-anchor="end">Across: apartments</text><path class="d-ink" d="M126.2 152 V158 H243.8 V152" fill="none" stroke-width="1.5"/><text class="s" x="185.0" y="174" text-anchor="middle">Shortage</text><text x="50" y="242">Wage floor above the market wage</text><path class="d-ink" d="M50 250 V400 H320" fill="none" stroke-width="2"/><path class="d-rose" d="M70 260 L300 395" fill="none" stroke-width="3"/><path class="d-sage" d="M70 395 L300 260" fill="none" stroke-width="3"/><circle class="d-inkf" cx="185" cy="327.5" r="4.5"/><path class="d-ink" d="M50 290 L320 290" fill="none" stroke-width="2" stroke-dasharray="7 4"/><text class="s" x="318" y="284" text-anchor="end">Floor</text><text class="s" x="56" y="418">Up: wage</text><text class="s" x="320" y="418" text-anchor="end">Across: workers</text><path class="d-ink" d="M121.1 284 V278 H248.9 V284" fill="none" stroke-width="1.5"/><text class="s" x="185.0" y="272" text-anchor="middle">Surplus of workers</text><text class="s" x="56" y="432">Simple model only: see the evidence below.</text></svg>', alt:"Two graphs, one above the other. Top: rent going up, apartments going across, demand and supply crossing at a point. A dashed line labeled ceiling lies below that point; between the supply and demand lines along it is a bracket labeled shortage. Bottom: wage going up, workers going across, demand and supply crossing. A dashed line labeled floor lies above the crossing; between the lines along it is a bracket labeled surplus of workers. A note says simple model only: see the evidence below.", cap:"The simple model: a binding ceiling creates a shortage; a binding floor creates a surplus."},
      "In the simple model, a binding ceiling creates a [[shortage|shortage]]: at the low price, more people want the good and less is offered. A binding floor creates a [[market-surplus|surplus]]: at the high price, more is offered than buyers want.",
      "A government can also keep a price low by paying part of the cost itself, with a subsidy, instead of only setting a ceiling. Egypt’s bread subsidy is a large example. In 2023 about 73 million people, around 65% of the population, could buy subsidized *baladi* bread at 5 piastres a loaf, a price unchanged since 1989. In June 2024 the government raised it to 20 piastres. The bread subsidy was budgeted at about 91 billion Egyptian pounds for 2024/25 (IFPRI). Such subsidies protect poor households, but they are costly, and governments debate how to target them.",
      {ex:"An invented city’s rental market (rents per month in US dollars).\n\nRent    Apartments wanted   Apartments offered\n800     12,000              7,000\n1,000   10,000              8,000\n1,200    9,000              9,000  (equilibrium)\n\nA rent ceiling of 1,000 dollars:\nShortage = 10,000 − 8,000 = 2,000 apartments.\nA ceiling of 800 would make it 5,000.", label:"Worked example: a binding ceiling (invented)", mono:true},
      "The simple model is a starting point. Real rental and labor markets have features the model leaves out: moving is costly, information is poor, and some employers or landlords have market power. So economists test the predictions with data. The results are debated, as you will see."
    ]},
    {h:"Rent control: what it is and why people want it", body:[
      "[[rent-control|Rent control]] means rules that limit what landlords may charge. It comes in different forms.",
      {list:[
        "**Strict caps or freezes** set a maximum rent. Many cities introduced them during and after the world wars. This is the classic price ceiling.",
        "**Rent stabilization** limits how much rent can rise each year for the tenant who lives there now. The limit is often linked to inflation. Some call it second-generation rent control. Rents may reset when a tenant moves out. New buildings are often exempt.",
        "**Tenant protections** often come with these rules. They limit evictions, or give tenants longer leases with no end date."
      ]},
      "Supporters make several arguments. Rent control gives households **stability**: they can plan, keep children in the same school and stay near work and family. It can stop **displacement** when a neighborhood suddenly becomes popular and rents jump. It can balance **bargaining power**, because moving is costly for tenants, so landlords can raise rents without losing them at once. And when housing supply responds slowly, as Lesson 2 showed, a sudden rise in demand can push rents up sharply for years.",
      "Critics make several arguments too. A cap below the market rent reduces the incentive to build, maintain or rent out homes. It can keep people in apartments that no longer suit them, and it helps whoever already has a controlled home, who may not be the poorest. And it may push up rents in the part of the market that isn’t controlled."
    ]},
    {h:"Rent control: what the evidence shows", body:[
      "Researchers have studied many cities. Here are four well-known studies, each with its date and source.",
      {table:[["Study","What changed","What they found"],["Diamond, McQuade and Qian, *American Economic Review* (2019)","San Francisco, 1994: rent control extended to small apartment buildings built before 1980","Tenants were nearly 20% more likely to stay at their address. Landlords of covered buildings cut rental housing supply by 15% (for example, by converting to owner-occupied homes). City-wide rents rose 5.1%."],["Autor, Palmer and Pathak, *Journal of Political Economy* (2014)","Cambridge, Massachusetts, 1995: rent control ended","Housing values rose by about 1.8 billion dollars (1994–2004), including large rises for nearby homes that had never been controlled."],["ifo Institute (2022)","Berlin’s rent cap, 2020–2021","Rents of covered apartments rose much more slowly than in other big German cities. The number of apartments advertised for rent online fell by up to 60%, and stayed low after the cap ended."],["Kholodilin, *Journal of Housing Economics* (2024), a review","A large body of studies from many countries","Rent control slows rent growth for controlled homes, but brings a wide range of harmful side effects."]]},
      "Similar debates happen outside rich countries. In India, a draft national rental housing policy (2015) said that old rent control laws had made renting out homes economically unattractive and pushed many tenancies into informal deals. Supporters of such laws say they protected long-standing tenants from sudden rent rises and eviction. In 2021 the central government sent states a Model Tenancy Act, which aims to balance the interests of tenants and landlords. Each state decides whether to adopt it (PRS Legislative Research; Press Information Bureau).",
      "What can we conclude? Most studies find **both** effects that supporters want and effects that critics warn about. Controlled tenants gain stability and lower rents. At the same time, supply, mobility or uncontrolled rents often suffer. The San Francisco study shows both in one city.",
      "So the disagreement today is mostly about **weighing**. How much is a stable home for current tenants worth? And how much do fewer homes for newcomers cost? Many economists conclude that the costs are larger than the benefits. They prefer other tools. Examples are building more homes, paying housing allowances to low-income tenants, or social housing. Others argue that well-designed limits on rent rises protect tenants at a lower cost, especially if new buildings are exempt. They add that building more takes too long to help families who face eviction now. Each of these alternatives has its own costs and debates.",
      {key:"Rent control helps the tenants who have controlled homes, and the evidence suggests it often reduces the supply of rental housing. People disagree about how to weigh the two."}
    ]},
    {h:"Minimum wages: two models", body:[
      "A [[minimum-wage|minimum wage]] is the lowest pay employers may legally pay. By the count of the International Labour Organization (ILO), more than 90% of its member countries have one. It is a price floor in the labor market, where workers are the sellers and employers are the buyers.",
      "**The simple model.** If the minimum is set above the market wage, employers want fewer workers and more people want jobs. The model predicts some job losses, especially for the least experienced workers.",
      "**The monopsony model.** A [[monopsony|monopsony]] is a market with one buyer, or a few buyers with power to set the price. The British economist Joan Robinson introduced the term in 1933. Think of a small town with one big employer, or a job that is hard to leave. There, an employer can pay less than in a competitive market and still keep most workers. In this model, a minimum wage set at the right level can raise wages **without** cutting jobs, and may even raise employment. Above that level, the simple model’s job losses return.",
      "Both models agree on one thing: **the level matters**. A common way to compare minimum wages across countries is to divide the minimum wage by the **median** wage, the wage in the middle of all workers’ pay. (The OECD publishes this ratio for its members.)",
      {ex:"Country A: minimum wage 9 per hour; median wage 18 per hour.\nRatio: 9 ÷ 18 × 100 = 50%\n\nCountry B: minimum wage 12 per hour; median wage 16 per hour.\nRatio: 12 ÷ 16 × 100 = 75%\n\nB’s minimum is much closer to what typical workers earn,\nso it affects far more jobs.", label:"Worked example: minimum wage as a share of the median (invented)", mono:true},
      {h:"Your turn 1"},
      "An invented region has a minimum wage of 7.50 an hour and a median wage of 15 an hour. A proposal would raise the minimum to 10. In your notes, calculate the ratio before and after. The answer is at the start of the next part."
    ]},
    {h:"Minimum wages: what the evidence shows", body:[
      "**Answer to Your turn 1.** Before: 7.50 ÷ 15 × 100 = **50%**. After: 10 ÷ 15 × 100 = **66.7%**, if the median doesn’t change.",
      "Few questions in economics have been studied as much. Here are eight important studies and reviews, oldest first.",
      {table:[["Study","Where and what","Main finding"],["Card and Krueger, *American Economic Review* (1994)","New Jersey’s minimum rose from 4.25 to 5.05 dollars in 1992. Fast-food jobs there were compared with jobs in nearby Pennsylvania","No fall in employment"],["Neumark and Wascher, *American Economic Review* (2000)","The same case, using payroll records","Employment fell. In a reply in the same journal (2000), Card and Krueger used government employment records and again found no fall"],["Cengiz, Dube, Lindner and Zipperer, *Quarterly Journal of Economics* (2019)","138 US state minimum wage rises, 1979–2016","The number of low-wage jobs stayed essentially unchanged over five years"],["Dube, report for the UK Treasury (2019)","Review of international evidence","Very muted effect on employment; earnings of low-paid workers rose clearly"],["Dustmann and others, *Quarterly Journal of Economics* (2022)","Germany’s first national minimum wage, 8.50 euros, January 2015","Wages rose; no fall in employment; low-wage workers moved to larger, better-paying, more productive firms"],["Engbom and Moser, *American Economic Review* (2022)","Brazil’s real minimum wage rose 128% from 1996 to 2018","The rise explained 45% of a large fall in earnings inequality; effects on employment and output were muted"],["Jardim and others, *American Economic Journal: Economic Policy* (2022)","Seattle’s rise to 13 dollars in 2016","Hours worked in low-wage jobs fell, especially for less experienced workers"],["Neumark and Shirley, *Industrial Relations* (2022), a review","US studies since the early 1990s","Most estimates show job losses. The evidence is strongest for teens, young adults and workers with less schooling"]]},
      "In 2021, David Card shared the Nobel prize in economics. One reason was this kind of research, which uses [[natural-experiment|natural experiments]]: real events that create a fair comparison.",
      "Notice what the studies measure. Some count jobs; others count hours. Some look at all low-wage workers; others at teenagers or one industry. Some study modest rises; others large ones. Much of the disagreement comes from these choices, and from how each study builds its comparison group.",
      "Where is the debate now? Many economists now accept that **moderate** minimum wages, compared with local median wages, have caused small or no job losses in many studies, while raising pay. Others point to the many negative estimates, especially for young and less-skilled workers, and warn that high minimums can cut hours and hiring. Nearly everyone agrees that a very high minimum, compared with local wages, would cost jobs. The disagreement is about where that line is, and how to weigh higher pay for many against fewer hours or jobs for some.",
      {key:"Evidence on moderate minimum wages is mixed: many studies find small or no job losses, while others find losses, especially for young and less-skilled workers. The level compared with local wages matters most."}
    ]},
    {h:"Reading a new study on a debated policy", body:[
      "You will meet new studies in the news. These questions help you judge them, whichever side they support.",
      {ol:[
        "**What exactly changed, where and when?** A 5% rise is not a 40% rise.",
        "**What is measured?** Jobs, hours, wages, rents, number of homes, moves, prices?",
        "**Compared with what?** A good study compares with a similar place or group that didn’t have the change.",
        "**Who is studied?** All workers or tenants, or one group?",
        "**How long?** Some effects, like less building, take years to appear.",
        "**Who wrote and published it?** A peer-reviewed journal, a government body, a campaign group or an industry group? Any of them can be right, but know which it is."
      ]},
      {tip:"When an article says “economists agree”, check whether it names studies. On both of these policies, honest summaries show evidence on each side."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Any price ceiling causes a shortage.","Only a binding one, set below the equilibrium price."],["Studies prove that minimum wages always destroy jobs.","Results vary by size and setting. Many find small or no effects for moderate rises; others find losses."],["Studies prove minimum wages never cost jobs.","Many studies do find job losses. And most economists expect a very high minimum to cost jobs."],["Rent control helps all tenants.","It helps tenants in controlled homes. Newcomers may face fewer homes and higher uncontrolled rents."],["The court struck down Berlin’s cap because it failed.","It ruled that Berlin had no power to pass the law."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["price-ceiling","price-floor","rent-control","minimum-wage","monopsony","shortage","market-surplus","natural-experiment"]}
    ]}
   ],
   try:[
    {id:"e2u14-l6-x1", after:0, type:"number", q:"Use the invented rental table in the lesson. The city sets a rent ceiling of **800 dollars**. How large is the shortage, in apartments?", answer:5000, tol:0, unit:"apartments", why:"At 800 dollars, 12,000 apartments are wanted and 7,000 are offered. Shortage = 12,000 − 7,000 = **5,000**. A lower ceiling raises the quantity demanded and lowers the quantity supplied, so the gap grows.", wrongs:[
      {v:2000, tol:0, why:"2,000 is the shortage at a ceiling of 1,000 dollars. At 800 the gap is wider."},
      {v:3000, tol:0, why:"3,000 is 12,000 − 9,000: you used the equilibrium quantity. Subtract what is **offered at 800**: 7,000."},
      {v:12000, tol:0, why:"12,000 is the quantity wanted at 800. Subtract the quantity offered."}
    ]},
    {id:"e2u14-l6-x2", after:0, type:"mcq", q:"The market rent for a type of apartment is 600 euros a month. The city sets a maximum rent of 750 euros. What happens, according to the simple model?", options:[
      {t:"Nothing: the ceiling is above the market rent, so it isn’t binding", ok:true, why:"Right. The market rent of 600 is already allowed. A ceiling matters only if it is below the equilibrium."},
      {t:"A shortage of apartments appears", why:"A shortage needs a ceiling **below** the market rent."},
      {t:"Rents rise to 750 euros", why:"A ceiling is a maximum, not a target. The market still settles at 600."},
      {t:"A surplus of apartments appears", why:"A surplus comes from a price floor above the equilibrium, not from a ceiling."}
    ]},
    {id:"e2u14-l6-x3", after:2, type:"match", q:"Match each rent control study to its main finding.", pairs:[
      ["San Francisco (Diamond, McQuade and Qian, 2019)","Tenants stayed more; landlords cut rental supply by 15%","Both a benefit and a cost in one city."],
      ["Cambridge, Massachusetts (Autor, Palmer and Pathak, 2014)","Ending control raised values of nearby never-controlled homes too","The spillover effect on neighbors."],
      ["Berlin (ifo Institute, 2022)","Covered rents grew slowly; advertised apartments fell by up to 60%","A short cap with a large fall in listings."],
      ["Kholodilin’s review (2024)","Slows rent growth for controlled homes, with many side effects","A summary of a large body of research."]
    ]},
    {id:"e2u14-l6-x4", after:3, type:"number", q:"Invented: a country’s minimum wage is 540 pesos a day, and the median wage is 900 pesos a day. What is the minimum wage as a percentage of the median?", answer:60, tol:0.05, unit:"%", why:"540 ÷ 900 × 100 = **60%**.", wrongs:[
      {v:166.7, tol:0.1, why:"166.7% is 900 ÷ 540: you divided the median by the minimum. Put the minimum on top."},
      {v:360, tol:0, why:"360 is the difference in pesos (900 − 540), not a percentage."},
      {v:40, tol:0, why:"40% is the gap between the two as a share of the median. The question asks for the minimum as a share of the median."}
    ], hint2:"Minimum ÷ median × 100."},
    {id:"e2u14-l6-x5", after:4, type:"spot", q:"A blog post summarizes the minimum wage evidence. Tap each sentence that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Card and Krueger (1994) found no fall in fast-food employment after New Jersey’s rise.", flag:false, why:"Accurate: that was their famous finding."},
      " ",
      {t:"Every study since then has agreed with them.", flag:true, why:"Inaccurate. Neumark and Wascher (2000) found job losses in the same case, and Neumark and Shirley’s 2022 review found most US estimates are negative."},
      " ",
      {t:"Germany’s 2015 minimum wage raised pay, and a major study found no fall in employment.", flag:false, why:"Accurate: Dustmann and others (2022)."},
      " ",
      {t:"The Seattle study found that hours in low-wage jobs fell.", flag:false, why:"Accurate: Jardim and others (2022)."},
      " ",
      {t:"So economists agree that any minimum wage, however high, is harmless.", flag:true, why:"Inaccurate. Nearly everyone agrees a very high minimum, compared with local wages, would cost jobs. The debate is about where that line is."}
    ]},
    {id:"e2u14-l6-x6", after:4, type:"mcq", q:"Why can a minimum wage raise pay without cutting jobs in the monopsony model?", options:[
      {t:"The employer was paying less than a competitive wage, so a floor can raise pay and still be worth hiring at", ok:true, why:"Right. With wage-setting power, the employer kept pay low and hired fewer people than a competitive market would. A moderate floor removes that gap."},
      {t:"Employers in monopsony don’t care about costs", why:"They do care. The point is that they had been paying less than workers’ value to the firm."},
      {t:"The minimum wage shifts labor demand to the right", why:"A wage floor doesn’t change what each worker is worth to the employer, so it doesn’t shift labor demand."},
      {t:"In monopsony, there are no limits: any minimum wage raises employment", why:"Above a certain level, job losses return in the monopsony model too."}
    ]},
    {id:"e2u14-l6-x7", after:6, type:"explain", q:"A friend says: “Economists have proved that rent control is a disaster.” Another says: “Rent control is the only way to protect tenants.” Using the evidence in this lesson, write a balanced reply to both.", size:"4–5 sentences", prompt:"The evidence shows…", model:"The evidence shows effects that each friend is pointing to. Studies such as San Francisco’s (2019) find that controlled tenants gain: they were nearly 20% more likely to stay in their homes. The same study, and the Berlin evidence, also found that the supply of rental housing fell, which can hurt newcomers and raise uncontrolled rents. So it isn’t simply a disaster or a cure: the debate is about how to weigh stability for sitting tenants against fewer homes for others. Other tools, such as building more or housing allowances, have their own costs and supporters.", points:["Names a benefit found by research (for example, tenants staying)","Names a cost found by research (for example, less rental supply)","Cites at least one study with a place or date","Says the debate is about weighing benefits and costs","Mentions at least one alternative policy"]}
   ],
   apply:{
    intro:"Look at price controls where you live, and practice reading evidence fairly. No spending is needed, and you don’t need to share any personal details. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Find your country’s minimum wage, and compare", how:[
       "Find whether your country (or region) has a legal minimum wage. Use a government labor ministry site or the OECD minimum wage data if your country is an OECD member.",
       "Note the amount, the date it last changed and the period it covers (hour, day or month).",
       "If you can find the median wage too, calculate the ratio. If not, write which source you would need."
     ], write:"Minimum wage, period and date… Source… Median wage and source (if found)… Ratio…"},
     {t:"Map rent rules near you", how:[
       "Find out whether your city or country limits rents or rent increases. Search the housing ministry or city government site.",
       "Write what kind of rule it is: a cap, a limit on yearly increases, tenant protections, or none.",
       "Write one argument a supporter would make and one a critic would make about it."
     ], write:"The rule (or none) and source… Type… A supporter would say… A critic would say…"},
     {t:"Test one news article", how:[
       "Find a recent article about a minimum wage or rent control study.",
       "Answer the six questions from the lesson: what changed, what was measured, compared with what, who, how long, who published it.",
       "Write one sentence on how strong you think the evidence is, and why."
     ], write:"The article and date… Answers to the six questions… How strong the evidence is…"}
    ],
    proof:"Notes with your country’s minimum wage, its date and source (and a ratio if possible). You also have the local rent rules with an argument on each side, and one news article checked with the six questions."
   },
   read:[
    {book:"osecon", where:"Chapter 3, Section 3.4 “Price Ceilings and Price Floors”", note:"The textbook’s version of the simple model, with rent control and farm price examples."},
    {book:"osecon", where:"Chapter 14, Section 14.2 “Wages and Employment in an Imperfectly Competitive Labor Market”", note:"The monopsony model with graphs. Read it after this lesson and Lesson 9."}
   ]
  },
  /* ===================== LESSON 7 · Firms: costs, revenue and profit ===================== */
  {id:"e2u14-l7", title:"Firms: costs, revenue and profit", minutes:85,
   hook:{q:"A bakery already bakes 200 loaves a day. Its average cost is 0.70 a loaf. Baking one more loaf would cost an extra 0.40, and it would sell for 0.60. Should the bakery bake the extra loaf?", options:["No: the price is below the average cost of 0.70","Yes: it adds 0.20 to profit","No: bakeries should never sell below cost","It makes no difference"], answer:1, reveal:"**Yes: it adds 0.20 to profit** (or cuts a loss by 0.20). The average cost includes costs the bakery has already paid, such as rent and the oven, which don’t change if it bakes one more loaf. What matters for this decision is the **extra** cost (0.40) and the **extra** revenue (0.60). Economists call the extra cost marginal cost. This lesson shows how firms think about revenue, the kinds of cost, and profit."},
   goals:[
     "Calculate total revenue, fixed, variable, total and average cost, and profit from a table",
     "Explain marginal cost and use the one-more-unit rule to find the most profitable output",
     "Tell accounting profit from economic profit, using opportunity cost",
     "Explain why a firm may stay open in the short run while making a loss"
   ],
   learn:[
    {h:"What firms are and what they want", body:[
      {lead:"So far, sellers have been a supply curve. Behind that curve are firms: market stalls, family farms, factories, banks and app companies."},
      "A **firm** is an organization that combines inputs, such as work, materials, machines and buildings, to produce goods or services for sale. Some firms are one person. Others employ hundreds of thousands.",
      "Economists usually assume that firms try to make as much [[profit]] as they can. That is a model, and a useful one, but real firms vary. A family firm may care about passing the business on. A co-operative may care about its members’ jobs. A social enterprise may have a social goal written into its rules. Still, every firm that wants to survive must, over time, bring in at least as much money as it spends.",
      "Profit has two parts: money coming in (revenue) and money going out (costs).",
      {ex:"Profit = total revenue − total cost", label:"The basic idea", mono:true}
    ]},
    {h:"Revenue and the two kinds of cost", body:[
      "[[total-revenue|Total revenue]] is the price times the quantity sold. A shop that sells 300 phone cases at 500 rupees each has a total revenue of 150,000 rupees.",
      "Costs come in two kinds.",
      {list:[
        "A [[fixed-cost|fixed cost]] stays the same however much the firm produces, at least for a while. Examples: rent for a shop, the monthly payment on a loan for a machine, a yearly license.",
        "A [[variable-cost|variable cost]] rises as the firm produces more. Examples: ingredients, packaging, electricity for machines, wages for hourly staff."
      ]},
      "**Total cost** is fixed cost plus variable cost. [[average-cost|Average cost]] is total cost divided by the number of units: the cost per unit.",
      "Here is an invented example. Nkechi runs a juice stand in Lagos. She pays 6,000 naira a day for the stall and the loan on her blender: her fixed cost. Fruit, cups, ice and a helper’s hours are variable costs. She sells juice at 50 naira a cup. She can make it in batches of 100 cups.",
      {table:[["Cups a day","Total cost (naira)","Total revenue (naira)","Profit (naira)"],["0","6,000","0","−6,000"],["100","9,000","5,000","−4,000"],["200","11,400","10,000","−1,400"],["300","14,200","15,000","800"],["400","18,200","20,000","1,800"],["500","24,200","25,000","800"],["600","33,200","30,000","−3,200"]]},
      "Read the first row carefully. If she sells nothing, she still pays the 6,000 naira of fixed cost, so her profit is −6,000: a loss.",
      {ex:"At 400 cups a day:\nTotal revenue = 50 × 400 = 20,000 naira\nTotal cost = 18,200 naira\nProfit = 20,000 − 18,200 = 1,800 naira\nAverage cost = 18,200 ÷ 400 = 45.50 naira a cup\nVariable cost = 18,200 − 6,000 = 12,200 naira", label:"Worked example: one row of the table", mono:true}
    ]},
    {h:"Marginal cost: the cost of one more", body:[
      "[[marginal-cost|Marginal cost]] is the extra cost of producing one more unit, or here, one more batch of 100 cups. You find it by subtracting one row’s total cost from the next.",
      {table:[["Batch of 100 cups","Extra cost of this batch","Extra revenue of this batch","Worth making?"],["1st","3,000","5,000","Yes"],["2nd","2,400","5,000","Yes"],["3rd","2,800","5,000","Yes"],["4th","4,000","5,000","Yes"],["5th","6,000","5,000","No"],["6th","9,000","5,000","No"]]},
      "Why does marginal cost rise after a while? Nkechi has one blender and one small stall. At first, extra cups make better use of them. After 400 cups, the blender is busy all day, the helper works overtime and fruit runs short, so she buys it from a more expensive seller. Each extra batch costs more. Economists call this **diminishing returns**: adding more of one input (work, fruit) to a fixed input (one blender) adds less and less output.",
      {fig:'<svg viewBox="0 0 340 320"><path class="d-ink" d="M50 26 V256 H326" fill="none" stroke-width="2"/><text x="54" y="18">Cost of one more cup (naira)</text><rect class="d-sage" x="62" y="190.0" width="32" height="66.0" stroke-width="1.5"/><text class="s" x="78" y="184.0" text-anchor="middle">30</text><text class="s" x="78" y="274" text-anchor="middle">1st</text><rect class="d-sage" x="105" y="203.2" width="32" height="52.8" stroke-width="1.5"/><text class="s" x="121" y="197.2" text-anchor="middle">24</text><text class="s" x="121" y="274" text-anchor="middle">2nd</text><rect class="d-sage" x="148" y="194.4" width="32" height="61.6" stroke-width="1.5"/><text class="s" x="164" y="188.39999999999998" text-anchor="middle">28</text><text class="s" x="164" y="274" text-anchor="middle">3rd</text><rect class="d-sage" x="191" y="168.0" width="32" height="88.0" stroke-width="1.5"/><text class="s" x="207" y="162.0" text-anchor="middle">40</text><text class="s" x="207" y="274" text-anchor="middle">4th</text><rect class="d-rose" x="234" y="124.0" width="32" height="132.0" stroke-width="1.5"/><text class="s" x="250" y="118.0" text-anchor="middle">60</text><text class="s" x="250" y="274" text-anchor="middle">5th</text><rect class="d-rose" x="277" y="58.0" width="32" height="198.0" stroke-width="1.5"/><text class="s" x="293" y="51.99999999999997" text-anchor="middle">90</text><text class="s" x="293" y="274" text-anchor="middle">6th</text><path class="d-ink" d="M50 146.0 L326 146.0" fill="none" stroke-width="2" stroke-dasharray="7 4"/><text class="s" x="56" y="138.0">Price: 50 a cup</text><text class="s" x="56" y="296">Extra 100 cups a day, in steps</text><text class="s" x="56" y="314">Green: worth making. Red: not.</text></svg>', alt:"A bar chart of the cost of one more cup in naira, for six batches of 100 cups. The bars read 30, 24, 28, 40, 60 and 90. A dashed line at 50 is labeled price: 50 a cup. The first four bars, below the line, are green; the 5th and 6th bars, above the line, are red. The note says green bars are worth making and red bars are not.", cap:"Make each batch whose extra cost is below the price. Stop when the extra cost rises above it."},
      "This gives a simple rule. **Keep producing while one more unit adds more to revenue than to cost.** Stop when the extra cost becomes larger than the extra revenue. For Nkechi, the 4th batch adds 5,000 to revenue and 4,000 to cost: worth it. The 5th adds 5,000 to revenue but 6,000 to cost: not worth it. So 400 cups a day gives the most profit, 1,800 naira, as the table shows.",
      "This is [[marginal-thinking|thinking at the margin]], from Unit 9, applied to a firm. It also explains the supply curve from Lesson 2. If the price of juice rose to 70 naira a cup, the 5th batch (60 a cup) would become worth making. A higher price brings more output: the law of supply.",
      {key:"A firm makes the most profit by producing up to the point where the cost of one more unit would be more than the revenue it brings."},
      {h:"Your turn 1"},
      "Suppose the price of juice falls to 35 naira a cup (3,500 naira a batch). In your notes, use the marginal cost table to decide how many batches Nkechi should make, and why. The answer is at the start of the next part."
    ]},
    {h:"Accounting profit and economic profit", body:[
      "**Answer to Your turn 1.** The 1st, 2nd and 3rd batches each cost less than 3,500 extra, so they are worth making. The 4th costs 4,000, more than 3,500, so she should stop at **300 cups**. At that price, revenue is 10,500 and total cost 14,200: a loss of 3,700. That is still better than any other choice in the short run, as the next part explains.",
      "Profit can be counted in two ways.",
      {list:[
        "**Accounting profit** = revenue − **explicit costs**: the money the firm actually pays out, such as rent, wages and materials.",
        "[[economic-profit|Economic profit]] = revenue − explicit costs − **implicit costs**. Implicit costs are [[opportunity-cost|opportunity costs]]: what the owner gives up. They include the salary the owner could earn elsewhere, and the return their savings could earn if they weren’t in the business."
      ]},
      {ex:"Joaquín runs a small repair shop in Lima. In one year:\n\nRevenue:                       120,000 soles\nExplicit costs (rent, parts):   70,000 soles\nAccounting profit:              50,000 soles\n\nIf he closed the shop, he could earn 45,000 soles a year\nas a technician. His savings could earn 3,000 soles at a bank.\nImplicit costs:                 48,000 soles\nEconomic profit: 50,000 − 48,000 = 2,000 soles", label:"Worked example: two kinds of profit (invented)", mono:true},
      "Joaquín’s economic profit is small but positive: running the shop is slightly better for him than his next best option. If it were negative, he would earn more by closing the shop and taking the job, even though the accounts show a profit.",
      "Zero economic profit is not a disaster. It means the owner earns exactly what they could earn elsewhere. Lesson 8 shows why competition tends to push economic profit toward zero."
    ]},
    {h:"Short run and long run", body:[
      "Economists split time into two periods. In the **short run**, at least one input is fixed: Nkechi can’t get out of her stall contract this month. In the **long run**, every input can change: she can move, buy a second blender, or close.",
      "This explains a puzzle: why do firms sometimes stay open while losing money? In the short run, the fixed cost must be paid **whether or not** the firm produces. So the question is whether producing covers the **variable** costs. If it does, every naira above variable cost helps pay the fixed cost, and the loss is smaller than if the firm shut.",
      {ex:"At 35 naira a cup, Nkechi’s best choice is 300 cups.\nRevenue: 35 × 300 = 10,500 naira\nVariable cost: 14,200 − 6,000 = 8,200 naira\nRevenue covers variable cost, with 2,300 left over.\n\nIf she opens: loss = 10,500 − 14,200 = −3,700\nIf she shuts:  loss = −6,000 (the fixed cost)\nOpening loses less.", label:"Worked example: open or shut for now?", mono:true},
      "In the long run, a firm that keeps making losses will leave the market. When many firms leave, supply falls and the price rises for those that stay. When firms make high profits, new firms tend to enter, which pushes the price down. This entry and exit is part of what Lesson 8 calls competition.",
      "Some costs have already been spent and can’t be recovered, such as money paid for a sign with the shop’s name. These are **sunk costs**. Good decisions ignore them: they are gone whatever you choose next. Many people find this hard in practice."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Never sell below average cost.","For a decision about one more unit, compare the price with the **marginal** cost. Average cost includes fixed costs that don’t change."],["A firm making a loss should close at once.","In the short run, staying open is better if revenue covers variable costs."],["Accounting profit shows whether a business is worth running.","Economic profit also counts what the owner gives up, such as a salary elsewhere."],["Zero economic profit means the firm is failing.","It means the owner earns as much as in their next best choice."],["Producing more always lowers the cost per unit.","Average cost often falls at first, then rises as fixed inputs become crowded."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["total-revenue","fixed-cost","variable-cost","average-cost","marginal-cost","profit","economic-profit","opportunity-cost"]}
    ]}
   ],
   try:[
    {id:"e2u14-l7-x1", after:1, type:"sort", q:"For a small bus company, is each cost **fixed** or **variable** in the short run?", buckets:["Fixed","Variable"], items:[
      {t:"Monthly payments on the loan for its buses", b:0, why:"The payment is the same however many trips run."},
      {t:"Diesel", b:1, why:"More trips use more fuel."},
      {t:"The yearly operating license", b:0, why:"It costs the same whatever the number of trips."},
      {t:"Drivers paid by the hour", b:1, why:"More trips need more driver hours."},
      {t:"Tire wear and repairs", b:1, why:"More kilometers mean more wear."},
      {t:"Rent for the depot where buses are parked", b:0, why:"The rent doesn’t change with the number of trips."}
    ]},
    {id:"e2u14-l7-x2", after:1, type:"number", q:"A print shop has a fixed cost of 2,000 euros a month. Its variable cost is 1 euro per poster. This month it prints 3,000 posters and sells them at 2 euros each. What is its **profit** for the month, in euros?", answer:1000, tol:0, unit:"euros", why:"Revenue: 2 × 3,000 = 6,000. Total cost: 2,000 + 1 × 3,000 = 5,000. Profit = 6,000 − 5,000 = **1,000 euros**.", wrongs:[
      {v:3000, tol:0, why:"3,000 is revenue minus variable cost only. Subtract the fixed cost too."},
      {v:6000, tol:0, why:"6,000 is the revenue. Profit is revenue minus total cost."},
      {v:4000, tol:0, why:"4,000 is revenue minus fixed cost only. Subtract the variable cost of 3,000 too."}
    ], hint2:"Profit = revenue − (fixed cost + variable cost)."},
    {id:"e2u14-l7-x3", after:2, type:"number", q:"A furniture workshop’s total cost is 52,000 pesos for 10 tables a week and 57,500 pesos for 11 tables. What is the **marginal cost** of the 11th table, in pesos?", answer:5500, tol:0, unit:"pesos", why:"Marginal cost = the change in total cost = 57,500 − 52,000 = **5,500 pesos**.", wrongs:[
      {v:5227, tol:1, why:"5,227 is the average cost of 11 tables (57,500 ÷ 11). Marginal cost is the **extra** cost of the 11th."},
      {v:5200, tol:0, why:"5,200 is the average cost of 10 tables (52,000 ÷ 10). Use the change in total cost."},
      {v:57500, tol:0, why:"57,500 is the total cost of 11 tables. Subtract the cost of 10."}
    ], hint2:"Subtract the total cost of 10 tables from the total cost of 11."},
    {id:"e2u14-l7-x4", after:2, type:"mcq", q:"A firm sells each unit for 20. The marginal cost of its 50th unit is 15, and of its 51st unit is 24. How many units should it produce to make the most profit?", options:[
      {t:"50", ok:true, why:"Right. The 50th unit adds 20 to revenue and 15 to cost, so it raises profit. The 51st adds 20 but costs 24, so it would lower profit."},
      {t:"51", why:"The 51st unit costs 24 extra but brings in only 20, so it reduces profit by 4."},
      {t:"As many as possible", why:"Once marginal cost is above the price, each extra unit reduces profit."},
      {t:"It can’t be decided without the fixed cost", why:"Fixed cost doesn’t change with output, so it doesn’t affect this decision."}
    ]},
    {id:"e2u14-l7-x5", after:3, type:"number", q:"Amira runs a café. Revenue: 90,000. Explicit costs: 60,000. She could earn 35,000 working for another café, and her savings in the business could earn 2,000 elsewhere. What is her **economic** profit? (Same currency throughout.)", answer:-7000, tol:0, unit:"", why:"Accounting profit: 90,000 − 60,000 = 30,000. Implicit costs: 35,000 + 2,000 = 37,000. Economic profit = 30,000 − 37,000 = **−7,000**. On paper she makes a profit, but she would be 7,000 better off taking the job.", wrongs:[
      {v:30000, tol:0, why:"30,000 is the accounting profit. Economic profit also subtracts the 37,000 of implicit costs."},
      {v:-5000, tol:0, why:"−5,000 leaves out the 2,000 her savings could earn. Include both implicit costs."},
      {v:7000, tol:0, why:"The sign is wrong: her implicit costs (37,000) are larger than her accounting profit (30,000), so the result is negative."}
    ], hint2:"Accounting profit − (forgone salary + forgone return on savings)."},
    {id:"e2u14-l7-x6", after:4, type:"explain", q:"A hotel in a beach town is losing money in the quiet season, yet it stays open. Its owner says it would lose even more if it closed. Explain how that can be true.", size:"3–4 sentences", prompt:"Some of the hotel’s costs are fixed…", model:"Some of the hotel’s costs are fixed: loan payments and insurance must be paid even if it closes. In the short run, the question is whether staying open covers the variable costs, such as cleaning staff, laundry and energy. If guests bring in more than those variable costs, the extra helps pay part of the fixed costs. So the loss from staying open is smaller than the loss from closing, which would be all the fixed costs.", points:["Separates fixed and variable costs","Says staying open makes sense if revenue covers variable costs","Explains that the extra money pays part of the fixed costs","Compares the loss from opening with the loss from closing"]}
   ],
   apply:{
    intro:"Look at costs and profit in a business you know. Use invented or rough numbers. Don’t ask anyone for private financial details. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Fixed or variable?", how:[
       "Choose a business you see often: a food stall, a hair salon, a bus company, a small online shop.",
       "List at least six of its costs, and label each fixed or variable in the short run.",
       "Name one cost that might be fixed in the short run but variable in the long run, and explain."
     ], write:"The business… Costs: fixed… variable… One that changes in the long run, and why…"},
     {t:"Build a tiny cost table", how:[
       "Invent a small business: for example, baking cakes to sell at a school fair.",
       "Choose a fixed cost and the extra cost of each batch, rising after a few batches. Choose a price.",
       "Make a table with batches, total cost, total revenue and profit. Find the most profitable number of batches using the one-more-unit rule, and check it with the profit column."
     ], write:"My invented business… Fixed cost… Extra cost of each batch… Price… Table… Best number of batches…"},
     {t:"Spot a sunk cost", how:[
       "Think of a time when you or someone you know kept doing something because of money already spent: a course, a ticket, a gym membership, a repair.",
       "Write what the sunk cost was, and what the decision should have been based on instead.",
       "Note whether the choice would change if you ignored the sunk cost."
     ], write:"The situation… The sunk cost… What should have mattered… Would the choice change?"}
    ],
    proof:"Notes with one real business’s costs, sorted into fixed and variable. You also have an invented cost table with its most profitable output, and one example of a sunk cost."
   },
   read:[
    {book:"osecon", where:"Chapter 7, Section 7.1 “Explicit and Implicit Costs, and Accounting and Economic Profit” and Section 7.3 “Costs in the Short Run”", note:"The textbook adds graphs of average and marginal cost curves."},
    {book:"osecon", where:"Chapter 8, Section 8.2 “How Perfectly Competitive Firms Make Output Decisions”", note:"Optional: the one-more-unit rule with graphs, and the shutdown point."}
   ]
  },
  /* ===================== LESSON 8 · Market structures and competition law ===================== */
  {id:"e2u14-l8", title:"Market structures and competition law", minutes:90,
   hook:{q:"In July 2016, the European Commission found that five truck makers had run a cartel from 1997 to 2011. It set fines of almost 3 billion euros in total. One of the five paid no fine at all. Why?", options:["It was too small to fine","It was the first to tell the Commission about the cartel","It was based outside Europe","It had already lowered its prices"], answer:1, reveal:"**It reported the cartel first.** MAN revealed the cartel and received full immunity under the Commission’s leniency program. The other four were fined about 2.93 billion euros in total. They had agreed on list prices, and on when to pass on the cost of new emission technology. Rewarding the first firm to confess is one way competition authorities break cartels. This lesson explains why firms are tempted to cooperate instead of competing, and how the law responds."},
   goals:[
     "Compare perfect competition, monopolistic competition, oligopoly and monopoly",
     "Explain barriers to entry, and why a monopoly charges a higher price and sells less",
     "Explain why firms in an oligopoly are tempted to form a cartel, and why cartels break down",
     "Describe the three main jobs of competition law and give examples from several regions"
   ],
   learn:[
    {h:"Four market structures", body:[
      {lead:"Think of a street of vegetable stalls, a town’s hair salons, three mobile networks and one water company. Each faces a very different kind of competition."},
      "Economists group markets by **structure**: how many sellers there are, how similar their products are, and how easy it is for new firms to enter. Structure decides how much **market power** a seller has: power to raise its price without losing all its customers.",
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="e2u14-l8-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text class="s" x="170" y="18" text-anchor="middle">Many sellers, little market power</text><rect class="d-sage" x="40" y="30" width="286" height="64" rx="10" stroke-width="2"/><text x="56" y="57">Perfect competition</text><text class="s" x="56" y="78">Many sellers, identical goods</text><rect class="d-lup" x="40" y="116" width="286" height="64" rx="10" stroke-width="2"/><text x="56" y="143">Monopolistic competition</text><text class="s" x="56" y="164">Many sellers, different goods</text><rect class="d-gold" x="40" y="202" width="286" height="64" rx="10" stroke-width="2"/><text x="56" y="229">Oligopoly</text><text class="s" x="56" y="250">A few big sellers</text><rect class="d-rose" x="40" y="288" width="286" height="64" rx="10" stroke-width="2"/><text x="56" y="315">Monopoly</text><text class="s" x="56" y="336">One seller, no close substitute</text><path class="d-ink" d="M22 34 L22 360" fill="none" stroke-width="2" marker-end="url(#e2u14-l8-a)"/><text class="s" x="170" y="388" text-anchor="middle">One seller, most market power</text></svg>', alt:"Four colored boxes in a column, with a long arrow down the left side. From the top: perfect competition, with many sellers of identical goods. Monopolistic competition, with many sellers of different goods. Oligopoly, with a few big sellers. Monopoly, with one seller and no close substitute. The label at the top says many sellers, little market power; at the bottom, one seller, most market power.", cap:"From many sellers to one: market power grows down the spectrum."},
      {table:[["Structure","Sellers and products","Entry","Examples (often close to it)"],["Perfect competition","Many sellers, identical products","Easy","Wheat, rice or fish sold in big markets"],["Monopolistic competition","Many sellers, different products","Fairly easy","Restaurants, hair salons, clothing brands"],["Oligopoly","A few large sellers","Hard","Airlines on a route, mobile networks, car makers"],["Monopoly","One seller, no close substitute","Blocked","A local water supply, a patented medicine"]]},
      "These are models. Few real markets fit one exactly, and a market can move along the spectrum as firms enter, merge or leave. The examples are typical, not true everywhere: a country may have five mobile networks or one."
    ]},
    {h:"Perfect competition: no power over price", body:[
      "In [[perfect-competition|perfect competition]], many small sellers offer identical products, buyers know the prices, and firms can enter and leave easily. No single seller can change the market price. If a rice farmer asks for more than the market price, buyers go to the next farmer. Economists say such sellers are **price takers**.",
      "A price taker’s only choice is how much to produce. As Lesson 7 showed, it produces up to the point where marginal cost reaches the price.",
      "Competition also works over time. If rice farmers make a high economic profit, new farmers enter. Supply shifts right and the price falls. If farmers make losses, some leave, and the price rises. In the long run, entry and exit push economic profit toward **zero**: farmers earn just enough to stay, as Lesson 7 explained.",
      "Economists value this model because, if nothing else goes wrong, it produces as much as buyers value more than its cost, at the lowest possible cost. Real markets come close when products are similar and sellers many. The later lessons show what else can go wrong."
    ]},
    {h:"Monopoly: one seller and barriers to entry", body:[
      "A [[monopoly]] is a market with one seller of a product that has no close substitute. A monopoly can last only if something keeps rivals out. Economists call these [[barriers-to-entry|barriers to entry]].",
      {list:[
        "**Legal barriers.** A patent gives an inventor the sole right to sell an invention for a limited time, often 20 years. Governments also grant licenses and exclusive rights.",
        "**Control of a key resource**, such as the only mine of a mineral in a region.",
        "**Economies of scale.** Some industries have huge fixed costs, like water pipes or power lines. One firm can serve the whole market more cheaply than two firms building two networks. This is a **natural monopoly**, often owned or regulated by government.",
        "**Network effects.** Some products become more useful as more people use them, such as a payment app or a social network. Once one is large, newcomers find it hard to attract users."
      ]},
      "A monopolist is a **price maker**: it chooses its price. But it can’t escape the law of demand. A higher price means fewer sales. So it looks for the price that brings the most profit.",
      {ex:"Invented: a firm makes a patented medicine at a cost of 4 per pack (no fixed cost, for simplicity).\n\nPrice   Packs sold   Profit = (price − 4) × packs\n6       100          200\n8        80          320\n10       60          360   (most profit)\n12       40          320\n\nThe monopoly chooses 10 and sells 60 packs.\nIf many firms competed, the price would fall toward the\ncost of 4, and 120 packs would be sold.", label:"Worked example: a monopoly’s choice", mono:true},
      "So, compared with competition, a monopoly usually charges a **higher price** and sells a **smaller quantity**. Some people who would pay more than the cost go without. That lost trade is a [[deadweight-loss|deadweight loss]].",
      "Patents show that this isn’t always simple. A patent creates a temporary monopoly **on purpose**, to reward invention. Without it, a drug that cost billions to develop could be copied cheaply, and firms might invest less. How long and how strong patents should be is a lasting debate."
    ]},
    {h:"Monopolistic competition and oligopoly", body:[
      "Most markets are in between.",
      "In [[monopolistic-competition|monopolistic competition]], many firms sell products that are similar but not identical. Each café has its own location, menu and style. That difference gives each one a little power: a café can charge slightly more than the one down the street and keep loyal customers. But entry is fairly easy. If cafés make high profits, new ones open, and profits fall again. Firms here compete through **product differences**, location, service and advertising, as well as price.",
      "In an [[oligopoly]], a few large firms supply most of the market. Each must think about how the others will react. If one airline cuts its fare on a route, the others may follow, and nobody gains. This creates a temptation: the firms could make more profit if they all kept prices high.",
      "A [[cartel]] is a group of firms that agree to fix prices, share out customers or limit output. Cartels hurt buyers, but they are also unstable. Each member can gain by secretly breaking the deal.",
      {table:[["Your choice","Rival keeps price high","Rival cuts price"],["You keep price high","Both earn 10","You earn 2, rival earns 14"],["You cut price","You earn 14, rival earns 2","Both earn 5"]]},
      {ex:"Two firms, invented profits in millions.\n\nWhatever the rival does, each firm earns more by cutting its price:\n14 instead of 10 if the rival keeps its price high;\n5 instead of 2 if the rival cuts.\n\nSo both cut, and both earn 5, although both keeping prices high would give each 10. This pattern is called a **prisoner’s dilemma**. It explains why cartels are tempting and why they keep breaking down. Leniency programs make it worse for cartel members: the first to confess goes free.", label:"Worked example: the cartel’s dilemma"},
      {key:"More sellers and easier entry mean less market power. Firms with power can raise prices above costs, and firms in an oligopoly are tempted to collude."}
    ]},
    {h:"Competition law around the world", body:[
      "[[competition-law|Competition law]] (called antitrust law in the United States) protects competition. Most systems have three main jobs:",
      {ol:[
        "**Ban cartels**: agreements between competitors to fix prices, share markets or rig bids.",
        "**Stop abuse of a dominant position**: a very large firm using its power to shut out rivals or exploit customers.",
        "**Review mergers**: check whether two firms joining together would reduce competition too much, and block or change the deal if so."
      ]},
      {table:[["Place","Main law (year)","Who enforces it"],["United States","Sherman Act (1890); Clayton Act (1914)","Department of Justice; Federal Trade Commission"],["European Union","Articles 101 and 102 of the Treaty on the Functioning of the EU","European Commission and national authorities"],["Japan","Antimonopoly Act (1947)","Japan Fair Trade Commission"],["India","Competition Act (2002)","Competition Commission of India (from 2003)"],["South Africa","Competition Act (1998)","Competition Commission and Competition Tribunal"],["Brazil","Law 12,529 (2011)","CADE, the Administrative Council for Economic Defense"],["China","Anti-Monopoly Law (2007, in force 2008; amended 2022)","State Administration for Market Regulation"]]},
      "Two European cases show the first two jobs. In the **truck cartel** (decision of July 2016), five makers had coordinated prices from 1997 to 2011. Four of them were fined about 2.93 billion euros in total; MAN, which revealed the cartel, paid nothing. In **Google Shopping**, the Commission found in 2017 that Google had favored its own shopping comparison service in its search results. It fined the company about 2.4 billion euros. In September 2024, the EU Court of Justice upheld the decision.",
      "The goals of competition law differ between countries. Many authorities focus mainly on **consumers**: prices, quality and choice. South Africa’s Competition Act also lists wider aims. They include jobs and fair chances for small firms. They also include a wider spread of ownership, especially for people who were disadvantaged under apartheid. Whether competition law should pursue such wider goals is debated."
    ]},
    {h:"Debates about market power", body:[
      "Economists and lawyers disagree on several questions.",
      {list:[
        "**Is big always bad?** Large firms can have lower costs and fund research. Critics reply that size can also bring power over prices, workers and politics.",
        "**Digital platforms.** Network effects make some platforms very large. Some argue for new rules, such as the EU’s Digital Markets Act (2022). Others worry that strict rules could slow innovation.",
        "**Which goals?** Should the law look only at prices for consumers, or also at wages, small businesses, privacy and democracy?"
      ]},
      "These are partly questions about evidence and partly about values. The {{market-structures}} Codex entry has more."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A monopoly can charge any price it likes.","It still faces the law of demand: a higher price means fewer sales."],["Big firms are always monopolies.","A big firm can face strong competition. Monopoly is about a lack of close substitutes and rivals."],["Competition law bans big firms.","It bans cartels and the **abuse** of dominance, and reviews mergers. Being large is not illegal."],["Cartels are stable because members all gain.","Each member gains by cheating, so cartels tend to break down, especially with leniency programs."],["Every monopoly is harmful.","Patents create short-term monopolies on purpose, to reward new ideas. And a regulated natural monopoly may be the cheapest way to supply water or power."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["perfect-competition","monopolistic-competition","oligopoly","monopoly","barriers-to-entry","cartel","competition-law","deadweight-loss"]}
    ]}
   ],
   try:[
    {id:"e2u14-l8-x1", after:0, type:"match", q:"Match each market to the structure it is closest to.", pairs:[
      ["Hundreds of farmers selling the same grade of wheat at a big exchange","Perfect competition","Many sellers, identical product, no power over price."],
      ["A city’s many hair salons, each with its own style","Monopolistic competition","Many sellers with products that differ a little."],
      ["Three airlines that fly most routes in a country","Oligopoly","A few large sellers who watch each other."],
      ["The only company allowed to supply piped water to a town","Monopoly","One seller, no close substitute, entry blocked."]
    ]},
    {id:"e2u14-l8-x2", after:2, type:"sort", q:"Is each one a **barrier to entry** for new firms, or **not a barrier**?", buckets:["Barrier to entry","Not a barrier"], items:[
      {t:"A 20-year patent on a new battery design", b:0, why:"A legal barrier: others can’t sell the design."},
      {t:"A power grid that would cost billions to duplicate", b:0, why:"Huge fixed costs create a natural monopoly."},
      {t:"A messaging app that all your friends already use", b:0, why:"Network effects make it hard for a new app to attract users."},
      {t:"Many shops selling the same goods on one street", b:1, why:"That shows easy entry, not a barrier."},
      {t:"A license that only the government can grant, to one firm", b:0, why:"A legal barrier: only one firm may operate."},
      {t:"Customers who compare prices online easily", b:1, why:"Easy price comparison helps new sellers compete."}
    ]},
    {id:"e2u14-l8-x3", after:2, type:"number", q:"A monopoly makes a product at a cost of 5 per unit. At a price of 9 it sells 50 units; at 11 it sells 40; at 13 it sells 25. Which price gives the most profit?", answer:11, tol:0, unit:"", why:"Profit = (price − 5) × units. At 9: 4 × 50 = 200. At 11: 6 × 40 = 240. At 13: 8 × 25 = 200. The best price is **11**.", wrongs:[
      {v:13, tol:0, why:"13 gives the highest profit per unit (8), but sales fall to 25: 8 × 25 = 200, less than 240."},
      {v:9, tol:0, why:"9 sells the most units, but profit is only 4 × 50 = 200."},
      {v:240, tol:0, why:"240 is the highest profit. The question asks for the **price** that gives it."}
    ], hint2:"Work out (price − cost) × units for each price."},
    {id:"e2u14-l8-x4", after:3, type:"mcq", q:"Use the cartel table in the lesson. Why does each firm cut its price, even though both would earn more by keeping prices high?", options:[
      {t:"Whatever the rival does, cutting earns more for that firm", ok:true, why:"Right. 14 beats 10, and 5 beats 2. Each firm’s own best choice leads both to the worse outcome: the prisoner’s dilemma."},
      {t:"Firms prefer low prices to help consumers", why:"In this model firms care about profit. They cut prices because it pays for each one."},
      {t:"The law forces them to cut prices", why:"The law bans agreements to fix prices, but this table shows the pressure to cut even without the law."},
      {t:"Cutting prices always raises profit for both firms", why:"If both cut, each earns 5, less than the 10 each would earn by both keeping prices high."}
    ]},
    {id:"e2u14-l8-x5", after:4, type:"sort", q:"Which job of competition law does each case belong to?", buckets:["Banning cartels","Stopping abuse of dominance","Reviewing mergers"], items:[
      {t:"Truck makers agree on list prices for 14 years", b:0, why:"An agreement among competitors to coordinate prices."},
      {t:"A dominant search engine favors its own shopping service over rivals’", b:1, why:"A dominant firm using its power to disadvantage rivals: the Google Shopping case."},
      {t:"The two largest cement makers in a country want to join together", b:2, why:"Authorities review whether the merger would reduce competition too much."},
      {t:"Builders secretly agree who will win each public tender", b:0, why:"Bid rigging is a kind of cartel."},
      {t:"A dominant firm refuses to supply a key input to rivals to push them out", b:1, why:"A possible abuse of a dominant position."}
    ]},
    {id:"e2u14-l8-x6", after:5, type:"explain", q:"Why does a monopoly usually charge a higher price and sell less than a competitive market would? Use the medicine example or your own.", size:"3–4 sentences", prompt:"A monopoly faces…", model:"A monopoly faces the whole demand curve, so it chooses the price that gives the most profit. Raising the price above cost brings more profit per unit but fewer sales, and the best balance is a price well above cost. In the medicine example, it charges 10 and sells 60 packs, while competition would push the price down toward the cost of 4, with 120 packs sold. Rivals can’t enter to undercut it because of barriers such as a patent.", points:["Says the monopoly chooses its price on the demand curve","Explains the trade-off between price per unit and units sold","Compares with competition pushing price toward cost","Mentions a barrier to entry that stops rivals undercutting"]}
   ],
   apply:{
    intro:"Look at the market structures around you. No spending is needed. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Place five markets on the spectrum", how:[
       "Choose five markets you use. For example: vegetables, phone service, power, haircuts and a video app.",
       "For each, estimate the number of sellers near you, how different their products are, and how easy entry is.",
       "Place each one on the spectrum from perfect competition to monopoly, and give one reason."
     ], write:"Market 1… sellers… products… entry… place on the spectrum… (five markets)"},
     {t:"Find your competition authority", how:[
       "Find the competition authority for your country or region (if there is one) on its official website.",
       "Note the name of the law it enforces and the year it was passed.",
       "Find one recent decision or press release and write which of the three jobs it shows: cartels, abuse of dominance or mergers."
     ], write:"Authority… Law and year… One recent case, its date and which job it shows…"},
     {t:"Spot product differences", how:[
       "Choose a market with many sellers, such as cafés, phone cases or bakeries.",
       "List three ways sellers make their product different from rivals: place, quality, style, service, brand.",
       "Say whether you think these differences let them charge more, and how much."
     ], write:"The market… Three ways sellers differ… Can they charge more?"}
    ],
    proof:"Notes with five markets placed on the spectrum, with reasons. You also have your competition authority and one of its recent cases, and three ways sellers differ in one market."
   },
   read:[
    {book:"osecon", where:"Chapter 8, Section 8.1 “Perfect Competition and Why It Matters”, Chapter 9, Section 9.1 “How Monopolies Form: Barriers to Entry” and Chapter 10, Sections 10.1 “Monopolistic Competition” and 10.2 “Oligopoly”", note:"The four structures with graphs. Section 10.2 explains the prisoner’s dilemma in more detail."},
    {book:"osecon", where:"Chapter 11, Section 11.1 “Corporate Mergers” and Section 11.2 “Regulating Anticompetitive Behavior”", note:"Competition law from the US point of view."}
   ]
  },
  /* ===================== LESSON 9 · Labor markets and wages ===================== */
  {id:"e2u14-l9", title:"Labor markets: why wages differ", minutes:85,
   hook:{q:"A review of studies from 139 countries asked how much one more year of schooling raises a person’s earnings, on average. What did it find?", options:["About 1%","About 9%","About 25%","About 50%"], answer:1, reveal:"**About 9% a year**, according to George Psacharopoulos and Harry Patrinos (2018), who reviewed more than 1,000 estimates. Returns were higher for women than for men, and higher in low-income countries. Economists explain this with the idea of human capital: skills that make workers more productive. But skills are only one reason wages differ. This lesson treats work as a market and looks at the others too: unpleasant jobs, bargaining power and discrimination."},
   goals:[
     "Explain labor demand and labor supply, and why labor demand is a derived demand",
     "Calculate whether hiring one more worker pays, using the value of what the worker adds",
     "Explain four reasons why pay differs: skills, job conditions, power to bargain, and bias",
     "Describe what field experiments show about discrimination in hiring"
   ],
   learn:[
    {h:"Work as a market", body:[
      {lead:"In a labor market, the roles are reversed from the markets you have seen so far. Workers sell, employers buy, and the price is the wage."},
      "**Labor supply** is how many hours people are willing to work at each wage. **Labor demand** is how many workers, or hours, employers want to hire at each wage. Where they meet, we get an equilibrium wage and level of employment, just as in Lesson 3.",
      "There is one important difference. Employers don’t want workers for their own sake. They want them to produce goods and services that customers buy. So the demand for labor is a **derived demand**: it comes from the demand for the product. If people buy more health care, hospitals want more nurses. If people stop buying printed newspapers, printers want fewer workers.",
      "How many workers will an employer hire? Thinking at the margin again: hire one more worker if the value of what that worker adds is at least as much as the wage.",
      {ex:"A tea estate pays pickers 600 rupees a day.\n\nHiring a 20th picker adds 14 kg of tea a day.\nThe estate sells tea at 50 rupees a kg.\nValue added: 14 × 50 = 700 rupees  (more than 600: hire)\n\nA 21st picker adds 11 kg, because the best bushes\nare already covered.\nValue added: 11 × 50 = 550 rupees  (less than 600: don’t hire)\n\nIf the tea price rose to 60 rupees a kg, the 21st picker would\nadd 660 rupees. Then the estate would hire one more.\nThat is derived demand.", label:"Worked example: should we hire one more? (invented)", mono:true},
      {key:"Employers hire up to the point where one more worker would add less value than the wage. Labor demand comes from the demand for what workers produce."}
    ]},
    {h:"What shifts labor demand and labor supply", body:[
      "The shifters follow the same logic as Lessons 1 and 2.",
      {table:[["Labor demand shifts right when…","Labor supply shifts right when…"],["Demand for the product rises","The population of working age grows"],["Workers become more productive (better tools, training)","More people gain the needed skills or license"],["The product’s price rises","Immigration adds workers"],["A machine that helps workers becomes cheaper","Other jobs open to these workers pay less"]]},
      "Technology can work in either direction. A new tool can make each worker more productive and raise labor demand. Or it can replace workers in some tasks, and lower demand for those tasks. The Sociology units discussed [[automation]] from the workers’ side.",
      {fig:'<svg viewBox="0 0 340 330"><path class="d-ink" d="M50 26 V250 H326" fill="none" stroke-width="2"/><text x="54" y="18">Wage</text><text x="326" y="270" text-anchor="end">Number of workers</text><path class="d-rose" d="M70 50 L300 240" fill="none" stroke-width="3"/><path class="d-sage" d="M70 240 L260 50" fill="none" stroke-width="3"/><path class="d-sage" d="M130 240 L320 50" fill="none" stroke-width="3" stroke-dasharray="7 4"/><circle class="d-inkf" cx="174.0" cy="136.0" r="5"/><circle class="d-inkf" cx="206.9" cy="163.1" r="5"/><text x="306" y="244">D</text><text x="244" y="46">S1</text><text x="318" y="46" text-anchor="end">S2</text><text x="160" y="120" text-anchor="end">E1</text><text x="214" y="178">E2</text><text class="s" x="56" y="296">More people train: supply moves right</text><text class="s" x="56" y="314">(S1 to S2), and the wage tends to fall.</text></svg>', alt:"A labor market graph with wage going up and number of workers going across. A demand line D slopes down. A supply line S1 slopes up and crosses D at E1. A dashed supply line S2 lies to the right of S1 and crosses D at E2, lower and further right. The note says when more people train, supply moves right from S1 to S2, and the wage tends to fall.", cap:"If many more people train for a skill, supply shifts right and the wage for that skill tends to fall, unless demand grows too."},
      "This is why the reward for a skill can change over time. If many more people train as, say, software testers, the wage for that skill tends to fall, unless demand for testing grows faster."
    ]},
    {h:"Human capital and compensating differentials", body:[
      "Why does a surgeon earn more than a cleaner in most places? Several reasons work together.",
      "**Human capital.** [[human-capital|Human capital]] is the skills, knowledge and health that make a person more productive. People build it through school, training and experience. Employers pay more for workers who add more value. The review in the hook covered 139 countries. It found that one more year of school raised earnings by about 9% on average. This is an average across many studies. Schooling may also stand for other things, such as ability or family background. Researchers try to separate these out.",
      {ex:"Lerato can take a one-year welding course instead of working.\n\nCost: fees of 20,000 rand + 60,000 rand of wages given up = 80,000 rand.\nGain: 15,000 rand more a year for about 30 years of work.\n\nSimple payback: 80,000 ÷ 15,000 = about 5.3 years.\nAfter that, the extra pay is a gain.\n(Unit 9 explained why money later is worth less than money now,\nso economists would also discount the future gains.)", label:"Worked example: training as an investment (invented)", mono:true},
      "**Compensating differentials.** Some jobs are dangerous, dirty, lonely or at night. To attract workers, they usually need to pay more than other jobs that need the same skills. This extra pay is a [[compensating-differential|compensating differential]]. Adam Smith described the idea in *The Wealth of Nations* in 1776. Examples include pay for offshore oil work, night shifts or work far from home.",
      "It also works the other way. Jobs that are pleasant, secure or meaningful can attract workers at a lower wage."
    ]},
    {h:"Bargaining power: employers, unions and rules", body:[
      "In a perfectly competitive labor market, no single employer or worker can set the wage. Real labor markets often have power on one side or the other.",
      {list:[
        "**Employer power.** In Lesson 6 you met [[monopsony]]: an employer with power to set wages, often because workers have few other jobs nearby or find changing jobs costly. It can pay less than a competitive wage.",
        "**Worker power.** A trade union represents a group of workers and bargains with employers for all of them. This is **collective bargaining**. Unions can raise wages and improve conditions for their members. Critics argue that, if unions push wages too high, employers may hire fewer people. Supporters reply that unions can balance employer power and give workers a voice.",
        "**Rules.** Minimum wages (Lesson 6), rules on hours and safety, and anti-discrimination laws also shape wages."
      ]},
      "How much each of these matters differs a great deal between countries. In some countries most workers are covered by collective agreements; in others few are. OpenStax’s Chapter 14 covers unions and the case of a union facing one large employer (“bilateral monopoly”)."
    ]},
    {h:"Discrimination", body:[
      "Wages can also differ because of **discrimination**. This means treating people differently because of their group, not their work. The group may be gender, race, ethnicity, religion, age or disability. The Sociology units explained [[discrimination]] and the [[gender-pay-gap|gender pay gap]] in detail.",
      "Economists try to measure it in two main ways.",
      {list:[
        "**Comparing wages, then explaining what they can.** Researchers compare average wages between groups. Then they ask how much of the gap is explained by measured differences: hours, experience, field of study, kind of job. The part that remains **unexplained** may include discrimination, but also things the data miss. And some “explained” parts, such as women being steered into lower-paid fields, may themselves reflect unequal treatment ([[occupational-segregation|occupational segregation]]).",
        "**Field experiments.** Researchers send employers matching job applications. They differ only in a name that suggests the applicant’s group. A well-known US study was by Bertrand and Mullainathan (*American Economic Review*, 2004). Some résumés had names common among white Americans. Others were the same but had names common among Black Americans. The first group got about 50% more callbacks. Similar experiments in many countries have found gaps against various groups."
      ]},
      "Economists disagree about how much discrimination explains overall pay gaps today and about the best remedies. But field experiments show clearly that it happens in hiring."
    ]},
    {h:"Common misconceptions", body:[
      "One more idea helps you read wage news: wages are a price, so they respond to both demand and supply. A high wage can come from scarce skills, from a hard job, from bargaining power or from rules, and often from several at once.",
      {table:[["Misconception","Closer to the truth"],["Wages simply reflect how hard people work.","Pay also depends on demand and supply for each skill and on job conditions. Power, rules and sometimes bias matter too."],["Employers hire as many workers as they can afford.","They hire while one more worker adds at least as much value as the wage."],["More education always pays the same everywhere.","Returns differ by country, field and time, and change with supply and demand for skills."],["An unexplained pay gap proves discrimination.","It may include discrimination, and also things the data miss. Field experiments test for bias more directly."],["Unions only raise wages and never affect jobs.","Their effect on employment is debated and depends on the setting, including employer power."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["human-capital","compensating-differential","monopsony","minimum-wage","discrimination","gender-pay-gap","occupational-segregation","automation"]}
    ]}
   ],
   try:[
    {id:"e2u14-l9-x1", after:0, type:"number", q:"A bakery pays an assistant 80 euros a day. Hiring one more assistant would let it sell 30 more loaves a day at 2.50 euros each, using flour and energy that cost 0.50 euros a loaf. What is the extra value (after those costs) that the assistant would add each day, in euros?", answer:60, tol:0, unit:"euros", why:"Each extra loaf adds 2.50 − 0.50 = 2.00 euros. 30 loaves × 2.00 = **60 euros a day**. That is less than the 80-euro wage, so hiring this assistant wouldn’t pay.", wrongs:[
      {v:75, tol:0, why:"75 is 30 × 2.50, the extra revenue. Subtract the 0.50 a loaf for flour and energy."},
      {v:-20, tol:0, why:"−20 is the value added minus the wage (60 − 80). The question asks only for the value added."},
      {v:15, tol:0, why:"15 is 30 × 0.50, the extra ingredient cost. The value added is what remains after it."}
    ], hint2:"(Price − ingredient cost per loaf) × extra loaves."},
    {id:"e2u14-l9-x2", after:1, type:"sort", q:"Does each event shift the **demand** for nurses or the **supply** of nurses?", buckets:["Shifts demand for nurses","Shifts supply of nurses"], items:[
      {t:"The population ages and needs more health care", b:0, why:"Derived demand: more demand for care means more demand for nurses."},
      {t:"Nursing schools double their places", b:1, why:"More trained nurses at every wage."},
      {t:"Many nurses move abroad for higher pay", b:1, why:"Fewer nurses are available at every local wage."},
      {t:"Hospitals get new monitors that let each nurse care for more patients safely", b:0, why:"Productivity changes how many nurses hospitals want (it could raise or lower demand)."},
      {t:"Other jobs for people with nursing degrees start paying much more", b:1, why:"Nurses can choose other work, so fewer offer nursing at each wage."}
    ]},
    {id:"e2u14-l9-x3", after:2, type:"match", q:"Match each pay difference to the main reason for it.", pairs:[
      ["A deep-sea diver earns more than a swimming coach with similar training","Compensating differential","The job is dangerous, so it pays extra."],
      ["An engineer earns more after a master’s degree","Human capital","More skills make the worker more productive."],
      ["Workers in a town’s only factory earn less than similar workers in a big city","Employer power (monopsony)","With few other jobs nearby, the employer can pay less."],
      ["Identical résumés get fewer callbacks when the name suggests a certain group","Discrimination","Treatment differs by group, not by the work."]
    ]},
    {id:"e2u14-l9-x4", after:2, type:"number", q:"Invented: a one-year coding course costs 3,000 dollars in fees, and Tomás would give up 12,000 dollars of wages while studying. Afterwards he expects to earn 5,000 dollars more each year. Ignoring discounting, after how many years of work does the extra pay cover the total cost?", answer:3, tol:0, unit:"years", why:"Total cost: 3,000 + 12,000 = 15,000 dollars. Years to cover it: 15,000 ÷ 5,000 = **3 years**.", wrongs:[
      {v:0.6, tol:0, why:"0.6 is 3,000 ÷ 5,000: you left out the 12,000 of wages given up. That is a real cost of studying."},
      {v:2.4, tol:0, why:"2.4 is 12,000 ÷ 5,000: you left out the fees. Add both costs."},
      {v:15000, tol:0, why:"15,000 is the total cost. Divide it by the yearly gain."}
    ], hint2:"(Fees + wages given up) ÷ extra pay per year."},
    {id:"e2u14-l9-x5", after:4, type:"spot", q:"A summary of research on pay gaps. Tap each sentence that is **wrong**.", ask:"wrong", parts:[
      {t:"Field experiments send matching applications that differ only in a name that suggests a group.", flag:false, why:"Correct: that is how such experiments work."},
      " ",
      {t:"Bertrand and Mullainathan (2004) found that the name made no difference to callbacks.", flag:true, why:"Wrong. Résumés with names common among white Americans got about 50% more callbacks."},
      " ",
      {t:"An unexplained part of a pay gap may include discrimination and things the data miss.", flag:false, why:"Correct: it is not proof on its own."},
      " ",
      {t:"Because some of a gap is explained by job type, none of it can involve unequal treatment.", flag:true, why:"Wrong. Differences in job type can themselves come from unfair treatment, such as steering women into lower-paid jobs (occupational segregation)."}
    ]},
    {id:"e2u14-l9-x6", after:5, type:"explain", q:"In many countries, care workers who look after older people are paid less than many office workers, although care work is hard and important. Use at least two ideas from this lesson to explain why.", size:"4–5 sentences", prompt:"One reason is…", model:"One reason is supply and demand for the skill: many people can enter care work with short training, so labor supply is large. Another is bargaining power: care workers are often spread across many small homes or agencies and few belong to unions, while some employers have power to set wages. Discrimination and occupational segregation may also play a part, because care work is mostly done by women and has long been undervalued. Importance to society isn’t the same as market value, which depends on what employers can and will pay.", points:["Uses supply and demand (for example, short training means large supply)","Uses bargaining power, unions or monopsony","Mentions discrimination or occupational segregation","Separates social importance from market wage"]}
   ],
   apply:{
    intro:"Look at labor markets you know. Don’t ask anyone their pay unless they are happy to share it, and don’t write down other people’s private details. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Explain one pay gap you know", how:[
       "Choose two jobs you know about, one paid more than the other. Use public pay figures from a job site or statistics office if you can, and note the source.",
       "Write which reasons from the lesson help explain the gap. Choose from skills, job conditions, bargaining power, rules and discrimination.",
       "Say which reason you think matters most, and what evidence would test your view."
     ], write:"Job 1 and job 2… Pay figures and source… Reasons… The main reason… Evidence that would test it…"},
     {t:"A training decision", how:[
       "Think of a course or training you have taken or are considering (or invent one).",
       "Write its costs: fees, wages or time given up.",
       "Estimate the gain each year and the simple payback time. Note what else matters besides money."
     ], write:"The course… Costs… Expected gain a year… Payback time… What else matters…"},
     {t:"Find a derived demand", how:[
       "Choose a job that is growing or shrinking where you live.",
       "Name the product or service whose demand drives it.",
       "Predict what would happen to wages in that job if the product’s demand doubled."
     ], write:"The job… The product behind it… My prediction…"}
    ],
    proof:"Notes that explain one real pay gap with reasons from the lesson. You also have a training decision with a payback time, and one example of derived demand."
   },
   read:[
    {book:"osecon", where:"Chapter 4, Section 4.1 “Demand and Supply at Work in Labor Markets”", note:"Labor supply and demand with examples."},
    {book:"osecon", where:"Chapter 14 “Labor Markets and Income”: Sections 14.1 “The Theory of Labor Markets”, 14.3 “Market Power on the Supply Side of Labor Markets: Unions” and 14.5 “Employment Discrimination”", note:"More detail on human capital, unions and discrimination, with mostly US data."}
   ]
  },
  /* ===================== LESSON 10 · Externalities and how to fix them ===================== */
  {id:"e2u14-l10", title:"Externalities: costs and benefits that fall on others", minutes:90,
   hook:{q:"In 1991, Sweden became one of the first countries to tax carbon dioxide from fossil fuels. At about what rate did the tax start, per tonne of CO₂?", options:["25 Swedish kronor","250 Swedish kronor","2,500 Swedish kronor","25,000 Swedish kronor"], answer:1, reveal:"**250 kronor** (about 23 euros) a tonne, according to the Swedish government. In 2026 the rate for coal and natural gas was 1,520 kronor (about 138 euros) a tonne. The idea is old. In 1920 the economist Arthur Pigou argued that a tax can make people pay for the harm their activity does to others. This lesson explains why markets produce too much of some things and too little of others, and the tools used to fix that."},
   goals:[
     "Explain negative and positive externalities with examples",
     "Show with numbers why a market with an externality produces the wrong quantity",
     "Compare four fixes: rules, Pigouvian taxes, cap and trade, and bargaining",
     "Calculate why tradable permits can cut pollution at a lower total cost"
   ],
   learn:[
    {h:"Costs and benefits that miss the price", body:[
      {lead:"A factory makes paint and sells it. Its waste flows into a river, and people downstream can no longer fish there. Nobody paid them for that harm."},
      "An [[externality]] is a cost or benefit of an activity that falls on people who are not the buyer or the seller. The price leaves it out.",
      {list:[
        "A **negative externality** is a cost to others. Examples are pollution, noise and traffic jams. Another is the overuse of medicines that kill bacteria, which helps bacteria resist them.",
        "A **positive externality** is a benefit to others. A vaccination also protects your neighbors. A new invention helps others build new things. A well-kept garden makes a street nicer."
      ]},
      "Externalities are one kind of [[market-failure|market failure]]: a case where a market, left alone, doesn’t produce the best result for society as a whole. International Studies, Unit 17 looks at the biggest one, climate change, from the side of international politics. Here we look at the economics.",
      {fig:'<svg viewBox="0 0 340 340"><defs><marker id="e2u14-l10-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M50 26 V260 H326" fill="none" stroke-width="2"/><text x="54" y="18">Price and cost</text><text x="326" y="282" text-anchor="end">Quantity</text><path class="d-rose" d="M70 50 L300 250" fill="none" stroke-width="3"/><path class="d-sage" d="M90 250 L300 70" fill="none" stroke-width="3"/><path class="d-gold" d="M60 200 L260 40" fill="none" stroke-width="3" stroke-dasharray="7 4"/><circle class="d-inkf" cx="195.8" cy="159.4" r="5"/><circle class="d-inkf" cx="155.1" cy="124.0" r="5"/><text x="205" y="164">Market</text><text x="110" y="118">Best</text><text x="306" y="254">D</text><text class="s" x="246" y="150">Private cost</text><text class="s" x="186" y="40">Full cost</text><path class="d-ink" d="M196 268 L196 262" fill="none" stroke-width="2"/><path class="d-ink" d="M150 268 L150 262" fill="none" stroke-width="2"/><text class="s" x="60" y="296">Buyers and sellers ignore the harm to</text><text class="s" x="60" y="314">others, so the market makes too much.</text></svg>', alt:"A graph with price and cost going up and quantity going across. A demand line D slopes down. A solid private cost line slopes up and crosses D at a point labeled market. A dashed full cost line lies above the private cost line and crosses D at a point labeled best, at a smaller quantity and higher price. The note says buyers and sellers ignore the harm to others, so the market makes too much.", cap:"With pollution, the full cost to society is above the private cost. The market makes more than the best amount."}
    ]},
    {h:"Why the market makes too much", body:[
      "Buyers and sellers decide by comparing their own benefits and costs. The seller’s cost doesn’t include the harm downstream. So, from society’s point of view, the price is too low and too much is made and bought.",
      "Economists separate two kinds of cost. The **private cost** is what the producer pays. The **full cost** to society (often called the social cost) is the private cost plus the harm to others.",
      {table:[["Unit (1,000 tonnes)","Value to buyers","Private cost","Full cost (harm of 10 added)"],["1st","60","30","40"],["2nd","55","33","43"],["3rd","50","36","46"],["4th","45","40","50"],["5th","40","45","55"]]},
      {ex:"The market: produce each unit while its value to buyers is at\nleast its private cost.\n4th unit: 45 ≥ 40, so it is made. 5th: 40 < 45, so it isn’t.\nMarket output = 4 units.\n\nThe best amount for society: produce while value is at least\nthe full cost.\n3rd unit: 50 ≥ 46, yes. 4th unit: 45 < 50, no.\nBest output = 3 units.\n\nThe 4th unit is worth 45 to buyers but costs society 50.\nMaking it loses 5 for society as a whole.", label:"Worked example: one unit too many (invented)", mono:true},
      "With a **positive** externality, the problem is the reverse. Buyers count only their own benefit, so they buy **too little**. For example, people may get fewer vaccinations than is best for everyone, because each person doesn’t count the protection given to others.",
      {key:"When a cost falls on others, the market makes too much. When a benefit goes to others, it makes too little."}
    ]},
    {h:"Fix 1 and Fix 2: rules and taxes", body:[
      "**Rules** (economists say “command and control”). The government sets limits: a maximum amount of a pollutant from each chimney, a required filter, a ban on a chemical. Rules are clear and easy to check. But they treat every firm the same, even when some could cut pollution much more cheaply than others. And once a firm meets the limit, it has no reason to cut further.",
      "**A [[pigouvian-tax|Pigouvian tax]]**, named after Arthur Pigou’s book *The Economics of Welfare* (1920), puts a price on the harm. If each unit causes harm of 10, a tax of 10 per unit makes sellers pay the full cost. In the example above, private cost plus tax equals the full cost, so the market produces 3 units: the best amount. The government also collects revenue, which it can spend or return.",
      "Real examples:",
      {list:[
        "**Carbon taxes.** Sweden has taxed CO₂ from fossil fuels since 1991. Its government reports that, together with the EU emissions trading system, it prices more than 95% of Sweden’s fossil carbon emissions.",
        "**Congestion charges.** Singapore started charging drivers to enter its central district in 1975. Since 1998 its Electronic Road Pricing system charges by location and time of day, and charges more on roads that are busier. Each car on a busy road slows others down: a negative externality.",
        "**Taxes on sugary drinks and tobacco** are partly aimed at health costs that fall on public health systems (Lessons 4 and 5)."
      ]},
      "The hardest part is measuring the harm. How much damage does one tonne of CO₂ do? Estimates differ widely, and so do views about how to value harm to future generations."
    ]},
    {h:"Fix 3: cap and trade", body:[
      "[[cap-and-trade|Cap and trade]] works the other way around. Instead of setting the price of pollution, the government sets the total **quantity**. It creates a fixed number of permits (the cap). Each permit allows one unit of pollution. Firms must hold enough permits for what they emit, and they may buy and sell them (the trade).",
      "Why trade? Because some firms can cut pollution far more cheaply than others.",
      {ex:"Two invented factories must together cut 100 tonnes of pollution.\nFactory A can cut at 20 a tonne. Factory B can cut at 60 a tonne.\n\nRule: each cuts 50 tonnes.\nCost: 50 × 20 + 50 × 60 = 1,000 + 3,000 = 4,000\n\nTrading: A cuts all 100 tonnes and sells its spare permits to B,\nat any price between 20 and 60 (say 40 a tonne).\nCost to society: 100 × 20 = 2,000\nSame cut, half the cost. Both factories gain from the trade.", label:"Worked example: why trading lowers the cost", mono:true},
      "Real systems include the US Acid Rain Program, created by the Clean Air Act Amendments of 1990 to cut sulfur dioxide from power plants. The EU Emissions Trading System started in 2005, and China launched a national emissions trading system in 2021. The {{fixing-externalities}} Codex entry has more.",
      "Taxes and cap and trade are both forms of [[carbon-pricing|carbon pricing]] when used for CO₂. A tax gives a certain **price** but an uncertain amount of pollution. A cap gives a certain **amount** but an uncertain price."
    ]},
    {h:"Fix 4: bargaining, and help for positive externalities", body:[
      "In 1960 the economist Ronald Coase wrote “The Problem of Social Cost”. He argued that if property rights are clear and bargaining is cheap, the people affected can reach a good result without a tax or a rule. This is now called the [[coase-theorem|Coase theorem]].",
      {ex:"A farmer’s cattle wander onto a neighbor’s field and eat crops worth 300 a year. A fence would cost 200 a year.\n\nIf the law says the farmer is responsible, the farmer builds the fence (200 is less than paying 300).\nIf the law says the neighbor must protect his own field, the neighbor builds the fence (200 is less than losing 300).\n\nEither way, the fence gets built. The law decides who pays, not whether it happens.", label:"Worked example: Coase’s idea (invented)"},
      "Bargaining works when **few** people are involved. It fails when thousands of people are each harmed a little, as with air pollution: organizing them all costs too much, and each hopes others will act. That is why taxes and rules are more common for large externalities.",
      "For **positive** externalities, governments use the opposite tools. They pay part of the cost, provide the good free, or make rules. Examples are free vaccinations and public money for research. Patents (Lesson 8) also reward inventors whose ideas help others."
    ]},
    {h:"Choosing a fix: the debates", body:[
      {table:[["Tool","Strength","Weakness"],["Rules","Clear, quick, easy to check","Same rule for all firms, whatever their costs"],["Pigouvian tax","Cuts done where cheapest; raises revenue","Harm is hard to measure; amount of cuts uncertain"],["Cap and trade","Certain total amount; cuts done where cheapest","Price can swing; design is complex"],["Bargaining","No government needed","Fails with many people affected"]]},
      "Economists often prefer price-based tools for cost reasons. But there are real debates.",
      {list:[
        "**Who pays?** Taxes on fuel or energy take a larger share of income from poorer households. Some governments return the revenue as equal cash payments to reduce this.",
        "**Polluting elsewhere.** If one country taxes pollution and others don’t, some production may move abroad: [[carbon-leakage|carbon leakage]].",
        "**Fairness.** Some argue that whoever causes harm should pay ([[polluter-pays-principle|the polluter pays principle]]). Others stress the needs of poorer people and countries.",
        "**Rules sometimes work better**, for very dangerous substances where any amount is too much."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The best amount of pollution is zero.","Usually it is the amount where the cost of cutting more is greater than the harm avoided. For very dangerous substances, it can be zero."],["Pollution taxes only raise money.","They also give firms a reason to cut pollution where it is cheapest."],["Cap and trade lets firms pollute as much as they like.","The cap fixes the total. Trading only decides **who** makes the cuts."],["Externalities are always bad.","Some are good for others, such as vaccination. Markets make too little of these."],["Coase showed that government is never needed.","His idea depends on clear rights and cheap bargaining, which large pollution problems lack."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["externality","market-failure","pigouvian-tax","cap-and-trade","coase-theorem","carbon-pricing","carbon-leakage","polluter-pays-principle"]}
    ]}
   ],
   try:[
    {id:"e2u14-l10-x1", after:0, type:"sort", q:"Is each one a **negative** or a **positive** externality?", buckets:["Negative externality","Positive externality"], items:[
      {t:"A neighbor’s loud music late at night", b:0, why:"A cost to others that the music player doesn’t pay."},
      {t:"A child’s measles vaccination, which also protects other children", b:1, why:"A benefit to others who weren’t part of the choice."},
      {t:"Smoke from burning crop waste that reaches a nearby city", b:0, why:"Health harm to people outside the farm."},
      {t:"A beekeeper’s bees that pollinate a neighbor’s fruit trees", b:1, why:"A benefit to the neighbor, unpaid."},
      {t:"Each extra car on a crowded road slowing everyone else down", b:0, why:"Congestion is a cost each driver imposes on others."}
    ]},
    {id:"e2u14-l10-x2", after:1, type:"mcq", q:"In the lesson’s table, the market produces 4 units but the best amount for society is 3. Why?", options:[
      {t:"Sellers count only their private cost, not the harm of 10 per unit", ok:true, why:"Right. The 4th unit’s value (45) is above its private cost (40) but below its full cost (50)."},
      {t:"Buyers value the 4th unit at less than its private cost of production", why:"They value it at 45, more than the private cost of 40. That is why the market makes it."},
      {t:"The government taxed the product", why:"The example has no tax. The problem is the uncounted harm."},
      {t:"Demand is too low", why:"The problem isn’t demand. It is a cost left out of the price."}
    ]},
    {id:"e2u14-l10-x3", after:3, type:"number", q:"Two factories must together cut 60 tonnes of pollution. Factory X can cut at 15 a tonne, factory Y at 45 a tonne. Under a rule, each cuts 30 tonnes. With trading, X cuts all 60. How much does trading **save** in total cutting costs?", answer:900, tol:0, unit:"", why:"Rule: 30 × 15 + 30 × 45 = 450 + 1,350 = 1,800. Trading: 60 × 15 = 900. Saving = 1,800 − 900 = **900**.", wrongs:[
      {v:1800, tol:0, why:"1,800 is the cost under the rule. Subtract the cost with trading."},
      {v:1350, tol:0, why:"1,350 is only Y’s cost under the rule. Compare the total costs of the two plans."},
      {v:30, tol:0, why:"30 is the difference in cost per tonne (45 − 15). Work out each plan’s total cost first."}
    ], hint2:"Total cost of each plan, then subtract."},
    {id:"e2u14-l10-x4", after:4, type:"match", q:"Match each policy to the fix it uses.", pairs:[
      ["A legal maximum on soot from each chimney","Rules (command and control)","A direct limit, the same for every firm."],
      ["A charge per tonne of CO₂ emitted","Pigouvian tax","A price on the harm, paid by the polluter."],
      ["A fixed number of tradable permits for sulfur dioxide","Cap and trade","Fixed total; firms trade the right to emit."],
      ["A factory pays nearby farmers to accept some smoke, after talks","Bargaining (Coase)","The parties settle it themselves, with clear rights."]
    ]},
    {id:"e2u14-l10-x5", after:5, type:"mcq", q:"A government wants to be sure that total emissions fall to a set level by a set year. Which tool fits that goal best?", options:[
      {t:"Cap and trade", ok:true, why:"Right. The cap fixes the total amount directly. The permit price can change, but the total can’t go above the cap."},
      {t:"A carbon tax", why:"A tax fixes the price of emissions, but the amount of cuts depends on how firms respond, so the total is uncertain."},
      {t:"Bargaining between polluters and those harmed", why:"With millions of people affected, bargaining is impractical and gives no set total."},
      {t:"A subsidy for polluting firms", why:"Paying polluters per unit would raise emissions."}
    ]},
    {id:"e2u14-l10-x6", after:6, type:"explain", q:"A rule says every factory must cut pollution by the same amount. Many economists prefer a pollution tax or tradable permits. Explain why to a friend.", size:"3–4 sentences", prompt:"Factories differ…", model:"Factories differ in how cheaply they can cut pollution. A rule that makes every factory cut the same amount ignores this, so some cuts are very expensive. With a tax or tradable permits, firms that can cut cheaply cut more, and firms with high costs pay the tax or buy permits instead. The same total cut is reached at a lower total cost, and firms always have a reason to find cheaper ways to cut.", points:["Says firms have different costs of cutting pollution","Explains that a uniform rule ignores those differences","Explains that a tax or permits shift cuts to low-cost firms","Concludes the same cut costs less in total"]}
   ],
   apply:{
    intro:"Look for externalities around you, and for the tools used to fix them. No spending is needed. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"An externality map of your day", how:[
       "List five things you did today that affected other people who weren’t part of the choice: travel, cooking, music, waste, a vaccination.",
       "Mark each as a negative or positive externality, and say who bore the cost or got the benefit.",
       "Choose one and suggest the fix you think fits best: rule, tax, trading or bargaining."
     ], write:"Activity… negative or positive… who is affected… (five) My chosen fix for one, and why…"},
     {t:"Find a real pollution price", how:[
       "Search for whether your country or region has a carbon tax, an emissions trading system, a congestion charge or a plastic bag charge. The World Bank’s “State and Trends of Carbon Pricing” and government sites are good sources.",
       "Note what it covers, its price or cap, and the year it started.",
       "Write one argument for it and one against it that a fair critic might make."
     ], write:"The policy… What it covers… Price or cap… Year… Argument for… Argument against… Source…"}
    ],
    proof:"Notes with five externalities from your day and a chosen fix for one. You also have a real pollution price or cap, with its date and source, and an argument on each side."
   },
   read:[
    {book:"osecon", where:"Chapter 12, Section 12.1 “The Economics of Pollution”, Section 12.2 “Command-and-Control Regulation” and Section 12.3 “Market-Oriented Environmental Tools”", note:"The three tools with more examples, mostly from the United States."},
    {book:"osecon", where:"Chapter 13, Section 13.1 “Investments in Innovation” and Section 13.2 “How Governments Can Encourage Innovation”", note:"Positive externalities from research and invention."}
   ]
  },
  /* ===================== LESSON 11 · Public goods and the commons ===================== */
  {id:"e2u14-l11", title:"Public goods and the commons", minutes:85,
   hook:{q:"In 1968, the ecologist Garrett Hardin argued that shared land for grazing would be ruined unless a government ran it or it was split into private plots. Elinor Ostrom later studied real shared resources, such as Swiss mountain meadows. What did she find?", options:["Hardin was right: every shared resource she studied had collapsed","Many communities had managed them well for centuries, with rules they made themselves","Only government control had ever worked","Only private ownership had ever worked"], answer:1, reveal:"**Many communities had managed them well, often for centuries, with their own rules.** Ostrom described these cases in *Governing the Commons* (1990). In 2009 she became the first woman to receive the Nobel prize in economics. She didn’t say that shared resources never collapse: many do. She showed when and how people can avoid it. This lesson sorts goods into four kinds and explains why some are under-supplied and others overused."},
   goals:[
     "Sort goods into private goods, club goods, common-pool resources and public goods using two questions",
     "Explain the free-rider problem and how public goods are paid for",
     "Explain the tragedy of the commons with a numerical example",
     "Describe Ostrom’s findings on how communities govern shared resources"
   ],
   learn:[
    {h:"Two questions that sort every good", body:[
      {lead:"Markets work well for bread and shoes. They work badly for lighthouses and fish in the open sea. Two questions explain why."},
      "**Question 1: Can people who don’t pay be stopped from using it?** If yes, the good is **excludable**. A shop can refuse to hand over bread until you pay. Nobody can stop a ship from seeing a lighthouse.",
      "**Question 2: Does one person’s use leave less for others?** If yes, the good is **rival**. If I eat a mango, you can’t eat it. If I listen to a radio broadcast, there is just as much left for you.",
      {fig:'<svg viewBox="0 0 340 372"><text class="s" x="206" y="18" text-anchor="middle">Does my use reduce yours?</text><text class="s" x="146" y="40" text-anchor="middle">Yes (rival)</text><text class="s" x="266" y="40" text-anchor="middle">No (non-rival)</text><rect class="d-sage" x="86" y="50" width="116" height="132" rx="10" stroke-width="2"/><text x="144" y="108" text-anchor="middle">Private</text><text x="144" y="128" text-anchor="middle">goods</text><text class="s" x="144" y="154" text-anchor="middle">food,</text><text class="s" x="144" y="170" text-anchor="middle">clothes</text><rect class="d-lup" x="206" y="50" width="116" height="132" rx="10" stroke-width="2"/><text x="264" y="108" text-anchor="middle">Club</text><text x="264" y="128" text-anchor="middle">goods</text><text class="s" x="264" y="154" text-anchor="middle">streaming,</text><text class="s" x="264" y="170" text-anchor="middle">toll road</text><rect class="d-gold" x="86" y="190" width="116" height="132" rx="10" stroke-width="2"/><text x="144" y="248" text-anchor="middle">Common-pool</text><text x="144" y="268" text-anchor="middle"></text><text class="s" x="144" y="294" text-anchor="middle">fish,</text><text class="s" x="144" y="310" text-anchor="middle">groundwater</text><rect class="d-rose" x="206" y="190" width="116" height="132" rx="10" stroke-width="2"/><text x="264" y="248" text-anchor="middle">Public</text><text x="264" y="268" text-anchor="middle">goods</text><text class="s" x="264" y="294" text-anchor="middle">defense,</text><text class="s" x="264" y="310" text-anchor="middle">street lights</text><text class="s" x="42" y="70" text-anchor="middle">Can you</text><text class="s" x="42" y="86" text-anchor="middle">exclude?</text><text x="42" y="124" text-anchor="middle">Yes</text><text x="42" y="262" text-anchor="middle">No</text><text class="s" x="170" y="356" text-anchor="middle">Two questions sort goods into four kinds</text></svg>', alt:"A two by two grid. Columns ask: does my use reduce yours? Yes (rival) or no (non-rival). Rows ask: can you exclude? Yes or no. Top left: private goods, such as food and clothes. Top right: club goods, such as streaming and a toll road. Bottom left: common-pool resources, such as fish and groundwater. Bottom right: public goods, such as defense and street lights.", cap:"Two questions sort goods into four kinds."},
      {table:[["Kind of good","Excludable?","Rival?","Examples"],["Private good","Yes","Yes","Food, clothes, a taxi ride"],["Club good","Yes","No (until crowded)","A streaming service, a toll road, a gym"],["Common-pool resource","No","Yes","Fish in the sea, groundwater, a village forest"],["Public good","No","No","National defense, flood defenses, street lights"]]},
      "Markets handle **private goods** well, as the earlier lessons showed. The other three kinds cause problems. This lesson looks at the two biggest: [[public-good|public goods]], which markets supply too little of, and [[common-pool-resource|common-pool resources]], which tend to be overused.",
      "Many real goods are in between, and the kind can depend on rules and technology. A road is close to a public good when empty, a common-pool resource when jammed, and a club good when a toll is charged."
    ]},
    {h:"Public goods and free riders", body:[
      "Why would a market supply too little of a public good? Because people who don’t pay can’t be stopped from benefiting. So each person has a reason to let others pay. This is the [[free-rider|free-rider problem]].",
      {ex:"A street has 20 households. Street lights would cost 2,000 a year.\nEach household values the lights at 150 a year.\n\nTotal value: 20 × 150 = 3,000. Cost: 2,000.\nThe lights are worth more than they cost.\n\nBut no single household will pay 2,000 for a benefit of 150.\nIf they ask for contributions, each household thinks: “If the\nothers pay, I get the light anyway.” Many give nothing.\nThe lights may never be built, although everyone would gain.\n\nA fair share would be 2,000 ÷ 20 = 100 each, less than 150.", label:"Worked example: street lights (invented)", mono:true},
      "The economist Paul Samuelson gave a precise definition of public goods in 1954. Societies have found several ways to pay for them:",
      {list:[
        "**Taxes.** The most common way. Governments pay for defense, flood walls and street lights from taxes, which everyone must pay.",
        "**Making the good excludable.** A broadcast becomes a club good when it is scrambled or put behind a subscription.",
        "**Voluntary groups.** Neighborhood associations, religious groups and online projects such as open-source software and free encyclopedias rely on people giving time and money. They show that free riding is real but not total.",
        "**Linking it to something people buy.** In 1974 Ronald Coase showed that many lighthouses in Britain from the 1600s to the 1800s were built by private owners. They were paid for by fees that ships paid at ports, not from general taxes."
      ]},
      {key:"Public goods are non-excludable and non-rival. Because people can free ride, markets alone tend to supply too little of them."}
    ]},
    {h:"The tragedy of the commons", body:[
      "Common-pool resources have the opposite problem. Anyone can use them, but each use leaves less for others. Each user gains the full benefit of taking more, but shares the cost of the damage with everyone. So each has a reason to take too much.",
      "In a 1968 article in *Science*, Garrett Hardin called this the [[tragedy-of-the-commons|tragedy of the commons]]. He imagined herders sharing a pasture: each adds animals, and together they destroy the grass.",
      {ex:"An invented lake. Catches and costs are counted in hundreds of fish.\nRunning a fishing boat for a season costs 50.\n\nBoats   Catch per boat   Total catch\n10      100              1,000\n12       80                960\n14       60                840\n\nWith 10 boats, total catch is highest.\nBut an 11th fisher thinks: “I would catch about 90, more than my\ncost of 50.” Each new boat still pays for its owner, so boats keep\ncoming. Each one lowers everyone’s catch, and the total falls.", label:"Worked example: too many boats (invented)", mono:true},
      "A real and painful case is the northern cod off Newfoundland, Canada. After years of heavy fishing, the stock collapsed, and in 1992 the Canadian government banned commercial fishing for it. About 30,000 people in Newfoundland and Labrador lost their jobs. The ban lasted 32 years. In June 2024 the government allowed a limited commercial catch again, and people still disagree about how far the stock has recovered.",
      {h:"Your turn 1"},
      "In the lake example, the catch per boat falls by 10 for each boat added after 10. In your notes, work out the catch per boat and the total catch with 16 boats. Would a 16th fisher still join, if each boat costs 50? The answer is at the start of the next part."
    ]},
    {h:"Governing the commons: three answers", body:[
      "**Answer to Your turn 1.** With 16 boats, each catches 100 − 6 × 10 = **40**, and the total is 16 × 40 = **640**. A 16th fisher would expect about 40, less than the cost of 50, so they wouldn’t join. The lake settles near 15 boats (catch per boat 50, equal to the cost), and the total catch is far below the 1,000 possible.",
      "Hardin, and many writers after him, saw two main solutions: **government control** (quotas, licenses, protected areas) or **private property** (divide the resource and give each part an owner). Both are used and can work. Fishing quotas, including ones that can be traded, have helped some fish stocks recover.",
      "Elinor Ostrom added a third answer: **communities**. She studied shared resources around the world. In Swiss villages such as Törbel, mountain meadows have been shared under village rules for centuries. She also studied irrigation systems in Spain and the Philippines, and village forests in Japan. Many had lasted for generations without collapse.",
      "From these cases she drew a set of [[ostrom-design-principles|design principles]] found in long-lasting systems. They include:",
      {list:[
        "clear boundaries: who may use the resource, and what it covers;",
        "rules that fit local conditions;",
        "users take part in making and changing the rules;",
        "monitoring by people who answer to the users;",
        "penalties that start small and grow for repeated breaking of rules;",
        "cheap, quick ways to settle conflicts;",
        "outside authorities that respect the community’s right to make its own rules."
      ]},
      "Ostrom didn’t claim that communities always succeed. Many fail, especially when groups are large, users change often or outsiders can take the resource. Her point was that no single answer fits every case. The {{commons-governance}} and {{elinor-ostrom}} Codex entries, from International Studies, Unit 17, say more."
    ]},
    {h:"Global commons", body:[
      "Some shared resources cover the whole world: the atmosphere, the high seas, the ozone layer. Their protection is a [[global-public-good|global public good]], and every country is tempted to free ride on others’ efforts. This is a [[collective-action-problem|collective action problem]], discussed in the International Relations units.",
      "Global commons are hard for all three of Ostrom’s answers. No world government exists, the atmosphere can’t be divided into private plots, and the “community” is every country on Earth. Yet there are some successes. The Montreal Protocol on substances that damage the ozone layer is often given as one. Its lessons, and the harder case of climate change, are covered in International Studies, Unit 17."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A public good is anything the government provides.","In economics, it means non-excludable and non-rival. Governments also provide private goods, such as school meals."],["Free riding means people are selfish or bad.","It is a reasonable individual choice that leads to a poor group result."],["Shared resources are always ruined.","Ostrom found many that communities managed well for centuries. Others did collapse."],["The only fixes for the commons are government or private ownership.","Community rules can also work under the right conditions."],["Whether a good is public never changes.","Technology and rules can change it, for example by making a broadcast excludable."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["public-good","common-pool-resource","free-rider","tragedy-of-the-commons","ostrom-design-principles","collective-action-problem","global-public-good"]}
    ]}
   ],
   try:[
    {id:"e2u14-l11-x1", after:0, type:"sort", q:"Sort each good into its kind.", buckets:["Private good","Club good","Common-pool resource","Public good"], items:[
      {t:"A sandwich", b:0, why:"Excludable (you pay at the counter) and rival (only one person eats it)."},
      {t:"A paid video streaming service", b:1, why:"Excludable by subscription, and one person watching doesn’t leave less for others."},
      {t:"Fish in international waters", b:2, why:"Hard to exclude anyone, but each fish caught is gone for others."},
      {t:"A tsunami warning system", b:3, why:"Everyone in the area is warned, and one person hearing it doesn’t reduce it for others."},
      {t:"Groundwater under a farming region", b:2, why:"Many wells can draw on it, and each liter pumped leaves less."},
      {t:"A lighthouse’s light", b:3, why:"No ship can be stopped from seeing it, and one ship seeing it leaves just as much for others."}
    ]},
    {id:"e2u14-l11-x2", after:1, type:"number", q:"A village of 50 households could build a flood wall costing 30,000. Each household values the wall at 800. What is the **total** value of the wall to the village?", answer:40000, tol:0, unit:"", why:"Total value = 50 × 800 = **40,000**, more than the 30,000 cost. Yet no single household would pay 30,000 for a benefit of 800, which is why such walls are usually paid for by taxes or a shared levy.", wrongs:[
      {v:800, tol:0, why:"800 is one household’s value. Multiply by 50 households."},
      {v:10000, tol:0, why:"10,000 is the total value minus the cost (the net gain). The question asks for the total value."},
      {v:600, tol:0, why:"600 is a fair share of the cost (30,000 ÷ 50). The question asks for the total value."}
    ]},
    {id:"e2u14-l11-x3", after:1, type:"mcq", q:"A town radio station that anyone can receive asks listeners for donations. Most listeners give nothing. What explains this?", options:[
      {t:"The free-rider problem: listeners get the broadcast whether they pay or not", ok:true, why:"Right. The broadcast is non-excludable, so each listener has a reason to let others pay."},
      {t:"The tragedy of the commons: listeners use up the broadcast", why:"A broadcast is non-rival: one person listening doesn’t use it up."},
      {t:"The station is a monopoly", why:"Market power isn’t the issue. Not being able to exclude non-payers is."},
      {t:"Listeners don’t value the station", why:"They may value it a lot, but they can enjoy it without paying."}
    ]},
    {id:"e2u14-l11-x4", after:2, type:"number", q:"Use the lake example. With 12 boats, the catch per boat is 80. What is the **total** catch with 12 boats, and how much less is it than with 10 boats? Enter the difference.", answer:40, tol:0, unit:"(hundreds of fish)", why:"Total with 12 boats: 12 × 80 = 960. With 10 boats: 1,000. Difference: 1,000 − 960 = **40**. Two more boats lower the total catch.", wrongs:[
      {v:960, tol:0, why:"960 is the total catch with 12 boats. The question asks how much less than 1,000 it is."},
      {v:20, tol:0, why:"20 is the fall in catch **per boat** (100 − 80). Compare the totals."},
      {v:160, tol:0, why:"160 is 2 extra boats × 80. Compare the two totals: 1,000 and 960."}
    ]},
    {id:"e2u14-l11-x5", after:3, type:"match", q:"Match each way of governing a fishing ground to an example.", pairs:[
      ["Government control","A national agency sets a yearly catch limit and issues licenses","The state makes and enforces the rules."],
      ["Private property","Each family is given ownership of one stretch of shore and its shellfish beds","The resource is divided and owned."],
      ["Community rules","Village fishers agree on closed seasons and take turns watching for rule-breakers","Users make, monitor and enforce their own rules."]
    ]},
    {id:"e2u14-l11-x6", after:4, type:"explain", q:"A forest is shared by several villages, and it is shrinking. Using Ostrom’s design principles, suggest three features of rules that would give a community-based solution a good chance of working.", size:"3–5 sentences", prompt:"First, …", model:"First, the villages should set clear boundaries: who may use the forest and which part it covers. Second, the people who use the forest should take part in making the rules, so the rules fit local conditions and people accept them. Third, there should be monitoring by people who answer to the users, with penalties that start small and grow for repeated breaking of rules. A cheap way to settle disputes, and recognition of the villages’ right to make rules, would also help.", points:["Names clear boundaries or membership","Names users taking part in making rules (or rules fitting local conditions)","Names monitoring and graduated penalties","Mentions conflict resolution or outside recognition"]}
   ],
   apply:{
    intro:"Find public goods and shared resources in your community. No spending is needed. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Sort ten goods near you", how:[
       "List ten goods or services you used this week: food, a park, a bus, a website, a beach, street lights, a library.",
       "Ask the two questions for each one: excludable? rival?",
       "Put each in one of the four boxes, and mark any that are hard to place."
     ], write:"Good… excludable?… rival?… kind… (ten goods) Hard cases…"},
     {t:"Study one shared resource", how:[
       "Choose a shared resource you know: a shared kitchen, a community garden, a group chat, a local park or a fishing area.",
       "Write the rules people follow, written or unwritten, and who enforces them.",
       "Compare them with Ostrom’s design principles. Which are present, and which are missing?"
     ], write:"The resource… Its rules… Who enforces them… Principles present… Principles missing…"},
     {t:"Find free riding", how:[
       "Think of a group effort you were part of: a group project, a shared apartment, a club, a fundraiser.",
       "Describe any free riding you saw, without naming people.",
       "Write which fix might have helped: making contributions visible, sharing costs fairly, rules or something else."
     ], write:"The group effort… Free riding seen… A fix that might help…"}
    ],
    proof:"Notes with ten goods sorted into four kinds. You also have one shared resource compared with Ostrom’s principles, and one example of free riding with a possible fix."
   },
   read:[
    {book:"osecon", where:"Chapter 13, Section 13.3 “Public Goods”", note:"Public goods and free riders, with examples. The book discusses the commons briefly."},
    {book:"osecon", where:"Chapter 12, Section 12.5 “International Environmental Issues”", note:"Optional: shared global resources and international agreements."}
   ]
  },
  /* ===================== LESSON 12 · Information problems and behavioral economics ===================== */
  {id:"e2u14-l12", title:"Hidden information and real-world choices: from used cars to nudges", minutes:95,
   hook:{q:"A large US company changed one thing in its retirement savings plan. Before, workers had to sign up to join. After, new workers were enrolled automatically unless they chose to leave. Among recently hired workers, participation was 37% before the change. What was it after?", options:["About 40%","About 55%","About 86%","100%"], answer:2, reveal:"**About 86%.** Brigitte Madrian and Dennis Shea reported this in the *Quarterly Journal of Economics* in 2001. The money, the choices and the rules were the same. Only the **default** changed: what happens if you do nothing. The simple model of a careful chooser who knows everything can’t explain such a large jump. This lesson looks at two ways real markets differ from that model. Often one side knows more than the other. And people don’t always choose as the model assumes."},
   goals:[
     "Explain asymmetric information, adverse selection and moral hazard with examples",
     "Show with numbers how hidden quality can shrink a market",
     "Describe signaling, screening and rules that reduce information problems",
     "Explain what behavioral economics adds, what a nudge is, and the evidence and arguments on each side of the nudge debate"
   ],
   learn:[
    {h:"When one side knows more", body:[
      {lead:"The models in this unit assumed that buyers and sellers know what they are trading. Often they don’t."},
      "[[asymmetric-information|Asymmetric information]] means that one side of a deal knows more than the other. A used-car seller knows whether the car has problems. A borrower knows better than the bank whether they plan to repay. A person buying health insurance knows more about their own habits than the insurer.",
      "In 1970 the economist George Akerlof published “The Market for ‘Lemons’” in the *Quarterly Journal of Economics*. (In US English, a “lemon” is a car with hidden faults.) He showed that hidden quality can make a market shrink, or even disappear.",
      {ex:"Invented used-car market. Half the cars are good; half are lemons.\nBuyers would pay 8,000 for a good car and 4,000 for a lemon,\nbut they can’t tell which is which.\n\nBuyers offer the average: (8,000 + 4,000) ÷ 2 = 6,000.\n\nOwners of good cars think theirs is worth 7,000 to them.\nAt 6,000, they don’t sell.\n\nNow only lemons are offered. Buyers learn this and offer 4,000.\nGood cars have left the market, though buyers would gladly\nhave paid 8,000 for them.", label:"Worked example: the lemons problem (invented)", mono:true},
      {fig:'<svg viewBox="0 0 340 404"><defs><marker id="e2u14-l12-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="30" y="12" width="270" height="62" rx="10" stroke-width="2"/><text x="46" y="39">Buyers can’t tell good</text><text x="46" y="59">cars from bad ones</text><path class="d-ink" d="M165 75 L165 94" fill="none" stroke-width="2" marker-end="url(#e2u14-l12-a)"/><rect class="d-panel" x="30" y="96" width="270" height="62" rx="10" stroke-width="2"/><text x="46" y="123">So they offer only an</text><text x="46" y="143">average price</text><path class="d-ink" d="M165 159 L165 178" fill="none" stroke-width="2" marker-end="url(#e2u14-l12-a)"/><rect class="d-gold" x="30" y="180" width="270" height="62" rx="10" stroke-width="2"/><text x="46" y="207">Owners of good cars</text><text x="46" y="227">won’t sell that cheap</text><path class="d-ink" d="M165 243 L165 262" fill="none" stroke-width="2" marker-end="url(#e2u14-l12-a)"/><rect class="d-rose" x="30" y="264" width="270" height="62" rx="10" stroke-width="2"/><text x="46" y="291">More bad cars are left,</text><text x="46" y="311">so the average falls</text><path class="d-ink" d="M300 295 C334 295 334 125 302 125" fill="none" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#e2u14-l12-a)"/><text class="s" x="170" y="368" text-anchor="middle">The spiral can repeat until few</text><text class="s" x="170" y="386" text-anchor="middle">good cars are sold (Akerlof, 1970)</text></svg>', alt:"Four boxes in a column joined by arrows. Buyers can’t tell good cars from bad ones. So they offer only an average price. Owners of good cars won’t sell that cheap. More bad cars are left, so the average falls. A dashed arrow loops from the last box back to the second. The note says the spiral can repeat until few good cars are sold, Akerlof 1970.", cap:"Hidden quality can drive good products out of a market."}
    ]},
    {h:"Adverse selection and moral hazard", body:[
      "Economists name two problems that come from hidden information.",
      "[[adverse-selection|Adverse selection]] happens **before** a deal. Hidden information means that the people most eager to trade are often the ones the other side would least like. Insurance is the classic case.",
      {ex:"An invented health insurance plan has 100 members:\n50 low-risk people, who cost 1,000 a year each on average,\n50 high-risk people, who cost 5,000 a year each.\nAverage cost: (50 × 1,000 + 50 × 5,000) ÷ 100 = 3,000.\n\nThe insurer can’t tell them apart, so it charges everyone 3,000.\nMany low-risk people decide 3,000 is too much and leave.\nIf all 50 leave, the average cost becomes 5,000,\nand the premium must rise to 5,000.", label:"Worked example: adverse selection (invented)", mono:true},
      "This is the lemons spiral again, with healthy customers in place of good cars. It is one reason why many countries require everyone to have health insurance or pay for health care from taxes. Insurance through employers helps too, because it puts low-risk and high-risk people in the same group.",
      "[[moral-hazard|Moral hazard]] happens **after** a deal: once protected from a risk, people may take less care, because someone else bears part of the cost. A driver with full insurance may park in riskier places. International Studies, Unit 16 used the same idea for banks that expect to be rescued. Insurers respond with **deductibles** (you pay the first part of any claim) and co-payments, so customers still bear some of the cost."
    ]},
    {h:"Fixing information problems", body:[
      "Markets and governments have developed many ways to reduce these problems.",
      {list:[
        "**Signaling.** The side that knows more sends a signal that is costly to fake. A car seller offers a warranty: only a seller who trusts the car can afford it. In 1973 Michael Spence argued that education can work partly as a signal to employers. A degree shows qualities that are hard to see in an interview.",
        "**Screening.** The side that knows less designs choices that reveal information. An insurer offers a cheap plan with a high deductible and a more expensive plan with a low one. Low-risk customers tend to pick the first, high-risk customers the second. Michael Rothschild and Joseph Stiglitz analyzed this in 1976.",
        "**Reputation and reviews.** Brands, online ratings and repeat customers give sellers a reason to be honest.",
        "**Rules.** Laws that require sellers to disclose known faults, professional licenses, food safety inspections, and the right to return faulty goods."
      ]},
      "Akerlof, Spence and Stiglitz shared the 2001 Nobel prize in economics for this work. The glossary entry [[signaling|signaling and screening]] sums up the two ideas. The {{information-problems}} Codex entry has more.",
      {key:"When one side knows more, good products and good customers can leave the market. Signals, screening, reputations and rules help keep them in."}
    ]},
    {h:"Behavioral economics: how people really choose", body:[
      "The standard model assumes that people know what they want, weigh costs and benefits carefully, and stick to their plans. [[behavioral-economics|Behavioral economics]] uses psychology and experiments to test this. It finds that people are often sensible, but in predictable ways that the standard model misses.",
      "The idea has a long history. In the 1950s Herbert Simon argued that people have limited time and attention, so they look for choices that are “good enough”. In 1979 Daniel Kahneman and Amos Tversky published prospect theory in *Econometrica*. Kahneman received the Nobel prize in economics in 2002, and Richard Thaler in 2017, for work in this field.",
      {table:[["Pattern","What it means","Example"],["[[loss-aversion|Loss aversion]]","Losing feels worse than gaining the same amount feels good","People refuse a coin toss that wins 110 or loses 100"],["[[present-bias|Present bias]]","Now counts much more than later","Planning to save next month, then spending today"],["[[default-effect|Default effect]]","People tend to stay with what happens if they do nothing","Staying in a pension plan you were enrolled in automatically"],["Anchoring","A first number pulls later judgments toward it","A high “original price” makes a sale price seem cheap"]]},
      "None of this means people are foolish. Attention and time are scarce too (Unit 9). Using rules of thumb is often a sensible way to decide. But it means that **how** choices are presented can change what people choose."
    ]},
    {h:"Nudges, and the debate about them", body:[
      "In their book *Nudge* (2008), Richard Thaler and Cass Sunstein argued that governments and firms can use these findings to help people. A [[nudge]] is a change in how choices are presented. It steers people in a predictable direction. It doesn’t ban any option or change money incentives much. Examples include automatic enrollment in pensions, simpler forms, reminders by text message, and putting fruit at eye level in a canteen.",
      "Governments took notice. The United Kingdom set up a Behavioural Insights Team in 2010, and many governments now have similar “nudge units”. The UK also made automatic enrollment in workplace pensions law under the Pensions Act 2008, starting in 2012.",
      "**How big are the effects?** Two lines of evidence point in different directions.",
      {list:[
        "**Some nudges work well.** Defaults in pensions, like the one in the hook, have large and lasting effects in many studies.",
        "**Average effects may be smaller than early studies suggested.** Stefano DellaVigna and Elizabeth Linos (*Econometrica*, 2022) studied 126 trials by two US nudge units. The trials covered more than 23 million people. The average effect was 1.4 percentage points. In nudge studies in academic journals, it was 8.7. A 2022 review by Stephanie Mertens and colleagues (*PNAS*) found a small-to-medium average effect across more than 200 studies. A re-analysis by Maximilian Maier and colleagues (*PNAS*, 2022) found little evidence of an effect after adjusting for publication bias: the habit of publishing striking results more often."
      ]},
      "**Is nudging right?** Supporters say defaults are unavoidable: every form has one, so it may as well help people, and people stay free to choose. Critics worry that nudges can manipulate people. The nudger may not know what is best for each person. And firms use the same tricks for their own profit. Some also argue that nudges can distract from stronger tools, such as taxes, rules or better pay.",
      {ex:"Claim: “Nudges are a cheap way to change behavior.”\n\nSupporting evidence: pension defaults raise saving a lot (Madrian and Shea, 2001).\nEvidence for caution: the average nudge unit trial changed behavior by 1.4 percentage points (DellaVigna and Linos, 2022).\nA fair summary: some nudges, especially defaults, can have large effects; many others have small ones. Test each one, and compare it with other tools.", label:"Worked example: weighing a claim"},
      "This unit has shown markets that work well and markets that fail, and the tools used in each case. Unit 11 steps back to look at the whole economy: GDP, inflation and jobs."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Adverse selection and moral hazard are the same.","Adverse selection comes from hidden facts **before** a deal. Moral hazard is a change in behavior **after** it."],["Information problems mean markets can’t work.","Warranties, screening, reviews and rules let many such markets work well."],["Behavioral economics says people are irrational.","It says people decide in predictable ways the standard model misses, often for good reasons."],["Nudges always work.","Some do, especially defaults. Large studies find many have small average effects."],["A nudge forces people to choose something.","A nudge keeps all options open. Once people are pushed or forced, it is a rule or a tax, not a nudge."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["asymmetric-information","adverse-selection","moral-hazard","signaling","behavioral-economics","nudge","default-effect","loss-aversion","present-bias"]}
    ]}
   ],
   try:[
    {id:"e2u14-l12-x1", after:0, type:"number", q:"Invented: 60% of used phones on a website are good and 40% are faulty. Buyers would pay 300 for a good phone and 100 for a faulty one, but can’t tell them apart. What is the most a buyer would offer for a phone of unknown quality (the average value)?", answer:220, tol:0, unit:"", why:"Average value = 0.6 × 300 + 0.4 × 100 = 180 + 40 = **220**. Owners of good phones who value them above 220 will keep them, and the share of faulty phones offered will grow.", wrongs:[
      {v:200, tol:0, why:"200 is the simple average of 300 and 100. Weight each by its share: 60% and 40%."},
      {v:180, tol:0, why:"180 is only the good phones’ part (0.6 × 300). Add the faulty phones’ part (0.4 × 100)."},
      {v:300, tol:0, why:"300 is what a buyer would pay if sure the phone was good. Without that knowledge, they pay the average value."}
    ], hint2:"Share good × value good + share faulty × value faulty."},
    {id:"e2u14-l12-x2", after:1, type:"sort", q:"Is each one an example of **adverse selection** or **moral hazard**?", buckets:["Adverse selection (before the deal)","Moral hazard (after the deal)"], items:[
      {t:"People who expect to need dental work are the most eager to buy dental insurance", b:0, why:"Hidden information before the deal changes who signs up."},
      {t:"A renter with a deposit returned whatever happens takes less care of the apartment", b:1, why:"Behavior changes after the deal, because someone else bears the cost."},
      {t:"Drivers with the riskiest habits choose the plan with the lowest deductible", b:0, why:"Hidden risk shapes which plan people pick."},
      {t:"A firm that expects a government rescue takes bigger risks", b:1, why:"Protection changes behavior after the fact."},
      {t:"Owners of the best used cars refuse to sell at the average price", b:0, why:"Hidden quality changes who trades: the lemons problem."}
    ]},
    {id:"e2u14-l12-x3", after:2, type:"match", q:"Match each response to the information problem it uses.", pairs:[
      ["A seller offers a two-year warranty on a used car","Signaling","A costly promise only a confident seller can afford."],
      ["An insurer offers a cheap plan with a high deductible and a more expensive plan with a low one","Screening","Choices that make customers reveal their risk."],
      ["A law requires sellers to disclose known faults","Rules","Government requires information to be shared."],
      ["Customers read hundreds of ratings before booking a guesthouse","Reputation and reviews","Past buyers’ experience reduces the information gap."]
    ]},
    {id:"e2u14-l12-x4", after:3, type:"mcq", q:"Ana says she will start saving next month, every month, but she spends her pay each time. Which pattern from behavioral economics fits best?", options:[
      {t:"Present bias", ok:true, why:"Right. She gives too much weight to spending now compared with saving later, so her plan keeps slipping."},
      {t:"Loss aversion", why:"Loss aversion is about losses feeling worse than gains. Her problem is about now versus later."},
      {t:"Anchoring", why:"Anchoring is about a first number pulling judgments. No number is involved here."},
      {t:"Adverse selection", why:"That is an information problem between two sides of a deal, not a personal choice over time."}
    ]},
    {id:"e2u14-l12-x5", after:4, type:"spot", q:"A news article about nudges. Tap each sentence that is **inaccurate or overstated**.", ask:"inaccurate or overstated", parts:[
      {t:"In Madrian and Shea’s study, the share of new workers in the plan rose from 37% to about 86%.", flag:false, why:"Accurate."},
      " ",
      {t:"This proves that every nudge has large effects.", flag:true, why:"Overstated. DellaVigna and Linos (2022) found an average effect of 1.4 percentage points in nudge unit trials."},
      " ",
      {t:"Thaler and Sunstein described nudges in a 2008 book.", flag:false, why:"Accurate: *Nudge* (2008)."},
      " ",
      {t:"A nudge removes options people might choose badly.", flag:true, why:"Inaccurate. A nudge keeps all options open; removing options is a rule."},
      " ",
      {t:"Critics worry that nudges can be used to manipulate people.", flag:false, why:"Accurate: this is one of the main criticisms."}
    ]},
    {id:"e2u14-l12-x6", after:6, type:"explain", q:"A city wants more people to sign up as organ donors. One adviser suggests changing the form so that people are donors unless they tick a box to opt out. Give one argument for and one argument against, using evidence or ideas from the lesson.", size:"4–5 sentences", prompt:"For: …", model:"For: the default effect is strong. People tend to stay with what happens if they do nothing, as automatic pension enrollment showed (37% to about 86%). So the change could raise sign-ups at little cost, while everyone can still opt out. Against: some people may become donors without having really thought about it, which raises questions about consent and manipulation. Also, large studies suggest many nudges have smaller effects than early studies claimed, so the city should test the change and compare it with other options.", points:["Gives an argument for, using the default effect","Uses evidence such as the pension enrollment study","Gives an argument against, such as consent or manipulation","Mentions evidence that effects vary or should be tested"]}
   ],
   apply:{
    intro:"Look for hidden information and nudges in daily life. Don’t share personal financial details with anyone. Keep your notes private unless you choose to share them.",
    tasks:[
     {t:"Find three information fixes", how:[
       "Look at a market where quality is hard to see: used phones, rentals, repairs, online sellers, insurance.",
       "Find three ways the market makes the information gap smaller. Look for warranties, reviews, checks, licenses, the right to return goods, or deductibles.",
       "Label each as signaling, screening, reputation or rules."
     ], write:"The market… Fix 1 and its label… Fix 2… Fix 3…"},
     {t:"Spot the defaults around you", how:[
       "Look at three forms, apps or websites you use: a newsletter sign-up, privacy settings, a subscription, a canteen layout.",
       "For each, write the default (what happens if you do nothing) and who it helps.",
       "Say whether you think the default is in your interest, and what you would change."
     ], write:"Form or app… Its default… Who it helps… My view…"},
     {t:"Test yourself for loss aversion", how:[
       "Imagine a coin toss: heads you win 120, tails you lose 100. Would you accept? Write your honest answer.",
       "Now imagine: you are given 100, then offered the same coin toss. Does that feel different?",
       "Write which of the lesson’s patterns your answers show."
     ], write:"Answer to toss 1… Answer to toss 2… Pattern…"}
    ],
    proof:"Notes with three information fixes in one market, and three defaults with your view on each. You also have your answers to the coin toss, and the pattern they show."
   },
   read:[
    {book:"osecon", where:"Chapter 16, Section 16.1 “The Problem of Imperfect Information and Asymmetric Information” and Section 16.2 “Insurance and Imperfect Information”", note:"Lemons, signaling, adverse selection and moral hazard in insurance."},
    {book:"osecon", where:"Chapter 6, Section 6.3 “Behavioral Economics: An Alternative Framework for Consumer Choice”", note:"A short introduction to behavioral economics, with examples."}
   ]
  }
  ],
  checkpoint:["e2u14-q03","e2u14-q10","e2u14-q15","e2u14-q22","e2u14-q27","e2u14-q34","e2u14-q39","e2u14-q46","e2u14-q51","e2u14-q57","e2u14-q63","e2u14-q69"],
  cpBank:[
   {id:"e2u14-cp01", lesson:"e2u14-l1", level:1, q:"In a town, the price of bread doubles, and shoppers start buying more rice at the same rice price. For these shoppers, bread and rice are…", options:[
     {t:"complements", why:"Complements are used together, so a more expensive one lowers demand for the other. Here demand for rice rose."},
     {t:"substitutes", ok:true, why:"Right. When one gets more expensive, people switch to the other, so demand for rice shifts right."},
     {t:"inferior goods", why:"Inferior goods are about income, not about the price of another good."},
     {t:"normal goods", why:"Normal goods are about income too. The link here is between two goods’ prices."}]},
   {id:"e2u14-cp02", lesson:"e2u14-l5", level:1, q:"A study finds that the price elasticity of demand for taxi rides in a city is 2. What does that tell you?", options:[
     {t:"Demand is inelastic: riders hardly respond", why:"An elasticity above 1 is elastic, not inelastic."},
     {t:"A 10% fare rise doubles the number of rides", why:"The law of demand says rides fall when fares rise. Elasticity tells you how much they fall."},
     {t:"A 10% fare rise cuts rides by about 20%", ok:true, why:"Right. Elasticity 2 means the quantity changes by twice the percentage of the price change."},
     {t:"Fares and rides change by the same percentage", why:"That would be an elasticity of exactly 1."}]},
   {id:"e2u14-cp03", lesson:"e2u14-l11", level:1, q:"A city holds a free fireworks show that everyone in the city center can see. In economic terms, the show is closest to…", options:[
     {t:"a private good", why:"Private goods are excludable and rival. Nobody can be stopped from looking at the sky, and one viewer doesn’t use it up."},
     {t:"a common-pool resource", why:"A common-pool resource is rival. One more person watching doesn’t reduce the show for others."},
     {t:"a public good", ok:true, why:"Right. It is non-excludable and non-rival, so free riders can’t be stopped. That is why such shows are usually paid for by cities or sponsors."},
     {t:"a club good", why:"A club good is excludable. Here no one pays and no one is kept out."}]},
   {id:"e2u14-cp04", lesson:"e2u14-l4", level:2, q:"Shrimp farmers adopt a new breed that resists disease and grows faster. In the same year, a popular health report praises eating shrimp. What can you say for certain about the shrimp market?", options:[
     {t:"The price rises for certain, and the quantity is uncertain", why:"That pattern comes when demand shifts right and supply shifts left. Here both shift right."},
     {t:"More shrimp is sold; the price could go either way", ok:true, why:"Right. The new breed shifts supply right and the report shifts demand right. Both raise the quantity, but they push the price in opposite directions."},
     {t:"The price falls, and less shrimp is sold", why:"Both shifts raise the quantity, so less shrimp sold is impossible here."},
     {t:"Nothing, since two shocks always cancel out", why:"Two shocks don’t cancel when they push the quantity the same way."}]},
   {id:"e2u14-cp05", lesson:"e2u14-l3", level:2, q:"A ferry sells tickets at 30. At that price, 900 people want to travel each day, but the ferry has 600 seats. What is happening, and what would you expect if the operator could change the price freely?", options:[
     {t:"A surplus of 300 seats; the price would fall", why:"A surplus means more seats than travelers want. Here travelers want more than there are seats."},
     {t:"A shortage of 300 seats; the price would rise", ok:true, why:"Right. 900 − 600 = 300. A price below equilibrium creates a shortage, and a free price would rise."},
     {t:"Equilibrium, because all 600 seats are filled", why:"Full seats aren’t enough. At equilibrium, the number who want to travel equals the seats offered."},
     {t:"A shortage of 300 seats; the price would fall", why:"A shortage pushes the price up, not down."}]},
   {id:"e2u14-cp06", lesson:"e2u14-l7", level:2, q:"A print shop sells posters at 3 each. Its last batch of posters had a marginal cost of 2.50 each; the next batch would cost 3.40 each. Its average cost is 3.10. What should it do?", options:[
     {t:"Stop printing posters altogether, because the average cost is above the price", why:"For the decision about the next batch, compare its extra cost with the price. Average cost includes costs already paid."},
     {t:"Print the next batch, because the last one was profitable", why:"The next batch costs 3.40 each, more than the 3 it brings in."},
     {t:"Raise its price to 3.40", why:"If many shops sell similar posters, raising the price loses customers. The question is how much to print at 3."},
     {t:"Stop before the next batch, since it costs more than it earns", ok:true, why:"Right. Each poster in the next batch adds 3 to revenue and 3.40 to cost, so it would lower profit."}]},
   {id:"e2u14-cp07", lesson:"e2u14-l8", level:2, q:"Phone-repair stalls in a city are close to perfect competition. This year they earn high economic profits. What does the unit predict for the coming years?", options:[
     {t:"New stalls open, so prices and economic profit fall", ok:true, why:"Right. Easy entry brings new sellers, shifting supply right until economic profit is about zero (Lessons 7 and 8)."},
     {t:"Stalls form a cartel and keep prices high forever", why:"With many small sellers and easy entry, a cartel would be very hard to keep, and it would usually be illegal."},
     {t:"Profits stay high, since stalls are price makers", why:"In perfect competition, sellers are price takers, and entry competes profits away."},
     {t:"Stalls leave the market, because high profits mean stronger rivals", why:"Firms leave when they make losses. High profits attract new firms."}]},
   {id:"e2u14-cp08", lesson:"e2u14-l10", level:2, q:"A city adds a charge for each car entering its center at rush hour, set to match the delay each car causes others. Drivers have few other ways to get to work. What is most likely in the short run?", options:[
     {t:"A large fall in traffic and little revenue", why:"With few alternatives, demand is inelastic, so traffic falls only a little and much of the charge is collected."},
     {t:"A small fall in traffic and a lot of revenue", ok:true, why:"Right. The charge is Pigouvian, but with inelastic demand, most drivers keep driving and pay. Over time, as alternatives grow, traffic may fall more."},
     {t:"No change at all, since charges never change behavior", why:"Inelastic demand still responds a little, and more in the long run."},
     {t:"Traffic rises, because roads become less crowded", why:"A charge raises the cost of driving, so the quantity of trips falls, not rises."}]},
   {id:"e2u14-cp09", lesson:"e2u14-l6", level:3, q:"A remote mining town has one large employer, which pays well below wages for similar work elsewhere. A moderate minimum wage is introduced. Which prediction fits the monopsony model?", options:[
     {t:"Many jobs will be lost, just as the simple model predicts", why:"The simple model assumes a competitive labor market. With one dominant employer, a moderate floor need not cut jobs."},
     {t:"Wages rise, and employment may hold steady or even rise", ok:true, why:"Right. The employer was paying less than workers’ value. A moderate floor removes that gap (Lessons 6 and 9)."},
     {t:"Nothing changes, because the employer sets wages", why:"A legal minimum binds the employer too, so wages below it must rise."},
     {t:"Workers will leave the town in large numbers", why:"Higher pay makes staying more attractive, not less."}]},
   {id:"e2u14-cp10", lesson:"e2u14-l12", level:3, q:"A car-rental firm finds that customers who buy full damage cover return cars with more scratches than other customers. Which problem is this most likely to be, and which response fits it?", options:[
     {t:"Adverse selection; refuse to sell cover to anyone who asks for it", why:"Adverse selection is about who signs up. Here the issue is behavior after the deal, and refusing all cover loses sales."},
     {t:"A cartel; report the firm to the authorities", why:"Nothing here involves firms agreeing on prices."},
     {t:"Moral hazard; ask customers to pay the first part of any damage", ok:true, why:"Right. Protected customers take less care. A deductible makes them bear some of the cost again."},
     {t:"Loss aversion; show a reminder at the counter", why:"Loss aversion is about how losses feel. The pattern here comes from protection changing behavior."}]},
   {id:"e2u14-cp11", lesson:"e2u14-l5", level:3, q:"A government taxes a life-saving medicine by 5 per pack, paid by sellers. Patients have no substitute. Sellers could easily sell the medicine elsewhere. Who bears most of the tax?", options:[
     {t:"Sellers, because they pay the tax to the government", why:"Who pays the government doesn’t decide the burden. Elasticities do."},
     {t:"Patients, because they can’t switch and sellers can", ok:true, why:"Right. Demand is very inelastic and supply elastic, so the price patients pay rises by most of the 5 (Lessons 4 and 5)."},
     {t:"It is split equally, 2.50 each", why:"An even split happens only when both sides respond equally."},
     {t:"Nobody, because the medicine is necessary", why:"Someone always bears a tax. Here it is mostly the side that can’t respond."}]},
   {id:"e2u14-cp12", lesson:"e2u14-l11", level:3, q:"Farmers in a valley share an aquifer. Each pumps as much as they like, and the water table is falling. A neighbor proposes a tax per liter; another proposes that farmers agree on limits and watch each other. What does the unit suggest?", options:[
     {t:"Only the tax can work, because communities always fail", why:"Ostrom found many communities managing shared resources well. Community rules can work under the right conditions."},
     {t:"Neither will help, since overuse of a commons can’t be stopped", why:"Both prices and community rules have worked in some places. The commons is not always lost."},
     {t:"Either could work, if it is well designed", ok:true, why:"Right. A Pigouvian-style charge and Ostrom-style community rules are both real options (Lessons 10 and 11). Community rules do best with clear users, rules made together, and monitoring."},
     {t:"Privatize the water by giving it all to the largest farm", why:"That ignores the other users and isn’t what either lesson suggests."}]}
  ],
  codex:[
   {id:"reading-demand-and-supply", title:"Reading demand and supply: shifts, movements and shocks", aka:["demand and supply curves","shift vs movement","four-step method","law of demand","law of supply","price signals"], tags:["economics","markets","foundations"],
    summary:"How to read demand and supply curves, tell a shift from a movement along a curve, and predict the effect of any shock in four steps.",
    levels:{
     starter:[
      "A market has two sides. **Demand** describes buyers: how much they want and can pay for at each price. **Supply** describes sellers: how much they offer at each price.",
      "Buyers usually want less when the price rises (the law of demand). Sellers usually offer more (the law of supply). Draw both on one graph, with price going up and quantity going across. Demand slopes down; supply slopes up. Where they cross is the **equilibrium**: the price at which buyers want exactly what sellers offer.",
      "If the price is above the equilibrium, unsold goods pile up and sellers cut prices. If it is below, goods run out and prices rise. So the price tends to move toward the crossing point.",
      "A price does three jobs at once. It **signals** that something is scarcer or more plentiful. It gives buyers and sellers an **incentive** to respond. And it **rations**: it decides who gets the good.",
      {key:"A change in a good’s own price moves you along a curve. A change in anything else that affects buyers or sellers shifts a whole curve."}
     ],
     builder:[
      "**What shifts demand:** income (up for normal goods, down for inferior goods), prices of substitutes and complements, tastes and fashion, the number of buyers, and expectations about future prices.",
      "**What shifts supply:** costs of inputs, technology, weather and nature, the number of sellers, taxes and subsidies, expectations, and the prices of other goods sellers could make. A tax per unit shifts supply **up** by the amount of the tax.",
      "**The four-step method** (OpenStax, Section 3.3): (1) draw the market before the event; (2) decide whether the event affects demand or supply; (3) decide whether it shifts right (more at every price) or left (less); (4) find the new equilibrium and compare price and quantity.",
      {table:[["Shift","Price","Quantity"],["Demand right","Up","Up"],["Demand left","Down","Down"],["Supply right","Down","Up"],["Supply left","Up","Down"]]},
      "When both curves shift at once, one result is certain and the other depends on which shift is bigger. For example, demand right and supply left: the price rises for certain; the quantity is uncertain.",
      "**Vocabulary that prevents mistakes.** “Demand fell” means the curve moved left. “The quantity demanded fell” means buyers moved along the curve because the price rose. News reports often mix them up. When you read one, ask what changed first: the price, or something that moves a whole curve."
     ],
     pro:[
      "**Prices as information.** Friedrich Hayek’s “The Use of Knowledge in Society” (*American Economic Review*, 1945) argued that knowledge about local conditions is spread among millions of people, and that prices sum it up in a way no planner can. Economists of many schools accept this point while disagreeing about how far markets can be left alone.",
      "**Time matters.** Supply is usually less responsive in the short run than in the long run (trees, buildings and skills take time). So the same demand shock can produce a large price jump now and a smaller lasting change later, as new sellers enter.",
      "**Equilibrium is a model, not a description of every moment.** Markets with search costs, contracts, regulations or market power may adjust slowly or settle elsewhere. Later lessons add these features: price controls, market structure, externalities and information problems.",
      "**Welfare.** Consumer surplus and producer surplus measure the gains from trade to buyers and sellers. In a competitive market with no externalities, total surplus is largest at the equilibrium. Interventions that move quantity away from it create a deadweight loss, unless they correct a market failure.",
      "**Positive and normative.** The model predicts effects (positive economics). Whether a price is fair, or rationing by price is right for a given good, is a normative question on which reasonable people disagree."
     ]
    },
    related:["supply-and-demand","elasticity","price-interventions","price-control-debates"],
    read:[{book:"osecon", where:"Chapter 3 “Demand and Supply”, Sections 3.1–3.3"}],
    sources:[{t:"OpenStax, Principles of Economics 3e (2022), Chapter 3 “Demand and Supply”", url:"https://openstax.org/details/books/principles-economics-3e"},{t:"Hayek, “The Use of Knowledge in Society”, American Economic Review 35(4), 1945 (Econlib reprint)", url:"https://www.econlib.org/library/Essays/hykKnw.html"}],
    checked:"2026-12"},

   {id:"price-control-debates", title:"Rent control and minimum wages: the evidence on each side", aka:["rent control","minimum wage","price ceiling debate","price floor debate","monopsony"], tags:["economics","markets","policy","debates"],
    summary:"What the simple model predicts for rent caps and minimum wages, what major studies have found, and where the debates stand, with dates and sources.",
    levels:{
     starter:[
      "Sometimes governments set prices by law. A **price ceiling** is a maximum, such as a cap on rents. A **price floor** is a minimum, such as a minimum wage.",
      "The simple supply-and-demand model predicts that a ceiling below the market price causes a shortage, and a floor above it causes a surplus. For rents, that means fewer homes for rent. For wages, it means fewer jobs than people who want them.",
      "Real markets are more complicated, so economists test these predictions with data. On rent control, studies usually find that tenants in controlled homes gain stability and lower rents, and that the supply of rental housing often falls. On minimum wages, studies disagree: many find small or no job losses from moderate rises, while others find losses, especially for young and less-skilled workers.",
      {key:"Both debates are about weighing real benefits against real costs. Good summaries show the evidence on each side, with dates and sources."}
     ],
     builder:[
      {h:"Rent control: key studies"},
      {list:[
        "**San Francisco** (Diamond, McQuade and Qian, *American Economic Review*, 2019): a 1994 vote extended rent control to small buildings built before 1980. Covered tenants were nearly 20% more likely to stay; covered landlords cut rental supply by 15%; city-wide rents rose 5.1%.",
        "**Cambridge, Massachusetts** (Autor, Palmer and Pathak, *Journal of Political Economy*, 2014): ending rent control in 1995 raised housing values by about 1.8 billion dollars from 1994 to 2004, much of it in never-controlled properties nearby.",
        "**Berlin**: a rent freeze in force from 23 February 2020 was declared void by the Federal Constitutional Court (order of 25 March 2021), on grounds of legislative power. The ifo Institute (2022) found slower rent growth for covered apartments and a fall of up to 60% in apartments advertised for rent.",
        "**Review**: Kholodilin (*Journal of Housing Economics*, 2024) concludes that rent control slows rent growth for controlled dwellings but has a wide range of adverse side effects."
      ]},
      {h:"Minimum wages: key studies"},
      {list:[
        "Card and Krueger (1994): no fall in New Jersey fast-food employment. Neumark and Wascher (2000): job losses, using payroll data.",
        "Cengiz, Dube, Lindner and Zipperer (*QJE*, 2019): across 138 US state increases (1979–2016), the number of low-wage jobs was essentially unchanged.",
        "Jardim and others (*AEJ: Economic Policy*, 2022): Seattle’s rise to 13 dollars reduced hours in low-wage jobs.",
        "Dustmann and others (*QJE*, 2022): Germany’s 2015 minimum wage raised wages with no employment loss, as workers moved to more productive firms.",
        "Reviews: Dube for HM Treasury (2019) found very muted employment effects; Neumark and Shirley (2022) found a clear majority of negative US estimates."
      ]}
     ],
     pro:[
      "**Why the results differ.** Studies measure different outcomes (jobs, hours, hiring, wages, rents, housing stock, mobility), for different groups, over different periods, after changes of different sizes. They also build comparison groups differently: nearby regions, earlier trends, or workers just above the new minimum. Much of the academic disagreement is about which comparison is most credible.",
      "**Theory beyond the simple model.** In labor markets with monopsony power (Joan Robinson, 1933), a moderate wage floor can raise pay without reducing employment, and may raise it. In rental markets, moving costs give landlords some power over sitting tenants, which supporters of stabilization stress. Both models still predict losses if the control is set far from the market price.",
      "**Measuring bite.** For minimum wages, compare the minimum with the local median wage (the OECD publishes this ratio for members). Effects found at 40–50% of the median may not apply at 70%. For rent control, note whether new buildings are exempt, whether rents reset between tenants, and how increases are indexed.",
      "**Weighing.** Even agreed facts leave a normative choice: how to weigh gains to current tenants or low-paid workers against losses to newcomers or to workers who lose hours. Alternatives each have their own trade-offs: building more housing, housing allowances, social housing, tax credits for low earners.",
      "**Reading a new study:** what changed, what was measured, compared with what, for whom, over what period, and who published it."
     ]
    },
    related:["price-interventions","reading-demand-and-supply","labor-markets-wages"],
    read:[{book:"osecon", where:"Chapter 3, Section 3.4 “Price Ceilings and Price Floors”; Chapter 14, Section 14.2"}],
    sources:[{t:"Diamond, McQuade and Qian, “The Effects of Rent Control Expansion on Tenants, Landlords, and Inequality: Evidence from San Francisco” (NBER Working Paper 24181; AER 2019)", url:"https://www.nber.org/papers/w24181"},{t:"Federal Constitutional Court of Germany, press release 28/2021 on the Berlin Rent Cap Act", url:"https://bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/EN/2021/bvg21-028.html"},{t:"HM Treasury, Impacts of minimum wages: review of the international evidence (Dube, 2019)", url:"https://www.gov.uk/government/publications/impacts-of-minimum-wages-review-of-the-international-evidence"}],
    checked:"2026-12"},

   {id:"costs-and-profit", title:"Costs, revenue and profit", aka:["fixed cost","variable cost","marginal cost","average cost","economic profit","sunk cost","shutdown"], tags:["economics","firms"],
    summary:"The kinds of cost a firm faces, how to find the most profitable output with marginal thinking, and the difference between accounting and economic profit.",
    levels:{
     starter:[
      "A firm’s **profit** is its total revenue minus its total cost. **Total revenue** is the price times the quantity sold.",
      "Costs come in two kinds. **Fixed costs**, such as rent or a loan payment, stay the same however much the firm produces, at least for a while. **Variable costs**, such as ingredients and hourly wages, rise as it produces more. Total cost is the two added together, and **average cost** is total cost divided by the number of units.",
      "The most useful idea is **marginal cost**: the extra cost of making one more unit. A firm makes the most profit by producing each unit that adds more to revenue than to cost, and stopping when the next unit would cost more than it brings in.",
      {key:"For decisions about one more unit, compare extra revenue with extra cost. Average cost and money already spent don’t decide it."}
     ],
     builder:[
      "**Finding marginal cost.** Subtract one row’s total cost from the next. Marginal cost often falls at first, as fixed equipment is used better, and then rises, as equipment and space become crowded. This rise is called diminishing returns.",
      "**The output rule.** A firm that can sell at a given price produces up to the point where marginal cost reaches the price. If the price rises, units that were not worth making become worth it, so the firm produces more. That is why supply curves slope up.",
      "**Accounting and economic profit.** Accounting profit subtracts explicit costs: money paid out. Economic profit also subtracts implicit costs: the opportunity cost of the owner’s time and money. A shop with an accounting profit of 50,000 can have a negative economic profit if its owner could earn more elsewhere.",
      "**Short run and long run.** In the short run, some inputs are fixed. A firm making a loss should keep producing if revenue covers its variable costs, because it must pay its fixed costs anyway. In the long run, all inputs can change. Firms that keep making economic losses leave the market; high economic profits attract new firms.",
      "**Sunk costs** are costs already paid that can’t be recovered. They are the same whatever you decide next, so good decisions ignore them."
     ],
     pro:[
      "**Marginal revenue.** For a price taker, the extra revenue from one more unit equals the price. A firm with market power must lower its price to sell more, so its marginal revenue is below the price. The general rule is to produce where marginal revenue equals marginal cost. This is how a monopoly chooses its output (Lesson 8).",
      "**Shutdown and exit.** In the textbook model, the short-run shutdown point is where price equals the minimum of average variable cost. The long-run break-even point is where price equals the minimum of average total cost. Between them, a firm makes losses but keeps operating until its fixed commitments end.",
      "**Economies of scale.** In the long run, average cost often falls as a firm grows, because fixed costs are spread over more output and specialized equipment becomes worthwhile. Very large economies of scale can lead to natural monopoly.",
      "**Real firms.** Owners may pursue goals other than profit, accounting rules can differ from economic costs (for example in how equipment is depreciated), and behavioral research shows that people often find it hard to ignore sunk costs. The model is a guide to good decisions as much as a description of all firms. It is also the basis for the supply curve: in a competitive market, the supply curve is built from firms’ marginal cost curves."
     ]
    },
    related:["market-structures","reading-demand-and-supply"],
    read:[{book:"osecon", where:"Chapter 7 “Production, Costs, and Industry Structure”, Sections 7.1 and 7.3; Chapter 8, Section 8.2"}],
    sources:[{t:"OpenStax, Principles of Economics 3e (2022), Chapter 7 “Production, Costs, and Industry Structure”", url:"https://openstax.org/details/books/principles-economics-3e"}],
    checked:"2026-12"},

   {id:"market-structures", title:"Market structures and competition law", aka:["perfect competition","monopoly","oligopoly","monopolistic competition","antitrust","cartels","merger control"], tags:["economics","firms","law"],
    summary:"The four market structures, why market power matters, and the three main jobs of competition law, with examples from several regions.",
    levels:{
     starter:[
      "Economists sort markets by how many sellers there are, how similar their products are and how easy it is for new firms to enter.",
      {list:["**Perfect competition**: many sellers of identical products. No one can change the price.","**Monopolistic competition**: many sellers of slightly different products, such as cafés.","**Oligopoly**: a few large sellers who watch each other, such as airlines.","**Monopoly**: one seller with no close substitute, protected by barriers to entry."]},
      "The fewer the rivals, the more **market power** a seller has: power to raise prices without losing all its customers. A monopoly usually charges more and sells less than a competitive market would.",
      "**Competition law** (antitrust law in the US) protects competition. It bans cartels, stops dominant firms from abusing their power, and reviews mergers.",
      {key:"Being big is not illegal. Fixing prices with rivals, or abusing a dominant position, usually is."}
     ],
     builder:[
      "**Barriers to entry** keep rivals out: patents and licenses, control of a key resource, huge fixed costs (natural monopoly, as with water networks) and network effects.",
      "**Oligopoly and cartels.** In an oligopoly, firms could earn more if they all kept prices high, but each gains by secretly cutting its price. This prisoner’s dilemma makes cartels both tempting and unstable. Leniency programs reward the first member to confess. In the EU truck cartel (decision of 19 July 2016), MAN received immunity; the other four makers were fined about 2.93 billion euros for coordinating prices from 1997 to 2011.",
      {table:[["Place","Main law","Enforcer"],["United States","Sherman Act 1890; Clayton Act 1914","Department of Justice; FTC"],["European Union","Articles 101 and 102 TFEU","European Commission"],["Japan","Antimonopoly Act 1947","Japan Fair Trade Commission"],["India","Competition Act 2002","Competition Commission of India (2003)"],["South Africa","Competition Act 1998","Competition Commission and Tribunal"],["Brazil","Law 12,529 of 2011","CADE"],["China","Anti-Monopoly Law 2007, in force 2008 (amended 2022)","SAMR"]]},
      "**Abuse of dominance.** In Google Shopping, the European Commission decided in 2017 that Google had favored its own comparison shopping service in search results, and fined it about 2.4 billion euros. The EU Court of Justice upheld the decision on 10 September 2024 (case C-48/22 P)."
     ],
     pro:[
      "**Efficiency.** In long-run perfect competition, price equals marginal cost and minimum average cost. With market power, price is above marginal cost and some trades that would benefit both sides don’t happen (a deadweight loss).",
      "**Patents and natural monopolies** show that market power can be a deliberate policy choice (to reward invention) or the cheapest way to supply a good (with regulation of prices or quality).",
      "**Goals of competition law.** Many authorities focus on consumer welfare: prices, quality, choice and innovation. Others add wider aims. South Africa’s Competition Act lists employment, fair chances for small and medium-sized businesses, and a wider spread of ownership, in particular for historically disadvantaged people. Debates continue about digital platforms, network effects and data (the EU’s Digital Markets Act, 2022, adds rules for very large platforms), and about whether competition policy should consider wages and workers’ bargaining power.",
      "**Measuring concentration.** Authorities often use market shares and indices such as the Herfindahl–Hirschman Index in merger review, though a concentrated market isn’t always uncompetitive, and the right market definition is often the hardest question. Is the market “soft drinks” or “all drinks”? “Taxis” or “all city transport”? A narrow definition makes firms look powerful; a wide one makes them look small. Authorities test this by asking whether buyers would switch if prices rose by a small amount."
     ]
    },
    related:["costs-and-profit","labor-markets-wages"],
    read:[{book:"osecon", where:"Chapters 8–11 (perfect competition, monopoly, monopolistic competition and oligopoly, antitrust policy)"}],
    sources:[{t:"European Commission, “Antitrust: Commission fines truck producers € 2.93 billion for participating in a cartel” (IP/16/2582)", url:"https://ec.europa.eu/commission/presscorner/detail/en/IP_16_2582"},{t:"Court of Justice of the EU, press release 135/24, Google and Alphabet v Commission (Google Shopping), 10 September 2024", url:"https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240135en.pdf"},{t:"Competition Commission of India, About us", url:"https://cci.gov.in/about-us"}],
    checked:"2026-12"},

   {id:"labor-markets-wages", title:"Labor markets: why wages differ", aka:["labor demand","labor supply","derived demand","human capital","compensating differential","monopsony","unions","wage discrimination"], tags:["economics","labor"],
    summary:"How labor demand and supply set wages, and four reasons wages differ: human capital, compensating differentials, bargaining power and discrimination.",
    levels:{
     starter:[
      "In a labor market, workers are the sellers, employers are the buyers, and the wage is the price.",
      "Employers want workers because customers want what the workers make, so labor demand is a **derived demand**. An employer hires one more worker if the value that worker adds is at least as much as the wage.",
      "Wages differ for several reasons. Workers with more skills (**human capital**) usually earn more. Dangerous or unpleasant jobs usually pay extra (**compensating differentials**). Employers or unions with **bargaining power** can push wages down or up. And **discrimination** can lower pay or job chances for some groups.",
      {key:"A wage is a price, shaped by demand and supply for each skill, by job conditions, by power and rules, and sometimes by discrimination."}
     ],
     builder:[
      "**Labor demand** shifts with demand for the product, the product’s price, workers’ productivity and the cost of other inputs such as machines. **Labor supply** shifts with population, migration, training and pay in other jobs.",
      "**Human capital.** Psacharopoulos and Patrinos (*Education Economics*, 2018), reviewing 1,120 estimates from 139 countries, found an average private return of about 9% a year for one more year of schooling, higher for women and in low-income countries. Part of measured returns may reflect ability or family background, which researchers try to separate out. Some of education’s effect may also be signaling (Spence, 1973).",
      "**Compensating differentials** were described by Adam Smith in *The Wealth of Nations* (1776). They explain extra pay for night shifts, danger, remote locations and unpleasant work. They also explain why some pleasant or secure jobs attract workers at lower pay.",
      "**Bargaining power.** Monopsony (Joan Robinson, 1933) lets employers pay below a competitive wage. Trade unions bargain collectively for members. Their effects on wages are clearer than their effects on employment, which are debated and depend on employer power.",
      "**Discrimination.** Field experiments test it directly. Bertrand and Mullainathan (*American Economic Review*, 2004) found that résumés with names common among white Americans received 50% more callbacks than identical résumés with names common among Black Americans."
     ],
     pro:[
      "**Decomposing pay gaps.** Researchers split an average gap between groups into a part explained by measured characteristics (hours, experience, occupation, industry) and an unexplained part. The unexplained part may include discrimination and unmeasured factors. The explained part can also reflect earlier unequal treatment, such as occupational segregation, so neither part maps neatly onto “fair” or “unfair”.",
      "**Technology and wages.** New technology can complement some tasks and replace others. The effect on wages depends on which tasks a job contains and how fast workers can retrain, which links to the debates on automation in the Sociology units.",
      "**Institutions.** Collective bargaining coverage, minimum wages, employment protection and the strength of enforcement vary widely across countries and explain part of international differences in wage inequality.",
      "**Caution with averages.** Returns to schooling and pay gaps differ by country, field, period and group. Use the source’s definitions and dates when quoting a figure.",
      "**Signaling versus skills.** If education raises pay partly because it signals ability (Spence, 1973), as well as because it builds skills, then the private return to schooling can be larger than its value to society. Researchers use natural experiments, such as changes in the school-leaving age, to separate the two. Most such studies still find substantial returns, but the debate about how much is signaling continues.",
      "**Migration and wages.** Immigration shifts labor supply, but immigrants also buy goods and start firms, which raises labor demand. The effects on local wages are debated; International Studies, Units 24–27 discuss migration in depth."
     ]
    },
    related:["price-control-debates","market-structures","information-problems"],
    read:[{book:"osecon", where:"Chapter 4, Section 4.1; Chapter 14 “Labor Markets and Income”"}],
    sources:[{t:"Psacharopoulos and Patrinos, “Returns to Investment in Education: A Decennial Review of the Global Literature” (World Bank, 2018)", url:"https://openknowledge.worldbank.org/entities/publication/604f36b2-3890-5fbe-929c-6576f29dd109"},{t:"Bertrand and Mullainathan, “Are Emily and Greg More Employable than Lakisha and Jamal?” (NBER Working Paper 9873; AER 2004)", url:"https://www.nber.org/papers/w9873"}],
    checked:"2026-12"},

   {id:"fixing-externalities", title:"Fixing externalities: rules, taxes, permits and bargaining", aka:["externalities","Pigouvian tax","carbon tax","cap and trade","emissions trading","Coase theorem","congestion charge"], tags:["economics","environment","policy"],
    summary:"Why markets make too much of goods with external costs and too little of goods with external benefits, and how four tools try to fix that.",
    levels:{
     starter:[
      "An **externality** is a cost or benefit of an activity that falls on people outside the deal. Pollution is a negative externality; a vaccination that protects others is a positive one.",
      "Because the price leaves these effects out, markets make **too much** of goods with external costs and **too little** of goods with external benefits.",
      "There are four main fixes. **Rules** set limits directly. **Pigouvian taxes** make polluters pay for the harm. **Cap and trade** fixes the total amount of pollution and lets firms trade permits. **Bargaining** between the people involved can work when few people are affected and rights are clear.",
      {key:"The goal is to make people count the full cost or benefit of what they do, at the lowest possible total cost."}
     ],
     builder:[
      "**Pigouvian taxes** are named after Arthur Pigou, *The Economics of Welfare* (1920). Sweden introduced a carbon tax in 1991 at 250 kronor a tonne of CO₂; in 2026 the rate for coal and natural gas is 1,520 kronor (Swedish government). Singapore’s Electronic Road Pricing, in use since 1 April 1998, charges drivers by place and time, replacing the Area Licensing Scheme of 1975.",
      "**Cap and trade.** The US Acid Rain Program, created by the Clean Air Act Amendments of 1990, capped sulfur dioxide from power plants and allowed trading of allowances. The EU Emissions Trading System began in 2005. Trading lets firms that can cut cheaply cut more, so the same total cut costs less.",
      "**Bargaining.** Ronald Coase, “The Problem of Social Cost” (1960), showed that with clear property rights and low bargaining costs, the people affected can reach an efficient result; the law decides who pays. With many people affected, bargaining costs are too high.",
      "**Positive externalities** call for subsidies, public provision or patents: vaccination programs, public research funding.",
      "**Rules** (command and control) remain common: emission limits, required technologies and bans on dangerous chemicals. They are easy to understand and check, but they give firms no reason to cut further once the limit is met, and they ignore differences in firms’ costs. OpenStax, Section 12.2, gives US examples."
     ],
     pro:[
      "**Price or quantity?** A tax fixes the price of pollution but leaves the quantity uncertain; a cap fixes the quantity but leaves the price uncertain. Which is better depends on how fast damage rises with pollution and how uncertain the costs of cutting are. Hybrid designs add price floors or ceilings to permit markets.",
      "**Measuring harm.** Setting a Pigouvian tax needs an estimate of the damage per unit, such as the social cost of carbon. Estimates vary widely with assumptions about climate damage and discounting of future harm.",
      "**Distribution and leakage.** Energy taxes can take a larger share of poorer households’ income; revenue recycling (such as equal per-person rebates) can offset this. A carbon price in one country can shift production abroad (carbon leakage), one motive for border carbon adjustments.",
      "**Rules still matter** where monitoring is hard, where very dangerous substances are involved, or where information problems stop firms and households from responding to prices.",
      "**Politics.** Price-based tools make costs visible, which can make them unpopular even when they are cheaper overall. Some carbon prices have been ended after political opposition: Australia repealed its carbon price in 2014, and Canada removed its consumer carbon price in April 2025. Design choices such as returning the revenue, phasing in the price and protecting the most exposed households affect whether a policy lasts. International Studies, Unit 17 discusses carbon pricing between countries, including Article 6 of the Paris Agreement."
     ]
    },
    related:["commons-governance","nudges-and-biases"],
    read:[{book:"osecon", where:"Chapter 12 “Environmental Protection and Negative Externalities”, Sections 12.1–12.3"}],
    sources:[{t:"Government Offices of Sweden, Sweden’s carbon tax", url:"https://government.se/carbontax"},{t:"US EPA, Emission trading results", url:"https://epa.gov/emissions-trading/emission-trading-results"},{t:"National Library Board Singapore, Electronic Road Pricing system (Infopedia)", url:"https://eresources.nlb.gov.sg/infopedia/articles/SIP_832__2009-01-05.html"}],
    checked:"2026-12"},

   {id:"information-problems", title:"Information problems: lemons, adverse selection and moral hazard", aka:["asymmetric information","market for lemons","adverse selection","moral hazard","signaling","screening"], tags:["economics","markets","insurance"],
    summary:"How hidden information can shrink markets, the difference between adverse selection and moral hazard, and the tools that reduce both.",
    levels:{
     starter:[
      "Often one side of a deal knows more than the other. A used-car seller knows the car’s faults; a person buying insurance knows their own habits. Economists call this **asymmetric information**.",
      "Hidden information causes two problems. **Adverse selection** happens before a deal: the people most eager to trade are often the ones the other side would least like, such as high-risk customers buying insurance. **Moral hazard** happens after a deal: people who are protected from a risk may take less care.",
      "Markets and governments use many tools to reduce these problems: warranties, reviews, inspections, deductibles, licenses and laws that require sellers to share information.",
      {key:"Adverse selection is about who signs up. Moral hazard is about how people behave once they have signed up."}
     ],
     builder:[
      "**The lemons problem.** George Akerlof (*Quarterly Journal of Economics*, 1970) showed that if buyers can’t tell good used cars from bad ones, they offer an average price. Owners of good cars then withdraw, the average quality falls, and the market can shrink until mostly bad cars are traded.",
      "**Insurance spirals.** If an insurer charges everyone the average cost, low-risk customers may leave; the average cost rises, the premium rises, and more leave. Remedies include requiring everyone to be covered, group insurance, and public provision.",
      "**Signaling.** Michael Spence (1973) showed how the better-informed side can send a costly signal, such as a warranty or a qualification, that low-quality types can’t easily copy.",
      "**Screening.** The less-informed side offers a menu of contracts that makes customers reveal their type, such as insurance plans with different deductibles (Rothschild and Stiglitz, 1976).",
      "Akerlof, Spence and Stiglitz shared the 2001 Nobel prize in economics for this work.",
      "**Moral hazard** happens after a deal. Insurance customers may take less care; a borrower may take more risk with borrowed money. Remedies include deductibles and co-payments, which leave part of each loss with the customer, and monitoring, such as checks on how a loan is used.",
      "**Everyday examples** are easy to find: second-hand phones, home repairs, online sellers, job applicants, food quality. In each, ask who knows more, what they could hide, and what signal, screen, review or rule reduces the gap."
     ],
     pro:[
      "**Moral hazard beyond insurance.** Employment contracts (effort is hard to observe), lending (borrowers may take more risk) and financial rescues (banks that expect support may take more risk) all show it. Remedies include co-payments, collateral, performance pay and regulation; International Studies, Unit 16 discusses the banking case.",
      "**Credit markets.** Hidden information about borrowers can lead banks to ration credit instead of raising interest rates, because higher rates can drive away safer borrowers.",
      "**Platforms and reviews** reduce information gaps but create new problems: fake reviews, selection in who leaves reviews, and rating inflation.",
      "**Policy.** Mandatory disclosure, licensing and warranties reduce information problems but have costs (compliance, barriers to entry). Whether a mandate improves welfare depends on how large the information problem is and how well the rule is enforced.",
      "**Health insurance design.** Many countries combine several tools against adverse selection: a requirement to be insured, rules on what insurers may charge different people, subsidies, and pooling through employers or the state. Each choice trades off fairness, cost and choice, and countries make different decisions.",
      "**Signals can be wasteful.** If a qualification mainly signals ability, people may spend time and money on it that adds little to their skills. Economists debate how large this effect is for education."
     ]
    },
    related:["nudges-and-biases","labor-markets-wages"],
    read:[{book:"osecon", where:"Chapter 16 “Information, Risk, and Insurance”, Sections 16.1–16.2"}],
    sources:[{t:"Nobel Prize, The Prize in Economic Sciences 2001: popular information (markets with asymmetric information)", url:"https://www.nobelprize.org/prizes/economic-sciences/2001/popular-information/"}],
    checked:"2026-12"},

   {id:"nudges-and-biases", title:"Behavioral economics and the nudge debate", aka:["behavioral economics","nudge","default effect","loss aversion","present bias","choice architecture","nudge units"], tags:["economics","psychology","policy","debates"],
    summary:"Predictable patterns in how people choose, what a nudge is, and the evidence and arguments on each side of the debate about nudging.",
    levels:{
     starter:[
      "The standard economic model assumes people know what they want, weigh costs and benefits carefully and stick to their plans. **Behavioral economics** tests this with psychology and experiments.",
      "It finds predictable patterns. **Loss aversion**: losing hurts more than gaining the same amount pleases. **Present bias**: now counts much more than later. **Default effect**: people tend to stay with what happens if they do nothing. **Anchoring**: a first number pulls later judgments toward it.",
      "A **nudge** is a change in how choices are presented that steers people without removing options or changing money incentives much. Automatic enrollment in pension plans is the best-known example: in one US company, participation among new workers rose from 37% to about 86% (Madrian and Shea, 2001).",
      {key:"Defaults and presentation change choices. How much they change them, and whether governments should use them, are debated."}
     ],
     builder:[
      "**History.** Herbert Simon described bounded rationality in the 1950s. Daniel Kahneman and Amos Tversky published prospect theory in *Econometrica* (1979). Kahneman received the Nobel prize in economics in 2002 and Richard Thaler in 2017. Thaler and Cass Sunstein’s *Nudge* (2008) popularized the policy use.",
      "**Nudge units.** The UK set up its Behavioural Insights Team in 2010; many governments followed. The UK’s workplace pension automatic enrollment (Pensions Act 2008, from 2012) applies the default idea at national scale.",
      "**Evidence on size.** DellaVigna and Linos (*Econometrica*, 2022) studied 126 trials by two US nudge units, covering more than 23 million people. They found an average effect of 1.4 percentage points (8.1%), against 8.7 points in nudge studies published in academic journals. Mertens and colleagues (*PNAS*, 2022) estimated a small-to-medium average effect across more than 200 studies. Maier and colleagues (*PNAS*, 2022) re-analyzed it and found little evidence of an effect after adjusting for publication bias. Defaults remain among the strongest and best-replicated nudges.",
      "**Kinds of nudge.** Common types include defaults (automatic enrollment), simplification (shorter forms), reminders (text messages before a deadline), social comparisons (“most people in your area pay on time”), and changes to the order or position of options. They differ a lot in how well they work, so each needs testing in its own setting."
     ],
     pro:[
      "**Arguments for.** Every choice has a presentation and often a default, so designers can’t avoid influencing choices. Nudges are cheap, keep freedom of choice (the idea Thaler and Sunstein called libertarian paternalism) and can be tested with randomized trials.",
      "**Arguments against.** Nudges can be manipulative or lack transparency; officials may not know what is best for each person; firms use the same techniques for profit (sometimes called “sludge” when friction is added to keep people from leaving). Some argue nudges can distract from stronger tools such as taxes, rules or redistribution.",
      "**Reading the evidence.** Publication bias inflates average effects in academic literatures; scaled-up trials by public agencies usually show smaller effects. Effects can also fade over time or vary across settings. Good practice is to pre-register trials, publish null results and compare nudges with other tools on cost and size of effect.",
      "**Beyond nudges.** Behavioral findings also inform the design of taxes, pensions, health insurance choices and consumer protection rules. For example, rules may limit hidden fees or require a clear summary of a loan’s total cost, because buyers pay little attention to small print.",
      "**Replication.** Some famous findings in behavioral science have not replicated well in larger studies, while others, such as default effects and loss aversion in many settings, have held up. Treat a single striking study with caution until others confirm it."
     ]
    },
    related:["information-problems","fixing-externalities"],
    read:[{book:"osecon", where:"Chapter 6, Section 6.3 “Behavioral Economics: An Alternative Framework for Consumer Choice”"}],
    sources:[{t:"DellaVigna and Linos, “RCTs to Scale: Comprehensive Evidence from Two Nudge Units” (NBER Working Paper 27594; Econometrica 2022)", url:"https://www.nber.org/papers/w27594"},{t:"Madrian and Shea, “The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior” (NBER Working Paper 7682; QJE 2001)", url:"https://www.nber.org/papers/w7682"},{t:"Maier and others, “No evidence for nudging after adjusting for publication bias”, PNAS 2022", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"quantity-demanded", term:"Quantity demanded", def:"The amount of a good buyers want to buy at one particular price. A change in the good’s own price changes the quantity demanded: a movement along the demand curve.", codex:"reading-demand-and-supply"},
   {id:"law-of-demand", term:"Law of demand", def:"Other things being equal, when a good’s price rises, buyers want less of it, and when its price falls, they want more.", codex:"reading-demand-and-supply"},
   {id:"demand-curve", term:"Demand curve", def:"A graph of a demand schedule, with price going up and quantity going across. It usually slopes down from left to right.", codex:"reading-demand-and-supply"},
   {id:"demand-shift", term:"Shift in demand", def:"A move of the whole demand curve, because something other than the good’s own price changed: income, prices of related goods, tastes, the number of buyers or expectations. Right means more is wanted at every price; left means less.", codex:"reading-demand-and-supply"},
   {id:"normal-good", term:"Normal good", def:"A good people buy more of when their income rises, such as restaurant meals or travel for most people.", codex:"reading-demand-and-supply"},
   {id:"inferior-good", term:"Inferior good", def:"A good people buy less of when their income rises, because they switch to something they prefer. The word is technical and says nothing about quality.", codex:"reading-demand-and-supply"},
   {id:"substitute-good", term:"Substitute", def:"A good that can replace another, such as tea for coffee. When one gets more expensive, demand for the other rises.", codex:"reading-demand-and-supply"},
   {id:"complementary-good", term:"Complement", def:"A good used together with another, such as printers and ink. When one gets more expensive, demand for the other falls.", codex:"reading-demand-and-supply"},
   {id:"quantity-supplied", term:"Quantity supplied", def:"The amount sellers are willing to offer for sale at one particular price. A change in the good’s own price changes the quantity supplied: a movement along the supply curve.", codex:"reading-demand-and-supply"},
   {id:"law-of-supply", term:"Law of supply", def:"Other things being equal, when a good’s price rises, sellers offer more of it, and when its price falls, they offer less.", codex:"reading-demand-and-supply"},
   {id:"supply-curve", term:"Supply curve", def:"A graph of a supply schedule, with price going up and quantity going across. It usually slopes up from left to right.", codex:"reading-demand-and-supply"},
   {id:"supply-shift", term:"Shift in supply", def:"A move of the whole supply curve, because something other than the good’s own price changed: input costs, technology, weather, the number of sellers, taxes or subsidies, or expectations. Right means more is offered at every price.", codex:"reading-demand-and-supply"},
   {id:"price-signal", term:"Price signal", def:"The information a price carries. A rising price tells buyers to use less and sellers to make more; a falling price tells them the opposite. People can respond without knowing the cause.", codex:"reading-demand-and-supply"},
   {id:"price-elasticity-of-supply", term:"Price elasticity of supply", def:"How strongly the quantity supplied responds to a change in price: the percentage change in quantity supplied divided by the percentage change in price. Supply is usually less elastic in the short run than in the long run.", codex:"elasticity"},
   {id:"total-revenue", term:"Total revenue", def:"All the money a seller receives from sales: the price times the quantity sold.", codex:"costs-and-profit"},
   {id:"rent-control", term:"Rent control", def:"Rules that limit the rent a landlord may charge, or how fast rent may rise. Strict caps are a kind of price ceiling; many modern systems limit yearly increases instead.", codex:"price-control-debates"},
   {id:"minimum-wage", term:"Minimum wage", def:"The lowest hourly (or daily or monthly) pay that employers may legally pay. It is a kind of price floor in the labor market.", codex:"price-control-debates"},
   {id:"monopsony", term:"Monopsony", def:"A market with one buyer, or a few buyers with power to set the price. In labor markets, it means employers can pay less than workers would earn in a competitive market. The economist Joan Robinson introduced the term in 1933.", codex:"labor-markets-wages"},
   {id:"fixed-cost", term:"Fixed cost", def:"A cost that doesn’t change with how much a firm produces in the short run, such as rent or a loan payment.", codex:"costs-and-profit"},
   {id:"variable-cost", term:"Variable cost", def:"A cost that rises as a firm produces more, such as ingredients, materials or hourly wages.", codex:"costs-and-profit"},
   {id:"average-cost", term:"Average cost", def:"Total cost divided by the number of units produced: the cost per unit.", codex:"costs-and-profit"},
   {id:"marginal-cost", term:"Marginal cost", def:"The extra cost of producing one more unit (or one more batch). A firm compares it with the extra revenue the unit brings.", codex:"costs-and-profit"},
   {id:"profit", term:"Profit", def:"Total revenue minus total cost. Accounting profit subtracts only the costs a firm pays out; economic profit also subtracts opportunity costs, such as the owner’s time and money.", codex:"costs-and-profit"},
   {id:"economic-profit", term:"Economic profit", def:"Total revenue minus all costs, including implicit costs: the opportunity cost of the owner’s time and money. Zero economic profit means the owner earns as much as in their next best choice.", codex:"costs-and-profit"},
   {id:"perfect-competition", term:"Perfect competition", def:"A market model with many small sellers of identical products, easy entry and exit, and good information. No seller can change the market price.", codex:"market-structures"},
   {id:"monopolistic-competition", term:"Monopolistic competition", def:"A market with many sellers of products that are similar but not the same, such as restaurants or hair salons. Each seller has a little power over its own price.", codex:"market-structures"},
   {id:"oligopoly", term:"Oligopoly", def:"A market with a few large sellers, each of which must think about how the others will react. Examples often include airlines and mobile networks.", codex:"market-structures"},
   {id:"monopoly", term:"Monopoly", def:"A market with one seller of a product that has no close substitute, protected by barriers to entry.", codex:"market-structures"},
   {id:"barriers-to-entry", term:"Barriers to entry", def:"Things that make it hard for new firms to enter a market, such as patents, licenses, control of a key resource, very large set-up costs or network effects.", codex:"market-structures"},
   {id:"cartel", term:"Cartel", def:"A group of firms that agree to fix prices, share out markets or limit output instead of competing. Most competition laws ban cartels.", codex:"market-structures"},
   {id:"competition-law", term:"Competition law", def:"Laws that protect competition: they ban cartels and abuse of a dominant position, and review mergers. In the United States it is usually called antitrust law.", codex:"market-structures"},
   {id:"compensating-differential", term:"Compensating differential", def:"Extra pay that makes up for an unpleasant, dangerous or inconvenient job, such as night shifts or work at height.", codex:"labor-markets-wages"},
   {id:"pigouvian-tax", term:"Pigouvian tax", def:"A tax on an activity that harms others, set to match the harm, so buyers and sellers pay the full cost. It is named after the economist Arthur Pigou (1920).", codex:"fixing-externalities"},
   {id:"cap-and-trade", term:"Cap and trade", def:"A system that caps total pollution and gives or sells permits for it. Firms can buy and sell permits, so cuts are made where they are cheapest.", codex:"fixing-externalities"},
   {id:"coase-theorem", term:"Coase theorem", def:"The idea, from Ronald Coase’s 1960 article, that if property rights are clear and bargaining is cheap, the people affected can bargain their way to an efficient result without a tax or rule.", codex:"fixing-externalities"},
   {id:"asymmetric-information", term:"Asymmetric information", def:"A situation where one side of a deal knows more than the other, such as a seller who knows a used car’s faults.", codex:"information-problems"},
   {id:"adverse-selection", term:"Adverse selection", def:"A problem before a deal: hidden information means the people most eager to trade are often the ones the other side would least like, such as high-risk buyers of insurance.", codex:"information-problems"},
   {id:"signaling", term:"Signaling and screening", def:"Two ways to deal with hidden information. Signaling: the side that knows more sends a costly signal, such as a warranty or a qualification. Screening: the side that knows less designs choices that make the other side reveal information.", codex:"information-problems"},
   {id:"behavioral-economics", term:"Behavioral economics", def:"A branch of economics that uses psychology and experiments to study how people really decide, including habits, biases and limits on attention.", codex:"nudges-and-biases"},
   {id:"nudge", term:"Nudge", def:"A change in how choices are presented that steers people in a predictable direction without banning any option or changing money incentives much, such as a default option.", codex:"nudges-and-biases"},
   {id:"default-effect", term:"Default effect", def:"The tendency of people to stay with the option that applies if they do nothing, such as being enrolled in a pension plan unless they opt out.", codex:"nudges-and-biases"},
   {id:"loss-aversion", term:"Loss aversion", def:"The finding that a loss feels worse than a gain of the same size feels good. It was a central part of Kahneman and Tversky’s prospect theory (1979).", codex:"nudges-and-biases"},
   {id:"present-bias", term:"Present bias", def:"The tendency to give too much weight to now compared with later, for example planning to save next month but spending today.", codex:"nudges-and-biases"}
  ],
  bank:[
   /* ---- Lesson 1 (e2u14-l1) ---- */
   {id:"e2u14-q01", lesson:"e2u14-l1", level:1, q:"What does the law of demand say?", options:[
     {t:"Other things equal, a higher price lowers the quantity demanded", ok:true, why:"Correct. Only the price changes; buyers respond by wanting less."},
     {t:"Higher demand for a good always leads to a higher price for that good", why:"That is about how markets reach a new price (Lesson 4), not the law of demand."},
     {t:"People always buy more when they earn more", why:"That is true for normal goods only, and it is about income, not price."},
     {t:"Sellers offer more at higher prices", why:"That is the law of supply, about sellers (Lesson 2)."}]},
   {id:"e2u14-q02", lesson:"e2u14-l1", level:1, q:"On a standard demand-and-supply graph, what goes on the vertical axis (up)?", options:[
     {t:"Price", ok:true, why:"Correct. By tradition, price goes up the side and quantity goes across."},
     {t:"Quantity", why:"Quantity goes across the bottom, on the horizontal axis."},
     {t:"Income", why:"Income is a shifter of demand. It isn’t shown on either axis."},
     {t:"Time", why:"A demand curve shows one moment, not a change over time."}]},
   {id:"e2u14-q03", lesson:"e2u14-l1", level:2, q:"Printers become much cheaper. What happens in the market for printer **ink**?", options:[
     {t:"Demand for ink shifts to the right", ok:true, why:"Correct. Ink is a complement of printers. More printers in use means people want more ink at every ink price."},
     {t:"Demand for ink shifts to the left", why:"That would happen if printers became **more expensive**. Complements move together."},
     {t:"The quantity of ink demanded falls along the curve", why:"A movement along the ink curve needs a change in the price of ink itself."},
     {t:"Nothing happens, because ink is a different good", why:"Related goods matter. Goods used together affect each other’s demand."}]},
   {id:"e2u14-q04", lesson:"e2u14-l1", level:2, q:"Incomes rise across a country, and people buy **less** of the cheapest kind of flour. For these buyers, that flour is…", options:[
     {t:"an inferior good", ok:true, why:"Correct. An inferior good is one people buy less of when their income rises. The word is technical, not a comment on quality."},
     {t:"a normal good", why:"People buy **more** of a normal good when their income rises."},
     {t:"a complement", why:"A complement is used together with another good. This is about income, not related goods."},
     {t:"a status good", why:"A status good is wanted partly because it is expensive. Cheap flour doesn’t fit."}]},
   {id:"e2u14-q05", lesson:"e2u14-l1", level:3, q:"Kwame reads: “Train fares rose 20% and train travel fell 5%. At the same time, gasoline prices doubled.” He wants to know how train travelers respond to fares alone. What is the problem?", options:[
     {t:"More expensive gasoline probably shifted demand for trains to the right, mixing two effects", ok:true, why:"Correct. Driving is a substitute for trains. More expensive gasoline pushes people toward trains at every fare. So the 5% fall understates how much the fare rise alone would have cut travel."},
     {t:"There is no problem: the law of demand explains the 5% fall", why:"The law of demand holds other things equal. Here something else changed at the same time, so the numbers mix two effects."},
     {t:"Gasoline and trains are complements, so train travel should have risen when gasoline got dearer", why:"Cars (using gasoline) and trains are substitutes for most trips, not complements."},
     {t:"Fares can’t affect demand, only gasoline prices can", why:"Fares do change the quantity demanded. The issue is separating the two effects."}]},
   {id:"e2u14-q06", lesson:"e2u14-l1", level:3, q:"Rumors spread that the price of cooking oil will double next month. Shops sell out this week. How would an economist describe this week?", options:[
     {t:"Expectations shifted demand to the right, so people bought more at today’s price", ok:true, why:"Correct. Expectations of a higher future price raise demand now. The whole curve moved; the price didn’t have to change first."},
     {t:"The quantity demanded rose because the price fell", why:"Nothing says the price fell. The change came from expectations."},
     {t:"Supply rose because sellers expected higher prices", why:"The story is about buyers rushing to buy. Sellers’ expectations would affect supply, a different curve."},
     {t:"The law of demand failed, because people bought more of a good that will cost more", why:"The law of demand is about today’s price, other things equal. A change in expectations is one of the things that shift demand."}]},
   /* ---- Lesson 2 (e2u14-l2) ---- */
   {id:"e2u14-q07", lesson:"e2u14-l2", level:1, q:"Which way does a supply curve usually slope?", options:[
     {t:"Up to the right: more is offered at higher prices", ok:true, why:"Correct. That is the law of supply drawn as a graph."},
     {t:"Down to the right: less is offered at higher prices", why:"That is the shape of a demand curve, for buyers."},
     {t:"Flat: sellers offer the same at any price", why:"A flat line would mean sellers respond without limit at one price. Usually they offer more as the price rises."},
     {t:"It has no usual shape", why:"Supply curves usually slope up, because extra output costs more and new sellers join at higher prices."}]},
   {id:"e2u14-q08", lesson:"e2u14-l2", level:1, q:"What is a “shift in supply”?", options:[
     {t:"A change in how much sellers offer at every price, caused by something other than the good’s own price", ok:true, why:"Correct. Costs, technology, weather, the number of sellers, taxes and expectations shift the whole curve."},
     {t:"A change in the quantity supplied that is caused only by a change in the good’s own price, with nothing else changing", why:"That is a movement along the supply curve, not a shift."},
     {t:"A change in what buyers want", why:"That would be a change in demand."},
     {t:"A move of production from one country to another", why:"In everyday speech “shift” can mean that, but in economics a shift in supply means the whole curve moves."}]},
   {id:"e2u14-q09", lesson:"e2u14-l2", level:2, q:"A government starts paying furniture makers a subsidy for each chair they make. What happens to the supply of chairs?", options:[
     {t:"It shifts right: makers offer more chairs at every price", ok:true, why:"Correct. A subsidy per unit works like a fall in costs."},
     {t:"It shifts left: makers offer fewer chairs at every price", why:"That would happen with a tax per chair, not a subsidy."},
     {t:"The quantity supplied rises along the same curve", why:"A movement along the curve needs a change in the chair price itself. The subsidy changes sellers’ costs, so the whole curve moves."},
     {t:"Nothing changes, because subsidies affect buyers", why:"A subsidy paid to sellers changes sellers’ costs, so it affects supply."}]},
   {id:"e2u14-q10", lesson:"e2u14-l2", level:2, q:"Cocoa prices rise sharply this year. Why might the amount of cocoa farmers offer rise only a little this year?", options:[
     {t:"New cocoa trees need several years before they give a harvest", ok:true, why:"Correct. In the short run farmers can only harvest the trees they already have, so supply responds slowly."},
     {t:"The law of supply doesn’t apply to farm goods", why:"It does apply. The point is that the response takes time."},
     {t:"Higher prices shift supply to the left", why:"A higher price causes a movement along the supply curve, toward more, not a shift to the left."},
     {t:"Buyers want less cocoa at higher prices, so farmers have no reason to grow more", why:"That is true (the law of demand), but the question is about how much sellers can offer."}]},
   {id:"e2u14-q11", lesson:"e2u14-l2", level:3, q:"Sione grows both taro and sweet potatoes on the same land. The price of sweet potatoes rises by half; the price of taro doesn’t change. What happens in the **taro** market?", options:[
     {t:"Taro supply shifts left, as Sione and others plant more sweet potatoes", ok:true, why:"Correct. Taro and sweet potatoes compete for the same land. A better price for one makes farmers offer less of the other at every taro price."},
     {t:"The quantity of taro supplied rises along the curve", why:"Taro’s own price didn’t change, so there is no movement along the taro curve."},
     {t:"Taro supply shifts right, because farmers are richer from selling sweet potatoes", why:"Being richer doesn’t make farmers grow more taro. The higher sweet potato price pulls land away from taro."},
     {t:"Nothing changes in the taro market", why:"Prices of other goods sellers could produce are a shifter of supply."}]},
   {id:"e2u14-q12", lesson:"e2u14-l2", level:3, q:"A news report says: “Fuel prices doubled, so fishing fleets cut trips and fish prices rose.” Which reading is correct?", options:[
     {t:"Higher fuel costs shifted fish supply left, and the fish price rose", ok:true, why:"Correct. Fuel is an input. More expensive fuel means fishers offer less at every fish price, so supply shifts left."},
     {t:"Higher fish prices caused fleets to cut trips", why:"The order is reversed. The cost rise came first; the price rise followed."},
     {t:"Demand for fish shifted left because of fuel prices", why:"Fuel is an input for sellers here, so the story is about supply, not buyers."},
     {t:"Fish supply shifted right because each fish is now worth more to fishers", why:"A higher cost shifts supply left, not right."}]},
   /* ---- Lesson 3 (e2u14-l3) ---- */
   {id:"e2u14-q13", lesson:"e2u14-l3", level:1, q:"What is the equilibrium of a market?", options:[
     {t:"The price and quantity where the quantity demanded equals the quantity supplied", ok:true, why:"Correct. On a graph, it is where the demand and supply curves cross."},
     {t:"The price the government thinks is fair", why:"Equilibrium comes from buyers and sellers, and says nothing about fairness."},
     {t:"The highest price any buyer would pay", why:"That is one point on the demand curve, not where demand meets supply."},
     {t:"The price at which sellers make the most profit from all of the goods that they sell", why:"Equilibrium is about balance between buyers and sellers, not about any one side’s best outcome."}]},
   {id:"e2u14-q14", lesson:"e2u14-l3", level:1, q:"Which is **not** one of the three jobs of a price described in this lesson?", options:[
     {t:"Guaranteeing that everyone gets what they need", ok:true, why:"Correct. Price rationing gives goods to those willing and able to pay. It doesn’t guarantee that needs are met."},
     {t:"Signaling that a good has become scarcer or more plentiful", why:"This is one of the three jobs: the signal."},
     {t:"Giving buyers and sellers an incentive to respond", why:"This is one of the three jobs: the incentive."},
     {t:"Deciding who gets the good", why:"This is one of the three jobs: rationing."}]},
   {id:"e2u14-q15", lesson:"e2u14-l3", level:2, q:"At 2 euros a loaf, buyers want 1,200 loaves a day and bakers offer 900. What is happening, and which way will the price move?", options:[
     {t:"A shortage of 300; the price will tend to rise", ok:true, why:"Correct. Buyers want more than is offered, so loaves sell out and sellers can charge more."},
     {t:"A surplus of 300; the price will tend to fall", why:"A surplus means sellers offer more than buyers want. Here it is the other way around."},
     {t:"A shortage of 300; the price will tend to fall", why:"Shortages push prices up, not down."},
     {t:"Equilibrium; the price will stay the same", why:"At equilibrium the two amounts are equal. Here they differ by 300."}]},
   {id:"e2u14-q16", lesson:"e2u14-l3", level:2, q:"What was Hayek’s main point in “The Use of Knowledge in Society” (1945)?", options:[
     {t:"Prices pass on information spread among many people, which no planner could collect", ok:true, why:"Correct. A price sums up scattered knowledge in one number everyone can see."},
     {t:"Governments should set all prices, so that they are fair to every buyer and seller", why:"Hayek argued the opposite: central planners lack the knowledge that prices carry."},
     {t:"Markets always produce fair outcomes", why:"His argument was about information, not fairness."},
     {t:"Prices never change unless costs change", why:"Prices change with demand as well as with costs."}]},
   {id:"e2u14-q17", lesson:"e2u14-l3", level:3, q:"After an earthquake, a town has too few bottles of water. Option A: let shops charge what they like. Option B: cap the price and hand out water by family size. Which statement fairly describes the trade-off?", options:[
     {t:"A brings in more supply and rations by willingness to pay; B shares by need but may cause lines and less supply", ok:true, why:"Correct. Each method has a strength and a cost. Which to prefer depends on how people weigh efficiency and fairness."},
     {t:"A is always better, because economics proves price rationing is fair", why:"Economics can describe the effects of A, but whether it is fair is a normative question."},
     {t:"B is always better, because a cap creates more water", why:"A price cap doesn’t create water. It may even reduce what sellers bring in."},
     {t:"There is no trade-off: both give the same result, because the same amount of water is in the town either way", why:"They give water to different people and affect supply differently."}]},
   {id:"e2u14-q18", lesson:"e2u14-l3", level:3, q:"Concert tickets sell at a fixed price of 50 dollars and sell out in minutes. Many are then resold online for 200 dollars. What does this suggest?", options:[
     {t:"50 dollars was below the equilibrium price, so there was a shortage", ok:true, why:"Correct. Many more people wanted tickets at 50 than there were seats. Resale prices show what some buyers were willing to pay."},
     {t:"50 dollars was above the equilibrium price", why:"Above equilibrium, tickets would go unsold, not sell out in minutes."},
     {t:"The concert was in equilibrium at 50 dollars, since every ticket was sold", why:"At equilibrium, everyone willing to pay the price would get a ticket, with no rush and no resale at four times the price."},
     {t:"Resellers created the shortage", why:"The shortage came from the low fixed price. Resellers responded to it."}]},
   /* ---- Lesson 4 (e2u14-l4) ---- */
   {id:"e2u14-q19", lesson:"e2u14-l4", level:1, q:"In the four-step method, what is step 2?", options:[
     {t:"Decide whether the event affects demand or supply", ok:true, why:"Correct. Ask who is directly affected: buyers or sellers."},
     {t:"Find the new equilibrium", why:"That is step 4."},
     {t:"Draw the market before the event", why:"That is step 1."},
     {t:"Decide whether the demand or supply curve shifts right or left", why:"That is step 3."}]},
   {id:"e2u14-q20", lesson:"e2u14-l4", level:1, q:"When **demand** shifts and supply doesn’t, how do the equilibrium price and quantity move?", options:[
     {t:"In the same direction", ok:true, why:"Correct. More demand raises both; less demand lowers both."},
     {t:"In opposite directions", why:"That is what happens when **supply** shifts."},
     {t:"Only the price changes", why:"Sellers move along their supply curve, so the quantity changes too."},
     {t:"Only the quantity changes", why:"The shortage or surplus at the old price moves the price as well."}]},
   {id:"e2u14-q21", lesson:"e2u14-l4", level:2, q:"A tax of 10 rupees per unit is charged to sellers of a snack. Afterwards the price buyers pay rises from 50 to 56 rupees. How much do sellers keep per unit now?", options:[
     {t:"46 rupees", ok:true, why:"Correct. 56 − 10 = 46. Sellers keep 4 rupees less than before; buyers pay 6 more."},
     {t:"40 rupees", why:"That would be the old price minus the whole tax, as if buyers paid nothing. The price rose to 56."},
     {t:"56 rupees", why:"That is what buyers pay. Sellers must hand 10 rupees of it to the government."},
     {t:"60 rupees", why:"That would be the old price plus the tax. Buyers pay 56, and sellers keep less than that."}]},
   {id:"e2u14-q22", lesson:"e2u14-l4", level:2, q:"Better batteries make electric scooters cheaper to produce. In the same year, scooters become fashionable. What is certain?", options:[
     {t:"More scooters are sold; the price could rise or fall", ok:true, why:"Correct. Supply and demand both shift right. Both push the quantity up. The supply shift lowers the price and the demand shift raises it."},
     {t:"The price rises; the quantity sold could rise or fall", why:"That pattern needs demand right and supply left. Here supply shifts right."},
     {t:"The price falls and fewer scooters are sold", why:"Both shifts raise the quantity, so fewer is impossible here."},
     {t:"Nothing is certain", why:"The quantity rises for certain."}]},
   {id:"e2u14-q23", lesson:"e2u14-l4", level:3, q:"Ngozi reads: “Since the new sugar tax, soft drink prices rose and sales fell. Clearly demand for soft drinks fell.” What would you tell her?", options:[
     {t:"The tax shifted supply; buyers moved along their demand curve", ok:true, why:"Correct. A tax on sellers shifts supply up by the tax. A higher price with lower sales is what a supply shift produces; demand can be unchanged."},
     {t:"She is right: falling sales always mean demand fell", why:"Lower sales can also come from a higher price along the same demand curve."},
     {t:"The tax shifted demand to the right", why:"That would raise sales. And the tax hits sellers’ costs."},
     {t:"Prices can’t rise if demand falls, so the data must be wrong somehow", why:"The data fit a supply shift well."}]},
   {id:"e2u14-q24", lesson:"e2u14-l4", level:3, q:"A grain suddenly becomes fashionable and its price doubles. Two years later the price is only 30% above the old level. Which explanation fits the lesson best?", options:[
     {t:"New farmers started growing it, shifting supply right", ok:true, why:"Correct. The high price drew in new sellers over time. That second shock to supply pulled the price back part of the way."},
     {t:"Demand kept rising, which lowered the price", why:"Rising demand pushes the price up, not down."},
     {t:"The higher price shifted demand left", why:"A price change moves buyers along the curve. It doesn’t shift demand."},
     {t:"Prices always return to their old level after a year or two", why:"They need not. Here the price is still 30% higher, perhaps because tastes stayed changed."}]},
   /* ---- Lesson 5 (e2u14-l5) ---- */
   {id:"e2u14-q25", lesson:"e2u14-l5", level:1, q:"How is the price elasticity of demand calculated?", options:[
     {t:"% change in quantity demanded ÷ % change in price", ok:true, why:"Correct. It compares the size of the two responses in percentages."},
     {t:"% change in price ÷ % change in quantity demanded", why:"This puts the fraction upside down. Quantity goes on top."},
     {t:"Change in quantity ÷ change in price, in units", why:"That is closer to the slope. Elasticity uses percentages so goods and currencies can be compared."},
     {t:"Price × quantity", why:"That is total revenue, not elasticity."}]},
   {id:"e2u14-q26", lesson:"e2u14-l5", level:1, q:"Demand for a good has an elasticity of 0.4. What does this mean?", options:[
     {t:"Demand is inelastic: a 10% price rise cuts the quantity by about 4%", ok:true, why:"Correct. 0.4 is below 1, so the quantity responds less than the price changes."},
     {t:"Demand is elastic: a 10% price rise cuts the quantity by about 40%", why:"That would be an elasticity of 4. Elastic means more than 1."},
     {t:"People don’t respond to the price at all, so they buy the same amount", why:"That would be an elasticity of 0. At 0.4, people still buy less."},
     {t:"A 10% price rise raises the quantity by 4%", why:"The law of demand says quantity falls when price rises. The minus sign is just dropped."}]},
   {id:"e2u14-q27", lesson:"e2u14-l5", level:2, q:"A museum’s ticket demand has an elasticity of 1.5. The museum wants more ticket revenue. What should it do?", options:[
     {t:"Lower the price a little", ok:true, why:"Correct. Demand is elastic, so a lower price raises the quantity by a bigger percentage, and revenue rises."},
     {t:"Raise the price", why:"With elastic demand, a higher price loses so many visitors that revenue falls."},
     {t:"Keep the price, because elasticity doesn’t affect revenue", why:"Elasticity decides whether a price change raises or lowers revenue."},
     {t:"Raise the price, because people always pay for culture", why:"An elasticity of 1.5 shows that these visitors respond strongly to price."}]},
   {id:"e2u14-q28", lesson:"e2u14-l5", level:2, q:"Why is demand for gasoline more elastic over five years than over one week?", options:[
     {t:"Over years, people can change cars, homes, jobs and habits", ok:true, why:"Correct. Time lets buyers find substitutes, so they respond more."},
     {t:"Gasoline becomes a luxury over time", why:"Its nature doesn’t change. What changes is how many ways people have to respond."},
     {t:"Prices change more slowly over long periods, so people notice them more", why:"Elasticity measures the response to a given price change, whatever its speed."},
     {t:"Supply is more elastic in the long run", why:"That is true, but the question is about demand."}]},
   {id:"e2u14-q29", lesson:"e2u14-l5", level:3, q:"Rahul’s farm co-operative is excited: this year’s lentil harvest is 30% larger than usual. Demand for lentils is very inelastic. What should the co-operative expect?", options:[
     {t:"Prices may fall so much that total income falls", ok:true, why:"Correct. With inelastic demand, selling 30% more needs a price fall of much more than 30%, so revenue can fall."},
     {t:"Income will rise by about 30%", why:"That would be true only if the price didn’t change. Selling far more pushes the price down."},
     {t:"Prices will rise, because there is more to sell", why:"More supply lowers the equilibrium price."},
     {t:"Nothing changes, because demand is inelastic", why:"Inelastic demand means a large price fall is needed to sell the extra crop, a big change."}]},
   {id:"e2u14-q30", lesson:"e2u14-l5", level:3, q:"A government wants a tax that raises steady revenue **and** a tax that changes behavior strongly. Which pairing fits elasticity best?", options:[
     {t:"For steady revenue, tax a good with inelastic demand; for behavior change, the response must be large", ok:true, why:"Correct. With inelastic demand people keep buying, so revenue is steady. Changing behavior needs people to respond, which inelastic demand limits."},
     {t:"Both goals are met best by taxing goods with elastic demand, because people buy those goods often and in large amounts", why:"With elastic demand, people switch away, so the tax base and revenue shrink."},
     {t:"Elasticity doesn’t affect tax revenue", why:"Revenue depends on how much is still bought after the tax, which elasticity measures."},
     {t:"For steady revenue, tax a good with many close substitutes", why:"Close substitutes make demand elastic, so buyers switch and revenue falls."}]},
   /* ---- Lesson 6 (e2u14-l6) ---- */
   {id:"e2u14-q31", lesson:"e2u14-l6", level:1, q:"When does a price ceiling change what happens in a market?", options:[
     {t:"When it is set below the equilibrium price", ok:true, why:"Correct. Only then is the market price illegal, so the ceiling is binding."},
     {t:"When it is set above the equilibrium price", why:"Then the market price is already allowed, and nothing changes."},
     {t:"Always, whatever its level", why:"A ceiling above the market price has no effect."},
     {t:"Only when sellers agree to it", why:"A legal ceiling applies whether sellers agree or not. What matters is its level."}]},
   {id:"e2u14-q32", lesson:"e2u14-l6", level:1, q:"What is a monopsony in a labor market?", options:[
     {t:"A market where one employer, or a few, have power to set wages", ok:true, why:"Correct. Joan Robinson introduced the term in 1933. Such employers can pay less than a competitive wage."},
     {t:"A market with one seller of a product", why:"That is a monopoly, on the selling side."},
     {t:"A market where the government sets all the wages for every kind of job", why:"Monopsony is about employers’ power, not government wage-setting."},
     {t:"A labor market with a minimum wage", why:"A minimum wage is a rule. Monopsony describes the market’s structure."}]},
   {id:"e2u14-q33", lesson:"e2u14-l6", level:2, q:"In the San Francisco study (Diamond, McQuade and Qian, 2019), which pair of findings appeared together?", options:[
     {t:"Covered tenants were more likely to stay, and landlords cut the supply of rental housing", ok:true, why:"Correct. The study found a benefit for sitting tenants and a fall in rental supply, which raised rents across the city."},
     {t:"Rents fell everywhere in the city, and builders added many more new apartments for people to rent", why:"City-wide rents rose by 5.1%, and covered landlords cut rental supply."},
     {t:"Nothing changed for tenants or landlords", why:"Both changed: tenants stayed more, and supply fell."},
     {t:"Tenants moved more often, and supply rose", why:"This reverses both findings."}]},
   {id:"e2u14-q34", lesson:"e2u14-l6", level:2, q:"Region X’s minimum wage is 45% of its median wage. Region Y’s is 70%. Other things equal, where is a 10% rise in the minimum more likely to cut jobs?", options:[
     {t:"Region Y, because its minimum is already close to typical wages", ok:true, why:"Correct. Both models agree that the level compared with local wages matters. Y’s floor affects many more jobs."},
     {t:"Region X, because its minimum is low", why:"A low minimum compared with the median affects fewer jobs, so job losses are less likely."},
     {t:"Equally in both, because the rise is 10% in each", why:"The same percentage rise starts from very different levels compared with local wages."},
     {t:"Neither, because minimum wages never affect jobs", why:"Most economists agree that high enough minimums cost jobs. The debate is about where the line is."}]},
   {id:"e2u14-q35", lesson:"e2u14-l6", level:3, q:"A campaign group says a new study “proves” a minimum wage rise cut 50,000 jobs. Which question should you ask **first**?", options:[
     {t:"Compared with what: how did the study estimate what would have happened without the rise?", ok:true, why:"Correct. A job count means little without a fair comparison group. Much of the debate turns on this."},
     {t:"Is the campaign group popular?", why:"Popularity says nothing about whether the study’s method is sound."},
     {t:"Did the minimum wage rise?", why:"That is already known. The question is what it caused."},
     {t:"Do I agree with the conclusion, and does it fit what I and my friends already believe is true?", why:"Judge the method first, whichever side the result supports."}]},
   {id:"e2u14-q36", lesson:"e2u14-l6", level:3, q:"Which statement best describes the state of the minimum wage debate, based on this lesson?", options:[
     {t:"Many studies find few or no job losses from moderate rises. Others find losses, mainly for young and less-skilled workers", ok:true, why:"Correct. This fairly sums up the evidence on each side, from Card and Krueger (1994) to Neumark and Shirley (2022)."},
     {t:"All studies find large job losses", why:"Many well-known studies, such as Cengiz and others (2019) and Dustmann and others (2022), find little or no job loss."},
     {t:"All studies find no effect on jobs or hours, whatever the size of the rise or the country studied", why:"Many find negative effects, for example the Seattle study on hours."},
     {t:"The question can’t be studied with data", why:"It has been studied a great deal, with natural experiments and other methods."}]},
   /* ---- Lesson 7 (e2u14-l7) ---- */
   {id:"e2u14-q37", lesson:"e2u14-l7", level:1, q:"What is a firm’s marginal cost?", options:[
     {t:"The extra cost of producing one more unit", ok:true, why:"Correct. It is the change in total cost when output rises by one unit (or one batch)."},
     {t:"Total cost divided by the number of units", why:"That is average cost."},
     {t:"Costs that don’t change with output", why:"Those are fixed costs."},
     {t:"The smallest cost a firm can have", why:"“Marginal” means “at the edge”: the cost of one more, not the smallest."}]},
   {id:"e2u14-q38", lesson:"e2u14-l7", level:1, q:"Which of these is a **fixed** cost for a restaurant in the short run?", options:[
     {t:"The monthly rent", ok:true, why:"Correct. The rent is the same however many meals are served."},
     {t:"Food ingredients", why:"More meals need more ingredients: a variable cost."},
     {t:"Gas for the stove", why:"More cooking uses more gas: a variable cost."},
     {t:"Wages of extra waiters hired for busy evenings", why:"These rise with the number of customers: a variable cost."}]},
   {id:"e2u14-q39", lesson:"e2u14-l7", level:2, q:"A farm sells eggs at 6 a dozen. The marginal cost of the 1,000th dozen is 5, and of the 1,001st dozen is 7. What should the farm do?", options:[
     {t:"Produce the 1,000th dozen but not the 1,001st", ok:true, why:"Correct. The 1,000th adds 6 to revenue and 5 to cost. The 1,001st adds 6 but costs 7, so it lowers profit."},
     {t:"Produce both, because more output is always better", why:"The 1,001st dozen costs more than it brings in."},
     {t:"Produce neither, because average cost matters more", why:"For the decision about one more dozen, compare price with marginal cost."},
     {t:"Raise the price to 7 for all eggs", why:"In a market with many egg sellers, one farm can’t simply raise its price without losing buyers (Lesson 8)."}]},
   {id:"e2u14-q40", lesson:"e2u14-l7", level:2, q:"What is the difference between accounting profit and economic profit?", options:[
     {t:"Economic profit also takes away hidden costs, such as the pay the owner gives up", ok:true, why:"Correct. Implicit costs are opportunity costs: what the owner gives up to run the business."},
     {t:"Economic profit leaves out taxes", why:"The difference is about implicit costs, not taxes."},
     {t:"Accounting profit is always smaller, because it also subtracts taxes and interest", why:"Accounting profit is usually larger, because it subtracts fewer costs."},
     {t:"They are two names for the same number", why:"They differ by the implicit costs."}]},
   {id:"e2u14-q41", lesson:"e2u14-l7", level:3, q:"A small factory’s revenue this month will be 40,000. Its variable costs will be 35,000 and its fixed costs 15,000. It can’t end its lease this month. What should it do in the short run?", options:[
     {t:"Stay open: it loses 10,000 instead of 15,000", ok:true, why:"Correct. Revenue covers variable costs with 5,000 left over, which pays part of the fixed costs. Closing would lose all 15,000."},
     {t:"Close: it is making a loss", why:"Closing would lose the full 15,000 of fixed costs, more than the 10,000 loss from staying open."},
     {t:"Close: revenue doesn’t cover total cost of 50,000", why:"In the short run, compare revenue with **variable** cost, because the fixed cost must be paid anyway."},
     {t:"It makes no difference", why:"Staying open loses 5,000 less than closing."}]},
   {id:"e2u14-q42", lesson:"e2u14-l7", level:3, q:"Mei paid 3,000 for a training course that turned out to be poor. Halfway through, she could switch to a free course that is better for her career. She says: “I can’t quit; I’ve paid 3,000.” What would an economist point out?", options:[
     {t:"The 3,000 is a sunk cost: it is gone either way, so only future costs and benefits matter", ok:true, why:"Correct. Good decisions compare what lies ahead. The money already paid can’t be recovered whatever she chooses."},
     {t:"She should stay to the end, because quitting halfway would waste the 3,000 she has already paid", why:"The 3,000 is spent whether she stays or quits. Staying only adds the cost of time on a poorer course."},
     {t:"She should ask for a marginal cost refund", why:"Marginal cost is about the next unit of output, not refunds."},
     {t:"The 3,000 is a variable cost", why:"It was paid in full already. It is a sunk cost."}]},
   /* ---- Lesson 8 (e2u14-l8) ---- */
   {id:"e2u14-q43", lesson:"e2u14-l8", level:1, q:"In perfect competition, why can’t one seller raise its price above the market price?", options:[
     {t:"Buyers would switch to the many other sellers of the identical product", ok:true, why:"Correct. With identical products and many sellers, a higher price loses all customers. Sellers are price takers."},
     {t:"The law forbids it", why:"No law is needed. Competition itself stops it."},
     {t:"The seller’s costs are fixed", why:"Costs don’t explain it. The reason is that buyers have perfect substitutes."},
     {t:"Demand for the whole market is perfectly inelastic, so buyers can’t respond", why:"The market’s demand can be inelastic. What matters is that each single seller’s buyers can switch to other sellers."}]},
   {id:"e2u14-q44", lesson:"e2u14-l8", level:1, q:"What is a cartel?", options:[
     {t:"A group of firms that agree to fix prices, share markets or limit output", ok:true, why:"Correct. Most competition laws ban such agreements."},
     {t:"A single firm with no rivals", why:"That is a monopoly."},
     {t:"A government agency that sets prices", why:"A cartel is an agreement among firms, not a public agency."},
     {t:"Many small firms selling identical products at the same market price as each other", why:"That describes perfect competition."}]},
   {id:"e2u14-q45", lesson:"e2u14-l8", level:2, q:"Why is a city’s water supply often a natural monopoly?", options:[
     {t:"The pipe network has huge fixed costs, so one firm can serve everyone more cheaply than two", ok:true, why:"Correct. Building two sets of pipes would double the fixed cost for no gain."},
     {t:"Water has many close substitutes, so customers can easily switch between water firms in a city", why:"Piped water has few substitutes. And substitutes would weaken a monopoly, not create one."},
     {t:"A patent protects water", why:"Water can’t be patented. The barrier is the cost of the network."},
     {t:"People don’t need water", why:"People need water. Demand is very inelastic, which is one reason natural monopolies are regulated."}]},
   {id:"e2u14-q46", lesson:"e2u14-l8", level:2, q:"Two cement makers share a country’s market. Each could earn more by secretly cutting prices below the level they agreed. What does this suggest about their cartel?", options:[
     {t:"It is unstable, because each member gains by cheating", ok:true, why:"Correct. This is the prisoner’s dilemma. Cartels break down often, especially when leniency rewards the first to confess."},
     {t:"It will last forever, because both firms earn more from it than from competing", why:"Both gain if both keep to it, but each gains more by cheating."},
     {t:"It is legal, because there are only two firms", why:"Price-fixing agreements are banned whatever the number of firms."},
     {t:"Prices will rise further", why:"The temptation to cheat pushes prices down, not up."}]},
   {id:"e2u14-q47", lesson:"e2u14-l8", level:3, q:"A competition authority must decide whether to allow a merger of the two largest supermarket chains in a region. Which question matters most for its decision?", options:[
     {t:"Would the merger reduce competition enough to raise prices or cut choice?", ok:true, why:"Correct. Merger review asks whether competition would be weakened too much."},
     {t:"Are the two chains profitable now, and would the merged firm earn even more?", why:"Profitability alone doesn’t decide it. The question is the effect on competition."},
     {t:"Do the chains have a fixed cost?", why:"All firms have fixed costs. This doesn’t answer the competition question."},
     {t:"Is the merged firm big?", why:"Being big isn’t illegal. The question is whether the merger harms competition."}]},
   {id:"e2u14-q48", lesson:"e2u14-l8", level:3, q:"A new patented medicine costs a firm 2 per dose to make, but it sells for 40. A friend says, “The government should end the patent now.” What is the main trade-off?", options:[
     {t:"Cheaper medicine for patients now, but less reward for making new medicines", ok:true, why:"Correct. Patents create temporary monopolies on purpose, to reward costly research. The debate is about how to balance access and invention."},
     {t:"There is no trade-off: patents only raise prices", why:"Patents also give firms a reason to invest in research."},
     {t:"Ending the patent would raise the price", why:"Competition from copies would usually push the price down toward cost."},
     {t:"The firm is a price taker, so it can’t keep the price high once rivals see its profits", why:"With a patent it is a price maker: no one else can sell the medicine."}]},
   /* ---- Lesson 9 (e2u14-l9) ---- */
   {id:"e2u14-q49", lesson:"e2u14-l9", level:1, q:"Why is the demand for labor called a “derived demand”?", options:[
     {t:"Employers want workers because customers want what the workers produce", ok:true, why:"Correct. Demand for workers comes from demand for the product or service."},
     {t:"Workers decide how many hours to work", why:"That is labor supply."},
     {t:"Governments decide how many workers firms may hire in each industry each year", why:"Rules can matter, but “derived” refers to coming from product demand."},
     {t:"Wages are set by unions", why:"Unions affect wages, but that isn’t what derived demand means."}]},
   {id:"e2u14-q50", lesson:"e2u14-l9", level:1, q:"What is a compensating differential?", options:[
     {t:"Extra pay for a dangerous, unpleasant or inconvenient job", ok:true, why:"Correct. Employers pay more to attract workers to jobs with bad conditions."},
     {t:"Extra pay for more education", why:"That is the return to human capital."},
     {t:"Pay that differs because of discrimination", why:"Discrimination is treatment by group, not compensation for job conditions."},
     {t:"Money paid to workers who lose their jobs when a firm closes", why:"That is compensation for job loss, a different idea."}]},
   {id:"e2u14-q51", lesson:"e2u14-l9", level:2, q:"Demand for electric cars rises sharply. What happens in the market for battery engineers, other things equal?", options:[
     {t:"Demand for battery engineers shifts right, so their wages tend to rise", ok:true, why:"Correct. Derived demand: more demand for electric cars means more demand for the people who design batteries."},
     {t:"Supply of battery engineers shifts right", why:"The number of trained engineers doesn’t change at once. Demand is what shifts."},
     {t:"Nothing changes, because engineers don’t buy electric cars themselves", why:"Labor demand depends on what customers buy, not on what the workers buy."},
     {t:"Their wages fall", why:"More demand for their skill pushes wages up, not down."}]},
   {id:"e2u14-q52", lesson:"e2u14-l9", level:2, q:"A tea estate pays pickers 500 a day. A new picker would add 12 kg a day, and tea sells at 45 a kg. Should the estate hire the picker?", options:[
     {t:"Yes: the picker adds 540, more than the wage of 500", ok:true, why:"Correct. 12 × 45 = 540, which is more than 500, so hiring adds to profit."},
     {t:"No: the picker adds 540, less than the wage", why:"540 is more than 500, not less."},
     {t:"No: the picker adds only 12", why:"Multiply the kilograms by the price to get the value added."},
     {t:"It can’t be decided without knowing the estate’s rent for its land", why:"Rent is a fixed cost and doesn’t change with one more picker."}]},
   {id:"e2u14-q53", lesson:"e2u14-l9", level:3, q:"A study finds that women in a country earn 15% less than men on average, and that differences in hours and job type explain 10 points of the gap. Which conclusion is best?", options:[
     {t:"5 points are unexplained and may include bias; the rest may also have unfair causes", ok:true, why:"Correct. The unexplained part isn’t proof but may include discrimination. Job type differences can themselves come from occupational segregation."},
     {t:"There is no discrimination, because most of the gap is explained by hours and job type", why:"An explained part doesn’t rule out unequal treatment, and 5 points remain unexplained."},
     {t:"All 15 points are proven discrimination", why:"Some of the gap reflects measured differences, though these may have unequal causes."},
     {t:"The gap must be a statistical error", why:"Nothing suggests an error. The question is how to interpret it."}]},
   {id:"e2u14-q54", lesson:"e2u14-l9", level:3, q:"Many more young people in a country train as pharmacists, while demand for pharmacists stays the same. What do you expect?", options:[
     {t:"Labor supply shifts right, so pharmacists’ wages tend to fall and more are employed", ok:true, why:"Correct. More supply at every wage pushes the wage down along an unchanged demand curve."},
     {t:"Wages rise, because the pharmacists now have more human capital than other workers", why:"Each pharmacist has the same skills as before. There are just more of them."},
     {t:"Labor demand shifts right", why:"Nothing changed for employers or customers. The change is on the supply side."},
     {t:"Nothing changes, because pharmacists are professionals", why:"Professional labor markets respond to supply and demand too."}]},
   /* ---- Lesson 10 (e2u14-l10) ---- */
   {id:"e2u14-q55", lesson:"e2u14-l10", level:1, q:"What is an externality?", options:[
     {t:"A cost or benefit that falls on people who are not the buyer or seller", ok:true, why:"Correct. The price leaves it out, so the market doesn’t count it."},
     {t:"A cost that a firm pays to an outside supplier for its parts or services", why:"That is an ordinary input cost, already in the price."},
     {t:"A tax on imported goods", why:"That is a tariff."},
     {t:"Any cost that changes with output", why:"That is a variable cost."}]},
   {id:"e2u14-q56", lesson:"e2u14-l10", level:1, q:"In the Coase theorem, what two conditions let people bargain to a good result without a tax or rule?", options:[
     {t:"Clear property rights and cheap bargaining", ok:true, why:"Correct. Coase (1960) showed that with both, the people affected can reach an efficient deal themselves."},
     {t:"A high tax and a strict rule", why:"Coase’s point was that, under his conditions, neither is needed."},
     {t:"Many people affected and no property rights", why:"These are the conditions in which bargaining fails."},
     {t:"Government ownership of all firms", why:"Coase’s idea is about private bargaining."}]},
   {id:"e2u14-q57", lesson:"e2u14-l10", level:2, q:"A product causes harm of 8 per unit to people nearby. What Pigouvian tax would make sellers face the full cost?", options:[
     {t:"8 per unit", ok:true, why:"Correct. A Pigouvian tax equal to the harm per unit makes private cost plus tax equal the full cost."},
     {t:"0, because the market already counts the harm", why:"The market leaves the harm out. That is the problem the tax fixes."},
     {t:"16 per unit, to punish the sellers", why:"The aim is to match the harm, not to punish. A tax above the harm would make too little."},
     {t:"Whatever raises the most revenue", why:"The Pigouvian idea sets the tax by the size of the harm, not by revenue."}]},
   {id:"e2u14-q58", lesson:"e2u14-l10", level:2, q:"Why might people get fewer flu vaccinations than is best for society?", options:[
     {t:"Each person counts their own protection but not the protection given to others", ok:true, why:"Correct. That is a positive externality: buyers ignore benefits to others, so they buy too little."},
     {t:"Vaccines cause a negative externality", why:"A vaccination helps other people as well as the person who gets it. That is a positive externality."},
     {t:"Vaccines are a perfectly competitive market", why:"Market structure doesn’t explain it. The uncounted benefit to others does."},
     {t:"People value vaccines more than they cost, so they already buy more than enough", why:"If so, they would buy them. The issue is the benefit to others they don’t count."}]},
   {id:"e2u14-q59", lesson:"e2u14-l10", level:3, q:"A city wants to cut air pollution from 200 small workshops. Some can cut cheaply; others only at high cost. Which policy is likely to reach a given cut at the lowest total cost?", options:[
     {t:"A tax per unit of pollution, so cheap cutters cut more", ok:true, why:"Correct. A price on pollution lets each workshop choose. Those with cheap ways to cut do so, and the rest pay the tax."},
     {t:"A rule that every workshop cuts by the same percentage", why:"A same-for-all rule forces expensive cuts at high-cost workshops."},
     {t:"Bargaining between each workshop and every resident", why:"With thousands of residents and 200 workshops, bargaining costs would be enormous."},
     {t:"A subsidy for every unit the workshops produce", why:"That would raise output and pollution."}]},
   {id:"e2u14-q60", lesson:"e2u14-l10", level:3, q:"A country adds a high carbon tax, and its neighbors don’t. A steel firm moves production to a neighbor. What is this called, and what does it mean for the tax?", options:[
     {t:"Carbon leakage: some emissions move abroad instead of falling", ok:true, why:"Correct. Leakage weakens the effect of a carbon price set by one country alone, which is one reason for border measures and international agreements."},
     {t:"Cap and trade: the firm traded its permits", why:"There is no permit system in the story. The firm moved production."},
     {t:"The Coase theorem: the firm bargained", why:"Moving production isn’t bargaining with those harmed."},
     {t:"A positive externality for the first country, which now has cleaner air", why:"The emissions still happen, just elsewhere, and the first country loses jobs."}]},
   /* ---- Lesson 11 (e2u14-l11) ---- */
   {id:"e2u14-q61", lesson:"e2u14-l11", level:1, q:"Which two features define a public good?", options:[
     {t:"Non-excludable and non-rival", ok:true, why:"Correct. Non-payers can’t be stopped from using it, and one person’s use doesn’t reduce it for others."},
     {t:"Provided by government and free of charge", why:"Governments provide many private goods too. The definition is about exclusion and rivalry."},
     {t:"Excludable and rival", why:"That describes a private good."},
     {t:"Non-excludable and rival", why:"That describes a common-pool resource."}]},
   {id:"e2u14-q62", lesson:"e2u14-l11", level:1, q:"What did Elinor Ostrom show in *Governing the Commons* (1990)?", options:[
     {t:"Many communities have managed shared resources well with their own rules", ok:true, why:"Correct. She studied cases that lasted for centuries, and drew design principles from them."},
     {t:"Shared resources are always destroyed", why:"She showed that collapse is not inevitable, though it often happens."},
     {t:"Only government ownership works", why:"She added a third answer, community rules, next to the state and private owners."},
     {t:"Public goods should never be paid for by taxes, only by the people who use them", why:"Her book is about common-pool resources, not how to pay for public goods."}]},
   {id:"e2u14-q63", lesson:"e2u14-l11", level:2, q:"A city road is free and usually empty at night, but jammed at rush hour. At rush hour, what kind of good is it closest to?", options:[
     {t:"A common-pool resource: anyone can use it, and each car slows others", ok:true, why:"Correct. Crowding makes it rival, and nobody is excluded, so it behaves like a common-pool resource."},
     {t:"A public good", why:"An empty road is close to a public good. A jammed road is rival."},
     {t:"A club good", why:"It would be a club good only if a toll kept non-payers out."},
     {t:"A private good, because each driver uses the road for their own trip", why:"Nobody is excluded from a free road."}]},
   {id:"e2u14-q64", lesson:"e2u14-l11", level:2, q:"Why does each fisher keep fishing a lake even when more boats lower the total catch?", options:[
     {t:"Each gets the full gain from their own catch but shares the cost of depletion with everyone", ok:true, why:"Correct. This mismatch between private gain and shared cost is the tragedy of the commons."},
     {t:"Fishers don’t understand that fish can run out if too many of them are caught each year", why:"They may understand very well. The problem is the incentives, not ignorance."},
     {t:"Fish are a public good", why:"Fish are rival: a fish caught is gone. That makes them a common-pool resource."},
     {t:"The lake is a monopoly", why:"There is no single seller. The problem is open access."}]},
   {id:"e2u14-q65", lesson:"e2u14-l11", level:3, q:"Twenty people share a kitchen in a student house. It is always dirty, because each thinks someone else will clean. Which change follows Ostrom’s design principles most closely?", options:[
     {t:"The housemates agree on a cleaning schedule together, check it, and set small, growing penalties", ok:true, why:"Correct. Users make the rules, monitor them and use graduated penalties: three of Ostrom’s principles."},
     {t:"The landlord bans cooking", why:"That removes the resource instead of governing it."},
     {t:"Each housemate cleans only when they feel like it, and nobody checks or keeps a schedule", why:"That is the current situation, which leads to free riding."},
     {t:"A strict outsider fines everyone a large amount for any mess, without discussion", why:"Ostrom found that rules made with users and penalties that start small usually work better."}]},
   {id:"e2u14-q66", lesson:"e2u14-l11", level:3, q:"A free online encyclopedia is written by volunteers. What does this show about the free-rider problem?", options:[
     {t:"Free riding is real, but many people still contribute when they value a shared project", ok:true, why:"Correct. Most readers never contribute, yet enough do. Free riding limits voluntary provision but doesn’t always stop it."},
     {t:"Public goods can never be supplied without government, so the encyclopedia must get public money", why:"This example shows voluntary provision can work, at least for some goods."},
     {t:"The encyclopedia is a private good", why:"Reading it is non-excludable and non-rival, so it is close to a public good."},
     {t:"There is no free riding, because everyone contributes", why:"Most readers don’t contribute. That is free riding."}]},
   /* ---- Lesson 12 (e2u14-l12) ---- */
   {id:"e2u14-q67", lesson:"e2u14-l12", level:1, q:"What is moral hazard?", options:[
     {t:"Taking less care after being protected from a risk", ok:true, why:"Correct. It happens after a deal, because someone else bears part of the cost."},
     {t:"Hidden information before a deal that changes who signs up", why:"That is adverse selection."},
     {t:"A seller hiding a product’s faults", why:"That is asymmetric information about quality, the lemons problem."},
     {t:"Breaking the law to make a profit", why:"In economics, moral hazard is about incentives after protection, not law-breaking."}]},
   {id:"e2u14-q68", lesson:"e2u14-l12", level:1, q:"What is a nudge?", options:[
     {t:"A change in how choices are presented that steers people without removing options", ok:true, why:"Correct. Defaults, reminders and simpler forms are common examples."},
     {t:"A ban on harmful products", why:"A ban removes options, so it is a rule, not a nudge."},
     {t:"A large tax on a harmful product, such as tobacco or sugary drinks", why:"A large tax changes money incentives a lot. Nudges don’t."},
     {t:"A secret way to sell more", why:"Nudges are usually open, and governments use them for public aims. Critics do worry about manipulation."}]},
   {id:"e2u14-q69", lesson:"e2u14-l12", level:2, q:"In Akerlof’s lemons model, why do good used cars leave the market?", options:[
     {t:"Buyers can’t see quality, so they offer an average price that is too low for owners of good cars", ok:true, why:"Correct. Hidden quality pulls the price down, and good cars are withdrawn."},
     {t:"Good cars are too expensive to make, so firms stop producing them and sending them to the used car market", why:"The model is about used cars that already exist. The problem is information."},
     {t:"Buyers prefer bad cars", why:"Buyers would pay more for good cars, if they could tell which ones they are."},
     {t:"The government bans good cars", why:"No rule is involved. The market shrinks by itself."}]},
   {id:"e2u14-q70", lesson:"e2u14-l12", level:2, q:"Why do many insurers offer a cheaper plan with a high deductible next to a more expensive plan with a low one?", options:[
     {t:"To screen customers: low-risk people tend to pick the high deductible, revealing their risk", ok:true, why:"Correct. This is screening, analyzed by Rothschild and Stiglitz (1976)."},
     {t:"To signal to customers that the insurer is honest and will pay all their claims quickly", why:"Signaling is done by the side that knows more, here the customer. The insurer is screening."},
     {t:"To create moral hazard", why:"Deductibles reduce moral hazard, because customers bear part of each loss."},
     {t:"Because the law requires two plans", why:"The reason is information, not a legal rule."}]},
   {id:"e2u14-q71", lesson:"e2u14-l12", level:3, q:"A health insurer charges everyone the same premium. Each year, its healthiest customers leave and the premium rises. What is happening, and what is one common fix?", options:[
     {t:"Adverse selection; make everyone join, or insure people in groups", ok:true, why:"Correct. Healthy people leave a pool priced for the average. Mandates and group plans keep low-risk people in."},
     {t:"Moral hazard; raising the premium further until the insurer’s losses stop", why:"Customers leaving before claims is about who is in the pool, which is adverse selection. Raising the premium speeds the spiral."},
     {t:"A cartel; competition law", why:"Nothing here involves firms agreeing on prices."},
     {t:"Loss aversion; a nudge to stay", why:"The cause is hidden risk, and a nudge alone is unlikely to fix the spiral."}]},
   {id:"e2u14-q72", lesson:"e2u14-l12", level:3, q:"A government plans to rely mainly on nudges to cut energy use by 20%. Based on the evidence in this lesson, what is the fairest advice?", options:[
     {t:"Test the nudges, because many have small average effects; compare them with prices or rules", ok:true, why:"Correct. DellaVigna and Linos (2022) found an average of 1.4 percentage points in nudge unit trials. A 20% cut may need stronger tools too."},
     {t:"Go ahead: nudges always change behavior a lot, and they cost much less than new taxes or rules", why:"Some do, but large studies find many have small effects."},
     {t:"Don’t try nudges: they never work", why:"Some, such as defaults, have large effects. The fair advice is to test them."},
     {t:"Nudges and taxes are the same thing", why:"A tax changes money incentives; a nudge changes how choices are presented."}]}
  ]
});

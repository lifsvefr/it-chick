/* Social Science Primers · Unit 8 (Geography 4 of 4) · Resources, land use and the environment */
ICA.addUnit({
  id:"e2u8", track:"e2", n:8, title:"Resources, land use and the environment", icon:"🌾",
  blurb:"How people use the land, water, forests, energy and living things around them, one idea per lesson. Start with what makes something a resource and why resources are spread so unevenly. Then study water and shared rivers, farming and the Green Revolution, damaged land, forests, energy and biodiversity. Look at pollution and who pays for it, then at old and new ideas about people and nature. The last lesson closes the Geography primer.",
  goals:[
    "Explain what makes something a resource, and sort resources by how fast nature replaces them",
    "Describe why resources are spread unevenly and what that means for trade, power and the people who live near them",
    "Explain the water cycle, measure water stress with the SDG formula, and describe how countries share rivers",
    "Compare farming systems, explain the von Thünen model, and weigh the gains and costs of the Green Revolution",
    "Explain how land and forests are damaged, using dated UN figures for each region",
    "Read an energy mix, and explain biodiversity and how places protect it",
    "Name who causes and who bears the costs of pollution, using dated cases from several regions",
    "Compare three ideas about people and nature, and plan where to go after the primer"
  ],
  read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources” (sections “Nonrenewable Energy Resources”, “Renewable Energy Sources”, “Pollution” and “Preservation of Natural Resources”) and Chapter 10 “Agriculture and Food”", note:"The free companion textbook for this unit. Its examples are mostly from the United States; the lessons add examples from other regions. Read each section after the matching lesson."},
    {book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “The Human-Environment Relationship”", note:"A short reading on environmental determinism and possibilism, for Lesson 12."},
    {book:"wced87", where:"Chapter 2 “Towards Sustainable Development”", note:"The original source of the best-known definition of sustainable development (1987). Read its first pages after Lesson 12."}
  ],
  lessons:[
  {id:"e2u8-l1", title:"What makes something a resource", minutes:60,
   hook:{q:"In the 1800s, uranium was mined in small amounts. What was it mainly used for then?", options:["Fuel for power stations","Coloring glass and pottery","Making coins","Nothing at all"], answer:1, reveal:"**Coloring glass and pottery.** Uranium gave glass a yellow-green glow. It became an energy resource only in the 1950s, when the first nuclear power stations opened. The rock did not change. People’s knowledge and technology changed. This lesson explains why geographers say that resources “become” resources."},
   goals:[
     "Explain why a resource depends on people’s knowledge, technology and needs, as well as on nature",
     "Sort resources into three groups, and explain why some renewables can still run down",
     "Tell reserves from resources, and calculate and interpret a reserves-to-production ratio",
     "Explain why who controls a resource, and who bears the costs of using it, is a question for geography"
   ],
   learn:[
    {h:"The day the cod fishery closed", body:[
      {lead:"In 1992, Canada’s government announced that the northern cod fishery off Newfoundland would close."},
      "For about 500 years, cod had drawn fishing boats to these waters. For generations, families in hundreds of small coastal villages had earned their living from it.",
      "The closure was called a **moratorium**, a pause. It was planned to last two years. Instead, it lasted for decades, and tens of thousands of people lost their work.",
      "The moratorium affected tens of thousands of fishermen and fish plant workers, and it hurt hundreds of coastal communities.",
      "Nobody had dug the cod out of the ground or burned it like oil. Fish grow back. So how can a resource that grows back run out? This lesson explains, and it comes back to Newfoundland later on."
    ]},
    {h:"Resources “become” resources", body:[
      {lead:"A field of black rock lies under a desert. Two hundred years ago, nobody wanted it. Today, companies pay billions to reach it. What changed?"},
      "Geographers call anything from nature that people use to meet their needs a **[[natural-resource|natural resource]]**. Water, soil, forests, fish, sunlight, oil, copper and sand are all natural resources.",
      "But something is a resource only if people know how to use it and want to use it. In 1933 the economist Erich Zimmermann put it in a short sentence: “Resources are not, they become.” A material becomes a resource when knowledge, technology and demand give it a use.",
      "Some examples make this clear:",
      {list:[
        "**Uranium** colored glass in the 1800s. It became an energy resource in the 1950s, when nuclear power stations began to run.",
        "**Bauxite** is a red rock. It became valuable after 1886, when a new process made it cheap to turn into aluminum.",
        "**Lithium** was a minor metal for most of the 20th century. Today it is central to the batteries in phones and electric cars."
      ]},
      "The opposite also happens. A resource can stop being a resource. Oil from whales once lit lamps in many homes. In the early 1860s, kerosene from petroleum became cheaper and safer, and demand for whale oil as a lamp fuel fell. The whales were still there, but people no longer needed them for light.",
      {key:"A resource is a relationship between nature and people. The same material can be worthless in one century and valuable in the next."}
    ]},
    {h:"Flow, renewable and non-renewable", body:[
      "Geographers sort natural resources by how quickly nature replaces them.",
      {table:[["Kind","What it means","Examples"],["Flow resource","Comes again and again; using it does not reduce it","Sunlight, wind, tides, river flow"],["Renewable (stock) resource","Grows back or refills, but can run down if people use it faster than it renews","Forests, fish, soil, many aquifers"],["Non-renewable resource","Formed over millions of years; a fixed amount on any human time scale","Oil, coal, natural gas, metal ores, phosphate rock"]]},
      "A **[[flow-resource|flow resource]]** can’t be used up. The sun shines on a solar panel tomorrow whether or not we used it today.",
      "A **[[renewable-resource|renewable resource]]** refills, but only at a certain speed. A forest regrows over decades. A fish population grows back each year if enough fish are left to breed.",
      "A **[[non-renewable-resource|non-renewable resource]]** forms so slowly that, for people, the amount is fixed. Once oil is burned, it is gone. Metals are different in one way: they are not destroyed when we use them, so they can often be recycled.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="22" text-anchor="middle">Natural resources</text><rect class="d-panel" x="90" y="32" width="160" height="10" rx="5"/><line class="d-ink" x1="30" y1="42" x2="30" y2="282" stroke-width="2"/><line class="d-ink" x1="30" y1="90" x2="50" y2="90" stroke-width="2"/><rect class="d-sage" x="50" y="58" width="280" height="64" rx="8" stroke-width="2"/><text x="62" y="80">Flow</text><text class="s" x="62" y="98">Sun, wind, tides, river flow</text><text class="s" x="62" y="114">Can’t be used up</text><line class="d-ink" x1="30" y1="178" x2="50" y2="178" stroke-width="2"/><rect class="d-gold" x="50" y="146" width="280" height="64" rx="8" stroke-width="2"/><text x="62" y="168">Renewable stock</text><text class="s" x="62" y="186">Forests, fish, soil, aquifers</text><text class="s" x="62" y="202">Refills, but can run down</text><line class="d-ink" x1="30" y1="266" x2="50" y2="266" stroke-width="2"/><rect class="d-rose" x="50" y="234" width="280" height="64" rx="8" stroke-width="2"/><text x="62" y="256">Non-renewable</text><text class="s" x="62" y="274">Oil, coal, gas, metal ores</text><text class="s" x="62" y="290">Fixed amount (metals can be recycled)</text><text class="s" x="170" y="322" text-anchor="middle">Sorted by how fast nature replaces them</text></svg>', alt:"A tree diagram. Natural resources split into three groups. Flow resources (sun, wind, tides, river flow) can’t be used up. Renewable stock resources (forests, fish, soil, aquifers) refill but can run down. Non-renewable resources (oil, coal, gas, metal ores) are a fixed amount, though metals can be recycled.", cap:"Three groups of natural resources, sorted by how fast nature replaces them."},
      "The lines between the groups are not always sharp. Soil is renewable, but a few centimeters of soil can take hundreds of years to form. So soil lost to erosion is, for a farmer, almost non-renewable."
    ]},
    {h:"When a renewable resource runs down", body:[
      "A renewable resource stays healthy only if people take no more than it renews. The largest amount that can be taken year after year, without shrinking the stock, is the **[[sustainable-yield|sustainable yield]]**.",
      "Fishing gives a famous example. For centuries, boats caught cod off the coast of Newfoundland, in Canada. In the 1960s and 1970s, large fleets from distant countries, with ships that froze the fish on board, fished the stock hard. Catches rose sharply to a peak of about 800,000 tonnes in 1968. Then the stock collapsed, and in 1992 the Canadian government closed the fishery. About 30,000 people lost work. Decades later, the stock had still not fully recovered.",
      "That 1992 closure was the moratorium from the start of this lesson. The cod were a renewable resource, but only at the speed at which they could grow and breed. For years, the boats took more than that.",
      {h:"Newfoundland’s northern cod: a timeline"},
      {table:[["When", "What happened"], ["1960s and 1970s", "Large distant-water fleets with on-board freezing fish the stock hard, and catches rise sharply"], ["1968", "Catches reach their peak, about 800,000 tonnes"], ["1992", "Canada closes the northern cod fishery, at first for two years"], ["2024", "Canada lifts the ban and allows commercial fishing again, with a limit of 18,000 tons"]]},
      "Groundwater can run down too. Water held in rock underground, in an **[[aquifer]]**, refills from rain that soaks in. Some aquifers refill fast. Others hold “fossil water” that fell as rain thousands of years ago and hardly refills today. The Nubian Sandstone Aquifer, shared by Chad, Egypt, Libya and Sudan, is one of these. Water pumped from it is, in practice, non-renewable.",
      {ex:"An invented aquifer holds 1,800 million cubic meters (m³) of water that people can pump. Rain refills it by 40 million m³ a year. Towns and farms pump 100 million m³ a year. How long until the usable water is gone, if nothing changes?\n\n**Step 1. Find the yearly loss.** The aquifer loses what is pumped minus what refills it.\n100 − 40 = **60 million m³ a year**.\n\n**Step 2. Divide the store by the yearly loss.**\n1,800 ÷ 60 = **30 years**.\n\n**What it means:** pumping 40 million m³ a year or less would be sustainable, because rain refills that much. The extra 60 million m³ is taken from the store.\n\n**Common mistake:** dividing 1,800 by 100 (18 years). That forgets the 40 million m³ that rain adds back each year.", label:"Example: how long will an aquifer last?"}
    ]},
    {h:"Reserves and resources", body:[
      "News stories often say a country has “20 years of oil left”. Geologists use two different words, and the difference matters.",
      {list:[
        "**Resources** (in the geologists’ sense) are all the deposits that may exist, including ones that are hard to reach or not yet found.",
        "**[[mineral-reserve|Reserves]]** are the part of the resource that is known and can be extracted at a profit with today’s technology and prices."
      ]},
      "Reserves are not a fixed amount. If prices rise, or a new technology makes extraction cheaper, deposits that were not worth mining become reserves. If prices fall, reserves shrink. This is why reserves of many minerals have grown over time, even as mining continued.",
      "A common measure is the **reserves-to-production ratio**: reserves divided by one year’s production. It says how many years the known reserves would last at today’s rate of production.",
      {ex:"The US Geological Survey (*Mineral Commodity Summaries 2026*) estimates that the Democratic Republic of the Congo (DRC) mined about **230,000 tonnes** of cobalt in 2025. It gives the DRC’s cobalt reserves as **6,000,000 tonnes**.\n\n**Step 1. Divide reserves by yearly production.**\n6,000,000 ÷ 230,000 ≈ **26 years**.\n\n**Step 2. Read it with care.** This does not mean the DRC will “run out” in 26 years. New deposits may be found, prices may change what counts as a reserve, and production may rise or fall. The ratio is a snapshot of today’s numbers.\n\n**Common mistake:** reading the ratio as a countdown. It is better read as “how much is proven now, compared with how fast it is used now”.", label:"Example: a reserves-to-production ratio"}
    ]},
    {h:"Why resources are a question for geography", body:[
      "Geographers ask where a resource is, who controls it, who benefits from it and who bears the costs of using it. The answers often differ from place to place.",
      "The Pacific island of Nauru shows all four questions at once. Its phosphate rock, used to make fertilizer, was mined from 1906. Mining was run first by a private company and then, from 1920, by the British Phosphate Commissioners, set up by Australia, New Zealand and the United Kingdom. Most of the phosphate went to farms in Australia and New Zealand.",
      "Mining removed the soil and left large parts of the island as fields of bare limestone pinnacles. By 1968, about one-third of the island had been strip-mined, and mining went on after that. After independence in 1968, Nauru asked who should pay to repair the land. In 1989 it took Australia to the International Court of Justice. The case was settled in 1993, when Australia agreed to pay compensation.",
      "Nauru’s case shows a pattern this unit returns to. The people who gain from a resource and the people who live with the damage are often not the same. Geographers try to measure both, and to name who made the decisions."
    ]},
    {h:"Where you’ll see this", body:[
      "Resources, and the questions this lesson asks about them, show up in ordinary places.",
      {table:[["Where", "What to notice"], ["**At a fish counter**", "A blue **MSC** label means that the Marine Stewardship Council, an independent nonprofit, has certified the fishery as sustainable. Some free guides rate many kinds of seafood."], ["**In your phone**", "A phone contains dozens of materials from mines around the world, such as lithium in the battery and copper in the wires. Metals are not used up, so an old phone taken to an official e-waste collection point can become a source of metal again."], ["**In the news**", "A headline such as “40 years of oil left” is usually a reserves-to-production ratio. Ask which year’s reserves and production it uses."], ["**Free data**", "The US Geological Survey publishes its *Mineral Commodity Summaries* online, with production and reserves for many minerals, as used in this unit."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A resource is a fixed thing in nature.","A material becomes a resource when people have the knowledge, technology and need to use it."],["Renewable means it can never run out.","Renewable stocks such as fish, forests and aquifers run down if people take more than they renew."],["Reserves tell us exactly when a mineral will run out.","Reserves change with prices, technology and new finds. The reserves-to-production ratio is a snapshot."],["Metals are used up when we use them.","Metals stay in products and can often be recycled; fuels are burned and gone."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["natural-resource","flow-resource","renewable-resource","non-renewable-resource","sustainable-yield","aquifer","mineral-reserve"]}
    ]}
   ],
   try:[
    {id:"e2u8-l1-x1", after:1, type:"mcq", q:"Bauxite was in the ground long before 1886. Why do geographers say it **became** a resource after that year?", options:[
      {t:"A new process made it cheap to turn bauxite into aluminum", ok:true, why:"Right. The rock did not change; technology gave it a use. That is Zimmermann’s point: resources “become”."},
      {t:"Bauxite formed in the ground around 1886", why:"Bauxite takes a very long time to form. It existed long before; what changed was how people could use it."},
      {t:"Governments declared it a resource by law", why:"Laws can control resources, but they don’t make a material useful. Technology and demand do."},
      {t:"Bauxite was discovered for the first time in 1886, so nobody knew of it before", why:"Bauxite was known earlier. The change was a cheap way to make aluminum from it."}
    ]},
    {id:"e2u8-l1-x2", after:2, type:"sort", q:"Sort each resource into its group.", buckets:["Flow","Renewable stock","Non-renewable"], items:[
      {t:"Wind over a hill", b:0, why:"Wind comes again whether or not a turbine used it yesterday: a flow resource."},
      {t:"Tuna in the Pacific Ocean", b:1, why:"Fish populations grow back, but only if enough are left to breed."},
      {t:"Coal in a seam underground", b:2, why:"Coal formed over millions of years. Once burned, it is gone."},
      {t:"A mangrove forest", b:1, why:"Forests regrow, but they can be cut faster than they regrow."},
      {t:"Copper ore", b:2, why:"Metal ores are a fixed amount, although the copper itself can be recycled."},
      {t:"Sunlight on a roof", b:0, why:"Using sunlight today does not reduce tomorrow’s sunlight."}
    ]},
    {id:"e2u8-l1-x3", after:3, type:"number", q:"An invented aquifer holds 2,400 million m³ of usable water. Rain refills it by 50 million m³ a year, and people pump 130 million m³ a year. How many years until the usable water is gone, if nothing changes?", answer:30, tol:0, unit:"years", why:"Yearly loss = 130 − 50 = 80 million m³. Years = 2,400 ÷ 80 = **30 years**.", wrongs:[
      {v:18.46, tol:0.1, why:"That is 2,400 ÷ 130. It forgets the 50 million m³ that rain adds back each year."},
      {v:48, tol:0, why:"That is 2,400 ÷ 50, the refill rate. The store shrinks by pumping **minus** refill."},
      {v:13.33, tol:0.1, why:"That divides by 180 (130 + 50). Refill should be subtracted from pumping, not added."}
    ], hint2:"First find pumping minus refill. Then divide the store by that number."},
    {id:"e2u8-l1-x4", after:4, type:"number", q:"USGS estimates world cobalt reserves at 12,000,000 tonnes and world mine production in 2025 at 310,000 tonnes. What is the world reserves-to-production ratio, to the nearest whole year?", answer:39, tol:0.5, unit:"years", why:"12,000,000 ÷ 310,000 ≈ 38.7, so about **39 years**. It is a snapshot of today’s numbers, not a countdown.", wrongs:[
      {v:26, tol:0.5, why:"That is the DRC’s ratio from the example. This question uses the world totals."},
      {v:0.03, tol:0.01, why:"That divides production by reserves. The ratio is reserves ÷ production."},
      {v:3.87, tol:0.1, why:"Check the zeros: 12,000,000 ÷ 310,000 is about 38.7, not 3.87."}
    ], hint2:"Divide reserves by one year’s production."},
    {id:"e2u8-l1-x5", after:5, type:"match", q:"Match each question a geographer asks to what it means in Nauru’s case.", pairs:[
      ["Where is the resource?","Phosphate rock on a small Pacific island","This is the location question."],
      ["Who controlled it?","The British Phosphate Commissioners, from 1920","They decided how much was mined and where it went."],
      ["Who benefited?","Farms in Australia and New Zealand that got cheap fertilizer","Most of the phosphate was shipped there."],
      ["Who bore the costs?","Islanders left with a mined-out interior","The damage stayed on the island after the phosphate left."]
    ]},
    {id:"e2u8-l1-x6", after:7, type:"explain", q:"A friend says: “Fish are renewable, so we can never run out of them.” Explain why this is not quite right, using one example from the lesson.", size:"2–4 sentences", model:"Fish are a renewable stock: they grow back, but only at a certain speed. If people catch more than the sustainable yield, the stock shrinks and can collapse. The cod off Newfoundland collapsed after heavy fishing, and Canada closed the fishery in 1992. Decades later, the stock had not fully recovered.", points:["Says renewable stocks refill at a limited speed","Uses the idea of taking more than the sustainable yield","Gives the Newfoundland cod (or another real example)"]}
   ],
   apply:{
    intro:"Look at resources around you with a geographer’s questions. These are reading and noticing tasks only.",
    tasks:[
     {t:"Trace one object back to its resources", how:[
       "Choose one ordinary object, such as a pencil, a can or a phone charger.",
       "List the natural resources it is made from. Use the label or a quick search.",
       "For each one, decide: flow, renewable stock or non-renewable?",
       "Choose one resource and find which countries produce the most of it, for example on the USGS Mineral Commodity Summaries pages."
     ], write:"Object… Resources it contains… Group for each… One resource and its main producing countries…"},
     {t:"Find a resource that “became” or “stopped being” a resource", how:[
       "Think of a material that people used very differently 100 years ago, such as horses for transport, peat for heating, or rare earth metals.",
       "Write what changed: knowledge, technology, price or what people wanted."
     ], write:"Material… How it was used then… How it is used now… What changed…"}
    ],
    proof:"A short list of the resources in one object, each sorted into a group, with the main producers of one of them. A note on one material whose value changed over time, and why."
   },
   sources:[{t:"Huber, M. (2018), Resource geography II: What makes resources political?, Progress in Human Geography", url:"https://doi.org/10.1177/0309132518768604"},{t:"US Geological Survey (2026), Mineral Commodity Summaries 2026: Cobalt; Appendix C (reserves and resources)", url:"https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-cobalt.pdf"},{t:"Hamilton, L.C. & Butler, M.J. (2001), Outport adaptations: Social indicators through Newfoundland’s cod crisis, Human Ecology Review 8(2)", url:"https://scholars.unh.edu/soc_facpub/169"},{t:"Emery, C. (1992), The Northern Cod Crisis (BP-313E), Library of Parliament, Canada", url:"https://publications.gc.ca/Collection-R/LoPBdP/BP/bp313-e.htm"},{t:"Voss, C.I. & Soliman, S.M. (2014), The transboundary non-renewable Nubian Aquifer System of Chad, Egypt, Libya and Sudan, Hydrogeology Journal 22", url:"https://pubs.usgs.gov/publication/70046429"},{t:"Davis, L.E., Gallman, R.E. & Gleiter, K. (1997), In Pursuit of Leviathan, ch. 9 “Product Markets”, University of Chicago Press (NBER)", url:"https://www.nber.org/system/files/chapters/c8284/c8284.pdf"},{t:"Dauvergne, P. (2016), Environmentalism of the Rich (excerpt on Nauru), MIT Press", url:"https://thereader.mitpress.mit.edu/dark-history-nauru"},{t:"International Court of Justice: Certain Phosphate Lands in Nauru (Nauru v. Australia), 1989–1993", url:"https://www.icj-cij.org/case/80"}],
   read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources”, sections “Nonrenewable Energy Resources” and “Renewable Energy Sources”", note:"Read it after this lesson: it adds detail on each energy resource. Lesson 9 returns to energy."}
   ]
  },
  {id:"e2u8-l2", title:"Where resources are, and why it matters", minutes:60,
   hook:{q:"In 2025, about what share of the world’s mined cobalt came from one country, the Democratic Republic of the Congo?", options:["About a tenth","About a third","About three-quarters","Almost all of it"], answer:2, reveal:"**About three-quarters.** The US Geological Survey estimates 230,000 of the world’s 310,000 tonnes in 2025. Cobalt goes into many rechargeable batteries, so one country’s mines matter to factories and buyers all over the world. This lesson asks why resources are spread so unevenly, and who gains and loses from that."},
   goals:[
     "Explain why resources are spread unevenly across the world",
     "Calculate a country’s share of world production and explain why supply concentration matters",
     "Describe the “resource curse” debate fairly, with examples of countries that did well and badly",
     "Explain the costs that people living near mines can bear, and how companies and governments are held to account"
   ],
   learn:[
    {h:"Diamonds in the Kalahari", body:[
      {lead:"Botswana became independent in 1966."},
      "Soon after, geologists working for the company De Beers found diamonds at Orapa, in the Kalahari.",
      "In some countries, mineral wealth has made a few people very rich and left most people poor. It has also paid for wars. Botswana’s first president, Seretse Khama, and his government had to decide what to do with theirs.",
      "Botswana’s story went differently from many others. The reasons are a large part of this lesson."
    ]},
    {h:"An uneven world", body:[
      {lead:"No country has everything it needs. Some have oil but little water. Some have rich soil but no metals. Why is the map so uneven?"},
      "Three things shape where resources are:",
      {list:[
        "**Geology.** Metal ores, oil and gas form only where certain rocks and conditions came together over millions of years. Most oil, for example, comes from the remains of tiny sea creatures buried in ancient seabeds.",
        "**Climate.** Rain, sunshine and temperature decide where forests grow, where crops do well and where rivers flow all year.",
        "**History and people.** Exploration, investment and borders decide which deposits are found, mapped and used. A deposit far from roads or ports may not be worth mining."
      ]},
      "The result is a very uneven map. The Middle East holds large oil and gas fields but little fresh water. The deep black soils of Ukraine and southern Russia are among the best farmland on Earth. Chile is the world’s largest producer of copper, and Australia produces more iron ore than any other country.",
      {key:"Resources are where geology, climate and history put them, not where people need them. Trade and politics connect the two."}
    ]},
    {h:"Measuring concentration", body:[
      "Geographers and economists ask how concentrated supply is. **[[supply-concentration|Supply concentration]]** means that a large share of a resource comes from a few places.",
      "To measure it, divide one country’s production by world production, then multiply by 100.",
      "The US Geological Survey (*Mineral Commodity Summaries 2026*) gives these estimates for **lithium mined in 2025**. The figures are tonnes of lithium content. The world total leaves out US production.",
      {table:[["Country","Tonnes, 2025"],["Australia","92,000"],["China","62,000"],["Chile","56,000"],["Zimbabwe","28,000"],["World","290,000"]]},
      {ex:"Use the table above.\n\n**Australia’s share:** 92,000 ÷ 290,000 × 100 ≈ **31.7%**.\n**Top three together:** (92,000 + 62,000 + 56,000) ÷ 290,000 × 100 = 210,000 ÷ 290,000 × 100 ≈ **72.4%**.\n\nSo about three in every four tonnes come from just three countries. Compare cobalt: the DRC alone mined about 230,000 of 310,000 tonnes (about 74%).\n\n**Common mistake:** dividing by the top producer instead of the world total. Always divide by the world figure.", label:"Example: how concentrated is lithium?"},
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">Share of world mine output, 2025</text><text x="10" y="50">Cobalt</text><rect class="d-rose" x="10" y="58" width="236" height="26" rx="4" stroke-width="2"/><text class="s" x="18" y="76">DRC 74%</text><rect class="d-panel" x="246" y="58" width="84" height="26" rx="4"/><text class="s" x="254" y="76">others</text><text x="10" y="124">Lithium</text><rect class="d-gold" x="10" y="132" width="101" height="26" rx="4" stroke-width="2"/><text class="s" x="16" y="150">Australia</text><rect class="d-sage" x="111" y="132" width="68" height="26" rx="4" stroke-width="2"/><text class="s" x="116" y="150">China</text><rect class="d-lup" x="179" y="132" width="62" height="26" rx="4" stroke-width="2"/><text class="s" x="184" y="150">Chile</text><rect class="d-panel" x="241" y="132" width="89" height="26" rx="4"/><text class="s" x="248" y="150">others</text><text class="s" x="10" y="180">Australia 32% · China 21% · Chile 19%</text><line class="d-soft" x1="10" y1="200" x2="330" y2="200" stroke-width="1"/><text class="s" x="10" y="226">Each bar is the whole world (100%).</text><text class="s" x="10" y="246">The longer a country’s piece,</text><text class="s" x="10" y="264">the more supply depends on it.</text><text class="s" x="10" y="290">Source: USGS Mineral Commodity Summaries 2026</text></svg>', alt:"Two bars, each standing for 100% of world mine output in 2025. Cobalt: the DRC has 74% and all others 26%. Lithium: Australia 32%, China 21%, Chile 19%, and all others the rest. Source: USGS Mineral Commodity Summaries 2026.", cap:"Cobalt supply is far more concentrated than lithium supply, but both depend on a few countries."},
      "Why does concentration matter? If most supply comes from one place, a drought, a strike, a conflict or an export ban there can raise prices everywhere. This is why many governments now keep lists of **[[critical-minerals|critical minerals]]**: minerals that are important to their economy and whose supply could be disrupted. International Studies, Unit 15 covers the politics of these lists."
    ]},
    {h:"Trade connects the map", body:[
      "Because resources are uneven, places trade. A country that has a lot of one resource can sell it and buy what it lacks. Economists explain this with **[[specialization]]** and **[[comparative-advantage|comparative advantage]]**, which the Economics primer (Units 13–16) teaches with numbers. See {{gains-from-trade}} for the core idea.",
      "Even water is traded across borders. Singapore has little land to collect rain. Under a 1962 agreement with Malaysia, it buys water from the Johor River. Singapore has also built reservoirs, desalination plants and water recycling plants, so that it depends less on one source.",
      "Trade lets a country use resources it doesn’t have. It also creates dependence. A country that imports most of its fuel or food is exposed to price shocks and disruptions in other places. Governments respond in different ways: some store reserves, some buy from many suppliers, and some try to produce more at home."
    ]},
    {h:"Who benefits? The resource curse debate", body:[
      "You might expect resource-rich countries to grow rich. Some did. But in the 1990s, researchers noticed that many countries that depended on oil or minerals grew **more slowly** than similar countries without them. Some also had more conflict or less democracy. This pattern was called the **[[resource-curse|resource curse]]**.",
      "Researchers suggested several reasons:",
      {list:[
        "**Dutch disease.** A resource boom raises the value of a country’s currency. Its other exports, such as factory goods and crops, become expensive and lose sales. The name comes from the Netherlands after it found large gas fields in 1959.",
        "**Volatile prices.** Oil and metal prices rise and fall sharply, so budgets based on them swing too.",
        "**Weak accountability.** A government paid by resource companies needs less tax from its citizens, so citizens have less power over it. International Studies, Unit 27 explains this as [[rentier-state|rentier state]] theory."
      ]},
      "Others argue that the “curse” is not a law of nature. Botswana found diamonds soon after independence in 1966. It shared the mining business with the company De Beers, saved part of the income and was one of the world’s fastest-growing economies for decades. Norway found oil in 1969 and puts government oil income into a **sovereign wealth fund**, a state savings fund that invests abroad. Chile has managed copper income with budget rules.",
      {h:"Botswana’s diamonds, step by step"},
      {table:[["Year", "What happened"], ["1966", "Independence"], ["1967", "Diamonds are found at Orapa and Letlhakane"], ["Early 1970s", "The Orapa mine begins production"], ["1980s", "The Jwaneng mine opens; it becomes one of the world’s most valuable diamond mines"]]},
      "The main mining company, Debswana, was formed in 1969 and is owned jointly by the government and De Beers. So the state shares in the profits as an owner, not only as a tax collector.",
      "Botswana also shows the risks this section describes. Its economy depends heavily on diamonds. So when diamond sales fall, the government’s income falls too: the problem of volatile prices.",
      "Most researchers now say that results depend on **institutions**: courts, budgets, laws and the honesty of officials. Strong institutions can turn resources into schools and roads. Weak ones can turn them into private fortunes. Researchers still debate how strong the overall pattern is, and how much it depends on how it is measured."
    ]},
    {h:"Living next to the mine", body:[
      "The costs of a resource are often paid locally, while the benefits travel far away. People who live next to a mine may face dust, polluted water, lost farmland and dangerous work.",
      "In the DRC, much cobalt comes from large industrial mines. Some comes from **artisanal mining**, where people dig by hand with simple tools. In 2016, Amnesty International and the Congolese group Afrewatch reported that children worked in some of these sites. They traced cobalt from such areas into the supply chains of major battery and electronics companies, and named them.",
      "Since then, more companies publish where their minerals come from. Many follow the OECD’s due diligence guidance, which asks companies to find and reduce risks in their supply chains. The **Extractive Industries Transparency Initiative** (EITI), launched in 2003, asks member countries to publish what companies pay governments for oil, gas and minerals. Then citizens can follow the money.",
      "In Chile’s Atacama Desert, one of the driest places on Earth, lithium is taken from salty underground water. Indigenous communities and scientists have raised concerns about water use in the area. Companies and the government say they monitor it. The debate continues, and Chile has changed its lithium rules several times.",
      {key:"A geographer follows a resource in both directions: forward to the people who use it, and back to the people who live where it is taken."}
    ]},
    {h:"Where you’ll see this", body:[
      "The uneven map of resources reaches into everyday life and online.",
      {table:[["Where", "What to notice"], ["**Your phone’s battery**", "Most phones use a lithium-ion battery. Many such batteries also contain cobalt, though some newer types use none."], ["**Company reports**", "Many large electronics and car companies publish yearly reports on where their minerals come from. In the United States, a 2010 law (the Dodd-Frank Act, Section 1502) requires companies that file reports with the Securities and Exchange Commission to report their use of tin, tantalum, tungsten or gold from the DRC or a neighboring country."], ["**Trade data**", "Free online trade databases show which countries buy and sell a resource, and how much."], ["**Payments to governments**", "EITI member countries publish what companies pay their governments, so citizens can follow the money."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Resources are found where people need them.","Geology and climate decide where they are; trade moves them to where they are used."],["A country rich in resources will always grow rich.","Some did and some did not. Institutions, prices and policies make a large difference."],["The resource curse is a proven law.","It is a pattern researchers still debate. Botswana, Norway and Chile are often cited as exceptions."],["The price of a product includes all the costs of its resources.","Local costs such as dust, water use or unsafe work are often not paid by the buyer."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["supply-concentration","critical-minerals","specialization","comparative-advantage","resource-curse"]}
    ]}
   ],
   try:[
    {id:"e2u8-l2-x1", after:1, type:"sort", q:"Which factor mainly explains each fact?", buckets:["Geology","Climate","History and people"], items:[
      {t:"Oil fields formed from creatures buried in ancient seabeds", b:0, why:"Oil forms only where rocks and conditions came together over millions of years."},
      {t:"A rainforest grows where it is hot and wet all year", b:1, why:"Forests depend on rain and temperature."},
      {t:"A rich ore body is left unused because no road reaches it", b:2, why:"Investment and transport decide which deposits are worth using."},
      {t:"Copper ore is found along an old volcanic mountain chain", b:0, why:"Many copper deposits formed in volcanic rocks."},
      {t:"A river flows only in the rainy season", b:1, why:"Seasonal rain controls the flow."},
      {t:"A new border puts a gas field inside one country", b:2, why:"Borders are drawn by people; they decide who controls the field."}
    ]},
    {id:"e2u8-l2-x2", after:2, type:"number", q:"Using the USGS figures for lithium in 2025, what was **China’s** share of world mine production? (China 62,000 tonnes; world 290,000 tonnes.) Give a percentage to one decimal place.", answer:21.4, tol:0.1, unit:"%", why:"62,000 ÷ 290,000 × 100 ≈ **21.4%**.", wrongs:[
      {v:67.4, tol:0.2, why:"That divides China by Australia (62,000 ÷ 92,000). Divide by the world total."},
      {v:4.68, tol:0.05, why:"That is 290,000 ÷ 62,000, the wrong way around."},
      {v:0.21, tol:0.01, why:"You found the share as a decimal. Multiply by 100 to get a percentage."}
    ], hint2:"Divide China’s tonnes by the world’s tonnes, then multiply by 100."},
    {id:"e2u8-l2-x3", after:2, type:"mcq", q:"Why do many governments worry when most of a mineral comes from one country?", options:[
      {t:"One event there, such as a strike or an export ban, can raise prices everywhere", ok:true, why:"Right. Concentrated supply means a disruption in one place affects every buyer."},
      {t:"Minerals that come from just one country are always of lower quality than others", why:"Quality is not the issue. The risk is that supply depends on one place."},
      {t:"It means the mineral is renewable", why:"Concentration says nothing about whether a resource is renewable."},
      {t:"It means the reserves-to-production ratio is zero", why:"Concentration is about where production happens, not how long reserves last."}
    ]},
    {id:"e2u8-l2-x4", after:4, type:"match", q:"Match each idea to its example from the lesson.", pairs:[
      ["Dutch disease","A gas boom makes a country’s other exports expensive","Named after the Netherlands after its 1959 gas finds."],
      ["Sovereign wealth fund","Norway saves government oil income and invests it abroad","A state savings fund for resource income."],
      ["Shared ownership of a mine","Botswana and De Beers run diamond mining together","Botswana kept a share of the business and its income."],
      ["Buying a resource from a neighbor","Singapore buys water from Malaysia’s Johor River","Trade moves resources from where they are to where they are needed."]
    ]},
    {id:"e2u8-l2-x5", after:5, type:"spot", q:"A school essay about the resource curse. Tap the claims that go further than the evidence in the lesson.", ask:"goes beyond the evidence", parts:[
      "Many countries that depended on oil or minerals grew more slowly than similar countries. ",
      {t:"This proves that resources always make a country poorer.", flag:true, why:"Researchers describe a pattern with exceptions. “Always” and “proves” go too far."},
      " ",
      {t:"Botswana used diamond income to grow fast for decades.", flag:false, why:"This matches the lesson’s example."},
      " ",
      {t:"Researchers say institutions such as courts and budgets make a big difference.", flag:false, why:"This is the view of most researchers described in the lesson."},
      " ",
      {t:"So countries should leave all their minerals in the ground.", flag:true, why:"This is an opinion about policy, not something the evidence shows. The lesson describes countries that used resources well."},
      " ",
      {t:"Dutch disease can make other exports more expensive.", flag:false, why:"This is the mechanism the lesson describes."}
    ]},
    {id:"e2u8-l2-x6", after:5, type:"explain", q:"Explain why the benefits and the costs of a mined resource often end up in different places. Use one example from the lesson.", size:"2–4 sentences", model:"The resource is sold and used far from the mine, so the income and the products travel to buyers and companies elsewhere. The dust, water use, lost land or dangerous work stay with the people who live near the mine. In the DRC, cobalt dug by hand, sometimes by children, ended up in batteries sold around the world. Supply-chain checks and transparency rules try to make companies and governments answer for those local costs.", points:["Says the products and income travel away from the mine","Names local costs such as pollution, water use or unsafe work","Gives a real example (DRC cobalt, Atacama lithium or Nauru)","Mentions a way to hold someone accountable"]}
   ],
   apply:{
    intro:"Follow one resource from where it is taken to where it is used. Reading and noting only.",
    tasks:[
     {t:"Map one mineral’s top producers", how:[
       "Search for “USGS Mineral Commodity Summaries”. This is a free yearly report from the US Geological Survey. Choose one mineral, such as copper, nickel or graphite.",
       "Find the world production table. Note the top three countries and their tonnes.",
       "Calculate each country’s share of world production, and the share of the top three together."
     ], write:"Mineral… Top three countries and tonnes… Each share… Top three together…"},
     {t:"Look for a company’s sourcing report", how:[
       "Choose a large electronics or car company.",
       "Search for its “responsible minerals” or “supply chain” report.",
       "Note which minerals it reports on, which countries it names, and what checks it says it makes. Note anything it does not say."
     ], write:"Company… Minerals covered… Countries named… Checks described… What is missing…"}
    ],
    proof:"A small table of one mineral’s top producers and their shares. Notes on one company’s report on where its minerals come from, and what it leaves out."
   },
   sources:[{t:"Ross, M.L. (2015), The Politics of the Resource Curse: A Review, in The Oxford Handbook of the Politics of Development, Oxford University Press", url:"https://doi.org/10.1093/oxfordhb/9780199845156.013.42"},{t:"Acemoglu, D., Johnson, S. & Robinson, J.A. (2003), An African Success Story: Botswana, in D. Rodrik (ed.), In Search of Prosperity, Princeton University Press", url:"https://ideas.repec.org/p/cpr/ceprdp/3219.html"},{t:"Frankel, J. (2011), A Solution to Fiscal Procyclicality: The Structural Budget Institutions Pioneered by Chile, Economía Chilena 14(2) / NBER Working Paper 16945", url:"https://doi.org/10.3386/w16945"},{t:"Flores Fernández, C. & Alba, R. (2023), Water or mineral resource? Legal interpretations and hydrosocial configurations of lithium mining in Chile, Frontiers in Water 5", url:"https://doi.org/10.3389/frwa.2023.1075139"},{t:"US Geological Survey (2026), Mineral Commodity Summaries 2026: Lithium (also Cobalt, Copper, Iron Ore)", url:"https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf"},{t:"Amnesty International (2016), “This is what we die for”: Human rights abuses in the Democratic Republic of the Congo power the global trade in cobalt", url:"https://www.amnesty.org/en/documents/afr62/3183/2016/en/"},{t:"US Securities and Exchange Commission (2012), Conflict Minerals: Final Rule (Dodd-Frank Act Section 1502)", url:"https://www.sec.gov/files/rules/final/2012/34-67716.pdf"},{t:"Ebrahim-zadeh, C. (2003, updated 2017), Dutch Disease: Too much wealth managed unwisely, Finance & Development, IMF", url:"https://www.imf.org/external/pubs/ft/fandd/basics/dutch.htm"}],
   read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Nonrenewable Energy Resources”", note:"Read it for how fossil fuels and minerals are spread around the world."},
    {book:"osecon", where:"Chapter 33 “International Trade”, section 33.1 “Absolute and Comparative Advantage”", note:"Background reading on why uneven resources lead to trade."}
   ]
  },
  {id:"e2u8-l3", title:"Water: the cycle, the supply and water stress", minutes:65,
   hook:{q:"Of all the water on Earth, about how much is fresh water?", options:["About 2.5%","About 25%","About half","About 70%"], answer:0, reveal:"**About 2.5%.** The US Geological Survey estimates that over 96% is salty, mostly in the oceans. And most fresh water is frozen in ice caps and glaciers or held underground. Rivers and lakes hold only a tiny share. This lesson follows water around the planet and shows how the UN measures water stress."},
   goals:[
     "Describe the water cycle and the main stores of fresh water",
     "Explain who uses water, and the difference between withdrawing and consuming it",
     "Calculate the level of water stress with the SDG 6.4.2 formula and read its categories",
     "Tell the two kinds of water scarcity apart, and name who was responsible for a major water disaster"
   ],
   learn:[
    {h:"Day Zero in Cape Town", body:[
      {lead:"In January 2018, the city government of Cape Town, South Africa, warned its people that the taps might soon run dry."},
      "After an extreme drought, the dams that supplied the city were very low. Officials gave a name to the day when they would fall to about 13.5% full: **Day Zero**.",
      "On Day Zero, water to most homes would be cut off. People would line up at about 200 collection points for a ration of 25 liters each per day.",
      "From February 1, 2018, each person was asked to use no more than 50 liters a day. Families saved shower water to flush toilets. Farms that used the same dams also faced deep cuts.",
      "Day Zero never came. Water use in the city fell by more than half from what it had been before the drought, and winter rains refilled the dams.",
      "A large, modern city had come within months of running out of water. Was there too little water, or too little planning? This lesson gives you the tools to answer."
    ]},
    {h:"The water cycle", body:[
      {lead:"The water in your glass today may once have been in a cloud over another continent, or in a glacier thousands of years ago. Water is always moving."},
      "The **[[water-cycle|water cycle]]** is the continuous movement of water between the oceans, the air and the land. The sun’s heat drives it, and gravity pulls water back down.",
      {ol:[
        "**Evaporation.** The sun heats the sea, lakes and wet ground, and water turns into vapor. Plants also release vapor from their leaves (**transpiration**).",
        "**Condensation.** As the air rises, it cools. The vapor turns into tiny drops that form clouds.",
        "**Precipitation.** The drops join and fall as rain, snow or hail.",
        "**Runoff.** Some water flows over the land into streams and rivers, and back to the sea.",
        "**Infiltration.** Some soaks into the ground and refills soil water and aquifers."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u8l3a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><circle class="d-gold" cx="300" cy="36" r="20" stroke-width="2"/><text class="s" x="300" y="41" text-anchor="middle">Sun</text><ellipse class="d-panel" cx="150" cy="44" rx="74" ry="24"/><text x="150" y="49" text-anchor="middle">Clouds</text><path class="d-ink" d="M150,70 L150,118" stroke-width="2" marker-end="url(#e2u8l3a)"/><text class="s" x="158" y="100">precipitation</text><path class="d-sage" d="M20,190 L110,130 L170,170 L200,190 Z" stroke-width="2"/><text class="s" x="60" y="182">land</text><rect class="d-lup" x="200" y="186" width="130" height="50" stroke-width="2"/><text x="265" y="216" text-anchor="middle">Ocean</text><path class="d-ink" d="M270,184 L230,74" stroke-width="2" marker-end="url(#e2u8l3a)"/><text class="s" x="252" y="130">evaporation</text><path class="d-ink" d="M120,146 L196,190" stroke-width="2" marker-end="url(#e2u8l3a)"/><text class="s" x="168" y="160">runoff</text><path class="d-ink" d="M80,196 L80,246" stroke-width="2" marker-end="url(#e2u8l3a)"/><text class="s" x="88" y="230">infiltration</text><rect class="d-soft" x="20" y="250" width="180" height="34" rx="6" stroke-width="2"/><text class="s" x="110" y="272" text-anchor="middle">Groundwater (aquifer)</text><path class="d-ink" d="M200,268 L230,240" stroke-width="2" marker-end="url(#e2u8l3a)"/><text class="s" x="236" y="258">slow flow</text><text class="s" x="236" y="274">to the sea</text><text class="s" x="170" y="324" text-anchor="middle">The sun drives the cycle; gravity pulls water down.</text></svg>', alt:"A water cycle diagram. The sun heats the ocean and water evaporates up to the clouds. Precipitation falls from the clouds onto the land. Runoff flows over the land to the ocean. Infiltration carries water down into groundwater in an aquifer, which flows slowly to the sea.", cap:"The water cycle: evaporation, condensation into clouds, precipitation, runoff and infiltration."},
      "The cycle does not create new water. The same water goes around and around. But it does not arrive evenly. Some places get rain almost every day; others get almost none for years."
    ]},
    {h:"Where the fresh water is", body:[
      "Where is Earth’s water? The US Geological Survey uses estimates by the water scientist Igor Shiklomanov (1993):",
      {table:[["Store","Share"],["Oceans, seas and bays (salty)","About 96.5% of all water"],["All fresh water","About 2.5% of all water"],["Ice caps and glaciers","About 69% of fresh water"],["Groundwater","About 30% of fresh water"],["Lakes, rivers, swamps and other surface water","About 1.2% of fresh water"]]},
      "So most of the fresh water people can reach is underground. Rivers and lakes, the water we see, are a very small part. They matter so much because they are refilled quickly by the cycle, year after year.",
      "Geographers therefore look at two numbers. The **store** is how much water a place holds. The **flow** is how much the cycle brings each year in rain, rivers and recharge. A healthy water supply depends on the flow, not just the store."
    ]},
    {h:"Who uses water", body:[
      "Geographers separate two ideas:",
      {list:[
        "**Water withdrawal**: water taken from a river, lake or aquifer. Some of it returns, for example after cooling a power station.",
        "**Water consumption**: the part that does not return, because it evaporates, goes into a crop or a product, or is too polluted to use."
      ]},
      "The UN’s Food and Agriculture Organization (FAO) reports that in 2023, **agriculture** took about **72%** of the world’s freshwater withdrawals, **industry** about **15%**, and **services**, including household water, about **13%**. Shares differ a lot between countries. Where farms depend on irrigation, agriculture can take far more than 72%. In some industrial countries, cooling power stations is a large use.",
      "Food also carries water hidden inside it. Growing wheat in one country and selling it to another moves the water used to grow it. The geographer Tony Allan called this **[[virtual-water|virtual water]]** in the 1990s. Some dry countries in the Middle East import much of their grain, and so, in effect, import water."
    ]},
    {h:"Measuring water stress", body:[
      "The Sustainable Development Goals measure **[[water-stress|water stress]]** with indicator **6.4.2**. It compares how much fresh water a country withdraws with how much it has, after leaving enough for nature.",
      {ex:"**Water stress (%) = total freshwater withdrawn ÷ (total renewable freshwater − environmental flow requirements) × 100.**\n\nThe **environmental flow requirement** is the water that must stay in rivers and wetlands to keep them alive.\n\nAn invented country has **50 km³** of renewable fresh water a year. Rivers need **10 km³** for environmental flows. People withdraw **26 km³** a year.\n\n**Step 1. Find the water that can be used.** 50 − 10 = **40 km³**.\n**Step 2. Divide withdrawals by it.** 26 ÷ 40 = 0.65.\n**Step 3. Multiply by 100.** **65%**.\n\nIn UN-Water’s categories (table below), 65% is **medium** water stress.\n\n**Common mistake:** forgetting the environmental flows and dividing by 50. That gives 52%, which hides the water rivers need.", label:"Example: calculating water stress"},
      {table:[["Level","Water stress"],["No stress","below 25%"],["Low","25–50%"],["Medium","50–75%"],["High","75–100%"],["Critical","above 100%"]]},
      "A value above 100% means a country withdraws more than its renewable supply. It can do this only by pumping fossil groundwater, using desalinated sea water or reusing wastewater.",
      "The FAO reports that global water stress was **17.6% in 2023**, a figure that has been fairly stable. But the world average hides big differences. FAO data show that Northern Africa and Western Asia face severe water scarcity. The FAO also reported in December 2025 that renewable water per person had fallen by a further **7%** over the past decade, partly because populations grew."
    ]},
    {h:"Two kinds of scarcity", body:[
      "Not every water shortage has the same cause. Researchers at the International Water Management Institute separate two kinds:",
      {table:[["Kind","What is missing","Example"],["[[physical-water-scarcity|Physical scarcity]]","Not enough water in the place for all uses","Desert countries of the Arabian Peninsula, which rely heavily on desalination"],["[[economic-water-scarcity|Economic scarcity]]","Enough water nearby, but not the pipes, pumps, storage or money to use it","Many rural areas in sub-Saharan Africa"]]},
      "The difference matters for solutions. Where water is short, people must save it, reuse it or make new water, for example from the sea. Where money is short, people need wells, pipes, treatment and repairs.",
      {h:"Cape Town: which kind of scarcity?"},
      "Cape Town in 2018 was mainly **physical scarcity**: years of drought left too little water in the dams. But researchers also asked about decisions. In South Africa, local, provincial and national governments share responsibility for water supply: the national Department of Water and Sanitation runs the three largest dams that supply the city. Researchers have argued that the national government was slow to react, especially in limiting water for farms. After the crisis, the city’s 2019 water strategy planned new sources, such as desalination and groundwater.",
      {table:[["When", "What happened"], ["2017", "The driest year in the region since 1933"], ["January 2018", "The city announces Day Zero plans: taps off at about 13.5% dam levels, and 25 liters per person a day at about 200 collection points"], ["February 1, 2018", "Limit of 50 liters per person per day"], ["Mid-2018", "Water saving has already pushed Day Zero back. Winter rains refill the dams, and Day Zero never comes"]]},
      "The WHO and UNICEF report that in **2024**, **2.1 billion** people, about one in four, still had no safely managed drinking water: clean water at home, available when needed. **3.4 billion** had no safely managed toilets and sewage systems. Since 2010 the UN has recognized safe water and sanitation as a [[human-right-to-water|human right]]. Many experts want each river basin managed as one connected system. This is called [[iwrm|integrated water resources management]]."
    ]},
    {h:"When withdrawals outrun a sea: the Aral Sea", body:[
      "The Aral Sea, on the border of today’s Kazakhstan and Uzbekistan, was once the fourth-largest lake in the world. In the 1960s, planners in the **Soviet Union** decided to turn the dry plains around it into cotton and other farms. They diverted the two rivers that fed the lake, the Amu Darya and the Syr Darya, into irrigation canals.",
      "The lake shrank year after year. NASA’s satellite images show that by 2014 the eastern part of the South Aral Sea had dried completely. The fishing industry collapsed. Wind blew salty dust, mixed with farm chemicals, off the dry lakebed, and it harmed people’s health and damaged fields.",
      "Responsibility here is clear: it was a central government decision to use the rivers for irrigation. Planners expected the lake to shrink, and they accepted that cost in return for more cotton. After the Soviet Union ended in 1991, the new states inherited the damage. Kazakhstan, with World Bank support, finished the Kok-Aral dam in 2005 to save the northern part. Water levels there rose again and fishing returned.",
      {key:"Water stress has causes that can be measured and decisions that can be named. A geographer asks both how much water is used and who decided how to use it."}
    ]},
    {h:"Where you’ll see this", body:[
      "Water stress is easy to forget when water comes out of a tap. Here are places where it shows.",
      {table:[["Where", "What to notice"], ["**Water risk maps**", "Some free online maps show water stress by river basin, so you can see differences inside one country."], ["**Drought maps**", "Many national weather services publish drought maps. The *US Drought Monitor*, for example, updates its map regularly."], ["**Your food**", "Food carries virtual water. Researchers who measure the water footprint of food estimate that producing 1 kg of beef takes far more water, on average, than producing 1 kg of wheat or vegetables."], ["**Online services**", "Data centers that run websites and AI often use water to cool their computers."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Most fresh water is in rivers and lakes.","About 69% is in ice and about 30% is underground; surface water is about 1.2%."],["Households use most of the world’s water.","Agriculture takes about 72% of withdrawals worldwide (FAO, 2023)."],["Water shortage always means there is no water.","Economic scarcity means water is nearby but the infrastructure to use it is missing."],["A country can’t use more than 100% of its renewable water.","It can for a time, by pumping fossil groundwater or desalinating sea water."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["water-cycle","aquifer","virtual-water","water-stress","physical-water-scarcity","economic-water-scarcity","human-right-to-water","iwrm"]}
    ]}
   ],
   try:[
    {id:"e2u8-l3-x1", after:1, type:"order", q:"Put the steps of the water cycle in order, starting from the sea.", items:[
      {t:"The sun heats the sea and water evaporates", why:"The sun’s energy starts the cycle."},
      {t:"Rising vapor cools and condenses into clouds", why:"Cooler air can hold less vapor, so drops form."},
      {t:"Drops join and fall as rain or snow", why:"This is precipitation."},
      {t:"Water flows over the land or soaks into the ground", why:"Runoff and infiltration move it on."},
      {t:"Rivers and groundwater carry it back to the sea", why:"The cycle returns to its start."}
    ]},
    {id:"e2u8-l3-x2", after:2, type:"mcq", q:"Where is most of the fresh water that people can reach and pump?", options:[
      {t:"In rivers, because they flow all year", why:"Rivers hold a tiny share of fresh water, even though we see them most."},
      {t:"Underground, as groundwater", ok:true, why:"Right. About 30% of fresh water is groundwater; most of the rest is ice, which people can’t easily use."},
      {t:"In clouds", why:"The air holds very little water at any moment."},
      {t:"In lakes", why:"Lakes are part of the small surface share, about 1.2% of fresh water."}
    ]},
    {id:"e2u8-l3-x3", after:4, type:"number", q:"An invented country has 120 km³ of renewable fresh water a year. Rivers need 40 km³ for environmental flows. People withdraw 100 km³ a year. What is its level of water stress?", answer:125, tol:0, unit:"%", why:"Usable water = 120 − 40 = 80 km³. Stress = 100 ÷ 80 × 100 = **125%**: **critical**. The country must be using fossil groundwater, desalination or reuse.", wrongs:[
      {v:83.3, tol:0.1, why:"That divides by 120. You forgot to subtract the 40 km³ for environmental flows."},
      {v:62.5, tol:0.1, why:"That adds the environmental flows (100 ÷ 160). They must be subtracted."},
      {v:80, tol:0, why:"That is 80 ÷ 100: the usable water divided by withdrawals, the wrong way around."}
    ], hint2:"Subtract the environmental flows from renewable water first. Then divide withdrawals by the result."},
    {id:"e2u8-l3-x4", after:4, type:"mcq", q:"A country’s water stress is 45%. Which UN-Water category is it in?", options:[
      {t:"No stress", why:"No stress is below 25%."},
      {t:"Low", ok:true, why:"Correct. Low is 25–50%."},
      {t:"High", why:"High is 75–100%."},
      {t:"Critical", why:"Critical is above 100%."}
    ]},
    {id:"e2u8-l3-x5", after:5, type:"sort", q:"Is each situation mainly physical or economic water scarcity?", buckets:["Physical scarcity","Economic scarcity"], items:[
      {t:"A desert country uses more water than rain and rivers supply each year", b:0, why:"There is not enough water in the place itself."},
      {t:"A village near a large river has no pump, pipe or treatment plant", b:1, why:"Water is close, but the means to use it safely are missing."},
      {t:"A city’s pipes are old and leak half of the treated water", b:1, why:"The problem is infrastructure and maintenance."},
      {t:"A region’s only aquifer holds fossil water that hardly refills", b:0, why:"The natural supply itself is limited."},
      {t:"Families walk to a distant well because a nearby borehole broke and was never repaired", b:1, why:"Water exists; money and maintenance are missing."}
    ]},
    {id:"e2u8-l3-x6", after:6, type:"explain", q:"Explain how the Aral Sea shrank, and who was responsible.", size:"3–4 sentences", model:"In the 1960s, planners in the Soviet Union diverted the Amu Darya and Syr Darya rivers into canals to irrigate cotton and other crops. Less water reached the lake, so it shrank, and by 2014 the eastern South Aral Sea had dried up. Fishing collapsed and salty, polluted dust harmed people and fields. The cause was a government decision about how to use the rivers, and the new states inherited the damage after 1991.", points:["Names the river diversion for irrigation","Names the Soviet government’s planners as the decision-makers","Describes at least one effect (shrinking, fishing, dust)"]}
   ],
   apply:{
    intro:"Look at real water data. Reading and noting only.",
    tasks:[
     {t:"Check a country’s water stress", how:[
       "Open the FAO SDG data portal for indicator 6.4.2 or the FAO AQUASTAT database (search “FAO 6.4.2 water stress”).",
       "Choose two countries in different regions.",
       "Note each country’s level of water stress, the year, and its category (no stress, low, medium, high or critical)."
     ], write:"Country 1… stress %… year… category… Country 2… stress %… year… category… One reason they might differ…"},
     {t:"Trace one river from source to sea", how:[
       "Choose any river you are curious about and find it on an online map.",
       "Follow it from its source to the sea. Note the countries and big cities it passes, and any large dams or irrigated areas you can see.",
       "Note where water is taken out of it and where it might return."
     ], write:"River… Source… Countries… Cities… Dams or irrigated areas… Where it reaches the sea…"}
    ],
    proof:"Water stress figures for two countries, with years and categories, and notes on one river from its source to the sea."
   },
   sources:[{t:"Micklin, P. (1988), Desiccation of the Aral Sea: A water management disaster in the Soviet Union, Science 241", url:"https://soviethistory.msu.edu/assets/pdf/micklin.pdf"},{t:"Micklin, P., Aladin, N.V. et al. (2020), The Aral Sea: A Story of Devastation and Partial Recovery of a Large Lake, in Large Asian Lakes in a Changing World, Springer", url:"https://doi.org/10.1007/978-3-030-42254-7_4"},{t:"Calverley, C.M. & Walther, S.C. (2022), Drought, water management, and social equity: Analyzing Cape Town, South Africa’s water crisis, Frontiers in Water 4", url:"https://doi.org/10.3389/frwa.2022.910149"},{t:"Ouweneel, B., Winter, K. & Carden, K. (2020), How different Cape Town residential suburbs helped avert Day Zero, H2Open Journal 3(1)", url:"https://doi.org/10.2166/h2oj.2020.018"},{t:"FAO & UN-Water (2024), Progress on the level of water stress: Mid-term status of SDG Indicator 6.4.2", url:"https://doi.org/10.4060/cd2179en"},{t:"Molden, D. (ed.) (2007), Water for Food, Water for Life: A Comprehensive Assessment of Water Management in Agriculture (summary), Earthscan/IWMI", url:"https://assets.publishing.service.gov.uk/media/57a08bf8e5274a27b2000ebb/Summary_SynthesisBook.pdf"},{t:"US Geological Survey Water Science School: Where is Earth’s water? (after Shiklomanov 1993, in Gleick (ed.), Water in Crisis, Oxford University Press)", url:"https://www.usgs.gov/water-science-school/science/where-earths-water"},{t:"WHO & UNICEF (2025), Progress on household drinking water and sanitation 2000–2024 (news release)", url:"https://www.who.int/news/item/26-08-2025-1-in-4-people-globally-still-lack-access-to-safe-drinking-water---who--unicef"}],
   read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Preservation of Natural Resources”", note:"Read it for the textbook’s view of protecting water and other resources."}
   ]
  },
  {id:"e2u8-l4", title:"Shared rivers: upstream, downstream and agreements", minutes:60,
   hook:{q:"Many rivers, lakes and underground water stores cross borders. According to UN-Water, how many countries share at least one of them with another country?", options:["About 30","About 85","153","All 193 UN members"], answer:2, reveal:"**153.** UN-Water counts 286 shared river and lake basins and 592 shared aquifer systems. Together they carry about 60% of the world’s freshwater flow. So most countries depend on water that crosses a border. This lesson looks at what upstream and downstream countries want, and how they make agreements."},
   goals:[
     "Explain what a river basin is and why so much fresh water crosses borders",
     "Compare what upstream and downstream countries usually want from a shared river",
     "Describe river agreements from several regions, and what each one did",
     "Weigh the evidence on whether shared rivers lead more often to conflict or to cooperation. Describe current disputes without taking sides"
   ],
   learn:[
    {h:"The night the Rhine turned red", body:[
      {lead:"On November 1, 1986, a fire broke out in a chemical warehouse of the company Sandoz at Schweizerhalle, near Basel, Switzerland."},
      
      "The fire, and the water that firefighters used to put it out, sent tons of farm chemicals into the Rhine and turned the river red.",
      "The poison moved downstream, along the border between France and Germany and on toward the Netherlands. Very large numbers of eels and other fish died.",
      "The fire started in one country, but the damage flowed through four. That is the problem of a shared river. This lesson comes back to the Rhine to see what the countries did next."
    ]},
    {h:"Rivers don’t stop at borders", body:[
      {lead:"Rain that falls on a mountain in one country can flow through three more countries before it reaches the sea. Who does that water belong to?"},
      "A **[[river-basin|river basin]]** (also called a drainage basin or catchment) is all the land that drains into one river and its smaller branches. Rain that falls anywhere in the basin ends up in that river, unless it evaporates or soaks deep underground.",
      "Borders were drawn by people, often along mountains or rivers. River basins were drawn by the shape of the land. So the two rarely match. **[[transboundary-water|Transboundary waters]]** are rivers, lakes and aquifers shared by two or more countries.",
      "UN-Water (2021) counts **286** shared river and lake basins and **592** shared aquifer systems. **153** countries have land in at least one of them. These shared waters carry about **60%** of the world’s freshwater flow.",
      "Countries that share a river are called **riparian states**, from a Latin word for riverbank. Their position along the river shapes what they can do."
    ]},
    {h:"Upstream and downstream", body:[
      "An **upstream** country is nearer the source. A **downstream** country is nearer the sea. Each position brings different interests.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="e2u8l4a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="20" text-anchor="middle">One river, two countries</text><rect class="d-sage" x="10" y="32" width="320" height="140" rx="8" stroke-width="2"/><text x="20" y="54">Country A (upstream)</text><path class="d-lup" d="M80,64 L80,334" stroke-width="10"/><rect class="d-inkf" x="66" y="110" width="28" height="10"/><text class="s" x="102" y="112">dam: power,</text><text class="s" x="102" y="128">water storage</text><path class="d-ink" d="M84,148 L150,148" stroke-width="2" marker-end="url(#e2u8l4a)"/><text class="s" x="156" y="152">canal to farms</text><line class="d-ink" x1="10" y1="186" x2="330" y2="186" stroke-width="2" stroke-dasharray="6 4"/><text class="s" x="234" y="182">border</text><rect class="d-gold" x="10" y="198" width="320" height="120" rx="8" stroke-width="2"/><text x="20" y="220">Country B (downstream)</text><text class="s" x="102" y="248">needs enough flow,</text><text class="s" x="102" y="266">fish, mud for fields,</text><text class="s" x="102" y="284">flood warnings</text><text class="s" x="96" y="350">to the sea</text><path class="d-ink" d="M80,320 L80,340" stroke-width="2" marker-end="url(#e2u8l4a)"/></svg>', alt:"A river flows from Country A, upstream, across a border into Country B, downstream, and on to the sea. In Country A, a dam provides power and water storage, and a canal takes water to farms. In Country B, people need enough flow, fish, mud for their fields and flood warnings.", cap:"What happens upstream changes what arrives downstream."},
      {table:[["Upstream countries often want","Downstream countries often want"],["Dams for hydropower and storage","Enough water in the dry season"],["Water for irrigation and cities","Fish and the mud (sediment) that fertilizes fields"],["Freedom to develop their own resources","Warnings before floods and dam releases"],["No veto from neighbors","A say in projects that change the flow"]]},
      "Neither position is simply “good” or “bad”. An upstream dam can store water in the wet season and release it in the dry season, which can help downstream farmers too. But it can also trap sediment and change the timing of floods that downstream fishing and farming depend on.",
      {ex:"An invented river carries **80 km³** of water a year across a border. The upstream country builds new irrigation canals that take an extra **12 km³** a year, and none of it returns to the river.\n\n**Step 1. New flow at the border:** 80 − 12 = **68 km³**.\n**Step 2. Change in percent:** 12 ÷ 80 × 100 = **15% less water**.\n\nNow suppose the downstream country withdrew 34 km³ a year before. Its water stress compares withdrawals with available water, so the same use now takes a larger share of a smaller river: 34 ÷ 68 = 50% of the flow instead of 34 ÷ 80 ≈ 42.5%.\n\n**Common mistake:** dividing the change by the new flow (12 ÷ 68 ≈ 17.6%). A percentage change is measured from the starting value, 80.", label:"Example: what an upstream change means downstream"}
    ]},
    {h:"Rivers that are shared by agreement", body:[
      "Many basins have agreements and joint bodies. Here are four from different regions.",
      {list:[
        "**The Rhine (Europe).** The International Commission for the Protection of the Rhine was set up in 1950. In November 1986, a fire broke out at a warehouse of the chemical company Sandoz near Basel, Switzerland. Water used to fight it washed tonnes of pesticides into the river, killing fish for hundreds of kilometers. The countries then agreed the Rhine Action Programme (1987). Water quality improved, and salmon have been seen again in parts of the river.",
        "**The Senegal River (West Africa).** In 1972, Mali, Mauritania and Senegal set up the Senegal River Basin Development Organization (OMVS); Guinea joined in 2006. The member states jointly own the main dams and share their costs and benefits.",
        "**The Mekong (Southeast Asia).** Cambodia, Laos, Thailand and Viet Nam signed the Mekong Agreement in 1995 and set up the Mekong River Commission. China and Myanmar, the upstream countries, are dialogue partners but not members. Many dams have been built on the river since the 1990s, and downstream countries and scientists have raised concerns about fish and sediment.",
        "**The Indus (South Asia).** In 1960, India and Pakistan signed the Indus Waters Treaty, with help from the World Bank. It gave the three eastern rivers mainly to India and the three western rivers mainly to Pakistan. It lasted through several wars. In April 2025, India said it would hold the treaty “in abeyance”; Pakistan rejected that step and said the treaty can’t be changed by one side. See [[indus-waters-treaty]]."
      ]},
      "The 1986 fire in the Rhine example above is the Sandoz fire from the start of this lesson.",
      {h:"The Rhine after Sandoz"},
      "After the fire, the Rhine countries had to work together on two problems: cleaning up the river, and stopping chemical accidents from reaching it again.",
      "The Nile shows how hard agreement can be. Ethiopia built the Grand Ethiopian Renaissance Dam on the Blue Nile to produce electricity for its people, and officially opened it in September 2025. Egypt depends on the Nile for most of its fresh water, and it has said it fears less water will reach it, especially in drought years. Sudan has seen both benefits and risks. The three governments held many rounds of talks without a full agreement, and Egypt protested when the dam opened. This lesson describes their positions; it does not judge between them.",
      "The Tigris and the Euphrates (Middle East) show a similar pattern. Both rivers rise in Türkiye and flow through Syria and Iraq. Since the 1970s, all three countries have built dams. The largest upstream project is Türkiye’s Atatürk Dam on the Euphrates, which began filling in 1990 and stores water for power and irrigation. Syria and Iraq have raised concerns about how much water reaches them, especially in dry years. Some two-country agreements exist, but no agreement among all three covers the whole basin."
    ]},
    {h:"Conflict or cooperation?", body:[
      "Newspapers sometimes predict “water wars”. What does the evidence show?",
      "In the early 2000s, the geographer Aaron Wolf and colleagues collected records of events between countries over shared water for about the second half of the 20th century. They found that cooperative events, such as treaties, joint projects and data sharing, outnumbered conflictive ones. Most conflicts were verbal or diplomatic. They found no modern war fought between countries only over water.",
      "But they also found where tension is more likely. It is when a big change, such as a large new dam, comes to a basin **without** an agreement or a joint body to handle it. Institutions make a difference, as with mineral wealth in Lesson 2.",
      "The UN tracks this with SDG indicator 6.5.2. Its *Sustainable Development Goals Report 2025* looks at the **153** countries that share waters. Only **43** had working agreements for at least 90% of their shared basins. Two UN conventions set out general rules: the Water Convention (1992, opened to all countries in 2016) and the Watercourses Convention (1997, in force since 2014). Both ask countries to use shared water in a fair and reasonable way and to avoid causing significant harm to neighbors.",
      {key:"Shared rivers lead more often to talks and treaties than to war. Tension rises when a big change comes without an agreement to manage it."}
    ]},
    {h:"Where you’ll see this", body:[
      "Shared rivers reach people far from any border.",
      {table:[["Where", "What to notice"], ["**Flood alerts**", "Rain far upstream can flood towns downstream days later. Some free websites show river flood forecasts for many countries, and many national agencies send flood warnings to phones."], ["**River data online**", "Many river commissions publish river data and reports online."], ["**Satellite images**", "NASA’s Earth Observatory website publishes satellite images of rivers, reservoirs and new dams."], ["**Online maps**", "Some online maps show disputed borders differently depending on the country where you open them. Check whose map you are reading."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Most rivers stay inside one country.","Shared basins carry about 60% of the world’s freshwater flow (UN-Water, 2021)."],["Upstream countries can do whatever they like.","International rules ask for fair use and no significant harm, and many basins have treaties."],["Shared rivers usually lead to war.","Research finds cooperation more common than conflict, though tension is real."],["A dam always harms downstream countries.","A dam can store water for the dry season, but it can also trap sediment and change floods."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["river-basin","transboundary-water","indus-waters-treaty","iwrm"]}
    ]}
   ],
   try:[
    {id:"e2u8-l4-x1", after:1, type:"mcq", q:"Rain falls on a hillside. Which river basin is it part of?", options:[
      {t:"The basin of the river that the hillside drains into", ok:true, why:"Right. A basin is all the land that drains into one river."},
      {t:"The basin of the country it is in", why:"Basins follow the shape of the land, not borders."},
      {t:"The basin of the nearest ocean", why:"Every river ends in a sea or lake, but geographers name basins by the river."},
      {t:"No basin at all, unless a river or stream crosses the hillside itself", why:"All land drains somewhere, so all land is in some basin."}
    ]},
    {id:"e2u8-l4-x2", after:2, type:"sort", q:"Is each wish more typical of an upstream or a downstream country?", buckets:["Upstream","Downstream"], items:[
      {t:"Build a dam to make electricity", b:0, why:"Dams are built where rivers drop steeply, often upstream."},
      {t:"Keep the mud that fertilizes floodplain fields", b:1, why:"Sediment trapped behind dams no longer reaches downstream fields."},
      {t:"Get early warning before water is released from a dam", b:1, why:"Sudden releases affect people downstream."},
      {t:"Use river water for new irrigation without asking neighbors", b:0, why:"Upstream countries can take water before it crosses the border."},
      {t:"Keep enough flow in the dry season for fishing", b:1, why:"Downstream fishing depends on the timing and amount of flow."}
    ]},
    {id:"e2u8-l4-x3", after:2, type:"number", q:"An invented river carries 50 km³ a year across a border. Upstream irrigation takes an extra 8 km³ a year. By what percent does the flow reaching the downstream country fall?", answer:16, tol:0, unit:"%", why:"8 ÷ 50 × 100 = **16%**. The new flow is 42 km³.", wrongs:[
      {v:19.05, tol:0.1, why:"That divides by the new flow (8 ÷ 42). A percentage change is measured from the starting value, 50."},
      {v:84, tol:0, why:"That is the share of water that still arrives (42 ÷ 50). The question asks how much it fell."},
      {v:42, tol:0, why:"That is the new flow in km³, not the percent change."}
    ], hint2:"Divide the amount taken by the starting flow, then multiply by 100."},
    {id:"e2u8-l4-x4", after:3, type:"match", q:"Match each basin to what the lesson says about it.", pairs:[
      ["Rhine","A chemical fire in 1986 led to an action program and cleaner water","The Sandoz fire pushed governments to act together."],
      ["Senegal","Member states jointly own the main dams","OMVS shares costs and benefits."],
      ["Mekong","The upstream countries are dialogue partners, not members","China and Myanmar are not members of the Mekong River Commission."],
      ["Indus","A 1960 treaty divided the eastern and western rivers","The World Bank helped India and Pakistan reach it."]
    ]},
    {id:"e2u8-l4-x5", after:4, type:"spot", q:"A news article about shared rivers. Tap the claims that the evidence in the lesson does **not** support.", ask:"not supported", parts:[
      {t:"Most countries depend on water that crosses a border.", flag:false, why:"153 countries share basins, which carry about 60% of freshwater flow."},
      " ",
      {t:"History shows that shared rivers usually end in war.", flag:true, why:"Wolf and colleagues found cooperative events more common, and no modern war fought only over water."},
      " ",
      {t:"Tension is more likely when a big dam is built without an agreement.", flag:false, why:"This matches the research described."},
      " ",
      {t:"Upstream countries are always to blame for water problems.", flag:true, why:"Blame depends on the actual decisions and their effects; upstream dams can also help downstream."},
      " ",
      {t:"Only 43 of the 153 sharing countries had working agreements for most of their shared water.", flag:false, why:"This is the figure in the SDG Report 2025."}
    ]},
    {id:"e2u8-l4-x6", after:4, type:"explain", q:"Why do shared rivers lead more often to cooperation than to war? Use the research and one example from the lesson.", size:"3–4 sentences", model:"Countries that share a river depend on each other: downstream needs flow and warnings, upstream needs markets for power and peace with neighbors. Aaron Wolf and colleagues found that cooperative events, such as treaties and data sharing, outnumbered conflictive ones. Agreements like the Senegal River organization, where countries jointly own the dams, give a way to settle problems. Tension is more likely when a big change happens without such an agreement.", points:["Mentions mutual dependence or shared interests","Cites the research finding on cooperation","Gives a real agreement as an example","Notes the role of institutions when big changes happen"]}
   ],
   apply:{
    intro:"Look at one shared river with a geographer’s eye. Reading and noting only; describe positions without taking sides.",
    tasks:[
     {t:"Map a shared basin", how:[
       "Choose a river that crosses at least one border, such as the Danube, the Niger, the Amazon, the Ganges–Brahmaputra or the Mekong.",
       "On an online map, follow it from source to sea and list every country it flows through or along.",
       "Mark which countries are upstream and which are downstream."
     ], write:"River… Countries from source to sea… Upstream… Downstream…"},
     {t:"Find the basin’s agreement", how:[
       "Search for the river’s name with “river commission” or “treaty”.",
       "Note when the agreement was made, which countries are members, and what it covers (flow, pollution, dams, data).",
       "Note any country in the basin that is not a member."
     ], write:"Agreement or body… Year… Members… What it covers… Countries not included…"}
    ],
    proof:"A list of the countries along one shared river, marked upstream and downstream, and notes on the agreement or body that manages it."
   },
   sources:[{t:"Yoffe, S., Fiske, G., Giordano, M., Giordano, M., Larson, K., Stahl, K. & Wolf, A.T. (2004), Geography of international water conflict and cooperation: Data sets and applications, Water Resources Research 40", url:"https://doi.org/10.1029/2003WR002530"},{t:"Giger, W. (2009), The Rhine red, the fish dead: the 1986 Schweizerhalle disaster, a retrospect and long-term impact assessment, Environmental Science and Pollution Research 16", url:"https://doi.org/10.1007/s11356-009-0156-y"},{t:"UN-Water (2021), Water facts: Transboundary waters", url:"https://www.unwater.org/water-facts/transboundary-waters"},{t:"United Nations (2025), The Sustainable Development Goals Report 2025: Goal 6", url:"https://unstats.un.org/sdgs/report/2025/Goal-06/"},{t:"World Bank: Fact sheet: The Indus Waters Treaty 1960 and the role of the World Bank", url:"https://www.worldbank.org/en/region/sar/brief/fact-sheet-the-indus-waters-treaty-1960-and-the-world-bank"},{t:"Ministry of Foreign Affairs of Pakistan (24 April 2025), Statement of the National Security Committee", url:"https://mofa.gov.pk/press-releases/prime-minister-shehbaz-sharif-chairs-meeting-of-the-national-security-committee"},{t:"UN Security Council (2025), Letter dated 10 September 2025 from the Permanent Representative of Ethiopia (S/2025/573), replying to Egypt’s letter of 9 September 2025", url:"https://digitallibrary.un.org/record/4088333/files/S_2025_573-EN.pdf"},{t:"UNECE: The Water Convention (1992), introduction", url:"https://unece.org/environment-policy/water/about-the-convention/introduction"}],
   read:[
    {book:"hgeog", where:"Chapter 8 “Political Geography”", note:"Background reading on borders and how countries share space; it helps explain why basins and borders rarely match."}
   ]
  },
  {id:"e2u8-l5", title:"Farming and land use: from subsistence to commercial", minutes:65,
   hook:{q:"In 1826, a German landowner drew rings of land use around an imaginary market town. What did he put in the ring next to the town?", options:["Wheat fields","Forest for firewood","Vegetables and milk","Cattle ranches"], answer:2, reveal:"**Vegetables and milk.** Johann Heinrich von Thünen reasoned that food that spoils fast, or is heavy to carry, must be grown close to buyers. The second ring was a surprise: forest, because firewood was heavy and every town needed it. This lesson explains his model, what it still shows, and how farming differs around the world."},
   goals:[
     "Describe how much of the world’s land is farmed and how it is used",
     "Compare the main kinds of farming, with examples from several regions",
     "Explain and calculate the von Thünen model of land use, and name its limits",
     "Describe the debate over large land deals, giving each side’s case"
   ],
   learn:[
    {h:"A sea of plastic", body:[
      {lead:"On part of the coast of Almería, in southern Spain, there is a “sea” that shows clearly in satellite images."},
      "It is a sea of plastic: the roofs of a huge area of greenhouses, packed so close together that they form one shining sheet. People call it the “Sea of Plastic”.",
      "Satellite images of the area taken decades apart show the change. The oldest show only a few patches of greenhouses. Newer ones show them stretching for kilometers along the coast.",
      "Inside, farmers grow fruit and vegetables. El Ejido, the town at the center of this farming, has a dry, sunny climate.",
      "Why grow vegetables here, so far from the cities that eat them? To answer, you need to know what decides how land is used. That is this lesson."
    ]},
    {h:"How much land we farm", body:[
      {lead:"Look at the world from space and you will see more farmland than cities, deserts or ice. Farming is the biggest way people change the land."},
      "The FAO counts about **4.8 billion hectares** of **agricultural land** in the world (2023), more than a third of all land. A hectare is 100 by 100 meters, about the size of a large sports field. About one-third of agricultural land is **cropland**, used for crops such as rice, wheat, maize and vegetables. About two-thirds is **meadows and pasture**, where animals graze.",
      "Cities and roads take up far less land than farms, but they are often built on the best farmland, near rivers and on flat ground. So the land a city covers can matter more than its size suggests.",
      "Geographers ask three questions about any farm: **what** is grown, **how much** work, money and fertilizer go into each hectare, and **who** eats or buys what it produces. The answers sort farming into several types."
    ]},
    {h:"Subsistence and commercial farming", body:[
      "**[[subsistence-agriculture|Subsistence agriculture]]** grows food mainly for the farmer’s own family, with little left to sell. **[[commercial-agriculture|Commercial agriculture]]** grows crops or animals mainly to sell, often to buyers far away.",
      "Many farms are in between. A family in Malawi may grow maize to eat and some tobacco to sell. A rice farmer in Viet Nam may eat part of the harvest and sell the rest.",
      "Farms also differ in how intensively they use land:",
      {list:[
        "**Intensive farming** puts a lot of work, money or inputs into a small area to get high yields. Examples: wet-rice farming in the Mekong and Ganges deltas, greenhouse vegetables in the Netherlands or in Almería, Spain.",
        "**Extensive farming** uses large areas with less input per hectare. Examples: sheep and cattle stations in inland Australia, wheat on the Canadian prairies, cattle on the Argentine pampas."
      ]},
      {table:[["Farming system","Where it is common","Main features"],["[[shifting-cultivation|Shifting cultivation]]","Rainforest areas of Central Africa, Southeast Asia, Amazonia","Clear a small plot, farm it for a few years, then let forest regrow"],["[[pastoralism|Pastoralism]]","Drylands of East Africa, the Sahel, Mongolia, Central Asia","Herders move animals to find grass and water through the seasons"],["Intensive wet-rice farming","Monsoon Asia","Flooded fields, many hands, two or three harvests a year"],["Plantation","Tropics: tea in Kenya and Sri Lanka, oil palm in Indonesia and Malaysia","Large estates growing one crop for export"],["Mixed crop and livestock","Europe, North America, many other regions","Crops feed animals; manure feeds the soil"]]},
      "None of these systems is “backward” or “advanced”. Each fits certain conditions of climate, soil, markets and history. Shifting cultivation can be sustainable when plots rest long enough, and pastoralism makes use of dry land where crops fail. Both come under pressure when land becomes scarce."
    ]},
    {h:"The von Thünen model", body:[
      "In 1826 Johann Heinrich von Thünen published *The Isolated State*. He imagined one market town on a flat, even plain, with no rivers or roads and the same soil everywhere. Farmers carry produce to town by cart, and transport cost rises with distance.",
      {h:"The farmer behind the model"},
      {table:[["", "Von Thünen"], ["Who", "Johann Heinrich von Thünen (1783–1850), a landowner in Mecklenburg, in northern Germany"], ["His farm", "Tellow, in Mecklenburg, where he died in 1850"], ["His book", "*The Isolated State*, first part published in 1826"]]},
            "He asked: which crop earns the most from a hectare at each distance? His answer was a set of rings, the **[[von-thunen-model|von Thünen model]]**.",
      {fig:'<svg viewBox="0 0 340 382"><circle class="d-soft" cx="170" cy="150" r="140" stroke-width="2"/><circle class="d-gold" cx="170" cy="150" r="104" stroke-width="2"/><circle class="d-sage" cx="170" cy="150" r="70" stroke-width="2"/><circle class="d-lup" cx="170" cy="150" r="38" stroke-width="2"/><circle class="d-inkf" cx="170" cy="150" r="7"/><text x="170" y="134" text-anchor="middle">1</text><text x="170" y="96" text-anchor="middle">2</text><text x="170" y="64" text-anchor="middle">3</text><text x="170" y="28" text-anchor="middle">4</text><text class="s" x="182" y="155">town</text><text class="s" x="20" y="316">1 Vegetables and dairy: spoil fast</text><text class="s" x="20" y="334">2 Forest: wood is heavy to carry</text><text class="s" x="20" y="352">3 Grain: keeps well, cheaper to carry</text><text class="s" x="20" y="370">4 Grazing: animals walk to market</text></svg>', alt:"Four rings around a central market town. Ring 1, closest: vegetables and dairy, because they spoil fast. Ring 2: forest, because wood is heavy to carry. Ring 3: grain, because it keeps well and costs less to carry. Ring 4, outermost: grazing, because animals walk to market.", cap:"Von Thünen’s rings: the further from the market, the cheaper a product must be to carry."},
      "The logic is a contest for land. Each use can pay a certain amount for a hectare, called its **land rent**. Near town, crops that give a lot of money per hectare but cost a lot to carry win. Further out, cheap-to-carry crops win, because transport eats less of their profit.",
      {ex:"Land rent per hectare = yield × (price − production cost) − yield × transport cost per tonne per km × distance.\n\n**Vegetables:** yield 10 t, price 300, cost 100, transport 10 per t per km.\n**Wheat:** yield 3 t, price 200, cost 80, transport 2 per t per km.\n(Money is in an invented currency.)\n\n**At 15 km from town:**\nVegetables: 10 × 200 − 10 × 10 × 15 = 2,000 − 1,500 = **500**.\nWheat: 3 × 120 − 3 × 2 × 15 = 360 − 90 = **270**.\nVegetables win.\n\n**At 30 km:**\nVegetables: 2,000 − 3,000 = **−1,000** (a loss)\nWheat: 360 − 180 = **180**.\nWheat wins.\n\nVegetables stop paying at 20 km; wheat pays until 60 km. So vegetables take the inner ring and wheat the next.\n\n**Common mistake:** comparing price only. Vegetables sell for more per tonne, but their heavy transport cost per hectare makes them lose further out.", label:"Example: which crop wins at each distance?"}
    ]},
    {h:"What the model still shows, and its limits", body:[
      "Von Thünen’s world had carts, not refrigerated trucks and container ships. Today, flowers from Kenya and berries from Peru can reach Europe by air in a day. So the rings are much less neat.",
      "But the logic still appears. Around many fast-growing cities, such as Accra, Hanoi or Lima, farmers grow vegetables, raise chickens and keep dairy cows on the city edge. Buyers are close, and the food spoils fast. Geographers call this **peri-urban agriculture**.",
      "Almería, from the start of this lesson, shows how the rings have stretched. Refrigerated trucks carry its vegetables thousands of kilometers. Its warm, sunny winters give it an advantage that outweighs the cost of distance.",
      "The model has clear limits:",
      {list:[
        "Real land is not flat or even. Rivers, hills and soils change the pattern.",
        "Governments change land use with subsidies, zoning and trade rules.",
        "Many farms serve several markets, including distant export markets.",
        "Culture shapes what people grow and eat, not only transport cost."
      ]},
      "Like many models in the social sciences, its value is to show one force clearly, holding others the same. Then geographers can see how real places differ from it."
    ]},
    {h:"Who decides how land is used?", body:[
      "Land use also depends on who holds rights to land: **land tenure**. In many countries, small farmers use land under customary rights, without written titles. That can make it easier for others to claim the land.",
      "Food prices rose sharply in 2007–2008. After that, investors and governments bought or rented very large areas of farmland in other countries. Most were in Africa, Southeast Asia, Latin America and Eastern Europe. The Land Matrix project records these **[[large-scale-land-acquisition|large-scale land acquisitions]]**.",
      "People disagree about them:",
      {list:[
        "**Supporters**, including many host governments and investors, say the deals bring money, roads, jobs and new tools to farms that need them.",
        "**Critics** (many farmers’ groups and researchers) argue that local people lost land, water and grazing they depended on, often without fair consultation or payment. They call them “land grabs”."
      ]},
      "In late 2008, news reports revealed a plan for a South Korean company, Daewoo Logistics, to rent about 1.3 million hectares in Madagascar. It led to protests, and Madagascar’s new government cancelled it in 2009. In 2012, governments agreed a set of FAO guidelines on land rights. They ask states and investors to respect the rights people already have, including rights based on custom.",
      {key:"A farming map shows climate and soil, but also transport, markets, policies and who holds land rights."}
    ]},
    {h:"Where you’ll see this", body:[
      "Land use is visible in your food and on your screen.",
      {table:[["Where", "What to notice"], ["**Food labels**", "Fresh fruit and vegetables in many shops show the country they came from. Compare where the same food comes from in summer and in winter."], ["**Markets near cities**", "Farmers’ markets and farm shops on the edge of cities are often peri-urban agriculture in action."], ["**Satellite maps**", "Free map apps with a satellite view show field patterns, greenhouses and round irrigated fields. Look at the land around a city and see whether it changes with distance."], ["**Land deals**", "The Land Matrix website lists large land deals by country."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Most farmland grows crops for people to eat.","About two-thirds of agricultural land is meadow and pasture for animals (FAO)."],["Subsistence farming is always unproductive.","Systems like wet-rice farming are very intensive and can feed many people per hectare."],["The von Thünen model is out of date and useless.","Its rings are less neat today, but the logic of transport cost still shapes land near cities."],["Large land deals are simply good or simply bad.","Supporters point to investment; critics point to lost land rights. Outcomes depend on each case."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["subsistence-agriculture","commercial-agriculture","shifting-cultivation","pastoralism","von-thunen-model","large-scale-land-acquisition"]}
    ]}
   ],
   try:[
    {id:"e2u8-l5-x1", after:2, type:"sort", q:"Is each farm mainly intensive or extensive?", buckets:["Intensive","Extensive"], items:[
      {t:"A heated greenhouse growing tomatoes all year", b:0, why:"Much money and energy go into a small area."},
      {t:"A cattle station of 5,000 hectares in dry inland Australia", b:1, why:"Huge area, few inputs per hectare."},
      {t:"Wet-rice paddies harvested three times a year", b:0, why:"Lots of labor and water on small plots."},
      {t:"Sheep grazing across open highland pasture", b:1, why:"Animals spread over a large area with few inputs."},
      {t:"A small vegetable plot on a city edge, watered and weeded daily", b:0, why:"Much work on a small area near the market."}
    ]},
    {id:"e2u8-l5-x2", after:2, type:"match", q:"Match each farming system to its description.", pairs:[
      ["Shifting cultivation","Clear a plot, farm it a few years, then let forest regrow","Common in rainforest areas."],
      ["Pastoralism","Herders move animals with the seasons to find grass and water","Fits drylands where crops often fail."],
      ["Plantation","A large estate growing one crop for export","Examples: tea, oil palm."],
      ["Mixed crop and livestock","Crops feed animals, and manure feeds the soil","Common in many temperate regions."]
    ]},
    {id:"e2u8-l5-x3", after:3, type:"number", q:"Use the example’s vegetable figures (yield 10 t, price 300, cost 100, transport 10 per t per km). What is the land rent per hectare at 8 km from town?", answer:1200, tol:0, unit:"per hectare", why:"10 × (300 − 100) − 10 × 10 × 8 = 2,000 − 800 = **1,200**.", wrongs:[
      {v:2000, tol:0, why:"That leaves out the transport cost. Subtract 10 × 10 × 8 = 800."},
      {v:2200, tol:0, why:"That uses price only (10 × 300) minus transport. Subtract the production cost first."},
      {v:1920, tol:0, why:"That subtracts transport for one tonne (10 × 8 = 80). Multiply by the yield of 10 tonnes too."}
    ], hint2:"First yield × (price − cost). Then subtract yield × transport rate × distance."},
    {id:"e2u8-l5-x4", after:3, type:"mcq", q:"In von Thünen’s model, why is forest in the second ring, closer to town than grain?", options:[
      {t:"Wood was heavy and needed every day, so it was costly to carry far", ok:true, why:"Right. High transport cost per unit pushed firewood and timber close to town."},
      {t:"Trees grow better near towns because the soil there is richer and darker", why:"The model assumes the same soil everywhere; transport cost is the reason."},
      {t:"The law required forests near towns", why:"The model has no laws; it is built on transport cost alone."},
      {t:"Grain spoils faster than wood", why:"Grain keeps well, which is why it can go further out."}
    ]},
    {id:"e2u8-l5-x5", after:5, type:"sort", q:"Which argument about large land deals does each statement belong to?", buckets:["Supporters’ case","Critics’ case"], items:[
      {t:"The deal will build a road and an irrigation canal", b:0, why:"Supporters point to new investment in infrastructure."},
      {t:"Herders lost grazing land they had used for generations without a title", b:1, why:"Critics stress customary rights that were ignored."},
      {t:"New machinery and seeds will raise yields", b:0, why:"Supporters point to new technology."},
      {t:"Villagers were not consulted before the lease was signed", b:1, why:"Critics stress the lack of fair consultation."},
      {t:"The farm will employ hundreds of local workers", b:0, why:"Supporters point to jobs."}
    ]},
    {id:"e2u8-l5-x6", after:4, type:"explain", q:"Explain why vegetable farms are often found close to cities, even today. Use the von Thünen logic.", size:"2–4 sentences", model:"Vegetables give a lot of money per hectare, but they spoil quickly and cost a lot to carry for each hectare grown. Close to the city, transport takes only a small part of the profit, so vegetables can pay the highest land rent. Further out, transport costs grow until crops like grain, which keep well and are cheap to carry, earn more. That is why peri-urban farms around cities like Accra or Hanoi grow vegetables and keep dairy animals.", points:["Mentions spoilage or high transport cost","Uses the idea of land rent or profit per hectare","Explains why cheaper-to-carry crops win further out","Gives an example or mentions peri-urban farming"]}
   ],
   apply:{
    intro:"Look at farming patterns with the ideas from this lesson. Observation and reading only.",
    tasks:[
     {t:"Look for rings around a city", how:[
       "Choose any large city and open it on an online map in satellite view.",
       "Move outward from the center in one direction. Note where you see greenhouses, small fields, large fields, forest and open grazing land.",
       "Compare what you see with von Thünen’s rings. Note one way it fits and one way it does not."
     ], write:"City… What I saw moving outward… One fit with the model… One difference and a possible reason…"},
     {t:"Trace your food’s farming system", how:[
       "Choose three foods from a recent meal.",
       "For each, find where it was probably grown (label or search) and which farming system likely produced it.",
       "Note how far each food probably traveled."
     ], write:"Food… Likely origin… Farming system… Distance…"}
    ],
    proof:"Notes that compare the land around a real city with von Thünen’s rings. A small table of three foods, where they likely came from, and how they were farmed."
   },
   sources:[{t:"FAO (2024), Land statistics 2001–2023: Global, regional and country trends (FAOSTAT analytical brief)", url:"https://www.fao.org/statistics/highlights-archive/highlights-detail/land-statistics-2001-2023.-global--regional-and-country-trends/en"},{t:"Huston, R. & Dastrup, R.A. (eds.) (2019), People, Places, and Cultures, ch. 5.2 “Types of Agriculture”, Oklahoma State University Libraries (open textbook)", url:"https://open.library.okstate.edu/culturalgeography/chapter/5-2-2/"},{t:"Thünen Institute: Johann Heinrich von Thünen (1783–1850)", url:"https://www.thuenen.de/en/newsroom/news/detail/johann-heinrich-von-thuenen-1783-1850"},{t:"Cotula, L. (2012), The international political economy of the global land rush, Journal of Peasant Studies 39(3–4)", url:"https://doi.org/10.1080/03066150.2012.674940"},{t:"Chung, Y.B. & Gagné, M. (2021), Understanding Land Deals in Limbo in Africa: A Focus on Actors, Processes, and Relationships, African Studies Review 64(3)", url:"https://doi.org/10.1017/asr.2021.73"}],
   read:[
    {book:"hgeog", where:"Chapter 10 “Agriculture and Food”, section “Agricultural Practices”", note:"Read it after this lesson: it covers farming systems and the von Thünen model with more examples."}
   ]
  },
  {id:"e2u8-l6", title:"The Green Revolution: gains and costs", minutes:60,
   hook:{q:"In developing countries, cereal production roughly tripled between the 1960s and 2000. By about how much did the area of land planted with cereals grow?", options:["It also tripled","It doubled","About 30%","It shrank"], answer:2, reveal:"**About 30%,** according to a 2012 review by the agricultural economist Prabhu Pingali. Most of the extra food came from higher yields on land already farmed, not from new land. This change is called the Green Revolution. This lesson weighs its large gains and its real costs."},
   goals:[
     "Describe what the Green Revolution was: new seeds and the package of inputs that came with them",
     "Calculate how yield, area and production are linked",
     "Explain the main gains and the main environmental and social costs, with examples from several regions",
     "Describe today’s debate about how to raise food production, giving each side’s case"
   ],
   learn:[
    {h:"A message in a wheat field", body:[
      {lead:"In 1970, the plant scientist Norman Borlaug was still at work in the wheat test fields of Mexico when the news came."},
      "He had won the Nobel Peace Prize. He had worked in Mexico’s wheat program almost from its beginning in the 1940s.",
      "The prize was for peace, not for science. The Nobel committee saw a link between hunger and conflict, and it honored a man who had spent most of his career breeding wheat.",
      "Borlaug had worked in Mexico since the 1940s, crossing thousands of wheat plants to find ones that resisted disease and gave more grain.",
      "His seeds, and others like them, changed how much food the world could grow. They also changed the land and water. This lesson weighs both."
    ]},
    {h:"New seeds and a package", body:[
      {lead:"In the early 1960s, many experts feared large famines in South Asia. Within twenty years, India grew enough wheat and rice to stop depending on food aid. What happened?"},
      "The **[[green-revolution|Green Revolution]]** was a big rise in crop yields in many developing countries, mainly from the 1960s to the 1980s. The **yield** is the amount harvested from one hectare.",
      "At its center were **[[high-yielding-variety|high-yielding varieties]]** (HYVs) of wheat and rice. Scientists bred them to have short, strong stems. Older tall varieties fell over when given a lot of fertilizer, because their heavy heads bent the stems. The new short plants could take more fertilizer and turn it into grain.",
      {list:[
        "**Wheat:** the US plant scientist Norman Borlaug and his team in Mexico bred dwarf wheat in the 1950s and 1960s. These seeds spread to India and Pakistan from the mid-1960s. Borlaug received the Nobel Peace Prize in 1970.",
        "**Rice:** the International Rice Research Institute (IRRI) in the Philippines released the variety IR8 in 1966. It became known as “miracle rice”.",
        "**China** developed its own high-yielding and hybrid rice, led in the 1970s by the scientist Yuan Longping."
      ]},
      {h:"How Borlaug’s wheat reached South Asia"},
      {table:[["Year", "What happened"], ["1963", "Trials of Mexican dwarf wheat begin in India and Pakistan"], ["1965", "The first large shipments of Mexican dwarf wheat seed reach India and Pakistan: 250 and 350 tonnes"], ["1966", "India imports about 18,000 tonnes of the seed"], ["1968", "On March 8, William Gaud of the US Agency for International Development describes “a Green Revolution”, and the name spreads"], ["1970", "Borlaug receives the Nobel Peace Prize"]]},
      "The seeds worked best as part of a **package**. It included chemical fertilizer, steady water from irrigation and pesticides. It also included government support, such as loans, fixed prices, roads and advice for farmers. Where any part was missing, yields rose much less."
    ]},
    {h:"The gains, in numbers", body:[
      "Production depends on two things: how much land is planted and how much each hectare yields.",
      {ex:"**Production = area × yield.**\n\nPingali’s review describes cereal production in developing countries roughly **tripling** while the area planted grew by only about **30%**.\n\nWrite both as “times the starting value”: production × 3, area × 1.3.\n\n**Yield = production ÷ area**, so yield grew by 3 ÷ 1.3 ≈ **2.3 times**.\n\nSo most of the extra food came from more grain per hectare, not from clearing new land.\n\n**Common mistake:** subtracting instead of dividing (3 − 1.3 = 1.7). Area and yield multiply to give production, so you must divide to separate them.", label:"Example: how much did yields rise?"},
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">Change from the 1960s to about 2000</text><text class="s" x="170" y="38" text-anchor="middle">(starting value = 1)</text><line class="d-ink" x1="40" y1="250" x2="320" y2="250" stroke-width="2"/><rect class="d-soft" x="60" y="172" width="60" height="78" stroke-width="2"/><text class="s" x="90" y="164" text-anchor="middle">area × 1.3</text><rect class="d-gold" x="140" y="112" width="60" height="138" stroke-width="2"/><text class="s" x="170" y="104" text-anchor="middle">yield × 2.3</text><rect class="d-sage" x="220" y="70" width="60" height="180" stroke-width="2"/><text class="s" x="250" y="62" text-anchor="middle">production × 3</text><text class="s" x="90" y="270" text-anchor="middle">Area</text><text class="s" x="170" y="270" text-anchor="middle">Yield</text><text class="s" x="250" y="270" text-anchor="middle">Production</text><text class="s" x="170" y="292" text-anchor="middle">1.3 × 2.3 ≈ 3</text></svg>', alt:"Three bars showing change since the 1960s, with the starting value set to 1. Area grew to about 1.3 times. Yield grew to about 2.3 times. Production grew to about 3 times, because 1.3 times 2.3 is about 3.", cap:"Most of the extra cereal came from higher yields, not from new land (figures rounded from Pingali, 2012)."},
      "The gains were large:",
      {list:[
        "Food supplies grew faster than population in much of Asia and Latin America, and food prices fell over the long run.",
        "Researchers link the higher yields to less hunger and less poverty in many farming regions.",
        "Because yields rose, less forest and grassland had to be turned into farms than otherwise. Researchers call this effect **land sparing**."
      ]}
    ]},
    {h:"The environmental costs", body:[
      "The same package brought real costs, many of them caused by how the inputs were used and the policies that encouraged them.",
      {list:[
        "**Groundwater.** Irrigated rice and wheat in northwest India, especially Punjab and Haryana, use very large amounts of water. In 2009, a NASA-led study using satellite data reported that groundwater in northwest India was falling fast. State policies of free or cheap electricity for farm pumps made pumping almost costless to farmers. In 2009, Punjab passed a law that delays rice planting until closer to the monsoon, to cut pumping.",
        "**Fertilizer and pesticides.** Extra nitrogen washes into rivers and groundwater. Pesticides can harm farm workers, wildlife and drinking water when they are overused or handled without protection.",
        "**Soil and salt.** Irrigation without good drainage can raise salt to the surface (**salinization**), which Lesson 7 explains.",
        "**Crop diversity.** Many local varieties were replaced by a few high-yielding ones. Large fields of one crop, a **monoculture**, are more open to a single pest or disease."
      ]},
      "Researchers who praise the Green Revolution’s gains usually agree that these costs are real. The disagreement is about how large they are compared with the gains, and what to do next."
    ]},
    {h:"Who gained, and who was left out", body:[
      "The social effects have been debated since the 1970s.",
      {list:[
        "**Early critics** argued that richer farmers gained first, because they could buy fertilizer and pumps. In some places, gaps between rich and poor grew, and more people lost their land.",
        "**Later studies** found that, over time, many small farmers also adopted the seeds, and that cheaper food helped poor buyers in towns and villages. They also found that farm laborers gained work in some places but lost it where machines spread.",
        "**Regional gaps** were large. Irrigated plains gained most. Dry, rain-fed areas gained much less."
      ]},
      "**Sub-Saharan Africa** saw much smaller gains in the first Green Revolution. Researchers give several reasons. Most African farming is rain-fed, with little irrigation. Many staple crops, such as sorghum, millet, cassava and yams, received less research than wheat and rice. Roads, credit and markets were often weaker. And growing conditions vary a lot over short distances, so one variety rarely fits a whole country."
    ]},
    {h:"What next? A debate", body:[
      "Today the question is how to feed a growing population while using less water, land and chemicals. Two broad positions stand out, with many views in between.",
      {table:[["Position","Main argument","Examples they point to"],["Raise yields with new technology","Better seeds, precise fertilizer use and new tools can produce more on less land and spare forests","Drought-tolerant maize in Africa; new rice varieties that survive floods"],["[[agroecology|Agroecology]]","Farming that works with natural processes, such as crop diversity, legumes and local knowledge, cuts costs and harm","Mixed cropping; farmer-led seed systems"]]},
      "The Alliance for a Green Revolution in Africa (AGRA), founded in 2006, became a focus of this debate. Supporters pointed to new seed companies and higher yields in some places. Critics, including some farmers’ groups, said its own evidence showed limited gains for small farmers and too much reliance on fertilizer. In 2023 the organization changed its name to AGRA, without the full words.",
      "Ecologists debate a related choice: **land sparing** or **land sharing**. Land sparing means farming some land very intensively, so that other land can stay wild. Land sharing means farming more gently over a larger area, with room for wildlife on the farms themselves. A 2005 study by the ecologist Rhys Green and colleagues helped start this debate. In a 2018 review of the studies so far, the ecologist Ben Phalan found that most species would have larger populations if food were grown on as small an area as possible, though some species do better on wildlife-friendly farms. Critics argue that the model leaves out politics, rural livelihoods and who governs the land; Phalan answers that the model was built to answer a narrower question. So the best choice still depends on the place, the species and the people involved.",
      "Many researchers think both sides have part of the answer. The right mix depends on the place. Two related ideas are [[food-security]], which means having enough safe, healthy food at all times, and [[food-sovereignty]], which means communities deciding how their own food is produced.",
      {key:"The Green Revolution fed hundreds of millions of people, and it also emptied aquifers and narrowed crop diversity. Both facts are part of the record."}
    ]},
    {h:"Where you’ll see this", body:[
      "The Green Revolution is part of everyday meals, and its data is open to anyone.",
      {table:[["Where", "What to notice"], ["**Your bread, noodles and rice**", "Much of the wheat and rice eaten today comes from modern varieties descended from this breeding work."], ["**Food data**", "FAOSTAT, the FAO’s statistics website, is free. It shows crop yields by country and year, so you can see the Green Revolution in the numbers."], ["**Food prices**", "International organizations track world food prices, and news reports often quote their figures."], ["**Groundwater from space**", "Some satellites measure tiny changes in Earth’s gravity, which can show where groundwater is falling."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The Green Revolution was just new seeds.","The seeds worked as part of a package with fertilizer, irrigation, pesticides and state support."],["Most of the extra food came from farming new land.","Area grew about 30%; most of the gain came from higher yields."],["It helped every region equally.","Irrigated Asian plains gained most; much of Africa gained little at first."],["Its costs mean it was a failure.","Most researchers accept both the large gains and the real costs; they debate the balance and the next steps."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["green-revolution","high-yielding-variety","agroecology","food-security","food-sovereignty"]}
    ]}
   ],
   try:[
    {id:"e2u8-l6-x1", after:1, type:"mcq", q:"Why did short-stemmed wheat and rice matter so much?", options:[
      {t:"They could take more fertilizer without falling over", ok:true, why:"Right. Tall plants bent under heavy heads of grain; short, strong stems held them up."},
      {t:"They needed no water at all, so farmers could plant them in deserts and dry hills", why:"HYVs usually needed reliable water; irrigation was part of the package."},
      {t:"They were cheaper to harvest by hand", why:"The key change was how they used fertilizer, not harvesting cost."},
      {t:"They could grow in winter only", why:"Season was not the reason. Strong stems were."}
    ]},
    {id:"e2u8-l6-x2", after:2, type:"number", q:"An invented district grew 1.5 times as much land under rice, and its rice production rose to 3.6 times the starting amount. By how many times did the yield per hectare rise?", answer:2.4, tol:0.01, unit:"times", why:"Yield = production ÷ area = 3.6 ÷ 1.5 = **2.4 times**.", wrongs:[
      {v:2.1, tol:0.01, why:"That subtracts (3.6 − 1.5). Production is area × yield, so divide."},
      {v:5.4, tol:0.01, why:"That multiplies (3.6 × 1.5). Divide production by area to find yield."},
      {v:0.42, tol:0.01, why:"That divides area by production, the wrong way around."}
    ], hint2:"Production = area × yield, so yield = production ÷ area."},
    {id:"e2u8-l6-x3", after:3, type:"sort", q:"Is each statement a gain or a cost of the Green Revolution, as the lesson describes it?", buckets:["Gain","Cost"], items:[
      {t:"Less forest had to be cleared because yields rose", b:0, why:"This is land sparing."},
      {t:"Groundwater levels fell fast in northwest India", b:1, why:"Heavy pumping for irrigated rice and wheat drained aquifers."},
      {t:"Food prices fell over the long run", b:0, why:"Cheaper food helped poor buyers."},
      {t:"Many local crop varieties were replaced by a few", b:1, why:"Crop diversity fell, making fields more open to one pest."},
      {t:"Extra nitrogen washed into rivers", b:1, why:"Fertilizer runoff pollutes water."},
      {t:"India stopped depending on food aid", b:0, why:"Higher wheat and rice harvests made this possible."}
    ]},
    {id:"e2u8-l6-x4", after:3, type:"mcq", q:"Which policy, named in the lesson, made it almost costless for farmers in Punjab to pump groundwater?", options:[
      {t:"A law that delays rice planting", why:"That 2009 law aimed to reduce pumping, not encourage it."},
      {t:"Free or cheap electricity for farm pumps", ok:true, why:"Correct. When power is free, farmers have little reason to save water."},
      {t:"A ban on fertilizer imports", why:"Fertilizer use grew; there was no such ban in the lesson."},
      {t:"A water treaty with a neighboring country that gave the state extra water every year", why:"The issue was groundwater pumping inside the state."}
    ]},
    {id:"e2u8-l6-x5", after:4, type:"match", q:"Match each reason to why the first Green Revolution did less in much of sub-Saharan Africa.", pairs:[
      ["Rain-fed farming","Little irrigation, so the water part of the package was missing","HYVs needed reliable water."],
      ["Different staple crops","Sorghum, millet, cassava and yams got less research","The early work focused on wheat and rice."],
      ["Weaker roads and credit","Farmers struggled to buy inputs and reach markets","The package needed support systems."],
      ["Varied growing conditions","One variety rarely fit a whole country","Soils and rain change over short distances."]
    ]},
    {id:"e2u8-l6-x6", after:5, type:"explain", q:"A friend says: “The Green Revolution was a disaster.” Another says: “It was a pure success.” Explain what a balanced account would say.", size:"3–5 sentences", model:"A balanced account accepts both the gains and the costs. Cereal production in developing countries roughly tripled while cropland grew only about 30%, which fed many more people and spared forest. But the package also drained groundwater in places like northwest India, polluted water with fertilizer, and narrowed crop diversity. Gains were uneven: irrigated Asian plains gained most, much of Africa little. The debate today is about the right mix of new technology and agroecology for each place.", points:["Names at least one gain with evidence","Names at least one environmental or social cost","Mentions that effects differed by region or group","Avoids calling it simply good or bad"]}
   ],
   apply:{
    intro:"Look at yields and water with real data. Reading and noting only.",
    tasks:[
     {t:"Compare cereal yields", how:[
       "Open FAOSTAT (search “FAOSTAT crops and livestock products”) or another official data site.",
       "Choose one cereal (rice, wheat or maize) and two countries in different regions.",
       "Note the yield in tonnes per hectare for an early year (such as 1961) and the latest year. Calculate how many times each yield grew."
     ], write:"Crop… Country 1: early yield… latest yield… times… Country 2: early yield… latest yield… times… Possible reasons for the difference…"},
     {t:"Read about one region’s groundwater", how:[
       "Search for a recent official report on groundwater in one farming region. Examples are northwest India, the North China Plain and the High Plains of the United States.",
       "Note what is happening to groundwater, what causes it, and which policies are named."
     ], write:"Region… Trend… Causes… Policies named… Who is responsible for acting…"}
    ],
    proof:"Yields of one crop in two countries, with the growth worked out. Notes on groundwater in one farming region and the policies that affect it."
   },
   sources:[{t:"Pingali, P.L. (2012), Green Revolution: Impacts, limits, and the path ahead, PNAS 109(31)", url:"https://doi.org/10.1073/pnas.0912953109"},{t:"Borlaug, N.E. (1970), The Green Revolution, Peace, and Humanity (Nobel Lecture)", url:"https://www.nobelprize.org/prizes/peace/1970/borlaug/lecture/"},{t:"Borlaug, N.E. & Dowswell, C. (2004), The Green Revolution: An Unfinished Agenda, FAO CFS:2004/INF/11", url:"https://www.fao.org/3/j3205e/j3205e00.htm"},{t:"Rodell, M., Velicogna, I. & Famiglietti, J.S. (2009), Satellite-based estimates of groundwater depletion in India, Nature 460", url:"https://doi.org/10.1038/nature08238"},{t:"Singh, K. (2009), Act to Save Groundwater in Punjab: Its Impact on Water Table, Electricity Subsidy and Environment, Agricultural Economics Research Review 22", url:"https://ageconsearch.umn.edu/record/57482/files/6-Karam-Singh.pdf"},{t:"Phalan, B.T. (2018), What Have We Learned from the Land Sparing-sharing Model?, Sustainability 10(6)", url:"https://doi.org/10.3390/su10061760"},{t:"IRRI Rice Today: Changing the world with seeds: the breeding history of IR8", url:"https://ricetoday.irri.org/changing-the-world-with-seeds-the-breeding-history-of-ir8/"}],
   read:[
    {book:"hgeog", where:"Chapter 10 “Agriculture and Food”, section “Global Changes in Food Production and Consumption”", note:"Read it for the textbook’s account of the Green Revolution and later changes in food systems."}
   ]
  },
  {id:"e2u8-l7", title:"Land degradation and desertification", minutes:60,
   hook:{q:"What does “desertification” mean in the UN’s official definition?", options:["Deserts such as the Sahara moving outward over farmland like a slow wave of sand","Land in dry areas losing its ability to grow plants, from climate and human causes","Any place, wet or dry, where almost no rain falls for a whole year or longer","Farmland near the edges of deserts being turned into new towns and cities"], answer:1, reveal:"**Land in dry areas losing its ability to grow plants.** The UN Convention to Combat Desertification defines it as land degradation in dry areas caused by climate variations and human activities. It can happen hundreds of kilometers from any desert. The image of advancing sand dunes is mostly a myth. This lesson explains how land wears out, and how people have restored it."},
   goals:[
     "Explain land degradation and its main forms: erosion, nutrient loss, salinization and loss of plant cover",
     "Define desertification correctly and explain how climate and land use work together to cause it",
     "Calculate how fast erosion removes topsoil compared with how fast soil forms",
     "Describe real cases of damage and of restoration, and name the decisions behind them"
   ],
   learn:[
    {h:"Black Sunday", body:[
      {lead:"On Sunday, April 14, 1935, a huge wall of dust rolled across the southern Great Plains of the United States."},
      "People across the region had to take cover as the “black blizzard” blew through.",
      "The day became known as **Black Sunday**. In his report, a journalist, Robert E. Geiger, called the region “the Dust Bowl”. The name stuck.",
      "No new kind of disaster had hit the plains. The soil had been plowed, left bare and then hit by drought. This lesson explains how land wears out, and how it can recover."
    ]},
    {h:"When land wears out", body:[
      {lead:"A field that fed a family for generations can, within a few years, grow only a thin crop. Nothing dramatic happened. The soil slowly lost what made it fertile."},
      "**[[land-degradation|Land degradation]]** is a decline in the land’s ability to grow plants, store water and support living things. It has several forms:",
      {list:[
        "**[[soil-erosion|Soil erosion]]**: wind or water carries away the top layer of soil, the most fertile part.",
        "**Nutrient loss**: crops take nutrients out of the soil and nothing puts them back.",
        "**[[salinization|Salinization]]**: salt builds up in the soil until crops can’t grow.",
        "**Compaction**: heavy machines or animals press the soil so that water and roots can’t get in.",
        "**Loss of plant cover**: grass, shrubs and trees are removed, leaving soil bare."
      ]},
      "Soil forms very slowly, from rock that breaks down and from dead plants that rot. So topsoil that washes away in a few years can take centuries to rebuild. In human time, eroded soil is close to a non-renewable resource (Lesson 1).",
      "The UN body that fights desertification (the UNCCD) published a report in 2022, the *Global Land Outlook*. It estimated that up to 40% of the world’s land is damaged. Other studies give other numbers, but all of them show a large problem."
    ]},
    {h:"What desertification is, and is not", body:[
      "The UN Convention to Combat Desertification (UNCCD) was adopted in 1994. It defines **[[desertification]]** in one long sentence. In short, it is land damage in dry areas, caused by changes in climate and by what people do.",
      {ex:"The UNCCD’s exact words: desertification is “land degradation in arid, semi-arid and dry sub-humid areas resulting from various factors, including climatic variations and human activities.”", label:"The official definition"},
      "Three parts of that definition matter:",
      {list:[
        "**Where:** in **drylands**, places where rain is low compared with how much water evaporates. These include large parts of Africa, the Middle East, Central and South Asia, Australia and the Americas.",
        "**What:** land **degradation**, not sand dunes marching forward. A degraded field can be far from any desert.",
        "**Why:** climate, such as drought, and human activities. These include keeping too many animals (**overgrazing**), farming the soil too hard, cutting trees for fuel and poor irrigation."
      ]},
      "Climate and land use often feed each other in a loop:",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u8l7a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="d-gold" x="90" y="14" width="160" height="50" rx="8" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Drought, or too</text><text x="170" y="54" text-anchor="middle">many animals</text><rect class="d-rose" x="190" y="120" width="140" height="50" rx="8" stroke-width="2"/><text x="260" y="142" text-anchor="middle">Plants die,</text><text x="260" y="160" text-anchor="middle">soil is bare</text><rect class="d-soft" x="100" y="226" width="140" height="50" rx="8" stroke-width="2"/><text x="170" y="248" text-anchor="middle">Wind and rain</text><text x="170" y="266" text-anchor="middle">strip topsoil</text><rect class="d-lup" x="10" y="120" width="140" height="50" rx="8" stroke-width="2"/><text x="80" y="142" text-anchor="middle">Soil holds</text><text x="80" y="160" text-anchor="middle">less water</text><path class="d-ink" d="M240,64 L262,116" stroke-width="2" marker-end="url(#e2u8l7a)"/><path class="d-ink" d="M260,170 L218,222" stroke-width="2" marker-end="url(#e2u8l7a)"/><path class="d-ink" d="M122,226 L84,174" stroke-width="2" marker-end="url(#e2u8l7a)"/><path class="d-ink" d="M80,120 L104,68" stroke-width="2" marker-end="url(#e2u8l7a)"/><text class="s" x="170" y="306" text-anchor="middle">Each step makes the next one worse,</text><text class="s" x="170" y="324" text-anchor="middle">unless people break the loop.</text></svg>', alt:"A loop of four boxes. Drought, or too many animals, leads to plants dying and bare soil. Bare soil lets wind and rain strip the topsoil. Without topsoil, the soil holds less water. Soil that holds less water makes the land suffer more in the next drought.", cap:"The desertification loop: climate and land use make each other worse."},
      "The Sahel, the dry belt south of the Sahara, shows why both causes matter. Severe droughts from the late 1960s to the mid-1980s killed crops and animals, and many experts then blamed local herders and farmers. Later satellite studies found that large parts of the Sahel became greener again when the rains partly returned. This showed how much the climate had mattered. The same studies also found places where land use, good or bad, made a clear local difference.",
      "This is why blaming only the weather, or only the people who farm the land, misses the point. Decisions about land use, grazing rules, prices and land rights all shape how land copes with drought."
    ]},
    {h:"Measuring soil loss", body:[
      "Scientists measure erosion in **tonnes of soil per hectare per year**. To see what that means, compare it with the soil a field holds.",
      {ex:"A layer of topsoil 1 cm deep over one hectare (10,000 m²) has a volume of 10,000 × 0.01 = 100 m³. Soil of a typical density (about 1.3 tonnes per m³) weighs 100 × 1.3 = **130 tonnes**.\n\nAn invented hillside field loses **15 tonnes** of soil per hectare each year to erosion. New soil forms at about **1 tonne** per hectare per year.\n\n**Net loss:** 15 − 1 = **14 tonnes** per hectare per year.\n**Years to lose 1 cm:** 130 ÷ 14 ≈ **9.3 years**.\n\nSo in about 30 years, the field loses over 3 cm of its best soil. Rebuilding that would take centuries at the formation rate.\n\n**Common mistake:** ignoring new soil formation, or adding it to the loss. Formation slows the net loss, so subtract it.", label:"Example: how fast is the topsoil going?"},
      "Simple measures can cut erosion sharply. Farmers can build terraces on slopes. They can plow across a hill, not up and down it. They can leave crop remains on the field, plant rows of trees against the wind, and limit grazing on bare land."
    ]},
    {h:"Damage with names and dates", body:[
      "Some cases show clearly how decisions caused land damage.",
      {list:[
        "**The Dust Bowl, United States (1930s).** In the early 20th century, farmers plowed up millions of hectares of grassland on the southern Great Plains for wheat, encouraged by high prices and government land policies. When severe drought came in the 1930s, the bare soil blew away in huge dust storms, and many families left. In 1935 the US Congress created the Soil Conservation Service to teach and pay for soil protection.",
        "**Dryland salinity, Australia.** Farmers in southwestern Australia and the Murray–Darling Basin cleared deep-rooted native vegetation for crops and pasture. Water tables rose and brought salt to the surface, damaging farmland, roads and rivers. Australian governments now fund replanting and salinity programs.",
        "**The Aral Sea region (Central Asia).** As Lesson 3 showed, Soviet irrigation for cotton dried the sea. Poorly drained irrigation also salted the surrounding fields, and salty dust blew onto farms."
      ]},
      "Black Sunday, from the start of this lesson, came in the worst years of the Dust Bowl. Soon after, Congress passed the Soil Conservation Act, which set up the Soil Conservation Service to fight soil erosion.",
      "In each case, people made reasonable-sounding choices for short-term gain, without counting the long-term cost to the land. And in each case, governments later had to pay for repair."
    ]},
    {h:"Restoring land", body:[
      "Degraded land can recover. Some well-documented efforts:",
      {list:[
        "**Niger: farmer-managed natural regeneration.** From the 1980s, farmers in southern Niger began protecting tree stumps and young shoots in their fields instead of clearing them. Changes to forestry rules gave farmers more right to use the trees they grew. Researchers have documented large areas with many more trees than before, which shade crops and protect soil.",
        "**China: the Loess Plateau.** The plateau’s fine yellow soil eroded badly. From 1994, a large project with World Bank support built terraces, planted trees and grass, and limited grazing on steep slopes. Erosion fell and farm incomes rose.",
        "**The Great Green Wall (Africa).** Launched by the African Union in 2007, it aims to restore land across the Sahel. Progress has been slower than planned, and planners shifted from planting a single line of trees to supporting many local restoration methods."
      ]},
      {h:"Niger’s trees: a closer look"},
      {table:[["", "Farmer-managed natural regeneration in Niger"], ["Who", "Farmers in southern Niger, working with Tony Rinaudo, an Australian agronomist who came to Niger in 1981 with the Christian mission group SIM (Serving in Mission) and has worked for World Vision since 1999"], ["What they did", "Instead of clearing the living tree stumps in their fields, they protected the shoots that grew from them, and pruned them into trees"], ["Why it worked", "The roots were already there, so the trees grew back fast and cheaply. Changes to forestry rules let farmers use the trees they grew"], ["Results", "About 5 million hectares of land in Niger have been restored with this method, with over 200 million trees"], ["Recognition", "Rinaudo received the Right Livelihood Award in 2018"]]},
      "One SDG target (15.3) aims for “land degradation neutrality” by 2030. This means that any new damage to land should be balanced by repair somewhere else.",
      {key:"Desertification is not sand on the march. It is land wearing out in dry places, through drought and decisions together, and people can reverse it."}
    ]},
    {h:"Where you’ll see this", body:[
      "Land degradation can seem far away, but it reaches screens and skies.",
      {table:[["Where", "What to notice"], ["**Dust in the forecast**", "Dust from the Sahara can travel thousands of kilometers. Some air quality apps show dust forecasts."], ["**Satellite images**", "The EU’s free Copernicus Browser shows recent satellite images of the Earth."], ["**Measuring land**", "Free online tools help countries measure land degradation for SDG target 15.3."], ["**News headlines**", "When a story says “the desert is spreading”, check whether it means sand dunes or the UN’s meaning: land losing its ability to grow plants."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Desertification means deserts spreading outward.","It is land degradation in drylands, which can happen far from deserts."],["It is caused only by climate.","The UN definition names both climate variations and human activities."],["It is caused only by local farmers.","Prices, government policies, land rights and drought shape what farmers do."],["Degraded land is lost forever.","Cases in Niger and on China’s Loess Plateau show large recoveries."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["land-degradation","soil-erosion","salinization","desertification"]}
    ]}
   ],
   try:[
    {id:"e2u8-l7-x1", after:1, type:"match", q:"Match each form of land degradation to what happens.", pairs:[
      ["Soil erosion","Wind or water carries away topsoil","The most fertile layer is lost."],
      ["Salinization","Salt builds up until crops can’t grow","Often from irrigation without drainage."],
      ["Compaction","Soil is pressed so water and roots can’t get in","Heavy machines or many animals cause it."],
      ["Nutrient loss","Crops take out nutrients that are not replaced","Yields fall without manure or fertilizer."]
    ]},
    {id:"e2u8-l7-x2", after:2, type:"mcq", q:"A field 300 km from the nearest desert loses its plant cover after years of drought and heavy grazing. Is this desertification under the UN definition?", options:[
      {t:"Yes, if the area is a dryland, because it is land degradation from climate and human causes", ok:true, why:"Right. Distance from a desert does not matter; drylands and degradation do."},
      {t:"No, because desertification only happens at the edge of a desert that is spreading outward over farmland", why:"Desertification is not deserts spreading. It can happen far from any desert."},
      {t:"No, because humans were involved", why:"The definition includes human activities as a cause."},
      {t:"Only if sand dunes from a real desert have moved in and covered the whole field", why:"Dunes are not required; the loss of productivity is the point."}
    ]},
    {id:"e2u8-l7-x3", after:3, type:"number", q:"An invented field loses 8 tonnes of soil per hectare per year, and soil forms at 1 tonne per hectare per year. A 1 cm layer weighs about 130 tonnes per hectare. How many years until the field loses 1 cm of topsoil? Round to one decimal place.", answer:18.6, tol:0.1, unit:"years", why:"Net loss = 8 − 1 = 7 t/ha/yr. Years = 130 ÷ 7 ≈ **18.6 years**.", wrongs:[
      {v:16.3, tol:0.1, why:"That is 130 ÷ 8. You forgot to subtract the 1 tonne of new soil."},
      {v:14.4, tol:0.1, why:"That is 130 ÷ 9. New soil slows the loss, so subtract it instead of adding."},
      {v:130, tol:0, why:"That is the weight of the layer, not the number of years."}
    ], hint2:"Find the net loss first (loss minus formation). Then divide 130 by it."},
    {id:"e2u8-l7-x4", after:4, type:"sort", q:"Which of these measures protect soil, and which make erosion worse?", buckets:["Protects soil","Makes erosion worse"], items:[
      {t:"Building terraces on a steep slope", b:0, why:"Terraces slow water running downhill."},
      {t:"Plowing straight up and down a hill", b:1, why:"Furrows down the slope channel water and soil downhill."},
      {t:"Leaving crop remains on the field after harvest", b:0, why:"They cover and hold the soil."},
      {t:"Keeping more animals than the grass can feed", b:1, why:"Overgrazing removes plant cover."},
      {t:"Planting rows of trees as windbreaks", b:0, why:"Windbreaks slow wind erosion."},
      {t:"Clearing deep-rooted native plants on salt-prone land", b:1, why:"In Australia this raised water tables and brought salt up."}
    ]},
    {id:"e2u8-l7-x5", after:5, type:"order", q:"Put the events of the Dust Bowl story in order.", items:[
      {t:"High wheat prices and land policies encourage plowing of grassland", why:"The grass that held the soil was removed first."},
      {t:"Severe drought hits the southern Great Plains in the 1930s", why:"Drought dried the bare, plowed soil."},
      {t:"Dust storms carry away topsoil and many families leave", why:"Wind took the exposed soil."},
      {t:"Congress creates the Soil Conservation Service in 1935", why:"The government responded with soil protection programs."}
    ]},
    {id:"e2u8-l7-x6", after:5, type:"explain", q:"Explain why it is misleading to blame desertification only on the weather, or only on local farmers.", size:"3–4 sentences", model:"Desertification comes from climate and land use working together: drought weakens plants, and heavy grazing or plowing leaves soil bare, so the loop gets worse. Farmers’ choices are shaped by prices, government policies and land rights. The Dust Bowl, for example, followed high wheat prices and land policies that encouraged plowing, then a drought. Restoration in Niger worked partly because forestry rules changed to give farmers rights to their trees.", points:["Says climate and human activity both play a part","Explains that policies, prices or rights shape farmers’ decisions","Gives a real example","Avoids blaming a group’s character"]}
   ],
   apply:{
    intro:"Look for signs of land degradation and restoration. Observation and reading only.",
    tasks:[
     {t:"Spot erosion and protection in images", how:[
       "On an online map in satellite view, look at a hilly farming area anywhere in the world.",
       "Look for terraces, fields plowed along the contour, bare slopes, gullies or rows of trees used as windbreaks.",
       "Note what you see and whether it protects soil or suggests erosion."
     ], write:"Area… What I saw… Protects or harms soil… Why I think so…"},
     {t:"Read about one restoration project", how:[
       "Search for one project that repairs land. Examples are the farmers’ tree work in Niger, the Great Green Wall or the Loess Plateau project.",
       "Note who started it, what methods it used, and what evidence of results it reports.",
       "Note any criticism or limits mentioned."
     ], write:"Project… Who started it… Methods… Evidence of results… Limits or criticism…"}
    ],
    proof:"Notes on signs of soil loss or soil protection in one area. A short summary of one project that repairs land: its methods, results and limits."
   },
   sources:[{t:"UNCCD (1994), United Nations Convention to Combat Desertification, Article 1: Use of terms", url:"https://www.unccd.int/article-1-use-terms"},{t:"UNCCD (2022), Global Land Outlook 2 (press release, April 26, 2022)", url:"https://www.unccd.int/index%2Ephp/news-stories/press-releases/chronic-land-degradation-un-offers-stark-warnings-and-practical"},{t:"Herrmann, S.M., Anyamba, A. & Tucker, C.J. (2005), Recent trends in vegetation dynamics in the African Sahel and their relationship to climate, Global Environmental Change 15(4)", url:"https://impact.ornl.gov/en/publications/recent-trends-in-vegetation-dynamics-in-the-african-sahel-and-the/"},{t:"Goffner, D., Sinare, H. & Gordon, L.J. (2019), The Great Green Wall for the Sahara and the Sahel Initiative as an opportunity to enhance resilience in Sahelian landscapes and livelihoods, Regional Environmental Change 19", url:"https://doi.org/10.1007/s10113-019-01481-z"},{t:"FAO & ITPS (2015), Status of the World’s Soil Resources: Summary for Policy Makers", url:"https://www.fao.org/fileadmin/user_upload/GSP/docs/PA_III/supporting_docs/SWSR_Summary_secured.pdf"},{t:"US National Weather Service, Norman OK: The Black Sunday dust storm of April 14, 1935", url:"https://www.weather.gov/oun/events-19350414"},{t:"World Bank (2007), Restoring China’s Loess Plateau", url:"https://www.worldbank.org/en/news/feature/2007/03/15/restoring-chinas-loess-plateau"},{t:"Right Livelihood: Tony Rinaudo (2018 laureate)", url:"https://rightlivelihood.org/the-change-makers/find-a-laureate/tony-rinaudo/"}],
   read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Preservation of Natural Resources”", note:"Read it for the textbook’s discussion of protecting soil and land."}
   ]
  },
  {id:"e2u8-l8", title:"Forests and deforestation", minutes:60,
   hook:{q:"Compared with the 1990s, is the world losing forest area faster or slower today, after counting new forest that grows back?", options:["Much faster","About the same","Slower: net loss fell by more than half","The world is now gaining forest overall"], answer:2, reveal:"**Slower.** FAO’s *Global Forest Resources Assessment 2025* reports a net loss of 10.7 million hectares a year in the 1990s and 4.12 million hectares a year in 2015–2025. But about 10.9 million hectares are still cleared each year, mostly in the tropics. This lesson explains the difference between deforestation and net change, where it happens and who drives it."},
   goals:[
     "Explain why forests matter for climate, water, biodiversity and people’s livelihoods",
     "Tell deforestation from net forest change and calculate one from the other with FAO figures",
     "Describe the main drivers of deforestation in different regions",
     "Explain which policies and actors have slowed or sped up deforestation, with named cases"
   ],
   learn:[
    {h:"A rubber tapper in Acre", body:[
      {lead:"On the evening of December 22, 1988, Chico Mendes was shot dead at his home in Xapuri, in the Brazilian state of Acre."},
      "Mendes was a rubber tapper. He earned his living by collecting latex from wild rubber trees, without cutting the forest down. He led the local rubber tappers’ union.",
      "With other tappers and their families, he had blocked the way into the forest to stop ranchers from clearing it. They called these protests **empates**, or “standoffs”.",
      "In December 1990, a court convicted the rancher Darly Alves da Silva and his son Darci of the murder and sentenced each of them to 19 years in prison. The same year, the Brazilian government created the Chico Mendes Extractive Reserve, where local people may use the forest but not clear it.",
      "His death made news around the world. It also raised the questions of this lesson: who clears forests, who tries to keep them, and who decides?"
    ]},
    {h:"What forests do", body:[
      {lead:"A forest is a factory, a water tower and a home at the same time. What is lost when it is cut down?"},
      "FAO’s *Global Forest Resources Assessment 2025* (FRA 2025) counts **4.14 billion hectares** of forest, about **32%** of the world’s land. Nearly half is in the tropics.",
      "Forests provide many services:",
      {list:[
        "**Climate.** Trees take carbon dioxide from the air and store carbon in wood and soil. When forests are cleared and burned, that carbon goes back into the air. The Global Carbon Project estimates that, over 2016–2025, Brazil, Indonesia and the DRC together produced over half of the world’s carbon dioxide from land-use change.",
        "**Water.** Forests slow runoff, reduce floods and erosion, and keep water flowing in dry seasons. The Amazon also returns huge amounts of water vapor to the air, which falls as rain further inland.",
        "**Biodiversity.** Tropical forests hold a large share of land species (Lesson 10).",
        "**Livelihoods.** Hundreds of millions of people depend on forests for food, fuel, medicine, building materials or income. Many Indigenous peoples have lived in and managed forests for generations."
      ]}
    ]},
    {h:"Deforestation and net change", body:[
      "Two numbers are easy to confuse:",
      {list:[
        "**[[deforestation|Deforestation]]** is turning forest into another land use, such as farmland, pasture, mines or towns. It is a gross loss.",
        "**[[net-forest-change|Net forest change]]** is forest gained minus forest lost. Forest can be gained by **afforestation** (planting trees where there was no forest for a long time), **reforestation** (replanting after loss) and natural regrowth."
      ]},
      {ex:"FRA 2025 gives these yearly averages for **2015–2025**:\n\n- Deforestation: **10.9 million ha** a year.\n- Forest expansion: **6.78 million ha** a year.\n\n**Net change = expansion − deforestation:**\n6.78 − 10.9 = **−4.12 million ha** a year (a net loss)\n\nAs a share of all forest: 4.12 ÷ 4,140 × 100 ≈ **0.1%** a year.\n\n**Read it carefully:** a net loss of 4.12 million hectares does not mean only 4.12 million hectares were cut. Almost 11 million were cleared. New forest, often young or planted, replaced part of it. A young plantation in one country does not replace an old rainforest in another for wildlife or carbon.\n\n**Common mistake:** reporting the net figure as “deforestation”. It hides most of the clearing.", label:"Example: from deforestation to net change"},
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">Million hectares per year (FAO, FRA 2025)</text><text x="10" y="56">1990–2000</text><rect class="d-rose" x="10" y="64" width="282" height="24" rx="4" stroke-width="2"/><text class="s" x="18" y="81">deforestation 17.6</text><rect class="d-gold" x="10" y="94" width="171" height="24" rx="4" stroke-width="2"/><text class="s" x="18" y="111">net loss 10.7</text><text x="10" y="156">2015–2025</text><rect class="d-rose" x="10" y="164" width="174" height="24" rx="4" stroke-width="2"/><text class="s" x="18" y="181">deforestation 10.9</text><rect class="d-gold" x="10" y="194" width="66" height="24" rx="4" stroke-width="2"/><text class="s" x="84" y="211">net loss 4.12</text><line class="d-soft" x1="10" y1="236" x2="330" y2="236" stroke-width="1"/><text class="s" x="10" y="260">Net loss is smaller than deforestation</text><text class="s" x="10" y="278">because some forest grows back or is planted.</text></svg>', alt:"Bars comparing two periods. 1990 to 2000: deforestation 17.6 million hectares a year and net loss 10.7. 2015 to 2025: deforestation 10.9 and net loss 4.12. Net loss is smaller than deforestation because some forest grows back or is planted.", cap:"Both deforestation and net loss have slowed, but clearing is still large (FAO, FRA 2025)."}
    ]},
    {h:"Where and why forests are cleared", body:[
      "FRA 2025 reports that natural forest shrank most over the last decade in **Africa** and **South America**. **Europe** gained forest. FAO studies find that the main cause of deforestation worldwide, by far, is turning forest into farms and pasture.",
      "The details differ by region:",
      {table:[["Region","Main drivers"],["Amazonia (Brazil, Bolivia, Peru, Colombia)","Cattle pasture, soy farms, illegal logging and mining, roads that open new areas"],["Southeast Asia (Indonesia, Malaysia)","Oil palm and pulpwood plantations; fires used to clear land, especially on peat soils"],["West and Central Africa","Small farms, cocoa in Côte d’Ivoire and Ghana, charcoal and firewood, logging"],["Other regions","Mining, cities and roads, and in some places farms moving into dry forests, such as the Gran Chaco of Paraguay and Argentina"]]},
      "Much of what is grown on cleared land is exported. Cattle, soy, palm oil, cocoa and wood travel to buyers in Asia, Europe, North America and elsewhere. Researchers call the forest loss linked to a country’s imports **imported deforestation**. So responsibility is shared along the supply chain. It includes the people and companies who clear, and the traders who buy. It includes the governments that set rules, and the countries whose demand pays for it all."
    ]},
    {h:"Policies that changed the trend", body:[
      "Deforestation rates have moved up and down with decisions. Brazil gives the clearest example.",
      {list:[
        "In **2004**, yearly clearing in Brazil’s Amazon was near a peak. The government then launched an action plan: near-real-time satellite alerts, more inspections and fines, new protected areas, and limits on credit for farms in areas with illegal clearing. In **2006**, major soy traders agreed a **soy moratorium**: they would not buy soy grown on newly cleared Amazon land.",
        "By **2012**, yearly clearing had fallen by roughly four-fifths from the 2004 level, while farm output kept growing.",
        "Clearing rose again in the late 2010s and early 2020s, when enforcement was weakened and fewer fines were collected. It fell again from 2023, when the next government restored enforcement."
      ]},
      {h:"Watching the Amazon from space"},
      "Brazil’s policies depended on data. Its National Institute for Space Research (INPE) publishes satellite data on clearing:",
      {table:[["System", "What it does"], ["**Yearly figures**", "Measures each year’s clearing in the Brazilian Amazon from Landsat satellite images taken in the dry season"], ["**DETER**", "A satellite system that watches for new clearing"]]},
      "Because the figures are public, journalists, researchers and citizens can check whether clearing is rising or falling.",
      "Other examples:",
      {list:[
        "**Indonesia** stopped new licenses to clear old forest and peatland in 2011. It made the halt permanent in 2019. In 2015, severe fires sent smoke across Southeast Asia. Afterward, Indonesian courts ordered several plantation companies to pay large fines for fires on their land.",
        "**Costa Rica** had lost much of its forest by the 1980s. From the late 1990s it paid landowners to protect and restore forest, funded partly by a fuel tax. Forest cover grew again.",
        "**The European Union** adopted a law in 2023 on products such as soy, beef, palm oil, cocoa, coffee, rubber and wood. Companies that sell them in the EU must show they did not come from recently cleared forest. Its start date was delayed. Producer countries, traders and campaigners still debate it."
      ]},
      {key:"Deforestation is driven mostly by farming for markets, and it responds to decisions: monitoring, enforcement, buyers’ rules and payments to protect forest."}
    ]},
    {h:"Is all forest gain equal?", body:[
      "FRA counts forest by area. But a hectare of young plantation is not the same as a hectare of old natural forest. Plantations of one tree species store less carbon at first and support fewer species.",
      "Many countries have gained forest through planting or natural regrowth on abandoned farmland, including China, India and much of Europe. This is real and important. Geographers ask two more questions about every gain: what kind of forest it is, and whether forest loss has simply moved to another country through trade.",
      "Different sources can give different numbers, so read the definitions. FAO counts **forest** as a land use: land with trees that is not mainly used for farms or towns. Datasets built from satellite images ([[remote-sensing|remote sensing]], Unit 5), such as Global Forest Watch, measure **tree cover loss**, which also includes trees cut in plantations that will be replanted, and trees lost to fire or storms. So a country can show large tree cover loss but a small change in forest area. Neither number is wrong; they measure different things.",
      "The reserve named after Chico Mendes, from the start of this lesson, is one example. In an extractive reserve, families keep the right to collect rubber, nuts and other products, and the forest stays standing.",
      "Indigenous peoples and local communities manage a large share of the world’s forests. Where the law protects their land rights, studies in Latin America and elsewhere often find less forest loss. Results vary by place."
    ]},
    {h:"Where you’ll see this", body:[
      "Forests reach your shopping basket and your screen.",
      {table:[["Where", "What to notice"], ["**Labels**", "An **FSC** label on paper or wood, or an **RSPO** label on products with palm oil, means the product was certified under that group’s rules. Read what each label does and does not promise."], ["**Ingredient lists**", "Palm oil is in many snacks, soaps and cosmetics. Soy is fed to many farm animals."], ["**Forest maps**", "Global Forest Watch, named above, is free. It shows tree cover loss and recent alerts for any country."], ["**Fire maps**", "Free websites from space agencies show fires detected by satellites around the world."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Net forest loss equals the area cut down.","About 10.9 million ha a year are cleared; the 4.12 million ha net loss is after new forest is counted (FRA 2025)."],["Logging for timber is the main cause.","Turning forest into farmland and pasture is the main driver worldwide."],["Deforestation is only the producing country’s responsibility.","Traders, buyers and importing countries share responsibility through supply chains."],["Any new forest replaces old forest fully.","Young plantations store less carbon and support fewer species than old natural forest."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["deforestation","net-forest-change","indigenous-peoples"]}
    ]}
   ],
   try:[
    {id:"e2u8-l8-x1", after:1, type:"sort", q:"Which service of a forest does each example show?", buckets:["Climate","Water","Livelihoods"], items:[
      {t:"Carbon is stored in trunks, roots and soil", b:0, why:"Forests take in carbon dioxide and store carbon."},
      {t:"Forest slows heavy rain and keeps a stream flowing in the dry season", b:1, why:"Forests regulate runoff."},
      {t:"A family collects nuts and medicinal plants to sell", b:2, why:"Forest products give income."},
      {t:"Burning cleared forest releases carbon dioxide", b:0, why:"Clearing returns stored carbon to the air."},
      {t:"Vapor from the Amazon falls as rain further inland", b:1, why:"Forests return water to the air."},
      {t:"A village builds homes from local timber", b:2, why:"Forests provide materials."}
    ]},
    {id:"e2u8-l8-x2", after:2, type:"number", q:"FRA 2025 reports that in the 1990s deforestation was 17.6 million ha a year and the net loss was 10.7 million ha a year. How much forest expansion per year does that imply?", answer:6.9, tol:0.05, unit:"million ha a year", why:"Net change = expansion − deforestation, so −10.7 = expansion − 17.6. Expansion = 17.6 − 10.7 = **6.9 million ha** a year.", wrongs:[
      {v:28.3, tol:0.05, why:"That adds the two numbers. Expansion is the gap between deforestation and net loss."},
      {v:-6.9, tol:0.05, why:"Expansion is a gain, so it is positive. The net change is negative."},
      {v:10.7, tol:0, why:"That is the net loss itself, not the expansion."}
    ], hint2:"Expansion = deforestation − net loss."},
    {id:"e2u8-l8-x3", after:2, type:"mcq", q:"A news headline says: “Only 4 million hectares of forest cut each year.” What is wrong with it?", options:[
      {t:"About 4 million ha is the net loss; about 10.9 million ha a year are cleared", ok:true, why:"Right. The headline confuses net change with deforestation."},
      {t:"Nothing; it matches FAO’s figures exactly and uses the right word for them", why:"FAO reports 10.9 million ha of deforestation; 4.12 million ha is the net loss."},
      {t:"The real yearly figure is much larger: about 4 billion hectares of forest are cut each year", why:"4.14 billion ha is the total forest area, not the yearly loss."},
      {t:"Forests are growing, so nothing is cut", why:"The world still has a net loss and a large amount of clearing."}
    ]},
    {id:"e2u8-l8-x4", after:3, type:"match", q:"Match each region to a main driver of deforestation named in the lesson.", pairs:[
      ["Amazonia","Cattle pasture and soy farms","Farming for markets is the leading driver there."],
      ["Indonesia and Malaysia","Oil palm and pulpwood plantations","Fires on peat soils add to the damage."],
      ["Côte d’Ivoire and Ghana","Cocoa farms and small-scale farming","Much of the world’s cocoa comes from this region."],
      ["Gran Chaco","Farms moving into dry forests","Deforestation also happens in dry forests, not only rainforests."]
    ]},
    {id:"e2u8-l8-x5", after:4, type:"order", q:"Put the events in Brazil’s Amazon in order.", items:[
      {t:"Yearly clearing is near a peak in 2004", why:"This was the starting point for the action plan."},
      {t:"Satellite alerts, inspections and fines are expanded", why:"The government’s plan began in 2004."},
      {t:"Soy traders agree not to buy from newly cleared land (2006)", why:"Buyers joined the effort."},
      {t:"Clearing falls by roughly four-fifths by 2012", why:"The combined measures worked."},
      {t:"Clearing rises again when enforcement is weakened", why:"The trend reversed in the late 2010s."}
    ]},
    {id:"e2u8-l8-x6", after:4, type:"explain", q:"Who is responsible for deforestation linked to an export crop such as palm oil? Explain using the idea of a supply chain.", size:"3–4 sentences", model:"Responsibility is shared along the supply chain. The companies and people who clear the forest make the first decision, and governments set and enforce the rules on clearing and fires. Traders and buyers decide whether to buy from newly cleared land, as the soy moratorium showed. Importing countries’ demand pays for the crop, which is why the EU now requires proof that products were not grown on recently deforested land.", points:["Names producers or companies who clear","Names governments and their rules or enforcement","Names traders, buyers or importing countries","Gives a real example of a rule or agreement"]}
   ],
   apply:{
    intro:"Look at real forest data. Reading and noting only.",
    tasks:[
     {t:"Explore a forest map", how:[
       "Open Global Forest Watch (globalforestwatch.org) or FAO’s FRA 2025 country data.",
       "Choose one country in the tropics and one outside the tropics.",
       "Note forest area, tree cover loss or deforestation, and any gain, with the years shown."
     ], write:"Country 1… forest area… loss… gain… years… Country 2… forest area… loss… gain… years…"},
     {t:"Follow one product back to the forest", how:[
       "Choose one product made from a forest-risk commodity: chocolate, coffee, beef, soy-fed meat, palm oil or paper.",
       "Find the company’s policy on forests. Search for its name with the words “deforestation policy”.",
       "Note what it promises, by when, and how it says it checks its suppliers."
     ], write:"Product… Company… Promise… Deadline… How it checks… What is not explained…"}
    ],
    proof:"Forest figures for two countries, with years. Notes on one company’s forest policy and how it checks its suppliers."
   },
   sources:[{t:"FAO (2025), Global Forest Resources Assessment 2025: Global deforestation slows, but forests remain under pressure (news release, Oct. 21, 2025)", url:"https://www.fao.org/newsroom/detail/global-deforestation-slows--but-forests-remain-under-pressure--fao-report-shows/en"},{t:"Nepstad, D. et al. (2014), Slowing Amazon deforestation through public policy and interventions in beef and soy supply chains, Science 344(6188)", url:"https://doi.org/10.1126/science.1248525"},{t:"Pendrill, F. et al. (2019), Agricultural and forestry trade drives large share of tropical deforestation emissions, Global Environmental Change 56", url:"https://doi.org/10.1016/j.gloenvcha.2019.03.002"},{t:"Global Carbon Project (2026), Global Carbon Budget 2026: Key messages", url:"https://globalcarbonbudget.org/download/3694/?tmstv=1793969901"},{t:"Almeida, M.W.B. de (2004), Direitos à floresta e ambientalismo: seringueiros e suas lutas, Revista Brasileira de Ciências Sociais 19(55)", url:"https://doi.org/10.1590/S0102-69092004000200003"},{t:"Amnesty International (1990), Brazil: Chico Mendes two years after (AMR 19/36/90)", url:"https://www.amnesty.org/en/wp-content/uploads/2024/04/AMR190361990ENGLISH.pdf"},{t:"Pagiola, S. (2008), Payments for environmental services in Costa Rica, Ecological Economics 65(4)", url:"https://econpapers.repec.org/RePEc:eee:ecolec:v:65:y:2008:i:4:p:712-724"}],
   read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Preservation of Natural Resources”", note:"Read it for the textbook’s view of protecting forests and other natural resources."}
   ]
  },
  {id:"e2u8-l9", title:"Energy geography: where energy comes from", minutes:65,
   hook:{q:"In 2025, according to the energy think tank Ember, which source produced more of the world’s electricity than coal for the first time?", options:["Natural gas, now the cheapest fuel in many regions","Nuclear power, after many new reactors opened","Renewables (hydro, wind, solar and others together)","Oil, burned mostly in power stations on islands"], answer:2, reveal:"**Renewables together.** Ember’s *Global Electricity Review 2026* reports 33.8% of electricity from renewables and 33.0% from coal in 2025. But electricity is only part of all energy. The Energy Institute reports that fossil fuels still supplied 86% of the world’s total energy in 2025. This lesson explains both numbers and why energy looks so different from place to place."},
   goals:[
     "Tell total energy supply from electricity, and read an energy mix",
     "Explain how geography (rivers, rift valleys, coal seams, oil fields) and policy shape each country’s energy mix",
     "Describe energy access gaps with dated figures",
     "Compare countries’ emissions in three ways, and describe the debate on who should cut most"
   ],
   learn:[
    {h:"Sundays without cars", body:[
      {lead:"In late 1973, on Sundays, the roads of several European countries were almost empty of cars."},
      "Governments limited driving to save fuel. West Germany’s government, for example, passed an energy law on November 19, 1973, and banned driving on the next four Sundays.",
      "The cause was far away. In October 1973, during a war between Israel and Egypt and Syria, Arab oil-producing countries cut production. They also threatened, and then placed, an embargo on countries that supported Israel, among them the United States and the Netherlands. By 1974, the price of oil had quadrupled.",
      "The Netherlands had plenty of natural gas, but its cars and much of its industry ran on imported oil. It was one of the countries that the Arab oil producers placed under the embargo.",
      "The crisis showed how much daily life depends on where energy comes from. It also changed energy choices in many countries, as this lesson will show."
    ]},
    {h:"Energy and electricity are not the same", body:[
      {lead:"A headline says renewables now make a third of the world’s power. Another says fossil fuels still supply 86% of its energy. Can both be true?"},
      "Yes, because they measure different things.",
      {list:[
        "**[[primary-energy|Total energy supply]]** counts all the energy a country or the world uses. It includes fuel for cars, ships and planes, and heat for homes and factories. It also includes the fuel burned to make electricity.",
        "**Electricity** is one form of energy. Much energy is still used directly as fuel, for example petrol in cars or gas in furnaces, and never becomes electricity."
      ]},
      "Renewables have grown fastest in electricity, through solar panels and wind turbines. Transport, heating and heavy industry still run mostly on oil, gas and coal. So renewables have a large share of **electricity** but a smaller share of **total energy**.",
      {table:[["Measure, 2025","Figure","Source"],["Fossil fuels’ share of total energy supply","86%","Energy Institute, *Statistical Review of World Energy 2026*"],["Renewables’ share of electricity","33.8%","Ember, *Global Electricity Review 2026*"],["Coal’s share of electricity","33.0%","Ember, *Global Electricity Review 2026*"]]},
      {fig:'<svg viewBox="0 0 340 220"><text x="170" y="20" text-anchor="middle">World electricity by source, 2025</text><rect class="d-sage" x="10" y="40" width="108" height="44" stroke-width="2"/><rect class="d-rose" x="118" y="40" width="106" height="44" stroke-width="2"/><rect class="d-panel" x="224" y="40" width="106" height="44" stroke-width="2"/><text class="s" x="64" y="104" text-anchor="middle">Renewables</text><text class="s" x="64" y="122" text-anchor="middle">33.8%</text><text class="s" x="171" y="104" text-anchor="middle">Coal</text><text class="s" x="171" y="122" text-anchor="middle">33.0%</text><text class="s" x="277" y="104" text-anchor="middle">Gas, nuclear,</text><text class="s" x="277" y="122" text-anchor="middle">oil: 33.2%</text><line class="d-soft" x1="10" y1="140" x2="330" y2="140" stroke-width="1"/><text class="s" x="10" y="164">For total energy, not just electricity,</text><text class="s" x="10" y="182">fossil fuels supplied 86% in 2025.</text><text class="s" x="10" y="208">Sources: Ember 2026; Energy Institute 2026</text></svg>', alt:"A bar divided into three parts for world electricity in 2025: renewables 33.8%, coal 33.0%, and gas, nuclear and oil together 33.2%. A note says that for total energy, not only electricity, fossil fuels supplied 86% in 2025.", cap:"In 2025, renewables made more electricity than coal. But most of all energy still came from fossil fuels."}
    ]},
    {h:"Why energy mixes differ", body:[
      "A country’s **[[energy-mix|energy mix]]** is the share of its energy, or its electricity, from each source. Geography explains much of the difference between countries.",
      {table:[["What the land offers","Main source","Examples"],["Steep rivers and heavy rain or snow","Hydropower","Norway; Paraguay, which shares the huge Itaipu dam with Brazil"],["Hot rocks near the surface along rift valleys and plate edges","Geothermal","Kenya’s Rift Valley; Iceland"],["Large coal seams","Coal","South Africa, India, Indonesia, Poland"],["Large oil and gas fields","Oil and gas","Saudi Arabia, Qatar, Algeria"],["Strong sun and open land","Solar","Chile’s Atacama Desert; parts of India, China and the Middle East"]]},
      {h:"Kenya: power from the Rift Valley"},
      {table:[["", "Olkaria"], ["Where", "Olkaria, in Kenya’s Rift Valley, southwest of the town of Naivasha"], ["Why there", "Hot rocks near the surface heat underground water into steam, which turns turbines"], ["Since", "The early 1980s, when the first Olkaria power station began to run. Kenya is now among the world’s ten largest producers of geothermal power"], ["Run by", "KenGen, the Kenya Electricity Generating Company"], ["Today", "In June 2019, KenGen had 534 MW of geothermal capacity, about a third of all its capacity"]]},
      "Policy and history matter too. After oil prices jumped in 1973, France chose to build many nuclear power stations. Nuclear became its main source of electricity, although France has little uranium of its own. China has the world’s largest fleet of coal power stations. It also adds more wind and solar power each year than any other country.",
      "France’s choice came out of the same 1973 crisis that emptied Europe’s roads on Sundays at the start of this lesson. Its government then decided to build many nuclear power stations, so that France would depend less on imported oil.",
      "Geography also shapes trade in energy. Australia is one of the world’s largest exporters of coal and liquefied natural gas. Japan and South Korea, with few fuels of their own, import most of theirs. Exporting countries face a hard question as the world moves to clean energy: much of their income depends on fuels that others plan to use less. This links to the resource curse debate in Lesson 2.",
      "So the energy map is a mix of nature’s offer and people’s choices. Two countries with similar resources can make very different choices."
    ]},
    {h:"Who has energy, and who doesn’t", body:[
      "Energy use is very unequal. The 2026 *Tracking SDG7* report by the World Bank and partner agencies found that **655 million** people still had no electricity at home. Over **560 million** of them, about 85%, live in **sub-Saharan Africa**. About **2 billion** people cook with polluting fuels such as wood, charcoal, dung or kerosene, which harm health through smoke indoors (Lesson 11).",
      "**Energy access** gaps are mostly in rural areas far from power lines. Small solar systems and local mini-grids now bring electricity to many such places faster than new power lines can.",
      "At the other end, a person in a rich, cold or car-dependent country can use many times more energy than a person in a poor rural area. These differences matter when we ask who is responsible for emissions."
    ]},
    {h:"Emissions: total, per person and over history", body:[
      "Burning fossil fuels releases carbon dioxide (CO₂), the main cause of climate change. There are three common ways to compare countries, and each tells a different story.",
      "The Global Carbon Project’s *Global Carbon Budget 2026* gives these figures for **fossil CO₂ in 2025**:",
      {table:[["","Share of world total","Tonnes per person"],["China","32.3%","8.8"],["United States","13.1%","14.5"],["India","8.3%","2.2"],["European Union (27)","6.3%","5.4"],["World","100%","4.7"]]},
      {ex:"Use the table above.\n\n**Total:** China emits the most in total.\n**Per person:** the average person in the United States emits 14.5 ÷ 2.2 ≈ **6.6 times** as much as the average person in India.\n\n**Check:** total = per person × population. India: 2.2 t × about 1.45 billion people ≈ 3.2 billion tonnes, which matches its 8.3% share.\n\n**Common mistake:** comparing only totals. A large country can have high total emissions but low emissions per person, and the reverse.", label:"Example: three ways to compare emissions"},
      "The third view is **[[cumulative-emissions|cumulative emissions]]**: everything a country has emitted over history. CO₂ stays in the air for a very long time, so past emissions still warm the planet today. Carbon Brief, a climate news site, counted CO₂ from fossil fuels and land use from 1850 to 2021. Its 2021 study found the **United States** responsible for **20.3%** of the total, **China 11.4%**, **Russia 6.9%**, **Brazil 4.5%**, **Indonesia 4.1%**, **Germany 3.5%**, **India 3.4%** and the **United Kingdom 3.0%**. Brazil and Indonesia rank high mainly because of deforestation. A 2023 peer-reviewed study by the scientist Matthew Jones and colleagues, which measured each country’s contribution to warming from CO₂ between 1851 and 2021, found the same eight countries at the top, with Germany just ahead of Indonesia. In that study, land use and forest loss caused about 85% of Brazil’s CO₂ warming and 83% of Indonesia’s."
    ]},
    {h:"Sharing climate duties: a real debate", body:[
      "Who should cut emissions first and most, and who should pay? Here, people disagree about responsibility in good faith. The UN climate treaty speaks of **[[cbdr-rc|common but differentiated responsibilities and respective capabilities]]**: every country has a duty, but not the same duty.",
      {list:[
        "**Historical responsibility:** many developing countries point to the past. Some countries emitted most over history and grew rich doing so. They should cut fastest and pay most.",
        "**Current emissions:** others, including some rich countries, say the largest emitters today must also cut a lot. That includes large middle-income countries. Otherwise, they argue, targets can’t be met.",
        "**Per person fairness:** some argue that each person has a fair share of the remaining carbon budget, which favors countries with low emissions per person.",
        "**Capability:** many say duties should also depend on wealth. Richer countries can then help others with money and technology."
      ]},
      "Each position uses real data. Choosing among them is a question of values, not only of numbers. International Studies, Unit 17 covers how negotiators handle this, and links such as [[energy-transition]] and [[jetp]] (a partnership to help coal-dependent countries change) show what it means in practice.",
      {key:"Geography shapes where energy comes from. Data on totals, per-person and historical emissions show who emits. How to share the duty to cut is a values debate that uses all three."}
    ]},
    {h:"Where you’ll see this", body:[
      "Energy geography is now visible on phones and bills.",
      {table:[["Where", "What to notice"], ["**Live energy maps**", "Some free websites and apps show where many countries’ electricity is coming from right now, and how much CO₂ it releases."], ["**Country data**", "Ember publishes free electricity data for many countries."], ["**Your electricity bill**", "In some countries, electricity suppliers must tell customers the mix of sources behind their electricity."], ["**Charging**", "Some phones, cars and home batteries can time charging for hours when the grid uses more low-carbon power."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Renewables now supply a third of all energy.","They supply about a third of electricity; fossil fuels supplied 86% of total energy in 2025."],["Every country could use the same energy mix.","Rivers, rift valleys, coal seams, oil fields and sunshine differ, and so do policies."],["The biggest total emitter is the most responsible in every sense.","Totals, per-person and historical emissions give different rankings."],["Almost everyone has electricity now.","655 million people had none in the 2026 Tracking SDG7 report, most in sub-Saharan Africa."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["primary-energy","energy-mix","cumulative-emissions","cbdr-rc","energy-transition","jetp"]}
    ]}
   ],
   try:[
    {id:"e2u8-l9-x1", after:1, type:"mcq", q:"Renewables make about a third of the world’s electricity. Yet fossil fuels supply 86% of its total energy. How can both be true?", options:[
      {t:"A lot of energy is burned as fuel in cars, homes and factories. It never becomes electricity", ok:true, why:"Right. Electricity is only one part of total energy use."},
      {t:"The two figures come from different years, so they can’t be compared at all", why:"Both are for 2025. They measure different things."},
      {t:"Renewables are counted twice", why:"There is no double counting; the measures differ."},
      {t:"Fossil fuels make almost all electricity, so renewables are counted only in transport and heat", why:"In 2025, renewables and coal each made about a third; the rest came from gas, nuclear and oil."}
    ]},
    {id:"e2u8-l9-x2", after:2, type:"match", q:"Match each country to the feature of its geography that shapes its energy.", pairs:[
      ["Kenya","Hot rocks along the Rift Valley","Geothermal power."],
      ["Norway","Steep rivers and heavy rain and snow","Hydropower."],
      ["Qatar","Large gas fields","Oil and gas."],
      ["Chile (Atacama)","Strong sun on open, dry land","Solar power."]
    ]},
    {id:"e2u8-l9-x3", after:2, type:"mcq", q:"France has little uranium of its own, yet nuclear power is its main source of electricity. What does this show?", options:[
      {t:"Policy choices can shape an energy mix as much as local resources", ok:true, why:"Correct. France chose nuclear after the 1973 oil shock and imports uranium."},
      {t:"Uranium is a flow resource", why:"Uranium is non-renewable."},
      {t:"Geography never matters for energy", why:"Geography matters a lot; this case shows policy matters too."},
      {t:"France must have large hidden stores of uranium under Paris that nobody has ever found or reported", why:"The point is that a country can import fuel and choose a technology."}
    ]},
    {id:"e2u8-l9-x4", after:3, type:"number", q:"The 2026 Tracking SDG7 report found 655 million people without electricity, over 560 million of them in sub-Saharan Africa. What share is in sub-Saharan Africa? Give a whole percentage.", answer:85, tol:1, unit:"%", why:"560 ÷ 655 × 100 ≈ **85%**.", wrongs:[
      {v:117, tol:1, why:"That divides 655 by 560. Divide the part by the whole."},
      {v:15, tol:1, why:"That is the share **outside** sub-Saharan Africa."},
      {v:0.85, tol:0.01, why:"That is the share as a decimal; multiply by 100."}
    ], hint2:"Part ÷ whole × 100."},
    {id:"e2u8-l9-x5", after:4, type:"number", q:"Using the Global Carbon Budget 2026 figures, how many times more fossil CO₂ per person did the average person in China emit than the average person in India in 2025? (China 8.8 t, India 2.2 t.)", answer:4, tol:0.05, unit:"times", why:"8.8 ÷ 2.2 = **4 times**.", wrongs:[
      {v:6.6, tol:0.1, why:"That is the United States compared with India (14.5 ÷ 2.2)."},
      {v:0.25, tol:0.01, why:"That divides India by China, the wrong way around."},
      {v:3.89, tol:0.05, why:"That compares total shares (32.3 ÷ 8.3), not tonnes per person."}
    ], hint2:"Divide China’s tonnes per person by India’s."},
    {id:"e2u8-l9-x6", after:5, type:"explain", q:"Explain why “Which country is most responsible for climate change?” has more than one data-based answer.", size:"3–5 sentences", model:"It depends on which measure you use. In total yearly fossil CO₂, China emits the most (32.3% in 2025). Per person, the United States emits much more than China or India (14.5 tonnes compared with 8.8 and 2.2). Over history, counting from 1850, the United States has emitted the largest share (20.3% in Carbon Brief’s 2021 analysis). Choosing which measure should decide duties is a question of values, which is why the CBDR-RC principle and the climate debates exist.", points:["Names total emissions with an example","Names per-person emissions with an example","Names historical (cumulative) emissions with an example","Says choosing between them involves values or fairness"]}
   ],
   apply:{
    intro:"Read real energy data. Reading and noting only.",
    tasks:[
     {t:"Read a country’s electricity mix", how:[
       "Open the free data pages of Ember, an energy think tank, or your chosen country’s energy agency. Search for “Ember electricity data”.",
       "Choose two countries in different regions.",
       "Note the share of electricity from each main source and the year. Write one geographic or policy reason for each country’s mix."
     ], write:"Country 1… sources and shares… year… reason… Country 2… sources and shares… year… reason…"},
     {t:"Compare emissions three ways", how:[
       "Open the Global Carbon Budget data or another official emissions dataset.",
       "Choose three countries. Note each one’s total CO₂ emissions, emissions per person and, if available, cumulative emissions.",
       "Write how the ranking changes between the three measures."
     ], write:"Countries… totals… per person… cumulative… How the ranking changes…"}
    ],
    proof:"The electricity mix of two countries, with reasons. Three countries’ emissions, compared in three ways."
   },
   sources:[{t:"Ember (2026), Global Electricity Review 2026", url:"https://ember-energy.org/latest-insights/global-electricity-review-2026/"},{t:"Energy Institute (2026), Statistical Review of World Energy 2026 (summary)", url:"https://www.energyinst.org/__data/assets/pdf_file/0004/1822009/Statistical-Review-of-World-Energy-2026-Summary-version.pdf"},{t:"IEA, IRENA, UNSD, World Bank & WHO (2026), Tracking SDG 7: The Energy Progress Report 2026 (ESMAP news release)", url:"https://www.esmap.org/news/tracking-sdg7-655-million-people-still-without-electricity-underscore-urgent-need-deliver"},{t:"Global Carbon Project (2026), Global Carbon Budget 2026: Key messages", url:"https://globalcarbonbudget.org/download/3694/?tmstv=1793969901"},{t:"Jones, M.W. et al. (2023), National contributions to climate change due to historical emissions of carbon dioxide, methane, and nitrous oxide since 1850, Scientific Data 10", url:"https://doi.org/10.1038/s41597-023-02041-1"},{t:"US Department of State, Office of the Historian: Oil Embargo, 1973–1974", url:"https://history.state.gov/milestones/1969-1976/oil-embargo"},{t:"German History in Documents and Images (German Historical Institute): Automobile-Free Sunday (December 1973)", url:"https://germanhistorydocs.org/two-germanies-1961-1989/auto-free-sunday-november-1973"},{t:"KenGen: Geothermal power generation", url:"https://www.kengen.co.ke/index.php/business/power-generation/geothermal.html"}],
   read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources”, sections “Nonrenewable Energy Resources” and “Renewable Energy Sources”", note:"Read it after this lesson for more on each energy source and its advantages and drawbacks."},
    {book:"ipccsyr", where:"Summary for Policymakers, section A “Current Status and Trends”", note:"Background reading on how emissions from different regions have changed, with the IPCC’s own confidence language."}
   ]
  },
  {id:"e2u8-l10", title:"Biodiversity and protected areas", minutes:60,
   hook:{q:"In 2024, about what share of the world’s land and inland waters was in protected and conserved areas?", options:["About 5%","About 17.6%","About 30%","About half"], answer:1, reveal:"**About 17.6%,** according to the UN’s *Protected Planet Report 2024*. For the ocean, the figure was 8.4%. Governments have agreed to aim for 30% of both by 2030, the “30 by 30” target. This lesson explains what biodiversity is, where it is, what threatens it, and the debate about how to protect it fairly."},
   goals:[
     "Explain biodiversity at three levels and why it matters to people",
     "Describe where life is richest, including hotspots and islands with species found nowhere else",
     "Name the main drivers of biodiversity loss",
     "Calculate progress toward the 30 by 30 target and tell percentage points from percent",
     "Describe the debate between two ways to protect nature, with a named case"
   ],
   learn:[
    {h:"The last passenger pigeon", body:[
      {lead:"On September 1, 1914, a bird named Martha died at the Cincinnati Zoo in Ohio. She was the last known passenger pigeon in the world."},
      "A century earlier, passenger pigeons were probably the most numerous birds in North America. Some scientists estimate that there were 3 to 5 billion of them. Observers described flocks that darkened the sky for hours.",
      "In the 1800s, hunters shot and netted them by the millions and sent them by train to city markets. The forests where they nested were cleared for farms.",
      "After she died, Martha’s body was given to the Smithsonian Institution in Washington, D.C., which mounted it for display.",
      "A species of billions was gone in little more than a century. This lesson asks how that happens, and what people do to stop it."
    ]},
    {h:"Life at three levels", body:[
      {lead:"A forest can look green and healthy from a plane, yet be missing most of the animals that lived there. Counting trees is not the same as counting life."},
      "**[[biodiversity|Biodiversity]]** is the variety of life. A UN treaty of 1992 on biodiversity describes it at three levels:",
      {list:[
        "**Genetic diversity:** differences within one species, such as the thousands of local kinds of rice.",
        "**Species diversity:** the number and mix of different species in a place.",
        "**Ecosystem diversity:** the variety of places where life is found, such as coral reefs, grasslands, wetlands and forests."
      ]},
      "People depend on biodiversity through **[[ecosystem-services|ecosystem services]]**: the benefits nature gives. Insects pollinate many crops. Wetlands clean water and soak up floods. Mangroves protect coasts from storms. Many medicines come from plants or other living things. And many cultures value particular places, plants and animals for their own sake.",
      "Losing genetic diversity matters for food too. Lesson 6 showed how a few high-yielding varieties replaced many local ones. Seed banks, such as the Svalbard Global Seed Vault in Norway, store seeds so that the genes are not lost."
    ]},
    {h:"Where biodiversity is", body:[
      "Life is not spread evenly. In general, there are more species near the equator than near the poles. Tropical rainforests and coral reefs are among the richest places on Earth.",
      "Some species are **endemic**: found in one place and nowhere else. Islands often have many endemic species, because plants and animals evolved there in isolation. All of the world’s lemurs, for example, live only on Madagascar. New Zealand had no native land mammals except bats, and many of its birds, such as the kiwi, evolved to live on the ground.",
      "In 1988, the ecologist Norman Myers proposed the idea of **[[biodiversity-hotspot|biodiversity hotspots]]**, and in 2000 he and colleagues published the best-known list. These are regions with very many plants found nowhere else, which have already lost most of their natural habitat. Conservation groups now count 36 hotspots. Examples are the Atlantic Forest of Brazil, the Cape region of South Africa, the mountains of Southwest China, the Caucasus and New Caledonia. The idea is to spend limited money where it saves the most unique species."
    ]},
    {h:"What drives the loss", body:[
      "In 2019, IPBES, the UN-backed science panel on biodiversity, published a global report. It estimated that about **1 million** kinds of animals and plants could die out, many within decades. It ranked the direct causes of loss:",
      {ol:[
        "**Changes in land and sea use**, such as turning forest into farms (Lesson 8) or draining wetlands.",
        "**Direct exploitation**, such as overfishing, hunting and logging.",
        "**Climate change.**",
        "**Pollution** (Lesson 11).",
        "**[[invasive-species|Invasive alien species]]**: species moved by people to new places, where they spread and harm local life."
      ]},
      "The passenger pigeon, from the start of this lesson, was lost to the first two drivers together: its forests were cleared, and it was hunted on a huge scale.",
      "Invasive species cases are often well documented. Cane toads were brought to Queensland, Australia, in 1935 to eat beetles in sugarcane fields. They spread across northern Australia and poison many native animals that eat them. Nile perch were put into Lake Victoria in the 1950s to improve fishing; many of the lake’s small native cichlid fish species disappeared afterward. Rats carried on ships have killed seabirds on many islands; removing them has let birds return, for example on South Georgia in the South Atlantic.",
      {h:"Rats, a rock and a stick insect"},
      {table:[["", "The Lord Howe Island stick insect"], ["Where", "Lord Howe Island, a small Australian island in the Tasman Sea"], ["What happened", "In 1918 black rats came ashore from a stranded ship, the SS Makambo. Within a few years, the island’s large stick insects had disappeared, and they were thought to be extinct"], ["Rediscovery", "In 2001, scientists found a tiny population on Ball’s Pyramid, a steep rock in the sea near the island, on a ledge about 65 to 70 meters above the water"], ["Rescue", "In 2003, two pairs were collected, and one pair went to Melbourne Zoo. Thousands have been bred there since: nearly 19,000 had hatched over 16 generations"], ["Next step", "Agencies are studying how the insects could one day return to the wild. A 2017 survey found only 16 left on Ball’s Pyramid"]]},
      "Behind these direct causes are deeper ones. They include how much people buy and use, trade, population, technology, and the rules for land and sea."
    ]},
    {h:"Protected areas and 30 by 30", body:[
      "A **[[protected-area|protected area]]** is a place with clear borders that is managed to protect nature for the long term, by law or in other ways that work. The IUCN, a world conservation body, sorts them into types. Some are strict reserves with almost no human use. Others allow people to use resources with care.",
      "Yellowstone in the United States, created in 1872, is often called the first national park. Today there are hundreds of thousands of protected areas worldwide.",
      "In December 2022, governments adopted the **[[kunming-montreal-gbf|Kunming-Montreal Global Biodiversity Framework]]**. Its Target 3 is to conserve at least 30% of land and 30% of ocean by 2030 ([[thirty-by-thirty|30 by 30]]).",
      {ex:"The *Protected Planet Report 2024* (UNEP-WCMC and IUCN) found **17.6%** of land and inland waters and **8.4%** of ocean and coastal areas in protected and conserved areas.\n\n**Gap on land:** 30 − 17.6 = **12.4 percentage points**.\n**Gap in the ocean:** 30 − 8.4 = **21.6 percentage points**.\n\n**How much bigger must the protected area become?**\nLand: 30 ÷ 17.6 ≈ 1.7 times (about 70% more)\nOcean: 30 ÷ 8.4 ≈ 3.6 times (more than triple)\n\nThis matches the report’s summary: protected areas must almost double on land and more than triple in the ocean.\n\n**Common mistake:** saying the land gap is “12.4% more”. The gap is 12.4 **percentage points**, which is about **70%** more than the current area. A percentage point is a difference between two percentages; a percent change compares with the starting value.", label:"Example: how far from 30 by 30?"},
      {fig:'<svg viewBox="0 0 340 250"><text x="170" y="20" text-anchor="middle">Protected and conserved, 2024</text><text x="10" y="56">Land and inland waters</text><rect class="d-panel" x="10" y="64" width="320" height="28" rx="4"/><rect class="d-sage" x="10" y="64" width="56" height="28" rx="4" stroke-width="2"/><text class="s" x="10" y="110">17.6% now</text><line class="d-ink" x1="106" y1="58" x2="106" y2="98" stroke-width="2" stroke-dasharray="4 3"/><text class="s" x="112" y="110">30% target</text><text x="10" y="150">Ocean and coasts</text><rect class="d-panel" x="10" y="158" width="320" height="28" rx="4"/><rect class="d-lup" x="10" y="158" width="27" height="28" rx="4" stroke-width="2"/><text class="s" x="10" y="204">8.4% now</text><line class="d-ink" x1="106" y1="152" x2="106" y2="192" stroke-width="2" stroke-dasharray="4 3"/><text class="s" x="112" y="204">30% target</text><text class="s" x="10" y="240">Source: Protected Planet Report 2024</text></svg>', alt:"Two bars, each standing for 100%. Land and inland waters: 17.6% protected and conserved, with a dashed line at the 30% target. Ocean and coasts: 8.4% protected, with a dashed line at the 30% target. Source: Protected Planet Report 2024.", cap:"Both land and ocean are short of the 30% target; the ocean gap is much larger."},
      "Area is not everything. The same report looked at **Key Biodiversity Areas**, the places most important for species. Only about one-fifth were fully inside protected areas. And many protected areas lack the money or staff to manage them well."
    ]},
    {h:"Protected for whom? A debate", body:[
      "Many early parks were created by removing the people who lived there. Native American nations lost access to land that became Yellowstone. In colonial Africa and Asia, many parks and reserves excluded local hunters, herders and farmers. Critics call this approach **[[fortress-conservation|fortress conservation]]**.",
      "A well-documented recent case comes from Kenya. The Ogiek, a forest people, were repeatedly ordered out of the Mau Forest, with the government saying it was protecting the forest. In 2017 the African Court on Human and Peoples’ Rights ruled that Kenya had violated the Ogiek’s rights, including their right to their ancestral land.",
      "Today there are two broad views, with many in between:",
      {list:[
        "**Strict protection:** some conservation scientists argue that certain species need large areas with little human use. They see strong legal protection as the most reliable tool.",
        "**Rights-based and community conservation:** others argue that conservation works better when local people keep their land rights and help manage the land. They say it is also fairer. The Protected Planet Report notes that Indigenous and traditional lands cover at least 13.6% more of the world’s land, outside today’s protected areas."
      ]},
      "The 2022 framework tried to combine both. Its Target 3 also counts other places that protect nature well, even if they are not parks. It asks that the rights of [[indigenous-peoples|Indigenous peoples]] be respected. International Studies, Unit 17 covers the talks: see {{biodiversity-governance}}.",
      {key:"Biodiversity is lost mostly through land use, overuse, climate, pollution and invasive species. Protecting it raises questions of both how much area and whose rights."}
    ]},
    {h:"Where you’ll see this", body:[
      "Biodiversity data now comes partly from ordinary people with phones.",
      {table:[["Where", "What to notice"], ["**Nature apps**", "*iNaturalist*, a free app run by a nonprofit, suggests what a plant or animal in your photo might be. Many observations are shared with scientists through GBIF, a global biodiversity database."], ["**Bird apps**", "*eBird* and *Merlin*, free from the Cornell Lab of Ornithology, collect bird sightings from around the world."], ["**Endangered species**", "Online lists of threatened species show how threatened each assessed species is."], ["**Protected areas**", "The Protected Planet website maps protected and conserved areas."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Biodiversity just means the number of species.","It includes genetic, species and ecosystem diversity."],["Climate change is the main driver of biodiversity loss today.","IPBES (2019) ranked land and sea use change and direct exploitation first and second."],["Reaching 30% of area means nature is protected.","Location, management and funding matter too; many key areas are not covered."],["Conservation always means keeping people out.","Many experts say that respecting the land rights of local people protects nature better, and is fairer."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["biodiversity","ecosystem-services","biodiversity-hotspot","invasive-species","protected-area","kunming-montreal-gbf","thirty-by-thirty","fortress-conservation","indigenous-peoples"]}
    ]}
   ],
   try:[
    {id:"e2u8-l10-x1", after:1, type:"sort", q:"Which level of biodiversity does each example describe?", buckets:["Genetic","Species","Ecosystem"], items:[
      {t:"Thousands of local varieties of rice", b:0, why:"Differences within one species."},
      {t:"A reef with hundreds of kinds of fish", b:1, why:"Many different species in one place."},
      {t:"A country with mangroves, grasslands and mountain forests", b:2, why:"A variety of habitats."},
      {t:"Cattle breeds that survive heat or drought", b:0, why:"Differences within one species of animal."},
      {t:"Wetlands, coral reefs and deserts across a region", b:2, why:"Different ecosystems."},
      {t:"A garden visited by 40 kinds of bees", b:1, why:"Many species."}
    ]},
    {id:"e2u8-l10-x2", after:2, type:"mcq", q:"Why do islands such as Madagascar or New Zealand have so many endemic species?", options:[
      {t:"Plants and animals evolved there in isolation for a long time", ok:true, why:"Right. Isolation lets species develop that exist nowhere else."},
      {t:"Islands always have more rain than continents, so every kind of life grows better there", why:"Rain varies; isolation is the main reason for endemism."},
      {t:"People brought those species there from other places", why:"Species brought by people are introduced, often invasive, not endemic."},
      {t:"Islands are always near the equator", why:"New Zealand is far from the equator and still has many endemics."}
    ]},
    {id:"e2u8-l10-x3", after:3, type:"order", q:"IPBES (2019) ranked the direct drivers of biodiversity loss. Put them in order from the largest impact.", items:[
      {t:"Changes in land and sea use", why:"Ranked first: habitat turned into farms, towns or other uses."},
      {t:"Direct exploitation, such as overfishing and hunting", why:"Ranked second."},
      {t:"Climate change", why:"Ranked third, and growing."},
      {t:"Pollution", why:"Ranked fourth."},
      {t:"Invasive alien species", why:"Ranked fifth."}
    ]},
    {id:"e2u8-l10-x4", after:4, type:"number", q:"An invented country protects 12% of its land and wants to reach 30%. By what **percent** must its protected area grow? (Not percentage points.)", answer:150, tol:0, unit:"%", why:"Growth = (30 − 12) ÷ 12 × 100 = 18 ÷ 12 × 100 = **150%**. The gap is 18 percentage points, but that is 150% more than the current area.", wrongs:[
      {v:18, tol:0, why:"18 is the gap in **percentage points**. The question asks for percent growth from 12."},
      {v:60, tol:0, why:"That is 18 ÷ 30. Percent change is measured from the starting value, 12."},
      {v:250, tol:0, why:"That is 30 ÷ 12 × 100: the new area as a percent of the old. Subtract 100 to get the growth."}
    ], hint2:"Find the gap (30 − 12), then divide by the starting value (12) and multiply by 100."},
    {id:"e2u8-l10-x5", after:5, type:"sort", q:"Which view of conservation does each statement belong to?", buckets:["Strict protection","Rights-based and community"], items:[
      {t:"Some large predators need big areas with little human use", b:0, why:"An argument for strong, strict protection."},
      {t:"Communities who keep land rights help manage and guard forests", b:1, why:"An argument for community conservation."},
      {t:"Legal protection is the most reliable tool against clearing", b:0, why:"An argument for strict legal protection."},
      {t:"Removing people from parks has caused serious injustice", b:1, why:"A criticism of fortress conservation."},
      {t:"Indigenous territories cover large areas beyond existing parks", b:1, why:"An argument for counting and supporting these lands."}
    ]},
    {id:"e2u8-l10-x6", after:5, type:"explain", q:"Explain why reaching “30% protected” does not by itself mean biodiversity is safe.", size:"3–4 sentences", model:"Area is only one measure. A protected area must be in the right place, such as a hotspot. In 2024, only about one-fifth of key biodiversity areas were fully covered. It also needs money, staff and good management to stop clearing, poaching and invasive species. And it must be fair to the people who live there, or conflicts like the Ogiek case can undermine it.", points:["Mentions location or key biodiversity areas","Mentions management, funding or enforcement","Mentions the rights of local or Indigenous people","Uses a fact or case from the lesson"]}
   ],
   apply:{
    intro:"Look at protected areas with real data. Reading and noting only.",
    tasks:[
     {t:"Explore the Protected Planet map", how:[
       "Open protectedplanet.net and search for any country.",
       "Note the share of its land and of its sea that is protected, and the date of the data.",
       "Open one protected area and note its IUCN category and who manages it."
     ], write:"Country… % land… % sea… date… One protected area… category… managed by…"},
     {t:"Find one invasive species story", how:[
       "Search for one invasive species. Examples are water hyacinth on African lakes, lionfish in the Caribbean and rats on islands.",
       "Note how it arrived, what harm it does, and what is being done about it."
     ], write:"Species… Where… How it arrived… Harm… Response…"}
    ],
    proof:"Protected area figures for one country, with a date. Details of one protected area. Notes on one invasive species."
   },
   sources:[{t:"UNEP-WCMC & IUCN (2024), Protected Planet Report 2024 (UNEP press release, Oct. 28, 2024)", url:"https://www.unep.org/en/news-and-stories/press-release/world-must-act-faster-protect-30-planet-2030"},{t:"IPBES (2019), Global Assessment Report on Biodiversity and Ecosystem Services (UNEP press release, May 6, 2019)", url:"https://www.unep.org/news-and-stories/press-release/natures-dangerous-decline-unprecedented-species-extinction-rates"},{t:"Myers, N., Mittermeier, R.A., Mittermeier, C.G., da Fonseca, G.A.B. & Kent, J. (2000), Biodiversity hotspots for conservation priorities, Nature 403", url:"https://doi.org/10.1038/35002501"},{t:"Priddel, D. et al. (2003), Rediscovery of the ‘extinct’ Lord Howe Island stick-insect (Dryococelus australis), Biodiversity and Conservation 12", url:"https://doi.org/10.1023/A:1023625710011"},{t:"NSW Department of Climate Change, Energy, the Environment and Water: Rediscovering the Lord Howe Island phasmid", url:"https://www.environment.nsw.gov.au/news/rediscovering-the-lord-howe-island-phasmid"},{t:"Smithsonian Institution: The passenger pigeon", url:"https://www.si.edu/spotlight/passenger-pigeon"},{t:"African Court on Human and Peoples’ Rights: Application 006/2012, African Commission v. Kenya (Ogiek), judgment of May 26, 2017", url:"https://www.african-court.org/cpmt/details-case/0062012"}],
   read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Preservation of Natural Resources”", note:"Read it for the textbook’s discussion of protecting species and habitats."}
   ]
  },
  {id:"e2u8-l11", title:"Pollution and environmental justice", minutes:65,
   hook:{q:"The World Health Organization (WHO) sets guideline levels for clean air. About what share of the world’s people live where the air is dirtier than that?", options:["About a quarter","About half","About three-quarters","Almost everyone: about 99%"], answer:3, reveal:"**About 99%,** using WHO’s 2021 guidelines and 2019 data. But the amount of pollution, and the harm it does, differ enormously between places and between groups of people. This lesson looks at air, water, plastic and electronic waste, names who caused some well-known disasters, and asks who bears the costs."},
   goals:[
     "Tell point-source from non-point-source pollution, with examples of air, water and plastic pollution",
     "Compare a pollution level with WHO’s guideline and describe the health burden of air pollution",
     "Name who was responsible for major pollution disasters, and what happened next",
     "Explain environmental justice: who bears the costs of pollution, with cases from several regions"
   ],
   learn:[
    {h:"Five days of smog", body:[
      {lead:"On Friday, December 5, 1952, a thick fog came down over London. It stayed for five days."},
      "Cold, still air trapped the smoke from home coal fires, factories and power stations close to the ground. The fog turned yellow-black.",
      "In parts of the city, people could see only a few meters ahead. Buses stopped running, and concerts and film screenings were canceled.",
      "At the time, officials counted far fewer deaths. Later research by Michelle Bell and Devra Davis (2001) estimated about 12,000 extra deaths from December 1952 through February 1953.",
      "It looked like bad weather. It was pollution, from fuel burned every day. This lesson asks where pollution comes from, who causes it and who pays."
    ]},
    {h:"Where pollution comes from", body:[
      {lead:"A factory pipe pouring dark water into a river is easy to see. Fertilizer washing off a thousand farms after rain is not. Both pollute the same river."},
      "Geographers sort pollution by its source:",
      {list:[
        "**[[point-source-pollution|Point-source pollution]]** comes from one identifiable place: a factory pipe, a power station chimney, an oil spill.",
        "**[[non-point-source-pollution|Non-point-source pollution]]** comes from many scattered sources. Examples are fertilizer running off fields, oil washed off city streets, and smoke from millions of cooking fires."
      ]},
      "Point sources are easier to measure and to hold to account: there is one operator to inspect, fine or require to clean up. Non-point sources need wider rules, such as limits on fertilizer, vehicle standards or cleaner stoves.",
      "Too many nutrients from fertilizer and sewage cause **eutrophication**: algae grow fast, then die and rot, using up the oxygen in the water. Fish die, and “dead zones” form, for example in the Gulf of Mexico at the mouth of the Mississippi River and in parts of the Baltic Sea."
    ]},
    {h:"Air pollution and health", body:[
      "The most harmful common air pollutant is **[[particulate-matter|fine particulate matter]]** (PM2.5): tiny particles, 2.5 micrometers across or less, small enough to enter the lungs and blood. They come from vehicles, power stations, industry, burning crop waste, dust and household fuels.",
      "WHO estimates that outdoor and household air pollution together cause about **6.7 million** early deaths a year (2019 data). Household air pollution comes mostly from cooking with wood, charcoal, dung or kerosene; about 2 billion people still cook this way (Lesson 9). Women and children, who spend more time near the stove in many homes, breathe the most of it.",
      "In 2021, WHO lowered its guideline for yearly average PM2.5 to **5 micrograms per cubic meter** (µg/m³).",
      {ex:"An invented city measured a yearly average PM2.5 of **45 µg/m³**. WHO’s 2021 guideline is **5 µg/m³**.\n\n**How many times the guideline?** 45 ÷ 5 = **9 times**.\n**How much above it?** 45 − 5 = **40 µg/m³** above.\n\nIf the city cut pollution by a third, the new level would be 45 × (2 ÷ 3) = **30 µg/m³**, still 6 times the guideline. This is why WHO also gives **interim targets**, steps for cities with very high levels.\n\n**Common mistake:** saying the city is “900% of the guideline”. 45 ÷ 5 = 9, which is 900% **of** the guideline, but 800% **above** it. Be clear which one you mean.", label:"Example: comparing a city with WHO’s guideline"},
      "Cities have cleaned their air before. London’s smog of December 1952, from coal fires and power stations in still, foggy weather, killed thousands of people. Parliament passed the Clean Air Act in 1956, which limited smoke from homes and factories. Many cities in Asia, Latin America and Africa now publish air quality data and set their own clean air plans.",
      "That was the smog from the start of this lesson. It led to several changes, including the Clean Air Act. Much of London’s smoke came from millions of ordinary home fires, so the law had to change daily life, not only factories."
    ]},
    {h:"Plastics and waste on the move", body:[
      "Plastic is cheap, light and useful, and most of it is used once. The OECD’s *Global Plastics Outlook* (2022) estimated that the world produced **353 million tonnes** of plastic waste in 2019. Only about **9%** was recycled.",
      {fig:'<svg viewBox="0 0 340 250"><text x="170" y="20" text-anchor="middle">What happened to plastic waste, 2019</text><rect class="d-sage" x="10" y="40" width="29" height="40" stroke-width="2"/><rect class="d-gold" x="39" y="40" width="61" height="40" stroke-width="2"/><rect class="d-panel" x="100" y="40" width="160" height="40" stroke-width="2"/><rect class="d-rose" x="260" y="40" width="70" height="40" stroke-width="2"/><text class="s" x="10" y="108">Recycled: about 9%</text><text class="s" x="10" y="128">Burned in incinerators: about 19%</text><text class="s" x="10" y="148">Landfill: about half</text><text class="s" x="10" y="168">Mismanaged (dumped, burned in the open,</text><text class="s" x="10" y="186">or leaked to nature): about 22%</text><text class="s" x="10" y="216">Bar order: recycled, burned, landfill, mismanaged</text><text class="s" x="10" y="240">Source: OECD Global Plastics Outlook (2022)</text></svg>', alt:"A bar in four parts for the world’s plastic waste in 2019. Recycled: about 9%. Burned in incinerators: about 19%. Landfill: about half. Mismanaged, meaning dumped, burned in the open or leaked to nature: about 22%. Source: OECD Global Plastics Outlook, 2022.", cap:"Most plastic waste is not recycled (OECD, 2022)."},
      "Mismanaged waste ends up in rivers and the sea, or is burned in the open, which gives off toxic smoke. It is highest where waste collection is weakest. But much plastic is made, sold and used in rich countries, and some of their waste has been shipped abroad.",
      "For years, many rich countries sent plastic waste to China for recycling. In 2018 China banned most plastic waste imports. Shipments moved to Malaysia, Viet Nam, Indonesia and other countries, and some returned containers of illegal waste to the senders. In 2019, parties to the Basel Convention, the treaty on trade in hazardous waste, added rules on plastic waste, in force from 2021. Governments have also been negotiating a global [[plastics-treaty|plastics treaty]]; talks had not produced a final text as of 2025.",
      "Electronic waste, or **[[e-waste]]**, grows fastest of all. The UN’s *Global E-waste Monitor 2024* counted **62 million tonnes** in 2022 and found that only **22.3%** was documented as properly collected and recycled. Much of the rest is processed informally, often by burning cables to get copper, which exposes workers and neighbors to toxic smoke. The Agbogbloshie area of Accra, Ghana, became known worldwide for this work."
    ]},
    {h:"Disasters with names", body:[
      "Some pollution disasters were caused by specific decisions of specific companies and governments. Naming them is part of the record.",
      {list:[
        "**Minamata, Japan (from the 1950s).** The Chisso Corporation let mercury flow out of its factory into Minamata Bay. People who ate the fish suffered serious harm to their nerves, now called Minamata disease. The disease was first officially reported in 1956, but the mercury kept flowing for years. A world treaty on mercury, signed in 2013, is named after the victims.",
        "**Bhopal, India (1984).** In the early hours of December 3, methyl isocyanate gas leaked from a pesticide plant run by Union Carbide India Limited, majority-owned by the US company Union Carbide Corporation. The official death toll exceeded 5,000, and more than half a million people were poisoned. Estimates differ: a 2005 review by Edward Broughton reports that at least 3,800 people died at once, and cites estimates of up to 10,000 deaths in the first days and 15,000 to 20,000 early deaths over the next two decades. In 1989 Union Carbide paid **$470 million** in a settlement. Survivors and the Indian government argued this was far too little; in 2023 India’s Supreme Court rejected a request for more. Dow Chemical now owns Union Carbide.",
        "**Deepwater Horizon, Gulf of Mexico (2010).** On April 20, the drilling rig exploded while working for **BP**, killing 11 workers. About 4 million barrels of oil flowed into the sea over 87 days. BP pleaded guilty to criminal charges and paid **$4 billion** (2012), and agreed a civil settlement of **$14.9 billion** with the United States (2015). The rig’s owner, Transocean, and other companies also paid penalties.",
        "**Ogoniland, Nigeria.** Decades of oil spills in the Niger Delta polluted land, creeks and drinking water. Oil there was produced by a joint venture of the Nigerian state oil company and Shell, run by Shell’s Nigerian company, until production stopped in 1993. Pipelines still cross the area. A 2011 UNEP assessment found serious contamination from the oil industry’s operations and spills, and from later oil theft and illegal refining. It called for a major cleanup, which began years later."
      ]},
      {h:"Minamata: what the company knew"},
      {table:[["Year", "What happened"], ["1956", "On May 1, a doctor at Chisso’s own factory hospital, the pediatrician Kaneki Noda, reports an unknown disease of the nerves to the local public health center"], ["1959", "The hospital director, Hajime Hosokawa, feeds waste water from the factory to a cat, and the cat develops the disease. The company stops his tests and does not make the result public"], ["1968", "Chisso stops the factory process that released the mercury. The Japanese government officially states that the factory’s waste caused the disease"], ["1973", "A court in Kumamoto rules that Chisso is responsible and must pay the victims"]]},
      "Hosokawa told the court about his cat experiment in 1970, shortly before he died. His evidence helped the victims win their case.",
      "These cases show a common pattern. The damage fell most heavily on local people, often poor, while profits went elsewhere. Compensation and cleanup came slowly, after long legal and political struggles."
    ]},
    {h:"Environmental justice", body:[
      "**[[environmental-justice|Environmental justice]]** asks who suffers harm to the environment, and who has a say in the decisions that cause it. Research in many countries finds that pollution often hurts poorer communities most. It also hurts groups with less power.",
      "The idea took shape in the United States. In 1982, people in Warren County, North Carolina, a mostly Black community, protested a new landfill. It was for soil polluted with PCBs, a toxic chemical. In 1987, a church report, *Toxic Wastes and Race in the United States*, studied where toxic waste sites were. It found them more often in communities of color.",
      "Since then, researchers have found similar patterns in many places. Informal settlements stand next to dumps or factories. Indigenous lands lie downstream of mines. Poor neighborhoods are next to busy roads and ports. Around the world, the people who caused least climate change often suffer most from it ([[climate-justice]]).",
      "Environmental justice is about decisions, not about any group’s character. It asks who decided where the factory or dump went, and who was asked first. It asks who measures the harm and who pays for the cleanup. See {{environmental-sociology}} in Sociology, Unit 4, and {{environmental-justice}} in International Studies, Unit 17.",
      {key:"Pollution has sources that can be measured and decision-makers who can be named. Environmental justice asks why the harm so often falls on those with the least power."}
    ]},
    {h:"Where you’ll see this", body:[
      "Pollution data is now easy to find, and some of it is in your pocket.",
      {table:[["Where", "What to notice"], ["**Air quality in weather apps**", "Many weather apps show an air quality index. Check whether it uses PM2.5 and which agency’s scale."], ["**Open air data**", "Some nonprofits collect air quality measurements from many countries and share them free online."], ["**Satellite pollution maps**", "The EU’s Copernicus program shares free data on air pollutants, measured from space by its Sentinel-5P satellite."], ["**Your old phone**", "Take old electronics to an official e-waste collection point, so that metals can be recovered safely."], ["**Plastic packaging**", "A recycling symbol with a number shows the type of plastic. It does not mean the item will be recycled where you live."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Most plastic waste is recycled.","About 9% was recycled in 2019 (OECD, 2022)."],["Air pollution is only an outdoor, city problem.","Smoke from cooking fires indoors harms billions of people, mostly in rural homes."],["Pollution disasters are accidents with no one responsible.","In cases like Bhopal, named companies made decisions. Courts and deals followed."],["Environmental harm falls on everyone equally.","Research finds it often falls hardest on poorer groups and those with less power."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["point-source-pollution","non-point-source-pollution","particulate-matter","e-waste","plastics-treaty","environmental-justice","climate-justice"]}
    ]}
   ],
   try:[
    {id:"e2u8-l11-x1", after:1, type:"sort", q:"Is each a point source or a non-point source of pollution?", buckets:["Point source","Non-point source"], items:[
      {t:"A factory’s wastewater pipe", b:0, why:"One place you can find and measure."},
      {t:"Fertilizer washing off farms across a whole valley", b:1, why:"Many scattered sources."},
      {t:"A power station chimney", b:0, why:"One identifiable source."},
      {t:"Oil and tire dust washed off city streets by rain", b:1, why:"Spread across many streets."},
      {t:"A leaking oil well", b:0, why:"One identifiable source."},
      {t:"Smoke from millions of household cooking fires", b:1, why:"Many small, scattered sources."}
    ]},
    {id:"e2u8-l11-x2", after:2, type:"number", q:"A city’s yearly average PM2.5 is 35 µg/m³. WHO’s 2021 guideline is 5 µg/m³. How many times the guideline is that?", answer:7, tol:0, unit:"times", why:"35 ÷ 5 = **7 times** the guideline.", wrongs:[
      {v:30, tol:0, why:"That is how many µg/m³ above the guideline (35 − 5), not how many times."},
      {v:6, tol:0, why:"That is how many times **above** (7 − 1). The question asks how many times the guideline."},
      {v:0.14, tol:0.01, why:"That is 5 ÷ 35, the wrong way around."}
    ], hint2:"Divide the city’s level by the guideline."},
    {id:"e2u8-l11-x3", after:3, type:"mcq", q:"After China banned most plastic waste imports in 2018, what happened?", options:[
      {t:"Shipments moved to other countries such as Malaysia, Viet Nam and Indonesia", ok:true, why:"Right. The waste found new destinations, and some countries sent illegal containers back."},
      {t:"All plastic waste in the world began to be recycled at home in the countries that produced it", why:"Recycling stayed low; about 9% of plastic waste was recycled in 2019."},
      {t:"Plastic production stopped", why:"Production continued to grow."},
      {t:"The Basel Convention was cancelled", why:"The opposite: it added plastic waste rules in 2019."}
    ]},
    {id:"e2u8-l11-x4", after:4, type:"match", q:"Match each disaster to the company named in the lesson.", pairs:[
      ["Minamata mercury poisoning","Chisso Corporation","Mercury in its factory wastewater poisoned fish and people."],
      ["Bhopal gas leak, 1984","Union Carbide India Limited and Union Carbide Corporation","The plant was run by the Indian company, majority-owned by the US parent."],
      ["Deepwater Horizon, 2010","BP, with the rig owner Transocean","BP paid $4 billion in criminal penalties and $14.9 billion in a civil settlement."]
    ]},
    {id:"e2u8-l11-x5", after:5, type:"spot", q:"A short report on a new waste dump. Tap the parts that raise environmental justice questions.", ask:"raises a justice question", parts:[
      {t:"The dump will be built 300 meters from a low-income housing area.", flag:true, why:"Who lives closest to the harm is a central justice question."},
      " ",
      {t:"It will accept household waste from three cities.", flag:false, why:"This describes its purpose, not who bears the harm."},
      " ",
      {t:"Residents were told about the plan after it was approved.", flag:true, why:"Having no say before the decision is a justice issue."},
      " ",
      {t:"Engineers will line the base to protect groundwater.", flag:false, why:"A protective measure, not in itself a justice problem."},
      " ",
      {t:"The richer suburb that produces most of the waste is 25 km away.", flag:true, why:"Those who create the waste are not those who live with it."}
    ]},
    {id:"e2u8-l11-x6", after:5, type:"explain", q:"Choose one disaster from the lesson. Explain what it means to hold someone to account for that pollution.", size:"3–5 sentences", model:"At Bhopal in 1984, gas leaked from a pesticide plant. Union Carbide India Limited ran it, and the US firm Union Carbide Corporation owned most of that company. Over 5,000 people died by the official count. Holding the companies accountable meant identifying who ran the plant and made its safety decisions, then using courts and settlements. Union Carbide paid $470 million in 1989, which survivors and the government said was far too little. Accountability also means cleanup, medical care and rules that stop it happening again.", points:["Names the responsible company or government","Says what they did and what it caused","Describes a legal or financial consequence","Mentions limits, delays or further steps such as cleanup or new rules"]}
   ],
   apply:{
    intro:"Look at pollution data and cases. Reading and noting only; never test water or air in unsafe places.",
    tasks:[
     {t:"Read an air quality report", how:[
       "Open an official air quality website. A national environment agency or the WHO air quality database are good choices.",
       "Choose two cities in different regions. Note the yearly average PM2.5 and the year.",
       "Calculate how many times WHO’s 2021 guideline (5 µg/m³) each figure is, and note the main sources the report names."
     ], write:"City 1… PM2.5… year… times the guideline… sources… City 2… PM2.5… year… times… sources…"},
     {t:"Follow one pollution case", how:[
       "Choose one case from the lesson, or another case that a court or an official body has studied.",
       "Note who was responsible, what they did, who was harmed, and what courts or governments decided.",
       "Note what is still unresolved."
     ], write:"Case… Who was responsible… What they did… Who was harmed… What courts decided and who paid… What is still open…"}
    ],
    proof:"Air figures for two cities, each compared with WHO’s guideline. A short summary of one pollution case: who was responsible, the harm, and what happened next."
   },
   sources:[{t:"Bell, M.L. & Davis, D.L. (2001), Reassessment of the lethal London fog of 1952, Environmental Health Perspectives 109(Suppl 3)", url:"https://doi.org/10.1289/ehp.01109s3389"},{t:"Broughton, E. (2005), The Bhopal disaster and its aftermath: a review, Environmental Health 4:6", url:"https://doi.org/10.1186/1476-069X-4-6"},{t:"European Environment Agency (2013), Late lessons from early warnings II, chapter 5: Minamata disease", url:"https://www.eea.europa.eu/publications/late-lessons-2/late-lessons-chapters/late-lessons-ii-chapter-5"},{t:"WHO (2024), Ambient (outdoor) air quality and health, fact sheet", url:"https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health"},{t:"UNITAR & ITU (2024), The Global E-waste Monitor 2024", url:"https://ewastemonitor.info/the-global-e-waste-monitor-2024/"},{t:"US Environmental Protection Agency: Deepwater Horizon – BP Gulf of Mexico Oil Spill", url:"https://www.epa.gov/enforcement/deepwater-horizon-bp-gulf-mexico-oil-spill"},{t:"OECD (2022), Global Plastics Outlook (press release, Feb. 22, 2022)", url:"https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html"},{t:"United Church of Christ: A movement is born: environmental justice and the UCC (on Warren County, 1982, and Toxic Wastes and Race, 1987)", url:"https://www.ucc.org/what-we-do/justice-local-church-ministries/justice/faithful-action-ministries/environmental-justice/a_movement_is_born_environmental_justice_and_the_ucc/"}],
   read:[
    {book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Pollution”", note:"Read it after this lesson for more on air, water and land pollution."}
   ]
  },
  {id:"e2u8-l12", title:"People and nature: from determinism to sustainability, and a send-off", minutes:75,
   hook:{q:"In 1915, a well-known geographer argued that climate decided which peoples would build great civilizations. What happened to this idea?", options:["It is still taught as fact in geography","Geographers largely rejected it","Satellites later proved it right","It was never published"], answer:1, reveal:"**Geographers largely rejected it.** Ellsworth Huntington’s *Civilization and Climate* (1915) is an example of environmental determinism. It ranked peoples by their climate and ignored history and choice. It was used to defend colonial rule. This lesson follows how geographers came to think about people and nature instead, and then closes the Geography primer."},
   goals:[
     "Explain environmental determinism and why geographers rejected it",
     "Explain possibilism and the later approaches of cultural and political ecology",
     "Explain the best-known idea of sustainable development, and the debates about it",
     "Look back over the Geography primer and plan where to go next"
   ],
   learn:[
    {h:"Earthrise", body:[
      {lead:"On December 24, 1968, the three astronauts of Apollo 8, Frank Borman, Jim Lovell and Bill Anders, were the first people to orbit the Moon."},
      "As their spacecraft came around from the far side, they saw the Earth rise above the gray lunar horizon. Anders took a photograph with color film.",
      "The picture, later called **Earthrise**, showed the Earth as a small blue-and-white ball, half in shadow, above a lifeless Moon.",
      "Anders later said, in words that are often quoted, that they had come all that way to explore the Moon, and the most important thing they discovered was the Earth. One writer called its appearance the beginning of the environmental movement.",
      "From the Moon, no borders could be seen, and no river belonged to any country. This lesson asks how geographers have thought about people and their one planet."
    ]},
    {h:"Environmental determinism, and why it was rejected", body:[
      {lead:"“Hot climates make people lazy.” “Mountain people are independent.” You may have heard ideas like these. Where do they come from, and are they true?"},
      "**[[environmental-determinism|Environmental determinism]]** is the idea that nature, and climate most of all, decides how people behave. In this view, it also decides how societies grow. The idea is very old. Writers in ancient Greece linked climate to character. So did Ibn Khaldun, a North African historian of the 1300s.",
      "Around 1900 the idea became popular in university geography. The German geographer Friedrich Ratzel helped spread it. In the United States, two books argued that nature shaped character and progress. One was by Ellen Churchill Semple (1911). The other was Ellsworth Huntington’s *Civilization and Climate* (1915).",
      "From the 1920s onward, most geographers rejected strong determinism, for several reasons:",
      {list:[
        "**It ranked peoples.** Huntington and others claimed that people in certain climates were more “energetic” or “civilized”. These claims fitted the racism of the time and were used to justify colonial rule.",
        "**It could not explain change.** The same place, with the same climate, has had very different societies over time. Climate did not change when empires rose and fell.",
        "**It ignored choice, technology, trade and history.** People in similar environments have built very different ways of life.",
        "**Its evidence was weak.** Many of its “laws” were stories that fitted a few examples."
      ]},
      "The companion textbook says the idea has been “largely rejected”. That does not mean the environment has no effect. Climate, soils and rivers clearly shape what is easy or hard to do, as every lesson in this unit has shown. Geographers rejected the claim that environment **decides** human life, and especially any claim that it decides a people’s character."
    ]},
    {h:"Possibilism and after", body:[
      "The French geographer Paul Vidal de la Blache (1845–1918) studied how communities developed distinct ways of life in their regions. His approach became known as **[[possibilism]]**, a name the historian Lucien Febvre used in 1922. In this view, nature sets limits and offers possibilities, and people choose among them, guided by culture, knowledge and history.",
      "Examples from many regions fit possibilism well. Dutch engineers drained the sea to make farmland. Farmers in the Philippine Cordillera built rice terraces on steep mountains, now a UNESCO World Heritage site. In Iran and across the Middle East, people dug **qanats**, underground channels that carry groundwater to fields by gravity. Singapore, with little land to catch rain, built reservoirs, desalination and recycling (Lesson 2).",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="e2u8l12a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="20" text-anchor="middle">How much does nature decide?</text><line class="d-ink" x1="20" y1="60" x2="320" y2="60" stroke-width="2" marker-start="url(#e2u8l12a)" marker-end="url(#e2u8l12a)"/><text class="s" x="20" y="44">Nature decides</text><text class="s" x="320" y="44" text-anchor="end">People choose</text><rect class="d-rose" x="10" y="80" width="150" height="62" rx="8" stroke-width="2"/><text x="85" y="102" text-anchor="middle">Determinism</text><text class="s" x="85" y="120" text-anchor="middle">environment shapes</text><text class="s" x="85" y="136" text-anchor="middle">society (rejected)</text><rect class="d-sage" x="180" y="80" width="150" height="62" rx="8" stroke-width="2"/><text x="255" y="102" text-anchor="middle">Possibilism</text><text class="s" x="255" y="120" text-anchor="middle">nature offers limits</text><text class="s" x="255" y="136" text-anchor="middle">and options</text><rect class="d-gold" x="60" y="162" width="220" height="62" rx="8" stroke-width="2"/><text x="170" y="184" text-anchor="middle">Political ecology</text><text class="s" x="170" y="202" text-anchor="middle">who has power over land,</text><text class="s" x="170" y="218" text-anchor="middle">water and resources?</text><text class="s" x="170" y="244" text-anchor="middle">Later approaches add power and decisions.</text></svg>', alt:"A line from “Nature decides” on the left to “People choose” on the right. Environmental determinism, which says environment shapes society, is near the left and marked rejected. Possibilism, which says nature offers limits and options, is near the right. Below them, political ecology asks who has power over land, water and resources. A note says later approaches add power and decisions.", cap:"From determinism to possibilism, and then to political ecology."},
      "Possibilism has a weakness too. It can make it sound as if people can overcome any limit. Droughts, rising seas and falling aquifers are real limits, and some choices only work for those who can pay.",
      "Later geographers added more questions. **Cultural ecology**, from the 1950s, studied how societies adapt to their surroundings, such as how herders manage dry grassland. **[[political-ecology|Political ecology]]** grew in the 1970s and 1980s. It asks who has power over land, water and resources, and who pays the costs. In 1987, Piers Blaikie and Harold Brookfield wrote *Land Degradation and Society*. They argued that land damage must be explained by the choices and pressures that land users face. Nature alone, or the users alone, can’t explain it.",
      "This unit has used political ecology again and again. Think of the Aral Sea, Nauru’s phosphate, Punjab’s free electricity and Bhopal. Each time, we asked three things. What did nature allow? What did people choose? Who had the power to choose?",
      {ex:"**Case (invented):** a river delta floods badly. Poor families living on the lowest land lose their homes. Richer families on higher ground are safe.\n\n**1. A determinist explanation** would say: “Delta people are poor because floods make them so.” This ignores choices and treats the environment as fate.\n\n**2. A possibilist explanation** would say: “The delta floods, but people can choose to build embankments, raise houses or use flood warnings.” Better, but it doesn’t ask who can afford those choices.\n\n**3. A political ecology explanation** would ask: “Who decided where embankments were built? Why do poor families live on the lowest land? Who owns the higher ground? Who pays for warnings?” This explains why the same flood harms some people much more than others: Unit 6 called this [[hazard-exposure|exposure]] and [[disaster-vulnerability|vulnerability]].\n\n**Common mistake:** thinking these are three equal “opinions”. Determinism was rejected for good reasons. Possibilism and political ecology are both used today, and they work best together.", label:"Example: one flood, three explanations"}
    ]},
    {h:"Sustainable development", body:[
      "In 1987, a UN commission led by Gro Harlem Brundtland of Norway published a report, *Our Common Future*. It gave the best-known definition of **[[sustainable-development|sustainable development]]**. In plain words, it is growth that meets today’s needs without taking away what future people will need.",
      {ex:"“Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.”\n\n(*Our Common Future*, Chapter 2, 1987)", label:"The Brundtland definition"},
      {h:"The Brundtland Commission"},
      {table:[["", "The World Commission on Environment and Development"], ["Set up", "1983, by the UN General Assembly"], ["Chair", "Gro Harlem Brundtland, who served as prime minister of Norway"], ["How it worked", "It held public hearings around the world, listening to officials, scientists, business people and citizens"], ["Report", "*Our Common Future*, 1987"], ["What followed", "It called for an international meeting, which later took place in Rio de Janeiro, Brazil"]]},
      "The idea joins three goals that are often drawn as overlapping circles: a healthy **environment**, a working **economy**, and a fair **society**. The 17 Sustainable Development Goals, adopted in 2015 ([[agenda-2030]]), are the best-known attempt to turn it into targets. Several SDGs appeared in this unit: clean water (6), clean energy (7), life below water (14) and life on land (15).",
      "Most people accept this goal. But they disagree about what it asks us to do:",
      {list:[
        "**[[weak-sustainability|Weak sustainability]]** holds that natural resources can be replaced by other kinds of wealth, such as machines, knowledge or savings, as long as total wealth does not fall. Norway’s oil fund (Lesson 2) follows this logic.",
        "**[[strong-sustainability|Strong sustainability]]** holds that some natural systems, such as a stable climate, fertile soil or biodiversity, can’t be replaced and must be kept. The idea of [[planetary-boundaries|planetary boundaries]] fits this view.",
        "**Green growth** supporters say economies can keep growing and cut harm to nature at the same time. Clean technology and better rules make this possible. Some countries’ emissions have fallen while their economies grew.",
        "**Degrowth** supporters argue that rich countries must reduce total production and consumption, because cutting harm fast enough while growing is unlikely. Critics answer that this would hurt jobs and that poorer countries still need growth."
      ]},
      "International Studies, Unit 17 ({{sustainable-development-idea}}) and Unit 18 (the SDGs) go deeper into these debates. For a geographer, each view makes claims about real places and real data. Those claims can be checked."
    ]},
    {h:"Where you’ll see this", body:[
      "The ideas in this lesson are part of what you read and see online every day.",
      {table:[["Where", "What to notice"], ["**“Sustainable” products**", "Ask which meaning of sustainability a claim uses, and what evidence supports it. Some governments now restrict vague claims such as “eco-friendly” unless the company can prove them."], ["**SDG data**", "Free online databases show each country’s progress on the goals in this unit."], ["**Change over time**", "Google Earth’s free time-lapse shows satellite images going back several decades."], ["**Posts and comments**", "When a post explains a country’s poverty by its climate or its people’s “character”, you are reading environmental determinism. Ask what decisions and powers it leaves out."]]}
    ]},
    {h:"A send-off for the Geography primer", body:[
      "This is the last lesson of the Geography primer. Thank you for working through it.",
      "Look at how far you have come. In **Unit 5** you learned to read maps: location, scale, projections, thematic maps and the names and borders that maps show differently. In **Unit 6** you studied climate, landforms and hazards, and why the same earthquake or storm harms some places far more than others. In **Unit 7** you looked at people: population, cities and movement. In this unit you followed resources, water, farms, forests, energy, living things and pollution, and asked who gains, who pays and who decides.",
      "You also practiced a way of looking at the world. Some habits are worth keeping:",
      {list:[
        "**Ask “where, and why there?”** Every pattern on a map has causes in nature and in people’s decisions.",
        "**Check the scale and the date.** A world average can hide huge regional differences, and every figure belongs to a year.",
        "**Compare in more than one way.** Totals, per person and over history often tell different stories.",
        "**Read the source.** FAO, UN-Water, the IEA, WHO, the USGS and national statistics offices publish their data for free.",
        "**Name decisions, not peoples.** Explain problems by what governments, companies and others did, with evidence, never by a group’s supposed character.",
        "**Look at both sides of a real debate.** State each position the way its supporters would, then check it against the data."
      ]},
      "**Where next?** The **History primer** (Units 9–12 of the Social Science Primers) comes next in this track. It adds the past that shaped every map, border and city you have studied. Later, to see how countries deal with these issues together, go to **International Studies, Units 14–18**: economics for international affairs (Unit 14), the world economy (Unit 15), development (Unit 16), environment and climate (Unit 17) and the SDGs (Unit 18). And if you skipped Sociology (Units 1–4), it looks at the same world from another angle.",
      "The world can look too big and too complicated to understand. Geography gives you a way in: a place, a map, a number with a date, and a question about why. Keep asking it."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Climate decides how people behave.","Geographers rejected this idea. Nature sets limits and gives options, and people choose."],["If environment doesn’t decide, it doesn’t matter.","Climate, soil, water and hazards shape what is easy or hard; possibilism keeps those limits in view."],["Sustainable development has one agreed meaning.","People disagree: weak vs strong sustainability, green growth vs degrowth."],["Explaining a problem means blaming the people who live there.","Political ecology explains problems through decisions, power and pressures, with evidence."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["environmental-determinism","possibilism","political-ecology","sustainable-development","weak-sustainability","strong-sustainability","planetary-boundaries","agenda-2030"]}
    ]}
   ],
   try:[
    {id:"e2u8-l12-x1", after:1, type:"mcq", q:"Which is the strongest reason geographers rejected environmental determinism?", options:[
      {t:"The same environment has supported very different societies over time, so it can’t decide them", ok:true, why:"Right. Climate stayed similar while societies changed, which determinism can’t explain."},
      {t:"Climate has no effect at all on what people can grow, build or do in a place", why:"Climate clearly matters; geographers rejected the claim that it decides society."},
      {t:"Satellites proved it wrong", why:"It was rejected long before satellites, for reasons of logic, evidence and fairness."},
      {t:"It was too complicated", why:"It was rejected for being too simple and for ranking peoples."}
    ]},
    {id:"e2u8-l12-x2", after:2, type:"sort", q:"Which approach does each explanation come from?", buckets:["Determinism","Possibilism","Political ecology"], items:[
      {t:"People in hot climates are less hard-working", b:0, why:"This claims climate decides character, the core of determinism (and a rejected claim)."},
      {t:"The steep slopes limited farming until people built terraces", b:1, why:"Nature sets a limit; people choose a way around it."},
      {t:"Soil eroded because tenants had no secure rights, so they couldn’t invest in terraces", b:2, why:"It explains damage by power and rights."},
      {t:"Desert peoples dug qanats to bring groundwater to fields", b:1, why:"People chose a technology to use what nature offered."},
      {t:"A dam was built where it helped city power users, and fishing villages downstream bore the cost", b:2, why:"It asks who decided and who paid."},
      {t:"Mountain environments make people independent by nature", b:0, why:"A claim that environment decides character."}
    ]},
    {id:"e2u8-l12-x3", after:3, type:"match", q:"Match each view to its main claim.", pairs:[
      ["Weak sustainability","Natural resources can be replaced by other kinds of wealth","Total wealth must not fall."],
      ["Strong sustainability","Some natural systems can’t be replaced and must be kept","Planetary boundaries fit this view."],
      ["Green growth","Economies can grow while cutting environmental harm","Clean technology and better rules."],
      ["Degrowth","Rich countries must reduce total production and consumption","Cutting harm fast enough while growing is unlikely, they argue."]
    ]},
    {id:"e2u8-l12-x4", after:3, type:"mcq", q:"Which sentence quotes the Brundtland Report’s definition of sustainable development?", options:[
      {t:"Development that protects nature by keeping people out of it", why:"That describes fortress conservation, not the Brundtland definition."},
      {t:"Development that meets the needs of the present without compromising the ability of future generations to meet their own needs", ok:true, why:"Correct. This is the 1987 definition from *Our Common Future*."},
      {t:"Development that maximizes growth in GDP each year", why:"The definition is about needs across generations, not GDP growth."},
      {t:"Development that uses only renewable resources. No country may ever take oil, coal, gas or metal ore out of the ground again", why:"The definition does not ban non-renewable resources."}
    ]},
    {id:"e2u8-l12-x5", after:5, type:"order", q:"Put the units of the Geography primer in order, from first to last.", items:[
      {t:"Unit 5: Maps, scale and place", why:"The primer starts with how to read and question maps."},
      {t:"Unit 6: Climate, landforms and natural hazards", why:"Then the physical world and its hazards."},
      {t:"Unit 7: People: population, cities and movement", why:"Then people and where they live."},
      {t:"Unit 8: Resources, land use and the environment", why:"Finally, how people use and change their environment."}
    ]},
    {id:"e2u8-l12-x6", after:5, type:"explain", q:"Choose one case from this unit. Explain it with political ecology. What did nature allow? What did people choose? Who had the power to choose?", size:"3–5 sentences", model:"In the Aral Sea case, nature offered two large rivers flowing through dry plains. Soviet planners chose to divert them into canals to grow cotton, knowing less water would reach the lake. The farmers, fishers and towns around the lake had little say. The lake shrank, fishing collapsed and salty dust harmed health, while the decision-makers were far away. Political ecology explains the disaster through these decisions and this power, not through nature alone or the people who lived there.", points:["Says what the environment offered or limited","Names who made the decision","Says who bore the costs","Explains through power and decisions, not a group’s character"]}
   ],
   apply:{
    intro:"Close the primer by reading one primary text and planning your next steps. Reading and reflection only.",
    tasks:[
     {t:"Read the Brundtland definition in its setting", how:[
       "Find a free copy of *Our Common Future*, the 1987 Brundtland Report, on a UN website. Open Chapter 2, “Towards Sustainable Development”.",
       "Read the first page, where the definition appears. Note the two key ideas the report says it contains.",
       "Write whether this definition looks closer to weak or strong sustainability, and why."
     ], write:"The definition… The two key ideas the report names… Weak or strong, and why…"},
     {t:"Plan your next steps", how:[
       "Look back at your notes from Units 5–8.",
       "Write down the three ideas you found most useful and one question you still have.",
       "Choose your next unit. You could go on to the History primer (Units 9–12), or pick International Studies, Units 14–18. Or go back to Sociology (Units 1–4) if you haven’t done it."
     ], write:"Three useful ideas… One open question… My next unit and why…"}
    ],
    proof:"Notes on the Brundtland definition and the two key ideas the report names, with a reasoned view on weak or strong sustainability. A short plan with three ideas, one question and your next unit."
   },
   sources:[{t:"Stallins, J.A. (2012), Scale, causality, and the new organism–environment interaction, Geoforum 43", url:"https://doi.org/10.1016/j.geoforum.2011.10.011"},{t:"Melero i Bellmunt, J. (1985), Lucien Febvre: un mestratge sense hereus?, Documents d’Anàlisi Geogràfica 6", url:"https://doi.org/10.5565/rev/dag.1369"},{t:"Hickel, J. & Kallis, G. (2020), Is Green Growth Possible?, New Political Economy 25(4)", url:"https://doi.org/10.1080/13563467.2019.1598964"},{t:"United Nations (1987), Report of the World Commission on Environment and Development: Our Common Future, UN document A/42/427", url:"https://digitallibrary.un.org/record/139811"},{t:"NASA (2020), Apollo 8: Earthrise", url:"https://www.nasa.gov/image-article/apollo-8-earthrise/"},{t:"UNESCO World Heritage Centre: Rice Terraces of the Philippine Cordilleras", url:"https://whc.unesco.org/en/list/722/"}],
   read:[
    {book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “The Human-Environment Relationship”", note:"A short reading on environmental determinism and possibilism."},
    {book:"wced87", where:"Chapter 2 “Towards Sustainable Development”", note:"The source of the definition. Read its opening paragraphs; the two key concepts it names are “needs” and “limitations”."}
   ]
  },
  ],
  checkpoint:["e2u8-q02","e2u8-q08","e2u8-q14","e2u8-q20","e2u8-q26","e2u8-q32","e2u8-q38","e2u8-q44","e2u8-q50","e2u8-q56","e2u8-q62","e2u8-q68"],
  cpBank:[
   {id:"e2u8-cp01", lesson:"e2u8-l1", level:1, q:"For centuries, a kind of seaweed washed onto a coast and was left to rot. Then a factory learned to turn it into a food thickener, and people began harvesting it. Which idea from the unit does this show?", options:[
     {t:"A non-renewable resource running out", why:"Nothing ran out. A material gained a use."},
     {t:"Dutch disease, because a new export pushes up the value of the currency", why:"Nothing here is about currency or other exports."},
     {t:"A material becoming a resource through knowledge and demand", ok:true, why:"Correct. In Zimmermann’s words, resources are not, they become."},
     {t:"Land sparing", why:"Land sparing is about higher yields reducing the need for new farmland."}]},
   {id:"e2u8-cp02", lesson:"e2u8-l3", level:1, q:"A country’s water stress (SDG 6.4.2) is 82%. Which UN-Water category is it in?", options:[
     {t:"Medium", why:"Medium is 50–75%."},
     {t:"High", ok:true, why:"Right. High is 75–100%."},
     {t:"Critical", why:"Critical is above 100%."},
     {t:"Low, because the country still has 18% of its water left over to use", why:"Low is 25–50%; the 18% left over does not change the category."}]},
   {id:"e2u8-cp03", lesson:"e2u8-l5", level:1, q:"Every dry season, Bataar’s family moves its goats and camels to wells and pastures in the hills, then returns to the plains when the rains come. Which farming system is this?", options:[
     {t:"Shifting cultivation, because the family moves from place to place", why:"Shifting cultivation moves crop plots in forest areas; this family moves herds."},
     {t:"Plantation farming", why:"Plantations are large estates growing one crop for export."},
     {t:"Intensive wet-rice farming", why:"Wet rice needs flooded fields, not moving herds."},
     {t:"Pastoralism", ok:true, why:"Correct. Herders move animals with the seasons to find grass and water."}]},
   {id:"e2u8-cp04", lesson:"e2u8-l2", level:2, q:"In an invented year, world output of a battery metal is 60,000 tonnes, and one country mines 45,000 tonnes. A strike closes its mines for a month. What is the most likely effect?", options:[
     {t:"Prices for buyers everywhere rise, because 75% of supply depends on one country", ok:true, why:"Right. 45,000 ÷ 60,000 = 75%. Concentrated supply spreads a local disruption worldwide."},
     {t:"Almost nothing, because other countries make 75% of the supply and can easily replace it", why:"The other countries make only 25%; the striking country makes 75%."},
     {t:"The metal becomes a renewable resource", why:"A strike does not change how a metal forms."},
     {t:"Reserves of the metal fall to zero", why:"A strike stops production; it does not remove the deposits."}]},
   {id:"e2u8-cp05", lesson:"e2u8-l4", level:2, q:"Two invented countries share a river. The upstream one opens a large dam, and the downstream one reports fewer fish and less mud on its floodplain fields. They have no treaty. Based on the unit, what is the most useful next step?", options:[
     {t:"The downstream country should cut off trade until the dam is removed", why:"Cutting ties removes the channels used to settle such problems."},
     {t:"Nothing can be done, because upstream countries own all the water that starts on their land", why:"International rules ask for fair use and no significant harm; there is no simple ownership rule."},
     {t:"Agree a basin body to share data, plan releases and study effects on fish and sediment", ok:true, why:"Correct. Research finds tension is highest when big changes come without such institutions."},
     {t:"Build a second dam downstream to trap the remaining mud", why:"That would trap even more sediment."}]},
   {id:"e2u8-cp06", lesson:"e2u8-l6", level:2, q:"An invented farming region adopted high-yielding wheat and rice with free power for pumps. Its aquifer is recharged by 70 million m³ a year, but farms pump 120 million m³. Which two ideas from the unit explain the problem?", options:[
     {t:"Dutch disease and the resource curse", why:"These are about resource income and currencies, not groundwater."},
     {t:"Possibilism and the von Thünen model, since farmers chose crops by distance to market", why:"Neither explains why the aquifer is falling."},
     {t:"A Green Revolution cost, and taking more than the aquifer’s sustainable yield", ok:true, why:"Right. Pumping exceeds recharge by 50 million m³ a year, encouraged by free power, as in northwest India."},
     {t:"Eutrophication and salinization", why:"These can occur on irrigated land, but the problem described is falling groundwater."}]},
   {id:"e2u8-cp07", lesson:"e2u8-l7", level:2, q:"In an invented savanna region far from any desert, several drought years come after grazing rules were removed and herds doubled. Grass cover disappears and soil blows away. How should this be described?", options:[
     {t:"Desertification, caused by drought and land use together", ok:true, why:"Correct. It is land degradation in a dryland, with both climatic and human causes."},
     {t:"Not desertification, because there is no desert nearby that could spread into the region", why:"Desertification does not require a nearby desert."},
     {t:"Natural change only, because drought caused it", why:"The removal of grazing rules and doubled herds also played a part."},
     {t:"Deforestation", why:"The loss here is grass cover on a savanna, described as land degradation."}]},
   {id:"e2u8-cp08", lesson:"e2u8-l8", level:2, q:"An invented country clears 30,000 ha of old rainforest a year and plants 45,000 ha of fast-growing pine on old farmland. Its report says forests are “growing”. What is the most careful reading?", options:[
     {t:"Forests are growing, so biodiversity is clearly improving too", why:"Young single-species plantations support fewer species than old rainforest."},
     {t:"Net forest change is −75,000 ha", why:"Planting is a gain: 45,000 − 30,000 = +15,000 ha."},
     {t:"The country has stopped deforestation completely", why:"It still clears 30,000 ha a year."},
     {t:"Net area grows by 15,000 ha, but old rainforest and its species are still being lost", ok:true, why:"Right. This combines net change (Lesson 8) with the value of natural habitat for biodiversity (Lesson 10)."}]},
   {id:"e2u8-cp09", lesson:"e2u8-l9", level:3, q:"Invented Country A emits 600 million tonnes of CO₂ a year with 40 million people. Country B emits 1,200 million tonnes with 600 million people. Which statement is correct?", options:[
     {t:"B is the larger emitter in total, but A emits 15 t per person against B’s 2 t", ok:true, why:"Correct. 600 ÷ 40 = 15 and 1,200 ÷ 600 = 2. Rankings change with the measure."},
     {t:"B is more responsible in every sense, because its total emissions are twice as large as A’s", why:"Per person, A emits far more; historical emissions are not given."},
     {t:"A and B emit the same per person", why:"A emits 15 t and B 2 t per person."},
     {t:"Per-person figures can’t be calculated without knowing their energy mix", why:"Per person = total ÷ population; the energy mix isn’t needed."}]},
   {id:"e2u8-cp10", lesson:"e2u8-l11", level:3, q:"A rich country ships used electronics, labeled “for reuse”, to a city where workers burn cables in the open to recover copper next to homes. Which pair of ideas from the unit fits best?", options:[
     {t:"Point-source pollution only, because one ship carried the goods", why:"The ship is not the source of the smoke; the harm comes from many open fires."},
     {t:"E-waste and environmental justice: the harm falls on people who didn’t make the waste", ok:true, why:"Right. The costs land on workers and neighbors far from the people who used the products."},
     {t:"Land sparing and green growth", why:"These are about yields and economic growth, not waste."},
     {t:"Possibilism: the workers chose this freely, so no one else bears any responsibility", why:"Choices are shaped by poverty and trade; exporters and rules also matter."}]},
   {id:"e2u8-cp11", lesson:"e2u8-l10", level:3, q:"A government creates a national park and orders the forest community living there to leave, saying people harm wildlife. A court later finds the community’s land rights were violated. Which two ideas from the unit fit this case?", options:[
     {t:"Environmental determinism and the water cycle", why:"Neither describes a conflict over land rights and conservation."},
     {t:"Fortress conservation, and the question of who has power over the land", ok:true, why:"Correct. Keeping the people out is fortress conservation. Asking who decides is political ecology (Lesson 12)."},
     {t:"Invasive species and eutrophication", why:"These are drivers of biodiversity loss and water pollution, not land rights."},
     {t:"Weak sustainability, because money paid to the people later can replace the forest they lost", why:"The case is about rights and exclusion, not about replacing natural capital."}]},
   {id:"e2u8-cp12", lesson:"e2u8-l12", level:3, q:"A small invented island’s rock was mined for decades by a foreign company. The profits left the island, and the land was left bare. A student writes: “The islanders are poor because their island is small and rocky.” What is the strongest correction?", options:[
     {t:"The student is right: small islands are always poor because of their environment", why:"This is environmental determinism, which geographers rejected."},
     {t:"Mining had no effect, so the cause must be the islanders’ culture", why:"This blames a people’s character. It ignores the mining decisions and the damage they caused."},
     {t:"Ask who controlled the mining, where the profits went and who bears the damage", ok:true, why:"Correct. Like Nauru (Lesson 1), the case is explained by decisions and power, as political ecology does (Lesson 12)."},
     {t:"Rock is a flow resource, so the island will soon recover without any help or repair work", why:"Mined rock is non-renewable, and bare land does not recover on its own quickly."}]}
  ],
  codex:[
   {id:"resources-geography", title:"Natural resources: what they are and where they are", aka:["natural resources","renewable and non-renewable resources","reserves","resource curse"], tags:["geography","resources","environment"],
    summary:"How something becomes a resource, how resources are classified, why reserves change, and why uneven resources raise questions of trade, power and responsibility.",
    levels:{
     starter:[
      "A **[[natural-resource|natural resource]]** is anything from nature that people use: water, soil, fish, forests, sunlight, oil, copper or sand.",
      "Something becomes a resource only when people know how to use it and want it. Uranium colored glass in the 1800s and became an energy resource in the 1950s. The economist Erich Zimmermann summed this up in 1933: “Resources are not, they become.”",
      "Geographers sort resources by how quickly nature replaces them. **Flow resources** such as sunlight and wind can’t be used up. **Renewable resources** such as fish and forests grow back, but can run down if people take too much. **Non-renewable resources** such as oil and metal ores are a fixed amount on any human time scale.",
      "Resources are spread very unevenly, because geology, climate and history put them in some places and not others. So places trade, and some countries depend heavily on others for things they need."
     ],
     builder:[
      "**Sustainable yield.** A renewable stock stays healthy only if people take no more than it renews each year. Cod off Newfoundland collapsed after heavy fishing, and Canada closed the fishery in 1992. Aquifers with “fossil water”, such as the Nubian Sandstone Aquifer under Chad, Egypt, Libya and Sudan, hardly refill, so pumping them works like using a non-renewable resource.",
      "**Reserves and resources.** Geologists separate all the deposits that may exist (resources) from the part that is known and profitable to extract now (**[[mineral-reserve|reserves]]**). Reserves grow when prices rise or technology improves, and shrink when prices fall.",
      "**The reserves-to-production ratio** divides reserves by one year’s output. With USGS figures for 2025, the DRC’s cobalt reserves (6,000,000 t) divided by its production (230,000 t) give about 26 years. This is a snapshot, not a countdown.",
      "**Supply concentration.** To measure it, divide a country’s output by world output. USGS estimates that the DRC mined about 230,000 of 310,000 tonnes of cobalt in 2025 (about 74%), and that Australia, China and Chile together mined about 72% of the world’s lithium. Concentrated supply means a disruption in one place can raise prices everywhere, which is why governments list [[critical-minerals]]."
     ],
     pro:[
      "**The resource curse debate.** From the 1990s, researchers found that many economies dependent on oil or minerals grew more slowly than similar economies. Proposed mechanisms include dutch disease (a boom raises the currency and hurts other exports), volatile prices, and weaker accountability when governments depend on resource income rather than taxes ([[rentier-state]]). Others argue the pattern depends on how dependence is measured and on institutions. Botswana (diamonds, shared ownership with De Beers), Norway (a sovereign wealth fund) and Chile (budget rules for copper income) are common counterexamples.",
      "**Transparency and due diligence.** The Extractive Industries Transparency Initiative (2003) asks member countries to publish payments from extractive companies to governments. The OECD’s due diligence guidance asks companies to identify and reduce risks such as child labor in mineral supply chains. In 2016, Amnesty International and Afrewatch traced hand-dug DRC cobalt, sometimes dug by children, into named companies’ supply chains.",
      "**Who bears the cost.** Nauru’s phosphate was mined from 1906, from 1920 by the British Phosphate Commissioners of Australia, New Zealand and the UK, leaving much of the island’s interior bare. Nauru took Australia to the International Court of Justice in 1989, and the case was settled in 1993. The case is often used to show that the gains and the damage from a resource can fall on different people, and that responsibility can be traced to decisions."
     ]
    },
    related:["water-geography","energy-geography","human-environment-debate"],
    read:[{book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Nonrenewable Energy Resources”"}],
    sources:[{t:"USGS Mineral Commodity Summaries 2026: Cobalt", url:"https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-cobalt.pdf"},{t:"USGS Mineral Commodity Summaries 2026: Lithium", url:"https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf"}],
    checked:"2026-12"},
   {id:"water-geography", title:"Water: the cycle, water stress and shared rivers", aka:["water cycle","water stress","SDG 6.4.2","transboundary waters"], tags:["geography","water","environment","SDGs"],
    summary:"Where Earth’s fresh water is, who uses it, how the SDGs measure water stress, the two kinds of scarcity, and how countries share rivers.",
    levels:{
     starter:[
      "The **[[water-cycle|water cycle]]** moves water between the oceans, the air and the land. The sun evaporates water; it condenses into clouds, falls as rain or snow, then runs off into rivers or soaks into the ground.",
      "Very little of Earth’s water is fresh. The US Geological Survey, using Igor Shiklomanov’s estimates, says about 96.5% is in the oceans and about 2.5% is fresh. Of the fresh water, about 69% is ice and about 30% is underground. Rivers and lakes hold only a small part.",
      "Farming uses most of the fresh water people take. FAO data for 2023 show agriculture taking about 72% of withdrawals, industry 15% and services 13%.",
      "Many rivers cross borders. UN-Water (2021) counts 286 shared river and lake basins and 592 shared aquifers, and 153 countries have land in at least one."
     ],
     builder:[
      "**Water stress (SDG 6.4.2)** = freshwater withdrawn ÷ (renewable fresh water − environmental flow requirements) × 100. UN-Water’s categories: below 25% no stress, 25–50% low, 50–75% medium, 75–100% high, above 100% critical. A value above 100% means a country uses fossil groundwater, desalination or reuse. FAO reports global water stress of 17.6% in 2023, with severe scarcity in Northern Africa and Western Asia.",
      "**Two kinds of scarcity.** [[physical-water-scarcity|Physical scarcity]] means not enough water in a place. [[economic-water-scarcity|Economic scarcity]] means water is nearby but pipes, pumps, treatment or money are missing. WHO and UNICEF report that in 2024, 2.1 billion people lacked safely managed drinking water and 3.4 billion lacked safely managed sanitation.",
      "**Withdrawal and consumption.** Water withdrawn may return to a river; water consumed does not. Trade in food moves **[[virtual-water|virtual water]]**, a term from the geographer Tony Allan.",
      "**Upstream and downstream.** Upstream countries often want dams and irrigation; downstream countries want flow, fish, sediment and warnings. A dam can help by storing water for the dry season and harm by trapping sediment."
     ],
     pro:[
      "**Agreements.** Examples include the International Commission for the Protection of the Rhine (1950), strengthened after the 1986 Sandoz chemical fire near Basel; the Senegal River Basin Development Organization (1972), whose members jointly own the main dams; the Mekong Agreement (1995), whose upstream states China and Myanmar are dialogue partners; and the Indus Waters Treaty (1960). In April 2025 India said it would hold the Indus treaty “in abeyance”, and Pakistan rejected this. Global rules come from the UN Water Convention (1992, opened to all in 2016) and the Watercourses Convention (1997, in force 2014): equitable and reasonable use, and no significant harm.",
      "**Conflict or cooperation.** Aaron Wolf and colleagues’ event data for the late 20th century found cooperative events outnumbering conflictive ones and no modern war fought only over water. Tension rises when large changes come without institutions. The SDG Report 2025 notes only 43 of 153 sharing countries had operational arrangements covering at least 90% of their shared basins.",
      "**Responsibility.** The Aral Sea shrank after Soviet planners diverted the Amu Darya and Syr Darya for cotton irrigation from the 1960s. NASA imagery shows the eastern South Aral Sea dry by 2014; the Kok-Aral dam (2005) restored the northern part. Integrated water resources management ([[iwrm]]) and the human right to water ([[human-right-to-water]]) are the main policy frameworks discussed in International Studies, Unit 18."
     ]
    },
    related:["resources-geography","farming-and-land-use"],
    read:[{book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Preservation of Natural Resources”"}],
    sources:[{t:"USGS Water Science School: Where is Earth’s water?", url:"https://www.usgs.gov/water-science-school/science/where-earths-water"},{t:"FAO SDG indicator 6.4.2: Level of water stress", url:"https://www.fao.org/sustainable-development-goals-data-portal/data/indicators/642-water-stress/2/en"},{t:"UN-Water: Transboundary waters", url:"https://www.unwater.org/water-facts/transboundary-waters"},{t:"Philip Micklin (1988), Desiccation of the Aral Sea: a water management disaster in the Soviet Union, Science 241", url:"https://soviethistory.msu.edu/assets/pdf/micklin.pdf"}],
    checked:"2026-12"},
   {id:"farming-and-land-use", title:"Farming, land use and land degradation", aka:["agriculture","von Thünen","Green Revolution","desertification"], tags:["geography","agriculture","land use","environment"],
    summary:"Farming systems, the von Thünen model, the Green Revolution’s gains and costs, and land degradation and desertification, with cases of damage and restoration.",
    levels:{
     starter:[
      "Farming is the biggest way people change land. The FAO counts about 4.8 billion hectares of agricultural land (2023), more than a third of all land; roughly two-thirds of it is meadow and pasture.",
      "**[[subsistence-agriculture|Subsistence]]** farms grow food mainly for the household; **[[commercial-agriculture|commercial]]** farms grow mainly for sale. **Intensive** farms use a lot of labor or inputs on small areas; **extensive** farms use large areas with few inputs. Systems include [[shifting-cultivation]], [[pastoralism]], wet-rice farming, plantations and mixed farming.",
      "The **[[green-revolution|Green Revolution]]** (1960s–1980s) spread high-yielding wheat and rice, with fertilizer, irrigation and state support, and greatly raised harvests in much of Asia and Latin America.",
      "**[[desertification|Desertification]]** is land degradation in drylands from climate and human causes, not deserts spreading outward."
     ],
     builder:[
      "**Von Thünen (1826).** On a flat plain around one market, each use pays a land rent = yield × (price − cost) − yield × transport rate × distance. Perishable or bulky goods win near the market; cheap-to-carry goods win further out. The rings are less neat today, but peri-urban farms around cities still follow the logic.",
      "**Green Revolution numbers.** Prabhu Pingali’s 2012 review describes cereal production in developing countries roughly tripling while cropland grew about 30%, so yields rose about 2.3 times. This spared land from clearing (land sparing).",
      "**Costs.** Groundwater fell fast in northwest India, where free or cheap power made pumping almost costless; Punjab passed a law in 2009 to delay rice planting. Fertilizer runoff, pesticide harm, salinization and loss of crop diversity (monoculture) followed in many places. Sub-Saharan Africa gained less, because of rain-fed farming, less research on its staples, and weaker roads and credit.",
      "**Land degradation.** Forms include [[soil-erosion]], nutrient loss, [[salinization]], compaction and loss of plant cover. The UNCCD’s *Global Land Outlook* (2022) estimated up to 40% of land is degraded."
     ],
     pro:[
      "**Named causes and responses.** The 1930s Dust Bowl followed the plowing of Great Plains grassland under high prices and land policies; the US created the Soil Conservation Service in 1935. Clearing native vegetation in southwestern Australia and the Murray–Darling Basin caused dryland salinity. Soviet irrigation salted fields around the Aral Sea.",
      "**Restoration.** Farmer-managed natural regeneration in Niger (from the 1980s, helped by changes to forestry rules), the World Bank-supported Loess Plateau project in China (from 1994) and the African Union’s Great Green Wall (2007) are the best-known cases. SDG target 15.3 aims for land degradation neutrality by 2030.",
      "**Debates.** Supporters of large land deals ([[large-scale-land-acquisition]]) point to investment; critics point to lost customary rights. The FAO’s 2012 Voluntary Guidelines on the Responsible Governance of Tenure set standards. On future food production, technology-led yield growth and [[agroecology]] are often presented as rivals; many researchers argue the right mix depends on place. Political ecology (Blaikie and Brookfield, 1987) explains land degradation through the pressures and decisions land users face."
     ]
    },
    related:["water-geography","forests-and-deforestation","human-environment-debate","green-revolution"],
    read:[{book:"hgeog", where:"Chapter 10 “Agriculture and Food”"}],
    sources:[{t:"Introduction to Human Geography (Dorrell & Henderson), Chapter 10 “Agriculture and Food” (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography_(Dorrell_and_Henderson)/10%3A_Agriculture_and_Food"},{t:"Pingali, P.L. (2012), Green Revolution: Impacts, limits, and the path ahead, PNAS 109(31)", url:"https://doi.org/10.1073/pnas.0912953109"},{t:"NASA Earth Observatory: World of Change: Shrinking Aral Sea", url:"https://science.nasa.gov/earth/earth-observatory/world-of-change/aral-sea/"}],
    checked:"2026-12"},
   {id:"forests-and-deforestation", title:"Forests and deforestation", aka:["deforestation","FRA 2025","net forest change","imported deforestation"], tags:["geography","forests","environment","climate"],
    summary:"What forests do, FAO’s 2025 figures on deforestation and net change, the drivers by region, and the policies and actors that have changed the trend.",
    levels:{
     starter:[
      "FAO’s *Global Forest Resources Assessment 2025* counts 4.14 billion hectares of forest, about 32% of the world’s land. Nearly half is in the tropics.",
      "Forests store carbon, protect water and soil, hold much of the world’s land biodiversity, and support the livelihoods of hundreds of millions of people, including many Indigenous peoples.",
      "**[[deforestation|Deforestation]]** means turning forest into other land uses. It slowed from 17.6 million hectares a year in 1990–2000 to 10.9 million hectares a year in 2015–2025. Because some forest grows back or is planted, the net loss was smaller: 4.12 million hectares a year in 2015–2025.",
      "Turning forest into farmland and pasture is the main driver worldwide."
     ],
     builder:[
      "**Deforestation vs net change.** [[net-forest-change|Net change]] = forest expansion − deforestation. For 2015–2025: 6.78 − 10.9 = −4.12 million ha a year, about 0.1% of forest area. Reporting the net figure as “deforestation” hides most clearing.",
      "**Regions.** FRA 2025 reports the largest declines in naturally regenerating forest in Africa and South America, and an increase in Europe. Drivers include cattle and soy in Amazonia, oil palm and pulpwood plantations and peat fires in Indonesia and Malaysia, cocoa and small farms in West Africa, and farm expansion into the dry Gran Chaco.",
      "**Climate.** The Global Carbon Project’s 2026 budget finds that Brazil, Indonesia and the DRC produced over half of land-use CO₂ emissions over 2016–2025.",
      "**Quality.** A young single-species plantation does not replace old natural forest for carbon or species. Forest gain at home can coexist with imported deforestation through trade."
     ],
     pro:[
      "**Policy and responsibility.** Brazil’s Amazon clearing fell by roughly four-fifths between 2004 and 2012 after satellite alerts, inspections, fines, credit limits and the 2006 soy moratorium by traders. It rose when enforcement weakened in the late 2010s and fell again from 2023. Indonesia halted new licenses in primary forest and peatland in 2011 (permanent from 2019), and its courts fined plantation companies over fires after 2015. Costa Rica rebuilt forest cover by paying landowners from the late 1990s. The EU’s 2023 deforestation regulation requires proof that listed commodities are not from recently deforested land; its start was delayed and it is debated.",
      "**Shared responsibility.** Clearing is done by producers, but traders, buyers, financiers and importing countries’ demand all shape it. Supply-chain rules try to assign responsibility along this chain.",
      "**Rights.** Studies in Latin America and elsewhere often find lower deforestation in Indigenous territories with legally recognized rights, though results vary. Exact rates and the share of each driver change between FAO assessments and with methods, so always cite the assessment and period."
     ]
    },
    related:["farming-and-land-use","biodiversity-protected-areas","energy-geography"],
    read:[{book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Preservation of Natural Resources”"}],
    sources:[{t:"FAO: Global deforestation slows, but forests remain under pressure (FRA 2025)", url:"https://www.fao.org/newsroom/detail/global-deforestation-slows--but-forests-remain-under-pressure--fao-report-shows/en"},{t:"Global Carbon Budget 2026: Key messages", url:"https://globalcarbonbudget.org/download/3694/?tmstv=1793969901"}],
    checked:"2026-12"},
   {id:"energy-geography", title:"Energy geography and emissions", aka:["energy mix","total energy supply","energy access","per-person emissions","cumulative emissions"], tags:["geography","energy","climate","environment"],
    summary:"How total energy differs from electricity, why energy mixes differ by place, who lacks energy, and how to compare countries’ emissions in total, per person and over history.",
    levels:{
     starter:[
      "**[[primary-energy|Total energy supply]]** counts all energy used, including fuel for transport and heat. **Electricity** is one part of it.",
      "In 2025, renewables produced 33.8% of the world’s electricity and coal 33.0% (Ember, 2026): the first year renewables passed coal. But fossil fuels still supplied 86% of total energy (Energy Institute, 2026), because transport, heating and heavy industry still run mostly on oil, gas and coal.",
      "Each country’s **[[energy-mix|energy mix]]** reflects its geography and its choices: hydropower where rivers are steep and wet, geothermal along rift valleys, coal where seams are large, oil and gas where fields are rich, and nuclear where governments chose it.",
      "The 2026 *Tracking SDG7* report found 655 million people without electricity, over 560 million of them in sub-Saharan Africa, and about 2 billion cooking with polluting fuels."
     ],
     builder:[
      "**Three ways to compare emissions.** The Global Carbon Budget 2026 gives 2025 fossil CO₂ shares of China 32.3%, the United States 13.1%, India 8.3% and the EU 6.3%; and tonnes per person of 8.8 (China), 14.5 (US), 2.2 (India), 5.4 (EU) and 4.7 (world). Total = per person × population.",
      "**[[cumulative-emissions|Cumulative emissions]]** matter because CO₂ stays in the air for a very long time. Carbon Brief’s 2021 analysis of CO₂ from fossil fuels and land use, 1850–2021, found the United States responsible for 20.3%, China 11.4%, Russia 6.9%, Brazil 4.5%, Indonesia 4.1%, Germany 3.5%, India 3.4% and the UK 3.0%.",
      "**Energy access.** Gaps are mostly rural. Small solar systems and mini-grids often bring power faster than grid extension."
     ],
     pro:[
      "**Sharing duties.** The UN climate regime’s principle of [[cbdr-rc]] accepts that duties differ, but not how. Positions draw on historical responsibility, current emissions, equal per-person shares of the remaining carbon budget, and capability to pay. Each uses real data; choosing between them involves values. International Studies, Unit 17 covers how negotiations handle this.",
      "**Measurement cautions.** Shares of “energy” depend on the accounting method used to convert electricity from wind, solar, hydro and nuclear into primary-energy terms, so check the source’s method. Emissions can also be counted by production (where they are released) or by consumption (where the goods are used); consumption-based figures move some emissions from exporters to importers.",
      "**Transition geography.** Coal-dependent regions face job losses, which partnerships such as [[jetp]] aim to address. New demand for minerals moves environmental pressure to mining regions (see {{resources-geography}})."
     ]
    },
    related:["resources-geography","pollution-geography","energy-transition-politics"],
    read:[{book:"hgeog", where:"Chapter 13 “Environment and Resources”, sections “Nonrenewable Energy Resources” and “Renewable Energy Sources”"}],
    sources:[{t:"Ember: Global Electricity Review 2026", url:"https://ember-energy.org/latest-insights/global-electricity-review-2026/"},{t:"Energy Institute: Statistical Review of World Energy 2026, summary", url:"https://www.energyinst.org/__data/assets/pdf_file/0004/1822009/Statistical-Review-of-World-Energy-2026-Summary-version.pdf"},{t:"ESMAP: Tracking SDG7 2026 news release", url:"https://www.esmap.org/news/tracking-sdg7-655-million-people-still-without-electricity-underscore-urgent-need-deliver"}],
    checked:"2026-12"},
   {id:"biodiversity-protected-areas", title:"Biodiversity and protected areas", aka:["biodiversity","hotspots","30 by 30","protected areas"], tags:["geography","biodiversity","conservation","environment"],
    summary:"Biodiversity at three levels, where it is concentrated, what drives its loss, progress toward 30 by 30, and the debate between strict and rights-based conservation.",
    levels:{
     starter:[
      "**[[biodiversity|Biodiversity]]** is the variety of life at three levels: genes, species and ecosystems. People depend on it through **[[ecosystem-services|ecosystem services]]** such as pollination, clean water, flood control and medicines.",
      "Biodiversity is richest in the tropics. Islands such as Madagascar and New Zealand have many **endemic species** found nowhere else.",
      "In 2019 the global assessment by IPBES estimated that around 1 million species are threatened with extinction. It ranked the direct drivers: land and sea use change, direct exploitation, climate change, pollution, and invasive alien species.",
      "In 2022 governments agreed to conserve 30% of land and ocean by 2030 ([[thirty-by-thirty]]). The *Protected Planet Report 2024* found 17.6% of land and inland waters and 8.4% of ocean protected or conserved."
     ],
     builder:[
      "**Hotspots.** Norman Myers proposed the idea in 1988, and he and colleagues published the best-known list in 2000. [[biodiversity-hotspot|Hotspots]] are regions rich in endemic plants that have lost most of their original habitat; 36 are now recognized, including Brazil’s Atlantic Forest, the Cape region of South Africa, Southwest China and New Caledonia.",
      "**Invasive species.** Cane toads (introduced to Queensland in 1935), Nile perch in Lake Victoria (1950s) and rats on islands are well-documented cases. Removing invasive predators has let seabirds return to islands such as South Georgia.",
      "**Percentage points.** Moving from 17.6% to 30% is a gap of 12.4 percentage points, which is about 70% more area. In the ocean, 30 ÷ 8.4 ≈ 3.6 times, so protected area must more than triple.",
      "**Quality.** Only about one-fifth of Key Biodiversity Areas were fully covered by protected areas in 2024, and many protected areas lack funding and staff."
     ],
     pro:[
      "**Fortress or rights-based conservation.** Many early parks, from Yellowstone (1872) to colonial reserves in Africa and Asia, excluded the people who lived there. Critics call this [[fortress-conservation]]. In 2017, the African Court on Human and Peoples’ Rights ruled that Kenya had violated the rights of the Ogiek, who had been repeatedly ordered out of the Mau Forest.",
      "**Two views.** Some conservation scientists argue certain species need large areas with little human use and strong legal protection. Others argue that recognizing the rights of [[indigenous-peoples]] and local communities protects nature more effectively and more fairly. The Protected Planet Report 2024 notes that Indigenous and traditional territories cover at least 13.6% more of the world’s land beyond protected areas, while less than 4% of protected coverage is governed by Indigenous peoples and local communities.",
      "**Framework.** Target 3 of the [[kunming-montreal-gbf]] counts “other effective area-based conservation measures” and requires respect for Indigenous rights. See {{biodiversity-governance}} for the negotiations."
     ]
    },
    related:["forests-and-deforestation","pollution-geography","biodiversity-governance"],
    read:[{book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Preservation of Natural Resources”"}],
    sources:[{t:"UNEP: World must act faster to protect 30% of the planet by 2030 (Protected Planet Report 2024)", url:"https://www.unep.org/en/news-and-stories/press-release/world-must-act-faster-protect-30-planet-2030"}],
    checked:"2026-12"},
   {id:"pollution-geography", title:"Pollution, responsibility and environmental justice", aka:["pollution","PM2.5","plastic waste","e-waste","Bhopal","Deepwater Horizon","Minamata"], tags:["geography","pollution","environmental justice","health"],
    summary:"Point and non-point pollution, air pollution and WHO’s guideline, plastics and e-waste, major disasters with the companies responsible, and environmental justice.",
    levels:{
     starter:[
      "**[[point-source-pollution|Point-source pollution]]** comes from one place, such as a factory pipe. **[[non-point-source-pollution|Non-point-source pollution]]** comes from many scattered sources, such as fertilizer running off farms.",
      "Fine particles in the air (**[[particulate-matter|PM2.5]]**) are the most harmful common air pollutant. WHO’s 2021 guideline for the yearly average is 5 µg/m³, and WHO estimates that almost everyone lives where air exceeds its guidelines. Outdoor and household air pollution together cause about 6.7 million early deaths a year (2019 data).",
      "Most plastic waste is not recycled: about 9% in 2019, according to the OECD.",
      "**[[environmental-justice|Environmental justice]]** asks who bears pollution and who has a say. Research often finds the harm falls hardest on poorer communities and groups with less power."
     ],
     builder:[
      "**Comparing with a guideline.** A city with 45 µg/m³ of PM2.5 is at 9 times WHO’s guideline (45 ÷ 5), or 40 µg/m³ above it. WHO also sets interim targets for cities with very high levels.",
      "**Plastics.** The OECD’s *Global Plastics Outlook* (2022) estimated 353 million tonnes of plastic waste in 2019: about 9% recycled, 19% incinerated, about half landfilled and 22% mismanaged. After China banned most plastic waste imports in 2018, shipments moved to Southeast Asia; Basel Convention amendments on plastic waste took effect in 2021.",
      "**E-waste.** The *Global E-waste Monitor 2024* counted 62 million tonnes in 2022, with 22.3% documented as properly collected and recycled. Informal recycling, such as burning cables for copper, harms workers and neighbors.",
      "**Eutrophication** from fertilizer and sewage creates dead zones, for example in the Gulf of Mexico and parts of the Baltic Sea."
     ],
     pro:[
      "**Named disasters.** Minamata, Japan: the Chisso Corporation discharged mercury; Minamata disease was officially recognized in 1956, and the Minamata Convention (2013) is named for its victims. Bhopal, India, December 3, 1984: methyl isocyanate leaked from a plant run by Union Carbide India Limited, majority-owned by Union Carbide Corporation; the official death toll exceeded 5,000 and Union Carbide paid $470 million in a 1989 settlement, which India’s Supreme Court declined to reopen in 2023. Deepwater Horizon, April 20, 2010: the rig exploded while drilling for BP, killing 11 workers; about 4 million barrels of oil were released over 87 days; BP paid $4 billion in criminal penalties (2012) and a $14.9 billion civil settlement (2015). Ogoniland, Nigeria: UNEP’s 2011 assessment documented severe oil contamination.",
      "**Origins of environmental justice.** Protests in Warren County, North Carolina (1982) and the United Church of Christ report *Toxic Wastes and Race in the United States* (1987) shaped the field. At the global scale the idea links to [[climate-justice]].",
      "**Accountability without stereotypes.** Responsibility is assigned to the decisions of companies, governments and industries, with evidence, never to the character of any people."
     ]
    },
    related:["energy-geography","biodiversity-protected-areas","environmental-justice","environmental-sociology"],
    read:[{book:"hgeog", where:"Chapter 13 “Environment and Resources”, section “Pollution”"}],
    sources:[{t:"US EPA: Deepwater Horizon – BP Gulf of Mexico oil spill", url:"https://www.epa.gov/enforcement/deepwater-horizon-bp-gulf-mexico-oil-spill"},{t:"Dawn (AFP): Top court rejects more money for Bhopal gas victims (March 15, 2023)", url:"https://www.dawn.com/news/1742300/top-court-rejects-more-money-for-bhopal-gas-victims"},{t:"Broughton, E. (2005), The Bhopal disaster and its aftermath: a review, Environmental Health 4:6", url:"https://doi.org/10.1186/1476-069X-4-6"}],
    checked:"2026-12"},
   {id:"human-environment-debate", title:"People and nature: determinism, possibilism and sustainability", aka:["environmental determinism","possibilism","political ecology","sustainable development"], tags:["geography","theory","sustainability"],
    summary:"How geographers moved from environmental determinism to possibilism and political ecology, and the main debates about sustainable development.",
    levels:{
     starter:[
      "**[[environmental-determinism|Environmental determinism]]** claimed that environment, especially climate, decides how people behave and how societies develop. Ellen Churchill Semple (1911) and Ellsworth Huntington (1915) are well-known examples. Geographers largely rejected it.",
      "**[[possibilism|Possibilism]]**, linked to Paul Vidal de la Blache, says nature sets limits and offers possibilities, and people choose among them.",
      "**[[political-ecology|Political ecology]]** asks who holds power over land, water and resources, and who bears the costs.",
      "**[[sustainable-development|Sustainable development]]**, in the Brundtland Report (1987), is “development that meets the needs of the present without compromising the ability of future generations to meet their own needs.”"
     ],
     builder:[
      "**Why determinism was rejected.** It ranked peoples and was used to justify racism and colonial rule; it could not explain change in societies under the same climate; it ignored trade, technology and choice; and its evidence was weak. Environment still matters: it shapes what is easy or hard.",
      "**Possibilism in practice.** Dutch polders, the rice terraces of the Philippine Cordillera, qanats in Iran and the Middle East, and Singapore’s water system show people working within and around natural limits. Its weakness is that it can understate real limits and who can afford to overcome them.",
      "**Later approaches.** Cultural ecology studies how societies adapt to environments. Political ecology, for example Blaikie and Brookfield’s *Land Degradation and Society* (1987), explains damage through the pressures and decisions land users face.",
      "**Using them together.** For one flood, determinism blames the delta; possibilism points to embankments and warnings; political ecology asks who decided where embankments went and why poor families live lowest."
     ],
     pro:[
      "**Debates about sustainability.** [[weak-sustainability|Weak sustainability]] allows natural capital to be replaced by other wealth if total wealth does not fall. [[strong-sustainability|Strong sustainability]] holds that some natural systems are irreplaceable, a view close to [[planetary-boundaries]]. Green growth argues that output can grow while harm falls through technology and rules; degrowth argues rich countries must reduce total production and consumption, and critics reply that this costs jobs and that poorer countries need growth. Each position makes testable claims about real places and data.",
      "**From definition to targets.** The 2015 Sustainable Development Goals ([[agenda-2030]]) turned the idea into targets, such as SDG 6.4 on water stress, 7.1 on energy access and 15.3 on land degradation neutrality. See {{sustainable-development-idea}} for critiques.",
      "**Brundtland’s two concepts.** The report says the definition contains the concept of “needs”, especially of the world’s poor, and the idea of “limitations” set by technology and social organization on the environment’s ability to meet present and future needs."
     ]
    },
    related:["resources-geography","farming-and-land-use","sustainable-development-idea"],
    read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “The Human-Environment Relationship”"},{book:"wced87", where:"Chapter 2 “Towards Sustainable Development”"}],
    sources:[{t:"Introduction to Human Geography (Dorrell & Henderson), 1.8 “The Human-Environment Relationship” (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography_(Dorrell_and_Henderson)/01%3A_Introduction_to_Geography/1.08%3A_The_Human-Environment_Relationship"},{t:"Stallins, J.A. (2012), Scale, causality, and the new organism–environment interaction, Geoforum 43", url:"https://doi.org/10.1016/j.geoforum.2011.10.011"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"natural-resource", term:"Natural resource", def:"Anything from nature that people use to meet their needs, such as water, soil, forests, fish, sunlight, oil or metal ores.", codex:"resources-geography"},
   {id:"flow-resource", term:"Flow resource", def:"A resource that comes again and again and is not reduced by use, such as sunlight, wind, tides or river flow.", codex:"resources-geography"},
   {id:"renewable-resource", term:"Renewable resource", def:"A resource that grows back or refills, such as forests, fish or soil. It can still run down if people use it faster than it renews.", codex:"resources-geography"},
   {id:"non-renewable-resource", term:"Non-renewable resource", def:"A resource that forms so slowly that, for people, the amount is fixed, such as oil, coal, natural gas and metal ores.", codex:"resources-geography"},
   {id:"sustainable-yield", term:"Sustainable yield", def:"The largest amount of a renewable resource that can be taken year after year without shrinking the stock.", codex:"resources-geography"},
   {id:"aquifer", term:"Aquifer", def:"A layer of rock, sand or gravel underground that holds water and lets it flow, so that wells can pump it out.", codex:"water-geography"},
   {id:"mineral-reserve", term:"Reserves (of a mineral)", def:"The part of a mineral or fuel deposit that is known and can be extracted at a profit with today’s technology and prices. Reserves change when prices or technology change.", codex:"resources-geography"},
   {id:"supply-concentration", term:"Supply concentration", def:"When a large share of a resource or product comes from a few countries or companies. It is measured as each producer’s share of world production.", codex:"resources-geography"},
   {id:"water-cycle", term:"Water cycle", def:"The continuous movement of water between the oceans, the air and the land through evaporation, condensation, precipitation, runoff and infiltration. The sun drives it.", codex:"water-geography"},
   {id:"virtual-water", term:"Virtual water", def:"The water used to make a product, such as a crop, which in effect moves with the product when it is traded. Term coined by the geographer Tony Allan.", codex:"water-geography"},
   {id:"water-stress", term:"Water stress (SDG 6.4.2)", def:"Fresh water withdrawn as a percentage of the renewable fresh water available after leaving the flows that rivers and wetlands need. Below 25% is no stress; above 100% is critical.", codex:"water-geography"},
   {id:"physical-water-scarcity", term:"Physical water scarcity", def:"When a place does not have enough water for all its uses, even with good infrastructure.", codex:"water-geography"},
   {id:"economic-water-scarcity", term:"Economic water scarcity", def:"When water is available nearby but people lack the pipes, pumps, storage, treatment or money to use it.", codex:"water-geography"},
   {id:"river-basin", term:"River basin", def:"All the land that drains into one river and its smaller branches. Also called a drainage basin or catchment.", codex:"water-geography"},
   {id:"transboundary-water", term:"Transboundary waters", def:"Rivers, lakes and aquifers shared by two or more countries. UN-Water counts 286 shared river and lake basins and 592 shared aquifer systems (2021).", codex:"water-geography"},
   {id:"subsistence-agriculture", term:"Subsistence agriculture", def:"Farming that produces food mainly for the farmer’s own household, with little left over to sell.", codex:"farming-and-land-use"},
   {id:"commercial-agriculture", term:"Commercial agriculture", def:"Farming that produces crops or animals mainly for sale, often to distant buyers.", codex:"farming-and-land-use"},
   {id:"shifting-cultivation", term:"Shifting cultivation", def:"A farming system in which people clear a small plot, farm it for a few years, then move on and let the natural vegetation regrow.", codex:"farming-and-land-use"},
   {id:"pastoralism", term:"Pastoralism", def:"Raising grazing animals such as cattle, camels, goats or sheep, often moving them with the seasons to find grass and water.", codex:"farming-and-land-use"},
   {id:"von-thunen-model", term:"Von Thünen model", def:"A model from 1826 that explains rings of farm land use around a market by comparing the profit, after transport costs, that each use earns at each distance.", codex:"farming-and-land-use"},
   {id:"large-scale-land-acquisition", term:"Large-scale land acquisition", def:"The purchase or long lease of very large areas of land, often by foreign investors or governments. Critics call some of them “land grabs”.", codex:"farming-and-land-use"},
   {id:"agroecology", term:"Agroecology", def:"An approach to farming that uses natural processes, such as crop diversity, legumes and local knowledge, to reduce costs and harm to the environment.", codex:"farming-and-land-use"},
   {id:"land-degradation", term:"Land degradation", def:"A decline in the land’s ability to grow plants, store water and support living things, through erosion, nutrient loss, salinization, compaction or loss of plant cover.", codex:"farming-and-land-use"},
   {id:"soil-erosion", term:"Soil erosion", def:"The removal of topsoil by wind or water, faster than new soil forms. Bare soil on slopes and in dry, windy places is most at risk.", codex:"farming-and-land-use"},
   {id:"salinization", term:"Salinization", def:"The build-up of salt in soil, often caused by irrigation without good drainage or by rising water tables, until crops can’t grow well.", codex:"farming-and-land-use"},
   {id:"desertification", term:"Desertification", def:"In the UN definition, land degradation in arid, semi-arid and dry sub-humid areas resulting from various factors, including climatic variations and human activities. It is not deserts spreading outward.", codex:"farming-and-land-use"},
   {id:"deforestation", term:"Deforestation", def:"Turning forest into another land use, such as farmland, pasture, mines or towns. FAO counts it as a gross loss, before any new forest is added.", codex:"forests-and-deforestation"},
   {id:"net-forest-change", term:"Net forest change", def:"Forest gained (by planting and natural regrowth) minus forest lost (by deforestation) over a period.", codex:"forests-and-deforestation"},
   {id:"primary-energy", term:"Total energy supply (primary energy)", def:"All the energy a country or the world uses, including fuel for transport and heat and the fuel burned to make electricity, counted before it is converted.", codex:"energy-geography"},
   {id:"energy-mix", term:"Energy mix", def:"The share of a place’s energy, or of its electricity, that comes from each source, such as coal, gas, oil, nuclear, hydro, wind and solar.", codex:"energy-geography"},
   {id:"cumulative-emissions", term:"Cumulative emissions", def:"The total amount of a gas, usually carbon dioxide, that a country or the world has emitted over a long period, such as since 1850.", codex:"energy-geography"},
   {id:"biodiversity", term:"Biodiversity", def:"The variety of life at three levels: genetic diversity within species, the diversity of species, and the diversity of ecosystems.", codex:"biodiversity-protected-areas"},
   {id:"ecosystem-services", term:"Ecosystem services", def:"The benefits people get from nature, such as pollination, clean water, flood control, coastal protection, food, medicines and cultural value.", codex:"biodiversity-protected-areas"},
   {id:"biodiversity-hotspot", term:"Biodiversity hotspot", def:"A region with very many endemic plant species that has already lost most of its original habitat. The idea was proposed by Norman Myers and colleagues; 36 hotspots are now recognized.", codex:"biodiversity-protected-areas"},
   {id:"invasive-species", term:"Invasive alien species", def:"A species moved by people to a new place, where it spreads and harms native species, ecosystems or livelihoods.", codex:"biodiversity-protected-areas"},
   {id:"protected-area", term:"Protected area", def:"A clearly defined place managed, by law or other effective means, for the long-term conservation of nature (IUCN definition).", codex:"biodiversity-protected-areas"},
   {id:"fortress-conservation", term:"Fortress conservation", def:"A critics’ name for conservation that protects nature by excluding or removing the people who live in or use an area.", codex:"biodiversity-protected-areas"},
   {id:"point-source-pollution", term:"Point-source pollution", def:"Pollution from one identifiable place, such as a factory pipe, a chimney or an oil spill.", codex:"pollution-geography"},
   {id:"non-point-source-pollution", term:"Non-point-source pollution", def:"Pollution from many scattered sources, such as fertilizer running off farms, street runoff or smoke from many household fires.", codex:"pollution-geography"},
   {id:"particulate-matter", term:"Fine particulate matter (PM2.5)", def:"Tiny particles in the air, 2.5 micrometers across or less, that can enter the lungs and blood. WHO’s 2021 guideline for the yearly average is 5 µg/m³.", codex:"pollution-geography"},
   {id:"e-waste", term:"E-waste", def:"Discarded electrical and electronic equipment, such as phones, computers and appliances. It contains valuable metals and toxic substances.", codex:"pollution-geography"},
   {id:"environmental-determinism", term:"Environmental determinism", def:"The idea, largely rejected by geographers, that the physical environment, especially climate, decides how people behave and how societies develop.", codex:"human-environment-debate"},
   {id:"possibilism", term:"Possibilism", def:"The view that nature sets limits and offers possibilities, and that people choose among them, guided by culture, knowledge and history. Linked to Paul Vidal de la Blache.", codex:"human-environment-debate"},
   {id:"political-ecology", term:"Political ecology", def:"An approach that explains environmental problems through power: who controls land, water and resources, who decides, and who bears the costs.", codex:"human-environment-debate"},
  ],
  bank:[
   /* ---- Lesson 1 (e2u8-l1) ---- */
   {id:"e2u8-q01", lesson:"e2u8-l1", level:1, q:"What did Erich Zimmermann mean by “Resources are not, they become”?", options:[
     {t:"Materials become resources when people can use them and want them", ok:true, why:"Correct. Knowledge, technology and demand turn a material into a resource."},
     {t:"All resources slowly turn into other resources over geological time", why:"Zimmermann was writing about people and technology, not about rocks changing."},
     {t:"Resources are created by governments when they pass laws", why:"Laws can control resources, but they don’t give a material its use."},
     {t:"Only renewable things count as resources", why:"Zimmermann’s idea covers every kind of resource, including oil and metals."}]},
   {id:"e2u8-q02", lesson:"e2u8-l1", level:1, q:"Which of these is a **flow** resource?", options:[
     {t:"Natural gas", why:"Natural gas is non-renewable: it formed over millions of years."},
     {t:"Tidal movement of the sea", ok:true, why:"Right. Tides return twice a day, and using them does not reduce them."},
     {t:"A pine forest", why:"A forest is a renewable stock. It regrows, but it can be cut faster than it regrows."},
     {t:"Groundwater in an aquifer", why:"Groundwater is a stock that can run down if pumped faster than it refills."}]},
   {id:"e2u8-q03", lesson:"e2u8-l1", level:2, q:"Why are metals such as copper treated differently from oil, even though both are non-renewable?", options:[
     {t:"Copper forms again within a few years", why:"Copper ore forms over geological time, like oil."},
     {t:"Copper is always cheaper than oil, so it is never worth saving", why:"Price is not the difference. The difference is what happens when we use it."},
     {t:"Copper is not destroyed by use, so it can often be recycled", ok:true, why:"Correct. Burned oil is gone, but copper stays in products and can be recovered."},
     {t:"Copper has no reserves, only resources", why:"Copper has reserves like other minerals; this is not the reason."}]},
   {id:"e2u8-q04", lesson:"e2u8-l1", level:2, q:"Mineral prices double, and a mine that was too costly to run becomes profitable. What happens to the country’s **reserves**?", options:[
     {t:"They fall at once, because the mine will now dig out more of the deposit", why:"Mining slowly reduces reserves. But first, the higher price turns more deposits into reserves."},
     {t:"Nothing, because reserves only change when new rock forms", why:"Reserves depend on what is profitable to extract, so they change with prices."},
     {t:"They rise, because more deposits are now profitable to extract", ok:true, why:"Right. Reserves are the profitable part of the resource, so a higher price can increase them."},
     {t:"They turn into flow resources", why:"Minerals stay non-renewable whatever their price."}]},
   {id:"e2u8-q05", lesson:"e2u8-l1", level:3, q:"A report says: “At today’s rate, this country has 15 years of copper left, so its mines will close in 15 years.” What is the best reply?", options:[
     {t:"The ratio is a snapshot; finds, prices and technology change reserves", ok:true, why:"Correct. A reserves-to-production ratio compares today’s proven reserves with today’s production. It is not a countdown."},
     {t:"The report is right, because reserves are a fixed amount of metal in the ground", why:"Reserves are not fixed. They grow or shrink with prices, technology and new discoveries."},
     {t:"The mines will close sooner, because reserves always fall faster than expected", why:"There is no rule that reserves fall faster. In fact, reserves of many minerals have grown over time."},
     {t:"Copper is renewable, so it can’t run out", why:"Copper ore is non-renewable, though copper can be recycled."}]},
   {id:"e2u8-q06", lesson:"e2u8-l1", level:3, q:"Nauru’s phosphate was mined for decades, mostly for farms in Australia and New Zealand, and the island’s interior was left as bare rock. Which geographic question does Nauru’s 1989 court case mainly raise?", options:[
     {t:"Where on Earth phosphate rock is formed", why:"The case was not about geology. It was about responsibility for damage."},
     {t:"Who should pay for damage when the gains went elsewhere", ok:true, why:"Right. The people who gained from the phosphate and the people left with the damage were different."},
     {t:"Whether phosphate is a flow resource", why:"Phosphate rock is non-renewable; that was not in question."},
     {t:"How to calculate the reserves-to-production ratio for phosphate", why:"The case was about compensation for mined land, not about reserves."}]},
   /* ---- Lesson 2 (e2u8-l2) ---- */
   {id:"e2u8-q07", lesson:"e2u8-l2", level:1, q:"Which three things does the lesson say mainly shape where resources are?", options:[
     {t:"Population, language and religion of the people nearby", why:"These shape where people are, not where rocks, soil and rain are."},
     {t:"Geology, climate, and history and people", ok:true, why:"Correct. Rocks, weather, and exploration and borders together decide where resources are found and used."},
     {t:"Prices, taxes and trade rules alone", why:"Prices matter for which deposits are used, but they don’t put oil or ore in the ground."},
     {t:"Only geology", why:"Rocks matter for minerals. But climate shapes soil, water and forests. And people decide which deposits are found and used."}]},
   {id:"e2u8-q08", lesson:"e2u8-l2", level:2, q:"In an invented year, world output of a mineral is 500,000 tonnes and one country mines 150,000 tonnes. What is its share?", options:[
     {t:"15%", why:"Check the division: 150,000 ÷ 500,000 is 0.3, which is 30%."},
     {t:"30%", ok:true, why:"Right. 150,000 ÷ 500,000 × 100 = 30%."},
     {t:"333%", why:"That divides the world by the country. Divide the country by the world."},
     {t:"3.3%", why:"That is 500,000 ÷ 150,000 ÷ 100, the wrong way around."}]},
   {id:"e2u8-q09", lesson:"e2u8-l2", level:1, q:"What is **Dutch disease**?", options:[
     {t:"A plant disease that destroyed Dutch farms in 1959", why:"The name is about an economic effect, not a plant disease."},
     {t:"A rule that resource income must be saved abroad", why:"That describes a sovereign wealth fund, not Dutch disease."},
     {t:"A resource boom that makes a country’s other exports more expensive", ok:true, why:"Correct. The boom raises the currency, so other exports lose sales."},
     {t:"Pollution from gas fields in the Netherlands", why:"The name refers to an economic effect after the 1959 gas finds."}]},
   {id:"e2u8-q10", lesson:"e2u8-l2", level:2, q:"Which statement about the resource curse matches what most researchers now say?", options:[
     {t:"Resources usually harm the countries that have them, whatever their institutions", why:"Botswana, Norway and Chile are often cited as exceptions."},
     {t:"Resources always help, so there is no such pattern", why:"Researchers did find a pattern of slower growth in many resource-dependent countries."},
     {t:"Only small countries suffer from it, because large countries always have many other industries", why:"Country size is not the main explanation given."},
     {t:"Results depend a lot on institutions such as courts, budgets and honest officials", ok:true, why:"Right. Institutions help explain why some countries did well and others badly."}]},
   {id:"e2u8-q11", lesson:"e2u8-l2", level:3, q:"A newly independent country finds a large gold deposit. Its leaders ask how to avoid the resource curse. Which plan draws most directly on the lesson’s examples?", options:[
     {t:"Spend all the income at once on new government buildings, so citizens see results quickly", why:"Spending everything during a boom makes budgets swing with prices; the examples saved part of the income."},
     {t:"Save part of the income in a fund, publish payments, and keep a share of the mining business", ok:true, why:"Correct. This combines Norway’s fund, the EITI’s transparency and Botswana’s shared ownership."},
     {t:"Ban all other exports so that gold gets all the investment", why:"This would make the economy depend even more on one resource."},
     {t:"Keep the payments secret to avoid arguments", why:"Secrecy weakens accountability, one of the causes researchers point to."}]},
   {id:"e2u8-q12", lesson:"e2u8-l2", level:3, q:"A report traces cobalt dug by hand, sometimes by children, into the batteries of well-known brands. What is the main purpose of naming the companies?", options:[
     {t:"To show that all cobalt from the region is mined by children", why:"Much DRC cobalt comes from industrial mines. The report traced specific supply chains."},
     {t:"To prove that cobalt is a renewable resource", why:"Naming companies has nothing to do with whether cobalt is renewable."},
     {t:"To hold the companies responsible for checking where their minerals come from", ok:true, why:"Right. Naming buyers creates pressure to check supply chains and reduce harm."},
     {t:"To stop all trade in cobalt from the DRC and close every mine in the country for good", why:"The aim is safer, checked supply chains, not ending trade."}]},
   /* ---- Lesson 3 (e2u8-l3) ---- */
   {id:"e2u8-q13", lesson:"e2u8-l3", level:1, q:"What drives the water cycle?", options:[
     {t:"The Moon’s gravity", why:"The Moon drives tides, not evaporation and rain."},
     {t:"Ocean currents", why:"Currents move water within the sea; the cycle needs energy to lift water into the air."},
     {t:"The sun’s heat, with gravity pulling water back down", ok:true, why:"Correct. Sunlight evaporates water; gravity brings it down as rain and runoff."},
     {t:"Heat from deep inside the Earth, which also drives volcanoes", why:"Earth’s inner heat drives volcanoes, not the water cycle."}]},
   {id:"e2u8-q14", lesson:"e2u8-l3", level:1, q:"According to the FAO, which sector withdrew the most fresh water worldwide in 2023?", options:[
     {t:"Households and services", why:"Services, including household water, took about 13%."},
     {t:"Industry, including power stations", why:"Industry took about 15%."},
     {t:"Mining", why:"Mining is counted within industry, which took about 15% in total."},
     {t:"Agriculture", ok:true, why:"Right. About 72% of withdrawals went to agriculture."}]},
   {id:"e2u8-q15", lesson:"e2u8-l3", level:2, q:"A country withdraws 18 km³ of water a year. It has 60 km³ of renewable water, and rivers need 20 km³ for environmental flows. What is its water stress?", options:[
     {t:"30%", why:"That divides by 60 and forgets the environmental flows."},
     {t:"45%", ok:true, why:"Correct. 18 ÷ (60 − 20) × 100 = 18 ÷ 40 × 100 = 45%: low stress."},
     {t:"90%", why:"That divides 18 by 20, the environmental flow only."},
     {t:"22.5%", why:"That divides by 80, adding the flows instead of subtracting them."}]},
   {id:"e2u8-q16", lesson:"e2u8-l3", level:2, q:"Why can a country’s water stress be above 100%?", options:[
     {t:"It uses fossil groundwater, desalination or reused wastewater", ok:true, why:"Right. These sources let a country withdraw more than its renewable supply, at least for a time."},
     {t:"The formula has a mistake, so values above 100% should be ignored", why:"Values above 100% are expected; they show withdrawals beyond the renewable supply."},
     {t:"Rain falls more than once a year", why:"Rain is already counted in renewable water."},
     {t:"It imports virtual water", why:"Importing food reduces the water a country needs to withdraw; it does not raise the stress value."}]},
   {id:"e2u8-q17", lesson:"e2u8-l3", level:3, q:"Farah’s town is next to a large lake, but most homes have no tap and people carry water from the shore. A new treatment plant and pipes are proposed. What kind of scarcity is the town facing?", options:[
     {t:"Physical scarcity, because there is not enough water in the area", why:"There is a large lake nearby. The missing part is infrastructure."},
     {t:"No scarcity, because the lake is close by", why:"People still lack safe water at home, so there is a shortage."},
     {t:"Economic scarcity, because the means to treat and deliver water are missing", ok:true, why:"Correct. Water is available, but pipes and treatment are not, which is why investment is the solution."},
     {t:"Water stress above 100%", why:"Nothing suggests the town withdraws more than its renewable supply."}]},
   {id:"e2u8-q18", lesson:"e2u8-l3", level:3, q:"A student writes: “The Aral Sea dried up because of climate change in the 2000s.” What is the most accurate correction?", options:[
     {t:"It dried up because the oceans rose", why:"The Aral Sea is an inland lake; sea level does not control it."},
     {t:"It is mostly natural evaporation that nobody could change", why:"The shrinking followed a planned diversion of the rivers that fed it."},
     {t:"Climate change in the 2000s is the only cause, so no government or planner can be held responsible", why:"The lake started shrinking in the 1960s, after its rivers were diverted."},
     {t:"Soviet planners diverted its rivers for irrigation from the 1960s; drought later made it worse", ok:true, why:"Right. NASA describes the 1960s diversion as the main cause; drought and low river flow added to it later."}]},
   /* ---- Lesson 4 (e2u8-l4) ---- */
   {id:"e2u8-q19", lesson:"e2u8-l4", level:1, q:"What is a river basin?", options:[
     {t:"The deepest part of a river", why:"That is the channel bed. A basin is the whole area that drains into the river."},
     {t:"All the land that drains into one river and its branches", ok:true, why:"Correct. Rain anywhere in the basin ends up in that river."},
     {t:"The lake at the end of a river", why:"Some rivers end in lakes, but the basin is the land that drains into the river."},
     {t:"The land on both banks within one kilometer of the river", why:"A basin can be thousands of kilometers wide; it includes every slope that drains to the river."}]},
   {id:"e2u8-q20", lesson:"e2u8-l4", level:1, q:"About what share of the world’s freshwater flow is in basins shared between countries (UN-Water, 2021)?", options:[
     {t:"About 10%", why:"Shared basins carry far more: about 60%."},
     {t:"About 25%", why:"The figure is much higher: about 60%."},
     {t:"About 60%", ok:true, why:"Right. Most of the world’s river water crosses or forms a border."},
     {t:"100%", why:"Many rivers stay within one country, so it is not all."}]},
   {id:"e2u8-q21", lesson:"e2u8-l4", level:2, q:"What did Aaron Wolf and colleagues find about events between countries over shared water?", options:[
     {t:"Wars over water have become the most common kind of war", why:"They found no modern war fought only over water."},
     {t:"Countries never disagree about water", why:"They found many verbal and diplomatic conflicts, just fewer than cooperative events."},
     {t:"Only rich countries make water treaties", why:"There are water agreements in every region, such as West Africa and South Asia."},
     {t:"Cooperative events outnumbered conflictive ones", ok:true, why:"Correct. Treaties, joint projects and data sharing were more common than conflict."}]},
   {id:"e2u8-q22", lesson:"e2u8-l4", level:2, q:"The 1986 Sandoz fire near Basel polluted the Rhine. What followed, according to the lesson?", options:[
     {t:"The countries agreed the Rhine Action Programme, and water quality improved", ok:true, why:"Right. The disaster pushed the Rhine countries to act together in 1987."},
     {t:"The river was closed to all shipping for good", why:"The response was a cleanup program, not a permanent closure."},
     {t:"Switzerland left the Rhine commission", why:"Nothing in the lesson says this. The countries worked more closely together."},
     {t:"Nobody could ever find out where the pesticides that killed the fish came from", why:"The fire was at a known company’s warehouse; the source was clear."}]},
   {id:"e2u8-q23", lesson:"e2u8-l4", level:3, q:"Two invented countries share a river. The upstream one plans a large dam, and there is no treaty or joint body. What does the research suggest is the best way to lower the risk of a serious dispute?", options:[
     {t:"The downstream country should build its own dam first", why:"A second unilateral project adds to the change without an agreement."},
     {t:"Set up an agreement to share data, warn about releases and plan flows", ok:true, why:"Correct. Tension rises when big changes come without institutions; agreements give a way to handle them."},
     {t:"Stop all trade between the two countries until the dam is cancelled", why:"Cutting ties removes the channels that help settle disputes."},
     {t:"Wait, because water disputes always resolve themselves", why:"The research shows institutions make the difference; waiting does not create them."}]},
   {id:"e2u8-q24", lesson:"e2u8-l4", level:3, q:"A website says: “Egypt is right about the Nile dam and Ethiopia is wrong.” How should a geographer describe the case instead?", options:[
     {t:"State each government’s position and what each fears or hopes, without declaring a winner", ok:true, why:"Right. Ethiopia stresses electricity for its people; Egypt stresses its dependence on the Nile. Describing both is the neutral approach."},
     {t:"Agree with the website, because Egypt is downstream", why:"Being downstream does not settle who is right. Positions should be described, not judged."},
     {t:"Say Ethiopia is right, because upstream countries own all the water that starts on their land", why:"International rules ask for fair use and no significant harm; there is no simple ownership rule."},
     {t:"Say the case doesn’t matter because there is enough water for everyone", why:"Both countries have real interests; the amount and timing of flow matter."}]},
   /* ---- Lesson 5 (e2u8-l5) ---- */
   {id:"e2u8-q25", lesson:"e2u8-l5", level:1, q:"According to the FAO, about how much of the world’s agricultural land is meadow and pasture?", options:[
     {t:"About one-tenth, because most farmland is used to grow crops for people", why:"Pasture is the larger part: about two-thirds."},
     {t:"About two-thirds", ok:true, why:"Correct. Cropland is about one-third; meadows and pasture are about two-thirds."},
     {t:"About half", why:"The FAO figures show pasture is larger than half: about two-thirds."},
     {t:"All of it", why:"About one-third of agricultural land is cropland."}]},
   {id:"e2u8-q26", lesson:"e2u8-l5", level:1, q:"What is **subsistence agriculture**?", options:[
     {t:"Farming mainly to feed the farmer’s own household", ok:true, why:"Right. Little is left over to sell."},
     {t:"Farming paid for by government subsidies, so that farmers can sell their crops more cheaply abroad", why:"Subsidies are a different idea; subsistence means growing food mainly to eat at home."},
     {t:"Farming on very large estates for export", why:"That describes plantations, a form of commercial farming."},
     {t:"Any farming without machines", why:"Subsistence is about who eats the food, not about the tools."}]},
   {id:"e2u8-q27", lesson:"e2u8-l5", level:2, q:"In the von Thünen example, why do vegetables lose to wheat at 30 km?", options:[
     {t:"Vegetables sell for less per tonne than wheat does in the market town", why:"Vegetables sell for more per tonne (300 vs 200). Transport is the problem."},
     {t:"Wheat grows better far from towns", why:"The model assumes the same soil everywhere."},
     {t:"Transport costs per hectare for vegetables become larger than their profit", ok:true, why:"Correct. 10 t × 10 × 30 = 3,000, more than the 2,000 profit before transport."},
     {t:"The law bans vegetables far from towns", why:"There are no laws in the model; transport cost decides."}]},
   {id:"e2u8-q28", lesson:"e2u8-l5", level:2, q:"Which is a fair limit of the von Thünen model today?", options:[
     {t:"It assumes a flat, even plain with one market, so rivers, roads and trade change the pattern", ok:true, why:"Right. Real land and modern transport make the rings much less neat."},
     {t:"It was disproved because farms near cities grow nothing", why:"Peri-urban farms often grow vegetables and keep dairy, as the model predicts."},
     {t:"It only works for Germany, because that is where von Thünen lived, worked and farmed his own land", why:"Its logic is general; the limits are its assumptions, not its country."},
     {t:"It ignores transport cost", why:"Transport cost is the center of the model."}]},
   {id:"e2u8-q29", lesson:"e2u8-l5", level:3, q:"Ayesha studies a dry region where rain is unreliable and grass grows in different places each season. Which farming system would she most expect to find?", options:[
     {t:"Intensive wet-rice farming in flooded fields that need a lot of water", why:"Wet rice needs a lot of water, which this region lacks."},
     {t:"Pastoralism, moving herds to follow grass and water", ok:true, why:"Correct. Mobility lets herders use dry land where crops often fail."},
     {t:"Greenhouse vegetables", why:"Possible near a market with money and water, but not the typical system for a dry grazing region."},
     {t:"Shifting cultivation in rainforest", why:"Shifting cultivation is typical of wet forest areas."}]},
   {id:"e2u8-q30", lesson:"e2u8-l5", level:3, q:"A foreign company leases 100,000 hectares to grow export crops. It promises jobs, but local herders say they used the land for grazing without written titles. Which international guidance applies most directly?", options:[
     {t:"The von Thünen model", why:"That is a model of land rent, not guidance on rights."},
     {t:"The SDG water stress indicator", why:"That measures water use, not land rights."},
     {t:"The FAO Voluntary Guidelines on the Responsible Governance of Tenure", ok:true, why:"Right. They ask states and investors to respect existing land rights, including customary ones."},
     {t:"The Indus Waters Treaty, which divides the rivers of one basin between two countries", why:"That treaty divides rivers between India and Pakistan."}]},
   /* ---- Lesson 6 (e2u8-l6) ---- */
   {id:"e2u8-q31", lesson:"e2u8-l6", level:1, q:"Which institute in the Philippines released the rice variety IR8 in 1966?", options:[
     {t:"The International Rice Research Institute (IRRI)", ok:true, why:"Correct. IR8 became known as “miracle rice”."},
     {t:"The Food and Agriculture Organization of the United Nations, at its offices in Rome", why:"The FAO is a UN agency in Rome; IR8 came from IRRI."},
     {t:"The World Bank", why:"The World Bank funds projects but did not breed IR8."},
     {t:"AGRA", why:"AGRA was founded in 2006 and works in Africa."}]},
   {id:"e2u8-q32", lesson:"e2u8-l6", level:1, q:"What was the Green Revolution “package”?", options:[
     {t:"New seeds alone, given away free to every farmer in the world", why:"Seeds were only one part, and they worked best with other inputs."},
     {t:"HYV seeds with fertilizer, irrigation, pesticides and state support", ok:true, why:"Right. Where a part was missing, yields rose much less."},
     {t:"A ban on traditional farming", why:"There was no such ban; farmers chose to adopt the seeds."},
     {t:"Tractors and nothing else", why:"Machines spread in some places, but the core was seeds plus inputs."}]},
   {id:"e2u8-q33", lesson:"e2u8-l6", level:2, q:"Rice production in an invented country doubled while the planted area grew by 25%. By how many times did yield rise?", options:[
     {t:"2.5 times", why:"That multiplies 2 × 1.25. Divide production by area."},
     {t:"0.75 times", why:"That subtracts 1.25 from 2. Divide instead."},
     {t:"1.6 times", ok:true, why:"Correct. 2 ÷ 1.25 = 1.6."},
     {t:"8 times", why:"That divides 2 by 0.25. The area grew to 1.25 times, not to 0.25."}]},
   {id:"e2u8-q34", lesson:"e2u8-l6", level:2, q:"What is **land sparing**?", options:[
     {t:"Leaving fields empty every few years so that their soil can rest and recover its nutrients", why:"That is fallowing, a different practice."},
     {t:"Higher yields reducing the need to clear new land for farms", ok:true, why:"Right. If each hectare yields more, fewer new hectares are needed."},
     {t:"Giving land back to its original owners", why:"That is land restitution, not land sparing."},
     {t:"Building cities on poor farmland", why:"That is a planning idea, not land sparing."}]},
   {id:"e2u8-q35", lesson:"e2u8-l6", level:3, q:"A state gives farmers free electricity for pumps, and groundwater falls by a meter a year. Which response from the lesson targets the cause most directly?", options:[
     {t:"Plant more rice in the hottest, driest months", why:"That would raise pumping further."},
     {t:"Ban all fertilizer use", why:"Fertilizer is not the cause of falling groundwater here."},
     {t:"Build more wells closer together, so that farmers can still reach the water as the water table falls each year", why:"More wells would take more water from the same aquifer."},
     {t:"Change rules or prices so that pumping is no longer almost free, or delay planting until the rains", ok:true, why:"Correct. Free power removes the reason to save water; Punjab’s 2009 planting law is one example."}]},
   {id:"e2u8-q36", lesson:"e2u8-l6", level:3, q:"A minister in a dry, rain-fed region asks why the first Green Revolution did little there. Which answer fits the lesson best?", options:[
     {t:"The farmers there refused to change their habits", why:"This blames people’s character. The lesson gives reasons about water, crops, roads and research."},
     {t:"The package needed irrigation, and research focused on wheat and rice rather than local staples", ok:true, why:"Right. Missing irrigation and less research on crops like sorghum and cassava limited the gains."},
     {t:"High-yielding seeds can’t grow in Africa or in any other dry region of the world", why:"Improved varieties do grow there; the conditions and support around them mattered."},
     {t:"The region had too many people", why:"The lesson does not explain it this way; it points to water, crops and infrastructure."}]},
   /* ---- Lesson 7 (e2u8-l7) ---- */
   {id:"e2u8-q37", lesson:"e2u8-l7", level:1, q:"Which two kinds of cause does the UN definition of desertification name?", options:[
     {t:"Earthquakes and volcanoes", why:"These are not part of the definition."},
     {t:"Climatic variations and human activities", ok:true, why:"Correct. Drought and land use work together."},
     {t:"Only wind blowing sand from existing deserts onto nearby fields and towns", why:"Moving sand is not the definition; land degradation in drylands is."},
     {t:"Only population growth", why:"The definition names both climate and what people do, not one single cause."}]},
   {id:"e2u8-q38", lesson:"e2u8-l7", level:1, q:"What is **salinization**?", options:[
     {t:"Salt building up in soil until crops struggle to grow", ok:true, why:"Right. Poorly drained irrigation and rising water tables are common causes."},
     {t:"Sea water flooding a whole coastal city during a storm and then draining away", why:"That is storm flooding; salinization is a slow build-up of salt in soil."},
     {t:"Adding salt to food crops", why:"Salinization is a soil problem, not a cooking one."},
     {t:"Removing salt from sea water", why:"That is desalination, the opposite idea."}]},
   {id:"e2u8-q39", lesson:"e2u8-l7", level:2, q:"Why is eroded topsoil close to a non-renewable resource in human time?", options:[
     {t:"Because soil can’t be moved", why:"Soil can be moved; the issue is how slowly new soil forms."},
     {t:"Because soil forms very slowly, so what washes away in years takes centuries to rebuild", ok:true, why:"Correct. Formation rates are tiny compared with fast erosion."},
     {t:"Because national laws in most countries say that soil may never be counted as renewable", why:"This is about natural rates, not law."},
     {t:"Because soil is made mostly of oil and coal, which formed over millions of years underground", why:"Soil comes from broken rock and rotted plants."}]},
   {id:"e2u8-q40", lesson:"e2u8-l7", level:2, q:"What did farmers in southern Niger do from the 1980s that helped restore land?", options:[
     {t:"Built a single long wall of trees across the whole country", why:"That was the first plan for the Great Green Wall. Niger’s farmers did something else."},
     {t:"Moved all farming to the cities and stopped using the land completely for twenty years", why:"They kept farming; they changed how they treated trees in their fields."},
     {t:"Protected tree stumps and young shoots in their fields", ok:true, why:"Right. Farmer-managed natural regeneration brought many trees back."},
     {t:"Irrigated every field from deep aquifers", why:"Irrigation was not the method described."}]},
   {id:"e2u8-q41", lesson:"e2u8-l7", level:3, q:"A report on a degraded grazing area says: “The herders are careless people.” How would a geographer improve this explanation?", options:[
     {t:"Look at drought, grazing rules, land rights, prices and policies that shape herders’ choices", ok:true, why:"Correct. The lesson explains degradation through climate and decisions, not a group’s character."},
     {t:"Agree, because the herders’ behavior is the main cause of land degradation", why:"This blames a group’s character. Climate is also a cause, and policies and land rights shape decisions."},
     {t:"Say that climate is the only cause, so nothing can be done", why:"Restoration cases show that action helps."},
     {t:"Recommend removing all herders from the area at once, by force if necessary, and banning grazing for good", why:"This blames a group and ignores the causes the lesson describes."}]},
   {id:"e2u8-q42", lesson:"e2u8-l7", level:3, q:"A farmer in an invented dry region plows a hillside straight up and down, and the next rains cut deep gullies. Which change would most directly reduce the damage?", options:[
     {t:"Plow more often", why:"More plowing loosens more soil for water to carry away."},
     {t:"Remove the remaining shrubs at the bottom of the slope so that water can run off faster", why:"Shrubs slow runoff and hold soil; removing them makes things worse."},
     {t:"Plow along the contour or build terraces", ok:true, why:"Right. These slow water flowing downhill and keep soil in place."},
     {t:"Add more grazing animals", why:"More grazing removes plant cover."}]},
   /* ---- Lesson 8 (e2u8-l8) ---- */
   {id:"e2u8-q43", lesson:"e2u8-l8", level:1, q:"According to FRA 2025, about how much of the world’s land is forest?", options:[
     {t:"About 8%", why:"Forest covers much more: about 32%."},
     {t:"About 32%", ok:true, why:"Correct. 4.14 billion hectares, about one-third of land."},
     {t:"About 60%", why:"That is too high; forest is about a third of land."},
     {t:"About 90%, because satellites count every tree on Earth, even in deserts and cities", why:"Satellite counting does not make forest cover the whole planet; it is about 32%."}]},
   {id:"e2u8-q44", lesson:"e2u8-l8", level:1, q:"What does FAO find is the main driver of deforestation worldwide?", options:[
     {t:"Building cities", why:"Cities matter locally, but farming is by far the main driver."},
     {t:"Natural fires started by lightning in dry seasons, which nobody can prevent or control", why:"Most clearing is turning forest into farmland and pasture."},
     {t:"Turning forest into farmland and pasture", ok:true, why:"Right. Agricultural expansion drives most deforestation."},
     {t:"Collecting firewood in Europe", why:"Europe’s forest area increased; this is not the main global driver."}]},
   {id:"e2u8-q45", lesson:"e2u8-l8", level:2, q:"In an invented country, 50,000 ha of forest are cleared in a year and 30,000 ha of new forest grow. What is the net forest change?", options:[
     {t:"−20,000 ha (a net loss)", ok:true, why:"Correct. 30,000 − 50,000 = −20,000 ha."},
     {t:"−80,000 ha, adding the cleared forest and the new forest together", why:"New forest is a gain; subtract the loss from the gain."},
     {t:"+20,000 ha", why:"More was cleared than gained, so the change is negative."},
     {t:"−50,000 ha", why:"That is deforestation, before new forest is counted."}]},
   {id:"e2u8-q46", lesson:"e2u8-l8", level:2, q:"What did major soy traders agree in 2006 in Brazil?", options:[
     {t:"To stop exporting all soy from Brazil to other countries", why:"Exports continued; they promised not to buy from newly cleared Amazon land."},
     {t:"To plant soy only inside protected areas", why:"That would harm forests; the agreement did the opposite."},
     {t:"Not to buy soy grown on newly cleared Amazon land", ok:true, why:"Right. This was the soy moratorium."},
     {t:"To double soy prices", why:"The agreement was about where soy came from, not its price."}]},
   {id:"e2u8-q47", lesson:"e2u8-l8", level:3, q:"Country A reports rising forest cover at home, but imports more beef and soy linked to clearing abroad. What should a careful geographer conclude?", options:[
     {t:"Country A has no link to deforestation at all, because its own forest is growing", why:"Its imports can be linked to forest loss elsewhere."},
     {t:"Country A is the only cause of deforestation abroad", why:"Responsibility is shared with producers, traders and governments in producing countries."},
     {t:"Forest gain at home and imported deforestation can both be true", ok:true, why:"Correct. Loss may move to other countries through trade."},
     {t:"Imports can’t be linked to forests, because trade data don’t show where goods were grown", why:"The lesson describes imported deforestation as a real link."}]},
   {id:"e2u8-q48", lesson:"e2u8-l8", level:3, q:"Brazil’s Amazon clearing fell sharply after 2004, rose again in the late 2010s and fell again from 2023. What does this pattern suggest most strongly?", options:[
     {t:"Deforestation follows the weather only, and decisions make no difference", why:"The rises and falls match changes in enforcement and policy."},
     {t:"Enforcement, monitoring and buyers’ rules strongly affect the rate", ok:true, why:"Right. The rate moved with government decisions and market agreements."},
     {t:"Forests in Brazil have run out", why:"Much forest remains; the rate changed."},
     {t:"Soy traders control all forest policy in the country, so governments have no influence at all", why:"Government monitoring, fines and credit rules played a large part."}]},
   /* ---- Lesson 9 (e2u8-l9) ---- */
   {id:"e2u8-q49", lesson:"e2u8-l9", level:1, q:"According to the Energy Institute, what share of the world’s total energy supply came from fossil fuels in 2025?", options:[
     {t:"About a third, the same as renewables’ share of electricity", why:"A third is renewables’ share of electricity, not fossil fuels’ share of total energy."},
     {t:"86%", ok:true, why:"Correct. Fossil fuels still supplied most total energy."},
     {t:"50%", why:"The figure is much higher: 86%."},
     {t:"100%", why:"Hydro, nuclear, wind, solar and other sources supply the rest."}]},
   {id:"e2u8-q50", lesson:"e2u8-l9", level:1, q:"What is a country’s **energy mix**?", options:[
     {t:"The total amount of energy it uses, measured in one number for the whole year", why:"That is total energy supply, not its mix."},
     {t:"The share of its energy or electricity from each source", ok:true, why:"Right. For example, so much from coal, so much from hydro."},
     {t:"The price of electricity", why:"Prices are a separate measure."},
     {t:"The number of power stations", why:"The mix is about shares of energy, not counts of stations."}]},
   {id:"e2u8-q51", lesson:"e2u8-l9", level:2, q:"Why does Kenya produce much of its electricity from geothermal power?", options:[
     {t:"It has large coal seams", why:"Kenya’s geothermal comes from heat, not coal."},
     {t:"Hot rocks lie near the surface along the Rift Valley", ok:true, why:"Correct. The Rift Valley brings underground heat close to the surface."},
     {t:"It imports uranium from France", why:"Geothermal uses Earth’s heat; uranium is for nuclear power."},
     {t:"Its law bans every other way of making electricity, including hydro, wind and solar", why:"Geography, not a ban, explains the choice."}]},
   {id:"e2u8-q52", lesson:"e2u8-l9", level:2, q:"In 2025, a person in the United States emitted on average 14.5 t of fossil CO₂ and a person in the EU 5.4 t. About how many times more is that?", options:[
     {t:"About 2.7 times", ok:true, why:"Right. 14.5 ÷ 5.4 ≈ 2.7."},
     {t:"About 9.1 times, because 14.5 minus 5.4 is about 9.1", why:"That subtracts. “How many times” means divide."},
     {t:"About 0.37 times", why:"That divides the EU by the US, the wrong way around."},
     {t:"About 6.6 times", why:"That is the US compared with India."}]},
   {id:"e2u8-q53", lesson:"e2u8-l9", level:3, q:"A negotiator says: “Countries that emitted most since 1850, and grew rich doing so, should cut fastest and pay most.” Which view is this?", options:[
     {t:"The per-person fairness view", why:"That view focuses on each person’s share of the remaining budget, not on past emissions."},
     {t:"The current-emissions view", why:"That view focuses on today’s largest emitters."},
     {t:"Historical responsibility", ok:true, why:"Correct. It uses cumulative emissions over time."},
     {t:"Denial that climate change exists, which rejects the need for anyone to cut emissions at all", why:"The negotiator accepts the problem and argues about who should act."}]},
   {id:"e2u8-q54", lesson:"e2u8-l9", level:3, q:"A rural district far from power lines has no electricity. Which approach does the lesson describe as often fastest?", options:[
     {t:"Waiting for a national grid line to be extended, however long that takes", why:"Grid extension to remote areas is often slow and costly."},
     {t:"Building a new coal power station in the district", why:"A large plant does not solve the lack of local distribution."},
     {t:"Small solar systems and local mini-grids", ok:true, why:"Right. They can bring power faster than new lines in remote places."},
     {t:"Importing more cooking fuel", why:"That does not provide electricity."}]},
   /* ---- Lesson 10 (e2u8-l10) ---- */
   {id:"e2u8-q55", lesson:"e2u8-l10", level:1, q:"Which are the three levels of biodiversity?", options:[
     {t:"Plants, animals and fungi, which together make up all the life on Earth", why:"These are kinds of living things, not the three levels."},
     {t:"Genetic, species and ecosystem diversity", ok:true, why:"Correct. The CBD uses these three levels."},
     {t:"Local, national and global", why:"These are scales, not levels of biodiversity."},
     {t:"Land, sea and air", why:"These are places, not levels."}]},
   {id:"e2u8-q56", lesson:"e2u8-l10", level:1, q:"According to IPBES (2019), which direct driver of biodiversity loss ranked first?", options:[
     {t:"Climate change", why:"Climate change ranked third."},
     {t:"Invasive alien species", why:"Invasive species ranked fifth."},
     {t:"Pollution from plastics, pesticides and other chemicals that end up in water and soil", why:"Pollution ranked fourth."},
     {t:"Changes in land and sea use", ok:true, why:"Right. Turning habitats into other uses has the largest impact."}]},
   {id:"e2u8-q57", lesson:"e2u8-l10", level:2, q:"What makes a region a **biodiversity hotspot** in Myers’s sense?", options:[
     {t:"Very many endemic plant species and most original habitat already lost", ok:true, why:"Correct. Both richness and threat are needed."},
     {t:"Very high temperatures all year, with little difference between summer and winter", why:"Temperature is not the test."},
     {t:"Many tourists visiting national parks", why:"Tourism is not part of the definition."},
     {t:"A large protected area", why:"Hotspots are defined by endemism and loss, not by protection."}]},
   {id:"e2u8-q58", lesson:"e2u8-l10", level:2, q:"Ocean protection was 8.4% in 2024 and the target is 30%. Which statement is correct?", options:[
     {t:"The gap is 21.6%, so the protected area must grow by 21.6%", why:"21.6 is the gap in percentage points; the area must grow by about 257%."},
     {t:"The protected area must more than triple", ok:true, why:"Right. 30 ÷ 8.4 ≈ 3.6 times."},
     {t:"The target has already been reached", why:"8.4% is far below 30%."},
     {t:"The protected area must double", why:"Doubling gives 16.8%, still short of 30%."}]},
   {id:"e2u8-q59", lesson:"e2u8-l10", level:3, q:"Cane toads were brought to Queensland in 1935 to eat beetles in sugarcane, then spread and poisoned native animals. Which driver of biodiversity loss does this show, and who made the decision?", options:[
     {t:"Climate change; nobody decided it, so no one can be held responsible", why:"The toads were deliberately introduced; this is an invasive species case."},
     {t:"Invasive alien species; people chose to introduce them for pest control", ok:true, why:"Correct. A deliberate introduction for farming backfired."},
     {t:"Direct exploitation; hunters killed the toads", why:"The harm came from the toads spreading, not from hunting them."},
     {t:"Land use change; farms replaced the toads’ habitat", why:"The toads were not native; they were introduced."}]},
   {id:"e2u8-q60", lesson:"e2u8-l10", level:3, q:"In 2017, the African Court on Human and Peoples’ Rights ruled on Kenya’s evictions of the Ogiek from the Mau Forest. What did the ruling find?", options:[
     {t:"The evictions were lawful because forests must always be kept free of people", why:"The court found the opposite."},
     {t:"The court had no power over land questions of any kind, in Kenya or in any other country", why:"The court did rule on the case."},
     {t:"Kenya had violated the Ogiek’s rights, including to their ancestral land", ok:true, why:"Right. The case is a named example of the costs of fortress conservation."},
     {t:"The Ogiek must leave the forest permanently", why:"The ruling supported the Ogiek’s rights to their land."}]},
   /* ---- Lesson 11 (e2u8-l11) ---- */
   {id:"e2u8-q61", lesson:"e2u8-l11", level:1, q:"What is **eutrophication**?", options:[
     {t:"Too many nutrients cause algae to grow, then rot and use up the oxygen in water", ok:true, why:"Correct. Fish die and dead zones can form."},
     {t:"The build-up of salt in soil", why:"That is salinization."},
     {t:"Plastic breaking into tiny pieces in the sea after years of sunlight, waves and wind", why:"That describes microplastics, a different problem."},
     {t:"Oil spreading across the sea surface", why:"That is an oil spill."}]},
   {id:"e2u8-q62", lesson:"e2u8-l11", level:1, q:"What was WHO’s 2021 guideline for yearly average PM2.5?", options:[
     {t:"50 µg/m³", why:"That is ten times the guideline."},
     {t:"5 µg/m³", ok:true, why:"Right. WHO lowered it to 5 µg/m³ in 2021."},
     {t:"500 µg/m³, the level at which most people notice smoke in the air", why:"That would be an extremely polluted level, not a guideline."},
     {t:"There is no guideline", why:"WHO publishes guidelines and interim targets."}]},
   {id:"e2u8-q63", lesson:"e2u8-l11", level:2, q:"According to the OECD (2022), about what share of the world’s plastic waste was recycled in 2019?", options:[
     {t:"About 9%", ok:true, why:"Correct. Most was landfilled, burned or mismanaged."},
     {t:"About 50%, because most countries now have recycling bins in their towns and cities", why:"About half went to landfill; only about 9% was recycled."},
     {t:"About 22%", why:"About 22% was mismanaged, not recycled."},
     {t:"About 90%", why:"Far from it; about 9% was recycled."}]},
   {id:"e2u8-q64", lesson:"e2u8-l11", level:2, q:"Why are point sources of pollution usually easier to hold to account than non-point sources?", options:[
     {t:"They always cause less harm", why:"Point sources can cause huge harm, as Bhopal showed."},
     {t:"There is one operator who can be inspected, fined or ordered to clean up", ok:true, why:"Right. A single, identifiable source makes responsibility clear."},
     {t:"They are usually far from cities, where few people live", why:"Many factories and power stations are in cities."},
     {t:"Non-point sources are never harmful to health or to the plants and animals in rivers", why:"Fertilizer runoff and household smoke cause great harm."}]},
   {id:"e2u8-q65", lesson:"e2u8-l11", level:3, q:"A city wants to cut household air pollution, which comes from many families cooking with charcoal. Which measure fits a non-point source best?", options:[
     {t:"Fine one factory heavily", why:"The problem is many scattered sources, not one factory."},
     {t:"Close the city’s airport", why:"The airport is not the source described."},
     {t:"Help households switch to cleaner stoves and fuels", ok:true, why:"Correct. Non-point sources need wide measures that reach many users."},
     {t:"Build a taller chimney on the city’s power station so that its smoke goes higher into the air", why:"That targets a point source and moves pollution rather than reducing it."}]},
   {id:"e2u8-q66", lesson:"e2u8-l11", level:3, q:"A town’s new incinerator is placed next to a poor neighborhood. Residents were not consulted, and the waste comes mainly from richer districts. Which idea best describes their complaint?", options:[
     {t:"Environmental justice: who bears the harm and who has a say", ok:true, why:"Right. The harm and the decision-making are unequal."},
     {t:"Land sparing", why:"Land sparing is about yields and new farmland."},
     {t:"The von Thünen model", why:"That model explains farm land rent, not pollution."},
     {t:"Dutch disease, which explains how a resource boom changes a country’s other exports", why:"That is about currencies and exports."}]},
   /* ---- Lesson 12 (e2u8-l12) ---- */
   {id:"e2u8-q67", lesson:"e2u8-l12", level:1, q:"What is **environmental determinism**?", options:[
     {t:"The idea that nature, and climate most of all, decides how people and their societies develop", ok:true, why:"Correct. Geographers have largely rejected this strong claim."},
     {t:"The idea that people should protect the environment", why:"That is environmentalism, a different idea."},
     {t:"A method for measuring water stress", why:"Water stress uses the SDG 6.4.2 formula, not determinism."},
     {t:"The study of who controls land and water", why:"That describes political ecology."}]},
   {id:"e2u8-q68", lesson:"e2u8-l12", level:1, q:"Which geographer is most linked to possibilism?", options:[
     {t:"Ellsworth Huntington, the author of Civilization and Climate in 1915", why:"Huntington argued for environmental determinism."},
     {t:"Paul Vidal de la Blache", ok:true, why:"Right. He studied how communities chose ways of life within nature’s limits."},
     {t:"Johann Heinrich von Thünen", why:"Von Thünen made the land-use rings model (Lesson 5)."},
     {t:"Norman Borlaug", why:"Borlaug bred high-yielding wheat (Lesson 6)."}]},
   {id:"e2u8-q69", lesson:"e2u8-l12", level:2, q:"Geographers had several reasons to reject determinism. Which reason is about right and wrong, not about evidence?", options:[
     {t:"It could not explain why societies changed in the same climate", why:"That is a problem of evidence and logic."},
     {t:"It ranked peoples and was used to justify colonial rule", ok:true, why:"Correct. Its claims fed racism and colonial power."},
     {t:"Its examples were few and chosen to fit", why:"That is a problem of evidence."},
     {t:"It ignored trade and technology, which also shape how societies develop over time", why:"That is a problem of explanation, not mainly an ethical one."}]},
   {id:"e2u8-q70", lesson:"e2u8-l12", level:2, q:"Someone argues that a country can use up its oil as long as it invests the money in schools and factories. Which view of sustainability is this?", options:[
     {t:"Strong sustainability, which says natural systems such as soil and climate must always be kept", why:"Strong sustainability says some natural capital can’t be replaced."},
     {t:"Degrowth", why:"Degrowth is about reducing total production and consumption."},
     {t:"Weak sustainability", ok:true, why:"Right. It accepts replacing natural resources with other kinds of wealth."},
     {t:"Environmental determinism", why:"That is about the environment deciding society, not about investment."}]},
   {id:"e2u8-q71", lesson:"e2u8-l12", level:3, q:"After a drought, a report says: “Herders here are poor because the dry climate makes them so.” How would a political ecologist respond?", options:[
     {t:"Agree, because climate decides poverty", why:"That is the determinist claim geographers rejected."},
     {t:"Say climate is irrelevant", why:"Drought matters; political ecology adds power and decisions to the picture."},
     {t:"Ask who controls grazing land, water and markets, and who decided policies that shaped the herders’ options", ok:true, why:"Correct. Political ecology explains harm through power, rights and decisions as well as nature."},
     {t:"Recommend that the herders move to the city at once, because cities are always better places to live", why:"This is a policy opinion, not an explanation of the causes."}]},
   {id:"e2u8-q72", lesson:"e2u8-l12", level:3, q:"A learner finished the Geography primer and wants to study how countries negotiate climate and biodiversity agreements. Which next step fits best?", options:[
     {t:"International Studies, Unit 17: Environment and climate governance", ok:true, why:"Right. It covers the UN climate talks, the biodiversity treaty and how deals are made."},
     {t:"Unit 5 of the Social Science Primers, Maps, scale and place, which was the first unit of the Geography primer", why:"That unit is the start of the Geography primer, not about negotiations."},
     {t:"The Economics primer, Unit 13: Scarcity, choice and trade-offs", why:"That unit teaches economic thinking, not climate negotiations."},
     {t:"Sociology, Unit 1", why:"Sociology’s first unit does not cover environmental negotiations."}]},
  ]
});

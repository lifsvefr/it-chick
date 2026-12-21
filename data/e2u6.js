/* Social Science Primers · Geography Unit 2 (display Unit 6) · Climate, landforms and natural hazards (written Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u6", track:"e2", n:6, title:"Climate, landforms and natural hazards", icon:"🌋",
  blurb:"Twelve lessons on the physical Earth and the hazards it brings. Tell weather from climate, see why climates differ, and read a climate graph. Learn how moving plates build mountains and cause earthquakes, volcanoes and tsunamis. See how water, ice and wind shape the land. Then study storms, floods, droughts and heat waves. Find out why the same hazard harms one place far more than another, and how warnings save lives. End with what the IPCC says about climate change.",
  goals:[
    "Tell weather from climate, and explain why climates differ from place to place, including a rain shadow worked step by step",
    "Name the main Köppen climate groups and biomes, and read a climate graph",
    "Explain plate tectonics, the three kinds of plate boundary, and what each one makes",
    "Explain what causes earthquakes, volcanoes and tsunamis, and how they are measured",
    "Describe how weathering and erosion by rivers, coasts, glaciers and wind shape landforms",
    "Explain disaster risk as hazard, exposure and vulnerability. Describe the Sendai Framework and early warning systems. Name who was responsible where the record shows it",
    "Describe what the IPCC says about climate change and hazards, using its own confidence language"
  ],
  read:[
    {book:"pgeol", where:"Chapter 4 “Volcanism”, Chapter 5 “Weathering and Soil”, Chapter 9 “Earth’s Interior”, Chapter 10 “Plate Tectonics”, Chapter 11 “Earthquakes”, Chapter 13 “Streams and Floods”, Chapter 16 “Glaciation”, Chapter 17 “Shorelines” and Chapter 19 “Climate Change”", note:"The free textbook that goes with this unit. Read each section after the matching lesson. Many of its local examples are from Canada; the ideas apply everywhere."},
    {book:"ipccsyr", where:"Summary for Policymakers, section A “Current Status and Trends”", note:"For Lesson 12. The governments-approved summary of what the IPCC found in its Sixth Assessment."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Weather and climate ===================== */
  {id:"e2u6-l1", title:"Weather and climate: what this unit covers", minutes:70,
   hook:{q:"A city has its coldest week in twenty years. In the same year, the world has one of its warmest years on record. What does the cold week tell you about the climate?", options:["The local climate is getting colder, year by year","Very little on its own: one week is weather","The global records must be wrong, or badly measured","The city has moved into a new climate zone now"], answer:1, reveal:"**Very little on its own.** One cold week is weather: the state of the air over a few days. Climate is the pattern over about 30 years. A single week, hot or cold, can’t show a change in that pattern. This lesson explains the difference, and why scientists use 30-year averages."},
   goals:[
     "Define weather and climate, and tell them apart in real sentences",
     "Explain what a climate normal is and why the WMO uses 30 years",
     "Work out an anomaly: how far one month was from the normal",
     "Explain why the Sun heats places near the equator more than places near the poles"
   ],
   learn:[
    {h:"A storm, a ship and the first forecast", body:[
      {lead:"On the night of October 25, 1859, a violent storm struck the coasts of Britain."},
      "Off the island of Anglesey, in Wales, it wrecked the *Royal Charter*, a ship carrying passengers home from Australia. More than 450 people died.",
      "Robert FitzRoy, a navy officer (later a vice-admiral) and the former captain of HMS *Beagle*, ran a small government office that collected weather reports. He believed that a storm like this could be seen coming. Using reports sent by telegraph from stations around the coast, he began giving storm warnings at ports in February 1861.",
      "In August 1861, *The Times* newspaper in London began printing his daily weather forecasts. FitzRoy invented the term “weather forecast”.",
      "His office had been set up in 1854 for a slower job: studying the usual winds and weather at sea (marine climatology), to make sea travel safer. So from the start, the office that became the UK’s Met Office did two different things. It forecast the weather, and it described the climate. This lesson explains the difference."
    ]},
    {h:"Welcome to the physical Earth", body:[
      {lead:"Unit 5 showed how geographers describe where things are. This unit looks at the ground and the air themselves."},
      "Geography has two halves. **Human geography** studies people: where they live, how they move and how they use land. **Physical geography** studies the natural Earth: the air, the water, the rocks and the living things on them. The two halves meet all the time. A river is physical, but a city built on its banks is human. When that river floods the city, the two meet in a hard way.",
      "This unit is the physical half of the Geography primer, which is Units 5 to 8 of the Social Science Primers. It asks three big questions. Why is one place hot and dry, and another cold and wet? How do the forces inside the Earth and on its surface shape the land? And why do natural events like earthquakes and storms harm some places much more than others?",
      "The last question is where physical and human geography meet most clearly. A storm is a natural event. Whether it becomes a disaster depends on where people live, how they build, and whether they get a warning in time. Lessons 10 and 11 return to this."
    ]},
    {h:"Weather: what the air is doing now", body:[
      "[[weather|Weather]] is the state of the air at one place and one time. It is what you see when you look out of the window. Is it hot or cold? Is it raining? Is the wind strong? Are there clouds?",
      "Weather scientists, called meteorologists, describe weather with a few measurements:",
      {list:[
        "**Temperature**: how hot or cold the air is, in degrees Celsius (°C) in most countries, or Fahrenheit (°F) in a few.",
        "**Precipitation**: water falling from clouds, as rain, snow, sleet or hail, measured in millimeters (mm).",
        "**Wind**: its speed and the direction it comes from. A “west wind” blows from the west.",
        "**Humidity**: how much water vapor is in the air.",
        "**Air pressure** and **cloud cover**, which help forecasters predict what comes next."
      ]},
      "Weather changes quickly. A sunny morning can turn into a stormy afternoon. A weather forecast tells you what the next hours or days will probably be like. National weather services collect these measurements every day at thousands of stations. Kenya, Brazil and India, for example, each have one."
    ]},
    {h:"Climate: the pattern over many years", body:[
      "[[climate|Climate]] is the usual pattern of weather in a place over a long time. It includes the averages, such as the usual temperature in July. It also includes the range and the extremes: how wet the wettest months are, and how often very hot days come.",
      "A common saying puts it simply: “Climate is what you expect. Weather is what you get.” You choose your clothes for the day from the weather forecast. You choose what to pack for a year abroad from the climate.",
      "FitzRoy’s office did both jobs. Its forecasts in *The Times* were about weather: the next day or two. Its studies of the usual weather at sea, built from many years of observations, were about climate.",
      {h:"FitzRoy’s forecasts, step by step"},
      {table:[["Year", "What happened"], ["1854", "FitzRoy’s office is set up to study the weather at sea and make sea travel safer"], ["1859", "The *Royal Charter* storm: more than 450 people die off the coast of Wales"], ["1861 (February)", "Storm warnings at ports begin"], ["1861 (August)", "The first daily forecasts appear in *The Times*"], ["1865", "FitzRoy dies on April 30. Some scientists had criticized his forecasting methods."], ["1866–1879", "After a critical report on the office (the Galton Report), the office stopped its forecasts in May 1866, and the Board of Trade ended the storm warnings in November 1866. The warnings came back in 1867 because the public asked for them. Daily public forecasts started again only in 1879."]]},
      "How long is “a long time”? The World Meteorological Organization (WMO), the UN agency for weather and climate, uses **30 years**. A 30-year average is called a [[climate-normal|climate normal]]. Thirty years is long enough to smooth out one unusual year, but short enough to be useful today.",
      "The WMO updates the standard period every ten years. The current standard is **1991–2020**, adopted in 2021. For tracking long-term climate change, the WMO still recommends comparing with **1961–1990**, so that results stay comparable over many decades.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u6-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="22" text-anchor="middle">One month of daily temperatures</text><path class="d-ink" d="M40 230L40 40" fill="none" stroke-width="2" marker-end="url(#e2u6-l1-a)"/><path class="d-ink" d="M40 230L326 230" fill="none" stroke-width="2" marker-end="url(#e2u6-l1-a)"/><text class="s" x="34" y="56" text-anchor="end">hot</text><text class="s" x="34" y="222" text-anchor="end">cool</text><text class="s" x="270" y="252">days</text><path class="d-gold" d="M40 140L320 140" fill="none" stroke-width="3" stroke-dasharray="8 6"/><circle class="d-inkf" cx="55" cy="120" r="4"/><circle class="d-inkf" cx="73" cy="100" r="4"/><circle class="d-inkf" cx="91" cy="160" r="4"/><circle class="d-inkf" cx="109" cy="175" r="4"/><circle class="d-inkf" cx="127" cy="130" r="4"/><circle class="d-inkf" cx="145" cy="90" r="4"/><circle class="d-inkf" cx="163" cy="70" r="4"/><circle class="d-inkf" cx="181" cy="110" r="4"/><circle class="d-inkf" cx="199" cy="150" r="4"/><circle class="d-inkf" cx="217" cy="190" r="4"/><circle class="d-inkf" cx="235" cy="165" r="4"/><circle class="d-inkf" cx="253" cy="125" r="4"/><circle class="d-inkf" cx="271" cy="105" r="4"/><circle class="d-inkf" cx="289" cy="145" r="4"/><circle class="d-inkf" cx="307" cy="120" r="4"/><text class="s" x="40" y="270">dots: weather (each day)</text><path class="d-gold" d="M40 286L70 286" fill="none" stroke-width="3" stroke-dasharray="8 6"/><text class="s" x="78" y="290">dashed line: 30-year normal</text></svg>', alt:"A chart of one month of daily temperatures. Each day is a dot, and the dots jump up and down above and below a dashed horizontal line labeled 30-year normal. The dots are the weather of each day. The line is the climate: the long-term average for that time of year.", cap:"Weather is each day’s dot. Climate is the long-term pattern, shown here by the 30-year normal."},
      {ex:"Tomás checks his city’s weather records for March. The climate normal for March (1991–2020) is an average daily high of **29.0 °C**. This March, the average daily high was **31.5 °C**.\n\n**Step 1.** Subtract the normal from this year’s value: 31.5 − 29.0 = **2.5**.\n**Step 2.** Add the sign and unit: this March was **+2.5 °C** compared with the normal.\n\nThis difference is called an [[climate-anomaly|anomaly]]. A positive anomaly means warmer than normal. A negative one means cooler. One warm month is weather. Many warm years in a row, compared with the normal, show a change in climate.", label:"Example: an anomaly"}
    ]},
    {h:"Why the Sun heats the Earth unevenly", body:[
      "All weather and climate start with energy from the Sun. But the Sun does not heat every place equally. The main reason is the shape of the Earth.",
      "Imagine shining a flashlight straight down at a table. You see a small, bright circle. Now tilt the flashlight. The same light spreads over a longer oval, and each part of the oval is dimmer. Sunlight does the same thing on a round Earth.",
      "Near the equator, the Sun is high in the sky for most of the year. Its rays hit the ground almost straight on, so the energy is packed into a small area. Near the poles, the rays arrive at a low angle. The same energy spreads over a much larger area, and it also passes through more air on the way. So places at high **[[latitude|latitude]]** (far from the equator) receive less energy per square meter and are colder. Unit 5 explains latitude in detail.",
      "On a world map of average temperature, lines called **isotherms** join places with the same average temperature. (Unit 5 explained these [[isoline-map|isoline maps]].) In general, isotherms run roughly east to west, like lines of latitude. Where they bend, something else is at work, such as a mountain range, an ocean current or a large area of land. Lesson 2 explains these other controls.",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="e2u6-l1-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="22" text-anchor="middle">Same sunlight, different area</text><path class="d-sage" d="M20 200L150 200L150 214L20 214Z" stroke-width="2"/><path class="d-gold" d="M60 50L60 196" fill="none" stroke-width="3" marker-end="url(#e2u6-l1-b)"/><path class="d-gold" d="M110 50L110 196" fill="none" stroke-width="3" marker-end="url(#e2u6-l1-b)"/><path class="d-rose" d="M60 200L110 200" fill="none" stroke-width="6"/><text x="85" y="236" text-anchor="middle">Near the equator</text><text class="s" x="85" y="44" text-anchor="middle">rays straight on</text><path class="d-sage" d="M190 200L330 200L330 214L190 214Z" stroke-width="2"/><path class="d-gold" d="M200 70L250 196" fill="none" stroke-width="3" marker-end="url(#e2u6-l1-b)"/><path class="d-gold" d="M240 70L320 196" fill="none" stroke-width="3" marker-end="url(#e2u6-l1-b)"/><path class="d-rose" d="M252 200L322 200" fill="none" stroke-width="6"/><text x="260" y="236" text-anchor="middle">Near a pole</text><text class="s" x="250" y="60" text-anchor="middle">rays at a low angle</text></svg>', alt:"Two pieces of ground side by side. On the left, near the equator, two parallel sunbeams come straight down and heat a short strip of ground. On the right, near a pole, two sunbeams of the same width arrive at a low angle and spread over a much longer strip of ground.", cap:"The same beam of sunlight heats a small area near the equator and a larger area near the poles. So each square meter near the poles gets less energy."},
      "The Earth’s axis is also tilted, by about 23.4 degrees. As the Earth goes around the Sun each year, first one half and then the other leans toward the Sun. This tilt makes the **seasons**. When it is summer in Argentina, it is winter in Canada, and the other way around. Near the equator, temperatures change little through the year. There, seasons are often wet and dry rather than hot and cold.",
      {key:"Weather is the state of the air now. Climate is the 30-year pattern. Uneven heating by the Sun, caused mainly by latitude, is where differences in climate begin."}
    ]},
    {h:"A map of this unit", body:[
      "The unit has twelve lessons in four parts.",
      {table:[["Lessons","Part","Main question"],["1–3","Climate","Why do climates differ, and how are they grouped?"],["4–8","The solid Earth","How do moving plates, water, ice and wind shape the land?"],["9–11","Hazards and disasters","Why do natural events harm some places more, and how can harm be reduced?"],["12","Climate change","What does the evidence say, and what does it mean for hazards?"]]},
      "Many examples in this unit are disasters in which people died. They are real events in real communities. The unit describes them with respect, gives figures from official sources with their dates, and says plainly who was responsible where the record shows it. Death tolls are often uncertain, and the unit says so when sources differ."
    ]},
    {h:"Where you’ll see this", body:[
      "You meet weather and climate every day, often on the same screen.",
      {table:[["Where", "What it shows", "Weather or climate?"], ["A weather app on your phone", "The forecast for the next hours and days, often with a chance of rain as a percentage", "Weather"], ["The climate pages of a national weather service", "Monthly normals, often for 1991–2020", "Climate"], ["Climate reports from the EU’s Copernicus Climate Change Service", "How warm recent months were around the world, compared with a long-term average: an anomaly", "Climate"], ["A news headline about “the hottest day ever” in one city", "One day at one place", "Weather (but many such days, over many years, are climate data)"]]},
      "A forecast today uses computer models and millions of measurements from satellites, ships, planes and weather stations. But the idea is the one FitzRoy started with: measure widely, share fast, and say what is likely."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A cold winter proves the climate is not warming.","One season is weather. Climate is judged over about 30 years and over the whole world, not one city."],["Weather and climate are the same thing on different days.","Weather is the state of the air at one time. Climate is the long-term pattern, including averages and extremes."],["The poles are cold because they are farther from the Sun.","The distance difference is tiny. The poles are cold because sunlight arrives at a low angle and spreads over a large area."],["Seasons happen because the Earth moves closer to the Sun in summer.","Seasons come from the tilt of the Earth’s axis. The two hemispheres have opposite seasons at the same time."],["A climate normal is the “correct” weather for a place.","A normal is a 30-year average. Real years always vary around it."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["weather","climate","climate-normal","climate-anomaly"]}
    ]}
   ],
   try:[
    {id:"e2u6-l1-x1", after:3, type:"sort", q:"Is each sentence about **weather** or **climate**?", buckets:["Weather","Climate"], items:[
      {t:"It is raining hard in Manila this afternoon.", b:0, why:"One place, one afternoon: this is weather."},
      {t:"Cairo gets very little rain in most years.", b:1, why:"“In most years” describes a long-term pattern, which is climate."},
      {t:"A strong wind is expected in Wellington tomorrow.", b:0, why:"A forecast for one day is about weather."},
      {t:"Summers in Madrid are usually hot and dry.", b:1, why:"“Usually” points to the long-term pattern: climate."},
      {t:"Last night was the coldest night of the winter in Ulaanbaatar.", b:0, why:"One night is weather, even if it set a record."},
      {t:"Mumbai’s heaviest rains normally come between June and September.", b:1, why:"A normal seasonal pattern over many years is part of a place’s climate."}
    ]},
    {id:"e2u6-l1-x2", after:4, type:"mcq", q:"Why does the WMO use a **30-year** period to describe a place’s climate?", options:[
      {t:"It smooths out unusual years but stays recent", ok:true, why:"Right. One very wet or very dry year would distort a short average. Thirty years balances that against staying current."},
      {t:"Because weather instruments were invented about 30 years ago in most countries", why:"Many stations have records going back more than a century. The period is chosen to smooth out variation, not because of the age of instruments."},
      {t:"Because the climate repeats itself exactly every 30 years", why:"There is no exact 30-year cycle. The period is a convention for averaging, not a natural cycle."},
      {t:"Because that is how long a weather forecast stays accurate", why:"Forecasts are useful for days, not years. Climate normals are averages of past observations, not forecasts."}
    ]},
    {id:"e2u6-l1-x3", after:4, type:"number", q:"In one town the July normal (1991–2020) for the average daily high is **33.0 °C**. This July the average daily high was **31.8 °C**. What was the anomaly, in °C? (Use a minus sign if it was cooler than normal.)", answer:-1.2, tol:0.05, unit:"°C", why:"Anomaly = this year’s value − the normal = 31.8 − 33.0 = **−1.2 °C**. The minus sign shows the month was cooler than normal.", wrongs:[{v:1.2, tol:0.05, why:"The size is right, but the sign is wrong. 31.8 is less than 33.0, so the month was cooler than normal and the anomaly is negative."},{v:64.8, tol:0.1, why:"You added the two values. An anomaly is a difference: subtract the normal from this year’s value."}]},
    {id:"e2u6-l1-x4", after:5, type:"mcq", q:"Why do places near the poles receive less energy from the Sun per square meter than places near the equator?", options:[
      {t:"The poles are much farther from the Sun than the equator is", why:"The difference in distance is tiny compared with the distance to the Sun. Distance is not the reason."},
      {t:"Low-angle sunlight spreads over a larger area", ok:true, why:"Right. Like a tilted flashlight, low-angle sunlight covers a bigger area, so each square meter gets less. It also passes through more air."},
      {t:"Ice at the poles makes the Sun shine less brightly there", why:"Ice reflects some sunlight back to space, which adds to the cold, but it does not change how bright the Sun is. The main cause is the angle."},
      {t:"The Earth’s tilt keeps the poles in darkness all year", why:"Each pole has months of daylight in its summer. The tilt makes seasons; it does not keep the poles dark all year."}
    ]},
    {id:"e2u6-l1-x5", after:7, type:"match", q:"Match each question to the part of this unit that answers it.", pairs:[
      ["Why is one city wetter than another city nearby?","Lessons 1–3: Climate","Differences in rain and temperature between places are the subject of the climate lessons."],
      ["Why are there high mountains along the west coast of South America?","Lessons 4–8: The solid Earth","Mountains are built by moving plates, which the solid Earth lessons explain."],
      ["Why did the same size of earthquake kill many more people in one country than another?","Lessons 9–11: Hazards and disasters","Why a hazard harms some places more is the main question of the hazards lessons."],
      ["How are heat waves changing as the world warms?","Lesson 12: Climate change","Changes in hazards with global warming are covered in the climate change lesson."]
    ]},
    {id:"e2u6-l1-x6", after:7, type:"explain", q:"A friend says: “It snowed in my city in April, so global warming can’t be real.” Explain to your friend why one snowy day doesn’t answer the question.", size:"3–4 sentences", prompt:"One snowy day is…", model:"One snowy day is weather, not climate. Climate is the pattern over about 30 years, so you need many years of data to see whether it is changing. Also, one city is a small part of the world: global warming is measured as an average over the whole planet. A cold day can still happen in a warming world, because weather always varies around the long-term average.", points:["Says that one day is weather, not climate", "Mentions the long period (about 30 years) used for climate", "Says warming is measured over the whole world", "Says cold days still happen because weather varies around the average"]}
   ],
   apply:{
    intro:"These tasks use free public data from weather services. You can choose any city in the world; you don’t need to use, or share, the place where you live.",
    tasks:[
     {t:"Read a climate normal", how:[
       "Choose any city. Search for its national weather service and the words “climate normals” or “climate averages”. Many services publish the 1991–2020 normals.",
       "Find the average high and the average rain for the warmest and the coldest month.",
       "Write which months are wettest, and whether the year has hot and cold seasons or wet and dry ones."
     ], write:"City and source… warmest month… coldest month… wettest months… Seasons are mainly…"},
     {t:"Compare one week with the normal", how:[
       "For the same city, look up the daily high temperatures of the past seven days, from the same weather service.",
       "Work out the average of the seven days.",
       "Subtract the normal for this month. Write the anomaly with its sign, and one sentence on why one week can’t show a change in climate."
     ], write:"Seven daily highs… average… normal… anomaly… One week can’t show a climate change because…"},
     {t:"Weather or climate in the news", how:[
       "Find two news stories about heat, rain or cold, in any language.",
       "For each, decide whether it reports weather (one event) or climate (a long-term pattern), or both.",
       "Write one sentence explaining each decision."
     ], write:"Story 1… weather, climate or both… because…"}
    ],
    proof:"Your notes show one city’s climate normals and their source. They work out an anomaly from a week of real data. They sort two news stories into weather or climate."
   },
   read:[
    {book:"pgeol", where:"Chapter 19 “Climate Change”, section 19.1 “What Makes the Climate Change?”", note:"Background reading: it explains the Sun’s energy, the tilt of the Earth’s axis and other controls on climate. Read it after Lessons 1 and 2."}
   ],
   sources:[{t:"Burton, J. M. C. (1986), Robert FitzRoy and the early history of the Meteorological Office, The British Journal for the History of Science 19(2): 147–176", url:"https://doi.org/10.1017/S0007087400022949"},{t:"FitzRoy, R. (1863; reissued 2012), The Weather Book: A Manual of Practical Meteorology, Cambridge University Press", url:"https://doi.org/10.1017/CBO9781139225120"},{t:"Met Office (UK), Our history", url:"https://www.metoffice.gov.uk/about-us/who/our-history"},{t:"Met Office (UK), Archive hidden treasures: Robert FitzRoy", url:"https://www.metoffice.gov.uk/research/library-and-archive/archive-hidden-treasures/robert-fitzroy"},{t:"Met Office (UK), The storm that shaped the Shipping Forecast (the Royal Charter gale)", url:"https://www.metoffice.gov.uk/about-us/who/our-history/the-royal-charter-gale"},{t:"World Meteorological Organization (2021), Updated 30-year reference period reflects changing climate", url:"https://wmo.int/media/news/updated-30-year-reference-period-reflects-changing-climate"},{t:"Lindsey, R. (2009, updated), Climate and Earth’s Energy Budget, NASA Earth Observatory", url:"https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/"}]
  },
  /* ===================== LESSON 2 · Why climates differ ===================== */
  {id:"e2u6-l2", title:"Why climates differ: height, sea, wind and mountains", minutes:75,
   hook:{q:"Two towns are at the same latitude and the same height. One is on the coast, and one is 1,500 km inland. Which one probably has hotter summers and colder winters?", options:["The coastal town","The inland town","They have the same climate, because latitude decides everything","It depends only on which one gets more rain"], answer:1, reveal:"**The inland town.** The sea heats up and cools down slowly, so it keeps coastal places milder all year. Far from the sea, land heats fast in summer and loses heat fast in winter. Latitude is the starting point for climate, but this lesson shows five other things that change it."},
   goals:[
     "Name six controls on climate and give an example of each",
     "Use the average fall of temperature with height to estimate the temperature of a mountain town",
     "Explain how ocean currents and the global pattern of winds create wet and dry places",
     "Work through a rain shadow step by step, and explain why one side of a mountain range is wet and the other dry"
   ],
   learn:[
    {h:"Climbing through the climates", body:[
      {lead:"In June 1802, the German scientist Alexander von Humboldt climbed high on Chimborazo, a volcano in what is now Ecuador."},
      "With him were the French botanist Aimé Bonpland and the young Ecuadorian Carlos Montúfar. They did not reach the summit. But according to Humboldt’s own account, they climbed higher than any European climber was known to have gone before.",
      "During his travels in the Andes, including the climb of Chimborazo, Humboldt noticed that the plants changed with height. Near the bottom grew palms and other tropical plants. Higher up came forests, then grassland, then bare rock, ice and snow. Climbing a few kilometers up the mountain was like traveling thousands of kilometers from the equator toward a pole.",
      "He sketched the mountain in cross-section in Guayaquil, in what is now Ecuador, in 1803, with the names of plants written at the heights where they grew. He published the drawing in 1807. Historians who later studied his notes found that much of its plant data came from other Andean mountains, not from Chimborazo itself.",
      "Humboldt had seen one control on climate with his own eyes: altitude. This lesson explains it and the other controls."
    ]},
    {h:"Six controls on climate", body:[
      {lead:"Latitude sets the basic pattern. Five other controls change it."},
      "Lesson 1 showed that sunlight heats the equator more than the poles. If latitude were the only control, every place at the same latitude would have the same climate. They don’t. Quito, in Ecuador, is almost on the equator, but it is mild all year. The Sahara and the wet forests of southern China are at similar latitudes, but one is a desert and one is green. Geographers explain these differences with a short list of controls.",
      {table:[["Control","What it changes","Example"],["Latitude","How much solar energy arrives","Warm tropics, cold poles"],["Altitude","Temperature falls with height","Mild Quito on the equator"],["Distance from the sea","How big the gap between summer and winter is","Mild coasts, extreme continental interiors"],["Ocean currents","Warm or cool air along coasts","Mild northwest Europe; dry coast of Peru"],["Winds and pressure belts","Where air rises (rain) or sinks (dry)","Wet equator; deserts near 30° north and south"],["Mountains","Which side gets rain","Wet western Patagonia, dry eastern side"]]},
      "Each control works on its own, but real places feel several at once. Geographers ask: which controls matter most here?"
    ]},
    {h:"Altitude: higher means cooler", body:[
      "Climbers know that mountain tops are cold, even in the tropics. Kilimanjaro in Tanzania is close to the equator, but its top has ice all year, although its glaciers are shrinking. Why?",
      "The air is heated mainly from below, by the warm ground. As you go up, you move away from that heat. The air also gets thinner, and thin air holds less heat. On average, air temperature falls by about **6.5 °C for every 1,000 meters** of height in the lower atmosphere. Scientists call this rate the [[lapse-rate|lapse rate]]. The real rate varies with the weather and the time of day, so 6.5 °C is an average, not an exact rule.",
      {ex:"A coastal city has an average temperature of **28 °C**. A town in the hills nearby is at **2,400 m**. Estimate the town’s average temperature.\n\n**Step 1. Change meters to thousands of meters.** 2,400 m = 2.4 thousand meters.\n**Step 2. Work out the fall.** 2.4 × 6.5 = **15.6 °C** cooler.\n**Step 3. Subtract.** 28 − 15.6 = **12.4 °C**.\n\nSo the town is probably about 12 °C on average, even though it is close to a hot coast. This is why many cities in the tropics were built in the highlands: for example, Addis Ababa in Ethiopia and Bogotá in Colombia.", label:"Example: temperature and height"},
      "Height also changes plants and farming. On a high mountain in the tropics, you can pass through warm forest, cool forest, grassland and bare rock in one day’s climb. Farmers in the Andes have grown different crops at different heights for centuries.",
      "Humboldt’s drawing of Chimborazo showed exactly this."
    ]},
    {h:"The sea keeps coasts mild", body:[
      "Water heats up and cools down much more slowly than land. A sunny day warms a beach’s sand fast, but the sea beside it stays cool. At night, the sand cools quickly, while the sea stays almost the same.",
      "Over a whole year, this matters a lot. Places on coasts have a **maritime** climate: mild summers, mild winters and a small difference between them. Places deep inside a large continent have a **continental** climate: hot summers, very cold winters and a large difference between them. Geographers call this effect [[continentality]].",
      "Northeast Siberia, in Russia, is a famous case. It is far from any open sea, and its winters are among the coldest of any inhabited place, while its summers can be warm. Coastal places at similar latitudes, such as parts of Norway, have much milder winters.",
      {tip:"To see continentality, compare the warmest and the coldest month for two places at the same latitude. The difference between them is called the annual temperature range. Lesson 3 shows how to read it from a climate graph."}
    ]},
    {h:"Ocean currents: rivers in the sea", body:[
      "The oceans have huge, steady currents. Some carry warm water away from the tropics. Others carry cold water toward them. The air above a current takes on its temperature.",
      {list:[
        "**Warm currents.** The Gulf Stream and the North Atlantic Current carry warm water from the Caribbean toward northwest Europe. This is one reason why ports in northern Norway stay free of ice in winter, at latitudes where seas elsewhere freeze.",
        "**Cold currents.** The Humboldt Current (also called the Peru Current) flows north along the coasts of Chile and Peru. The Benguela Current flows north along Namibia, in southwest Africa. They cool the air above them."
      ]},
      "How much the ocean warms Europe as a whole is also debated. Many books give the Gulf Stream most of the credit for Europe’s mild winters. Richard Seager and colleagues (2002) found that two other things matter more: winds that carry mild ocean air over the land, and heat that the ocean stores in summer and gives back in winter. They agree that heat carried by the ocean keeps the seas off northern Norway free of ice.",
      "Cool air near the sea surface is heavy and stable. It does not rise easily to form rain clouds. So coasts beside cold currents are often deserts, with fog but little rain. The Atacama Desert in Chile and the Namib Desert in Namibia are both on such coasts. The Atacama is also in the rain shadow of the Andes, which you will meet at the end of this lesson.",
      "Scientists disagree about how much that rain shadow matters. Many authors have explained the Atacama’s dryness mainly by the Andes blocking moist air from the east. Others, such as the climate scientist René Garreaud (2009), point out that in computer models a lower Andes does not make the Atacama wet. They see the sinking air and the cold ocean as the main causes.",
      "The Humboldt Current is named after Alexander von Humboldt."
    ]},
    {h:"Winds and pressure belts: where air rises and sinks", body:[
      "Air moves in giant loops between the equator and the poles. Two parts of this pattern explain many of the world’s wettest and driest places.",
      "Near the equator, strong sunshine heats the ground. Warm, moist air rises. As it rises, it cools, and its water vapor turns into clouds and heavy rain. This is why the Amazon, the Congo Basin and Indonesia have rain in most months.",
      "That air flows away from the equator high up. At about 30° north and south, much of it sinks back down. Sinking air warms and dries, so clouds rarely form. Many of the world’s great hot deserts are near these latitudes: the Sahara, the Arabian Desert, the Kalahari and the deserts of central Australia.",
      "The winds that blow most often in a place are called its prevailing winds. Between about 35° and 60°, they usually blow from the west. So the western coasts of continents there get a lot of rain from the ocean, as in southern Chile or western Canada.",
      "In some regions the winds change direction with the seasons. This is a **monsoon**. In South Asia, winds blow from the ocean in summer and bring most of the year’s rain. In winter they blow from the land and are dry. West Africa and northern Australia also have monsoon seasons."
    ]},
    {h:"Mountains and rain shadows", body:[
      "When wind meets a mountain range, the air is forced to rise. Rising air cools. When it cools enough, its water vapor forms clouds, and rain or snow falls on the side facing the wind. This is the **windward** side. On the far side, the **leeward** side, the air sinks again. Sinking air warms and dries. The dry area behind the mountains is called a [[rain-shadow|rain shadow]].",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u6-l2-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">A rain shadow</text><path class="d-sage" d="M6 250L120 250L170 90L220 250L334 250L334 266L6 266Z" stroke-width="2"/><ellipse class="d-soft" cx="118" cy="96" rx="44" ry="20" stroke-width="2"/><text class="s" x="118" y="100" text-anchor="middle">clouds</text><path class="d-ink" d="M100 124L96 140M112 124L108 140M124 124L120 140M136 124L132 140" fill="none" stroke-width="2"/><path class="d-ink" d="M14 230L80 230L150 70L190 70L262 222L326 222" fill="none" stroke-width="2.5" marker-end="url(#e2u6-l2-a)"/><text class="s" x="14" y="204">wind from</text><text class="s" x="14" y="218">the ocean</text><text class="s" x="230" y="104">air sinks,</text><text class="s" x="230" y="120">warms, dries</text><text x="60" y="288" text-anchor="middle">Windward: wet</text><text x="276" y="288" text-anchor="middle">Leeward: dry</text><text class="s" x="170" y="58" text-anchor="middle">air rises and cools</text></svg>', alt:"A mountain range seen from the side. Wind from the ocean comes in from the left, rises up the left slope and forms clouds with rain falling on that slope. The air goes over the top, then sinks down the right slope, warming and drying. The left side is labeled windward: wet. The right side is labeled leeward: dry.", cap:"Air rises, cools and drops its rain on the windward side. It sinks, warms and dries on the leeward side, which is in the rain shadow."},
      {ex:"Moist air at sea level is **20 °C**. Wind pushes it up a range **3,000 m** high. Clouds start to form at **1,000 m**.\n\nTwo simple classroom rates are used here. Clear air cools by about **10 °C per 1,000 m** as it rises and warms by the same rate as it sinks. Cloudy air cools more slowly, by about **6 °C per 1,000 m**, because forming clouds releases some heat. (Real rates vary; these are round averages.)\n\n**Step 1. Sea level to cloud base (clear air).** 1,000 m at 10 °C per 1,000 m: 20 − 10 = **10 °C**.\n**Step 2. Cloud base to the top (cloudy air).** 2,000 m at 6 °C per 1,000 m: 10 − 12 = **−2 °C**. Rain and snow fall on this side.\n**Step 3. Down the far side (clear, dry air).** 3,000 m at 10 °C per 1,000 m: −2 + 30 = **28 °C**.\n\nThe air ends **8 °C warmer** and much drier than when it started. That warm, dry wind is called a **foehn** in the Alps and a **chinook** in North America.", label:"Example: a rain shadow, step by step"},
      "Real rain shadows are found on every inhabited continent. In southern South America, winds from the Pacific drop heavy rain on the Chilean side of the Andes, while Argentine Patagonia to the east is dry steppe. North of the Himalaya, the Tibetan Plateau is much drier than the rain-soaked slopes of northeast India to the south. In Australia, the Great Dividing Range takes rain from Pacific winds, and the land west of it is drier.",
      {h:"The windward side: a world record"},
      "Sohra, also called Cherrapunji, is a town in the Khasi Hills of Meghalaya, in northeast India. In summer, monsoon winds from the Bay of Bengal cross the low, flat plains of Bangladesh and then meet these hills. The air is forced up, it cools, and it drops enormous amounts of rain.",
      {table:[["", "Sohra (Cherrapunji)"], ["Where", "Khasi Hills, Meghalaya, northeast India"], ["Wind", "The summer monsoon from the Bay of Bengal"], ["Record", "About 26,500 mm of rain in 12 months, from August 1860 to July 1861: a world record"], ["Compare", "About 20 times the yearly total of the example climate graph in Lesson 3 (1,300 mm)"]]},
      {key:"Altitude, the sea, ocean currents, winds and mountains change the basic pattern set by latitude. A rain shadow forms when air drops its rain rising over mountains and then sinks, warm and dry, on the far side."}
    ]},
    {h:"Where you’ll see this", body:[
      "You can see these controls at work with tools you may already use.",
      {table:[["Where", "What you can notice", "Control"], ["A weather app", "Compare a coastal city with an inland city at a similar latitude. The inland city usually has hotter summers and colder winters.", "Distance from the sea"], ["The screen on a long-distance flight", "The outside air temperature at cruising height, about 10–12 km up, is far below freezing. A standard model of the atmosphere gives about −50 °C to −57 °C there", "Altitude"], ["Free satellite images, such as those in the EU’s Copernicus Browser", "Clouds piled up on the windward side of mountain ranges, and fog along coasts beside cold currents", "Mountains and ocean currents"]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["All places at the same latitude have the same climate.","Altitude, distance from the sea, currents, winds and mountains make big differences at the same latitude."],["Mountain tops are cold because they are closer to space, which is cold.","They are cold because air is heated mainly from the ground, and thinner air higher up holds less heat."],["Deserts are always hot and far from the sea.","Some deserts are on coasts beside cold currents, like the Atacama and the Namib. Some deserts, like the Gobi, have very cold winters."],["The lapse rate is exactly 6.5 °C per 1,000 m everywhere.","6.5 °C is an average. Real rates change with humidity, weather and time of day."],["The leeward side of a mountain is dry because the mountain blocks all wind.","The wind still blows over. It is dry because it lost its water on the windward side and warms as it sinks."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["lapse-rate","continentality","rain-shadow"]}
    ]}
   ],
   try:[
    {id:"e2u6-l2-x1", after:2, type:"match", q:"Match each place to the climate control that best explains the fact about it.", pairs:[
      ["The top of Kilimanjaro, near the equator, has ice all year.","Altitude","Temperature falls with height, so a high peak is cold even in the tropics."],
      ["Ports in northern Norway stay ice-free in winter.","A warm ocean current","The North Atlantic Current brings warm water and milder air to the coast."],
      ["Northeast Siberia has very cold winters and warm summers.","Distance from the sea","Far from the sea, land heats and cools fast, so the annual range is large."],
      ["The Sahara is very dry.","Sinking air near 30° north","Air that rose at the equator sinks near 30°, warming and drying, so clouds rarely form."]
    ]},
    {id:"e2u6-l2-x2", after:3, type:"number", q:"A city on the coast has an average temperature of **30 °C**. A village in the mountains nearby is at **3,000 m**. Using the average lapse rate of **6.5 °C per 1,000 m**, estimate the village’s average temperature.", answer:10.5, tol:0.15, unit:"°C", why:"3,000 m = 3 thousand meters. Fall = 3 × 6.5 = 19.5 °C. Village = 30 − 19.5 = **10.5 °C**.", wrongs:[{v:49.5, tol:0.2, why:"You added the fall. Temperature goes down as you go up, so subtract it."},{v:19.5, tol:0.2, why:"19.5 °C is how much cooler the village is, not its temperature. Subtract it from 30 °C."},{v:-19470, tol:5, why:"You multiplied 3,000 by 6.5. The rate is per 1,000 m, so first change 3,000 m into 3 thousand meters."}]},
    {id:"e2u6-l2-x3", after:5, type:"mcq", q:"Why is the coast of northern Chile one of the driest places on Earth, even though it is next to the ocean?", options:[
      {t:"The cold Humboldt Current cools the air, so rain clouds rarely form", ok:true, why:"Right. Cool air near the surface is stable, so clouds and rain rarely form. The Andes also block moist air from the east, which many scientists see as a second cause."},
      {t:"The ocean there is too salty to evaporate", why:"Salt water evaporates too. The issue is that cool, stable air doesn’t rise to make rain clouds."},
      {t:"It is on the equator, where the hot sun dries everything out and no clouds can ever form", why:"Northern Chile is not on the equator, and many equatorial places are very wet. Rising air at the equator brings rain."},
      {t:"Warm ocean currents there push the clouds out to sea", why:"The current there is cold, not warm, and it is the stable cool air, not pushed clouds, that keeps it dry."}
    ]},
    {id:"e2u6-l2-x4", after:8, type:"order", q:"Put the steps of a rain shadow in order, starting with wind blowing from the ocean.", items:[
      {t:"Moist air blows in from the ocean toward a mountain range.", why:"The process starts with moist air moving toward the mountains."},
      {t:"The air is forced to rise up the windward slope and cools.", why:"Mountains push the air up, and rising air cools."},
      {t:"Water vapor forms clouds, and rain or snow falls on the windward side.", why:"Cooling turns vapor into cloud drops, and the air loses much of its water."},
      {t:"The air crosses the top and sinks down the leeward side.", why:"After the peak, the air goes down the other side."},
      {t:"Sinking air warms and dries, so the leeward side gets little rain.", why:"Warming air can hold its remaining vapor, so clouds rarely form: the rain shadow."}
    ]},
    {id:"e2u6-l2-x5", after:8, type:"spot", q:"Kenji wrote this about the Andes in Patagonia. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Winds from the Pacific reach the Chilean side first.", flag:false, why:"Accurate. Westerly winds blow from the Pacific onto the Chilean side."},
      " ",
      {t:"The air rises and cools, so the Chilean side is wet.", flag:false, why:"Accurate. This is the windward side, where rain falls."},
      " ",
      {t:"The air sinks on the Argentine side and cools down even more.", flag:true, why:"Inaccurate. Sinking air warms, it does not cool. That is why the leeward side is warm and dry."},
      " ",
      {t:"So the Argentine side is drier.", flag:false, why:"Accurate. Argentine Patagonia is in the rain shadow."},
      " ",
      {t:"This happens only in South America.", flag:true, why:"Inaccurate. Rain shadows form beside mountain ranges on every inhabited continent, such as north of the Himalaya and west of Australia’s Great Dividing Range."}
    ]},
    {id:"e2u6-l2-x6", after:8, type:"explain", q:"Amara reads that two cities at the same latitude have very different climates. Explain, using two controls from this lesson, how that can happen.", size:"3–4 sentences", prompt:"Latitude is only the starting point…", model:"Latitude sets how much sunlight arrives, but other controls change the result. If one city is high in the mountains, it will be cooler, because temperature falls by about 6.5 °C per 1,000 meters. If one city is on a coast and the other far inland, the coastal city will have milder summers and winters, because the sea heats and cools slowly. Ocean currents, winds and rain shadows can also make one city wetter or drier than the other.", points:["Says latitude is only one control", "Explains one control correctly, such as altitude", "Explains a second control correctly, such as distance from the sea", "Links each control to a clear difference in temperature or rain"]}
   ],
   apply:{
    intro:"These tasks use free online maps and weather data. Choose any places you like.",
    tasks:[
     {t:"Find a rain shadow on a map", how:[
       "Open a free online map with a terrain or relief view.",
       "Choose a mountain range near a coast. Examples are the Andes, the Western Ghats in India, the Southern Alps of New Zealand and the Atlas Mountains.",
       "Look at the colors on both sides. Green usually means forest or farmland; brown or tan often means dry land.",
       "Write which side faces the prevailing wind, and which side looks drier."
     ], write:"Mountain range… windward side… leeward side… what I saw on the map…"},
     {t:"Compare a coastal and an inland city", how:[
       "Choose two cities at about the same latitude: one on a coast and one far inland.",
       "From their national weather services, write the average temperature of the warmest month and the coldest month for each.",
       "Work out each annual range (warmest minus coldest), and write which city shows continentality."
     ], write:"Coastal city… range… Inland city… range… Continentality shows in…"},
     {t:"Estimate a mountain temperature", how:[
       "Find a city or village that is high in the mountains, and a city near sea level close to it. An online map or encyclopedia gives heights.",
       "Use 6.5 °C per 1,000 m to estimate the difference in average temperature.",
       "Check your estimate against the real normals from a weather service, and write why they might differ."
     ], write:"Places and heights… my estimate… real values… why they differ…"}
    ],
    proof:"Your notes show one rain shadow on a map. They compare two cities’ annual ranges. They also check a temperature estimate for a high place against real data."
   },
   read:[
    {book:"pgeol", where:"Chapter 19 “Climate Change”, section 19.1 “What Makes the Climate Change?”", note:"Background reading on the Sun, the atmosphere and the oceans as controls on climate. The book has no section on rain shadows; this lesson covers them."}
   ],
   sources:[{t:"Moret, P., Muriel, P., Jaramillo, R. and Dangles, O. (2019), Humboldt’s Tableau Physique revisited, Proceedings of the National Academy of Sciences 116(26): 12889–12894", url:"https://doi.org/10.1073/pnas.1904585116"},{t:"Garreaud, R. D. (2009), The Andes climate and weather, Advances in Geosciences 22: 3–11", url:"https://doi.org/10.5194/adgeo-22-3-2009"},{t:"Seager, R. et al. (2002), Is the Gulf Stream responsible for Europe’s mild winters?, Quarterly Journal of the Royal Meteorological Society 128(586): 2563–2586", url:"https://doi.org/10.1256/qj.01.128"},{t:"Thompson, L. G. et al. (2009), Glacier loss on Kilimanjaro continues unabated, Proceedings of the National Academy of Sciences 106(47): 19770–19775", url:"https://doi.org/10.1073/pnas.0906029106"},{t:"Bookhagen, B. and Burbank, D. W. (2010), Toward a complete Himalayan hydrological budget, Journal of Geophysical Research 115: F03019", url:"https://doi.org/10.1029/2009JF001426"},{t:"Wüst, G. (1935), Humboldt-Strom, nicht Peru-Strom! (Humboldt Current, not Peru Current), Petermanns Geographische Mitteilungen; reprinted in the International Hydrographic Review", url:"https://journals.lib.unb.ca/index.php/ihr/article/download/27842/1882520598/1882520844"},{t:"American Meteorological Society, Glossary of Meteorology: Foehn; Rain shadow; Monsoon", url:"https://glossary.ametsoc.org/wiki/Foehn"},{t:"NOAA National Weather Service, JetStream: Global atmospheric circulations", url:"https://www.noaa.gov/jetstream/global/global-circulations"},{t:"NASA Glenn Research Center, Earth Atmosphere Model (standard atmosphere)", url:"https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html"},{t:"World Meteorological Organization, World Weather and Climate Extremes Archive: Greatest 12-month rainfall (Cherrapunji, 1860–1861)", url:"https://wmo.int/asu-map?map=Rain_043"}]
  },
  /* ===================== LESSON 3 · Climate zones, climate graphs and biomes ===================== */
  {id:"e2u6-l3", title:"Climate zones, climate graphs and biomes", minutes:75,
   hook:{q:"In the most widely used climate system, one main group is defined by a rule about the **warmest** month: even the warmest month stays below 10 °C. Which group is it?", options:["Tropical","Dry","Temperate","Polar"], answer:3, reveal:"**Polar.** In the Köppen system, a polar climate has no month warmer than 10 °C, which is too cold for trees to grow. The other groups have their own rules, based on temperature and rain. This lesson teaches the five main groups and how to read the graph that shows them."},
   goals:[
     "Name the five main groups of the Köppen climate system and the rule behind each one",
     "Read a climate graph: find the warmest and coldest months, the annual range, the wettest season and the total rain",
     "Tell a Northern Hemisphere climate graph from a Southern Hemisphere one",
     "Describe the main biomes and link each one to its climate"
   ],
   learn:[
    {h:"Cattle in the Sahara", body:[
      {lead:"In the middle of the Sahara, on the sandstone plateau of Tassili n’Ajjer in southeastern Algeria, the rock walls are covered with paintings and engravings."},
      "They show hippopotamuses and wild animals that died out in the region long ago. They show herds of cattle with people looking after them. Hippos need rivers and lakes, and cattle need grass and water. Today the plateau is desert.",
      "In 1956 and 1957, a team of about a dozen painters and photographers, led by the French explorer Henri Lhote, copied many of the paintings. At the end of 1957, an exhibition of the copies in Paris, at the Pavillon de Marsan, showed them to a wide public.",
      "UNESCO lists Tassili n’Ajjer as a World Heritage site. It counts more than 15,000 drawings and engravings there. How old the oldest are is debated. UNESCO dates the art from about 6000 BCE to the first centuries CE, and gives about 10,000 BCE, some 12,000 years ago, as the start of the region’s prehistoric record. The Metropolitan Museum of Art notes that very few works in the Sahara have firm dates, so scholars expect these time schemes to change.",
      "The Sahara has not always been a desert. Its plants and animals changed because its climate changed. This lesson shows how geographers group climates, and why plants are one of the clearest signs of them."
    ]},
    {h:"Sorting the world’s climates", body:[
      {lead:"There are thousands of weather stations, but only a few kinds of climate."},
      "Lesson 2 showed why climates differ. Geographers also need a way to group similar climates, so they can compare places far apart. The most widely used system was made by the German-Russian scientist **Wladimir Köppen**. He published the first full version in 1900 and revised it several times, until 1936. The climate scientist Rudolf Geiger, who worked with him, later updated it; Geiger’s last version appeared in 1961. It is called the [[koppen-climate-classification|Köppen classification]], or Köppen–Geiger.",
      "Köppen’s idea was practical. Plants respond to temperature and rain, so the pattern of plants shows the climate. He drew his lines where the natural vegetation changes, and he wrote each line as a simple rule about monthly temperature and rain.",
      "Each climate gets a code of two or three letters. The first letter is the main group. The second and third letters add detail, such as when the dry season comes, or how hot the summer is. This lesson uses only the first letter."
    ]},
    {h:"The five main groups", body:[
      {table:[["Group","The rule (simplified)","Examples"],["A · Tropical","Every month is 18 °C or warmer","Singapore, Kinshasa, Manaus"],["B · Dry","More water could evaporate than falls as rain","Riyadh, Alice Springs, Lima"],["C · Temperate","Coldest month between about 0 °C and 18 °C","Buenos Aires, Rome, Shanghai"],["D · Continental","Coldest month below about 0 °C; warmest above 10 °C","Moscow, Harbin, Winnipeg"],["E · Polar","Warmest month below 10 °C","Antarctica, much of Greenland"]]},
      {ex:"A made-up city, **City Z**, has these normals. Every month is between 4 °C and 25 °C. The coldest month is January, at 4 °C. Rain falls in all seasons, about 900 mm a year, which is more than can evaporate there.\n\n**Step 1. Is it dry (B)?** No. It gets more rain than can evaporate.\n**Step 2. Is every month 18 °C or warmer (A)?** No. January is 4 °C.\n**Step 3. Is the warmest month below 10 °C (E)?** No. It reaches 25 °C.\n**Step 4. Where is the coldest month?** At 4 °C, it is between 0 °C and 18 °C, so the city is **C, temperate**.\n\nCheck B first, then work through the temperature rules. That order avoids most mistakes.", label:"Example: placing a city in a group"},
      "Group B is the odd one out. It depends on rain compared with evaporation, not on temperature. A hot desert and a cold desert are both group B.",
      "Two notes help. First, some versions draw the C and D line at 0 °C, and others at −3 °C. Both are in use, so a map may put a city in a different group depending on the version. Second, high mountains often get their own label, **H** (highland), because height changes the climate over short distances. Köppen himself did not use H, but many school maps do.",
      "In 2018, a team of scientists published a detailed new Köppen–Geiger world map based on recent climate data. Maps like this show that the groups form rough bands by latitude, broken up by mountains, coasts and ocean currents. Lesson 2 explained why."
    ]},
    {h:"Reading a climate graph", body:[
      "A [[climate-graph|climate graph]] shows a place’s climate normals for each month on one chart. It has two parts. **Bars** show the average precipitation in each month, read on one axis in millimeters. A **line** shows the average temperature of each month, read on the other axis in degrees Celsius. Because it has two different scales, it is a [[dual-axis|dual-axis chart]].",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">A climate graph</text><path class="d-soft" d="M40 240L308 240" fill="none" stroke-width="1"/><text class="s" x="34" y="244" text-anchor="end">0</text><text class="s" x="338" y="244" text-anchor="end">0</text><path class="d-soft" d="M40 180L308 180" fill="none" stroke-width="1"/><text class="s" x="34" y="184" text-anchor="end">10</text><text class="s" x="338" y="184" text-anchor="end">100</text><path class="d-soft" d="M40 120L308 120" fill="none" stroke-width="1"/><text class="s" x="34" y="124" text-anchor="end">20</text><text class="s" x="338" y="124" text-anchor="end">200</text><path class="d-soft" d="M40 60L308 60" fill="none" stroke-width="1"/><text class="s" x="34" y="64" text-anchor="end">30</text><text class="s" x="338" y="64" text-anchor="end">300</text><rect class="d-lup" x="44" y="234" width="17" height="6" stroke-width="1"/><rect class="d-lup" x="67" y="231" width="17" height="9" stroke-width="1"/><rect class="d-lup" x="90" y="216" width="17" height="24" stroke-width="1"/><rect class="d-lup" x="113" y="186" width="17" height="54" stroke-width="1"/><rect class="d-lup" x="136" y="144" width="17" height="96" stroke-width="1"/><rect class="d-lup" x="159" y="108" width="17" height="132" stroke-width="1"/><rect class="d-lup" x="182" y="90" width="17" height="150" stroke-width="1"/><rect class="d-lup" x="205" y="102" width="17" height="138" stroke-width="1"/><rect class="d-lup" x="228" y="138" width="17" height="102" stroke-width="1"/><rect class="d-lup" x="251" y="192" width="17" height="48" stroke-width="1"/><rect class="d-lup" x="274" y="225" width="17" height="15" stroke-width="1"/><rect class="d-lup" x="297" y="234" width="17" height="6" stroke-width="1"/><path class="d-ink" d="M52.5 222L75.5 210L98.5 180L121.5 150L144.5 120L167.5 96L190.5 78L213.5 84L236.5 108L259.5 144L282.5 186L305.5 216" fill="none" stroke-width="3"/><text class="s" x="52.5" y="258" text-anchor="middle">J</text><text class="s" x="75.5" y="258" text-anchor="middle">F</text><text class="s" x="98.5" y="258" text-anchor="middle">M</text><text class="s" x="121.5" y="258" text-anchor="middle">A</text><text class="s" x="144.5" y="258" text-anchor="middle">M</text><text class="s" x="167.5" y="258" text-anchor="middle">J</text><text class="s" x="190.5" y="258" text-anchor="middle">J</text><text class="s" x="213.5" y="258" text-anchor="middle">A</text><text class="s" x="236.5" y="258" text-anchor="middle">S</text><text class="s" x="259.5" y="258" text-anchor="middle">O</text><text class="s" x="282.5" y="258" text-anchor="middle">N</text><text class="s" x="305.5" y="258" text-anchor="middle">D</text><text class="s" x="6" y="44">°C</text><text class="s" x="338" y="44" text-anchor="end">mm</text><rect class="d-lup" x="40" y="272" width="14" height="12" stroke-width="1"/><text class="s" x="60" y="283">rain (bars, right)</text><path class="d-ink" d="M186 278L206 278" fill="none" stroke-width="3"/><text class="s" x="212" y="283">temperature</text></svg>', alt:"A climate graph with months January to December along the bottom. Blue-gray bars show rain: very little in winter, about 10 to 25 millimeters, rising to a peak of 250 millimeters in July. A line shows temperature: about 3 °C in January, rising smoothly to 27 °C in July and falling back to 4 °C in December. The left axis is temperature from 0 to 30 °C; the right axis is rain from 0 to 300 millimeters.", cap:"A climate graph for a temperate place with a wet summer and a dry winter, like parts of eastern Asia. Temperature is the line; rain is the bars."},
      "Read it in five steps.",
      {ol:[
        "**Check both axes.** Temperature is on the left, rain on the right. Each axis has its own scale.",
        "**Warmest and coldest months.** Find the highest and lowest points of the line. Here July is warmest, at 27 °C, and January is coldest, at 3 °C.",
        "**Annual range.** Subtract: 27 − 3 = **24 °C**. A large range suggests a continental place; a small one suggests a coast or the tropics.",
        "**Wet and dry seasons.** Find the tallest and shortest bars. Here the rain falls mostly from May to September.",
        "**Total rain.** Add the twelve monthly values."
      ]},
      {ex:"The monthly rain values for the graph above are: 10, 15, 40, 90, 160, 220, 250, 230, 170, 80, 25 and 10 mm.\n\n**Add them in groups.** January to April: 10 + 15 + 40 + 90 = 155. May to August: 160 + 220 + 250 + 230 = 860. September to December: 170 + 80 + 25 + 10 = 285.\n**Total:** 155 + 860 + 285 = **1,300 mm** a year.\n\n**Which group?** The coldest month is 3 °C, which is between 0 and 18 °C, so it is **C, temperate**. The wet summer and dry winter show a monsoon influence, as in parts of eastern China.", label:"Example: the total and the group"},
      {tip:"Check the hemisphere. In the Southern Hemisphere, the line is high at both ends (December to February) and low in the middle (June to August). The year runs the same way, but summer comes in January."}
    ]},
    {h:"Biomes: climate you can see", body:[
      "A [[biome]] is a large area with similar plants and animals, shaped mainly by climate. You can think of biomes as Köppen’s idea from the other side. The climate decides which plants can grow. The plants decide which animals can live there.",
      {table:[["Biome","Climate","Examples"],["Tropical rainforest","Hot and wet all year (group A)","Amazon, Congo Basin, Borneo"],["Tropical savanna","Hot, with a long dry season (A)","East African plains, northern Australia"],["Hot desert","Very little rain (B)","Sahara, Arabian Desert, Atacama"],["Temperate grassland","Fairly dry, often with cold winters (B, C or D)","Pampas, Eurasian steppe, North American prairie"],["Mediterranean scrub","Hot dry summers, mild wet winters (C)","Coasts of the Mediterranean, central Chile, Cape Town"],["Temperate forest","Rain all year, mild (C or D)","Western Europe, eastern China, New Zealand"],["Boreal forest (taiga)","Long cold winters, short summers (D)","Siberia, northern Canada, Scandinavia"],["Tundra","Too cold for trees (E)","Northern Alaska, northern Russia"]]},
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="e2u6-l3-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Biomes by temperature and rain</text><path class="d-ink" d="M40 250L40 34" fill="none" stroke-width="2" marker-end="url(#e2u6-l3-a)"/><path class="d-ink" d="M40 250L330 250" fill="none" stroke-width="2" marker-end="url(#e2u6-l3-a)"/><text class="s" x="8" y="30">hot</text><text class="s" x="8" y="248">cold</text><text class="s" x="230" y="274">more rain</text><rect class="d-gold" x="46" y="44" width="84" height="56" rx="6" stroke-width="1.5"/><text class="s" x="88" y="76" text-anchor="middle">hot desert</text><rect class="d-gold" x="136" y="44" width="84" height="56" rx="6" stroke-width="1.5"/><text class="s" x="178" y="76" text-anchor="middle">savanna</text><rect class="d-sage" x="226" y="44" width="98" height="56" rx="6" stroke-width="1.5"/><text class="s" x="275" y="68" text-anchor="middle">tropical</text><text class="s" x="275" y="84" text-anchor="middle">rainforest</text><rect class="d-gold" x="46" y="108" width="84" height="56" rx="6" stroke-width="1.5"/><text class="s" x="88" y="132" text-anchor="middle">grassland</text><text class="s" x="88" y="148" text-anchor="middle">or cold desert</text><rect class="d-sage" x="136" y="108" width="188" height="56" rx="6" stroke-width="1.5"/><text class="s" x="230" y="140" text-anchor="middle">temperate forest</text><rect class="d-lup" x="46" y="172" width="278" height="34" rx="6" stroke-width="1.5"/><text class="s" x="185" y="194" text-anchor="middle">boreal forest (taiga)</text><rect class="d-soft" x="46" y="212" width="278" height="32" rx="6" stroke-width="1.5"/><text class="s" x="185" y="233" text-anchor="middle">tundra</text></svg>', alt:"A chart with temperature on the vertical axis, from cold at the bottom to hot at the top, and rain on the horizontal axis, increasing to the right. In the hot row, from dry to wet: hot desert, savanna, tropical rainforest. In the middle row: grassland or cold desert on the dry side, temperate forest on the wetter side. Below: boreal forest, and at the bottom, the coldest, tundra.", cap:"A simplified view: temperature and rain together decide which biome grows. Real borders are gradual."},
      "Biome maps show what would grow without people. In reality, much of the world’s grassland and temperate forest is now farmland, and many forests have been cut. Unit 8 looks at land use, forests and the people and companies who make those decisions.",
      {h:"When the Sahara was green"},
      "Scientists call the wet period shown in the Tassili paintings the **African Humid Period**. Many studies date it to roughly 14,500 to 5,000 years ago. Small, regular changes in the Earth’s orbit made the summer sunshine stronger in the Northern Hemisphere. This strengthened the West African monsoon and carried rain far to the north.",
      {table:[["", "Then (African Humid Period)", "Now"], ["Climate", "Wetter, with a rainy season; much of it more like today’s savanna", "Group B: dry"], ["Biome", "Grassland, open woodland, lakes and wetlands", "Hot desert"], ["Evidence", "Rock art of cattle, hippos and other wild animals; old lake beds; pollen of grasses and trees buried in the sand", "Measured by today’s weather stations"]]},
      "It is Köppen’s idea from the other side: when the climate changed, the plants and the animals changed with it.",
      {key:"Köppen groups climates into five main types, A to E, using rules about monthly temperature and rain. A climate graph shows those monthly values. Biomes are the plant and animal communities that each climate supports."}
    ]},
    {h:"Where you’ll see this", body:[
      "Climate groups and climate graphs show up in many everyday places.",
      {table:[["Where", "What you see"], ["Online encyclopedias", "Many articles about cities include a climate table of monthly normals, and often the city’s Köppen code"], ["National weather services", "Climate graphs or tables of monthly averages for many stations"], ["Seed packets and garden websites in the United States", "A “hardiness zone”, from the US Department of Agriculture’s Plant Hardiness Zone Map. It is based on the average coldest winter night, and was last updated in 2023"], ["The satellite view of a map app", "Biomes from space: green rainforest, brown and yellow deserts, dark boreal forest"]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A desert must be hot.","Group B is about dryness. The Gobi is a group B desert with very cold winters. Much of Antarctica is also very dry, but Köppen puts it in group E, because it is so cold."],["On a climate graph, the bars and the line use the same scale.","They use two different axes: millimeters for rain and degrees for temperature. Check both."],["The highest bar is always in July.","In the Southern Hemisphere and in many tropical places, the wettest months can be any time of year."],["Köppen borders are exact lines on the ground.","They are drawn from averages, change between versions, and are gradual in reality."],["Biome maps show where forests and grasslands are today.","They show what the climate would support. Farming, cities and logging have changed much of it."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["koppen-climate-classification","climate-graph","biome","dual-axis"]}
    ]}
   ],
   try:[
    {id:"e2u6-l3-x1", after:3, type:"sort", q:"Sort each climate description into its Köppen main group.", buckets:["A · Tropical","B · Dry","D · Continental","E · Polar"], items:[
      {t:"Every month averages 26–28 °C, with rain all year.", b:0, why:"Every month is above 18 °C: tropical."},
      {t:"Hot summers, 50 mm of rain a year, high evaporation.", b:1, why:"Far more water could evaporate than falls: dry."},
      {t:"January −15 °C, July 21 °C, rain in summer.", b:2, why:"Coldest month well below 0 °C and warmest above 10 °C: continental."},
      {t:"Warmest month 4 °C, no trees.", b:3, why:"Warmest month below 10 °C: polar."},
      {t:"Every month above 20 °C, with a long dry season.", b:0, why:"All months above 18 °C, so it is tropical, even with a dry season (a savanna climate)."},
      {t:"Cold winters, very dry all year, far inland in Asia.", b:1, why:"Dryness decides group B, even when winters are cold: a cold desert."}
    ]},
    {id:"e2u6-l3-x2", after:4, type:"number", q:"A place has these monthly rain values (mm), January to December: **5, 10, 30, 80, 150, 180, 200, 210, 160, 60, 15, 5**. What is its total rain for the year?", answer:1105, tol:1, unit:"mm", why:"Add in groups. Jan–Apr: 5 + 10 + 30 + 80 = 125. May–Aug: 150 + 180 + 200 + 210 = 740. Sep–Dec: 160 + 60 + 15 + 5 = 240. Total: 125 + 740 + 240 = **1,105 mm**.", wrongs:[{v:92.08, tol:0.5, why:"You worked out the monthly average (1,105 ÷ 12). The question asks for the total for the year."},{v:205, tol:1, why:"That is the gap between the wettest month (210) and the driest (5). For the total, add all twelve months."}]},
    {id:"e2u6-l3-x3", after:4, type:"mcq", q:"On a climate graph, the temperature line is **highest in January** and **lowest in July**. What does this tell you?", options:[
      {t:"The place is in the Southern Hemisphere", ok:true, why:"Right. Summer in the Southern Hemisphere comes from December to February, so January is warm and July is cool."},
      {t:"The graph has been drawn backwards by mistake", why:"Nothing is wrong. In the Southern Hemisphere, summer falls in January."},
      {t:"The place is on the equator, where seasons are reversed", why:"Near the equator, temperatures change little all year. Reversed seasons point to the Southern Hemisphere."},
      {t:"The place has a polar climate", why:"A polar place can be in either hemisphere. The timing of the warm months shows the hemisphere, not the group."}
    ]},
    {id:"e2u6-l3-x4", after:4, type:"number", q:"A city’s warmest month averages **19 °C** and its coldest averages **−8 °C**. What is its annual temperature range?", answer:27, tol:0.1, unit:"°C", why:"Range = warmest − coldest = 19 − (−8) = 19 + 8 = **27 °C**. Subtracting a negative number is the same as adding it.", wrongs:[{v:11, tol:0.1, why:"You did 19 − 8. The coldest month is −8, and 19 − (−8) = 27."},{v:5.5, tol:0.1, why:"That is the average of the two months. The range is the difference between them."}]},
    {id:"e2u6-l3-x5", after:6, type:"match", q:"Match each biome to the climate that supports it.", pairs:[
      ["Tropical rainforest","Hot and wet in every month","Constant heat and rain let dense forest grow all year."],
      ["Mediterranean scrub","Hot dry summers and mild wet winters","Plants there survive long summer droughts, like in central Chile or around the Mediterranean."],
      ["Boreal forest","Long cold winters and short summers","Cone-bearing trees cope with the cold of Siberia and northern Canada."],
      ["Tundra","Warmest month below 10 °C","Summers are too cold and short for trees; low plants grow instead."]
    ]},
    {id:"e2u6-l3-x6", after:6, type:"explain", q:"Sione is looking at a climate graph. The line stays between 26 °C and 28 °C all year, and the bars show rain every month. Explain which Köppen group this is, and which biome you would expect to find there.", size:"2–3 sentences", prompt:"Every month is…", model:"Every month is warmer than 18 °C, so it is group A, tropical. Because rain falls in every month and it is hot all year, the place can support tropical rainforest. A place with the same heat but a long dry season would more likely be savanna.", points:["Uses the 18 °C rule to choose group A", "Names tropical rainforest as the biome", "Links the year-round rain to the forest"]}
   ],
   apply:{
    intro:"These tasks use free public climate data. Choose any places you like.",
    tasks:[
     {t:"Draw a climate graph", how:[
       "Choose any city. From its national weather service, copy the average temperature and rain for each month. Use the 1991–2020 normals if you can.",
       "On paper or in a spreadsheet, draw bars for rain and a line for temperature, with two axes.",
       "Write the warmest month, the coldest month, the annual range and the total rain."
     ], write:"City… warmest… coldest… range… total rain…"},
     {t:"Give it a Köppen group", how:[
       "Use the five rules in this lesson to choose a main group for your city.",
       "Search for a published Köppen map and check your answer.",
       "If the two differ, write a possible reason (for example the 0 °C or −3 °C line, or height)."
     ], write:"My group… published group… reason for any difference…"},
     {t:"Compare two biomes", how:[
       "Choose two biomes from the table in this lesson, on different continents.",
       "For each, find one plant and one animal that live there, using a museum, park service or encyclopedia website.",
       "Write how each one copes with the climate."
     ], write:"Biome 1… plant… animal… how they cope… Biome 2…"}
    ],
    proof:"Your notes show a climate graph you drew from real data, a Köppen group checked against a published map, and two biomes compared."
   },
   read:[
    {book:"pgeol", where:"Chapter 19 “Climate Change”, section 19.1 “What Makes the Climate Change?”", note:"Background reading. The book has no section on Köppen; this lesson covers it."}
   ],
   sources:[{t:"Peel, M. C., Finlayson, B. L. and McMahon, T. A. (2007), Updated world map of the Köppen-Geiger climate classification, Hydrology and Earth System Sciences 11: 1633–1644", url:"https://doi.org/10.5194/hess-11-1633-2007"},{t:"Kottek, M., Grieser, J., Beck, C., Rudolf, B. and Rubel, F. (2006), World map of the Köppen-Geiger climate classification updated, Meteorologische Zeitschrift 15(3): 259–263", url:"https://doi.org/10.1127/0941-2948/2006/0130"},{t:"Beck, H. E. et al. (2018), Present and future Köppen-Geiger climate classification maps at 1-km resolution, Scientific Data 5: 180214", url:"https://doi.org/10.1038/sdata.2018.214"},{t:"Geiger, R. (1980), Köppen, Wladimir, Neue Deutsche Biographie 12: 371 f.", url:"https://www.deutsche-biographie.de/118713418.html"},{t:"Clark, M. A., Douglas, M. and Choi, J. (2018), Biology 2e, section 44.3 Terrestrial Biomes, OpenStax (Rice University)", url:"https://openstax.org/books/biology-2e/pages/44-3-terrestrial-biomes"},{t:"Cowling, R. M., Rundel, P. W., Lamont, B. B., Arroyo, M. K. and Arianoutsou, M. (1996), Plant diversity in mediterranean-climate regions, Trends in Ecology and Evolution 11(9): 362–366", url:"https://scispace.com/pdf/plant-diversity-in-mediterranean-climate-regions-5407ikl3gc.pdf"},{t:"deMenocal, P. et al. (2000), Abrupt onset and termination of the African Humid Period: rapid climate responses to gradual insolation forcing, Quaternary Science Reviews 19: 347–361", url:"https://www.whoi.edu/cms/files/demenocal00qsr_219404.pdf"},{t:"UNESCO World Heritage Centre, Tassili n’Ajjer (inscribed 1982)", url:"https://whc.unesco.org/en/list/179/"},{t:"Muzzolini, A., Lhote Henri (1903–1991), Encyclopædia Universalis", url:"https://www.universalis.fr/encyclopedie/henri-lhote/"}]
  },
  /* ===================== LESSON 4 · Earth's structure and plate tectonics ===================== */
  {id:"e2u6-l4", title:"Inside the Earth: plates and their boundaries", minutes:75,
   hook:{q:"Rocks near the top of Mount Everest contain fossils of small sea animals. How did they get there?", options:["A great flood once covered the whole mountain and left the shells on top","Seabirds carried the animals inland and dropped them on the high peaks","The rocks formed on an old sea floor and were pushed up when two plates collided","Early climbers carried them up from the coast and left them near the top"], answer:2, reveal:"**The rocks formed on a sea floor and were pushed up.** Millions of years ago, there was an ocean between India and Asia. As the plate carrying India moved north, the sea floor between them was squeezed and lifted. Its rocks, with their fossils, are now part of the Himalaya. This lesson explains how plates move and what happens where they meet."},
   goals:[
     "Describe the Earth’s layers, and tell the lithosphere from the asthenosphere",
     "Explain what tectonic plates are, how fast they move and what evidence supports the theory",
     "Name the three kinds of plate boundary and the landforms each one makes",
     "Use a plate speed to work out how far a plate moves over a long time"
   ],
   learn:[
    {h:"A notch in the ocean floor", body:[
      {lead:"In 1952, in a lab at Columbia University in New York, a young geologist named Marie Tharp was drawing the floor of the Atlantic Ocean."},
      "Women were not allowed to work on the research ships at the time, so she worked with data that others collected. These were thousands of depth readings, made by sending pulses of sound from ships down to the sea floor.",
      "As she plotted the readings, she noticed a deep notch running down the middle of the underwater mountain range called the Mid-Atlantic Ridge. She thought it was a rift valley, where the sea floor was pulling apart.",
      "Her colleague Bruce Heezen at first dismissed the idea as “girl talk”, according to Tharp’s own later account. But when the locations of earthquakes were plotted on the same map, they lined up along her rift.",
      "Her maps helped turn continental drift into plate tectonics. This lesson tells that story, and explains what the plates are."
    ]},
    {h:"Layers like a peach", body:[
      {lead:"No one has drilled deeper than about 12 km into the Earth. Yet scientists know its structure down to the center, 6,371 km below."},
      "How? Earthquake waves travel through the whole planet. They change speed and direction when they pass from one kind of material to another, and some kinds of wave cannot pass through liquid at all. By recording these waves at stations around the world, seismologists have mapped the inside of the Earth.",
      "Think of a peach. It has a thin skin, a thick, soft flesh, and a hard stone in the middle. The Earth has three main layers in a similar pattern.",
      {table:[["Layer","What it is like","Thickness or depth"],["Crust","Thin, solid rock: the “skin”","About 5–10 km under oceans; about 35 km under continents on average, more under mountains"],["Mantle","Hot rock that is solid but can flow very slowly over long periods","Down to about 2,900 km"],["Outer core","Liquid iron and nickel","About 2,900–5,150 km"],["Inner core","Solid iron and nickel, very hot but under great pressure","From about 5,150 km to the center"]]},
      {fig:'<svg viewBox="0 0 340 280"><text x="170" y="20" text-anchor="middle">The Earth’s layers (not to scale)</text><circle class="d-ink" cx="112" cy="150" r="104" stroke-width="3" fill="none"/><circle class="d-gold" cx="112" cy="150" r="100" stroke-width="1"/><circle class="d-rose" cx="112" cy="150" r="54" stroke-width="1.5"/><circle class="d-lup" cx="112" cy="150" r="24" stroke-width="1.5"/><path class="d-ink" d="M192 88L234 66" fill="none" stroke-width="1.5"/><text x="238" y="64">Crust</text><text class="s" x="238" y="80">thin, solid</text><path class="d-ink" d="M190 130L234 120" fill="none" stroke-width="1.5"/><text x="238" y="118">Mantle</text><text class="s" x="238" y="134">flows slowly</text><path class="d-ink" d="M156 176L234 180" fill="none" stroke-width="1.5"/><text x="238" y="178">Outer core</text><text class="s" x="238" y="194">liquid metal</text><path class="d-ink" d="M126 160L234 236" fill="none" stroke-width="1.5"/><text x="238" y="234">Inner core</text><text class="s" x="238" y="250">solid metal</text></svg>', alt:"A circle cut open to show four layers. A thin outer line is the crust, which is thin and solid. Most of the circle is the mantle, hot rock that flows slowly. Inside is the outer core, liquid metal, and at the center the inner core, solid metal.", cap:"The Earth’s main layers. The crust is drawn thicker than it really is: compared with the whole Earth, it is thinner than the skin of a peach."}
    ]},
    {h:"Plates: the broken shell", body:[
      "For geography, the most important division is not crust and mantle, but how the rock behaves. The top layer, about 100 km thick on average, is cold and rigid. It is called the [[lithosphere]]. It includes the crust and the very top of the mantle. Below it is the [[asthenosphere]], where the rock is hot and weak enough to flow very slowly, like very thick toffee.",
      "The lithosphere is broken into large pieces called [[tectonic-plate|tectonic plates]]. There are about a dozen large plates, such as the Pacific, African, Eurasian and Indo-Australian plates, and many smaller ones. One widely used model counts 14 large plates and 38 small ones. They move slowly over the asthenosphere, carrying continents and oceans with them.",
      "How fast? Most plates move a few centimeters a year. That is about as fast as your fingernails grow. It is too slow to feel, but satellites with GPS receivers can measure it today.",
      {ex:"A plate moves **5 cm a year**. How far does it move in **1 million years**?\n\n**Step 1. Multiply.** 5 cm × 1,000,000 = 5,000,000 cm.\n**Step 2. Change to meters.** There are 100 cm in a meter: 5,000,000 ÷ 100 = 50,000 m.\n**Step 3. Change to kilometers.** There are 1,000 m in a kilometer: 50,000 ÷ 1,000 = **50 km**.\n\nOver 100 million years, the same plate would move about 5,000 km. That is how oceans open and close over geological time.", label:"Example: slow, but far"}
    ]},
    {h:"From a bold idea to a theory", body:[
      "In 1912 the German scientist **Alfred Wegener** proposed that the continents had once been joined and had drifted apart. He pointed to the way South America and Africa fit together like puzzle pieces. He also showed that the same fossils and the same kinds of rock appear on continents now separated by oceans. He called the idea continental drift and set it out in his book *The Origin of Continents and Oceans* (1915).",
      "Many geologists rejected the idea. Wegener could not explain what force moved the continents. The answer came only after his death. In the 1950s and 1960s, maps of the sea floor showed long underwater mountain ranges, where new ocean floor forms and spreads outward. Magnetic patterns in the rocks on both sides matched like mirror images. By the late 1960s, these findings were joined into the theory of [[plate-tectonics|plate tectonics]].",
      {h:"Mapping the ridge"},
      "Marie Tharp’s maps were part of that new data. Her rift valley showed where the sea floor was splitting apart, at what is now called a divergent boundary.",
      {table:[["Year", "What happened"], ["1952", "Tharp notices the rift valley in the Mid-Atlantic Ridge"], ["1957", "Tharp and Heezen publish a map of the floor of the North Atlantic"], ["1977", "Their map of the whole ocean floor is published, painted in color by the Austrian painter Heinrich Berann"], ["1997", "The US Library of Congress names Tharp one of the greatest mapmakers of the 20th century"]]},
      "The story is a good example of how science works. A strong idea with good evidence was still not accepted until scientists could explain how it worked. New data, collected with new tools, changed the field."
    ]},
    {h:"Three kinds of boundary", body:[
      "Most earthquakes, volcanoes and young mountains are found along plate boundaries. There are three kinds, named by how the plates move.",
      {fig:'<svg viewBox="0 0 340 420"><defs><marker id="e2u6-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="10" y="22">1 · Divergent: plates move apart</text><rect class="d-sage" x="10" y="44" width="140" height="40" stroke-width="1.5"/><rect class="d-sage" x="190" y="44" width="140" height="40" stroke-width="1.5"/><path class="d-rose" d="M150 84L170 54L190 84Z" stroke-width="1.5"/><path class="d-ink" d="M120 104L40 104" fill="none" stroke-width="2" marker-end="url(#e2u6-l4-a)"/><path class="d-ink" d="M220 104L300 104" fill="none" stroke-width="2" marker-end="url(#e2u6-l4-a)"/><text class="s" x="170" y="124" text-anchor="middle">new crust forms: ridge or rift valley</text><text x="10" y="160">2 · Convergent: plates move together</text><rect class="d-lup" x="10" y="182" width="150" height="30" stroke-width="1.5"/><path class="d-gold" d="M160 176L330 176L330 216L180 216Z" stroke-width="1.5"/><path class="d-lup" d="M160 182L160 212L230 262L240 246Z" stroke-width="1.5"/><path class="d-rose" d="M230 176L250 150L270 176Z" stroke-width="1.5"/><path class="d-ink" d="M60 236L130 236" fill="none" stroke-width="2" marker-end="url(#e2u6-l4-a)"/><path class="d-ink" d="M310 236L270 236" fill="none" stroke-width="2" marker-end="url(#e2u6-l4-a)"/><text class="s" x="10" y="282">ocean plate sinks (subduction):</text><text class="s" x="10" y="298">trench, volcanoes, mountains</text><text x="10" y="318">3 · Transform: plates slide past</text><rect class="d-sage" x="10" y="346" width="155" height="30" stroke-width="1.5"/><rect class="d-gold" x="175" y="346" width="155" height="30" stroke-width="1.5"/><path class="d-ink" d="M140 340L40 340" fill="none" stroke-width="2" marker-end="url(#e2u6-l4-a)"/><path class="d-ink" d="M200 384L300 384" fill="none" stroke-width="2" marker-end="url(#e2u6-l4-a)"/><text class="s" x="170" y="410" text-anchor="middle">earthquakes, few volcanoes</text></svg>', alt:"Three panels from top to bottom. Divergent: two blocks move apart, with arrows pointing outward. New crust rises in the gap to form a ridge or rift valley. Convergent: a thin ocean plate from the left moves toward a thicker continental plate on the right. It bends down beneath it, and there is a volcano on the continent above. The caption says the ocean plate sinks, called subduction, making a trench, volcanoes and mountains. Transform: two blocks side by side with arrows pointing in opposite directions along the line between them, labeled earthquakes, few volcanoes.", cap:"The three kinds of plate boundary, seen from the side (divergent and convergent) and from above (transform)."},
      {list:[
        "**[[divergent-boundary|Divergent boundaries]]**: plates move apart. Hot rock rises from below and forms new crust. Under the oceans this makes long **mid-ocean ridges**, like the Mid-Atlantic Ridge, which rises above the sea in Iceland. On land, the crust stretches and sinks to form a **rift valley**, like the East African Rift. The Red Sea is a young ocean opening between Africa and Arabia.",
        "**[[convergent-boundary|Convergent boundaries]]**: plates move toward each other. If one plate carries ocean floor, that heavier plate bends down and sinks into the mantle. This sinking is called [[subduction]]. It makes a deep **trench** in the sea floor. It also makes a chain of volcanoes on the other plate. The Andes rise above the plate sinking under South America. Where two ocean plates meet, the volcanoes form an arc of islands. The Mariana Islands and Tonga in the Pacific, and the Lesser Antilles in the Caribbean, are examples. Where two continents meet, neither sinks easily. The crust crumples into high **fold mountains**, such as the Himalaya (India meeting Asia) and the Zagros Mountains of Iran (Arabia meeting Eurasia).",
        "**[[transform-boundary|Transform boundaries]]**: plates slide past each other sideways. Crust is neither made nor destroyed, so there are few volcanoes, but the plates stick and then slip, causing earthquakes. Examples are the San Andreas Fault in California, the Alpine Fault in New Zealand and the North Anatolian Fault in Türkiye."
      ]},
      {ex:"**Place:** the west coast of South America.\n**Step 1. Which plates?** The Nazca Plate (ocean floor) and the South American Plate (a continent).\n**Step 2. How do they move?** Toward each other.\n**Step 3. Which boundary?** Convergent, with the heavier ocean plate sinking: subduction.\n**Step 4. What does it make?** A deep trench offshore, the Andes, a chain of volcanoes, and large earthquakes. Chile has had several of the world’s largest recorded earthquakes, as Lesson 5 shows.", label:"Example: reading a boundary"}
    ]},
    {h:"The Ring of Fire and hotspots", body:[
      "Around the edges of the Pacific Ocean, plates sink under their neighbors almost all the way round. This chain of trenches, volcanoes and earthquake zones is called the [[ring-of-fire|Ring of Fire]]. It is about 40,000 km long. According to National Geographic Education, about 75% of the Earth’s volcanoes are along it, and about 90% of its earthquakes happen along its path. The US Geological Survey (USGS) counts about 81% of the world’s largest earthquakes along this belt.",
      "Not every volcano is on a boundary. A few are above **hotspots**: places where unusually hot rock rises from deep in the mantle. As a plate moves over a hotspot, it builds a line of volcanoes, oldest at one end. The islands of Hawaiʻi formed this way, in the middle of the Pacific Plate. Lesson 6 returns to volcanoes.",
      "Scientists still debate what lies under a hotspot. Many think a column of hot rock, a **mantle plume**, rises from deep in the mantle. Others, such as the geophysicist Gillian Foulger (2002), argue that some hotspots, such as Iceland, come from shallower processes linked to the plates themselves. The USGS also notes that later studies question whether hotspots are deep or stay in one place.",
      {key:"The Earth’s rigid outer shell is broken into plates that move a few centimeters a year. Where they move apart, together or past each other, they make ridges and rifts, trenches and mountains, and most of the world’s earthquakes and volcanoes."}
    ]},
    {h:"Where you’ll see this", body:[
      "Moving plates affect some digital tools you use every day.",
      {table:[["Where", "What it shows"], ["Your phone’s GPS and maps", "Plates move a few centimeters a year, so the official coordinates of places slowly drift away from GPS positions. Some countries update their official coordinates from time to time, so that maps match GPS."], ["Free 3D globe apps, such as Google Earth", "The shape of the ocean floor, including the Mid-Atlantic Ridge that Tharp mapped"], ["Online earthquake maps from geological surveys", "Recent earthquakes around the world. Most of them line up along plate boundaries."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The mantle is a sea of liquid lava.","The mantle is almost entirely solid rock. It flows very slowly over millions of years. Only small parts melt."],["The plates are the continents.","Plates carry both continents and ocean floor. The Pacific Plate is almost all ocean."],["Plates move too slowly to measure.","GPS stations measure their movement of a few centimeters a year directly."],["Wegener’s idea was accepted as soon as he published it.","Most geologists rejected it for decades, until sea-floor evidence in the 1950s and 1960s explained how plates move."],["All volcanoes are on plate boundaries.","Most are, but hotspot volcanoes like those of Hawaiʻi are in the middle of a plate."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["lithosphere","asthenosphere","tectonic-plate","plate-tectonics","divergent-boundary","convergent-boundary","transform-boundary","subduction","ring-of-fire"]}
    ]}
   ],
   try:[
    {id:"e2u6-l4-x1", after:2, type:"order", q:"Put the Earth’s layers in order, from the **surface** to the **center**.", items:[
      {t:"Crust", why:"The thin, solid outer skin, 5–70 km thick."},
      {t:"Mantle", why:"The thickest layer, solid but slowly flowing rock, down to about 2,900 km."},
      {t:"Outer core", why:"Liquid iron and nickel, from about 2,900 to 5,150 km."},
      {t:"Inner core", why:"Solid iron and nickel at the center, kept solid by great pressure."}
    ]},
    {id:"e2u6-l4-x2", after:3, type:"number", q:"A plate moves **3 cm a year**. How far, in kilometers, does it move in **2 million years**?", answer:60, tol:0.5, unit:"km", why:"3 cm × 2,000,000 = 6,000,000 cm. ÷ 100 = 60,000 m. ÷ 1,000 = **60 km**.", wrongs:[{v:6000, tol:1, why:"You divided by 1,000 only. Centimeters to kilometers needs two steps: ÷ 100 to get meters (60,000 m), then ÷ 1,000 to get kilometers (60 km)."},{v:600, tol:1, why:"Check the conversions: 100 cm in a meter and 1,000 m in a kilometer. The answer is 60 km."},{v:6000000, tol:1, why:"That is the distance in centimeters. Change it to kilometers by dividing by 100,000."}]},
    {id:"e2u6-l4-x3", after:4, type:"mcq", q:"Why did many geologists reject Wegener’s continental drift for decades?", options:[
      {t:"He had no fossil or rock evidence at all", why:"He did have evidence: matching coastlines, fossils and rocks on separate continents."},
      {t:"He could not explain what force moved the continents", ok:true, why:"Right. Without a mechanism, many scientists doubted the idea. Sea-floor spreading, found in the 1950s and 1960s, supplied it."},
      {t:"Satellites showed that the continents were not moving", why:"There were no satellites in Wegener’s time. Today GPS shows the plates do move."},
      {t:"He said the continents moved several meters each day", why:"Wegener did not claim this. The problem was the missing mechanism, not the speed."}
    ]},
    {id:"e2u6-l4-x4", after:5, type:"sort", q:"Which kind of plate boundary made each feature?", buckets:["Divergent","Convergent","Transform"], items:[
      {t:"The Mid-Atlantic Ridge", b:0, why:"New ocean floor forms where plates move apart."},
      {t:"The Himalaya", b:1, why:"India and Asia are moving together; the crust crumples into fold mountains."},
      {t:"The San Andreas Fault", b:2, why:"Two plates slide past each other sideways."},
      {t:"The East African Rift", b:0, why:"The crust is stretching and pulling apart, forming a rift valley."},
      {t:"The Andes and the trench beside them", b:1, why:"An ocean plate sinks under South America: subduction."},
      {t:"The Alpine Fault in New Zealand", b:2, why:"Two plates slide past each other, causing earthquakes."}
    ]},
    {id:"e2u6-l4-x5", after:7, type:"mcq", q:"The islands of Hawaiʻi are in the middle of the Pacific Plate, far from any boundary. Why do they have volcanoes?", options:[
      {t:"The Pacific Plate is splitting apart under the islands", why:"There is no divergent boundary at Hawaiʻi. The islands are far from the plate’s edges."},
      {t:"They are above a hotspot of rising hot rock", ok:true, why:"Right. As the plate moves over the hotspot, a line of volcanoes forms, oldest at one end."},
      {t:"Another plate is sinking under them in a trench", why:"There is no trench beside Hawaiʻi. Subduction volcanoes are found at plate edges."},
      {t:"Ocean water heats up enough to melt the rock", why:"Sea water does not melt rock. The heat comes from inside the Earth."}
    ]},
    {id:"e2u6-l4-x6", after:7, type:"explain", q:"Explain to a friend why there are many volcanoes and deep trenches along the west coast of South America but not along its east coast.", size:"3–4 sentences", prompt:"The west coast is a plate boundary…", model:"The west coast is a convergent plate boundary. The ocean plate there, the Nazca Plate, is moving toward South America and sinking under it, which is called subduction. The sinking plate makes a deep trench offshore, and rock melts above it to feed a chain of volcanoes in the Andes. The east coast is in the middle of the South American Plate, far from any boundary, so it has no subduction.", points:["Names the west coast as a convergent boundary", "Explains subduction of an ocean plate", "Links subduction to the trench and the volcanoes", "Says the east coast is not on a plate boundary"]}
   ],
   apply:{
    intro:"These tasks use free maps from official science agencies. Choose any region you like.",
    tasks:[
     {t:"Find plate boundaries on a map", how:[
       "Search for a map of plate boundaries from the USGS or another national geological survey.",
       "Choose one boundary on a continent other than your own.",
       "Write which plates meet there, how they move, and which kind of boundary it is."
     ], write:"Boundary… plates… movement… kind of boundary…"},
     {t:"Match landforms to boundaries", how:[
       "On a free online map with a relief view, find one mid-ocean ridge or rift, one chain of fold mountains and one deep trench.",
       "For each, write its name and the kind of plate boundary that made it."
     ], write:"Ridge or rift… Fold mountains… Trench… boundaries…"},
     {t:"Measure a moving plate", how:[
       "Search for a map of plate speeds measured by GPS. Geological surveys and universities publish them.",
       "Find one station and note its speed in millimeters or centimeters a year.",
       "Work out how far it would move in 1 million years, step by step."
     ], write:"Station and speed… my working… distance in km…"}
    ],
    proof:"Your notes name one plate boundary and its type, three landforms linked to boundaries, and a distance worked out from a real GPS speed."
   },
   read:[
    {book:"pgeol", where:"Chapter 9 “Earth’s Interior”, section 9.1 “Understanding Earth Through Seismology”, and Chapter 10 “Plate Tectonics”, sections 10.1 “Alfred Wegener: The Father of Plate Tectonics” and 10.4 “Plate, Plate Motions, and Plate Boundary Processes”", note:"Read them after this lesson. Section 10.3 adds the sea-floor evidence of the 1950s and 1960s."}
   ],
   sources:[{t:"Earle, S. (2019), Physical Geology, 2nd ed., BCcampus (open textbook, CC BY 4.0), sections 9.1, 10.1 and 10.3", url:"https://opentextbc.ca/physicalgeology2ed/"},{t:"Kious, W. J. and Tilling, R. I. (1996), This Dynamic Earth: The Story of Plate Tectonics, US Geological Survey", url:"https://pubs.usgs.gov/gip/dynamic/understanding.html"},{t:"Felt, H. (2017), Marie Tharp: plate tectonics pioneer, GSA Today 27(6): 32–33, Geological Society of America", url:"https://rock.geosociety.org/net/gsatoday/archive/27/6/pdf/i1052-5173-27-6-32.pdf"},{t:"Newcomb, S. (2022), Marie Tharp’s discovery of the mid-ocean ridge rift valley in 1952, IUGS E-bulletin; AIP Niels Bohr Library and Archives", url:"https://www.aip.org/library/marie-tharps-discovery-of-the-mid-ocean-ridge-rift-valley-in-1952"},{t:"Foulger, G. R. (2002), Plumes, or plate tectonic processes?, Astronomy and Geophysics 43(6): 6.19–6.23", url:"https://doi.org/10.1046/j.1468-4004.2002.43619.x"},{t:"US Geological Survey, Where do earthquakes occur?", url:"https://www.usgs.gov/faqs/where-do-earthquakes-occur"},{t:"IUGS International Commission on Geoheritage, The Ordovician rocks of Mount Everest", url:"https://iugs-geoheritage.org/?p=3648"},{t:"Geoscience Australia (2017), Australia officially moves 1.8 metres northeast (GDA2020)", url:"https://www.ga.gov.au/news/news-archive/australia-officially-moves-1.8-metres-northeast"},{t:"Bird, P. (2003), An updated digital model of plate boundaries, Geochemistry, Geophysics, Geosystems 4(3): 1027", url:"https://doi.org/10.1029/2001GC000252"},{t:"NOAA Ocean Exploration, What is the Ring of Fire?", url:"https://oceanexplorer.noaa.gov/facts/rof.html"}]
  },
  /* ===================== LESSON 5 · Earthquakes ===================== */
  {id:"e2u6-l5", title:"Earthquakes: magnitude, intensity and shaking", minutes:75,
   hook:{q:"A magnitude 7 earthquake and a magnitude 5 earthquake: about how much more energy does the magnitude 7 release?", options:["About 2 times","About 20 times","About 100 times","About 1,000 times"], answer:3, reveal:"**About 1,000 times.** Each whole step on the magnitude scale means about 32 times more energy. Two steps is 32 × 32, which is about 1,000. That is why a magnitude 7 can destroy a city while a magnitude 5 usually breaks windows. This lesson explains how earthquakes happen and how they are measured."},
   goals:[
     "Explain how an earthquake happens on a fault, and name the focus, the epicenter and the main kinds of seismic wave",
     "Explain moment magnitude, and work out energy ratios using “about 32 times per step”",
     "Tell magnitude from intensity, and explain why one earthquake shakes some places more than others",
     "Describe what can and cannot be forecast about earthquakes"
   ],
   learn:[
    {h:"Two alarms in Mexico City", body:[
      {lead:"On the morning of September 19, 2017, millions of people in Mexico City left their offices and schools for a national earthquake drill."},
      "The date was not chosen by chance. On September 19, 1985, a great earthquake had destroyed hundreds of buildings in the city. The drill was a way to remember it and to practice.",
      "About two hours after the drill, the ground began to shake for real. The new earthquake, of magnitude 7.1, started about 120 km away, under the neighboring state of Puebla. The city’s earthquake alarm went off. But according to a study of the alarm system by the seismologist Richard Allen and colleagues (2018), the alarm sounded about 5 seconds after the first, weaker waves arrived, so many people felt the shaking first. The stronger waves came about 20 seconds later.",
      "Twelve days earlier, the same alarm had done much better. On September 7, a larger earthquake had struck under the Pacific Ocean, off the coast of Chiapas, hundreds of kilometers to the southeast. According to scientists who studied the alarm system, the warning reached Mexico City about two minutes before the shaking did.",
      "So the bigger, farther earthquake gave more warning, and the smaller, closer one did far more damage in the city. This lesson explains both."
    ]},
    {h:"Stick, bend, slip", body:[
      {lead:"An earthquake is the sudden release of energy stored in bent rock."},
      "Lesson 4 showed that plates move a few centimeters a year. But along most boundaries, the edges don’t slide smoothly. They are rough, and friction holds them together. The plates keep moving, so the rocks near the boundary slowly bend, like a stick you bend in your hands.",
      "A break in the rock where the two sides can move is called a **fault**. When the stress becomes greater than the friction, the fault suddenly slips. The bent rock springs back, and the stored energy goes out as waves that shake the ground. This is an [[earthquake]]. It can take hundreds of years to build up the stress, and seconds to release it.",
      "The point underground where the slip starts is the **focus** (or hypocenter). The point on the surface directly above it is the [[epicenter]]. News reports usually give the epicenter and the depth of the focus. Shallow earthquakes, less than about 70 km deep, usually cause stronger shaking at the surface than deep ones of the same size.",
      "Most large earthquakes are followed by **aftershocks**: smaller earthquakes nearby, as the rocks adjust. They can continue for months or years. Some are strong enough to damage buildings already weakened by the main shock."
    ]},
    {h:"Three kinds of wave", body:[
      "The energy travels as seismic waves. Scientists record them with instruments called seismometers.",
      {table:[["Wave","How it moves","What it does"],["P wave (primary)","Push and pull, like a spring","Fastest; arrives first; often felt as a sharp jolt"],["S wave (secondary)","Side to side or up and down","Slower; stronger shaking; cannot pass through liquid"],["Surface waves","Roll along the surface","Slowest; often do the most damage to buildings"]]},
      "P waves arrive before the stronger S waves and surface waves. So a network of sensors can detect an earthquake and send an alert. The alert can reach places farther away a few seconds before the strong shaking. Lesson 11 looks at these earthquake early warning systems.",
      {h:"Why an alarm can beat the shaking"},
      "Mexico’s alarm system uses this race. Sensors near the Pacific coast, where many large earthquakes start, notice an earthquake within seconds. A computer then sends a warning by radio. Radio signals travel at almost the speed of light, but seismic waves travel only a few kilometers per second. So the farther a city is from where the earthquake starts, the longer its warning.",
      {table:[["","Chiapas: September 7, 2017","Puebla: September 19, 2017"],["Where it started","Under the Pacific, off the coast of Chiapas","Under Puebla, the neighboring state"],["Distance from Mexico City","Hundreds of kilometers (more than 700 km)","About 120 km"],["Magnitude (USGS)","8.2","7.1"],["Warning in Mexico City","About two minutes, according to scientists who studied the system","About 5 seconds after the first waves, and about 20 seconds before the stronger ones, according to the same scientists"],["Damage in Mexico City","Much less","Many buildings collapsed"]]},
      "The Chiapas earthquake started far away, so the warning had a long head start. The Puebla earthquake started much closer, so the strong shaking arrived almost as soon as the alarm. Very close to an epicenter, there may be no warning at all."
    ]},
    {h:"Magnitude: the size of the earthquake", body:[
      "[[earthquake-magnitude|Magnitude]] measures the size of the earthquake itself: how much energy was released at the source. Each earthquake has one magnitude, wherever you are.",
      "In 1935 the US seismologist Charles Richter made the first widely used magnitude scale. It worked well for small, nearby earthquakes in California, but it gave values that were too low for very large ones. Today seismologists use the [[moment-magnitude|moment magnitude scale]] (written **Mw**). It is based on the physical size of the slip: the area of the fault that moved, how far it moved, and how stiff the rock is. News reports often still say “the Richter scale”, but the number given is usually a moment magnitude.",
      "Magnitude is a [[log-scale|logarithmic scale]]. Each whole number is not one step bigger, but many times bigger. According to the US Geological Survey (USGS), each whole number up the scale means **10 times** more ground movement on a seismometer and about **32 times more energy**.",
      {fig:'<svg viewBox="0 0 340 290"><text x="170" y="20" text-anchor="middle">Energy released, shown as area</text><rect class="d-rose" x="148" y="48" width="180" height="180" stroke-width="2"/><text x="238" y="146" text-anchor="middle">M7</text><text class="s" x="238" y="166" text-anchor="middle">about 1,000 units</text><rect class="d-gold" x="70" y="196" width="32" height="32" stroke-width="2"/><text x="86" y="252" text-anchor="middle">M6</text><text class="s" x="86" y="270" text-anchor="middle">32 units</text><rect class="d-inkf" x="20" y="222" width="6" height="6"/><text x="23" y="252" text-anchor="middle">M5</text><text class="s" x="23" y="270" text-anchor="middle">1 unit</text></svg>', alt:"Three squares whose areas show energy. A tiny dot-sized square for magnitude 5 is 1 unit. A small square for magnitude 6 is 32 units. A large square for magnitude 7 is about 1,000 units.", cap:"Each step up the magnitude scale means about 32 times more energy. Two steps means about 1,000 times."},
      {ex:"How much more energy does a magnitude **8** earthquake release than a magnitude **6**?\n\n**Step 1. Count the steps.** 8 − 6 = 2 whole steps.\n**Step 2. Multiply by 32 for each step.** 32 × 32 = 1,024.\n**Step 3. Round sensibly.** “About 32” is itself rounded (the exact factor is about 31.6), so the answer is **about 1,000 times** more energy.\n\nThree steps would be 32 × 32 × 32, about 32,000 times. This is why the difference between a magnitude 6 and a magnitude 9 is enormous.", label:"Example: counting the steps"},
      {ex:"The USGS gives the two September 2017 earthquakes these magnitudes: **Chiapas 8.2** and **Puebla 7.1**.\n\n**Step 1. Count the steps.** 8.2 − 7.1 = 1.1 steps.\n**Step 2. Estimate.** A little more than one step means a little more than 32 times. With a calculator, 32 to the power 1.1 is **about 45**.\n\nSo the Chiapas earthquake released about 45 times more energy. Yet it did far less damage in Mexico City. Magnitude alone cannot explain that. The next section can.", label:"Example: the two Mexican earthquakes"},
      "The largest earthquake recorded with instruments was the **magnitude 9.5** earthquake in southern Chile on May 22, 1960, often called the Valdivia earthquake. The USGS list of the largest earthquakes also includes Alaska (9.2, 1964), Sumatra in Indonesia (9.1, 2004) and northeast Japan (9.1, 2011). All four were at subduction zones."
    ]},
    {h:"Intensity: what people feel", body:[
      "[[seismic-intensity|Intensity]] is different. It measures the strength of shaking and its effects at **one place**. One earthquake has one magnitude, but many intensities: strong near the epicenter, weaker far away.",
      "Countries use different intensity scales. The **Modified Mercalli Intensity** scale is used in the United States and many other countries. It runs from I (not felt) to XII (total destruction), written in Roman numerals. Europe often uses the European Macroseismic Scale (EMS-98), which also has 12 levels. Japan’s Meteorological Agency uses its own seismic intensity scale with 10 levels, from 0 to 7, where 5 and 6 each have a lower and an upper level.",
      "Intensity depends on more than distance:",
      {list:[
        "**Depth.** A shallow focus shakes the surface harder.",
        "**Ground.** Soft soil, sand and old lake beds can make shaking much stronger than on solid rock. Wet, sandy ground can even behave like a liquid for a short time, which is called liquefaction.",
        "**Buildings.** The same shaking that a well-built frame survives can bring down a heavy building of unreinforced brick or poor concrete."
      ]},
      {h:"Mexico City: a city on an old lake"},
      "Mexico City shows the **ground** effect clearly. Much of the city is built on the bed of Lake Texcoco, an old lake that was drained over the centuries. The soft, wet clay under the city can make shaking much stronger than on solid rock, and it can keep the ground shaking for longer. In 1985, and again in 2017, most of the buildings that collapsed were on the old lake bed or near its edge. Neighborhoods on firmer ground were damaged much less.",
      {ex:"One earthquake of **magnitude 6.5** strikes. Three towns report:\n\n**Town A**, 10 km away, on soft river sand: intensity **VIII**. Many weak buildings badly damaged.\n**Town B**, 10 km away, on solid rock: intensity **VI**. Some cracked walls.\n**Town C**, 120 km away: intensity **III**. Felt indoors, like a passing truck.\n\nThe magnitude is the same for all three: **6.5**. The intensity changes with distance and ground. Towns A and B are the same distance away, so the difference between them comes from the ground.", label:"Example: one magnitude, many intensities"}
    ]},
    {h:"Can earthquakes be predicted?", body:[
      "No one can predict the exact time, place and size of a future earthquake. The USGS states that neither it nor any other scientist has ever predicted a major earthquake in this way. Claims that animals or the weather can tell when an earthquake will strike have not held up in testing. A 2016 study by Satoshi Ide and colleagues found that large earthquakes are slightly more likely when the tides raised by the Moon and Sun are strongest, but the effect is too small to predict any one earthquake.",
      "Notice that Mexico’s alarm is not a prediction. It sounds after an earthquake has already started, and it uses the time the waves need to travel.",
      "Scientists can **forecast** in a different sense. By studying faults and past earthquakes, they work out the probability of strong shaking in an area over many years. For example, a hazard map may show a high chance of strong shaking somewhere in a region within the next 50 years. These maps guide building codes and insurance.",
      "Many seismologists put it this way: earthquakes don’t kill people; collapsing buildings do. Where governments write strong building codes and enforce them, the same shaking causes far fewer deaths. Lesson 10 compares real cases and asks who was responsible.",
      {key:"Magnitude is the size of the earthquake at its source, on a scale where each step is about 32 times more energy. Intensity is the shaking at one place, which depends on distance, depth, ground and buildings."}
    ]},
    {h:"Where you’ll see this", body:[
      "Earthquake science now reaches people through their phones in three main ways.",
      {table:[["Tool","Who runs it","What it does"],["**Early warnings**","In Japan, the Japan Meteorological Agency (since 2007). On the US West Coast, ShakeAlert, run by the USGS with universities and state agencies","Sends alerts through TV, radio and other media in Japan, and to phones in California, Oregon and Washington. One way to receive ShakeAlert is **MyShake**, a free app from the University of California, Berkeley. It can also use the phone’s own motion sensor to record shaking for scientists."],["**“Did You Feel It?”**","USGS","After an earthquake, asks anyone, anywhere in the world, to describe what they felt, and turns thousands of answers into an intensity map. Your own report can become part of the map."],["**ShakeMap**","USGS","Uses instrument readings to show how strong the shaking was in each area: intensity, on a map. Emergency teams use it to decide where to send help first."]]},
      "Where these warnings exist, they usually give seconds, not minutes. That is why safety agencies in many countries teach one short action to do right away: **drop, cover and hold on**."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A magnitude 8 is twice as strong as a magnitude 4.","The scale is logarithmic. Four steps means about 32 × 32 × 32 × 32, roughly a million times more energy."],["Magnitude and intensity are the same thing.","Magnitude is one number for the whole earthquake. Intensity varies from place to place."],["The Richter scale is still the standard for big earthquakes.","Moment magnitude replaced it for large earthquakes. Reporters often still say “Richter”."],["Scientists can predict earthquakes if they look hard enough.","No one can predict the time, place and size. Scientists forecast probabilities over years. Alarms only warn after an earthquake starts."],["The ground can open up and swallow towns.","Cracks can form, but the ground does not open and close like a mouth. Most deaths come from falling buildings."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["earthquake","epicenter","earthquake-magnitude","moment-magnitude","seismic-intensity","log-scale"]}
    ]}
   ],
   try:[
    {id:"e2u6-l5-x1", after:2, type:"mcq", q:"A news report says: “The quake’s epicenter was 40 km south of the city, at a depth of 15 km.” What is the epicenter?", options:[
      {t:"The point underground, 15 km deep, where the fault first slipped", why:"That is the focus, or hypocenter. The epicenter is on the surface."},
      {t:"The surface point directly above where the slip began", ok:true, why:"Right. The depth tells you how far below the epicenter the focus was."},
      {t:"The place where the shaking was strongest", why:"Shaking is often strongest near the epicenter, but soft ground elsewhere can shake harder. The epicenter is defined by position, not by shaking."},
      {t:"The nearest city to the earthquake", why:"The epicenter is a point above the focus. It may be far from any city, even out at sea."}
    ]},
    {id:"e2u6-l5-x2", after:4, type:"number", q:"Using **about 32 times more energy per whole step**, about how many times more energy does a magnitude **7.0** earthquake release than a magnitude **5.0**? (Give a whole number.)", answer:1000, tol:30, unit:"times", why:"Two steps: 32 × 32 = 1,024, which is **about 1,000** times. (With the exact factor, 31.6 × 31.6 = 1,000.)", wrongs:[{v:64, tol:1, why:"You added 32 + 32. Each step multiplies: 32 × 32."},{v:2, tol:0.1, why:"The scale is logarithmic, not ordinary. Two steps is not twice; it is 32 × 32."},{v:100, tol:1, why:"100 is the change in ground movement on a seismometer (10 × 10). Energy grows faster: about 32 × 32."}]},
    {id:"e2u6-l5-x3", after:5, type:"sort", q:"Is each statement about **magnitude** or **intensity**?", buckets:["Magnitude","Intensity"], items:[
      {t:"It was a 7.8.", b:0, why:"A single number for the size of the earthquake is its magnitude."},
      {t:"In the capital, plates fell off shelves and walls cracked.", b:1, why:"Effects at one place describe intensity."},
      {t:"Shaking reached level VIII in towns built on old lake beds.", b:1, why:"A Roman numeral at a place is a Modified Mercalli intensity."},
      {t:"It released about 32 times more energy than last year’s quake.", b:0, why:"Energy at the source is about magnitude."},
      {t:"People 300 km away felt it only weakly.", b:1, why:"What people felt at a distant place is intensity."},
      {t:"It was based on the area of the fault and how far it slipped.", b:0, why:"That describes moment magnitude, which comes from the size of the slip."}
    ]},
    {id:"e2u6-l5-x4", after:5, type:"mcq", q:"Two neighborhoods are the same distance from an earthquake. One is on solid rock, and one is on soft, wet sand. Which is more likely to have higher intensity?", options:[
      {t:"The one on solid rock, because rock carries the waves better", why:"Soft sediments usually make shaking stronger, not weaker. Rock tends to shake less."},
      {t:"Both the same, because intensity depends only on distance", why:"Intensity also depends on ground, depth and buildings."},
      {t:"The one on soft sand, because soft ground can make shaking stronger", ok:true, why:"Right. Soft, wet ground can make shaking stronger, and it can even liquefy."},
      {t:"Neither, because intensity is the same everywhere for one earthquake", why:"That is true of magnitude, not intensity. Intensity changes from place to place."}
    ]},
    {id:"e2u6-l5-x5", after:7, type:"spot", q:"A social media post says this after an earthquake. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Last night’s earthquake was a magnitude 6.1.", flag:false, why:"A plausible, normal way to report magnitude."},
      " ",
      {t:"A 6.1 is only a little bigger than the 5.1 we had last year.", flag:true, why:"Inaccurate. One whole step means about 32 times more energy."},
      " ",
      {t:"Shaking was stronger in the old harbor district, which is built on filled land.", flag:false, why:"Accurate. Filled and soft ground often shakes more."},
      " ",
      {t:"Scientists say another big one will hit next Tuesday.", flag:true, why:"Inaccurate. No one can predict the date of an earthquake. Scientists give probabilities over years."},
      " ",
      {t:"Aftershocks may continue for weeks.", flag:false, why:"Accurate. Aftershocks often go on for weeks or longer."}
    ]},
    {id:"e2u6-l5-x6", after:7, type:"explain", q:"A friend asks: “If two earthquakes are both magnitude 7, why did one destroy a town and the other cause little damage?” Explain, using the difference between magnitude and intensity.", size:"3–4 sentences", prompt:"Magnitude is the size at the source, but…", model:"Magnitude is the size of the earthquake at its source, so both released about the same energy. Damage depends on intensity, the shaking at each place. Intensity is higher when the focus is shallow, when the town is close to the epicenter, and when the ground is soft. It also depends on buildings: well-built, earthquake-resistant buildings survive shaking that brings down weak ones.", points:["Says both had the same magnitude, or size at the source", "Defines intensity as shaking at a place", "Names at least two factors, such as distance, depth or ground", "Mentions the quality of buildings"]}
   ],
   apply:{
    intro:"These tasks use free official earthquake data. You don’t need to share any location.",
    tasks:[
     {t:"Read a live earthquake map", how:[
       "Open the USGS “Latest Earthquakes” map, or a similar page from another country.",
       "Choose three earthquakes from the past week in three different regions.",
       "For each, write the magnitude, depth and location, and which plate boundary it is near (use Lesson 4)."
     ], write:"Earthquake 1… magnitude… depth… boundary… Earthquake 2…"},
     {t:"Compare magnitude and intensity", how:[
       "On the USGS site, open one recent earthquake page that has a “Did You Feel It?” or ShakeMap section.",
       "Write the magnitude, and the range of intensities reported in different places.",
       "Write one reason why the intensity differed."
     ], write:"Magnitude… highest intensity… lowest… one reason…"},
     {t:"Check an earthquake story", how:[
       "Find a news story about a recent earthquake.",
       "Check whether it gives magnitude, intensity or both, and whether it says “Richter scale”.",
       "Rewrite one sentence so it uses the terms correctly."
     ], write:"Story… terms used… my corrected sentence…"}
    ],
    proof:"Your notes describe three real earthquakes and their plate settings. They give one earthquake’s range of intensities. They correct one news sentence."
   },
   read:[
    {book:"pgeol", where:"Chapter 11 “Earthquakes”, sections 11.1 “What is an Earthquake?”, 11.2 “Earthquakes and Plate Tectonics” and 11.3 “Measuring Earthquakes”", note:"Read them after this lesson. Section 11.3 explains moment magnitude and the 32-times rule."}
   ],
   sources:[{t:"Allen, R. M., Cochran, E. S., Huggins, T. J., Miles, S. and Otegui, D. (2018), Lessons from Mexico’s earthquake early warning system, Eos 99", url:"https://eos.org/features/lessons-from-mexicos-earthquake-early-warning-system"},{t:"Cruz-Atienza, V. M. et al. (2016), Long duration of ground motion in the paradigmatic valley of Mexico, Scientific Reports 6: 38807", url:"https://doi.org/10.1038/srep38807"},{t:"Ide, S., Yabe, S. and Tanaka, Y. (2016), Earthquake potential revealed by tidal influence on earthquake size–frequency statistics, Nature Geoscience 9", url:"https://doi.org/10.1038/ngeo2796"},{t:"US Geological Survey, Earthquake magnitude, energy release, and shaking intensity", url:"https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity"},{t:"US Geological Survey, 10 largest earthquakes ever recorded", url:"https://www.usgs.gov/media/images/10-largest-earthquakes-ever-recorded"},{t:"US Geological Survey, Can you predict earthquakes?", url:"https://www.usgs.gov/faqs/can-you-predict-earthquakes"},{t:"Japan Meteorological Agency, Tables explaining the JMA Seismic Intensity Scale; Earthquake Early Warnings", url:"https://www.jma.go.jp/jma/en/Activities/inttable.html"},{t:"US Geological Survey (2021), Entire US West Coast now has access to ShakeAlert earthquake early warning", url:"https://www.usgs.gov/news/entire-us-west-coast-now-has-access-shakealert-earthquake-early-warning"}]
  },
  /* ===================== LESSON 6 · Volcanoes ===================== */
  {id:"e2u6-l6", title:"Volcanoes: eruptions, hazards and warnings", minutes:75,
   hook:{q:"In 1985, a volcano in Colombia had a fairly small eruption. Yet a town 45 km away was destroyed and about 23,000 people there died. What killed them?", options:["Lava flowing fast down the valleys from the crater","A mudflow of melted ice, water and volcanic debris","A huge earthquake caused by the eruption","Poisonous gas that spread 45 km along the valleys"], answer:1, reveal:"**A mudflow.** The eruption of Nevado del Ruiz melted part of the ice on its summit. The water mixed with ash and rock and raced down river valleys as a fast mudflow, called a lahar. It reached the town of Armero about two hours after the eruption began. This lesson explains volcanic hazards, and why warnings that existed did not save the town."},
   goals:[
     "Explain what a volcano is and where volcanoes form",
     "Link runny or sticky magma to gentle or explosive eruptions, and name three types of volcano",
     "Describe the main volcanic hazards: lava flows, pyroclastic flows, ash, lahars and gases",
     "Explain how scientists watch volcanoes, and what Pinatubo and Armero show about warnings"
   ],
   learn:[
    {h:"The film that went to Pinatubo", body:[
      {lead:"On June 3, 1991, the French volcanologists Katia and Maurice Krafft were filming Mount Unzen, a volcano in southern Japan."},
      "For about twenty years, the couple had traveled to eruptions around the world to film and photograph them.",
      "That afternoon, a pyroclastic flow rushed down the mountain, faster than anyone could run. The Kraffts were among more than 40 people killed, with the American volcanologist Harry Glicken.",
      "Their work went on saving lives after their deaths. The Kraffts had filmed a deadly mudflow, a lahar, at Nevado del Ruiz in Colombia in 1985. In 1991, Mount Pinatubo in the Philippines was growing restless. Their film was shown to many people there. The volcanologists Chris Newhall and Renato Solidum, who worked on the Pinatubo crisis, later wrote that a video made by Maurice Krafft helped save many lives.",
      "This lesson explains volcanic hazards, and why warnings save lives only when people act on them."
    ]},
    {h:"What a volcano is", body:[
      {lead:"A volcano is an opening in the Earth’s crust where melted rock, gas and broken rock come out."},
      "Melted rock underground is called **magma**. When it reaches the surface, it is called **lava**. A [[volcano]] is both the opening and the hill or mountain that builds up around it from layers of lava and ash.",
      "Lesson 4 showed where volcanoes form. Most are at plate boundaries. At **subduction zones**, the sinking plate carries water down. The water lowers the melting point of the hot rock above it, and magma rises. This makes the volcanoes of the Ring of Fire, such as those in the Andes, Indonesia and Japan. At **divergent boundaries**, rock rises and melts as the plates pull apart, as in Iceland and the East African Rift. **Hotspots** feed volcanoes in the middle of plates, as in Hawaiʻi.",
      "Volcanoes are described as active if they have erupted in recent history or show signs of unrest. The Smithsonian Institution’s Global Volcanism Program keeps a list of the world’s volcanoes and their eruptions."
    ]},
    {h:"Runny or sticky magma", body:[
      "Why do some volcanoes ooze gently while others explode? The answer is mostly in the magma.",
      "Magma contains dissolved gas, like the gas in a bottle of soda. As magma rises, the pressure drops and the gas forms bubbles. What happens next depends on how runny the magma is.",
      {list:[
        "**Runny magma** (low in silica, such as basalt) lets the bubbles escape easily. Lava pours out in rivers and fountains. Eruptions are usually **effusive**, or gentle. Hawaiʻi and Iceland are examples.",
        "**Sticky magma** (high in silica) traps the bubbles. Pressure builds until the magma shatters into ash and rock fragments. Eruptions are **explosive**. Many subduction-zone volcanoes are like this."
      ]},
      "The USGS and other agencies describe the size of explosive eruptions with the **Volcanic Explosivity Index** (VEI), from 0 to 8. Like earthquake magnitude, each step is much bigger than the last: roughly ten times more material thrown out."
    ]},
    {h:"Three types of volcano", body:[
      {fig:'<svg viewBox="0 0 340 330"><text x="10" y="22">Shield volcano</text><path class="d-gold" d="M10 110Q170 40 330 110Z" stroke-width="2"/><text class="s" x="170" y="132" text-anchor="middle">wide, gentle slopes; runny lava</text><text x="10" y="164">Stratovolcano (composite)</text><path class="d-rose" d="M60 260L156 172L184 172L280 260Z" stroke-width="2"/><path class="d-ink" d="M100 224L240 224M124 202L216 202" fill="none" stroke-width="1" stroke-dasharray="4 3"/><text class="s" x="170" y="282" text-anchor="middle">steep cone; layers of lava and ash; often explosive</text><text x="10" y="306">Cinder cone</text><path class="d-sage" d="M150 324L178 296L194 296L222 324Z" stroke-width="2"/><text class="s" x="232" y="320">small, steep</text></svg>', alt:"Three volcano shapes from the side. A shield volcano is very wide with gentle slopes, made by runny lava. A stratovolcano is a tall, steep cone with layers of lava and ash, often explosive. A cinder cone is small and steep.", cap:"The three main types. Shapes are simplified and not to the same scale: a large shield volcano is far wider than a stratovolcano."},
      {table:[["Type","Shape and eruptions","Examples"],["Shield volcano","Very wide, gentle slopes built by many flows of runny lava","Mauna Loa (Hawaiʻi); Erta Ale (Ethiopia)"],["Stratovolcano","Tall, steep cone of lava and ash layers; often explosive","Mount Fuji (Japan); Mayon (Philippines); Popocatépetl (Mexico); Kilimanjaro (Tanzania)"],["Cinder cone","Small, steep hill of loose fragments, often from one eruption","Parícutin (Mexico), which grew in a farmer’s field from 1943 to 1952"]]},
      "After a very large eruption, the ground above the emptied magma chamber can collapse into a wide bowl called a **caldera**. Some calderas are kilometers across and hold lakes, like Lake Toba in Sumatra, Indonesia."
    ]},
    {h:"Volcanic hazards", body:[
      "A volcano produces several different hazards. Each one travels differently and needs a different response.",
      {table:[["Hazard","What it is","Main danger"],["Lava flow","Melted rock flowing downhill","Usually slow enough to walk away from; destroys buildings and roads"],["Pyroclastic flow","A fast avalanche of hot gas, ash and rock down the slopes","Often faster than a car and hundreds of degrees hot; almost no one in its path survives"],["Ash fall","Fine rock powder carried by wind","Roofs collapse under its weight; harms lungs, crops and aircraft engines"],["Lahar","A mudflow of water and volcanic debris along valleys","Can travel tens of kilometers, far beyond the volcano"],["Gases","Carbon dioxide, sulfur dioxide and others","Can poison people and animals in low places"]]},
      "In 79 CE, [[pyroclastic-flow|pyroclastic flows]] from Vesuvius killed people in the Roman towns of Pompeii and Herculaneum, which were buried under ash and rock. A [[lahar]] destroyed Armero, in Colombia, in 1985. Ash from Eyjafjallajökull in Iceland closed much of the airspace over Europe for several days in April 2010, because ash can stop jet engines.",
      "Large eruptions can also affect climate. The 1991 eruption of Mount Pinatubo, in the Philippines, sent sulfur gas high into the atmosphere. There it formed tiny droplets that reflected sunlight. According to the USGS, global temperatures fell by about 0.5 °C during 1991 to 1993."
    ]},
    {h:"Watching volcanoes, and two very different outcomes", body:[
      "Earthquakes can’t be predicted, but volcanoes often give signs before they erupt. Scientists at volcano observatories watch for:",
      {list:[
        "**Small earthquakes** as magma breaks rock on its way up;",
        "**Swelling of the ground**, measured by GPS and by satellite radar;",
        "**Changes in gas**, such as more sulfur dioxide coming out."
      ]},
      {ex:"**Mount Pinatubo, Philippines, 1991.** The volcano had not erupted for about 500 years. In April 1991 it began to show unrest. Scientists from the Philippine Institute of Volcanology and Seismology (PHIVOLCS) and the USGS set up instruments, made hazard maps and issued a system of alert levels. Tens of thousands of people were evacuated before the largest eruption, on June 15, 1991. The USGS estimates that the forecasts saved at least 5,000 lives; Newhall and Solidum (2015) later put the number at about 10,000. Hundreds of people still died, many when wet ash made roofs collapse during a typhoon that struck at the same time.\n\n**Nevado del Ruiz, Colombia, 1985.** The volcano showed unrest for about a year. A United Nations volcanologist advised monitoring and evacuation plans, and scientists warned that lahars could reach Armero, a town built on old lahar deposits about 45 km away. On November 13, 1985, a moderate eruption melted summit ice. The lahars reached Armero about two hours after the eruption began. According to the USGS, about 23,000 people in the town died. The USGS account says the town had no working evacuation plan, and that warnings were not passed on to residents in time. Officials responsible for ordering an evacuation did not do so before the lahars arrived.\n\n**Lesson:** the science was similar. The difference was whether warnings became action in time.", label:"Example: Pinatubo and Armero"},
      {h:"Two volcanoes, June 1991"},
      "At Pinatubo, the Kraffts’ film was one of the tools that turned warnings into action. Seeing a real lahar helped officials and families understand what a hazard map was telling them.",
      {table:[["", "Unzen, Japan", "Pinatubo, Philippines"], ["Date", "June 3, 1991", "June 15, 1991 (the largest eruption)"], ["What happened", "A pyroclastic flow", "One of the largest eruptions of the 20th century"], ["People killed", "More than 40", "Hundreds, many under roofs that collapsed under wet ash"], ["What it teaches", "Stay out of the mapped danger zone, even to watch, film or report", "Warnings that people understand and trust can move tens of thousands in time"]]},
      {ex:"A hazard map of a stratovolcano shows three zones. **Zone 1**, up to about 10 km from the crater, is at risk from pyroclastic flows and heavy ash. **Zone 2** follows two river valleys for 50 km, and it is at risk from lahars. **Zone 3**, downwind to the east, may get ash fall.\n\n**Question:** a school is 35 km from the crater, in one of the river valleys. Is it safe because it is far away?\n\n**Step 1. Find the school on the map.** It is in Zone 2.\n**Step 2. Name the hazard.** Lahars, which follow valleys.\n**Step 3. Decide.** It is not safe just because of distance. The school needs an evacuation route to higher ground, out of the valley.\n\nThis is the lesson of Armero: distance alone does not protect a town in a valley.", label:"Example: reading a volcano hazard map"},
      "Volcanoes also bring benefits, so many people live near them. Their soils are often very rich, as on the slopes of Mount Merapi in Java and around Vesuvius in Italy. Heat from volcanic areas makes **geothermal** power in Iceland, Kenya, Indonesia, New Zealand and other places.",
      {key:"Runny magma gives gentle eruptions; sticky magma gives explosive ones. Pyroclastic flows and lahars are the deadliest hazards. Monitoring can give warnings, but warnings save lives only when people in charge act on them."}
    ]},
    {h:"Where you’ll see this", body:[
      "Volcano monitoring reaches people far from any volcano.",
      {table:[["Where", "What it does"], ["Flight delays and cancellations", "Special centers around the world watch volcanic ash clouds and warn airlines"], ["Volcano observatory websites", "Many observatories post alert levels online. At Pinatubo in 1991, for example, scientists used numbered alert levels, and the plan called for evacuation at Level 4"], ["The Weekly Volcanic Activity Report", "Published online by the Smithsonian’s Global Volcanism Program with the USGS. It gives notices of volcanic activity each week."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Lava is the main killer at volcanoes.","Lava is usually slow. Pyroclastic flows, lahars and collapsing roofs under ash have killed far more people."],["A volcano that hasn’t erupted for centuries is extinct.","Pinatubo had been quiet for about 500 years before 1991. Long quiet periods are common."],["Volcanoes are only dangerous close to the crater.","Lahars travel tens of kilometers along valleys, and ash can fall hundreds of kilometers away."],["Every volcano is a tall cone.","Shield volcanoes are wide and gentle, and some volcanoes are fissures or calderas."],["People who live near volcanoes are unwise.","Many live there for fertile soil, jobs and family land, often with no safe alternative. Risk depends on planning and warnings too."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["volcano","pyroclastic-flow","lahar"]}
    ]}
   ],
   try:[
    {id:"e2u6-l6-x1", after:3, type:"mcq", q:"A volcano’s magma is very sticky and high in silica. What kind of eruption is most likely?", options:[
      {t:"Gentle rivers of lava, because sticky magma flows smoothly", why:"Sticky magma flows poorly. Runny, low-silica magma makes gentle lava rivers."},
      {t:"An explosive eruption, as trapped gas shatters the magma", ok:true, why:"Right. Trapped gas builds pressure, and the magma breaks into ash and fragments."},
      {t:"No eruption, because sticky magma never reaches the surface", why:"Sticky magma does reach the surface, often with violent results."},
      {t:"An eruption of water and steam only", why:"Steam blasts do happen. But sticky magma full of gas usually explodes into ash and rock."}
    ]},
    {id:"e2u6-l6-x2", after:4, type:"match", q:"Match each volcano type to its description.", pairs:[
      ["Shield volcano","Wide, gentle slopes built from many runny lava flows","Like Mauna Loa: runny basalt spreads far."],
      ["Stratovolcano","Steep cone of alternating lava and ash layers","Like Mount Fuji or Mayon: built by mixed, often explosive eruptions."],
      ["Cinder cone","Small, steep hill of loose fragments","Like Parícutin, which grew in a field in Mexico."],
      ["Caldera","Wide bowl formed when the ground collapses after a huge eruption","Like Lake Toba, a lake in a collapsed caldera."]
    ]},
    {id:"e2u6-l6-x3", after:5, type:"sort", q:"Sort each volcanic hazard: does it usually **stay close to the volcano**, or can it **travel far**, tens of kilometers or more?", buckets:["Usually close to the volcano","Can travel far"], items:[
      {t:"A slow lava flow", b:0, why:"Most lava flows move slowly and stop near the volcano. They rarely surprise people far away."},
      {t:"Ash carried by wind", b:1, why:"Ash can fall hundreds of kilometers away and can close airspace."},
      {t:"A lahar along a river valley", b:1, why:"Lahars follow valleys for tens of kilometers, as at Armero, 45 km away."},
      {t:"A pyroclastic flow down the slopes", b:0, why:"Pyroclastic flows are very fast and deadly, but mostly stay on and near the volcano’s slopes, usually within about 10–20 km."},
      {t:"Sulfur gas high in the atmosphere after a huge eruption", b:1, why:"High gas spreads around the world; after Pinatubo it cooled global temperatures."}
    ]},
    {id:"e2u6-l6-x4", after:7, type:"order", q:"Put these signs and actions in the order they happened at Pinatubo in 1991.", items:[
      {t:"The volcano, quiet for about 500 years, starts to show unrest.", why:"Unrest began in spring 1991."},
      {t:"Scientists set up instruments and watch earthquakes, ground and gas.", why:"Monitoring came next, to understand what the volcano was doing."},
      {t:"Hazard maps and alert levels are issued.", why:"Scientists turned their data into warnings people could use."},
      {t:"Tens of thousands of people are evacuated.", why:"Authorities acted on the warnings before the big eruption."},
      {t:"The largest eruption happens on June 15.", why:"By then, many people had already left the danger zones."}
    ]},
    {id:"e2u6-l6-x5", after:7, type:"spot", q:"Priya wrote this summary of the Armero disaster. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Nevado del Ruiz erupted on November 13, 1985.", flag:false, why:"Accurate."},
      " ",
      {t:"Lava flows covered the town.", flag:true, why:"Inaccurate. Lahars, mudflows of water and debris, destroyed Armero."},
      " ",
      {t:"The town was about 45 km from the volcano.", flag:false, why:"Accurate: about 45 km in a straight line, and farther along the winding river valleys."},
      " ",
      {t:"Nobody had warned that lahars could reach the town.", flag:true, why:"Inaccurate. Scientists had warned of the danger; the warnings were not turned into an evacuation in time."},
      " ",
      {t:"About 23,000 people in Armero died.", flag:false, why:"Accurate, according to the USGS."}
    ]},
    {id:"e2u6-l6-x6", after:7, type:"explain", q:"Pinatubo (1991) was a much larger eruption than Nevado del Ruiz (1985), but far fewer people died. Explain why, and say who was responsible for the difference.", size:"3–4 sentences", prompt:"At Pinatubo, warnings…", model:"At Pinatubo, scientists watched the volcano and issued hazard maps and alert levels. Officials then moved tens of thousands of people out before the largest eruption. At Nevado del Ruiz, scientists had also warned of lahars, but there was no working evacuation plan and warnings did not reach Armero in time. So the difference was not the size of the eruption but whether the people in charge acted on the warnings. Responsibility lay with the officials who did or did not order evacuations.", points:["Says Pinatubo had monitoring, warnings and evacuation", "Says warnings existed for Armero but were not acted on in time", "Concludes that action on warnings, not eruption size, made the difference", "Names officials or authorities as responsible for acting"]}
   ],
   apply:{
    intro:"These tasks use free information from volcano observatories and science agencies.",
    tasks:[
     {t:"Follow an active volcano", how:[
       "Open the website of the Smithsonian Global Volcanism Program. Find its weekly report on volcano activity.",
       "Choose one volcano that is active this week, on any continent.",
       "Write its type, its plate setting (subduction, divergent or hotspot) and what activity is reported."
     ], write:"Volcano… country… type… setting… activity this week…"},
     {t:"Read a volcano hazard map", how:[
       "Search for an official hazard map of one volcano. Volcano agencies in the Philippines, Indonesia, Colombia and the United States publish them.",
       "Find which zones are at risk from lava, pyroclastic flows, lahars and ash.",
       "Write which hazard reaches farthest, and why."
     ], write:"Volcano and agency… zones… farthest-reaching hazard… why…"},
     {t:"Weigh benefits and risks", how:[
       "Choose a region where many people live near a volcano.",
       "List two benefits of living there and two hazards.",
       "Write one thing the authorities could do to reduce the risk without making people leave."
     ], write:"Region… benefits… hazards… one action by authorities…"}
    ],
    proof:"Your notes describe one active volcano and one official hazard map. They list the good and bad sides of living near a volcano."
   },
   read:[
    {book:"pgeol", where:"Chapter 4 “Volcanism”, sections 4.2 “Magma Composition and Eruption Style”, 4.3 “Types of Volcanoes”, 4.4 “Volcanic Hazards” and 4.5 “Monitoring Volcanoes and Predicting Eruptions”", note:"Read them after this lesson. Section 4.1 links volcanoes to plate tectonics."}
   ],
   sources:[{t:"Newhall, C. G. and Solidum, R. U. (2015), Eruptions and lahars of Mount Pinatubo, 1991–2000, in Loughlin, S. C. et al. (eds), Global Volcanic Hazards and Risk, Cambridge University Press", url:"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/F0230AECBE8B852E5D950BFED3DC607B/9781316276273c7_p249-254_CBO.pdf/eruptions-and-lahars-of-mount-pinatubo-1991-2000.pdf"},{t:"Newhall, C., Hendley, J. W. II and Stauffer, P. H. (1997), The cataclysmic 1991 eruption of Mount Pinatubo, Philippines, USGS Fact Sheet 113-97", url:"https://pubs.usgs.gov/fs/old.1997/fs113-97/fs113-97.pdf"},{t:"National Research Council (1991), The Eruption of Nevado del Ruiz Volcano, Colombia, South America, November 13, 1985, Natural Disaster Studies vol. 4, National Academies Press", url:"https://www.nap.edu/read/1784/chapter/2"},{t:"USGS Hawaiian Volcano Observatory (2009), Volcano Watch: Lessons learned from the Armero, Colombia tragedy", url:"https://www.usgs.gov/center-news/volcano-watch-lessons-learned-armero-colombia-tragedy"},{t:"Mastrolorenzo, G., Petrone, P., Pappalardo, L. and Guarino, F. M. (2010), Lethal thermal impact at periphery of pyroclastic surges: evidences at Pompeii, PLoS ONE 5(6): e11127", url:"https://doi.org/10.1371/journal.pone.0011127"},{t:"Smithsonian Institution Global Volcanism Program, Unzendake (Unzen)", url:"https://volcano.si.edu/volcano.cfm?vn=282100"},{t:"US Geological Survey (2016), Remembering Mount Pinatubo 25 years ago: mitigating a crisis", url:"https://www.usgs.gov/news/remembering-mount-pinatubo-25-years-ago-mitigating-crisis"},{t:"US Geological Survey Volcano Hazards Program, Ash clouds and air routes: Eyjafjallajökull 2010", url:"https://volcanoes.usgs.gov/volcanic_ash/ash_clouds_air_routes_eyjafjallajokull.html"}]
  },
  /* ===================== LESSON 7 · Tsunamis ===================== */
  {id:"e2u6-l7", title:"Tsunamis: waves that cross oceans", minutes:70,
   hook:{q:"A ship is far out in the deep ocean when a big tsunami passes under it. What do the people on board most likely notice?", options:["A wall of water many meters high, rising over the ship","Almost nothing: the wave is low and very long out there","A huge whirlpool that spins the ship around","The sea boiling and steaming around the ship"], answer:1, reveal:"**Almost nothing.** In deep water, a tsunami is often less than a meter high. But its wave can be hundreds of kilometers long, and it moves as fast as a jet plane. It becomes dangerous only near the coast, where it slows down and grows tall. This lesson explains how that happens and what saves lives."},
   goals:[
     "Explain what causes tsunamis and why most come from subduction-zone earthquakes",
     "Explain why a tsunami is fast and low in deep water but slow and tall near the coast, and work out a travel time",
     "Name the natural warning signs of a tsunami and the right response",
     "Compare the 2004 Indian Ocean and 2011 Japan tsunamis, including what warnings and planning did and did not do"
   ],
   learn:[
    {h:"A lesson on the beach", body:[
      {lead:"On the morning of December 26, 2004, ten-year-old Tilly Smith was on Maikhao Beach in Phuket, Thailand, on vacation with her family from Britain."},
      "She noticed the sea pulling back from the beach. About two weeks earlier, her geography teacher had taught her class about tsunamis.",
      "Tilly told her parents that a tsunami was coming. They warned other people, and the beach was cleared before the waves arrived. According to the UN’s disaster reduction office, everyone on that beach was saved.",
      "Across the Indian Ocean that day, about 228,000 people were killed or went missing. Tilly’s story shows the point of this lesson. Knowing the natural warning signs can save lives, even when no official warning comes."
    ]},
    {h:"What a tsunami is", body:[
      {lead:"A tsunami is a series of waves caused when a large volume of water is suddenly pushed up or down."},
      "Ordinary waves are made by wind. They move only the top layer of the sea. A [[tsunami]] is different. It moves the whole depth of the water, from the sea floor to the surface. That is why it carries so much energy.",
      "The word comes from Japanese and means “harbor wave”. People sometimes call tsunamis “tidal waves”, but they have nothing to do with tides.",
      "What can push so much water at once?",
      {list:[
        "**Undersea earthquakes.** Most large tsunamis start at subduction zones (Lesson 4). When a fault slips, a long strip of sea floor can jump up or drop down by several meters, lifting or dropping all the water above it.",
        "**Landslides**, under the sea or falling into it from a coast or mountain.",
        "**Volcanic eruptions.** Krakatau in Indonesia caused a tsunami in 1883. In January 2022, an eruption in Tonga sent tsunami waves across the Pacific.",
        "Very rarely, a large meteorite falling into the sea."
      ]},
      "Not every undersea earthquake makes a tsunami. The earthquake must be large, shallow and move the sea floor up or down. A sideways slip, as at a transform fault, moves much less water."
    ]},
    {h:"Fast and low, then slow and tall", body:[
      "The speed of a tsunami depends on the depth of the water. The deeper the ocean, the faster the wave. In the deep ocean, about 4,000 m deep, a tsunami travels at about **700 to 800 km/h**, as fast as a passenger jet. Its height there may be less than a meter, and the distance from one wave crest to the next can be hundreds of kilometers. Ships barely notice it.",
      "As the wave reaches shallow water near the coast, it slows down sharply. The back of the wave is still in deeper water and moving faster, so it catches up with the front. The water piles up, and the wave grows much taller. The height the water reaches on land above normal sea level is called the **runup**.",
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="e2u6-l7-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">A tsunami approaching the coast</text><path class="d-lup" d="M6 90Q40 84 80 90T150 90T220 84Q250 60 268 90L315 90L268 140L230 160L160 200L6 210Z" stroke-width="1.5"/><path class="d-sage" d="M6 212L160 202L268 140L334 70L334 236L6 236Z" stroke-width="2"/><text class="s" x="60" y="128">deep ocean:</text><text class="s" x="60" y="144">fast, low, long</text><text class="s" x="214" y="44" text-anchor="middle">near the coast:</text><text class="s" x="214" y="60" text-anchor="middle">slows, grows tall</text><path class="d-ink" d="M120 70L200 70" fill="none" stroke-width="2" marker-end="url(#e2u6-l7-a)"/><text class="s" x="290" y="190" text-anchor="middle">land</text><text class="s" x="80" y="228" text-anchor="middle">sea floor</text></svg>', alt:"A side view of the sea. On the left, over deep water, the wave is a low, long bump, labeled deep ocean: fast, low, long. Toward the right, the sea floor rises toward the land and the wave becomes a tall crest, labeled near the coast: slows, grows tall. An arrow shows the wave moving toward the land.", cap:"In deep water a tsunami is fast and low. As the sea floor rises near the coast, it slows down and the water piles up."},
      {ex:"An earthquake under the sea makes a tsunami. A coast is **2,400 km** away across deep ocean. The wave travels at about **750 km/h**. How long until it arrives?\n\n**Step 1. Use time = distance ÷ speed.** 2,400 ÷ 750 = **3.2 hours**.\n**Step 2. Change the decimal to minutes.** 0.2 hours × 60 = 12 minutes.\n**Answer:** about **3 hours and 12 minutes**.\n\nThis is the time warning centers use to alert distant coasts. For a coast near the earthquake, the waves can arrive in **minutes**, which is too fast for any official warning to reach everyone. There, people must act on natural signs.", label:"Example: tsunami travel time"},
      "A tsunami is a **series** of waves, often arriving 10 minutes to an hour apart. The first wave is often not the largest. Water can keep rising and falling for many hours."
    ]},
    {h:"Natural warning signs", body:[
      "UNESCO’s Intergovernmental Oceanographic Commission (IOC) and national agencies teach the same natural warning signs. If you are near the coast and notice any of them, move to high ground or far inland at once. Don’t wait for an official warning.",
      "The sea pulling back was the sign that Tilly Smith recognized in Phuket in 2004.",
      {list:[
        "**Strong shaking**, or shaking that lasts a long time, near the coast.",
        "**The sea suddenly drawing back** far from the shore, showing the sea floor. This happens when the trough of the wave arrives first.",
        "**A loud roar** from the ocean, like a train or a jet."
      ]},
      {warn:"Don’t go to the shore to look at a tsunami, and don’t return until officials say it is safe. Later waves can be bigger than the first."},
      "Where there is no high ground, some coastal cities now have **vertical evacuation** buildings. These are strong, tall buildings. Signs show that people can climb to the upper floors or the roof."
    ]},
    {h:"Two great tsunamis: 2004 and 2011", body:[
      {ex:"**Indian Ocean, December 26, 2004.** A magnitude 9.1 earthquake struck off Sumatra, Indonesia. The tsunami hit coasts across the Indian Ocean, from Indonesia, Thailand, Sri Lanka and India to Somalia in East Africa. According to the USGS, **227,898 people** were killed or missing and presumed dead in **14 countries**, and about 1.7 million were displaced. It was the deadliest tsunami in recorded history.\n\n**What went wrong?** The Pacific had a warning system, but the Indian Ocean did not. Some coasts had two hours or more before the waves arrived, but there was no system to detect the tsunami and warn them. After the disaster, governments in the region, working with UNESCO’s IOC, built the Indian Ocean Tsunami Warning and Mitigation System.", label:"Case 1: no warning system"},
      {h:"An island that remembered"},
      "Simeulue is an Indonesian island off the west coast of Sumatra, close to where the 2004 earthquake began. In 1907 a tsunami killed many people there. Islanders kept the memory alive in stories, using their own word for tsunami, **smong**. The message was simple: when the ground shakes hard for a long time, run to the hills, without waiting for a warning. In 2004, they ran.",
      {table:[["", "Simeulue, 2004"], ["Distance from the earthquake", "Very close: about 40 km from the island’s northern tip"], ["What people did", "Moved to high ground within minutes of the shaking, without waiting for an official warning"], ["Deaths", "7 from the tsunami, according to local officials (the UN counted 35 deaths from the earthquake and tsunami together), out of about 78,000 people on the island"]]},
      {ex:"**Northeast Japan, March 11, 2011.** A magnitude 9.1 earthquake struck off the coast of Tōhoku. This is the USGS figure. Japan’s Meteorological Agency gives 9.0. Japan had one of the world’s best warning systems. It had seawalls along much of the coast and regular evacuation drills. The tsunami still ran up to nearly 40 m above sea level in some places. Japan’s National Police Agency counted **15,901 dead** and **2,519 still missing** fifteen years later, in March 2026.\n\n**Why so many deaths, despite the preparation?** The tsunami was much larger than many seawalls and hazard maps had planned for, so some people felt safe when they were not. The first official estimate of the wave height was also lower than the waves that came. Many people did evacuate, and studies found that this saved many lives.\n\nThe tsunami also flooded the Fukushima Daiichi nuclear power plant, run by the Tokyo Electric Power Company (TEPCO). In 2012, an independent commission set up by Japan’s parliament called the nuclear accident “manmade”. It found that TEPCO and the government regulators had failed to prepare for a tsunami of this size. The risk had been raised before.", label:"Case 2: warnings and planning, with limits"},
      "Together, the two cases show two different lessons. Without warning systems, even a few hours of travel time is wasted. With them, plans must be built for the largest likely event, not a smaller one. The people and organizations in charge of planning must be held to that standard."
    ]},
    {h:"How tsunami warnings work today", body:[
      "Warning centers use three kinds of information. Seismometers detect a large undersea earthquake within minutes. **Deep-ocean pressure sensors** on the sea floor, such as the DART buoy network run by the US National Oceanic and Atmospheric Administration (NOAA), detect the passing wave. **Tide gauges** at coasts confirm its height.",
      "Regional centers then send warnings to national agencies. These pass them on by sirens, radio, television, phone alerts and loudspeakers. The Pacific Tsunami Warning Center, in Hawaiʻi, began in 1949 as the US Seismic Sea Wave Warning System. Today the IOC coordinates systems for the Pacific, the Indian Ocean, the Caribbean, and the northeast Atlantic and Mediterranean.",
      {key:"Tsunamis are caused mainly by subduction earthquakes that lift or drop the sea floor. They cross oceans at jet speed and grow tall at the coast. Natural signs, warning systems and evacuation plans built for the largest likely wave save lives."}
    ]},
    {h:"Where you’ll see this", body:[
      "Tsunami science reaches people in several ways.",
      {table:[["Where", "What it does"], ["Signs on the coast", "Many coastal places post tsunami evacuation route signs, often with a picture of a wave and an arrow to high ground"], ["Emergency alerts on phones", "National alert systems can send tsunami warnings to every phone in an area"], ["Official tsunami warning websites", "Show current tsunami messages for the oceans they watch"]]},
      "But as Tilly Smith and the people of Simeulue showed, the most important tool can be what you already know."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A tsunami is one giant wave.","It is a series of waves, and later ones can be larger than the first."],["Tsunamis are caused by tides.","Tides have nothing to do with them. Most come from undersea earthquakes."],["When the sea draws back, it is safe to explore the exposed sea floor.","That is a natural warning sign. The wave is coming: move to high ground at once."],["You can outrun a tsunami if you wait to see it.","Near the coast the water moves faster than people can run. Leave as soon as you notice a warning sign."],["Seawalls make a coast safe from tsunamis.","Seawalls help, but a larger wave than planned can pass over them, as in 2011."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["tsunami","earthquake","subduction"]}
    ]}
   ],
   try:[
    {id:"e2u6-l7-x1", after:2, type:"mcq", q:"Which earthquake is **most** likely to cause a large tsunami?", options:[
      {t:"A magnitude 5 earthquake deep under a desert", why:"It is on land and small. Tsunamis need a large movement of the sea floor."},
      {t:"A magnitude 8.5 shallow earthquake at a subduction zone under the sea", ok:true, why:"Right. A large, shallow subduction earthquake can lift or drop a long strip of sea floor, moving all the water above it."},
      {t:"A magnitude 7 earthquake where two plates slide sideways past each other on land", why:"A sideways slip on land moves almost no water. Tsunamis need vertical movement under the sea."},
      {t:"A magnitude 6 earthquake 600 km deep under the ocean", why:"Very deep earthquakes rarely move the sea floor much. Tsunamis come mostly from large, shallow ones."}
    ]},
    {id:"e2u6-l7-x2", after:3, type:"number", q:"A tsunami travels **1,800 km** across deep ocean at **720 km/h**. How many **hours** does it take to reach the coast?", answer:2.5, tol:0.02, unit:"hours", why:"Time = distance ÷ speed = 1,800 ÷ 720 = **2.5 hours** (2 hours and 30 minutes).", wrongs:[{v:0.4, tol:0.01, why:"You divided speed by distance. Time = distance ÷ speed: 1,800 ÷ 720."},{v:2.3, tol:0.02, why:"2.5 hours is 2 hours and 30 minutes, not 2 hours and 3 minutes. Enter the answer in hours: 2.5."}]},
    {id:"e2u6-l7-x3", after:4, type:"sort", q:"You are on a beach. Which of these is a **natural tsunami warning sign**, and which is **not a warning sign**?", buckets:["Natural warning sign","Not a warning sign"], items:[
      {t:"Strong shaking that lasts for a long time", b:0, why:"Long, strong shaking near the coast can mean a large undersea earthquake."},
      {t:"The sea suddenly pulls back far from the shore", b:0, why:"The trough of a tsunami can arrive first, drawing the water back."},
      {t:"A loud roar from the ocean", b:0, why:"People have reported a roar like a train or jet before tsunamis arrived."},
      {t:"High tide coming in slowly over an hour", b:1, why:"Normal tides rise slowly every day. Tsunamis are not tides."},
      {t:"Strong wind making big waves", b:1, why:"Wind waves move only the surface. They are not a sign of a tsunami."}
    ]},
    {id:"e2u6-l7-x4", after:5, type:"mcq", q:"In 2004, many coasts around the Indian Ocean were hit more than an hour after the earthquake. Why were so many people still caught by surprise?", options:[
      {t:"The waves were invisible until they arrived", why:"Instruments can detect tsunamis at sea. The problem was that no system was in place to do so and warn people."},
      {t:"The Indian Ocean had no warning system then", ok:true, why:"Right. Unlike the Pacific, the Indian Ocean had no system to detect the tsunami and send warnings, so the travel time was not used."},
      {t:"People ignored clear warnings from their governments", why:"Most coasts received no official warning at all, because there was no system."},
      {t:"Tsunamis can’t be detected until they reach land", why:"Seismometers and sea-level sensors can detect them at sea."}
    ]},
    {id:"e2u6-l7-x5", after:5, type:"spot", q:"Mei wrote this about the 2011 tsunami in Japan. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Japan had warning systems, seawalls and evacuation drills before 2011.", flag:false, why:"Accurate."},
      " ",
      {t:"The tsunami was smaller than the seawalls were built for.", flag:true, why:"Inaccurate. The tsunami was much larger than many seawalls and hazard maps had planned for."},
      " ",
      {t:"Many people evacuated, and this saved many lives.", flag:false, why:"Accurate. Studies found that evacuation saved many lives."},
      " ",
      {t:"A commission of Japan’s parliament said no one could have prepared for the nuclear accident.", flag:true, why:"Inaccurate. The commission called it “manmade” and said TEPCO and regulators had failed to prepare."}
    ]},
    {id:"e2u6-l7-x6", after:7, type:"explain", q:"A friend lives near a coast. Explain why they should move to high ground if they feel strong shaking, instead of waiting for an official warning.", size:"3–4 sentences", prompt:"If the earthquake is close…", model:"If the earthquake is close to the coast, the tsunami can arrive within minutes, which may be faster than any official warning can reach you. Strong or long shaking near the coast is itself a natural warning sign. Moving to high ground or far inland at once gives you the most time. Then stay away for hours, because a tsunami is a series of waves and later ones can be bigger.", points:["Says a nearby tsunami can arrive within minutes", "Says shaking is a natural warning sign", "Says to go to high ground or inland at once", "Mentions that there are several waves, so stay away"]}
   ],
   apply:{
    intro:"These tasks use free information from official agencies. You don’t need to share where you live.",
    tasks:[
     {t:"Find a tsunami evacuation map", how:[
       "Choose any city on a coast where tsunamis can happen. Examples are cities in Chile, Indonesia, New Zealand, Japan or around the Mediterranean.",
       "Search for its official tsunami map from a national or local agency.",
       "Write where the safe zones are, and how the map shows routes to them."
     ], write:"City and agency… hazard zone… safe zones… routes…"},
     {t:"Work out warning times", how:[
       "Choose a subduction zone and two coasts: one near it and one across an ocean.",
       "Measure the distances on an online map. Use 750 km/h to estimate each travel time.",
       "Write which coast can rely on an official warning, and which must rely on natural signs."
     ], write:"Subduction zone… coast 1 distance and time… coast 2… which needs natural signs…"},
     {t:"Learn the signs in another language", how:[
       "Find a tsunami safety leaflet from an official agency. Read it in two languages if you can.",
       "List the natural warning signs it gives and what it tells people to do."
     ], write:"Agency… signs listed… actions…"}
    ],
    proof:"Your notes show one official tsunami evacuation map. They work out two warning times. They list the natural warning signs from an official leaflet."
   },
   read:[
    {book:"pgeol", where:"Chapter 11 “Earthquakes”, section 11.4 “The Impacts of Earthquakes”", note:"Read it after this lesson. It includes a section on tsunamis and the 2004 and 2011 events."}
   ],
   sources:[{t:"McAdoo, B. G., Dengler, L., Prasetya, G. and Titov, V. (2006), Smong: how an oral history saved thousands on Indonesia’s Simeulue Island during the December 2004 and March 2005 tsunamis, Earthquake Spectra 22(S3): S661–S669", url:"https://rctwg.humboldt.edu/sites/default/files/smong_eqspectra_0.pdf"},{t:"Mori, N., Takahashi, T., Yasuda, T. and Yanagisawa, H. (2011), Survey of 2011 Tohoku earthquake tsunami inundation and run-up, Geophysical Research Letters 38: L00G14", url:"https://doi.org/10.1029/2011GL049210"},{t:"Carvajal, M. et al. (2022), Worldwide signature of the 2022 Tonga volcanic tsunami, Geophysical Research Letters", url:"https://marineinfo.org/doc/publication/356037"},{t:"US Geological Survey, Today in Earthquake History: December 26 (2004 Sumatra–Andaman)", url:"https://earthquake.usgs.gov/learn/today/index.php?day=26&month=12"},{t:"Japan Meteorological Agency (2013), Lessons learned from the tsunami disaster caused by the 2011 Great East Japan Earthquake and improvements in JMA’s tsunami warning system", url:"https://www.data.jma.go.jp/eqev/data/en/tsunami/LessonsLearned_Improvements_brochure.pdf"},{t:"The National Diet of Japan, Fukushima Nuclear Accident Independent Investigation Commission (2012), Official report, executive summary", url:"https://www.slideshare.net/slideshow/naiic-report-hires4-13688797/13688797"},{t:"NOAA National Centers for Environmental Information, On this day: 2011 Japan earthquake and tsunami (National Police Agency figures, March 2026)", url:"https://www.ncei.noaa.gov/news/day-2011-japan-earthquake-and-tsunami"},{t:"NOAA, The science behind tsunamis; JetStream: Tsunami propagation", url:"https://noaa.gov/explainers/science-behind-tsunamis"},{t:"UNDRR (2005), British schoolgirl hero meets President Clinton", url:"https://www.undrr.org/news/british-schoolgirl-hero-meets-president-clinton-all-children-should-know-what-tsunami-and-how"},{t:"Intergovernmental Oceanographic Commission of UNESCO and NOAA International Tsunami Information Center (2014), Tsunami: The Great Waves, rev. ed., IOC Brochure 2012-4 Rev.", url:"https://www.vliz.be/imisdocs/publications/335466.pdf"},{t:"Nature (2005), editorial on the Indian Ocean tsunami, Nature 433: 3", url:"https://doi.org/10.1038/433003a"}]
  },
  /* ===================== LESSON 8 · Weathering, erosion and landforms ===================== */
  {id:"e2u6-l8", title:"Weathering, erosion and landforms", minutes:75,
   hook:{q:"There are many caves in limestone, for example around Guilin in China and in Mexico’s Yucatán. What made most of them?", options:["Earthquakes cracking the rock open","Rainwater slowly dissolving the rock","Lava tunnels from old volcanoes","Wind blowing sand into the rock"], answer:1, reveal:"**Rainwater dissolving the rock.** Rain picks up a little carbon dioxide and becomes a very weak acid. Over thousands of years, it dissolves limestone along cracks and makes caves, sinkholes and tall rock towers. This is one kind of weathering. This lesson shows how weathering and erosion shape the land."},
   goals:[
     "Tell weathering, erosion and deposition apart, and give examples of the two kinds of weathering",
     "Describe how rivers change from source to sea, and name the landforms of each part",
     "Explain how waves, glaciers and wind make landforms on coasts, in mountains and in deserts",
     "Work out how long a retreating coastline takes to reach a given point"
   ],
   learn:[
    {h:"The day London Bridge fell", body:[
      {lead:"On January 15, 1990, visitors were walking on a famous rock formation on the coast of Victoria, in southeastern Australia."},
      "It was called London Bridge: a long finger of rock joined to the cliffs by two arches, like a bridge over the sea. Waves had carved it over thousands of years.",
      "While some of them were on the far end, the arch nearest the shore suddenly fell into the sea. They were left stranded on a new island, cut off from the cliffs, until they were rescued.",
      "The rock is now called London Arch. Waves made this landform, and waves are still changing it. This lesson explains how weathering and erosion shape the land, sometimes over millions of years and sometimes in a single afternoon."
    ]},
    {h:"Building up and wearing down", body:[
      {lead:"Plates build the land up. Water, ice, wind and gravity wear it down."},
      "Lessons 4 to 6 showed the forces inside the Earth that raise mountains and build volcanoes. At the same time, forces at the surface are always wearing the land away. The shape of the land we see is the result of this long contest. A **landform** is any natural shape of the land surface: a valley, a cliff, a dune, a delta.",
      "Three processes work together.",
      {table:[["Process","What happens","Everyday picture"],["Weathering","Rock breaks down where it is, into smaller pieces or dissolved minerals","A stone wall slowly crumbling"],["Erosion","Water, ice, wind or gravity carries the broken material away","Rain washing soil off a path"],["Deposition","The material is dropped somewhere else","Mud left behind after a flood"]]},
      "Remember the order: [[weathering]] breaks, [[erosion]] moves, and deposition drops. Geographers often use “erosion” for the whole process. But the difference matters when you explain a landform."
    ]},
    {h:"Weathering: breaking rock", body:[
      "**Mechanical weathering** breaks rock into pieces without changing what it is made of.",
      {list:[
        "**Freeze-thaw.** Water seeps into cracks, freezes and expands by about 9%. The ice pushes the crack wider. When it melts, water goes deeper, and it happens again. This is common in mountains and cold places where temperatures go above and below 0 °C often.",
        "**Heating and cooling.** In hot deserts, rock surfaces heat up by day and cool at night. Over many years, this can help outer layers crack and peel off. Geologists long disputed how much this heating and cooling really breaks rock, because early laboratory tests in the 1930s found little effect. Newer field studies, such as one by Martha Cary Eppes and colleagues (2016), recorded cracks growing when the Sun heated a rock. So many geologists now see it as a real but slow process.",
        "**Plants and animals.** Roots grow into cracks and push them open. Burrowing animals break up soil and rock."
      ]},
      "**Chemical weathering** changes the minerals in the rock. Rainwater is a very weak acid, because it takes in carbon dioxide from the air. It slowly dissolves limestone. Over long periods, this creates **karst**: land with caves, sinkholes, underground rivers and steep rock towers. Famous karst areas include Guilin in China, Ha Long Bay in Vietnam, the cenotes (water-filled sinkholes) of Mexico’s Yucatán Peninsula, and the Dinaric Alps of the Balkans.",
      "Climate controls which kind is strongest. Chemical weathering is fastest where it is hot and wet, as in the tropics, where rock can be rotted tens of meters deep. Freeze-thaw needs frequent freezing and melting. Very dry deserts weather slowly. This link between Lessons 1 to 3 and this lesson is why geographers study climate and landforms together.",
      "On steep slopes, gravity can move weathered material suddenly. Landslides, rockfalls and mudflows are called **mass wasting**. Heavy rain, earthquakes, and the cutting of slopes for roads or the clearing of forests can all trigger them."
    ]},
    {h:"Rivers: from source to sea", body:[
      "Rivers are the main shapers of land in most of the world. A river changes as it flows from its **source** in the hills to its **mouth** at the sea or a lake.",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">A river from source to sea</text><path class="d-sage" d="M10 60L110 150L230 205L330 220L330 240L10 240Z" stroke-width="2"/><path class="d-ink" d="M10 60L110 150L230 205L330 220" fill="none" stroke-width="4"/><text x="40" y="44">Upper</text><text class="s" x="22" y="262">steep, narrow</text><text class="s" x="22" y="278">V-shaped valleys,</text><text class="s" x="22" y="294">waterfalls</text><text x="150" y="136">Middle</text><text class="s" x="128" y="262">meanders,</text><text class="s" x="128" y="278">floodplain</text><text x="264" y="196">Lower</text><text class="s" x="234" y="262">wide, flat;</text><text class="s" x="234" y="278">oxbow lakes,</text><text class="s" x="234" y="294">delta</text></svg>', alt:"A side view of a river’s path from upper left to lower right. The upper course is steep, with narrow V-shaped valleys and waterfalls. The middle course is gentler, with meanders and a floodplain. The lower course is wide and flat, with oxbow lakes and a delta at the sea.", cap:"A river’s long profile: steep near the source, almost flat near the sea. Each part makes different landforms."},
      {list:[
        "**Upper course.** The river is small but steep. It cuts down into its bed and makes narrow, **V-shaped valleys**. Where it crosses a band of harder rock or a sudden step in the land, it can form **waterfalls**. Waterfalls are common in upper courses. But some of the largest are farther down big rivers. Examples are Victoria Falls, between Zambia and Zimbabwe, and Iguazú Falls, between Argentina and Brazil.",
        "**Middle course.** The land is gentler. The river swings from side to side in loops called **meanders**. It erodes the outside of each bend, where the water is fastest, and deposits sand on the inside, where it is slow. When it floods, it spreads mud over a flat **floodplain**.",
        "**Lower course.** The river is wide and slow. A meander can be cut off to leave a curved **oxbow lake**. At the mouth, the river drops its load and may build a **delta**, a fan of new land. The Nile, the Mekong and the Ganges–Brahmaputra deltas are home to many millions of people and some of the world’s richest farmland."
      ]},
      "The whole area of land that drains into one river is its **drainage basin**. Lesson 9 shows why what happens upstream, such as heavy rain or cleared forests, matters for floods downstream."
    ]},
    {h:"Coasts: waves at work", body:[
      "Waves erode coasts by throwing water, sand and stones against the rock, and by squeezing air into cracks. Where the rock is hard, they make **cliffs**. Waves attack weak points in a cliff to make a **cave**. If waves cut through a headland from both sides, they make an **arch**. When the top of the arch falls, a pillar of rock called a **stack** is left. The Twelve Apostles in Victoria, Australia, are stacks.",
      "London Bridge, on the same coast, showed the arch stage. When its inner arch fell in 1990, the outer part was left standing alone in the sea, on its way to becoming a stack.",
      "Where waves drop sand and pebbles, they build **beaches**. Currents along the shore can carry sand and build a long, narrow **spit** out across a bay.",
      {ex:"A soft clay cliff is retreating by **1.5 m a year** on average. A road is **45 m** from the cliff edge. If the rate stays the same, how long until the edge reaches the road?\n\n**Step 1. Time = distance ÷ rate.** 45 ÷ 1.5 = **30 years**.\n**Step 2. Check the meaning.** Erosion is uneven: a storm can remove several meters at once, and a quiet year may remove nothing. So 30 years is an average estimate, not a date.\n\nPlanners use estimates like this to decide where new building should not be allowed.", label:"Example: a retreating cliff"},
      "Human choices change coasts too. A seawall can protect one town but send wave energy to the next beach. Dams on rivers trap sand that would have fed beaches and deltas. Removing sand for construction can make beaches shrink. The textbook for this unit, *Physical Geology*, gives more examples in Chapter 17, “Shorelines”.",
      {h:"A dam and a delta"},
      "The Nile delta in Egypt shows how a dam far upstream can change a coast. For thousands of years, the Nile’s summer flood carried sand and mud to the Mediterranean and built the delta. The Aswan High Dam, built in the 1960s, gave Egypt flood control, water for farming all year and electricity. But its reservoir, Lake Nasser, also traps the river’s sediment.",
      "With little new sand arriving, waves began to wear away parts of the delta coast.",
      {table:[["", "Before the High Dam", "After the High Dam"], ["Floods downstream", "Every summer", "Controlled by the dam"], ["Sediment reaching the sea", "Large amounts every year", "Very little: it settles in Lake Nasser"], ["The delta coast", "Built outward over long periods", "Parts worn back by waves"]]}
    ]},
    {h:"Ice and wind", body:[
      "**Glaciers** are rivers of ice that move slowly downhill. They pick up rocks and scrape the valley floor and sides like sandpaper. A river valley is V-shaped, but a valley carved by a glacier is wide and deep, with steep sides: a **U-shaped valley**. When the sea floods a U-shaped valley on a coast, it becomes a **fjord**, as in Norway, southern Chile and Milford Sound in New Zealand. Glaciers also leave ridges of rock and soil called **moraines** where they melt.",
      "During the last ice age, which ended about 11,700 years ago, ice sheets covered much of North America and northern Europe. Many lakes and hills there are glacial landforms.",
      "In deserts, **wind** carries sand and dust. It builds **dunes** in sand seas such as the Namib in southwest Africa and the Rub’ al Khali in Arabia. Sand blown along the ground can wear rocks into strange shapes. Yet water is also very important in deserts. Rare but heavy rains cause flash floods that cut steep dry valleys, called **wadis** in North Africa and the Middle East, and **arroyos** in the Americas.",
      {key:"Weathering breaks rock, erosion carries it away, and deposition drops it. Rivers, waves, ice and wind each make their own landforms, and climate decides which processes are strongest."}
    ]},
    {h:"Where you’ll see this", body:[
      "You can watch landforms change with free tools.",
      {table:[["Where", "What you can see"], ["The time-lapse feature of Google Earth (free)", "Satellite images going back several decades. Rivers change course, coasts retreat and deltas grow or shrink."], ["The terrain or satellite view of a map app", "V-shaped river valleys, U-shaped glacial valleys, meanders, oxbow lakes and deltas"], ["News about coasts", "Stories about homes near eroding cliffs, or sand brought in to rebuild beaches"]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Weathering and erosion are the same thing.","Weathering breaks rock where it is. Erosion moves the pieces somewhere else."],["Deserts are shaped only by wind.","Rare flash floods do much of the work, cutting wadis and moving sand and stones."],["A river erodes evenly across its bed.","In a bend, it erodes the outside, where water is fast, and deposits on the inside, where it is slow."],["Landforms are fixed and unchanging.","They change all the time; some, like cliffs and sand spits, change within a lifetime."],["Seawalls stop coastal erosion.","They can protect one place but often move the problem along the coast."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["weathering","erosion"]}
    ]}
   ],
   try:[
    {id:"e2u6-l8-x1", after:3, type:"sort", q:"Is each one an example of **weathering**, **erosion** or **deposition**?", buckets:["Weathering","Erosion","Deposition"], items:[
      {t:"Ice in a crack pushes a rock apart.", b:0, why:"The rock breaks where it is: mechanical weathering."},
      {t:"Rainwater dissolves limestone and opens a cave.", b:0, why:"The rock’s minerals are dissolved where they are: chemical weathering."},
      {t:"A river carries sand down a valley.", b:1, why:"Material is being moved: erosion."},
      {t:"Wind blows dust across a desert.", b:1, why:"The wind is carrying material away: erosion."},
      {t:"A river drops mud to build a delta.", b:2, why:"Material is dropped in a new place: deposition."},
      {t:"Waves leave pebbles on a beach.", b:2, why:"Material is dropped: deposition."}
    ]},
    {id:"e2u6-l8-x2", after:3, type:"mcq", q:"Where is chemical weathering of rock usually fastest?", options:[
      {t:"In cold, dry polar regions near the ice", why:"Cold, dry conditions slow chemical reactions. There, mechanical processes are more important."},
      {t:"In hot, wet places", ok:true, why:"Right. Heat speeds up chemical reactions, and water is needed for them, so rock can rot tens of meters deep in the wet tropics."},
      {t:"In very dry hot deserts", why:"Deserts lack water, which chemical weathering needs. Weathering there is slow."},
      {t:"It is the same everywhere", why:"Climate controls weathering. Heat and water make chemical weathering much faster."}
    ]},
    {id:"e2u6-l8-x3", after:4, type:"match", q:"Match each river landform to the part of the river where it usually forms.", pairs:[
      ["V-shaped valley and waterfalls","Upper course","The steep young river cuts down into its bed."],
      ["Meanders and a wide floodplain","Middle course","On gentler land, the river swings from side to side and floods its plain."],
      ["Oxbow lakes and a delta","Lower course","Near the sea, the slow river cuts off loops and drops its load."]
    ]},
    {id:"e2u6-l8-x4", after:5, type:"number", q:"A cliff is retreating by **0.8 m a year** on average. A building is **20 m** from the edge. If the rate stays the same, in about how many years will the edge reach the building?", answer:25, tol:0.1, unit:"years", why:"Time = distance ÷ rate = 20 ÷ 0.8 = **25 years**. In reality erosion is uneven, so this is an average estimate.", wrongs:[{v:16, tol:0.1, why:"You multiplied 20 × 0.8. To find the time, divide the distance by the yearly rate."},{v:0.04, tol:0.01, why:"You divided the rate by the distance. Time = distance ÷ rate: 20 ÷ 0.8."}]},
    {id:"e2u6-l8-x5", after:5, type:"order", q:"Put the stages of coastal erosion of a headland in order.", items:[
      {t:"Waves attack a crack at the foot of a cliff.", why:"Erosion begins at weak points such as cracks."},
      {t:"The crack is widened into a cave.", why:"Continued wave attack hollows out a cave."},
      {t:"Caves on both sides of the headland meet to form an arch.", why:"When the caves break through, an arch is left."},
      {t:"The top of the arch collapses, leaving a stack.", why:"Weathering and waves weaken the arch until its roof falls."}
    ]},
    {id:"e2u6-l8-x6", after:7, type:"explain", q:"Hana sees a wide valley with steep sides and a flat floor in a mountain area, with no glacier in it today. Explain how it probably formed, and how it differs from a river valley.", size:"3–4 sentences", prompt:"The valley’s shape suggests…", model:"The U-shape suggests a glacier carved it during an ice age. A glacier fills the whole valley and scrapes both its floor and its sides, so it makes a wide, deep valley with steep sides. A river cuts mainly down into its bed, so it makes a narrow, V-shaped valley. The glacier has since melted, leaving the U-shaped valley behind.", points:["Says a glacier probably carved the valley", "Explains that ice scrapes the sides as well as the floor", "Contrasts this with the V-shape cut by a river", "Notes that the glacier has since melted"]}
   ],
   apply:{
    intro:"These tasks use free online maps and photos. Choose any places you like.",
    tasks:[
     {t:"Trace a river from source to sea", how:[
       "Choose one large river on any continent, for example the Mekong, the Niger, the Danube, the Murray or the Amazon.",
       "On a free online map, follow it from its source to its mouth, using the satellite or relief view.",
       "Find one landform in each course: upper, middle and lower. Write its name and where it is."
     ], write:"River… upper course landform… middle… lower… what I noticed…"},
     {t:"Spot weathering near you, or in photos", how:[
       "Look at old stone buildings, gravestones, walls or rocks, or search for photos if you can’t go outside.",
       "Find one example of mechanical weathering and one of chemical weathering.",
       "Write what you saw and which process you think caused it."
     ], write:"Example 1… process… Example 2… process…"},
     {t:"Compare a glacial and a river valley", how:[
       "Find a photo of a fjord or U-shaped valley, for example in Norway, Chile or New Zealand. Find one of a V-shaped river valley too.",
       "Write three differences you can see between them."
     ], write:"Glacial valley… river valley… three differences…"}
    ],
    proof:"Your notes trace one river from source to sea, with a landform in each part. They give one example of each kind of weathering. They compare a glacial valley with a river valley."
   },
   read:[
    {book:"pgeol", where:"Chapter 5 “Weathering and Soil”, sections 5.1 “Mechanical Weathering” and 5.2 “Chemical Weathering”; Chapter 13 “Streams and Floods”, section 13.3 “Stream Erosion and Deposition”; Chapter 16 “Glaciation”, section 16.3 “Glacial Erosion”; and Chapter 17 “Shorelines”, section 17.2 “Landforms and Coastal Erosion”", note:"Read the sections that interest you most after this lesson. Chapter 15 “Mass Wasting” covers landslides."}
   ],
   sources:[{t:"Earle, S. (2019), Physical Geology, 2nd ed., BCcampus (open textbook, CC BY 4.0), sections 5.1, 5.2, 13.3, 13.4 and 16.3", url:"https://opentextbc.ca/physicalgeology2ed/"},{t:"Eppes, M. C. et al. (2016), Deciphering the role of solar-induced thermal stresses in rock weathering, Geological Society of America Bulletin 128(9/10): 1315–1338", url:"https://doi.org/10.1130/B31422.1"},{t:"Stanley, D. J. and Warne, A. G. (1993), Nile delta: recent geological evolution and human impact, Science 260(5108): 628–634", url:"https://www.osti.gov/biblio/6293052"},{t:"Stanley, J.-D. and Clemente, P. L. (2017), Increased land subsidence and sea-level rise are submerging Egypt’s Nile Delta coastal margin, GSA Today 27(5)", url:"https://doi.org/10.1130/GSATG312A.1"},{t:"Peterborough History Group, newspaper: London Bridge falls down, 16 January 1990 (Victorian Collections)", url:"https://victoriancollections.net.au/items/606e5be14638f4251db47746"}]
  },
  /* ===================== LESSON 9 · Storms, floods, droughts and heat ===================== */
  {id:"e2u6-l9", title:"Storms, floods, droughts and heat waves", minutes:75,
   hook:{q:"A hurricane, a typhoon and a tropical cyclone: what is the difference between them?", options:["They are three different kinds of storm, each forming in its own way","Only their strength: a hurricane is the weakest and a typhoon the strongest","Only where they happen: it is the same kind of storm with regional names","Only the season: hurricanes come in summer and cyclones in winter"], answer:2, reveal:"**Only where they happen.** It is the same kind of storm, says the US National Oceanic and Atmospheric Administration (NOAA). It is called a hurricane in the North Atlantic and northeast Pacific, and a typhoon in the northwest Pacific. In the South Pacific and Indian Ocean, it is a tropical cyclone. This lesson explains how these storms work, and also floods, droughts and heat waves."},
   goals:[
     "Explain how tropical cyclones form, why they have different names, and which of their hazards kills most people",
     "Name the main kinds of flood and explain how human choices can make floods worse",
     "Tell the kinds of drought apart, and explain why a drought does not have to become a famine",
     "Explain why heat waves are dangerous, and who is most at risk"
   ],
   learn:[
    {h:"The night the dams broke", body:[
      {lead:"On the night of September 10–11, 2023, Storm Daniel brought extreme rain to eastern Libya."},
      "In the hills above the coastal city of Derna, the water filled a valley. Two old dams in the valley broke, one after the other. A wall of water rushed through the middle of the city to the sea, carrying away buildings and the families inside them.",
      "Thousands of people died, and thousands more were missing. Counts from different authorities and UN agencies differed.",
      "The dams had been built in the 1970s. Earlier floods had already damaged them, and since 2011 Libya’s political and economic crisis had made their upkeep very difficult, according to a later study by Armon and colleagues (2025). In 2022, a study in a Libyan university journal had warned that the valley had a high risk of floods and that its dams needed regular maintenance. In July 2024, a Libyan court sentenced 12 officials to prison over the management of the dams, according to news agencies.",
      "The storm was the hazard. The disaster also had people responsible for it. This lesson looks at storms, floods, droughts and heat waves, and at the decisions that make them worse or less severe."
    ]},
    {h:"Hazards from the air and water", body:[
      {lead:"Lessons 4 to 8 looked at the solid Earth. This lesson looks at hazards made by weather and water."},
      "Scientists call storms, floods, droughts and heat waves **hydrometeorological** hazards: hazards of water (*hydro*) and weather (*meteorological*). Over recent decades, they have affected many more people each year than earthquakes and volcanoes. Some, like storms and flash floods, strike within hours. Others, like droughts, build up over months or years. They are called **slow-onset** hazards."
    ]},
    {h:"Tropical cyclones: one storm, three names", body:[
      "A [[tropical-cyclone|tropical cyclone]] is a large, spinning storm that forms over warm tropical seas. NOAA uses these names:",
      {table:[["Name","Where it is used"],["Hurricane","North Atlantic, central North Pacific and eastern North Pacific"],["Typhoon","Northwest Pacific"],["Tropical cyclone (or “cyclone”)","South Pacific and Indian Ocean"]]},
      "A storm gets one of these names when its sustained winds reach about **119 km/h** (74 miles per hour). Weaker storms are called tropical depressions or tropical storms.",
      "Tropical cyclones need **warm sea water**, usually at least about 26 °C near the surface. The warm water evaporates, and the moist air rises. As the vapor turns into cloud, it releases heat, which makes the air rise faster and draws in more air at the surface. The Earth’s rotation makes the incoming air spin: counterclockwise in the Northern Hemisphere and clockwise in the Southern Hemisphere. That is also why these storms almost never form right on the equator, where the spinning effect is close to zero.",
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="e2u6-l9-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">Inside a tropical cyclone (side view)</text><path class="d-soft" d="M10 120Q40 60 120 70L140 200L10 200Z" stroke-width="1.5"/><path class="d-soft" d="M330 120Q300 60 220 70L200 200L330 200Z" stroke-width="1.5"/><path class="d-ink" d="M150 70L156 200M190 70L184 200" fill="none" stroke-width="1" stroke-dasharray="4 3"/><text x="170" y="120" text-anchor="middle">eye</text><text class="s" x="170" y="138" text-anchor="middle">calm</text><text class="s" x="70" y="100" text-anchor="middle">eyewall:</text><text class="s" x="70" y="116" text-anchor="middle">strongest wind</text><text class="s" x="270" y="100" text-anchor="middle">rainbands</text><path class="d-lup" d="M10 214L300 214L300 240L10 240Z" stroke-width="1.5"/><path class="d-sage" d="M300 240L300 204L334 188L334 240Z" stroke-width="1.5"/><path class="d-lup" d="M196 214Q256 184 300 198L300 214Z" stroke-width="1.5"/><text class="s" x="155" y="232" text-anchor="middle">warm sea, at least about 26 °C</text><text class="s" x="318" y="232" text-anchor="middle">land</text><path class="d-ink" d="M262 178L292 190" fill="none" stroke-width="2" marker-end="url(#e2u6-l9-a)"/><text class="s" x="176" y="268">storm surge: sea pushed</text><text class="s" x="176" y="284">onto the coast</text></svg>', alt:"A side view of a tropical cyclone. In the center is the eye, which is calm. On each side, tall walls of cloud form the eyewall, where the wind is strongest, with rainbands farther out. Below is the warm sea, at least about 26 °C. On the right, the sea surface is pushed up into a mound against the land, labeled storm surge: sea pushed onto the coast.", cap:"A tropical cyclone has a calm eye, a ring of violent wind around it, and spiral bands of rain. Its winds push sea water onto the coast as a storm surge."},
      "A tropical cyclone brings three main hazards: **wind**, **heavy rain** that causes floods and landslides, and [[storm-surge|storm surge]]. A storm surge is a rise in sea level as the wind pushes water toward the coast. Over low, flat coasts it can flood land several kilometers inland. Historically, storm surge has caused most deaths in many of the worst tropical cyclones.",
      {ex:"A tropical cyclone’s center is **180 km** from a coast. It is moving toward the coast at **15 km/h**. About how long until the center reaches the coast?\n\n**Time = distance ÷ speed** = 180 ÷ 15 = **12 hours**.\n\nBut the strong winds and rain extend far beyond the center, so dangerous conditions start earlier. Forecasters give warnings days ahead, and they show a “cone” of the possible track, because the path can change.", label:"Example: time to landfall"}
    ]},
    {h:"Storms that showed the stakes", body:[
      "Two storms show how deadly tropical cyclones can be in different regions.",
      {list:[
        "**Typhoon Haiyan** (called Yolanda in the Philippines), November 2013, was one of the strongest storms ever to reach land. Its storm surge flooded the city of Tacloban. The Philippine disaster agency counted about 6,300 dead and more than 1,000 missing.",
        "**Cyclone Idai**, March 2019, hit Mozambique and then brought floods to Zimbabwe and Malawi. More than 1,000 people died across the three countries, according to official counts at the time, and very large areas were flooded."
      ]},
      {ex:"**New Orleans, United States, August 2005.** Hurricane Katrina’s storm surge pushed water against the levees (flood walls and banks) that protected the city. Many failed, and about 80% of the city flooded. About 1,800 people died across the region, according to US government reports.\n\nThe official investigation found that several flood walls failed because of design and construction faults, before the water reached their tops. In June 2006, the US Army Corps of Engineers, the federal agency that designed and built the system, publicly accepted responsibility for the failures.\n\n**What this shows:** the hurricane was the hazard. Faulty flood defenses, built and approved by a named agency, turned it into a far worse disaster.", label:"Example: who was responsible in New Orleans"}
    ]},
    {h:"Floods", body:[
      "Floods are the most common natural hazard in many countries. There are four main kinds:",
      {list:[
        "**River floods**, when long or heavy rain, or melting snow, fills a river above its banks.",
        "**Flash floods**, when very heavy rain falls in a short time, often in hilly or dry areas. Water rises within minutes or hours.",
        "**Coastal floods**, from storm surge or very high tides.",
        "**Urban floods**, when rain falls faster than roads, roofs and drains can carry it away."
      ]},
      "Human choices often make floods worse. Concrete, asphalt and roofs stop rain from soaking into the ground, so water runs off faster. Clearing forests upstream does the same. Building homes on floodplains puts more people and property in the water’s path. On the other hand, wetlands, forests and floodplains left open can store water and slow it down.",
      "Derna is a clear case. The rain was extreme, but the deaths were made far worse by dams that were already damaged and had not been kept in good repair, despite warnings. Armon and colleagues estimate that the dam failure made the damage in the city about 20 times worse than a flood without dams would have been.",
      {table:[["", "Derna, Libya, September 2023"], ["Hazard", "Extreme rain from Storm Daniel"], ["What failed", "Two dams above the city, built in the 1970s"], ["Warnings", "A study published in 2022 had warned of a high flood risk and that the dams needed regular maintenance"], ["Accountability", "In July 2024, a Libyan court sentenced 12 officials to prison"]]},
      "In 2022, record monsoon rains caused floods in **Pakistan**. Melting glaciers may have added some water, but a study by Friederike Otto and colleagues (2023) found that this was likely much smaller than the rain itself. According to the United Nations, they covered about a third of the country, affected more than 33 million people, and killed about 1,700."
    ]},
    {h:"Droughts and heat waves", body:[
      "A [[drought]] is a long period with much less water than normal. Scientists describe three kinds, which often follow each other:",
      {table:[["Kind","What is short"],["Meteorological drought","Rain is well below normal"],["Agricultural drought","Soil is too dry for crops and pasture"],["Hydrological drought","Rivers, lakes, reservoirs and groundwater are low"]]},
      "In the Horn of Africa, the rains failed five seasons in a row from late 2020 to early 2023, according to the WMO. Ethiopia, Kenya and Somalia were among the countries most affected, and millions of people faced hunger.",
      "A drought is a hazard; a famine is a human disaster. The economist {{amartya-sen|Amartya Sen}} showed in *Poverty and Famines* (1981) that many famines happened even when there was enough food in the country. People starved because they lost the means to get food: their jobs, their animals or the money to pay higher prices. Conflict, high prices and slow or blocked aid often decide whether a drought becomes a famine.",
      "A [[heat-wave|heat wave]] is a period of unusually hot weather, often with hot nights, lasting several days. Heat waves are among the deadliest hazards, but the deaths are often not seen at the time. People die at home from heat stress, heart and lung problems. In the summer of 2003, a heat wave in Europe was linked to more than 70,000 extra deaths, according to a study by Jean-Marie Robine and colleagues (2008).",
      "Those most at risk include older people, babies, people with some illnesses, people who live alone, outdoor workers and people without cooling. Cities are often several degrees hotter than the countryside around them, because concrete and asphalt store heat and there are fewer trees. This is called the **urban heat island**.",
      {key:"Tropical cyclones bring wind, rain and storm surge. Floods, droughts and heat waves are made worse or better by human choices, such as paving land, building flood defenses, or how food and aid reach people."}
    ]},
    {h:"Where you’ll see this", body:[
      "Weather and water hazards appear in tools many people use.",
      {table:[["Where", "What it shows"], ["Hurricane forecasts from national weather services", "A map of a storm’s possible track, which many weather apps and news programs show"], ["Heat warnings", "Many weather services now issue heat warnings, often with color-coded levels. Some cities open cooling centers."], ["Flood maps", "Official flood maps, made by government agencies in many countries, show which areas are at risk"], ["Drought maps", "The US Drought Monitor publishes a new map of drought across the United States every week"]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Typhoons are stronger than hurricanes.","They are the same kind of storm, with different names in different oceans."],["Wind is the main killer in a tropical cyclone.","Storm surge and flooding have often caused most deaths."],["Drought causes famine.","Drought is a hazard. Whether people starve depends on incomes, prices, conflict and aid, as Amartya Sen showed."],["Heat waves are uncomfortable but not deadly.","Heat waves can kill thousands, mostly older and isolated people, often unseen at home."],["Floods are purely natural events.","Building on floodplains, paving land and failing flood defenses can make floods much worse."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["tropical-cyclone","storm-surge","drought","heat-wave"]}
    ]}
   ],
   try:[
    {id:"e2u6-l9-x1", after:3, type:"match", q:"Match each storm to the name NOAA’s system would give it.", pairs:[
      ["A storm with 150 km/h winds east of the Philippines","Typhoon","The northwest Pacific uses “typhoon”."],
      ["A storm with 150 km/h winds in the Caribbean","Hurricane","The North Atlantic, including the Caribbean, uses “hurricane”."],
      ["A storm with 150 km/h winds in the Bay of Bengal","Tropical cyclone","The Indian Ocean uses “tropical cyclone” or “cyclone”."],
      ["A storm with 150 km/h winds near Fiji","Tropical cyclone (South Pacific)","The South Pacific also uses “tropical cyclone”."]
    ]},
    {id:"e2u6-l9-x2", after:3, type:"mcq", q:"Why do tropical cyclones almost never form right on the equator?", options:[
      {t:"The sea there is too cold", why:"Equatorial seas are warm enough. The missing ingredient is spin."},
      {t:"The spin from the Earth’s rotation is close to zero there", ok:true, why:"Right. Without that spinning effect, the inflowing air doesn’t organize into a rotating storm."},
      {t:"There is not enough water vapor in the air", why:"The air near the equator is very moist. Spin, not moisture, is what is missing."},
      {t:"Mountains on the equator break them up", why:"Most of the equator is ocean. The reason is the very weak spinning effect there."}
    ]},
    {id:"e2u6-l9-x3", after:3, type:"number", q:"A storm’s center is **300 km** from a coast and moving toward it at **20 km/h**. How many hours until the center reaches the coast?", answer:15, tol:0.1, unit:"hours", why:"Time = distance ÷ speed = 300 ÷ 20 = **15 hours**. Dangerous winds and rain arrive earlier, because they extend far from the center.", wrongs:[{v:6000, tol:1, why:"You multiplied. To find the time, divide the distance by the speed."},{v:0.067, tol:0.005, why:"You divided speed by distance. Time = distance ÷ speed."}]},
    {id:"e2u6-l9-x4", after:5, type:"sort", q:"Does each choice usually make floods **worse** or **less severe**?", buckets:["Worse","Less severe"], items:[
      {t:"Paving large areas with concrete and asphalt", b:0, why:"Rain can’t soak in, so it runs off faster into rivers and drains."},
      {t:"Keeping wetlands along a river", b:1, why:"Wetlands store water and slow it down."},
      {t:"Building new homes on a floodplain", b:0, why:"More people and property are put in the water’s path."},
      {t:"Planting forests on hills upstream", b:1, why:"Trees and soil hold water and slow runoff."},
      {t:"Flood walls built with design faults", b:0, why:"Faulty defenses can fail, as in New Orleans in 2005."}
    ]},
    {id:"e2u6-l9-x5", after:7, type:"mcq", q:"Two neighboring regions have the same drought. In one, many people go hungry; in the other, almost no one does. Which explanation fits Amartya Sen’s work best?", options:[
      {t:"The hungry region simply grew less food", why:"Sen showed that famines often happen even when enough food exists. The question is who can get it."},
      {t:"People there lost incomes or couldn’t pay higher prices, and aid didn’t reach them", ok:true, why:"Right. Sen’s point is that famine depends on people’s means of getting food: jobs, animals, prices and aid."},
      {t:"Droughts always cause famine, so the second region must really have had more rain than reported", why:"The question says both had the same drought. Drought does not always lead to famine."},
      {t:"The second region had better weather forecasts", why:"Forecasts help, but Sen’s focus was on incomes, prices and access to food."}
    ]},
    {id:"e2u6-l9-x6", after:7, type:"explain", q:"Explain to a friend why a heat wave can be more dangerous than it looks, and who is most at risk.", size:"3–4 sentences", prompt:"Heat waves often kill…", model:"Heat waves often kill people at home, through heat stress and heart and lung problems, so the deaths are not always noticed at the time. In Europe in 2003, a heat wave was linked to more than 70,000 extra deaths. Older people, babies, people who are ill or live alone, outdoor workers and people without cooling are most at risk. Cities can be hotter than the countryside because concrete stores heat.", points:["Says heat deaths often happen unseen, at home", "Gives a real example or a sense of scale", "Names at least two at-risk groups", "Mentions the urban heat island or hot nights"]}
   ],
   apply:{
    intro:"These tasks use official forecasts and hazard information. Choose any region; you don’t need to share where you live.",
    tasks:[
     {t:"Follow a tropical cyclone forecast", how:[
       "Open the website of a regional storm center. There are centers in the United States, India and Fiji, for example.",
       "If there is an active storm, find its name, wind speed and forecast track. If not, read the center’s guide to its warning levels.",
       "Write how the forecast shows uncertainty about the track."
     ], write:"Center… storm or guide… what the cone or warnings show… how uncertainty is shown…"},
     {t:"Read a flood map", how:[
       "Search for an official flood hazard map for any city you choose, from a national or local agency.",
       "Find areas at high risk, and write what kinds of land use are in them (homes, farms, roads).",
       "Write one change that could reduce the risk."
     ], write:"City and agency… high-risk areas… land use… one change…"},
     {t:"Check a heat action plan", how:[
       "Search for a city’s or country’s heat action plan or heat-health warning system, for example in India, France or Australia.",
       "Write who it says is most at risk and what it asks people and officials to do."
     ], write:"Plan… groups at risk… actions for people… actions for officials…"}
    ],
    proof:"Your notes show a storm forecast or warning guide that you read. They name the high-risk areas on an official flood map. They list the main points of one heat action plan."
   },
   read:[
    {book:"pgeol", where:"Chapter 13 “Streams and Floods”, sections 13.2 “Drainage Basins” and 13.5 “Flooding”", note:"Read them after this lesson. The book does not cover tropical cyclones, droughts or heat waves; this lesson does."}
   ],
   sources:[{t:"Armon, M., Shmilovitz, Y. and Dente, E. (2025), Anatomy of a foreseeable disaster: lessons from the 2023 dam-breaching flood in Derna, Libya, Science Advances 11(13): eadu2865", url:"https://doi.org/10.1126/sciadv.adu2865"},{t:"Estimation of the surface runoff depth of Wadi Derna Basin by integrating GIS and the SCS-CN model (2022), Journal of Pure and Applied Sciences, Sebha University", url:"https://sebhau.edu.ly/journal/jopas/article/view/2137"},{t:"Otto, F. E. L. et al. (2023), Climate change increased extreme monsoon rainfall, flooding highly vulnerable communities in Pakistan, Environmental Research: Climate 2: 025001", url:"https://eprints.whiterose.ac.uk/197534/1/Otto_2023_Environ._Res.__Climate_2_025001.pdf"},{t:"Robine, J.-M. et al. (2008), Death toll exceeded 70,000 in Europe during the summer of 2003, Comptes Rendus Biologies 331", url:"https://www.sciencedirect.com/science/article/pii/S1631069107003770"},{t:"Interagency Performance Evaluation Task Force (2006), Performance Evaluation of the New Orleans and Southeast Louisiana Hurricane Protection System, Vol. I, US Army Corps of Engineers", url:"https://biotech.law.lsu.edu/katrina/ipet/gpo/Vol%20I%20ExecutiveSummaryandOverview.pdf"},{t:"NOAA National Ocean Service, What is the difference between a hurricane and a typhoon?", url:"https://oceanservice.noaa.gov/facts/cyclone.html"},{t:"NOAA National Hurricane Center, Storm surge overview", url:"https://www.nhc.noaa.gov/surge/"},{t:"World Meteorological Organization (2023), Catastrophic consequences of Horn of Africa drought will continue in 2023", url:"https://wmo.int/node/20883"}]
  },
  /* ===================== LESSON 10 · Hazard, risk and disaster ===================== */
  {id:"e2u6-l10", title:"Hazard, risk and disaster: why the same event harms some places more", minutes:80,
   hook:{q:"In 2010, Haiti had a magnitude 7.0 earthquake and Chile had a magnitude 8.8, which released about 500 times more energy. Where did more people die?", options:["Chile, because its earthquake was far larger","Haiti, by a very large margin","About the same number in each","Neither: both countries had very few deaths"], answer:1, reveal:"**Haiti, by a very large margin.** In Haiti, official estimates put the deaths at more than 200,000, although estimates differ widely. In Chile, at least 521 people were killed, according to the USGS. The hazard was bigger in Chile, but the disaster was far worse in Haiti. This lesson explains why, using the ideas of exposure and vulnerability, and asks who is responsible."},
   goals:[
     "Tell a hazard from a disaster, using the UN’s definitions",
     "Explain disaster risk with three ideas: hazard, exposure and vulnerability. Use them to compare places",
     "Explain why the same kind of event harms some places far more, naming responsibility where the record shows it",
     "Describe the Sendai Framework for Disaster Risk Reduction 2015–2030: its goal, targets and priorities"
   ],
   learn:[
    {h:"Rousseau’s question", body:[
      {lead:"On the morning of November 1, 1755, a great earthquake struck Lisbon, the capital of Portugal."},
      "It was a church holiday, and many people were at Mass. The shaking brought down churches and houses. A tsunami then swept in from the sea, and fires burned for hours. Estimates of the deaths differ widely. The historian of philosophy José Oscar de Almeida Marques (2005) cites 10,000 to 15,000 deaths in the city; writers at the time, such as Voltaire, gave far higher numbers.",
      "Across Europe, writers asked why. The French writer Voltaire wrote a poem asking how a good God could allow such suffering.",
      "In 1756, the Geneva-born writer Jean-Jacques Rousseau answered him in a letter. The harm, Rousseau argued, was much worse because so many people lived crowded together in the city. If people had lived more spread out, far fewer would have been hurt.",
      "Rousseau’s main idea is the main idea of this lesson: the harm a hazard does depends on people’s decisions."
    ]},
    {h:"A hazard is not a disaster", body:[
      {lead:"An earthquake in an empty desert harms no one. The same earthquake under a crowded city can kill thousands."},
      "The UN Office for Disaster Risk Reduction (UNDRR) gives the standard definitions. A [[natural-hazard|hazard]] is an event or process that **may** cause harm. The harm can be deaths, injuries, damage to property, or harm to society or nature. A **disaster** is a serious disruption of a community or society. It happens when a hazard meets people and places that are exposed and vulnerable, and it causes losses.",
      "So an earthquake, a storm or a drought is a hazard. It becomes a disaster only when it meets people who are in its way and can’t cope with it. For this reason, many disaster researchers and UNDRR itself avoid the phrase “natural disaster”. The hazard may be natural, they argue, but the disaster is shaped by human decisions: where people live, how they build, and who is prepared.",
      "Rousseau made this point about Lisbon in 1756. In 1945, the US geographer Gilbert F. White put it another way: floods are “an act of God”, but flood losses are largely “an act of man”.",
      {tip:"When you read “natural disaster” in the news, try saying “a disaster caused by a natural hazard” instead. It reminds you to ask what people did, or failed to do."}
    ]},
    {h:"Disaster risk: three ingredients", body:[
      "UNDRR describes [[disaster-risk|disaster risk]] as the possible losses of life, health and property in a given period. It is estimated from four things: hazard, exposure, vulnerability and capacity. A short way to show the idea is:",
      {key:"Disaster risk = hazard × exposure × vulnerability (reduced by capacity)"},
      {list:[
        "**Hazard**: how likely and how strong the event is. Is this a place of big earthquakes, frequent cyclones or regular droughts?",
        "[[hazard-exposure|Exposure]]: the people, homes, roads, farms and other things in harm’s way. A cyclone over an empty sea has no exposure.",
        "[[disaster-vulnerability|Vulnerability]]: how easily those people and things are harmed. UNDRR says it comes from physical, social, economic and environmental conditions. Weak buildings, poverty, poor health, no insurance, conflict and missing information all raise it.",
        "**Capacity**: the strengths that reduce harm, such as warning systems, trained responders, strong buildings and savings."
      ]},
      {fig:'<svg viewBox="0 0 340 320"><text x="170" y="20" text-anchor="middle">The disaster risk triangle</text><path class="d-panel" d="M170 50L320 260L20 260Z" stroke-width="2"/><path class="d-ink" d="M170 50L320 260L20 260Z" fill="none" stroke-width="2.5"/><circle class="d-rose" cx="170" cy="50" r="26" stroke-width="2"/><text x="170" y="55" text-anchor="middle">Hazard</text><circle class="d-gold" cx="50" cy="256" r="42" stroke-width="2"/><text class="s" x="50" y="260" text-anchor="middle">Exposure</text><circle class="d-lup" cx="290" cy="256" r="46" stroke-width="2"/><text class="s" x="290" y="260" text-anchor="middle">Vulnerability</text><text x="170" y="190" text-anchor="middle">RISK</text><text class="s" x="170" y="212" text-anchor="middle">shrinks if any corner shrinks</text><text class="s" x="170" y="314" text-anchor="middle">Capacity (warnings, strong buildings) reduces risk</text></svg>', alt:"A triangle with Hazard at the top corner, Exposure at the bottom left and Vulnerability at the bottom right. Inside is the word RISK, with the note: shrinks if any corner shrinks. Below, a line says capacity, such as warnings and strong buildings, reduces risk.", cap:"Risk needs all three ingredients. Reduce any one of them, and the risk falls."},
      "The multiplication sign is a way of thinking, not an exact formula. It shows one important point: if any ingredient is close to zero, the risk is close to zero. You usually cannot change the hazard. You can often change exposure and vulnerability.",
      {ex:"A teacher gives each ingredient a score from 1 (low) to 5 (high) to compare two towns. These are made-up classroom scores, not a real index.\n\n**Town A:** hazard 4, exposure 5, vulnerability 2. Risk score = 4 × 5 × 2 = **40**.\n**Town B:** hazard 4, exposure 5, vulnerability 4. Risk score = 4 × 5 × 4 = **80**.\n\nThe towns face the same hazard and have the same number of people exposed. Town B’s risk is twice Town A’s only because its people and buildings are more vulnerable. Halving Town B’s vulnerability, for example by enforcing building codes, would halve its risk score.", label:"Example: comparing risk"}
    ]},
    {h:"Haiti and Chile, 2010", body:[
      {ex:"**Haiti, January 12, 2010.** A magnitude 7.0 earthquake struck about 25 km from the capital, Port-au-Prince, at a shallow depth. Estimates of the deaths differ widely, which is common after very large disasters. The Haitian government’s official figure was first about **222,000** and was later raised to about **316,000**. Some independent studies estimated far fewer. Either way, it was one of the deadliest earthquakes of modern times, and more than a million people lost their homes.\n\n**Chile, February 27, 2010.** A magnitude 8.8 earthquake, with about 500 times more energy, struck offshore. It shook a long stretch of the country and caused a tsunami. According to the USGS, **at least 521 people were killed** and 56 were missing.", label:"Case: two earthquakes in 2010"},
      "Why such a difference? The hazard was larger in Chile. The difference was in exposure and, above all, vulnerability.",
      {list:[
        "**Building codes.** Chile has had strict seismic building codes for decades, updated after its many large earthquakes, and it enforced them for most large buildings. In Haiti, there was no national building code in force before 2010, and many concrete buildings were designed only to carry their own weight, not to resist earthquake shaking.",
        "**Exposure.** Haiti’s earthquake struck close to a crowded capital, where many people lived in densely packed, self-built homes.",
        "**Poverty and governance.** Haiti was the poorest country in the Americas. Its government had limited capacity to inspect buildings or respond. Historians and economists link this poverty to a long history. From 1825, France forced Haiti to make large payments in return for recognizing its independence. There were also foreign interventions and decades of political instability. How much weight each cause deserves is debated."
      ]},
      "Chile’s outcome was not perfect. Its tsunami warning was confused on the night of the earthquake, and officials were later investigated over warnings that were withdrawn. In 2012, prosecutors charged eight officials of the navy’s oceanographic service (SHOA) and the national emergency office (ONEMI) with negligent homicide for calling off the tsunami warning. But its buildings mostly stood."
    ]},
    {h:"Türkiye and Syria, 2023: the cost of unenforced rules", body:[
      "On February 6, 2023, two large earthquakes, of magnitude 7.8 and 7.5 according to the USGS, struck southern Türkiye and northern Syria within hours of each other. More than 50,000 people died in Türkiye and thousands more in Syria, according to the two countries’ authorities. In Syria, years of war had already damaged buildings, hospitals and services, and aid had trouble reaching people.",
      "Türkiye had modern earthquake building codes on paper. Engineers who studied the damage found that many collapsed buildings did not follow them. For years, governments had also passed **construction amnesties**: laws that let owners register buildings that broke the rules by paying a fee, without making them safer. Engineers had warned that such buildings would fail. After the earthquakes, Turkish prosecutors opened cases against hundreds of builders and others linked to collapsed buildings. By March 22, 2023, according to a Turkish newspaper report, investigators had identified about 1,325 suspects, and 298 people had been arrested, 104 of them contractors.",
      "The World Bank estimated the direct physical damage in Türkiye at more than **34 billion US dollars**.",
      {warn:"Holding people accountable means naming decisions and who made them, with evidence. Examples are governments that did not enforce codes, companies that cut corners, and agencies whose defenses failed. It never means blaming the victims, or a whole people, for a disaster."}
    ]},
    {h:"The Sendai Framework", body:[
      "Governments have agreed on a shared plan to reduce disaster risk. It is called the [[sendai-framework|Sendai Framework for Disaster Risk Reduction 2015–2030]]. Governments adopted it on **March 18, 2015**, at a UN world conference in Sendai, Japan. The UN General Assembly then endorsed it. It replaced the earlier Hyogo Framework for Action (2005–2015).",
      "Its goal is to **prevent new disaster risk and reduce existing risk**. It has **seven global targets**, checked with 38 indicators. Four targets aim to reduce harm. They cover deaths, people affected, money lost, and damage to schools, hospitals and other key services. Three targets aim to increase action. They ask for more national and local plans, more help for developing countries, and more early warnings and risk information.",
      {table:[["Priority for action","In plain words"],["1. Understanding disaster risk","Know your hazards, who is exposed and who is vulnerable"],["2. Strengthening disaster risk governance","Clear laws, plans and responsibilities"],["3. Investing in disaster risk reduction for resilience","Spend on safer buildings, land planning and protection"],["4. Enhancing disaster preparedness","Be ready to respond, and “build back better” afterwards"]]},
      "The framework is voluntary: it is not a binding treaty. Supporters say it changed the focus from responding to disasters to preventing them. Critics, including some researchers and citizens’ groups, say progress on cutting economic losses has been slow. They also say money for prevention is still small next to spending on response. Both points appear in UN reviews of its progress.",
      {h:"Building back better in 1755"},
      "Lisbon also gives an early example of “build back better”. The king’s chief minister, later known as the Marquis of Pombal, led the rebuilding of the city center, the Baixa. The new buildings were designed to stand up to shaking.",
      {table:[["", "Lisbon’s rebuilding after 1755"], ["Who led it", "The king’s chief minister, later the Marquis of Pombal"], ["Streets", "Wide, straight streets in a grid, in place of narrow lanes"], ["Buildings", "Designed to resist shaking"], ["Today", "The rebuilt Baixa is still the center of Lisbon"]]},
      {key:"A hazard becomes a disaster when it meets exposed and vulnerable people. Risk can be reduced by reducing exposure and vulnerability, and decisions that raise them, such as unenforced building codes, have people responsible for them."}
    ]},
    {h:"Where you’ll see this", body:[
      "Disaster risk is measured and mapped, and much of that information is free.",
      {table:[["Tool", "Who runs it", "What it shows"], ["**Country risk indexes**", "International organizations and research centers", "A risk score for each country, built from hazard, exposure and vulnerability: the ideas of this lesson"], ["**Hazard maps**", "Government agencies and development banks", "The level of hazards such as floods and earthquakes in different areas"], ["**Sendai progress reports**", "Governments, through the UN", "How countries report progress on the seven Sendai targets"]]},
      "When you read about a disaster in the news, try asking Rousseau’s question: what did people build, where, and who decided?"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The biggest hazards always cause the biggest disasters.","Haiti’s smaller earthquake killed far more people than Chile’s larger one. Vulnerability and exposure made the difference."],["Disasters are purely natural and nobody’s fault.","The hazard may be natural, but the harm depends on human decisions. Some failures have named people responsible."],["Poor countries suffer more because of their people.","Vulnerability comes from conditions such as poverty, weak rules and conflict. It never comes from the character of a people."],["Risk can be reduced only by stopping the hazard.","Most hazards can’t be stopped. Reducing exposure and vulnerability lowers risk."],["The Sendai Framework is a binding treaty with penalties.","It is a voluntary agreement with targets that countries report on."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["natural-hazard","disaster-risk","hazard-exposure","disaster-vulnerability","disaster-risk-reduction","sendai-framework"]}
    ]}
   ],
   try:[
    {id:"e2u6-l10-x1", after:2, type:"sort", q:"Is each one a **hazard only**, or a **disaster**?", buckets:["Hazard only","Disaster"], items:[
      {t:"A magnitude 6 earthquake far under an empty ocean, with no tsunami", b:0, why:"No one was exposed or harmed: a hazard, not a disaster."},
      {t:"A cyclone that destroys thousands of homes and cuts power for weeks", b:1, why:"A serious disruption of a society with losses: a disaster."},
      {t:"A lava flow on an uninhabited volcanic island", b:0, why:"Nothing exposed, so no disaster."},
      {t:"A drought that leaves a region’s people without food and water for months", b:1, why:"It disrupts society and causes human losses: a disaster."},
      {t:"A storm that passes over the open sea and fades away", b:0, why:"It never met exposed people or property."}
    ]},
    {id:"e2u6-l10-x2", after:3, type:"match", q:"Match each fact about a town to the risk ingredient it describes.", pairs:[
      ["The town is on a fault that has had large earthquakes","Hazard","How likely and how strong the event is."],
      ["40,000 people live in the zone that would shake hardest","Exposure","The people and things in harm’s way."],
      ["Most homes are unreinforced brick and few families have insurance","Vulnerability","How easily those people and things are harmed."],
      ["The town has trained rescue teams and an earthquake alert app","Capacity","Strengths that reduce harm."]
    ]},
    {id:"e2u6-l10-x3", after:3, type:"number", q:"A classroom model gives scores from 1 to 5. Village X has hazard 3, exposure 4 and vulnerability 5. Strict building rules lower its vulnerability to **2**. What is its new risk score? (Multiply hazard × exposure × vulnerability.)", answer:24, tol:0.1, unit:"", why:"New score = 3 × 4 × 2 = **24**. Before, it was 3 × 4 × 5 = 60. The hazard did not change; lower vulnerability cut the risk score by 60%.", wrongs:[{v:60, tol:0.1, why:"That is the score before the change (3 × 4 × 5). Use the new vulnerability of 2."},{v:9, tol:0.1, why:"You added 3 + 4 + 2. The model multiplies the three ingredients."}]},
    {id:"e2u6-l10-x4", after:4, type:"mcq", q:"Which reason best explains why far fewer people died in Chile’s 2010 earthquake than in Haiti’s, even though Chile’s was much larger?", options:[
      {t:"Chile’s earthquake happened far out at sea, so no one felt it", why:"It shook a long stretch of Chile strongly and caused a tsunami. People felt it widely."},
      {t:"Chile enforced strict building codes, so most buildings stood", ok:true, why:"Right. Lower vulnerability, from enforced codes, was the main difference."},
      {t:"Chileans were less careless than Haitians", why:"This blames a people. The difference came from conditions and decisions: codes, enforcement, poverty and exposure."},
      {t:"Haiti’s earthquake was larger than reported", why:"Haiti’s was magnitude 7.0, about 500 times less energy than Chile’s 8.8."}
    ]},
    {id:"e2u6-l10-x5", after:7, type:"spot", q:"Fatima wrote a summary of the Sendai Framework. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"It was adopted in Sendai, Japan, in March 2015.", flag:false, why:"Accurate: March 18, 2015."},
      " ",
      {t:"It covers the years 2015 to 2030.", flag:false, why:"Accurate."},
      " ",
      {t:"It is a binding treaty that fines countries that miss its targets.", flag:true, why:"Inaccurate. It is voluntary, with targets that countries report on."},
      " ",
      {t:"It has seven global targets and four priorities for action.", flag:false, why:"Accurate."},
      " ",
      {t:"Its main focus is on sending aid after disasters, rather than preventing them.", flag:true, why:"Inaccurate. Its goal is to prevent new risk and reduce existing risk."}
    ]},
    {id:"e2u6-l10-x6", after:7, type:"explain", q:"A headline says: “Nature’s fury: earthquake kills thousands.” Use hazard, exposure and vulnerability to explain what it leaves out. Then say what a reader should ask about responsibility.", size:"3–5 sentences", prompt:"The earthquake was the hazard, but…", model:"The earthquake was the hazard, but deaths also depend on exposure and vulnerability. Many people were in the shaking zone, and the death toll depends on how well their buildings were built. A reader should ask whether building codes existed and were enforced, who approved unsafe buildings, and whether warnings and rescue plans were ready. The headline makes the disaster sound purely natural, when human decisions shaped the harm.", points:["Calls the earthquake the hazard", "Explains exposure and vulnerability with an example", "Asks who made or enforced decisions, such as building codes", "Says the disaster was not purely natural"]}
   ],
   apply:{
    intro:"These tasks use official reports and data. They ask you to look at decisions and evidence, not to blame any group of people.",
    tasks:[
     {t:"Break down one disaster", how:[
       "Choose one disaster caused by a natural hazard, from any region and any year.",
       "Use reliable sources, such as UN agencies, national agencies, the USGS or ReliefWeb. Find the hazard, the number of people exposed, and three signs of vulnerability.",
       "Write who was responsible for any failure on the record, such as codes not enforced or warnings ignored. Give your source."
     ], write:"Disaster… hazard… exposure… vulnerability… documented failures and who was responsible… source…"},
     {t:"Look at your country’s Sendai report", how:[
       "Search for the Sendai Framework Monitor and choose any country.",
       "Find whether it has a national plan to reduce disaster risk (target E). Find what it reports for disaster deaths (target A).",
       "Write one thing that surprised you."
     ], write:"Country… national strategy… deaths reported… what surprised me…"},
     {t:"Rewrite a headline", how:[
       "Find a news headline that uses “natural disaster”.",
       "Rewrite it so that it names the hazard and at least one human factor, if the article gives one."
     ], write:"Original headline… my version… the human factor…"}
    ],
    proof:"Your notes split one disaster into hazard, exposure and vulnerability. They name any documented responsibility, with a source. They also include one country’s Sendai data and one rewritten headline."
   },
   read:[
    {book:"pgeol", where:"Chapter 11 “Earthquakes”, sections 11.4 “The Impacts of Earthquakes” and 11.5 “Forecasting Earthquakes and Minimizing Damage and Casualties”", note:"Read them after this lesson. Section 11.5 discusses building design and planning."}
   ],
   sources:[{t:"Rousseau, J.-J. (1756), Lettre à M. de Voltaire [on Providence and the Lisbon earthquake], 18 August 1756; in Collection complète des œuvres, vol. 12, Geneva, 1782 (Rousseau Online edition)", url:"https://www.rousseauonline.ch/pdf/rousseauonline-0083.pdf"},{t:"Marques, J. O. de A. (2005), The paths of Providence: Voltaire and Rousseau on the Lisbon earthquake, Cadernos de História e Filosofia da Ciência, série 3, 15(1): 33–57", url:"https://unicamp.br/%7ejmarques/pesq/Paths_of_Providence.pdf"},{t:"UNDRR, Terminology: Disaster risk", url:"https://www.undrr.org/terminology/disaster-risk"},{t:"UNDRR, What is the Sendai Framework for Disaster Risk Reduction?", url:"https://www.undrr.org/implementing-sendai-framework/what-sendai-framework"},{t:"Paultre, P., Calais, É., Proulx, J., Prépetit, C. and Ambroise, S. (2013), Damage to engineered structures during the 12 January 2010 Haiti (Léogâne) earthquake, Canadian Journal of Civil Engineering 40: 1–14", url:"https://www.geologie.ens.fr/~ecalais/publications/can-j-civ-eng-2013-paultre.pdf"},{t:"Doocy, S. et al. (2013), Mortality following the Haitian earthquake of 2010: a stratified cluster survey, Population Health Metrics 11: 5", url:"https://doi.org/10.1186/1478-7954-11-5"},{t:"Woo, G. et al. (2024), Turkish earthquake death tolls: lessons from downward counterfactual analysis and informal construction, Frontiers in Earth Science 12: 1376924", url:"https://doi.org/10.3389/feart.2024.1376924"},{t:"Oosterlinck, K., Panizza, U., Weidemaier, M. and Gulati, M. (2022), The odious Haitian independence debt, Journal of Globalization and Development 13(2): 339–378", url:"https://doi.org/10.1515/jgd-2021-0057"},{t:"Hürriyet Daily News (March 22, 2023), Number of arrests over collapsed buildings rises to 298 (news record)", url:"https://hurriyetdailynews.com/number-of-arrests-over-collapsed-buildings-rises-to-298-181778"},{t:"DesRoches, R., Comerio, M., Eberhard, M., Mooney, W. and Rix, G. J. (2011), Overview of the 2010 Haiti earthquake, Earthquake Spectra 27(S1): S1–S21", url:"https://doi.org/10.1193/1.3630129"},{t:"Christian Science Monitor (May 9, 2012), 8 charged with negligence after calling off 2010 Chilean tsunami warning (news record)", url:"https://csmonitor.com/World/Americas/Latin-America-Monitor/2012/0509/8-charged-with-negligence-after-calling-off-2010-Chilean-tsunami-warning"}]
  },
  /* ===================== LESSON 11 · Warnings and preparedness ===================== */
  {id:"e2u6-l11", title:"Early warnings and preparedness", minutes:75,
   hook:{q:"In 1970, a cyclone in what is now Bangladesh killed hundreds of thousands of people. In 2007, Cyclone Sidr, a very strong storm, hit the same coast. About how many people died in 2007?", options:["About 500,000, the same as in 1970","About 140,000","About 4,000","None"], answer:2, reveal:"**About 4,000.** According to a 2012 study in the *Bulletin of the World Health Organization*, deaths fell from about 500,000 in 1970 to 4,234 in 2007. Every death is a loss, but the fall is enormous. The storms did not get weaker. Bangladesh built warnings, shelters and a large network of volunteers. This lesson explains how warning systems work and why they sometimes fail."},
   goals:[
     "Describe the four parts of an early warning system and who leads each one in the UN’s Early Warnings for All initiative",
     "Use evidence from Bangladesh and from WMO reports to explain what warnings achieve",
     "Explain how earthquake early warning works, and work out how many seconds of warning a place can get",
     "Explain why warnings sometimes fail, and who is responsible for each link"
   ],
   learn:[
    {h:"A million people on the move", body:[
      {lead:"In October 1999, a super cyclone struck the coast of Odisha, in eastern India. About 10,000 people died."},
      "Fourteen years later, on October 12, 2013, the very strong Cyclone Phailin struck the same coast.",
      "This time, India’s weather service tracked the storm days ahead. The state government and its disaster agency moved close to a million people to cyclone shelters before it arrived. The death toll was in the dozens, not the thousands.",
      "What had changed? By 2013, Odisha had a state disaster management authority and many cyclone shelters. When Phailin came, the warning chain held. This lesson explains that chain."
    ]},
    {h:"A chain with four links", body:[
      {lead:"A warning is only useful if it reaches people in time and they know what to do."},
      "An [[early-warning-system|early warning system]] is the whole chain that turns a measurement into people acting safely. It includes watching the hazard, forecasting it, knowing the risk, sending warnings and being prepared. The UN usually describes it as four pillars, or links.",
      {fig:'<svg viewBox="0 0 340 340"><defs><marker id="e2u6-l11-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">The early warning chain</text><rect class="d-sage" x="30" y="36" width="280" height="54" rx="10" stroke-width="2"/><text x="170" y="60" text-anchor="middle">1 · Risk knowledge</text><text class="s" x="170" y="78" text-anchor="middle">which hazards, who is exposed (UNDRR)</text><path class="d-ink" d="M170 90L170 106" fill="none" stroke-width="2" marker-end="url(#e2u6-l11-a)"/><rect class="d-lup" x="30" y="110" width="280" height="54" rx="10" stroke-width="2"/><text x="170" y="134" text-anchor="middle">2 · Detection and forecasting</text><text class="s" x="170" y="152" text-anchor="middle">measure and predict the hazard (WMO)</text><path class="d-ink" d="M170 164L170 180" fill="none" stroke-width="2" marker-end="url(#e2u6-l11-a)"/><rect class="d-gold" x="30" y="184" width="280" height="54" rx="10" stroke-width="2"/><text x="170" y="208" text-anchor="middle">3 · Warning communication</text><text class="s" x="170" y="226" text-anchor="middle">reach everyone in time (ITU)</text><path class="d-ink" d="M170 238L170 254" fill="none" stroke-width="2" marker-end="url(#e2u6-l11-a)"/><rect class="d-rose" x="30" y="258" width="280" height="54" rx="10" stroke-width="2"/><text x="170" y="282" text-anchor="middle">4 · Preparedness to respond</text><text class="s" x="170" y="300" text-anchor="middle">plans, shelters, drills (IFRC)</text><text class="s" x="170" y="332" text-anchor="middle">If one link breaks, the warning fails.</text></svg>', alt:"Four boxes in a column, joined by arrows. Box 1 is risk knowledge, led by UNDRR. Box 2 is detection and forecasting, led by the WMO. Box 3 is warning communication, led by the ITU. Box 4 is preparedness to respond, led by the IFRC. A note says that if one link breaks, the warning fails.", cap:"The four pillars of an early warning system, with the UN body or partner that leads each one in the Early Warnings for All initiative."},
      "In March 2022, the UN Secretary-General launched **Early Warnings for All**. Its goal is that everyone on Earth is protected by an early warning system by the end of 2027. UNDRR leads pillar 1 and the WMO leads pillar 2. The International Telecommunication Union (ITU) leads pillar 3. The Red Cross and Red Crescent federation (IFRC) leads pillar 4.",
      "The chain is only as strong as its weakest link. A perfect forecast is useless if the message never reaches a fishing village, or if the village has no safe place to go.",
      "Odisha in 2013 is an example of the links holding together. The risk was known from 1999, the storm was tracked, the warnings reached villages, and there were shelters and plans."
    ]},
    {h:"What the evidence shows", body:[
      "Each year, the WMO and UNDRR report on **multi-hazard** early warning systems around the world. These are systems that cover several hazards at once. According to the WMO’s November 2025 release, countries with more complete early warning systems have disaster death rates **nearly six times lower** than countries with limited systems.",
      "Coverage is growing. In November 2026, the WMO reported that **136 countries**, about 70% of all countries, had multi-hazard early warning systems, up from 119 a year earlier. But the gaps are largest where risk is high. Small island developing states had the lowest reported coverage, and the least developed countries had the least complete systems.",
      {ex:"**1970.** The Bhola cyclone struck the coast of what was then East Pakistan, now Bangladesh. Estimates of the deaths range from about 300,000 to 500,000. There was little warning and almost nowhere to shelter.\n\n**After 1970.** The Bangladesh Red Crescent Society and the government built the **Cyclone Preparedness Programme**. Tens of thousands of trained volunteers spread warnings door to door, by megaphone and with signal flags. The government and partners built concrete cyclone shelters on raised ground, many also used as schools.\n\n**Results.** According to Haque and colleagues (2012), deaths fell to almost 140,000 in the 1991 cyclone and to **4,234** in Cyclone Sidr in 2007.\n\n**What still needed work.** The same study found gaps: too few shelters, often in the wrong places; warnings that did not reach people without a radio or TV; and people who waited to see what would happen, because of past false alarms or fear of losing their property. A warning system has to work for everyone, including the people who are hardest to reach.", label:"Example: Bangladesh’s cyclone warnings"},
      {h:"Odisha: two cyclones"},
      {table:[["", "1999 super cyclone", "Cyclone Phailin, 2013"], ["Deaths in Odisha", "About 10,000", "A few dozen"], ["Preparation", "23 permanent cyclone shelters in six districts", "A state disaster agency, which moved close to a million people to cyclone shelters"]]}
    ]},
    {h:"Seconds of warning: earthquake early warning", body:[
      "Earthquakes can’t be predicted. But once one starts, it can be detected. Lesson 5 explained that fast **P waves** arrive before slower **S waves** and surface waves, which do most of the shaking damage. Sensors near the epicenter detect the P waves. A computer estimates the size and place. Then an alert goes out by phone, radio and television, faster than the shaking travels.",
      {ex:"In the crust, P waves travel at about **6 km per second** and S waves at about **3.5 km per second**. A city is **100 km** from the epicenter.\n\n**P waves arrive after:** 100 ÷ 6 ≈ **16.7 seconds**.\n**S waves arrive after:** 100 ÷ 3.5 ≈ **28.6 seconds**.\n**Gap:** 28.6 − 16.7 ≈ **12 seconds**.\n\nThe system also needs a few seconds to detect and process the earthquake, so the real warning is a little shorter. Places very close to the epicenter may get no warning at all, because the shaking arrives before the alert.", label:"Example: how many seconds?"},
      "A few seconds is enough to act. People can drop to the ground, take cover under a strong table and hold on. Trains can slow down, surgeons can stop an operation, and factory machines and elevators can stop safely. Japan’s Meteorological Agency has sent public earthquake early warnings since 2007. Mexico’s seismic alert system has warned Mexico City since the early 1990s. The ShakeAlert system has sent public alerts on the US West Coast since 2019. Several other countries have systems or are testing them."
    ]},
    {h:"Why warnings fail, and who is responsible", body:[
      "Warnings fail for reasons that can be found and fixed. Each link in the chain has someone responsible for it.",
      {table:[["Failure","Example of the problem","Usually responsible"],["No detection","No sensors or sea-level gauges in an ocean","Governments and regional bodies"],["Message doesn’t arrive","Only in one language, only by phone, or not accessible to people with disabilities","Warning agencies and phone or radio networks"],["Message not trusted","Many past false alarms, or mixed messages from officials","Warning agencies and officials"],["No action ordered","Officials delay evacuation, as at Armero in 1985","Local and national authorities"],["No safe place to go","Too few shelters, or shelters that some people can’t reach","Governments and planners"],["People can’t afford to leave","Fear of losing animals, crops or jobs","Governments, insurers and aid agencies that can plan support in advance"]]},
      "A newer approach, called **anticipatory action**, links forecasts to money that is agreed in advance. When a forecast passes a set level, funds are released before the hazard arrives, so families can move animals, buy food or reach shelter. The IFRC, UN agencies and several governments use this approach.",
      "Warnings can also be slow and long-term. A hazard map or a flood zone map is a warning that lasts for years. It tells planners where not to build schools and hospitals, and tells families what risks a home faces. When governments approve building in mapped danger zones, they are ignoring a warning, even if no siren sounds.",
      "In an emergency, false messages often spread online, such as fake warnings or rumors about the next earthquake. Agencies advise checking any warning with an official source: the national weather service, the disaster agency, or official alerts on phones, radio and TV. It helps to know these sources before an emergency.",
      "Preparedness also happens at home and in communities. Official agencies in many countries advise knowing the local hazards and evacuation routes, having an emergency kit and a family plan, and signing up for official alerts. Schools and workplaces run drills so that people act quickly without having to think.",
      {key:"An early warning system is a chain: risk knowledge, detection, communication and preparedness. Warnings save many lives where every link works, and each link has a responsible institution."}
    ]},
    {h:"Where you’ll see this", body:[
      "Warnings now reach most people through their phones.",
      {table:[["Where", "What it does"], ["Emergency alerts on phones", "Many countries can send a warning to every phone in an area at once. In the European Union, the European Electronic Communications Code required member states to have public warning systems that reach mobile phones by June 2022. In the United States, the system is called Wireless Emergency Alerts."], ["Your phone’s settings", "Most phones have a setting for emergency alerts. It is worth checking that it is switched on."], ["Official sources", "National weather services and disaster agencies post warnings on their websites and official social media accounts. It helps to know them before an emergency."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A good forecast is enough.","The warning must also reach everyone in time, and people need a safe place to go and a plan."],["Earthquake early warning predicts earthquakes.","It detects an earthquake that has already started and warns places before the shaking arrives."],["If people don’t evacuate, it is their own fault.","Often they can’t: no shelter nearby, no transport, fear of losing their living, or a message they didn’t receive or understand."],["Warning systems are only for rich countries.","Bangladesh cut cyclone deaths sharply with volunteers and shelters. The global goal is to cover everyone by 2027."],["False alarms are harmless.","Too many can reduce trust, so agencies work to make warnings accurate and clear."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["early-warning-system","disaster-risk-reduction"]}
    ]}
   ],
   try:[
    {id:"e2u6-l11-x1", after:2, type:"order", q:"Put the four pillars of an early warning system in order, from first to last.", items:[
      {t:"Risk knowledge: know the hazards and who is exposed", why:"You first need to know what to watch for and who is at risk."},
      {t:"Detection and forecasting: measure and predict the hazard", why:"Next, scientists monitor and forecast the hazard."},
      {t:"Warning communication: send clear messages to everyone in time", why:"The forecast is turned into warnings that reach people."},
      {t:"Preparedness: people and authorities act on the warning", why:"Finally, plans, shelters and drills turn warnings into safe action."}
    ]},
    {id:"e2u6-l11-x2", after:3, type:"mcq", q:"The WMO’s 2025 report compared countries with good early warning systems and countries with weak ones. What did it find about disaster death rates?", options:[
      {t:"About the same", why:"The WMO found a large difference, not the same rates."},
      {t:"Nearly six times lower where systems are more complete", ok:true, why:"Right. The WMO reported death rates nearly six times lower in countries with more comprehensive systems."},
      {t:"Higher where systems are more complete, because people trust them too much", why:"The evidence points the other way: complete systems are linked to far lower death rates."},
      {t:"Exactly zero deaths where systems are complete", why:"No system prevents every death. The WMO reported much lower rates, not zero."}
    ]},
    {id:"e2u6-l11-x3", after:4, type:"number", q:"P waves travel at about **6 km/s** and S waves at about **3.5 km/s**. A town is **150 km** from the epicenter. Ignoring processing time, about how many **seconds** after the P waves do the S waves arrive? (Round to the nearest whole second.)", answer:18, tol:0.6, unit:"seconds", why:"P waves: 150 ÷ 6 = 25 s. S waves: 150 ÷ 3.5 ≈ 42.9 s. Gap: 42.9 − 25 ≈ **18 seconds**.", wrongs:[{v:25, tol:0.6, why:"25 s is when the P waves arrive. Subtract that from the S-wave arrival time (about 42.9 s)."},{v:43, tol:0.6, why:"About 43 s is when the S waves arrive. The warning time is the gap: 42.9 − 25."},{v:2.5, tol:0.1, why:"You subtracted the speeds (6 − 3.5). Work out each arrival time first: distance ÷ speed."}]},
    {id:"e2u6-l11-x4", after:6, type:"match", q:"Match each warning failure to the link of the chain where it happens.", pairs:[
      ["There are no tide gauges or ocean sensors in a sea with a subduction zone","Detection and forecasting","Without sensors, the hazard can’t be detected."],
      ["The warning goes out only by text message, in one language","Warning communication","The message doesn’t reach everyone in a form they understand."],
      ["Officials receive the warning but don’t order an evacuation","Preparedness to respond","No action was taken, although the warning arrived."],
      ["No one has mapped which neighborhoods flood","Risk knowledge","Without knowing who is exposed, warnings can’t target them."]
    ]},
    {id:"e2u6-l11-x5", after:6, type:"sort", q:"Bangladesh’s cyclone deaths fell sharply after 1970. Which of these were **part of the reason**, and which were **not**?", buckets:["Part of the reason","Not part of the reason"], items:[
      {t:"Trained volunteers spreading warnings door to door", b:0, why:"The Cyclone Preparedness Programme relies on large numbers of volunteers."},
      {t:"Concrete cyclone shelters on raised ground", b:0, why:"Shelters gave people a safe place to go."},
      {t:"Cyclones in the Bay of Bengal stopped being strong", b:1, why:"Strong cyclones still hit, such as Sidr in 2007. The storms didn’t change; preparation did."},
      {t:"Better forecasts and warnings sent earlier", b:0, why:"Forecasts and earlier warnings gave people time to move."},
      {t:"Everyone moved away from the coast", b:1, why:"Millions of people still live on the coast. They stayed, but became better protected."}
    ]},
    {id:"e2u6-l11-x6", after:6, type:"explain", q:"A city has an excellent weather forecast service, but many people still died in a recent flood. Using the idea of a warning chain, explain what might have gone wrong and who might be responsible.", size:"3–5 sentences", prompt:"A forecast is only one link…", model:"A forecast is only one link in the chain. The warning may not have reached everyone, for example if it went out only by phone or in one language, which is the job of the warning agency. People may not have known where to go, or there may have been too few safe shelters, which is the responsibility of local authorities and planners. Officials may also have delayed ordering an evacuation. To find out, you would check each link and who was in charge of it.", points:["Says the forecast is only one link", "Gives a communication failure", "Gives a preparedness or shelter failure", "Names an institution responsible for a link"]}
   ],
   apply:{
    intro:"These tasks use official alert and preparedness information. Choose any place; you don’t need to share where you live.",
    tasks:[
     {t:"Find an official alert service", how:[
       "Choose a country. Search for its national weather service or its disaster agency.",
       "Find how it sends warnings (phone alerts, an app, radio, sirens) and what its warning levels or colors mean.",
       "Write one way the system tries to reach people who might be missed, such as people who speak other languages or have disabilities."
     ], write:"Country and agency… ways it warns… levels… how it reaches people who might be missed…"},
     {t:"Check the warning chain for one hazard", how:[
       "Choose one hazard and one place, using official sources.",
       "For each of the four pillars, write one thing that exists and one possible weak point.",
       "Name the institution responsible for each pillar there."
     ], write:"Hazard and place… pillar 1… pillar 2… pillar 3… pillar 4… institutions…"},
     {t:"Make a simple preparedness checklist", how:[
       "Read the preparedness advice of one official agency for one hazard.",
       "Write a short checklist in your own words: what to prepare, where to go and how to get alerts.",
       "Keep it private; you don’t need to share it."
     ], write:"Agency… hazard… my checklist…"}
    ],
    proof:"Your notes describe one official alert service. They check one warning chain, pillar by pillar, with the institution in charge of each. They end with a short checklist based on official advice."
   },
   read:[
    {book:"pgeol", where:"Chapter 11 “Earthquakes”, section 11.5 “Forecasting Earthquakes and Minimizing Damage and Casualties”", note:"Read it after this lesson. It covers earthquake early warning and preparedness."}
   ],
   sources:[{t:"Haque, U. et al. (2012), Reduced death rates from cyclones in Bangladesh: what more needs to be done?, Bulletin of the World Health Organization 90(2): 150–156", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3302549"},{t:"Fanchiotti, M., Dash, J., Tompkins, E. and Hutton, C. (2020), The 1999 super cyclone in Odisha, India: a systematic review of documented losses, International Journal of Disaster Risk Reduction (accepted manuscript)", url:"https://eprints.soton.ac.uk/446820/1/IJDRR_2020_375_R1_v2.pdf"},{t:"Patra, M., Tripathy, S. and Jena, I. (2013), Health hazards by sea: cyclones in Odisha, the Supercyclone and the Phailin, Odisha Review (Government of Odisha)", url:"https://magazines.odisha.gov.in/Orissareview/2013/nov/engpdf/31-38.pdf"},{t:"World Meteorological Organization (2026), Early warning protection expands worldwide", url:"https://wmo.int/media/press-release/early-warning-protection-expands-worldwide"},{t:"World Meteorological Organization (2025), Early warning systems reach new heights, but critical gaps jeopardize global progress", url:"https://wmo.int/media/press-release/early-warning-systems-reach-new-heights-critical-gaps-jeopardize-global-progress"},{t:"United Nations, Early Warnings for All", url:"https://www.un.org/en/node/207773"},{t:"Allen, R. M. et al. (2018), Lessons from Mexico’s earthquake early warning system, Eos 99", url:"https://eos.org/features/lessons-from-mexicos-earthquake-early-warning-system"},{t:"Japan Meteorological Agency, Earthquake Early Warnings", url:"https://www.jma.go.jp/jma/en/Activities/eew.html"}]
  },
  /* ===================== LESSON 12 · Climate change as a geographer sees it ===================== */
  {id:"e2u6-l12", title:"Climate change as a geographer sees it", minutes:80,
   hook:{q:"In its 2023 Synthesis Report, how did the IPCC describe the role of human activities in global warming?", options:["“Possibly” the cause","“About as likely as not” the cause","“Likely” the cause","“Unequivocally” the cause"], answer:3, reveal:"**Unequivocally.** The IPCC wrote that human activities, mainly through greenhouse gas emissions, “have unequivocally caused global warming”. That means there is no reasonable doubt. The IPCC uses careful, defined words for certainty, and this lesson teaches you to read them. It then looks at what warming means for the hazards in this unit, and who is responsible."},
   goals:[
     "Explain the greenhouse effect and how human activities have strengthened it",
     "Describe the main observed changes, with their sources and dates, and read the IPCC’s confidence and likelihood language",
     "Explain how climate change is changing the hazards studied in this unit, using IPCC findings",
     "Use measured data to describe who has emitted most, and explain the debate about sharing the duty to act",
     "Tell adaptation from mitigation, and say what Units 7 and 8 cover next"
   ],
   learn:[
    {h:"A speech in the sea", body:[
      {lead:"In November 2021, world leaders met in Glasgow, Scotland, for the UN climate conference COP26."},
      "One of the speeches they watched was filmed far away, in Tuvalu, a Pacific country of small, low-lying islands.",
      "Tuvalu’s foreign minister, Simon Kofe, stood at a lectern with the sea up to his knees and gave his speech.",
      "A year later, in November 2022, he announced that Tuvalu planned to build a digital copy of itself. Its islands, history and culture could then be kept even if the land were lost.",
      "This lesson asks what the evidence says about climate change, what it means for hazards like the ones in this unit, and who is responsible."
    ]},
    {h:"The greenhouse effect", body:[
      {lead:"Lessons 1 to 3 explained climate. This lesson asks how and why it is changing."},
      "Sunlight passes through the atmosphere and warms the Earth’s surface. The warm surface gives off heat as infrared radiation. Some gases in the air, such as water vapor, carbon dioxide (CO2) and methane, absorb part of that heat and send some of it back down. This keeps the lower atmosphere warmer than it would otherwise be. It is called the [[greenhouse-effect|greenhouse effect]].",
      "The natural greenhouse effect is good for life. Without it, the Earth’s average surface temperature would be well below freezing, around −18 °C, instead of about 15 °C.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u6-l12-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">The greenhouse effect</text><circle class="d-gold" cx="40" cy="58" r="22" stroke-width="2"/><text class="s" x="40" y="62" text-anchor="middle">Sun</text><rect class="d-soft" x="6" y="110" width="328" height="70" rx="8" stroke-width="1.5"/><text class="s" x="250" y="128" text-anchor="middle">greenhouse gases</text><text class="s" x="250" y="144" text-anchor="middle">CO2, methane, water vapor</text><path class="d-sage" d="M6 240L334 240L334 270L6 270Z" stroke-width="2"/><text class="s" x="170" y="290" text-anchor="middle">Earth’s surface</text><path class="d-gold" d="M58 76L110 236" fill="none" stroke-width="3" marker-end="url(#e2u6-l12-a)"/><text class="s" x="90" y="196" text-anchor="end">sunlight in</text><path class="d-rose" d="M150 238L180 92" fill="none" stroke-width="2.5" marker-end="url(#e2u6-l12-a)"/><text class="s" x="186" y="84">some heat escapes</text><path class="d-rose" d="M250 238L280 186" fill="none" stroke-width="2.5" marker-end="url(#e2u6-l12-a)"/><path class="d-rose" d="M292 186L316 234" fill="none" stroke-width="2.5" marker-end="url(#e2u6-l12-a)"/><text class="s" x="284" y="172" text-anchor="middle">sent back down</text></svg>', alt:"Sunlight from the Sun passes through a layer of greenhouse gases (carbon dioxide, methane and water vapor) and warms the Earth’s surface. The surface sends heat upward. Some escapes to space, but some is absorbed by the gas layer and sent back down to the surface.", cap:"Greenhouse gases absorb some of the heat the Earth gives off and send part of it back down. More of these gases means more heat kept near the surface."},
      "Since about 1850, people have added large amounts of greenhouse gases, mainly by burning coal, oil and gas, by clearing forests, and through farming and waste, which release methane. The IPCC reports that the CO2 concentration in 2019 was higher than at any time in at least 2 million years. A stronger greenhouse effect keeps more heat near the surface. This human-caused change is called [[climate-change|climate change]], or global warming when the focus is on temperature.",
      {h:"A measurement that never stopped"},
      "In 1958, the US scientist Charles David Keeling began measuring CO2 in the air at an observatory high on Mauna Loa, a volcano in Hawaiʻi. The air there is far from cities and forests, and well mixed. Measurements have continued ever since, by Scripps Institution of Oceanography and by NOAA. The graph of the results is called the **Keeling Curve**.",
      {table:[["Year", "Yearly average CO2 at Mauna Loa (parts per million), from NOAA"], ["1959 (the first full year of measurements)", "About 316"], ["2018", "About 409"], ["2023", "About 421"]]},
      "That is a rise of about 30 percent in 60 years, from 1959 to 2018, and the level is still rising, by about 2.5 ppm a year from 2018 to 2023. The curve also has a small wave each year: plants in the Northern Hemisphere take in CO2 as they grow in summer, and release it in winter."
    ]},
    {h:"What has changed, with sources", body:[
      "The [[ipcc]] (Intergovernmental Panel on Climate Change) does not do its own experiments. It assesses thousands of published studies, and governments approve its summaries line by line. Its Sixth Assessment Synthesis Report (2023) found:",
      {list:[
        "The world was **1.09 °C** warmer in 2011–2020 than in 1850–1900. The IPCC uses 1850–1900 as the starting point, before large-scale industry.",
        "Global average sea level rose by about **0.20 m** between 1901 and 2018.",
        "Climate change caused by people is already affecting many weather and climate extremes **in every region** of the world."
      ]},
      "The WMO reports each year’s figures. It found that **2024** was the warmest year on record, at about **1.55 °C** above the 1850–1900 average, and that **2025** was the second or third warmest, at about 1.44 °C (± 0.13 °C). The eleven years from 2015 to 2025 were the eleven warmest on record. In November 2026, the WMO said 2026 would be one of the four warmest years.",
      {tip:"The Paris Agreement’s 1.5 °C limit is about long-term warming, measured over decades rather than a single year. The Agreement itself does not set an exact number of years. One year above 1.5 °C does not by itself mean the limit has been passed, but each such year shows how close the long-term average is getting."},
      {ex:"The IPCC gives a sea level rise of **0.20 m** from 1901 to 2018. What is the average rise per year, in millimeters?\n\n**Step 1. Change meters to millimeters.** 0.20 m = 200 mm.\n**Step 2. Count the years.** 2018 − 1901 = 117 years.\n**Step 3. Divide.** 200 ÷ 117 ≈ **1.7 mm a year**.\n\nThis is a long-term average. The IPCC also reports that the rate has increased over time, so recent rates are higher than this average.", label:"Example: an average rate"}
    ]},
    {h:"Reading the IPCC’s careful words", body:[
      "The IPCC uses two sets of defined terms. Learning them helps you read its reports, and news about them, accurately.",
      {table:[["Likelihood term","Probability"],["Virtually certain","99–100%"],["Very likely","90–100%"],["Likely","66–100%"],["About as likely as not","33–66%"],["Unlikely","0–33%"],["Very unlikely","0–10%"]]},
      "**Confidence** is a separate scale: very low, low, medium, high and very high. It describes how strong the evidence is and how much experts agree. A finding can be “likely, with medium confidence”, or simply stated “with high confidence”.",
      {ex:"**IPCC finding (2023 Synthesis Report):** tropical cyclones and/or other storms are projected to intensify in some regions, with **medium confidence**.\n\n**Step 1. What is claimed?** That in some regions, future tropical cyclones or other storms will tend to be more intense.\n**Step 2. How sure?** Medium confidence: there is evidence and some agreement, but less than for many other findings.\n**Step 3. How to report it fairly:** “The IPCC expects tropical cyclones or other storms to become more intense in some regions, with medium confidence.”\n\n**Common mistakes:** “Climate change will make every cyclone worse” (too strong), or “Scientists don’t know anything about cyclones” (too weak). Report the finding with its own level of certainty: no doom and no denial.", label:"Example: reporting a finding fairly"}
    ]},
    {h:"What warming means for this unit’s hazards", body:[
      "Climate change does not create new kinds of hazard. It changes how often and how strongly some of the familiar ones happen, and where. The IPCC’s 2023 Synthesis Report found, among other things:",
      {table:[["Hazard","IPCC finding (2023 Synthesis Report)"],["Heat waves","Increases in extreme heat have caused deaths and illness in all regions (very high confidence)"],["Heavy rain and floods","Further warming is projected to make very wet (and very dry) events more intense (high confidence)"],["Droughts with heat","Heat waves and droughts at the same time are projected to become more frequent (high confidence)"],["Tropical cyclones and other storms","Projected to intensify in some regions (medium confidence)"],["Coastal floods","By 2100, sea levels now reached once in 100 years are projected to happen at least once a year at more than half of tide gauges (high confidence)"]]},
      "Earthquakes, volcanoes and tsunamis are driven by the Earth’s interior, so climate change is not a main cause of them. A warmer climate can still raise the risk of some landslides and glacier lake floods in mountains, as ice melts.",
      "Climate change also affects **vulnerability and exposure**. The IPCC estimates that about **3.3 to 3.6 billion people** live in places that are very open to harm from climate change. Lesson 10’s idea applies here too: harm depends on hazard, exposure and vulnerability together. Some people move because of these changes. International Studies, Unit 20 (Why people move) discusses this as {{climate-and-mobility|climate mobility}}."
    ]},
    {h:"Who is responsible?", body:[
      "Responsibility for emissions can be measured, and the record is clear about some things.",
      {list:[
        "**By country, over time.** Our World in Data publishes data from the Global Carbon Project. They show that the United States has emitted more CO2 from fossil fuels and industry since 1750 than any other country. China is second. Today China is the largest annual emitter. Many rich countries emitted for longer, so their share of the total since 1850 is high.",
        "**By person.** The IPCC reports that in 2019 the world averaged **6.9 tonnes** of greenhouse gases (CO2-equivalent) per person. The least developed countries averaged **1.7 tonnes**, and small island developing states 4.6 tonnes. About 35% of the world’s people lived in countries emitting more than 9 tonnes per person.",
        "**By household.** The 10% of households with the highest emissions per person produced **34–45%** of household emissions; the poorest 50% produced 13–15% (IPCC, high confidence).",
        "**By company.** A 2014 study by Richard Heede looked at industrial CO2 and methane emitted from 1751 to 2010. It traced 63 percent of it, nearly two-thirds, to 90 producers of oil, gas, coal and cement: 50 investor-owned companies, 31 state-owned companies and 9 national governments that produced fuel themselves."
      ]},
      "How to **share** the duty to act is debated. One view stresses [[historical-responsibility|historical responsibility]]. Countries and companies that emitted most, and gained most, should cut fastest and pay most. Another view points out that more and more of today’s emissions come from fast-growing economies, so they must cut too. Others argue that the people who buy the products share the blame with the producers. The UN climate treaties try to balance these views with the principle of [[cbdr-rc|common but differentiated responsibilities and respective capabilities]]. International Studies, Unit 17 (Environment and climate governance) explores the negotiations.",
      {warn:"These measures are about decisions and activities: energy systems, companies, policies and what people buy. They are not judgments about any people’s character. They don’t make the people of a country responsible for every choice of their government or industry."}
    ]},
    {h:"Adapting and cutting emissions", body:[
      "Responses come in two kinds. [[climate-mitigation|Mitigation]] means reducing the cause. Examples are cutting emissions by changing energy sources, and protecting forests that store carbon. [[climate-adaptation|Adaptation]] means reducing the harm. Examples are heat action plans, flood defenses, crops that survive drought, early warnings, and moving buildings back from eroding coasts.",
      "Both are geography. Adaptation needs to know local hazards, exposure and vulnerability. Mitigation depends on where energy comes from and how land is used, which Unit 8 explores. The IPCC also finds that adaptation has **limits**: some places, such as low coral islands facing rising seas, may lose land and homes whatever they do. The UN talks call these harms [[loss-and-damage|loss and damage]].",
      "Tuvalu is one of the places this describes. Its plan for a digital copy of the nation, announced in 2022, is a response to the limits of adaptation.",
      "The IPCC is clear that the size of future change depends on choices made now. Every extra tenth of a degree of warming increases the risks. That is a reason for action, not for despair, and it is also a reason not to ignore the evidence."
    ]},
    {h:"Looking back, and looking ahead", body:[
      "This unit has followed the physical Earth from the air to the rocks and back. You learned why climates differ and how to read a climate graph. You saw how moving plates build mountains and cause earthquakes, volcanoes and tsunamis. You saw how water, ice and wind carve the land. You studied storms, floods, droughts and heat. Then you learned the most important idea for people. A hazard becomes a disaster only when it meets exposed and vulnerable people. And decisions about building codes, warnings and emissions have people responsible for them.",
      {table:[["Next","Title","How it connects"],["Unit 7","People: population, cities and movement","Where people live and how cities grow decide who is exposed to hazards."],["Unit 8","Resources, land use and the environment","Water, farming, forests and energy shape vulnerability and emissions."],["International Studies, Unit 17","Environment and climate governance","How countries negotiate climate action and disaster finance."]]},
      {key:"Human activities have unequivocally warmed the climate. Warming is changing heat waves, heavy rain, droughts and coastal floods. Responsibility for emissions can be measured by country, person and company, and how to share the duty to act is debated. Choices made now decide how large future changes will be."}
    ]},
    {h:"Where you’ll see this", body:[
      "Climate data is published openly, and you can follow it yourself.",
      {table:[["Tool", "Who runs it", "What it shows"], ["**The Keeling Curve** website", "Scripps Institution of Oceanography", "The latest CO2 reading from Mauna Loa, and the whole record since 1958"], ["**Climate reports**", "The EU’s Copernicus Climate Change Service", "How warm recent months were around the world, compared with earlier periods"], ["**World Weather Attribution**", "An international group of climate scientists", "Quick studies, after some extreme events, of how much climate change made them more likely or more intense. News reports often cite them."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The greenhouse effect is bad.","The natural effect keeps the Earth livable. The problem is the extra warming from human emissions."],["Scientists are unsure whether humans are causing warming.","The IPCC says human activities have “unequivocally” caused it."],["Climate change causes earthquakes and tsunamis.","Those come from the Earth’s interior. Climate change mainly affects heat, rain, drought, storms and sea level."],["Every extreme event is caused by climate change.","Climate change makes some events more likely or more intense. Attribution studies measure this case by case."],["It is too late, so nothing matters.","Each tenth of a degree matters, and the IPCC finds that choices now decide future risks."],["Every country has emitted about the same.","Contributions differ greatly by country, by person and by company, as measured data show."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["greenhouse-effect","climate-change","climate-mitigation","climate-adaptation","ipcc","historical-responsibility","cbdr-rc","loss-and-damage"]}
    ]}
   ],
   try:[
    {id:"e2u6-l12-x1", after:2, type:"mcq", q:"Which statement about the greenhouse effect is accurate?", options:[
      {t:"It is entirely caused by humans and did not exist before industry", why:"The natural greenhouse effect has always existed and keeps the Earth livable."},
      {t:"It keeps the Earth warmer; human emissions have strengthened it", ok:true, why:"Right. Without it the Earth would be around −18 °C. Extra CO2 and methane strengthen it."},
      {t:"It works by letting more sunlight in through a hole in the atmosphere", why:"That confuses it with the ozone hole. The greenhouse effect is about gases absorbing outgoing heat."},
      {t:"It only affects the poles", why:"It affects the whole planet, although the Arctic is warming faster than the global average."}
    ]},
    {id:"e2u6-l12-x2", after:3, type:"number", q:"Suppose a coastal tide gauge recorded a rise of **0.09 m** over **30 years**. What is the average rise per year, in **millimeters**?", answer:3, tol:0.05, unit:"mm per year", why:"0.09 m = 90 mm. 90 ÷ 30 = **3 mm a year**.", wrongs:[{v:0.003, tol:0.0005, why:"That is the answer in meters per year. Change 0.09 m to 90 mm first."},{v:2700, tol:1, why:"You multiplied 90 × 30. To get a yearly rate, divide by the number of years."},{v:0.3, tol:0.01, why:"Check the conversion: 0.09 m is 90 mm, not 9 mm. 90 ÷ 30 = 3."}]},
    {id:"e2u6-l12-x3", after:4, type:"match", q:"Match each IPCC term to what it means.", pairs:[
      ["Virtually certain","99–100% probability","The highest likelihood term."],
      ["Very likely","90–100% probability","Very high, but less than virtually certain."],
      ["Likely","66–100% probability","More likely than not, by a clear margin."],
      ["Medium confidence","The evidence and agreement are moderate","Confidence describes the strength of evidence, not a probability."]
    ]},
    {id:"e2u6-l12-x4", after:5, type:"sort", q:"According to this lesson, is climate change a **main driver of changes** in each hazard, or **not a main cause**?", buckets:["Main driver of changes","Not a main cause"], items:[
      {t:"Heat waves", b:0, why:"The IPCC finds extreme heat has increased in all regions."},
      {t:"Heavy rain", b:0, why:"The IPCC projects very wet events to become more intense as warming continues."},
      {t:"Earthquakes", b:1, why:"Earthquakes come from plate movement inside the Earth."},
      {t:"Coastal flooding from storm surge", b:0, why:"Rising sea level lets surges reach farther inland."},
      {t:"Volcanic eruptions", b:1, why:"Volcanoes are driven by magma from the Earth’s interior."}
    ]},
    {id:"e2u6-l12-x5", after:6, type:"spot", q:"Tomás wrote this paragraph about responsibility for emissions. Tap each claim that is **inaccurate or unfair**.", ask:"inaccurate or unfair", parts:[
      {t:"The United States has emitted more CO2 since 1750 than any other country.", flag:false, why:"Accurate, according to Global Carbon Project data published by Our World in Data."},
      " ",
      {t:"Today, China is the largest annual emitter.", flag:false, why:"Accurate."},
      " ",
      {t:"Per person, the least developed countries emit far more than the world average.", flag:true, why:"Inaccurate. The IPCC reports 1.7 tonnes per person for them in 2019, against a world average of 6.9."},
      " ",
      {t:"The richest 10% of households produce 34–45% of household emissions.", flag:false, why:"Accurate, according to the IPCC."},
      " ",
      {t:"So the people of high-emitting countries are selfish by nature.", flag:true, why:"Unfair. Responsibility is about the decisions of governments, companies and buyers. It is never about a people’s character."}
    ]},
    {id:"e2u6-l12-x6", after:7, type:"explain", q:"Explain the difference between climate adaptation and mitigation, with one example of each. Then say why both matter for the hazards in this unit.", size:"3–5 sentences", prompt:"Mitigation means…", model:"Mitigation means reducing the cause of climate change, for example cutting emissions by using cleaner energy or protecting forests. Adaptation means reducing the harm, for example a city heat action plan or stronger flood defenses. Both matter because warming is already making heat waves, heavy rain and coastal floods worse, so places must adapt now. But adaptation has limits, so cutting emissions decides how large the future hazards will be.", points:["Defines mitigation with an example", "Defines adaptation with an example", "Links climate change to at least one hazard from the unit", "Mentions the limits of adaptation or why both are needed"]}
   ],
   apply:{
    intro:"These tasks use official reports and public data. Choose any country or region.",
    tasks:[
     {t:"Read one IPCC headline statement", how:[
       "Open the IPCC’s Synthesis Report Summary for Policymakers (2023), section A.",
       "Choose one statement. Copy its confidence or likelihood words exactly.",
       "Rewrite it in plain English, keeping the same level of certainty."
     ], write:"Statement… its confidence words… my plain version…"},
     {t:"Compare emissions in three ways", how:[
       "On Our World in Data’s CO2 pages, choose three countries from different regions.",
       "For each, note annual emissions, emissions per person and cumulative emissions, with the year of the data.",
       "Write how the order of the three countries changes depending on the measure."
     ], write:"Country 1… annual… per person… cumulative… year… Country 2… How the order changes…"},
     {t:"Find an adaptation plan", how:[
       "Search for a national or city climate adaptation plan from any region.",
       "Write which hazards it covers and two actions it proposes.",
       "Write one group of people it says are most vulnerable."
     ], write:"Plan… hazards… two actions… vulnerable group…"}
    ],
    proof:"Your notes show one IPCC statement in plain words, with its certainty kept. They compare three countries in three ways. They list the main points of one adaptation plan."
   },
   read:[
    {book:"ipccsyr", where:"Summary for Policymakers, section A “Current Status and Trends”", note:"Read it after this lesson. Look for the confidence and likelihood words in each statement."},
    {book:"pgeol", where:"Chapter 19 “Climate Change”, sections 19.2 “Anthropogenic Climate Change” and 19.3 “Implications of Climate Change”", note:"A geologist’s view of the evidence and its effects."}
   ],
   sources:[{t:"IPCC (2023), Climate Change 2023: Synthesis Report, Summary for Policymakers, Contribution of Working Groups I, II and III to the Sixth Assessment Report", url:"https://www.ipcc.ch/report/ar6/syr/summary-for-policymakers/"},{t:"Heede, R. (2014), Tracing anthropogenic carbon dioxide and methane emissions to fossil fuel and cement producers, 1854–2010, Climatic Change 122(1): 229–241", url:"https://doi.org/10.1007/s10584-013-0986-y"},{t:"World Meteorological Organization (2026), WMO confirms 2025 was one of warmest years on record", url:"https://wmo.int/media/press-release/wmo-confirms-2025-was-one-of-warmest-years-record"},{t:"World Meteorological Organization (2026), State of the climate in 2026 gives new meaning to phrase “off the charts”", url:"https://wmo.int/media/press-release/state-of-climate-2026-gives-new-meaning-phrase-charts"},{t:"NOAA Global Monitoring Laboratory and Scripps Institution of Oceanography, Mauna Loa CO2 annual mean data", url:"https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_annmean_mlo.txt"},{t:"Ritchie, H. (2019), Who has contributed most to global CO2 emissions?, Our World in Data (Global Carbon Project data)", url:"https://ourworldindata.org/contributed-most-global-co2"},{t:"SBS News (2022), Why Tuvalu is building a digital replica of itself in the metaverse (news record of the COP27 announcement)", url:"https://www.sbs.com.au/news/article/why-tuvalu-is-building-a-digital-replica-of-itself-in-the-metaverse/30ictx9yl"},{t:"Friedlingstein, P., O’Sullivan, M., Jones, M. W. et al. (2025), Global Carbon Budget 2024, Earth System Science Data 17: 965–1039", url:"https://doi.org/10.5194/essd-17-965-2025"},{t:"Mastrandrea, M. D. et al. (2010), Guidance Note for Lead Authors of the IPCC Fifth Assessment Report on Consistent Treatment of Uncertainties, IPCC", url:"https://www.ipcc.ch/site/assets/uploads/2017/08/AR5_Uncertainty_Guidance_Note.pdf"},{t:"World Meteorological Organization (2025), WMO confirms 2024 as warmest year on record at about 1.55°C above pre-industrial level", url:"https://wmo.int/media/press-release/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level"},{t:"Keeling, C. D., Bacastow, R. B., Bainbridge, A. E. et al. (1976), Atmospheric carbon dioxide variations at Mauna Loa Observatory, Hawaii, Tellus 28(6): 538–551", url:"https://doi.org/10.3402/tellusa.v28i6.11322"}]
  }
  ],
  checkpoint:["e2u6-q02","e2u6-q08","e2u6-q14","e2u6-q20","e2u6-q26","e2u6-q32","e2u6-q38","e2u6-q44","e2u6-q50","e2u6-q56","e2u6-q62","e2u6-q68"],
  cpBank:[
   {id:"e2u6-cp01", lesson:"e2u6-l1", level:1, q:"A travel website says: “In Hanoi, February is cool and misty, and summer is hot and very wet.” Is this about weather or climate?", options:[
     {t:"Weather, because it names months", why:"Naming months doesn’t make it weather. It describes what usually happens each year."},
     {t:"Climate: it describes the usual pattern", ok:true, why:"Right. Usual seasonal conditions are climate."},
     {t:"Neither, because it doesn’t give numbers", why:"Climate can be described in words as well as numbers."},
     {t:"Weather, because mist is a weather event that happens on particular mornings", why:"Mist on one day is weather, but “February is cool and misty” describes the usual pattern."}]},
   {id:"e2u6-cp02", lesson:"e2u6-l2", level:2, q:"Two cities are at the same latitude and on the same coast. City P is at sea level and averages 24 °C. City Q is at 1,600 m. Using 6.5 °C per 1,000 m, about what is Q’s average?", options:[
     {t:"About 34.4 °C", why:"That adds the change. Temperature falls with height."},
     {t:"About 17.5 °C", why:"That subtracts only 6.5 °C, the fall for 1,000 m. Q is 1,600 m high."},
     {t:"About 22.4 °C", why:"That subtracts 1.6 °C. Multiply 1.6 by 6.5 first."},
     {t:"About 13.6 °C", ok:true, why:"Right. 1.6 × 6.5 = 10.4; 24 − 10.4 = 13.6 °C."}]},
   {id:"e2u6-cp03", lesson:"e2u6-l3", level:2, q:"A climate graph shows: coldest month −12 °C, warmest month 18 °C, rain mostly in summer, Northern Hemisphere. Which Köppen group and biome fit best?", options:[
     {t:"D, continental, with boreal forest", ok:true, why:"Right. A coldest month far below 0 °C and a warmest above 10 °C is group D."},
     {t:"E, polar, with tundra", why:"Polar needs the warmest month below 10 °C. Here it reaches 18 °C."},
     {t:"A, tropical, with savanna", why:"Tropical needs every month above 18 °C."},
     {t:"C, temperate, with Mediterranean scrub and dry summers", why:"The coldest month is too cold for C, and Mediterranean climates have dry summers."}]},
   {id:"e2u6-cp04", lesson:"e2u6-l4", level:1, q:"A geologist finds a long valley in East Africa where the land is splitting and sinking, with volcanoes nearby. What kind of plate boundary is this?", options:[
     {t:"Transform", why:"Transform boundaries slide sideways, with few volcanoes."},
     {t:"Convergent, between two continents", why:"Continental collision builds high fold mountains, not a sinking valley."},
     {t:"Divergent", ok:true, why:"Right. Plates pulling apart form a rift valley, as in the East African Rift."},
     {t:"Not a boundary; this is a hotspot only", why:"A long splitting valley shows plates pulling apart."}]},
   {id:"e2u6-cp05", lesson:"e2u6-l5", level:2, q:"Earthquake R was magnitude 6.0 and earthquake S was magnitude 8.0. A reporter writes that S was “about a third stronger.” What is the problem?", options:[
     {t:"Nothing: 8 is about a third more than 6", why:"Magnitude is logarithmic. Two steps means about 1,000 times more energy."},
     {t:"The reporter should have used intensity instead of magnitude", why:"Using magnitude is fine; the mistake is treating it as an ordinary scale."},
     {t:"Two steps means about 1,000 times more energy", ok:true, why:"Right. Each step is about 32 times more energy: 32 × 32 ≈ 1,000."},
     {t:"S released less energy, because larger earthquakes are deeper", why:"Higher magnitude means more energy, whatever the depth."}]},
   {id:"e2u6-cp06", lesson:"e2u6-l6", level:2, q:"Hana is planning a school field trip near a snow-capped stratovolcano that is showing unrest. Which hazard should worry the planners most for a riverside campsite 30 km downstream?", options:[
     {t:"Lahars along river valleys", ok:true, why:"Right. Melted snow and ice can create lahars that follow valleys far from the volcano."},
     {t:"Lava flows, because they travel fast and reach far along every valley", why:"Lava is usually slow and rarely reaches 30 km."},
     {t:"Nothing: hazards stop within 10 km", why:"Lahars and ash can travel much farther."},
     {t:"A tsunami from the volcano", why:"An inland volcano does not cause a tsunami on a river campsite."}]},
   {id:"e2u6-cp07", lesson:"e2u6-l7", level:3, q:"An earthquake of magnitude 8.6 strikes under the sea 1,500 km from Coast X and 60 km from Coast Y. Waves travel at about 750 km/h. Which plan is best?", options:[
     {t:"Both coasts wait for official warnings, since there is plenty of time", why:"Coast Y has only a few minutes. Waiting is dangerous there."},
     {t:"Coast Y has more time, because it is closer", why:"Closer coasts get the waves sooner, not later."},
     {t:"Neither needs to act, because a magnitude 8.6 can’t cause a tsunami", why:"Large, shallow undersea earthquakes can cause major tsunamis."},
     {t:"X: official warnings (about 2 h); Y: act at once on the shaking", ok:true, why:"Right. 1,500 ÷ 750 = 2 hours for X; for Y, 60 km means minutes, so shaking is the warning."}]},
   {id:"e2u6-cp08", lesson:"e2u6-l8", level:1, q:"Kofi sees a photo of a curved lake next to a wide, slow river on a flat plain. What is it most likely to be?", options:[
     {t:"A crater lake in an old volcano that has filled with rain over many years", why:"A crater lake is inside a volcano, not beside a slow river on a plain."},
     {t:"An oxbow lake from a cut-off meander", ok:true, why:"Right. Oxbow lakes form in the middle and lower courses of rivers."},
     {t:"A fjord", why:"Fjords are flooded glacial valleys on coasts."},
     {t:"A sinkhole in limestone", why:"Sinkholes are round holes in karst, not curved lakes beside rivers."}]},
   {id:"e2u6-cp09", lesson:"e2u6-l9", level:3, q:"A coastal city faces a forecast cyclone. Officials can do one more thing in the next day. Which choice best uses what this unit teaches about cyclone hazards?", options:[
     {t:"Close the beaches only, since wind is the main danger", why:"Wind is dangerous, but storm surge and flooding have often killed more people."},
     {t:"Move people out of low areas a surge could flood", ok:true, why:"Right. Storm surge has often caused most deaths in strong tropical cyclones."},
     {t:"Wait to see whether the storm becomes a typhoon or a hurricane", why:"The name depends on the ocean, not the danger. Act on the forecast."},
     {t:"Cut down trees in the city to stop them from causing floods", why:"Trees don’t cause floods. Surge and heavy rain do."}]},
   {id:"e2u6-cp10", lesson:"e2u6-l10", level:3, q:"Towns M and N face the same earthquake hazard and have the same population. Town M has strictly enforced building codes; Town N had repeated construction amnesties. A strong earthquake hits both. What does the unit lead you to expect, and why?", options:[
     {t:"Similar losses, because the hazard and exposure are the same", why:"Risk also depends on vulnerability, which differs greatly here."},
     {t:"Higher losses in Town M, because strict codes make people less careful and less ready to leave", why:"There is no evidence for this. Enforced codes reduce losses."},
     {t:"No losses in either, because magnitude decides everything", why:"The same magnitude can cause very different losses, depending on buildings."},
     {t:"More losses in Town N: amnesties left unsafe buildings", ok:true, why:"Right. This combines the risk idea (Lesson 10) with how buildings shape intensity effects (Lesson 5)."}]},
   {id:"e2u6-cp11", lesson:"e2u6-l11", level:2, q:"A volcano observatory issues a correct warning, but the regional government doesn’t order an evacuation, and a lahar reaches a town. Which link failed, and who was responsible?", options:[
     {t:"Preparedness: the officials who had to order evacuation", ok:true, why:"Right. This links the warning chain (Lesson 11) to the Armero case (Lesson 6)."},
     {t:"Detection, so the scientists were responsible", why:"Detection worked: the observatory issued a correct warning."},
     {t:"No link failed, because lahars can’t be warned about", why:"Lahars can be anticipated with monitoring and hazard maps."},
     {t:"Risk knowledge, so the town’s residents were responsible", why:"Residents are not responsible for decisions that officials must take."}]},
   {id:"e2u6-cp12", lesson:"e2u6-l12", level:3, q:"A city has had more deadly heat waves over 30 years. Which explanation best combines climate change with the risk idea?", options:[
     {t:"Only the hazard changed, so nothing else needs checking", why:"Exposure and vulnerability also matter for deaths."},
     {t:"The rise must be random weather, since 30 years is too short to tell", why:"Thirty years is the standard length for describing climate."},
     {t:"More frequent extreme heat, plus exposure and vulnerability", ok:true, why:"Right. The IPCC finds more extreme heat, and Lesson 10 shows harm depends on all three ingredients."},
     {t:"Heat waves aren’t deadly, so the deaths had other causes", why:"Heat waves kill, often unseen at home."}]}
  ],
  codex:[
   {id:"climate-and-climate-zones", title:"Weather, climate and climate zones", aka:["weather","climate","climate normal","lapse rate","rain shadow","Köppen","climate graph","biome","continentality"], tags:["geography","climate"],
    summary:"How weather differs from climate, why climates differ from place to place, and how geographers group and graph them.",
    levels:{
     starter:[
      "**Weather** is the state of the air now: temperature, rain, wind and cloud. **Climate** is the usual pattern over a long time. The World Meteorological Organization (WMO) uses 30-year averages, called **climate normals**. The current standard period is 1991–2020.",
      "Climates differ mainly because the Sun heats the Earth unevenly. Near the equator, sunlight arrives almost straight down. Near the poles, it arrives at a low angle and spreads over a larger area, so it heats each square meter less.",
      "Other controls change the pattern: height (higher is cooler), distance from the sea (coasts are milder), ocean currents, the global pattern of winds, and mountains, which can leave a dry **rain shadow** behind them.",
      {key:"Weather is what you get; climate is what you expect over about 30 years."}
     ],
     builder:[
      "**Six controls.** Latitude sets the energy supply. Altitude lowers temperature by about 6.5 °C per 1,000 m on average (the lapse rate). Distance from the sea controls the annual range (continentality). Warm currents such as the North Atlantic Current warm coasts; cold currents such as the Humboldt and Benguela cool them and help make coastal deserts. Rising air near the equator brings rain; sinking air near 30° north and south makes desert belts. Mountains force air to rise and drop its rain on the windward side.",
      "**Rain shadow, worked.** Air at 20 °C rises: clear air cools about 10 °C per 1,000 m to the cloud base at 1,000 m (10 °C), then cloudy air cools about 6 °C per 1,000 m to a 3,000 m summit (−2 °C). It sinks 3,000 m on the far side, warming 10 °C per 1,000 m, and arrives at 28 °C and dry. These are round classroom rates.",
      "**Köppen groups.** A tropical (every month 18 °C or more); B dry (more possible evaporation than rain); C temperate (coldest month between about 0 or −3 °C and 18 °C); D continental (coldest month below that line, warmest above 10 °C); E polar (warmest month below 10 °C).",
      "**Reading a climate graph.** Check both axes; find the warmest and coldest months; subtract for the annual range; find the wet season; add the twelve rain values for the total. A January peak in temperature means the Southern Hemisphere."
     ],
     pro:[
      "Wladimir Köppen published his first scheme in the 1880s and revised it into the 1930s; Rudolf Geiger continued the work. Its boundaries were drawn to match vegetation, which is why it is still useful for biomes and farming. In 2018, Beck and colleagues published high-resolution Köppen–Geiger maps for 1980–2016 and projections for 2071–2100, showing zones shifting as the climate warms.",
      "Two practical cautions. First, versions differ: the C/D boundary is drawn at 0 °C or −3 °C, and some maps add an H (highland) group that Köppen did not use. Second, normals are moving targets. The WMO now updates the standard period every decade, so a “normal” year in the 1991–2020 series is warmer than one in 1961–1990, which is why the WMO keeps 1961–1990 for long-term climate change monitoring.",
      "Lapse rates vary. The 6.5 °C per 1,000 m figure comes from the standard atmosphere. Dry air rising cools at about 9.8 °C per 1,000 m; saturated air cools more slowly, often 4–7 °C, depending on temperature. Foehn and chinook winds show the result of the difference.",
      "Biome maps show potential vegetation. Land use has changed most temperate grasslands and many forests, so actual land cover differs widely; Unit 8 covers this."
     ]
    },
    related:["climate-change-geography","weather-hazards"],
    read:[{book:"pgeol", where:"Chapter 19 “Climate Change”, section 19.1 “What Makes the Climate Change?”"}],
    sources:[{t:"WMO: Updated 30-year reference period reflects changing climate", url:"https://wmo.int/media/news/updated-30-year-reference-period-reflects-changing-climate"},{t:"NOAA JetStream: Climate zones", url:"https://www.noaa.gov/jetstream/global/climate-zones"}],
    checked:"2026-12"},
   {id:"plate-tectonics-explained", title:"Plate tectonics and plate boundaries", aka:["plates","lithosphere","asthenosphere","subduction","divergent","convergent","transform","Ring of Fire","Wegener"], tags:["geography","geology"],
    summary:"How the Earth’s rigid outer shell is broken into moving plates, and what happens where they meet.",
    levels:{
     starter:[
      "The Earth has a thin rocky **crust**, a thick **mantle** of hot rock that flows very slowly, and a metal **core**, liquid outside and solid inside. The cold, rigid top layer, the **lithosphere**, is broken into about a dozen large **plates** and many smaller ones (one widely used model counts 14 large and 38 small).",
      "Plates move a few centimeters a year, about as fast as fingernails grow. Where they meet, they build mountains and cause most earthquakes and volcanoes.",
      "There are three kinds of boundary. At **divergent** boundaries plates move apart (the Mid-Atlantic Ridge, the East African Rift). At **convergent** boundaries they move together (the Andes, Japan, the Himalaya). At **transform** boundaries they slide past each other (the San Andreas, Alpine and North Anatolian faults).",
      {key:"Moving plates explain where mountains, trenches, earthquakes and volcanoes are."}
     ],
     builder:[
      "**Convergent boundaries come in three kinds.** Ocean under continent: the ocean plate sinks (subduction), making a trench and a volcanic mountain chain, as along western South America. Ocean under ocean: a trench and an arc of volcanic islands, as in the Mariana Islands, Tonga or the Lesser Antilles. Continent against continent: neither sinks easily, so the crust crumples into fold mountains, as in the Himalaya and the Zagros.",
      "**Divergent boundaries** make new crust. Under oceans they form ridges; on land the crust stretches into rift valleys. The Red Sea is a young ocean opening between Africa and Arabia.",
      "**Transform boundaries** neither make nor destroy crust. Friction locks the plates, so stress builds and is released in earthquakes.",
      "**The Ring of Fire.** About 40,000 km of subduction zones around the Pacific hold about 75% of the world’s volcanoes and see about 90% of its earthquakes, according to National Geographic Education.",
      "**Hotspots** such as Hawaiʻi make volcanoes away from boundaries, in a line that ages as the plate moves over the hotspot.",
      "**Worked distance:** 5 cm a year for 1 million years is 5,000,000 cm = 50 km."
     ],
     pro:[
      "Alfred Wegener proposed continental drift in 1912 and in *The Origin of Continents and Oceans* (1915), using matching coastlines, fossils and rock types. Most geologists rejected it because he had no convincing mechanism. Mid-century sea-floor mapping, paleomagnetic stripes symmetric about ridges, and the global pattern of earthquakes led to plate tectonics in the late 1960s. The story is often used in teaching to show how evidence and mechanism together win acceptance.",
      "The drivers of plate motion are still studied. Most geologists now think the pull of cold, dense slabs sinking at subduction zones (slab pull) is the largest force, with ridge push and mantle convection also playing roles.",
      "Knowledge of the interior comes from seismology: S waves do not pass through the liquid outer core, which creates a “shadow zone”. Crust thickness varies from about 5–10 km under oceans to 70 km or more under high mountains.",
      "Plate maps differ in how many small plates and microplates they show, and some boundaries are wide zones rather than single lines. GPS networks now measure plate motion directly, in millimeters per year."
     ]
    },
    related:["earthquakes-and-tsunamis","volcanic-hazards"],
    read:[{book:"pgeol", where:"Chapter 10 “Plate Tectonics”, sections 10.1–10.5"}],
    sources:[{t:"Physical Geology (2nd ed.), Chapter 10: Plate Tectonics", url:"https://opentextbc.ca/physicalgeology2ed/"},{t:"National Geographic Education: Ring of Fire", url:"https://education.nationalgeographic.org/resource/ring-fire/"}],
    checked:"2026-12"},
   {id:"earthquakes-and-tsunamis", title:"Earthquakes and tsunamis", aka:["earthquake","magnitude","moment magnitude","intensity","Mercalli","epicenter","tsunami","seismic waves"], tags:["geography","hazards"],
    summary:"How earthquakes happen and are measured, why magnitude and intensity differ, and how undersea earthquakes cause tsunamis.",
    levels:{
     starter:[
      "An **earthquake** happens when rocks along a fault, stuck by friction, suddenly slip. The stored energy goes out as seismic waves. The start point underground is the focus; the point on the surface above it is the **epicenter**.",
      "**Magnitude** is the size of the earthquake at its source: one number for each earthquake. Each whole step means about 32 times more energy, so a magnitude 7 releases about 1,000 times more than a 5. **Intensity** is how strongly the ground shakes at one place, which changes with distance, depth, soil and buildings.",
      "A **tsunami** is a series of waves caused when an undersea earthquake suddenly lifts or drops the sea floor. In deep water it is fast and low; near the coast it slows and grows tall.",
      {key:"Magnitude is the size of the earthquake; intensity is the shaking where you are."}
     ],
     builder:[
      "**Waves.** P waves arrive first; S waves follow with stronger shaking; surface waves usually do the most damage. The gap between P and S waves is what earthquake early warning systems use.",
      "**Moment magnitude (Mw)** has replaced Richter’s 1935 scale for large earthquakes. It is based on the fault area, the amount of slip and the rock’s stiffness. According to the USGS, each whole step means 10 times more ground motion on a seismometer and about 32 times more energy.",
      "**Intensity scales** differ: Modified Mercalli (I–XII), EMS-98 in Europe (12 levels), and the Japan Meteorological Agency scale (10 levels, 0–7). Soft ground and liquefaction can raise intensity far from the epicenter.",
      "**Largest recorded** (USGS): Chile 1960 (9.5), Alaska 1964 (9.2), Sumatra 2004 (9.1), Japan 2011 (9.1), all at subduction zones.",
      "**Tsunami travel:** time = distance ÷ speed. At about 750 km/h, 2,400 km takes 3.2 hours. Close to the source, waves can arrive in minutes, so people must act on natural signs: strong or long shaking, the sea drawing back, or a roar."
     ],
     pro:[
      "Earthquake prediction (time, place and size) has not been achieved. The USGS says no scientist has ever predicted a major earthquake. What exists is probabilistic forecasting, used in seismic hazard maps and building codes, and operational aftershock forecasts.",
      "The 2004 Indian Ocean tsunami killed or left missing 227,898 people in 14 countries, according to the USGS, partly because the region had no warning system; the UNESCO IOC-coordinated Indian Ocean system was built afterwards. The 2011 Tōhoku tsunami overtopped many seawalls designed for smaller events; Japan’s National Police Agency counted 15,901 dead and 2,519 missing as of March 2026. Japan’s parliamentary investigation commission (2012) called the Fukushima Daiichi accident “manmade”, citing failures by TEPCO and regulators to prepare for a tsunami of that size.",
      "Lessons for planners: design for the largest credible event, not the most recent one; make sure warning messages and evacuation routes work for everyone; and treat estimated wave heights with caution in the first minutes, when data are limited."
     ]
    },
    related:["plate-tectonics-explained","disaster-risk-and-warnings"],
    read:[{book:"pgeol", where:"Chapter 11 “Earthquakes”, sections 11.1–11.5"}],
    sources:[{t:"USGS: Earthquake magnitude, energy release, and shaking intensity", url:"https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity"},{t:"USGS: 10 largest earthquakes ever recorded", url:"https://www.usgs.gov/media/images/10-largest-earthquakes-ever-recorded"},{t:"USGS: Today in earthquake history, December 26 (2004 Sumatra)", url:"https://earthquake.usgs.gov/learn/today/index.php?day=26&month=12"},{t:"Nippon.com (Jiji Press): 2,519 still unaccounted for 15 years after huge quake, tsunami (March 2026)", url:"https://www.nippon.com/en/news/yjj2026030900724"}],
    checked:"2026-12"},
   {id:"volcanic-hazards", title:"Volcanoes and volcanic hazards", aka:["volcano","lahar","pyroclastic flow","stratovolcano","shield volcano","Pinatubo","Armero"], tags:["geography","hazards"],
    summary:"Why volcanoes erupt gently or explosively, the hazards they produce, and what monitoring and warnings can and can’t do.",
    levels:{
     starter:[
      "A **volcano** is an opening where magma, gas and rock come out, and the mountain built around it. Most volcanoes are at plate boundaries; some, like Hawaiʻi’s, are above hotspots.",
      "Runny magma lets gas escape, so lava flows out gently. Sticky magma traps gas until it explodes into ash. **Shield volcanoes** are wide and gentle; **stratovolcanoes** are steep cones that often erupt explosively; **cinder cones** are small and steep.",
      "The deadliest hazards are usually **pyroclastic flows** (fast avalanches of hot gas and rock) and **lahars** (mudflows along valleys), not lava.",
      {key:"Volcanoes often give warning signs. Lives are saved when warnings lead to action."}
     ],
     builder:[
      "**Hazards and reach.** Lava flows are usually slow. Pyroclastic flows are very fast and hot. Ash falls far away, collapses roofs and can stop jet engines (Eyjafjallajökull, 2010). Lahars follow valleys for tens of kilometers. Gases can poison low places. Huge eruptions can cool the climate: after Pinatubo (1991), global temperature fell about 0.5 °C during 1991–1993, according to the USGS.",
      "**Monitoring.** Observatories watch small earthquakes, ground swelling (by GPS and satellite radar) and gas output. They issue alert levels and hazard maps.",
      "**Two cases.** At Pinatubo, PHIVOLCS and the USGS forecast the eruption and tens of thousands were evacuated; the USGS estimates at least 5,000 lives were saved. At Nevado del Ruiz (1985), scientists had warned of lahars, but there was no working evacuation plan and warnings did not reach Armero in time; about 23,000 people there died (USGS).",
      "**Benefits.** Fertile soils and geothermal energy are reasons many people live near volcanoes."
     ],
     pro:[
      "Eruption forecasting is probabilistic. Unrest does not always end in eruption, and false alarms carry costs: lost income, damaged trust and reluctance to evacuate next time. Observatories therefore use staged alert levels and work closely with civil authorities, who hold legal responsibility for evacuation orders.",
      "The Armero case is studied worldwide as a failure of communication and decision-making rather than of science. Investigations pointed to delays and confusion among officials and the lack of an evacuation plan. It helped lead to the USGS–USAID Volcano Disaster Assistance Program, which has supported observatories in many countries.",
      "The Volcanic Explosivity Index (VEI, 0–8) measures eruption size mainly by the volume of material thrown out; each step is roughly ten times larger. It does not measure deaths or damage, which depend on exposure and vulnerability."
     ]
    },
    related:["plate-tectonics-explained","disaster-risk-and-warnings"],
    read:[{book:"pgeol", where:"Chapter 4 “Volcanism”, sections 4.2–4.5"}],
    sources:[{t:"USGS: Volcano Watch: Lessons learned from the Armero, Colombia tragedy", url:"https://www.usgs.gov/center-news/volcano-watch-lessons-learned-armero-colombia-tragedy"},{t:"USGS Fact Sheet 113-97: The cataclysmic 1991 eruption of Mount Pinatubo, Philippines", url:"https://pubs.usgs.gov/fs/1997/fs113-97/"},{t:"Newhall, Hendley and Stauffer, The cataclysmic 1991 eruption of Mount Pinatubo (USGS Fact Sheet 113-97, ReliefWeb copy)", url:"https://reliefweb.int/report/philippines/cataclysmic-1991-eruption-mount-pinatubo-philippines"}],
    checked:"2026-12"},
   {id:"landforms-and-erosion", title:"Weathering, erosion and landforms", aka:["weathering","erosion","deposition","karst","meander","delta","fjord","dunes"], tags:["geography","landforms"],
    summary:"How weathering breaks rock, how rivers, waves, ice and wind move it, and the landforms they leave.",
    levels:{
     starter:[
      "**Weathering** breaks rock where it is. **Erosion** carries the pieces away. **Deposition** drops them somewhere else. Together they shape every landform, while plate movements build the land up.",
      "Mechanical weathering breaks rock into pieces, for example when water freezes in cracks. Chemical weathering changes or dissolves it, for example when slightly acidic rain dissolves limestone into caves and towers (karst).",
      "Rivers cut V-shaped valleys near their source, swing in meanders across floodplains in the middle, and build deltas at the sea. Waves make cliffs, arches and stacks. Glaciers carve U-shaped valleys and fjords. Wind builds dunes, and rare flash floods cut desert valleys.",
      {key:"Weathering breaks, erosion moves, deposition drops."}
     ],
     builder:[
      "**Climate decides the process.** Chemical weathering is fastest where it is hot and wet; freeze-thaw needs frequent freezing and thawing; very dry places weather slowly.",
      "**River courses.** Upper: steep, downcutting, often with waterfalls (though some great falls, such as Victoria Falls and Iguazú, are farther downstream). Middle: meanders erode the outer bank and deposit on the inner bank; floods spread mud on floodplains. Lower: oxbow lakes and deltas (Nile, Mekong, Ganges–Brahmaputra).",
      "**Coasts.** Crack, cave, arch, stack (the Twelve Apostles in Australia). Beaches and spits are depositional. Seawalls and dams change where sand goes.",
      "**Ice and wind.** Glaciers scrape floors and sides into U-shapes and leave moraines. In deserts, dunes form in sand seas such as the Namib and Rub’ al Khali, while wadis and arroyos are cut by flash floods.",
      "**Worked rate:** a cliff retreating 1.5 m a year reaches a road 45 m away in about 30 years, as an average."
     ],
     pro:[
      "Mass wasting (landslides, rockfalls, debris flows) links weathering to hazards. Slope stability depends on rock type, water content, slope angle and vegetation; triggers include heavy rain, earthquakes and road cutting. Physical Geology Chapter 15 covers classification and mitigation.",
      "Human activity now moves more sediment than many natural processes in some regions. Dams trap sand that would have fed deltas and beaches; deltas such as the Mekong and the Nile are losing land partly for this reason, and partly because groundwater pumping makes the land sink. Who decides on dams and sand mining, and who bears the coastal losses, is a geographic and political question explored in Unit 8.",
      "Retreat rates are averages of very uneven events. Coastal planners use probability-based setback lines rather than single dates."
     ]
    },
    related:["climate-and-climate-zones","weather-hazards"],
    read:[{book:"pgeol", where:"Chapter 5 “Weathering and Soil”; Chapter 13 “Streams and Floods”; Chapter 16 “Glaciation”; Chapter 17 “Shorelines”"}],
    sources:[{t:"Physical Geology (2nd ed.), BCcampus", url:"https://opentextbc.ca/physicalgeology2ed/"}],
    checked:"2026-12"},
   {id:"weather-hazards", title:"Tropical cyclones, floods, droughts and heat waves", aka:["hurricane","typhoon","cyclone","storm surge","flood","drought","heat wave","urban heat island"], tags:["geography","hazards"],
    summary:"How weather and water hazards work, and how human choices make them worse or less severe.",
    levels:{
     starter:[
      "A **tropical cyclone** is a large spinning storm over warm seas. According to NOAA, it is called a hurricane in the North Atlantic and northeast Pacific, a typhoon in the northwest Pacific, and a tropical cyclone in the South Pacific and Indian Ocean. Its main hazards are wind, heavy rain and **storm surge**, the sea pushed onto the coast.",
      "**Floods** come from rivers, flash rain, the sea and overloaded city drains. **Droughts** are long periods with too little water. **Heat waves** are days of unusual heat, often with hot nights.",
      "Human choices matter: paving land speeds runoff, building on floodplains puts people in the way, and incomes, prices and aid decide whether a drought becomes a famine.",
      {key:"The storm or drought is the hazard; human choices shape the harm."}
     ],
     builder:[
      "**Cyclones** need warm water (usually at least about 26 °C) and the spin from the Earth’s rotation, so they rarely form on the equator. They spin counterclockwise in the Northern Hemisphere and clockwise in the Southern. Storm surge has often caused most deaths.",
      "**Cases.** Typhoon Haiyan (2013, Philippines): about 6,300 dead, many from storm surge. Cyclone Idai (2019): more than 1,000 dead in Mozambique, Zimbabwe and Malawi. Hurricane Katrina (2005): flood walls in New Orleans failed because of design and construction faults, and the US Army Corps of Engineers accepted responsibility in 2006.",
      "**Floods.** Pakistan 2022: about a third of the country flooded, more than 33 million people affected and about 1,700 killed (UN).",
      "**Droughts.** Meteorological, agricultural and hydrological. The Horn of Africa had five failed rainy seasons in a row from late 2020 (WMO).",
      "**Heat.** Europe 2003: more than 70,000 extra deaths (Robine and colleagues, 2008). Older, isolated and outdoor workers are most at risk; cities are hotter (urban heat island)."
     ],
     pro:[
      "Amartya Sen’s entitlement approach (*Poverty and Famines*, 1981) showed that famines can occur without a fall in total food supply, when groups lose the means to obtain food. Modern famine analysis also stresses conflict, market disruption and blocked humanitarian access.",
      "Accountability in weather disasters often concerns infrastructure and planning: the design and maintenance of levees and drains, land-use permits on floodplains, and heat-health warning systems. Post-event investigations, such as the US Interagency Performance Evaluation Task Force after Katrina, can assign technical responsibility.",
      "Different basins use different intensity scales (Saffir–Simpson in the Atlantic and eastern Pacific; other scales elsewhere), so category numbers are not always comparable across regions. Lesson 12 covers how warming is changing these hazards."
     ]
    },
    related:["disaster-risk-and-warnings","climate-change-geography"],
    read:[{book:"pgeol", where:"Chapter 13 “Streams and Floods”, section 13.5 “Flooding”"}],
    sources:[{t:"NOAA Ocean Service: What is the difference between a hurricane and a typhoon?", url:"https://oceanservice.noaa.gov/facts/cyclone.html"},{t:"UN News: UN continues to support Pakistan flood response (March 2023)", url:"https://news.un.org/en/story/2023/03/1134302"},{t:"WMO: Catastrophic consequences of Horn of Africa drought will continue in 2023", url:"https://wmo.int/node/20883"},{t:"NWS Mobile/Pensacola: Hurricane Katrina, August 2005", url:"https://weather.gov/mob/katrina"},{t:"Robine et al. (2008), Death toll exceeded 70,000 in Europe during the summer of 2003, Comptes Rendus Biologies 331", url:"https://www.sciencedirect.com/science/article/pii/S1631069107003770"}],
    checked:"2026-12"},
   {id:"disaster-risk-and-warnings", title:"Disaster risk, the Sendai Framework and early warnings", aka:["hazard","exposure","vulnerability","disaster risk","Sendai Framework","early warning","Early Warnings for All"], tags:["geography","hazards","policy"],
    summary:"Why the same hazard harms some places far more, how governments agreed to reduce risk, and how warning systems save lives.",
    levels:{
     starter:[
      "A **hazard** is an event that may cause harm. A **disaster** happens when a hazard meets people who are **exposed** (in its path) and **vulnerable** (easily harmed). A simple way to remember it: risk = hazard × exposure × vulnerability, reduced by capacity.",
      "That is why Haiti’s magnitude 7.0 earthquake in 2010 killed far more people than Chile’s much larger 8.8 the same year. Chile had long enforced strict building codes; Haiti had no national code in force and much poverty.",
      "Governments agreed the **Sendai Framework for Disaster Risk Reduction 2015–2030** on March 18, 2015. **Early warning systems** link risk knowledge, forecasting, communication and preparedness.",
      {key:"You can rarely stop a hazard, but you can reduce exposure and vulnerability."}
     ],
     builder:[
      "**UNDRR definitions.** Disaster risk is estimated from hazard, exposure, vulnerability and capacity. Vulnerability comes from physical, social, economic and environmental conditions.",
      "**Responsibility, with evidence.** Türkiye 2023 (magnitudes 7.8 and 7.5): many collapsed buildings did not follow codes, and construction amnesties had let rule-breaking buildings be registered; prosecutors opened cases against builders. The World Bank estimated direct damage in Türkiye at more than US$34 billion.",
      "**Sendai.** Goal: prevent new and reduce existing risk. Seven targets (deaths, people affected, economic loss, damage to services; national and local strategies; international cooperation; early warning and risk information), 38 indicators, four priorities. Voluntary, not a treaty. It replaced the Hyogo Framework (2005–2015).",
      "**Warnings.** Early Warnings for All (launched March 2022) aims to cover everyone by the end of 2027. Pillar leads: UNDRR, WMO, ITU, IFRC. The WMO reported in November 2025 that disaster death rates are nearly six times lower where systems are comprehensive, and in November 2026 that 136 countries (70%) had multi-hazard systems.",
      "**Bangladesh:** cyclone deaths fell from about 500,000 (1970) to 4,234 (2007) with volunteers, shelters and warnings (Haque and colleagues, 2012)."
     ],
     pro:[
      "Many researchers argue there are “no natural disasters”: hazards are natural, but disasters result from social, economic and political conditions. Critics of this framing say it can understate the sheer force of extreme hazards. UNDRR avoids the phrase “natural disaster”.",
      "Vulnerability has deep causes. In Haiti’s case, scholars point to poverty, weak institutions and history, including the indemnity France imposed from 1825; how much each factor explains is debated. Analysts should separate documented, specific failures (an unenforced code, an ignored warning) from broad structural causes, and never attribute vulnerability to the character of a people.",
      "Sendai’s midterm review (2023) found progress on national strategies and early warning but slower progress on economic losses, and funding for prevention still small next to response. Early warning gaps remain largest in small island developing states and least developed countries."
     ]
    },
    related:["earthquakes-and-tsunamis","weather-hazards","climate-change-geography"],
    read:[{book:"pgeol", where:"Chapter 11 “Earthquakes”, section 11.5 “Forecasting Earthquakes and Minimizing Damage and Casualties”"}],
    sources:[{t:"UNDRR: What is the Sendai Framework for Disaster Risk Reduction?", url:"https://www.undrr.org/implementing-sendai-framework/what-sendai-framework"},{t:"UNDRR terminology: Disaster risk", url:"https://www.undrr.org/terminology/disaster-risk"},{t:"WMO: Early warning protection expands worldwide (November 2026)", url:"https://wmo.int/media/press-release/early-warning-protection-expands-worldwide"},{t:"WMO: Early warning systems reach new heights, but critical gaps jeopardize global progress (November 2025)", url:"https://wmo.int/media/press-release/early-warning-systems-reach-new-heights-critical-gaps-jeopardize-global-progress"},{t:"Haque et al. (2012), Reduced death rates from cyclones in Bangladesh, Bulletin of the WHO 90(2)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3302549"},{t:"USGS Today in Earthquake History: January 12 (Haiti 2010) and February 27 (Chile 2010)", url:"https://earthquake.usgs.gov/learn/today/index.php?month=1&day=12"},{t:"Paultre et al. (2013), Damage to engineered structures during the January 12, 2010 Haiti earthquake, Canadian Journal of Civil Engineering 40", url:"https://www.geologie.ens.fr/~ecalais/publications/can-j-civ-eng-2013-paultre.pdf"},{t:"World Bank: Earthquake damage in Türkiye estimated to exceed $34 billion (February 2023)", url:"https://www.worldbank.org/en/news/press-release/2023/02/27/earthquake-damage-in-turkiye-estimated-to-exceed-34-billion-world-bank-disaster-assessment-report"},{t:"Human Rights Watch: Türkiye stonewalling charges for officials over earthquake deaths (March 2024)", url:"https://hrw.org/news/2024/03/27/turkiye-stonewalling-charges-officials-earthquake-deaths"}],
    checked:"2026-12"},
   {id:"climate-change-geography", title:"Climate change as a geographer sees it", aka:["global warming","greenhouse effect","IPCC confidence language","adaptation","mitigation","cumulative emissions"], tags:["geography","climate"],
    summary:"What the evidence shows about warming, how the IPCC expresses certainty, how hazards are changing, and how responsibility is measured.",
    levels:{
     starter:[
      "Greenhouse gases such as carbon dioxide and methane keep the Earth warm enough for life. Since about 1850, burning coal, oil and gas, clearing forests and some farming have added more, strengthening the **greenhouse effect**.",
      "The IPCC’s 2023 Synthesis Report says human activities have “unequivocally” caused global warming: 1.09 °C warmer in 2011–2020 than in 1850–1900. The WMO found 2024 the warmest year on record, at about 1.55 °C.",
      "Warming is making heat extremes more common and heavy rain more intense, and rising seas let storm surges reach farther. It does not cause earthquakes or volcanoes.",
      {key:"Report each finding with its own level of certainty: no doom and no denial."}
     ],
     builder:[
      "**IPCC words.** Likelihood: virtually certain (99–100%), very likely (90–100%), likely (66–100%), about as likely as not (33–66%), unlikely (0–33%), very unlikely (0–10%). Confidence: very low to very high, based on evidence and agreement.",
      "**Selected findings (SYR 2023).** Sea level rose about 0.20 m from 1901 to 2018. Extreme heat has caused deaths and illness in all regions (very high confidence). Very wet and very dry events are projected to intensify (high confidence). Tropical cyclones and/or other storms are projected to intensify in some regions (medium confidence). About 3.3–3.6 billion people live in highly vulnerable contexts.",
      "**Measured contributions.** In 2019 the world averaged 6.9 tonnes CO2-equivalent per person; least developed countries 1.7. The top 10% of households emitted 34–45% of household emissions; the bottom 50% emitted 13–15%. Global Carbon Project data show the United States has the largest cumulative CO2 emissions since 1750, and China the largest annual emissions today.",
      "**Responses.** Mitigation cuts the cause; adaptation reduces harm. Adaptation has limits, which the UN talks address as loss and damage."
     ],
     pro:[
      "Sharing responsibility is debated. Arguments from historical responsibility point to cumulative emissions, which build up in the atmosphere. Arguments from current and future emissions point to fast-growing economies. Arguments about consumption assign emissions to the countries and people that buy goods, as well as those that produce them. Producer-based studies, such as Heede (2014), traced about two-thirds of industrial CO2 and methane from 1751 to 2010 to 90 fossil fuel and cement producers. The UNFCCC principle of common but differentiated responsibilities and respective capabilities is the treaty compromise.",
      "Attribution science estimates how much warming changed the likelihood or intensity of specific events. Results vary by event and region; heat extremes show the clearest signals.",
      "A single year above 1.5 °C is not the same as passing the Paris Agreement’s long-term limit, which refers to warming measured over decades; the Agreement does not set an exact number of years. International Studies, Unit 17 covers the negotiations."
     ]
    },
    related:["climate-and-climate-zones","weather-hazards","disaster-risk-and-warnings"],
    read:[{book:"ipccsyr", where:"Summary for Policymakers, section A “Current Status and Trends”"},{book:"pgeol", where:"Chapter 19 “Climate Change”"}],
    sources:[{t:"IPCC AR6 Synthesis Report: Summary for Policymakers", url:"https://www.ipcc.ch/report/ar6/syr/summary-for-policymakers/"},{t:"WMO: WMO confirms 2025 was one of warmest years on record", url:"https://wmo.int/media/press-release/wmo-confirms-2025-was-one-of-warmest-years-record"},{t:"Our World in Data: Who has contributed most to global CO2 emissions?", url:"https://ourworldindata.org/contributed-most-global-co2"}],
    checked:"2026-12"}
  ],
  terms:[
   {id:"weather", term:"Weather", def:"The state of the air at one place and time: temperature, rain, wind, humidity and cloud.", codex:"climate-and-climate-zones"},
   {id:"climate", term:"Climate", def:"The usual pattern of weather in a place over a long time, usually 30 years, including averages and extremes.", codex:"climate-and-climate-zones"},
   {id:"climate-normal", term:"Climate normal", def:"A 30-year average of a weather measurement, such as the average July temperature. The WMO’s current standard period is 1991–2020.", codex:"climate-and-climate-zones"},
   {id:"climate-anomaly", term:"Anomaly (climate)", def:"How far a measurement is from the normal. A positive anomaly means warmer or wetter than normal; a negative one means cooler or drier.", codex:"climate-and-climate-zones"},
   {id:"lapse-rate", term:"Lapse rate", def:"How fast air temperature falls with height. In the lower atmosphere it averages about 6.5 °C per 1,000 m.", codex:"climate-and-climate-zones"},
   {id:"continentality", term:"Continentality", def:"The effect of distance from the sea: places far inland have hotter summers, colder winters and a larger annual temperature range.", codex:"climate-and-climate-zones"},
   {id:"rain-shadow", term:"Rain shadow", def:"A dry area on the leeward side of mountains, where air that lost its rain rising over them sinks, warms and dries.", codex:"climate-and-climate-zones"},
   {id:"koppen-climate-classification", term:"Köppen climate classification", def:"The most widely used system for grouping climates, with five main groups: A tropical, B dry, C temperate, D continental and E polar.", codex:"climate-and-climate-zones"},
   {id:"climate-graph", term:"Climate graph", def:"A chart of a place’s monthly climate normals, usually with bars for rain and a line for temperature on two axes.", codex:"climate-and-climate-zones"},
   {id:"biome", term:"Biome", def:"A large area with similar plants and animals, shaped mainly by climate, such as tropical rainforest, desert or tundra.", codex:"climate-and-climate-zones"},
   {id:"lithosphere", term:"Lithosphere", def:"The cold, rigid outer layer of the Earth, made of the crust and the top of the mantle. It is broken into tectonic plates.", codex:"plate-tectonics-explained"},
   {id:"asthenosphere", term:"Asthenosphere", def:"The hot, weak layer of the upper mantle below the lithosphere, which flows very slowly and lets the plates move.", codex:"plate-tectonics-explained"},
   {id:"tectonic-plate", term:"Tectonic plate", def:"One of the large, rigid pieces of the lithosphere that move slowly over the asthenosphere, carrying continents and ocean floor.", codex:"plate-tectonics-explained"},
   {id:"plate-tectonics", term:"Plate tectonics", def:"The theory that the Earth’s outer shell is made of moving plates, whose interactions build mountains and cause most earthquakes and volcanoes.", codex:"plate-tectonics-explained"},
   {id:"divergent-boundary", term:"Divergent boundary", def:"A plate boundary where plates move apart and new crust forms, making mid-ocean ridges and rift valleys.", codex:"plate-tectonics-explained"},
   {id:"convergent-boundary", term:"Convergent boundary", def:"A plate boundary where plates move toward each other, making trenches, volcanic chains or fold mountains.", codex:"plate-tectonics-explained"},
   {id:"transform-boundary", term:"Transform boundary", def:"A plate boundary where plates slide past each other sideways, causing earthquakes but few volcanoes.", codex:"plate-tectonics-explained"},
   {id:"subduction", term:"Subduction", def:"The sinking of one plate, usually carrying ocean floor, beneath another into the mantle at a convergent boundary.", codex:"plate-tectonics-explained"},
   {id:"ring-of-fire", term:"Ring of Fire", def:"The chain of trenches, volcanoes and earthquake zones around the edges of the Pacific Ocean, mostly at subduction zones.", codex:"plate-tectonics-explained"},
   {id:"earthquake", term:"Earthquake", def:"Shaking of the ground caused by the sudden slip of rock along a fault, which releases stored energy as seismic waves.", codex:"earthquakes-and-tsunamis"},
   {id:"epicenter", term:"Epicenter", def:"The point on the Earth’s surface directly above the place underground where an earthquake starts (the focus).", codex:"earthquakes-and-tsunamis"},
   {id:"earthquake-magnitude", term:"Magnitude (earthquake)", def:"A single number for the size of an earthquake at its source. Each whole step means about 32 times more energy.", codex:"earthquakes-and-tsunamis"},
   {id:"moment-magnitude", term:"Moment magnitude (Mw)", def:"The magnitude scale seismologists use today, based on the area of the fault that slipped, how far it slipped and the stiffness of the rock.", codex:"earthquakes-and-tsunamis"},
   {id:"seismic-intensity", term:"Intensity (earthquake)", def:"The strength of shaking and its effects at one place, given on scales such as the Modified Mercalli scale (I–XII). It varies from place to place.", codex:"earthquakes-and-tsunamis"},
   {id:"tsunami", term:"Tsunami", def:"A series of ocean waves caused by a sudden movement of a large volume of water, usually by an undersea earthquake.", codex:"earthquakes-and-tsunamis"},
   {id:"volcano", term:"Volcano", def:"An opening in the Earth’s crust where magma, gas and rock fragments erupt, and the hill or mountain built around it.", codex:"volcanic-hazards"},
   {id:"pyroclastic-flow", term:"Pyroclastic flow", def:"A fast-moving avalanche of hot gas, ash and rock that flows down a volcano’s slopes. It is one of the deadliest volcanic hazards.", codex:"volcanic-hazards"},
   {id:"lahar", term:"Lahar", def:"A volcanic mudflow of water, ash and rock that rushes along river valleys and can travel tens of kilometers.", codex:"volcanic-hazards"},
   {id:"weathering", term:"Weathering", def:"The breaking down of rock where it is, by mechanical processes such as freeze-thaw or chemical processes such as dissolving.", codex:"landforms-and-erosion"},
   {id:"erosion", term:"Erosion", def:"The carrying away of weathered material by water, ice, wind or gravity.", codex:"landforms-and-erosion"},
   {id:"tropical-cyclone", term:"Tropical cyclone", def:"A large, spinning storm that forms over warm tropical seas. It is called a hurricane, a typhoon or a cyclone depending on the ocean.", codex:"weather-hazards"},
   {id:"storm-surge", term:"Storm surge", def:"A rise in sea level when a storm’s winds push water onto the coast. It often causes most deaths in strong tropical cyclones.", codex:"weather-hazards"},
   {id:"drought", term:"Drought", def:"A long period with much less water than normal: low rain (meteorological), dry soil (agricultural) or low rivers and reservoirs (hydrological).", codex:"weather-hazards"},
   {id:"heat-wave", term:"Heat wave", def:"A period of several days of unusually hot weather, often with hot nights. It can cause many deaths, especially among older and isolated people.", codex:"weather-hazards"},
   {id:"natural-hazard", term:"Hazard (natural)", def:"A natural process or event that may cause loss of life, injury, damage or disruption. It becomes a disaster only when it meets exposed and vulnerable people.", codex:"disaster-risk-and-warnings"},
   {id:"disaster-risk", term:"Disaster risk", def:"The possible losses of life, health and property in a given period, estimated from hazard, exposure, vulnerability and capacity.", codex:"disaster-risk-and-warnings"},
   {id:"hazard-exposure", term:"Exposure (to hazards)", def:"The people, homes, infrastructure and other assets located where a hazard can reach them.", codex:"disaster-risk-and-warnings"},
   {id:"disaster-vulnerability", term:"Vulnerability (to hazards)", def:"The physical, social, economic and environmental conditions that make people and assets more easily harmed by hazards.", codex:"disaster-risk-and-warnings"},
   {id:"disaster-risk-reduction", term:"Disaster risk reduction", def:"Work to prevent new disaster risk and reduce existing risk, by lowering exposure and vulnerability and building capacity.", codex:"disaster-risk-and-warnings"},
   {id:"sendai-framework", term:"Sendai Framework", def:"The Sendai Framework for Disaster Risk Reduction 2015–2030, adopted by governments on March 18, 2015, with seven global targets and four priorities for action.", codex:"disaster-risk-and-warnings"},
   {id:"early-warning-system", term:"Early warning system", def:"The whole chain that turns hazard monitoring into timely action: risk knowledge, detection and forecasting, communication, and preparedness.", codex:"disaster-risk-and-warnings"},
   {id:"greenhouse-effect", term:"Greenhouse effect", def:"The warming of the lower atmosphere because gases such as water vapor, carbon dioxide and methane absorb heat given off by the Earth.", codex:"climate-change-geography"},
   {id:"climate-change", term:"Climate change", def:"A long-term change in climate. Today it usually means the warming caused mainly by human greenhouse gas emissions since about 1850.", codex:"climate-change-geography"},
   {id:"climate-mitigation", term:"Climate mitigation", def:"Action to reduce the cause of climate change, mainly by cutting greenhouse gas emissions or increasing carbon storage.", codex:"climate-change-geography"},
   {id:"climate-adaptation", term:"Climate adaptation", def:"Action to reduce harm from climate change that is happening or expected, such as heat action plans or flood defenses.", codex:"climate-change-geography"}
  ],
  bank:[
   /* ---- Lesson 1 (e2u6-l1) ---- */
   {id:"e2u6-q01", lesson:"e2u6-l1", level:1, q:"Which sentence describes **climate** rather than weather?", options:[
     {t:"It is foggy in Lima this morning and should clear by lunchtime", why:"One morning in one place is weather."},
     {t:"Lagos usually has a rainy season from about April to October", ok:true, why:"Right. “Usually” and a season describe the long-term pattern."},
     {t:"A thunderstorm hit Nairobi last night", why:"A single storm is a weather event."},
     {t:"Tomorrow will be windy in Reykjavík", why:"A forecast for one day is about weather."}]},
   {id:"e2u6-q02", lesson:"e2u6-l1", level:1, q:"What is the current standard 30-year period the WMO uses for climate normals?", options:[
     {t:"1961–1990", why:"The WMO keeps 1961–1990 for long-term climate change monitoring, but it is not the current standard normal period."},
     {t:"1981–2010", why:"This was the standard until the end of 2020. It has been replaced."},
     {t:"2000–2029", why:"Normals are averages of past observations, so they can’t include future years."},
     {t:"1991–2020", ok:true, why:"Right. The WMO adopted 1991–2020 as the standard period and updates it every ten years."}]},
   {id:"e2u6-q03", lesson:"e2u6-l1", level:2, q:"A city’s normal for October is an average high of 24.0 °C. This October it was 22.5 °C. What was the anomaly?", options:[
     {t:"−1.5 °C", ok:true, why:"Right. 22.5 − 24.0 = −1.5 °C: cooler than normal."},
     {t:"+1.5 °C", why:"The sign is wrong. The month was cooler than normal, so the anomaly is negative."},
     {t:"46.5 °C", why:"That adds the two values. An anomaly is a difference."},
     {t:"−22.5 °C", why:"That is this year’s value with a minus sign. Subtract the normal from this year’s value."}]},
   {id:"e2u6-q04", lesson:"e2u6-l1", level:2, q:"Why is it usually summer in South Africa when it is winter in Mongolia?", options:[
     {t:"South Africa is closer to the Sun all year", why:"The distance difference is tiny. The tilt of the axis decides the seasons."},
     {t:"Ocean currents carry warm summer water from one hemisphere to the other every six months, so the seasons swap places", why:"Currents change local temperatures, but they don’t create the seasons."},
     {t:"The Earth’s tilted axis makes each hemisphere lean toward the Sun at opposite times of year", ok:true, why:"Right. When the Southern Hemisphere leans toward the Sun, the Northern Hemisphere leans away."},
     {t:"Mongolia is in a desert", why:"Being dry doesn’t explain opposite seasons. The axis tilt does."}]},
   {id:"e2u6-q05", lesson:"e2u6-l1", level:3, q:"Ana reads: “Our country had its hottest summer on record, so its climate has definitely changed.” What is the best response, based on this lesson?", options:[
     {t:"She is right: one record summer is enough to prove a change in climate", why:"One summer is weather. Climate change is judged from long-term data."},
     {t:"Record summers have nothing to do with climate, so the data should be ignored", why:"Records are useful evidence, but they need to be seen as part of a long-term pattern."},
     {t:"One summer is not enough; she should compare many years with the long-term normal", ok:true, why:"Right. A change in climate shows up as a pattern over decades, compared with a baseline."},
     {t:"She should only trust data from the hottest region of the country, where the change is clearest", why:"Picking one region would bias the result. Use long-term data from the whole area."}]},
   {id:"e2u6-q06", lesson:"e2u6-l1", level:3, q:"Two places get the same total sunlight in a year, but one is near the equator and one is near the Arctic Circle. Which statement is accurate?", options:[
     {t:"They can’t: low-angle light spreads over more area, so the Arctic gets less per square meter", ok:true, why:"Right. Places at high latitude get less energy per square meter, because the light arrives at a low angle."},
     {t:"The Arctic place receives more energy per square meter because its summer days are very long", why:"Long summer days help, but low-angle light and long winter nights give less energy per square meter over the whole year."},
     {t:"Latitude makes no difference to how much energy a place receives", why:"Latitude is the main control on how much solar energy arrives."},
     {t:"Both are equally warm, because the Sun heats the whole Earth evenly", why:"The Sun heats the Earth unevenly, mainly because of the Earth’s round shape."}]},
   /* ---- Lesson 2 (e2u6-l2) ---- */
   {id:"e2u6-q07", lesson:"e2u6-l2", level:1, q:"What does a **rain shadow** describe?", options:[
     {t:"The shadow a rain cloud casts on the ground", why:"That is an ordinary shadow. A rain shadow is a dry area behind mountains."},
     {t:"A wet area at the foot of the mountains facing the ocean", why:"That is the windward side, which is wet. The rain shadow is on the other side."},
     {t:"A period of the year with no rain anywhere", why:"That is a dry season. A rain shadow is a place, not a time."},
     {t:"The dry side of a mountain range, away from the wind", ok:true, why:"Right. Air drops its rain rising on the windward side and sinks, warm and dry, on the leeward side."}]},
   {id:"e2u6-q08", lesson:"e2u6-l2", level:1, q:"About how much does air temperature fall, on average, for every 1,000 m of height in the lower atmosphere?", options:[
     {t:"About 1 °C", why:"Far too small. The average lapse rate is about 6.5 °C per 1,000 m."},
     {t:"About 6.5 °C", ok:true, why:"Right. This average is called the lapse rate. Real values vary."},
     {t:"About 20 °C", why:"Far too large. That would make most high cities frozen."},
     {t:"It rises, because higher places are closer to the Sun", why:"Temperature usually falls with height. The air is heated mainly from the ground."}]},
   {id:"e2u6-q09", lesson:"e2u6-l2", level:2, q:"A city at sea level averages 26 °C. A mountain town nearby is at 2,000 m. Using 6.5 °C per 1,000 m, what is the town’s likely average?", options:[
     {t:"About 39 °C", why:"That adds the fall. Temperature goes down with height."},
     {t:"About 13 °C", ok:true, why:"Right. 2 × 6.5 = 13 °C cooler; 26 − 13 = 13 °C."},
     {t:"About 19.5 °C", why:"That uses only 1,000 m. The town is 2,000 m high: 2 × 6.5 = 13."},
     {t:"About 24 °C", why:"That subtracts only 2 °C. Use 6.5 °C for each 1,000 m."}]},
   {id:"e2u6-q10", lesson:"e2u6-l2", level:2, q:"Why are many of the world’s great hot deserts found near 30° north and south?", options:[
     {t:"These latitudes are the closest to the Sun all year round", why:"The Sun is highest near the equator, not at 30°. The reason is sinking air."},
     {t:"Cold ocean currents flow past every desert at these latitudes and stop all the clouds from forming over the land", why:"Cold currents help some coastal deserts, but not inland ones like the Sahara."},
     {t:"Mountains block rain from reaching the land at these latitudes", why:"Rain shadows explain some deserts, but the main belt comes from sinking air."},
     {t:"Air that rose at the equator sinks there, warming and drying, so clouds rarely form", ok:true, why:"Right. Sinking air is the main reason for the desert belts."}]},
   {id:"e2u6-q11", lesson:"e2u6-l2", level:3, q:"A mountain range runs north to south, and winds usually blow from the west. Mei notices that a town on its eastern side is much drier than a town on its western side. What is the best explanation?", options:[
     {t:"The eastern town is in a rain shadow: the air dropped its rain rising over the range", ok:true, why:"Right. The western side is windward and wet; the eastern side is leeward and dry."},
     {t:"The eastern town is closer to the sea, so it gets less rain", why:"Being closer to the sea usually brings more moisture, not less. The mountains and wind explain it."},
     {t:"The eastern town is higher, and high places are always dry", why:"Height alone doesn’t make places dry; many high slopes are very wet."},
     {t:"Rain falls only in the morning, when the sun shines on the western side of the range and heats the ground there", why:"Rain is not controlled by which side the morning sun shines on."}]},
   {id:"e2u6-q12", lesson:"e2u6-l2", level:3, q:"Moist air at sea level is 18 °C. It rises over mountains 2,500 m high, and clouds form from 1,000 m. Clear air changes by 10 °C per 1,000 m, and cloudy air cools by 6 °C per 1,000 m. What is its temperature back at sea level on the far side?", options:[
     {t:"About 18 °C, the same as at the start", why:"The air ends warmer, because it cooled more slowly in cloud and warms fast as it sinks."},
     {t:"About −1 °C", why:"That is its temperature at the top. It warms by about 25 °C as it sinks 2,500 m."},
     {t:"About 24 °C", ok:true, why:"Right. 18 − 10 = 8 °C at 1,000 m; 8 − 9 = −1 °C at the top (1,500 m × 6 °C per 1,000 m); −1 + 25 = 24 °C at sea level."},
     {t:"About 43 °C", why:"That adds 25 °C to the start. Work through the cooling on the way up first."}]},
   /* ---- Lesson 3 (e2u6-l3) ---- */
   {id:"e2u6-q13", lesson:"e2u6-l3", level:1, q:"In the Köppen system, what rule defines group A, tropical?", options:[
     {t:"It rains in every month of the year", why:"Some tropical climates, like savanna, have a long dry season. The rule is about temperature."},
     {t:"The warmest month is below 10 °C", why:"That is the rule for group E, polar."},
     {t:"Every month averages 18 °C or warmer", ok:true, why:"Right. Group A is warm in every month."},
     {t:"Evaporation is greater than rainfall", why:"That is the idea behind group B, dry."}]},
   {id:"e2u6-q14", lesson:"e2u6-l3", level:1, q:"On a climate graph, what usually shows the monthly rain?", options:[
     {t:"Bars, read on their own axis in millimeters", ok:true, why:"Right. Rain is usually shown as bars, with its own millimeter scale."},
     {t:"A line, read on the left axis in degrees Celsius", why:"The line usually shows temperature."},
     {t:"Colored dots for each rainy day", why:"Climate graphs show monthly averages, not individual days."},
     {t:"A table under the graph only", why:"Many graphs come with a table, but the rain is drawn as bars."}]},
   {id:"e2u6-q15", lesson:"e2u6-l3", level:2, q:"A climate graph shows the temperature line peaking in January and lowest in July, with every month between 12 °C and 23 °C. What can you say?", options:[
     {t:"It is a Northern Hemisphere place with a tropical climate", why:"A January peak points to the Southern Hemisphere, and 12 °C is too cool for group A."},
     {t:"It is a polar climate, because the temperatures are low", why:"Polar means the warmest month is below 10 °C. Here it reaches 23 °C."},
     {t:"Nothing at all: you always need the rain bars before you can say anything about a climate", why:"The temperature line alone tells you the hemisphere and rules out several groups."},
     {t:"It is a Southern Hemisphere place with a temperate (C) climate", ok:true, why:"Right. Summer in January shows the Southern Hemisphere, and a coldest month of 12 °C fits group C."}]},
   {id:"e2u6-q16", lesson:"e2u6-l3", level:2, q:"Which biome would you expect where summers are hot and dry and winters are mild and wet?", options:[
     {t:"Tundra", why:"Tundra is too cold for trees, with a warmest month below 10 °C."},
     {t:"Mediterranean scrub", ok:true, why:"Right. Plants there survive dry summers, as in central Chile, around the Mediterranean or near Cape Town."},
     {t:"Boreal forest", why:"Boreal forest has long cold winters."},
     {t:"Tropical rainforest", why:"Rainforest needs heat and rain all year."}]},
   {id:"e2u6-q17", lesson:"e2u6-l3", level:3, q:"Kenji’s textbook map puts a city in group C, but a website puts it in group D. The coldest month averages −1.5 °C. What is the most likely reason?", options:[
     {t:"One of them must contain a typing error", why:"Not necessarily. Different versions of Köppen draw the C/D line at 0 °C or at −3 °C."},
     {t:"They use different lines between C and D: 0 °C or −3 °C", ok:true, why:"Right. At −1.5 °C, the city is D with a 0 °C line, but C with a −3 °C line."},
     {t:"The city’s climate changed between the two maps", why:"Possible over decades, but the simplest explanation here is the different C/D line."},
     {t:"Köppen groups depend only on rain, so temperature doesn’t matter", why:"Groups C and D are defined by temperature."}]},
   {id:"e2u6-q18", lesson:"e2u6-l3", level:3, q:"Oluwaseun compares two climate graphs. Graph 1: every month 25–28 °C, rain every month. Graph 2: every month 22–30 °C, almost no rain for six months. Which biomes fit best?", options:[
     {t:"Graph 1 savanna; Graph 2 rainforest, since rain falls there in a few big storms", why:"This is reversed. Rain all year supports rainforest; a long dry season gives savanna."},
     {t:"Both are hot deserts, because they are hot", why:"Deserts are defined by dryness. Graph 1 has rain every month."},
     {t:"Both are temperate forest", why:"Every month is above 18 °C, so both are tropical, not temperate."},
     {t:"Graph 1 rainforest; Graph 2 savanna", ok:true, why:"Right. Both are group A; the long dry season in Graph 2 points to savanna."}]},
   /* ---- Lesson 4 (e2u6-l4) ---- */
   {id:"e2u6-q19", lesson:"e2u6-l4", level:1, q:"What is the **lithosphere**?", options:[
     {t:"The rigid outer layer of crust and upper mantle, broken into plates", ok:true, why:"Right. Plates are pieces of the lithosphere."},
     {t:"The liquid metal layer around the inner core", why:"That is the outer core."},
     {t:"The hot, weak layer of the mantle below the plates, which flows slowly and lets them move", why:"That is the asthenosphere, below the lithosphere."},
     {t:"Only the ocean floor", why:"The lithosphere is under both oceans and continents."}]},
   {id:"e2u6-q20", lesson:"e2u6-l4", level:1, q:"What happens at a **transform** plate boundary?", options:[
     {t:"Plates move apart and new crust forms", why:"That is a divergent boundary."},
     {t:"One plate sinks under another", why:"That is subduction, at a convergent boundary."},
     {t:"Plates slide past each other sideways", ok:true, why:"Right. Examples include the San Andreas, Alpine and North Anatolian faults."},
     {t:"Plates melt together at the boundary and join into one larger plate", why:"Plates don’t melt together at boundaries."}]},
   {id:"e2u6-q21", lesson:"e2u6-l4", level:2, q:"Which pair of features is made where an ocean plate sinks under a continent?", options:[
     {t:"A mid-ocean ridge and a rift valley", why:"Those form where plates move apart."},
     {t:"A long straight fault with no volcanoes", why:"That describes a transform boundary."},
     {t:"A trench and a chain of volcanoes", ok:true, why:"Right. Subduction makes a trench offshore and volcanoes on the continent, as along the Andes."},
     {t:"Wide sand dunes and dry valleys", why:"Those are made by wind and water in deserts, not by plate boundaries."}]},
   {id:"e2u6-q22", lesson:"e2u6-l4", level:2, q:"A plate moves 7 cm a year. About how far does it move in 10 million years?", options:[
     {t:"700 km", ok:true, why:"Right. 7 cm × 10,000,000 = 70,000,000 cm = 700,000 m = 700 km."},
     {t:"70 km", why:"That is the distance for 1 million years. Ten million years is ten times further."},
     {t:"7,000 km", why:"Check the conversions: 100 cm in a meter and 1,000 m in a kilometer."},
     {t:"7 km", why:"That is far too small. 7 cm a year for 10 million years is 700 km."}]},
   {id:"e2u6-q23", lesson:"e2u6-l4", level:3, q:"Lucía finds marine fossils in rocks high in the Zagros Mountains of Iran. Which explanation fits plate tectonics?", options:[
     {t:"The sea level was once thousands of meters higher than today, covering the mountain tops", why:"Sea level has changed, but never by enough to cover high mountains. The rocks themselves were lifted."},
     {t:"Animals carried the fossils up the mountains", why:"The fossils are inside the rock layers, so they formed with the rock."},
     {t:"The Zagros are volcanoes that brought sea floor up from inside the Earth", why:"The Zagros are fold mountains from a collision, not volcanoes."},
     {t:"Sea-floor rocks were lifted as the Arabian and Eurasian plates collided", ok:true, why:"Right. Collision of continents crumples and lifts old sea-floor rocks into fold mountains."}]},
   {id:"e2u6-q24", lesson:"e2u6-l4", level:3, q:"Dmitri reads that Iceland has volcanoes, frequent small earthquakes, and a valley that is slowly widening. Which boundary best explains all three?", options:[
     {t:"A transform boundary, because transform faults always make volcanoes", why:"Transform boundaries have few volcanoes."},
     {t:"A divergent boundary: the Mid-Atlantic Ridge", ok:true, why:"Right. Plates pulling apart cause rifting, earthquakes and volcanoes."},
     {t:"A convergent boundary between two continents", why:"Continental collision makes fold mountains, not a widening valley."},
     {t:"No boundary: Iceland is in the middle of a plate", why:"Iceland is on the Mid-Atlantic Ridge, a plate boundary."}]},
   /* ---- Lesson 5 (e2u6-l5) ---- */
   {id:"e2u6-q25", lesson:"e2u6-l5", level:1, q:"What does **intensity** measure?", options:[
     {t:"The total energy released at the source", why:"That is what magnitude estimates."},
     {t:"The shaking and its effects at one place", ok:true, why:"Right. One earthquake has one magnitude but many intensities."},
     {t:"How deep the focus is", why:"Depth is a separate measurement, though it affects intensity."},
     {t:"How long the aftershocks last", why:"Intensity is about shaking at a place, not the length of aftershocks."}]},
   {id:"e2u6-q26", lesson:"e2u6-l5", level:1, q:"According to the USGS, what is the largest earthquake recorded with instruments?", options:[
     {t:"Alaska, 1964, magnitude 9.2", why:"This is the second largest on the USGS list."},
     {t:"Sumatra, 2004, magnitude 9.1", why:"This is third on the USGS list, tied in size with Japan 2011."},
     {t:"Haiti, 2010, magnitude 7.0", why:"Haiti’s was one of the deadliest, but far from the largest."},
     {t:"Chile, 1960, magnitude 9.5", ok:true, why:"Right. The 1960 earthquake in southern Chile is the largest recorded."}]},
   {id:"e2u6-q27", lesson:"e2u6-l5", level:2, q:"Using about 32 times more energy per whole step, how much more energy does a magnitude 7.5 release than a 6.5?", options:[
     {t:"About 32 times", ok:true, why:"Right. It is one whole step, so about 32 times more energy."},
     {t:"About 2 times", why:"The scale is logarithmic; one step is much more than double."},
     {t:"About 10 times", why:"10 times is the change in ground motion on a seismometer, not energy."},
     {t:"About 1,000 times", why:"That is two steps. 7.5 and 6.5 are one step apart."}]},
   {id:"e2u6-q28", lesson:"e2u6-l5", level:2, q:"Why do surface waves often cause the most damage to buildings?", options:[
     {t:"They arrive first, before people can react", why:"P waves arrive first. Surface waves arrive last."},
     {t:"They are the only waves that travel through rock", why:"P and S waves also travel through rock."},
     {t:"They are usually the largest in amplitude and shake the ground strongly", ok:true, why:"Right. Surface waves usually have larger amplitudes and do more damage."},
     {t:"They travel through the liquid outer core, which makes them much stronger by the time they reach the surface", why:"That is not why. Their large amplitude at the surface is the reason."}]},
   {id:"e2u6-q29", lesson:"e2u6-l5", level:3, q:"After an earthquake, Priya’s town on hard rock reports intensity V, and her cousin’s town, the same distance away on a filled-in lake bed, reports VIII. What best explains the difference?", options:[
     {t:"The two towns felt two different earthquakes with different magnitudes", why:"The question describes one earthquake. Its magnitude is the same for both towns."},
     {t:"Intensity always rises with height above sea level", why:"Height is not the main factor. Soft ground is."},
     {t:"Soft, wet ground can make shaking much stronger than on rock", ok:true, why:"Right. Ground conditions change intensity at the same distance."},
     {t:"Her cousin’s town measured magnitude instead of intensity", why:"Both are intensity values (Roman numerals). The ground made the difference."}]},
   {id:"e2u6-q30", lesson:"e2u6-l5", level:3, q:"A website says an earthquake will hit a city “next month”, based on animal behavior. What does this lesson suggest?", options:[
     {t:"Be skeptical: no one can predict the date; scientists give long-term probabilities", ok:true, why:"Right. The USGS says no scientist has predicted a major earthquake. Long-term forecasts are probabilities."},
     {t:"Trust it, because animals can sense coming earthquakes", why:"Claims about animals predicting earthquakes have not held up in testing."},
     {t:"Leave the city at once to be safe", why:"Acting on an unfounded prediction causes harm. Prepare based on official hazard information instead."},
     {t:"Trust it only if the website also gives a magnitude on the Richter scale and names the exact fault", why:"The scale named has nothing to do with whether a prediction is valid."}]},
   /* ---- Lesson 6 (e2u6-l6) ---- */
   {id:"e2u6-q31", lesson:"e2u6-l6", level:1, q:"What is a **lahar**?", options:[
     {t:"A slow river of runny lava", why:"That is a lava flow."},
     {t:"A cloud of ash high in the sky", why:"That is an ash cloud or plume."},
     {t:"The wide bowl left after the top of a volcano collapses into its emptied magma chamber", why:"That is a caldera."},
     {t:"A volcanic mudflow that follows valleys", ok:true, why:"Right. Lahars can travel tens of kilometers, as at Armero."}]},
   {id:"e2u6-q32", lesson:"e2u6-l6", level:1, q:"Which type of volcano has very wide, gentle slopes built by runny lava?", options:[
     {t:"A stratovolcano", why:"Stratovolcanoes are steep cones of lava and ash."},
     {t:"A shield volcano", ok:true, why:"Right. Mauna Loa in Hawaiʻi is an example."},
     {t:"A small cinder cone of loose fragments", why:"Cinder cones are small and steep."},
     {t:"A caldera", why:"A caldera is a collapse bowl, not a type built by lava flows."}]},
   {id:"e2u6-q33", lesson:"e2u6-l6", level:2, q:"Which sign would volcano scientists most likely treat as a warning that magma is rising?", options:[
     {t:"A long dry season in the region around the volcano, which dries out the crater lake", why:"Weather does not show magma movement."},
     {t:"Small earthquakes and swelling ground", ok:true, why:"Right. Rising magma breaks rock and pushes the ground up."},
     {t:"More tourists visiting the crater", why:"Visitor numbers say nothing about the magma."},
     {t:"The volcano has not erupted for 500 years", why:"Long quiet periods are common. Unrest signs, not quiet years, warn of eruptions."}]},
   {id:"e2u6-q34", lesson:"e2u6-l6", level:2, q:"Why did ash from the 2010 Eyjafjallajökull eruption close much of Europe’s airspace?", options:[
     {t:"The ash made the air too hot for planes to fly", why:"Ash far from the volcano is not hot. The danger is to engines."},
     {t:"Lava flows reached the airports", why:"Lava stayed near the volcano in Iceland."},
     {t:"The eruption caused a tsunami in the Atlantic", why:"It did not. The closures were because of ash."},
     {t:"Ash can damage and stop jet engines", ok:true, why:"Right. Volcanic ash melts inside hot engines and can make them fail."}]},
   {id:"e2u6-q35", lesson:"e2u6-l6", level:3, q:"A town is 40 km from a snow-capped stratovolcano, in a valley that drains from its slopes. Officials say “we’re too far away to worry about eruptions.” Which reply is best?", options:[
     {t:"Lahars travel tens of kilometers along valleys, so plan for them", ok:true, why:"Right. Armero was 45 km away. Distance alone does not make a valley town safe."},
     {t:"They are right, because every volcanic hazard stays within about 10 km of the crater, even in very large eruptions", why:"Lahars and ash travel much farther."},
     {t:"Only lava is a danger, and it moves slowly", why:"Lava is usually slow, but lahars and pyroclastic flows are fast and deadly."},
     {t:"The town should be abandoned at once", why:"Monitoring, hazard maps and plans can reduce risk without abandoning a town."}]},
   {id:"e2u6-q36", lesson:"e2u6-l6", level:3, q:"Which comparison of Pinatubo (1991) and Armero (1985) fits the evidence in this lesson?", options:[
     {t:"Pinatubo was a small eruption, so it was easy to survive", why:"Pinatubo was a very large eruption. Lives were saved by warnings and evacuation."},
     {t:"Scientists failed to notice any signs of unrest at Nevado del Ruiz before the eruption, so no one was warned", why:"The volcano showed unrest, and scientists warned of lahars."},
     {t:"Both had warnings; only at Pinatubo did they lead to evacuation", ok:true, why:"Right. The difference was whether warnings became action."},
     {t:"Both disasters had about the same number of deaths", why:"About 23,000 died at Armero; at Pinatubo, hundreds died and thousands were saved."}]},
   /* ---- Lesson 7 (e2u6-l7) ---- */
   {id:"e2u6-q37", lesson:"e2u6-l7", level:1, q:"What causes most large tsunamis?", options:[
     {t:"Strong winds over the ocean", why:"Wind makes ordinary waves that move only the surface."},
     {t:"Very high tides", why:"Tides have nothing to do with tsunamis."},
     {t:"Undersea earthquakes that lift or drop the sea floor", ok:true, why:"Right. A sudden vertical movement lifts or drops all the water above."},
     {t:"Very heavy rain from tropical storms falling into the sea and raising its level", why:"Rain does not move enough water to make a tsunami."}]},
   {id:"e2u6-q38", lesson:"e2u6-l7", level:1, q:"Why does a tsunami grow taller as it reaches the coast?", options:[
     {t:"It slows in shallow water, so the water piles up", ok:true, why:"Right. Slowing compresses the wave and makes it taller."},
     {t:"The wind pushes it up near land", why:"Tsunamis aren’t driven by wind."},
     {t:"It picks up extra water from rivers and streams as it reaches the coast, so it gets bigger", why:"Rivers add very little water. The shallow sea floor is the cause."},
     {t:"It speeds up in shallow water", why:"It slows down in shallow water. Speed depends on depth."}]},
   {id:"e2u6-q39", lesson:"e2u6-l7", level:2, q:"A tsunami must cross 3,000 km of deep ocean at about 750 km/h. About how long will it take?", options:[
     {t:"About 25 minutes", why:"That treats the speed as if it were per minute. 3,000 ÷ 750 = 4 hours."},
     {t:"About 40 hours", why:"Check the division: 3,000 ÷ 750 = 4."},
     {t:"About 2 hours 15 minutes", why:"That would be the time for about 1,700 km. Divide 3,000 by 750."},
     {t:"About 4 hours", ok:true, why:"Right. 3,000 ÷ 750 = 4 hours."}]},
   {id:"e2u6-q40", lesson:"e2u6-l7", level:2, q:"A tsunami warning has been issued and the first wave has passed with little damage. What should people on the coast do?", options:[
     {t:"Go back to the beach, because the danger is over once the first wave has gone", why:"A tsunami is a series of waves, and later ones can be bigger."},
     {t:"Stay on high ground until officials say it’s safe", ok:true, why:"Right. Waves can keep coming for hours."},
     {t:"Go down to the shore to film the next wave", why:"Watching from the shore puts people in danger."},
     {t:"Move into a basement for shelter", why:"Basements can flood. Go high, not low."}]},
   {id:"e2u6-q41", lesson:"e2u6-l7", level:3, q:"A coastal town is 30 km from a subduction zone. Its plan relies only on official warnings sent by phone. What is the main weakness?", options:[
     {t:"Phones don’t work near the sea", why:"Phones usually work. The problem is time."},
     {t:"Nearby waves can arrive in minutes, before any phone warning", ok:true, why:"Right. Close to the source, shaking itself must be the warning."},
     {t:"Subduction zones never cause tsunamis", why:"Most large tsunamis come from subduction zones."},
     {t:"Official warnings are always wrong, so people should not listen to them at all", why:"They are valuable, but they may come too late for very close earthquakes."}]},
   {id:"e2u6-q42", lesson:"e2u6-l7", level:3, q:"In 2012, a commission set up by Japan’s parliament studied the Fukushima Daiichi nuclear accident. What did it conclude?", options:[
     {t:"It was a natural disaster that no one could have prepared for", why:"The commission rejected this view."},
     {t:"It was caused by the earthquake alone, with no role for the tsunami", why:"The tsunami flooded the plant; that was central to the accident."},
     {t:"Local residents were responsible for not evacuating", why:"The commission focused on the company and the regulators."},
     {t:"It was “manmade”: TEPCO and regulators failed to prepare", ok:true, why:"Right. The commission named failures by the company and the regulators."}]},
   /* ---- Lesson 8 (e2u6-l8) ---- */
   {id:"e2u6-q43", lesson:"e2u6-l8", level:1, q:"What is the difference between **weathering** and **erosion**?", options:[
     {t:"Weathering breaks rock where it is; erosion carries the pieces away", ok:true, why:"Right. Weathering breaks, erosion moves, deposition drops."},
     {t:"Weathering happens only in bad weather; erosion happens only in good weather", why:"Both happen in all weather. They are different processes."},
     {t:"They mean exactly the same thing", why:"They are different steps in the same chain."},
     {t:"Erosion breaks rock; weathering moves it", why:"This is reversed."}]},
   {id:"e2u6-q44", lesson:"e2u6-l8", level:1, q:"Which landform is typical of the **lower course** of a river?", options:[
     {t:"A narrow V-shaped valley", why:"V-shaped valleys are typical of the steep upper course."},
     {t:"A waterfall over hard rock", why:"Waterfalls are typical of the upper course."},
     {t:"A delta at the mouth", ok:true, why:"Right. The slow river drops its load where it meets the sea."},
     {t:"A U-shaped valley", why:"U-shaped valleys are carved by glaciers."}]},
   {id:"e2u6-q45", lesson:"e2u6-l8", level:2, q:"Why does freeze-thaw weathering happen most in places where the temperature often goes above and below 0 °C?", options:[
     {t:"Ice dissolves rock chemically", why:"Freeze-thaw is mechanical. Ice pushes rock apart."},
     {t:"It needs constant freezing all year, with no melting at all, so only polar places get it", why:"It needs repeated freezing and melting."},
     {t:"Water in cracks freezes, expands, melts and repeats", ok:true, why:"Right. Each cycle widens the crack a little more."},
     {t:"Hot sun cracks the ice off the rock", why:"The ice pushes on the rock from inside cracks."}]},
   {id:"e2u6-q46", lesson:"e2u6-l8", level:2, q:"On the outside of a river bend, what usually happens?", options:[
     {t:"Erosion, because the water flows fastest there", ok:true, why:"Right. The fast water cuts into the outer bank."},
     {t:"Deposition, because the water is slowest there", why:"Slow water and deposition are on the inside of the bend."},
     {t:"Nothing changes", why:"Rivers keep changing their bends by erosion and deposition."},
     {t:"Freeze-thaw weathering of the river bed", why:"The process in a bend is erosion by flowing water."}]},
   {id:"e2u6-q47", lesson:"e2u6-l8", level:3, q:"A town builds a long seawall to protect its beach. A few years later, the next beach along the coast is shrinking fast. What is the most likely explanation?", options:[
     {t:"Seawalls attract storms", why:"Seawalls do not change where storms go."},
     {t:"The other beach was made of a different color of sand, which washes away faster than pale sand does", why:"Sand color does not explain faster erosion."},
     {t:"Sea level fell by several meters", why:"Sea level is rising slowly, not falling by meters."},
     {t:"The wall shifted wave energy and blocked sand supply along the coast", ok:true, why:"Right. Seawalls often move the problem along the coast."}]},
   {id:"e2u6-q48", lesson:"e2u6-l8", level:3, q:"Sione sees a steep, dry valley in a desert with rounded stones on its floor and no river today. What most likely carved it?", options:[
     {t:"Wind alone, blowing sand along the valley floor", why:"Wind moves sand and dust, but rounded stones in a channel point to flowing water."},
     {t:"Rare flash floods", ok:true, why:"Right. Wadis and arroyos are cut by occasional flash floods."},
     {t:"A glacier", why:"Glaciers make U-shaped valleys and leave moraines; this is a desert channel."},
     {t:"An earthquake", why:"Earthquakes can break the ground, but they don’t make a channel full of rounded stones."}]},
   /* ---- Lesson 9 (e2u6-l9) ---- */
   {id:"e2u6-q49", lesson:"e2u6-l9", level:1, q:"What is a **storm surge**?", options:[
     {t:"A sudden increase in a storm’s wind speed as it nears land", why:"That is intensification, not a surge."},
     {t:"Sea water pushed onto the coast by a storm’s winds", ok:true, why:"Right. It is often the deadliest part of a tropical cyclone."},
     {t:"Heavy rain falling in a short time", why:"That causes flash floods, but it is not a storm surge."},
     {t:"A wave caused by an earthquake", why:"That is a tsunami."}]},
   {id:"e2u6-q50", lesson:"e2u6-l9", level:1, q:"What is a hurricane called when it forms in the northwest Pacific?", options:[
     {t:"A tornado", why:"Tornadoes are much smaller storms that form over land."},
     {t:"A monsoon", why:"A monsoon is a seasonal change in wind direction, not a storm."},
     {t:"A tsunami", why:"A tsunami is a wave caused by moving the sea floor, not a storm."},
     {t:"A typhoon", ok:true, why:"Right. It is the same kind of storm with a regional name."}]},
   {id:"e2u6-q51", lesson:"e2u6-l9", level:2, q:"Which describes an **agricultural** drought?", options:[
     {t:"Soil is too dry for crops and pasture", ok:true, why:"Right. Agricultural drought is about soil moisture."},
     {t:"Rain has been well below normal for several months in a row", why:"That is a meteorological drought."},
     {t:"Reservoirs and rivers are very low", why:"That is a hydrological drought."},
     {t:"Food prices are high", why:"Prices can rise during droughts, but that is not the definition."}]},
   {id:"e2u6-q52", lesson:"e2u6-l9", level:2, q:"Why are cities often hotter than the countryside around them during a heat wave?", options:[
     {t:"Cities are closer to the Sun", why:"Distance to the Sun is the same."},
     {t:"Cities get more sunlight hours", why:"Sunlight hours are about the same nearby. The materials make the difference."},
     {t:"Concrete and asphalt store heat, and there are fewer trees", ok:true, why:"Right. Cities can stay much hotter, especially at night."},
     {t:"Heat waves happen only in cities, never in the countryside, because cities have more cars and factories", why:"Heat waves affect whole regions, but cities are often hotter."}]},
   {id:"e2u6-q53", lesson:"e2u6-l9", level:3, q:"After a hurricane, a city floods because flood walls collapse before water reaches their tops. An investigation finds design faults. Who does this lesson suggest is responsible?", options:[
     {t:"No one, because hurricanes are natural", why:"The hurricane is natural, but faulty defenses were human decisions."},
     {t:"The residents, for living in the city", why:"This blames victims. The investigation pointed to design and construction faults."},
     {t:"The agency that designed and built the flood walls", ok:true, why:"Right. In 2006 the Corps publicly accepted responsibility for the system’s failure."},
     {t:"Weather forecasters, for not stopping the storm before it reached the coast and the city", why:"Forecasters warn; they can’t stop storms. The faults were in the flood walls."}]},
   {id:"e2u6-q54", lesson:"e2u6-l9", level:3, q:"Two regions face the same drought. One has jobs programs, stable food prices and aid that arrives quickly. Based on Amartya Sen’s work, what would you expect?", options:[
     {t:"Much less hunger in the region where people can still get food", ok:true, why:"Right. Incomes, prices and aid decide whether people can get food."},
     {t:"Famine in both, because drought always causes famine", why:"Sen showed that drought does not always lead to famine."},
     {t:"More hunger in the region with aid, because aid makes people lazy", why:"This blames people’s character and is not supported by Sen’s work."},
     {t:"No difference, because only rainfall matters", why:"People’s means of getting food matter as well as rainfall."}]},
   /* ---- Lesson 10 (e2u6-l10) ---- */
   {id:"e2u6-q55", lesson:"e2u6-l10", level:1, q:"In UNDRR’s terms, what is **exposure**?", options:[
     {t:"How strong and how likely a hazard is", why:"That is the hazard itself."},
     {t:"How easily people and things are harmed", why:"That is vulnerability."},
     {t:"How much money a country spends each year on disaster response and rebuilding", why:"That is part of capacity, not exposure."},
     {t:"People and assets located where a hazard can reach", ok:true, why:"Right. Exposure is what is in harm’s way."}]},
   {id:"e2u6-q56", lesson:"e2u6-l10", level:1, q:"When was the Sendai Framework for Disaster Risk Reduction adopted?", options:[
     {t:"December 12, 2015", why:"That is the date the Paris Agreement was adopted, a different agreement."},
     {t:"March 18, 2015", ok:true, why:"Right. It was adopted in Sendai, Japan, and covers 2015–2030."},
     {t:"January 2005", why:"The earlier Hyogo Framework was adopted in 2005."},
     {t:"March 2022", why:"That is when the UN launched Early Warnings for All."}]},
   {id:"e2u6-q57", lesson:"e2u6-l10", level:2, q:"Which action reduces **vulnerability** rather than exposure?", options:[
     {t:"Moving a school out of a flood zone", why:"Moving things out of harm’s way reduces exposure."},
     {t:"Enforcing building codes on new homes", ok:true, why:"Right. People stay where they are, but their buildings are harmed less easily."},
     {t:"Banning new homes on a floodplain", why:"Keeping people out of the hazard zone reduces exposure."},
     {t:"Counting how many people live near a volcano and putting the number on a map", why:"Counting is useful risk knowledge, but it doesn’t reduce vulnerability by itself."}]},
   {id:"e2u6-q58", lesson:"e2u6-l10", level:2, q:"What did engineers find about many buildings that collapsed in Türkiye’s 2023 earthquakes?", options:[
     {t:"They had all been built exactly to the latest code", why:"Many collapsed buildings did not follow the codes."},
     {t:"They were destroyed by a tsunami", why:"The damage came from shaking, not a tsunami."},
     {t:"They were far from the epicenter and should have survived any earthquake, whatever its size or depth", why:"Distance doesn’t make weak buildings safe. Code compliance was the issue."},
     {t:"Many broke the codes, and amnesties had let them be registered", ok:true, why:"Right. Unenforced codes and amnesties raised vulnerability."}]},
   {id:"e2u6-q59", lesson:"e2u6-l10", level:3, q:"A report says Country Y “suffers disasters because its people are careless.” Which response fits this lesson?", options:[
     {t:"Reject it: look for evidence on conditions and decisions, and who made them", ok:true, why:"Right. Explain disasters by conditions and decisions, with evidence, not by a people’s character."},
     {t:"Agree, because some peoples are more careful than others, and the report says so clearly", why:"This blames a people’s supposed character, which the evidence does not support."},
     {t:"Ignore the report, because disasters are purely natural", why:"Disasters are shaped by human decisions, so responsibility should be examined."},
     {t:"Agree, but only for earthquakes", why:"The claim is unfair for any hazard."}]},
   {id:"e2u6-q60", lesson:"e2u6-l10", level:3, q:"A government wants to show progress under the Sendai Framework. Which plan matches its four priorities best?", options:[
     {t:"Wait for disasters and send more aid afterwards", why:"Sendai’s focus is on preventing and reducing risk, as well as on response."},
     {t:"Build one large seawall and stop there", why:"One project is not a plan across all four priorities."},
     {t:"Know the risk, govern it, invest in safety, and prepare", ok:true, why:"Right. These match the four priorities in order."},
     {t:"Ban all building near rivers and the coast, and move everyone who already lives there", why:"Sendai stresses understanding risk and planning, not a single ban."}]},
   /* ---- Lesson 11 (e2u6-l11) ---- */
   {id:"e2u6-q61", lesson:"e2u6-l11", level:1, q:"In Early Warnings for All, which body leads the pillar on watching and forecasting hazards?", options:[
     {t:"UNDRR", why:"UNDRR leads pillar 1, risk knowledge."},
     {t:"ITU", why:"ITU leads pillar 3, warning communication."},
     {t:"WMO", ok:true, why:"Right. The World Meteorological Organization leads forecasting."},
     {t:"IFRC", why:"IFRC leads pillar 4, preparedness to respond."}]},
   {id:"e2u6-q62", lesson:"e2u6-l11", level:1, q:"How does an earthquake early warning system give people a few seconds’ notice?", options:[
     {t:"It detects P waves and alerts before the stronger waves come", ok:true, why:"Right. Electronic alerts travel faster than seismic waves."},
     {t:"It predicts earthquakes several days before they happen, using small changes in the ground", why:"Earthquakes can’t be predicted. These systems detect an earthquake that has started."},
     {t:"It watches animals for strange behavior", why:"Animal behavior has not proved useful for warnings."},
     {t:"It measures the tides", why:"Tide gauges help tsunami warnings, not earthquake shaking alerts."}]},
   {id:"e2u6-q63", lesson:"e2u6-l11", level:2, q:"In Bangladesh, cyclone deaths fell from about 500,000 in 1970 to 4,234 in 2007, according to Haque and colleagues (2012). Roughly how many times smaller is the 2007 figure?", options:[
     {t:"About 12 times", why:"Check the division: 500,000 ÷ 4,234 is far more than 12."},
     {t:"About 1,200 times", why:"That is ten times too big. 500,000 ÷ 4,234 ≈ 118."},
     {t:"About 4 times", why:"The fall was much larger than that."},
     {t:"About 120 times", ok:true, why:"Right. 500,000 ÷ 4,234 ≈ 118, about 120 times smaller."}]},
   {id:"e2u6-q64", lesson:"e2u6-l11", level:2, q:"What is **anticipatory action**?", options:[
     {t:"Sending aid only after the damage has been counted and the government has asked for help", why:"That is ordinary response, which comes later."},
     {t:"Releasing agreed funds before a forecast hazard arrives", ok:true, why:"Right. Money arrives in time for families to prepare."},
     {t:"Predicting earthquakes from animal behavior", why:"That is not a reliable method, and it is not anticipatory action."},
     {t:"Building seawalls along every coast", why:"That is one kind of protection, not anticipatory action."}]},
   {id:"e2u6-q65", lesson:"e2u6-l11", level:3, q:"A flood warning was sent only by text message in the national language. Afterwards, many older people and migrant workers said they never knew. Which link of the chain failed?", options:[
     {t:"Detection and forecasting", why:"The flood was forecast, since a warning was sent."},
     {t:"Warning communication", ok:true, why:"Right. The message did not reach everyone in a form they could receive and understand."},
     {t:"Risk knowledge only", why:"The main failure was in how the message was sent."},
     {t:"No link failed; those people were responsible", why:"This blames the people the system failed to reach."}]},
   {id:"e2u6-q66", lesson:"e2u6-l11", level:3, q:"A city is 20 km from a likely earthquake source. Its early warning system needs 4 seconds to process an alert. P waves travel at about 6 km/s and S waves at about 3.5 km/s. What can you conclude?", options:[
     {t:"The city gets about 2 seconds of warning, which may still help a little", why:"Check: P arrives after about 3.3 s, S after about 5.7 s. The gap is 2.4 s, but processing takes 4 s."},
     {t:"The city gets about 12 seconds of warning", why:"12 seconds is for a place about 100 km away."},
     {t:"Early warning works best for places closest to the epicenter", why:"The closest places get the least warning, or none."},
     {t:"Maybe no useful warning: processing takes longer than the gap", ok:true, why:"Right. The gap is about 2.4 s, shorter than the 4 s processing time, so strong shaking may arrive first."}]},
   /* ---- Lesson 12 (e2u6-l12) ---- */
   {id:"e2u6-q67", lesson:"e2u6-l12", level:1, q:"How much warmer was 2011–2020 than 1850–1900, according to the IPCC’s 2023 Synthesis Report?", options:[
     {t:"About 1.09 °C", ok:true, why:"Right. With a range of 0.95–1.20 °C."},
     {t:"About 0.1 °C", why:"Far too small. The IPCC gives 1.09 °C."},
     {t:"About 3 °C", why:"That is far more than has been observed so far."},
     {t:"About 1.55 °C", why:"That is the WMO’s figure for the single year 2024, not the 2011–2020 average."}]},
   {id:"e2u6-q68", lesson:"e2u6-l12", level:1, q:"In IPCC language, what probability does **very likely** mean?", options:[
     {t:"99–100%", why:"That is “virtually certain”."},
     {t:"66–100%", why:"That is “likely”."},
     {t:"90–100%", ok:true, why:"Right. “Very likely” means a 90–100% probability, one step below “virtually certain”."},
     {t:"33–66%", why:"That is “about as likely as not”."}]},
   {id:"e2u6-q69", lesson:"e2u6-l12", level:2, q:"Which is an example of climate **adaptation** rather than mitigation?", options:[
     {t:"Replacing coal power stations with solar and wind", why:"That cuts emissions: mitigation."},
     {t:"Protecting a forest so it keeps storing carbon", why:"That limits emissions: mitigation."},
     {t:"A city heat action plan", ok:true, why:"Right. It reduces harm from hotter weather."},
     {t:"Taxing fuel to reduce its use", why:"That aims to cut emissions: mitigation."}]},
   {id:"e2u6-q70", lesson:"e2u6-l12", level:2, q:"A news story says: “Climate change caused last week’s earthquake.” What does this lesson say?", options:[
     {t:"Not supported: earthquakes come from the Earth’s interior", ok:true, why:"Right. Climate change mainly affects heat, rain, drought, storms and sea level."},
     {t:"That is accurate: warming causes most earthquakes", why:"Earthquakes come from plate movement in the Earth’s interior."},
     {t:"That is accurate, with high confidence according to the IPCC’s 2023 Synthesis Report", why:"The IPCC makes no such finding about earthquakes."},
     {t:"No one can know what causes earthquakes", why:"Scientists understand earthquakes well; they can’t predict their timing."}]},
   {id:"e2u6-q71", lesson:"e2u6-l12", level:3, q:"Fatima compares two countries: A has the highest total emissions since 1750 but medium emissions per person today; B has high emissions per person but small total emissions. What does this show?", options:[
     {t:"Only per-person emissions matter, so A has no responsibility", why:"Cumulative emissions matter because CO2 builds up over time."},
     {t:"Only total emissions matter, so B has no responsibility", why:"Per-person emissions also matter for fairness and future cuts."},
     {t:"The people of A are more selfish than the people of B", why:"Measures describe activities and decisions, never a people’s character."},
     {t:"The picture depends on the measure used", ok:true, why:"Right. Each measure answers a different question, which is one reason the sharing of duties is debated."}]},
   {id:"e2u6-q72", lesson:"e2u6-l12", level:3, q:"A friend says: “Climate change is real, so all future storms will be worse, and there is nothing we can do.” Which reply best follows the IPCC?", options:[
     {t:"Agree completely; it is too late to act", why:"The IPCC finds that choices now decide future risk; every tenth of a degree matters."},
     {t:"Some hazards are increasing, and future change depends on choices now", ok:true, why:"Right. Report findings with their confidence: no doom and no denial."},
     {t:"Climate change isn’t real, so storms won’t change", why:"The IPCC says human activities have unequivocally caused warming."},
     {t:"Only tropical cyclones will change; heat waves and heavy rain will stay the same as they always were", why:"The IPCC finds clear changes in heat extremes and heavy rain."}]}
  ]
});

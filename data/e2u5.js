/* Social Science Primers · Unit 5 · Maps, scale and place (Geography primer, Unit 1 of 4) */
ICA.addUnit({
  id:"e2u5", track:"e2", n:5, title:"Maps, scale and place", icon:"🗺️",
  blurb:"Twelve lessons that open the Geography primer. Learn what geographers study and how they describe where things are: latitude and longitude, place, region, site and situation. Then learn to read maps as models. The lessons cover map parts, scale, projections, thematic maps, satellites, GPS and GIS. They end with mental maps, place names, disputed borders, time zones and the International Date Line.",
  goals:[
    "Explain what geography studies, tell physical from human geography, and describe the “where, and why there?” question",
    "Give and read a location with latitude and longitude, and describe a place by its site, its situation and its relative location",
    "Tell formal, functional and perceptual regions apart, and explain why regions are drawn by people",
    "Name the parts of a map, convert map distances with a scale, and tell a large-scale map from a small-scale map",
    "Explain why every flat map distorts the Earth. Compare Mercator, equal-area and compromise projections, and describe the Mercator debate fairly",
    "Read choropleth, dot, proportional symbol and isoline maps, and spot a map that shows counts where it should show rates",
    "Explain satellite images, GPS and GIS in plain words. Read maps critically: who made them, whose names they use, and how they show borders",
    "Work out the time and date in another place using UTC offsets and the International Date Line"
  ],
  read:[
    {book:"hgeog", where:"Chapter 1 “Introduction to Geography”: sections “What Is Geography?”, “Mapping the World”, “Where in the World Am I?”, “How Do I Describe Where I Am?” and “Geographic Data Collection and Analysis”", note:"The free companion textbook for the Geography primer. Chapter 1 is short; read each section after the matching lesson. Its examples are mostly from the United States; the lessons add examples from every region."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What geography studies ===================== */
  {id:"e2u5-l1", title:"What geography studies, and what this primer covers", minutes:70,
   hook:{q:"The word “geography” comes from two ancient Greek words. What did it first mean?", options:["Writing about the Earth","Measuring land","Drawing the stars","Traveling far"], answer:0, reveal:"**Writing about the Earth.** *Geo* means “Earth” and *graphein* means “to write” or “to describe”. The first geographers described lands, coasts and peoples so that others could understand them. Today geographers still describe the Earth, but they also ask why things are where they are. This lesson shows what that means."},
   goals:[
     "Describe geography as the study of where things are on the Earth, and why they are there",
     "Tell physical geography from human geography, and sort real questions into each",
     "Explain the human–environment link with an example",
     "Describe what Units 5 to 8 of this primer cover"
   ],
   learn:[
    {h:"Measuring the Earth with a shadow", body:[
      {lead:"More than 2,200 years ago, a scholar in Alexandria, in Egypt, worked out the size of the whole Earth from a shadow."},
      "His name was Eratosthenes, and he was head of the great library of Alexandria. He is often credited as the first person to use the word *geography* for this kind of study.",
      "According to a later account by the Greek writer Cleomedes, Eratosthenes knew that at noon on the longest day of the year, the sun was directly overhead at Syene, a town to the south (today’s Aswan). At the same moment in Alexandria, a pole cast a short shadow. Its angle was about one fiftieth of a full circle.",
      "So, he reasoned, the distance from Syene to Alexandria must be about one fiftieth of the way around the Earth. That distance was thought to be about 5,000 stadia, so the whole Earth was about 250,000 stadia around.",
      "No one knows exactly how long his stadion was, so we can’t say exactly how close he came. But his method was sound. He compared two places, used a distance and an angle, and answered a question about the whole planet.",
      "Comparing places and asking why they differ is still the geographer’s habit, as this lesson shows."
    ]},
    {h:"Where, and why there?", body:[
      {lead:"Think of a place you know well: a market, a bus stop, a river bank, a hospital."},
      "Why is the market at that crossroads, and not one street away? Why do people build houses on one side of the river but not the other? Why does one town have three hospitals while the next town has none? These are geography questions.",
      "[[geography|**Geography**]] is the study of the Earth’s surface: its land, water, climate, plants and animals, and the people who use it. Its special interest is **location**. Geographers ask where things are, why they are there, and what difference that makes. The companion textbook puts it in one short question: “What is *where*, and why?”",
      "Many subjects study the same things. Economists study markets, biologists study forests, and sociologists study cities. Geographers study them too, but with a **spatial perspective**. “Spatial” means “about space”: about position, distance, pattern and connection. A geographer looking at a market asks how far people travel to it, which roads lead to it, and why it grew at that spot.",
      {key:"Geography asks where things are on the Earth’s surface, why they are there, and how places are connected."}
    ]},
    {h:"Two branches: physical and human geography", body:[
      "Geography has two large branches.",
      "[[physical-geography|**Physical geography**]] studies the natural world: climate and weather, landforms such as mountains and valleys, rivers, coasts, soils, plants and animals. It is close to the natural sciences. A physical geographer might ask why one side of a mountain range is wet and the other side is dry.",
      "[[human-geography|**Human geography**]] studies people and their activities. It asks where people live, how they move and how cities grow. It studies how food is grown and traded, and how languages, religions and borders are spread across space. It is one of the social sciences. A human geographer might ask why young people move from villages to cities, or why some neighborhoods have no shops that sell fresh food.",
      {table:[["Question","Branch"],["Why does Mumbai get most of its rain in a few months?","Physical"],["Why did Lagos grow so fast after 1960?","Human"],["How do glaciers shape valleys?","Physical"],["Where do people in Santiago travel to work?","Human"]]},
      "The line between the two branches is not sharp. Many of the most important questions need both, as the next section shows.",
      {fig:"<svg viewBox='0 0 340 250'><rect class='d-panel' x='6' y='6' width='328' height='238' rx='12' stroke-width='1.5'/><text x='170' y='30' text-anchor='middle'>Geography</text><circle class='d-sage' cx='128' cy='128' r='86' stroke-width='2' fill-opacity='0.5'/><circle class='d-lup' cx='212' cy='128' r='86' stroke-width='2' fill-opacity='0.5'/><text x='88' y='100' text-anchor='middle'>Physical</text><text class='s' x='86' y='122' text-anchor='middle'>climate</text><text class='s' x='86' y='140' text-anchor='middle'>landforms</text><text class='s' x='86' y='158' text-anchor='middle'>rivers, soils</text><text x='252' y='100' text-anchor='middle'>Human</text><text class='s' x='254' y='122' text-anchor='middle'>population</text><text class='s' x='254' y='140' text-anchor='middle'>cities</text><text class='s' x='254' y='158' text-anchor='middle'>trade, culture</text><text class='s' x='170' y='118' text-anchor='middle'>both:</text><text class='s' x='170' y='134' text-anchor='middle'>hazards,</text><text class='s' x='170' y='150' text-anchor='middle'>farming,</text><text class='s' x='170' y='166' text-anchor='middle'>water use</text><text class='s' x='170' y='234' text-anchor='middle'>The overlap is where many big questions are</text></svg>", alt:"Two overlapping circles inside a box labeled Geography. The left circle is physical geography: climate, landforms, rivers and soils. The right circle is human geography: population, cities, trade and culture. The overlap is labeled both, with hazards, farming and water use as examples.", cap:"Physical and human geography overlap. The overlap, where people and the environment affect each other, is where many big questions are."}
    ]},
    {h:"People and the environment", body:[
      "Geographers have always studied how people and their surroundings affect each other. This is often called the [[human-environment-interaction|**human–environment** relationship]]. It runs in both directions.",
      "The environment shapes what people can do. Rain, soil and temperature affect what farmers can grow. Rivers and coasts affect where ports and cities are built. Earthquake zones and flood plains affect how safe a place is.",
      "People also change the environment. They clear forests for farms, build dams on rivers, pave land for cities and burn fuels that change the climate. Some of these changes are small. Others reshape whole regions.",
      {ex:"In the 1960s, planners in the Soviet Union decided to take large amounts of water from two rivers, the Amu Darya and the Syr Darya. The water was used to grow cotton in Central Asia. These two rivers fed the Aral Sea, a large lake between today’s Kazakhstan and Uzbekistan.\n\n**Step 1 (people change the environment):** less river water reached the lake, so it began to shrink.\n**Step 2 (the environment changes people’s lives):** fishing towns were left far from the water, and dust and salt blew from the dry lake bed.\n**Step 3 (a geographer’s questions):** Where did the water go? Who decided, and who paid the costs? Which places gained, and which lost?\n\nOne case needs physical geography (rivers, evaporation, climate) and human geography (planning, farming, jobs, health) together. Unit 8 looks at water use in more depth.", label:"Example: the shrinking Aral Sea"},
      "Notice step 3. Geographers do not only describe what happened. They also ask **who decided** and **who was affected**. When the record shows who made a decision, as it does here, a geographer names them.",
      {h:"The Aral Sea after the split"},
      "The story did not end with the shrinking. Between 1987 and 1989 the lake split into a smaller northern part and a larger southern part. From 2003 to 2005, the government of Kazakhstan built the Kokaral dike, a 13-km earthen dam, with funding from the World Bank. It holds the water of the Syr Darya in the northern part.",
      {table:[["","Northern part (Kazakhstan)","Southern part"],["Main river","Syr Darya","Amu Darya"],["After 2005","The water rose, and fish and fishing came back.","It kept shrinking. NASA satellite images showed that its eastern basin had dried up almost completely by 2014."]]},
      "So a government decision changed the lake again, this time to save part of it. Geographers ask the same questions about the dike as about the cotton fields: who decided, which places gained, and which did not?"
    ]},
    {h:"Thinking spatially: patterns and connections", body:[
      "Geographers look for **patterns**: how things are spread across space. Are the shops in a town clustered in one street, or scattered? Are the people who get a disease grouped near one water source? A pattern on a map is often the first clue to a cause.",
      "They also look for **connections** between places. A storm in one ocean changes the price of rice in another country. A new road can bring customers to one village and take them away from the next. Money that workers send home links a city in the Gulf to a village in Kerala or the Philippines.",
      "Finally, geographers pay attention to **scale**: the size of the area they study. A question can be asked about one street, one city, one country or the whole world, and the answer may change with the scale. Lesson 6 explains this.",
      "Eratosthenes, in the opening, worked at the largest scale of all, the whole Earth. But he started from a shadow in one town.",
      {ex:"Take a cup of tea, drunk anywhere in the world.\n\n**Where?** Much of the world’s tea is grown in a few countries, such as China, India, Kenya and Sri Lanka.\n**Why there?** Tea grows best with warm temperatures, plenty of rain through the year and soil that drains well, often on hillsides. Physical geography explains part of the pattern.\n**What else?** History and trade matter too. In India, Sri Lanka and Kenya, large tea estates were set up under British colonial rule to supply markets far away. Human geography explains the rest.\n**Connections:** the tea travels by road and ship to buyers on other continents, so a drought in one growing region can change prices in many countries.", label:"Example: one cup of tea, three geography questions"},
      {h:"Your turn 1"},
      "Pick one thing in your daily life, such as the food you ate today or the phone you use. In your notes, write one *where* question and one *why there* question about it."
    ]},
    {h:"What Units 5 to 8 cover", body:[
      "**A note on Your turn 1.** Good questions often start with “Where does it come from?” and then “Why is it made or grown there, and not somewhere else?” The second question is the geographer’s question.",
      "This unit is the first of four in the Geography primer. It gives you the tools that the other three use. These are location, place and region; maps, scale and projections; thematic maps, satellites and GIS; place names and borders; and time zones.",
      {table:[["Unit","Title","Main questions"],["5","Maps, scale and place","How do we describe where things are, and how do maps show it?"],["6","Climate, landforms and natural hazards","Why do climates differ? How do earthquakes, volcanoes and storms happen, and why do they harm some places more?"],["7","People: population, cities and movement","How many people live where, how populations change, and how cities grow"],["8","Resources, land use and the environment","Where water, land, forests and energy are, who uses them, and who bears the costs"]]},
      "You don’t need any math beyond percentages and simple multiplication. Every calculation is shown step by step. You don’t need to know any country’s geography before you start: examples come from every region, and each one is explained.",
      "Geography connects to the other primers in this track. Sociology (Units 1–4) studies groups and inequality; geography asks where they are. International Relations (Units 21–24) studies states and borders; geography asks how those borders were drawn and how they are shown on maps. Economics (Units 13–16) studies trade; geography asks why it flows along some routes and not others."
    ]},
    {h:"Where you’ll see this", body:[
      "Geography questions are part of everyday digital life.",
      {table:[["Where","The geography question in it"],["A map app’s route","Which way is fastest, and why? Roads, traffic and distance: **connections**."],["A weather app","Why is it raining here and not 50 km away? **Physical geography**."],["A delivery app","Which shops can reach you, and how far do riders travel? The **spatial perspective**."],["News about floods or droughts","Who is exposed, and who decided where to build? The **human–environment** relationship."],["The “made in” label on your phone","Where are its parts made, and why there? **Human geography**."]]},
      "Free tools let anyone look at these patterns. OpenStreetMap, a world map made by volunteers, is one. Lesson 5 explains how it works."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Geography is about memorizing capitals and rivers.","Names help, but the subject is about explaining patterns: why things are where they are."],["Geography is only about nature.","Human geography studies people, cities, trade, culture and politics."],["Maps show the world as it is.","Every map is a simplified model, made by someone for a purpose. Lesson 5 explains this."],["The environment decides how people live.","The environment sets limits and offers chances. People’s choices, technology and rules matter too. Unit 8 discusses this old debate."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["geography","physical-geography","human-geography","human-environment-interaction"]}
    ]}
   ],
   try:[
    {id:"e2u5-l1-x1", after:1, type:"mcq", q:"Two researchers study the same street market. Which question shows a **geographer’s** spatial perspective most clearly?", options:[
      {t:"How far do shoppers travel to the market, and along which roads?", ok:true, why:"Right. Distance, routes and connection between places are spatial questions."},
      {t:"How much profit does each stall make in a month, and how much tax does it pay?", why:"Profit is an economics question. It doesn’t ask about position, distance or connection."},
      {t:"What do sellers feel about their customers?", why:"Feelings and relationships are closer to sociology or psychology. Nothing here is about space."},
      {t:"When was the market first opened by the town?", why:"A date is a history question. A geographer could use it, but the question itself is not spatial."}]},
    {id:"e2u5-l1-x2", after:2, type:"sort", q:"Sort each research question into the branch of geography it belongs to **mainly**.", buckets:["Physical geography","Human geography"], items:[
      {t:"Why is the Atacama Desert so dry?", b:0, why:"Rainfall and climate are physical topics."},
      {t:"Why do many young adults move from rural areas to Nairobi?", b:1, why:"Migration is a human topic."},
      {t:"How fast is a glacier in the Himalaya melting?", b:0, why:"Ice and its movement are physical topics."},
      {t:"Which neighborhoods of a city have no bus service?", b:1, why:"Transport and access are human topics."},
      {t:"How do waves wear away a cliff on a coast?", b:0, why:"Erosion of landforms is a physical topic."},
      {t:"Why are car factories in some countries and not others?", b:1, why:"The location of industry is a human topic."}]},
    {id:"e2u5-l1-x3", after:3, type:"sort", q:"Which direction of the human–environment relationship does each example show?", buckets:["The environment shapes what people do","People change the environment"], items:[
      {t:"Farmers grow rice where rain and flat land allow fields to be flooded", b:0, why:"Rain and land set what can be grown there."},
      {t:"A dam floods a valley and creates a lake", b:1, why:"Building the dam changes the river and the land."},
      {t:"A port city grows at the mouth of a large river", b:0, why:"The river mouth offers a good place to trade."},
      {t:"Water taken from rivers for cotton makes a lake shrink", b:1, why:"Decisions about water changed the lake, as in the Aral Sea case."},
      {t:"Houses in a hot, dry region have thick walls and small windows", b:0, why:"The climate shapes how people build."},
      {t:"A forest is cleared to make cattle pasture", b:1, why:"People’s land use changes the plants, soil and wildlife."}]},
    {id:"e2u5-l1-x4", after:4, type:"mcq", q:"A map shows that most cases of an illness in a town are near one well. What should a geographer do **first** with this pattern?", options:[
      {t:"Declare that the well caused the illness and close the case", why:"A pattern is a clue, not proof. Other causes must be checked before the conclusion is drawn."},
      {t:"Treat it as a clue and test it, for example by checking who drank from the well", ok:true, why:"Right. A spatial pattern suggests a cause, which then needs to be tested with other evidence."},
      {t:"Ignore it, because maps can’t show causes", why:"Patterns on maps are often the first clue to a cause. They should be investigated, not ignored."},
      {t:"Look at a world map instead, because local maps are too small to show anything that matters for health", why:"The pattern is local, so the local scale is the right one to study first."}]},
    {id:"e2u5-l1-x5", after:5, type:"spot", q:"A student wrote this description of the Geography primer. Tap each sentence that is **wrong**.", ask:"wrong", parts:[
      {t:"Geography studies where things are and why they are there.", flag:false, why:"Correct. This is the central question."},
      " ",
      {t:"Human geography is part of the natural sciences, like chemistry.", flag:true, why:"Wrong. Human geography is a social science. Physical geography is closer to the natural sciences."},
      " ",
      {t:"Unit 6 covers climate, landforms and natural hazards.", flag:false, why:"Correct."},
      " ",
      {t:"You must memorize every capital city before you start.", flag:true, why:"Wrong. No earlier knowledge is needed, and the subject is about explaining patterns, not memorizing lists."},
      " ",
      {t:"Many questions need both physical and human geography.", flag:false, why:"Correct. The Aral Sea case is an example."}]},
    {id:"e2u5-l1-x6", type:"explain", q:"A friend says: “Geography is just learning where countries are on a map.” Using one example, explain to your friend what geographers really study.", size:"3–5 sentences", prompt:"Geographers study…", model:"Geographers study where things are on the Earth’s surface and why they are there, not only names on a map. For example, they ask why a market grew at one crossroads, how far people travel to it and which roads they use. Geography has a physical branch (climate, rivers, landforms) and a human branch (people, cities, trade). Many questions need both, such as how taking river water for farms made the Aral Sea shrink and harmed fishing towns.", points:["Says geography explains why things are where they are","Gives a concrete example with a where and a why","Mentions physical and human geography","Mentions links between people and the environment"]}
   ],
   apply:{intro:"These tasks help you notice geography around you. Keep your notes private. You never need to write down where you live.",
    tasks:[
     {t:"One object, two questions", how:["Choose an everyday object or food: rice, coffee, a T-shirt, a phone.","Read its label or packaging, or search for where this kind of product is usually made or grown.","Write one “where” question and one “why there” question about it.","Write a possible answer to the “why there” question, and say whether it is mostly physical or human geography."], write:"Object… where it comes from… Why there? … My guess… Physical, human or both?"},
     {t:"Sort the news", how:["Read the headlines of a news site from any country.","Find three stories that a geographer would find interesting.","For each, note whether it is mainly physical geography, human geography or both."], write:"Story 1… branch… Story 2… branch… Story 3… branch…"},
     {t:"People and environment", how:["Think of a place you know or have read about where people changed the environment: a dam, a new road, a cleared forest, a drained wetland.","Write who made the decision, if you know, what changed, and who was affected."], write:"Place… what changed… who decided… who was affected…"}
    ],
    proof:"One object with a where question, a why-there question and a guess. Three news stories sorted by branch. One case of people changing an environment, with who decided and who was affected."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “What Is Geography?” (with its part “Geography and its relationship to other disciplines”)", note:"Read it after this lesson. It gives the textbook’s definition of geography and how it relates to history and other subjects."}],
   sources:[{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press, ch. 1", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"},{t:"Roller, D. W. (2010), Eratosthenes’ Geography, Princeton University Press", url:"https://doi.org/10.1515/9781400832217"},{t:"Carman, C. C. and Evans, J. (2015), The Two Earths of Eratosthenes, Isis 106(1): 1–16", url:"https://soundideas.pugetsound.edu/faculty_pubs/3348"},{t:"Heath, T. (1921), A History of Greek Mathematics, vol. 2, Clarendon Press, p. 107", url:"https://goobi.tib.eu/viewer/fulltext/1004724942/124"},{t:"Micklin, P. (1988), Desiccation of the Aral Sea: A Water Management Disaster in the Soviet Union, Science 241: 1170–1176", url:"https://doi.org/10.1126/science.241.4870.1170"},{t:"Micklin, P., Aladin, N. et al. (2020), The Aral Sea: A Story of Devastation and Partial Recovery of a Large Lake, in Large Asian Lakes in a Changing World, Springer", url:"https://doi.org/10.1007/978-3-030-42254-7_4"},{t:"FAO Intergovernmental Group on Tea (2024), Current Global Market Situation and Medium-Term Outlook", url:"https://www.fao.org/3/cc9417en/cc9417en.pdf"},{t:"Muoki, C. R. et al. (2020), Combating Climate Change in the Kenyan Tea Industry, Frontiers in Plant Science 11: 339", url:"https://doi.org/10.3389/fpls.2020.00339"},{t:"D’Auria, J. C., Cohen, S. P., Leung, J. et al. (2022), United States tea: A synopsis of ongoing tea research and solutions to United States tea production issues, Frontiers in Plant Science 13: 934651", url:"https://doi.org/10.3389/fpls.2022.934651"},{t:"Juleff, G. and Vanniasinkam, N., Sri Lanka: Plantation Sri Lanka, Taking Tea project, University of Exeter", url:"https://takingtea.exeter.ac.uk/histories/sri-lanka/"}]
  },
  /* ===================== LESSON 2 · Latitude and longitude ===================== */
  {id:"e2u5-l2", title:"Absolute location: latitude and longitude", minutes:80,
   hook:{q:"A ship’s radio reports its position as “0° latitude, 0° longitude”. Where is the ship?", options:["At the North Pole, where all the lines meet","In London, at the old observatory in Greenwich","In the Atlantic Ocean, south of West Africa","In the Pacific Ocean, on the International Date Line"], answer:2, reveal:"**In the Atlantic Ocean, in the Gulf of Guinea, south of Ghana.** 0° latitude is the equator, and 0° longitude is the prime meridian through Greenwich in London. The two lines cross in the open sea, far south of London. This lesson shows how every place on Earth gets two numbers like these, and how to read them."},
   goals:[
     "Explain absolute location, and how latitude and longitude form a grid",
     "Read and write coordinates with N, S, E and W, in degrees and minutes or in decimal degrees",
     "Explain why the prime meridian is at Greenwich, and how it was chosen",
     "Estimate north–south distances from latitude (about 111 km per degree)"
   ],
   learn:[
    {h:"Lost at sea, 1707", body:[
      {lead:"On the night of October 22, 1707, a fleet of British warships was sailing home from the Mediterranean toward the English Channel."},
      "In bad weather, the navigators believed the fleet was safely out at sea. In fact it was near the Isles of Scilly, rocky islands off the southwest tip of England.",
      "Four ships hit the rocks and sank. More than 1,000 sailors died, among them the admiral, Sir Cloudesley Shovell.",
      "Historians say several errors combined: poor compasses, cloudy weather and mistakes in working out the fleet’s position. One of the surviving captains blamed faulty compasses, and the navigators believed they were on the latitude of Ushant, off France, when they were not. Sailors could find their latitude from the sun or the stars, but clouds hid them for the last part of the voyage. And no one had a reliable way to find longitude at sea.",
      "Disasters like this one pushed the British Parliament to act. In 1714 it offered a prize of up to £20,000 for a practical way to find longitude at sea.",
      "This lesson explains the two numbers the navigators needed, and why the second one was so hard to find."
    ]},
    {h:"An address for every point on Earth", body:[
      {lead:"A street address works only where there are streets with names and numbers."},
      "Many places have no street address: a well in a desert, a fishing spot at sea, a mountain hut, a village where houses are known by family names. Geographers and navigators need a way to name **any** point on Earth, in the same way everywhere.",
      "The answer is a grid of imaginary lines drawn over the globe. Any point can be named by two numbers on this grid. A position given this way is called an [[absolute-location|**absolute location**]]: it is exact and doesn’t depend on anything around it.",
      "The two numbers are [[latitude]] and [[longitude]]. Together they are called **coordinates**. They are measured in **degrees** (°), because the Earth is close to a sphere, and positions on a sphere are angles measured from its center.",
      {key:"Absolute location is an exact position on the Earth, usually given as latitude and longitude."}
    ]},
    {h:"Latitude: how far north or south", body:[
      "Start with the [[equator|**equator**]], the imaginary circle around the middle of the Earth, halfway between the North Pole and the South Pole. Its latitude is **0°**.",
      "**Latitude** measures how far north or south of the equator a place is. It goes from 0° at the equator to **90° N** at the North Pole and **90° S** at the South Pole. Lines of latitude are also called **parallels**, because they run around the Earth parallel to the equator and never meet.",
      "A place at 30° N is one third of the way from the equator to the North Pole. Cairo, in Egypt, is close to 30° N. Lima, in Peru, is close to 12° S. Reykjavík, in Iceland, is close to 64° N, much nearer the pole.",
      "Because the parallels are evenly spaced, one degree of latitude is always about the same distance on the ground: about **111 km** (about 69 miles). This comes from the size of the Earth: its circumference through the poles is about 40,000 km, and 40,000 ÷ 360 is about 111.",
      {ex:"Two towns are on the same line of longitude. Town A is at 10° N and Town B is at 25° N. How far apart are they, north to south?\n\n**Step 1.** Both are north of the equator, so subtract: 25 − 10 = 15 degrees.\n**Step 2.** Multiply by about 111 km per degree: 15 × 111 = **1,665 km**.\n\nIf one town were north of the equator and the other south, you would **add** the two latitudes instead. From 5° S to 10° N is 5 + 10 = 15 degrees, about 1,665 km too.", label:"Example: distance from latitude"}
    ]},
    {h:"Longitude: how far east or west", body:[
      "For east and west, there is no natural starting line like the equator. People had to choose one. Lines that run from the North Pole to the South Pole are called **meridians**. The starting meridian, with longitude **0°**, is called the [[prime-meridian|**prime meridian**]].",
      "**Longitude** measures how far east or west of the prime meridian a place is. It goes from 0° to **180° E** and from 0° to **180° W**. The 180° line is on the other side of the world from the prime meridian, in the Pacific Ocean. Lesson 11 shows why it matters for the date.",
      "Unlike parallels, meridians are not the same distance apart everywhere. They are widest apart at the equator and meet at the poles. So one degree of longitude is about 111 km at the equator, about 56 km at 60° N or S, and zero at the poles.",
      {fig:"<svg viewBox='0 0 340 290'><rect class='d-panel' x='40' y='30' width='280' height='218' stroke-width='1.5'/><path class='d-soft' d='M40 68H320M40 104H320M40 176H320M40 212H320' stroke-width='1' fill='none'/><path class='d-soft' d='M87 30V248M133 30V248M227 30V248M273 30V248' stroke-width='1' fill='none'/><path class='d-ink' d='M40 140H320' stroke-width='2.5' fill='none'/><path class='d-ink' d='M180 30V248' stroke-width='2.5' fill='none' stroke-dasharray='6 4'/><text class='s' x='36' y='72' text-anchor='end'>60°N</text><text class='s' x='36' y='108' text-anchor='end'>30°N</text><text class='s' x='36' y='144' text-anchor='end'>0°</text><text class='s' x='36' y='180' text-anchor='end'>30°S</text><text class='s' x='36' y='216' text-anchor='end'>60°S</text><text class='s' x='87' y='264' text-anchor='middle'>120°W</text><text class='s' x='133' y='264' text-anchor='middle'>60°W</text><text class='s' x='180' y='264' text-anchor='middle'>0°</text><text class='s' x='227' y='264' text-anchor='middle'>60°E</text><text class='s' x='273' y='264' text-anchor='middle'>120°E</text><text x='300' y='134' text-anchor='end'>Equator</text><text x='186' y='22'>Prime meridian</text><circle class='d-rose' cx='227' cy='104' r='7' stroke-width='2'/><text x='238' y='92'>30°N, 60°E</text><text class='s' x='180' y='284' text-anchor='middle'>Longitude (east–west)</text></svg>", alt:"A rectangular grid. Horizontal lines are parallels of latitude, labeled 60°N, 30°N, 0° (the equator, drawn thick), 30°S and 60°S. Vertical lines are meridians of longitude labeled 120°W, 60°W, 0° (the prime meridian, dashed), 60°E and 120°E. A dot is marked at 30°N, 60°E.", cap:"Latitude is read up and down from the equator. Longitude is read left and right from the prime meridian. The dot is at 30° N, 60° E."},
      {h:"How a clock solved longitude"},
      "Why was longitude so hard for the sailors of 1707? Because longitude is really a question of **time**. The Earth turns 15° each hour (Lesson 11). If a navigator knows the time at the home port and the local time on the ship, the difference gives the longitude: one hour of difference means 15°.",
      "Local time was easy to find from the sun. The hard part was carrying the home port’s time on a rolling ship, through heat and cold. Pendulum clocks failed at sea.",
      {table:[["","John Harrison’s sea watch, “H4”"],["Who made it","John Harrison, an English carpenter who built clocks in his spare time"],["The test","In 1761 the Board of Longitude allowed a trial voyage from England to Jamaica. His son William went with it."],["The result","In ten months of later tests at the Royal Observatory, it did not perform well. Harrison was still paid large awards for his work in the end."],["What that means","Every 4 seconds of clock error means 1 minute of longitude: about 1.8 km at the latitude of Jamaica."]]},
      "Today, phones solve the same problem with very precise clocks in satellites (Lesson 9)."
    ]},
    {h:"Why Greenwich?", body:[
      "Before the 1880s, many countries used their own prime meridian, often through their own capital or observatory. Sailors and railway companies had to convert between them, which caused errors.",
      "In October 1884, representatives of about 25 countries met in Washington, DC, at the **International Meridian Conference**. On October 13 they voted 21 to 1, with 2 abstaining (Brazil and France), to use the meridian through the Royal Observatory at **Greenwich**, in London, as the world’s prime meridian. One reason was practical: most of the world’s sea charts at the time already used Greenwich. Another was power: the United Kingdom had the largest merchant fleet and empire of the time. Not every country agreed at once, and some kept their own meridian for years.",
      "So 0° longitude is a human choice, made by governments in 1884. The equator is different: it follows from the Earth’s spin. This is a good example of something that looks natural on a map but was decided by people.",
      {tip:"Modern satellite systems use a reference meridian that is about 100 meters east of the old brass line at Greenwich. The old line was set with a telescope that followed the local pull of gravity, which is slightly tilted at Greenwich. Satellite systems measure from the center of the Earth instead."}
    ]},
    {h:"Reading and writing coordinates", body:[
      "Coordinates are written **latitude first, then longitude**. Each one needs a direction letter (N or S, E or W), or a sign.",
      "There are two common formats. In **degrees and minutes**, each degree is split into 60 minutes (′), like an hour. In **decimal degrees**, the fraction is written as a decimal. Phone maps and GPS apps usually show decimal degrees, and they use a minus sign for south and west instead of letters.",
      {table:[["Place (approximate)","Degrees and minutes","Decimal degrees"],["Nairobi, Kenya","1°17′ S, 36°49′ E","−1.28, 36.82"],["Sydney, Australia","33°52′ S, 151°13′ E","−33.87, 151.22"],["Quito, Ecuador","0°13′ S, 78°31′ W","−0.22, −78.52"],["Reykjavík, Iceland","64°09′ N, 21°56′ W","64.15, −21.93"]]},
      {ex:"Convert Sydney’s latitude, **33°52′ S**, to decimal degrees.\n\n**Step 1.** Minutes are sixtieths of a degree: 52 ÷ 60 = 0.8667.\n**Step 2.** Add the whole degrees: 33 + 0.8667 = 33.87 (rounded).\n**Step 3.** It is south, so in decimal form it is **−33.87**.\n\nNow read Quito’s position, −0.22, −78.52. The first number is negative, so Quito is just **south** of the equator. The second is negative, so it is **west** of the prime meridian. Quito is only about 24 km from the equator: 0.22 × 111 ≈ 24 km.", label:"Example: converting and reading coordinates"},
      {warn:"Mixing up the order is the most common mistake. “36.82, −1.28” is not Nairobi: it is a point in the Mediterranean Sea, between Spain and Algeria. Always check that the first number is the latitude, which can never be more than 90."},
      {h:"Your turn 1"},
      "Open any map app or website, press and hold (or right-click) on a place, and read the coordinates it shows. Write them in your notes, then convert the latitude into degrees and minutes. You don’t need to choose a place near you."
    ]},
    {h:"Common misconceptions", body:[
      "**A note on Your turn 1.** To go back from decimals, multiply the decimal part by 60. For example, 0.5° is 30 minutes and 0.25° is 15 minutes.",
      {table:[["Misconception","Closer to the truth"],["Latitude lines and longitude lines are both evenly spaced on the ground.","Parallels of latitude are about 111 km apart everywhere. Meridians get closer together toward the poles."],["The prime meridian is at 0° because of nature.","It was chosen by countries at a conference in 1884. The equator, by contrast, follows from the Earth’s spin."],["Coordinates can be written in any order.","The usual order is latitude first, then longitude. A swap moves the point to a completely different place."],["Negative coordinates are errors.","In decimal degrees, a minus sign means south (for latitude) or west (for longitude)."]]}
    ]},
    {h:"Where you’ll see this", body:[
      "Coordinates are working in the background of many everyday tools.",
      {table:[["Where","What the coordinates do"],["Your phone’s map","Shows the coordinates of any point when you press and hold it, usually in decimal degrees"],["Photos","Many phone cameras save the coordinates where a photo was taken inside the photo file. Check your camera’s location setting before you share photos online."],["Emergency calls","In many countries, a system called Advanced Mobile Location sends a phone’s position to emergency services automatically during an emergency call, according to the European Emergency Number Association."],["“Null Island”","When a database is missing a location, software sometimes fills in 0, 0. So map errors collect at 0° latitude, 0° longitude, in the Gulf of Guinea. Mapmakers jokingly call this spot “Null Island”."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["absolute-location","latitude","longitude","equator","prime-meridian"]}
    ]}
   ],
   try:[
    {id:"e2u5-l2-x1", after:2, type:"mcq", q:"Which of these latitudes is **impossible**?", options:[
      {t:"0°", why:"0° is the equator, a real latitude."},
      {t:"89° S", why:"89° S is very close to the South Pole, but it exists."},
      {t:"95° N", ok:true, why:"Right. Latitude stops at 90° N, the North Pole. There is nothing farther north."},
      {t:"45° N", why:"45° N is halfway between the equator and the North Pole."}]},
    {id:"e2u5-l2-x2", after:2, type:"number", q:"A road runs due north from a town at **12° S** to a town at **6° N**, along the same meridian. About how far is it in a straight line, in kilometers? Use 111 km per degree.", answer:1998, tol:20, unit:"km", why:"One town is south of the equator and one is north, so add: 12 + 6 = 18 degrees. Then 18 × 111 = **1,998 km**.", wrongs:[{v:666, tol:10, why:"This subtracts (12 − 6 = 6 degrees). When the places are on opposite sides of the equator, add the latitudes."},{v:18, tol:0, why:"18 is the number of degrees. Multiply by 111 km to get the distance."}]},
    {id:"e2u5-l2-x3", after:3, type:"sort", q:"Is each statement about **latitude** or about **longitude**?", buckets:["Latitude","Longitude"], items:[
      {t:"Measured from the equator", b:0, why:"Latitude starts at 0° at the equator."},
      {t:"Measured from the prime meridian", b:1, why:"Longitude starts at 0° at the prime meridian."},
      {t:"Goes up to 180° E or W", b:1, why:"Longitude runs to 180° east and west."},
      {t:"Its lines are called parallels", b:0, why:"Parallels are lines of latitude."},
      {t:"One degree is about 111 km everywhere", b:0, why:"Parallels are evenly spaced, so a degree of latitude is always about 111 km."},
      {t:"One degree shrinks to zero at the poles", b:1, why:"Meridians meet at the poles, so a degree of longitude gets shorter."}]},
    {id:"e2u5-l2-x4", after:4, type:"mcq", q:"Why is the prime meridian at Greenwich?", options:[
      {t:"Greenwich is at the exact center of the Earth’s land", why:"No such center decides it. The choice was made by people, not by the shape of the land."},
      {t:"The Earth’s spin makes 0° longitude pass through London", why:"The spin fixes the equator and the poles, but any meridian could have been the starting line."},
      {t:"It was decided by the United Nations in 1945", why:"The UN didn’t exist in 1884, when Greenwich was chosen."},
      {t:"Countries chose it at a conference in 1884", ok:true, why:"Right. It was a human decision at the International Meridian Conference."}]},
    {id:"e2u5-l2-x5", after:5, type:"number", q:"A field notebook gives a spring’s latitude as **14°45′ N**. What is this in decimal degrees?", answer:14.75, tol:0.01, unit:"degrees", why:"45 minutes ÷ 60 = 0.75 of a degree. 14 + 0.75 = **14.75** (north, so positive).", wrongs:[{v:14.45, tol:0.001, why:"Minutes are sixtieths, not hundredths. 45′ is 45 ÷ 60 = 0.75°."},{v:-14.75, tol:0.001, why:"The number is right, but north latitudes are positive. Negative means south."}]},
    {id:"e2u5-l2-x6", after:5, type:"mcq", q:"A phone map shows **−22.91, −43.17**. What do the signs tell you?", options:[
      {t:"The place is north of the equator and east of Greenwich", why:"Minus signs mean south and west, not north and east."},
      {t:"The place is south of the equator and west of Greenwich", ok:true, why:"Right. The minus on the latitude means south, and the minus on the longitude means west. This point is in Rio de Janeiro, Brazil."},
      {t:"The coordinates are wrong, because coordinates can’t be negative", why:"In decimal degrees, negative numbers are normal: they mean south or west."},
      {t:"The first number is longitude and the second is latitude", why:"The usual order is latitude first."}]},
    {id:"e2u5-l2-x7", type:"explain", q:"Explain why one degree of latitude is always about 111 km, but one degree of longitude is not.", size:"2–4 sentences", prompt:"Lines of latitude are…", model:"Lines of latitude (parallels) are evenly spaced from the equator to the poles, so each degree of latitude covers about the same distance, about 111 km (40,000 km ÷ 360). Lines of longitude (meridians) all meet at the poles. They are farthest apart at the equator, where a degree is about 111 km, and get closer together toward the poles, where the distance falls to zero.", points:["Says parallels are evenly spaced","Links 111 km to the Earth’s size divided by 360","Says meridians meet at the poles","Says a degree of longitude shrinks toward the poles"]}
   ],
   apply:{intro:"These tasks use a free map app or website. Choose any places you like; you never need to use or share your own location.",
    tasks:[
     {t:"Read five coordinates", how:["Choose five places in five different continents, such as a capital city, a mountain and an island.","In a map app, press and hold (or right-click) on each to see its coordinates.","Write each in decimal degrees and with N, S, E or W letters."], write:"Place 1… coordinates… N/S… E/W… Place 2…"},
     {t:"Find the equator and the prime meridian", how:["On an online map, follow the equator. Name three countries it crosses on three continents.","Follow the prime meridian from the North Pole to the South Pole. Name three countries it crosses."], write:"Equator crosses… Prime meridian crosses…"},
     {t:"Check the 111 km rule", how:["Find two places on roughly the same line of longitude, several degrees of latitude apart.","Estimate their distance with the 111 km rule.","Use the map’s measure-distance tool, if it has one, and compare."], write:"Places… latitudes… my estimate… map’s distance… difference…"}
    ],
    proof:"Five places with coordinates in two formats. Three countries on the equator and three on the prime meridian. One distance estimated from latitude and checked on a map."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Where in the World Am I?”", note:"Read it after this lesson. It explains meridians, parallels and the prime meridian, and introduces the International Date Line (Lesson 11)."}],
   sources:[{t:"May, W. E. (1960), The Last Voyage of Sir Clowdisley Shovel, Journal of Navigation 13(3): 324–332", url:"https://doi.org/10.1017/S0373463300033646"},{t:"May, W. E. (1953), Naval Compasses in 1707, Journal of Navigation 6(4): 405–409", url:"https://doi.org/10.1017/S0373463300027879"},{t:"Smithsonian National Air and Space Museum, Time and Navigation: British Fleet Runs Aground", url:"https://timeandnavigation.si.edu/navigating-at-sea/challenges/british-fleet-runs-aground"},{t:"Royal Museums Greenwich, Who was John Harrison?", url:"https://www.rmg.co.uk/stories/time/harrisons-clocks-longitude-problem"},{t:"International Conference Held at Washington for the Purpose of Fixing a Prime Meridian (1884), Protocols of the Proceedings", url:"https://www.gutenberg.org/ebooks/17759"},{t:"Withers, C. W. J. (2017), Zero Degrees: Geographies of the Prime Meridian, Harvard University Press", url:"https://doi.org/10.4159/9780674978935"},{t:"Malys, S. et al. (2015), Why the Greenwich meridian moved, Journal of Geodesy 89: 1263–1272", url:"https://doi.org/10.1007/s00190-015-0844-y"},{t:"USGS, How much distance does a degree, minute, and second cover on your maps?", url:"https://www.usgs.gov/faqs/how-much-distance-does-degree-minute-and-second-cover-your-maps"}]
  },
  /* ===================== LESSON 3 · Relative location, site, situation and place ===================== */
  {id:"e2u5-l3", title:"Relative location, site and situation, and place", minutes:75,
   hook:{q:"Singapore has almost no farmland, no large rivers and no oil or metal ores of its own. Yet it became one of the busiest ports in the world. What is the main geographic reason?", options:["Its high mountains shelter the harbor from strong storms on the open ocean","Its position on the main sea route between the Indian Ocean and the South China Sea","Its cool, dry climate lets traders store goods in warehouses for a long time","It lies exactly on the equator, which gives it the calmest seas in the world"], answer:1, reveal:"**Its position on a main sea route.** Singapore is at the southern end of the Strait of Malacca, one of the world’s busiest shipping lanes between the Indian and Pacific Oceans. Ships pass close by, so it is an easy place to stop and trade. Geographers call this a place’s **situation**. This lesson explains situation, site and relative location."},
   goals:[
     "Describe a location in relative terms, using direction, distance and travel time",
     "Tell a place’s site (its own physical features) from its situation (its position among other places)",
     "Explain why a place’s situation can change over time",
     "Describe what makes a place: its physical and human characteristics and the meanings people give it"
   ],
   learn:[
    {h:"A canal moves the world", body:[
      {lead:"On August 15, 1914, a cargo ship called the SS Ancon made the first official trip through the Panama Canal."},
      "Before the canal, a ship sailing between the Atlantic and the Pacific had to go all the way around the southern tip of South America. The canal made that trip far shorter.",
      "The United States built the canal after an earlier French attempt failed. Tens of thousands of workers did the hardest digging, most of them from the islands of the West Indies, especially Barbados. About 5,600 workers died from disease and accidents during the US construction years. That is the official count (5,609); some historians think the real number was several times higher.",
      "No port moved. But the canal changed how hundreds of ports were connected to each other. Some gained a route; others lost one.",
      "Geographers call this a change of **situation**. This lesson explains situation, site and relative location, and comes back to the canal’s effects."
    ]},
    {h:"Relative location: where, compared with what?", body:[
      {lead:"When you give a friend directions, you rarely use coordinates."},
      "You say: “The clinic is two streets past the market, next to the school.” This is a [[relative-location|relative location]]: a position described in relation to other places. Relative location uses direction (north of, next to), distance (two streets, 40 km) or travel time (an hour by bus).",
      "Relative location is often more useful than absolute location. A farmer cares less about the exact coordinates of a market than about how long it takes to reach it. A business owner cares whether a shop is near a bus stop. A government cares whether a hospital is close to the people who need it.",
      "Relative location can also change while absolute location stays the same. A new bridge, railway or airport can bring a town “closer” to a city in travel time, even though neither has moved.",
      {ex:"Two villages are each looking for the closest town market.\n\n- **Route A**: 60 km on a paved highway. Buses go about 80 km per hour.\n- **Route B**: 30 km on a mountain road. Buses go about 20 km per hour.\n\n**Step 1.** Time on route A: 60 ÷ 80 = 0.75 hours, which is **45 minutes**.\n**Step 2.** Time on route B: 30 ÷ 20 = 1.5 hours, which is **90 minutes**.\n\nThe market on route B is half as far in kilometers, but it takes twice as long to reach. For the people who travel, the farther market is “closer”.", label:"Example: distance or travel time?"},
      {key:"Relative location describes a place by its connections to other places: direction, distance and travel time."}
    ]},
    {h:"Site: the ground a place is built on", body:[
      "Geographers describe a settlement in two ways. The first is its [[geographic-site|site]]: the physical features of the land where it is, such as its height, slope, soil, water supply, climate and shelter.",
      "Many old towns grew where the site offered something useful. It might be a hill that was easy to defend, or a spring of fresh water. It might be a place where a river was shallow enough to cross, or a harbor that protected boats from storms.",
      "A site can also cause problems. Mexico City was built partly on the bed of a former lake. As water was pumped from the ground under it, the soft lake clays packed down, and parts of the city sank by several meters during the twentieth century. The cracks damage buildings, sewers and water pipes. A 2021 study found that the lost height cannot be recovered. New Orleans, in the United States, is partly below sea level and has flooded many times.",
      {fig:"<svg viewBox='0 0 340 300'><defs><marker id='e2u5-l3-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><text x='170' y='22' text-anchor='middle'>Site and situation of one port town</text><circle class='d-sage' cx='170' cy='150' r='62' stroke-width='2'/><text x='170' y='126' text-anchor='middle'>SITE</text><text class='s' x='170' y='146' text-anchor='middle'>natural harbor</text><text class='s' x='170' y='162' text-anchor='middle'>fresh water</text><text class='s' x='170' y='178' text-anchor='middle'>low, flat land</text><path class='d-ink' d='M122 112L70 70' stroke-width='2' fill='none' marker-end='url(#e2u5-l3-a)'/><path class='d-ink' d='M218 112L270 70' stroke-width='2' fill='none' marker-end='url(#e2u5-l3-a)'/><path class='d-ink' d='M122 190L70 236' stroke-width='2' fill='none' marker-end='url(#e2u5-l3-a)'/><path class='d-ink' d='M218 190L270 236' stroke-width='2' fill='none' marker-end='url(#e2u5-l3-a)'/><rect class='d-gold' x='8' y='38' width='110' height='34' rx='8' stroke-width='1.5'/><text class='s' x='63' y='60' text-anchor='middle'>sea route</text><rect class='d-gold' x='222' y='38' width='110' height='34' rx='8' stroke-width='1.5'/><text class='s' x='277' y='60' text-anchor='middle'>capital city</text><rect class='d-gold' x='8' y='236' width='110' height='34' rx='8' stroke-width='1.5'/><text class='s' x='63' y='258' text-anchor='middle'>farm region</text><rect class='d-gold' x='222' y='236' width='110' height='34' rx='8' stroke-width='1.5'/><text class='s' x='277' y='258' text-anchor='middle'>railway</text><text class='s' x='170' y='292' text-anchor='middle'>The arrows and outer boxes are its SITUATION</text></svg>", alt:"A circle in the center labeled SITE lists natural harbor, fresh water and low, flat land. Four arrows lead out from it to four boxes: sea route, capital city, farm region and railway. A note says the arrows and outer boxes are its situation.", cap:"Site is what is inside the circle: the land itself. Situation is the arrows: how the place connects to other places."}
    ]},
    {h:"Situation: a place among other places", body:[
      "The second way is a place’s [[geographic-situation|situation]]: its position in relation to other places, routes and resources. Situation is relative location used to explain why a place grew, or why it declined.",
      "Singapore, in the hook, has a small site with few resources, but an excellent situation on a main sea route. Istanbul, in Türkiye, grew where land routes between Europe and Asia meet a sea route between the Black Sea and the Mediterranean. Panama’s cities grew beside a canal that links two oceans.",
      "Situations change when routes change. Timbuktu, in today’s Mali, was a rich trading city for centuries. It was on routes where camel caravans carried salt, gold and books across the Sahara. From the 1400s, European ships began to trade along the West African coast. Much of the trade moved to the sea, and Timbuktu’s situation became less central. A Moroccan army also captured and looted the city in 1591.",
      {h:"Valparaíso: a port that lost its route"},
      "Valparaíso, in Chile, shows the other side of the Panama Canal. In the 1800s, ships between the Atlantic and the Pacific had to pass the southern tip of South America. Valparaíso was a major stop on that route, and it became one of the most important ports on the Pacific coast of South America.",
      {table:[["","Before 1914","After 1914"],["Main sea route between the Atlantic and the Pacific","Around the southern tip of South America","Through the Panama Canal"],["Valparaíso’s situation","On the main route","Far from the main route"],["What happened","Merchants, banks and immigrants came, and the city grew up the hills above the harbor","Shipping and trade declined"]]},
      "Its site did not change: the same bay and the same steep hills. Its situation did. Today it is still a working port, and its historic quarter has been a UNESCO World Heritage Site since 2003.",
      {ex:"**Site of New Orleans:** low, flat, wet land, partly below sea level. Poor for building.\n**Situation of New Orleans:** near the mouth of the Mississippi River, which links much of the interior of the United States to the Gulf of Mexico. Excellent for trade.\n\n**Conclusion:** the city grew, and still matters, because its situation outweighs the problems of its site. The companion textbook uses this same example.", label:"Example: a poor site, a strong situation"},
      {h:"Your turn 1"},
      "Choose any city you know or have read about. In your notes, write one feature of its site and one feature of its situation. Which one better explains why the city grew?"
    ]},
    {h:"Place: more than a point on a map", body:[
      "**A note on Your turn 1.** Most large cities grew mainly because of their situation, but site often explains where exactly the first buildings were.",
      "A location says **where** something is. A [[place-geography|place]] is a location that has meaning. Geographers describe a place by two kinds of characteristics.",
      {list:["**Physical characteristics**: landforms, climate, water, soils, plants and animals.","**Human characteristics**: the people who live there, their languages and religions, buildings, farms, roads, jobs, music, food and laws."]},
      "Places also carry meanings and feelings. A market town can mean childhood to one person and a business trip to another. A river can be a source of water, a holy site and a border at the same time. This feeling of attachment is often called a [[sense-of-place|sense of place]].",
      "Because people give places different meanings, they sometimes disagree about how a place should change. Should an old market be replaced by a shopping center? Should a valley be flooded for a dam? Geographers listen to the different groups involved and describe each view.",
      {ex:"Two people describe the same river.\n\n**A farmer:** “The river is where I take water for my fields in the dry season. When it floods, it brings new soil.”\n**A visitor:** “The river is a beautiful place for a boat trip and photos at sunset.”\n\n**Physical characteristics** in both descriptions: water, floods, soil.\n**Human characteristics:** farming, tourism, boats.\n**Meanings:** for the farmer, the river is a livelihood; for the visitor, it is beauty and rest.\n\nIf a company plans to build a hotel on the bank, the two people may want different things. A geographer would record both views and ask who decides.", label:"Example: one river, two meanings"},
      {tip:"Places are not fixed. Buildings, people and meanings change over time, and the same place can feel very different to a newcomer and to someone whose family has been there for generations."}
    ]},
    {h:"Near things and far things", body:[
      "A simple idea links this lesson together. Places that are near each other usually have more in common, and more contact, than places that are far apart. People are more likely to shop, marry, trade and move between nearby places.",
      "The geographer Waldo Tobler put it in one sentence, often called the **first law of geography**. “Everything is related to everything else, but near things are more related than distant things.” Here “near” can mean distance, travel time or cost. A city with a direct flight can be “nearer” than a village across a mountain range.",
      "This is why relative location and situation matter so much. They describe how connected a place is, and connection shapes trade, ideas and movement."
    ]},
    {h:"Where you’ll see this", body:[
      "Apps describe places mostly by relative location and situation.",
      {list:["**Travel time, not coordinates.** Map apps say “25 min by bus”, not a latitude. That is relative location, measured in time.","**“Near me” searches.** A search for a pharmacy “near me” ranks places by distance or travel time from your phone’s position.","**Housing ads.** Listings often say “a short walk from the station”. They are selling situation as well as the home itself.","**Reviews and photos.** Reviews of a park or a market often describe its sense of place: how it feels, not only where it is.","**Shipping news.** When a canal or a strait is blocked, news maps show ships taking longer routes. That is situation changing in real time."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Location and place mean the same thing.","Location is a position. Place is a location with physical and human characteristics, and meanings."],["Site and situation are the same.","Site is the land itself. Situation is how the place connects to other places."],["Shorter distance always means easier to reach.","Travel time and cost often matter more than kilometers."],["A good site is the main reason cities grow.","Many great cities have difficult sites but strong situations."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["relative-location","geographic-site","geographic-situation","place-geography","sense-of-place"]}
    ]}
   ],
   try:[
    {id:"e2u5-l3-x1", after:1, type:"number", q:"A health worker can reach Clinic X by a 45 km paved road at **60 km/h**, or Clinic Y by a 15 km dirt track at **10 km/h**. How many **minutes** longer does the trip to Clinic Y take?", answer:45, tol:0, unit:"minutes", why:"Clinic X: 45 ÷ 60 = 0.75 hours = 45 minutes. Clinic Y: 15 ÷ 10 = 1.5 hours = 90 minutes. Difference: 90 − 45 = **45 minutes** longer.", wrongs:[{v:30, tol:0, why:"30 is the difference in kilometers (45 − 15), not in minutes. Work out each travel time first."},{v:-45, tol:0, why:"Clinic Y takes longer, not shorter, so the answer is a positive 45."},{v:90, tol:0, why:"90 minutes is the whole trip to Clinic Y. The question asks how much longer it is than the trip to Clinic X."}]},
    {id:"e2u5-l3-x2", after:3, type:"sort", q:"Is each description about a town’s **site** or its **situation**?", buckets:["Site","Situation"], items:[
      {t:"It is built on a hill above a river", b:0, why:"The hill and river are features of the land itself."},
      {t:"It is where two trade routes cross", b:1, why:"Routes link it to other places, so this is situation."},
      {t:"Its soil is sandy and drains quickly", b:0, why:"Soil is a physical feature of the site."},
      {t:"It is a two-hour train ride from the capital", b:1, why:"Its connection to another place is situation."},
      {t:"It has a deep natural harbor", b:0, why:"The harbor is part of the physical site."},
      {t:"It is the nearest port for three inland countries", b:1, why:"Its position among other places is situation."}]},
    {id:"e2u5-l3-x3", after:3, type:"mcq", q:"For centuries, a desert trading city was rich. Then trade moved to new sea routes along the coast, and the city became less important. What changed?", options:[
      {t:"Its site, because the desert moved", why:"Nothing in the text says the land itself changed. The routes changed."},
      {t:"Its absolute location", why:"The city didn’t move, so its coordinates stayed the same."},
      {t:"Its situation, because its trade routes moved", ok:true, why:"Right. Situation depends on connections, and the main trade connections moved to the coast. This is what happened to Timbuktu."},
      {t:"Its sense of place, because people stopped liking the city and its old buildings", why:"Feelings may have changed too, but the cause described here is a change in routes."}]},
    {id:"e2u5-l3-x4", after:4, type:"sort", q:"Is each feature of a place a **physical** or a **human** characteristic?", buckets:["Physical","Human"], items:[
      {t:"A dry season from June to October", b:0, why:"Climate is physical."},
      {t:"Most people speak two languages", b:1, why:"Language is human."},
      {t:"Volcanic soil", b:0, why:"Soil is physical."},
      {t:"A weekly music festival", b:1, why:"Culture and events are human."},
      {t:"A railway station built in 1910", b:1, why:"Buildings and transport are human."}]},
    {id:"e2u5-l3-x5", after:5, type:"spot", q:"A tourism website describes a town. Tap each sentence that **mixes up** the lesson’s ideas.", ask:"mixed up", parts:[
      {t:"The town’s site is a sheltered bay with fresh springs.", flag:false, why:"Correct use: physical features of the land are its site."},
      " ",
      {t:"Its situation is its warm climate.", flag:true, why:"Climate is a feature of the site, not its connection to other places."},
      " ",
      {t:"It is three hours by ferry from the regional capital.", flag:false, why:"Correct: a relative location given in travel time."},
      " ",
      {t:"Its absolute location changed when the new airport opened.", flag:true, why:"An airport changes its relative location and situation. Its coordinates stay the same."},
      " ",
      {t:"Fishing families have lived here for generations and feel strongly about the harbor.", flag:false, why:"Correct: this is a sense of place."}]},
    {id:"e2u5-l3-x6", type:"explain", q:"Using the ideas of site and situation, explain why a city can stay important even when its land is a poor place to build.", size:"3–4 sentences", prompt:"A city’s site is… but its situation…", model:"A city’s site is the land it is built on, and a poor site, such as low, wet ground, makes building harder and can cause floods. But a city’s situation is its position among other places and routes. If it is on a major river, coast or trade route, it connects many places, so trade and jobs keep coming. New Orleans and Singapore show that a strong situation can outweigh a difficult or small site.", points:["Defines site as the land itself","Defines situation as connections to other places","Explains that strong connections bring trade","Gives an example"]}
   ],
   apply:{intro:"These tasks help you describe places like a geographer. Use any places you like; you don’t need to write about where you live.",
    tasks:[
     {t:"Site and situation of a city", how:["Choose a city on another continent from the one you know best.","Look at it on an online map. Switch between the map view and the satellite view.","Note two features of its site and two features of its situation.","Write one sentence on why it grew where it did."], write:"City… site 1… site 2… situation 1… situation 2… why it grew there…"},
     {t:"Distance or time?", how:["On an online map, pick a starting point and two destinations that are about the same distance away.","Ask the map for travel times by car or public transport to each.","Write which is “closer” in time, and why."], write:"Start… destination A km and time… destination B km and time… reason…"},
     {t:"A place’s meanings", how:["Think of one place that matters to many people: a market, a river, a square, a mountain.","Write its physical and human characteristics.","Write two different meanings it might have for two different groups of people."], write:"Place… physical… human… meaning for group 1… meaning for group 2…"}
    ],
    proof:"A city described by its site and its situation. Two destinations compared in kilometers and in travel time. One place with its characteristics and two meanings."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “How Do I Describe Where I Am?” (the first part, on site and situation)", note:"Read it after this lesson. It explains site and situation with the example of New Orleans."}],
   sources:[{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press, ch. 1 (site, situation, regions)", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"},{t:"Barnes, T. J. (2004), A Paper Related to Everything but More Related to Local Things, Annals of the Association of American Geographers 94(2): 278–283", url:"https://blogs.ubc.ca/trevorbarnes/files/2015/01/PAPER_Paper_related_to_everything.pdf"},{t:"Chaussard, E. et al. (2021), Over a Century of Sinking in Mexico City, Journal of Geophysical Research: Solid Earth 126(4)", url:"https://doi.org/10.1029/2020JB020648"},{t:"Kaba, L. (1981), Archers, Musketeers, and Mosquitoes: The Moroccan Invasion of the Sudan and the Songhay Resistance (1591–1612), Journal of African History 22(4): 457–475", url:"https://doi.org/10.1017/S0021853700019861"},{t:"UNESCO World Heritage Centre, Timbuktu", url:"https://whc.unesco.org/en/list/119/"},{t:"UNESCO World Heritage Centre, Historic Quarter of the Seaport City of Valparaíso", url:"https://whc.unesco.org/en/list/959/"},{t:"Panama Canal Authority, History of the Panama Canal", url:"https://pancanal.com/en/history/"},{t:"Lieffers, C. (2018), The Panama Canal’s forgotten casualties, The Conversation", url:"https://theconversation.com/the-panama-canals-forgotten-casualties-93536"}]
  },
  /* ===================== LESSON 4 · Regions ===================== */
  {id:"e2u5-l4", title:"Regions: formal, functional and perceptual", minutes:75,
   hook:{q:"Ask ten people to draw the edges of “the Middle East” on a blank map. What usually happens?", options:["Everyone draws exactly the same line, because the region appears on every world map","Nobody can draw anything, because the name never appears on a printed map","They all copy the official borders that the United Nations set for the region","They draw different lines, because the region has no single official border"], answer:3, reveal:"**They draw different lines.** Some include Egypt, some include Türkiye or Iran, and some include Afghanistan or the countries of North Africa. The name itself comes from a European view of the world, since the region is “middle” and “east” only when seen from Europe. Regions like this one exist in people’s minds as much as on the ground. This lesson explains the three main kinds of region."},
   goals:[
     "Define a region as an area that shares something that makes it a unit",
     "Tell the three kinds of region apart, with examples from several continents",
     "Explain why region borders are often fuzzy and disputed",
     "Explain that regions are drawn by people for a purpose"
   ],
   learn:[
    {h:"The night the lights went out", body:[
      {lead:"A few minutes after 4 p.m. on August 14, 2003, the power failed across a huge area of North America."},
      "About 50 million people in eight US states and the Canadian province of Ontario lost electricity. New York, Detroit and Toronto went dark. Trains and traffic lights stopped, and many people walked home.",
      "A joint US–Canada task force later investigated. It found that the failure started in northern Ohio. Power lines run by the company FirstEnergy sagged into trees that the company had not kept trimmed. An alarm system in the company’s control room had also failed, so operators did not see the problem in time.",
      "The blackout did not follow any border on a political map. It followed the power grid: an area linked by wires to the same power stations.",
      "Geographers call an area held together by links like these a **functional region**. This lesson explains it, and two other kinds of region."
    ]},
    {h:"Why geographers divide the world", body:[
      {lead:"The world is too large and too varied to study all at once."},
      "So geographers divide it into **regions**. A [[region-geography|region]] is an area that has something in common, something that makes it a unit and sets it apart from the areas around it. The companion textbook calls it “an area that shares some sort of common characteristic that binds the area into a whole.”",
      "Regions help us simplify. Instead of describing 10,000 villages one by one, we can describe a rice-growing region or a dry region. They also help us compare: how is one region different from another, and why?",
      "But a region is always a choice. Someone decides which feature matters and where to draw the line. Different choices give different regions. Geographers usually describe three kinds.",
      {key:"A region is an area grouped together because it shares a feature. People choose the feature and draw the line."}
    ]},
    {h:"Formal regions: the same throughout", body:[
      "A [[formal-region|formal region]] is an area where one or more features are the same, or nearly the same, everywhere inside it. Formal regions are sometimes called uniform regions.",
      "The shared feature can be physical, such as climate, rainfall, soil or vegetation. Or it can be human, such as a language, a crop, a religion or a government.",
      {list:["**The Sahel**: a long, fairly dry belt of grassland south of the Sahara. It runs from Senegal to Sudan and Eritrea, and is defined by its rainfall.","**A country or a province**: everyone inside is under the same government and laws.","**A language region**: for example, the areas of East Africa where Swahili is widely spoken.","**A farming region**: such as the wheat-growing Prairies of western Canada."]},
      "Formal regions usually have a center where the feature is strongest and edges where it fades. Rainfall doesn’t stop at a line. So the border of a physical formal region is often a **zone** of change, not a sharp line, even if a map draws it as one. The exception is political regions such as countries, whose borders are fixed by law.",
      {ex:"A geographer wants to map a “dry region” in a country. She chooses a rule: places that get less than 400 mm of rain a year.\n\n**Step 1.** Collect rainfall averages from weather stations.\n**Step 2.** Mark every station under 400 mm.\n**Step 3.** Draw a line around the marked area.\n\nIf she had chosen 500 mm, the region would be larger. The region is real, but its exact border depends on the rule she chose.", label:"Example: drawing a formal region"}
    ]},
    {h:"Functional regions: linked to a center", body:[
      "A [[functional-region|functional region]] is an area organized around a center, or **node**, by some activity. People, goods, signals or money flow between the node and the places around it. These regions are also called nodal regions.",
      {list:["**A city’s commuter area**: the towns from which people travel each day to work in the city, such as the towns around Johannesburg or São Paulo.","**A newspaper’s or radio station’s area**: where its papers are delivered or its signal reaches.","**A hospital’s catchment area**: the area whose patients it serves.","**An airline hub**: Dubai or Addis Ababa connects flights from many cities on several continents."]},
      "A functional region is defined by **connection**, not by sameness. The places inside it can be very different: a rich suburb and a poor village can both send workers to the same city. Its strength usually falls with distance from the node. Near the city, most people commute there; farther away, fewer do.",
      "The 2003 blackout showed a functional region very clearly. People on both sides of the US–Canada border lost power together, because they were linked to the same grid.",
      {fig:"<svg viewBox='0 0 340 420'><text x='170' y='20' text-anchor='middle'>Three kinds of region</text><rect class='d-panel' x='8' y='30' width='324' height='118' rx='10' stroke-width='1.5'/><text x='20' y='52'>Formal</text><text class='s' x='20' y='72'>same feature</text><text class='s' x='20' y='88'>throughout</text><rect class='d-sage' x='170' y='44' width='150' height='90' rx='6' stroke-width='1.5'/><text class='s' x='245' y='86' text-anchor='middle'>rain under</text><text class='s' x='245' y='102' text-anchor='middle'>400 mm</text><rect class='d-panel' x='8' y='156' width='324' height='128' rx='10' stroke-width='1.5'/><text x='20' y='178'>Functional</text><text class='s' x='20' y='198'>linked to</text><text class='s' x='20' y='214'>a node</text><circle class='d-gold' cx='245' cy='220' r='16' stroke-width='2'/><text class='s' x='245' y='225' text-anchor='middle'>city</text><path class='d-ink' d='M185 176L231 210M305 176L259 210M185 264L231 230M305 264L259 230M245 166L245 202' stroke-width='1.5' fill='none'/><circle class='d-softf' cx='185' cy='176' r='6'/><circle class='d-softf' cx='305' cy='176' r='6'/><circle class='d-softf' cx='185' cy='264' r='6'/><circle class='d-softf' cx='305' cy='264' r='6'/><circle class='d-softf' cx='245' cy='166' r='6'/><rect class='d-panel' x='8' y='292' width='324' height='118' rx='10' stroke-width='1.5'/><text x='20' y='314'>Perceptual</text><text class='s' x='20' y='334'>edges differ from</text><text class='s' x='20' y='350'>person to person</text><path class='d-rose' d='M180 320C220 304 300 312 318 340C330 370 290 398 240 396C196 394 168 370 180 320Z' stroke-width='1.5' fill-opacity='0.3'/><path class='d-ink' d='M196 330C236 318 290 326 300 350C306 372 270 386 236 382C206 378 188 360 196 330Z' stroke-width='1.5' fill='none' stroke-dasharray='5 4'/><path class='d-ink' d='M170 340C200 300 310 300 326 336' stroke-width='1.5' fill='none' stroke-dasharray='2 4'/></svg>", alt:"Three panels. Formal: a solid shaded block labeled rain under 400 mm, the same feature throughout. Functional: a city in the middle with lines to five surrounding dots, linked to a node. Perceptual: several overlapping outlines drawn in different line styles, showing that the edges differ from person to person.", cap:"Formal regions share a feature. Functional regions share a connection to a node. Perceptual regions share a name, but people draw their edges differently."}
    ]},
    {h:"Perceptual regions: in people’s minds", body:[
      "A [[perceptual-region|perceptual region]] exists because people believe it exists and share a name and an image of it. Its edges are not measured; they depend on who you ask. Perceptual regions are also called **vernacular** regions. “Vernacular” means “in everyday speech”.",
      {list:["**“The Middle East”**, as in the hook. People and governments include different countries in it.","**“The Outback”** in Australia: the dry, thinly populated interior. Australians agree it exists but not where it starts.","**“The Global South”**: a name for poorer and middle-income countries. Many are in the Southern Hemisphere, but many are north of the equator."]},
      "Perceptual regions come from people’s [[mental-map|mental maps]]: the pictures of places that each person carries in their head. Lesson 10 looks at mental maps more closely.",
      "Many region names also carry a viewpoint. “Middle East” and “Far East” describe places by their distance from Europe. Some writers prefer “West Asia” or “Southwest Asia and North Africa”. Neither choice is simply right or wrong. Geographers note who uses each name, and why.",
      {h:"Where the name “Middle East” came from"},
      "The name in the hook has a history. Older uses exist, but historians often trace its spread to one magazine article.",
      {table:[["",""],["Who","Alfred Thayer Mahan, a US naval officer who wrote about sea power"],["When and where","In September 1902, in an article titled “The Persian Gulf and International Relations”, in the London magazine *National Review*"],["What he meant","A zone with loose borders between South Asia and West Asia, centered on the Persian Gulf. He wrote that “the Middle East, if I may adopt a term which I have not seen, will some day need its Malta, as well as its Gibraltar”: in other words, naval bases to control it."],["What happened next","Other writers and governments took up the name, and over the 1900s it came to cover more and more countries"]]},
      "So the name began as one writer’s view from the outside, about ships and empires. That is typical of perceptual regions: someone names them for a purpose, and the name spreads.",
      {h:"Your turn 1"},
      "Think of a regional name that people use where you grew up or in the news, such as “the north”, “the coast” or “downtown”. In your notes, write where you think its edges are. Would everyone agree?"
    ]},
    {h:"One place, many regions", body:[
      "**A note on Your turn 1.** Almost always, people disagree a little about the edges. That is what makes a perceptual region.",
      "Any place belongs to many regions at once. Take a farming town in northern Nigeria. It is in a formal region (the Sahel, by rainfall) and a political region (a Nigerian state). It is also in a functional region (the market area of the nearest city) and in perceptual regions (“West Africa”, “the North”). Which region matters depends on the question you ask.",
      "Statistics are often published for regions too. A health report may give one figure for “East Africa” and another for “the Horn of Africa”. Different organizations put different countries in each group, so two reports can disagree simply because their regions differ. Before you compare two regional figures, check which places each region includes.",
      {h:"Your turn 2"},
      "Choose one town or city anywhere in the world. In your notes, name one formal, one functional and one perceptual region it belongs to.",
      {ex:"A city government publishes data for the city itself: the area inside its official border. A researcher wants to study the city’s **functional** region.\n\n**Step 1.** Use census data on where people live and where they work.\n**Step 2.** Mark every nearby town where at least a quarter of workers travel to the city each day.\n**Step 3.** Draw a line around the city and those towns.\n\nThe result is often much larger than the city’s official area. Many people who work in the city live outside it. So a statistic for the “city” can mean two different areas. Before you compare two cities, check which kind of region each statistic uses.", label:"Example: the city, or the city region?"},
      {table:[["Kind of region","What makes it a unit","Border"],["Formal","A shared feature","Often a zone of change; sharp for countries"],["Functional","Links to a node","Fades with distance from the node"],["Perceptual","A shared name and image","Different for different people"]]}
    ]},
    {h:"Common misconceptions", body:[
      "**A note on Your turn 2.** A large city often gives clear answers: its country or province (formal), its commuter area (functional) and a regional name such as “the coast” or “the south” (perceptual).",
      {table:[["Misconception","Closer to the truth"],["Regions are natural facts with fixed borders.","Regions are drawn by people, using a feature they chose. Different rules give different regions."],["Everything inside a functional region is similar.","Functional regions are defined by links to a node. The places inside can be very different."],["Perceptual regions are not real, so they don’t matter.","They shape how people think, travel, vote and invest, so they have real effects."],["A place belongs to only one region.","Every place belongs to many regions at the same time."]]}
    ]},
    {h:"Where you’ll see this", body:[
      "Apps and online services divide the world into regions all the time.",
      {table:[["What you see","Kind of region"],["“This video is not available in your region”","**Formal**: usually a country, where one set of laws or licenses applies"],["A delivery app’s service area","**Functional**: the area a shop or its riders can reach from a center"],["A phone network’s coverage map","**Functional**: the area each tower’s signal reaches"],["Prices in an app store","**Formal**: set country by country, so the same app can cost different amounts"],["A weather warning for “the coast” or “the north”","Often a **formal** region set by the weather service, described with **perceptual** names"]]}
    ]},
    {h:"Key terms", body:[
      {terms:["region-geography","formal-region","functional-region","perceptual-region","mental-map"]}
    ]}
   ],
   try:[
    {id:"e2u5-l4-x1", after:2, type:"mcq", q:"Two researchers map a “grassland region” in the same country. One uses satellite images of plants; the other uses rainfall records. Their maps don’t match exactly. Why?", options:[
      {t:"One of them must have made a mistake", why:"Not necessarily. Different rules give different borders, even when both are done carefully."},
      {t:"Grassland regions can’t be mapped", why:"They can. They just have zones of change at their edges."},
      {t:"Different rules draw the border in different places", ok:true, why:"Right. A formal region’s border depends on the feature and the threshold chosen."},
      {t:"Only the government can define a region, so researchers’ maps never match each other", why:"Governments define political regions, but anyone can define a formal region with a clear rule."}]},
    {id:"e2u5-l4-x2", after:4, type:"sort", q:"Sort each example into the **kind of region** it is.", buckets:["Formal","Functional","Perceptual"], items:[
      {t:"The area where a pizza shop delivers", b:1, why:"It is organized around the shop, its node."},
      {t:"The area where average yearly rain is under 250 mm", b:0, why:"It is defined by one shared feature."},
      {t:"“The Outback” in Australia", b:2, why:"People agree it exists but draw its edges differently."},
      {t:"A province of Argentina", b:0, why:"Everyone inside shares the same provincial government."},
      {t:"The towns whose workers commute to Nairobi", b:1, why:"They are linked to the city by daily travel."},
      {t:"“The Far East”", b:2, why:"A name based on a viewpoint, with no agreed edges."}]},
    {id:"e2u5-l4-x3", after:3, type:"number", q:"A planner surveys 2,400 workers in a town. **780** of them commute to a nearby city each day. What **percentage** commute to the city?", answer:32.5, tol:0.1, unit:"%", why:"780 ÷ 2,400 = 0.325. Multiply by 100: **32.5%**. A planner might use a share like this to decide whether the town is part of the city’s functional region.", wrongs:[{v:0.325, tol:0.001, why:"This is the share as a decimal. Multiply by 100 to get a percentage."},{v:307.7, tol:0.5, why:"This divides the wrong way (2,400 ÷ 780). Divide the part (780) by the whole (2,400)."}]},
    {id:"e2u5-l4-x4", after:4, type:"mcq", q:"Why do some writers prefer “West Asia” to “Middle East”?", options:[
      {t:"Because “Middle East” is a newer term", why:"“Middle East” has been used for more than a century. The objection is about viewpoint, not age."},
      {t:"Because the United Nations has banned “Middle East” in all of its official documents", why:"There is no such ban. Both names are widely used."},
      {t:"Because “West Asia” has an exact legal border", why:"“West Asia” is also drawn differently by different people."},
      {t:"It names the region from Europe’s viewpoint", ok:true, why:"Right. The region is “middle” and “east” only from a European viewpoint. “West Asia” names it by its own continent."}]},
    {id:"e2u5-l4-x5", after:5, type:"match", q:"A fishing town on the coast of Ghana belongs to many regions. Match each region to its kind.", pairs:[
      ["Ghana’s Central Region (a province)","Formal (political)","Everyone inside shares one regional government."],
      ["The area that sells its fish at one big city market","Functional","It is linked to the market, its node."],
      ["“West Africa”, as people use it in conversation","Perceptual","People share the name but not exact edges."],
      ["The coastal zone with a tropical wet-and-dry climate","Formal (physical)","It is defined by a shared climate."]]},
    {id:"e2u5-l4-x6", type:"explain", q:"Explain the difference between a formal region and a functional region, with one example of each from any part of the world.", size:"3–4 sentences", prompt:"A formal region is…", model:"A formal region is an area where a chosen feature is the same throughout, such as the Sahel, defined by its semi-dry climate and grassland. A functional region is an area linked to a central node by some activity, such as the towns whose workers commute to São Paulo each day. The places in a functional region can be very different from each other; what they share is the connection, not a feature. A functional region usually gets weaker with distance from the node.", points:["Defines formal region as sameness of a feature","Defines functional region as links to a node","Gives one correct example of each","Notes that functional regions are about connection, not sameness"]}
   ],
   apply:{intro:"These tasks help you see regions in maps and in everyday speech. Use any places you like.",
    tasks:[
     {t:"Three regions for one place", how:["Choose a town or city anywhere in the world.","Find one formal region, one functional region and one perceptual region it belongs to.","For each, write the feature, the node or the name that defines it."], write:"Place… formal region and its feature… functional region and its node… perceptual region and its name…"},
     {t:"Compare two maps of one region", how:["Search for two maps of the same named region, for example “map of the Middle East” or “map of Central Asia”, from two different publishers.","List the countries or areas that one map includes and the other leaves out."], write:"Region… map 1 by… map 2 by… included in one but not the other…"},
     {t:"A region name with a viewpoint", how:["Find a region name that describes a place from somewhere else (for example “Far East”, “Near East”, “the New World”).","Write from where it makes sense, and one other name used for the same area."], write:"Name… seen from… other name…"}
    ],
    proof:"One place placed in three kinds of region. Two maps of one region compared. One region name and its viewpoint."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “How Do I Describe Where I Am?”, part “Regions”", note:"Read it after this lesson. It explains formal, functional and vernacular (perceptual) regions with examples from the United States."}],
   sources:[{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press, ch. 1, “Regions”", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"},{t:"U.S.–Canada Power System Outage Task Force (2004), Final Report on the August 14, 2003 Blackout in the United States and Canada: Causes and Recommendations", url:"https://www.energy.gov/sites/prod/files/oeprod/DocumentsandMedia/BlackoutFinal-Web.pdf"},{t:"Koppes, C. R. (1976), Captain Mahan, General Gordon, and the Origins of the Term “Middle East”, Middle Eastern Studies 12(1): 95–98", url:"https://doi.org/10.1080/00263207608700307"},{t:"Davison, R. H. (1960), Where Is the Middle East?, Foreign Affairs 38(4): 665–675", url:"https://www.foreignaffairs.com/articles/middle-east/1960-07-01/where-middle-east"},{t:"Warf, B., ed. (2010), Encyclopedia of Geography, SAGE: “Mahan, Alfred Thayer (1840–1914)”", url:"https://doi.org/10.4135/9781412939591.n734"},{t:"Evered, K. T. (2017), Beyond Mahan and Mackinder: Situating Geography and Critical Geopolitics in Middle East Studies, International Journal of Middle East Studies 49(2): 335–339", url:"https://doi.org/10.1017/S0020743817000125"},{t:"Mahan, A. T. (1902), The Persian Gulf and International Relations, National Review 40: 27–45 (excerpts, annotated by G. Crouzet), Wilson Center Digital Archive", url:"https://digitalarchive.umd.edu/node/107806"}]
  },
  /* ===================== LESSON 5 · Maps as models ===================== */
  {id:"e2u5-l5", title:"Maps as models: what they show and what they leave out", minutes:75,
   hook:{q:"Many city metro maps show stations evenly spaced and lines running only straight or at 45° angles. Why do mapmakers draw them “wrong” on purpose?", options:["Because printing curved lines and true distances costs far too much money","Because the tunnels really are built in straight lines on an even grid","To make the routes and changes easy to follow, even though distances are not true","To hide the true position of the tunnels and stations, for security reasons"], answer:2, reveal:"**To make the routes easy to follow.** A metro rider needs to know the order of stations and where to change lines. True distances and curves would make the map harder to read. So the mapmaker leaves them out. Every map does something like this: it keeps what its purpose needs and drops the rest. This lesson explains how to read a map as a model."},
   goals:[
     "Explain why every map is a simplified model made for a purpose",
     "Name the main elements of a map and the question each one answers",
     "Tell a reference map from a thematic map",
     "Ask who made a map, when, from what data and for what purpose"
   ],
   learn:[
    {h:"A map drawn like a circuit", body:[
      {lead:"In 1931, Harry Beck, a draftsman who had worked for the London Underground since 1924, sketched a new map of the network in his spare time."},
      "Older maps drew the lines over a street map, at their true distances. In central London the stations were crowded together, and at the edges they were far apart.",
      "Beck drew the network as a diagram, based on the order of the stations and where the lines crossed, not on real distances. Lines ran only straight, at right angles or at 45°, and stations were evenly spaced.",
      "His first version, in 1931, was rejected. With encouragement from a former colleague, he kept working, and a refined version was accepted a year later. The first pocket edition came out in January 1933. 750,000 copies were printed, and passengers liked it at once.",
      "Beck left out true distance on purpose, and the map became easier to read. Metro maps in many cities still follow his idea, as the hook described."
    ]},
    {h:"Every map is a model", body:[
      {lead:"A map that showed everything would be as large as the world and just as confusing."},
      "A map is a **model** of part of the Earth: a small, simplified picture that keeps some things and leaves others out. A road map shows roads and towns but not every tree. A soil map shows soil types but not buildings. A metro map, a kind of [[schematic-map|schematic map]], shows stations and lines but not true distances.",
      "Mapmakers, called **cartographers**, make many choices. They **select** which features to show. They **simplify** shapes: a winding coast becomes a smoother line, a city becomes a dot. They **classify**: thousands of different buildings become one color for “urban area”. They choose **symbols**: blue for water, a cross for a hospital. Together, these choices are called [[cartographic-generalization|generalization]].",
      "Generalization also depends on scale. A map of a whole country can’t show every village, so it shows only the larger towns. A map of one district can show every village and even single buildings. When you move between maps of different scales, expect features to appear and disappear.",
      "Generalization is not lying. Without it, maps would be unreadable. But it means every map shows a point of view. The cartographer’s purpose shapes what you see and what you don’t.",
      "Harry Beck’s map, in the opening, shows all four choices: he **selected** the lines and stations, **simplified** their shapes, **classified** them by line, and gave each line a color **symbol**.",
      {key:"A map is a simplified model made by someone for a purpose. It always leaves things out."}
    ]},
    {h:"Reference maps and thematic maps", body:[
      "There are two broad kinds of map.",
      "A [[reference-map|reference map]] shows where things are: coasts, rivers, roads, towns, borders and place names. Atlases, road maps and the default view of a map app are reference maps. You use them to find places and routes.",
      "A [[thematic-map|thematic map]] shows one topic, or theme, across an area: rainfall, population density, election results, the spread of a disease, languages spoken. Lesson 8 teaches the main kinds of thematic map and how they can mislead.",
      "A topographic map is a detailed reference map. It also shows the height and shape of the land, usually with contour lines. National map agencies publish them, such as Survey of India, Geoscience Australia and Brazil’s IBGE."
    ]},
    {h:"The parts of a map", body:[
      "A well-made map tells you how to read it. Look for these elements. Each one answers a question.",
      {table:[["Element","Question it answers"],["Title","What does this map show?"],["[[map-legend|Legend (key)]]","What do the colors, lines and symbols mean?"],["Scale","How big is the area? How far is it between two points?"],["North arrow or grid","Which way is north?"],["Source","Where did the data come from?"],["Date","When were the data collected, or the map made?"],["Author or publisher","Who made it, and for whom?"],["Projection","How was the round Earth made flat? (Lesson 7)"]]},
      {fig:"<svg viewBox='0 0 340 330'><rect class='d-panel' x='8' y='8' width='324' height='314' rx='8' stroke-width='1.5'/><text x='170' y='32' text-anchor='middle'>Clinics in Valley District</text><text class='s' x='170' y='48' text-anchor='middle'>(title)</text><rect class='d-soft' x='20' y='58' width='300' height='160' stroke-width='1'/><path class='d-lup' d='M30 194C80 164 110 114 160 104C210 94 250 74 310 60L310 72C250 86 210 106 160 116C110 126 80 176 30 206Z' stroke-width='1.5'/><path class='d-ink' d='M40 90L120 140L200 150L300 200' stroke-width='2' fill='none' stroke-dasharray='8 3'/><circle class='d-rose' cx='120' cy='140' r='6' stroke-width='2'/><circle class='d-rose' cx='240' cy='170' r='6' stroke-width='2'/><circle class='d-rose' cx='190' cy='92' r='6' stroke-width='2'/><path class='d-inkf' d='M296 120L304 140L296 135L288 140Z'/><text x='296' y='112' text-anchor='middle'>N</text><rect class='d-sage' x='20' y='228' width='148' height='84' rx='6' stroke-width='1'/><text class='s' x='30' y='246'>Legend</text><circle class='d-rose' cx='36' cy='262' r='5' stroke-width='2'/><text class='s' x='48' y='266'>clinic</text><rect class='d-lup' x='28' y='278' width='18' height='8' stroke-width='1.5'/><text class='s' x='52' y='286'>river</text><path class='d-ink' d='M28 300H46' stroke-width='2' stroke-dasharray='6 3'/><text class='s' x='52' y='304'>main road</text><path class='d-ink' d='M184 248H304' stroke-width='2'/><path class='d-ink' d='M184 242V254M244 242V254M304 242V254' stroke-width='2'/><text class='s' x='184' y='270' text-anchor='middle'>0</text><text class='s' x='244' y='270' text-anchor='middle'>5</text><text class='s' x='304' y='270' text-anchor='middle'>10 km</text><text class='s' x='180' y='292'>Source: health office,</text><text class='s' x='180' y='308'>2025 data</text></svg>", alt:"An example map titled Clinics in Valley District. It shows a river, a dashed main road and three clinic dots, with a north arrow. Below are a legend explaining clinic, river and main road, a scale bar from 0 to 10 km, and a source line: health office, 2025 data.", cap:"A map that explains itself: title, legend, north arrow, scale bar, source and date."},
      "Not every map shows north at the top. North at the top is a custom, not a rule of nature. Some old maps from Europe put east at the top. In the twelfth century, the scholar al-Idrisi made a world map for the king of Sicily with south at the top. A map is not wrong because it faces another way, as long as it tells you how it is oriented."
    ]},
    {h:"Reading a map’s source and date", body:[
      "Two small elements matter most when you use a map as evidence: the **source** and the **date**.",
      "Look for two dates if you can: when the data were **collected**, and when the map was **made** or last updated. A map printed this year can still use census data from ten years ago. Online maps are updated often, but not every place is updated at the same speed. Busy city streets may change on the map within weeks. A small village may wait years.",
      "Without a source, you can’t check where the information came from. Without a date, you can’t tell whether it is still true. Rivers move, cities grow, borders change, and roads are built. A population map from 1990 is a fine history document but a poor guide to today.",
      {ex:"A post on social media shares a colorful map titled “Where people are moving”. It has a legend but no source, no date and no scale.\n\n**Step 1. Title and legend:** clear. You can see that red means “many people arriving”.\n**Step 2. Source:** missing. Was it a census, a survey, a company’s phone data, or a guess?\n**Step 3. Date:** missing. Is it this year, or twenty years ago?\n**Step 4. Scale and area:** missing. Is each colored area a city, a district or a country?\n\n**Conclusion:** the map may be accurate, but you can’t know. Treat it as a claim to check, not as evidence. Look for the original from a statistics office or a named research group.", label:"Example: checking a map before you trust it"},
      {h:"Your turn 1"},
      "Find any map in a news story, a textbook or a sign. In your notes, list which of the eight elements it has and which are missing."
    ]},
    {h:"Who makes maps, and why it matters", body:[
      "**A note on Your turn 1.** Maps in news stories often have a title, legend and source but leave out the scale and projection. Maps on social media often have none of them.",
      "Maps are made by governments, companies, researchers, campaigners and individuals. Each has a purpose. A tourist board’s map shows hotels and beaches; a mining company’s map shows mineral deposits; an emergency agency’s map shows flood zones and shelters.",
      "Because maps look scientific, people tend to trust them. That makes the cartographer’s choices powerful. A map can make a problem look large or small, a border look settled or disputed, a neighborhood look dangerous or safe. The geographer Mark Monmonier wrote a well-known book on this, *How to Lie with Maps* (first published in 1991). His point was not that maps are bad, but that readers should understand the choices behind them.",
      {ex:"A city’s official map and a map from a residents’ group both show the same neighborhood.\n\n**Official map:** shows main roads, the police station and the market. The informal settlement by the river is shown as empty land.\n**Residents’ map:** shows narrow paths, water taps, a clinic, a school and the houses by the river.\n\n**What does each leave out?** The official map leaves out the homes of many people. The residents’ map leaves out roads outside the neighborhood.\n**Why does it matter?** If planners use only the official map, the people by the river may be left out of plans for water, power and transport. Who makes the map affects who gets counted.", label:"Example: two maps of one neighborhood"},
      "Many maps today are made by volunteers. In OpenStreetMap, a free world map, people add roads, buildings and paths themselves. After disasters, volunteers have used satellite images to map buildings and roads quickly for rescue teams. Open, shared mapping lets many more people decide what appears on the map.",
      {h:"Mapping Haiti in 2010"},
      "The best-known case came after a powerful earthquake struck Haiti in 2010.",
      {list:["**The problem:** detailed maps of Port-au-Prince, the capital, were scarce, and many buildings and roads had been destroyed.","**What volunteers did:** volunteers around the world used satellite images to trace the roads, buildings and camps for displaced people into OpenStreetMap. Within three weeks, about 600 volunteers had built a base map of Haiti almost from scratch.","**Who used it:** aid organizations, among them United Nations agencies such as OCHA and UNICEF, used the map to plan help. A US search-and-rescue team loaded it onto its GPS units, and the World Bank later supported volunteer mapping missions.","**What came after:** the Humanitarian OpenStreetMap Team sent its first mission to Haiti in March 2010 and became a US nonprofit in August 2010. Today it organizes volunteer mapping for places in need."]},
      "The Haiti map showed things the older maps left out, such as camps and blocked roads. It is a clear case of who makes a map deciding what appears on it."
    ]},
    {h:"Where you’ll see this", body:[
      "You read map models every day, often without noticing.",
      {list:["**Map or satellite view.** Most map apps let you switch between a drawn map and satellite images. The drawn map is a generalized model. The satellite view shows what a camera saw on one day.","**Image dates.** Satellite and street photos in map apps can be years old. Some apps show the date an image was taken. Look for it before you trust a picture of a building or a road.","**Metro and bus maps.** Transit apps and station signs still use schematic maps like Beck’s.","**OpenStreetMap.** The OpenStreetMap website is free to use, and anyone who creates an account can add a missing path or building."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A good map shows everything.","A good map shows what its purpose needs, clearly. Leaving things out is part of making a map."],["North must be at the top.","North-up is a custom. A map can face any direction if it shows its orientation."],["If it is on a map, it is a fact.","Maps are models built from data and choices. Check the source, date and purpose."],["The legend is decoration.","Without a legend, colors and symbols can’t be read reliably."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["cartographic-generalization","reference-map","thematic-map","map-legend","schematic-map"]}
    ]}
   ],
   try:[
    {id:"e2u5-l5-x1", after:1, type:"mcq", q:"A hiking map shows trails, streams and huts but not the shops in the nearby town. What does this show?", options:[
      {t:"The mapmaker selected features to fit the map’s purpose", ok:true, why:"Right. Selection is part of generalization: hikers need trails and huts, not shops."},
      {t:"The map is incomplete and should not be used by anyone for any purpose", why:"Leaving out shops fits the map’s purpose. It is still a good hiking map."},
      {t:"The town has no shops", why:"A feature missing from a map doesn’t mean it is missing from the world."},
      {t:"It is a thematic map of shops", why:"It shows trails, streams and huts for finding the way, so it works as a reference map."}]},
    {id:"e2u5-l5-x2", after:2, type:"sort", q:"Is each map mainly a **reference map** or a **thematic map**?", buckets:["Reference map","Thematic map"], items:[
      {t:"A road atlas of Chile", b:0, why:"It shows where roads and towns are."},
      {t:"A map of average income by district in Indonesia", b:1, why:"It shows one theme across an area."},
      {t:"A map of where malaria cases were reported last year", b:1, why:"It shows the spread of one topic."},
      {t:"A topographic map with rivers, contours and villages", b:0, why:"It shows features and their positions."},
      {t:"A map of which languages are spoken in each region of Nigeria", b:1, why:"It shows one theme: language."}]},
    {id:"e2u5-l5-x3", after:3, type:"match", q:"Match each question to the map element that answers it.", pairs:[
      ["What do the blue dots mean?","Legend","The legend explains symbols and colors."],
      ["How far is it from the village to the clinic?","Scale","The scale converts map distance into real distance."],
      ["Is this information still up to date?","Date","The date tells you when the data were collected."],
      ["Can I check where these numbers came from?","Source","The source names the data’s origin."],
      ["Which way is north?","North arrow","The arrow or grid shows orientation."]]},
    {id:"e2u5-l5-x4", after:4, type:"spot", q:"A teacher describes a map shared online. Tap each sentence that is a **real reason for caution**.", ask:"a reason for caution", parts:[
      {t:"The map has a clear title.", flag:false, why:"A clear title is good, not a problem."},
      " ",
      {t:"It does not say where its data came from.", flag:true, why:"Without a source, you can’t check the data."},
      " ",
      {t:"It has south at the top and says so in a note.", flag:false, why:"Any orientation is fine if the map says what it is."},
      " ",
      {t:"There is no date anywhere on it.", flag:true, why:"Without a date, you can’t tell if the information is current."},
      " ",
      {t:"The legend explains every color.", flag:false, why:"A full legend is good."},
      " ",
      {t:"It was made by a group campaigning on the issue it shows.", flag:true, why:"This doesn’t make it wrong, but its purpose may shape its choices, so check it against other sources."}]},
    {id:"e2u5-l5-x5", after:5, type:"order", q:"Put the steps of making a thematic map in a sensible order.", items:[
      {t:"Decide the map’s purpose and audience", why:"The purpose guides every later choice."},
      {t:"Collect and check the data", why:"You need reliable data before you can map it."},
      {t:"Choose the area, scale and projection", why:"These set the frame for the map."},
      {t:"Select, simplify and classify the features", why:"Generalization comes once you know the frame."},
      {t:"Choose symbols and colors", why:"Symbols show the classified features."},
      {t:"Add title, legend, scale, source and date", why:"The finished map must explain itself to the reader."}]},
    {id:"e2u5-l5-x6", type:"explain", q:"Explain why “every map leaves things out” is not a reason to distrust all maps, but is a reason to read maps carefully.", size:"3–4 sentences", prompt:"Every map is a model…", model:"Every map is a simplified model, so the cartographer must select, simplify and classify features to fit a purpose. Without this generalization, maps would be too crowded to read, so leaving things out is normal and useful. But the choices reflect who made the map and why, so they can make something look bigger, smaller or more settled than it is. So we should check the title, legend, source, date and maker before we use a map as evidence.", points:["Says maps are simplified models","Explains that generalization makes maps readable","Says choices reflect the maker’s purpose","Names elements to check, such as source and date"]}
   ],
   apply:{intro:"These tasks train you to read maps as models. Any maps will do: from a newspaper, a textbook, a sign or the internet.",
    tasks:[
     {t:"Audit two maps", how:["Find two maps on different topics.","For each, check the eight elements: title, legend, scale, north arrow, source, date, author and projection.","Write which are present and which are missing."], write:"Map 1… present… missing… Map 2… present… missing…"},
     {t:"What was left out?", how:["Look at a map app in its default view, then in its satellite view, for the same area.","List three things you can see in the satellite view that the map view leaves out, or shows only as a symbol."], write:"Area… left out or simplified 1… 2… 3…"},
     {t:"Same area, two purposes", how:["Find two maps of the same city or area made for different purposes (for example a tourist map and a transit map).","Write what each one shows and what each leaves out, and why."], write:"Area… map A purpose… shows… leaves out… map B purpose… shows… leaves out…"}
    ],
    proof:"Two maps checked for their elements. Three features that a map view leaves out. Two maps of one area compared by purpose."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Mapping the World”", note:"Read it after this lesson and Lessons 6 and 7. It covers why maps distort and how scale is shown."}],
   sources:[{t:"London Transport Museum, A brief history of the pocket Underground map", url:"https://ltmuseum.co.uk/blog/brief-history-pocket-underground-map"},{t:"Raposo, P. (2017), Scale and Generalization, Geographic Information Science & Technology Body of Knowledge (UCGIS)", url:"https://doi.org/10.22224/gistbok/2017.4.3"},{t:"Monmonier, M. (2018), How to Lie with Maps, 3rd ed., University of Chicago Press (1st ed. 1991)", url:"https://press.uchicago.edu/ucp/books/book/chicago/H/bo27400568.html"},{t:"Ahmad, S. M. (1992), Cartography of al-Sharif al-Idrisi, in Harley and Woodward (eds.), The History of Cartography, vol. 2, book 1, University of Chicago Press", url:"https://www.press.uchicago.edu/books/hoc/HOC_V2_B1/HOC_VOLUME2_Book1_chapter7.pdf"},{t:"Soden, R. and Palen, L. (2014), From Crowdsourced Mapping to Community Mapping: The Post-Earthquake Work of OpenStreetMap Haiti, COOP 2014, Springer", url:"https://cmci.colorado.edu/~palen/palen_papers/HaitiCOOP_Final.pdf"},{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press, ch. 1, “Mapping the World”", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"},{t:"London Transport Museum, Transforming the Tube map: Harry Beck’s iconic design", url:"https://ltmuseum.co.uk/collections/stories/design/transforming-tube-map-harry-becks-iconic-design"}]
  },
  /* ===================== LESSON 6 · Scale ===================== */
  {id:"e2u5-l6", title:"Map scale: from map distance to real distance", minutes:80,
   hook:{q:"Which map is called “large scale”: a map of one neighborhood, or a map of the whole world?", options:["The world map, because it shows a large area","Both are the same scale, if they are printed on the same size of paper","The neighborhood map, because things on it are drawn large","Neither: the words “large scale” are used only for globes, not maps"], answer:2, reveal:"**The neighborhood map.** It sounds backward, but “large scale” means that things are drawn large: a street is wide enough to see, and a house is a shape, not a dot. So a large-scale map shows a **small** area in detail. A world map is small scale: whole countries are drawn small. This lesson explains why, and how to use scale to measure real distances."},
   goals:[
     "Read a map scale written as a ratio, in words or as a bar",
     "Convert a map distance to a real distance, and a real distance to a map distance",
     "Tell a large-scale map from a small-scale map without mixing them up",
     "Tell map scale from geographic scale (local, national, global)"
   ],
   learn:[
    {h:"Measuring Tibet in footsteps", body:[
      {lead:"In 1865, a man from the Himalaya set out to measure the road to Lhasa, in Tibet, by counting his own steps."},
      "His name was Nain Singh. He worked for the Survey of India, the mapping agency of British-ruled India. Tibet’s rulers did not let Europeans in, so the Survey trained local men to travel in disguise, as traders or pilgrims. They were called “pundits”.",
      {table:[["Tool","What Nain Singh used it for"],["Steps of the same length","Measuring distance: about 2,000 steps to a mile, counted all day"],["Prayer beads with 100 beads, not the usual 108","Counting: one bead for every 100 steps"],["A prayer wheel","Hiding his notes and his compass"],["Observations of the stars","Finding his position"],["A thermometer in boiling water","Finding height above sea level: water boils at a lower temperature higher up"]]},
      "He reached Lhasa on January 10, 1866. His observations gave its position and its height. In 1877 the Royal Geographical Society in London gave him its Patron’s Medal.",
      "Every map starts from real distances like his. Scale is the rule that turns them into centimeters on paper."
    ]},
    {h:"What scale means", body:[
      {lead:"Every map is smaller than the place it shows. Scale tells you how much smaller."},
      "[[map-scale|Map scale]] is the relationship between a distance on the map and the same distance on the ground. The companion textbook calls it “a ratio of the length or distance on the map versus the length or distance on the Earth.”",
      "Scale is shown in three ways. Each says the same thing in a different form.",
      {table:[["Form","Example","How to read it"],["Ratio (representative fraction)","1:50,000","1 unit on the map is 50,000 of the same units on the ground"],["Verbal (in words)","1 cm to 0.5 km","1 cm on the map is 0.5 km on the ground"],["[[scale-bar|Bar (graphic)]]","A ruler line marked 0 – 1 – 2 km","Measure against the bar"]]},
      "The ratio is also called the [[representative-fraction|representative fraction]], because it can be written as a fraction: 1/50,000. The ratio has **no units**. It works for centimeters, inches or any other unit, as long as you use the same unit on both sides."
    ]},
    {h:"Converting map distance to real distance", body:[
      "To use a ratio scale, multiply the map distance by the second number. Then convert the units.",
      {ex:"On a map at **1:50,000**, two villages are **4 cm** apart. How far apart are they on the ground?\n\n**Step 1. Multiply:** 4 cm × 50,000 = 200,000 cm on the ground.\n**Step 2. Convert to meters:** there are 100 cm in a meter, so 200,000 ÷ 100 = 2,000 m.\n**Step 3. Convert to kilometers:** there are 1,000 m in a kilometer, so 2,000 ÷ 1,000 = **2 km**.\n\nShortcut: there are 100,000 cm in a kilometer. So 200,000 cm ÷ 100,000 = 2 km.", label:"Example: map distance to real distance"},
      "Many countries publish official topographic maps in a series at a fixed scale, such as 1:50,000 or 1:25,000. These scales are popular because the arithmetic is easy and the maps show enough detail for walking, farming and planning.",
      "The shortcut is useful: **100,000 cm = 1 km**. So on a 1:100,000 map, 1 cm is exactly 1 km. On a 1:50,000 map, 1 cm is half a kilometer. On a 1:25,000 map, 1 cm is a quarter of a kilometer, or 250 m.",
      {tip:"In the United States, some maps use inches. A scale of 1:63,360 means 1 inch to 1 mile, because a mile has 63,360 inches. The method is the same: multiply, then convert."}
    ]},
    {h:"Going the other way: real distance to map distance", body:[
      "Sometimes you know the real distance and want to know how long it will be on the map. Then you **divide** by the scale number.",
      {ex:"A new road will be **12 km** long. How long will it be on a map at **1:200,000**?\n\n**Step 1. Convert to centimeters:** 12 km × 100,000 = 1,200,000 cm.\n**Step 2. Divide by the scale number:** 1,200,000 ÷ 200,000 = **6 cm**.\n\nCheck: 6 cm × 200,000 = 1,200,000 cm = 12 km. Correct.", label:"Example: real distance to map distance"},
      "A **verbal scale** can be changed into a ratio in the same way. “1 cm to 5 km” means 1 cm to 5 × 100,000 = 500,000 cm. So the ratio is **1:500,000**.",
      {ex:"Nain Singh counted about **2,000 steps** to a mile. Suppose he counted **10,000 steps** between two villages. How long would that road be on a map at **1:250,000**?\n\n**Step 1. Steps to miles:** 10,000 ÷ 2,000 = 5 miles.\n**Step 2. Miles to kilometers:** a mile is about 1.6 km, so 5 × 1.6 = 8 km.\n**Step 3. Kilometers to centimeters:** 8 × 100,000 = 800,000 cm.\n**Step 4. Divide by the scale number:** 800,000 ÷ 250,000 = **3.2 cm**.\n\nA long day’s walk becomes 3.2 cm on paper. (Invented numbers, to show the method.)", label:"Example: from footsteps to a map"},
      {fig:"<svg viewBox='0 0 340 300'><text x='170' y='22' text-anchor='middle'>Top: a bar scale. Below: two map views</text><path class='d-ink' d='M30 56H310' stroke-width='2'/><rect class='d-inkf' x='30' y='50' width='70' height='12'/><rect class='d-panel' x='100' y='50' width='70' height='12' stroke-width='1.5'/><rect class='d-inkf' x='170' y='50' width='70' height='12'/><rect class='d-panel' x='240' y='50' width='70' height='12' stroke-width='1.5'/><text class='s' x='30' y='80' text-anchor='middle'>0</text><text class='s' x='100' y='80' text-anchor='middle'>1</text><text class='s' x='170' y='80' text-anchor='middle'>2</text><text class='s' x='240' y='80' text-anchor='middle'>3</text><text class='s' x='310' y='80' text-anchor='middle'>4 km</text><rect class='d-sage' x='10' y='104' width='150' height='150' rx='6' stroke-width='1.5'/><path class='d-ink' d='M10 170H160M70 104V254' stroke-width='6' fill='none'/><rect class='d-gold' x='86' y='120' width='26' height='20' stroke-width='1'/><rect class='d-gold' x='120' y='120' width='26' height='20' stroke-width='1'/><rect class='d-gold' x='86' y='190' width='26' height='20' stroke-width='1'/><rect class='d-gold' x='20' y='190' width='36' height='24' stroke-width='1'/><text x='85' y='274' text-anchor='middle'>Large scale</text><text class='s' x='85' y='290' text-anchor='middle'>1:5,000 · small area</text><rect class='d-sage' x='180' y='104' width='150' height='150' rx='6' stroke-width='1.5'/><path class='d-lup' d='M190 120C230 160 260 180 320 240' stroke-width='3' fill='none'/><circle class='d-inkf' cx='220' cy='150' r='3'/><circle class='d-inkf' cx='290' cy='200' r='3'/><circle class='d-inkf' cx='250' cy='230' r='3'/><circle class='d-inkf' cx='300' cy='130' r='3'/><text x='255' y='274' text-anchor='middle'>Small scale</text><text class='s' x='255' y='290' text-anchor='middle'>1:5,000,000 · large area</text></svg>", alt:"At the top, an example bar scale from 0 to 4 km in alternating dark and light blocks. Below, two square map views. The left one, labeled large scale, 1:5,000 and small area, shows wide streets and individual buildings. The right one, labeled small scale, 1:5,000,000 and large area, shows a river as a thin line and towns as dots.", cap:"A bar scale stays correct when a map is enlarged or shrunk. Large-scale maps show a small area in detail; small-scale maps show a large area with little detail."}
    ]},
    {h:"Large scale and small scale", body:[
      "This is the part people mix up most often, so go slowly.",
      "Think of the representative fraction as a real fraction. **1/5,000** is a much larger number than **1/5,000,000**, just as 1/2 is larger than 1/100. So a 1:5,000 map has a **larger scale** than a 1:5,000,000 map.",
      {table:[["","Large-scale map","Small-scale map"],["Example ratio","1:5,000 or 1:25,000","1:1,000,000 or 1:50,000,000"],["Area shown","Small (a town, a park)","Large (a country, the world)"],["Detail","High: buildings, paths","Low: cities are dots"],["Things are drawn…","large","small"]]},
      "A simple rule: **large scale, large detail, small area. Small scale, small detail, large area.** A [[large-scale-map|large-scale map]] of a town shows each building; a [[small-scale-map|small-scale map]] of the world shows that town as a dot or not at all.",
      "When you zoom in on a phone map, you are moving to a **larger** scale. As you zoom in, the map also shows more features: small streets, building outlines and shop names. This is generalization changing with scale, as Lesson 5 described.",
      "Watch the scale bar in the corner: it changes as you zoom.",
      {ex:"The same **1 km** road is drawn on two maps.\n\n**Map A, 1:25,000:** 1 km = 100,000 cm, and 100,000 ÷ 25,000 = **4 cm** on the map.\n**Map B, 1:250,000:** 100,000 ÷ 250,000 = **0.4 cm** on the map.\n\nOn Map A, the road is long enough to show its bends, the houses beside it and a footbridge. On Map B, it is a short line, and the houses can’t be shown. Map A is the **larger** scale: things are drawn ten times longer. Map B is the **smaller** scale, but it covers an area 100 times larger on the same size of paper.", label:"Example: one road at two scales"},
      {warn:"Why the bar scale is safer: suppose a map printed at 1:50,000 is enlarged on a copier or shown on a bigger screen. Then the ratio printed on it is no longer true. The bar scale grows with the map, so it stays correct."},
      {h:"Your turn 1"},
      "Open a map app. Zoom out until you can see a whole country, then zoom in on one street. Each time, note the distance shown on the scale bar. Which view was larger scale?"
    ]},
    {h:"Map scale and geographic scale", body:[
      "**A note on Your turn 1.** The street view was larger scale: things were drawn larger, and the scale bar showed a shorter distance, such as 50 m instead of 500 km.",
      "Geographers also use “scale” in a second way. [[geographic-scale|Geographic scale]] (also called the scale of analysis) means the **size of the area being studied**: local, regional, national or global. A study of “migration at the global scale” looks at the whole world.",
      "Be careful: the two meanings run in **opposite directions**. In everyday speech, a “large-scale” study or event covers a large area, such as large-scale flooding. In map scale, a “large-scale map” covers a small area. When you read “scale”, ask which meaning is used.",
      "Geographic scale matters because patterns can change with it. A country may have falling poverty overall, while poverty grows in some of its districts. A city may look evenly crowded on a national map but have empty and crowded neighborhoods on a local map. Good geographers check more than one scale."
    ]},
    {h:"Where you’ll see this", body:[
      "Scale shows up far beyond paper maps.",
      {table:[["Where","Scale in action"],["Map apps","The scale bar changes as you zoom. Some apps also let you measure a distance by tapping two points."],["Floor plans","Architects draw plans to scale. At 1:100, for example, 1 cm on the plan is 1 m in the building."],["Satellite images","The ground size of one pixel, the resolution, works like a scale (Lesson 9)."],["News about “large-scale” events","Here “large-scale” means geographic scale: a large area."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A large-scale map shows a large area.","A large-scale map shows a small area in large detail. 1:5,000 is larger scale than 1:5,000,000."],["The scale ratio is in kilometers.","The ratio has no units. Use the same unit on both sides, then convert."],["The ratio stays correct if a map is enlarged.","Enlarging changes the ratio. A bar scale grows with the map and stays correct."],["“Scale” always means the same thing.","Map scale and geographic scale are different ideas, and “large-scale” means opposite things in each."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["map-scale","representative-fraction","scale-bar","large-scale-map","small-scale-map","geographic-scale"]}
    ]}
   ],
   try:[
    {id:"e2u5-l6-x1", after:2, type:"number", q:"On a map at **1:250,000**, a river crossing and a town are **3.5 cm** apart. How far apart are they on the ground, in **kilometers**?", answer:8.75, tol:0.01, unit:"km", why:"3.5 × 250,000 = 875,000 cm. 875,000 ÷ 100,000 = **8.75 km**.", wrongs:[{v:875000, tol:0, why:"This is the distance in centimeters. Divide by 100,000 to get kilometers."},{v:87.5, tol:0.01, why:"This divides by 10,000. There are 100,000 cm in a kilometer."},{v:8750, tol:0, why:"This is the distance in meters. Divide by 1,000 again to get kilometers."}]},
    {id:"e2u5-l6-x2", after:3, type:"number", q:"A hiking trail is **18 km** long. How long will it be on a map at **1:50,000**, in **centimeters**?", answer:36, tol:0.1, unit:"cm", why:"18 km × 100,000 = 1,800,000 cm. 1,800,000 ÷ 50,000 = **36 cm**.", wrongs:[{v:0.36, tol:0.001, why:"Check the conversion: 18 km is 1,800,000 cm, not 18,000 cm."},{v:3.6, tol:0.01, why:"This uses 1 km = 10,000 cm. There are 100,000 cm in a kilometer."}]},
    {id:"e2u5-l6-x3", after:3, type:"mcq", q:"A map says “**1 cm to 2 km**”. Which ratio is the same scale?", options:[
      {t:"1:200,000", ok:true, why:"Right. 2 km = 2 × 100,000 cm = 200,000 cm, so the ratio is 1:200,000."},
      {t:"1:2", why:"This leaves out the unit change. 2 km is 200,000 cm, not 2 cm."},
      {t:"1:2,000", why:"This converts 2 km to meters (2,000 m), but the map side is in centimeters. Both sides need the same unit."},
      {t:"1:20,000,000", why:"This is 100 times too big. 2 km is 200,000 cm."}]},
    {id:"e2u5-l6-x4", after:4, type:"sort", q:"Sort the maps into **larger scale** and **smaller scale** in each pair. Put the map with more detail of a smaller area in “Larger scale”.", buckets:["Larger scale","Smaller scale"], items:[
      {t:"1:10,000 (from the pair 1:10,000 and 1:1,000,000)", b:0, why:"1/10,000 is a larger fraction than 1/1,000,000."},
      {t:"1:1,000,000 (from the same pair)", b:1, why:"It shows a larger area with less detail."},
      {t:"A plan of one hospital", b:0, why:"A small area in great detail."},
      {t:"A map of all of South America", b:1, why:"A very large area with little detail."},
      {t:"A phone map zoomed in on one street", b:0, why:"Zooming in moves to a larger scale."},
      {t:"A world map on a classroom wall", b:1, why:"The whole world on one sheet is very small scale."}]},
    {id:"e2u5-l6-x5", after:4, type:"mcq", q:"Hana photocopies a map printed at 1:20,000 and enlarges it to twice the size. What happens?", options:[
      {t:"The ratio 1:20,000 is still correct", why:"Enlarging changes the ratio, because the same ground distance now takes twice as much paper."},
      {t:"Both the bar and the ratio are now wrong, so the copy can’t be used to measure", why:"The bar is enlarged together with the map, so it still matches."},
      {t:"The bar still works; the printed ratio doesn’t", ok:true, why:"Right. The bar grows with the map, so it stays correct. The real scale is now 1:10,000, but the printed number still says 1:20,000."},
      {t:"The map now shows twice as much area", why:"It shows the same area, just drawn bigger."}]},
    {id:"e2u5-l6-x6", after:5, type:"spot", q:"Tap each sentence where **“scale”** is used **incorrectly**.", ask:"incorrect", parts:[
      {t:"The flood was a large-scale disaster that covered three provinces.", flag:false, why:"Correct everyday use: geographic scale, a large area."},
      " ",
      {t:"For walking in the old town, we need a small-scale map with every alley on it.", flag:true, why:"A map with every alley shows a small area in detail: that is a large-scale map."},
      " ",
      {t:"A 1:25,000 map has a larger scale than a 1:250,000 map.", flag:false, why:"Correct: 1/25,000 is the larger fraction."},
      " ",
      {t:"A world map at 1:100,000,000 is a large-scale map because it shows the whole world.", flag:true, why:"Showing a large area makes it a small-scale map."},
      " ",
      {t:"The study looked at poverty at the national and the local scale.", flag:false, why:"Correct use of geographic scale."}]},
    {id:"e2u5-l6-x7", type:"explain", q:"Explain to a friend why a map of one neighborhood is “large scale” and a world map is “small scale”.", size:"2–4 sentences", prompt:"Think of the scale as a fraction…", model:"Think of the scale as a fraction: 1:5,000 is 1/5,000, which is much bigger than 1/50,000,000. The neighborhood map has the bigger fraction, so things are drawn large: you can see streets and buildings. The world map has a tiny fraction, so everything is drawn small and cities become dots. So large scale means large detail of a small area, and small scale means little detail of a large area.", points:["Treats the ratio as a fraction","Says a bigger fraction means things are drawn larger","Links large scale to small area and more detail","Links small scale to large area and less detail"]}
   ],
   apply:{intro:"These tasks give you practice with real scales. A ruler or a phone’s measuring app is enough.",
    tasks:[
     {t:"Measure with a scale bar", how:["Find a map with a scale bar: a printed map, a map in a book, or a screenshot from a map app.","Measure the distance between two places with a ruler.","Use the scale bar to convert it to a real distance.","If possible, check it with the map app’s measure-distance tool."], write:"Map… two places… map distance… real distance from the bar… checked distance…"},
     {t:"Find three scales", how:["Find three maps of very different areas: a building or campus, a city, and a country or continent.","Write each one’s scale, or estimate it from its scale bar.","Put them in order from largest scale to smallest scale."], write:"Map A scale… Map B scale… Map C scale… order from largest to smallest…"},
     {t:"One question, two scales", how:["Choose a topic such as rainfall, population or income.","Find a map of it at the national scale and another at a local scale.","Write one thing the local map shows that the national map hides."], write:"Topic… national map shows… local map shows… what the national map hides…"}
    ],
    proof:"One distance measured with a scale bar. Three maps ordered from largest to smallest scale. One topic compared at two geographic scales."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Mapping the World” (the part on scale)", note:"Read it after this lesson. It compares 1:10,000 and 1:100,000 maps and uses “scale” for the spatial extent of a topic too."}],
   sources:[{t:"USGS, Map Scales (fact sheet)", url:"https://pubs.usgs.gov/fs/2002/0015/report.pdf"},{t:"Raposo, P. (2017), Scale and Generalization, Geographic Information Science & Technology Body of Knowledge (UCGIS)", url:"https://doi.org/10.22224/gistbok/2017.4.3"},{t:"Whipple Museum of the History of Science, University of Cambridge, Pundits and the Great Game", url:"https://www.whipplemuseum.cam.ac.uk/explore-whipple-collections/astronomy-and-empire/local-knowledge/pundits-and-great-game"},{t:"Hedin, S. (1917), Southern Tibet, vol. 2, ch. 16 “The Pundits of Montgomerie” (Toyo Bunko scan)", url:"https://dsr.nii.ac.jp/toyobunko/VII-1-62/V-2/page/0154.html.en"},{t:"Royal Geographical Society, Gold Medal recipients 1832–2026", url:"https://www.rgs.org/media/glmb2es0/gold-medalists-1832-2026.pdf"},{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press, ch. 1, “Mapping the World”", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"},{t:"Waller, D. (1990), The Pundits: British Exploration of Tibet and Central Asia, University Press of Kentucky", url:"https://core.ac.uk/download/232564131.pdf"}]
  },
  /* ===================== LESSON 7 · Projections ===================== */
  {id:"e2u5-l7", title:"Projections: flattening a round Earth", minutes:85,
   hook:{q:"On many classroom world maps, Greenland looks about as big as Africa. How do their real areas compare?", options:["They are about the same size","Greenland is about twice as large","Africa is about 3 times as large","Africa is about 14 times as large"], answer:3, reveal:"**Africa is about 14 times as large.** Greenland is about 2.2 million km²; Africa is about 30 million km². The maps that make them look similar use the Mercator projection, which stretches areas far from the equator. This lesson explains why every flat map must distort the Earth somehow, and why people argue about which distortion to choose."},
   goals:[
     "Explain why no flat map can show the round Earth without distortion",
     "Name the four properties a projection can keep: area, shape, distance and direction",
     "Compare Mercator, equal-area and compromise projections: what each keeps and what each loses",
     "Describe the debate about Mercator maps fairly, using Greenland and Africa"
   ],
   learn:[
    {h:"A new map in Boston’s classrooms", body:[
      {lead:"In March 2017, the public schools of Boston, in the United States, began to put up a different world map in their classrooms."},
      "For years, many classrooms had used world maps on the Mercator projection. The school district added maps on the Gall–Peters projection, which shows countries at their true relative sizes.",
      
      "Many cartographers have criticized Gall–Peters, because it stretches shapes so much.",
      "This debate comes back later in this lesson."
    ]},
    {h:"The orange-peel problem", body:[
      {lead:"Try to flatten the peel of an orange without tearing or stretching it. You can’t."},
      "The Earth is close to a sphere. A sphere’s surface curves in every direction, so it can’t be laid flat without stretching, squeezing or cutting it. This is a fact of geometry, not a weakness of mapmakers.",
      "A [[map-projection|map projection]] is a method for showing the curved surface of the Earth on a flat surface. Every projection uses mathematics to move each point from the globe to the flat map. And every projection distorts something.",
      "A **globe** is the only map that keeps everything true at once. But a globe is hard to carry, you can see only half of it at a time, and it is too small for local detail. So we use flat maps, and we choose which distortions we can accept.",
      {key:"Every flat map of the Earth distorts something. A projection is a choice about what to keep true and what to give up."}
    ]},
    {h:"Four things a projection can keep", body:[
      "Cartographers talk about four properties. A flat map can keep some of them, but never all four everywhere.",
      {table:[["Property","Kept true means…","Useful for"],["Area","Regions have the right sizes compared with each other","Comparing sizes, maps of population or forests"],["Shape","Small areas have their true shapes and angles","Navigation, weather maps, local maps"],["Distance","Distances are true from one point or along some lines","Measuring how far places are from a center"],["Direction","Directions are true from one point, or compass bearings are straight lines","Navigation, air routes"]]},
      "A projection that keeps shapes of small areas and true angles is called [[conformal-projection|conformal]]. A projection that keeps areas in the right proportion is called [[equal-area-projection|equal-area]]. **No flat map can be both conformal and equal-area.** That is the central trade-off.",
      "A third group, [[compromise-projection|compromise projections]], keeps none of the properties perfectly. Instead, it keeps all the distortions moderate, so the world “looks about right”."
    ]},
    {h:"Mercator: true angles, stretched areas", body:[
      "In **1569**, the Flemish mapmaker Gerardus Mercator published a world map for sailors. On the [[mercator-projection|Mercator projection]], a line of constant compass direction is a straight line. A navigator could draw a straight line between two ports, read its angle and steer by that compass bearing. For sea travel, this was a great advance.",
      {h:"The 1569 map itself"},
      {table:[["",""],["Maker","Gerardus Mercator, in the town of Duisburg, in today’s Germany"],["Title (in Latin, shortened)","“A new and enlarged description of the Earth, corrected for the use of sailors”"],["Size","Printed on separate sheets. Put together, about 2 meters wide."],["Purpose","Sailing by compass: a straight line on the map is a line of constant compass bearing."],["What it could not show","The poles. Mercator drew the far north as a separate small map."]]},
      "To make this work, Mercator kept the meridians as straight, parallel lines. On a globe, meridians meet at the poles. So the map has to stretch places east–west more and more as they get farther from the equator. To keep shapes right, it stretches them north–south by the same amount. The result: shapes of small areas are right, but **areas grow larger and larger toward the poles**. The poles themselves can’t be shown at all.",
      {ex:"How much does Mercator enlarge areas? The stretch depends on latitude.\n\n- At the equator: about **1×** (no change).\n- At 30°: about **1.3×**.\n- At 60°: about **4×**.\n- At 70°: about **8.5×**.\n- At 80°: about **33×**.\n\nMuch of Greenland is between 60° N and 80° N, so it is drawn many times too large. All of Africa is within about 37° of the equator, so it is drawn only a little too large.\n\n**Real areas:** Greenland is about 2.17 million km² (the UN Statistics Division gives 2.18 million). Africa is about 30.4 million km² (published totals range from about 29.8 to 30.4 million).\n**Ratio:** 30.4 ÷ 2.17 ≈ **14**, and even 29.8 ÷ 2.18 ≈ 13.7. Africa is about 14 times larger, but on a Mercator map they look similar.", label:"Example: Greenland and Africa on a Mercator map"},
      "Mercator is still the right tool for some jobs. Sea charts use it. Most online street maps use a version of it, called **Web Mercator**. When you zoom in on a city, streets meet at their true angles and buildings keep their shapes. Within one city the size distortion is tiny. The problem appears when the same projection is used for a **whole-world** map that people use to compare sizes."
    ]},
    {h:"Equal-area and compromise projections", body:[
      "**Equal-area projections** keep sizes in the right proportion, so Africa looks 14 times as large as Greenland. To do this, they must distort shapes, especially near the edges.",
      {list:["The **Gall–Peters** projection is a rectangular equal-area map. James Gall described it in 1855. Arno Peters presented it again in 1967 and promoted it widely in the 1970s as a fairer map of the world. Countries near the equator look tall and thin; countries far from it look wide and flat.","The **Equal Earth** projection was published in 2018 by three cartographers, Bojan Šavrič, Tom Patterson and Bernhard Jenny. It is equal-area but has rounded sides, so shapes look more natural than on Gall–Peters."]},
      "**Compromise projections** accept a little distortion of everything. The **Robinson** projection (1963) and the **Winkel tripel** projection (1921) are common in atlases. The National Geographic Society has used the Winkel tripel for its world maps since 1998.",
      {fig:"<svg viewBox='0 0 340 390'><text x='170' y='20' text-anchor='middle'>Three ways to flatten the world</text><rect class='d-panel' x='40' y='34' width='260' height='92' stroke-width='2'/><path class='d-soft' d='M40 66H300M40 94H300M40 48H300M40 112H300' stroke-width='1' fill='none'/><path class='d-ink' d='M40 80H300' stroke-width='2' fill='none'/><text class='s' x='170' y='142' text-anchor='middle'>Mercator: parallels spread out toward the poles.</text><text class='s' x='170' y='158' text-anchor='middle'>Keeps angles; enlarges areas far from the equator.</text><path class='d-sage' d='M76 180H264C296 200 304 236 304 236C304 236 296 272 264 292H76C44 272 36 236 36 236C36 236 44 200 76 180Z' stroke-width='2'/><path class='d-ink' d='M36 236H304' stroke-width='2' fill='none'/><path class='d-soft' d='M44 206H296M44 266H296' stroke-width='1' fill='none'/><text class='s' x='170' y='310' text-anchor='middle'>Equal Earth: parallels closer toward the poles.</text><text class='s' x='170' y='326' text-anchor='middle'>Keeps areas; bends shapes near the edges.</text><text x='170' y='352' text-anchor='middle'>Compromise (Robinson, Winkel tripel):</text><text class='s' x='170' y='372' text-anchor='middle'>a little distortion of everything, none exact</text></svg>", alt:"Two simple world outlines. Top: a Mercator rectangle. Its lines of latitude get farther apart toward the top and bottom. It keeps angles but makes areas far from the equator too large. Middle: an Equal Earth outline with a flat top and bottom and rounded sides. Its lines of latitude get closer together toward the poles. It keeps areas but bends shapes near the edges. A note below says that compromise maps, such as Robinson and Winkel tripel, have a little distortion of everything.", cap:"Mercator spreads the parallels apart near the poles, so areas grow. Equal-area maps squeeze them together, so areas stay true but shapes bend."}
    ]},
    {h:"The Mercator debate, fairly", body:[
      "People have argued about world map projections for decades. Here are the main positions.",
      "**Critics of Mercator world maps** say the projection makes Europe and North America look too large. It makes Africa, South Asia and South America look too small. They argue that seeing such maps in schools for years can shape how people think about the importance of places. In February 2026, the Assembly of the African Union endorsed the “Correct the Map of Africa” initiative. It asks schools, media and organizations to use projections that show Africa’s true size, such as Equal Earth. On September 4, 2026, the UN General Assembly passed a resolution with the same aim, by 164 votes to 1, with 6 abstentions.",
      "**Many cartographers** agree that Mercator is a poor choice for world maps of size or of data. But they add three points. First, Mercator is still the best choice for navigation and zoomable street maps. Second, every alternative distorts something else. Third, rectangular equal-area maps such as Gall–Peters distort shapes heavily. Around 1990, leading North American cartographers, such as Arthur Robinson, argued against using **any** rectangular world map, Mercator or Gall–Peters, for general world maps.",
      "Boston’s choice in 2017, in the opening, shows both sides at once. It answered the critics of Mercator, and it drew criticism from cartographers who dislike rectangular equal-area maps.",
      "What do these views share? Almost everyone agrees that a projection should **fit its purpose**, and that map readers should know which projection they are looking at. The disagreement is mostly about which projection should be the everyday “default” world map.",
      {h:"Your turn 1"},
      "Open the website thetruesize.com, or a similar tool. Drag one country from near the equator toward a pole. Then drag one from near a pole toward the equator. In your notes, write how their drawn size changes."
    ]},
    {h:"Choosing a projection", body:[
      "**A note on Your turn 1.** Countries grow as you drag them toward a pole and shrink as you drag them toward the equator. The tool redraws them on a Mercator map at each new latitude.",
      {table:[["Purpose","A suitable kind of projection"],["Compare the sizes of countries or forests","Equal-area (e.g. Equal Earth)"],["Plan a sea route by compass","Mercator"],["Zoom in on city streets","Web Mercator"],["A general world map for a wall","Compromise (e.g. Winkel tripel, Robinson) or equal-area"],["A map of one small country","Almost any; distortion is small over small areas"]]},
      "Distortion matters most for **small-scale** maps of large areas, like the whole world. On a large-scale map of one city, every common projection looks almost the same."
    ]},
    {h:"Where you’ll see this", body:[
      "Projections are behind every world map on your screen.",
      {list:["**Web Mercator in map apps.** Most street map apps use Web Mercator. In 2018, Google Maps on computers began to show the whole Earth as a globe when you zoom far out, so country sizes look right at that zoom level.","**Flight paths.** On a flat map, the shortest route between two distant cities usually looks curved. Flight-tracking websites draw routes this way. On a globe, the same route is the shortest line, called a **great circle**.","**Data maps.** Some organizations use equal-area projections for world maps of data. In 2018, NASA’s Goddard Institute for Space Studies published a map of world temperatures in the Equal Earth projection. Before you compare sizes, check which projection a map uses."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["There is one correct world map.","Every flat map distorts something. The right projection depends on the purpose."],["Mercator was designed to make some countries look important.","It was designed in 1569 for sailing by compass. Its size distortion follows from the geometry."],["Equal-area maps are perfect.","They keep areas true but distort shapes."],["Projection matters on every map equally.","It matters most for maps of large areas. For a city map, the difference is tiny."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["map-projection","conformal-projection","equal-area-projection","compromise-projection","mercator-projection"]}
    ]}
   ],
   try:[
    {id:"e2u5-l7-x1", after:1, type:"mcq", q:"Why does every flat world map distort the Earth?", options:[
      {t:"A curved surface can’t be flattened without stretching it", ok:true, why:"Right. Like an orange peel, a sphere can’t be flattened without distortion."},
      {t:"Because mapmakers in the past didn’t have accurate measurements", why:"Even perfect measurements can’t solve it. The problem is geometry, not data."},
      {t:"Because printers can’t print curves", why:"Printing is not the problem. Any flat surface, paper or screen, has the same issue."},
      {t:"Because the Earth is shaped like a cube", why:"The Earth is close to a sphere, which is exactly why it can’t be flattened."}]},
    {id:"e2u5-l7-x2", after:2, type:"match", q:"Match each projection type to what it keeps true.", pairs:[
      ["Conformal","Angles and the shapes of small areas","Conformal maps keep local shapes and angles."],
      ["Equal-area","Relative sizes of regions","Equal-area maps keep areas in proportion."],
      ["Compromise","No single property exactly, but all distortions moderate","Compromise maps balance the errors."]]},
    {id:"e2u5-l7-x3", after:3, type:"number", q:"On a Mercator map, areas at **60° latitude** are drawn about **4 times** too large compared with areas at the equator. A region at 60° N really covers **150,000 km²**. How large does it **look**, compared with equatorial regions, in km²?", answer:600000, tol:0, unit:"km²", why:"Multiply the real area by the stretch: 150,000 × 4 = **600,000 km²**. It looks as big as an equatorial region of 600,000 km².", wrongs:[{v:37500, tol:0, why:"This divides by 4. Mercator enlarges areas far from the equator, so multiply."},{v:300000, tol:0, why:"This doubles the area. The stretch at 60° is about 4 times, not 2."}]},
    {id:"e2u5-l7-x4", after:3, type:"number", q:"Africa covers about **30.4 million km²** and Greenland about **2.17 million km²**. How many times larger is Africa? Round to the nearest whole number.", answer:14, tol:0.5, unit:"times", why:"30.4 ÷ 2.17 = 14.0. Africa is about **14 times** larger, even though the two can look similar on a Mercator map.", wrongs:[{v:28, tol:1, why:"This subtracts (30.4 − 2.17 ≈ 28). “How many times larger” needs division."},{v:0.07, tol:0.01, why:"This divides the wrong way (2.17 ÷ 30.4). Divide the larger area by the smaller."}]},
    {id:"e2u5-l7-x5", after:5, type:"spot", q:"A blog post about map projections. Tap each sentence that is **not accurate or not fair**.", ask:"not accurate or fair", parts:[
      {t:"Mercator made his map in 1569 to help sailors steer by compass.", flag:false, why:"Accurate."},
      " ",
      {t:"Mercator maps are useless and should never be used.", flag:true, why:"Too strong. Mercator still works well for navigation and for zoomable street maps."},
      " ",
      {t:"Mercator world maps make places near the poles look much larger than they are.", flag:false, why:"Accurate: areas are stretched more and more toward the poles."},
      " ",
      {t:"Equal Earth shows sizes correctly with no distortion at all.", flag:true, why:"Equal Earth keeps areas true, but it still distorts shapes."},
      " ",
      {t:"In 2026, African Union leaders backed a plan that asks for maps showing Africa’s true size.", flag:false, why:"Accurate. African Union leaders backed the “Correct the Map” plan in February 2026."}]},
    {id:"e2u5-l7-x6", after:6, type:"sort", q:"Which kind of projection suits each purpose best?", buckets:["Mercator","Equal-area"], items:[
      {t:"Comparing the forest area of different countries", b:1, why:"Size comparisons need true areas."},
      {t:"Drawing a ship’s route by compass bearing", b:0, why:"Mercator makes compass lines straight."},
      {t:"A world map of population density", b:1, why:"Data maps of the world need true areas."},
      {t:"A zoomable street map of a city", b:0, why:"Web Mercator keeps local angles and shapes as you zoom."},
      {t:"Showing how large Africa is compared with Europe", b:1, why:"Only an equal-area map shows the true size difference."}]},
    {id:"e2u5-l7-x7", type:"explain", q:"Summarize the debate about Mercator world maps fairly. Give one point from its critics, and one from mapmakers who defend some uses of it.", size:"3–5 sentences", prompt:"Critics say… Cartographers reply…", model:"Critics say that Mercator world maps make places far from the equator, such as Greenland, Europe and North America, look much too large. Africa and other tropical regions look too small. This may shape how people see the importance of places. The African Union endorsed an initiative in 2026 asking for equal-area maps such as Equal Earth. Cartographers often agree Mercator is a poor choice for world size comparisons, but say it is still the right tool for navigation and zoomable street maps. They add that every projection distorts something, so the choice should fit the purpose.", points:["States the critics’ point about enlarged high-latitude areas","Gives the Greenland and Africa example or the African Union initiative","States a defense of Mercator for some purposes","Says every projection distorts and the choice should fit the purpose"]}
   ],
   apply:{intro:"These tasks let you see projections for yourself. All the tools named are free websites.",
    tasks:[
     {t:"Drag countries", how:["Open thetruesize.com (or a similar size-comparison tool).","Drag Greenland down to Africa, and drag one African or South Asian country up toward northern Europe.","Write how their drawn sizes change, and why."], write:"Countries moved… what changed… why…"},
     {t:"One place on three projections", how:["Search for images of world maps in three projections: Mercator, Equal Earth and Winkel tripel (or Robinson).","Pick one country far from the equator and one near it.","For each projection, describe how large and what shape each country looks."], write:"Country near the equator on Mercator… on Equal Earth… on Winkel tripel… Country far from the equator…"},
     {t:"Which projection is that?", how:["Find a world map in a textbook, news story or wall map.","Look for the projection name in its notes. If none is given, guess from its shape: is it a rectangle with huge polar areas, or rounded?","Write whether its projection suits its purpose."], write:"Map… projection named or guessed… purpose… suitable? why…"}
    ],
    proof:"Notes on how countries change size on a Mercator map. One place compared on three projections. One real world map with its projection and a judgment about its purpose."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Mapping the World” (the part on projections)", note:"Read it after this lesson. It explains projection with the orange-peel example and the Greenland comparison."}],
   sources:[{t:"Monmonier, M. (2004), Rhumb Lines and Map Wars: A Social History of the Mercator Projection, University of Chicago Press", url:"https://www.press.uchicago.edu/ucp/books/book/chicago/R/bo3634012.html"},{t:"Šavrič, B., Patterson, T. and Jenny, B. (2019), The Equal Earth map projection, International Journal of Geographical Information Science 33(3): 454–465", url:"https://research.monash.edu/en/publications/the-equal-earth-map-projection/"},{t:"Šavrič, B., Jenny, B. and Patterson, T. (2019), The Equal Earth Projection: Distortion Characteristics, Adoption, and (Social) Media Impact, Abstracts of the ICA 1: 321", url:"https://doi.org/10.5194/ica-abs-1-321-2019"},{t:"Kessler, F. C. (2000), A Visual Basic Algorithm for the Winkel Tripel Projection, Cartography and Geographic Information Science 27(2): 177–183", url:"https://pure.psu.edu/en/publications/a-visual-basic-algorithm-for-the-winkel-tripel-projection/"},{t:"UN Statistics Division, Environment Statistics: Country surface areas (Greenland)", url:"https://unstats.un.org/unsd/environment/totalarea.htm"},{t:"African Union (2026), Press release on the Correct the Map of Africa Initiative", url:"https://au.int/sites/default/files/pressreleases/46520-pr-Correct_the_map_PR_Final.pdf"},{t:"UN Office of the Special Adviser on Africa (2026), UN General Assembly resolution A/80/L.104 “Correct the Map”", url:"https://www.un.org/osaa/fr/node/899"},{t:"NPR (March 21, 2017), Boston students get a glimpse of a whole new world, with different maps", url:"https://www.npr.org/sections/thetwo-way/2017/03/21/520938221/boston-students-get-a-glimpse-of-a-whole-new-world-with-different-maps"},{t:"Snyder, J. P. and Voxland, P. M. (1989), An Album of Map Projections, US Geological Survey Professional Paper 1453", url:"https://pubs.usgs.gov/publication/pp1453"},{t:"Wood, D. and Krygier, J. (2009), Critical Cartography, in International Encyclopedia of Human Geography, Elsevier, pp. 340–344", url:"https://krygier.owu.edu/222/wood_krygier_critical_cartography.pdf"}]
  },
  /* ===================== LESSON 8 · Thematic maps ===================== */
  {id:"e2u5-l8", title:"Thematic maps: choropleths, dots, symbols and isolines", minutes:85,
   hook:{q:"A map colors each district by the **number** of people with a disease. The darkest district has the most cases. Is it the place where a person is most likely to get sick?", options:["Not necessarily: it may just have the most people","Yes, the most cases always means the highest risk","Yes, if the colors are bright enough","No, maps can’t show disease"], answer:0, reveal:"**Not necessarily.** A district with a million people will usually have more cases than one with ten thousand, even if the risk is lower. To compare risk, the map must show a **rate**, such as cases per 1,000 people. This is one of the most common map mistakes. This lesson teaches four kinds of thematic map and how to read each one safely."},
   goals:[
     "Recognize choropleth, dot density, proportional symbol and isoline maps",
     "Explain which kind of data each type of map suits",
     "Calculate a rate per 1,000 people and explain why choropleth maps should show rates, not counts",
     "Spot other ways a thematic map can mislead: class breaks, colors and large empty areas"
   ],
   learn:[
    {h:"Charts and maps for Paris, 1900", body:[
      {lead:"In 1900, visitors to the world’s fair in Paris could see a set of bright, hand-drawn charts and maps about Black life in the United States."},
      "They were made by a team at Atlanta University, in the state of Georgia, led by the sociologist W. E. B. Du Bois. Today the Library of Congress keeps them.",
      "Many were about Black life in the state of Georgia. Some were thematic maps, and others were charts of numbers about people’s lives and work.",
      "The aim was to show, with data, the progress Black Americans had made in the 35 years since the end of slavery.",
      "A thematic map turns numbers about places into a pattern you can see at once. That is its power, and the reason to read it carefully."
    ]},
    {h:"Maps of one theme", body:[
      {lead:"A thematic map takes one topic and shows how it changes across space."},
      "Lesson 5 introduced the [[thematic-map|thematic map]]. Rainfall, income, voting, language, disease: almost anything that can be counted or measured in places can be mapped. Different kinds of data need different kinds of thematic map. Four kinds are used most often.",
      {table:[["Map type","What it shows","Best for"],["Choropleth","Areas shaded by a value","Rates and percentages for areas (e.g. % of homes with internet)"],["Dot density","One dot for a set number of things","Where things are clustered or spread out"],["Proportional symbol","Symbols sized by a value","Counts at places (e.g. city populations)"],["Isoline","Lines joining equal values","Things that change smoothly (height, temperature, rain)"]]}
    ]},
    {h:"Choropleth maps", body:[
      "A [[choropleth-map|choropleth map]] shades each area, such as a country, province or district, according to a value. Darker usually means more. Choropleths are everywhere in the news, because they are easy to make from official statistics.",
      "Choropleths work best with **rates or percentages**: values that don’t depend on the size of the area or the number of people. Examples: the percentage of adults who can read, deaths per 1,000 people, or average rainfall. With raw **counts**, a choropleth mainly shows where many people live.",
      {ex:"Two districts report cases of an illness.\n\n- **District A:** 50,000 people, 500 cases.\n- **District B:** 5,000 people, 200 cases.\n\n**Count map:** A has 500 cases and B has 200, so A is shaded darker.\n\n**Rate per 1,000 people:** divide the cases by the population, then multiply by 1,000.\n- A: 500 ÷ 50,000 × 1,000 = **10 per 1,000**\n- B: 200 ÷ 5,000 × 1,000 = **40 per 1,000**\n\n**Rate map:** B is shaded darker. A person in B is four times as likely to be sick.\n\nThe two maps point to opposite districts. Only the rate map answers the question “Where is the risk highest?”", label:"Example: counts or rates?"},
      {fig:"<svg viewBox='0 0 340 300'><text x='170' y='20' text-anchor='middle'>The same data, two choropleths</text><text x='85' y='46' text-anchor='middle'>Counts</text><text x='255' y='46' text-anchor='middle'>Rates per 1,000</text><rect class='d-rose' x='15' y='60' width='140' height='110' stroke-width='2'/><rect class='d-panel' x='15' y='180' width='140' height='60' stroke-width='1.5'/><text x='85' y='112' text-anchor='middle'>A: 500</text><text class='s' x='85' y='132' text-anchor='middle'>HIGH</text><text x='85' y='208' text-anchor='middle'>B: 200</text><text class='s' x='85' y='226' text-anchor='middle'>low</text><rect class='d-panel' x='185' y='60' width='140' height='110' stroke-width='1.5'/><rect class='d-rose' x='185' y='180' width='140' height='60' stroke-width='2'/><text x='255' y='112' text-anchor='middle'>A: 10</text><text class='s' x='255' y='132' text-anchor='middle'>low</text><text x='255' y='208' text-anchor='middle'>B: 40</text><text class='s' x='255' y='226' text-anchor='middle'>HIGH</text><text class='s' x='170' y='266' text-anchor='middle'>A has 50,000 people; B has 5,000.</text><text class='s' x='170' y='286' text-anchor='middle'>Shaded = high. The high district switches.</text></svg>", alt:"Two simple maps of the same two districts. On the left, shaded by counts, the large district A with 500 cases is shaded as high and the small district B with 200 cases is pale. On the right, shaded by rate per 1,000 people, A at 10 is pale and B at 40 is shaded as high. A note says A has 50,000 people and B has 5,000, so the high district switches.", cap:"Shading by counts makes the big district look worst. Shading by rates shows where the risk is highest."},
      {warn:"A second trap: on a choropleth, large areas with few people catch the eye. A huge, empty desert district gets as much ink as a crowded city of millions. When you read an election or population choropleth, remember that land area is not the same as people."}
    ]},
    {h:"Class breaks and colors", body:[
      "Most choropleths group values into a few **classes**, such as 0–10, 10–20 and 20–40, and give each class a color. Where the class boundaries, or **breaks**, are placed can change the picture a lot. With one set of breaks, a country can look evenly colored; with another, it can look sharply divided.",
      "Color matters too. A map of one quantity from low to high should use one color from light to dark, called a [[sequential-palette|sequential palette]]. Rainbow colors make some values look more important than others for no reason, and they are hard to read for people with color blindness. Data Literacy, Unit 4 explains color choices and other chart tricks in more detail ({{misleading-charts|misleading charts}}).",
      {tip:"When you read a choropleth, find the legend first. Check the class breaks, the units (count or rate?) and the date of the data."}
    ]},
    {h:"Dot density and proportional symbols", body:[
      "A [[dot-density-map|dot density map]] places one dot for a set number of things, for example one dot for 1,000 people or for 10 farms. Dense clusters show where things are concentrated; empty spaces show where they are not. The map shows the pattern, but you can’t read exact values from it.",
      "A famous early dot map was made by the doctor John Snow during a cholera outbreak in the Soho district of London in 1854. He marked the deaths on a street map and showed that many were clustered around one public water pump on Broad Street. The map is often told as the story of how cholera was proved to spread through water. Historians add that Snow’s strongest evidence came from comparing the death rates of households supplied by two different water companies. The map helped show the pattern, and the comparison tested the cause. Snow himself wrote that “no experiment could have been devised which would more thoroughly test the effect of water supply.”",
      "A [[proportional-symbol-map|proportional symbol map]] draws a symbol, usually a circle, at each place, sized by its value. A city of 10 million gets a large circle; a town of 50,000 gets a small one. Proportional symbols suit **counts** at points, such as city populations, cars at border crossings or tons of cargo at ports. Make sure the legend says whether the circle’s **area** or its **width** matches the value; readers judge area.",
      {ex:"A map shows two cities with circles. City X has 4 million people; City Y has 1 million.\n\n**If the circle’s area matches the population:** X’s circle has 4 times the area of Y’s. Its width is only 2 times as large, because area grows with the square of the width (2 × 2 = 4).\n**If the circle’s width matches the population:** X’s circle is 4 times as wide, so its area is 16 times as large (4 × 4). X looks 16 times bigger, not 4 times.\n\nReaders judge circles mostly by area. So the honest choice is to scale the **area** to the value. Good maps say so in the legend.", label:"Example: how big should the circle be?"},
      {h:"A map millions checked every day"},
      "In early 2020, a team at Johns Hopkins University in the United States built an online map of COVID-19 cases.",
      {table:[["",""],["Launched","January 22, 2020, by the university’s Center for Systems Science and Engineering"],["Map type","Mostly proportional symbols: a circle for each country or area, sized by the number of reported cases"],["Data","Reports from governments and health agencies around the world, collected every day"],["Users","People, news organizations and governments around the world"],["Ended","Johns Hopkins stopped collecting and reporting new data on March 10, 2023, three years after it began"]]},
      "The circles showed **counts**. So countries with many people, and with a lot of testing, had big circles. To compare the risk in two countries, readers needed **rates**, such as cases per 100,000 people.",
      {h:"Your turn 1"},
      "Find a choropleth map in a news story or a statistics office website. In your notes, write whether it shows counts or rates, and what its class breaks are."
    ]},
    {h:"Isoline maps", body:[
      "**A note on Your turn 1.** If the map shows counts, ask whether a rate map would tell a different story, as in the District A and B example.",
      "An [[isoline-map|isoline map]] draws lines that join places with the same value. “Iso” means “equal”. Isolines suit things that change smoothly across space, with no sudden jumps at borders.",
      {list:["**Contour lines** join places at the same height above sea level. Lines close together mean a steep slope; lines far apart mean gentle land.","**Isotherms** join places with the same temperature.","**Isobars** join places with the same air pressure, on weather maps.","**Isohyets** join places with the same amount of rain."]},
      "To read an isoline map, follow one line: every point on it has the same value. Between two lines, the value is between theirs. Unit 6 uses isotherms to explain climates."
    ]},
    {h:"Choosing the right map", body:[
      {table:[["You want to show…","Use…"],["The share of homes with clean water in each district","Choropleth (a percentage)"],["The number of people in each large city","Proportional symbols (counts at points)"],["Where small farms are clustered in a valley","Dot density"],["How height changes across a mountain range","Isolines (contours)"],["The number of cases by district, to compare risk","First change counts into rates, then a choropleth"]]}
    ]},
    {h:"Where you’ll see this", body:[
      "Thematic maps are some of the most common maps you meet online.",
      {table:[["Where","Kind of map"],["Election night maps in the news","Choropleths of results by area. Remember that land area is not people."],["Weather apps","Temperature and pressure maps with isolines, and radar maps of rain"],["Health and statistics websites","Choropleths of rates, such as deaths per 100,000 people"],["Our World in Data","A free website with world choropleth maps on many topics"]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The darkest area on a map has the biggest problem.","Check whether the map shows counts or rates. Counts often just show where many people live."],["Big colored areas mean many people.","Large areas can be nearly empty. Area and population are different."],["The colors and breaks are neutral.","Class breaks and palettes change the impression. Read the legend."],["John Snow’s map alone proved cholera spreads through water.","The map showed a pattern. His comparison of two water companies’ customers was the stronger test."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["choropleth-map","dot-density-map","proportional-symbol-map","isoline-map","sequential-palette"]}
    ]}
   ],
   try:[
    {id:"e2u5-l8-x1", after:1, type:"match", q:"Match each map to its type.", pairs:[
      ["Provinces shaded by the percentage of adults who can read","Choropleth","Areas are shaded by a rate."],
      ["One dot for every 500 goats","Dot density","Each dot stands for a set number."],
      ["Circles at each port, sized by tons of cargo","Proportional symbol","Symbol size shows a count at a point."],
      ["Lines joining places with the same yearly rainfall","Isoline","Lines join equal values."]]},
    {id:"e2u5-l8-x2", after:2, type:"number", q:"A district has **8,000** people and **30** reported cases of a fever. What is the rate **per 1,000 people**?", answer:3.75, tol:0.01, unit:"per 1,000", why:"30 ÷ 8,000 = 0.00375. Multiply by 1,000: **3.75 per 1,000** people.", wrongs:[{v:0.00375, tol:0.00001, why:"This is the rate per person. Multiply by 1,000."},{v:266.67, tol:0.5, why:"This divides the wrong way (8,000 ÷ 30). Divide cases by population."},{v:375, tol:0, why:"This multiplies by 100,000. The question asks per 1,000 people."}]},
    {id:"e2u5-l8-x3", after:2, type:"number", q:"City X has **120,000** people and **84** road deaths in a year. What is its road-death rate **per 100,000 people**?", answer:70, tol:0.1, unit:"per 100,000", why:"84 ÷ 120,000 = 0.0007. Multiply by 100,000: **70 per 100,000**.", wrongs:[{v:0.7, tol:0.01, why:"This is the rate per 1,000. The question asks per 100,000."},{v:7, tol:0.01, why:"Check the multiplication: 0.0007 × 100,000 = 70."}]},
    {id:"e2u5-l8-x4", after:2, type:"mcq", q:"A news site shows a choropleth of the **number** of people without jobs in each province. The capital’s province is darkest. What is the best conclusion?", options:[
      {t:"Unemployment is worst in the capital, because it has the darkest color on the map", why:"Not yet. The capital probably has the most people, so it can have the most unemployed even with a low rate."},
      {t:"The colors must be wrong", why:"The colors may be right for counts. The problem is the choice of counts for a comparison."},
      {t:"Choropleths can’t show unemployment", why:"They can, using the unemployment rate."},
      {t:"It mostly shows where people live; map the rate instead", ok:true, why:"Right. To compare provinces, map the unemployment rate, not the count."}]},
    {id:"e2u5-l8-x5", after:4, type:"mcq", q:"What do historians say about John Snow’s 1854 cholera map?", options:[
      {t:"It was the only evidence he had", why:"He also compared the homes of two water companies’ customers. That was stronger evidence."},
      {t:"It was a choropleth of London’s boroughs", why:"Snow marked individual deaths on streets, like a dot map, not shaded areas."},
      {t:"It showed a cluster; a separate comparison tested the cause", ok:true, why:"Right. The map showed the pattern; the comparison tested the cause."},
      {t:"It showed that cholera spread through the air from the river and the sewers", why:"Snow argued the opposite: that it spread through water."}]},
    {id:"e2u5-l8-x6", after:6, type:"sort", q:"Which map type suits each dataset best?", buckets:["Choropleth","Proportional symbol","Isoline"], items:[
      {t:"The percentage of children in school, by district", b:0, why:"A rate for areas suits a choropleth."},
      {t:"The population of the 20 largest cities in a country", b:1, why:"Counts at points suit proportional symbols."},
      {t:"Average January temperature across a continent", b:2, why:"Temperature changes smoothly, so isotherms suit it."},
      {t:"Passengers at each international airport", b:1, why:"A count at each point suits sized symbols."},
      {t:"Height of the land in a national park", b:2, why:"Contour lines are isolines of height."},
      {t:"Average household income, by province", b:0, why:"An average for areas suits a choropleth."}]},
    {id:"e2u5-l8-x7", type:"explain", q:"A friend shares a map of “where most crimes happen”, shaded by the number of crimes in each district. Explain what question you would ask, and why.", size:"3–4 sentences", prompt:"I would ask whether…", model:"I would ask whether the map shows counts or rates. Districts with many people, workers or visitors will usually have more crimes in total, even if the risk for each person is lower. To compare districts fairly, the map should show crimes per 1,000 or 100,000 people. I would also check the legend’s class breaks, the date and the source of the data.", points:["Asks whether it shows counts or rates","Explains that more people produce higher counts","Suggests a rate per 1,000 or 100,000","Mentions checking legend, date or source"]}
   ],
   apply:{intro:"These tasks use free maps from statistics offices, weather services and news sites.",
    tasks:[
     {t:"Find four map types", how:["Search news sites, statistics offices or atlases.","Find one example each of a choropleth, a dot density map, a proportional symbol map and an isoline map.","For each, write its topic and whether the map type suits the data."], write:"Choropleth… topic… suits? … Dot density… Proportional symbol… Isoline…"},
     {t:"Counts or rates?", how:["Find a choropleth from any country.","Read its legend: does it show counts or rates?","If counts, write what a rate map would need (which population to divide by) and how it might change the picture."], write:"Map… counts or rates… if counts, divide by… how the picture might change…"},
     {t:"Read contour lines", how:["Open a free topographic map of any mountain area (many map apps have a terrain layer).","Find a place where contour lines are close together and one where they are far apart.","Write which is steeper and how you know."], write:"Area… lines close together at… far apart at… steeper is… because…"}
    ],
    proof:"Four map types found and judged. One choropleth checked for counts or rates. One reading of steep and gentle slopes from contour lines."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Geographic Data Collection and Analysis”", note:"Background reading: the textbook does not name the four map types, but this section shows how geographic data are collected and mapped."}],
   sources:[{t:"Golebiowska, I., Korycka-Skorupa, J. and Slomska-Przech, K. (2021), Common Thematic Map Types, Geographic Information Science & Technology Body of Knowledge (UCGIS)", url:"https://doi.org/10.22224/gistbok/2021.2.7"},{t:"Paneth, N., Vinten-Johansen, P., Brody, H. and Rip, M. (1998), A Rivalry of Foulness: Official and Unofficial Investigations of the London Cholera Epidemic of 1854, American Journal of Public Health 88(10): 1545–1553", url:"https://epi-snow.ph.ucla.edu/articles/Paneth_Nigel_John_Snow_AJPH_1998.pdf"},{t:"Dong, E., Du, H. and Gardner, L. (2020), An interactive web-based dashboard to track COVID-19 in real time, Lancet Infectious Diseases 20(5): 533–534", url:"https://doi.org/10.1016/S1473-3099(20)30120-1"},{t:"Library of Congress, Picture This blog (2020), African Americans at the Turn of the 20th Century: A Graphic Visualization", url:"https://blogs.loc.gov/picturethis/2020/04/african-americans-at-the-turn-of-the-20th-century-a-graphic-visualization/"},{t:"Johns Hopkins University Hub (March 10, 2023), Johns Hopkins Coronavirus Resource Center ends data collection", url:"https://hub.jhu.edu/2023/03/10/coronavirus-resource-center-data-hub-ends"}]
  },
  /* ===================== LESSON 9 · Remote sensing, GNSS and GIS ===================== */
  {id:"e2u5-l9", title:"Satellites, GPS and GIS: geography with data", minutes:80,
   hook:{q:"Your phone shows your position on a map within a few meters. What does a GPS satellite send to your phone to make this possible?", options:["A photo of the ground around you, taken from space","Your street address, looked up in a database of homes","Radio signals with the exact time and the satellite’s position","Nothing: the phone sends its position to the satellite"], answer:2, reveal:"**Radio signals with the exact time and the satellite’s position.** The phone receives these signals from several satellites and works out how far away each one is from the time the signal took to arrive. From those distances it calculates its own position. The satellites don’t see you or know where you are. This lesson explains satellite positioning, remote sensing and GIS in plain words."},
   goals:[
     "Explain remote sensing and what satellite images can and can’t show",
     "Explain in plain words how satellite positioning (GNSS, including GPS) works",
     "Describe a GIS as layers of data tied to locations, and how overlaying layers answers questions",
     "Ask who collects location data, who is missing from the data, and who is responsible for its use"
   ],
   learn:[
    {h:"A plane off course, 1983", body:[
      {lead:"On September 1, 1983, Korean Air Lines Flight 007, flying from New York to Seoul by way of Anchorage, drifted far off its planned route."},
      "The crew did not seem to notice. The plane flew hundreds of kilometers into Soviet airspace, over the Kamchatka Peninsula and near Sakhalin Island.",
      "A Soviet fighter jet shot it down. All 269 people on board were killed.",
      "According to an investigation by ICAO, the United Nations’ civil aviation agency, the plane’s autopilot had most likely been left on a fixed compass heading instead of following its planned route.",
      "On September 16, 1983, the White House announced that President Ronald Reagan had decided to make GPS, a satellite navigation system the US was building for its military, available to civilian aircraft once it was ready. The statement presented this as a way to help prevent similar tragedies.",
      "Today the same system, and others like it, is in almost every phone."
    ]},
    {h:"Remote sensing: seeing from above", body:[
      {lead:"Geographers once had to walk the land to map it. Today much of the Earth is photographed every few days."},
      "[[remote-sensing|Remote sensing]] means collecting information about the Earth’s surface from a distance. The information usually comes from satellites, airplanes or drones. In the words of the companion textbook, it is data collected “from aerial platforms”.",
      "Sensors record light that the Earth reflects, including kinds of light the human eye can’t see, such as infrared. Healthy plants reflect a lot of infrared, so infrared images show which fields are growing well and which are dry. Other sensors send out radar signals and record the echo. Radar can see through clouds and at night, which helps after floods and storms.",
      "The first **Landsat** satellite, from the United States, was launched in July 1972. Landsat satellites have recorded images of the Earth’s land ever since. Because the record is so long, geographers can compare the same place across five decades: a growing city, a shrinking lake, a forest cleared for farms. The European Union’s Copernicus program and many national space agencies also share satellite images, many of them free.",
      {ex:"A satellite image is made of tiny squares called **pixels**. Suppose each pixel covers **30 m × 30 m** on the ground. How many pixels cover a square area of farmland **3 km × 3 km**?\n\n**Step 1.** Convert: 3 km = 3,000 m.\n**Step 2.** Pixels along one side: 3,000 ÷ 30 = 100.\n**Step 3.** Pixels in the square: 100 × 100 = **10,000 pixels**.\n\nA single house is smaller than one 30 m pixel, so it can’t be seen on such an image. The size of a pixel on the ground is called the image’s **resolution**: smaller pixels mean more detail.", label:"Example: pixels and resolution"}
    ]},
    {h:"What images can’t tell you", body:[
      "Satellite images are powerful, but they need care.",
      {list:["An image shows what is on the surface, not why it is there or who owns it. A cleared forest might be a legal farm, an illegal mine or a road project.","Clouds, smoke and darkness can hide the ground, except for radar.","The same color can mean different things. Experts check images against **ground truth**: visits and measurements on the ground.","Images can show people’s homes and fields. Who may use them, and for what, raises questions of privacy and power."]},
      "So remote sensing is usually used together with other data. Examples are field visits, surveys and official records."
    ]},
    {h:"Satellite positioning: GNSS and GPS", body:[
      "A [[gnss|global navigation satellite system (GNSS)]] is a group of satellites that send signals people can use to find their position anywhere on Earth. The best known is **GPS**, run by the United States. It is designed around at least 24 working satellites, about 20,200 km above the Earth. Other global systems include Galileo (European Union), GLONASS (Russia) and BeiDou (China). India and Japan run regional systems. Most phones today can use signals from several systems.",
      "Each satellite carries very precise clocks and keeps sending a signal that says, in effect, “I am here, and the time is now this.” A receiver, such as a phone, notes when each signal arrives. Radio signals travel at the speed of light, about 300,000 km per second. So the delay tells the receiver how far away each satellite is.",
      {ex:"A signal from a satellite takes **0.068 seconds** to reach a phone. How far away is the satellite?\n\n**Distance = speed × time:** 300,000 km/s × 0.068 s = **20,400 km**.\n\nOne distance tells the phone only that it is somewhere on a huge sphere around that satellite. With distances to **four or more** satellites, it can work out its latitude, longitude and height, and correct its own less precise clock. This method of finding a position from distances is called trilateration.", label:"Example: distance from time"},
      "The satellites only send; they don’t receive anything from your phone. A phone becomes a tracking device only when an app or company stores and shares the position the phone has calculated. Phones also use Wi-Fi networks and mobile phone towers to find their position faster, especially indoors. Digital Foundations, Unit 5 explains [[location-services|location services]] and how to control them ({{location-privacy|location privacy}}).",
      {tip:"Under open sky, phone positions are often accurate to a few meters. Tall buildings, trees and being indoors make them less accurate, because signals are blocked or bounce off surfaces."},
      {h:"GPS for everyone"},
      {table:[["When","What happened"],["1983","After the loss of Flight 007, the US government says that GPS will be open to civilian use."],["1995","GPS reaches full operational capability on April 27, 1995. US Air Force Space Command announces it three months later."],["Until 2000","The US military deliberately makes the public signal less accurate, a policy called Selective Availability. According to the White House, a GPS car navigation system could then place a vehicle only to within about 100 meters."],["May 2000","On May 1, 2000, President Bill Clinton orders the end of Selective Availability from midnight that night. The White House says civilian users can now find locations up to about ten times more accurately."],["Today","Phones combine GPS with Galileo, GLONASS, BeiDou and other signals."]]},
      "So the accuracy in your pocket comes from government decisions as well as from technology."
    ]},
    {h:"GIS: maps as layers of data", body:[
      "A [[gis|geographic information system (GIS)]] is computer software that stores, analyzes and displays data tied to locations. You can think of a GIS as a stack of transparent maps of the same area, each showing one kind of information. Each sheet is a [[map-layer|layer]].",
      {fig:"<svg viewBox='0 0 340 340'><text x='170' y='18' text-anchor='middle'>A GIS stacks layers of one area</text><path class='d-panel' d='M50 34H200L170 92H20Z' stroke-width='2'/><path class='d-lup' d='M40 80C70 60 100 74 130 56C150 46 170 50 188 40L190 46C172 56 152 52 132 62C102 80 72 66 44 86Z' stroke-width='1'/><text x='214' y='58'>rivers and</text><text x='214' y='76'>flood zone</text><path class='d-panel' d='M50 108H200L170 166H20Z' stroke-width='2'/><path class='d-ink' d='M36 150L190 116M70 158L120 112' stroke-width='2' stroke-dasharray='6 3' fill='none'/><text x='214' y='142'>roads</text><path class='d-panel' d='M50 182H200L170 240H20Z' stroke-width='2'/><rect class='d-gold' x='60' y='196' width='12' height='10'/><rect class='d-gold' x='78' y='200' width='12' height='10'/><rect class='d-gold' x='66' y='214' width='12' height='10'/><rect class='d-gold' x='130' y='206' width='12' height='10'/><rect class='d-gold' x='148' y='196' width='12' height='10'/><text x='214' y='208'>where people</text><text x='214' y='226'>live</text><path class='d-panel' d='M50 256H200L170 314H20Z' stroke-width='2'/><circle class='d-rose' cx='150' cy='280' r='6' stroke-width='2'/><circle class='d-rose' cx='70' cy='296' r='6' stroke-width='2'/><text x='214' y='290'>existing clinics</text><text class='s' x='170' y='334' text-anchor='middle'>Overlay: near people and roads, away from floods</text></svg>", alt:"Four slanted layers stacked vertically, each a map of the same area: a river and flood zone, two roads, houses where people live, and two existing clinics. A caption says the overlay finds places near people and roads, away from floods.", cap:"Each layer holds one kind of data for the same area. Laying them over each other answers questions no single layer can."},
      "Every item in a GIS is **georeferenced**: tied to coordinates. So the layers line up exactly. A planner can then ask questions across layers: Which villages are more than 10 km from a clinic? Which homes are inside the flood zone? Where is land that is flat, near a road and not a protected forest?",
      {ex:"A health ministry wants to choose a site for a new clinic.\n\n**Layer 1:** where people live (from the census).\n**Layer 2:** roads (from a road survey or OpenStreetMap).\n**Layer 3:** existing clinics.\n**Layer 4:** flood zones (from a hazard agency).\n\n**Step 1.** Find areas where many people live more than 10 km from any clinic (layers 1 and 3).\n**Step 2.** Keep only places within 1 km of a paved road (layer 2).\n**Step 3.** Remove places inside a flood zone (layer 4).\n\nThe result is a short list of possible sites. People still make the final choice, by visiting the sites and talking to communities.", label:"Example: an overlay in a GIS"},
      "GIS is used by city planners, farmers, emergency services, delivery companies, conservation groups and researchers. Free GIS software, such as QGIS, and free online map tools make it possible to learn GIS without paying for software."
    ]},
    {h:"Who collects the data, and who is missing?", body:[
      "Data about places are collected by governments, companies, researchers and volunteers. Each has its own aims. A delivery company maps addresses carefully where it has customers. A government may map some regions in more detail than others.",
      "So some places and people are missing from the data, or shown less accurately. Examples are informal settlements without official addresses, remote villages and areas of conflict. Volunteer projects, such as Missing Maps, add buildings and roads to the map. They focus on places that aid groups need to reach.",
      "Location data also raise questions of responsibility. Companies that collect phone location data decide how long to keep it and whom to share it with. Laws in different countries set different limits. When location data are misused, responsibility lies with the organizations that collected, sold or used them, not with the satellites.",
      {h:"Your turn 1"},
      "Open a free online map and compare a large city with a small town in a different country. In your notes, write which one seems mapped in more detail, and one reason why."
    ]},
    {h:"Common misconceptions", body:[
      "**A note on Your turn 1.** Large cities in wealthy countries are often mapped in more detail, because more companies, agencies and volunteers work there. This is changing as volunteer mapping grows.",
      {table:[["Misconception","Closer to the truth"],["GPS satellites track your phone.","Satellites only send signals. Your phone calculates its own position. Apps may then store or share it."],["A satellite image shows everything on the ground.","Pixel size, clouds and darkness limit what images show. Images also don’t explain causes or who owns the land."],["GIS is just a digital map.","A GIS stores data in layers and can analyze them together, for example by overlaying them."],["If a place isn’t on the map, nothing is there.","Some places are missing from data because nobody with the resources has mapped them yet."]]}
    ]},
    {h:"Where you’ll see this", body:[
      "Remote sensing, GNSS and GIS are part of many everyday apps.",
      {list:["**The blue dot on your map**: GNSS signals, helped by Wi-Fi networks and phone towers.","**Ride-hailing and delivery apps**: they use your position to match you with a driver or rider, and they keep records of trips. Check what each app stores and for how long.","**Weather apps and TV forecasts**: satellite images of clouds, storms and smoke.","**Free satellite viewers**: the European Union’s Copernicus Browser shows images from its Sentinel satellites. Copernicus data are free to use."]}
    ]},
    {h:"Key terms", body:[
      {terms:["remote-sensing","gnss","gis","map-layer","location-services"]}
    ]}
   ],
   try:[
    {id:"e2u5-l9-x1", after:1, type:"number", q:"A satellite image has pixels of **10 m × 10 m**. How many pixels cover a rectangle of land **6 km long and 3 km wide**?", answer:180000, tol:0, unit:"pixels", why:"6 km = 6,000 m, so 6,000 ÷ 10 = 600 pixels along the length. 3 km = 3,000 m, so 3,000 ÷ 10 = 300 pixels across. 600 × 300 = **180,000 pixels**.", wrongs:[{v:900, tol:0, why:"This adds 600 + 300. The pixels fill an area, so multiply."},{v:1800000, tol:0, why:"This multiplies 6,000 m by 300 pixels. Divide both sides by the pixel size first: 600 × 300."}]},
    {id:"e2u5-l9-x2", after:2, type:"mcq", q:"A satellite image shows a large area of forest that was cleared last year. What can the image tell you on its own?", options:[
      {t:"Who cleared it and whether it was legal", why:"Images show the surface, not ownership or legality. Those need records and field checks."},
      {t:"Why the people involved made the decision", why:"Motives can’t be seen from space. They need interviews and documents."},
      {t:"Nothing, because satellites can’t see forests through the leaves and clouds", why:"Forests show clearly on satellite images, especially in infrared."},
      {t:"That trees were removed, where and roughly when", ok:true, why:"Right. Comparing images over time shows where and when the change happened."}]},
    {id:"e2u5-l9-x3", after:3, type:"number", q:"A satellite signal takes **0.07 seconds** to reach a receiver. Using **300,000 km per second**, how far away is the satellite, in km?", answer:21000, tol:10, unit:"km", why:"Distance = speed × time = 300,000 × 0.07 = **21,000 km**.", wrongs:[{v:4285714, tol:1000, why:"This divides 300,000 by 0.07. Distance is speed multiplied by time."},{v:2100, tol:0, why:"Check the decimal: 300,000 × 0.07 = 21,000."}]},
    {id:"e2u5-l9-x4", after:3, type:"mcq", q:"Fatima switches off her phone’s location services, but leaves a map open. Which statement is accurate?", options:[
      {t:"GPS satellites will still track her", why:"Satellites only send signals and never receive anything from phones."},
      {t:"Her phone stops sharing its position with apps", ok:true, why:"Right. Location services control whether the phone calculates and shares its position with apps. Other data, such as her network connection, may still give a rough area."},
      {t:"The satellites will switch off", why:"Satellites serve everyone and don’t respond to one phone."},
      {t:"Her phone will now use more satellites to make up for the missing location services", why:"With location services off, it stops using satellite positioning for apps."}]},
    {id:"e2u5-l9-x5", after:4, type:"order", q:"Put the steps of a GIS overlay to find a safe site for a school in order.", items:[
      {t:"Define the question and the rules (near homes, near roads, outside flood zones)", why:"Every analysis starts with a clear question."},
      {t:"Collect layers: homes, roads, flood zones, existing schools", why:"You need the data for each rule."},
      {t:"Check that all layers are georeferenced to the same coordinates", why:"Layers must line up before they can be combined."},
      {t:"Overlay the layers and keep only places that meet every rule", why:"The overlay produces the possible sites."},
      {t:"Visit the possible sites and consult the community", why:"Ground truth and local views come before the final decision."}]},
    {id:"e2u5-l9-x6", after:5, type:"spot", q:"A report about a city’s new digital map. Tap each sentence that is a **reason for concern**.", ask:"a reason for concern", parts:[
      {t:"The map was built from satellite images and checked with field visits.", flag:false, why:"Checking images on the ground is good practice."},
      " ",
      {t:"Informal settlements were left off because they have no official addresses.", flag:true, why:"Leaving people off the map can leave them out of services and plans."},
      " ",
      {t:"The data layers are free to download.", flag:false, why:"Open data lets others check and use the map."},
      " ",
      {t:"A company took people’s phone locations for traffic data, without telling them.", flag:true, why:"Collecting personal location data without notice raises privacy and responsibility concerns."},
      " ",
      {t:"Each layer lists its source and date.", flag:false, why:"Sources and dates make the map easier to check."}]},
    {id:"e2u5-l9-x7", type:"explain", q:"Explain to a friend how a GIS overlay works, using an example of your own.", size:"3–5 sentences", prompt:"A GIS stores…", model:"A GIS stores different kinds of data for the same area as separate layers. Every item is tied to coordinates, so the layers line up. An overlay combines layers to find places that meet several conditions at once. For example, to place a new water point, I could overlay four layers: homes, existing water points, roads and land that floods. Good candidates are near many people, far from water, near a road and outside flood zones. People then check them on the ground.", points:["Says data are stored in layers for the same area","Says layers are tied to coordinates so they line up","Explains that the overlay combines conditions","Gives a concrete example","Mentions checking results on the ground"]}
   ],
   apply:{intro:"These tasks use free tools. You never need to share your own location; choose any places you like.",
    tasks:[
     {t:"Look back in time", how:["Open a free tool with old and new satellite images. Examples are the time-lapse viewer in Google Earth and the Copernicus Browser.","Choose any city, coast, lake or forest and compare an old image with a recent one.","Write what changed and what you would need to find out why."], write:"Place… years compared… what changed… what I would need to know why…"},
     {t:"Count the layers", how:["Open a map app and look at its layers menu (traffic, terrain, satellite, transit and others).","Switch layers on and off for one area.","Write which layers exist, and one question you could answer by combining two of them."], write:"Layers available… two layers combined… question they answer…"},
     {t:"Who is missing?", how:["Choose a small town or rural area on another continent and look at it on OpenStreetMap (openstreetmap.org) and one other map.","Compare how many buildings, roads and paths each shows.","Write one reason why some places are mapped in less detail."], write:"Place… map 1 shows… map 2 shows… reason for the difference…"}
    ],
    proof:"One place compared across time with satellite images. A list of map layers and a question that combines two. One comparison of mapping detail, with a reason."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Geographic Data Collection and Analysis”", note:"Read it after this lesson. It explains remote sensing and GIS layers with examples from the Amazon and US cities."}],
   sources:[{t:"ICAO (1993), Report of the Completion of the Fact-Finding Investigation, KE 007: Summary of Findings and Conclusions (text copy)", url:"https://hkintexts.histsyn.com/page/1545641"},{t:"Ronald Reagan Presidential Library, Statement by Deputy Press Secretary Speakes on the Soviet attack on a Korean civilian airliner, September 16, 1983", url:"https://www.reaganlibrary.gov/research/speeches/91683c"},{t:"GPS.gov (US government), Space Segment", url:"https://www.gps.gov/systems/gps/space/"},{t:"The White House, Office of Science and Technology Policy (May 1, 2000), Fact sheet: Improving the Civilian Global Positioning System (GPS)", url:"https://clintonwhitehouse4.archives.gov/textonly/WH/EOP/OSTP/html/0053_4.html"},{t:"USGS, Landsat 1", url:"https://www.usgs.gov/landsat-missions/landsat-1"},{t:"Cai, H. (2022), Overlay, Geographic Information Science & Technology Body of Knowledge (UCGIS)", url:"https://doi.org/10.22224/gistbok/2022.1.2"},{t:"Wulder, M. A., Roy, D. P., Radeloff, V. C. et al. (2022), Fifty years of Landsat science and impacts, Remote Sensing of Environment 280: 113195", url:"https://doi.org/10.1016/j.rse.2022.113195"},{t:"Montenbruck, O., Steigenberger, P., Prange, L. et al. (2017), The Multi-GNSS Experiment (MGEX) of the International GNSS Service (IGS): Achievements, prospects and challenges, Advances in Space Research 59(7): 1671–1697", url:"https://doi.org/10.1016/j.asr.2017.01.011"}]
  },
  /* ===================== LESSON 10 · Mental maps, names and borders ===================== */
  {id:"e2u5-l10", title:"Mental maps, place names and borders on maps", minutes:80,
   hook:{q:"The capital of Poland is called Warszawa in Polish. What do English, French and Spanish maps call it?", options:["All three use Warszawa","Warsaw, Varsovie and Varsovia","Warsaw in all three languages","Each map uses a number instead of a name"], answer:1, reveal:"**Warsaw, Varsovie and Varsovia.** One city, many names. The name used by the people who live there is called an **endonym**; names in other languages are **exonyms**. Names on maps are choices, and so are borders. This lesson looks at the maps in our heads, the names on our maps, and how maps show borders that people disagree about."},
   goals:[
     "Explain what a mental map is, and why people’s mental maps differ",
     "Tell an endonym from an exonym, and explain why places are renamed",
     "Describe who drew many of today’s borders, with evidence",
     "Explain, without taking sides, why maps of disputed areas differ between countries and publishers"
   ],
   learn:[
    {h:"Two names for one rock", body:[
      {lead:"In October 2019, tourists climbed Uluru, the great rock in the center of Australia, for the last time. On October 26, 2019, the climb closed for good."},
      "For the Anangu, the Aboriginal people of the area, Uluru is a sacred place. They had long asked visitors not to climb it.",
      "The date was chosen with care. On October 26, 1985, the Australian government had handed the title to the land back to the Anangu, who then leased it back to the national park.",
      "The rock’s names tell the same story. In 1873, a surveyor, William Gosse, named it Ayers Rock, after Sir Henry Ayers, a leading politician of South Australia. The Anangu name, Uluru, is much older.",
      "Since 1993 the rock has had two official names, and since 2002 the Anangu name has come first: Uluru / Ayers Rock.",
      "Whose name goes on the map, and whose comes first? This lesson is about choices like these, in our heads and on paper."
    ]},
    {h:"The maps in our heads", body:[
      {lead:"Without looking at a map, could you draw the way from your home to a shop?"},
      "Most people could draw something: a few streets, a corner, a landmark such as a mosque, a tree or a bus stop. This inner picture of places is a [[mental-map|mental map]]. Everyone carries mental maps of places they know and places they have only heard about.",
      "Mental maps are not accurate in a measured way. Places we visit often are large and detailed; places we avoid or never visit are small or missing. Distances to places we like often feel shorter. Researchers study mental maps by asking people to draw **sketch maps**. In *The Image of the City* (1960), the urban planner Kevin Lynch found that people build their mental maps of cities from paths, edges, districts, meeting points and landmarks.",
      "Mental maps differ between people. A taxi driver, a child, a wheelchair user and a newcomer to a city each see it differently. Some places feel safe to one person and unsafe to another. These differences are real data: planners use sketch maps and interviews to find out which routes people avoid and why.",
      {key:"A mental map is a person’s inner picture of places. It shows what they know, use and feel, not measured distances."}
    ]},
    {h:"Which way up, and what in the middle?", body:[
      "Lesson 5 showed that north at the top is a custom. So is the center of a world map. Many world maps printed in Europe, Africa and the Americas put the Atlantic Ocean in the middle and cut the Pacific in two. Many maps printed in East Asia and Oceania put the Pacific in the middle and cut the Atlantic in two instead.",
      "Neither is wrong. But each puts its makers’ region near the center and splits another region at the edges. If you have only seen one kind, try looking at the other: distances and neighbors suddenly look different. Some mapmakers have published “south-up” world maps for the same reason: to make readers notice that a familiar map is one choice among many."
    ]},
    {h:"Place names: endonyms and exonyms", body:[
      "A place name is called a [[toponym|toponym]]. Names on maps are decided by people: governments, mapping agencies, publishers and communities. The United Nations Group of Experts on Geographical Names (UNGEGN) helps countries standardize names. It defines two terms.",
      {list:["An [[endonym|endonym]] is the name of a place in a main local language of that area. Examples: **Warszawa**, **Napoli**, **Mumbai**.","An [[exonym|exonym]] is a name in another language, for a place where that language is not spoken. Examples: **Warsaw** in English, and **Lisbonne** in French for Lisboa."]},
      {fig:"<svg viewBox='0 0 340 260'><text x='170' y='22' text-anchor='middle'>One city, several names</text><circle class='d-sage' cx='170' cy='130' r='62' stroke-width='2'/><text x='170' y='126' text-anchor='middle'>Warszawa</text><text class='s' x='170' y='146' text-anchor='middle'>endonym (Polish)</text><rect class='d-gold' x='8' y='40' width='118' height='44' rx='8' stroke-width='1.5'/><text x='67' y='60' text-anchor='middle'>Warsaw</text><text class='s' x='67' y='76' text-anchor='middle'>English</text><rect class='d-gold' x='214' y='40' width='118' height='44' rx='8' stroke-width='1.5'/><text x='273' y='60' text-anchor='middle'>Varsovie</text><text class='s' x='273' y='76' text-anchor='middle'>French</text><rect class='d-gold' x='8' y='180' width='118' height='44' rx='8' stroke-width='1.5'/><text x='67' y='200' text-anchor='middle'>Varsovia</text><text class='s' x='67' y='216' text-anchor='middle'>Spanish</text><rect class='d-gold' x='214' y='180' width='118' height='44' rx='8' stroke-width='1.5'/><text x='273' y='200' text-anchor='middle'>Warschau</text><text class='s' x='273' y='216' text-anchor='middle'>German</text><text class='s' x='170' y='250' text-anchor='middle'>The outer names are exonyms</text></svg>", alt:"A circle in the middle reads Warszawa, endonym (Polish). Four boxes around it read Warsaw (English), Varsovie (French), Varsovia (Spanish) and Warschau (German). A note says the outer names are exonyms.", cap:"Most exonyms are not controversial: they are simply how other languages say a name."},
      "Names change. After independence, many places replaced colonial names with local ones. Rhodesia became **Zimbabwe** in 1980, and its capital Salisbury became **Harare** in 1982. Other changes bring a name closer to a local language: Bombay became **Mumbai** in 1995. Some countries ask others to use a new form of their name. Swaziland became **Eswatini** in 2018. In 2022, the United Nations began using **Türkiye** at that country’s request.",
      "Renaming can be welcomed by some people and opposed by others, and old maps keep the old names. When you read an old document, check whether a place had another name at the time.",
      "Uluru, in the opening, shows another solution. The older name was not replaced. Instead, the two names stand side by side, with the Anangu name first.",
      {h:"Your turn 1"},
      "Find the name of one city in two languages you know, or look it up in two languages. In your notes, write which is the endonym and which is an exonym."
    ]},
    {h:"Who drew the borders?", body:[
      "**A note on Your turn 1.** If the city is in a country where your language is spoken, your language’s name is probably the endonym.",
      "Many borders follow rivers or mountains. Many others were drawn by governments far away. In Africa, most of today’s borders come from the colonial period. In 1884–1885, representatives of 14 powers, mostly European, met at the **Berlin Conference**. No African rulers were invited. The conference set rules for how the powers could claim African territory. Most of the actual borders were then fixed over the following decades, in treaties between the colonial governments themselves.",
      "So the responsibility is clear. Colonial governments drew most of these lines to divide land among themselves. The main ones were Britain, France, Germany, Belgium and Portugal. They often did so without the consent of the people who lived there. Some borders cut across the lands of one people; others put rival kingdoms inside one colony. After independence, the Organization of African Unity, founded in 1963, agreed in 1964 to keep the colonial borders, to avoid wars over changing them.",
      "Similar stories exist elsewhere. During the First World War, in 1916, Britain and France made a secret agreement, the Sykes–Picot Agreement. It set out how to divide Ottoman lands in the Middle East between them. Later borders in that region were shaped by British and French rule. In South Asia, the border between India and Pakistan was drawn in 1947 by a British commission in a few weeks.",
      {h:"Five weeks to draw a border"},
      "The 1947 border in South Asia shows how such lines were made.",
      {table:[["",""],["Who drew it","Cyril Radcliffe, a British lawyer, chairman of the two boundary commissions for Punjab and Bengal"],["His experience","According to most accounts, he had never been to India before"],["Time","He arrived in July 1947 and had about five weeks"],["Who set the deadline","The British government and the last viceroy, Lord Mountbatten, who brought independence forward to August 1947"],["Announced","August 17, 1947, two days after independence"],["What followed","Between 12 and 20 million people crossed the new borders in both directions, and violence killed hundreds of thousands or more. Historians’ estimates of the dead differ widely. One study of census records counted about 3.4 million people “missing” after the migration, a figure that includes the dead and people who were never recorded."]]},
      "Radcliffe drew the line, but the British government set the timetable that left little time for a careful job. Naming who decided what is part of reading any border.",
      {ex:"Look at a political map of Africa and find a border that is a long straight line, for example between Egypt and Libya, or across the Sahara.\n\n**Step 1. Ask:** does it follow a river, a mountain range or a language border? Straight lines usually follow none of these.\n**Step 2. Ask:** who drew it, and when? Many straight lines in the Sahara were drawn by colonial governments along lines of latitude or longitude.\n**Step 3. Ask:** what did it change for people living there? Herders, traders and families found themselves split between two colonies, and later between two countries.", label:"Example: reading a straight border"}
    ]},
    {h:"Disputed borders: maps differ by country", body:[
      "Some borders are not agreed. Two or more governments claim the same area, or do not agree where the line runs. For these places, maps **differ** depending on who made them.",
      {list:["Some countries have laws about how their borders must be shown on maps sold or published there.","The United Nations and other international bodies usually add a note to their maps. It says that the borders and names shown are not an official statement of support.","Google’s help pages say Google Maps shows disputed boundaries as dashed gray lines. In February 2020, the Washington Post reported that in countries with a local version of the service, some borders were shown according to local law. So the same border looked different depending on where you viewed it. Google said that its local versions show a country’s position as local law requires, and that its policy is to show disputed regions fairly without endorsing any side."]},
      "As a geographer, your job is to notice and describe these differences, not to settle the dispute. Ask: Who made this map? In which country? Does it say how it shows disputed areas? Compare maps from different publishers before you draw conclusions.",
      {warn:"This primer does not take sides on any disputed border or place name. When a map shows a disputed area, look for a note that explains its choice, and compare it with maps from other countries."}
    ]},
    {h:"Where you’ll see this", body:[
      "Names and borders change on your screen too.",
      {list:["**Language settings.** Map apps show many place names in the language you choose. Change the language and Warszawa may appear as Warsaw, Varsovie or Varsovia.","**Borders by country.** As this lesson explained, the same map service may draw a disputed border differently in different countries.","**Name changes.** When a country changes its name, as with Eswatini or Türkiye, map apps, weather apps and online forms update their lists, often at different speeds.","**Your own mental map.** Some studies suggest that people who always follow turn-by-turn directions build weaker mental maps than people who often find their own way."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Every place has one correct name.","Places often have an endonym and several exonyms, and names change over time."],["Borders are natural lines.","Many borders were drawn by governments, often colonial ones. They often did not ask the people who lived there."],["If a map shows a border, it is agreed.","Some borders are disputed, and maps from different countries show them differently."],["Mental maps are just wrong maps.","Mental maps show how people know, use and feel about places. That is useful information."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["mental-map","toponym","endonym","exonym","border"]}
    ]}
   ],
   try:[
    {id:"e2u5-l10-x1", after:1, type:"mcq", q:"Tomás and his grandmother each draw a sketch map of their town. His map is full of bus routes and sports fields; hers shows the market, the church and the clinic. What does this show?", options:[
      {t:"One of the maps must be wrong", why:"Both can be right. Each shows the places that person knows and uses."},
      {t:"Sketch maps are useless for research", why:"Researchers use sketch maps exactly because they show such differences."},
      {t:"The town must have changed between the two drawings, so one map is out of date", why:"They drew the same town at the same time. The difference is in their experience."},
      {t:"Each map shows the places that person uses", ok:true, why:"Right. Mental maps differ with age, habits and needs."}]},
    {id:"e2u5-l10-x2", after:3, type:"sort", q:"For a **Spanish speaker in Spain**, is each name an **endonym** or an **exonym**?", buckets:["Endonym","Exonym"], items:[
      {t:"Sevilla (a city in Spain)", b:0, why:"Sevilla is the Spanish name of a Spanish city."},
      {t:"Londres (for London)", b:1, why:"It is the Spanish name for a city outside Spanish-speaking areas."},
      {t:"Pekín (for Beijing)", b:1, why:"It is the Spanish name for a city in China."},
      {t:"Toledo (a city in Spain)", b:0, why:"Toledo is the Spanish name of a city in Spain."},
      {t:"Alemania (for Deutschland)", b:1, why:"It is the Spanish name for Germany."}]},
    {id:"e2u5-l10-x3", after:3, type:"match", q:"Match each renaming to the reason given in the lesson.", pairs:[
      ["Salisbury → Harare (1982)","Replacing a colonial name after independence","Zimbabwe became independent in 1980."],
      ["Bombay → Mumbai (1995)","Bringing the name closer to a local language","Mumbai comes from a local name."],
      ["Turkey → Türkiye (UN, 2022)","A country asking others to use its preferred form","The UN changed at the country’s request."]]},
    {id:"e2u5-l10-x4", after:4, type:"mcq", q:"Which statement about the Berlin Conference of 1884–1885 matches the evidence?", options:[
      {t:"It set rules for claims; most borders came in later treaties", ok:true, why:"Right. The conference made rules; the colonial powers drew most of the lines afterward."},
      {t:"African rulers attended and agreed the borders", why:"No African rulers were invited."},
      {t:"It drew every border in Africa on one map", why:"It set rules for claims. Most borders were fixed later, in treaties between colonial governments."},
      {t:"It had nothing to do with colonial borders", why:"Its rules shaped how the powers divided territory, even though most lines came later."}]},
    {id:"e2u5-l10-x5", after:5, type:"spot", q:"A student wrote this about a map of a disputed area. Tap each sentence that **takes a side** or is **inaccurate**.", ask:"takes a side or is inaccurate", parts:[
      {t:"Maps of this area differ between countries.", flag:false, why:"An accurate, neutral description."},
      " ",
      {t:"The map from my country is the correct one, so the others are wrong.", flag:true, why:"This takes a side. A geographer describes the difference and who shows what."},
      " ",
      {t:"This map shows the area with dashed lines and a note explaining why.", flag:false, why:"Neutral and accurate description of the map’s choice."},
      " ",
      {t:"Every online map shows exactly the same borders everywhere.", flag:true, why:"Inaccurate. Some services show some borders differently in different countries."},
      " ",
      {t:"I will compare maps from three publishers before writing my summary.", flag:false, why:"Good practice."}]},
    {id:"e2u5-l10-x6", type:"explain", q:"Explain how a geographer should describe a border that two countries disagree about, and why.", size:"3–4 sentences", prompt:"A geographer should…", model:"A geographer should describe the dispute without deciding it. Say that the border is disputed, which governments claim what, and how different maps show it. Compare maps from several countries and publishers. Note who made each map and whether it explains its choice, for example with dashed lines or a note. This matters because maps look like facts, so a map that shows one side without saying so can mislead readers. The geographer’s task is to make the differences visible.", points:["Says the geographer describes rather than decides","Mentions comparing maps from different makers or countries","Mentions noting how each map shows the border","Explains why neutrality matters"]}
   ],
   apply:{intro:"These tasks use free maps and your own memory. Your sketch maps are private, and you never need to draw where you live.",
    tasks:[
     {t:"Draw a mental map", how:["Without looking at any map, sketch a place you know well, such as a campus, a market area or a city center (not your home).","Then compare it with a real map of the same area.","Note what you left out, what you made bigger or smaller, and why."], write:"Place… left out… bigger than real… smaller than real… why…"},
     {t:"One place, many names", how:["Choose three cities in different countries.","Find each city’s endonym and its name in two other languages.","Note any city that has been renamed, and when."], write:"City 1… endonym… exonyms… City 2… City 3… renamed? when?"},
     {t:"Compare two border maps", how:["Find two maps of one region from publishers in two different countries. The United Nations’ map of the region can be one of them.","Look for any area shown differently, or any note about boundaries.","Describe the difference neutrally: who shows what."], write:"Region… map 1 by… map 2 by… differences… notes on boundaries…"}
    ],
    proof:"A sketch map compared with a real map. Three cities with endonyms and exonyms. Two maps of one region compared neutrally."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “How Do I Describe Where I Am?” (vernacular regions and mental maps)", note:"Background reading: the textbook mentions mental maps in its section on regions. Chapter 8 “Political Geography” covers borders in more depth."}],
   sources:[{t:"Parks Australia, Uluṟu-Kata Tjuṯa National Park: Ayers Rock or Uluṟu?", url:"https://uluru.gov.au/about/frequently-asked-questions/ayers-rock-or-uluru/"},{t:"National Museum of Australia, Defining Moments: Uluru handback", url:"https://www.nma.gov.au/defining-moments/resources/uluru-handback-anangu"},{t:"UNGEGN Media Kit 11: Exonyms and endonyms", url:"https://unstats.un.org/unsd/geoinfo/ungegn/docs/Media-Kit/Media_Kit_11.pdf"},{t:"Hutchison, R. (ed.) (2010), Lynch, Kevin, in Encyclopedia of Urban Studies, SAGE, pp. 475–480 (on The Image of the City, MIT Press, 1960)", url:"https://doi.org/10.4135/9781412971973.n174"},{t:"Dahmani, L. and Bohbot, V. D. (2020), Habitual use of GPS negatively impacts spatial memory during self-guided navigation, Scientific Reports 10: 6310", url:"https://doi.org/10.1038/s41598-020-62877-0"},{t:"Chester, L. (2002), The 1947 Partition: Drawing the Indo-Pakistani Boundary, American Diplomacy (UNC)", url:"https://americandiplomacy.web.unc.edu/2002/02/the-1947-partition-drawing-the-indo-pakistani-boundary/"},{t:"Bharadwaj, P., Khwaja, A. I. and Mian, A. (2008), The Big March: Migratory Flows after the Partition of India, Economic and Political Weekly 43(35) (HKS working paper RWP08-029)", url:"https://www.hks.harvard.edu/publications/big-march-migratory-flows-after-partition-india"},{t:"Organization of African Unity (1964), AHG/Res. 16(I), Border disputes among African states, Cairo", url:"https://www.au.int/web/sites/default/files/decisions/9514-1964_ahg_res_1-24_i_e.pdf"},{t:"Political Archive of the German Federal Foreign Office, General Act of the Berlin Conference (1885)", url:"https://archiv.diplo.de/arc-en/the-political-archive/general-act-2684414"},{t:"Mamvura, Z. (2021), ‘Where Art Thou?’: Ethnocracy, Toponymic Silence, and Toponymic Subjugation in the Harare Commemorative Landscapes During the Mugabe Era (1980–2017), Urban Forum 32(1): 17–31", url:"https://doi.org/10.1007/s12132-020-09408-2"},{t:"The Sykes–Picot Agreement (1916), text, Avalon Project, Yale Law School", url:"https://avalon.law.yale.edu/20th_century/sykes.asp"}]
  },
  /* ===================== LESSON 11 · Time zones and the date line ===================== */
  {id:"e2u5-l11", title:"Time zones and the International Date Line", minutes:85,
   hook:{q:"Samoa and American Samoa are islands in the Pacific, less than 200 km apart. When it is 9:00 on Tuesday in Samoa, what time is it in American Samoa?", options:["9:00 on Tuesday","10:00 on Tuesday","9:00 on Monday","21:00 on Wednesday"], answer:2, reveal:"**9:00 on Monday.** The clocks show the same hour, but the date is one day apart, because the International Date Line runs between the islands. Samoa moved to the west side of the line at the end of 2011. This lesson explains how time zones work and why a date can change when you cross an imaginary line in the ocean."},
   goals:[
     "Explain why places have different clock times, using the Earth’s turning (15° per hour)",
     "Use UTC offsets to work out the time in another place",
     "Explain why time zones follow borders and why some offsets are not whole hours",
     "Explain the International Date Line and work out the date when crossing it"
   ],
   learn:[
    {h:"The day of two noons", body:[
      {lead:"On Sunday, November 18, 1883, many towns in the United States and Canada had noon twice."},
      "Until then, most towns kept their own local sun time, and the railroads used many different times. Timetables were confusing, and so was changing trains.",
      "The railroad companies agreed on a plan by William F. Allen, an editor of railroad timetables. North America would use a few standard time zones, each one hour apart.",
      "On that Sunday, clocks were reset to the new standard time. In towns in the eastern part of a zone, the clocks went back by a few minutes, so they reached noon a second time.",
      "It was the railroads’ decision, not a law. US time zones became law only in 1918.",
      "A year after the day of two noons, the 1884 meeting in Washington (Lesson 2) chose Greenwich as the starting line for the world’s time."
    ]},
    {h:"Why noon is not the same everywhere", body:[
      {lead:"When the sun is highest in the sky over Lagos, it has already set in parts of Asia."},
      "The Earth turns once on its axis about every 24 hours. As it turns, different places face the sun. A full turn is 360°, so in one hour the Earth turns 360 ÷ 24 = **15° of longitude**. Places 15° apart see the sun reach its highest point one hour apart.",
      "For most of history, towns used **local sun time**: noon was when the sun was highest. That meant every town had a slightly different time. When railways and the telegraph linked distant towns in the 1800s, this became confusing. Railway timetables needed shared times.",
      "The answer was **standard time zones**: regions that all use the same clock time. Lesson 2 described the 1884 meeting that chose Greenwich as the prime meridian. Time zones are counted from the same line.",
      {ex:"A town is at **75° E** longitude. How far ahead of Greenwich is its sun time?\n\n**Step 1.** The Earth turns 15° each hour.\n**Step 2.** 75 ÷ 15 = **5 hours**.\n\nThe sun is highest over this town about 5 hours before it is highest over Greenwich. East is ahead, because the Earth turns toward the east, so eastern places see the sun first.", label:"Example: longitude and sun time"},
      {key:"The Earth turns 15° of longitude each hour, so places to the east see the sun earlier. Time zones give a region one shared clock time."}
    ]},
    {h:"UTC and offsets", body:[
      "The world’s reference time is [[utc|UTC]] (Coordinated Universal Time), kept by atomic clocks. It is the modern successor to Greenwich Mean Time and does not change for summer.",
      "Every time zone is described by its [[utc-offset|UTC offset]]: how many hours it is ahead of UTC (+) or behind it (−). Nairobi uses UTC+3. Lima uses UTC−5. Seoul uses UTC+9.",
      {ex:"It is **14:00 in Nairobi** (UTC+3). What time is it in **Lima** (UTC−5)?\n\n**Step 1. Change to UTC:** Nairobi is 3 hours ahead of UTC, so subtract 3: 14:00 − 3 = **11:00 UTC**.\n**Step 2. Change to Lima:** Lima is 5 hours behind UTC, so subtract 5: 11:00 − 5 = **06:00 in Lima**.\n\nCheck: the difference between +3 and −5 is 8 hours, and 14:00 − 8 = 06:00. Lima is still in the early morning.", label:"Example: from one zone to another"},
      "Going through UTC is the safest method, because you only ever add or subtract one offset at a time. Digital Foundations, Unit 11 uses the same method for scheduling online meetings ({{time-zones|time zones}}).",
      {fig:"<svg viewBox='0 0 340 330'><text x='170' y='20' text-anchor='middle'>When it is 12:00 UTC on Monday</text><text class='s' x='12' y='44'>Place (offset)</text><text class='s' x='328' y='44' text-anchor='end'>Local time</text><rect class='d-soft' x='8' y='52' width='324' height='32' rx='6' stroke-width='1'/><text x='16' y='73'>Honolulu (−10)</text><text x='324' y='73' text-anchor='end'>02:00 Mon</text><rect class='d-soft' x='8' y='88' width='324' height='32' rx='6' stroke-width='1'/><text x='16' y='109'>Lima (−5)</text><text x='324' y='109' text-anchor='end'>07:00 Mon</text><rect class='d-sage' x='8' y='124' width='324' height='32' rx='6' stroke-width='1.5'/><text x='16' y='145'>London, winter (0)</text><text x='324' y='145' text-anchor='end'>12:00 Mon</text><rect class='d-soft' x='8' y='160' width='324' height='32' rx='6' stroke-width='1'/><text x='16' y='181'>Nairobi (+3)</text><text x='324' y='181' text-anchor='end'>15:00 Mon</text><rect class='d-soft' x='8' y='196' width='324' height='32' rx='6' stroke-width='1'/><text x='16' y='217'>Mumbai (+5:30)</text><text x='324' y='217' text-anchor='end'>17:30 Mon</text><rect class='d-soft' x='8' y='232' width='324' height='32' rx='6' stroke-width='1'/><text x='16' y='253'>Seoul (+9)</text><text x='324' y='253' text-anchor='end'>21:00 Mon</text><rect class='d-rose' x='8' y='268' width='324' height='32' rx='6' stroke-width='1.5'/><text x='16' y='289'>Kiritimati (+14)</text><text x='324' y='289' text-anchor='end'>02:00 Tue</text><text class='s' x='170' y='322' text-anchor='middle'>Same moment, two calendar dates</text></svg>", alt:"A list of local times when it is 12:00 UTC on Monday. Honolulu (−10): 02:00 Monday. Lima (−5): 07:00 Monday. London in winter (0): 12:00 Monday. Nairobi (+3): 15:00 Monday. Mumbai (+5:30): 17:30 Monday. Seoul (+9): 21:00 Monday. Kiritimati (+14): 02:00 Tuesday.", cap:"At one moment, the world shows many clock times and, for part of each day, two dates. Kiritimati, in Kiribati, is one of the first places to start each new day."}
    ]},
    {h:"Time zones follow borders, not just meridians", body:[
      "In theory, each zone would be a 15° strip of longitude. In practice, governments choose their own time, so zones bend around borders. A country usually wants one time for all its offices, schools and trains, or a few zones that follow its internal borders.",
      {list:["**China** spans about 60° of longitude, which would be about four hours of sun time. But the whole country officially uses one time, UTC+8. In the far west, the sun can rise very late by the clock.","**India** uses one zone, UTC+5:30: a half-hour offset that is between the sun times of its east and west.","**Nepal** uses UTC+5:45, one of the few offsets with 45 minutes.","**Russia**, the largest country by area, uses many zones from west to east."]},
      {h:"Spain: an hour ahead of the sun"},
      "The railroads of 1883 chose time for practical reasons. Spain shows that time can also follow politics.",
      {table:[["",""],["Longitude","By the sun, mainland Spain belongs in the same time zone as Great Britain and Portugal."],["Time zone","UTC+1 in winter: the same as France and Germany, and one hour ahead of Portugal and Great Britain"],["Since when","1940, when the government of the dictator Francisco Franco moved the clocks forward one hour. Many accounts, among them a 2013 NPR report, say the aim was to match Nazi Germany. The astronomer Pere Planesas and the physicist José María Martín-Olalla disagree: several European countries changed their clocks in wartime 1940, and they argue that Spain was lining up with its European neighbors, not with Germany in particular."],["Effect","The sun rises and sets late by the clock. In Vigo, in Galicia in the far west, the sun sets around 22:15 in midsummer."],["Debate","According to news reports, a Spanish parliamentary commission recommended a return to the time of Portugal and Great Britain in 2013, but the clocks have not been changed."]]},
      "Many places also use [[daylight-saving|daylight saving time]], moving clocks forward one hour in summer. Many countries, especially near the equator, do not. Those that do often change on different dates. So the difference between two cities can change during the year. Always check the current offset for the date you need.",
      {h:"Your turn 1"},
      "Choose two cities on different continents. Look up their current UTC offsets. In your notes, work out the time in the second city when it is 08:00 in the first, using UTC as a middle step."
    ]},
    {h:"The International Date Line", body:[
      "**A note on Your turn 1.** If your answer crosses midnight, remember to change the date too: 08:00 Monday minus 10 hours is 22:00 on **Sunday**.",
      "If you traveled east around the world, you would move your clock forward one hour in each zone. After going all the way round, you would have added 24 hours: a whole day. Somewhere, the calendar has to jump back. That place is the [[international-date-line|International Date Line]].",
      "The date line runs roughly along 180° longitude, through the Pacific Ocean, halfway around the world from Greenwich. It is not a straight line: it bends so that islands belonging to one country can share the same date. No international treaty fixes its course. It is set by the choices of the countries near it.",
      {table:[["You cross the date line…","Change the date…"],["Going west (for example from the Americas toward Asia)","Forward one day (Monday becomes Tuesday)"],["Going east (for example from Asia toward the Americas)","Back one day (Tuesday becomes Monday)"]]},
      {ex:"A flight leaves **Seoul (UTC+9) at 21:00 on Monday** and flies east for **8 hours** to **Honolulu (UTC−10)**. What is the local time and date when it lands?\n\n**Step 1. Departure in UTC:** 21:00 − 9 = **12:00 UTC Monday**.\n**Step 2. Add the flight time:** 12:00 + 8 hours = **20:00 UTC Monday**.\n**Step 3. Change to Honolulu time:** 20:00 − 10 = **10:00 Monday**.\n\nThe passengers leave on Monday night and land on Monday morning, 11 hours **earlier** by the clock than they left. They crossed the date line going east, so they “gained” a day.", label:"Example: crossing the date line"}
    ]},
    {h:"Countries that moved the line", body:[
      "Because the line follows countries’ choices, it has moved.",
      {list:["**Kiribati**, a country of islands that spread across both sides of 180°, had two dates inside one country. At the end of 1994, its eastern islands moved to the west side of the line: they went straight from Friday, December 30, 1994 to Sunday, January 1, 1995. Kiribati’s Line Islands now use UTC+14, among the first places on Earth to start each day.","**Samoa**, and the territory of Tokelau, moved to the west side of the line at the end of 2011. They wanted to share working days with Australia and New Zealand, their main trading partners. They skipped Friday, December 30, 2011. Their neighbor American Samoa stayed on the east side. That is why, in the hook, the two Samoas have the same clock time but different dates."]},
      "These changes show again that lines on the map are human choices. Even the line that decides the date was moved by governments, for practical and economic reasons."
    ]},
    {h:"Where you’ll see this", body:[
      "Time zones are built into many of the tools you use.",
      {list:["**Your phone’s clock** usually sets its time and time zone automatically, from the mobile network or the internet. It changes them when you travel.","**Online calendars** show each person a meeting in their own local time.","**Flight tickets** show departure and arrival in local times, as in the Seoul–Honolulu example.","**Pilots and air traffic controllers** use UTC, which they often call “Zulu” time, so that everyone uses the same clock.","**Daylight saving changes**: when one country changes its clocks and another doesn’t, a regular meeting between them can move by an hour for a few weeks."]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Time zones are exact 15° strips.","They follow borders and governments’ choices, so they bend and some offsets are half or quarter hours."],["Every country uses daylight saving time.","Many don’t, and those that do change on different dates."],["The date line is a treaty line along 180°.","It roughly follows 180° but bends around countries, and no treaty fixes it."],["Going west across the date line, you go back a day.","Going west, you go forward a day. Going east, you go back a day."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["time-zone","utc","utc-offset","daylight-saving","international-date-line"]}
    ]}
   ],
   try:[
    {id:"e2u5-l11-x1", after:1, type:"number", q:"A town is at **105° E**. How many hours ahead of Greenwich is its local sun time?", answer:7, tol:0, unit:"hours", why:"The Earth turns 15° per hour. 105 ÷ 15 = **7 hours** ahead (east is ahead).", wrongs:[{v:-7, tol:0, why:"East of Greenwich is ahead, not behind, so the answer is +7."},{v:1575, tol:0, why:"This multiplies 105 × 15. Divide the longitude by 15° per hour."}]},
    {id:"e2u5-l11-x2", after:2, type:"mcq", q:"It is **09:00 in Lagos** (UTC+1). What time is it in **Dhaka** (UTC+6)?", options:[
      {t:"14:00", ok:true, why:"Right. Lagos 09:00 − 1 = 08:00 UTC. Dhaka is +6: 08:00 + 6 = 14:00."},
      {t:"04:00", why:"This goes the wrong way. Dhaka is farther east, so its time is later."},
      {t:"15:00", why:"This adds 6 hours to Lagos time without first changing to UTC. The difference between +1 and +6 is 5 hours."},
      {t:"16:00", why:"This adds the two offsets together (1 + 6). The difference between them is 5 hours."}]},
    {id:"e2u5-l11-x3", after:2, type:"number", q:"It is **18:00 in Mumbai** (UTC+5:30). What time is it in **São Paulo** (UTC−3)? Give the answer as hours in decimal form (for example, 7:30 = 7.5).", answer:9.5, tol:0.01, unit:"hours (24-hour clock)", why:"Mumbai to UTC: 18:00 − 5:30 = 12:30 UTC. UTC to São Paulo: 12:30 − 3 = **09:30**, which is 9.5 in decimal form.", wrongs:[{v:10, tol:0.01, why:"This forgets the half hour in Mumbai’s offset. 18:00 − 5:30 = 12:30 UTC."},{v:15.5, tol:0.01, why:"This adds São Paulo’s offset instead of subtracting it. São Paulo is behind UTC, so subtract 3."}]},
    {id:"e2u5-l11-x4", after:3, type:"sort", q:"Is each statement **true** or **false** about time zones?", buckets:["True","False"], items:[
      {t:"China officially uses one time zone for the whole country.", b:0, why:"True: UTC+8 everywhere."},
      {t:"Every time zone is a whole number of hours from UTC.", b:1, why:"False: India uses +5:30 and Nepal +5:45."},
      {t:"Zone borders often follow national or provincial borders.", b:0, why:"True: governments choose their time."},
      {t:"Daylight saving time starts on the same date worldwide.", b:1, why:"False: many places don’t use it, and dates differ."},
      {t:"UTC changes by one hour in summer.", b:1, why:"False: UTC never changes for summer."}]},
    {id:"e2u5-l11-x5", after:4, type:"mcq", q:"A ship sails **west** across the International Date Line on **Wednesday** morning. What date should the crew use after crossing?", options:[
      {t:"Tuesday", why:"Going west, the date moves forward, not back."},
      {t:"Thursday", ok:true, why:"Right. Going west across the line, you add a day."},
      {t:"Wednesday", why:"Crossing the line always changes the date by one day."},
      {t:"It depends on the ship’s speed", why:"The date change is one day whatever the speed."}]},
    {id:"e2u5-l11-x6", after:5, type:"spot", q:"Tap each sentence about the date line that is **wrong**.", ask:"wrong", parts:[
      {t:"It runs roughly along 180° longitude.", flag:false, why:"Correct."},
      " ",
      {t:"It was fixed exactly by an international treaty in 1884.", flag:true, why:"Wrong. No treaty fixes it; countries near it choose which side to be on."},
      " ",
      {t:"Kiribati moved its eastern islands to the west side of the line at the end of 1994.", flag:false, why:"Correct: they skipped Saturday, December 31, 1994."},
      " ",
      {t:"Samoa moved to share working days with Australia and New Zealand.", flag:false, why:"Correct: they are its main trading partners."},
      " ",
      {t:"The line is perfectly straight from pole to pole.", flag:true, why:"Wrong. It bends around island groups."}]},
    {id:"e2u5-l11-x7", type:"explain", q:"Explain why a traveler flying east from Asia across the Pacific can land “before” they took off, by the clock.", size:"3–4 sentences", prompt:"Going east, you…", model:"Going east, clocks move forward in each time zone, so after nearly a full trip around the world you would be almost a day ahead. The International Date Line, near 180° in the Pacific, fixes this: crossing it eastward, the date goes back one day. So when you fly east from Asia to Hawaii, you subtract a day, which is more than the hours of the flight. That is why the local arrival time can be earlier than the local departure time.", points:["Says clocks move forward going east","Names the date line near 180°","Says the date goes back one day going east","Links this to arriving earlier by the clock"]}
   ],
   apply:{intro:"These tasks use a world clock or a time zone website. Choose any cities you like.",
    tasks:[
     {t:"Plan a call across three continents", how:["Choose three cities on three continents.","Look up their current UTC offsets (check daylight saving for this date).","Find a one-hour time between 08:00 and 20:00 local time in all three, if one exists."], write:"Cities and offsets… possible meeting time in UTC… local times… does it work for everyone?"},
     {t:"Sun time and clock time", how:["Choose a city far from the middle of its time zone, for example in the far west of China or the far east of India.","Look up today’s sunrise and sunset times there.","Compare them with a city near the middle of the same zone and explain the difference."], write:"City 1 sunrise and sunset… City 2 sunrise and sunset… explanation…"},
     {t:"Follow the date line", how:["On an online map, follow 180° longitude from north to south.","Note where the date line bends away from 180°, and which countries it goes around."], write:"Bends near… countries it goes around… why it might bend there…"}
    ],
    proof:"A meeting time for three cities worked out through UTC. Sunrise times compared in one time zone. Notes on where the date line bends."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Where in the World Am I?” (the part on the International Date Line)", note:"Read it after this lesson. It explains why the date changes when you cross the line, and why the line bends."}],
   sources:[{t:"Library of Congress, In Custodia Legis (2024), Whose Time Is It Anyway? A Brief History of Standardized Time Zones in the United States", url:"https://blogs.loc.gov/law/2024/11/whose-time-is-it-anyway-a-brief-history-of-standardized-time-zones-in-the-united-states/"},{t:"BIPM, Time metrology (UTC)", url:"https://www.bipm.org/en/time-metrology"},{t:"van Gent, R. H. (Utrecht University), Recent adjustments to the International Date Line", url:"https://webspace.science.uu.nl/~gent0113/idl/idl_recent.htm"},{t:"Martín-Olalla, J. M. (2014), Is Spanish time schedule really weird? (arXiv preprint 1406.4763)", url:"https://arxiv.org/abs/1406.4763"},{t:"Euronews (March 29, 2026), The hoax of the “Nazi time zone” in Spain (interview with astronomer Pere Planesas)", url:"https://www.euronews.com/2026/03/29/the-hoax-of-the-nazi-time-zone-in-spain-it-robs-us-of-sleep-but-aligns-us-with-europe"},{t:"NPR (November 30, 2013), Spain’s Been In The Wrong Time Zone For Seven Decades", url:"https://www.npr.org/sections/parallels/2013/11/30/244995264/spains-been-in-the-wrong-time-zone-for-seven-decades"},{t:"Bartky, I. R. (2000), Selling the True Time: Nineteenth-Century Timekeeping in America, Stanford University Press", url:"https://sup.org/books/title/?id=311"},{t:"Martín-Olalla, J. M. (2022), A chronobiological evaluation of the risks of cancelling Daylight Saving Time, Chronobiology International 39(1): 1–4", url:"https://doi.org/10.1080/07420528.2021.1963760"},{t:"US Naval Observatory, The International Date Line", url:"https://aa.usno.navy.mil/faq/international_date"},{t:"IANA Time Zone Database, australasia file (Pacific/Kiritimati, UTC+14 since January 1, 1995)", url:"https://data.iana.org/time-zones/tzdb/australasia"}]
  },
  /* ===================== LESSON 12 · Reading maps critically, and what comes next ===================== */
  {id:"e2u5-l12", title:"Putting it together: reading any map, and what comes next", minutes:80,
   hook:{q:"A colorful world map of “internet users” spreads online. Which single question would tell you the most about whether it is fair?", options:["Are the colors bright and easy to tell apart on a phone?","Has it been shared by many people and liked by experts?","Does it have a clear title and a neat, modern design?","Does it show counts or rates, and what projection does it use?"], answer:3, reveal:"**Counts or rates, and which projection.** A count map makes countries with many people look important, and a Mercator projection makes countries far from the equator look large. Together, they can give a very wrong impression. This last lesson puts the unit’s tools together into one routine for reading any map, then looks ahead to Unit 6."},
   goals:[
     "Use a five-question routine to read any map critically",
     "Combine scale, coordinates, projection and rates in one map reading",
     "Recall the big ideas of geography from this unit: location, place, region, scale and connection",
     "Describe how Units 6 to 8 will use maps"
   ],
   learn:[
    {h:"Inside the cone", body:[
      {lead:"On August 13, 2004, Hurricane Charley struck the west coast of Florida, in the United States."},
      "Forecast maps from the US National Hurricane Center had shown a cone: the area where the center of the storm was likely to go. A line through the middle of the cone pointed toward the Tampa Bay area.",
      "Instead, Charley suddenly grew stronger and turned toward the coast earlier. It struck near Punta Gorda, about 70 miles (110 km) south of Tampa, as a Category 4 hurricane.",
      "Punta Gorda had been inside the cone all along. But many people there were not prepared, because they had expected the storm to hit farther north. A 2007 study by the researcher Kenneth Broad and colleagues found that many people had focused on the thin line in the middle of the cone.",
      "The map was not wrong. Many readers did not know what its symbols showed. This lesson puts together the questions that help with any map."
    ]},
    {h:"Five questions for any map", body:[
      {lead:"You now have the tools to read a map the way a geographer does."},
      "Each lesson in this unit added one question. Put together, they make a routine you can use on any map: in a textbook, a news story, an app or a sign.",
      {ol:["**What and where?** Read the title and legend. Find the area: coordinates, place names, the scale (Lessons 2 and 6).","**How was the Earth flattened?** For large areas, check the projection. Are sizes true (Lesson 7)?","**What do the symbols show?** Which map type is it? Counts or rates? What are the class breaks (Lesson 8)?","**Where do the data come from, and when?** Source, date, satellite or survey, who is missing (Lessons 5 and 9)?","**Who made it, and for whom?** Whose names and borders does it use? What purpose shapes its choices (Lessons 5 and 10)?"]},
      "Question 3 would have helped many people in Punta Gorda, in the opening. The cone shows where the storm’s center may go, not how far its wind and rain will reach.",
      {fig:"<svg viewBox='0 0 340 330'><defs><marker id='e2u5-l12-a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path class='d-inkf' d='M0 0L10 5L0 10z'/></marker></defs><text x='170' y='20' text-anchor='middle'>Reading a map in five questions</text><rect class='d-sage' x='30' y='32' width='280' height='44' rx='10' stroke-width='1.5'/><text x='170' y='52' text-anchor='middle'>1. What and where?</text><text class='s' x='170' y='68' text-anchor='middle'>title, legend, scale, coordinates</text><rect class='d-gold' x='30' y='92' width='280' height='44' rx='10' stroke-width='1.5'/><text x='170' y='112' text-anchor='middle'>2. How was it flattened?</text><text class='s' x='170' y='128' text-anchor='middle'>projection: are sizes true?</text><rect class='d-lup' x='30' y='152' width='280' height='44' rx='10' stroke-width='1.5'/><text x='170' y='172' text-anchor='middle'>3. What do the symbols show?</text><text class='s' x='170' y='188' text-anchor='middle'>map type, counts or rates, breaks</text><rect class='d-rose' x='30' y='212' width='280' height='44' rx='10' stroke-width='1.5'/><text x='170' y='232' text-anchor='middle'>4. Which data, from when?</text><text class='s' x='170' y='248' text-anchor='middle'>source, date, who is missing</text><rect class='d-panel' x='30' y='272' width='280' height='44' rx='10' stroke-width='1.5'/><text x='170' y='292' text-anchor='middle'>5. Who made it, for whom?</text><text class='s' x='170' y='308' text-anchor='middle'>purpose, names, borders</text><path class='d-ink' d='M170 76V90' stroke-width='2' fill='none' marker-end='url(#e2u5-l12-a)'/><path class='d-ink' d='M170 136V150' stroke-width='2' fill='none' marker-end='url(#e2u5-l12-a)'/><path class='d-ink' d='M170 196V210' stroke-width='2' fill='none' marker-end='url(#e2u5-l12-a)'/><path class='d-ink' d='M170 256V270' stroke-width='2' fill='none' marker-end='url(#e2u5-l12-a)'/></svg>", alt:"Five boxes in a column joined by arrows: 1. What and where? (title, legend, scale, coordinates). 2. How was it flattened? (projection: are sizes true?). 3. What do the symbols show? (map type, counts or rates, breaks). 4. Which data, from when? (source, date, who is missing). 5. Who made it, for whom? (purpose, names, borders).", cap:"The five questions bring together the whole unit. Not every map needs all five, but checking them takes little time."},
      {key:"Read any map with five questions: what and where, how flattened, what the symbols show, which data from when, and who made it for whom."}
    ]},
    {h:"Example: a flood map", body:[
      "Here is a full reading of a map described in words.",
      {ex:"**The map:** “Flood risk, Lower Valley District, 2024”. Made by a national water agency. Scale 1:40,000. Legend: dark blue = flooded at least once in 10 years; light blue = at least once in 100 years. A school and a clinic are marked.\n\n**1. What and where?** A flood-risk map of one district. 1:40,000 is a large-scale map, so it shows a small area in detail. On the map, the school is 2.5 cm from the river. 2.5 × 40,000 = 100,000 cm = **1 km**.\n\n**2. How flattened?** The area is small, so the projection makes little difference.\n\n**3. Symbols:** a choropleth-like map of zones, using the chance of flooding, which is a rate over time, not a count of floods. The school is in the light-blue zone; the clinic is in the dark-blue zone.\n\n**4. Data and date:** a named agency, 2024. Flood risk can change with new dams, more paved land or changes in rainfall, so check for updates.\n\n**5. Who and why?** A government agency that plans flood protection. Its purpose is safety planning.\n\n**Conclusion:** the clinic is at higher risk than the school. A planner could ask the agency how the zones were calculated, and whether the clinic needs protection or a new site.", label:"Example: reading a flood-risk map with five questions"},
      "Notice that the five questions led to a useful conclusion and to good follow-up questions. That is the purpose of the routine.",
      {h:"The hurricane cone, read with the five questions"},
      {table:[["Question","The cone from the opening"],["What and where?","The likely path of a storm’s center over the next few days, on a regional map"],["How flattened?","The area is regional, so the projection makes little difference."],["What do the symbols show?","The cone shows where the **center** may go. It is drawn so that about two-thirds of past forecast errors fall inside it. It does not show the size of the storm, and wind, rain and flooding can reach far outside the cone."],["Data and date?","Forecasts are updated often, so an old map can be dangerously out of date."],["Who and why?","A government weather agency, for public safety. Local emergency officials decide who must leave."]]},
      "Question 3 is the one many people skipped in 2004."
    ]},
    {h:"Example: a viral world map", body:[
      {ex:"**The map:** a world map shared online, with the title “Where the internet users are”. Countries are shaded by the **number** of internet users. It uses a Mercator projection. There is no source or date.\n\n**1. What and where?** The world, at a very small scale.\n**2. How flattened?** Mercator: Russia, Canada and Greenland look much larger than they are, and tropical countries look smaller.\n**3. Symbols:** a choropleth of counts. Countries with large populations will look dark even if a smaller share of their people use the internet.\n**4. Data and date:** missing. Internet use changes fast, so an old map can be very wrong.\n**5. Who and why?** Unknown.\n\n**Conclusion:** the map can’t answer “Where is internet access best or worst?” A better map would show the **percentage** of people using the internet, on an **equal-area** projection. It would also name its source, such as the International Telecommunication Union, and give a date.", label:"Example: what is wrong with this map?"},
      {h:"Your turn 1"},
      "Find one map in the news this week. In your notes, answer the five questions about it in one line each."
    ]},
    {h:"The big ideas of this unit", body:[
      "**A note on Your turn 1.** You may not find answers to all five. A missing answer is a finding too: it tells you what to be careful about.",
      "Behind the tools are a few big ideas that geographers use all the time.",
      {table:[["Idea","In one sentence","Lessons"],["Location","Where something is: exactly (coordinates) or relative to other places","2, 3"],["Place","A location with physical and human characteristics and meanings","3"],["Region","An area grouped by a shared feature, a link to a center or a shared image","4"],["Scale","How much the map shrinks the world, and the size of the area studied","6"],["Connection","How places are linked by routes, trade, signals and time","3, 9, 11"],["Representation","Maps are models made by people with choices about projection, data, names and borders","5, 7, 8, 10"]]},
      "These ideas are linked. Location and scale tell you where and how much. Place and region tell you what a location is like and what it belongs to. Connection tells you how it relates to other places. Representation reminds you that every map of these things was made by someone, with choices. When you read about any place in the news, you can ask about all six.",
      "Lesson 1 asked: “What is where, and why?” You can now describe the **where** precisely and read the maps that show it critically. The next three units focus on the **why**."
    ]},
    {h:"What comes next: Units 6 to 8", body:[
      "**Unit 6, Climate, landforms and natural hazards,** turns to physical geography. You will use latitude to explain why climates differ, and read isoline maps of temperature. You will also read maps of tectonic plates to see where earthquakes and volcanoes happen. You will read official hazard maps and learn why the same storm or earthquake harms some places far more than others.",
      "**Unit 7, People: population, cities and movement,** uses choropleth and dot maps of people. Counts and rates will matter again when you compare births, crowding and city growth.",
      "**Unit 8, Resources, land use and the environment,** uses satellite images of forests and maps of water and energy. It also asks who is responsible for changes to the environment, and looks at the evidence.",
      "Some habits help you keep using maps well after this unit. When two maps of the same topic disagree, look at the dates and the sources. Check whether they show counts or rates. The difference is often there. When a map makes you feel strongly, slow down and check it before you share it. When you make a map yourself, add a title, a legend, a scale, a source and a date. For any world map of sizes or data, choose an equal-area projection.",
      "Keep the five questions with you. Every map in the next three units, and every map in the news, can be read with them."
    ]},
    {h:"Where you’ll see this", body:[
      "The five questions work on the maps you meet every day.",
      {table:[["Map","The first question to ask"],["A storm or flood warning in a weather app","What do the colors or the cone show, and when was the map made?"],["An election map in the news","Counts or shares? Land area or people?"],["A map shared on social media","Who made it, from which data, and when?"],["A route in a map app","Which data does it use, such as traffic, and what does it leave out, such as steep hills or unlit paths?"],["A world map of any data","Which projection? Are sizes true?"]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Reading a map critically means distrusting all maps.","It means knowing what a map can and can’t tell you, and checking the choices behind it."],["Only world maps need checking.","Local maps can mislead too, through old data, counts instead of rates or missing places."],["A map from an official agency needs no questions.","Official maps are usually reliable, but they have purposes and dates too. Check them like any other."],["Geography ends with maps.","Maps are the tools. The next units use them to explain climates, hazards, people and resources."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["geography","map-scale","map-projection","choropleth-map","geographic-scale"]}
    ]}
   ],
   try:[
    {id:"e2u5-l12-x1", after:1, type:"order", q:"Put the five map-reading questions in the order this lesson uses.", items:[
      {t:"What does it show, and where?", why:"Start by finding the topic and the area."},
      {t:"How was the Earth flattened?", why:"Then check the projection, which matters for large areas."},
      {t:"What do the symbols show: counts or rates?", why:"Next, read the data shown."},
      {t:"Where do the data come from, and when?", why:"Then check the source and date."},
      {t:"Who made it, and for whom?", why:"Finally, think about purpose, names and borders."}]},
    {id:"e2u5-l12-x2", after:2, type:"number", q:"On a map at **1:20,000**, a village is **3 cm** from a river. How far is it on the ground, in **kilometers**?", answer:0.6, tol:0.001, unit:"km", why:"3 × 20,000 = 60,000 cm. 60,000 ÷ 100,000 = **0.6 km** (600 m).", wrongs:[{v:60000, tol:0, why:"This is in centimeters. Divide by 100,000 to get kilometers."},{v:6, tol:0, why:"Check the conversion: 60,000 cm is 600 m, which is 0.6 km."},{v:600, tol:0, why:"This is in meters. The question asks for kilometers."}]},
    {id:"e2u5-l12-x3", after:2, type:"number", q:"The flood map’s district has **180,000** people. **45** of them were injured in floods last year. What is the injury rate **per 1,000 people**?", answer:0.25, tol:0.001, unit:"per 1,000", why:"45 ÷ 180,000 = 0.00025. Multiply by 1,000: **0.25 per 1,000** people.", wrongs:[{v:4000, tol:1, why:"This divides the wrong way (180,000 ÷ 45). Divide injuries by population."},{v:25, tol:0, why:"This multiplies by 100,000. The question asks per 1,000."}]},
    {id:"e2u5-l12-x4", after:3, type:"spot", q:"A school textbook shows a world map titled “Coffee exports”. Tap each feature that is a **problem** for comparing countries.", ask:"a problem", parts:[
      {t:"The title and the year of the data, 2023, are printed at the top.", flag:false, why:"A clear title and a date are good practice."},
      " ",
      {t:"The projection is Mercator, so northern countries look very large.", flag:true, why:"Mercator makes countries far from the equator look larger, and most coffee comes from the tropics, so the map distorts the comparison."},
      " ",
      {t:"The legend shows five classes from light to dark brown.", flag:false, why:"A sequential palette with a legend is good practice."},
      " ",
      {t:"There is no source for the export figures.", flag:true, why:"Without a source, the data can’t be checked."},
      " ",
      {t:"The class breaks are not shown in the legend.", flag:true, why:"Without the breaks, you can’t read the values for each color."}]},
    {id:"e2u5-l12-x5", after:4, type:"match", q:"Match each big idea to the example that shows it.", pairs:[
      ["Location","A well at 15.42° N, 0.53° E","Coordinates give an exact location."],
      ["Region","The towns whose workers commute to one city","A functional region linked to a node."],
      ["Scale","A study of poverty at the district level instead of the national level","Changing the size of the area studied."],
      ["Representation","Two publishers show one border differently","Maps are choices made by people."],
      ["Connection","A new rail line cuts travel time between two towns","Links between places change relative location."]]},
    {id:"e2u5-l12-x6", after:5, type:"mcq", q:"Which unit of the Geography primer will mainly use isoline maps of temperature and maps of tectonic plates?", options:[
      {t:"Unit 5, Maps, scale and place", why:"This unit taught how to read isolines, but it doesn’t study climate and plates."},
      {t:"Unit 7, People: population, cities and movement", why:"Unit 7 uses population maps, mostly choropleths and dot maps."},
      {t:"Unit 6, Climate, landforms and natural hazards", ok:true, why:"Right. Unit 6 uses these maps to explain climates, earthquakes and volcanoes."},
      {t:"Unit 8, Resources, land use and the environment", why:"Unit 8 uses maps of resources, land use and satellite images of forests."}]},
    {id:"e2u5-l12-x7", type:"explain", q:"Choose any map you have seen recently (or imagine one). Explain how you would check it with the five questions, and which question you think matters most for that map.", size:"4–6 sentences", prompt:"The map shows…", model:"The map shows the share of homes with electricity in each province of a country. First I would read the title, legend and scale to know what and where. The area is one country, so the projection matters less. It shows percentages, which is right for comparing provinces, but I would check the class breaks. Then I would look for the source and date, because electricity access changes quickly. Finally, I would ask who made it. For this map, the date matters most, because an old map would hide recent changes.", points:["Names the map and its topic","Goes through several of the five questions","Says whether it shows counts or rates","Mentions source and date","Chooses the most important question and explains why"]}
   ],
   apply:{intro:"These tasks bring the unit together. Use any maps you like, from anywhere in the world.",
    tasks:[
     {t:"A full map reading", how:["Choose one thematic map from a statistics office, a news story or an atlas.","Answer the five questions in a few lines each.","Write one sentence on what the map can tell you and one on what it can’t."], write:"Map… 1 what and where… 2 projection… 3 symbols… 4 data and date… 5 maker and purpose… can tell… can’t tell…"},
     {t:"Improve a map", how:["Choose a map that you think could be better: wrong projection, counts instead of rates, no source.","Write three changes that would make it fairer or clearer."], write:"Map… problem 1 and fix… problem 2 and fix… problem 3 and fix…"},
     {t:"Prepare for Unit 6", how:["Find a climate graph or a rainfall map from a national weather service for any city.","Note the city’s latitude and whether it is near the sea or high in the mountains.","Write one question you hope Unit 6 will answer about its climate."], write:"City… latitude… near the sea or mountains… my question…"}
    ],
    proof:"One map read with all five questions. Three improvements for a weaker map. A climate graph or rainfall map with a question for Unit 6."},
   read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, sections “Changes in Places: Diffusion” and “The Human-Environment Relationship”", note:"Read them after this lesson. They introduce ideas that Units 7 and 8 develop: how things spread across space, and how people and environments shape each other."}],
   sources:[{t:"Broad, K., Leiserowitz, A., Weinkle, J. and Steketee, M. (2007), Misinterpretations of the “Cone of Uncertainty” in Florida during the 2004 Hurricane Season, Bulletin of the American Meteorological Society 88(5): 651–667", url:"https://doi.org/10.1175/BAMS-88-5-651"},{t:"NOAA National Hurricane Center, Definition of the NHC Track Forecast Cone", url:"https://www.nhc.noaa.gov/aboutcone.shtml"},{t:"Golebiowska, I., Korycka-Skorupa, J. and Slomska-Przech, K. (2021), Common Thematic Map Types, Geographic Information Science & Technology Body of Knowledge (UCGIS)", url:"https://doi.org/10.22224/gistbok/2021.2.7"},{t:"Monmonier, M. (2018), How to Lie with Maps, 3rd ed., University of Chicago Press", url:"https://press.uchicago.edu/ucp/books/book/chicago/H/bo27400568.html"},{t:"USGS, Map Scales (fact sheet)", url:"https://pubs.usgs.gov/fs/2002/0015/report.pdf"},{t:"Beven, J. and Franklin, J. (NOAA National Hurricane Center) (2005), Atlantic Hurricane Season of 2004, Mariners Weather Log 49(1)", url:"https://www.vos.noaa.gov/MWL/april_05/atlantic.shtml"}]
  }
  ],
  checkpoint:["e2u5-q02","e2u5-q08","e2u5-q14","e2u5-q20","e2u5-q26","e2u5-q32","e2u5-q38","e2u5-q44","e2u5-q50","e2u5-q56","e2u5-q62","e2u5-q68"],
  cpBank:[
    {id:"e2u5-cp01", lesson:"e2u5-l1", level:1, q:"A researcher asks: “Why are most bakeries in this city within 200 m of a bus stop?” Which branch of geography is this question mainly in?", options:[
      {t:"Physical geography, because it is about distance", why:"Distance is used by both branches. Bakeries and buses are human activities."},
      {t:"Human geography, because it is about where people’s businesses are and why", ok:true, why:"Right. The location of businesses is a human geography topic."},
      {t:"Neither, because it is an economics question", why:"Economics might study bakery prices. This question asks about location, so it is geography."},
      {t:"Physical geography, because cities are built on the land and bus stops are on the ground", why:"Cities are built by people; their layout is a human topic."}]},
    {id:"e2u5-cp02", lesson:"e2u5-l2", level:1, q:"A rescue message gives a position as **−13.5, 48.2**. Which description is right?", options:[
      {t:"South of the equator and east of Greenwich", ok:true, why:"Right. Negative latitude means south; positive longitude means east."},
      {t:"North of the equator and east of Greenwich", why:"The minus sign on the latitude means south."},
      {t:"South of the equator and west of Greenwich", why:"The longitude is positive, so it is east."},
      {t:"It can’t be read without N, S, E or W letters", why:"In decimal degrees, signs replace the letters."}]},
    {id:"e2u5-cp03", lesson:"e2u5-l5", level:1, q:"A printed map of bus routes has a title, a legend and a scale bar, but no source and no date. Which question can you **not** answer from it?", options:[
      {t:"What do the colored lines mean?", why:"The legend answers this."},
      {t:"How far is it between two stops?", why:"The scale bar answers this."},
      {t:"What is the map about?", why:"The title answers this."},
      {t:"Are these routes still the current ones?", ok:true, why:"Right. Without a date (and a source to check), you can’t tell whether the routes are current."}]},
    {id:"e2u5-cp04", lesson:"e2u5-l3", level:2, q:"A desert town has little water and poor soil, but it sits where a new highway meets a railway to two ports. Its population is growing fast. Which explanation fits best?", options:[
      {t:"A good site, because highways improve the land", why:"Roads don’t change the soil or water. They change connections."},
      {t:"Its absolute location changed when the highway was built", why:"Its coordinates stayed the same."},
      {t:"A strong situation outweighs a poor site", ok:true, why:"Right. Its connections, not its land, attract people and trade."},
      {t:"A perceptual region formed around it", why:"Nothing here is about how people imagine a region."}]},
    {id:"e2u5-cp05", lesson:"e2u5-l4", level:2, q:"A radio station’s signal reaches 40 villages around a town. A map of “the area our listeners live in” is mainly which kind of region?", options:[
      {t:"Formal, because all listeners like the same station", why:"They are grouped by their link to the station, not by a shared feature they all have."},
      {t:"Functional, with the station as its node", ok:true, why:"Right. A broadcast area is a classic functional region."},
      {t:"Perceptual, because listeners imagine it", why:"Its edge is set by the signal’s reach, not by people’s images."},
      {t:"Not a region, because radio is invisible", why:"Regions can be defined by any shared link, including signals."}]},
    {id:"e2u5-cp06", lesson:"e2u5-l6", level:2, q:"On a 1:50,000 map, Wanjiru measures **2.8 cm** between a school and a health post. Walking at about 5 km per hour, how long will the walk take?", options:[
      {t:"About 17 minutes", ok:true, why:"Right. 2.8 × 50,000 = 140,000 cm = 1.4 km. 1.4 ÷ 5 = 0.28 hours, about 17 minutes."},
      {t:"About 3 hours", why:"This treats the distance as 14 km. 140,000 cm is 1.4 km."},
      {t:"About 2 minutes", why:"This treats the distance as 140 m. 140,000 cm is 1,400 m."},
      {t:"About 28 minutes", why:"0.28 hours is not 28 minutes; multiply by 60 to get about 17 minutes."}]},
    {id:"e2u5-cp07", lesson:"e2u5-l7", level:2, q:"A news site wants a world map that shows how much land each country has under forest. Which choice is best?", options:[
      {t:"A Mercator map, because readers know it", why:"Mercator would enlarge northern forests and shrink tropical ones."},
      {t:"A conformal map, because shapes matter most", why:"For comparing land areas, sizes matter most, and conformal maps distort them."},
      {t:"Any map, because projection doesn’t affect world maps", why:"Projection matters most for world maps."},
      {t:"An equal-area projection such as Equal Earth", ok:true, why:"Right. Comparing land areas needs true sizes."}]},
    {id:"e2u5-cp08", lesson:"e2u5-l8", level:2, q:"Town M has 64 bicycle accidents and 80,000 people. What is the rate per 1,000 people, and which map type would compare such rates across towns?", options:[
      {t:"64 per 1,000, shown on a choropleth", why:"64 is the count. Divide by the population first."},
      {t:"0.8 per 1,000, shown as isolines", why:"The rate is right, but accident rates don’t change smoothly across space, so isolines don’t suit them."},
      {t:"0.8 per 1,000, shown on a choropleth of districts", ok:true, why:"Right. 64 ÷ 80,000 × 1,000 = 0.8. Rates for areas suit a choropleth."},
      {t:"1,250 per 1,000, shown with proportional symbols", why:"This divides the wrong way (80,000 ÷ 64)."}]},
    {id:"e2u5-cp09", lesson:"e2u5-l9", level:3, q:"A city overlays three GIS layers to choose a market site: homes, roads and flood zones. The homes layer is from 2012, and a large new neighborhood was built in 2020. What is the main risk?", options:[
      {t:"The layers won’t line up because they were made in different years with different software", why:"Layers line up if they share coordinates, whatever their dates."},
      {t:"The result may miss the new neighborhood’s residents", ok:true, why:"Right. Old data can leave people out of the analysis. Update the layer or check on the ground."},
      {t:"Flood zones can’t be put in a GIS", why:"Flood zones are a common GIS layer."},
      {t:"The overlay will choose a site inside the flood zone", why:"The flood layer still removes flood areas; the problem is the outdated homes layer."}]},
    {id:"e2u5-cp10", lesson:"e2u5-l10", level:3, q:"A textbook map of a region shows a border as settled. A map from a neighboring country shows the same border as disputed. A student must write one neutral sentence. Which is best?", options:[
      {t:"“The two maps show the border differently.”", ok:true, why:"Right. It reports what each map shows without deciding the dispute."},
      {t:"“The textbook is right, because textbooks are checked.”", why:"This takes a side without evidence about the dispute itself."},
      {t:"“The border is disputed, so neither map should be used.”", why:"Both maps are useful evidence about how each country sees the border."},
      {t:"“The neighbor’s map is right, because it mentions the dispute.”", why:"This also takes a side."}]},
    {id:"e2u5-cp11", lesson:"e2u5-l11", level:3, q:"A video call is set for **07:00 on Tuesday in Auckland (UTC+13)**. What is the local time and day in **Lima (UTC−5)**?", options:[
      {t:"13:00 on Tuesday", why:"The time is right, but going back to UTC crosses midnight, so it is still Monday."},
      {t:"01:00 on Wednesday", why:"This adds the 18-hour difference instead of subtracting it."},
      {t:"19:00 on Monday", why:"This uses only the 13-hour offset and forgets Lima’s −5."},
      {t:"13:00 on Monday", ok:true, why:"Right. 07:00 − 13 = 18:00 UTC on Monday. 18:00 − 5 = 13:00 Monday in Lima."}]},
    {id:"e2u5-cp12", lesson:"e2u5-l12", level:3, q:"A post shares a Mercator world map titled “Where poverty is worst”, shading countries by the **number** of poor people, with no date. Which two problems from this unit matter most for comparing countries?", options:[
      {t:"The title is too long, and the legend is in the corner", why:"These are style issues, not problems with the comparison."},
      {t:"It uses latitude and longitude, and it is a reference map rather than a thematic one", why:"Coordinates are fine, and this is a thematic map."},
      {t:"Counts, not rates, and distorted country sizes", ok:true, why:"Right. Counts mostly show population, and Mercator changes how large countries look. The missing date is a third problem."},
      {t:"It shows the whole world, and it is small scale", why:"A world map is always small scale; that alone is not a problem."}]}
  ],
  codex:[
    {id:"what-is-geography", title:"What geography studies", aka:["geography","physical geography","human geography","spatial perspective","human–environment relationship"], tags:["geography","foundations"],
     summary:"Geography asks what is where on the Earth’s surface, why it is there, and how places are connected.",
     levels:{
      starter:["**Geography** studies the Earth’s surface and the people who use it. Its central question is “What is where, and why?” A geographer looking at a market asks why it grew at that crossroads, how far people travel to it and which roads they use.","Geography has two branches. **Physical geography** studies climate, landforms, rivers, soils, plants and animals. **Human geography** studies population, cities, migration, farming, trade, culture and politics. Many important questions need both, because people and the environment affect each other in both directions.","Geographers look for **patterns** (how things are spread across space), **connections** between places, and the **scale** of the area they study.",{key:"Geography explains where things are, why they are there, and how places are linked."}],
      builder:["Many subjects study the same topics as geography. What makes geography different is the **spatial perspective**: attention to position, distance, pattern and connection. A topic counts as geographic when it can be mapped and when its location helps explain it.","The **human–environment relationship** runs two ways. The environment shapes what people do: rain and soil limit crops, rivers and coasts attract ports. People change the environment: they clear forests, build dams and change the climate.",{table:[["Question","Branch"],["Why is one side of a mountain range dry?","Physical"],["Why do young adults move to big cities?","Human"],["Why did a lake shrink after rivers were used for irrigation?","Both"]]},"When the record shows who made a decision that changed a place, geographers name them. The shrinking of the Aral Sea followed Soviet decisions from the 1960s to take river water for cotton; the costs fell on fishing towns and on people’s health around the lake.","**How to use it.** For any topic, ask three things: where is it, why there, and what is it connected to?"],
      pro:["Definitions of geography have changed over time. Older traditions focused on describing regions. In the mid-twentieth century, a “spatial science” approach used models and statistics to find general patterns. Later, humanistic geographers stressed people’s experience of place, and critical and feminist geographers asked how power shapes space. Today these traditions exist side by side.","The old idea of **environmental determinism**, that climate and land decide the character of societies, was used in the past to justify colonial rule and racist ideas. Geographers rejected it. Unit 8 discusses it and the alternatives.","Geographic research uses many methods: fieldwork, interviews, surveys, censuses, satellite images and GIS. Waldo Tobler’s “first law of geography” (near things are more related than distant things) is a useful guide, though “near” can mean travel time or cost as well as distance.","The companion textbook used in this primer (Dorrell and Henderson’s *Introduction to Human Geography*) defines geography from a spatial perspective and treats human and physical geography as linked. Its examples are mostly from the United States; this primer adds examples from every region."]},
     related:["latitude-longitude","place-and-region","map-elements-and-scale"],
     read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “What Is Geography?”"}],
     sources:[{t:"Dorrell and Henderson, Introduction to Human Geography, 1.2 What Is Geography? (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography_(Dorrell_and_Henderson)/01%3A_Introduction_to_Geography/1.02%3A_What_Is_Geography"},{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"}],
     checked:"2026-12"},
    {id:"latitude-longitude", title:"Latitude, longitude and the prime meridian", aka:["coordinates","latitude","longitude","equator","prime meridian","parallels","meridians","Greenwich","decimal degrees"], tags:["geography","maps"],
     summary:"How two numbers name any point on Earth, why 0° longitude is at Greenwich, and how to read coordinates.",
     levels:{
      starter:["Any point on Earth can be named with two numbers, called **coordinates**. **Latitude** says how far north or south of the **equator** a place is, from 0° to 90° N or 90° S. **Longitude** says how far east or west of the **prime meridian** a place is, from 0° to 180° E or 180° W.","Coordinates are written latitude first. Nairobi is at about 1.3° S, 36.8° E. On phone maps, south and west are shown with a minus sign: −1.28, 36.82.","One degree of latitude is always about 111 km on the ground. One degree of longitude is about 111 km at the equator and shrinks to zero at the poles, because meridians meet there.",{key:"Latitude is north–south from the equator; longitude is east–west from the prime meridian."}],
      builder:["Lines of latitude are **parallels**: circles parallel to the equator. Lines of longitude are **meridians**: half circles from pole to pole.","Degrees are split into 60 minutes (′). To change 33°52′ to decimal degrees, divide the minutes by 60: 52 ÷ 60 = 0.87, so 33.87°. To go back, multiply the decimal part by 60.",{table:[["Rule","Example"],["North–south distance ≈ degrees × 111 km","10° N to 25° N: 15 × 111 = 1,665 km"],["Opposite sides of the equator: add the latitudes","5° S to 10° N = 15°"],["Longitude degree ≈ 111 km × cos(latitude)","About 56 km at 60°"]]},"The 111 km figure follows from the Earth’s size: a mean radius of about 6,371 km gives a circumference of about 40,000 km, and 40,000 ÷ 360 ≈ 111.","**Common error:** swapping latitude and longitude. A latitude can never be more than 90, which helps you spot the mistake."],
      pro:["The equator follows from the Earth’s spin, but the prime meridian was a choice. In October 1884, the International Meridian Conference in Washington, DC, with representatives of 25 countries, adopted the Greenwich meridian. Many sea charts already used it, and Britain was then the leading sea power. Some countries kept their own meridians for years afterward. The conference did not fix the course of the date line.","Modern satellite positioning uses a reference frame whose zero meridian is about 100 m east of the historic line at the Royal Observatory. The old line was fixed by a telescope aligned with the local direction of gravity (the plumb line), which is slightly tilted at Greenwich; satellite frames are measured from the Earth’s center of mass. For everyday use the difference doesn’t matter.","The Earth is not a perfect sphere: it is slightly flattened at the poles (equatorial radius about 6,378 km, polar radius about 6,357 km). Latitude used on maps is usually “geodetic” latitude, measured against a model shape called an ellipsoid, such as WGS 84. For the calculations in this unit, the 111 km rule is accurate enough."]},
     related:["date-line-and-world-time","remote-sensing-gps-gis","map-projections"],
     read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Where in the World Am I?”"}],
     sources:[{t:"NASA, Earth Fact Sheet", url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"},{t:"R. H. van Gent, The International Meridian Conference (1884) and Afterwards", url:"https://webspace.science.uu.nl/~gent0113/idl/idl_imc_1884.htm"},{t:"Malys et al. (2015), Why the Greenwich meridian moved, Journal of Geodesy 89", url:"https://link.springer.com/article/10.1007/s00190-015-0844-y"},{t:"Royal Museums Greenwich, What is the prime meridian and why is it in Greenwich?", url:"https://www.rmg.co.uk/stories/topics/what-prime-meridian-and-why-it-greenwich"},{t:"Dorrell and Henderson, 1.4 Where In The World Am I? (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography_(Dorrell_and_Henderson)/01%3A_Introduction_to_Geography/1.04%3A_Where_In_The_World_Am_I"},{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"}],
     checked:"2026-12"},
    {id:"place-and-region", title:"Place, site, situation and region", aka:["relative location","site","situation","place","sense of place","region","formal region","functional region","perceptual region","vernacular region","nodal region"], tags:["geography","concepts"],
     summary:"How geographers describe places by their site and situation, and group them into formal, functional and perceptual regions.",
     levels:{
      starter:["**Relative location** describes a place by its links to other places: “two streets past the market” or “an hour by bus from the capital”.","A place’s **site** is the land it is built on: hills, water, soil, shelter. Its **situation** is its position among other places and routes. Singapore has a small site but an excellent situation on a main sea route.","A **region** is an area grouped together by something it shares. **Formal regions** share a feature (a climate, a language, a government). **Functional regions** are linked to a center (a city’s commuter area). **Perceptual regions** share a name and an image, but people draw their edges differently (“the Middle East”, “the Outback”).",{key:"Site is the land; situation is the connections. Regions are drawn by people for a purpose."}],
      builder:["Relative location can change while absolute location stays the same. A new bridge or railway can bring a town “closer” to a city in travel time.","Many cities grew because of situation despite a poor site. New Orleans is partly below sea level but near the mouth of the Mississippi. Timbuktu declined as trade moved from Saharan caravan routes to sea routes along the coast, and after a Moroccan invasion in 1591.",{table:[["Region","What makes it a unit","Border"],["Formal","A shared feature","Often a zone of change; sharp for countries"],["Functional","Links to a node","Fades with distance"],["Perceptual","A shared name and image","Different for different people"]]},"Regions are tools. The same place belongs to many regions at once: a town in northern Nigeria is in the Sahel, a Nigerian state, a city’s market area and the perceptual region “West Africa”.","**How to use it.** When you read a regional statistic, ask which rule defined the region."],
      pro:["A **place** is a location with meaning. Humanistic geographers, such as Yi-Fu Tuan, wrote about the difference between abstract space and lived place, and about people’s attachment to places (sense of place). Others stress that places are open and changing, shaped by flows of people, goods and ideas.","Formal regions with physical criteria need thresholds, for example less than 400 mm of rain a year; changing the threshold moves the border. Functional regions are often defined from commuting data: statistical agencies in many countries define metropolitan or labor-market areas this way, each with its own rules.","Perceptual region names often carry a viewpoint. “Middle East” and “Far East” describe places by their distance from Europe; some writers prefer “West Asia” or “Southwest Asia and North Africa”. Different organizations, such as UN agencies and development banks, also group countries into regions differently, so regional totals from two sources may not be comparable."]},
     related:["what-is-geography","latitude-longitude","place-names-and-borders"],
     read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “How Do I Describe Where I Am?”"}],
     sources:[{t:"Dorrell and Henderson, 1.5 How Do I Describe Where I Am? (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography_(Dorrell_and_Henderson)/01%3A_Introduction_to_Geography/1.05%3A_How_Do_I_Describe_Where_I_Am"},{t:"University of Houston Digital History, Timbuktu", url:"https://www.digitalhistory.uh.edu/active_learning/explorations/1492/1492_timbuktu.cfm"},{t:"Eos (2021), The looming crisis of sinking ground in Mexico City", url:"https://eos.org/research-spotlights/the-looming-crisis-of-sinking-ground-in-mexico-city"},{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"}],
     checked:"2026-12"},
    {id:"map-elements-and-scale", title:"Map elements and map scale", aka:["map elements","legend","key","north arrow","scale","representative fraction","scale bar","large scale","small scale","generalization","reference map"], tags:["geography","maps"],
     summary:"The parts of a map, the three forms of scale, how to convert distances, and why “large scale” means a small area.",
     levels:{
      starter:["Every map is a simplified **model**. The mapmaker selects, simplifies and classifies features so the map is readable for its purpose. This is called generalization.","A good map explains itself with a **title**, a **legend** (key), a **scale**, a **north arrow** or grid, a **source** and a **date**.","**Scale** tells you how much smaller the map is than the ground. A scale of 1:50,000 means 1 cm on the map is 50,000 cm (0.5 km) on the ground.","A **large-scale** map (such as 1:5,000) shows a small area in detail. A **small-scale** map (such as 1:10,000,000) shows a large area with little detail.",{key:"Large scale, large detail, small area. Small scale, small detail, large area."}],
      builder:["Scale comes in three forms: a ratio or **representative fraction** (1:50,000, with no units), a verbal scale (“1 cm to 0.5 km”) and a **scale bar**.",{table:[["Task","Method","Example"],["Map to ground","Multiply by the scale number, then convert","4 cm × 50,000 = 200,000 cm = 2 km"],["Ground to map","Convert to cm, then divide","12 km = 1,200,000 cm; ÷ 200,000 = 6 cm"],["Verbal to ratio","Convert the ground distance to the map unit","1 cm to 5 km = 1:500,000"]]},"Remember: 100,000 cm = 1 km. On a 1:100,000 map, 1 cm is 1 km.","A scale bar is the safest form, because it stays correct when a map is enlarged, shrunk or shown on a different screen. A printed ratio does not.","**Geographic scale** is different: it means the size of the area studied (local, national, global). In everyday speech, “large-scale” means a large area, the opposite of map scale."],
      pro:["Generalization involves selection, simplification, smoothing, aggregation and symbolization, and it depends on scale: the same coastline is drawn with fewer bends on a smaller-scale map. Maps of different scales are therefore not simple enlargements of each other.","On web maps, scale changes continuously with zoom level, and on Mercator-based web maps the true scale also changes with latitude, so a scale bar is correct only near the center of the screen.","Patterns can change with geographic scale. Statistics for large areas can hide differences inside them, and results can change depending on how areas are drawn. Researchers call this the modifiable areal unit problem. Good practice is to check results at more than one scale.","Mark Monmonier’s *How to Lie with Maps* (first published 1991) is a classic, readable account of how cartographic choices can mislead, and how to read maps with care."]},
     related:["map-projections","thematic-maps","maps-and-wayfinding"],
     read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Mapping the World”"}],
     sources:[{t:"Dorrell and Henderson, 1.3 Mapping The World (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography_(Dorrell_and_Henderson)/01%3A_Introduction_to_Geography/1.03%3A_Mapping_The_World"},{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"}],
     checked:"2026-12"},
    {id:"map-projections", title:"Map projections", aka:["projection","Mercator","Web Mercator","Gall–Peters","Equal Earth","Robinson","Winkel tripel","conformal","equal-area","compromise projection","Greenland and Africa"], tags:["geography","maps"],
     summary:"Why every flat map distorts the Earth, what Mercator, equal-area and compromise projections keep and lose, and the debate about world maps.",
     levels:{
      starter:["The Earth’s surface is curved, so it can’t be laid flat without stretching or squeezing, like an orange peel. A **map projection** is a method for drawing the round Earth on a flat surface, and every projection distorts something.","The **Mercator** projection (1569) keeps compass directions straight, which made it ideal for sailors. But it enlarges areas more and more toward the poles. On a Mercator map, Greenland looks about as big as Africa, although Africa is about 14 times larger.","**Equal-area** projections, such as Equal Earth, show sizes correctly but bend shapes. **Compromise** projections, such as Winkel tripel, keep all distortions moderate.",{key:"Choose a projection that fits the map’s purpose, and know which one you are looking at."}],
      builder:["A flat map can keep true **area**, **shape** (of small areas), **distance** (from some points) or **direction** (from some points), but never all four everywhere. No map can be both conformal (true angles) and equal-area.",{table:[["Projection","Type","Keeps","Loses"],["Mercator (1569)","Conformal","Angles, local shapes","Areas, badly near poles"],["Gall–Peters (1855; Peters 1967)","Equal-area","Areas","Shapes"],["Equal Earth (2018)","Equal-area","Areas","Some shape near edges"],["Robinson (1963), Winkel tripel (1921)","Compromise","Nothing exactly","A little of everything"]]},"Mercator’s area stretch at latitude φ is about 1 ÷ cos²φ: about 4× at 60°, 8.5× at 70° and 33× at 80°. Greenland (about 2.17 million km²) lies mostly between 60° and 80° N; Africa (about 30.4 million km²) lies within about 37° of the equator.","**Web Mercator** is the standard for online street maps because local shapes and angles stay close to true as you zoom in."],
      pro:["Critics of Mercator world maps argue that enlarging high-latitude regions and shrinking tropical ones shapes perceptions of importance. In February 2026, the Assembly of the African Union endorsed the “Correct the Map of Africa” initiative, which promotes projections that show Africa’s true size, including Equal Earth. On September 4, 2026 the UN General Assembly adopted a resolution backing the same aim (A/80/L.104) by 164 votes to 1, with 6 abstentions; the United States cast the only vote against.","Cartographers broadly agree Mercator is a poor choice for world maps of size or data, but defend it for navigation and zoomable maps. Many also criticized Gall–Peters for heavy shape distortion; around 1990 leading North American cartographers, such as Arthur Robinson (“Rectangular world maps—no!”, 1990), argued against using any rectangular world map for general purposes. Equal Earth was designed by Šavrič, Patterson and Jenny (2018) as an equal-area alternative with more natural shapes. The National Geographic Society has used Winkel tripel since 1998.","Web Mercator uses spherical formulas on an ellipsoidal datum, so it is not strictly conformal; national mapping agencies warn against using it for precise measurement."]},
     related:["map-elements-and-scale","thematic-maps","latitude-longitude"],
     read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Mapping the World”"}],
     sources:[{t:"ICSM (Australia and New Zealand), Map projections", url:"https://www.icsm.gov.au/sites/default/files/projections.pdf"},{t:"Esri ArcGIS Pro documentation, Mercator", url:"https://doc.esri.com/en/arcgis-pro/latest/help/mapping/properties/mercator.html"},{t:"African Union, Press release 0118/2026 on the Correct the Map of Africa Initiative", url:"https://au.int/sites/default/files/pressreleases/46520-pr-Correct_the_map_PR_Final.pdf"},{t:"African Union, Assembly decision Assembly/AU/Dec.959(XXXIX), 14–February 15, 2026", url:"https://au.int/sites/default/files/decisions/46188-Assembly_Decisions_31_March_E.pdf"},{t:"UN Office of the Special Adviser on Africa, Victory for Africa as UN Votes on Resolution to “Correct the Map”", url:"https://www.un.org/osaa/fr/node/899"}],
     checked:"2026-12"},
    {id:"thematic-maps", title:"Thematic maps and how they mislead", aka:["choropleth","dot density map","dot map","proportional symbol map","isoline","contour line","isotherm","isobar","counts and rates","class breaks","John Snow"], tags:["geography","maps","data"],
     summary:"Four main kinds of thematic map, the data each suits, and the counts-versus-rates trap.",
     levels:{
      starter:["A **thematic map** shows one topic across an area. Four kinds are common.",{list:["**Choropleth**: areas shaded by a value.","**Dot density**: one dot for a set number of things.","**Proportional symbol**: circles sized by a value at each place.","**Isoline**: lines joining equal values, such as contour lines."]},"The most common mistake is a choropleth of **counts**. A district with many people will usually have more cases of anything, so a count map mainly shows where people live. To compare risk, map a **rate**, such as cases per 1,000 people.",{key:"Choropleths should show rates or percentages. Counts belong on proportional symbol or dot maps."}],
      builder:["**Rate per 1,000** = count ÷ population × 1,000. District A: 500 cases, 50,000 people = 10 per 1,000. District B: 200 cases, 5,000 people = 40 per 1,000. The count map and the rate map point to opposite districts.",{table:[["Data","Map type"],["Percentages or rates for areas","Choropleth"],["Counts at points (city populations)","Proportional symbols"],["Where things cluster","Dot density"],["Smoothly changing values (height, temperature)","Isolines"]]},"Other traps: large, empty areas catch the eye on choropleths; class breaks can make differences look large or small; rainbow palettes distort and are hard for color-blind readers. Use a sequential palette for low-to-high data.","Dr John Snow’s 1854 map of cholera deaths around the Broad Street pump in London is a famous dot map. It showed a cluster; his comparison of households supplied by two water companies was the stronger test of the cause."],
      pro:["Choropleth classification methods include equal intervals, quantiles and natural breaks (Jenks). Each can tell a different story with the same data; good maps state the method and show the breaks.","Rates for small areas with few people can jump around by chance: one extra case in a village of 200 changes the rate a lot. Analysts may combine years, smooth the rates or show uncertainty.","Alternatives to choropleths include **cartograms**, which resize areas by a value such as population, so crowded countries appear large; they solve the empty-area problem but make shapes harder to recognize.","Data Literacy, Unit 4 covers misleading charts, color palettes and color-blind safe design in more depth."]},
     related:["map-elements-and-scale","map-projections","misleading-charts"],
     read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Geographic Data Collection and Analysis”"}],
     sources:[{t:"Dorrell and Henderson, 1.6 Geographic Data Collection and Analysis (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography_(Dorrell_and_Henderson)/01%3A_Introduction_to_Geography/1.06%3A_Geographic_Data_Collection_and_Analysis"},{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"}],
     checked:"2026-12"},
    {id:"remote-sensing-gps-gis", title:"Remote sensing, satellite positioning and GIS", aka:["remote sensing","satellite images","Landsat","Copernicus","GPS","GNSS","Galileo","GLONASS","BeiDou","trilateration","GIS","layers","overlay","georeferencing","QGIS","OpenStreetMap"], tags:["geography","maps","technology"],
     summary:"How satellites photograph the Earth, how a phone finds its position, and how a GIS combines layers of data.",
     levels:{
      starter:["**Remote sensing** means collecting information about the Earth from a distance: from satellites, airplanes or drones. The Landsat satellites have photographed the Earth’s land since 1972, so geographers can see how places change.","**Satellite positioning** works because satellites send signals with the exact time and their position. A phone measures how long each signal took to arrive, works out its distance from several satellites, and calculates where it is. GPS (United States) is the best-known system; Galileo, GLONASS and BeiDou are others.","A **GIS** (geographic information system) stores data as **layers** for the same area, such as roads, rivers and homes, and combines them to answer questions.",{key:"Satellites send signals; your phone calculates its own position. Apps decide whether to store or share it."}],
      builder:["Images are made of pixels. The ground size of one pixel is the **resolution**: with 30 m pixels, a house is smaller than one pixel. Infrared shows plant health; radar sees through clouds and at night. Images show the surface, not causes or ownership, so experts check them against **ground truth**.","Positioning uses distance = speed × time. A signal taking 0.068 s at 300,000 km/s means the satellite is about 20,400 km away. Four or more satellites give latitude, longitude, height and a clock correction. The GPS constellation is designed around at least 24 satellites, about 20,200 km up.",{table:[["GIS step","Example"],["Define the question","Where should a new clinic go?"],["Collect georeferenced layers","Homes, roads, clinics, flood zones"],["Overlay with rules","Far from clinics, near roads, outside flood zones"],["Check on the ground","Visit sites, consult communities"]]}],
      pro:["Landsat 1, first called the Earth Resources Technology Satellite, launched on July 23, 1972, starting a continuous record of images of the Earth’s land from space that still continues. The European Union’s Copernicus Sentinel satellites and many national missions also provide free data.","Phone positioning combines satellite signals with Wi-Fi and mobile network data, especially indoors. Accuracy falls near tall buildings because of blocked and reflected signals.","GIS data come as **vector** layers (points, lines, polygons) or **raster** layers (grids of pixels, such as satellite images). Analysis depends on data quality: some places, such as informal settlements and remote areas, are mapped less, which can leave people out of planning. Volunteer projects such as the Humanitarian OpenStreetMap Team help fill gaps.","Location data raise questions of responsibility. Organizations that collect, sell or use people’s location data are responsible for that use, and laws differ by country. Digital Foundations, Unit 5 explains location privacy."]},
     related:["latitude-longitude","thematic-maps","location-privacy"],
     read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Geographic Data Collection and Analysis”"}],
     sources:[{t:"USGS, Landsat 1", url:"https://www.usgs.gov/landsat-missions/landsat-1"},{t:"GPS.gov, Space Segment", url:"https://www.gps.gov/systems/gps/space/"},{t:"Dorrell and Henderson, 1.6 Geographic Data Collection and Analysis (LibreTexts)", url:"https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography_(Dorrell_and_Henderson)/01%3A_Introduction_to_Geography/1.06%3A_Geographic_Data_Collection_and_Analysis"},{t:"Dorrell, Henderson, Lindley and Connor (2019), Introduction to Human Geography, 2nd ed., University of North Georgia Press", url:"https://ung.edu/university-press/books/introduction-to-human-geography.php"}],
     checked:"2026-12"},
    {id:"place-names-and-borders", title:"Place names, mental maps and borders on maps", aka:["toponym","endonym","exonym","UNGEGN","renaming","mental map","sketch map","Berlin Conference","colonial borders","disputed borders"], tags:["geography","maps","politics"],
     summary:"How places get their names, who drew many of today’s borders, and how maps show disputed areas differently.",
     levels:{
      starter:["A place name is a **toponym**. The name used locally, in an official or well-established language of the area, is the **endonym** (Warszawa). Names in other languages are **exonyms** (Warsaw, Varsovie).","Names change: Bombay became Mumbai in 1995, Swaziland became Eswatini in 2018, and the UN began using Türkiye in 2022.","Many borders were drawn by governments far away. In Africa, colonial governments drew most of today’s borders, mostly in treaties among themselves.","Some borders are disputed, and maps made in different countries show them differently. Geographers describe these differences without taking sides.",{key:"Names and borders on maps are human choices. Check who made the map, where and when."}],
      builder:["The **United Nations Group of Experts on Geographical Names (UNGEGN)** helps countries standardize names. Its definitions: an endonym is the name of a feature in an official or well-established language of the area; an exonym is a name used in a specific language for a feature outside the area where that language is spoken.","Everyone carries **mental maps**: inner pictures of places. Kevin Lynch’s *The Image of the City* (1960) found that people build them from paths, edges, districts, meeting points and landmarks. Sketch maps reveal how different people use and feel about places.","The **Berlin Conference** (November 15, 1884 to February 26, 1885) brought together 14 powers, mostly European, with no African rulers invited. It set rules for claiming territory; most borders were fixed in later treaties between colonial governments. After independence, the Organization of African Unity agreed in 1964 to keep the inherited borders."],
      pro:["Responsibility for colonial borders is well documented: they were drawn by the governments of the colonial powers, often without the consent of the people living there. Similar cases include the 1916 Sykes–Picot Agreement between Britain and France on Ottoman lands, and the 1947 boundary between India and Pakistan drawn by a British commission.","For disputed areas, practice varies. Some countries require maps published there to show their official claims. UN maps carry a note that boundaries and names shown do not imply official endorsement. Google’s help pages say disputed boundaries appear as dashed gray lines; a 2020 news report found that in countries with a local version, some boundaries followed local law, so one border looked different by country of viewing.","A neutral description names the parties, what each shows or claims, and the date, and compares maps from several publishers. It does not decide the dispute."]},
     related:["place-and-region","map-elements-and-scale","territory-and-boundaries"],
     read:[{book:"hgeog", where:"Chapter 8 “Political Geography”"}],
     sources:[{t:"UNGEGN Media Kit 11: Exonyms and endonyms", url:"https://unstats.un.org/unsd/geoinfo/ungegn/docs/Media-Kit/Media_Kit_11.pdf"},{t:"Google Maps Help, Understand country borders and names", url:"https://support.google.com/maps/answer/3145721?hl=en"},{t:"Organization of African Unity, AHG/Res. 16(I), Border disputes among African states (Cairo, July 1964)", url:"https://www.au.int/web/sites/default/files/decisions/9514-1964_ahg_res_1-24_i_e.pdf"},{t:"Political Archive of the German Federal Foreign Office, General Act of the Berlin Conference (1885)", url:"https://archiv.diplo.de/arc-en/the-political-archive/general-act-2684414"},{t:"The Sykes–Picot Agreement (1916), text, Avalon Project, Yale Law School", url:"https://avalon.law.yale.edu/20th_century/sykes.asp"},{t:"United Nations in Türkiye (June 3, 2022), UN name change to Türkiye", url:"https://turkiye.un.org/en/node/184798"},{t:"Hutchison, R. (ed.) (2010), Lynch, Kevin, in Encyclopedia of Urban Studies, SAGE", url:"https://doi.org/10.4135/9781412971973.n174"}],
     checked:"2026-12"},
    {id:"date-line-and-world-time", title:"World time and the International Date Line", aka:["International Date Line","date line","UTC offset","15 degrees per hour","Kiribati 1995","Samoa 2011","standard time"], tags:["geography","time"],
     summary:"Why clock times differ by longitude, how to convert between zones through UTC, and why the date changes at the date line.",
     levels:{
      starter:["The Earth turns 360° in about 24 hours, so 15° of longitude each hour. Places to the east see the sun first, so their clocks are ahead.","Time zones give a region one shared clock time, described by its offset from **UTC**. Nairobi is UTC+3; Lima is UTC−5. To convert, go through UTC: 14:00 in Nairobi is 11:00 UTC, which is 06:00 in Lima.","The **International Date Line** runs roughly along 180° longitude in the Pacific. Crossing it going west, the date moves forward a day; going east, it moves back a day.",{key:"Convert times through UTC, and change the date when you cross the date line."}],
      builder:["Time zones follow borders, not exact 15° strips. China uses one zone (UTC+8) across about 60° of longitude. India uses UTC+5:30, Nepal UTC+5:45. Many places use daylight saving time, on different dates, so differences between cities can change during the year.","The date line bends around island countries, and no international treaty fixes it; it follows the choices of nearby countries.",{table:[["Event","Change"],["Kiribati, end of 1994","Eastern islands skipped Saturday, December 31, 1994"],["Samoa and Tokelau, end of 2011","Skipped Friday, December 30, 2011 to align with Australia and New Zealand"]]},"A flight from Seoul (UTC+9) at 21:00 Monday, 8 hours east to Honolulu (UTC−10), lands at 10:00 Monday local time."],
      pro:["Standard time spread with railways and the telegraph in the nineteenth century. The 1884 International Meridian Conference chose Greenwich as the prime meridian and proposed a universal day, but it did not define the date line’s course where it crosses land or island groups.","Kiribati’s Line Islands use UTC+14, among the first places to start each day. Samoa (UTC+13) and American Samoa (UTC−11) show the same clock time on different dates.","Digital Foundations, Unit 11 covers UTC, offsets and daylight saving for scheduling meetings; the codex entry on time zones there gives the practical rules."]},
     related:["time-zones","latitude-longitude"],
     read:[{book:"hgeog", where:"Chapter 1 “Introduction to Geography”, section “Where in the World Am I?”"}],
     sources:[{t:"R. H. van Gent, Recent adjustments to the International Date Line", url:"https://webspace.science.uu.nl/~gent0113/idl/idl_recent.htm"},{t:"timeanddate.com, Nepal Time (NPT)", url:"https://www.timeanddate.com/time/zones/npt"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"geography", term:"Geography", def:"The study of the Earth’s surface and the people who use it, asking where things are, why they are there, and how places are connected.", codex:"what-is-geography"},
    {id:"physical-geography", term:"Physical geography", def:"The branch of geography that studies the natural world: climate, landforms, rivers, soils, plants and animals.", codex:"what-is-geography"},
    {id:"human-geography", term:"Human geography", def:"The branch of geography that studies people and their activities across space: population, cities, movement, farming, trade, culture and politics.", codex:"what-is-geography"},
    {id:"human-environment-interaction", term:"Human–environment interaction", def:"The two-way relationship between people and their surroundings: the environment shapes what people do, and people change the environment.", codex:"what-is-geography"},
    {id:"absolute-location", term:"Absolute location", def:"The exact position of a place on the Earth, usually given as latitude and longitude.", codex:"latitude-longitude"},
    {id:"latitude", term:"Latitude", def:"How far north or south of the equator a place is, from 0° at the equator to 90° N or 90° S at the poles. Lines of latitude are called parallels.", codex:"latitude-longitude"},
    {id:"longitude", term:"Longitude", def:"How far east or west of the prime meridian a place is, from 0° to 180° E or 180° W. Lines of longitude are called meridians.", codex:"latitude-longitude"},
    {id:"equator", term:"Equator", def:"The imaginary circle around the middle of the Earth, halfway between the poles, at 0° latitude.", codex:"latitude-longitude"},
    {id:"prime-meridian", term:"Prime meridian", def:"The line of 0° longitude, through Greenwich in London, chosen by an international conference in 1884.", codex:"latitude-longitude"},
    {id:"relative-location", term:"Relative location", def:"Where a place is in relation to other places, described by direction, distance or travel time.", codex:"place-and-region"},
    {id:"geographic-site", term:"Site (of a place)", def:"The physical features of the land where a place is: its height, slope, soil, water and shelter.", codex:"place-and-region"},
    {id:"geographic-situation", term:"Situation (of a place)", def:"A place’s position in relation to other places, routes and resources, used to explain why it grew or declined.", codex:"place-and-region"},
    {id:"place-geography", term:"Place", def:"A location with meaning: its physical and human characteristics and what it means to the people who know it.", codex:"place-and-region"},
    {id:"sense-of-place", term:"Sense of place", def:"The feelings, memories and meanings that people attach to a place.", codex:"place-and-region"},
    {id:"region-geography", term:"Region", def:"An area grouped together because it shares a feature, a connection to a center or a shared image. People choose the feature and draw the line.", codex:"place-and-region"},
    {id:"formal-region", term:"Formal region", def:"A region where a chosen feature, such as climate, language or government, is the same or nearly the same throughout. Also called a uniform region.", codex:"place-and-region"},
    {id:"functional-region", term:"Functional region", def:"A region organized around a center (a node) by an activity such as commuting, delivery or broadcasting. Also called a nodal region.", codex:"place-and-region"},
    {id:"perceptual-region", term:"Perceptual region", def:"A region that exists because people share a name and an image of it, with edges that differ from person to person. Also called a vernacular region.", codex:"place-and-region"},
    {id:"cartographic-generalization", term:"Generalization (in maps)", def:"The mapmaker’s choices to select, simplify, classify and symbolize features so that a map is readable for its purpose.", codex:"map-elements-and-scale"},
    {id:"reference-map", term:"Reference map", def:"A map that shows where things are, such as coasts, rivers, roads, towns and borders.", codex:"map-elements-and-scale"},
    {id:"thematic-map", term:"Thematic map", def:"A map that shows one topic across an area, such as rainfall, income or the spread of a disease.", codex:"thematic-maps"},
    {id:"map-legend", term:"Legend (map key)", def:"The part of a map that explains what its colors, lines and symbols mean.", codex:"map-elements-and-scale"},
    {id:"map-scale", term:"Map scale", def:"The relationship between a distance on a map and the same distance on the ground, shown as a ratio, in words or as a bar.", codex:"map-elements-and-scale"},
    {id:"representative-fraction", term:"Representative fraction", def:"A map scale written as a ratio or fraction with no units, such as 1:50,000: one unit on the map equals 50,000 of the same units on the ground.", codex:"map-elements-and-scale"},
    {id:"scale-bar", term:"Scale bar", def:"A line on a map marked with real distances. It stays correct when the map is enlarged or shrunk.", codex:"map-elements-and-scale"},
    {id:"large-scale-map", term:"Large-scale map", def:"A map with a large representative fraction, such as 1:5,000, that shows a small area in great detail.", codex:"map-elements-and-scale"},
    {id:"small-scale-map", term:"Small-scale map", def:"A map with a small representative fraction, such as 1:10,000,000, that shows a large area with little detail.", codex:"map-elements-and-scale"},
    {id:"geographic-scale", term:"Geographic scale", def:"The size of the area being studied, such as local, national or global. Also called the scale of analysis.", codex:"map-elements-and-scale"},
    {id:"map-projection", term:"Map projection", def:"A method for showing the curved surface of the Earth on a flat map. Every projection distorts area, shape, distance or direction.", codex:"map-projections"},
    {id:"conformal-projection", term:"Conformal projection", def:"A projection that keeps angles and the shapes of small areas true, but distorts sizes. Mercator is the best-known example.", codex:"map-projections"},
    {id:"equal-area-projection", term:"Equal-area projection", def:"A projection that keeps the sizes of regions in the right proportion, but distorts shapes. Examples are Gall–Peters and Equal Earth.", codex:"map-projections"},
    {id:"compromise-projection", term:"Compromise projection", def:"A projection that keeps no property exactly but keeps all distortions moderate, such as Robinson or Winkel tripel.", codex:"map-projections"},
    {id:"mercator-projection", term:"Mercator projection", def:"A conformal projection published by Gerardus Mercator in 1569 for navigation. Compass bearings are straight lines, but areas grow larger toward the poles.", codex:"map-projections"},
    {id:"choropleth-map", term:"Choropleth map", def:"A thematic map that shades areas by a value. It works best with rates or percentages, not raw counts.", codex:"thematic-maps"},
    {id:"dot-density-map", term:"Dot density map", def:"A thematic map with one dot for a set number of things, showing where they are clustered or spread out.", codex:"thematic-maps"},
    {id:"proportional-symbol-map", term:"Proportional symbol map", def:"A thematic map that draws symbols, usually circles, sized by a value at each place. It suits counts at points.", codex:"thematic-maps"},
    {id:"isoline-map", term:"Isoline map", def:"A map with lines joining places of equal value, such as contour lines for height or isotherms for temperature.", codex:"thematic-maps"},
    {id:"remote-sensing", term:"Remote sensing", def:"Collecting information about the Earth’s surface from a distance, usually by satellites, airplanes or drones.", codex:"remote-sensing-gps-gis"},
    {id:"gnss", term:"GNSS (satellite positioning)", def:"A global navigation satellite system: satellites that send timed signals so a receiver can calculate its own position. GPS, Galileo, GLONASS and BeiDou are examples.", codex:"remote-sensing-gps-gis"},
    {id:"gis", term:"GIS (geographic information system)", def:"Software that stores, analyzes and displays data tied to locations, usually as layers that can be combined.", codex:"remote-sensing-gps-gis"},
    {id:"map-layer", term:"Layer (in GIS)", def:"One set of data for an area in a GIS, such as roads or rivers. Layers line up because they share the same coordinates.", codex:"remote-sensing-gps-gis"},
    {id:"toponym", term:"Toponym", def:"A place name.", codex:"place-names-and-borders"},
    {id:"endonym", term:"Endonym", def:"The name of a place in an official or well-established language of that area, such as Warszawa or Mumbai.", codex:"place-names-and-borders"},
    {id:"exonym", term:"Exonym", def:"A name used in one language for a place outside the area where that language is spoken, such as Warsaw (English) for Warszawa.", codex:"place-names-and-borders"},
    {id:"international-date-line", term:"International Date Line", def:"The line, roughly along 180° longitude in the Pacific, where the calendar date changes by one day. It bends around countries, and no treaty fixes it.", codex:"date-line-and-world-time"}
  ],
  bank:[
   /* ---- Lesson 1 (e2u5-l1) ---- */
   {id:"e2u5-q01", lesson:"e2u5-l1", level:1, q:"Which question sums up what geography studies, according to the companion textbook?", options:[
     {t:"What is where, and why?", ok:true, why:"Right. Geography asks where things are and why they are there."},
     {t:"What happened, and when did it happen?", why:"That is closer to history’s central question. Geography’s question is about place."},
     {t:"How do people make choices with scarce resources?", why:"That is how economics is usually defined."},
     {t:"How are shared decisions made and accepted?", why:"That is closer to political science."}]},
   {id:"e2u5-q02", lesson:"e2u5-l1", level:1, q:"Which topic belongs mainly to **physical** geography?", options:[
     {t:"Why some neighborhoods have no shops selling fresh food", why:"Shops and access are human geography topics."},
     {t:"Why people move from villages to growing cities", why:"Migration is a human geography topic."},
     {t:"Where languages are spoken across a region", why:"Language is a human geography topic."},
     {t:"How rivers wear away rock and shape valleys over time", ok:true, why:"Right. Rivers and landforms are physical geography."}]},
   {id:"e2u5-q03", lesson:"e2u5-l1", level:2, q:"Kenji says: “Geography is just memorizing capitals.” Which reply fits the lesson best?", options:[
     {t:"He is right: names are the main content of geography.", why:"Names help, but geography explains patterns: why things are where they are."},
     {t:"Geography is only about rocks and weather, so capitals don’t matter.", why:"Human geography studies people, cities and politics too."},
     {t:"Geography explains why things are where they are, like why a market grew at a crossroads.", ok:true, why:"Right. The why-there question is the heart of geography."},
     {t:"Geography is mostly the study of the past, so it is about old capitals and the empires that built them.", why:"Geography can use history, but its focus is space and place."}]},
   {id:"e2u5-q04", lesson:"e2u5-l1", level:2, q:"Which example shows **people changing the environment**?", options:[
     {t:"Farmers plant drought-tolerant crops because the region is dry", why:"Here the environment shapes what people do."},
     {t:"River water taken for irrigation makes a large lake shrink", ok:true, why:"Right. Human decisions about water changed the lake, as in the Aral Sea case."},
     {t:"A town grows at a sheltered natural harbor", why:"Here the environment offers a good place to build."},
     {t:"Houses in a hot region are built with thick walls", why:"Here the climate shapes how people build."}]},
   {id:"e2u5-q05", lesson:"e2u5-l1", level:3, q:"Lucía maps heat illness in her city and sees that cases cluster in neighborhoods with few trees. What should she do next, as a geographer?", options:[
     {t:"Treat it as a clue, and test it against income, housing and age there", ok:true, why:"Right. A spatial pattern suggests causes, which must be tested with other evidence."},
     {t:"Conclude that trees prevent heat illness and stop there", why:"A pattern is a clue, not proof. Other differences between neighborhoods may matter."},
     {t:"Ignore the pattern, because maps can’t help explain health", why:"Patterns on maps are often the first clue to a cause."},
     {t:"Study the whole country instead, because one city is too small a scale to show any pattern that means something", why:"The pattern is local, so the local scale is the right place to start."}]},
   {id:"e2u5-q06", lesson:"e2u5-l1", level:3, q:"A report on the shrinking Aral Sea says that Soviet planners from the 1960s took river water for cotton, and fishing towns lost their livelihoods. Which statement best follows the primer’s approach?", options:[
     {t:"Blame the people of the region for using too much water", why:"The record points to planning decisions by the government, not to the character of local people."},
     {t:"Say that nobody was responsible, because lakes in dry regions always shrink and grow by themselves over time", why:"The record shows that human decisions caused the change, so naming them is accurate."},
     {t:"Avoid the topic, because it is political", why:"Geographers do study cases like this. They report the evidence with care."},
     {t:"Name who decided, describe the effects, and cite sources", ok:true, why:"Right. Geographers name who decided, with evidence, and describe who was affected."}]},
   /* ---- Lesson 2 (e2u5-l2) ---- */
   {id:"e2u5-q07", lesson:"e2u5-l2", level:1, q:"What is the latitude of the equator?", options:[
     {t:"90°", why:"90° is the latitude of the North or South Pole."},
     {t:"180°", why:"180° is a longitude, near the International Date Line."},
     {t:"0°", ok:true, why:"Right. Latitude is measured from the equator, which is 0°."},
     {t:"It has no latitude", why:"The equator is the starting line for latitude: 0°."}]},
   {id:"e2u5-q08", lesson:"e2u5-l2", level:1, q:"Why is 0° longitude at Greenwich?", options:[
     {t:"The Earth’s magnetic field passes through Greenwich", why:"Magnetism has nothing to do with it. It was a human choice."},
     {t:"Countries chose it at a conference in 1884", ok:true, why:"Right. The International Meridian Conference adopted the Greenwich meridian."},
     {t:"Greenwich is exactly halfway between the poles", why:"Every point on a meridian runs pole to pole; this doesn’t pick Greenwich."},
     {t:"The United Nations chose it after 1945", why:"Greenwich was chosen in 1884, long before the UN existed."}]},
   {id:"e2u5-q09", lesson:"e2u5-l2", level:2, q:"Two weather stations are on the same meridian, at **8° S** and **12° N**. About how far apart are they, north to south?", options:[
     {t:"About 2,220 km", ok:true, why:"Right. 8 + 12 = 20 degrees, and 20 × 111 km ≈ 2,220 km."},
     {t:"About 444 km", why:"This subtracts (12 − 8 = 4°). The stations are on opposite sides of the equator, so add."},
     {t:"About 20 km", why:"20 is the number of degrees. Each degree of latitude is about 111 km."},
     {t:"It can’t be worked out without longitude", why:"On the same meridian, latitude alone gives the north–south distance."}]},
   {id:"e2u5-q10", lesson:"e2u5-l2", level:2, q:"Which coordinate pair is written in the usual order and is possible?", options:[
     {t:"151.2, −33.9", why:"151.2 can’t be a latitude, which never goes above 90. The numbers are swapped."},
     {t:"−95.0, 20.0", why:"A latitude of 95° is impossible."},
     {t:"33.9 S, 191.2 E", why:"Longitude goes only up to 180°."},
     {t:"−33.9, 151.2", ok:true, why:"Right. Latitude first (33.9° S), then longitude (151.2° E). This is near Sydney."}]},
   {id:"e2u5-q11", lesson:"e2u5-l2", level:3, q:"Priya plans a hike from a spring at 27°30′ N to a pass at 27°45′ N on almost the same meridian. About how far north is the pass from the spring?", options:[
     {t:"About 1.7 km", why:"This treats 15 minutes as 0.015°. A minute is a sixtieth of a degree, so 15′ is 0.25°."},
     {t:"About 1,665 km", why:"This treats 15 minutes as 15 degrees."},
     {t:"About 28 km", ok:true, why:"Right. 15′ = 15 ÷ 60 = 0.25°, and 0.25 × 111 km ≈ 28 km."},
     {t:"About 111 km", why:"That is one whole degree. The difference is only a quarter of a degree."}]},
   {id:"e2u5-q12", lesson:"e2u5-l2", level:3, q:"Amara says: “Two towns 1° of longitude apart are always 111 km apart.” Which response is correct?", options:[
     {t:"She is right, because every degree is 111 km.", why:"That is true for latitude, not longitude."},
     {t:"Only near the equator. Meridians meet at the poles, so 1° shrinks.", ok:true, why:"Right. At 60° latitude, 1° of longitude is about 56 km."},
     {t:"Longitude degrees get longer toward the poles.", why:"They get shorter, because meridians meet at the poles."},
     {t:"Longitude can’t be used to measure distance at all, because it is only a label for time zones.", why:"It can, if you account for the latitude."}]},
   /* ---- Lesson 3 (e2u5-l3) ---- */
   {id:"e2u5-q13", lesson:"e2u5-l3", level:1, q:"What is a place’s **site**?", options:[
     {t:"The land it is built on", ok:true, why:"Right. Height, slope, water, soil and shelter make up the site."},
     {t:"Its position among other places and routes", why:"That is its situation."},
     {t:"Its latitude and longitude", why:"That is its absolute location."},
     {t:"The feelings people have about it", why:"That is a sense of place."}]},
   {id:"e2u5-q14", lesson:"e2u5-l3", level:1, q:"Which is a **relative location**?", options:[
     {t:"14.69° N, 17.44° W", why:"Coordinates give an absolute location."},
     {t:"Built on volcanic soil", why:"That describes the site."},
     {t:"A place with a strong sense of community among the people", why:"That describes the place’s meaning, not its location."},
     {t:"Next to the bus station", ok:true, why:"Right. It describes the place in relation to other places."}]},
   {id:"e2u5-q15", lesson:"e2u5-l3", level:2, q:"A new tunnel cuts the drive between two towns from 3 hours to 1 hour. What has changed?", options:[
     {t:"Their absolute locations", why:"The towns did not move, so their coordinates are the same."},
     {t:"Their sites", why:"The land each town stands on is unchanged."},
     {t:"Their situation", ok:true, why:"Right. Connections and travel time changed, so they are “closer”."},
     {t:"Nothing that geographers would study or measure", why:"Changes in connection are central to geography."}]},
   {id:"e2u5-q16", lesson:"e2u5-l3", level:2, q:"Which description is mainly about a city’s **situation**?", options:[
     {t:"It is built on seven low hills with good drainage and rich, dark soil", why:"Hills and drainage describe the site."},
     {t:"It is at a river crossing between two capitals", ok:true, why:"Right. Its connections to routes and other cities are its situation."},
     {t:"It has a warm, wet climate and fertile soil", why:"Climate and soil describe the site."},
     {t:"Its old town has narrow, winding streets", why:"That describes its human characteristics, not its connections."}]},
   {id:"e2u5-q17", lesson:"e2u5-l3", level:3, q:"A port town grew rich for centuries. Then a canal opened elsewhere, and ships stopped passing it. Its harbor and land are unchanged. What best explains its decline?", options:[
     {t:"Its situation weakened", ok:true, why:"Right. Situation depends on routes, and the route changed, as in Timbuktu’s case."},
     {t:"Its site became poorer", why:"The text says the harbor and land are unchanged."},
     {t:"Its absolute location moved", why:"Coordinates don’t change when trade routes do."},
     {t:"People there lost their sense of place", why:"Feelings may have changed, but the cause described is a change in routes."}]},
   {id:"e2u5-q18", lesson:"e2u5-l3", level:3, q:"Sione wants to know which of two markets villagers find “closer”: one 40 km away by highway, or one 20 km away by a rough track. What should he compare?", options:[
     {t:"Only the kilometers, because distance decides closeness", why:"Kilometers alone can mislead when road quality differs."},
     {t:"The coordinates of the two markets", why:"Coordinates show position, not how easy a trip is."},
     {t:"The size of each market’s buildings", why:"Building size doesn’t tell you how easy it is to get there."},
     {t:"The travel time and cost of each trip", ok:true, why:"Right. For people who travel, time and cost often matter more than distance."}]},
   /* ---- Lesson 4 (e2u5-l4) ---- */
   {id:"e2u5-q19", lesson:"e2u5-l4", level:1, q:"Which is a **functional** region?", options:[
     {t:"An area where most people speak the same language", why:"A shared feature makes it a formal region."},
     {t:"An area that people call “the north” without agreeing on its edges", why:"That is a perceptual region."},
     {t:"The area served by one hospital’s ambulances", ok:true, why:"Right. It is organized around a node, the hospital."},
     {t:"An area with less than 300 mm of rain a year", why:"A shared climate makes it a formal region."}]},
   {id:"e2u5-q20", lesson:"e2u5-l4", level:1, q:"What makes a **perceptual** region different from the other two kinds?", options:[
     {t:"It always has an official border", why:"Perceptual regions have no agreed border."},
     {t:"People share its name but not its edges", ok:true, why:"Right. It exists in people’s minds and everyday speech."},
     {t:"It is organized around a central city", why:"That describes a functional region."},
     {t:"It is defined by one measured feature, like rainfall", why:"That describes a formal region."}]},
   {id:"e2u5-q21", lesson:"e2u5-l4", level:2, q:"Two studies map the “wheat belt” of a country. One uses farms with more than half their land in wheat; the other uses more than a quarter. What will happen?", options:[
     {t:"The second study’s region will probably be larger", ok:true, why:"Right. A lower threshold includes more farms, so the formal region grows."},
     {t:"The maps will be identical", why:"Different thresholds draw different borders."},
     {t:"The first study’s region will be larger", why:"A stricter rule (more than half) includes fewer farms."},
     {t:"Neither can be a region, because wheat changes every year", why:"Regions can be defined for a chosen year or average."}]},
   {id:"e2u5-q22", lesson:"e2u5-l4", level:2, q:"Why do some writers object to the name “Far East”?", options:[
     {t:"Because the region is actually in the west", why:"The objection is about viewpoint, not direction itself."},
     {t:"Because the UN has a law against it", why:"There is no such law."},
     {t:"Because the region has an exact legal border that the name ignores", why:"The region has no single legal border."},
     {t:"Because it describes the region by its distance from Europe", ok:true, why:"Right. The name reflects a European viewpoint."}]},
   {id:"e2u5-q23", lesson:"e2u5-l4", level:3, q:"Mei finds that towns 20 km from a city send 60% of their workers there, towns 50 km away send 25%, and towns 100 km away send 5%. What does this show about the city’s functional region?", options:[
     {t:"Functional regions have sharp, fixed borders", why:"The shares fall gradually, so there is no sharp line."},
     {t:"The towns form a formal region because they are all near the city", why:"They are grouped by their links to the city, not by a shared feature."},
     {t:"The region’s pull gets weaker with distance from the node", ok:true, why:"Right. Links to the node fade with distance, so where to draw the border is a choice."},
     {t:"Commuting data can’t define a region", why:"Commuting data are a common way to define functional regions."}]},
   {id:"e2u5-q24", lesson:"e2u5-l4", level:3, q:"A town in Kenya is in a semi-arid climate zone, inside a county, in the market area of a nearby city, and in what people call “the coast”. What does this show?", options:[
     {t:"The town must be counted in only one region to avoid confusion", why:"Places belong to many regions at once; the question decides which one matters."},
     {t:"One place belongs to many kinds of region at once", ok:true, why:"Right. Each region answers a different question."},
     {t:"Regions are mistakes, because one place can’t be in four", why:"Regions are tools; overlapping is normal."},
     {t:"Only the county is a real region", why:"Political regions are one kind among several."}]},
   /* ---- Lesson 5 (e2u5-l5) ---- */
   {id:"e2u5-q25", lesson:"e2u5-l5", level:1, q:"Which map element tells you what the colors and symbols mean?", options:[
     {t:"The legend", ok:true, why:"Right. The legend, or key, explains the symbols."},
     {t:"The scale", why:"The scale converts map distances to real distances."},
     {t:"The north arrow", why:"The north arrow shows orientation."},
     {t:"The title", why:"The title says what the map is about, not what each symbol means."}]},
   {id:"e2u5-q26", lesson:"e2u5-l5", level:1, q:"What is a **reference map**?", options:[
     {t:"A map that shows one topic, such as rainfall", why:"That is a thematic map."},
     {t:"A map drawn from memory", why:"That is a sketch map or mental map."},
     {t:"A map that is kept in libraries and used only for looking up facts", why:"“Reference” here means for finding where things are."},
     {t:"A map that shows where roads, rivers and towns are", ok:true, why:"Right. Atlases and road maps are reference maps."}]},
   {id:"e2u5-q27", lesson:"e2u5-l5", level:2, q:"A city map shows each district as one color and leaves out individual houses. What is the mapmaker doing?", options:[
     {t:"Hiding information on purpose", why:"Leaving out detail is normal and makes maps readable."},
     {t:"Making a mistake that should be corrected before the map is printed", why:"It is a deliberate, useful choice, not an error."},
     {t:"Generalizing the map to fit its purpose", ok:true, why:"Right. Generalization is part of every map."},
     {t:"Changing the projection", why:"Projection is about flattening the Earth, not about how much detail is shown."}]},
   {id:"e2u5-q28", lesson:"e2u5-l5", level:2, q:"A world map from a museum has south at the top and a note saying so. Is it wrong?", options:[
     {t:"Yes, maps must have north at the top", why:"North-up is a custom, not a rule."},
     {t:"No, any orientation is fine if the map shows it", ok:true, why:"Right. Al-Idrisi’s famous twelfth-century world map had south at the top."},
     {t:"Yes, because south-up maps distort areas", why:"Turning a map doesn’t change its areas."},
     {t:"No, but only because museums are allowed to break rules", why:"Any mapmaker can choose an orientation, as long as it is shown."}]},
   {id:"e2u5-q29", lesson:"e2u5-l5", level:3, q:"Dmitri sees a map online titled “Pollution hot spots” with no source, no date and no scale. What should he do?", options:[
     {t:"Treat it as a claim to check against named data", ok:true, why:"Right. Without a source and date, the map can’t be used as evidence yet."},
     {t:"Share it, because the colors and symbols look scientific and careful", why:"Looking scientific is not the same as being checkable."},
     {t:"Assume it is false, because all maps lie", why:"Maps without sources may still be right; they need checking, not rejecting."},
     {t:"Measure distances on it to test it", why:"Without a scale, distances can’t be measured, and that wouldn’t test the pollution data."}]},
   {id:"e2u5-q30", lesson:"e2u5-l5", level:3, q:"A mining company and a farmers’ association each publish a map of the same valley. They look very different. What is the best explanation?", options:[
     {t:"One of them must be fake", why:"Both can be accurate. They show different features for different purposes."},
     {t:"The valley changed a great deal in the time between the two maps", why:"Possible, but the main reason for very different maps is different purposes."},
     {t:"They used different north arrows", why:"Orientation doesn’t explain different content."},
     {t:"Each maker chose features to fit its purpose", ok:true, why:"Right. Purpose shapes what a map shows and leaves out."}]},
   /* ---- Lesson 6 (e2u5-l6) ---- */
   {id:"e2u5-q31", lesson:"e2u5-l6", level:1, q:"On a map at **1:100,000**, how much ground distance is 1 cm?", options:[
     {t:"100 m", why:"1 cm × 100,000 = 100,000 cm, which is 1,000 m, not 100 m."},
     {t:"10 km", why:"That would be a 1:1,000,000 map."},
     {t:"1 km", ok:true, why:"Right. 100,000 cm = 1 km."},
     {t:"100 km", why:"That would be a 1:10,000,000 map."}]},
   {id:"e2u5-q32", lesson:"e2u5-l6", level:1, q:"Which map has the **largest** scale?", options:[
     {t:"1:50,000", why:"1/50,000 is smaller than 1/5,000."},
     {t:"1:5,000", ok:true, why:"Right. 1/5,000 is the largest fraction, so things are drawn largest."},
     {t:"1:500,000", why:"This is smaller scale still."},
     {t:"1:5,000,000", why:"This is the smallest scale here: a large area with little detail."}]},
   {id:"e2u5-q33", lesson:"e2u5-l6", level:2, q:"On a 1:25,000 map, two wells are **7 cm** apart. How far apart are they on the ground?", options:[
     {t:"1.75 km", ok:true, why:"Right. 7 × 25,000 = 175,000 cm = 1.75 km."},
     {t:"175 m", why:"Check the conversion: 175,000 cm is 1,750 m."},
     {t:"17.5 km", why:"This divides by 10,000 instead of 100,000."},
     {t:"175 km", why:"This is 100 times too large."}]},
   {id:"e2u5-q34", lesson:"e2u5-l6", level:2, q:"A verbal scale says “1 cm to 10 km”. Which ratio matches it?", options:[
     {t:"1:10 (the same number as the kilometers)", why:"The units must match: 10 km is 1,000,000 cm."},
     {t:"1:10,000", why:"This turns 10 km into 10,000 m but leaves the map side in centimeters."},
     {t:"1:100,000", why:"That would be 1 cm to 1 km."},
     {t:"1:1,000,000", ok:true, why:"Right. 10 km = 10 × 100,000 cm = 1,000,000 cm."}]},
   {id:"e2u5-q35", lesson:"e2u5-l6", level:3, q:"Oluwaseun’s report says: “We need a large-scale map to study rainfall across the whole continent.” What is wrong?", options:[
     {t:"Nothing; a continent is a large area, so the map should also be large scale to fit it", why:"This mixes everyday “large-scale” with map scale. A continent needs a small-scale map."},
     {t:"Rainfall can’t be mapped at any scale", why:"Rainfall is often mapped with isolines."},
     {t:"A continent needs a small-scale map, not a large-scale one", ok:true, why:"Right. Large scale means a small area in large detail."},
     {t:"The map must be 1:1 to be accurate", why:"A 1:1 map would be as big as the continent."}]},
   {id:"e2u5-q36", lesson:"e2u5-l6", level:3, q:"A city map printed at 1:10,000 is shown on a large screen at three times its printed size. Which part can still be trusted for measuring?", options:[
     {t:"The printed ratio 1:10,000", why:"After enlarging, the true ratio is about 1:3,333, so the printed number is wrong."},
     {t:"The scale bar", ok:true, why:"Right. The bar was enlarged with the map, so it still matches."},
     {t:"Neither, so distances can’t be measured", why:"The scale bar still works."},
     {t:"Both, because enlarging doesn’t change scale", why:"Enlarging changes the ratio of map distance to ground distance."}]},
   /* ---- Lesson 7 (e2u5-l7) ---- */
   {id:"e2u5-q37", lesson:"e2u5-l7", level:1, q:"What is a map projection?", options:[
     {t:"A way to draw the round Earth flat", ok:true, why:"Right. Every projection moves points from the globe to a flat map."},
     {t:"A forecast of how a map will change in the future", why:"“Projection” here is about geometry, not forecasting."},
     {t:"A way of showing a map on a wall with a projector", why:"That is a different meaning of the word."},
     {t:"The scale printed on a map", why:"Scale and projection are different things."}]},
   {id:"e2u5-q38", lesson:"e2u5-l7", level:1, q:"What did Mercator’s projection (1569) make easier?", options:[
     {t:"Comparing the true sizes of countries", why:"Mercator distorts sizes badly far from the equator."},
     {t:"Showing the North and South Poles", why:"The poles can’t be shown on a Mercator map."},
     {t:"Measuring the shortest air routes between cities on different continents", why:"Straight lines on Mercator are usually not the shortest routes."},
     {t:"Steering a ship by compass", ok:true, why:"Right. It was designed for sea navigation."}]},
   {id:"e2u5-q39", lesson:"e2u5-l7", level:2, q:"A teacher wants a world map to compare the forest area of each country. Which projection type should she choose?", options:[
     {t:"Mercator, because it is the most familiar", why:"Familiar, but it enlarges northern forests and shrinks tropical ones."},
     {t:"Any projection, because they all show areas correctly", why:"Only equal-area projections keep areas in proportion."},
     {t:"An equal-area projection, such as Equal Earth", ok:true, why:"Right. Comparing areas needs true areas."},
     {t:"A conformal projection, because it keeps shapes", why:"Conformal projections keep shapes of small areas but distort sizes."}]},
   {id:"e2u5-q40", lesson:"e2u5-l7", level:2, q:"Why is Web Mercator used for most online street maps?", options:[
     {t:"Because it shows every country at its true size", why:"It doesn’t; it enlarges areas far from the equator."},
     {t:"Zoomed in, streets keep true angles", ok:true, why:"Right. Within a city, size distortion is tiny, and true angles help."},
     {t:"Because it is the only projection that computers and phone screens are able to draw", why:"Computers can draw any projection."},
     {t:"Because it was chosen by the 1884 conference", why:"The conference chose the prime meridian, not a projection."}]},
   {id:"e2u5-q41", lesson:"e2u5-l7", level:3, q:"Hana reads two claims. A: “Mercator was designed to make Europe look powerful.” B: “Mercator world maps make high-latitude areas look larger than they are.” Which is accurate?", options:[
     {t:"Only B is accurate", ok:true, why:"Right. The size distortion follows from the geometry, whatever people later used the maps for."},
     {t:"Both are accurate", why:"A is not supported: Mercator designed the projection for navigation. B is accurate."},
     {t:"Only A is accurate", why:"A is not supported by the evidence about its purpose."},
     {t:"Neither is accurate", why:"B is accurate: areas grow toward the poles."}]},
   {id:"e2u5-q42", lesson:"e2u5-l7", level:3, q:"Which summary of the debate about world maps is the most balanced?", options:[
     {t:"Mercator is a plot, and anyone who uses it is biased.", why:"This takes a side and ignores Mercator’s real uses."},
     {t:"There is nothing to debate, because all projections are equally good for every job.", why:"Different jobs need different projections."},
     {t:"Equal-area maps are perfect, so the debate is over.", why:"Equal-area maps distort shapes, and the debate continues."},
     {t:"Critics say Mercator shrinks the tropics; defenders say it suits navigation.", ok:true, why:"Right. It gives each side’s strongest point."}]},
   /* ---- Lesson 8 (e2u5-l8) ---- */
   {id:"e2u5-q43", lesson:"e2u5-l8", level:1, q:"Which map type joins places of equal value with lines?", options:[
     {t:"Choropleth", why:"A choropleth shades areas."},
     {t:"Dot density", why:"A dot density map uses dots."},
     {t:"Isoline", ok:true, why:"Right. Contour lines and isotherms are isolines."},
     {t:"Proportional symbol", why:"These use sized symbols."}]},
   {id:"e2u5-q44", lesson:"e2u5-l8", level:1, q:"Which kind of data suits a choropleth map best?", options:[
     {t:"Exact location of every well in a valley, shown one by one", why:"Points suit a dot map."},
     {t:"Share of homes with clean water", ok:true, why:"Right. Rates and percentages for areas suit choropleths."},
     {t:"Height of the land across a mountain range", why:"Smoothly changing values suit isolines."},
     {t:"Number of passengers at each airport", why:"Counts at points suit proportional symbols."}]},
   {id:"e2u5-q45", lesson:"e2u5-l8", level:2, q:"District P has 200,000 people and 600 cases; District Q has 20,000 people and 100 cases. Which has the higher rate per 1,000?", options:[
     {t:"Q: 5 per 1,000, against 3 for P", ok:true, why:"Right. 100 ÷ 20,000 × 1,000 = 5; 600 ÷ 200,000 × 1,000 = 3."},
     {t:"P, because it has more cases", why:"More cases can just mean more people. P’s rate is 3 per 1,000."},
     {t:"They are the same", why:"Work out each rate: 3 and 5 per 1,000."},
     {t:"It can’t be compared without first drawing a map of both districts", why:"Rates can be compared directly from the numbers."}]},
   {id:"e2u5-q46", lesson:"e2u5-l8", level:2, q:"Why can an election choropleth by district give the wrong impression of how a country voted?", options:[
     {t:"Because choropleths can’t use colors", why:"They do use colors; the problem is area versus people."},
     {t:"Because election results are secret", why:"Results are usually published by district."},
     {t:"Because isolines would always be more accurate than shading for elections", why:"Votes don’t change smoothly across space, so isolines don’t suit them."},
     {t:"Empty districts look as big as crowded ones", ok:true, why:"Right. Land area is not the same as number of voters."}]},
   {id:"e2u5-q47", lesson:"e2u5-l8", level:3, q:"Ana makes two maps of the same income data. With one set of class breaks the country looks even; with another it looks sharply divided. What should she do?", options:[
     {t:"Choose whichever map supports her argument", why:"That would mislead readers."},
     {t:"Stop using classes and use rainbow colors so that every value is different", why:"Rainbow colors create their own distortions."},
     {t:"Report the breaks and test other reasonable breaks", ok:true, why:"Right. Showing the method lets readers judge, and testing other breaks checks the pattern."},
     {t:"Switch to a count map", why:"Counts would add another problem rather than solving this one."}]},
   {id:"e2u5-q48", lesson:"e2u5-l8", level:3, q:"What is the most accurate description of John Snow’s 1854 cholera map?", options:[
     {t:"It was a choropleth of London’s death rates", why:"He marked individual deaths on streets, like a dot map."},
     {t:"It showed a cluster; another comparison tested the cause", ok:true, why:"Right. The map showed the pattern; the comparison tested the cause."},
     {t:"It proved by itself, without other evidence, that cholera spreads through water", why:"Historians note that his comparison of two water companies was the stronger test."},
     {t:"It showed that cholera spread through bad air", why:"Snow argued that cholera spread through water."}]},
   /* ---- Lesson 9 (e2u5-l9) ---- */
   {id:"e2u5-q49", lesson:"e2u5-l9", level:1, q:"What does a GPS satellite send?", options:[
     {t:"Timed signals with its position", ok:true, why:"Right. The receiver uses these to calculate its own position."},
     {t:"Photos of people on the ground", why:"GPS satellites don’t take photos."},
     {t:"The location of every phone that is switched on", why:"Satellites don’t know where phones are; phones work it out."},
     {t:"Weather forecasts", why:"That is the job of other satellites."}]},
   {id:"e2u5-q50", lesson:"e2u5-l9", level:1, q:"In a GIS, what is a **layer**?", options:[
     {t:"A thick printed map", why:"A layer is a set of data, not paper."},
     {t:"A projection", why:"Projection is how the Earth is flattened, not a data set."},
     {t:"A satellite in orbit that collects the map data", why:"Satellites can provide data, but a layer is the data set itself."},
     {t:"One kind of data for an area", ok:true, why:"Right. Layers line up because they share coordinates."}]},
   {id:"e2u5-q51", lesson:"e2u5-l9", level:2, q:"Why can’t a 30 m resolution satellite image show individual houses?", options:[
     {t:"Because houses are covered by clouds", why:"Clouds can hide the ground, but the main reason here is pixel size."},
     {t:"Because satellites can’t see buildings at all from that height", why:"Higher-resolution images do show buildings."},
     {t:"Each 30 m pixel is bigger than most houses", ok:true, why:"Right. Objects smaller than a pixel blur into it."},
     {t:"Because houses don’t reflect light", why:"Roofs reflect light; they are just smaller than the pixels."}]},
   {id:"e2u5-q52", lesson:"e2u5-l9", level:2, q:"Why does a receiver need signals from at least four satellites?", options:[
     {t:"Because each satellite sends only one digit of the position", why:"Each satellite sends its time and position; the receiver combines distances."},
     {t:"To find position, height and the clock error", ok:true, why:"Right. Four distances solve for position in three dimensions plus a clock error."},
     {t:"Because the law requires four", why:"It is a matter of geometry, not law."},
     {t:"To take a photo from four angles", why:"Positioning doesn’t use photos."}]},
   {id:"e2u5-q53", lesson:"e2u5-l9", level:3, q:"A ministry plans a school using a GIS overlay. The data leave out an informal settlement with no official addresses. What is the risk?", options:[
     {t:"Its children may be left out; fill the gap with fieldwork", ok:true, why:"Right. Missing data can leave people out; fieldwork and open mapping can fill the gap."},
     {t:"None, because the GIS adds missing places by itself from satellite images", why:"GIS results are only as complete as the data."},
     {t:"The overlay will crash", why:"Missing data won’t stop the software; it will give an incomplete answer."},
     {t:"The settlement will appear twice", why:"It won’t appear at all, which is the problem."}]},
   {id:"e2u5-q54", lesson:"e2u5-l9", level:3, q:"An app company sells its users’ phone location histories without clear consent. Who is responsible for this use of the data?", options:[
     {t:"The GPS satellites and the government agencies that run them, because they produced the data", why:"Satellites only send signals; the phone calculated the position, and the company chose to store and sell it."},
     {t:"The users, because they carried phones", why:"Carrying a phone isn’t consent to sale of location histories."},
     {t:"Nobody, because location data are public", why:"Personal location histories are not public, and many laws limit their use."},
     {t:"The company that collected and sold it", ok:true, why:"Right. Responsibility lies with the organizations that decide how location data are kept and used."}]},
   /* ---- Lesson 10 (e2u5-l10) ---- */
   {id:"e2u5-q55", lesson:"e2u5-l10", level:1, q:"What is an **endonym**?", options:[
     {t:"A name for a place in another language, like Warsaw for Warszawa", why:"That is an exonym."},
     {t:"Any name that was changed after independence", why:"A renamed place has a new endonym, but not every endonym is a new name."},
     {t:"The local name, in a language of that area", ok:true, why:"Right. Warszawa and Mumbai are endonyms."},
     {t:"A name that appears only on old maps", why:"Endonyms are the current local names."}]},
   {id:"e2u5-q56", lesson:"e2u5-l10", level:1, q:"What is a **mental map**?", options:[
     {t:"A map printed in a psychology book to show how the brain is organized", why:"A mental map is in a person’s head, not on paper."},
     {t:"A person’s inner picture of places", ok:true, why:"Right. Mental maps show what people know, use and feel."},
     {t:"A map made by a GIS", why:"A GIS map is digital data, not an inner picture."},
     {t:"A map with no scale", why:"Many sketch maps lack scale, but that isn’t the definition."}]},
   {id:"e2u5-q57", lesson:"e2u5-l10", level:2, q:"Which renaming brought a place name closer to a local language?", options:[
     {t:"Bombay to Mumbai in 1995", ok:true, why:"Right. Mumbai comes from a local name."},
     {t:"Warszawa to Warsaw on English maps", why:"That is an exonym, not a renaming by the city."},
     {t:"Greenwich becoming 0° longitude in 1884", why:"That was the choice of a prime meridian, not a renaming."},
     {t:"Lisboa called Lisbonne in French", why:"That is an exonym used in French."}]},
   {id:"e2u5-q58", lesson:"e2u5-l10", level:2, q:"Who drew most of Africa’s present borders?", options:[
     {t:"African rulers at the Berlin Conference", why:"No African rulers were invited to the conference."},
     {t:"The United Nations in 1945", why:"Most borders were drawn decades before the UN existed."},
     {t:"Nobody: they all follow rivers, mountains and the edges of old kingdoms", why:"Many follow straight lines, not natural features."},
     {t:"Colonial governments, in treaties among themselves", ok:true, why:"Right. The evidence points to colonial governments."}]},
   {id:"e2u5-q59", lesson:"e2u5-l10", level:3, q:"Kenji compares two atlases from different countries. One shows a border as a solid line; the other shows it as a dashed line with a note. How should he describe this?", options:[
     {t:"The atlas with the solid line is correct, because it is clearer", why:"Clarity doesn’t settle a dispute. This takes a side."},
     {t:"The atlas with the dashed line is wrong, because borders should be solid", why:"Dashed lines are a normal way to show disputed boundaries."},
     {t:"The atlases differ; one marks the border as disputed", ok:true, why:"Right. A neutral description reports who shows what."},
     {t:"Both atlases are useless", why:"Both are useful evidence about how different countries see the area."}]},
   {id:"e2u5-q60", lesson:"e2u5-l10", level:3, q:"Fatima and her brother draw sketch maps of their city. Hers shows many bus stops; his shows roads and parking. What is the best conclusion?", options:[
     {t:"His map is more accurate, because roads are bigger and appear on every official map", why:"Neither map measures accuracy; each shows how its maker uses the city."},
     {t:"Each map reflects how that person travels", ok:true, why:"Right. Different routines produce different mental maps."},
     {t:"Her map is wrong, because bus stops are small", why:"Small features can be very important in someone’s mental map."},
     {t:"Sketch maps can’t be compared", why:"Comparing them is how researchers learn about different experiences."}]},
   /* ---- Lesson 11 (e2u5-l11) ---- */
   {id:"e2u5-q61", lesson:"e2u5-l11", level:1, q:"How many degrees of longitude does the Earth turn in one hour?", options:[
     {t:"15°", ok:true, why:"Right. 360 ÷ 24 = 15."},
     {t:"1°", why:"360° in 24 hours is 15° per hour."},
     {t:"24°", why:"24 is the number of hours in a day."},
     {t:"360°", why:"That is a full turn, which takes about 24 hours."}]},
   {id:"e2u5-q62", lesson:"e2u5-l11", level:1, q:"Crossing the International Date Line going **east**, what happens to the date?", options:[
     {t:"It goes forward one day", why:"That happens going west."},
     {t:"It stays the same", why:"Crossing the line always changes the date."},
     {t:"It changes by one hour", why:"The date line changes the date, not just the hour."},
     {t:"It goes back one day", ok:true, why:"Right. Going east across the line, subtract a day."}]},
   {id:"e2u5-q63", lesson:"e2u5-l11", level:2, q:"It is **20:00 in Seoul** (UTC+9). What time is it in **Nairobi** (UTC+3)?", options:[
     {t:"02:00", why:"This adds the 6-hour difference. Nairobi is west of Seoul, so it is behind."},
     {t:"08:00", why:"This subtracts both offsets (9 + 3). The difference is 6 hours."},
     {t:"14:00", ok:true, why:"Right. 20:00 − 9 = 11:00 UTC; 11:00 + 3 = 14:00."},
     {t:"17:00", why:"This subtracts only 3 hours."}]},
   {id:"e2u5-q64", lesson:"e2u5-l11", level:2, q:"Why does India use UTC+5:30 rather than a whole-hour offset?", options:[
     {t:"Because the 1884 conference required countries in Asia to use half-hour zones", why:"The conference didn’t set national time zones."},
     {t:"It chose one zone between its east and west", ok:true, why:"Right. Governments choose their time; half-hour offsets are allowed."},
     {t:"Because India is exactly on the prime meridian", why:"India is far east of the prime meridian."},
     {t:"Because of daylight saving time", why:"India doesn’t use daylight saving time."}]},
   {id:"e2u5-q65", lesson:"e2u5-l11", level:3, q:"A boat leaves Fiji (west of the date line) on Saturday and sails east across the line. One hour later, what day is it on board, by local reckoning?", options:[
     {t:"Friday", ok:true, why:"Right. Crossing east, they subtract a day: Saturday becomes Friday."},
     {t:"Sunday", why:"Going east, the date goes back, not forward."},
     {t:"Still Saturday, without change", why:"Crossing the line changes the date."},
     {t:"Monday", why:"That would be two days forward."}]},
   {id:"e2u5-q66", lesson:"e2u5-l11", level:3, q:"Why did Samoa move to the west side of the date line at the end of 2011?", options:[
     {t:"Because a treaty required all Pacific countries to move to the same side of the line", why:"No treaty fixes the date line; countries choose."},
     {t:"Because the Earth’s spin changed", why:"Nothing physical changed; it was a government decision."},
     {t:"To be on the same date as American Samoa", why:"It moved away from American Samoa’s date."},
     {t:"To share working days with its main trade partners", ok:true, why:"Right. Being a day behind them meant fewer shared business days."}]},
   /* ---- Lesson 12 (e2u5-l12) ---- */
   {id:"e2u5-q67", lesson:"e2u5-l12", level:1, q:"Which is one of the five map-reading questions in Lesson 12?", options:[
     {t:"Is the map beautiful?", why:"Beauty is not one of the five questions."},
     {t:"Has the map been shared many times?", why:"Popularity tells you nothing about accuracy."},
     {t:"Where do the data come from, and when?", ok:true, why:"Right. Source and date are question 4."},
     {t:"Does the map use bright colors?", why:"Colors matter only as part of reading the symbols."}]},
   {id:"e2u5-q68", lesson:"e2u5-l12", level:1, q:"Which unit of this primer turns to climate, landforms and natural hazards?", options:[
     {t:"Unit 5", why:"Unit 5 is this unit: maps, scale and place."},
     {t:"Unit 6", ok:true, why:"Right. Unit 6 covers climate, landforms and natural hazards."},
     {t:"Unit 7", why:"Unit 7 covers population, cities and movement."},
     {t:"Unit 8", why:"Unit 8 covers resources, land use and the environment."}]},
   {id:"e2u5-q69", lesson:"e2u5-l12", level:2, q:"A world map of “phone users” shades countries by number of users on a Mercator projection. Which pair of changes would make it fairest for comparing countries?", options:[
     {t:"Map rates on an equal-area projection", ok:true, why:"Right. Rates fix the population problem; equal-area fixes sizes."},
     {t:"Brighter colors and a bigger title", why:"These don’t fix the counts or the size distortion."},
     {t:"Show the counts on a larger-scale map so the small countries are easier to see", why:"Counts still mainly show population, and a world map can’t be large scale."},
     {t:"Turn the map so south is at the top", why:"Orientation doesn’t change counts or areas."}]},
   {id:"e2u5-q70", lesson:"e2u5-l12", level:2, q:"A flood map at 1:50,000 shows a clinic 3 cm from the river. How far is that on the ground?", options:[
     {t:"150 m", why:"150,000 cm is 1,500 m, not 150 m."},
     {t:"15 km", why:"This divides by 10,000 instead of 100,000."},
     {t:"150 km", why:"This is 100 times too large."},
     {t:"1.5 km", ok:true, why:"Right. 3 × 50,000 = 150,000 cm = 1.5 km."}]},
   {id:"e2u5-q71", lesson:"e2u5-l12", level:3, q:"An official agency’s map of school access is from 2009. What should a planner in 2026 do?", options:[
     {t:"Trust it fully, because it is official", why:"Official maps are usually reliable, but old data can miss new roads, schools and homes."},
     {t:"Throw it away, because maps more than ten years old are always wrong about everything", why:"Old maps can still be useful, especially for showing change."},
     {t:"Use it as a start, and check for newer data", ok:true, why:"Right. The date is a reason to check, not to throw the map away."},
     {t:"Change its projection to update it", why:"Projection doesn’t update the data."}]},
   {id:"e2u5-q72", lesson:"e2u5-l12", level:3, q:"Which reading of a map uses the most ideas from this unit?", options:[
     {t:"“The map is colorful and easy to read.”", why:"This looks only at style."},
     {t:"“Counts, Mercator, no date, a campaign group: I’ll check it against official rates.”", ok:true, why:"Right. It checks map type, projection, date, maker and purpose."},
     {t:"“It is on a famous website, so it is right.”", why:"The website’s fame doesn’t check the map."},
     {t:"“The legend is at the bottom, the title is at the top, and the colors look professional, so it is reliable.”", why:"Position of the legend is not a key question."}]}
  ]
});

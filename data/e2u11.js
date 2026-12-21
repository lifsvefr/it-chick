/* Social Science Primers · History · Unit 11 (e2u11) · The modern world: revolutions, industry and global trade (Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u11", track:"e2", n:11, title:"The modern world: revolutions, industry and global trade", icon:"⚙️",
  blurb:"Twelve lessons on how the world became connected between about 1400 and 1914. Follow the voyages that linked the oceans, the Columbian Exchange and its terrible death toll, and the great empires of the time. Learn the scale and human cost of the Atlantic slave trade. See how enslaved people resisted and how slavery ended. Then meet new ideas in science and politics, the age of revolutions, and the factories of the Industrial Revolution. Last come nationalism, the new empires and the first globalization.",
  goals:[
    "Describe the voyages that connected the world after 1400 and the Columbian Exchange. Give the population collapse in the Americas as a range with its sources, and name who was responsible",
    "Compare the main empires of the period in Asia, the Middle East, Africa and the Americas. Explain how American silver linked them",
    "Give the scale of the Atlantic slave trade from the SlaveVoyages data. Describe the lives and resistance of enslaved people, and how slavery ended, including in Haiti",
    "Explain the Scientific Revolution, the Enlightenment and the Atlantic revolutions. Ask who gained rights and who did not",
    "Explain the debate about why industry began in Britain and how it spread. Describe how workers, reformers and socialists responded",
    "Describe nationalism, the new empires of 1870–1914 and the fight against them. Explain the first globalization of trade and migration"
  ],
  read:[
    {book:"owh2", where:"Chapter 2 “Exchange in East Asia and the Indian Ocean”, Chapter 4 “The Islamic World”, Chapter 5 “Foundations of the Atlantic World”, Chapter 6 “Colonization and Economic Expansion”, Chapter 7 “Revolutions in Europe and North America”, Chapter 8 “Revolutions in Latin America”, Chapter 9 “Expansion in the Industrial Age” and Chapter 10 “Life and Labor in the Industrial World”", note:"The free OpenStax textbook, *World History Volume 2, from 1400*. Read each section after the matching lesson. The lessons add the scholarly debates and the latest estimates."}
  ],
  lessons:[
  /* ===================== LESSON 1 · A world connecting ===================== */
  {id:"e2u11-l1", title:"A world connecting: voyages and contact after 1400", minutes:80,
   hook:{q:"In 1405, a fleet left the coast of China for the Indian Ocean. Roughly how many ships were in that first fleet, led by Admiral Zheng He?", options:["3 ships","17 ships","About 300 ships","About 3,000 ships"], answer:2, reveal:"**About 300 ships.** OpenStax *World History* gives 317 ships and about 27,000 people on the first voyage, in 1405. Columbus crossed the Atlantic 87 years later with three ships and about 90 sailors. Long-distance sea travel was not a European invention. This lesson looks at the many voyages that connected the world after 1400, and at the words we use to describe them."},
   goals:[
     "Say what this unit covers and what historians mean by the “early modern” period",
     "Describe the Indian Ocean trading world and Zheng He’s voyages (1405–1433)",
     "Explain why Portugal and Spain sent ships into the Atlantic, with the main voyages in order",
     "Explain why historians prefer “contact” to “discovery”, and rewrite a biased sentence"
   ],
   learn:[
    {h:"A giraffe at the Ming court", body:[
      {lead:"In 1414, a gift arrived at the Ming court that no one in China had seen before: a giraffe."},
      "The animal had probably come from East Africa. Envoys from Bengal presented it to the Yongle emperor in September 1414, according to the *Ming Veritable Records*. It reached China on ships linked to the fleets of Admiral Zheng He, whom you will meet in this lesson.",
      "At court, many officials said the giraffe was a *qilin*, a gentle animal from Chinese legend that appears in times of good rule, and courtiers wrote many poems about it. The Yongle emperor himself refused the officials’ formal messages of congratulation, according to the historian Sally Church.",
      "The giraffe was not native to Bengal. Church concludes that it came from Malindi, a port on the coast of today’s Kenya. In 1415, envoys from Malindi brought another giraffe, and later ones came from Aden (1419) and Mecca (1433).",
      "So in the early 1400s, an African animal crossed the Indian Ocean to China as a diplomatic gift, decades before any European ship sailed around Africa. This lesson asks how the world’s oceans became connected, and who connected them."
    ]},
    {h:"From the old world of trade to one connected world", body:[
      {lead:"In 1400, no one could sail around the world. By 1600, ships did it, and goods from every continent met in a few busy ports."},
      "Unit 10 of the Social Science Primers showed how farming, cities, empires and trade routes grew over thousands of years. This unit, Unit 11, follows the next five centuries, from about 1400 to 1914. In those years the world’s regions became tightly connected for the first time. People, plants, diseases, silver and ideas crossed oceans. Huge empires rose. Millions of Africans were enslaved and shipped across the Atlantic. Revolutions spread new ideas about rights. Factories and steam engines changed how people worked. By 1914, a few powers ruled much of the world.",
      "Historians often call the years from about 1450 to 1750 the [[early-modern-period|early modern period]]. The name comes from European history, and like every [[periodization|period label]] (Unit 9), it is only a convenience. The dates are not fixed, and the label fits some regions better than others. After about 1750, many historians speak of the **modern** period.",
      {table:[["Lessons","Topic"],["1–3","Voyages, the Columbian Exchange and early modern empires"],["4–5","The Atlantic slave trade, resistance and abolition"],["6–7","New ideas and the age of revolutions"],["8–9","The Industrial Revolution and the movements it produced"],["10–12","Nationalism, the new imperialism and the first globalization"]]},
      "Unit 12 then covers the 20th century. As in Unit 9, keep asking three questions about every account you read: who made it, what evidence it uses, and whose voices are missing.",
      {h:"Your turn 1"},
      "Write one sentence in your notes: what do you think connected the world more, ships or ideas? Keep the sentence. You will come back to it in lesson 12."
    ]},
    {h:"The Indian Ocean: a busy world before 1500", body:[
      "Long before European ships arrived, the Indian Ocean was the busiest sea trading area on Earth. Merchants from Gujarat in India, from Arabia and Persia, from the Swahili cities of East Africa, from China and from the Malay world all traded there. Together with the overland [[silk-roads|Silk Roads]] (Unit 10), these sea routes had linked Asia, Africa and Europe for centuries.",
      "The key was the **monsoon**, a pattern of winds that changes direction with the seasons. Ships sailed east with one monsoon and returned west with the other. Cotton cloth from India, spices from the islands of Southeast Asia, porcelain and silk from China, and gold and ivory from East Africa moved along these routes.",
      "Port cities grew rich by hosting traders from many places. The Malacca Sultanate, on the strait between the Malay Peninsula and Sumatra, controlled one of the most important sea passages. Kilwa and Mombasa on the Swahili coast linked inland Africa to the ocean.",
      {key:"European sailors did not create the Indian Ocean trade. They arrived in a busy system that Asian and African merchants had run for centuries."}
    ]},
    {h:"Zheng He’s treasure fleets (1405–1433)", body:[
      "The Ming dynasty ruled China from 1368. Its third emperor, Yongle, sent his admiral **Zheng He** on a series of voyages across the Indian Ocean. Zheng He was a Muslim from Yunnan who served at the imperial court.",
      "OpenStax *World History* describes the first fleet, which left in 1405, as 317 ships carrying about 27,000 people. There were sailors, soldiers, doctors, translators and officials. Over seven voyages, until 1433, the fleets reached Southeast Asia, India, the Persian Gulf, Arabia and the coast of East Africa.",
      "The voyages were not mainly about conquest or settlement. Their aim was to show the power and wealth of the Ming and to draw rulers into China’s **tribute system**. In that system, foreign rulers sent gifts to the emperor and received gifts and trade rights in return. The fleets did use force at times, for example in a conflict in Sri Lanka. Historians disagree about how much force mattered. Geoff Wade argues that the fleets used force to control ports and sea routes, a kind of early “maritime colonialism”, and he points to battles in Sumatra and Sri Lanka. Other historians stress diplomacy, gifts and tribute, the purposes that the Ming records themselves give.",
      "The giraffes from East Africa (see the start of this lesson) arrived within this system. Foreign rulers sent rare gifts, and the court treated them as signs of the emperor’s good rule.",
      "After Zheng He died, the court stopped the voyages. Officials argued about their cost, and the empire faced threats on its northern land border. Historians debate how much this mattered. Private Chinese trade with Southeast Asia continued, often against the law, and the Ming reopened legal foreign trade in 1567.",
      {ex:"A textbook says: “After 1433, China closed itself to the world.”\n\n1. Check the claim against the evidence. The state voyages ended, but Chinese merchants kept sailing to Southeast Asia.\n2. Check later events. The Ming legalized private overseas trade in 1567, and Chinese demand for silver later drew in goods from across the world (lesson 3).\n3. A fairer sentence: “After 1433, the Ming government stopped its great state voyages, but private trade continued.”\n\nCommon mistake: treating one government decision as the behavior of a whole country.", label:"Example: checking a big claim"}
    ]},
    {h:"Portugal and Spain sail into the Atlantic", body:[
      "At the other end of Eurasia, two small kingdoms on the Iberian Peninsula began to send ships south and west. Their rulers wanted direct access to the spices and gold that reached Europe only through Muslim and Venetian middlemen. They also wanted to spread Christianity and to win advantage over their rivals.",
      "They used tools that came from many places. The magnetic compass came from China. The astrolabe, used to find a ship’s position from the stars, was developed further by scholars in the Islamic world. The **caravel**, a small, fast Portuguese ship, could sail closer to the wind.",
      {ol:[
        "**1415**: Portugal captures Ceuta, a port in North Africa.",
        "**1488**: Bartolomeu Dias sails around the southern tip of Africa.",
        "**1492**: Christopher Columbus, sailing for the Spanish crown, reaches an island in the Bahamas. Its Taíno people called it Guanahani.",
        "**1494**: In the [[treaty-of-tordesillas|Treaty of Tordesillas]], Spain and Portugal divide the lands they might claim outside Europe along a line in the Atlantic. No one who lived in those lands was asked.",
        "**1498**: Vasco da Gama reaches Calicut in India. A pilot hired in Malindi, on the East African coast, guides his ships across the ocean.",
        "**1519–1522**: An expedition led by Ferdinand Magellan, and after his death by Juan Sebastián Elcano, sails around the world. Magellan dies in 1521 at the Battle of Mactan, in the Philippines, fighting the forces of the ruler Lapulapu."
      ]},
      "Malindi, where da Gama hired his pilot, was the same port that had sent its own giraffe to China in 1415, 83 years earlier.",
      {fig:'<svg viewBox="0 0 340 330"><line class="d-ink" x1="60" y1="20" x2="60" y2="315" stroke-width="2"/><circle class="d-gold" cx="60" cy="34" r="7" stroke-width="2"/><text x="78" y="30">1405–1433</text><text class="s" x="78" y="46">Zheng He’s seven voyages</text><circle class="d-soft" cx="60" cy="84" r="7" stroke-width="2"/><text x="78" y="80">1488</text><text class="s" x="78" y="96">Dias rounds southern Africa</text><circle class="d-rose" cx="60" cy="134" r="7" stroke-width="2"/><text x="78" y="130">1492</text><text class="s" x="78" y="146">Columbus reaches the Caribbean</text><circle class="d-soft" cx="60" cy="184" r="7" stroke-width="2"/><text x="78" y="180">1494</text><text class="s" x="78" y="196">Treaty of Tordesillas</text><circle class="d-sage" cx="60" cy="234" r="7" stroke-width="2"/><text x="78" y="230">1498</text><text class="s" x="78" y="246">Da Gama reaches Calicut</text><circle class="d-lup" cx="60" cy="284" r="7" stroke-width="2"/><text x="78" y="280">1519–1522</text><text class="s" x="78" y="296">Magellan–Elcano voyage</text></svg>', alt:"A timeline running down the page. From 1405 to 1433, Zheng He made seven voyages. In 1488, Dias sailed around southern Africa. In 1492, Columbus reached the Caribbean. In 1494, Spain and Portugal signed the Treaty of Tordesillas. In 1498, da Gama reached Calicut. From 1519 to 1522, the Magellan and Elcano voyage went around the world.", cap:"Voyages that connected the oceans, 1405–1522. The Ming fleets came first."},
      {h:"One voyage in detail: Magellan and Elcano"},
      {table:[["Stage","When","What happened"],["Departure","September 1519","Five ships and about 270 men leave Spain. They sail for the Spanish crown, to reach the spice islands of the Moluccas by going west."],["The strait","November 1520","The ships pass through a narrow strait near the southern tip of South America, now called the Strait of Magellan."],["The Pacific","November 1520 – March 1521","A crossing of more than three months. Many sailors die of hunger and scurvy."],["Mactan","April 1521","Magellan is killed fighting the forces of Lapulapu."],["Return","September 1522","One ship, the *Victoria*, under Elcano, reaches Spain with 18 of the men who had set out."]]},
      "One of the 18 survivors, the Italian Antonio Pigafetta, kept a journal. Much of what we know about the voyage, including the battle at Mactan, comes from his account. Lapulapu’s people left no written record of it, so historians read Pigafetta with care: he was a member of the expedition, not a neutral observer.",
      {h:"Your turn 2"},
      "In your notes, list the motives in this section under three headings: **wealth**, **religion** and **power**. Which motive appears most often? The answer is at the start of the next part."
    ]},
    {h:"“Contact”, not “discovery”", body:[
      "**Answer to Your turn 2.** Wealth appears most often: spices, gold and trade without middlemen. Religion (spreading Christianity) and power (rivalry with other kingdoms) also appear. Historians usually say all three worked together.",
      "Older textbooks said that Columbus “discovered America”. Most historians now avoid this phrase. Millions of people already lived in the Americas, in towns, cities and farming villages. Their ancestors had arrived many thousands of years earlier. Norse sailors had also reached North America around the year 1000.",
      "So historians prefer words such as **contact**, **encounter** or **arrival**. These words describe a meeting between peoples, not a finding of empty land. The word choice is about more than politeness. “Discovery” puts one group at the center of the story and treats everyone else as scenery. This habit has a name: [[eurocentrism]].",
      "Contact also had a cost that the old word hides. Columbus and the Spanish crown claimed the Taíno people’s land. From 1495, Columbus sent captured Taíno people to Spain to be sold, and Spanish settlers forced Taíno people to work in mines and on farms. Lesson 2 describes what followed.",
      {ex:"Original: “In 1498 Vasco da Gama discovered the sea route to India.”\n\n1. Ask who already knew the route. Arab, Gujarati and Swahili sailors had used it for centuries.\n2. Ask what was new. It was new for Portuguese ships to sail from Europe around Africa to India.\n3. Rewrite: “In 1498 Vasco da Gama became the first European known to sail from Europe to India around Africa. A local pilot guided his ships across the Indian Ocean.”\n\nCommon mistake: replacing “discovered” with another word that still erases local knowledge, such as “opened up”.", label:"Example: rewriting a biased sentence"},
      {tip:"When you read about this period, notice whose names appear. Lapulapu, the Taíno and the pilot who guided da Gama are part of the same events as Magellan, Columbus and da Gama."}
    ]},
    {h:"Where you’ll see this: maps on your screen", body:[
      "The voyages of this lesson still shape the maps you use.",
      {table:[["What you see","Where it comes from"],["A flat world map in a map app","Many online maps use a version of the projection that the Flemish mapmaker Gerardus Mercator published in 1569 for sailors. It keeps compass directions correct, which helped navigation."],["Greenland looking as big as Africa","The same projection stretches regions far from the equator. In fact, Africa is about 14 times larger than Greenland."],["Old world maps, free online","Many libraries put maps from this period online, and you can zoom into them."]]},
      "Next time you open a map app, zoom out to the whole world, and notice which regions look larger than they really are."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Columbus proved that the Earth is round.","Educated Europeans had known this since ancient times. The real debate was about the Earth’s size. Columbus thought it was much smaller than it is."],["Europeans had the biggest ships of the 1400s.","Zheng He’s largest ships were much larger than Columbus’s. European advantages came later and in particular areas, such as ship-mounted guns."],["The oceans were empty of trade before Europeans.","The Indian Ocean had busy trade run by Asian and African merchants for centuries."],["“Discovery” is a neutral word.","It treats one group as the only actors. “Contact” or “encounter” describes what happened more accurately."],["After 1433, China cut itself off from the world.","State voyages stopped, but private trade continued, and legal trade reopened in 1567."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["early-modern-period","caravel","treaty-of-tordesillas","tribute-system"]}
    ]}
   ],
   try:[
    {id:"e2u11-l1-x1", after:3, type:"mcq", q:"What was the main purpose of Zheng He’s voyages, according to this lesson?", options:[
      {t:"To show Ming power and win tribute", ok:true, why:"Right. The fleets carried gifts and envoys. They aimed to show the emperor’s wealth and to draw rulers into tribute relations with China."},
      {t:"To find new land in the Americas for Chinese settlers", why:"The fleets sailed the Indian Ocean, not the Pacific to the Americas, and they did not found settler colonies."},
      {t:"To carry enslaved people from East Africa to China", why:"Nothing in the record shows this as a purpose. The fleets carried gifts, goods and envoys."},
      {t:"To prove that the Earth was round", why:"This was not a question of the time. Educated people in China and elsewhere did not need a voyage to settle it."}
    ]},
    {id:"e2u11-l1-x2", after:4, type:"order", q:"Put these voyages and agreements in time order, earliest first.", items:[
      {t:"Zheng He’s first fleet leaves China", why:"1405: the earliest event here."},
      {t:"Bartolomeu Dias sails around the southern tip of Africa", why:"1488."},
      {t:"Columbus reaches the Bahamas", why:"1492."},
      {t:"The Treaty of Tordesillas divides possible claims between Spain and Portugal", why:"1494, two years after Columbus’s first voyage."},
      {t:"Vasco da Gama reaches Calicut", why:"1498."},
      {t:"Magellan dies at the Battle of Mactan", why:"1521, during the voyage that Elcano completed in 1522."}
    ]},
    {id:"e2u11-l1-x3", after:4, type:"sort", q:"Sort each motive for the Iberian voyages into the best category.", buckets:["Wealth","Religion","Power and rivalry"], items:[
      {t:"Buying pepper and cloves without Venetian middlemen", b:0, why:"Cutting out middlemen meant bigger profits: a motive of wealth."},
      {t:"Searching for gold in West Africa", b:0, why:"Gold was wealth, and the crowns took a share of it."},
      {t:"Spreading Christianity to new peoples", b:1, why:"This is a religious motive. Priests sailed on many voyages."},
      {t:"Getting ahead of a rival kingdom’s claims", b:2, why:"Spain and Portugal competed for claims, which is why they made the Treaty of Tordesillas."},
      {t:"Capturing a port such as Ceuta to gain a base", b:2, why:"Taking a fortified port was about military power and position."}
    ]},
    {id:"e2u11-l1-x4", after:5, type:"spot", q:"A museum label says this. Tap the parts that repeat the old, biased way of telling the story.", ask:"repeats the old bias", parts:[
      {t:"In 1492 Columbus discovered the New World,", flag:true, why:"“Discovered” ignores the millions of people who already lived there."},
      " ",
      {t:"sailing for the Spanish crown with three ships.", flag:false, why:"This is accurate and neutral."},
      " ",
      {t:"He landed on an island the Taíno called Guanahani.", flag:false, why:"This sentence names the local people and their name for the place. It is good practice."},
      " ",
      {t:"The empty lands were waiting for settlers.", flag:true, why:"The lands were not empty. This sentence repeats the idea that only Europeans count as actors."},
      " ",
      {t:"Spanish settlers later forced Taíno people to work in mines.", flag:false, why:"This sentence is accurate and names who did what."}
    ]},
    {id:"e2u11-l1-x5", after:5, type:"mcq", q:"Why do most historians avoid saying that Columbus “discovered America”?", options:[
      {t:"Because Columbus did not reach any land in the Americas", why:"He did reach the Caribbean islands, and later the coasts of Central and South America."},
      {t:"Because millions of people already lived there", ok:true, why:"Right. “Contact” or “encounter” describes a meeting of peoples, not the finding of empty land."},
      {t:"Because the word is too hard for students", why:"The issue is accuracy, not difficulty. The word gives a false picture of the event."},
      {t:"Because historians think the voyages had no lasting effects on the Americas, Europe or anywhere else", why:"The voyages had huge effects, as lesson 2 shows. The problem is the word, not the importance of the event."}
    ]},
    {id:"e2u11-l1-x6", after:7, type:"explain", q:"A friend says: “Before Columbus and da Gama, the world’s oceans were empty and unknown.” Explain, using two examples from this lesson, why this is not accurate.", size:"3–4 sentences", model:"The oceans were not empty. The Indian Ocean already had busy trade between India, Arabia, East Africa, Southeast Asia and China, run by Asian and African merchants who used the monsoon winds. Zheng He’s Ming fleets crossed it with hundreds of ships between 1405 and 1433, decades before da Gama. Da Gama even needed a local pilot to cross it. What was new after 1492 was that the Atlantic and the Americas became linked to these older networks.", points:["Mentions Indian Ocean trade run by Asian and African merchants","Uses Zheng He’s voyages as evidence","Notes local knowledge, such as da Gama’s pilot","Says what was actually new (linking the Atlantic and the Americas)"]}
   ],
   apply:{
    intro:"These tasks use free, public sources. Keep your notes for yourself.",
    tasks:[
     {t:"Read an old map closely", how:[
       "Search a national library or a university map collection online for a world map made between 1500 and 1600. Many libraries show such maps for free, for example the Library of Congress or the National Library of Australia.",
       "Write down who made it, when, and for whom, if the library page says.",
       "Look at which regions are drawn in detail and which are blank or guessed.",
       "Ask what the mapmaker knew, and whose knowledge the map leaves out."
     ], write:"Map title… maker… year… detailed regions… blank regions… what this tells me about the mapmaker’s sources…"},
     {t:"Compare two descriptions of one voyage", how:[
       "Find two encyclopedia entries or textbook pages about Columbus’s voyage of 1492, or about Vasco da Gama’s voyage of 1498.",
       "Note the verbs each one uses: “discovered”, “reached”, “arrived”, “encountered” or others.",
       "Note whether each one names the people who already lived there."
     ], write:"Source 1… verbs… names local people? … Source 2… verbs… names local people? … Which is more accurate, and why…"}
    ],
    proof:"Notes on one old map (maker, date, what it shows and leaves out) and a comparison of the words two sources use for the same voyage."
   },
   read:[
    {book:"owh2", where:"Chapter 2 “Exchange in East Asia and the Indian Ocean”, sections 2.2 “The Malacca Sultanate” and 2.3 “Exchange in East Asia”, and Chapter 5, section 5.2 “Crossing the Atlantic”", note:"Read it after this lesson. Section 2.3 describes Zheng He’s fleets; section 5.2 covers the Iberian voyages."}
   ],
   sources:[{t:"Church, S. K. (2004), The Giraffe of Bengal: A Medieval Encounter in Ming China, The Medieval History Journal 7(1): 1–37", url:"https://doi.org/10.1177/097194580400700101"},{t:"Wade, G., trans. (2005), Southeast Asia in the Ming Shi-lu, NUS Press: Yongle year 12, month 9, day 7 (September 20, 1414)", url:"https://epress.nus.edu.sg/msl/reign/yong-le/year-12-month-9-day-7"},{t:"Wade, G. (2005), The Zheng He Voyages: A Reassessment, Journal of the Malaysian Branch of the Royal Asiatic Society 78(1): 37–58 (working-paper version, Asia Research Institute, NUS)", url:"https://ari.nus.edu.sg/wp-content/uploads/2018/10/wps04_031.pdf"},{t:"Sen, T. (2016), The Impact of Zheng He’s Expeditions on Indian Ocean Interactions, Bulletin of SOAS 79(3): 609–636", url:"https://doi.org/10.1017/S0041977X16001038"},{t:"Beaujard, P. (2019), The Portuguese in the Indian Ocean, in The Worlds of the Indian Ocean: A Global History, vol. 2, Cambridge University Press", url:"https://doi.org/10.1017/9781108341219.024"},{t:"Dickason, O. P. (1992), review of J. B. Russell, Inventing the Flat Earth: Columbus and Modern Historians (Praeger, 1991), Canadian Historical Review 73(4): 610–611", url:"https://muse.jhu.edu/article/574366/summary"},{t:"Monmonier, M. (2004), Rhumb Lines and Map Wars: A Social History of the Mercator Projection, University of Chicago Press", url:"https://www.press.uchicago.edu/ucp/books/book/chicago/R/bo3634012.html"},{t:"OpenStax (2022), World History Volume 2, 5.2 Crossing the Atlantic", url:"https://openstax.org/books/world-history-volume-2/pages/5-2-crossing-the-atlantic"}]
  },
  /* ===================== LESSON 2 · The Columbian Exchange ===================== */
  {id:"e2u11-l2", title:"The Columbian Exchange and the catastrophe in the Americas", minutes:85,
   hook:{q:"Chili peppers are central to cooking in India, Thailand, Korea, Ethiopia and many other places. Where did chili peppers first grow?", options:["South Asia","The Americas","East Africa","China"], answer:1, reveal:"**The Americas.** Chili peppers, like potatoes, tomatoes, maize and cacao, were first grown by farmers in the Americas. They spread around the world only after 1492. This movement of plants, animals and diseases between the hemispheres is called the Columbian Exchange. This lesson follows what moved each way, and the terrible human cost that came with it."},
   goals:[
     "Explain the Columbian Exchange and give examples of plants, animals and diseases that moved in each direction",
     "Describe the collapse of Indigenous populations in the Americas. Give the estimates as ranges, with their sources",
     "Name who was responsible for conquest, enslavement and forced labor, and explain how these made disease deaths worse",
     "Explain the debates about causes and about words, such as “genocide”. Report where historians disagree without taking sides"
   ],
   learn:[
    {h:"A sickness in Tenochtitlan", body:[
      {lead:"In late 1520, a disease that no one in Mexico had seen before spread through Tenochtitlan, the island capital of the Mexica (Aztec) state."},
      "It was smallpox. A few months earlier, the city’s people had driven out Hernán Cortés and his soldiers.",
      "Decades later, Nahua elders who had lived through the epidemic described it to scholars working with the Spanish friar Bernardino de Sahagún. According to their account, the sick could not get up to look for food, and everyone else was too sick to care for them. Many died of hunger.",
      "Among the dead was Cuitláhuac, the new Mexica ruler. Cortés and his Indigenous allies came back and took the weakened city in 1521.",
      "Their words survive because Nahua scholars wrote them down in their own language. This lesson follows what crossed the ocean after 1492, and what it cost the people of the Americas."
    ]},
    {h:"Two halves of the world meet", body:[
      {lead:"For thousands of years, the Americas and Afro-Eurasia developed separately. After 1492, their plants, animals and germs met."},
      "The historian Alfred Crosby called this meeting the [[columbian-exchange|Columbian Exchange]], in a book of that name published in 1972. The term covers everything living that crossed the Atlantic after Columbus: crops, animals, weeds and diseases. People moved too, many of them by force, and lessons 4 and 5 look at that.",
      "Why were the two halves so different? People had reached the Americas many thousands of years earlier, but after that the two regions had almost no contact. Each developed its own crops and animals. Farmers in the Americas grew maize, potatoes and beans. Farmers in Afro-Eurasia grew wheat, rice and barley and kept cattle, horses, pigs and sheep.",
      {h:"Your turn 1"},
      "Before you read on, list five foods that you ate this week. For each one, guess whether it first grew in the Americas or in Afro-Eurasia. You will check your list in the next part."
    ]},
    {h:"What moved, in both directions", body:[
      {table:[["From the Americas","From Afro-Eurasia"],["Maize (corn), potatoes, sweet potatoes, cassava","Wheat, rice, barley, sugarcane"],["Tomatoes, chili peppers, beans, peanuts","Coffee, bananas, citrus fruits"],["Cacao (chocolate), vanilla, tobacco","Horses, cattle, pigs, sheep, chickens"],["Turkeys","Smallpox, measles, influenza, malaria, yellow fever"]]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u11-l2-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="10" y="10" width="320" height="60" rx="10" stroke-width="2"/><text x="170" y="36" text-anchor="middle">The Americas</text><text class="s" x="170" y="56" text-anchor="middle">maize, potatoes, cassava, cacao</text><rect class="d-gold" x="10" y="230" width="320" height="60" rx="10" stroke-width="2"/><text x="170" y="256" text-anchor="middle">Afro-Eurasia</text><text class="s" x="170" y="276" text-anchor="middle">wheat, sugarcane, horses, cattle</text><path class="d-ink" d="M100 74 L100 224" stroke-width="2" marker-end="url(#e2u11-l2-ar)"/><path class="d-ink" d="M240 226 L240 76" stroke-width="2" marker-end="url(#e2u11-l2-ar)"/><text x="20" y="130">crops,</text><text x="20" y="148">turkeys,</text><text x="20" y="166">tobacco</text><text x="252" y="120">crops,</text><text x="252" y="138">animals,</text><text x="252" y="156">diseases,</text><text x="252" y="174">enslaved</text><text x="252" y="192">people</text></svg>', alt:"Two boxes. At the top, the Americas: maize, potatoes, cassava, cacao. At the bottom, Afro-Eurasia: wheat, sugarcane, horses, cattle. An arrow down from the Americas carries crops, turkeys and tobacco. An arrow up from Afro-Eurasia carries crops, animals, diseases and enslaved people.", cap:"The Columbian Exchange went both ways, but the harms were not equal."},
      "**Answer to Your turn 1.** If you listed potatoes, tomatoes, chili peppers, maize or chocolate, those came from the Americas. Rice, wheat, sugar, coffee and beef came from Afro-Eurasia. Many national dishes mix both: a curry with chili and potatoes, or a tomato sauce on wheat pasta.",
      "The new crops changed diets and populations far from the Americas. Maize and cassava became staple foods in many parts of Africa. Sweet potatoes and maize could grow on hillsides in China where rice could not. Potatoes fed growing populations in northern Europe. Many historians link these crops to population growth in China and Europe from the 1600s, though they debate how large the effect was.",
      "Animals changed the Americas. Horses transformed life on the Great Plains of North America and the pampas of South America, where many Indigenous nations became expert riders. Cattle and sheep also spread, often onto land taken from Indigenous farmers."
    ]},
    {h:"The catastrophe: how many people died?", body:[
      "The most important part of the exchange was the one with the highest cost. Diseases such as smallpox, measles and influenza had circulated in Afro-Eurasia for centuries, and Afro-Eurasians had already suffered great epidemics such as the [[black-death|Black Death]] (Unit 10). People in the Americas had never met them, so they had no built-up immunity. Epidemics spread, often ahead of the Europeans themselves.",
      "How many people lived in the Americas in 1492? No one counted, so historians estimate from records, [[archaeology]] and later counts. Over the last century, published estimates have ranged from very low figures, such as one by the anthropologist Alfred Kroeber in 1939, to as high as 112 million, proposed by the anthropologist Henry Dobyns. A 2019 study by Alexander Koch and colleagues at University College London combined more than a hundred published regional estimates. Its central figure was about **60 million**, with a middle range of about 45 to 78 million. OpenStax *World History* gives about 75 million.",
      "The same study estimated that the population fell by about **90 percent** in the following century. UCL’s summary put the deaths at about 55 million people. It was one of the largest population collapses in human history.",
      {ex:"Task: what does a 90 percent fall mean for a population of 60 million?\n\n1. Find 90 percent of 60 million: 0.90 × 60 million = 54 million.\n2. Subtract from the starting figure: 60 million − 54 million = 6 million left.\n3. Say it in words: for every 10 people alive in 1492, about 1 person’s descendants were alive a century later.\n\nCommon mistake: using a single number without its range. The starting estimate itself has a range of about 45 to 78 million, so the deaths have a range too.", label:"Example: reading a population estimate"},
      {warn:"Treat any single figure for 1492 with care. Ask who made it, from what evidence, and what range they give. Unit 9 explains how historians judge such estimates."}
    ]},
    {h:"Not only germs: who did what", body:[
      "Older accounts often said that the population collapse was caused “by disease”, as if it were an accident of nature. Most historians now reject that picture. Disease killed most of the victims, but people and policies made the epidemics far deadlier.",
      "The record names those responsible. On Hispaniola, Columbus and the Spanish settlers forced Taíno people to pay tribute in gold and to work for them. Under the [[encomienda]] system, the Spanish crown gave colonists the labor of Indigenous communities. In return, colonists were supposed to protect them and teach them Christianity. In practice it often meant forced labor. In Mexico, Hernán Cortés led a war against the Mexica (Aztec) state. His soldiers and tens of thousands of Indigenous allies, such as the Tlaxcalans, took its capital Tenochtitlan in 1521. A smallpox epidemic had struck the city in 1520. In the Andes, Francisco Pizarro’s forces captured the Inca ruler Atahualpa in 1532 and later killed him.",
      "The Nahua account in the opening scene shows how the two worked together: the epidemic struck a city already at war, and hunger followed sickness.",
      "From the 1570s, Spanish colonial officials used the [[mita]] to force Indigenous men to work in the silver mines of Potosí. The mita was an older Andean system of labor duty. UNESCO notes that in the 1600s about 13,500 Indigenous people were forced to work there under it.",
      "Wars, forced labor, enslavement and the destruction of farms caused hunger and moved people from their homes. Hungry, overworked and displaced people die more easily from disease, and they have fewer children. So conquest and disease worked together.",
      "Some Europeans protested at the time. The Spanish priest Bartolomé de las Casas, who had himself held an encomienda, wrote *A Short Account of the Destruction of the Indies* (1552). The Spanish crown’s New Laws of 1542 banned enslaving Indigenous people, but colonists resisted them, and forced labor continued in other forms.",
      {h:"A source by survivors: the Florentine Codex"},
      {table:[["Question","Answer"],["Who made it?","Nahua scholars and artists, many trained at the College of Santa Cruz in Tlatelolco, working with the Franciscan friar Bernardino de Sahagún"],["When?","It was finished in the second half of the 1500s."],["In what languages?","Nahuatl and Spanish, side by side in two columns, with nearly 2,500 hand-painted pictures"],["What does it cover?","Twelve books on Nahua religion, society, medicine, plants and animals. Book 12 tells the Spanish conquest from the Mexica side."],["Where is it now?","In the Laurentian Library in Florence, Italy, which is why it is called the Florentine Codex"]]},
      "Unit 9 asked who made a source, and why. Here the answer is mixed. The Nahua authors kept their community’s memory. But a Spanish friar led the project, and his aim was to help missionaries understand, and change, Nahua beliefs. So historians read the Nahuatl and Spanish columns together and notice where they differ."
    ]},
    {h:"Words and debates", body:[
      "Historians agree on the scale of the collapse and on the facts of conquest and forced labor. They still disagree on two questions.",
      {list:[
        "**How much was disease, and how much was violence?** Some historians stress that immunity differences made huge death tolls likely once contact began. The historical demographer Robert McCaa, for example, concluded that in Mexico killing in war was “clearly a secondary factor” next to epidemics, forced labor and the loss of food supplies. Others, such as the medical historian David Jones, argue that the idea of “virgin soil” peoples doomed by biology hides the role of war, slavery and hunger.",
        "**Is “genocide” the right word?** [[genocide|Genocide]] in law means acts committed with intent to destroy a group. Some scholars argue that the word fits the whole process of conquest. Others say it fits particular campaigns of killing and removal, but not deaths from disease that no one intended. The historian Benjamin Madley, for example, argues for detailed case studies that look for evidence of intent, massacres and deaths in government custody. Still others use different terms, such as “the Great Dying”."
      ]},
      "You don’t need to settle these debates to describe the events accurately. You can say who did what, give the numbers as ranges, and say where historians disagree.",
      {ex:"Vague: “Millions of Native Americans died after Europeans arrived.”\n\n1. Name the actors where the record shows them: the Spanish crown, conquistadors such as Cortés and Pizarro, colonists who held encomiendas.\n2. Name the causes: epidemics, made worse by war, forced labor and famine.\n3. Give the scale as a range with a source.\n\nRewrite: “Between 1492 and about 1600, the Indigenous population of the Americas fell by about 90 percent, from an estimated 45–78 million (Koch et al., 2019). Epidemics caused most deaths, made worse by the wars, forced labor and enslavement imposed by Spanish and other European conquerors and colonists.”", label:"Example: writing with accountability"},
      "The collapse even left a mark on the planet. The Koch study argued that forests grew back on abandoned farmland, taking in carbon dioxide and helping to cool the climate around 1600. Other scientists debate the size of this effect."
    ]},
    {h:"Where you’ll see this: food, and a codex online", body:[
      {table:[["Where","What connects it to this lesson"],["Your plate","The potato, first farmed in the Andes, is now one of the world’s most important food crops. Chili peppers, tomatoes and maize are everywhere too."],["Korean kimchi","Chili peppers came from the Americas, so they reached Korea only after 1492. The bright red kimchi that most people know today developed later."],["Your browser","The Getty Research Institute’s Digital Florentine Codex, launched in 2023, lets anyone read the whole codex online, in Nahuatl and Spanish with English translations, and see its pictures."]]},
      "When a food is called “traditional”, it is worth asking: since when? Many traditional dishes are only a few centuries old."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The Columbian Exchange was mostly about food.","Food mattered, but the deadliest part was disease, and enslaved people were moved by force."],["Disease alone explains the population collapse.","Disease killed most victims, but conquest, forced labor, enslavement and famine made it far worse."],["We know exactly how many people lived in the Americas in 1492.","Estimates range widely. A 2019 study gives about 60 million, with a middle range of about 45–78 million."],["Chili peppers and tomatoes are “traditional” only in the Americas.","They became central to cuisines across Asia, Africa and Europe after 1492."],["Nobody objected at the time.","Las Casas and others protested, and the Spanish crown passed the New Laws of 1542, though colonists resisted them."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["columbian-exchange","encomienda","mita","virgin-soil-epidemic"]}
    ]}
   ],
   try:[
    {id:"e2u11-l2-x1", after:2, type:"sort", q:"Where did each of these first come from, before 1492?", buckets:["The Americas","Afro-Eurasia"], items:[
      {t:"Potatoes", b:0, why:"Potatoes were first grown in the Andes of South America."},
      {t:"Cassava", b:0, why:"Cassava came from South America and later became a staple food in Africa."},
      {t:"Cacao", b:0, why:"Cacao, the source of chocolate, was grown in Mesoamerica."},
      {t:"Sugarcane", b:1, why:"Sugarcane came from Asia and was brought to the Americas, where it was grown by enslaved people."},
      {t:"Horses", b:1, why:"Horses had died out in the Americas thousands of years earlier. Europeans brought them back."},
      {t:"Smallpox", b:1, why:"Smallpox had spread in Afro-Eurasia for centuries. It was unknown in the Americas."}
    ]},
    {id:"e2u11-l2-x2", after:3, type:"number", q:"Suppose a region had 2.5 million people in 1520 and lost 90 percent of them by 1600. How many people were left? Give your answer in millions.", answer:0.25, tol:0.01, unit:"million", why:"90% of 2.5 million is 0.9 × 2.5 = 2.25 million. Subtract: 2.5 − 2.25 = 0.25 million, or 250,000 people.", wrongs:[{v:2.25, tol:0.01, why:"2.25 million is the number who died (90%), not the number left. Subtract it from 2.5 million."},{v:2.4, tol:0.01, why:"It looks as if you took away 0.1 million. A 90% fall removes 0.9 × 2.5 = 2.25 million."},{v:0.9, tol:0.01, why:"0.9 is the share lost, not a number of people. Multiply 2.5 by 0.1 to find the 10% that remained."}]},
    {id:"e2u11-l2-x3", after:4, type:"mcq", q:"Which statement about the fall in population in the Americas fits this lesson best?", options:[
      {t:"It happened only because of disease, so no person or government was responsible.", why:"Disease killed most victims, but conquest, forced labor and enslavement by named actors made it far worse."},
      {t:"Epidemics caused most deaths, and conquest made them far worse.", ok:true, why:"Right. Historians now stress that disease and human actions worked together."},
      {t:"Historians agree on an exact figure of 75 million deaths.", why:"There is no agreed exact figure. Estimates of the population in 1492 alone range widely."},
      {t:"The population grew after 1492 because new animals arrived.", why:"New animals did arrive, but the population fell by about 90% in the following century."}
    ]},
    {id:"e2u11-l2-x4", after:4, type:"match", q:"Match each person or institution with what the record shows they did.", pairs:[
      ["Hernán Cortés","Led the Spanish conquest of Tenochtitlan, with Indigenous allies, in 1521","Cortés’s forces, including tens of thousands of Tlaxcalan and other allies, took the Mexica capital."],
      ["Francisco Pizarro","Captured the Inca ruler Atahualpa in 1532","Pizarro’s forces seized Atahualpa and later killed him."],
      ["The encomienda","Gave colonists the labor of Indigenous communities","In law it came with duties of protection; in practice it often meant forced labor."],
      ["Bartolomé de las Casas","Wrote a book in 1552 condemning Spanish cruelty","He had held an encomienda himself before he became a critic."],
      ["Spanish colonial officials in Peru","Forced Indigenous men to work in the Potosí mines under the mita","They adapted an older Andean labor system to supply the silver mines."]
    ]},
    {id:"e2u11-l2-x5", after:5, type:"mcq", q:"Why do some historians, such as David Jones, criticize the idea of “virgin soil epidemics”?", options:[
      {t:"Because they think European diseases never reached the Americas", why:"No historian argues this. The disagreement is about what else made the epidemics so deadly."},
      {t:"Because it can hide the role of war, slavery and hunger", ok:true, why:"Right. They argue that social conditions created by conquest made people far more likely to die."},
      {t:"Because they think the population of the Americas was very small", why:"The critique is about causes, not about the size of the population."},
      {t:"Because smallpox was first found in the Americas", why:"Smallpox came from Afro-Eurasia. The critique is about how its effects are explained."}
    ]},
    {id:"e2u11-l2-x6", after:7, type:"explain", q:"Rewrite this sentence so that it is accurate and names who was responsible: “After 1492, many Indigenous people died of disease.” Then explain in one or two sentences why your version is better.", size:"3–4 sentences", model:"After 1492, the Indigenous population of the Americas fell by about 90 percent within a century. It had been an estimated 45 to 78 million people. Epidemics caused most deaths. But war, forced labor and enslavement by Spanish conquerors, colonists and crown officials made them far deadlier. This version is better because it gives the scale as a range with a source. It also names the actors and policies, instead of treating the deaths as a natural accident.", points:["Gives the scale as a range, not one exact number","Names actors (for example the Spanish crown, conquistadors or colonists)","Names policies such as forced labor or enslavement","Explains that the vague sentence hides responsibility"]}
   ],
   apply:{
    intro:"These tasks use public sources and your own kitchen. Nothing needs to be bought.",
    tasks:[
     {t:"Trace the Columbian Exchange in one meal", how:[
       "Choose one meal you know well, from any cuisine.",
       "List each main ingredient.",
       "Look up where each one was first grown. Use an encyclopedia or the website of a botanical garden.",
       "Mark each one as from the Americas, from Afro-Eurasia, or unsure."
     ], write:"Meal… ingredient: first grown in… Americas or Afro-Eurasia… What surprised me…"},
     {t:"Check how one source explains the population collapse", how:[
       "Find one museum, encyclopedia or textbook page about the conquest of Mexico or Peru. A page about Hispaniola after 1492 also works.",
       "Note any population figure it gives. Does it give a range and a source?",
       "Note whether it explains the deaths only by disease, or also names conquest, forced labor and enslavement.",
       "Note whether it names the people and institutions responsible."
     ], write:"Source… figure given… range? source? … causes named… actors named… How I would improve one sentence…"}
    ],
    proof:"A meal traced to where its foods first grew. Notes on how one source explains the fall in population, with one sentence you improved."
   },
   read:[
    {book:"owh2", where:"Chapter 5 “Foundations of the Atlantic World”, section 5.2 “Crossing the Atlantic”, and Chapter 6, section 6.1 “European Colonization in the Americas”", note:"Read it after this lesson. It describes the Columbian Exchange and Spanish rule in the Americas, with primary sources such as Las Casas."}
   ],
   sources:[{t:"Koch, A., Brierley, C., Maslin, M. M. and Lewis, S. L. (2019), Earth System Impacts of the European Arrival and Great Dying in the Americas after 1492, Quaternary Science Reviews 207: 13–36", url:"https://doi.org/10.1016/j.quascirev.2018.12.004"},{t:"Jones, D. S. (2003), Virgin Soils Revisited, William and Mary Quarterly 60(4): 703–742 (reprint)", url:"https://historycooperative.org/?p=47766"},{t:"McCaa, R. (1995), Spanish and Nahuatl Views on Smallpox and Demographic Catastrophe in Mexico, Journal of Interdisciplinary History 25(3): 397–431 (author’s version)", url:"https://users.pop.umn.edu/~rmccaa/vircatas/"},{t:"Crosby, A. W. (2003), The Columbian Exchange: Biological and Cultural Consequences of 1492, 30th anniversary ed., Praeger (first published 1972), ch. 5", url:"https://warwick.ac.uk/fac/arts/history/research/centres/foodhistory/the_columbian_exchange_biological_and_cultural_con..._----_5_new_world_foods_and_old_world_demography_.pdf"},{t:"Dell, M. (2010), The Persistent Effects of Peru’s Mining Mita, Econometrica 78(6): 1863–1903", url:"https://doi.org/10.3982/ECTA8121"},{t:"Madley, B. (2015), Reexamining the American Genocide Debate: Meaning, Historiography, and New Methods, American Historical Review 120(1): 98–139", url:"https://doi.org/10.1093/ahr/120.1.98"},{t:"Getty (2023), A Rare 500-Year-Old Manuscript Gets a Second Life Online (Digital Florentine Codex)", url:"https://www.getty.edu/news/a-rare-500-year-old-manuscript-gets-a-second-life-online"},{t:"UNESCO World Heritage Centre, City of Potosí", url:"https://whc.unesco.org/en/list/420/"},{t:"OpenStax (2022), World History Volume 2, 6.1 European Colonization in the Americas", url:"https://openstax.org/books/world-history-volume-2/pages/6-1-european-colonization-in-the-americas"}]
  },
  /* ===================== LESSON 3 · Early modern empires ===================== */
  {id:"e2u11-l3", title:"Empires of the early modern world, and the silver that linked them", minutes:85,
   hook:{q:"In the late 1500s, much of the silver mined in Spanish-ruled Peru and Mexico ended up in one country far away. Which one?", options:["England","China","Egypt","Russia"], answer:1, reveal:"**China.** The Ming government collected taxes in silver, and China’s huge economy needed more of it than it produced. Silver from the Americas reached China across the Pacific through Manila, and also through Europe and India. Japan’s mines sent silver to China too. This lesson compares the great empires of the period and follows the silver that connected them."},
   goals:[
     "Compare the Ottoman, Safavid, Mughal, Ming and Qing, Tokugawa, Spanish and Portuguese states. Say how they rose and how they kept power",
     "Explain the term “gunpowder empires” and why historians debate it",
     "Describe how trading companies such as the Dutch and English East India Companies combined trade and force, with examples of who did what",
     "Explain how silver from the Americas and Japan tied the world’s trade together after 1571"
   ],
   learn:[
    {h:"An English envoy at the Mughal court", body:[
      {lead:"In 1616, an English diplomat, Sir Thomas Roe, stood before the Mughal emperor Jahangir in northern India."},
      "King James I of England had sent him for the English East India Company. The company wanted a treaty to protect its traders in Mughal ports such as Surat.",
      "Roe spent about three years with the emperor’s court.",
      "Roe never got the treaty he wanted. Jahangir gave the company no major trading privileges, though the visit began a lasting relationship.",
      "In 1616 the English came to ask favors of one of the richest states on Earth. About 140 years later, the same company conquered Bengal. This lesson looks at the empires of the time, and at the trade and silver that linked them."
    ]},
    {h:"A world of empires", body:[
      {lead:"Around 1600, most of the world’s people lived under large empires. Most of the biggest and richest were in Asia."},
      "Unit 10 showed how early [[empire|empires]] held together through roads, taxes, armies, religion and law. The empires of 1450–1750 used the same tools, plus two new ones: gunpowder weapons and long-distance sea trade.",
      {table:[["Empire","Main years","Center"],["Ottoman","about 1300–1922","Istanbul (from 1453)"],["Safavid","1501–1736","Iran (Isfahan from 1598)"],["Mughal","1526–1857","Northern India"],["Ming, then Qing","1368–1644, 1644–1912","China"],["Tokugawa shogunate","1603–1868","Japan (Edo)"],["Spanish and Portuguese","1400s–1800s","Iberia, with colonies overseas"]]},
      "In 1974 the historian Marshall Hodgson grouped the Ottoman, Safavid and Mughal states as **[[gunpowder-empires]]**. He meant that cannons and handguns helped them build large, centralized states. Many historians now think the label explains too little. Gunpowder spread to many states, including Ming China, the Saadian rulers of Morocco and the European monarchies. Taxes, religion, marriage alliances and skilled officials mattered at least as much.",
      {h:"Your turn 1"},
      "As you read the next three parts, note one way each empire kept control: by force, by religion, by officials and taxes, or by bargaining with local leaders. You will compare your notes in the misconceptions part."
    ]},
    {h:"The Ottoman, Safavid and Mughal empires", body:[
      "The **Ottoman Empire** grew from a small Turkic-speaking state in Anatolia. In 1453 Sultan Mehmed II captured Constantinople, the Byzantine capital, which became Istanbul. Under Suleiman I (ruled 1520–1566) the empire stretched from Hungary to Iraq and along North Africa. Ottoman armies besieged Vienna in 1529.",
      "The Ottomans found elite soldiers and officials through the [[devshirme]]. Under this system, officials took boys from Christian families in the Balkans. They converted them to Islam and trained them for the army, such as the Janissary foot soldiers, or for government. Families had no choice. Some recruits rose to the highest offices. Christian and Jewish communities ran many of their own affairs under their own leaders. This was later called the [[millet-system|millet system]].",
      "The **Safavid** dynasty took power in Iran in 1501 under Shah Ismail I. Ismail made Twelver Shi’a Islam the state religion, and Safavid rulers pressed people to convert, sometimes by force. This made Iran’s religious identity different from its Sunni neighbors, the Ottomans and the Uzbeks. Shah Abbas I (ruled 1588–1629) moved the capital to Isfahan and rebuilt it with famous mosques and squares.",
      "The **Mughal** Empire began when Babur, a ruler from Central Asia, won the Battle of Panipat in 1526. His grandson Akbar (ruled 1556–1605) built a strong state of salaried officials ranked by grade. Akbar married into Hindu ruling families and in 1564 abolished the jizya, a tax on non-Muslims. Textbooks give different years for this step, from 1564 to 1579, because the sources from Akbar’s reign describe it differently. A later emperor, Aurangzeb, brought the tax back in 1679. Mughal India was one of the richest places on Earth, and its cotton cloth was sold across Asia, Africa and Europe."
    ]},
    {h:"China and Japan", body:[
      "The Ming dynasty, which sent Zheng He’s fleets (lesson 1), ruled China until 1644. That year, rebels took Beijing, and the Manchus, a people from the northeast, seized power and founded the **Qing** dynasty. The Qing roughly doubled the territory ruled from Beijing through wars in Inner Asia. In the 1750s, the Qianlong emperor ordered his armies to destroy the Dzungar state and its people in the west. Qing troops killed a large share of the Dzungars, and disease and famine killed many of the rest. Many historians call this a genocide. In *The Cambridge World History of Genocide* (2023), the historian David Brophy describes how the Qianlong emperor ordered his commanders to exterminate the Dzungars who had fled or still resisted. China’s population more than doubled between 1650 and 1800, reaching about 300 million.",
      "In Japan, a century of civil war ended when Tokugawa Ieyasu won the Battle of Sekigahara in 1600. In 1603 he became shogun, the military ruler who governed in the emperor’s name. The [[tokugawa-shogunate|Tokugawa shogunate]] ruled until 1868.",
      "The Tokugawa government banned Christianity. Under the third shogun, Iemitsu, it expelled Portuguese traders in 1639. Dutch traders had to stay on the small island of Dejima in Nagasaki harbor. Later writers called this policy *sakoku*, “closed country”. Many historians now question that phrase. Japan kept trading with Chinese and Dutch merchants at Nagasaki. It traded with Korea through the island of Tsushima, and with the Ryukyu Kingdom through the Satsuma domain. It also traded with the Ainu people in the north. Trade was controlled, not ended."
    ]},
    {h:"Iberian empires and trading companies", body:[
      "Spain built a land empire in the Americas (lesson 2) and in 1571 founded Manila as the capital of its rule in the Philippines. Portugal built a chain of fortified trading posts: Goa in India (1510), Malacca (1511) and Macau in China (from 1557). In the 1500s Portugal also began to colonize Brazil, where its sugar plantations came to depend on enslaved Africans (lesson 4).",
      "Around 1600, Dutch and English merchants formed new kinds of business: the English East India Company (1600) and the Dutch East India Company, or VOC (1602). Each was a [[joint-stock-company|joint-stock company]], owned by many investors who shared profits and risks. Their governments gave them powers that we usually think belong to states: to build forts, keep armies, make treaties and wage war.",
      "These companies used those powers. In 1621 the VOC’s governor-general, Jan Pieterszoon Coen, led the conquest of the Banda Islands in present-day Indonesia, the world’s only source of nutmeg at the time. VOC forces killed, enslaved or drove out most of the islands’ people. The company then ran nutmeg plantations with enslaved workers. Historians writing in *The Cambridge World History of Genocide* describe these events as genocide. The English company later conquered much of India, starting with Bengal after the Battle of Plassey in 1757. Lesson 11 returns to company rule.",
      "Compare this with the opening scene. In 1616 the company’s envoy had to ask the Mughal emperor for permission to trade. By 1757 it had an army strong enough to defeat the ruler of Bengal.",
      {key:"A trading company with its own army could be both a business and a conquering power. Its shareholders received the profits."}
    ]},
    {h:"Silver: the metal that linked the world", body:[
      "In 1545, Spanish colonists began mining silver at Potosí, in the Andes of present-day Bolivia. With mines in Mexico, it made Spain’s colonies the world’s largest source of silver. Lesson 2 described the forced Indigenous labor behind it.",
      "Why did so much of it go to China? In the 1500s the Ming government began collecting more and more taxes in silver instead of in grain or labor. China’s economy was huge, and its demand for silver raised the metal’s value there. Merchants could buy silver cheaply in the Americas and exchange it for Chinese silk and porcelain, which sold for high prices in Europe and the Americas.",
      "In 1571, Spain founded Manila. From then until 1815, Spanish ships called [[manila-galleon|Manila galleons]] crossed the Pacific between Acapulco in Mexico and Manila. Chinese merchants met them in Manila. In 1995 the historians Dennis Flynn and Arturo Giráldez argued that world trade began in 1571. For the first time, all the continents where people lived were linked by steady, direct trade.",
      {fig:'<svg viewBox="0 0 340 320"><defs><marker id="e2u11-l3-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="10" y="10" width="150" height="56" rx="8" stroke-width="2"/><text x="85" y="34" text-anchor="middle">Potosí and Mexico</text><text class="s" x="85" y="54" text-anchor="middle">silver mined</text><rect class="d-soft" x="180" y="10" width="150" height="56" rx="8" stroke-width="2"/><text x="255" y="34" text-anchor="middle">Seville, Europe</text><text class="s" x="255" y="54" text-anchor="middle">silver arrives</text><rect class="d-lup" x="10" y="132" width="150" height="56" rx="8" stroke-width="2"/><text x="85" y="156" text-anchor="middle">Manila</text><text class="s" x="85" y="176" text-anchor="middle">from 1571</text><rect class="d-soft" x="180" y="132" width="150" height="56" rx="8" stroke-width="2"/><text x="255" y="156" text-anchor="middle">India, Middle East</text><text class="s" x="255" y="176" text-anchor="middle">trade routes</text><rect class="d-gold" x="70" y="250" width="200" height="60" rx="10" stroke-width="2"/><text x="170" y="276" text-anchor="middle">China</text><text class="s" x="170" y="296" text-anchor="middle">taxes paid in silver</text><path class="d-ink" d="M162 38 L176 38" stroke-width="2" marker-end="url(#e2u11-l3-ar)"/><path class="d-ink" d="M85 68 L85 128" stroke-width="2" marker-end="url(#e2u11-l3-ar)"/><path class="d-ink" d="M255 68 L255 128" stroke-width="2" marker-end="url(#e2u11-l3-ar)"/><path class="d-ink" d="M100 190 L140 246" stroke-width="2" marker-end="url(#e2u11-l3-ar)"/><path class="d-ink" d="M240 190 L200 246" stroke-width="2" marker-end="url(#e2u11-l3-ar)"/><text class="s" x="96" y="104">galleons</text><text class="s" x="96" y="118">via Acapulco</text></svg>', alt:"A flow diagram of silver. Silver mined at Potosí and in Mexico goes two ways. One arrow goes to Seville in Europe, then on through India and the Middle East. Another goes by galleon via Acapulco to Manila, from 1571. Both routes end in China, where taxes were paid in silver.", cap:"Two main routes carried American silver to China. Japanese silver also flowed there."},
      {ex:"Question: why would a merchant carry silver halfway around the world?\n\n1. Compare prices. Silver was cheap where it was mined and valuable in China, where demand was high.\n2. Compare goods. Chinese silk and porcelain were expensive in Europe and the Americas.\n3. Put it together. A merchant who bought silver in the Americas, traded it for silk in Manila and sold the silk in Mexico or Europe made a profit at each step.\n\nCommon mistake: explaining the flow only from the European side. Chinese demand and Chinese tax policy drove much of it.", label:"Example: following the silver"},
      {h:"A galleon’s year"},
      {table:[["Route","Time at sea","What it carried"],["Acapulco → Manila (west)","A shorter crossing, with the trade winds","Silver from the Americas, plus soldiers, missionaries and other passengers"],["Manila → Acapulco (east)","At least four months, far to the north across the Pacific","Chinese silk and porcelain, spices and other Asian goods"]]},
      "The return route was found in 1565 by the navigator Andrés de Urdaneta, who sailed north to catch westerly winds. Usually only one or two galleons sailed each year, so each one carried a huge cargo, and the loss of a ship was a disaster for Manila’s merchants."
    ]},
    {h:"Where you’ll see this: money and shares", body:[
      {table:[["What you see","Where it comes from"],["The names *yuan*, *yen* and *won*","All three currencies were first based on the Spanish silver dollar and similar coins, which circulated in East Asia because of the silver trade."],["The word *dollar*","It comes from *thaler*, a large silver coin from central Europe. English speakers also used it for the Spanish silver coin, which was the model for the first US dollar."],["Share prices on a stock app","Joint-stock companies such as the VOC sold shares to investors. VOC shares were bought and sold in Amsterdam, and it was one of the first joint-stock companies in the world."]]}
    ]},
    {h:"Common misconceptions", body:[
      "**Your turn 1, compared.** The Ottomans used officials recruited by force (devshirme) and also let religious communities run their own affairs. The Safavids used religion. The Mughals used salaried officials and marriage alliances. The Tokugawa used tight control of lords and trade. Every empire mixed several methods.",
      {table:[["Misconception","Closer to the truth"],["In 1600 Europe was the richest and most powerful part of the world.","China, Mughal India and the Ottoman Empire were among the largest and richest states."],["“Gunpowder empires” fully explains the Ottomans, Safavids and Mughals.","Guns mattered, but so did taxes, religion, officials and alliances. Many other states used guns too."],["Tokugawa Japan was completely closed to the world.","Trade was controlled and limited to certain ports and partners, not ended."],["Trading companies only traded.","The VOC and the English East India Company kept armies, fought wars and ruled territory."],["Silver flowed only to Europe.","Much American and Japanese silver ended up in China, drawn by Ming tax policy and demand."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["gunpowder-empires","devshirme","millet-system","tokugawa-shogunate","joint-stock-company","manila-galleon"]}
    ]}
   ],
   try:[
    {id:"e2u11-l3-x1", after:2, type:"match", q:"Match each empire with one fact from this lesson.", pairs:[
      ["Ottoman","Captured Constantinople in 1453","Mehmed II’s army took the city, which became Istanbul."],
      ["Safavid","Made Twelver Shi’a Islam the state religion","Shah Ismail I did this after taking power in 1501."],
      ["Mughal","Ruled by Akbar, who abolished the jizya in 1564","Akbar ruled from 1556 to 1605."],
      ["Qing","Founded by the Manchus in 1644","The Manchus took Beijing after rebels toppled the Ming."],
      ["Tokugawa","Confined Dutch traders to Dejima","Trade with the Dutch continued, but only on that small island in Nagasaki."]
    ]},
    {id:"e2u11-l3-x2", after:2, type:"mcq", q:"Why do many historians now find the label “gunpowder empires” too narrow?", options:[
      {t:"Because these empires never used guns", why:"They did use guns, often very effectively. The question is whether guns explain enough."},
      {t:"Because many states used guns, and taxes and religion mattered too", ok:true, why:"Right. Guns alone cannot explain why these three states grew strong while others did not."},
      {t:"Because the term was invented by the Ottomans to praise themselves", why:"The term comes from 20th-century historians, not from the Ottomans."},
      {t:"Because gunpowder was invented in Europe", why:"Gunpowder was invented in China and spread west."}
    ]},
    {id:"e2u11-l3-x3", after:3, type:"spot", q:"A travel guide says this about Tokugawa Japan. Tap the parts that are inaccurate.", ask:"inaccurate", parts:[
      {t:"In 1603 Tokugawa Ieyasu became shogun.", flag:false, why:"This is correct."},
      " ",
      {t:"For more than 200 years, Japan had no contact at all with other countries.", flag:true, why:"Japan traded with Chinese and Dutch merchants at Nagasaki, with Korea and with the Ryukyu Kingdom."},
      " ",
      {t:"Dutch traders were allowed to stay on the island of Dejima.", flag:false, why:"This is correct."},
      " ",
      {t:"Christianity was banned.", flag:false, why:"This is correct."},
      " ",
      {t:"No foreign goods entered the country until 1868.", flag:true, why:"Foreign goods, including Chinese silk and books, entered through the controlled ports."}
    ]},
    {id:"e2u11-l3-x4", after:4, type:"mcq", q:"What made the VOC and the English East India Company different from an ordinary trading business?", options:[
      {t:"They sold only goods made in their home countries, such as English wool and Dutch cheese.", why:"They mostly bought Asian goods, such as spices, tea and cloth, and sold them in Europe."},
      {t:"They were owned by a single family.", why:"They were joint-stock companies with many investors."},
      {t:"They could keep armies and wage war.", ok:true, why:"Right. They acted like states, as the VOC’s conquest of the Banda Islands in 1621 shows."},
      {t:"They refused to trade with China.", why:"Both companies traded with China, especially for tea, silk and porcelain."}
    ]},
    {id:"e2u11-l3-x5", after:5, type:"order", q:"Put the steps in the silver trade via Manila in order.", items:[
      {t:"Silver is mined at Potosí or in Mexico, much of it by forced Indigenous labor", why:"The chain starts at the mines."},
      {t:"A Manila galleon carries the silver from Acapulco across the Pacific", why:"From 1571 these ships linked Mexico and the Philippines."},
      {t:"Chinese merchants in Manila exchange silk and porcelain for the silver", why:"Manila was the meeting point."},
      {t:"The silver enters China, where taxes are paid in silver", why:"Chinese demand drew the silver in."},
      {t:"The galleon returns to Mexico with Chinese silk to sell in the Americas and Europe", why:"The return trip carried Asian goods east across the Pacific."}
    ]},
    {id:"e2u11-l3-x6", after:7, type:"explain", q:"Flynn and Giráldez argued that world trade began in 1571. Explain what happened in that year and why it could count as a starting point.", size:"3–4 sentences", model:"In 1571 Spain founded Manila in the Philippines. From then on, galleons carried American silver across the Pacific from Acapulco to Manila, where Chinese merchants traded silk and porcelain for it. Together with the Atlantic and Indian Ocean routes, this meant that all the inhabited continents were linked by continuous, direct trade for the first time. Chinese demand for silver, driven by Ming taxes paid in silver, kept the whole system running.", points:["Names the founding of Manila in 1571","Describes the Pacific galleon trade between Acapulco and Manila","Explains that all inhabited continents were now linked","Mentions Chinese demand for silver"]}
   ],
   apply:{
    intro:"These tasks use free museum and library websites.",
    tasks:[
     {t:"Study one object from an early modern empire", how:[
       "Search a large museum’s online collection for an object made between 1500 and 1750 in the Ottoman, Safavid, Mughal, Qing or Tokugawa states. Examples: a ceramic tile, a painting, a coin or a textile.",
       "Note what the museum says about who made it, when, where and for whom.",
       "Note how the object reached the museum, if the page says. Was it bought, given or taken?",
       "Write one question the museum page does not answer."
     ], write:"Object… made by… when… where… for whom… how it reached the museum… my question…"},
     {t:"Find a trace of the silver trade", how:[
       "Search an online coin collection or a museum page for a Spanish silver “piece of eight” (peso de ocho reales).",
       "Note where it was minted and when.",
       "Look for any sign that it traveled to Asia, such as Chinese merchants’ marks, called chop marks."
     ], write:"Coin… minted at… year… evidence of travel… what this shows about the silver trade…"}
    ],
    proof:"Notes on one object from an early empire, including how it reached the museum. Notes on one Spanish silver coin and its journey."
   },
   read:[
    {book:"owh2", where:"Chapter 2 “Exchange in East Asia and the Indian Ocean”, sections 2.1 “India and International Connections” and 2.3 “Exchange in East Asia”, and Chapter 4 “The Islamic World”, sections 4.2 “The Ottoman Empire” and 4.3 “The Safavid Empire”", note:"Read it after this lesson. One correction: section 2.3 says Ieyasu banned the Portuguese in 1639. The ban came under the third shogun, Iemitsu; Ieyasu died in 1616."},
    {book:"owh2", where:"Chapter 6, section 6.2 “The Rise of a Global Economy”", note:"The trading companies and the silver trade."}
   ],
   sources:[{t:"Flynn, D. O. and Giráldez, A. (1995), Born with a “Silver Spoon”: The Origin of World Trade in 1571, Journal of World History 6(2): 201–221 (reprinted in Metals and Monies in an Emerging Global Economy, Routledge)", url:"https://www.taylorfrancis.com/chapters/edit/10.4324/9781315249094-13/born-silver-spoon-origin-world-trade-1571-dennis-flynn-arturo-gir%C3%A1ldez"},{t:"Dhont, F. (2023), Genocide in the Spice Islands: The Dutch East India Company and the Destruction of the Banda Archipelago Civilisation in 1621, in The Cambridge World History of Genocide, vol. 2, Cambridge University Press", url:"https://doi.org/10.1017/9781108765480.009"},{t:"Brophy, D. (2023), The Qing Extermination of the Zünghars: An Early Modern Genocide?, in The Cambridge World History of Genocide, vol. 2, Cambridge University Press", url:"https://doi.org/10.1017/9781108765480.013"},{t:"Gelderblom, O., de Jong, A. and Jonker, J. (2013), The Formative Years of the Modern Corporation: The Dutch East India Company VOC, 1602–1623, Journal of Economic History 73(4): 1050–1076", url:"https://doi.org/10.1017/S0022050713000879"},{t:"Mishra, R. (2014), Diplomacy at the Edge: Split Interests in the Roe Embassy to the Mughal Court, Journal of British Studies 53(1): 5–28", url:"https://doi.org/10.1017/jbr.2013.208"},{t:"Buchanan, B. J. (2012), review of D. Streusand, Islamic Gunpowder Empires: Ottomans, Safavids, and Mughals, Technology and Culture 53(4): 923–925", url:"https://doi.org/10.1353/tech.2012.0147"},{t:"Association for Asian Studies, Education About Asia: Japan and the World, 1450–1770: Was Japan a Closed Country?", url:"https://www.asianstudies.org/eaa/japan-and-the-world-1450-1770-was-japan-a-closed-country/"},{t:"NOAA Physical Sciences Laboratory: Manila galleon logbooks and Pacific climate", url:"https://psl.noaa.gov/spotlight/12012001/"},{t:"OpenStax (2022), World History Volume 2, 4.2 The Ottoman Empire, 4.3 The Safavid Empire and 2.1 India and International Connections", url:"https://openstax.org/books/world-history-volume-2/pages/4-2-the-ottoman-empire"}]
  },
  /* ===================== LESSON 4 · The Atlantic slave trade ===================== */
  {id:"e2u11-l4", title:"The Atlantic slave trade: scale, systems and human cost", minutes:90,
   hook:{q:"From 1501 to 1866, about 10.7 million enslaved Africans arrived alive in the Americas. Which region received the most?", options:["The United States","Brazil","Mexico","Canada"], answer:1, reveal:"**Brazil**, with about 4.8 million people, nearly half of all those who arrived. The mainland of North America, later the United States, received about 388,000, under 4 percent. The figures come from the Trans-Atlantic Slave Trade Database (SlaveVoyages). This lesson explains who ran the trade, how large it was, and what it meant for the people forced into it."},
   goals:[
     "Explain how the Atlantic slave trade differed from earlier forms of slavery and slave trading",
     "Give the scale of the trade from the SlaveVoyages database, with dates, destinations and the range for deaths at sea",
     "Name the states, companies and merchants that ran the trade. Describe the role of African rulers and merchants accurately",
     "Describe what enslaved people lived through, from capture to plantation, with facts and no graphic detail"
   ],
   learn:[
    {h:"Taken from home: Olaudah Equiano’s account", body:[
      {lead:"In his autobiography, published in London in 1789, Olaudah Equiano described the day his childhood ended."},
      "He wrote that he was born in Essaka, an Igbo village in today’s southeastern Nigeria. When he was about eleven, kidnappers seized him and his sister while the two children were alone in the family compound.",
      "The kidnappers soon separated the two children. Equiano was sold several times on a journey of months to the coast. There he was put on a European slave ship.",
      "He survived the crossing to Barbados and was later sold to a British naval officer. He bought his own freedom in 1766 and became a leading campaigner against the trade (lesson 5).",
      "The historian Vincent Carretta found a baptism record and a navy record that give Equiano’s birthplace as Carolina, so some scholars question whether he was born in Africa. Others argue that his account fits what is known of Igbo life. Either way, his book gave British readers an account of the trade from the side of the people it was done to.",
      "This lesson gives the numbers of the Atlantic slave trade. Behind each number was a person like Equiano."
    ]},
    {h:"Slavery before the Atlantic trade", body:[
      {lead:"Slavery existed in many societies long before 1500. The Atlantic system was different in scale, in law and in its link to race."},
      "Ancient Rome, China, the Islamic world, many African states and many societies in the Americas all held enslaved people. Two large slave trades were already old when Portuguese ships reached West Africa. One crossed the Sahara to North Africa and the Middle East. Another crossed the Indian Ocean from East Africa. Historians’ estimates for these trades vary widely, partly because records are scarce.",
      "The [[transatlantic-slave-trade|transatlantic slave trade]] grew out of this world but changed it in three ways:",
      {list:[
        "**Scale.** Over about 350 years, more than 12 million people were forced onto ships.",
        "**[[chattel-slavery|Chattel slavery]].** In the colonies of the Americas, the law treated enslaved people as property that could be bought, sold and inherited. Their children were born enslaved.",
        "**Race.** Colonial laws tied slavery to African descent. Over time, ideas of white and Black as fixed races were used to justify the system. These ideas outlived slavery itself."
      ]},
      {h:"Your turn 1"},
      "Before you read the numbers, guess: what share of the people forced onto slave ships went to North America? Write your guess as a percentage. You will check it in the third part."
    ]},
    {h:"Who ran the trade", body:[
      "The trade was organized by states and businesses, and the record names them.",
      {list:[
        "**Portugal**, its crown and merchants, began shipping African captives to Europe in the 1440s, and later carried the most people across the Atlantic. Ships under the flag of Portugal and, after independence, Brazil carried about 5.8 million people, almost half the total.",
        "**Spain** bought enslaved people for its colonies through the **[[asiento]]**, a contract that gave a company or a foreign state the right to supply them.",
        "**Britain** was the largest carrier in the 1700s. The Royal African Company got its charter in 1672. The king’s brother, the Duke of York, led it at first. For its first decades it held a monopoly on English trade with West Africa. Later, merchants in Liverpool, Bristol and London ran most voyages.",
        "**France**, the **Netherlands** and **Denmark** also ran many voyages. So did merchants in the **United States** and in Spanish **Cuba**. In the Netherlands, the Dutch West India Company and private merchants took part."
      ]},
      "Europeans rarely captured people inland themselves. They bought captives at the coast from African rulers and merchants, who took them in wars and raids or through courts and debts. Some states, such as Dahomey and the Asante kingdom, grew powerful partly from this trade. Others objected. In 1526, King Afonso I of Kongo wrote to the king of Portugal to complain that Portuguese traders, helped by some of his own people, were seizing his free subjects. He asked that his officials check every captive, to make sure that no free Kongolese person was sold.",
      {key:"Responsibility lay with the people who ran and profited from the system: European and American states, companies, merchants and planters, and the African rulers and merchants who sold captives. It does not lie with whole peoples."},
      "European and American demand for labor drove the system. Planters in the Americas wanted workers for sugar, tobacco, rice, coffee and later cotton. Colonial laws, navies and courts protected the trade for centuries."
    ]},
    {h:"How large was it? The SlaveVoyages database", body:[
      "The [Trans-Atlantic Slave Trade Database](https://www.slavevoyages.org/) brings together records of more than 36,000 voyages, built by historians over decades. From these records, its estimates for 1501 to 1866 are:",
      {table:[["Measure","Estimate"],["People forced onto ships in Africa","About 12.5 million"],["People who arrived alive in the Americas","About 10.7 million"],["Arrived in Brazil","About 4.8 million (nearly half)"],["Arrived in mainland North America","About 388,000 (under 4%)"]]},
      "Most of the rest went to the Caribbean, where British, French, Dutch, Danish and Spanish colonies grew sugar. Others went to Spanish South and Central America.",
      "**Answer to Your turn 1.** Many people guess a large share, because the United States is often at the center of popular stories. In fact, under 4 percent of those who arrived went there.",
      {ex:"Task: what share of the people forced onto ships did not arrive alive?\n\n1. Find the difference: 12.5 million − 10.7 million = 1.8 million.\n2. Divide by the number who embarked: 1.8 ÷ 12.5 = 0.144.\n3. Convert to a percentage: about 14 percent, or about 1 person in 7.\n\nCaution: published estimates of deaths during the crossing range from about 1.5 million (the US National Endowment for the Humanities, summarizing the database) to about 2 million (OpenStax). Give the figure as a range, with its source. Many more people died before the ships left, during capture and in coastal prisons. Those deaths are not in these numbers.", label:"Example: reading the database"},
      {warn:"These figures are estimates. They count only the Atlantic crossing. Deaths during capture, marches to the coast and the first years on plantations were also very high, and records for them are poor."}
    ]},
    {h:"The routes: triangles and direct lines", body:[
      "Textbooks often describe a [[triangular-trade|triangular trade]]. Ships left Europe with cloth, guns, metal goods and alcohol. On the African coast, traders exchanged these goods for captives. Ships then crossed the Atlantic, a voyage called the [[middle-passage|Middle Passage]]. In the Americas, captains sold the survivors and loaded sugar, tobacco or cotton for the voyage back to Europe.",
      {fig:'<svg viewBox="0 0 340 320"><defs><marker id="e2u11-l4-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-soft" x="110" y="10" width="120" height="50" rx="8" stroke-width="2"/><text x="170" y="40" text-anchor="middle">Europe</text><rect class="d-sage" x="10" y="196" width="130" height="50" rx="8" stroke-width="2"/><text x="75" y="226" text-anchor="middle">The Americas</text><rect class="d-gold" x="200" y="196" width="130" height="50" rx="8" stroke-width="2"/><text x="265" y="226" text-anchor="middle">West Africa</text><path class="d-ink" d="M210 62 L258 190" stroke-width="2" marker-end="url(#e2u11-l4-ar)"/><path class="d-rose" d="M198 221 L146 221" stroke-width="3" marker-end="url(#e2u11-l4-ar)"/><path class="d-ink" d="M80 192 L128 66" stroke-width="2" marker-end="url(#e2u11-l4-ar)"/><text class="s" x="246" y="112">cloth, guns,</text><text class="s" x="246" y="128">metal goods</text><text class="s" x="12" y="112">sugar, tobacco,</text><text class="s" x="12" y="128">cotton</text><text class="s" x="170" y="270" text-anchor="middle">Middle Passage: enslaved people</text><text class="s" x="170" y="300" text-anchor="middle">Also direct routes: Brazil ↔ Angola</text></svg>', alt:"A triangle of arrows. Europe to West Africa: cloth, guns, metal goods. West Africa to the Americas, a thick arrow marked Middle Passage: enslaved people. The Americas to Europe: sugar, tobacco, cotton. A note says there were also direct routes between Brazil and Angola.", cap:"The “triangular trade” model. Many voyages, especially to Brazil, went directly between the Americas and Africa."},
      "The triangle is a simplification. Much of the trade to Brazil ran directly between Brazilian ports, such as Rio de Janeiro and Salvador, and Angola or the Bight of Benin. Ships carried Brazilian tobacco and rum to Africa and returned with captives. Historians call this the South Atlantic system.",
      "Profits flowed to many places. They went to shipowners, merchants, insurers and bankers in European cities, to planters in the Americas, and to the governments that taxed sugar and tobacco. Historians still debate how much these profits contributed to Europe’s later industrial growth (lesson 8)."
    ]},
    {h:"What enslaved people lived through", body:[
      "Behind every number is a person with a name, a family and a home. Most names are lost, because traders recorded people as cargo. The voyage records that survive rarely give a name at all.",
      {ol:[
        "**Capture.** People were seized in wars, raids or kidnappings, or sentenced by courts. Many were marched for weeks to the coast.",
        "**Coastal prisons.** Captives waited, sometimes for months, in forts such as Elmina and Cape Coast in present-day Ghana. Both are now UNESCO World Heritage sites.",
        "**The Middle Passage.** Crossings took from several weeks to a few months. Ships were crowded, and disease spread fast. Olaudah Equiano, who wrote about his own capture as a child, described a ship “so crowded that each had scarcely room to turn himself” (*The Interesting Narrative*, 1789).",
        "**Sale and labor.** In the Americas, enslaved people were sold, often separated from family members. Most were forced to work on plantations, above all sugar plantations, where the work was hard and death rates were very high. Others worked in mines, in towns, at sea and in homes."
      ]},
      "Equiano’s story, from the opening scene, follows these same stages: capture, a long journey to the coast, the crossing and sale.",
      {h:"A voice from Brazil: Mahommah Gardo Baquaqua"},
      "Almost half of all captives went to Brazil, yet very few of them were ever able to write their own stories. One who did was Mahommah Gardo Baquaqua.",
      {table:[["When","What happened"],["1820s or about 1830","Born in Djougou, a trading town in today’s Benin, to a Muslim family. The exact year is unknown."],["About 1845","Captured, taken to the coast and shipped to Pernambuco, in northeast Brazil"],["1845–1847","Enslaved by a baker, then put to work on a trading ship from Rio de Janeiro"],["1847","His ship sails to New York. With help from local abolitionists, he escapes."],["1854","His life story is published in Detroit, written and edited from his words by the abolitionist Samuel Moore"]]},
      "Historians describe his book as the only known life story written by a person who had been enslaved in Brazil.",
      "Enslaved people were not only victims. They built families and communities under extreme limits. They kept and reshaped languages, religions, music and foods from West and Central Africa. Religions such as Candomblé in Brazil and Vodou in Haiti, and many foods and musical forms across the Americas, grew from these traditions. Lesson 5 looks at how they resisted.",
      {tip:"The SlaveVoyages site also has an African Names Database, built from records of people freed from slave ships in the 1800s. It gives some of the people back their names."}
    ]},
    {h:"Where you’ll see this: memory and data", body:[
      {table:[["Where","What it is"],["SlaveVoyages.org","The free database used in this lesson. You can search voyages, see maps and timelines, and use the African Names Database."],["Enslaved.org","A site that links records about individual enslaved people from many archives"],["March 25","The UN’s International Day of Remembrance of the Victims of Slavery and the Transatlantic Slave Trade"],["The Ark of Return","A permanent memorial at UN headquarters in New York, unveiled in 2015 and designed by the architect Rodney Leon"]]},
      "Online, numbers about the slave trade are often misquoted, for example in the claim that most captives went to the United States. You can check such claims yourself in the database."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Most enslaved Africans were taken to the United States.","About 388,000 of about 10.7 million arrived in mainland North America. Brazil and the Caribbean received far more."],["Europeans captured most people themselves.","Most captives were sold at the coast by African rulers and merchants. European and American demand, money and laws drove the system."],["The trade was a simple triangle.","Many voyages, above all to Brazil, went straight between the Americas and Africa."],["Africa as a whole sold Africans.","Particular rulers and merchants did. Others resisted. Blaming whole peoples is inaccurate."],["We know the exact death toll.","Estimates of deaths at sea range from about 1.5 to 2 million, and deaths before embarkation are poorly recorded."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["chattel-slavery","asiento","triangular-trade","middle-passage"]}
    ]}
   ],
   try:[
    {id:"e2u11-l4-x1", after:1, type:"mcq", q:"What made chattel slavery in the Americas different from many older kinds of slavery?", options:[
      {t:"Enslaved people were paid wages.", why:"Enslaved people were not paid. This is not what made the system different."},
      {t:"People were property, and their children were born enslaved.", ok:true, why:"Right. Hereditary, legal ownership linked to race was the core of the system."},
      {t:"It lasted only a few years.", why:"It lasted more than three centuries."},
      {t:"Only prisoners of war could be enslaved.", why:"People were enslaved through raids, kidnappings, courts and birth, not only war."}
    ]},
    {id:"e2u11-l4-x2", after:3, type:"number", q:"The SlaveVoyages estimates are 12.5 million people embarked and 10.7 million arrived. What percentage did not arrive alive? Round to the nearest whole number.", answer:14, tol:0.6, unit:"%", why:"12.5 − 10.7 = 1.8 million. 1.8 ÷ 12.5 = 0.144, which is about 14%.", wrongs:[{v:86, tol:1, why:"86% is the share who arrived (10.7 ÷ 12.5). The question asks for the share who did not."},{v:17, tol:0.6, why:"It looks as if you divided 1.8 by 10.7. Divide by the number who embarked, 12.5 million."},{v:18, tol:0.6, why:"1.8 is in millions. Divide it by 12.5 million, not by 10."}]},
    {id:"e2u11-l4-x3", after:3, type:"sort", q:"Sort each statement by whether it is supported by the SlaveVoyages estimates in this lesson.", buckets:["Supported","Not supported"], items:[
      {t:"Nearly half of those who arrived went to Brazil.", b:0, why:"About 4.8 million of about 10.7 million: nearly half."},
      {t:"Ships under the Portuguese or Brazilian flag carried the most people.", b:0, why:"About 5.8 million, almost half of all people embarked."},
      {t:"Most enslaved Africans went to the United States.", b:1, why:"Under 4 percent went to mainland North America."},
      {t:"The numbers include deaths during capture in Africa.", b:1, why:"The estimates count people embarked and landed. Deaths before embarkation are not included."},
      {t:"The estimates cover the years 1501 to 1866.", b:0, why:"This is the period the database estimates cover."}
    ]},
    {id:"e2u11-l4-x4", after:4, type:"spot", q:"A student wrote this summary. Tap the parts that are inaccurate or hide who was responsible.", ask:"inaccurate or hides responsibility", parts:[
      {t:"Millions of Africans ended up in the Americas.", flag:true, why:"“Ended up” hides that people were captured, sold and shipped by named actors."},
      " ",
      {t:"Portuguese, British, French, Dutch and other merchants carried them across the Atlantic.", flag:false, why:"This names the carriers accurately."},
      " ",
      {t:"African rulers and merchants sold many captives at the coast.", flag:false, why:"This is accurate and names particular actors, not whole peoples."},
      " ",
      {t:"Every voyage followed the same triangle through Europe.", flag:true, why:"Many voyages went directly between Brazil and Africa."},
      " ",
      {t:"Planters in the Americas bought them to grow sugar and tobacco.", flag:false, why:"This is accurate and names who created the demand."}
    ]},
    {id:"e2u11-l4-x5", after:5, type:"order", q:"Put the stages of an enslaved person’s journey in order.", items:[
      {t:"Captured in a war, raid or kidnapping, or sentenced by a court", why:"Enslavement began inland."},
      {t:"Marched to the coast", why:"Many walked for weeks to reach the trading ports."},
      {t:"Held in a coastal fort such as Elmina or Cape Coast", why:"Captives often waited weeks or months for a ship."},
      {t:"Forced across the Atlantic on the Middle Passage", why:"The crossing took weeks or months."},
      {t:"Sold in the Americas and forced to work, often on a plantation", why:"Sale often separated families."}
    ]},
    {id:"e2u11-l4-x6", after:7, type:"explain", q:"Someone says: “Africans sold Africans, so Europeans were not responsible.” Using this lesson, explain why this is inaccurate.", size:"3–5 sentences", model:"Some African rulers and merchants did sell captives, and historians record that. But the system existed because European and American states, companies, merchants and planters created the demand. They paid for captives, built the ships and forts, and wrote laws that made enslaved people and their children property. Portugal, Britain, France, the Netherlands and others ran the voyages and made money from them. Responsibility belongs to all who ran the trade and made money from it. Blaming “Africans” as a whole is wrong, since many African rulers and peoples resisted it.", points:["Accepts that particular African rulers and merchants sold captives","Explains that European and American demand, money and laws drove the system","Names at least one state or company that ran the voyages","Rejects blaming whole peoples"]}
   ],
   apply:{
    intro:"These tasks use the free SlaveVoyages website and museum pages. The topic is painful; take breaks when you need them.",
    tasks:[
     {t:"Explore the SlaveVoyages estimates", how:[
       "Open slavevoyages.org and find the Trans-Atlantic “Estimates” page.",
       "Choose one region of arrival, such as Brazil, Jamaica, Cuba or the Río de la Plata.",
       "Write down how many people the database estimates arrived there, and in which period most arrived.",
       "Write one question the numbers cannot answer."
     ], write:"Region… estimated arrivals… peak period… source page… a question the numbers cannot answer…"},
     {t:"Read a museum page about a slave fort", how:[
       "Find the UNESCO page for the forts and castles of Ghana, or a museum page about Elmina or Cape Coast Castle.",
       "Note who built the fort, when, and which countries controlled it over time.",
       "Note whose voices the page includes: traders, officials, enslaved people, or descendants."
     ], write:"Fort… built by… when… later controlled by… whose voices are included… whose are missing…"}
    ],
    proof:"Notes on one region’s arrivals from SlaveVoyages, with a question the data cannot answer. Notes on one fort’s history and whose voices its page includes."
   },
   read:[
    {book:"owh2", where:"Chapter 5 “Foundations of the Atlantic World”, sections 5.3 “The Mercantilist Economy” and 5.4 “The Atlantic Slave Trade”, and Chapter 3, section 3.4 “The Trans-Saharan Slave Trade”", note:"Read it after this lesson. Section 5.4 has primary sources from the trade."}
   ],
   sources:[{t:"SlaveVoyages, Trans-Atlantic Slave Trade Database: Estimates", url:"https://legacy.slavevoyages.org/assessment/estimates"},{t:"Eltis, D. (2007, reposted 2024), A Brief Overview of the Trans-Atlantic Slave Trade, SlaveVoyages", url:"https://legacy.slavevoyages.org/blog/brief-overview-trans-atlantic-slave-trade"},{t:"Pettigrew, W. A. (2013), Freedom’s Debt: The Royal African Company and the Politics of the Atlantic Slave Trade, 1672–1752, University of North Carolina Press for the Omohundro Institute", url:"https://oieahc.wm.edu/publications/books/available-titles/freedoms-debt-2/"},{t:"Shillington, K. (2019), History of Africa, 4th ed., Red Globe Press: debate on Gustavus Vassa (Olaudah Equiano), with Carretta’s and Lovejoy’s evidence", url:"https://res.cloudinary.com/bloomsbury-online-resources/raw/upload/RGP/S/shillington-history-of-africa-4e/student-zone/debates/Gustavus%20Vassa%20(Ch11).pdf?v=211118"},{t:"Horn, P. E., Summary of Biography of Mahommah G. Baquaqua (1854), Documenting the American South, University of North Carolina Library", url:"https://docsouth.unc.edu/neh/baquaqua/summary.html"},{t:"Williford, J. (2010), Gross Injustice, Humanities 31(5), National Endowment for the Humanities", url:"https://www.neh.gov/humanities/2010/septemberoctober/feature/gross-injustice"},{t:"UNESCO World Heritage Centre, Forts and Castles, Volta, Greater Accra, Central and Western Regions (Ghana)", url:"https://whc.unesco.org/en/list/34/"},{t:"OpenStax (2022), World History Volume 2, 5.4 The Atlantic Slave Trade", url:"https://openstax.org/books/world-history-volume-2/pages/5-4-the-atlantic-slave-trade"}]
  },
  /* ===================== LESSON 5 · Resistance and abolition ===================== */
  {id:"e2u11-l5", title:"Resistance and abolition: how slavery was ended", minutes:85,
   hook:{q:"In 1833 Britain ended slavery in most of its colonies. Who received £20 million in compensation from British taxpayers?", options:["The formerly enslaved people","The people who had owned them","Abolitionist societies","The colonies’ churches"], answer:1, reveal:"**The people who had owned them.** University College London’s Legacies of British Slavery project describes how the money went to slave owners for their “property”. The freed people received nothing and had to work years more as unpaid “apprentices”. Abolition was a huge achievement, but its terms were set by those in power. This lesson follows the people who fought slavery, and how it ended."},
   goals:[
     "Describe the many forms of resistance by enslaved people, from daily acts to maroon communities and revolts",
     "Explain the role of movements against slavery, including those led by people who were or had been enslaved",
     "Put the main dates of abolition of the slave trade and of slavery in order, for several countries",
     "Explain the debate about why abolition happened, and who gained and lost from its terms"
   ],
   learn:[
    {h:"Samuel Sharpe’s last words", body:[
      {lead:"On May 23, 1832, Samuel Sharpe was hanged in Jamaica."},
      "Sharpe was enslaved, a Baptist deacon and a respected preacher. He could read, and he followed the news from Britain about the debate over slavery.",
      "In late 1831 he organized a peaceful strike during the sugar harvest, to protest the conditions of enslaved workers. On December 27, 1831, the strike became a revolt across western Jamaica. Colonial forces crushed it, and colonial courts sentenced hundreds of people to death.",
      "In prison, Sharpe spoke with Henry Bleby, a missionary. According to Bleby, who later published their talks, Sharpe said: “I would rather die upon yonder gallows than live my life in slavery.”",
      "In 1833 the British Parliament passed the act that ended slavery in its colonies. Jamaica now honors Sharpe as a national hero. This lesson follows the people who fought slavery, on ships, on plantations and in courts, and how it ended."
    ]},
    {h:"Resistance from the start", body:[
      {lead:"Enslaved people resisted slavery wherever it existed, from the first voyages to the last."},
      "Resistance took many forms. Most were small and daily, because open revolt was very dangerous. People worked slowly, broke tools, pretended not to understand orders, or kept their own languages, names, religions and songs. These acts protected their dignity and their communities.",
      "Others escaped. Groups of people who escaped slavery formed free settlements called [[maroon-community|maroon communities]], often in mountains, forests or swamps. The largest, **Palmares** in northeast Brazil, lasted for most of the 1600s and held thousands of people. Portuguese colonial forces destroyed it in 1694, and colonial troops killed its leader Zumbi in 1695. Today Brazil marks November 20, the date of his death, as a national Black Consciousness Day.",
      "In Jamaica, Maroon communities fought British forces for years. In 1739 the British colonial government signed treaties with them that recognized their freedom and land. Nanny of the Maroons, a leader of the Windward Maroons, is now one of Jamaica’s national heroes. In Suriname, the Saamaka and other Maroon peoples won treaties with the Dutch colony in the 1760s.",
      {h:"Your turn 1"},
      "List the forms of resistance in this part, from the least to the most dangerous for the people involved. You will add to the list in the next part."
    ]},
    {h:"Revolts at sea and on land", body:[
      "Captives fought back even on the ships. The historian David Richardson estimated that as many as 1 in 10 slave voyages in the 1700s experienced a revolt. Records are incomplete, so the true share is uncertain. Captains spent heavily on guards, nets and weapons to prevent revolts. Richardson argued that this extra cost raised prices and so reduced the number of people taken.",
      "On land, there were hundreds of revolts and plots. Some of the largest were:",
      {list:[
        "**Tacky’s Revolt**, Jamaica, 1760, led by people from the Gold Coast.",
        "**The Demerara rebellion**, 1823, in the British colony of Demerara (now part of Guyana).",
        "**The Christmas Rebellion**, Jamaica, 1831–1832. Samuel Sharpe, an enslaved Baptist deacon, planned a strike that became a revolt of tens of thousands. Colonial forces crushed it, and colonial courts executed hundreds of people, including Sharpe.",
        "**Nat Turner’s rebellion**, Virginia, 1831.",
        "**The Malê revolt**, Salvador, Brazil, 1835, led by enslaved and free Muslim Africans."
      ]},
      "Samuel Sharpe, from the opening scene, was among those executed after the Christmas Rebellion. His plan began as a strike, a form of protest that workers would use again in the industrial world (lesson 9).",
      "The greatest revolt of all, in the French colony of Saint-Domingue from 1791, destroyed slavery there and created the independent state of Haiti in 1804. Lesson 7 tells that story. For enslavers everywhere, Haiti became a warning. For enslaved people, it became a hope.",
      {key:"Abolition was not a gift from above. Enslaved people’s resistance made slavery costly and dangerous, and it pushed governments to act."}
    ]},
    {h:"Abolitionist movements", body:[
      "Organized campaigns against slavery grew in the late 1700s. They drew on religious beliefs, Enlightenment ideas of natural rights (lesson 6) and the testimony of people who had been enslaved.",
      {list:[
        "**Early religious protest.** In 1688, Quakers in Germantown, Pennsylvania, wrote one of the first known protests against slavery in the English colonies.",
        "**Black writers and organizers.** In London, Ottobah Cugoano published *Thoughts and Sentiments on the Evil of Slavery* (1787). Olaudah Equiano’s autobiography (1789) became a bestseller. They and others worked together as the Sons of Africa.",
        "**Mass campaigns.** In 1787, Thomas Clarkson, Granville Sharp and others founded the Society for Effecting the Abolition of the Slave Trade in London. Campaigners collected petitions with hundreds of thousands of names. In the 1790s, many families refused to buy sugar grown by enslaved people. Women formed many of the anti-slavery societies.",
        "**In the Americas.** Frederick Douglass, who escaped slavery in Maryland, became a leading speaker and writer in the United States. Harriet Tubman guided people out of slavery. In Brazil, Luiz Gama, who had been illegally enslaved as a child, became a lawyer who freed hundreds of people in court. André Rebouças and Joaquim Nabuco led the Brazilian campaign of the 1880s."
      ]},
      "[[abolitionism|Abolitionism]] is the name for these movements. Some aimed first at ending the trade; others demanded immediate freedom for all enslaved people.",
      {h:"A campaign emblem"},
      "In the late 1780s, the potter Josiah Wedgwood, a well-known abolitionist, made a small medallion for the campaign, using a design from the London abolition society. It showed an enslaved African man and the words “Am I not a man and a brother?” Women wore it in bracelets and as hairpins. Its words asked for sympathy. They did not show enslaved people as people who were already fighting for their own freedom, as the first part of this lesson showed.",
      {h:"In court: Luiz Gama"},
      {table:[["When","What happened"],["1830","Born in Salvador, Brazil. By his own account he was born free, to a free Black mother."],["1840","At about ten, he is sold illegally into slavery by his father, and taken to São Paulo."],["1847–1848","Learns to read. By 1848 he has left slavery. The historian James Woodard writes that he proved he had been enslaved illegally and so won back his freedom."],["1860s–1882","Works as a self-taught lawyer in São Paulo, winning freedom in court for enslaved people"],["2015","The Brazilian Bar Association recognizes him as a lawyer, 133 years after his death."]]},
      "Gama used the empire’s own laws, such as the law of 1831 that had banned the slave trade to Brazil, to argue that many people held as slaves had been brought in illegally. Estimates of how many people he helped free vary; his own estimate was more than 500."
    ]},
    {h:"When did slavery end? A timeline", body:[
      "Abolition came in two steps in most places: first the trade was banned, then slavery itself. Dates differ by country.",
      {fig:'<svg viewBox="0 0 340 400"><line class="d-ink" x1="70" y1="16" x2="70" y2="388" stroke-width="2"/><circle class="d-gold" cx="70" cy="30" r="6" stroke-width="2"/><text x="86" y="26">1794</text><text class="s" x="86" y="42">France abolishes (restored 1802)</text><circle class="d-rose" cx="70" cy="80" r="6" stroke-width="2"/><text x="86" y="76">1804</text><text class="s" x="86" y="92">Haiti: independence, no slavery</text><circle class="d-soft" cx="70" cy="130" r="6" stroke-width="2"/><text x="86" y="126">1807–1808</text><text class="s" x="86" y="142">Britain and US ban the trade</text><circle class="d-sage" cx="70" cy="180" r="6" stroke-width="2"/><text x="86" y="176">1833–1838</text><text class="s" x="86" y="192">British colonies: Act, then apprenticeship</text><circle class="d-sage" cx="70" cy="230" r="6" stroke-width="2"/><text x="86" y="226">1848</text><text class="s" x="86" y="242">France abolishes again</text><circle class="d-sage" cx="70" cy="280" r="6" stroke-width="2"/><text x="86" y="276">1863, 1865</text><text class="s" x="86" y="292">Dutch colonies; United States</text><circle class="d-sage" cx="70" cy="330" r="6" stroke-width="2"/><text x="86" y="326">1886</text><text class="s" x="86" y="342">Cuba (Spanish colony)</text><circle class="d-lup" cx="70" cy="376" r="6" stroke-width="2"/><text x="86" y="372">1888</text><text class="s" x="86" y="388">Brazil, the last in the Americas</text></svg>', alt:"A timeline of abolition running down the page. In 1794, France ended slavery; Napoleon brought it back in 1802. In 1804, Haiti became independent without slavery. In 1807 and 1808, Britain and the United States banned the slave trade. In British colonies, the Act came in 1833 and apprenticeship lasted to 1838. In 1848, France ended slavery again. The Dutch colonies followed in 1863 and the United States in 1865. Cuba, a Spanish colony, ended it in 1886. Brazil, the last in the Americas, ended it in 1888.", cap:"Ending slavery in the Americas took almost a century, from Haiti to Brazil."},
      "Brazil ended its slave trade in 1850 under British pressure. Its law of 1871 freed children born to enslaved mothers, and the Golden Law of May 13, 1888 ended slavery.",
      "In Britain’s case, the Slavery Abolition Act of 1833 took effect on August 1, 1834. Formerly enslaved people over six were made unpaid “apprentices” tied to the estates, until full freedom in 1838. Parliament voted £20 million to compensate the owners, as the UK National Archives and UCL’s Legacies of British Slavery project record. This is called [[compensated-emancipation|compensated emancipation]]. Haiti, too, was made to pay its former colonizer, as lesson 7 explains.",
      {ex:"Question: who gained and who lost from the British Act of 1833?\n\n1. List the groups: enslaved people, slave owners, British taxpayers, abolitionists.\n2. For each, ask what the law gave and what it took. Enslaved people gained legal freedom, but only after unpaid apprenticeship and with no land or money. Owners received £20 million. Taxpayers paid. Abolitionists won their main goal but criticized the apprenticeship.\n3. Conclude: the Act ended slavery in law, and its terms protected owners’ wealth.\n\nCommon mistake: judging a law only by its title, without reading its terms.", label:"Example: reading the terms of abolition"}
    ]},
    {h:"Why did abolition happen? A debate", body:[
      "Historians agree on the dates. They disagree about the main causes.",
      {table:[["Explanation","Main argument","Main criticism"],["Humanitarian","Religious and moral campaigners changed public opinion and Parliament.","Leaves out enslaved people and economic interests."],["Economic decline (Eric Williams, *Capitalism and Slavery*, 1944)","Slavery became less profitable, so British elites abandoned it.","Seymour Drescher (*Econocide*, 1977) showed that British slavery still made money when it ended."],["Resistance","Revolts such as Haiti and the Christmas Rebellion of 1831–32 made slavery dangerous and costly.","Revolts were often crushed; the link to each law is debated."]]},
      "Most historians now combine these explanations. Resistance, mass campaigns, changing ideas and economic interests all played a part, in different mixes in different countries.",
      "Freedom in law did not bring equality. Many freed people stayed tied to plantations as poorly paid workers or sharecroppers. Planters and colonial governments brought in [[indentured-labour|indentured laborers]], mostly from India and China, to replace them (lesson 12). Racist laws and ideas continued for generations."
    ]},
    {h:"Where you’ll see this: petitions, boycotts and records", body:[
      {table:[["Then","Now"],["Petitions with hundreds of thousands of names, sent to Parliament","Online petitions. On the UK Parliament’s petitions website, petitions with enough signatures get a response from the government and can be debated in Parliament."],["Refusing to buy sugar grown by enslaved people","Consumer boycotts, and campaigns that ask buyers to check where products come from"],["Compensation records kept by the British state","UCL’s Legacies of British Slavery project, which records who received compensation in the 1830s"],["The news of freedom reaching enslaved people in Texas on June 19, 1865","Juneteenth, a US federal holiday since 2021"]]}
    ]},
    {h:"Common misconceptions", body:[
      "**Your turn 1, completed.** From least to most dangerous: keeping culture and working slowly; breaking tools; escaping; joining a maroon community; revolting on a ship or plantation.",
      {table:[["Misconception","Closer to the truth"],["Enslaved people accepted their condition.","They resisted in many ways, from daily acts to large revolts and free maroon communities."],["A few British politicians ended slavery.","Many things mattered. Enslaved people resisted, Black writers spoke out, and people signed petitions and joined boycotts. Interests changed too."],["Abolition of the trade ended slavery.","Slavery continued for decades after the trade was banned, until 1888 in Brazil."],["Freed people were compensated.","In the British Empire, the owners were compensated with £20 million; freed people received nothing."],["Slavery ended because it stopped making money.","Drescher and others showed it was still profitable. Economic interests were only one factor."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["maroon-community","abolitionism","compensated-emancipation"]}
    ]}
   ],
   try:[
    {id:"e2u11-l5-x1", after:2, type:"sort", q:"Sort each act of resistance into the best category.", buckets:["Daily resistance","Escape","Open revolt"], items:[
      {t:"Keeping a West African language alive in secret", b:0, why:"Keeping culture was a daily form of resistance."},
      {t:"Working slowly and breaking tools", b:0, why:"These acts reduced the owners’ profits without open confrontation."},
      {t:"Founding Palmares in the forests of Brazil", b:1, why:"Palmares was a maroon community formed by people who escaped."},
      {t:"Joining the Jamaican Maroons in the mountains", b:1, why:"Maroon communities were made of people who had escaped."},
      {t:"The Christmas Rebellion in Jamaica, 1831–32", b:2, why:"Tens of thousands rose against slavery."},
      {t:"A revolt by captives on a slave ship", b:2, why:"Revolts at sea were open, armed resistance."}
    ]},
    {id:"e2u11-l5-x2", after:3, type:"match", q:"Match each person with their role in the fight against slavery.", pairs:[
      ["Samuel Sharpe","Led the Christmas Rebellion in Jamaica","He planned a strike that became a revolt, and he was executed in 1832."],
      ["Ottobah Cugoano","Published an attack on slavery in London in 1787","He was one of the Sons of Africa."],
      ["Luiz Gama","Freed hundreds of people through the courts in Brazil","He had been illegally enslaved as a child."],
      ["Nanny of the Maroons","Led Maroon resistance in Jamaica","She is now a national hero of Jamaica."],
      ["Thomas Clarkson","Co-founded the London society against the slave trade in 1787","He collected evidence and organized petitions."]
    ]},
    {id:"e2u11-l5-x3", after:4, type:"order", q:"Put these steps toward abolition in time order.", items:[
      {t:"France abolishes slavery for the first time", why:"1794. Napoleon restored it in 1802."},
      {t:"Haiti declares independence", why:"January 1, 1804."},
      {t:"Britain bans the slave trade", why:"1807."},
      {t:"Britain’s Slavery Abolition Act takes effect", why:"August 1, 1834, followed by apprenticeship until 1838."},
      {t:"The United States abolishes slavery", why:"1865, with the Thirteenth Amendment."},
      {t:"Brazil’s Golden Law ends slavery", why:"May 13, 1888."}
    ]},
    {id:"e2u11-l5-x4", after:4, type:"mcq", q:"Under Britain’s 1833 Act, what happened to most formerly enslaved people right away?", options:[
      {t:"They received land and money.", why:"They received neither. The owners received the compensation."},
      {t:"They became unpaid “apprentices” until 1838.", ok:true, why:"Right. Full freedom came only in 1838."},
      {t:"They were sent back to Africa.", why:"The Act did not do this."},
      {t:"They were given the right to vote.", why:"The Act did not give voting rights."}
    ]},
    {id:"e2u11-l5-x5", after:5, type:"mcq", q:"What did Seymour Drescher’s book *Econocide* (1977) argue against Eric Williams?", options:[
      {t:"That slavery never existed in British colonies", why:"No historian argues this."},
      {t:"That British slavery was still profitable when it was abolished", ok:true, why:"Right. Abolition destroyed a profitable system, which is why he called it “econocide”."},
      {t:"That enslaved people played no role in abolition", why:"Drescher’s argument was about profits, not about resistance."},
      {t:"That abolition happened first in Brazil", why:"Brazil was the last country in the Americas to abolish slavery."}
    ]},
    {id:"e2u11-l5-x6", after:7, type:"explain", q:"Why do many historians say that abolition was not simply a gift from European governments? Use two kinds of evidence from this lesson.", size:"3–5 sentences", model:"Enslaved people resisted all the time. They used daily acts, escape to maroon communities and revolts such as the Haitian Revolution and the Christmas Rebellion of 1831–32. These made slavery dangerous and costly and pushed governments to act. Black writers and organizers such as Equiano and Cugoano shaped public opinion. Governments did pass the laws, but they set terms that protected owners. Examples are Britain’s £20 million payment to owners and unpaid apprenticeship.", points:["Gives resistance by enslaved people as evidence","Mentions Black writers or organizers","Notes that the terms of abolition protected owners","Uses at least one specific example (Haiti, 1831 Jamaica, Equiano, compensation)"]}
   ],
   apply:{
    intro:"These tasks use free public sources. They include UCL’s database on British slavery, Project Gutenberg and museum websites.",
    tasks:[
     {t:"Read a short passage by a formerly enslaved writer", how:[
       "Open the free text of Olaudah Equiano’s book (1789) on Project Gutenberg. You can also use Frederick Douglass’s book (1845).",
       "Read the first chapter.",
       "Answer: who wrote it, when, for whom, and why? What did the writer want readers to do?",
       "Note one detail that numbers in a database could never show."
     ], write:"Author… year… intended readers… purpose… one detail numbers cannot show…"},
     {t:"Look at a compensation record", how:[
       "Open UCL’s Legacies of British Slavery database (ucl.ac.uk/lbs).",
       "Search for one colony, such as Jamaica, Barbados, Mauritius or British Guiana. Open one claim for money.",
       "Note who claimed money, for how many enslaved people, and how much was paid.",
       "Note whether the enslaved people are named."
     ], write:"Colony… claimant… number of enslaved people… amount… are the people named? … my reaction…"}
    ],
    proof:"Notes on one chapter by a writer who had been enslaved (who, when, why, one detail only they could give). Notes on one claim for money from the British records."
   },
   read:[
    {book:"owh2", where:"Chapter 10 “Life and Labor in the Industrial World”, section 10.3 “Coerced and Semicoerced Labor”, and Chapter 7, section 7.3 “Revolutions: America, France, and Haiti”", note:"Read it after this lesson. Section 10.3 covers the end of slavery and the labor systems that replaced it."}
   ],
   sources:[{t:"UCL Centre for the Study of the Legacies of British Slavery: Context", url:"https://www.ucl.ac.uk/lbs/project/context/"},{t:"Drescher, S. (2010), Econocide: British Slavery in the Era of Abolition, 2nd ed., University of North Carolina Press (first published 1977)", url:"https://muse.jhu.edu/book/44031"},{t:"Drescher, S. (2011), Antislavery Debates: Tides of Historiography in Slavery and Antislavery, European Review 19(1): 131–148", url:"https://doi.org/10.1017/S1062798710000396"},{t:"Richardson, D. (2004), Shipboard Revolts, African Authority, and the Transatlantic Slave Trade, in S. A. Diouf (ed.), Fighting the Slave Trade: West African Strategies, Ohio University Press / James Currey", url:"https://cambridge.org/core/books/fighting-the-slave-trade/shipboard-revolts-african-authority-and-the-transatlantic-slave-trade/83A1B52F9EE783D3A00233B04509CBB0"},{t:"Anderson, R. N. (1996), The Quilombo of Palmares: A New Overview of a Maroon State in Seventeenth-Century Brazil, Journal of Latin American Studies 28(3): 545–566", url:"https://doi.org/10.1017/S0022216X00023889"},{t:"Brazil, Lei nº 14.759, de 21 de dezembro de 2023 (Dia Nacional de Zumbi e da Consciência Negra)", url:"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14759.htm"},{t:"Woodard, J. (2025), Black Jacobin, Black Girondin? Reconsidering Luiz Gama in History and Posterity, Almanack 39: e16619", url:"https://doi.org/10.1590/2236-463339ea16619"},{t:"Brown University Library, Brazil: Five Centuries of Change, ch. 3: Slavery and Abolition in the 19th Century", url:"https://library.brown.edu/create/fivecenturiesofchange/chapters/chapter-3/slavery-and-aboliton/"},{t:"The Gazette (The National Archives, UK) (2020), This month in history: Samuel Sharpe and the Christmas Rebellion", url:"https://thegazette.co.uk/all-notices/content/103864"}]
  },
  /* ===================== LESSON 6 · Science and Enlightenment ===================== */
  {id:"e2u11-l6", title:"The Scientific Revolution and the Enlightenment, and their limits", minutes:85,
   hook:{q:"In 1774, a group of doctors published a translation of an anatomy book written in Dutch, after checking its drawings against a real human body. Where did they publish it?", options:["Paris","Edo (Tokyo)","Boston","Istanbul"], answer:1, reveal:"**Edo, today’s Tokyo.** Sugita Genpaku and his colleagues published the *Kaitai Shinsho* (“New Book of Anatomy”) after comparing a Dutch textbook with a dissection. Japanese scholars called this field **rangaku**, “Dutch learning”. New ways of studying nature spread far beyond Europe, and they also built on older work from many places. This lesson looks at the Scientific Revolution and the Enlightenment, and at who was left out of their promises."},
   goals:[
     "Describe what changed in the study of nature between about 1540 and 1700, with key people and works",
     "Explain how this work built on earlier knowledge from the Islamic world, India and China. Say why some historians question the word “revolution”",
     "Explain the main Enlightenment ideas and how they spread. They include reason, natural rights, toleration and separation of powers",
     "Describe the limits of the Enlightenment. Most of its thinkers left out women and enslaved people, and some used “science” to justify racism"
   ],
   learn:[
    {h:"Four new lights near Jupiter", body:[
      {lead:"On the night of January 7, 1610, Galileo Galilei pointed a telescope he had built himself at the planet Jupiter."},
      "Next to it he saw three small, bright points in a line, which he first took for stars. Night after night he drew their positions, and they moved. Within a few nights he had counted four.",
      "He concluded that they were moons going around Jupiter. That was strong evidence that not everything in the sky goes around the Earth.",
      "In March 1610 he published his observations in a short book, *Sidereus Nuncius* (“The Starry Messenger”). He named the moons after the Medici family, the rulers of Florence, whose support he wanted.",
      "His method was simple and new: look carefully, write down what you see, and let others check it with their own telescopes. This lesson follows that method, where it came from, and the ideas about society that grew from it."
    ]},
    {h:"A new way of studying nature", body:[
      {lead:"Between about 1540 and 1700, a group of scholars in Europe changed how people studied the natural world."},
      "Historians call this change the [[scientific-revolution|Scientific Revolution]]. Its main idea was that knowledge about nature should come from careful observation, tests and math. It should not come only from old authorities.",
      {list:[
        "**1543**: Nicolaus Copernicus, a Polish scholar, argued that the Earth goes around the Sun. This idea is called [[heliocentrism]]. In the same year, Andreas Vesalius published a new, detailed study of the human body.",
        "**1609–1610**: Galileo Galilei, in Italy, used a telescope to see moons around Jupiter and the phases of Venus. In 1633 the Catholic Church’s Inquisition tried him and forced him to take back his support for heliocentrism.",
        "**1609 and 1619**: Johannes Kepler showed that the planets move in ellipses, not perfect circles.",
        "**1687**: Isaac Newton’s *Principia* explained the motion of planets and falling objects with the same laws of motion and gravity."
      ]},
      "Galileo’s notes on Jupiter’s moons, from the opening scene, show the new method at work: repeated observation, careful records and results that others could test.",
      "Scholars also built new institutions: scientific societies such as London’s Royal Society (1660) and the French Academy of Sciences (1666), journals, and networks of letters across countries. They shared results so that others could test them.",
      {h:"Your turn 1"},
      "Think of one belief you hold about nature, such as why the seasons change. Write down how you know it: from a teacher, a book, your own observation, or an experiment. Keep the note for the next part."
    ]},
    {h:"Built on many traditions", body:[
      "The Scientific Revolution did not start from nothing. European scholars used knowledge from many earlier traditions, often through translations.",
      {list:[
        "**Ibn al-Haytham** (about 965–1040), who worked in Cairo, wrote a *Book of Optics* that tested ideas about light and vision by experiment. It was translated into Latin and read for centuries.",
        "Astronomers in Iran at the **Maragha observatory**, founded in 1259, built new models of how the planets move. Nasir al-Din al-Tusi was one of them. Later, **Ibn al-Shatir** did the same in Damascus. Some of Copernicus’s math tools look very similar to theirs. Historians debate whether he knew their work.",
        "Mathematicians in **India** developed the place-value numbers with zero that we use today. These reached Europe through Arab scholars. In the 1300s and 1400s, scholars of the Kerala school, such as Madhava, worked with infinite series.",
        "**China** gave the world paper, printing, the compass and gunpowder, which made the spread of knowledge and the voyages of lesson 1 possible."
      ]},
      "Some historians question the word “revolution”. The historian Steven Shapin opened his 1996 book with the line: “There was no such thing as the Scientific Revolution, and this is a book about it.” He meant that the change was slower, more varied and more connected to older ideas than the word suggests.",
      "**Your turn 1, continued.** Most of what we know about nature comes from trusted sources, not from our own experiments. That was also true in 1700. The new science depended on trust in other people’s reports, which is why societies and journals mattered."
    ]},
    {h:"The Enlightenment: reason and rights", body:[
      "In the 1700s, writers applied the confidence of the new science to society, government and religion. This movement is called the [[enlightenment|Enlightenment]]. In 1784, the German philosopher Immanuel Kant summed it up with the motto “Dare to know”: people should use their own reason instead of simply obeying authority.",
      {table:[["Idea","Example thinker and work"],["Government rests on consent and protects natural rights","John Locke, *Two Treatises of Government* (published 1689, with 1690 printed on the title page)"],["Power should be divided so that no one holds all of it","Montesquieu, *The Spirit of the Laws* (1748)"],["The people should make the laws they live under","Jean-Jacques Rousseau, *The Social Contract* (1762)"],["Religious toleration and free speech","Voltaire, many works; Locke’s *Letter Concerning Toleration* (1689)"],["Free markets and the division of labor","Adam Smith, *The Wealth of Nations* (1776)"]]},
      "Political Science, Unit 17, explains the {{social-contract-theories|social contract}} and [[natural-rights|natural rights]] in more depth. The idea of [[separation-of-powers|separation of powers]] later shaped many constitutions. Economics, Unit 13, introduces {{adam-smith|Adam Smith}}.",
      "Ideas spread through print and talk. Denis Diderot and Jean le Rond d’Alembert edited the *Encyclopédie* (1751–1772), which tried to collect all useful knowledge. People discussed new ideas in coffeehouses, salons and reading clubs and through newspapers. Historians call this space for public debate the [[public-sphere|public sphere]].",
      {key:"Enlightenment thinkers did not agree with each other on everything. What they shared was the belief that reason and evidence should guide public life."}
    ]},
    {h:"An Enlightenment in many places?", body:[
      "The Enlightenment is usually told as a European story. Historians such as Sebastian Conrad (2012) argue that it was shaped by global connections and was taken up, changed and argued over in many places.",
      {list:[
        "In Istanbul, İbrahim Müteferrika received permission from the Ottoman sultan in 1727 to print books in Ottoman Turkish. His press printed works on history, geography and science from 1729.",
        "In Japan, rangaku scholars studied Dutch books on medicine, the stars and maps, as the warm-up question described.",
        "In the Americas, rebels used Enlightenment ideas against European rulers (lesson 7). In Saint-Domingue, Black rebels took the idea of rights for all more seriously than the French government did."
      ]},
      {ex:"Claim: “The Enlightenment was a purely European event that others later copied.”\n\n1. Find evidence against it: Müteferrika’s press in Istanbul; rangaku in Japan; revolutionaries in Haiti and Latin America who changed the ideas.\n2. Find what is true in the claim: many core texts were written in Europe.\n3. Write a balanced sentence: “Many key Enlightenment texts were written in Europe. But its ideas were debated, changed and extended in many places. Sometimes people took them further than their authors meant.”\n\nCommon mistake: jumping to the opposite claim, that Europe played no special role.", label:"Example: testing a big claim"},
      {h:"Istanbul’s first Ottoman Turkish press"},
      "İbrahim Müteferrika was born in Transylvania, in today’s Romania, and served the Ottoman state as an official and diplomat. In 1726 he wrote a report on what a printing press could do.",
      {table:[["Question","Answer"],["Who allowed it?","Sultan Ahmed III, after the empire’s chief religious official and others had seen the report"],["What could he print?","Books on history, geography, language and science, but not religious texts"],["First book","An Arabic–Turkish dictionary, printed in 1729"],["How many?","About 17 titles in his lifetime"]]}
    ]},
    {h:"The limits of the Enlightenment", body:[
      "Enlightenment writers spoke of universal rights, but most did not apply them to everyone.",
      {list:[
        "**Women.** Rousseau argued that women should be educated mainly to please and serve men. Mary Wollstonecraft answered him in *A Vindication of the Rights of Woman* (1792). In France, Olympe de Gouges wrote a *Declaration of the Rights of Woman and of the Female Citizen* (1791). The revolutionary government executed her in 1793.",
        "**Slavery.** Locke owned shares in the Royal African Company, which traded enslaved Africans (lesson 4). A 2025 study argues that the shares came to him from other people, probably as payment for his work, not as a direct investment, and that he later sold them all. Many thinkers condemned slavery in principle but did little against it. Some, such as Diderot and the authors of Raynal’s *History of the Two Indies*, attacked it strongly.",
        "**Race.** Some leading thinkers wrote racist ideas. David Hume, in a footnote to his essay “Of National Characters” (1753 edition), claimed that non-white people were naturally inferior. Kant also wrote about a hierarchy of races. Later writers built on such claims to create [[scientific-racism|scientific racism]], which used the language of science to justify slavery and colonial rule."
      ]},
      "Historians do not agree on how to judge this. Some argue that the Enlightenment’s ideas of equal rights gave later movements, from abolitionists to anti-colonial leaders, their strongest arguments. Others argue that its ideas of reason and progress were also used to rank peoples and justify empire. Both can be true at once.",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-sage" x="10" y="10" width="155" height="230" rx="10" stroke-width="2"/><text x="87" y="36" text-anchor="middle">Promised</text><text class="s" x="22" y="66">reason over authority</text><text class="s" x="22" y="90">natural rights</text><text class="s" x="22" y="114">consent of the people</text><text class="s" x="22" y="138">toleration</text><text class="s" x="22" y="162">free inquiry</text><rect class="d-rose" x="175" y="10" width="155" height="230" rx="10" stroke-width="2"/><text x="252" y="36" text-anchor="middle">Often denied</text><text class="s" x="187" y="66">rights for women</text><text class="s" x="187" y="90">freedom for the</text><text class="s" x="187" y="106">enslaved</text><text class="s" x="187" y="130">equality of peoples</text><text class="s" x="187" y="154">(race hierarchies)</text><text class="s" x="187" y="178">self-rule for</text><text class="s" x="187" y="194">colonized peoples</text></svg>', alt:"Two columns. Promised: reason over authority, natural rights, consent of the people, toleration and free inquiry. Often denied: rights for women, freedom for the enslaved, equal treatment of peoples, and self-rule for colonized peoples.", cap:"The Enlightenment’s promises and the people to whom they were often denied."}
    ]},
    {h:"Where you’ll see this: science you can check", body:[
      {table:[["What you see","How it links to this lesson"],["“A study published in a peer-reviewed journal”","Scientific journals began in this period. The Royal Society’s *Philosophical Transactions*, first published in 1665, is still published today."],["Online encyclopedias","The *Encyclopédie* tried to collect all useful knowledge. Today it can be read online, in French."],["Jupiter in the night sky","Jupiter’s four largest moons are the ones Galileo saw, and they are still called the Galilean moons."]]},
      "When a post online says “science proves…”, ask Galileo’s questions: who observed this, how, and can others check it?"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Before 1500, no one did science.","Scholars in the Islamic world, India, China and medieval Europe made key discoveries that later work built on."],["The Scientific Revolution happened suddenly.","It took about 150 years and grew from older ideas. Some historians question the word “revolution”."],["Enlightenment thinkers were all against religion.","Many were religious believers. Most opposed forced belief and the power of churches, not faith itself."],["The Enlightenment gave rights to everyone.","Most of its thinkers excluded women, enslaved people and colonized peoples. Some wrote racist ideas."],["Enlightenment ideas stayed in Europe.","They were debated and adapted in Istanbul, Japan, the Americas and Haiti."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["scientific-revolution","heliocentrism","enlightenment","rangaku"]}
    ]}
   ],
   try:[
    {id:"e2u11-l6-x1", after:1, type:"order", q:"Put these works and events of the Scientific Revolution in time order.", items:[
      {t:"Copernicus publishes his argument that the Earth goes around the Sun", why:"1543."},
      {t:"Galileo sees moons around Jupiter through a telescope", why:"1609–1610."},
      {t:"The Inquisition tries Galileo", why:"1633."},
      {t:"The Royal Society is founded in London", why:"1660."},
      {t:"Newton publishes the *Principia*", why:"1687."}
    ]},
    {id:"e2u11-l6-x2", after:2, type:"match", q:"Match each scholar with their contribution.", pairs:[
      ["Ibn al-Haytham","Tested ideas about light and vision by experiment","His *Book of Optics* was translated into Latin and read for centuries."],
      ["Ibn al-Shatir","Built planetary models similar to some of Copernicus’s tools","Historians debate whether Copernicus knew his work."],
      ["Madhava","Worked with infinite series in Kerala","He led the Kerala school of mathematics around 1400."],
      ["Steven Shapin","Questioned whether the change was a “revolution”","His 1996 book begins by saying there was no such thing as the Scientific Revolution."]
    ]},
    {id:"e2u11-l6-x3", after:3, type:"sort", q:"Which Enlightenment idea does each sentence express?", buckets:["Separation of powers","Consent and natural rights","Toleration"], items:[
      {t:"Judges should be independent of the ruler who makes the laws.", b:0, why:"Dividing powers between branches is Montesquieu’s idea."},
      {t:"No single person or body should hold all power.", b:0, why:"This is the core of separation of powers."},
      {t:"A government that abuses people’s rights to life and liberty may be replaced.", b:1, why:"This is Locke’s idea of government based on consent."},
      {t:"Rulers get their authority from the people they govern.", b:1, why:"Consent of the governed is the basis of legitimacy here."},
      {t:"The state should not force anyone to follow a religion.", b:2, why:"This is religious toleration."}
    ]},
    {id:"e2u11-l6-x4", after:5, type:"mcq", q:"Why did Olympe de Gouges write a *Declaration of the Rights of Woman and of the Female Citizen* in 1791?", options:[
      {t:"To support the idea that only men should have political rights", why:"She argued the opposite."},
      {t:"Because the revolution’s rights left women out", ok:true, why:"Right. She showed that “universal” rights left women out. The revolutionary government executed her in 1793."},
      {t:"To end the slave trade in Brazil", why:"Her declaration was about women’s rights in France."},
      {t:"To praise Rousseau’s views on women", why:"Rousseau argued that women should be educated mainly to serve men. Writers such as Wollstonecraft answered him."}
    ]},
    {id:"e2u11-l6-x5", after:5, type:"mcq", q:"Which statement about the Enlightenment and race is best supported by this lesson?", options:[
      {t:"No Enlightenment thinker wrote anything racist.", why:"Hume and Kant, among others, wrote racist ideas."},
      {t:"All Enlightenment thinkers supported slavery.", why:"Some, such as Diderot and the authors of Raynal’s *History*, attacked slavery strongly."},
      {t:"Some wrote racist ideas, while others attacked slavery.", ok:true, why:"Right. The record shows both, and historians debate how to weigh them."},
      {t:"Race was not discussed until the 20th century.", why:"Writers discussed and ranked races in the 1700s, as Hume’s footnote shows."}
    ]},
    {id:"e2u11-l6-x6", after:7, type:"explain", q:"Explain how Enlightenment ideas could be used both to support slavery and empire and to fight against them. Give one example of each.", size:"3–5 sentences", model:"Some Enlightenment writers, such as Hume and Kant, ranked human races. Later writers turned such claims into “scientific racism” that was used to justify slavery and colonial rule. Ideas of reason and progress were also used to claim that some peoples should be ruled by others. At the same time, the idea of natural rights for all gave opponents a strong argument: if all people have rights, slavery is wrong. The revolutionaries of Saint-Domingue and the campaigners against slavery used this language.", points:["Gives an example of racist or imperial use (for example Hume, Kant or scientific racism)","Gives an example of use against slavery, such as Haiti or the campaigners against slavery","Explains that universal rights could be turned against exclusion","Avoids saying the Enlightenment was only good or only bad"]}
   ],
   apply:{
    intro:"These tasks use free digitized books and museum pages.",
    tasks:[
     {t:"Look inside a digitized science book", how:[
       "Search a library’s online collection for a scanned copy of one of these books. Choose Vesalius’s anatomy (1543), Newton’s *Principia* (1687), the *Kaitai Shinsho* (1774) or a page of the *Encyclopédie*.",
       "Look at the title page and one illustration.",
       "Answer: who made it, when and for whom? What kind of evidence does it show: a drawing from life, a calculation, or ideas copied from an older book?"
     ], write:"Book… author… year… intended readers… one illustration described… what kind of evidence it uses…"},
     {t:"Compare two accounts of “the Enlightenment”", how:[
       "Read the first paragraphs of two encyclopedia entries on the Enlightenment. They can come from two encyclopedias, or from the same one in two languages.",
       "Note which countries and thinkers each one names.",
       "Note whether each mentions women, slavery or places outside Europe."
     ], write:"Entry 1… places and thinkers named… mentions women, slavery, outside Europe? … Entry 2… … What each leaves out…"}
    ],
    proof:"Notes on one scanned science book (maker, date, purpose, kind of evidence). A comparison of how two encyclopedias describe the Enlightenment."
   },
   read:[
    {book:"owh2", where:"Chapter 7 “Revolutions in Europe and North America”, sections 7.1 “The Enlightenment” and 7.2 “The Exchange of Ideas in the Public Sphere”", note:"Read it after this lesson. It covers the main thinkers and how ideas spread through print and public debate."},
    {book:"ospol", where:"Chapter 3, section 3.2 “The Laws of Nature and the Social Contract”", note:"Political Science, Unit 17 uses this section for Locke, Hobbes and Rousseau."}
   ],
   sources:[{t:"Bristow, W. (2017), Enlightenment, Stanford Encyclopedia of Philosophy (peer-reviewed reference work)", url:"https://plato.stanford.edu/entries/enlightenment/"},{t:"Ragep, F. J. (2007), Copernicus and His Islamic Predecessors: Some Historical Remarks, Filozofski Vestnik 25(2)", url:"https://ojs.zrc-sazu.si/filozofski-vestnik/article/view/3204"},{t:"Palter, R. (1995), Hume and Prejudice, Hume Studies 21(1): 3–23", url:"https://doi.org/10.1353/hms.2011.0095"},{t:"John Locke’s Royal African Company and Bahamas Adventurer Slave Stock (2025), History of Political Thought 46(2): 259–284", url:"https://research.nu.edu.kz/en/publications/john-lockes-royal-african-company-and-bahamas-adventurer-slave-st/"},{t:"Conrad, S. (2012), Enlightenment in Global History: A Historiographical Critique, American Historical Review 117(4): 999–1027", url:"https://doi.org/10.1093/ahr/117.4.999"},{t:"Princeton University Library: İbrahim Müteferrika and the first Ottoman Turkish press", url:"https://blogs.princeton.edu/wp-content/uploads/sites/19/mt/Mut-NESnewsletter2009.9.22.09b.pdf"},{t:"National Diet Library (Japan), Japan–Netherlands Exchange: Kaitai Shinsho (1774)", url:"https://ndl.go.jp/nichiran/e/data/R/042/042-001r.html"},{t:"Galileo, G. (1610), Sidereus Nuncius, title page (University of Oxford, Cabinet)", url:"https://www.cabinet.ox.ac.uk/node/6002"},{t:"OpenStax (2022), World History Volume 2, 7.1 The Enlightenment", url:"https://openstax.org/books/world-history-volume-2/pages/7-1-the-enlightenment"}]
  },
  /* ===================== LESSON 7 · The age of revolutions ===================== */
  {id:"e2u11-l7", title:"The age of revolutions: America, France, Haiti and Latin America", minutes:90,
   hook:{q:"Which was the first independent state in the Americas to end slavery completely?", options:["The United States (1776)","Haiti (1804)","Mexico (1821)","Brazil (1822)"], answer:1, reveal:"**Haiti, in 1804.** It was founded by people who had freed themselves from slavery in the French colony of Saint-Domingue. The United States kept slavery until 1865, and Brazil until 1888. Revolutions in this period spoke of liberty and rights, but they gave those rights to very different groups. This lesson compares four of them and asks, for each: who gained, and who did not?"},
   goals:[
     "Explain the long-term and short-term causes of the Atlantic revolutions",
     "Describe the American and French Revolutions, their key documents and their limits",
     "Explain the Haitian Revolution as a fight against slavery and colonial rule. Describe its costs, including the payment France demanded",
     "Describe how Latin America won independence. Compare who gained rights in each revolution"
   ],
   learn:[
    {h:"“The tree of liberty”", body:[
      {lead:"In June 1802, French officers in Saint-Domingue invited Toussaint Louverture to a meeting, then arrested him."},
      "Toussaint had been born enslaved in the colony. He had become the leading general of the revolution against slavery, and in 1801 he issued a constitution for the colony that banned slavery forever.",
      "Napoleon’s government saw him as an obstacle to restoring French control. As he was put on a ship to France, according to accounts of the time, Toussaint warned his captors that by overthrowing him they had cut down only the trunk of the tree of liberty in Saint-Domingue. It would grow again from the roots, he said, because they were many and deep.",
      "He died in a cold prison cell at the Fort de Joux, in eastern France, in April 1803. Within a year, the army of formerly enslaved people that he had led defeated the French and founded Haiti.",
      "This lesson compares four revolutions of this age, and asks of each: who gained freedom, and who did not?"
    ]},
    {h:"An age of revolutions", body:[
      {lead:"Between the 1770s and the 1820s, revolutions changed the governments of most of the Atlantic world."},
      "Historians call these the [[atlantic-revolutions|Atlantic revolutions]], or the age of revolutions. They included the American Revolution (1775–1783) and the French Revolution (from 1789). They also included the Haitian Revolution (1791–1804) and the wars of independence in Spanish America (1808–1826). Brazil split from Portugal in 1822.",
      "Unit 9 explained the difference between long-term and short-term causes. Both mattered here.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u11-l7-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text x="170" y="22" text-anchor="middle">Long-term causes</text><rect class="d-soft" x="10" y="32" width="100" height="56" rx="8" stroke-width="2"/><text class="s" x="60" y="56" text-anchor="middle">Enlightenment</text><text class="s" x="60" y="72" text-anchor="middle">ideas of rights</text><rect class="d-soft" x="120" y="32" width="100" height="56" rx="8" stroke-width="2"/><text class="s" x="170" y="56" text-anchor="middle">war debts and</text><text class="s" x="170" y="72" text-anchor="middle">new taxes</text><rect class="d-soft" x="230" y="32" width="100" height="56" rx="8" stroke-width="2"/><text class="s" x="280" y="56" text-anchor="middle">unequal rights</text><text class="s" x="280" y="72" text-anchor="middle">and slavery</text><text x="170" y="124" text-anchor="middle">Short-term triggers</text><rect class="d-gold" x="80" y="134" width="180" height="72" rx="8" stroke-width="2"/><text class="s" x="170" y="156" text-anchor="middle">a tax law, a debt crisis,</text><text class="s" x="170" y="174" text-anchor="middle">news from abroad,</text><text class="s" x="170" y="192" text-anchor="middle">a king overthrown</text><rect class="d-rose" x="70" y="240" width="200" height="50" rx="10" stroke-width="2"/><text x="170" y="270" text-anchor="middle">Revolution</text><path class="d-ink" d="M50 90 L88 236" stroke-width="2" marker-end="url(#e2u11-l7-ar)"/><path class="d-ink" d="M170 90 L170 108" stroke-width="2"/><path class="d-ink" d="M290 90 L252 236" stroke-width="2" marker-end="url(#e2u11-l7-ar)"/><path class="d-ink" d="M170 208 L170 236" stroke-width="2" marker-end="url(#e2u11-l7-ar)"/></svg>', alt:"A causes diagram. Three long-term causes at the top: Enlightenment ideas of rights, war debts and new taxes, and unequal rights and slavery. A short-term trigger box in the middle: a tax law, a debt crisis, news from abroad, a king overthrown. Arrows lead from all of them to a box marked Revolution.", cap:"Long-term causes made revolution possible; short-term triggers set it off."},
      "One long-term cause linked them all: war debt. The Seven Years’ War (1756–1763) was fought in Europe, North America, the Caribbean, West Africa and India. It left Britain, France and Spain with huge debts. Each tried to raise taxes from its subjects or colonies, and each met resistance.",
      {h:"Your turn 1"},
      "Make a table with four rows: American, French, Haitian, Latin American. Add three columns: **who led**, **who gained rights**, **who did not**. Fill it in as you read."
    ]},
    {h:"The American Revolution (1775–1783)", body:[
      "After 1763, the British Parliament taxed its North American colonies, for example with the Stamp Act of 1765. Many colonists protested that they had no representatives in Parliament. Fighting began in 1775. On July 4, 1776, the Continental Congress approved the Declaration of Independence. It said that “all men are created equal” and have rights to “Life, Liberty and the pursuit of Happiness”. With French and Spanish help, the colonists won. Britain recognized the United States in the Treaty of Paris (1783). The Constitution of 1787 created a federal republic.",
      "**Who gained?** Mostly white men with property, who could now vote and hold office in many states.",
      "**Who did not?** About one in five people in the new country was enslaved. The Constitution protected slavery, for example by counting each enslaved person as three-fifths of a person when dividing seats in Congress, and by allowing the slave trade until 1808. Some enslaved people escaped to the British side, which had promised freedom to those who joined it. Indigenous nations lost the protection of British limits on settlement, and the new government took much of their land. Women could not vote, except for a short time in New Jersey."
    ]},
    {h:"The French Revolution (from 1789)", body:[
      "France was nearly bankrupt, partly from paying for the American war. In May 1789, King Louis XVI called the Estates-General, an old assembly, to approve new taxes. The representatives of the common people declared themselves a National Assembly. On July 14, crowds in Paris stormed the Bastille, a royal fortress and prison. In August the Assembly ended many privileges of the nobles. It adopted the [[rights-of-man-declaration|Declaration of the Rights of Man and of the Citizen]], which said that “men are born and remain free and equal in rights”.",
      "The revolution grew more radical. France became a republic in 1792, and the king was executed in January 1793. During the Terror (1793–1794), the Committee of Public Safety, with Maximilien Robespierre as a leading member, had about 17,000 people officially executed. Many more died in prisons and in the civil war in the Vendée region, where historians debate the number of deaths. In 1799, the general Napoleon Bonaparte took power in a coup, and in 1804 he made himself emperor.",
      "**Who gained?** Peasants were freed from feudal dues. Protestants and Jews gained equal citizenship. The law treated all male citizens as equal.",
      "**Who did not?** Women did not gain political rights; French women won the vote only in 1944. In the colonies, the government abolished slavery only in 1794, under pressure from the revolt in Saint-Domingue. Napoleon restored it in 1802."
    ]},
    {h:"The Haitian Revolution (1791–1804)", body:[
      "Saint-Domingue was France’s richest colony. According to OpenStax, it produced about 40 percent of the sugar and nearly half the coffee that Europe imported. Around 1789 it held about 500,000 enslaved people, about 40,000 white people and about 30,000 free people of color.",
      "In August 1791, enslaved people in the north planned a rising at a meeting at Bois Caïman, and the revolt spread fast. François-Dominique Toussaint Louverture, who had been enslaved, became its leading general. France abolished slavery in 1794. Toussaint defeated British and Spanish invasions and governed the colony. In 1802, Napoleon sent a large army to restore French control and slavery. French forces seized Toussaint, who died in a French prison in April 1803. His successor, Jean-Jacques Dessalines, defeated the French, and on January 1, 1804 declared the independent state of [[haitian-revolution|Haiti]], taking a Taíno name for the island.",
      "The arrest in the opening scene was part of Napoleon’s plan to restore French control and slavery. Toussaint’s words proved right: the fight went on without him.",
      "Haiti was the first state in the Americas created by people who had freed themselves from slavery. The cost was high. Many countries refused to recognize it; the United States waited until 1862. In 1825, King Charles X of France demanded 150 million francs to compensate former colonists, backed by warships. France later reduced the sum to 90 million. Haiti finished paying this debt in 1878, according to the National Library of France, and paid off the loans it took to pay it in the 20th century. Historians and economists debate how much this debt held back Haiti’s development, but they agree it took a large share of its revenue for decades.",
      {ex:"Task: compare the French demand with Haiti’s means.\n\n1. Find the sum: 150 million francs in 1825, cut to 90 million in 1838.\n2. Find a comparison: the National Library of France notes that 150 million francs was equal to about 15 percent of France’s yearly revenue, and at least ten times Haiti’s.\n3. Conclude: a new state was asked to pay its former colonizer more than ten years of its own revenue for its freedom.\n\nCommon mistake: describing the payment as a normal debt. It was imposed under threat of force as a condition of recognition.", label:"Example: the price of recognition"},
      {h:"A lost document found"},
      "Haiti’s Act of Independence was read aloud on January 1, 1804, and printed soon after. But for two centuries, historians knew of no original printed copy in any archive.",
      {table:[["Year","What happened"],["1804","Dessalines’s government prints the declaration as a short pamphlet and sends copies abroad."],["2010","Julia Gaffield, a graduate student at Duke University, finds a printed copy in the UK National Archives."],["Today","The copy is kept at the National Archives in Kew, near London."]]}
    ]},
    {h:"Independence in Latin America (1808–1826)", body:[
      "In 1808, Napoleon invaded Spain and removed its king. In Spanish America, local councils took power in the king’s name, and many soon declared independence. Most leaders were [[criollo|criollos]] (creoles): people of Spanish descent born in the Americas, who resented that top posts went to people born in Spain.",
      {list:[
        "In Mexico, the priest Miguel Hidalgo called for revolt on September 16, 1810. Thousands of Indigenous and mestizo people followed him. Royalist forces defeated and executed him. Independence came in 1821, under a plan agreed by conservative and rebel leaders.",
        "In South America, Simón Bolívar led campaigns in the north, and José de San Martín in the south. In 1816 Haiti’s president, Alexandre Pétion, gave Bolívar weapons, ammunition and soldiers on condition that he free enslaved people. The Battle of Ayacucho (1824) ended Spanish rule in South America.",
        "Brazil took a different path. The Portuguese royal family had fled there in 1808. In 1822, the king’s son declared Brazil independent and became Emperor Pedro I. Brazil stayed a monarchy, with slavery, until 1889 and 1888."
      ]},
      "**Who gained?** Criollo elites gained power. Several new states ended slavery gradually, from the 1820s to the 1850s, and some ended the special tribute paid by Indigenous people.",
      "**Who did not?** Many Indigenous communities lost land under new laws, and most people of African and Indigenous descent remained poor and without political power.",
      {table:[["Revolution","Who gained most","Who was left out"],["American","White men with property","Enslaved people, Indigenous nations, women"],["French","Male citizens, peasants, religious minorities","Women; slavery restored in colonies in 1802"],["Haitian","Formerly enslaved people","Paid a heavy price; isolated for decades"],["Latin American","Criollo elites","Many Indigenous and Afro-descended people"]]}
    ]},
    {h:"Where you’ll see this: holidays and documents", body:[
      {table:[["Date","What people mark"],["January 1","Haiti’s Independence Day. Many Haitian families eat *soup joumou*, a pumpkin soup that, according to tradition, enslaved people had not been allowed to eat. UNESCO added it to its list of intangible cultural heritage in 2021."],["July 4","Independence Day in the United States, the date of the 1776 Declaration"],["July 14","France’s national day, which recalls the storming of the Bastille"],["September 15–16","In Mexico, the president repeats Hidalgo’s call, *el Grito*, on the night of September 15. The 16th is Independence Day."]]},
      "Many documents in this lesson, such as the Declaration of Independence and the Declaration of the Rights of Man, can be read online."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The American Revolution gave equal rights to everyone.","It protected slavery and excluded women and Indigenous nations."],["The French Revolution ended slavery for good.","France ended slavery in 1794, under pressure from Saint-Domingue. Napoleon brought it back in 1802, until 1848."],["The Haitian Revolution was a copy of the French one.","Enslaved people led it against slavery itself, and it went further than France on equality."],["Latin American independence freed everyone.","Mainly criollo elites gained power. Slavery ended slowly, and many Native communities lost land."],["Revolutions happen because of one cause.","Long-term causes (ideas, debts, inequality) and short-term triggers worked together."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["atlantic-revolutions","rights-of-man-declaration","haitian-revolution","criollo"]}
    ]}
   ],
   try:[
    {id:"e2u11-l7-x1", after:1, type:"sort", q:"Is each one a long-term cause or a short-term trigger of the Atlantic revolutions?", buckets:["Long-term cause","Short-term trigger"], items:[
      {t:"Enlightenment ideas about natural rights", b:0, why:"These ideas developed over decades."},
      {t:"Debts from the Seven Years’ War", b:0, why:"The debts built up over years and shaped tax policy for decades."},
      {t:"Laws that excluded people of color and enslaved people", b:0, why:"These inequalities were long-standing."},
      {t:"Napoleon’s invasion of Spain in 1808", b:1, why:"This sudden event set off the crisis in Spanish America."},
      {t:"The king calling the Estates-General in 1789", b:1, why:"This meeting opened the way to the French Revolution."}
    ]},
    {id:"e2u11-l7-x2", after:3, type:"mcq", q:"How did the US Constitution of 1787 treat slavery?", options:[
      {t:"It abolished slavery in every state.", why:"Slavery was abolished in the US only in 1865."},
      {t:"It protected slavery, for example with the three-fifths clause.", ok:true, why:"Right. It also allowed the slave trade until 1808."},
      {t:"It did not apply to any state with slavery.", why:"It applied to all states, and it contained clauses that protected slavery."},
      {t:"It gave enslaved people the right to vote.", why:"Enslaved people had no political rights."}
    ]},
    {id:"e2u11-l7-x3", after:4, type:"order", q:"Put these events of the Haitian Revolution in order.", items:[
      {t:"Enslaved people plan a rising at Bois Caïman", why:"August 1791."},
      {t:"France abolishes slavery in its colonies", why:"1794, under pressure from the revolt."},
      {t:"Napoleon sends an army to restore French control and slavery", why:"1802."},
      {t:"Toussaint Louverture dies in a French prison", why:"April 1803."},
      {t:"Dessalines declares Haiti independent", why:"January 1, 1804."},
      {t:"France demands 150 million francs from Haiti", why:"1825, under King Charles X."}
    ]},
    {id:"e2u11-l7-x4", after:4, type:"number", q:"France demanded 150 million francs in 1825 and reduced it to 90 million in 1838. By what percentage was the demand reduced?", answer:40, tol:0.5, unit:"%", why:"150 − 90 = 60 million. 60 ÷ 150 = 0.4, which is 40%.", wrongs:[{v:60, tol:0.5, why:"60 is the reduction in millions of francs, not the percentage. Divide 60 by 150."},{v:67, tol:1, why:"It looks as if you divided 60 by 90. Divide by the original sum, 150."},{v:166.7, tol:1, why:"It looks as if you divided 150 by 90. The reduction is 60 out of 150."}]},
    {id:"e2u11-l7-x5", after:5, type:"match", q:"Match each leader with their revolution and role.", pairs:[
      ["Toussaint Louverture","Formerly enslaved general who led the Saint-Domingue revolution","He died in a French prison in 1803."],
      ["Jean-Jacques Dessalines","Declared Haiti’s independence in 1804","He defeated Napoleon’s army."],
      ["Miguel Hidalgo","Priest who called for revolt in Mexico in 1810","He was captured and executed; independence came in 1821."],
      ["Simón Bolívar","Led independence campaigns in northern South America","Haiti’s president Pétion helped him on condition that he free enslaved people."],
      ["Maximilien Robespierre","Leading member of the Committee of Public Safety during the Terror","About 17,000 people were officially executed in 1793–1794."]
    ]},
    {id:"e2u11-l7-x6", after:7, type:"explain", q:"Compare the American and Haitian Revolutions: who led each one, and who gained freedom or rights?", size:"3–5 sentences", model:"White colonists led the American Revolution. Many of them owned property, and some owned enslaved people. It gave white men with property new political rights. But it kept slavery and left out women and Indigenous nations. People who were or had been enslaved, such as Toussaint Louverture and Dessalines, led the Haitian Revolution. It ended slavery and created the first state in the Americas founded by people who had freed themselves. Haiti then paid a heavy price, including the payment France demanded in 1825.", points:["Names who led each revolution","Says the American Revolution kept slavery","Says the Haitian Revolution ended slavery","Mentions a cost or limit of each"]}
   ],
   apply:{
    intro:"These tasks compare primary sources, all free online.",
    tasks:[
     {t:"Compare two declarations", how:[
       "Find the opening of the US Declaration of Independence (1776) on the US National Archives website. Then find the French Declaration of the Rights of Man and of the Citizen (1789) on a government or university website.",
       "Copy one sentence from each that talks about equality or rights.",
       "For each, ask: who wrote it, for whom, and who was not included in practice?"
     ], write:"1776 sentence… who was left out in practice… 1789 sentence… who was left out in practice… What surprised me…"},
     {t:"Read the Haitian Declaration of Independence", how:[
       "Find the text of Haiti’s Declaration of Independence (January 1, 1804) in an English translation from a university or archive website. The UK National Archives holds a printed copy.",
       "Note who signed it and what the authors say about France and about freedom.",
       "Compare one idea with the 1776 or 1789 declaration."
     ], write:"Who issued it… main points… one idea compared with 1776 or 1789…"}
    ],
    proof:"A comparison of sentences from two declarations, with who was left out. Notes on Haiti’s Declaration of Independence."
   },
   read:[
    {book:"owh2", where:"Chapter 7 “Revolutions in Europe and North America”, section 7.3 “Revolutions: America, France, and Haiti”, and Chapter 8 “Revolutions in Latin America”, sections 8.1 “Revolution for Whom?” to 8.4 “Portuguese South America”", note:"Read it after this lesson. Section 8.1 asks the same question as this lesson."}
   ],
   sources:[{t:"Ott, T. O. (2024), The Haitian Revolution, 1789–1804, University of Tennessee Press", url:"https://muse.jhu.edu/book/134517"},{t:"Oosterlinck, K., Panizza, U., Weidemaier, M. and Gulati, M. (2022), The Odious Haitian Independence Debt, Journal of Globalization and Development 13(2): 339–378", url:"https://doi.org/10.1515/jgd-2021-0057"},{t:"Bibliothèque nationale de France (2023), Haiti’s independence debt, France–Amériques heritage portal", url:"https://heritage.bnf.fr/france-ameriques/en/haiti-independence-debt-article"},{t:"Duke University (2010), Julia Gaffield’s discovery of the printed Haitian Declaration of Independence", url:"https://today.duke.edu/showcase/haitideclaration/juliasdiscovery.html"},{t:"Stieber, C., Pétion and Bolívar, Island Luminous: Fifty Years of Haitian History, Florida International University", url:"https://islandluminous.fiu.edu/part03-slide03.html"},{t:"US Department of State, Office of the Historian: A Guide to the United States’ History of Recognition, Haiti", url:"https://history.state.gov/countries/haiti"},{t:"OpenStax (2022), World History Volume 2, 7.3 Revolutions: America, France, and Haiti", url:"https://openstax.org/books/world-history-volume-2/pages/7-3-revolutions-america-france-and-haiti"}]
  },
  /* ===================== LESSON 8 · The Industrial Revolution ===================== */
  {id:"e2u11-l8", title:"The Industrial Revolution: why Britain first, and how it spread", minutes:90,
   hook:{q:"Around 1700, which region was the world’s largest exporter of cotton cloth?", options:["Britain","India","France","The United States"], answer:1, reveal:"**India.** Indian weavers made fine, colorful cotton cloth that sold across Asia, Africa and Europe. British manufacturers could not compete, and Parliament passed laws in 1700 and 1721 to keep Indian cloth out of the British market. A century later, British factories using machines and coal were exporting cotton cloth to the world, including India. This lesson asks how that happened, and why it began in Britain."},
   goals:[
     "Describe what changed in energy, work and production during the Industrial Revolution. Give key inventions and dates",
     "Explain how the cotton trade tied British mills to Indian weavers and to enslaved workers in the Americas",
     "Compare the main explanations for why industrialization began in Britain, and say what each one’s critics argue",
     "Describe how industry spread to other regions, including Meiji Japan, and what it did to the environment"
   ],
   learn:[
    {h:"A young woman at the Tomioka mill", body:[
      {lead:"In the 1870s, a young woman named Wada Ei went to work at the new Tomioka Silk Mill in Japan."},
      "The Meiji government had opened the mill the year before, with French machines and French experts. It needed young women to learn the new methods and then teach them in other parts of Japan.",
      "Finding them was hard. Many families feared a rumor that the foreigners drank the blood of Japanese workers. The rumor probably began because the French staff drank red wine. To calm families, the official who ran the mill, Odaka, brought in his own daughter.",
      "Wada later wrote a diary about the workers’ life at the mill.",
      "Her story shows that the Industrial Revolution was not only about British inventors. It was also about workers, many of them young women, in many countries. This lesson asks how industry began in Britain and how it spread."
    ]},
    {h:"What changed", body:[
      {lead:"For most of history, almost all energy came from human and animal muscle, wind, water and wood. The Industrial Revolution added coal."},
      "The [[industrial-revolution|Industrial Revolution]] was a shift in how goods were made. It started in Britain around the 1760s. Before it, people made goods by hand at home or in small workshops. After it, machines in factories made them, using new sources of power. It spread to other regions in the 1800s and is still spreading today.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-soft" x="10" y="10" width="155" height="280" rx="10" stroke-width="2"/><text x="87" y="36" text-anchor="middle">Before</text><text class="s" x="22" y="66">Power: muscle, water,</text><text class="s" x="22" y="82">wind, wood</text><text class="s" x="22" y="110">Work: at home or in</text><text class="s" x="22" y="126">small workshops</text><text class="s" x="22" y="154">Pace: set by seasons</text><text class="s" x="22" y="170">and daylight</text><text class="s" x="22" y="198">Transport: horse,</text><text class="s" x="22" y="214">sail, river boat</text><text class="s" x="22" y="242">Most people: farmers</text><rect class="d-gold" x="175" y="10" width="155" height="280" rx="10" stroke-width="2"/><text x="252" y="36" text-anchor="middle">After</text><text class="s" x="187" y="66">Power: coal and</text><text class="s" x="187" y="82">steam engines</text><text class="s" x="187" y="110">Work: in factories,</text><text class="s" x="187" y="126">mines and mills</text><text class="s" x="187" y="154">Pace: set by clocks</text><text class="s" x="187" y="170">and machines</text><text class="s" x="187" y="198">Transport: railway,</text><text class="s" x="187" y="214">steamship</text><text class="s" x="187" y="242">More people: in cities</text><text class="s" x="187" y="258">and wage work</text></svg>', alt:"Two columns compare life before and after industry. Before: power came from muscle, water, wind and wood. Work was done at home or in small workshops. The pace was set by seasons and daylight. People traveled by horse, sail and river boat. Most people were farmers. After: power came from coal and steam engines. Work moved to factories, mines and mills. Clocks and machines set the pace. People traveled by railway and steamship. More people lived in cities and worked for wages.", cap:"Industrial change, before and after. The shift took generations and happened at different times in different places."},
      {list:[
        "**1712**: Thomas Newcomen’s steam engine pumps water out of mines.",
        "**1760s**: James Hargreaves’s spinning jenny lets one worker spin many threads at once.",
        "**1769**: James Watt patents a more efficient steam engine. Richard Arkwright patents the water frame, a spinning machine driven by water power.",
        "**1771**: Arkwright opens a cotton mill at Cromford, an early example of the [[factory-system|factory system]]. The Derwent Valley mills are now a UNESCO World Heritage site.",
        "**1825 and 1830**: The Stockton and Darlington Railway, then the Liverpool and Manchester Railway, run steam trains."
      ]},
      "The [[steam-engine|steam engine]] mattered because it turned coal into motion anywhere, not only beside a fast river. It drove pumps, mills, trains and ships.",
      {h:"Your turn 1"},
      "Look around the room you are in. Choose three objects. For each, guess whether it was made mainly by hand or by machine, and where its energy came from. Keep the note."
    ]},
    {h:"Cotton: a global industry", body:[
      "Cotton was the leading industry in Britain’s early factories. It tied together three continents.",
      {list:[
        "**India.** Indian weavers had dominated the world cloth trade. The British Parliament banned many imports of Indian printed cotton cloth with the Calico Acts of 1700 and 1721, protecting British producers while they learned to compete.",
        "**The Americas.** British mills needed raw cotton. From the early 1800s, most of it came from the southern United States, where enslaved people grew and picked it. The historian Sven Beckert calls this system “war capitalism”: industry built on land taken from Indigenous peoples and on enslaved labor.",
        "**Britain.** Mills in Lancashire spun and wove the cotton with machines, and sold the cloth around the world, including in India."
      ]},
      "So the new factories were not separate from slavery and empire. They were connected to them through the raw material they used and the markets they sold to. Lesson 11 returns to what this meant for Indian weavers.",
      {h:"When the cotton stopped: Lancashire, 1861–1865"},
      "During the US Civil War (1861–1865), the Union navy blockaded the ports of the Southern states, and little raw cotton reached Britain. In 1861 many Southern planters and officials had also held back cotton on purpose, hoping to pressure Britain to support the Confederacy. Many Lancashire mills closed or cut hours, and many thousands of workers lost all or part of their pay. Historians call this the Lancashire Cotton Famine.",
      {table:[["Date","Event"],["December 31, 1862","At a meeting in Manchester’s Free Trade Hall, workers vote to support the Union and the end of slavery, though the blockade had cost many of them their work."],["January 19, 1863","President Abraham Lincoln writes to the “working-men of Manchester”, praising their stand."],["Today","A monument in Manchester shows words from both the workers’ message and Lincoln’s letter."]]},
      "Not everyone shared this view, and Confederate flags flew in many cotton towns. But the Manchester letter shows how closely cotton tied British workers to enslaved people in the Americas."
    ]},
    {h:"Why Britain first? The main explanations", body:[
      "Historians and economists have debated this question for a long time. They agree on what happened. They disagree on which causes mattered most.",
      {table:[["Explanation","Main argument","Critics say"],["High wages, cheap coal (Robert Allen, 2009)","Wages were high and coal was cheap in Britain, so it paid to invent machines that saved labor and used coal.","Market size and other factors matter too; coal did not drive early cotton inventions."],["Useful knowledge (Joel Mokyr, 2009)","An “industrial Enlightenment” spread practical science among skilled workers and engineers.","Hard to measure; similar ideas existed elsewhere."],["Institutions (Douglass North and Barry Weingast, 1989)","After 1688, Parliament limited the crown, which made property and loans more secure.","Many states had secure property without industrializing."],["Coal and colonies (Kenneth Pomeranz, 2000)","Britain was not unusual before 1750. Easy coal and American land, worked by enslaved people, freed it from limits on land and energy.","Some argue Britain was already richer than China’s richest regions earlier."],["Slavery’s profits (Eric Williams, 1944)","Profits from slavery and the slave trade helped finance industry.","Some estimates show these profits were a small share of investment; others stress the cotton and markets slavery supplied."]]},
      "Pomeranz’s book made a term famous: the [[great-divergence|Great Divergence]], the moment when western Europe’s economies pulled ahead of the richest regions of Asia. Pomeranz placed it after about 1750. Others place it earlier.",
      "In 2010 the economic historian Nicholas Crafts argued that Allen’s and Mokyr’s ideas are “complementary rather than competing”. In other words, each can explain part of the story. Many historians now combine several of these causes.",
      {ex:"Question: “Was the Industrial Revolution caused by coal?”\n\n1. List the evidence for: Britain had coal near the surface and near water transport; steam engines ran on coal.\n2. List the evidence against: the first cotton machines ran on water power; China also had coal, though far from its main economic centers.\n3. Answer carefully: “Cheap, accessible coal was one important cause, which most historians combine with high wages, useful knowledge, institutions and access to colonial resources.”\n\nCommon mistake: choosing one cause and treating the others as wrong.", label:"Example: weighing one explanation"}
    ]},
    {h:"Industry spreads", body:[
      "Other countries built industries in the 1800s. Often the state helped, and they borrowed British machines and engineers.",
      {list:[
        "**Belgium, France and the German states** built coal mines, ironworks and railways from the 1820s to the 1860s.",
        "**The United States** built textile mills in New England from the 1810s and 1820s, and later huge steel and oil industries.",
        "**Egypt**, under its ruler Muhammad Ali, built state-owned textile factories in the 1820s and 1830s.",
        "**India**: the first cotton mill in Bombay (now Mumbai) opened in 1854, owned by Indian entrepreneurs.",
        "**Russia** freed its serfs in 1861 and built heavy industry and railways, especially in the 1890s."
      ]},
      "**Japan** is a striking case. After the [[meiji-restoration|Meiji Restoration]] of 1868, the new government set out to build industry quickly. One aim was to make Japan strong enough to resist Western powers, which had forced unequal treaties on it in the 1850s. It sent officials abroad to study, hired foreign experts and built model factories. In 1872 it opened the Tomioka Silk Mill with French machinery and expertise. UNESCO notes that Tomioka helped make Japan the world’s leading exporter of raw silk. Japan’s first railway also opened in 1872. Many state factories were later sold to private companies.",
      "Wada Ei, from the opening scene, was one of the women trained at Tomioka.",
      "From about 1870, a [[second-industrial-revolution|Second Industrial Revolution]] brought steel, new chemicals, electric power, the telephone and the oil engine. Germany and the United States led it."
    ]},
    {h:"The costs to the environment", body:[
      "Coal smoke filled industrial cities. Factories and mines poured waste into rivers. In Japan, waste from the Ashio copper mine poisoned rivers and farmland in the 1880s and 1890s. A member of parliament, Tanaka Shōzō, campaigned for the farmers for years. Such conflicts were early versions of today’s debates about pollution and who pays for it.",
      "Burning coal also began the long rise in carbon dioxide in the atmosphere that drives climate change today."
    ]},
    {h:"Where you’ll see this: watts and carbon", body:[
      {table:[["What you see","How it links to this lesson"],["“W” on a charger or a light bulb","The watt, the unit of power, is named after James Watt."],["“Horsepower” for cars and engines","Watt developed the idea of horsepower as a unit of power."],["News about carbon dioxide","The scientist Charles David Keeling began measuring carbon dioxide in the air at Mauna Loa, Hawaiʻi, in 1958. Levels rose from 313 parts per million then to more than 400 by 2013. Before the Industrial Revolution, they were about 280."],["World Heritage lists","Both the Tomioka Silk Mill and the Derwent Valley Mills of Cromford are UNESCO World Heritage sites."]]}
    ]},
    {h:"Common misconceptions", body:[
      "**Your turn 1, checked.** Almost every object in a modern room was made by machine, and most of the energy came from fossil fuels or electricity. In 1700 the answer would have been the opposite.",
      {table:[["Misconception","Closer to the truth"],["The Industrial Revolution happened suddenly.","It took generations, and the fastest growth came after 1820."],["Britain industrialized alone, through its own genius.","It depended on Indian cloth as a model, American cotton grown by enslaved people, and world markets."],["There is one agreed reason why Britain was first.","Historians debate several explanations and often combine them."],["Only Western countries industrialized before 1900.","Japan industrialized fast after 1868; India, Egypt and Russia also built factories."],["Industry was only about machines.","It also changed where people lived, how they worked, and the environment."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["industrial-revolution","factory-system","steam-engine","great-divergence","second-industrial-revolution"]}
    ]}
   ],
   try:[
    {id:"e2u11-l8-x1", after:1, type:"order", q:"Put these steps of early industrialization in Britain in order.", items:[
      {t:"Newcomen’s steam engine pumps water from mines", why:"1712."},
      {t:"Hargreaves’s spinning jenny appears", why:"The 1760s."},
      {t:"Watt patents his more efficient steam engine", why:"1769."},
      {t:"Arkwright opens his mill at Cromford", why:"1771."},
      {t:"The Liverpool and Manchester Railway opens", why:"1830."}
    ]},
    {id:"e2u11-l8-x2", after:2, type:"mcq", q:"How was British cotton manufacturing linked to slavery?", options:[
      {t:"British mills used no imported raw cotton.", why:"Cotton does not grow in Britain’s climate; it was all imported."},
      {t:"Their raw cotton was grown by enslaved people in the US South.", ok:true, why:"Right. Factories in Britain depended on enslaved labor in the Americas."},
      {t:"Enslaved people worked in the British mills themselves.", why:"Mill workers in Britain were waged, often children. The link was through raw cotton."},
      {t:"Cotton was grown only in India.", why:"India grew cotton, but most of Britain’s raw cotton came from the US South."}
    ]},
    {id:"e2u11-l8-x3", after:3, type:"match", q:"Match each historian with their main explanation for why Britain industrialized first.", pairs:[
      ["Robert Allen","High wages and cheap coal made labor-saving machines profitable","His 2009 book argues it “paid to invent it there”."],
      ["Joel Mokyr","An “industrial Enlightenment” spread useful knowledge","His 2009 book is *The Enlightened Economy*."],
      ["Kenneth Pomeranz","Coal and colonies released Britain from limits on land and energy","His 2000 book made the term “Great Divergence” widely used."],
      ["Eric Williams","Profits from slavery helped finance industry","His 1944 book is *Capitalism and Slavery*."]
    ]},
    {id:"e2u11-l8-x4", after:3, type:"spot", q:"A student wrote this summary of the debate. Tap the parts that misrepresent it.", ask:"misrepresents the debate", parts:[
      {t:"Historians agree on what happened in Britain after 1760.", flag:false, why:"This is fair; the debate is about causes."},
      " ",
      {t:"Allen has proved that coal was the only cause.", flag:true, why:"Allen stresses high wages and cheap energy together, and others add more causes."},
      " ",
      {t:"Pomeranz compared Britain with China’s richest regions.", flag:false, why:"This is accurate."},
      " ",
      {t:"Crafts argued that Allen and Mokyr can both be partly right.", flag:false, why:"He called them “complementary rather than competing”."},
      " ",
      {t:"Slavery had nothing to do with industry, as everyone now agrees.", flag:true, why:"Historians still debate how much slavery’s profits mattered. Many stress the cotton that enslaved people grew."}
    ]},
    {id:"e2u11-l8-x5", after:4, type:"sort", q:"Sort these examples of industrial growth by region.", buckets:["Asia","Africa or the Middle East","Europe or the Americas"], items:[
      {t:"The Tomioka Silk Mill opens with French machinery (1872)", b:0, why:"Tomioka is in Japan."},
      {t:"Bombay’s first cotton mill opens (1854)", b:0, why:"Bombay (Mumbai) is in India."},
      {t:"Muhammad Ali’s state textile factories (1820s–1830s)", b:1, why:"These were in Egypt."},
      {t:"New England textile mills (1810s–1820s)", b:2, why:"New England is in the United States."},
      {t:"Belgium’s first railways and ironworks (1830s)", b:2, why:"Belgium is in Europe. It was one of the first countries to industrialize after Britain."}
    ]},
    {id:"e2u11-l8-x6", after:7, type:"explain", q:"Explain why many historians say the Industrial Revolution in Britain was a world event, not only a British one.", size:"3–5 sentences", model:"British factories depended on other parts of the world. The cotton industry copied Indian cloth, which Parliament had kept out of Britain with the Calico Acts. Its raw cotton came mostly from the southern United States, grown by enslaved people on land taken from Indigenous peoples. British cloth was then sold in markets around the world, including India. Some historians, such as Pomeranz, also argue that colonial resources were a key reason Britain could grow beyond its own limits of land and energy.", points:["Mentions India (Indian cloth or the Calico Acts)","Mentions raw cotton grown by enslaved people","Mentions world markets","Refers to at least one historian’s argument"]}
   ],
   apply:{
    intro:"These tasks use free public sources and your own surroundings.",
    tasks:[
     {t:"Visit an industrial heritage site online", how:[
       "Find the UNESCO World Heritage page for one industrial site. Examples are the Derwent Valley Mills (UK), the Tomioka Silk Mill (Japan), the Ironbridge Gorge (UK), the Völklingen Ironworks (Germany) and the Sewell Mining Town (Chile).",
       "Note when it was built, by whom, and what it produced.",
       "Note whose work the page describes: owners, engineers or workers."
     ], write:"Site… built by… when… product… whose work is described… whose is missing…"},
     {t:"Trace one object’s energy", how:[
       "Choose one object you use every day, such as a cotton shirt.",
       "List the steps from raw material to your hands: growing, spinning, weaving, sewing, shipping.",
       "For each step, write whether it is mostly done by hand or by machine today, and what powers it."
     ], write:"Object… steps… by hand or machine… energy source… What would change if it were 1700…"}
    ],
    proof:"Notes on one industrial heritage site (who built it, when, whose work is described) and a traced object showing each step and its energy source."
   },
   read:[
    {book:"owh2", where:"Chapter 6 “Colonization and Economic Expansion”, section 6.3 “Capitalism and the First Industrial Revolution”, and Chapter 9, section 9.1 “The Second Industrial Revolution”", note:"Read it after this lesson. Section 9.1 includes Meiji Japan."},
    {book:"owh2", where:"Chapter 10, section 10.1 “Inventions, Innovations, and Mechanization”", note:"More on the machines and how they spread."}
   ],
   sources:[{t:"Crafts, N. (2010), Explaining the First Industrial Revolution: Two Views, CAGE Working Paper 10, University of Warwick (published in European Review of Economic History, 2011)", url:"https://warwick.ac.uk/fac/soc/economics/research/centres/cage/manage/publications/10.2010_craftsindustrial.pdf"},{t:"Pomeranz, K. (2021), The Great Divergence: China, Europe, and the Making of the Modern World Economy, new ed., Princeton University Press (first published 2000), preface", url:"https://doi.org/10.1515/9780691217192-001"},{t:"North, D. C. and Weingast, B. R. (1989), Constitutions and Commitment: The Evolution of Institutions Governing Public Choice in Seventeenth-Century England, Journal of Economic History 49(4): 803–832", url:"https://www.cambridge.org/core/journals/journal-of-economic-history/article/constitutions-and-commitment-the-evolution-of-institutions-governing-public-choice-in-seventeenthcentury-england/2E0D2B2D3490BE5C556D836ACB096362"},{t:"UNESCO World Heritage Centre, Tomioka Silk Mill and Related Sites", url:"https://whc.unesco.org/en/list/1449/"},{t:"UNESCO World Heritage Centre, Derwent Valley Mills", url:"https://whc.unesco.org/en/list/1030/"},{t:"NOAA Global Monitoring Laboratory, Trends in Atmospheric Carbon Dioxide (Mauna Loa)", url:"https://gml.noaa.gov/ccgg/trends/"}]
  },
  /* ===================== LESSON 9 · Industrial society and its movements ===================== */
  {id:"e2u11-l9", title:"Work in the industrial world: labor movements, capitalism and socialism", minutes:90,
   hook:{q:"Britain’s Factory Act of 1833 set rules for children in textile mills. What was the youngest age at which a child could work there under the Act?", options:["5","9","14","18"], answer:1, reveal:"**Nine.** The UK National Archives sums up the Act. No workers under nine. No more than nine hours a day for children aged 9 to 13. Two hours of school a day. Four inspectors for the whole country. It was weak by today’s standards, but it was one of the first laws to limit factory work. This lesson looks at industrial work and at the movements that tried to change it."},
   goals:[
     "Describe life and work in early factory cities, including child labor. Explain the debate about living standards",
     "Explain how labor movements grew, with examples from several countries",
     "Describe industrial capitalism and the main socialist and reform responses fairly. Show how their supporters saw them, and how their critics did",
     "Explain how governments began to regulate work and provide social insurance"
   ],
   learn:[
    {h:"Six farm workers from Tolpuddle", body:[
      {lead:"In 1834, six farm workers from the village of Tolpuddle, in Dorset, England, stood in court for swearing a secret oath."},
      "They had formed a society of farm workers, a kind of early union. Their leader, George Loveless, was a Methodist preacher.",
      "Unions were no longer banned, so the prosecutors used an old law against secret oaths. The judge sentenced all six to seven years’ transportation to the penal colonies in Australia.",
      "After the sentence, Loveless wrote lines from a union hymn on a scrap of paper. They were a promise that the workers would one day be free.",
      "Supporters marched in London, and petitions gathered hundreds of thousands of signatures. In 1836 the government pardoned them, and over the next few years they came home.",
      "Today they are remembered as the Tolpuddle Martyrs. This lesson looks at industrial work and at the movements, like theirs, that tried to change it."
    ]},
    {h:"Industrial cities", body:[
      {lead:"Industry pulled people from the countryside into fast-growing towns."},
      "By the British census of 1851, more than half of the people of England and Wales lived in towns, a first for any large country. Manchester grew from a market town into a city of hundreds of thousands. The same pattern followed in Belgium, Germany, the United States and Japan.",
      "Cities grew faster than housing, water supply and sewers. Many workers lived in crowded, damp housing. Cholera, which spread from Asia in a series of [[pandemic|pandemics]] in the 1800s, struck British cities in 1832 and 1848–49. In 1845, Friedrich Engels, the son of a factory owner, described working-class Manchester in *The Condition of the Working Class in England*. Governments slowly responded: Britain’s Public Health Act of 1848 allowed towns to set up boards of health to improve water and drains.",
      "Were workers better or worse off? Historians have argued about this for more than a century, in what is called the **standard of living debate**. Most now think that average real wages in Britain rose only slowly until about the middle of the 1800s and faster after that. The economic historian Charles Feinstein estimated that the living standard of the average working-class family rose by less than 15 percent between the 1780s and the 1850s, a “long plateau”. Health in cities was often worse than in the countryside. The answer also depends on which workers you study: skilled machine builders did much better than handloom weavers whose trade machines destroyed.",
      {h:"Your turn 1"},
      "Write down the number of hours you think a mill worker in 1830 worked in a typical day. You will compare it with the evidence in the next part."
    ]},
    {h:"Work and child labor", body:[
      "Factory work followed the clock. Workers often worked twelve or more hours a day, six days a week, with fines for lateness. Machines were dangerous, and accidents were common.",
      "[[child-labor|Child labor]] was not new: children had always worked on farms and in family workshops. What was new was children working long hours under factory discipline, away from their families. Mill owners hired children because they were cheap and their small hands could reach into machines.",
      {list:[
        "Britain’s **Factory Act of 1833** banned children under nine from work in textile mills. It limited children aged 9 to 13 to nine hours a day, and young people aged 13 to 18 to twelve. It banned night work for children and required two hours of school a day. It also appointed four inspectors (UK National Archives).",
        "The **Mines Act of 1842** banned women and girls, and boys under ten, from working underground.",
        "Other countries followed, at different times. Japan’s Factory Act was passed in 1911 and took effect in 1916. In Japan’s silk mills, most workers were young women from farming families."
      ]},
      {ex:"Task: before the 1833 Act, suppose a 10-year-old worked 14 hours a day, six days a week. Under the Act, the limit for that age was nine hours a day. How many fewer hours a week is that?\n\n1. Find the daily difference: 14 − 9 = 5 hours.\n2. Multiply by six working days: 5 × 6 = 30 hours.\n3. Answer: 30 fewer hours a week.\n\nCaution: laws were often broken. With four inspectors for the whole country, enforcement was weak at first.", label:"Example: what a limit changes"},
      "**Your turn 1, checked.** Twelve to fourteen hours was common in British mills before the reforms. If you guessed eight, that limit came much later, after long campaigns by labor movements."
    ]},
    {h:"Industrial capitalism", body:[
      "[[capitalism|Capitalism]] means that people own businesses privately, make goods for profit, and let markets set most prices. Sociology, Unit 4, compares it with other economic systems. Industrial capitalism added two features. Factories needed large sums of money to build. And a large class of people owned no tools or land, so they lived by selling their labor for wages.",
      "Supporters followed {{adam-smith|Adam Smith}}’s *Wealth of Nations* (1776). They argued that competition, the division of labor and free trade let workers make more and make goods cheaper for everyone. Over the long run, output per person in industrial countries rose far above anything in earlier history.",
      "Critics pointed to the conditions in early factories and cities. They pointed to the gap between owners and workers. And they pointed to the power that owners held over people with nothing to sell but their labor. Karl Marx called the owning class the [[bourgeoisie]] and the working class the [[proletariat]]."
    ]},
    {h:"Labor movements", body:[
      "Workers organized to change their conditions. A [[labor-union|labor union]] (or trade union) is an organization of workers that bargains with employers over wages and conditions and can call a strike. The [[labor-movement|labor movement]] is the wider effort of unions, parties and campaigns to improve workers’ lives.",
      {list:[
        "**Britain.** Laws called the Combination Acts banned unions until 1824. In 1834, six farm workers in Tolpuddle were sentenced to transportation to Australia for swearing an oath to join a union; after mass protests, they were pardoned. From 1838, the [[chartism|Chartist]] movement demanded the vote for all men and a secret ballot, collecting millions of signatures. In 1888, women and girls at a London match factory went on strike over pay, fines and dangerous chemicals, and won.",
        "**Cooperatives.** In 1844, a group of workers in Rochdale, England, opened a shop owned by its members, which shared its profits among them. The cooperative movement spread worldwide.",
        "**United States.** After a deadly clash at a labor rally in Haymarket Square, Chicago, in 1886, an international socialist congress in 1889 called for workers’ demonstrations on May 1. May Day became International Workers’ Day in many countries.",
        "**Japan.** In 1886, women workers at silk mills in Kōfu stopped work over longer hours and lower pay, one of Japan’s first recorded strikes. Unions formed in the late 1890s, and the government restricted them with a police law in 1900."
      ]},
      "The Tolpuddle case in the opening scene shows a pattern. Unions were legal on paper, but courts and employers could still punish workers who organized.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u11-l9-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-rose" x="20" y="10" width="300" height="54" rx="10" stroke-width="2"/><text x="170" y="34" text-anchor="middle">A problem</text><text class="s" x="170" y="52" text-anchor="middle">long hours, child labor, accidents</text><rect class="d-gold" x="20" y="92" width="300" height="54" rx="10" stroke-width="2"/><text x="170" y="116" text-anchor="middle">Pressure</text><text class="s" x="170" y="134" text-anchor="middle">unions, strikes, petitions, reports</text><rect class="d-soft" x="20" y="174" width="300" height="54" rx="10" stroke-width="2"/><text x="170" y="198" text-anchor="middle">A law</text><text class="s" x="170" y="216" text-anchor="middle">for example, the Factory Act of 1833</text><rect class="d-sage" x="20" y="256" width="300" height="64" rx="10" stroke-width="2"/><text x="170" y="280" text-anchor="middle">Enforcement</text><text class="s" x="170" y="298" text-anchor="middle">inspectors; weak at first, so</text><text class="s" x="170" y="314" text-anchor="middle">pressure starts again</text><path class="d-ink" d="M170 66 L170 88" stroke-width="2" marker-end="url(#e2u11-l9-ar)"/><path class="d-ink" d="M170 148 L170 170" stroke-width="2" marker-end="url(#e2u11-l9-ar)"/><path class="d-ink" d="M170 230 L170 252" stroke-width="2" marker-end="url(#e2u11-l9-ar)"/></svg>', alt:"Four boxes joined by arrows going down. A problem: long hours, child labor and accidents. Pressure: unions, strikes, petitions and reports. A law, for example the Factory Act of 1833. Enforcement: inspectors, weak at first, so pressure starts again.", cap:"How many labor reforms came about. The cycle often repeated for decades."},
      "Employers and governments often opposed unions with dismissals, police, courts and soldiers. Strikes could end in violence on both sides. Over time, most industrial countries legalized unions.",
      {h:"The matchwomen’s strike, 1888"},
      {table:[["Question","Answer"],["Where?","The Bryant & May match factory in Bow, East London"],["Who?","About 1,400 women and girls"],["Why?","Low pay, heavy fines for small faults, and white phosphorus, which caused a disfiguring bone disease of the jaw called “phossy jaw”"],["What set it off?","In June 1888 the writer Annie Besant published an article, “White Slavery in London”, about the factory. According to accounts of the strike, the company then pressed workers to deny her story, and they refused."],["Result","After about two weeks, the company agreed to end the fines and improve conditions, and the workers formed a union."]]},
      "A British law of 1908 banned white phosphorus in matches from the start of 1911."
    ]},
    {h:"Socialism and other responses", body:[
      "People offered very different answers to the problems of industrial life. Political Science, Unit 17, compares these ideas in detail. Here is their history.",
      {table:[["Response","Main idea","Example"],["[[utopian-socialism|Utopian socialism]]","Build model communities based on cooperation","Robert Owen’s mill village at New Lanark, Scotland (from 1800)"],["Marxist socialism","History is driven by conflict between classes. Workers will replace capitalism with shared ownership","Marx and Engels, *The Communist Manifesto* (1848); Marx, *Capital*, volume 1 (1867)"],["Anarchism","Abolish the state as well as capitalism","Pierre-Joseph Proudhon; Mikhail Bakunin"],["[[social-democracy|Social democracy]]","Reform capitalism through elections, unions and laws","Germany’s Social Democratic Party, which became a mass party by the 1890s"],["Christian social teaching","Owners and workers have duties to each other; workers may form unions","Pope Leo XIII, *Rerum Novarum* (1891)"],["Liberal and conservative reform","Keep capitalism but regulate it and insure workers","Factory Acts; Bismarck’s health (1883), accident (1884) and old-age (1889) insurance in Germany"]]},
      "Supporters of [[socialism]] saw it as a way to end exploitation and share the wealth that industry created. Critics argued that shared ownership would weaken the reasons to work hard and give too much power to the state. To many people, the [[communism|communist]] states of the 20th century later seemed to confirm this (Unit 12). Supporters of social democracy argued that reform could combine markets with security for workers.",
      "Otto von Bismarck, Germany’s chancellor, was openly opposed to the socialists. He introduced [[social-insurance|social insurance]] partly to win workers away from them. His programs became a model for welfare systems in many countries.",
      {key:"Many rights that workers in many countries take for granted, such as limits on hours, bans on child labor and accident insurance, were won through long struggles in this period."}
    ]},
    {h:"Where you’ll see this: at work today", body:[
      {table:[["What you see","Where it comes from"],["May Day or Labor Day holidays","The campaigns for an eight-hour day in the 1880s, and the call of 1889"],["Limits on working hours, paid leave and weekends","Rights won step by step through laws and union bargaining, as in this lesson"],["Social insurance on a pay slip","Health, accident and pension contributions, a model that began with Bismarck’s laws in the 1880s"],["News about child labor","The ILO and UNICEF estimated that 160 million children were in child labor at the start of 2020."]]},
      "When you see a very cheap product, it is fair to ask the question that factory inspectors asked in 1833: who made it, and under what conditions?"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Child labor began with factories.","Children always worked, but factories made their work longer, more dangerous and separate from their families."],["The first labor laws ended child labor.","The 1833 Act still allowed nine-year-olds to work nine hours, and enforcement was weak."],["All socialists wanted the same thing.","Socialists of different kinds, and anarchists, disagreed sharply about goals and methods."],["Only socialists supported social insurance.","Bismarck, a conservative opponent of socialism, created Germany’s system."],["Historians agree that workers were worse off.","The standard of living debate continues; the answer depends on the period and the group."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["child-labor","labor-union","labor-movement","chartism","utopian-socialism"]}
    ]}
   ],
   try:[
    {id:"e2u11-l9-x1", after:2, type:"number", q:"A 12-year-old mill worker in 1830 works 13 hours a day, six days a week. The 1833 Act limits children of this age to nine hours a day. How many fewer hours per week would the child work under the Act?", answer:24, tol:0.1, unit:"hours", why:"Daily difference: 13 − 9 = 4 hours. Weekly: 4 × 6 = 24 hours.", wrongs:[{v:4, tol:0.1, why:"4 is the daily difference. Multiply by six working days."},{v:54, tol:0.1, why:"54 is the weekly total under the Act (9 × 6), not the difference."},{v:28, tol:0.1, why:"It looks as if you multiplied by seven. The example uses six working days."}]},
    {id:"e2u11-l9-x2", after:2, type:"mcq", q:"What did the UK Factory Act of 1833 require, according to the National Archives?", options:[
      {t:"No child under 16 could work in a factory.", why:"The minimum age in textile mills was nine."},
      {t:"No child under nine, and nine hours a day for ages 9 to 13.", ok:true, why:"Right. It also required two hours of school a day and created four inspectors."},
      {t:"An eight-hour day for all workers.", why:"The eight-hour day was a later demand of labor movements."},
      {t:"A ban on women working underground.", why:"That was the Mines Act of 1842."}
    ]},
    {id:"e2u11-l9-x3", after:4, type:"match", q:"Match each event with its place in labor history.", pairs:[
      ["Tolpuddle, 1834","Farm workers sentenced to transportation for joining a union","Mass protests won them a pardon."],
      ["Rochdale, 1844","A shop owned by its members, which shared its profits","The start of the modern cooperative movement."],
      ["Haymarket, Chicago, 1886","A deadly clash at a labor rally, later remembered on May Day","An international socialist congress in 1889 called for May 1 demonstrations."],
      ["Kōfu, 1886","Women silk workers stopped work over hours and pay","One of Japan’s first recorded strikes."],
      ["London, 1888","Women and girls at a match factory struck and won","They protested pay, fines and dangerous chemicals."]
    ]},
    {id:"e2u11-l9-x4", after:5, type:"sort", q:"Which response to industrial society does each statement fit best?", buckets:["Marxist socialism","Social democracy","Conservative or liberal reform"], items:[
      {t:"Class conflict will lead workers to replace capitalism with common ownership.", b:0, why:"This is the core of Marx and Engels’s argument."},
      {t:"History is the history of class struggles.", b:0, why:"This idea opens *The Communist Manifesto*."},
      {t:"Win elections and pass laws to reform capitalism step by step.", b:1, why:"Social democrats chose reform through elections and unions."},
      {t:"Use unions and a workers’ party in parliament to win better conditions.", b:1, why:"This was the strategy of parties like Germany’s SPD."},
      {t:"Introduce state accident insurance to win workers away from socialism.", b:2, why:"This was Bismarck’s aim in the 1880s."}
    ]},
    {id:"e2u11-l9-x5", after:5, type:"mcq", q:"Why did Otto von Bismarck introduce social insurance in Germany in the 1880s?", options:[
      {t:"Because he was the leader of Germany’s socialist party and wanted to put its program into law", why:"He was a conservative and an opponent of the socialists."},
      {t:"Partly to win workers’ loyalty away from the socialists", ok:true, why:"Right. He combined laws against socialists with insurance for workers."},
      {t:"Because the Communist Manifesto required it", why:"The Manifesto was a political pamphlet, not a law, and Bismarck opposed its ideas."},
      {t:"Because Britain forced Germany to do it", why:"Germany acted first; its system became a model for others."}
    ]},
    {id:"e2u11-l9-x6", after:7, type:"explain", q:"Choose two responses to industrial society from this lesson. Explain fairly how each saw the problem and what it proposed, and give one criticism of each.", size:"4–6 sentences", model:"Marxist socialists saw the problem as class exploitation: owners of capital profited from workers who had only their labor to sell. They proposed replacing capitalism with common ownership. Critics argued this would weaken incentives and concentrate power in the state. Social democrats agreed that workers needed protection but wanted to reform capitalism through elections, unions and laws. Critics on the left said this left the system of ownership unchanged, while critics on the right said regulation and taxes would slow growth.", points:["Describes each response as its supporters saw it","States what each proposed","Gives a fair criticism of each","Avoids saying one response was simply right"]}
   ],
   apply:{
    intro:"These tasks use free archives and your own surroundings.",
    tasks:[
     {t:"Read a primary source about factory work", how:[
       "Find the UK National Archives page on the 1833 Factory Act. A scanned report on factory children from the 1830s also works.",
       "Read one short extract, such as a witness statement.",
       "Answer: who is speaking, to whom, when and why? What might they have left out?"
     ], write:"Source… speaker… audience… date… purpose… what might be missing…"},
     {t:"Find a trace of labor history near you", how:[
       "Look for one public trace of labor history, near you or online. It could be a May Day event, a union’s history page, a monument, a street name or a museum display.",
       "Note when it was created and what event or person it remembers.",
       "Note whose story it tells, and whose it leaves out."
     ], write:"Trace… created when… what it remembers… whose story it tells… whose it leaves out…"}
    ],
    proof:"Notes on one primary source about factory work (speaker, audience, purpose, gaps) and on one public trace of labor history."
   },
   read:[
    {book:"owh2", where:"Chapter 10 “Life and Labor in the Industrial World”, sections 10.2 “Life in the Industrial City” and 10.5 “Regulation, Reform, and Revolutionary Ideologies”", note:"Read it after this lesson. Section 10.5 covers unions, socialism and reform."},
    {book:"soc", where:"Chapter 18 “Work and the Economy”, section 18.1 “Economic Systems”", note:"Sociology’s view of capitalism and socialism, used in Unit 4."}
   ],
   sources:[{t:"UK National Archives, 1833 Factory Act (education resource with the Act)", url:"https://www.nationalarchives.gov.uk/education/resources/1833-factory-act/"},{t:"Feinstein, C. H. (1998), Pessimism Perpetuated: Real Wages and the Standard of Living in Britain during and after the Industrial Revolution, Journal of Economic History 58(3): 625–658", url:"https://ideas.repec.org/a/cup/jechis/v58y1998i03p625-658_02.html"},{t:"The Gazette (The National Archives, UK), The Tolpuddle Martyrs: the origins of trade unionism", url:"https://thegazette.co.uk/all-notices/content/100553"},{t:"US Social Security Administration, Historian’s Office: Otto von Bismarck", url:"https://ssa.gov/history/ottob.html"},{t:"ILO and UNICEF (2021), Child Labour: Global Estimates 2020, Trends and the Road Forward", url:"https://www.ilo.org/publications/major-publications/child-labour-global-estimates-2020-trends-and-road-forward"},{t:"OpenStax (2022), World History Volume 2, 10.5 Regulation, Reform, and Revolutionary Ideologies", url:"https://openstax.org/books/world-history-volume-2/pages/10-5-regulation-reform-and-revolutionary-ideologies"}]
  },
  /* ===================== LESSON 10 · Nationalism and new nation-states ===================== */
  {id:"e2u11-l10", title:"Nationalism and the making of nation-states", minutes:85,
   hook:{q:"The Kingdom of Italy was proclaimed in 1861. By linguists’ estimates, about what share of its people spoke standard Italian in daily life?", options:["Almost everyone","About three quarters","About half","Only a small minority"], answer:3, reveal:"**Only a small minority.** The linguist Tullio De Mauro estimated about 2.5 percent; others estimate up to about 10 percent. Most people spoke regional languages and dialects. Nations are often imagined as ancient and natural, but many were built in the 1800s, through schools, armies, newspapers and wars. This lesson looks at how that happened in Europe, Asia, Africa and the Americas."},
   goals:[
     "Define nation, nationalism and nation-state, and describe the main debate about how old nations are",
     "Explain how Italy and Germany each became one state. Explain how nationalism weakened empires that ruled many peoples",
     "Describe how nations were built, and how movements for them grew, outside Europe. Use Japan, the Philippines, India and Egypt",
     "Explain how nationalism could both free peoples and exclude minorities"
   ],
   learn:[
    {h:"A poem in a lamp", body:[
      {lead:"In late December 1896, while he was held in Fort Santiago, Manila, José Rizal wrote a farewell poem."},
      "A Spanish colonial court had found him guilty of rebellion, sedition and conspiracy. He was to be shot within days.",
      "Rizal was a doctor and a writer. His novels criticized Spanish rule and the power of the friars in the Philippines. He had called for reform, not armed revolt, but the colonial government blamed him for the revolution that began that year.",
      "He hid the poem inside a small alcohol stove, which was given to his family. On December 30, a firing squad of the Spanish colonial army executed him at Bagumbayan, the field now called Rizal Park.",
      "The untitled poem became known as *Mi último adiós* (“My Last Farewell”). In it, he says goodbye to his homeland.",
      "His death made him a national symbol. This lesson asks how nations were imagined and built in the 1800s, in Europe and beyond."
    ]},
    {h:"Nations, nationalism and a debate", body:[
      {lead:"A nation is a large group of people who see themselves as one community. Nationalism is the belief that such a nation should govern itself."},
      "International Relations, Unit 21, defined a [[nation]], [[nationalism]] and the [[nation-state]]: a state whose borders match one nation. In practice, few states fit that ideal exactly.",
      "How old are nations? Scholars disagree. **Modernists**, such as Ernest Gellner and Benedict Anderson (both writing in 1983), argue that nations are modern. They grew with industry, mass schooling and printed newspapers in shared languages. Anderson called nations [[imagined-community|imagined communities]]: members will never meet most of their fellow members, yet they feel connected. Others, such as Anthony D. Smith, argue that many modern nations grew from older ethnic communities, myths and memories. International Studies, Unit 6, explains this debate in {{theories-of-nationalism|more depth}}.",
      {h:"Your turn 1"},
      "List three things that make people feel part of a nation today, such as a flag or a national sports team. For each, guess when it was created. Keep the list for the next parts."
    ]},
    {h:"After the French Revolution", body:[
      "The French Revolution claimed that sovereignty belonged to “the nation”, not to a king. Napoleon’s armies then conquered much of Europe. Resistance to French rule, in Spain, the German states and Russia, strengthened national feeling.",
      "Writers such as Johann Gottfried Herder argued that each people had its own language, songs and character, which deserved to be preserved. Scholars collected folk tales and wrote national histories.",
      {list:[
        "**Greece** fought for independence from the Ottoman Empire from 1821. Britain, France and Russia intervened, and they recognized an independent Greek state in 1830.",
        "**Serbia** won self-rule within the Ottoman Empire in stages from 1815, and full independence in 1878.",
        "In **1848**, revolutions broke out in France, the German states, the Austrian Empire and the Italian states. Many demanded constitutions and national rights. Most were defeated within a year, but they spread national ideas widely. Historians call them the [[revolutions-of-1848|revolutions of 1848]]."
      ]},
      {h:"Collecting a nation’s stories: the Brothers Grimm"},
      {table:[["Question","Answer"],["Who?","Jacob and Wilhelm Grimm, scholars of language in the German states"],["What?","*Children’s and Household Tales*, a collection of folk tales, first published in 1812"],["Why?","They wanted to preserve old German stories and to study the history of German poetry."],["How did it grow?","The first volume had 86 tales. The last edition in their lifetime (1857) had more than 200."]]},
      "Many of the tales were also told in other versions across Europe. So even a “national” collection had international roots."
    ]},
    {h:"Making Italy and Germany", body:[
      "In 1815, the Italian peninsula and the German-speaking lands were divided into many states. By 1871, each was one state. Both were unified mainly by one strong kingdom, through diplomacy and war.",
      {table:[["","Italy","Germany"],["Leading state","Kingdom of Piedmont-Sardinia","Kingdom of Prussia"],["Key leaders","Giuseppe Mazzini (ideas), Count Cavour (diplomacy), Giuseppe Garibaldi (volunteer army)","Otto von Bismarck, Prussia’s chief minister"],["Wars","With Austria (1859, 1866); Garibaldi’s campaign in the south (1860)","With Denmark (1864), Austria (1866), France (1870–71)"],["New state","Kingdom of Italy, proclaimed March 17, 1861; Rome added in 1870","German Empire, proclaimed January 18, 1871 at Versailles"]]},
      "Unification was the beginning, not the end. The new states then worked at [[nation-building]]: creating a shared national identity through schools, a national language, army service, railways, flags, anthems and holidays. An Italian politician is often quoted as saying, “We have made Italy; now we must make Italians.” Historians note that the exact wording is uncertain, but the idea describes what governments set out to do.",
      {ex:"Claim: “Germany is an ancient nation that finally won its own state in 1871.”\n\n1. Look for what is old: German-speaking peoples, shared literature and some shared history go back centuries.\n2. Look for what is new: before 1871 there were dozens of German states. Many Germans lived in Austria, which was left out. Many people inside the new empire, such as Poles and Danes, did not see themselves as German.\n3. Write a careful sentence: “The German Empire of 1871 united many German-speaking states under Prussia. It drew on older cultural ties, but its borders and its national identity were shaped by Bismarck’s wars and by later nation-building.”\n\nCommon mistake: treating today’s borders as natural or ancient.", label:"Example: how old is a nation?"}
    ]},
    {h:"Nationalism and the old empires", body:[
      "Nationalism threatened [[empire|empires]] where many peoples lived under one ruler.",
      {list:[
        "The **Ottoman Empire** introduced reforms called the [[tanzimat|Tanzimat]] (1839–1876). They promised equal treatment of Muslim and non-Muslim subjects and modernized law, schools and the army. Reformers hoped a shared Ottoman identity would hold the empire together. The empire still lost much of its Balkan territory to national movements and to war with Russia. It also met national movements with force. In 1894–1896, under Sultan Abdülhamid II, state forces and irregular troops massacred Armenians. Estimates of the dead range from tens of thousands to more than 200,000. The historian Bedross Der Matossian, writing in *The Cambridge World History of Genocide* (2023), gives more than 200,000 and describes the massacres as premeditated, with a role for the central government.",
        "The **Austrian Empire** became Austria-Hungary in 1867, a compromise that gave Hungary self-government. Other peoples, such as Czechs and Croats, demanded the same.",
        "The **Russian Empire** pushed the Russian language and the Orthodox Church on many other peoples. This policy is called Russification. Earlier, in the 1860s, Russian armies completed the conquest of the northwest Caucasus. They killed or drove out most of the Circassian people. Hundreds of thousands died, and many historians call it a genocide. The historian Walter Richmond estimates that at least 600,000 people died from massacre, hunger and exposure."
      ]},
      "Unit 12 explains how these tensions helped bring about World War I in 1914."
    ]},
    {h:"Beyond Europe", body:[
      "Nationalism spread far beyond Europe. Elsewhere it took two main forms. Some states built a nation from above. And colonized peoples organized against foreign rule. International Studies, Unit 6, calls the second [[anti-colonial-nationalism|anti-colonial nationalism]].",
      {list:[
        "**Japan.** After 1868, the Meiji government built a nation-state quickly. It created national schools, a national army with conscription from 1873, and the emperor as a symbol of unity. It also took over the Ryukyu Kingdom in 1879, making it Okinawa Prefecture. And it took over the lands of the Ainu in the north. It pressed both peoples to give up their languages and customs.",
        "**The Philippines.** José Rizal’s novel *Noli Me Tángere* (1887) criticized Spanish colonial rule. Spanish authorities executed him in 1896. A revolution began that year, and its leaders declared independence on June 12, 1898. The United States then took control of the islands after a war with Spain and a war against Filipino forces.",
        "**India.** Educated Indians founded the Indian National Congress in 1885. At first it asked for a larger role in government; later it demanded self-rule.",
        "**Egypt.** In 1879–1882, an army officer, Ahmed Urabi, led a movement against foreign control of Egypt’s finances. Britain invaded and occupied Egypt in 1882.",
        "**China.** Sun Yat-sen founded the Revive China Society in 1894, calling for an end to Qing rule and resistance to foreign powers."
      ]},
      "Rizal’s farewell poem, from the opening scene, was soon copied and shared, and it helped make him a symbol of the new nation.",
      {fig:'<svg viewBox="0 0 340 280"><rect class="d-sage" x="10" y="10" width="155" height="260" rx="10" stroke-width="2"/><text x="87" y="36" text-anchor="middle">Nationalism can…</text><text class="s" x="22" y="68">unite people across</text><text class="s" x="22" y="84">regions and classes</text><text class="s" x="22" y="112">demand self-rule</text><text class="s" x="22" y="128">from empires</text><text class="s" x="22" y="156">build schools,</text><text class="s" x="22" y="172">railways, rights</text><text class="s" x="22" y="200">resist colonial rule</text><rect class="d-rose" x="175" y="10" width="155" height="260" rx="10" stroke-width="2"/><text x="252" y="36" text-anchor="middle">…and can</text><text class="s" x="187" y="68">exclude minorities</text><text class="s" x="187" y="96">force one language</text><text class="s" x="187" y="112">on everyone</text><text class="s" x="187" y="140">justify wars and</text><text class="s" x="187" y="156">expansion</text><text class="s" x="187" y="184">rank peoples by</text><text class="s" x="187" y="200">“race” or nation</text></svg>', alt:"Two columns. Nationalism can unite people across regions and classes, demand self-rule from empires, build schools, railways and rights, and resist colonial rule. It can also exclude minorities, force one language on everyone, justify wars and expansion, and rank peoples by race or nation.", cap:"Nationalism has two faces. The same movement can do both."}
    ]},
    {h:"Where you’ll see this: nations around you", body:[
      {table:[["What you see","How it links to this lesson"],["Animated films of fairy tales","Many are based on stories from the Grimm collection."],["National anthems at sports events","Anthems, like flags and national holidays, were mostly created or made official in the last two centuries."],["December 30 in the Philippines","It is Rizal Day, which has marked his death since 1898."]]}
    ]},
    {h:"Common misconceptions", body:[
      "**Your turn 1, checked.** Most national flags, anthems and holidays in use today were created in the 1800s or 1900s. Even very old symbols were often given new meanings then.",
      {table:[["Misconception","Closer to the truth"],["Nations are ancient and natural.","Scholars debate this; many national identities were shaped or built in the 1800s."],["Italy and Germany were unified by popular votes.","Both were united mainly by one kingdom, through diplomacy and wars, with some votes and popular movements."],["Nationalism was only a European idea.","People built nations, and fought for them, in Asia, Africa and the Americas too."],["Nationalism always means freedom.","It drove independence movements. It also shut out minorities and justified wars."],["One nation, one state is normal.","Few states fit this ideal; most contain several peoples."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["nation-building","revolutions-of-1848","tanzimat"]}
    ]}
   ],
   try:[
    {id:"e2u11-l10-x1", after:1, type:"mcq", q:"What did Benedict Anderson mean by calling nations “imagined communities”?", options:[
      {t:"That nations are fake and do not matter", why:"Anderson did not say nations are unimportant. Imagined communities can be very strong."},
      {t:"That members feel connected to people they never meet", ok:true, why:"Right. Shared newspapers, books and schools help people imagine this community."},
      {t:"That only writers of fiction belong to nations, because nations exist only in novels", why:"The term is about how all members imagine their community."},
      {t:"That nations existed only in the Middle Ages", why:"Anderson was a modernist: he linked nations to modern print culture."}
    ]},
    {id:"e2u11-l10-x2", after:3, type:"sort", q:"Was each step part of Italian or German unification?", buckets:["Italy","Germany"], items:[
      {t:"Garibaldi’s volunteer campaign in the south (1860)", b:0, why:"Garibaldi’s “Thousand” took Sicily and Naples."},
      {t:"The leadership of Count Cavour of Piedmont-Sardinia", b:0, why:"Cavour led Piedmont’s diplomacy toward unification."},
      {t:"Rome added to the kingdom (1870)", b:0, why:"Rome became part of Italy in 1870."},
      {t:"War with Denmark (1864)", b:1, why:"Prussia and Austria fought Denmark over Schleswig and Holstein."},
      {t:"The new empire proclaimed at Versailles (1871)", b:1, why:"The German Empire was proclaimed there on January 18, 1871."},
      {t:"Bismarck’s leadership as Prussia’s chief minister", b:1, why:"Bismarck directed Prussia’s path to unification."}
    ]},
    {id:"e2u11-l10-x3", after:3, type:"order", q:"Put these events in time order.", items:[
      {t:"Greek war of independence begins", why:"1821."},
      {t:"Revolutions break out across Europe", why:"1848."},
      {t:"Kingdom of Italy proclaimed", why:"March 17, 1861."},
      {t:"Austria-Hungary created by compromise", why:"1867."},
      {t:"German Empire proclaimed at Versailles", why:"January 18, 1871."}
    ]},
    {id:"e2u11-l10-x4", after:5, type:"match", q:"Match each movement or policy outside Europe with what it did.", pairs:[
      ["Meiji government, Japan","Built national schools and conscription, and absorbed the Ryukyu Kingdom in 1879","It built a nation-state from above, including peoples who had not been part of it."],
      ["José Rizal, Philippines","Criticized Spanish rule in a novel and was executed in 1896","His work inspired the revolution that began that year."],
      ["Indian National Congress","Founded in 1885, later demanded self-rule","It began by asking for a larger role in government."],
      ["Ahmed Urabi, Egypt","Led a movement against foreign financial control, 1879–1882","Britain invaded and occupied Egypt in 1882."]
    ]},
    {id:"e2u11-l10-x5", after:5, type:"spot", q:"A school poster says this. Tap the parts that are inaccurate or one-sided.", ask:"inaccurate or one-sided", parts:[
      {t:"Our nation has existed unchanged for thousands of years.", flag:true, why:"Scholars debate how old nations are, and national identities change over time."},
      " ",
      {t:"The national language was standardized and taught in schools in the 1800s.", flag:false, why:"This is the kind of nation-building described in the lesson."},
      " ",
      {t:"Everyone inside our borders has always felt part of the nation.", flag:true, why:"Minorities and regions often did not, and many were pressed to change languages and customs."},
      " ",
      {t:"The flag was adopted in the 19th century.", flag:false, why:"Many flags were adopted in this period; this statement is the kind of fact you can check."}
    ]},
    {id:"e2u11-l10-x6", after:7, type:"explain", q:"Explain the “two faces” of nationalism in the 1800s, with one example of each from this lesson.", size:"3–5 sentences", model:"Nationalism could free peoples and unite them. For example, Filipino nationalists such as José Rizal challenged Spanish rule. Greek nationalists won independence from the Ottoman Empire. But nationalism could also shut out or pressure minorities. The Meiji government took over the Ryukyu Kingdom and pressed Ryukyuan and Ainu people to give up their languages. The Russian Empire pushed Russification on other peoples. The same idea, that a nation should have its own state, could support both freedom and rule over others.", points:["Gives an example of liberation or unity","Gives an example of exclusion or forced assimilation","Uses specific cases from the lesson","Explains that one idea can have both effects"]}
   ],
   apply:{
    intro:"These tasks use public sources about national symbols. Describe what you find; there is no need to share your own views.",
    tasks:[
     {t:"Date a national symbol", how:[
       "Choose any country’s flag, anthem or national holiday.",
       "Find when it was officially adopted. Use a government website or an encyclopedia.",
       "Find what event or idea it was meant to represent, and who chose it."
     ], write:"Country… symbol… adopted when… by whom… meant to represent… older meanings, if any…"},
     {t:"Compare two accounts of one unification or independence", how:[
       "Choose one event from this lesson. It could be the making of Italy or Germany, Greek independence or the Philippine Revolution.",
       "Read two short accounts from different sources, for example encyclopedias in two languages or from two countries.",
       "Note which leaders and which groups each one names, and whose experience each leaves out."
     ], write:"Event… source 1: leaders and groups named… source 2: … what each leaves out…"}
    ],
    proof:"Notes on the origin of one national symbol. A comparison of two accounts of one movement for unity or independence."
   },
   read:[
    {book:"owh2", where:"Chapter 7, section 7.4 “Nationalism, Liberalism, Conservatism, and the Political Order”", note:"Read it after this lesson. It covers the unification of Italy and Germany and the political ideas of the period."},
    {book:"owh2", where:"Chapter 9, section 9.4 “Exploitation and Resistance”", note:"Nationalist movements in colonized regions, including India."}
   ],
   sources:[{t:"Miller, D. (2025), Nationalism, Stanford Encyclopedia of Philosophy (peer-reviewed reference work)", url:"https://plato.stanford.edu/entries/nationalism/"},{t:"Der Matossian, B. (2023), The Ottoman Massacres of Armenians, 1894–1896 and 1909, in The Cambridge World History of Genocide, vol. 2, Cambridge University Press", url:"https://doi.org/10.1017/9781108765480.026"},{t:"Richmond, W. (2013), The Circassian Genocide, Rutgers University Press", url:"https://muse.jhu.edu/books/9780813560694/"},{t:"Biblioteca Nacional de España, exhibition on José Rizal, section 6: the trial, the farewell poem and the execution", url:"https://www.bne.es/es/Micrositios/Exposiciones/Rizal/resources/documentos/rizal_seccion_6.pdf"}]
  },
  /* ===================== LESSON 11 · The new imperialism ===================== */
  {id:"e2u11-l11", title:"The new imperialism: colonial rule and resistance, 1870–1914", minutes:95,
   hook:{q:"At the Berlin Conference of 1884–1885, European powers set rules for claiming land in Africa. How many African rulers or representatives took part?", options:["None","2","14","About 50"], answer:0, reveal:"**None.** Fourteen states sent delegates: European powers, the United States and the Ottoman Empire. According to the German Foreign Office’s Political Archive, the conference did not draw specific borders, but it set rules for claiming African territory. By 1914, only Ethiopia and Liberia were not under European rule. This lesson looks at who carried out this new imperialism, how they ruled, and how people resisted."},
   goals:[
     "Explain the motives and the means of the new imperialism of about 1870–1914",
     "Describe what the Berlin Conference did and did not do, and how most of Africa came under European rule",
     "Name the governments, rulers and companies that caused major colonial killings and famines. Give dated figures as ranges, with sources",
     "Describe resistance to colonial rule in Africa, Asia and the Pacific. Explain how historians debate the effects of colonial rule"
   ],
   learn:[
    {h:"One word in a treaty", body:[
      {lead:"In 1889, Emperor Menelik II of Ethiopia and the Italian government signed the Treaty of Wuchale."},
      "It had two official versions, one in Amharic and one in Italian. In Article 17, the Amharic text said that Ethiopia *could* use Italy to deal with other foreign powers. The Italian text said that Ethiopia *agreed to* do so.",
      "On the strength of its own wording, the Italian government told the European powers that Ethiopia was an Italian protectorate. Menelik rejected this reading and refused to accept a protectorate. In 1894 he denounced the treaty.",
      "Italy’s government answered with war. On March 1, 1896, at Adwa, Menelik’s army defeated the Italian invasion force under General Oreste Baratieri. Empress Taytu Betul led her own troops in the battle.",
      "Ethiopia kept its independence. This lesson looks at how most other states in Africa, Asia and the Pacific lost theirs, and how people resisted."
    ]},
    {h:"What was new about the new imperialism?", body:[
      {lead:"Empires were old. What changed after about 1870 was the speed and scale of conquest."},
      "[[imperialism|Imperialism]] means extending a state’s power over other peoples. Historians use the term [[new-imperialism|new imperialism]] for the rapid expansion of European powers, the United States and Japan from about 1870 to 1914. In those years they took control of most of Africa, Southeast Asia and the Pacific islands. Some ruled directly as [[colonialism|colonies]]; others controlled weaker states through loans and treaties, a form called [[informal-empire|informal empire]].",
      {table:[["Motives (as leaders stated them or as historians identify them)","Means"],["Raw materials: rubber, cotton, palm oil, copper, gold","Steamships and railways"],["Markets and places to invest","The telegraph, for fast orders from capitals"],["Strategic bases and rivalry between powers","Quinine, a drug that reduced deaths from malaria among European troops"],["National prestige","Machine guns, such as the Maxim gun (1884)"],["Missionary work and the claim of a “civilizing mission”, based on racist ideas","Local soldiers recruited into colonial armies"]]},
      "The claim of a “civilizing mission” was how many colonizers described their aims. Historians quote it to explain their thinking, not to accept it. It rested on the false belief that colonized peoples were inferior, the [[scientific-racism|scientific racism]] that lesson 6 described.",
      {h:"Your turn 1"},
      "As you read, note for each case who made the decisions: a government, a ruler, a company or an army officer. You will use your notes in the last part."
    ]},
    {h:"Africa: the Berlin Conference and conquest", body:[
      "In 1880, most of Africa was ruled by Africans. By 1914, almost all of it was ruled by European powers. Historians call this the [[scramble-for-africa|Scramble for Africa]].",
      "The German chancellor Otto von Bismarck hosted the [[berlin-conference|Berlin Conference]] from November 15, 1884 to February 26, 1885. Fourteen states took part; no African ruler was invited. During the conference, the powers recognized King Leopold II of Belgium’s claim to most of the Congo basin, which became his personal state. It declared free trade on the Congo and Niger rivers. And it set the rule of [[effective-occupation|effective occupation]]: a power could claim land only if it really controlled it. The archive of the German Foreign Office notes that the conference drew no specific borders. Most borders came from later treaties between the colonial powers.",
      "The rule of effective occupation pushed powers to send armies to make their claims real. Wars of conquest followed across the continent. The British fought the Asante and the Zulu. The French fought in West Africa and Madagascar, and the Germans in East and Southwest Africa. The Belgians fought in the Congo, and the Italians in Libya and the Horn of Africa. Some campaigns were notorious even at the time. In 1899, a French column led by Captains Paul Voulet and Julien Chanoine burned villages and massacred civilians as it marched across today’s Niger.",
      {warn:"A common myth says the Berlin Conference “drew Africa’s borders”. It set rules for claiming land. The borders were drawn later, mostly in agreements between European governments, still without African consent."}
    ]},
    {h:"Who did what: atrocities and famines", body:[
      "Colonial rule rested on violence. Some colonial governments carried out mass killings. Historians name those responsible.",
      {list:[
        "**The Congo Free State (1885–1908).** King Leopold II ruled it as his personal property. His administration and its army, the Force Publique, together with concession companies such as ABIR and the Anversoise, forced people to collect wild rubber under quotas. They enforced the quotas with hostage-taking, burning of villages, killings and maimings. A report by the British consul Roger Casement (1904) and the campaigns of the Congo Reform Association led Belgium to take over the colony in 1908. How many people died is debated, because there was no census until 1924. Estimates of the population loss range from about 1 million to about 10 million. Historians also debate whether to call these killings genocide. Adam Hochschild (1998) wrote that they were of genocidal proportions but not, strictly speaking, genocide. Dean Pavlakis, in *The Cambridge World History of Genocide* (2023), argues that they were at once genocidal, exterminationist and the result of very deadly economic exploitation.",
        "**German Southwest Africa (now Namibia), 1904–1908.** The Herero and Nama rose against Germans who were seizing their land and cattle. In October 1904, General Lothar von Trotha, the German commander, ordered his troops to shoot any Herero found inside the colony. German troops drove the Herero into the desert. Survivors were held in prison camps with forced labor. By one widely cited estimate, up to 80 percent of the Herero and about half of the Nama died. In 2021 the German government officially recognized these events as genocide and pledged €1.1 billion for development projects. Some Herero and Nama groups said they were not properly consulted and called the offer too small.",
        "**British India, famine of 1876–1878.** A drought caused crops to fail. The colonial government under Viceroy Lord Lytton let grain exports continue and kept collecting taxes. On the advice of Sir Richard Temple, it cut the food given to people working in relief camps. Estimates of deaths range from about 6 to 10 million. Historians such as Mike Davis argue that colonial policy turned a drought into a mass famine. Historians debate how much each factor mattered, but the policy choices are on record.","**The Philippines, 1899–1902.** The United States took the Philippines from Spain in 1898 and then fought Filipino forces who wanted independence. In some provinces, US commanders ordered villages burned and forced rural people into guarded camps, and US troops tortured prisoners. As many as 200,000 Filipino civilians died from violence, famine and disease, according to the US State Department’s Office of the Historian. Some historians give higher figures."
      ]},
      {ex:"Vague: “Millions died in the Congo in the rubber era.”\n\n1. Name the ruler: King Leopold II, who owned the Congo Free State.\n2. Name the institutions: the Force Publique and concession companies such as ABIR.\n3. Name the policy: forced rubber quotas enforced by violence.\n4. Give the scale as a range, with the reason for uncertainty: estimates of the population loss range from about 1 to 10 million, partly because there was no census until 1924.\n\nRewrite: “In the Congo Free State (1885–1908), King Leopold II’s administration, its Force Publique and concession companies such as ABIR enforced rubber quotas with violence. Estimates of the population loss range from about 1 to 10 million.”", label:"Example: writing with accountability"}
    ]},
    {h:"Asia and the Pacific", body:[
      "In Asia, the new imperialism built on older empires.",
      {list:[
        "**India.** In 1857, soldiers of the East India Company’s army rose in revolt, joined by rulers and peasants across northern India. Rebels killed British soldiers and civilians, for example at Kanpur. British forces crushed the revolt with mass executions and killed many Indian civilians. In 1858 the British government replaced company rule with direct rule by the Crown.",
        "**China.** Britain fought the First Opium War (1839–1842) to force China to allow the opium trade, which British merchants ran from India. The treaties that followed, and those after the Second Opium War (1856–1860), opened ports and gave foreigners special legal rights. They are known as [[unequal-treaty|unequal treaties]].",
        "**Southeast Asia.** France took Vietnam, Cambodia and Laos. The Netherlands fought a long war in Aceh, Sumatra (1873–1904). Britain took Burma. Siam (Thailand) stayed independent by playing rivals against each other and giving up territory.",
        "**The Pacific.** In 1893, American businessmen, backed by US Marines, overthrew Queen Liliʻuokalani of Hawaiʻi. The United States took over the islands in 1898. Britain, France, Germany and the United States divided most other Pacific islands.",
        "**Central Asia.** The Russian Empire conquered the region’s Muslim states. Its armies took Tashkent in 1865, and by 1873 the emirate of Bukhara and the khanate of Khiva had become Russian protectorates. In 1881, Russian forces under General Mikhail Skobelev stormed the Turkmen fortress of Geok Tepe. They killed thousands of its defenders and of the people who fled.","**Japan** also became an imperial power. It took Taiwan from Qing China in 1895, after a war, and its army fought Taiwanese resistance for years. It took control of Korea after its war with Russia in 1905 and annexed Korea in 1910. International Studies, Unit 1, follows this story."
      ]},
      {h:"“Kūʻē”: Hawaiians petition against annexation"},
      "After the overthrow of 1893, Queen Liliʻuokalani gave up her authority under protest, “to avoid any collision of armed forces, and perhaps the loss of life”, and asked the US government to undo what its representatives had done.",
      {table:[["When","What happened"],["1897","A treaty to annex Hawaiʻi goes to the US Senate."],["1897","Hawaiian groups gather more than 21,000 signatures against annexation. The petitions are headed *Kūʻē*, “to oppose”."],["1897–1898","The petitions are presented in Washington, and the treaty does not win enough votes."],["1898","Congress annexes Hawaiʻi by the Newlands Resolution instead."]]}
    ]},
    {h:"Resistance", body:[
      "Colonized peoples resisted in many ways. They used war, talks, religion, strikes and writing.",
      {list:[
        "**Ethiopia.** On March 1, 1896, Emperor Menelik II’s army defeated an Italian invasion at the [[battle-of-adwa|Battle of Adwa]]. Ethiopia stayed independent, and Adwa became a symbol of African resistance worldwide. Menelik’s own armies had also conquered lands to the south and west in the 1880s and 1890s, among the Oromo and other peoples, with great violence, plunder and displacement. Ethiopians still debate how to remember those conquests.",
        "**West Africa.** Samori Touré built a state and an army that fought French forces until his capture in 1898. In 1900, Yaa Asantewaa, queen mother of Ejisu, led the Asante war against British rule.",
        "**East Africa.** The Maji Maji rising (1905–1907) united many peoples against German forced cotton growing. German troops destroyed crops and villages, and most of the deaths, estimated at between 75,000 and 300,000, came from the famine that followed.",
        "**Asia and the Pacific.** Filipino forces fought the United States from 1899. In China, the Boxer movement (1899–1901) attacked foreigners and Chinese Christians; an eight-nation foreign army crushed it. Māori communities fought British and colonial forces in the New Zealand Wars (1845–1872)."
      ]},
      "As the opening scene showed, Adwa began with a fight over words. Menelik’s government read the treaty in Amharic and refused the meaning that Italy gave it.",
      "Many people also used colonial tools to resist: newspapers, courts, schools, churches and political parties. These efforts grew into the independence movements of the 20th century (Unit 12)."
    ]},
    {h:"How do historians judge colonialism’s effects?", body:[
      "Historians agree on the documented facts: conquest, forced labor, land seizure and mass atrocities. They debate how colonial rule shaped later development.",
      {list:[
        "Some economists argue that colonies set up to take resources harmed growth long after independence. Daron Acemoglu, Simon Johnson and James Robinson made this case in 2001.",
        "Nathan Nunn (2008) found that African regions that lost more people to the slave trades were poorer in later decades.",
        "Others stress that colonial rule was very different from place to place and over time. Colonized peoples also shaped what happened through their own choices.",
        "Walter Rodney argued in a 1972 book that colonial economies were set up to serve Europe."
      ]},
      "Some popular writers present colonialism as a “balance sheet”, adding up railways and schools against killings and famines. Most historians reject this. The railways and schools mainly served colonial purposes, colonized people did not choose them, and atrocities cannot be cancelled out by building projects. A better question is: who decided, who benefited, and who paid?",
      {fig:'<svg viewBox="0 0 340 250"><rect class="d-gold" x="10" y="10" width="320" height="56" rx="10" stroke-width="2"/><text x="170" y="34" text-anchor="middle">Who decided?</text><text class="s" x="170" y="54" text-anchor="middle">governments, rulers, companies, officers</text><rect class="d-sage" x="10" y="96" width="320" height="56" rx="10" stroke-width="2"/><text x="170" y="120" text-anchor="middle">Who benefited?</text><text class="s" x="170" y="140" text-anchor="middle">shareholders, settlers, states, some local elites</text><rect class="d-rose" x="10" y="182" width="320" height="56" rx="10" stroke-width="2"/><text x="170" y="206" text-anchor="middle">Who paid?</text><text class="s" x="170" y="226" text-anchor="middle">forced laborers, taxpayers, famine victims</text></svg>', alt:"Three stacked boxes with questions. Who decided? Governments, rulers, companies, officers. Who benefited? Shareholders, settlers, states, some local elites. Who paid? Forced laborers, taxpayers, famine victims.", cap:"Three questions to ask about any colonial policy, instead of a “balance sheet”."}
    ]},
    {h:"Where you’ll see this: museums and memory", body:[
      {table:[["What you see","How it links to this lesson"],["News about museums returning objects","In 1897, British forces attacked Benin City, in today’s Nigeria, and took many bronze and ivory works. Since 2022, Germany and other countries have transferred ownership of many of them to Nigeria."],["Digital Benin","A free website, launched in 2022, that brings together records of more than 5,000 objects from Benin held in museums around the world"],["Adwa Victory Day","A public holiday across Ethiopia that marks the battle"],["Straight-line borders on a map of Africa","Many were drawn in agreements between colonial powers after the Berlin Conference, as this lesson explained."]]}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The Berlin Conference drew Africa’s borders.","It set rules for claiming land; borders came from later treaties between colonial powers."],["Africans did not resist.","Resistance was widespread, from Adwa and Samori Touré to Maji Maji and Yaa Asantewaa."],["Famines in colonial India were purely natural disasters.","Droughts set them off, but colonial policies on exports, taxes and relief made them far deadlier. These policies are on record."],["Colonialism can be judged as a balance sheet.","Most historians reject this; they ask who decided, who benefited and who paid."],["Only European states built empires.","The United States and Japan also took colonies in this period."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["new-imperialism","berlin-conference","effective-occupation","congo-free-state","battle-of-adwa"]}
    ]}
   ],
   try:[
    {id:"e2u11-l11-x1", after:1, type:"sort", q:"Is each item a motive for the new imperialism or a means that made it possible?", buckets:["Motive","Means"], items:[
      {t:"Demand for rubber and copper", b:0, why:"Raw materials were a reason to seek colonies."},
      {t:"Rivalry for strategic bases", b:0, why:"Strategic competition was a reason to expand."},
      {t:"National prestige", b:0, why:"Many leaders and newspapers treated colonies as a sign of national greatness."},
      {t:"Quinine against malaria", b:1, why:"It reduced deaths among European troops, making conquest easier."},
      {t:"The Maxim gun", b:1, why:"Machine guns gave colonial armies great firepower."},
      {t:"The telegraph", b:1, why:"Fast communication let capitals direct colonial wars."}
    ]},
    {id:"e2u11-l11-x2", after:2, type:"mcq", q:"What did the Berlin Conference of 1884–1885 actually do?", options:[
      {t:"It drew the borders of every African colony on one map.", why:"The German Foreign Office archive notes that it drew no specific borders."},
      {t:"It set rules for claiming African land.", ok:true, why:"Right. Borders were drawn later in treaties between colonial powers."},
      {t:"It gave African rulers a vote on their future.", why:"No African ruler was invited."},
      {t:"It ended the slave trade within Africa for good.", why:"The Act promised to suppress the slave trade, but this was not achieved, and that was not its main effect."}
    ]},
    {id:"e2u11-l11-x3", after:3, type:"match", q:"Match each atrocity or famine with those the record shows were responsible.", pairs:[
      ["Rubber quotas in the Congo Free State, 1885–1908","King Leopold II’s administration, the Force Publique and concession companies such as ABIR","Leopold owned the state personally until Belgium took it over in 1908."],
      ["Killings and camps in Southwest Africa, 1904–1908","German colonial troops under General Lothar von Trotha","Germany officially recognized these events as genocide in 2021."],
      ["Famine in British India, 1876–1878","The colonial government under Viceroy Lytton, which kept exports going and cut relief","A drought triggered the famine; policy made it far deadlier."],
      ["The destruction after the Maji Maji rising, 1905–1907","German forces who destroyed crops and villages","Most deaths came from the famine that followed."]
    ]},
    {id:"e2u11-l11-x4", after:3, type:"number", q:"Estimates of the population loss in the Congo Free State range from about 1 million to about 10 million. How many times larger is the highest estimate than the lowest?", answer:10, tol:0.1, unit:"times", why:"10 million ÷ 1 million = 10. The highest estimate is ten times the lowest, which shows how uncertain the figures are without a census.", wrongs:[{v:9, tol:0.1, why:"9 million is the difference (10 − 1), not the ratio. Divide 10 by 1."},{v:0.1, tol:0.01, why:"You divided the lowest by the highest. Divide the highest by the lowest."}]},
    {id:"e2u11-l11-x5", after:5, type:"spot", q:"A website on colonial Africa says this. Tap the parts that are inaccurate.", ask:"inaccurate", parts:[
      {t:"By 1914 only Ethiopia and Liberia were independent.", flag:false, why:"This is accurate."},
      " ",
      {t:"African peoples accepted colonial rule without resistance.", flag:true, why:"Resistance was widespread. Adwa, Samori Touré, Yaa Asantewaa and Maji Maji are examples."},
      " ",
      {t:"Ethiopia defeated Italy at Adwa in 1896.", flag:false, why:"This is accurate."},
      " ",
      {t:"The railways built under colonial rule cancel out the deaths it caused.", flag:true, why:"Most historians reject this “balance sheet” thinking. Building projects cannot cancel out atrocities."}
    ]},
    {id:"e2u11-l11-x6", after:6, type:"explain", q:"Why do most historians reject a “balance sheet” approach to colonialism, and what questions do they ask instead?", size:"3–5 sentences", model:"A balance sheet adds up gains such as railways and schools against harms such as killings and famines. It treats them as if they could cancel each other out. Historians reject this. Building projects cannot cancel atrocities. The projects mostly served colonial goals, and colonized people had no say in them. Instead, historians ask who decided each policy, who gained from it and who paid for it. They also debate long-term effects using evidence, such as studies of colonial institutions or of the slave trades.", points:["Describes what the balance-sheet approach does","Gives at least one reason historians reject it","States the alternative questions (who decided, benefited, paid)","Mentions evidence-based debate about long-term effects"]}
   ],
   apply:{
    intro:"These tasks use museum, archive and government pages. The subject includes atrocities; the sources you choose need not include graphic images.",
    tasks:[
     {t:"Read a museum or archive page critically", how:[
       "Find a museum or archive page about one event in this lesson. Examples: the Battle of Adwa, the Congo Free State, the Herero and Nama genocide, or the Indian famine of 1876–78.",
       "Note who made the page and when.",
       "Check whether it names who was responsible and gives figures as ranges with sources. Check whether it includes the voices of colonized people."
     ], write:"Page… made by… date… names who was responsible? … figures and sources… voices included… what I would add…"},
     {t:"Compare two maps of Africa", how:[
       "Find a map of Africa around 1880 and one around 1914 in an online atlas or encyclopedia.",
       "List three states or peoples that were independent in 1880 and under colonial rule in 1914.",
       "Note which colonial power ruled each in 1914."
     ], write:"1880… 1914… three examples and the colonial power for each… What the maps do not show…"}
    ],
    proof:"Notes judging one museum or archive page on whether it names who was responsible. A comparison of Africa in 1880 and in 1914."
   },
   read:[
    {book:"owh2", where:"Chapter 9 “Expansion in the Industrial Age”, sections 9.2 “Motives and Means of Imperialism”, 9.3 “Colonial Empires” and 9.4 “Exploitation and Resistance”", note:"Read it after this lesson. Section 9.4 has a feature on the Congo Free State. Note that section 9.3 says the Berlin Conference “allotted” parts of Africa; the conference set rules, and most borders came from later treaties."}
   ],
   sources:[{t:"German Federal Foreign Office, Political Archive: The General Act of the Berlin Conference", url:"https://archiv.diplo.de/arc-en/the-political-archive/general-act-2684414"},{t:"Pavlakis, D. (2023), The Crime of the Congo: A Question of Genocide in the Congo Free State, 1885–1908, in The Cambridge World History of Genocide, vol. 2, Cambridge University Press", url:"https://doi.org/10.1017/9781108765480.025"},{t:"Faber-Jonker, L. (2023), Rivers of Blood and Rivers of Money: The Herero and Nama Genocides in German Southwest Africa, 1904–1908, in The Cambridge World History of Genocide, vol. 2, Cambridge University Press", url:"https://doi.org/10.1017/9781108765480.027"},{t:"Sarkin, J. (2011), Germany’s Genocide of the Herero: Kaiser Wilhelm II, His General, His Settlers, His Soldiers, James Currey / Boydell & Brewer", url:"https://cambridge.org/core/books/germanys-genocide-of-the-herero/C2B5EF0168D4AC6E7CA6255952DF463E"},{t:"Hall-Matthews, D. (2008), Inaccurate Conceptions: Disputed Measures of Nutritional Needs and Famine Deaths in Colonial India, Modern Asian Studies 42(6): 1189–1212", url:"https://doi.org/10.1017/S0026749X07002892"},{t:"US Department of State, Office of the Historian: The Philippine-American War, 1899–1902", url:"https://history.state.gov/milestones/1899-1913/war"},{t:"US National Archives, Educator Resources: Petition Against the Annexation of Hawaii (1897)", url:"https://www.archives.gov/education/lessons/hawaii-petition"},{t:"Acemoglu, D., Johnson, S. and Robinson, J. A. (2001), The Colonial Origins of Comparative Development: An Empirical Investigation, American Economic Review 91(5): 1369–1401", url:"https://doi.org/10.1257/aer.91.5.1369"}]
  },
  /* ===================== LESSON 12 · The first globalization ===================== */
  {id:"e2u11-l12", title:"The first globalization (1870–1914), and looking back", minutes:85,
   hook:{q:"Between 1846 and 1940, tens of millions of people moved long distances. Which statement fits the historian Adam McKeown’s estimates?", options:["Almost all of them were Europeans going to the Americas","Europeans were about one third; large flows also went from India and southern China, and from northeast Asia and Russia","Most moved from the Americas to Europe","Very few people moved before air travel"], answer:1, reveal:"**About one third were Europeans going to the Americas.** McKeown (2004) estimated 55–58 million in that flow. He estimated 48–52 million from India and southern China to Southeast Asia and the lands around the Indian Ocean. And he estimated 46–51 million from northeast Asia and Russia to Manchuria, Siberia and Central Asia. Migration in this age was global, far beyond the Atlantic. This lesson looks at the first globalization and then back over the whole unit."},
   goals:[
     "Explain what historians mean by the first globalization of about 1870–1914, and what made it possible",
     "Describe the three great migrations of the period with McKeown’s estimates. Include indentured labor and the laws that kept Asian migrants out",
     "Explain who gained and who lost from global markets, and how the first globalization ended",
     "Connect the unit’s themes, from 1400 to 1914, and say how they lead into the 20th century"
   ],
   learn:[
    {h:"Twenty-one years in Fiji", body:[
      {lead:"In 1893, a young man from northern India named Totaram Sanadhya met a recruiter who promised him easy, well-paid work."},
      "According to his own account, he did not understand that he was signing a contract to work for five years in Fiji, a British colony in the South Pacific, thousands of kilometers away.",
      "He was taken to a sugar plantation. There, he wrote, the work was hard and the overseers were harsh.",
      "Totaram finished his contract and stayed on in Fiji for many years, as a small farmer and a priest. He returned to India in 1914.",
      "That year he published a book in Hindi about his 21 years in Fiji. It became a main source for the campaign in India to end the indenture system.",
      "His journey was one of millions in the first globalization. This lesson follows those journeys, the technology that made them possible, and the laws that tried to stop some of them."
    ]},
    {h:"A shrinking world", body:[
      {lead:"By 1900, world markets set prices for a farmer in Argentina, a factory worker in Germany and a tea picker in Sri Lanka."},
      "Historians and economists use the term [[first-globalization|first globalization]] for the years from about 1870 to 1914. In those years, trade, investment and migration between continents grew faster than ever before. In *Globalization and History* (1999), Kevin O’Rourke and Jeffrey Williamson studied prices. They showed that prices for goods such as wheat moved closer together across oceans, as transport became cheaper. Sociology, Unit 2, defined [[globalization]] in general. This lesson shows its first modern wave.",
      {list:[
        "**Steamships** became faster and cheaper, and refrigerated ships could carry meat and fruit. In 1882 a ship carried frozen meat from Dunedin, New Zealand, to Britain.",
        "**The Suez Canal** opened in 1869, cutting the sea route between Europe and Asia by thousands of kilometers.",
        "**The telegraph**: a lasting cable crossed the Atlantic in 1866, and by the 1870s cables linked Europe with India, China and Australia. News and prices moved in hours instead of weeks.",
        "**Railways** opened up whole continents. Lines crossed Canada (1885), India and Argentina. Work on the Trans-Siberian line began in 1891.",
        "**The gold standard**: by about 1900 most major economies tied their currencies to gold, which made exchange rates stable for trade and investment."
      ]},
      {h:"Your turn 1"},
      "Find the note you wrote in lesson 1: did ships or ideas connect the world more? Add one example from this lesson to your answer."
    ]},
    {h:"Three great migrations", body:[
      "Cheap steamships and railways made long-distance migration possible for millions. Migration Studies (International Studies, Units 19–22) looks at {{migration-in-history|migration in history}} in depth. The historian Adam McKeown (2004) estimated three great systems between 1846 and 1940:",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-soft" x="10" y="10" width="320" height="84" rx="10" stroke-width="2"/><text x="22" y="34">Europe → the Americas</text><text class="s" x="22" y="56">55–58 million</text><text class="s" x="22" y="76">mostly to the US, Argentina, Canada, Brazil</text><rect class="d-gold" x="10" y="106" width="320" height="84" rx="10" stroke-width="2"/><text x="22" y="130">India, southern China →</text><text class="s" x="22" y="152">Southeast Asia, Indian Ocean rim,</text><text class="s" x="22" y="170">South Pacific: 48–52 million</text><rect class="d-sage" x="10" y="202" width="320" height="84" rx="10" stroke-width="2"/><text x="22" y="226">Northeast Asia, Russia →</text><text class="s" x="22" y="248">Manchuria, Siberia, Central Asia,</text><text class="s" x="22" y="266">Japan: 46–51 million</text></svg>', alt:"Three boxes. Europe to the Americas: 55 to 58 million, mostly to the United States, Argentina, Canada and Brazil. India and southern China to Southeast Asia, the Indian Ocean rim and the South Pacific: 48 to 52 million. Northeast Asia and Russia to Manchuria, Siberia, Central Asia and Japan: 46 to 51 million.", cap:"Long-distance migration, 1846–1940, by Adam McKeown’s estimates (2004). Many migrants later returned home."},
      "According to OpenStax, about 28 million Europeans and Canadians moved to the United States in this period. About 4.5 million went to Argentina, where at one point they made up 30 percent of the people. Many migrants returned home, and some crossed back and forth several times.",
      {ex:"Task: what share of McKeown’s three flows was the Europe-to-Americas flow?\n\n1. Take the middle of each range: (55 + 58) ÷ 2 = 56.5; (48 + 52) ÷ 2 = 50; (46 + 51) ÷ 2 = 48.5 (all in millions).\n2. Add them: 56.5 + 50 + 48.5 = 155 million.\n3. Divide: 56.5 ÷ 155 = 0.36, or about 36 percent.\n\nCommon mistake: treating midpoints as exact. They are a rough guide; the point is that the Atlantic flow was about a third of the total, not almost all of it.", label:"Example: putting migration in proportion"}
    ]},
    {h:"Indentured labor and closed doors", body:[
      "After slavery was abolished, planters and colonial governments looked for new workers. They recruited [[indentured-labour|indentured laborers]]. These workers signed contracts that bound them to one employer for several years, usually five, in return for the journey and wages. From the 1830s to 1917, British colonial governments organized the hiring of Indian workers for Mauritius, Trinidad, British Guiana, Fiji and Natal. Chinese workers went under contract to Cuba, Peru and Southeast Asia. Recruiters often used pressure or lies to get signatures, and employers could treat workers harshly. But the system was legally different from slavery, and many workers chose to stay on as free residents.",
      "Totaram Sanadhya, from the opening scene, was one of the Indian workers sent to Fiji under this system.",
      "As Asian migration grew, several governments passed laws to stop it. The United States passed the **Chinese Exclusion Act** in 1882. Australia’s new federal parliament passed the **Immigration Restriction Act** in 1901, the basis of the “White Australia” policy. Canada and New Zealand imposed special taxes on Chinese arrivals. These laws were based on race. Historians have called the dividing line they drew a [[global-colour-line|global color line]]: open doors for Europeans, closed ones for Asians.",
      {warn:"Be careful with the word “free” migration. Many Europeans also traveled on borrowed money, and many Asian migrants moved freely without contracts. Indenture was one important system among several."},
      {h:"Poems on the walls: Angel Island"},
      "From 1910, US officials held many arriving Chinese migrants at an immigration station on Angel Island, in San Francisco Bay, while they questioned them under the Chinese Exclusion Act. Some waited for weeks or months.",
      {table:[["Question","Answer"],["What did they leave?","Poems in Chinese, carved or written on the wooden walls of the barracks"],["What do the poems say?","They speak of homesickness, anger at being held, and hope for a better life."],["When were they found again?","In 1970, a park ranger noticed the carvings in the old building, which was about to be torn down."],["Today","The station is a museum, and the poems have been collected in books."]]}
    ]},
    {h:"Who gained, who lost, and how it ended", body:[
      "Global markets raised incomes in many places and created new inequalities.",
      {list:[
        "**Exporters of food and raw materials** grew rich, such as Argentina, Australia and Canada. They sold wheat, beef and wool to Europe, often from land taken from Indigenous peoples.",
        "**Workers in Europe** gained from cheap imported food. But farmers in Europe faced falling prices, and many emigrated.",
        "**Colonies** were often made to produce one or two export crops, such as cotton, rubber or cocoa, which left them exposed when world prices fell.",
        "**Industrial and non-industrial regions** moved further apart. The [[great-divergence|Great Divergence]] of lesson 8 grew wider."
      ]},
      "Governments disagreed about trade. Britain followed [[free-trade|free trade]] after repealing its tariffs on grain, the Corn Laws, in 1846. Germany raised tariffs in 1879, and the United States kept high tariffs to protect its new industries. International Relations, Unit 23, and Economics, Units 13–16, explain the arguments on each side.",
      "The first globalization ended with World War I in 1914. War closed borders and cut trade, and most countries suspended the gold standard. World trade then took decades to recover: in 1950 its share of world output was still below the 1913 level, and only by 1973 was it well above it. Unit 12 tells that story."
    ]},
    {h:"Where you’ll see this: cables and clocks", body:[
      {table:[["What you see","How it links to this lesson"],["Messages and videos from another continent","Most data between continents still travels through cables on the sea floor, the successors of the telegraph cables first laid in the 1850s."],["The time on your phone","In 1884, at a conference in Washington, D.C., to which 26 countries were invited, delegates chose Greenwich, in London, as the prime meridian. World time zones are still counted from it."],["Fruit and meat from far away","Refrigerated ships, which carried frozen meat from New Zealand to Britain by 1882, began the long-distance food trade you see in supermarkets."]]}
    ]},
    {h:"Looking back: Unit 11 in one view", body:[
      "This unit followed five centuries in which the world became one connected system.",
      {table:[["Theme","What you learned"],["Connection","Voyages, the Columbian Exchange and silver linked every inhabited continent by 1571."],["Coercion","Conquest, the encomienda and mita, the Atlantic slave trade and colonial rule forced millions to work and move."],["Resistance","Enslaved people, maroons, rebels and colonized peoples fought back and changed the story."],["Ideas","Science, the Enlightenment and the Atlantic revolutions spread ideas of rights, and also exclusions."],["Industry","Machines and coal transformed work, cities and the environment, and gave rise to labor movements."],["Nations and empires","Nationalism built new states and challenged old empires, while a few powers took over much of the world."]]},
      "Through all of it, the same historical questions helped. Who made this source, and why? Whose voices are missing? Who decided, who benefited and who paid? Which numbers are estimates, and what range do they have? Where do historians disagree, and on what evidence?",
      "**Your turn 1, revisited.** There is no single answer. Ships, railways and cables carried people and goods. Ideas about rights, nations and race traveled with them, and changed what people did with those connections.",
      {key:"Next, Unit 12 follows the 20th century: two world wars, revolutions, decolonization, the Cold War and the world they made. Many of its stories begin in this unit."}
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Globalization began in the 1990s.","Trade, investment and migration grew very fast from about 1870 to 1914; some historians trace world trade back to 1571."],["Migration in this period was mostly Europeans going to the Americas.","By McKeown’s estimates, that flow was about a third; large flows came from India, China, northeast Asia and Russia."],["Indenture was the same as slavery.","It was a contract system with a fixed term, often abusive, but legally different from slavery."],["Global markets benefited everyone equally.","Gains were very uneven, and many colonies were tied to one or two exports."],["Globalization only grows.","The first globalization collapsed after 1914."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["first-globalization","gold-standard","suez-canal","chinese-exclusion-act"]}
    ]}
   ],
   try:[
    {id:"e2u11-l12-x1", after:1, type:"match", q:"Match each technology or institution with what it did for the first globalization.", pairs:[
      ["Suez Canal (1869)","Shortened the sea route between Europe and Asia","Ships no longer had to sail around Africa."],
      ["Transatlantic telegraph cable (1866)","Sent news and prices across the ocean in hours","Markets on both sides could react almost at once."],
      ["Refrigerated ships","Carried meat and fruit across oceans","In 1882 frozen meat traveled from New Zealand to Britain."],
      ["The gold standard","Kept exchange rates stable","Most major economies tied their currencies to gold by about 1900."]
    ]},
    {id:"e2u11-l12-x2", after:2, type:"number", q:"Use the midpoints of McKeown’s estimates: 56.5 million (Europe to the Americas), 50 million (India and southern China) and 48.5 million (northeast Asia and Russia). What percentage of the total was the India and southern China flow? Round to the nearest whole number.", answer:32, tol:0.6, unit:"%", why:"Total: 56.5 + 50 + 48.5 = 155 million. Share: 50 ÷ 155 = 0.32, about 32%.", wrongs:[{v:50, tol:0.6, why:"50 is the number in millions, not the percentage. Divide 50 by the total, 155."},{v:47, tol:1, why:"It looks as if you divided 50 by 106.5, leaving out one flow. Use all three: 155 million."},{v:36, tol:0.6, why:"36% is the share of the Europe-to-Americas flow. The question asks about India and southern China."}]},
    {id:"e2u11-l12-x3", after:3, type:"mcq", q:"What did the Chinese Exclusion Act (1882) and Australia’s Immigration Restriction Act (1901) have in common?", options:[
      {t:"Both encouraged Asian migration.", why:"Both restricted it."},
      {t:"Both used race to keep Asian migrants out.", ok:true, why:"Right. Historians call this dividing line a global color line."},
      {t:"Both ended indentured labor in the Caribbean.", why:"They were about entry to the United States and Australia."},
      {t:"Both were passed by the British Parliament.", why:"One was passed by the US Congress, the other by Australia’s federal parliament."}
    ]},
    {id:"e2u11-l12-x4", after:4, type:"sort", q:"In the first globalization, did each group mostly gain or face losses from global markets?", buckets:["Mostly gained","Faced losses"], items:[
      {t:"Landowners exporting wheat and beef in Argentina", b:0, why:"New markets in Europe raised their incomes."},
      {t:"Factory workers in Britain buying cheaper imported bread", b:0, why:"Cheap imported food raised the value of their wages."},
      {t:"Farmers in Europe competing with cheap imported grain", b:1, why:"Falling prices hurt them, and many emigrated."},
      {t:"Indigenous peoples whose land was taken for export farming", b:1, why:"Export booms in Argentina, Canada and Australia used land taken from them."},
      {t:"Colonies tied to one export crop when its price fell", b:1, why:"Depending on one crop left them exposed to price falls."}
    ]},
    {id:"e2u11-l12-x5", after:6, type:"mcq", q:"Which question from this unit best helps you judge any account of the period 1400–1914?", options:[
      {t:"“Which empire was the greatest?”", why:"Ranking empires does not help you judge evidence or responsibility."},
      {t:"“Who decided, who benefited and who paid?”", ok:true, why:"Right. These questions apply to voyages, slavery, industry and empire alike."},
      {t:"“Which date is the most important?”", why:"Dates matter, but they do not tell you whether an account is fair or accurate."},
      {t:"“Which country is to blame for everything?”", why:"The unit names specific actors and avoids blaming whole peoples."}
    ]},
    {id:"e2u11-l12-x6", after:7, type:"explain", q:"Explain how events from at least two earlier lessons of this unit prepared the way for the first globalization of 1870–1914.", size:"4–5 sentences", model:"The voyages and the silver trade of lessons 1 to 3 had already linked every inhabited continent by 1571. The Industrial Revolution of lesson 8 produced steamships, railways and telegraphs. These made trade and migration much cheaper and faster after 1870. The end of slavery (lesson 5) led planters and colonial governments to hire indentured workers from India and China. The new empires of lesson 11 gave a few powers control of large regions, which they organized around exports. Together these made a world economy with very uneven gains.", points:["Links at least two earlier lessons to the first globalization","Mentions technology from industrialization","Mentions labor or migration systems (for example indenture after abolition)","Notes that gains were uneven"]}
   ],
   apply:{
    intro:"These tasks close the unit by using what you learned on real sources.",
    tasks:[
     {t:"Trace a migration in public records", how:[
       "Choose one port of the period: for example Ellis Island in New York, Buenos Aires, Singapore, Durban or Port Louis in Mauritius.",
       "Find a museum or archive page about migrants who arrived there between 1870 and 1914.",
       "Note where most arrivals came from, under what conditions (free, indentured, assisted) and what laws applied to them."
     ], write:"Port… main origins… conditions… laws that applied… source… whose voices are in the source…"},
     {t:"Build a timeline of this unit", how:[
       "Choose ten events from Unit 11 that you think matter most, from different regions.",
       "Put them in order with their dates.",
       "Next to each, write one line: who decided, and who paid."
     ], write:"1… 2… 3… (event, date, who decided, who paid)… The region I knew least about before…"}
    ],
    proof:"Notes on migration through one port, and a ten-event timeline of the unit with who decided and who paid for each."
   },
   read:[
    {book:"owh2", where:"Chapter 10, section 10.4 “Communities in Diaspora”, and Chapter 6, section 6.2 “The Rise of a Global Economy”", note:"Read it after this lesson. Section 10.4 compares European and Asian migrants and the laws that restricted Asian migration."}
   ],
   sources:[{t:"McKeown, A. (2010), Chinese Emigration in Global Context, 1850–1940, Journal of Global History 5(1): 95–124", url:"https://doi.org/10.1017/S174002281000001X"},{t:"Lake, M. and Reynolds, H. (2008), Drawing the Global Colour Line: White Men’s Countries and the International Challenge of Racial Equality, Cambridge University Press", url:"https://doi.org/10.1017/CBO9780511805363"},{t:"US National Archives, Milestone Documents: Chinese Exclusion Act (1882)", url:"https://www.archives.gov/milestone-documents/chinese-exclusion-act"},{t:"US National Park Service, U.S. Immigration Station, Angel Island", url:"https://nps.gov/places/u-s-immigration-station-angel-island.htm"},{t:"Withers, C. W. J. (2017), Zero Degrees: Geographies of the Prime Meridian, Harvard University Press", url:"https://doi.org/10.4159/9780674978935"},{t:"OpenStax (2022), World History Volume 2, 10.4 Communities in Diaspora", url:"https://openstax.org/books/world-history-volume-2/pages/10-4-communities-in-diaspora"}]
  }
  ],
  checkpoint:["e2u11-q02","e2u11-q09","e2u11-q15","e2u11-q20","e2u11-q28","e2u11-q33","e2u11-q39","e2u11-q45","e2u11-q51","e2u11-q57","e2u11-q63","e2u11-q69"],
  cpBank:[
    {id:"e2u11-cp01", lesson:"e2u11-l1", level:1, q:"A tour guide says a European captain “discovered” a harbor in East Africa in 1500, where Swahili merchants were already trading. Which word fits the history better?", options:[
      {t:"Invented", why:"Nobody invents a harbor. The issue is that people were already there."},
      {t:"Reached, as the first European known to arrive", ok:true, why:"Right. It describes what was new without erasing the people already trading there."},
      {t:"Created", why:"The harbor and its trade existed before he arrived."},
      {t:"Conquered, as the first European captain to take it by force", why:"This changes the claim to one the guide did not make, and it may not be true."}
    ]},
    {id:"e2u11-cp02", lesson:"e2u11-l2", level:2, q:"A food blog says tomatoes are “ancient Italian food”. Using this unit, what is the best correction?", options:[
      {t:"Tomatoes first grew in Africa and reached Italy by land.", why:"Tomatoes came from the Americas, not Africa."},
      {t:"Tomatoes came from the Americas and reached Europe after 1492.", ok:true, why:"Right. Italian tomato dishes are a few centuries old, not ancient."},
      {t:"Tomatoes were brought to Italy by Zheng He’s fleets.", why:"Zheng He sailed the Indian Ocean and never reached Italy."},
      {t:"The blog is right; Roman cooks used tomatoes.", why:"Roman cooks could not have used tomatoes, which were unknown in Europe before 1492."}
    ]},
    {id:"e2u11-cp03", lesson:"e2u11-l3", level:2, q:"Oluwaseun finds a Spanish silver coin from the 1600s with Chinese merchants’ marks on it in a museum. What does it best show?", options:[
      {t:"That Spain ruled China", why:"Spain never ruled China. Trade, not rule, moved the coin."},
      {t:"That American silver reached China through trade", ok:true, why:"Right. Chinese demand drew silver from the Americas across the Pacific."},
      {t:"That China produced most of the world’s silver in its own mines and sold it to Spain", why:"China imported silver; most came from Spanish America and Japan."},
      {t:"That coins were rarely used in the 1600s", why:"The coin itself shows silver money traveled widely."}
    ]},
    {id:"e2u11-cp04", lesson:"e2u11-l4", level:2, q:"A student’s essay says: “Europe took Africa’s people.” Her teacher asks her to follow the rule of naming who did what. Which revision is best?", options:[
      {t:"“Africans sold themselves.”", why:"This is false and blames victims."},
      {t:"“Mistakes were made in the Atlantic.”", why:"This hides every actor."},
      {t:"“Everyone who lived in Europe and Africa at the time was equally guilty of the trade, whatever they did.”", why:"This blames whole peoples instead of the actors the record names."},
      {t:"“Merchants from Portugal, Britain and other states bought captives from some African rulers.”", ok:true, why:"Right. It names the carriers, the states and the sellers without blaming whole peoples."}
    ]},
    {id:"e2u11-cp05", lesson:"e2u11-l5", level:3, q:"Two museum labels describe Britain’s 1833 Act. Label A: “Parliament freed 800,000 slaves.” Label B: “After revolts and campaigns, Parliament ended slavery, paying owners £20 million and keeping freed people as unpaid apprentices until 1838.” Which is more complete, and why?", options:[
      {t:"A, because shorter labels are always clearer and more accurate for museum visitors", why:"Clarity matters, but A leaves out resistance and the terms of abolition."},
      {t:"A, because Parliament was the only actor involved", why:"Enslaved people’s revolts and mass campaigns pushed Parliament to act."},
      {t:"B, because it includes resistance and who gained from the terms", ok:true, why:"Right. It shows who pushed for change and who was compensated."},
      {t:"A, because the number of people freed is what visitors most need to know", why:"The number matters, but A leaves out who pushed for change and the terms that favored owners."}
    ]},
    {id:"e2u11-cp06", lesson:"e2u11-l6", level:1, q:"Priya’s notes say the Enlightenment “was invented in Paris and never left Europe”. Which example from the unit corrects her best?", options:[
      {t:"Newton’s *Principia* of 1687", why:"This is a European work, so it does not show ideas leaving Europe."},
      {t:"Rangaku scholars in Japan", ok:true, why:"Right. It shows new knowledge being studied and adapted far from Europe."},
      {t:"The Royal Society in London", why:"This is in Europe, so it supports her claim."},
      {t:"Montesquieu’s *The Spirit of the Laws*", why:"This is a French work, so it does not correct her claim."}
    ]},
    {id:"e2u11-cp07", lesson:"e2u11-l7", level:3, q:"A podcast says the French Revolution “ended slavery because of its ideals”. Which account combines lessons 5 and 7 best?", options:[
      {t:"France abolished it in 1794 under pressure from revolt, restored it in 1802 and ended it in 1848.", ok:true, why:"Right. It shows the role of enslaved people’s revolt and the reversal."},
      {t:"France never abolished slavery at any point.", why:"France abolished it twice, in 1794 and 1848."},
      {t:"The rebels ended slavery in all French colonies in 1789, with no pressure from the colonies or the people held there.", why:"The 1789 Declaration did not end slavery in the colonies. France ended it in 1794, under pressure."},
      {t:"Slavery ended in France’s colonies because Britain asked it to in 1807.", why:"Britain banned its own trade in 1807; French abolition followed different events."}
    ]},
    {id:"e2u11-cp08", lesson:"e2u11-l8", level:2, q:"Kenji says British cotton mills prove that industry grew from “British genius alone”. Which fact from lessons 4 and 8 together challenges this most?", options:[
      {t:"Watt patented his engine in 1769.", why:"This is a British invention, so it does not challenge his claim."},
      {t:"Steam railways opened in 1825 and 1830 and carried the mills’ cloth to the ports.", why:"This is another British development; it does not show outside links."},
      {t:"Their cotton was grown by enslaved people in the US South.", ok:true, why:"Right. British factories depended on enslaved labor in the Americas."},
      {t:"Arkwright opened a mill at Cromford.", why:"This supports the British story rather than challenging it."}
    ]},
    {id:"e2u11-cp09", lesson:"e2u11-l9", level:2, q:"A factory in 1880 offers workers accident insurance paid by the state. In which country, and from which political direction, did such a program first come on a large scale?", options:[
      {t:"Britain, from the Chartists in 1838", why:"The Chartists demanded political reforms, such as the vote, not state accident insurance."},
      {t:"France, from the revolutionaries of 1789", why:"The 1789 revolutionaries did not create social insurance."},
      {t:"The United States, from the Haymarket protesters in Chicago in 1886", why:"Haymarket was a labor rally; it did not create state insurance."},
      {t:"Germany, from the conservative Bismarck in the 1880s", ok:true, why:"Right. Bismarck introduced health, accident and old-age insurance partly to weaken the socialists."}
    ]},
    {id:"e2u11-cp10", lesson:"e2u11-l10", level:3, q:"Fatima reads that the Meiji government “unified an ancient nation” and also “absorbed the Ryukyu Kingdom in 1879”. Using lessons 8 and 10, what is the best interpretation?", options:[
      {t:"The two statements cannot both be true.", why:"They can: Japan had older shared traditions and also expanded and built its nation after 1868."},
      {t:"It drew on old traditions, but built the nation and its borders after 1868.", ok:true, why:"Right. Nation-building and industrialization went together, and the borders were not fixed."},
      {t:"Japan had no national government before 1945.", why:"The Meiji state was a strong national government from 1868."},
      {t:"The Ryukyu Kingdom joined Japan in 1603.", why:"It was absorbed in 1879, as Okinawa Prefecture."}
    ]},
    {id:"e2u11-cp11", lesson:"e2u11-l11", level:3, q:"A history textbook says: “The famine of 1876–78 in India was caused by drought; nothing could have been done.” Using lessons 11 and 12, which response is most accurate?", options:[
      {t:"Agree: drought is a natural event, so no policy mattered.", why:"The record documents policy choices that made the famine deadlier."},
      {t:"Disagree: there was no drought at all.", why:"A drought did trigger the crop failures."},
      {t:"Drought triggered it, but Lytton’s exports and relief cuts made it far deadlier.", ok:true, why:"Right. Global markets and documented policy choices shaped who died."},
      {t:"Disagree: the famine was caused by the Suez Canal closing.", why:"The canal stayed open; this is not a cause named by historians."}
    ]},
    {id:"e2u11-cp12", lesson:"e2u11-l12", level:1, q:"In 1900, a sugar plantation in Fiji has workers who signed five-year contracts in India. What were they?", options:[
      {t:"Indentured laborers", ok:true, why:"Right. British colonial governments sent Indian indentured workers to colonies such as Fiji until 1917."},
      {t:"Enslaved people under the Atlantic trade", why:"The Atlantic slave trade had ended, and these workers had contracts."},
      {t:"Maroons", why:"Maroons were people who had escaped slavery and founded free communities."},
      {t:"Criollos", why:"Criollos were people of Spanish descent born in the Americas."}
    ]}
  ],
  codex:[
    {id:"columbian-exchange", title:"The Columbian Exchange and the population collapse in the Americas", aka:["Great Dying","Columbian Exchange"], tags:["history","early modern","Americas"], summary:"The movement of plants, animals, diseases and people between the Americas and Afro-Eurasia after 1492, and the collapse of Indigenous populations that came with conquest.",
     levels:{
      starter:["Before 1492, the Americas and Afro-Eurasia had developed separately for thousands of years. After Columbus’s voyage, plants, animals and germs crossed the Atlantic in both directions. The historian Alfred Crosby called this the **Columbian Exchange** in 1972.","From the Americas came maize, potatoes, cassava, tomatoes, chili peppers, cacao and tobacco. From Afro-Eurasia came wheat, sugarcane, coffee, horses, cattle and pigs, and also diseases such as smallpox, measles and influenza.","For the peoples of the Americas, the exchange was a catastrophe. A 2019 study estimated that about 60 million people lived there in 1492, and that about 90 percent of the population was lost in the following century.",{key:"The exchange changed diets everywhere. Its deadliest part was disease, made worse by conquest, forced labor and enslavement."},"Use this entry with lesson 2 of Unit 11."],
      builder:["**Estimates.** No one counted the population of the Americas in 1492. Published estimates have ranged from very low figures (Kroeber, 1939) to about 112 million (Dobyns). Koch and colleagues (2019) combined more than a hundred regional estimates and gave a central figure of 60.5 million, with a middle range of about 45 to 78 million. OpenStax *World History* gives about 75 million.","**Responsibility.** Disease killed most victims, but it did not act alone. The Spanish crown granted colonists Indigenous labor through the encomienda. Conquistadors such as Hernán Cortés (Tenochtitlan, 1521) and Francisco Pizarro (the Inca Empire, from 1532) waged wars of conquest. From the 1570s, colonial officials used the mita to force Indigenous men into the silver mines of Potosí; UNESCO records about 13,500 mita workers there in the 1600s. War, hunger, overwork and displacement made people far more likely to die of disease.","**Effects elsewhere.** American crops spread across Africa, Asia and Europe. Maize and cassava became staples in Africa; sweet potatoes and maize spread in China. Historians debate how much these crops added to population growth.","**How to write about it.** Name the actors where the record shows them, give the scale as a range with its source, and list causes together: epidemics, war, forced labor, enslavement and famine. Avoid phrases such as “millions died after contact”, which hide who acted.","**A check for any source.** Does it give a range or a single number? Does it say where the number comes from? Does it explain the deaths only by disease? Does it include Indigenous accounts, such as the Nahuatl-language records of the conquest of Mexico?"],
      pro:["**Debates.** Historians such as David Jones criticize the idea of “virgin soil epidemics” because it can present the deaths as a biological accident and hide the social conditions created by conquest. Scholars also debate the word **genocide**: some apply it to the whole process, others to particular campaigns of killing and removal, and others prefer terms such as “the Great Dying”.","**Earth-system effects.** Koch and colleagues argued that the regrowth of forests on abandoned farmland took up carbon dioxide and contributed to cooling around 1600. Other scientists debate how large this effect was.","**Contemporary critics.** Bartolomé de las Casas, who had held an encomienda, condemned Spanish cruelty in *A Short Account of the Destruction of the Indies* (1552). The Spanish crown’s New Laws of 1542 banned the enslavement of Indigenous people, but colonists resisted them and forced labor continued in other forms.","**Reading figures.** Always ask for the range, the method and the date of an estimate, and check whether a source names those responsible.","**Regional variety.** The timing and size of the collapse varied by region. The Caribbean islands, the first places of sustained contact, suffered the earliest and most complete losses. Some highland and remote populations recovered sooner. Regional studies often disagree with hemisphere-wide estimates.","**Long-term effects.** Historians link the collapse to the growth of African slavery in the Americas, as colonists sought new workers, and to the spread of European settlement onto lands that had been farmed and managed by Indigenous peoples for thousands of years."]},
     related:["early-modern-empires","atlantic-slavery-and-abolition"], read:[{book:"owh2", where:"Chapter 5, section 5.2 “Crossing the Atlantic”, and Chapter 6, section 6.1 “European Colonization in the Americas”"}],
     sources:[{t:"Koch, Brierley, Maslin & Lewis (2019), Earth system impacts of the European arrival and Great Dying in the Americas after 1492, Quaternary Science Reviews (White Rose repository)", url:"https://eprints.whiterose.ac.uk/id/eprint/154711/"},{t:"UCL Geography: The ‘Great Dying’ of 1492 led to lower CO2 and a cooler planet", url:"https://www.ucl.ac.uk/geography/news/2019/feb/great-dying-1492-led-lower-co2-and-cooler-planet"},{t:"UNESCO World Heritage: City of Potosí", url:"https://whc.unesco.org/en/list/420/"}], checked:"2026-12"},
    {id:"early-modern-empires", title:"Empires of the early modern world (about 1450–1750)", aka:["gunpowder empires","Ottoman, Safavid, Mughal","Ming and Qing","Tokugawa"], tags:["history","early modern","empire"], summary:"The great land and sea empires of about 1450–1750, how they held power, and how silver from the Americas and Japan linked them.",
     levels:{
      starter:["Around 1600, most of the world’s people lived in large empires. Many of the biggest and richest were in Asia: the **Ottoman Empire** (centered on Istanbul from 1453), **Safavid Iran** (from 1501), **Mughal India** (from 1526), **Ming and then Qing China** (the Qing from 1644), and **Tokugawa Japan** (from 1603). Spain and Portugal built empires across the oceans.","These states used armies and guns, but also taxes, religion, skilled officials, marriage alliances and bargains with local leaders.","Silver connected them. Silver mined in Spanish America from 1545, and in Japan, flowed in huge amounts to China, where the Ming government collected taxes in silver.",{key:"In 1600 the world economy had several centers, and China’s demand for silver was one of its engines."}],
      builder:["**Ottomans.** Sultan Mehmed II captured Constantinople in 1453. The devshirme took boys from Christian families in the Balkans, converted them and trained them as soldiers or officials. Religious communities ran many of their own affairs, an arrangement later called the millet system.","**Safavids.** Shah Ismail I made Twelver Shi’a Islam the state religion; Shah Abbas I (1588–1629) rebuilt Isfahan as his capital.","**Mughals.** Babur won at Panipat in 1526. Akbar (1556–1605) built a ranked, salaried service and abolished the jizya in 1564; Aurangzeb restored it in 1679.","**Qing and Tokugawa.** The Manchu Qing expanded far into Inner Asia. In the 1750s the Qianlong emperor’s armies destroyed the Dzungar state; Qing troops killed a large share of the Dzungar people, and disease and famine killed many of the rest. The Tokugawa banned Christianity, expelled Portuguese traders in 1639 and confined the Dutch to Dejima, but trade continued through Nagasaki, Tsushima, Satsuma and with the Ainu.","**Companies.** The English East India Company (1600) and the Dutch VOC (1602) were joint-stock companies with powers to wage war. In 1621 the VOC under Jan Pieterszoon Coen conquered the Banda Islands, killing, enslaving or expelling most of the inhabitants.","**How they held together.** All these states had to raise taxes over huge areas. The Ottomans used land grants to cavalry and, later, tax farming. The Mughals ranked officials as mansabdars and paid them from assigned land revenue. The Ming and Qing used examinations to select officials. The Tokugawa kept regional lords (daimyo) loyal by requiring them to spend every other year in Edo.","**Religion.** Rulers used religion to claim legitimacy, but policies differed: the Safavids pressed conversion to Shi’a Islam; Akbar welcomed debate among faiths; the Tokugawa banned Christianity."],
      pro:["**“Gunpowder empires.”** Marshall Hodgson’s label for the Ottoman, Safavid and Mughal states stresses military technology. Critics note that guns spread widely and that fiscal systems, religious legitimacy and elite bargaining explain more of these states’ strength and longevity.","**“Sakoku.”** The term “closed country” was applied to Tokugawa policy later. Many historians now describe it as controlled trade through four gateways.","**Silver and world trade.** Dennis Flynn and Arturo Giráldez (1995) argued that world trade began in 1571, when the founding of Manila linked the Americas and Asia directly. Critics debate whether one date can mark such a beginning, but the centrality of Chinese demand is widely accepted.","**Banda.** Historians writing in *The Cambridge World History of Genocide* describe the VOC’s conquest of the Banda Islands as genocide; population estimates for the islands before 1621 vary.","**Comparisons.** Comparing these empires helps test general claims. For example, the claim that Europe was uniquely dynamic in 1600 is hard to sustain when set against the size, wealth and administrative skill of the Ottoman, Mughal and Qing states.","**Sources.** Historians use tax registers, court records, travelers’ accounts, merchant letters and archaeology. Each has its own bias: tax records show what rulers wanted to collect, not what people paid; travelers often misunderstood what they saw."]},
     related:["columbian-exchange","first-globalization"], read:[{book:"owh2", where:"Chapter 2 “Exchange in East Asia and the Indian Ocean” and Chapter 4 “The Islamic World”"}],
     sources:[{t:"Flynn & Giráldez, Born with a “Silver Spoon”: The Origin of World Trade in 1571 (Journal of World History, 1995), reprinted chapter", url:"https://www.taylorfrancis.com/chapters/edit/10.4324/9781315249094-13/born-silver-spoon-origin-world-trade-1571-dennis-flynn-arturo-gir%C3%A1ldez"},{t:"UNESCO World Heritage: City of Potosí", url:"https://whc.unesco.org/en/list/420/"}], checked:"2026-12"},
    {id:"atlantic-slavery-and-abolition", title:"The Atlantic slave trade, resistance and abolition", aka:["transatlantic slave trade","Middle Passage","abolition"], tags:["history","slavery","Atlantic world"], summary:"How the Atlantic slave trade worked, how large it was according to the SlaveVoyages database, how enslaved people resisted, and how slavery was abolished.",
     levels:{
      starter:["From the early 1500s to the 1860s, European and American merchants, backed by their governments, carried enslaved Africans across the Atlantic to work in the Americas. The SlaveVoyages database estimates that about **12.5 million** people were forced onto ships and about **10.7 million** arrived alive.","Brazil received about 4.8 million people, nearly half. Mainland North America received about 388,000.","Enslaved people resisted in every way they could: by keeping their cultures, escaping to free **maroon communities**, revolting on ships and plantations, and, in Saint-Domingue, by overthrowing slavery and founding Haiti in 1804.","Slavery in the Americas ended step by step, from Haiti (1804) to Brazil (1888).",{key:"Behind every number is a person. The trade was run by named states, companies and merchants, and resisted by the people it enslaved."}],
      builder:["**Who ran it.** Ships under the Portuguese or Brazilian flag carried about 5.8 million people; British ships about 3.3 million; French ships about 1.4 million; Spanish and Uruguayan ships about 1.1 million; Dutch ships about 0.55 million; US ships about 0.3 million (SlaveVoyages estimates by flag). The Royal African Company held an English monopoly from 1672. African rulers and merchants sold captives at the coast; some states, such as Dahomey and Asante, grew strong from the trade, while others, such as Afonso I of Kongo in 1526, protested.","**Deaths at sea.** The difference between embarked and landed is about 1.8 million. Published estimates of deaths on the crossing range from about 1.5 million (NEH) to about 2 million (OpenStax). Deaths before embarkation are poorly recorded.","**Resistance.** David Richardson estimated that up to 1 in 10 voyages in the 1700s saw a revolt. Major risings included Tacky’s Revolt (1760), Demerara (1823), the Christmas Rebellion in Jamaica (1831–32) and the Malê revolt in Bahia (1835).","**Using the database.** The SlaveVoyages website lets anyone explore voyage records and estimates by period, flag, region of embarkation and region of arrival. It also has an African Names Database, built from records of people freed from slave ships in the 1800s."],
      pro:["**Abolition dates.** France 1794 (restored 1802; final 1848); Haiti 1804; British and US trade bans 1807–1808; British Act 1833, in force 1834, with apprenticeship until 1838; Dutch colonies 1863; United States 1865; Cuba 1886; Brazil 1888.","**Terms of abolition.** Britain paid £20 million to slave owners; the freed people received nothing (UCL Legacies of British Slavery). France made Haiti pay 150 million francs in 1825, later reduced to 90 million.","**Why abolition?** Eric Williams (*Capitalism and Slavery*, 1944) argued that slavery was abandoned as it became less profitable. Seymour Drescher (*Econocide*, 1977) showed it was still profitable. Many historians now stress the combination of resistance by enslaved people, mass campaigns including Black abolitionists such as Equiano and Cugoano, religious and Enlightenment ideas, and shifting interests.","**After abolition.** Indentured labor, sharecropping and racist laws continued to restrict freed people and their descendants.","**Accountability.** The record names the states, companies and merchants that ran the trade, the planters who bought enslaved people, and the African rulers and merchants who sold captives. Responsibility belongs to those who ran and profited from the system; blaming whole peoples is inaccurate.","**Legacies.** Debates continue about reparations and about how institutions that benefited, such as banks, universities and churches, should respond. These are current political debates; historians’ role is to document the facts on which they draw."]},
     related:["columbian-exchange","age-of-revolutions","migration-in-history"], read:[{book:"owh2", where:"Chapter 5, section 5.4 “The Atlantic Slave Trade”, and Chapter 10, section 10.3 “Coerced and Semicoerced Labor”"}],
     sources:[{t:"SlaveVoyages: Trans-Atlantic Slave Trade Estimates", url:"https://legacy.slavevoyages.org/assessment/estimates"},{t:"NEH, Humanities magazine (2010): Gross Injustice", url:"https://www.neh.gov/humanities/2010/septemberoctober/feature/gross-injustice"},{t:"UCL Legacies of British Slavery: Context", url:"https://www.ucl.ac.uk/lbs/project/context/"}], checked:"2026-12"},
    {id:"science-and-enlightenment", title:"The Scientific Revolution and the Enlightenment", aka:["Age of Reason","Scientific Revolution"], tags:["history","ideas","early modern"], summary:"New ways of studying nature (about 1540–1700) and the 1700s movement for reason, rights and toleration, with their global roots and their exclusions.",
     levels:{
      starter:["Between about 1540 and 1700, scholars in Europe changed how nature was studied. They relied on observation, experiment and mathematics. Copernicus argued that the Earth goes around the Sun (1543); Galileo used a telescope (1609–10); Newton explained motion and gravity (1687).","In the 1700s, the **Enlightenment** applied this confidence in reason to government and society. Thinkers argued for natural rights, government by consent, separation of powers and religious toleration.","These ideas built on older knowledge from the Islamic world, India and China, and they were taken up and changed in many places, from Istanbul to Edo to Port-au-Prince.",{key:"The Enlightenment promised rights to all, but most of its thinkers excluded women, enslaved people and colonized peoples."},"Use this entry with lesson 6 of Unit 11, and with Political Science, Unit 17, for the social contract."],
      builder:["**Earlier roots.** Ibn al-Haytham’s *Book of Optics* tested ideas by experiment. Astronomers at Maragha and Ibn al-Shatir developed planetary models; some of Copernicus’s tools resemble theirs. Indian mathematicians developed place-value numerals with zero, and the Kerala school worked with infinite series.","**Spread.** Scientific societies (Royal Society 1660; French Academy 1666), journals, letters, the *Encyclopédie* (1751–1772) and a growing public sphere of coffeehouses, salons and newspapers spread new ideas. İbrahim Müteferrika printed books in Istanbul from 1729. Japanese rangaku scholars published the *Kaitai Shinsho* in 1774.","**Key texts.** Locke, *Two Treatises* (1689); Montesquieu, *The Spirit of the Laws* (1748); Rousseau, *The Social Contract* (1762); Smith, *The Wealth of Nations* (1776); Kant, “What Is Enlightenment?” (1784).","**Institutions mattered.** Scientists shared results so others could test them, through letters, journals and societies. This made knowledge public and open to checking, an idea still central to science today.","**Women in science.** Some women took part despite being excluded from universities and societies. Émilie du Châtelet translated Newton’s *Principia* into French with her own commentary (published 1759). Maria Sibylla Merian studied and drew insects in Suriname (1705).","**Religion.** Many scientists, including Newton, were deeply religious. Conflicts such as Galileo’s trial were about authority and interpretation, not a simple war between science and faith."],
      pro:["**Was it a revolution?** Steven Shapin (1996) argued that the change was gradual, varied and tied to older ideas. Others defend the term because the period changed scientific institutions and methods decisively.","**Exclusions.** Wollstonecraft (1792) and Olympe de Gouges (1791) demanded rights for women; the French revolutionary government executed de Gouges in 1793. Locke held shares in the Royal African Company. Hume added a racist footnote to “Of National Characters” (1753 edition), and Kant wrote about a hierarchy of races; such claims fed later scientific racism.","**Interpretations.** Some historians see Enlightenment universalism as the source of later emancipation movements; others stress its role in justifying empire. Sebastian Conrad (2012) argues for a global history of the Enlightenment, shaped by connections and by people outside Europe who used and changed its ideas.","**Reading primary sources.** When you read an Enlightenment text, ask who the author meant by “men” or “the people”. Many texts that speak of universal rights were written by people who accepted slavery or the exclusion of women. Others, such as Condorcet, argued for extending rights more widely.","**Spread through translation.** Ideas changed as they were translated. Rangaku scholars chose which Dutch books to translate; Ottoman, Persian and Arabic readers met European ideas through their own debates about reform. Historians increasingly study these exchanges in both directions."]},
     related:["age-of-revolutions","social-contract-theories","adam-smith"], read:[{book:"owh2", where:"Chapter 7, sections 7.1 “The Enlightenment” and 7.2 “The Exchange of Ideas in the Public Sphere”"}],
     sources:[{t:"OpenStax, World History Volume 2, 7.1 The Enlightenment", url:"https://openstax.org/books/world-history-volume-2/pages/7-1-the-enlightenment"},{t:"Stanford Encyclopedia of Philosophy: Enlightenment", url:"https://plato.stanford.edu/entries/enlightenment/"}], checked:"2026-12"},
    {id:"age-of-revolutions", title:"The age of revolutions (1770s–1820s)", aka:["Atlantic revolutions","Haitian Revolution","Latin American independence"], tags:["history","revolution","Atlantic world"], summary:"The American, French, Haitian and Latin American revolutions: causes, key documents, and who gained and who did not.",
     levels:{
      starter:["Between the 1770s and the 1820s, revolutions changed the governments of most of the Atlantic world. They are called the **Atlantic revolutions**.","The **American Revolution** (1775–1783) created the United States. The **French Revolution** (from 1789) ended absolute monarchy and declared the rights of man. The **Haitian Revolution** (1791–1804) ended slavery in Saint-Domingue and created Haiti. Wars in **Spanish America** (1808–1826) created many new states, and Brazil separated from Portugal in 1822.","All spoke of liberty and rights, but they gave rights to different groups.",{key:"For each revolution, ask: who led it, who gained rights, and who was left out?"},"Use this entry with lesson 7 of Unit 11. The key documents are the US Declaration of Independence (1776), the French Declaration of the Rights of Man and of the Citizen (1789) and Haiti’s Declaration of Independence (1804)."],
      builder:["**Causes.** Long-term: Enlightenment ideas, war debts after the Seven Years’ War (1756–1763), and unequal rights and slavery. Short-term triggers: tax laws, France’s debt crisis of 1789, Napoleon’s invasion of Spain in 1808.","**Limits.** The US Constitution protected slavery (the three-fifths clause; the slave trade allowed until 1808). French women did not gain the vote until 1944, and Napoleon restored slavery in 1802. In Spanish America, criollo elites gained most; many Indigenous communities lost land.","**Haiti.** About 500,000 enslaved people, 40,000 white people and 30,000 free people of color lived in Saint-Domingue around 1789 (OpenStax). The revolt began in August 1791. Toussaint Louverture led it; Napoleon’s forces seized him in 1802 and he died in prison in 1803. Dessalines declared independence on January 1, 1804.","**France.** The Estates-General met in May 1789; the Bastille fell on July 14; the Declaration of the Rights of Man followed in August. France became a republic in 1792. During the Terror (1793–1794), about 17,000 people were officially executed, and many more died in prisons and in the Vendée war. Napoleon took power in 1799.","**Spanish America.** Napoleon’s invasion of Spain in 1808 broke the link between the colonies and the crown. Criollo-led councils took power. Hidalgo’s call to revolt (1810), Bolívar’s and San Martín’s campaigns, and the Battle of Ayacucho (1824) ended Spanish rule on the mainland. Brazil became an independent empire in 1822.","**Who gained.** Mostly men with property, and in Spanish America mostly criollo elites. In Haiti, formerly enslaved people."],
      pro:["**The indemnity.** In 1825 Charles X demanded 150 million francs, backed by warships, as the price of recognition. It was reduced to 90 million in 1838 and paid off in 1878; the loans taken to pay it were paid off in the 20th century (National Library of France). Historians and economists debate its long-term effect on Haiti’s development.","**Connections.** The revolutions influenced one another: French aid to the Americans deepened France’s debt; the French Revolution’s language was taken further in Saint-Domingue; Haiti’s president Pétion supplied Bolívar in 1816 on condition that he free enslaved people.","**Interpretations.** Older accounts centered the American and French cases. Historians now place Haiti at the center of the age of revolutions as the one revolution that ended slavery and colonial rule together.","**Contested numbers.** Death tolls for the Terror, the Vendée war, the Haitian Revolution and the Latin American wars are uncertain. Give official figures with their source and say what they leave out.","**Comparative questions.** Why did slavery end in Haiti in 1804 but survive in the United States until 1865 and in Brazil until 1888? Historians point to who led each revolution, how dependent elites were on slavery, and how the wars were fought. Comparing cases this way is one of the main tools of historical explanation."]},
     related:["science-and-enlightenment","atlantic-slavery-and-abolition","nationalism-and-nation-states"], read:[{book:"owh2", where:"Chapter 7, section 7.3 “Revolutions: America, France, and Haiti”, and Chapter 8 “Revolutions in Latin America”"}],
     sources:[{t:"National Library of France (BnF): Haiti’s independence debt", url:"https://heritage.bnf.fr/france-ameriques/en/haiti-independence-debt-article"},{t:"OpenStax, World History Volume 2, 7.3 Revolutions: America, France, and Haiti", url:"https://openstax.org/books/world-history-volume-2/pages/7-3-revolutions-america-france-and-haiti"}], checked:"2026-12"},
    {id:"industrial-revolution", title:"The Industrial Revolution", aka:["industrialization","Great Divergence"], tags:["history","economy","industry"], summary:"The shift to machine production powered by coal and steam, which began in Britain around the 1760s, the debate about why it began there, and how it spread.",
     levels:{
      starter:["For most of history, energy came from muscle, wind, water and wood. From about the 1760s, in Britain, machines driven first by water and then by coal-fired steam engines began to make goods in factories. This is the **Industrial Revolution**.","Key steps include Newcomen’s steam engine (1712), Watt’s improved engine (1769), Arkwright’s mill at Cromford (1771) and steam railways (1825, 1830).","Industry spread to Belgium, France, the German states and the United States, and later to Russia, India, Egypt and Japan.",{key:"Industrialization raised output per person far above anything in earlier history, and changed work, cities and the environment."},"Use this entry with lesson 8 of Unit 11. The economic side of these questions is explained in Economics, Units 13–16."],
      builder:["**A global industry.** Cotton was the leading early industry. Parliament restricted Indian cloth imports with the Calico Acts (1700, 1721). Raw cotton came mainly from the US South, grown by enslaved people; Sven Beckert calls this “war capitalism”.","**Why Britain?** Robert Allen (2009): high wages and cheap coal made labor-saving machines profitable. Joel Mokyr (2009): an “industrial Enlightenment” of useful knowledge. North and Weingast (1989): institutions after 1688. Kenneth Pomeranz (2000): coal and colonies released Britain from land and energy limits; his book made the term “Great Divergence” widely used. Eric Williams (1944): slavery’s profits. Nicholas Crafts (2010) called Allen’s and Mokyr’s accounts “complementary rather than competing”.","**Spread.** Japan’s Meiji government built model factories such as the Tomioka Silk Mill (1872), with French machinery; UNESCO notes it helped make Japan the leading exporter of raw silk.","**Before and after.** Before industrialization, most people farmed and most goods were made by hand at home or in small workshops. After it, more people worked for wages in factories, mines and mills, at a pace set by clocks and machines, and more lived in cities.","**The Second Industrial Revolution.** From about 1870, steel, chemicals, electricity, the telephone and oil-powered engines created new industries. Germany and the United States led it, often through large companies and research laboratories."],
      pro:["**Timing of divergence.** Pomeranz placed the Great Divergence after about 1750, comparing Britain with China’s Yangzi Delta. Other economic historians, using wage and output data, argue that northwest Europe was already ahead earlier. The debate turns on data quality and on which regions are compared.","**Slavery and industry.** Estimates of slave-trade profits as a share of British investment are often small, which some use against Williams. Others argue that the relevant link is broader: slave-grown cotton, colonial markets and credit networks.","**Environment.** Industrial pollution produced early environmental conflicts, such as the campaign led by Tanaka Shōzō over the Ashio copper mine in Japan, and began the long rise in atmospheric carbon dioxide.","**India’s textile industry.** Historians debate how far British policy, as opposed to machine competition, caused the decline of Indian handloom weaving in the 1800s. Both played a part; the Calico Acts show that protection helped British industry at the start, and colonial rule later shaped India’s trade.","**Measuring growth.** British growth rates in the early Industrial Revolution were slower than older accounts suggested. Economic historians such as Crafts revised them downward in the 1980s. Faster growth came after about 1830, as steam power spread. The revision changed the picture from a sudden “take-off” to a gradual acceleration."]},
     related:["industrial-society-and-labor","first-globalization"], read:[{book:"owh2", where:"Chapter 6, section 6.3 “Capitalism and the First Industrial Revolution”, and Chapter 9, section 9.1 “The Second Industrial Revolution”"}],
     sources:[{t:"Crafts (2010), Explaining the First Industrial Revolution: Two Views, CAGE working paper, University of Warwick", url:"https://warwick.ac.uk/fac/soc/economics/research/centres/cage/manage/publications/10.2010_craftsindustrial.pdf"},{t:"UNESCO World Heritage: Tomioka Silk Mill and Related Sites", url:"https://whc.unesco.org/en/list/1449/"}], checked:"2026-12"},
    {id:"industrial-society-and-labor", title:"Industrial society: work, labor movements and socialism", aka:["labor movement","trade unions","Factory Acts","socialism"], tags:["history","labor","ideologies"], summary:"Living and working conditions in industrial cities, child labor laws, the rise of labor movements, and the main socialist and reform responses.",
     levels:{
      starter:["Industry drew people into fast-growing cities, where housing, water and sewers lagged behind. Factory workers often worked twelve or more hours a day, and children worked in mills and mines.","Workers organized **labor unions**, cooperatives and political movements. Governments passed the first labor laws, such as Britain’s Factory Act of 1833 and Mines Act of 1842.","Thinkers and movements offered different answers: utopian socialism, Marxist socialism, anarchism, social democracy, Christian social teaching and liberal or conservative reform.",{key:"Many workers’ rights common today, such as limits on hours and bans on child labor, were won through long struggles in the 1800s."},"Use this entry with lesson 9 of Unit 11. Political Science, Unit 17, compares the ideologies in more depth."],
      builder:["**The 1833 Act** (UK National Archives): no children under nine in textile mills; at most nine hours a day for ages 9–13 and twelve for ages 13–18; no night work for children; two hours of school a day; four inspectors.","**Labor milestones.** Combination Acts repealed (1824); Tolpuddle (1834); Chartism (from 1838); Rochdale cooperative (1844); Haymarket (1886) and the call for May Day demonstrations (1889); the London match workers’ strike (1888); silk workers’ strikes in Kōfu, Japan (1886).","**Ideas.** Marx and Engels, *The Communist Manifesto* (1848); Marx, *Capital*, vol. 1 (1867); Pope Leo XIII, *Rerum Novarum* (1891). Bismarck’s social insurance: health (1883), accident (1884), old age (1889).","**Beyond Britain.** Labor movements grew in many countries: Germany’s Social Democratic Party became a mass party; American unions formed federations; in Japan, women silk workers in Kōfu struck in 1886, and unions formed in the late 1890s before a police law of 1900 restricted them.","**Women workers.** Women and girls made up much of the textile workforce in Britain, the United States and Japan. They organized strikes such as the London match workers’ strike of 1888, and they were often paid less than men for similar work.","**Cooperatives.** The Rochdale shop of 1844 shared profits among its members; cooperatives spread to farming, banking and housing worldwide."],
      pro:["**The standard of living debate.** Optimists stress rising real wages and cheaper goods; pessimists stress urban mortality, long hours and the loss of skilled trades. Most recent estimates suggest British real wages rose slowly until about the middle of the 1800s and faster afterward, with large differences between groups. Charles Feinstein (1998) estimated a rise of less than 15 percent in working-class living standards between the 1780s and the 1850s.","**Ideologies compared fairly.** Supporters of socialism saw common ownership as a way to end exploitation; critics argued it would weaken incentives and concentrate power. Social democrats sought reform through elections and unions; critics on each side said it went too far or not far enough. Political Science, Unit 17, compares these ideologies in detail.","**Enforcement.** Early laws were weakly enforced, which is one reason unions and reformers kept campaigning.","**Sources.** Government inquiries, factory inspectors’ reports, workers’ autobiographies, union records and novels all describe industrial work. Each has a purpose: inquiries were often designed to support or block a law, and novels shaped public feeling. Historians compare them.","**Long-term outcomes.** Limits on hours, bans on child labor, accident insurance and legal unions spread across industrial countries between the 1830s and the 1920s. The International Labour Organization, founded in 1919, set international standards. Unit 12 continues this story.","**Debates today.** Historians still argue about how much unions, laws and economic growth each contributed to better conditions."]},
     related:["industrial-revolution","karl-marx","political-ideologies"], read:[{book:"owh2", where:"Chapter 10, sections 10.2 “Life in the Industrial City” and 10.5 “Regulation, Reform, and Revolutionary Ideologies”"}],
     sources:[{t:"UK National Archives: 1833 Factory Act", url:"https://www.nationalarchives.gov.uk/education/resources/1833-factory-act/"},{t:"OpenStax, World History Volume 2, 10.5 Regulation, Reform, and Revolutionary Ideologies", url:"https://openstax.org/books/world-history-volume-2/pages/10-5-regulation-reform-and-revolutionary-ideologies"}], checked:"2026-12"},
    {id:"nationalism-and-nation-states", title:"Nationalism and the making of nation-states in the 1800s", aka:["unification of Italy","unification of Germany","nation-building","Tanzimat"], tags:["history","nationalism","19th century"], summary:"How nationalism spread after the French Revolution, how Italy and Germany were unified, how nationalism challenged empires, and how it took shape outside Europe.",
     levels:{
      starter:["After the French Revolution, many people came to believe that sovereignty belonged to the nation and that each nation should have its own state.","Greece won independence from the Ottoman Empire (recognized 1830). Italy was unified as a kingdom in 1861 and Germany as an empire in 1871, mainly by one strong kingdom each, through diplomacy and wars.","New states then worked at **nation-building**: schools, a shared language, army service, flags and holidays.","Nationalism also grew outside Europe: in Meiji Japan, the Philippines, India, Egypt and China.",{key:"Nationalism could free peoples from empires, and it could also exclude minorities and justify wars."},"Use this entry with lesson 10 of Unit 11, and with International Relations, Unit 21, for definitions."],
      builder:["**Debate on origins.** Modernists such as Ernest Gellner and Benedict Anderson (1983) link nations to industry, mass schooling and print. Anthony D. Smith argues that older ethnic communities and myths shaped many nations. International Studies, Unit 6, explains this debate.","**Empires respond.** The Ottoman Tanzimat (1839–1876) promised equal treatment for all subjects; Austria became Austria-Hungary in 1867; Russia pursued Russification.","**Outside Europe.** The Meiji state built national schools and conscription (1873) and absorbed the Ryukyu Kingdom (1879). José Rizal’s writings inspired the Philippine Revolution of 1896. The Indian National Congress was founded in 1885. Urabi’s movement in Egypt (1879–1882) ended with British occupation.","**Two ways of building nations.** Some nations were built mainly by states from above, through schools, armies and symbols, as in Italy, Germany and Meiji Japan. Others grew from movements against foreign rule, as in Greece, the Philippines and, later, India. Many cases mixed both.","**Symbols.** Many national flags, anthems and holidays were created or given new meaning in the 1800s. Dating a symbol is a simple way to see nation-building at work.","**The 1848 revolutions.** Uprisings in France, the German and Italian states and the Austrian Empire demanded constitutions and national rights. Most failed within a year, but they spread national ideas widely."],
      pro:["**Language as evidence.** Linguists’ estimates of how many Italians spoke standard Italian in 1861 range from about 2.5 percent (De Mauro) to about 10 percent. The figure is often used to show how much nation-building followed unification.","**Quotations.** “We have made Italy; now we must make Italians” is usually attributed to Massimo d’Azeglio, but historians note that the exact wording is uncertain.","**Two faces.** The same principle of national self-determination supported independence movements and justified forced assimilation and territorial expansion. Historians therefore study nationalism case by case, asking who defined the nation and who was left out.","**Minorities.** National unification often turned regional or minority languages into “dialects” and pressed speakers to adopt the national standard. The Ryukyuan and Ainu peoples in Japan, Poles and Danes in the German Empire, and many groups in the Russian Empire experienced this pressure.","**Avoid hindsight.** Many people in the 1800s identified first with a town, region, religion or ruler, not a nation. Historians try to recover these older loyalties instead of reading today’s national identities back into the past.","**Civic and ethnic ideas.** Some nationalists defined the nation by shared citizenship and laws; others by shared descent, language or religion. International Studies, Unit 6, calls these civic and ethnic nationalism. Most real movements mixed the two."]},
     related:["age-of-revolutions","new-imperialism","theories-of-nationalism"], read:[{book:"owh2", where:"Chapter 7, section 7.4 “Nationalism, Liberalism, Conservatism, and the Political Order”"}],
     sources:[{t:"OpenStax, World History Volume 2, 7.4 Nationalism, Liberalism, Conservatism, and the Political Order", url:"https://openstax.org/books/world-history-volume-2/pages/7-4-nationalism-liberalism-conservatism-and-the-political-order"}], checked:"2026-12"},
    {id:"new-imperialism", title:"The new imperialism and colonial rule (about 1870–1914)", aka:["Scramble for Africa","Berlin Conference","Congo Free State","colonial famines"], tags:["history","empire","colonialism"], summary:"The rapid colonial expansion of about 1870–1914: motives and means, the Berlin Conference, documented atrocities and their perpetrators, resistance, and debates about effects.",
     levels:{
      starter:["From about 1870 to 1914, European powers, the United States and Japan took control of most of Africa, Southeast Asia and the Pacific. Historians call this the **new imperialism**.","At the **Berlin Conference** (1884–1885), fourteen states, with no African representatives, set rules for claiming African land. By 1914 only Ethiopia and Liberia were independent.","Colonial rule was enforced by violence, and some colonial governments committed mass atrocities. Colonized peoples resisted, as at the Battle of Adwa (1896), where Ethiopia defeated Italy.",{key:"Name who decided, who benefited and who paid, and give contested figures as ranges."},"Use this entry with lesson 11 of Unit 11. For the 20th-century end of these empires, see Unit 12 and International Relations, Unit 21, on decolonization."],
      builder:["**Berlin.** The conference ran from November 15, 1884 to February 26, 1885. It recognized Leopold II’s Congo state, declared free navigation on the Congo and Niger, and set the rule of effective occupation. The German Foreign Office’s Political Archive notes that it drew no specific borders.","**Congo Free State (1885–1908).** Leopold II’s administration, the Force Publique and concession companies such as ABIR enforced rubber quotas with violence. Estimates of population loss range from about 1 to 10 million; there was no census until 1924.","**Southwest Africa (1904–1908).** German troops under Lothar von Trotha killed Herero and Nama people and held survivors in camps. Germany recognized the genocide in 2021 and pledged €1.1 billion.","**India, 1876–1878.** The government of Viceroy Lytton kept exports and taxes going and cut relief (the “Temple wage”); estimates of deaths range from about 6 to 10 million.","**Motives and means.** Leaders and writers gave reasons such as raw materials, markets, strategic bases, national prestige and a claimed “civilizing mission”, which rested on racist ideas. Steamships, railways, the telegraph, quinine against malaria and machine guns made conquest faster and cheaper.","**Asia and the Pacific.** Britain imposed opium trade on China through the Opium Wars (1839–1842, 1856–1860) and replaced company rule in India with Crown rule in 1858. France took Indochina; the Netherlands fought the Aceh War; American businessmen backed by US Marines overthrew Hawaiʻi’s queen in 1893. The United States fought a war against Filipino independence forces (1899–1902) in which as many as 200,000 Filipino civilians died. Russia conquered Central Asia (Tashkent 1865; Geok Tepe 1881). Japan took Taiwan (1895) and Korea (1910)."],
      pro:["**Resistance.** Menelik II at Adwa (1896); Samori Touré (to 1898); Yaa Asantewaa (1900); Maji Maji (1905–1907); the Aceh War (1873–1904); the Philippine–American War (from 1899); the New Zealand Wars (1845–1872).","**Effects debated.** Acemoglu, Johnson and Robinson (2001) link extractive colonial institutions to later poverty; Nunn (2008) links slave-trade losses to later income; Rodney (1972) argued colonial economies served Europe; others stress variation and local agency.","**Against the balance sheet.** Most historians reject weighing infrastructure against atrocities: the projects served colonial ends, colonized people did not choose them, and atrocities are not offset by construction. Historians debate the size and form of long-term effects, not whether documented atrocities happened.","**Sources and silences.** Colonial archives record the views of administrators, who often described resistance as “disorder”. Historians use oral histories, local-language sources, photographs and court records to recover colonized people’s experiences, and they read colonial records against their grain.","**Writing with accountability.** Name the government, ruler, company or officer responsible; give figures as ranges with the reason for uncertainty; say where historians disagree about causes or numbers; avoid passive phrases such as “millions perished” where the record shows who acted.","**Comparisons.** Colonial rule differed between empires and within them. Comparing cases helps explain why some colonies faced settler land seizure, others forced cash-crop growing, and others indirect rule through local leaders."]},
     related:["nationalism-and-nation-states","first-globalization","decolonization"], read:[{book:"owh2", where:"Chapter 9, sections 9.2 “Motives and Means of Imperialism”, 9.3 “Colonial Empires” and 9.4 “Exploitation and Resistance”"}],
     sources:[{t:"German Federal Foreign Office, Political Archive: General Act of the Berlin Conference", url:"https://archiv.diplo.de/arc-en/the-political-archive/general-act-2684414"},{t:"NPR (2021): Germany officially recognizes it committed genocide in present-day Namibia", url:"https://www.npr.org/2021/05/28/1001233776/germany-officially-recognizes-it-committed-genocide-in-present-day-namibia"},{t:"Environment & Society Portal: Famines in India, Government response", url:"https://www.environmentandsociety.org/exhibitions/famines-india/government-response"}], checked:"2026-12"},
    {id:"first-globalization", title:"The first globalization (about 1870–1914)", aka:["first wave of globalization","mass migration 1846–1940"], tags:["history","globalization","migration"], summary:"The fast growth of trade, investment and migration from about 1870 to 1914: its technologies, its three great migration systems, its uneven gains and its end in 1914.",
     levels:{
      starter:["From about 1870 to 1914, trade, investment and migration between continents grew faster than ever before. Steamships, the Suez Canal (1869), the telegraph and railways made the world smaller. Most major economies joined the gold standard.","Tens of millions of people migrated: from Europe to the Americas, from India and southern China to Southeast Asia and the Indian Ocean, and from northeast Asia and Russia to Manchuria and Siberia.","The first globalization ended with World War I in 1914.",{key:"Globalization is not new, and it can go backward."},"Use this entry with lesson 12 of Unit 11. Migration Studies (International Studies, Units 19–22) explains migration in more depth.","Its gains were very uneven, and it depended on peace between the great powers."],
      builder:["**Prices.** Kevin O’Rourke and Jeffrey Williamson (*Globalization and History*, 1999) showed that commodity prices converged across oceans as transport costs fell.","**Migration.** Adam McKeown (2004) estimated, for 1846–1940: 55–58 million from Europe to the Americas; 48–52 million from India and southern China to Southeast Asia, the Indian Ocean rim and the South Pacific; 46–51 million from northeast Asia and Russia to Manchuria, Siberia, Central Asia and Japan.","**Indenture and exclusion.** British colonial governments organized Indian indentured migration from the 1830s to 1917. The United States passed the Chinese Exclusion Act (1882); Australia passed the Immigration Restriction Act (1901). Historians call this race-based line a global color line.","**Technologies.** Steamships and refrigerated ships, the Suez Canal (1869), the transatlantic telegraph cable (1866) and railways across continents cut the cost and time of moving goods, people and information.","**The gold standard.** By about 1900 most major economies fixed their currencies to gold. This made exchange rates stable for trade and investment, but it also limited governments’ ability to respond to downturns.","**Who gained.** Exporters of food and raw materials, such as Argentina, Canada and Australia, grew rich, often on land taken from Indigenous peoples. Workers in Europe gained from cheap food, while European farmers faced falling prices. Many colonies were tied to one or two export crops."],
      pro:["**Uneven gains.** Settler economies such as Argentina, Canada and Australia grew rich on exports, often on land taken from Indigenous peoples. European farmers faced falling prices; many emigrated. Colonies were often tied to one or two export crops.","**Trade policy.** Britain kept free trade after repealing the Corn Laws (1846); Germany (1879) and the United States used tariffs to protect industry.","**Comparisons.** World trade as a share of output was still below its 1913 level in 1950 and well above it only by 1973 (WTO), which shows that globalization can reverse. Historians also debate whether 1571 or 1870 is the better starting date for a global economy; the answer depends on what is being measured.","**Migration as a two-way process.** Return migration was common: many Italian, Chinese and Indian migrants went home or moved back and forth. Remittances, the money migrants sent home, linked villages to the world economy.","**Ending.** World War I cut trade and migration, and most countries suspended the gold standard. Many returned to gold in the 1920s and left again during the Great Depression of the 1930s. Restrictions on migration tightened in the 1920s. The collapse shows that globalization depends on political choices and on peace.","**Exclusion.** Race-based laws such as the US Chinese Exclusion Act (1882) and Australia’s Immigration Restriction Act (1901) show that the age of open borders was open mainly for Europeans."]},
     related:["industrial-revolution","new-imperialism","migration-in-history"], read:[{book:"owh2", where:"Chapter 10, section 10.4 “Communities in Diaspora”"}],
     sources:[{t:"McKeown, Global Migration, 1846–1940, Journal of World History 15:2 (2004)", url:"https://www.doi.org/10.1353/JWH.2004.0026"},{t:"OpenStax, World History Volume 2, 10.4 Communities in Diaspora", url:"https://openstax.org/books/world-history-volume-2/pages/10-4-communities-in-diaspora"}], checked:"2026-12"}
  ],
  terms:[
    {id:"early-modern-period", term:"Early modern period", def:"A label historians use for roughly 1450 to 1750. It comes from European history, and its dates are not fixed.", codex:"early-modern-empires"},
    {id:"caravel", term:"Caravel", def:"A small, fast Portuguese sailing ship of the 1400s that could sail closer to the wind than older ships."},
    {id:"treaty-of-tordesillas", term:"Treaty of Tordesillas (1494)", def:"An agreement in which Spain and Portugal divided the lands they might claim outside Europe along a line in the Atlantic. The people who lived there were not asked.", codex:"early-modern-empires"},
    {id:"columbian-exchange", term:"Columbian Exchange", def:"The movement of plants, animals, diseases and people between the Americas and Afro-Eurasia after 1492. The historian Alfred Crosby named it in 1972.", codex:"columbian-exchange"},
    {id:"encomienda", term:"Encomienda", def:"A Spanish colonial grant that gave a colonist the labor or tribute of an Indigenous community, supposedly in return for protection and religious teaching. In practice it often meant forced labor.", codex:"columbian-exchange"},
    {id:"mita", term:"Mita", def:"An Andean system of rotating labor duty. From the 1570s, Spanish colonial officials used it to force Indigenous men to work in mines such as Potosí.", codex:"columbian-exchange"},
    {id:"virgin-soil-epidemic", term:"Virgin soil epidemic", def:"An epidemic among people who have never met a disease before and so have no immunity. Some historians criticize the term for hiding the role of war, slavery and hunger.", codex:"columbian-exchange"},
    {id:"gunpowder-empires", term:"Gunpowder empires", def:"A label for the Ottoman, Safavid and Mughal states, suggesting that guns and cannons helped them build large centralized states. Many historians think it explains too little.", codex:"early-modern-empires"},
    {id:"devshirme", term:"Devshirme", def:"The Ottoman system of taking boys from Christian families, mostly in the Balkans, converting them to Islam and training them as soldiers or officials.", codex:"early-modern-empires"},
    {id:"millet-system", term:"Millet system", def:"The later name for the Ottoman practice of letting religious communities, such as Orthodox Christians and Jews, run many of their own affairs under their own leaders.", codex:"early-modern-empires"},
    {id:"tokugawa-shogunate", term:"Tokugawa shogunate", def:"The military government that ruled Japan in the emperor’s name from 1603 to 1868, led by shoguns of the Tokugawa family.", codex:"early-modern-empires"},
    {id:"joint-stock-company", term:"Joint-stock company", def:"A business owned by many investors who share its profits and risks. The English and Dutch East India Companies were early examples, with powers to make war and rule territory.", codex:"early-modern-empires"},
    {id:"manila-galleon", term:"Manila galleon", def:"Spanish ships that crossed the Pacific between Acapulco and the Philippines from 1565 to 1815, carrying American silver west and Chinese goods east.", codex:"early-modern-empires"},
    {id:"chattel-slavery", term:"Chattel slavery", def:"Slavery in which the law treats a person as property that can be bought, sold and inherited, and their children are born enslaved.", codex:"atlantic-slavery-and-abolition"},
    {id:"asiento", term:"Asiento", def:"A contract by which the Spanish crown gave a company or foreign state the right to supply enslaved Africans to its colonies.", codex:"atlantic-slavery-and-abolition"},
    {id:"triangular-trade", term:"Triangular trade", def:"A simplified model of the Atlantic trade: goods from Europe to Africa, enslaved people to the Americas, plantation goods to Europe. Many voyages went directly between the Americas and Africa.", codex:"atlantic-slavery-and-abolition"},
    {id:"middle-passage", term:"Middle Passage", def:"The forced crossing of enslaved Africans over the Atlantic to the Americas, which lasted from several weeks to a few months.", codex:"atlantic-slavery-and-abolition"},
    {id:"maroon-community", term:"Maroon community", def:"A free settlement founded by people who escaped slavery, often in mountains, forests or swamps, such as Palmares in Brazil or the Maroon towns of Jamaica.", codex:"atlantic-slavery-and-abolition"},
    {id:"abolitionism", term:"Abolitionism", def:"The movements of the late 1700s and 1800s that campaigned to end the slave trade and slavery. Enslaved and formerly enslaved people were among their leaders.", codex:"atlantic-slavery-and-abolition"},
    {id:"compensated-emancipation", term:"Compensated emancipation", def:"Ending slavery while paying the owners for the loss of their “property”, as Britain did with £20 million in 1833. The freed people received nothing.", codex:"atlantic-slavery-and-abolition"},
    {id:"scientific-revolution", term:"Scientific Revolution", def:"The change in how scholars in Europe studied nature, from about 1540 to 1700, toward observation, experiment and mathematics. Some historians question the word “revolution”.", codex:"science-and-enlightenment"},
    {id:"heliocentrism", term:"Heliocentrism", def:"The idea that the Earth and other planets go around the Sun. Copernicus argued for it in 1543.", codex:"science-and-enlightenment"},
    {id:"enlightenment", term:"Enlightenment", def:"An intellectual movement of the 1700s that called for reason, evidence, natural rights and toleration to guide public life. Most of its thinkers did not extend its promises to everyone.", codex:"science-and-enlightenment"},
    {id:"rangaku", term:"Rangaku", def:"“Dutch learning”: the study of European science, medicine and geography through Dutch books in Tokugawa Japan.", codex:"science-and-enlightenment"},
    {id:"atlantic-revolutions", term:"Atlantic revolutions", def:"The revolutions in North America, France, Haiti and Latin America between the 1770s and the 1820s, also called the age of revolutions.", codex:"age-of-revolutions"},
    {id:"rights-of-man-declaration", term:"Declaration of the Rights of Man and of the Citizen (1789)", def:"The French National Assembly’s statement that “men are born and remain free and equal in rights”. In practice it was not applied to women or to enslaved people in the colonies.", codex:"age-of-revolutions"},
    {id:"haitian-revolution", term:"Haitian Revolution (1791–1804)", def:"The revolution in which enslaved people in the French colony of Saint-Domingue ended slavery and created the independent state of Haiti.", codex:"age-of-revolutions"},
    {id:"criollo", term:"Criollo (creole)", def:"In Spanish America, a person of Spanish descent born in the Americas. Criollo elites led most independence movements.", codex:"age-of-revolutions"},
    {id:"industrial-revolution", term:"Industrial Revolution", def:"The shift, beginning in Britain around the 1760s, from making goods by hand to making them with machines in factories, using new power sources such as coal and steam.", codex:"industrial-revolution"},
    {id:"factory-system", term:"Factory system", def:"Making goods in large workplaces where many workers run machines under one owner’s control, at a pace set by the clock and the machines.", codex:"industrial-revolution"},
    {id:"steam-engine", term:"Steam engine", def:"A machine that burns fuel, usually coal, to boil water and uses the steam’s pressure to create motion. Newcomen (1712) and Watt (1769) built key versions.", codex:"industrial-revolution"},
    {id:"great-divergence", term:"Great Divergence", def:"The point when western Europe’s economies pulled ahead of the richest regions of Asia. Kenneth Pomeranz (2000) placed it after about 1750; others place it earlier.", codex:"industrial-revolution"},
    {id:"second-industrial-revolution", term:"Second Industrial Revolution", def:"A wave of new industries from about 1870, including steel, chemicals, electricity and oil-powered engines, led by Germany and the United States.", codex:"industrial-revolution"},
    {id:"child-labor", term:"Child labor", def:"Work by children that harms their health or schooling. It became widespread under factory discipline in the 1800s and was slowly limited by laws such as Britain’s Factory Act of 1833.", codex:"industrial-society-and-labor"},
    {id:"labor-union", term:"Labor union", def:"An organization of workers, also called a trade union, that bargains with employers over pay and conditions and can call a strike.", codex:"industrial-society-and-labor"},
    {id:"labor-movement", term:"Labor movement", def:"The wider effort of unions, workers’ parties, cooperatives and campaigns to improve workers’ pay, conditions and rights.", codex:"industrial-society-and-labor"},
    {id:"chartism", term:"Chartism", def:"A British movement from 1838 to about 1848 that demanded the vote for all men, a secret ballot and other political reforms set out in the People’s Charter.", codex:"industrial-society-and-labor"},
    {id:"utopian-socialism", term:"Utopian socialism", def:"Early socialist ideas, such as Robert Owen’s, that aimed to build model cooperative communities. Marx and Engels used the label to contrast them with their own theory.", codex:"industrial-society-and-labor"},
    {id:"nation-building", term:"Nation-building", def:"Efforts, usually by a state, to create a shared national identity through schools, a common language, army service, symbols, holidays and infrastructure.", codex:"nationalism-and-nation-states"},
    {id:"revolutions-of-1848", term:"Revolutions of 1848", def:"A wave of uprisings in France, the German and Italian states and the Austrian Empire that demanded constitutions and national rights. Most were defeated within a year.", codex:"nationalism-and-nation-states"},
    {id:"tanzimat", term:"Tanzimat", def:"Ottoman reforms of 1839–1876 that promised equal treatment of Muslim and non-Muslim subjects and modernized law, schools and the army.", codex:"nationalism-and-nation-states"},
    {id:"new-imperialism", term:"New imperialism", def:"The rapid expansion of European powers, the United States and Japan from about 1870 to 1914, when they took control of most of Africa, Southeast Asia and the Pacific.", codex:"new-imperialism"},
    {id:"berlin-conference", term:"Berlin Conference (1884–1885)", def:"A meeting of 14 states, with no African representatives, that set rules for claiming African territory and recognized King Leopold II’s Congo state. It did not draw specific borders.", codex:"new-imperialism"},
    {id:"effective-occupation", term:"Effective occupation", def:"The rule set at the Berlin Conference that a power could claim African land only if it actually controlled it, which encouraged military conquest.", codex:"new-imperialism"},
    {id:"congo-free-state", term:"Congo Free State (1885–1908)", def:"The colony owned personally by King Leopold II of Belgium, where forced rubber quotas were enforced with mass violence. Belgium took it over in 1908.", codex:"new-imperialism"},
    {id:"battle-of-adwa", term:"Battle of Adwa (1896)", def:"The victory of Emperor Menelik II’s Ethiopian army over an invading Italian army on March 1, 1896, which kept Ethiopia independent.", codex:"new-imperialism"},
    {id:"first-globalization", term:"First globalization", def:"The fast growth of trade, investment and migration between continents from about 1870 to 1914, made possible by steamships, railways, the telegraph and the gold standard. It ended with World War I.", codex:"first-globalization"},
    {id:"gold-standard", term:"Gold standard", def:"A system in which a currency’s value is fixed to a set amount of gold. By about 1900 most major economies used it. Most countries suspended it during World War I; many returned in the 1920s and left again during the Great Depression of the 1930s.", codex:"first-globalization"},
    {id:"suez-canal", term:"Suez Canal", def:"A canal in Egypt, opened in 1869, that links the Mediterranean and the Red Sea, so ships between Europe and Asia no longer had to sail around Africa.", codex:"first-globalization"},
    {id:"chinese-exclusion-act", term:"Chinese Exclusion Act (1882)", def:"A US law that banned most Chinese workers from entering the United States, one of several race-based laws of the period that closed doors to Asian migrants.", codex:"first-globalization"}
  ],
  bank:[
    {id:"e2u11-q01", lesson:"e2u11-l1", level:1, q:"What do historians usually mean by the “early modern period”?", options:[
      {t:"Roughly 1450 to 1750, a label taken from European history", ok:true, why:"Right. It is a convenient label with no fixed dates, and it fits some regions better than others."},
      {t:"The years after 1914, when historians say the modern world truly began", why:"The years after 1914 are usually called the 20th century or the contemporary period. Unit 12 covers them."},
      {t:"The time before writing was invented", why:"That is prehistory, covered in Unit 10. The early modern period comes thousands of years later."},
      {t:"The exact years when Europe ruled the whole world", why:"No such period existed, and the label is about time, not about who ruled."}
    ]},
    {id:"e2u11-q02", lesson:"e2u11-l1", level:1, q:"Which winds made regular sailing across the Indian Ocean possible long before 1500?", options:[
      {t:"The trade winds of the South Atlantic", why:"Those winds mattered for Atlantic voyages after 1492, not for the older Indian Ocean trade."},
      {t:"The monsoon winds, which change direction with the seasons", ok:true, why:"Right. Ships sailed one way with one monsoon and came back with the other."},
      {t:"Winds created by the first steam engines", why:"Steam engines appeared in the 1700s, and they do not create winds."},
      {t:"Polar winds that blow south from the Arctic every winter and spring", why:"Polar winds do not reach the Indian Ocean. The seasonal monsoon drove the trade."}
    ]},
    {id:"e2u11-q03", lesson:"e2u11-l1", level:2, q:"Which sentence describes the Treaty of Tordesillas (1494) accurately?", options:[
      {t:"Indigenous rulers and the Spanish crown agreed to share the lands of the Americas equally between them.", why:"No Indigenous ruler took part. That is one of the key facts about the treaty."},
      {t:"Portugal gave up all trade with Asia in exchange for Brazil.", why:"Portugal kept its route to Asia. The treaty drew a line in the Atlantic for possible claims."},
      {t:"Spain and Portugal split up claims outside Europe, without asking local people.", ok:true, why:"Right. The two crowns drew a line in the Atlantic. The people living in those lands had no say."},
      {t:"It ended Zheng He’s voyages by closing the Indian Ocean.", why:"The treaty was between Spain and Portugal, and Zheng He’s voyages had ended about 60 years earlier."}
    ]},
    {id:"e2u11-q04", lesson:"e2u11-l1", level:2, q:"Amara reads: “The Ming stopped Zheng He’s voyages, so after 1433 no Chinese ships traded abroad.” What is the best correction?", options:[
      {t:"State voyages stopped, but private trade went on, and legal trade reopened in 1567.", ok:true, why:"Right. One government decision did not stop all Chinese merchants."},
      {t:"The claim is correct: China had no contact with the outside world until the 1800s.", why:"Private trade continued, and China later drew in huge amounts of American silver through trade."},
      {t:"The voyages never stopped; Zheng He sailed until 1600.", why:"Zheng He died in the 1430s, and the state voyages ended then."},
      {t:"Chinese ships stopped trading because Portugal had taken over the whole Indian Ocean in 1433.", why:"Portuguese ships first entered the Indian Ocean in 1488 and reached India only in 1498."}
    ]},
    {id:"e2u11-q05", lesson:"e2u11-l1", level:3, q:"A school website says: “In 1521 Magellan’s men explored the Philippines, which had never been visited before.” Which problem is most serious?", options:[
      {t:"The date is wrong, because Magellan’s ships really reached the Philippines a century earlier, in 1421.", why:"The date 1521 is right. The real problem is the claim about the islands."},
      {t:"It ignores the people already there, such as Lapulapu, who beat Magellan.", ok:true, why:"Right. The islands had towns, rulers and long trade ties with China and Southeast Asia. “Never been visited” erases them."},
      {t:"It should say Columbus instead of Magellan.", why:"Columbus never reached the Philippines. The voyage was Magellan’s."},
      {t:"It uses the word “men”, which is too informal for a website.", why:"The informal word is a small style issue. The false claim about the islands is the serious problem."}
    ]},
    {id:"e2u11-q06", lesson:"e2u11-l1", level:3, q:"Kenji compares two textbooks. One says Columbus “discovered” America. The other says he “reached the Caribbean, where Taíno communities lived.” Which conclusion is best supported?", options:[
      {t:"The first is better, because shorter sentences are always more accurate than longer ones.", why:"Length is not the test. The question is whether the sentence leaves people out."},
      {t:"Both are equally neutral, because they describe the same voyage.", why:"They describe the same voyage, but “discovered” treats the people already there as if they did not count."},
      {t:"The second is more accurate, because it names the people already living there.", ok:true, why:"Right. Naming the Taíno describes an encounter between peoples, which is what happened."},
      {t:"The second is wrong, because the Taíno lived only on the mainland.", why:"The Taíno lived on Caribbean islands, including the Bahamas and Hispaniola."}
    ]},
    {id:"e2u11-q07", lesson:"e2u11-l2", level:1, q:"Who first used the term “Columbian Exchange”, and when?", options:[
      {t:"Christopher Columbus, in the ship’s log he kept on his first voyage in 1492", why:"Columbus never used the term. It is a modern historian’s name for the process."},
      {t:"The historian Alfred Crosby, in a book published in 1972", ok:true, why:"Right. Crosby’s book *The Columbian Exchange* made the term widely used."},
      {t:"Bartolomé de las Casas, in his book of 1552", why:"Las Casas wrote about Spanish cruelty, not about the exchange of plants and animals by this name."},
      {t:"The United Nations, in a 2019 report", why:"The term is about 50 years older than that, and it comes from a historian."}
    ]},
    {id:"e2u11-q08", lesson:"e2u11-l2", level:1, q:"Which of these crossed the Atlantic from Afro-Eurasia to the Americas after 1492?", options:[
      {t:"Potatoes and maize", why:"These went the other way: they were first grown in the Americas."},
      {t:"Cacao and tobacco", why:"These were American plants that spread to the rest of the world."},
      {t:"Horses, cattle and smallpox", ok:true, why:"Right. Europeans brought these animals and diseases to the Americas."},
      {t:"Turkeys, tomatoes and chili peppers", why:"Both came from the Americas."}
    ]},
    {id:"e2u11-q09", lesson:"e2u11-l2", level:2, q:"Why do historians give the 1492 population of the Americas as a range, such as 45–78 million, instead of one number?", options:[
      {t:"Because no census was taken, so every figure is an estimate", ok:true, why:"Right. Historians reconstruct the figure from records, archaeology and later counts, so they show the uncertainty."},
      {t:"Because historians want to make the numbers look bigger than they were, to make a political point", why:"A range shows uncertainty in both directions. It is a sign of honest method, not of exaggeration."},
      {t:"Because the population changed by 33 million every year", why:"The range reflects uncertainty about one moment, not yearly change."},
      {t:"Because Indigenous peoples refused to be counted", why:"The problem is that no one made a count of the whole hemisphere, not that people refused."}
    ]},
    {id:"e2u11-q10", lesson:"e2u11-l2", level:2, q:"Which example shows the Columbian Exchange affecting Africa or Asia?", options:[
      {t:"Smallpox spreading through Tenochtitlan in 1520", why:"This happened in the Americas, not in Africa or Asia."},
      {t:"Horses spreading across the Great Plains of North America after the Spanish brought them", why:"This was a change in the Americas."},
      {t:"The Spanish New Laws of 1542", why:"These were laws about Indigenous people in the Americas."},
      {t:"Cassava and maize becoming staple foods in many parts of Africa", ok:true, why:"Right. American crops changed diets and farming far from the Americas."}
    ]},
    {id:"e2u11-q11", lesson:"e2u11-l2", level:3, q:"A documentary says: “Smallpox, not Spaniards, destroyed the Aztec Empire.” Based on this lesson, what is the strongest response?", options:[
      {t:"It is correct: the Spanish played no part in the fall of Tenochtitlan.", why:"Cortés led a military campaign, with many Indigenous allies, that took the city in 1521."},
      {t:"It is wrong: smallpox did not reach Mexico until the 1800s.", why:"A smallpox epidemic struck Tenochtitlan in 1520, before the city fell."},
      {t:"It is a false choice: smallpox weakened the city, and Cortés’s forces and allies took it.", ok:true, why:"Right. Disease and conquest worked together, and the record names who led the conquest."},
      {t:"It is correct, because diseases are natural, so no person or government is ever to blame for deaths from them.", why:"The lesson shows that people and policies made epidemics deadlier, and the conquest itself was a human act."}
    ]},
    {id:"e2u11-q12", lesson:"e2u11-l2", level:3, q:"Lucía writes: “Historians agree that what happened in the Americas after 1492 was genocide.” What is the most accurate correction?", options:[
      {t:"Historians agree that it was not genocide, because disease caused all of the deaths and no one intended them to happen.", why:"Disease did not cause all the deaths, and historians do not agree on this either."},
      {t:"They agree on the scale and the conquest, but debate whether “genocide” fits all of it.", ok:true, why:"Right. Describe the agreed facts, then report the debate about the word."},
      {t:"The word genocide cannot be used for anything before 1900.", why:"The legal term dates from the 1940s, but historians do apply it to earlier events. The debate is about fit, not date."},
      {t:"No historians have written about the question.", why:"Many scholars have written about it, and they disagree."}
    ]},
    {id:"e2u11-q13", lesson:"e2u11-l3", level:1, q:"What was the devshirme in the Ottoman Empire?", options:[
      {t:"A tax that only Muslims paid", why:"The devshirme was a way of recruiting people, not a tax."},
      {t:"Taking Christian boys to be converted and trained as soldiers or officials", ok:true, why:"Right. Families had no choice, though some recruits rose to the highest offices."},
      {t:"A trade agreement with the Safavids", why:"The Ottomans and Safavids were rivals. The devshirme was an internal recruitment system."},
      {t:"The Ottoman name for the city of Vienna, which the sultan’s army besieged in 1529", why:"Vienna was a city the Ottomans besieged in 1529. The devshirme was a recruitment system."}
    ]},
    {id:"e2u11-q14", lesson:"e2u11-l3", level:1, q:"In which year did Spain found Manila, the event Flynn and Giráldez link to the start of world trade?", options:[
      {t:"1453", why:"1453 is when the Ottomans captured Constantinople."},
      {t:"1545", why:"1545 is when silver mining began at Potosí."},
      {t:"1603", why:"1603 is when Tokugawa Ieyasu became shogun."},
      {t:"1571", ok:true, why:"Right. Manila became the meeting point for American silver and Chinese goods."}
    ]},
    {id:"e2u11-q15", lesson:"e2u11-l3", level:2, q:"Why did so much American silver end up in China?", options:[
      {t:"Because Chinese emperors conquered Potosí", why:"Potosí was under Spanish rule. China drew silver in through trade."},
      {t:"Because the Ming collected taxes in silver, so it was worth more there", ok:true, why:"Right. High demand made it profitable to trade silver for Chinese goods."},
      {t:"Because Europeans had no use for silver, so they gave it away to Chinese merchants for free", why:"Europeans used silver too, but it was worth more in China, so much of it moved east."},
      {t:"Because Japan banned silver", why:"Japan was itself a major silver exporter to China in this period."}
    ]},
    {id:"e2u11-q16", lesson:"e2u11-l3", level:2, q:"Which example best shows a trading company acting like a state?", options:[
      {t:"Merchants in Manila trading silk for silver", why:"This is ordinary trade between merchants."},
      {t:"Akbar appointing salaried officials", why:"Akbar was an emperor, not a company."},
      {t:"The VOC conquering the Banda Islands in 1621", ok:true, why:"Right. A company used its own armed forces to conquer territory and control a crop."},
      {t:"The Ming government collecting taxes in silver", why:"This is a government acting as a government."}
    ]},
    {id:"e2u11-q17", lesson:"e2u11-l3", level:3, q:"Dmitri says: “In 1600 Europe was clearly ahead of the rest of the world.” Which evidence from this lesson challenges this most directly?", options:[
      {t:"Portugal held a few fortified trading ports in Asia, such as Goa, Malacca and Macau.", why:"This fact fits Dmitri’s view better than it challenges it."},
      {t:"Mughal India, Ming China and the Ottomans were among the richest states.", ok:true, why:"Right. This shows that several Asian states matched or exceeded European states in size and wealth."},
      {t:"Spain ruled the Philippines from Manila.", why:"This is a European colony, so it does not challenge his claim."},
      {t:"The Ottoman siege of Vienna failed.", why:"One failed siege says little about overall wealth or power."}
    ]},
    {id:"e2u11-q18", lesson:"e2u11-l3", level:3, q:"A website calls Tokugawa Japan a “closed country” with “no foreign trade until 1853”. Which correction is most accurate?", options:[
      {t:"Japan traded freely with every European country.", why:"Trade was limited to certain partners and ports. Portuguese traders were expelled in 1639."},
      {t:"Japan had no government in this period.", why:"The Tokugawa shogunate governed Japan from 1603 to 1868."},
      {t:"Trade was controlled but continued through a few gateways.", ok:true, why:"Right. Many historians now prefer “controlled trade” to “closed country”."},
      {t:"The website is right; Japan’s only contact was with Portugal, through the port of Nagasaki.", why:"Portugal was the one partner Japan expelled, in 1639."}
    ]},
    {id:"e2u11-q19", lesson:"e2u11-l4", level:1, q:"What was the Middle Passage?", options:[
      {t:"The forced crossing of enslaved Africans to the Americas", ok:true, why:"Right. It was the middle side of the so-called triangular trade."},
      {t:"A trade route across the Sahara", why:"That was the trans-Saharan trade, an older and separate trade."},
      {t:"The voyage from Europe to Africa with cloth, guns, metal goods and alcohol", why:"That was the first side of the triangle, not the Middle Passage."},
      {t:"A road through the middle of Brazil", why:"The Middle Passage was a sea crossing, not a road."}
    ]},
    {id:"e2u11-q20", lesson:"e2u11-l4", level:1, q:"About how many people were forced onto ships in the slave trade across the Atlantic from 1501 to 1866, according to SlaveVoyages?", options:[
      {t:"About 1.2 million", why:"This is far too low. The database estimates more than ten times as many."},
      {t:"About 12.5 million", ok:true, why:"Right. About 10.7 million of them arrived alive in the Americas."},
      {t:"About 125.5 million", why:"This is ten times too high."},
      {t:"About 388,000", why:"This is the estimate for mainland North America alone."}
    ]},
    {id:"e2u11-q21", lesson:"e2u11-l4", level:2, q:"What was the asiento?", options:[
      {t:"A fort on the coast of Ghana", why:"Elmina and Cape Coast were forts. The asiento was a contract."},
      {t:"An Ottoman tax on Christians", why:"That was the jizya in Muslim states, not the asiento."},
      {t:"A contract to supply enslaved people to Spain’s colonies", ok:true, why:"Right. Spain used asientos because it ran few slave voyages itself."},
      {t:"The law that ended the slave trade in Brazil", why:"Brazil ended its slave trade in 1850 by law. The asiento was a supply contract."}
    ]},
    {id:"e2u11-q22", lesson:"e2u11-l4", level:2, q:"Why is the “triangular trade” only a partial picture of the Atlantic slave trade?", options:[
      {t:"Because no ships ever went to Europe", why:"Many ships did carry plantation goods to Europe. The triangle is real but incomplete."},
      {t:"Because many voyages ran directly between Brazil and Africa", ok:true, why:"Right. The South Atlantic system linked Brazilian ports and Angola or the Bight of Benin directly."},
      {t:"Because the trade had only two stops", why:"The point is that routes varied, not that all had two stops."},
      {t:"Because enslaved people were carried from the Americas to Africa", why:"Enslaved people were carried from Africa to the Americas."}
    ]},
    {id:"e2u11-q23", lesson:"e2u11-l4", level:3, q:"A film about slavery is set entirely in the United States. A viewer concludes that most enslaved Africans were taken there. What does the SlaveVoyages evidence show?", options:[
      {t:"The viewer is right: about 80% went to the United States, mostly to the cotton plantations of the South.", why:"The estimate for mainland North America is about 388,000, under 4% of arrivals."},
      {t:"Under 4% went to North America; nearly half went to Brazil.", ok:true, why:"Right. The famous stories are not a guide to the scale."},
      {t:"No enslaved Africans were taken to North America.", why:"About 388,000 were. They were a small share of the total, not none."},
      {t:"Most went to Europe.", why:"A small number went to Europe. The vast majority went to the Americas."}
    ]},
    {id:"e2u11-q24", lesson:"e2u11-l4", level:3, q:"Priya is writing about the Atlantic slave trade and wants to follow the rule of naming who was responsible. Which sentence does this best?", options:[
      {t:"“Africa lost millions of people to the Americas.”", why:"This hides who captured, sold, shipped and bought people."},
      {t:"“Slavery happened in the Atlantic world for centuries, as part of the history of trade between the continents.”", why:"This names no actors at all."},
      {t:"“All Europeans and all Africans were equally guilty.”", why:"This blames whole peoples, which is wrong. Responsibility lay with particular states, companies and people."},
      {t:"“State-backed European merchants bought captives from African rulers and sold them.”", ok:true, why:"Right. It names the states, merchants, sellers and buyers without blaming whole peoples."}
    ]},
    {id:"e2u11-q25", lesson:"e2u11-l5", level:1, q:"What was a maroon community?", options:[
      {t:"A free settlement founded by people who had escaped slavery", ok:true, why:"Right. Palmares in Brazil and the Jamaican Maroons are examples."},
      {t:"A plantation owned by a trading company, worked by enslaved people under armed guards", why:"Maroon communities were the opposite: free places beyond the plantations’ control."},
      {t:"A church group that campaigned in London", why:"That describes abolitionist societies, not maroon communities."},
      {t:"A port where slave ships were built", why:"Maroon communities were settlements of free people, often in mountains or forests."}
    ]},
    {id:"e2u11-q26", lesson:"e2u11-l5", level:1, q:"Which country in the Americas was the last to abolish slavery, and when?", options:[
      {t:"The United States, in 1865", why:"The US abolished slavery in 1865, but Cuba and Brazil did so later."},
      {t:"Haiti, in 1804", why:"Haiti was the first to end slavery as an independent state, not the last."},
      {t:"Brazil, in 1888", ok:true, why:"Right. The Golden Law of May 13, 1888 ended slavery in Brazil."},
      {t:"Cuba, in 1886", why:"Cuba, then a Spanish colony, abolished slavery two years before Brazil."}
    ]},
    {id:"e2u11-q27", lesson:"e2u11-l5", level:2, q:"Why did David Richardson think shipboard revolts affected the size of the slave trade?", options:[
      {t:"Revolts sank most ships before they reached the Americas.", why:"Most revolts did not sink ships. The effect worked through costs."},
      {t:"Preventing revolts raised costs, which reduced the numbers taken.", ok:true, why:"Right. Resistance had economic effects even when revolts failed."},
      {t:"Revolts persuaded every European government to ban the trade at once.", why:"Bans came much later and for many reasons."},
      {t:"Revolts happened only after 1850.", why:"Revolts happened throughout the trade’s history."}
    ]},
    {id:"e2u11-q28", lesson:"e2u11-l5", level:2, q:"Which statement about Britain’s Slavery Abolition Act of 1833 is accurate?", options:[
      {t:"It freed every enslaved person immediately and paid them wages for past work.", why:"Most became unpaid apprentices until 1838, and freed people received no payment."},
      {t:"It paid £20 million to slave owners; freed people got nothing.", ok:true, why:"Right. The UK National Archives and UCL record this."},
      {t:"It ended the slave trade, which had been legal until then.", why:"Britain had banned its slave trade in 1807. The 1833 Act ended slavery itself in most colonies."},
      {t:"It was passed after Brazil abolished slavery.", why:"Brazil abolished slavery in 1888, more than 50 years later."}
    ]},
    {id:"e2u11-q29", lesson:"e2u11-l5", level:3, q:"A museum panel says: “William Wilberforce and Parliament freed the slaves.” Which addition would make it most accurate?", options:[
      {t:"“…because slavery had stopped making money.”", why:"Drescher showed British slavery was still profitable. This adds a disputed claim, not missing actors."},
      {t:"“…and the freed people thanked them for the gift of freedom, which had been given without any pressure from below.”", why:"This repeats the old picture of enslaved people as passive."},
      {t:"“…after revolts and campaigns pushed them, on terms that paid owners.”", ok:true, why:"Right. This adds the actors and terms the original leaves out."},
      {t:"“…in the year 1688.”", why:"1688 is the date of the Germantown protest, not of abolition."}
    ]},
    {id:"e2u11-q30", lesson:"e2u11-l5", level:3, q:"Tomás reads that Brazil banned the slave trade in 1850 and asks why slavery still existed there in 1880. What is the best explanation?", options:[
      {t:"The ban stopped new arrivals, but those already enslaved stayed enslaved until 1888.", ok:true, why:"Right. In most countries, the trade and slavery itself were abolished in separate steps."},
      {t:"The 1850 ban applied only to North America.", why:"It was a Brazilian law about Brazil’s own trade."},
      {t:"Slavery in Brazil had ended in 1804, with Haiti.", why:"Haiti’s independence ended slavery in Haiti, not in Brazil."},
      {t:"Brazil had no enslaved people after 1850.", why:"About 1.5 million people were still enslaved in Brazil in 1872."}
    ]},
    {id:"e2u11-q31", lesson:"e2u11-l6", level:1, q:"What is heliocentrism?", options:[
      {t:"The idea that the Sun is at the center and the Earth goes around it", ok:true, why:"Right. Copernicus argued for it in 1543."},
      {t:"The idea that the Earth is at the center of the universe and everything moves around it", why:"That is geocentrism, the older view that Copernicus challenged."},
      {t:"A method of dating old objects", why:"Heliocentrism is an idea about the solar system, not a dating method."},
      {t:"The belief that reason should guide government", why:"That is an Enlightenment idea, not heliocentrism."}
    ]},
    {id:"e2u11-q32", lesson:"e2u11-l6", level:1, q:"Which motto did Immanuel Kant use in 1784 to sum up the Enlightenment?", options:[
      {t:"“Liberty, equality, fraternity”", why:"This was a slogan of the French Revolution."},
      {t:"“Knowledge is power”", why:"This phrase is linked to Francis Bacon, not to Kant’s 1784 essay."},
      {t:"“Dare to know”", ok:true, why:"Right. Kant urged people to use their own reason instead of simply obeying authority."},
      {t:"“I think, therefore I am”", why:"This is René Descartes’s phrase from the 1600s."}
    ]},
    {id:"e2u11-q33", lesson:"e2u11-l6", level:2, q:"Why do historians say the Scientific Revolution “did not start from nothing”?", options:[
      {t:"Because scholars built on earlier work from the Islamic world, India and China", ok:true, why:"Right. Ibn al-Haytham’s optics and Indian numerals are examples."},
      {t:"Because it was started by Newton in 1687", why:"Newton came near the end of the period, and he too built on earlier work."},
      {t:"Because no new discoveries were made in that period, only old ideas repeated in new books", why:"Many new discoveries were made. The point is that they built on older knowledge."},
      {t:"Because it happened only in China", why:"The main works were written in Europe, but they used knowledge from many places."}
    ]},
    {id:"e2u11-q34", lesson:"e2u11-l6", level:2, q:"Mei reads that the Enlightenment “gave universal rights to all”. Which fact from this lesson best challenges this?", options:[
      {t:"Newton published the *Principia* in 1687.", why:"This is about science, not about who received rights."},
      {t:"France executed Olympe de Gouges, who demanded women’s rights.", ok:true, why:"Right. It shows that “universal” rights were often denied to women."},
      {t:"The *Encyclopédie* tried to collect all useful knowledge.", why:"This is about spreading knowledge, not about who received rights."},
      {t:"Montesquieu wrote about separation of powers.", why:"This is about how to divide power, not about who was excluded."}
    ]},
    {id:"e2u11-q35", lesson:"e2u11-l6", level:3, q:"A textbook chapter on the Enlightenment mentions only French and British writers. Which addition would make it most complete, based on this lesson?", options:[
      {t:"A longer list of French writers", why:"This keeps the same narrow focus."},
      {t:"A claim that Europe had no role in the Enlightenment", why:"That overcorrects. Many key texts were written in Europe."},
      {t:"A section on the Scientific Revolution only", why:"This changes the topic instead of widening it."},
      {t:"Examples from Istanbul, Japan and Haiti", ok:true, why:"Right. These show the ideas were debated and changed in many places."}
    ]},
    {id:"e2u11-q36", lesson:"e2u11-l6", level:3, q:"Kenji writes: “Hume was a great philosopher, so his views on race must have been scientific.” What is the best response?", options:[
      {t:"Fame is not evidence; Hume’s footnote had no evidence and was used to justify slavery.", ok:true, why:"Right. Judge each claim by its evidence, not by the author’s fame."},
      {t:"Kenji is right: famous philosophers in the 1700s were always careful and correct about science and about human beings.", why:"Many claims of the period were wrong, and fame is not evidence."},
      {t:"Hume never wrote anything about race.", why:"He did, in a footnote to “Of National Characters”."},
      {t:"Racism did not exist before the 20th century.", why:"Racist ideas were written and used in the 1700s, as this lesson shows."}
    ]},
    {id:"e2u11-q37", lesson:"e2u11-l7", level:1, q:"When did Haiti declare its independence?", options:[
      {t:"July 4, 1776", why:"This is the date of the US Declaration of Independence."},
      {t:"July 14, 1789", why:"This is the storming of the Bastille in Paris."},
      {t:"January 1, 1804", ok:true, why:"Right. Jean-Jacques Dessalines declared Haiti independent."},
      {t:"September 16, 1810", why:"This is when Hidalgo called for revolt in Mexico."}
    ]},
    {id:"e2u11-q38", lesson:"e2u11-l7", level:1, q:"Who were the criollos in Spanish America?", options:[
      {t:"People of Spanish descent born in the Americas", ok:true, why:"Right. They led most of the independence movements."},
      {t:"Officials sent from Spain to govern the colonies", why:"Those were people born in Spain, whose hold on top posts the criollos resented."},
      {t:"Enslaved people who escaped to the mountains", why:"Those communities were called maroon communities."},
      {t:"French soldiers in Saint-Domingue", why:"Criollos were a social group in Spanish America."}
    ]},
    {id:"e2u11-q39", lesson:"e2u11-l7", level:2, q:"What linked the debts of Britain, France and Spain to the Atlantic revolutions?", options:[
      {t:"The debts were paid off, so the empires grew stronger.", why:"The debts were not paid off quickly; they led to new taxes."},
      {t:"War debts led to new taxes, which met resistance.", ok:true, why:"Right. New taxes helped trigger protest in North America and the crisis in France."},
      {t:"Their debts were owed to Haiti.", why:"Haiti did not exist yet. Later, France made Haiti pay France."},
      {t:"The debts came from building factories.", why:"The debts came mainly from war."}
    ]},
    {id:"e2u11-q40", lesson:"e2u11-l7", level:2, q:"Why did France abolish slavery in its colonies in 1794?", options:[
      {t:"Because Napoleon wanted to end it", why:"Napoleon restored slavery in 1802."},
      {t:"Because the colonies had become unprofitable", why:"Saint-Domingue was France’s richest colony."},
      {t:"Because of the revolt in Saint-Domingue", ok:true, why:"Right. The revolution in the colony pushed the government in Paris to act."},
      {t:"Because the United States asked it to", why:"The United States kept slavery itself until 1865."}
    ]},
    {id:"e2u11-q41", lesson:"e2u11-l7", level:3, q:"A student says: “Every revolution in this period spread liberty to all people.” Which evidence best tests this claim?", options:[
      {t:"The storming of the Bastille happened on July 14, 1789, at the start of the French Revolution.", why:"This date says nothing about who gained rights."},
      {t:"Bolívar led campaigns in northern South America.", why:"This names a leader but does not test who gained rights."},
      {t:"Simón Bolívar received help from Haiti.", why:"This is a fact about support, not about who gained rights."},
      {t:"The US kept slavery, and French women had no vote until 1944.", ok:true, why:"Right. These show that rights were extended to some groups and denied to others."}
    ]},
    {id:"e2u11-q42", lesson:"e2u11-l7", level:3, q:"A history website calls the 1825 French demand on Haiti “a normal loan agreement”. What is the best correction?", options:[
      {t:"It was a gift from France to help Haiti.", why:"France demanded payment from Haiti, not the reverse."},
      {t:"France imposed it under threat, as the price of recognition.", ok:true, why:"Right. It was imposed under threat of force, not freely agreed."},
      {t:"It was paid by the United States.", why:"Haiti paid it, finishing in 1878."},
      {t:"It was cancelled in 1826.", why:"It was reduced in 1838 and paid until 1878."}
    ]},
    {id:"e2u11-q43", lesson:"e2u11-l8", level:1, q:"Why was the steam engine so important to industrialization?", options:[
      {t:"It turned coal into motion anywhere.", ok:true, why:"Right. Factories, mines, trains and ships could use it wherever coal could be brought."},
      {t:"It was the first machine ever invented, so nothing could be made by machine before it.", why:"Many machines existed before it, including water mills and windmills."},
      {t:"It ran on wind.", why:"It ran on coal (or wood) heating water into steam."},
      {t:"It was invented in Japan in 1872.", why:"Newcomen’s and Watt’s engines were built in Britain in the 1700s."}
    ]},
    {id:"e2u11-q44", lesson:"e2u11-l8", level:1, q:"What does the term “Great Divergence” describe?", options:[
      {t:"The split between the Catholic and Protestant churches in Europe in the 1500s and 1600s", why:"That was the Reformation, a different topic."},
      {t:"When western Europe’s economies pulled ahead of Asia’s richest regions", ok:true, why:"Right. Pomeranz’s 2000 book made the term widely used."},
      {t:"The division of Africa at the Berlin Conference", why:"That is a topic of lesson 11, not the Great Divergence."},
      {t:"The separation of Brazil from Portugal", why:"That was Brazil’s independence in 1822."}
    ]},
    {id:"e2u11-q45", lesson:"e2u11-l8", level:2, q:"What were the Calico Acts of 1700 and 1721?", options:[
      {t:"British laws limiting imports of Indian cotton cloth", ok:true, why:"Right. They show that protection, not only invention, helped British industry grow."},
      {t:"Indian laws that banned British cloth", why:"The Acts were passed by the British Parliament against Indian cloth."},
      {t:"Laws that ended child labor", why:"Child labor laws came later, from 1833 on (lesson 9)."},
      {t:"Treaties that opened Japan to trade", why:"Japan’s treaties with Western powers came in the 1850s."}
    ]},
    {id:"e2u11-q46", lesson:"e2u11-l8", level:2, q:"How did the Meiji government help start industry in Japan?", options:[
      {t:"It banned all foreign machines and experts.", why:"It did the opposite: it hired foreign experts and imported machinery."},
      {t:"It left industry entirely to foreign companies.", why:"The government built model factories itself. Later it sold many to Japanese private companies."},
      {t:"It built model factories with imported machinery and experts.", ok:true, why:"Right. The state led early industrialization, then sold many factories."},
      {t:"It waited until 1950 to build any factories.", why:"Japan’s industrialization began in the 1870s."}
    ]},
    {id:"e2u11-q47", lesson:"e2u11-l8", level:3, q:"Hana reads one article saying Britain industrialized because of its inventors and another saying it was because of colonies. What is the best way to use both?", options:[
      {t:"Choose the article that was published more recently.", why:"Newer is not automatically right. The question is how the explanations fit together."},
      {t:"Decide that both are wrong, because historians agree on a single cause.", why:"Historians do not agree on a single cause."},
      {t:"Treat them as parts of a debate; many historians combine causes.", ok:true, why:"Right. Crafts, for example, called two of these explanations complementary."},
      {t:"Ignore the question, because causes cannot be studied.", why:"Historians study causes carefully, using evidence and comparison."}
    ]},
    {id:"e2u11-q48", lesson:"e2u11-l8", level:3, q:"A museum says: “The cotton mill was a purely British achievement.” Which evidence from this lesson best challenges this?", options:[
      {t:"Arkwright opened his water-powered cotton mill at Cromford in 1771. It was an early factory.", why:"This supports the British part of the story; it does not challenge the claim."},
      {t:"The mills relied on Indian models, enslaved labor and world markets.", ok:true, why:"Right. The industry depended on people and places far beyond Britain."},
      {t:"Steam trains ran from 1825.", why:"This is about railways, not about where the cotton industry’s inputs came from."},
      {t:"Watt patented his engine in 1769.", why:"This is another British invention; it does not challenge the claim."}
    ]},
    {id:"e2u11-q49", lesson:"e2u11-l9", level:1, q:"What did the Chartist movement in Britain demand?", options:[
      {t:"An end to all factories", why:"Chartists wanted political reform, not an end to industry."},
      {t:"The vote for all men and a secret ballot", ok:true, why:"Right. The People’s Charter set out six political demands."},
      {t:"Independence for Britain’s colonies", why:"This was not among the Chartists’ demands."},
      {t:"A ban on trade unions", why:"Chartists were part of the wider labor movement, not opponents of unions."}
    ]},
    {id:"e2u11-q50", lesson:"e2u11-l9", level:1, q:"What is a labor union?", options:[
      {t:"A workers’ group that bargains with employers", ok:true, why:"Right. Unions can also call strikes."},
      {t:"A company owned by the government", why:"That is a state-owned enterprise, not a union."},
      {t:"A law that limits working hours", why:"Laws like the Factory Acts did this; unions often campaigned for them."},
      {t:"A group of factory owners who agree together on the prices they will charge", why:"That would be an employers’ association or a cartel."}
    ]},
    {id:"e2u11-q51", lesson:"e2u11-l9", level:2, q:"What is the “standard of living debate” about?", options:[
      {t:"Whether factories should have been built at all", why:"The debate is about evidence on how people lived, not about whether industry should have existed."},
      {t:"How much prices of cotton cloth rose", why:"Cloth prices fell. The debate is about workers’ well-being."},
      {t:"Whether early industry made workers’ lives better or worse", ok:true, why:"Right. Most historians now think real wages rose slowly at first and faster from the 1840s, with health often worse in cities."},
      {t:"Which country in Europe or Asia had the highest wages in the year 1500, before industry began", why:"The debate is about Britain during industrialization."}
    ]},
    {id:"e2u11-q52", lesson:"e2u11-l9", level:2, q:"Which pair correctly matches a response to industrial society with an example?", options:[
      {t:"Anarchism: Bismarck’s accident insurance", why:"Bismarck was a conservative who strengthened the state; anarchists wanted to abolish it."},
      {t:"Christian social teaching: *Rerum Novarum* (1891)", ok:true, why:"Right. Pope Leo XIII said owners and workers have duties to each other and that workers may form unions."},
      {t:"Marxist socialism: the Rochdale shop owned by its members (1844)", why:"Rochdale was a cooperative, not a Marxist project."},
      {t:"Utopian socialism: the Mines Act of 1842", why:"The Mines Act was a government reform law."}
    ]},
    {id:"e2u11-q53", lesson:"e2u11-l9", level:3, q:"A factory owner in 1840 says: “The Factory Act is useless, nobody follows it.” Based on this lesson, which response is most accurate?", options:[
      {t:"The Act was enforced strictly, by thousands of inspectors who visited every mill in the country.", why:"It created only four inspectors for the whole country."},
      {t:"The Act did nothing at all for children.", why:"It set a minimum age, limited hours and required school, even if many broke it."},
      {t:"Enforcement was weak, but the Act set limits that later laws built on.", ok:true, why:"Right. A weak law can still set a standard that others strengthen."},
      {t:"Child labor had already ended by 1840.", why:"Child labor continued long after 1840 in Britain and elsewhere."}
    ]},
    {id:"e2u11-q54", lesson:"e2u11-l9", level:3, q:"Sione hears that “only socialists created welfare programs”. Which example from this lesson shows this is not accurate?", options:[
      {t:"Robert Owen’s New Lanark", why:"Owen was a utopian socialist, so this does not challenge the claim."},
      {t:"The Communist Manifesto of 1848", why:"This is a socialist text, so it does not challenge the claim."},
      {t:"The London match factory strike of 1888", why:"This was a workers’ strike, not a welfare program."},
      {t:"Bismarck, a conservative, created social insurance in Germany", ok:true, why:"Right. He introduced social insurance partly to weaken the socialists."}
    ]},
    {id:"e2u11-q55", lesson:"e2u11-l10", level:1, q:"When and where was the German Empire proclaimed?", options:[
      {t:"In 1848, in Frankfurt", why:"1848 saw revolutions and the Frankfurt Assembly, but no empire was proclaimed."},
      {t:"On March 17, 1861, in the city of Turin", why:"That was the proclamation of the Kingdom of Italy."},
      {t:"On January 18, 1871, at Versailles", ok:true, why:"Right. It was proclaimed after Prussia’s victory over France."},
      {t:"In 1830, in London", why:"1830 is when the powers recognized an independent Greece."}
    ]},
    {id:"e2u11-q56", lesson:"e2u11-l10", level:1, q:"What was the Tanzimat?", options:[
      {t:"Ottoman reforms of 1839–1876 promising equal treatment", ok:true, why:"Right. Reformers hoped a shared Ottoman identity would hold the empire together."},
      {t:"A Japanese law on conscription that created a national army", why:"Japan introduced conscription in 1873, but that was not the Tanzimat."},
      {t:"A treaty dividing Africa", why:"The Berlin Conference (lesson 11) is a different topic."},
      {t:"A Russian policy of Russification", why:"Russification was a Russian policy. The Tanzimat was Ottoman."}
    ]},
    {id:"e2u11-q57", lesson:"e2u11-l10", level:2, q:"What do “modernist” scholars of nationalism, such as Gellner and Anderson, argue?", options:[
      {t:"That nations have existed unchanged since ancient times", why:"This is close to the view modernists reject."},
      {t:"That nations are modern, growing with schools, industry and print", ok:true, why:"Right. Smith and others argue that older ethnic ties also mattered."},
      {t:"That nationalism exists only in modern art", why:"The debate is about the age of nations, not about art."},
      {t:"That nation-states are the only possible form of government", why:"Modernists explain how nations formed; they do not claim this."}
    ]},
    {id:"e2u11-q58", lesson:"e2u11-l10", level:2, q:"Which is an example of nation-building after unification?", options:[
      {t:"Garibaldi’s volunteer campaign that conquered Sicily and southern Italy in 1860", why:"This was part of unification itself, not the later building of a shared identity."},
      {t:"Britain’s occupation of Egypt in 1882", why:"This was a colonial occupation, not nation-building."},
      {t:"The Battle of Ayacucho in 1824", why:"This ended Spanish rule in South America; it was a battle, not nation-building."},
      {t:"Teaching one standard national language in all state schools", ok:true, why:"Right. Schools, armies, symbols and a shared language were tools of nation-building."}
    ]},
    {id:"e2u11-q59", lesson:"e2u11-l10", level:3, q:"Mei’s textbook says: “Japan in 1868 was already a single nation with one language and culture.” Which evidence from this lesson most complicates this?", options:[
      {t:"The Meiji government brought in conscription in 1873, building a national army of young men from all regions.", why:"This is a nation-building step, but it does not show that Japan was not yet one nation."},
      {t:"Japan absorbed the Ryukyu Kingdom in 1879 and pressed its people to change.", ok:true, why:"Right. This shows that the nation’s borders and its shared culture were partly built after 1868."},
      {t:"Japan’s first railway opened in 1872.", why:"This is about industry, not about national identity."},
      {t:"The Tomioka Silk Mill opened in 1872.", why:"This is about industry, not about national identity."}
    ]},
    {id:"e2u11-q60", lesson:"e2u11-l10", level:3, q:"A speaker says: “Nationalism has always been a force for freedom.” Which response is most accurate?", options:[
      {t:"Agree: every nationalist movement in the 1800s brought freedom to everyone.", why:"Some nationalist policies excluded or pressured minorities."},
      {t:"Disagree: nationalism has never helped any people win freedom.", why:"Nationalism powered independence movements in Greece, Latin America and the Philippines."},
      {t:"It depends: it powered independence, and also exclusion and war.", ok:true, why:"Right. The lesson calls these the “two faces” of nationalism."},
      {t:"Nationalism did not exist before 1945.", why:"Nationalism was a major force throughout the 1800s."}
    ]},
    {id:"e2u11-q61", lesson:"e2u11-l11", level:1, q:"Which two African states were not under European rule in 1914?", options:[
      {t:"Egypt and Morocco", why:"Britain occupied Egypt from 1882, and France and Spain divided Morocco in 1912."},
      {t:"Ethiopia and Liberia", ok:true, why:"Right. Ethiopia defended its independence at Adwa in 1896."},
      {t:"The Congo and Namibia", why:"Both were colonies: the Belgian Congo and German Southwest Africa."},
      {t:"Ghana and Nigeria", why:"Both were British colonies; these names came with independence."}
    ]},
    {id:"e2u11-q62", lesson:"e2u11-l11", level:1, q:"What was the rule of “effective occupation” set at the Berlin Conference?", options:[
      {t:"A power could claim land only if it controlled it", ok:true, why:"Right. This encouraged powers to send armies to make their claims real."},
      {t:"African rulers had to approve any foreign claim", why:"No African rulers took part, and their approval was not required."},
      {t:"Every power received an equal share of land", why:"The conference did not divide land equally."},
      {t:"All colonies had to be given independence within 50 years", why:"No such rule existed."}
    ]},
    {id:"e2u11-q63", lesson:"e2u11-l11", level:2, q:"Why are estimates of deaths in the Congo Free State so wide, from about 1 to 10 million?", options:[
      {t:"Because historians disagree about whether any violence happened in the Congo at all", why:"The violence is well documented, including by Casement’s 1904 report."},
      {t:"Because there was no census until 1924", ok:true, why:"Right. Historians reconstruct the figures from incomplete evidence, which creates a wide range."},
      {t:"Because the Congo Free State lasted only one year", why:"It lasted from 1885 to 1908."},
      {t:"Because most of the deaths came after Belgium took over in 1908", why:"The estimates concern Leopold’s rule (1885–1908). The range is wide because there was no census until 1924."}
    ]},
    {id:"e2u11-q64", lesson:"e2u11-l11", level:2, q:"Which statement about the Indian famine of 1876–1878 follows this unit’s rule of naming who did what?", options:[
      {t:"“Millions of people died in India in those years because the monsoon rains failed for two seasons in a row.”", why:"This names only a natural cause. It hides the policy choices that are on record."},
      {t:"“The British people starved India.”", why:"This blames a whole people instead of the government that made the decisions."},
      {t:"“Lytton’s government kept exports going and cut relief; about 6–10 million died.”", ok:true, why:"Right. It names the government and policies and gives a range."},
      {t:"“The famine was nobody’s responsibility.”", why:"The record documents specific policy decisions by the colonial government."}
    ]},
    {id:"e2u11-q65", lesson:"e2u11-l11", level:3, q:"Amara reads a blog post that says colonial rule in Africa was “good overall because of the railways”. Which response best reflects how historians approach this?", options:[
      {t:"Agree, because building projects always outweigh harms.", why:"Historians reject treating atrocities as something that can be cancelled out."},
      {t:"Disagree, because there were no railways in colonial Africa.", why:"Railways were built; the issue is how to judge them."},
      {t:"Ask who decided, who benefited and who paid, and check the evidence.", ok:true, why:"Right. This avoids the “balance sheet” and uses evidence."},
      {t:"Avoid the question, because colonialism cannot be studied.", why:"Historians study colonialism with many kinds of evidence."}
    ]},
    {id:"e2u11-q66", lesson:"e2u11-l11", level:3, q:"A quiz says: “Japan was a victim of imperialism, never an imperial power.” Which evidence from this lesson best corrects this?", options:[
      {t:"Japan took Taiwan in 1895 and Korea in 1910.", ok:true, why:"Right. Japan faced unequal treaties and also became a colonial power."},
      {t:"Japan opened the Tomioka Silk Mill in 1872 with French machinery.", why:"This is about industry, not empire."},
      {t:"Japan’s first railway opened in 1872.", why:"This is about industry, not empire."},
      {t:"Siam stayed independent.", why:"This is about Siam, not Japan."}
    ]},
    {id:"e2u11-q67", lesson:"e2u11-l12", level:1, q:"Which years do historians usually give for the “first globalization”?", options:[
      {t:"About 1450–1500", why:"These years saw the first voyages, not the fast growth of trade and migration that defines the first globalization."},
      {t:"About 1870–1914", ok:true, why:"Right. It ended with World War I."},
      {t:"About 1945–1990", why:"These are the years after World War II, covered in Unit 12."},
      {t:"About 1990–2020", why:"This is the more recent wave of globalization."}
    ]},
    {id:"e2u11-q68", lesson:"e2u11-l12", level:1, q:"What did O’Rourke and Williamson show about prices in the first globalization?", options:[
      {t:"Prices of goods such as wheat converged across oceans.", ok:true, why:"Right. The gap between prices in different markets fell."},
      {t:"Prices became completely equal everywhere by 1880.", why:"Gaps narrowed; they did not disappear."},
      {t:"Prices rose sharply because of the Suez Canal.", why:"Cheaper transport tended to lower the price gaps between markets."},
      {t:"Prices stopped changing because of the gold standard.", why:"The gold standard stabilized exchange rates; prices still changed."}
    ]},
    {id:"e2u11-q69", lesson:"e2u11-l12", level:2, q:"Why did planters and colonial governments hire indentured workers from India and China in the 1800s?", options:[
      {t:"To replace enslaved labor after abolition", ok:true, why:"Right. British colonial governments organized Indian indenture from the 1830s to 1917."},
      {t:"Because the Chinese Exclusion Act required it", why:"That Act blocked Chinese migration to the US; it did not create indenture."},
      {t:"Because Indian workers asked to be enslaved", why:"Indenture was a contract system, often entered under pressure. It was not slavery chosen by workers."},
      {t:"To build the Suez Canal", why:"The canal was built in Egypt; indenture mainly supplied plantations."}
    ]},
    {id:"e2u11-q70", lesson:"e2u11-l12", level:2, q:"Which development most directly ended the first globalization?", options:[
      {t:"The opening of the Suez Canal in 1869, which changed the main shipping routes", why:"The canal helped build the first globalization."},
      {t:"World War I, which cut trade and closed borders", ok:true, why:"Right. Unit 12 continues the story."},
      {t:"The Berlin Conference of 1884–1885", why:"That conference was part of the new imperialism, not the end of globalization."},
      {t:"The Factory Act of 1833", why:"This was a British labor law long before the period."}
    ]},
    {id:"e2u11-q71", lesson:"e2u11-l12", level:3, q:"Dmitri says: “Globalization started in the 1990s with the internet.” Which response draws best on this unit?", options:[
      {t:"He is right; there was no world trade before 1990.", why:"The unit shows world trade from 1571 and fast growth from 1870 to 1914."},
      {t:"Globalization began in 1914 with World War I.", why:"The war ended the first globalization; it did not start it."},
      {t:"Steamships, cables and migration made 1870–1914 a first globalization.", ok:true, why:"Right. The recent wave is one of several."},
      {t:"Globalization is only about the internet, so earlier periods do not count.", why:"Globalization means links through trade, migration, travel and media, not only the internet."}
    ]},
    {id:"e2u11-q72", lesson:"e2u11-l12", level:3, q:"Lin is writing a summary of Unit 11 and wants to avoid a one-sided story. Which plan fits the unit best?", options:[
      {t:"Tell the story only through European inventors and explorers.", why:"This leaves out most of the world’s people and the record of coercion and resistance."},
      {t:"List every war with no causes or sources.", why:"A list of wars without causes, actors or evidence is not a historical account."},
      {t:"Say that everyone was equally responsible for everything.", why:"The unit names specific actors and avoids both blaming whole peoples and spreading blame vaguely."},
      {t:"Use several regions, name who decided and paid, and give ranges.", ok:true, why:"Right. These are the habits the whole unit practiced."}
    ]}
  ]
});

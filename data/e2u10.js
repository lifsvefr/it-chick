/* International Studies · Migration Studies Unit 2 (e2u10; moved from the Social Science Primers, Dec 2026) · Why people move (redone Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u10", track:"e4", n:25, title:"Why people move", icon:"🧭",
  blurb:"The main theories of why people migrate, and why most people stay, one idea per lesson. Start with Ravenstein’s patterns and Lee’s push and pull. Then look at wages, households, jobs and world history, networks, and wanting versus being able to move. Finish with development and the migration hump, brain drain and brain gain, gender and care, environment and climate, and the legal line between trafficking and smuggling. One invented village is seen through every lens.",
  goals:[
    "Explain Ravenstein’s patterns and Lee’s model of push, pull, obstacles and personal factors, and give the main critiques of push–pull thinking",
    "Compare four economic views of migration: wage gaps, household risk, employers’ demand and the world economy. Say what each one sees and misses",
    "Explain how networks keep migration going, and how wanting and being able to move explain both moving and staying",
    "Read the evidence on the migration hump and on brain drain and brain gain, and say what kind of evidence each claim needs",
    "Explain how gender and the environment shape migration, why “climate refugee” is not a legal category, and how trafficking differs from smuggling"
  ],
  read:[
    {book:"imis", where:"Chapter 3 “Migration Drivers: Why Do People Migrate?” (Mathias Czaika and Constantin Reinprecht), Chapter 18 “Gender and Migration” (Eleonore Kofman and Parvati Raghuram) and Chapter 19 “Migration and Development” (AKM Ahsan Ullah)", note:"Open-access chapters by migration researchers. Read each after the matching lesson: they are academic in tone, and the lessons build the background they assume. Reading time isn’t included in a lesson’s time estimate."},
    {book:"wmr", where:"Chapter 1 “Report overview: migration during a time of increasing disruption and distortion”", note:"IOM’s 2026 overview of current global patterns, for real-world context to the theories in this unit."},
    {book:"soc", where:"Chapter 20 “Population, Urbanization, and the Environment”, Section 20.1 “Demography and Population”", note:"A short, US-centered sociology introduction to migration, immigration and emigration, with a feature on migration crises at the US southern border (LibreTexts numbers it 20.2). It doesn’t cover migration theories; this unit does."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Ravenstein’s patterns ===================== */
  {id:"e2u10-l1", title:"The first patterns: Ravenstein’s “laws”", minutes:80,
   hook:{q:"In 1885 a geographer studied census records of where people in the United Kingdom were born and where they lived. What did he find most migrants had done?", options:["Crossed an ocean to another continent","Moved a short distance, often to a nearby town","Moved from cities out to villages","Moved abroad as whole families"], answer:1, reveal:"**Most had moved only a short distance.** E. G. Ravenstein found that short moves to a nearby town or county far outnumbered long journeys, and that people often moved in steps. That pattern still fits a great deal of migration today. This lesson looks at his “laws”, how he found them in census records, and which still fit today."},
   goals:[
     "Explain why migration research uses several theories, not one",
     "Describe how Ravenstein used census records of birthplace and residence",
     "Calculate the share of newcomers who came from nearby",
     "Name Ravenstein’s main patterns and say which still fit today"
   ],
   learn:[
    {h:"Why theories of migration?", body:[
      {lead:"Ask ten people why someone moved and you may hear ten answers: a job, a wedding, a war, a scholarship, a drought, a dream. Theories of migration look for the patterns underneath."},
      "In Unit 24 you met the people and the numbers. You saw who counts as a [[migrant]] and the difference between [[internal-migration|internal]] and international moves. You also met kinds of movement such as [[labour-migration|labor migration]] and [[forced-migration|forced migration]]. This unit asks the next question: **why** do people move, and why do most people, most of the time, stay where they are?",
      "There is no single answer and no single theory. Each theory works like a lens. It brings some causes into sharp focus and leaves others blurry. Some look at individuals weighing up wages. Others look at families sharing risks, employers recruiting workers, or networks of friends. Still others look at empires and world markets, or at what people hope for and are able to do.",
      "You will meet them roughly in the order they were developed, each with its main criticisms. None of them is “the right one”: researchers usually combine several.",
      {ex:"To see the lenses side by side, this unit keeps returning to one place: **Riverbend**, a farming village of about 2,000 people, a day’s bus ride from the capital. Riverbend and its people are **invented**. They don’t stand for any real country. Their story is put together from patterns researchers have found in many places. Real cases from around the world come alongside.\n\n**Nadia** (68) farms and has lived in Riverbend all her life. Her son **Sami** (22) is restless. Her daughter **Lina** (34) has two children and is thinking about a job abroad. Her niece **Hana** (19) wants to train as a nurse. Next door, **Omar** (25) would like to leave but can’t see how.", label:"Our running example (invented)"},
      {key:"No theory explains all migration. Each one answers a slightly different question, at a different scale: the person, the family, the labor market, the world economy."},
      {h:"Your turn 1"},
      "Think of three people you know of who moved: a relative, a friend, a neighbor or a character in a film. In your notes, write one short reason for each move. Then label each reason with the scale it belongs to: **the person**, **the family**, **jobs and employers**, or **wider links between places** (history, trade, a shared language). A model answer is at the start of the next part."
    ]},
    {h:"How Ravenstein found his patterns", body:[
      "**Answer to Your turn 1 (a model).** “My aunt moved to the city for a better-paid job” is mostly about the person (and wages). “My cousin went abroad so the family had money if the harvest failed” is about the family. “A hospital abroad recruited nurses from my town” is about employers. “Many people from my country go to one European country because they learned its language at school” is about wider links. Many moves need more than one label, and that is why there are several theories.",
      "The first systematic attempt came from **Ernst Georg Ravenstein** (1834–1913), a German-born geographer who worked in London. In 1885 he published “The Laws of Migration” in the *Journal of the Statistical Society of London*. He used the 1881 census of the United Kingdom, which recorded where each person was born and where they were living.",
      "A **[[census]]** counts every person in a country at one time. The 1881 census asked each person two things Ravenstein needed: where they were born, and where they lived on census night. If the two places were different, the person had moved at some time in their life. By counting how far apart the places were, he could see how far people had moved.",
      {ex:"An invented market town has 1,000 residents on census night.\n\nBorn in the town:              600\nBorn in the same county:        250\nBorn elsewhere in the country:  130\nBorn abroad:                     20\n\nNewcomers (born outside the town): 250 + 130 + 20 = 400\nShare of newcomers from the same county:\n250 ÷ 400 × 100 = 62.5%\nShare of newcomers born abroad:\n20 ÷ 400 × 100 = 5%", label:"Worked example: reading birthplaces (invented numbers)", mono:true},
      "Most newcomers in this town came from nearby. That is the kind of result Ravenstein found again and again. Notice what the method can’t show: it doesn’t tell you **when** someone moved, how many stops they made on the way, or whether they moved away and came back.",
      {h:"Your turn 2"},
      "Another invented town has 3,000 residents. Born in the town: 1,800. Born in a nearby county: 700. Born farther away in the country: 400. Born abroad: 100. In your notes, work out (a) how many newcomers there are, (b) the share of newcomers from a nearby county and (c) the share born abroad. Round to one decimal place. The answer is at the start of the next part.",
      "Use a calculator, or open the Formula Lab practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=700+400+100` and tap **Enter**. Expected: **1200**. In A2 type `=700/A1*100`, and in A3 type `=100/A1*100`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Ravenstein’s main patterns", body:[
      "**Answer to Your turn 2.** (a) 700 + 400 + 100 = **1,200** newcomers. (b) 700 ÷ 1,200 × 100 = **58.3%** came from a nearby county. (c) 100 ÷ 1,200 × 100 = **8.3%** were born abroad. As in the worked example, most newcomers came from nearby.",
      "A second paper with the same title followed in 1889, adding data from other countries. In it he accepted that bad laws, heavy taxes, a poor climate and unwelcoming surroundings all make people move. But he argued that none of them matched the wish of most people to better themselves in material terms.",
      "He summed up the patterns as a set of “laws”. Later writers number them differently (often seven to eleven), but the main ones are these:",
      {table:[["Ravenstein’s pattern","What it means"],["Most migrants move short distances","Moves to the next town or county far outnumber long journeys"],["Migration happens in steps","People move from village to town, and later from town to city"],["Long-distance migrants head for big centers","Those who travel far usually go to major cities of trade and industry"],["Every stream has a counter-stream","Each main flow produces a smaller flow back the other way"],["Country people move more than town people","People born in rural areas were more likely to move"],["Women move more over short distances","Women more often moved within the country; men more often went abroad"],["Migration grows with industry and transport","Railways, factories and trade made moving easier and more common"],["The economic motive comes first","Most people moved to better themselves materially"]]},
      {fig:'<svg viewBox="0 0 340 196"><defs><marker id="e2u10-l1-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text class="s" x="170" y="22" text-anchor="middle">Most moves are short, and many come in steps</text><rect class="d-sage" x="6" y="54" width="92" height="50" rx="10" stroke-width="2"/><text x="52" y="84" text-anchor="middle">Village</text><rect class="d-gold" x="124" y="54" width="92" height="50" rx="10" stroke-width="2"/><text x="170" y="84" text-anchor="middle">Town</text><rect class="d-lup" x="242" y="54" width="92" height="50" rx="10" stroke-width="2"/><text x="288" y="84" text-anchor="middle">City</text><path class="d-ink" d="M99 70L122 70" fill="none" stroke-width="2" marker-end="url(#e2u10-l1-b)"/><path class="d-ink" d="M217 70L240 70" fill="none" stroke-width="2" marker-end="url(#e2u10-l1-b)"/><text class="s" x="111" y="46" text-anchor="middle">step 1</text><text class="s" x="229" y="46" text-anchor="middle">step 2</text><path class="d-ink" d="M288 106C288 150 52 150 52 108" fill="none" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#e2u10-l1-b)"/><text class="s" x="170" y="168" text-anchor="middle">A smaller counter-stream flows back</text></svg>', alt:"Three boxes in a row: Village, Town and City. Arrows labeled step 1 and step 2 lead from village to town and from town to city. A dashed arrow curves back from city to village, labeled a smaller counter-stream flows back. The title says most moves are short, and many come in steps.", cap:"Step migration and a counter-stream: two of Ravenstein’s patterns."},
      "Two of these patterns need a word. **[[step-migration|Step migration]]** means moving in stages, not in one long jump. A **[[counter-stream]]** is the smaller flow that goes the other way: people returning home, or others moving from the city to the countryside.",
      {ex:"Sami doesn’t go straight to the capital. First he takes a job at a rice mill in the market town 30 km away. Two years later a friend tells him about work in the capital, and he moves again. That is Ravenstein’s [[step-migration|step migration]]. Meanwhile a few retired factory workers move back from the city to Riverbend: a small counter-stream.", label:"Riverbend"},
      {key:"Ravenstein’s “laws” are patterns found in census data: most moves are short, many happen in steps, and every main flow has a smaller flow back."}
    ]},
    {h:"Which patterns still fit today?", body:[
      "Ravenstein called them “laws”, but they are **generalizations** from data, not laws of nature. Researchers still test them. Some fit well. Others fit less well, or only in some places.",
      {list:[
        "**Short moves outnumber long ones.** This still fits. Far more people move within their own country than across borders (Unit 24). UN DESA counted about 304 million international migrants in mid-2024. A 2009 report by the UN Development Programme estimated that there were about 740 million internal migrants. Even this older figure is more than twice as many.",
        "**Counter-streams.** This still fits. Return migration and moves back to smaller places are common in most countries.",
        "**Steps.** This is harder to test. Ravenstein partly described a ripple: people near a growing town move into it, and people from farther away fill their places. That is different from one person moving in stages.",
        "**Women move more over short distances.** This varies a lot by region and route. In some places today, women are the main long-distance migrants, for example in care and domestic work (Lesson 10).",
        "**The economic motive comes first.** Work matters a great deal, but family, study and safety are also major reasons. Later lessons show that “wanting a better life” is only half the story: people also need the means to move."
      ]},
      {h:"Your turn 3"},
      "Read this invented table from a national survey. It shows where people who moved in the last five years went, by sex. Then write two sentences in your notes: does Ravenstein’s pattern “women move more over short distances; men more often go abroad” fit this country? Give the numbers that show it. The answer is at the start of the next part.",
      {table:[["Moved to…","Women","Men"],["Same province","62%","48%"],["Another province","31%","40%"],["Abroad","7%","12%"]]}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3.** Yes, it fits this country. 62% of women who moved stayed in the same province, against 48% of men. 12% of men went abroad, against 7% of women. One country’s table can’t show that the pattern holds everywhere, though."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Most migrants cross oceans to other continents.","Most moves are short, and most migrants stay inside their own country."],["Ravenstein’s laws are fixed laws of nature.","They are 19th-century generalizations from census data. Many still fit; some don’t."],["A census shows every move a person made.","A birthplace question shows only where someone started and where they are now. It misses steps and returns."],["If one city has many migrants from abroad, Ravenstein was wrong.","One place doesn’t disprove a general pattern. Look at the whole country’s data."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["ravensteins-laws","census","step-migration","counter-stream","migration"]}
    ]}
   ],
   try:[
    {id:"e2u10-l1-x9", after:1, type:"number", q:"An invented town has 2,000 residents. 1,500 were born in the town, and 500 were born somewhere else. Of those 500 newcomers, 320 were born in the same county. What percentage of the newcomers came from the same county?", answer:64, tol:0, unit:"%", why:"Divide the newcomers from the same county by **all newcomers**, not by all residents: 320 ÷ 500 × 100 = **64%**. Most newcomers came from nearby, as Ravenstein would expect.", wrongs:[
      {v:16, tol:0, why:"16% is 320 ÷ 2,000: you divided by all residents. The question asks about newcomers only, so divide by 500."},
      {v:25, tol:0, why:"25% is 500 ÷ 2,000, the share of residents who are newcomers. The question asks what share of those newcomers came from the same county."},
      {v:36, tol:0, why:"36% is the share of newcomers who came from **farther away** (180 ÷ 500). The question asks about the same county: 320 ÷ 500."}
    ], hint2:"Newcomers from the same county ÷ all newcomers × 100."},
    {id:"e2u10-l1-x10", after:1, type:"mcq", q:"Ravenstein compared where people were born with where they lived on census night. What could this method **not** show him?", options:[
      {t:"How many stops a person made between birthplace and home", ok:true, why:"Right. The census records only two places: where someone started and where they are now. Steps in between, and moves away and back, don’t appear."},
      {t:"Whether a person had moved at some time in their life", why:"It can show that: if the two places differ, the person moved."},
      {t:"How far apart a person’s birthplace and home were", why:"It can show that: he measured the distance between the two places."},
      {t:"Which towns drew many newcomers", why:"It can show that: count the residents of each town who were born elsewhere."}
    ]},
    {id:"e2u10-l1-x1", after:2, type:"mcq", q:"A study of one province finds that most people who left its villages moved to the nearest market towns. Most of the few who traveled far went to the capital. Which of Ravenstein’s patterns does this fit best?", options:[
      {t:"Most moves are short; long moves go to big centers.", ok:true, why:"Right. Most migrants move short distances, and the long-distance movers go to the biggest center of trade and industry: two of Ravenstein’s best-known patterns."},
      {t:"Every stream produces a counter-stream.", why:"The study describes only flows out of the villages. Nothing here shows people moving back the other way."},
      {t:"Women move more than men, especially over short distances.", why:"The study says nothing about who moved by sex, so it can’t show a gender pattern."},
      {t:"Town people move more than country people.", why:"That reverses Ravenstein’s pattern (he found that rural people were more likely to move). Also, the study only looks at people who leave villages."}
    ]},
    {id:"e2u10-l1-x3", after:2, type:"match", q:"Match each of Ravenstein’s patterns to the Riverbend example that shows it.", pairs:[
      ["Step migration","Sami works at the mill in the market town, then moves on to the capital","He moves in stages, village to town to city."],
      ["Counter-stream","Retired factory workers move back from the city to Riverbend","A smaller flow in the opposite direction to the main stream."],
      ["Most migrants move short distances","Most people who leave Riverbend go no farther than the market town","Short moves outnumber long ones."],
      ["Migration grows with transport","A new paved road and bus service make trips to town easier, and more people go","Better transport lowers the cost of moving, so more people move."],
      ["Long-distance migrants head for big centers","The few who go abroad go to two or three very large cities","Those who travel far go to major centers of work and trade."]
    ]},
    {id:"e2u10-l1-x11", after:3, type:"sort", q:"How well does each of Ravenstein’s patterns fit migration today, according to this lesson?", buckets:["Still fits well","Fits less well or varies"], items:[
      {t:"Most migrants move short distances.", b:0, why:"Far more people move within their own country than across borders."},
      {t:"Every main stream has a counter-stream.", b:0, why:"Return migration and moves back to smaller places are common in most countries."},
      {t:"Women move more over short distances; men more often go abroad.", b:1, why:"This varies a lot by region and route. In some places women are the main long-distance migrants."},
      {t:"The economic motive comes first.", b:1, why:"Work matters a great deal, but family, study and safety are also major reasons."},
      {t:"People move in clear steps, village to town to city.", b:1, why:"This is harder to test: Ravenstein partly described a ripple across a population, not individuals moving in stages."}
    ]},
   ],
   apply:{
    intro:"Test Ravenstein’s patterns against places and people you know. Keep your notes private unless you choose to share them. Only include other people’s stories if they are happy for you to.",
    tasks:[
     {t:"Test a Ravenstein pattern", how:[
       "Think of a town or city you know. Where did most of the people who moved there come from: nearby areas or far away?",
       "If you can, look up one fact about it from a national statistics office or census page, for example the share of residents born elsewhere. Note the source and year.",
       "Write whether Ravenstein’s “most migrants move short distances” seems to fit, and why it might or might not."
     ], write:"The place… Where newcomers seem to come from… Fact, source and year (if found)… Does the pattern fit?"},
     {t:"Trace the steps of one family move", how:[
       "Ask an older relative or friend, if they are happy to talk about it, where their parents or grandparents were born, and where they lived later. Or use a family in a novel or film. You can come back to this task after you have talked to someone.",
       "Write each place in order, with the rough distance between them.",
       "Note which of Ravenstein’s patterns you can see: short moves, steps, or a move back (a counter-stream)."
     ], write:"The family… Place 1… Place 2… Place 3… Distances… Patterns I can see…"}
    ],
    proof:"A note with two things. First, a quick test of one Ravenstein pattern against a place you know, with a source and year if you found a figure. Second, the places in one family’s moves, in order, with the patterns you can see."
   },
   read:[
    {book:"soc", where:"Chapter 20 “Population, Urbanization, and the Environment”, Section 20.1 “Demography and Population”", note:"Background reading: a short textbook introduction to migration, immigration and emigration, with examples mostly from the United States. It doesn’t discuss migration theories. LibreTexts numbers it 20.2."}
   ]
  },
  /* ===================== LESSON 2 · Lee’s push and pull ===================== */
  {id:"e2u10-l6", title:"Push and pull: Lee’s model and its limits", minutes:75,
   hook:{q:"Two neighbors in a farming village face the same failed harvest. One leaves for the city; the other stays. What can a simple list of “push” and “pull” factors not explain?", options:["Why anyone leaves a village after a bad harvest","Why the same conditions lead one person to move and another to stay","Why cities attract workers","Why harvests fail"], answer:1, reveal:"**Why the same conditions lead to different choices.** A list of push and pull factors names the causes, but it doesn’t say how they combine for each person. In 1966 Everett Lee added two things to the list: obstacles between places, and personal factors. This lesson uses his model, and then looks at why researchers say even his version is only a starting point."},
   goals:[
     "Use Lee’s model: factors at the origin and the destination, intervening obstacles and personal factors",
     "Explain Lee’s idea of selection, and calculate whether a group of migrants is positively selected",
     "Give the main critiques of push–pull thinking",
     "Say what evidence a claim about a “pull factor” needs"
   ],
   learn:[
    {h:"Lee’s four sets of factors", body:[
      "About eighty years after Ravenstein, the American demographer **Everett S. Lee** turned his patterns into a simple model in “A Theory of Migration”, published in the journal *Demography* in 1966. It is the model most people mean when they talk about [[push-pull|push and pull factors]].",
      "Lee said every decision to move involves four sets of factors:",
      {ol:[
        "**Factors at the origin**: things about the place you live now. Some hold people there (marked **+**: family land, a good school). Some repel them (marked **−**: failed harvests, violence). And many make no difference either way (marked **0**).",
        "**Factors at the destination**: the same mix of pluses, minuses and zeros at the place you might go. There may be jobs and higher wages, but also high rents or loneliness.",
        "**[[intervening-obstacles|Intervening obstacles]]**: things in between that make the move harder. Examples are distance, the cost of the journey, borders, visa rules, laws on leaving or entering, and a dangerous route.",
        "**Personal factors**: things about the person, such as age, health, family situation, skills, personality, and what they know about the other place."
      ]},
      {fig:'<svg viewBox="0 0 340 348"><defs><marker id="e2u10-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="70" y="28" text-anchor="middle">Origin</text><text x="270" y="28" text-anchor="middle">Destination</text><rect class="d-sage" x="8" y="40" width="124" height="160" rx="12" stroke-width="2"/><rect class="d-lup" x="208" y="40" width="124" height="160" rx="12" stroke-width="2"/><circle class="d-panel" cx="40" cy="78" r="14" stroke-width="1.5"/><text x="40" y="83" text-anchor="middle">+</text><circle class="d-panel" cx="96" cy="92" r="14" stroke-width="1.5"/><text x="96" y="97" text-anchor="middle">−</text><circle class="d-panel" cx="48" cy="130" r="14" stroke-width="1.5"/><text x="48" y="135" text-anchor="middle">0</text><circle class="d-panel" cx="100" cy="146" r="14" stroke-width="1.5"/><text x="100" y="151" text-anchor="middle">+</text><circle class="d-panel" cx="44" cy="176" r="14" stroke-width="1.5"/><text x="44" y="181" text-anchor="middle">−</text><circle class="d-panel" cx="240" cy="80" r="14" stroke-width="1.5"/><text x="240" y="85" text-anchor="middle">+</text><circle class="d-panel" cx="298" cy="96" r="14" stroke-width="1.5"/><text x="298" y="101" text-anchor="middle">0</text><circle class="d-panel" cx="246" cy="134" r="14" stroke-width="1.5"/><text x="246" y="139" text-anchor="middle">+</text><circle class="d-panel" cx="300" cy="150" r="14" stroke-width="1.5"/><text x="300" y="155" text-anchor="middle">−</text><circle class="d-panel" cx="252" cy="180" r="14" stroke-width="1.5"/><text x="252" y="185" text-anchor="middle">+</text><path class="d-gold" d="M138 200L152 120L166 200Z" stroke-width="2"/><path class="d-gold" d="M158 200L176 96L194 200Z" stroke-width="2"/><path class="d-ink" d="M112 66C148 6 192 6 228 64" fill="none" stroke-width="2" marker-end="url(#e2u10-l1-a)"/><text class="s" x="170" y="222" text-anchor="middle">Intervening</text><text class="s" x="170" y="238" text-anchor="middle">obstacles</text><rect class="d-panel" x="8" y="254" width="324" height="58" rx="10" stroke-width="1.5"/><text x="170" y="277" text-anchor="middle">Personal factors</text><text class="s" x="170" y="297" text-anchor="middle">age, health, family, skills, what you know</text><text class="s" x="170" y="336" text-anchor="middle">+ holds or attracts · − repels · 0 makes no difference</text></svg>', alt:"Lee’s model. Two boxes, Origin on the left and Destination on the right, each holding a mix of plus, minus and zero circles. Between them are two peaks labeled intervening obstacles, and an arrow arcs from origin over the obstacles to destination. Below, a box reads Personal factors: age, health, family, skills, what you know. A key says plus holds or attracts, minus repels, zero makes no difference.", cap:"Lee (1966): both places have pluses, minuses and neutral factors. Obstacles lie between them. Personal factors decide how each person weighs them."},
      "Two details matter. First, people know the place they live much better than a place they might go. So what counts is what people **believe** about the destination, and that may be wrong. Second, the same factor can be a plus for one person and a minus for another. A busy city attracts Sami and frightens Nadia.",
      "Notice that Lee marks pluses at the origin too. Places don’t only push people out; they also hold them, with land, family, friends, language and familiarity. That is one reason most people never move.",
      {h:"Your turn 1"},
      "Hana, Nadia’s niece, wants to train as a nurse in the capital. In your notes, write which of Lee’s four sets each fact belongs to: origin, destination, obstacle or personal. The answer is at the start of the next part.",
      {ol:["The capital has three nursing schools.","Hana’s friends and her church are in Riverbend.","The school fee is due before term starts, and Hana has no savings.","Hana is 19, good at science and not afraid of hard work.","Rooms near the schools are expensive."]}
    ]},
    {h:"What Lee predicted", body:[
      "**Answer to Your turn 1.** (1) Destination, a plus. (2) Origin, a plus that holds her. (3) An obstacle: a cost that stands between the two places. (4) Personal factors. (5) Destination, a minus.",
      "Lee also offered **hypotheses**: predictions that research can test.",
      {list:[
        "**Volume.** More people move when places differ a lot, when people differ a lot, when obstacles are lower and when the economy is doing well. Without new obstacles, migration tends to grow over time.",
        "**Streams and counter-streams.** Migration follows well-defined routes. Each main stream produces a counter-stream, as Ravenstein found.",
        "**Selection.** Migrants are not a random sample of people. Lee called this **[[migrant-selection|selection]]**. People who answer strong attractions at the destination, such as a job offer or a university place, tend to be **positively selected**: more educated or skilled than average. People reacting mainly to minuses at home tend to be negatively selected. Where the minuses are overwhelming, such as war or famine, there may be hardly any selection: whole groups may have to leave.",
        "**Turning points in life.** People are most likely to move at transitions: finishing school, marrying, starting work, retiring."
      ]},
      "These ideas still guide research. Young adults are the most mobile age group in the data of many countries. In China, economic reforms began in the late 1970s. After them, hundreds of millions of people, most of them young, moved from villages to cities to work. In India’s census, marriage is the reason most women give for having moved: a life-stage move Lee would have recognized.",
      {ex:"Lina hears that families in a rich city overseas pay well for childcare (a destination plus). Her children’s school in Riverbend is good (an origin plus). The recruitment fee and the visa paperwork are large intervening obstacles. Her personal factors: she is experienced with children, speaks some of the language, and her mother can look after her own children. Lee’s model doesn’t tell us what she will decide, but it lists what she is weighing.", label:"Worked example: Lina’s decision through Lee’s eyes"},
      {ex:"In an invented district, 20% of adults finished secondary school.\nLast year 50 people left for jobs abroad, and 30 of them had finished secondary school.\n\nShare among the migrants: 30 ÷ 50 × 100 = 60%\nShare among all adults:   20%\n\n60% is three times 20%, so these migrants are positively selected on education.", label:"Worked example: is a group positively selected? (invented numbers)", mono:true},
      {h:"Your turn 2"},
      "In another invented district, 35% of adults finished secondary school. Of 80 people who left after a flood destroyed their homes, 24 had finished secondary school. In your notes, work out the share among the people who left. Then write one sentence: are they positively selected, and does that fit Lee’s idea about moves driven by strong minuses? The answer is at the start of the next part.",
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=24/80*100` and tap **Enter**. Expected: **30**. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"The critiques", body:[
      "**Answer to Your turn 2.** 24 ÷ 80 × 100 = **30%**, a little below the district’s 35%. So the people who left are **not** positively selected; if anything they are slightly less educated than average. That fits Lee: when a disaster pushes many people out, there is little selection.",
      "Lee’s model is clear, and it makes a useful checklist. But researchers have criticized push–pull thinking for decades:",
      {list:[
        "**A list, not an explanation.** It names factors but doesn’t say which matter most or how they combine. The geographer Ronald Skeldon called push–pull theory “a platitude at best”. Hein de Haas argues it can’t explain why the same conditions lead some people to move and others to stay.",
        "**The poorest rarely move furthest.** If hardship pushed people out, the poorest would migrate most. Usually they don’t: moving costs money, contacts and documents. International migrants more often come from middle-income families and middle-income countries (Lesson 8).",
        "**Structures are missing.** It treats migration as individuals reacting to conditions. It leaves out the states that recruit or block migrants and the employers who advertise abroad. It leaves out the recruiters and brokers who organize journeys. And it leaves out histories (such as colonial ties) that link particular places."
      ]}
    ]},
    {h:"Two more critiques", body:[
      "Two further critiques are about the words “push” and “pull” themselves.",
      {list:[
        "**Push and pull blur together.** Low wages at home are a “push” only because higher wages exist somewhere else. The same fact can be described either way.",
        "**People as billiard balls.** The language of forces pushing and pulling can make migrants sound passive. Real migrants choose, plan, hesitate, bargain with their families and change their minds."
      ]},
      "Each of the theories in the next lessons tries to fill one of these gaps.",
      {key:"Lee’s model is a useful checklist. It names the factors, but it doesn’t say how they combine, who helps or blocks a move, or why many people with reasons to leave stay."}
    ]},
    {h:"Push and pull in public debate", body:[
      "The words “push” and “pull” are common in news and politics. A claim that a policy is a “pull factor” is a claim about **cause and effect**: if the policy changed, fewer (or more) people would come. Whether that is true for a particular policy is an empirical question. It needs evidence; a label is not enough.",
      "Researchers have tested such claims, and the results depend on the policy and the place. For example, the economist Timothy Hatton studied asylum applications to rich countries. He found that tougher asylum policies reduced applications somewhat, and that conditions in origin countries, such as conflict and repression, also mattered a great deal. Other studies look at single policies, such as work permits or welfare rules, with mixed results.",
      "So when you meet a push–pull claim, ask three questions. What exactly is the claimed cause? What evidence is given: a comparison over time, between places, or just a story? And what else changed at the same time?",
      {h:"Your turn 3"},
      "Read two invented statements about the same new rule, which lets asylum seekers work after six months. In your notes, write 3–4 sentences: what evidence would help you decide between them? Use this checklist: (1) name the cause each person claims; (2) say what you would compare; (3) name one other thing that could change the numbers. A model answer is at the start of the next part.",
      {ex:"Speaker A: “The new work rule is a pull factor. It will bring many more applicants.”\n\nSpeaker B: “People flee because of danger at home. A work rule makes little difference to how many come.”", label:"Your turn 3: two views"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** Speaker A claims the rule causes more applications; Speaker B claims conditions at home matter more. To decide, I would compare applications before and after the rule. I would also compare with a similar country that didn’t change its rule. A war or a new route could change the numbers at the same time, so I would check for those too."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Poverty is the main cause of migration, so the poorest move most.","Moving costs money and needs contacts and documents. The very poorest often can’t move far."],["Calling a policy a “pull factor” proves that it attracts migrants.","It is a claim about cause and effect. It needs evidence, such as a comparison before and after the policy."],["Push–pull is a full theory of migration.","It is a useful checklist, but it doesn’t explain how factors combine or why most people stay."],["Places of origin only push people away.","Lee showed that origins also hold people, through land, family, community and what is familiar."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["push-pull","intervening-obstacles","migrant-selection"]}
    ]}
   ],
   try:[
    {id:"e2u10-l1-x2", after:0, type:"sort", q:"Sort each part of Riverbend’s story into the right part of Lee’s model.", buckets:["Factor at the origin","Factor at the destination","Intervening obstacle","Personal factor"], items:[
      {t:"Riverbend’s harvests have failed three years running.", b:0, why:"A condition in the place where people live now: a minus at the origin."},
      {t:"Riverbend has a good primary school.", b:0, why:"Also a factor at the origin, but a plus: something that holds people in place. Lee’s model includes these."},
      {t:"A garment factory in the capital is hiring.", b:1, why:"An attraction at the place someone might go: a plus at the destination."},
      {t:"Rents in the capital are very high.", b:1, why:"A minus at the destination. Destinations have drawbacks as well as attractions."},
      {t:"Sami can’t afford the bus fare and a month’s rent in advance.", b:2, why:"The cost of getting there and getting started stands between the two places: an intervening obstacle."},
      {t:"A neighboring country’s work visa takes months to get.", b:2, why:"Border rules and paperwork are classic intervening obstacles."},
      {t:"Sami is 22, unmarried and enjoys new experiences.", b:3, why:"Age, family situation and personality belong to the person, not the place."},
      {t:"Nadia is 68 and has never wanted to live in a city.", b:3, why:"Her age and preferences are personal factors: they shape how she weighs the same conditions differently from Sami."}
    ]},
    {id:"e2u10-l1-x4", after:0, type:"mcq", q:"Which of these is an **intervening obstacle** in Lee’s model?", options:[
      {t:"A passport fee and a long wait for a visa", ok:true, why:"Right. Costs and rules that stand between origin and destination are intervening obstacles."},
      {t:"Low wages in the home village", why:"That is a factor at the origin (a minus), not something between the two places."},
      {t:"Being 22 and unmarried", why:"That is a personal factor: it belongs to the person."},
      {t:"A factory in the city that is hiring", why:"That is a factor at the destination (a plus)."}
    ]},
    {id:"e2u10-l1-x5", after:1, type:"mcq", q:"A rich country starts recruiting nurses abroad with signed job offers. According to Lee’s idea of selection, the nurses who go will probably be…", options:[
      {t:"more educated and skilled than the average person in their home country", ok:true, why:"Right. People responding to strong attractions at the destination tend to be positively selected, and these jobs require a nursing qualification."},
      {t:"a random sample of the home population", why:"Lee’s point is that migrants are almost never a random sample; selection depends on why and how people move."},
      {t:"less educated than average, because only people with no options leave", why:"Lee expected negative or weak selection when people react mainly to minuses at home, such as war. A recruitment scheme with job offers for qualified nurses selects the other way."},
      {t:"mostly people over 65", why:"Recruitment targets working-age people, and Lee noted people move most at life transitions such as starting work."}
    ]},
    {id:"e2u10-l1-x7", after:2, type:"mcq", q:"Omar is among the poorest people in Riverbend. Conditions at home are hard and he would like to leave, but he hasn’t. Which critique of push–pull thinking does his situation show?", options:[
      {t:"Strong push conditions don’t mean someone can afford to move.", ok:true, why:"Right. Migration needs resources such as money, contacts and documents. Push–pull predicts the worst-off should move most, but moving has costs that the poorest often can’t meet."},
      {t:"Ravenstein’s step migration only applies to people moving to cities.", why:"Step migration is about moving in stages; it isn’t the issue in Omar’s case."},
      {t:"Lee’s model ignores destinations.", why:"Lee’s model includes destination factors explicitly. The gap Omar shows is about resources to move."},
      {t:"Personal factors never matter.", why:"Lee’s model says personal factors do matter. The critique here is about the cost of moving."}
    ]},
    {id:"e2u10-l1-x6", after:3, type:"spot", q:"A student wrote this summary. Tap each claim that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Push–pull thinking explains every migration completely.", flag:true, why:"Misleading. Critics argue push–pull lists factors without explaining how they combine or why many people stay."},
      " ",
      {t:"Lee’s 1966 model adds intervening obstacles, such as distance and borders,", flag:false, why:"Accurate. Obstacles between origin and destination are one of Lee’s four sets of factors."},
      " ",
      {t:"and personal factors, such as age and family situation.", flag:false, why:"Accurate. These are Lee’s fourth set of factors."},
      " Because hardship pushes people out, ",
      {t:"the poorest people in any country always migrate the most.", flag:true, why:"Inaccurate. Moving costs money, contacts and documents, so the very poorest often can’t move far."},
      " ",
      {t:"Places of origin only push; nothing holds people back home.", flag:true, why:"Inaccurate. Lee marks pluses at the origin too: land, family and community hold people in place."},
      " ",
      {t:"Ravenstein’s “laws” were generalizations from 19th-century census data.", flag:false, why:"Accurate. He compared birthplaces and residences in the 1881 census of the United Kingdom, and later data from other countries."}
    ]},
    {id:"e2u10-l1-x8", after:4, type:"explain", q:"If hardship simply pushed people out, the poorest people would migrate the most. Explain why this usually isn’t the case, and what it suggests about push–pull models.", size:"3–5 sentences", model:"Moving costs money, contacts and documents: the journey, fees, a passport and perhaps a visa. The poorest households often can’t afford these, so they are rarely the ones who move furthest. Lee’s model does include intervening obstacles and personal factors. But critics say push–pull thinking is a list, not an explanation. It names factors without saying which matter most or how they combine. It also leaves out the states and employers that recruit or block migrants. It can make migrants sound like billiard balls, not people who plan and bargain with their families.", points:["Explains that moving costs money, contacts and documents", "Concludes that the poorest often can’t move far", "Gives the critique that push–pull is a list, not an explanation", "Mentions another critique, such as missing structures or migrants’ agency"]},
   ],
   apply:{
    intro:"Try Lee’s checklist and its limits on a real life. Keep your notes private unless you choose to share them, and only include other people’s stories if they are happy for you to.",
    tasks:[
     {t:"Map one move with Lee’s model", how:[
       "Choose one move you know about: your own, a relative’s or friend’s (only if they’re happy to talk about it), or a character’s in a novel or film. It can be a move within a country.",
       "List the factors at the origin (pluses and minuses). List the factors at the destination. Then list the intervening obstacles and the personal factors.",
       "Mark which one or two factors seem to have mattered most. Note anything important that doesn’t fit the four boxes, for example a recruiter, a law or a family decision."
     ], write:"The move… Origin + / −… Destination + / −… Obstacles… Personal factors… What mattered most… What does not fit…"},
    ],
    proof:"Notes mapping one real or fictional move onto Lee’s four sets of factors, with the one or two factors that mattered most and anything that didn’t fit."
   },
   read:[
    {book:"imis", where:"Chapter 3 “Migration Drivers: Why Do People Migrate?” (Mathias Czaika and Constantin Reinprecht)", note:"Read it after this lesson: it explains why researchers moved from lists of push and pull factors to the idea of migration drivers and how they combine."}
   ]
  },

  /* ===================== LESSON 3 · Wage gaps and expected income ===================== */
  {id:"e2u10-l2", title:"Wage gaps and expected income", minutes:70,
   hook:{q:"Factory jobs in a city pay three times the farm wage. But only 4 in 10 newcomers find one in their first year; the rest earn almost nothing. On average, is moving still a better bet than staying?", options:["No: most newcomers don’t find a job","Yes: on average a newcomer can expect 1.2 times the farm wage","Yes: every newcomer earns three times as much","There is no way to compare the two"], answer:1, reveal:"**Yes, on average.** Three times the farm wage, multiplied by a 4-in-10 chance, gives 1.2 times the farm wage. Economists call this **expected income**. It helps explain why people keep moving to cities where many are unemployed. This lesson explains the oldest economic theory of migration, which starts from wage gaps, and how to calculate expected income."},
   goals:[
     "Explain the wage-gap (neoclassical) view of migration at the level of whole economies",
     "Explain migration as an investment in human capital",
     "Calculate expected income and the break-even chance in the simple Harris–Todaro model",
     "Say what the wage-gap view explains well and what it misses"
   ],
   learn:[
    {h:"The wage-gap view", body:[
      {lead:"Imagine water in two connected tanks at different levels. Open the valve and water flows from the higher tank to the lower one until the levels are even. The oldest economic theory of migration pictures workers and wages in much the same way."},
      "**[[neoclassical-migration-theory|Neoclassical migration theory]]** starts from differences in wages. Where workers are plentiful and capital (machines, factories, money to invest) is scarce, wages are low. Where workers are scarce and capital is plentiful, wages are high. So workers move from low-wage to high-wage places, and capital tends to move the other way.",
      "At the big-picture (**macro**) level, the economist W. Arthur Lewis described in 1954 how developing economies grow. Workers move from a large, low-productivity farming sector into a modern industrial sector. Later models built on this to explain rural-to-urban and international migration.",
      "The theory predicts that as workers leave, wages at the origin rise (fewer workers). It also predicts that wages at the destination fall or grow more slowly (more workers). In theory, migration should continue until the wage gap is no bigger than the cost of moving, and then stop.",
      {h:"Your turn 1"},
      "Region A pays farm workers 50 a day. Region B, a few hours away, pays 150 a day for similar work. Nothing stops people from moving. In your notes, write one sentence for each: what does the theory predict will happen to wages in A, to wages in B, and to the number of people moving over the years? The answer is at the start of the next part."
    ]},
    {h:"The individual as investor", body:[
      "**Answer to Your turn 1.** Wages in A should rise, because fewer workers stay. Wages in B should rise more slowly, or fall, because more workers arrive. The gap narrows, so fewer people find it worth moving, and in theory the flow stops once the gap is no bigger than the cost of moving.",
      "At the level of the individual (**micro**), neoclassical economists treat migration as an **investment in [[human-capital]]**. Human capital is the skills, knowledge and health that let a person earn. Larry Sjaastad (1962) argued that people move when the expected future returns (higher earnings over the years) are bigger than the costs. The costs include the journey, the time without work, learning a new language, and the pain of leaving people behind.",
      "That explains why young adults move most: they have the most working years ahead in which to earn back the cost. It also predicts that people head for places where their own skills are paid best.",
      {ex:"Moving costs Kenji, 25, about 3,000 (the journey, a deposit on a room, two months without pay). In the city he expects to earn 100 a month more than at home.\n\nMonths to earn back the cost: 3,000 ÷ 100 = 30 months, or 2.5 years.\n\nKenji has about 40 working years ahead. His uncle, 58, faces the same cost but has only about 7 working years left. The same move is a much better investment for Kenji.", label:"Worked example: why young adults move most (invented numbers)"}
    ]},
    {h:"Expected income: Harris and Todaro", body:[
      "Michael Todaro (1969), and then John Harris and Todaro (1970), added a twist. Rural people kept moving to cities even where many city dwellers had no job. Their explanation: people compare the wage they **expect**, not just the wage on offer. **[[expected-income|Expected income]]** is the city wage multiplied by the chance of actually getting a job.",
      {ex:"In Riverbend, Sami earns about **100** a month on the farm. Factory jobs in the capital pay **300** a month, but only **40%** of newcomers find one in their first year (the rest earn almost nothing).\n\nExpected city income = 300 × 0.40 = **120** a month.\n\nBecause 120 is more than 100, the simple model predicts Sami will move, even though most newcomers end up without a factory job. Raise the chance to 50% and the expected income becomes 150; cut it to 30% and it becomes 90, so he would stay.", label:"Worked example: expected income (the numbers are invented)"},
      {fig:'<svg viewBox="0 0 340 226"><text x="8" y="44">Farm wage</text><rect class="d-sage" x="120" y="28" width="70" height="24" rx="4" stroke-width="1.5"/><text x="198" y="45">100</text><text x="8" y="92">City wage</text><rect class="d-lup" x="120" y="76" width="210" height="24" rx="4" stroke-width="1.5"/><text x="322" y="93" text-anchor="end">300</text><text x="8" y="134">Expected</text><text x="8" y="150">city income</text><rect class="d-gold" x="120" y="126" width="84" height="24" rx="4" stroke-width="1.5"/><text x="212" y="143">120</text><text class="s" x="170" y="190" text-anchor="middle">Expected income = 300 × 0.4 = 120</text><text class="s" x="170" y="210" text-anchor="middle">120 is more than 100, so the model predicts a move</text></svg>', alt:"Three horizontal bars. Farm wage: 100. City wage: 300. Expected city income: 120. Notes below: expected income equals 300 times 0.4, which is 120; 120 is more than 100, so the model predicts a move.", cap:"Sami compares the farm wage with his expected city income, not with the city wage."},
      "The chance at which moving and staying give the same income is the **break-even chance**. Divide the farm wage by the city wage. For Sami: 100 ÷ 300 = 0.33, or about 33%. If more than about a third of newcomers find a job, the model predicts a move.",
      {h:"Your turn 2"},
      "A farm worker earns **120** a month. City jobs pay **400** a month. In your notes, work out the expected city income if the chance of a job is 0.25, 0.35 and 0.5. Say for each one whether the model predicts a move. Then work out the break-even chance. The answer is at the start of the next part.",
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=400*0.25` and tap **Enter**. In A2 type `=400*0.35`, and in A3 type `=400*0.5`. In A4 type `=120/400` for the break-even chance. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"What the wage-gap view misses", body:[
      "**Answer to Your turn 2.** 400 × 0.25 = **100**: below 120, so the model predicts staying. 400 × 0.35 = **140**: above 120, so it predicts a move. 400 × 0.5 = **200**: a move. Break-even chance: 120 ÷ 400 = **0.3**, or 30%.",
      {tip:"This is a simplification. Real people also weigh living costs, informal work, help from relatives and how long they may wait for a job. But the core idea, that people move on **expected** gains, helps explain why cities keep growing despite high unemployment."},
      "Wage and income gaps do predict a lot of migration, and the model remains a useful baseline. But critics point out that the poorest countries don’t send the most migrants. Many people stay even where wages abroad are far higher. Migration often continues after wage gaps shrink. And the theory pictures lone individuals in free markets, with little room for families, states, borders, recruiters or networks.",
      {h:"Your turn 3"},
      "Read this invented report. Then write 3 sentences in your notes: (1) what the wage-gap view predicts here; (2) whether the evidence fits; (3) one other reason the flow might continue. A model answer is at the start of the next part.",
      {ex:"Between 2005 and 2025, the average wage gap between Country X and its rich neighbor fell by half. Over the same years, the number of people moving each year from X to the neighbor kept rising.", label:"Your turn 3: a report"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The wage-gap view predicts that a smaller gap means fewer people find it worth moving, so the flow should slow. The evidence doesn’t fit: the flow kept rising. Other things may keep it going, such as relatives already abroad who help newcomers, or employers who keep recruiting. The next lessons look at these."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["People compare only the wage on offer.","In the Harris–Todaro model they compare expected income: the wage times the chance of getting a job."],["The bigger the wage gap, the more people move, always.","Wage gaps predict a lot, but the poorest rarely move most, and many people with a large gap available stay."],["Migration stops as soon as wages become equal.","In theory it stops when the gap is no bigger than the cost of moving. In practice it often continues for other reasons."],["The theory says migrants are greedy.","It says people weigh costs and gains, as anyone does when they choose a job or a course."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["neoclassical-migration-theory","human-capital","expected-income"]}
    ]}
   ],
   try:[
    {id:"e2u10-l2-x1", after:0, type:"mcq", q:"Neoclassical theory predicts that if many workers leave a low-wage region for a high-wage one, wages will…", options:[
      {t:"tend to rise in the origin and grow more slowly in the destination", ok:true, why:"Right. This narrows the gap. Fewer workers at the origin push wages up; more workers at the destination slow wage growth. In theory, migration stops when the gap is no bigger than the cost of moving."},
      {t:"fall in the origin and rise in the destination, widening the gap further", why:"That is the opposite of the theory’s prediction. Losing workers makes labor scarcer at the origin, which pushes wages up."},
      {t:"stay the same everywhere, because migration doesn’t affect wages", why:"In neoclassical theory, migration changes the supply of workers, and supply affects wages."},
      {t:"rise everywhere by the same amount", why:"The theory predicts a narrowing gap, not equal rises everywhere."}
    ]},
    {id:"e2u10-l2-x10", after:1, type:"mcq", q:"According to the human-capital view, why are young adults more likely to move than people near retirement, even when both face the same wage gap?", options:[
      {t:"They have more working years ahead to earn back the cost of moving.", ok:true, why:"Right. Sjaastad treated migration as an investment. The cost is paid once, and the gains arrive every year, so a longer working life makes the investment pay off better."},
      {t:"The wage gap is always bigger for young people.", why:"The question says both face the same gap. The difference is how long each can earn the extra pay."},
      {t:"Older people are not allowed to move.", why:"Nothing stops older people moving. They have fewer working years in which to earn back the cost."},
      {t:"Young adults never care about family ties.", why:"Young adults care about family too. The human-capital view explains the age pattern through costs and years of returns."}
    ]},
    {id:"e2u10-l2-x2", after:2, type:"number", q:"In the simple Harris–Todaro model, a farm worker earns 100 a month. City jobs pay 250 a month, but only half of newcomers (0.5) find one. What is the **expected** monthly income in the city?", answer:125, tol:0, unit:"a month", why:"Expected income = city wage × chance of getting a job = 250 × 0.5 = **125**. That is more than the 100 earned on the farm, so the model predicts a move, even though half of newcomers won’t find a job.", wrongs:[
      {v:250, tol:0, why:"250 is the wage on offer. The model multiplies it by the chance of actually getting the job (0.5)."},
      {v:150, tol:0, why:"150 is the gap between the city wage and the farm wage (250 − 100). The question asks for expected city income: 250 × 0.5."},
      {v:25, tol:0, why:"25 is the expected **gain** over the farm (125 − 100). The question asks for the expected city income itself, 125."},
      {v:50, tol:0, why:"This looks like 100 × 0.5, applying the chance to the farm wage. The chance of finding a job applies to the city wage: 250 × 0.5."}
    ], hint2:"Multiply the city wage by the chance of getting a job."},
    {id:"e2u10-l2-x9", after:2, type:"number", q:"A farm worker earns 90 a month. City jobs pay 300 a month. In the simple Harris–Todaro model, what is the **break-even chance** of finding a city job, as a percentage? (At this chance, expected city income equals the farm wage.)", answer:30, tol:0, unit:"%", why:"Break-even chance = farm wage ÷ city wage = 90 ÷ 300 = 0.3, or **30%**. Check: 300 × 0.3 = 90, the same as the farm wage. Above 30%, the model predicts a move.", wrongs:[
      {v:300, tol:0, why:"300 is the city wage. Divide the farm wage by it: 90 ÷ 300."},
      {v:27, tol:0, why:"27 is 300 × 0.09, or 90 × 0.3: a multiplication instead of a division. The break-even chance is 90 ÷ 300 = 0.3, or 30%."},
      {v:333, tol:1, why:"About 333 is 300 ÷ 90 × 100: the division is upside down. Divide the farm wage by the city wage."},
      {v:70, tol:0, why:"70% is the chance of **not** finding a job at the break-even point. The break-even chance itself is 90 ÷ 300 = 30%."}
    ], hint2:"Farm wage ÷ city wage, then × 100."},
    {id:"e2u10-l2-x11", after:3, type:"sort", q:"Does the evidence in this lesson **support** each prediction of the simple wage-gap view, or **not**?", buckets:["Supported","Not well supported"], items:[
      {t:"Wage and income gaps predict a lot of migration.", b:0, why:"The lesson says wage gaps do predict a lot, and the model remains a useful baseline."},
      {t:"Young adults move more than older people.", b:0, why:"This fits the human-capital view: young people have more years to earn back the cost."},
      {t:"People keep moving to cities with high unemployment when expected income is higher.", b:0, why:"Harris and Todaro built their model to explain exactly this."},
      {t:"The poorest countries send the most migrants.", b:1, why:"They usually don’t: moving costs money, contacts and documents."},
      {t:"Migration stops once wage gaps shrink.", b:1, why:"Migration often continues after wage gaps shrink. Later lessons show why."}
    ]},
   ],
   apply:{
    intro:"Try the wage-gap view on numbers and on real lives. Keep notes private unless you choose to share them.",
    tasks:[
     {t:"Try the expected-income model", how:[
       "Invent two numbers: a monthly wage in a village and a wage in a city.",
       "Try three different chances of finding a city job (for example 0.3, 0.5 and 0.7) and calculate the expected city income each time.",
       "Find the chance at which the expected city income equals the village wage, and write one thing the model leaves out."
     ], write:"Village wage… City wage… Expected income at 0.3 / 0.5 / 0.7… Break-even chance… What the model leaves out…"},
     {t:"Why didn’t they move?", how:[
       "Think of someone who could earn more somewhere else but has stayed. It can be you, someone who is happy to talk about it, or a character in a book or film. You can come back to this task after a conversation.",
       "Write the wage gap as you understand it, and the costs of moving (money, time, people left behind).",
       "Write what the wage-gap view would predict, and what actually kept them where they are."
     ], write:"The person… The wage gap… The costs… What the theory predicts… What kept them…"}
    ],
    proof:"A note with two things. First, three expected-income calculations with the break-even chance. Second, one case of someone who stayed despite a wage gap, with what the wage-gap view misses."
   },
   read:[
    {book:"imis", where:"Chapter 7 “Labour Migration” (Laura Oso, Paweł Kaczmarczyk and Justyna Salamońska)", note:"Read it for more on labor markets and labor migration policies."}
   ]
  },
  /* ===================== LESSON 4 · Households and risk ===================== */
  {id:"e2u10-l7", title:"Households and risk: the new economics of labor migration", minutes:65,
   hook:{q:"A farming family earns enough to live on in a normal year. According to an influential 1985 theory, why might they still send one member to work in a city far away?", options:["Because the person who leaves always earns more than the whole family put together","To spread risk: if the harvest fails, money from the city keeps the family going","Because the theory says everyone in a village wants to leave","Because the government orders them to"], answer:1, reveal:"**To spread risk.** Oded Stark and David Bloom set out the “new economics of labor migration” (1985). It treats the household, not the individual, as the decision-maker. Think of a farmer planting several crops. In the same way, a family can place members in different jobs and places, so a bad harvest doesn’t ruin everyone. This lesson explains the idea, and what it adds to the wage-gap view of Lesson 3."},
   goals:[
     "Explain why the new economics of labor migration (NELM) treats the household as the decision-maker",
     "Explain how remittances work like insurance and a loan, and calculate their share of a household’s income",
     "Explain relative deprivation and how it can spread migration",
     "Compare NELM with the wage-gap view, and give one critique"
   ],
   learn:[
    {h:"The household decides", body:[
      "In 1985 the economists **Oded Stark and David Bloom** published “The New Economics of Labor Migration” in the *American Economic Review*. Their approach, often shortened to **NELM**, changed the question. They argued that decisions to migrate are usually not made by isolated individuals. Instead, **households and families** make them together.",
      "Families aren’t only trying to raise income; they are also trying to **spread risk**. In many rural areas there is no crop insurance, no unemployment benefit and no bank that will lend to a small farmer. A drought, a fall in crop prices or an illness can ruin a family. Placing one member in a city or abroad works like an insurance policy. There, income doesn’t depend on the same weather or the same market.",
      {fig:'<svg viewBox="0 0 340 244"><defs><marker id="e2u10-l7-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="6" y="10" width="156" height="70" rx="10" stroke-width="2"/><text x="84" y="40" text-anchor="middle">Farm income</text><text class="s" x="84" y="62" text-anchor="middle">falls in a drought</text><rect class="d-lup" x="178" y="10" width="156" height="70" rx="10" stroke-width="2"/><text x="256" y="40" text-anchor="middle">Money from Lina</text><text class="s" x="256" y="62" text-anchor="middle">still arrives</text><path class="d-ink" d="M84 82L150 140" fill="none" stroke-width="2" marker-end="url(#e2u10-l7-a)"/><path class="d-ink" d="M256 82L190 140" fill="none" stroke-width="2" marker-end="url(#e2u10-l7-a)"/><rect class="d-gold" x="60" y="144" width="220" height="62" rx="10" stroke-width="2"/><text x="170" y="170" text-anchor="middle">The household</text><text class="s" x="170" y="192" text-anchor="middle">food, school fees, seed</text><text class="s" x="170" y="234" text-anchor="middle">Two incomes that don’t fail together</text></svg>', alt:"Two boxes at the top. Farm income, which falls in a drought. Money from Lina, which still arrives. Arrows from both lead down to a box labeled the household: food, school fees, seed. A note says two incomes that don’t fail together.", cap:"NELM: a migrant’s income works like insurance, because it doesn’t depend on the same weather as the farm."},
      {h:"Your turn 1"},
      "In your notes, list three risks a farming family like Nadia’s faces. For each one, write one sentence on how money from a family member working in a city or abroad would help. A model answer is at the start of the next part."
    ]},
    {h:"Remittances: insurance and a loan", body:[
      "**Answer to Your turn 1 (a model).** A drought: money from the city still arrives, so the family can buy food. Illness: the money pays a doctor or hospital. A fall in crop prices: the family can still pay school fees and buy seed for next year. In each case the city income doesn’t depend on the same weather or market as the farm.",
      "The money migrants send home, [[remittances]] (Unit 26), is central to NELM. Remittances can pay for school fees, medical bills, seeds, a water pump or a small business. They do the job of the bank loan the family couldn’t get.",
      {ex:"After two bad harvests, Nadia’s family talks it through. Lina has childcare experience and a contact abroad, so the family borrows from relatives to pay her recruitment fee. Each month Lina sends part of her wage home. When the next drought comes, the family can still buy food and keep the children in school. Through NELM’s lens, Lina’s move was a **family strategy** to spread risk, more than a personal choice.", label:"Riverbend through the NELM lens"},
      {ex:"Nadia’s farm earns 1,500 in a good year and only 300 in a drought year. Lina sends home 900 a year.\n\nGood year: 1,500 + 900 = 2,400. Share from Lina: 900 ÷ 2,400 × 100 = 37.5%\nDrought year: 300 + 900 = 1,200. Share from Lina: 900 ÷ 1,200 × 100 = 75%\n\nIn the bad year, Lina’s money is three quarters of what the family has.", label:"Worked example: how much remittances matter (invented numbers)", mono:true},
      {h:"Your turn 2"},
      "Omar’s cousin’s family farm earns 1,600 in a good year and 400 in a drought year. A daughter working in the capital sends 1,000 a year. In your notes, work out the share of the family’s income that comes from her in each year. Round to one decimal place. The answer is at the start of the next part.",
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=1000/(1600+1000)*100` and tap **Enter**. In A2 type `=1000/(400+1000)*100`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Feeling poorer than the neighbors", body:[
      "**Answer to Your turn 2.** Good year: 1,000 ÷ 2,600 × 100 = **38.5%**. Drought year: 1,000 ÷ 1,400 × 100 = **71.4%**. The money matters most exactly when the farm fails, which is NELM’s point.",
      "NELM adds one more idea. In 1989 Oded Stark and J. Edward Taylor asked what makes a household decide to send a migrant. They argued that it is often not how poor the household is in absolute terms. It is how poor it **feels compared with others** in the same community. This is **[[relative-deprivation-migration|relative deprivation]]**.",
      "Some families in a village receive remittances and build new houses. The families without migrants may feel left behind, even if their own income hasn’t changed. That feeling can encourage them to send someone too. Migration can therefore spread through a community as income gaps open up inside it.",
      {ex:"Three families on Nadia’s street have built brick houses with money from abroad. Omar’s family hasn’t, and his mother says the street makes her feel poor for the first time. Their income is the same as five years ago. What has changed is the comparison.", label:"Riverbend"},
      {key:"In NELM, migration is a family strategy: it spreads risk, replaces missing insurance and loans, and can respond to feeling poorer than the neighbors."}
    ]},
    {h:"What NELM adds, and its critics", body:[
      "NELM explains things neoclassical theory struggles with. Why do people migrate even without a big wage gap? Why do many migrants send money home and plan to return? And why might better local insurance or credit reduce the need to migrate?",
      "Its critics, especially researchers who study gender, point out that it can make households sound like happy, united teams. In real families, men and women, parents and children, older and younger siblings may want different things. They may also have very different power to decide (Lesson 10). The theory has also mostly been applied to rural areas of lower-income countries.",
      {h:"Your turn 3"},
      "Compare two views of Lina’s move. In your notes, write 3–5 sentences. Checklist: (1) say who decides in each view; (2) say what each view thinks the move is for; (3) say which view explains why Lina sends money home; (4) name one thing neither view explains. A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** In the wage-gap view, Lina decides alone, and the move is an investment to earn more. In NELM, the family decides together, and the move spreads risk as well as raising income. NELM explains why she sends money home: the money is the point of the move for the family. Neither view explains why employers abroad wanted a childcare worker, or how she found the job."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Only the poorest families send migrants.","Families that feel poorer than their neighbors, or face big risks, may send someone even if they aren’t the poorest."],["Remittances are just gifts.","In NELM they work like insurance and a loan the family couldn’t get from a bank."],["Better local insurance has nothing to do with migration.","NELM predicts that insurance and credit at home can reduce one reason to migrate."],["Households always agree.","Family members may want different things and have different power to decide."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["new-economics-of-labour-migration","remittances","relative-deprivation-migration"]}
    ]}
   ],
   try:[
    {id:"e2u10-l7-x2", after:1, type:"number", q:"A family farm earns 600 in a bad year. A son working in the city sends home 900 a year. What percentage of the family’s income in the bad year comes from the son?", answer:60, tol:0, unit:"%", why:"Total income = 600 + 900 = 1,500. Share from the son = 900 ÷ 1,500 × 100 = **60%**.", wrongs:[
      {v:150, tol:0, why:"150 is 900 ÷ 600 × 100: you compared the son’s money with the farm income only. Divide by the family’s **total** income, 1,500."},
      {v:40, tol:0, why:"40% is the farm’s share (600 ÷ 1,500). The question asks for the son’s share."},
      {v:67, tol:1, why:"About 67% is 600 ÷ 900 × 100. Divide the son’s money by the total: 900 ÷ 1,500."}
    ], hint2:"Son’s money ÷ (farm income + son’s money) × 100."},
    {id:"e2u10-l7-x1", after:2, type:"sort", q:"Is each family’s reason for sending a migrant mainly about **absolute** poverty or about **relative** deprivation?", buckets:["Absolute poverty","Relative deprivation"], items:[
      {t:"The family can’t afford enough food this year.", b:0, why:"Not having enough to live on is absolute poverty, whatever the neighbors have."},
      {t:"The children have had to leave school because there is no money for fees.", b:0, why:"A lack of money for basic needs: absolute poverty."},
      {t:"Their income hasn’t changed, but most families on the street now have new brick houses.", b:1, why:"The change is in the comparison, not in their own income: relative deprivation."},
      {t:"They feel left behind since neighbors with migrants bought motorbikes.", b:1, why:"Feeling poorer than others in the same community is relative deprivation."}
    ]},
    {id:"e2u10-l2-x4", after:3, type:"mcq", q:"In Riverbend, the government introduces cheap, reliable crop insurance and a rural bank that lends to small farmers. What would **NELM** predict?", options:[
      {t:"Some households would feel less need to send a migrant.", ok:true, why:"Right. The insurance and credit do part of the job migration did. NELM sees migration partly as a way around missing insurance and credit markets. Fill those gaps and one reason to migrate weakens."},
      {t:"Migration would rise sharply, because insured farmers can afford to leave their land.", why:"NELM’s logic runs the other way: if risk is already covered, the household needs a migrant less. (Other effects are possible, but this isn’t NELM’s main prediction.)"},
      {t:"Nothing would change, because NELM only looks at wage gaps.", why:"Wage gaps are the neoclassical focus. NELM looks at household risk and missing markets, which this policy changes directly."},
      {t:"Employers abroad would stop recruiting.", why:"Recruitment is about demand at the destination (Lesson 5). The policy changes conditions in Riverbend, not abroad."}
    ]},
    {id:"e2u10-l7-x3", after:3, type:"mcq", q:"Which criticism of NELM did researchers who study gender raise?", options:[
      {t:"It pictures households as united teams, though members have unequal power.", ok:true, why:"Right. Members may also disagree. Who decides that a daughter goes abroad, and who spends her money, are questions of power inside the family."},
      {t:"It ignores families completely and looks only at single workers deciding alone.", why:"The opposite: NELM puts the household at the center."},
      {t:"It says remittances don’t matter.", why:"Remittances are central to NELM."},
      {t:"It only studies rich cities.", why:"NELM has mostly been applied to rural areas of lower-income countries."}
    ]},
    {id:"e2u10-l2-x8", after:3, type:"explain", q:"After two bad harvests, the Tran family pays for their eldest daughter to take a job abroad, though they are not the poorest family in their village. Explain this using the new economics of labor migration (NELM), and say how NELM differs from the neoclassical view.", size:"4–5 sentences", model:"Neoclassical theory sees migration as an individual’s investment: a person moves when expected income elsewhere, minus the costs, beats income at home. NELM, from Stark and Bloom (1985), says the household decides, and it aims to spread risk as well as raise income. With no crop insurance or bank loans, the family places one member in work whose pay doesn’t depend on the harvest, and her remittances act like insurance. NELM also points to relative deprivation: a family may send a migrant because it feels poorer than neighbors who receive money from abroad. Critics add that households aren’t always united teams.", points:["Describes the neoclassical view as an individual weighing expected income", "Explains that in NELM the household decides to spread risk", "Explains how remittances act like insurance or credit", "Uses relative deprivation to explain why a family that isn’t the poorest sends a migrant"]},
   ],
   apply:{
    intro:"Look at migration as a family decision. Keep notes private unless you choose to share them, and never ask anyone about their legal status.",
    tasks:[
     {t:"Who decided, who paid, who received?", how:[
       "Choose one move: your own, one in your family (only if the people are happy to talk about it), or one in a novel or film. You can come back to this task after a conversation.",
       "Write who took part in the decision, who paid for the move, and who received money or help afterward.",
       "Write whether NELM’s picture of a family spreading risk fits, and where the family disagreed or had unequal power."
     ], write:"The move… Who decided… Who paid… Who received money or help… Does NELM fit?… Disagreements…"},
     {t:"Insurance and loans where you live", how:[
       "Choose one country you know. Find out from a reliable source, such as a government or development bank page, whether small farmers or small store owners can get insurance or small loans.",
       "Note the source and its date.",
       "Write one sentence on what NELM would predict if such insurance became cheaper."
     ], write:"Country… What insurance or loans exist… Source and date… NELM’s prediction…"}
    ],
    proof:"A note with two things. First, one move described as a family decision, with who decided, paid and received, and where NELM fits or doesn’t. Second, one dated source on insurance or loans in a country you know, with NELM’s prediction."
   },
   read:[
    {book:"imis", where:"Chapter 3 “Migration Drivers: Why Do People Migrate?” (Mathias Czaika and Constantin Reinprecht)", note:"Read it after this lesson for a researcher’s overview of how economic, social and political drivers combine."}
   ]
  },
  /* ===================== LESSON 5 · Labor demand and the world economy ===================== */
  {id:"e2u10-l8", title:"Jobs and history: employers’ demand and the world economy", minutes:80,
   hook:{q:"West Germany recruited “guest workers” from abroad from 1955 and stopped in 1973. Many people expected the workers to go home. What happened to the number of foreign residents in the following years?", options:["It fell sharply as the workers left","It stayed high, and later grew as families joined them","It fell to almost zero","It doubled within a year"], answer:1, reveal:"**It stayed high, and later grew.** Many workers stayed, and their families joined them. “Temporary” workers often settle. This lesson looks at two views that start from the destination and from history, not from the migrant: employers’ demand for workers, and the unequal world economy."},
   goals:[
     "Explain Piore’s dual labor market theory and why rich economies recruit migrant workers",
     "Give examples of recruitment schemes from several regions",
     "Recall world-systems theory from Unit 3 and say what historical-structural views add about migration",
     "Compare the four economic and structural lenses on one case"
   ],
   learn:[
    {h:"Rich economies need workers", body:[
      "The first theories looked mostly at why people leave. The economist **Michael Piore** turned attention to destinations. In *Birds of Passage: Migrant Labor and Industrial Societies* (1979) he argued that international migration is driven largely by **demand**. In his view, rich economies have a permanent need for workers in certain jobs. Employers and governments recruit migrants to fill them.",
      "Piore’s **[[dual-labour-market|dual labor market]]** theory says that the labor market in industrial economies is split ([[segmented-labour-market|segmented]]) into two parts:",
      {table:[["Primary sector","Secondary sector"],["Secure, well-paid jobs with careers","Insecure, low-paid jobs with few prospects"],["Skilled office, professional and technical work","Farm work, cleaning, care, construction, food processing"],["High social status","Low social status"]]},
      {h:"Your turn 1"},
      "In your notes, put each job in the primary or the secondary sector, with a few words on why. The answer is at the start of the next part.",
      {ol:["A hospital surgeon","A fruit picker on a three-month contract","A bank manager","A night-shift office cleaner paid by the hour","A software engineer with a permanent contract","A care-home assistant with no fixed hours"]}
    ]},
    {h:"Why employers recruit abroad", body:[
      "**Answer to Your turn 1.** Primary: (1), (3) and (5), which are secure, well paid and have careers. Secondary: (2), (4) and (6), which are insecure, low paid and have few prospects.",
      "Why don’t employers just raise wages in the secondary sector? Piore gave three reasons. Wages signal status, so raising pay at the bottom would push up pay all the way up the ladder. Local workers often avoid low-status jobs, because in their own society the work they do shapes how others see them. In many rich countries, these jobs were once filled by groups such as young people and women earning a second income. These groups became fewer as education lengthened and more women took careers.",
      "Some migrants see their stay as temporary and aim to earn and save for life back home (Piore’s “birds of passage”). They may accept such jobs because they measure status by their home community, not the host society.",
      "West Germany signed recruitment agreements for [[guest-worker|“guest workers”]] with Italy (1955) and then with other countries, including Turkey (1961). Recruitment stopped in 1973. Gulf states recruit large numbers of workers from South and Southeast Asia and Africa. Many of these workers come under sponsorship systems such as [[kafala]] (Unit 26). Canada, New Zealand and Australia run seasonal farm-worker schemes with workers from Mexico, the Caribbean and the Pacific.",
      "Critics note that Piore’s theory explains demand but not which countries migrants come from. They add that many “temporary” workers settle. They also say that similar economies have very different levels of immigration because of their policies.",
    ]},
    {h:"The world economy: a reminder from Unit 3", body:[
      "A last group of theories looks at the whole world. In Unit 3 of the Social Science Primers you met [[dependency-theory|dependency theory]] and Immanuel Wallerstein’s [[world-systems-theory|world-systems theory]] ({{theories-global-inequality}}). As a reminder: the world economy has a **core** of rich countries, a **periphery** of poorer ones and a **semi-periphery** in between. **Historical-structural** approaches to migration build on these ideas. They see migration as a result of that unequal structure and of history, especially [[colonialism]].",
      "In this view, migration isn’t mainly about individual choice. When [[capitalism]] spreads into rural areas, commercial farms buy up land, machines replace farm workers and local crafts lose out to imports. This uproots people from older ways of making a living and creates a mobile pool of workers.",
      "Old colonial ties left behind shared languages, schools and transport routes. That is part of why many migrants from Algeria, Morocco and Senegal went to France. It is also part of why many went from India, Pakistan and the Caribbean to the United Kingdom, and from Suriname and Indonesia to the Netherlands. The sociologist Saskia Sassen (1988) added that foreign investment and trade build links that later carry people. In her later work on “global cities” (1991), she argued that such cities need both highly paid professionals and many low-paid service workers.",
      "Stephen Castles and Godula Kosack’s *Immigrant Workers and Class Structure in Western Europe* (1973) took a similar line. They argued that recruited migrants were used as a flexible labor reserve.",
      "The critique: these views can make migrants look like pawns moved by global forces, with no choices of their own. They are hard to test. They struggle to explain why most people in the periphery never migrate, or why migrants come from some regions much more than others.",
    ]},
    {h:"Four lenses compared", body:[
      {fig:'<svg viewBox="0 0 340 372"><rect class="d-lup" x="8" y="8" width="324" height="80" rx="10" stroke-width="2"/><text x="20" y="32">The individual</text><text class="s" x="20" y="54">Neoclassical: is the expected gain</text><text class="s" x="20" y="72">bigger than the cost of moving?</text><rect class="d-sage" x="8" y="98" width="324" height="80" rx="10" stroke-width="2"/><text x="20" y="122">The household</text><text class="s" x="20" y="144">NELM: how can the family spread</text><text class="s" x="20" y="162">risk and pay for what it needs?</text><rect class="d-gold" x="8" y="188" width="324" height="80" rx="10" stroke-width="2"/><text x="20" y="212">Labor markets</text><text class="s" x="20" y="234">Dual labor market: which jobs do</text><text class="s" x="20" y="252">employers need filled, and by whom?</text><rect class="d-rose" x="8" y="278" width="324" height="80" rx="10" stroke-width="2"/><text x="20" y="302">The world economy</text><text class="s" x="20" y="324">Historical-structural: how do capital,</text><text class="s" x="20" y="342">colonial ties and trade link places?</text></svg>', alt:"Four stacked boxes from small scale to large. The individual: neoclassical theory asks whether the expected gain is bigger than the cost of moving. The household: NELM asks how the family can spread risk and pay for what it needs. Labor markets: dual labor market theory asks which jobs employers need filled and by whom. The world economy: historical-structural views ask how capital, colonial ties and trade link places.", cap:"Each economic theory looks at a different scale and asks a different question."},
      "The four theories aren’t simply rivals. Each looks at a different scale, so one migration can involve all of them at once. The table below sums up each theory’s main cause, its key thinkers and the main critique of it.",
      {table:[["Theory","Main cause of migration","Key thinkers","Main critique"],["Neoclassical","Wage gaps; expected income","Lewis, Sjaastad, Todaro, Harris","The poorest rarely move most; ignores families and states"],["NELM","Household risk-spreading and income","Stark, Bloom, Taylor","Pictures households as united teams"],["Dual labor market","Employers’ demand for low-status jobs","Piore","Says little about origins or policies"],["Historical-structural","Unequal world economy and colonial links","Wallerstein, Sassen, Castles","Migrants look like pawns; hard to test"]]}
    ]},
    {h:"One move, four lenses", body:[
      "The lenses become clearer when you use them on one person. Here is Lina’s move through each one in turn.",
      {ex:"Lina earns several times more abroad than at home (neoclassical). Her family planned her move to protect itself from failed harvests (NELM). She works in childcare, a low-status job that local workers in the rich city rarely take (dual labor market). She speaks the destination’s language because of an old colonial tie, and the land her family once rented was sold to an export farm (historical-structural).", label:"Lina through all four lenses"},
      {h:"Your turn 2"},
      "Use the four lenses on an invented case. In your notes, write one sentence per lens: the wage-gap view, NELM, the dual labor market and the historical-structural view. A model answer is at the start of the next part.",
      {ex:"Rafi, 27, from a farming district, works on building sites in a rich Gulf city. He earns about five times what he could at home. His parents borrowed to pay a recruiter, and he sends money home every month. Local citizens rarely take building-site jobs there. Workers from his country have gone to the Gulf since the 1970s, when oil wealth created demand and recruitment agencies opened.", label:"Your turn 2: Rafi (invented)"}
    ]},
    {h:"Reading a jobs table", body:[
      "**Answer to Your turn 2 (a model).** Wage-gap view: Rafi moved because he expects to earn about five times as much. NELM: his parents paid the recruiter as a family plan, and his remittances support them. Dual labor market: employers in the city need building workers, and local citizens avoid these jobs. Historical-structural: oil wealth and decades of recruitment built a link between his country and the Gulf.",
      "Researchers often test Piore’s idea with tables like the one below. If he is right, migrants should be concentrated in secondary-sector jobs.",
      "Here is an invented table for one rich city:",
      {table:[["Kind of job","Foreign-born share of workers"],["Office cleaning","41%"],["Care homes","38%"],["Building sites","29%"],["Banking","9%"],["School teaching","6%"]]},
      {h:"Your turn 3"},
      "Use the table above. In your notes, answer: (1) which two kinds of job have the highest share of foreign-born workers? (2) Does the table fit Piore’s theory? (3) What else would you want to know before you decide? The answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3.** (1) Office cleaning (41%) and care homes (38%). (2) Mostly yes: the high shares are in insecure, low-paid jobs, and the low shares in secure, well-paid ones. (3) You would want to know whether these jobs really differ in pay and security in this city. You would also want to know whether rules such as language tests or licenses keep migrants out of some jobs. A table shows where migrants work, not why."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Migrants take jobs from local workers.","Piore argued that many migrants fill jobs that local workers avoid. Effects on local workers are studied case by case (Unit 27)."],["Temporary workers always go home.","Many “temporary” workers settle, and families often join them."],["Colonial history is over and has no effect.","Old ties left shared languages, schools and routes that still guide migration."],["One of the four lenses must be the right one.","They work at different scales, and one move can show all four at once."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["dual-labour-market","segmented-labour-market","guest-worker","world-systems-theory"]}
    ]}
   ],
   try:[
    {id:"e2u10-l8-x1", after:1, type:"mcq", q:"Why, according to Piore, may some migrants accept low-status jobs that local workers avoid?", options:[
      {t:"They plan to earn and save for life back home, so they measure status by their home community.", ok:true, why:"Right. Piore’s “birds of passage” see their stay as temporary. A low-status job abroad can still raise their standing at home."},
      {t:"Migrants don’t care about status at all.", why:"Piore said they care about status, but measure it by their home community, not the host society."},
      {t:"The jobs are secure and well paid.", why:"Secondary-sector jobs are insecure and low paid. That is why local workers avoid them."},
      {t:"The law requires migrants to take these jobs.", why:"Some visa schemes are tied to certain jobs, but Piore’s argument is about status and plans, not a law."}
    ]},
    {id:"e2u10-l2-x7", after:2, type:"mcq", q:"Which is a fair criticism of **historical-structural** (world-systems) theories of migration?", options:[
      {t:"They can make migrants look like pawns of global forces.", ok:true, why:"Right. They also struggle to explain why most people in poorer regions never move. Critics say these theories are strong on structures but weak on individual choice and on variation between people and places."},
      {t:"They ignore colonial history.", why:"The opposite: colonial history is central to them."},
      {t:"They assume every migrant is a rational individual maximizing income.", why:"That assumption belongs to neoclassical theory, not historical-structural views."},
      {t:"They only study households in rural villages.", why:"That focus is closer to NELM. Historical-structural theories look at the whole world economy."}
    ]},
    {id:"e2u10-l2-x3", after:4, type:"sort", q:"Which theory does each statement come from?", buckets:["Neoclassical","NELM","Dual labor market","Historical-structural"], items:[
      {t:"People move when the expected gain beats the cost of moving.", b:0, why:"Migration as an investment in human capital, weighed up by one person: the neoclassical micro view (Sjaastad, Todaro)."},
      {t:"Workers flow to where labor is scarce until wage gaps close.", b:0, why:"The macro neoclassical picture of wages evening out between regions."},
      {t:"A family spreads risk by sending one member abroad.", b:1, why:"Risk-spreading by the household is the core of NELM (Stark and Bloom)."},
      {t:"Neighbors with remittances make a family feel poorer.", b:1, why:"Relative deprivation (Stark and Taylor) is part of NELM."},
      {t:"Employers recruit migrants for jobs local workers avoid.", b:2, why:"Demand from the secondary sector of a segmented labor market is Piore’s argument."},
      {t:"Employers hire migrants rather than raise wages all the way up.", b:2, why:"This “structural inflation” is one of Piore’s reasons why demand for migrant labor persists."},
      {t:"Colonial-era languages and routes still guide migrants.", b:3, why:"Historical links between core and periphery are central to historical-structural views."},
      {t:"Commercial farms buy up land and uproot rural workers.", b:3, why:"Capitalism spreads into the periphery and pushes out older ways of making a living. This is a world-systems argument."}
    ]},
    {id:"e2u10-l2-x5", after:4, type:"match", q:"Match each thinker to the idea they are best known for in this unit.", pairs:[
      ["Michael Todaro (with John Harris)","People move on expected income: the city wage times the chance of a job","Their models explained why rural–urban migration continues despite urban unemployment."],
      ["Oded Stark and David Bloom","The household spreads risk by placing members in different labor markets","Their 1985 article launched the new economics of labor migration."],
      ["Michael Piore","Rich economies have a permanent demand for workers in a secondary sector","*Birds of Passage* (1979) set out dual labor market theory."],
      ["Saskia Sassen","Investment and trade build links that later carry people; global cities need low-paid service workers","Her 1988 book linked capital flows and labor migration."],
      ["Larry Sjaastad","Migration is an investment in human capital, with costs and returns","His 1962 article framed moving as a cost–benefit decision over a lifetime."]
    ]},
    {id:"e2u10-l2-x6", after:4, type:"spot", q:"Tap each claim in this study note that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"NELM treats the household, not only the individual, as the unit that decides.", flag:false, why:"Accurate. That is NELM’s main move away from neoclassical theory."},
      " ",
      {t:"In NELM, the only goal of migration is to earn the highest possible wage.", flag:true, why:"Inaccurate. NELM stresses spreading risk and getting around missing credit and insurance markets, not only maximizing income."},
      " ",
      {t:"Piore argued that demand in rich economies drives much international migration.", flag:false, why:"Accurate. Dual labor market theory is a demand-side theory."},
      " ",
      {t:"Historical-structural theories see migrants mainly as free individuals making market choices.", flag:true, why:"Inaccurate. That describes neoclassical theory. Historical-structural views stress global inequality and history. Critics say these views give too little weight to individual choice."},
      " ",
      {t:"Harris and Todaro used expected income to explain why people keep moving to cities where unemployment is high.", flag:false, why:"Accurate. Expected income is the city wage times the chance of finding a job."},
      " ",
      {t:"Neoclassical theory correctly predicts that the poorest countries send the most emigrants.", flag:true, why:"Inaccurate. That is a well-known failure of simple wage-gap thinking: the poorest countries usually don’t have the highest emigration (Lesson 8)."}
    ]},
   ],
   apply:{
    intro:"Use the economic lenses on real jobs and real lives. Keep notes private unless you choose to share them.",
    tasks:[
     {t:"Who does these jobs?", how:[
       "Think about three kinds of work in your area that are often low-paid or insecure, such as cleaning, farm work, care work, delivery or construction.",
       "Do not ask anyone about their legal status or private life. Note what you already know about who usually does this work, or what you can find in a reliable public source. A national statistics office or a labor ministry report is a good example.",
       "Write whether Piore’s dual labor market idea seems to fit your area, and note the source and year of any figure you use."
     ], write:"Job 1… Job 2… Job 3… What the source says, with year… Does Piore’s idea fit?"},
     {t:"Four lenses on one move", how:[
       "Take the move you mapped in Lesson 2, or choose another. It can be your own, a family member’s who is happy to talk about it, or a character’s in a book or film.",
       "Write one sentence about it through each lens. Neoclassical: wages and expected gains. NELM: family strategy and risk. Dual labor market: what jobs were waiting. Historical-structural: wider links such as colonial history, trade or investment.",
       "Note which lens seems most useful for this move, and what none of them captures."
     ], write:"The move… Neoclassical… NELM… Dual labor market… Historical-structural… Most useful lens… What is missing…"},
    ],
    proof:"A note with two things. First, notes on who does three kinds of low-paid work in your area, with a source and year for any figure. Second, one move described through all four lenses, with what none of them captures."
   },
   read:[
    {book:"soc", where:"Chapter 10 “Global Inequality”, Section 10.3 “Theoretical Perspectives on Global Stratification”", note:"Background reading on dependency and world-systems theory, the roots of historical-structural views of migration. LibreTexts numbers it 10.4."},
    {book:"imis", where:"Chapter 7 “Labour Migration” (Laura Oso, Paweł Kaczmarczyk and Justyna Salamońska)", note:"Read it for more on labor markets and labor migration policies."}
   ]
  },

  /* ===================== LESSON 6 · Networks ===================== */
  {id:"e2u10-l3", title:"Who you know: networks, chains and migration systems", minutes:70,
   hook:{q:"In the 1980s researchers found that people from one Mexican town often worked in the same US city, and even in the same trade. What explains this best?", options:["Wages were higher in that city than anywhere else","Personal ties to earlier migrants from the same town","A government sent each town to a different city","It was chance"], answer:1, reveal:"**Personal ties.** Earlier migrants passed on news of jobs, lent money for the journey and offered a place to stay. Each move made the next one easier, so people from one town ended up in the same places. This lesson explains these networks, how migration can feed itself, its limits, and how whole regions become linked."},
   goals:[
     "Explain what migration networks are and the kinds of help they carry",
     "Describe chain migration and cumulative causation, and calculate how fast a village’s share of migrant households grows",
     "Explain the limits of network theories, and how phones, brokers and border technology change networks",
     "Explain what a migration system is, with examples from several regions"
   ],
   learn:[
    {h:"Who you know: migration networks", body:[
      {lead:"Think about moving to a city where you know nobody. Now imagine your cousin already lives there, has a spare mattress, knows which employers are hiring and can explain the bus system. The move is suddenly cheaper, safer and less frightening."},
      "That is the core of **network theory**. In their 1993 review of migration theories, Douglas Massey and colleagues described [[migration-network|migration networks]]. These are sets of personal ties of family, friendship and a shared home community. They connect migrants, former migrants and non-migrants in places of origin and destination.",
      "These ties are a kind of **[[social-capital|social capital]]**: resources that come from relationships. The French sociologist Pierre Bourdieu developed this idea. Information flows through them: where the jobs are, which recruiters to trust. So do practical help (a place to stay, a loan for the fare, help with forms) and emotional support. Each of these lowers the costs and risks of moving.",
      "Networks explain something wage-gap theories can’t. Why do migrants from one village end up concentrated in one city abroad, or even one neighborhood or trade? Massey’s team found this in Mexican communities and their migrants in the United States in the 1980s. Similar patterns link particular districts of Kerala in India with particular Gulf cities. They link villages in Senegal with towns in Italy and Spain, and islands in the Pacific with suburbs of Auckland and Sydney.",
      {h:"Your turn 1"},
      "Here is the help Lina had before and after her move. In your notes, write for each one whether it is **information**, **practical help** or **emotional support**: (1) Rosa told her which agencies were honest; (2) an uncle lent her the recruitment fee; (3) a cousin abroad sent voice messages every night in her first weeks; (4) Rosa let her share a room; (5) a friend explained how to send money home cheaply. The answer is at the start of the next part."
    ]},
    {h:"Chain migration", body:[
      "**Answer to Your turn 1.** Information: (1) and (5). Practical help: (2) and (4). Emotional support: (3). Each kind lowers a different cost: not knowing, not having money or a room, and loneliness.",
      "When each move makes the next one easier, migration forms a chain. In 1964 John and Leatrice MacDonald defined **[[chain-migration|chain migration]]**. In it, people learn of opportunities and get help with the journey through personal relationships with earlier migrants. The same contacts arrange their first housing and job.",
      {ex:"Lina found her childcare job through Rosa, a woman from the next village who had worked in the same city for five years. Rosa met her at the airport and let her share a room for her first month. A year later Lina helps her cousin get a job in a neighboring household, and recommends a trusted recruiter to Omar’s sister. One link has become a chain.", label:"Riverbend"},
      {warn:"“Chain migration” has two meanings. In research, it describes how personal ties carry migration along. In some countries’ political debates the phrase is also used for family reunification visas, often with a negative tone. When you see it, check which meaning is intended."},
    ]},
    {h:"Cumulative causation: migration that feeds itself", body:[
      "The economist Gunnar Myrdal (1957) used the term **cumulative causation** for processes that reinforce themselves. Douglas Massey (1990) applied it to migration. In his account, each act of migration changes the social context in which later migration decisions are made. Usually the change makes further migration more likely. This is **[[cumulative-causation|cumulative causation]]**.",
      {fig:'<svg viewBox="0 0 340 384"><rect class="d-sage" x="10" y="36" width="96" height="56" rx="8" stroke-width="2"/><text x="58" y="69" text-anchor="middle">Riverbend</text><rect class="d-lup" x="234" y="36" width="96" height="56" rx="8" stroke-width="2"/><text class="s" x="170" y="22" text-anchor="middle">1. One pioneer moves</text><path class="d-ink" d="M106 64L274 64" fill="none" stroke-width="1.5"/><circle class="d-inkf" cx="282" cy="64" r="7"/><rect class="d-sage" x="10" y="148" width="96" height="56" rx="8" stroke-width="2"/><text x="58" y="181" text-anchor="middle">Riverbend</text><rect class="d-lup" x="234" y="148" width="96" height="56" rx="8" stroke-width="2"/><text class="s" x="170" y="134" text-anchor="middle">2. Relatives and friends follow</text><path class="d-ink" d="M106 176L256 162M106 176L302 162M106 176L256 190M106 176L302 190" fill="none" stroke-width="1.5"/><circle class="d-inkf" cx="262" cy="162" r="6"/><circle class="d-inkf" cx="308" cy="162" r="6"/><circle class="d-inkf" cx="262" cy="190" r="6"/><circle class="d-inkf" cx="308" cy="190" r="6"/><rect class="d-sage" x="10" y="260" width="96" height="72" rx="8" stroke-width="2"/><text x="58" y="301" text-anchor="middle">Riverbend</text><rect class="d-lup" x="234" y="260" width="96" height="72" rx="8" stroke-width="2"/><text class="s" x="170" y="246" text-anchor="middle">3. A network forms</text><path class="d-ink" d="M106 296L250 274M106 296L276 274M106 296L302 274M106 296L250 296M106 296L276 296M106 296L302 296M106 296L250 318M106 296L276 318M106 296L302 318" fill="none" stroke-width="1.2"/><circle class="d-inkf" cx="254" cy="274" r="5"/><circle class="d-inkf" cx="280" cy="274" r="5"/><circle class="d-inkf" cx="306" cy="274" r="5"/><circle class="d-inkf" cx="254" cy="296" r="5"/><circle class="d-inkf" cx="280" cy="296" r="5"/><circle class="d-inkf" cx="306" cy="296" r="5"/><circle class="d-inkf" cx="254" cy="318" r="5"/><circle class="d-inkf" cx="280" cy="318" r="5"/><circle class="d-inkf" cx="306" cy="318" r="5"/><text class="s" x="170" y="356" text-anchor="middle">Along each tie: news, loans, jobs, housing</text><text class="s" x="170" y="374" text-anchor="middle">Each tie lowers the cost for the next mover</text></svg>', alt:"Three rows, each with a Riverbend box on the left and a city box on the right. Row 1: one pioneer moves, a single line to one dot. Row 2: relatives and friends follow, four lines to four dots. Row 3: a network forms, nine lines to nine dots. Notes at the bottom: along each tie flow news, loans, jobs and housing; each tie lowers the cost for the next mover.", cap:"Network growth: each migrant makes the next move cheaper and safer, so flows can grow faster than wage gaps alone would predict."},
    ]},
    {h:"How migration feeds itself", body:[
      "Massey and colleagues described several ways this happens:",
      {list:[
        "**Networks grow**: every new migrant gives more people at home a contact abroad.",
        "**Relative deprivation spreads**: houses built with remittances make families without migrants feel poorer (Lesson 4).",
        "**A [[culture-of-migration|culture of migration]]**: in some communities, going abroad becomes a normal step into adult life, and staying can seem like a failure.",
        "**Land and farming change**: migrants may buy land but farm it less, or switch to machines, which reduces local jobs.",
        "**Jobs get labeled**: at the destination, some jobs become known as “migrant jobs”. So local workers avoid them and demand for migrants grows."
      ]},
      "But migration doesn’t grow for ever. Elizabeth Fussell and Douglas Massey (2004) found that cumulative causation was much weaker in large Mexican cities than in rural towns. The reason, they found, was that city people had other networks and options. Hein de Haas (2010) argued that network theories explain why migration continues but not why it slows or stops. Networks can also exclude: established migrants may act as gatekeepers, charge newcomers, or decide that their community abroad is “full”.",
      {h:"Your turn 2"},
      "In an invented village, 40 of 200 households had a member working abroad in 2010. In 2025, 90 of 210 households did. In your notes, work out the share in each year, rounded to one decimal place. Then write one sentence: which mechanism of cumulative causation could explain the change? The answer is at the start of the next part.",
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=40/200*100` and tap **Enter**. In A2 type `=90/210*100`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Phones, brokers and border technology", body:[
      "**Answer to Your turn 2.** 2010: 40 ÷ 200 × 100 = **20%**. 2025: 90 ÷ 210 × 100 = **42.9%**. More than twice as many households now have a migrant. Network growth fits: each migrant gives more people at home a contact abroad. Relative deprivation could also play a part.",
      "Networks today run through phones. News of jobs, photos of rooms, warnings about bad employers and money transfers now travel through messaging apps, social media groups and money-transfer apps. This makes information faster and cheaper. It also spreads rumors and false job offers faster.",
      "Researchers also look beyond family and friends. Recruiters, brokers, travel agents, lawyers, transport companies and online platforms all help people move, and many charge for it. Xiang Biao and Johan Lindquist (2014) called this whole set of people, firms, rules and technology **[[migration-infrastructure|migration infrastructure]]**. It can replace a family network, or take advantage of people who don’t have one.",
      "States use technology too. Many countries take fingerprints and photos at the border and run online visa systems. The European Union’s Entry/Exit System began in October 2025 and was fully running in April 2026; it records the fingerprints and facial images of most non-EU travelers. Some governments also use computer programs to sort visa applications by risk. Supporters say these tools make checks faster and more secure. Critics worry about mistakes, privacy, and whether automated scoring treats some groups unfairly. Researchers are still studying how these tools change who can move.",
      {h:"Your turn 3"},
      "Here are three invented messages from a migrants’ group chat. In your notes, write for each one: what is the claim, and what evidence does it give? Which one would you trust most, and why? The answer is at the start of the next part.",
      {ex:"Message 1: “Agency Star guarantees a factory job in two weeks! Pay the 5,000 fee now, places are limited!!”\n\nMessage 2: “I worked for Green Farm for two seasons. They paid on time. Here is the labor ministry page that lists them as a licensed employer.”\n\nMessage 3: “Everyone says the new visa is easy now.”", label:"Your turn 3: three messages"}
    ]},
    {h:"Migration systems", body:[
      "**Answer to Your turn 3.** Message 1 claims a guaranteed job but gives no evidence, and the pressure to pay fast is a common warning sign of fraud. Message 2 gives the writer’s own experience and an official page you can check: trust this one most. Message 3 is a rumor (“everyone says”) with no source. Networks carry both good and bad information.",
      "Zoom out from one village to whole regions and you get **[[migration-system|migration systems]]**. The Nigerian geographer **Akin Mabogunje** (1970) studied rural–urban migration in Africa as a system. In his model, villages and cities are linked by people and also by flows of money, goods, information and ideas, with **feedback**. News from city migrants shapes who leaves next.",
      "Later researchers applied the idea to groups of countries tied together by migration, trade, history and politics. An example is Mary Kritz, Lin Lean Lim and Hania Zlotnik’s *International Migration Systems* (1992). Examples include:",
      {list:[
        "**The Gulf and South and Southeast Asia**: workers from India, Nepal, Bangladesh, Pakistan, Sri Lanka and the Philippines, and money that flows back.",
        "**Southern Africa**: a long history of workers from Lesotho, Mozambique, Malawi and other places who go to the mines and farms of South Africa.",
        "**West Africa**: dense movement between neighboring countries, much of it seasonal or [[circular-migration|circular]].",
        "**North and Central America**: Mexico, Central America and the United States.",
        "**The Pacific**: Pacific Island countries are linked with New Zealand and Australia through family, church, work schemes and visas."
      ]},
      "The systems idea reminds you that migration is never one-way traffic. It also connects with policy: states shape systems with visas, recruitment deals and free-movement zones (Unit 26).",
      "Critics such as Oliver Bakewell, Hein de Haas and Agnieszka Kubal (2012) say systems theory is better at describing systems that already exist than at explaining how they begin. They add that it overlooks the pioneer migrants who open new routes.",
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Once migration starts, it grows for ever.","Cumulative causation can weaken, especially where people have other options. Networks can also leave some people out."],["Networks only matter for [[irregular-migration|irregular migration]].","Networks matter for every kind of move, from students and nurses to seasonal workers and family migrants."],["Information in a network is always reliable.","Networks pass on rumors and false offers as well as good advice. Check claims against an official source."],["“Chain migration” always means family visas.","In research it means migration carried along by personal ties. Check which meaning a writer uses."]]}
    ]},
    {h:"Key terms (1 of 2)", body:[
      {terms:["migration-network","social-capital","chain-migration","cumulative-causation"]}
    ]},
    {h:"Key terms (2 of 2)", body:[
      {terms:["culture-of-migration","migration-infrastructure","migration-system"]}
    ]}
   ],
   try:[
    {id:"e2u10-l3-x9", after:1, type:"sort", q:"What kind of help does each network tie give?", buckets:["Information","Practical help","Emotional support"], items:[
      {t:"A cousin explains which employers pay on time.", b:0, why:"Knowing which employers to trust is information."},
      {t:"A friend shares the address of a cheap, safe hostel.", b:0, why:"Passing on where to stay is information."},
      {t:"An aunt lends money for the bus fare and the first month’s rent.", b:1, why:"Money for the journey is practical help."},
      {t:"An old neighbor gives a newcomer a mattress in his room.", b:1, why:"A place to sleep is practical help."},
      {t:"A sister calls every Sunday in the lonely first months.", b:2, why:"Regular calls that ease loneliness are emotional support."}
    ]},
    {id:"e2u10-l3-x1", after:0, type:"mcq", q:"Two villages are equally poor and equally far from the same city. Village A has 40 former residents working there; village B has none. What does network theory predict?", options:[
      {t:"More people will move from village A, because contacts lower the costs and risks of moving.", ok:true, why:"Right. Contacts provide information, housing and job leads, so the next move is cheaper and safer."},
      {t:"Equal numbers will move from both, because wages are the same.", why:"That is what a pure wage-gap view might predict. Network theory says who you know changes the costs and risks."},
      {t:"More people will move from village B, because it has more people left to go.", why:"Network theory predicts the opposite: lacking contacts makes moving harder."},
      {t:"Nobody will move from village A, because the city is already full of its people.", why:"Networks can sometimes become full. But the basic prediction is that existing ties make further moves more likely."}
    ]},
    {id:"e2u10-l3-x2", after:3, type:"order", q:"Put these steps of **cumulative causation** in Riverbend in a typical order.", items:[
      {t:"A few pioneers leave for jobs in one city abroad.", why:"Someone has to go first, usually facing high costs and risks without contacts."},
      {t:"They send money and news home, and help the next people find work and housing.", why:"Remittances and information flow back along the new ties."},
      {t:"Moving becomes cheaper and less risky, so relatives and friends follow.", why:"The network lowers the cost for each new migrant."},
      {t:"As more families receive remittances, those without a migrant feel poorer by comparison and send someone too.", why:"Relative deprivation spreads the motive through the village."},
      {t:"Going abroad becomes a normal step into adult life in Riverbend.", why:"A culture of migration develops once many people have gone; it comes late in the process."}
    ]},
    {id:"e2u10-l3-x5", after:3, type:"mcq", q:"What did Fussell and Massey (2004) find about cumulative causation in Mexico?", options:[
      {t:"It was weaker in big cities than in rural towns.", ok:true, why:"Right. City people had other networks and options. Their study showed limits to cumulative causation: in urban areas, migration networks mattered less."},
      {t:"It worked equally strongly in cities and rural towns.", why:"Their finding was precisely that it didn’t: it was weaker in large urban areas."},
      {t:"It only applied to refugees.", why:"Their study was about labor migration from Mexican communities, not refugees."},
      {t:"Networks had no effect anywhere.", why:"Networks mattered, especially in rural towns. The finding was about where their effect weakened."}
    ]},
    {id:"e2u10-l3-x10", after:4, type:"mcq", q:"What do Xiang and Lindquist mean by **migration infrastructure**?", options:[
      {t:"The people, firms, rules and technology that help people move", ok:true, why:"Right. It goes beyond family and friends to recruiters, brokers, transport firms, lawyers, online platforms and state rules."},
      {t:"Roads, bridges and border crossings built especially for migrants to use", why:"Roads can play a part, but the term covers people, firms, rules and technology as well as buildings."},
      {t:"A migrant’s family ties", why:"Family ties are the migration network. Infrastructure is the wider set of people, firms, rules and technology."},
      {t:"A UN agency for migration", why:"It isn’t an organization. It is a way of describing everything that makes moving possible."}
    ]},
   ],
   apply:{
    intro:"Look for the networks behind moves. Keep notes private unless you choose to share them, and never ask anyone about their legal status.",
    tasks:[
     {t:"Draw a network", how:[
       "Pick one move you know about (your own, a family member’s who is happy to talk about it, or a character’s in a book or film).",
       "Draw the person in the middle and the people who helped them: with information, money, housing, a job or emotional support. Draw a line for each tie.",
       "Note which tie mattered most, and whether that person later helped someone else move."
     ], write:"The move… Who helped, and how… The most important tie… Did the chain continue?"},
     {t:"Spot a migration system", how:[
       "Choose a pair or group of places linked by migration (for example, using the examples in this lesson, or a corridor you read about).",
       "List four kinds of flow between them besides people: money, goods, ideas, media, visas, flights, religious or sports ties.",
       "Note one source you used and its date."
     ], write:"The places… Flow 1… 2… 3… 4… Source and date…"},
    ],
    proof:"A note with two things. First, a drawn network of the ties behind one move. Second, a list of four flows besides people that link places in one migration system, with a dated source."
   },
   read:[
    {book:"imis", where:"Chapter 4 “Migration Infrastructures: How Do People Migrate?” (Düvell and Preiss)", note:"Read it for how networks, brokers, transport and technology make migration possible."}
   ]
  },
  /* ===================== LESSON 7 · Aspirations and capabilities ===================== */
  {id:"e2u10-l9", title:"Wanting and being able: aspirations and capabilities", minutes:75,
   hook:{q:"In Gallup’s 2023 world survey, about 16% of adults said they would like to move to another country permanently if they could. That is over 900 million people. Roughly how many international migrants are there in total (UN DESA, mid-2024), counting children and people who moved long ago?", options:["About 30 million","About 304 million","About 900 million","About 2 billion"], answer:1, reveal:"**About 304 million**, or 3.7% of the world’s people (UN DESA, International Migrant Stock 2024). The 900 million figure is Gallup World Poll’s estimate from its 2023 surveys (published 2024). The comparison is rough: a wish to move today against everyone already living abroad. But the point is clear: far more people wish to move than actually do. Lesson 6 showed that who you know matters. This lesson looks at the gap between what people want and what they are able to do."},
   goals:[
     "Explain de Haas’s aspirations–capabilities framework",
     "Place people in its four types of mobility and immobility",
     "Calculate the gap between wanting to move and moving, and say why surveys of wishes need care",
     "Explain why staying is as important to explain as moving"
   ],
   learn:[
    {h:"Wanting and being able", body:[
      "Why do hundreds of millions of adults say they would like to move abroad while far fewer do? The sociologist **Hein de Haas** offers a framework that puts two things at the center. He sets out his view in “A theory of migration: the aspirations-capabilities framework” (*Comparative Migration Studies*, 2021). He argues that human mobility is best understood as people’s **capability (freedom) to choose where to live, including the option to stay**.",
      {list:[
        "**Migration aspirations** depend on people’s general life aspirations (what they want from life) and on what they believe they could find elsewhere. Education, media and the stories of migrants all shape these.",
        "**Migration capabilities** depend on two kinds of freedom, an idea from the philosopher Isaiah Berlin. **Negative liberty** is freedom *from* obstacles such as visa rules or exit bans. **Positive liberty** is the ability *to* act: money, skills, health, contacts and documents. Take Omar. A visa rule that stops him is a lack of negative liberty. Having no money is a lack of positive liberty."
      ]},
      "The idea of capability comes from the economist **Amartya Sen**. He defined development as expanding people’s freedom to live the lives they have reason to value. De Haas applies this to mobility. Combining high or low aspirations with high or low capabilities gives four types. The next part shows all four. First, here are two of them in Riverbend.",
      {ex:"Two cousins in Riverbend both dream of working abroad. Lina has finished school, has a contact abroad and can borrow the fee: her aspirations and her capabilities are both high. Omar has the same dream, but no passport, no savings and no contacts: high aspirations, low capabilities. The same wish leads to different outcomes.", label:"Riverbend: same wish, different means"}
    ]},
    {h:"Four types of mobility and immobility", body:[
      {fig:'<svg viewBox="0 0 340 330"><text x="88" y="22" text-anchor="middle">Low capabilities</text><text x="252" y="22" text-anchor="middle">High capabilities</text><text class="s" x="170" y="44" text-anchor="middle">HIGH aspirations to move</text><rect class="d-rose" x="10" y="52" width="156" height="96" rx="10" stroke-width="2"/><text x="88" y="86" text-anchor="middle">Involuntary</text><text x="88" y="104" text-anchor="middle">immobility</text><text class="s" x="88" y="126" text-anchor="middle">(feeling trapped)</text><rect class="d-sage" x="174" y="52" width="156" height="96" rx="10" stroke-width="2"/><text x="252" y="86" text-anchor="middle">Voluntary</text><text x="252" y="104" text-anchor="middle">mobility</text><text class="s" x="252" y="126" text-anchor="middle">(most migration)</text><text class="s" x="170" y="172" text-anchor="middle">LOW aspirations to move</text><rect class="d-panel" x="10" y="180" width="156" height="110" rx="10" stroke-width="2"/><text x="88" y="218" text-anchor="middle">Acquiescent</text><text x="88" y="236" text-anchor="middle">immobility</text><text class="s" x="88" y="260" text-anchor="middle">(not able, not wanting)</text><rect class="d-lup" x="174" y="180" width="156" height="110" rx="10" stroke-width="2"/><text x="252" y="210" text-anchor="middle">Voluntary</text><text x="252" y="228" text-anchor="middle">immobility, and</text><text class="s" x="252" y="252" text-anchor="middle">involuntary mobility</text><text class="s" x="252" y="270" text-anchor="middle">(e.g. refugees)</text><text class="s" x="170" y="316" text-anchor="middle">After de Haas (2021), Table 1</text></svg>', alt:"A two by two grid. Columns: low capabilities and high capabilities. Rows: high and low aspirations to move. High aspirations with low capabilities: involuntary immobility, which means feeling trapped. High aspirations with high capabilities: voluntary mobility, which is most migration. Low aspirations with low capabilities: acquiescent immobility, which means not able and not wanting. Low aspirations with high capabilities: voluntary immobility, and also involuntary mobility such as refugees.", cap:"De Haas’s four types. Refugees are in the bottom-right cell: they had no real option to remain, so they moved without wanting to. “High capabilities” here only means that they did manage to move."},
      {list:[
        "**Voluntary mobility**: people who want to move and can. Most migration fits here.",
        "**[[involuntary-immobility|Involuntary immobility]]**: people who want to move but can’t. Jørgen Carling (2002) coined the term from research in Cape Verde. There, many young people wished to emigrate but couldn’t get visas or money.",
        "**Acquiescent immobility**: people who neither want to move nor could (a term from Kerilyn Schewel).",
        "**Voluntary immobility**: people who could move but choose to stay. De Haas puts **involuntary mobility** in the same cell. Refugees and others forced to leave had no real option to remain, though they didn’t aspire to move."
      ]},
      "Why are refugees in the “high capabilities” column? Only in a narrow sense: they did manage to leave. Many refugees lose money, papers and contacts as they flee, so this placement is a simplification. What puts them in this cell is that the move wasn’t chosen.",
      {h:"Your turn 1"},
      "Place each invented person in one of the four cells. In your notes, write the cell and a few words on why. (1) Ana, a nurse with an offer abroad, decides to stay near her parents. (2) Tomás wants to study abroad but can’t afford the fees. (3) Mei wants to join her brother abroad, and her visa is approved. (4) An old fisherman has never wanted to leave his island and has no money to do so. The answer is at the start of the next part."
    ]},
    {h:"Staying is part of the story", body:[
      "**Answer to Your turn 1.** (1) Ana: voluntary immobility (able, chooses to stay). (2) Tomás: involuntary immobility (wants to, can’t). (3) Mei: voluntary mobility (wants to, can). (4) The fisherman: acquiescent immobility (neither wants to nor could).",
      "The framework’s biggest lesson is that **staying needs explaining too**. Most people never migrate across a border, and many who could choose not to. Earlier theories often treated staying as the normal case and moving as the puzzle. De Haas treats both as outcomes of the same aspirations and capabilities.",
      "It also explains a pattern you will meet in Lesson 8: development often **increases** migration at first. That is because education, roads and incomes raise both what people aspire to and what they are able to do.",
      {ex:"**Lina** wanted to move and had a contact and a loan: voluntary mobility. **Omar** wants to leave but has no money, no passport and no contacts: involuntary immobility. **Nadia** could move in with Sami in the city, and chooses to stay: voluntary immobility. An old farmer up the valley has never thought of leaving and couldn’t afford to: acquiescent immobility. If a flood forced families out of their homes, their move would be involuntary mobility.", label:"Riverbend through the aspirations–capabilities lens"},
      "Critics of the framework say aspirations are hard to measure, because people tell surveys different things at different times. They add that the four boxes can hide degrees of choice: many moves are partly chosen and partly forced. De Haas himself treats the categories as a way to think, not a rigid classification.",
      {key:"Migration happens when people both **want** to move and **are able** to. Change either one and you change who moves and who stays."},
    ]},
    {h:"Wishes and moves in numbers", body:[
      "Surveys are one way to study aspirations. Gallup’s world surveys ask adults whether they would like to move to another country permanently if they could. Researchers compare such answers with what people actually do later.",
      "Two cautions. First, a wish in a survey is not a plan: people answer differently on different days, and few have taken any step toward moving. Jørgen Carling and Kerilyn Schewel (2018) discuss how to measure aspirations more carefully, for example by asking about plans and preparations as well as wishes. Second, the people who moved later are a smaller group than those who wished, so you must divide by the right number.",
      {ex:"An invented survey asked 1,000 adults in 2020. 250 said they would like to move abroad. By 2025, 30 of those 250 had moved.\n\nShare who wished to move: 250 ÷ 1,000 × 100 = 25%\nShare of the wishers who moved: 30 ÷ 250 × 100 = 12%\n\nMost people who wanted to move had not moved five years later.", label:"Worked example: wishes and moves (invented numbers)", mono:true},
      {h:"Your turn 2"},
      "Another invented survey asked 2,000 adults. 380 said they would like to move abroad. Five years later, 46 of those 380 had moved. In your notes, work out (a) the share who wished to move and (b) the share of the wishers who moved. Round to one decimal place. Then write one sentence on what could explain the gap. The answer is at the start of the next part.",
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=380/2000*100` and tap **Enter**. In A2 type `=46/380*100`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Two views of Omar", body:[
      "**Answer to Your turn 2.** (a) 380 ÷ 2,000 × 100 = **19%**. (b) 46 ÷ 380 × 100 = **12.1%**. Most people who wished to move had not moved. Many may lack capabilities (money, documents, visas, contacts). Others may have changed their minds, or never had a firm plan.",
      "The aspirations–capabilities framework and the push–pull model look at the same people in different ways. Comparing them is a good test of what each one adds.",
      {h:"Your turn 3"},
      "Omar wants to leave Riverbend but has no money, passport or contacts. In your notes, write 3–5 sentences comparing how the push–pull model and the aspirations–capabilities framework explain why he hasn’t moved. Checklist: (1) what push–pull would list; (2) what it struggles to explain; (3) which cell de Haas would put him in; (4) what could change his situation. A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** Push–pull would list his reasons: poor harvests at home and jobs abroad. It struggles to explain why, with the same pushes and pulls, Lina left and Omar didn’t. De Haas would put Omar in involuntary immobility: high aspirations, low capabilities. A loan, a passport, a contact abroad or a recruitment scheme could raise his capabilities and change the outcome."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["People who stay are those who lack initiative.","Many stay by choice; others want to move but can’t. Both are “immobility”, for very different reasons."],["Aspirations are the same as push factors.","Aspirations are what people want from life and believe they could find elsewhere. They rise with education and information, not only with hardship."],["Everyone who tells a survey they want to move will move.","A wish isn’t a plan. Most people who say they want to move haven’t moved years later."],["Refugees chose to move, like other migrants.","De Haas calls their move involuntary mobility: they had no real option to stay."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["aspirations-capabilities","involuntary-immobility"]}
    ]}
   ],
   try:[
    {id:"e2u10-l3-x3", after:1, type:"sort", q:"Sort each person into de Haas’s types of mobility and immobility.", buckets:["Voluntary mobility","Involuntary immobility","Voluntary immobility","Acquiescent immobility"], items:[
      {t:"Cheska wins a scholarship and chooses to study abroad.", b:0, why:"She wants to move and is able to: voluntary mobility."},
      {t:"Lina wanted work abroad, had the means, and went.", b:0, why:"High aspirations and high capabilities: voluntary mobility."},
      {t:"Omar wants to work abroad but can’t pay the fees.", b:1, why:"He wants to move but can’t: involuntary immobility (Carling’s term)."},
      {t:"A young woman longs to join her sister abroad but has no passport.", b:1, why:"High aspirations, low capabilities: involuntary immobility."},
      {t:"Nadia could join her son in the city but prefers Riverbend.", b:2, why:"She is able to move and chooses not to: voluntary immobility."},
      {t:"A doctor with a job offer abroad chooses to stay home.", b:2, why:"High capabilities, low aspirations: voluntary immobility."},
      {t:"An old farmer has never wanted to leave, and couldn’t afford to.", b:3, why:"Low aspirations and low capabilities: acquiescent immobility (Schewel’s term)."},
      {t:"A man has never thought of moving, and has no money.", b:3, why:"Neither wanting nor able to move: acquiescent immobility."}
    ]},
    {id:"e2u10-l3-x6", after:1, type:"mcq", q:"In de Haas’s framework, why does he place refugees in the same cell as people who choose to stay (low aspirations, high capabilities)?", options:[
      {t:"Because they didn’t want to move but had to.", ok:true, why:"Right. Refugees did not aspire to move but had no real option to remain, so they moved involuntarily. De Haas calls this involuntary mobility: the person moved, but not because they wanted to. They count as “high capability” only in the narrow sense that they did manage to leave; the grid simplifies here."},
      {t:"Because refugees don’t really need protection.", why:"Nothing in the framework says that. It only describes the mix of aspiration and capability, and stresses that refugees were forced."},
      {t:"Because refugees are usually rich.", why:"The framework isn’t about wealth. Refugees come from every income group; the point is that they had no option to stay."},
      {t:"Because all migrants are voluntary.", why:"The framework explicitly includes involuntary mobility and involuntary immobility."}
    ]},
    {id:"e2u10-l3-x4", after:2, type:"match", q:"Match each concept to the example that shows it best.", pairs:[
      ["Chain migration","Lina’s first job and room abroad were arranged by Rosa, who came from the next village","Housing and work arranged through personal ties with an earlier migrant."],
      ["Cumulative causation","After many leave, going abroad becomes a normal step into adulthood in the village","Each act of migration changes the context so that more migration follows."],
      ["Migration system","Workers, money, goods and news flow back and forth between South Asia and the Gulf","A set of places linked by flows of people and much else, with feedback."],
      ["Involuntary immobility","A young man wants to emigrate but can’t get a visa or raise the fare","Wanting to move but lacking the capability to do so."],
      ["Relative deprivation","A family sends a son abroad after neighbors build houses with remittances","Feeling poorer compared with others, not poorer in absolute terms."]
    ]},
    {id:"e2u10-l3-x7", after:2, type:"spot", q:"Tap each claim in this summary that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Migration networks are ties of family, friendship and community that link migrants and non-migrants.", flag:false, why:"Accurate. This follows Massey and colleagues’ 1993 description."},
      " ",
      {t:"Networks lower the costs and risks of moving.", flag:false, why:"Accurate. They provide information, housing, job leads and loans."},
      " ",
      {t:"Once a network exists, migration from that place always keeps growing.", flag:true, why:"Misleading. Research shows cumulative causation can weaken (for example in big cities), networks can exclude, and flows slow or stop."},
      " De Haas argues that ",
      {t:"staying is the normal case and needs no explanation.", flag:true, why:"Inaccurate. De Haas argues that staying needs explaining just as much as moving: both come from aspirations and capabilities."},
      " ",
      {t:"Mabogunje studied rural–urban migration in Africa as a system with feedback.", flag:false, why:"Accurate. His 1970 article is a founding text of migration systems theory."},
      " ",
      {t:"Carling’s term “involuntary immobility” describes people who want to move but cannot.", flag:false, why:"Accurate. Carling (2002) developed it from research in Cape Verde."}
    ]},
    {id:"e2u10-l3-x8", after:2, type:"explain", q:"In one village, Omar wants to leave but has no money, passport or contacts. Nadia, in the same village, could easily move in with her son in the city but chooses to stay. Explain both cases using de Haas’s aspirations–capabilities framework. Also explain why the framework says staying needs explaining too.", size:"4–5 sentences", model:"De Haas argues that migration happens when people both want to move (aspirations) and are able to (capabilities). Capabilities depend on freedom from obstacles, such as visa rules, and on the ability to act: money, skills, contacts and documents. Omar has the aspiration but not the capabilities, so he is in involuntary immobility, a term from Jørgen Carling. Nadia has the capabilities but not the aspiration, so she shows voluntary immobility. Earlier theories often treated staying as the default. But most people never migrate across a border, so explaining who stays, and why, is part of explaining migration.", points:["Defines aspirations and capabilities", "Places Omar in involuntary immobility and explains why", "Places Nadia in voluntary immobility and explains why", "Explains why staying needs explaining too"]},
   ],
   apply:{
    intro:"Look at staying as well as moving. Keep notes private unless you choose to share them, and never ask anyone about their legal status.",
    tasks:[
     {t:"Place people in de Haas’s grid", how:[
       "Think of four people you know of (real people, described only in general terms, or characters from fiction).",
       "For each, ask: do they want to move? Are they able to? Place each one in a cell of the grid.",
       "Note one case that doesn’t fit neatly, and why."
     ], write:"Person 1… cell… Person 2… cell… Person 3… cell… Person 4… cell… The case that doesn’t fit…"},
     {t:"Ask someone who stayed", how:[
       "Find one person who could have moved away from their hometown or country but stayed, and who is happy to talk about it. Ask only what they are comfortable sharing; they can skip any question. You can come back to this task after the conversation.",
       "Ask two questions: “Did you ever want to move away?” and “What made it possible or impossible?”",
       "Place their answer in de Haas’s grid, and note anything the grid misses."
     ], write:"Who (described in general terms)… Did they want to move?… Could they?… Cell in the grid… What the grid misses…"}
    ],
    proof:"A note with two things. First, four people placed in the aspirations–capabilities grid, with one awkward case explained. Second, one conversation with someone who stayed, placed in the grid."
   },
   read:[
    {book:"imis", where:"Chapter 3 “Migration Drivers: Why Do People Migrate?” (Mathias Czaika and Constantin Reinprecht)", note:"Read its discussion of aspirations, capabilities and drivers after this lesson."}
   ]
  },
  /* ===================== LESSON 8 · Development and the migration hump ===================== */
  {id:"e2u10-l4", title:"Development and the migration hump", minutes:60,
   hook:{q:"Compare countries at different income levels today. Which group tends to have the largest share of its people living abroad?", options:["The poorest countries","Middle-income countries","The richest countries","There is no pattern at all"], answer:1, reveal:"**Middle-income countries.** Across countries, emigration is usually highest not in the poorest places but in those at middle levels of income. It is lower again in the richest. Researchers call this shape the **migration hump**. Moving costs money and needs education and contacts, which the poorest often lack. This lesson explains the idea and the evidence. It also covers a live debate about what the pattern means for any one country over time."},
   goals:[
     "Describe Zelinsky’s mobility transition and how it links to the demographic transition",
     "Explain the migration hump and the reasons behind it",
     "Calculate emigrant shares and read a hump pattern in a small table",
     "Tell evidence that compares countries from evidence that follows countries over time"
   ],
   learn:[
    {h:"A puzzle: does development reduce migration?", body:[
      {lead:"Many people assume that if poorer countries became richer, fewer of their people would leave. It sounds like common sense. Migration research suggests the story is more complicated."},
      "Think about what moving abroad requires. You need money for the journey and the fees, a passport, perhaps a visa, and some education. You need information about where to go, and often a contact who is already there. The poorest households and countries are least likely to have these. As incomes, schooling and roads improve, more people gain the **capability** to move, and often the **aspiration** too (Lesson 7).",
      "So development can increase migration before it reduces it. This lesson looks at two ideas that describe that pattern: Zelinsky’s mobility transition and the migration hump. It also looks at the evidence and the arguments about them.",
    ]},
    {h:"Zelinsky’s mobility transition (1971)", body:[
      "The geographer **Wilbur Zelinsky** proposed “The Hypothesis of the Mobility Transition” in the *Geographical Review* in 1971. He linked changes in mobility to the [[demographic-transition|demographic transition]] you met in Unit 4 of the Social Science Primers. As societies modernize, the kinds of movement change in a regular sequence. This is the **[[mobility-transition|mobility transition]]**.",
      {table:[["Phase","What happens to mobility"],["I. Pre-modern traditional society","Little permanent migration; mostly local movement for farming, trade or religion"],["II. Early transitional society","Large moves from countryside to cities, to farming frontiers, and abroad"],["III. Late transitional society","Rural–urban migration and emigration slow down; short, repeated trips grow"],["IV. Advanced society","Most moves are between and within cities; immigrants arrive to fill jobs; lots of circulation"],["V. Future “super-advanced” society","Better communication may replace some trips; most moves are between cities"]]},
      "The model fits the history of countries such as those of western Europe in the 19th and 20th centuries reasonably well. There was mass emigration during industrialization, then immigration later. Several countries went from sending many emigrants to receiving many immigrants within a few decades. Examples are Italy, Spain, Ireland and the Republic of Korea.",
      "Like the demographic transition, it is a broad pattern, not a fixed law. Critics say it is based mainly on European history and suggests every country follows one path. They add that it says little about forced migration or about how policies shape each phase.",
      {h:"Your turn 1"},
      "Here are four invented facts about Country K at different times. In your notes, write which phase of Zelinsky’s transition each one fits best. (1) Huge numbers leave farms for new factory towns, and many sail abroad. (2) Most people live and die near the village where they were born. (3) Most moves are between cities, and employers recruit workers from abroad. (4) Moves from the countryside slow down, and short work trips become common. The answer is at the start of the next part."
    ]},
    {h:"The migration hump", body:[
      "**Answer to Your turn 1.** (1) Phase II, early transitional. (2) Phase I, pre-modern. (3) Phase IV, advanced. (4) Phase III, late transitional.",
      "In the 1990s the economist **Philip Martin** studied how freer trade between Mexico and the United States might affect migration. He used the term **[[migration-hump|migration hump]]**. By this he meant that development and trade could increase emigration in the short run, before reducing it in the long run.",
      {fig:'<svg viewBox="0 0 340 310"><defs><marker id="e2u10-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><path class="d-ink" d="M40 236L40 40" fill="none" stroke-width="2" marker-end="url(#e2u10-l4-a)"/><path class="d-ink" d="M40 236L326 236" fill="none" stroke-width="2" marker-end="url(#e2u10-l4-a)"/><text x="48" y="34">Emigration</text><text x="183" y="258" text-anchor="middle">Income per person</text><path class="d-rose" d="M48 226C110 218 140 76 182 76C224 76 254 176 318 204" fill="none" stroke-width="3"/><circle class="d-inkf" cx="182" cy="76" r="5"/><text x="182" y="62" text-anchor="middle">Middle income: peak</text><text class="s" x="52" y="176">Poorest: few</text><text class="s" x="52" y="192">can afford to go</text><text class="s" x="322" y="158" text-anchor="end">Richer: fewer</text><text class="s" x="322" y="174" text-anchor="end">leave, more arrive</text><text class="s" x="170" y="284" text-anchor="middle">A pattern across countries; what happens</text><text class="s" x="170" y="300" text-anchor="middle">inside one country over time is debated</text></svg>', alt:"A graph with emigration on the vertical axis and income per person on the horizontal axis. A curve starts low on the left (poorest: few can afford to go). It rises to a peak in the middle (middle income). It falls on the right (richer: fewer leave, more arrive). A note says this is a pattern across countries. What happens inside one country over time is debated.", cap:"The migration hump: emigration tends to be highest at middle incomes."},
      "The evidence for the hump comes mostly from comparing countries. The economist **Michael Clemens** has studied it in detail. In a 2020 paper, “The Emigration Life Cycle”, he found that emigration tends to rise as income per person grows in poor countries. It tends to slow after roughly US$5,000 a year and to fall after roughly US$10,000. These figures use [[purchasing-power-parity|purchasing power parity]] (PPP): dollars adjusted for what money can buy in each country. He reported the same pattern in historical data from before 1914, at lower income levels.",
      "Why the hump? Researchers point to several things that change together as poorer countries develop:",
      {list:[
        "**Capabilities rise**: more households can afford the journey and fees.",
        "**Aspirations rise**: education, media and links abroad widen what people hope for and know about.",
        "**Demography**: first fewer children die, and later fewer babies are born. This creates a large generation of young adults, the age group most likely to move.",
        "**Structural change**: as farming modernizes, fewer workers are needed on the land, and many move to cities or abroad.",
        "**Later, the gap narrows**: as incomes at home approach those abroad, fewer people find it worth leaving."
      ]},
      {h:"Your turn 2"},
      "Read this invented table. In your notes, work out each country’s emigrants as a share of its population, rounded to one decimal place. Then write one sentence: do the three countries show a hump shape? The answer is at the start of the next part.",
      {table:[["Country","Income per person (PPP)","Population","People living abroad"],["A","1,500","20 million","0.6 million"],["B","7,000","15 million","1.8 million"],["C","30,000","30 million","1.2 million"]]},
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=0.6/20*100` and tap **Enter**. In A2 type `=1.8/15*100`, and in A3 type `=1.2/30*100`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"The debate: across countries or over time?", body:[
      "**Answer to Your turn 2.** A: 0.6 ÷ 20 × 100 = **3.0%**. B: 1.8 ÷ 15 × 100 = **12.0%**. C: 1.2 ÷ 30 × 100 = **4.0%**. Yes: the share is low at low income, highest at middle income and lower again at high income. That is a hump.",
      "There is a catch. A pattern **across countries** at one moment doesn’t automatically tell you what will happen **within one country** as it grows over time. A [[cross-sectional|cross-sectional study]] is like a snapshot: it compares many countries at one moment. It is not a record of change.",
      "Assuming that a pattern between groups also holds inside each group is a common mistake. Researchers call it the [[ecological-fallacy|ecological fallacy]].",
      "Researchers disagree here. Clemens (2020) argued that the hump also appears within countries over time. Claas Schneiderheinze and David Benček, in *World Development* (2024), found the hump in cross-country data. They also used **panel data**, which follow the same countries over many years. There, emigration to rich OECD countries **fell** as incomes rose, whatever the starting level. They added that slower changes, such as more education and demographic change, might still raise migration over the long run.",
      "Why does this matter? Some governments and aid programs aim to reduce migration by addressing its “root causes” through development. If the hump holds within countries, faster growth in poor countries may increase emigration for some years. If the panel results are right, higher incomes may reduce it. Either way, the effects found are gradual. Many researchers stress that development matters for its own sake, not only for any effect on migration.",
      {tip:"You may read “aid will stop migration” or “development will increase migration”. Ask: is the evidence a comparison of countries, or does it follow countries over time? Over how many years?"},
      {h:"Your turn 3"},
      "Read two invented news claims. In your notes, write for each one: does its evidence compare countries at one time, or follow countries over time? Then write one sentence on why the difference matters. The answer is at the start of the next part.",
      {ex:"Claim 1: “Countries with middle incomes send the most emigrants, so our aid to poor countries will raise emigration.” (Evidence: a chart of 150 countries in 2024.)\n\nClaim 2: “Emigration from 40 poor countries fell as their incomes rose between 1990 and 2020.” (Evidence: yearly data for each country.)", label:"Your turn 3: two claims"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3.** Claim 1 compares countries at one time (a cross-sectional chart). Claim 2 follows the same countries over time. The difference matters because a pattern across countries doesn’t prove what one country will do as it grows, and researchers disagree on exactly this point."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Development always reduces emigration.","In poor countries, rising income often goes with more emigration at first. What happens over time inside each country is debated."],["The hump is a law every country must follow.","It is a pattern across countries. Studies that follow countries over time disagree."],["The poorest countries send the most emigrants.","Emigration is usually highest at middle incomes."],["Zelinsky’s phases are fixed stages.","They are a hypothesis based mostly on European history. Countries follow different paths."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["mobility-transition","demographic-transition","migration-hump","purchasing-power-parity","cross-sectional"]}
    ]}
   ],
   try:[
    {id:"e2u10-l4-x1", after:1, type:"order", q:"Put Zelinsky’s phases of the mobility transition in order, earliest first.", items:[
      {t:"Little permanent migration; mostly local movement", why:"Phase I, the pre-modern traditional society."},
      {t:"Large moves from countryside to cities and abroad", why:"Phase II, the early transitional society, when emigration and rural–urban migration rise fast."},
      {t:"Rural–urban migration and emigration slow; short repeated trips grow", why:"Phase III, the late transitional society."},
      {t:"Most moves are between cities; immigrants arrive to fill jobs", why:"Phase IV, the advanced society."},
      {t:"Better communication may replace some trips", why:"Phase V, Zelinsky’s speculative future “super-advanced” society."}
    ]},
    {id:"e2u10-l4-x2", after:2, type:"mcq", q:"A low-income country builds roads and schools, and incomes rise steadily for twenty years. According to the **migration hump** idea, what is likely in the first years?", options:[
      {t:"Emigration rises, because more people can afford to move and more aspire to.", ok:true, why:"Right. At low incomes, development raises both capabilities and aspirations. So emigration usually goes up before it goes down."},
      {t:"Emigration falls immediately, because people are better off at home.", why:"That is the common assumption the hump challenges. For poor countries, rising incomes often increase emigration at first."},
      {t:"Emigration stops completely.", why:"No theory predicts that. Even in the richest countries, some people emigrate."},
      {t:"Only immigration changes; emigration stays the same.", why:"The hump is about emigration rising and later falling as incomes grow."}
    ]},
    {id:"e2u10-l4-x9", after:2, type:"number", q:"An invented country has 24 million people, and 1.8 million of its citizens live abroad. What percentage of its population lives abroad? Round to one decimal place.", answer:7.5, tol:0.05, unit:"%", why:"1.8 ÷ 24 × 100 = **7.5%**. Both numbers are in millions, so you can divide them directly.", wrongs:[
      {v:1333.3, tol:1, why:"About 1,333 is 24 ÷ 1.8 × 100: the division is upside down. Divide the people abroad by the population."},
      {v:0.075, tol:0.001, why:"0.075 is the share as a decimal. Multiply by 100 to get a percentage: 7.5%."},
      {v:43.2, tol:0.1, why:"43.2 is 1.8 × 24. Divide the people abroad by the population: 1.8 ÷ 24 × 100."}
    ], hint2:"People abroad ÷ population × 100."},
    {id:"e2u10-l4-x3", after:3, type:"mcq", q:"A chart shows that middle-income countries today have higher emigration than poor or rich ones. Kenji concludes: “So when any poor country gets richer, its emigration will definitely rise for a while.” What is the best response?", options:[
      {t:"Not necessarily: a cross-country pattern isn’t a forecast.", ok:true, why:"Right. A pattern across countries doesn’t prove what happens within one country over time, and researchers disagree on this point. Clemens (2020) argued the hump holds over time too, but Schneiderheinze and Benček (2024) found emigration falling with income in panel data. Reading within-country change off a cross-country chart is a mistake of levels, like the ecological fallacy."},
      {t:"Yes: a cross-country chart proves exactly what each country will do.", why:"Cross-country patterns can differ from what happens inside each country over time. That is why researchers also use panel data."},
      {t:"No: the chart proves emigration will fall immediately.", why:"The chart shows a pattern across countries; it can’t prove a single country’s future in either direction."},
      {t:"Charts can’t say anything about migration.", why:"The chart is real evidence about differences between countries. The issue is what it can and can’t tell you."}
    ]},
    {id:"e2u10-l4-x8", after:3, type:"explain", q:"A government says, ‘If we fund development in poorer countries, fewer people will migrate.’ Explain why the migration hump suggests this may not be true in the short run. Also explain why researchers still debate the evidence.", size:"4–5 sentences", model:"The migration hump, Philip Martin’s term, is the idea that development can increase emigration in the short run before reducing it in the long run. As poorer countries develop, capabilities rise, because more households can afford the journey and fees. Aspirations rise too, through education, media and links abroad, and falling child deaths create a large generation of young adults. Only later, as incomes at home approach those abroad, do fewer people find it worth leaving. But the evidence comes mostly from comparing countries. When Schneiderheinze and Benček (2024) followed countries over time, emigration to rich OECD countries fell as incomes rose, so the debate is open.", points:["Defines the migration hump", "Gives at least two reasons emigration can rise with development", "Explains that much of the evidence compares countries at one moment", "Notes that studies following countries over time disagree"]},
   ],
   apply:{
    intro:"Look at real figures and place a country on the hump. Keep notes private unless you choose to share them.",
    tasks:[
     {t:"Look up one migration statistic", how:[
       "Go to the Migration Data Portal (migrationdataportal.org) or UN DESA’s International Migrant Stock pages. Choose one country you are curious about.",
       "Note how many of its people live abroad, or how many immigrants live there, with the source and year.",
       "Where would you place the country on the migration hump? Write why, and what else you would need to know to be sure."
     ], write:"Country… Figure… Source and year… Where on the hump, and why… What else I’d need…"},
    ],
    proof:"One migration figure with its source and year, and a reasoned place on the migration hump, with what else you would need to know."
   },
   read:[
    {book:"imis", where:"Chapter 19 “Migration and Development” (AKM Ahsan Ullah)", note:"Read it after this lesson for more on the migration–development debate."},
    {book:"wmr", where:"Part I “Key data and information on migration and migrants”", note:"Use it to look up current figures for the countries you are curious about; check the year of each figure."}
   ]
  },
  /* ===================== LESSON 9 · Brain drain and brain gain ===================== */
  {id:"e2u10-l10", title:"Brain drain, brain waste and brain gain", minutes:65,
   hook:{q:"When it became easier for nurses from the Philippines to get US work visas, what happened to the number of nurses trained in the Philippines?", options:["It fell, because trained nurses left","It rose sharply","It stayed the same","Nursing schools closed"], answer:1, reveal:"**It rose sharply.** The economists Paolo Abarcar and Caroline Theoharides (2024) found that many more young people trained as nurses, because a nursing license could lead to a well-paid job abroad. Not all of them left. This lesson weighs the losses and gains when skilled people emigrate."},
   goals:[
     "Explain brain drain, brain waste, brain gain and brain circulation",
     "Calculate the change in a country’s stock of skilled workers",
     "Describe the WHO code on recruiting health workers",
     "Explain why researchers say the effect of skilled emigration “depends”"
   ],
   learn:[
    {h:"Brain drain", body:[
      "**[[brain-drain|Brain drain]]** means the emigration of highly skilled or educated people, seen as a loss for the country they leave. The phrase became popular in Britain in the 1960s, when many scientists left for North America. Today it is used most often about poorer countries losing doctors, nurses, engineers and teachers.",
      "The concern is real. Training a doctor costs a country a great deal, and if many leave, clinics may have no one to staff them. Small states, and countries with few health workers to begin with, feel it most. The World Health Assembly adopted the voluntary **WHO Global Code of Practice on the International Recruitment of Health Personnel** in 2010. It encourages ethical recruitment and support for health systems. WHO also publishes a list of countries with severe health-worker shortages: the Health Workforce Support and Safeguards List. Active international recruitment from these countries is discouraged. The 2023 edition named 55 countries. WHO reviews the list every three years, and a 2026 update has been prepared, so check the latest edition.",
      {ex:"Country S has 120 specialist doctors. Over five years, 35 leave for jobs abroad and 25 newly trained specialists start work.\n\nDoctors now: 120 − 35 + 25 = 110\nChange: 110 − 120 = −10\nPercentage change: −10 ÷ 120 × 100 = −8.3%", label:"Worked example: counting the loss (invented numbers)", mono:true},
      {h:"Your turn 1"},
      "Country T has 400 nurses in its public clinics. Over three years, 90 leave for jobs abroad and 60 new nurses start work. In your notes, work out how many nurses there are now and the percentage change, rounded to one decimal place. The answer is at the start of the next part.",
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=400-90+60` and tap **Enter**. In A2 type `=(A1-400)/400*100`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Brain waste", body:[
      "**Answer to Your turn 1.** 400 − 90 + 60 = **370** nurses. (370 − 400) ÷ 400 × 100 = **−7.5%**.",
      "There is also **[[brain-waste|brain waste]]**: skilled migrants working in jobs far below their training. This happens when their qualifications aren’t recognized or they can’t get a work permit in their field. A surgeon cleaning offices is a loss to both the country she left and the one she lives in.",
      "Brain waste has many causes. Some countries take years to recognize a foreign degree or license. Some jobs need a local exam in the local language. And some migrants have no right to work in their field while their visa or asylum claim is decided. Several countries now run faster recognition schemes for professions they need, such as nursing.",
      {h:"Your turn 2"},
      "In your notes, write whether each case is **brain drain**, **brain waste**, or **neither**, with a few words on why. (1) A trained engineer abroad works as a delivery driver while his degree is checked. (2) A small island loses four of its six surgeons to jobs abroad. (3) A nurse moves abroad and works as a nurse. The answer is at the start of the next part."
    ]},
    {h:"Brain gain", body:[
      "**Answer to Your turn 2.** (1) Brain waste: his skills are unused. (2) Brain drain: a big loss of scarce skills for the island. (3) Neither on its own: she uses her skills abroad. Whether her country lost out depends on how many nurses it has and trains.",
      "Since the late 1990s, economists have argued that the picture isn’t only one of loss. **[[brain-gain|Brain gain]]** is the idea that the chance to emigrate can increase the skills available at home.",
      {list:[
        "**The incentive effect.** If some people can earn far more abroad with a qualification, more people study for it. Not all of them leave, so the home country can end up with more skilled people than before. Andrew Mountford (1997) and Michel Beine, Frédéric Docquier and Hillel Rapoport (2001) set out this argument.",
        "**Evidence from nursing.** Paolo Abarcar and Caroline Theoharides (2024) studied how changes in US visa rules for nurses affected the Philippines. Nursing enrollment and graduation rose sharply. They estimated that about nine additional nurses were licensed for each nurse who emigrated. But the quality of training, measured by licensing-exam pass rates, fell."
      ]},
      {ex:"In an invented country, 1,000 nurses emigrate over ten years. Over the same years, the chance of working abroad leads 4,000 more young people than before to qualify as nurses. Most of them stay.\n\nExtra nurses trained: 4,000\nNurses who left: 1,000\nNet change at home: 4,000 − 1,000 = +3,000\n\nHere the country ends up with more nurses, not fewer. With other numbers, it could end up with fewer.", label:"Worked example: drain and gain together (invented numbers)", mono:true}
    ]},
    {h:"Brain circulation", body:[
      "The gains don’t only come from people who stay. Migrants who leave can add to them too.",
      {list:[
        "**Remittances and knowledge.** Skilled migrants send money home, and may send ideas, contacts and investment too.",
        "**[[brain-circulation|Brain circulation]].** Many skilled migrants return, or move back and forth. The economic geographer AnnaLee Saxenian described engineers who worked in the United States. Later they helped build technology industries in places such as Taiwan, India and China."
      ]},
      {fig:'<svg viewBox="0 0 340 214"><text x="86" y="24" text-anchor="middle">Losses</text><text x="254" y="24" text-anchor="middle">Gains</text><rect class="d-rose" x="6" y="34" width="160" height="146" rx="10" stroke-width="2"/><text class="s" x="86" y="62" text-anchor="middle">Skilled people leave</text><text class="s" x="86" y="88" text-anchor="middle">Clinics short of staff</text><text class="s" x="86" y="114" text-anchor="middle">Skills unused abroad</text><text class="s" x="86" y="132" text-anchor="middle">(brain waste)</text><rect class="d-sage" x="174" y="34" width="160" height="146" rx="10" stroke-width="2"/><text class="s" x="254" y="62" text-anchor="middle">More people train</text><text class="s" x="254" y="88" text-anchor="middle">Money and ideas</text><text class="s" x="254" y="104" text-anchor="middle">sent home</text><text class="s" x="254" y="130" text-anchor="middle">Migrants return</text><text class="s" x="254" y="148" text-anchor="middle">(brain circulation)</text><text class="s" x="170" y="204" text-anchor="middle">The balance depends on the case</text></svg>', alt:"Two boxes side by side. Losses: skilled people leave; clinics short of staff; skills unused abroad, called brain waste. Gains: more people train; money and ideas sent home; migrants return, called brain circulation. A note says the balance depends on the case.", cap:"Skilled emigration brings losses and gains for the country of origin."}
    ]},
    {h:"So is skilled emigration good or bad?", body:[
      "So is skilled emigration good or bad for the country of origin? Researchers broadly agree that **it depends**. It depends on how many skilled people leave compared with those who stay. It depends on the sector: losing half of a small country’s surgeons is different from losing a share of a large country’s engineers. And it depends on whether migrants return or stay connected, and on policies in both countries.",
      {ex:"A new paved road and a secondary school reach Riverbend. Over the next decade, more young people finish school, and more of them leave for the capital and abroad, not fewer: the start of a hump. Hana trains as a nurse, partly because she knows nurses can find work abroad. Three of her classmates emigrate; she and four others stay and staff the new district clinic. For Riverbend, is that brain drain or brain gain? The honest answer is: some of each.", label:"Riverbend"},
      {h:"Your turn 3"},
      "Compare two invented views. In your notes, write 3–5 sentences. Checklist: (1) state each view in one sentence; (2) name one piece of evidence that supports each; (3) say what you would need to know about this country to decide. A model answer is at the start of the next part.",
      {ex:"A health minister: “Rich countries are taking our doctors. Every doctor who leaves is a loss we paid to train.”\n\nAn economist: “The chance to work abroad makes more young people train as doctors, and many come back with new skills.”", label:"Your turn 3: two views"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The minister sees skilled emigration as a loss of people the country paid to train. The economist sees a gain, because emigration chances raise training and some migrants return. Evidence for the minister: clinics in small countries can be left without staff. Evidence for the economist: the Philippine nursing study found many more nurses licensed. To decide, I would need to know how many doctors leave compared with how many are trained, and how many return."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Skilled emigration is always a pure loss.","Studies find losses and gains. The balance depends on numbers, sector, returns and policies."],["Skilled emigration is always a gain.","Losing many of a small country’s doctors or nurses can harm health services."],["The WHO code bans health workers from moving.","It is voluntary and guides recruiters and governments. Health workers keep the right to move."],["A migrant in a low-skilled job has low skills.","Often their qualifications aren’t recognized: that is brain waste."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["brain-drain","brain-waste","brain-gain","brain-circulation","human-capital"]}
    ]}
   ],
   try:[
    {id:"e2u10-l4-x7", after:0, type:"mcq", q:"What is the **WHO Global Code of Practice on the International Recruitment of Health Personnel**?", options:[
      {t:"A voluntary code on ethical recruitment of health workers (2010)", ok:true, why:"Right. The World Health Assembly adopted it in 2010; it promotes ethical recruitment and support for health systems with shortages. It is voluntary, not a treaty, and WHO publishes a list of countries with severe shortages from which active international recruitment is discouraged."},
      {t:"A binding treaty that bans nurses and doctors from working abroad", why:"The Code doesn’t ban anyone from migrating; health workers keep the right to move. It guides recruiters and governments."},
      {t:"A rule that only applies to doctors in Europe", why:"The Code is global and covers health personnel of all kinds."},
      {t:"A 1951 agreement about refugee doctors", why:"It dates from 2010 and is about recruitment of health workers generally, not refugees."}
    ]},
    {id:"e2u10-l4-x4", after:3, type:"sort", q:"Is each situation an example of brain drain, brain gain (or circulation), or brain waste?", buckets:["Brain drain","Brain gain or circulation","Brain waste"], items:[
      {t:"A small country loses most of its few specialist doctors to jobs abroad.", b:0, why:"Skilled people leaving faster than they can be replaced is the classic brain drain worry."},
      {t:"Rural clinics lose nurses to foreign recruiters and can’t replace them.", b:0, why:"A loss of skilled workers that harms services at home: brain drain."},
      {t:"The chance of work abroad leads more young people to train as nurses, and many stay.", b:1, why:"The incentive effect: migration prospects raise the stock of skills at home."},
      {t:"Engineers who worked abroad return and start companies at home.", b:1, why:"Brain circulation: skills and contacts gained abroad come back."},
      {t:"Migrant scientists keep working with universities back home.", b:1, why:"Knowledge and contacts flowing back, even without return, are part of the gain side."},
      {t:"A trained surgeon works as a cleaner abroad because her qualification is not recognized.", b:2, why:"Her skills are unused in both countries: brain waste."},
      {t:"A qualified teacher drives a taxi abroad while he waits for his certificate to be accepted.", b:2, why:"Skilled work lost while qualifications go unrecognized: brain waste."}
    ]},
    {id:"e2u10-l10-x1", after:3, type:"number", q:"In an invented country, 2,000 engineers emigrate over ten years. The chance of working abroad leads 3,500 more young people than before to qualify as engineers, and they stay. What is the **net change** in the number of engineers at home?", answer:1500, tol:0, unit:"engineers", why:"Extra engineers trained minus engineers who left: 3,500 − 2,000 = **+1,500**. Here the incentive effect is bigger than the loss, so the country gains engineers.", wrongs:[
      {v:-2000, tol:0, why:"−2,000 counts only the engineers who left. Add the 3,500 extra engineers who trained because of the chance to work abroad."},
      {v:5500, tol:0, why:"5,500 adds the two numbers. The 2,000 who left are a loss, so subtract them: 3,500 − 2,000."},
      {v:-1500, tol:0, why:"The sign is the wrong way round: more engineers trained (3,500) than left (2,000), so the change is a gain of 1,500."}
    ], hint2:"Extra trained − emigrated."},
    {id:"e2u10-l4-x5", after:3, type:"match", q:"Match each researcher to the idea or finding. Some come from this lesson and some from the last one (Lesson 8).", pairs:[
      ["Wilbur Zelinsky","The mobility transition: types of movement change as societies modernize","His 1971 hypothesis linked mobility to the demographic transition."],
      ["Philip Martin","The term “migration hump” for a short-run rise in emigration with development and trade","He used it in the 1990s, writing about trade between Mexico and the United States."],
      ["Michael Clemens","Emigration rises with income in poor countries, slows and later falls","His 2020 “Emigration Life Cycle” paper put the turning points at roughly PPP$5,000 and PPP$10,000."],
      ["Schneiderheinze and Benček","Panel data showing emigration to the OECD falling as incomes rise","Their 2024 study challenged reading the cross-country hump as a within-country path."],
      ["Abarcar and Theoharides","More nurses were licensed in the Philippines when US demand for nurses grew","Their 2024 study found about nine additional licensed nurses for each emigrant, with lower exam pass rates."]
    ]},
    {id:"e2u10-l4-x6", after:4, type:"spot", q:"Tap each claim in this opinion column that is **inaccurate or unsupported** by the research in this lesson and the last one (Lesson 8).", ask:"inaccurate or unsupported", parts:[
      {t:"Sending more aid will quickly stop people from emigrating.", flag:true, why:"Unsupported. The hump suggests development can raise emigration at first in poor countries; even studies that find a fall over time describe slow effects."},
      " ",
      {t:"Across countries, emigration tends to be highest at middle incomes.", flag:false, why:"Accurate. That cross-country pattern is the migration hump."},
      " ",
      {t:"Skilled emigration is always pure loss for the country of origin.", flag:true, why:"Overstated. Evidence on incentive effects, remittances and circulation shows gains as well as losses; researchers say “it depends”."},
      " ",
      {t:"The WHO has a voluntary code on the ethical international recruitment of health workers.", flag:false, why:"Accurate. The World Health Assembly adopted it in 2010."},
      " ",
      {t:"Zelinsky’s model proves every country must follow the same five phases.", flag:true, why:"Inaccurate. It is a hypothesis based mostly on European history; critics stress that countries follow different paths."}
    ]},
   ],
   apply:{
    intro:"Weigh losses and gains for one real profession. Keep notes private unless you choose to share them.",
    tasks:[
     {t:"Weigh brain drain and brain gain for one profession", how:[
       "Choose one skilled job (for example nursing, medicine, engineering or teaching) and one country or region.",
       "List two possible losses and two possible gains from skilled emigration in that case, using the ideas in this lesson.",
       "Write what evidence would help decide which side is bigger."
     ], write:"Profession and place… Losses… Gains… Evidence that would help…"},
     {t:"How long does recognition take?", how:[
       "Choose one profession (for example nursing, teaching or engineering) and one country.",
       "Find that country’s official page on recognizing a qualification from abroad. Note the steps, any exams, the cost and the time it says it takes. Note the page’s date.",
       "Write one sentence on how these rules could cause brain waste, and one on why a country might keep them."
     ], write:"Profession and country… Steps… Exams… Cost and time… Date of page… How this could cause brain waste… Why a country might keep the rules…"}
    ],
    proof:"A note with two things. First, a balanced list of losses and gains from skilled emigration in one profession. Second, the official steps to recognize a foreign qualification in one country, with the page’s date."
   },
   read:[
    {book:"imis", where:"Chapter 19 “Migration and Development” (AKM Ahsan Ullah)", note:"Read it after this lesson for more on remittances, brain drain and the migration–development debate."}
   ]
  },

  /* ===================== LESSON 10 · Gender and care ===================== */
  {id:"e2u10-l5", title:"Gender, care and migration", minutes:70,
   hook:{q:"Are women most of the world’s international migrants today?", options:["Yes, about three quarters","Yes, just over half","No, just under half","No, about a quarter"], answer:2, reveal:"**Just under half.** UN DESA counted women and girls as 48% of international migrants in mid-2024. Yet you may read about a “feminization of migration”. This lesson explains what that phrase does and doesn’t mean, how gender shapes who moves and why, and how care work links families across borders."},
   goals:[
     "Explain how gender shapes who migrates, why and how",
     "Explain what the “feminization of migration” does and doesn’t mean, and calculate a share from counts",
     "Describe global care chains and their critiques",
     "Avoid two common stereotypes about women migrants"
   ],
   learn:[
    {h:"Gender shapes who moves, how and why", body:[
      {lead:"Ask who leaves a village, who stays, who decides and who looks after whom. You quickly find that gender is part of every answer."},
      "[[gender|Gender]] means the social roles, expectations and power that societies attach to being a woman, a man or another gender (Social Science Primers, Unit 3). It shapes migration at every step. Who is expected to provide for a family, and who to care for it? Which jobs do recruiters offer to whom? Who controls the household’s money? And which visas and labor laws apply to which jobs?",
      "Some examples:",
      {list:[
        "**Marriage and family.** In India’s census, marriage is the reason most women give for having moved, usually within the country.",
        "**Gendered jobs.** Construction recruitment to the Gulf is overwhelmingly of men. Domestic and care work, there and in East Asia, Europe and the Americas, employs many women. They come from the Philippines, Indonesia, Sri Lanka, Ethiopia, Latin America and elsewhere. Many migrating nurses are women too (Lesson 9).",
        "**Those who stay.** When men migrate, women who stay often run farms and households and make decisions they didn’t make before. Migration can change gender roles at home, though not always in the same direction."
      ]},
      "Gender research also challenged NELM’s picture of the united household (Lesson 4). Who decides that a daughter will go abroad, and who spends the money she sends? Researchers found that households are places of negotiation, and sometimes conflict, as well as cooperation.",
      {warn:"Avoid two stereotypes: women migrants as passive followers of husbands, and women migrants as victims. Many women migrate on their own, as workers, students and family heads, and make bold decisions. Some face serious risks; both are true."},
      {h:"Your turn 1"},
      "In your notes, write which part of migration each fact is about: **who moves**, **which jobs**, **who decides**, or **who stays and cares**. (1) A recruiter offers building jobs only to men. (2) A grandmother looks after three grandchildren while their parents work abroad. (3) An uncle decides which daughter will go and controls the money she sends. (4) Most people who move for marriage within a country are women. The answer is at the start of the next part."
    ]},
    {h:"“Feminization” of migration, with nuance", body:[
      "**Answer to Your turn 1.** (1) Which jobs. (2) Who stays and cares. (3) Who decides. (4) Who moves.",
      "From the 1990s, books described a **[[feminisation-of-migration|feminization of migration]]** as one of the big trends of the age. An example is Stephen Castles and Mark Miller’s *The Age of Migration* (first edition 1993).",
      "It does **not** mean that women suddenly became most international migrants. According to UN DESA, women and girls were just under half (48%) of all international migrants in mid-2024. Globally, the number of male migrants has recently grown faster than the number of women. This is mainly because of men moving for work to Northern Africa and Western Asia. In Europe, Northern America and Latin America and the Caribbean, their share has stayed at about half since 1990.",
      "What researchers mean is mostly a change in **how** women migrate and in **who notices**. More women migrate independently as workers, often as the main earner for their family, in jobs such as care, domestic work and nursing. And the research field stopped treating migrants as men by default.",
      {tip:"When you see “feminization of migration”, ask what the writer means. Is it women’s share of migrants, which has stayed close to half for decades? Or is it women’s growing role as independent labor migrants, the better-supported meaning?"},
      {h:"Your turn 2"},
      "Read these invented figures for one region. In 2000 it had 8.5 million international migrants, of whom 4.1 million were women and girls. In 2024 it had 13.2 million, of whom 6.0 million were women and girls. In your notes, work out the share of women and girls in each year, rounded to one decimal place. Then write one sentence: did the **number** of women rise? Did their **share** rise? The answer is at the start of the next part.",
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=4.1/8.5*100` and tap **Enter**. In A2 type `=6.0/13.2*100`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Global care chains", body:[
      "**Answer to Your turn 2.** 2000: 4.1 ÷ 8.5 × 100 = **48.2%**. 2024: 6.0 ÷ 13.2 × 100 = **45.5%**. The number of women and girls rose by almost 2 million, but their share fell, because the number of men rose faster. A rising number and a rising share are different things.",
      "The sociologist **Arlie Russell Hochschild** coined the term **[[global-care-chain|global care chain]]** in a 2000 essay, “Global Care Chains and Emotional Surplus Value”. She described a series of personal links between people across the globe based on the paid or unpaid work of caring.",
      "Her example drew on the research of Rhacel Salazar Parreñas. Parreñas studied Filipina domestic workers in Rome and Los Angeles (*Servants of Globalization*, 2001). A woman migrates to care for a family’s children in a rich city. Her own children are cared for by a relative, or by a poorer woman she pays at home. That woman may in turn leave her own children with an older daughter. Hochschild argued that the benefits of this care are unequally shared.",
      {ex:"In the rich city, Lina looks after two children so their parents can work long hours. In Riverbend, Nadia looks after Lina’s two children. Lina pays a neighbor’s teenage daughter to help Nadia with the farm. Three women, two countries, one chain of care, much of it unpaid or low-paid.", label:"Riverbend’s care chain"},
      {fig:'<svg viewBox="0 0 340 296"><defs><marker id="e2u10-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="8" y="8" width="324" height="72" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Rich city abroad</text><text class="s" x="170" y="52" text-anchor="middle">Lina cares for another family’s children</text><text class="s" x="170" y="68" text-anchor="middle">paid</text><path class="d-ink" d="M60 82L60 108" fill="none" stroke-width="2" marker-end="url(#e2u10-l5-a)"/><text class="s" x="74" y="100">her own children stay at home</text><rect class="d-sage" x="8" y="112" width="324" height="72" rx="10" stroke-width="2"/><text x="170" y="136" text-anchor="middle">Riverbend</text><text class="s" x="170" y="156" text-anchor="middle">Nadia cares for Lina’s children</text><text class="s" x="170" y="172" text-anchor="middle">unpaid</text><path class="d-ink" d="M60 186L60 212" fill="none" stroke-width="2" marker-end="url(#e2u10-l5-a)"/><text class="s" x="74" y="204">Nadia needs help on the farm</text><rect class="d-gold" x="8" y="216" width="324" height="72" rx="10" stroke-width="2"/><text x="170" y="240" text-anchor="middle">Riverbend</text><text class="s" x="170" y="260" text-anchor="middle">A neighbor’s daughter helps Nadia</text><text class="s" x="170" y="276" text-anchor="middle">paid a little</text></svg>', alt:"Three stacked boxes linked by arrows. Rich city abroad: Lina cares for another family’s children, paid. Arrow: her own children stay at home. Riverbend: Nadia cares for Lina’s children, unpaid. Arrow: Nadia needs help on the farm. Riverbend: a neighbor’s daughter helps Nadia, paid a little.", cap:"A global care chain: care passes from person to person across a border, much of it unpaid or low-paid."},
      "Critics and later researchers broadened the idea. Eleonore Kofman and Parvati Raghuram argued that care chains are wider than mothers and nannies. They include nurses, care-home workers and teachers, and men as well as women. They also include care for older people as well as children. Others warned that focusing on “left-behind” children can make migrant mothers sound like bad mothers. They noted that fathers’ absence is rarely judged the same way.",
      {h:"Your turn 3"},
      "Map an invented care chain. In your notes, list each person, where they are, whom they care for, and whether they are paid. A model answer is at the start of the next part.",
      {ex:"Amara works as a live-in carer for an elderly man in a rich city abroad. Back home, her husband works long hours, so her mother looks after their two children. Amara pays a neighbor to cook for her mother twice a week.", label:"Your turn 3: Amara’s chain (invented)"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** (1) Amara, abroad: cares for an elderly man; paid. (2) Her mother, at home: cares for Amara’s children; unpaid. (3) The neighbor, at home: cooks for Amara’s mother; paid, probably little. The chain links three women in two countries, and it includes care for an older person, as Kofman and Raghuram stress. The husband’s role is small, which shows how gender shapes the chain."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Women are now most of the world’s migrants.","UN DESA put women and girls at 48% in 2024. “Feminization” mostly means how women migrate, and that research now notices them."],["Women migrate only to follow husbands.","Many women migrate on their own, as workers, students and family heads."],["Women migrants are all victims.","Some face serious risks, but many make bold, independent decisions. Both are true."],["Care chains are only about nannies and mothers.","They include nurses, care homes, teachers, men, and care for older people."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["gender","feminisation-of-migration","global-care-chain"]}
    ]}
   ],
   try:[
    {id:"e2u10-l5-x10", after:0, type:"sort", q:"Is each statement a **stereotype** the lesson warns against, or **supported** by research?", buckets:["Stereotype","Supported by research"], items:[
      {t:"Women migrants are passive followers of their husbands.", b:0, why:"A stereotype: many women migrate on their own as workers, students and family heads."},
      {t:"Every woman who migrates is a victim.", b:0, why:"A stereotype: some face serious risks, but many make bold, independent decisions."},
      {t:"Recruitment for construction work in the Gulf is overwhelmingly of men.", b:1, why:"Supported: jobs are often gendered, and these jobs mostly go to men."},
      {t:"When men migrate, women who stay often take on new decisions at home.", b:1, why:"Supported: migration can change gender roles at home, though not always in the same direction."},
      {t:"Marriage is a common reason women give for moving within India.", b:1, why:"Supported: in India’s census, marriage is the reason most women give for having moved."}
    ]},
    {id:"e2u10-l5-x11", after:0, type:"mcq", q:"How did gender research change the picture of the household in the new economics of labor migration (NELM)?", options:[
      {t:"It showed households as places of negotiation and conflict, not only cooperation.", ok:true, why:"Right. Researchers asked who decides that a daughter goes abroad and who spends the money she sends."},
      {t:"It showed that households never make migration decisions; individuals always decide alone.", why:"Households often do decide. The point is that members can disagree and have unequal power."},
      {t:"It proved that households always agree.", why:"It showed the opposite: households are not always united teams."},
      {t:"It showed that only men send remittances.", why:"Women send remittances too, often as the main earner for their family."}
    ]},
    {id:"e2u10-l5-x9", after:1, type:"number", q:"An invented country has 2.5 million immigrants, of whom 1.3 million are women and girls. What percentage are women and girls? Round to the nearest whole number.", answer:52, tol:0.5, unit:"%", why:"1.3 ÷ 2.5 × 100 = **52%**. In this country, women and girls are just over half of immigrants, above the world figure of 48%.", wrongs:[
      {v:48, tol:0.5, why:"48% is the world figure from UN DESA for 2024. Work out this country’s share: 1.3 ÷ 2.5 × 100."},
      {v:192, tol:1, why:"192 is 2.5 ÷ 1.3 × 100: the division is upside down. Divide women and girls by all immigrants."},
      {v:1.3, tol:0.01, why:"1.3 is the number of women and girls in millions, not a percentage. Divide by 2.5 and multiply by 100."}
    ], hint2:"Women and girls ÷ all immigrants × 100."},
    {id:"e2u10-l5-x1", after:1, type:"mcq", q:"Which statement about women in international migration is best supported by the UN DESA figures for 2024?", options:[
      {t:"Women and girls were just under half of all migrants.", ok:true, why:"Right. UN DESA reports 48% women and girls among international migrants in 2024, with male migration growing faster, mainly to Northern Africa and Western Asia."},
      {t:"Women are now a large majority of international migrants.", why:"Not according to UN DESA: women and girls were 48% in 2024. “Feminization” mostly refers to how women migrate, not a majority."},
      {t:"Women migrate almost only as wives following husbands.", why:"Many women migrate on their own as workers, students and family heads. This change is what “feminization” usually describes."},
      {t:"Women’s share of international migrants has doubled since 1990.", why:"It has stayed close to half for decades; it hasn’t doubled."}
    ]},
    {id:"e2u10-l5-x2", after:2, type:"mcq", q:"Priya works abroad as a nurse in a care home. Her mother looks after Priya’s son at home, and pays a neighbor to help with the cooking. Which concept fits best?", options:[
      {t:"A global care chain", ok:true, why:"Right. Care work passes along a chain of people across borders: Priya cares abroad, her mother cares at home, and a neighbor is paid to help. Kofman and Raghuram stress that chains include nurses and care homes, not only nannies."},
      {t:"Brain gain", why:"Brain gain is about skills increasing at home because of migration prospects. This scenario is about who provides care, and where."},
      {t:"Step migration", why:"Step migration is moving in stages, village to town to city. This scenario is about who provides care, and where."},
      {t:"Relative deprivation", why:"Relative deprivation is feeling poorer than neighbors. This scenario is about who cares for whom."}
    ]},
   ],
   apply:{
    intro:"Look at gender in real figures and real families. Keep your notes private unless you choose to share them. Only talk to someone who agrees, who can skip any question, and do not record anyone unless they consent.",
    tasks:[
     {t:"Women and men in one country’s migration figures", how:[
       "Open the Migration Data Portal (migrationdataportal.org) or UN DESA’s International Migrant Stock pages. Choose one country.",
       "Note the share of women and girls among its immigrants, with the year and source. If you can, note the share for an earlier year too.",
       "Write one sentence: did the share change? Then write what the share alone can’t tell you, for example which jobs women and men do."
     ], write:"Country… Share of women and girls… Year and source… Earlier share (if found)… What the share can’t tell me…"},
     {t:"Map a care chain (optional, with consent)", how:[
       "Map who cares for whom when someone moves for work. Do this with a friend or family member who agrees to talk about it, or use a family from a novel, film or documentary.",
       "Draw the chain: who does paid care, who does unpaid care, and where each person is.",
       "Note how gender shapes the chain, and one way it could be organized differently."
     ], write:"The family (real with consent, or fictional)… The chain… Paid and unpaid care… How gender shapes it…"},
    ],
    proof:"A note with two things. First, one country’s share of women and girls among its immigrants, with the source and year. Second, a care chain map, either fictional or shared with consent, with how gender shapes it."
   },
   read:[
    {book:"imis", where:"Chapter 18 “Gender and Migration” (Eleonore Kofman and Parvati Raghuram)", note:"Read it after this lesson for a fuller account of gender, care and social reproduction in migration."}
   ]
  },
  /* ===================== LESSON 11 · Environment and climate ===================== */
  {id:"e2u10-l11", title:"Environment, climate and mobility", minutes:50,
   hook:{q:"Is “climate refugee” a legal status under the 1951 Refugee Convention?", options:["Yes, it has been since 1951","Yes, it was added by the Paris Agreement in 2015","No, the Convention’s reasons do not include it","Only for people from small island states"], answer:2, reveal:"**No.** The 1951 Convention protects people outside their country who fear persecution. The persecution must be for reasons of race, religion, nationality, membership of a particular social group or political opinion. Environmental change isn’t on that list. So “climate refugee” is not a legal category, even though the phrase is common in the news. Some people fleeing disasters may still qualify, for example where persecution or conflict is also involved. And most people who move because of environmental change stay inside their own country. This lesson explains how environmental change shapes movement, and what protection exists."},
   goals:[
     "Explain how environmental change shapes mobility, and why most of it is internal",
     "Read displacement figures, and explain why they count movements, not people",
     "Explain why “climate refugee” is not a legal category, and what protection exists",
     "Explain what planned relocation is and why consultation matters"
   ],
   learn:[
    {h:"Environment and climate: how they shape movement", body:[
      "Droughts, floods, storms, rising seas, land degradation and heat all affect where people can live and work. **[[environmental-migration|Environmental migration]]** is IOM’s term for people moving, temporarily or permanently, within their country or abroad. The main reason is that sudden or gradual changes in the environment harm their lives or living conditions. **[[climate-mobility|Climate mobility]]** is a broad umbrella for movement linked to climate change.",
      "Three points matter most:",
      {list:[
        "**Environment rarely acts alone.** A drought becomes a reason to move when it combines with poverty, debt, lack of irrigation, insecure land rights or conflict. It is one driver among several.",
        "**Most movement is internal and short-distance.** People usually move to a nearby town or region, often temporarily. The Internal Displacement Monitoring Centre (IDMC) counted 29.9 million internal displacements caused by disasters in 2025, most of them from storms (GRID 2026). That figure counts movements, so one person displaced twice counts twice.",
        "**Some can’t move at all.** The UK government’s Foresight report (2011) warned of **[[trapped-population|trapped populations]]**. These are people too poor or too constrained to leave places that are becoming more dangerous. This is involuntary immobility again (Lesson 7)."
      ]},
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="e2u10-l11-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="4" y="4" width="332" height="118" rx="12" stroke-width="1.5"/><rect class="d-rose" x="12" y="12" width="154" height="46" rx="8" stroke-width="2"/><text x="89" y="40" text-anchor="middle">Drought or flood</text><rect class="d-gold" x="174" y="12" width="154" height="46" rx="8" stroke-width="2"/><text x="251" y="40" text-anchor="middle">Poverty and debt</text><rect class="d-sage" x="12" y="66" width="154" height="46" rx="8" stroke-width="2"/><text x="89" y="94" text-anchor="middle">Land and water</text><rect class="d-lup" x="174" y="66" width="154" height="46" rx="8" stroke-width="2"/><text x="251" y="94" text-anchor="middle">Conflict, contacts</text><path class="d-ink" d="M170 124L170 156" fill="none" stroke-width="2" marker-end="url(#e2u10-l11-a)"/><rect class="d-panel" x="30" y="160" width="280" height="48" rx="10" stroke-width="2"/><text x="170" y="189" text-anchor="middle">Move nearby, go far, or stay</text><text class="s" x="170" y="228" text-anchor="middle">The environment is one driver among several</text></svg>', alt:"Four boxes grouped together: drought or flood; poverty and debt; land and water; conflict, contacts. One arrow leads from the group to a box that reads move nearby, go far, or stay. A note says the environment is one driver among several.", cap:"Environmental change shapes movement together with other conditions."},
      "Some people do move across borders after disasters, and low-lying atolls face very serious long-term threats. But the picture of huge waves of “climate refugees” crossing oceans is misleading. Most climate-related mobility happens close to home.",
      {h:"Your turn 1"},
      "IDMC counted 29.9 million disaster displacements in 2025, and storms caused about 60% of them. In your notes, work out roughly how many displacements storms caused, in millions, rounded to one decimal place. Then write one sentence: why is this number **not** the number of people who had to leave home? The answer is at the start of the next part.",
      "Use a calculator, or open the practice sheet. If it isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=29.9*0.6` and tap **Enter**. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Formula Lab: Practice sheet"}
    ]},
    {h:"Why “climate refugee” isn’t a legal category", body:[
      "**Answer to Your turn 1.** 29.9 × 0.6 = about **17.9 million** displacements caused by storms. It isn’t the number of people, because the figure counts movements: one person forced to leave twice in a year counts twice.",
      "A [[refugee]] under the [[refugee-convention|1951 Refugee Convention]] is a person outside their country who has a well-founded fear of being persecuted. The reasons must be race, religion, nationality, membership of a particular social group or political opinion. Environmental change isn’t one of those reasons, and a flood or drought is not usually persecution. That is why the Migration Data Portal calls “climate refugee” “not a legally valid term”. This definition is all you need here. Unit 26 looks at refugee law in detail. Agencies prefer phrases such as “people displaced in the context of disasters and climate change”.",
      "That doesn’t mean such people have no protection. Some may qualify as refugees where a disaster combines with persecution or conflict. Regional definitions are wider. The [[oau-refugee-convention|1969 OAU Convention]] in Africa and the [[cartagena-declaration|1984 Cartagena Declaration]] in Latin America include events that seriously disturb public order. (OAU stands for the Organization of African Unity, now the African Union.) Some lawyers argue that this can cover some disaster situations. Human rights law also limits returning people to serious harm.",
      "In 2020 the UN Human Rights Committee published its views on the case of Ioane Teitiota, a man from Kiribati. New Zealand had returned him home. The Committee found that New Zealand hadn’t violated his right to life in his case. But it added a warning. Without strong national and international action, it said, the effects of climate change could expose people to rights violations that would make sending them back unlawful.",
      {h:"Your turn 2"},
      "Rewrite this invented headline so that it is accurate. In your notes, write the new headline and one sentence on what you changed and why. Checklist: (1) don’t use a legal term that doesn’t apply; (2) say where people went, if the story says; (3) keep it short. A model answer is at the start of the next part.",
      {ex:"“Thousands of climate refugees flee floods in the north”\n(The story says most families moved to relatives in a nearby city in the same country.)", label:"Your turn 2: a headline"}
    ]},
    {h:"Moving whole communities, and new pathways", body:[
      "**Answer to Your turn 2 (a model).** “Floods force thousands from their homes in the north; most stay with relatives in a nearby city.” I removed “climate refugees”, because it isn’t a legal category and the people didn’t leave their country. I added where most of them went.",
      "The Falepili Union treaty between Australia and Tuvalu was signed in 2023 and has been in force since August 2024. Under it, a ballot offers Tuvaluans a pathway to permanent residence in Australia. The first ballot, in 2025, offered up to 280 places, and a second ballot for up to 280 places ran in May and June 2026.",
      "**[[planned-relocation|Planned relocation]]** is the organized move of a whole community, usually as a last resort. In 2014 the village of Vunidogoloa in Fiji moved about two kilometers inland and uphill. Seawalls had failed to stop erosion and saltwater. In 2018 Fiji adopted national Planned Relocation Guidelines. Researchers have documented hundreds of planned relocations around the world. If they are done badly, they can break communities apart. So consultation and consent matter.",
      {h:"Your turn 3"},
      "Compare two invented views about a coastal village that is losing land to the sea. In your notes, write 3–5 sentences. Checklist: (1) state what each side wants; (2) give one reason each side has; (3) say what a fair process would include. A model answer is at the start of the next part.",
      {ex:"A village elder: “Our ancestors are buried here. We want a stronger seawall, not a new village.”\n\nA government engineer: “Seawalls here have failed twice. Moving the village inland is the only safe long-term option.”", label:"Your turn 3: two views"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The elder wants to stay and protect the village; the engineer wants to move it inland. The elder’s reason is the community’s ties to the land and its ancestors. The engineer’s reason is that seawalls have failed. A fair process would include real consultation, the community’s consent, and help to keep the community together at the new site. Fiji’s guidelines and research on planned relocation stress these points."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Climate change will send huge waves of refugees across oceans.","Most climate-related movement is internal and short-distance."],["“Climate refugee” is a legal status.","Environmental change isn’t a ground in the 1951 Convention. Other protection may apply."],["Everyone in danger leaves.","Some people are too poor or constrained to move: trapped populations."],["Environment alone decides who moves.","It combines with poverty, land rights, debt and conflict."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["environmental-migration","climate-mobility","trapped-population","planned-relocation","refugee-convention"]}
    ]}
   ],
   try:[
    {id:"e2u10-l11-x1", after:0, type:"number", q:"An invented country records 400,000 disaster displacements in one year. Researchers find that about 100,000 people were each displaced twice. Every other displacement was a different person displaced only once. About how many **different people** were displaced?", answer:300000, tol:0, unit:"people", why:"The 100,000 people displaced twice account for 200,000 displacements. The other 400,000 − 200,000 = 200,000 displacements are people displaced once. People: 100,000 + 200,000 = **300,000**. Displacement figures count movements, so they can be higher than the number of people.", wrongs:[
      {v:400000, tol:0, why:"400,000 is the number of displacements (movements), not people. People displaced twice are counted twice."},
      {v:500000, tol:0, why:"500,000 adds the 100,000 people displaced twice to the 400,000 displacements. They are already counted in the 400,000 (twice each)."},
      {v:200000, tol:0, why:"200,000 is only the people displaced once. Add the 100,000 people displaced twice."}
    ], hint2:"People displaced twice account for two displacements each."},
    {id:"e2u10-l5-x5", after:0, type:"mcq", q:"Riverbend suffers a severe drought. Based on research on environmental mobility, which outcome is **most likely**?", options:[
      {t:"Some people move, mostly nearby and often temporarily.", ok:true, why:"Right. Some of the poorest can’t move at all. Most environment-related movement is internal and short-distance, environmental stress combines with other drivers, and some people are trapped."},
      {t:"The whole village emigrates to another continent within weeks.", why:"Long-distance international moves are the exception. Most people move nearby, if they move."},
      {t:"Nobody moves, because the environment never affects migration.", why:"Environmental change clearly affects mobility, usually alongside other factors."},
      {t:"Everyone who leaves becomes a refugee under the 1951 Convention.", why:"A drought isn’t a Convention ground, and people who stay in their own country can’t be Convention refugees."}
    ]},
    {id:"e2u10-l5-x4", after:1, type:"mcq", q:"A headline says: “Thousands of climate refugees granted refugee status under the 1951 Convention because of rising seas.” What is the main problem with it?", options:[
      {t:"The 1951 Convention doesn’t list environmental reasons.", ok:true, why:"Right. Rising seas alone don’t make someone a refugee under it, and “climate refugee” isn’t a legal category. Some people displaced in such contexts may qualify for other reasons, such as persecution or conflict. Others may get other forms of protection. But this is not because of rising seas alone."},
      {t:"Nothing: the Paris Agreement added climate refugees to the Convention.", why:"The Paris Agreement didn’t change the refugee definition."},
      {t:"The problem is only the number; the legal claim is correct.", why:"The legal claim is the problem: environmental change isn’t a Convention ground."},
      {t:"Only internally displaced people can be refugees.", why:"The opposite: a refugee under the Convention must be outside their country. People displaced within their country are IDPs."}
    ]},
    {id:"e2u10-l11-x3", after:1, type:"mcq", q:"What did the UN Human Rights Committee decide in Ioane Teitiota’s case (2020)?", options:[
      {t:"No violation in his case, but climate effects could make some future returns unlawful.", ok:true, why:"Right. New Zealand hadn’t violated his right to life. The Committee rejected his complaint, but warned that without strong action, climate change could expose people to rights violations that would make sending them back unlawful."},
      {t:"He was a refugee under the 1951 Convention because of rising seas, so New Zealand had to let him stay.", why:"The Committee didn’t say that. Environmental change isn’t a Convention ground."},
      {t:"New Zealand must accept everyone from Kiribati.", why:"The Committee made no such ruling. It looked only at his case."},
      {t:"Climate change can never affect whether a return is lawful.", why:"The Committee said the opposite: in the future it could."}
    ]},
    {id:"e2u10-l11-x2", after:2, type:"match", q:"Match each term to the example that shows it.", pairs:[
      ["Planned relocation","Vunidogoloa in Fiji moved inland and uphill in 2014 after seawalls failed","An organized move of a whole community, usually as a last resort."],
      ["Trapped population","The poorest farmers stay in a drying district because they can’t afford to leave","People too poor or constrained to leave a place that is becoming dangerous."],
      ["A new legal pathway","A treaty ballot offers Tuvaluans permanent residence in Australia","The Falepili Union treaty created a pathway through a yearly ballot."],
      ["Human rights limits on return","A UN committee warns that climate effects could one day make returning someone unlawful","The UN Human Rights Committee said this in the Teitiota case (2020)."]
    ]},
   ],
   apply:{
    intro:"Look at real displacement data for one place. Keep notes private unless you choose to share them.",
    tasks:[
     {t:"One disaster, in the data", how:[
       "Choose one country you know. Open IDMC’s country pages (internal-displacement.org) and find its disaster displacement figure for a recent year. Note the year.",
       "Note what kind of hazard caused most displacements (for example floods or storms).",
       "Write two sentences: were these moves mostly within the country? What does the figure not tell you, for example how long people stayed away?"
     ], write:"Country… Year… Disaster displacements… Main hazard… Within the country?… What the figure doesn’t tell me…"}
    ],
    proof:"One country’s disaster displacement figure with its year and main hazard, and two sentences on what the figure does and doesn’t show."
   },
   read:[
    {book:"wmr", where:"Chapter 1 “Report overview: migration during a time of increasing disruption and distortion”", note:"IOM’s 2026 overview, which includes displacement linked to disasters and climate change."}
   ]
  },
  /* ===================== LESSON 12 · Trafficking and smuggling ===================== */
  {id:"e2u10-l12", title:"Trafficking and smuggling, and every lens together", minutes:65,
   hook:{q:"A man pays someone to help him cross a border without papers. On arrival he is free to go wherever he likes. Under the international definitions, what has the helper done?", options:["Human trafficking","Migrant smuggling","Nothing illegal","Both trafficking and smuggling"], answer:1, reveal:"**Migrant smuggling.** Arranging someone’s illegal entry into a country for money is smuggling. It becomes trafficking only if people are exploited, for example held and forced to work. This lesson explains the legal difference, and then brings all the lenses of this unit together."},
   goals:[
     "Break a case into the three elements of trafficking: act, means and purpose",
     "Tell human trafficking from migrant smuggling using the two 2000 Palermo Protocols",
     "Explain how smuggling can turn into trafficking",
     "Explain one move with several lenses from this unit"
   ],
   learn:[
    {h:"Trafficking: act, means and purpose", body:[
      "Trafficking and smuggling are different crimes. They are defined in two protocols that the UN General Assembly adopted on November 15, 2000, together with the UN Convention against Transnational Organized Crime. These are often called the **Palermo Protocols**.",
      "**[[human-trafficking|Trafficking in persons]]** has three elements. The first is an **act**: recruiting, transporting, transferring, harboring or receiving people. The second is a **means**: threat or use of force or other coercion, abduction, fraud, deception, abuse of power or of a position of vulnerability, or payments to someone who controls the person. The third is a **purpose**, which is **exploitation**. Examples are sexual exploitation, forced labor, slavery or the removal of organs.",
      {fig:'<svg viewBox="0 0 340 412"><defs><marker id="e2u10-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="4" y="4" width="332" height="236" rx="12" stroke-width="1.5"/><text x="170" y="28" text-anchor="middle">Human trafficking</text><rect class="d-rose" x="12" y="42" width="94" height="132" rx="8" stroke-width="2"/><text x="59" y="64" text-anchor="middle">Act</text><text class="s" x="59" y="86" text-anchor="middle">recruit,</text><text class="s" x="59" y="102" text-anchor="middle">transport,</text><text class="s" x="59" y="118" text-anchor="middle">transfer,</text><text class="s" x="59" y="134" text-anchor="middle">harbor or</text><text class="s" x="59" y="150" text-anchor="middle">receive</text><rect class="d-gold" x="123" y="42" width="94" height="132" rx="8" stroke-width="2"/><text x="170" y="64" text-anchor="middle">Means</text><text class="s" x="170" y="86" text-anchor="middle">force,</text><text class="s" x="170" y="102" text-anchor="middle">coercion,</text><text class="s" x="170" y="118" text-anchor="middle">fraud,</text><text class="s" x="170" y="134" text-anchor="middle">deception,</text><text class="s" x="170" y="150" text-anchor="middle">abuse of</text><text class="s" x="170" y="166" text-anchor="middle">vulnerability</text><rect class="d-lup" x="234" y="42" width="94" height="132" rx="8" stroke-width="2"/><text x="281" y="64" text-anchor="middle">Purpose</text><text class="s" x="281" y="102" text-anchor="middle">exploitation</text><path class="d-ink" d="M106 108L121 108" fill="none" stroke-width="2" marker-end="url(#e2u10-l5-a)"/><path class="d-ink" d="M217 108L232 108" fill="none" stroke-width="2" marker-end="url(#e2u10-l5-a)"/><text class="s" x="170" y="198" text-anchor="middle">For children, no “means” is needed</text><text class="s" x="170" y="218" text-anchor="middle">Can happen inside one country</text><rect class="d-panel" x="4" y="252" width="332" height="156" rx="12" stroke-width="1.5"/><text x="170" y="276" text-anchor="middle">Migrant smuggling</text><rect class="d-sage" x="12" y="288" width="316" height="62" rx="8" stroke-width="2"/><text class="s" x="170" y="310" text-anchor="middle">Procuring someone’s illegal entry into a</text><text class="s" x="170" y="326" text-anchor="middle">country they aren’t a national or resident of,</text><text class="s" x="170" y="342" text-anchor="middle">for a financial or other material benefit</text><text class="s" x="170" y="374" text-anchor="middle">Always crosses a border</text><text class="s" x="170" y="394" text-anchor="middle">Not defined by exploitation</text></svg>', alt:"Two panels. Human trafficking: three boxes linked by arrows. Act: recruit, transport, transfer, harbor or receive. Means: force, coercion, fraud, deception, abuse of vulnerability. Purpose: exploitation. Notes: for children, no means is needed; can happen inside one country. Migrant smuggling: procuring someone’s illegal entry into a country they aren’t a national or resident of, for a financial or other material benefit. Notes: always crosses a border; not defined by exploitation.", cap:"The two Palermo Protocols (2000) define trafficking by act, means and purpose, and smuggling by illegal entry for profit."},
      "Where any of those means is used, the victim’s **consent** to the intended exploitation is irrelevant. For **children** (anyone under 18), no means is needed at all: recruiting or moving a child for exploitation is trafficking. And trafficking **doesn’t require crossing a border**; it can happen entirely inside one country.",
      {h:"Your turn 1"},
      "In your notes, write the act, the means and the purpose in this invented case. Is it trafficking? Does it matter that no border was crossed? The answer is at the start of the next part.",
      {ex:"A man offers teenage boys from a poor district paid work on fishing boats. He takes them to a port in the same country, takes their phones and makes them work for no pay.", label:"Your turn 1: the case"}
    ]},
    {h:"Smuggling: illegal entry for profit", body:[
      "**Answer to Your turn 1.** Act: recruiting and transporting the boys. Means: deception (a false promise of paid work), and control by taking their phones. Purpose: exploitation through forced labor. It is trafficking. No border is needed, and because the boys are under 18, no means would even be needed.",
      "The Smuggling Protocol defines **[[migrant-smuggling|migrant smuggling]]** as procuring someone’s illegal entry into a country of which they are not a national or permanent resident. The smuggler does it to obtain a financial or other material benefit. It always involves crossing a border, and the migrant usually agrees to it. The Protocol says migrants shall not become liable to criminal prosecution **under the Protocol** for having been smuggled. It asks states to protect smuggled migrants’ rights, including the right to life.",
      {table:[["","Trafficking","Smuggling"],["Core of the crime","Exploiting a person","Procuring illegal entry for profit"],["Border crossing","Not required","Always"],["Consent","Irrelevant if means are used; never relevant for children","The migrant usually agrees"]]},
      {h:"Your turn 2"},
      "In your notes, write **trafficking**, **smuggling**, **both** or **neither** for each invented case, with a few words on why. (1) A woman pays a driver to take her across a border at night; he leaves her in the next town. (2) A woman is promised a hotel job abroad, travels on a real visa, and is then locked in and forced to work. (3) A man is driven across a border without papers for a fee, then held in a house until his family pays more. (4) A student flies abroad with a valid study visa. The answer is at the start of the next part."
    ]},
    {h:"When smuggling becomes trafficking", body:[
      "**Answer to Your turn 2.** (1) Smuggling: illegal entry for payment, then she is free. (2) Trafficking: deception and force for exploitation; the legal entry doesn’t change that. (3) Both: smuggling, then holding him to extract more money and control him. (4) Neither: a legal move.",
      "The two can overlap. A journey that starts as smuggling can turn into trafficking. This happens if, on arrival, people are held, deceived or forced to work off an inflated debt. Neither protocol changes the right to seek asylum. The Trafficking Protocol states that it doesn’t affect states’ obligations under international law, including the principle of [[non-refoulement]]. This principle says that no one may be sent back to a place where they would face persecution or other serious harm. Unit 26 covers it in detail; you don’t need more for this lesson.",
      {warn:"Don’t call a person “illegal”, and don’t assume every irregular migrant was trafficked or every smuggled migrant is a criminal. Use the precise term. If you or someone you know may be in danger, contact local emergency services or a trusted support organization."},
    ]},
    {h:"Riverbend through every lens", body:[
      "Each lens in this unit is true to part of Riverbend’s story; none tells all of it. Here are the first five lenses, from the opening lessons of the unit.",
      {table:[["Lens","What it sees in Riverbend","What it can miss"],["Ravenstein and Lee","Sami’s short, step-by-step move; pluses and minuses","How factors combine; why Omar can’t go"],["Neoclassical","Wage gaps and expected income","Families, states, networks"],["NELM","Lina’s move as family risk-spreading","Conflict and power inside the family"],["Dual labor market","Demand for care workers abroad","Why Riverbend, and not elsewhere"],["Historical-structural","Land sold to an export farm; old colonial ties","People’s own choices"]]}
    ]},
    {h:"Four more lenses, and combining them", body:[
      "The later lessons added four more lenses.",
      {table:[["Lens","What it sees in Riverbend","What it can miss"],["Networks and systems","Rosa’s help; the chain that follows","Why flows slow or stop"],["Aspirations and capabilities","Who wants to go, who can, who stays","Moves that are partly chosen, partly forced"],["Gender and care","Lina’s care chain; Nadia’s unpaid work","Needs other lenses for causes"],["Environment","Droughts as one driver among many","Why one family leaves in a drought and another stays"]]},
      {key:"Good explanations of migration combine lenses. They show people with hopes and abilities, inside families and networks. And they show how labor markets, history, gender, environment and the law shape those people."}
    ]},
    {h:"Use the lenses on Hana", body:[
      {h:"Your turn 3"},
      "Explain Hana’s move with three lenses from this unit. In your notes, write 3–5 sentences. Checklist: (1) use three different lenses and name each one; (2) give one fact from her story for each lens; (3) end with one sentence on what combining them shows. A model answer is at the start of the next part.",
      {ex:"Hana trained as a nurse in the capital and has worked at the district clinic for three years. Now she has an offer from a hospital abroad that recruits nurses. Her family helped pay her fees and expects her to send money home. Two classmates already work at the same hospital and have offered her a room.", label:"Your turn 3: Hana (invented)"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** Dual labor market: the hospital abroad recruits nurses, so there is demand at the destination. NELM: her family invested in her training and expects remittances, so the move is a family strategy. Networks: two classmates offer her a room and inside knowledge, which lowers her costs and risks. Combining the lenses shows that the job, the family and the friends all had to be in place; any one alone wouldn’t explain the move."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Trafficking and smuggling are the same crime.","Trafficking is about exploiting a person; smuggling is about illegal entry for profit."],["Trafficking always crosses a border.","It can happen entirely inside one country."],["A person who agreed to the journey can’t be trafficked.","Consent doesn’t count where force, deception or abuse of vulnerability is used, and never for children."],["Smuggled migrants are criminals under the Protocol.","The Smuggling Protocol says migrants shall not be prosecuted under it for having been smuggled."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["human-trafficking","migrant-smuggling","non-refoulement"]}
    ]}
   ],
   try:[
    {id:"e2u10-l12-x1", after:0, type:"mcq", q:"An adult woman answers an advertisement for restaurant work in a city in her own country. On arrival, her employer takes her ID card and forces her to work long hours for no pay. Under the Trafficking Protocol, is this trafficking?", options:[
      {t:"Yes: there is an act, a means (deception and control) and a purpose (exploitation).", ok:true, why:"Right. Recruiting her is the act, the false job offer and taking her ID are means, and forced labor is the purpose. No border is needed."},
      {t:"No: she crossed no border.", why:"Trafficking can happen entirely inside one country."},
      {t:"No: she agreed to take the job.", why:"She agreed to a real restaurant job, not to forced labor. Where deception is used, consent to the exploitation doesn’t count."},
      {t:"No: trafficking only applies to children.", why:"Trafficking applies to adults too. For children, no means is needed; for adults, a means such as deception is needed, and here there is one."}
    ]},
    {id:"e2u10-l5-x3", after:1, type:"sort", q:"Under the two 2000 Palermo Protocols, is each statement true of **trafficking** (not smuggling) or of **smuggling** (not trafficking)?", buckets:["Trafficking","Smuggling"], items:[
      {t:"It can happen entirely inside one country.", b:0, why:"Trafficking doesn’t require crossing a border."},
      {t:"It always involves crossing an international border.", b:1, why:"Smuggling is defined around illegal entry into another country."},
      {t:"Its purpose is always exploitation.", b:0, why:"Exploitation is the purpose element of trafficking."},
      {t:"It is defined as procuring someone’s illegal entry in order to get money or another material benefit.", b:1, why:"That is the Smuggling Protocol’s definition."},
      {t:"For a child, it applies even if no force, fraud or deception was used.", b:0, why:"Under the Trafficking Protocol, no means is needed when the victim is under 18."},
      {t:"Exploitation is not part of its legal definition.", b:1, why:"The Smuggling Protocol defines smuggling by illegal entry for profit. Trafficking, by contrast, always has exploitation as its purpose."},
      {t:"Its protocol says migrants shall not be prosecuted under it for having been its object.", b:1, why:"That is Article 5 of the Smuggling Protocol. (Other rules protect trafficking victims, but this wording is the Smuggling Protocol’s.)"}
    ]},
    {id:"e2u10-l5-x8", after:2, type:"explain", q:"Explain the difference between migrant smuggling and human trafficking under the 2000 Palermo Protocols. Also explain how a journey that starts as smuggling could become trafficking.", size:"4–5 sentences", model:"Migrant smuggling is procuring someone’s illegal entry into a country where they are not a national or permanent resident, for a financial or other material benefit. It always involves crossing a border, and the migrant usually agrees. Trafficking is about exploiting a person. It has three elements. The first is an act, such as recruiting or transporting. The second is a means, such as force, deception or abuse of vulnerability. The third is a purpose of exploitation. It needs no border crossing, and where those means are used, consent is irrelevant. A smuggling journey becomes trafficking if, on arrival, people are held, deceived or forced to work off an inflated debt.", points:["Defines smuggling as procuring illegal entry for profit, always across a border", "Gives the three elements of trafficking (act, means, purpose)", "Notes that trafficking needs no border and consent is irrelevant when the means are used", "Explains how smuggling can turn into trafficking"]},
    {id:"e2u10-l5-x6", after:4, type:"match", q:"Match each lens to what it notices most in Riverbend.", pairs:[
      ["NELM","Lina’s family planned her move to protect itself from failed harvests","The household spreading risk is NELM’s focus."],
      ["Dual labor market","Families in the rich city need care workers that local workers rarely become","Demand for low-status jobs at the destination is Piore’s focus."],
      ["Networks","Rosa found Lina her first job and room","Personal ties lowering costs and risks are network theory’s focus."],
      ["Aspirations and capabilities","Omar wants to go but can’t; Nadia could go but stays","Wanting and being able, including staying, are de Haas’s focus."],
      ["Gender and care","Nadia looks after Lina’s children while Lina cares for others’ children","Care chains and gendered roles are the focus of gender research."]
    ]},
    {id:"e2u10-l5-x7", after:4, type:"spot", q:"Tap each claim in this news paragraph that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Human trafficking can take place without anyone crossing a border.", flag:false, why:"Accurate. Trafficking can happen entirely within one country."},
      " ",
      {t:"Smuggling and trafficking are just two words for the same crime.", flag:true, why:"Inaccurate. They are defined separately. Trafficking is defined by an act, means and an exploitative purpose. Smuggling is defined by procuring illegal entry for profit."},
      " ",
      {t:"Most people who move because of environmental change stay within their own country.", flag:false, why:"Accurate. Most environment-related movement is internal and short-distance."},
      " ",
      {t:"Under the 1951 Convention, anyone fleeing a flood is automatically a refugee.", flag:true, why:"Inaccurate. Environmental reasons are not among the grounds in the Convention. Some people may qualify for other reasons, but not automatically."},
      " ",
      {t:"Fiji adopted national guidelines on planned relocation in 2018.", flag:false, why:"Accurate. Fiji’s Planned Relocation Guidelines date from 2018."},
      " ",
      {t:"Women have recently become a large majority of the world’s international migrants.", flag:true, why:"Inaccurate. UN DESA puts women and girls at 48% in 2024."}
    ]},
   ],
   apply:{
    intro:"Bring the whole unit together. Keep your notes private unless you choose to share them. Never ask anyone about their legal status.",
    tasks:[
     {t:"Spot the framing in one migration story", how:[
       "Find one news story about climate and migration, or about trafficking or smuggling.",
       "Check its words: does it say “climate refugee”, “illegal”, or mix up trafficking and smuggling? Note each term and whether it is used precisely.",
       "Write which theory or theories from this unit the story seems to assume, and one voice or fact it leaves out."
     ], write:"The story… Terms used and whether they’re precise… Theories it assumes… What’s missing…"},
     {t:"Explain one move with three lenses", how:[
       "Choose one migration you know well (from your notes in earlier lessons, a real case you read about, or fiction).",
       "Explain it in three short paragraphs, each using a different lens from this unit.",
       "Finish with one sentence on what you understand now that one lens alone would have missed."
     ], write:"The move… Lens 1… Lens 2… Lens 3… What combining them shows…"},
    ],
    proof:"A note with two things. First, one migration news story, checked for precise terms and assumed theories. Second, one migration explained through three lenses, with a sentence on what combining them adds."
   },
   read:[
    {book:"imis", where:"Chapter 12 “Irregular Migration” (Sarah Spencer and Anna Triandafyllidou)", note:"Read it for how irregularity is produced by rules and how smuggling fits in."}
   ]
  }
  ],
  checkpoint:["e2u10-q02","e2u10-q05","e2u10-q11","e2u10-q14","e2u10-q16","e2u10-q20","e2u10-q26","e2u10-q31","e2u10-q34","e2u10-q38","e2u10-q41","e2u10-q44"],
  cpBank:[
   {id:"e2u10-cp01", lesson:"e2u10-l6", level:1, q:"Ilse is thinking about a job in the city. But her mountain village has a close community where everyone helps each other, and she doesn’t want to lose that. In Lee’s model, the community is…", options:[
     {t:"an intervening obstacle", why:"Intervening obstacles stand between origin and destination, such as distance, cost or visa rules. The community is part of where Ilse lives now."},
     {t:"a plus at the origin", ok:true, why:"Right. Lee showed that origins also hold people. A close community is a factor at the origin that makes staying attractive."},
     {t:"a minus at the destination", why:"The community is in her village, not in the city she might move to."},
     {t:"a counter-stream", why:"A counter-stream is a smaller flow of people moving in the opposite direction. It isn’t a reason one person stays."}]},
   {id:"e2u10-cp02", lesson:"e2u10-l9", level:1, q:"Mariam has saved enough for the journey and has a job offer abroad. She very much wants to go, but her government refuses to give her an exit permit. In de Haas’s framework, Mariam is an example of…", options:[
     {t:"voluntary immobility", why:"Voluntary immobility is choosing to stay when you could move. Mariam wants to go, and a rule stops her."},
     {t:"acquiescent immobility", why:"Acquiescent immobility is neither wanting to move nor being able to. Mariam does want to move."},
     {t:"involuntary immobility", ok:true, why:"Correct. She has money and an offer, but a rule blocks her: a lack of negative liberty. Wanting to move without being able to is involuntary immobility, Carling’s term."},
     {t:"voluntary mobility", why:"Voluntary mobility means wanting to move and being able to. The exit rule means she isn’t able to go."}]},
   {id:"e2u10-cp03", lesson:"e2u10-l12", level:1, q:"A 16-year-old girl is recruited in her country’s capital with a false promise of a store job. She is taken to a factory in another city of the same country and forced to work without pay. How is this best described?", options:[
     {t:"Migrant smuggling", why:"Smuggling is procuring someone’s illegal entry into another country for profit. No border was crossed here."},
     {t:"Not a crime under the Palermo Protocols, because no border was crossed", why:"Trafficking doesn’t require crossing a border. It can happen entirely inside one country."},
     {t:"Irregular migration", why:"Irregular migration is about moving outside the rules on entry or exit. This case is about exploiting a person."},
     {t:"Trafficking in persons", ok:true, why:"Yes. She was recruited and moved (act), by deception (means), for forced labor (purpose). For a child, no means is even needed, and no border is required."}]},
   {id:"e2u10-cp04", lesson:"e2u10-l2", level:2, q:"Invented figures. Arturo earns 150 a month on a farm. City jobs pay 500 a month, but only 25% of newcomers find one. Using the simple Harris–Todaro model, what is his expected city income, and what does the model predict?", options:[
     {t:"125; he stays, because 125 is less than his farm income", ok:true, why:"Correct. Expected income = 500 × 0.25 = 125. Since 125 is below 150, the simple model predicts he stays."},
     {t:"125; he moves, because city wages are higher than farm wages", why:"The calculation is right, but the model compares expected income (125) with his current income (150), not the city wage itself."},
     {t:"500; he moves, because 500 is more than 150", why:"The model uses expected income: the wage multiplied by the chance of getting a job, not the wage alone."},
     {t:"375; he moves, because 375 is more than 150", why:"375 is 500 − 125. Expected income is the wage times the chance of a job: 500 × 0.25 = 125."}]},
   {id:"e2u10-cp05", lesson:"e2u10-l8", level:2, q:"In a rich city, local graduates compete for secure, well-paid hospital posts. Meanwhile, food-processing plants can’t find local workers for insecure, low-paid night shifts, so they recruit abroad. Which theory explains this best?", options:[
     {t:"The new economics of labor migration", why:"NELM explains migration as household risk-spreading at the origin. This case is about employers’ demand at the destination."},
     {t:"Cumulative causation", why:"Cumulative causation is migration feeding itself through networks and other changes. It doesn’t explain why employers need migrants for certain jobs."},
     {t:"Dual labor market theory", ok:true, why:"Right. Piore argued that rich economies split into a secure primary sector and an insecure secondary sector that local workers avoid, so employers recruit migrants."},
     {t:"Zelinsky’s mobility transition", why:"The mobility transition describes how types of movement change as societies modernize. It doesn’t explain demand for particular jobs."}]},
   {id:"e2u10-cp06", lesson:"e2u10-l3", level:2, q:"A researcher studies a region where news and money from city migrants shape who leaves the villages next. Goods and ideas flow both ways between villages and cities. Which approach is she using?", options:[
     {t:"A migration systems approach", ok:true, why:"Yes. Mabogunje described villages and cities linked by flows of people, money, goods and information, with feedback shaping later migration."},
     {t:"Ravenstein’s idea of step migration", why:"Step migration is people moving in stages, village to town to city. It doesn’t focus on two-way flows and feedback."},
     {t:"Neoclassical micro theory", why:"Neoclassical micro theory pictures individuals weighing costs and returns. It doesn’t look at feedback across a whole region."},
     {t:"The trapped-population idea", why:"Trapped populations are people too poor or constrained to leave places becoming dangerous. That isn’t this study’s focus."}]},
   {id:"e2u10-cp07", lesson:"e2u10-l10", level:2, q:"After a rich country opens visas for software graduates, enrollment in software degrees in Country C doubles. Only a small share of the new graduates leave. Which idea does this support?", options:[
     {t:"Brain drain", why:"Brain drain stresses loss of skilled people. Here the chance to emigrate has increased the number of skilled people, and most stay."},
     {t:"Brain gain (the incentive effect)", ok:true, why:"Correct. When a qualification can pay well abroad, more people study for it. If not all leave, the home country can end up with more skilled people."},
     {t:"Brain waste", why:"Brain waste is skilled migrants working far below their training. Nothing here describes graduates in the wrong jobs."},
     {t:"The migration hump at middle incomes", why:"The migration hump describes emigration rising and then falling as incomes grow. This case is about how emigration chances change education choices."}]},
   {id:"e2u10-cp08", lesson:"e2u10-l11", level:2, q:"As droughts grow worse in a district, better-off families move to nearby towns. The poorest households cannot afford to leave, though staying is becoming dangerous. What do researchers call the poorest households?", options:[
     {t:"Climate refugees under the 1951 Convention", why:"They haven’t left, and “climate refugee” isn’t a legal category under the 1951 Convention."},
     {t:"A planned relocation", why:"Planned relocation is an organized move of a whole community. These households are unable to move at all."},
     {t:"Circular migrants", why:"Circular migrants move back and forth repeatedly. These households can’t move."},
     {t:"A trapped population", ok:true, why:"Right. The Foresight report (2011) warned of trapped populations: people too poor or constrained to leave places becoming more dangerous."}]},
   {id:"e2u10-cp09", lesson:"e2u10-l9", level:3, q:"Two equally poor villages suffer the same drought. Many people leave Village X; almost nobody leaves Village Y. Village X has a new road to the city and many relatives already living there. What explains the difference best?", options:[
     {t:"The push factors must have been stronger in Village X", why:"The drought and poverty were the same. Push–pull can’t explain why the same push leads to different outcomes."},
     {t:"People in Village Y lack initiative", why:"Staying isn’t a sign of lacking initiative. Many people want to move but can’t, and others choose to stay."},
     {t:"Ravenstein’s laws say drought always causes migration", why:"Ravenstein’s patterns are generalizations, not laws of nature. He did not say that drought always causes migration."},
     {t:"The road and contacts give people in X the capability to move, which push–pull alone can’t explain", ok:true, why:"Correct. Networks lower costs and risks, and roads make moving possible. Migration needs capabilities as well as reasons, the gap in simple push–pull thinking."}]},
   {id:"e2u10-cp10", lesson:"e2u10-l3", level:3, q:"In a village, families with migrants abroad build brick houses. Families without migrants begin to feel poor and send someone too. Within a decade, going abroad has become the normal step after school. Which pair of ideas describes this?", options:[
     {t:"Neoclassical wage convergence, and the migration hump", why:"Nothing here is about wages evening out or national income levels. The change comes from comparisons and changing norms inside the village."},
     {t:"Relative deprivation, feeding cumulative causation and a culture of migration", ok:true, why:"Right. Stark and Taylor’s relative deprivation explains why non-migrant families feel poorer. Massey’s cumulative causation explains how each move makes later moves more likely, until migration becomes a normal step."},
     {t:"The dual labor market, and brain gain", why:"The dual labor market is about employers’ demand at the destination, and brain gain is about education incentives. Neither describes this village process."},
     {t:"Push–pull, and step migration", why:"Push–pull lists factors but doesn’t explain how migration feeds itself. Step migration is about moving in stages."}]},
   {id:"e2u10-cp11", lesson:"e2u10-l4", level:3, q:"A low-income country builds roads and schools. Over 15 years, average income rises from about US$2,000 to US$4,000 a year (PPP), and emigration rises too. Which interpretation is most careful?", options:[
     {t:"Development has failed in this country, so people are leaving to escape it", why:"Rising emigration at low incomes does not mean that development failed. It often comes with rising incomes and education."},
     {t:"It disproves the migration hump, which says emigration falls as incomes rise", why:"The hump says emigration first rises with income in poor countries and slows only after about US$5,000 (PPP). A rise between US$2,000 and US$4,000 is what it predicts."},
     {t:"Emigration rose because the poorest people are the most likely to move abroad", why:"The poorest rarely move furthest, because moving costs money and needs contacts and documents."},
     {t:"It fits the hump’s rising side, but a cross-country pattern can’t forecast one country", ok:true, why:"Yes. At low incomes, development raises both capabilities (what people can do) and aspirations (what they hope for). But the hump comes mostly from comparing countries, and a pattern across countries doesn’t automatically show what one country will do over time."}]},
   {id:"e2u10-cp12", lesson:"e2u10-l11", level:3, q:"After floods destroy their crops, a family sends one son to work in the capital while the others stay and rebuild. The money he sends pays for repairs and seed. Which combination of ideas fits best?", options:[
     {t:"The environment as one driver among several, with the household spreading risk (NELM)", ok:true, why:"Right. The floods combined with the family’s need for income. Sending one member to earn elsewhere, with remittances supporting those who stay, is NELM’s household strategy. And the move is internal, as most such moves are."},
     {t:"He is a climate refugee under the 1951 Convention", why:"Floods are not persecution for a Convention reason, and he hasn’t left his country. “Climate refugee” isn’t a legal category."},
     {t:"A neoclassical choice in which the floods played no part", why:"The floods clearly shaped the decision. Neoclassical theory also pictures a lone individual, while here the family planned the move together."},
     {t:"A planned relocation of the whole community", why:"Planned relocation moves a whole community. Here one person moved while the family stayed."}]}
  ],
  codex:[
   {id:"why-people-move", title:"Why people move: theories of migration", aka:["migration theory","theories of migration","migration drivers"], tags:["migration","theory","foundations"],
    summary:"A map of the main theories of why people migrate and why most stay, each working at a different scale, and why researchers combine them.",
    levels:{
     starter:[
      "People move for many reasons: work, family, study, safety, love, adventure. **Theories of migration** look for the patterns behind those reasons, so we can explain who moves, where they go, and why most people stay.",
      "Think of the theories as lenses. One looks at a single person weighing up wages. Another looks at a family sharing risks. Others look at employers who need workers, at friends and relatives who help each other move, at the history that links countries, or at what people hope for and are able to do.",
      "No single theory explains every migration. A nurse recruited abroad, a student, a family fleeing a war and a farmer moving to a nearby town after a drought all need different explanations, and one move often needs several.",
      {key:"Migration theories are lenses, not rivals: each answers a different question at a different scale."}
     ],
     builder:[
      "The main families of theory, roughly in the order they were developed:",
      {table:[["Theory","Main idea","Scale"],["Ravenstein, Lee (push–pull)","Factors at origin and destination, obstacles, personal factors","Individual"],["Neoclassical","Wage gaps and expected income","Individual and economy"],["NELM","Households spread risk and raise income","Household"],["Dual labor market","Rich economies’ demand for low-status jobs","Labor market"],["Historical-structural","Unequal world economy, colonial links","World system"],["Networks, cumulative causation","Ties lower costs; migration feeds itself","Community"],["Migration systems","Places linked by many flows, with feedback","Region"],["Aspirations–capabilities","Wanting and being able, including staying","Individual in context"]]},
      "Cross-cutting lenses add gender (who moves, who cares, who decides), environment (one driver among many) and coercion (trafficking, forced displacement).",
      "**How to use them.** Start with one real move and ask a question at each scale: what did the person want and what could they do; what did the family decide and why; which jobs or rules were waiting at the destination; what history or network linked the two places. Then ask what none of the answers covers. A good explanation usually needs two or three lenses, and says which one carries most weight in that case.",
      "Researchers today often speak of **migration drivers**: conditions that combine to shape aspirations and capabilities. The open-access *Introduction to Migration Studies* (2022), Chapter 3, by Mathias Czaika and Constantin Reinprecht, is a good overview."
     ],
     pro:[
      "Douglas Massey and colleagues’ “Theories of International Migration: A Review and Appraisal” (*Population and Development Review*, 1993) is the classic comparison. It separates theories of **initiation** (why migration starts: neoclassical, NELM, dual labor market, world-systems) from theories of **perpetuation** (why it continues: networks, institutions, cumulative causation, migration systems) and argues they are complementary.",
      "Later work criticized the field for treating staying as the default and for separating “economic” from “forced” migration too sharply. Hein de Haas’s aspirations–capabilities framework (2021) and the drivers approach respond to both problems, and stress that development, states and labor markets shape mobility as much as individual choices do.",
      "Three cautions for professionals. Theories developed from one corridor (often Mexico–United States or Europe) may not travel. Cross-country patterns don’t automatically describe change within one country (the migration hump debate). And causal claims in policy (“pull factors”, “root causes”) need evidence, not only a theory that makes them plausible."
     ]
    },
    related:["push-pull-theories","economic-migration-theories","migration-networks","aspirations-capabilities","migration-and-development-hump","gender-and-migration","climate-and-mobility","trafficking-and-smuggling"],
    read:[{book:"imis", where:"Chapter 3 “Migration Drivers: Why Do People Migrate?”"}],
    sources:[{t:"Massey et al., “Theories of International Migration: A Review and Appraisal”, Population and Development Review 19(3), 1993 (DOI)", url:"https://doi.org/10.2307/2938462"},{t:"Czaika and Reinprecht, “Migration Drivers: Why Do People Migrate?”, in Introduction to Migration Studies (Springer, 2022, CC BY 4.0) (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_3"},{t:"de Haas, “A theory of migration: the aspirations-capabilities framework”, Comparative Migration Studies 9, 8 (2021)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7902564/"}],
    checked:"2026-11"},

   {id:"push-pull-theories", title:"Ravenstein’s laws and Lee’s push–pull model", aka:["push and pull","laws of migration","Ravenstein","Everett Lee","intervening obstacles"], tags:["migration","theory","thinkers"],
    summary:"Ravenstein’s 19th-century generalizations from census data and Lee’s 1966 model of origin and destination factors, intervening obstacles and personal factors, with their critiques.",
    levels:{
     starter:[
      "In 1885 the geographer **E. G. Ravenstein** used the United Kingdom’s 1881 census, which recorded where people were born and where they lived, to find patterns in migration. He called them “laws”: most people move only short distances, they often move in steps (village to town to city), long-distance migrants head for big cities, every flow has a smaller counter-flow, and the main motive is to better oneself.",
      "In 1966 **Everett Lee** turned these ideas into a simple model. Every move involves factors at the **origin** (some holding people, some repelling them), factors at the **destination**, **intervening obstacles** in between (distance, cost, borders) and **personal factors** (age, family, skills).",
      "This is the classic “push and pull” picture. It is a useful checklist, but researchers say it lists causes without explaining how they work together."
     ],
     builder:[
      "**Ravenstein’s papers.** “The Laws of Migration” appeared in the *Journal of the Statistical Society of London* (1885) and, with data from more countries, in the *Journal of the Royal Statistical Society* (1889). Summaries number the laws differently; the main ones concern distance, steps, streams and counter-streams, rural people moving more than town people, women moving more over short distances and men more often abroad, migration growing with industry and transport, and the dominance of economic motives.",
      "**Lee’s model** (“A Theory of Migration”, *Demography*, 1966) marks factors at origin and destination as **+** (holding or attracting), **−** (repelling) or **0** (neutral). Two points are often missed: origins hold people as well as pushing them, and what matters is what people **perceive** about a destination.",
      "**Lee’s hypotheses** cover volume (more migration with greater differences between places and people, lower obstacles and good economic times), streams and counter-streams, and **selection**: migrants answering strong attractions tend to be positively selected; those escaping strong minuses less so.",
      "**Using it well.** Treat it as a checklist for one case, then ask what it leaves out: who decided, who helped, what rules applied, and why others in the same situation stayed."
     ],
     pro:[
      "**Critiques.** Ronald Skeldon called push–pull theory “a platitude at best”, and Hein de Haas argues that push–pull models list static factors without specifying how they interact, and can’t explain why the same factors produce migration in some cases and not others. Push and pull are often two descriptions of the same gap. The model is individualistic: it leaves out states, recruiters, employers and the history linking places. And it predicts that the poorest should move most, which evidence contradicts: migration needs resources.",
      "**What survives.** Several Ravenstein patterns remain well supported: internal migration far outnumbers international, short moves outnumber long ones, and counter-streams (return and onward migration) are common. Step migration is harder to pin down: Ravenstein described it partly as a population-level ripple (people near a growing town move in, and their places are filled from farther away), while later writers often read it as individuals moving in stages; historical studies test both readings.",
      "**Language.** “Pull factor” is common in policy debate as a claim that a policy attracts migrants. Treat it as a causal hypothesis that needs evidence on that policy, not as an established finding of migration theory."
     ]
    },
    related:["why-people-move","economic-migration-theories","aspirations-capabilities","demography"],
    read:[{book:"soc", where:"Chapter 20, Section 20.1 “Demography and Population”"}],
    sources:[{t:"Ravenstein, “The Laws of Migration”, Journal of the Statistical Society of London 48(2), 1885 (DOI)", url:"https://doi.org/10.2307/2979181"},{t:"Ravenstein, “The Laws of Migration”, Journal of the Royal Statistical Society 52(2), 1889 (DOI)", url:"https://doi.org/10.2307/2979333"},{t:"Lee, “A Theory of Migration”, Demography 3(1), 1966, pp. 47–57 (DOI)", url:"https://doi.org/10.2307/2060063"}],
    checked:"2026-11"},

   {id:"economic-migration-theories", title:"Economic and structural theories of migration", aka:["neoclassical migration theory","NELM","new economics of labor migration","dual labor market","Harris–Todaro","world-systems and migration","historical-structural theory"], tags:["migration","theory","economics"],
    summary:"Four ways of explaining labor migration: wage gaps and expected income, household risk strategies, rich economies’ demand for workers, and the unequal world economy.",
    levels:{
     starter:[
      "Four big theories explain why people move for work.",
      {list:[
        "**Neoclassical theory**: people move from low-wage to high-wage places, if the expected gain is bigger than the cost.",
        "**The new economics of labor migration (NELM)**: families send a member away to spread risk, like planting several crops, and to raise money for things they need.",
        "**Dual labor market theory**: rich economies have jobs local workers avoid (insecure, low-paid, low-status), so employers recruit migrants.",
        "**Historical-structural views**: an unequal world economy, shaped by colonial history and trade, uproots people and links particular places."
      ]},
      "Each looks at a different level: the individual, the family, the labor market and the world. Together they explain much more than any one alone.",
      "A simple test: if you can only explain a move by saying “wages are higher there”, you are using one lens. Ask also who decided, who was hiring, and what linked the two places."
     ],
     builder:[
      "**Neoclassical.** At the macro level, W. Arthur Lewis (1954) modeled workers moving from a low-productivity farm sector into industry. At the micro level, Larry Sjaastad (1962) treated migration as an investment in human capital. Michael Todaro (1969) and John Harris and Todaro (1970) explained continued rural–urban migration despite urban unemployment with **expected income**: city wage × probability of finding a job. Worked example: a wage of 300 with a 40% chance gives 120.",
      "**NELM.** Oded Stark and David Bloom (*American Economic Review*, 1985) made the household the decision-maker, with migration as a response to risk and to missing insurance and credit markets. Remittances are central. Stark and J. Edward Taylor (1989) added **relative deprivation**: households compare themselves with others in their community.",
      "**Dual labor market.** Michael Piore’s *Birds of Passage* (1979) argued that demand drives migration: segmented labor markets have a secondary sector of insecure, low-status jobs. Employers avoid raising bottom wages because wages signal status (raising them pushes up the whole ladder), and the groups who once filled such jobs became fewer. Target-earning migrants may accept them.",
      "**Historical-structural.** Building on dependency and world-systems theory (Wallerstein), these views see capitalist penetration of rural areas uprooting people, and colonial, trade and investment links channeling them. Saskia Sassen’s *The Mobility of Labor and Capital* (1988) and Castles and Kosack (1973) are key works."
     ],
     pro:[
      "**Critiques.** Neoclassical theory can’t explain why the poorest rarely move most, why migration persists after wage convergence, or why most people with large wage gains available stay; it underplays states and networks. NELM can idealize the household, ignoring gendered and generational power, and has been tested mostly in rural, lower-income settings. Dual labor market theory explains demand but not origins, and “temporary” migrants often settle; immigration levels also vary across similar economies because of policy. Historical-structural approaches risk structural determinism (migrants as pawns) and are hard to test.",
      "**Testing and synthesis.** Massey and colleagues (1993) argued the theories work at different levels and are not necessarily contradictory. A single corridor can show wage gaps, household strategy, sectoral demand and colonial ties all at once. Empirical work tests specific predictions: for example NELM’s claim that better local insurance or credit reduces migration, or Harris–Todaro’s claim about expected income.",
      "**Terminology.** “Neoclassical” here refers to economic theory based on individual optimization in markets; it is not the same as neoclassical realism in international relations. Some textbooks group dual labor market and world-systems theory together as “structural” theories."
     ]
    },
    related:["why-people-move","push-pull-theories","migration-networks","theories-global-inequality","remittances"],
    read:[{book:"imis", where:"Chapter 7 “Labour Migration”"}],
    sources:[{t:"Massey et al., “Theories of International Migration: A Review and Appraisal”, Population and Development Review, 1993 (DOI)", url:"https://doi.org/10.2307/2938462"},{t:"Czaika and Reinprecht, “Migration Drivers: Why Do People Migrate?” (2022, CC BY 4.0) (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_3"}],
    checked:"2026-11"},

   {id:"migration-networks", title:"Networks, chain migration, cumulative causation and migration systems", aka:["migrant networks","chain migration","cumulative causation","migration systems","social capital"], tags:["migration","theory","networks"],
    summary:"How personal ties lower the costs and risks of moving, how migration can feed itself, its limits, and how places are linked into migration systems.",
    levels:{
     starter:[
      "Moving is easier when someone you know has gone before. A cousin abroad can tell you where the jobs are, lend you money, and give you a place to sleep. These links are called **migration networks**.",
      "Each person who moves makes it easier for the next. This is **chain migration**: one person helps a relative, who helps a friend, and soon many people from one village live in the same city abroad.",
      "Over time, migration can **feed itself**. Money sent home builds houses that make other families want to send someone too, and going abroad can become a normal part of growing up. Researchers call this **cumulative causation**.",
      "But it doesn’t go on for ever: networks can weaken, exclude newcomers, or stop mattering when people have other options."
     ],
     builder:[
      "**Networks.** Massey and colleagues (1993) described migrant networks as sets of interpersonal ties of kinship, friendship and shared community origin linking migrants, former migrants and non-migrants. They are a form of social capital that lowers the costs and risks of moving, which is why migrants from one place cluster in particular destinations and jobs.",
      "**Chain migration.** John and Leatrice MacDonald (1964) defined it as movement in which prospective migrants learn of opportunities, get transport and have initial housing and work arranged through personal relationships with earlier migrants. In some political debates the phrase is used for family reunification; check the meaning.",
      "**Cumulative causation.** Gunnar Myrdal (1957) developed the idea of circular and cumulative causation in development economics; Douglas Massey (1990, *Population Index*) applied it to migration: each act of migration alters the social context of later decisions. Mechanisms include network growth, relative deprivation, a culture of migration, changes in land use and farming, the spread of education, and the labeling of “migrant jobs” at destination.",
      "**Migration systems.** Akin Mabogunje (1970) analyzed rural–urban migration in Africa as a system linking places through flows of people, money, goods and information, with feedback. Kritz, Lim and Zlotnik’s *International Migration Systems* (1992) extended the idea to groups of countries, for example the Gulf with South and Southeast Asia, or Pacific Island countries with New Zealand and Australia."
     ],
     pro:[
      "**Limits.** Elizabeth Fussell and Douglas Massey (2004) found cumulative causation much weaker in large Mexican cities than in rural towns, as urban dwellers had alternative networks and resources. Hein de Haas (2010, “The Internal Dynamics of Migration Processes”) argued network theories explain perpetuation but not decline, and that networks can produce negative feedback: established migrants may discourage or exploit newcomers, and information about hardship can deter.",
      "**Beyond kinship.** Later work stresses the **migration industry** and **migration infrastructure**: recruiters, brokers, lawyers, transport firms, digital platforms and smugglers who facilitate (and profit from) moves. These can substitute for kin networks or prey on those without them.",
      "**Systems critiques.** Oliver Bakewell, Hein de Haas and Agnieszka Kubal (2012) (“Migration systems, pioneer migrants and the role of agency”, *Journal of Critical Realism*) argued that migration systems theory explains how established systems continue better than how they start, and neglects the agency of pioneer migrants. Systems thinking remains useful for tracing feedback between flows of people, money and information, and for seeing policy (visas, recruitment agreements, free-movement areas) as part of the system."
     ]
    },
    related:["why-people-move","economic-migration-theories","aspirations-capabilities","transnationalism","remittances"],
    read:[{book:"imis", where:"Chapter 4 “Migration Infrastructures: How Do People Migrate?”"}],
    sources:[{t:"Massey, “Social Structure, Household Strategies, and the Cumulative Causation of Migration”, Population Index 56(1), 1990 (DOI)", url:"https://doi.org/10.2307/3644186"},{t:"Fussell and Massey, “The limits to cumulative causation: International migration from Mexican urban areas”, Demography 41(1), 2004 (DOI)", url:"https://doi.org/10.1353/dem.2004.0003"},{t:"Massey et al., “Theories of International Migration: A Review and Appraisal”, 1993 (DOI)", url:"https://doi.org/10.2307/2938462"}],
    checked:"2026-11"},

   {id:"aspirations-capabilities", title:"Aspirations and capabilities", aka:["aspirations-capabilities framework","involuntary immobility","acquiescent immobility","voluntary immobility","de Haas 2021"], tags:["migration","theory"],
    summary:"De Haas’s framework: migration depends on both wanting to move and being able to, which explains moving and staying, and why development can increase migration.",
    levels:{
     starter:[
      "Many more people say they would like to move abroad than actually do. Why? The sociologist **Hein de Haas** says migration needs two things: the **aspiration** (wanting to move) and the **capability** (being able to, with money, documents, skills and contacts).",
      "Put those together and you get four situations:",
      {list:[
        "Want to move and can: **voluntary mobility** (most migration).",
        "Want to move but can’t: **involuntary immobility** (feeling trapped).",
        "Don’t want to and couldn’t: **acquiescent immobility**.",
        "Could move but don’t want to: **voluntary immobility**. Refugees, forced to leave though they didn’t want to, are placed in this same cell as **involuntary mobility**."
      ]},
      "The big lesson: staying needs explaining just as much as moving.",
      "It also explains why development often brings **more** migration at first: schooling, roads and income raise both what people hope for and what they can do."
     ],
     builder:[
      "De Haas set out the framework in “A theory of migration: the aspirations-capabilities framework” (*Comparative Migration Studies* 9, article 8, 2021, open access under CC BY 4.0). He defines human mobility as people’s capability (freedom) to choose where to live, including the option to stay.",
      "**Aspirations** are a function of people’s general life aspirations and their perceptions of opportunities elsewhere. Education, media and migrants’ stories shape both.",
      "**Capabilities** draw on Isaiah Berlin’s two liberties: **negative liberty** (freedom from constraints such as visa rules, exit bans or border controls) and **positive liberty** (the ability to act: money, skills, health, social networks). Removing barriers isn’t enough if people lack resources. The idea of capability comes from Amartya Sen’s view of development as expanding the freedoms people have reason to value.",
      "**Using it.** For any group, ask two separate questions: how many want to move, and what stops or enables them. Policies affect both: a visa rule changes capabilities; a new local university may change aspirations. Changing one without the other may have little effect.",
      "**Origins of the cells.** Jørgen Carling (2002) developed “involuntary immobility” from research in Cape Verde; Kerilyn Schewel developed “acquiescent immobility”. De Haas also treats migration as having intrinsic value (freedom of movement as a good in itself) as well as instrumental value (a way to reach other goals)."
     ],
     pro:[
      "**Development and migration.** Because development tends to raise both capabilities and aspirations, de Haas argues it initially increases emigration, a “migration transition” drawing on Zelinsky (1971) and Skeldon. This challenges policies premised on reducing migration by reducing poverty (see the migration hump debate).",
      "**Against push–pull.** The framework replaces lists of factors with a mechanism: structural conditions shape aspirations and capabilities, which shape (im)mobility. It also bridges “voluntary” and “forced” migration by treating degrees of choice as variable.",
      "**Critiques and limits.** Aspirations are hard to measure and unstable; survey answers about wanting to emigrate don’t translate neatly into behavior. The four-cell typology simplifies continuous variation and mixed motives. Carling and Kerilyn Schewel (*Journal of Ethnic and Migration Studies*, 2018) discuss how to study aspiration and ability empirically. The placement of refugees (low aspirations, high capabilities) surprises many readers; de Haas’s point is that refugees moved though they had no wish to, because they had no option to remain."
     ]
    },
    related:["hein-de-haas","why-people-move","migration-networks","migration-and-development-hump","push-pull-theories"],
    sources:[{t:"de Haas, “A theory of migration: the aspirations-capabilities framework”, Comparative Migration Studies 9, 8 (2021), full text", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7902564/"},{t:"Czaika and Reinprecht, “Migration Drivers: Why Do People Migrate?” (2022) (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_3"}],
    checked:"2026-11"},

   {id:"migration-and-development-hump", title:"The mobility transition, the migration hump and brain drain", aka:["migration hump","mobility transition","Zelinsky","emigration life cycle","brain drain","brain gain","brain circulation","brain waste"], tags:["migration","development"],
    summary:"Why development often increases emigration before reducing it, the debate over the evidence, and the arguments about skilled emigration.",
    levels:{
     starter:[
      "You might expect that as poor countries get richer, fewer people leave. Often the opposite happens at first. Moving costs money and needs education and contacts, so as incomes rise, more people **can** move, and more **want** to.",
      "Comparing countries, emigration tends to be highest at **middle** incomes and lower in both the poorest and the richest. This shape is called the **migration hump**. Researchers still debate whether every country follows it over time.",
      "A related debate is about skilled people. **Brain drain** means a country losing doctors, nurses or engineers to jobs abroad. **Brain gain** means the chance of working abroad encourages more people to train, and some of them stay. **Brain waste** is when skilled migrants can’t use their skills. Which effect is bigger depends on the case."
     ],
     builder:[
      "**Mobility transition.** Wilbur Zelinsky (“The Hypothesis of the Mobility Transition”, *Geographical Review*, 1971) linked phases of mobility to the demographic transition: from little permanent migration in pre-modern societies, through mass rural–urban movement and emigration in early transition, to urban-to-urban movement, circulation and immigration in advanced societies.",
      "**Migration hump.** Philip Martin used the term in the 1990s for a short-run rise in emigration with trade liberalization between Mexico and the United States. Michael Clemens (“The Emigration Life Cycle”, IZA Discussion Paper 13614, 2020) found emigration rising with income per person in poor countries, slowing after roughly PPP$5,000 and falling after roughly PPP$10,000, and argued the pattern holds within countries over time.",
      "**The debate.** Claas Schneiderheinze and David Benček (*World Development* 182, 2024) found the hump across countries, but their panel estimates showed emigration to OECD countries falling as incomes rise within countries, while noting slower forces such as education and demographic change could still raise migration. The lesson: distinguish cross-sectional patterns from within-country change.",
      "**Skilled emigration.** The World Health Assembly adopted the voluntary WHO Global Code of Practice on the International Recruitment of Health Personnel in 2010. On the brain-gain side, Mountford (1997) and Beine, Docquier and Rapoport (2001) modeled incentive effects; Abarcar and Theoharides (*Review of Economics and Statistics*, 2024) found that rising US demand for Filipino nurses increased nursing enrollment and licensing (about nine additional licensed nurses per emigrant), though licensing-exam pass rates fell."
     ],
     pro:[
      "**Mechanisms of the hump.** Credit constraints (capabilities), rising aspirations through education and information, demographic transition (large young cohorts), structural transformation of agriculture, and networks that build up during the rising phase. De Haas frames this as a “migration transition” within broader social transformation.",
      "**Policy relevance.** Programs aimed at reducing emigration through development (“root causes” approaches) rest on assumptions this debate tests. Evidence on any short-run reduction is weak in either direction for poorer countries, and effects found are gradual. Many researchers argue development should be judged on its own goals rather than on migration outcomes.",
      "**Brain drain evidence.** Effects vary by country size, the share of the skilled who leave, the sector, return and diaspora links, and recognition of qualifications. Small states and health systems with acute shortages are most exposed; large countries may gain from incentive effects and circulation (AnnaLee Saxenian’s work on returning engineers). WHO publishes a health workforce support and safeguards list of countries from which active international recruitment is discouraged; check the current edition."
     ]
    },
    related:["aspirations-capabilities","why-people-move","demographic-transition","remittances","diaspora"],
    read:[{book:"imis", where:"Chapter 19 “Migration and Development”"}],
    sources:[{t:"Clemens, “The Emigration Life Cycle: How Development Shapes Emigration from Poor Countries”, IZA DP 13614, 2020", url:"https://docs.iza.org/dp13614.pdf"},{t:"Schneiderheinze and Benček, “Higher economic growth in poor countries, lower migration flows to the OECD”, World Development 182, 2024 (DOI)", url:"https://doi.org/10.1016/j.worlddev.2024.106655"},{t:"WHO Global Code of Practice on the International Recruitment of Health Personnel (2010)", url:"https://www.who.int/publications/i/item/wha6316"}],
    checked:"2026-11"},

   {id:"climate-and-mobility", title:"Environment, climate and mobility", aka:["climate migration","environmental migration","climate refugees","disaster displacement","planned relocation","trapped populations"], tags:["migration","environment","climate"],
    summary:"How environmental change shapes movement: mostly internal and short-distance, alongside other drivers. Also why “climate refugee” isn’t a legal category, and what planned relocation and trapped populations mean.",
    levels:{
     starter:[
      "Floods, droughts, storms, rising seas and heat can make it harder to live and work in a place, so they affect who moves and who stays.",
      "Three facts help. First, the environment rarely acts alone: a drought usually leads people to move when it combines with poverty, debt or conflict. Second, most people who move for environmental reasons stay **within their own country**, often close to home and often for a short time. Third, some people **can’t** move at all, because they are too poor or constrained: researchers call them trapped populations.",
      "You often hear the phrase “climate refugee”, but it isn’t a legal category. The 1951 Refugee Convention protects people fleeing persecution, not environmental change. Some people displaced by disasters can still get protection in other ways.",
      "Sometimes governments help whole communities move to safer ground: this is **planned relocation**."
     ],
     builder:[
      "**Definitions.** IOM describes environmental migrants as people who move, within their country or abroad, temporarily or permanently, predominantly because sudden or progressive changes in the environment adversely affect their lives or living conditions. “Climate mobility” is used as an umbrella for movement (including displacement, migration and planned relocation) linked to climate change.",
      "**Data.** IDMC’s Global Report on Internal Displacement 2026 counted 29.9 million disaster displacements in 2025 (down 35% from 2024’s very high figure), with storms about 60% of the total, and about 13.6 million people living in disaster displacement at the end of 2025. Displacements count movements, so one person can be counted more than once.",
      "**Legal status.** Environmental factors aren’t among the 1951 Convention’s grounds (race, religion, nationality, membership of a particular social group, political opinion). The Migration Data Portal calls “climate refugee” not a legally valid term. Protection may come from refugee law where disasters interact with persecution or conflict, from broader regional definitions (OAU 1969, Cartagena 1984), from human rights law on non-refoulement, or from national and bilateral arrangements.",
      "**Planned relocation.** Vunidogoloa in Fiji moved about two kilometers inland in 2014; Fiji adopted Planned Relocation Guidelines in 2018 and standard operating procedures in 2023. Researchers have documented hundreds of planned relocations in every world region."
     ],
     pro:[
      "**Teitiota.** In views published in 2020, the UN Human Rights Committee found New Zealand had not violated Ioane Teitiota’s right to life by returning him to Kiribati, but recognized that, without strong national and international efforts, climate change effects may expose people to violations that trigger non-refoulement obligations.",
      "**Bilateral arrangements.** The Australia–Tuvalu Falepili Union treaty (signed November 9, 2023, in force August 28, 2024) recognizes Tuvalu’s continuing statehood despite sea-level rise and created the Falepili Mobility Pathway to permanent residence; the first ballot (opened June 16, 2025) offered up to 280 places, and a second ballot (May–June 2026) offered up to 280 more. Numbers in later years are agreed between the two countries.",
      "**Research cautions.** Projections of future “climate migrants” vary enormously with assumptions and definitions and should be read as scenarios, not forecasts. Attribution is hard: environmental stress works through livelihoods, prices and conflict. Mobility can be adaptation (diversifying income) as well as a failure to adapt, and immobility can be a risk. The UK Government Office for Science Foresight report *Migration and Global Environmental Change* (2011) popularized the concern for trapped populations.",
      "**Regional definitions.** Whether the OAU and Cartagena wording on events seriously disturbing public order covers disasters is debated; check current UNHCR guidance before relying on it."
     ]
    },
    related:["climate-politics","refugees-and-displacement","aspirations-capabilities","why-people-move","human-security"],
    sources:[{t:"Migration Data Portal: Environmental migration (definitions and data)", url:"https://www.migrationdataportal.org/themes/environmental_migration_and_statistics"},{t:"IDMC, Global Report on Internal Displacement 2026: summary", url:"https://api.internal-displacement.org/sites/default/files/publications/documents/2026-idmc-global-report-on-internal-displacement-2026-summary-en.pdf"},{t:"Australian Government DFAT: Australia–Tuvalu Falepili Union treaty", url:"https://www.dfat.gov.au/geo/tuvalu/australia-tuvalu-falepili-union-treaty"}],
    checked:"2026-11"},

   {id:"gender-and-migration", title:"Gender and migration", aka:["feminization of migration","global care chains","care work","women and migration"], tags:["migration","gender"],
    summary:"How gender shapes who moves, why and how; what the “feminization of migration” does and doesn’t mean; and global care chains.",
    levels:{
     starter:[
      "Gender, the roles and expectations societies attach to being a woman, a man or another gender, shapes migration at every step: who is expected to earn and who to care, which jobs are offered to whom, and who decides in a family.",
      "You may hear about the **feminization of migration**. It doesn’t mean women are now most migrants: UN DESA counted women and girls as just under half (48%) of international migrants in 2024. It mostly means that more women migrate **on their own as workers**, often as the main earners for their families, and that researchers stopped assuming migrants are men.",
      "A **global care chain** is a chain of care across borders: a woman cares for a family’s children abroad, while her own children are cared for by a relative or a paid helper at home."
     ],
     builder:[
      "**Patterns.** Gender shapes migration through family norms (marriage is the reason most women give for moving in India’s census), labor markets (male-dominated construction recruitment to the Gulf; female-dominated domestic, care and nursing work in many destinations), and law (some visa categories and labor protections exclude domestic work).",
      "**Feminization, with nuance.** Castles and Miller’s *The Age of Migration* (first edition 1993) listed feminization as a general trend. UN DESA’s 2024 estimates show women and girls at 48% globally, with male migration growing faster recently, mainly to Northern Africa and Western Asia; in Europe, Northern America and Latin America and the Caribbean the share has been about half since 1990. The better-supported meaning concerns women’s independent labor migration and their visibility in research.",
      "**Care chains.** Arlie Russell Hochschild introduced global care chains in “Global Care Chains and Emotional Surplus Value” (2000), drawing on Rhacel Salazar Parreñas’s *Servants of Globalization* (2001) on Filipina domestic workers in Rome and Los Angeles. Eleonore Kofman and Parvati Raghuram broadened the frame to social reproduction: nurses, care homes, teachers, men in care work, and care for older people.",
      "**Households.** Feminist research challenged NELM’s unified household, showing negotiation and conflict over who migrates and who controls remittances."
     ],
     pro:[
      "**Intersectionality.** Gender combines with class, race, nationality, age and legal status: a highly skilled woman doctor and a domestic worker on a tied visa face very different conditions. Researchers use [[intersectionality|intersectional]] analysis to avoid treating “women migrants” as one group.",
      "**Changing roles.** Migration can shift gender relations at origin (women managing farms and money when men leave; men taking on care when women leave) and at destination, but effects are not uniform and can reinforce norms as well as loosen them.",
      "**Cautions.** Avoid two stereotypes: women as passive dependants and women as victims. The language of “left-behind” children can stigmatize migrant mothers while fathers’ absence goes unremarked. And trafficking concerns, though real, shouldn’t be used to frame all women’s migration as dangerous, which can justify restrictions on women’s mobility; researchers debate where protection becomes paternalism.",
      "**Data.** Sex-disaggregated data are better for stocks than for flows, reasons for moving or outcomes; check what a source actually measures."
     ]
    },
    related:["sex-gender","gender-stratification","economic-migration-theories","why-people-move"],
    read:[{book:"imis", where:"Chapter 18 “Gender and Migration”"}],
    sources:[{t:"UN DESA Population Division: International Migrant Stock (2024 estimates and key facts)", url:"https://www.un.org/development/desa/pd/content/international-migrant-stock"},{t:"Kofman and Raghuram, “Gender and Migration”, in Introduction to Migration Studies (2022) (DOI)", url:"https://doi.org/10.1007/978-3-030-92377-8_18"}],
    checked:"2026-11"},

   {id:"trafficking-and-smuggling", title:"Human trafficking and migrant smuggling", aka:["Palermo Protocols","trafficking in persons","smuggling of migrants","act means purpose"], tags:["migration","law"],
    summary:"Two different crimes under the 2000 Palermo Protocols: trafficking (act, means, exploitative purpose; no border needed) and smuggling (procuring illegal entry for profit; always cross-border).",
    levels:{
     starter:[
      "People often mix up trafficking and smuggling, but they are different crimes.",
      "**Human trafficking** is about **exploiting a person**: recruiting or moving someone by force, threats, fraud or deception, in order to exploit them, for example in forced labor or sexual exploitation. It can happen without crossing any border. For children, it counts as trafficking even without force or deception.",
      "**Migrant smuggling** is about **crossing a border illegally**: someone arranges another person’s illegal entry into a country, for money or another benefit. The migrant usually agrees, and the arrangement usually ends on arrival.",
      "The two can overlap: a smuggling journey can turn into trafficking if people are held or forced to work on arrival.",
      {key:"Trafficking is a crime against a person. Smuggling is a crime about crossing a border."}
     ],
     builder:[
      "Both are defined in protocols supplementing the UN Convention against Transnational Organized Crime, adopted by the UN General Assembly in resolution 55/25 on November 15, 2000 (the Palermo Protocols).",
      "**Trafficking Protocol, Article 3.** Trafficking in persons is the recruitment, transportation, transfer, harboring or receipt of persons (**act**), by means of the threat or use of force or other forms of coercion, abduction, fraud, deception, abuse of power or of a position of vulnerability, or giving or receiving payments to a person having control over another (**means**), for the purpose of exploitation (**purpose**), which includes at a minimum sexual exploitation, forced labor or services, slavery or similar practices, servitude or the removal of organs. Consent to intended exploitation is irrelevant where any means is used; for a child (under 18), no means is required.",
      "**Smuggling Protocol, Article 3.** Smuggling of migrants is the procurement, to obtain a financial or other material benefit, of the illegal entry of a person into a State Party of which the person is not a national or permanent resident. Article 5: migrants shall not become liable to criminal prosecution under the Protocol for having been the object of smuggling. Article 16 requires measures to protect smuggled migrants’ rights, including the right to life.",
      {table:[["","Trafficking","Smuggling"],["Border","Not required","Always"],["Exploitation","Always the purpose","Not part of the definition"],["Consent","Irrelevant if means used","Usually given"]]}
     ],
     pro:[
      "**Entry into force.** The Trafficking Protocol entered into force on December 25, 2003, and the Smuggling Protocol on January 28, 2004. The parent Convention entered into force on September 29, 2003, and had 195 parties as of August 2026 (UNODC). Check the UN Treaty Collection for current party numbers of each protocol.",
      "**Saving clauses.** Article 14(1) of the Trafficking Protocol states that nothing in it affects rights and obligations under international law, including international humanitarian law, human rights law and, where applicable, the 1951 Convention, the 1967 Protocol and the principle of non-refoulement. The Smuggling Protocol has a similar saving clause. Being trafficked or smuggled doesn’t remove anyone’s right to seek asylum.",
      "**In practice.** Cases blur: debts, deception and coercion may arise mid-journey. Non-punishment of trafficking victims for offenses they were compelled to commit is recognized in other instruments and guidance rather than in the Trafficking Protocol’s text. Researchers also caution that anti-smuggling and anti-trafficking measures can push people onto more dangerous routes if safe pathways are scarce; governments and researchers disagree on how to balance enforcement and protection.",
      "**Words.** Use “trafficked person”, “victim of trafficking” or “survivor of trafficking”, and “smuggled migrant”; avoid “illegal” for people."
     ]
    },
    related:["refugees-and-displacement","non-refoulement","gender-and-migration","why-people-move"],
    sources:[{t:"UNODC: Human trafficking FAQs (elements, consent, difference from smuggling)", url:"https://www.unodc.org/unodc/en/human-trafficking/faqs.html"},{t:"Protocol against the Smuggling of Migrants by Land, Sea and Air (text, University of Minnesota Human Rights Library)", url:"https://hrlibrary.umn.edu/instree/smuggling.html"},{t:"Protocol to Prevent, Suppress and Punish Trafficking in Persons (text, University of Minnesota Human Rights Library)", url:"https://hrlibrary.umn.edu/instree/trafficking.html"}],
    checked:"2026-11"},

   {id:"hein-de-haas", title:"Hein de Haas", aka:["de Haas"], tags:["migration","thinkers"],
    summary:"Dutch sociologist and geographer of migration, known for the aspirations–capabilities framework, work on migration and development, and *How Migration Really Works* (2023).",
    levels:{
     starter:[
      "**Hein de Haas** is a Dutch migration researcher, a sociologist and geographer. He is Professor of Sociology at the University of Amsterdam.",
      "His big idea is that migration depends on two things: whether people **want** to move (aspirations) and whether they **can** (capabilities). That explains why so many people who would like to move never do, why many who could move choose to stay, and why countries often see **more** emigration as they first become richer.",
      "He also writes for the general public. His book *How Migration Really Works* (2023) tests common beliefs about migration against evidence, and he is the lead author of a widely used textbook, *The Age of Migration*.",
      "Much of his research is on migration from Morocco, and he has lived and worked in the Netherlands, Morocco and the United Kingdom."
     ],
     builder:[
      "**Positions.** Professor of Sociology at the University of Amsterdam (Amsterdam Institute for Social Science Research) and Professor of Migration and Development at Maastricht University / UNU-MERIT. He was a founding member and co-director of the International Migration Institute (IMI) at the University of Oxford (2006–2015), which he now directs at the University of Amsterdam.",
      "**Key works.**",
      {list:[
        "“A theory of migration: the aspirations-capabilities framework”, *Comparative Migration Studies* 9, 8 (2021), open access.",
        "*How Migration Really Works: A Factful Guide to the Most Divisive Issue in Politics* (Penguin, 2023; US edition Basic Books).",
        "*The Age of Migration: International Population Movements in the Modern World*, 6th edition (2020), with Stephen Castles and Mark J. Miller; the book’s first edition, by Castles and Miller, appeared in 1993.",
        "*Revisiting Moroccan Migrations* (2016), co-edited with Mohamed Berriane and Katharina Natter."
      ]},
      "**Other contributions.** His 2010 article “The Internal Dynamics of Migration Processes” asked why migration flows decline as well as grow, and his empirical work tests the migration transition across countries. He often stresses the role of labor demand in destination countries.",
      "**How researchers use his work.** The aspirations–capabilities framework is widely used to study immobility, migration intentions and the migration–development link, and to move beyond push–pull lists."
     ],
     pro:[
      "**Arguments.** De Haas argues that development and social transformation tend to increase emigration initially (a migration transition); that network and systems theories explain the perpetuation but not the decline of migration (2010); and that many migration policies have limited or unintended effects because they ignore labor demand and the structural drivers of migration. *How Migration Really Works* sets out these claims for a general audience.",
      "**Reception and critique.** Supporters value the framework’s ability to explain staying and its bridge between voluntary and forced migration. Critics note that aspirations are hard to measure, that the four-cell typology simplifies mixed motives, and that some of his policy conclusions are contested by researchers and policymakers who read the evidence differently. His public writing is sometimes described as myth-busting; readers should check each claim against the evidence he cites, as with any author.",
      "**Lineage.** His work builds on Zelinsky, Skeldon, Sen, Berlin and Carling, and on the Castles–Miller tradition of linking migration to global social change."
     ]
    },
    related:["aspirations-capabilities","migration-and-development-hump","migration-networks","why-people-move"],
    sources:[{t:"University of Amsterdam: profile of Prof. dr. H.G. (Hein) de Haas", url:"https://www.uva.nl/profiel/h/a/h.g.dehaas/h.g.dehaas.html"},{t:"Guilford Press: The Age of Migration, 6th edition (2020), authors", url:"https://www.guilford.com/books/The-Age-of-Migration/Haas-Castles-Miller/9781462542895/authors"},{t:"de Haas (2021), Comparative Migration Studies, full text", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7902564/"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"ravensteins-laws", term:"Ravenstein’s laws of migration", def:"Generalizations about migration that E. G. Ravenstein drew from census data in 1885 and 1889. They say that most migrants move short distances, often in steps, and that each stream has a counter-stream. Long-distance migrants, he found, head for big centers, and economic motives dominate.", codex:"push-pull-theories"},
   {id:"step-migration", term:"Step migration", def:"Moving in stages, for example from a village to a nearby town and later to a big city, rather than in one long move.", codex:"push-pull-theories"},
   {id:"intervening-obstacles", term:"Intervening obstacles", def:"In Everett Lee’s 1966 model, the things between origin and destination that make moving harder, such as distance, cost, borders, visa rules or a dangerous route.", codex:"push-pull-theories"},
   {id:"neoclassical-migration-theory", term:"Neoclassical migration theory", def:"The economic theory that people move from low-wage to high-wage places when the expected gain is bigger than the cost of moving. The theory adds that, over time, this narrows wage gaps.", codex:"economic-migration-theories"},
   {id:"human-capital", term:"Human capital", def:"The skills, knowledge, education and health that let a person earn a living. Economists treat education, training and sometimes migration as investments in it.", codex:"economic-migration-theories"},
   {id:"new-economics-of-labour-migration", term:"New economics of labor migration (NELM)", def:"The theory, launched by Oded Stark and David Bloom in 1985, that households rather than individuals decide on migration. They do so to spread risk and raise income where insurance and credit are missing.", codex:"economic-migration-theories"},
   {id:"relative-deprivation-migration", term:"Relative deprivation (in migration)", def:"Feeling poorer compared with others in one’s own community. Stark and Taylor (1989) argued it can motivate households to send a migrant even when their absolute income hasn’t fallen.", codex:"economic-migration-theories"},
   {id:"dual-labour-market", term:"Dual labor market theory", def:"Michael Piore’s theory (1979) that rich economies have a permanent demand for workers in a secondary sector of insecure, low-paid, low-status jobs. Employers, it says, fill these jobs by recruiting migrants.", codex:"economic-migration-theories"},
   {id:"segmented-labour-market", term:"Segmented labor market", def:"A labor market split into parts with different pay, security and status, such as a primary sector of good jobs and a secondary sector of insecure ones. There is little movement between them.", codex:"economic-migration-theories"},
   {id:"migration-network", term:"Migration network", def:"Ties of family, friendship and shared home community linking migrants, former migrants and non-migrants. They pass on information, money and help, lowering the costs and risks of moving.", codex:"migration-networks"},
   {id:"chain-migration", term:"Chain migration", def:"Migration in which people learn of opportunities and get help with travel, housing and work through personal ties with earlier migrants. Each move makes the next easier. In some political debates the term is also used for family reunification visas.", codex:"migration-networks"},
   {id:"cumulative-causation", term:"Cumulative causation", def:"The idea (Massey, 1990) that each act of migration changes conditions in ways that make further migration more likely. It works through networks, relative deprivation and a culture of migration. It has limits.", codex:"migration-networks"},
   {id:"migration-system", term:"Migration system", def:"A group of places linked by flows of people together with money, goods, information and ideas, with feedback between them. An example is the Gulf and South Asia.", codex:"migration-networks"},
   {id:"aspirations-capabilities", term:"Aspirations–capabilities framework", def:"Hein de Haas’s theory (2021) that migration depends on both wanting to move (aspirations) and being able to (capabilities), which explains moving and staying.", codex:"aspirations-capabilities"},
   {id:"involuntary-immobility", term:"Involuntary immobility", def:"Wanting to migrate but being unable to, for lack of money, documents, visas or contacts. Jørgen Carling (2002) coined the term.", codex:"aspirations-capabilities"},
   {id:"mobility-transition", term:"Mobility transition", def:"Wilbur Zelinsky’s 1971 hypothesis that the kinds and amounts of movement change in regular phases as societies modernize, alongside the demographic transition.", codex:"migration-and-development-hump"},
   {id:"migration-hump", term:"Migration hump", def:"The pattern in which emigration rises as poor countries develop and falls only at higher incomes, so emigration is highest at middle incomes. Clear across countries; debated within countries over time.", codex:"migration-and-development-hump"},
   {id:"brain-drain", term:"Brain drain", def:"The emigration of highly skilled or educated people, seen as a loss to the country they leave. An example is doctors and nurses leaving health systems with shortages.", codex:"migration-and-development-hump"},
   {id:"brain-gain", term:"Brain gain", def:"The idea that the chance to emigrate can increase skills at home, because more people train and not all leave. Returns, remittances and links abroad can add to this.", codex:"migration-and-development-hump"},
   {id:"brain-waste", term:"Brain waste", def:"When skilled migrants work in jobs far below their training, for example because their qualifications aren’t recognized, so their skills are lost to both countries.", codex:"migration-and-development-hump"},
   {id:"environmental-migration", term:"Environmental migration", def:"Movement, within a country or abroad, temporary or permanent, mainly because sudden or gradual environmental change harms people’s lives or living conditions. This is IOM’s working definition.", codex:"climate-and-mobility"},
   {id:"climate-mobility", term:"Climate mobility", def:"An umbrella term for movement linked to climate change, including displacement, migration and planned relocation. It is not a legal status.", codex:"climate-and-mobility"},
   {id:"trapped-population", term:"Trapped population", def:"People who are too poor or constrained to leave places affected by environmental harm, even though they may face serious risks by staying.", codex:"climate-and-mobility"},
   {id:"planned-relocation", term:"Planned relocation", def:"The organized move of a whole community to a new place, usually as a last resort against environmental risk, ideally with consultation and consent.", codex:"climate-and-mobility"},
   {id:"feminisation-of-migration", term:"Feminization of migration", def:"The growing visibility of women as independent migrants, especially as workers and main earners. It doesn’t mean women are most migrants: UN DESA put women and girls at 48% in 2024.", codex:"gender-and-migration"},
   {id:"global-care-chain", term:"Global care chain", def:"Arlie Russell Hochschild’s term (2000) for a series of links between people across borders based on paid or unpaid care. An example is a migrant nanny whose own children are cared for by relatives at home.", codex:"gender-and-migration"},
   {id:"human-trafficking", term:"Human trafficking", def:"Recruiting, moving, harboring or receiving people by force, coercion, fraud, deception or abuse of vulnerability, for the purpose of exploitation. No border crossing is required; for children no such means is needed.", codex:"trafficking-and-smuggling"},
   {id:"migrant-smuggling", term:"Migrant smuggling", def:"Procuring someone’s illegal entry into a country of which they are not a national or permanent resident, for a financial or other material benefit. It always involves crossing a border.", codex:"trafficking-and-smuggling"},
{id:"counter-stream", term:"Counter-stream", def:"A smaller flow of people moving the opposite way to a main migration stream, such as people returning home or moving from the city to the countryside. Ravenstein and Lee both described it.", codex:"push-pull-theories"},
   {id:"migrant-selection", term:"Selection (of migrants)", def:"The idea, from Everett Lee, that migrants are not a random sample of people. Those who answer strong attractions, such as job offers, tend to be more educated or skilled than average.", codex:"push-pull-theories"},
   {id:"expected-income", term:"Expected income", def:"In the Harris–Todaro model, the wage on offer multiplied by the chance of actually getting the job. For example, a wage of 300 with a 40% chance gives an expected income of 120.", codex:"economic-migration-theories"},
   {id:"culture-of-migration", term:"Culture of migration", def:"A situation in which going abroad has become a normal step into adult life in a community, so that staying can seem like a failure. It is one way migration feeds itself.", codex:"migration-networks"},
   {id:"migration-infrastructure", term:"Migration infrastructure", def:"The people, firms, rules and technology that make moving possible: recruiters, brokers, transport firms, lawyers, online platforms and state rules. Xiang Biao and Johan Lindquist used the term in 2014.", codex:"migration-networks"},
   {id:"brain-circulation", term:"Brain circulation", def:"Skilled migrants returning home, or moving back and forth, so that skills, contacts and ideas gained abroad flow back to their country of origin.", codex:"migration-and-development-hump"}
  ],
  bank:[
   /* ---- Lesson 1 (e2u10-l1) ---- */
   {id:"e2u10-q01", lesson:"e2u10-l1", level:1, q:"What data did Ravenstein use for his 1885 “laws of migration”?", options:[
     {t:"The 1881 UK census of birthplaces and residences", ok:true, why:"Correct. Comparing where people were born and where they lived let him see who had moved and how far."},
     {t:"Surveys asking people why they wanted to emigrate", why:"He worked from census records, not surveys of intentions."},
     {t:"Passenger lists from ships crossing the Atlantic", why:"His 1885 paper was about movement within the United Kingdom, using census data."},
     {t:"UN migration statistics", why:"The UN didn’t exist until 1945; Ravenstein wrote in the 1880s."}]},
   {id:"e2u10-q02", lesson:"e2u10-l1", level:2, q:"Mei moves from her village to the county town, and three years later from the town to the capital. Which of Ravenstein’s patterns does this show?", options:[
     {t:"Step migration", ok:true, why:"Right. She moves in stages, village to town to city."},
     {t:"A counter-stream", why:"A counter-stream is a flow back the other way. Mei keeps moving toward bigger centers."},
     {t:"Town people moving more than country people", why:"Ravenstein found the reverse: rural people moved more. And this is about one person’s stages, not a comparison."},
     {t:"The economic motive coming first", why:"That pattern is about why people move. The question is about the stages of her move."}]},
   {id:"e2u10-q06", lesson:"e2u10-l1", level:2, q:"For decades, young people have moved from a mountain region to a coastal city. Recently, some retired city workers have moved to the mountain villages. In Ravenstein’s terms this is…", options:[
     {t:"a counter-stream", ok:true, why:"Right. Each main stream tends to produce a smaller flow in the opposite direction."},
     {t:"step migration", why:"Step migration is moving in stages toward bigger places; this is a flow back the other way."},
     {t:"long-distance migrants heading for big centers", why:"These retirees are moving away from the big center, not toward it."},
     {t:"migration growing with transport", why:"That pattern is about better transport making moves more common. Nothing here is about transport."}]},
   {id:"e2u10-q46", lesson:"e2u10-l1", level:2, q:"In an invented town, 300 of 1,000 residents were born elsewhere. Of those 300 newcomers, 210 were born in the same county. What share of the newcomers came from the same county?", options:[
     {t:"70%", ok:true, why:"Right. 210 ÷ 300 × 100 = 70%. Divide by the newcomers, not by all residents."},
     {t:"21%", why:"21% is 210 ÷ 1,000: you divided by all residents. The question asks about newcomers only."},
     {t:"30%", why:"30% is the share of residents who are newcomers (300 ÷ 1,000)."},
     {t:"90%", why:"90 is the number of newcomers from farther away (300 − 210), not a share."}]},
   {id:"e2u10-q47", lesson:"e2u10-l1", level:1, q:"Why do researchers today call Ravenstein’s “laws” generalizations rather than laws of nature?", options:[
     {t:"They are patterns found in data, and some don’t hold in every time and place.", ok:true, why:"Right. Several still fit well, such as short moves outnumbering long ones, but others vary by region and period."},
     {t:"Ravenstein made them up without any data.", why:"He drew them from census data on birthplace and residence."},
     {t:"They have all been proven wrong.", why:"Several still fit well today, such as most moves being short."},
     {t:"They only describe animals, not people.", why:"They describe human migration in census data."}]},
   {id:"e2u10-q48", lesson:"e2u10-l1", level:3, q:"Dmitri notes that most newcomers to one big port city were born abroad. He says this proves Ravenstein wrong about short moves. What is the best reply?", options:[
     {t:"One city doesn’t test a general pattern; look at moves across the whole country.", ok:true, why:"Right. Ravenstein himself said long-distance migrants head for big centers. The pattern is about all moves, most of which are short and inside the country."},
     {t:"He is right: one city is enough to disprove a pattern.", why:"A general pattern describes most moves. One unusual place doesn’t show what most movers do."},
     {t:"Ravenstein only studied people born abroad.", why:"He studied everyone in the census, comparing birthplace and residence."},
     {t:"Big cities never attract long-distance migrants.", why:"Ravenstein found the opposite: long-distance migrants head for big centers."}]},
   /* ---- Lesson 2 (e2u10-l6) ---- */
   {id:"e2u10-q03", lesson:"e2u10-l6", level:1, q:"Which are the four sets of factors in Everett Lee’s 1966 model?", options:[
     {t:"Origin, destination, intervening obstacles and personal factors", ok:true, why:"Correct. These are Lee’s four sets of factors."},
     {t:"Wages, prices, taxes and interest rates", why:"These are economic numbers, not Lee’s categories."},
     {t:"Distance, steps, streams and counter-streams", why:"These come from Ravenstein’s patterns, not Lee’s four sets of factors."},
     {t:"Age, health, family and skills", why:"These are examples of just one of Lee’s sets: personal factors."}]},
   {id:"e2u10-q04", lesson:"e2u10-l6", level:2, q:"Which change would **lower an intervening obstacle** between a village and a city?", options:[
     {t:"A new, cheaper bus route between them", ok:true, why:"Right. The cost and difficulty of the journey stand between the two places. A cheaper route lowers that obstacle."},
     {t:"Higher wages in the city", why:"That changes a factor at the destination, not an obstacle between the places."},
     {t:"A villager turning 30", why:"Age is a personal factor."},
     {t:"A failed harvest in the village", why:"That is a minus at the origin."}]},
   {id:"e2u10-q05", lesson:"e2u10-l6", level:3, q:"In a poor rural district, the poorest families migrate least, and middle-income families migrate most. What does this suggest about simple push–pull thinking?", options:[
     {t:"It misses that moving needs resources, not just a push.", ok:true, why:"Right. The strongest “push” doesn’t mean people are able to move. This is one of the main critiques: moving costs money, contacts and documents."},
     {t:"It proves push–pull is exactly right, because poverty pushes people out.", why:"If poverty alone pushed people out, the poorest would move most. Here they move least."},
     {t:"It shows that poverty has nothing to do with migration.", why:"Poverty matters, but through both motives and constraints. The pattern shows constraints, not irrelevance."},
     {t:"It shows Ravenstein’s step migration is wrong.", why:"The pattern is about who moves, not whether people move in steps."}]},
   {id:"e2u10-q07", lesson:"e2u10-l6", level:1, q:"What does Lee’s model add by marking **pluses at the origin**?", options:[
     {t:"That places of origin also hold people", ok:true, why:"Correct. Land, family, community and familiarity hold people. Origins don’t only push; they also keep people, which helps explain why most people stay."},
     {t:"That everyone wants to leave home", why:"The pluses at origin show the opposite: things that make people want to stay."},
     {t:"That destinations have no drawbacks at all", why:"Lee marks minuses at destinations too, such as high rents."},
     {t:"That only rich people migrate", why:"The pluses describe places, not who is rich."}]},
   {id:"e2u10-q08", lesson:"e2u10-l6", level:3, q:"An earthquake destroys most homes in a town, and thousands of people leave. According to Lee’s idea of selection, how will the people who leave compare with the town’s population?", options:[
     {t:"Fairly similar: when the minuses are overwhelming, there is little selection.", ok:true, why:"Right. Lee expected little selection when whole groups have to leave because of disaster or war."},
     {t:"Much more educated, because only the most skilled people leave after a disaster", why:"Strong positive selection is what Lee expected for people answering attractions such as job offers, not for a disaster."},
     {t:"Only people over 65", why:"Nothing in Lee’s model predicts that. A disaster affects all ages."},
     {t:"Nobody will leave, because origins only hold people", why:"Origins have pluses and minuses. Here the minuses are overwhelming."}]},
   {id:"e2u10-q09", lesson:"e2u10-l6", level:1, q:"What is the main critique researchers such as Skeldon and de Haas make of push–pull models?", options:[
     {t:"They list factors without explaining how they combine.", ok:true, why:"Correct. Nor do they explain why some people move and others stay. Skeldon called push–pull “a platitude at best”; de Haas says it lacks a mechanism."},
     {t:"They ignore distance completely.", why:"Distance is central to both Ravenstein and Lee."},
     {t:"They only apply to refugees.", why:"Push–pull models are applied to all kinds of migration."},
     {t:"They are far too mathematical for most readers to follow.", why:"Push–pull is usually criticized for being too simple, not too mathematical."}]},
   /* ---- Lesson 3 (e2u10-l2) ---- */
   {id:"e2u10-q10", lesson:"e2u10-l2", level:1, q:"According to neoclassical migration theory, what mainly drives labor migration?", options:[
     {t:"Differences in wages between places", ok:true, why:"Correct. Workers move from low-wage to high-wage places when the expected gain outweighs the cost."},
     {t:"The distance between birthplace and home", why:"Distance is one of Ravenstein’s patterns. The neoclassical view starts from wages."},
     {t:"Personal factors such as age, on their own", why:"Age matters in the theory, because young people have more years to earn back the cost. But the main driver is the wage gap."},
     {t:"Obstacles such as borders", why:"Obstacles add to the cost of moving. The driver in this theory is the wage gap."}]},
   {id:"e2u10-q11", lesson:"e2u10-l2", level:2, q:"In the Harris–Todaro model, a city job pays 400 a month and 25% of newcomers find one. A farm worker earns 120. What is the expected city income, and what does the model predict?", options:[
     {t:"100; the worker stays, because 100 is less than 120", ok:true, why:"Right. 400 × 0.25 = 100, which is below the farm wage of 120."},
     {t:"400; the worker moves, because 400 is more than 120", why:"400 is the wage on offer. The model multiplies it by the 25% chance of getting a job."},
     {t:"280; the worker moves", why:"280 is the wage gap (400 − 120), not the expected income."},
     {t:"30; the worker stays", why:"30 is 120 × 0.25: the chance has been applied to the farm wage instead of the city wage."}]},
   {id:"e2u10-q49", lesson:"e2u10-l2", level:1, q:"What do economists mean by **human capital**?", options:[
     {t:"The skills, knowledge and health that let a person earn", ok:true, why:"Correct. Sjaastad treated migration as an investment in human capital, with costs now and higher earnings later."},
     {t:"The money a person keeps in a bank", why:"That is financial savings, not human capital."},
     {t:"The number of people living in a capital city", why:"The term is about a person’s skills and health, not a city’s population."},
     {t:"Machines and factories", why:"That is physical capital. Human capital is what a person can do."}]},
   {id:"e2u10-q50", lesson:"e2u10-l2", level:2, q:"Invented figures. Lucía earns 140 a month in her village. City jobs pay 250 a month, and 60% of newcomers find one. In the simple Harris–Todaro model, what is her expected city income, and what does the model predict?", options:[
     {t:"150; she moves, because 150 is more than 140", ok:true, why:"Right. 250 × 0.6 = 150, which is a little above her village income of 140."},
     {t:"250; she moves, because the city wage is higher", why:"The model uses expected income: the wage times the chance of a job, not the wage alone."},
     {t:"84; she stays", why:"84 is 140 × 0.6: the chance was applied to the village wage instead of the city wage."},
     {t:"110; she moves", why:"110 is the wage gap (250 − 140), not the expected income."}]},
   {id:"e2u10-q51", lesson:"e2u10-l2", level:3, q:"City jobs pay 500 and farm work pays 150, so the break-even chance is 30%. In one year, only 20% of newcomers find a city job. What does the simple model predict, and why?", options:[
     {t:"Fewer people move, because expected city income (100) is below the farm wage", ok:true, why:"Right. 500 × 0.2 = 100, which is below 150. The chance is below the break-even point, so the model predicts staying."},
     {t:"More people move, because 500 is far above 150", why:"The model compares expected income, not the wage on offer."},
     {t:"Nothing changes, because the chance of finding a job doesn’t matter in the model", why:"In the Harris–Todaro model the chance of a job is half of the calculation."},
     {t:"Everyone moves, because 20% is above zero", why:"Any chance above zero isn’t enough. It must be above the break-even chance of 30%."}]},
   {id:"e2u10-q52", lesson:"e2u10-l2", level:2, q:"In the wage-gap view, workers move from low-wage to high-wage places. Which way does the theory say capital (money to invest, machines, factories) tends to move?", options:[
     {t:"The other way: toward places where workers are plentiful and wages are low", ok:true, why:"Right. Capital is scarce in low-wage places, so it can earn more there. Workers and capital move in opposite directions."},
     {t:"In the same direction as the workers", why:"The theory says capital tends to move the other way, toward low-wage places."},
     {t:"Nowhere: capital never moves", why:"The theory expects capital to move, toward places where it is scarce."},
     {t:"Only to rural villages in rich countries", why:"The theory is about scarce and plentiful capital, not about villages in rich countries."}]},
   /* ---- Lesson 4 (e2u10-l7) ---- */
   {id:"e2u10-q12", lesson:"e2u10-l7", level:1, q:"Who launched the “new economics of labor migration” in 1985?", options:[
     {t:"Oded Stark and David Bloom", ok:true, why:"Correct. Their 1985 article in the American Economic Review set out NELM."},
     {t:"John Harris and Michael Todaro", why:"They built the expected-income model (1970), part of the wage-gap view."},
     {t:"Everett Lee", why:"Lee wrote “A Theory of Migration” (1966), the push–pull model."},
     {t:"Larry Sjaastad", why:"Sjaastad treated migration as an investment in human capital (1962)."}]},
   {id:"e2u10-q13", lesson:"e2u10-l7", level:2, q:"Amara’s family farms cocoa. Prices swing wildly and there is no crop insurance, so the family pays for her brother to work in a city. Which theory fits best?", options:[
     {t:"NELM: the household spreads its risk", ok:true, why:"Right. The household places a member in a different labor market. Missing insurance and risk-spreading are NELM’s central ideas."},
     {t:"The wage-gap view, with one person deciding alone", why:"Here the family decides and pays, and the aim is to spread risk as well as to earn more."},
     {t:"Ravenstein’s step migration", why:"Step migration is about moving in stages. This is about why a family sends someone."},
     {t:"Ravenstein’s counter-stream of returning migrants", why:"A counter-stream is a return flow; this is a family strategy for sending someone out."}]},
   {id:"e2u10-q14", lesson:"e2u10-l7", level:3, q:"Researchers find that households in a village are more likely to send a migrant after neighbors build houses with remittances, even when their own income hasn’t changed. Which idea explains this?", options:[
     {t:"Relative deprivation", ok:true, why:"Right. Stark and Taylor argued that feeling poorer compared with others can motivate migration."},
     {t:"Absolute poverty", why:"Their income hasn’t changed, so it isn’t absolute poverty that has shifted, but the comparison."},
     {t:"Expected income", why:"Expected income is the city wage times the chance of a job. Nothing about jobs changed here."},
     {t:"Step migration", why:"Step migration is about moving in stages, not about why households decide to send someone."}]},
   {id:"e2u10-q53", lesson:"e2u10-l7", level:1, q:"According to NELM, which missing things in many rural areas make migration a useful family strategy?", options:[
     {t:"Crop insurance, unemployment benefits and bank loans for small farmers", ok:true, why:"Right. Without these, one bad year can ruin a family. A member earning elsewhere does the job of insurance and a loan."},
     {t:"Roads and buses", why:"Transport affects the cost of moving, but NELM’s point is about missing insurance and credit."},
     {t:"Schools and teachers", why:"Remittances can pay school fees, but NELM’s argument is about missing insurance and credit."},
     {t:"Census records", why:"Census records measure migration. They aren’t part of NELM’s argument."}]},
   {id:"e2u10-q54", lesson:"e2u10-l7", level:2, q:"Invented figures. In a drought year a family farm earns 500, and a daughter abroad sends 1,500. What share of the family’s income comes from her that year?", options:[
     {t:"75%", ok:true, why:"Right. 1,500 ÷ (500 + 1,500) × 100 = 1,500 ÷ 2,000 × 100 = 75%."},
     {t:"300%", why:"300% is 1,500 ÷ 500 × 100: you divided by the farm income only, not the total."},
     {t:"25%", why:"25% is the farm’s share. The question asks for the daughter’s share."},
     {t:"33%", why:"33% is 500 ÷ 1,500 × 100. Divide her money by the total income."}]},
   {id:"e2u10-q55", lesson:"e2u10-l7", level:3, q:"Why can relative deprivation make migration spread through a village over time?", options:[
     {t:"Each family that gains makes others feel poorer, so they send someone too.", ok:true, why:"Right. As income gaps open inside the village, more families feel left behind, and the motive spreads."},
     {t:"Remittances make everyone in the village equally rich.", why:"The opposite: remittances open gaps between families with and without migrants."},
     {t:"Families stop comparing themselves with neighbors.", why:"The idea depends on families comparing themselves with neighbors."},
     {t:"Families without migrants become poorer in absolute terms, so they have to leave.", why:"Their income may not change at all. What changes is the comparison."}]},
   /* ---- Lesson 5 (e2u10-l8) ---- */
   {id:"e2u10-q15", lesson:"e2u10-l8", level:1, q:"In Piore’s dual labor market theory, what is the **secondary sector**?", options:[
     {t:"Insecure, low-paid, low-status jobs", ok:true, why:"Correct. These jobs offer few prospects. Piore argued rich economies have a permanent demand for workers in these jobs."},
     {t:"The farming sector in poor countries", why:"Piore’s sectors are inside the labor markets of rich industrial economies."},
     {t:"Secure, well-paid professional jobs", why:"That describes the primary sector."},
     {t:"Jobs in government", why:"The split is by security, pay and status, not by public versus private employer."}]},
   {id:"e2u10-q16", lesson:"e2u10-l8", level:2, q:"Why, according to Piore, don’t employers simply raise wages in low-status jobs to attract local workers?", options:[
     {t:"Wages signal status, so pay would rise all up the ladder.", ok:true, why:"Right. Raising pay at the bottom would push up pay all the way up the job ladder. Piore called this structural inflation; recruiting migrants avoids it."},
     {t:"Because the law forbids raising wages", why:"Piore’s argument is about the structure of pay and status, not a legal ban."},
     {t:"Because local workers don’t need money", why:"Local workers need income; they avoid low-status jobs for reasons of status and identity."},
     {t:"Because migrants always demand higher wages than local workers", why:"Piore argued the opposite: target-earning migrants may accept low-status jobs."}]},
   {id:"e2u10-q17", lesson:"e2u10-l8", level:2, q:"Large numbers of migrants from one country move to the country that once ruled it as a colony, sharing its language. Which theory gives this the most weight?", options:[
     {t:"Historical-structural (world-systems) theory", ok:true, why:"Right. These views stress colonial ties, language, trade and investment as links that channel migration."},
     {t:"Neoclassical micro theory", why:"It focuses on individual wage calculations, not historical links between countries."},
     {t:"NELM", why:"NELM focuses on household risk and income, not colonial history."},
     {t:"Ravenstein’s step migration", why:"Step migration is about stages of movement, not colonial links."}]},
   {id:"e2u10-q56", lesson:"e2u10-l8", level:1, q:"Which is an example of a state recruiting migrant workers, as described in this lesson?", options:[
     {t:"West Germany’s recruitment agreements with Italy (1955) and Turkey (1961)", ok:true, why:"Correct. West Germany recruited “guest workers” from 1955 and stopped in 1973."},
     {t:"Ravenstein’s 1885 paper", why:"That was a study of census data, not a recruitment scheme."},
     {t:"A family paying for a son’s journey to the city", why:"That is a household decision, not a state recruiting workers."},
     {t:"A village sending news to a city through a network", why:"That describes a network, not state recruitment."}]},
   {id:"e2u10-q57", lesson:"e2u10-l8", level:2, q:"Many migrants from Algeria, Morocco and Senegal went to France. What does the historical-structural view point to as part of the reason?", options:[
     {t:"Colonial ties that left a shared language, schools and transport routes", ok:true, why:"Right. Historical links between places guide where migrants go."},
     {t:"France being the nearest country to each of them", why:"Distance alone doesn’t explain it. The shared colonial history does much of the work."},
     {t:"Each migrant’s personal calculation of expected income, and nothing else", why:"That is the wage-gap view. The historical-structural view looks at history and the world economy."},
     {t:"Families spreading risk", why:"That is NELM’s focus, not the historical-structural view."}]},
   {id:"e2u10-q58", lesson:"e2u10-l8", level:2, q:"In her work on “global cities”, what did Saskia Sassen argue such cities need?", options:[
     {t:"Both highly paid professionals and many low-paid service workers", ok:true, why:"Right. Finance and business create top jobs, and also demand for cleaners, cooks, carers and couriers, many of them migrants."},
     {t:"Only highly paid professionals", why:"Sassen stressed that the same economy also creates many low-paid service jobs."},
     {t:"No migrant workers at all", why:"She argued global cities draw in migrant workers at both ends of the job ladder."},
     {t:"Only farm workers", why:"Her argument was about service and professional work in big cities."}]},
   /* ---- Lesson 6 (e2u10-l3) ---- */
   {id:"e2u10-q18", lesson:"e2u10-l3", level:3, q:"A critic says: “Neoclassical theory predicts that migration should stop once wages are equal, yet migration often continues after wage gaps shrink.” Which theories in this unit help explain continued migration?", options:[
     {t:"Network and cumulative causation theories", ok:true, why:"Right. Ties built up over time keep lowering the cost of moving. Once networks exist, migration can continue even when the original wage gap has narrowed (Lesson 6)."},
     {t:"Only Ravenstein’s laws, because they are laws of nature", why:"Ravenstein’s patterns are generalizations, not laws, and don’t explain persistence."},
     {t:"No theory can explain it", why:"Network theory and cumulative causation were developed partly to explain persistence."},
     {t:"The Harris–Todaro model, because it says wages never matter", why:"Harris–Todaro is about expected wages; it says wages matter a great deal."}]},
   {id:"e2u10-q19", lesson:"e2u10-l3", level:1, q:"What is a migration network?", options:[
     {t:"Personal ties linking migrants and non-migrants", ok:true, why:"Correct. Ties of family, friendship and shared community link migrants, former migrants and non-migrants. This follows Massey and colleagues’ 1993 description."},
     {t:"A government database of migrants", why:"A network here means personal ties, not a database."},
     {t:"A computer network used by border agencies to track people", why:"The term is about social ties, not technology."},
     {t:"An international treaty on migration", why:"Treaties are legal agreements between states, not personal ties."}]},
   {id:"e2u10-q20", lesson:"e2u10-l3", level:2, q:"Sione moves to Auckland and stays with his aunt, who found him a job at her workplace. Next year he helps his friend do the same. This is an example of…", options:[
     {t:"chain migration", ok:true, why:"Right. Housing and work arranged through personal ties with earlier migrants, then passed on."},
     {t:"step migration", why:"Step migration is moving in stages, village to town to city. This is about how the move was arranged."},
     {t:"a counter-stream", why:"A counter-stream is a flow back the other way. Sione and his friend move in the same direction."},
     {t:"relative deprivation", why:"Relative deprivation is feeling poorer than neighbors. Nothing here is about comparison."}]},
   {id:"e2u10-q21", lesson:"e2u10-l3", level:1, q:"Who applied the idea of cumulative causation to migration in 1990?", options:[
     {t:"Douglas Massey", ok:true, why:"Correct. Massey (1990, *Population Index*) built on Gunnar Myrdal’s 1957 concept."},
     {t:"E. G. Ravenstein", why:"Ravenstein wrote in the 1880s, about distance and steps."},
     {t:"Oded Stark", why:"Stark is known for the new economics of labor migration and relative deprivation."},
     {t:"Everett Lee", why:"Lee wrote the 1966 push–pull model."}]},
   {id:"e2u10-q22", lesson:"e2u10-l3", level:2, q:"Which of these is a mechanism of **cumulative causation**?", options:[
     {t:"In a village where many have left, going abroad becomes a normal step into adulthood.", ok:true, why:"Right. A culture of migration is one of the mechanisms Massey and colleagues describe."},
     {t:"A government builds a seawall that lets a village stay.", why:"That reduces the need to move; it isn’t migration feeding itself."},
     {t:"The wage gap between two places narrows.", why:"That would reduce one reason to move. It isn’t migration feeding itself."},
     {t:"A census records birthplaces.", why:"That is a way of measuring migration, not a cause of more migration."}]},
   {id:"e2u10-q23", lesson:"e2u10-l3", level:3, q:"Hein de Haas (2010) agreed that network theories explain a lot. What did he argue they are weaker at explaining?", options:[
     {t:"Why migration slows down or stops", ok:true, why:"Right. Networks explain why migration continues, but not why it declines. Networks can also exclude newcomers or pass on news of hardship."},
     {t:"Why migrants from one village go to the same city", why:"That is exactly what network theories explain well."},
     {t:"Why contacts lower the cost of moving", why:"That is the core of network theory, and it explains it well."},
     {t:"Why migration continues after the first pioneers", why:"Network theories explain this well. Their weakness is explaining decline."}]},
   {id:"e2u10-q24", lesson:"e2u10-l3", level:1, q:"Which geographer studied rural–urban migration in Africa as a system with feedback (1970)?", options:[
     {t:"Akin Mabogunje", ok:true, why:"Correct. His 1970 article is a founding text of migration systems theory."},
     {t:"Douglas Massey", why:"Massey applied cumulative causation to migration (1990)."},
     {t:"Everett Lee", why:"Lee wrote the 1966 push–pull model."},
     {t:"Michael Piore", why:"Piore developed dual labor market theory."}]},
   /* ---- Lesson 7 (e2u10-l9) ---- */
   {id:"e2u10-q25", lesson:"e2u10-l9", level:1, q:"In de Haas’s framework, what are **migration capabilities**?", options:[
     {t:"People’s freedom to move: no obstacles, and the means to act", ok:true, why:"Correct. Freedom from obstacles is negative liberty; the means to act is positive liberty. De Haas draws on Isaiah Berlin’s two liberties and on Sen’s capabilities."},
     {t:"People’s wish to move", why:"That is aspirations, the other half of the framework."},
     {t:"A country’s border controls", why:"Border rules affect capabilities. But capabilities are about people’s freedom and means to move."},
     {t:"The number of migrants a country accepts through its visa system each year", why:"That is a policy outcome, not the concept of capability."}]},
   {id:"e2u10-q26", lesson:"e2u10-l9", level:2, q:"Two neighbors both stay in their village. Ana has a job offer abroad but loves her life at home. Kofi dreams of leaving but has no passport or savings. In de Haas’s framework, how do their cases differ?", options:[
     {t:"Ana shows voluntary immobility; Kofi shows involuntary immobility.", ok:true, why:"Right. Both stay, but Ana could leave and chooses not to, while Kofi wants to leave and can’t."},
     {t:"Both show acquiescent immobility.", why:"Acquiescent immobility means neither wanting to move nor being able to. Ana is able, and Kofi wants to."},
     {t:"Ana shows involuntary immobility; Kofi shows voluntary immobility.", why:"That is the wrong way round. Ana chooses to stay; Kofi is unable to leave."},
     {t:"Both show voluntary mobility.", why:"Neither has moved, so neither shows mobility."}]},
   {id:"e2u10-q27", lesson:"e2u10-l9", level:3, q:"Surveys suggest far more people would like to emigrate than actually do. Which explanation best uses the aspirations–capabilities framework?", options:[
     {t:"Many want to move but lack the means.", ok:true, why:"Right. Many have aspirations to move but lack capabilities such as money, documents, visas or contacts. This gap is what Carling called involuntary immobility."},
     {t:"People who say they want to move are lying.", why:"Survey answers can be unstable, but the framework explains the gap through constraints, not dishonesty."},
     {t:"Push factors are too weak everywhere.", why:"Push–pull language misses the issue: the gap is between wanting and being able."},
     {t:"Migration networks prevent everyone from moving.", why:"Networks usually make moving easier; lacking them is one capability constraint."}]},
   {id:"e2u10-q59", lesson:"e2u10-l9", level:1, q:"In de Haas’s framework, what is **acquiescent immobility**?", options:[
     {t:"Neither wanting to move nor being able to", ok:true, why:"Correct. Kerilyn Schewel’s term describes people with low aspirations and low capabilities."},
     {t:"Wanting to move but being unable to", why:"That is involuntary immobility."},
     {t:"Being able to move but choosing to stay", why:"That is voluntary immobility."},
     {t:"Being forced to move", why:"That is involuntary mobility, as with refugees."}]},
   {id:"e2u10-q60", lesson:"e2u10-l9", level:2, q:"Invented figures. In a survey of 3,000 adults, 600 say they would like to move abroad. Five years later, 72 of those 600 have moved. What share of the people who wished to move actually moved?", options:[
     {t:"12%", ok:true, why:"Right. 72 ÷ 600 × 100 = 12%. Divide by the people who wished to move."},
     {t:"2.4%", why:"2.4% is 72 ÷ 3,000: you divided by everyone surveyed."},
     {t:"20%", why:"20% is the share who wished to move (600 ÷ 3,000)."},
     {t:"88%", why:"88% is the share of wishers who did **not** move."}]},
   {id:"e2u10-q61", lesson:"e2u10-l9", level:3, q:"A report uses one survey question (“Would you like to move abroad?”) to claim that 40% of a country’s adults will soon emigrate. What is the main problem?", options:[
     {t:"A wish isn’t a plan; many who wish to move never prepare or lack the means.", ok:true, why:"Right. Carling and Schewel suggest asking about plans and preparations as well. The gap between aspirations and capabilities is the whole point of de Haas’s framework."},
     {t:"Surveys can never tell us anything about migration.", why:"Surveys are useful evidence about aspirations. The problem is reading a wish as a forecast."},
     {t:"40% is too low to matter.", why:"The size isn’t the problem. Wishes don’t predict who will actually move."},
     {t:"People who want to move always do so within a year, so the 40% figure is right.", why:"Most people who say they want to move haven’t moved years later."}]},
   /* ---- Lesson 8 (e2u10-l4) ---- */
   {id:"e2u10-q28", lesson:"e2u10-l4", level:1, q:"What did Zelinsky’s 1971 “mobility transition” propose?", options:[
     {t:"That mobility changes in phases as societies modernize", ok:true, why:"Correct. The kinds and amounts of movement change in regular phases. Zelinsky linked mobility phases to the demographic transition."},
     {t:"That migration always falls steadily as countries develop", why:"His phases include a rise in rural–urban migration and emigration during early transition."},
     {t:"That refugees should be resettled", why:"His hypothesis is about patterns of mobility, not refugee policy."},
     {t:"That households spread risk through migration", why:"That is NELM (Stark and Bloom, 1985)."}]},
   {id:"e2u10-q29", lesson:"e2u10-l4", level:1, q:"Across countries today, where is emigration usually highest?", options:[
     {t:"In middle-income countries", ok:true, why:"Correct. This is the migration hump: lower in the poorest and the richest countries."},
     {t:"In the poorest countries", why:"The poorest often lack the money, education and contacts to emigrate in large numbers."},
     {t:"In the richest countries", why:"Emigration tends to be lower in rich countries, which usually receive more immigrants."},
     {t:"Equally everywhere", why:"Cross-country data show a clear hump shape, not an even spread."}]},
   {id:"e2u10-q30", lesson:"e2u10-l4", level:2, q:"Why might rising incomes in a poor country increase emigration at first?", options:[
     {t:"More households can afford to move, and aspirations rise.", ok:true, why:"Right. Education and information raise aspirations. Development raises both capabilities and aspirations."},
     {t:"Because richer people always come to dislike their home country", why:"The explanation is about resources and aspirations, not dislike of home."},
     {t:"Because rich countries stop accepting migrants", why:"That would reduce emigration, not increase it."},
     {t:"Because development makes travel more expensive", why:"Development usually makes travel more affordable."}]},
   {id:"e2u10-q31", lesson:"e2u10-l4", level:3, q:"Which evidence would best test whether **one** poor country’s emigration follows the hump as its income grows?", options:[
     {t:"Yearly data that follow that country, and similar ones, over several decades", ok:true, why:"Right. To learn what happens inside a country over time, you need data that follow countries over time. Researchers disagree on what such data show."},
     {t:"A chart comparing 150 countries in a single year", why:"That shows a pattern across countries. It can’t prove what one country will do as it grows."},
     {t:"A survey asking people whether they would like to emigrate", why:"Wishes are not moves, and one survey doesn’t follow change over time."},
     {t:"The story of one family that emigrated", why:"One family can’t show what happens to a whole country’s emigration."}]},
   {id:"e2u10-q36", lesson:"e2u10-l4", level:2, q:"Which countries are often cited as having moved from mainly sending emigrants to receiving many immigrants within a few decades? Zelinsky’s model suggests this pattern.", options:[
     {t:"Italy, Spain, Ireland and the Republic of Korea", ok:true, why:"Right. Each went from large emigration to significant immigration as its economy grew."},
     {t:"Only countries that never had any emigration", why:"The point is that these countries did have large emigration before."},
     {t:"No country has ever made this change", why:"Several have, which is why the model is discussed."},
     {t:"The poorest countries, as soon as their incomes began to rise", why:"The hump suggests emigration from the poorest countries often rises at first as incomes grow. These four changed from emigration to immigration as they became high-income economies."}]},
   {id:"e2u10-q62", lesson:"e2u10-l4", level:2, q:"In his 2020 paper “The Emigration Life Cycle”, where did Michael Clemens find that emigration tends to slow and then fall, in income per person (PPP)?", options:[
     {t:"It slows after roughly US$5,000 and falls after roughly US$10,000.", ok:true, why:"Correct. Below these levels, emigration tends to rise with income across countries."},
     {t:"It falls as soon as income rises above US$500.", why:"Clemens found emigration rising with income in poor countries before it slows."},
     {t:"It never slows, at any income.", why:"He found a hump: emigration slows and then falls at higher incomes."},
     {t:"It slows only above US$100,000.", why:"The turning points he reported are far lower: about US$5,000 and US$10,000."}]},
   /* ---- Lesson 9 (e2u10-l10) ---- */
   {id:"e2u10-q32", lesson:"e2u10-l10", level:1, q:"What is **brain waste**?", options:[
     {t:"Skilled migrants working in jobs below their training", ok:true, why:"Correct. This often happens because qualifications aren’t recognized. Their skills are lost to both the origin and the destination."},
     {t:"Skilled people leaving their country", why:"That is brain drain."},
     {t:"More people training at home because they might emigrate", why:"That is the incentive effect behind brain gain."},
     {t:"Skilled migrants returning home", why:"That is part of brain circulation."}]},
   {id:"e2u10-q33", lesson:"e2u10-l10", level:2, q:"Abarcar and Theoharides (2024) studied nurses in the Philippines. What did they find when US demand for nurses rose?", options:[
     {t:"Enrollment and licensing rose, but pass rates fell", ok:true, why:"Correct. There were about nine extra licensed nurses per emigrant, though exam pass rates fell. Evidence of an incentive (brain gain) effect, with a cost in measured quality."},
     {t:"Nursing schools closed because so many students emigrated", why:"Enrollment and the number of nursing programs rose, not fell."},
     {t:"Nothing changed in the Philippines", why:"They found large changes in nursing education."},
     {t:"Quality of training rose sharply", why:"Measured quality (licensing-exam pass rates) fell."}]},
   {id:"e2u10-q34", lesson:"e2u10-l10", level:3, q:"Fatima asks whether skilled emigration is good or bad for countries of origin. What is the best summary of the research?", options:[
     {t:"It depends on how many leave, the sector, links with home, and policies.", ok:true, why:"Right. Links with home mean whether migrants return or stay connected, and policies matter in both countries. Researchers find both losses (brain drain, brain waste) and gains (incentive effects, remittances, circulation)."},
     {t:"It is always a pure loss for the country of origin, whatever the policies.", why:"Evidence on incentive effects, remittances and circulation shows gains as well as losses."},
     {t:"It is always a pure gain.", why:"Losing many of a small country’s doctors or nurses can harm health services."},
     {t:"It has no effect either way.", why:"Studies find real effects in both directions."}]},
   {id:"e2u10-q35", lesson:"e2u10-l10", level:1, q:"What is WHO’s Health Workforce Support and Safeguards List?", options:[
     {t:"A list of countries with severe shortages, where active recruitment is discouraged", ok:true, why:"Correct. It supports the voluntary WHO Global Code of Practice (2010). The 2023 edition named 55 countries; WHO reviews the list every three years."},
     {t:"A list of nurses and doctors who are banned from leaving their own country to work abroad", why:"The list names countries, not people, and nobody is banned from moving."},
     {t:"A list of rich countries that must hire foreign doctors", why:"It names countries with shortages, to protect them from active recruitment."},
     {t:"A treaty that ranks hospitals", why:"It is a list linked to a voluntary code, not a treaty, and it doesn’t rank hospitals."}]},
   {id:"e2u10-q63", lesson:"e2u10-l10", level:2, q:"AnnaLee Saxenian described engineers who worked in the United States and later helped build technology industries in places such as Taiwan and India. Which idea does this show?", options:[
     {t:"Brain circulation", ok:true, why:"Right. Skills and contacts gained abroad came back home through returns and back-and-forth links."},
     {t:"Brain waste", why:"Brain waste is skills going unused. These engineers used their skills in both places."},
     {t:"Brain drain only", why:"Their skills returned home, so it isn’t only a loss."},
     {t:"Relative deprivation", why:"That is about households feeling poorer than neighbors, not about skills."}]},
   {id:"e2u10-q64", lesson:"e2u10-l10", level:2, q:"Invented figures. Over ten years, 300 doctors emigrate from Country V. The chance of working abroad leads 450 more people than before to qualify as doctors, and they stay. What is the net change in doctors at home?", options:[
     {t:"A gain of 150", ok:true, why:"Right. 450 − 300 = 150. The incentive effect is bigger than the loss."},
     {t:"A loss of 300", why:"That counts only the doctors who left. Add the 450 extra doctors trained."},
     {t:"A gain of 750", why:"750 adds both numbers. The 300 who left are a loss, so subtract them."},
     {t:"A loss of 150", why:"The sign is the wrong way round: more doctors trained than left."}]},
   /* ---- Lesson 10 (e2u10-l5) ---- */
   {id:"e2u10-q37", lesson:"e2u10-l5", level:2, q:"In one region, the number of women migrants rose over 20 years, but their share of all migrants fell. How is this possible?", options:[
     {t:"The number of men migrants rose faster than the number of women.", ok:true, why:"Right. A share compares women with the total. If men increase faster, the women’s share falls even while their number grows."},
     {t:"It isn’t possible: a rising number of women always means a rising share.", why:"A share depends on the total too. If the total grows faster, the share can fall."},
     {t:"Women stopped migrating altogether.", why:"The number of women rose, so they didn’t stop."},
     {t:"The region counted only men in the later year.", why:"Nothing suggests that. The pattern follows from men increasing faster."}]},
   {id:"e2u10-q38", lesson:"e2u10-l5", level:2, q:"What does “feminization of migration” most accurately describe?", options:[
     {t:"More women migrating independently as workers and earners", ok:true, why:"Right. It also means greater attention to women in research. It is about how women migrate and how visible they are, not a female majority."},
     {t:"Women becoming a large majority of all the world’s migrants", why:"UN DESA puts women and girls at 48%; male migration has recently grown faster."},
     {t:"Migration laws written only for women", why:"The term describes patterns of migration, not laws."},
     {t:"Men no longer migrating", why:"Men are still just over half of international migrants."}]},
   {id:"e2u10-q39", lesson:"e2u10-l5", level:1, q:"Who coined the term “global care chain” (2000)?", options:[
     {t:"Arlie Russell Hochschild", ok:true, why:"Correct. In “Global Care Chains and Emotional Surplus Value” (2000)."},
     {t:"Hein de Haas", why:"De Haas developed the aspirations–capabilities framework."},
     {t:"Douglas Massey", why:"Massey is known for cumulative causation and network theory."},
     {t:"Michael Piore", why:"Piore developed dual labor market theory."}]},
   {id:"e2u10-q65", lesson:"e2u10-l5", level:1, q:"Hochschild’s example of a care chain drew on Rhacel Salazar Parreñas’s research. Whom did Parreñas study?", options:[
     {t:"Filipina domestic workers in Rome and Los Angeles", ok:true, why:"Correct. Her book *Servants of Globalization* (2001) studied them."},
     {t:"Engineers returning to Taiwan", why:"That was AnnaLee Saxenian’s research on brain circulation."},
     {t:"Mexican migrants in US cities", why:"That was Douglas Massey’s research on networks."},
     {t:"Nurses in the Philippines training for US jobs", why:"That was Abarcar and Theoharides’s study of brain gain."}]},
   {id:"e2u10-q66", lesson:"e2u10-l5", level:2, q:"How did Eleonore Kofman and Parvati Raghuram broaden the idea of global care chains?", options:[
     {t:"They added nurses, care-home workers, teachers, men and elder care.", ok:true, why:"Right. Care chains are wider than mothers and nannies."},
     {t:"They limited it to nannies caring for young children.", why:"They did the opposite: they widened it beyond nannies."},
     {t:"They argued that care work has nothing at all to do with international migration.", why:"They argued that care is central to many migrations."},
     {t:"They replaced it with the idea of brain drain.", why:"They kept the care idea and widened it."}]},
   {id:"e2u10-q67", lesson:"e2u10-l5", level:3, q:"In a village, fathers decide which daughters go abroad for domestic work and control the money they send. Which critique of NELM does this support?", options:[
     {t:"Households aren’t always united; members have unequal power.", ok:true, why:"Right. Gender research showed households as places of negotiation and conflict as well as cooperation."},
     {t:"Families never send migrants.", why:"These families clearly do send migrants. The question is who decides."},
     {t:"Remittances don’t exist.", why:"The daughters send money. The question is who controls it."},
     {t:"Migration is always an individual choice made by each daughter alone.", why:"Here others decide for the daughters, which is the opposite of an individual choice."}]},
   /* ---- Lesson 11 (e2u10-l11) ---- */
   {id:"e2u10-q40", lesson:"e2u10-l11", level:1, q:"Why is “climate refugee” not a legal category under the 1951 Refugee Convention?", options:[
     {t:"Environmental change isn’t one of its five grounds.", ok:true, why:"Correct. The definition covers persecution for reasons of race, religion, nationality, membership of a particular social group or political opinion. Environmental reasons are not among these grounds."},
     {t:"Because the Convention only applies to Europe today", why:"The 1967 Protocol removed the original geographic and time limits."},
     {t:"Because climate change didn’t exist in 1951", why:"The issue is the definition’s grounds, not when the climate began to change."},
     {t:"Because people displaced by disasters never get any protection", why:"They may get protection in other ways, such as human rights law, regional instruments or national schemes."}]},
   {id:"e2u10-q41", lesson:"e2u10-l11", level:2, q:"A news story says “2 million people were displaced by floods this year”, but the figure is IDMC’s count of displacements. What should a careful reader note?", options:[
     {t:"It counts movements, so one person displaced twice counts twice; fewer people may be involved.", ok:true, why:"Right. IDMC counts displacements (movements), not people, so the number of people can be lower."},
     {t:"The figure must be too low, because IDMC counts only people who left their country.", why:"IDMC counts internal displacements, inside countries. The issue is that it counts movements, not people."},
     {t:"All 2 million are refugees under the 1951 Convention.", why:"Floods aren’t a Convention ground, and people displaced inside their country aren’t Convention refugees."},
     {t:"Nothing: displacements and people are always the same number.", why:"They differ whenever someone is displaced more than once."}]},
   {id:"e2u10-q42", lesson:"e2u10-l11", level:2, q:"What is **planned relocation**?", options:[
     {t:"The organized move of a whole community to a safer place", ok:true, why:"Correct. It is usually a last resort against environmental risk. Vunidogoloa in Fiji (2014) is a well-known example."},
     {t:"A visa lottery for individual workers", why:"That is an individual migration pathway, not a community relocation."},
     {t:"Deporting migrants back to their country of origin by force", why:"Planned relocation is about moving communities away from hazards, not deportation."},
     {t:"A person’s step-by-step move to a city", why:"That is step migration."}]},
   {id:"e2u10-q68", lesson:"e2u10-l11", level:1, q:"What does the Falepili Union treaty between Australia and Tuvalu (in force since 2024) offer Tuvaluans?", options:[
     {t:"A ballot-based pathway to permanent residence in Australia", ok:true, why:"Correct. The ballots in 2025 and 2026 each offered up to 280 places."},
     {t:"Automatic refugee status under the 1951 Convention", why:"The treaty creates its own pathway. It doesn’t make anyone a Convention refugee."},
     {t:"Free seawalls for every island", why:"The treaty includes cooperation on climate, but its migration part is the ballot pathway."},
     {t:"Citizenship of Australia for every Tuvaluan at once", why:"It offers a limited number of places each year through a ballot."}]},
   {id:"e2u10-q69", lesson:"e2u10-l11", level:2, q:"Which regional instruments have refugee definitions that include events seriously disturbing public order, which some lawyers argue can cover some disasters?", options:[
     {t:"The 1969 OAU Convention and the 1984 Cartagena Declaration", ok:true, why:"Correct. The first is African; the second is from Latin America. Their wider definitions go beyond the five grounds of the 1951 Convention."},
     {t:"The 2000 Palermo Protocols", why:"Those are about trafficking and smuggling, not refugee definitions."},
     {t:"The WHO Global Code of Practice", why:"That is about recruiting health workers."},
     {t:"Fiji’s Planned Relocation Guidelines and the Paris Agreement", why:"Those guide community moves inside Fiji; they don’t define refugees."}]},
   {id:"e2u10-q70", lesson:"e2u10-l11", level:3, q:"Two districts face the same drought. In District A, where farmers have irrigation and secure land, few people leave. In District B, where farmers are in debt and have no irrigation, many leave. What does this show?", options:[
     {t:"The environment rarely acts alone; poverty, debt and land rights matter too.", ok:true, why:"Right. The same drought led to different outcomes because other conditions differed."},
     {t:"Drought has no effect on migration.", why:"Drought clearly mattered in District B. Its effect depended on other conditions."},
     {t:"Everyone in District B is a climate refugee.", why:"“Climate refugee” isn’t a legal category, and these moves are probably within the country."},
     {t:"District A’s farmers are a trapped population, too poor to leave the drought.", why:"They stay because they can cope, not because they are too poor to leave."}]},
   /* ---- Lesson 12 (e2u10-l12) ---- */
   {id:"e2u10-q43", lesson:"e2u10-l12", level:1, q:"Which is true of human trafficking under the 2000 Trafficking Protocol?", options:[
     {t:"It can happen entirely within one country.", ok:true, why:"Correct. Trafficking doesn’t require crossing a border."},
     {t:"It always involves illegal entry into another country.", why:"That describes smuggling. Trafficking may involve no border at all."},
     {t:"A victim’s consent always makes it legal.", why:"Consent is irrelevant where any of the listed means is used, and for children."},
     {t:"It only concerns adults.", why:"For children, no means is needed: moving a child for exploitation is trafficking."}]},
   {id:"e2u10-q44", lesson:"e2u10-l12", level:3, q:"Dmitri pays a man to get him across a border without papers. On arrival he is locked in a house and forced to work to pay off a debt that keeps growing. How should this be described?", options:[
     {t:"It began as smuggling and became trafficking once he was held and forced to work.", ok:true, why:"Right. The journey fits smuggling; the coercion for exploitation on arrival fits trafficking. The two can overlap."},
     {t:"Only smuggling, because he agreed to the journey", why:"His agreement to the journey doesn’t cover the exploitation; once force and debt bondage are used, it is trafficking."},
     {t:"Neither, because he chose to travel", why:"Choosing to travel doesn’t remove the crimes committed against him."},
     {t:"Only planned relocation", why:"Planned relocation is an organized community move, unrelated to this case."}]},
   {id:"e2u10-q45", lesson:"e2u10-l12", level:2, q:"What does the Smuggling Protocol (2000) say about the criminal liability of smuggled migrants?", options:[
     {t:"Migrants shall not be prosecuted for having been smuggled.", ok:true, why:"Correct. Article 5 says migrants shall not become liable to criminal prosecution under the Protocol for this; the Protocol targets the smugglers."},
     {t:"Migrants must always be prosecuted as smugglers.", why:"Article 5 says the opposite."},
     {t:"Migrants lose the right to seek asylum.", why:"Its saving clause keeps obligations under refugee law, including non-refoulement."},
     {t:"Only migrants who pay more than a set amount are protected.", why:"The Protocol sets no such threshold."}]},
   {id:"e2u10-q71", lesson:"e2u10-l12", level:2, q:"A 15-year-old is recruited by a family friend and taken to another city to work in a workshop for no pay. No force, threat or deception was used. Under the Trafficking Protocol, is this trafficking?", options:[
     {t:"Yes: for anyone under 18, an act for exploitation is enough.", ok:true, why:"Right. For children, the “means” element isn’t required."},
     {t:"No: no means was used.", why:"For children, no means is needed."},
     {t:"No: no border was crossed.", why:"Trafficking doesn’t require crossing a border."},
     {t:"No: it is migrant smuggling, because a family friend arranged the move.", why:"Smuggling is about illegal entry into another country. This is exploitation inside one country."}]},
   {id:"e2u10-q72", lesson:"e2u10-l12", level:1, q:"Which feature is part of the legal definition of migrant smuggling, but not of trafficking?", options:[
     {t:"Getting someone into another country without permission, for money", ok:true, why:"Correct. Smuggling is defined as procuring illegal entry for a financial or other material benefit. Trafficking is defined by act, means and an exploitative purpose, and needs no border."},
     {t:"Recruiting or moving someone in order to exploit them", why:"That is the act and purpose of trafficking."},
     {t:"Using deception or force", why:"These are “means” in the definition of trafficking."},
     {t:"Taking place only inside one country", why:"Smuggling always crosses a border. Trafficking may or may not."}]},
   {id:"e2u10-q73", lesson:"e2u10-l12", level:3, q:"A student writes: “Lina moved only because wages abroad were higher.” Using this unit, what is the strongest improvement?", options:[
     {t:"Add other lenses: the family’s risk strategy, demand abroad and Rosa’s help.", ok:true, why:"Right. Good explanations combine lenses: the wage gap is part of her story, but the family, employers and network all mattered."},
     {t:"Remove the wage gap completely, because wages never matter to anyone who migrates.", why:"Wages do matter. The problem is using only one lens."},
     {t:"Say she was trafficked.", why:"Nothing in her story involves force, deception for exploitation or abuse of vulnerability."},
     {t:"Say she is a climate refugee.", why:"Drought played a part in her family’s decision, but “climate refugee” isn’t a legal category, and she moved for work."}]}
  ]
});

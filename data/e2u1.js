/* Social Science Primers · Sociology Unit 1 · Thinking sociologically */
ICA.addUnit({
  id:"e2u1", track:"e2", n:1, title:"Thinking sociologically", icon:"🔭",
  blurb:"Ten lessons on what sociology is and how it works. Meet the founders and the five big lenses sociologists look through. Then learn how they test ideas: hypotheses, correlation and cause, rates, surveys, other methods and research ethics. You calculate percentages and rates, read small tables and write short answers along the way.",
  goals:[
    "Explain what sociology studies, and tell a personal trouble from a public issue",
    "Say why sociology began, and what Marx, Durkheim, Weber and Du Bois each added",
    "Use five lenses on one everyday example, including an app’s algorithm",
    "Write a testable hypothesis, tell correlation from cause, and compare places with rates",
    "Choose a research method for a question, and protect the people being studied"
  ],
  read:[
    {book:"soc", where:"Chapter 1, “An Introduction to Sociology”: Sections 1.1 “What Is Sociology?”, 1.2 “The History of Sociology”, 1.3 “Theoretical Perspectives in Sociology” and 1.4 “Why Study Sociology?”", note:"On the LibreTexts mirror each chapter begins with an extra “Introduction” page, so its section numbers are one higher (for example, 1.2 “What Is Sociology?”)."},
    {book:"soc", where:"Chapter 2, “Sociological Research”: Sections 2.1 “Approaches to Sociological Research”, 2.2 “Research Methods” and 2.3 “Ethical Concerns”", note:"On the LibreTexts mirror these are numbered 2.2, 2.3 and 2.4."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What sociology is ===================== */
  {id:"e2u1-l1", title:"What sociology is", minutes:90,
   hook:{q:"Losing a job can feel deeply personal. When millions of people in one country lose their jobs in the same year, where would a sociologist look first for the main cause?", options:["At each person’s effort and character","At how the economy and society are organized","At bad luck, one person at a time","Nowhere: it can’t be explained"], answer:1, reveal:"**At how the economy and society are organized.** C. Wright Mills used this very example. One person out of work in a big city faces a [[personal-trouble|personal trouble]]. Millions losing jobs at once is a [[public-issue|public issue]]. Seeing the issue doesn’t erase anyone’s choices. It adds a second layer of explanation. Linking one life to the wider society is the [[sociological-imagination|sociological imagination]], and this lesson starts there."},
   goals:[
     "Say what sociology, society and culture mean, with an example of each",
     "Tell a personal trouble from a public issue",
     "Work out a simple percentage for two groups, and say why it can’t predict one person",
     "Tell close-up (micro) studies from big-picture (macro) studies"
   ],
   learn:[
    {h:"Sociology: careful study of social life", body:[
      {lead:"Everyone has ideas about how society works. Sociology checks those ideas against evidence."},
      "**[[sociology|Sociology]]** is the systematic study of society and social interaction. *Social interaction* means people acting toward each other: a chat, a sale, a family meal, a protest. *Systematic* means the evidence is gathered in a careful, planned way that other people can check.",
      "Why not just use common sense? Because common sense often says two opposite things. People say “birds of a feather flock together”. People also say “opposites attract”. Both can’t be the general rule. A sociologist would check records of thousands of couples, and ask which pattern is more common, for whom, and when."
    ]},
    {h:"Society and culture", body:[
      "Two words come up all the time. A **[[society]]** is a group of people who live in a defined area, interact with one another and share a culture. **[[culture|Culture]]** is a group’s shared practices, values and beliefs: its whole way of life.",
      "They aren’t the same thing. One society can hold many cultures. India, Nigeria and Indonesia each have many languages and religions inside one country. And one culture can cross borders. Spanish-language music, for example, is shared from Mexico to Spain.",
      {key:"Society is the people and their ties. Culture is their shared way of life."},
      {h:"Your turn 1"},
      "Open your notes app. For each line, write **society** or **culture**, and one reason. The answers are at the start of the next part.",
      {ol:[
        "Everyone living in Ghana, linked by its laws, schools and markets",
        "The custom of bowing to greet people",
        "A religion followed in more than 50 countries",
        "All the people in one city who depend on the same buses, shops and hospital"
      ]}
    ]},
    {h:"Personal troubles and public issues", body:[
      "**Answer to Your turn 1.** (1) Society: the people of one country, linked by shared institutions. (2) Culture: a shared practice. (3) Culture: shared beliefs, crossing many borders. (4) Society: people in one area who interact and depend on each other.",
      "In 1959 the American sociologist {{c-wright-mills|C. Wright Mills}} wrote *The Sociological Imagination*. The book’s title names a habit of mind. The **[[sociological-imagination|sociological imagination]]** is the ability to see how one person’s life connects to the wider society and its history. Mills called these two sides *biography* and *history*.",
      "His main tool is a pair of terms:",
      {list:[
        "A **[[personal-trouble|personal trouble]]** is a problem inside one person’s life and close circle. Its causes are mainly in that small circle.",
        "A **[[public-issue|public issue]]** affects many people and comes from how society is organized. One person can’t solve it alone."
      ]},
      "Mills used unemployment as his example. If one person in a city of 100,000 is out of work, look at that person: their skills, health or luck. If millions are out of work at the same time, the cause is unlikely to be millions of separate failures. Look at the economy instead.",
      {fig:'<svg viewBox="0 0 340 518"><rect class="d-panel" x="6" y="6" width="328" height="232" rx="12" stroke-width="1.5"/><text x="170" y="30" text-anchor="middle">Personal trouble</text><text class="s" x="170" y="48" text-anchor="middle">one person out of work</text><circle class="d-soft" cx="65" cy="72" r="9" stroke-width="1.5"/><circle class="d-soft" cx="95" cy="72" r="9" stroke-width="1.5"/><circle class="d-soft" cx="125" cy="72" r="9" stroke-width="1.5"/><circle class="d-soft" cx="155" cy="72" r="9" stroke-width="1.5"/><circle class="d-soft" cx="185" cy="72" r="9" stroke-width="1.5"/><circle class="d-soft" cx="215" cy="72" r="9" stroke-width="1.5"/><circle class="d-soft" cx="245" cy="72" r="9" stroke-width="1.5"/><circle class="d-soft" cx="275" cy="72" r="9" stroke-width="1.5"/><circle class="d-soft" cx="65" cy="100" r="9" stroke-width="1.5"/><circle class="d-soft" cx="95" cy="100" r="9" stroke-width="1.5"/><circle class="d-soft" cx="125" cy="100" r="9" stroke-width="1.5"/><circle class="d-soft" cx="155" cy="100" r="9" stroke-width="1.5"/><circle class="d-soft" cx="185" cy="100" r="9" stroke-width="1.5"/><circle class="d-rose" cx="215" cy="100" r="9" stroke-width="1.5"/><circle class="d-soft" cx="245" cy="100" r="9" stroke-width="1.5"/><circle class="d-soft" cx="275" cy="100" r="9" stroke-width="1.5"/><circle class="d-soft" cx="65" cy="128" r="9" stroke-width="1.5"/><circle class="d-soft" cx="95" cy="128" r="9" stroke-width="1.5"/><circle class="d-soft" cx="125" cy="128" r="9" stroke-width="1.5"/><circle class="d-soft" cx="155" cy="128" r="9" stroke-width="1.5"/><circle class="d-soft" cx="185" cy="128" r="9" stroke-width="1.5"/><circle class="d-soft" cx="215" cy="128" r="9" stroke-width="1.5"/><circle class="d-soft" cx="245" cy="128" r="9" stroke-width="1.5"/><circle class="d-soft" cx="275" cy="128" r="9" stroke-width="1.5"/><circle class="d-soft" cx="65" cy="156" r="9" stroke-width="1.5"/><circle class="d-soft" cx="95" cy="156" r="9" stroke-width="1.5"/><circle class="d-soft" cx="125" cy="156" r="9" stroke-width="1.5"/><circle class="d-soft" cx="155" cy="156" r="9" stroke-width="1.5"/><circle class="d-soft" cx="185" cy="156" r="9" stroke-width="1.5"/><circle class="d-soft" cx="215" cy="156" r="9" stroke-width="1.5"/><circle class="d-soft" cx="245" cy="156" r="9" stroke-width="1.5"/><circle class="d-soft" cx="275" cy="156" r="9" stroke-width="1.5"/><circle class="d-soft" cx="65" cy="184" r="9" stroke-width="1.5"/><circle class="d-soft" cx="95" cy="184" r="9" stroke-width="1.5"/><circle class="d-soft" cx="125" cy="184" r="9" stroke-width="1.5"/><circle class="d-soft" cx="155" cy="184" r="9" stroke-width="1.5"/><circle class="d-soft" cx="185" cy="184" r="9" stroke-width="1.5"/><circle class="d-soft" cx="215" cy="184" r="9" stroke-width="1.5"/><circle class="d-soft" cx="245" cy="184" r="9" stroke-width="1.5"/><circle class="d-soft" cx="275" cy="184" r="9" stroke-width="1.5"/><text class="s" x="170" y="209" text-anchor="middle">Look for causes in the person’s</text><text class="s" x="170" y="226" text-anchor="middle">skills, health, choices, luck</text><rect class="d-panel" x="6" y="250" width="328" height="232" rx="12" stroke-width="1.5"/><text x="170" y="274" text-anchor="middle">Public issue</text><text class="s" x="170" y="292" text-anchor="middle">many people out of work at once</text><circle class="d-soft" cx="65" cy="316" r="9" stroke-width="1.5"/><circle class="d-rose" cx="95" cy="316" r="9" stroke-width="1.5"/><circle class="d-soft" cx="125" cy="316" r="9" stroke-width="1.5"/><circle class="d-rose" cx="155" cy="316" r="9" stroke-width="1.5"/><circle class="d-rose" cx="185" cy="316" r="9" stroke-width="1.5"/><circle class="d-soft" cx="215" cy="316" r="9" stroke-width="1.5"/><circle class="d-soft" cx="245" cy="316" r="9" stroke-width="1.5"/><circle class="d-rose" cx="275" cy="316" r="9" stroke-width="1.5"/><circle class="d-soft" cx="65" cy="344" r="9" stroke-width="1.5"/><circle class="d-rose" cx="95" cy="344" r="9" stroke-width="1.5"/><circle class="d-rose" cx="125" cy="344" r="9" stroke-width="1.5"/><circle class="d-soft" cx="155" cy="344" r="9" stroke-width="1.5"/><circle class="d-rose" cx="185" cy="344" r="9" stroke-width="1.5"/><circle class="d-soft" cx="215" cy="344" r="9" stroke-width="1.5"/><circle class="d-soft" cx="245" cy="344" r="9" stroke-width="1.5"/><circle class="d-rose" cx="275" cy="344" r="9" stroke-width="1.5"/><circle class="d-rose" cx="65" cy="372" r="9" stroke-width="1.5"/><circle class="d-soft" cx="95" cy="372" r="9" stroke-width="1.5"/><circle class="d-rose" cx="125" cy="372" r="9" stroke-width="1.5"/><circle class="d-soft" cx="155" cy="372" r="9" stroke-width="1.5"/><circle class="d-soft" cx="185" cy="372" r="9" stroke-width="1.5"/><circle class="d-rose" cx="215" cy="372" r="9" stroke-width="1.5"/><circle class="d-rose" cx="245" cy="372" r="9" stroke-width="1.5"/><circle class="d-soft" cx="275" cy="372" r="9" stroke-width="1.5"/><circle class="d-soft" cx="65" cy="400" r="9" stroke-width="1.5"/><circle class="d-rose" cx="95" cy="400" r="9" stroke-width="1.5"/><circle class="d-soft" cx="125" cy="400" r="9" stroke-width="1.5"/><circle class="d-rose" cx="155" cy="400" r="9" stroke-width="1.5"/><circle class="d-rose" cx="185" cy="400" r="9" stroke-width="1.5"/><circle class="d-soft" cx="215" cy="400" r="9" stroke-width="1.5"/><circle class="d-rose" cx="245" cy="400" r="9" stroke-width="1.5"/><circle class="d-soft" cx="275" cy="400" r="9" stroke-width="1.5"/><circle class="d-soft" cx="65" cy="428" r="9" stroke-width="1.5"/><circle class="d-rose" cx="95" cy="428" r="9" stroke-width="1.5"/><circle class="d-soft" cx="125" cy="428" r="9" stroke-width="1.5"/><circle class="d-rose" cx="155" cy="428" r="9" stroke-width="1.5"/><circle class="d-rose" cx="185" cy="428" r="9" stroke-width="1.5"/><circle class="d-soft" cx="215" cy="428" r="9" stroke-width="1.5"/><circle class="d-rose" cx="245" cy="428" r="9" stroke-width="1.5"/><circle class="d-soft" cx="275" cy="428" r="9" stroke-width="1.5"/><text class="s" x="170" y="453" text-anchor="middle">Look for causes in the economy,</text><text class="s" x="170" y="470" text-anchor="middle">history, technology and policy</text><circle class="d-soft" cx="92" cy="504" r="6" stroke-width="1.5"/><text class="s" x="103" y="508">in work</text><circle class="d-rose" cx="192" cy="504" r="6" stroke-width="1.5"/><text class="s" x="203" y="508">out of work</text></svg>', alt:"Two panels of 40 dots each, one above the other. In the top panel, labeled Personal trouble, one dot is highlighted as out of work. In the bottom panel, labeled Public issue, half the dots are highlighted. Under the top panel: look for causes in the person’s skills, health, choices and luck. Under the bottom panel: look for causes in the economy, history, technology and policy.", cap:"The same problem, unemployment, at two scales. When it affects one person, look at that person’s life. When it affects many at once, look at how society is organized."},
    ]},
    {h:"One problem, two views", body:[
      {ex:"Rina, a nurse, spends three hours a day on buses to reach the hospital.\n\nAs a personal trouble: Rina could move closer, change jobs or change shifts.\n\nAs a public issue: many nurses, cleaners and teachers in her city may have the same long trip. Then the cause is probably the housing market or the bus network. Many people, one cause, outside any one life.", label:"Worked example: one problem, two views"},
      "Seeing the public issue doesn’t erase Rina’s choices. It adds a second layer of explanation.",
      {h:"Your turn 2"},
      "In your notes, write about this case in two ways: one sentence as a personal trouble, then one or two sentences as a public issue. Say what you would need to know to decide it really is a public issue. The model answer is at the start of the next part.",
      {ex:"Mateo trained as an engineer in his home country. He now lives abroad and drives a taxi, because employers there don’t accept his degree.", label:"Your turn 2: the case"}
    ]},
    {h:"Patterns describe groups, not one person", body:[
      "**Answer to Your turn 2 (a model).** As a personal trouble: Mateo could take a local course or look for other jobs. As a public issue: many people trained abroad may face the same rule, so the cause is how degrees are recognized in that country. To decide, you would need to know how many migrants work below their training, and why. (The OECD is a group of mostly high-income countries. Its 2023 report on how immigrants settle in finds that in most of its member countries, immigrants with a college degree are more likely than locally born graduates to work in jobs below their level of education.)",
      "The French sociologist {{emile-durkheim|Émile Durkheim}} argued that sociology studies **[[social-fact|social facts]]**. These are laws, morals, values, customs, beliefs, fashions and rituals. They exist before any one person and outside any one person, and they shape how people act. A custom of taking off shoes at the door is a social fact: you didn’t invent it, yet it guides you.",
      "In *Suicide* (1897), Durkheim compared official statistics. He found that suicide rates differed steadily between groups, year after year. Something that looks completely private still followed social patterns. You will see why he thought this happened in Lesson 3.",
      "Here is the careful part. A pattern describes a **group**. It tells you what is more common or less common. It never tells you what one person will do.",
      {ex:"Town A: 50 of 200 young graduates moved abroad last year.\n50 ÷ 200 = 0.25, or 25%.\n\nTown B: 30 of 60 young graduates moved abroad.\n30 ÷ 60 = 0.5, or 50%.\n\nMoving abroad is twice as common in Town B. But Sione, a graduate in Town B, may stay. The pattern is about the group.", label:"Worked example: a pattern in two towns (invented numbers)", mono:true},
      "People also act, resist and change their societies. Sociologists call this capacity **[[agency]]**. Social structures shape and limit choices, but they don’t remove them. And explaining a pattern is not the same as blaming or excusing anyone.",
      {h:"Your turn 3"},
      "The case: in one invented city, 36 of 120 women in a survey said they had left paid work to care for a family member. So did 18 of 90 men. In your notes, write the two percentages. Then answer in one sentence: can you tell from this whether Ana, a woman in that city, will leave her job? The answer is at the start of the next part.",
      "Use a calculator, or open the Formula Lab practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=36/120` and tap **Enter**. In A2 type `=18/90`. Expected: **0.3** and **0.2**. To see them as percentages, select A1 and set **Show as** to **Percent** (on a phone, **Show as** is below the keys, so scroll down to find it). Do the same for A2. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 3: two percentages (practice sheet)"}
    ]},
    {h:"Two scales: micro and macro", body:[
      "**Answer to Your turn 3.** Women: 36 ÷ 120 = 0.3, or **30%**. Men: 18 ÷ 90 = 0.2, or **20%**. Leaving paid work to care was more common among the women in this survey. But you can’t tell what Ana will do: the pattern describes the group, not one person.",
      "Sociologists study social life at two scales.",
      {list:[
        "**[[micro-level|Micro-level]]** analysis looks close up at face-to-face interaction between people or in small groups. Example: how friends use slang in a group chat, or how strangers share seats on a crowded train.",
        "**[[macro-level|Macro-level]]** analysis looks at large structures and long-term change. Example: how a language spreads or declines over generations, or how school systems in 30 countries sort students."
      ]},
      "Many good studies link the two. A study of one family’s budget (micro) can show how rising prices (macro) reach the kitchen table.",
      "Many textbooks add two habits. The first is **seeing the general in the particular**, a phrase credited to Peter Berger’s *Invitation to Sociology* (1963). It means spotting broad patterns, such as who marries whom, inside single lives. The second is **making the familiar strange**: asking why an everyday thing is done the way it is. Why do people in some places face the door in an elevator? Nobody wrote a law, yet almost everyone does it.",
      {table:[
        ["Question","Scale"],
        ["How do two coworkers settle a disagreement?","Micro"],
        ["How has the share of people living in cities changed since 1950?","Macro"],
        ["How does a family decide who cooks?","Micro"],
        ["How do trade rules affect farmers in many countries?","Macro"]
      ]}
    ]},
    {h:"What sociology is for", body:[
      "Sociology has real uses. In 1954 the US Supreme Court ended legal segregation in public schools in *Brown v. Board of Education*. The decision cited research by the psychologists Kenneth and Mamie Clark and other social scientists on how segregation harmed Black children.",
      "Sociology also builds skills for many kinds of work. You learn to plan research, work with data, understand cultural difference and report clearly. People use these skills in market research and user research, public health, human resources, community planning, teaching and law.",
      "Three things sociology is **not**:",
      {list:[
        "**Not social work.** Social work is a helping profession. It may draw on sociology, but sociology itself is a research discipline.",
        "**Not a political position.** Sociologists hold many different views. The discipline asks how society works and tests the answers with evidence.",
        "**Not only about problems.** Sociologists also study friendship, music, sport, food, religion and play."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Sociology is just common sense.”** Common sense often contradicts itself. Sociology tests which claims hold, for whom and when.",
        "**“A pattern tells you what each person will do.”** Patterns describe groups and averages, never one individual.",
        "**“If society shapes us, we have no choices.”** Structures shape and limit choices. People still act and can change things.",
        "**“A public issue isn’t personal.”** It is still felt in personal lives. The sociological imagination adds the wider cause; it doesn’t remove the person."
      ]},
      {tip:"Keep your notes from this lesson. Lesson 2 asks why people started to study society in this way at all."}
    ]}
   ],
   try:[
    {id:"e2u1-l1-x4", after:0, type:"mcq", q:"Dmitri says: “Sociology is just common sense with long words.” What is the best response?", options:[
      {t:"Common sense can contradict itself; sociology tests claims with systematic evidence.", ok:true, why:"Yes. “Birds of a feather flock together” and “opposites attract” can’t both be the rule. Research checks which is true, for whom and when."},
      {t:"He’s right: sociology only describes what everyone already knows.", why:"Research often finds results that surprise people. One example is Durkheim showing that suicide, a seemingly private act, follows stable social patterns."},
      {t:"Sociology avoids common sense by relying only on theory, never on evidence.", why:"The opposite is true. Sociology is strong because it gathers evidence carefully. Theories are tested against data."},
      {t:"Sociology is about opinions, so there’s no way to say whether it’s more than common sense.", why:"Sociology isn’t a collection of opinions. It uses methods such as surveys, observation and experiments that others can check."}
    ]},
    {id:"e2u1-l1-x1", after:3, type:"sort", q:"Each situation is described in a particular way. Sort it by whether the description treats it as a personal trouble or a public issue.", buckets:["Personal trouble","Public issue"], items:[
      {t:"Kenji oversleeps, misses an important exam and has to retake the course.", b:0, why:"The cause and the fix are within Kenji’s own life: his alarm, his sleep, his course. Nothing here points to a wider pattern."},
      {t:"Across a country, young graduates in every region struggle to find jobs that match their training after a recession.", b:1, why:"Many people in different places are affected at once, and the cause named is the economy. That is a public issue in Mills’s sense."},
      {t:"Ana argues with her sister about who should host a family dinner.", b:0, why:"A disagreement inside one family, with no wider social cause described, is a personal trouble."},
      {t:"Rents in a fast-growing city rise so quickly that nurses, teachers and cleaners can no longer afford to live near where they work.", b:1, why:"Many people across several jobs face the same problem because of how the housing market works. That is structural, so it’s a public issue."},
      {t:"Tomás’s bicycle is stolen after he forgets to lock it one evening.", b:0, why:"One event with a cause in one person’s situation is described here. (If thefts were soaring across the city, the description would be different.)"},
      {t:"In many countries, women are much more likely than men to leave paid work to care for young children or older relatives.", b:1, why:"A difference between whole groups, repeated across many countries, points to social arrangements. Examples are expectations, pay gaps and childcare. It is not just individual preferences."}
    ]},
    {id:"e2u1-l1-x2", after:3, type:"mcq", q:"Priya is researching why so many people in her town commute more than two hours a day. Which question shows the sociological imagination most clearly?", options:[
      {t:"How have housing costs, job locations and transport policy changed here?", ok:true, why:"Right. Ask how these have changed, and who has been pushed farthest from work. This links many individual commutes to history and social structure. Examples are the housing market, where jobs are, and public decisions about transport."},
      {t:"Why don’t these people just get up earlier and plan their journeys better?", why:"This treats a widespread pattern as a matter of individual effort only. It ignores why so many people face the same problem at once."},
      {t:"Which podcast would make a long commute more enjoyable?", why:"That may help one person cope, but it doesn’t explain anything about why long commutes are common."},
      {t:"Is commuting good or bad?", why:"This asks for a judgment, not an explanation. The sociological imagination asks how personal experience connects to wider social forces."}
    ]},
    {id:"e2u1-l1-x6", after:4, type:"mcq", q:"Sione notices that most of his relatives in a Pacific island village have family members working abroad. These family members send money home. Which explanation best uses the sociological imagination?", options:[
      {t:"Few local jobs and demand for workers abroad shape many families’ choices.", ok:true, why:"Right. Limited local jobs, overseas labor demand, migration schemes and family obligations together shape many families’ decisions in the same way. This explains a shared pattern through economic and social structures. It still leaves room for each family’s own choices."},
      {t:"His relatives simply prefer living abroad to living at home.", why:"Personal preference alone can’t explain why the same choice is so common across a whole community."},
      {t:"It’s a coincidence that so many families made the same choice.", why:"When the same choice repeats across many families, sociologists look for social causes, not luck."},
      {t:"Because it’s a pattern, every family member there will eventually move abroad.", why:"A pattern describes a tendency, not a certainty about each person. Many people stay."}
    ]},
    {id:"e2u1-l1-x7", after:4, type:"explain", q:"In one city, rents have doubled in five years, and thousands of families have moved far from their jobs. Explain how the sociological imagination turns this from a set of personal troubles into a public issue, and why that doesn’t erase personal choice.", size:"3–5 sentences", hint:"Mills’s two terms: a trouble lies within one life; an issue comes from how society is organized.", model:"Seen as a personal trouble, each family’s move is about its own life: its income, budget or choices. Mills’s sociological imagination links biography to history and society. Suppose thousands of families face the same problem at the same time. Then the cause is likely to lie in how society is organized, such as the housing market, wages or city planning. So it is a public issue. Seeing the issue doesn’t erase personal choice. It adds a second layer of explanation. And the pattern describes the group, not what any one family will do.", points:["Describes the personal-trouble view, looking at one family’s life", "Explains that a problem shared by many points to how society is organized", "Names a possible social cause, such as housing, wages or planning", "Says that seeing the public issue adds to personal choice rather than erasing it"]},
    {id:"e2u1-l1-x3", after:5, type:"match", q:"Match each idea to the example that best shows it.", pairs:[
      ["Society","Everyone living in Ghana, linked by laws, markets, schools and media","A society is a group of people living in an area, interacting and sharing a culture."],
      ["Culture","The shared foods, languages, festivals and values of a group","Culture is a group’s shared practices, values and beliefs."],
      ["Sociological imagination","Seeing that one person’s job loss is part of a wave of factory closures","This links a single life (biography) to wider social change (history)."],
      ["Social fact","A legal rule about the minimum age for marriage that applies to everyone","Durkheim’s social facts are rules, customs and values that exist outside individuals and shape them."],
      ["Micro-level study","Observing how strangers share seats on a crowded train","A face-to-face interaction in a small setting is micro-level."],
      ["Macro-level study","Comparing how school systems in 30 countries sort students","Large structures compared across whole countries are macro-level."]
    ]},
    {id:"e2u1-l1-x5", after:6, type:"spot", q:"Mei wrote this summary for a study group. Tap each claim that **misunderstands** sociology.", ask:"misunderstands sociology", parts:[
      "Sociology is ",
      {t:"the systematic study of society and social interaction.", flag:false, why:"This is accurate: it matches the textbook definition."},
      " It studies ",
      {t:"everything from small groups to whole countries,", flag:false, why:"Correct. Sociology works at micro and macro levels."},
      " and ",
      {t:"its patterns tell you exactly what each individual will do.", flag:true, why:"Patterns describe groups and averages. They never predict an individual’s behavior with certainty."},
      " The sociological imagination ",
      {t:"links personal experience to wider social forces and history.", flag:false, why:"That is exactly Mills’s idea: connecting biography and history."},
      " So ",
      {t:"sociologists believe people have no real choices at all.", flag:true, why:"Sociologists study how structures shape and limit choices, not how they remove them. People’s agency is part of the picture."},
      " ",
      {t:"It is basically the same thing as social work.", flag:true, why:"Social work is a helping profession that may draw on sociology. Sociology itself is a research discipline."}
    ]}
   ],
   apply:{intro:"Practice the sociological imagination on your own life and surroundings. Keep notes private unless you choose to share them, and don’t record or photograph anyone.", tasks:[
     {t:"Map one of your own decisions", how:["Choose a decision you’ve made: what you studied, a job you took, where you live, how you spend weekends.","Write two or three personal reasons for it.","Now write the social side. What in your family, community, country, economy or historical moment made that choice possible, likely or hard?","Finally, ask: would someone of a different age, gender, class or country have faced the same options?"], write:"My decision… Personal reasons… Social forces that shaped it… How it might differ for someone else…"},
     {t:"Turn a trouble into an issue", how:["Find a news story about one person’s hardship: a high bill, a lost job, a long wait for treatment.","Write one sentence describing it as a personal trouble.","Then write one or two sentences describing the public issue behind it: how many people might face the same thing, and why."], write:"The story… As a personal trouble… As a public issue…"},
     {t:"Notice unwritten rules", how:["Spend some time somewhere public and ordinary: a waiting line, a bus, a market, a café, a waiting room.","Watch without recording anyone. List five unwritten rules people seem to follow (where they stand, how they speak, how they take turns).","For each rule, note one sign that people follow it, and what might happen if someone broke it."], write:"Where I was… Rule 1… Rule 2… What happens if someone breaks one…"}
   ], proof:"Three things. First, notes connecting one of your own decisions to wider social forces. Second, a news story rewritten as both a personal trouble and a public issue. Third, a list of five unwritten rules you observed."},
   read:[
     {book:"soc", where:"Chapter 1, Section 1.1 “What Is Sociology?” (on LibreTexts: 1.2)", note:"Covers society, culture, the sociological imagination and studying patterns."},
     {book:"soc", where:"Chapter 1, Section 1.4 “Why Study Sociology?” (on LibreTexts: 1.5)", note:"Includes the Brown v. Board of Education story and the careers sociology prepares people for."}
   ]
  },
  /* ===================== LESSON 2 · Why sociology began ===================== */
  {id:"e2u1-l2", title:"Why sociology began", minutes:75,
   hook:{q:"Before factories, most people worked on farms or in small workshops, near family. In the 1800s, millions moved to crowded cities to work for a wage. What new question did this raise for thinkers?", options:["How to build faster machines","What holds a society together when old ties weaken?","How to grow more food on less land","Whether cities should have streetlights"], answer:1, reveal:"**What holds a society together.** When village life, family work and old authorities weakened, thinkers asked what would keep people connected, and why society was changing so fast. Those two questions gave birth to sociology. This lesson shows the changes behind them and the first answers."},
   goals:[
     "Name the three big changes that led to sociology",
     "Say what positivism is, with an example of a question it could test",
     "Explain Marx’s idea of class with a modern example",
     "Say why sociology rejects social Darwinism"
   ],
   learn:[
    {h:"People studied society long before sociology", body:[
      {lead:"Sociology has a birthday in the 1800s, but questions about social life are much older."},
      "Thinkers in many places wrote about how people live together. Examples include Confucius in China and Plato and Aristotle in ancient Greece. In the 13th century, the Chinese historian Ma Duanlin wrote a history that paid attention to the social forces behind events.",
      "The North African scholar **Ibn Khaldun** (1332–1406) went further. In the first draft of his *Muqaddimah* (late 1370s), he proposed a science of society. His central idea was **ʿasabiyyah**, often translated as group cohesion: the loyalty and solidarity that bind a group together.",
      "Think of a sports team. A team whose players trust each other can beat a team of stronger players who don’t. Ibn Khaldun argued that groups with strong cohesion could win power and found dynasties. Over generations, comfort and luxury weakened that cohesion, and a new group with stronger ties could replace them.",
      "Ibn Khaldun wasn’t a sociologist in the modern sense, and the discipline didn’t grow directly from his work. Many scholars, and the course textbook, call him a **forerunner**: someone who had similar ideas before the field existed."
    ]},
    {h:"Three big changes", body:[
      "Sociology became a named discipline in 19th-century Europe because life there was changing fast. Three changes stand out:",
      {list:[
        "**Industrialization**: work moved from farms and small workshops into factories with machines. Many people now worked for a wage, for an employer they didn’t know, on a clock.",
        "**[[urbanization|Urbanization]]**: people moved from villages into fast-growing cities. Cities were crowded, often unhealthy, and full of strangers.",
        "**Political revolutions**: the American Revolution (from 1775) and the French Revolution (from 1789) challenged kings and the church."
      ]},
      "At the same time, the Enlightenment, a movement of the 1700s, spread trust in reason and science. If science could explain nature, people asked, could it also explain society?",
      {fig:'<svg viewBox="0 0 340 452"><defs><marker id="e2u1-l2-cha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="20" y="8" width="300" height="56" rx="10" stroke-width="1.5"/><text x="170" y="31" text-anchor="middle">Industrialization</text><text class="s" x="170" y="51" text-anchor="middle">factories and wage work</text><rect class="d-lup" x="20" y="74" width="300" height="56" rx="10" stroke-width="1.5"/><text x="170" y="97" text-anchor="middle">Urbanization</text><text class="s" x="170" y="117" text-anchor="middle">crowded, fast-growing cities</text><rect class="d-lup" x="20" y="140" width="300" height="56" rx="10" stroke-width="1.5"/><text x="170" y="163" text-anchor="middle">Political revolutions</text><text class="s" x="170" y="183" text-anchor="middle">kings and church challenged</text><path class="d-ink" d="M170 200 L170 234" stroke-width="2" fill="none" marker-end="url(#e2u1-l2-cha)"/><rect class="d-gold" x="20" y="240" width="300" height="104" rx="10" stroke-width="1.5"/><text x="170" y="264" text-anchor="middle">Two new questions</text><text class="s" x="170" y="290" text-anchor="middle">What holds society together</text><text class="s" x="170" y="307" text-anchor="middle">when old ties weaken?</text><text class="s" x="170" y="331" text-anchor="middle">Why is it changing so fast?</text><path class="d-ink" d="M170 348 L170 382" stroke-width="2" fill="none" marker-end="url(#e2u1-l2-cha)"/><rect class="d-sage" x="20" y="388" width="300" height="56" rx="10" stroke-width="1.5"/><text x="170" y="411" text-anchor="middle">A science of society</text><text class="s" x="170" y="431" text-anchor="middle">Comte names it sociology, 1838</text></svg>', alt:"Three boxes stacked at the top: Industrialization (factories and wage work), Urbanization (crowded, fast-growing cities) and Political revolutions (kings and church challenged). An arrow leads down to a box of two new questions: what holds society together when old ties weaken, and why is it changing so fast? Another arrow leads to the last box: a science of society, which Comte named sociology in 1838.", cap:"Three changes in 19th-century Europe raised two questions. Sociology began as an attempt to answer them."},
      {h:"Your turn 1"},
      "Read three invented scenes from the 1840s. In your notes, write which change each one shows, and one question it might raise about society. The answers are at the start of the next part.",
      {ol:[
        "Anna’s village has 300 people. Her cousin writes from the capital, which has grown to 900,000.",
        "Josef no longer weaves at home. He works 12 hours a day at a mill, for a wage, with 200 others.",
        "In Pierre’s town, people who once obeyed the local lord now argue that ordinary citizens should vote."
      ]}
    ]},
    {h:"Comte names a science of society", body:[
      "**Answer to Your turn 1.** (1) Urbanization. A question: how do strangers in a huge city get along without village ties? (2) Industrialization. A question: what happens to family life when work leaves the home? (3) Political revolution. A question: where does authority come from, if not from kings or lords? Other questions are fine if they fit the change.",
      "The word *sociology* was first written by the French writer Emmanuel-Joseph Sieyès, around 1780, in a manuscript he never published. The French thinker **Auguste Comte** (1798–1857) used it again in 1838 and made it famous. His *Course in Positive Philosophy* appeared in volumes from 1830 to 1842.",
      "Comte’s approach is called **[[positivism]]**. Positivism means studying society with the methods of natural science. Society, Comte believed, follows laws, as nature does, and careful observation can discover them. A positivist looks for general patterns and causes in evidence that anyone can observe and check.",
      {ex:"Claim: “People in big cities don’t help strangers.”\n\nA positivist question: In a city and a small town, how often do passers-by stop to help when someone drops a bag of shopping?\n\nWhat to observe: 50 staged drops in each place, counted the same way.\n\nThe result could support the claim or show that it is wrong.", label:"Worked example: from an opinion to a positivist question"},
      "The British writer **Harriet Martineau** (1802–1876) translated and shortened Comte’s work into English in 1853, which spread his ideas to English readers. She was also a researcher herself. You will meet her own work in Lesson 3.",
      {h:"Your turn 2"},
      "Here is a common complaint: “Young people today don’t respect older people.” In your notes, turn it into a positivist question that observation could answer. Say what you would count, and where. The model answer is at the start of the next part."
    ]},
    {h:"Marx: who owns, and who works", body:[
      "**Answer to Your turn 2 (a model).** “On public buses, do passengers aged 18–25 give up their seats to older passengers less often than passengers aged 40–60?” Count on 20 bus rides at different times, and record the age group of each person who gives up a seat. Your question may differ. A good one names something you can see and count, and compares groups.",
      "The German thinker **Karl Marx** (1818–1883) explained society through work and ownership. With Friedrich Engels he wrote *The Communist Manifesto* (1848). Marx never called himself a sociologist, but sociology later took up many of his ideas.",
      "His key terms:",
      {list:[
        "The **means of production** are the things needed to make goods: land, factories, machines, tools.",
        "The **[[bourgeoisie]]** are the owners of the means of production.",
        "The **[[proletariat]]** are the workers, who own no means of production and must sell their labor for a wage."
      ]},
      "In Marx’s view, history is driven by conflict between classes. Under capitalism, he argued, owners profit from the work of the workers, so their interests clash.",
      {ex:"A bakery owner owns the ovens, the shop and the flour. Five bakers own none of these. They work for a wage.\n\nIn Marx’s terms: the owner is the bourgeoisie, the bakers are the proletariat. The bread sells for more than the cost of wages and flour, and the owner keeps the difference.", label:"Worked example: Marx’s terms in a bakery"},
      "Marx’s ideas are still debated. Critics point out that the revolutions he expected did not happen in the most industrial countries, and that many workers later gained a middle-class standard of living. Supporters reply that his questions about ownership and power still explain a great deal. Sociologists across this debate use his question **who owns, and who gains?** (Lesson 4).",
      {h:"Your turn 3"},
      "Apply Marx’s terms to a modern case. In your notes, write 2–3 sentences about a food delivery app. Check your answer against this list:",
      {list:[
        "Names who owns the main means of production (the app, its data and its software)",
        "Names who sells their labor (the riders)",
        "Notes one way their interests might clash",
        "Notes one way this case differs from Marx’s factory (for example, riders often own their own bikes)"
      ]},
      "The model answer is at the start of the next part."
    ]},
    {h:"Spencer: society as a body", body:[
      "**Answer to Your turn 3 (a model).** The company owns the app, its data and its software, which are the main means of production. The riders sell their labor, often paid per delivery. Their interests can clash: lower pay per delivery means higher profit for the company. Unlike Marx’s factory workers, riders often own their bikes and phones, so some sociologists argue the old terms need updating.",
      "The English writer **Herbert Spencer** (1820–1903), author of *The Study of Sociology* (1873), pictured society as a living body. In a body, the heart, lungs and stomach each do a job, and the body survives because they work together. In a society, he argued, families, markets and governments are like organs. Societies, like bodies, evolve from simple to complex.",
      "Spencer coined the phrase “survival of the fittest”. He and others who used his ideas built **social Darwinism**. It claimed that rich people and powerful nations had won a natural contest for survival. The poor and colonized peoples, it said, were “less fit” and should not be helped. Sociology rejects social Darwinism today. Evidence shows that poverty and power come from history and social arrangements, not from natural fitness. And the claim was used to defend cruelty.",
      "Spencer’s picture of society as connected parts survived in a different form: the functionalist lens you will meet in Lesson 4.",
      {table:[
        ["Thinker","Main idea","Still used today?"],
        ["Ibn Khaldun","Group cohesion (ʿasabiyyah) and power","As a forerunner"],
        ["Comte","Positivism: study society like nature","Yes, in changed forms"],
        ["Marx","Class conflict over who owns","Yes, in conflict theory"],
        ["Spencer","Society as a body of parts","The parts idea, yes; social Darwinism, no"]
      ]}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Nobody thought about society before the 1800s.”** Many thinkers did. What was new was a named, organized discipline.",
        "**“Comte invented the word sociology.”** Sieyès wrote it first, around 1780. Comte made it famous.",
        "**“Marx was a sociologist.”** He never called himself one. Sociology took up his ideas later.",
        "**“Sociology is based on social Darwinism.”** The discipline rejects it."
      ]}
    ]}
   ],
   try:[
    {id:"e2u1-l2-x4", after:1, type:"mcq", q:"Why did sociology begin as a discipline in 19th-century Europe in particular?", options:[
      {t:"Industrialization, cities and revolutions disrupted traditional life.", ok:true, why:"Right. Rapid industrialization, the growth of cities and political revolutions raised new questions about order and change. Familiar communities, work and authority were changed. The success of natural science also suggested that society could be studied in a planned way."},
      {t:"Nobody had ever thought about society before that time.", why:"Thinkers such as Confucius, Plato, Aristotle, Ma Duanlin and Ibn Khaldun reflected on social life much earlier. What was new was a named, organized discipline."},
      {t:"Governments ordered universities to create a new subject.", why:"Sociology grew from thinkers responding to social change, not from a government order."},
      {t:"Societies had become stable, so people finally had time to study them.", why:"The reverse: it was rapid, unsettling change that made understanding society feel urgent."}
    ]},
    {id:"e2u1-l2-x9", after:1, type:"sort", q:"Which of the three big changes does each scene from the 1800s show most clearly?", buckets:["Industrialization","Urbanization","Political revolution"], items:[
      {t:"A weaver stops working at home and takes a wage job in a mill with 300 machines.", b:0, why:"Work moving from the home into a factory, for a wage, is industrialization."},
      {t:"A port town of 20,000 people grows to 200,000 in fifty years.", b:1, why:"Fast growth of a city as people move in from the countryside is urbanization."},
      {t:"Citizens remove a king and write a constitution that limits the power of rulers.", b:2, why:"Challenging the old authority of kings is a political revolution."},
      {t:"Families from many villages crowd into the same few streets, where nobody knows their neighbors.", b:1, why:"Crowded city life among strangers is a result of urbanization."},
      {t:"A factory owner sets work hours by the clock instead of by daylight and the seasons.", b:0, why:"Clock-based wage work is part of industrialization."},
      {t:"People who once obeyed the local lord now demand the right to vote.", b:2, why:"New demands about who holds power belong to the political revolutions of the period."}
    ]},
    {id:"e2u1-l2-x11", after:2, type:"mcq", q:"Which research plan would Auguste Comte most clearly call positivist?", options:[
      {t:"Count how often passers-by help a stranger in a city and a small town, with the same method.", ok:true, why:"Right. It looks for a general pattern in evidence that anyone can observe and check, as natural science does. That is positivism."},
      {t:"Ask a famous writer what he believes city people are like.", why:"One person’s opinion isn’t observed evidence. Positivism tests claims by observation."},
      {t:"Decide that city people are unkind, because the researcher had a bad experience on a visit there.", why:"One bad day is not careful observation. Positivism needs evidence that others can check."},
      {t:"Look for laws of society in old proverbs about cities.", why:"Proverbs are common sense, and they often contradict each other. Positivism checks claims against observation."}
    ]},
    {id:"e2u1-l2-x10", after:3, type:"mcq", q:"A clothing company owns a factory and its sewing machines. Two hundred workers sew shirts there for a wage. In Marx’s terms, which statement is accurate?", options:[
      {t:"The company is the bourgeoisie; the workers are the proletariat.", ok:true, why:"Right. The bourgeoisie own the means of production (the factory and machines). The proletariat own none and sell their labor for a wage."},
      {t:"The workers are the bourgeoisie, because they make the shirts.", why:"Making the goods doesn’t make you an owner. In Marx’s terms, the workers are the proletariat."},
      {t:"Both are the proletariat, because both earn money from the shirts.", why:"Marx divided them by ownership. The owner profits from owning; the workers earn wages."},
      {t:"Marx’s terms only apply to farms, not factories.", why:"Marx wrote mainly about factories and industrial capitalism."}
    ]},
    {id:"e2u1-l2-x12", after:4, type:"mcq", q:"In the late 1800s, a writer argued that poor families were poor because they were “less fit”, so helping them would weaken society. What is this idea called, and how does sociology see it today?", options:[
      {t:"Social Darwinism. Sociology rejects it: poverty comes from history and how society is set up.", ok:true, why:"Right. Others built social Darwinism from Spencer’s ideas. Sociology rejects it: poverty and power have social causes, and the idea was used to defend cruelty."},
      {t:"Positivism; sociology still accepts it as Comte’s main idea.", why:"Positivism is a method: studying society through observation. It isn’t a claim about who is “fit”."},
      {t:"Urbanization; sociology sees it as the main cause of poverty.", why:"Urbanization is the growth of cities, one of the three big changes. It isn’t a claim about who is “fit”."},
      {t:"Social Darwinism; sociology accepts it, because Spencer was a founder.", why:"Being early doesn’t make an idea right. Sociology rejects social Darwinism."}
    ]}
   ],
   apply:{intro:"Connect the start of sociology to your world. Use reliable sources, such as a library, an encyclopedia or a university website.", tasks:[
     {t:"Look for sociology’s roots where you live", how:["Find one thinker from your own region, language or tradition who wrote about how society works. A library, an encyclopedia or a university sociology department page can help.","Note who they were, roughly when they lived, and one idea they had.","Ask whether that idea appears in this lesson’s Europe-centered story, and why or why not."], write:"Thinker… When… Their idea… Is it in the usual story?…"},
     {t:"Three changes in your family’s history", how:["Ask an older relative who agrees, or think about your own family: did anyone move from a village to a city, or from farm work to wage work?","Write what changed in their daily life: work hours, neighbors, family time.","Name which of the three big changes it shows."], write:"Who moved or changed work… What changed day to day… Which big change it shows…"}
   ], proof:"Two things. First, a short profile of a social thinker from your own region or tradition. Second, notes linking a change in one family’s life to industrialization, urbanization or political change."},
   read:[
     {book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology” (on LibreTexts: 1.3)", note:"Read up to and including Karl Marx and Herbert Spencer. The rest of the section is in Lesson 3."}
   ]
  },
  /* ===================== LESSON 3 · Durkheim, Weber and Du Bois ===================== */
  {id:"e2u1-l6", title:"Durkheim, Weber, Du Bois: two ways of knowing", minutes:70,
   hook:{q:"Karl Marx explained society through who owns the land and the factories. When Max Weber explained the rise of capitalism, what extra ingredient did he point to?", options:["Steam engines and new machines","Religious beliefs about work and saving","Gold and silver from overseas","Fast-growing city populations"], answer:1, reveal:"**Religious beliefs.** In *The Protestant Ethic* Weber argued that beliefs about disciplined work and saving helped capitalism grow, not only material conditions. Historians still debate his argument. It shows that sociology’s founders disagreed about what drives society. This lesson sets three of them side by side, and the two ways of doing research they left behind."},
   goals:[
     "Explain how Durkheim used group rates as evidence",
     "Explain Weber’s idea of verstehen and write questions that seek meaning",
     "Say what Du Bois, Martineau and Addams added, and why they were long left out",
     "Tell positivist research from interpretive research, and write one question of each kind"
   ],
   learn:[
    {h:"Durkheim: rates as social facts", body:[
      {lead:"Three founders, three answers to one question: how should we study society?"},
      "**{{emile-durkheim|Émile Durkheim}}** (1858–1917) was a French sociologist who helped make sociology a university subject. In *The Rules of Sociological Method* (1895) he argued that sociology studies **[[social-fact|social facts]]** (Lesson 1). These are laws, customs, values and beliefs that exist outside any one person and shape how people act.",
      "In *Suicide* (1897) he tested this idea on an act that seems completely private. He used official statistics from several European countries and compared suicide rates between groups. The rates were steady from year to year, and they differed between groups, for example between religious groups and between married and unmarried people.",
      "His explanation was social. Rates depended on two things. The first was how strongly people were **integrated** into groups, meaning tied to other people. The second was how strongly they were **regulated**, meaning guided by shared rules. Groups with very weak ties had higher rates. So did times when the usual rules broke down, such as a sudden economic crisis.",
      {key:"Durkheim explained rates, not individual acts. A rate is a fact about a group."}
    ]},
    {h:"Spotting a social fact", body:[
      "A social fact is shared and comes from outside any one person: a law, a custom, a common belief. A personal taste or a feeling in one body is not a social fact.",
      {h:"Your turn 1"},
      "In your notes, write **social fact** or **not a social fact** for each line, with one reason. The answers are at the start of the next part.",
      {ol:[
        "A law that sets the age for starting school",
        "Kofi’s favorite song",
        "The custom of giving gifts at a New Year festival",
        "A headache Mei had on Tuesday"
      ]}
    ]},
    {h:"Weber: understanding meanings", body:[
      "**Answer to Your turn 1.** (1) Social fact: a law that exists outside any one person and guides everyone. (2) Not a social fact: a personal taste. (3) Social fact: a shared custom that people learn and follow. (4) Not a social fact: something in one person’s body.",
      "The German sociologist **{{max-weber|Max Weber}}** (1864–1920) agreed that patterns matter. But he argued that people act on **meanings**, so counting is not enough. Researchers also need **[[verstehen]]**, a German word for deep understanding: grasping what an action means to the people doing it.",
      {ex:"Two people both skip lunch for a month.\n\nAisha is fasting for religious reasons.\nTom is saving money for a trip.\n\nA count shows the same behavior. Verstehen shows two different actions, because they mean different things to the people doing them.", label:"Worked example: one behavior, two meanings"},
      "Weber and the German sociologist Georg Simmel took an **[[antipositivism|antipositivist]]** position. In their view, researchers should focus on the meanings people give their actions, rather than copy the methods of natural science.",
      "Weber’s most famous book is *The Protestant Ethic and the Spirit of Capitalism* (1904–05). He argued that some Protestant beliefs pushed people to work hard and save. In his view, this helped capitalism grow, along with material changes. Historians and sociologists still debate his argument. Weber also described **[[rationalization]]**: more and more of life run by rules, plans and calculation.",
      {h:"Your turn 2"},
      "Kofi’s grandmother walks 3 km to a weekly market, although a supermarket is close to her home. In your notes, write two questions you could ask her that seek verstehen: what the market means to her. Avoid questions with a yes or no answer. Model questions are at the start of the next part."
    ]},
    {h:"Du Bois, Martineau and Addams", body:[
      "**Answer to Your turn 2 (models).** “What does a market day look like for you, from start to finish?” “What would you miss if you shopped at the supermarket instead?” Good questions are open, and they ask about her experience in her own words.",
      "Old histories of sociology often list only European men. The founders were more varied than that.",
      "**W. E. B. Du Bois** (1868–1963) was a Black American sociologist. In 1896–97 he led a door-to-door study of a Black neighborhood in Philadelphia. He published it as *The Philadelphia Negro* (1899; “Negro” was the usual word then). Many white writers blamed the problems of Black residents on their character. Du Bois used evidence to show that the causes were discrimination, poverty and history. In *The Souls of Black Folk* (1903) he described **[[double-consciousness|double consciousness]]**: seeing yourself through your own eyes and, at the same time, through the eyes of a society that looks down on you.",
      "**Harriet Martineau** (Lesson 2) wrote *Society in America* (1837), which analyzed slavery and the position of women in the United States. She also wrote an early guide to observing society. **Jane Addams** (1860–1935) co-founded Hull House in Chicago, whose research shaped policy on child labor and public health.",
      "Why were they left out for so long? Universities and journals were run by people who excluded or ignored women and Black scholars, however good their work was. In the 20th century sociology also became global. For example, Latin American scholars developed dependency theory. It argues that poorer countries stay poor partly because their economies were shaped to serve richer ones. Other scholars dispute how much it explains. You will meet it again in Unit 3.",
      {fig:'<svg viewBox="0 0 340 484"><defs><marker id="e2u1-l2-tla" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-ink" d="M96 10 L96 54" stroke-width="2" fill="none"/><path class="d-ink" d="M86 52 L106 60 M86 60 L106 68" stroke-width="2" fill="none"/><path class="d-ink" d="M96 66 L96 430" stroke-width="2" fill="none" marker-end="url(#e2u1-l2-tla)"/><circle class="d-gold" cx="96" cy="30" r="8" stroke-width="2"/><text x="80" y="35" text-anchor="end">late 1370s</text><text x="114" y="28">Ibn Khaldun</text><text class="s" x="114" y="45">Muqaddimah</text><circle class="d-lup" cx="96" cy="100" r="8" stroke-width="2"/><text x="80" y="105" text-anchor="end">1838</text><text x="114" y="98">Comte</text><text class="s" x="114" y="115">names sociology</text><circle class="d-lup" cx="96" cy="146" r="8" stroke-width="2"/><text x="80" y="151" text-anchor="end">1848</text><text x="114" y="144">Marx and Engels</text><text class="s" x="114" y="161">Communist Manifesto</text><circle class="d-lup" cx="96" cy="192" r="8" stroke-width="2"/><text x="80" y="197" text-anchor="end">1853</text><text x="114" y="190">Martineau</text><text class="s" x="114" y="207">translates Comte</text><circle class="d-lup" cx="96" cy="238" r="8" stroke-width="2"/><text x="80" y="243" text-anchor="end">1897</text><text x="114" y="236">Durkheim</text><text class="s" x="114" y="253">Suicide</text><circle class="d-lup" cx="96" cy="284" r="8" stroke-width="2"/><text x="80" y="289" text-anchor="end">1899</text><text x="114" y="282">Du Bois</text><text class="s" x="114" y="299">Philadelphia Negro</text><circle class="d-lup" cx="96" cy="330" r="8" stroke-width="2"/><text x="80" y="335" text-anchor="end">1904–05</text><text x="114" y="328">Weber</text><text class="s" x="114" y="345">Protestant Ethic</text><circle class="d-sage" cx="96" cy="376" r="8" stroke-width="2"/><text x="80" y="381" text-anchor="end">1959</text><text x="114" y="374">Mills</text><text class="s" x="114" y="391">Sociological Imagination</text><text class="s" x="170" y="456" text-anchor="middle">Not to scale: the break after the 1370s</text><text class="s" x="170" y="474" text-anchor="middle">skips more than four centuries</text></svg>', alt:"A timeline running down the page, not to scale. Late 1370s: Ibn Khaldun, Muqaddimah. Then a break. 1838: Comte names sociology. 1848: Marx and Engels, Communist Manifesto. 1853: Martineau translates Comte. 1897: Durkheim, Suicide. 1899: Du Bois, The Philadelphia Negro. 1904–05: Weber, The Protestant Ethic. 1959: Mills, The Sociological Imagination.", cap:"Landmark works in this unit. Most of sociology’s classic texts come from a few decades of rapid industrial change."}
    ]},
    {h:"Two ways of knowing", body:[
      "The founders left two ways of doing research. Most sociologists today use both.",
      {table:[
        ["Feature","Positivist","Interpretive"],
        ["Main aim","Find patterns and causes","Understand meanings from the inside"],
        ["Usual data","[[quantitative-data|Quantitative data]]: numbers","[[qualitative-data|Qualitative data]]: words, observations, images"],
        ["Typical methods","Statistics, large surveys","Interviews, observation"],
        ["Founder example","Durkheim’s *Suicide*","Weber’s verstehen"]
      ]},
      "The textbook calls the second approach the **[[interpretive-framework|interpretive framework]]**. It seeks to understand social worlds from the participants’ point of view. It often starts without a fixed prediction and produces descriptive, story-like results. It grows from Weber’s verstehen."
    ]},
    {h:"One topic, two ways", body:[
      {ex:"Topic: why more young adults in one city live with their parents into their 30s.\n\nPositivist: Use census figures to find which young adults live with their parents, and test whether this is linked to rents and wages.\n\nInterpretive: Interview 15 young adults and their parents about what living together means to them.\n\nThe numbers show how common it is. The interviews help explain why.", label:"Worked example: one topic, two ways"},
      {h:"Your turn 3"},
      "Choose a topic you care about, such as working from home, a local festival or a sports club. In your notes, write one positivist question and one interpretive question about it. For each, name the kind of data it needs. A model is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model, topic: working from home).** Positivist: “Do employees who work from home two days a week report higher job satisfaction than those who never do?” This needs quantitative data, such as a large survey. Interpretive: “How do parents who work from home experience the line between work and family?” This needs qualitative data, such as interviews.",
      {list:[
        "**“Durkheim could predict who would die by suicide.”** He explained differences in group rates, not individual acts.",
        "**“Weber ignored money and machines.”** He argued that beliefs mattered too, alongside material conditions.",
        "**“Numbers are scientific and words are not.”** Both kinds of data can be gathered carefully or carelessly.",
        "**“The founders were all European men.”** Du Bois, Martineau, Addams and others did major work. They were left out of the story, not out of the work."
      ]}
    ]}
   ],
   try:[
    {id:"e2u1-l2-x6", after:2, type:"mcq", q:"Hana wants to understand why young people in her city spend so much time in internet cafés. A Weberian researcher would most likely start by…", options:[
      {t:"talking with the young people to learn what the cafés mean to them.", ok:true, why:"Yes. The cafés might mean friendship, escape, gaming or a place of their own. Weber’s verstehen means grasping the meaning of an action from the actor’s point of view."},
      {t:"counting café visits and ignoring what the visitors say about them.", why:"Counting can be useful, but a Weberian approach insists on understanding meaning too."},
      {t:"assuming the cafés exist because they serve a function for society as a whole.", why:"That asks what the cafés do for society as a whole. Weber would start with what they mean to the young people."},
      {t:"deciding in advance that the young people are wasting their time.", why:"That’s a value judgment, which Weber argued researchers should keep out of their analysis."}
    ]},
    {id:"e2u1-l2-x1", after:3, type:"match", q:"Match each thinker to the idea most associated with them.", pairs:[
      ["Ibn Khaldun","ʿAsabiyyah: group cohesion that helps groups gain power","Ibn Khaldun’s Muqaddimah linked the rise and fall of dynasties to social cohesion."],
      ["Auguste Comte","Positivism: studying society with the methods of natural science","Comte reintroduced the word sociology and named the positivist approach."],
      ["Karl Marx","History driven by conflict between classes over the means of production","Marx saw class conflict, especially between owners and workers, as the engine of change."],
      ["Émile Durkheim","Social facts that exist outside individuals and shape them","Durkheim argued sociology should study social facts, as he did in Suicide."],
      ["Max Weber","Verstehen: understanding action from the actor’s point of view","Weber argued that to explain an action, you must understand what it means to the people involved."],
      ["W. E. B. Du Bois","A door-to-door empirical study of a Black neighborhood in Philadelphia","The Philadelphia Negro (1899) was one of the first major empirical community studies in the US."]
    ]},
    {id:"e2u1-l2-x2", after:3, type:"order", q:"Put these works in the order they were written or published, earliest first.", items:[
      {t:"Ibn Khaldun completes the first draft of the Muqaddimah", why:"Late 1370s: centuries before the European founders."},
      {t:"Comte’s Course in Positive Philosophy begins to appear", why:"Its volumes appeared from 1830 to 1842."},
      {t:"Marx and Engels publish The Communist Manifesto", why:"1848."},
      {t:"Martineau publishes her translation of Comte", why:"1853, bringing Comte to English-speaking readers."},
      {t:"Durkheim publishes Suicide", why:"1897."},
      {t:"Weber publishes The Protestant Ethic and the Spirit of Capitalism", why:"1904–05, in two parts."},
      {t:"Mills publishes The Sociological Imagination", why:"1959, the most recent of these."}
    ]},
    {id:"e2u1-l2-x5", after:3, type:"spot", q:"A student wrote this paragraph about sociology’s founders. Tap each statement that is **historically wrong**.", ask:"historically wrong", parts:[
      {t:"Auguste Comte invented the word “sociology” for the very first time.", flag:true, why:"Sieyès used it in an unpublished manuscript around 1780. Comte reintroduced and popularized it in 1838."},
      " ",
      {t:"Harriet Martineau translated Comte’s work into English.", flag:false, why:"True: her condensed translation appeared in 1853."},
      " ",
      {t:"Karl Marx described himself as the first sociologist.", flag:true, why:"Marx never called himself a sociologist. His ideas were later taken up within sociology."},
      " ",
      {t:"Durkheim argued that suicide rates are shaped by social integration.", flag:false, why:"True: that is the central argument of Suicide (1897)."},
      " ",
      {t:"Weber explained capitalism’s rise only through money and machines, ignoring beliefs.", flag:true, why:"The reverse: The Protestant Ethic stressed religious beliefs and meanings."},
      " ",
      {t:"Du Bois carried out door-to-door research in Philadelphia.", flag:false, why:"True: his 1896–97 fieldwork led to The Philadelphia Negro (1899)."}
    ]},
    {id:"e2u1-l2-x7", after:3, type:"mcq", q:"Why were Harriet Martineau and W. E. B. Du Bois long left out of standard histories of sociology?", options:[
      {t:"Academic life and its gatekeepers shut out or ignored women and Black scholars, whatever the quality of their work.", ok:true, why:"Right. Their research was rigorous and pioneering; exclusion based on gender and race kept it out of the mainstream story for decades."},
      {t:"They didn’t do any empirical research.", why:"Both did: Martineau wrote an early guide to observing society, and Du Bois led major empirical studies."},
      {t:"They lived after the discipline was already complete.", why:"Martineau was contemporary with Comte, and Du Bois with Weber. They helped build the discipline."},
      {t:"They wrote only fiction.", why:"Martineau did write fiction, but also major non-fiction social analysis. Du Bois wrote extensive social research."}
    ]},
    {id:"e2u1-l2-x3", after:5, type:"sort", q:"Sort each research plan by the approach it mainly follows.", buckets:["Positivist (patterns, numbers, causes)","Interpretive (meanings, from the inside)"], items:[
      {t:"Compare official divorce rates across 40 countries and test whether they rise with women’s employment.", b:0, why:"Large-scale statistics used to test a general relationship between variables: positivist."},
      {t:"Spend six months with a youth football club to understand what the club means to its players.", b:1, why:"Immersion to understand meaning from the insiders’ point of view: interpretive."},
      {t:"Interview ten night-shift workers in depth about how they experience time and family life.", b:1, why:"In-depth interviews about lived experience aim at verstehen: interpretive."},
      {t:"Survey 3,000 randomly chosen adults to measure how often they volunteer and how much they trust neighbors.", b:0, why:"A large random survey producing numbers to compare and relate: positivist."},
      {t:"Read migrants’ letters home to understand how they describe success and failure.", b:1, why:"Interpreting the meanings in people’s own words: interpretive."},
      {t:"Use census data to measure how average household size has changed over 50 years.", b:0, why:"Counting and comparing measurable patterns over time: positivist."}
    ]},
    {id:"e2u1-l2-x8", after:5, type:"explain", q:"A researcher wants to know why young people in one region are leaving farming. Compare how a positivist approach (like Durkheim’s) and an interpretive approach (like Weber’s verstehen) would study this, and explain why most sociologists today use both.", size:"3–5 sentences", model:"A positivist approach looks for patterns and causes, usually with quantitative data. Durkheim used official statistics in *Suicide*. In the same way, a researcher might use census figures or a large survey. These could show which young people leave, and how leaving links to farm income or schooling. An interpretive approach builds on Weber’s idea that people act on meanings. So it seeks verstehen, an insider’s understanding, through interviews or observation. It asks what farming means to these young people and their families. Most sociologists combine the two. Numbers show how common a pattern is. Meanings help explain why it happens.", points:["Says the positivist approach looks for patterns and causes with quantitative data", "Says the interpretive approach looks for meanings from the inside (verstehen), using qualitative data", "Gives a fitting method for each, such as a survey and interviews", "Explains that the two answer different parts of the question, so they are combined"]}
   ],
   apply:{intro:"Connect the founders’ questions to your world. Keep notes about other people private and leave out their names.", tasks:[
     {t:"Find a founder’s question in today’s news", how:["Pick a news story from today about work, cities, technology, religion or inequality.","Decide which founder’s question it fits best. Marx asks: who gains and who loses? Durkheim asks: what holds people together? Weber asks: what does this mean to people? Du Bois asks: how does race shape life chances?","Write two or three sentences on what that founder might notice."], write:"The story… The founder I chose… What they might notice…"},
     {t:"Two ways of asking", how:["Choose a second topic, different from Your turn 3.","Write one positivist research question (about patterns, numbers or causes).","Write one interpretive question (about meanings and experiences).","Note which kind of data each would need, and one thing each would miss."], write:"Topic… Positivist question… Interpretive question… Data each would need… What each would miss…"}
   ], proof:"Two things. First, notes linking a news story to one founder’s question. Second, a positivist question and an interpretive question about the same topic, with the data each needs."},
   read:[
     {book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology” (on LibreTexts: 1.3)", note:"From Georg Simmel and Émile Durkheim to the end of the section. Also covers Du Bois and Addams."}
   ]
  },
  /* ===================== LESSON 4 · Functionalism and conflict theory ===================== */
  {id:"e2u1-l3", title:"Functionalism and conflict theory", minutes:65,
   hook:{q:"A road map and a subway map of the same city look very different. Which one is the true map?", options:["The road map","The subway map","Both: each shows something real, for a different purpose","Neither, because maps leave things out"], answer:2, reveal:"**Both.** Each map leaves things out on purpose so that it can show one thing clearly. Sociology’s big theories work the same way. This lesson shows two of them looking at the same things and seeing different parts of the truth."},
   goals:[
     "Say what a theory and a paradigm are",
     "Use manifest functions, latent functions and dysfunctions to describe an institution",
     "Ask conflict theory’s question about a real case",
     "Give one main critique of each perspective"
   ],
   learn:[
    {h:"Theories are like maps", body:[
      {lead:"A theory helps you notice some things by leaving other things out."},
      "A **[[theory]]** is a proposed explanation of social life that is tested against evidence. For example: “People who move to a new city find work mainly through friends and relatives.” Research can check it.",
      "A **[[paradigm]]** is bigger. It is a broad framework of assumptions and questions that guides which theories researchers build. Sociologists often call the big paradigms **theoretical perspectives**, or simply **lenses**.",
      "Like maps, the lenses aren’t rivals for one prize. A road map and a subway map are both true. Each answers a different question. This lesson covers two lenses that work at the macro level (Lesson 1): they look at whole societies and large structures. Lesson 5 adds three more."
    ]},
    {h:"Functionalism: what does it do for the whole?", body:[
      "**[[structural-functionalism|Structural functionalism]]**, often just called functionalism, sees society as a structure of connected parts. Each part, such as the family, schools or religion, helps keep the whole society stable. It grew from Spencer’s picture of society as a body (Lesson 2) and from Durkheim’s interest in what holds people together.",
      "The American sociologist Talcott Parsons saw a healthy society as balanced. Later sociologists called this state *dynamic equilibrium*: a society keeps changing but stays in balance."
    ]},
    {h:"Merton’s three kinds of effect", body:[
      "Another American, Robert Merton, sorted the effects of any social pattern into three kinds:",
      {list:[
        "**[[manifest-function|Manifest functions]]** are intended and recognized. A school teaches reading and job skills.",
        "**[[latent-function|Latent functions]]** are unintended or unnoticed. Students meet lifelong friends. Schools also give working parents childcare.",
        "**[[dysfunction|Dysfunctions]]** are harmful effects. An exam system with very high stakes may push many students to drop out."
      ]},
      {ex:"A city opens a public library.\n\nManifest: people borrow books and use computers.\nLatent: older people living alone find company; students get a quiet place to study.\nDysfunction: if it closes at 5 p.m., people who work all day can’t use it.", label:"Worked example: Merton’s three effects"},
      {h:"Your turn 1"},
      "Think of a weekly farmers’ market in a town. In your notes, list one manifest function, two latent functions and one possible dysfunction. Say who the dysfunction affects. A model is at the start of the next part."
    ]},
    {h:"Critiques of functionalism", body:[
      "**Answer to Your turn 1 (a model).** Manifest: farmers sell food and residents buy it. Latent: neighbors meet and talk; young people learn about local farming. Dysfunction: prices may be too high for people on low incomes, so they are left out. Your answers may differ, as long as each one fits its type.",
      "Functionalism explains how societies hold together. Critics point to three weaknesses:",
      {list:[
        "**Weak on change and conflict.** If every part helps the whole, it is hard to explain revolutions, strikes or sudden change.",
        "**Sometimes circular.** “Schools exist because society needs them, and we know society needs them because they exist.” The argument goes round in a circle.",
        "**It can make inequality look necessary.** If an unequal arrangement lasts, a functionalist may assume it serves everyone, when it may mainly serve some groups."
      ]},
      "Functionalists reply that Merton’s idea of dysfunction already allows for harm, and that stability is as real as conflict."
    ]},
    {h:"Conflict theory: who gains, who pays?", body:[
      "**[[conflict-theory|Conflict theory]]** sees society as a competition for limited resources: money, land, housing, jobs, power and respect. Its central question is **who benefits, and who pays?**",
      "It starts with Marx and class (Lesson 2). Weber widened it: people compete over status (social honor) and political power as well as money. Du Bois analyzed racial inequality as a conflict over resources and rights.",
      {ex:"A city turns an old public market into a shopping mall.\n\nWho gains? The developer, the city’s tax income, shoppers who like malls.\nWho pays? Stall holders who can’t afford the new rents, and low-income shoppers who lose cheap food.\nWho decided? Who was asked, and who wasn’t?", label:"Worked example: conflict theory’s questions"},
      "**Critique:** conflict theory can overlook the cooperation and shared values that are also real. People don’t only compete; they also help each other, and many arrangements benefit most people.",
      {fig:'<svg viewBox="0 0 340 352"><defs><marker id="e2u1-l3-tla" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="90" y="8" width="160" height="50" rx="12" stroke-width="2"/><text x="170" y="31" text-anchor="middle">A school</text><text class="s" x="170" y="49" text-anchor="middle">one institution</text><path class="d-ink" d="M130 60 L88 92" stroke-width="2" fill="none" marker-end="url(#e2u1-l3-tla)"/><path class="d-ink" d="M210 60 L252 92" stroke-width="2" fill="none" marker-end="url(#e2u1-l3-tla)"/><rect class="d-lup" x="6" y="96" width="160" height="212" rx="10" stroke-width="1.5"/><text x="86" y="120" text-anchor="middle">Functionalism</text><text class="s" x="86" y="140" text-anchor="middle">What does it do</text><text class="s" x="86" y="157" text-anchor="middle">for the whole?</text><text class="s" x="86" y="192" text-anchor="middle">Teaches skills</text><text class="s" x="86" y="209" text-anchor="middle">(manifest)</text><text class="s" x="86" y="236" text-anchor="middle">Lifelong friends</text><text class="s" x="86" y="253" text-anchor="middle">(latent)</text><text class="s" x="86" y="280" text-anchor="middle">Exam pressure</text><text class="s" x="86" y="297" text-anchor="middle">(dysfunction)</text><rect class="d-rose" x="174" y="96" width="160" height="212" rx="10" stroke-width="1.5"/><text x="254" y="120" text-anchor="middle">Conflict theory</text><text class="s" x="254" y="140" text-anchor="middle">Who gains and</text><text class="s" x="254" y="157" text-anchor="middle">who pays?</text><text class="s" x="254" y="192" text-anchor="middle">Who gets into</text><text class="s" x="254" y="209" text-anchor="middle">the best schools?</text><text class="s" x="254" y="236" text-anchor="middle">Who pays the fees</text><text class="s" x="254" y="253" text-anchor="middle">and extra lessons?</text><text class="s" x="254" y="280" text-anchor="middle">Who decides what</text><text class="s" x="254" y="297" text-anchor="middle">is taught?</text><text class="s" x="170" y="330" text-anchor="middle">Same school, different questions,</text><text class="s" x="170" y="347" text-anchor="middle">different findings</text></svg>', alt:"A box labeled A school at the top, with arrows to two tall boxes. The left box, Functionalism, asks what the school does for the whole society: it teaches skills (manifest), creates lifelong friends (latent) and causes exam pressure (dysfunction). The right box, Conflict theory, asks who gains and who pays: who gets into the best schools, who pays the fees and extra lessons, and who decides what is taught.", cap:"Two macro lenses on one school. Functionalism looks at how it serves the whole society; conflict theory looks at who gains and who pays."},
      {h:"Your turn 2"},
      "Return to the farmers’ market from Your turn 1. In your notes, write two conflict-theory questions about it. The model is at the start of the next part."
    ]},
    {h:"Two lenses on one case", body:[
      "**Answer to Your turn 2 (models).** “Who can afford the stall fees, and who is kept out?” “Who decides where the market is held, and whose neighborhood loses or gains from it?” Good questions ask about money, power or access.",
      "The two lenses are often used together. Functionalism asks what a festival does for a town. Conflict theory asks who is priced out of it. Each answer is incomplete alone.",
      {h:"Your turn 3"},
      "Write 3–4 sentences about this case. Check your answer against the list below. A model is at the start of the next part.",
      {ex:"A city builds a new tram line through an older neighborhood. Travel to the city center becomes faster. Within three years, rents near the stops have risen sharply.", label:"Your turn 3: the case"},
      {list:[
        "One functionalist point (a manifest or latent function)",
        "One conflict-theory point (who gains and who pays)",
        "One sentence on why using both lenses helps"
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** A functionalist would note the manifest function: faster travel links the neighborhood to jobs in the center. A latent function may be new shops and cafés near the stops. A conflict theorist would ask who gains and who pays: landlords and newcomers gain, while long-time renters may be pushed out by higher rents. Using both lenses shows the benefits and also who carries the costs.",
      {list:[
        "**“Functionalists think everything is good.”** Merton’s dysfunctions are harmful effects.",
        "**“Conflict theory is only about violence.”** “Conflict” means competing interests, such as rents and wages, as well as open fights.",
        "**“One lens must be right.”** Each asks a different question. Researchers choose the lens that fits their question, or combine several."
      ]}
    ]}
   ],
   try:[
    {id:"e2u1-l3-x9", after:2, type:"sort", q:"A city opens a big public swimming pool. Sort each effect into Merton’s three kinds.", buckets:["Manifest function","Latent function","Dysfunction"], items:[
      {t:"Children learn to swim.", b:0, why:"Teaching swimming is the planned, recognized purpose of a public pool."},
      {t:"People get exercise and cool off in summer.", b:0, why:"Exercise and relief from heat are also intended, recognized purposes."},
      {t:"Teenagers from different schools become friends there.", b:1, why:"New friendships are a real result that nobody planned."},
      {t:"Local cafés near the pool earn more.", b:1, why:"An unplanned side effect for local businesses is a latent function."},
      {t:"Entry fees are too high for low-income families, so their children never learn to swim.", b:2, why:"A harmful effect that leaves some people out is a dysfunction."},
      {t:"Parking near the pool blocks an ambulance route on busy days.", b:2, why:"An effect that harms how the city works is a dysfunction."}
    ]},
    {id:"e2u1-l3-x4", after:3, type:"mcq", q:"Which critique is most often made of structural functionalism?", options:[
      {t:"It struggles to explain change and can make inequality look necessary.", ok:true, why:"Right. By focusing on stability and function, it can miss conflict and change, and treat inequality as if it served everyone."},
      {t:"It focuses so much on conflict that it ignores stability.", why:"That is the usual critique of conflict theory, the opposite perspective."},
      {t:"It studies only tiny face-to-face interactions.", why:"Functionalism is a macro perspective (Lesson 1). It looks at whole societies and large structures."},
      {t:"It refuses to consider institutions such as schools, families or religion.", why:"Institutions are exactly what functionalism analyzes."}
    ]},
    {id:"e2u1-l3-x10", after:4, type:"mcq", q:"A government plans to move a city’s main bus station from the center to the edge of the city, to free land for offices. Which question shows conflict theory most clearly?", options:[
      {t:"Who gains from the new land, and who pays with longer, costlier trips?", ok:true, why:"Right. Asking who benefits and who pays in a competition for space and money is conflict theory’s central question."},
      {t:"How does a bus station help the city run smoothly?", why:"That is a functionalist question about how a part serves the whole."},
      {t:"What does the old bus station mean to people who meet there?", why:"That is a question about meanings, like Weber’s verstehen (Lesson 3). It doesn’t ask who gains and who pays."},
      {t:"How many buses leave the station each hour?", why:"That is a useful fact, but it doesn’t ask who gains and who loses."}
    ]},
    {id:"e2u1-l3-x7", after:5, type:"mcq", q:"A town’s annual music festival brings in tourists, but some long-time residents complain they’ve been priced out of the town center. Which pair of lenses fits this description best?", options:[
      {t:"Functionalism for the festival’s benefits to the town, and conflict theory for who is being priced out", ok:true, why:"Right. The benefits to the economy and community are functionalist observations; the question of who gains and who loses is conflict theory."},
      {t:"Conflict theory for both parts", why:"Conflict theory fits the complaint about prices. But the festival’s benefits to the whole town are a functionalist point."},
      {t:"Positivism for the tourism, and verstehen for the prices", why:"These are ways of doing research (Lessons 2 and 3), not lenses on society. Neither asks what the festival does for the town or who is priced out."},
      {t:"No sociological lens applies to festivals", why:"Every perspective can analyze festivals; they’re rich social events."}
    ]}
   ],
   apply:{intro:"Use the two lenses on things in your own life. These are observation and reflection tasks; keep them respectful and don’t record anyone.", tasks:[
     {t:"Manifest, latent and dysfunctional", how:["Choose an institution or event. Examples are a wedding, a national holiday, a school uniform rule or a community sports league.","List its manifest functions (what it’s meant to do).","List at least two latent functions (useful effects nobody planned).","List one possible dysfunction, and who it affects."], write:"Institution or event… Manifest… Latent… Dysfunction, and who it affects…"},
     {t:"Who gains, who pays?", how:["Find a local news story about a change: a new road, a closed factory, a price rise, a new rule.","List who gains and who pays, as conflict theory would.","Add one thing a functionalist would notice about the same change."], write:"The change… Who gains… Who pays… What a functionalist would notice…"}
   ], proof:"Two things. First, a list of manifest functions, latent functions and a dysfunction for one institution or event. Second, a local change analyzed with both lenses."},
   read:[
     {book:"soc", where:"Chapter 1, Section 1.3 “Theoretical Perspectives in Sociology” (on LibreTexts: 1.4 “Theoretical Perspectives”)", note:"Read the parts on functionalism and conflict theory. Lesson 5 covers the rest of the section."}
   ]
  },
  /* ===================== LESSON 5 · Meanings, gender and combined inequalities ===================== */
  {id:"e2u1-l7", title:"Meanings, gender and intersectionality", minutes:70,
   hook:{q:"In many Western traditions, brides wear white. What has white long meant in parts of East Asia?", options:["Mourning","Wealth","Victory","Youth"], answer:0, reveal:"**Mourning.** One color can carry very different meanings, because meanings aren’t built into things. People create and share them in interaction. That is the starting point of [[symbolic-interactionism|symbolic interactionism]], the first of three more lenses in this lesson."},
   goals:[
     "Explain how symbolic interactionism studies meanings, and use Goffman’s front stage and backstage",
     "Say what feminist theory puts at the center",
     "Read a small table and find a gap that only appears when categories combine",
     "Use several lenses on one app, including the algorithm behind it"
   ],
   learn:[
    {h:"Symbolic interactionism: meanings made together", body:[
      {lead:"The two lenses in Lesson 4 look at whole societies. This one looks closely at people in interaction."},
      "**[[symbolic-interactionism|Symbolic interactionism]]** is a micro-level lens (Lesson 1). It holds that people act on the meanings things have for them, and that those meanings are made and changed in interaction. A *symbol* is anything that stands for something else: a word, a gesture, a color, an emoji.",
      "White means weddings in many Western traditions and has long meant mourning in parts of East Asia. A thumbs-up is friendly in many places and rude in some others. In a group chat, some people read a single “ok.” with a period as cold, and “ok!” as warm. Nobody wrote these rules down; people learned them from each other.",
      "The American thinker George Herbert Mead is seen as the founder of this lens. His student Herbert Blumer named it in 1937.",
      "**Critique:** it can neglect large structures and power, which shape interactions from outside. Its small, close studies are also hard to generalize to whole populations."
    ]},
    {h:"Life as theater: Goffman", body:[
      "The Canadian-American sociologist Erving Goffman treated social life as theater. His approach is called **[[dramaturgy|dramaturgical analysis]]**. His book *The Presentation of Self in Everyday Life* appeared in 1956 and in a longer edition in 1959.",
      {list:[
        "On the **front stage**, we perform for an audience and manage the impression we give. A salesclerk greets customers cheerfully. A job applicant chooses clothes and words with care.",
        "**Backstage**, out of the audience’s view, we relax and drop the performance. Staff joke in the break room."
      ]},
      "Online profiles are a clear front stage: people choose which photos to post and which to delete.",
      {h:"Your turn 1"},
      "Choose one setting from your own life, such as work, a class or a video call. In your notes, write one thing you do on the front stage there to manage the impression you give, and what your backstage looks like. Write only about yourself, not about other people. A model is at the start of the next part."
    ]},
    {h:"Feminist theory", body:[
      "**Answer to Your turn 1 (a model).** “On video calls for work, I sit in front of a plain wall, turn my camera on and speak more formally. Backstage, before the call, I’m in a messy room with my camera off, checking my notes.” Any honest example of managing an impression for an audience fits.",
      "**[[feminist-theory|Feminist theory]]** is a family of perspectives that put **gender** at the center. They study how societies organize relationships between genders, and how this produces inequality. The textbook places feminist theory in the conflict tradition, citing the sociologist Janet Saltzman Chafetz.",
      "Feminist theory works at both levels. At the macro level it studies pay gaps, laws and who holds power. At the micro level it studies everyday life, such as who does unpaid care work at home and who is interrupted in meetings.",
      "**Critique:** early versions treated the experience of white, middle-class women as if it were every woman’s experience. That critique led to the next idea."
    ]},
    {h:"Intersectionality", body:[
      "The American legal scholar Kimberlé Crenshaw introduced the term **[[intersectionality]]** in 1989. It holds that categories such as gender, race, class, age and migration status combine. Together they create experiences that no single category explains.",
      "Crenshaw showed that US anti-discrimination law treated race and sex as separate categories. A company could hire Black men and white women, and so seem fair on both counts, while hiring almost no Black women. The law could miss discrimination aimed at Black women specifically. The sociologist Patricia Hill Collins later described overlapping systems of power as a “matrix of domination” (*Black Feminist Thought*, 1990).",
      "**Debate:** combined groups can be small, so measuring them is hard. Some scholars also argue that the idea is now stretched to cover too much."
    ]},
    {h:"Finding a hidden gap", body:[
      {h:"Your turn 2"},
      "This invented table counts the 60 senior doctors at one hospital by gender and ethnic group.",
      {table:[
        ["Gender","Majority ethnic group","Minority ethnic groups"],
        ["Men","10","20"],
        ["Women","29","1"]
      ]},
      "In your notes, answer:",
      {ol:[
        "Do women look under-represented if you check gender alone?",
        "Do doctors from minority ethnic groups look under-represented if you check ethnicity alone?",
        "Which group is almost missing?"
      ]},
      "The answers are at the start of the next part."
    ]},
    {h:"Five lenses on one app", body:[
      "**Answer to Your turn 2.** (1) Check gender alone: 30 men and 30 women, so women don’t look under-represented. (2) Check ethnicity alone: 39 from the majority group and 21 from minority groups, so minority groups also seem present. (3) Women from minority ethnic groups: only **1** of 60. That gap only appears when you look at the two categories together.",
      "The lenses work best together. Here is one everyday thing seen through all five.",
      {fig:'<svg viewBox="0 0 340 450"><path class="d-ink" d="M110 100 L110 140" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><path class="d-ink" d="M230 100 L230 140" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><path class="d-ink" d="M110 200 L110 240" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><path class="d-ink" d="M230 200 L230 240" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><path class="d-ink" d="M170 200 L170 344" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/><text class="s" x="170" y="16" text-anchor="middle">macro lenses: big structures</text><rect class="d-lup" x="6" y="24" width="160" height="76" rx="10" stroke-width="1.5"/><text x="86" y="47" text-anchor="middle">Functionalism</text><text class="s" x="86" y="68" text-anchor="middle">What does it do</text><text class="s" x="86" y="86" text-anchor="middle">for society?</text><rect class="d-rose" x="174" y="24" width="160" height="76" rx="10" stroke-width="1.5"/><text x="254" y="47" text-anchor="middle">Conflict theory</text><text class="s" x="254" y="68" text-anchor="middle">Who gains and</text><text class="s" x="254" y="86" text-anchor="middle">who loses?</text><rect class="d-panel" x="70" y="140" width="200" height="60" rx="14" stroke-width="2"/><text x="170" y="166" text-anchor="middle">Food delivery app</text><text class="s" x="170" y="186" text-anchor="middle">one everyday thing</text><text class="s" x="52" y="228" text-anchor="middle">both levels</text><text class="s" x="288" y="228" text-anchor="middle">both levels</text><rect class="d-gold" x="6" y="240" width="160" height="76" rx="10" stroke-width="1.5"/><text x="86" y="263" text-anchor="middle">Feminist theory</text><text class="s" x="86" y="284" text-anchor="middle">How does gender</text><text class="s" x="86" y="302" text-anchor="middle">shape the work?</text><rect class="d-panel" x="174" y="240" width="160" height="76" rx="10" stroke-width="1.5"/><rect class="d-soft" x="174" y="240" width="160" height="76" rx="10" stroke-width="1.5"/><text x="254" y="263" text-anchor="middle">Intersectionality</text><text class="s" x="254" y="284" text-anchor="middle">How do gender, class</text><text class="s" x="254" y="302" text-anchor="middle">and migration combine?</text><rect class="d-sage" x="60" y="344" width="220" height="76" rx="10" stroke-width="1.5"/><text x="170" y="367" text-anchor="middle">Symbolic interactionism</text><text class="s" x="170" y="388" text-anchor="middle">What do ratings and</text><text class="s" x="170" y="406" text-anchor="middle">messages mean?</text><text class="s" x="170" y="440" text-anchor="middle">micro lens: everyday interaction</text></svg>', alt:"A central box labeled Food delivery app, joined by dashed lines to five lens boxes. Above it are two macro lenses about big structures. They are Functionalism (what does it do for society?) and Conflict theory (who gains and who loses?). Below it are two lenses that work at both levels. They are Feminist theory (how does gender shape the work?) and Intersectionality (how do gender, class and migration combine?). At the bottom is the micro lens about everyday interaction: Symbolic interactionism (what do ratings and messages mean?).", cap:"Five perspectives looking at one everyday thing. Each asks a different question, so each notices different things."}
    ]},
    {h:"Five lenses on an algorithm", body:[
      "Many apps now use an **algorithm**, a set of steps a computer follows, to make decisions. A delivery app may use customer ratings to decide which riders get the best-paid orders. Each lens asks something different about that algorithm:",
      {list:[
        "**Functionalism:** what does the rating system do for the platform? It matches orders fast and keeps quality up.",
        "**Conflict theory:** who gains and who pays? The company saves on managers; riders with low ratings lose income without a human to appeal to.",
        "**Symbolic interactionism:** what does a star rating mean to customers and riders? A 4-star rating may feel like praise to one customer and like failure to a rider.",
        "**Feminist theory and intersectionality:** do ratings carry customers’ biases about gender, accent or skin color into pay? When an algorithm learns from biased data, the result is called [[algorithmic-bias|algorithmic bias]]."
      ]},
      {h:"Your turn 3"},
      "Write 3–5 sentences about the star ratings in a ride-hailing app, where passengers rate drivers. Use at least three lenses. Check your answer against this list. A model is at the start of the next part.",
      {list:[
        "Names at least three lenses",
        "Asks or answers one question for each lens you name",
        "Includes the conflict question: who gains and who pays?",
        "Ends with why combining the lenses helps"
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (a model).** A functionalist would say ratings help the app run: they reward careful drivers and give passengers confidence. A conflict theorist would ask who gains and who pays: the company controls drivers through ratings, while drivers can lose work over one unfair score. A symbolic interactionist would study what a rating means: drivers may hand out water or chat politely to protect their score. An intersectional lens would ask whether drivers with certain accents or skin colors get lower ratings for the same service. Together the lenses show the system’s purpose, its costs and its hidden biases.",
      {list:[
        "**“Symbolic interactionism is only about symbols like flags.”** It is about all the meanings people make together, including words, looks and ratings.",
        "**“Feminist theory is only about women.”** It is about gender, which shapes men’s lives too.",
        "**“Intersectionality means adding up disadvantages.”** It means categories combine. The result can’t be seen in any one category alone.",
        "**“An algorithm is neutral because a computer runs it.”** It follows rules and data that people chose, so it can repeat their biases."
      ]}
    ]}
   ],
   try:[
    {id:"e2u1-l3-x3", after:0, type:"sort", q:"Is each study mainly macro-level or micro-level?", buckets:["Macro-level","Micro-level"], items:[
      {t:"Comparing how welfare systems in 20 countries affect child poverty", b:0, why:"Whole national systems compared across countries: macro."},
      {t:"Observing how strangers negotiate space at a busy bus stop", b:1, why:"Face-to-face interaction between a few people: micro."},
      {t:"Tracing how the share of people living in cities changed over a century", b:0, why:"A long-term, society-wide trend: macro."},
      {t:"Recording how a family decides who washes the dishes", b:1, why:"Interaction within a small group: micro."},
      {t:"Analyzing how global trade rules affect farmers in different regions", b:0, why:"Large structures operating across countries: macro."},
      {t:"Studying how friends use humor to settle an argument in a group chat", b:1, why:"Small-group interaction and meaning: micro."}
    ]},
    {id:"e2u1-l3-x1", after:2, type:"sort", q:"Which of this lesson’s lenses does each research question come from most clearly?", buckets:["Symbolic interactionism","Feminist theory"], items:[
      {t:"How do new members of a gaming group learn what each emoji means there?", b:0, why:"Studying how meanings are learned through everyday interaction is symbolic interactionism."},
      {t:"Why do women spend more hours on unpaid care than men, even when both work full time?", b:1, why:"Putting gender and the division of care work at the center is a feminist question."},
      {t:"How do job applicants manage the impression they give in a video interview?", b:0, why:"Managing the impression you give on a “front stage” is Goffman’s dramaturgy. It is part of symbolic interactionism."},
      {t:"How do school textbooks show men and women at work, and what might children learn from that?", b:1, why:"Looking at how gender roles are shown and taught is a feminist analysis."}
    ]},
    {id:"e2u1-l3-x11", after:2, type:"sort", q:"Review from Lesson 4: which lens does each research question come from most clearly?", buckets:["Functionalism","Conflict theory"], items:[
      {t:"How do national holidays help bind a diverse population together?", b:0, why:"Asking how a practice helps society stay stable and united is a functionalist question."},
      {t:"Who gains and who loses when a public market becomes a shopping mall?", b:1, why:"Asking who benefits and who pays in a competition for space and resources is conflict theory."},
      {t:"How does grandparents’ help with children keep households running?", b:0, why:"Asking how an arrangement serves the needs of the wider system is a functionalist question."},
      {t:"How do employers keep wages low when there are far more applicants than jobs?", b:1, why:"Focusing on power and competition between groups over money is conflict theory."}
    ]},
    {id:"e2u1-l3-x5", after:4, type:"mcq", q:"Lucía studies a hospital’s promotion data. Women are well represented among senior doctors, and so are doctors from minority ethnic groups, but almost no senior doctors are women from minority ethnic groups. Which concept best explains why she needed to look at the categories together?", options:[
      {t:"Intersectionality", ok:true, why:"Yes. Looking at gender and ethnicity separately hid a gap that only appears where they combine. This mirrors the problem Crenshaw identified in 1989."},
      {t:"Latent function", why:"A latent function is an unintended consequence of a social pattern. It doesn’t explain why categories must be combined."},
      {t:"Dramaturgy", why:"Dramaturgy is about acting for an audience. It is not about combined categories in data."},
      {t:"Dynamic equilibrium", why:"That functionalist idea is about society staying stable while adjusting. It doesn’t address hidden gaps between categories."}
    ]},
    {id:"e2u1-l3-x2", after:4, type:"match", q:"Match each concept to the example that shows it.", pairs:[
      ["Manifest function","A university’s stated aim of teaching students a profession","It is the intended, recognized purpose."],
      ["Latent function","Students meet their future business partners at university","It’s a real but unintended consequence."],
      ["Dysfunction","A strict exam system leads many students to drop out and leaves them without qualifications","It has undesirable consequences for how society works."],
      ["Front stage","A salesclerk’s cheerful greeting to customers","Goffman’s front stage is where we perform for an audience."],
      ["Backstage","Staff relaxing and joking in the break room","Backstage is out of the audience’s view, where people drop the performance."],
      ["Intersectionality","Discovering that older migrant women face barriers that older people, migrants or women as a whole don’t face","It reveals experiences produced by the combination of categories."]
    ]},
    {id:"e2u1-l3-x6", after:4, type:"spot", q:"Oluwaseun wrote these notes before an exam. Tap each statement that is **wrong**.", ask:"wrong", parts:[
      {t:"Functionalism asks how parts of society contribute to stability.", flag:false, why:"Correct: that is its central question."},
      " ",
      {t:"Conflict theory asks who benefits and who pays.", flag:false, why:"Correct: competition for limited resources is its focus."},
      " ",
      {t:"Symbolic interactionism mostly studies how the global economy shares wealth between classes.", flag:true, why:"That is a macro, conflict-style question. Symbolic interactionism looks at meaning in everyday interaction."},
      " ",
      {t:"Goffman compared social life to theater.", flag:false, why:"Correct: that is dramaturgical analysis."},
      " ",
      {t:"Intersectionality was introduced by Karl Marx.", flag:true, why:"The term was introduced by Kimberlé Crenshaw in 1989."},
      " ",
      {t:"Feminist theory works only at the micro level.", flag:true, why:"Feminist theory works at both levels: laws and pay gaps (macro) as well as everyday interaction (micro)."},
      " ",
      {t:"Each perspective notices different things, so they are often used together.", flag:false, why:"Correct. The perspectives complement each other."}
    ]},
    {id:"e2u1-l3-x8", after:6, type:"explain", q:"Choose a new example: a city’s football stadium. Explain what a functionalist, a conflict theorist and a symbolic interactionist would each ask about it, and why sociologists combine lenses instead of choosing one ‘true’ view.", size:"3–4 sentences", model:"A functionalist would ask what the stadium does for the city as a whole. It has manifest functions such as entertainment and jobs, and latent ones such as giving strangers a shared identity. A conflict theorist would ask who benefits and who pays: who can afford tickets, who profits, and whose homes or taxes made way for it. A symbolic interactionist would study the meanings people make in interaction. One example is what the team’s colors and chants mean to fans. Each lens shows something the others hide, so researchers combine them.", points:["Gives a functionalist question about what the stadium does for the whole", "Gives a conflict question about who benefits and who pays", "Gives an interactionist question about meanings made in interaction", "Explains that each lens shows something the others miss"]}
   ],
   apply:{intro:"Use the lenses on things in your own life. These are observation and reflection tasks; keep them respectful and don’t record anyone.", tasks:[
     {t:"Five lenses on one familiar thing", how:["Choose something ordinary from your life: a local market, a family group chat, a sports club, a religious festival, a school.","Write one question about it for each of the five lenses from this lesson and Lesson 4.","Answer two of your questions briefly from what you already know.","Note which lens taught you something new."], write:"The thing I chose… My five questions… Two short answers… The most surprising lens…"},
     {t:"Your own front stage and backstage", how:["Over one day, notice moments when you are on a “front stage” (at work, in class, on a call, posting online) and moments when you are “backstage”.","For two front-stage moments, note what you did to manage the impression you gave: clothes, words, tone, timing.","Reflect only on yourself; don’t write about other people’s private behavior."], write:"Front-stage moment 1… What I did… Front-stage moment 2… Backstage…"}
   ], proof:"Two things. First, five lens questions about one familiar thing, with two short answers. Second, reflections on your own front-stage and backstage behavior."},
   read:[
     {book:"soc", where:"Chapter 1, Section 1.3 “Theoretical Perspectives in Sociology” (on LibreTexts: 1.4 “Theoretical Perspectives”)", note:"Read the parts on symbolic interactionism and the comparison table. Intersectionality isn’t covered there; this lesson adds it."}
   ]
  },
  /* ===================== LESSON 6 · Hypotheses, variables and measurement ===================== */
  {id:"e2u1-l4", title:"Hypotheses, variables and measurement", minutes:65,
   hook:{q:"A researcher wants to find out whether loneliness is rising among older people. What must she decide before she can count anything?", options:["Which answer she hopes to find","Exactly how she will measure loneliness","Which newspaper will publish her results","Nothing: loneliness is obvious when you see it"], answer:1, reveal:"**How she will measure it.** Loneliness can’t be counted until it is turned into something concrete, such as the number of conversations a person had last week. That step is called an [[operational-definition|operational definition]]. This lesson shows how a vague question becomes something evidence can test."},
   goals:[
     "Put the six steps of research in order",
     "Write a testable hypothesis and name its independent and dependent variables",
     "Turn an idea into an operational definition, and say what it leaves out",
     "Tell reliability from validity, and work out a simple agreement percentage"
   ],
   learn:[
    {h:"From a question to a study", body:[
      {lead:"Sociology tests ideas against evidence that other people can check."},
      "Information that comes from watching, measuring or testing is called **[[empirical-evidence|empirical evidence]]**. “I feel that…” is not empirical evidence. “In 40 interviews, 31 people said…” is.",
      "The course textbook describes research as six steps:",
      {ol:[
        "Ask a question or find a research topic.",
        "Review the literature: find out what earlier studies found.",
        "Form a hypothesis (explained below).",
        "Design and carry out a study.",
        "Draw conclusions from the data.",
        "Report the results, with the methods, so others can check them."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u1-l4-rca" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="14" y="12" width="140" height="54" rx="10" stroke-width="1.5"/><text x="84" y="35" text-anchor="middle">1 Ask a</text><text x="84" y="53" text-anchor="middle">question</text><rect class="d-lup" x="14" y="102" width="140" height="54" rx="10" stroke-width="1.5"/><text x="84" y="125" text-anchor="middle">2 Review the</text><text x="84" y="143" text-anchor="middle">literature</text><rect class="d-gold" x="14" y="192" width="140" height="54" rx="10" stroke-width="1.5"/><text x="84" y="215" text-anchor="middle">3 Form a</text><text x="84" y="233" text-anchor="middle">hypothesis</text><rect class="d-sage" x="186" y="192" width="140" height="54" rx="10" stroke-width="1.5"/><text x="256" y="215" text-anchor="middle">4 Design and</text><text x="256" y="233" text-anchor="middle">conduct</text><rect class="d-sage" x="186" y="102" width="140" height="54" rx="10" stroke-width="1.5"/><text x="256" y="125" text-anchor="middle">5 Draw</text><text x="256" y="143" text-anchor="middle">conclusions</text><rect class="d-rose" x="186" y="12" width="140" height="54" rx="10" stroke-width="1.5"/><text x="256" y="35" text-anchor="middle">6 Report</text><text x="256" y="53" text-anchor="middle">results</text><path class="d-ink" d="M84 68 L84 99" stroke-width="2" fill="none" marker-end="url(#e2u1-l4-rca)"/><path class="d-ink" d="M84 158 L84 189" stroke-width="2" fill="none" marker-end="url(#e2u1-l4-rca)"/><path class="d-ink" d="M156 219 L183 219" stroke-width="2" fill="none" marker-end="url(#e2u1-l4-rca)"/><path class="d-ink" d="M256 190 L256 159" stroke-width="2" fill="none" marker-end="url(#e2u1-l4-rca)"/><path class="d-ink" d="M256 100 L256 69" stroke-width="2" fill="none" marker-end="url(#e2u1-l4-rca)"/><path class="d-ink" d="M184 39 L157 39" stroke-width="2" fill="none" marker-end="url(#e2u1-l4-rca)"/><text class="s" x="170" y="272" text-anchor="middle">Results raise new questions,</text><text class="s" x="170" y="290" text-anchor="middle">so the process is a cycle</text></svg>', alt:"Six boxes arranged in a loop with arrows. Down the left side: 1 Ask a question, 2 Review the literature, 3 Form a hypothesis. Across to the right side and up: 4 Design and conduct, 5 Draw conclusions, 6 Report results. Then back across the top to 1. Below: results raise new questions, so the process is a cycle.", cap:"The research cycle. Findings feed new questions, so research rarely ends at step 6."},
      {ex:"1. Question: Do people in tall apartment blocks know fewer of their neighbors than people in houses?\n2. Literature: earlier studies on building type and friendship.\n3. Hypothesis: people in buildings with more than 10 floors know fewer neighbors by name.\n4. Study: a survey of 600 residents in both kinds of housing.\n5. Conclusion: the data support it, or they don’t.\n6. Report: results and methods, so others can repeat the study.", label:"Worked example: the six steps"}
    ]},
    {h:"Hypotheses and variables", body:[
      "A **[[variable]]** is a characteristic that can differ between people, groups or times: age, income, trust, hours of sleep.",
      "A **[[hypothesis]]** is a testable statement about how two or more variables are related. Evidence must be able to show it is wrong. “Life is hard” isn’t a hypothesis. “Workers on night shifts report more health problems than day workers” is: a survey could show it is false.",
      "Hypotheses have two kinds of variable:",
      {list:[
        "The **[[independent-variable|independent variable]]** is the presumed cause: the X in “if X changes, Y changes”.",
        "The **[[dependent-variable|dependent variable]]** is the presumed effect: the Y. It *depends* on X."
      ]},
      {ex:"Hypothesis: Workers on night shifts report more health problems than day workers.\n\nRewrite it: if shift type changes, health problems change.\nIndependent variable (X): shift type, night or day.\nDependent variable (Y): number of health problems reported.", label:"Worked example: finding X and Y"},
      {h:"Your turn 1"},
      "In your notes, write the independent and dependent variable for each hypothesis. The answers are at the start of the next part.",
      {ol:[
        "Students who sleep more than 8 hours get higher test scores.",
        "The longer migrants have lived in a city, the more local friends they have.",
        "Towns with more bus routes have fewer car accidents."
      ]}
    ]},
    {h:"Operational definitions", body:[
      "**Answer to Your turn 1.** (1) Independent: hours of sleep. Dependent: test scores. (2) Independent: years lived in the city. Dependent: number of local friends. (3) Independent: number of bus routes. Dependent: number of car accidents.",
      "Many ideas in sociology can’t be seen or touched: trust, isolation, community spirit. To measure one, a researcher writes an **[[operational-definition|operational definition]]**. It says exactly how the idea will be measured.",
      {ex:"Idea: social isolation.\n\nVague: “feeling isolated”.\nOperational: “the number of times in the past week the person had a conversation, in person or by phone, with family, friends or neighbors”.", label:"Worked example: from an idea to a measure"},
      "A clear definition lets other people repeat the study and compare results. But every definition leaves something out. Counting conversations misses a person who talks to many people every day and still feels alone.",
      {h:"Your turn 2"},
      "In your notes, write two different operational definitions of **community spirit** in a neighborhood. For each, write one thing it leaves out. A model is at the start of the next part."
    ]},
    {h:"Reliability and validity", body:[
      "**Answer to Your turn 2 (a model).** (a) “The share of households that took part in a local event in the past year.” It leaves out people who help neighbors privately, at home. (b) “Answers to the survey question ‘If you needed help, how many neighbors could you ask?’” It leaves out what people actually do, since it records only what they say. Any definition you could count, with an honest weakness, fits.",
      "Two words describe how good a measure is:",
      {list:[
        "**[[reliability|Reliability]]** is consistency. Does the measure give the same result when it is repeated, or used by a different researcher?",
        "**[[validity|Validity]]** is accuracy. Does the measure capture what it is meant to measure?"
      ]},
      {table:[
        ["Example","Reliable?","Valid?"],
        ["A scale that always shows 2 kg too much","Yes: same error every time","No: never the true weight"],
        ["Counting weekly service visits to measure how religious people are","Can be","No: misses faiths without weekly gatherings"],
        ["Two coders who disagree about half the interview codes","No","Unclear until they agree"]
      ]},
      "When two people code the same material, researchers check how often they agree. **Percentage agreement** = agreements ÷ items × 100.",
      {h:"Your turn 3"},
      "Two students coded 20 TV ads: does each ad show a woman in a position of authority? They agreed on 14 ads and disagreed on 6. Work out their percentage agreement. Use a calculator, or open the Formula Lab practice sheet (tap **Clear the sheet** twice if it isn’t empty), type `=14/20*100` in A1 and tap **Enter**. Then say in your notes whether this is a reliability or a validity problem, and one fix. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 3: percentage agreement (practice sheet)"}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3.** 14 ÷ 20 × 100 = **70%**. The coders don’t give the same result, so it is a **reliability** problem. A fix: first write a precise operational definition, such as “shown giving orders, or with a job title such as manager”. Then practice on a few ads and code again.",
      {list:[
        "**“A hypothesis is a guess.”** It is a precise, testable statement that evidence could show to be wrong.",
        "**“If a measure is consistent, it must be accurate.”** A scale can be wrong by the same amount every time: reliable but not valid.",
        "**“Operational definitions capture the whole idea.”** They capture one measurable part, so researchers say what they leave out."
      ]},
      {fix:"Only for readers of the course textbook: its Section 2.1 has two slips. (1) Table 2.1 gives “Observation” as the independent variable for “the greater the amount of media coverage, the higher the public awareness”. The independent variable is really the amount of media coverage. (2) One sentence says reliability makes it likely that what happens to one person will happen to everyone in a group. That describes whether a finding applies to a wider group, which is called generalizability. Reliability means consistency: a repeated study gets the same results, as the book’s own definition says."}
    ]}
   ],
   try:[
    {id:"e2u1-l4-x1", after:0, type:"order", q:"Put the steps of the scientific method, as your textbook lists them, in order.", items:[
      {t:"Ask a question or find a research topic", why:"Research starts with a question that evidence can answer."},
      {t:"Review the literature", why:"Next, find out what is already known so you can build on it."},
      {t:"Formulate a hypothesis", why:"With the literature in mind, state a testable prediction."},
      {t:"Design and conduct a study", why:"Then choose a method and collect the data."},
      {t:"Draw conclusions", why:"Analyze the data to see whether it supports the hypothesis."},
      {t:"Report results", why:"Finally, share findings and methods so others can check and build on them."}
    ]},
    {id:"e2u1-l4-x2", after:1, type:"match", q:"Match each hypothesis to its **independent** variable (the presumed cause).", pairs:[
      ["Workers on night shifts report more health problems than day workers.","Shift type (night or day)","Shift type is what differs between the groups and is presumed to cause the health differences."],
      ["The more languages a city’s schools teach, the more tolerant its students are of other cultures.","Number of languages taught","The number of languages is thought to affect tolerance, the dependent variable."],
      ["People who live closer to a park visit it more often.","Distance from the park","Distance is presumed to affect how often people visit."],
      ["Households with fast internet are more likely to have someone working from home.","Internet speed","Internet speed is the presumed cause; working from home is the effect."]
    ]},
    {id:"e2u1-l4-x7", after:2, type:"mcq", q:"Megumi, a nurse, wants to study whether “social isolation” affects the health of older adults. Which is the best operational definition of social isolation?", options:[
      {t:"The number of conversations a person had with family, friends or neighbors in the past week", ok:true, why:"Yes. Conversations can be in person or by phone. The measure is concrete, countable and repeatable, so others can use the same measure and compare results."},
      {t:"Feeling isolated", why:"That just repeats the concept without saying how to measure it."},
      {t:"Being old", why:"Age is a different variable. Many older people are not isolated."},
      {t:"Whatever the interviewer decides after meeting the person and talking with them for a while", why:"That depends on each interviewer’s judgment, so it wouldn’t be reliable or easy to repeat."}
    ]},
    {id:"e2u1-l4-x5", after:3, type:"sort", q:"Is each problem mainly about reliability or about validity?", buckets:["Reliability problem (inconsistent results)","Validity problem (measures the wrong thing)"], items:[
      {t:"Two researchers code the same interviews and disagree about half of the codes.", b:0, why:"The measurement isn’t consistent between coders, so results wouldn’t replicate: reliability."},
      {t:"A study measures “health” only by counting doctor visits, although people who can’t afford a doctor visit less.", b:1, why:"Doctor visits show access and money as well as health. So the measure doesn’t capture health accurately. This is a validity problem."},
      {t:"A question’s wording is so vague that people give different answers to it on Monday and Friday.", b:0, why:"The same people give inconsistent answers to the same question: reliability."},
      {t:"A test of “intelligence” uses words that are familiar mostly to children from one region.", b:1, why:"It partly measures how well a child knows a dialect or culture, not intelligence. This is a validity problem."},
      {t:"A survey measures “happiness at work” by asking about salary.", b:1, why:"Salary isn’t the same thing as happiness at work: validity."},
      {t:"A counting tool gives different totals each time it processes the same files.", b:0, why:"Inconsistent results from identical input: reliability."}
    ]}
   ],
   apply:{intro:"Practice thinking like a researcher with material from everyday life.", tasks:[
     {t:"Operationalize a concept", how:["Choose an abstract idea: digital skills, work–life balance, trust in neighbors.","Write three different operational definitions for it.","For each, note one reliability concern and one validity concern."], write:"Concept… Definition 1… Definition 2… Definition 3… Reliability and validity concerns…"},
     {t:"Write a testable hypothesis about your area", how:["Pick something you’ve noticed in your community, such as which streets have more people out walking in the evening.","Write a hypothesis, then name the independent and dependent variables.","Say how you would measure each variable, and what result would show your hypothesis is wrong."], write:"Hypothesis… Independent variable… Dependent variable… How I would measure them… What would show I am wrong…"}
   ], proof:"Two things. First, three operational definitions of one concept, with their weaknesses. Second, a testable hypothesis with its variables and a way it could be shown wrong."},
   read:[
     {book:"soc", where:"Chapter 2, Section 2.1 “Approaches to Sociological Research” (on LibreTexts: 2.2)", note:"Covers the six steps of the scientific method, variables, operational definitions, reliability and validity."}
   ]
  },
  /* ===================== LESSON 7 · Correlation, cause and rates ===================== */
  {id:"e2u1-l8", title:"Correlation, cause and rates", minutes:70,
   hook:{q:"Through the year, ice cream sales and sunscreen sales rise and fall together. What is the best explanation?", options:["Eating ice cream makes people want sunscreen","People who buy sunscreen treat themselves to ice cream","Hot weather drives both","Shops display them side by side"], answer:2, reveal:"**Hot weather drives both.** Two things can move together without either causing the other. That happens when a hidden third variable pushes them both: a [[spurious-correlation|spurious correlation]]. This lesson shows how to tell [[correlation]] from [[causation]], and how to compare places fairly with rates."},
   goals:[
     "Say what a correlation is, positive or negative",
     "Use three tests to judge a claim that one thing causes another",
     "Rewrite a headline so that it reports a correlation accurately",
     "Work out a rate per 100,000 and compare two places"
   ],
   learn:[
    {h:"When two things move together", body:[
      {lead:"Lesson 6 turned ideas into variables. Now: what does it mean when two variables move together?"},
      "A **[[correlation]]** is a relationship in which two variables change together.",
      {list:[
        "**Positive correlation:** both go up together, or down together. Example: across a year, hours of daylight and time spent outdoors.",
        "**Negative correlation:** one goes up as the other goes down. Example: the more hours a student works for pay, the fewer hours they sleep."
      ]},
      "Correlations are useful. They tell researchers where to look. But a correlation alone doesn’t say *why* two things move together."
    ]},
    {h:"Three tests for cause", body:[
      "**[[causation|Causation]]** means a change in one variable actually produces a change in another. To claim cause, researchers look for three things:",
      {ol:[
        "**Association:** the two variables really do change together.",
        "**Time order:** the cause comes before the effect. Does volunteering make people happier, or are happy people more likely to volunteer?",
        "**No better explanation:** no hidden third variable explains both."
      ]},
      "When a hidden third variable drives both, the correlation is **[[spurious-correlation|spurious]]**. A third variable like this is also called a **[[confounder]]**.",
      {fig:'<svg viewBox="0 0 340 302"><defs><marker id="e2u1-l4-tva" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-gold" x="80" y="8" width="180" height="54" rx="10" stroke-width="2"/><text x="170" y="31" text-anchor="middle">Hot weather</text><text class="s" x="170" y="50" text-anchor="middle">the hidden third variable</text><rect class="d-lup" x="6" y="166" width="120" height="54" rx="10" stroke-width="2"/><text x="66" y="191" text-anchor="middle">Ice cream</text><text x="66" y="208" text-anchor="middle">sales</text><rect class="d-lup" x="214" y="166" width="120" height="54" rx="10" stroke-width="2"/><text x="274" y="191" text-anchor="middle">Sunscreen</text><text x="274" y="208" text-anchor="middle">sales</text><path class="d-ink" d="M130 64 L72 162" stroke-width="2" fill="none" marker-end="url(#e2u1-l4-tva)"/><path class="d-ink" d="M210 64 L268 162" stroke-width="2" fill="none" marker-end="url(#e2u1-l4-tva)"/><text class="s" x="92" y="112" text-anchor="end">causes</text><text class="s" x="248" y="112">causes</text><path class="d-rose" d="M130 193 L210 193" stroke-width="2" fill="none" stroke-dasharray="6 5"/><text class="s" x="170" y="184" text-anchor="middle">correlated</text><text class="s" x="170" y="244" text-anchor="middle">but neither causes the other</text><text class="s" x="170" y="276" text-anchor="middle">Example adapted from the</text><text class="s" x="170" y="293" text-anchor="middle">Australian Bureau of Statistics</text></svg>', alt:"Hot weather at the top, labeled the hidden third variable, has arrows labeled causes pointing down to Ice cream sales and to Sunscreen sales. A dashed line between the two sales boxes is labeled correlated but neither causes the other.", cap:"A spurious correlation. The two sales figures move together because both respond to the weather."},
      {ex:"Finding: neighborhoods with more cafés have lower crime rates.\n\nAssociation: yes.\nTime order: unclear. Did cafés come first, or did cafés open where crime was already low?\nThird variable: neighborhood wealth may bring both more cafés and less recorded crime.\n\nVerdict: a correlation, not proof of cause.", label:"Worked example: the three tests"},
      {h:"Your turn 1"},
      "A news story says: “Children who eat dinner with their family most days get better grades.” In your notes, write (a) one explanation where the direction runs the other way, and (b) one possible third variable. Models are at the start of the next part."
    ]},
    {h:"Writing accurate claims", body:[
      "**Answer to Your turn 1 (models).** (a) Other direction: children who already do well at school may be happier to sit and talk at family meals. (b) Third variable: parents with regular working hours may have time both for family dinners and for helping with homework. Family income could also drive both.",
      "Experiments are the strongest test of cause, because the researcher changes one thing and keeps other things the same (Lesson 9). Most social research can’t do that, so careful writers choose their words.",
      {table:[
        ["Says more than the evidence","Accurate for a correlation"],
        ["“Pets make people happier”","“Pet owners report higher happiness”"],
        ["“Parks cut heart disease”","“Towns with more parks have lower rates of heart disease”"],
        ["“This proves…”","“This study found a link between…”"]
      ]},
      {h:"Your turn 2"},
      "Rewrite these two headlines so that they report a correlation accurately. Write them in your notes. Models are at the start of the next part.",
      {ol:[
        "“Coffee makes you live longer”",
        "“Playing sport as a child leads to a higher salary”"
      ]}
    ]},
    {h:"Compare rates, not counts", body:[
      "**Answer to Your turn 2 (models).** (1) “Coffee drinkers lived longer on average in one study.” (2) “Adults who played sport as children earn more on average, a study finds.” Good rewrites say “linked to”, “on average” or “a study found”, and don’t claim cause.",
      "Another common trap is comparing **counts** between places of different sizes. A big city will usually have more thefts than a small town, simply because more people live there. To compare fairly, use a **rate**: the number of events for a fixed number of people.",
      {ex:"rate = events ÷ population × 100,000\n\nTown A: 9 thefts, 20,000 residents\n9 ÷ 20,000 × 100,000 = 45 per 100,000\n\nTown B: 35 thefts, 140,000 residents\n35 ÷ 140,000 × 100,000 = 25 per 100,000\n\nTown B has more thefts. Town A has the higher rate.", label:"Worked example: a rate per 100,000", mono:true},
      "Durkheim compared suicide **rates** for the same reason (Lesson 3). Rates can also use other bases, such as per 1,000 people or a percentage (per 100). The base must be stated.",
      {h:"Your turn 3"},
      "The case: Town C had 45 burglaries and 90,000 residents. Town D had 60 burglaries and 200,000 residents. In your notes, write both rates per 100,000, and which town has the higher risk per resident. The answer is at the start of the next part.",
      "Use a calculator, or open the Formula Lab practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=45/90000*100000` and tap **Enter**. In A2 type `=60/200000*100000`. Use your browser’s Back button to return.",
      {lab:"practice", t:"Your turn 3: two rates per 100,000 (practice sheet)"}
    ]},
    {h:"Reading a claim like a sociologist", body:[
      "**Answer to Your turn 3.** Town C: 45 ÷ 90,000 × 100,000 = **50 per 100,000**. Town D: 60 ÷ 200,000 × 100,000 = **30 per 100,000**. Town D has more burglaries, but Town C has the higher risk per resident.",
      "When you read a claim about society, ask five questions:",
      {list:[
        "**Who was studied, and how were they chosen?** Suppose a pet-care website runs an online poll. The people who choose to answer are probably keen pet owners, so they may not represent anyone else. Lesson 8 explains how to choose people well.",
        "**Counts or rates?** Bigger places have bigger counts.",
        "**Correlation or cause?** Check time order and third variables.",
        "**How was it measured?** Look for the operational definition (Lesson 6).",
        "**How far does it reach?** One study of one group can’t prove something about “everyone everywhere”. Claiming that it does is called **overgeneralization**."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“Correlation means nothing.”** It is useful evidence and often the first step. It just doesn’t prove cause alone.",
        "**“A bigger number means a bigger problem.”** Not until you divide by the population.",
        "**“A large sample proves cause.”** Size makes a correlation more trustworthy, not causal."
      ]}
    ]}
   ],
   try:[
    {id:"e2u1-l4-x6", after:1, type:"mcq", q:"A study finds that neighborhoods with more cafés have lower crime rates. Ana concludes that opening cafés reduces crime. What is the most important thing she has overlooked?", options:[
      {t:"A third variable, such as neighborhood wealth, may explain both.", ok:true, why:"Right. Wealthier areas may attract cafés and also have lower recorded crime for many other reasons. The correlation may be spurious."},
      {t:"The sample of neighborhoods was too large.", why:"A larger sample generally makes a correlation more trustworthy, not less. The problem is reading it as cause."},
      {t:"Correlations can never tell researchers anything useful about crime.", why:"Correlations are useful evidence and often the first step. They just don’t prove cause on their own."},
      {t:"Crime and cafés can’t be measured.", why:"Both can be measured, with care. Measurement isn’t the main issue here."}
    ]},
    {id:"e2u1-l4-x8", after:1, type:"explain", q:"A school finds that students who eat breakfast get higher grades, and announces that ‘breakfast causes better grades’. Explain why this correlation doesn’t prove cause, using the three things needed to claim causation.", size:"3–5 sentences", hint:"Association, time order, and no better explanation.", model:"The finding shows a correlation: breakfast and grades change together. To claim cause, you need three things. The first, association, is there. The second is time order: did students’ grades rise after they started eating breakfast, or were they already higher before? The third is no better explanation. A hidden third variable, such as family income or a stable home routine, could drive both breakfast and grades, which would make the link spurious. Until these are ruled out, the school should say breakfast is linked to higher grades, not that it causes them.", points:["Calls the finding a correlation", "Raises time order or reverse direction", "Names a possible third variable that could drive both", "Says what claim the evidence does support"]},
    {id:"e2u1-l4-x4", after:3, type:"number", q:"Town A has 12 reported bicycle thefts a year and 40,000 residents. Town B has 30 thefts and 150,000 residents. What is Town A’s rate of bicycle theft **per 100,000 residents**?", answer:30, tol:0.5, unit:"per 100,000", why:"Rate = (events ÷ population) × 100,000 = (12 ÷ 40,000) × 100,000 = 0.0003 × 100,000 = 30 per 100,000. (Town B: 30 ÷ 150,000 × 100,000 = 20 per 100,000.) So although Town B has more thefts in total, Town A has the higher rate. This is why Durkheim compared rates, not raw numbers.", wrongs:[
      {v:0.0003, tol:0.00005, why:"That’s 12 ÷ 40,000, the rate per person. Multiply by 100,000 to express it per 100,000 residents."},
      {v:3, tol:0.1, why:"That’s the rate per 10,000 residents. The question asks per 100,000, which is ten times bigger."},
      {v:3333, tol:2, why:"You divided the population by the number of thefts (40,000 ÷ 12). Divide thefts by population instead."},
      {v:20, tol:0.5, why:"That’s Town B’s rate. Town A’s rate uses 12 thefts and 40,000 residents."}
    ], hint2:"Divide the number of thefts by the population, then multiply by 100,000."},
    {id:"e2u1-l4-x3", after:4, type:"spot", q:"Read this news report. Tap each part that contains a **reasoning or research flaw**.", ask:"contains a reasoning or research flaw", parts:[
      "“A new study shows that ",
      {t:"people who own pets are happier.", flag:false, why:"Reporting that the study found an association is fine in itself. The problems come in how it was gathered and interpreted."},
      " Researchers asked ",
      {t:"2,000 people who answered an online poll on a pet-care website", flag:true, why:"A biased sample: visitors to a pet-care website who choose to answer are not representative of the population. They are likely to be keen pet owners."},
      " to rate their happiness ",
      {t:"on a standard 0–10 life-satisfaction scale.", flag:false, why:"Using a standard measure that many people use is good practice. It helps reliability and comparison."},
      " Pet owners scored higher on average. ",
      {t:"So getting a pet will make you happier.", flag:true, why:"Correlation read as causation. Happier or wealthier people may be more likely to get pets (reverse causation or a third variable such as income or having a garden)."},
      " ",
      {t:"The researchers published their full questionnaire online.", flag:false, why:"Transparency is good practice: others can check the questions."},
      " ",
      {t:"This proves that pets make everyone everywhere happier.”", flag:true, why:"This is an overgeneralization. One study with one non-random sample can’t “prove” anything about everyone everywhere."}
    ]}
   ],
   apply:{intro:"Practice reading claims about society carefully, with material from everyday life.", tasks:[
     {t:"Catch a correlation dressed as a cause", how:["Look for a headline or social media post that claims one thing causes another (“coffee drinkers live longer”, “children who play sport earn more”).","Write down the correlation the study actually found.","List at least two possible third variables, and consider whether the cause could run the other way.","Rewrite the headline so it is accurate."], write:"Original headline… What was found… Possible third variables… Reverse causation?… My accurate headline…"},
     {t:"Turn two counts into rates", how:["Find two places of different sizes in a news story or an official table. Each needs a count of something, such as road accidents or library visits.","Find each place’s population from an official source.","Work out a rate per 1,000 or per 100,000 for each, and say whether the rates tell a different story from the counts."], write:"What was counted… Place 1: count and population… Place 2: count and population… Rates… Same story or different?…"}
   ], proof:"Two things. First, an accurately rewritten headline with possible third variables. Second, two counts turned into rates, with a note on what changed."},
   read:[
     {book:"soc", where:"Chapter 2, Section 2.1 “Approaches to Sociological Research” (on LibreTexts: 2.2)", note:"The textbook mentions correlation and causation only briefly; this lesson adds more."}
   ]
  },
  /* ===================== LESSON 8 · Surveys and samples ===================== */
  {id:"e2u1-l5", title:"Surveys and samples", minutes:70,
   hook:{q:"You are cooking a big pot of soup. To check whether it is salty enough, what do you need to taste?", options:["The whole pot","One spoonful, after you stir it well","One spoonful from the top, without stirring","Nothing: you can tell by looking"], answer:1, reveal:"**One spoonful, after stirring.** A small taste can tell you about the whole pot, if every part had the same chance of reaching your spoon. Surveys work the same way: a well-chosen [[sample]] can describe millions of people. This lesson shows how samples are chosen and how survey questions can go wrong."},
   goals:[
     "Explain population, sample and random sample with an example",
     "Say who a sampling plan might miss",
     "Work out a response rate and say why a low one matters",
     "Find and fix leading, double-barreled, loaded and assuming questions"
   ],
   learn:[
    {h:"What surveys are for", body:[
      {lead:"Some questions ask “how many?” or “how common?”. Surveys are built for those."},
      "A **[[survey]]** collects information by asking people about their behavior, experiences or views. It uses a questionnaire (people answer on paper or online) or an interview (someone asks the questions). Data a researcher collects themselves, like this, are called **primary data**.",
      "Three words matter in every survey:",
      {list:[
        "The **[[population-research|population]]** is everyone the study is about: for example, all adults in a city.",
        "A **[[sample]]** is the smaller group who are actually asked.",
        "In a **[[random-sample|random sample]]**, every member of the population has the same chance of being chosen. That is the stirred soup."
      ]},
      "Surveys answer questions like: What share of adults trust the local news? How many hours a week do students work for pay? They are weaker at explaining *why* people think what they think."
    ]},
    {h:"How people are chosen matters more than how many", body:[
      "A big sample is not automatically a good one. Compare three ways of choosing people:",
      {list:[
        "**Random sample:** a computer picks 1,000 addresses from a full list of homes in the city.",
        "**[[convenience-sample|Convenience sample]]:** a researcher asks whoever is at the train station at 9 a.m. People who work at home, drive or work night shifts are missed.",
        "**Self-selected sample:** a website poll lets anyone vote. People with strong views, or a special interest, are more likely to take part."
      ]},
      {fig:'<svg viewBox="0 0 340 466"><defs><marker id="e2u1-l5-sma" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text x="170" y="20" text-anchor="middle">Population</text><text class="s" x="170" y="38" text-anchor="middle">everyone the study is about</text><rect class="d-panel" x="45" y="48" width="250" height="210" rx="12" stroke-width="1.5"/><rect class="d-rose" x="49" y="52" width="122" height="66" rx="8" stroke-width="2" stroke-dasharray="6 4"/><circle class="d-lup" cx="65" cy="68" r="9" stroke-width="1.5"/><circle class="d-lup" cx="95" cy="68" r="9" stroke-width="1.5"/><circle class="d-lup" cx="125" cy="68" r="9" stroke-width="1.5"/><circle class="d-lup" cx="155" cy="68" r="9" stroke-width="1.5"/><circle class="d-lup" cx="185" cy="68" r="9" stroke-width="1.5"/><circle class="d-sage" cx="215" cy="68" r="9" stroke-width="1.5"/><circle class="d-sage" cx="245" cy="68" r="9" stroke-width="1.5"/><circle class="d-sage" cx="275" cy="68" r="9" stroke-width="1.5"/><circle class="d-lup" cx="65" cy="102" r="9" stroke-width="1.5"/><circle class="d-lup" cx="95" cy="102" r="9" stroke-width="1.5"/><circle class="d-lup" cx="125" cy="102" r="9" stroke-width="1.5"/><circle class="d-lup" cx="155" cy="102" r="9" stroke-width="1.5"/><circle class="d-lup" cx="185" cy="102" r="9" stroke-width="1.5"/><circle class="d-sage" cx="215" cy="102" r="9" stroke-width="1.5"/><circle class="d-sage" cx="245" cy="102" r="9" stroke-width="1.5"/><circle class="d-sage" cx="275" cy="102" r="9" stroke-width="1.5"/><circle class="d-lup" cx="65" cy="136" r="9" stroke-width="1.5"/><circle class="d-lup" cx="95" cy="136" r="9" stroke-width="1.5"/><circle class="d-lup" cx="125" cy="136" r="9" stroke-width="1.5"/><circle class="d-lup" cx="155" cy="136" r="9" stroke-width="1.5"/><circle class="d-lup" cx="185" cy="136" r="9" stroke-width="1.5"/><circle class="d-sage" cx="215" cy="136" r="9" stroke-width="1.5"/><circle class="d-sage" cx="245" cy="136" r="9" stroke-width="1.5"/><circle class="d-sage" cx="275" cy="136" r="9" stroke-width="1.5"/><circle class="d-gold" cx="65" cy="170" r="9" stroke-width="1.5"/><circle class="d-gold" cx="95" cy="170" r="9" stroke-width="1.5"/><circle class="d-gold" cx="125" cy="170" r="9" stroke-width="1.5"/><circle class="d-gold" cx="155" cy="170" r="9" stroke-width="1.5"/><circle class="d-gold" cx="185" cy="170" r="9" stroke-width="1.5"/><circle class="d-gold" cx="215" cy="170" r="9" stroke-width="1.5"/><circle class="d-gold" cx="245" cy="170" r="9" stroke-width="1.5"/><circle class="d-lup" cx="275" cy="170" r="9" stroke-width="1.5"/><circle class="d-gold" cx="65" cy="204" r="9" stroke-width="1.5"/><circle class="d-gold" cx="95" cy="204" r="9" stroke-width="1.5"/><circle class="d-gold" cx="125" cy="204" r="9" stroke-width="1.5"/><circle class="d-gold" cx="155" cy="204" r="9" stroke-width="1.5"/><circle class="d-gold" cx="185" cy="204" r="9" stroke-width="1.5"/><circle class="d-gold" cx="215" cy="204" r="9" stroke-width="1.5"/><circle class="d-gold" cx="245" cy="204" r="9" stroke-width="1.5"/><circle class="d-lup" cx="275" cy="204" r="9" stroke-width="1.5"/><circle class="d-gold" cx="65" cy="238" r="9" stroke-width="1.5"/><circle class="d-gold" cx="95" cy="238" r="9" stroke-width="1.5"/><circle class="d-gold" cx="125" cy="238" r="9" stroke-width="1.5"/><circle class="d-gold" cx="155" cy="238" r="9" stroke-width="1.5"/><circle class="d-gold" cx="185" cy="238" r="9" stroke-width="1.5"/><circle class="d-gold" cx="215" cy="238" r="9" stroke-width="1.5"/><circle class="d-gold" cx="245" cy="238" r="9" stroke-width="1.5"/><circle class="d-lup" cx="275" cy="238" r="9" stroke-width="1.5"/><circle class="d-ink" cx="95" cy="68" r="13" fill="none" stroke-width="2"/><circle class="d-ink" cx="245" cy="102" r="13" fill="none" stroke-width="2"/><circle class="d-ink" cx="155" cy="136" r="13" fill="none" stroke-width="2"/><circle class="d-ink" cx="65" cy="170" r="13" fill="none" stroke-width="2"/><circle class="d-ink" cx="215" cy="170" r="13" fill="none" stroke-width="2"/><circle class="d-ink" cx="125" cy="204" r="13" fill="none" stroke-width="2"/><circle class="d-ink" cx="275" cy="204" r="13" fill="none" stroke-width="2"/><circle class="d-ink" cx="185" cy="238" r="13" fill="none" stroke-width="2"/><path class="d-ink" d="M130 262 L92 292" stroke-width="2" fill="none" marker-end="url(#e2u1-l5-sma)"/><path class="d-ink" d="M210 262 L248 292" stroke-width="2" fill="none" marker-end="url(#e2u1-l5-sma)"/><rect class="d-sage" x="6" y="296" width="160" height="120" rx="12" stroke-width="1.5"/><text x="86" y="318" text-anchor="middle">Random sample</text><text class="s" x="86" y="336" text-anchor="middle">(circled)</text><circle class="d-lup" cx="23" cy="360" r="6" stroke-width="1.5"/><circle class="d-sage" cx="41" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="59" cy="360" r="6" stroke-width="1.5"/><circle class="d-gold" cx="77" cy="360" r="6" stroke-width="1.5"/><circle class="d-gold" cx="95" cy="360" r="6" stroke-width="1.5"/><circle class="d-gold" cx="113" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="131" cy="360" r="6" stroke-width="1.5"/><circle class="d-gold" cx="149" cy="360" r="6" stroke-width="1.5"/><text class="s" x="86" y="388" text-anchor="middle">everyone had an</text><text class="s" x="86" y="405" text-anchor="middle">equal chance</text><rect class="d-rose" x="174" y="296" width="160" height="120" rx="12" stroke-width="1.5"/><text x="254" y="318" text-anchor="middle">Convenience</text><text class="s" x="254" y="336" text-anchor="middle">sample (boxed)</text><circle class="d-lup" cx="191" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="209" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="227" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="245" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="263" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="281" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="299" cy="360" r="6" stroke-width="1.5"/><circle class="d-lup" cx="317" cy="360" r="6" stroke-width="1.5"/><text class="s" x="254" y="388" text-anchor="middle">only people</text><text class="s" x="254" y="405" text-anchor="middle">easy to reach</text><text class="s" x="170" y="438" text-anchor="middle">Shades are different groups. Only the</text><text class="s" x="170" y="456" text-anchor="middle">random sample keeps the population’s mix.</text></svg>', alt:"A population of 48 dots in three shades representing different groups. Eight scattered dots are circled as a random sample, which keeps a mix of shades similar to the population. A box around eight neighboring dots in one corner marks a convenience sample, which contains only one shade.", cap:"A random sample keeps the population’s mix. A convenience sample of people who are easy to reach can miss whole groups."},
      "A website poll with 50,000 votes can be less accurate than 1,000 randomly chosen people. The large poll might contain almost nobody from some groups.",
      {h:"Your turn 1"},
      "For each plan, write in your notes who might be missing. The answers are at the start of the next part.",
      {ol:[
        "A survey about city transport, handed out on buses at lunchtime",
        "A phone survey that calls home landlines only",
        "A survey about working conditions, posted in an online forum for nurses who are unhappy with their pay"
      ]}
    ]},
    {h:"Who answers: response rates", body:[
      "**Answer to Your turn 1.** (1) People who drive, cycle or walk, and people who travel at other times. (2) The many households with only cell phones, often younger people. (3) Nurses who are happy with their pay, and nurses who don’t use that forum. Other sensible answers are fine.",
      "Even a random sample can go wrong if many people don’t reply. The **[[response-rate|response rate]]** is the share of invited people who completed the survey:",
      {ex:"response rate = completed ÷ invited × 100\n\n280 completed of 1,400 invited\n280 ÷ 1,400 × 100 = 20%", label:"Worked example: a response rate", mono:true},
      "A low response rate is a warning sign. If the people who didn’t reply differ from those who did, the results are biased. For example, a survey about working hours may miss the people who are busiest.",
      {h:"Your turn 2"},
      "A city sends a survey to 1,800 randomly chosen households, and 540 complete it. Work out the response rate. Use a calculator, or open the Formula Lab practice sheet (tap **Clear the sheet** twice if it isn’t empty), type `=540/1800*100` in A1 and tap **Enter**. Then write one group that might be missing from the replies. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: a response rate (practice sheet)"}
    ]},
    {h:"Writing fair questions", body:[
      "**Answer to Your turn 2.** 540 ÷ 1,800 × 100 = **30%**. Seven in ten households didn’t reply. People who work long hours, don’t read the local language well or don’t trust the city may be missing.",
      "The way a question is worded can push the answer. Watch for four problems:",
      {table:[
        ["Problem","Example","Better"],
        ["Leading: pushes one answer","“Don’t you agree the park is dirty?”","“How would you rate how clean the park is?”"],
        ["Double-barreled: two questions in one","“Are you happy with the buses and trains?”","Ask about buses and trains separately"],
        ["Loaded: emotional words","“Should the lazy council act?”","“Should the council change its plan?”"],
        ["Assumption: not true for everyone","“How often do you drive to work?”","First ask: “How do you usually get to work?”"]
      ]},
      "Questions can be **closed** or **open**. In a closed question, people choose from fixed answers, which are easy to count. In an open question, people answer in their own words. The answers are richer but harder to count. Many surveys use mostly closed questions and one or two open ones.",
      {h:"Your turn 3"},
      "Rewrite each question so that it is fair. Write your versions in your notes. Models are at the start of the next part.",
      {ol:[
        "“Isn’t the new library a waste of money?”",
        "“How satisfied are you with the price and quality of school meals?”",
        "“How many hours a week do you spend with your grandchildren?”"
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answer to Your turn 3 (models).** (1) Leading and loaded: “What is your opinion of the new library?” (2) Double-barreled: ask “How satisfied are you with the price of school meals?” and then “…with the quality?” separately. (3) Assumes everyone has grandchildren: first ask “Do you have grandchildren?”, then ask the hours question only of people who say yes.",
      {list:[
        "**“A bigger sample is always better.”** How people are chosen matters more than how many.",
        "**“A random sample means picking people at random on the street.”** That is a convenience sample. Random means every member of the population had the same chance.",
        "**“If 1,000 people answered, the results are accurate.”** Check the response rate and who is missing.",
        "**“Wording is a small detail.”** One leading word can change the answers."
      ]},
      {tip:"Research Skills Unit 8, “Surveys and numbers”, goes deeper into question design, rating scales and margins of error."}
    ]}
   ],
   try:[
    {id:"e2u1-l5-x7", after:1, type:"mcq", q:"A website asks visitors, “Do you support the new cycling lanes?” and receives 50,000 votes, 80% saying no. Why is this weak evidence of what the city’s population thinks?", options:[
      {t:"Visitors chose themselves. So the sample may have too many people with strong views or special interests.", ok:true, why:"Yes. A self-selected sample isn’t random; however large it is, it may not reflect the population."},
      {t:"50,000 is too small a number to mean anything.", why:"50,000 is a large number. The problem is who answered, not how many."},
      {t:"Online surveys can never be useful.", why:"Online surveys with properly drawn samples can be very useful. The issue is the self-selection."},
      {t:"The question uses jargon nobody understands.", why:"The question is simple and clear. The weakness lies in the sample."}
    ]},
    {id:"e2u1-l5-x8", after:1, type:"explain", q:"A radio station invites listeners to text in, and 20,000 say they support a new tax. A research team asks 1,000 randomly chosen adults, and only 35% support it. Explain which result you would trust more, and why.", size:"3–4 sentences", model:"I would trust the random sample more. In a random sample, everyone in the population has the same chance of being picked, so the sample tends to keep the population’s mix. The radio poll is self-selected. Only people who listen to that station and feel strongly enough to text take part. So whole groups may be missing, however many replies there are. How people are chosen matters more than how many. I would still check the response rate, because non-response can bias even a random sample.", points:["Chooses the random sample", "Explains that everyone has the same chance of being picked", "Explains why a self-selected sample can miss whole groups", "States that how people are chosen matters more than how many"]},
    {id:"e2u1-l5-x3", after:2, type:"number", q:"Aoi, a graduate student, sends a questionnaire to 1,200 randomly chosen households. 300 complete it. What is the **response rate**, as a percentage?", answer:25, tol:0.1, unit:"%", why:"Response rate = completed ÷ invited × 100 = 300 ÷ 1,200 × 100 = 25%. A low response rate is a warning sign. Suppose the 900 who didn’t reply differ from those who did. Then the results may be biased, even though the original sample was random.", wrongs:[
      {v:0.25, tol:0.001, why:"That’s the proportion (300 ÷ 1,200). Multiply by 100 to get a percentage."},
      {v:400, tol:0.5, why:"You divided 1,200 by 300. The response rate is completed questionnaires divided by questionnaires sent."},
      {v:75, tol:0.1, why:"That’s the non-response rate (900 of 1,200 didn’t reply). The response rate is the share who did."},
      {v:4, tol:0.01, why:"That’s 1,200 ÷ 300. Divide the completed questionnaires by those sent, then multiply by 100."}
    ], hint2:"Divide the number who completed it by the number invited, then multiply by 100."},
    {id:"e2u1-l5-x2", after:3, type:"spot", q:"Amara drafted this questionnaire for her neighborhood association. Tap each question with a **wording problem**.", ask:"has a wording problem", parts:[
      {t:"1. How many years have you lived in this neighborhood?", flag:false, why:"Clear, neutral and answerable."},
      "\n",
      {t:"2. Don’t you agree that the council has neglected our streets?", flag:true, why:"A leading question: it pushes people toward “yes”. Better: “How would you rate the condition of the streets?”"},
      "\n",
      {t:"3. How satisfied are you with street lighting and garbage collection?", flag:true, why:"Double-barreled: someone could be happy with one and unhappy with the other. Ask two separate questions."},
      "\n",
      {t:"4. How often do you walk in the neighborhood after dark? (Never / Rarely / Sometimes / Often)", flag:false, why:"Clear, neutral, with balanced answer options."},
      "\n",
      {t:"5. How often do you park your car on the street?", flag:true, why:"It assumes everyone has a car. Add a filter question first, or a “I don’t have a car” option."},
      "\n",
      {t:"6. Should the lazy bureaucrats at the council finally do their jobs?", flag:true, why:"Loaded, emotional words (“lazy bureaucrats”) bias the answer and may offend respondents."},
      "\n",
      {t:"7. Is there anything else you would like to tell us about living here?", flag:false, why:"A good open-ended question that invites qualitative answers without steering them."}
    ]}
   ],
   apply:{intro:"Try a small, safe version of a survey. Only involve people who agree, let them skip any question, and keep what they say private.", tasks:[
     {t:"Draft and test a mini survey", how:["Choose a topic, such as how people in your household or friend group get their news.","Write five to eight questions: mostly closed, plus one open question.","Check each one against the four wording problems in this lesson: leading, double-barreled, loaded and assumptions.","Ask one willing friend or family member to try it and tell you which questions were unclear. Don’t send it to strangers."], write:"Topic… My questions… Problems I found and fixed… What my tester said…"},
     {t:"Judge a poll in the news", how:["Find a poll or survey reported in the news.","Note who was asked, how they were chosen, and how many answered.","Write who might be missing, and whether the headline claims more than the sample allows."], write:"The poll… Who was asked and how… Who might be missing… Does the headline go too far?…"}
   ], proof:"Two things. First, a tested mini questionnaire with notes on what you fixed. Second, notes judging one real poll’s sample."},
   read:[
     {book:"soc", where:"Chapter 2, Section 2.2 “Research Methods” (on LibreTexts: 2.3)", note:"Read the part on surveys, populations and samples."}
   ]
  },
  /* ===================== LESSON 9 · Observing, experimenting and reusing data ===================== */
  {id:"e2u1-l9", title:"Observing, experimenting and reusing data", minutes:75,
   hook:{q:"In a 1971 US study, drivers with clean driving records put Black Panther Party stickers on their cars. (The Black Panther Party was a Black political group of the time, often in conflict with the police.) What happened?", options:["Nothing noticeable changed","Other drivers gave them more room on the road","They got so many traffic tickets that the study was stopped early","Police stopped them less often than before"], answer:2, reveal:"They got **so many tickets that the study was stopped early**. Their records were clean, and the sticker was the new difference. That is the logic of an [[experiment]]: change one thing and watch what follows. This lesson covers experiments and the other main methods besides surveys."},
   goals:[
     "Tell three kinds of field research apart, and spot the Hawthorne effect",
     "Plan a simple experiment with two groups chosen by chance",
     "Use secondary data and content analysis, and work out a share from a small coding table",
     "Match a method to a research question, and say what each one misses"
   ],
   learn:[
    {h:"Field research: studying people where they are", body:[
      {lead:"Surveys ask people questions. Field research goes to where people live, work and play."},
      "**Field research** studies people in their natural settings. Its main forms are:",
      {list:[
        "**[[participant-observation|Participant observation]]**: the researcher joins people’s routine activities for a while. The US writer Barbara Ehrenreich worked in low-wage jobs for her book *Nickel and Dimed* (2001).",
        "**[[ethnography|Ethnography]]**: the researcher becomes part of a whole community or group for a long time. Robert and Helen Lynd’s *Middletown* (1929) studied one small US city in depth.",
        "A **[[case-study|case study]]** looks at one case in depth: one school, one village, one company."
      ]},
      "Field research shows how and why in real settings. Its weak spot: people may behave differently because they know they are being studied. This is the **[[hawthorne-effect|Hawthorne effect]]**, named after studies in the 1920s and 1930s at the Western Electric Hawthorne Works, a factory near Chicago.",
      {h:"Your turn 1"},
      "A researcher wants to understand how a community choir welcomes new members. In your notes, write: (a) which field method fits, (b) one advantage, and (c) one way the Hawthorne effect could affect it. A model is at the start of the next part."
    ]},
    {h:"Experiments: testing cause", body:[
      "**Answer to Your turn 1 (a model).** (a) Participant observation: join the choir as a new member, with the choir’s agreement. (b) You see the real welcome, including the unwritten rules, as well as what people say. (c) Members who know they are observed may be extra friendly at first. Staying longer helps, because people get used to the researcher.",
      "An **[[experiment]]** tests whether one thing causes another. The researcher changes the independent variable (Lesson 6) for one group and not for another, and compares the results.",
      {list:[
        "The **experimental group** gets the change, such as a new reading program.",
        "The **[[control-group|control group]]** doesn’t.",
        "With **[[random-assignment|random assignment]]**, chance decides who goes into which group. The groups are then alike on average in everything else, so a difference in results can be credited to the change."
      ]},
      {fig:'<svg viewBox="0 0 340 400"><defs><marker id="e2u1-l9-exa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="70" y="8" width="200" height="50" rx="12" stroke-width="2"/><text x="170" y="31" text-anchor="middle">200 volunteers</text><text class="s" x="170" y="49" text-anchor="middle">older adults</text><path class="d-ink" d="M170 60 L170 88" stroke-width="2" fill="none"/><text class="s" x="182" y="78">random assignment</text><path class="d-ink" d="M170 88 L86 88 L86 110" stroke-width="2" fill="none" marker-end="url(#e2u1-l9-exa)"/><path class="d-ink" d="M170 88 L254 88 L254 110" stroke-width="2" fill="none" marker-end="url(#e2u1-l9-exa)"/><rect class="d-sage" x="6" y="114" width="160" height="92" rx="10" stroke-width="1.5"/><text x="86" y="138" text-anchor="middle">Experimental</text><text x="86" y="156" text-anchor="middle">group: 100</text><text class="s" x="86" y="182" text-anchor="middle">get a free bus pass</text><rect class="d-soft" x="174" y="114" width="160" height="92" rx="10" stroke-width="1.5"/><text x="254" y="138" text-anchor="middle">Control</text><text x="254" y="156" text-anchor="middle">group: 100</text><text class="s" x="254" y="182" text-anchor="middle">no pass yet</text><path class="d-ink" d="M86 208 L86 240" stroke-width="2" fill="none" marker-end="url(#e2u1-l9-exa)"/><path class="d-ink" d="M254 208 L254 240" stroke-width="2" fill="none" marker-end="url(#e2u1-l9-exa)"/><rect class="d-panel" x="6" y="244" width="160" height="56" rx="10" stroke-width="1.5"/><text class="s" x="86" y="268" text-anchor="middle">visits to friends</text><text class="s" x="86" y="286" text-anchor="middle">per month</text><rect class="d-panel" x="174" y="244" width="160" height="56" rx="10" stroke-width="1.5"/><text class="s" x="254" y="268" text-anchor="middle">visits to friends</text><text class="s" x="254" y="286" text-anchor="middle">per month</text><path class="d-ink" d="M86 302 L86 324 L254 324 L254 302" stroke-width="2" fill="none"/><path class="d-ink" d="M170 324 L170 344" stroke-width="2" fill="none" marker-end="url(#e2u1-l9-exa)"/><rect class="d-gold" x="60" y="348" width="220" height="46" rx="10" stroke-width="1.5"/><text x="170" y="367" text-anchor="middle">Compare the averages</text><text class="s" x="170" y="385" text-anchor="middle">a gap points to the pass</text></svg>', alt:"200 older volunteers at the top. Random assignment splits them into two boxes: an experimental group of 100 who get a free bus pass, and a control group of 100 with no pass yet. Each group’s visits to friends per month are measured. Lines join the two measures to a final box: compare the averages; a gap points to the pass.", cap:"An experiment. Chance decides who gets the change, so the groups are alike in everything else."}
    ]},
    {h:"Experiments in real life", body:[
      "Experiments run in labs or in real life. A real-life one is called a **field experiment**. For example, researchers send identical job applications that differ only in the applicant’s name, and compare how many get replies. The 1971 sticker study was a small field experiment: the sticker was the one new difference.",
      "Experiments are the strongest test of cause. But many questions can’t ethically be tested this way. Researchers can’t make people poor, sick or lonely to see what happens.",
      {h:"Your turn 2"},
      "Design an experiment for this question: “Does a free bus pass make older people visit friends more often?” In your notes, write the independent variable, the dependent variable, the two groups, and how people get into each group. A model is at the start of the next part."
    ]},
    {h:"Secondary data and content analysis", body:[
      "**Answer to Your turn 2 (a model).** Independent variable: having a free bus pass. Dependent variable: number of visits to friends per month. Recruit 200 older volunteers. Use random assignment to put 100 into the experimental group (they get a pass) and 100 into the control group (they don’t, for now). After six months, compare the average number of visits. Ethically, the control group could get its passes when the study ends.",
      "Some research uses data that already exist. **[[secondary-data|Secondary data]]** were collected by someone else, often for another purpose. Examples are censuses, official statistics, old letters and company records.",
      "**[[content-analysis|Content analysis]]** codes texts and media in a planned way: news articles, ads, textbooks, social media posts. The researcher writes coding rules first, then counts.",
      "Both are **nonreactive**: the people who made the data can’t change their behavior because they are being studied. An old newspaper can’t act differently for a researcher. Their weak spot: the data were made for another purpose, so they may not measure exactly what the researcher wants.",
      {h:"Your turn 3"},
      "A student coded 10 TV ads that showed people over 65. The coding rule: is the older person **active** (working, doing sport, deciding something) or **passive** (being helped, sitting, watching)? Read the results and work out the percentage of ads showing an active older person. The answer is at the start of the next part.",
      {table:[
        ["Ad","Older person shown as"],
        ["1–3","Passive"],
        ["4","Active"],
        ["5–7","Passive"],
        ["8–9","Active"],
        ["10","Passive"]
      ]}
    ]},
    {h:"Choosing and combining methods", body:[
      "**Answer to Your turn 3.** Active: ads 4, 8 and 9, so 3 of 10. 3 ÷ 10 × 100 = **30%**. Passive: 7 of 10, or 70%. Ten ads is a tiny sample, so this is practice, not a finding about all TV ads.",
      "No method is best for everything. Fit the method to the question.",
      {table:[
        ["Method","Best for","Weak spot"],
        ["Survey","How many? How common?","Shallow on why; who answers"],
        ["Field research","How and why, in real settings","Hard to generalize; Hawthorne effect"],
        ["Experiment","Does X cause Y?","Many questions can’t ethically be tested"],
        ["Secondary data, content analysis","Big trends, change over time","Made for another purpose"]
      ]},
      "Many studies combine methods, an approach called **[[mixed-methods|mixed methods]]**. A study might use census tables to find where food prices hurt most, then interview families there. Checking one source against another is called **[[triangulation]]**: if a survey, interviews and records all point the same way, you can trust the finding more."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "**“Observation is just watching.”** It needs a plan, notes taken the same way each time, and the group’s agreement.",
        "**“Experiments only happen in labs.”** Many run in real settings, such as job markets or streets.",
        "**“Old data are free of problems.”** They were collected for another purpose, with their own definitions.",
        "**“One method is the scientific one.”** Each method answers some questions well and others badly."
      ]}
    ]}
   ],
   try:[
    {id:"e2u1-l5-x6", after:0, type:"mcq", q:"Workers in a call center become noticeably more polite and productive during the two weeks a researcher sits in their office taking notes. Which problem does this show?", options:[
      {t:"The Hawthorne effect", ok:true, why:"Right. People change their behavior because they know they are being studied, so the observation doesn’t show normal behavior."},
      {t:"A spurious correlation", why:"A spurious correlation involves a third variable behind two others. Here the researcher’s presence is itself changing behavior."},
      {t:"A double-barreled question", why:"That’s a survey wording problem. No questions were asked here."},
      {t:"A latent function", why:"A latent function is an unintended consequence of a social pattern, not a research bias caused by being observed."}
    ]},
    {id:"e2u1-l5-x9", after:2, type:"mcq", q:"Researchers want to know whether a free homework club raises children’s reading scores. Which design best tests cause?", options:[
      {t:"Randomly assign 200 volunteer children: half join now, half next year. Then compare reading scores.", ok:true, why:"Right. After six months, compare the two groups. Random assignment makes the two groups alike on average, so a difference in scores can be credited to the club. The control group joins later, which is fair."},
      {t:"Let children choose whether to join, then compare the reading scores of those who joined with those who didn’t.", why:"Children who choose to join may already be keener readers. Without random assignment, that is a possible third variable."},
      {t:"Ask parents whether they think the club helped.", why:"Opinions can be useful, but they don’t isolate the club’s effect."},
      {t:"Measure the reading scores of club members only, before and after.", why:"Without a control group you can’t tell whether scores would have risen anyway, for example with age."}
    ]},
    {id:"e2u1-l5-x1", after:4, type:"sort", q:"Which method fits each research question best: asking many people, or going where people are?", buckets:["Survey","Field research"], items:[
      {t:"What percentage of adults in a country trust the national news?", b:0, why:"“What percentage” of a large population calls for a survey of a representative sample."},
      {t:"How do new nurses learn the unwritten rules of a hospital ward?", b:1, why:"Unwritten rules in a real setting are best seen through participant observation or ethnography."},
      {t:"What does a weekly community meal mean to the people who attend it?", b:1, why:"Meaning in a real setting calls for observation and in-depth conversation."},
      {t:"How many hours a week do students in a region spend on paid work?", b:0, why:"Measuring how common something is across a population is a survey question."}
    ]},
    {id:"e2u1-l5-x12", after:4, type:"sort", q:"Which method fits each research question best: changing one thing, or using data that already exist?", buckets:["Experiment","Secondary data or content analysis"], items:[
      {t:"Does a reminder text raise attendance at free health checks?", b:0, why:"A cause-and-effect question: compare a randomly assigned group that gets the text with a control group that doesn’t."},
      {t:"How has the share of people living alone changed since 1980?", b:1, why:"A long-term trend is best measured with existing census and official statistics."},
      {t:"How often are older people shown in TV ads, and in what roles?", b:1, why:"Systematically coding existing ads is content analysis."},
      {t:"Do employers reply less to identical job applications with different names?", b:0, why:"A field experiment changes only the name and compares the replies. This isolates the effect of the name."}
    ]},
    {id:"e2u1-l5-x10", after:4, type:"match", q:"Match each method to its main weak spot.", pairs:[
      ["Survey with a self-selected sample","People with strong views may be overrepresented","Who answers decides how well the sample reflects the population."],
      ["Participant observation","People may act differently because they know they are watched","That is the Hawthorne effect."],
      ["Experiment","Many questions can’t ethically be tested by changing people’s lives","Researchers can’t make people poor or sick to see what happens."],
      ["Secondary data","The data were collected for another purpose, with other definitions","They may not measure exactly what the researcher needs."]
    ]}
   ],
   apply:{intro:"Try small, safe versions of these methods. Only involve people who agree, and keep what they say private.", tasks:[
     {t:"A small content analysis", how:["Choose 20 items of public content: ads, news headlines, or covers of a magazine.","Decide on two or three things to count (for example, the apparent gender and age of people shown, and what they are doing).","Write your coding rules first, then count, and turn your counts into percentages.","Note one reliability problem (would someone else code the same way?) and one validity problem."], write:"My 20 items… Coding rules… Counts and percentages… Reliability and validity concerns…"},
     {t:"Find secondary data about your area", how:["Visit your country’s national statistics office website (or a source such as the World Bank’s open data site).","Find one table about your region. It can show population by age, household size, jobs or education.","Write down the source, the year, what was measured and how (census or sample survey).","Note one question this data can answer and one it can’t."], write:"Source and year… What was measured… One question it answers… One it can’t…"}
   ], proof:"Two things. First, a small content analysis with your coding rules, counts and percentages. Second, one table of official data with its source, year and limits."},
   read:[
     {book:"soc", where:"Chapter 2, Section 2.2 “Research Methods” (on LibreTexts: 2.3)", note:"Read the parts on field research, experiments and secondary data analysis."}
   ]
  },
  /* ===================== LESSON 10 · Research ethics ===================== */
  {id:"e2u1-l10", title:"Research ethics", minutes:75,
   hook:{q:"A researcher has a plan for a study with people. Who should decide whether it is safe and fair enough to run?", options:["The researcher alone, because they know the study best","An independent ethics committee, before any data are collected","The organization paying for the study","The participants, after the study has ended"], answer:1, reveal:"**An independent committee, before the study starts.** Researchers can be too close to their own plans, and funders may want a particular result. Ethics review exists because research has harmed people in the past. This lesson sets out the rules that protect the people who make research possible."},
   goals:[
     "Explain why research ethics rules exist, using two historical cases",
     "Write a short, plain consent explanation",
     "Tell confidentiality from anonymity, and protect identities in a quote",
     "Say when deception might be allowed, and what value neutrality asks of researchers"
   ],
   learn:[
    {h:"Why ethics rules exist", body:[
      {lead:"Research with people can help them. It has also harmed them."},
      "Two cases from the United States changed the rules:",
      {list:[
        "**The Tuskegee syphilis study (1932–1972).** The US Public Health Service followed hundreds of Black men with syphilis, a serious infection. The men weren’t told the truth about the study. When penicillin became the standard cure in the 1940s, they weren’t offered it. The study ran for 40 years, until a news report ended it.",
        "**Laud Humphreys’ study “Tearoom Trade” (1970).** A sociologist secretly observed men meeting other men for sex in public restrooms. He then noted their car license plates, found their homes and interviewed them later in disguise. The men never agreed to take part, and exposure could have ruined their lives."
      ]},
      "Today, professional bodies set out ethics codes. The American Sociological Association’s Code of Ethics in use at the time of writing was approved in June 2018. Its principles include respect for people’s rights, protection from harm, honesty and disclosure of who paid for a study.",
      {fix:"Only for readers of the course textbook: it says the ASA Code of Ethics was established in 1905 and revised in 1997. In fact 1905 is when the American Sociological Association itself was founded, and the current Code of Ethics was approved in June 2018."}
    ]},
    {h:"Informed consent", body:[
      "**[[informed-consent|Informed consent]]** means a person agrees freely to take part after being told, in plain words, what the study involves. That includes:",
      {list:[
        "what they will be asked to do, and for how long",
        "any risks, and what will happen to their information",
        "that they can skip any question or stop at any time, with no penalty (the **right to withdraw**)"
      ]},
      "Consent is ongoing, not a single signature. Research with children usually needs a parent’s or guardian’s permission as well as the child’s own agreement. Local laws and rules apply.",
      {h:"Your turn 1"},
      "You will interview a friend for 15 minutes about how shopping has changed in their lifetime. Write a consent explanation of 3–5 sentences that you could say to them. Check it against this list. A model is at the start of the next part.",
      {list:[
        "Says what the interview is about and how long it takes",
        "Says what you will do with the notes",
        "Says they can skip any question or stop at any time",
        "Asks for their agreement, and whether you may record or only take notes"
      ]}
    ]},
    {h:"Protecting identities", body:[
      "**Answer to Your turn 1 (a model).** “I’m doing a short project for my sociology course about how shopping has changed. It takes about 15 minutes. I’ll take notes, and I won’t use your name or anything that could identify you. You can skip any question or stop at any time. Is that okay, and would you prefer notes only, or may I record?”",
      "Two words protect people’s identities. They are often confused:",
      {list:[
        "With **[[confidentiality]]**, the researcher knows who said what but keeps it secret. Reports use invented names and leave out details that could show who someone is.",
        "With **[[anonymity]]**, even the researcher can’t link answers to a person, because no names or identifying details are collected."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><rect class="d-lup" x="6" y="8" width="160" height="276" rx="12" stroke-width="1.5"/><text x="86" y="32" text-anchor="middle">Confidentiality</text><circle class="d-soft" cx="86" cy="72" r="20" stroke-width="1.5"/><text class="s" x="86" y="77" text-anchor="middle">Joseph</text><text class="s" x="86" y="116" text-anchor="middle">The researcher</text><text class="s" x="86" y="133" text-anchor="middle">knows the name</text><path class="d-ink" d="M86 146 L86 166" stroke-width="2" fill="none"/><rect class="d-panel" x="22" y="172" width="128" height="40" rx="8" stroke-width="1.5"/><text class="s" x="86" y="197" text-anchor="middle">Report: “a nurse”</text><text class="s" x="86" y="240" text-anchor="middle">Name kept secret,</text><text class="s" x="86" y="257" text-anchor="middle">details removed</text><rect class="d-sage" x="174" y="8" width="160" height="276" rx="12" stroke-width="1.5"/><text x="254" y="32" text-anchor="middle">Anonymity</text><circle class="d-soft" cx="254" cy="72" r="20" stroke-width="1.5"/><text class="s" x="254" y="77" text-anchor="middle">?</text><text class="s" x="254" y="116" text-anchor="middle">No name is</text><text class="s" x="254" y="133" text-anchor="middle">ever collected</text><path class="d-ink" d="M254 146 L254 166" stroke-width="2" fill="none"/><rect class="d-panel" x="190" y="172" width="128" height="40" rx="8" stroke-width="1.5"/><text class="s" x="254" y="197" text-anchor="middle">Report: “a nurse”</text><text class="s" x="254" y="240" text-anchor="middle">Nobody, not even</text><text class="s" x="254" y="257" text-anchor="middle">the researcher, knows</text><text class="s" x="170" y="306" text-anchor="middle">Both protect people. Only anonymity</text><text class="s" x="170" y="323" text-anchor="middle">means the name never existed in the data.</text></svg>', alt:"Two panels side by side. Confidentiality: the researcher knows the participant’s name, Joseph, but the report says only “a nurse”, with the name kept secret and details removed. Anonymity: no name is ever collected, shown by a question mark; the report also says “a nurse”, and nobody, not even the researcher, knows who it was.", cap:"Confidentiality and anonymity. Both protect participants; they differ in whether the researcher ever knows who said what."},
      "Identities can leak in small details. A quote that mentions “the only woman engineer at the town’s water plant” identifies someone, even without a name. Public online posts still belong to people, and searching for a quote word for word can lead back to its author.",
      "New tools bring new risks. Before you paste interview notes into an online AI chatbot or translation tool, remove names and identifying details, and check what the tool does with what you type. Some tools keep it or use it to train their systems.",
      {h:"Your turn 2"},
      "Rewrite this interview quote so that it protects the speaker’s confidentiality. Keep its meaning. A model is at the start of the next part.",
      {ex:"“I’m Joseph, the head nurse on the night shift at St. Mary’s in Riverton. Since the new manager came in 2024, I haven’t had a single full weekend off.”", label:"Your turn 2: the quote (invented)"}
    ]},
    {h:"Deception, debriefing and ethics review", body:[
      "**Answer to Your turn 2 (a model).** “A senior nurse at a city hospital said: ‘Since the new manager came, I haven’t had a single full weekend off.’” The name, the exact job, the hospital, the town and the year are gone. The meaning stays.",
      "Before any data are collected, a study with people goes to **[[ethics-committee|ethics review]]**. In the US this is an institutional review board (IRB). In many other countries it is a research ethics committee. The committee checks the risks and the consent process.",
      "Sometimes telling participants everything would change their behavior. **Deception** (not telling the full truth about a study) is allowed only when:",
      {ol:[
        "the risk is minimal,",
        "there is no other way to answer the question,",
        "an ethics committee approves it, and",
        "participants get a **[[debriefing]]** afterwards, where the researcher tells them what the study was really about."
      ]},
      {h:"Your turn 3"},
      "Read this invented plan. In your notes, list three things that must change before it can go ahead. The answers are at the start of the next part.",
      {ex:"Lina wants to study stress among 16-year-olds at a local school. She will hand out a survey in class without asking parents or the school. The survey will say it is about “sport”, though it is really about family problems. She will start next week and apply for ethics review afterwards.", label:"Your turn 3: the plan"}
    ]},
    {h:"Honest research and value neutrality", body:[
      "**Answer to Your turn 3.** (1) Ethics review must come **before** any data are collected, not afterwards. (2) With 16-year-olds, she needs the school’s permission and usually a parent’s or guardian’s, as well as each student’s own agreement. (3) Calling it a “sport” survey is deception with no good reason; she should tell students the real topic, or get approval and plan a debriefing. A sensitive topic like family problems also needs a plan for students who become upset, such as information about where to get help.",
      "Ethics also covers how results are reported. Max Weber (Lesson 3) argued for **[[value-neutrality|value neutrality]]**: staying fair while doing and reporting research, and reporting all important findings, even those that go against your own views.",
      "Many sociologists doubt that anyone can be fully neutral. Everyone chooses topics for a reason. So the field relies on openness instead. Researchers publish their methods in detail and say who paid for a study. **Peer review** means other experts check a study before it is published. **Replication** means other researchers repeat the study.",
      {h:"Common misconceptions"},
      {list:[
        "**“A signed form is enough.”** Consent must be informed and voluntary, and people can withdraw at any time.",
        "**“Confidential and anonymous mean the same.”** With confidentiality, the researcher knows who said what. With anonymity, nobody does.",
        "**“Public posts are free to quote.”** Quotes can be traced back to people.",
        "**“Ethics review is just paperwork.”** It exists because researchers have harmed people."
      ]},
      {tip:"Research Skills Unit 9, “Ethics, integrity and AI”, covers consent, privacy and AI tools in research in more depth."}
    ]}
   ],
   try:[
    {id:"e2u1-l5-x11", after:2, type:"mcq", q:"Ana has notes from five interviews, with names and workplaces. She wants a free online AI tool to summarize them. What should she do first?", options:[
      {t:"Remove names and identifying details, and check what the tool does with what she types.", ok:true, why:"Right. Confidentiality still applies. Some online tools keep what users type or use it to train their systems, so identifying details must come out first."},
      {t:"Paste the notes as they are, because the tool is only a computer.", why:"She promised to keep identities secret. Pasting names into an outside tool can break that promise."},
      {t:"Nothing: the interviews are over, so ethics rules no longer apply.", why:"Ethics rules cover how data are stored and used after collection too."},
      {t:"Post the notes publicly first, so the tool can find them.", why:"That would expose the participants. It breaks confidentiality completely."}
    ]},
    {id:"e2u1-l5-x5", after:3, type:"match", q:"Match each ethics term to what it means in practice.", pairs:[
      ["Informed consent","Participants agree after being told what the study involves and its risks","Consent only counts if it is informed and voluntary."],
      ["Confidentiality","The researcher knows who said what but never reveals it","Identities are known to the researcher but protected."],
      ["Anonymity","Even the researcher can’t link answers to any person","No identifying information is collected at all."],
      ["Right to withdraw","Participants can stop taking part at any point without penalty","Consent is ongoing, not a one-time signature."],
      ["Debriefing","Explaining a study’s true purpose to participants afterwards","Required when any part of a study was concealed."],
      ["Ethics review","A committee checks a study’s risks before data collection starts","Called an IRB in the US and a research ethics committee or board in many countries."]
    ]},
    {id:"e2u1-l5-x4", after:3, type:"sort", q:"Is each research plan ethically acceptable as described, or does it need to change?", buckets:["Acceptable as described","Needs to change"], items:[
      {t:"Participants read a plain information sheet, sign a consent form and are told they can stop at any time.", b:0, why:"This is standard informed consent with a clear right to withdraw."},
      {t:"A researcher secretly records conversations in a staff room to study workplace gossip.", b:1, why:"Secretly recording private talks without consent breaks privacy and informed consent."},
      {t:"Quotes are published with names changed and identifying details, such as exact job titles, removed.", b:0, why:"This protects confidentiality, as ethics codes require."},
      {t:"A study collects data from 15-year-olds without asking their parents, against local rules.", b:1, why:"Research with minors usually needs guardian permission as well as the young person’s agreement. Local law and ethics rules apply."},
      {t:"An online study says it is about “memory” when it is really about racial attitudes, with no ethics review or debriefing.", b:1, why:"Deception is only allowed in rare cases with ethics approval and debriefing. Here there is neither."},
      {t:"A researcher uses a published government dataset with no names or identifying details.", b:0, why:"Analyzing properly anonymized public data is generally low risk and acceptable. This holds as long as no one tries to re-identify people."}
    ]}
   ],
   apply:{intro:"Try a short, consented interview, following this lesson’s rules. Only involve people who agree, let them skip any question, and keep what they say private.", tasks:[
     {t:"A short, consented interview", how:["Ask a friend or family member if they would talk for 15 minutes about how something has changed in their lifetime. Examples are shopping, communication, work or travel.","Use your consent explanation from Your turn 1: what it’s for, that they can skip any question or stop at any time, and that you won’t use their name.","Ask open questions and take brief notes, not a recording, unless they agree to one.","Afterwards, write up three themes without any identifying details."], write:"Topic… How I explained consent… Three themes (no names or identifying details)…"},
     {t:"Check a study’s ethics", how:["Find a news report about a study with people (health, education, social media).","Note whether the report says how people agreed to take part, how their identities were protected, and who paid for the study.","Write one question you would ask the researchers about ethics."], write:"The study… Consent… Identities… Funding… My question…"}
   ], proof:"Two things. First, three interview themes with no identifying details, and the consent explanation you used. Second, notes on the ethics of one reported study."},
   read:[
     {book:"soc", where:"Chapter 2, Section 2.3 “Ethical Concerns” (on LibreTexts: 2.4)", note:"Covers value neutrality, the ASA Code of Ethics and historical examples. The textbook says the code was established in 1905; 1905 is when the ASA itself was founded, and the current Code of Ethics was approved in 2018."}
   ]
  }
  ],
  checkpoint:["e2u1-q04","e2u1-q07","e2u1-q11","e2u1-q14","e2u1-q18","e2u1-q20","e2u1-q24","e2u1-q26","e2u1-q29","e2u1-q31","e2u1-q38","e2u1-q42"],
  cpBank:[
   {id:"e2u1-cp01", lesson:"e2u1-l1", level:1, q:"Which of these is the best example of a **social fact** in Durkheim’s sense?", options:[
     {t:"Mira’s private habit of reading for an hour in bed every night", why:"A private habit belongs to one person. Social facts are shared rules, customs and values that exist outside any one individual."},
     {t:"One student’s nervous feeling in the hour before a math exam", why:"A feeling inside one person is not a social fact. Durkheim meant patterns of rules, customs and beliefs that exist beyond any individual."},
     {t:"A shared custom of taking off shoes before entering a home", ok:true, why:"A custom like this exists before any one person is born, applies to everyone in the group and shapes how they act. That is a social fact."},
     {t:"The color of a person’s eyes, which is passed on by parents", why:"Eye color is biological, not social. Social facts are laws, morals, customs, fashions and rituals that shape behavior."}]},
   {id:"e2u1-cp02", lesson:"e2u1-l2", level:1, q:"A history quiz app says: “Auguste Comte was the first person ever to write the word *sociology*.” Which correction fits what you learned?", options:[
     {t:"Ibn Khaldun first wrote it in the *Muqaddimah*, and Comte translated it into French", why:"Ibn Khaldun is seen as a forerunner of sociology, but he did not coin the word. Sieyès first wrote it, around 1780."},
     {t:"Durkheim first wrote it in *Suicide*, and Comte copied it from him later", why:"Comte lived before *Suicide* (1897) appeared. The word was first written by Sieyès around 1780 and made famous by Comte from 1838."},
     {t:"Marx first wrote it in *The Communist Manifesto*", why:"Marx never even called himself a sociologist. The word comes from Sieyès’s unpublished manuscript of around 1780."},
     {t:"Sieyès wrote it first, around 1780; Comte reintroduced and popularized it", ok:true, why:"Correct. Sieyès used the word in an unpublished manuscript. Comte brought it back decades later and made it widely known."}]},
   {id:"e2u1-cp03", lesson:"e2u1-l3", level:1, q:"A city installs free wifi in its parks so that residents can get online. Soon, groups of teenagers start meeting in the parks to do homework together. In Merton’s terms, the homework meetings are a…", options:[
     {t:"manifest function", why:"A manifest function is the intended purpose. The city intended to give residents internet access, not to create study groups."},
     {t:"latent function", ok:true, why:"Yes. The study groups are a real, useful result that nobody planned. Unintended positive consequences are latent functions."},
     {t:"dysfunction", why:"A dysfunction is a harmful consequence. Teenagers studying together is helpful, so it is not a dysfunction."},
     {t:"social fact", why:"A social fact is a shared rule or custom that shapes behavior. Merton’s terms describe the consequences of a practice, and this one was unintended."}]},
   {id:"e2u1-cp04", lesson:"e2u1-l8", level:2, q:"A town grew from 50,000 to 80,000 residents. Yearly burglaries rose from 20 to 24. A headline says “Burglary up 20%”. What happened to the **burglary rate** per 100,000?", options:[
     {t:"It rose by 20%, from 40 to 48, just as the headline says", why:"48 comes from dividing this year’s 24 burglaries by last year’s population. Use each year’s own population: 24 ÷ 80,000 × 100,000 = 30."},
     {t:"It fell from 40 to 30, because the population grew faster than burglaries", ok:true, why:"Correct. 20 ÷ 50,000 × 100,000 = 40, and 24 ÷ 80,000 × 100,000 = 30. The count rose, but each resident’s risk fell. Rates, not raw counts, show this."},
     {t:"It stayed the same, because burglaries and population both went up", why:"Both rose, but not by the same share: burglaries by 20%, population by 60%. So the rate fell from 40 to 30 per 100,000."},
     {t:"It can’t be calculated, because the town’s population changed between years", why:"That is exactly why we use rates. Dividing each year’s count by that year’s population (× 100,000) makes the two years comparable."}]},
   {id:"e2u1-cp05", lesson:"e2u1-l9", level:2, q:"Ikaika wants to know whether newspapers in his country have described climate change differently since the 1990s. He can use a digital archive of old articles. Which method fits best?", options:[
     {t:"An experiment that shows readers different articles", why:"An experiment could test how articles affect readers today. But it cannot show how newspaper coverage changed over 30 years."},
     {t:"Participant observation in a newsroom for six months", why:"This shows how journalists work now. It cannot show how articles from the 1990s were written."},
     {t:"A survey asking readers what they remember about past coverage", why:"Memories are unreliable and show readers’ views, not what the articles actually said. The archive holds the real evidence."},
     {t:"Content analysis of archived articles from each period", ok:true, why:"Right. Systematically coding texts across time shows how coverage changed, and it is nonreactive: old articles can’t change because they are studied."}]},
   {id:"e2u1-cp06", lesson:"e2u1-l5", level:2, q:"Hyun-woo emails a wellbeing survey to all 5,000 staff in a hospital network. 400 complete it. What is the response rate, and why does it matter?", options:[
     {t:"8%; the staff who replied may differ from those who did not, so the results could be biased", ok:true, why:"Correct: 400 ÷ 5,000 × 100 = 8%. Non-response can bias results. For example, the most overworked staff may have had no time to reply."},
     {t:"80%; that is high enough to trust the results", why:"Check the calculation: 400 ÷ 5,000 × 100 = 8%, not 80%. Only a small share of staff replied."},
     {t:"8%; but 400 replies is a large number, so the results represent all staff", why:"How people end up in a sample matters more than how many. A low response rate can leave out whole groups, however many replies there are."},
     {t:"12.5%; low, but normal for online surveys", why:"12.5 is 5,000 ÷ 400. The response rate is completed ÷ invited × 100, which is 8%."}]},
   {id:"e2u1-cp07", lesson:"e2u1-l9", level:2, q:"Two students do a content analysis of 200 TV ads. They code whether each ad shows a woman “in a position of authority”, but they disagree on a third of the ads. What is the problem, and the best fix?", options:[
     {t:"A Hawthorne effect; the ads changed because they were being studied", why:"Content analysis is nonreactive: ads can’t change their behavior when studied. The problem is the coders’ inconsistency."},
     {t:"Weak reliability; agree on a precise operational definition, then recode", ok:true, why:"Right. Coders who disagree produce inconsistent results that wouldn’t replicate. A clear operational definition (for example, giving orders, or a job title such as manager) makes coding consistent."},
     {t:"A sample that is too small; code 2,000 ads instead", why:"More ads would not fix the disagreement. Unless the definition is clearer, the coders will still disagree on a third of them."},
     {t:"Weak validity; they should replace the ads with a survey of viewers", why:"Disagreement between coders is a consistency (reliability) problem. A survey would answer a different question: what viewers think, not what ads show."}]},
   {id:"e2u1-cp08", lesson:"e2u1-l7", level:2, q:"Nadia asks: “In households where both partners work full time, why do cooking and caring for older relatives still fall mostly on women?” Which lens frames her question most directly?", options:[
     {t:"Structural functionalism", why:"Functionalism asks how a practice helps keep society stable. Nadia’s question asks why work is divided unequally by gender."},
     {t:"Symbolic interactionism", why:"Interactionism could explore what housework means to each partner. But Nadia’s question is about gender inequality."},
     {t:"Feminist theory", ok:true, why:"Yes. Feminist theory puts gender at the center and studies how inequality is produced, including who does unpaid care at home."},
     {t:"Positivism", why:"Positivism is an approach to evidence (finding laws through observation), not a lens that focuses on gender."}]},
   {id:"e2u1-cp09", lesson:"e2u1-l8", level:3, q:"A report finds that, across 300 towns, those with more public parks have lower rates of heart disease. An official says: “Kwame lives in a town with many parks, so his heart is healthy. And building parks will cut heart disease.” What is the best criticism?", options:[
     {t:"Nothing is wrong: a pattern across 300 towns proves both claims", why:"A pattern across many towns shows an association. It doesn’t prove cause, and it never tells you about one person."},
     {t:"The claim about Kwame is fair, but the claim about building parks is not", why:"Group rates describe averages; they never predict what is true of one individual, so the claim about Kwame is not fair either."},
     {t:"The only problem is the sample: 300 towns is too few to show a pattern", why:"300 towns is plenty to show a pattern. The real problems are applying a group rate to one person and treating correlation as cause."},
     {t:"Town rates say nothing certain about Kwame, and a third variable, such as town wealth, could explain both", ok:true, why:"Right. Patterns describe groups, not individuals. And wealthier towns may have more parks and less heart disease for other reasons, so the link may be spurious."}]},
   {id:"e2u1-cp10", lesson:"e2u1-l6", level:3, q:"Lerato plans a study of how families cope with rising food prices. First she analyzes census figures on household income by neighborhood. Then she interviews 20 families about how they get by. How does her design relate to sociology’s two ways of knowing?", options:[
     {t:"It is purely positivist, because it includes statistics", why:"The interviews seek meanings from the inside, which is interpretive. A study with some statistics can still use both approaches."},
     {t:"It combines a positivist, quantitative strand with an interpretive one", ok:true, why:"Yes. Census figures show patterns; interviews show meanings and experiences. Most sociologists today use both, and combining them covers each one’s weak spots."},
     {t:"It mixes two approaches that cannot be combined in one study", why:"Positivist and interpretive research are often combined. This unit says most sociologists today use both, and mixed methods is common."},
     {t:"It is purely interpretive, because the census figures don’t count as evidence", why:"Census figures are secondary data and are real evidence. They give the quantitative, positivist side of the study."}]},
   {id:"e2u1-cp11", lesson:"e2u1-l4", level:3, q:"Ji-ho uses conflict theory to study a national university entrance exam. Which is a **testable hypothesis** that fits his lens?", options:[
     {t:"The exam is deeply unfair and should be abolished.", why:"This is a value judgment, not a testable statement about how variables are related. Evidence alone can’t show it is right or wrong."},
     {t:"The exam helps society by sorting people into suitable jobs.", why:"This is a functionalist claim about stability, and as worded it is too vague to test. Conflict theory asks who benefits and who pays."},
     {t:"Students from richer families score higher than poorer students with similar school grades.", ok:true, why:"Right. It asks who benefits from the exam (the conflict question), and it relates two measurable variables, family income and exam score, so evidence could prove it wrong."},
     {t:"For many students, taking the exam feels like an important rite of passage from childhood into adult life.", why:"This is about meanings, which fits symbolic interactionism or interpretive research. It doesn’t ask who gains and who loses."}]},
   {id:"e2u1-cp12", lesson:"e2u1-l10", level:3, q:"Selin wants to study how staff in a fast-food restaurant deal with rude customers. She fears staff will act differently if they know they are being studied. She plans to take a job there and observe secretly. What is the best advice?", options:[
     {t:"Go ahead without approval: avoiding the Hawthorne effect is enough reason on its own", why:"The Hawthorne effect is a real problem, but it doesn’t remove the need for ethical review. Deception needs approval and strict conditions."},
     {t:"Get ethics review approval first. Secret observation is allowed only if risk is minimal, there is no other way, and staff are debriefed", ok:true, why:"Correct. Deception is acceptable only under these conditions, and the ethics review must happen before any data is collected."},
     {t:"Start now and ask an ethics committee for approval later, once she knows the data is useful", why:"Ethics review happens before any data is collected, not after. Approval cannot be given to research that has already been done."},
     {t:"Drop the project, because any study where people know they are observed is worthless", why:"The Hawthorne effect is a risk to manage, not a reason to give up. Mixed methods or triangulation can help cover it."}]}
  ],
  codex:[
   {id:"sociology", title:"Sociology", aka:["the study of society","social science"], tags:["sociology","basics"],
    summary:"The systematic study of society and social interaction, from two-person conversations to the global economy.",
    levels:{
     starter:[
      "Sociology is the systematic study of society and social interaction. It asks how people live together: why groups form, how rules develop, why some people have more opportunities than others, and how societies change.",
      "Think of it as noticing the water you swim in. Much of what feels natural (how you greet people, what counts as a good job, who does the housework) is shaped by the groups and society around you. Sociology makes those patterns visible.",
      "Two key words: a [[society]] is a group of people who live in an area, interact and share a culture; [[culture]] is that group’s shared practices, values and beliefs.",
      "You don’t need special equipment to start thinking sociologically. Any waiting line, classroom, workplace or family dinner is full of patterns waiting to be noticed and explained.",
      {key:"Sociology studies the patterns of social life, and it does so systematically, with evidence others can check."}
     ],
     builder:[
      "Sociology works at every scale. [[micro-level|Micro-level]] research looks at face-to-face interaction: how strangers share a crowded train, how a family divides chores. [[macro-level|Macro-level]] research looks at large structures and long-term change: labor markets, education systems, migration, the spread of cities.",
      "Its central habit of mind is the [[sociological-imagination|sociological imagination]], C. Wright Mills’s name for connecting individual lives to the history and structure of their society (see {{sociological-imagination}}).",
      "Sociology differs from neighboring disciplines in focus rather than in topic:",
      {table:[
        ["Discipline","Main focus"],
        ["Psychology","Individual minds, emotions and behavior"],
        ["Economics","Production, exchange and choices about scarce resources"],
        ["Political science","Governments, power and political behavior"],
        ["Anthropology","Cultures, often through long-term fieldwork"],
        ["Sociology","Groups, institutions, social interaction and inequality"]
      ]},
      "The boundaries are porous, and many researchers work across them. Sociology’s skills (designing research, analyzing data about groups, understanding cultural difference) are used in social research, government, health, social services, marketing, human resources, journalism, education and law.",
      "Sociologists ask questions such as: Why do some neighborhoods have more trust between neighbors than others? How do young people find work in a changing economy? Why do people follow rules nobody wrote down? How does migration change families at both ends of the journey? Each can be studied with evidence, using the methods covered later in this unit."
     ],
     pro:[
      "Sociology is plural in its theories and methods. Its main theoretical perspectives (functionalism, conflict theory, symbolic interactionism, feminist theory and intersectionality; see {{theoretical-perspectives}}) offer different pictures of society. Its methods range from large statistical surveys to years of ethnographic fieldwork (see {{survey-research}} and {{field-research}}).",
      "A long-running debate concerns *structure and agency*: how far social structures constrain people, and how far people’s actions create and change those structures. Most contemporary sociologists see the two as intertwined. Norbert Elias’s term *figuration*, which your textbook mentions, captures this: analyzing individuals and the society that shapes them at the same time.",
      "Another debate concerns sociology’s role. Some emphasize detached, value-neutral science (see {{scientific-method-sociology}}); others argue for engaged, critical or public sociology aimed at informing public debate or social change. Michael Burawoy’s 2004 presidential address to the American Sociological Association, published as “For Public Sociology” (2005), made the case for engaging wider publics.",
      "Sociology is also increasingly global. Its classic canon is European and North American, and introductory textbooks, including OpenStax’s, draw many examples from the United States. Scholars around the world have challenged this, recovering earlier thinkers such as Ibn Khaldun and building theory from the experiences of the Global South.",
      "Professional sociologists work in universities, national statistics offices, policy units, think tanks, charities, market research firms and international organizations. National associations, such as the American Sociological Association, and international bodies, such as the International Sociological Association, connect researchers across countries."
     ]
    },
    related:["sociological-imagination","founders-of-sociology","theoretical-perspectives","scientific-method-sociology"],
    read:[{book:"soc", where:"Chapter 1, Section 1.1 “What Is Sociology?” and Section 1.4 “Why Study Sociology?”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): What Is Sociology?", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.02%3A_What_Is_Sociology"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Why Study Sociology?", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.05%3A_Why_Study_Sociology"}], checked:"2026-11"},

   {id:"sociological-imagination", title:"The sociological imagination", aka:["personal troubles and public issues","biography and history"], tags:["sociology","concepts"],
    summary:"C. Wright Mills’s term for seeing how individual lives connect to the history and structure of society.",
    levels:{
     starter:[
      "The sociological imagination is the ability to see how your own life is connected to the wider society and the moment in history you live in. The American sociologist C. Wright Mills named it in his 1959 book *The Sociological Imagination*.",
      "Mills drew a line between two kinds of problems. A [[personal-trouble|personal trouble]] belongs to one person and their immediate circle. A [[public-issue|public issue]] affects many people and comes from how society is organized.",
      "His example was unemployment. One person out of work in a large city is a personal trouble. Millions out of work at once is a public issue: the cause is in the economy, not in each person.",
      {key:"The sociological imagination doesn’t deny personal choice. It adds a second question: what in society made this experience common?"}
     ],
     builder:[
      "Mills described the sociological imagination as grasping the intersection of *biography* (the course of one life) and *history* (the larger changes of a society). He argued that people often feel trapped by their private troubles because they can’t see the wider forces behind them, and that this understanding could help them turn private troubles into public issues that can be addressed collectively.",
      "To use it, ask three kinds of question about any personal experience:",
      {ol:[
        "**Pattern:** how many other people share this experience, and which groups are most affected?",
        "**Structure:** what institutions, rules, markets or technologies shape it?",
        "**History:** how has it changed over time, and what would it have looked like a generation ago or in another country?"
      ]},
      {ex:"Mei struggles to afford housing near her job. As a personal trouble, she could look for cheaper apartments or ask for a raise. Using the sociological imagination, she notices that many workers in her city face the same problem, that housing costs have risen faster than wages, and that planning rules and investment patterns play a part. Her trouble is real, and it is also a public issue.", label:"Worked example"},
      "The tool works for good news as well as bad. More women going to university, or people living longer, are also patterns with social causes that the sociological imagination can explain."
     ],
     pro:[
      "Mills wrote *The Sociological Imagination* partly as a critique of his own discipline. He attacked what he called “grand theory” (abstract system-building, with Talcott Parsons as his main target) and “abstracted empiricism” (narrow statistical studies that lost sight of big questions). He wanted sociology to address the major issues of its time in ways ordinary people could use.",
      "The idea overlaps with others: Durkheim’s social facts, the description of sociology as seeing the general in the particular, which textbooks often credit to Peter Berger (*Invitation to Sociology*, 1963), and Norbert Elias’s figuration, which your textbook mentions.",
      "Two cautions matter in practice. First, a pattern describes groups, not individuals; using group patterns to predict or judge one person is a mistake (sometimes called the ecological fallacy). Second, framing a problem as a public issue is itself a social and political process: which troubles become recognized issues depends on who has the power to define them, a theme of {{social-movements}} research.",
      "The concept travels well across societies, which is one reason it opens introductory courses worldwide.",
      "In teaching, a common exercise is to take a familiar trouble (debt, loneliness, a long commute, exam stress) and trace it outward: to the institutions that shape it, to the groups most affected, and to how it differs across countries and generations. Doing this regularly is what turns the sociological imagination from a definition into a habit."
     ]
    },
    related:["c-wright-mills","sociology","emile-durkheim","founders-of-sociology"],
    read:[{book:"soc", where:"Chapter 1, Section 1.1 “What Is Sociology?”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): What Is Sociology?", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.02%3A_What_Is_Sociology"},{t:"Britannica: C. Wright Mills", url:"https://www.britannica.com/biography/C-Wright-Mills"}], checked:"2026-11"},

   {id:"founders-of-sociology", title:"The founders of sociology", aka:["history of sociology","classical sociology"], tags:["sociology","history","thinkers"],
    summary:"How industrialization, cities and revolution gave rise to sociology, and the thinkers who shaped it, from Ibn Khaldun to Du Bois.",
    levels:{
     starter:[
      "Sociology became a named discipline in 19th-century Europe, when factories, fast-growing cities and political revolutions were turning everyday life upside down. People wanted to understand what holds society together and why it changes.",
      "Key early figures include Auguste Comte, who popularized the word *sociology*; Harriet Martineau, who translated Comte and studied American society; Karl Marx, who focused on class conflict; Émile Durkheim, who studied social facts; Max Weber, who stressed meaning; and W. E. B. Du Bois, who pioneered empirical community research on race.",
      "Much earlier, the North African scholar Ibn Khaldun (1332–1406) proposed a science of society in his *Muqaddimah*, and many see him as a forerunner.",
      {key:"Sociology was born from rapid social change, and its founders disagreed from the start about how society should be studied."}
     ],
     builder:[
      {table:[
        ["Thinker","Dates","Key idea or work"],
        ["Ibn Khaldun","1332–1406","Muqaddimah (late 1370s); ʿasabiyyah, or social cohesion"],
        ["Auguste Comte","1798–1857","Reintroduced the word sociology (1838); positivism"],
        ["Harriet Martineau","1802–1876","Society in America (1837); translated Comte (1853)"],
        ["Karl Marx","1818–1883","Class conflict; The Communist Manifesto (1848, with Engels)"],
        ["Herbert Spencer","1820–1903","Society as an evolving organism; The Study of Sociology (1873)"],
        ["Émile Durkheim","1858–1917","Social facts; Suicide (1897)"],
        ["Max Weber","1864–1920","Verstehen; The Protestant Ethic (1904–05)"],
        ["W. E. B. Du Bois","1868–1963","The Philadelphia Negro (1899); The Souls of Black Folk (1903)"]
      ]},
      "The founders split over method. [[positivism|Positivists]] such as Comte and Durkheim wanted to study society like natural science, looking for general patterns and causes. [[antipositivism|Antipositivists]] such as Weber and Georg Simmel argued that human action has meaning, so researchers need [[verstehen]], an understanding of action from the actor’s point of view. Modern sociology uses both quantitative and qualitative methods.",
      "See the thinker entries for more: {{karl-marx}}, {{emile-durkheim}}, {{max-weber}}, {{harriet-martineau}} and {{w-e-b-du-bois}}.",
      "A useful way to remember the founders is by the question each one asked. Comte: can society be studied scientifically? Marx: who owns what, and how does that shape conflict? Durkheim: what holds society together? Weber: what do actions mean to the people doing them? Martineau and Du Bois: what does careful observation reveal about inequality? Ibn Khaldun: how does group cohesion relate to power?"
     ],
     pro:[
      "The word *sociology* first appeared in an unpublished manuscript by Emmanuel-Joseph Sieyès around 1780; Comte’s use in 1838 made it stick. Your textbook also credits Spencer with the first book with “sociology” in its title (1873), but earlier titles exist, such as George Fitzhugh’s *Sociology for the South* (1854), so treat that claim with care.",
      "The standard “founding fathers” story (Marx, Durkheim, Weber) has been widely criticized as too narrow. Martineau’s methodological work and Du Bois’s empirical research were overlooked largely because of gender and race; the Atlanta Sociological Laboratory that Du Bois led produced systematic studies of Black life in the early 20th century. Jane Addams’s Hull House in Chicago combined research and reform. Outside Europe and North America, scholars point to Ibn Khaldun’s *ʿilm al-ʿumrān* (science of social organization) and to later sociologists in Asia, Africa and Latin America whose work rarely entered the Western canon.",
      "Sociology became an academic discipline at different times in different places. Durkheim built it into French universities from Bordeaux in the 1880s and 1890s and founded the journal *L’Année sociologique* in 1896. In the United States, the American Sociological Society (now the American Sociological Association) was founded in 1905, and the University of Chicago became an early center of empirical research.",
      "Reading the classics today means reading them in context: they addressed industrial Europe and America, sometimes with assumptions about gender, race and empire that later sociologists have challenged."
     ]
    },
    related:["karl-marx","emile-durkheim","max-weber","harriet-martineau","w-e-b-du-bois","sociology"],
    read:[{book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): The History of Sociology", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.03%3A_The_History_of_Sociology"},{t:"Britannica: The Muqaddimah, Ibn Khaldūn’s philosophy of history", url:"https://www.britannica.com/biography/Ibn-Khaldun/The-Muqaddimah-Ibn-Khalduns-philosophy-of-history"},{t:"American Sociological Association: History of ASA", url:"https://www.asanet.org/about/history-of-asa"}], checked:"2026-11"},

   {id:"theoretical-perspectives", title:"Theoretical perspectives", aka:["sociological paradigms","lenses","macro and micro"], tags:["sociology","theory"],
    summary:"The major frameworks sociologists use to explain society, and the difference between macro-level and micro-level analysis.",
    levels:{
     starter:[
      "Sociologists use a few big frameworks, called theoretical perspectives or [[paradigm|paradigms]], to explain society. Each is like a different map of the same city: a road map, a transit map and a map of hills each show something true, and each leaves something out.",
      "The main perspectives in introductory sociology are functionalism (how parts of society keep it stable), conflict theory (who benefits and who pays), symbolic interactionism (what things mean to people), feminist theory (how gender shapes life) and intersectionality (how categories like gender, race and class combine).",
      "Some perspectives zoom out to look at whole societies ([[macro-level|macro-level]]); others zoom in on everyday interaction ([[micro-level|micro-level]]). Good research picks the lens that fits the question being asked.",
      {key:"A [[theory]] in sociology is an explanation tested against evidence, not a guess."}
     ],
     builder:[
      {table:[
        ["Perspective","Level","Key question"],
        ["Structural functionalism","Macro","How does each part contribute to the stability of the whole?"],
        ["Conflict theory","Macro","Who benefits, who loses, and how does conflict drive change?"],
        ["Symbolic interactionism","Micro","How do people create and use meanings in interaction?"],
        ["Feminist theory","Macro and micro","How does gender shape power, work and everyday life?"],
        ["Intersectionality","Macro and micro","How do social categories combine to shape experience?"]
      ]},
      "[[macro-level|Macro-level]] analysis looks at large structures (economies, states, education systems). [[micro-level|Micro-level]] analysis looks at specific relationships between individuals or small groups. Your textbook also mentions *grand theories*, which try to explain large-scale relationships and answer fundamental questions about society.",
      "In practice, researchers choose the perspective that fits the question, and often combine several. See {{functionalism}}, {{conflict-theory}}, {{symbolic-interactionism}} and {{feminist-theory}}.",
      "Each perspective has a typical analogy. Functionalists compare society to a living body; conflict theorists to a competition over a limited pie; symbolic interactionists to a stage, or to a conversation in which meanings are worked out. Analogies help you remember the perspectives, but don’t push them too far: societies aren’t literally bodies or theaters.",
      "A quick test when reading research: ask which question the author is asking. That usually tells you which perspective they are using, even if they never name it."
     ],
     pro:[
      "The “three perspectives” framing (functionalism, conflict, interactionism) is a teaching device. Real theoretical traditions are more varied and overlap. Your textbook also describes critical theory, associated with the Frankfurt School, which aims to address structural causes of inequality; critical race theory, which examines structural inequality connected to race; and constructivism, an extension of interactionism holding that reality is what people collectively construct (see {{social-construction-of-reality}}).",
      "Other influential frameworks include rational choice theory (social life as the outcome of individuals’ choices under constraints), exchange theory, network analysis, practice theory (Pierre Bourdieu’s concepts of habitus and capital), and postcolonial and decolonial theory, which question the European assumptions of classical sociology.",
      "Many contemporary theorists try to bridge the macro–micro divide, for example by studying how everyday interactions reproduce institutions, or how institutions shape interactions. Good analysis is explicit about which level it addresses and which perspective it takes, and honest about what that perspective leaves out.",
      "Perspectives also suggest methods. Macro perspectives often rely on comparative statistics and historical data; interactionists often use observation and interviews; feminist and intersectional researchers use both, and pay particular attention to whose experience the data captures and whose it leaves out. Knowing these links helps you judge whether a study’s method fits its theoretical claims."
     ]
    },
    related:["functionalism","conflict-theory","symbolic-interactionism","feminist-theory"],
    read:[{book:"soc", where:"Chapter 1, Section 1.3 “Theoretical Perspectives in Sociology”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Theoretical Perspectives", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.04%3A_Theoretical_Perspectives"}], checked:"2026-11"},

   {id:"functionalism", title:"Structural functionalism", aka:["functionalism","structural-functional theory","manifest and latent functions"], tags:["sociology","theory"],
    summary:"A macro perspective that sees society as interrelated parts contributing to the stability of the whole.",
    levels:{
     starter:[
      "Structural functionalism, or functionalism, sees society as a system of connected parts, like the organs of a body. Families, schools, religion, the economy and government each do something that helps society keep going.",
      "The key question is: **what does this part do for society?** A school, for example, teaches skills; it also looks after children while parents work and helps young people make friends.",
      "The sociologist Robert K. Merton split these effects into [[manifest-function|manifest functions]] (intended), [[latent-function|latent functions]] (unintended) and [[dysfunction|dysfunctions]] (harmful effects).",
      "Example: a wedding’s manifest function is to mark a marriage. A latent function may be bringing a scattered extended family together for the first time in years. A possible dysfunction is a family taking on heavy debt to pay for it.",
      {key:"Functionalism explains why social arrangements last: they seem to meet needs. Its weakness is explaining conflict and change."}
     ],
     builder:[
      "Functionalism grew from Herbert Spencer’s comparison of society to an organism and from Émile Durkheim’s question of what functions [[social-fact|social facts]] serve. Durkheim argued, for example, that shared rituals strengthen social solidarity, the ties that bind people together. In the mid-20th century Talcott Parsons built a large-scale theory of social systems, and Robert K. Merton developed more focused “middle-range” analysis.",
      {table:[
        ["Concept","Meaning","Example: a national sports league"],
        ["Manifest function","Intended, recognized consequence","Entertainment; physical fitness; income for clubs"],
        ["Latent function","Unintended or unrecognized consequence","A shared identity that crosses class and region; topics for small talk"],
        ["Dysfunction","Undesirable consequence for society","Violence between rival fans; public money spent on stadiums instead of other needs"]
      ]},
      "Functionalists describe a healthy society as being in *dynamic equilibrium*: stable, but adjusting as conditions change.",
      "Durkheim’s idea of social solidarity is central: the ties of kinship, shared place, religion and shared values that bind people together. Functionalists ask how institutions produce solidarity and what happens when it weakens. They also stress interdependence: a change in one institution, such as more women in paid work, has knock-on effects on others, such as families, schools and childcare services.",
      "To analyze any institution functionally, ask three questions: what is it supposed to do, what else does it do, and what problems does it cause, and for whom?"
     ],
     pro:[
      "Merton’s distinction answered early critics by admitting that the same pattern can be functional for some groups and dysfunctional for others, and that “functional alternatives” (other arrangements that could meet the same need) may exist.",
      "Main critiques:",
      {list:[
        "**Change and conflict:** functionalism struggles to explain how societies change, or why conflict is common.",
        "**Circularity:** assuming that whatever exists must serve a function, and then citing its existence as proof.",
        "**Conservatism:** it can make existing inequalities look necessary. The [[davis-moore|Davis–Moore hypothesis]] (1945), which argued that unequal rewards ensure important jobs are filled, is the best-known example and is widely criticized (see {{class-caste}})."
      ]},
      "Your textbook notes that many sociologists now believe functionalism is no longer useful as a macro-level theory, though it still serves a useful purpose in some mid-level analyses. Terms like latent function and dysfunction are used across the discipline, including by researchers who reject functionalism as a whole.",
      "Merton also argued for theories of the “middle range”: explanations more general than single studies but far less sweeping than theories of whole societies. His strain theory of deviance, which you’ll meet in Unit 3 ([[strain-theory]]), is an example. Today functional analysis survives mostly in this middle-range form, as a set of questions about what institutions do and for whom, rather than as a complete theory of society."
     ]
    },
    related:["theoretical-perspectives","conflict-theory","emile-durkheim","social-institutions"],
    read:[{book:"soc", where:"Chapter 1, Section 1.3 “Theoretical Perspectives in Sociology”: “Functionalism”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Theoretical Perspectives", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.04%3A_Theoretical_Perspectives"}], checked:"2026-11"},

   {id:"conflict-theory", title:"Conflict theory", aka:["conflict perspective","who benefits?"], tags:["sociology","theory"],
    summary:"A macro perspective that sees society as a competition for limited resources, and conflict as a driver of change.",
    levels:{
     starter:[
      "Conflict theory sees society as a competition for limited resources: money, power, land, status and time. Groups with more power tend to shape the rules in their favor, and conflict between groups pushes societies to change.",
      "Its key question is: **who benefits, and who pays?** Where a functionalist sees a school system teaching everyone, a conflict theorist asks whether it gives some children a head start and holds others back.",
      "The perspective grew from the work of {{karl-marx|Karl Marx}}, who focused on conflict between economic classes.",
      "Conflict theorists see change, not stability, as normal. Strikes, protests, court cases and elections are all moments when groups contest how resources and power are shared.",
      {key:"Conflict theory is good at revealing power and inequality. Its weakness is overlooking cooperation and stability."}
     ],
     builder:[
      "Marx argued that the central conflict in capitalist societies is between the [[bourgeoisie]], who own the means of production, and the [[proletariat]], who sell their labor. Later conflict theorists widened the focus:",
      {list:[
        "**Max Weber:** inequality has several dimensions, including class, status (social honor) and political power, which don’t always line up.",
        "**W. E. B. Du Bois:** racial inequality as a structure of power, not a result of individual character.",
        "**C. Wright Mills:** a “power elite” of top business, military and political leaders in the United States (*The Power Elite*, 1956).",
        "**Feminist theorists:** gender inequality and patriarchy (see {{feminist-theory}})."
      ]},
      "Your textbook also mentions Ludwig Gumplowicz, who saw war and conquest as the basis of civilizations, and Georg Simmel, who studied how conflict can also strengthen group bonds.",
      {ex:"Functionalist question: how does private health insurance help the health system run? Conflict question: who can afford which care, who profits, and how do those patterns affect people with lower incomes?", label:"Same topic, different questions"},
      "Conflict theory doesn’t assume that every relationship is hostile. It assumes that interests differ, that resources such as money, time and status are limited, and that the rules of the game tend to be shaped by those with more power."
     ],
     pro:[
      "Conflict theory includes several traditions: Marxist analysis of class and capitalism; Weberian analysis of multiple, overlapping forms of stratification; critical theory from the Frankfurt School, which examined culture and ideology; and theories of race, gender and global inequality (see {{theories-global-inequality}}).",
      "Main critiques:",
      {list:[
        "**Neglect of stability and consensus:** many institutions persist and change gradually through agreement, not struggle.",
        "**Failed predictions:** some of Marx’s forecasts, such as revolution beginning in the most industrialized countries, did not come true.",
        "**Economic reductionism:** early versions treated everything as a reflection of economic class; later conflict theorists added status, race, gender and culture."
      ]},
      "Its lasting contribution is the habit of asking whose interests a social arrangement serves, a question now used by researchers of many theoretical and political positions.",
      "Researchers in this tradition often study who makes the rules: how laws, school admissions, wage-setting or housing policy are decided, and whose voices count. They also examine how inequalities can persist without anyone intending them, through institutions that favor some groups. A conflict analysis doesn’t require any particular political conclusion; it is a way of asking questions about power that researchers across the political spectrum use.",
      "It also shaped research methods: studies of who sits on company boards, who funds political campaigns, or how land ownership is distributed all follow the conflict question of where power lies."
     ]
    },
    related:["karl-marx","theoretical-perspectives","functionalism","feminist-theory"],
    read:[{book:"soc", where:"Chapter 1, Section 1.3 “Theoretical Perspectives in Sociology”: “Conflict Theory”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Theoretical Perspectives", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.04%3A_Theoretical_Perspectives"},{t:"Britannica: C. Wright Mills", url:"https://www.britannica.com/biography/C-Wright-Mills"}], checked:"2026-11"},

   {id:"symbolic-interactionism", title:"Symbolic interactionism", aka:["interactionism","dramaturgy","front stage and backstage"], tags:["sociology","theory"],
    summary:"A micro perspective that studies how people create and use shared meanings in everyday interaction.",
    levels:{
     starter:[
      "Symbolic interactionism looks at everyday interaction up close. Its central idea is that people act according to what things *mean* to them, and that those meanings are made and changed when people interact.",
      "A flag, a ring, a uniform or a hand gesture has no meaning in itself. People give it meaning together, and the meaning can differ from one group to another. White is a wedding color in many Western traditions and has long been a color of mourning in parts of East Asia.",
      "Erving Goffman added [[dramaturgy]]: seeing social life as a performance, with a front stage where we manage the impression we give and a backstage where we relax.",
      {key:"Symbolic interactionism asks: what does this mean to the people involved, and how did that meaning come about?"}
     ],
     builder:[
      "{{george-herbert-mead|George Herbert Mead}} (1863–1931) is seen as a founder; his ideas on how the self develops through interaction were published after his death as *Mind, Self and Society* (1934). His student Herbert Blumer coined the name “symbolic interactionism” in 1937 and later summarized three premises:",
      {ol:[
        "People act toward things on the basis of the meanings those things have for them.",
        "Those meanings come from social interaction.",
        "Meanings are handled and modified through people’s own interpretation."
      ]},
      "{{erving-goffman|Erving Goffman}}’s *The Presentation of Self in Everyday Life* (1956; expanded edition 1959) developed dramaturgical analysis. Charles Horton Cooley’s [[looking-glass-self|looking-glass self]], the idea that we see ourselves through others’ reactions, belongs to the same tradition.",
      {ex:"In a job interview by video call, Priya chooses a tidy background, dresses formally from the waist up and speaks carefully: front stage. After the call she changes into comfortable clothes and laughs about it with her roommate: backstage.", label:"Worked example: dramaturgy"},
      "Interactionists stress that meanings can change. A gesture, a word or a style of clothing can shift meaning across generations, or move from insult to badge of pride. Research in this tradition asks how people negotiate such meanings in daily life: at work, in families, online and in public spaces."
     ],
     pro:[
      "Interactionists usually favor qualitative methods: participant observation, in-depth interviews and close analysis of conversation. Constructivism, which your textbook describes as an extension of the perspective, holds that reality is what people collectively construct; related work includes the Thomas theorem (situations defined as real are real in their consequences; see [[thomas-theorem]]) and labeling theory in the study of deviance (see {{labeling-theory}}).",
      "Main critiques:",
      {list:[
        "**Neglect of structure and power:** focusing on interaction can miss the economic and political forces that shape who interacts with whom, and on what terms.",
        "**Generalization:** detailed small-scale studies are hard to generalize.",
        "**Objectivity:** interpreting meanings depends heavily on the researcher."
      ]},
      "Supporters reply that the narrow focus is a strength: large structures exist only through countless everyday interactions, and studying those interactions shows how structures are kept alive or changed.",
      "Interactionism also produced important research on identity. Goffman’s *Stigma* (1963) examined how people manage identities that others devalue, and studies of “careers” in a broad sense (how someone becomes a nurse, a musician or a member of a group) trace the step-by-step learning of meanings and roles. Many recent studies combine interactionist ideas with attention to institutions, answering the critique that the perspective ignores structure.",
      "Online life has given the perspective new material: profile pictures, emoji, likes and status updates are all symbols whose meanings people learn and negotiate."
     ]
    },
    related:["theoretical-perspectives","george-herbert-mead","erving-goffman","social-construction-of-reality"],
    read:[{book:"soc", where:"Chapter 1, Section 1.3 “Theoretical Perspectives in Sociology”: “Symbolic Interactionist Theory”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Theoretical Perspectives", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.04%3A_Theoretical_Perspectives"}], checked:"2026-11"},

   {id:"feminist-theory", title:"Feminist theory and intersectionality", aka:["feminist sociology","intersectionality","matrix of domination"], tags:["sociology","theory","gender"],
    summary:"Perspectives that put gender, and the way gender combines with other categories, at the center of social analysis.",
    levels:{
     starter:[
      "Feminist theory studies how societies organize relationships between women, men and people of other genders, and how those arrangements create inequality in work, pay, care, safety and power.",
      "Intersectionality adds that people belong to several social categories at once (gender, race, ethnicity, class, age, disability, religion, migration status) and that these combine. A migrant woman’s experience at work isn’t simply “a woman’s experience” plus “a migrant’s experience”; the combination can create something different from both.",
      "The term intersectionality was introduced by the American legal scholar Kimberlé Crenshaw in 1989.",
      "Feminist sociology isn’t only about women. It studies how ideas about gender shape everyone’s lives, including men’s work, health and family roles.",
      {key:"Look at gender, and then ask how it combines with other parts of who people are."}
     ],
     builder:[
      "Feminist theory is a family of approaches. Your textbook places it within the conflict tradition and cites Janet Saltzman Chafetz’s model of the forces that maintain gender inequality. Dorothy E. Smith argued that sociology should start from women’s everyday experience, which male-centered research had overlooked, and developed institutional ethnography. Feminist analysis works at both levels: macro (laws, pay gaps, political representation) and micro (who does unpaid care, who is interrupted).",
      "Crenshaw’s 1989 article, “Demarginalizing the Intersection of Race and Sex: A Black Feminist Critique of Antidiscrimination Doctrine, Feminist Theory and Antiracist Politics”, published in the *University of Chicago Legal Forum*, argued that a “single-axis” approach, treating race and sex separately, erased the experiences of Black women. Patricia Hill Collins, in *Black Feminist Thought* (1990), described intersecting systems of oppression as a “matrix of domination”.",
      {ex:"An employer’s records show many women in senior roles and many staff from minority ethnic groups. Separately, neither category looks excluded. An intersectional check asks how many senior staff are women from minority ethnic groups, and may find almost none.", label:"Worked example: why combine categories?"},
      "Feminist researchers also made unpaid work visible. Housework, childcare and care for older relatives were long left out of economic and sociological analysis; time-use surveys in many countries now measure them."
     ],
     pro:[
      "Intersectionality has spread from law into sociology, public health, psychology and policy. In quantitative research it is often studied with interaction terms or by comparing outcomes across combined groups; in qualitative research, by examining how people experience overlapping identities and institutions.",
      "Debates and critiques, presented here without taking sides:",
      {list:[
        "**Universalism:** early feminist sociology was criticized, often by other feminists, for treating white, middle-class women in wealthy countries as representative of all women. Intersectionality is partly a response.",
        "**Measurement:** each added category splits data into smaller groups, making statistical analysis harder; researchers debate how to choose which categories to include.",
        "**Scope:** some scholars argue the concept is sometimes stretched so far that it loses analytical precision; others see its flexibility as a strength.",
        "**Global relevance:** scholars from the Global South have questioned how far frameworks developed in the United States travel, and have contributed their own analyses of gender, caste, colonialism and class."
      ]},
      "Both perspectives are mainstream in contemporary sociology. Unit 3 covers {{sex-gender}} and {{gender-stratification}} in more depth.",
      "In practice, intersectional research also asks researchers to reflect on their own position and on whose voices their data includes. The approach has influenced how surveys are designed, how organizations check the fairness of their processes, and how policies are evaluated for different groups."
     ]
    },
    related:["theoretical-perspectives","conflict-theory","sex-gender","gender-stratification"],
    read:[{book:"soc", where:"Chapter 1, Section 1.3 “Theoretical Perspectives in Sociology”: “Conflict Theory” (feminist theory)", note:"Intersectionality isn’t covered in Chapter 1; Chapter 12 discusses gender in depth."}],
    sources:[{t:"Columbia Law School Scholarship Archive: Crenshaw, “Demarginalizing the Intersection of Race and Sex” (1989)", url:"https://scholarship.law.columbia.edu/faculty_scholarship/3007"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Theoretical Perspectives", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.04%3A_Theoretical_Perspectives"}], checked:"2026-11"},

   {id:"scientific-method-sociology", title:"The scientific method in sociology", aka:["hypotheses and variables","operational definitions","reliability and validity","value neutrality"], tags:["sociology","research"],
    summary:"How sociologists turn questions into testable hypotheses, measure concepts, and judge whether results can be trusted.",
    levels:{
     starter:[
      "Sociologists test ideas against [[empirical-evidence|empirical evidence]]: information anyone could check by observing, measuring or experimenting. Your textbook lists six steps: ask a question, review the literature, form a hypothesis, design and conduct a study, draw conclusions, and report results.",
      "A [[hypothesis]] is a testable statement about how things are related, such as “older adults who join community groups feel less lonely”. The things that vary are [[variable|variables]]: the [[independent-variable|independent variable]] is the presumed cause, and the [[dependent-variable|dependent variable]] is the effect.",
      "Example: Mei wonders whether people who live near a park know more of their neighbors. That question can become a hypothesis, be tested with evidence and come out supported or not. Either result teaches something.",
      {key:"A good hypothesis can be proved wrong. If no evidence could ever count against it, it isn’t testable."}
     ],
     builder:[
      "To measure an abstract concept, researchers write an [[operational-definition|operational definition]]: the concrete steps used to measure it. “Social isolation” might become “the number of conversations with family, friends or neighbors in the past week”.",
      "Two tests decide whether a measure can be trusted:",
      {table:[
        ["Test","Question","Example of a problem"],
        ["[[reliability|Reliability]]","Would the same measure give the same result again?","Two coders classify the same interviews very differently"],
        ["[[validity|Validity]]","Does it measure what it claims to?","Measuring health by counting doctor visits, which also reflects ability to pay"]
      ]},
      "Not all research starts with a hypothesis. The [[interpretive-framework|interpretive framework]] seeks to understand social worlds from participants’ points of view, letting questions and ideas emerge from the data. Your textbook also describes critical sociology, which aims to expose and change inequality.",
      "Max Weber called for [[value-neutrality|value neutrality]]: researchers should not let their own values bias how they collect or interpret data, and must report findings even when they are unwelcome.",
      "Researchers also distinguish **deductive** research, which starts from a theory and tests hypotheses against data, from **inductive** research, which starts from observations and builds ideas from them. Many projects move back and forth between the two, which is why the research process is usually drawn as a cycle."
     ],
     pro:[
      "Philosophers of science, notably Karl Popper, emphasized falsifiability: scientific claims must be open to refutation. Sociologists apply this through pre-stated hypotheses, transparent methods and replication. In recent years, concern about results that fail to replicate has led many social scientists to pre-register studies and share data and code.",
      "Complete objectivity is widely seen as impossible: values shape which topics are chosen and how concepts are defined. Howard Becker’s essay “Whose Side Are We On?” (1967) argued that researchers inevitably adopt some point of view. Rather than abandoning objectivity, sociologists use **reflexivity** (making their own position explicit), peer review and replication.",
      "Measurement involves trade-offs. A validated survey scale may be reliable in one country yet carry cultural assumptions that reduce validity elsewhere; cross-national surveys therefore test translations and check whether questions are understood in the same way. Mixed methods, combining qualitative and quantitative evidence, help check each against the other.",
      "Causal claims need special care; see {{correlation-causation}}.",
      "Reliability and validity apply to qualitative research too, though qualitative researchers often use terms such as credibility, dependability and transferability. Common practices include keeping an audit trail of decisions, checking interpretations with participants, and having more than one researcher code the same material and compare results."
     ]
    },
    related:["correlation-causation","survey-research","field-research","experiments-sociology"],
    read:[{book:"soc", where:"Chapter 2, Section 2.1 “Approaches to Sociological Research”"},{book:"soc", where:"Chapter 2, Section 2.3 “Ethical Concerns” (value neutrality)"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Approaches to Sociological Research", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.02%3A_Approaches_to_Sociological_Research"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Ethical Concerns", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.04%3A_Ethical_Concerns"}], checked:"2026-11"},

   {id:"correlation-causation", title:"Correlation and causation", aka:["correlation is not causation","spurious correlation","third variable","reverse causation"], tags:["sociology","research","statistics"],
    summary:"Why two things moving together doesn’t prove that one causes the other, and what researchers need to show cause.",
    levels:{
     starter:[
      "A [[correlation]] means two things tend to change together. [[causation|Causation]] means one actually makes the other change. They are not the same.",
      "The Australian Bureau of Statistics gives a classic example: ice cream sales and sunscreen sales rise and fall together through the year. Ice cream doesn’t make people buy sunscreen. Hot weather drives both.",
      "When a hidden third factor creates a correlation, it’s called a [[spurious-correlation|spurious correlation]].",
      "Correlations are still useful: they show where to look. But before believing that one thing causes another, check whether something else could explain both, and whether the cause might run the other way.",
      {key:"When you read “X is linked to Y”, ask: could something else cause both? Could Y cause X instead?"}
     ],
     builder:[
      "Correlations can be **positive** (both rise together: more education, higher average income) or **negative** (one rises as the other falls: more hours of paid work, less free time). Statisticians measure strength with a correlation coefficient, *r*, from −1 to +1.",
      "To argue that X causes Y, researchers generally need:",
      {ol:[
        "**Association:** X and Y are correlated.",
        "**Time order:** X happens before Y.",
        "**Non-spuriousness:** plausible third variables have been ruled out."
      ]},
      {table:[
        ["Claim","Possible problem"],
        ["Children who eat breakfast do better at school","Third variable: family income, sleep or parental time may drive both"],
        ["People who volunteer are happier","Reverse causation: happier people may be more likely to volunteer"],
        ["Neighborhoods with more police have more crime","Reverse causation: police may be sent where crime is already high"]
      ]},
      "Positive and negative describe direction, not strength or importance. A correlation can be strong but meaningless (two unrelated trends that happen to rise over the same years) or weak but important. Headlines often use cause words such as “boosts”, “cuts” or “makes” for findings that are only correlations; “linked to” or “associated with” are more accurate, as long as readers understand what they mean.",
      "Reverse causation is the other common trap: the cause may run the opposite way from what a headline assumes."
     ],
     pro:[
      "Randomized experiments are the strongest design for causal claims, because random assignment balances measured and unmeasured third variables on average (see {{experiments-sociology}}). Where experiments are impossible or unethical, sociologists use other strategies: longitudinal data that follow the same people over time to establish time order; statistical controls for measured confounders; natural experiments, where a policy or event affects some groups and not others for reasons unrelated to the outcome; and comparisons of siblings or the same people before and after a change.",
      "Each strategy has limits. Statistical controls can’t account for variables that weren’t measured. Group-level correlations can mislead about individuals (the ecological fallacy). Very large datasets make tiny, unimportant correlations “statistically significant”, and searching many variables at once will find some correlations by chance.",
      "Qualitative research contributes too: by showing *how* a process works step by step, it can make a causal story more or less plausible. Strong conclusions usually rest on several kinds of evidence pointing the same way.",
      "When you read research, look at the design before the conclusion. An observational study with careful controls can suggest cause; a randomized trial can test it more directly; a single survey taken at one point in time can rarely do more than describe an association."
     ]
    },
    related:["scientific-method-sociology","experiments-sociology","survey-research"],
    read:[{book:"soc", where:"Chapter 2, Section 2.2 “Research Methods”", note:"The textbook mentions correlation and causation only briefly."}],
    sources:[{t:"Australian Bureau of Statistics: Correlation and causation", url:"https://www.abs.gov.au/statistics/understanding-statistics/statistical-terms-and-concepts/correlation-and-causation"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Research Methods", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.03%3A_Research_Methods"}], checked:"2026-11"},

   {id:"survey-research", title:"Surveys and sampling", aka:["questionnaires","sampling","random sample","census"], tags:["sociology","research","methods"],
    summary:"Asking a sample of people standard questions, and choosing that sample so it represents the population.",
    levels:{
     starter:[
      "In a [[survey]], people answer questions about what they do, think or have experienced, through a questionnaire or interview. Surveys are good at answering “how many?” and “how common?”",
      "Usually you can’t ask everyone in a [[population-research|population]] (everyone the study is about), so you ask a [[sample]]. In a [[random-sample|random sample]], everyone has the same chance of being picked, so the sample tends to look like the population.",
      "Example: to learn how many students in a country have part-time jobs, researchers might randomly select a few thousand students and ask them. If the sample is chosen well, the answers can represent all students.",
      {key:"How people are chosen matters more than how many are asked. A huge self-selected online poll can be less accurate than a small random sample."}
     ],
     builder:[
      "**Census or sample?** The Australian Bureau of Statistics explains that a census counts every unit in a population, so it has no sampling error, but is costly and slow. A sample is cheaper and faster but its estimates carry sampling error, especially for small subgroups.",
      "**Probability (random) sampling** gives every unit a known chance of selection, which lets researchers estimate how accurate results are. Types include simple random, systematic and stratified sampling. **Non-probability sampling** (convenience, volunteer, quota, purposive) is quicker but its error can’t be estimated.",
      "**Question design** matters as much as sampling:",
      {list:[
        "Avoid leading, loaded and double-barreled questions.",
        "Don’t assume circumstances (car ownership, a partner, a job).",
        "Offer balanced answer options and a way to say “don’t know” where sensible.",
        "Pilot the questionnaire with a few people first."
      ]},
      "Closed-ended questions give [[quantitative-data|quantitative data]]; open-ended questions give [[qualitative-data|qualitative data]].",
      "Interviews can be **structured** (the same questions in the same order for everyone, like a spoken questionnaire), **semi-structured** (a guide of topics with freedom to follow up) or **unstructured** (an open conversation). Structured formats suit quantitative comparison; looser formats produce qualitative depth. Your textbook notes that interviews let researchers ask follow-up questions that questionnaires can’t.",
      "Surveys are self-reports: they record what people say they do and think, which can differ from what they actually do."
     ],
     pro:[
      "Survey error has several sources: **coverage error** (some people can’t be selected, such as those without internet access in an online panel), **sampling error** (chance differences between sample and population), **non-response error** (people who don’t answer differ from those who do) and **measurement error** (question wording, interviewer effects, social desirability).",
      "Falling response rates in many countries have pushed survey organizations to use weighting (adjusting the sample to match known population totals), mixed modes (online, phone, paper) and carefully recruited online panels. Weighting helps only for characteristics that are measured.",
      "Cross-national surveys face extra challenges: translation, different meanings of the same concept, and different sampling frames. Pew Research Center’s Methods 101 series and national statistics offices publish accessible explanations of these issues.",
      "When reading survey results, check: who was sampled and how, the response rate, the exact question wording, the margin of error, and whether results for small subgroups rest on very few people.",
      "Larger random samples give smaller margins of error, but each extra person adds less precision than the one before, so a well-designed national survey can be accurate without asking millions of people. Reliable results for small subgroups need larger samples or deliberate oversampling of those groups.",
      "Always ask whether the survey was designed for your purpose before reusing its results."
     ]
    },
    related:["scientific-method-sociology","secondary-data","research-ethics","correlation-causation"],
    read:[{book:"soc", where:"Chapter 2, Section 2.2 “Research Methods”: “Surveys”"}],
    sources:[{t:"Australian Bureau of Statistics: Census and sample", url:"https://www.abs.gov.au/statistics/understanding-statistics/statistical-terms-and-concepts/census-and-sample"},{t:"Pew Research Center: Methods 101, random sampling", url:"https://www.pewresearch.org/methods/2017/05/12/methods-101-video-random-sampling/"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Research Methods", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.03%3A_Research_Methods"}], checked:"2026-11"},

   {id:"field-research", title:"Field research", aka:["participant observation","ethnography","case study","Hawthorne effect"], tags:["sociology","research","methods"],
    summary:"Gathering data in natural settings, through participant observation, ethnography and case studies.",
    levels:{
     starter:[
      "Field research means studying people where they live, work or play, rather than in a lab or through a questionnaire.",
      "In [[participant-observation|participant observation]], the researcher joins in with what people are doing. In [[ethnography]], the researcher immerses themself in a whole community, often for months or years. A [[case-study|case study]] looks in depth at one event, organization or person.",
      "Field research is strong on meaning and context: it shows *how* and *why* people do things. It is weaker at telling you how common something is.",
      "Example: to understand how market traders build trust with regular customers, a researcher might spend months at a market, with the traders’ permission, helping out, watching and talking with them.",
      {key:"Field research gives depth. Surveys give breadth. Many good studies use both."}
     ],
     builder:[
      {table:[
        ["Type","What the researcher does","Example from the textbook"],
        ["Participant observation","Joins a group’s routine activities","Barbara Ehrenreich worked low-wage jobs for Nickel and Dimed (2001)"],
        ["Ethnography","Immerses in a whole community’s daily life","Robert and Helen Lynd’s Middletown (1929), on Muncie, Indiana"],
        ["Institutional ethnography","Traces how organizations shape everyday experience","Developed by Dorothy E. Smith"],
        ["Case study","analyzes one case in depth","A single organization, event or person"]
      ]},
      "A key risk is the [[hawthorne-effect|Hawthorne effect]]: people behave differently because they know they’re being observed. It is named after workplace studies at Western Electric’s Hawthorne Works near Chicago in the 1920s and 1930s. Researchers reduce it by staying long enough for people to get used to them.",
      "Field notes are written up systematically, often daily, and later coded for themes.",
      "Field researchers need **access**, often through a trusted contact (sometimes called a gatekeeper), and must build **rapport** so that people act naturally around them. They keep field notes that separate what they saw and heard from their own interpretations, and often combine observation with informal interviews and documents. Leaving the field ethically, without abandoning relationships abruptly, is part of the method too.",
      "Because it involves close relationships, field research also raises particular ethical questions about consent, privacy and how people are portrayed."
     ],
     pro:[
      "Field researchers make choices about their role: from complete observer to full participant, and from overt (people know they’re being studied) to covert. Covert research raises serious ethical problems and is permitted by ethics codes only in rare cases with ethics committee approval (see {{research-ethics}}).",
      "Strengths: rich, detailed data; access to meanings and processes; discovery of things researchers didn’t know to ask about. Limits: small numbers, difficulty generalizing, dependence on the researcher’s interpretation, and the time required. Ethnographers address these through reflexivity (reporting their own position and influence), long-term engagement, triangulation with other data, and checking interpretations with participants.",
      "Ethnography is shared with anthropology and is used worldwide, from studies of factory workers and street vendors to hospitals, schools and online communities. Digital ethnography raises new questions about consent and privacy in spaces that feel public but whose members don’t expect to be studied.",
      "Your textbook also notes that one participant-observation account it describes was later questioned, a reminder to check sources even for vivid fieldwork stories.",
      "Case studies can be chosen strategically: a typical case shows how something usually works; an extreme or unusual case tests the limits of a theory; and a critical case is one where, if a theory fails, it is likely to fail elsewhere too."
     ]
    },
    related:["survey-research","research-ethics","symbolic-interactionism","scientific-method-sociology"],
    read:[{book:"soc", where:"Chapter 2, Section 2.2 “Research Methods”: “Field Research”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Research Methods", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.03%3A_Research_Methods"}], checked:"2026-11"},

   {id:"experiments-sociology", title:"Experiments in sociology", aka:["field experiments","control group","random assignment"], tags:["sociology","research","methods"],
    summary:"Testing cause and effect by changing one variable for an experimental group and comparing it with a control group.",
    levels:{
     starter:[
      "An [[experiment]] tests a hypothesis by changing one thing (the independent variable) and measuring what happens to another (the dependent variable).",
      "People are split into an **experimental group**, who get the change, and a **control group**, who don’t. If the groups were alike to start with, a difference afterwards points to the change as the cause.",
      "Experiments can happen in a laboratory or in real life (field or natural experiments).",
      "Example: a school wants to know whether a mentoring scheme improves attendance. It could randomly offer mentoring to half the students who apply and compare attendance between the two groups.",
      {key:"Experiments are the strongest way to test cause and effect, but many social questions can’t ethically be tested this way."}
     ],
     builder:[
      "**Random assignment** is what makes experiments powerful: putting people into groups by chance makes the groups similar on average in every way, including ways the researcher didn’t measure.",
      {ex:"A charity wants to know whether a reminder text increases attendance at free health checks. It randomly assigns 2,000 people who booked appointments: half get a text the day before, half don’t. If attendance is higher in the text group, the reminder is the most likely cause, because random assignment balanced everything else.", label:"Worked example: a simple field experiment"},
      "**Correspondence (audit) studies** are a widely used field experiment in sociology. Researchers send employers or landlords pairs of applications that are identical except for one detail, such as a name associated with a particular ethnic group, and compare the responses. Studies of this kind have been run in many countries.",
      "Your textbook describes a 1971 US study in which stickers supporting the Black Panther Party were placed on students’ cars, after which the drivers received many traffic tickets.",
      "The control group matters because many things change over time anyway. Without one, you can’t tell whether an improvement came from the change you made or from something else that happened at the same time, such as a new school year or better weather."
     ],
     pro:[
      "Main limits:",
      {list:[
        "**External validity:** results from artificial settings or specific populations may not generalize to real life or other places.",
        "**Ethics:** you can’t randomly assign people to poverty, divorce or discrimination, and deception requires strict safeguards (see {{research-ethics}}).",
        "**Reactivity:** participants who know they’re in a study may behave differently (the Hawthorne effect).",
        "**Mechanisms:** an experiment can show *that* something works without showing *why*."
      ]},
      "Natural experiments offer an alternative: researchers compare groups affected differently by an event or policy for reasons unrelated to the outcome, such as a lottery for school places or a rule change that applies only above an age cut-off.",
      "Well-known experiments from psychology, such as Milgram’s obedience studies (from 1961) and the Stanford Prison Experiment (1971), are cited in your textbook as cases that raised serious ethical concerns; the Stanford study’s validity has also been strongly questioned.",
      "Ethics committees review social experiments closely. Researchers must weigh benefits against risks, avoid withholding something already known to help people, and respect consent. Field experiments that involve people unknowingly, such as employers in correspondence studies, are debated; they are usually justified by minimal harm and the public value of detecting discrimination. Many researchers now pre-register experiments, publicly stating their hypotheses and analysis plans in advance."
     ]
    },
    related:["correlation-causation","scientific-method-sociology","research-ethics"],
    read:[{book:"soc", where:"Chapter 2, Section 2.2 “Research Methods”: “Experiments”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Research Methods", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.03%3A_Research_Methods"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Ethical Concerns", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.04%3A_Ethical_Concerns"}], checked:"2026-11"},

   {id:"secondary-data", title:"Secondary data and content analysis", aka:["secondary analysis","official statistics","content analysis","unobtrusive research"], tags:["sociology","research","methods"],
    summary:"Analyzing data someone else collected, and systematically coding texts, images and media.",
    levels:{
     starter:[
      "[[secondary-data|Secondary data]] is information someone else already collected: censuses, government statistics, international databases, old surveys, archives, organizations’ records.",
      "[[content-analysis|Content analysis]] systematically counts and codes what appears in texts, images or media, such as how often women and men are quoted as experts in news stories.",
      "Both are **nonreactive**: the people involved don’t know they’re being studied, so the research can’t change their behavior.",
      "Example: to see how the age at which people first marry has changed, you don’t need to survey anyone. Census and registration records from past decades already hold the answer. The skill lies in finding trustworthy sources and reading their definitions carefully.",
      {key:"Secondary data lets one person study whole countries and decades. The catch: it was collected for someone else’s purpose."}
     ],
     builder:[
      "The UK Data Service describes secondary analysis as re-analyzing data collected by someone else, often for a different purpose. It lists benefits (access to large datasets one person couldn’t create, low cost, no need to contact participants again) and limits (no insider knowledge of how the data was collected, time needed to learn a dataset, data that may not fit your question, and ethical questions about re-use).",
      "Common sources: national statistics offices, the World Bank’s and UN agencies’ open data, OECD databases, data archives such as the UK Data Service, and international survey programs.",
      "Doing content analysis well means writing clear **coding rules** before counting, testing whether two coders agree (reliability), and checking that the categories capture what you mean (validity).",
      "Before using any figure, check four things: who produced it, when, how the concept was defined, and how the data was collected (a full census, a sample survey or administrative records). National statistics offices publish this information as methodology notes or metadata.",
      "Content analysis can be quantitative (counting how often something appears) or qualitative (interpreting themes, framing and tone). Many studies combine both.",
      "Secondary analysis is often the fastest and cheapest way to start a project: look at what existing data already shows before collecting anything new."
     ],
     pro:[
      "Official statistics reflect the decisions of the organizations that produce them. Recorded crime depends on what is reported and recorded; unemployment figures depend on definitions. Durkheim’s use of official suicide statistics in *Suicide* (1897) was later criticized on exactly these grounds, since how deaths were classified could vary between places.",
      "Comparing countries requires harmonized definitions; international bodies publish metadata explaining how each indicator is defined and collected. Always record the source, year, definition and method of any figure you use.",
      "Digital trace data (social media posts, search trends, mobile data) is a fast-growing form of secondary data. It is huge but often unrepresentative (not everyone uses each platform), its definitions are set by companies, and it raises privacy questions: the ASA Code of Ethics says researchers must not attempt to re-identify individuals in large datasets.",
      "Historical and comparative sociology rely heavily on archives, a reminder that secondary data includes letters, diaries, court records and newspapers, not just numbers.",
      "Administrative data, such as tax, school or health records collected while running services, are increasingly linked and made available to approved researchers in secure settings. They offer huge coverage but raise questions of consent and privacy, and they record only what the administration needed to know."
     ]
    },
    related:["survey-research","research-ethics","measuring-inequality"],
    read:[{book:"soc", where:"Chapter 2, Section 2.2 “Research Methods”: “Secondary Data Analysis”"}],
    sources:[{t:"UK Data Service: Getting started with secondary data analysis", url:"https://ukdataservice.ac.uk/app/uploads/gettingstartedsda2024-04-22.pdf"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Research Methods", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.03%3A_Research_Methods"}], checked:"2026-11"},

   {id:"research-ethics", title:"Research ethics", aka:["informed consent","confidentiality","anonymity","IRB","ethics committee","ASA Code of Ethics"], tags:["sociology","research","ethics"],
    summary:"The principles that protect people who take part in research: consent, confidentiality, avoiding harm and independent review.",
    levels:{
     starter:[
      "Research about people can hurt people, so sociologists follow ethics rules. The core ones:",
      {list:[
        "**[[informed-consent|Informed consent]]:** people agree to take part after being told what it involves, and can stop at any time.",
        "**Avoid harm:** physical, emotional, social, legal or financial.",
        "**Protect identities:** through [[confidentiality]] (the researcher knows but never reveals who said what) or [[anonymity]] (no one, including the researcher, can link answers to a person).",
        "**Honesty:** report results truthfully, including unwelcome ones."
      ]},
      "Ethics isn’t only for professionals. If you interview a friend for a class project, ask first, explain what it’s for, let them skip questions, and keep what they say private.",
      {key:"People who take part in research are doing researchers a favor. Ethics rules make sure they aren’t harmed by it."}
     ],
     builder:[
      "Before collecting data, researchers at universities and many other organizations must get approval from an [[ethics-committee|ethics review]] body: an institutional review board (IRB) in the United States, and research ethics committees or boards in many other countries.",
      "The American Sociological Association’s **Code of Ethics** (current version approved June 2018) sets out general principles (professional competence; integrity; professional and scientific responsibility; respect for people’s rights, dignity and diversity; social responsibility; human rights) and enforceable standards. Its standards say, among other things, that:",
      {list:[
        "Consent is an ongoing process; in long studies participants are reminded of their right to stop.",
        "Deception is allowed only if risk is minimal, the research is valuable, there is no non-deceptive alternative, and an ethics board approves; participants must be debriefed.",
        "Confidential information must be protected, and researchers must tell participants about any legal limits to confidentiality.",
        "Researchers must not try to re-identify individuals in large datasets."
      ]},
      "Your textbook lists the code’s requirements as: objectivity and integrity, respect for privacy and dignity, protection from harm, confidentiality, informed consent, acknowledging collaborators, and disclosing funding.",
      "Researchers also think about **power**. A teacher studying their own students, or a manager surveying their own staff, must make sure people don’t feel pressured to take part or to give particular answers."
     ],
     pro:[
      "Modern rules grew from abuses. The Tuskegee study (1932–1972) withheld treatment from Black men with syphilis; Laud Humphreys’ *Tearoom Trade* (1970) used covert observation and traced participants’ homes; psychology experiments such as Milgram’s caused severe distress. Your textbook also discusses Henrietta Lacks, whose cells were taken and widely used without her consent.",
      "Hard cases remain. Research with groups at risk (undocumented migrants, people who use drugs, children, people in conflict zones) may require extra protections, and in some countries researchers can be legally compelled to reveal data. Studies of online communities blur public and private. Participatory approaches involve communities in designing research, partly to shift power toward those being studied.",
      "Ethics also covers what happens after data collection: secure storage, careful anonymization (removing or changing details that could identify someone, not just names), honest reporting, credit for collaborators and transparency about funding.",
      "Note: your textbook says the ASA code was “established in 1905”. The ASA itself was founded in 1905, at Johns Hopkins University; the current code dates from 2018.",
      "Ethics rules differ between countries and institutions, so researchers working internationally must meet the requirements of every place involved and respect local expectations about consent, such as whether community leaders should be consulted as well as individuals."
     ]
    },
    related:["field-research","experiments-sociology","secondary-data","survey-research"],
    read:[{book:"soc", where:"Chapter 2, Section 2.3 “Ethical Concerns”"}],
    sources:[{t:"American Sociological Association: Code of Ethics (June 2018)", url:"https://www.asanet.org/wp-content/uploads/asa_code_of_ethics-june2018.pdf"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): Ethical Concerns", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/02%3A_Sociological_Research/2.04%3A_Ethical_Concerns"},{t:"American Sociological Association: History of ASA", url:"https://www.asanet.org/about/history-of-asa"}], checked:"2026-11"},

   {id:"c-wright-mills", title:"C. Wright Mills", aka:["Charles Wright Mills","Mills"], tags:["sociology","thinkers"],
    summary:"American sociologist (1916–1962) who coined “the sociological imagination” and described a US “power elite”.",
    levels:{
     starter:[
      "Charles Wright Mills (1916–1962) was an American sociologist, born in Waco, Texas, who taught at Columbia University in New York from 1946.",
      "His big idea, from *The Sociological Imagination* (1959), is that we understand our own lives better when we connect them to the society and history around us. He distinguished [[personal-trouble|personal troubles]] (problems within one person’s life) from [[public-issue|public issues]] (problems rooted in how society is organized).",
      "He also argued that sociologists have a responsibility to address the big problems of their time, not just to observe from a distance.",
      "Mills wrote for a wide audience, not only for other academics, and his books were read well beyond universities. He believed ordinary people could use sociology to understand their own situations.",
      {key:"Mills: see the link between your biography and your society’s history."}
     ],
     builder:[
      {table:[
        ["Work","Year","Focus"],
        ["The New Men of Power","1948","American labor union leaders"],
        ["White Collar","1951","The growing middle class of office workers"],
        ["The Power Elite","1956","A connected elite of business, military and political leaders"],
        ["The Sociological Imagination","1959","What sociology is for, and how to practice it"]
      ]},
      "Mills drew on Max Weber’s distinctions between class, status and power, and helped popularize Weber’s ideas in the United States. *The Power Elite* belongs to the conflict tradition (see {{conflict-theory}}): it argued that a small, interconnected group made decisions with huge consequences for everyone else.",
      "Today, the sociological imagination opens introductory sociology courses worldwide, and “troubles versus issues” is a standard tool for analyzing everything from unemployment to housing to health.",
      "*White Collar* described the growing class of office workers, salespeople and managers in mid-century America, arguing that they had gained security but lost independence and control over their work. *The Power Elite* argued that leaders of large corporations, the military and the federal government moved between these worlds, shared backgrounds and made decisions with little public accountability. Researchers still use his questions to study elites and decision-making in many countries.",
      "Mills’s style was deliberately readable, and his books were reviewed and debated in newspapers and magazines as well as academic journals."
     ],
     pro:[
      "In *The Sociological Imagination* Mills criticized two dominant styles in mid-century American sociology: “grand theory”, his name for abstract system-building of the kind Talcott Parsons produced, and “abstracted empiricism”, narrow statistical research detached from big questions. He called instead for sociology that is historically informed, comparative and focused on significant public problems.",
      "*The Power Elite* was controversial. Pluralist political scientists, notably Robert Dahl, argued that power in the United States was spread across competing groups rather than concentrated in one elite, and challenged Mills to show the elite’s influence in concrete decisions. The debate shaped decades of research on power.",
      "Mills was an outsider in his discipline: combative, politically engaged and critical of both mainstream sociology and Cold War politics. He died in 1962, aged 45. His legacy lies in public sociology, the study of elites and power, and the enduring idea that private experience and public history illuminate each other.",
      "The appendix to *The Sociological Imagination*, “On Intellectual Craftsmanship”, is still widely read as practical advice: keep a file of notes and ideas, connect your own experience to your research, and treat thinking as a craft that improves with practice.",
      "Biographies by Daniel Geary (2009) and Stanley Aronowitz (2012) trace his intellectual development and influence."
     ]
    },
    related:["sociological-imagination","conflict-theory","max-weber"],
    read:[{book:"soc", where:"Chapter 1, Section 1.1 “What Is Sociology?”"}],
    sources:[{t:"Britannica: C. Wright Mills", url:"https://www.britannica.com/biography/C-Wright-Mills"}], checked:"2026-11"},

   {id:"emile-durkheim", title:"Émile Durkheim", aka:["Durkheim","social facts","Suicide"], tags:["sociology","thinkers"],
    summary:"French sociologist (1858–1917) who argued that social facts shape individuals, and showed it with his study of suicide rates.",
    levels:{
     starter:[
      "Émile Durkheim (1858–1917) was a French sociologist, born in Épinal, who did more than anyone to establish sociology as an academic subject in France.",
      "His big idea is that society is real and powerful in its own right. [[social-fact|Social facts]] (laws, morals, customs, beliefs, rituals) exist outside any one person and shape how people think and act.",
      "In *Suicide* (1897) he showed that even this most private act follows social patterns: rates differed steadily between groups, depending on how strongly people were tied into society.",
      "Durkheim believed sociology should be a science with its own subject matter, separate from psychology and philosophy, and he worked hard to win it a place in French universities.",
      {key:"Durkheim: to explain social patterns, look at society, not just at individuals."}
     ],
     builder:[
      {table:[
        ["Work","Year","Key idea"],
        ["The Division of Labor in Society","1893","Mechanical solidarity (based on similarity) gives way to organic solidarity (based on interdependence)"],
        ["The Rules of Sociological Method","1895","Sociology studies social facts, treated as things"],
        ["Suicide","1897","Suicide rates vary with social integration and regulation"],
        ["The Elementary Forms of Religious Life","1912","Religion binds communities through the sacred and shared ritual"]
      ]},
      "Durkheim introduced [[anomie]]: a condition in which norms are weak, absent or conflicting, often during rapid change, leaving people without clear guidance. Anomie is still used to study deviance and social change (see {{theories-of-deviance}}).",
      "He taught at the University of Bordeaux from 1887 and later in Paris, and founded the journal *L’Année sociologique* in 1896. His questions about what holds society together are central to functionalism (see {{functionalism}}).",
      "Durkheim’s approach is often called functionalist, because he asked what each social fact does for society, and positivist, because he used comparative statistics to test explanations. He also cared about education: he trained teachers and argued that schools could build the shared moral commitments a modern, diverse society needs.",
      "Today Durkheim’s ideas appear in studies of social cohesion, community, religion, education, deviance and the effects of rapid social change."
     ],
     pro:[
      "In *Suicide*, Durkheim distinguished types linked to too little or too much integration and regulation: egoistic (weak integration), altruistic (excessive integration), anomic (weak regulation) and, in a brief note, fatalistic (excessive regulation). He reported, for example, higher rates among Protestants than Catholics and among unmarried than married people in the countries he studied.",
      "Critiques:",
      {list:[
        "**Data:** later sociologists argued that official suicide statistics reflect how officials classify deaths, which may itself vary by religion and community.",
        "**Groups and individuals:** inferring individual motives from group rates risks the ecological fallacy.",
        "**Fieldwork:** Britannica notes that critics faulted him for relying on others’ reports, for example about Australian peoples in *The Elementary Forms*, rather than his own fieldwork.",
        "**Conservatism:** his focus on order and integration fed into functionalism, which critics see as neglecting conflict."
      ]},
      "His legacy is immense: the idea of social facts, the use of comparative statistics, and the concepts of solidarity, anomie and the [[sacred]] and [[profane]] remain basic tools across sociology, anthropology and the study of religion.",
      "Durkheim worked during a turbulent period in France. During the Dreyfus affair he campaigned for Dreyfus’s exoneration and publicly defended individual rights. His nephew Marcel Mauss and other students carried his work forward through *L’Année sociologique*, influencing anthropology as well as sociology."
     ]
    },
    related:["founders-of-sociology","functionalism","sociological-imagination","max-weber"],
    read:[{book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology”: “Émile Durkheim”"}],
    sources:[{t:"Britannica: Émile Durkheim", url:"https://www.britannica.com/biography/Emile-Durkheim"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): The History of Sociology", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.03%3A_The_History_of_Sociology"}], checked:"2026-11"},

   {id:"karl-marx", title:"Karl Marx", aka:["Marx","class conflict","historical materialism"], tags:["sociology","thinkers"],
    summary:"German philosopher and economist (1818–1883) whose analysis of class conflict and capitalism shaped conflict theory.",
    levels:{
     starter:[
      "Karl Marx (1818–1883) was a German philosopher, economist and political activist, born in Trier, who spent most of his later life in London. He never called himself a sociologist, but his ideas run through the discipline.",
      "His big idea is that history is shaped by conflict between social classes over who owns and controls the means of production (land, factories, machines). Under capitalism, he argued, the [[bourgeoisie]] (owners) grow rich from the labor of the [[proletariat]] (workers).",
      "Sociologists use his questions, especially “who benefits?”, in {{conflict-theory}}, whether or not they share his political conclusions.",
      "Marx also wrote about how work under capitalism could leave people cut off from what they make and from each other, an idea he called alienation.",
      {key:"Marx: to understand a society, look at how it organizes work and who owns what."}
     ],
     builder:[
      {table:[
        ["Work","Year","Focus"],
        ["The Communist Manifesto (with Friedrich Engels)","1848","Class struggle as the driving force of history; a political call to action"],
        ["Capital, Volume 1","1867","How capitalism produces profit from workers’ labor"]
      ]},
      "Key concepts sociologists still use:",
      {list:[
        "**Historical materialism:** the way a society produces its material needs shapes its institutions, laws and ideas.",
        "**Class:** a group defined by its relationship to the means of production.",
        "**Alienation:** workers become cut off from the products of their work, the work process, each other and their own potential.",
        "**Ideology:** dominant ideas in a society tend to reflect the interests of its dominant class."
      ]},
      "Your textbook notes that the gap between factory owners and workers during the Industrial Revolution shaped Marx’s theory of class conflict.",
      "Marx spent much of his adult life in exile, moving between Germany, France and Belgium before settling in London in 1849, where he studied economic records in the British Museum’s library while writing *Capital*. His collaborator Friedrich Engels, who had described working-class conditions in Manchester, supported him financially and edited later volumes of *Capital* after Marx’s death.",
      "Today his ideas appear in sociology mainly in research on class, work, inequality and globalization, often combined with insights from other traditions."
     ],
     pro:[
      "Marx’s influence on sociology runs through conflict theory, studies of class and inequality (see {{class-caste}}), the sociology of work, and critical theory. Weber developed much of his own work in dialogue with Marx, adding status and power to class and stressing the role of ideas.",
      "Critiques, presented without taking sides:",
      {list:[
        "**Predictions:** he expected revolution to come first in the most industrialized countries and capitalism to collapse; that did not happen as he foresaw, and capitalist economies changed through reforms, welfare states and a growing middle class.",
        "**Economic determinism:** critics argue he gave too much weight to economics and too little to culture, religion, nationalism, gender and race; later Marxist and non-Marxist scholars have addressed these.",
        "**Politics:** twentieth-century states that claimed to follow his ideas were authoritarian. Scholars debate how far those regimes reflected Marx’s own writings."
      ]},
      "Whatever one’s view of his politics, Marx’s questions about power, labor and inequality remain among the most widely used in social science.",
      "Sociologists distinguish between Marx as an analyst of class, labor and capitalism and Marxism as a political movement. Many researchers use Marxian concepts such as class relations or alienation as analytical tools without endorsing any political program, while others reject them in favor of different explanations of inequality."
     ]
    },
    related:["conflict-theory","founders-of-sociology","max-weber"],
    read:[{book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology”: “Karl Marx”"}],
    sources:[{t:"Britannica: Karl Marx", url:"https://www.britannica.com/biography/Karl-Marx"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): The History of Sociology", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.03%3A_The_History_of_Sociology"}], checked:"2026-11"},

   {id:"max-weber", title:"Max Weber", aka:["Weber","verstehen","rationalization","value neutrality"], tags:["sociology","thinkers"],
    summary:"German sociologist (1864–1920) who argued that sociology must understand the meanings behind action, and studied religion, bureaucracy and authority.",
    levels:{
     starter:[
      "Max Weber (1864–1920) was a German sociologist and political economist, born in Erfurt, who died in Munich.",
      "His big idea is that people act on meanings, beliefs and motives, so sociologists must understand action from the actor’s point of view. He called this [[verstehen]], German for deep understanding.",
      "In *The Protestant Ethic and the Spirit of Capitalism* (1904–05) he argued that religious beliefs helped shape the rise of modern capitalism. He also wrote about bureaucracy and argued that researchers should practice [[value-neutrality|value neutrality]].",
      "Weber also studied authority: why people accept being governed by tradition, by a charismatic leader, or by written rules and officials.",
      "His ideas about bureaucracy, religion and authority are still used to study governments, companies and religions today.",
      {key:"Weber: to explain what people do, understand what it means to them."}
     ],
     builder:[
      "Key ideas sociologists still use:",
      {list:[
        "**Verstehen and interpretive sociology:** explaining social action by understanding its meaning.",
        "**Ideal types:** simplified models (such as “bureaucracy”) used to compare real cases.",
        "**Rationalization:** modern life increasingly organized around efficiency, calculation and rules; see {{bureaucracy}}.",
        "**Class, status and party:** inequality has several dimensions that don’t always line up.",
        "**Three types of authority:** traditional, charismatic and rational-legal (see {{power-authority}})."
      ]},
      "His argument in *The Protestant Ethic* was that certain Protestant beliefs encouraged disciplined work, saving and reinvestment, creating a “spirit” that suited capitalism. Your textbook says he founded a sociology department at the University of Munich in 1919. Much of his work, including *Economy and Society*, was published after his death.",
      "Weber argued that modern societies are marked by rationalization: tradition and magic give way to calculation, rules and specialized experts. He called the loss of mystery that comes with this the “disenchantment” of the world. He saw bureaucracy as the most efficient form of large-scale organization but warned that it could become rigid and impersonal.",
      "He also wrote comparative studies of religion in China and India, asking why modern capitalism developed where it did.",
      "Weber’s wife, Marianne Weber, a scholar in her own right, edited and published many of his works after his death."
     ],
     pro:[
      "Weber wrote that rationalized modern life could become a kind of cage; Talcott Parsons’s 1930 English translation of *The Protestant Ethic* rendered this as the famous “iron cage”. Later scholars have debated the translation and its implications; George Ritzer’s McDonaldization argument applies the idea to fast-food-style organization (see {{mcdonaldization}}).",
      "Critiques:",
      {list:[
        "**The Protestant Ethic argument:** historians have argued that capitalist practices existed earlier in Catholic regions such as the Italian city-states, and that other factors (trade, institutions, colonial wealth) mattered more. Weber himself said he was tracing one causal strand, not the whole story.",
        "**Value neutrality:** many sociologists doubt full value freedom is possible; Weber’s own position was subtler, distinguishing the choice of topic (shaped by values) from the conduct of analysis (which should be impartial)."
      ]},
      "Weber’s legacy runs through interpretive sociology, the study of organizations and bureaucracy, the sociology of religion, political sociology and comparative historical research.",
      "Late in life Weber gave two famous lectures, “Science as a Vocation” (delivered 1917) and “Politics as a Vocation” (delivered 1919), on the limits of science in answering questions of value and on the ethics of political leadership. Both are still widely read.",
      "Weber’s methods, especially ideal types and careful historical comparison, remain models for comparative sociology."
     ]
    },
    related:["founders-of-sociology","karl-marx","emile-durkheim","scientific-method-sociology"],
    read:[{book:"soc", where:"Chapter 1, Section 1.2 “The History of Sociology”: “Max Weber”"}],
    sources:[{t:"Britannica: Max Weber", url:"https://www.britannica.com/biography/Max-Weber-German-sociologist"},{t:"OpenStax Introduction to Sociology 3e (LibreTexts mirror): The History of Sociology", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/01%3A_An_Introduction_to_Sociology/1.03%3A_The_History_of_Sociology"}], checked:"2026-11"}
  ],
  terms:[
   {id:"sociology", term:"Sociology", def:"The systematic study of society and social interaction, from small groups to whole societies.", codex:"sociology"},
   {id:"society", term:"Society", def:"A group of people who live in a defined area, interact with one another and share a common culture.", codex:"sociology"},
   {id:"culture", term:"Culture", def:"A group’s shared practices, values and beliefs: its whole way of life.", codex:"sociology"},
   {id:"macro-level", term:"Macro-level", def:"A wide-scale view of large social structures and long-term change, such as economies, states or education systems.", codex:"theoretical-perspectives"},
   {id:"micro-level", term:"Micro-level", def:"A close-up view of specific relationships and face-to-face interaction between individuals or small groups.", codex:"theoretical-perspectives"},
   {id:"sociological-imagination", term:"Sociological imagination", def:"C. Wright Mills’s term for seeing the link between a person’s own experience and the wider society and its history.", codex:"sociological-imagination"},
   {id:"personal-trouble", term:"Personal trouble", def:"In Mills’s terms, a problem within one person’s life and immediate relationships, whose causes lie mainly in that small circle.", codex:"sociological-imagination"},
   {id:"public-issue", term:"Public issue", def:"In Mills’s terms, a problem that affects many people and comes from how society is organized, so individuals can’t solve it alone.", codex:"sociological-imagination"},
   {id:"social-fact", term:"Social fact", def:"Durkheim’s term for laws, morals, values, customs, beliefs and rituals that exist outside individuals and shape how they act.", codex:"emile-durkheim"},
   {id:"positivism", term:"Positivism", def:"The approach, named by Comte, of studying society with the methods of natural science: looking for general patterns and causes in observable evidence.", codex:"founders-of-sociology"},
   {id:"antipositivism", term:"Antipositivism", def:"The view, associated with Weber, that researchers should focus on the subjective meanings people give their actions rather than copying natural science.", codex:"founders-of-sociology"},
   {id:"verstehen", term:"Verstehen", def:"German for understanding in a deep way. Weber’s term for grasping an action’s meaning from the point of view of the people involved.", codex:"max-weber"},
   {id:"quantitative-data", term:"Quantitative data", def:"Information in numerical form that can be counted and analyzed statistically, such as survey answers turned into percentages.", codex:"survey-research"},
   {id:"qualitative-data", term:"Qualitative data", def:"Information in words, observations or images, such as interview answers, field notes or documents.", codex:"field-research"},
   {id:"theory", term:"Theory", def:"A proposed explanation of social interactions or society, tested against evidence.", codex:"theoretical-perspectives"},
   {id:"paradigm", term:"Paradigm", def:"A broad framework of assumptions and questions within a discipline that guides which theories researchers build and how they test them.", codex:"theoretical-perspectives"},
   {id:"structural-functionalism", term:"Structural functionalism", def:"A macro perspective that sees society as a structure of interrelated parts, each contributing to the stability of the whole. Often just called functionalism.", codex:"functionalism"},
   {id:"manifest-function", term:"Manifest function", def:"An intended, recognized consequence of a social pattern, such as a school teaching job skills.", codex:"functionalism"},
   {id:"latent-function", term:"Latent function", def:"An unintended or unrecognized consequence of a social pattern, such as students meeting lifelong friends at school.", codex:"functionalism"},
   {id:"dysfunction", term:"Dysfunction", def:"A social pattern with undesirable consequences for how society works, such as an exam system that pushes many students to drop out.", codex:"functionalism"},
   {id:"conflict-theory", term:"Conflict theory", def:"A macro perspective that sees society as a competition for limited resources, asking who benefits and who pays.", codex:"conflict-theory"},
   {id:"symbolic-interactionism", term:"Symbolic interactionism", def:"A micro perspective that studies how people create, share and act on meanings in everyday interaction.", codex:"symbolic-interactionism"},
   {id:"dramaturgy", term:"Dramaturgy", def:"Goffman’s approach of viewing social life as theater, with a front stage where we manage impressions and a backstage where we relax.", codex:"symbolic-interactionism"},
   {id:"feminist-theory", term:"Feminist theory", def:"A family of perspectives that put gender at the center, studying how societies organize relationships between genders and produce inequality.", codex:"feminist-theory"},
   {id:"intersectionality", term:"Intersectionality", def:"The idea, named by Kimberlé Crenshaw in 1989, that categories such as gender, race, class and migration status combine. Together they shape experience in ways no single category explains.", codex:"feminist-theory"},
   {id:"empirical-evidence", term:"Empirical evidence", def:"Information gathered through observation, measurement or experiment that other people can check.", codex:"scientific-method-sociology"},
   {id:"hypothesis", term:"Hypothesis", def:"A testable statement about how two or more variables are related, which evidence could show to be wrong.", codex:"scientific-method-sociology"},
   {id:"variable", term:"Variable", def:"A characteristic that can differ between people, groups or over time, such as age, income or trust.", codex:"scientific-method-sociology"},
   {id:"independent-variable", term:"Independent variable", def:"The variable presumed to cause a change: the “if” in “if X changes, Y changes”.", codex:"scientific-method-sociology"},
   {id:"dependent-variable", term:"Dependent variable", def:"The variable presumed to change in response: the effect.", codex:"scientific-method-sociology"},
   {id:"operational-definition", term:"Operational definition", def:"A definition of a concept in terms of the concrete steps used to measure it, such as measuring “isolation” as conversations per week.", codex:"scientific-method-sociology"},
   {id:"correlation", term:"Correlation", def:"A relationship in which two variables change together, either in the same direction (positive) or opposite directions (negative).", codex:"correlation-causation"},
   {id:"causation", term:"Causation", def:"A relationship in which a change in one variable actually produces a change in another.", codex:"correlation-causation"},
   {id:"spurious-correlation", term:"Spurious correlation", def:"A correlation between two variables that is really produced by a third variable affecting both.", codex:"correlation-causation"},
   {id:"reliability", term:"Reliability", def:"How consistently a measure gives the same results, so that a repeated study would find the same thing.", codex:"scientific-method-sociology"},
   {id:"validity", term:"Validity", def:"How well a study or measure captures what it was designed to measure.", codex:"scientific-method-sociology"},
   {id:"interpretive-framework", term:"Interpretive framework", def:"A research approach that seeks to understand social worlds from participants’ points of view, often without a hypothesis at the start.", codex:"scientific-method-sociology"},
   {id:"agency", term:"Agency", def:"People’s capacity to act, make choices and change their situation, even though society shapes and limits their options.", codex:"sociological-imagination"},
   {id:"mixed-methods", term:"Mixed methods", def:"Using more than one research method in a study, such as statistics and interviews, so that each covers the other’s weak spots.", codex:"field-research"},
   {id:"value-neutrality", term:"Value neutrality", def:"Weber’s principle of staying impartial, without bias or judgment, when conducting and interpreting research.", codex:"scientific-method-sociology"},
   {id:"population-research", term:"Population (in research)", def:"Everyone a study is about, such as all secondary-school teachers in a country.", codex:"survey-research"},
   {id:"sample", term:"Sample", def:"A manageable number of people chosen from a population to represent it.", codex:"survey-research"},
   {id:"random-sample", term:"Random sample", def:"A sample in which every member of the population has the same chance of being chosen.", codex:"survey-research"},
   {id:"survey", term:"Survey", def:"A method in which people answer questions about their behavior, experiences or opinions, through a questionnaire or interview.", codex:"survey-research"},
   {id:"participant-observation", term:"Participant observation", def:"Field research in which the researcher joins a group’s routine activities to observe them in context.", codex:"field-research"},
   {id:"ethnography", term:"Ethnography", def:"Field research in which the researcher immerses themself in the everyday life of a whole community, often for months or years.", codex:"field-research"},
   {id:"case-study", term:"Case study", def:"An in-depth analysis of a single event, organization, situation or person.", codex:"field-research"},
   {id:"hawthorne-effect", term:"Hawthorne effect", def:"When people change their behavior because they know they are being studied.", codex:"field-research"},
   {id:"experiment", term:"Experiment", def:"A method that tests a hypothesis by changing the independent variable for an experimental group and comparing it with a control group.", codex:"experiments-sociology"},
   {id:"secondary-data", term:"Secondary data", def:"Data collected by someone else, such as censuses, official statistics, earlier surveys or archives, re-analyzed for a new question.", codex:"secondary-data"},
   {id:"content-analysis", term:"Content analysis", def:"Systematically counting and coding what appears in texts, images or media.", codex:"secondary-data"},
   {id:"informed-consent", term:"Informed consent", def:"Agreement to take part in research, given voluntarily after being told what it involves, its risks and the right to stop at any time.", codex:"research-ethics"},
   {id:"confidentiality", term:"Confidentiality", def:"The researcher knows who gave which information but protects it and never reveals it in an identifiable way.", codex:"research-ethics"},
   {id:"anonymity", term:"Anonymity", def:"No one, including the researcher, can link the information to the person who gave it.", codex:"research-ethics"},
   {id:"ethics-committee", term:"Ethics review", def:"Independent checking of a study’s risks and safeguards before it starts. It is done by an institutional review board (IRB) in the US, or a research ethics committee or board elsewhere.", codex:"research-ethics"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"e2u1-q01", lesson:"e2u1-l1", level:1, q:"Which is the best definition of sociology?", options:[
     {t:"The systematic study of society and social interaction", ok:true, why:"That is the textbook definition. Sociology studies how people live together, using careful methods that others can check."},
     {t:"The study of individual minds and emotions", why:"That describes psychology. Sociology focuses on groups, interaction and social structures."},
     {t:"A collection of opinions about how society should be run", why:"Sociology is a research discipline based on evidence, not a set of opinions."},
     {t:"The study of ancient civilizations through their objects", why:"That is closer to archaeology."}
   ]},
   {id:"e2u1-q02", lesson:"e2u1-l1", level:1, q:"What is the difference between a society and a culture?", options:[
     {t:"A society is people who interact; culture is their shared way of life.", ok:true, why:"Society is the people who interact in an area, and their relationships. Culture is their shared practices, values and beliefs."},
     {t:"They mean the same thing: both name a group of people who share one way of life.", why:"They are closely linked but distinct. One society can contain many cultures."},
     {t:"Culture refers only to art, music and literature.", why:"In sociology culture means a group’s whole way of life, not only the arts."},
     {t:"A society is always one country, and a culture is always one religion.", why:"Neither is true. Cultures can cross borders, and societies can contain many religions."}
   ]},
   {id:"e2u1-q03", lesson:"e2u1-l1", level:1, q:"Who introduced the term “the sociological imagination”, and in which book?", options:[
     {t:"C. Wright Mills, in The Sociological Imagination (1959)", ok:true, why:"Mills named the idea in his 1959 book."},
     {t:"Émile Durkheim, in Suicide (1897)", why:"Durkheim showed social patterns in suicide rates, but the term is Mills’s."},
     {t:"Karl Marx, in The Communist Manifesto (1848)", why:"Marx wrote about class conflict; the term came a century later."},
     {t:"Max Weber, in The Protestant Ethic (1904–05)", why:"Weber is known for verstehen, not the sociological imagination."}
   ]},
   {id:"e2u1-q04", lesson:"e2u1-l1", level:2, q:"Which situation is best described as a public issue rather than a personal trouble?", options:[
     {t:"Across a country, many small farmers lose land after trade rules change.", ok:true, why:"Many people are affected at once by a structural cause, the trade rules. That is a public issue."},
     {t:"Lucía loses her phone on a bus.", why:"One event within one person’s life is a personal trouble."},
     {t:"Kenji and his roommate argue for the third time this week about the dishes.", why:"A disagreement in one household, with no wider cause described, is a personal trouble."},
     {t:"Amara catches a cold after walking home in the rain.", why:"A one-off personal event with an individual cause is a personal trouble."}
   ]},
   {id:"e2u1-q05", lesson:"e2u1-l1", level:3, q:"Dmitri says: “Durkheim showed suicide follows social patterns, so I can predict which of my neighbors will take their own life.” What is wrong with his reasoning?", options:[
     {t:"Patterns describe group rates, not what one person will do.", ok:true, why:"Group rates show tendencies. Using them to predict or judge one person is a basic error."},
     {t:"Durkheim actually found suicide has no social patterns.", why:"He found the opposite: rates differed steadily between groups."},
     {t:"Nothing: social patterns let you predict individuals exactly.", why:"Social patterns are probabilities across groups. They never determine one person’s actions."},
     {t:"Durkheim only studied one person in depth.", why:"Durkheim compared statistics for whole populations, not one person."}
   ]},
   {id:"e2u1-q06", lesson:"e2u1-l1", level:2, q:"Which is an example of a micro-level study?", options:[
     {t:"Observing how customers and staff negotiate prices at a market stall", ok:true, why:"Face-to-face interaction in a small setting is micro-level."},
     {t:"Comparing pension systems across 30 countries", why:"Whole national systems are macro-level."},
     {t:"Tracing how a language spread over three centuries", why:"Long-term, society-wide change is macro-level."},
     {t:"Measuring the growth of cities worldwide since 1950", why:"Global urbanization is a macro-level trend."}
   ]},
   {id:"e2u1-q07", lesson:"e2u1-l1", level:3, q:"Ana notices that in her extended family, women who moved to the city in the 1990s mostly trained as nurses. Their brothers became drivers or mechanics. Which response best uses the sociological imagination?", options:[
     {t:"Ask how jobs, training and gender ideas then shaped each sibling’s options.", ok:true, why:"Ask how the job market, training opportunities and ideas about gender at that time shaped the choices open to each sibling. This links individual biographies to the history and structure of their society. It still allows for personal choice."},
     {t:"Conclude that women naturally prefer caring work, and men prefer work with machines.", why:"That assumes a fixed, natural explanation. It does not look at the social forces that shaped the choices."},
     {t:"Assume it’s a coincidence.", why:"A pattern that repeats across a family and across generations needs a social explanation, not luck."},
     {t:"Decide which sibling made the better choice.", why:"That is a value judgment, not an explanation of the pattern."}
   ]},
   {id:"e2u1-q08", lesson:"e2u1-l1", level:2, q:"Someone claims that people mostly marry partners with a similar level of schooling. Which way of checking this is the most systematic?", options:[
     {t:"Compare the schooling of both partners in a large set of marriage records or survey data", ok:true, why:"Right. Systematic means evidence gathered in a planned way that others can check, across many cases, not a few memorable ones."},
     {t:"Ask three married friends what they think", why:"Three friends are a tiny, hand-picked group, and their views are opinions, not records of who married whom."},
     {t:"Decide by which proverb sounds truer, “birds of a feather” or “opposites attract”", why:"Proverbs are common sense, and they contradict each other. Research is needed to decide."},
     {t:"Read one famous couple’s life story", why:"One case, chosen because it is famous, can’t show what is common."}
   ]},
   {id:"e2u1-q09", lesson:"e2u1-l1", level:2, q:"Which job most directly uses the sociological skill of designing surveys and interviews?", options:[
     {t:"A user researcher studying how people use an app", ok:true, why:"Finding out how different people use, say, a public transport app is social research. Planning questions, choosing whom to ask and analyzing answers are core research skills from sociology."},
     {t:"A pilot flying a passenger plane between two cities", why:"Piloting relies on technical flight skills, not survey design."},
     {t:"A chef creating a new menu", why:"Cooking skills are central here, not social research methods."},
     {t:"A plumber repairing a leak", why:"Plumbing is a technical trade that doesn’t center on survey design."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"e2u1-q10", lesson:"e2u1-l2", level:1, q:"Which changes formed the main backdrop to the rise of sociology in 19th-century Europe?", options:[
     {t:"Industrialization, city growth and revolutions", ok:true, why:"Industrialization, urbanization and political revolutions. Factories, fast-growing cities and revolutions changed everyday life. They raised new questions about order and change."},
     {t:"The invention of the internet and social media", why:"Those came more than a century later."},
     {t:"The end of all religious belief in Europe", why:"Religion changed and its authority was challenged, but it didn’t end, and that wasn’t the main backdrop."},
     {t:"A long period of social stability with little change", why:"The opposite: rapid change made understanding society feel urgent."}
   ]},
   {id:"e2u1-q11", lesson:"e2u1-l2", level:1, q:"What is Ibn Khaldun best known for in the history of sociology?", options:[
     {t:"Proposing a science of society based on ʿasabiyyah", ok:true, why:"In his 14th-century Muqaddimah he proposed a science of society built on ʿasabiyyah (social cohesion). He linked group cohesion to the rise and fall of dynasties. He is often seen as a forerunner of sociology."},
     {t:"Inventing positivism in the 1830s", why:"Positivism was named by Comte in the 19th century."},
     {t:"Founding the American Sociological Association in 1905", why:"The ASA was founded in 1905 in the United States, centuries after Ibn Khaldun."},
     {t:"Writing The Philadelphia Negro", why:"That was W. E. B. Du Bois, in 1899."}
   ]},
   {id:"e2u1-q12", lesson:"e2u1-l2", level:1, q:"What did Auguste Comte mean by positivism?", options:[
     {t:"Studying society with the methods of natural science to discover its laws", ok:true, why:"Comte believed society follows laws that observation and science could uncover."},
     {t:"Always looking on the bright side of social problems", why:"Positivism has nothing to do with optimism; it’s about scientific method."},
     {t:"Understanding action only through people’s inner meanings", why:"That is closer to Weber’s verstehen, the interpretive approach."},
     {t:"Rejecting all numbers in research", why:"Positivism relies heavily on observable, often numerical, evidence."}
   ]},
   {id:"e2u1-q13", lesson:"e2u1-l2", level:2, q:"Harriet Martineau is important to sociology because she…", options:[
     {t:"translated Comte and wrote early systematic studies of society", ok:true, why:"She brought Comte to English readers (1853). She also wrote early systematic studies such as Society in America (1837), which analyzed slavery and women’s position in the US."},
     {t:"was the first person ever to use the word sociology, before Comte", why:"Sieyès used it around 1780 and Comte popularized it in 1838."},
     {t:"founded conflict theory", why:"Conflict theory grew mainly from Marx."},
     {t:"invented the survey experiment", why:"That isn’t one of her contributions."}
   ]},
   {id:"e2u1-q14", lesson:"e2u1-l6", level:2, q:"In Suicide (1897), what did Durkheim argue explains differences in suicide rates between groups?", options:[
     {t:"How strongly groups integrate and regulate their members", ok:true, why:"He linked suicide rates to social integration and regulation. This showed a social cause behind an act that seems private."},
     {t:"Differences in the weather between countries", why:"Durkheim looked at explanations like climate and rejected them. He preferred social explanations."},
     {t:"Purely individual psychology, with no social pattern", why:"His point was the opposite: rates followed stable social patterns."},
     {t:"How wealthy each individual was, and nothing else about their lives", why:"Wealth wasn’t his central explanation; integration and regulation were."}
   ]},
   {id:"e2u1-q15", lesson:"e2u1-l6", level:2, q:"Which statement best captures Weber’s idea of verstehen?", options:[
     {t:"Researchers must understand what an action means to those doing it.", ok:true, why:"Verstehen is understanding action from the actor’s point of view."},
     {t:"Researchers should count behaviors and ignore the reasons people give.", why:"That is the opposite of verstehen."},
     {t:"Society is a body whose organs each have a function.", why:"That is Spencer’s organic analogy, part of functionalism."},
     {t:"History is driven only by class conflict.", why:"That is Marx’s view; Weber added the role of beliefs and meanings."}
   ]},
   {id:"e2u1-q16", lesson:"e2u1-l6", level:3, q:"A researcher compares unemployment rates across 50 countries and tests whether they are linked to the share of jobs in manufacturing. What kind of data, and which tradition, does this mainly use?", options:[
     {t:"Quantitative data, in the positivist tradition", ok:true, why:"It compares numbers across many cases to test a general pattern. That is quantitative, positivist research, like Durkheim’s Suicide."},
     {t:"Qualitative data, in the interpretive tradition", why:"Nothing here explores how people understand their situation in their own words. It compares statistics."},
     {t:"Qualitative data, in the positivist tradition", why:"Unemployment rates and job shares are numbers, so the data are quantitative."},
     {t:"No data: it is a theory only", why:"It uses statistics from 50 countries to test a relationship. That is empirical research."}
   ]},
   {id:"e2u1-q17", lesson:"e2u1-l6", level:2, q:"What did W. E. B. Du Bois show in The Philadelphia Negro (1899)?", options:[
     {t:"That problems blamed on character came from discrimination and poverty", ok:true, why:"People often blamed the character of Black residents for their problems. Du Bois showed that the causes were discrimination, poverty and history. His door-to-door study of 1896–97 used evidence to challenge explanations based on character or biology."},
     {t:"That cities have no effect on people’s lives", why:"His study showed how urban conditions and discrimination shaped life chances."},
     {t:"That positivist methods can never be used to study race", why:"He used systematic empirical methods to study race."},
     {t:"That the Industrial Revolution never reached cities in the United States", why:"That’s untrue and not his topic."}
   ]},
   {id:"e2u1-q18", lesson:"e2u1-l6", level:3, q:"Tomás reads a textbook timeline that lists only Comte, Marx, Durkheim and Weber as sociology’s founders. What is the strongest criticism of this list?", options:[
     {t:"It leaves out figures such as Martineau, Du Bois and Ibn Khaldun.", ok:true, why:"These figures were overlooked largely because of gender, race or region. Historians of sociology now recognize that the standard canon excluded important contributors. The reasons were unrelated to the quality of their work."},
     {t:"Marx should be removed from the list because he lived in London.", why:"Where Marx lived is irrelevant to his influence on the discipline."},
     {t:"Weber shouldn’t be included because he used interpretive methods.", why:"Interpretive sociology is a core tradition, and Weber was central to it."},
     {t:"There’s nothing wrong; only European men made contributions.", why:"That ignores well-documented work by women, Black scholars and thinkers outside Europe."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"e2u1-q19", lesson:"e2u1-l3", level:1, q:"What is a latent function?", options:[
     {t:"An unintended or unrecognized consequence of a social pattern", ok:true, why:"Merton used “latent” for results that aren’t planned or noticed, such as friendships made at school."},
     {t:"The official, intended purpose of an institution", why:"That is a manifest function."},
     {t:"A pattern that harms the way society works", why:"That is a dysfunction (though a latent function can sometimes be harmful)."},
     {t:"A hidden conflict between social classes", why:"That describes a conflict-theory idea, not Merton’s term."}
   ]},
   {id:"e2u1-q20", lesson:"e2u1-l3", level:1, q:"Which question is most typical of conflict theory?", options:[
     {t:"Who benefits from this arrangement, and who pays?", ok:true, why:"Conflict theory sees society as a fight over limited resources. It asks whose interests are served."},
     {t:"How does this institution help society stay stable?", why:"That is the functionalist question."},
     {t:"What does this symbol mean to the people using it?", why:"That asks about meanings, like Weber’s verstehen. It doesn’t ask who gains and who pays."},
     {t:"How is the self formed through interaction?", why:"That is a close-up, micro question about everyday life. Conflict theory looks at groups competing for resources."}
   ]},
   {id:"e2u1-q21", lesson:"e2u1-l7", level:2, q:"Mei studies how strangers in a hospital waiting room decide whether to start a conversation, using glances, posture and small talk. Which perspective fits best?", options:[
     {t:"Symbolic interactionism", ok:true, why:"Face-to-face interaction is the core of symbolic interactionism. So are the meanings of glances and gestures."},
     {t:"Structural functionalism", why:"Functionalism looks at how large structures help keep society stable. It does not look at the details of small interactions."},
     {t:"Conflict theory", why:"Nothing in this study focuses on competition for resources or power."},
     {t:"Positivism", why:"Positivism is a research approach. It is not one of the theoretical perspectives, and this study is about meanings."}
   ]},
   {id:"e2u1-q22", lesson:"e2u1-l7", level:2, q:"In Goffman’s dramaturgy, which is an example of “backstage”?", options:[
     {t:"Teachers chatting informally in the staff room between classes", ok:true, why:"Backstage is out of the audience’s view, where people drop their public performance."},
     {t:"A teacher presenting a lesson to a class", why:"Performing for an audience is front stage."},
     {t:"A politician giving a televised speech", why:"That is a very public front-stage performance."},
     {t:"A receptionist greeting visitors", why:"Greeting the public is front stage."}
   ]},
   {id:"e2u1-q23", lesson:"e2u1-l7", level:1, q:"Who introduced the term intersectionality, and when?", options:[
     {t:"Kimberlé Crenshaw, in a 1989 article", ok:true, why:"The American legal scholar first used it in a 1989 article in the University of Chicago Legal Forum."},
     {t:"Karl Marx, in 1848", why:"Marx focused on class; the term came much later."},
     {t:"Erving Goffman, in 1959", why:"Goffman developed dramaturgy, not intersectionality."},
     {t:"Auguste Comte, in 1838", why:"Comte popularized the word sociology, not intersectionality."}
   ]},
   {id:"e2u1-q24", lesson:"e2u1-l7", level:3, q:"A city survey finds that, on average, women feel as safe on night buses as men do, and older riders feel as safe as younger riders. Fatima suspects a problem is still hidden. What analysis would best test her suspicion?", options:[
     {t:"Compare combined groups, such as older women, with other riders.", ok:true, why:"Comparing combined groups is an intersectional analysis. A gap can hide where categories combine, even when each category looks equal on its own."},
     {t:"Look only at the average for all riders.", why:"An overall average would hide even more than the separate comparisons."},
     {t:"Ask one bus driver whether there is a problem.", why:"One person’s opinion can’t test whether a gap exists in the data."},
     {t:"Accept the survey, because averages can’t hide anything.", why:"Averages for single categories can hide gaps at their intersections. That was Crenshaw’s point."}
   ]},
   {id:"e2u1-q25", lesson:"e2u1-l7", level:2, q:"Which critique is most often made of symbolic interactionism?", options:[
     {t:"It tends to neglect large structures and power.", ok:true, why:"It can neglect the large structures and power differences that shape interactions. Its micro focus is both its strength and its main weakness."},
     {t:"It ignores what things mean to people.", why:"Meaning is precisely what it studies."},
     {t:"It tends to explain everything through economic class.", why:"That critique is aimed at some versions of conflict theory."},
     {t:"It assumes society is always stable and harmonious.", why:"That critique is aimed at functionalism."}
   ]},
   {id:"e2u1-q26", lesson:"e2u1-l3", level:3, q:"A city introduces a congestion charge for driving into the center. Which statement correctly applies a perspective?", options:[
     {t:"A conflict theorist asks if poorer drivers pay a bigger share of their income.", ok:true, why:"Lower-income drivers may have fewer alternatives. Asking who bears the costs and who gains is the conflict perspective applied correctly."},
     {t:"A conflict theorist asks only how the charge helps traffic flow smoothly.", why:"How one part helps the whole system run is a functionalist question. Conflict theory asks who gains and who pays."},
     {t:"A functionalist asks only what the charge means emotionally to individual drivers.", why:"Personal meanings are closer to Weber’s verstehen (Lesson 3). A functionalist would ask how the charge affects the city as a system, such as traffic flow and public transport."},
     {t:"Neither lens can say anything about transport.", why:"Both can. Functionalism asks what transport does for the city as a whole; conflict theory asks who gains and who pays."}
   ]},
   {id:"e2u1-q27", lesson:"e2u1-l7", level:2, q:"Why do sociologists often use several theoretical perspectives together?", options:[
     {t:"Each asks different questions, so together they give a fuller picture.", ok:true, why:"Each perspective notices different things. Like different maps of one city, each perspective shows something the others leave out."},
     {t:"Because all the perspectives are wrong.", why:"They aren’t wrong; each is partial, which is why combining them helps."},
     {t:"Because the perspectives always agree, so using more makes a study longer.", why:"They often disagree. Their different questions are what make combining them useful."},
     {t:"Because a study must use exactly five perspectives.", why:"There’s no such rule. Researchers choose what fits the question."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"e2u1-q28", lesson:"e2u1-l4", level:1, q:"Juma has chosen his research question and read what earlier studies found. In the textbook’s six steps, what does he do next?", options:[
     {t:"Form a hypothesis", ok:true, why:"The steps are: ask a question, review the literature, form a hypothesis, design and carry out a study, draw conclusions, report results. Juma has done the first two."},
     {t:"Report his results", why:"That is the sixth and final step. He has no results yet."},
     {t:"Draw conclusions", why:"That is the fifth step, after collecting data."},
     {t:"Ask a research question", why:"He has already done that. It is the first step."}
   ]},
   {id:"e2u1-q29", lesson:"e2u1-l4", level:2, q:"In the hypothesis “Workers who can work from home some days report higher job satisfaction”, what is the dependent variable?", options:[
     {t:"Job satisfaction", ok:true, why:"Job satisfaction is the presumed effect that changes in response to working from home."},
     {t:"Working from home some days", why:"That is the independent variable, the presumed cause."},
     {t:"The number of workers in the study", why:"That is the sample size, not a variable in the hypothesis."},
     {t:"The company’s location", why:"Location isn’t mentioned in the hypothesis."}
   ]},
   {id:"e2u1-q30", lesson:"e2u1-l4", level:1, q:"What is an operational definition?", options:[
     {t:"A definition stating exactly how a concept will be measured", ok:true, why:"It defines a concept by the concrete steps used to measure it. For example, it measures “isolation” as the number of conversations in the past week."},
     {t:"The dictionary meaning of a word, as used in everyday speech", why:"A dictionary meaning doesn’t say how to measure the concept."},
     {t:"A definition used only by surgeons", why:"In research, “operational” means how a concept is put into practice as a measure."},
     {t:"A summary of a study’s results", why:"Results come after measurement. An operational definition is set before."}
   ]},
   {id:"e2u1-q31", lesson:"e2u1-l8", level:3, q:"A study finds that cities with more public libraries have lower crime rates. Which headline reports this most accurately?", options:[
     {t:"“Cities with more libraries have lower crime rates, study finds”", ok:true, why:"Right. It reports the correlation without claiming cause. City wealth or public spending could explain both."},
     {t:"“Libraries cut crime”", why:"That claims cause. A correlation alone can’t show that libraries cause lower crime."},
     {t:"“Build libraries to stop crime, study proves”", why:"One correlational study can’t prove cause, and “proves” overstates any single study."},
     {t:"“Crime keeps people away from libraries”", why:"That claims cause in the other direction. The study found only that the two are linked."}
   ]},
   {id:"e2u1-q32", lesson:"e2u1-l4", level:2, q:"A bathroom scale always shows a weight exactly 2 kg too high. Its readings are…", options:[
     {t:"reliable but not valid", ok:true, why:"It’s consistent (reliable) but consistently wrong (not valid)."},
     {t:"valid but not reliable", why:"An instrument that’s always wrong in the same way is consistent, so it is reliable; it’s the accuracy (validity) that fails."},
     {t:"both reliable and valid", why:"It doesn’t measure the true weight, so it isn’t valid."},
     {t:"neither reliable nor valid", why:"It gives the same reading every time, so it is reliable."}
   ]},
   {id:"e2u1-q33", lesson:"e2u1-l4", level:3, q:"Priya measures how religious people are in her country by counting attendance at weekly services. Several faith communities there don’t hold weekly gatherings. What is the main problem?", options:[
     {t:"Validity: it misses traditions that don’t hold weekly services.", ok:true, why:"The measure counts too few religious people in traditions that don’t center on weekly services. The operational definition doesn’t capture the concept equally for everyone. So it doesn’t measure what it claims to."},
     {t:"Reliability: people won’t remember how many services they attended.", why:"Recall could be an issue, but the central problem is that the measure misses whole ways of being religious."},
     {t:"There’s no problem, because attendance can be counted precisely.", why:"Being countable doesn’t make a measure valid."},
     {t:"Her hypothesis has no dependent variable.", why:"The problem isn’t the hypothesis. It is that the measure misses whole ways of being religious."}
   ]},
   {id:"e2u1-q34", lesson:"e2u1-l6", level:1, q:"What does the interpretive framework in sociological research aim to do?", options:[
     {t:"Understand social worlds from the point of view of the participants", ok:true, why:"It seeks in-depth understanding of how people experience and interpret their situations."},
     {t:"Test a fixed hypothesis using only statistics", why:"That describes a positivist, hypothesis-testing approach."},
     {t:"Avoid talking to participants", why:"The interpretive framework relies on close contact with participants."},
     {t:"Prove that one theoretical perspective is correct", why:"It aims at understanding, not at proving a perspective right."}
   ]},
   {id:"e2u1-q35", lesson:"e2u1-l10", level:2, q:"Which action best follows Weber’s principle of value neutrality?", options:[
     {t:"Reporting all findings, even those against the researcher’s own views", ok:true, why:"Value neutrality means not letting personal values bend what is collected or reported."},
     {t:"Leaving out results the researcher finds politically uncomfortable", why:"That is exactly what value neutrality forbids."},
     {t:"Choosing only participants who share the researcher’s opinions", why:"That would bias the study."},
     {t:"Changing the hypothesis after seeing the data so it always looks confirmed", why:"That undermines honest testing."}
   ]},
   {id:"e2u1-q36", lesson:"e2u1-l8", level:3, q:"A study finds that people who volunteer report higher happiness. Kenji concludes, “Volunteering makes people happy.” Which alternative explanation shows a problem of time order?", options:[
     {t:"Happier people may be more likely to start volunteering in the first place.", ok:true, why:"This is reverse causation: without knowing which came first, the direction of cause is unclear."},
     {t:"The study may have measured happiness with a standard scale.", why:"Using a standard scale is good practice, not a time-order problem."},
     {t:"Volunteering and happiness are both variables.", why:"That’s true but doesn’t challenge the causal claim."},
     {t:"Some volunteers are older than others.", why:"Age differences alone don’t address which came first, volunteering or happiness."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"e2u1-q37", lesson:"e2u1-l5", level:1, q:"In a random sample, …", options:[
     {t:"every member of the population has the same chance of being chosen", ok:true, why:"Equal chance of selection is what makes a sample random and lets it mirror the population."},
     {t:"the researcher chooses whichever people are easiest to reach on the day", why:"That is a convenience sample, which can be biased."},
     {t:"people volunteer by answering an online poll", why:"Self-selected samples aren’t random."},
     {t:"everyone in the population takes part", why:"That would be a census, not a sample."}
   ]},
   {id:"e2u1-q38", lesson:"e2u1-l5", level:2, q:"“Do you agree that the new road has made the neighborhood dangerous and noisy?” What are the two main problems with this survey question?", options:[
     {t:"It is leading and double-barreled.", ok:true, why:"“Do you agree that…” pushes toward yes, and “dangerous and noisy” asks about two things at once."},
     {t:"It is too short and uses no jargon.", why:"Short, jargon-free questions are good. The problems are the leading wording and the double question."},
     {t:"It is open-ended and anonymous.", why:"It’s actually a closed question, and anonymity isn’t a wording problem."},
     {t:"It has no problems.", why:"It both pushes toward an answer and combines two separate issues."}
   ]},
   {id:"e2u1-q39", lesson:"e2u1-l9", level:2, q:"Oluwaseun wants to understand how street vendors decide where to set up each morning and what their pitches mean to them. Which method fits best?", options:[
     {t:"Field research, observing and talking with vendors", ok:true, why:"Field research, such as participant observation and conversations, suits this. Decisions and meanings in a real setting are best studied in the field."},
     {t:"A laboratory experiment", why:"A lab can’t reproduce the street setting, and the question isn’t about cause and effect."},
     {t:"Analysis of national census tables", why:"Census data can’t show how vendors make daily decisions or what pitches mean to them."},
     {t:"A large online poll of the general public about street markets", why:"The general public isn’t the group being studied, and a poll can’t capture these meanings well."}
   ]},
   {id:"e2u1-q40", lesson:"e2u1-l9", level:1, q:"What is the Hawthorne effect?", options:[
     {t:"People changing their behavior because they know they are being studied", ok:true, why:"Named after workplace studies at the Hawthorne Works near Chicago in the 1920s and 1930s."},
     {t:"A correlation caused by a hidden third variable", why:"That is a spurious correlation."},
     {t:"A survey question that asks two things at once", why:"That is a double-barreled question."},
     {t:"The rise of sociology in the industrial era", why:"That is unrelated to the Hawthorne effect."}
   ]},
   {id:"e2u1-q41", lesson:"e2u1-l9", level:2, q:"What is the key feature of an experiment that lets it test cause and effect?", options:[
     {t:"Random assignment to experimental and control groups", ok:true, why:"Random assignment makes the groups alike on average. So any difference in outcome can be credited to the independent variable."},
     {t:"Asking participants what they think caused their behavior", why:"People’s own explanations can be useful, but they don’t isolate cause."},
     {t:"Studying a single case in great depth", why:"That is a case study, which can’t isolate cause in the same way."},
     {t:"Using data someone else collected", why:"That is secondary data analysis."}
   ]},
   {id:"e2u1-q42", lesson:"e2u1-l10", level:3, q:"Hana interviews people about their experiences of debt. She knows who each person is, but in her report she uses invented names and removes details like exact job titles. Which principle is she following?", options:[
     {t:"Confidentiality", ok:true, why:"She knows identities but protects them in what she publishes. (Anonymity would mean even she couldn’t link answers to people.)"},
     {t:"Anonymity", why:"Anonymity means the researcher can’t link answers to individuals. Hana can, so this is confidentiality."},
     {t:"Deception", why:"She isn’t misleading participants about the study; she’s protecting them."},
     {t:"Value neutrality", why:"Value neutrality is about impartial analysis, not protecting identities."}
   ]},
   {id:"e2u1-q43", lesson:"e2u1-l10", level:3, q:"A student plans to join an online support group for people with a health condition. The student will pretend to be a member and quote posts in a class project without telling anyone. What is the best advice?", options:[
     {t:"Don’t do it: it deceives members and lacks their consent.", ok:true, why:"Quotes could also identify vulnerable people, and any such study would need ethics review. Covert research with vulnerable people raises serious risks of harm. Ethics codes allow deception only rarely, with review and debriefing."},
     {t:"It’s fine because the posts are online.", why:"Being online doesn’t make posts free to use. Members may reasonably expect privacy, and quotes can be traced."},
     {t:"It’s fine as long as the student changes the group’s name.", why:"Changing one name doesn’t address deception, consent or traceable quotes."},
     {t:"It’s fine because class projects don’t involve real people.", why:"The posts come from real people who could be harmed."}
   ]},
   {id:"e2u1-q44", lesson:"e2u1-l9", level:2, q:"Bongani wants to compare the average age at first marriage in 40 countries over the past 30 years. He has no money for travel. Which method fits best?", options:[
     {t:"Secondary data analysis of national and UN statistics", ok:true, why:"Right. Existing official statistics cover many countries and years. Collecting this himself would be impossible."},
     {t:"An ethnography in each of the 40 countries", why:"Ethnography takes months in one place. It can’t cover 40 countries and 30 years, and he can’t travel."},
     {t:"An experiment that assigns people to marry at different ages", why:"That would be impossible and unethical."},
     {t:"In-depth interviews with ten married friends", why:"Ten friends can’t show national averages across 40 countries."}
   ]},
   {id:"e2u1-q45", lesson:"e2u1-l10", level:1, q:"What must happen for consent to research to count as informed consent?", options:[
     {t:"The person agrees freely after learning about the study and its risks.", ok:true, why:"They must also know they can stop at any time. Consent must be both informed and voluntary, and it continues throughout the study."},
     {t:"The person signs a form, even if they weren’t told what the study is about.", why:"A signature without information isn’t informed consent."},
     {t:"The researcher decides the person would probably agree.", why:"Consent must come from the person, not be assumed."},
     {t:"The person’s employer agrees on their behalf.", why:"An employer can’t consent for an adult employee."}
   ]},
   /* ---- Added in the December 2026 redo ---- */
   {id:"e2u1-q46", lesson:"e2u1-l2", level:2, q:"A farm is owned by a company. Seasonal workers own no land or machines and are paid by the day. Which Marxist terms fit?", options:[
     {t:"The company is the bourgeoisie; the workers are the proletariat.", ok:true, why:"Right. The company owns the means of production (land and machines). The workers sell their labor for a wage."},
     {t:"The workers are the bourgeoisie, because they do the farming.", why:"Doing the work doesn’t make someone an owner. The workers are the proletariat."},
     {t:"Both are the proletariat, because both depend on the harvest.", why:"Marx divided classes by ownership of the means of production, not by who depends on what."},
     {t:"Marx’s terms can’t apply, because the workers are seasonal.", why:"Seasonal or not, the workers own no means of production and sell their labor."}
   ]},
   {id:"e2u1-q47", lesson:"e2u1-l2", level:2, q:"Which part of Herbert Spencer’s thinking does sociology reject today?", options:[
     {t:"Social Darwinism, the claim that poor people were “less fit”", ok:true, why:"Sociology rejects the idea that the poor or colonized were “less fit” and shouldn’t be helped. Evidence shows poverty and power come from history and social arrangements, and the idea was used to defend cruelty."},
     {t:"The idea that a society has connected parts, like the organs of a body", why:"That idea survived in functionalism, which is still used."},
     {t:"The idea that societies change over time", why:"Sociologists agree that societies change. What they reject is the claim that the poor are naturally “unfit”."},
     {t:"Writing a book called The Study of Sociology", why:"Writing about sociology isn’t an idea to reject. The rejected idea is social Darwinism."}
   ]},
   {id:"e2u1-q48", lesson:"e2u1-l3", level:1, q:"How is a paradigm different from a single theory?", options:[
     {t:"A paradigm is a broad framework of questions; a theory is one testable explanation.", ok:true, why:"Right. A paradigm is a broad set of questions and assumptions. A theory is one explanation, tested against evidence. A paradigm, such as functionalism, guides which theories researchers build and test."},
     {t:"A paradigm has already been proven true by evidence, while a theory is still only a guess.", why:"Neither is simply true or a guess. A theory is tested against evidence, and a paradigm is a way of asking questions."},
     {t:"They mean exactly the same thing.", why:"A paradigm is broader. Many theories can fit inside one paradigm."},
     {t:"A paradigm is a research method, such as a survey.", why:"A survey is a method for collecting data. A paradigm is a framework of questions and assumptions."}
   ]},
   {id:"e2u1-q49", lesson:"e2u1-l3", level:2, q:"Which critique is most often made of conflict theory?", options:[
     {t:"It can overlook the cooperation and shared values that also hold society together.", ok:true, why:"Right. By focusing on competition, it can miss the stability and cooperation that are also real."},
     {t:"It ignores inequality between groups.", why:"Inequality is exactly what conflict theory studies."},
     {t:"It only studies small face-to-face interactions.", why:"Conflict theory is a macro perspective (Lesson 1). It looks at whole groups and large structures."},
     {t:"It assumes every social pattern helps society stay stable.", why:"That is the usual critique of functionalism."}
   ]},
   {id:"e2u1-q50", lesson:"e2u1-l3", level:2, q:"A country makes university entrance depend on a single exam. Many students who fail it leave education with no qualification at all. In Merton’s terms, this effect is a…", options:[
     {t:"dysfunction", ok:true, why:"Right. It is a harmful effect on how society works: many young people are left without qualifications."},
     {t:"manifest function", why:"A manifest function is the intended purpose, such as choosing students for university. Pushing students out of education isn’t the aim."},
     {t:"latent function", why:"A latent function is an unintended result, usually neutral or helpful. Merton called harmful effects dysfunctions."},
     {t:"social fact", why:"The exam rule could be a social fact, but Merton’s terms describe its consequences, and this one is harmful."}
   ]},
   {id:"e2u1-q51", lesson:"e2u1-l4", level:2, q:"Which statement is a testable hypothesis?", options:[
     {t:"Long-time residents of a street know more neighbors by name than newer residents.", ok:true, why:"Right. It relates two measurable variables (years on the street and neighbors known by name), and evidence could show it is wrong."},
     {t:"Neighborhoods should be friendlier.", why:"That is a value judgment. No evidence could show it is true or false."},
     {t:"Some people are friendly and some are not.", why:"This can’t be shown wrong, and it doesn’t relate two variables."},
     {t:"Community matters more to a good life than money, a career or anything else a person can have.", why:"That is an opinion about values, not a testable statement about variables."}
   ]},
   {id:"e2u1-q52", lesson:"e2u1-l8", level:2, q:"District A had 18 road accidents and 60,000 residents. District B had 40 road accidents and 200,000 residents. Which statement is correct?", options:[
     {t:"A’s rate is 30 per 100,000 and B’s is 20, so A’s risk is higher.", ok:true, why:"Right. 18 ÷ 60,000 × 100,000 = 30, and 40 ÷ 200,000 × 100,000 = 20. B has more accidents, but A has the higher rate."},
     {t:"B has the higher risk, because it had more than twice as many accidents as A.", why:"That compares counts. B is much bigger, so divide by population first."},
     {t:"Both rates are the same, because both districts had accidents.", why:"The rates are 30 and 20 per 100,000, so they differ."},
     {t:"A’s rate is 3 per 100,000 and B’s is 2.", why:"Those are the rates per 10,000. Per 100,000 they are ten times bigger: 30 and 20."}
   ]},
   {id:"e2u1-q53", lesson:"e2u1-l8", level:1, q:"Across many towns, the more hours people spend commuting, the fewer hours they spend on hobbies. What kind of correlation is this?", options:[
     {t:"Negative: one goes up as the other goes down", ok:true, why:"Right. Commuting hours and hobby hours move in opposite directions."},
     {t:"Positive: both go up together", why:"In a positive correlation both rise together. Here one rises while the other falls."},
     {t:"Spurious: it must be caused by a third variable", why:"A correlation may or may not be spurious. The question asks about its direction, which is negative."},
     {t:"No correlation, because the two never change", why:"They do change, in opposite directions. That is a correlation."}
   ]},
   {id:"e2u1-q54", lesson:"e2u1-l8", level:3, q:"A report says: “Our online poll of 5,000 readers proves that everyone everywhere prefers working from home.” Which two problems does this claim have?", options:[
     {t:"A self-selected sample, and overgeneralization", ok:true, why:"Right. Readers who chose to answer may not represent anyone else, and one poll can’t prove anything about “everyone everywhere”."},
     {t:"Too small a sample, and a spurious correlation", why:"5,000 is not small, and the claim isn’t about two variables moving together. The problems are who answered and how far the claim reaches."},
     {t:"Low reliability, and a double-barreled question", why:"Nothing here shows inconsistent measurement or a question that asks two things."},
     {t:"No problems, because 5,000 answers is a lot", why:"How people are chosen matters more than how many, and “everyone everywhere” goes far beyond the data."}
   ]},
   {id:"e2u1-q55", lesson:"e2u1-l8", level:3, q:"In one country, towns with more hospitals also have more deaths each year. Which explanation is most likely?", options:[
     {t:"Town size: bigger towns have both more hospitals and more deaths.", ok:true, why:"Right. Population size is a third variable that drives both counts. Comparing death rates, not counts, would remove most of this effect."},
     {t:"Hospitals cause the deaths, so towns with more of them are less safe.", why:"That reads a correlation as cause and ignores the obvious third variable: how many people live there."},
     {t:"Deaths cause hospitals to be built.", why:"That reverses the direction, but it still ignores the third variable: town size."},
     {t:"It is pure coincidence.", why:"The link has a clear explanation. Bigger towns have more of almost everything."}
   ]},
   {id:"e2u1-q56", lesson:"e2u1-l5", level:2, q:"A university invites 2,000 randomly chosen students to a survey. 500 complete it. What is the response rate, and why does it matter?", options:[
     {t:"25%; the students who replied may differ from those who didn’t, so results could be biased.", ok:true, why:"Right. 500 ÷ 2,000 × 100 = 25%. Non-response can bias even a random sample."},
     {t:"4%; too low to use at all.", why:"4 is 2,000 ÷ 500. The response rate is completed ÷ invited × 100 = 25%."},
     {t:"25%; but the sample was random, so non-response doesn’t matter.", why:"A random sample can still be biased if the people who don’t reply differ from those who do."},
     {t:"75%; most students replied.", why:"75% is the share who did not reply. The response rate is 25%."}
   ]},
   {id:"e2u1-q57", lesson:"e2u1-l5", level:2, q:"A researcher studying shopping habits stands outside one supermarket on weekday mornings and asks whoever walks past. What kind of sample is this?", options:[
     {t:"A convenience sample, which may miss whole groups", ok:true, why:"Right. People who shop elsewhere, online, or at other times are missed. Being easy to reach isn’t the same as being representative."},
     {t:"A random sample, because the passers-by weren’t chosen in advance", why:"Random means every member of the population had the same chance. Many shoppers had no chance of passing that door."},
     {t:"A self-selected sample, because people chose to walk past", why:"In a self-selected sample, people choose to take part, as in a website poll. Here the researcher simply asks whoever is easy to reach."},
     {t:"A good sample, as long as enough people are asked", why:"Size doesn’t fix who is missing. People who shop elsewhere, online or at other times had no chance to be asked."}
   ]},
   {id:"e2u1-q58", lesson:"e2u1-l5", level:2, q:"What is the main problem with the survey question “How many hours a week do you spend helping your children with homework?”", options:[
     {t:"It assumes everyone has school-age children.", ok:true, why:"Right. Add a filter question first (“Do you have children at school?”), and ask the hours question only of people who say yes."},
     {t:"It is double-barreled.", why:"It asks about one thing: hours of homework help."},
     {t:"It uses loaded, emotional words.", why:"The wording is neutral. The problem is the assumption."},
     {t:"It is an open question.", why:"It asks for a number, and open questions aren’t a problem anyway."}
   ]},
   {id:"e2u1-q59", lesson:"e2u1-l5", level:1, q:"A study is about all nurses in one country. The researchers survey 800 of them. Which statement is correct?", options:[
     {t:"All nurses in the country are the population; the 800 are the sample.", ok:true, why:"Right. The population is everyone the study is about; the sample is the group actually asked."},
     {t:"The 800 are the population; all nurses are the sample.", why:"That is reversed. The sample is the smaller group drawn from the population."},
     {t:"The 800 are a census.", why:"A census includes everyone in the population, not 800 of them."},
     {t:"There is no population here, because only 800 of the nurses were actually asked.", why:"The population is defined by the study’s topic, whether or not everyone is asked."}
   ]},
   {id:"e2u1-q60", lesson:"e2u1-l9", level:2, q:"Why is content analysis of old school textbooks called nonreactive?", options:[
     {t:"The textbooks can’t change because someone is studying them.", ok:true, why:"Right. The material already exists, so studying it can’t change what it says. There is no Hawthorne effect."},
     {t:"The researcher never reacts to what the books say.", why:"Researchers do interpret what they read. Nonreactive is about the data, which can’t change in response to being studied."},
     {t:"It never gives any results.", why:"Content analysis gives counts and patterns. Nonreactive describes the data, not the results."},
     {t:"It is always more accurate than any survey.", why:"It has its own weak spots: the books were written for another purpose."}
   ]},
   {id:"e2u1-q61", lesson:"e2u1-l9", level:2, q:"A researcher studies a town’s water shortage with a survey, interviews and city records, and checks whether all three tell the same story. What is this called?", options:[
     {t:"Triangulation", ok:true, why:"Right. Checking one source against others covers each method’s weak spots. If they agree, the finding is stronger."},
     {t:"The Hawthorne effect", why:"That is people changing their behavior because they are studied."},
     {t:"Random assignment", why:"That is how people are put into groups in an experiment."},
     {t:"Operational definition", why:"That is how one idea is measured, not how sources are compared."}
   ]},
   {id:"e2u1-q62", lesson:"e2u1-l10", level:2, q:"An approved study told participants it was about “memory” when it was really about how people judge strangers. What must happen at the end?", options:[
     {t:"A debriefing that explains the study’s true purpose", ok:true, why:"Right. When any part of a study was hidden, participants must be told the truth afterwards, and can usually ask for their data to be removed."},
     {t:"Nothing, because the study was approved", why:"Approval for deception always comes with a duty to debrief."},
     {t:"Publishing participants’ names so they get credit", why:"That would break confidentiality."},
     {t:"Repeating the study with the same people", why:"That doesn’t correct the deception. A debriefing does."}
   ]},
   {id:"e2u1-q63", lesson:"e2u1-l10", level:2, q:"A study of a sugary drink is paid for by the company that makes it. Which practice best supports honest research?", options:[
     {t:"State the funder in the report, and publish the methods so others can check them", ok:true, why:"Right. Disclosing funding and methods lets readers judge the study and lets other researchers repeat it."},
     {t:"Hide the funder, so readers aren’t distracted", why:"Ethics codes require disclosure of funding. Hiding it damages trust."},
     {t:"Report only the results the company likes", why:"Value neutrality means reporting all important findings, including unwelcome ones."},
     {t:"Let the company write the conclusions", why:"The researchers must draw their own conclusions from the data."}
   ]}
  ]
});

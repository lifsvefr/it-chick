/* International Studies · Unit 1 (e4u1) · Global political history since 1900 */
ICA.addUnit({
  id:"e4u1", track:"e4", n:1, title:"Global political history since 1900", icon:"🕰️",
  blurb:"The history that every international studies seminar takes for granted, told from many regions. You will start with the world of empires around 1900 and the two world wars, with the failed peace between them. Then come the Cold War in Europe and Asia, decolonization and the Third World project, and the world since 1991, up to the debates of December 2026.",
  goals:[
    "Describe the world of empires around 1900, and explain how unequal treaties and the “standard of civilization” ranked states",
    "Explain the First World War, the Paris peace, the League of Nations and the slide into the Second World War, in Europe and in the Asia-Pacific",
    "Analyze the Cold War as a global conflict: blocs, nuclear weapons and arms control, the wars in Korea and Vietnam, détente and its end",
    "Compare paths to independence, and explain Bandung, non-alignment and the New International Economic Order",
    "Describe the main events since 1991 and the debate about the liberal international order, dated and attributed, without taking sides",
    "Report disputed numbers as sourced ranges, name who holds each view, and calculate simple shares and changes from real figures"
  ],
  read:[
    {book:"owh2", where:"Chapters 9 “Expansion in the Industrial Age”, 11 “The War to End All Wars”, 12 “The Interwar Period”, 13 “The Causes and Consequences of World War II”, 14 “Cold War Conflicts” and 15 “The Contemporary World and Ongoing Challenges”", note:"A clear, global textbook story. Read the matching sections after each lesson for more detail and primary sources; the lessons add the scholars’ debates. The reading is extra: it isn’t counted in a lesson’s time estimate."},
    {book:"eir", where:"Chapter 1 “The Making of the Modern World” (Erik Ringmar)", note:"A short overview of how the European state system spread and changed. It assumes some background, so read it after Lesson 2."}
  ],
  lessons:[
  /* ===================== LESSON 1 · A world of empires, around 1900 ===================== */
  {id:"e4u1-l1", title:"A world of empires, around 1900", minutes:85,
   hook:{q:"By 1914, how many African states were still free of European colonial rule?", options:["None","Two","About ten","About twenty"], answer:1, reveal:"**Two: Ethiopia and Liberia.** Ethiopia had defeated an Italian invasion at Adwa in 1896. Liberia had been independent since 1847; free and formerly enslaved Black Americans had settled it from the 1820s. Almost everywhere else, European powers had claimed the land in about thirty years. This lesson looks at the world of empires that every 20th-century story starts from, and at the reasons historians give for it."},
   goals:[
     "Describe who ruled which parts of the world around 1900",
     "Tell formal rule (colonies) from informal empire, with examples",
     "Explain how industry and new tools helped a few states conquer large territories",
     "Compare four kinds of explanation for the “new imperialism”, and use two of them on one case"
   ],
   learn:[
    {h:"A map in a few colors", body:[
      {lead:"Imagine a world map colored by who rules each place. In 1900 a handful of colors cover most of it."},
      "Around 1900 most of the world’s people lived inside an [[empire]]: one center ruling many different peoples and lands, usually unequally. The British Empire, the largest, stretched from Canada to India, Australia, New Zealand and much of Africa. France held most of West and North Africa and Indochina (today’s Vietnam, Laos and Cambodia). The Netherlands ruled the islands that are now Indonesia, and Portugal held Angola and Mozambique. King Leopold II of Belgium personally owned the Congo Free State.",
      "Some empires were joined together on land. The Russian, Austro-Hungarian, Ottoman and Qing (Chinese) empires each ruled many peoples in one connected territory.",
      "Newcomers had joined. Germany and Italy had colonies in Africa, and Germany also in the Pacific. In 1898 the United States took the Philippines and Puerto Rico from Spain and annexed Hawaii. Japan had taken Taiwan in 1895.",
      {key:"In 1900 a few industrial states ruled most of the world’s land and people."}
    ]},
    {h:"Two ways to rule others", body:[
      "A **colony** is a territory ruled directly by a foreign power. Rule of this kind is called [[colonialism]]. Historians also use a wider word, [[imperialism]]: extending a state’s power over other peoples. It comes in two forms.",
      {list:[
        "**Formal rule.** The outside power annexes the land, sends governors and makes the laws. British India and French Indochina are examples.",
        "**Informal control.** The local government stays in place, but outsiders steer it through loans, trade privileges, “advisers” and the threat of warships. Historians call this [[informal-empire|informal empire]]."
      ]},
      "In an article called “The Imperialism of Free Trade” (1953), the historians John Gallagher and Ronald Robinson argued that Britain preferred informal empire because it was cheaper. In their view, it annexed land only when informal control broke down.",
      "Behind both forms lay industry. A second industrial revolution, built on steel, chemicals and electricity, made Britain, the United States and Germany the leading economies. Telegraph cables, steamships and the Suez Canal (1869) tied the world together.",
      "In *The Tools of Empire* (1981), the historian Daniel Headrick shows how new technology turned industry into conquest. Steamboats could travel far up rivers. Quinine, a medicine, protected Europeans against malaria. The telegraph carried orders in hours instead of months. Breech-loading rifles and machine guns let small forces defeat much larger armies.",
      {h:"Your turn 1"},
      "In your notes, write **formal** or **informal** for each case, with a reason. The answers are at the start of the next part.",
      {ol:[
        "Britain’s Crown appoints a governor who makes the laws for a territory.",
        "British banks own a country’s railways and lend to its government, which stays independent.",
        "Warships wait offshore until a ruler agrees to open his ports to foreign merchants.",
        "France sends officials to run the courts, taxes and schools of a territory it has annexed."
      ]}
    ]},
    {h:"The scramble for Africa", body:[
      "**Answers to Your turn 1.** (1) Formal: an outside governor makes the laws. (2) Informal: control through money, while the local government stays in place. (3) Informal: pressure from warships, with no annexation. (4) Formal: annexed land run by French officials.",
      "Between about 1880 and 1914, European powers claimed almost the whole of Africa. Historians call this rush the [[scramble-for-africa|scramble for Africa]]. At the Berlin Conference of 1884–85, European governments agreed rules among themselves for claiming African coasts. No African ruler was invited.",
      "Conquest met resistance everywhere. Ethiopia’s army defeated Italy at Adwa in 1896. In German East Africa the Maji Maji rising (1905–07) fought German rule. Rule was often brutal. In the Congo Free State, forced rubber collection brought mutilation and mass death. International campaigns pushed Belgium to take the territory away from Leopold in 1908.",
      "In German South West Africa (today’s Namibia), German forces killed tens of thousands of Herero and Nama people in 1904–08. In 2021 the German government officially called these killings a [[genocide]]: an attempt to destroy a people, in whole or in part.",
      {warn:"European writers of the time often described Africa as “empty” or “waiting”. It was home to states, kingdoms and trading networks. Their words tell you how the colonizers saw it, not what Africa was like."}
    ]},
    {h:"Why did it happen? Four kinds of answer", body:[
      "Historians call the wave of empire-building from about the 1870s to 1914 the **new imperialism**. Why did it happen when it did? Scholars give four kinds of answer, and most combine them.",
      {table:[
        ["Explanation","Main idea","Key works"],
        ["Economic","Industrial economies sought raw materials, markets and places to invest spare money","J. A. Hobson, *Imperialism: A Study* (1902); V. I. Lenin (1917)"],
        ["Strategic","Governments took land to protect trade routes and to keep rivals out","Ronald Robinson and John Gallagher, *Africa and the Victorians* (1961)"],
        ["Ideological","Missionaries, racial theories and national pride presented empire as a duty","Many writers of the time; criticized by later scholars"],
        ["Local crises","Conflicts on the frontier and ambitious officers there pulled distant capitals in","Robinson and Gallagher again"]
      ]},
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="60" y="10" width="220" height="50" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">The new imperialism</text><text class="s" x="170" y="50" text-anchor="middle">about the 1870s to 1914</text><path class="d-ink" d="M170 60 L170 270 M163 145 L177 145 M163 235 L177 235" stroke-width="2" fill="none"/><rect class="d-gold" x="8" y="110" width="155" height="70" rx="8" stroke-width="2"/><text x="85" y="132" text-anchor="middle">Economic</text><text class="s" x="85" y="152" text-anchor="middle">materials, markets,</text><text class="s" x="85" y="170" text-anchor="middle">money to invest</text><rect class="d-lup" x="177" y="110" width="155" height="70" rx="8" stroke-width="2"/><text x="254" y="132" text-anchor="middle">Strategic</text><text class="s" x="254" y="152" text-anchor="middle">routes and rivals</text><text class="s" x="254" y="170" text-anchor="middle">(Suez, India)</text><rect class="d-rose" x="8" y="200" width="155" height="70" rx="8" stroke-width="2"/><text x="85" y="222" text-anchor="middle">Ideological</text><text class="s" x="85" y="242" text-anchor="middle">“civilizing mission”,</text><text class="s" x="85" y="260" text-anchor="middle">racial theories</text><rect class="d-sage" x="177" y="200" width="155" height="70" rx="8" stroke-width="2"/><text x="254" y="222" text-anchor="middle">Local crises</text><text class="s" x="254" y="242" text-anchor="middle">frontier events</text><text class="s" x="254" y="260" text-anchor="middle">pull capitals in</text><text class="s" x="170" y="292" text-anchor="middle">Most historians combine several of these.</text></svg>', alt:"A box at the top labeled the new imperialism, about the 1870s to 1914, joined by a line to four boxes below. Economic: materials, markets and money to invest. Strategic: routes and rivals, such as Suez and India. Ideological: the civilizing mission and racial theories. Local crises: frontier events that pull capitals in. A note says most historians combine several of these.", cap:"Four families of explanation. They are tools to test on a case, not rival teams."},
      {h:"Your turn 2"},
      "Which explanation does each quotation use? Write **economic**, **strategic**, **ideological** or **local crisis** in your notes. The quotations are invented, in the style of the time. The answers are at the start of the next part.",
      {ol:[
        "“If we do not take this harbor, our rivals will, and our ships to India will be at their mercy.”",
        "“Our factories need cotton and rubber, and our banks need new places to lend.”",
        "“It is our duty to bring order and the Christian faith to these lands.”",
        "“The general attacked without orders, and now London must decide whether to keep what he took.”"
      ]}
    ]},
    {h:"One case, four explanations: Egypt, 1882", body:[
      "**Answers to Your turn 2.** (1) Strategic: protecting a route and keeping rivals out. (2) Economic: raw materials and places to lend. (3) Ideological: empire presented as a duty. (4) Local crisis: a man on the spot forces the capital to act.",
      "Historians test the four explanations on real cases. Here is one, step by step.",
      {ex:"**Task:** Explain why Britain occupied Egypt in 1882, using the four explanations.\n1. First I fix the facts, because every explanation must fit them. Egypt’s government went bankrupt in 1876. British and French controllers then supervised its finances. In 1881–82 a movement led by the army officer Ahmad ʿUrabi challenged that control. In 1882 British forces invaded and occupied the country.\n2. Next I write what each explanation predicts. Strategic: fear for the Suez Canal, the route to India. Economic: pressure from investors who had lent to Egypt. Local crisis: events in Egypt forcing London’s hand. Ideological: talk of a civilizing duty.", label:"Worked example: weighing explanations for one occupation"}, {ex:"3. Then I match the evidence to the predictions. Robinson and Gallagher (1961) stressed the canal and disorder in Egypt: in their view Britain acted reluctantly. A. G. Hopkins (1986) replied that growing British economic interests in Egypt drove the decision.\n4. Finally I write a judgment that names the debate.", label:"Worked example, continued"}, {ex:"**Result:** “Britain occupied Egypt in 1882 after an Egyptian challenge to foreign financial control. Robinson and Gallagher read it as a reluctant move to protect the Suez route; Hopkins argues that British economic interests drove it. Most accounts combine a local crisis with British interests, but disagree about which mattered most.”\n**Common mistake:** picking one explanation and calling it “the cause”.", label:"Worked example, continued"},
      {h:"Your turn 3"},
      "Write 3 to 5 sentences in your notes answering this question: **Why did European powers claim almost all of Africa between 1880 and 1914?** Check your writing against this list:",
      {list:[
        "It uses at least two of the four explanations, and names them.",
        "It gives one fact or example from this lesson for each explanation.",
        "It mentions African resistance, so Africans are not shown as passive.",
        "It says that historians disagree about which explanation mattered most."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** Historians give several explanations for the scramble for Africa. Economic accounts, such as Hobson’s, stress the search for raw materials like rubber and for places to invest. Strategic accounts, such as Robinson and Gallagher’s, stress routes to India and rivalry: each power feared that a rival would take the land first. Conquest was not easy: Ethiopia defeated Italy at Adwa in 1896, and the Maji Maji rising fought German rule. Most historians combine these explanations but disagree about which mattered most.",
      {list:[
        "“**Africa and Asia were passive while Europe acted.**” Rulers, armies and ordinary people resisted, negotiated and made choices that shaped outcomes.",
        "“**Empire always meant colonies.**” Much control was informal, through loans, trade and threats, with no annexation.",
        "“**One cause explains it all.**” Most historians combine economic, strategic, ideological and local explanations."
      ]},
      {key:"The world of 1900 was ranked by power. The next lesson shows how law and treaties wrote that ranking down, and how Japan and Siam (today’s Thailand) worked to escape it."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["empire","colonialism","imperialism"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["informal-empire","scramble-for-africa","genocide"]}
    ]}
   ],
   try:[
    {id:"e4u1-l1-x9", after:2, type:"mcq", q:"In 1900 a foreign company owns a country’s main railway, its banks lend to the government, and foreign “advisers” work in the finance ministry. The country still has its own ruler and laws. Which idea from this lesson fits best?", options:[
      {t:"Informal empire", ok:true, why:"Right. Outsiders steer the country through money and advisers, but there is no annexation. That is control short of formal rule."},
      {t:"A colony under formal rule", why:"A colony is annexed and run by the outside power’s own officials. Here the local ruler and laws remain."},
      {t:"The scramble for Africa", why:"The scramble was the rush to claim African land from about 1880. This case is about control without claiming land."},
      {t:"Genocide", why:"Genocide is an attempt to destroy a people. Nothing in this case describes mass killing."}
    ]},
    {id:"e4u1-l1-x10", after:1, type:"match", q:"Daniel Headrick called these “tools of empire”. Match each tool to what it did.", pairs:[
      ["Steamboat","Carried soldiers and traders far up rivers into the interior","Steam power let boats travel against the current, deep inland."],
      ["Quinine","Protected Europeans against malaria","Before quinine, malaria killed many Europeans in tropical Africa."],
      ["Telegraph","Carried orders between capitals and colonies in hours","Messages that once took months by ship now took hours by cable."],
      ["Machine gun","Let small forces defeat much larger armies","Its rate of fire gave a huge advantage in battle."]
    ]},
    {id:"e4u1-l1-x11", after:2, type:"spot", q:"Ana drafted notes on Africa around 1900. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"By 1914 most of Africa was still independent.", flag:true, why:"Wrong. By 1914 only Ethiopia and Liberia were free of European rule."},
      " ",
      {t:"Ethiopia defeated an Italian army at Adwa in 1896.", flag:false, why:"Correct. That victory is one reason Ethiopia stayed independent."},
      " ",
      {t:"African rulers took part in the Berlin Conference of 1884–85.", flag:true, why:"Wrong. Only outside powers attended; no African ruler was invited."},
      " ",
      {t:"King Leopold II personally owned the Congo Free State until 1908.", flag:false, why:"Correct. After international campaigns, Belgium took it over in 1908."},
      " ",
      {t:"Africans accepted European rule without resistance.", flag:true, why:"Wrong. There was resistance everywhere, from Adwa to the Maji Maji rising."},
      " ",
      {t:"In 2021 Germany called the killings of Herero and Nama people a genocide.", flag:false, why:"Correct. The German government acknowledged it officially in 2021."}
    ]},
    {id:"e4u1-l1-x1", after:3, type:"sort", q:"Each statement explains the late 19th-century “new imperialism”. Sort it by the **kind** of explanation it gives.", buckets:["Economic","Strategic","Ideological"], items:[
      {t:"Investors with spare money at home sought higher profits in railways and mines abroad.", b:0, why:"This is Hobson’s argument (1902): empire followed money looking for profit."},
      {t:"Britain occupied Egypt in 1882 to protect the Suez Canal route to India.", b:1, why:"Protecting a route is a strategic reason, the core of Robinson and Gallagher’s account."},
      {t:"Missionary societies and officials claimed a duty to bring “civilization” to others.", b:2, why:"A belief that empire was a moral duty is an ideological explanation."},
      {t:"Factories needed rubber, cotton and palm oil from the tropics.", b:0, why:"Demand for raw materials is an economic reason."},
      {t:"Each power feared that if it didn’t claim a territory, a rival would.", b:1, why:"Getting there before rivals is strategic competition, not profit or ideas."},
      {t:"Racial theories ranked peoples and presented rule over others as natural.", b:2, why:"Ideas about race and ranking are ideological justifications."}
    ]},
    {id:"e4u1-l1-x12", after:4, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"The Suez Canal opens", why:"1869. It made Egypt vital to Britain’s route to India."},
      {t:"Egypt’s government goes bankrupt", why:"1876. British and French controllers then supervised its finances."},
      {t:"Britain occupies Egypt", why:"1882, after ʿUrabi’s movement challenged foreign control."},
      {t:"The Berlin Conference sets rules for claiming African coasts", why:"1884–85."},
      {t:"Ethiopia defeats Italy at Adwa", why:"1896."},
      {t:"Belgium takes the Congo Free State from King Leopold II", why:"1908, after international campaigns against abuses."}
    ]}
   ],
   apply:{intro:"Look at the world of 1900 from a region you choose. Use reputable sources such as national archives, university pages and encyclopedias, and note where each fact comes from.", tasks:[
     {t:"Draw your own map of empire", how:["Pick one region: Southeast Asia, West Africa, the Pacific, the Caribbean or another.","Make a simple list or sketch of which places around 1900 were independent, ruled formally as colonies, or under informal control, and who ruled them.","Check two places you are unsure about in a reputable reference work."], write:"Region… Independent… Colonies, and who ruled them… Informal control… What I had to check…"},
     {t:"One question, two explanations", how:["Choose one: Why did France take Indochina? Why did the United States take the Philippines in 1898? Why did Germany take colonies in the Pacific?","Read one encyclopedia or university page about it.","Write which two of the four explanations fit best, with one fact for each."], write:"Case… Explanation 1 and its fact… Explanation 2 and its fact… What the page did not explain…"}
   ], proof:"A sketch or list of one region around 1900. A short note that tests two explanations of empire on one case."},
   read:[
     {book:"owh2", where:"Chapter 9 “Expansion in the Industrial Age”, sections 9.2 “Motives and Means of Imperialism”, 9.3 “Colonial Empires” and 9.4 “Exploitation and Resistance”", note:"Read it after this lesson for more on Africa, the Congo Free State and resistance, with primary sources."}
   ]
  },
  /* ===================== LESSON 2 · Unequal treaties and Japan’s rise ===================== */
  {id:"e4u1-l6", title:"Unequal treaties, a ranked world and Japan’s rise, 1842–1905", minutes:90,
   hook:{q:"Japan signed treaties in 1858 that fixed its import taxes at low rates chosen with foreign powers. In which year did Japan win back full control of its own import taxes?", options:["1868","1889","1911","1945"], answer:2, reveal:"**1911, more than fifty years later.** Japan won back its courts in 1899 and its import taxes (tariffs) in 1911. China waited even longer: its last unequal treaties with Britain and the United States ended only in 1943. This lesson explains how treaties ranked states around 1900, and how Japan and Siam (today’s Thailand) escaped that ranking."},
   goals:[
     "Explain how unequal treaties limited China’s and Japan’s control over their own courts and trade",
     "Describe how Meiji Japan reformed its state and won back full sovereignty in 1899 and 1911",
     "Use Gerrit Gong’s “standard of civilization” to analyze who counted as a full member of international society",
     "Explain why the Anglo-Japanese Alliance (1902) and the Russo-Japanese War (1904–05) mattered far beyond East Asia"
   ],
   learn:[
    {h:"A court you could not use", body:[
      {lead:"Imagine a foreigner commits a crime in your city, but your courts may not try him. Only a court run by his own country’s consul (a government official posted abroad) can."},
      "That arrangement was called [[extraterritoriality]]. It was one part of the [[unequal-treaty|unequal treaties]]: treaties that stronger powers forced on weaker states, limiting their control over their own affairs.",
      "The first came after a war. Britain defeated Qing China in the First Opium War (1839–42), fought after China tried to stop British merchants from selling opium. The Treaty of Nanjing (1842) opened five “treaty ports” to foreign trade, gave Hong Kong Island to Britain and fixed China’s tariffs (taxes on imports) at low rates. China also had to pay an **indemnity**, a large payment demanded by the winner of a war.",
      "Treaties in 1843–44 added extraterritoriality and a **most-favored-nation clause**. Under that clause, any privilege China gave one power went automatically to every power with the same clause. So each new concession spread to all the others. A second war (1856–60) widened the treaties. In 1898 several powers seized **leased territories** along China’s coast: pieces of land held by one power for decades."
    ]},
    {h:"China under pressure, 1894–1912", body:[
      "China also lost the neighbors that had long sent missions to its court. France took Vietnam in the 1880s. Japan defeated China in the Sino-Japanese War of 1894–95. In the Treaty of Shimonoseki (1895), China gave Taiwan to Japan, accepted that Korea was no longer linked to the Qing court, and paid a heavy indemnity.",
      "In 1900 the Boxers, an anti-foreign and anti-Christian movement backed by the Qing court, surrounded the foreign embassies in Beijing. An eight-nation force, including Japan and Russia, broke the siege. The Boxer Protocol (1901) imposed another huge indemnity and allowed foreign troops in the capital. Revolution broke out in 1911. The Republic of China was proclaimed on January 1, 1912.",
      "Chinese political writing later called the years from 1839 to 1949 a **“century of humiliation”**. In *Never Forget National Humiliation* (2012), the political scientist Zheng Wang shows how this memory is taught in China today, and why it matters for China’s foreign policy.",
      {h:"Your turn 1"},
      "Each clause below is invented, in the style of the unequal treaties. In your notes, name the feature each one shows: **extraterritoriality**, **fixed tariffs**, **most-favored-nation clause** or **indemnity**. The answers are at the start of the next part.",
      {ol:[
        "“China shall pay 21 million silver dollars to cover the costs of the war.”",
        "“Duties on British cotton cloth shall not exceed five percent of its value.”",
        "“Should China grant new rights to any other power, those rights shall also belong to France.”",
        "“An American accused of a crime in China shall be tried by the American consul.”"
      ]}
    ]},
    {h:"Meiji Japan changes course", body:[
      "**Answers to Your turn 1.** (1) Indemnity: a war payment. (2) Fixed tariffs: China could not set its own import taxes. (3) Most-favored-nation clause: a privilege for one power goes to the others. (4) Extraterritoriality: the foreigner is tried by his own consul.",
      "Japan faced the same pressure. After the American commodore Matthew Perry arrived with warships in 1853–54, Japan signed treaties in 1858 that gave foreigners extraterritoriality and fixed low tariffs.",
      "In 1868 a group of young samurai leaders overthrew the Tokugawa shogunate, Japan’s military government, in the name of the emperor. This is the [[meiji-restoration|Meiji Restoration]]. The new leaders’ slogan was “rich country, strong army” ([富国強兵]{ふこくきょうへい}). They sent the Iwakura Mission to study the United States and Europe (1871–73) and introduced conscription (1873). They built railways and factories, wrote legal codes on European models and adopted a constitution (1889).",
      "One purpose was to prove to European governments that Japan deserved equal treatment, and so win back full sovereignty. It worked. Extraterritoriality ended in 1899, and Japan regained full control of its tariffs in 1911.",
      "Japan also built an empire of its own. It took Taiwan in 1895. In 1905 it made Korea a [[protectorate]]: Korea kept its monarch, but Japan ran its foreign affairs. In 1910 Japan annexed Korea outright."
    ]},
    {h:"The “standard of civilization”", body:[
      "Why did reforms of this kind matter? International law around 1900 called itself the law among “civilized nations”. In the 1880s the Scottish legal writer James Lorimer divided humanity into “civilized”, “barbarous” and “savage” peoples. In his scheme, each group got full, partial or no recognition as states.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="u1m1" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path class="d-inkf" d="M0,0L8,4L0,8z"/></marker></defs><text x="170" y="20" text-anchor="middle">International law’s ranks, c. 1900</text><rect class="d-sage" x="10" y="34" width="250" height="78" rx="8" stroke-width="2"/><text x="22" y="58">Full members (“civilized”)</text><text class="s" x="22" y="80">European powers, the US, Latin</text><text class="s" x="22" y="98">American republics; Japan from 1899</text><rect class="d-gold" x="10" y="128" width="250" height="96" rx="8" stroke-width="2"/><text x="22" y="152">Partly recognized</text><text class="s" x="22" y="174">Qing China, Ottoman Empire,</text><text class="s" x="22" y="192">Siam, Persia: unequal treaties,</text><text class="s" x="22" y="210">foreigners tried in own courts</text><rect class="d-rose" x="10" y="240" width="250" height="78" rx="8" stroke-width="2"/><text x="22" y="264">Not recognized as states</text><text class="s" x="22" y="286">Most of Africa, South and Southeast</text><text class="s" x="22" y="304">Asia, the Pacific: open to conquest</text><path class="d-ink" d="M300 196 L300 122" stroke-width="2" fill="none" marker-end="url(#u1m1)"/><text class="s" x="336" y="150" text-anchor="end">treaty</text><text class="s" x="336" y="166" text-anchor="end">revision</text><text class="s" x="170" y="338" text-anchor="middle">Japan moved up by treaty revision (1899, 1911);</text><text class="s" x="170" y="354" text-anchor="middle">China only in 1943. Labels from legal writers then.</text></svg>', alt:"Three stacked bands. Top band, full members called civilized: European powers, the United States, Latin American republics, and Japan from 1899. Middle band, partly recognized: Qing China, the Ottoman Empire, Siam and Persia, bound by unequal treaties under which foreigners were tried in their own courts. Bottom band, not recognized as states: most of Africa, South and Southeast Asia and the Pacific, treated as open to conquest. An arrow labeled treaty revision points from the middle band to the top band. A note says Japan moved up by treaty revision in 1899 and 1911, China only in 1943, and that the labels come from legal writers of the time.", cap:"How 19th-century international lawyers ranked the world. The labels describe their views, not facts about peoples."}
    ]},
    {h:"Gong’s five conditions", body:[
      "In *The Standard of “Civilization” in International Society* (1984), the political scientist Gerrit Gong reconstructed the test. By his account, a state had to meet five conditions to be treated as an equal:",
      {ol:[
        "protect foreigners’ lives, liberty and property;",
        "have an organized government able to defend itself;",
        "have courts and published laws that Europeans trusted;",
        "keep regular diplomatic relations and follow international law;",
        "follow European social norms, such as banning slavery."
      ]},
      "The [[standard-of-civilisation|standard of civilization]] was a European yardstick. It ranked states by how closely they matched Europe, not by any fact about the worth of their societies.",
      {h:"Your turn 2"},
      "Use the diagram “International law’s ranks, c. 1900” and the text. Answer in your notes. The answers are at the start of the next part.",
      {ol:[
        "In which rank was Japan in 1890? In which rank was it in 1900?",
        "In which rank was Siam in 1900?",
        "How were most of Africa and the Pacific treated?",
        "In which year did China leave the middle rank?"
      ]}
    ]},
    {h:"Coding a case: Siam", body:[
      "**Answers to Your turn 2.** (1) Partly recognized in 1890; a full member by 1900, after extraterritoriality ended in 1899. (2) Partly recognized. (3) Not recognized as states, so open to conquest. (4) 1943, when Britain and the United States gave up extraterritoriality.",
      {ex:"**Task:** Use Gong’s test to explain how Siam escaped its unequal treaties without being colonized.\n1. First I turn Gong’s five conditions into a checklist, because European governments applied them.\n2. Next I find what Siam did on each line, with dates. Foreigners had extraterritorial rights under the Bowring Treaty with Britain (1855). Under King Chulalongkorn (reigned 1868–1910) slavery was abolished in stages, by 1905. New law codes followed, the last completed in 1935. Siam kept regular relations with all the main powers.", label:"Worked example: coding one case with Gong’s test"}, {ex:"3. Then I check the outcome: treaties signed in 1920–27 almost ended extraterritoriality, and the last privileges went in the late 1930s.\n4. Finally I ask what the test leaves out. Siam lay between British and French colonies. In 1896 the two powers agreed to respect its central valley, but Siam lost outlying lands to both between 1893 and 1909.", label:"Worked example, continued"}, {ex:"**Result:** “Siam: slavery abolished 1905; law codes completed 1935; full diplomacy; treaty revision 1920–27, last privileges ended late 1930s. Also: a buffer between British and French colonies (1896).”\n**Common mistake:** writing that Siam “became civilized”. The test records how Europeans ranked states, not facts about Siamese society.", label:"Worked example, continued"},
      "Other scholars add a wider view. The Ottoman privileges for foreigners were abolished by the Treaty of Lausanne in 1923. In *Civilization and Empire* (2009), Shogo Suzuki argues that Japan learned both faces of European international society: equality among its members, and empire over others.",
      "Critics at the time saw the ranking clearly. At the first Pan-African Conference in London in 1900, W. E. B. Du Bois declared that “the problem of the twentieth century is the problem of the color-line”.",
      {h:"Your turn 3"},
      "Here is an invented kingdom. Code it with Gong’s five conditions. For each condition, write **met** or **not met** with the fact. Then predict: will the powers agree to give up their consular courts? The answer is at the start of the next part.",
      {ex:"Kingdom of Marvan, 1890 (invented)\n• Foreign merchants have been attacked twice, and no one was punished.\n• It has a standing army and a working tax office.\n• Its new criminal code is published, but judges still follow secret palace orders.\n• It has ambassadors in London, Paris and Berlin.\n• It banned slavery in 1885.", label:"Your turn 3: the case"}
    ]},
    {h:"An alliance and a war, 1902–1905", body:[
      "**Answer to Your turn 3.** (1) Protecting foreigners: not met, since attacks went unpunished. (2) Organized government: met. (3) Trusted courts and published laws: not met; the code is published, but the courts are not independent. (4) Regular diplomacy: met. (5) European norms: met, slavery is banned. Prediction: the powers would probably keep their consular courts, pointing to conditions 1 and 3.",
      "On January 30, 1902, Britain and Japan signed the [[anglo-japanese-alliance|Anglo-Japanese Alliance]]. If either fought one other power over China or Korea, its partner would stay neutral. If a second power joined in, the partner would come to its aid. Both feared Russia. It is often described as the first alliance on equal terms between a European great power and an Asian state. It was renewed in 1905 and 1911 and lapsed in 1923.",
      "Russia and Japan both wanted Manchuria and Korea. In February 1904 Japan’s navy attacked the Russian fleet at Port Arthur (Lüshun). Japan won the land battle of Mukden in early 1905, and on May 27–28, 1905, it destroyed Russia’s Baltic Fleet at Tsushima. The alliance gave France, Russia’s ally, a strong reason to stay out.",
      "US president Theodore Roosevelt mediated the **Treaty of Portsmouth**, signed on September 5, 1905; he won the 1906 Nobel Peace Prize for it. Japan gained Russia’s lease in southern Manchuria, the southern half of Sakhalin and a free hand in Korea. But it got no indemnity, and angry crowds rioted in Tokyo.",
      "The war’s meaning depended on where you stood:",
      {list:[
        "**Across much of Asia and the Middle East**, nationalists read it as proof that an Asian state could defeat a European great power. Pankaj Mishra’s *From the Ruins of Empire* (2012) opens with reactions from Egypt to India and China.",
        "**In Russia**, defeat helped trigger the revolution of 1905.",
        "**In Korea**, it meant the loss of independence: a protectorate in 1905, then annexation in 1910.",
        "**For military observers**, trenches and machine guns at Port Arthur and Mukden foreshadowed 1914."
      ]},
      {tip:"Be careful with “firsts”. Ethiopia had already defeated Italy at Adwa in 1896. What was new in 1905 was an Asian state defeating a European great power in a major war between industrial powers."}
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "“**Japan’s rise was simply Westernization.**” Its leaders chose foreign models selectively, and Japan built an empire of its own.",
        "“**International law in 1900 was neutral.**” It openly ranked peoples and justified unequal treaties and colonies.",
        "“**Japan’s victory in 1905 was a victory for all Asians.**” It inspired many nationalists, but for Koreans it meant colonization. Always ask: for whom?"
      ]},
      {key:"Around 1900, treaties and law ranked states. Japan climbed the ranks through reform, alliance and war, and built an empire of its own on the way."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["unequal-treaty","extraterritoriality","meiji-restoration"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["protectorate","standard-of-civilisation","anglo-japanese-alliance"]}
    ]}
   ],
   try:[
    {id:"e4u1-l1-x2", after:0, type:"mcq", q:"In 1880 a British sailor is accused of assault in Shanghai. Under the treaties then in force, which court tries him?", options:[
      {t:"A British consular court, not a Chinese one", ok:true, why:"Right. That is extraterritoriality: people from treaty powers were tried by their own consuls’ courts, one of the main features of the unequal treaties."},
      {t:"A Chinese magistrate’s court, as for anyone in China", why:"That is what sovereignty would normally mean, but the unequal treaties removed people from treaty powers from Chinese courts."},
      {t:"A court in Japan, since Japan was the nearest power", why:"Japan had no say over British sailors. The treaties gave each power its own consular court."},
      {t:"No court at all, because foreigners could not be tried in China", why:"Foreigners could be tried in China, but only by their own consul’s court."}
    ]},
    {id:"e4u1-l1-x4", after:6, type:"match", q:"Match each term to the example that fits it best.", pairs:[
      ["Unequal treaty","The Treaty of Nanjing (1842) fixing China’s tariffs and opening treaty ports","Forced on China after defeat, it limited China’s control of its own trade."],
      ["Extraterritoriality","Foreigners tried only by their own consuls’ courts","Exemption from local courts was the clearest sign of unequal status."],
      ["Protectorate","Korea after 1905, its foreign affairs run by Japan","A protectorate keeps a local ruler but hands key powers to the protecting state."],
      ["Informal empire","Influence through loans, trade privileges and warships, without annexation","Gallagher and Robinson’s term for control short of formal rule (Lesson 1)."],
      ["Alliance","Britain and Japan’s 1902 promise of neutrality or help in war","An alliance is a formal promise of military support between states."]
    ]},
    {id:"e4u1-l1-x7", after:5, type:"mcq", q:"In the early 20th century Siam’s government issued new legal codes, reformed its courts and asked the powers to give up their special legal privileges. Which idea from this lesson best explains the strategy?", options:[
      {t:"Meeting the “standard of civilization” to win recognition as a full, equal member", ok:true, why:"Right. Like Japan before it, Siam reformed its laws so that the powers would accept ending extraterritoriality."},
      {t:"Informal empire", why:"Informal empire describes the powers’ control over Siam, not Siam’s strategy for escaping it."},
      {t:"The scramble for Africa", why:"That was the rush to claim African land, not Siam’s treaty revision."},
      {t:"A most-favored-nation clause", why:"That clause spread privileges among the powers. It was part of the problem Siam wanted to escape, not its strategy."}
    ]},
    {id:"e4u1-l1-x8", after:5, type:"explain", q:"A classmate writes: “Japan escaped the unequal treaties because it became civilized.” Using the idea of the “standard of civilization”, explain what is wrong with this sentence and how you would put the point better.", size:"3–4 sentences", hint:"Who set the test, and what did it actually measure?", model:"The “standard of civilization” was a test that European powers used to decide which states counted as full, equal members of international society. Gerrit Gong lists its conditions: protecting foreigners, an organized government, trusted courts and published laws, regular diplomacy, and European social norms such as banning slavery. Meiji Japan wrote European-style legal codes and a constitution partly to pass this test, and it worked: extraterritoriality ended in 1899 and Japan regained control of its tariffs in 1911. So Japan didn’t “become civilized”; it met a European yardstick. The test shows how the powerful ranked states, not facts about any society.", points:["Explains the standard as a test European powers used to rank states","Names at least one condition, such as trusted courts or published laws","Links Japan’s reforms to treaty revision (1899, 1911)","Says the test reflects a European ranking, not a fact about Japanese society"]},
    {id:"e4u1-l1-x5", after:6, type:"mcq", q:"Why do historians say Japan’s victory over Russia in 1905 mattered **far beyond** East Asia?", options:[
      {t:"It showed nationalists that European great powers could be beaten.", ok:true, why:"Right. Many nationalists across Asia and the Middle East read it as proof that an Asian state could defeat a European great power, even though it also made Japan an empire in Korea."},
      {t:"It ended imperialism in Asia.", why:"It didn’t: Japan itself took control of Korea, and European empires in Asia lasted decades longer."},
      {t:"It made Japan give Taiwan back to China.", why:"Japan kept Taiwan, which it had taken in 1895. The 1905 treaty was with Russia."},
      {t:"Russia had to give all of Siberia to Japan in the 1905 peace treaty.", why:"Japan gained the southern half of Sakhalin, a lease in southern Manchuria and a railway, not Siberia."}
    ]},
    {id:"e4u1-l1-x6", after:6, type:"spot", q:"Kenji drafted a paragraph for a seminar. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"Japan ended extraterritoriality in 1899 and regained tariff control in 1911.", flag:false, why:"Correct: treaty revision came in two steps."},
      " ",
      {t:"The Anglo-Japanese Alliance of 1902 made Japan a British protectorate.", flag:true, why:"Wrong. It was an alliance between equals, often described as the first between a European great power and an Asian state."},
      " ",
      {t:"Theodore Roosevelt mediated the 1905 Treaty of Portsmouth.", flag:false, why:"Correct, and he won the 1906 Nobel Peace Prize for it."},
      " ",
      {t:"By 1914 most of Africa was still independent.", flag:true, why:"Wrong. By 1914 only Ethiopia and Liberia were free of European rule (Lesson 1)."},
      " ",
      {t:"The Boxer Protocol of 1901 required China to pay a large indemnity.", flag:false, why:"Correct."},
      " ",
      {t:"The “standard of civilization” was applied in the same way to every people.", flag:true, why:"Wrong. It ranked peoples: some states could win full membership through reforms, while colonized peoples weren’t considered at all."}
    ]},
    {id:"e4u1-l1-x3", after:6, type:"order", q:"Put these East Asian events in time order, earliest first.", items:[
      {t:"The Treaty of Nanjing opens five treaty ports", why:"1842, after the First Opium War."},
      {t:"The Meiji Restoration", why:"1868."},
      {t:"The Treaty of Shimonoseki ends the Sino-Japanese War", why:"1895: China gives Taiwan to Japan."},
      {t:"Extraterritoriality ends in Japan", why:"1899, when the revised treaties took effect."},
      {t:"The Anglo-Japanese Alliance is signed", why:"January 30, 1902."},
      {t:"The Treaty of Portsmouth ends the Russo-Japanese War", why:"September 5, 1905."},
      {t:"Japan annexes Korea", why:"1910."},
      {t:"The Republic of China is proclaimed", why:"January 1, 1912, after the 1911 revolution."}
    ]}
   ],
   apply:{intro:"Read a treaty of the time and compare how a war is told. Use university or archive collections and reputable encyclopedias, and note where each source comes from.", tasks:[
     {t:"Read the Anglo-Japanese Alliance of 1902", how:["Search for the text of the “Anglo-Japanese Agreement” of January 30, 1902, in a university or archive document collection. It is only six short articles.","Note what each side promised, and what the agreement says about China and Korea.","Write one sentence on what it shows about how great powers saw East Asia in 1902."], write:"Britain promised… Japan promised… What it says about China and Korea… What it shows…"},
     {t:"One war, two tellings", how:["Find two short accounts of the Russo-Japanese War written in different countries or languages, such as an encyclopedia entry from two countries, or a museum page and a textbook.","List what each stresses: battles, diplomacy, Korea, the effect on Asia, the 1905 revolution in Russia.","Don’t decide which is “right”. Note what each leaves out."], write:"Account 1 (source, country)… stresses… leaves out… Account 2… stresses… leaves out…"}
   ], proof:"Notes on the 1902 alliance text. A comparison of two accounts of the Russo-Japanese War."},
   read:[
     {book:"owh2", where:"Chapter 9 “Expansion in the Industrial Age”, sections 9.1 “The Second Industrial Revolution” (which includes Meiji Japan) and 9.3 “Colonial Empires”", note:"Read it after this lesson for more on Meiji Japan and on empire in Asia."},
     {book:"eir", where:"Chapter 1 “The Making of the Modern World” (Erik Ringmar), section “The Europeans and the rest of the world”", note:"A short view of how the European state system spread through empire. It assumes some background, so read it after this lesson."}
   ]
  },
  /* ===================== LESSON 3 · The First World War and the Paris peace ===================== */
  {id:"e4u1-l2", title:"The First World War and the Paris peace, 1914–1923", minutes:85,
   hook:{q:"At the 1919 peace conference, Japan proposed adding a statement of racial equality to the founding document of the League of Nations. What happened?", options:["It was adopted unanimously","Most delegates on the commission voted for it, but the chair ruled that it needed unanimity, so it was left out","Japan withdrew it before any vote","It was adopted but never applied"], answer:1, reveal:"**A majority voted for it, and it was still left out.** On April 11, 1919, 11 of the 17 delegates present on the League of Nations Commission voted for Japan’s amendment. The chair, US president Woodrow Wilson, ruled that such an important change needed unanimity. The British Empire delegation, pressed by Australia, strongly opposed it. This lesson follows the First World War and the peace that came out of Paris, and asks how that peace looked from Europe and from Asia."},
   goals:[
     "Explain how the First World War began and why historians still argue about responsibility",
     "Explain why it is called both a total war and a global war",
     "Describe the main terms of the Treaty of Versailles, and say which reparations figure a writer means: demanded, expected or paid",
     "Explain how the peace looked from Asia, including the Racial Equality Proposal"
   ],
   learn:[
    {h:"How war came in 1914", body:[
      {lead:"In 1914 Europe’s great powers were divided into two armed camps. One shot in a Balkan city pulled them all into war."},
      "Before 1914, France and Russia were allies, and Britain had close agreements with both (the **Triple Entente**). Germany and Austria-Hungary were allies too. All of them had large armies and plans to mobilize them fast.",
      "On June 28, 1914, a young Bosnian Serb nationalist shot Archduke Franz Ferdinand, the heir to Austria-Hungary’s throne, in Sarajevo. Austria-Hungary, backed by Germany, declared war on Serbia in late July. Russia mobilized to support Serbia. Germany declared war on Russia and France and invaded Belgium. Britain declared war on Germany on August 4.",
      "Who was to blame? In the 1960s the German historian Fritz Fischer argued that Germany’s leaders wanted and planned a war. Christopher Clark’s *The Sleepwalkers* (2012) spreads responsibility across all the powers, which in his account “sleepwalked” into a war none fully intended. Most historians now see some truth in both views."
    ]},
    {h:"A total war", body:[
      "The war soon became a [[total-war|total war]]. Governments mobilized whole societies as well as armies. They ran factories and rationed food, conscripted millions of men and used propaganda. Women took over jobs in factories and offices. Navies blockaded ports to cut off the enemy’s food. So the line between soldiers and civilians blurred.",
      {h:"Your turn 1"},
      "For each invented measure from 1916, write which part of society the government is mobilizing: **the economy**, **the people** or **ideas**. Then write one sentence on why measures like these make a war “total”. The answers are at the start of the next part.",
      {ol:[
        "Steel factories must now make shells instead of railway tracks.",
        "All men aged 18 to 41 must report for military service.",
        "Posters show the enemy as cruel monsters, and newspapers are censored.",
        "Bread and sugar are rationed for every family."
      ]}
    ]},
    {h:"A world war fought by empires", body:[
      "**Answers to Your turn 1.** (1) The economy. (2) The people. (3) Ideas: propaganda and censorship. (4) The economy, and every household in it. Measures like these reach every part of life, so the whole society is at war, along with the army.",
      "The war was global because empires mobilized their colonies. More than a million Indian soldiers served overseas. France recruited soldiers across West and North Africa, and Africans carried supplies for every army in East Africa. Britain and France brought about 140,000 Chinese laborers to work behind the lines.",
      "Japan, as Britain’s ally, declared war on Germany in August 1914. It took Germany’s leased territory at Qingdao in Shandong and Germany’s Pacific islands north of the equator. In 1915 it pressed the “Twenty-One Demands” on China for more rights there. The Ottoman Empire fought beside Germany. From 1915 Ottoman authorities deported and killed Armenians on a mass scale. Most genocide scholars call this a genocide; the Turkish government rejects that term.",
      "In 1917 the United States entered the war, and revolution swept Russia. Fighting ended with the [[armistice]] of November 11, 1918: an agreement to stop fighting, not yet a peace treaty. According to Britannica, some 8.5 million soldiers died, and perhaps as many as 13 million civilians. The influenza pandemic of 1918–19 killed tens of millions more. Four empires fell: the German, Austro-Hungarian, Russian and Ottoman."
    ]},
    {h:"The peace conference in Paris", body:[
      "The peace conference opened in Paris in January 1919. The United States, Britain, France and Italy dominated it, with Japan as the fifth main power. The defeated states were not allowed to negotiate.",
      "US president Woodrow Wilson had set out his Fourteen Points in January 1918. They spoke of open diplomacy, free trade and a League of Nations. They also spread the language of [[self-determination]]: the idea that a people should choose its own government. In Europe, new states such as Poland and Czechoslovakia were built on this idea.",
      "The **Treaty of Versailles** with Germany was signed on June 28, 1919. Germany lost about 13 percent of its European territory and all its colonies. Its army was capped at 100,000 men. Article 231 stated Germany’s responsibility for the war’s loss and damage. It was the legal basis for **reparations**: payments a defeated state must make for war damage. In 1921 the Allies set them at 132 billion gold marks.",
      "Other treaties dealt with Austria, Bulgaria, Hungary and the Ottoman Empire. The Ottoman treaty, Sèvres (1920), was replaced by the Treaty of Lausanne (1923) after Turkey’s war of independence. The US Senate never approved Versailles, and the United States never joined the League."
    ]},
    {h:"Was the peace too harsh?", body:[
      "Was the peace to blame for what came next? Seminars still argue.",
      {table:[
        ["View","Who argues it","Main claim"],
        ["Too harsh","John Maynard Keynes, *The Economic Consequences of the Peace* (1919)","Reparations would ruin Germany and Europe; he called it a “Carthaginian peace”"],
        ["A hard task, later mishandled","Margaret MacMillan, *Peacemakers* (2001)","The peacemakers faced impossible choices; the road to 1939 ran through later decisions"],
        ["The missing leader","Adam Tooze, *The Deluge* (2014)","The war made the United States central to world order, but it declined to underwrite the peace"]
      ]},
    ]},
    {h:"One bill, three numbers", body:[
      "A common verdict combines the three views: too harsh for Germans to accept, too weak to enforce. Numbers help to test the first view.",
      {ex:"**Task:** Write a seminar sentence on whether the reparations bill was too harsh.\n1. First I check what the headline figure meant. In 1921 the Allies set reparations at 132 billion gold marks, in three kinds of bonds. The historian Sally Marks (1978) argued that the largest part, worth 82 billion, was never expected to be paid. So the real demand was about 50 billion.\n2. Then I check what was paid, because demanded and paid are different things. By the usual count, Germany paid a little over 20 billion gold marks before payments ended in 1932. Counts that add property and goods handed over come out higher.", label:"Worked example: one bill, three numbers"}, {ex:"3. Finally I place the evidence against the views in the table.", label:"Worked example, continued"}, {ex:"**Result:** “Keynes (1919) called the peace ‘Carthaginian’, but historians such as Sally Marks (1978) argue that the bill was smaller in practice than in name: of the 132 billion gold marks set in 1921, about 50 billion was expected and little more than 20 billion paid. Others reply that the headline figure shaped German politics whatever was paid.”\n**Common mistake:** quoting “132 billion” as if Germany paid it. Say which figure you mean.", label:"Worked example, continued"},
      {fig:'<svg viewBox="0 0 340 220"><text x="170" y="20" text-anchor="middle">German reparations (billion gold marks)</text><text x="10" y="58">Demanded, 1921</text><rect class="d-rose" x="10" y="66" width="264" height="26" rx="4" stroke-width="2"/><text x="282" y="85">132</text><text x="10" y="120">Expected (Marks)</text><rect class="d-gold" x="10" y="128" width="100" height="26" rx="4" stroke-width="2"/><text x="118" y="147">about 50</text><text x="10" y="182">Paid by 1932</text><rect class="d-sage" x="10" y="190" width="42" height="26" rx="4" stroke-width="2"/><text x="60" y="209">a little over 20</text></svg>', alt:"Three horizontal bars in billion gold marks. Demanded in 1921: 132. Expected, according to Sally Marks: about 50. Paid by 1932: a little over 20.", cap:"One bill, three numbers. Sources: the 1921 schedule of payments; Sally Marks (1978) for the expected sum; the usual count of payments made."},
      {h:"Your turn 2"},
      "What share of the headline bill was expected, and what share was paid? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Type `132` in A1, `50` in A2 and `20` in A3, tapping **Enter** after each. In B2 type `=A2/A1*100`, and in B3 type `=A3/A1*100`. Always start a formula with `=`. Round both results to one decimal place. Tap **Back to the lesson** to return. Then write one sentence that uses both numbers. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: reparations shares (practice sheet)"}
    ]},
    {h:"The view from Asia", body:[
      "**Answer to Your turn 2.** B2 shows **37.87…**, about **37.9%**. B3 shows **15.15…**, about **15.2%**. A sentence: “About 38% of the 1921 headline bill was really expected, and only about 15% of it was paid.”",
      "Many colonized peoples heard Wilson’s talk of self-determination as a promise to them too. The historian Erez Manela calls this “the Wilsonian moment” (2007). In Asia the promise soon broke.",
      "The peacemakers gave Germany’s rights in Shandong to Japan rather than back to China. On May 4, 1919, students in Beijing protested, starting the **May Fourth Movement**. This wave of nationalism and new ideas helped produce the Chinese Communist Party (1921). China refused to sign the treaty. In Korea, the March First Movement of 1919 declared independence from Japan and was crushed.",
      "Japan, meanwhile, wanted recognition as an equal great power. On February 13, 1919, it proposed adding racial equality to the League’s founding document, the Covenant. This was the [[racial-equality-proposal|Racial Equality Proposal]]. On April 11 a softer version won 11 of the 17 votes on the League of Nations Commission. But Wilson, in the chair, ruled that unanimity was needed. The main opposition came from the British Empire delegation, pressed by Australia’s prime minister Billy Hughes, who saw a threat to the White Australia policy.",
      "Naoko Shimazu (*Japan, Race and Equality*, 1998) shows that Japan sought great-power status and fair treatment for Japanese emigrants. In her account, it did not seek equality for its own colonial subjects in Korea and Taiwan. Still, the rejection fed lasting resentment in Japan.",
      {h:"Your turn 3"},
      "Write 3 to 5 sentences in your notes answering this question: **Did the Paris peace keep its promise of self-determination?** Check your writing against this list:",
      {list:[
        "It explains self-determination in a few words.",
        "It gives one place in Europe where the promise was applied.",
        "It gives one place in Asia where it was not.",
        "It reports the Racial Equality Proposal accurately: supported by a majority, left out by a ruling.",
        "It names whose view it reports (for example Manela or Shimazu)."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** Self-determination is the idea that a people should choose its own government. In Paris it was applied in parts of Europe, where new states such as Poland and Czechoslovakia were created. In Asia it was not: Germany’s rights in Shandong went to Japan, and Korea’s March First Movement was crushed. Japan’s Racial Equality Proposal won 11 of 17 votes but was left out when Wilson ruled that unanimity was needed. As Erez Manela argues, this gap pushed many Asian nationalists toward anticolonial politics.",
      {list:[
        "“**The war ended with the Treaty of Versailles in November 1918.**” The armistice stopped the fighting in November 1918; the treaties came from June 1919 to 1923.",
        "“**Germany paid 132 billion gold marks.**” That was the headline bill. About 50 billion was expected, and a little over 20 billion was paid.",
        "“**The Racial Equality Proposal was voted down.**” A majority supported it; it was left out by a ruling that unanimity was needed."
      ]},
      {key:"The Paris peace spoke of self-determination and equality but applied them selectively. That gap shaped Asian and African nationalism for decades."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["total-war","armistice","self-determination","racial-equality-proposal"]}
    ]}
   ],
   try:[
    {id:"e4u1-l2-x1", after:1, type:"mcq", q:"In 1916 a government rations bread, sends women to work in shell factories, censors newspapers and blockades its enemy’s ports to cut off food. Which idea do these measures show?", options:[
      {t:"Total war", ok:true, why:"Right. Total war mobilizes the whole society and economy, and blurs the line between soldiers and civilians."},
      {t:"Informal empire", why:"Informal empire is control over another country through money and pressure (Lesson 1). These measures mobilize the government’s own society for war."},
      {t:"An unequal treaty", why:"An unequal treaty is an agreement forced on a weaker state (Lesson 2). Nothing here is a treaty."},
      {t:"A protectorate", why:"A protectorate is a state whose foreign affairs another power runs (Lesson 2). These are wartime measures at home."}
    ]},
    {id:"e4u1-l2-x10", after:3, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"Archduke Franz Ferdinand is shot in Sarajevo", why:"June 28, 1914."},
      {t:"Japan presses the Twenty-One Demands on China", why:"1915."},
      {t:"The United States enters the war", why:"1917."},
      {t:"The armistice stops the fighting", why:"November 11, 1918."},
      {t:"The Treaty of Versailles is signed", why:"June 28, 1919."},
      {t:"The Allies set reparations at 132 billion gold marks", why:"1921."},
      {t:"The Treaty of Lausanne replaces the Treaty of Sèvres", why:"1923, after Turkey’s war of independence."}
    ]},
    {id:"e4u1-l2-x12", after:5, type:"mcq", q:"A blog post says: “Germany was crushed by paying 132 billion gold marks.” What is the best correction?", options:[
      {t:"132 billion was only the headline bill; much less was expected or paid", ok:true, why:"Right. About 50 billion was expected and a little over 20 billion paid. Say which figure you mean: demanded (1921), expected (Sally Marks’s reading of the bonds) or paid (by 1932)."},
      {t:"Germany paid nothing at all, so reparations did not matter", why:"Germany did pay, a little over 20 billion by the usual count, and the bill mattered politically."},
      {t:"Germany paid more than 132 billion, because of interest", why:"Payments ended in 1932, far below the headline figure."},
      {t:"The figure is right; historians agree that Germany paid it in full by 1932", why:"Historians agree it was never paid in full. The usual count is a little over 20 billion."}
    ]},
    {id:"e4u1-l2-x13", after:4, type:"match", q:"Match each historian or economist to their argument.", pairs:[
      ["Fritz Fischer","Germany’s leaders wanted and planned the war of 1914","His 1960s work started a long debate in Germany."],
      ["Christopher Clark","All the powers “sleepwalked” into a war none fully intended","*The Sleepwalkers* (2012) spreads responsibility widely."],
      ["John Maynard Keynes","The peace was too harsh and would ruin Europe","*The Economic Consequences of the Peace* (1919)."],
      ["Margaret MacMillan","The peacemakers faced impossible choices; later decisions led to 1939","*Peacemakers* (2001)."],
      ["Adam Tooze","The United States declined to underwrite the peace","*The Deluge* (2014)."]
    ]},
    {id:"e4u1-l2-x9", after:6, type:"number", q:"On April 11, 1919, 11 of the 17 delegates present on the League of Nations Commission voted for Japan’s amendment. What percentage voted for it? Round to one decimal place.", answer:64.7, tol:0.1, unit:"%", why:"11 ÷ 17 × 100 = 64.70…, about **64.7%**. That is a clear majority, yet the amendment was left out because Wilson ruled that unanimity was needed.", wrongs:[
      {v:35.3, tol:0.1, why:"That is the share who did not vote for it (6 ÷ 17). The question asks for the yes share: 11 ÷ 17."},
      {v:154.5, tol:0.2, why:"That divides 17 by 11. Divide the yes votes by all the delegates present: 11 ÷ 17 × 100."},
      {v:11, tol:0.2, why:"11 is the number of votes. Turn it into a percentage: 11 ÷ 17 × 100."}
    ], hint2:"Divide the yes votes by the number of delegates present, then multiply by 100."},
    {id:"e4u1-l2-x11", after:6, type:"spot", q:"Mei is checking a summary of the Paris peace. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"Germany’s rights in Shandong were given to Japan.", flag:false, why:"Correct. That decision set off the May Fourth Movement in China."},
      " ",
      {t:"China signed the Treaty of Versailles happily.", flag:true, why:"Wrong. China refused to sign, in protest at the Shandong decision."},
      " ",
      {t:"The defeated states negotiated the terms as equals.", flag:true, why:"Wrong. The defeated states were not allowed to negotiate."},
      " ",
      {t:"Article 231 was the legal basis for reparations.", flag:false, why:"Correct. It stated Germany’s responsibility for the war’s loss and damage."},
      " ",
      {t:"The United States joined the League of Nations in 1920.", flag:true, why:"Wrong. The US Senate never approved the treaty, and the United States never joined."},
      " ",
      {t:"Korea’s March First Movement of 1919 was crushed.", flag:false, why:"Correct."}
    ]}
   ],
   apply:{intro:"Work with the peace treaty itself and with how it was argued about. Use official or university sources, and note the date of each page you use.", tasks:[
     {t:"Read two articles of the Treaty of Versailles", how:["Find the text of the Treaty of Versailles in a university or library document collection (for example, search “Treaty of Versailles Article 231 text”).","Read Article 231 and the first article of Part I, which is the Covenant of the League of Nations.","Write what each article says in one plain sentence, and who might object to it, and why."], write:"Article 231 says… who might object… Covenant Article 1 says… who might object…"},
     {t:"Seminar paragraph", how:["Choose one question and write a paragraph (about 150 words) you could say in a seminar.","1. Was the Treaty of Versailles to blame for the Second World War? Use Keynes and MacMillan.","2. Why did the Paris peace disappoint so many people in Asia?"], write:"Question chosen… My argument… Evidence… What someone who disagrees would say…"}
   ], proof:"Plain-language notes on two articles of the Treaty of Versailles. A seminar paragraph with an argument, evidence and a counter-argument."},
   read:[
     {book:"owh2", where:"Chapter 11 “The War to End All Wars”, sections 11.3 “Total War” and 11.5 “The War Ends”, and Chapter 12, section 12.1 “Recovering from World War I”", note:"Read it after this lesson. Section 12.1 has a part on Western views of Japan after 1919."}
   ]
  },
  /* ===================== LESSON 4 · The League and the road to war ===================== */
  {id:"e4u1-l7", title:"The League of Nations and the road to war, 1920–1939", minutes:85,
   hook:{q:"Which great power never joined the League of Nations, even though its own president had proposed it?", options:["Britain","France","The United States","Japan"], answer:2, reveal:"**The United States.** President Woodrow Wilson made the League part of the peace treaties, but the US Senate never approved them. So the country with the largest economy stayed outside the world’s first organization for keeping peace. This lesson asks how the League was meant to work, what it achieved, and why it could not stop the slide into a second world war."},
   goals:[
     "Explain how collective security was meant to work, and how it differs from an alliance",
     "Weigh the League’s successes and failures, including the mandate system",
     "Calculate how far world trade fell in the Great Depression, and explain Kindleberger’s argument about why",
     "Describe the aggression of the 1930s and the debate about appeasement"
   ],
   learn:[
    {h:"A promise to come running", body:[
      {lead:"Picture a neighborhood where every household promises to come running if anyone breaks into any house, even if the burglar is one of the neighbors."},
      "That is [[collective-security|collective security]]: all members treat aggression against one as an attack on all. An **alliance** is different. It is a promise among a few states to help each other against a known outside rival, like the Anglo-Japanese Alliance in Lesson 2.",
      "The League of Nations began work in Geneva on January 10, 1920. Its founding document, the Covenant, was part of the peace treaties. In Article 10, members promised to respect each other’s territory and independence. In Article 16, they promised to cut trade with any member that went to war in breach of the Covenant.",
      {fig:'<svg viewBox="0 0 340 350"><defs><marker id="u1m3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path class="d-inkf" d="M0,0L8,4L0,8z"/></marker></defs><text x="170" y="20" text-anchor="middle">Alliance: some states vs a named rival</text><path class="d-ink" d="M80 70 L120 70" stroke-width="2" fill="none"/><circle class="d-sage" cx="60" cy="70" r="20" stroke-width="2"/><circle class="d-sage" cx="140" cy="70" r="20" stroke-width="2"/><text x="60" y="75" text-anchor="middle">A</text><text x="140" y="75" text-anchor="middle">B</text><path class="d-ink" d="M165 70 L240 70" stroke-width="2" fill="none" marker-end="url(#u1m3)"/><circle class="d-rose" cx="270" cy="70" r="20" stroke-width="2"/><text x="270" y="75" text-anchor="middle">C</text><text class="s" x="270" y="112" text-anchor="middle">outside rival</text><text class="s" x="100" y="112" text-anchor="middle">allies</text><text x="170" y="160" text-anchor="middle">Collective security: all vs any aggressor</text><path class="d-ink" d="M170 190 L198 278" stroke-width="2" fill="none" marker-end="url(#u1m3)"/><path class="d-ink" d="M227 236 L212 278" stroke-width="2" fill="none" marker-end="url(#u1m3)"/><path class="d-ink" d="M113 236 L187 287" stroke-width="2" fill="none" marker-end="url(#u1m3)"/><path class="d-ink" d="M135 299 L183 299" stroke-width="2" fill="none" marker-end="url(#u1m3)"/><circle class="d-sage" cx="170" cy="190" r="18" stroke-width="2"/><circle class="d-sage" cx="227" cy="236" r="18" stroke-width="2"/><circle class="d-rose" cx="205" cy="299" r="18" stroke-width="2"/><circle class="d-sage" cx="135" cy="299" r="18" stroke-width="2"/><circle class="d-sage" cx="113" cy="236" r="18" stroke-width="2"/><text class="s" x="270" y="304">aggressor</text><text class="s" x="170" y="340" text-anchor="middle">The aggressor can be any member, even a founder.</text></svg>', alt:"Top: an alliance. Two allied states, A and B, are joined, with an arrow pointing at C, an outside rival. Bottom: collective security. Five member states form a ring. One of them is marked as the aggressor, and arrows from all the others point at it. A note says the aggressor can be any member, even a founder.", cap:"An alliance faces a known outsider. Collective security is aimed at whoever breaks the rules."},
      {h:"Your turn 1"},
      "Is each invented pact **collective security** or an **alliance**? Write the answer and a reason in your notes. The answers are at the start of the next part.",
      {ol:[
        "Three countries promise to defend each other if their big neighbor to the east attacks.",
        "Forty countries promise to cut trade with any member that invades another member.",
        "Two island states promise to help each other against pirates from a rival kingdom.",
        "Every member of a regional club promises to act against whichever member breaks its rules."
      ]}
    ]},
    {h:"What the League did, and where it failed", body:[
      "**Answers to Your turn 1.** (1) Alliance: a named outside threat. (2) Collective security: aimed at any member that invades. (3) Alliance: a named rival. (4) Collective security: aimed at any rule-breaker inside the club.",
      "The United States never joined. Germany was a member from 1926 to 1933 and the Soviet Union from 1934 to 1939. Japan announced in 1933 that it would leave, and Italy left in 1937.",
      "The League had real successes on smaller issues. It settled the dispute between Sweden and Finland over the Åland Islands (1921). It issued “Nansen passports” (1922) so that stateless refugees could travel. Its health work fought epidemics. But most decisions needed unanimity, and sanctions depended on members choosing to apply them. Great powers often would not.",
      "The League also ran the [[mandate-system|mandate system]] (Article 22). Germany’s colonies and the Ottoman Empire’s Arab provinces were handed to the winners to run as “a sacred trust of civilization”. A mandates, such as Iraq and Syria, were meant for early independence. B mandates were in Africa, such as Tanganyika. C mandates included South West Africa and Pacific islands, among them Japan’s “South Seas Mandate” in Micronesia.",
      "Susan Pedersen’s *The Guardians* (2015) argues that the mandates did not end empire, but they did put it under international scrutiny. In her account, people in the mandates learned to send petitions to Geneva and use that scrutiny."
    ]},
    {h:"Peace outside the League", body:[
      "Governments also tried to keep the peace outside the League. At the Washington Naval Conference (1921–22), the Five-Power Treaty capped the total size of each navy’s battleships. The ratio for the United States, Britain and Japan was 5 : 5 : 3. Other treaties there replaced the Anglo-Japanese Alliance and promised respect for China’s sovereignty. The historian Akira Iriye calls this order the “Washington system”.",
      "In 1928 the Kellogg–Briand Pact renounced war “as an instrument of national policy”. It had no way to enforce that promise. Still, it later helped shape the charge of “crimes against peace” after the Second World War (Lesson 5)."
    ]},
    {h:"The Great Depression", body:[
      "The [[great-depression|Great Depression]] began with the Wall Street crash of October 1929. American lending dried up, and banks failed across central Europe. Prices for raw materials collapsed, hitting colonies and exporters such as Japan (silk) and Brazil (coffee). States raised tariffs and pulled back into trading blocs, so world trade shrank fast.",
      "League of Nations statistics, later made famous by the economic historian Charles Kindleberger, show the monthly value of imports for 75 countries. In January 1929 it was about **2,998** million US gold dollars. In January 1933 it was about **992** million.",
      {h:"Your turn 2"},
      "By what percentage did the monthly value of world imports fall from January 1929 to January 1933? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Type `2998` in A1 and `992` in A2, tapping **Enter** after each. In A3 type `=(A1-A2)/A1*100`. Always start a formula with `=`. Round to one decimal place. Tap **Back to the lesson** to return. Then write: does “trade fell by about two-thirds” fit your result? The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: the fall in world trade (practice sheet)"}
    ]},
    {h:"Why so deep? Kindleberger and extreme nationalism", body:[
      "**Answer to Your turn 2.** A3 shows **66.91…**, about **66.9%**. Two-thirds is about 66.7%, so “trade fell by about two-thirds” fits.",
      "In *The World in Depression, 1929–1939* (1973), Kindleberger argued that the slump was so deep because no country acted as a stabilizer. In his view, Britain could not, and the United States would not. This argument became one root of [[hegemonic-stability-theory|hegemonic stability theory]]: the idea that an open world economy needs one leading power willing to keep it stable.",
      "Hard times helped extreme nationalists. [[fascism|Fascism]] took power in Italy under Benito Mussolini in 1922. The Nazis took power in Germany when Adolf Hitler became chancellor in January 1933. Scholars define fascism in different ways. Roger Griffin (1991) stresses a myth of national rebirth; Robert Paxton (2004) stresses what fascist movements did. Whether imperial Japan was fascist is debated. Many historians prefer “militarism”, since the army gained power there without a mass fascist party."
    ]},
    {h:"Aggression goes unchecked, 1931–1939", body:[
      "On September 18, 1931, officers of the Kwantung Army, Japan’s army in Manchuria, staged an explosion on a Japanese-owned railway near Mukden (Shenyang). They blamed Chinese troops and used it to occupy Manchuria. Japan set up a new state there, Manchukuo, in 1932. When the League adopted the critical Lytton Report in 1933, Japan announced it would leave. In July 1937 a clash at the Marco Polo Bridge near Beijing grew into full-scale war between Japan and China (Lesson 5).",
      "In Europe, Italy invaded Ethiopia in 1935. The League’s sanctions left out oil and failed. Germany rearmed, sent troops into the Rhineland, a border area that the peace treaty had kept free of German troops (1936), and annexed Austria (1938). At Munich in September 1938, Britain and France accepted Germany’s takeover of the Sudetenland, the German-speaking border areas of Czechoslovakia. This was the high point of [[appeasement]]: making concessions to a threatening power to avoid war. In August 1939 Germany and the Soviet Union signed a pact, and on September 1 Germany invaded Poland.",
      "Appeasement has been judged in very different ways. *Guilty Men* (1940), written by three journalists, blamed the leaders who made it. Later historians stressed that Britain and France felt militarily unready, short of money and stretched across their empires. A. J. P. Taylor’s *The Origins of the Second World War* (1961) caused fierce debate by treating Hitler as an opportunist rather than a planner.",
      {h:"Your turn 3"},
      "Write 3 to 5 sentences comparing two views of appeasement. Don’t say which is right. Check your writing against this list:",
      {list:[
        "It defines appeasement in a few words.",
        "It gives the *Guilty Men* view and who held it.",
        "It gives one reason later historians offered for appeasement.",
        "It uses Munich (1938) as the example."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** Appeasement means making concessions to a threatening power to avoid war. At Munich in 1938, Britain and France accepted Germany’s takeover of the Sudetenland. The authors of *Guilty Men* (1940) blamed the leaders who agreed to it. Later historians explained it by military unreadiness, money problems and commitments across the empire. The debate is about how much choice those leaders really had.",
      {list:[
        "“**The League did nothing.**” It failed against great-power aggression, but it settled smaller disputes, helped refugees and fought disease.",
        "“**Collective security is just a big alliance.**” An alliance faces a known outsider; collective security is aimed at any aggressor, even a member.",
        "“**The Depression was only an American problem.**” It spread through lending, banks and trade, and hit exporters of raw materials hardest."
      ]},
      {key:"Collective security depended on members willing to act. In the 1930s, depression and extreme nationalism made great powers unwilling, and the League could not stop the slide into war."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["collective-security","mandate-system","great-depression"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["hegemonic-stability-theory","fascism","appeasement"]}
    ]}
   ],
   try:[
    {id:"e4u1-l2-x2", after:2, type:"match", q:"Match each agreement to what it did.", pairs:[
      ["Treaty of Versailles (1919)","Capped Germany’s army, took its colonies and set the basis for reparations","Article 231 stated Germany’s responsibility for the war’s loss and damage (Lesson 3)."],
      ["Treaty of Lausanne (1923)","Replaced the Treaty of Sèvres after Turkey’s war of independence","Lausanne also abolished the old Ottoman privileges for foreigners."],
      ["Five-Power Treaty (1922)","Capped battleship fleets at 5 : 5 : 3 for the US, Britain and Japan","The main treaty of the Washington Naval Conference."],
      ["Kellogg–Briand Pact (1928)","Renounced war “as an instrument of national policy”","It had no enforcement, but later shaped the charge of crimes against peace."],
      ["Covenant of the League, Article 22","Set up the mandate system for former German and Ottoman territories","Territories were divided into A, B and C classes."]
    ]},
    {id:"e4u1-l2-x3", after:2, type:"number", q:"The 1922 Five-Power Treaty allowed the United States 525,000 tons of battleships and set the US : Japan ratio at 5 : 3. What was Japan’s limit, in tons?", answer:315000, tol:0, unit:"tons", why:"Japan gets 3/5 of the US figure: 525,000 × 3 ÷ 5 = 315,000 tons. (Britain also had 525,000; France and Italy each had 175,000.)", wrongs:[
      {v:875000, tol:0, why:"That multiplies by 5/3 instead of 3/5. Japan’s share was smaller than the US share, not larger."},
      {v:300000, tol:0, why:"That looks like a rounded guess. Work it out: 525,000 ÷ 5 = 105,000 per unit of the ratio, times 3."},
      {v:105000, tol:0, why:"That is one “unit” of the ratio (525,000 ÷ 5). Japan had three units."}
    ], hint2:"Divide the US figure by 5 to get one unit of the ratio, then multiply by 3."},
    {id:"e4u1-l7-x1", after:4, type:"mcq", q:"Why do many historians prefer the word “militarism” to “fascism” for Japan in the 1930s?", options:[
      {t:"The army gained power without a mass fascist party taking over", ok:true, why:"Right. In Italy and Germany a mass fascist party took power; in Japan the military’s influence grew inside the existing system."},
      {t:"Japan had no army in the 1930s", why:"Japan had a large army; the Kwantung Army occupied Manchuria in 1931."},
      {t:"Historians agree that Japan was a democracy with no nationalism", why:"Nationalism was strong, and the army’s power grew. The debate is about which label fits best."},
      {t:"Fascism only describes governments before 1900", why:"Fascism first took power in Italy in 1922."}
    ]},
    {id:"e4u1-l2-x4", after:5, type:"sort", q:"Sort these episodes from the League of Nations’ record.", buckets:["Largely a success","Largely a failure"], items:[
      {t:"Settling the Åland Islands dispute between Sweden and Finland (1921)", b:0, why:"Both sides accepted the League’s decision, which gave Finland the islands with guarantees of self-rule."},
      {t:"Issuing “Nansen passports” so that stateless refugees could travel (1922)", b:0, why:"Dozens of states recognized them, and hundreds of thousands of refugees used them."},
      {t:"Fighting epidemics through its health organization", b:0, why:"Its health work on disease reporting and prevention is widely judged a success."},
      {t:"Responding to Japan’s seizure of Manchuria (1931–33)", b:1, why:"The League adopted the critical Lytton Report, but didn’t reverse the occupation, and Japan left."},
      {t:"Sanctions against Italy for invading Ethiopia (1935–36)", b:1, why:"The sanctions left out oil, Italy conquered Ethiopia, and the sanctions were dropped in 1936."},
      {t:"Keeping Germany committed after 1933", b:1, why:"Germany left the League in 1933 and rearmed."}
    ]},
    {id:"e4u1-l7-x2", after:5, type:"order", q:"Put these events of the 1930s in time order, earliest first.", items:[
      {t:"Officers stage the Mukden incident; Japan occupies Manchuria", why:"From September 18, 1931."},
      {t:"Hitler becomes chancellor of Germany", why:"January 1933."},
      {t:"Japan announces it will leave the League after the Lytton Report", why:"1933."},
      {t:"Italy invades Ethiopia", why:"1935."},
      {t:"German troops enter the Rhineland", why:"1936."},
      {t:"Britain and France accept Germany’s takeover of the Sudetenland at Munich", why:"September 1938."},
      {t:"Germany and the Soviet Union sign a pact", why:"August 1939, days before Germany invaded Poland."}
    ]},
    {id:"e4u1-l2-x8", after:5, type:"explain", q:"Explain how collective security was meant to work under the League of Nations, and how it differs from an alliance. Then explain how Italy’s invasion of Ethiopia or Japan’s occupation of Manchuria showed its weakness.", size:"3–5 sentences", hint:"Think about the neighborhood promise, and who had to keep it.", model:"Under collective security, every member treats aggression against any member as an attack on all, even if the aggressor is itself a member. An alliance is different: it faces a known outside threat. In the Covenant, members promised to respect each other’s territory (Article 10) and to cut trade with any member that went to war illegally (Article 16). But the League relied on its members to act, and great powers often wouldn’t. When Italy invaded Ethiopia in 1935, the sanctions left out oil and failed. When the League criticized Japan over Manchuria, Japan simply left.", points:["Says aggression against one member counts as an attack on all, even by a member","Contrasts this with an alliance against a known outside threat","Explains that the League depended on its members, especially great powers, to act","Uses Ethiopia or Manchuria as evidence"]}
   ],
   apply:{intro:"Compare the League’s rulebook with the United Nations’ rulebook, and practice a seminar argument. Use official or university sources.", tasks:[
     {t:"Compare two rulebooks for peace", how:["Find the Covenant of the League of Nations (Articles 10 and 16) in a university document collection, and the UN Charter (Article 2, paragraph 4, and Article 27) on un.org.","For each, note what members promise and who decides when sanctions or force are used.","Write two sentences on what the UN’s designers changed, and why."], write:"League: members promise… who decides… UN: members promise… who decides… What changed and why…"},
     {t:"Seminar paragraph", how:["Choose one question and write a paragraph (about 150 words) you could say in a seminar.","1. Was the League of Nations a failure, or did it change international politics in ways that lasted?","2. Was appeasement a mistake, or the best choice available at the time?"], write:"Question chosen… My argument… Evidence… What someone who disagrees would say…"}
   ], proof:"A comparison of the League’s and the UN’s rules on sanctions and force. A seminar paragraph with an argument, evidence and a counter-argument."},
   read:[
     {book:"owh2", where:"Chapter 12 “The Interwar Period”, sections 12.1 “Recovering from World War I”, 12.3 “The Great Depression” and 12.4 “Old Empires and New Colonies”, and Chapter 13, section 13.1 “An Unstable Peace”", note:"Read it after this lesson. Section 13.1 covers Japan’s expansion from 1931."}
   ]
  },
  /* ===================== LESSON 5 · The Second World War ===================== */
  {id:"e4u1-l8", title:"The Second World War in Europe and the Asia-Pacific, 1937–1945", minutes:85,
   hook:{q:"For people in China, in which year did full-scale war with Japan begin?", options:["1931","1937","1939","1941"], answer:1, reveal:"**1937.** Japan had occupied Manchuria in 1931, and full-scale war followed a clash near Beijing in July 1937. That is two years before Germany invaded Poland, the usual European start date of 1939. For the United States, the war began in December 1941. So “when did the Second World War begin?” has more than one honest answer. This lesson follows the war in Europe and in the Asia-Pacific, and shows how to write about its most painful and disputed events."},
   goals:[
     "Explain why the war has different start dates and names in different regions",
     "Outline the war in Europe, including the Holocaust, and the war in the Asia-Pacific",
     "Report a disputed death toll with a range and sources, without averaging",
     "Explain the debate about why Japan surrendered, and the legacy of the war crimes tribunals"
   ],
   learn:[
    {h:"When did the war begin?", body:[
      {lead:"Ask “when did the Second World War begin?” in Warsaw, Beijing and Washington, and you may hear three different years."},
      "In Europe the usual date is 1939, when Germany invaded Poland. In China, full-scale war with Japan began in 1937, and Japan had occupied Manchuria in 1931. For the United States the war began in December 1941. The two wars merged that month, when Japan attacked US and European territories in Asia and the Pacific.",
      "Names differ too. “The Pacific War” stresses the US–Japan war from 1941, and can hide the war in China and Southeast Asia. So many scholars say “Asia-Pacific War”. Some in Japan say “Fifteen Years’ War”, counting from 1931. In China the war is called the War of Resistance against Japan.",
      {fig:'<svg viewBox="0 0 340 474"><text x="121" y="28" text-anchor="middle">Europe and Africa</text><text x="265" y="28" text-anchor="middle">Asia-Pacific</text><rect class="d-panel" x="52" y="40" width="138" height="404" rx="6"/><rect class="d-panel" x="196" y="40" width="138" height="404" rx="6"/><rect class="d-gold" x="56" y="326" width="130" height="36" rx="4"/><rect class="d-gold" x="200" y="246" width="130" height="36" rx="4"/><text x="26" y="64" text-anchor="middle">1914</text><text class="s" x="60" y="60">War in Europe,</text><text class="s" x="60" y="76">then worldwide</text><text class="s" x="204" y="60">Japan takes</text><text class="s" x="204" y="76">Qingdao</text><text x="26" y="104" text-anchor="middle">1919</text><text class="s" x="60" y="100">Versailles;</text><text class="s" x="60" y="116">League (1920)</text><text class="s" x="204" y="100">Shandong to</text><text class="s" x="204" y="116">Japan; May Fourth</text><text x="26" y="144" text-anchor="middle">1929</text><text class="s" x="60" y="140">Great Depression</text><text class="s" x="60" y="156">begins</text><text class="s" x="204" y="140">Silk, rice, rubber</text><text class="s" x="204" y="156">prices collapse</text><text x="26" y="184" text-anchor="middle">1931</text><text class="s" x="204" y="180">Japan seizes</text><text class="s" x="204" y="196">Manchuria</text><text x="26" y="224" text-anchor="middle">1935</text><text class="s" x="60" y="220">Italy invades</text><text class="s" x="60" y="236">Ethiopia</text><text x="26" y="264" text-anchor="middle">1937</text><text class="s" x="204" y="260">Full-scale war</text><text class="s" x="204" y="276">Japan–China</text><text x="26" y="304" text-anchor="middle">1938</text><text class="s" x="60" y="300">Munich</text><text class="s" x="60" y="316">agreement</text><text x="26" y="344" text-anchor="middle">1939</text><text class="s" x="60" y="340">Germany invades</text><text class="s" x="60" y="356">Poland</text><text x="26" y="384" text-anchor="middle">1941</text><text class="s" x="60" y="380">Germany invades</text><text class="s" x="60" y="396">the USSR</text><text class="s" x="204" y="380">Pearl Harbor,</text><text class="s" x="204" y="396">Malaya, Hong Kong</text><text x="26" y="424" text-anchor="middle">1945</text><text class="s" x="60" y="420">Germany</text><text class="s" x="60" y="436">surrenders, May</text><text class="s" x="204" y="420">Atomic bombs;</text><text class="s" x="204" y="436">surrender, Aug–Sep</text><text class="s" x="170" y="466" text-anchor="middle">Shaded: when “the war” began, by region.</text></svg>', alt:"A timeline from 1914 to 1945 in two columns: Europe and Africa on the left, the Asia-Pacific on the right. 1914: war in Europe, then worldwide. Japan takes Qingdao. 1919: Versailles and the League. Shandong is given to Japan, and the May Fourth protests follow. 1929: the Great Depression begins. Silk, rice and rubber prices collapse. 1931: Japan seizes Manchuria. 1935: Italy invades Ethiopia. 1937, shaded: full-scale war between Japan and China. 1938: the Munich agreement. 1939, shaded: Germany invades Poland. 1941: Germany invades the USSR. Pearl Harbor, Malaya and Hong Kong are attacked. 1945: Germany surrenders in May. Atomic bombs fall, and Japan surrenders in August and September. The shading shows that the war began at different times in different regions.", cap:"Two wars that merged in 1941. In China, the war began in 1937 (some date it from 1931); in Europe, in 1939."},
      {h:"Your turn 1"},
      "Use the timeline “Europe and Africa / Asia-Pacific” and the text. Answer in your notes. The answers are at the start of the next part.",
      {ol:[
        "Which shaded event comes first: the start of war in Europe or in the Asia-Pacific? By how many years?",
        "What happened in 1941 in each region?",
        "A book is titled *The Second World War, 1939–1945*. Which region does that choice of dates center?"
      ]}
    ]},
    {h:"The war in Europe", body:[
      "**Answers to Your turn 1.** (1) The Asia-Pacific: full-scale war between Japan and China began in 1937, two years before Germany invaded Poland in 1939. (2) Germany invaded the Soviet Union; Japan attacked Pearl Harbor, Malaya and Hong Kong. (3) Europe: 1939 is the European start date.",
      "Germany invaded Poland on September 1, 1939, nine days after signing its pact with the Soviet Union. Britain and France declared war two days later. In 1940 Germany conquered much of western Europe, including France.",
      "On June 22, 1941, Germany invaded the Soviet Union. Most of the fighting and dying in Europe took place on this Eastern Front. Germany surrendered in May 1945.",
      "The Nazi regime also waged a war of racial murder. In the words of the US Holocaust Memorial Museum, the [[holocaust|Holocaust]] was “the systematic, state-sponsored persecution and murder of six million Jews” by Nazi Germany and its collaborators. The regime also murdered Roma, disabled people, Soviet prisoners of war and many others."
    ]},
    {h:"The war in the Asia-Pacific", body:[
      "After July 1937, Japan’s armies took much of eastern China, including Nanjing in December 1937. China’s government kept fighting from the interior. In 1940 Japan joined Germany and Italy in the Tripartite Pact and moved troops into northern French Indochina. In July 1941 it moved into southern Indochina, and the United States, Britain and the Netherlands then cut off Japan’s oil.",
      "On December 7–8, 1941, Japan attacked Pearl Harbor, Malaya, Hong Kong and the Philippines. It soon ruled most of Southeast Asia and called its empire a “Greater East Asia Co-Prosperity Sphere”. Occupation brought forced labor (as on the Burma–Thailand railway), massacres and famine. It also brought the system of military brothels whose victims are known as “comfort women”. In the 1993 Kōno Statement, Japan’s government acknowledged the military’s involvement and apologized. Disputes over responsibility and redress continue, especially between Japan and South Korea.",
      "In some colonies, such as Indonesia and Burma, the occupation authorities armed and organized nationalist groups. After 1945 those groups fought the returning European powers (Lesson 9).",
      "When Japanese forces took Nanjing in December 1937, they killed large numbers of prisoners and civilians and committed mass rape. Historians agree that a mass atrocity took place. The death toll is disputed. The next part shows how to write about it."
    ]},
    {h:"Reporting a disputed number: Nanjing", body:[
      {ex:"**Task:** Write one accurate sentence about the dead at Nanjing in 1937–38 for a seminar paper.\n1. First I separate what is agreed from what is disputed, because they need different wording. Historians agree that Japanese forces committed mass killings of prisoners and civilians, and mass rape. Japan’s foreign ministry says the killing of non-combatants “cannot be denied”.\n2. Next I attach each figure to its source, because a number without an author can’t be checked. The historian Hata Ikuhiko estimates about 40,000 dead. Kasahara Tokushi says well over 100,000 and possibly around 200,000. The Tokyo tribunal’s judgment (1948) says over 200,000. China’s official figure is 300,000. Japan’s government says the number is hard to determine.", label:"Worked example: reporting a disputed death toll"}, {ex:"3. Then I ask why estimates differ. They cover different periods and areas, count soldiers killed after capture differently, and rely on incomplete records.", label:"Worked example, continued"}, {ex:"**Result:** “Historians agree that Japanese forces carried out mass killings and rapes after taking Nanjing in December 1937. Estimates of the dead depend on the period, area and groups counted, from about 40,000 (Hata) to over 200,000 (the Tokyo tribunal); China’s official figure is 300,000.”\n**Common mistake:** averaging the estimates, or quoting one without its source. Figures built on different definitions can’t be averaged.", label:"Worked example, continued"},
      {h:"Your turn 2"},
      "A student wrote: “Exactly 150,000 people died at Nanjing, which is the average of the estimates.” Rewrite it in 2 or 3 sentences. Check your writing against this list:",
      {list:[
        "It states the agreed fact: a mass atrocity took place.",
        "It gives a range, not one exact number.",
        "It names a source for each figure it uses.",
        "It does not average the estimates, and says why."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"How the war ended", body:[
      "**Model answer to Your turn 2.** Historians agree that Japanese forces committed mass killings and rapes at Nanjing in 1937–38. Estimates of the dead range from about 40,000 (Hata) to over 200,000 (the Tokyo tribunal), and China’s official figure is 300,000. The estimates count different periods, areas and groups, so an average of them would mean nothing.",
      "On August 6, 1945, the United States dropped an [[atomic-bombings|atomic bomb]] on Hiroshima. The city estimates that about 140,000 people had died by the end of 1945. The Soviet Union declared war on Japan on August 8 and invaded Manchuria. On August 9 a second bomb hit Nagasaki, where 73,884 had died by the end of 1945, by the city’s count. Japan announced its surrender on August 15 and signed it on September 2.",
      "Why did Japan surrender when it did? Many accounts stress the atomic bombs. Tsuyoshi Hasegawa’s *Racing the Enemy* (2005) argues that the Soviet declaration of war was at least as decisive. It ended the Japanese leaders’ hope that Moscow would help them get better peace terms. The debate continues.",
      "Estimates of all deaths in the war vary widely. Britannica gives 35 to 60 million, and others are higher. The US National WWII Museum estimates about 20 million deaths in China and 24 million in the Soviet Union.",
      {h:"Your turn 3"},
      "Which view does each piece of evidence support: **the bombs were decisive** or **Soviet entry was decisive**? Write your answers in your notes. The answers are at the start of the next part.",
      {ol:[
        "The emperor’s surrender broadcast of August 15 spoke of the enemy’s “new and most cruel bomb”.",
        "Japan’s leaders had hoped the Soviet Union would help them get better peace terms.",
        "On August 17 the emperor’s message to the armed forces gave the Soviet entry into the war as a reason to stop fighting."
      ]}
    ]},
    {h:"Trials and a new order", body:[
      "**Answers to Your turn 3.** (1) The bombs. (2) Soviet entry: once Moscow declared war, that hope was gone. (3) Soviet entry. Hasegawa uses evidence like (2) and (3); others stress evidence like (1). Most historians now say both mattered and disagree about the weight of each.",
      "The winners held [[war-crimes-tribunals|war crimes tribunals]] at Nuremberg (1945–46) and Tokyo (1946–48). They tried German and Japanese leaders for war crimes and for two charges that were new: **crimes against peace** (planning a war of aggression, building on the Kellogg–Briand Pact of 1928) and [[crimes-against-humanity|crimes against humanity]].",
      "Critics called the trials “victors’ justice”, because only the defeated were tried. At Tokyo, the Indian judge Radhabinod Pal wrote a dissent: he would have acquitted all the accused. Still, the charges of the tribunals fed into today’s international criminal law.",
      "To avoid the failures of the 1930s, the winners also built new institutions. At Bretton Woods in 1944 they designed the International Monetary Fund and the World Bank, to keep money and trade stable. In 1945 they founded the United Nations. This time the great powers had permanent seats and a veto, so that they would stay inside."
    ]},
    {h:"Common misconceptions", body:[
      {list:[
        "“**The Second World War began everywhere in 1939.**” In China full-scale war began in 1937, and Japan occupied Manchuria in 1931.",
        "“**The atomic bombs alone ended the war, as all historians agree.**” Many historians give Soviet entry an equal or greater role; the debate continues.",
        "“**If a death toll is disputed, nothing can be known.**” The event can be established while the number is uncertain. Report the agreed fact, then the range with sources."
      ]},
      {key:"The Second World War was two regional wars that merged in 1941. Writing about it well means dating carefully, naming sources, and separating established facts from disputed numbers."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["holocaust","atomic-bombings","war-crimes-tribunals","crimes-against-humanity"]}
    ]}
   ],
   try:[
    {id:"e4u1-l8-x1", after:0, type:"mcq", q:"Some people in Japan call the war the “Fifteen Years’ War”. From which event does that name count?", options:[
      {t:"Japan’s occupation of Manchuria in 1931", ok:true, why:"Right. Fifteen years from 1931 to 1945 links Manchuria, the war in China and the Pacific War as one war."},
      {t:"Germany’s invasion of Poland in 1939", why:"That is the European start date. 1939 to 1945 is six years, not fifteen."},
      {t:"The attack on Pearl Harbor in 1941", why:"That is the start of the US–Japan war. 1941 to 1945 is four years."},
      {t:"The Treaty of Versailles in 1919", why:"Versailles ended the First World War; it is not the start of this name’s count."}
    ]},
    {id:"e4u1-l2-x5", after:2, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"The Treaty of Versailles is signed", why:"June 28, 1919."},
      {t:"The Washington Naval Conference ends", why:"1922."},
      {t:"The Wall Street crash", why:"October 1929."},
      {t:"The Mukden incident; Japan occupies Manchuria", why:"From September 18, 1931."},
      {t:"Italy invades Ethiopia", why:"October 1935."},
      {t:"Full-scale war between Japan and China begins", why:"July 1937."},
      {t:"The Munich agreement", why:"September 1938."},
      {t:"Germany invades Poland", why:"September 1, 1939."},
      {t:"Japan attacks Pearl Harbor and Malaya", why:"December 7–8, 1941."}
    ]},
    {id:"e4u1-l2-x6", after:4, type:"mcq", q:"A classmate writes: “Historians agree that the atomic bombs alone made Japan surrender.” What is the best correction?", options:[
      {t:"Historians disagree; the Soviet entry may have mattered as much.", ok:true, why:"Right. Some, such as Tsuyoshi Hasegawa, argue that the Soviet declaration of war on August 8 was at least as decisive. A careful sentence reports a live debate as one."},
      {t:"Historians agree that the bombs played no role at all in the decision.", why:"That replaces one false agreement with another. The bombs are part of every account; the debate is about their weight."},
      {t:"Japan surrendered before the bombs were dropped.", why:"The bombs fell on August 6 and 9; surrender was announced on August 15."},
      {t:"Japan never formally surrendered.", why:"Japan signed the surrender on September 2, 1945."}
    ]},
    {id:"e4u1-l8-x2", after:5, type:"match", q:"Match each name to what it refers to.", pairs:[
      ["The Holocaust","The Nazi state’s murder of six million Jews","The US Holocaust Memorial Museum calls it systematic and state-sponsored."],
      ["The Kōno Statement (1993)","Japan’s government acknowledged the military’s involvement in the “comfort women” system and apologized","Disputes over responsibility and redress continue."],
      ["The Tokyo tribunal (1946–48)","Tried Japanese leaders for war crimes and crimes against peace","It was the Asian counterpart to Nuremberg."],
      ["Radhabinod Pal","An Indian judge who dissented at Tokyo","He would have acquitted all the accused, calling the trial victors’ justice."],
      ["Tsuyoshi Hasegawa","Argued that Soviet entry was at least as decisive as the bombs","*Racing the Enemy* (2005)."]
    ]},
    {id:"e4u1-l2-x7", after:5, type:"spot", q:"Hana is checking a summary of the war in Asia. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"Officers of Japan’s Kwantung Army staged the Mukden railway explosion in 1931.", flag:false, why:"Correct. Historians agree on this (Lesson 4)."},
      " ",
      {t:"The war between Japan and China only began in December 1941.", flag:true, why:"Wrong. Full-scale war began in July 1937; Japan had occupied Manchuria from 1931."},
      " ",
      {t:"Historians agree that a mass atrocity took place at Nanjing, while the death toll is disputed.", flag:false, why:"Correct. Estimates range widely, but the atrocity itself is established."},
      " ",
      {t:"The Racial Equality Proposal was rejected by a majority vote.", flag:true, why:"Wrong. A majority (11 of 17) voted for it; the chair ruled that unanimity was required (Lesson 3)."},
      " ",
      {t:"Japan signed the surrender on September 2, 1945.", flag:false, why:"Correct."},
      " ",
      {t:"The Tokyo tribunal tried Japanese leaders between 1946 and 1948.", flag:false, why:"Correct."}
    ]}
   ],
   apply:{intro:"Look at how the war is remembered, and practice writing about it carefully. Use official museum or memorial websites, and note the date of each page you use.", tasks:[
     {t:"How the war is remembered", how:["Choose two official museum or memorial websites about the Second World War: one in the Asia-Pacific and one elsewhere. For example, use a national war museum, a peace museum, or a memorial for a massacre or a battle.","Note which dates each uses for the war, which events it puts first and which words it uses for them.","Describe the differences without judging which memory is “correct”."], write:"Site 1… dates used… events stressed… key words… Site 2… dates… events… words… Differences…"},
     {t:"Seminar paragraph", how:["Choose one question and write a paragraph (about 150 words) you could say in a seminar.","1. Why does it matter whether we date the Second World War from 1931, 1937, 1939 or 1941?","2. Were the Tokyo and Nuremberg tribunals justice or “victors’ justice”? Give both sides."], write:"Question chosen… My argument… Evidence… What someone who disagrees would say…"}
   ], proof:"Notes comparing how two memorial sites present the war. A seminar paragraph with an argument, evidence and a counter-argument."},
   read:[
     {book:"owh2", where:"Chapter 13 “The Causes and Consequences of World War II”, sections 13.2 “Theaters of War” and 13.4 “Out of the Ashes”", note:"Read it after this lesson for the main campaigns and the war’s aftermath."}
   ]
  },
  /* ===================== LESSON 6 · The Cold War begins ===================== */
  {id:"e4u1-l3", title:"The Cold War begins: blocs, bombs and historians, 1945–1963", minutes:85,
   hook:{q:"How many countries had tested nuclear weapons by the end of 1964?", options:["One","Two","Five","Nine"], answer:2, reveal:"**Five:** the United States (1945), the Soviet Union (1949), Britain (1952), France (1960) and China (1964). In under twenty years, a weapon that could destroy a city spread to five states. This lesson explains how the wartime allies became rivals, how each side tried to stop the other, and how nuclear weapons changed the way states thought about war."},
   goals:[
     "Explain how the wartime alliance split into two rival blocs between 1945 and 1955",
     "Describe containment and its main tools: aid, alliances and military support",
     "Compare three schools of historians on who started the Cold War",
     "Explain deterrence, mutually assured destruction and arms control, using the Cuban Missile Crisis"
   ],
   learn:[
    {h:"From allies to rivals", body:[
      {lead:"In 1945 American and Soviet soldiers met on the Elbe River in Germany and shook hands. Within three years their governments were bitter rivals."},
      "The [[cold-war|Cold War]] was the rivalry between the United States and the Soviet Union and their allies, from the late 1940s to 1991. It was “cold” because the two **superpowers** never fought each other directly. They competed through arms, alliances, money, ideas and wars fought by others. With two powers far ahead of the rest, the world had [[bipolarity|bipolarity]]: two dominant poles.",
      "The rivalry was about ideas as well as power. On one side was Soviet-style [[communism]]: a one-party state, guided by Marxism–Leninism, that owned most of the economy in the name of a future classless society. On the other were capitalism and liberal democracy, in a US-led camp that also had many authoritarian allies.",
      "The wartime allies quarreled over Poland and Germany. Between 1945 and 1948, Soviet-backed communist parties took power across Eastern Europe. On March 5, 1946, in Fulton, Missouri, Winston Churchill said that an [[iron-curtain|“iron curtain”]] had come down across Europe “from Stettin in the Baltic to Trieste in the Adriatic”."
    ]},
    {h:"Containment", body:[
      "The US diplomat George Kennan sent his “Long Telegram” from Moscow in 1946. In 1947 he published an article in *Foreign Affairs*, signed “X”. It called for “long-term, patient but firm and vigilant containment of Russian expansive tendencies”. [[containment|Containment]], stopping the spread of Soviet power and communism, became US strategy. It used several tools:",
      {list:[
        "**Aid.** The Truman Doctrine (March 1947) promised help to Greece and Turkey against communist pressure. The Marshall Plan (from 1948) gave billions of dollars for Europe’s recovery.",
        "**Firmness in a crisis.** When the Soviet Union blocked land routes to West Berlin (1948–49), the United States and Britain supplied the city by air for almost a year.",
        "**Alliances.** In 1949 the United States, Canada and ten Western European states founded NATO. In its Article 5, members agree that an armed attack on one is an attack on all."
      ]},
      "The Soviet Union tested its first atomic bomb in August 1949. In 1955 it formed the Warsaw Pact with its Eastern European allies.",
      {h:"Your turn 1"},
      "Answer in your notes. The answers are at the start of the next part.",
      {ol:[
        "Use Lesson 4’s distinction. Is NATO collective security or an alliance? Give a reason.",
        "Which tool of containment was the Marshall Plan: aid, firmness or an alliance?",
        "Suggest one reason Soviet leaders might have seen the Marshall Plan as a threat."
      ]}
    ]},
    {h:"Who started it? Three schools", body:[
      "**Answers to Your turn 1.** (1) An alliance: its members face a known outside rival, the Soviet bloc, even though they promise to treat an attack on one as an attack on all. (2) Aid. (3) For example: it could pull Eastern European economies toward the West and reduce Soviet control there.",
      "Who started the Cold War? Historians have answered differently over time. The study of how interpretations of a subject change is called [[historiography]]. The Cold War is a classic case:",
      {table:[
        ["School","Main claim","Key work"],
        ["Orthodox (1940s–50s)","Soviet expansion forced the West to respond","Many early Western accounts"],
        ["Revisionist (1960s)","US pursuit of open markets and influence drove the conflict","William Appleman Williams, *The Tragedy of American Diplomacy* (1959)"],
        ["Post-revisionist (1970s)","Both sides contributed through fear and misjudgment","John Lewis Gaddis, *The United States and the Origins of the Cold War* (1972)"]
      ]},
      "After the Soviet archives opened in the 1990s, the debate went on. Gaddis (*We Now Know*, 1997) stressed Stalin’s role. Melvyn Leffler (*A Preponderance of Power*, 1992) stressed US security fears."
    ]},
    {h:"One event, three schools", body:[
      {ex:"**Task:** Show how the three schools read one event: the Truman Doctrine of March 1947.\n1. First I state the event neutrally. Truman asked Congress for aid to Greece and Turkey, to support “free peoples” resisting armed minorities or outside pressure.\n2. The orthodox reading: a defensive answer to Soviet pressure on Turkey and to a communist-led uprising in Greece.", label:"Worked example: one event, three schools"}, {ex:"3. The revisionist reading, following Williams: talk of freedom built support at home for an open, US-led world economy, and overstated Moscow’s role in Greece.\n4. The post-revisionist reading, following Gaddis (1972): both sides acted from fear. Washington’s sweeping language raised the stakes; Soviet moves in Eastern Europe made the fear understandable.", label:"Worked example, continued"}, {ex:"**Result:** three lines in your notes, each naming the school and an author (“a revisionist reading would say…”), then the evidence it relies on.\n**Common mistake:** treating the newest school as the winner. Each school still has defenders.", label:"Worked example, continued"},
      {h:"Your turn 2"},
      "Which school does each invented sentence belong to: **orthodox**, **revisionist** or **post-revisionist**? Write your answers in your notes. The answers are at the start of the next part.",
      {ol:[
        "“Stalin’s grab for Eastern Europe left Washington no choice but to resist.”",
        "“Each side read the other’s defensive moves as aggression, and fear fed on fear.”",
        "“American business needed open markets in Europe, and the Marshall Plan opened them.”",
        "“Neither capital wanted a long conflict, but misunderstanding made one.”"
      ]}
    ]},
    {h:"The bomb changes strategy", body:[
      "**Answers to Your turn 2.** (1) Orthodox: Soviet expansion forced a response. (2) Post-revisionist: mutual fear. (3) Revisionist: US economic aims. (4) Post-revisionist: both sides, through misjudgment.",
      "The nuclear club grew fast. In *The Absolute Weapon* (1946), the strategist Bernard Brodie wrote: “Thus far the chief purpose of our military establishment has been to win wars. From now on its chief purpose must be to avert them.”",
      {fig:'<svg viewBox="0 0 340 190"><text x="170" y="20" text-anchor="middle">First nuclear tests</text><path class="d-ink" d="M20 100 L320 100" stroke-width="2" fill="none"/><circle class="d-lup" cx="30" cy="100" r="7" stroke-width="2"/><circle class="d-rose" cx="86" cy="100" r="7" stroke-width="2"/><circle class="d-lup" cx="128" cy="100" r="7" stroke-width="2"/><circle class="d-sage" cx="240" cy="100" r="7" stroke-width="2"/><circle class="d-gold" cx="296" cy="100" r="7" stroke-width="2"/><text x="30" y="70" text-anchor="middle">US</text><text class="s" x="30" y="86" text-anchor="middle">1945</text><text x="86" y="128" text-anchor="middle">USSR</text><text class="s" x="86" y="144" text-anchor="middle">1949</text><text x="128" y="70" text-anchor="middle">UK</text><text class="s" x="128" y="86" text-anchor="middle">1952</text><text x="240" y="128" text-anchor="middle">France</text><text class="s" x="240" y="144" text-anchor="middle">1960</text><text x="296" y="70" text-anchor="middle">China</text><text class="s" x="296" y="86" text-anchor="middle">1964</text><text class="s" x="170" y="178" text-anchor="middle">Five nuclear-armed states in under 20 years</text></svg>', alt:"A timeline from 1945 to 1964 with five dots: the United States in 1945, the Soviet Union in 1949, the United Kingdom in 1952, France in 1960 and China in 1964. A note says there were five nuclear-armed states in under 20 years.", cap:"The first test by each of the five states that had nuclear weapons by 1964."},
      "Nuclear weapons made [[deterrence]] central: preventing an attack by threatening costs the other side won’t accept. By the 1960s each superpower could strike back after any attack. This situation is called [[mutually-assured-destruction|mutually assured destruction]] (MAD): a nuclear war would destroy both sides, so neither should start one.",
      "The closest the world came to nuclear war was the Cuban Missile Crisis of October 1962. The Soviet Union secretly placed nuclear missiles in Cuba, close to the United States. After thirteen tense days, Moscow agreed to remove them. Washington promised not to invade Cuba and secretly agreed to remove its own missiles from Turkey.",
      "The Pacific lived the nuclear age directly. The United States tested weapons in the Marshall Islands from 1946 to 1958. In 1954 fallout from a test at Bikini sickened the crew of the Japanese fishing boat *Daigo Fukuryū Maru*. Britain and France also tested in the Pacific. In 1967 Japan’s government set out its Three Non-Nuclear Principles: not to possess, produce or allow the entry of nuclear weapons."
    ]},
    {h:"Arms control", body:[
      "The crisis frightened both sides into talking. [[arms-control|Arms control]] means agreements between rivals to limit weapons, ban tests or check what each side has, even while the rivalry continues. **Disarmament** goes further: it aims to reduce weapons or remove them altogether. Thomas Schelling and Morton Halperin (*Strategy and Arms Control*, 1961) argued that enemies share an interest in avoiding war by accident or misjudgment.",
      {table:[
        ["Year","Agreement","What it did"],
        ["1963","Hotline; Partial Test Ban Treaty","A direct line between the two capitals; no tests in the air, in space or under water"],
        ["1968","Non-Proliferation Treaty","States without nuclear weapons agree not to get them (in force 1970)"],
        ["1972","SALT I and the Anti-Ballistic Missile Treaty","Limits on long-range missiles and missile defenses"],
        ["1987","INF Treaty","Removed a whole class of ground-launched missiles"]
      ]}
    ]},
    {h:"Your turn: read the table", body:[
      {h:"Your turn 3"},
      "Use the table of agreements. Answer in your notes. The answers are at the start of the next part.",
      {ol:[
        "Which agreement limited nuclear testing?",
        "Which agreement removed a whole class of weapons? Is that closer to arms control or to disarmament?",
        "How many years after the Cuban Missile Crisis was the hotline set up?",
        "Which agreement is about countries that do not yet have nuclear weapons?"
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answers to Your turn 3.** (1) The Partial Test Ban Treaty (1963). (2) The INF Treaty (1987). Removing a class of weapons goes toward disarmament, though it was agreed while the rivalry continued. (3) One year: 1962 to 1963. (4) The Non-Proliferation Treaty (1968).",
      {list:[
        "“**The Cold War had no fighting.**” The superpowers never fought each other directly, but wars in Asia, Africa and Latin America killed millions (Lesson 7).",
        "“**Arms control means the rivals trust each other.**” Rivals limit weapons because they distrust each other and fear accidents.",
        "“**Historians agree on who started it.**” Orthodox, revisionist and post-revisionist readings all still have defenders."
      ]},
      {key:"Within ten years of 1945, the world split into two armed blocs. Nuclear weapons made deterrence central and pushed rivals toward arms control."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["cold-war","bipolarity","communism","iron-curtain","containment"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["historiography","deterrence","mutually-assured-destruction","arms-control"]}
    ]}
   ],
   try:[
    {id:"e4u1-l3-x1", after:1, type:"mcq", q:"“The main element of any United States policy toward the Soviet Union must be that of a long-term, patient but firm and vigilant containment of Russian expansive tendencies.” Who wrote this, and what policy did it name?", options:[
      {t:"George Kennan, in his 1947 “X” article; it named containment", ok:true, why:"Right. Kennan’s article in *Foreign Affairs* gave US Cold War strategy its name."},
      {t:"Winston Churchill, in his 1946 Fulton speech; it named the iron curtain", why:"Churchill’s speech described Europe’s division with the image of an iron curtain. The quotation about containment is Kennan’s."},
      {t:"President Truman, in March 1947; it named the Marshall Plan", why:"Truman’s 1947 speech launched the Truman Doctrine of aid to Greece and Turkey. The Marshall Plan is named after George Marshall, and the quotation is Kennan’s."},
      {t:"Joseph Stalin, in 1948; it named the Berlin blockade", why:"Stalin led the Soviet Union, the country this policy was aimed at. The quotation is Kennan’s."}
    ]},
    {id:"e4u1-l3-x5", after:2, type:"mcq", q:"A historian argues that the Cold War began mainly because the United States sought open markets and influence around the world. Which school does this argument belong to?", options:[
      {t:"Revisionist", ok:true, why:"Right. Revisionists such as William Appleman Williams (1959) stressed US economic expansion."},
      {t:"Orthodox", why:"Orthodox accounts blamed Soviet expansion, the opposite emphasis."},
      {t:"Post-revisionist", why:"Post-revisionists, such as Gaddis in 1972, spread responsibility across both sides and stressed misjudgment."},
      {t:"Containment", why:"Containment was a US strategy, not a school of historians."}
    ]},
    {id:"e4u1-l3-x11", after:5, type:"mcq", q:"In 1946 Bernard Brodie wrote that the military’s chief purpose “must be to avert” wars. Which idea was he pointing to?", options:[
      {t:"Deterrence: preventing war by threatening costs the other side won’t accept", ok:true, why:"Right. With nuclear weapons, winning a war mattered less than making sure it never started."},
      {t:"Containment: stopping the spread of Soviet power", why:"Containment was Kennan’s strategy (1947). Brodie was writing about what nuclear weapons did to the purpose of armed forces."},
      {t:"Disarmament: removing all weapons", why:"Brodie expected states to keep nuclear weapons. His point was that their main use would be to prevent war."},
      {t:"Historiography: how historians change their views", why:"Historiography is about how interpretations change, not about military strategy."}
    ]},
    {id:"e4u1-l3-x10", after:5, type:"sort", q:"Sort each example by the idea it shows.", buckets:["Deterrence","Arms control","Containment"], items:[
      {t:"Each superpower keeps enough missiles to strike back after any attack.", b:0, why:"Threatening unacceptable costs to prevent an attack is deterrence."},
      {t:"Rivals agree to stop testing nuclear weapons in the air.", b:1, why:"A limit agreed between rivals is arms control, like the 1963 Partial Test Ban Treaty."},
      {t:"The United States gives aid so that Western Europe recovers and resists communism.", b:2, why:"Using aid to stop the spread of Soviet influence is containment, like the Marshall Plan."},
      {t:"Washington and Moscow set up a direct line to talk in a crisis.", b:1, why:"The 1963 hotline was an arms-control step to avoid war by accident."},
      {t:"Twelve states form an alliance to resist Soviet pressure in Europe.", b:2, why:"NATO (1949) was a tool of containment."},
      {t:"A leader warns that any attack will be answered with overwhelming force.", b:0, why:"A threat meant to prevent an attack is deterrence."}
    ]},
    {id:"e4u1-l3-x9", after:5, type:"order", q:"Put these early Cold War events in time order, earliest first.", items:[
      {t:"Churchill’s “iron curtain” speech", why:"March 5, 1946."},
      {t:"The Truman Doctrine", why:"March 1947."},
      {t:"The Soviet blockade of West Berlin begins", why:"1948; the airlift lasted into 1949."},
      {t:"NATO is founded", why:"1949."},
      {t:"The Warsaw Pact is formed", why:"1955."},
      {t:"The Cuban Missile Crisis", why:"October 1962."},
      {t:"The Partial Test Ban Treaty", why:"1963."}
    ]}
   ],
   apply:{intro:"Read two famous Cold War texts the way historians do: who wrote this, for whom, when, and what does it show?", tasks:[
     {t:"Two famous framings", how:["Read the opening of Churchill’s 1946 “Sinews of Peace” speech and the opening of Kennan’s 1947 article “The Sources of Soviet Conduct”. Both are free online from official or university sites.","Note the key images and words each uses for the Soviet Union and for the West.","Write how a revisionist historian might read each text."], write:"Churchill’s key phrases… Kennan’s key phrases… A revisionist reading…"},
     {t:"Seminar paragraph", how:["Choose one question and write a paragraph (about 150 words) you could say in a seminar.","1. Who was more responsible for the start of the Cold War? Use two schools.","2. Did nuclear weapons make the Cold War more dangerous, or did they keep it cold?"], write:"Question chosen… My argument… Evidence… What someone who disagrees would say…"}
   ], proof:"A comparison of two founding Cold War texts. A seminar paragraph with an argument, evidence and a counter-argument."},
   read:[
     {book:"owh2", where:"Chapter 14 “Cold War Conflicts”, section 14.1 “The Cold War Begins”", note:"Read it after this lesson for more on Europe’s division and the arms race."},
     {book:"ospol", where:"Chapter 14 “International Relations”, section 14.4 “Using Levels of Analysis to Understand Conflict”", note:"Optional: the Cuban Missile Crisis seen at three levels."}
   ]
  },
  /* ===================== LESSON 7 · The Cold War in Asia ===================== */
  {id:"e4u1-l9", title:"The Cold War in Asia: revolution, Korea and Vietnam", minutes:85,
   hook:{q:"Did the Korean War ever formally end?", options:["Yes, with a peace treaty in 1953","Yes, with a UN agreement in 1991","No: the fighting stopped with an armistice in 1953, and no peace treaty has been signed","Yes, with a treaty signed in 2018"], answer:2, reveal:"**No.** The armistice signed at Panmunjom on July 27, 1953, stopped the fighting and created the Demilitarized Zone. But it is a military ceasefire, not a peace treaty. As of December 2026 no peace treaty has been signed. The leaders of the two Koreas pledged in 2018 to work toward one. This lesson shows that in Asia the Cold War was not cold at all."},
   goals:[
     "Explain the Chinese revolution, the Korean War and the wars in Vietnam as both Cold War and local conflicts",
     "Weigh the evidence on how the Korean War began",
     "Test the “proxy war” label against who took the key decisions",
     "Describe the San Francisco system and explain why US alliances in Asia differ from NATO"
   ],
   learn:[
    {h:"Revolution in China", body:[
      {lead:"In Europe the Cold War was mostly a standoff. In Asia it brought revolution and some of the century’s deadliest wars."},
      "China’s civil war between the Nationalists and the Communists resumed after Japan’s defeat in 1945. Mao Zedong’s Communists won. Mao proclaimed the **People’s Republic of China** on October 1, 1949. The Nationalist government of the Republic of China, under Chiang Kai-shek, moved to Taiwan. In February 1950 China and the Soviet Union signed a treaty of alliance.",
      "So by 1950 the world’s largest country by population was communist, and allied with Moscow. In Washington, many people asked who had “lost China”. That fear shaped US policy in Asia for two decades."
    ]},
    {h:"The Korean War", body:[
      "Korea had been a Japanese colony since 1910. In 1945 it was divided at the 38th parallel into a Soviet zone in the north and a US zone in the south. In 1948 separate states were founded in the South and the North.",
      "On June 25, 1950, North Korean forces invaded the South. The Soviet delegate was boycotting the UN Security Council at the time, so he was not there to use the Soviet veto. The Council recommended that UN members help the South. A US-led UN Command then fought north toward the Chinese border. In October 1950 Chinese “People’s Volunteers” entered the war. The front settled near the 38th parallel, and the [[armistice]] of July 27, 1953, stopped the fighting.",
      "How did the war begin? Bruce Cumings’s *The Origins of the Korean War* (1981 and 1990) stressed its roots in a Korean civil conflict after colonial rule. Soviet documents released in the 1990s were studied by Kathryn Weathersby and others. They show that Stalin approved Kim Il-sung’s invasion plan in 1950, and that Mao agreed. Most scholars now combine the two: a civil war that outside powers turned into an international one.",
      {h:"Your turn 1"},
      "Does each fact support the view that the Korean War was a **civil war** or an **international war**? Write your answers in your notes. The answers are at the start of the next part.",
      {ol:[
        "Koreans on both sides wanted to unify the country under their own government.",
        "Stalin approved Kim Il-sung’s plan to invade the South.",
        "Chinese troops and a US-led UN Command fought each other directly.",
        "Fighting along the border had broken out between the two Korean states before June 1950."
      ]}
    ]},
    {h:"Vietnam and the domino theory", body:[
      "**Answers to Your turn 1.** (1) Civil war: Korean aims. (2) International war: a foreign leader approved the invasion. (3) International war: outside armies fought each other. (4) Civil war: Korean clashes came first. That mix is why most scholars combine the two views.",
      "On September 2, 1945, Ho Chi Minh declared Vietnam’s independence from France. France fought to return, until its defeat at Dien Bien Phu in May 1954. The Geneva Accords (July 1954) divided Vietnam for the time being at the 17th parallel, with elections planned for 1956. Those elections were never held.",
      "In April 1954 President Eisenhower described a “falling domino” principle: if one country in Southeast Asia fell to communism, its neighbors would follow. This became the [[domino-theory|domino theory]], and it was used to justify US intervention.",
      "The United States backed the South and escalated after the Gulf of Tonkin incident (August 1964). It sent combat troops from 1965, more than half a million at the peak. US forces left after the Paris Peace Accords (January 1973), and Saigon fell to North Vietnamese forces on April 30, 1975. In neighboring Cambodia, the Khmer Rouge regime (1975–79) killed huge numbers of its own people. A UN-backed court later convicted surviving leaders of genocide and crimes against humanity. Fredrik Logevall’s *Embers of War* (2012) traces how France’s colonial war became America’s."
    ]},
    {h:"Proxy wars? Testing the label", body:[
      "Wars like these are often called [[proxy-war|proxy wars]]: outside powers back opposing local sides instead of fighting each other directly. The label is useful but partial. Odd Arne Westad argues in *The Global Cold War* (2005) that local actors had their own aims, such as independence, unification and revolution. In his view, they used the superpowers as much as they were used by them.",
      {ex:"**Task:** Decide how far the war in Angola in 1975 was a proxy war.\n1. First I list the local sides, because a proxy war needs local agents. As Portugal left in 1975, three movements fought for power: the MPLA, the FNLA and UNITA.\n2. Next I list the outside backers. The Soviet Union and Cuba backed the MPLA; the United States backed the FNLA and UNITA; South Africa invaded in October 1975 against the MPLA.", label:"Worked example: testing the “proxy war” label"}, {ex:"3. Then I ask who took the key decisions, because that is the real test of a proxy. Piero Gleijeses’s archive-based *Conflicting Missions* (2002) found that Fidel Castro decided on November 4, 1975, to send Cuban troops, in response to the South African invasion. He did this without consulting Moscow.\n4. Finally I weigh the evidence against the label.", label:"Worked example, continued"}, {ex:"**Result:** “Angola in 1975 looked like a proxy war, with superpower arms on both sides. But the decisive intervention was Cuba’s own decision, and the local movements pursued their own rivalry. As Westad argues, local and regional actors used the superpowers as much as they were used.”\n**Common mistake:** reading a pattern of support as a chain of command. Who supplied whom tells you little until you know who decided.", label:"Worked example, continued"},
      {h:"Your turn 2"},
      "Apply the same test to the Vietnam War. Write 3 to 5 sentences in your notes. Check your writing against this list:",
      {list:[
        "It defines a proxy war in a few words.",
        "It names the local sides and their own aims.",
        "It names the outside backers.",
        "It asks who took the key decisions, and notes that US troops fought directly from 1965.",
        "It ends with a judgment: how far does the label fit?"
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"The San Francisco system", body:[
      "**Model answer to Your turn 2.** In a proxy war, outside powers back local sides instead of fighting each other. In Vietnam, Ho Chi Minh’s communists wanted independence and unification, and the southern government wanted to survive. The Soviet Union and China supplied the North, and the United States backed the South. But the Vietnamese made key decisions themselves, and from 1965 more than half a million US troops fought directly. So the label fits only partly: it was also a war of independence and a civil war.",
      "Japan was occupied, under US leadership, from 1945 to 1952. The **Treaty of Peace with Japan** was signed in San Francisco on September 8, 1951, by Japan and 48 Allied nations, and came into force on April 28, 1952. Neither Chinese government was invited, and neither Korean state took part. The Soviet Union attended but refused to sign.",
      "Japan gave up its claims to Korea, Taiwan, the Kuril Islands and southern Sakhalin. But the treaty did not always say to whom these territories passed. That gap is one root of disputes that remain unresolved as of December 2026. Okinawa stayed under US administration until 1972.",
      "On the same day, Japan and the United States signed a security treaty (revised in 1960). By 1954 separate US treaties also linked the Philippines, Australia and New Zealand (ANZUS), South Korea and the Republic of China on Taiwan (until 1980). Thailand was linked through the Southeast Asia Treaty Organization (SEATO, 1954–77).",
      {fig:'<svg viewBox="0 0 340 362"><text x="170" y="20" text-anchor="middle">Europe: NATO (1949), multilateral</text><path class="d-ink" d="M170 46 L213 77 L196 127 L144 127 L127 77 Z M170 46 L196 127 M170 46 L144 127 M213 77 L144 127 M213 77 L127 77 M196 127 L127 77" stroke-width="1.5" fill="none"/><circle class="d-sage" cx="170" cy="46" r="11" stroke-width="2"/><circle class="d-sage" cx="213" cy="77" r="11" stroke-width="2"/><circle class="d-sage" cx="196" cy="127" r="11" stroke-width="2"/><circle class="d-sage" cx="144" cy="127" r="11" stroke-width="2"/><circle class="d-sage" cx="127" cy="77" r="11" stroke-width="2"/><text class="s" x="170" y="160" text-anchor="middle">Every member pledged to defend every other</text><text x="170" y="190" text-anchor="middle">Asia-Pacific: hub and spokes</text><path class="d-ink" d="M170 268 L102 219 M170 268 L102 273 M170 268 L102 327 M170 268 L238 219 M170 268 L238 273 M170 268 L238 327" stroke-width="2" fill="none"/><circle class="d-gold" cx="170" cy="268" r="24" stroke-width="2"/><text x="170" y="273" text-anchor="middle">US</text><rect class="d-lup" x="6" y="204" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="54" y="224" text-anchor="middle">Japan, 1951</text><rect class="d-lup" x="6" y="258" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="54" y="278" text-anchor="middle">Thailand, 1954</text><rect class="d-lup" x="6" y="312" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="54" y="332" text-anchor="middle">Australia, NZ</text><rect class="d-lup" x="238" y="204" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="286" y="224" text-anchor="middle">S. Korea, 1953</text><rect class="d-lup" x="238" y="258" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="286" y="278" text-anchor="middle">Taiwan, 1954–80</text><rect class="d-lup" x="238" y="312" width="96" height="30" rx="6" stroke-width="2"/><text class="s" x="286" y="332" text-anchor="middle">Philippines, 1951</text><text class="s" x="170" y="358" text-anchor="middle">Each ally tied to the US, rarely to each other</text></svg>', alt:"Two diagrams. Top: NATO, founded 1949, drawn as five circles all joined to each other, because every member pledged to defend every other. Bottom: the Asia-Pacific hub and spokes, drawn as a central circle for the United States with separate lines to six boxes: Japan 1951, Thailand 1954 through SEATO, Australia and New Zealand through ANZUS 1951, South Korea 1953, Taiwan 1954 to 1980, and the Philippines 1951. The caption says each ally was tied to the United States but rarely to each other.", cap:"Two alliance designs. Thailand’s link ran through SEATO (1954–77); Australia and New Zealand’s through ANZUS (1951)."},
      "Historians such as John Dower call this mix the [[san-francisco-system|San Francisco system]]: a lenient peace treaty, separate alliances, US bases and access to the US market. Why separate “spokes” in Asia when Europe got one NATO? Victor Cha’s *Powerplay* (2016) argues that Washington chose separate alliances partly to control its allies, so that they could not drag it into wars. Others stress Asian reluctance: few of Japan’s former victims wanted to ally with Japan so soon after its empire.",
      {h:"Your turn 3"},
      "Use the diagram “Europe: NATO / Asia-Pacific: hub and spokes” and the text. Answer in your notes. The answers are at the start of the next part.",
      {ol:[
        "In NATO, is Italy linked to Norway? In the hub and spokes, is Japan linked to the Philippines by a treaty in the diagram?",
        "Which spoke ended in 1980?",
        "Give Cha’s reason and one other reason for the hub-and-spokes design."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answers to Your turn 3.** (1) Yes, all NATO members are linked to each other. No: in the diagram each Asian ally is linked only to the United States. (2) The treaty with Taiwan (1954–80). (3) Cha: Washington wanted to control allies so they could not drag it into wars. Another reason: few of Japan’s former victims wanted to ally with Japan.",
      {list:[
        "“**The Cold War was fought mainly in Europe.**” Its deadliest wars were in Asia (Korea, Vietnam, Cambodia), and in Africa and Latin America.",
        "“**Proxy wars were puppet shows run by superpowers.**” Local actors had their own goals and often used their patrons.",
        "“**The Korean War ended in 1953.**” The fighting stopped with an armistice; there is still no peace treaty."
      ]},
      {key:"In Asia the Cold War mixed superpower rivalry with civil war, revolution and the end of empire. Asking who took the key decisions is the best test of any “proxy” label."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["domino-theory","proxy-war","san-francisco-system","armistice"]}
    ]}
   ],
   try:[
    {id:"e4u1-l9-x1", after:1, type:"mcq", q:"In June 1950 the UN Security Council recommended that members help South Korea. Why did the Soviet Union not block this with its veto?", options:[
      {t:"Its delegate was boycotting the Council at the time", ok:true, why:"Right. Because he was absent, the Soviet veto was not used, and the Council could act."},
      {t:"The Soviet Union supported the US-led UN Command", why:"The Soviet Union backed North Korea; Stalin had approved Kim Il-sung’s plan."},
      {t:"The Soviet Union had no veto in 1950", why:"The five great powers had permanent seats and a veto from 1945 (Lesson 5)."},
      {t:"China used its own veto to cancel the Soviet one", why:"A veto cannot cancel another veto; any permanent member’s no vote blocks a decision."}
    ]},
    {id:"e4u1-l9-x2", after:2, type:"mcq", q:"In 1965 a US official argues: “If South Vietnam falls, Laos, Cambodia and Thailand will soon follow.” Which idea is he using?", options:[
      {t:"The domino theory", ok:true, why:"Right. Eisenhower’s “falling domino” principle (1954) held that one country falling to communism would bring down its neighbors."},
      {t:"Mutually assured destruction", why:"MAD is about nuclear forces that could destroy each other (Lesson 6), not about countries falling one by one."},
      {t:"Collective security", why:"Collective security is a promise by all members to act against any aggressor (Lesson 4). The official is predicting a chain of falls."},
      {t:"Historiography", why:"Historiography is the study of how historians’ interpretations change, not a policy argument."}
    ]},
    {id:"e4u1-l3-x8", after:3, type:"explain", q:"The worked example tested the “proxy war” label on Angola. Apply the same test to the Korean War: how far was it a proxy war, and what do Bruce Cumings and the Soviet documents each add?", size:"3–5 sentences", hint:"Whose aims started the war, who approved it, and who ended up fighting?", model:"In a proxy war, outside powers back local sides instead of fighting each other directly, so the real test is who took the key decisions. Korea fits only partly. Bruce Cumings stressed the war’s roots in a Korean civil conflict after colonial rule: Koreans on both sides had their own aim of unifying the country. Soviet documents studied by Kathryn Weathersby and others show that Stalin approved Kim Il-sung’s invasion plan in 1950 and that Mao agreed. And it didn’t stay a proxy war: US-led UN forces and Chinese troops fought each other directly. Most scholars now call it a civil war that outside powers turned into an international one.", points:["Uses the test of who took the key decisions","Gives Cumings’ point about a Korean civil conflict after colonial rule","Uses the Soviet documents: Stalin approved Kim Il-sung’s plan and Mao agreed","Notes that US-led and Chinese forces fought directly, which goes beyond a proxy war","Concludes that it was a civil war that outside powers turned into an international one"]},
    {id:"e4u1-l3-x4", after:4, type:"match", q:"Match each alliance to its description.", pairs:[
      ["NATO (1949)","An alliance in which every member promises to treat an attack on one as an attack on all","Article 5 of the North Atlantic Treaty (Lesson 6)."],
      ["Warsaw Pact (1955)","The Soviet-led alliance of Eastern European states","Formed after West Germany joined NATO."],
      ["US–Japan Security Treaty (1951)","Signed on the same day as the San Francisco Peace Treaty","Revised in 1960; the core of the US alliance with Japan."],
      ["ANZUS (1951)","Australia, New Zealand and the United States","One of the Pacific “spokes” of 1951."],
      ["SEATO (1954)","A Southeast Asian treaty organization that was dissolved in 1977","Its members included Thailand and the Philippines."]
    ]},
    {id:"e4u1-l3-x6", after:4, type:"mcq", q:"Why do US alliances in East Asia after 1951 look like a “hub and spokes” rather than one NATO-style alliance?", options:[
      {t:"The US wanted control, and many neighbors distrusted Japan.", ok:true, why:"Right. The United States signed separate treaties with each ally, partly to keep control over them, and many Asian states were reluctant to ally with Japan. Cha’s argument and regional memories of Japan’s empire both help explain the design."},
      {t:"Asian states signed no security treaties at all with the United States.", why:"Japan, South Korea, the Philippines, Australia, New Zealand and Thailand all had treaties with the United States."},
      {t:"Japan was still occupied and could sign no treaties.", why:"Japan signed the peace treaty and the security treaty on the same day in 1951."},
      {t:"NATO already covered East Asia.", why:"NATO’s treaty area is the North Atlantic, Europe and North America."}
    ]},
    {id:"e4u1-l9-x3", after:4, type:"spot", q:"Sione drafted notes on the Cold War in Asia. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"Mao proclaimed the People’s Republic of China on October 1, 1949.", flag:false, why:"Correct."},
      " ",
      {t:"The Geneva Accords of 1954 united Vietnam under one government.", flag:true, why:"Wrong. They divided Vietnam for the time being at the 17th parallel, and the planned elections were never held."},
      " ",
      {t:"Chinese troops entered the Korean War in October 1950.", flag:false, why:"Correct."},
      " ",
      {t:"Both Chinese governments signed the San Francisco Peace Treaty.", flag:true, why:"Wrong. Neither Chinese government was invited."},
      " ",
      {t:"Saigon fell to North Vietnamese forces on April 30, 1975.", flag:false, why:"Correct."},
      " ",
      {t:"Okinawa returned to Japanese administration in 1952.", flag:true, why:"Wrong. Okinawa stayed under US administration until 1972."}
    ]}
   ],
   apply:{intro:"Read Cold War documents the way historians do. The Wilson Center’s Digital Archive (digitalarchive.wilsoncenter.org) offers free translated documents from many countries’ archives.", tasks:[
     {t:"Read one declassified document", how:["In the Wilson Center Digital Archive, search a topic such as “Korean War origins” or “Vietnam War”.","Choose one short document. Note its author, who received it, its date and the archive it comes from.","Write what it shows and what it can’t tell you on its own."], write:"Document… Author and recipient, date… Archive… What it shows… What it can’t show…"},
     {t:"The spokes today", how:["Using official foreign ministry or government pages, check which of the 1951–54 Asia-Pacific treaties in this lesson are still in force today.","Note any that ended, and when.","Write the date you checked."], write:"Still in force… Ended (when)… Checked on…"}
   ], proof:"Notes on one archival document, with where it came from. A dated check of today’s alliances."},
   read:[
     {book:"owh2", where:"Chapter 14 “Cold War Conflicts”, sections 14.2 “The Spread of Communism” and 14.4 “Global Tensions and Decolonization”", note:"Read it after this lesson: 14.2 covers China, Korea and Vietnam."}
   ]
  },
  /* ===================== LESSON 8 · Détente and the end of the Cold War ===================== */
  {id:"e4u1-l10", title:"Détente and the end of the Cold War, 1960–1991", minutes:85,
   hook:{q:"In which year did a US president first visit the People’s Republic of China?", options:["1949","1972","1979","1989"], answer:1, reveal:"**1972.** Richard Nixon flew to Beijing in February 1972, after more than twenty years in which the two governments had no formal relations and had fought each other in Korea. It became possible because China and the Soviet Union, once allies, had become enemies. This lesson follows how the two-sided Cold War became a triangle, how tension eased and rose again, and why it ended so differently in Europe and in East Asia."},
   goals:[
     "Explain the Sino-Soviet split and how it turned a two-sided contest into a triangle",
     "Describe détente and its limits in the 1970s",
     "Compare how the Cold War ended in Europe and in East Asia",
     "Weigh four explanations for why the Cold War ended, and so peacefully"
   ],
   learn:[
    {h:"A split in the communist world", body:[
      {lead:"In 1950 China and the Soviet Union signed a treaty of alliance. By 1969 their armies were fighting on a frozen river."},
      "By the late 1950s China and the Soviet Union were quarreling over ideology, leadership of the communist world and national interests. Soviet advisers left China in 1960. In March 1969 the two armies clashed on the Ussuri River border. This was the [[sino-soviet-split|Sino-Soviet split]]. It turned a two-sided contest into a triangle.",
      "Washington used the opening. In October 1971 the UN General Assembly voted to give China’s seat to the People’s Republic (resolution 2758). In February 1972 President Nixon visited Beijing. Japan set up relations with Beijing in September 1972, and the United States in January 1979.",
      {fig:'<svg viewBox="0 0 340 270"><path class="d-ink" d="M170 58 L66 208 M170 58 L274 208" stroke-width="2" fill="none"/><path class="d-rose" d="M100 222 L240 222" stroke-width="3" stroke-dasharray="8 6" fill="none"/><circle class="d-gold" cx="170" cy="44" r="26" stroke-width="2"/><text x="170" y="49" text-anchor="middle">US</text><circle class="d-lup" cx="60" cy="222" r="34" stroke-width="2"/><text x="60" y="227" text-anchor="middle">USSR</text><circle class="d-sage" cx="280" cy="222" r="34" stroke-width="2"/><text x="280" y="227" text-anchor="middle">China</text><text class="s" x="104" y="118" text-anchor="end">rivals;</text><text class="s" x="104" y="134" text-anchor="end">détente</text><text class="s" x="104" y="150" text-anchor="end">in the 1970s</text><text class="s" x="236" y="118">Nixon visit</text><text class="s" x="236" y="134">1972; full</text><text class="s" x="236" y="150">ties 1979</text><text class="s" x="170" y="246" text-anchor="middle">split; border</text><text class="s" x="170" y="262" text-anchor="middle">clash 1969</text></svg>', alt:"A triangle with the United States at the top, the Soviet Union at bottom left and China at bottom right. The US–Soviet side is labeled rivals, with détente in the 1970s. The US–China side is labeled Nixon visit 1972 and full ties 1979. The Soviet–China side is a broken line labeled split and border clash 1969.", cap:"The Cold War triangle. Once Moscow and Beijing split, each could deal with Washington separately."},
      {h:"Your turn 1"},
      "Resolution 2758 passed with **76** votes in favor, **35** against and **17** abstentions. What share of the states that voted yes or no said yes? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Type `76` in A1, `35` in A2 and `17` in A3, tapping **Enter** after each. In A4 type `=A1/(A1+A2)*100`. Then, in A5, type `=A1/(A1+A2+A3)*100` to include the abstentions. Always start a formula with `=`. Round both to one decimal place. Tap **Back to the lesson** to return. Write down both results, and why they differ. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 1: the 1971 vote (practice sheet)"}
    ]},
    {h:"Détente, and its limits", body:[
      "**Answer to Your turn 1.** A4 shows **68.46…**, about **68.5%** of those voting yes or no. A5 shows **59.37…**, about **59.4%** once abstentions are included. They differ because the second share divides by more states. When you report a vote, say which states you counted.",
      "With the Soviet Union, the 1970s brought [[detente|détente]]: a relaxing of tension. It produced the SALT I and Anti-Ballistic Missile agreements (1972, Lesson 6) and the Helsinki Final Act (1975). In the Helsinki Act, 35 states accepted Europe’s postwar borders and promised to respect human rights. Dissidents in Eastern Europe later used those promises against their own governments.",
      "Détente had limits. Rivalry continued in Angola and the Horn of Africa. In December 1979 the Soviet Union invaded Afghanistan. Tension rose sharply again, and some historians call the early 1980s a “second Cold War”."
    ]},
    {h:"Gorbachev and the end in Europe", body:[
      "Mikhail Gorbachev became Soviet leader in 1985. He introduced [[glasnost-perestroika|glasnost and perestroika]]: glasnost means openness, with more freedom to speak, and perestroika means restructuring the economy and politics. He signed the INF Treaty (1987) and withdrew Soviet troops from Afghanistan by February 1989.",
      "In 1989 Gorbachev did not use force to save Eastern Europe’s communist governments, and most of them fell peacefully. The Berlin Wall opened on November 9, 1989. Germany reunified on October 3, 1990. In December 1991 the Soviet Union itself broke up into 15 independent states."
    ]},
    {h:"Asia’s different ending", body:[
      "In Asia the ending looked very different. On June 4, 1989, the same day as Poland’s first partly free elections, troops crushed the protest movement in and around Beijing’s Tiananmen Square. The Chinese Communist Party kept power and deepened the market reforms Deng Xiaoping had begun in 1978. Vietnam’s Communist Party launched its own market reforms, Đổi Mới, in 1986. Korea stayed divided.",
      "Meanwhile, popular movements brought democracy to the Philippines (1986), South Korea (1987) and Mongolia (1990). Taiwan lifted martial law in 1987.",
      {h:"Your turn 2"},
      "Compare the two endings. For each question, write an answer for **Europe** and one for **East Asia** in your notes. The answers are at the start of the next part.",
      {ol:[
        "Did the ruling communist parties keep power?",
        "Was the divided country (Germany, Korea) reunified?",
        "Name one place where democracy came through popular movements."
      ]}
    ]},
    {h:"Why did it end, and so peacefully?", body:[
      "**Answers to Your turn 2.** (1) Europe: no, communist rule collapsed across Eastern Europe and the Soviet Union. East Asia: yes, in China, Vietnam, Laos and North Korea. (2) Europe: Germany reunified in 1990. East Asia: Korea stayed divided. (3) Europe: for example Poland or East Germany. East Asia: the Philippines, South Korea or Mongolia.",
      "None of the main theories of international relations predicted a peaceful end, as the historian John Lewis Gaddis pointed out in 1992. Scholars still argue about why it happened. Each explanation stresses something different:",
      {table:[
        ["Emphasis","Argument","Example"],
        ["Power","Soviet economic decline and overstretch left no choice","Stephen Brooks and William Wohlforth (2000)"],
        ["Rules and norms","Trade links and the Helsinki human rights promises strengthened reformers","Daniel Thomas, *The Helsinki Effect* (2001)"],
        ["Ideas","Gorbachev’s “new thinking” changed how Soviet leaders saw the West","Robert English, *Russia and the Idea of the West* (2000)"],
        ["People","Leaders’ choices and mass protest in Eastern Europe","Many accounts combine these"]
      ]}
    ]},
    {h:"Your turn: explain the ending", body:[
      {h:"Your turn 3"},
      "Write 3 to 5 sentences answering: **Why did the Cold War end peacefully in Europe?** Check your writing against this list:",
      {list:[
        "It uses at least two of the four explanations, and names an author for each.",
        "It gives one fact for each (a date, a treaty or an event).",
        "It says that scholars still disagree about which mattered most.",
        "It does not claim that the same ending happened in East Asia."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** Scholars give several reasons why the Cold War ended peacefully in Europe. Brooks and Wohlforth stress power: the Soviet economy was declining and could not keep up the rivalry. Robert English stresses ideas: Gorbachev’s “new thinking” changed how Soviet leaders saw the West, so he did not use force in 1989. Daniel Thomas adds that dissidents used the human rights promises of the 1975 Helsinki Final Act. Scholars still disagree about which mattered most, and in East Asia communist parties kept power.",
      {list:[
        "“**The Cold War ended everywhere in 1989–91.**” In East Asia communist parties stayed in power in China, Vietnam, Laos and North Korea, and Korea stayed divided.",
        "“**Détente ended the Cold War.**” Détente eased tension in the 1970s, but rivalry rose again after 1979.",
        "“**One cause ended it.**” Power, rules and norms, ideas and people are all argued, and most accounts combine them."
      ]},
      {key:"The Cold War ended in Europe with the fall of communist rule. In East Asia, communist parties stayed in power and Korea stayed divided, so some scholars say the Cold War there never fully ended."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["sino-soviet-split","detente","glasnost-perestroika"]}
    ]}
   ],
   try:[
    {id:"e4u1-l3-x3", after:0, type:"order", q:"Put these events in Asia in time order, earliest first.", items:[
      {t:"The People’s Republic of China is proclaimed", why:"October 1, 1949."},
      {t:"North Korean forces invade South Korea", why:"June 25, 1950."},
      {t:"The San Francisco Peace Treaty is signed", why:"September 8, 1951."},
      {t:"The Korean armistice is signed", why:"July 27, 1953."},
      {t:"The Geneva Accords divide Vietnam for the time being", why:"July 1954."},
      {t:"Chinese and Soviet troops clash on the Ussuri River", why:"March 1969."},
      {t:"President Nixon visits Beijing", why:"February 1972."},
      {t:"Saigon falls to North Vietnamese forces", why:"April 30, 1975."}
    ]},
    {id:"e4u1-l10-x1", after:1, type:"mcq", q:"Why do historians say the Helsinki Final Act (1975) mattered more than it first seemed?", options:[
      {t:"Dissidents in Eastern Europe used its human rights promises against their own governments", ok:true, why:"Right. The Soviet bloc signed mainly to have Europe’s borders accepted, but the human rights promises gave dissidents a standard to point to."},
      {t:"It reunified Germany", why:"Germany reunified in 1990. In 1975 the Act accepted Europe’s existing borders."},
      {t:"It ended the war in Vietnam", why:"US forces left after the Paris Peace Accords of 1973. Helsinki was a European agreement."},
      {t:"It created NATO", why:"NATO was founded in 1949 (Lesson 6)."}
    ]},
    {id:"e4u1-l3-x2", after:2, type:"sort", q:"Sort each event by its effect on superpower tension at the time.", buckets:["Raised tension","Lowered tension or limited arms"], items:[
      {t:"The Soviet blockade of West Berlin (1948–49)", b:0, why:"It was the first major Cold War crisis in Europe, answered with an airlift."},
      {t:"North Korea’s invasion of the South (1950)", b:0, why:"It turned the Cold War into a hot war in Asia."},
      {t:"The Partial Test Ban Treaty (1963)", b:1, why:"It banned nuclear tests in the air, in space and under water."},
      {t:"SALT I and the ABM Treaty (1972)", b:1, why:"The main arms-control results of détente."},
      {t:"The Soviet invasion of Afghanistan (1979)", b:0, why:"It ended détente and opened what some call a second Cold War."},
      {t:"The INF Treaty (1987)", b:1, why:"It removed a whole class of missiles, under Gorbachev."}
    ]},
    {id:"e4u1-l3-x7", after:3, type:"spot", q:"Tomás drafted a paragraph on the end of the Cold War. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"The Berlin Wall opened on November 9, 1989.", flag:false, why:"Correct."},
      " ",
      {t:"China’s Communist Party also lost power in 1989.", flag:true, why:"Wrong. The protests were crushed on June 4, 1989, and the party kept power."},
      " ",
      {t:"Vietnam began its Đổi Mới market reforms in 1986.", flag:false, why:"Correct."},
      " ",
      {t:"The Korean War ended with a peace treaty in 1953.", flag:true, why:"Wrong. It ended with an armistice; there is still no peace treaty (Lesson 7)."},
      " ",
      {t:"The Soviet Union broke up in December 1991.", flag:false, why:"Correct."},
      " ",
      {t:"Historians agree that one single cause ended the Cold War.", flag:true, why:"Wrong. Power, rules and norms, ideas and individual choices are all argued, and most accounts combine them."}
    ]},
    {id:"e4u1-l10-x2", after:4, type:"match", q:"Match each scholar to the explanation for the end of the Cold War that they stress.", pairs:[
      ["Stephen Brooks and William Wohlforth","Soviet economic decline left little choice","A power-based explanation (2000)."],
      ["Daniel Thomas","Human rights promises at Helsinki strengthened reformers","*The Helsinki Effect* (2001): rules and norms."],
      ["Robert English","Gorbachev’s “new thinking” changed how leaders saw the West","*Russia and the Idea of the West* (2000): ideas."],
      ["John Lewis Gaddis","Pointed out that no main theory predicted a peaceful end","His 1992 article challenged the field’s theories."]
    ]}
   ],
   apply:{intro:"Look at how the Cold War ended from different places, and practice a seminar argument.", tasks:[
     {t:"One ending, two places", how:["Find a short encyclopedia or museum page on 1989 in one European country (for example Poland or East Germany) and one on 1989 in China.","Note what happened, who acted (leaders, parties, crowds) and how it ended.","Write two sentences comparing them, without judging either country."], write:"Europe (country)… what happened… who acted… China… what happened… who acted… Comparison…"},
     {t:"Seminar paragraph", how:["Choose one question and write a paragraph (about 150 words) you could say in a seminar.","1. Why did the Cold War end so differently in Europe and in East Asia?","2. Did Gorbachev end the Cold War, or did Soviet decline end it?"], write:"Question chosen… My argument… Evidence… What someone who disagrees would say…"}
   ], proof:"A comparison of 1989 in one European country and in China. A seminar paragraph with an argument, evidence and a counter-argument."},
   read:[
     {book:"owh2", where:"Chapter 14 “Cold War Conflicts”, section 14.5 “A New World Order”", note:"Read it after this lesson for the end of the Cold War in Europe."}
   ]
  },
  /* ===================== LESSON 9 · Decolonization: paths to independence ===================== */
  {id:"e4u1-l4", title:"Decolonization: paths to independence, 1945–1975", minutes:85,
   hook:{q:"In 1960 alone, how many African states became independent?", options:["3","7","17","30"], answer:2, reveal:"**Seventeen.** That is why 1960 is called the “Year of Africa”. Nigeria, Senegal, Madagascar and the Congo were among them. In one lifetime, most of the world’s colonies became states. This lesson compares how they did it: some negotiated, some fought long wars, and some were divided."},
   goals:[
     "Calculate how fast the number of states grew as colonies became independent",
     "Name four explanations for the end of empire, and ask who forced the pace in a case",
     "Explain partition in South Asia and why its death toll is given as a range",
     "Compare negotiated and violent paths to independence, using Ghana, Algeria, Indonesia and others"
   ],
   learn:[
    {h:"One lifetime, a new map", body:[
      {lead:"A person born in Lagos, Jakarta or Algiers in 1935 was born in a colony. By the age of 30, they lived in an independent state."},
      "[[decolonization|Decolonization]] is the process by which colonies became independent states. It came in waves, from the 1940s to the 1990s: first South and Southeast Asia, then Africa, then the Caribbean and the Pacific. You can see it in the number of UN member states.",
      {fig:'<svg viewBox="0 0 340 250"><text x="170" y="20" text-anchor="middle">UN member states</text><g class="s"><text x="12" y="53">1945</text><text x="12" y="93">1955</text><text x="12" y="133">1960</text><text x="12" y="173">1970</text><text x="12" y="213">1980</text></g><g class="d-lup" stroke-width="1.5"><rect x="56" y="38" width="73" height="22" rx="3"/><rect x="56" y="78" width="108" height="22" rx="3"/><rect x="56" y="118" width="141" height="22" rx="3"/><rect x="56" y="158" width="181" height="22" rx="3"/><rect x="56" y="198" width="220" height="22" rx="3"/></g><text x="135" y="54">51</text><text x="170" y="94">76</text><text x="203" y="134">99</text><text x="243" y="174">127</text><text x="282" y="214">154</text><text class="s" x="170" y="244" text-anchor="middle">Most new members were former colonies.</text></svg>', alt:"Bar chart of UN membership: 51 in 1945, 76 in 1955, 99 in 1960, 127 in 1970 and 154 in 1980.", cap:"Source: United Nations, “Growth in United Nations membership”."},
      {h:"Your turn 1"},
      "By what percentage did UN membership grow from 1945 to 1960, and from 1945 to 1970? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Type `51` in A1, `99` in A2 and `127` in A3, tapping **Enter** after each. In B2 type `=(A2-A1)/A1*100`, and in B3 type `=(A3-A1)/A1*100`. Always start a formula with `=`. Round both to one decimal place. Tap **Back to the lesson** to return. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 1: the growth of the UN (practice sheet)"}
    ]},
    {h:"Why did the empires end?", body:[
      "**Answer to Your turn 1.** B2 shows **94.11…**, about **94.1%**: membership almost doubled by 1960. B3 shows **149.01…**, about **149.0%**: by 1970 there were about two and a half times as many members as in 1945.",
      "Why did the empires end when they did? Historians point to four kinds of reason, and argue about their weight case by case:",
      {list:[
        "**Nationalist movements.** Mass parties, strikes, boycotts and armed struggle made colonial rule costly. [[nationalism|Nationalism]], the belief that a nation should rule itself, spread fast after 1945.",
        "**European exhaustion.** After 1945 Britain, France and the Netherlands were deep in debt and rebuilding at home.",
        "**Cold War pressures.** Both superpowers often criticized the old colonial empires, for different reasons, and each competed for the new states’ support.",
        "**New norms at the UN.** [[self-determination|Self-determination]] (Lesson 3) became a UN principle. In December 1960 the General Assembly adopted resolution 1514, declaring that “all peoples have the right to self-determination”."
      ]}
    ]},
    {h:"Who forced the pace?", body:[
      "In parts of Asia, Japan’s wartime occupation had already broken European rule (Lesson 5). So the old empires returned in 1945 to a changed world.",
      {tip:"A useful habit for any case: ask **who forced the pace**. Was it the colonized, the colonizer, or outsiders such as the superpowers and the UN?"}
    ]},
    {h:"India and Pakistan, 1947", body:[
      "India’s independence movement was the largest anywhere. The Indian National Congress, led by figures such as Mohandas Gandhi and Jawaharlal Nehru, combined mass non-violent campaigns with negotiation. The All-India Muslim League, led by Muhammad Ali Jinnah, called in 1940 for separate homelands for Muslim-majority areas. After the Second World War, Britain, exhausted, decided to leave quickly.",
      "Pakistan became independent on August 14, 1947, and India on August 15. The new border, the Radcliffe Line, was announced only on August 17. [[partition|Partition]], the division of a territory into separate states, here along religious lines, set off mass migration and violence between Hindus, Muslims and Sikhs, especially in Punjab and Bengal.",
      "How many died? Historians’ estimates range from about 200,000 to 2 million, and between 12 and 20 million people were displaced. Ian Talbot and Gurharpal Singh’s *The Partition of India* (2009) surveys the evidence. Yasmin Khan’s *The Great Partition* (2007) shows how badly prepared the process was. Hundreds of princely states, ruled by local princes under British protection, had to join one side. The contest over Kashmir led to war in 1947–48 and remains unresolved as of December 2026. In 1971 East Pakistan became independent as Bangladesh.",
      {warn:"When historians give a wide range, it is because records are poor and sources disagree. Report the range and who gives it; don’t pick the number that suits an argument."},
      {h:"Your turn 2"},
      "Which of these invented sentences report the partition death toll well, and which do not? Write **good** or **weak** for each, with a reason. The answers are at the start of the next part.",
      {ol:[
        "“Partition killed exactly 1 million people.”",
        "“Estimates of deaths range from about 200,000 to 2 million (Talbot and Singh, 2009).”",
        "“Partition killed 2 million people, which proves it was the worst event of the century.”",
        "“The death toll is uncertain, so it is better not to mention it.”"
      ]}
    ]},
    {h:"Indonesia: who forced the pace?", body:[
      "**Answers to Your turn 2.** (1) Weak: one exact number hides the uncertainty, and no source is named. (2) Good: a range with a source. (3) Weak: it picks the top of the range to suit an argument. (4) Weak: the scale matters, and a sourced range is the honest way to show it.",
      "Two days after Japan announced its surrender, on August 17, 1945, Sukarno and Mohammad Hatta proclaimed Indonesia’s independence. The Netherlands tried to return by force. Here is the “who forced the pace?” habit applied step by step.",
      {ex:"**Task:** Apply “who forced the pace?” to Indonesia’s independence.\n1. First I list three groups of actors: the colonized, the colonizer and outsiders.\n2. Next I record what each did, with dates. The colonized: Sukarno and Hatta proclaimed independence on August 17, 1945, and the Republic fought and negotiated for four years. The colonizer: the Netherlands returned in force and launched two large military offensives, the second in December 1948. Outsiders: the UN Security Council became involved. On December 22, 1948, the United States announced that it was suspending Marshall Plan aid meant for Indonesia, most of it for the Dutch-held areas.", label:"Worked example: who forced the pace?"}, {ex:"3. Then I ask which actions changed the outcome. The Republic’s survival meant colonial rule could return only through a long war. Outside pressure raised the cost of that war for a Dutch government that needed US aid for its own recovery.\n4. Finally I write a weighted answer.", label:"Worked example, continued"}, {ex:"**Result:** “Indonesia’s independence was won by the Republic’s armed and diplomatic resistance, but its timing owed much to outsiders: UN involvement and US financial pressure after December 1948 pushed the Netherlands to transfer sovereignty on December 27, 1949.”\n**Common mistake:** telling the story from one side only, as heroic struggle or as a generous handover. Name all three groups, then argue about their weight.", label:"Worked example, continued"},
      "Across Southeast Asia, paths varied. The Philippines became independent from the United States in 1946, and Burma and Ceylon (today’s Sri Lanka) from Britain in 1948. Malaya followed in 1957, after a long fight against a communist-led uprising, the “Emergency” (1948–60). In Vietnam, as Lesson 7 showed, decolonization merged with the Cold War."
    ]},
    {h:"Africa’s 1960, and after", body:[
      "Ghana, led by Kwame Nkrumah, became independent in 1957, one of the first colonies in sub-Saharan Africa to do so. Then many followed: 17 African states became independent in 1960, the “Year of Africa”.",
      "Independence was often violent. The Congo fell into crisis within days in 1960. Its first prime minister, Patrice Lumumba, was killed in January 1961, and a large UN operation followed. Algeria won independence in 1962 after an eight-year war against France. In Kenya, Britain fought the Mau Mau rising (1952–60) with mass detention camps. In 2013 the British government expressed regret for the torture of detainees and agreed to pay compensation. White-minority rule lasted until 1980 in Zimbabwe and 1994 in South Africa, and Namibia became independent in 1990.",
      {ex:"**Task:** Compare Ghana (1957) and Algeria (1962), and say what the comparison suggests.\n1. First I choose the criteria before reading: method of struggle, the colonial power’s stake, outside pressure, and how power was handed over.\n2. Next I fill them in. Ghana: Nkrumah founded the Convention People’s Party in 1949 with the slogan “Self-Government Now!”. After strikes and boycotts he was jailed. But in 1951 his party won 34 of 38 elected seats, and he was freed to lead the government. Independence came on March 6, 1957. Algeria: a war against France from 1954. France treated Algeria as part of France itself, and European settlers were about a tenth of the population. The Évian Accords were signed on March 18, 1962, and independence was proclaimed on July 5, 1962.", label:"Worked example: comparing two paths"}, {ex:"3. Then I look for what is shared and what differs. Both involved mass mobilization; the big difference is the colonial power’s stake.\n4. Finally I state a hypothesis, not a law, because two cases can’t prove a cause.", label:"Worked example, continued"}, {ex:"**Result:** “Where a colonial power had many settlers and treated the colony as home territory (Algeria), independence came through war; where it did not (the Gold Coast, today’s Ghana), mass politics and elections forced a negotiated path. Two cases only suggest this; a wider comparison would test it.”\n**Common mistake:** calling Ghana’s independence “granted”. The 1951 election was won by a mass party whose leader was in prison; negotiation followed pressure.", label:"Worked example, continued"}
    ]},
    {h:"Your turn: Mozambique", body:[
      {h:"Your turn 3"},
      "Apply “who forced the pace?” to Mozambique. Use these facts. Write 3 to 5 sentences in your notes.",
      {ex:"• 1962: Mozambican nationalists found FRELIMO; from 1964 it fights an armed struggle against Portuguese rule.\n• Portugal, under a dictatorship, treats its colonies as part of Portugal and sends large armies to Africa.\n• Neighboring Tanzania gives FRELIMO a base; the Soviet Union and China supply weapons.\n• April 1974: army officers tired of the colonial wars overthrow the dictatorship in Lisbon.\n• June 25, 1975: Mozambique becomes independent.", label:"Facts for Your turn 3"},
      "Check your writing against this list:",
      {list:[
        "It names what the colonized, the colonizer and outsiders each did.",
        "It links the 1974 revolution in Lisbon to the colonial wars.",
        "It gives a weighted judgment, not a list."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** FRELIMO’s armed struggle from 1964 made Portuguese rule very costly. Portugal tried to hold on, treating Mozambique as part of Portugal. Outsiders helped FRELIMO: Tanzania gave it a base, and the Soviet Union and China supplied weapons. The decisive moment came in Lisbon in 1974, when officers tired of the colonial wars overthrew the dictatorship. So the colonized forced the pace through war, and that war then changed the colonizer itself.",
      {list:[
        "“**Independence was simply granted by the colonial powers.**” It was won through mass movements, negotiation and often war, with varying outside pressure.",
        "“**All paths were alike.**” Some colonies negotiated, some fought long wars, and some, like British India, were divided.",
        "“**A disputed death toll can’t be reported.**” Report a sourced range."
      ]},
      {key:"Decolonization turned colonies into states in one lifetime. To explain any case, ask who forced the pace: the colonized, the colonizer or outsiders."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["decolonization","nationalism","self-determination","partition"]}
    ]}
   ],
   try:[
    {id:"e4u1-l4-x6", after:3, type:"spot", q:"Priya is checking notes on the partition of 1947. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"Estimates of the deaths range from about 200,000 to 2 million.", flag:false, why:"Correct: the range reflects poor records and disagreement."},
      " ",
      {t:"The Radcliffe Line was announced two days after India’s independence.", flag:false, why:"Correct: on August 17, 1947, two days after India’s (August 15) and three after Pakistan’s (August 14)."},
      " ",
      {t:"Partition was peaceful, with very few people displaced.", flag:true, why:"Wrong. Between 12 and 20 million people were displaced, amid mass violence."},
      " ",
      {t:"The Kashmir dispute was settled for good in 1948.", flag:true, why:"Wrong. A war in 1947–48 ended in a ceasefire, and the dispute remains unresolved as of December 2026."},
      " ",
      {t:"Bangladesh, formerly East Pakistan, became independent in 1971.", flag:false, why:"Correct."}
    ]},
    {id:"e4u1-l4-x10", after:4, type:"mcq", q:"In December 1948 the United States suspended Marshall Plan aid meant for Indonesia. In the “who forced the pace?” habit, which group does this action belong to, and why did it matter?", options:[
      {t:"Outsiders: it raised the cost of the war for the Dutch", ok:true, why:"Right. The Dutch government needed US aid for its own recovery. Outside pressure, from the UN and the United States, helped push the Netherlands to transfer sovereignty in December 1949."},
      {t:"The colonized: Indonesians controlled Marshall Plan money", why:"The aid came from the United States. Indonesians were not the ones suspending it."},
      {t:"The colonizer: the Netherlands chose to stop its own aid", why:"It was the United States, not the Netherlands, that suspended the aid."},
      {t:"No group: aid had nothing to do with the outcome", why:"The Dutch government needed US aid for its own recovery, so the suspension raised the cost of fighting."}
    ]},
    {id:"e4u1-l4-x11", after:6, type:"sort", q:"Sort each case by its main path to independence.", buckets:["Mainly negotiated","Mainly won through war"], items:[
      {t:"Ghana, 1957", b:0, why:"Mass politics and an election win in 1951 led to a negotiated transfer."},
      {t:"India and Pakistan, 1947", b:0, why:"A negotiated transfer of power, though partition brought mass violence."},
      {t:"The Philippines, 1946", b:0, why:"Independence from the United States came on a date set in advance by a 1934 US law."},
      {t:"Algeria, 1962", b:1, why:"Independence followed an eight-year war against France."},
      {t:"Indonesia, 1949", b:1, why:"Four years of war and diplomacy after the 1945 proclamation."},
      {t:"Mozambique, 1975", b:1, why:"A long armed struggle, and a revolution in Lisbon brought on by the colonial wars."}
    ]},
    {id:"e4u1-l4-x9", after:5, type:"number", q:"In the Gold Coast election of 1951, Nkrumah’s party won 34 of the 38 elected seats. What percentage of the elected seats did it win? Round to one decimal place.", answer:89.5, tol:0.1, unit:"%", why:"34 ÷ 38 × 100 = 89.47…, about **89.5%**. A landslide like this, won while its leader was in prison, is why historians don’t call Ghana’s independence simply “granted”.", wrongs:[
      {v:10.5, tol:0.1, why:"That is the share the party did not win (4 ÷ 38). The question asks for 34 ÷ 38."},
      {v:111.8, tol:0.2, why:"That divides 38 by 34. Divide the seats won by all elected seats: 34 ÷ 38 × 100."},
      {v:34, tol:0.2, why:"34 is the number of seats. Turn it into a percentage: 34 ÷ 38 × 100."}
    ], hint2:"Divide the seats won by all the elected seats, then multiply by 100."},
    {id:"e4u1-l4-x2", after:6, type:"match", q:"Match each country to its path to independence.", pairs:[
      ["India and Pakistan","A negotiated transfer of power in 1947, with violent partition","Britain left quickly; the Radcliffe Line was announced after independence."],
      ["Indonesia","A 1945 proclamation, four years of war and diplomacy, Dutch transfer in 1949","UN and US pressure helped end the conflict."],
      ["Algeria","An eight-year war against France, ending in 1962","France treated Algeria as part of France, with many settlers."],
      ["Ghana","An early, largely negotiated independence in 1957","One of the first in sub-Saharan Africa, under Nkrumah."],
      ["Mozambique","Independence in 1975 after a long war and a revolution in Portugal","Portugal’s 1974 revolution opened the way."]
    ]}
   ],
   apply:{intro:"Read the founding words of new states, and practice a seminar argument.", tasks:[
     {t:"An independence speech", how:["Read one independence speech or proclamation: for example Nehru’s “Tryst with Destiny” (1947), Indonesia’s proclamation (1945), Nkrumah’s speech at Ghana’s independence (1957) or Lumumba’s speech of June 30, 1960.","Note the vision of the future it offers and what it says about the old empire.","Note one thing a historian would need other sources to check."], write:"Speech… Vision… On the empire… What would need checking…"},
     {t:"Seminar paragraph", how:["Write a paragraph (about 150 words) you could say in a seminar on this question: Who drove decolonization: the colonized, the colonizers or outsiders? Use two cases from this lesson."], write:"My argument… Case 1 and evidence… Case 2 and evidence… What someone who disagrees would say…"}
   ], proof:"Notes on one independence speech. A seminar paragraph with an argument, two cases and a counter-argument."},
   read:[
     {book:"owh2", where:"Chapter 14 “Cold War Conflicts”, section 14.4 “Global Tensions and Decolonization”", note:"Read it after this lesson for Africa in the shadow of the Cold War."}
   ]
  },
  /* ===================== LESSON 10 · The Third World project ===================== */
  {id:"e4u1-l11", title:"The Third World project: from Bandung to a new economic order", minutes:85,
   hook:{q:"Where does the term “Third World” come from?", options:["A UN report of 1945","A French demographer’s 1952 article comparing poorer countries to the “Third Estate” of the French Revolution","A speech by Mao Zedong in 1949","A World Bank classification of the 1970s"], answer:1, reveal:"**A French demographer, in 1952.** Alfred Sauvy wrote that the “Third World” was ignored and exploited, like the Third Estate (the common people) of France in 1789. And like the Third Estate, he wrote, it wanted to become something. The term began as a hopeful, even defiant idea, not an insult. Only later did it come to mean “poor”. This lesson follows how the new states tried to change the world order together."},
   goals:[
     "Explain where the term “Third World” came from and how its meaning changed",
     "Describe the Bandung Conference, the Non-Aligned Movement and the Group of 77",
     "Calculate a change in the terms of trade, and explain the New International Economic Order and why it largely failed",
     "Summarize the debate about East Asia’s developmental states"
   ],
   learn:[
    {h:"Where “Third World” came from", body:[
      {lead:"In the 1950s people spoke of three worlds: the US-led West, the Soviet bloc, and everyone else."},
      "The French demographer Alfred Sauvy coined [[third-world|“Third World”]] in 1952. He compared the countries outside both blocs to the “Third Estate” of the French Revolution: the common people who were ignored, but wanted to count. The Western bloc was sometimes called the First World and the Soviet bloc the Second.",
      "Only later did “Third World” come to mean simply “poor”. Many writers today prefer [[global-south|Global South]], a political and economic term for countries of Africa, Latin America, the Caribbean and much of Asia and the Pacific.",
      "The historian Vijay Prashad’s *The Darker Nations* (2007) calls the newly independent states’ effort to build a fairer world order the **Third World project**. In his account, they worked through solidarity, the UN and planned development."
    ]},
    {h:"Bandung, 1955", body:[
      "From April 18 to 24, 1955, leaders of 29 Asian and African governments met at Bandung, Indonesia. Burma, Ceylon, India, Indonesia and Pakistan organized it. The meeting was more varied than its legend. China’s premier, Zhou Enlai, attended. So did US allies such as Pakistan, the Philippines, Thailand, Turkey and Japan. Others, such as India, Indonesia, Burma and Egypt, belonged to neither bloc.",
      "The final communiqué set out ten principles. They included respect for human rights and the UN Charter, respect for sovereignty and borders, the equality of all races and nations, no interference in other states’ internal affairs, and peaceful settlement of disputes. The American writer Richard Wright reported the meeting in *The Color Curtain* (1956) as a gathering of the world’s colonized peoples.",
      {h:"Your turn 1"},
      "Sort these Bandung participants into three groups in your notes: **US allies**, **communist**, **neither bloc**. Then write one sentence on what the mix tells you about Bandung. The answers are at the start of the next part.",
      {ol:["Pakistan","China","India","Thailand","Egypt","Japan"]}
    ]},
    {h:"Non-alignment and the Group of 77", body:[
      "**Answers to Your turn 1.** US allies: Pakistan, Thailand, Japan. Communist: China. Neither bloc: India, Egypt. The mix shows that Bandung was not a bloc of the non-aligned: it brought together states on both sides of the Cold War and outside it.",
      "The [[non-aligned-movement|Non-Aligned Movement]] followed. Leaders of 25 countries met in Belgrade, Yugoslavia, on September 1–6, 1961. Its founding leaders included Tito (Yugoslavia), Nehru (India), Nasser (Egypt), Sukarno (Indonesia) and Nkrumah (Ghana). Non-alignment did not mean neutrality or passivity. Members wanted freedom to choose their own course, to oppose colonialism and racism, and to push for disarmament.",
      "In 1964 developing countries formed the **Group of 77** at the first UN Conference on Trade and Development (UNCTAD). UNCTAD’s first head was the Argentine economist Raúl Prebisch. Prebisch and Hans Singer had argued (1950) that the **terms of trade** of raw-material exporters tend to get worse over time. The terms of trade compare what a country’s exports buy with what it must pay for imports. If coffee prices fall while machine prices rise, a coffee exporter must sell more coffee to buy the same machine.",
      {h:"Your turn 2"},
      "An invented example. In 1950 a coffee-exporting country had to sell **100** bags of coffee to buy one tractor. By 1970 it had to sell **160** bags for the same tractor. By what percentage did the price of a tractor, counted in coffee, rise? Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Type `100` in A1 and `160` in A2, tapping **Enter** after each. In A3 type `=(A2-A1)/A1*100`. Always start a formula with `=`. Tap **Back to the lesson** to return. Then write: did this country’s terms of trade get better or worse? The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: terms of trade (practice sheet)"}
    ]},
    {h:"A New International Economic Order", body:[
      "**Answer to Your turn 2.** A3 shows **60**: the tractor cost 60% more in coffee. The country’s terms of trade got **worse**, which is the problem Prebisch and Singer described.",
      "In 1973–74 oil-producing states quadrupled oil prices, and developing countries felt newly confident. On May 1, 1974, the UN General Assembly adopted a Declaration on the Establishment of a [[new-international-economic-order|New International Economic Order]] (NIEO, resolution 3201). It demanded:",
      {list:[
        "**fairer prices for raw materials**, so exporters would stop losing ground;",
        "**permanent sovereignty over natural resources**, including the right to nationalize foreign-owned mines and plantations;",
        "**rules for multinational companies**, and the transfer of technology;",
        "**a bigger say** in the International Monetary Fund and the World Bank, and more development finance."
      ]},
      "It largely failed as a program. General Assembly resolutions are recommendations, and the main industrial economies opposed most of it. Then interest rates rose and raw-material prices fell. In August 1982 Mexico announced it could not pay its debts, which set off a debt crisis across Latin America and Africa. Indebted governments accepted loans from the IMF and World Bank with [[structural-adjustment|structural adjustment]] conditions: budget cuts, privatization and open markets. These pointed in the opposite direction to the NIEO.",
      "Was it simply a failure? Adom Getachew’s *Worldmaking after Empire* (2019) argues that anticolonial leaders saw self-determination as freedom from domination in the world economy, as well as independence. In her view, the NIEO still matters as a different vision of international justice. Its demands about debt, technology and voice in global institutions are still made today.",
      {fig:'<svg viewBox="0 0 340 424"><text x="170" y="18" text-anchor="middle">Main waves of independence</text><rect class="d-lup" x="30" y="44" width="67" height="22" rx="4" stroke-width="2"/><text class="s" x="30" y="38">South and Southeast Asia</text><rect class="d-gold" x="92" y="92" width="190" height="22" rx="4" stroke-width="2"/><rect class="d-rose" x="111" y="92" width="7" height="22"/><text class="s" x="92" y="86">Africa (17 states in 1960 alone)</text><rect class="d-sage" x="125" y="140" width="118" height="22" rx="4" stroke-width="2"/><text class="s" x="125" y="134">Caribbean and Pacific</text><path class="d-ink" d="M30 176 L310 176 M30 172 L30 180 M114 172 L114 180 M198 172 L198 180 M282 172 L282 180" stroke-width="1.5" fill="none"/><text class="s" x="30" y="194" text-anchor="middle">1945</text><text class="s" x="114" y="194" text-anchor="middle">1960</text><text class="s" x="198" y="194" text-anchor="middle">1975</text><text class="s" x="282" y="194" text-anchor="middle">1990</text><rect class="d-panel" x="4" y="210" width="332" height="206" rx="8"/><text x="170" y="232" text-anchor="middle">Building a Third World voice</text><text x="14" y="262">1955</text><text class="s" x="56" y="262">Bandung: 29 Asian and African governments</text><text x="14" y="292">1960</text><text class="s" x="56" y="292">UN resolution 1514 on independence</text><text x="14" y="322">1961</text><text class="s" x="56" y="322">Non-Aligned Movement, Belgrade</text><text x="14" y="352">1964</text><text class="s" x="56" y="352">Group of 77 and UNCTAD</text><text x="14" y="382">1974</text><text class="s" x="56" y="382">Call for a New International Economic Order</text><text x="14" y="408">1982</text><text class="s" x="56" y="408">Debt crisis begins in Mexico</text></svg>', alt:"Top: a horizontal time axis from 1945 to 1990 with three bars for the main waves of independence. First, South and Southeast Asia from 1945 to the late 1950s. Second, Africa from the mid-1950s to 1990, with a highlighted mark at 1960 when 17 African states became independent. Third, the Caribbean and the Pacific from the early 1960s to the early 1980s. Bottom: a list of milestones in building a Third World voice. 1955 Bandung, with 29 Asian and African governments. 1960 UN resolution 1514 on independence. 1961 the Non-Aligned Movement in Belgrade. 1964 the Group of 77 and UNCTAD. 1974 the call for a New International Economic Order. 1982 the debt crisis begins in Mexico.", cap:"Bars show the main waves only; there were earlier and later cases in every region."}
    ]},
    {h:"The developmental state, in brief", body:[
      "While many developing countries struggled, several East Asian economies grew at record speed: Japan from the 1950s, then South Korea, Taiwan, Hong Kong and Singapore, and China after its reforms from 1978.",
      "Political scientists call one model behind this growth a [[developmental-state|developmental state]]: a government with a capable, merit-based civil service that makes growth its top goal and guides investment into chosen industries. Chalmers Johnson coined the term for Japan in *MITI and the Japanese Miracle* (1982). In South Korea under Park Chung-hee (1961–79), the state gave cheap loans to large business groups that met export targets. Many of these states were authoritarian during their fastest growth, and all had Cold War support and access to US markets.",
      "Why did it work? A short version of a long debate:",
      {table:[
        ["View","Who argues it","Main claim"],
        ["Markets plus some help","World Bank, *The East Asian Miracle* (1993)","Stable prices, high savings, schooling and openness did most of the work"],
        ["The state led","Alice Amsden (1989); Robert Wade (1990)","States steered credit to chosen industries and disciplined firms with export targets"],
        ["Mostly more inputs","Paul Krugman (1994)","Growth came mainly from more workers, machines and schooling, not rising efficiency"]
      ]},
      "The contrast with Latin America’s [[import-substitution|import substitution]] is often drawn: protecting new home industries so a country makes goods it used to import. Both models used the state, but East Asian states pushed firms to compete in world export markets. Later units on Japan studies and on development look at this debate in depth."
    ]},
    {h:"Your turn: weighing the project", body:[
      {h:"Your turn 3"},
      "Write 3 to 5 sentences answering: **Was the Third World project a failure?** Check your writing against this list:",
      {list:[
        "It names at least two parts of the project (for example Bandung, non-alignment, the G77 or the NIEO).",
        "It gives one reason to call it a failure, with a fact.",
        "It gives one reason to say it still matters, and whose view that is.",
        "It ends with your own judgment, labeled as yours."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** The Third World project included Bandung (1955), the Non-Aligned Movement (1961) and the call for a New International Economic Order (1974). As a program it largely failed: industrial economies opposed the NIEO, and the 1982 debt crisis pushed many states into structural adjustment. But Getachew argues that its vision of a fairer world economy still matters, and its demands on debt and voice in the IMF are still heard. In my view, it failed in its own time but shaped later debates.",
      {list:[
        "“**The Third World always meant the poor countries.**” The term began as a political idea of a third way between the Cold War blocs.",
        "“**Non-aligned meant neutral and passive.**” Non-aligned states campaigned against colonialism and racism and for a new economic order.",
        "“**East Asia grew by free markets alone.**” Most scholars agree states played big roles; they disagree about how much and how."
      ]},
      {key:"Decolonization was not only about flags. The new states tried to change the rules of the world order, through Bandung, non-alignment, the G77 and the NIEO."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["third-world","global-south","non-aligned-movement","new-international-economic-order"]}
    ]},
    {h:"More key terms", body:[
      "The rest of this lesson’s main terms. Tap a term to open its full glossary entry.",
      {terms:["structural-adjustment","developmental-state","import-substitution"]}
    ]}
   ],
   try:[
    {id:"e4u1-l4-x1", after:0, type:"mcq", q:"Alfred Sauvy coined “Third World” in 1952 by comparing poorer countries to France’s “Third Estate” of 1789. What did the comparison suggest?", options:[
      {t:"That these countries were ignored and exploited, yet wanted to count in world affairs", ok:true, why:"Right. Like the Third Estate in the French Revolution, they wanted to become something. The term began as a hopeful political idea, not a label for poverty."},
      {t:"That they were the third-richest group of countries in the world", why:"It wasn’t a ranking by wealth; it was a political comparison."},
      {t:"That they belonged to the Soviet bloc", why:"The Soviet bloc was sometimes called the “Second World”; the Third World stood apart from both blocs."},
      {t:"That they had been colonized three times", why:"The “third” refers to the Third Estate, not to rounds of colonization."}
    ]},
    {id:"e4u1-l4-x5", after:2, type:"mcq", q:"Which statement about the Bandung Conference (1955) is accurate?", options:[
      {t:"It brought together communist China and US allies.", ok:true, why:"Right. Its 29 Asian and African governments included communist China and US allies such as Pakistan, the Philippines and Japan. Bandung was more varied than its legend."},
      {t:"It founded the Non-Aligned Movement and chose its first leaders.", why:"The Non-Aligned Movement’s first summit was in Belgrade in 1961."},
      {t:"Only communist states attended.", why:"Most participants weren’t communist, and several were allied with the United States."},
      {t:"Latin American states led it.", why:"Bandung was an Asian-African conference; Latin American states did not take part."}
    ]},
    {id:"e4u1-l4-x7", after:3, type:"mcq", q:"In 1974 a minister from a copper-exporting country tells the UN: “We must own our mines, and the price of copper must stop falling against the price of the machines we import.” Which program is she speaking for?", options:[
      {t:"The New International Economic Order", ok:true, why:"Right. Permanent sovereignty over natural resources and fairer prices for raw materials were central NIEO demands."},
      {t:"Structural adjustment", why:"Structural adjustment (1980s–90s) pushed privatization and open markets, close to the opposite."},
      {t:"The Marshall Plan", why:"The Marshall Plan was US aid for Europe’s recovery after 1948 (Lesson 6)."},
      {t:"Containment", why:"Containment was US strategy against Soviet expansion, not a development program."}
    ]},
    {id:"e4u1-l4-x3", after:3, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"India and Pakistan become independent", why:"August 1947."},
      {t:"The Netherlands transfers sovereignty to Indonesia", why:"December 27, 1949."},
      {t:"The Bandung Conference", why:"April 18–24, 1955."},
      {t:"Ghana becomes independent", why:"1957."},
      {t:"Seventeen African states become independent", why:"1960, the “Year of Africa”."},
      {t:"The first Non-Aligned summit in Belgrade", why:"September 1961."},
      {t:"The Group of 77 forms", why:"1964, at the first UNCTAD."},
      {t:"The General Assembly calls for a New International Economic Order", why:"May 1, 1974."}
    ]},
    {id:"e4u1-l4-x8", after:3, type:"explain", q:"Explain what developing countries hoped the New International Economic Order (1974) would change, and why most historians say it failed as a program.", size:"3–5 sentences", hint:"Think about what a General Assembly resolution can and can’t do, and what happened in the early 1980s.", model:"In 1974 oil producers had quadrupled prices and developing countries felt confident. They used the UN General Assembly to demand a fairer world economy: better prices for raw materials, the right to control and nationalize their natural resources, rules for multinational companies, and a bigger say in the IMF and World Bank. It largely failed. Assembly resolutions are only recommendations, and the main industrial economies opposed most of it. Then interest rates rose and raw-material prices fell, and the 1982 debt crisis pushed indebted governments into structural adjustment, which went the other way. Some scholars, such as Getachew, argue that its vision of justice still matters.", points:["Names at least two demands, such as fairer prices for raw materials or control of natural resources","Explains that Assembly resolutions aren’t binding and industrial economies opposed it","Mentions the debt crisis and structural adjustment","Attributes the “still matters” view to some scholars, such as Getachew"]},
    {id:"e4u1-l4-x4", after:4, type:"sort", q:"Each claim explains East Asia’s fast growth. Sort it into the view it supports.", buckets:["The state led","Markets and fundamentals","Mostly more inputs"], items:[
      {t:"Ministries steered cheap credit to chosen industries and demanded export results.", b:0, why:"Directed credit with export targets is the core of Amsden’s and Wade’s account."},
      {t:"Governments kept inflation low, budgets stable and economies open to trade.", b:1, why:"Stable prices and openness are the “fundamentals” the World Bank’s 1993 report stressed."},
      {t:"Growth came from more workers, machines and schooling, not from greater efficiency.", b:2, why:"That is Krugman’s 1994 argument: more inputs, not a miracle."},
      {t:"States set some prices “wrong” on purpose to make new industries profitable.", b:0, why:"Amsden’s phrase “getting relative prices wrong” describes deliberate state action."},
      {t:"Once the basics were sound, markets put resources to good use.", b:1, why:"Trusting markets once the basics are right is the market-friendly view."},
      {t:"Growth from adding inputs will slow once the inputs run out.", b:2, why:"Krugman drew this conclusion."}
    ]}
   ],
   apply:{intro:"Read the founding texts of the Third World project in their own words. They are short and free online.", tasks:[
     {t:"Bandung’s ten principles", how:["Find the Final Communiqué of the Asian-African Conference (Bandung, 1955) in a university or archive collection, and read its ten principles.","Compare them with Article 2 of the UN Charter (un.org).","Note which principles repeat the Charter and which add something new."], write:"Principles that repeat the Charter… Principles that add something… What the additions suggest…"},
     {t:"The NIEO in its own words", how:["Find General Assembly resolution 3201 (S-VI) of May 1, 1974, in the UN Digital Library (digitallibrary.un.org).","Pick three demands and copy one sentence for each.","For each, note one place where a similar demand appears in global debates today."], write:"Demand 1… today… Demand 2… today… Demand 3… today…"}
   ], proof:"A comparison of Bandung’s principles with the UN Charter. Three NIEO demands, each with a present-day echo."},
   read:[
     {book:"owh2", where:"Chapter 14 “Cold War Conflicts”, section 14.3 “The Non-Aligned Movement”", note:"Read it after this lesson for the founding non-aligned states: Yugoslavia, India, Indonesia and Egypt."},
     {book:"eir", where:"Chapter 10 “Global Poverty and Wealth” (James Arvanitakis & David J. Hornsby)", note:"Optional: how today’s debates about global inequality grew out of this history."}
   ]
  },
  /* ===================== LESSON 11 · After 1991 ===================== */
  {id:"e4u1-l5", title:"After 1991: one superpower, big ideas and globalization", minutes:85,
   hook:{q:"In which year did China join the World Trade Organization?", options:["1995","2001","2008","2015"], answer:1, reveal:"**2001**, in December, three months after the attacks of September 11. Joining tied China into world trade rules, and within a decade it became the world’s largest exporter. The 1990s and early 2000s were the high point of globalization and of US power. This lesson looks at that period, the big ideas people used to describe it, and the arguments about who gained."},
   goals:[
     "Explain the “unipolar moment” and present the debate about NATO enlargement without taking sides",
     "Compare Fukuyama’s “end of history” and Huntington’s “clash of civilizations”, and their critics",
     "Explain globalization and the 1997–98 Asian financial crisis",
     "Read the elephant curve correctly, and use Rodrik’s trilemma"
   ],
   learn:[
    {h:"One superpower", body:[
      {lead:"When the Soviet Union broke up in 1991, one superpower remained."},
      "A world with one power far ahead of all others is called [[unipolarity]]. The Gulf War of 1991 seemed to show what that meant. Iraq invaded Kuwait in August 1990. The UN Security Council authorized force (resolution 678). A US-led coalition of about 35 states then drove Iraq’s army out in weeks, in early 1991.",
      "The commentator Charles Krauthammer called this the [[unipolar-moment|“unipolar moment”]] in *Foreign Affairs* (1990/91). The word “moment” was a warning: he did not expect it to last forever.",
      "The 1990s were also a decade of wars inside states: in the former Yugoslavia, in Central and West Africa, and the genocide against the Tutsi in Rwanda (1994). These raised hard questions about when outsiders should intervene to protect people."
    ]},
    {h:"NATO grows east: a debate", body:[
      "Western institutions expanded east. NATO admitted the Czech Republic, Hungary and Poland in 1999 and seven more states in 2004. The European Union added ten members in 2004.",
      "Whether NATO enlargement was wise is one of the most argued questions of the period. Some realists, such as John Mearsheimer (“Why the Ukraine Crisis Is the West’s Fault”, *Foreign Affairs*, 2014), argue that it threatened Russia and provoked its later actions. Critics reply that Central European states chose to join, and that Russia is responsible for its own decisions. Mary Sarotte’s archive-based *Not One Inch* (2021) shows that even the promises made to Moscow in 1990 are contested.",
      {h:"Your turn 1"},
      "Write 3 or 4 sentences that present the NATO enlargement debate fairly. Don’t say which side is right. Check your writing against this list:",
      {list:[
        "It gives the facts with dates (1999, 2004).",
        "It gives Mearsheimer’s argument and says it is his.",
        "It gives his critics’ reply.",
        "It mentions that the 1990 promises are themselves disputed (Sarotte)."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"End of history, or clash of civilizations?", body:[
      "**Model answer to Your turn 1.** NATO admitted three Central European states in 1999 and seven more in 2004. Some realists, such as John Mearsheimer (2014), argue that this threatened Russia and provoked its later actions. Critics reply that these states chose to join, and that Russia is responsible for its own decisions. Mary Sarotte (2021) shows that even the promises made to Moscow in 1990 are disputed.",
      "Two big ideas framed the new era. Both are still quoted, often wrongly.",
      "Francis Fukuyama wrote the essay “The End of History?” (1989) and the book *The End of History and the Last Man* (1992). He argued that liberal democracy had no serious rival left as an idea of how to govern. That is the [[end-of-history|“end of history”]]: the end of the great contest of ideologies, not the end of events, wars or conflict.",
      "Samuel Huntington replied with “The Clash of Civilizations?” (1993) and a 1996 book. He argued that the main conflicts of the future would run along the borders between civilizations, defined largely by religion and culture. The [[clash-of-civilizations|clash of civilizations]] argument drew heavy criticism. Edward Said’s “The Clash of Ignorance” (2001) attacked its picture of civilizations as solid blocks. Quantitative studies, such as Bruce Russett, John Oneal and Michaelene Cox (2000), found little evidence that conflicts between civilizations had become more common.",
      {h:"Your turn 2"},
      "Whose argument does each invented sentence fit: **Fukuyama**, **Huntington** or **neither**? Write your answers in your notes. The answers are at the start of the next part.",
      {ol:[
        "“No other model of government now offers a serious challenge to liberal democracy.”",
        "“The next great wars will be fought between the West and other civilizations.”",
        "“After 1989, there will be no more wars.”",
        "“Religion and culture will mark the front lines of future conflict.”"
      ]}
    ]},
    {h:"Globalization", body:[
      "**Answers to Your turn 2.** (1) Fukuyama. (2) Huntington. (3) Neither: Fukuyama never said wars would stop; his claim was about ideas. (4) Huntington.",
      "The 1990s and 2000s were the high point of [[globalization]]: the growing connection of the world’s economies and societies through trade, money, travel and communication. The World Trade Organization (WTO), which sets and enforces trade rules, opened in 1995. China joined it in December 2001. Container shipping and the internet tied supply chains across continents, and money moved across borders in huge amounts. Extreme poverty fell sharply, above all in East and South Asia."
    ]},
    {h:"The Asian financial crisis, 1997–98", body:[
      "Globalization brought risks too. The **Asian financial crisis** began in July 1997, when Thailand’s currency collapsed. Foreign money rushed out, and the crisis spread to Indonesia, South Korea, Malaysia and beyond.",
      "The IMF (International Monetary Fund), which lends to governments in trouble, lent with strict conditions: budget cuts, high interest rates and reforms. In Indonesia, President Suharto fell in May 1998 amid the turmoil. Joseph Stiglitz, a former chief economist of the World Bank, attacked the IMF’s approach in *Globalization and Its Discontents* (2002). Many Asian governments drew a lesson: build up large reserves of foreign currency so they would never need the IMF again.",
      "Protesters at the WTO meeting in Seattle in 1999 were the most visible critics of globalization at the time."
    ]},
    {h:"Who gained?", body:[
      "Branko Milanovic’s *Global Inequality* (2016) made a chart famous: the “elephant curve”. It ranks the world’s people from poorest to richest and shows how much each group’s real income grew from 1988 to 2008.",
      {ex:"**Task:** Read the elephant curve correctly and say what it does and doesn’t show.\n1. First I read the axes, because most mistakes start there. The horizontal axis ranks the world’s people from poorest to richest in percentiles (100 equal groups). The vertical axis shows real income growth for each group between 1988 and 2008.", label:"Worked example: reading the elephant curve"}, {ex:"2. Next I describe the shape in numbers. Adam Corlett of the Resolution Foundation (2016) summarizes it: growth of over 60 percent around the global middle and for the top 1 percent, near stagnation around the 80th percentile, and 24 percent on average.", label:"Worked example, continued"}
    ]},
    {h:"Reading the curve with care", body:[
      {ex:"3. Then I check the critiques. Corlett found that much of the dip comes from changes in which countries were surveyed, faster population growth in poorer countries, Japan’s weak figures and falling incomes in former Soviet states. He also found that China drove the middle’s gains.", label:"Worked example, continued"}, {ex:"**Result:** “Between 1988 and 2008 incomes grew fastest around the global middle, largely in China, and at the very top, and least near the 80th percentile. But that dip partly reflects changing samples and population, so it is weak evidence that globalization left the rich world’s lower middle class behind everywhere.”\n**Common mistake:** reading “80th percentile” as “Western workers”, or as the same people followed over time. The curve compares positions in two snapshots.", label:"Worked example, continued"},
      "Supporters of globalization reply that trade and investment lifted hundreds of millions of people out of poverty, and that people who lose out are better helped by policies at home than by closing borders. The debate is about how to share the gains as much as about whether there were any."
    ]},
    {h:"Rodrik’s trilemma", body:[
      "Dani Rodrik’s *The Globalization Paradox* (2011) argued that countries face a **trilemma**: a choice in which you can have any two of three goals, but not all three.",
      {fig:'<svg viewBox="0 0 340 326"><text x="170" y="26" text-anchor="middle">Hyperglobalization</text><path class="d-ink" d="M170 40 L40 236 L300 236 Z" stroke-width="2" fill="none"/><circle class="d-gold" cx="170" cy="40" r="9" stroke-width="2"/><circle class="d-sage" cx="40" cy="236" r="9" stroke-width="2"/><circle class="d-lup" cx="300" cy="236" r="9" stroke-width="2"/><text x="40" y="262" text-anchor="middle">Democratic</text><text x="40" y="278" text-anchor="middle">politics</text><text x="300" y="262" text-anchor="middle">National</text><text x="300" y="278" text-anchor="middle">sovereignty</text><text class="s" x="96" y="132" text-anchor="end">Global</text><text class="s" x="96" y="148" text-anchor="end">federalism</text><text class="s" x="244" y="132">“Golden</text><text class="s" x="244" y="148">straitjacket”</text><text class="s" x="170" y="262" text-anchor="middle">Bretton Woods</text><text class="s" x="170" y="278" text-anchor="middle">compromise</text><text class="s" x="170" y="304" text-anchor="middle">Rodrik (2011): you can have any two corners,</text><text class="s" x="170" y="320" text-anchor="middle">but not all three at once.</text></svg>', alt:"A triangle with three corners: hyperglobalization at the top, democratic politics at bottom left and national sovereignty at bottom right. Each side is labeled with the combination you get by choosing its two corners. Hyperglobalization with democracy gives global federalism. Hyperglobalization with national sovereignty gives the golden straitjacket, where governments follow the markets’ rules. Democracy with national sovereignty gives the Bretton Woods compromise, with limited globalization. A note says that, according to Rodrik in 2011, you can have any two corners but not all three at once.", cap:"Rodrik’s trilemma. The “golden straitjacket” is the journalist Thomas Friedman’s phrase for governments that follow markets’ rules."},
      {h:"Your turn 3"},
      "Use the trilemma diagram. For each invented government, write which **two corners** it keeps and which **one** it gives up. The answers are at the start of the next part.",
      {ol:[
        "Country A keeps strict controls on money crossing its borders, so its voters can choose their own economic policy.",
        "Country B lets global markets set its rules: low taxes on capital, few controls, whatever voters prefer.",
        "A group of countries hands economic rules to a shared, elected parliament above them."
      ]}
    ]},
    {h:"Common misconceptions", body:[
      "**Answers to Your turn 3.** (A) Democratic politics and national sovereignty; it gives up hyperglobalization (the Bretton Woods compromise). (B) Hyperglobalization and national sovereignty; it gives up democratic politics (the golden straitjacket). (C) Hyperglobalization and democratic politics; they give up national sovereignty (global federalism).",
      {list:[
        "“**Fukuyama said nothing important would happen after 1989.**” He argued that liberal democracy had won the contest of ideas, not that events would stop.",
        "“**Globalization made everyone better off.**” Many gained, especially in Asia, but gains were uneven.",
        "“**The elephant curve follows the same people over time.**” It compares income groups in two snapshots."
      ]},
      {key:"After 1991 the United States stood alone at the top, and the world economy knit together fast. The big arguments were about whether that order would last, and about who gained from it."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["unipolarity","unipolar-moment","end-of-history","clash-of-civilizations","globalization"]}
    ]}
   ],
   try:[
    {id:"e4u1-l5-x9", after:0, type:"mcq", q:"Which event of 1991 did commentators such as Krauthammer take as a sign of the “unipolar moment”?", options:[
      {t:"A US-led coalition quickly drove Iraq’s army out of Kuwait", ok:true, why:"Right. With the Security Council’s approval, about 35 states under US leadership won in weeks, which seemed to show the reach of the one remaining superpower."},
      {t:"The Berlin Wall opened", why:"That happened in November 1989, before the Soviet Union broke up; it marked the end in Europe, not US predominance after it."},
      {t:"The Soviet Union and China formed a new alliance against the United States", why:"No such alliance formed; the Soviet Union broke up at the end of 1991."},
      {t:"The Korean War armistice was signed", why:"The armistice was signed in 1953."}
    ]},
    {id:"e4u1-l5-x1", after:2, type:"mcq", q:"What did Francis Fukuyama mean by “the end of history”?", options:[
      {t:"That liberal democracy had no serious rival left as an idea of how to govern", ok:true, why:"Right. His claim was about the contest of ideas, not about events."},
      {t:"That there would be no more wars after 1989", why:"He never claimed that; he expected conflicts to continue, especially where liberal democracy hadn’t taken hold."},
      {t:"That civilizations would clash along religious lines", why:"That is Huntington’s argument, written partly as a reply to Fukuyama."},
      {t:"That historians would have nothing left to study", why:"“History” here means the historical struggle between ideologies, in a philosophical sense."}
    ]},
    {id:"e4u1-l5-x8", after:2, type:"explain", q:"Compare Fukuyama’s “end of history” with Huntington’s “clash of civilizations”. Then explain how you would answer a classmate who says “Fukuyama was wrong, because wars continued after 1989”.", size:"3–5 sentences", hint:"Was Fukuyama’s claim about events or about ideas?", model:"Fukuyama argued that liberal democracy had no serious rival left as an idea of how to govern. He meant the end of the great contest of ideas, not the end of events or wars. Huntington replied that future conflicts would run along the borders between civilizations, defined largely by religion and culture. Critics such as Edward Said attacked his picture of civilizations as solid blocks, and quantitative studies found little sign that such conflicts had grown. So the classmate misreads Fukuyama: wars don’t disprove a claim about ideas. A better question is whether rivals to liberal democracy have since returned.", points:["States that Fukuyama’s claim was about ideologies, not events","States Huntington’s claim about conflicts between civilizations","Mentions a criticism of Huntington, such as Said’s or the quantitative studies","Corrects the classmate and suggests a better question about rival ideologies"]},
    {id:"e4u1-l5-x10", after:4, type:"spot", q:"Dmitri drafted notes on globalization in the 1990s. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"The WTO opened in 1995.", flag:false, why:"Correct."},
      " ",
      {t:"The Asian financial crisis began in Japan in 1989.", flag:true, why:"Wrong. It began in Thailand in July 1997, when its currency collapsed."},
      " ",
      {t:"The IMF lent to crisis countries with strict conditions.", flag:false, why:"Correct. Stiglitz later attacked those conditions."},
      " ",
      {t:"After the crisis, many Asian governments built up large foreign currency reserves.", flag:false, why:"Correct: so they would not need the IMF again."},
      " ",
      {t:"China joined the WTO in 1995, as a founding member.", flag:true, why:"Wrong. China joined in December 2001."}
    ]},
    {id:"e4u1-l5-x11", after:6, type:"mcq", q:"A post says: “The elephant curve proves that Western factory workers got poorer because of globalization.” What is the best response?", options:[
      {t:"It compares income groups in two snapshots, and its dip partly reflects sampling", ok:true, why:"Right. Corlett found that much of the dip near the 80th percentile comes from which countries were surveyed and from population changes. The curve doesn’t follow the same people, or only Western workers."},
      {t:"The post is right: the curve follows the same Western factory workers from 1988 to 2008", why:"The curve ranks the world’s people in two separate years; it doesn’t follow the same people."},
      {t:"The curve shows that everyone’s income grew by the same amount", why:"The whole point of the shape is that growth was uneven across groups."},
      {t:"The curve is about wealth in 1900", why:"It covers real income growth from 1988 to 2008."}
    ]},
    {id:"e4u1-l5-x12", after:7, type:"match", q:"In Rodrik’s trilemma, match each pair of goals a country keeps to the name of the result.", pairs:[
      ["Hyperglobalization and national sovereignty","The “golden straitjacket”: governments follow markets’ rules, so voters’ choices narrow","Democratic politics is the corner given up."],
      ["Democratic politics and national sovereignty","The Bretton Woods compromise, with limited globalization","Hyperglobalization is the corner given up."],
      ["Hyperglobalization and democratic politics","Global federalism, with democracy above the nation-state","National sovereignty is the corner given up."]
    ]}
   ],
   apply:{intro:"Practice the habits this lesson asks for: data with dates and sources, and positions with authors.", tasks:[
     {t:"Four economies over time", how:["Open the World Bank’s free World Development Indicators (data.worldbank.org) and find “GDP (current US$)”.","Note the values for China, India, Japan and the United States in 1990, 2010 and the latest year shown.","Write two sentences describing the change. Say the measure and the years, and don’t predict."], write:"Measure… 1990… 2010… latest year… What changed…"},
     {t:"Seminar paragraph", how:["Choose one question and write a paragraph (about 150 words) you could say in a seminar.","1. Was the “unipolar moment” a moment, or a longer era?","2. Who gained most from globalization between 1988 and 2008, and how do we know?"], write:"Question chosen… My argument… Evidence… What someone who disagrees would say…"}
   ], proof:"A dated description of four economies. A seminar paragraph with an argument, evidence and a counter-argument."},
   read:[
     {book:"owh2", where:"Chapter 15 “The Contemporary World and Ongoing Challenges”, section 15.1 “A Global Economy”", note:"Read it after this lesson: it covers trade blocs, multinational companies, and winners and losers."}
   ]
  },
  /* ===================== LESSON 12 · 2001–2026 and the order debate ===================== */
  {id:"e4u1-l12", title:"From 9/11 to the debate about world order, 2001–2026", minutes:90,
   hook:{q:"In 2010 China’s economy became the world’s second largest, measured at market exchange rates. Which country did it overtake?", options:["Germany","Japan","The United Kingdom","India"], answer:1, reveal:"**Japan.** Japan had been the world’s second-largest economy since the late 1960s. China passing it in 2010 became a symbol of power shifting toward Asia. (Measured by purchasing power, which adjusts for local prices, the ranking looks different again. That is why careful writers always say how GDP was measured.) This lesson covers the world since 2001 and the debate about where its order is heading, as it stands in December 2026."},
   goals:[
     "Describe 9/11, the wars that followed and the debate about the label “war on terror”",
     "Explain how the 2008 financial crisis changed global economic governance",
     "Describe the rise of China and India, and calculate shares of a UN vote",
     "Set out the main positions in the debate about the liberal international order, dated and attributed, without taking sides"
   ],
   learn:[
    {h:"September 11, 2001, and the “war on terror”", body:[
      {lead:"On a clear Tuesday morning in September 2001, the world’s strongest state was attacked at home."},
      "On September 11, 2001, al-Qaeda hijackers crashed airliners into the World Trade Center in New York and the Pentagon near Washington, killing nearly 3,000 people. The next day NATO invoked Article 5, its promise that an attack on one is an attack on all, for the first time in its history. On September 28 the UN Security Council required all states to act against the financing of terrorism (resolution 1373). A US-led coalition attacked al-Qaeda and the Taliban government in Afghanistan from October 2001.",
      "The US government called its global campaign the [[war-on-terror|“war on terror”]]. The label itself is debated. Supporters used it to describe a fight against groups that had declared war on them. Critics argued that you cannot wage war on a tactic, and that the label was used to justify torture and detention without trial. Asia was a front too, from the Bali bombings of 2002 to cooperation against terrorist groups in Southeast Asia."
    ]},
    {h:"Iraq, 2003", body:[
      "In March 2003 the United States, Britain and others invaded Iraq without a new Security Council resolution that clearly authorized force. They said Iraq had weapons of mass destruction; none were found. The war’s legality and wisdom were widely disputed, including among US allies. Long insurgencies followed in Iraq and in Afghanistan. The group calling itself the Islamic State seized much of Iraq and Syria in 2014. The Taliban returned to power in Afghanistan in August 2021 as the last US forces left.",
      {h:"Your turn 1"},
      "Some of these invented sentences state a fact that can be checked. Others make a disputed claim that needs to be attributed (“critics argue…”) or backed by evidence. Write **fact** or **disputed** for each, with a reason. The answers are at the start of the next part.",
      {ol:[
        "“The United States and Britain invaded Iraq in March 2003.”",
        "“The invasion of Iraq was illegal.”",
        "“No weapons of mass destruction were found in Iraq.”",
        "“The war on terror made the world safer.”"
      ]}
    ]},
    {h:"The 2008 financial crisis", body:[
      "**Answers to Your turn 1.** (1) Fact: dates and actors can be checked. (2) Disputed: many international lawyers argued it was illegal, while the US and British governments argued that earlier resolutions allowed it. Attribute both views. (3) Fact: the search found none. (4) Disputed: it needs evidence and a definition of “safer”, and people disagree.",
      "The [[global-financial-crisis|global financial crisis]] began in the US housing market. When the investment bank Lehman Brothers collapsed on September 15, 2008, lending froze worldwide, and the deepest recession since the 1930s followed. Leaders of the G20 economies held their first summit in Washington in November 2008. In 2009 they named the G20 the “premier forum” for international economic cooperation. This gave China, India, Brazil, Indonesia and others a seat at the top table. A debt crisis in the euro area followed in 2010–12.",
      "Adam Tooze’s *Crashed* (2018) shows that the US Federal Reserve, America’s central bank, acted as the world’s lender of last resort: it lent dollars to foreign central banks so that they could keep their banks running. Recall Kindleberger’s argument from Lesson 4: in the 1930s no country acted as stabilizer. In 2008 one did. The crisis also damaged the prestige of the Western economic model, and many scholars link it to the rise of populist politics in the 2010s."
    ]},
    {h:"Rising powers", body:[
      "China’s rise has been the period’s biggest shift in power. After joining the WTO, it became the world’s largest exporter, and in 2010 the second-largest economy. In 2013 it launched the Belt and Road Initiative, a program of lending for roads, railways and ports abroad. It co-founded the Asian Infrastructure Investment Bank, which began work in 2016. In 2016 an arbitral tribunal ruled on a case the Philippines had brought over the South China Sea. China rejected the ruling, and the disputes there remain active as of December 2026.",
      "India opened its economy after a crisis in 1991. It tested nuclear weapons openly in 1998, and Pakistan tested weeks later. By UN estimates, India became the world’s most populous country in 2023. Its leaders describe its approach as **strategic autonomy**: working with many partners without joining blocs. The idea has roots in non-alignment (Lesson 10).",
      "Groupings multiplied. The BRICS group (Brazil, Russia, India, China, later South Africa) began holding summits in 2009 and expanded from 2024. Japan’s government promoted a “Free and Open Indo-Pacific” from 2016, and the Quad of Australia, India, Japan and the United States revived in 2017. Russia annexed Crimea in 2014 and launched a full-scale invasion of Ukraine in February 2022. On March 2, 2022, the UN General Assembly demanded that Russia withdraw. The vote was 141 in favor, 5 against and 35 abstentions, out of 193 members.",
      {h:"Your turn 2"},
      "Use the practice sheet, or a calculator. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Type `141` in A1, `5` in A2, `35` in A3 and `193` in A4, tapping **Enter** after each. In B1 type `=A1/(A1+A2)*100` for the yes share among states voting yes or no. In B2 type `=A3/A4*100` for the share of all members that abstained. Always start a formula with `=`. Round both to one decimal place. Tap **Back to the lesson** to return. Then write one sentence that a supporter of the resolution might use, and one that a skeptic might use. The answer is at the start of the next part.",
      {lab:"practice", t:"Your turn 2: the 2022 vote (practice sheet)"}
    ]},
    {h:"Three lenses on the same events", body:[
      "**Answer to Your turn 2.** B1 shows **96.57…**, about **96.6%**. B2 shows **18.13…**, about **18.1%**. A supporter might say: “96.6% of states that voted yes or no backed the demand.” A skeptic might say: “About 18% of all members abstained, including some large states.” Both are accurate; each counts differently.",
      "Scholars of international relations read these events through different lenses. Three are common:",
      {list:[
        "[[realism|Realism]] sees world politics as a competition for power and security among states. Realists watch shifts in power and expect others to balance against a dominant state.",
        "**Liberalism** in international relations stresses institutions, trade and shared rules that make cooperation easier. Liberals watch how institutions adapt, as the G20 did after 2008.",
        "**Critical approaches** ask whose interests the rules serve, and how the order looks to the less powerful, for example in the Global South."
      ]},
      "None of these lenses is simply right. Each notices something real, so good writing names the lens it is using."
    ]},
    {h:"Is the liberal international order ending? The debate as of December 2026", body:[
      "The [[liberal-international-order|liberal international order]] usually means the rules and institutions built mainly under US leadership after 1945 and widened after 1991: open trade, organizations such as the UN, the IMF and the WTO, alliances, and liberal democratic values. Whether it is ending is a central debate of the field. Here are the main positions, described, not judged:",
      {table:[
        ["Position","Who argues it","Main claim"],
        ["Resilient and reformable","G. John Ikenberry, *Liberal Leviathan* (2011)","The order is easy to join and hard to overturn; rising powers gain from it"],
        ["Bound to fail","John Mearsheimer, “Bound to Fail” (2019)","Spreading liberal rules everywhere after 1991 was bound to provoke nationalism and great-power rivalry"],
        ["Never really liberal","Graham Allison (2018) and many Global South scholars","Order came from power and the Cold War; many states met intervention and unequal rules"],
        ["A “multiplex” world","Amitav Acharya, *The End of American World Order* (2014)","No single power will dominate; many actors and regions will shape order"]
      ]}
    ]},
    {h:"Governments and recent events", body:[
      "Governments argue too. China’s leaders call for “democratization of international relations” and have proposed a Global Development Initiative (2021) and a Global Security Initiative (2022). Many Global South governments seek more voice in the IMF, the World Bank and the UN Security Council.",
      "Events in 2025–26 sharpened the debate. In April 2025 the US government announced sweeping new tariffs on imports from almost every country. In February 2026 the US Supreme Court ruled that the emergency law used for most of them did not allow tariffs; the government then turned to other trade laws. In January 2026 the US withdrawal from the World Health Organization took effect, the United States left the Paris climate agreement, and it announced that it would leave 66 international organizations and treaties. Observers disagree about whether such moves show the order ending, changing shape or being renegotiated.",
      {warn:"This is a live debate, and the facts change monthly. In your own writing, date every claim (“as of December 2026”) and name who holds each position. Keep your own view clearly separate from what you report."}
    ]},
    {h:"Writing about a live debate", body:[
      {ex:"**Task:** Write a neutral paragraph on one event in the order debate: the US withdrawal from the World Health Organization, which took effect in January 2026.\n1. First I state the fact with its date, because the debate changes monthly.\n2. Then I ask how each position would read it. Ikenberry: institutions adapt when one member leaves, because others still gain from them. Mearsheimer: a predictable retreat from an over-ambitious liberal project. Acharya: a sign of a multiplex world, in which other states and regions shape institutions. Many Global South scholars: the order’s rules were always applied selectively.", label:"Worked example: a neutral, dated paragraph"}, {ex:"3. Next I ask what evidence would favor each reading. Do other members raise their funding? Do rival bodies grow? Does the United States later rejoin, as it rejoined UNESCO in 2003 and 2023?\n4. Finally I keep my own view separate and clearly labeled.", label:"Worked example, continued"}, {ex:"**Result:** “As of December 2026, the United States has left the WHO (January 2026). Liberal institutionalists such as Ikenberry would expect the organization to adapt. Realists such as Mearsheimer see the unwinding of an over-ambitious order. Acharya would look for other states and regions filling the gap. Which reading fits will depend on how members fund and reform the WHO. In my view, …”\n**Common mistake:** writing “the liberal order is collapsing” with no date and no author. That turns one side’s argument into a “fact” that will soon be out of date.", label:"Worked example, continued"}
    ]},
    {h:"Your turn: a dated paragraph", body:[
      {h:"Your turn 3"},
      "Write a neutral paragraph of 3 to 5 sentences on another event: **the US announcement in January 2026 that it would leave 66 international organizations and treaties.** Check your writing against this list:",
      {list:[
        "It states the event with its date and “as of December 2026”.",
        "It gives how at least two positions from the table would read it, each with an author.",
        "It names one piece of evidence that would favor one reading over another.",
        "Any view of your own is labeled as yours."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Common misconceptions", body:[
      "**Model answer to Your turn 3.** In January 2026 the United States announced that it would leave 66 international organizations and treaties; as of December 2026, observers still disagree about what this shows. Realists such as Mearsheimer would read it as a retreat from an over-ambitious liberal project. Ikenberry would expect the organizations to adapt, because other members still gain from them. Evidence that other members raise funding, or that the United States later rejoins some bodies, would favor his reading. In my view, it is too early to judge.",
      {list:[
        "“**The 2003 Iraq war was authorized by the UN Security Council.**” There was no new resolution that clearly authorized force; its legality was widely disputed.",
        "“**Scholars agree that the liberal order is dead.**” They disagree about whether it is ending, changing, or was ever as liberal as claimed.",
        "“**A vote of 141 to 5 means almost every state agreed.**” Abstentions and absences count too; say which states you counted."
      ]},
      {key:"Since 2001, terror, war, financial crisis and rising powers have tested the order built after 1945. Whether it is ending is an open question: report each position with its author and date, and keep your own view separate."}
    ]},
    {h:"Key terms", body:[
      "Here are the main terms from this lesson, with short definitions. Tap a term to open its full glossary entry.",
      {terms:["war-on-terror","global-financial-crisis","realism","liberal-international-order"]}
    ]}
   ],
   try:[
    {id:"e4u1-l5-x6", after:2, type:"spot", q:"Fatima is reviewing a paragraph on 2008 and after. Tap each claim that is **wrong**.", ask:"wrong", parts:[
      {t:"The crisis spread worldwide after Lehman Brothers collapsed in September 2008.", flag:false, why:"Correct."},
      " ",
      {t:"G20 leaders held their first summit in November 2008.", flag:false, why:"Correct: in Washington."},
      " ",
      {t:"The crisis began in the Chinese housing market.", flag:true, why:"Wrong. It began in the US housing and mortgage market."},
      " ",
      {t:"The G20 then named itself the premier forum for international economic cooperation.", flag:false, why:"Correct: in 2009."},
      " ",
      {t:"Scholars agree the crisis had no effect on politics.", flag:true, why:"Wrong. Many scholars link it to rising populism and to damage to the Western model’s prestige."}
    ]},
    {id:"e4u1-l5-x5", after:3, type:"number", q:"On March 2, 2022, 141 of the UN’s 193 member states voted for the General Assembly resolution demanding Russia’s withdrawal from Ukraine. What **percentage of all members** voted in favor? Round to the nearest whole number.", answer:73, tol:0.6, unit:"%", why:"141 ÷ 193 × 100 = 73.06…, so about 73% of all members. (5 voted against, 35 abstained and the rest didn’t vote, so “141 votes to 5” and “73% of members” describe the same vote differently.)", wrongs:[
      {v:78, tol:0.6, why:"That divides by 181, the number of states that voted yes, no or abstained. The question asks for the share of all 193 members."},
      {v:97, tol:0.6, why:"That compares only yes and no votes (141 ÷ 146). Abstentions and non-votes count among all members."},
      {v:141, tol:0.5, why:"141 is the number of votes, not a percentage. Divide by 193 and multiply by 100."}
    ], hint2:"Divide the yes votes by all 193 members, then multiply by 100."},
    {id:"e4u1-l5-x3", after:3, type:"order", q:"Put these events in time order, earliest first.", items:[
      {t:"A US-led coalition drives Iraq out of Kuwait", why:"January–February 1991."},
      {t:"The World Trade Organization opens", why:"January 1, 1995."},
      {t:"Thailand’s currency collapses, starting the Asian financial crisis", why:"July 1997."},
      {t:"China joins the WTO", why:"December 2001, three months after 9/11."},
      {t:"The invasion of Iraq", why:"March 2003."},
      {t:"Lehman Brothers collapses", why:"September 15, 2008."},
      {t:"China launches the Belt and Road Initiative", why:"2013."},
      {t:"India becomes the world’s most populous country, by UN estimates", why:"2023."}
    ]},
    {id:"e4u1-l5-x4", after:4, type:"sort", q:"Sort each reading of the post-1991 world by the lens it uses.", buckets:["Realist","Liberal","Critical"], items:[
      {t:"With no rival, the United States could act with few checks, and others would in time balance against it.", b:0, why:"Unchecked power and balancing are realist themes."},
      {t:"China’s WTO entry tied it into shared rules that made cooperation more likely.", b:1, why:"Institutions shaping behavior is the liberal argument."},
      {t:"The 1997 IMF programs showed who wrote the rules and who had to follow them.", b:2, why:"Asking whose interests the rules served is a critical reading."},
      {t:"A rising China will compete with the United States for regional dominance.", b:0, why:"Shifts in power and great-power competition are realist themes."},
      {t:"The G20 adapted after 2008 to give rising economies a voice.", b:1, why:"Institutions adapting to manage shared problems is a liberal reading."},
      {t:"For many in the Global South, the “liberal order” meant intervention and unequal rules.", b:2, why:"Questioning the order’s claims from the view of the less powerful is critical."}
    ]},
    {id:"e4u1-l5-x2", after:5, type:"match", q:"Match each author to their claim.", pairs:[
      ["Charles Krauthammer","The 1990s were a “unipolar moment” of US predominance","*Foreign Affairs*, 1990/91 (Lesson 11)."],
      ["Samuel Huntington","Future conflicts would run along the borders of civilizations","*Foreign Affairs*, 1993; book 1996."],
      ["Dani Rodrik","Countries can’t have hyperglobalization, democracy and national sovereignty all at once","*The Globalization Paradox*, 2011."],
      ["G. John Ikenberry","The liberal order is easy to join and hard to overturn","*Liberal Leviathan* (2011)."],
      ["John Mearsheimer","The post-1991 liberal order was bound to fail","“Bound to Fail”, 2019."],
      ["Amitav Acharya","The world is becoming a “multiplex” of many actors and orders","*The End of American World Order*, 2014."]
    ]},
    {id:"e4u1-l5-x7", after:5, type:"mcq", q:"Mei must write a seminar paper on whether the liberal international order is ending. Which opening sentence best fits academic standards for a contested issue?", options:[
      {t:"“As of December 2026, scholars disagree; this paper weighs the evidence.”", ok:true, why:"Right. It dates the claim and reports the disagreement: Ikenberry sees a resilient order that can be reformed, Mearsheimer one that was bound to fail, Acharya a “multiplex” world. And it promises to weigh evidence rather than assert a verdict."},
      {t:"“The liberal order is obviously dead, as anyone can see from the news.”", why:"It asserts a contested claim without evidence or attribution."},
      {t:"“The liberal order will certainly collapse by 2030.”", why:"It makes a prediction as if it were fact; academic writing on live debates avoids that."},
      {t:"“Only Western scholars have serious, informed opinions on this question.”", why:"Untrue: scholars and governments across the world, including in Asia and the Global South, take part in the debate."}
    ]}
   ],
   apply:{intro:"Practice the habits of this lesson: votes and data with dates and sources, positions with authors, and your own view kept separate.", tasks:[
     {t:"How the world voted", how:["In the UN Digital Library (digitallibrary.un.org), find the voting record for General Assembly resolution ES-11/1 (March 2, 2022).","Pick five states from different regions and note how each voted.","Note one reason a state gave for abstaining, from its own explanation of vote if you can find one."], write:"State… vote… State… vote… One stated reason for abstaining…"},
     {t:"Two views of the order", how:["Read a short piece by one author who sees the order as resilient and one who sees it as ending or as never fully liberal (for example Ikenberry and Mearsheimer, or Ikenberry and Acharya). Many have free summaries or interviews online.","For each, write the claim, the main evidence and what the author counts as “order”.","Then write one sentence of your own view, labeled as yours."], write:"Author 1: claim… evidence… Author 2: claim… evidence… My view (labeled)…"}
   ], proof:"A record of how five states voted on one resolution. A summary of two positions on the liberal order, with your own labeled view."},
   read:[
     {book:"owh2", where:"Chapter 15 “The Contemporary World and Ongoing Challenges”, section 15.4 “Ongoing Problems and Solutions”", note:"Read it after this lesson: it covers 9/11 and instability after the Cold War."},
     {book:"eir", where:"Chapter 17 “Managing Global Security Beyond ‘Pax Americana’” (Harvey M. Sapolsky)", note:"A short argument from a US realist about how security might be managed as US predominance fades. Read it as one position in the debate, not as the conclusion."}
   ]
  }
  ],
  checkpoint:["e4u1-q07","e4u1-q02","e4u1-q11","e4u1-q14","e4u1-q17","e4u1-q19","e4u1-q20","e4u1-q24","e4u1-q28","e4u1-q31","e4u1-q39","e4u1-q43"],
  cpBank:[
   {id:"e4u1-cp01", lesson:"e4u1-l6", level:1, q:"A treaty signed with Qing China says: “Any privilege China grants to another foreign power shall also be granted to us.” Which feature of the unequal treaties is this?", options:[
     {t:"A clause granting extraterritoriality", why:"Extraterritoriality meant foreigners were tried by their own consuls’ courts. This clause is about sharing privileges, not about courts."},
     {t:"A clause demanding a war indemnity", why:"An indemnity is a payment the loser makes after a war, like the one in the Treaty of Shimonoseki. This clause moves no money."},
     {t:"A most-favored-nation clause", ok:true, why:"Right. A most-favored-nation clause meant a privilege won by one power went to all the others with the same clause, which spread the treaties’ burdens."},
     {t:"A clause creating a leased territory", why:"Leased territories, like those seized in 1898, were pieces of coast held by one power. This clause covers all privileges, not one piece of land."}]},
   {id:"e4u1-cp02", lesson:"e4u1-l6", level:2, q:"In 1890 a European diplomat explains why his government will not give up its consular courts in an Asian kingdom. Which reason applies the “standard of civilization” as Gerrit Gong describes it?", options:[
     {t:"The kingdom’s population and army are too small for it to count as a great power", why:"Gong’s test was about how a state was governed and treated foreigners, not its size. Small Siam could and did renegotiate its treaties."},
     {t:"The kingdom has no published laws or trusted courts to protect foreigners", ok:true, why:"Right. Trusted courts and published laws that protected foreigners’ lives and property were core parts of the test, which is why Japan and Siam reformed their legal systems."},
     {t:"The kingdom has not yet joined the League of Nations and signed its Covenant", why:"The League began work only in 1920, so it could not be a test in 1890."},
     {t:"The kingdom is ruled by a hereditary monarch rather than by elected leaders", why:"Monarchy was not a bar: Meiji Japan and Siam were both monarchies, and both won back their full sovereignty."}]},
   {id:"e4u1-cp03", lesson:"e4u1-l7", level:1, q:"Seven states sign a pact: if any member attacks another member, all the others will cut their trade with the attacker. Which idea is this?", options:[
     {t:"Containment", why:"Containment was the US Cold War strategy of resisting Soviet expansion. This pact is a promise among members, with no named rival."},
     {t:"A mandate", why:"A mandate was a territory that a League member ran under international scrutiny. This pact is about responding to aggression."},
     {t:"An ordinary alliance against an outside rival", why:"An alliance faces a known outside threat. Here the possible aggressor is any member, even one of the signers."},
     {t:"Collective security", ok:true, why:"Right. Every member treats aggression against one member as an attack on all, even if the aggressor is a member. Article 16 of the League Covenant promised exactly this kind of trade cut-off."}]},
   {id:"e4u1-cp04", lesson:"e4u1-l2", level:3, q:"Aiko writes: “Japan’s Racial Equality Proposal of 1919 shows that Japan rejected the ranked world of 1900.” Which feedback best uses the unit’s scholarship?", options:[
     {t:"Partly true. Shimazu shows Japan sought great-power status and protection for its emigrants while it ruled Korea and Taiwan. Suzuki says Japan learned both equality and colonizing.", ok:true, why:"Right. The proposal challenged racial ranking among great powers, but Japan did not offer equality to its own colonial subjects. Using both authors gives a fuller picture."},
     {t:"Correct, because Japan offered equal rights to the people of Korea and Taiwan at the same time", why:"Shimazu shows the opposite: Japan did not seek equality for its own colonial subjects, and it put down Korea’s March First Movement in 1919."},
     {t:"Correct, because the proposal was adopted and ended racial ranking in international law", why:"It was not adopted. It won 11 of 17 votes, but Wilson ruled that unanimity was needed."},
     {t:"Wrong, because the proposal actually came from Australia and Japan opposed it", why:"It was the other way round: Japan proposed it, and Australia’s prime minister Billy Hughes pressed the British Empire delegation to oppose it."}]},
   {id:"e4u1-cp05", lesson:"e4u1-l12", level:3, q:"Adam Tooze shows that in 2008 the US Federal Reserve lent dollars to foreign central banks. Which link to the 1930s is best supported by the unit?", options:[
     {t:"It matches Keynes’s warning that reparations would ruin Europe", why:"Keynes wrote about the 1919 peace terms, not about who stabilizes the world economy in a financial crisis."},
     {t:"It matches Tooze’s claim in *The Deluge* that the United States fully underwrote the world economy and the peace after 1919", why:"*The Deluge* argues the reverse: the United States became central but declined to underwrite the peace."},
     {t:"It fits Kindleberger: slumps deepen when no country acts as stabilizer, and in 2008 one country did", ok:true, why:"Right. Kindleberger said the 1930s slump was so deep because Britain could not and the United States would not stabilize it. In 2008 the Fed played that role, the idea behind hegemonic stability theory."},
     {t:"It disproves hegemonic stability theory, which says a leading power makes crises worse", why:"The theory says the opposite: a leading power that acts as stabilizer makes crises less severe. The Fed’s lending fits it."}]},
   {id:"e4u1-cp06", lesson:"e4u1-l3", level:1, q:"Two rival states still distrust each other deeply. They agree to cap their long-range missiles and let inspectors count them. Which concept describes this agreement?", options:[
     {t:"Collective security", why:"Collective security is a promise among many states to resist any aggressor. This is a deal between two rivals about their own weapons."},
     {t:"Arms control", ok:true, why:"Right. Arms control means rivals limit, ban tests of or verify weapons while the rivalry continues, as with SALT I or the INF Treaty. Schelling and Halperin argued enemies share an interest in it."},
     {t:"Containment", why:"Containment is one side’s strategy of resisting the other’s expansion. It is not a joint agreement about weapons."},
     {t:"Mutually assured destruction", why:"Mutually assured destruction describes a situation in which both sides could destroy each other. It is not an agreement to limit or count weapons."}]},
   {id:"e4u1-cp07", lesson:"e4u1-l9", level:2, q:"Jae-won writes: “The Korean War was simply a war started in Moscow; Koreans had no part in its causes.” Which feedback fits the scholarship in the unit?", options:[
     {t:"Right: Bruce Cumings showed the war had no Korean roots and was planned entirely in Moscow", why:"Cumings argued the opposite: he stressed the war’s roots in a Korean civil conflict after colonial rule."},
     {t:"Wrong: Soviet documents released in the 1990s show that the United States actually planned the invasion", why:"The documents studied by Kathryn Weathersby and others show that Stalin approved Kim Il-sung’s invasion plan, with Mao’s agreement."},
     {t:"Wrong: Soviet documents released in the 1990s show that Stalin refused to approve any invasion", why:"The documents show Stalin did approve Kim Il-sung’s plan in 1950."},
     {t:"Too simple: Stalin approved Kim’s plan, but Cumings shows Korean civil-war roots; most scholars combine both", ok:true, why:"Right. Most scholars now see a civil war that outside powers turned into an international one, so both the archives and the Korean roots matter."}]},
   {id:"e4u1-cp08", lesson:"e4u1-l9", level:3, q:"In the 1960s an independence movement fighting Portugal in Angola receives weapons from the Soviet bloc. A student calls it “a Soviet puppet”. Which question would a historian following Westad ask first?", options:[
     {t:"What were the movement’s own goals, and how did it use its outside backers?", ok:true, why:"Right. Westad argues local actors had their own aims, such as independence, and used the superpowers as much as they were used. Here the war was also a decolonization struggle."},
     {t:"Which Soviet official gave the movement its orders?", why:"This assumes the puppet picture is true. Westad’s point is that local actors were not simply run by their patrons."},
     {t:"Why did Portugal decide to grant independence freely?", why:"This repeats the misconception that independence was simply granted. Portugal’s colonies won independence in 1974–75 after long wars and a revolution in Lisbon."},
     {t:"Which civilization did the movement belong to?", why:"That is Huntington’s post-Cold War frame, and it does not help explain a 1960s anticolonial war with superpower support."}]},
   {id:"e4u1-cp09", lesson:"e4u1-l12", level:2, q:"In 1961 a leader says: “We join neither bloc, and we will choose our own course.” In the 2020s India’s leaders describe working with many partners without joining blocs. What links the two?", options:[
     {t:"Both describe the hub-and-spokes alliance system", why:"Hub and spokes describes separate US alliances in the Asia-Pacific. Both speakers reject joining a bloc."},
     {t:"Both are examples of détente between the superpowers", why:"Détente was a relaxation of tension between the United States and the Soviet Union, not a choice by other states to stay outside blocs."},
     {t:"India’s “strategic autonomy” has roots in non-alignment", ok:true, why:"Right. The lesson traces strategic autonomy back to non-alignment: freedom to choose one’s own course without joining a bloc, while staying active in world affairs."},
     {t:"Both show that “Third World” simply means poor countries", why:"“Third World” began as a political project, and the quotes are about bloc membership, not income."}]},
   {id:"e4u1-cp10", lesson:"e4u1-l11", level:2, q:"Two governments both give cheap loans to chosen industries. Country A lends only to firms that meet export targets. Country B protects firms that make goods to replace imports at home. Which reading is right?", options:[
     {t:"A fits import substitution and B fits the developmental-state model", why:"This reverses them. Pushing firms to compete in export markets was the East Asian hallmark; making goods to replace imports is import substitution."},
     {t:"A fits the East Asian developmental state; B fits import substitution", ok:true, why:"Right. Both models used state intervention, but East Asian states such as South Korea under Park tied support to export performance, while import substitution aimed at the home market."},
     {t:"Both fit the World Bank’s “markets plus some intervention” view equally", why:"The World Bank view stressed sound fundamentals. The key difference here is export discipline versus home-market protection, which that label hides."},
     {t:"Neither is state intervention, because loans are a normal market tool", why:"Directing cheap credit to chosen industries is a clear case of state intervention, as Amsden and Wade describe."}]},
   {id:"e4u1-cp11", lesson:"e4u1-l5", level:2, q:"In 2005 a finance minister in Seoul says: “We hold huge foreign currency reserves so we never again need outside loans with strict conditions.” Which event is she most likely thinking of?", options:[
     {t:"The 2008 global financial crisis", why:"She speaks in 2005, before 2008. The lesson links reserve-building to an earlier crisis, when the IMF lent to Asian states on strict terms."},
     {t:"Mexico’s 1982 debt crisis", why:"That crisis hit Latin America and Africa. South Korea’s own experience of strict IMF conditions came later."},
     {t:"The New International Economic Order of 1974", why:"The NIEO was a set of demands at the UN, not a crisis that forced countries to borrow on strict terms."},
     {t:"The Asian financial crisis of 1997–98", ok:true, why:"Right. The crisis spread to South Korea, and the IMF lent with strict conditions. Many Asian governments then built large reserves so they wouldn’t need the IMF again."}]},
   {id:"e4u1-cp12", lesson:"e4u1-l5", level:3, q:"Leila must write about whether NATO enlargement after 1991 provoked Russia. Which plan best meets academic standards for a contested issue?", options:[
     {t:"Set out Mearsheimer’s argument and his critics’ replies, and attribute each. Note that Sarotte shows even the 1990 promises are contested. Keep her own view separate", ok:true, why:"Right. This is a live debate, so she should attribute each position to its authors, show the evidence is disputed, and mark her own judgment clearly."},
     {t:"State that enlargement caused Russia’s later actions, because a famous realist says so", why:"One scholar’s view is not settled fact. Critics reply that Central European states chose to join and Russia is responsible for its own decisions."},
     {t:"Leave out the realist argument, because Russia is responsible for its own decisions", why:"That presents only one side. A fair paper reports Mearsheimer’s argument as well as the replies to it."},
     {t:"Avoid the question, because no archive evidence on it exists yet", why:"Archive evidence exists: Mary Sarotte’s *Not One Inch* is based on it. It shows the question is contested, not unanswerable."}]},
  ],
  codex:[
   {id:"world-in-1900", title:"The world around 1900", aka:["age of empire","new imperialism","standard of civilization"], tags:["international studies","history"],
    summary:"A world ranked by empires and industrial power. A few states counted as full members of international society, and most peoples lived under colonial or unequal rule.",
    levels:{
     starter:[
      "Around 1900 most of the world’s people lived under empires. Britain, France, the Netherlands, Portugal, Belgium, Germany, Italy, Russia, the United States and Japan ruled colonies; the Ottoman, Qing and Austro-Hungarian empires ruled many peoples on land.",
      "By 1914 only two African states, Ethiopia and Liberia, were free of European rule. In Asia, China kept its independence but was bound by **unequal treaties** that gave foreigners their own courts (extraterritoriality) and fixed its tariffs. Japan escaped those treaties by reforming its state and won full equality between 1899 and 1911.",
      "Industry was the key to power: steel, steamships, railways, telegraphs and modern weapons let small forces conquer large territories.",
      {key:"International politics in 1900 was openly hierarchical: power, race and “civilization” decided who counted."}
     ],
     builder:[
      {table:[["Rank (in the language of the time)","Examples","Legal position"],["“Civilized” full members","European powers, the US, Latin American republics, Japan from 1899","Sovereign equals"],["Partly recognized","Qing China, Ottoman Empire, Siam, Persia","Unequal treaties, extraterritoriality"],["Not recognized as states","Most of Africa, South and Southeast Asia, the Pacific","Open to colonization"]]},
      "Explanations of the “new imperialism” (about the 1870s to 1914) fall into four families: **economic** (J. A. Hobson, 1902; Lenin, 1917), **strategic** (Robinson and Gallagher, *Africa and the Victorians*, 1961), **ideological** (the “civilizing mission”, racial theories) and **local crises** that pulled capitals in. Gallagher and Robinson’s “The Imperialism of Free Trade” (1953) added **informal empire**: control through trade, loans and gunboats without annexation.",
      "In East Asia the key turning points were the Sino-Japanese War (1894–95), the Boxer Protocol (1901), the Anglo-Japanese Alliance (1902), the Russo-Japanese War (1904–05, {{russo-japanese-war}}) and the end of the Qing dynasty (1911–12).",
      "Industry turned into power through what the historian Daniel Headrick called *The Tools of Empire* (1981): steamboats that could travel up rivers, quinine against malaria, the telegraph, and breech-loading rifles and machine guns. Strategists drew lessons from the same world: Alfred Thayer Mahan’s *The Influence of Sea Power upon History* (1890) stressed navies, bases and trade routes, and Halford Mackinder’s “The Geographical Pivot of History” (1904) the Eurasian “heartland”. Mahan in particular was studied closely in Tokyo, Berlin and Washington."
     ],
     pro:[
      "Gerrit Gong’s *The Standard of “Civilization” in International Society* (1984) reconstructed the test applied to non-European states: protecting foreigners’ life, liberty and property; an organized government able to defend itself; courts and published laws that Europeans trusted; regular diplomacy and observance of international law, including the laws of war; and conformity with European social norms. Legal writers such as James Lorimer (1880s) divided humanity into “civilized”, “barbarous” and “savage”.",
      "English School scholars told this as the expansion of a European international society (Hedley Bull and Adam Watson, eds., *The Expansion of International Society*, 1984; {{english-school}}). Critics, including postcolonial scholars ({{postcolonialism-ir}}), stress that expansion came through conquest and that the colonized were excluded, not gradually admitted. Shogo Suzuki (*Civilization and Empire*, 2009) shows Japan learning both faces of that society: equality among members and empire over others. Barry Buzan and George Lawson (*The Global Transformation*, 2015) argue that 19th-century industrialization, rational states and ideologies of progress created the core–periphery world of 1900.",
      "Seminar uses: the period explains later grievances (China’s “century of humiliation” narrative; Zheng Wang, *Never Forget National Humiliation*, 2012), the borders of many states, and debates about whether later conditions for membership or aid echo the old standard, a comparison others reject because today’s rules are agreed by all states.",
      {warn:"Quote period labels such as “civilized” with care and attribution. They record a hierarchy, not facts about peoples."}
     ]
    },
    related:["russo-japanese-war","world-war-one","modern-international-system","decolonization","english-school","postcolonialism-ir"],
    read:[{book:"owh2", where:"Chapter 9 “Expansion in the Industrial Age”"},{book:"eir", where:"Chapter 1 “The Making of the Modern World”"}],
    sources:[{t:"Office of the Historian (US Department of State): The Treaty of Portsmouth and the Russo-Japanese War, 1904–1905", url:"https://history.state.gov/milestones/1899-1913/portsmouth-treaty"},{t:"United Nations: Decolonization (global issues)", url:"https://www.un.org/en/global-issues/decolonization"},{t:"A. G. Hopkins, “The Victorians and Africa: A Reconsideration of the Occupation of Egypt, 1882”, Journal of African History 27:2 (1986)", url:"https://www.cambridge.org/core/journals/journal-of-african-history/article/victorians-and-africa-a-reconsideration-of-the-occupation-of-egypt-1882/27BC03514D9F728130551241554E7832"},{t:"Ministry of Foreign Affairs of Thailand: From Extraterritoriality to Equality (Owart Suthiwartnarueput)", url:"https://image.mfa.go.th/mfa/0/4OJCTby7gE/From_Extraterritoraility_to_Equality_Owart_Suthiwartnarueput.pdf"}],
    checked:"2026-11"},

   {id:"russo-japanese-war", title:"The Russo-Japanese War (1904–05)", aka:["Treaty of Portsmouth","Battle of Tsushima","Anglo-Japanese Alliance"], tags:["international studies","history","Asia-Pacific"],
    summary:"The war in which Japan defeated Russia over Manchuria and Korea, ended by the US-mediated Treaty of Portsmouth. It was a turning point for Japan, Korea, Russia and anticolonial nationalism.",
    levels:{
     starter:[
      "In 1904 Japan and Russia went to war over who would dominate Manchuria and Korea. Japan won major battles at Port Arthur and Mukden and destroyed Russia’s Baltic Fleet at Tsushima in May 1905.",
      "The US president Theodore Roosevelt mediated the **Treaty of Portsmouth** (September 5, 1905) and won the 1906 Nobel Peace Prize. Japan gained Russia’s lease in southern Manchuria, the southern half of Sakhalin and a free hand in Korea, but no indemnity, which caused riots in Tokyo.",
      "It was the first time in the modern era that an Asian state defeated a European great power in a major war, and many people across Asia and the Middle East celebrated it.",
      {key:"One war, many meanings: a Japanese triumph, a Russian crisis, the end of Korea’s independence, and an inspiration to anticolonial nationalists."}
     ],
     builder:[
      {table:[["Date","Event"],["January 30, 1902","Anglo-Japanese Alliance signed"],["February 1904","Japan attacks the Russian fleet at Port Arthur"],["Early 1905","Port Arthur falls; battle of Mukden"],["May 27–28, 1905","Battle of Tsushima"],["September 5, 1905","Treaty of Portsmouth"],["1905; 1910","Korea becomes a Japanese protectorate; then annexed"]]},
      "The Anglo-Japanese Alliance mattered: Britain would stay neutral if Japan fought one power, and help if a second joined in. That gave France, Russia’s ally, a strong reason to stay out of the war. The alliance, renewed in 1905 and 1911, lapsed in 1923 after the Four-Power Treaty.",
      "Consequences: defeat helped trigger Russia’s 1905 revolution; Japan became the leading power in Northeast Asia; Korea lost its independence; and military observers saw trench warfare, machine guns and mass casualties that foreshadowed 1914.",
      "For Korea the war was decisive. Japan made Korea a protectorate in 1905, taking over its foreign affairs, and annexed it in 1910. In Japan, crowds angry that the treaty brought no indemnity rioted in Tokyo in September 1905, a sign of how popular nationalism now shaped foreign policy."
     ],
     pro:[
      "Historians have reframed the war globally. The two-volume *The Russo-Japanese War in Global Perspective* (2005–07) calls it “World War Zero” for its scale, its alliances and its world-wide financing and reporting. Pankaj Mishra’s *From the Ruins of Empire* (2012) opens with the war’s reception among intellectuals across Asia and the Middle East.",
      "For IR, the case raises several questions. How did a rising non-European power win acceptance as a great power ({{world-in-1900}})? Was the alliance with Britain balancing against Russia (a realist reading, {{realism}}) or entry into a club of “civilized” powers (an English School reading)? And whose story is it: Korean historiography treats 1905 as the start of colonization rather than as an Asian triumph.",
      "Neutral phrasing matters: “Japan’s victory inspired nationalists elsewhere” and “Japan’s victory led to Korea’s colonization” are both true; good analysis keeps both in view.",
      "A careful formulation matters. Ethiopia had already defeated Italy at Adwa in 1896, so 1905 was not the first defeat of a European army by a non-European state. What was new was an Asian state defeating a European great power in a major modern war between industrial powers, which is why the victory echoed so widely."
     ]
    },
    related:["world-in-1900","world-war-one","asia-pacific-war","realism"],
    read:[{book:"owh2", where:"Chapter 9, section 9.3 “Colonial Empires”"}],
    sources:[{t:"Office of the Historian (US Department of State): The Treaty of Portsmouth and the Russo-Japanese War, 1904–1905", url:"https://history.state.gov/milestones/1899-1913/portsmouth-treaty"}],
    checked:"2026-11"},

   {id:"world-war-one", title:"The First World War (1914–18)", aka:["Great War","WWI","total war"], tags:["international studies","history"],
    summary:"The first total and global war, fought by empires that mobilized colonies. It destroyed four empires and led to the Paris peace and the League of Nations.",
    levels:{
     starter:[
      "The First World War began in July–August 1914 and ended with the armistice of November 11, 1918. It was a **total war**: governments mobilized whole economies and societies, not just armies.",
      "It was global because empires brought in their colonies: more than a million Indian soldiers served overseas, Africans fought and carried supplies, and Britain and France recruited about 140,000 Chinese laborers. Japan joined Britain’s side in 1914 and took Germany’s territories in China and the Pacific.",
      "According to Britannica, some 8.5 million soldiers died, and perhaps as many as 13 million civilians. The German, Austro-Hungarian, Russian and Ottoman empires all fell.",
      {key:"A war between European empires that became a world war, and remade the map of Europe and the Middle East."}
     ],
     builder:[
      "Historians still argue about its causes ({{causes-of-war}} looks at them at three levels). For the history of world order, its consequences matter most:",
      {list:["**Revolution:** the Russian revolutions of 1917 created the first communist state.","**American power:** US entry (1917) and loans made the United States central to Europe’s fate.","**Self-determination:** Wilson’s language raised hopes across the colonized world (Erez Manela, *The Wilsonian Moment*, 2007).","**New institutions:** the League of Nations, the International Labour Organization and the mandate system.","**Atrocity:** from 1915 Ottoman authorities deported and killed Armenians on a mass scale; most genocide scholars call this a genocide, which the Turkish government rejects."]},
      "Japan used the war to expand: it took Qingdao and Germany’s Pacific islands north of the equator, and pressed the Twenty-One Demands on China (1915).",
      "Total war in practice meant conscription of millions, state control of industry and food, censorship and propaganda, women entering factories in large numbers, and blockades aimed at civilian supply. Fighting ended with the armistice of November 11, 1918; the peace treaties came afterwards, from June 1919."
     ],
     pro:[
      "Historiography of responsibility runs from Fritz Fischer’s argument that Germany sought war (1960s) to Christopher Clark’s *The Sleepwalkers* (2012), which spreads responsibility widely. Global historians shift the frame: the war was fought for and with empires, and its peace settlement left grievances in East Asia (Shandong) and the Middle East (the mandates) as well as Europe.",
      "For IR, the war produced the field itself (the first chair of international politics, the Woodrow Wilson Chair at Aberystwyth in Wales, founded in 1919; {{international-relations-field}}) and its first great debate, between hopes for law and institutions and realist warnings about power (E. H. Carr, *The Twenty Years’ Crisis*, 1939).",
      "Numbers: casualty figures vary by source and by whether disease and famine are counted; the influenza pandemic of 1918–19, spread partly by troop movements, killed tens of millions more. Always give the source of any figure.",
      "The war’s Asian effects are easy to miss. Japan’s wartime gains in Shandong and the Twenty-One Demands (1915) fueled Chinese nationalism, which exploded in the May Fourth Movement of 1919. Indian leaders who had backed the war effort expected political reform in return; the repression of 1919, including the killing of unarmed protesters at Amritsar on April 13, turned many toward mass non-cooperation."
     ]
    },
    related:["treaty-of-versailles","league-of-nations","causes-of-war","world-in-1900"],
    read:[{book:"owh2", where:"Chapter 11 “The War to End All Wars”"}],
    sources:[{t:"Britannica: How many people died during World War I?", url:"https://britannica.com/question/How-many-people-died-during-World-War-I"},{t:"Office of the Historian (US Department of State): The Paris Peace Conference and the Treaty of Versailles", url:"https://history.state.gov/milestones/1914-1920/paris-peace"}],
    checked:"2026-12"},

   {id:"treaty-of-versailles", title:"The Paris peace settlement (1919–23)", aka:["Treaty of Versailles","Paris Peace Conference","Racial Equality Proposal","Article 231"], tags:["international studies","history"],
    summary:"The treaties that ended the First World War, led by Versailles (1919): new borders, reparations, the League and the mandates, and promises of self-determination applied selectively.",
    levels:{
     starter:[
      "The Paris Peace Conference opened in January 1919. The **Treaty of Versailles** with Germany was signed on June 28, 1919. Germany lost about 13 percent of its European territory and all its colonies, its army was capped at 100,000 men, and Article 231 stated its responsibility for the war’s loss and damage, the basis for reparations (set in 1921 at 132 billion gold marks).",
      "Other treaties covered Austria (Saint-Germain), Bulgaria (Neuilly), Hungary (Trianon) and the Ottoman Empire (Sèvres, replaced by Lausanne in 1923). The settlement created the League of Nations.",
      "The US Senate never ratified Versailles, and the United States never joined the League.",
      {key:"A peace written by the victors that redrew Europe and the Middle East and left many peoples disappointed."}
     ],
     builder:[
      "**From Asia:** Germany’s rights in Shandong went to Japan, which triggered China’s May Fourth Movement (May 4, 1919); China refused to sign. Korea’s March First Movement for independence was suppressed.",
      "**The Racial Equality Proposal:** Japan proposed on February 13, 1919, to add racial equality to the League Covenant. On April 11 a softer version won 11 of 17 votes on the League of Nations Commission, but Wilson, as chair, ruled that unanimity was needed, given strong opposition from the British Empire delegation, pressed by Australia. Naoko Shimazu’s *Japan, Race and Equality* (1998) shows Japan’s motives were mixed: great-power status and the treatment of Japanese emigrants.",
      {table:[["Interpretation","Who argues it"],["Too harsh: a “Carthaginian peace”","John Maynard Keynes, 1919"],["A hard task; later policy failed","Margaret MacMillan, *Peacemakers*, 2001"],["The US declined to underwrite it","Adam Tooze, *The Deluge*, 2014"]]},
      "The map changed most in central and eastern Europe, where Poland, Czechoslovakia, the Kingdom of Serbs, Croats and Slovenes and the Baltic states emerged, and in the Middle East, where Ottoman Arab lands became League mandates under Britain and France ({{league-of-nations}}). The defeated states were not allowed to negotiate, and Soviet Russia was absent."
     ],
     pro:[
      "Historians now usually say the treaty was too harsh for Germans to accept and too weak to enforce, and stress that the road to 1939 ran through choices made in the 1920s and 1930s, including the Depression. Research on reparations has questioned whether they were as crippling as Keynes claimed, while acknowledging their political poison in Germany.",
      "Global historians stress the gap between the language of self-determination and its application: Erez Manela (*The Wilsonian Moment*, 2007) shows how Egyptian, Indian, Chinese and Korean nationalists turned to anticolonial politics after 1919. The Racial Equality Proposal is a standard case for IR debates on race in world order, from the {{postcolonialism-ir|postcolonial}} critique to {{constructivism|constructivist}} work on status and recognition.",
      "Careful wording: the proposal was not “voted down”; a majority supported it and it was excluded by a ruling on unanimity.",
      "For IR theory, Paris is the founding moment of liberal internationalism (Wilson’s Fourteen Points and the League) and of the realist critique that followed. It is also a standard case for the “security dilemma” of peace settlements: terms strict enough to reassure the victors may be resented enough to inspire revision."
     ]
    },
    related:["world-war-one","league-of-nations","interwar-crisis","postcolonialism-ir"],
    read:[{book:"owh2", where:"Chapter 12, section 12.1 “Recovering from World War I”"}],
    sources:[{t:"Office of the Historian (US Department of State): The Paris Peace Conference and the Treaty of Versailles", url:"https://history.state.gov/milestones/1914-1920/paris-peace"},{t:"Wikipedia: Racial Equality Proposal (with references to Shimazu 1998)", url:"https://en.wikipedia.org/wiki/Racial_Equality_Proposal"},{t:"Sally Marks, “The Myths of Reparations”, Central European History (1978)", url:"https://doi.org/10.1017/S0008938900018707"},{t:"University of Oregon (D. Luebke): The Burden of Reparations", url:"https://pages.uoregon.edu/dluebke/NaziGermany443/443Reparations.html"}],
    checked:"2026-11"},

   {id:"league-of-nations", title:"The League of Nations (1920–46)", aka:["League","Covenant","collective security","mandate system"], tags:["international studies","history","international organizations"],
    summary:"The first world organization for keeping peace, built on collective security. It had real successes on smaller issues but failed against great-power aggression in the 1930s.",
    levels:{
     starter:[
      "The League of Nations began work on January 10, 1920, in Geneva. Its founding document, the **Covenant**, was part of the peace treaties.",
      "It was built on **collective security**: members promised to respect each other’s territory and independence (Article 10) and to cut trade with any member that went to war in breach of the Covenant (Article 16).",
      "The United States never joined. Germany belonged from 1926 to 1933 and the Soviet Union from 1934 to 1939; Japan left after 1933. The League was formally dissolved in 1946, after the UN was founded.",
      {key:"A bold idea that depended on great powers that were absent, unwilling or themselves the aggressors."}
     ],
     builder:[
      {table:[["Successes","Failures"],["Åland Islands dispute settled (1921)","No reversal of Japan’s seizure of Manchuria (1931–33)"],["“Nansen passports” for stateless refugees (1922)","Weak sanctions on Italy over Ethiopia (1935–36)"],["Health work against epidemics","No answer to German rearmament after 1933"]]},
      "The **mandate system** (Article 22) put former German colonies and Ottoman Arab provinces under victor states as “a sacred trust of civilization”, in A, B and C classes. Iraq became the first mandate to win independence and League membership (1932). Japan received the South Seas Mandate in Micronesia.",
      "Japan was one of the League’s permanent Council members until it left in 1933 after the League adopted the Lytton Report on Manchuria.",
      "Most important decisions of the Assembly and Council required unanimity, so any member, including the state accused, could slow action. Sanctions depended on members choosing to apply them, and the absence of the United States weakened any economic pressure. Outside the League, the Washington Naval Conference (1921–22) and the Kellogg–Briand Pact (1928), which renounced war “as an instrument of national policy”, tried other routes to peace."
     ],
     pro:[
      "Revisionist histories rescue the League from simple failure. Susan Pedersen’s *The Guardians* (2015) argues that the Permanent Mandates Commission internationalized imperial rule, exposing it to scrutiny and petitions; Mark Mazower’s *No Enchanted Palace* (2009) traces the imperial thinking behind both League and UN. Much League technical work (health, labor, statistics, refugees) carried over into the UN system.",
      "IR theory reads the League through its debates: “idealists” were later accused of naivety (E. H. Carr, 1939), though historians of the field question whether a coherent “idealist” school ever existed. Realists stress that collective security fails when the strong won’t act; liberals reply that the UN fixed design flaws, giving the great powers permanent seats and a veto ({{united-nations}}).",
      "Membership counts: the League had 42 founding members; give a source and date for any other figure, since membership changed often."
     ]
    },
    related:["treaty-of-versailles","interwar-crisis","united-nations","world-war-one"],
    read:[{book:"owh2", where:"Chapter 12, sections 12.1 “Recovering from World War I” and 12.4 “Old Empires and New Colonies”"}],
    sources:[{t:"Office of the Historian (US Department of State): The Paris Peace Conference and the Treaty of Versailles", url:"https://history.state.gov/milestones/1914-1920/paris-peace"},{t:"Office of the Historian (US Department of State): The Mukden Incident of 1931 and the Stimson Doctrine", url:"https://history.state.gov/milestones/1921-1936/mukden-incident"}],
    checked:"2026-11"},

   {id:"interwar-crisis", title:"The interwar crisis (1929–39)", aka:["Great Depression","fascism","appeasement","Manchurian Incident","Munich"], tags:["international studies","history"],
    summary:"How the Great Depression, fascism and militarism, and aggression in Asia, Africa and Europe destroyed the 1920s order and led to the Second World War.",
    levels:{
     starter:[
      "The 1920s ended with the Wall Street crash of October 1929. In the **Great Depression** that followed, banks failed, unemployment soared, commodity prices collapsed and world trade fell by about two-thirds in value by 1933.",
      "Extreme movements gained ground. Fascists ruled Italy from 1922 and the Nazis Germany from 1933. In Japan the army grew more powerful; in 1931 officers staged the Mukden incident and occupied Manchuria.",
      "Aggression went unchecked: Manchuria (1931), Ethiopia (1935), full-scale war in China (1937), Austria and Czechoslovakia (1938–39). Britain and France’s policy of **appeasement** peaked at Munich in September 1938.",
      {key:"Economic collapse, extreme nationalism and a weak League turned a fragile peace into a second world war."}
     ],
     builder:[
      {table:[["Year","Event"],["1929","Wall Street crash"],["1931","Mukden incident; Japan occupies Manchuria"],["1933","Hitler becomes chancellor; Japan and Germany leave the League"],["1935","Italy invades Ethiopia"],["1937","Full-scale war between Japan and China; Nanjing Massacre"],["1938","Munich agreement"],["1939","Nazi–Soviet pact; Germany invades Poland"]]},
      "Charles Kindleberger’s *The World in Depression, 1929–1939* (1973) argued that no power stabilized the world economy: Britain could not, the United States would not. This became a root of hegemonic stability theory.",
      "Definitions of **fascism** differ: Roger Griffin (1991) stresses a myth of national rebirth; Robert Paxton (2004) what fascist movements did. Whether imperial Japan was fascist is debated; many historians prefer “militarism”.",
      "In Asia the sequence ran: the Mukden incident (September 1931), staged by officers of Japan’s Kwantung Army; Manchukuo (1932); Japan’s exit from the League after the Lytton Report (1933); full-scale war with China after the Marco Polo Bridge clash (July 1937); and the capture of Nanjing (December 1937). In Europe: Italy’s conquest of Ethiopia (1935–36), German rearmament, the Rhineland (1936), Austria and Munich (1938) and the invasion of Poland (1939)."
     ],
     pro:[
      "Nanjing, December 1937: historians agree that Japanese troops killed large numbers of prisoners and civilians and committed mass rape. The death toll is disputed, with scholarly estimates ranging from tens of thousands to over 200,000, and China’s official figure 300,000. In seminars, state the consensus on the event and the range on the numbers, with sources.",
      "Appeasement historiography moved from condemnation (the 1940 polemic *Guilty Men*) to explanations stressing military unreadiness, economic limits, imperial commitments and public opinion; A. J. P. Taylor’s *The Origins of the Second World War* (1961) provoked fierce debate by treating Hitler as an opportunist. For IR, appeasement remains a contested analogy in debates about how to respond to rising or revisionist powers.",
      "E. H. Carr’s *The Twenty Years’ Crisis* (1939) used this period to attack hopes for peace through law alone, founding modern realism ({{realism}}).",
      "Kindleberger’s argument became a root of hegemonic stability theory, the idea that an open world economy needs a leading power willing to stabilize it. Its critics, notably Robert Keohane in *After Hegemony* (1984), argued that institutions can sustain cooperation even when a hegemon declines."
     ]
    },
    related:["league-of-nations","world-war-two","asia-pacific-war","realism"],
    read:[{book:"owh2", where:"Chapter 12, section 12.3 “The Great Depression”, and Chapter 13, section 13.1 “An Unstable Peace”"}],
    sources:[{t:"Office of the Historian (US Department of State): The Mukden Incident of 1931 and the Stimson Doctrine", url:"https://history.state.gov/milestones/1921-1936/mukden-incident"},{t:"US-China Institute: review of The Nanking Atrocity, 1937–38 (estimates and historiography)", url:"https://china.usc.edu/node/21689"},{t:"Ministry of Foreign Affairs of Japan: Q&A on history issues (Nanjing)", url:"https://www.mofa.go.jp/policy/q_a/faq16.html"},{t:"Fujiwara Akira, “The Nanking Atrocity: An Interpretive Overview” (Asia-Pacific Journal, 2007; Tokyo tribunal verdict figure)", url:"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/70DD7B6E62656489E166F97537F35E8F/S1557466007022279a.pdf/the-nanking-atrocity-an-interpretive-overview.pdf"}],
    checked:"2026-11"},

   {id:"world-war-two", title:"The Second World War (1937/1939–45)", aka:["WWII","Second World War","Holocaust","Nuremberg"], tags:["international studies","history"],
    summary:"The deadliest war in history, fought in Europe, Africa and the Asia-Pacific. It included the Holocaust, ended with the atomic bombings, and produced the UN and the postwar order.",
    levels:{
     starter:[
      "In Europe the war began when Germany invaded Poland on September 1, 1939; in China, full-scale war with Japan had begun in 1937. The two merged in December 1941 when Japan attacked Pearl Harbor and European colonies in Asia.",
      "The **Holocaust** was the systematic, state-sponsored persecution and murder of six million Jews by Nazi Germany and its collaborators; the regime also murdered Roma, disabled people and many others.",
      "Germany surrendered in May 1945, Japan in August–September 1945 after the atomic bombings of Hiroshima and Nagasaki and the Soviet entry into the war.",
      {key:"Two regional wars that became one world war, and the source of almost every institution of the postwar order."}
     ],
     builder:[
      {table:[["Measure","Estimate (source)"],["All deaths","35 to 60 million (Britannica); other estimates are higher"],["China","About 20 million (US National WWII Museum)"],["Soviet Union","About 24 million (US National WWII Museum)"],["Hiroshima","About 140,000 by end of 1945 (City of Hiroshima)"],["Nagasaki","73,884 by end of 1945 (Nagasaki)"]]},
      "Most of the fighting and dying in Europe took place on the Eastern Front after Germany invaded the Soviet Union on June 22, 1941.",
      "**Tribunals:** Nuremberg (1945–46) and Tokyo (1946–48) tried leaders for crimes against peace, war crimes and crimes against humanity. Critics called them victors’ justice; India’s Justice Radhabinod Pal dissented at Tokyo.",
      "**New order:** the Bretton Woods institutions (1944) and the UN (1945) were designed to avoid interwar failures ({{bretton-woods-institutions}}, {{united-nations}}).",
      "The Nazi regime’s war in the East was also a war of racial annihilation. Besides the murder of six million Jews, it killed millions of Soviet prisoners of war and civilians, Poles, Roma, disabled people and others. In the Asia-Pacific, Japan’s war brought massacres, forced labor and famine across occupied China and Southeast Asia ({{asia-pacific-war}})."
     ],
     pro:[
      "Numbers are uncertain because records were destroyed or never kept, borders moved, and famine and disease deaths are hard to separate from violence. Give ranges, sources and what is counted.",
      "Dating the war is itself an argument: 1939 centers Europe; 1937 or 1931 centers China; 1941 centers the United States. Rana Mitter’s *Forgotten Ally* (2013) argues that China’s war was long neglected in Western accounts.",
      "Debates seminars often meet: why Japan surrendered (Tsuyoshi Hasegawa, *Racing the Enemy*, 2005, stresses Soviet entry); the morality and necessity of the atomic bombings; how far the war, by weakening European empires, accelerated decolonization ({{decolonization}}); and how memory politics in Europe and East Asia still shape relations between states.",
      "The tribunals’ legal legacy is large: the charges of crimes against humanity and aggression (“crimes against peace”) feed directly into today’s international criminal law and the International Criminal Court ({{international-courts}}). So does the critique: that only the defeated were tried, and that some Allied actions, such as area bombing, were never judged."
     ]
    },
    related:["interwar-crisis","asia-pacific-war","united-nations","bretton-woods-institutions","decolonization"],
    read:[{book:"owh2", where:"Chapter 13 “The Causes and Consequences of World War II”"}],
    sources:[{t:"Britannica: World War II, costs of the war", url:"https://britannica.com/event/World-War-II/Costs-of-the-war"},{t:"The National WWII Museum: Research Starters, worldwide deaths in World War II", url:"https://www.nationalww2museum.org/students-teachers/student-resources/research-starters/research-starters-worldwide-deaths-world-war"},{t:"United States Holocaust Memorial Museum: Learn about the Holocaust", url:"https://www.ushmm.org/learn/holocaust"}],
    checked:"2026-11"},

   {id:"asia-pacific-war", title:"The Asia-Pacific War (1931/1937–45)", aka:["Pacific War","Second Sino-Japanese War","Fifteen Years’ War","Greater East Asia War"], tags:["international studies","history","Asia-Pacific"],
    summary:"Japan’s wars in China, Southeast Asia and the Pacific, from Manchuria (1931) and full-scale war with China (1937) to surrender in 1945, and their contested memory.",
    levels:{
     starter:[
      "Japan occupied Manchuria in 1931 and began full-scale war with China in July 1937. In December 1941 it attacked Pearl Harbor, Malaya, Hong Kong and the Philippines, and soon ruled most of Southeast Asia.",
      "Occupation brought great suffering: massacres such as at Nanjing (1937), forced labor, famine and the system of military brothels whose victims are known as “comfort women”.",
      "After the atomic bombings of Hiroshima (August 6, 1945) and Nagasaki (August 9) and the Soviet declaration of war (August 8), Japan announced surrender on August 15 and signed on September 2, 1945.",
      {key:"For much of Asia, the Second World War began years before 1939 and was a war against Japan’s empire."}
     ],
     builder:[
      {table:[["Name","What it emphasizes"],["Pacific War","The US–Japan war, from 1941"],["Second Sino-Japanese War / War of Resistance","China’s war, from 1937"],["Asia-Pacific War","The whole region, often from 1931 or 1937"],["Fifteen Years’ War","Used by some in Japan, counting from 1931"]]},
      "Japan described its empire as a “Greater East Asia Co-Prosperity Sphere”. In some colonies, such as Indonesia and Burma, occupation authorities armed and organized nationalist groups, which later fought for independence against returning European powers ({{decolonization}}).",
      "In the 1993 Kōno Statement, Japan’s government acknowledged that the wartime military was “directly or indirectly” involved in the comfort stations and apologized; disputes over responsibility and redress continue, especially between Japan and South Korea.",
      {table:[["Date","Event"],["September 18, 1931","Mukden incident; occupation of Manchuria"],["July 7, 1937","Marco Polo Bridge clash; full-scale war with China"],["December 1937","Fall of Nanjing and the Nanjing Massacre"],["December 7–8, 1941","Attacks on Pearl Harbor, Malaya, Hong Kong and the Philippines"],["February 1942","Fall of Singapore"],["June 1942","Battle of Midway"],["August 6 and 9, 1945","Atomic bombings of Hiroshima and Nagasaki"],["August 8, 1945","Soviet declaration of war"],["September 2, 1945","Formal surrender"]]}
     ],
     pro:[
      "Contested memory is a core topic in East Asian IR. Seminars meet the Tokyo tribunal and its critics (including Justice Pal’s dissent), Japan’s acceptance of the tribunal’s judgments in the 1951 San Francisco Peace Treaty ({{cold-war-in-asia}}), textbook controversies, and visits by politicians to the Yasukuni Shrine, which honors Japan’s war dead including convicted war criminals.",
      "The scholarly approach: separate established facts (that atrocities such as Nanjing occurred) from disputed details (death tolls), report ranges with sources, and describe positions (“the Chinese government says…”, “some Japanese historians argue…”) without adopting one.",
      "Key works: John Dower, *Embracing Defeat* (1999), on Japan under occupation; Rana Mitter, *Forgotten Ally* (2013), on China’s war; Tsuyoshi Hasegawa, *Racing the Enemy* (2005), on the surrender.",
      "A long-running debate asks how far Japan’s occupation of Southeast Asia accelerated decolonization. Occupation destroyed the myth of European invincibility and in places armed nationalist movements, but it was also brutal and exploitative; historians stress that nationalists in Indonesia, Burma, Vietnam and elsewhere had their own aims and turned against Japan as well as against the returning colonial powers."
     ]
    },
    related:["interwar-crisis","world-war-two","cold-war-in-asia","decolonization"],
    read:[{book:"owh2", where:"Chapter 13, sections 13.1 “An Unstable Peace”, 13.2 “Theaters of War” and 13.4 “Out of the Ashes”"}],
    sources:[{t:"City of Hiroshima: the atomic bombing and its death toll", url:"https://www.city.hiroshima.lg.jp/site/english/9803.html"},{t:"Nagasaki Peace site: damage caused by the atomic bombing", url:"https://nagasakipeace.jp/en/reference/materials/kids/higai.html"},{t:"US-China Institute: review of The Nanking Atrocity, 1937–38", url:"https://china.usc.edu/node/21689"}],
    checked:"2026-11"},

   {id:"cold-war-in-asia", title:"The Cold War in Asia", aka:["Korean War","Vietnam War","San Francisco system","hub and spokes","Sino-Soviet split"], tags:["international studies","history","Asia-Pacific"],
    summary:"How the Cold War became hot in Asia: the Chinese revolution, the Korean and Vietnam wars and the San Francisco system of US alliances. It also covers the Sino-Soviet split and an ending unlike Europe’s.",
    levels:{
     starter:[
      "In Asia the Cold War involved real wars. The Communists won China’s civil war and founded the People’s Republic on October 1, 1949. North Korea invaded the South in June 1950; China entered the war in October 1950; an armistice stopped the fighting in July 1953, but there is still no peace treaty.",
      "In Vietnam, France’s colonial war (1946–54) was followed by a US war that ended with the fall of Saigon on April 30, 1975.",
      "Japan, occupied from 1945 to 1952, signed the San Francisco Peace Treaty and a security treaty with the United States in 1951.",
      {key:"The Cold War in Asia mixed superpower rivalry with civil war, revolution and decolonization."}
     ],
     builder:[
      "**The San Francisco system:** the Peace Treaty (signed September 8, 1951, by Japan and 48 Allied nations; in force April 28, 1952), plus bilateral US alliances with Japan (1951), the Philippines (1951), Australia and New Zealand (ANZUS, 1951), South Korea (1953) and the Republic of China (1954–80), and SEATO (1954–77). Neither Chinese government was invited to San Francisco; the Soviet Union refused to sign.",
      "**Hub and spokes:** unlike NATO, these alliances linked each ally to the United States rather than to each other. Victor Cha (*Powerplay*, 2016) argues the United States wanted to restrain its allies; others stress regional reluctance to ally with Japan.",
      "**Triangle:** the Sino-Soviet split (from the late 1950s; border clashes in 1969) let the United States open to China (Nixon’s visit, 1972). Japan normalized relations with Beijing in 1972, the United States in 1979.",
      "Vietnam in brief: Ho Chi Minh declared independence on September 2, 1945; France was defeated at Dien Bien Phu in May 1954; the Geneva Accords divided Vietnam temporarily; US combat troops arrived from 1965; the Paris Peace Accords were signed in January 1973; and Saigon fell on April 30, 1975."
     ],
     pro:[
      "Debates: Korea’s war as civil war or international war (Bruce Cumings versus documents from Soviet archives showing Stalin’s approval of the invasion); whether “proxy war” hides local agency (Odd Arne Westad, {{odd-arne-westad}}); and why US alliance design in Asia differed from Europe.",
      "The San Francisco treaty’s territorial clauses renounced Japanese claims without always naming who gained sovereignty. That ambiguity is one root of disputes that remain unresolved as of 2026. Describe them neutrally, using each side’s name for contested places where relevant.",
      "The Cold War’s end in Asia differed: communist parties kept power in China, Vietnam, Laos and North Korea; Korea stayed divided; democratization came through popular movements in the Philippines (1986), South Korea (1987), Taiwan (from 1987) and Mongolia (1990). Some scholars argue the Cold War never fully ended in East Asia."
     ]
    },
    related:["cold-war","asia-pacific-war","end-of-the-cold-war","odd-arne-westad","nuclear-weapons"],
    read:[{book:"owh2", where:"Chapter 14, sections 14.2 “The Spread of Communism” and 14.4 “Global Tensions and Decolonization”"}],
    sources:[{t:"National Diet Library (Japan): The San Francisco Peace Treaty and the US–Japan Security Treaty", url:"https://www.ndl.go.jp/modern/e/cha5/description14.html"},{t:"EBSCO Research Starters: Treaty of Peace with Japan is signed in San Francisco", url:"https://www.ebsco.com/research-starters/history/treaty-peace-japan-signed-san-francisco"},{t:"Office of the Historian (US Department of State): Kennan and containment, 1947", url:"https://history.state.gov/departmenthistory/short-history/kennan"}],
    checked:"2026-11"},

   {id:"end-of-the-cold-war", title:"The end of the Cold War (1985–91)", aka:["fall of the Berlin Wall","glasnost","perestroika","1989 revolutions","collapse of the Soviet Union"], tags:["international studies","history"],
    summary:"How the Cold War ended, from Gorbachev’s reforms to the 1989 revolutions and the Soviet Union’s dissolution in 1991, and why scholars still argue about why.",
    levels:{
     starter:[
      "Mikhail Gorbachev became Soviet leader in 1985 and launched **glasnost** (openness) and **perestroika** (restructuring). He signed the INF Treaty (1987) and withdrew from Afghanistan (1989).",
      "In 1989 communist governments in Eastern Europe fell, mostly peacefully. The Berlin Wall opened on November 9, 1989, Germany reunified on October 3, 1990, and the Soviet Union dissolved in December 1991 into 15 states.",
      "In China, protests were crushed on June 4, 1989, and the Communist Party stayed in power.",
      {key:"The Cold War ended with surprisingly little violence in Europe, and with no clean ending in East Asia."}
     ],
     builder:[
      {table:[["Explanation","Emphasis"],["Realist","Soviet economic decline and overstretch (Brooks and Wohlforth, 2000)"],["Liberal","Interdependence and Helsinki human rights norms (Daniel Thomas, *The Helsinki Effect*, 2001)"],["Constructivist","Gorbachev’s “new thinking” (Robert English, 2000)"],["Individuals and people","Leaders’ choices and mass protest"]]},
      "None of the main IR theories predicted a peaceful end, a point John Lewis Gaddis made in 1992. That failure fueled the rise of constructivism ({{constructivism}}).",
      {table:[["Date", "Event"], ["1985", "Gorbachev becomes Soviet leader"], ["1986", "Vietnam launches Đổi Mới market reforms"], ["December 1987", "INF Treaty"], ["February 1989", "Soviet withdrawal from Afghanistan completed"], ["June 4, 1989", "Poland’s partly free elections; crackdown in Beijing"], ["November 9, 1989", "Berlin Wall opens"], ["October 3, 1990", "Germany reunified"], ["December 1991", "Soviet Union dissolves"]]},
      "In East Asia the same years brought democratization through popular movements in the Philippines (1986) and South Korea (1987), the lifting of martial law in Taiwan (1987) and multi-party politics in Mongolia (1990), while China’s Communist Party kept power and deepened market reforms."
     ],
     pro:[
      "Dating varies: 1989 (the Wall), 1990 (German unity and the Charter of Paris) or December 1991 (Soviet dissolution). Each choice implies a view of what the Cold War was: a division of Europe, a superpower rivalry, or an ideological contest.",
      "Post-Cold War arguments begin here. Whether Western leaders promised in 1990 that NATO would not expand eastward is disputed; Mary Sarotte’s *Not One Inch* (2021) is the most cited archival study. Present the evidence and the positions without adopting one.",
      "For Asia, the end meant normalization (China–South Korea relations in 1992), the Cambodian peace agreements (1991) and continued division in Korea ({{cold-war-in-asia}}).",
      "For IR theory, the end of the Cold War was a test that the main theories were judged to have failed: realism expected a declining superpower to fight rather than let its alliance dissolve. Constructivists answered that ideas and identities had changed in Moscow; realists replied that material decline forced the choices. The debate shaped the field for a generation and fed the optimism of Fukuyama’s “end of history” ({{post-cold-war-order}})."
     ]
    },
    related:["cold-war","cold-war-in-asia","post-cold-war-order","constructivism"],
    read:[{book:"owh2", where:"Chapter 14, section 14.5 “A New World Order”"}],
    sources:[{t:"Britannica: Cold War", url:"https://www.britannica.com/event/Cold-War"},{t:"United Nations: Growth in United Nations membership", url:"https://www.un.org/en/about-us/growth-in-un-membership"}],
    checked:"2026-11"},

   {id:"third-world-project", title:"The Third World project", aka:["Bandung","Non-Aligned Movement","Group of 77","New International Economic Order","NIEO","Third World"], tags:["international studies","history","Global South"],
    summary:"The attempt by newly independent states to build a fairer world order through solidarity, non-alignment and the UN. It ran from Bandung (1955) to the New International Economic Order (1974).",
    levels:{
     starter:[
      "**Third World** was coined in 1952 by the French demographer Alfred Sauvy, comparing poorer countries to the “Third Estate” of the French Revolution: ignored, but wanting to count.",
      "Newly independent states built a common voice: the Bandung Conference of 29 Asian and African governments (1955), the Non-Aligned Movement (Belgrade, 1961, 25 countries), the Group of 77 at the UN (1964) and the call for a New International Economic Order (1974).",
      "They wanted an end to colonialism and racism, freedom from Cold War blocs, fairer trade and more voice in world institutions.",
      {key:"Decolonization wasn’t only about flags: new states tried to change the rules of the world order."}
     ],
     builder:[
      {table:[["Year","Milestone"],["1955","Bandung: ten principles"],["1960","UN resolution 1514 on independence"],["1961","First Non-Aligned summit, Belgrade"],["1962","Assembly endorses permanent sovereignty over natural resources"],["1964","G77 and UNCTAD (Raúl Prebisch)"],["1974","NIEO Declaration (resolution 3201); Charter of Economic Rights and Duties of States"]]},
      "The NIEO asked for fairer commodity prices, the right to nationalize natural resources, rules for multinational corporations, technology transfer and more say in the IMF and World Bank. Major industrial economies opposed most of it; the 1982 debt crisis and structural adjustment reversed its direction ({{development-ir}}).",
      "Bandung (April 18–24, 1955) was sponsored by Burma, Ceylon (Sri Lanka), India, Indonesia and Pakistan. Its final communiqué set out ten principles, including respect for human rights and the UN Charter, sovereignty and territorial integrity, the equality of races and nations, non-intervention and peaceful settlement of disputes. The Non-Aligned Movement’s founding leaders included Tito (Yugoslavia), Nehru (India), Nasser (Egypt), Sukarno (Indonesia) and Nkrumah (Ghana)."
     ],
     pro:[
      "Vijay Prashad’s *The Darker Nations* (2007) calls it the “Third World project” and traces its rise and its defeat by debt, authoritarianism and division. Adom Getachew’s *Worldmaking after Empire* (2019) reads anticolonial thinkers as world-makers who saw self-determination as freedom from domination in the world economy, not just independence.",
      "Critics note the movement’s diversity and contradictions: members fought wars with each other, many were authoritarian, and some aligned closely with one bloc while claiming non-alignment. Bandung itself included US allies such as Pakistan, the Philippines, Thailand, Turkey and Japan alongside China.",
      "Legacy: today’s “Global South” language ({{global-ir}}), demands for UN Security Council and IMF reform, and India’s “strategic autonomy” all draw on this history.",
      "IR theory meets this history in several places: dependency and world-systems theory ([[dependency-theory]], [[world-systems-theory]]), the Prebisch–Singer argument on falling commodity prices, Global IR’s call to take non-Western ideas seriously, and postcolonial critiques of a world order designed before most of today’s states existed."
     ]
    },
    related:["decolonization","development-ir","global-ir","theories-global-inequality"],
    read:[{book:"owh2", where:"Chapter 14, section 14.3 “The Non-Aligned Movement”"}],
    sources:[{t:"Office of the Historian (US Department of State): Bandung Conference (Asian-African Conference), 1955", url:"https://history.state.gov/milestones/1953-1960/bandung-conf"},{t:"Archives of Yugoslavia: the first conference of non-aligned countries, Belgrade 1961", url:"https://arhivyu.rs/en/izlozbe/izlozbe-arhiva/2021_prva_konferentsija_shefova_drzhava_ili_vlada_nesvrstanikh_zemalja_beograd_1961"},{t:"United Nations: Decolonization (global issues)", url:"https://www.un.org/en/global-issues/decolonization"},{t:"Foreign Relations of the United States 1948, vol. VI, doc. 448 (20 December 1948: ECA suspends aid for Indonesia)", url:"https://history.state.gov/historicaldocuments/frus1948v06/d448"},{t:"University of Oxford, Faculty of History: Was the Gold Coast ‘decolonized’ or did Ghana win independence? (teaching resource)", url:"https://www.history.ox.ac.uk/files/teachingresourceghanasindependencepdf"},{t:"Chemins de mémoire (French Ministry of the Armed Forces): 1962, the end of the war in Algeria", url:"https://www.cheminsdememoire.gouv.fr/en/node/8523"}],
    checked:"2026-11"},

   {id:"post-cold-war-order", title:"The world since 1991", aka:["unipolar moment","liberal international order","globalization","rise of China","multipolarity"], tags:["international studies","history","current debates"],
    summary:"From US predominance and globalization to 9/11, the 2008 crisis and the rise of China and India. It also covers the debate, as of 2026, about whether the liberal international order is ending.",
    levels:{
     starter:[
      "After 1991 the United States was the only superpower, a “unipolar moment”. Trade and finance globalized; the WTO opened in 1995 and China joined in 2001.",
      "Big shocks followed: the Asian financial crisis (1997–98), the attacks of September 11, 2001, and the wars in Afghanistan and Iraq, and the global financial crisis of 2008.",
      "China became the second-largest economy in 2010, and India the most populous country in 2023 (by UN estimates). Russia invaded Ukraine in February 2022.",
      {key:"The big question of the field today: is the US-led liberal order ending, changing, or being renegotiated?"}
     ],
     builder:[
      {table:[["Idea","Author","Date"],["Unipolar moment","Charles Krauthammer","1990/91"],["End of history","Francis Fukuyama","1989; book 1992"],["Clash of civilizations","Samuel Huntington","1993; book 1996"],["Globalization trilemma","Dani Rodrik","2011"],["Resilient liberal order","G. John Ikenberry","2001, 2011"],["Order “bound to fail”","John Mearsheimer","2019"],["Multiplex world","Amitav Acharya","2014"]]},
      "Groupings multiplied: the G20 leaders’ summits (from 2008), BRICS (summits from 2009, expanded from 2024), the Quad (revived 2017) and Japan’s “Free and Open Indo-Pacific” (from 2016). On March 2, 2022, the UN General Assembly demanded Russia’s withdrawal from Ukraine by 141 votes to 5, with many abstentions.",
      "Key events, with dates: the Gulf War (1991); the WTO’s opening (1995); the Asian financial crisis (1997–98); NATO enlargement (1999, 2004); China’s WTO entry (December 2001); the 9/11 attacks (2001) and the wars in Afghanistan (from 2001) and Iraq (from 2003); the collapse of Lehman Brothers (September 2008) and the first G20 leaders’ summit (November 2008); China passing Japan as the second-largest economy (2010); the Belt and Road Initiative (2013); and Russia’s annexation of Crimea (2014) and full-scale invasion of Ukraine (2022)."
     ],
     pro:[
      "Write about this period with dates and attribution. Facts change monthly: as of December 2026, the United States had announced sweeping tariffs (2025), seen the Supreme Court strike down those based on an emergency law (February 2026), completed withdrawals from the WHO and the Paris Agreement (January 2026) and announced that it would leave 66 international organizations and treaties (January 2026); observers disagree about what these show.",
      "Contested questions to present neutrally: NATO enlargement and Russia (Mearsheimer 2014 versus his critics; Sarotte 2021 on the 1990 assurances); the legality of the 2003 Iraq war; whether the liberal order was ever liberal or international (Allison 2018; many Global South scholars); and how to describe today’s polarity ({{realism}}, {{liberalism-ir}}, {{global-ir}}).",
      "Avoid predictions in academic writing on live debates. Report positions, evidence and what each author counts as power or order, then argue your own view clearly labeled.",
      "Globalization’s critics and defenders also need careful handling. Joseph Stiglitz (*Globalization and Its Discontents*, 2002) attacked IMF policy in the Asian crisis; Branko Milanovic (*Global Inequality*, 2016) showed who gained from 1988 to 2008; Dani Rodrik (*The Globalization Paradox*, 2011) set out the trilemma of hyperglobalization, democracy and national sovereignty. Supporters stress the fall in extreme poverty, especially in East and South Asia."
     ]
    },
    related:["end-of-the-cold-war","global-ir","realism","liberalism-ir","bretton-woods-institutions","global-trade"],
    read:[{book:"owh2", where:"Chapter 15 “The Contemporary World and Ongoing Challenges”"},{book:"eir", where:"Chapter 17 “Managing Global Security Beyond ‘Pax Americana’”"}],
    sources:[{t:"UN DESA Population Division: India overtakes China as the world’s most populous country", url:"https://www.un.org/development/desa/pd/node/4293"},{t:"Permanent Mission of Germany to the UN: General Assembly resolution on aggression against Ukraine (2 March 2022)", url:"https://new-york-un.diplo.de/un-en/2515114-2515114"},{t:"Resolution Foundation (Adam Corlett): Examining an elephant (2016)", url:"https://www.resolutionfoundation.org/app/uploads/2016/09/Examining-an-elephant.pdf"}],
    checked:"2026-12"},

   {id:"eric-hobsbawm", title:"Eric Hobsbawm", aka:["Hobsbawm","The Age of Extremes","short twentieth century"], tags:["international studies","thinkers","history"],
    summary:"British Marxist historian (1917–2012) whose four “Age of…” books framed how many people periodize modern history. The last, The Age of Extremes (1994), covers the “short twentieth century” of 1914–1991.",
    levels:{
     starter:[
      "Eric Hobsbawm was a British historian, born in Alexandria, Egypt, in 1917, who grew up in Vienna and Berlin and spent his teaching career in London. He died in 2012.",
      "He wrote four famous surveys of world history: *The Age of Revolution* (1962), *The Age of Capital* (1975), *The Age of Empire* (1987) and *The Age of Extremes* (1994).",
      "*The Age of Extremes* called 1914–1991 the **“short twentieth century”**: an era that began with the First World War and ended with the collapse of the Soviet Union.",
      {key:"When a seminar talks about the “short twentieth century”, it is borrowing Hobsbawm’s frame."}
     ],
     builder:[
      "Hobsbawm divided the short century into an “Age of Catastrophe” (1914 to the late 1940s), a “Golden Age” of postwar growth, and a “Landslide” of crisis from the 1970s. *The Age of Empire* covers 1875–1914, the world of Lesson 1 of this unit.",
      "Two other books are widely used in IR and nationalism studies: *The Invention of Tradition* (1983, edited with Terence Ranger), on how “ancient” national traditions were often recent creations, and *Nations and Nationalism since 1780* (1990).",
      "Use him in seminars for periodization (why 1914 and 1991?), for the link between economics and politics, and for nationalism as a modern construction ([[nationalism]]).",
      "In seminars, *The Age of Extremes* is useful for its big claims: that the world wars and the Depression were one connected catastrophe, that the postwar “Golden Age” of growth was historically unusual, and that the century’s central conflict was between capitalism and the communist alternative born in 1917. Each of these can be tested against Asian, African or Latin American evidence."
     ],
     pro:[
      "Hobsbawm joined the British Communist Party in 1936 and stayed a member for decades, though he publicly opposed the Soviet interventions in Hungary (1956) and Czechoslovakia (1968). Critics argued that this made him too forgiving of the Soviet experiment; admirers point to the range and clarity of his synthesis.",
      "Edward Said, reviewing *The Age of Extremes* in the *London Review of Books* (1995), criticized its preference for Western authorities on non-Western matters. Global historians since then have written world histories less centered on Europe.",
      "His periodization is itself debatable: from Asia, 1945 (empire’s end), 1949 (China) or 1978 (China’s reforms) can look like bigger turning points than 1991.",
      "Hobsbawm’s Marxism shaped his questions more than his conclusions: he stressed economic change, class and the material roots of politics, while writing narrative history for general readers. His work on nationalism remains central to the “modernist” view that nations are recent creations, a view challenged by scholars such as Anthony D. Smith, who stressed older ethnic roots."
     ]
    },
    related:["world-war-one","end-of-the-cold-war","odd-arne-westad","world-in-1900"],
    sources:[{t:"The Scotsman: Obituary, Eric Hobsbawm, historian", url:"https://www.scotsman.com/news/obituaries/obituary-eric-hobsbawm-historian-1605856"},{t:"London Review of Books: Edward Said, “Contra Mundum” (review of Age of Extremes, 1995)", url:"https://www.lrb.co.uk/v17/n05/edward-said/contra-mundum"}],
    checked:"2026-11"},

   {id:"odd-arne-westad", title:"Odd Arne Westad", aka:["Westad","The Global Cold War"], tags:["international studies","thinkers","history"],
    summary:"Norwegian historian (born 1960) whose The Global Cold War (2005) moved the Cold War’s center from Europe to Asia, Africa and Latin America.",
    levels:{
     starter:[
      "Odd Arne Westad is a Norwegian historian of the Cold War and of China, born in 1960. He has held professorships in Britain and the United States.",
      "His best-known book, *The Global Cold War* (2005), won the Bancroft Prize. It argues that the Cold War’s most important and deadliest effects were in the Third World, where the superpowers intervened in revolutions and civil wars.",
      {key:"Westad’s question: what did the Cold War look like from Angola, Vietnam or Afghanistan rather than from Washington or Moscow?"}
     ],
     builder:[
      "Key works: *Decisive Encounters* (2003), on the Chinese civil war; *The Global Cold War* (2005); *Restless Empire: China and the World since 1750* (2012); *The Cold War: A World History* (2017). He co-edited the three-volume *Cambridge History of the Cold War*.",
      "His argument: both superpowers saw themselves as carrying universal ideologies, and both intervened in the Third World to prove them, while local actors used superpower aid for their own aims. That is why “proxy war” is only part of the story ([[proxy-war]]).",
      "Use him in seminars to decenter the Cold War, and to connect it with decolonization ({{third-world-project}}).",
      "*The Global Cold War* covers US and Soviet interventions from Vietnam to Angola, Ethiopia, Iran, Afghanistan and Central America. Its subtitle, *Third World Interventions and the Making of Our Times*, signals its claim that many of today’s conflicts and regimes have roots in those interventions."
     ],
     pro:[
      "Westad belongs to the “global” or “international history” turn, which uses archives from many countries (including Soviet, Chinese and Eastern European records opened after 1991) and asks how local actors shaped great-power policy.",
      "Debates: some historians think ideology-centered accounts like his underplay security and economic interests; others argue that even “global” Cold War histories still organize the story around the superpowers. His later work on China and on China–Korea relations brings the same long view to East Asia.",
      "For IR students, his work is a model of combining structure (bipolarity) with agency (local revolutionaries and governments).",
      "Seminar uses: pair Westad with Gaddis to compare superpower-centered and global accounts; with Prashad or Getachew to compare the Cold War and the Third World project; and with Cumings or Logevall for case studies in Korea and Vietnam ({{cold-war-in-asia}})."
     ]
    },
    related:["cold-war","cold-war-in-asia","third-world-project","eric-hobsbawm"],
    sources:[{t:"Faculty profile: Odd Arne Westad", url:"https://fas.yale.edu/news-announcements/new-faculty-announcements/new-ladder-faculty-and-professors-2019-20/odd-arne-westad"},{t:"Wikipedia: Odd Arne Westad", url:"https://en.wikipedia.org/wiki/Odd_Arne_Westad"},{t:"National Security Archive: Cuba and Angola, 1975 (Gleijeses, Conflicting Missions)", url:"https://nsarchive2.gwu.edu/NSAEBB/NSAEBB67/"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"imperialism", term:"Imperialism", def:"Extending a state’s power over other peoples, either by formal rule (colonies) or by informal control through loans, trade privileges, “advisers” and threats of force.", codex:"world-in-1900"},
   {id:"informal-empire", term:"Informal empire", def:"Control over another country without ruling it directly: the local government stays in place, but outsiders steer it through loans, trade privileges, “advisers” and the threat of force. Gallagher and Robinson (1953) made the term widely used.", codex:"world-in-1900"},
   {id:"protectorate", term:"Protectorate", def:"A state that keeps its own ruler but hands key powers, usually foreign affairs and defense, to a stronger state. Korea became a Japanese protectorate in 1905 before it was annexed in 1910.", codex:"russo-japanese-war"},
   {id:"scramble-for-africa", term:"Scramble for Africa", def:"The rush by European powers, from about 1880 to 1914, to claim almost all of Africa. By 1914 only Ethiopia and Liberia remained independent.", codex:"world-in-1900"},
   {id:"extraterritoriality", term:"Extraterritoriality", def:"An arrangement under which foreigners are exempt from local courts and tried by courts of their own country. It was part of the unequal treaties imposed on China and Japan.", codex:"world-in-1900"},
   {id:"unequal-treaty", term:"Unequal treaty", def:"A treaty imposed by stronger powers that limits a weaker state’s sovereignty, for example by fixing its tariffs or granting foreigners extraterritoriality. The term was used especially for 19th-century treaties with China, Japan and Siam.", codex:"world-in-1900"},
   {id:"meiji-restoration", term:"Meiji Restoration (1868)", def:"The overthrow of Japan’s Tokugawa shogunate in the name of the emperor, followed by rapid state-building, industrialization and military reform.", codex:"russo-japanese-war"},
   {id:"anglo-japanese-alliance", term:"Anglo-Japanese Alliance (1902)", def:"A treaty of January 30, 1902, in which Britain and Japan promised neutrality if the other fought one power over China or Korea, and help if a second power joined. It lapsed in 1923.", codex:"russo-japanese-war"},
   {id:"standard-of-civilisation", term:"Standard of civilization", def:"The test 19th- and early 20th-century European powers used to decide which non-European states counted as full, equal members of international society. Gerrit Gong (1984) reconstructed it.", codex:"world-in-1900"},
   {id:"total-war", term:"Total war", def:"War in which states mobilize their whole society and economy, not just armies, and the line between soldiers and civilians blurs, as in the two world wars.", codex:"world-war-one"},
   {id:"armistice", term:"Armistice", def:"An agreement between warring sides to stop fighting. It is not a peace treaty: the Korean armistice of 1953 has never been replaced by one.", codex:"world-war-one"},
   {id:"racial-equality-proposal", term:"Racial Equality Proposal (1919)", def:"Japan’s proposal to add a statement of racial equality to the League of Nations Covenant. A majority on the drafting commission supported it, but it was excluded when the chair ruled that unanimity was needed.", codex:"treaty-of-versailles"},
   {id:"collective-security", term:"Collective security", def:"An arrangement in which all members treat aggression against any one of them as an attack on all. Unlike an alliance, it is aimed at any aggressor, including a member.", codex:"league-of-nations"},
   {id:"mandate-system", term:"Mandate system", def:"The League of Nations arrangement (Article 22) under which victor states administered former German colonies and Ottoman Arab provinces, in A, B and C classes, under League supervision.", codex:"league-of-nations"},
   {id:"great-depression", term:"Great Depression", def:"The worldwide economic collapse that began with the Wall Street crash of October 1929, bringing bank failures, mass unemployment, falling prices and a collapse in world trade.", codex:"interwar-crisis"},
   {id:"fascism", term:"Fascism", def:"A form of extreme nationalist politics, first in Italy (1922) and Nazi Germany (1933). It is marked by a cult of the leader, glorified violence and hostility to liberalism and communism. Scholars define it in different ways.", codex:"interwar-crisis"},
   {id:"appeasement", term:"Appeasement", def:"A policy of making concessions to a threatening power to avoid war, especially Britain and France’s policy toward Nazi Germany up to the Munich agreement of 1938.", codex:"interwar-crisis"},
   {id:"holocaust", term:"Holocaust", def:"The systematic, state-sponsored persecution and murder of six million Jews by Nazi Germany and its collaborators during the Second World War.", codex:"world-war-two"},
   {id:"atomic-bombings", term:"Atomic bombings of Hiroshima and Nagasaki", def:"The US nuclear attacks on Hiroshima (August 6, 1945) and Nagasaki (August 9, 1945), the only uses of nuclear weapons in war. Each city counts its dead by the end of 1945 at about 140,000 and 73,884.", codex:"asia-pacific-war"},
   {id:"war-crimes-tribunals", term:"War crimes tribunals (Nuremberg and Tokyo)", def:"The international military tribunals at Nuremberg (1945–46) and Tokyo (1946–48) that tried German and Japanese leaders, including for the new charges of crimes against peace and crimes against humanity.", codex:"world-war-two"},
   {id:"iron-curtain", term:"Iron curtain", def:"Winston Churchill’s 1946 image for the division of Europe between the Soviet-dominated East and the West.", codex:"cold-war"},
   {id:"containment", term:"Containment", def:"The US Cold War strategy of stopping the spread of Soviet power and communism, named by George Kennan in 1947.", codex:"cold-war"},
   {id:"communism", term:"Communism", def:"A political ideology aiming at a classless society. In its 20th-century Soviet form, it was a one-party state guided by Marxism–Leninism that owned most of the economy.", codex:"cold-war"},
   {id:"historiography", term:"Historiography", def:"The study of how historians have interpreted a subject and how those interpretations have changed. Examples are the orthodox, revisionist and post-revisionist schools on the Cold War’s origins.", codex:"cold-war"},
   {id:"arms-control", term:"Arms control", def:"Agreements between rivals to limit, test or verify weapons while their rivalry continues, such as the Partial Test Ban Treaty (1963) or SALT I (1972). Disarmament aims to reduce or remove weapons altogether.", codex:"nuclear-weapons"},
   {id:"domino-theory", term:"Domino theory", def:"The Cold War belief, voiced by President Eisenhower in 1954, that if one country fell to communism its neighbors would follow. It was used to justify US intervention in Southeast Asia.", codex:"cold-war-in-asia"},
   {id:"proxy-war", term:"Proxy war", def:"A war in which outside powers back opposing local sides instead of fighting each other directly; historians warn that the label can hide local actors’ own aims.", codex:"cold-war-in-asia"},
   {id:"san-francisco-system", term:"San Francisco system", def:"The postwar order in the Asia-Pacific. It was built on the 1951 peace treaty with Japan and a set of separate US alliances (“hub and spokes”) with Japan, South Korea, the Philippines, Australia, New Zealand and others.", codex:"cold-war-in-asia"},
   {id:"sino-soviet-split", term:"Sino-Soviet split", def:"The breakdown of the alliance between China and the Soviet Union from the late 1950s. It led to border clashes in 1969 and opened the way for US–China rapprochement.", codex:"cold-war-in-asia"},
   {id:"detente", term:"Détente", def:"The relaxation of Cold War tension in the 1970s, marked by arms control (SALT I, 1972) and the Helsinki Final Act (1975).", codex:"cold-war"},
   {id:"glasnost-perestroika", term:"Glasnost and perestroika", def:"Mikhail Gorbachev’s reforms from the mid-1980s: glasnost (openness, more freedom of speech) and perestroika (restructuring of the economy and politics).", codex:"end-of-the-cold-war"},
   {id:"partition", term:"Partition", def:"The division of a territory into separate states, especially the 1947 division of British India into India and Pakistan, which displaced millions and caused mass violence.", codex:"decolonization"},
   {id:"third-world", term:"Third World", def:"A term coined by Alfred Sauvy in 1952 for countries outside the Western and Soviet blocs. It began as a political idea of a third way and later came to mean poorer countries. Many writers now prefer “Global South”.", codex:"third-world-project"},
   {id:"developmental-state", term:"Developmental state", def:"A state whose capable bureaucracy makes economic growth its top goal and guides investment into chosen industries, as in Japan, South Korea and Taiwan. The term comes from Chalmers Johnson (1982).", codex:"third-world-project"},
   {id:"unipolar-moment", term:"Unipolar moment", def:"Charles Krauthammer’s phrase (1990/91) for the period after the Cold War when the United States was the only superpower.", codex:"post-cold-war-order"},
   {id:"end-of-history", term:"End of history", def:"Francis Fukuyama’s argument (1989; book 1992) that liberal democracy had no serious ideological rival left; a claim about ideas, not that events would stop.", codex:"post-cold-war-order"},
   {id:"clash-of-civilizations", term:"Clash of civilizations", def:"Samuel Huntington’s argument (1993; book 1996) that future conflicts would run along the boundaries between civilizations defined largely by religion and culture; widely criticized.", codex:"post-cold-war-order"},
   {id:"war-on-terror", term:"War on terror", def:"The name the US government gave to its global campaign against terrorist groups after September 11, 2001, including the wars in Afghanistan and Iraq; the label itself is debated.", codex:"post-cold-war-order"},
   {id:"global-financial-crisis", term:"Global financial crisis (2008)", def:"The financial crisis that began in the US housing market and became global after Lehman Brothers collapsed in September 2008, causing the deepest recession since the 1930s.", codex:"post-cold-war-order"},
   {id:"liberal-international-order", term:"Liberal international order", def:"The rules and institutions built mainly under US leadership after 1945 and widened after 1991: open trade, multilateral organizations, alliances and liberal democratic values. Whether it is ending is debated.", codex:"post-cold-war-order"}
  ],
  bank:[
    /* ---------- Lesson 1 · A world of empires (e4u1-l1) ---------- */
    {id:"e4u1-q04", lesson:"e4u1-l1", level:2, q:"Which explanation of the “new imperialism” is J. A. Hobson’s (1902)?", options:[
      {t:"Spare money at home pushed investors to seek profits abroad", ok:true, why:"Right. Hobson argued that money which couldn’t find profitable uses at home was pushed abroad. His *Imperialism: A Study* is the classic economic explanation."},
      {t:"Officials took territory mainly to protect sea routes to India", why:"That strategic argument is Robinson and Gallagher’s (1961)."},
      {t:"Empire grew from a sense of religious duty alone", why:"That is an ideological explanation, and Hobson stressed economics."},
      {t:"Officers on the frontier pulled reluctant capitals into wars", why:"That is the “local crises” explanation, also linked to Robinson and Gallagher."}
    ]},
    {id:"e4u1-q07", lesson:"e4u1-l1", level:1, q:"By 1914 almost all of Africa had been claimed by European powers. Why was Ethiopia still independent?", options:[
      {t:"Its army had defeated an Italian invasion at Adwa in 1896", ok:true, why:"Right. Ethiopia’s victory at Adwa stopped Italy’s attempt to conquer it."},
      {t:"The Berlin Conference set Ethiopia aside for its own people", why:"No African ruler took part at Berlin, and the conference set rules for claiming land, not for protecting it."},
      {t:"No European power had any interest in it", why:"Italy invaded it in 1895–96, so at least one power was very interested."},
      {t:"It had been a colony and won independence in 1908", why:"1908 is when Belgium took over the Congo Free State. Ethiopia was never colonized before 1914."}
    ]},
    {id:"e4u1-q46", lesson:"e4u1-l1", level:2, q:"Which of these is an example of **formal** rule rather than informal empire?", options:[
      {t:"A governor appointed by Britain’s Crown makes the laws for a territory", ok:true, why:"Right. An outside power ruling directly, with its own governor and laws, is formal rule."},
      {t:"British banks lend to an independent government and own its railways", why:"That is control through money while the local government stays in place: informal empire."},
      {t:"Warships wait offshore until a ruler opens his ports to trade", why:"Pressure without annexation is informal control."},
      {t:"Foreign “advisers” work in the finance ministry of an independent kingdom", why:"The local ruler and laws remain, so this is informal control."}
    ]},
    {id:"e4u1-q47", lesson:"e4u1-l1", level:3, q:"Kwame says: “Britain occupied Egypt in 1882 only to protect the Suez Canal.” Which reply uses the historians’ debate best?", options:[
      {t:"Robinson and Gallagher stress Suez, but Hopkins stresses economic interests; most combine causes", ok:true, why:"Right. It names both sides of the debate and avoids calling one explanation “the cause”."},
      {t:"Agreed: every historian accepts that protecting the Suez route was the only reason for the occupation", why:"Hopkins (1986) argued that British economic interests drove the decision, so there is no such agreement."},
      {t:"Wrong: Britain never occupied Egypt", why:"British forces invaded and occupied Egypt in 1882."},
      {t:"Wrong: Egypt was occupied because of the scramble for Africa that began after 1914", why:"The scramble ran from about 1880 to 1914, and the occupation came in 1882."}
    ]},
    {id:"e4u1-q48", lesson:"e4u1-l1", level:1, q:"What does Daniel Headrick argue in *The Tools of Empire* (1981)?", options:[
      {t:"Industrial tools such as steamboats and quinine made conquest possible", ok:true, why:"Right. Headrick shows how industry turned into conquest through specific tools."},
      {t:"Empire was driven mainly by spare money at home looking for higher profits abroad", why:"That is Hobson’s economic argument."},
      {t:"Africa was empty land waiting to be settled", why:"That was a colonizers’ claim. Africa was home to states, kingdoms and trading networks."},
      {t:"Europeans won because Africans never resisted", why:"There was resistance everywhere, from Adwa to the Maji Maji rising."}
    ]},
    {id:"e4u1-q49", lesson:"e4u1-l1", level:2, q:"Which statement about the Congo Free State is accurate?", options:[
      {t:"King Leopold II owned it personally, and forced rubber collection brought mass death until Belgium took it over in 1908", ok:true, why:"Right. International campaigns against the abuses pushed Belgium to take the territory away from Leopold."},
      {t:"France ruled it as part of French West Africa", why:"It belonged personally to Belgium’s king, Leopold II."},
      {t:"It stayed independent, like Liberia", why:"Only Ethiopia and Liberia stayed independent by 1914."},
      {t:"Germany ruled it until 1919", why:"Germany’s African colonies included South West Africa and East Africa, not the Congo."}
    ]},
    /* ---------- Lesson 2 · Unequal treaties and Japan’s rise (e4u1-l6) ---------- */
    {id:"e4u1-q01", lesson:"e4u1-l6", level:1, q:"What did extraterritoriality mean in the unequal treaties?", options:[
      {t:"Foreigners were tried in their own consuls’ courts", ok:true, why:"Right. People from the treaty powers were exempt from local courts, the clearest sign of unequal status."},
      {t:"Foreign states could annex any territory they occupied", why:"Annexation is formal rule. Extraterritoriality left the territory under local rule but took foreigners out of local courts."},
      {t:"Local courts could try foreigners, but only for small crimes", why:"Under extraterritoriality, local courts could not try foreigners from the treaty powers at all."},
      {t:"Foreign goods entered with no tariffs at all", why:"The treaties fixed low tariffs, which is a separate privilege. Extraterritoriality is about courts."}
    ]},
    {id:"e4u1-q02", lesson:"e4u1-l6", level:2, q:"Lucía reads that in 1898 Germany obtained a long lease on Jiaozhou Bay in China, with rights to railways and mines, without annexing China. Which idea best describes this kind of control over China?", options:[
      {t:"Informal empire", ok:true, why:"Right. Control through leases, concessions and pressure, short of ruling the whole country, is what Gallagher and Robinson called informal empire."},
      {t:"Formal rule over all of China", why:"Germany did not annex China; it held one piece of coast and some rights."},
      {t:"A most-favored-nation clause", why:"That clause spread privileges among the powers. It doesn’t describe one power’s lease and rights."},
      {t:"Extraterritoriality", why:"Extraterritoriality is about foreigners being tried in their own courts, not about leases and railways."}
    ]},
    {id:"e4u1-q03", lesson:"e4u1-l6", level:1, q:"What did the Anglo-Japanese Alliance of 1902 commit each partner to do?", options:[
      {t:"Stay neutral in a war with one power; help if a second power joined", ok:true, why:"Right. If either partner fought one other power over China or Korea, the other stayed neutral; if a second power joined in, it came to its partner’s aid."},
      {t:"Merge their navies under British command", why:"The alliance kept two separate navies and governments."},
      {t:"Divide China between them into British and Japanese zones", why:"The treaty spoke of protecting each side’s interests in China, not of dividing it."},
      {t:"Fight beside each other in any war, anywhere in the world", why:"The promise was limited: neutrality against one power, help only if a second joined."}
    ]},
    {id:"e4u1-q05", lesson:"e4u1-l6", level:3, q:"In a seminar, Amara says: “Japan’s victory in 1905 was a victory for all Asian peoples.” Which response best reflects the historical evidence?", options:[
      {t:"It inspired many nationalists across Asia, but for Koreans it led to a protectorate and annexation, so its meaning depended on where you stood.", ok:true, why:"Right. Good analysis keeps both effects in view and asks “for whom?”."},
      {t:"Agreed: it ended colonial rule throughout Asia.", why:"It didn’t: European empires in Asia lasted decades, and Japan itself expanded its empire."},
      {t:"Wrong: no one outside Japan noticed the war.", why:"The war was reported worldwide and celebrated by many nationalists."},
      {t:"Wrong: Russia won the war.", why:"Japan won the main battles, and the Treaty of Portsmouth gave it Russia’s rights in southern Manchuria."}
    ]},
    {id:"e4u1-q06", lesson:"e4u1-l6", level:2, q:"Why did Meiji Japan adopt legal codes, courts and a constitution partly modeled on European examples?", options:[
      {t:"To meet the “standard of civilization” and end the unequal treaties", ok:true, why:"Right. Japan partly aimed to satisfy the powers so they would revise the treaties. Extraterritoriality ended in 1899 and tariff control came back in 1911."},
      {t:"Because the Treaty of Portsmouth required it", why:"Portsmouth (1905) ended the war with Russia; Japan’s reforms began decades earlier."},
      {t:"Because Britain had colonized Japan and imposed its own laws", why:"Japan was never a colony; it was bound by unequal treaties."},
      {t:"Because a most-favored-nation clause forced every state to copy Europe", why:"That clause spread privileges among foreign powers; it did not require legal reform."}
    ]},
    {id:"e4u1-q08", lesson:"e4u1-l6", level:3, q:"A student writes: “In 1900 international law treated every state as equal.” What is the best correction?", options:[
      {t:"It openly ranked peoples as “civilized”, “barbarous” or “savage”.", ok:true, why:"Right. The ranking was written into the law of the time: states like China were bound by unequal treaties, and colonized peoples weren’t recognized as states."},
      {t:"International law didn’t exist in 1900, so the claim makes no sense.", why:"It did: there were treaties, conferences and legal writers. It just wasn’t equal."},
      {t:"The claim is correct; inequality began only after 1945.", why:"Inequality was open in 1900, through the standard of civilization and colonial rule."},
      {t:"Only the United States was treated as a full member.", why:"European powers, Latin American republics and, from 1899, Japan were also full members."}
    ]},
    {id:"e4u1-q09", lesson:"e4u1-l6", level:1, q:"Who mediated the Treaty of Portsmouth (1905) that ended the Russo-Japanese War?", options:[
      {t:"US president Theodore Roosevelt", ok:true, why:"Right, and he received the 1906 Nobel Peace Prize for it."},
      {t:"The British government, as Japan’s ally", why:"Britain was Japan’s ally, so it was not a neutral mediator. Roosevelt mediated."},
      {t:"The Qing emperor of China", why:"The war was fought partly on Chinese land, but China did not mediate the peace."},
      {t:"Russia’s tsar", why:"Russia was one of the two sides at war."}
    ]},
    /* ---------- Lesson 3 · The First World War and the Paris peace (e4u1-l2) ---------- */
    {id:"e4u1-q10", lesson:"e4u1-l2", level:1, q:"What was the armistice of November 11, 1918?", options:[
      {t:"An agreement to stop the fighting, before any peace treaty", ok:true, why:"Right. The peace treaties came later, starting with Versailles in June 1919."},
      {t:"The Treaty of Versailles", why:"Versailles was signed on June 28, 1919, months later."},
      {t:"The treaty that set Germany’s reparations at 132 billion gold marks", why:"Reparations were set in 1921, and their legal basis was Article 231 of Versailles."},
      {t:"The founding of the League of Nations", why:"The League’s Covenant was part of the peace treaties of 1919."}
    ]},
    {id:"e4u1-q11", lesson:"e4u1-l2", level:2, q:"Lucía writes: “Japan’s Racial Equality Proposal was voted down by a large majority in 1919.” What is the best correction?", options:[
      {t:"A majority backed it, but the chair ruled that unanimity was needed", ok:true, why:"Right. A majority (11 of 17) supported it, and the chair, Wilson, left it out by a ruling. It was not voted down."},
      {t:"It was adopted and written into the Covenant", why:"It wasn’t included in the Covenant."},
      {t:"Japan withdrew it before any vote", why:"Japan pressed it to a vote on April 11, 1919."},
      {t:"The sentence is right: Japan was the only delegation that voted for it", why:"11 of the 17 delegates present voted for it."}
    ]},
    {id:"e4u1-q50", lesson:"e4u1-l2", level:1, q:"Why is the First World War called a global war rather than a European one?", options:[
      {t:"Empires drew in their colonies, spreading the war beyond Europe", ok:true, why:"Right. Over a million Indian soldiers served overseas, Africans fought and carried supplies, and Japan took German territories in China and the Pacific."},
      {t:"Every country in the world declared war on Germany in August 1914", why:"Many countries stayed neutral, and the United States entered only in 1917."},
      {t:"It was fought mainly in the Americas", why:"Most fighting was in Europe and the Middle East; its global reach came through empires."},
      {t:"It was fought only at sea", why:"Most fighting was on land in Europe and the Middle East; its global reach came through empires."}
    ]},
    {id:"e4u1-q51", lesson:"e4u1-l2", level:3, q:"Zainab writes: “The reparations of 1921 were so huge that they were bound to ruin Germany.” Whose 1919 argument is she repeating, and what did later research add?", options:[
      {t:"Keynes’s; Sally Marks later argued the real bill was far smaller than the headline", ok:true, why:"Right. Keynes called the peace “Carthaginian”. Marks (1978) argued that only about 50 billion was expected, and a little over 20 billion was paid."},
      {t:"MacMillan’s; later research showed Germany paid the full 132 billion", why:"MacMillan (2001) argued the peacemakers faced impossible choices, and Germany paid far less than 132 billion."},
      {t:"Tooze’s; later research showed that the United States quietly paid the reparations for Germany", why:"Tooze (2014) argued that the United States declined to underwrite the peace."},
      {t:"Fischer’s; later research showed reparations were never set", why:"Fischer wrote about who caused the war in 1914, and reparations were set in 1921."}
    ]},
    {id:"e4u1-q52", lesson:"e4u1-l2", level:2, q:"A textbook says Germany paid “a little over 20 billion gold marks”. Which reparations figure is this?", options:[
      {t:"The amount actually paid before payments ended in 1932", ok:true, why:"Right. That is the usual count of what was paid, far below the headline bill."},
      {t:"The headline bill set in 1921", why:"The headline bill was 132 billion gold marks."},
      {t:"The amount the Allies really expected, by Sally Marks’s reading", why:"Marks put the expected amount at about 50 billion."},
      {t:"The value of Germany’s colonies", why:"The figure is about reparations payments, not colonies."}
    ]},
    {id:"e4u1-q53", lesson:"e4u1-l2", level:1, q:"What set off China’s May Fourth Movement in 1919?", options:[
      {t:"The peacemakers gave Germany’s rights in Shandong to Japan instead of China", ok:true, why:"Right. Students protested in Beijing on May 4, 1919, and China refused to sign the treaty."},
      {t:"Japan’s Racial Equality Proposal was adopted", why:"It was not adopted, and it did not cause the May Fourth protests."},
      {t:"Germany won back Qingdao", why:"Japan had taken Qingdao in 1914, and the peacemakers gave Germany’s rights in Shandong to Japan. That decision set off the protests."},
      {t:"The armistice of November 1918", why:"The protests came in May 1919, after the Shandong decision in Paris."}
    ]},
    {id:"e4u1-q54", lesson:"e4u1-l2", level:3, q:"Tariq argues: “The Paris peace applied self-determination everywhere.” Which evidence best challenges him?", options:[
      {t:"Shandong went to Japan rather than China, and Korea’s March First Movement was crushed", ok:true, why:"Right. Self-determination was applied in parts of Europe but not in Asia, as Manela shows."},
      {t:"Poland and Czechoslovakia became independent states", why:"That supports his claim for Europe; it doesn’t challenge it."},
      {t:"The armistice was signed on November 11, 1918", why:"That date says nothing about how self-determination was applied."},
      {t:"Germany’s army was capped at 100,000 men", why:"That is a military term of Versailles, not evidence about self-determination."}
    ]},
    /* ---------- Lesson 4 · The League and the road to war (e4u1-l7) ---------- */
    {id:"e4u1-q12", lesson:"e4u1-l7", level:1, q:"How does collective security differ from an ordinary alliance?", options:[
      {t:"It binds all members against any aggressor, even a member", ok:true, why:"Right. An alliance is aimed at a known outside threat. That universal promise was the League’s central idea."},
      {t:"Under collective security, each state defends only itself", why:"That is the opposite: collective security is a shared promise."},
      {t:"An alliance always includes every state in the world", why:"Alliances are limited groups facing a particular threat."},
      {t:"There is no real difference; both are promises of mutual defense", why:"The difference in who the promise is aimed at is fundamental."}
    ]},
    {id:"e4u1-q13", lesson:"e4u1-l7", level:2, q:"What was Japan’s “South Seas Mandate”?", options:[
      {t:"Former German Pacific islands that Japan ran under League supervision", ok:true, why:"Right. The islands, in Micronesia north of the equator, were a C-class mandate, taken from Germany in 1914."},
      {t:"Japan’s colony in Taiwan, won in 1895", why:"Taiwan was ceded by China in 1895, long before the mandate system."},
      {t:"A trade agreement between Japan and Australia covering all the Pacific islands", why:"Mandates were territories, not trade deals."},
      {t:"Islands Japan bought from Spain in 1898", why:"Japan received the islands as a League mandate after taking them from Germany."}
    ]},
    {id:"e4u1-q14", lesson:"e4u1-l7", level:3, q:"Dmitri says: “The League of Nations failed completely, so it teaches us nothing.” Which reply is best supported by the lesson?", options:[
      {t:"It failed against great powers but had real successes elsewhere.", ok:true, why:"Right. It settled smaller disputes, helped refugees and fought disease, and Pedersen shows the mandates exposed empire to scrutiny. A balanced verdict separates failures from lasting effects."},
      {t:"Agreed: it never did anything.", why:"It had real successes, such as the Åland Islands settlement and Nansen passports."},
      {t:"It was a complete success, because it prevented a second world war.", why:"It didn’t prevent the war; it failed over Manchuria and Ethiopia."},
      {t:"The United States led it successfully until 1946.", why:"The United States never joined the League."}
    ]},
    {id:"e4u1-q15", lesson:"e4u1-l7", level:2, q:"What did Charles Kindleberger argue in *The World in Depression, 1929–1939* (1973)?", options:[
      {t:"No country acted as the world economy’s stabilizer", ok:true, why:"Right. The slump was so deep because Britain could not and the United States would not play that role. His argument became a root of hegemonic stability theory."},
      {t:"The Depression was caused only by the Treaty of Versailles", why:"Kindleberger focused on the lack of international economic leadership, not on one treaty."},
      {t:"Tariffs had no effect on world trade", why:"Rising tariffs and trading blocs were part of the collapse in world trade."},
      {t:"The Soviet Union caused the crash of 1929", why:"The crash began on Wall Street; the Soviet economy was largely cut off from world markets."}
    ]},
    {id:"e4u1-q16", lesson:"e4u1-l7", level:2, q:"What happened in the Mukden incident of September 18, 1931?", options:[
      {t:"Japanese officers staged an explosion on a railway and blamed China", ok:true, why:"Right. Officers of Japan’s Kwantung Army staged it and used it to occupy Manchuria. Japan then set up Manchukuo."},
      {t:"Chinese forces invaded Japan", why:"The incident took place in Manchuria, in China, and led to Japanese occupation."},
      {t:"The League of Nations sent troops to Manchuria", why:"The League sent a commission of inquiry (Lytton), not troops."},
      {t:"Japan and China signed a peace treaty ending their border clashes", why:"It began a period of Japanese expansion, not peace."}
    ]},
    {id:"e4u1-q55", lesson:"e4u1-l7", level:3, q:"Yusuf writes: “Appeasement was simply cowardice.” Which reply best reflects how historians have judged it?", options:[
      {t:"*Guilty Men* (1940) blamed the leaders, but later historians stressed military unreadiness, money problems and imperial commitments", ok:true, why:"Right. The judgment has moved from simple blame to explaining the limits leaders felt, though the debate continues."},
      {t:"All historians agree appeasement was the right policy", why:"There is no such agreement; many still criticize it."},
      {t:"Appeasement was Germany’s policy toward Britain", why:"It was Britain and France’s policy of concessions toward Germany."},
      {t:"Appeasement means forming an alliance against an aggressor", why:"It means making concessions to a threatening power to avoid war."}
    ]},
    {id:"e4u1-q56", lesson:"e4u1-l7", level:2, q:"Besides capping battleship fleets, what did the treaties of the Washington Naval Conference (1921–22) do?", options:[
      {t:"They replaced the Anglo-Japanese Alliance and backed China’s sovereignty", ok:true, why:"Right. Akira Iriye calls the resulting order in East Asia the “Washington system”."},
      {t:"They founded the League of Nations", why:"The League began work in 1920, and its Covenant was part of the Paris peace treaties."},
      {t:"They gave Japan the rights in Shandong that Germany had held before the war", why:"That was decided at Paris in 1919, and it set off the May Fourth Movement."},
      {t:"They set up the mandate system", why:"The mandate system came from Article 22 of the League Covenant."}
    ]},
    /* ---------- Lesson 5 · The Second World War (e4u1-l8) ---------- */
    {id:"e4u1-q17", lesson:"e4u1-l8", level:3, q:"Kenji is writing a seminar paper that mentions the Nanjing Massacre of 1937. Which approach meets academic standards?", options:[
      {t:"Treat the event as established and cite a range of death tolls", ok:true, why:"Right. Historians agree a mass atrocity took place; the death toll is disputed, so give the range of estimates with their sources."},
      {t:"Choose the highest number found online and present it as certain fact", why:"Picking one number without sources or the range misrepresents the evidence."},
      {t:"Leave the event out because it is contested", why:"The event itself is established; only the numbers are disputed."},
      {t:"Average the estimates and report the result", why:"The estimates count different periods, areas and groups, so an average would mean nothing."}
    ]},
    {id:"e4u1-q18", lesson:"e4u1-l8", level:2, q:"Which piece of evidence would Tsuyoshi Hasegawa use to argue that Soviet entry was decisive for Japan’s surrender?", options:[
      {t:"Leaders had hoped Moscow would help them get better terms; Soviet entry ended that", ok:true, why:"Right. *Racing the Enemy* (2005) stresses that the Soviet declaration of war closed Japan’s last diplomatic option."},
      {t:"The emperor’s surrender broadcast of August 15 spoke of a “new and most cruel bomb”", why:"That evidence supports the view that the bombs were decisive."},
      {t:"Germany had surrendered in May 1945", why:"That happened months earlier and doesn’t explain the timing in August."},
      {t:"The Tokyo tribunal began in 1946", why:"The tribunal came after the surrender, so it can’t explain it."}
    ]},
    {id:"e4u1-q57", lesson:"e4u1-l8", level:1, q:"Why do many historians date the Second World War in Asia from 1937?", options:[
      {t:"Full-scale war between Japan and China began in July 1937", ok:true, why:"Right. For China, the war began two years before Germany invaded Poland."},
      {t:"Germany invaded Poland in 1937", why:"Germany invaded Poland on September 1, 1939."},
      {t:"Japan attacked Pearl Harbor in 1937", why:"Pearl Harbor was attacked in December 1941."},
      {t:"The League of Nations was founded in 1937", why:"The League began work in 1920."}
    ]},
    {id:"e4u1-q58", lesson:"e4u1-l8", level:1, q:"How does the US Holocaust Memorial Museum define the Holocaust?", options:[
      {t:"State-sponsored persecution and murder of six million Jews by Nazi Germany", ok:true, why:"Right. Its words are “the systematic, state-sponsored persecution and murder of six million Jews” by Nazi Germany and its collaborators. The regime also murdered Roma, disabled people, Soviet prisoners of war and many others."},
      {t:"The Allied bombing of German cities and civilians in the last years of the war", why:"That is a separate subject; the Holocaust was the Nazi state’s murder of Europe’s Jews."},
      {t:"Germany’s invasion of the Soviet Union", why:"The invasion was a military campaign; the Holocaust was a program of murder."},
      {t:"The trials of German leaders at Nuremberg", why:"The trials came after the war and judged the crimes."}
    ]},
    {id:"e4u1-q59", lesson:"e4u1-l8", level:2, q:"Why did critics call the Nuremberg and Tokyo tribunals “victors’ justice”?", options:[
      {t:"Only the defeated were tried, and the winners’ own actions were not judged", ok:true, why:"Right. At Tokyo, the Indian judge Radhabinod Pal dissented on such grounds."},
      {t:"The tribunals acquitted every accused leader", why:"Many were convicted; Pal’s dissent argued for acquittal, but he was outvoted."},
      {t:"The tribunals were run by the defeated states", why:"They were set up and run by the winning powers."},
      {t:"They took place before the war ended", why:"Nuremberg ran from 1945 to 1946 and Tokyo from 1946 to 1948, after the war."}
    ]},
    {id:"e4u1-q60", lesson:"e4u1-l8", level:2, q:"The tribunals charged leaders with “crimes against peace”. Which earlier agreement did this charge build on?", options:[
      {t:"The Kellogg–Briand Pact (1928)", ok:true, why:"Right. The pact renounced war as an instrument of national policy. Planning a war of aggression could be charged as a crime partly because states had renounced such war in 1928."},
      {t:"The Five-Power Treaty (1922)", why:"That treaty capped battleships; it said nothing about aggression as a crime."},
      {t:"The Treaty of Portsmouth (1905)", why:"Portsmouth ended the Russo-Japanese War."},
      {t:"The Anglo-Japanese Alliance (1902)", why:"That was an alliance, not a promise to renounce war."}
    ]},
    /* ---------- Lesson 6 · The Cold War begins (e4u1-l3) ---------- */
    {id:"e4u1-q19", lesson:"e4u1-l3", level:1, q:"What did George Kennan call for in his 1947 “X” article?", options:[
      {t:"Patient, firm containment of Soviet expansion over the long term", ok:true, why:"Right. His phrase “long-term, patient but firm and vigilant containment” gave US strategy its name."},
      {t:"An immediate war to remove communist governments from Eastern Europe", why:"Kennan argued for patient pressure, not a war."},
      {t:"Sharing US nuclear secrets with Moscow", why:"Nothing in the article proposed this."},
      {t:"Leaving Europe to the Soviet Union", why:"Containment meant stopping the spread of Soviet power, not giving way to it."}
    ]},
    {id:"e4u1-q27", lesson:"e4u1-l3", level:2, q:"A historian writes: “Neither Truman nor Stalin wanted a long conflict, but each read the other’s moves as aggression.” Which school does this sentence fit, and which author is linked to it?", options:[
      {t:"Post-revisionist, linked to John Lewis Gaddis (1972)", ok:true, why:"Right. Post-revisionists spread responsibility across both sides and stress fear and misjudgment."},
      {t:"Orthodox, linked to early Western accounts", why:"Orthodox accounts blamed Soviet expansion, not mutual misjudgment."},
      {t:"Revisionist, linked to William Appleman Williams (1959)", why:"Revisionists stressed US economic aims, such as open markets."},
      {t:"No school: historians agree on who started the Cold War", why:"They don’t agree; orthodox, revisionist and post-revisionist readings all still have defenders."}
    ]},
    {id:"e4u1-q61", lesson:"e4u1-l3", level:1, q:"What did Churchill’s 1946 image of an “iron curtain” describe?", options:[
      {t:"The division of Europe between the Soviet-dominated East and the West", ok:true, why:"Right. He said it ran “from Stettin in the Baltic to Trieste in the Adriatic”."},
      {t:"A new defensive wall built by Britain", why:"It was an image for a political division, not a real wall built by Britain."},
      {t:"The US strategy of containment", why:"Containment was named by Kennan in 1947."},
      {t:"A nuclear weapons test", why:"The image was about Europe’s political division."}
    ]},
    {id:"e4u1-q62", lesson:"e4u1-l3", level:2, q:"By the 1960s each superpower could strike back after any attack, so a nuclear war would destroy both. What is this situation called?", options:[
      {t:"Mutually assured destruction", ok:true, why:"Right. Because neither side could escape destruction, neither had a reason to start a nuclear war."},
      {t:"Containment", why:"Containment was a US strategy for stopping the spread of Soviet power."},
      {t:"Arms control", why:"Arms control means agreements to limit weapons; this describes the balance of destructive power itself."},
      {t:"Historiography", why:"Historiography is about how historians’ interpretations change."}
    ]},
    {id:"e4u1-q63", lesson:"e4u1-l3", level:1, q:"How does arms control differ from disarmament?", options:[
      {t:"Arms control limits weapons during a rivalry; disarmament aims to remove them", ok:true, why:"Right. The Partial Test Ban Treaty limited testing; disarmament would remove the weapons themselves."},
      {t:"Arms control is agreed only among allies; disarmament is agreed only among enemies", why:"Arms control is usually agreed between rivals, as Schelling and Halperin argued."},
      {t:"They mean exactly the same thing", why:"They differ in aim: limits versus reduction or removal."},
      {t:"Disarmament means building more weapons", why:"Disarmament means reducing or removing weapons."}
    ]},
    {id:"e4u1-q64", lesson:"e4u1-l3", level:2, q:"How did the Cuban Missile Crisis of October 1962 end?", options:[
      {t:"Moscow removed its missiles in return for US promises on Cuba and Turkey", ok:true, why:"Right. Washington promised not to invade Cuba and secretly agreed to remove its own missiles from Turkey. Both sides gave something, and the fright pushed them toward the 1963 hotline and test ban."},
      {t:"The United States invaded Cuba", why:"There was no invasion; the crisis ended in a deal."},
      {t:"The Soviet Union kept its missiles in Cuba until the Cold War ended in 1991", why:"The missiles were removed after the crisis."},
      {t:"NATO was founded to end it", why:"NATO had existed since 1949."}
    ]},
    /* ---------- Lesson 7 · The Cold War in Asia (e4u1-l9) ---------- */
    {id:"e4u1-q20", lesson:"e4u1-l9", level:2, q:"What does “hub and spokes” describe in the Asia-Pacific after 1951?", options:[
      {t:"Separate treaties between the United States and each ally", ok:true, why:"Right. Each ally was linked to the United States by its own treaty, not to each other. NATO in Europe linked every member to every other."},
      {t:"The Soviet alliance system in Eastern Europe", why:"That was the Warsaw Pact (1955), in Europe."},
      {t:"An alliance of all Asian states against the United States", why:"The spokes were US allies."},
      {t:"A single alliance in which every member defends every other", why:"That describes NATO’s design, the opposite of hub and spokes."}
    ]},
    {id:"e4u1-q21", lesson:"e4u1-l9", level:2, q:"Why did Chinese “People’s Volunteers” enter the Korean War in October 1950?", options:[
      {t:"The US-led UN Command had fought north toward China’s border", ok:true, why:"Right. As UN forces pushed toward the Chinese border, China entered the war, and the front later settled near the 38th parallel."},
      {t:"South Korea had invaded China", why:"The war began when North Korea invaded the South on June 25, 1950."},
      {t:"The armistice required China to send troops", why:"The armistice came in 1953 and stopped the fighting."},
      {t:"The San Francisco Peace Treaty asked China to defend Korea", why:"Neither Chinese government took part in the San Francisco treaty (1951)."}
    ]},
    {id:"e4u1-q22", lesson:"e4u1-l9", level:2, q:"Which statement about the San Francisco Peace Treaty (1951) is accurate?", options:[
      {t:"Neither Chinese government was invited to the conference", ok:true, why:"Right. The Soviet Union attended but refused to sign; Japan and 48 Allied nations signed."},
      {t:"Every country that had fought against Japan signed it in the end", why:"China, the Soviet Union and others did not sign."},
      {t:"It created NATO", why:"NATO was founded in 1949 by the North Atlantic Treaty."},
      {t:"It ended US administration of Okinawa at once", why:"Okinawa stayed under US administration until 1972."}
    ]},
    {id:"e4u1-q23", lesson:"e4u1-l9", level:3, q:"Kofi reads that the Vietnam War was “simply a proxy war between Moscow and Washington”. How would Odd Arne Westad’s work complicate this?", options:[
      {t:"Vietnamese actors had their own aims and used superpower support", ok:true, why:"Right. Vietnamese communists and their opponents had aims such as independence and unification, and used outside support as much as they were used by it."},
      {t:"Westad argues the superpowers had no real involvement in Vietnam", why:"He documents heavy superpower involvement; his point is that it wasn’t the whole story."},
      {t:"Westad argues Moscow alone took every key decision", why:"That is the puppet picture Westad argues against."},
      {t:"Westad argues the domino theory was proved right", why:"Westad’s argument is about local actors’ aims, not about the domino theory."}
    ]},
    {id:"e4u1-q65", lesson:"e4u1-l9", level:1, q:"Who first described the “falling domino” idea for Southeast Asia, and when?", options:[
      {t:"President Eisenhower, in April 1954", ok:true, why:"Right. He said that if one country fell to communism, its neighbors would follow."},
      {t:"George Kennan, in 1947", why:"Kennan named containment, not the domino theory."},
      {t:"Ho Chi Minh, in 1945", why:"Ho Chi Minh declared Vietnam’s independence; the domino idea was a US argument."},
      {t:"Winston Churchill, in 1946", why:"Churchill’s 1946 image was the iron curtain in Europe."}
    ]},
    {id:"e4u1-q66", lesson:"e4u1-l9", level:3, q:"According to Victor Cha’s *Powerplay* (2016), why did Washington choose separate alliances in Asia instead of one NATO-style alliance?", options:[
      {t:"To control its allies, so that they could not drag it into wars", ok:true, why:"Right. Cha calls this a “powerplay”. Others add that Japan’s former victims were reluctant to ally with Japan."},
      {t:"Because Asian states refused all treaties with the United States", why:"Japan, South Korea, the Philippines, Australia, New Zealand and Thailand all had treaties with it."},
      {t:"Because NATO already defended Asia", why:"NATO covers the North Atlantic area, not Asia."},
      {t:"To give each Asian ally a veto over US policy", why:"Cha’s argument is the reverse: separate treaties gave Washington more control."}
    ]},
    /* ---------- Lesson 8 · Détente and the end (e4u1-l10) ---------- */
    {id:"e4u1-q24", lesson:"e4u1-l10", level:2, q:"How did the Sino-Soviet split change Cold War diplomacy?", options:[
      {t:"It turned a two-sided contest into a triangle", ok:true, why:"Right. The split let the United States open relations with China (Nixon’s 1972 visit)."},
      {t:"It ended the Cold War in 1960", why:"The Cold War continued for three more decades."},
      {t:"It made China and the Soviet Union allies again in 1972", why:"In 1972 China opened to the United States; the split continued."},
      {t:"It led China to join the Warsaw Pact", why:"China never joined the Warsaw Pact, and the split pushed it further from Moscow."}
    ]},
    {id:"e4u1-q25", lesson:"e4u1-l10", level:1, q:"Which pair belongs to the era of détente in the 1970s?", options:[
      {t:"The SALT I and ABM agreements (1972) and the Helsinki Final Act (1975)", ok:true, why:"Right. Arms control and a European settlement with human rights promises."},
      {t:"The Berlin blockade (1948) and the Korean War (1950)", why:"These were early Cold War crises, not détente."},
      {t:"The Treaty of Versailles (1919) and the Kellogg–Briand Pact (1928)", why:"These belong to the period after the First World War."},
      {t:"The Cuban Missile Crisis (1962) and the Soviet invasion of Afghanistan (1979)", why:"The 1962 crisis came before détente, and the 1979 invasion ended it."}
    ]},
    {id:"e4u1-q26", lesson:"e4u1-l10", level:3, q:"Hana claims that “the Cold War ended in the same way everywhere in 1989–91.” Which evidence best challenges her?", options:[
      {t:"China’s Communist Party kept power after crushing protests in June 1989", ok:true, why:"Right. In East Asia, communist parties kept power in China, Vietnam, Laos and North Korea, and Korea stayed divided."},
      {t:"The Berlin Wall opened on November 9, 1989", why:"That supports the European story; it doesn’t challenge it."},
      {t:"The Soviet Union broke up in December 1991", why:"That is part of the European ending, not evidence of a different ending."},
      {t:"Germany reunified in 1990", why:"Also part of the European pattern."}
    ]},
    {id:"e4u1-q67", lesson:"e4u1-l10", level:1, q:"What did Gorbachev’s “glasnost” and “perestroika” mean?", options:[
      {t:"Openness, with more freedom to speak, and restructuring of the economy and politics", ok:true, why:"Right. They were his reforms from the mid-1980s."},
      {t:"Containment and détente", why:"Containment was a US strategy; détente was the relaxing of tension in the 1970s."},
      {t:"Two new nuclear missiles", why:"They were reform programs, not weapons."},
      {t:"China’s market reforms", why:"China’s reforms began under Deng Xiaoping in 1978; Vietnam’s were called Đổi Mới."}
    ]},
    {id:"e4u1-q68", lesson:"e4u1-l10", level:2, q:"A scholar argues: “The Soviet economy was falling so far behind that Gorbachev had little choice but to retreat.” Which kind of explanation is this?", options:[
      {t:"Power: economic decline and overstretch", ok:true, why:"Right. This is the kind of argument Brooks and Wohlforth (2000) make."},
      {t:"Ideas: “new thinking” changed how leaders saw the West", why:"That is Robert English’s emphasis, not economic decline."},
      {t:"Rules and norms: the Helsinki promises strengthened reformers", why:"That is Daniel Thomas’s emphasis."},
      {t:"People: mass protest in Eastern Europe", why:"The sentence is about economic decline, not protest."}
    ]},
    {id:"e4u1-q69", lesson:"e4u1-l10", level:1, q:"What happened in Beijing on June 4, 1989?", options:[
      {t:"Troops crushed the protests in and around Tiananmen Square", ok:true, why:"Right. The Communist Party kept power. It was the same day as Poland’s first partly free elections."},
      {t:"China held its first free elections", why:"China held no such elections; the protests were crushed."},
      {t:"Nixon visited Beijing", why:"Nixon visited in February 1972."},
      {t:"Chinese and Soviet troops clashed on the frozen Ussuri River border", why:"That border clash was in March 1969."}
    ]},
    /* ---------- Lesson 9 · Decolonization (e4u1-l4) ---------- */
    {id:"e4u1-q28", lesson:"e4u1-l4", level:2, q:"How should you report the number of people killed in the partition of India in 1947?", options:[
      {t:"As a range, about 200,000 to 2 million, with its sources", ok:true, why:"Right. Records are poor and sources disagree, so reporting the range and the historians who give it is the honest way."},
      {t:"As exactly 1 million, since that is about the middle of the range", why:"A single precise figure suggests a certainty the evidence doesn’t support."},
      {t:"As “very few”, since partition was peaceful", why:"Partition involved mass violence and displaced 12 to 20 million people."},
      {t:"As unknowable, so it shouldn’t be mentioned", why:"Scale matters to the history; a sourced range is the right way to show it."}
    ]},
    {id:"e4u1-q36", lesson:"e4u1-l4", level:2, q:"Which describes Indonesia’s path to independence?", options:[
      {t:"Proclaimed in 1945, won in 1949 after four years of war and diplomacy", ok:true, why:"Right. Independence was proclaimed on August 17, 1945, and the Netherlands transferred sovereignty in December 1949, under UN and US pressure."},
      {t:"The Netherlands granted independence peacefully in 1945", why:"The Netherlands fought to return and launched two large military offensives."},
      {t:"Indonesia became independent in 1960, the Year of Africa", why:"1960 was the Year of Africa; Indonesia’s independence came earlier."},
      {t:"Indonesia was divided along religious lines in 1947", why:"That describes British India."}
    ]},
    {id:"e4u1-q70", lesson:"e4u1-l4", level:1, q:"What did UN General Assembly resolution 1514 (December 1960) declare?", options:[
      {t:"That all peoples have the right to self-determination", ok:true, why:"Right. It made the end of colonial rule a UN principle."},
      {t:"That the Cold War was over", why:"The Cold War lasted until 1991; resolution 1514 was about the right to self-determination."},
      {t:"That Europe’s empires could keep their colonies until the people were ready", why:"It declared the opposite: a right to self-determination."},
      {t:"That India should be partitioned", why:"Partition happened in 1947, by British decision."}
    ]},
    {id:"e4u1-q71", lesson:"e4u1-l4", level:2, q:"Which statement about Kenya’s path to independence is accurate?", options:[
      {t:"Britain fought the Mau Mau rising with mass detention camps", ok:true, why:"Right. In 2013 the British government expressed regret for the torture of detainees and agreed to pay compensation. Kenya’s path included a violent war (1952–60) as well as negotiation."},
      {t:"Kenya was one of the two African states free of colonial rule in 1914", why:"Those were Ethiopia and Liberia; Kenya was a British colony."},
      {t:"Kenya became independent in 1957, before Ghana", why:"Ghana (1957) was one of the first in sub-Saharan Africa; Kenya became independent in 1963."},
      {t:"Kenya was ruled by Portugal until 1975", why:"Kenya was British; Portugal’s colonies included Angola and Mozambique."}
    ]},
    {id:"e4u1-q72", lesson:"e4u1-l4", level:3, q:"Wei asks why Algeria’s independence came through war while the Gold Coast’s (Ghana’s) was negotiated. Which hypothesis does the lesson’s comparison suggest?", options:[
      {t:"Where the colonial power had many settlers and treated the colony as home territory, independence came through war", ok:true, why:"Right. France treated Algeria as part of France, with many settlers. Two cases only suggest this; more cases would test it."},
      {t:"Ghana had no nationalist movement, so Britain simply left", why:"Nkrumah’s mass party won 34 of 38 elected seats in 1951; negotiation followed pressure."},
      {t:"Algeria was too small for France to care about", why:"France cared a great deal: it treated Algeria as part of France itself."},
      {t:"Two cases prove a general law about all colonies", why:"Two cases can only suggest a hypothesis, not prove a law."}
    ]},
    {id:"e4u1-q73", lesson:"e4u1-l4", level:2, q:"After 1945 Britain, deep in debt, decided to leave India quickly. Which explanation of the end of empire does this fact support most directly?", options:[
      {t:"European exhaustion", ok:true, why:"Right. Debt and rebuilding at home made holding empire costly, though Indian nationalism also forced the pace."},
      {t:"New norms at the UN", why:"Resolution 1514 came in 1960. This fact is about Britain’s own weakness."},
      {t:"Cold War pressures", why:"This fact is about Britain’s finances, not superpower competition."},
      {t:"The standard of civilization", why:"That was a test from around 1900 for recognizing states, not an explanation of decolonization."}
    ]},
    /* ---------- Lesson 10 · The Third World project (e4u1-l11) ---------- */
    {id:"e4u1-q29", lesson:"e4u1-l11", level:1, q:"What was the Bandung Conference?", options:[
      {t:"A 1955 meeting in Indonesia of 29 Asian and African governments", ok:true, why:"Right. It called for cooperation, self-determination and an end to racial discrimination."},
      {t:"The first summit of the Non-Aligned Movement in 1961", why:"That was in Belgrade."},
      {t:"A 1919 peace conference", why:"The 1919 conference was in Paris."},
      {t:"The UN special session that called for a New International Economic Order", why:"That was in New York in 1974."}
    ]},
    {id:"e4u1-q30", lesson:"e4u1-l11", level:1, q:"Where and when did the first summit of the Non-Aligned Movement take place?", options:[
      {t:"Belgrade, September 1961", ok:true, why:"Right. Leaders of 25 countries attended."},
      {t:"Bandung, April 1955", why:"Bandung was an Asian-African conference that came before the movement."},
      {t:"San Francisco, 1951", why:"That was the peace conference with Japan."},
      {t:"Geneva, 1954", why:"The 1954 Geneva conference dealt with Korea and Indochina."}
    ]},
    {id:"e4u1-q31", lesson:"e4u1-l11", level:3, q:"Oluwaseun argues: “Non-aligned states were passive bystanders in the Cold War.” Which response is best supported?", options:[
      {t:"They campaigned actively against colonialism and racism", ok:true, why:"Right. They also campaigned for disarmament and for a new economic order through the UN, the G77 and UNCTAD. Non-alignment meant choosing one’s own course, not passivity."},
      {t:"Agreed: they stayed out of the UN and world politics altogether", why:"They used the UN General Assembly heavily, for example resolution 1514 and the NIEO."},
      {t:"Agreed: they refused all contact with both superpowers", why:"Non-aligned states dealt with both superpowers; they refused to join either bloc."},
      {t:"They all joined NATO in secret", why:"Non-aligned states stayed outside both blocs; there is no evidence of secret membership."}
    ]},
    {id:"e4u1-q32", lesson:"e4u1-l11", level:2, q:"Which demand was central to the New International Economic Order (1974)?", options:[
      {t:"Permanent sovereignty over natural resources", ok:true, why:"Right. It included the right to nationalize foreign-owned mines and plantations, along with fairer prices for raw materials and more voice in the IMF and World Bank."},
      {t:"Privatizing state companies and opening markets to foreign firms", why:"That was a feature of later structural adjustment, the opposite direction."},
      {t:"A military alliance against the Soviet Union", why:"The NIEO was an economic program, not a military alliance."},
      {t:"Handing developing countries’ mines to multinational companies", why:"The NIEO asked for the opposite: national control and rules for multinationals."}
    ]},
    {id:"e4u1-q33", lesson:"e4u1-l11", level:2, q:"A student writes: “The NIEO failed because developing countries voted against their own resolution.” What is the best correction?", options:[
      {t:"Developing countries led it; it failed because Assembly resolutions are not binding, industrial economies opposed it, and the 1982 debt crisis pushed states toward structural adjustment", ok:true, why:"Right. Legal form, power and economic crisis all worked against it."},
      {t:"The student is right: the G77 opposed the NIEO", why:"The G77 pushed the NIEO; it did not oppose it."},
      {t:"It failed because the Security Council vetoed it", why:"It was a General Assembly declaration; the Security Council didn’t vote on it."},
      {t:"It didn’t fail: all its demands were carried out by 1975", why:"Most of its demands were never carried out."}
    ]},
    {id:"e4u1-q34", lesson:"e4u1-l11", level:1, q:"Who coined the term “developmental state”, and for which country?", options:[
      {t:"Chalmers Johnson, for Japan", ok:true, why:"Right. He coined it in *MITI and the Japanese Miracle* (1982). The term was then applied to South Korea, Taiwan and others."},
      {t:"Raúl Prebisch, for Argentina", why:"Prebisch is linked to the terms-of-trade argument and UNCTAD, not this term."},
      {t:"Paul Krugman, for the Soviet Union", why:"Krugman’s 1994 essay questioned the East Asian “miracle”; he didn’t coin this term."},
      {t:"Alfred Sauvy, for France", why:"Sauvy coined “Third World”."}
    ]},
    {id:"e4u1-q35", lesson:"e4u1-l11", level:3, q:"A government wants to copy what Alice Amsden and Robert Wade saw as the key to South Korea’s and Taiwan’s growth. Which policy fits their account best?", options:[
      {t:"Tying cheap credit to export targets", ok:true, why:"Right. The state steered cheap credit to chosen industries and demanded export results in return."},
      {t:"Removing all state involvement in the economy at once", why:"That is closer to a pure free-market view, which they rejected."},
      {t:"Closing the economy to all exports", why:"East Asian states pushed firms into export markets."},
      {t:"Relying only on more workers and machines", why:"That is Krugman’s description of what happened, not a policy Amsden and Wade recommended."}
    ]},
    /* ---------- Lesson 11 · After 1991 (e4u1-l5) ---------- */
    {id:"e4u1-q37", lesson:"e4u1-l5", level:1, q:"What did Charles Krauthammer mean by the “unipolar moment”?", options:[
      {t:"A period after the Cold War with only one superpower, the United States", ok:true, why:"Right. He used the phrase in *Foreign Affairs* in 1990/91."},
      {t:"A moment in the 1990s when all states agreed on one ideology of government", why:"That is closer to Fukuyama’s argument about ideas."},
      {t:"The founding of the United Nations", why:"The UN was founded in 1945, in a very different distribution of power."},
      {t:"The Cuban Missile Crisis of 1962", why:"That crisis happened in a world with two superpowers."}
    ]},
    {id:"e4u1-q38", lesson:"e4u1-l5", level:2, q:"Which statement about Huntington’s “clash of civilizations” is accurate?", options:[
      {t:"It predicted conflict along the borders between civilizations", ok:true, why:"Right. Critics such as Edward Said attacked its picture of civilizations as solid blocks, and quantitative studies found little support. It remains influential and heavily criticized."},
      {t:"It argued that liberal democracy had no serious rivals left as an idea", why:"That was Fukuyama’s argument."},
      {t:"It was a UN resolution", why:"It was an article (1993) and a book (1996) by a scholar."},
      {t:"Scholars almost all accept it", why:"It is one of the most criticized arguments of the period."}
    ]},
    {id:"e4u1-q39", lesson:"e4u1-l5", level:3, q:"Ana writes: “Huntington argued that liberal democracy had defeated all its rivals.” What is the best feedback?", options:[
      {t:"That is Fukuyama’s argument; Huntington predicted clashes of civilizations", ok:true, why:"Right. Keep the two apart: Fukuyama wrote about the contest of ideas, Huntington about cultural fault lines."},
      {t:"Correct: Huntington and Fukuyama made the same argument about liberal democracy", why:"Huntington wrote partly as a reply to Fukuyama; their arguments differ."},
      {t:"Huntington argued that history had literally stopped", why:"Neither author claimed events would stop."},
      {t:"Huntington wrote about unequal treaties in China", why:"His argument was about civilizations after the Cold War."}
    ]},
    {id:"e4u1-q40", lesson:"e4u1-l5", level:2, q:"According to Dani Rodrik’s trilemma, why can’t a country have hyperglobalization, democratic politics and national sovereignty all at once?", options:[
      {t:"Deep integration moves rule-making to markets or above the nation-state", ok:true, why:"Right. Rules made by markets narrow what voters can choose, and rules made above the nation-state limit sovereignty. So a country can keep any two of the three goals, but must give up the third."},
      {t:"Because democracy is impossible in any country that trades", why:"Rodrik’s point is about deep integration, not ordinary trade; democracies trade all the time."},
      {t:"Because national sovereignty ended in 1991", why:"States remain sovereign; the trilemma is about trade-offs, not an ending."},
      {t:"Because any two of the three goals already cancel each other out completely", why:"Rodrik says any two can be combined; it is all three together that cannot."}
    ]},
    {id:"e4u1-q41", lesson:"e4u1-l5", level:1, q:"Where and when did the Asian financial crisis begin?", options:[
      {t:"Thailand, July 1997, when its currency collapsed", ok:true, why:"Right. It spread to Indonesia, South Korea, Malaysia and beyond."},
      {t:"The United States, September 2008", why:"That was the global financial crisis."},
      {t:"Mexico, August 1982", why:"That began the debt crisis in Latin America and Africa."},
      {t:"New York, October 1929", why:"That was the Wall Street crash."}
    ]},
    {id:"e4u1-q74", lesson:"e4u1-l5", level:2, q:"What was Joseph Stiglitz’s criticism in *Globalization and Its Discontents* (2002)?", options:[
      {t:"The IMF’s strict conditions in the Asian crisis made things worse", ok:true, why:"Right. Stiglitz, a former World Bank chief economist, attacked the IMF’s approach."},
      {t:"Asian governments should have joined the WTO sooner", why:"His criticism was aimed at the IMF’s crisis lending, not WTO membership."},
      {t:"Globalization had no costs at all", why:"He argued the opposite: globalization was being managed badly."},
      {t:"Civilizations would clash along religious lines", why:"That is Huntington’s argument."}
    ]},
    /* ---------- Lesson 12 · 2001–2026 (e4u1-l12) ---------- */
    {id:"e4u1-q42", lesson:"e4u1-l12", level:2, q:"How did the 2008 financial crisis change global economic governance?", options:[
      {t:"G20 leaders began meeting as the top economic forum", ok:true, why:"Right. G20 leaders met from 2008 and in 2009 named the G20 the premier forum for international economic cooperation, giving rising economies a seat at the top table."},
      {t:"The IMF was abolished and its lending passed to the G20", why:"The IMF continued and lent heavily during the crisis."},
      {t:"The WTO was founded", why:"The WTO opened in 1995."},
      {t:"The Bretton Woods conference was held", why:"Bretton Woods met in 1944."}
    ]},
    {id:"e4u1-q43", lesson:"e4u1-l12", level:3, q:"Priya wants to test Ikenberry’s view that the order is resilient, after the US left the WHO in January 2026. Which evidence would help most?", options:[
      {t:"Whether other members raise their funding and reform the WHO, so it keeps working", ok:true, why:"Right. Ikenberry expects institutions to adapt because others still gain from them; this evidence tests that."},
      {t:"Whether newspapers call the order “dead”", why:"Headlines are opinions, not evidence about how the institution works."},
      {t:"Whether the US government gave a reason for leaving", why:"A stated reason doesn’t show whether the WHO adapts after a member leaves."},
      {t:"Whether the WHO was founded before or after 1945", why:"Its founding date doesn’t test whether it can adapt now."}
    ]},
    {id:"e4u1-q44", lesson:"e4u1-l12", level:2, q:"What happened to NATO’s Article 5 after the attacks of September 11, 2001?", options:[
      {t:"NATO invoked it for the first time in its history", ok:true, why:"Right. Allies treated the attack on the United States as an attack on all."},
      {t:"NATO abolished it", why:"Article 5 remains the core of the North Atlantic Treaty."},
      {t:"The UN Security Council vetoed it", why:"Article 5 is part of NATO’s treaty, not a UN decision."},
      {t:"It was used to authorize the invasion of Iraq in 2003", why:"Article 5 was invoked after 9/11; the Iraq invasion had no new Security Council authorization and was not an Article 5 action."}
    ]},
    {id:"e4u1-q45", lesson:"e4u1-l12", level:3, q:"A headline says: “China is now the world’s biggest economy.” Another says the United States is. Before deciding, what should Tomás check first?", options:[
      {t:"How GDP was measured, which source and which year", ok:true, why:"Right. Market exchange rates and purchasing power rank countries differently, so both headlines can be accurate for their own measure."},
      {t:"Which country has more people", why:"Population is not the size of an economy."},
      {t:"Which headline appeared first", why:"Being first doesn’t make a headline more accurate."},
      {t:"Which country exports more", why:"Exports are only one part of an economy; the headlines are about GDP."}
    ]},
    {id:"e4u1-q75", lesson:"e4u1-l12", level:2, q:"Why is the label “war on terror” itself debated?", options:[
      {t:"Critics said war can’t be waged on a tactic, and the label justified torture", ok:true, why:"Right. Critics also said it was used to justify detention without trial. Supporters used it for a fight against groups that had attacked them; critics questioned the frame."},
      {t:"Because no attacks took place on September 11, 2001", why:"Nearly 3,000 people were killed in the attacks."},
      {t:"Because the UN Security Council banned the phrase", why:"No such ban exists; the debate is among governments and scholars."},
      {t:"Because the attacks of September 11 were carried out by a foreign state’s regular army", why:"The 9/11 attacks were carried out by al-Qaeda, a non-state group."}
    ]},
    {id:"e4u1-q76", lesson:"e4u1-l12", level:2, q:"Indian leaders describe their foreign policy as “strategic autonomy”. What does this mean, and where are its roots?", options:[
      {t:"Working with many partners without joining blocs; roots in non-alignment", ok:true, why:"Right. Like the Non-Aligned Movement of 1961, it stresses choosing one’s own course."},
      {t:"Joining NATO as a full member", why:"India is not a NATO member; strategic autonomy means avoiding blocs."},
      {t:"Refusing all trade and investment links with other countries, to stay self-reliant", why:"India trades widely; the idea is about alignments, not trade."},
      {t:"Following the Soviet Union in all foreign policy", why:"The Soviet Union ended in 1991; strategic autonomy means independence from any bloc."}
    ]}
  ]
});

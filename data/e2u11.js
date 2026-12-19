/* International Studies · Migration Studies Unit 3 (e2u11; moved from the Social Science Primers, Dec 2026) · Borders, rights and governance (redone Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u11", track:"e4", n:26, title:"Borders, rights and governance", icon:"🛂",
  blurb:"The rules that decide who may move, stay and belong. What borders do, and how passports and visas work. How citizenship is passed on at birth or gained later. Who counts as a refugee, the rule against sending people back to danger, and how an asylum claim is decided. What happens after protection, and the debates about border security. Then migrant workers’ rights, free movement between countries and the money migrants send home. The debates on each are told fairly. Practice calculations use the Formula Lab practice sheet.",
  goals:[
    "Explain what borders do, the right to leave and the power to admit, and where border control happens",
    "Explain how passports and visas work, and read a passport index and a citizenship rule with care",
    "Tell jus soli, jus sanguinis, naturalization, dual citizenship and denizenship apart, with examples from several regions",
    "Apply the 1951 refugee definition and the wider regional definitions, explain non-refoulement, and follow an asylum claim to a decision",
    "Describe the durable solutions for refugees, and give the main arguments about externalization and detention fairly",
    "Describe migrant workers’ rights and sponsorship systems, compare free-movement areas, and work out what sending money home costs"
  ],
  read:[
    {book:"imis", where:"Chapter 9 “Humanitarian Migration”, Chapter 20 “Migration Governance” and Chapter 22 “Citizenship & Migration”", note:"Open-access chapters by migration researchers. Read each after the matching lesson: the lessons build the background the chapters take for granted."},
    {book:"wmr", where:"Part I (key data and information on migration and migrants)", note:"IOM’s 2026 report, launched in May 2026. Use it to check current figures on remittances, migrant workers and displacement."}
  ],
  lessons:[
  /* ===================== LESSON 1 · What borders do ===================== */
  {id:"e2u11-l1", title:"What borders do: leaving, returning and entering", minutes:70,
   hook:{q:"Under human rights law, which of these rights does every person have?", options:["To leave any country, including their own","To enter and live in any country they choose","To get a visa from any country they apply to","To live in a neighboring country without permission"], answer:0, reveal:"**The right to leave.** The Universal Declaration of Human Rights says everyone may leave any country and return to their own. But no treaty gives a general right to **enter** someone else’s country. Whether you may go there is, in most cases, up to that country. This lesson explains that puzzle, why states control entry, and where the checks happen."},
   goals:[
     "Explain what a border is and why controlling entry is tied to sovereignty",
     "Explain the right to leave and to return, and why there is no general right to enter",
     "Describe the main arguments for more control and for more open borders",
     "Say where border control happens: before travel, at the line and inside a country"
   ],
   learn:[
    {h:"A line, a filter and an institution", body:[
      {lead:"Think of a large building with a reception desk. The walls mark where the building ends. The desk decides who comes in. Inside, there are rules about where each visitor may go and for how long. A state’s border does all three jobs."},
      "A [[border]] is the place where one state’s territory ends and another’s begins. It is a **line** on a map. It is also a **filter**: it lets some people and goods through and stops others. And it is an **institution**: officers, laws, databases, fences and offices.",
      "Borders are tied to [[sovereignty]]: a state’s final authority over its own territory ({{sovereignty}}). Deciding who may enter and stay is one of the oldest uses of that authority. Courts in many countries call it a basic power of the state.",
      "That power has limits. States have signed treaties that restrict what they may do at their borders. They must let their own citizens come home. They may not send refugees back to persecution (Lesson 6 explains this rule). And [[human-rights|human rights]] law, such as the ban on torture and the rights of children, applies at the border too ({{human-rights-regime}}).",
      {key:"A border is a line, a filter and an institution. Controlling it is a power of the state, and international law sets limits on that power."},
      {h:"Your turn 1"},
      "Open your notes app. For each invented action by Country B, write **allowed** (B may decide this) or **not allowed** (international law forbids it), with one reason. The answers are at the start of the next part.",
      {ol:[
        "B decides to issue 5,000 work visas next year.",
        "B stops one of its own citizens from flying home.",
        "B asks tourists to show a return ticket on arrival.",
        "B sends a woman who says she fears persecution straight back to the country she fled, without hearing her."
      ]}
    ]},
    {h:"A right to leave, but no right to enter", body:[
      "**Answer to Your turn 1.** (1) Allowed: setting numbers of visas is part of the power to admit. (2) Not allowed: everyone has the right to return to their own country. (3) Allowed: states may set conditions for visitors. (4) Not allowed: states may not send a person back to persecution, and her claim has not even been heard.",
      "Here is a puzzle at the center of migration law. The [[universal-declaration-human-rights|Universal Declaration of Human Rights]] (1948) says in Article 13: “Everyone has the right to leave any country, including his own, and to return to his country.” The International Covenant on Civil and Political Rights (1966) is a binding treaty, and its Article 12 protects both rights.",
      "But no treaty gives a general right to **enter** another country. You may leave home, and you may always go back. Whether you may go anywhere else is, in most cases, up to the other state.",
      "Article 14 of the Declaration adds one important point: “Everyone has the right to seek and to enjoy in other countries asylum from persecution.” This is a right to **seek** protection. It is not a right to be admitted wherever you choose. Lessons 5 to 7 explain what it means in practice.",
      {ex:"Rahel is a citizen of one country and wants to work in another.\nHer own state may not stop her leaving without a good legal reason, and it must let her return.\nThe other state may require a visa, set conditions or say no.\nIf Rahel were fleeing persecution, that state could still decide whether to admit her for work. But it would not be allowed to send her back to danger.", label:"Worked example: the right to leave meets the power to admit"},
      {h:"Your turn 2"},
      "In your notes, write which right each case is about: **leaving**, **returning**, **entering** or **seeking asylum**. Then write whether the state involved may say no. The answers are at the start of the next part.",
      {ol:[
        "Hana has lived abroad for 20 years and wants to move back to the country of her citizenship.",
        "Officials take Tomás’s passport, with no legal reason, so that he can’t leave to study abroad.",
        "Lucía wants to move to Country Q for a job, and Q refuses her a work visa.",
        "Fatima has received death threats at home. She reaches Country R and asks for protection."
      ]}
    ]},
    {h:"Why states control entry, and the debate", body:[
      "**Answer to Your turn 2.** (1) Returning: her country may not refuse her. (2) Leaving: officials need a lawful reason, such as a court order, to stop him leaving. (3) Entering: Q may refuse, because there is no general right to enter. (4) Seeking asylum: R must not send her back to danger while it decides on her claim.",
      "Why should states decide who comes in at all? People disagree. Here are the main arguments on each side, as their supporters make them.",
      {table:[["Arguments for state control of entry","Arguments for more open borders"],["Screening helps find people who pose a real danger","Where you are born is luck, and it shapes your life chances too much"],["Planning schools, housing and jobs needs predictable numbers","People should be free to move between countries, as they may move inside one"],["Voters should be able to decide who joins their community","Some economists estimate that freer movement would raise world income"],["Public trust in the system depends on rules being kept","Strict controls push people toward dangerous, irregular routes"]]},
      "Political philosophers have argued both sides. Michael Walzer, in *Spheres of Justice* (1983), argued that political communities may decide their own membership, with duties to people in great need. Joseph Carens, in a 1987 article, argued for open borders: in his view, citizenship in a rich country works like an inherited privilege.",
      "Most governments take positions between these two. They control entry, but they also sign treaties that limit that control. As a student, your task is to describe each position and its reasons fairly before you judge."
    ]},
    {h:"Where border control happens", body:[
      "We picture a border as a booth at the edge of a country. Today, much of the control happens far from that line. Border researchers describe three zones.",
      {fig:'<svg viewBox="0 0 340 408"><defs><marker id="e2u11-l1-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="8" y="8" width="324" height="112" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">1. Before you travel (abroad)</text><text class="s" x="170" y="56" text-anchor="middle">Visa applications at consulates or online</text><text class="s" x="170" y="76" text-anchor="middle">Online travel permission</text><text class="s" x="170" y="96" text-anchor="middle">Airlines check documents before boarding</text><path class="d-ink" d="M170 122 L170 142" stroke-width="2" marker-end="url(#e2u11-l1-a)"/><rect class="d-gold" x="8" y="146" width="324" height="112" rx="10" stroke-width="2"/><text x="170" y="170" text-anchor="middle">2. At the line (ports of entry)</text><text class="s" x="170" y="194" text-anchor="middle">Passport control and entry decision</text><text class="s" x="170" y="214" text-anchor="middle">Fingerprints or photos in many places</text><text class="s" x="170" y="234" text-anchor="middle">Patrols, fences and sea surveillance</text><path class="d-ink" d="M170 260 L170 280" stroke-width="2" marker-end="url(#e2u11-l1-a)"/><rect class="d-sage" x="8" y="284" width="324" height="112" rx="10" stroke-width="2"/><text x="170" y="308" text-anchor="middle">3. Inside the country</text><text class="s" x="170" y="332" text-anchor="middle">Residence permits and their renewal</text><text class="s" x="170" y="352" text-anchor="middle">Right-to-work and housing checks</text><text class="s" x="170" y="372" text-anchor="middle">Status checks for services, exit records</text></svg>', alt:"Three stacked boxes joined by downward arrows. Box 1, before you travel (abroad): visa applications at consulates or online. Online travel permission. Airlines checking documents before boarding. Box 2, at the line (ports of entry): passport control and the entry decision. Fingerprints or photos in many places. Patrols, fences and sea surveillance. Box 3, inside the country: residence permits and their renewal. Right-to-work and housing checks. Status checks for services, and exit records.", cap:"Border control in three zones. Much of it happens before a traveler reaches the line, and some of it long after."},
      "**Before travel.** Many states make airlines and shipping companies check passengers’ documents. They fine companies that carry people without the right papers. These fines are called [[carrier-sanctions|carrier sanctions]]. Because of them, a check-in desk thousands of kilometers away works as part of the border.",
      "**At the line.** Officers at airports, seaports and land crossings decide whether to admit each person. Many countries also take fingerprints or face images and store them in databases. The Sociology unit on platforms, surveillance and borders looks at these systems and the debate about them.",
      "**Inside the country.** Permission to stay often has conditions: a time limit, a type of work, a date to renew. In some countries, employers, landlords or banks must check a person’s status. That is why some scholars say the border now follows people inside the country.",
      {h:"Your turn 3"},
      "Read Amara’s story. In your notes, list each check (a to e) and write its zone: **before travel**, **at the line** or **inside**. The answers are at the start of the next part.",
      {ex:"Amara moves from her home country to Country K for a two-year job.\n(a) She applies online for a work visa.\n(b) At check-in, the airline agent scans her visa.\n(c) On arrival, an officer takes her fingerprints and stamps her passport.\n(d) A month later, her landlord asks to see her residence card.\n(e) After two years, she renews her permit at an immigration office.", label:"Your turn 3: Amara’s trip"}
    ]},
    {h:"Who does the checking?", body:[
      "**Answer to Your turn 3.** (a) Before travel. (b) Before travel: the airline checks because of carrier sanctions. (c) At the line. (d) Inside the country. (e) Inside the country. Three of the five checks happen away from the line itself.",
      "Amara’s story shows a change that researchers have studied since the 1990s. The state still makes the rules, but many people now carry them out for it: airline staff, private security firms, employers, landlords and university offices.",
      "Supporters say this spreads the work and catches problems early, before a long and costly journey. Critics point to risks. Staff without legal training may refuse people who have every right to travel or rent. And some studies of landlord checks have found that people who look or sound foreign can face [[discrimination]], even when they hold the right papers.",
      {ex:"Two airline passengers in Lagos are flying to the same country.\nOne holds a valid visa, so the agent lets her board.\nThe other’s visa expired yesterday, so the agent refuses him. The airline would be fined if it carried him.\nNo border officer was involved, yet a border decision was made.", label:"Worked example: a border decision at a check-in desk"},
      {tip:"When you read a migration debate, ask which right or which zone is involved: leaving, returning, entering, seeking asylum, or checks inside the country. People often argue past each other because they mean different things."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Everyone has a right to migrate anywhere.","There is a right to leave and to return home, but no general right to enter another state."],["A state may do anything it likes at its border.","Controlling entry is a power of the state, but international law limits it."],["Border control only happens at the border.","Much of it happens before travel (visas, airlines) and inside the country (permits, checks)."],["Only governments carry out border checks.","Airlines, employers and landlords may be required to check papers too."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["border","carrier-sanctions"]}
    ]}
   ],
   try:[
    {id:"e2u11-l1-x9", after:0, type:"mcq", q:"Which of these is a **limit** that international law puts on a state’s control of its border?", options:[
      {t:"It must let its own citizens come home.", ok:true, why:"Right. Everyone has the right to return to their own country, so a state can’t keep its own citizens out."},
      {t:"It must admit anyone who has a job offer there.", why:"No. Deciding who may enter to work is part of the state’s power to admit. A job offer doesn’t create a right to enter."},
      {t:"It must give a visa to every tourist who applies.", why:"No. States may refuse visas and set conditions for visitors."},
      {t:"It must remove all fences on its borders.", why:"International law doesn’t forbid fences. It limits what states may do to people, such as returning refugees to persecution."}
    ]},
    {id:"e2u11-l1-x1", after:1, type:"mcq", q:"Dmitri says: “Human rights law says everyone may live in any country they like.” Which reply is accurate?", options:[
      {t:"There is a right to leave and to return home, but no general right to enter.", ok:true, why:"Right. There is no general right to enter another country; the main exception is protection from being returned to persecution. UDHR Article 13 and ICCPR Article 12 cover leaving and returning; entry is mostly up to the receiving state, limited by rules such as the ban on returning refugees to danger."},
      {t:"He is right: the Universal Declaration gives everyone a right to enter any country.", why:"The Declaration gives a right to *leave* any country and to *return* to one’s own, not to enter others."},
      {t:"Human rights law says nothing at all about movement between countries.", why:"It does. Article 13 (leaving and returning) and Article 14 (seeking asylum) of the Universal Declaration are about exactly that."},
      {t:"Only citizens of rich countries have a right to leave their country.", why:"The right to leave applies to everyone, whatever their nationality."}
    ]},
    {id:"e2u11-l1-x8", after:2, type:"explain", q:"Kofi wants to leave his country to work abroad. Explain the ‘right to leave, but no right to enter’ puzzle in international law using his case, and the main exception to it.", size:"4–5 sentences", model:"Article 13 of the Universal Declaration says everyone has the right to leave any country, including their own, and to return to their own country. So Kofi’s state may not stop him leaving without good legal reason, and it must let him come back. But no treaty gives a general right to enter someone else’s country. Deciding who may enter and stay is part of a state’s sovereignty, so whether another country admits Kofi is mostly up to it. The key exception concerns people fleeing persecution: there is a right to seek asylum, and states may not send refugees back to persecution.", points:["States the right to leave and to return", "Applies it to Kofi’s own state", "Explains there is no general right to enter, linked to sovereignty", "Names the asylum exception: no return to persecution"]},
    {id:"e2u11-l1-x11", after:2, type:"sort", q:"Which side of the debate is each argument from, as its supporters make it?", buckets:["For state control of entry","For more open borders"], items:[
      {t:"Screening at the border helps find people who pose a real danger.", b:0, why:"A security argument for control: checks let a state stop specific threats."},
      {t:"Where you are born is luck, so it shouldn’t decide your life chances so much.", b:1, why:"This is the core of Joseph Carens’s case for open borders: birthplace works like an inherited privilege."},
      {t:"Voters should be able to decide who joins their community.", b:0, why:"A democratic argument for control, close to Michael Walzer’s view that communities may decide their membership."},
      {t:"Some economists estimate that freer movement would raise world income.", b:1, why:"An economic argument for openness: workers could move to where their work is most valued."},
      {t:"Planning schools and housing needs predictable numbers.", b:0, why:"A planning argument for control: public services need to know how many people to expect."},
      {t:"Strict controls push people toward dangerous, irregular routes.", b:1, why:"An argument made by critics of strict control: closing safe routes doesn’t stop people moving, it moves them to riskier ones."}
    ]},
    {id:"e2u11-l1-x2", after:3, type:"sort", q:"Where does each check happen: before travel, at the line, or inside the country?", buckets:["Before travel","At the line","Inside the country"], items:[
      {t:"An airline agent refuses to board a passenger whose visa has expired.", b:0, why:"Carrier checks happen at departure, often far away. Airlines can be fined for carrying passengers without valid papers."},
      {t:"An officer at an airport arrival hall stamps a passport and admits the traveler.", b:1, why:"The entry decision at a port of entry is control at the line."},
      {t:"A landlord asks a new tenant to show a residence permit before signing a lease.", b:2, why:"Some countries require landlords to check status: control inside the country."},
      {t:"A student applies online for a visa from her home country.", b:0, why:"Visa applications are made before travel, at a consulate or online."},
      {t:"Fingerprints are taken at a land crossing.", b:1, why:"Biometric checks at the crossing point are part of control at the line."},
      {t:"A worker renews a work permit at an immigration office after two years.", b:2, why:"Permits and their renewal are how control continues inside the country."}
    ]},
    {id:"e2u11-l1-x10", after:4, type:"mcq", q:"An airline in Manila refuses to board a passenger whose visa for Country X has expired. Why does the airline check this at all?", options:[
      {t:"Country X fines airlines that carry people without the right papers.", ok:true, why:"Right. These carrier sanctions make airlines check documents, so the check-in desk works as part of Country X’s border."},
      {t:"Airlines decide who may enter Country X.", why:"Airlines decide only whom they carry. Country X’s officers still decide who may enter."},
      {t:"The UN requires every airline to check visas.", why:"The rules come from the destination state, not from the UN."},
      {t:"The passenger has asked for asylum.", why:"Nothing in the case is about asylum. This is a routine document check before boarding."}
    ]}
   ],
   apply:{
    intro:"Look at borders and their rules in real sources. Everything here is free and needs no account. Never ask anyone about their own legal status.",
    tasks:[
     {t:"Read the right to leave in the original text", how:[
       "Search for “Universal Declaration of Human Rights” on the United Nations website (un.org) and open the full text.",
       "Read Article 13 and Article 14.",
       "Write each article in your own words in one sentence. Then write one thing neither article promises."
     ], write:"Article 13 in my words… Article 14 in my words… What neither article promises…"},
     {t:"Find one check inside a country", how:[
       "Choose a country: your own or one you are interested in.",
       "On an official government website, find one place where a person’s immigration status is checked inside the country. Examples are hiring a worker, renting a home or opening a bank account.",
       "Note who must do the check, which document they look at, and the date of the page."
     ], write:"Country… Who checks… Which document… Page and date…"}
    ],
    proof:"Articles 13 and 14 in your own words, and one real example of a check inside a country, with its source and date."
   },
   read:[
    {book:"imis", where:"Chapter 20 “Migration Governance”", note:"Save it for when you finish this lesson: it shows how states, regions and international bodies share the work of governing migration, and why control is never complete."}
   ]
  },
  /* ===================== LESSON 2 · Passports, visas and unequal mobility ===================== */
  {id:"e2u11-l6", title:"Passports, visas and unequal mobility", minutes:70,
   hook:{q:"Before the First World War began in 1914, did travelers crossing most borders in western and central Europe need to show a passport?", options:["Yes: passports had been checked at every European border since the Middle Ages","Mostly no: they were rarely asked for","No: passports had not been invented yet","Only people traveling by ship needed one"], answer:1, reveal:"**Mostly no.** In the decades before 1914 many European states rarely asked travelers for passports. Some, such as the Russian Empire, kept strict controls. And countries like the United States already restricted particular groups (the Chinese Exclusion Act of 1882). The war changed this: governments made passports compulsory as a wartime measure, and the controls stayed. This lesson looks at how passports and visas work, and why where you were born shapes how easily you can travel."},
   goals:[
     "Tell a short history of the passport, from wartime controls to documents that machines can read",
     "Explain what a visa, a visa waiver, an online travel permission and a residence permit each do",
     "Explain what passport indexes measure and how to read them with care",
     "Calculate a share of destinations as a percentage, and compare two passports in percentage points"
   ],
   learn:[
    {h:"A short history of the passport", body:[
      {lead:"Documents for travelers are old. Rulers in many civilizations gave letters asking others to let the bearer pass. But the modern passport, a standard booklet that proves who you are and which state you belong to, is quite recent."},
      {ol:[
        "**Before 1914.** In much of Europe, passports were rarely checked. Some states kept tight controls, and some groups were singled out.",
        "**1914–1918.** During the First World War, countries such as France and Germany made passports compulsory as a security measure. The controls stayed after the war.",
        "**1920.** A League of Nations conference in Paris agreed a common format: a booklet of 32 pages, 15.5 by 10.5 centimeters.",
        "**1922.** The League created the **Nansen passport**, named after Fridtjof Nansen, its first High Commissioner for Refugees. It was an identity paper for refugees who had no valid passport. About 450,000 people used it, and more than 50 countries accepted it.",
        "**From the 1980s.** The International Civil Aviation Organization (ICAO), a UN agency, set standards for **machine-readable passports**. The photo page has two lines of letters, numbers and `<` signs that a scanner can read. Many passports now also hold a chip."
      ]},
      "A [[passport]] is a document a state gives to its nationals. It proves their identity and nationality and asks other states to let them pass. It belongs to the state that issued it, not to the holder. That is why taking away someone else’s passport is a serious matter (Lesson 10 returns to this).",
      {h:"Your turn 1"},
      "Here are the two machine-readable lines from ICAO’s own sample passport. It was issued by **Utopia** (code UTO), a made-up country ICAO uses for examples. Dates are written as year, month, day (YYMMDD). In your notes, find: (1) the country code, (2) the surname, (3) the date of birth, (4) the expiry date. The answers are at the start of the next part.",
      {ex:"P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10", label:"Your turn 1: ICAO’s sample passport lines", mono:true},
      {tip:"Line 1 starts with the document type (`P` for passport) and a `<`. Then come the issuing country (3 letters), the surname, two `<<` signs, and the given names, with one `<` between them. Line 2 starts with the passport number (9 characters) and a check digit. Then come the nationality (3 letters), the date of birth (6 digits) and its check digit, the sex (F or M), and the expiry date (6 digits)."}
    ]},
    {h:"Visas and other permissions", body:[
      "**Answer to Your turn 1.** (1) UTO, at the start of line 1 (after `P<`, which means passport). (2) ERIKSSON: the surname comes first, followed by `<<` and the given names, ANNA MARIA. (3) 740812, which is August 12, 1974. (4) 120415, which is April 15, 2012. The `<` signs fill empty spaces.",
      "A [[visa]] is permission, usually given before travel, to travel to a country. It lets you ask to be admitted for a certain purpose and time. It is a bit like a ticket that lets you wait in line at the door. In most countries, the officer at the border still makes the final decision.",
      {table:[["Kind","What it is for","Example"],["Short-stay visit","Tourism, business meetings, family visits","A Schengen visa: up to 90 days in any 180"],["Study","A course at a school or university","A student visa tied to a place on a course"],["Work","A job, often with a named employer","A temporary skilled-worker visa"],["Family","Joining a spouse, parent or child","A family reunion visa"]]},
      "Many people never need a visa for short trips, because their country has a **visa waiver** with the destination. Some destinations ask visa-free travelers to get **online travel permission** before they fly. Examples are the United States’ ESTA, Canada’s eTA and the United Kingdom’s ETA. It is quicker than a visa, but it is still a check before travel.",
      "For longer stays, a visa is often only the first step. Once inside, people usually need a [[residence-permit|residence permit]]. It sets out how long they may stay and what they may do: work, study or live with family.",
      {ex:"Mei, Javier and Nour land at the same airport.\nMei has a student visa. She must collect a residence card within a few weeks.\nJavier’s passport lets him visit for up to 90 days without a visa, but he may not take a job.\nNour has a work visa sponsored by a hospital. Her permission to stay is linked to that job.\nSame flight, same line, three different sets of rules.", label:"Worked example: one plane, three statuses"},
      {h:"Your turn 2"},
      "Invented Country K has these rules for visitors from three countries:",
      {table:[["Traveler’s passport","Short visit (up to 90 days)","Work"],["Country A","No visa, but online travel permission first","Work visa needed"],["Country B","Visa needed before travel","Work visa needed"],["Country C","No visa and no permission needed","Work visa needed"]]},
      "In your notes, write what each person needs before travel: (1) Hana, with a passport from A, visiting for two weeks. (2) Oluwaseun, with a passport from B, visiting for a family wedding. (3) Ana, with a passport from C, taking a one-year job. The answers are at the start of the next part."
    ]},
    {h:"What a visa promises, and what it doesn’t", body:[
      "**Answer to Your turn 2.** (1) Hana needs online travel permission, but no visa. (2) Oluwaseun needs a visitor visa before he travels. (3) Ana needs a work visa: visa-free entry is for short visits, and it doesn’t allow work.",
      "A visa, a visa waiver or online permission each let you **ask** to enter. They don’t guarantee entry. An officer can still refuse someone whose purpose seems different from the one on the visa. A tourist carrying work tools and a job contract is an example.",
      "Every permission also has **conditions**: how long you may stay, and what you may do. A visitor who takes a paid job is usually breaking the conditions of the stay, even if the entry was lawful. Researchers call this kind of case irregular stay or work, which is different from crossing a border without permission ([[irregular-migration|irregular migration]], Unit 24).",
      {key:"A visa or a visa waiver lets you travel and ask to enter, for a set purpose and time. The officer at the border still decides, and the conditions still apply after entry."}
    ]},
    {h:"Passport “power” and the mobility divide", body:[
      "Several private companies publish **passport indexes**. They rank passports by how many destinations their holders can enter without getting a visa first. This course doesn’t copy the rankings, because they change several times a year. The pattern behind them changes more slowly.",
      "A 2015 study by Steffen Mau and colleagues looked at visa rules over several decades. It found that travel became easier mainly for citizens of richer countries. Many people from poorer countries still faced as many visa requirements as before. The authors called this the **global mobility divide**.",
      "To compare passports fairly, turn the counts into percentages. A **percentage** is the part divided by the whole, times 100.",
      {ex:"An invented index counts 198 destinations.\nPassport A can enter 150 of them without a visa first.\nShare: 150 ÷ 198 × 100 = 75.75…, so about 75.8%.", label:"Worked example: a share of destinations", mono:true},
      {h:"Your turn 3"},
      "Passport B, in the same invented index, can enter **41** of the 198 destinations without a visa first. Work out its share, and the gap between Passport A and Passport B. Round to one decimal place. The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `150` and tap **Enter**. In A2 type `41` and tap **Enter**. In A3 type `198` and tap **Enter**. In A4 type `=A1/A3*100` and tap **Enter**. In A5 type `=A2/A3*100` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 3: two passports compared (practice sheet)"}
    ]},
    {h:"Reading a passport index with care", body:[
      "**Answer to Your turn 3.** Passport B: 41 ÷ 198 × 100 = 20.70…, so about **20.7%**. The gap is 75.8 − 20.7 = **55.1 percentage points**. When you subtract one percentage from another, the result is in **percentage points**. It is not “55.1% more”.",
      "Indexes don’t all count the same things. Some count a visa given on arrival, or online travel permission, as “visa-free”. Others don’t. So the same passport can have different scores in different indexes.",
      "Some indexes are also made by firms that sell advice on buying residence or citizenship through investment. That doesn’t make their counts wrong. But keep it in mind when you read their press releases.",
      "A passport is a travel document. It is also a kind of inherited advantage or disadvantage. The same trip that is a quick online form for one person can mean months of forms, fees, bank statements and interviews for another.",
      {warn:"If you quote a passport index, give the company, the edition and the date, and say what it counts as visa-free. “Country X has the world’s strongest passport” without those details is not a fact you can check."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["A visa guarantees entry.","In most countries the border officer still decides; a visa lets you travel and ask."],["Visa-free means no rules.","Visa-free visits still have limits on time and purpose, and usually don’t allow work."],["Passports are ancient.","Travel letters are old, but compulsory standard passports date mainly from the First World War and the 1920 Paris conference."],["Passport rankings are official.","Private firms make them, with different methods, and they change often."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["passport","visa","residence-permit"]}
    ]}
   ],
   try:[
    {id:"e2u11-l1-x3", after:0, type:"order", q:"Put these moments in the history of the passport in time order, earliest first.", items:[
      {t:"Passports are rarely checked at many European borders", why:"The decades before 1914, though some states kept strict controls."},
      {t:"Countries make passports compulsory as a wartime measure", why:"During the First World War (1914–1918)."},
      {t:"A League of Nations conference in Paris agrees a standard passport booklet", why:"1920: 32 pages, 15.5 by 10.5 centimeters."},
      {t:"The Nansen passport is created for refugees without valid passports", why:"1922, under Fridtjof Nansen, the League’s High Commissioner for Refugees."},
      {t:"ICAO standards for machine-readable passports spread worldwide", why:"From the 1980s onwards; chips came later."}
    ]},
    {id:"e2u11-l1-x4", after:1, type:"match", q:"Match each document or permission to what it does.", pairs:[
      ["Passport","Proves the holder’s identity and nationality, issued by their own state","A passport comes from your state of nationality."],
      ["Visa","Lets a person travel and ask to be admitted for a set purpose and time","Issued by the destination, usually before travel; the border still decides."],
      ["Online travel permission","A quick online check for travelers who don’t need a visa","Examples include ESTA (US), eTA (Canada) and ETA (UK)."],
      ["Residence permit","Sets out how long a person may stay and what they may do once inside","Long stays usually need a permit after arrival."],
      ["Nansen passport","An identity paper for refugees without valid passports, from 1922","An early tool for protecting refugees."]
    ]},
    {id:"e2u11-l6-x1", after:1, type:"mcq", q:"Mei arrives with a student visa for a two-year course. What does she usually need soon after she arrives?", options:[
      {t:"A residence permit that sets how long she may stay and what she may do", ok:true, why:"Right. For longer stays the visa is often only the first step. A residence permit or card sets the length of stay and the conditions, such as study."},
      {t:"Nothing more: the visa covers everything for as long as she likes", why:"Visas have conditions and time limits. Long stays usually need a residence permit too."},
      {t:"Citizenship of the new country", why:"Citizenship is a different status. Students don’t need it to study."},
      {t:"Online travel permission", why:"That is a quick check before travel for visa-free visitors on short trips. Mei already has a visa and is staying for two years."}
    ]},
    {id:"e2u11-l6-x2", after:3, type:"number", q:"In an invented index of 198 destinations, Passport C can enter 112 without a visa first. What percentage of the destinations is that? Round to one decimal place.", answer:56.6, tol:0.1, unit:"%", why:"112 ÷ 198 = 0.5656…, and 0.5656 × 100 = 56.56…, so about **56.6%**.", wrongs:[
      {v:176.8, tol:0.2, why:"That divides the wrong way round (198 ÷ 112 × 100). Put the part on top: 112 ÷ 198."},
      {v:0.57, tol:0.01, why:"You divided correctly but stopped one step early. Multiply by 100 to get a percentage."},
      {v:86, tol:0.1, why:"That is 198 − 112, the number of destinations that need a visa. The question asks for a share of the whole."}
    ], hint2:"Percentage = part ÷ whole × 100."},
    {id:"e2u11-l1-x5", after:4, type:"mcq", q:"Hana reads: “Country X has the most powerful passport in the world.” What is the most useful first question to ask?", options:[
      {t:"Which index made the ranking, and when?", ok:true, why:"Right. Check the edition and what the index counts as visa-free. Indexes are made by private firms with different methods, and rankings change several times a year."},
      {t:"Is the passport printed on stronger paper?", why:"“Power” here means how many places holders can enter without getting a visa first. It does not mean the physical document."},
      {t:"Did the United Nations approve the ranking?", why:"No UN body publishes these rankings; private companies do."},
      {t:"How many pages does the passport have?", why:"Page count has nothing to do with visa-free access."}
    ]}
   ],
   apply:{
    intro:"Look at travel documents and entry rules from official sources. You don’t need to share anything about your own or anyone else’s status.",
    tasks:[
     {t:"Look closely at a travel document", how:[
       "If you have a passport, open the photo page. If not, look at a sample image on your government’s website or ICAO’s.",
       "Find the two machine-readable lines at the bottom. Find the country code, the date of birth and the expiry date, as in Your turn 1.",
       "Read the printed request inside the cover, if there is one, asking other states to let the bearer pass. Copy one phrase."
     ], write:"Country code… Date of birth found?… Expiry date found?… The request phrase…"},
     {t:"Check one country’s entry rules from an official source", how:[
       "Choose a country you might like to visit.",
       "Find its official government page on visas or entry rules. Don’t use private visa agencies.",
       "Note whether people from your country need a visa, online travel permission or nothing for a short visit. Note the date the page was updated."
     ], write:"Country… Official page… What it requires… Date updated…"}
    ],
    proof:"Notes on a passport’s photo page, and one country’s official entry rules with a date."
   },
   read:[
    {book:"imis", where:"Chapter 12 “Irregular Migration”", note:"How visa and permit rules themselves create the category of irregular migration."}
   ]
  },
  /* ===================== LESSON 3 · Citizenship at birth ===================== */
  {id:"e2u11-l2", title:"Citizenship at birth: soil and blood", minutes:70,
   hook:{q:"A baby is born in Brazil to two parents who are citizens of another country and are only visiting. Under Brazil’s constitution, is the baby Brazilian?", options:["No: only children of Brazilian citizens are Brazilian","Yes: Brazil gives citizenship to almost any child born on its territory","Only after living in Brazil for ten years","Only if the parents give up their own citizenship"], answer:1, reveal:"**Yes.** Like most countries in the Americas, Brazil follows **jus soli**, “right of the soil”. Being born on the territory is enough, with narrow exceptions such as the children of foreign diplomats. Most countries elsewhere work mainly by **jus sanguinis**, “right of blood”: citizenship passes from parents. This lesson explains both, and how they can give a child two citizenships or none."},
   goals:[
     "Explain what citizenship (nationality) is and what it gives a person",
     "Tell jus soli from jus sanguinis, and describe how countries mix them",
     "Apply simple birth rules to a child’s case",
     "Explain how gaps between laws can leave a child stateless"
   ],
   learn:[
    {h:"What citizenship is", body:[
      {lead:"Imagine a club with members and guests. Guests may come in, use the rooms and even stay a long time. But only members can vote on the rules, and members can never be asked to leave. Citizenship is membership of a state."},
      "[[citizenship|Citizenship]] is the legal bond between a person and a state, with the rights and duties that come with it. In international law the bond is usually called **nationality**. This course treats the two words as the same.",
      "Citizenship usually brings rights that other residents may not have. A citizen may live in the country without conditions and always come back to it. A citizen may vote and stand for national office, hold the country’s passport and get help from its embassies abroad. Citizenship can also bring duties, such as jury service or, in some countries, military service.",
      "Who gets it is mostly up to each state. The 1930 Hague Convention on nationality put it plainly: “It is for each State to determine under its own law who are its nationals.” International law adds limits. The Universal Declaration says everyone has the right to a nationality, and no one may be arbitrarily deprived of it (Article 15).",
      {key:"Citizenship is membership of a state. Each state writes its own rules, within limits set by international law."},
      {h:"Your turn 1"},
      "In many countries, a foreigner with long-term permission to stay shares some of these rights with citizens. In your notes, mark each right **often shared** or **usually citizens only**. The answers are at the start of the next part.",
      {ol:[
        "Working in the country",
        "Sending your children to public school",
        "Voting in national elections",
        "Living in the country with no conditions, and always being let back in"
      ]}
    ]},
    {h:"Two rules: soil and blood", body:[
      "**Answer to Your turn 1.** (1) and (2) are often shared with long-term residents. (3) and (4) usually belong to citizens only. Lesson 4 looks at the people in between: long-term residents who are not citizens.",
      "Countries use two basic rules to give citizenship at birth. Most countries mix them.",
      "[[jus-soli|Jus soli]] is Latin for “right of the soil”. It gives citizenship to children born on the state’s territory. [[jus-sanguinis|Jus sanguinis]] means “right of blood”. It passes citizenship from parent to child, wherever the child is born.",
      {table:[["Approach","How it works","Examples (check current law)"],["Unconditional jus soli","Almost any child born on the territory is a citizen","Most of the Americas, including Argentina, Brazil, Canada and Mexico"],["Conditional jus soli","Birth there counts if a parent is a citizen or a settled resident","Australia, Germany, Ireland and the United Kingdom"],["Mainly jus sanguinis","Citizenship comes from a parent","Japan, China, India (with conditions), and many countries in Asia, Africa and Europe"]]},
      "Countries with jus soli usually also pass citizenship by descent, at least to children born abroad to citizens. So “mainly jus sanguinis” means that birth in the country is not enough on its own.",
      "Even unconditional jus soli has a few narrow exceptions. The best known is the children of foreign diplomats: they usually don’t become citizens of the country where they are born."
    ]},
    {h:"Three babies, three rules", body:[
      "Here is how the rules play out for real countries. Laws change, so always check the current version.",
      {ex:"Three babies are born on the same day.\nLina is born in Canada to visiting parents from Japan. Canada’s jus soli makes her Canadian. Japan’s jus sanguinis passes on her parents’ Japanese nationality too, if they register her within three months.\nKenji is born in Japan to Brazilian parents who work there. Japan has no jus soli, so he isn’t Japanese at birth. Brazil passes citizenship to children of Brazilians born abroad, with registration.\nAmara is born in Ireland. Whether she is Irish depends on her parents: a parent must be Irish or have lived there legally for long enough.", label:"Worked example: three babies, three rules"}
    ]},
    {h:"Rules change over time", body:[
      "Birth rules are political choices, and they change. The United Kingdom ended automatic citizenship for children born there in **1983**. Australia followed in **1986**, and New Zealand in **2006**. India narrowed its rule in two steps, in **1987** and **2004**. In Ireland, a 2004 referendum ended automatic citizenship for children born from **2005** to parents without enough residence.",
      "Germany moved the other way. From **2000**, children born there to long-settled foreign parents could become German. A **2024** reform shortened the residence a parent needs to five years.",
      "In the United States, citizenship by birth comes from the Fourteenth Amendment to the Constitution (**1868**). A January 2025 executive order tried to deny it to children whose parents were in the country unlawfully or only temporarily. Supporters of the order said the amendment had never meant to cover those children. On June 30, 2026, in *Trump v. Barbara*, the Supreme Court decided 6–3 that such children are citizens at birth, so the order can’t be applied. Debate about the rule continues in politics.",
      {h:"Your turn 2"},
      "Here are three invented countries:",
      {list:[
        "**Country A** gives citizenship to every child born on its territory. It does **not** pass citizenship to children born abroad.",
        "**Country B** passes citizenship from parent to child, wherever the child is born. Birth in B alone isn’t enough.",
        "**Country C** gives citizenship to a child born there if a parent has lived there legally for at least 5 years. It also passes citizenship to children of its citizens born abroad."
      ]},
      "In your notes, write which citizenship(s) each child has at birth. The answers are at the start of the next part.",
      {ol:[
        "Lina is born in A. Her parents are citizens of B.",
        "Omar is born in C. His parents are citizens of B and have lived in C legally for 7 years.",
        "Yuki is born in B. Her parents are citizens of A.",
        "Sami is born in B. His mother is a citizen of C."
      ]}
    ]},
    {h:"When the rules overlap, or leave a gap", body:[
      "**Answer to Your turn 2.** (1) Lina has two: A’s by birth there and B’s from her parents. (2) Omar has two: C’s, because his parents have lived there more than 5 years, and B’s from his parents. (3) Yuki has **none**: B needs a B parent, and A doesn’t pass citizenship to children born abroad. (4) Sami has C’s, from his mother.",
      {fig:'<svg viewBox="0 0 340 352"><text x="170" y="20" text-anchor="middle">A child is born abroad, to foreign parents</text><text class="s" x="203" y="44" text-anchor="middle">Parents’ country passes</text><text class="s" x="203" y="60" text-anchor="middle">citizenship by descent?</text><text class="s" x="137" y="84" text-anchor="middle">Yes</text><text class="s" x="269" y="84" text-anchor="middle">No</text><text class="s" x="36" y="132" text-anchor="middle">Birth</text><text class="s" x="36" y="148" text-anchor="middle">country</text><text class="s" x="36" y="164" text-anchor="middle">has</text><text class="s" x="36" y="180" text-anchor="middle">jus soli</text><text class="s" x="36" y="246" text-anchor="middle">Birth</text><text class="s" x="36" y="262" text-anchor="middle">country</text><text class="s" x="36" y="278" text-anchor="middle">has no</text><text class="s" x="36" y="294" text-anchor="middle">jus soli</text><rect class="d-sage" x="74" y="94" width="126" height="108" rx="8" stroke-width="2"/><text x="137" y="138" text-anchor="middle">Two</text><text x="137" y="156" text-anchor="middle">citizenships</text><text class="s" x="137" y="178" text-anchor="middle">if both allow it</text><rect class="d-lup" x="206" y="94" width="126" height="108" rx="8" stroke-width="2"/><text x="269" y="138" text-anchor="middle">Birth</text><text x="269" y="156" text-anchor="middle">country’s only</text><rect class="d-gold" x="74" y="208" width="126" height="108" rx="8" stroke-width="2"/><text x="137" y="252" text-anchor="middle">Parents’</text><text x="137" y="270" text-anchor="middle">country’s only</text><rect class="d-rose" x="206" y="208" width="126" height="108" rx="8" stroke-width="2"/><text x="269" y="252" text-anchor="middle">Risk of</text><text x="269" y="270" text-anchor="middle">statelessness</text><text class="s" x="170" y="342" text-anchor="middle">Simplified: real laws add many conditions.</text></svg>', alt:"A two-by-two grid. Columns ask whether the parents’ country passes citizenship by descent: yes or no. Rows ask whether the birth country uses jus soli. Jus soli and descent: two citizenships, if both countries allow it. Jus soli but no descent: the birth country’s citizenship only. No jus soli but descent: the parents’ citizenship only. Neither: risk of statelessness.", cap:"What a child born abroad to foreign parents may receive, depending on how the two countries’ laws fit together. Real laws add many conditions."},
      "The grid shows why the two rules matter together. Where they overlap, a child may hold two citizenships. Where both are missing, as for Yuki, a child can be left with none. A person whom no state treats as its national is a [[stateless-person|stateless person]] ({{statelessness}}).",
      "Gaps also open when a law treats mothers and fathers differently. In some countries a mother can’t pass on her nationality on equal terms with a father. If the father is stateless or unknown, the child may be left with none. UNHCR has counted about two dozen countries whose laws still treat mothers and fathers unequally in this way.",
      "A 1961 UN treaty on reducing statelessness asks states to close these gaps. For example, it asks them to give nationality to a child born on their territory who would otherwise be stateless. Many countries have such a safeguard, but not all.",
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes. Explain to a friend how a child like Yuki can be born with no citizenship, and one rule that would prevent it. Check your text against this list:",
      {list:[
        "It says what jus soli and jus sanguinis mean, in plain words.",
        "It explains why neither country’s rule reaches the child.",
        "It names one safeguard, such as giving nationality to a child born on the territory who would otherwise be stateless."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** Jus soli gives citizenship to children born in a country, and jus sanguinis passes it from parents. Yuki was born in B, which gives citizenship only through parents, and her parents are citizens of A. A gives citizenship only to children born on its own territory, so it doesn’t reach her either. Neither rule covers her, so she may be stateless. A safeguard would prevent this: B could give its nationality to any child born there who would otherwise have none."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Being born in a country always makes you its citizen.","Only some countries, mostly in the Americas, give citizenship to almost every child born there."],["Citizenship rules never change.","Many countries changed their birth rules in the last 40 years, in both directions."],["Everyone has a citizenship.","Gaps between laws, unequal rules for mothers and the breakup of states leave millions of people stateless."],["Holding two citizenships means someone broke a rule.","It often happens at birth, when two countries’ rules overlap."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["citizenship","jus-soli","jus-sanguinis"]}
    ]}
   ],
   try:[
    {id:"e2u11-l2-x9", after:1, type:"mcq", q:"Invented Country Q gives citizenship to a child born there only if a parent has lived there legally for at least five years. Which approach is this?", options:[
      {t:"Conditional jus soli", ok:true, why:"Right. Birth in the country counts, but only when a condition about the parents is met."},
      {t:"Unconditional jus soli", why:"Unconditional jus soli gives citizenship to almost every child born there, whatever the parents’ status."},
      {t:"Pure jus sanguinis", why:"Under pure jus sanguinis, birth in the country doesn’t count at all; only the parents’ citizenship does."},
      {t:"Naturalization", why:"Naturalization is gaining citizenship later in life by applying. This rule works at birth."}
    ]},
    {id:"e2u11-l2-x11", after:3, type:"match", q:"Match each change to what it did.", pairs:[
      ["United States, 1868","The Fourteenth Amendment made citizenship by birth part of the Constitution","It is the basis that the Supreme Court applied again in 2026."],
      ["United Kingdom, 1983","Birth there now counts only if a parent is British or settled there","The UK ended automatic citizenship by birth there."],
      ["Germany, 2000","Children born there to long-settled foreign parents could become German","Germany added a form of jus soli; a 2024 reform shortened the residence needed."],
      ["Ireland, 2005","Ended automatic citizenship for children whose parents lacked enough residence","After a referendum in 2004."]
    ]},
    {id:"e2u11-l2-x10", after:3, type:"mcq", q:"What did the US Supreme Court decide on June 30, 2026, in *Trump v. Barbara*?", options:[
      {t:"Children born in the US to parents there unlawfully or temporarily are citizens at birth.", ok:true, why:"Right. So the 2025 order can’t be applied. The Court, by 6 votes to 3, read the Fourteenth Amendment as covering these children."},
      {t:"It upheld the 2025 order, ending citizenship by birth for all those children from then on.", why:"The Court decided the opposite: the order can’t be applied."},
      {t:"It declined to decide the question.", why:"The Court did decide it, on June 30, 2026."},
      {t:"It removed the Fourteenth Amendment from the Constitution.", why:"Courts can’t remove parts of the Constitution. The Court applied the amendment."}
    ]},
    {id:"e2u11-l2-x2", after:4, type:"mcq", q:"In an invented case, a child is born in Country A, which grants citizenship only by descent. The parents are citizens of Country B, which grants citizenship only to children born on its own territory. What is the risk?", options:[
      {t:"The child may be left stateless.", ok:true, why:"Right. Neither country’s rule covers the child: A has no jus soli and B has no jus sanguinis, so neither law reaches the child. Many countries have safeguards (the 1961 Statelessness Convention asks for them), but gaps like this are a real cause of statelessness."},
      {t:"The child automatically gets both citizenships.", why:"That would happen if both rules applied. Here neither does."},
      {t:"The child gets Country A’s citizenship because they were born there.", why:"Country A grants citizenship only by descent, and the parents are not A’s citizens."},
      {t:"The child gets Country B’s citizenship through the parents.", why:"Country B grants citizenship only by birth on its territory, and the child was born in A."}
    ]},
    {id:"e2u11-l2-x8", after:4, type:"explain", q:"Explain how jus soli and jus sanguinis can combine to give one child two citizenships and leave another child with none.", size:"4–5 sentences", model:"Jus soli, the ‘right of the soil’, gives citizenship to children born on a state’s territory. Jus sanguinis, the ‘right of blood’, passes citizenship from parent to child wherever the child is born. Most countries mix the two. Where the rules overlap, a child may hold two citizenships. For example, a child is born in a jus soli country to parents whose country passes citizenship by descent. Where both are missing, a child can be left with none. For example, a child is born in a country that gives nationality only by descent, to parents whose own country gives it only by birth there. That child may be stateless.", points:["Defines jus soli", "Defines jus sanguinis", "Gives a case where the rules overlap to create dual citizenship", "Gives a case where a gap between the rules leaves a child stateless"]}
   ],
   apply:{
    intro:"Explore real birth rules from official sources. Never ask anyone about their own legal status; use public information, or your own family only if you choose.",
    tasks:[
     {t:"Find how one country grants citizenship at birth", how:[
       "Choose any country, or two from different regions.",
       "Find its government’s official page on citizenship. Or find its country page on the GLOBALCIT website (globalcit.eu).",
       "Note whether it uses jus soli, jus sanguinis or a mix, any conditions, and the date of the page or law."
     ], write:"Country… Birth rule… Conditions… Source and date…"},
     {t:"Map the citizenships in a family (optional)", how:[
       "Choose your own family, if you are comfortable, or a family from a novel, film or memoir.",
       "Draw a simple tree and note each person’s birthplace and citizenship(s), as far as you know or the story says.",
       "Mark where jus soli or jus sanguinis explains each citizenship. Keep it private."
     ], write:"Who… born where… citizenship(s)… which rule explains it…"}
    ],
    proof:"Notes on one country’s birth rule, with a source and date. If you like, a family or fictional citizenship map."
   },
   read:[
    {book:"imis", where:"Chapter 22 “Citizenship & Migration”", note:"Save it for when you finish Lesson 4: it adds the research debates about how citizenship rules shape migrants’ inclusion."}
   ]
  },
  /* ===================== LESSON 4 · Becoming a citizen later ===================== */
  {id:"e2u11-l7", title:"Becoming a citizen later: naturalization, dual citizenship and denizens", minutes:70,
   hook:{q:"Ana and Ravi have both lived legally in the same country for six years, with good jobs and the local language. Ana becomes a citizen; Ravi decides not to apply. What is the most likely reason?", options:["Ravi’s first country would take away his citizenship if he naturalized","Ravi has lived there too long to apply","Only people born in the country can apply","Citizenship is given by lottery"], answer:0, reveal:"**Probably his first country’s rules.** Some countries take away citizenship from people who become citizens elsewhere, and some new countries ask applicants to give up their first citizenship. Ravi may prefer to keep the citizenship he was born with and stay a permanent resident. This lesson explains how adults become citizens, why some hold two citizenships, and the position of long-term residents who never become citizens."},
   goals:[
     "Describe typical naturalization requirements, and check a simple residence rule with numbers",
     "Explain dual citizenship and why countries accept or restrict it",
     "Explain denizenship and the debate about voting rights for long-term residents"
   ],
   learn:[
    {h:"Naturalization: becoming a citizen later", body:[
      {lead:"Citizenship isn’t only given at birth. Adults can apply for it, like a long-term guest asking to become a member of the club."},
      "[[naturalisation|Naturalization]] is the process by which a person who was not a citizen at birth becomes one. Each country sets its own conditions. Typical ones are:",
      {list:[
        "**Lawful residence** for a set time. For example: three of the last five years in Canada, usually five years in Germany and Japan, and ten years in Switzerland.",
        "**Language** ability, often tested.",
        "**Knowledge** of the country’s history, laws or civic life, sometimes through a test.",
        "**Good character**, often meaning no serious criminal record.",
        "**Means of support**, in some countries.",
        "**Giving up another citizenship**, in countries that don’t accept dual citizenship."
      ]},
      "Requirements change with politics. Germany’s 2024 reform cut the usual residence period from eight years to five. It also added a fast route after three years for people with exceptional integration. The German parliament abolished that fast route in October 2025, and the five-year rule stayed.",
      "Many rules count **days of presence**, not only years. Time spent abroad may not count.",
      {h:"Your turn 1"},
      "An invented country requires **1,095 days** of presence during the last **1,825 days** (five years). Lucía arrived **1,460** days ago. Since then she has made three trips abroad, of **40**, **25** and **60** days. How many days of presence does she have, and does she qualify? The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `1460` and tap **Enter**. In A2 type `=40+25+60` and tap **Enter**. In A3 type `=A1-A2` and tap **Enter**. In A4 type `=A3-1095` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 1: counting days of presence (practice sheet)"}
    ]},
    {h:"Two paths after six years", body:[
      "**Answer to Your turn 1.** Days abroad: 40 + 25 + 60 = 125. Days of presence: 1,460 − 125 = **1,335**. She needs 1,095, so she **qualifies**, with 1,335 − 1,095 = **240** days to spare.",
      "Many countries also have easier routes for some groups: spouses of citizens, people with family roots in the country, and refugees. The 1951 Refugee Convention asks states to make naturalization easier for refugees (Article 34). Lesson 5 explains that Convention.",
      {ex:"Ana has lived lawfully in her new country for six years and works as a nurse.\nShe gathers proof of residence, passes a language test and a civics test, and pays a fee.\nA year later, she attends a citizenship ceremony.\nHer friend Ravi has lived there just as long. But his first country takes away citizenship from anyone who naturalizes elsewhere. He decides to stay a permanent resident instead.\nSame years, different choices, because of different laws.", label:"Worked example: two paths after six years"}
    ]},
    {h:"Dual citizenship", body:[
      "[[dual-citizenship|Dual citizenship]] (or dual nationality) means being a citizen of two countries at the same time. People get it at birth, when two countries’ rules overlap (Lesson 3). Or they get it later, when they naturalize without losing their first citizenship.",
      "For much of the 20th century, many states disliked it. They took citizenship away from people who naturalized elsewhere. Since then, the trend has turned. Data from the GLOBALCIT observatory, a research network, show that most countries now accept dual citizenship in at least some cases. Mexico has protected its citizens by birth from losing their nationality since 1998. The Philippines changed its law in 2003, Kenya in its 2010 constitution, and Germany in June 2024.",
      "Others restrict it. China’s nationality law doesn’t recognize dual nationality. Japan expects people who hold two nationalities from childhood to choose one by a set age. India doesn’t allow dual citizenship. Instead it offers many people of Indian origin an Overseas Citizenship of India status, which gives long-term visa rights but no vote.",
      {h:"Your turn 2"},
      "Read what two people say. In your notes, write the reason each one gives, and whether a government with that view would **accept** or **restrict** dual citizenship. The answer is at the start of the next part.",
      {ex:"Kofi: “My country lets me keep my first citizenship when I naturalize abroad. It keeps me close to my family, and I can invest back home.”\nMei: “My country asks me to choose. In its view, a citizen should have one loyalty, and there should be no doubt about who calls you for military service.”", label:"Your turn 2: two views"}
    ]},
    {h:"Why accept it, why restrict it", body:[
      "**Answer to Your turn 2.** Kofi’s country **accepts** dual citizenship. Its reason is to keep ties with emigrants and their money, skills and families. Mei’s country **restricts** it. Its reasons are a single loyalty and clear duties, such as military service.",
      "These are the two main families of reasons. **Countries of origin** often want to keep ties with their emigrants and [[diaspora|diasporas]]. **Destination countries** may want long-term residents to naturalize without losing their family ties. Governments that **restrict** it often see citizenship as one loyalty. They may also worry about conflicting duties, or about which state protects a person who is a citizen of both.",
      {tip:"“Overseas citizenship” statuses and long-term residence cards can sound like citizenship but usually aren’t. Check whether a status gives an unconditional right to live in the country and to vote."}
    ]},
    {h:"Between guest and citizen: denizenship", body:[
      "Many migrants live for decades in a country without becoming citizens. The Swedish political scientist Tomas Hammar, in *Democracy and the Nation State* (1990), called such long-term residents **denizens**. They are neither short-term guests nor full citizens. [[denizenship|Denizenship]] is that in-between status.",
      "Denizens usually have secure residence and many social rights: to work, to use public health care and schools, and to bring family. What they often lack is the vote in national elections and full protection from removal.",
      "Some countries give them the vote. Citizens of one EU country can vote in local elections in another EU country where they live. New Zealand lets permanent residents vote in national elections. Chile lets foreign residents vote after five years of residence.",
      "Political theorists still debate the question. Some argue that people who live, work and pay taxes in a place for many years should have a say in how it is governed. Others argue that the vote should come with citizenship, and that the better answer is to make naturalization easier.",
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes: should long-term residents who are not citizens vote in national elections? Check your text against this list:",
      {list:[
        "It uses the word **denizen** or **denizenship** correctly.",
        "It gives one argument for and one argument against, each with its reason.",
        "It gives one real example of non-citizens voting.",
        "If you give your own view, it is clearly marked as your view."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** Denizens are long-term residents with many rights but not full citizenship, a term from Tomas Hammar. Some argue they should vote, because they live, work and pay taxes in the country and are affected by its laws. Others argue the vote should come with citizenship, so the better path is easier naturalization. Some countries already let residents vote: New Zealand lets permanent residents vote in national elections. In my view, … (your own view, if you give one)."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Citizenship rules are the same everywhere.","Each state writes its own. Residence periods, tests and dual-citizenship rules vary widely."],["A permanent resident is the same as a citizen.","Residents often lack the national vote and full protection from removal."],["Dual citizenship is illegal everywhere.","Most countries now accept it in some cases, though some still restrict it."],["Only citizens can ever vote.","Some countries let residents vote in local or even national elections."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["naturalisation","dual-citizenship","denizenship"]}
    ]}
   ],
   try:[
    {id:"e2u11-l2-x3", after:1, type:"number", q:"An invented country requires 1,825 days of lawful residence for naturalization, but days spent on a student permit count as half. Priya spent 730 days on a student permit, then 1,095 days on a work permit. How many **more** days of lawful residence does she need?", answer:365, tol:0, unit:"days", why:"Student days count half: 730 ÷ 2 = 365. Work days count in full: 1,095. Total counted = 365 + 1,095 = 1,460. Needed: 1,825 − 1,460 = **365 more days**.", wrongs:[
      {v:0, why:"That counts the student days in full (730 + 1,095 = 1,825). The rule says student days count as half."},
      {v:730, why:"That ignores the student days altogether (1,825 − 1,095). They count, but only at half value."},
      {v:1460, why:"That is the number of days that count so far, not the number still needed."}
    ], hint2:"First halve the student days, then add the work days, then subtract from 1,825."},
    {id:"e2u11-l2-x1", after:1, type:"sort", q:"Which rule gives each child (or adult) citizenship in these invented cases?", buckets:["Jus soli","Jus sanguinis","Naturalization"], items:[
      {t:"Lucía is born to visiting parents in a country that makes every child born there a citizen.", b:0, why:"Birth on the territory alone is the test: right of the soil."},
      {t:"Kenji is born abroad. His mother’s country passes citizenship to her children wherever they are born.", b:1, why:"Citizenship comes from a parent, whatever the birthplace: right of blood."},
      {t:"Aigerim becomes a citizen after eight years of lawful residence and a language test.", b:2, why:"Gaining citizenship as an adult through an application is naturalization."},
      {t:"Tomás is born abroad and registered as a citizen through his father.", b:1, why:"Descent from a citizen parent: jus sanguinis (some countries limit how many generations this can pass)."},
      {t:"Ana is a citizen from birth because she was born there. Her parents are not citizens.", b:0, why:"Birthplace is the deciding fact: jus soli."},
      {t:"Fatima, a refugee, applies for citizenship by a shorter route after some years there.", b:2, why:"An application route for adults, even an easier one, is naturalization."}
    ]},
    {id:"e2u11-l2-x5", after:3, type:"mcq", q:"Which statement about dual citizenship is accurate?", options:[
      {t:"Most countries accept it in some cases, but some, like China, don’t.", ok:true, why:"Right. The long-term trend has been toward acceptance, with important exceptions."},
      {t:"It is banned by international law.", why:"No treaty bans it. Each state decides whether to accept it."},
      {t:"Every country has always allowed it.", why:"For much of the 20th century, many states took citizenship away from people who naturalized in another country."},
      {t:"India’s Overseas Citizenship is full dual citizenship with the right to vote.", why:"It gives long-term visa rights, not citizenship or the vote. India does not allow dual citizenship."}
    ]},
    {id:"e2u11-l2-x4", after:4, type:"match", q:"Match each term to the situation that shows it.", pairs:[
      ["Dual citizenship","Javier holds the passports of two countries and may live in both without conditions","Citizenship of two states at once."],
      ["Denizenship","Mei has lived in her country for 20 years with permanent residence but cannot vote in national elections","A long-term resident with many rights but not full citizenship (Hammar’s term)."],
      ["Statelessness","Ravi is not considered a national by any state under its law","The definition of a stateless person used in UN law."],
      ["Naturalization","Thandiwe passes a language test and becomes a citizen of her new country","Gaining citizenship after birth through an application."]
    ]},
    {id:"e2u11-l2-x6", after:4, type:"spot", q:"Sione wrote these notes on Lessons 3 and 4. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Jus soli means citizenship by birthplace.", flag:false, why:"Accurate: “right of the soil”."},
      " ",
      {t:"Most countries in the Americas use it with few conditions.", flag:false, why:"Accurate, with narrow exceptions such as diplomats’ children."},
      " ",
      {t:"The United Kingdom still gives citizenship to every child born there.", flag:true, why:"Inaccurate. Since 1983 a child born in the UK is British only if a parent is British or settled there."},
      " ",
      {t:"Each state decides who its nationals are, within limits of international law.", flag:false, why:"Accurate. This is a principle of the 1930 Hague Convention, limited by rules such as the right to a nationality."},
      " ",
      {t:"Permanent residents always have the same rights as citizens.", flag:true, why:"Inaccurate. Residents usually can’t vote in national elections and can, in some cases, be removed."}
    ]},
    {id:"e2u11-l2-x7", after:4, type:"mcq", q:"Nour has lived and paid taxes in a country for 25 years as a permanent resident but cannot vote there. A friend says this is unfair; another says voting should come with citizenship. What concept frames this debate?", options:[
      {t:"Denizenship: the in-between status of long-term residents", ok:true, why:"Right. The debate is about what rights this status should carry. Hammar’s idea names exactly this gap. Both positions are argued by political theorists; the concept helps you describe the debate without settling it."},
      {t:"Jus sanguinis", why:"That is how citizenship passes from parents, not the status of long-term residents."},
      {t:"Dual citizenship, the status of people who hold two passports", why:"That is holding two citizenships at once. Nour holds none in this country; the debate is about her rights as a resident."},
      {t:"Naturalization", why:"That is the route to becoming a citizen. The debate is about the rights of residents who haven’t become citizens."}
    ]}
   ],
   apply:{
    intro:"Compare real citizenship rules from official sources. You can stop after either task and come back later.",
    tasks:[
     {t:"Compare two naturalization routes", how:[
       "Pick two countries from different regions.",
       "Open each government’s official citizenship page, or GLOBALCIT (globalcit.eu). Note the years of residence needed, any language or civics test, and whether dual citizenship is allowed.",
       "Write one sentence on the difference that surprised you most, with the date of each page."
     ], write:"Country 1: residence… tests… dual citizenship… Country 2: … What surprised me… Dates…"},
     {t:"Find who may vote", how:[
       "Choose one country.",
       "On its election authority’s official website, find who may vote in national elections and in local elections.",
       "Note whether any non-citizens may vote, and which ones."
     ], write:"Country… National elections: who votes… Local elections: who votes… Non-citizens included?…"}
    ],
    proof:"A dated comparison of two naturalization routes, and one country’s voting rules for citizens and residents."
   },
   read:[
    {book:"imis", where:"Chapter 22 “Citizenship & Migration”", note:"Save it for when you finish this lesson: it adds the research debates about how citizenship rules shape migrants’ inclusion."},
    {book:"imis", where:"Chapter 13 “Migration and the Nation”", note:"Optional: why ideas of the nation shape who is counted as belonging."}
   ]
  },
  /* ===================== LESSON 5 · Who is a refugee ===================== */
  {id:"e2u11-l3", title:"Who is a refugee: the 1951 Convention and wider definitions", minutes:70,
   hook:{q:"When the Refugee Convention was adopted in 1951, which refugees could it cover?", options:["Anyone in the world fleeing persecution, at any time","Only people uprooted by events before 1951","Only refugees living in UN camps","Only people fleeing one named country"], answer:1, reveal:"**Only people displaced by events before 1951, and states could choose to limit it to Europe.** The Convention was written for the millions uprooted by the Second World War. As new refugee situations arose in Africa, Asia and elsewhere, those limits made less and less sense, and the 1967 Protocol removed them. This lesson applies the refugee definition to cases and shows how Africa, Latin America and Europe built their own rules on top."},
   goals:[
     "Explain why the refugee regime was created and how the 1967 Protocol changed the 1951 Convention",
     "Apply the five parts of the refugee definition to cases",
     "Compare the wider definitions of the OAU Convention (1969) and the Cartagena Declaration (1984)",
     "Describe in outline the EU’s shared asylum rules, including the Pact that applies from June 2026"
   ],
   learn:[
    {h:"Why a refugee regime?", body:[
      {lead:"Imagine a fire in one house on a street. The family runs out with nothing. Their own house can’t shelter them, so someone else has to. The questions are who, on what terms, and for how long. The refugee regime is the world’s set of answers."},
      "After the First World War, revolutions and collapsing empires left millions of people outside their countries without protection. The League of Nations appointed Fridtjof Nansen as High Commissioner for Refugees in 1921 (his passport for refugees is in Lesson 2). After the Second World War, tens of millions more were displaced in Europe and Asia.",
      "In December 1950 the UN General Assembly created the **UN High Commissioner for Refugees** (UNHCR), which began work on January 1, 1951. On July 28, 1951, a conference in Geneva adopted the **Convention relating to the Status of Refugees**, usually called the 1951 [[refugee-convention|Refugee Convention]]. It came into force in 1954.",
      "The Convention had two limits. It covered only people who became refugees because of events before January 1, 1951. And each state could choose to apply it only to events in Europe. The **1967 Protocol** removed both limits for the states that joined it. Today the two treaties are read together.",
      "As of November 2026, the UN Treaty Collection lists 146 states parties to the Convention and 147 to the Protocol. In all, 149 states are party to one or both. Several countries that host many refugees are not parties, including Bangladesh, India, Jordan, Lebanon, Malaysia, Pakistan and Thailand. They work with UNHCR through other arrangements. Türkiye is a party, but it keeps the old limit to events in Europe. So most refugees there are protected under its national law instead."
    ]},
    {h:"The definition in five parts", body:[
      "Here is the legal definition again in full (you may have met it in Unit 24). Article 1A(2) defines a [[refugee]] as a person who, “owing to well-founded fear of being persecuted for reasons of race, religion, nationality, membership of a particular social group or political opinion, is outside the country of his nationality and is unable or, owing to such fear, is unwilling to avail himself of the protection of that country.” It reads as one long sentence, but it has five tests. A person must meet **all** of them.",
      {fig:'<svg viewBox="0 0 340 440"><rect class="d-lup" x="8" y="8" width="324" height="60" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">1. Outside their country</text><text class="s" x="170" y="52" text-anchor="middle">of nationality (or former home, if stateless)</text><text class="s" x="170" y="84" text-anchor="middle">and</text><rect class="d-lup" x="8" y="92" width="324" height="60" rx="8" stroke-width="2"/><text x="170" y="116" text-anchor="middle">2. A well-founded fear</text><text class="s" x="170" y="136" text-anchor="middle">real fear, supported by the facts</text><text class="s" x="170" y="168" text-anchor="middle">and</text><rect class="d-lup" x="8" y="176" width="324" height="60" rx="8" stroke-width="2"/><text x="170" y="200" text-anchor="middle">3. Of being persecuted</text><text class="s" x="170" y="220" text-anchor="middle">serious harm, by the state or others</text><text class="s" x="170" y="252" text-anchor="middle">and</text><rect class="d-gold" x="8" y="260" width="324" height="76" rx="8" stroke-width="2"/><text x="170" y="284" text-anchor="middle">4. For one of five reasons</text><text class="s" x="170" y="304" text-anchor="middle">race · religion · nationality ·</text><text class="s" x="170" y="322" text-anchor="middle">particular social group · political opinion</text><text class="s" x="170" y="352" text-anchor="middle">and</text><rect class="d-sage" x="8" y="360" width="324" height="72" rx="8" stroke-width="2"/><text x="170" y="384" text-anchor="middle">5. No protection at home</text><text class="s" x="170" y="404" text-anchor="middle">unable or, because of the fear,</text><text class="s" x="170" y="422" text-anchor="middle">unwilling to use it</text></svg>', alt:"Five boxes stacked down the page, joined by the word and. 1: outside their country of nationality, or former home if stateless. 2: a well-founded fear, meaning real fear supported by the facts. 3: of being persecuted, meaning serious harm, by the state or others. 4: for one of five reasons: race, religion, nationality, particular social group and political opinion. 5: no protection at home: the person is unable to use it or, because of the fear, unwilling.", cap:"The 1951 refugee definition as five tests. All five must be met."},
      "Persecution is not defined in the Convention. It is usually read as serious harm, such as threats to life or freedom. It can come from the state, or from others such as armed groups when the state can’t or won’t protect. “Particular social group” has been read in many countries to include, for example, groups defined by sexual orientation.",
      "Refugee status is **declaratory**. A person is a refugee as soon as they meet the definition. When a state recognizes them, it confirms this fact; it doesn’t create it. This matters for the Convention’s most important rule, **non-refoulement**: no sending a refugee back to danger. Lesson 6 is about that rule.",
      {ex:"Sara, a journalist, writes about corruption. Police threaten to jail her. She crosses into a neighboring state.\n1. Outside her country? Yes.\n2. Well-founded fear? Yes: the threats are real and match reports on her country.\n3. Persecution? Yes: jail for her work is serious harm.\n4. A Convention reason? Yes: political opinion.\n5. Protection at home? No: the police are the threat.\nAll five tests are met.", label:"Worked example: the five tests, one by one"},
      {h:"Your turn 1"},
      "Apply the five tests to these two invented cases in your notes. For each, say whether all five are met, and if not, which test fails. The answers are at the start of the next part.",
      {ol:[
        "Daniel leaves his country because a drought destroyed his farm. Nobody threatens him.",
        "Leila belongs to a religious minority. Armed men attack her community and the police refuse to help. She crosses into a neighboring state."
      ]}
    ]},
    {h:"What the 1951 definition leaves out", body:[
      "**Answer to Your turn 1.** (1) Daniel: test 3 fails, because nobody persecutes him, and test 4 fails, because there is no Convention reason. He may need help, but he is not a refugee under the 1951 definition. (2) Leila: all five tests are met. Persecution comes from non-state actors, and the state won’t protect her. The reason is religion.",
      "The 1951 definition is narrow on purpose. Several groups of people in danger fall outside it:",
      {list:[
        "**People still inside their own country.** People forced from their homes who haven’t crossed a border are [[internally-displaced-person|internally displaced persons]] ({{refugees-and-displacement}}). They need protection, but they aren’t refugees in law.",
        "**People fleeing general violence.** Someone fleeing a war that hits everyone may not be targeted for one of the five reasons.",
        "**People fleeing disasters or climate change.** No refugee treaty lists these as reasons.",
        "**People moving for work.** If nobody threatens them, they are migrants, not refugees."
      ]},
      "Some of these people are protected in other ways, as Lesson 7 shows. And two regions chose a wider definition."
    ]},
    {h:"Wider definitions: Africa and Latin America", body:[
      "The **OAU Convention Governing the Specific Aspects of Refugee Problems in Africa** was adopted in Addis Ababa on September 10, 1969, and came into force in 1974 ([[oau-refugee-convention|OAU Refugee Convention]]). It keeps the 1951 definition. In Article I(2), it adds people who flee because of “external aggression, occupation, foreign domination or events seriously disturbing public order”. It also bans rejection at the frontier, and it says return home must be voluntary.",
      "The **Cartagena Declaration on Refugees** (November 22, 1984) came from a meeting of government officials and experts on Central America ([[cartagena-declaration|Cartagena Declaration]]). It recommends also treating as refugees people whose lives, safety or freedom are threatened by “generalized violence, foreign aggression, internal conflicts, massive violation of human rights or other circumstances which have seriously disturbed public order.” It is a declaration, not a treaty. But many Latin American countries have written its definition into their national laws.",
      "Asia and the Middle East have no regional refugee treaty in force. Cooperation there runs through other channels, such as the Bali Process on people smuggling and trafficking (founded 2002), and national arrangements with UNHCR.",
      {h:"Your turn 2"},
      "Here are the two lists of extra grounds again, side by side:",
      {list:[
        "**OAU (1969):** “external aggression, occupation, foreign domination or events seriously disturbing public order”",
        "**Cartagena (1984):** “generalized violence, foreign aggression, internal conflicts, massive violation of human rights or other circumstances which have seriously disturbed public order”"
      ]},
      "Compare the two lists. In your notes, make two columns: **OAU** and **Cartagena**. Write one ground that appears in the OAU text but not in Cartagena, and two that appear in Cartagena but not in the OAU text. Then write one ground they share. The answer is at the start of the next part."
    ]},
    {h:"Europe: shared rules for asylum", body:[
      "**Answer to Your turn 2.** Only in the OAU text: **occupation** and **foreign domination**. Only in Cartagena: **generalized violence**, **internal conflicts** and **massive violation of human rights**. Both: aggression from outside (“external aggression”, “foreign aggression”) and serious disturbance of public order.",
      "EU countries apply the 1951 Convention through a shared body of law, the **Common European Asylum System**. It sets common standards for who qualifies, how claims are examined and how applicants are received. It also decides which EU country is responsible for each claim. For years this was done under the **Dublin** rules. In practice, these often made the country of first entry responsible.",
      "In May 2024 the EU adopted the **Pact on Migration and Asylum**, a package of new laws. It started to apply on **June 12, 2026**. In outline, it adds checks (screening) of people who arrive irregularly and faster border procedures for some applicants. It adds a larger fingerprint and face database (Eurodac) and new rules on which state is responsible, replacing Dublin. And it adds a permanent “solidarity” system: other member states help a country under pressure by taking people, paying or giving support.",
      "**Supporters** argue the Pact makes the system faster, fairer between member states and better able to manage arrivals. **Critics**, including many refugee-rights groups, argue that fast border procedures risk weaker safeguards and more detention. How it works in practice is still becoming clear. Check the European Commission and the EU Agency for Asylum for current information.",
      {h:"Your turn 3"},
      "The UN has 193 member states. As of November 2026, 149 states are party to the Convention, the Protocol or both. One of them, the Holy See, is not a UN member, so 148 UN members are parties. What percentage of UN members is that? Round to one decimal place. The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `148` and tap **Enter**. In A2 type `193` and tap **Enter**. In A3 type `=A1/A2*100` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 3: share of UN members that are parties (practice sheet)"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3.** 148 ÷ 193 × 100 = 76.68…, so about **76.7%**. More than three in four UN members are parties. But the other 45 include several of the countries that host the most refugees."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Anyone fleeing hardship is a refugee in law.","The 1951 definition needs persecution for one of five reasons. Regional definitions are wider."],["You only become a refugee when a government recognizes you.","Recognition is declaratory: it confirms refugee status that already exists."],["Every country has joined the Convention.","149 states are party to the Convention, the Protocol or both (November 2026); several large host countries are not."],["The Cartagena Declaration is a binding treaty.","It is a declaration, but many states wrote its definition into national law."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["refugee-convention","oau-refugee-convention","cartagena-declaration"]}
    ]}
   ],
   try:[
    {id:"e2u11-l3-x10", after:0, type:"mcq", q:"Türkiye is party to the 1951 Convention but keeps its old limit to events in Europe. A refugee from outside Europe arrives there. What follows?", options:[
      {t:"She is usually protected under Türkiye’s national law, not under the Convention.", ok:true, why:"Right. Because of the geographic limit, most non-European refugees in Türkiye receive protection under its national law, such as temporary protection."},
      {t:"She has no protection of any kind.", why:"Türkiye protects most non-European refugees under its national law."},
      {t:"The limit was removed for every state in 1951.", why:"The 1967 Protocol removed the limits, but a state that already used the Europe-only option could keep it, as Türkiye did."},
      {t:"She must go back to the country she fled.", why:"Nothing in the case says this, and returning a refugee to persecution is forbidden."}
    ]},
    {id:"e2u11-l3-x9", after:1, type:"mcq", q:"Tomás meets all five tests of the refugee definition, but no state has examined his claim yet. Is he a refugee?", options:[
      {t:"Yes: status is declaratory, so recognition will confirm what is already true.", ok:true, why:"Right. A person is a refugee as soon as they meet the definition. Recognition declares that fact; it doesn’t create it."},
      {t:"No: only recognition by a government makes someone a refugee.", why:"That is the common mistake the lesson warns about. Recognition confirms status; it doesn’t create it."},
      {t:"Only after UNHCR gives him a card.", why:"A card is a document that records status. It is not what makes someone a refugee."},
      {t:"Only if he entered with a visa.", why:"A visa is not one of the five tests. Many refugees can’t get one before they flee."}
    ]},
    {id:"e2u11-l3-x3", after:1, type:"spot", q:"Tap each part of this paraphrase that is **not** part of the 1951 refugee definition.", ask:"not part of the definition", parts:[
      "A refugee is a person who ",
      {t:"is outside their country of nationality,", flag:false, why:"This is test 1 of the definition."},
      " ",
      {t:"has a well-founded fear of being persecuted", flag:false, why:"Tests 2 and 3: a real, well-founded fear of persecution."},
      " ",
      {t:"for one of the five reasons in the Convention,", flag:false, why:"Test 4: race, religion, nationality, particular social group or political opinion."},
      " ",
      {t:"has arrived with a valid visa,", flag:true, why:"Not in the definition. Many refugees can’t get visas before they flee."},
      " ",
      {t:"and cannot or, because of that fear, will not use their own country’s protection,", flag:false, why:"Test 5: no protection at home."},
      " ",
      {t:"and has been officially recognized by a government.", flag:true, why:"Not part of the definition. Recognition is declaratory: it confirms status the person already has."}
    ]},
    {id:"e2u11-l3-x2", after:3, type:"sort", q:"Use only what each case says. Does the person meet the 1951 definition, a wider regional one, or neither?", buckets:["Meets the 1951 definition","Wider regional definition","Neither (as described)"], items:[
      {t:"A journalist flees abroad after police threaten to jail her for her reporting.", b:0, why:"Outside her country, with a well-founded fear of persecution for political opinion, and her own state is the persecutor. All five tests are met."},
      {t:"A family flees across a border from fighting in their town. Nobody targets them for any of the five reasons.", b:1, why:"Generalized violence with no Convention reason fits the OAU or Cartagena wording (“events seriously disturbing public order”, “generalized violence”). It does not fit the 1951 test as described."},
      {t:"A man flees his village to the capital of his own country because of armed attacks.", b:2, why:"He hasn’t crossed a border, so he is an internally displaced person. He needs protection, but refugee definitions require being outside the country."},
      {t:"A woman flees abroad after attacks on her religious minority. The police refuse to help.", b:0, why:"Persecution for religion by non-state actors, where the state won’t protect: the 1951 definition covers this."},
      {t:"A worker moves abroad for a better-paid job; nobody threatens him at home.", b:2, why:"No fear of persecution or of serious danger: he is a labor migrant, not a refugee."},
      {t:"A gay man flees abroad after being threatened with prison because of his sexuality.", b:0, why:"Many countries treat sexual orientation as a “particular social group”. Prison for who he is counts as persecution."}
    ]},
    {id:"e2u11-l3-x5", after:4, type:"match", q:"Match each instrument to its distinctive feature.", pairs:[
      ["1951 Convention","The core refugee definition and the non-refoulement rule","The foundation of the regime."],
      ["1967 Protocol","Removed the 1951 date limit and the option to cover only Europe","It made the Convention worldwide in scope."],
      ["OAU Convention (1969)","Added people who flee external aggression, occupation or serious public disorder. Banned rejection at the frontier","A binding regional treaty with a wider definition."],
      ["Cartagena Declaration (1984)","A non-binding text that many Latin American states wrote into national law","It recommends adding generalized violence and massive human rights violations."],
      ["EU Pact on Migration and Asylum","Screening and border procedures, applying from June 2026","The EU’s 2024 reform of its asylum system."]
    ]},
    {id:"e2u11-l3-x1", after:4, type:"order", q:"Put these steps in the building of the refugee regime in time order, earliest first.", items:[
      {t:"The League of Nations creates the Nansen passport", why:"1922, a year after Nansen became High Commissioner for Refugees."},
      {t:"The 1951 Refugee Convention is adopted in Geneva", why:"July 28, 1951, months after UNHCR began work."},
      {t:"The Protocol removes the Convention’s date and geographic limits", why:"1967."},
      {t:"The OAU adopts its regional refugee convention", why:"September 10, 1969, in force 1974."},
      {t:"The Cartagena Declaration recommends a wider definition in Latin America", why:"November 22, 1984."},
      {t:"The EU Pact on Migration and Asylum starts to apply", why:"June 12, 2026, after adoption in May 2024."}
    ]}
   ],
   apply:{
    intro:"Read the primary texts. All are free online from UN, UNHCR or African Union sources. You can stop after either task and come back later.",
    tasks:[
     {t:"Read Article 1 of the 1951 Convention", how:[
       "Find the Convention text in UNHCR’s booklet “Convention and Protocol relating to the Status of Refugees”, or in the UN Digital Library.",
       "Read Article 1A(2) and mark the five tests.",
       "Write each test in your own words."
     ], write:"Test 1… Test 2… Test 3… Test 4… Test 5…"},
     {t:"Check the status list", how:[
       "Search the UN Treaty Collection for “Convention relating to the Status of Refugees” and open its status page.",
       "Find whether a country you know is a party, and the date it joined.",
       "Note the date of your visit, because the list can change."
     ], write:"Country… Party or not… Date joined… Date I checked…"}
    ],
    proof:"The five tests in your own words, and one country’s status, with dates."
   },
   read:[
    {book:"imis", where:"Chapter 9 “Humanitarian Migration”", note:"Save it for when you finish this lesson: it covers refugee and humanitarian migration from a research view, including debates about categories."}
   ]
  },
  /* ===================== LESSON 6 · Non-refoulement ===================== */
  {id:"e2u11-l8", title:"Non-refoulement: no return to danger", minutes:70,
   hook:{q:"A woman reaches a border and says she fears persecution at home. Before anyone has heard her claim, may the state send her straight back?", options:["Yes: protection only starts once she is recognized as a refugee","No: she is protected from being returned while her claim is decided","Yes, if she has no visa","Only the UN can decide"], answer:1, reveal:"**No.** The rule called **non-refoulement** forbids sending a refugee back to danger “in any manner whatsoever”. Because refugee status is declaratory, the rule protects people whose claims haven’t been decided yet. It applies at the border, not only inside the country. This lesson explains the rule, its exceptions, and how human rights law makes it stronger."},
   goals:[
     "State what Article 33 of the 1951 Convention forbids",
     "Explain four features of the rule: before recognition, any manner, wherever a state has control, and no penalty for irregular entry",
     "Explain the exceptions, and how human rights law adds protection with no exceptions",
     "Apply three questions to hard cases such as sending people to a third country"
   ],
   learn:[
    {h:"The rule in Article 33", body:[
      {lead:"Think of a lifeguard who pulls a swimmer from a strong current. The lifeguard doesn’t have to take the swimmer home. But the lifeguard must not throw the swimmer back into the current. Non-refoulement works in a similar way."},
      "Article 33(1) of the 1951 Convention says: “No Contracting State shall expel or return (‘refouler’) a refugee in any manner whatsoever to the frontiers of territories where his life or freedom would be threatened” for one of the five reasons. This is [[non-refoulement]]. The word comes from the French *refouler*, to push back.",
      "The rule doesn’t force a state to give asylum or citizenship. It forbids one thing: sending a person into danger. In practice, though, a person who can’t be sent back must be allowed to stay safely while their case is decided.",
      "UNHCR and many lawyers call non-refoulement the **cornerstone** of refugee protection. A cornerstone is the stone a building rests on. Without this rule, the other rights in the Convention would mean little, because a refugee could simply be sent back to danger.",
      {key:"Whatever a state decides about admitting someone, it must not send them back to persecution."},
      {ex:"Country R refuses Amir a work visa: allowed. R may decide who works there.\nAmir then asks for asylum, saying he fears prison and torture at home. R puts him on the next flight home without hearing him: not allowed. R must first look at his claim.", label:"Worked example: refusing a visa is not the same as returning someone to danger"}
    ]},
    {h:"Four features of the rule", body:[
      "Four features make the rule strong:",
      {ol:[
        "**It applies before recognition.** A refugee is a refugee before being recognized (Lesson 5), so people waiting for a decision are protected.",
        "**It covers return “in any manner whatsoever”.** That includes rejection at the border, and handing someone to a third country that would send them on to danger. This second case is called **chain refoulement**.",
        "**It applies wherever a state has control**, including at sea. In *Hirsi Jamaa v. Italy* (2012), the European Court of Human Rights found that Italy broke human rights law by returning people it intercepted at sea to Libya.",
        "**No penalty for irregular entry.** Article 31 says refugees who come directly from danger and report to the authorities without delay should not be punished for entering without permission. Many refugees can’t get a visa before they flee."
      ]},
      {h:"Your turn 1"},
      "In your notes, write **refoulement** (forbidden) or **not refoulement** for each invented action, with the feature that decides it. The answers are at the start of the next part.",
      {ol:[
        "A coastguard tows a boat of people who say they fear persecution back to the country they fled.",
        "A state hands an asylum seeker to a neighbor that is known to send such people straight home to danger.",
        "A state refuses a tourist visa to a businessman who faces no danger at home.",
        "A man at a land crossing says he fears persecution at home. A border guard turns him away, saying “You can only ask for asylum once you’re inside.”"
      ]}
    ]},
    {h:"Exceptions, and stricter rules in human rights law", body:[
      "**Answer to Your turn 1.** (1) Refoulement: the rule applies at sea, wherever a state has control. (2) Refoulement: this is chain refoulement. (3) Not refoulement: refusing a visa doesn’t send anyone into danger. (4) Refoulement: rejection at the border is covered by “in any manner whatsoever”.",
      "Article 33(2) allows a narrow exception. It covers a refugee who is a danger to the security of the country. It also covers a refugee who has been convicted of a particularly serious crime and is a danger to the community. Courts read these exceptions narrowly.",
      "Human rights law adds protection with **no exceptions**. Article 3 of the UN Convention against Torture bans returning anyone to a real risk of torture. The UN Human Rights Committee reads the International Covenant on Civil and Political Rights in a similar way. The European Court of Human Rights does the same with the European Convention (*Soering v. UK*, 1989; *Chahal v. UK*, 1996).",
      "So human rights law protects **everyone**, including people who are not refugees, from return to torture. That is why a refusal of refugee status doesn’t, on its own, make a return lawful.",
      {h:"Your turn 2"},
      "In your notes, say which rule protects each invented person, and whether any exception could allow return. The answer is at the start of the next part.",
      {ol:[
        "Mina is a recognized refugee. She was convicted of a very serious crime and is judged a danger to the community. At home she faces a real risk of torture.",
        "Paolo’s asylum claim was refused because his danger isn’t linked to a Convention reason. At home he faces a real risk of torture."
      ]}
    ]},
    {h:"Customary law: does the rule bind everyone?", body:[
      "**Answer to Your turn 2.** (1) Article 33(2) might allow Mina’s return under refugee law. But the Convention against Torture bans return to a real risk of torture with no exceptions, so she can’t be sent back to torture. (2) Paolo isn’t a refugee, but the same ban on return to torture protects him.",
      "What about the states that haven’t joined the 1951 Convention? UNHCR and many legal scholars say non-refoulement is part of [[customary-international-law|customary international law]]. Customary law is made by the general practice of states that they accept as law. It binds all states, whether or not they signed a treaty.",
      "Some writers go further. They argue that the ban on return to torture is a [[jus-cogens|peremptory norm]], a rule no state may set aside. Others are more cautious. Either way, most of the 45 UN members outside the Convention have joined human rights treaties that ban return to torture.",
      {tip:"When you read “this country isn’t bound because it never signed”, check two things: whether it signed a human rights treaty such as the Convention against Torture, and what experts say about customary law."}
    ]},
    {h:"Hard cases: third countries and the sea", body:[
      "Many current debates are about **safe third country** rules: sending asylum seekers to another country said to be safe for them, which then handles their claim. The legal test is whether that person faces a real risk of serious harm, or of being sent on to danger. The test is applied to each person, and the person should be able to challenge the decision.",
      "Courts have set limits. In November 2023 the UK Supreme Court held that the UK’s plan to send asylum seekers to Rwanda was unlawful **on the evidence then before it**. It found a real risk that Rwanda would send some people on to danger. Supporters of such plans argued that safeguards could fix this. Assessments like this change as facts change, so decisions are tied to the evidence at a given time.",
      "Three questions help you keep a hard case clear:",
      {ol:[
        "Does the person face a real risk of serious harm if returned?",
        "Is the third country safe for them, including from being sent on?",
        "Does the state have control over them at that moment: on a ship, at a fence, at an airport?"
      ]},
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes about this invented case. Country P intercepts a boat at sea and plans to send everyone on board to Country T, which has agreed to take them. Reports say T sometimes deports people to their home countries without hearing their claims. Check your text against this list:",
      {list:[
        "It applies all three questions.",
        "It names the risk of chain refoulement.",
        "It says what P would need to check before acting.",
        "It describes, rather than accuses: no words like “evil” or “obviously”."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The first question is whether the people on board face a real risk of serious harm at home; some may. The second is whether T is safe for them, and the reports suggest a risk of chain refoulement, because T may send people home without hearing them. The third is control: P intercepted the boat, so P has control and the rule applies at sea. Before acting, P would need to check each person’s situation and whether T will examine their claims fairly."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Non-refoulement only applies once you are inside the country.","It applies at the border and wherever a state has control, including at sea."],["Non-refoulement means a state must give asylum.","It forbids return to danger; it doesn’t require a particular status."],["Entering without a visa removes protection.","Article 31 protects many refugees from punishment for irregular entry."],["A refused asylum seeker can always be sent home.","Human rights law still bans return to a real risk of torture."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["non-refoulement"]}
    ]}
   ],
   try:[
    {id:"e2u11-l3-x4", after:1, type:"mcq", q:"A coastguard intercepts a boat in international waters and plans to hand everyone on board to a country where some say they face persecution, without examining their claims. Which rule is most directly at stake?", options:[
      {t:"Non-refoulement, which applies wherever a state has control, even at sea", ok:true, why:"Right. Return “in any manner whatsoever” is banned, and the European Court of Human Rights applied this to interceptions at sea in Hirsi Jamaa v. Italy (2012)."},
      {t:"Jus soli", why:"That is a citizenship rule about birthplace."},
      {t:"The ban on punishing refugees for irregular entry (Article 31)", why:"Article 31 is about penalties for entering without permission. This case is about sending people back to danger."},
      {t:"There is no rule, because the boat is outside the state’s territory and waters.", why:"Non-refoulement follows state control, not only territory."}
    ]},
    {id:"e2u11-l8-x1", after:1, type:"mcq", q:"Leila fled persecution, crossed a border without a visa and went straight to the police to ask for asylum. Under Article 31, what follows?", options:[
      {t:"She shouldn’t be punished for entering without permission.", ok:true, why:"Right. Article 31 protects refugees who come directly from danger and report to the authorities without delay."},
      {t:"She must be jailed first, then her claim is heard.", why:"Article 31 is there to stop penalties for irregular entry in cases like hers."},
      {t:"She loses the right to ask for asylum.", why:"Entering without a visa doesn’t remove the right to seek asylum."},
      {t:"She automatically becomes a citizen.", why:"Article 31 is about penalties, not citizenship."}
    ]},
    {id:"e2u11-l3-x8", after:2, type:"explain", q:"Explain why non-refoulement is called the cornerstone of refugee protection. Explain why it protects people even before their claim is decided.", size:"3–5 sentences", model:"Non-refoulement, in Article 33(1) of the 1951 Convention, says a state must not expel or return a refugee ‘in any manner whatsoever’ to territories where their life or freedom would be threatened. Without it, the other rights would mean little, because a person could be sent back to danger. It protects people while their claim is being decided. This is because refugee status is declaratory. A person is a refugee as soon as they meet the definition, and recognition only confirms it. It also covers rejection at the border. It applies wherever a state exercises control, including at sea.", points:["States what non-refoulement forbids", "Explains why other protections depend on it", "Explains that status is declaratory, so it applies before recognition", "Mentions its reach, such as rejection at the border or control at sea"]},
    {id:"e2u11-l3-x7", after:3, type:"mcq", q:"A country is not party to the 1951 Convention. Can it lawfully send a person back to a place where they face a real risk of torture?", options:[
      {t:"No: human rights law and customary law also ban such returns.", ok:true, why:"Right. The Convention against Torture bans such returns without exception for its parties, and many experts treat non-refoulement as customary international law binding all states. Protection from return to torture comes from human rights law as well as refugee law, and customary law binds states that haven’t signed a treaty."},
      {t:"Yes, because the 1951 Refugee Convention doesn’t apply to that country.", why:"Refugee law is not the only source. Human rights treaties and customary law also forbid such returns."},
      {t:"Yes, if the person entered without a visa.", why:"The ban on returning people to torture has no exceptions for irregular entry."},
      {t:"Only if the UN Security Council approves.", why:"No Security Council approval is involved; the rule binds states directly."}
    ]},
    {id:"e2u11-l8-x2", after:4, type:"spot", q:"A student wrote this summary. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"Non-refoulement forbids sending a refugee back to persecution.", flag:false, why:"Accurate: that is Article 33(1)."},
      " ",
      {t:"It only protects people who have already been recognized as refugees.", flag:true, why:"Inaccurate. Status is declaratory, so people waiting for a decision are protected too."},
      " ",
      {t:"Handing someone to a third country that will send them on to danger can also break the rule.", flag:false, why:"Accurate: this is chain refoulement."},
      " ",
      {t:"The Convention against Torture allows return to torture for people convicted of serious crimes.", flag:true, why:"Inaccurate. The ban on return to torture has no exceptions. Only refugee law’s Article 33(2) has exceptions."},
      " ",
      {t:"Courts decide safe third country cases on the evidence at the time.", flag:false, why:"Accurate. The UK Supreme Court’s 2023 Rwanda judgment was based on the evidence then before it."}
    ]}
   ],
   apply:{
    intro:"Read the rule in the original texts and follow one real case. All sources are free online. You can stop after either task and come back later.",
    tasks:[
     {t:"Read Articles 31 and 33", how:[
       "Open the 1951 Convention text (UNHCR’s booklet or the UN Digital Library).",
       "Read Article 31 and Article 33.",
       "Write each in one sentence of your own, and note the two exceptions in Article 33(2)."
     ], write:"Article 31 in my words… Article 33(1) in my words… Exceptions…"},
     {t:"Follow one court decision", how:[
       "Search for a short summary of *Hirsi Jamaa v. Italy* (2012) or the UK Supreme Court’s Rwanda judgment (November 2023), from a court, UNHCR or a university.",
       "Note what happened, what the court decided and why.",
       "Write which of the three questions in this lesson the court focused on."
     ], write:"Case… What happened… Decision… Reason… Which question…"}
    ],
    proof:"Articles 31 and 33 in your own words, and a short note on one court decision with its date and source."
   },
   read:[
    {book:"imis", where:"Chapter 9 “Humanitarian Migration”", note:"Save the parts on protection for when you finish this lesson."}
   ]
  },
  /* ===================== LESSON 7 · Deciding an asylum claim ===================== */
  {id:"e2u11-l4", title:"Deciding an asylum claim", minutes:70,
   hook:{q:"Who decides most asylum claims in the world?", options:["UNHCR, the UN Refugee Agency","National governments, through their own asylum offices and courts","The UN Security Council","The International Court of Justice"], answer:1, reveal:"**National governments.** States decide who is a refugee on their territory, through asylum offices, tribunals and courts. UNHCR decides claims itself only in some countries without a working national system, and it advises and monitors elsewhere. This lesson follows a claim from arrival to decision, and explains the protection people can get if they aren’t refugees."},
   goals:[
     "Follow the steps of refugee status determination",
     "Explain why evidence is hard to find in asylum cases, and what the benefit of the doubt means",
     "Calculate and read a recognition rate",
     "Explain exclusion and cessation, and tell refugee status from complementary and temporary protection"
   ],
   learn:[
    {h:"Asking for protection", body:[
      {lead:"Think of a hospital emergency room. You don’t need an appointment, but you do have to be assessed. Someone listens to your story, checks what they can, and decides what care you need. Asylum works in a similar way."},
      "An [[asylum-seeker|asylum seeker]] is a person who has asked for international protection and is waiting for a decision. The process of deciding whether they are a refugee is called [[refugee-status-determination|refugee status determination]] (RSD).",
      "Most RSD is done by **states**: an asylum office makes the first decision, and tribunals or courts hear appeals. In some countries without a national system, **UNHCR** does it. In large, sudden movements, especially in Africa, states often recognize whole groups at once, on a **prima facie** basis (“at first sight”). They do this when the reasons for flight are obvious and individual interviews for everyone would be impossible.",
      "In the EU, the 2024 Pact (Lesson 5) adds screening at the border and faster border procedures for some applicants. Other countries have their own rules, but most follow the same main steps.",
      {fig:'<svg viewBox="0 0 340 452"><defs><marker id="e2u11-l4-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="60" y="8" width="220" height="46" rx="8" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Asks for protection</text><path class="d-ink" d="M170 56 L170 76" stroke-width="2" marker-end="url(#e2u11-l4-a)"/><rect class="d-lup" x="60" y="80" width="220" height="56" rx="8" stroke-width="2"/><text x="170" y="104" text-anchor="middle">Registration</text><text class="s" x="170" y="124" text-anchor="middle">identity, which state is responsible</text><path class="d-ink" d="M170 138 L170 158" stroke-width="2" marker-end="url(#e2u11-l4-a)"/><rect class="d-gold" x="60" y="162" width="220" height="56" rx="8" stroke-width="2"/><text x="170" y="186" text-anchor="middle">Interview and evidence</text><text class="s" x="170" y="206" text-anchor="middle">testimony, country information</text><path class="d-ink" d="M170 220 L170 240" stroke-width="2" marker-end="url(#e2u11-l4-a)"/><rect class="d-gold" x="60" y="244" width="220" height="46" rx="8" stroke-width="2"/><text x="170" y="272" text-anchor="middle">First decision</text><path class="d-ink" d="M110 292 L56 324" stroke-width="2" marker-end="url(#e2u11-l4-a)"/><path class="d-ink" d="M170 292 L170 324" stroke-width="2" marker-end="url(#e2u11-l4-a)"/><path class="d-ink" d="M230 292 L284 324" stroke-width="2" marker-end="url(#e2u11-l4-a)"/><rect class="d-sage" x="6" y="328" width="104" height="66" rx="8" stroke-width="2"/><text x="58" y="356" text-anchor="middle">Refugee</text><text x="58" y="374" text-anchor="middle">status</text><rect class="d-sage" x="118" y="328" width="104" height="66" rx="8" stroke-width="2"/><text x="170" y="356" text-anchor="middle">Other</text><text x="170" y="374" text-anchor="middle">protection</text><rect class="d-rose" x="230" y="328" width="104" height="66" rx="8" stroke-width="2"/><text x="282" y="356" text-anchor="middle">Refused</text><text class="s" x="282" y="376" text-anchor="middle">may appeal</text><text class="s" x="170" y="422" text-anchor="middle">After a final refusal: return, which must</text><text class="s" x="170" y="440" text-anchor="middle">still respect non-refoulement</text></svg>', alt:"A flow chart. Asks for protection, then registration (identity, which state is responsible), then interview and evidence (testimony, country information), then a first decision. Three arrows lead to refugee status, other protection, or refused (may appeal). A note says that after a final refusal, return must still respect non-refoulement.", cap:"The main steps of an individual asylum claim. Details, time limits and names vary by country."}
    ]},
    {h:"Evidence and credibility", body:[
      "Asylum claims are unusual legal cases. The key events usually happened in another country, often with no witnesses or documents. Decision-makers rely on two main kinds of evidence. One is the applicant’s own **testimony**. The other is **country of origin information**: reports on human rights and conditions in the country.",
      "So **credibility** is central: is the account detailed, consistent and believable? But trauma can affect memory. Interpreters can make mistakes. People may find it hard to talk about sexual violence or sexuality to a stranger. UNHCR’s guidance asks decision-makers to give applicants the **benefit of the doubt** when their account is generally credible. It also asks for trained interviewers and interpreters, and interviewers of the same gender when the applicant asks.",
      {h:"Your turn 1"},
      "Read this invented interview summary. In your notes, list two things that support Ravi’s credibility and one thing that needs care. The answer is at the start of the next part.",
      {ex:"Ravi says he was arrested twice after a protest in 2024, and describes the police station in detail.\nHis account of the protest matches a human rights report on his country.\nHe gives the date of the second arrest as March in his first interview and April in his second.\nHe says he was beaten, and he becomes very upset when asked about it.", label:"Your turn 1: Ravi’s interview"}
    ]},
    {h:"Reading a recognition rate", body:[
      "**Answer to Your turn 1.** Support: the detailed description of the police station, and the match with the human rights report. Needs care: the date changed from March to April. Under UNHCR guidance, a small slip like this, from a person describing traumatic events, shouldn’t sink an account that is otherwise detailed and consistent with country information.",
      "News stories often report a **recognition rate**: the share of decisions that gave protection. The same system can produce very different rates, depending on what is counted.",
      {ex:"An invented asylum office makes 4,000 first decisions in one year.\nRefugee status: 1,300. Other protection: 500. Refused: 2,200.\nRefugee rate: 1,300 ÷ 4,000 × 100 = 32.5%\nTotal protection rate: (1,300 + 500) ÷ 4,000 × 100 = 45%", label:"Worked example: two rates from the same decisions", mono:true},
      {h:"Your turn 2"},
      "Another invented office makes **2,500** first decisions: **600** refugee status, **400** other protection and **1,500** refusals. Work out the refugee rate and the total protection rate. The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `600` and tap **Enter**. In A2 type `400` and tap **Enter**. In A3 type `2500` and tap **Enter**. In A4 type `=A1/A3*100` and tap **Enter**. In A5 type `=(A1+A2)/A3*100` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 2: two recognition rates (practice sheet)"}
    ]},
    {h:"When status is refused or ends: exclusion and cessation", body:[
      "**Answer to Your turn 2.** Refugee rate: 600 ÷ 2,500 × 100 = **24%**. Total protection rate: 1,000 ÷ 2,500 × 100 = **40%**. When you read a rate, check what it counts: first decisions or appeals, people or applications, which year, and which kinds of protection.",
      "Some people meet the definition but are still **excluded** (Article 1F). These are people for whom there are serious reasons to believe they committed certain acts: a crime against peace, a [[war-crimes|war crime]] or a [[crimes-against-humanity|crime against humanity]]. Exclusion also covers a serious non-political crime before arriving, and acts against the purposes of the United Nations. The aim is to stop the system protecting people who committed such crimes.",
      "Refugee status can also **end**. These **cessation** clauses (Article 1C) apply when protection is no longer needed. Examples: a person freely goes back to live in their country, takes a new nationality, or the danger at home has changed in a basic and lasting way.",
      {warn:"Exclusion and cessation are decided case by case, with legal safeguards. They are never a list of nationalities. And a person excluded from refugee status is still protected from return to torture by human rights law (Lesson 6)."}
    ]},
    {h:"Protection beyond refugee status", body:[
      "Some people need protection but don’t meet the 1951 definition, for example people fleeing violence that hits everyone. Many legal systems give them [[complementary-protection|complementary protection]], based on human rights duties not to send people back to serious harm.",
      {list:[
        "**EU subsidiary protection**: for people who face a real risk of the death penalty, torture, or inhuman or degrading treatment. It also covers a serious threat from indiscriminate violence in armed conflict.",
        "**National forms elsewhere**: Canada protects a “person in need of protection”. Australia added complementary protection to its law in 2012."
      ]},
      "[[temporary-protection|Temporary protection]] is a different tool for mass arrivals. It is quick, group-based protection for a limited time, given without examining each claim first. The EU used its Temporary Protection Directive for the first time in March 2022, for people fleeing the war in Ukraine. In 2026 EU governments extended it until March 4, 2028. It gives rights quickly but can leave people unsure of their future.",
      {h:"Your turn 3"},
      "Write 3–5 sentences in your notes comparing temporary protection with refugee status. Check your text against this list:",
      {list:[
        "It says how each is decided: one person at a time, or for a whole group.",
        "It says how long each lasts.",
        "It gives one advantage and one drawback of temporary protection.",
        "It names a real example of temporary protection, with its year."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** Refugee status is usually decided one person at a time, after an interview and a look at the evidence, and it lasts as long as protection is needed. Temporary protection is given to a whole group at once, without examining each claim, and it lasts for a set period. Its advantage is speed: many people get rights such as work and housing within days. Its drawback is uncertainty, because people don’t know what will happen when it ends. The EU first used it in March 2022 for people fleeing the war in Ukraine."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["UNHCR decides all asylum claims.","States decide most; UNHCR does so in some countries and advises elsewhere."],["Any inconsistency means the applicant lied.","Trauma and interpreting can cause small slips; credibility is judged on the whole account."],["If you aren’t a refugee, you have no protection.","Complementary protection and human rights law protect many others from return to serious harm."],["A recognition rate is one fixed number.","It depends on what is counted: refugee status only, or all protection, first decisions or appeals."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["refugee-status-determination","complementary-protection","temporary-protection"]}
    ]}
   ],
   try:[
    {id:"e2u11-l4-x1", after:0, type:"order", q:"Put the main steps of an individual asylum claim in order.", items:[
      {t:"The person asks for international protection", why:"A claim begins when someone asks for asylum, at the border or inside the country."},
      {t:"The claim is registered and the responsible state is identified", why:"Identity and responsibility (for example under EU rules) are checked before the details of the claim."},
      {t:"An interview takes place and evidence is gathered", why:"Testimony and country of origin information are the core evidence."},
      {t:"The authority makes a first decision", why:"Refugee status, another form of protection, or refusal."},
      {t:"An appeal or review can follow a refusal", why:"Most systems allow an appeal before a decision is final."}
    ]},
    {id:"e2u11-l4-x2", after:2, type:"mcq", q:"Fatima’s asylum interview contains small inconsistencies about dates, but her account is detailed and matches reports on her country. What does UNHCR guidance suggest?", options:[
      {t:"Weigh the whole account and give her the benefit of the doubt.", ok:true, why:"Right. Trauma can affect memory. UNHCR asks decision-makers to assess credibility overall and give the benefit of the doubt to generally credible accounts."},
      {t:"Reject the claim automatically because of any inconsistency at all.", why:"Small gaps in a story are common, especially after trauma. Guidance warns against rejecting a claim automatically for them."},
      {t:"Accept the claim without considering any evidence.", why:"Evidence still matters: the benefit of the doubt applies to accounts that are generally credible."},
      {t:"Ask the police of the country she fled to confirm her story.", why:"Contacting the alleged persecutor could put her and her family in danger. It also breaks confidentiality."}
    ]},
    {id:"e2u11-l4-x9", after:3, type:"number", q:"An invented asylum office makes 800 first decisions: 180 refugee status, 100 other protection, and the rest refused. What is the **total protection rate** (refugee status plus other protection)?", answer:35, tol:0.1, unit:"%", why:"Protection decisions: 180 + 100 = 280. Rate: 280 ÷ 800 × 100 = **35%**.", wrongs:[
      {v:22.5, tol:0.1, why:"That is the refugee rate only (180 ÷ 800 × 100). The question asks for both kinds of protection."},
      {v:12.5, tol:0.1, why:"That is other protection only (100 ÷ 800 × 100). Add the refugee decisions."},
      {v:65, tol:0.1, why:"That is the refusal rate (520 ÷ 800 × 100). The question asks for the share that got protection."}
    ], hint2:"Add the two kinds of protection, divide by all decisions, then multiply by 100."},
    {id:"e2u11-l3-x6", after:3, type:"mcq", q:"Which person would most clearly be **excluded** from refugee status under Article 1F, even if they fear persecution?", options:[
      {t:"Someone for whom there are serious reasons to believe they committed war crimes", ok:true, why:"Right. Article 1F excludes people for whom there are serious reasons to believe they committed crimes against peace, war crimes or crimes against humanity, among others."},
      {t:"Someone who crossed the border without a visa", why:"Irregular entry is not a ground for exclusion. Article 31 protects many refugees from punishment for it."},
      {t:"Someone who belongs to a religious minority", why:"Religion is one of the five reasons for protection, not a reason to exclude."},
      {t:"Someone who has no passport", why:"Lacking documents is common for refugees and is no reason for exclusion."}
    ]},
    {id:"e2u11-l4-x3", after:4, type:"sort", q:"Which kind of protection fits each invented case best?", buckets:["Refugee status","Complementary protection","Temporary protection"], items:[
      {t:"An opposition activist faces prison and torture for her political views.", b:0, why:"Persecution for political opinion: the 1951 definition applies."},
      {t:"A man would face a real risk of indiscriminate violence from armed conflict at home, with no sign he is targeted for a Convention reason.", b:1, why:"This matches EU subsidiary protection: a serious threat from indiscriminate violence in armed conflict."},
      {t:"Hundreds of thousands arrive within weeks from a war. A region gives all of them a fixed-term status without individual interviews.", b:2, why:"Fast, group-based, time-limited protection for mass arrivals: temporary protection."},
      {t:"A woman would face a real risk of inhuman and degrading treatment if returned. Nothing suggests the risk is linked to any of the five Convention reasons.", b:1, why:"Serious harm without a Convention reason. This fits complementary protection, such as EU subsidiary protection, which covers torture and inhuman or degrading treatment."},
      {t:"A journalist is threatened with death by the state for reporting on corruption.", b:0, why:"Persecution linked to political opinion (actual or imputed): refugee status."}
    ]}
   ],
   apply:{
    intro:"Look at how protection works, using public sources. Don’t ask anyone about their own claim or status. You can stop after either task and come back later.",
    tasks:[
     {t:"Find one country’s asylum process", how:[
       "Choose a country. Find the page of its official asylum or immigration authority on applying for asylum, or UNHCR’s help page for that country.",
       "List the steps it describes, from applying to a decision and appeal.",
       "Compare them with the flow chart in this lesson and note one difference."
     ], write:"Country… Steps listed… One difference from the flow chart…"},
     {t:"Read one real recognition rate", how:[
       "Find one published recognition rate. Good places to look are UNHCR’s Refugee Data Finder, the EU Agency for Asylum or a national statistics office.",
       "Note what it counts: first decisions or appeals, refugee status only or all protection, and which year.",
       "Write one sentence a news story could use that reports it accurately."
     ], write:"Source… Rate… What it counts… Year… My sentence…"}
    ],
    proof:"One country’s asylum steps compared with the flow chart, and one real recognition rate reported with what it counts."
   },
   read:[
    {book:"imis", where:"Chapter 9 “Humanitarian Migration”", note:"Save the parts on protection and procedures for when you finish this lesson."}
   ]
  },
  /* ===================== LESSON 8 · After protection ===================== */
  {id:"e2u11-l9", title:"After protection: durable solutions and the Global Compact on Refugees", minutes:70,
   hook:{q:"UNHCR said that more than 2.9 million refugees needed resettlement to a third country in 2025. About how many left for resettlement with UNHCR’s help that year?", options:["About 37,000","About 1 million","About 2.9 million","None at all"], answer:0, reveal:"**About 37,000.** UNHCR reported that resettlement departures fell from more than 116,000 in 2024 to about 37,000 in 2025, because some destination countries paused admissions. Resettlement reaches only a small share of the people who need it. This lesson looks at all three long-term solutions for refugees, and at the 2018 agreement meant to share the work more fairly."},
   goals:[
     "Describe the three durable solutions and the complementary pathways",
     "Calculate a share and a percentage change with real resettlement figures",
     "Apply UNHCR’s definition of a protracted refugee situation",
     "Describe the Global Compact on Refugees (2018) and its four objectives"
   ],
   learn:[
    {h:"A bridge, not a waiting room", body:[
      {lead:"Protection is meant to be a bridge to a normal life, not a permanent waiting room. The question is where the bridge leads."},
      "UNHCR and states speak of three [[durable-solutions|durable solutions]]: ways for refugees to rebuild a normal life with full rights.",
      {fig:'<svg viewBox="0 0 340 388"><defs><marker id="e2u11-l4-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-gold" x="70" y="8" width="200" height="56" rx="10" stroke-width="2"/><text x="170" y="32" text-anchor="middle">A refugee in a first</text><text x="170" y="50" text-anchor="middle">country of asylum</text><path class="d-ink" d="M110 66 L56 106" stroke-width="2" marker-end="url(#e2u11-l4-b)"/><path class="d-ink" d="M170 66 L170 106" stroke-width="2" marker-end="url(#e2u11-l4-b)"/><path class="d-ink" d="M230 66 L284 106" stroke-width="2" marker-end="url(#e2u11-l4-b)"/><rect class="d-lup" x="6" y="110" width="104" height="120" rx="8" stroke-width="2"/><text x="58" y="136" text-anchor="middle">Voluntary</text><text x="58" y="154" text-anchor="middle">return</text><text class="s" x="58" y="180" text-anchor="middle">home, in</text><text class="s" x="58" y="196" text-anchor="middle">safety and</text><text class="s" x="58" y="212" text-anchor="middle">dignity</text><rect class="d-sage" x="118" y="110" width="104" height="120" rx="8" stroke-width="2"/><text x="170" y="136" text-anchor="middle">Local</text><text x="170" y="154" text-anchor="middle">integration</text><text class="s" x="170" y="180" text-anchor="middle">rights and</text><text class="s" x="170" y="196" text-anchor="middle">residence in</text><text class="s" x="170" y="212" text-anchor="middle">the host country</text><rect class="d-rose" x="230" y="110" width="104" height="120" rx="8" stroke-width="2"/><text x="282" y="136" text-anchor="middle">Resettle-</text><text x="282" y="154" text-anchor="middle">ment</text><text class="s" x="282" y="180" text-anchor="middle">a selected</text><text class="s" x="282" y="196" text-anchor="middle">move to a</text><text class="s" x="282" y="212" text-anchor="middle">third country</text><rect class="d-soft" x="6" y="250" width="328" height="74" rx="8" stroke-width="1.5" stroke-dasharray="5 4"/><text x="170" y="276" text-anchor="middle">Complementary pathways</text><text class="s" x="170" y="296" text-anchor="middle">family reunion · work · study ·</text><text class="s" x="170" y="312" text-anchor="middle">community sponsorship</text><text class="s" x="170" y="350" text-anchor="middle">Each leads, in the end, to a secure status</text><text class="s" x="170" y="368" text-anchor="middle">and often to citizenship</text></svg>', alt:"A box labeled a refugee in a first country of asylum, with three arrows down to three boxes. One: voluntary return home, in safety and dignity. Two: local integration, with rights and residence in the host country. Three: resettlement, a selected move to a third country. Below, a dashed box: complementary pathways such as family reunion, work, study and community sponsorship. A note says each leads, in the end, to a secure status and often to citizenship.", cap:"The three durable solutions, with complementary pathways as extra routes to a third country."},
      "[[voluntary-repatriation|Voluntary repatriation]] is going home once it is safe, by free choice. It often comes with agreements between the home country, the host country and UNHCR.",
      "[[local-integration|Local integration]] means gaining secure legal status, work and a place in the host society, sometimes ending in citizenship. For example, in the 2000s and 2010s Tanzania gave citizenship to a large group of Burundian refugees who had arrived in 1972.",
      "[[resettlement|Resettlement]] is the selected, planned move of refugees from the first country of asylum to a third country that agrees to admit them permanently. UNHCR usually identifies the people most at risk, and the receiving state decides."
    ]},
    {h:"Resettlement in numbers", body:[
      "Each year UNHCR estimates how many refugees need resettlement. For 2025 it said **more than 2.9 million**. In June 2026 it reported that departures with its help fell from **more than 116,000** in 2024 to **about 37,000** in 2025. It said the fall came from pauses in admissions, stricter criteria and backlogs in destination countries. For 2027 it estimates **2.4 million** people in need.",
      "To compare two years, use the **percentage change**: the new number minus the old one, divided by the old one, times 100.",
      {ex:"An invented program resettles 500 refugees one year and 400 the next.\nChange: 400 − 500 = −100.\nPercentage change: −100 ÷ 500 × 100 = −20%.\nThe minus sign shows a fall: departures fell by 20%.", label:"Worked example: percentage change", mono:true},
      {h:"Your turn 1"},
      "Use the rounded figures: 2.9 million in need in 2025, 37,000 departures in 2025 and 116,000 in 2024. Work out (1) what percentage of the 2025 need was met, and (2) the percentage change in departures from 2024 to 2025. Round both to one decimal place. The answers are at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `37000` and tap **Enter**. In A2 type `2900000` and tap **Enter**. In A3 type `116000` and tap **Enter**. In A4 type `=A1/A2*100` and tap **Enter**. In A5 type `=(A1-A3)/A3*100` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 1: resettlement share and change (practice sheet)"}
    ]},
    {h:"More routes: complementary pathways", body:[
      "**Answer to Your turn 1.** (1) 37,000 ÷ 2,900,000 × 100 = 1.27…, so about **1.3%** of the need was met. (2) (37,000 − 116,000) ÷ 116,000 × 100 = −68.10…, so a fall of about **68.1%**. The minus sign shows a fall. Because the figures are rounded, treat these as close estimates.",
      "Because resettlement places are so few, states and UNHCR try to add **complementary pathways**: other legal routes to a third country. They include family reunion visas, and work and study schemes open to refugees.",
      "One pathway is **community sponsorship**. A group of residents agrees to support a refugee family’s arrival, with housing, schooling and help finding work. Canada has used this model since the late 1970s, and several other countries have copied it.",
      {ex:"A group of neighbors in a small town raises money and finds an apartment.\nThey meet a refugee family at the airport, help register the children at school and help the parents find jobs.\nThe state still decides who may come, but the community shares the work of settling in.", label:"Worked example: community sponsorship"}
    ]},
    {h:"When no solution comes: protracted situations", body:[
      "When none of the solutions happens, refugees can spend many years, even decades, in exile. UNHCR calls a situation [[protracted-refugee-situation|protracted]] when **25,000 or more** refugees from the same country have been in exile in one **low- or middle-income** host country for at least **five years in a row**. All three conditions must be met.",
      "Many refugee situations meet that test. Danger continues at home, local integration is limited, and resettlement places are scarce.",
      {h:"Your turn 2"},
      "In your notes, decide which of these invented situations UNHCR would call protracted, and why:",
      {table:[["Situation","Refugees from one country","Years in exile","Host country income"],["1","60,000","9","Middle"],["2","15,000","12","Low"],["3","200,000","2","Low"],["4","30,000","6","High"]]},
      "The answer is at the start of the next part."
    ]},
    {h:"The Global Compact on Refugees (2018)", body:[
      "**Answer to Your turn 2.** Only **situation 1** is protracted: it meets all three conditions. Situation 2 has fewer than 25,000 people. Situation 3 has lasted less than five years. Situation 4 is in a high-income country, which UNHCR’s definition leaves out.",
      "Most refugees live in low- and middle-income countries near the place they fled, so the costs of hosting fall unevenly. In 2016 the UN General Assembly adopted the New York Declaration for Refugees and Migrants, which led to two agreements. The General Assembly affirmed the [[global-compact-refugees|Global Compact on Refugees]] on December 17, 2018: 181 states voted in favor, the United States and Hungary voted against, and three abstained. Its partner, the Global Compact for Migration, is in Lesson 10.",
      "It is not legally binding. It has four objectives:",
      {ol:[
        "Ease the pressures on host countries.",
        "Help refugees become more self-reliant.",
        "Expand access to solutions in third countries.",
        "Support conditions in home countries for return in safety and dignity."
      ]},
      "Its main idea is more predictable **responsibility-sharing**. States, businesses, cities and others make pledges at a **Global Refugee Forum**, held every four years (2019 and 2023 so far).",
      {h:"Your turn 3"},
      "In your notes, match each invented action to one of the four objectives (1 to 4). The answer is at the start of the next part.",
      {list:[
        "(a) A development bank helps a host country build schools for refugee and local children.",
        "(b) A host country lets refugees work and open businesses.",
        "(c) A country offers 2,000 new resettlement places.",
        "(d) Donors rebuild clinics in a refugee’s home region so that return can be safe."
      ]}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3.** (a) 1, easing pressures on host countries. (b) 2, self-reliance. (c) 3, solutions in third countries. (d) 4, conditions for safe return."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Resettlement is the main solution.","It reaches only a small share of refugees: about 37,000 departures in 2025 against more than 2.9 million in need."],["Repatriation means sending refugees home.","Repatriation as a solution must be voluntary and safe; forced return is a different thing."],["The Global Compact on Refugees is a binding treaty.","It is a political commitment, not legally binding."],["Refugees mostly go to rich countries.","Most live in low- and middle-income countries near the place they fled."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["durable-solutions","voluntary-repatriation","local-integration","resettlement","protracted-refugee-situation","global-compact-refugees"]}
    ]}
   ],
   try:[
    {id:"e2u11-l9-x1", after:2, type:"number", q:"In an invented year, 400,000 refugees in one region need resettlement and 18,000 are resettled. What percentage of the need was met?", answer:4.5, tol:0.05, unit:"%", why:"18,000 ÷ 400,000 = 0.045, and 0.045 × 100 = **4.5%**.", wrongs:[
      {v:0.045, tol:0.001, why:"You divided correctly but stopped one step early. Multiply by 100 to get a percentage."},
      {v:2222, tol:5, why:"That divides the wrong way round (400,000 ÷ 18,000 × 100). Put the part on top."},
      {v:95.5, tol:0.05, why:"That is the share **not** resettled (100 − 4.5)."}
    ], hint2:"Percentage = part ÷ whole × 100."},
    {id:"e2u11-l4-x4", after:2, type:"match", q:"Match each solution or pathway to its description.", pairs:[
      ["Voluntary repatriation","Going home by free choice once it is safe, often under agreements involving UNHCR","Voluntariness is essential (the OAU Convention says so in Article V)."],
      ["Local integration","Gaining secure status, work and a place in the host country, sometimes citizenship","For example, Tanzania naturalized many long-staying Burundian refugees."],
      ["Resettlement","A selected, planned move from the first country of asylum to a third country","UNHCR identifies people; the receiving state decides."],
      ["Community sponsorship","Groups of residents support a refugee family’s arrival and settling in","A complementary pathway Canada has used since the late 1970s."]
    ]},
    {id:"e2u11-l4-x7", after:4, type:"mcq", q:"A refugee group has lived in one middle-income host country for nine years, and there are about 60,000 of them. What would UNHCR call this?", options:[
      {t:"A protracted refugee situation", ok:true, why:"Right. UNHCR’s test is 25,000 or more refugees of the same nationality in exile for at least five consecutive years in a given low- or middle-income host country."},
      {t:"A resettlement program", why:"Resettlement is one possible solution, not a description of the situation."},
      {t:"Temporary protection", why:"That is a legal status for mass arrivals, not the name for long exile."},
      {t:"Cessation", why:"Cessation is when refugee status ends because protection is no longer needed."}
    ]},
    {id:"e2u11-l4-x5", after:4, type:"mcq", q:"Which statement about the Global Compact on Refugees is accurate?", options:[
      {t:"It isn’t binding; it aims at predictable responsibility-sharing.", ok:true, why:"Right. The UN General Assembly affirmed it in December 2018. Its aim is more predictable responsibility-sharing. 181 states voted in favor. The United States and Hungary voted against. Three abstained."},
      {t:"It is a binding treaty that replaced the 1951 Refugee Convention.", why:"It is a political commitment that builds on the 1951 Convention; it doesn’t replace it."},
      {t:"Every UN member voted for it.", why:"The United States and Hungary voted against, and three states abstained."},
      {t:"It only covers migrant workers.", why:"It is about refugees. Migrant workers are covered by other agreements (Lesson 10)."}
    ]},
    {id:"e2u11-l4-x8", after:4, type:"explain", q:"Explain the three durable solutions for refugees. Explain why many refugees still end up in protracted situations.", size:"4–5 sentences", model:"Durable solutions let refugees rebuild a normal life with full rights. Voluntary repatriation is going home by free choice once it is safe. Local integration means gaining secure legal status, work and a place in the host society, sometimes ending in citizenship. Resettlement is a planned move to a third country that agrees to admit refugees permanently. When none of these happens, for example because danger continues at home, local integration is limited and resettlement places are scarce, refugees can spend decades in exile. UNHCR calls it protracted when 25,000 or more refugees from one country have spent at least five consecutive years in one low- or middle-income host country.", points:["Explains voluntary repatriation", "Explains local integration", "Explains resettlement", "Explains why refugees can end up in protracted exile when none is available"]}
   ],
   apply:{
    intro:"Look at real solutions and pledges using public sources. You can stop after either task and come back later.",
    tasks:[
     {t:"Read about one durable solution in practice", how:[
       "Find a UNHCR news story or report about voluntary return, local integration or resettlement. Any region is fine.",
       "Note where and when it happened, how many people (if a figure is given, with its source and year) and what made it possible.",
       "Note one difficulty the story mentions."
     ], write:"Solution… Where and when… Figure, source and year… What made it possible… Difficulty…"},
     {t:"Find one pledge from the Global Refugee Forum", how:[
       "Search for “Global Refugee Forum pledges” on UNHCR’s website.",
       "Choose one pledge by a state, a city, a business or a university.",
       "Write which of the four objectives it supports, and whether you can find any report on progress."
     ], write:"Who pledged… What… Which objective… Progress found?…"}
    ],
    proof:"Notes on one durable solution with its source and date, and one Global Refugee Forum pledge linked to an objective."
   },
   read:[
    {book:"imis", where:"Chapter 9 “Humanitarian Migration”", note:"Save the parts on solutions for when you finish this lesson."}
   ]
  },
  /* ===================== LESSON 9 · Borders as security ===================== */
  {id:"e2u11-l10", title:"Borders as security: externalization and detention", minutes:70,
   hook:{q:"A government pays a neighboring country to stop boats leaving its coast. What do migration researchers call this kind of policy?", options:["Externalization","Naturalization","Resettlement","Free movement"], answer:0, reveal:"**Externalization**: a state acting beyond its own borders to prevent or manage arrivals. It is one of the most debated policies in migration today, together with immigration detention. This lesson shows how borders came to be talked about as a security issue, what these two policies are, and the main arguments and evidence on each side."},
   goals:[
     "Explain border securitization, and spot security framing in a text",
     "Describe externalization with dated examples",
     "Explain immigration detention, the international standards on it and the alternatives",
     "Give the arguments and the evidence on each side fairly, without taking a side"
   ],
   learn:[
    {h:"Talking about borders as security", body:[
      {lead:"The same event can be told as a story about danger or a story about people in need. The words chosen shape what seems like the right response."},
      "Since the 1990s, many governments have talked about migration control as a security matter, using words like threat, defense and emergency. Researchers call this [[securitization]]: presenting an issue as a threat to survival, so that extraordinary measures seem justified ({{security-studies}}). Applied to borders, it is called [[border-securitisation|border securitization]].",
      "The political scientist Jef Huysmans wrote a 2000 article on the European Union. He described how migration came to be linked with crime, terrorism and threats to welfare and identity. Measures that often follow security framing include walls, military patrols at sea or on land, large biometric databases and detention.",
      "To study this, look at the [[framing]]: which words are used, who is speaking, and what action the words seem to call for.",
      {h:"Your turn 1"},
      "Two invented headlines describe the same event. In your notes, list the security words in A, and write what action each headline seems to call for. The answer is at the start of the next part.",
      {ex:"A: “Border under siege: thousands storm the frontier as army rushes in”\nB: “Thousands of families wait at border crossing as aid groups ask for faster processing”", label:"Your turn 1: two headlines, one event"}
    ]},
    {h:"Two sides of the security debate", body:[
      "**Answer to Your turn 1.** Security words in A: “under siege”, “storm”, “army”. A frames the people as attackers and calls for force. B frames them as families and calls for help and faster procedures. Neither headline tells you the facts on its own: you would need to check numbers, causes and sources.",
      "**Some argue** that strong border security is needed to screen for real dangers, such as people smuggling or terrorism. They say it also keeps public trust in the migration system and lets states decide who enters.",
      "**Others argue** that framing migrants as threats breeds fear and [[discrimination]], treats refugees as suspects and pushes people toward more dangerous routes. IOM’s Missing Migrants Project has recorded tens of thousands of deaths and disappearances on migration routes since it began counting in 2014. It says its figures are the minimum.",
      "Spotting a securitizing move doesn’t settle whether a policy is right or wrong. It tells you to look at the evidence behind the words."
    ]},
    {h:"Externalization: control beyond the border", body:[
      "[[externalisation|Externalization]] means a state or group of states acting beyond its own borders to prevent or manage arrivals. It can mean paying for or training other countries’ border forces. It can mean agreements for those countries to stop departures or take people back. It can also mean handling asylum claims in another country, often called **offshore processing**.",
      {list:[
        "**The EU–Turkey Statement** (March 18, 2016): Türkiye agreed to take back people arriving irregularly in the Greek islands, with EU funding for refugees in Türkiye.",
        "**Italy and Libya** (from 2017): Italy has supported Libya’s coastguard to stop departures.",
        "**Australia’s offshore processing** of people arriving by boat, at various times since 2001, in Nauru (renamed Naoero in 2026) and Papua New Guinea.",
        "**The UK–Rwanda plan** (agreed 2022). The UK Supreme Court found it unlawful in November 2023, on the evidence then before it. A new UK government dropped it in July 2024, before anyone was removed by force.",
        "**Italy’s protocol with Albania** (2023): centers in Albania, run by Italy, to handle some people intercepted at sea."
      ]},
      {h:"Your turn 2"},
      "For each of the five examples, write in your notes: (1) which state is acting, and (2) where the action takes place. Then write what the five have in common. The answer is at the start of the next part."
    ]},
    {h:"Immigration detention", body:[
      "**Answer to Your turn 2.** EU states act in Türkiye; Italy acts off Libya’s coast and in Libya; Australia acts in Nauru (Naoero) and Papua New Guinea; the UK planned to act through Rwanda; Italy acts in Albania. In all five, a destination state acts outside its own territory, to stop or handle arrivals before they reach it.",
      "[[immigration-detention|Immigration detention]] means holding people for migration reasons, such as checking identity, deciding claims or carrying out a removal. It is not punishment for a crime. People in detention may never have been charged with any offense.",
      "UNHCR’s 2012 Detention Guidelines say that seeking asylum is not unlawful. Detention of asylum seekers should be a last resort, and it must be lawful, necessary and proportionate in each case. UNHCR’s position is that children should not be detained for immigration reasons. The Global Compact for Migration (Lesson 10) also commits states to use detention only as a last resort.",
      "**Alternatives to detention** range from registration and regular reporting to **case management**, in which a caseworker helps people understand and follow the procedure. Governments and UN agencies have tried such programs in several regions.",
      {ex:"Two invented ways to handle the same person, whose claim was refused:\nDetention: she is held in a center for months while the authorities arrange her removal.\nAn alternative: she lives in the community, reports to an office every week and meets a caseworker who explains her options, including return.\nBoth aim to keep track of her. They differ in cost and in the harm they may cause.", label:"Worked example: detention and an alternative"}
    ]},
    {h:"Weighing the evidence", body:[
      {table:[["Policy","Arguments made in favor","Arguments made against"],["Externalization","Deters dangerous journeys and smuggling; shares work with transit countries; keeps orderly control","Shifts responsibility to poorer states; risks return to danger and abuse; hard to monitor"],["Detention","Confirms identity; stops people disappearing before removal; protects public safety in some cases","Harms mental health, especially children’s; costly; alternatives often work"]]},
      "What does the evidence say? On **deterrence**, studies disagree. Some find that arrivals on one route fell for a time after a policy began. Others find that people moved to other routes, often riskier ones. It is hard to know what would have happened without the policy.",
      "Supporters cite figures too. Frontex, the EU border agency, recorded about 181,000 irregular crossings on the central Mediterranean route in 2016 and about 23,500 in 2018, after Italy began supporting Libya’s coastguard. They see this fall as evidence that cooperation with Libya works. Critics reply that it came at a cost, and point to UN reports of serious abuse of people returned to detention in Libya.",
      "On **detention**, research and UN bodies have documented harm to children’s health and development. Governments point out that removal decisions often fail when people can’t be found. On externalization, courts have set limits in some cases, such as *Hirsi Jamaa v. Italy* (Lesson 6) and the UK Supreme Court’s Rwanda judgment.",
      "Words matter too. “Pushback” (forcing people back across a border without hearing their claims) is a term used by NGOs, UN bodies and courts for practices they find unlawful. Governments sometimes describe the same events as preventing unauthorized entry. A fair account names the practice, says who described it, and reports any court findings.",
      {h:"Your turn 3"},
      "Choose one policy from this lesson. Write a balanced paragraph of 3–5 sentences about it in your notes. Check your text against this list:",
      {list:[
        "It says what the policy is and when it started.",
        "It gives one argument made in favor and one made against, and says who makes each.",
        "It mentions one piece of evidence or one court decision.",
        "It doesn’t present a contested claim as a fact (no “obviously”, no attacks on motives)."
      ]},
      "A model answer is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The UK–Rwanda plan, agreed in 2022, was meant to send some asylum seekers to Rwanda, which would decide their claims. The government argued it would deter dangerous Channel crossings and break smugglers’ business. Critics, including UNHCR, argued it shifted responsibility and risked people being sent on to danger. In November 2023 the UK Supreme Court found it unlawful on the evidence then available, because of that risk. A new government dropped the plan in July 2024."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Immigration detention is a criminal sentence.","It is an administrative measure; international guidance says it should be a last resort."],["Externalization obviously stops dangerous journeys.","Studies disagree: some find falls on one route, others find people move to riskier routes."],["Naming a securitizing move proves the policy is wrong.","It shows the framing; you still need to check the evidence."],["Only Europe and Australia use these policies.","Externalization and detention are found in many regions."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["border-securitisation","externalisation","immigration-detention"]}
    ]}
   ],
   try:[
    {id:"e2u11-l1-x7", after:1, type:"mcq", q:"A newspaper column calls arriving asylum seekers “an invasion” and demands an emergency military response. Using the idea of securitization, what is happening?", options:[
      {t:"The writer is framing migration as a threat to survival.", ok:true, why:"Right. The aim is to justify extraordinary measures. That is the core move of securitization: emergency language that makes unusual measures seem necessary. Spotting it doesn’t settle whether any policy is right or wrong."},
      {t:"The writer is giving a neutral statistical description of arrivals.", why:"Words like “invasion” and calls for emergency action frame the issue; they are not neutral statistics."},
      {t:"The writer is applying the 1951 Refugee Convention.", why:"The Convention defines refugees and their rights; it says nothing about invasions."},
      {t:"The writer is describing a visa waiver.", why:"Visa waivers are about travel without visas, unrelated to this framing."}
    ]},
    {id:"e2u11-l1-x6", after:1, type:"spot", q:"Oluwaseun wrote this summary of the unit so far. Tap each claim that is **inaccurate or misleading**.", ask:"inaccurate or misleading", parts:[
      {t:"Controlling entry is closely tied to a state’s sovereignty,", flag:false, why:"Accurate: deciding who enters is a classic sovereign power."},
      " but ",
      {t:"international law sets some limits, such as the ban on returning refugees to persecution.", flag:false, why:"Accurate: non-refoulement is a key limit on border control."},
      " ",
      {t:"Once you hold a visa, the border officer must let you in.", flag:true, why:"Misleading. In most countries a visa lets you travel and ask; the officer at the border still decides."},
      " ",
      {t:"Today much control happens before travel, for example when airlines check documents.", flag:false, why:"Accurate: carrier checks extend the border far beyond the line."},
      " ",
      {t:"Passport rankings are official figures published by the UN every year.", flag:true, why:"Inaccurate. Private companies publish them, with differing methods."},
      " ",
      {t:"Describing migration mainly as a security threat is called securitization.", flag:false, why:"Accurate: that is the term from international relations, applied to borders as border securitization."}
    ]},
    {id:"e2u11-l10-x1", after:3, type:"sort", q:"Sort each invented policy: externalization, detention, or neither?", buckets:["Externalization","Immigration detention","Neither"], items:[
      {t:"A country pays a neighbor’s coastguard to stop boats from leaving.", b:0, why:"Acting beyond its own border to prevent departures: externalization."},
      {t:"People whose claims were refused are held in a closed center until their flights home.", b:1, why:"Holding people for a migration reason, here removal: immigration detention."},
      {t:"Asylum claims are handled in centers in another country, run by the destination state.", b:0, why:"Offshore processing is a form of externalization."},
      {t:"New arrivals are kept in a guarded center while their identity is checked.", b:1, why:"Holding people to check identity is immigration detention, even if it is short."},
      {t:"A country offers 2,000 resettlement places to refugees in a neighboring region.", b:2, why:"Resettlement opens a legal route; it doesn’t stop arrivals or hold anyone."}
    ]},
    {id:"e2u11-l10-x2", after:3, type:"mcq", q:"What does “alternatives to detention” mean?", options:[
      {t:"Ways to track people in a migration procedure without locking them up", ok:true, why:"Right. Examples are reporting and case management. Alternatives range from registration and regular reporting to case management with a caseworker."},
      {t:"Moving people to a prison instead of a migration center", why:"That is still detention, in a different building."},
      {t:"Letting everyone stay permanently without any procedure", why:"Alternatives keep the procedure going; they change how people are kept in touch with it."},
      {t:"Sending people to another country so that they can be detained there instead", why:"That would be a form of externalization combined with detention, not an alternative to it."}
    ]},
    {id:"e2u11-l4-x6", after:4, type:"spot", q:"Fatima wrote this paragraph for a debate club. Tap each sentence that **takes a side or states a contested claim as fact**, rather than describing.", ask:"takes a side or overstates", parts:[
      {t:"Externalization means acting outside a state’s own borders to prevent or manage arrivals.", flag:false, why:"A neutral definition."},
      " ",
      {t:"Examples include the EU–Turkey Statement of 2016 and Australia’s offshore processing.", flag:false, why:"Accurate, dated examples."},
      " ",
      {t:"It obviously stops all dangerous journeys.", flag:true, why:"Overstated and one-sided. Researchers disagree about how much such policies stop journeys."},
      " ",
      {t:"Critics argue it shifts responsibility to poorer countries.", flag:false, why:"Neutral reporting of a position, attributed to “critics”."},
      " ",
      {t:"Anyone who supports it simply doesn’t care about refugees.", flag:true, why:"Takes a side and attacks motives. Supporters give reasons (deterring smuggling, orderly control) that a fair account should state."},
      " ",
      {t:"UNHCR says detention of asylum seekers should be a last resort.", flag:false, why:"Accurate and attributed (UNHCR Detention Guidelines, 2012)."}
    ]}
   ],
   apply:{
    intro:"Look at one real policy from both sides. You can stop after either task and come back later.",
    tasks:[
     {t:"Map the arguments on one policy", how:[
       "Pick one policy named in this lesson.",
       "Find one source that supports it, such as a government statement, and one that criticizes it, such as a statement by UNHCR or an NGO.",
       "Write each side’s main argument and the evidence it gives, without choosing a winner."
     ], write:"Policy… Supporting source and argument… Critical source and argument… What each one shows…"},
     {t:"Spot the framing in one border story", how:[
       "Find one recent news story about a border anywhere in the world.",
       "List the words used to describe the people crossing and the border itself.",
       "Note whether the story uses security words (threat, invasion, defense) or other frames (rights, work, family), and whose voices are quoted."
     ], write:"The story… Words used… Frame… Voices quoted… Voices missing…"}
    ],
    proof:"A two-sided summary of one policy with its sources, and one border story with its framing and voices listed."
   },
   read:[
    {book:"imis", where:"Chapter 20 “Migration Governance”", note:"Optional: how states cooperate, and compete, over who manages migration and refugee movements."},
    {book:"imis", where:"Chapter 12 “Irregular Migration”", note:"Optional: how control policies and irregular migration shape each other."}
   ]
  },
  /* ===================== LESSON 10 · Migrant workers ===================== */
  {id:"e2u11-l5", title:"Migrant workers: rights on paper and in practice", minutes:70,
   hook:{q:"The UN Migrant Workers Convention (1990) has 60 states parties. Which kind of country are most of them?", options:["Countries that people mainly leave (countries of origin)","The main destination countries in Western Europe and North America","The Gulf states","Every member of the European Union"], answer:0, reveal:"**Mostly countries of origin**, such as Mexico, the Philippines and Ghana. None of the main destination countries in Western Europe, North America or the Gulf has ratified it. This lesson looks at the agreements that cover migrant workers, why so few destination countries join, and how sponsorship systems tie workers to employers."},
   goals:[
     "Describe the Global Compact for Migration (2018): what it is, how it was adopted and what it is not",
     "Name the main ILO conventions and the 1990 UN Migrant Workers Convention, and explain why few destination states ratify it",
     "Explain how employer sponsorship systems such as kafala work, and describe dated reforms",
     "Work out how long a recruitment debt takes to repay"
   ],
   learn:[
    {h:"Most migrants move for work", body:[
      {lead:"Behind most migration statistics are workers: nurses, builders, farm workers, cooks, carers and engineers."},
      "The International Labour Organization (ILO), a UN agency, estimated that **167.7 million** international migrants were in the labor force in 2022. That is about 4.7 percent of all workers in the world. About two-thirds of them (68.4 percent) worked in high-income countries (ILO, December 2024). Migrant workers are especially common in care work, construction, farming, domestic work and hotels and restaurants.",
      "A **share of the labor force** tells you how important migrant workers are in one country. Divide the number of migrant workers by the number of all workers, and multiply by 100.",
      {h:"Your turn 1"},
      "An invented country has **2,400,000** workers, of whom **360,000** are international migrants. What share of its workers are migrants? The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `360000` and tap **Enter**. In A2 type `2400000` and tap **Enter**. In A3 type `=A1/A2*100` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 1: migrant share of workers (practice sheet)"}
    ]},
    {h:"The Global Compact for Migration", body:[
      "**Answer to Your turn 1.** 360,000 ÷ 2,400,000 × 100 = **15%**. About one worker in seven is a migrant.",
      "Think of neighbors who agree on a shared plan for their street. No one is forced to sign, and nobody enforces it. But everyone knows what was promised and can be reminded of it. That is roughly what a global compact is.",
      "The [[global-compact-migration|Global Compact for Safe, Orderly and Regular Migration]] (GCM) was the first agreement negotiated by UN member states on international migration in all its forms. It was adopted at a conference in Marrakech, Morocco, on December 10, 2018. The UN [[general-assembly|General Assembly]] endorsed it on December 19, 2018: 152 votes in favor, 5 against and 12 abstentions. The five against were the Czech Republic, Hungary, Israel, Poland and the United States.",
      "It sets out **23 objectives**. They range from better data and fair recruitment to saving lives, fighting [[migrant-smuggling|smuggling]] and [[human-trafficking|trafficking]], and cheaper remittances. It says plainly that it is **not legally binding**, and it confirms each state’s right to set its own migration policy. States review progress at the **International Migration Review Forum**, every four years (2022, and May 2026).",
      "**Supporters** say it gives a shared language and framework for an issue no state can manage alone. **Critics** in some countries argued it could limit national control; its text says it doesn’t. Others argue the opposite: that a non-binding text is too weak to protect migrants."
    ]},
    {h:"Treaties that protect migrant workers", body:[
      {table:[["Instrument","Year","What it does"],["ILO Convention 97, Migration for Employment","1949","Equal treatment with nationals on pay and conditions for lawfully resident migrant workers"],["ILO Convention 143, Migrant Workers","1975","Action against abusive migration conditions; equal opportunity"],["ILO Convention 189, Domestic Workers","2011","Labor rights for domestic workers, many of them migrants"],["UN Migrant Workers Convention","Adopted 1990, in force 2003","Human rights of all migrant workers and families, including those in an irregular situation"]]},
      "The UN’s [[migrant-workers-convention|Migrant Workers Convention]] was adopted on December 18, 1990, a date now marked as International Migrants Day. It came into force on July 1, 2003. Part III lists rights for **all** migrant workers, whatever their status. Examples are protection from forced labor, and the rule that only authorized officials may take away identity documents. Part IV adds rights for those with regular status.",
    ]},
    {h:"Why few destination states ratify it", body:[
      "Its [[ratification]] pattern is striking. As of November 2026 the UN Treaty Collection lists **60** states parties; the most recent were Côte d’Ivoire (2023) and Zimbabwe (2024). Almost all are mainly countries of origin, such as Mexico, the Philippines, Sri Lanka, Morocco, Ghana and Indonesia. Few of the main destination countries in Europe, North America, the Gulf or East Asia have joined.",
      "Researchers who asked governments why have heard the same reasons again and again. Supporters of the Convention have answers to each. Here they are side by side, as each side puts them.",
      {table:[["Reason given for not ratifying","Reply by supporters"],["It would limit the state’s control over who enters and stays.","Article 79 says each state still sets its own rules on admitting migrant workers."],["It gives rights to people in an irregular situation, which could reward irregular entry.","Article 35 says it doesn’t require any state to give those people legal status. It protects basic rights, such as freedom from forced labor."],["Other human rights treaties already protect migrants, so it isn’t needed.","It mostly spells out how those existing rights apply to migrants, which makes them clearer."],["It is long and complex, and would cost a lot to put into practice.","Many of its duties are ones states already have under other treaties."]]},
      {key:"Most states parties are countries of origin. Destination states mostly give reasons of control, cost and the rights of people in an irregular situation; supporters reply that the treaty adds little that is new."},
      {h:"Your turn 2"},
      "Here are four statements in different words from the table. In your notes, sort them into **reasons given for not ratifying** and **replies by supporters**. Then write which reason each reply answers. The answer is at the start of the next part.",
      {ol:[
        "“If we join, we lose the final say on which workers we let in.”",
        "“Nothing in it forces a country to give legal status to someone who entered without permission.”",
        "“Granting rights to undocumented workers would encourage more people to come without permission.”",
        "“The treaty keeps each country’s power to decide whom it admits.”"
      ]}
    ]},
    {h:"Tied to one employer: kafala", body:[
      "**Answer to Your turn 2.** Reasons given for not ratifying: (1) and (3). Replies by supporters: (2) and (4). Reply (4) answers reason (1): states keep control of admission. Reply (2) answers reason (3): the treaty doesn’t give legal status to people in an irregular situation.",
      "In many countries, temporary work visas tie a worker to one employer. The worker can’t easily change jobs, and losing the job can mean losing the right to stay. Researchers study these **employer-tied visas** in many regions, from seasonal farm work schemes to skilled-worker visas.",
      "The best-known example is [[kafala]], Arabic for sponsorship. It has been used in the Gulf states and in Jordan and Lebanon. A worker’s legal residence depends on a sponsor, usually the employer. In its classic form, the worker needed the employer’s permission to change jobs or even to leave the country. Domestic workers were often outside labor law altogether.",
      "Human rights groups and the ILO have linked the system to risks such as unpaid wages, passports being taken away and forced labor. Governments and employers have pointed to its role in organizing a very large temporary workforce."
    ]},
    {h:"Reforms, and the cost of recruitment", body:[
      "Several states have reformed kafala:",
      {list:[
        "**Qatar** removed exit permits for most workers in stages. On August 30, 2020, it adopted laws letting workers change jobs without a “no objection certificate” from their employer. The laws also set a minimum wage of 1,000 riyals a month plus food and housing allowances, which took effect in 2021. The ILO said this in effect dismantled kafala. Rights groups have continued to report problems with enforcement.",
        "**Saudi Arabia** began a Labour Reform Initiative in March 2021. It let many private-sector workers change jobs and travel without their employer’s permission, but not domestic workers at first. Further changes, described in the media as ending kafala, were announced in October 2025. Rights groups said implementation would be the test."
      ]},
      {warn:"Before you repeat a claim that a country has “abolished kafala”, check three things: the date, the official source, and which workers are covered, including domestic workers."},
      "Many workers pay large fees to recruitment agents before they leave home, and start work in debt. The ILO’s **fair recruitment** principles say workers should not be charged recruitment fees: the employer should pay.",
      {ex:"Kenji pays a recruitment agent a fee of $1,500.\nAfter food and rent, he can save $150 a month from his wage.\nMonths to repay: 1,500 ÷ 150 = 10 months of saving before he earns anything for his family.", label:"Worked example: a recruitment debt", mono:true},
      {h:"Your turn 3"},
      "Sione pays a fee of **$2,000** and can save **$160** a month. How many months will it take him to repay the fee? The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `=2000/160` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 3: months to repay a recruitment fee (practice sheet)"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3.** 2,000 ÷ 160 = **12.5** months: more than a year of savings before he can send anything home."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["The Global Compact for Migration forces countries to accept migrants.","It is non-binding and confirms each state’s right to set its own policy."],["Most destination countries have ratified the UN Migrant Workers Convention.","Its 60 parties (November 2026) are mostly countries of origin."],["Employer-tied visas exist only in the Gulf.","Many countries in many regions tie some work visas to one employer."],["A reform on paper means the problem is solved.","Check enforcement, and which workers the reform covers."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["global-compact-migration","migrant-workers-convention","kafala"]}
    ]}
   ],
   try:[
    {id:"e2u11-l5-x1", after:1, type:"mcq", q:"Which statement about the Global Compact for Migration is accurate?", options:[
      {t:"It has 23 objectives and is not legally binding.", ok:true, why:"Right. It was adopted in Marrakech in December 2018 and confirms states’ right to set their own migration policy. The General Assembly endorsed it on December 19, 2018, by 152 votes to 5, with 12 abstentions."},
      {t:"It is a binding treaty that obliges states to admit a quota of migrants.", why:"It is non-binding and sets no admission quotas."},
      {t:"It was adopted unanimously by every UN member.", why:"Five states voted against and twelve abstained."},
      {t:"It only covers refugees.", why:"Refugees have their own compact; the GCM covers migration in all its forms."}
    ]},
    {id:"e2u11-l5-x2", after:2, type:"match", q:"Match each instrument to what it is best known for.", pairs:[
      ["ILO Convention 189 (2011)","Labor rights for domestic workers","Many domestic workers are migrants, and many were outside labor law."],
      ["UN Migrant Workers Convention (1990)","Rights for all migrant workers and families, including those in an irregular situation","60 states parties as of November 2026, mostly countries of origin."],
      ["ILO Convention 97 (1949)","Equal treatment with nationals for lawfully resident migrant workers","One of the oldest migrant worker treaties."],
      ["Global Compact for Migration (2018)","23 non-binding objectives, reviewed every four years","Its review forum met in 2022 and 2026."]
    ]},
    {id:"e2u11-l5-x3", after:5, type:"spot", q:"Kenji wrote these notes on sponsorship systems. Tap each claim that is **inaccurate or not supported**.", ask:"inaccurate or unsupported", parts:[
      {t:"Under kafala, a worker’s legal residence is tied to a sponsor, usually the employer.", flag:false, why:"Accurate: that is how the system works."},
      " ",
      {t:"Employer-tied work visas exist only in the Gulf.", flag:true, why:"Inaccurate. Many countries in many regions have work visas that tie a worker to one employer for a time."},
      " ",
      {t:"In 2020 Qatar adopted laws letting workers change jobs without a no objection certificate.", flag:false, why:"Accurate: Law No. 19 of 2020, adopted on August 30, 2020."},
      " ",
      {t:"Since then, no rights group has reported any problems in Qatar.", flag:true, why:"Not supported. Rights groups have continued to report problems with enforcement."},
      " ",
      {t:"Saudi Arabia’s 2021 Labour Reform Initiative did not cover domestic workers at first.", flag:false, why:"Accurate: domestic workers were left out of the 2021 changes."}
    ]},
    {id:"e2u11-l5-x9", after:5, type:"number", q:"Ana pays a recruitment fee of $1,200 and can save $150 a month from her wage. How many months of saving does it take to repay the fee?", answer:8, tol:0, unit:"months", why:"1,200 ÷ 150 = **8** months.", wrongs:[
      {v:0.125, tol:0.001, why:"That divides the wrong way round (150 ÷ 1,200). Divide the fee by the monthly saving."},
      {v:1050, tol:0, why:"That subtracts (1,200 − 150). Divide to find how many months of $150 fit into $1,200."},
      {v:12, tol:0, why:"That is the number of months in a year. Work it out from the fee and the saving: 1,200 ÷ 150."}
    ], hint2:"Months = fee ÷ monthly saving."},
    {id:"e2u11-l5-x8", after:5, type:"explain", q:"Under kafala, a worker’s legal residence is tied to one employer. Explain why this can put migrant workers at risk. Also explain how recent reforms have tried to reduce that risk.", size:"4–5 sentences", model:"Under kafala, a sponsorship system in Gulf states, Jordan and Lebanon, a worker’s residence depends on a sponsor, usually the employer. The worker can’t easily change jobs, and losing the job can mean losing the right to stay. So the employer holds great power and the worker has little bargaining power. Human rights groups and the ILO have linked the system to risks such as unpaid wages, passport confiscation and forced labor. Governments and employers point to its role in organizing a large temporary workforce. Reforms target the tie itself. Qatar’s 2020 laws let workers change jobs without their employer’s permission, though rights groups still report problems with enforcement.", points:["Explains that residence depends on the employer", "Explains why that creates a power imbalance", "Attributes the risks to human rights groups and the ILO, and notes the other view", "Gives a dated reform with a caveat about enforcement"]}
   ],
   apply:{
    intro:"Use free official tools to look at migrant workers’ rights. You can stop after either task and come back later.",
    tasks:[
     {t:"Check a ratification", how:[
       "Search the UN Treaty Collection for the International Convention on the Protection of the Rights of All Migrant Workers. Or search the ILO’s NORMLEX database for Convention 189.",
       "Find whether one country you know has ratified it, and when.",
       "Write one reason a country might ratify, and one reason it might not, from what you have learned."
     ], write:"Instrument… Country… Ratified? When?… A reason to ratify… A reason not to…"},
     {t:"Look up one migration statistic properly", how:[
       "Find one figure about migrant workers in a news story.",
       "Trace it back to the original source (ILO, IOM or a national statistics office).",
       "Note the exact figure, the year it refers to and the year it was published. Did the news story report it correctly?"
     ], write:"Figure in the news… Original source… Year it refers to… Year published… Reported correctly?…"}
    ],
    proof:"One ratification, checked, with a reason for and against, and one statistic traced to its original source."
   },
   read:[
    {book:"imis", where:"Chapter 7 “Labour Migration”", note:"Save it for when you finish this lesson: it explains the research on labor migration systems, including temporary and employer-tied schemes."}
   ]
  },
  /* ===================== LESSON 11 · Free movement ===================== */
  {id:"e2u11-l11", title:"Free movement between countries", minutes:70,
   hook:{q:"Ireland is a member of the European Union. Is it part of the Schengen area, where there are no routine passport checks between members?", options:["Yes: every EU member is in Schengen","No: Ireland is in the EU but keeps its own border checks","Only for flights, not for ferries","Ireland left the EU in 2020"], answer:1, reveal:"**No.** Ireland is in the EU but outside Schengen. EU free movement (the right to live and work in other member states) and Schengen (travel without routine border checks) are two different arrangements. This lesson separates them, and compares free movement in Europe, West Africa, South America and the African Union."},
   goals:[
     "Explain what regional free movement is, using four questions",
     "Tell EU free movement from the Schengen area",
     "Describe the ECOWAS protocol, the Mercosur Residence Agreement and the AU Free Movement Protocol, with dates",
     "Calculate how far a treaty is from entering into force"
   ],
   learn:[
    {h:"What free movement means", body:[
      {lead:"Imagine a group of neighboring schools that agree: a student from any of them may join classes at the others. Students from other towns still need permission. Free movement between countries works in a similar way."},
      "[[free-movement|Free movement]] arrangements let citizens of member states enter, live and often work in each other’s countries with few conditions. They are usually part of wider [[regionalism|regional integration]], such as trade agreements ({{regional-organizations}}).",
      "Free movement usually covers **citizens of member states** only. People from outside the group, called **third-country nationals**, usually still need national visas and permits.",
      "Four questions help you describe any arrangement:",
      {ol:[
        "**Who** is covered: all citizens, or only some workers?",
        "**Which rights**: entry, living there, working, setting up a business?",
        "Is it **in force**?",
        "Is it **actually applied** at the border and in offices?"
      ]}
    ]},
    {h:"The European Union", body:[
      "The most developed example is the **European Union**. EU citizens may live, work and study in other member states. The rights have been built up since the Treaty of Rome (1957). A key law is a 2004 directive. For stays of more than three months, a person must work, study or have enough money and health insurance.",
      "The same rights extend to Iceland, Liechtenstein and Norway (through the European Economic Area) and to Switzerland (through its own agreements). The United Kingdom’s free movement with the EU ended on December 31, 2020, after it left the EU.",
      {ex:"Piotr, a Polish citizen, takes a job in Spain. He doesn’t need a work permit.\nAmina, a Moroccan citizen who lives legally in France, wants a job in Belgium. EU free movement doesn’t cover her as a non-EU citizen; she must follow Belgium’s rules for third-country nationals.", label:"Worked example: who is covered"},
      {h:"Your turn 1"},
      "In your notes, write whether each person has EU free movement rights in 2026, and why. The answers are at the start of the next part.",
      {ol:[
        "Erik, a Norwegian citizen, moves to Portugal to work.",
        "Sarah, a UK citizen, wants to move to Italy to work.",
        "Lucía, a Spanish citizen, moves to Germany to study.",
        "Kofi, a Ghanaian citizen with a residence permit in Italy, wants to take a job in Austria."
      ]}
    ]},
    {h:"Schengen: travel without border checks", body:[
      "**Answer to Your turn 1.** (1) Yes: Norway takes part through the European Economic Area. (2) No: UK free movement with the EU ended on December 31, 2020. (3) Yes: she is an EU citizen. (4) No: as a non-EU citizen he must follow Austria’s national rules, even though he lives legally in Italy.",
      "Free movement is about the **right to live and work**. The **[[schengen-area|Schengen area]]** is about **border checks**. Its members have removed routine passport checks at the borders between them.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-lup" x="56" y="10" width="276" height="80" rx="8" stroke-width="2"/><text x="194" y="40" text-anchor="middle">In the EU, not in Schengen</text><text class="s" x="194" y="64" text-anchor="middle">Ireland, Cyprus</text><rect class="d-sage" x="56" y="110" width="276" height="80" rx="8" stroke-width="2"/><text x="194" y="140" text-anchor="middle">In both</text><text class="s" x="194" y="164" text-anchor="middle">25 EU countries</text><rect class="d-gold" x="56" y="210" width="276" height="80" rx="8" stroke-width="2"/><text x="194" y="240" text-anchor="middle">In Schengen, not in the EU</text><text class="s" x="194" y="262" text-anchor="middle">Iceland, Liechtenstein,</text><text class="s" x="194" y="280" text-anchor="middle">Norway, Switzerland</text><path class="d-ink" d="M18 14 L10 14 L10 186 L18 186" stroke-width="2" fill="none"/><text x="30" y="104" text-anchor="middle">EU</text><path class="d-ink" d="M44 114 L36 114 L36 286 L44 286" stroke-width="2" fill="none"/><text class="s" x="26" y="232" text-anchor="middle">Sch.</text></svg>', alt:"Three stacked boxes. Top: in the EU, not in Schengen: Ireland and Cyprus. Middle: in both: 25 EU countries. Bottom: in Schengen, not in the EU: Iceland, Liechtenstein, Norway and Switzerland. A bracket on the left marks the top two boxes as the EU; a second bracket marks the bottom two boxes as Schengen.", cap:"The EU and the Schengen area overlap but are not the same (December 2026). Schengen has 29 members."},
      "Bulgaria and Romania became full Schengen members in January 2025. In December 2026 the European Commission said Cyprus was ready to join, but member states had not yet decided. Schengen members may bring back checks at internal borders for a limited time, and several have done so in recent years.",
      {h:"Your turn 2"},
      "Use the diagram. For each trip, write whether a routine passport check is normally expected at the border. The answers are at the start of the next part.",
      {ol:[
        "A train from Paris (France) to Berlin (Germany).",
        "A flight from Madrid (Spain) to Dublin (Ireland).",
        "A drive from Oslo (Norway) to Stockholm (Sweden).",
        "A flight from Athens (Greece) to Nicosia (Cyprus)."
      ]}
    ]},
    {h:"Africa and South America", body:[
      "**Answer to Your turn 2.** (1) No routine check: both in Schengen. (2) Yes: Ireland is outside Schengen. (3) No routine check: Norway and Sweden are both in Schengen, though Norway isn’t in the EU. (4) Yes: Cyprus is not yet in Schengen. Remember that temporary checks can apply.",
      {table:[["Arrangement","Key dates","Main rights"],["ECOWAS (West Africa)","Protocol of 1979","Visa-free entry for up to 90 days; rights to live and set up a business only partly in place"],["Mercosur Residence Agreement (South America)","Signed 2002, in force 2009","A two-year residence and work permit, which can become permanent, based mainly on nationality and a clean record"],["African Union Free Movement Protocol","Adopted January 2018","Entry, residence and setting up a business across Africa; needs 15 ratifications to enter into force"]]},
      "In January 2025 Burkina Faso, Mali and Niger formally left ECOWAS. This raised questions about how free movement with the remaining members will work.",
      "The AU protocol shows the gap between signing and ratifying. Many states have signed it, but by mid-2026 only **4** had ratified it: Mali, Niger, Rwanda, and São Tomé and Príncipe. It needs **15** to enter into force. The AU has **55** member states.",
      {h:"Your turn 3"},
      "Work out (1) the ratifications as a percentage of the 15 needed, and (2) as a percentage of all 55 AU members. Round to one decimal place. The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `4` and tap **Enter**. In A2 type `=A1/15*100` and tap **Enter**. In A3 type `=A1/55*100` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 3: how far from entering into force (practice sheet)"}
    ]},
    {h:"Why states agree, and why they hesitate", body:[
      "**Answer to Your turn 3.** (1) 4 ÷ 15 × 100 = 26.66…, so about **26.7%** of the ratifications needed. (2) 4 ÷ 55 × 100 = 7.27…, so about **7.3%** of AU members.",
      "**Why do states agree?** Common reasons are labor-market needs, regional trade, historical ties and the wish to make cross-border life legal and simpler for traders, families and students. **Why do they hesitate?** Concerns include security, pressure on public services, competition for jobs, and the cost of the identity and border systems that make the rules work.",
      "Research also shows that the law on paper differs from practice. In Mercosur, countries apply the agreement with different fees and conditions. In ECOWAS, researchers have documented informal payments demanded at borders alongside the formal right of entry.",
      "There are other arrangements too. Citizens of the Gulf Cooperation Council states may live and work in each other’s countries. Australia and New Zealand have the Trans-Tasman Travel Arrangement (1973). The East African Community has a common market, and CARICOM lets skilled workers move within the Caribbean.",
      {tip:"Membership of regional bodies and ratification counts change. Check the organization’s own list, with its date, before you cite a number."}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Free movement means no passport checks.","Free movement is about rights to live and work; border-free travel (like Schengen) is a separate arrangement."],["Every EU country is in Schengen.","Ireland and Cyprus are in the EU but not (yet) in Schengen."],["Free movement covers everyone living in the area.","It usually covers citizens of member states, not third-country nationals."],["Signing a protocol puts it into force.","Most treaties need a set number of ratifications first."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["free-movement","schengen-area"]}
    ]}
   ],
   try:[
    {id:"e2u11-l11-x1", after:1, type:"mcq", q:"Tomás is a UK citizen. In 2026 he wants to take a job in the Netherlands. Does EU free movement give him the right to do so?", options:[
      {t:"No: UK free movement with the EU ended on December 31, 2020.", ok:true, why:"Right. Since the end of 2020 UK citizens moving to an EU country follow that country’s rules for non-EU citizens."},
      {t:"Yes: the UK is still in the European Economic Area.", why:"The UK left the EU and is not in the European Economic Area."},
      {t:"Yes, because the Netherlands is in Schengen.", why:"Schengen is about border checks, not the right to work."},
      {t:"Only if he first becomes a Dutch citizen.", why:"He can apply for a work permit under Dutch rules; he doesn’t need citizenship to work."}
    ]},
    {id:"e2u11-l5-x4", after:2, type:"sort", q:"Is each statement about the **European Union** or about the **Schengen area**?", buckets:["EU free movement","Schengen border-free travel"], items:[
      {t:"An Irish citizen moves to Spain to take a job.", b:0, why:"A right to live and work in another member state: EU free movement. (Ireland is in the EU but not in Schengen.)"},
      {t:"A traveler drives from one Schengen country into a neighboring one with no routine passport check at the border.", b:1, why:"No routine checks at internal borders is what Schengen does (members can temporarily reintroduce them)."},
      {t:"A Polish student enrolls at a university in Portugal on the same terms as local students.", b:0, why:"Rights to study and equal treatment come from EU free movement and non-discrimination rules."},
      {t:"Norway, which is not in the EU, has no routine passport checks with Sweden.", b:1, why:"Norway is in Schengen but outside the EU."},
      {t:"An Italian citizen who has worked in Germany for years claims the same social rights as German workers.", b:0, why:"Equal treatment of EU workers is part of free movement law."}
    ]},
    {id:"e2u11-l11-x3", after:3, type:"match", q:"Match each arrangement to its main feature.", pairs:[
      ["ECOWAS protocol (1979)","Visa-free entry for up to 90 days in West Africa","Rights to live and set up a business are only partly in place."],
      ["Mercosur Residence Agreement","A two-year residence and work permit that can become permanent","Signed 2002, in force 2009."],
      ["AU Free Movement Protocol (2018)","Not yet in force: 4 of the 15 ratifications it needs by mid-2026","Many states have signed it but few have ratified."],
      ["EU free movement","Stays over three months need work, study or enough money and health insurance","Set out in a 2004 directive."]
    ]},
    {id:"e2u11-l5-x6", after:3, type:"mcq", q:"A government report says: “Country X has joined a free movement protocol, so its citizens can now live anywhere in the region.” What should you check first?", options:[
      {t:"Whether the protocol is in force and implemented, and which rights it covers", ok:true, why:"Right. The AU Free Movement Protocol, for example, has been adopted and signed by many states but is not in force. By mid-2026 it had 4 of the 15 ratifications it needs."},
      {t:"Nothing: joining a protocol always gives full rights at once", why:"Treaties often need a set number of ratifications to enter into force, and then must be implemented."},
      {t:"Whether the protocol is part of the Schengen area", why:"Schengen is a European border-free area; it has nothing to do with protocols elsewhere."},
      {t:"Whether the UN Security Council has approved it", why:"Regional free-movement protocols don’t need Security Council approval."}
    ]},
    {id:"e2u11-l11-x2", after:4, type:"number", q:"An invented regional protocol needs 15 ratifications to enter into force and has 6. What percentage of the needed ratifications does it have?", answer:40, tol:0.1, unit:"%", why:"6 ÷ 15 = 0.4, and 0.4 × 100 = **40%**.", wrongs:[
      {v:250, tol:0.5, why:"That divides the wrong way round (15 ÷ 6 × 100). Put the part on top."},
      {v:0.4, tol:0.01, why:"You divided correctly but stopped one step early. Multiply by 100."},
      {v:60, tol:0.1, why:"That is the share still missing (9 of 15). The question asks for the share it has."}
    ], hint2:"Percentage = part ÷ whole × 100."}
   ],
   apply:{
    intro:"Check real free-movement rules on official sites. You can stop after either task and come back later.",
    tasks:[
     {t:"Check one free-movement arrangement with the four questions", how:[
       "Choose one: the EU, ECOWAS, Mercosur, the AU protocol, or another you know.",
       "Find its official page (for example au.int for the AU protocol).",
       "Answer the four questions: who is covered, which rights, is it in force, and is there any report on how it works in practice? Note the date of each page."
     ], write:"Arrangement… Who… Which rights… In force?… In practice… Dates…"},
     {t:"Find the current Schengen list", how:[
       "Search the European Commission’s website for “Schengen area” and find the list of members.",
       "Count the members, and note any change since this lesson was written (December 2026), for example Cyprus.",
       "Note whether any member has brought back temporary internal checks, and why."
     ], write:"Number of members… Changes… Temporary checks… Date checked…"}
    ],
    proof:"One arrangement described with the four questions and dated sources, and the current Schengen list with its date."
   },
   read:[
    {book:"imis", where:"Chapter 20 “Migration Governance”", note:"Save the parts on regional governance for when you finish this lesson."}
   ]
  },
  /* ===================== LESSON 12 · Remittances ===================== */
  {id:"e2u11-l12", title:"Remittances: money sent home, and what it costs", minutes:70,
   hook:{q:"The World Bank estimated how much migrants sent home to low- and middle-income countries in 2024. How did that compare with foreign direct investment and official development aid to those countries?", options:["It was a tiny fraction of aid","It was about the same as aid alone","It was larger than foreign direct investment and official aid combined","Nobody measures it"], answer:2, reveal:"**Larger than both combined.** The World Bank estimated about $685 billion in recorded remittances to low- and middle-income countries in 2024, more than foreign direct investment and official aid put together. The true total is higher, because some money travels through informal channels. This lesson explains these flows, why the totals are uncertain, and how to work out what sending money really costs."},
   goals:[
     "Explain what remittances are and report the latest figures with their source and year",
     "Explain why recorded totals understate the true flow",
     "Calculate the true cost of a transfer (fee plus exchange-rate margin) and compare it with the SDG target",
     "Describe the main debates about the effects of remittances"
   ],
   learn:[
    {h:"What remittances are", body:[
      {lead:"Every month, millions of workers abroad send part of their wages home. One transfer is small. Added together, they are among the largest money flows in the world."},
      "[[remittances|Remittances]] are money, and sometimes goods, that migrants send to family or communities, usually in another country. They are private money, earned by workers and spent as families choose: on food, school fees, medicine, housing or a small business. They are not aid, and they don’t pass through governments.",
      "The [[world-bank|World Bank]] estimated about **$685 billion** in recorded remittances to low- and middle-income countries in **2024**, up 5.8 percent from 2023. That was more than foreign direct investment and [[official-development-assistance|official development aid]] combined. The largest receivers by amount were India (about $129 billion), Mexico ($68 billion), China ($48 billion), the Philippines ($40 billion) and Pakistan ($33 billion).",
      "In September 2026, IFAD, a UN agency, reported **$728.6 billion** sent to low- and middle-income countries in **2025**. It estimated that about 220 million migrants support about 1.1 billion family members.",
      "Some countries depend on remittances much more than others. One way to see this is remittances as a **share of GDP**, the total value of what an economy produces in a year. In 2024 the share was about 45 percent in Tajikistan and 38 percent in Tonga.",
      {h:"Your turn 1"},
      "An invented country has a GDP of **$12 billion** and receives **$3 billion** in remittances. What share of GDP are remittances? The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `3` and tap **Enter**. In A2 type `12` and tap **Enter**. In A3 type `=A1/A2*100` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 1: remittances as a share of GDP (practice sheet)"}
    ]},
    {h:"Why the totals are uncertain", body:[
      "**Answer to Your turn 1.** 3 ÷ 12 × 100 = **25%**. A quarter of the value of everything this economy produces arrives as money sent home. You can type the values in billions, because both numbers use the same unit.",
      "Every remittance figure has three limits:",
      {list:[
        "**Recorded transfers only.** Money carried by hand, or sent through informal networks such as hawala, is not fully counted. So the true total is higher.",
        "**The latest year is an estimate.** It is revised later, sometimes by a lot.",
        "**Different producers, different methods.** The World Bank and IFAD publish different totals for different years. Always note who made a figure and which year it covers."
      ]},
      {warn:"Don’t subtract the World Bank’s 2024 figure from IFAD’s 2025 figure to get “growth”. They come from different producers and may be built differently. Compare figures from the same source and edition."}
    ]},
    {h:"What sending money costs", body:[
      "Sending money abroad has two costs: a **fee** and an [[exchange-rate-margin|exchange-rate margin]]. The margin is the gap between the market exchange rate and the less favorable rate the provider gives. Both are usually measured as a percentage of a standard $200 transfer. The route between two countries is called a **corridor**.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="e2u11-l5-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-lup" x="70" y="8" width="200" height="50" rx="8" stroke-width="2"/><text x="170" y="38" text-anchor="middle">Sender pays $200</text><path class="d-ink" d="M170 60 L170 80" stroke-width="2" marker-end="url(#e2u11-l5-a)"/><rect class="d-rose" x="8" y="84" width="156" height="66" rx="8" stroke-width="2"/><text x="86" y="110" text-anchor="middle">Fee</text><text class="s" x="86" y="132" text-anchor="middle">$8 (4%)</text><rect class="d-rose" x="176" y="84" width="156" height="66" rx="8" stroke-width="2"/><text x="254" y="110" text-anchor="middle">Exchange margin</text><text class="s" x="254" y="132" text-anchor="middle">$4 (2%)</text><path class="d-ink" d="M170 152 L170 172" stroke-width="2" marker-end="url(#e2u11-l5-a)"/><rect class="d-sage" x="40" y="176" width="260" height="58" rx="8" stroke-width="2"/><text x="170" y="202" text-anchor="middle">Family receives the value</text><text x="170" y="222" text-anchor="middle">of $188</text><rect class="d-panel" x="8" y="252" width="324" height="98" rx="8" stroke-width="1.5"/><text x="170" y="276" text-anchor="middle">Total cost: $12 = 6% of $200</text><text class="s" x="170" y="300" text-anchor="middle">World average (World Bank): 6.36%</text><text class="s" x="170" y="320" text-anchor="middle">SDG target by 2030: under 3%,</text><text class="s" x="170" y="338" text-anchor="middle">and no corridor above 5%</text></svg>', alt:"A flow from top to bottom. The sender pays $200. Two cost boxes: a fee of $8 (4 percent) and an exchange-rate margin of $4 (2 percent). The family receives the value of $188. A panel at the bottom shows the total cost: $12, which is 6 percent of $200. The World Bank’s world average is 6.36 percent. The SDG target by 2030 is under 3 percent, with no corridor above 5 percent.", cap:"An invented $200 transfer. Fee plus exchange-rate margin is the true cost."},
      "The UN Sustainable Development Goals include a target ([[sustainable-development-goals|SDG]] 10.c): by 2030, cut remittance costs to **less than 3 percent** and remove corridors costing more than 5 percent. The World Bank’s Remittance Prices Worldwide database put the world average at **6.36 percent** in its latest published report (September 2025). So the world is still far from the target. IFAD’s 2026 report found digital services cheaper on average (about 4.6 percent) than non-digital ones (about 7.3 percent)."
    ]},
    {h:"Working out the margin in dollars", body:[
      "The fee is easy to see. The margin is hidden in the exchange rate, so you have to work it out. Compare what the family **should** get at the market rate with what they **do** get, then turn the gap back into dollars.",
      {ex:"Market rate: 100 rupees per dollar. The provider gives 98.\nAt the market rate, $200 is 200 × 100 = 20,000 rupees.\nAt the provider’s rate, the family gets 200 × 98 = 19,600 rupees.\nGap: 20,000 − 19,600 = 400 rupees. In dollars: 400 ÷ 100 = $4.\nAs a share of $200: 4 ÷ 200 × 100 = 2%. (This is the $4 margin in the diagram.)\nShortcut: 200 × (100 − 98) ÷ 100 = $4.", label:"Worked example: turning a rate gap into dollars", mono:true},
      {h:"Your turn 2"},
      "Amara sends **$200**. The provider charges a **$6** fee. The market rate is **50** pesos per dollar, but the provider gives **48.5**. Work out the margin in dollars, the total cost, and the total as a percentage of $200. The answer is at the start of the next part.",
      "Use a calculator or the practice sheet. If the sheet isn’t empty, tap **Clear the sheet** twice. Tap A1, type `200` and tap **Enter**. In A2 type `6`, in A3 type `50` and in A4 type `48.5`, tapping **Enter** after each. In A5 type `=A1*(A3-A4)/A3` and tap **Enter**: this is the shortcut from the worked example, and it gives the margin in dollars. In A6 type `=(A2+A5)/A1*100` and tap **Enter**. When you’re done, tap **‹ Back to the lesson** to come back to this card.",
      {lab:"practice", t:"Your turn 2: the true cost of a transfer (practice sheet)"}
    ]},
    {h:"Comparing providers", body:[
      "**Answer to Your turn 2.** The family gets 200 × 48.5 = 9,700 pesos instead of 10,000: 300 pesos less, which is 300 ÷ 50 = **$6**. Total cost: $6 + $6 = **$12**. As a percentage: 12 ÷ 200 × 100 = **6%**, twice the SDG target.",
      {ex:"Sione sends $200 a month to his parents.\nProvider A: a $5 fee, and a rate 3% worse than the market. Cost: $5 + $6 = $11 (5.5%).\nProvider B: a $9 fee, at the market rate. Cost: $9 (4.5%).\nThe provider with the lower fee is not the cheaper one. Over a year, B saves him 12 × $2 = $24.", label:"Worked example: the lowest fee isn’t always the cheapest"},
      {h:"Your turn 3"},
      "Mei sends **$300** a month. Provider X charges a **$3** fee and a margin of **4%**. Provider Y charges a **$10** fee and a margin of **1%**. Which is cheaper, and by how much over a year? Work it out in your notes or on a calculator. The answer is at the start of the next part."
    ]},
    {h:"What remittances do, and the debates", body:[
      "**Answer to Your turn 3.** X: $3 + 4% of $300 ($12) = **$15** a month. Y: $10 + 1% of $300 ($3) = **$13** a month. Y is cheaper by $2 a month, so **$24** a year.",
      "Researchers find that remittances help families pay for food, schooling, health care and housing. They often hold steady or rise when a disaster hits the home country, when other money dries up.",
      "Debates continue about their wider effects. Some economists argue that large inflows can raise a country’s exchange rate and hurt its exports, or reduce pressure on governments to reform. Others stress that remittances are families’ own money, spent as families choose. Most researchers say the effects depend on the context ({{migration-and-development-hump}}).",
      "Money isn’t the only thing that travels. The sociologist Peggy Levitt used the term **social remittances** for the ideas, practices and skills that move between migrants and their home communities, such as ideas about schooling or women’s work ({{transnationalism}})."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Common mistake","Closer to the truth"],["Remittances are a small side issue.","Recorded remittances to low- and middle-income countries were about $685 billion in 2024 (World Bank)."],["Remittances are a kind of foreign aid.","They are private money earned by workers and spent as families choose."],["The cheapest provider is the one with the lowest fee.","Add the exchange-rate margin to find the true cost."],["Remittance figures are exact.","Informal transfers are missed, and the latest year is an estimate that is revised later."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["remittances","exchange-rate-margin"]}
    ]}
   ],
   try:[
    {id:"e2u11-l12-x3", after:0, type:"mcq", q:"Which of these is a remittance?", options:[
      {t:"A nurse working abroad sends $150 a month to her parents.", ok:true, why:"Right. Money a migrant sends to family in another country is a remittance."},
      {t:"A government gives money to another country to build roads.", why:"That is official aid, from a government, not a private transfer from a migrant."},
      {t:"A company builds a factory in another country.", why:"That is foreign direct investment, not a remittance."},
      {t:"A tourist spends money in hotels abroad.", why:"That is spending by a visitor, not money a migrant sends home."}
    ]},
    {id:"e2u11-l5-x7", after:1, type:"mcq", q:"Which statement about remittances is best supported by the World Bank’s figures?", options:[
      {t:"Recorded remittances exceeded foreign investment and aid combined.", ok:true, why:"Right. Recorded remittances to low- and middle-income countries were about $685 billion in 2024, more than foreign direct investment and aid combined, and the true total is higher. That is the estimate of the World Bank and KNOMAD (December 2024); informal transfers aren’t fully recorded."},
      {t:"Remittances mostly go from poor countries to rich ones.", why:"The large recorded flows go to low- and middle-income countries."},
      {t:"The global average cost of sending money has already reached the 3 percent SDG target.", why:"The World Bank’s latest world average was 6.36 percent, more than double the target."},
      {t:"Remittances are counted exactly, so the figures never change.", why:"Figures for recent years are estimates that are revised later. Informal transfers are missed."}
    ]},
    {id:"e2u11-l5-x5", after:4, type:"number", q:"Amara sends $200. The provider charges a $7 fee. The market rate is 100 pesos per dollar, but the provider gives 97 pesos per dollar. What is the total cost of the transfer as a **percentage** of $200?", answer:6.5, tol:0.05, unit:"%", why:"Fee: $7. Exchange margin: the family gets 200 × 97 = 19,400 pesos instead of 20,000, a loss of 600 pesos = $6. Total cost: $7 + $6 = $13. As a share: 13 ÷ 200 = 0.065 = **6.5 percent**, more than double the SDG target of 3 percent.", wrongs:[
      {v:3.5, tol:0.05, why:"That counts only the fee ($7 ÷ 200). The worse exchange rate is a hidden cost too."},
      {v:3, tol:0.05, why:"That is only the exchange-rate margin (3 percent). Add the $7 fee."},
      {v:13, tol:0.05, why:"$13 is the cost in dollars. The question asks for a percentage of $200."}
    ], hint2:"Work out the margin in dollars: how many pesos are lost, divided by 100 pesos per dollar. Then add the fee and divide by 200."},
    {id:"e2u11-l12-x1", after:5, type:"number", q:"Kenji sends $400 a month. Provider P charges a $4 fee and a 3% margin. Provider Q charges a $9 fee and a 1% margin. How many dollars a **year** does he save by using the cheaper one?", answer:36, tol:0, unit:"$", why:"P: $4 + 3% of $400 ($12) = $16 a month. Q: $9 + 1% of $400 ($4) = $13 a month. Q saves $3 a month, so 12 × $3 = **$36** a year.", wrongs:[
      {v:3, tol:0, why:"That is the saving for one month. Multiply by 12 for a year."},
      {v:60, tol:0, why:"That compares only the fees ($9 − $4 = $5, × 12), and picks the wrong provider. Add the margins: P costs $16 and Q costs $13."},
      {v:96, tol:0, why:"That compares only the margins ($12 − $4 = $8, × 12). Add the fees too."}
    ], hint2:"For each provider: fee + margin % of $400. Compare the monthly totals, then multiply by 12."},
    {id:"e2u11-l12-x2", after:5, type:"spot", q:"A news paragraph about remittances. Tap each claim that is **inaccurate**.", ask:"inaccurate", parts:[
      {t:"IFAD reported that migrants sent $728.6 billion to low- and middle-income countries in 2025.", flag:false, why:"Accurate: IFAD’s September 2026 report."},
      " ",
      {t:"This total counts every dollar sent, including cash carried by hand.", flag:true, why:"Inaccurate. Recorded totals miss much informal money, such as cash carried by hand."},
      " ",
      {t:"The world average cost has already fallen below the 3% target.", flag:true, why:"Inaccurate. The World Bank’s latest world average was 6.36%, more than twice the target."},
      " ",
      {t:"Digital transfers are often cheaper than sending cash through an agent.", flag:false, why:"Accurate: IFAD found about 4.6% for digital and 7.3% for non-digital services on average."},
      " ",
      {t:"Remittances are a form of foreign aid paid by governments.", flag:true, why:"Inaccurate. They are private money earned by migrant workers."}
    ]}
   ],
   apply:{
    intro:"Use free official tools to look at real remittance costs. You don’t need to send any money or create any account. You can stop after either task and come back later.",
    tasks:[
     {t:"Trace a remittance corridor’s cost", how:[
       "Open the World Bank’s Remittance Prices Worldwide website (remittanceprices.worldbank.org).",
       "Choose a sending and a receiving country (a corridor) that interests you.",
       "Note the average total cost for sending $200, the cheapest and the most expensive options listed, and the date of the data. Compare them with the SDG target of 3 percent."
     ], write:"Corridor… Average cost and date… Cheapest… Most expensive… Compared with 3%…"},
     {t:"Check one remittance figure in the news", how:[
       "Find one news story that gives a remittance figure.",
       "Trace it to the original source (World Bank, IFAD, IOM or a central bank).",
       "Note the figure, the year it covers, the producer, and whether the story reported it correctly."
     ], write:"Figure in the news… Source… Year covered… Reported correctly?…"}
    ],
    proof:"One corridor’s costs, with a date and a comparison with the SDG target, and one remittance figure traced to its source."
   },
   read:[
    {book:"imis", where:"Chapter 19 “Migration and Development”", note:"For the debates about remittances and development."},
    {book:"wmr", where:"Part I (key data and information on migration and migrants)", note:"For current figures on remittances, with their sources."}
   ]
  }
  ],
  checkpoint:["e2u11-q05","e2u11-q02","e2u11-q11","e2u11-q17","e2u11-q20","e2u11-q22","e2u11-q30","e2u11-q33","e2u11-q35","e2u11-q38","e2u11-q41","e2u11-q44"],
  cpBank:[
   {id:"e2u11-cp01", lesson:"e2u11-l1", level:1, q:"Ana, a citizen of Country P, has lived abroad for 20 years. She now wants to move back to P. Under human rights law, can P refuse to let her return?", options:[
     {t:"Yes: after 20 years away, P may treat her like a foreigner", why:"Ana is not a foreigner in P. Human rights law protects every person’s right to return to their own country."},
     {t:"No: she has a right to return to her own country", ok:true, why:"Correct. UDHR Article 13 and ICCPR Article 12 protect everyone’s right to leave any country and to return to their own, however long they have been away."},
     {t:"Only if she first gets a visa from P", why:"A citizen doesn’t need a visa to enter her own country. Visas are permissions states give to non-nationals."},
     {t:"Only if she was also born in P", why:"The right to return depends on it being her own country, through her citizenship, not on where she was born."}]},
   {id:"e2u11-cp02", lesson:"e2u11-l2", level:1, q:"Kai is born in Country Z, which gives citizenship only by descent. Both his parents are citizens of Country W, which passes citizenship from parent to child wherever the child is born. Which citizenship does Kai most likely have?", options:[
     {t:"Z’s, because he was born there", why:"Z gives citizenship only by descent (jus sanguinis), so birth on its territory isn’t enough."},
     {t:"Both, because birth and descent always add up", why:"Kai would hold both only if Z gave citizenship by birth. It doesn’t."},
     {t:"None: he is stateless", why:"Kai isn’t left in a gap. W’s rule of descent covers him, because his parents are W’s citizens."},
     {t:"W’s, through his parents (jus sanguinis)", ok:true, why:"Right. W passes citizenship from parent to child wherever the child is born, so Kai is a citizen of W by descent."}]},
   {id:"e2u11-cp03", lesson:"e2u11-l9", level:1, q:"A group of residents in a small town raises money and agrees to help a refugee family with housing, schooling and jobs for their first year after arrival. What is this an example of?", options:[
     {t:"Community sponsorship", ok:true, why:"Yes. In community sponsorship, groups of residents support a refugee family’s arrival. It is a complementary pathway. It adds routes beyond the limited resettlement places."},
     {t:"Voluntary repatriation", why:"Voluntary repatriation is refugees returning home by free choice once it is safe. This family is arriving in a new country."},
     {t:"Temporary protection", why:"Temporary protection is quick, group-based protection for a limited time during mass arrivals. It is not organized by local residents."},
     {t:"Externalization", why:"Externalization is a state acting beyond its borders to prevent or manage arrivals. This is local support for a family that has arrived."}]},
   {id:"e2u11-cp04", lesson:"e2u11-l6", level:2, q:"Lior’s passport lets him visit Country K without a visa for short trips. But before he flies, K requires him to fill in an online form and receive approval. What is this?", options:[
     {t:"A residence permit", why:"A residence permit sets out how long someone may stay and what they may do on a longer stay. Lior is making a short visit."},
     {t:"A visa on arrival at the airport", why:"A visa on arrival is given at the border. Lior’s approval comes online before he travels."},
     {t:"Online travel permission (such as the ESTA, eTA or ETA)", ok:true, why:"Correct. Some destinations ask visa-free travelers to get online travel permission before flying. It is quicker than a visa but still a check before travel."},
     {t:"The visa waiver arrangement itself", why:"The visa waiver is what lets Lior visit without a visa. The extra online approval that visa-free travelers must get before flying is a separate check."}]},
   {id:"e2u11-cp05", lesson:"e2u11-l7", level:2, q:"Meera holds an “Overseas Citizen” card from her parents’ country of origin. It gives her long-term visa rights there, but not the right to vote. Is she a citizen of that country?", options:[
     {t:"Yes, because the word “citizen” is on the card", why:"The name can mislead. What matters is whether the status gives an unconditional right to live in the country and to vote."},
     {t:"Yes, because her family’s ancestry in that country makes her a citizen", why:"Ancestry may open an easier route, but each state decides who its nationals are. Ancestry alone doesn’t make someone a citizen."},
     {t:"No: a visa status without the vote falls short of citizenship", ok:true, why:"Right. “Overseas citizenship” statuses can sound like citizenship but usually aren’t. Check for the vote and an unconditional right to live there; this card gives neither."},
     {t:"No, because nobody may hold rights in two countries", why:"Many countries accept dual citizenship, and statuses like this give rights in a second country. The question is whether this card is citizenship."}]},
   {id:"e2u11-cp06", lesson:"e2u11-l3", level:2, q:"Joseph flees across a border from a region where a foreign army’s invasion has caused widespread disorder. Nobody targeted him personally. He reaches an African country that is party to the OAU Refugee Convention. Which statement fits best?", options:[
     {t:"He cannot be a refugee anywhere, because no one targeted him", why:"The 1951 definition may not cover him. But the OAU Convention adds people who flee external aggression or events that seriously disturb public order."},
     {t:"He can qualify under the OAU Convention’s wider definition", ok:true, why:"Correct. Article I(2) adds people who flee external aggression, occupation, foreign domination or events that seriously disturb public order."},
     {t:"He qualifies under the 1951 Convention, so the OAU text isn’t needed", why:"The 1951 definition needs a well-founded fear of persecution for one of five reasons. Fleeing general disorder may not meet that test."},
     {t:"He is an internally displaced person", why:"IDPs haven’t crossed an international border. Joseph has left his country."}]},
   {id:"e2u11-cp07", lesson:"e2u11-l4", level:2, q:"A sudden war sends a million people into neighboring countries within weeks. A regional bloc gives them group protection for a limited period, without examining each claim first. What tool is this?", options:[
     {t:"Resettlement", why:"Resettlement is the selected transfer of refugees to a third country that admits them permanently. This is quick protection in the countries they reached."},
     {t:"Subsidiary protection", why:"Subsidiary protection is decided case by case for individuals who don’t meet the 1951 definition. Here no individual claims are examined first."},
     {t:"Local integration", why:"Local integration is a durable solution with secure long-term status. This protection is for a limited time."},
     {t:"Temporary protection", ok:true, why:"Yes. Temporary protection gives quick, group-based protection for a limited time during mass arrivals, as the EU did in March 2022."}]},
   {id:"e2u11-cp08", lesson:"e2u11-l12", level:2, q:"Sending $200 costs a $4 fee plus an exchange-rate margin of 2%. What is the total cost as a percentage of $200, and how does it compare with SDG target 10.c?", options:[
     {t:"2%; already below the 3% target, so the goal is met", why:"This counts only the margin. Add the $4 fee: $4 + $4 = $8, which is 4% of $200."},
     {t:"4%; above the 3% target, below the 5% level", ok:true, why:"Correct. The margin is 2% of $200 = $4; with the $4 fee the total is $8, or 4%. SDG 10.c aims for under 3% and no corridors above 5%."},
     {t:"6%; above both the 3% target and the 5% level", why:"Check the sum: $4 fee + $4 margin = $8, which is 4% of $200, not 6%."},
     {t:"$4; the fee is the only real cost", why:"The exchange-rate margin is also a cost. The true cost is the fee plus the margin."}]},
   {id:"e2u11-cp09", lesson:"e2u11-l8", level:3, q:"Country R says: “There is no right to enter our country, so we may turn back any boat at sea, even if people on board say they fear persecution.” What is the best answer?", options:[
     {t:"R is right: a state’s power over its borders has no limits", why:"Border control is a sovereign power, but international law limits it. Non-refoulement is one of the clearest limits."},
     {t:"R is wrong: everyone has a right to enter any country they choose", why:"There is no general right to enter another country. The problem with R’s claim lies elsewhere."},
     {t:"There is no general right to enter. But non-refoulement bars returning refugees to persecution in any way, including at sea", ok:true, why:"Right. Article 33 covers return “in any manner whatsoever”, and it applies wherever a state exercises control, as in *Hirsi Jamaa v. Italy*."},
     {t:"Non-refoulement applies only once people are inside the country’s territory", why:"It applies at the border and wherever a state exercises control, including at sea."}]},
   {id:"e2u11-cp10", lesson:"e2u11-l3", level:3, q:"Nadia was born stateless in Country S and has always lived there. She faces persecution in S because of her religion, and flees to Country T. Can she be a refugee under the 1951 Convention?", options:[
     {t:"No: only people who hold a nationality can be refugees under the Convention", why:"The definition clearly covers people who have no nationality and are outside the country where they used to live."},
     {t:"Yes: the definition also covers stateless people who fear persecution", ok:true, why:"Correct. It covers stateless people who are outside the country where they used to live and who fear persecution for a Convention reason. Religion is one of the five reasons, and for a stateless person the test looks at the country where she habitually lived."},
     {t:"She is an internally displaced person", why:"Nadia has crossed into Country T, so she isn’t internally displaced."},
     {t:"She automatically becomes a citizen of T on arrival", why:"Citizenship rules are set by each state. Arriving in T doesn’t make her a citizen, though T may make naturalization easier for refugees later."}]},
   {id:"e2u11-cp11", lesson:"e2u11-l4", level:3, q:"There are serious reasons to believe an asylum applicant committed war crimes. He would face a real risk of torture if sent home. What follows?", options:[
     {t:"He must be recognized as a refugee, because he fears serious harm", why:"Article 1F excludes people when there are serious reasons to believe they committed war crimes. This is true even if they fear persecution."},
     {t:"Once excluded, he can be sent anywhere, including home", why:"Exclusion from refugee status doesn’t remove all protection. The ban on return to torture has no exceptions."},
     {t:"He is excluded because of his nationality", why:"Exclusion is decided case by case on serious reasons about a person’s own acts. It is never a list of nationalities."},
     {t:"He is excluded from refugee status, but the Convention against Torture still bars returning him to torture", ok:true, why:"Right. Article 1F stops the regime protecting perpetrators, but human rights law, such as the Convention against Torture, bans return to a real risk of torture without exception."}]},
   {id:"e2u11-cp12", lesson:"e2u11-l11", level:3, q:"Lukas, a Norwegian citizen, moves to Portugal for a job. Later he drives from Spain into France with no passport check. Then he flies to Ireland, where his passport is checked. Which explanation is correct?", options:[
     {t:"Norway is a full member of the EU, so all three trips are covered by exactly the same EU rules", why:"Norway is outside the EU. It takes part in EU free movement and is in the Schengen area."},
     {t:"Free movement covers his job and Schengen covers his drive, but Ireland is outside Schengen", ok:true, why:"Correct. Schengen removes routine checks between Spain and France, and Ireland checks his passport because it is not in Schengen. EU free movement extends to Norway, so he may work in Portugal. Border-free travel is the separate Schengen arrangement, which Ireland is not part of."},
     {t:"Ireland checks his passport because it isn’t in the EU", why:"Ireland is in the EU. It checks passports because it is outside the Schengen area."},
     {t:"Free movement means no passport checks anywhere in Europe", why:"Free movement is about rights to live and work. Removing passport checks is a separate arrangement, Schengen, which not every country joins."}]}
  ],
  codex:[
   {id:"borders-and-sovereignty", title:"Borders, passports and visas", aka:["border control","passport","visa","right to leave","carrier sanctions","border securitization","mobility divide"], tags:["migration studies","borders","governance"],
    summary:"What borders do, why controlling entry is tied to sovereignty and limited by law, and how passports, visas and border securitization work.",
    levels:{
     starter:[
      "A **border** is where one state’s territory ends and another’s begins, together with the rules, people and technology that control movement across it. It works like the walls and reception desk of a large building: it marks the edge, decides who comes in and sets rules for visitors.",
      "Deciding who may enter is part of a state’s **sovereignty** ({{sovereignty}}). But it has limits: states may not send refugees back to persecution, must let their own citizens return, and must respect human rights at the border.",
      "A **passport** proves your identity and nationality; your own state issues it. A **visa** is permission from the destination to travel and ask to be admitted for a purpose and time; in most countries the officer at the border still decides.",
      {key:"You have a right to leave any country and to return to your own, but no general right to enter someone else’s."}
     ],
     builder:[
      "The Universal Declaration of Human Rights (Article 13) and the International Covenant on Civil and Political Rights (Article 12) protect the right to leave any country and to enter one’s own. Article 14 of the Declaration adds the right to seek asylum. There is no general right to enter other states.",
      "Border control happens in three zones: **before travel** (visas, online travel permission, airline document checks backed by carrier sanctions), **at the line** (passport control, biometrics, patrols) and **inside the country** (residence permits, work and housing checks).",
      "**History.** Passports were rarely checked in much of Europe before 1914, though some states kept controls and some groups were targeted. The First World War made them compulsory. A League of Nations conference in Paris in 1920 set a standard booklet (32 pages, 15.5 × 10.5 cm). The Nansen passport (1922) gave refugees without valid passports an identity certificate, used by about 450,000 people. ICAO standards later made passports machine-readable, and many now carry chips.",
      "**Passport indexes** rank passports by how many destinations their holders can enter without a visa in advance. They are made by private firms, use different methods and change often. Research describes a **global mobility divide**: visa-free travel has grown mostly for citizens of richer countries."
     ],
     pro:[
      "**Border securitization** applies the Copenhagen School’s securitization framework ({{security-studies}}) to migration. Jef Huysmans’s 2000 article on the European Union traced how migration was linked to crime, terrorism and threats to welfare and identity. Critical border studies also stress that borders are increasingly **delocalized**: carried out by consulates, airlines, databases and private actors, and inside states through checks on work, housing and services.",
      "Arguments in public debate run in both directions. Some stress that screening and enforcement are needed to detect genuine threats, counter smuggling networks and keep public confidence in a managed system. Others argue that security framing stigmatizes migrants and refugees, encourages riskier routes and diverts attention from legal pathways. IOM’s Missing Migrants Project, which began counting in 2014, records deaths and disappearances on migration routes, while noting that its figures are minimum estimates.",
      "Legal limits on border control include non-refoulement ({{non-refoulement}}), the right of nationals to enter their own country, the best interests of the child, the prohibition of collective expulsion in some regional systems, and duties to rescue people in distress at sea under the law of the sea.",
      "On data: when using a passport index, record the company, edition, date and method (for example, whether visas on arrival and electronic authorizations count as visa-free). For academic work on visa policy, researchers use datasets such as the DEMIG VISA database, and the 2015 study by Steffen Mau and colleagues on the mobility divide."
     ]
    },
    related:["citizenship","refugee-law","externalisation-and-detention","free-movement-regimes","sovereignty","security-studies"],
    read:[{book:"imis", where:"Chapter 20 “Migration Governance”"},{book:"imis", where:"Chapter 12 “Irregular Migration”"}],
    sources:[{t:"UN Today: The world’s most traveled document (history of the passport and the Nansen passport)", url:"https://untoday.org/the-worlds-most-travelled-document/"},{t:"ICAO: Doc 9303, Machine Readable Travel Documents", url:"https://www.icao.int/publications/pages/publication.aspx?docnum=9303"}],
    checked:"2026-11"},

   {id:"citizenship", title:"Citizenship and nationality", aka:["nationality","jus soli","jus sanguinis","naturalization","dual citizenship","denizenship","birthright citizenship"], tags:["migration studies","citizenship","governance"],
    summary:"The legal bond between a person and a state: how it is given at birth (soil or descent), gained later (naturalization), held twice (dual citizenship) or approached by long-term residents (denizenship).",
    levels:{
     starter:[
      "**Citizenship** (in international law usually called **nationality**) is membership of a state. It usually brings the right to live in the country without conditions, to vote and to hold its passport.",
      "Countries give it at birth in two main ways. **Jus soli** (“right of the soil”) gives it to children born on the territory. **Jus sanguinis** (“right of blood”) passes it from parents. Most of the Americas use jus soli; most other countries rely mainly on descent, often with some birthplace rules added.",
      "Adults can become citizens later through **naturalization**, usually after years of lawful residence, often with language and civics tests.",
      "Some people hold two citizenships (**dual citizenship**). Some hold none: they are stateless ({{statelessness}}).",
      {key:"Each state decides who its citizens are, within limits set by international law."}
     ],
     builder:[
      "The principle that each state determines its own nationals appears in Article 1 of the 1930 Hague Convention on nationality. Article 15 of the Universal Declaration adds that everyone has a right to a nationality and no one may be arbitrarily deprived of it.",
      {table:[["Rule","Examples (check current law)"],["Unconditional jus soli","Argentina, Brazil, Canada, Mexico and most of the Americas"],["Conditional jus soli","Australia (since 1986), Germany (since 2000), Ireland (since 2005), the UK (since 1983), New Zealand (since 2006)"],["Mainly jus sanguinis","China, Japan, and many states in Asia, Africa and Europe; India since its 1987 and 2004 changes depends mainly on parents"]]},
      "**Naturalization** conditions vary: for example three of the last five years in Canada, five years in Germany (after a 2024 reform; a three-year fast route was abolished in October 2025), usually five years in Japan, ten years in Switzerland. Refugees are meant to get easier access (1951 Convention, Article 34).",
      "**Dual citizenship** is now accepted by most states in at least some cases (examples: Mexico since 1998, the Philippines since 2003, Kenya since 2010, Ghana, Germany since 2024), while China does not recognize it, Japan expects a choice, and India offers Overseas Citizenship of India instead.",
      "**Denizenship** (Tomas Hammar, 1990) names the status of long-term residents who have many rights but not full citizenship."
     ],
     pro:[
      "Researchers compare nationality laws using the GLOBALCIT observatory’s databases, which code modes of acquisition and loss country by country. Two long-term trends stand out: wider acceptance of dual citizenship since the late 20th century, and, in several former jus soli countries outside the Americas, a move to conditional jus soli (UK 1983, Australia 1986, India 1987 and 2004, Ireland 2005, New Zealand 2006). Germany moved the other way in 2000 and 2024.",
      "In the United States, a January 2025 executive order sought to limit birthright citizenship under the Fourteenth Amendment (1868) for children of parents present unlawfully or temporarily. On June 30, 2026, the Supreme Court (*Trump v. Barbara*, 6–3) held that such children are citizens at birth, so the order cannot be applied. Political debate about the rule continues.",
      "Gender discrimination in nationality laws, where mothers cannot pass nationality to children on equal terms with fathers, remains in a minority of countries (UNHCR has counted about two dozen) and is a recognized cause of statelessness. CEDAW Article 9 requires equal rights.",
      "**Citizenship by investment** schemes, in which states grant citizenship in return for a large investment or payment, raise debates about the meaning of membership. In April 2025 the Court of Justice of the EU ruled (*Commission v Malta*) that Malta’s scheme breached EU law: granting nationality in what amounts to a commercial transaction is incompatible with the special relationship of solidarity and good faith between a member state and its nationals, on which EU citizenship rests.",
      "Political theorists debate whether long-term residents should gain the vote through easier naturalization or through residence-based voting rights. Some states already extend voting to non-citizens: EU citizens in local elections in other member states, permanent residents in New Zealand’s national elections, and foreign residents after five years in Chile."
     ]
    },
    related:["borders-and-sovereignty","statelessness","refugee-law","free-movement-regimes","the-state"],
    read:[{book:"imis", where:"Chapter 22 “Citizenship & Migration”"}],
    sources:[{t:"GLOBALCIT: Global Citizenship Observatory (citizenship law database)", url:"https://globalcit.eu/"},{t:"Convention and Protocol relating to the Status of Refugees (UN Digital Library), for Article 34", url:"https://digitallibrary.un.org/record/556508"}],
    checked:"2026-11"},

   {id:"refugee-law", title:"Refugee law: the 1951 Convention and regional instruments", aka:["1951 Refugee Convention","1967 Protocol","refugee definition","OAU Refugee Convention","Cartagena Declaration","Common European Asylum System","Pact on Migration and Asylum","cessation","exclusion"], tags:["migration studies","refugees","international law"],
    summary:"The treaties and declarations that define who is a refugee and what protection they receive, from the 1951 Convention and 1967 Protocol to African, Latin American and European rules.",
    levels:{
     starter:[
      "The **1951 Refugee Convention** defines a refugee as someone outside their country who has a well-founded fear of being persecuted for reasons of race, religion, nationality, membership of a particular social group or political opinion, and who cannot or, because of that fear, will not use their own country’s protection.",
      "At first it covered only events before 1951, and states could limit it to Europe. The **1967 Protocol** removed those limits. As of November 2026, 149 states are party to one or both (UN Treaty Collection).",
      "The Convention’s most important rule is **non-refoulement**: refugees must not be sent back to places where their life or freedom would be threatened ({{non-refoulement}}).",
      "Africa and Latin America added wider definitions that also cover people fleeing war and serious public disorder.",
      {key:"A refugee is a person already in need of international protection; recognition confirms this status, it doesn’t create it."}
     ],
     builder:[
      "**Timeline.** UNHCR began work on January 1, 1951; the Convention was adopted on July 28, 1951 (in force 1954); the Protocol dates from 1967. UNHCR’s Handbook explains that recognition is **declaratory**.",
      "**The five tests**: outside the country; well-founded fear; persecution (serious harm, by state or non-state actors where the state fails to protect); one of five Convention grounds; no available protection at home.",
      "**Rights** (Articles 3–34) include non-discrimination, access to courts, education, public relief, work, identity papers and travel documents, and protection from penalties for irregular entry (Article 31).",
      "**Cessation** (Article 1C) ends status when protection is no longer needed (for example voluntary re-establishment or fundamental, lasting change in the country). **Exclusion** (Article 1F) denies status where there are serious reasons to believe a person committed crimes against peace, war crimes, crimes against humanity, serious non-political crimes before admission, or acts contrary to UN purposes.",
      {table:[["Regional instrument","What it adds"],["OAU Convention (1969, in force 1974)","External aggression, occupation, foreign domination, events seriously disturbing public order; ban on rejection at the frontier; voluntary repatriation"],["Cartagena Declaration (1984)","Generalized violence, foreign aggression, internal conflicts, massive human rights violations; non-binding but widely written into national law"],["EU asylum law","Common standards, subsidiary protection and responsibility rules; the 2024 Pact applies from June 12, 2026"]]}
     ],
     pro:[
      "Several major host states are not parties, including Bangladesh, India, Jordan, Lebanon, Malaysia, Pakistan and Thailand; protection there relies on national practice, memoranda with UNHCR and customary law. Türkiye maintains the Convention’s geographic limitation, protecting most non-European refugees under national law (including temporary protection).",
      "Interpretation of “particular social group” has expanded through national case law and UNHCR guidelines to include, in many jurisdictions, groups defined by sexual orientation, gender identity and some gender-based harms. “Persecution” is not defined in the Convention; it is read through human rights law.",
      "Article 1D concerns people receiving protection or assistance from other UN agencies (in practice Palestine refugees assisted by UNRWA), and Article 1E people treated as nationals in their country of residence. Exclusion is applied individually with procedural safeguards.",
      "The EU **Pact on Migration and Asylum**, adopted in May 2024 and applicable from June 12, 2026, includes screening at external borders, a wider use of border procedures, a revised Eurodac database, a regulation replacing the Dublin system and a permanent solidarity mechanism. Supporters stress speed and fairer sharing among member states; critics, including many NGOs, warn about safeguards and detention at borders. Denmark has an opt-out from EU asylum law, though it applies some responsibility and Eurodac rules through separate agreements with the EU.",
      "Asia-Pacific and the Middle East have no regional refugee treaty in force; the Bali Process (2002) addresses smuggling and trafficking. The AU’s Kampala Convention (2009, in force 2012) is the first binding regional treaty on internally displaced persons."
     ]
    },
    related:["non-refoulement","refugees-and-displacement","global-compacts","externalisation-and-detention","human-rights-regime","international-law"],
    read:[{book:"imis", where:"Chapter 9 “Humanitarian Migration”"}],
    sources:[{t:"Convention and Protocol relating to the Status of Refugees (UN Digital Library)", url:"https://digitallibrary.un.org/record/556508"},{t:"OAU Convention Governing the Specific Aspects of Refugee Problems in Africa (AfricanLII text)", url:"https://africanlii.org/en/akn/aa-au/act/convention/1969/specific-aspects-of-refugee-problems-in-africa/eng@1969-09-10/publication"},{t:"European Commission: Pact on Migration and Asylum enters into application on 12 June 2026", url:"https://malta.representation.ec.europa.eu/news/pact-migration-and-asylum-enters-application-12-june-2026-06-11_en"}],
    checked:"2026-12"},

   {id:"non-refoulement", title:"Non-refoulement", aka:["Article 33","no return to danger","refoulement","chain refoulement"], tags:["migration studies","refugees","international law","human rights"],
    summary:"The rule that no one may be sent back to a place where they face persecution, torture or other serious harm: the cornerstone of refugee protection.",
    levels:{
     starter:[
      "**Non-refoulement** comes from the French *refouler*, to push back. It means a state must not send a person to a place where their life or freedom would be threatened.",
      "Article 33 of the 1951 Refugee Convention says no state shall “expel or return (‘refouler’) a refugee in any manner whatsoever” to such a place.",
      "It protects people who are still waiting for a decision, because refugees are refugees before they are recognized. It applies at the border as well as inside the country.",
      "Human rights law adds a stricter version: no one may be returned to a real risk of torture, with no exceptions.",
      "It doesn’t force a state to grant asylum or citizenship. It only forbids sending someone into danger, which in practice means the person must be allowed to stay safely while their case is decided.",
      {key:"Whatever a state decides about admitting someone, it must not send them back to persecution or torture."}
     ],
     builder:[
      "**Scope.** “In any manner whatsoever” covers expulsion, deportation, rejection at the frontier and indirect return through a third country that would send the person on (**chain refoulement**). It applies wherever a state exercises jurisdiction, including on the high seas: in *Hirsi Jamaa v. Italy* (2012) the European Court of Human Rights found violations when people intercepted at sea were returned to Libya.",
      "**Exceptions.** Article 33(2) allows return of a refugee who is a danger to the security of the country, or who, after conviction for a particularly serious crime, is a danger to the community. These exceptions are read narrowly.",
      "**Human rights law.** Article 3 of the Convention against Torture bans return to a real risk of torture absolutely. The UN Human Rights Committee reads the ICCPR (Articles 6 and 7) as banning return to a real risk of irreparable harm, and the European Court applies Article 3 of the European Convention (*Soering v. UK*, 1989; *Chahal v. UK*, 1996).",
      "**Regional law.** The OAU Convention (Article II(3)) explicitly bans rejection at the frontier.",
      "**Who is protected.** Article 33 protects refugees, including those not yet recognized. Human rights law protects everyone, including people excluded from refugee status and people who are not refugees at all, from return to torture or comparable serious harm. That is why a refusal of refugee status does not by itself make a return lawful."
     ],
     pro:[
      "UNHCR’s position, shared by many scholars, is that non-refoulement is part of **customary international law**, binding all states whether or not they are party to the Convention. Some writers argue that the prohibition of refoulement to torture has the status of a peremptory norm ([[jus-cogens]]); others are more cautious.",
      "Practical tensions arise with **safe third country** rules (sending applicants to another state said to be safe), accelerated border procedures, interception at sea and offshore processing. The legal test is whether the person faces a real risk of serious harm or onward refoulement, assessed individually with access to a remedy.",
      "Non-refoulement does not oblige a state to grant asylum or a particular status; it obliges it not to return. In practice, however, a person who cannot be returned needs some lawful status, which is one reason complementary protection developed.",
      "Courts have also set limits in politically prominent cases: the UK Supreme Court in November 2023 held that the Rwanda arrangement was unlawful on the evidence then before it, because of a real risk of onward refoulement. Assessments of such risks change as facts change, which is why decisions are tied to the evidence at a given time.",
      "For research or debate, keep three questions apart: Does the person face a real risk of serious harm on return? Is any third country safe for them, including from onward return? And does the state have jurisdiction over them at the moment of the action, for example on a ship or at a border fence?"
     ]
    },
    related:["refugee-law","externalisation-and-detention","borders-and-sovereignty","human-rights-regime","international-law"],
    read:[{book:"imis", where:"Chapter 9 “Humanitarian Migration”"}],
    sources:[{t:"Convention and Protocol relating to the Status of Refugees (UN Digital Library)", url:"https://digitallibrary.un.org/record/556508"},{t:"OAU Convention Governing the Specific Aspects of Refugee Problems in Africa (AfricanLII text)", url:"https://africanlii.org/en/akn/aa-au/act/convention/1969/specific-aspects-of-refugee-problems-in-africa/eng@1969-09-10/publication"}],
    checked:"2026-11"},

   {id:"global-compacts", title:"The Global Compacts (2018)", aka:["Global Compact for Migration","GCM","Global Compact on Refugees","GCR","New York Declaration","International Migration Review Forum","Global Refugee Forum"], tags:["migration studies","governance","United Nations"],
    summary:"Two non-binding UN frameworks from 2018: the Global Compact for Safe, Orderly and Regular Migration and the Global Compact on Refugees.",
    levels:{
     starter:[
      "In 2016 the UN General Assembly adopted the New York Declaration for Refugees and Migrants. It led to two **Global Compacts**, agreed in December 2018.",
      "The **Global Compact for Migration** (GCM) covers migration in all its forms, with 23 objectives, from better data to fair recruitment, saving lives and cheaper remittances.",
      "The **Global Compact on Refugees** (GCR) aims to share the responsibility for refugees more fairly, especially with the low- and middle-income countries that host most of them.",
      "Neither is a treaty. They are political commitments that states can be reminded of, not laws a court enforces.",
      "Think of them as a shared to-do list that almost every government helped write: no one can be fined for skipping an item, but progress is reviewed in public every few years.",
      {key:"The compacts set shared goals for cooperation; they don’t override national migration policy."}
     ],
     builder:[
      {table:[["","GCM","GCR"],["Adopted","Marrakech, Dec 10, 2018; endorsed by the General Assembly Dec 19, 2018","Affirmed by the General Assembly Dec 17, 2018"],["Vote","152 for, 5 against, 12 abstentions","181 for, 2 against, 3 abstentions"],["Content","23 objectives","4 objectives plus a program of action"],["Follow-up","International Migration Review Forum every four years (2022, 2026)","Global Refugee Forum every four years (2019, 2023)"]]},
      "The five states voting against the GCM were the Czech Republic, Hungary, Israel, Poland and the United States. The United States and Hungary voted against the GCR; the Dominican Republic, Eritrea and Libya abstained.",
      "The GCR’s four objectives are to ease pressures on host countries, enhance refugee self-reliance, expand access to third-country solutions, and support conditions in countries of origin for return in safety and dignity.",
      "The GCM reaffirms “the sovereign right of States to determine their national migration policy”. Its objective 13 commits states to use immigration detention only as a last resort and to work toward alternatives.",
      "Other GCM objectives include minimizing the drivers that force people to leave (objective 2), saving lives and coordinating efforts on missing migrants (8), countering smuggling (9) and trafficking (10), fair and ethical recruitment (6), and promoting faster, safer and cheaper remittances (20). The GCR’s program of action covers reception, registration, education, jobs, health and solutions, with arrangements to mobilize support when a large refugee movement begins."
     ],
     pro:[
      "Scholars read the compacts as **soft law**: non-binding instruments that can still shape behavior through norms, reporting and peer review. Supporters argue they created the first comprehensive global frameworks and a shared vocabulary; critics from one side argued they could constrain national control or legitimize more migration, while critics from another argued they are too weak to change state practice.",
      "The GCR built on the Comprehensive Refugee Response Framework annexed to the New York Declaration. Its follow-up includes pledges by states and non-state actors at the Global Refugee Forum, and indicators to measure responsibility-sharing.",
      "The GCM is supported by the UN Network on Migration, coordinated by IOM, which became a related organization of the UN in 2016. The second International Migration Review Forum met in May 2026, when IOM also launched its World Migration Report 2026.",
      "When citing the compacts, distinguish adoption at an intergovernmental conference (GCM, Marrakech) from endorsement or affirmation by the General Assembly, and give the vote counts with their date.",
      "Since 2018 some governments have restated or changed their positions on the GCM in national debates. When you describe a country’s stance, cite a dated official statement rather than relying on the 2018 vote alone, and remember that a vote on a non-binding text does not create or remove legal obligations."
     ]
    },
    related:["refugee-law","migrant-workers-rights","remittances","externalisation-and-detention","united-nations"],
    read:[{book:"imis", where:"Chapter 20 “Migration Governance”"}],
    sources:[{t:"UN press release GA/12113: General Assembly endorses the Global Compact for Migration (recorded vote)", url:"https://press.un.org/en/2018/ga12113.doc.htm"},{t:"UN News: UN affirms ‘historic’ global compact to support world’s refugees (17 December 2018)", url:"https://news.un.org/en/story/2018/12/1028791"}],
    checked:"2026-11"},

   {id:"migrant-workers-rights", title:"Migrant workers’ rights and sponsorship systems", aka:["ILO migrant worker conventions","UN Migrant Workers Convention","ICRMW","kafala","employer-tied visas","fair recruitment","Domestic Workers Convention"], tags:["migration studies","labor","human rights"],
    summary:"The ILO and UN treaties that protect migrant workers, and why destination countries rarely ratify the 1990 convention. Also how employer sponsorship systems such as kafala work and are changing.",
    levels:{
     starter:[
      "Most international migrants move for work. The ILO estimated 167.7 million international migrants in the labor force in 2022, about 4.7 percent of all workers.",
      "Treaties protect their rights: ILO conventions on migrant workers (1949, 1975) and domestic workers (2011), and the UN’s 1990 Migrant Workers Convention, which covers all migrant workers, including those in an irregular situation.",
      "In many places a work visa ties a worker to one employer. The best-known example is **kafala**, a sponsorship system in Gulf states, Jordan and Lebanon, where a worker’s residence depends on a sponsor, usually the employer.",
      {key:"Rights on paper matter, but so do ratification and enforcement: ask who has signed up and what happens in practice."},
      "These systems affect millions of people from Asia, Africa and elsewhere who work in construction, domestic work, hospitality and many other jobs."
     ],
     builder:[
      "**ILO instruments**: C97 Migration for Employment (Revised), 1949; C143 Migrant Workers (Supplementary Provisions), 1975; C189 Domestic Workers, 2011; and the ILO’s fair recruitment guidance, including the principle that workers should not be charged recruitment fees.",
      "**The UN Migrant Workers Convention** was adopted on December 18, 1990, and entered into force on July 1, 2003. Part III covers rights of all migrant workers (for example, Article 21 forbids anyone except authorized officials to confiscate identity documents); Part IV covers additional rights for those in a regular situation. As of November 2026 the UN Treaty Collection listed 60 states parties (the most recent, Zimbabwe, in November 2024), mostly countries of origin (such as Mexico, the Philippines, Sri Lanka, Morocco, Ghana and Indonesia). The main destination states in Western Europe, the United States, Canada and the Gulf have not ratified it.",
      "**Kafala reforms**: Qatar adopted laws on August 30, 2020, allowing job changes without an employer’s “no objection certificate” and a minimum wage of QAR 1,000 plus allowances (in force 2021), after removing most exit permits; the ILO said this effectively dismantled kafala. Saudi Arabia’s 2021 Labour Reform Initiative let many private-sector workers change jobs and travel without employer permission, initially excluding domestic workers; further changes were announced in October 2025.",
      "**Recruitment.** Many workers pay large fees to agents before leaving home and start work in debt. The ILO’s fair recruitment principles say workers should not be charged recruitment fees or related costs."
     ],
     pro:[
      "Explanations for low ratification of the 1990 Convention include concerns about cost and loss of control, the view that its rights already exist in other human rights treaties, objections to rights for people in an irregular situation, and the treaty’s length and complexity. Supporters reply that it clarifies how general rights apply to migrants and their families.",
      "Research on **employer-tied visas** is comparative: temporary labor migration programs in Asia, the Gulf, Europe, North America and the Pacific vary in how easily workers can change employer, bring family or move to permanent status. Martin Ruhs’s work on the “price of rights” argues that destination states trade off the number of temporary workers admitted against the rights they receive; critics contest how general that trade-off is.",
      "Evaluating reforms requires distinguishing legal change from implementation: whether workers know their rights, whether complaint mechanisms work, whether domestic workers are covered, and whether recruitment debts persist. ILO and rights-group reports should be read with their dates.",
      "Figures: ILO global estimates (released December 2024) found 68.4 percent of migrant workers in high-income countries and a heavy concentration in services and care; women migrants were especially concentrated in care work.",
      "International Migrants Day, December 18, marks the anniversary of the 1990 Convention’s adoption and is a common date for new statistics and campaigns."
     ]
    },
    related:["global-compacts","remittances","free-movement-regimes","borders-and-sovereignty","human-rights-regime"],
    read:[{book:"imis", where:"Chapter 7 “Labour Migration”"}],
    sources:[{t:"ILO: International migrants are vital force in the global labor market (global estimates, December 2024)", url:"https://www.ilo.org/resource/news/international-migrants-are-vital-force-global-labour-market"},{t:"ILO: Dismantling the kafala system and introducing a minimum wage mark new era for Qatar labor market (2020)", url:"https://www.ilo.org/resource/article/dismantling-kafala-system-and-introducing-minimum-wage-mark-new-era-qatar"},{t:"Report of the Committee on Migrant Workers, A/80/48 (2025), status of ratification", url:"https://digitallibrary.un.org/record/4085486/files/A_80_48-EN.pdf"}, {t:"UN Treaty Collection: status of the Migrant Workers Convention (60 parties)", url:"https://treaties.un.org/doc/Publication/MTDSG/Volume%20I/Chapter%20IV/IV-13.en.pdf"}],
    checked:"2026-12"},

   {id:"free-movement-regimes", title:"Regional free movement", aka:["EU free movement","Schengen","ECOWAS free movement protocol","Mercosur Residence Agreement","AU Free Movement Protocol","Trans-Tasman Travel Arrangement"], tags:["migration studies","regionalism","governance"],
    summary:"Arrangements that let citizens of member states enter, live and work in each other’s countries, from the EU to ECOWAS, Mercosur and the African Union.",
    levels:{
     starter:[
      "Some groups of countries let each other’s citizens move, live and work with few conditions. This is called **free movement**.",
      "The best-known example is the **European Union**, where EU citizens can live and work in other member states. Other examples are **ECOWAS** in West Africa (visa-free entry since a 1979 protocol), the **Mercosur Residence Agreement** in South America, and an **African Union protocol** for the whole continent that is not yet in force.",
      "Free movement is not the same as having no passport checks. The **Schengen area** removes routine checks at internal borders, but its members are not exactly the same as the EU’s.",
      {key:"Ask who is covered, which rights, whether it is in force, and whether it works in practice."},
      "Free movement usually covers citizens of member states only, not everyone living there."
     ],
     builder:[
      {table:[["Regime","Key dates","Main rights"],["EU, EEA and Switzerland","Treaty of Rome 1957; Directive 2004/38","Live, work and study; stays over three months need work, study or sufficient means and health cover"],["ECOWAS","Protocol of May 29, 1979","Visa-free entry up to 90 days; residence and establishment phases partly implemented"],["Mercosur Residence Agreement","Signed 2002, in force 2009","Two-year residence and work permit, convertible to permanent; based on nationality and a clean criminal record"],["AU Free Movement Protocol","Adopted January 29, 2018","Entry, residence, establishment; needs 15 ratifications; 4 by mid-2026 (Mali, Niger, Rwanda, São Tomé and Príncipe)"]]},
      "**Schengen** is about border checks. It has 29 members. Ireland and Cyprus are in the EU but not Schengen (in December 2026 the Commission said Cyprus was ready to join); Iceland, Liechtenstein, Norway and Switzerland are in Schengen but not the EU. Bulgaria and Romania became full members in January 2025. The UK’s free movement with the EU ended on December 31, 2020.",
      "Other arrangements: Gulf Cooperation Council citizens’ mobility, the Australia–New Zealand Trans-Tasman Travel Arrangement (1973), the East African Community common market and CARICOM’s free movement of skilled nationals. In January 2025 Burkina Faso, Mali and Niger formally left ECOWAS, which raised questions about future free-movement arrangements with them.",
      "**Why do states agree?** Common reasons include labor-market needs, regional trade and integration, historical ties and the wish to make cross-border life (traders, families, students) legal and simpler. **Why do they hesitate?** Concerns include security, pressure on public services, competition for jobs and the cost of building identity and border systems that make the rules work."
     ],
     pro:[
      "Comparative research (for example by Leiza Brumat and others on South America) shows that legal design differs from implementation: in Mercosur, countries apply the Residence Agreement with varying fees and restrictions; in ECOWAS, harassment and informal payments at borders have been documented alongside the formal right of entry; in the AU, states have signed the 2018 protocol in larger numbers than they have ratified it, reflecting concerns about security, labor markets and administrative capacity.",
      "The EU model is the most legally developed, with directly enforceable rights before national courts and the Court of Justice. It links free movement to EU citizenship (created by the Maastricht Treaty, 1992). Debates within the EU concern access to social benefits, posted workers and temporary restrictions or reintroduced internal border checks in the Schengen area.",
      "Free movement is a form of regionalism ({{regional-organizations}}) and often follows trade integration (free trade areas, customs unions, common markets). Scholars debate whether free movement creates regional identity or depends on it.",
      "Status changes: membership of regional bodies and ratification counts change; check the organization’s own status list, with its date, before citing.",
      "Free movement for citizens of member states exists alongside separate, often stricter, rules for third-country nationals, who usually need national visas and permits even inside a free-movement area. Researchers therefore speak of regimes that open internal mobility while tightening external borders."
     ]
    },
    related:["citizenship","borders-and-sovereignty","migrant-workers-rights","regional-organizations"],
    read:[{book:"imis", where:"Chapter 20 “Migration Governance”"}],
    sources:[{t:"African Union: Protocol to the Treaty Establishing the African Economic Community Relating to Free Movement of Persons, Right of Residence and Right of Establishment", url:"https://au.int/en/treaties/protocol-treaty-establishing-african-economic-community-relating-free-movement-persons"},{t:"Migration Policy Centre (EUI): Is free movement in Europe an anomaly? The new open borders policy in South America", url:"https://migrationpolicycentre.eu/is-free-movement-in-europe-an-anomaly-the-new-open-borders-policy-in-south-america/"}],
    checked:"2026-12"},

   {id:"remittances", title:"Remittances", aka:["money sent home","remittance costs","SDG 10.c","Remittance Prices Worldwide","KNOMAD"], tags:["migration studies","development","economics"],
    summary:"Money migrants send to families and communities, how much it adds up to, what it costs to send, and the debates about its effects.",
    levels:{
     starter:[
      "**Remittances** are money that migrants send home, usually to family in another country, often in small amounts every month.",
      "Added up, they are huge. The World Bank estimated about $685 billion in recorded remittances to low- and middle-income countries in 2024, more than foreign direct investment and official aid combined.",
      "Sending money costs a **fee** plus an **exchange-rate margin** (a worse rate than the market one). The UN goal is to cut the cost to under 3 percent by 2030; the World Bank’s latest global average (September 2025) was about 6.4 percent of a $200 transfer.",
      {key:"The true cost is the fee plus the exchange-rate margin. Always compare both."},
      "Remittances are private money earned by workers and spent as families choose: on food, school fees, medicine, housing or a small business. They are not aid, and they don’t pass through governments."
     ],
     builder:[
      "**Latest total.** IFAD, a UN agency, reported in September 2026 that migrants sent $728.6 billion to low- and middle-income countries in 2025, and that about 220 million migrants support about 1.1 billion relatives. Its report found average costs of about 4.6 percent for digital services and 7.3 percent for non-digital ones.","**Figures (World Bank and KNOMAD, December 2024)**: about $685 billion to low- and middle-income countries in 2024, up 5.8 percent. Top recipients by amount: India (about $129 billion), Mexico ($68 billion), China ($48 billion), the Philippines ($40 billion), Pakistan ($33 billion). Highest as a share of GDP: Tajikistan (about 45 percent), Tonga (38), Nicaragua (27), Lebanon (27), Samoa (26). Figures for the latest year are estimates and are revised later.",
      "**Costs.** The World Bank’s Remittance Prices Worldwide database tracks the cost of sending $200 and $500 across hundreds of corridors. Its latest global average (September 2025 report) was 6.36 percent. SDG target 10.c: by 2030, reduce costs to less than 3 percent and eliminate corridors above 5 percent.",
      "**Effects.** Research links remittances to spending on food, education, health and housing, and finds they often rise after disasters at home. Debates concern dependency, effects on work and inequality, and exchange rates. Researchers also study **social remittances**: ideas and practices that travel with money ({{transnationalism}}).",
      "**Measurement.** Informal channels (cash carried by hand, or informal transfer networks such as hawala) are not fully counted, so recorded figures understate the total.",
      "**Data sources.** The World Bank and KNOMAD publish Migration and Development Briefs with the latest estimates; IOM’s World Migration Report and the Migration Data Portal summarize them. Always note the edition and year."
     ],
     pro:[
      "Remittances are recorded in balance-of-payments statistics as personal transfers and compensation of employees, following the IMF’s balance-of-payments manual. Changes in recording (for example when a central bank improves data collection) can make flows appear to jump. Analysts therefore compare trends cautiously.",
      "Cost drivers include competition in a corridor, regulation (anti-money-laundering rules that lead banks to close accounts of money transfer operators, called de-risking), the payment instrument (digital versus cash), and the exchange-rate margin, which is often less visible to senders than the fee.",
      "Macroeconomic debates include whether large remittance inflows cause currency appreciation that hurts exports (a “Dutch disease” effect), whether they reduce governments’ incentive to reform, and how they interact with emigration of skilled workers ({{migration-and-development-hump}}). Evidence is context-specific, and most researchers stress that remittances are private income whose use households decide.",
      "Beyond low- and middle-income countries, global remittance flows (including to high-income countries) were estimated at about $905 billion for 2024, a figure cited in IOM’s World Migration Report 2026.",
      "Researchers also look at who sends and who receives: women and men tend to remit in different ways, remittances can create obligations and tensions within families, and money flows both ways (parents may support a migrant child during studies abroad). Household surveys, not only national statistics, are used to study these patterns. Treat any single headline figure as a starting point for questions, not as the whole story."
     ]
    },
    related:["migrant-workers-rights","global-compacts","development-ir","transnationalism"],
    read:[{book:"imis", where:"Chapter 19 “Migration and Development”"},{book:"wmr", where:"Part I (key data and information on migration and migrants)"}],
    sources:[{t:"World Bank blog (People Move): In 2024, remittance flows to low- and middle-income countries are expected to reach $685 billion, larger than FDI and ODA combined (December 2024)", url:"https://blogs.worldbank.org/en/peoplemove/in-2024--remittance-flows-to-low--and-middle-income-countries-ar"},{t:"World Bank: Remittance Prices Worldwide", url:"https://remittanceprices.worldbank.org/"}, {t:"UN News: Remittances nearly doubled in a decade (IFAD report, September 2026)", url:"https://news.un.org/en/story/2026/09/1168330"}],
    checked:"2026-12"},

   {id:"externalisation-and-detention", title:"Externalization and immigration detention", aka:["externalization","offshore processing","safe third country","pushbacks","alternatives to detention","EU–Turkey Statement"], tags:["migration studies","borders","governance","human rights"],
    summary:"Policies that manage migration beyond a state’s borders or by holding people for migration reasons, described with the arguments made for and against them.",
    levels:{
     starter:[
      "**Externalization** means a state acting beyond its own borders to prevent or manage arrivals: paying or training other countries’ border forces, agreements to stop departures or take people back, or handling asylum claims in another country.",
      "**Immigration detention** means holding people for migration reasons, such as checking identity or carrying out a removal, not as a punishment for a crime.",
      "Both are debated. Supporters say they keep control, deter dangerous journeys and support removals. Critics say they shift responsibility to poorer countries, risk sending people back to danger and harm people’s health.",
      {key:"Describe the policy, its date and the evidence, then the arguments on each side, before reaching any view."},
      "Both are found in many regions, not only in Europe or Australia, and both are often in the news; check the date of any report you read."
     ],
     builder:[
      "**Examples (with dates)**: the EU–Turkey Statement (March 18, 2016); Italy’s cooperation with Libya (from 2017); Australia’s offshore processing in Nauru (renamed Naoero in 2026) and Papua New Guinea at various times since 2001; the UK–Rwanda arrangement (agreed 2022, held unlawful by the UK Supreme Court in November 2023 on the evidence then available, and abandoned in July 2024 before any enforced removals had taken place); Italy’s 2023 protocol with Albania.",
      "**Legal limits.** Non-refoulement applies wherever a state exercises control ({{non-refoulement}}); *Hirsi Jamaa v. Italy* (2012) applied it to interceptions at sea.",
      "**Detention standards.** UNHCR’s 2012 Detention Guidelines say seeking asylum is not unlawful, and detention should be lawful, necessary, reasonable and proportionate in each case, and a last resort. GCM objective 13 commits states to use detention only as a last resort and to work toward alternatives such as reporting, case management and community placement.",
      {table:[["Policy","For (as argued)","Against (as argued)"],["Externalization","Deters dangerous journeys; disrupts smuggling; shares tasks with transit states","Shifts responsibility; risk of refoulement and abuse; weak oversight"],["Detention","Ensures identity checks and removals; prevents absconding","Mental-health harm; costly; alternatives often effective"]]},
      "**Alternatives to detention** range from registration and regular reporting to case management, in which a caseworker helps people understand and follow the procedure. Governments and UN agencies have piloted such programs in several regions."
     ],
     pro:[
      "Scholars debate the **deterrence** effect of externalization: some studies find short-term falls in arrivals on a route, others find displacement to other routes and greater risk. Evidence depends on the counterfactual chosen, which is hard to establish.",
      "Externalization also raises questions of **responsibility**: when a state funds or directs another’s border actions, who is accountable for violations? Courts and scholars apply concepts of jurisdiction, effective control and complicity in international law.",
      "On detention, research and UN bodies have documented harm to children’s health and development; UNHCR’s position is that children should not be detained for immigration purposes. Governments point to the need to enforce removal decisions, which otherwise often fail.",
      "Terminology matters: “pushbacks” (forcing people back across a border without assessing their claims) is a descriptive term used by NGOs, UN bodies and courts for practices they find unlawful; governments sometimes describe the same events as preventing unauthorized entry. A neutral account names the practice, the source of the description and any court findings.",
      "For your own analysis, a useful checklist is: what exactly is the policy and since when; which legal rules apply (non-refoulement, the right to seek asylum, the rights of the child); what monitoring exists; what evidence there is on effects, from whom and with what method; and which arguments each side makes. Keep description and judgment separate, and say which one you are doing."
     ]
    },
    related:["non-refoulement","refugee-law","borders-and-sovereignty","global-compacts","security-studies"],
    read:[{book:"imis", where:"Chapter 20 “Migration Governance”"},{book:"imis", where:"Chapter 12 “Irregular Migration”"}],
    sources:[{t:"UN press release GA/12113: Global Compact for Migration endorsed (includes objective 13 on detention as a last resort)", url:"https://press.un.org/en/2018/ga12113.doc.htm"},{t:"Convention and Protocol relating to the Status of Refugees (UN Digital Library)", url:"https://digitallibrary.un.org/record/556508"}],
    checked:"2026-11"}
  ],
  terms:[
   {id:"carrier-sanctions", term:"Carrier sanctions", def:"Fines that a state charges airlines, shipping or bus companies for carrying passengers without the right travel documents. They make the company check papers before travel."},
   {id:"residence-permit", term:"Residence permit", def:"Permission to live in a country for a set time, with conditions such as work, study or family. People on long stays usually need one after they arrive."},
   {id:"voluntary-repatriation", term:"Voluntary repatriation", def:"A refugee going home by free choice, once it is safe, often with help from UNHCR. It is one of the three durable solutions.", codex:"refugee-law"},
   {id:"local-integration", term:"Local integration", def:"A refugee gaining secure legal status, work and a place in the host country, sometimes ending in citizenship. It is one of the three durable solutions.", codex:"refugee-law"},
   {id:"protracted-refugee-situation", term:"Protracted refugee situation", def:"UNHCR’s term for 25,000 or more refugees from one country who have lived in exile in one low- or middle-income host country for at least five years in a row.", codex:"refugee-law"},
   {id:"exchange-rate-margin", term:"Exchange-rate margin", def:"The gap between the market exchange rate and the less favorable rate a money transfer provider gives. It is a hidden cost on top of the fee.", codex:"remittances"},
   {id:"border", term:"Border", def:"The line where one state’s territory ends and another’s begins, together with the rules, officials and technology that control movement across it.", codex:"borders-and-sovereignty"},
   {id:"passport", term:"Passport", def:"A document a state issues to its nationals that proves their identity and nationality and asks other states to let them pass. It belongs to the issuing state.", codex:"borders-and-sovereignty"},
   {id:"visa", term:"Visa", def:"Permission, usually given before travel, to travel to a country and ask to be admitted for a set purpose and time. In most countries the border officer still makes the final decision.", codex:"borders-and-sovereignty"},
   {id:"schengen-area", term:"Schengen area", def:"A group of European countries, most EU members plus Iceland, Liechtenstein, Norway and Switzerland, that have removed routine passport checks at their shared borders. It is separate from EU free movement rights.", codex:"free-movement-regimes"},
   {id:"border-securitisation", term:"Border securitization", def:"Presenting migration and borders mainly as security threats, so that emergency or extraordinary measures such as militarized patrols or wide detention seem justified.", codex:"borders-and-sovereignty"},
   {id:"citizenship", term:"Citizenship (nationality)", def:"The legal bond between a person and a state, with the rights and duties it brings, such as living there without conditions and voting. In international law it is usually called nationality.", codex:"citizenship"},
   {id:"jus-soli", term:"Jus soli", def:"Latin for “right of the soil”: citizenship given to a child because they were born on the state’s territory, with or without conditions.", codex:"citizenship"},
   {id:"jus-sanguinis", term:"Jus sanguinis", def:"Latin for “right of blood”: citizenship passed from a parent to a child, wherever the child is born.", codex:"citizenship"},
   {id:"naturalisation", term:"Naturalization", def:"The process by which a person who was not a citizen at birth becomes one. It usually needs years of lawful residence, and often language and civics requirements.", codex:"citizenship"},
   {id:"dual-citizenship", term:"Dual citizenship", def:"Being a citizen of two states at the same time. Most states now accept it in at least some cases; some still restrict it.", codex:"citizenship"},
   {id:"denizenship", term:"Denizenship", def:"The status of long-term residents who have secure residence and many rights but not full citizenship, especially not the national vote (Tomas Hammar’s term, 1990).", codex:"citizenship"},
   {id:"refugee-convention", term:"1951 Refugee Convention", def:"The Convention relating to the Status of Refugees (1951), with its 1967 Protocol: it defines who is a refugee, bans returning refugees to persecution and lists their rights.", codex:"refugee-law"},
   {id:"non-refoulement", term:"Non-refoulement", def:"The rule that no one may be sent back to a place where they would face persecution, torture or other serious harm. It is the cornerstone of refugee protection.", codex:"non-refoulement"},
   {id:"refugee-status-determination", term:"Refugee status determination (RSD)", def:"The process of deciding whether a person who has asked for asylum meets the refugee definition. States do most of it; UNHCR does it in some countries.", codex:"refugee-law"},
   {id:"complementary-protection", term:"Complementary protection", def:"Protection for people who don’t meet the refugee definition but can’t be returned because they face serious harm, such as torture or indiscriminate violence. EU law calls one form subsidiary protection.", codex:"refugee-law"},
   {id:"temporary-protection", term:"Temporary protection", def:"Quick, group-based, time-limited protection for large numbers of people arriving at once, given without examining each claim first.", codex:"refugee-law"},
   {id:"durable-solutions", term:"Durable solutions", def:"The three long-term ways for refugees to rebuild a normal life with full rights: voluntary repatriation, local integration and resettlement.", codex:"refugee-law"},
   {id:"resettlement", term:"Resettlement", def:"The selected, planned transfer of refugees from the country where they first sought protection to a third country that has agreed to admit them with permanent status.", codex:"refugee-law"},
   {id:"oau-refugee-convention", term:"OAU Refugee Convention (1969)", def:"Africa’s regional refugee treaty, in force since 1974. It adds people fleeing external aggression, occupation, foreign domination or events seriously disturbing public order.", codex:"refugee-law"},
   {id:"cartagena-declaration", term:"Cartagena Declaration (1984)", def:"A non-binding Latin American declaration recommending that people fleeing generalized violence, foreign aggression, internal conflicts or massive human rights violations also be treated as refugees.", codex:"refugee-law"},
   {id:"global-compact-migration", term:"Global Compact for Migration (GCM)", def:"The Global Compact for Safe, Orderly and Regular Migration (2018): a non-binding UN framework with 23 objectives covering migration in all its forms.", codex:"global-compacts"},
   {id:"global-compact-refugees", term:"Global Compact on Refugees (GCR)", def:"A non-binding framework affirmed by the UN General Assembly in December 2018 to share responsibility for refugees more fairly, with four objectives.", codex:"global-compacts"},
   {id:"migrant-workers-convention", term:"UN Migrant Workers Convention", def:"The International Convention on the Protection of the Rights of All Migrant Workers and Members of Their Families (adopted 1990, in force 2003). Most of its parties are countries of origin.", codex:"migrant-workers-rights"},
   {id:"kafala", term:"Kafala", def:"A sponsorship system, used in Gulf states, Jordan and Lebanon, in which a migrant worker’s legal residence depends on a sponsor, usually the employer. Several states have reformed it.", codex:"migrant-workers-rights"},
   {id:"free-movement", term:"Free movement (regional)", def:"An arrangement letting citizens of member states enter, live and often work in each other’s countries with few conditions. Examples are the EU, ECOWAS and the Mercosur Residence Agreement.", codex:"free-movement-regimes"},
   {id:"remittances", term:"Remittances", def:"Money, and sometimes goods, that migrants send to family or communities, usually in another country.", codex:"remittances"},
   {id:"externalisation", term:"Externalization", def:"A state or group of states acting beyond its own borders to prevent or manage arrivals. Examples are funding other countries’ border control or processing asylum claims elsewhere.", codex:"externalisation-and-detention"},
   {id:"immigration-detention", term:"Immigration detention", def:"Holding people for migration reasons, such as checking identity or carrying out a removal, rather than as punishment for a crime. International guidance says it should be a last resort.", codex:"externalisation-and-detention"}
  ],
  bank:[
   {id:"e2u11-q01", lesson:"e2u11-l1", level:1, q:"Which right does the Universal Declaration of Human Rights (Article 13) give?", options:[
     {t:"To leave any country, including one’s own, and to return to one’s own country", ok:true, why:"Correct. Article 13(2) covers leaving and returning, not entering other countries."},
     {t:"To enter and live in any country", why:"No human rights instrument gives a general right to enter other states."},
     {t:"To receive a passport from any country", why:"Passports are issued by one’s own state of nationality."},
     {t:"To travel without any documents", why:"The Declaration says nothing of the kind; states may require documents."}]},
   {id:"e2u11-q02", lesson:"e2u11-l6", level:2, q:"Tomás holds a valid tourist visa, but the officer at the airport refuses him entry. In most countries, is that possible?", options:[
     {t:"Yes: a visa lets you ask to enter, but officers decide.", ok:true, why:"Right. A visa lets you travel and ask to be admitted, but the border officer usually makes the final decision. It is not a guarantee of entry in most systems."},
     {t:"No: a visa is a legal guarantee of entry.", why:"In most countries the decision at the border remains with the officer."},
     {t:"Only if the UN approves the refusal.", why:"The UN plays no role in individual entry decisions."},
     {t:"No: visas can only be canceled before the flight leaves.", why:"Entry can be refused at the border, for example if the purpose of the trip seems different from the visa."}]},
   {id:"e2u11-q03", lesson:"e2u11-l6", level:1, q:"What did the 1920 League of Nations conference in Paris do for passports?", options:[
     {t:"It agreed a standard booklet format, the ancestor of today’s passport", ok:true, why:"Correct: 32 pages, 15.5 by 10.5 centimeters, with the bearer’s description."},
     {t:"It abolished passports in Europe", why:"It did the opposite, standardizing a document that had become compulsory during the war."},
     {t:"It created machine-readable passports with chips", why:"Machine-readable standards came from ICAO much later."},
     {t:"It created the first refugee convention", why:"The 1951 Convention came three decades later; the Nansen passport (1922) was an earlier refugee tool."}]},
   {id:"e2u11-q04", lesson:"e2u11-l6", level:1, q:"What was the Nansen passport?", options:[
     {t:"An identity certificate created in 1922 for refugees who had no valid passport", ok:true, why:"Correct. It was used by about 450,000 people and honored by more than 50 countries."},
     {t:"A passport for Norwegian polar explorers", why:"It was named after Fridtjof Nansen, but it was for refugees."},
     {t:"A visa waiver between European states", why:"It was an identity document for refugees, not a visa arrangement."},
     {t:"The first e-passport with a chip", why:"Chips came at the end of the 20th century, not in 1922."}]},
   {id:"e2u11-q05", lesson:"e2u11-l1", level:3, q:"An airline refuses to let Nour board because her papers for the destination seem incomplete. What does this show about modern border control?", options:[
     {t:"Control often happens before travel, through carriers.", ok:true, why:"Right. Carriers can be fined for transporting people without valid documents. These carrier sanctions turn check-in desks far away into part of the border."},
     {t:"Airlines make the final decision on entry into countries.", why:"Airlines decide whether to carry passengers. The destination state decides who may enter."},
     {t:"Border control only happens at the line.", why:"This example shows control happening before travel."},
     {t:"Nour has been refused asylum.", why:"Nobody has examined any asylum claim. This is a document check before boarding."}]},
   {id:"e2u11-q06", lesson:"e2u11-l6", level:2, q:"Which description of passport indexes is accurate?", options:[
     {t:"Private firms rank them by visa-free access.", ok:true, why:"Right. They count how many destinations holders can enter without a visa in advance. Methods differ (for example on visas on arrival), and rankings change often."},
     {t:"The UN publishes one official ranking every year.", why:"No UN body publishes such rankings."},
     {t:"They measure the physical quality of passports.", why:"“Power” here refers to visa-free access, not the document itself."},
     {t:"They rank countries by how many migrants they admit.", why:"They count where a passport’s holders can go, not who a country admits."}]},
   {id:"e2u11-q07", lesson:"e2u11-l6", level:2, q:"Researchers describe a “global mobility divide”. What does it refer to?", options:[
     {t:"Visa-free travel has grown mainly for citizens of richer countries.", ok:true, why:"Correct. Many people from poorer countries still face visa requirements. Studies of visa policies, such as Mau and colleagues (2015), describe this pattern."},
     {t:"Rich and poor countries are separated by physical walls almost everywhere.", why:"The term describes unequal visa access, not walls."},
     {t:"Cell phone access differs between countries.", why:"Here “mobility” means international travel, not cell phones."},
     {t:"Everyone now travels freely without visas.", why:"Access remains very unequal."}]},
   {id:"e2u11-q08", lesson:"e2u11-l10", level:3, q:"A politician says: “Our border is under attack; we must deploy the army now.” Using the lesson’s concepts, what is the best analysis?", options:[
     {t:"It is a securitizing move.", ok:true, why:"Right. It frames migration as an existential threat to justify extraordinary measures; analysts would then examine the evidence and the effects. Naming the move doesn’t decide whether the policy is right; it helps you analyze the framing."},
     {t:"It is a neutral statistical statement.", why:"“Under attack” is threat framing, not a statistic."},
     {t:"It proves that migrants are dangerous.", why:"A speech is a claim, not evidence; the lesson asks you to check the evidence."},
     {t:"It is an example of jus soli.", why:"Jus soli is a citizenship rule, unrelated to this framing."}]},
   {id:"e2u11-q09", lesson:"e2u11-l6", level:3, q:"Javier can visit a country for 90 days without a visa, but takes a paid job there during his stay. What is the most likely problem?", options:[
     {t:"Visa-free visits usually don’t allow paid work.", ok:true, why:"Right. They usually allow tourism or business meetings, so he may be breaching his conditions of stay. Permission to enter comes with conditions; work usually needs a work visa or permit."},
     {t:"There is no problem: visa-free means no rules at all.", why:"Visa-free entry still comes with conditions about purpose and length of stay."},
     {t:"He becomes a citizen after 90 days.", why:"Citizenship requires birth rules or naturalization, not a short visit."},
     {t:"He is automatically a refugee.", why:"Refugee status depends on a well-founded fear of persecution, not on working."}]},
   {id:"e2u11-q10", lesson:"e2u11-l2", level:1, q:"What does jus sanguinis mean?", options:[
     {t:"Citizenship passed from a parent to a child", ok:true, why:"Correct: “right of blood”, wherever the child is born."},
     {t:"Citizenship given to anyone born on the territory", why:"That is jus soli, “right of the soil”."},
     {t:"Citizenship gained after years of residence", why:"That is naturalization."},
     {t:"Citizenship of two countries at once", why:"That is dual citizenship."}]},
   {id:"e2u11-q11", lesson:"e2u11-l2", level:2, q:"Lucía’s parents are visiting Mexico when she is born there. Neither parent is Mexican or a diplomat. What is most likely?", options:[
     {t:"She is Mexican by birth, because Mexico follows jus soli.", ok:true, why:"Right. Birth on the territory is enough in most of the Americas, with narrow exceptions such as diplomats’ children."},
     {t:"She can’t be Mexican, because neither of her parents is Mexican.", why:"That would be true under pure jus sanguinis, but Mexico uses jus soli."},
     {t:"She must live in Mexico for ten years first.", why:"Jus soli gives citizenship at birth, without a residence period."},
     {t:"She is automatically stateless.", why:"She gets Mexican citizenship at birth, and may also get her parents’ by descent."}]},
   {id:"e2u11-q12", lesson:"e2u11-l2", level:1, q:"Since 1983, what decides whether a child born in the United Kingdom is British at birth?", options:[
     {t:"Whether a parent is British or settled in the UK", ok:true, why:"Correct. The British Nationality Act 1981, in force from 1983, made UK birthright conditional."},
     {t:"Birth in the UK alone, without conditions", why:"That was the rule before 1983."},
     {t:"A citizenship test taken by the child", why:"Children don’t take tests to gain citizenship at birth."},
     {t:"Whether the child is born in a hospital", why:"The place within the country doesn’t matter; parents’ status does."}]},
   {id:"e2u11-q13", lesson:"e2u11-l7", level:2, q:"Which list gives typical requirements for naturalization?", options:[
     {t:"Years of lawful residence, language, civics knowledge and good character", ok:true, why:"Correct. Details vary by country, but these are the common elements."},
     {t:"Being born in the country", why:"Birth gives citizenship through jus soli, not naturalization."},
     {t:"Owning a house and a car, and having a large amount of savings in a bank", why:"Property ownership isn’t a standard requirement, though some states ask for means of support."},
     {t:"Approval by the UN", why:"Naturalization is decided by each state."}]},
   {id:"e2u11-q14", lesson:"e2u11-l2", level:3, q:"A child is born in a country that gives citizenship only by descent. Her mother’s country lets only fathers pass on citizenship, and her father is stateless. What is the risk?", options:[
     {t:"The child may be left stateless.", ok:true, why:"Right. The birth country gives citizenship only by descent, the mother can’t pass hers on, and the father has none to pass on. Unequal rules for mothers are a known cause of statelessness."},
     {t:"The child gets the mother’s citizenship automatically.", why:"In this case the mother’s country lets only fathers pass on citizenship."},
     {t:"The child gets the birth country’s citizenship because she was born there.", why:"That country gives citizenship only by descent, so birth there isn’t enough."},
     {t:"The child will be a refugee.", why:"Statelessness and refugee status are different; this child hasn’t fled persecution."}]},
   {id:"e2u11-q15", lesson:"e2u11-l7", level:1, q:"What did Tomas Hammar mean by “denizens”?", options:[
     {t:"Long-term residents who have many rights but not full citizenship", ok:true, why:"Correct. His 1990 book described them as between guests and citizens."},
     {t:"People who hold two citizenships at once and can vote in both countries", why:"That is dual citizenship."},
     {t:"Tourists on short visits", why:"Denizens are long-term residents, not short-term visitors."},
     {t:"People with no nationality", why:"That is statelessness."}]},
   {id:"e2u11-q16", lesson:"e2u11-l7", level:2, q:"Dmitri naturalized in Germany in 2025 and kept his first citizenship. Was that possible under German law?", options:[
     {t:"Yes: since June 2024 Germany generally accepts dual citizenship.", ok:true, why:"Right. Germany’s 2024 reform ended the general rule that people who naturalize must give up their first citizenship."},
     {t:"No: Germany forbids dual citizenship in all cases.", why:"That was closer to the old rule. Since June 2024 Germany generally accepts dual citizenship."},
     {t:"Only if he gave up his first citizenship within a year.", why:"No such condition applies under the 2024 rules."},
     {t:"Only if he was born in Germany.", why:"Birthplace isn’t the test for naturalization; he applied as an adult resident."}]},
   {id:"e2u11-q17", lesson:"e2u11-l7", level:3, q:"Mei has lived in a country for 15 years as a permanent resident. She uses public health care, works and pays taxes, but cannot vote in national elections. Which statement best describes her position?", options:[
     {t:"She is a denizen, without full citizenship.", ok:true, why:"Right. She has secure residence and many rights. Hammar’s concept fits; whether she should get the vote is a normative debate."},
     {t:"She is a citizen because she pays taxes and works.", why:"Paying taxes doesn’t make someone a citizen."},
     {t:"She is stateless.", why:"She presumably has a nationality elsewhere; statelessness means none at all."},
     {t:"She is an asylum seeker.", why:"Nothing suggests she has asked for international protection."}]},
   {id:"e2u11-q18", lesson:"e2u11-l7", level:2, q:"What happened to Germany’s naturalization rules in 2024–25?", options:[
     {t:"Germany cut residence to five years and accepted dual citizenship.", ok:true, why:"Correct. The 2024 reform also added a three-year fast route, which was abolished in October 2025. The five-year rule and acceptance of dual citizenship remained."},
     {t:"Germany introduced unconditional jus soli for all children born there.", why:"Germany’s birthright rule depends on a parent’s lawful residence."},
     {t:"Germany banned naturalization.", why:"It changed the rules but didn’t ban naturalization."},
     {t:"Germany required ten years of residence.", why:"The usual requirement became five years, not ten."}]},
   {id:"e2u11-q19", lesson:"e2u11-l3", level:1, q:"What did the 1967 Protocol change?", options:[
     {t:"It removed the Convention’s time and place limits.", ok:true, why:"Correct. It removed the limit to events before 1951 and the option to cover only Europe. It made the refugee definition universal in time and place."},
     {t:"It created UNHCR.", why:"UNHCR was created by the General Assembly in 1950 and began work in 1951."},
     {t:"It added climate change as a reason for refugee status.", why:"No refugee treaty includes climate change as a ground."},
     {t:"It abolished non-refoulement.", why:"Non-refoulement remains the Convention’s cornerstone."}]},
   {id:"e2u11-q20", lesson:"e2u11-l3", level:2, q:"Which of these is **not** one of the five reasons in the 1951 refugee definition?", options:[
     {t:"Poverty", ok:true, why:"Correct. Poverty alone is not a Convention reason. The five are race, religion, nationality, membership of a particular social group and political opinion."},
     {t:"Religion", why:"Religion is one of the five reasons."},
     {t:"Political opinion", why:"Political opinion is one of the five reasons."},
     {t:"Membership of a particular social group", why:"This is one of the five reasons."}]},
   {id:"e2u11-q21", lesson:"e2u11-l3", level:2, q:"Amara fled violence but is still inside her own country. In law, what is she?", options:[
     {t:"An internally displaced person, because she hasn’t crossed an international border", ok:true, why:"Right. Refugee definitions require being outside one’s country; IDPs need protection too, under other rules."},
     {t:"A refugee under the 1951 Convention", why:"The first test, being outside her country, isn’t met."},
     {t:"A stateless person", why:"Nothing suggests she lacks a nationality."},
     {t:"A denizen", why:"Denizenship is about long-term residents abroad without citizenship."}]},
   {id:"e2u11-q22", lesson:"e2u11-l8", level:3, q:"Dmitri asks for asylum at a border. Before examining his claim, officials plan to send him straight back to the country he fled. Why is this a problem?", options:[
     {t:"Non-refoulement protects him while his claim is pending.", ok:true, why:"Right. A refugee is a refugee before being recognized. Return “in any manner whatsoever” includes rejection at the frontier."},
     {t:"There is no problem: protection only starts after recognition.", why:"Recognition is declaratory; protection from return applies before it."},
     {t:"The problem is only that he lacks a visa.", why:"Lacking a visa doesn’t remove protection from return."},
     {t:"The UN must approve every return.", why:"The issue is the state’s own obligation, not UN approval."}]},
   {id:"e2u11-q23", lesson:"e2u11-l3", level:1, q:"What does the OAU Refugee Convention (1969) add to the 1951 definition?", options:[
     {t:"People fleeing aggression, occupation or major disorder", ok:true, why:"Correct. Article I(2) covers external aggression, occupation, foreign domination and events that seriously disturb public order."},
     {t:"People moving for better jobs", why:"Economic migration is not covered by either definition."},
     {t:"Only people from Europe", why:"That was an option in the original 1951 Convention, not the OAU Convention."},
     {t:"Nothing new: it repeats the 1951 Convention word for word", why:"It keeps the 1951 definition and adds a wider second paragraph."}]},
   {id:"e2u11-q24", lesson:"e2u11-l3", level:2, q:"Which statement about the Cartagena Declaration (1984) is accurate?", options:[
     {t:"It is non-binding, but many states wrote it into law.", ok:true, why:"Correct. Many Latin American countries have written its wider definition into their national laws. Its influence comes through national legislation."},
     {t:"It is a binding treaty ratified by every country in the world.", why:"It is a declaration from a regional meeting, not a global treaty."},
     {t:"It narrowed the refugee definition.", why:"It recommends a wider definition. It adds generalized violence and massive human rights violations."},
     {t:"It created the European asylum system.", why:"It concerns Latin America, especially Central America."}]},
   {id:"e2u11-q25", lesson:"e2u11-l3", level:1, q:"When did the EU Pact on Migration and Asylum start to apply?", options:[
     {t:"June 12, 2026, after adoption in May 2024", ok:true, why:"Correct. The package was adopted in May 2024 and its rules became fully applicable on June 12, 2026."},
     {t:"1951, with the Refugee Convention", why:"The Pact is a 2024 EU reform."},
     {t:"1984, with the Cartagena Declaration", why:"Cartagena is a Latin American declaration."},
     {t:"It has never been adopted.", why:"It was adopted in May 2024 and applies from June 12, 2026."}]},
   {id:"e2u11-q26", lesson:"e2u11-l4", level:3, q:"A recognized refugee returns voluntarily to live permanently in her home country after conditions there change greatly. What does the Convention say?", options:[
     {t:"Her refugee status can cease (Article 1C).", ok:true, why:"Right. Protection is no longer needed. Voluntary re-establishment and fundamental, lasting change are cessation grounds."},
     {t:"She is excluded for having committed a crime.", why:"Exclusion (Article 1F) concerns serious crimes, not returning home."},
     {t:"She remains a refugee forever, whatever happens.", why:"The Convention provides for status to end when protection is no longer needed."},
     {t:"She becomes stateless.", why:"She keeps her nationality; she simply no longer needs international protection."}]},
   {id:"e2u11-q27", lesson:"e2u11-l8", level:2, q:"Why do many experts say that states outside the 1951 Convention must also respect non-refoulement?", options:[
     {t:"Because it is widely considered customary international law.", ok:true, why:"Right. Human rights treaties such as the Convention against Torture also ban such returns. Customary law binds states regardless of treaty membership."},
     {t:"Because the Security Council passed a resolution requiring it every year.", why:"Its force comes from customary and treaty law, not annual resolutions."},
     {t:"Because all states are automatically parties to the 1951 Convention.", why:"149 states are parties to the Convention or Protocol (November 2026), not all."},
     {t:"Because UNHCR can punish states that break it.", why:"UNHCR supervises and advises; it doesn’t punish states."}]},
   {id:"e2u11-q28", lesson:"e2u11-l4", level:1, q:"Who carries out most refugee status determination worldwide?", options:[
     {t:"National governments", ok:true, why:"Correct. They work through asylum authorities and courts. UNHCR does it in some countries without a working national system."},
     {t:"The UN Security Council", why:"The Security Council doesn’t decide individual claims."},
     {t:"Airlines", why:"Airlines check documents; they don’t decide asylum claims."},
     {t:"The International Court of Justice", why:"The ICJ decides disputes between states, not individual asylum claims."}]},
   {id:"e2u11-q29", lesson:"e2u11-l4", level:2, q:"What does prima facie recognition mean?", options:[
     {t:"Recognizing a whole group as refugees at once", ok:true, why:"Correct. It happens on first appearance, without full individual interviews, when the reasons for flight are clear. It is common in large movements, especially in Africa."},
     {t:"Refusing all claims from a country", why:"It is a way of recognizing, not refusing."},
     {t:"Recognizing someone only after ten years of waiting", why:"It is fast, group-based recognition."},
     {t:"Granting citizenship at birth", why:"That is a citizenship rule, unrelated to RSD."}]},
   {id:"e2u11-q30", lesson:"e2u11-l4", level:3, q:"Hana faces a real risk of serious harm from indiscriminate violence in an armed conflict at home, but no one targets her for any Convention reason. Under EU law, which status fits best?", options:[
     {t:"Subsidiary protection, a form of complementary protection", ok:true, why:"Right. EU subsidiary protection covers serious individual threats from indiscriminate violence in armed conflict."},
     {t:"Refugee status under the 1951 Convention", why:"Without one of the five reasons, the 1951 definition isn’t met as described."},
     {t:"No protection at all", why:"Complementary protection exists precisely for cases like this."},
     {t:"Naturalization", why:"Naturalization is a route to citizenship, not protection from return."}]},
   {id:"e2u11-q31", lesson:"e2u11-l9", level:1, q:"What are the three durable solutions?", options:[
     {t:"Voluntary repatriation, local integration and resettlement", ok:true, why:"Correct. Each ends with a secure status: at home, in the host country or in a third country."},
     {t:"Detention, deportation and deterrence", why:"These are control measures, not solutions for refugees."},
     {t:"Visas, passports and permits", why:"These are documents, not durable solutions."},
     {t:"Jus soli, jus sanguinis and naturalization", why:"These are citizenship rules."}]},
   {id:"e2u11-q32", lesson:"e2u11-l9", level:2, q:"Which description of resettlement is accurate?", options:[
     {t:"Moving refugees on to a third country that admits them", ok:true, why:"Correct. Selected refugees move from a first country of asylum to a third country that agrees to admit them permanently. UNHCR usually identifies people; the receiving state decides."},
     {t:"Returning refugees to their country of origin", why:"That is voluntary repatriation."},
     {t:"Building new houses in a refugee camp", why:"Resettlement means moving to a third country."},
     {t:"Moving within one’s own country after a disaster strikes", why:"That is internal displacement."}]},
   {id:"e2u11-q33", lesson:"e2u11-l9", level:3, q:"About 20,000 refugees from one country have lived in a low-income host country for eight years. Is this a protracted situation under UNHCR’s definition?", options:[
     {t:"No: the group is under 25,000, though the other two conditions are met.", ok:true, why:"Right. UNHCR’s definition needs all three: 25,000 or more, five years in a row, and a low- or middle-income host. This group fails the size test, even though their exile is long and hard."},
     {t:"Yes: eight years is longer than five, so it is protracted.", why:"Time is only one of three conditions. The group must also have at least 25,000 people."},
     {t:"No: the host must be a high-income country.", why:"The definition covers low- and middle-income host countries, not high-income ones."},
     {t:"Yes: every refugee group becomes protracted after one year in exile, whatever its size.", why:"The time test is five years in a row, and there is also a size test."}]},
   {id:"e2u11-q34", lesson:"e2u11-l9", level:1, q:"What did the UN General Assembly vote on the Global Compact on Refugees in December 2018 show?", options:[
     {t:"Very wide support, but not every state: 181 in favor and 2 against", ok:true, why:"Correct. The United States and Hungary voted against, and three states abstained. Almost every other UN member voted in favor."},
     {t:"Every UN member state voted in favor.", why:"It was not unanimous: two states voted against and three abstained."},
     {t:"Most UN member states voted against it.", why:"The opposite: 181 states voted in favor and only 2 against."},
     {t:"It was never put to the General Assembly.", why:"The Assembly affirmed it on December 17, 2018."}]},
   {id:"e2u11-q35", lesson:"e2u11-l10", level:2, q:"What do UNHCR’s 2012 Detention Guidelines say about detaining asylum seekers?", options:[
     {t:"Detention should be a necessary, proportionate last resort.", ok:true, why:"Correct. Seeking asylum is not unlawful. They also encourage alternatives to detention."},
     {t:"All asylum seekers should be detained until a decision is made.", why:"The guidelines say the opposite: detention should be exceptional."},
     {t:"Detention is a punishment for irregular entry.", why:"Immigration detention is administrative, and Article 31 limits penalties for irregular entry."},
     {t:"Children should be detained with priority.", why:"UNHCR’s position is that children should not be detained for immigration purposes."}]},
   {id:"e2u11-q36", lesson:"e2u11-l10", level:3, q:"A minister says detention is needed because people disappear before removal. A charity says detention harms health and alternatives work. What would a fair report do?", options:[
     {t:"Report both arguments with who makes them, and add the evidence and any court rulings.", ok:true, why:"Right. Both sides make real arguments. A fair account attributes each one and reports evidence, such as research on alternatives and health, instead of choosing a winner."},
     {t:"Report only the minister, because governments make the law.", why:"Leaving out the critics gives a one-sided account."},
     {t:"Report only the charity, because it cares about people.", why:"Leaving out the government’s reasons gives a one-sided account too."},
     {t:"Say that both sides are lying.", why:"That attacks motives and gives no evidence."}]},
   {id:"e2u11-q37", lesson:"e2u11-l5", level:2, q:"A politician says: “The Global Compact for Migration forces us to accept more migrants.” What is the best reply?", options:[
     {t:"It is non-binding and confirms each state’s right to set its own policy.", ok:true, why:"Correct. The GCM is a political framework with 23 objectives, not a treaty. It sets no obligation to admit anyone."},
     {t:"He is right: it sets a quota for every country.", why:"It sets no quotas and is not legally binding."},
     {t:"He is right, because it was adopted unanimously.", why:"It wasn’t unanimous (152 for, 5 against, 12 abstentions), and in any case it is non-binding."},
     {t:"It applies only to refugees, so it can’t affect any other kind of migrant.", why:"It covers migration in all its forms; refugees have a separate compact."}]},
   {id:"e2u11-q38", lesson:"e2u11-l5", level:2, q:"What is striking about who has ratified the UN Migrant Workers Convention?", options:[
     {t:"Its parties are mostly countries of origin.", ok:true, why:"Correct. It has 60 parties (November 2026); the main destination countries in Western Europe, the United States, Canada and the Gulf have not ratified it. Scholars offer several explanations for this pattern."},
     {t:"Every UN member has ratified it.", why:"It has 60 parties, far fewer than the UN’s membership."},
     {t:"Only destination countries have ratified it.", why:"It is the reverse: mostly countries of origin."},
     {t:"It has never entered into force.", why:"It entered into force on July 1, 2003."}]},
   {id:"e2u11-q39", lesson:"e2u11-l5", level:1, q:"Under the classic kafala system, what was a worker’s legal residence tied to?", options:[
     {t:"A sponsor, usually the employer", ok:true, why:"Correct. Changing jobs or leaving could need the sponsor’s permission."},
     {t:"The UN", why:"Kafala is a national system in some Middle Eastern states."},
     {t:"The worker’s trade union", why:"Residence depended on the sponsor, not a union."},
     {t:"Nothing: workers had full freedom to change jobs", why:"Restrictions on changing jobs were a central feature."}]},
   {id:"e2u11-q40", lesson:"e2u11-l5", level:2, q:"What did Qatar’s laws of August 30, 2020, do?", options:[
     {t:"Let workers change jobs and set a minimum wage", ok:true, why:"Correct. Workers no longer needed an employer’s no objection certificate, and the minimum wage covers all workers. The ILO said this effectively dismantled kafala; enforcement has remained a concern for rights groups."},
     {t:"Introduced kafala for the first time", why:"Kafala existed long before; these laws reformed it."},
     {t:"Banned all foreign workers", why:"The laws changed workers’ rights; they didn’t ban migration."},
     {t:"Ratified the UN Migrant Workers Convention in full", why:"Qatar has not ratified that convention."}]},
   {id:"e2u11-q41", lesson:"e2u11-l11", level:3, q:"Priya is an Irish citizen. She moves to Belgium for a job, and on a later trip drives from Belgium into the Netherlands without a passport check. Which arrangements does she use?", options:[
     {t:"EU free movement for the job, Schengen for the drive", ok:true, why:"Right. Ireland is outside Schengen, but Belgium and the Netherlands are both in it, and EU free movement gives her the right to work in Belgium."},
     {t:"Schengen for both, because Ireland is in the Schengen area", why:"Ireland is in the EU but not in Schengen. Her right to work comes from EU free movement."},
     {t:"The ECOWAS protocol", why:"ECOWAS is a West African regime."},
     {t:"Naturalization in Belgium", why:"She doesn’t need to naturalize to work in another EU country."}]},
   {id:"e2u11-q42", lesson:"e2u11-l11", level:2, q:"What is the status of the African Union Free Movement Protocol (adopted January 2018)?", options:[
     {t:"It is not in force: it lacks enough ratifications.", ok:true, why:"Correct. It needs 15 ratifications and had 4 by mid-2026. Many states have signed it, but few have ratified."},
     {t:"It has been in force across all of Africa since 2018.", why:"It needs 15 ratifications to enter into force, and had 4 by mid-2026."},
     {t:"It was replaced by the Schengen area.", why:"Schengen is European and unrelated."},
     {t:"It applies only to ECOWAS members.", why:"It is an AU protocol for the whole continent; ECOWAS has its own 1979 protocol."}]},
   {id:"e2u11-q43", lesson:"e2u11-l12", level:1, q:"What is the SDG target for remittance costs?", options:[
     {t:"By 2030, less than 3 percent, with no corridor above 5 percent", ok:true, why:"Correct: SDG target 10.c."},
     {t:"Zero cost by 2020", why:"The target is under 3 percent by 2030."},
     {t:"Under 10 percent by 2050", why:"The target is stricter and sooner."},
     {t:"There is no target", why:"SDG 10.c sets one."}]},
   {id:"e2u11-q44", lesson:"e2u11-l12", level:3, q:"Fatima compares two ways to send $200. Option A: $4 fee and a rate 4 percent worse than the market rate. Option B: $10 fee at the market rate. Which is cheaper?", options:[
     {t:"B: it costs $10, while A costs $4 + $8 = $12.", ok:true, why:"Right. B costs 5 percent of $200 and A costs 6 percent. The exchange-rate margin on A adds $8, making it dearer despite the lower fee."},
     {t:"A, because its fee is lower and the fee is the only real cost.", why:"The fee is only part of the cost; A’s worse exchange rate costs $8 more."},
     {t:"They cost the same.", why:"A costs $12 and B costs $10."},
     {t:"It can’t be worked out.", why:"Fee plus margin gives the total: $12 for A, $10 for B."}]},
   {id:"e2u11-q45", lesson:"e2u11-l12", level:2, q:"Why are recorded remittance figures thought to understate the true total?", options:[
     {t:"Informal transfers aren’t fully counted.", ok:true, why:"Correct. Money carried by hand or sent through informal networks is missed. Recorded figures cover formal channels; the latest year is also an estimate, revised later."},
     {t:"Because banks deliberately hide all transfers", why:"Formal transfers are recorded; the gap comes mainly from informal channels."},
     {t:"Because remittances are counted only every ten years", why:"The World Bank publishes estimates at least yearly."},
     {t:"They don’t: figures are exact.", why:"Measurement gaps are well documented."}]},
   {id:"e2u11-q46", lesson:"e2u11-l1", level:2, q:"Kenji’s new landlord must see his residence permit before signing the lease. Where does this check happen in the three zones of border control?", options:[
     {t:"Inside the country", ok:true, why:"Right. Checks by employers, landlords or banks are control inside the country, long after a person has crossed the line."},
     {t:"Before travel", why:"Before-travel checks happen abroad, such as visa applications and airline document checks."},
     {t:"At the line", why:"Checks at the line happen at airports, seaports and land crossings."},
     {t:"It isn’t border control at all", why:"In countries that require it, a landlord’s check carries out the state’s migration rules, so researchers count it as control inside the country."}]},
   {id:"e2u11-q47", lesson:"e2u11-l1", level:3, q:"Which sentence describes the debate about controlling entry most fairly?", options:[
     {t:"Some say communities may choose who joins; others say birthplace is luck and movement should be freer.", ok:true, why:"Right. Each side gives reasons. Writers such as Michael Walzer and Joseph Carens argued opposite positions, and a fair summary states both with their reasons."},
     {t:"Everyone agrees that states may admit or refuse anyone they like, with no limits at all, so there is no real debate.", why:"States’ power to admit is limited by international law, and some philosophers argue for much more open borders."},
     {t:"International law gives everyone a right to enter any country.", why:"There is a right to leave and to return home, but no general right to enter another country."},
     {t:"Only people who want no rules at all support more open borders.", why:"That dismisses one side. Supporters of more openness give reasons, such as fairness and economic gains."}]},
   {id:"e2u11-q48", lesson:"e2u11-l1", level:1, q:"What does Article 14 of the Universal Declaration of Human Rights say about asylum?", options:[
     {t:"Everyone has the right to seek and to enjoy asylum from persecution in other countries.", ok:true, why:"Correct. It is a right to seek protection, not a right to be admitted wherever you choose."},
     {t:"Every state must admit anyone who asks it for asylum and must let them stay for as long as they wish.", why:"Article 14 gives a right to seek asylum. It doesn’t require any one state to admit every person."},
     {t:"Only citizens of UN member states may seek asylum.", why:"The right applies to everyone."},
     {t:"Asylum may be sought only in a neighboring country.", why:"The Declaration sets no such limit."}]},
   {id:"e2u11-q49", lesson:"e2u11-l1", level:3, q:"Ravi shows his visa to an airline agent before boarding. On arrival, an officer could still refuse him. Months later, his employer checks his work permit. What does his journey show?", options:[
     {t:"Border control happens before travel, at the line and inside the country.", ok:true, why:"Right. His journey passes through all three zones, and only one of the checks happens at the line itself."},
     {t:"Airlines decide who enters a country.", why:"The airline decides only whether to carry him. The officer at the border decides on entry."},
     {t:"Once he has a visa, there are no more checks.", why:"He meets a check at the line and another inside the country."},
     {t:"Border control happens only at the border line, when a person physically arrives.", why:"Two of the three checks happen away from the line."}]},
   {id:"e2u11-q50", lesson:"e2u11-l2", level:1, q:"Which principle did the 1930 Hague Convention on nationality state?", options:[
     {t:"Each state decides under its own law who its nationals are.", ok:true, why:"Correct. International law then adds limits, such as the right to a nationality in the Universal Declaration."},
     {t:"Every child born anywhere gets the nationality of the place of birth.", why:"That would be worldwide jus soli. Most countries don’t use it."},
     {t:"Nobody may hold two nationalities.", why:"The principle is about who decides, not about banning dual nationality."},
     {t:"The UN decides each person’s nationality.", why:"No UN body decides nationality; each state does."}]},
   {id:"e2u11-q51", lesson:"e2u11-l2", level:2, q:"Where does citizenship by birth on US territory come from?", options:[
     {t:"The Fourteenth Amendment to the Constitution (1868)", ok:true, why:"Correct. In June 2026, in Trump v. Barbara, the Supreme Court held that it covers children of parents present unlawfully or temporarily."},
     {t:"A January 2025 executive order", why:"That order tried to limit citizenship by birth; the Supreme Court held it can’t be applied."},
     {t:"The 1930 Hague Convention", why:"That convention says each state decides its own nationals; it doesn’t set US rules."},
     {t:"A 2026 law passed by Congress", why:"The rule comes from the Constitution, from 1868."}]},
   {id:"e2u11-q52", lesson:"e2u11-l7", level:2, q:"Which reason is often given by governments that restrict dual citizenship?", options:[
     {t:"A citizen should have one loyalty, without conflicting duties", ok:true, why:"Right. Military service in two countries is one example of such duties. This is the main family of reasons for restricting it."},
     {t:"Dual citizens can’t travel abroad.", why:"Dual citizens can travel; this isn’t a reason governments give."},
     {t:"International law forbids it.", why:"No treaty forbids dual citizenship; each state decides."},
     {t:"It helps a country keep ties with its emigrants and diasporas abroad.", why:"That is a reason countries give for **accepting** dual citizenship."}]},
   {id:"e2u11-q53", lesson:"e2u11-l4", level:2, q:"Why is the applicant’s credibility so central in many asylum cases?", options:[
     {t:"The key events usually happened abroad, often with no witnesses or documents.", ok:true, why:"Right. So decision-makers rely on testimony and country information, and weigh whether the account is detailed, consistent and believable."},
     {t:"Because asylum seekers are assumed to be lying.", why:"Guidance asks for the benefit of the doubt for generally credible accounts; nobody is assumed to be lying."},
     {t:"Because only documents count as evidence.", why:"Testimony is evidence too, and often the main evidence."},
     {t:"Because the home country’s police confirm each story.", why:"Contacting the alleged persecutor could put the applicant in danger."}]},
   {id:"e2u11-q54", lesson:"e2u11-l8", level:2, q:"A state hands an asylum seeker to a neighbor that is known to send such people straight home to danger. What is this called?", options:[
     {t:"Chain refoulement", ok:true, why:"Right. Return “in any manner whatsoever” includes handing someone to a country that will send them on to danger."},
     {t:"Resettlement", why:"Resettlement is a planned move to a third country that admits refugees permanently."},
     {t:"Naturalization", why:"Naturalization is becoming a citizen. It has nothing to do with this case."},
     {t:"Lawful, because the first state didn’t send the person home itself", why:"Indirect return is covered by the rule too."}]},
   {id:"e2u11-q55", lesson:"e2u11-l8", level:1, q:"What does Article 33(2) of the 1951 Convention allow?", options:[
     {t:"A narrow exception for a refugee who is a serious danger to the country or community", ok:true, why:"Correct. It covers a refugee who is a danger to the country’s security, or who was convicted of a very serious crime and is a danger to the community. Courts read the exception narrowly, and human rights law still bans return to torture."},
     {t:"Return of any refugee who entered without a visa, or who arrived by sea without any papers", why:"Irregular entry is not an exception. Article 31 protects many refugees from punishment for it."},
     {t:"Return of any refugee after five years", why:"There is no such time limit."},
     {t:"Return of refugees at sea", why:"The rule applies at sea wherever a state has control."}]},
   {id:"e2u11-q56", lesson:"e2u11-l8", level:2, q:"How is the Convention against Torture’s ban on return different from Article 33 of the Refugee Convention?", options:[
     {t:"It has no exceptions and protects everyone, not only refugees.", ok:true, why:"Right. Article 3 of the Convention against Torture bans return to a real risk of torture absolutely."},
     {t:"It only protects recognized refugees.", why:"It protects every person, refugee or not."},
     {t:"It allows return of people convicted of serious crimes.", why:"That exception exists only in refugee law (Article 33(2)); the torture ban has none."},
     {t:"It applies only in Europe.", why:"It is a UN treaty with parties around the world."}]},
   {id:"e2u11-q57", lesson:"e2u11-l8", level:3, q:"Country P wants to send an asylum seeker to Country T under a “safe third country” rule. What must P check?", options:[
     {t:"Whether this person risks serious harm in T, or being sent on from T to danger", ok:true, why:"Right. The test is applied to each person, and courts look at the evidence at the time."},
     {t:"Only whether T has signed an agreement with P", why:"An agreement alone isn’t enough. The risk to the person must be checked."},
     {t:"Whether T is richer and more developed than the country the person originally fled from", why:"Wealth isn’t the test; safety for this person is."},
     {t:"Nothing: third countries are always safe", why:"The UK Supreme Court’s 2023 Rwanda judgment shows that a plan can fail this test."}]},
   {id:"e2u11-q58", lesson:"e2u11-l4", level:2, q:"A report says an asylum office’s recognition rate was 30% in one year. What should you check before comparing it with another country’s rate?", options:[
     {t:"What it counts: first decisions or appeals, which kinds of protection, and the year", ok:true, why:"Right. The same decisions can give very different rates depending on what is counted."},
     {t:"Nothing: recognition rates are always calculated in exactly the same way everywhere", why:"Methods differ, so two rates may not measure the same thing."},
     {t:"Only the population of the country", why:"Population doesn’t tell you what the rate counts."},
     {t:"Whether the office is run by UNHCR", why:"That doesn’t tell you how the rate was calculated."}]},
   {id:"e2u11-q59", lesson:"e2u11-l9", level:2, q:"Why do states and UNHCR promote complementary pathways such as work and study schemes for refugees?", options:[
     {t:"Resettlement places are far fewer than the people who need them.", ok:true, why:"Right. Complementary pathways add other legal routes to a third country."},
     {t:"They replace the 1951 Convention.", why:"They add routes; they don’t replace refugee law."},
     {t:"They send refugees back home.", why:"Voluntary repatriation is a different solution."},
     {t:"They are a form of immigration detention used while claims are checked.", why:"They are legal routes to safety, not detention."}]},
   {id:"e2u11-q60", lesson:"e2u11-l9", level:2, q:"A host country lets refugees work and open businesses. Which objective of the Global Compact on Refugees does this support most directly?", options:[
     {t:"Helping refugees become more self-reliant", ok:true, why:"Right. Work and business let refugees support themselves."},
     {t:"Expanding solutions in third countries", why:"That objective is about routes such as resettlement to another country."},
     {t:"Supporting conditions for safe return home", why:"That objective is about the home country."},
     {t:"Replacing the right to seek asylum", why:"The Compact doesn’t replace any rights; it is about sharing responsibility."}]},
   {id:"e2u11-q61", lesson:"e2u11-l10", level:1, q:"Which of these is an example of externalization?", options:[
     {t:"The EU–Turkey Statement of March 2016", ok:true, why:"Correct. EU states acted beyond their borders, through Türkiye, to manage arrivals."},
     {t:"A citizenship ceremony for new citizens", why:"That is naturalization."},
     {t:"A refugee going home by free choice", why:"That is voluntary repatriation."},
     {t:"EU free movement for workers", why:"That is free movement between member states."}]},
   {id:"e2u11-q62", lesson:"e2u11-l10", level:3, q:"An NGO calls an event a “pushback”; the government calls it “preventing unauthorized entry”. How should a neutral report describe it?", options:[
     {t:"Describe what happened, say who used each term, and report any court findings.", ok:true, why:"Right. Naming the practice and the source of each description lets readers judge the evidence."},
     {t:"Use only the government’s term, because it is official.", why:"That adopts one side’s framing."},
     {t:"Use only the NGO’s term, because NGOs are always right.", why:"That adopts the other side’s framing."},
     {t:"Leave the event out because the words are disputed.", why:"Disputed words are a reason to report carefully, not to stay silent."}]},
   {id:"e2u11-q63", lesson:"e2u11-l10", level:2, q:"What does research say about whether externalization deters arrivals?", options:[
     {t:"Studies disagree: arrivals fall on one route, but people may switch to others.", ok:true, why:"Right. The other routes are often riskier. It is also hard to know what would have happened without the policy."},
     {t:"Every study finds it stops all journeys.", why:"That overstates the evidence."},
     {t:"Every study finds it has no effect at all on how many people arrive by any route.", why:"That overstates the evidence in the other direction."},
     {t:"Nobody has studied it.", why:"It is widely studied; the findings are mixed."}]},
   {id:"e2u11-q64", lesson:"e2u11-l5", level:1, q:"According to the ILO’s December 2024 estimates, how many international migrants were in the labor force in 2022?", options:[
     {t:"About 167.7 million, about 4.7% of all workers", ok:true, why:"Correct. About two-thirds of them worked in high-income countries."},
     {t:"About 16.7 million, under 1% of all workers", why:"The ILO estimate is ten times larger."},
     {t:"About 1.7 billion, half of all workers", why:"That is far more than the ILO estimate."},
     {t:"Nobody estimates this", why:"The ILO publishes global estimates."}]},
   {id:"e2u11-q65", lesson:"e2u11-l5", level:2, q:"What do the ILO’s fair recruitment principles say about recruitment fees?", options:[
     {t:"Workers should not be charged them; the employer should pay.", ok:true, why:"Correct. Recruitment debts are a common route into exploitation."},
     {t:"Workers should pay them in advance to show commitment.", why:"The principles say the opposite."},
     {t:"Fees should equal one year’s wages.", why:"The principles say workers shouldn’t pay fees at all."},
     {t:"Governments must pay all fees.", why:"The principle is that the employer pays, not the worker."}]},
   {id:"e2u11-q66", lesson:"e2u11-l11", level:2, q:"Which EU members were outside the Schengen area in December 2026?", options:[
     {t:"Ireland and Cyprus", ok:true, why:"Correct. In December 2026 the Commission said Cyprus was ready to join, but member states had not yet decided."},
     {t:"Norway and Switzerland", why:"Both are in Schengen, but they aren’t EU members."},
     {t:"Bulgaria and Romania", why:"They became full Schengen members in January 2025."},
     {t:"France and Germany", why:"Both are founding Schengen members."}]},
   {id:"e2u11-q67", lesson:"e2u11-l11", level:1, q:"What does the Mercosur Residence Agreement give citizens of member states?", options:[
     {t:"A two-year residence and work permit that can become permanent", ok:true, why:"Correct. It was signed in 2002 and came into force in 2009."},
     {t:"Visa-free entry for up to 90 days only", why:"That describes the ECOWAS protocol of 1979."},
     {t:"Automatic citizenship in every member state", why:"It gives residence, not citizenship."},
     {t:"Nothing: it is not yet in force", why:"That describes the AU Free Movement Protocol."}]},
   {id:"e2u11-q68", lesson:"e2u11-l11", level:2, q:"What changed in West Africa in January 2025?", options:[
     {t:"Burkina Faso, Mali and Niger formally left ECOWAS.", ok:true, why:"Correct. This raised questions about free movement between them and the remaining members."},
     {t:"ECOWAS joined the Schengen area.", why:"Schengen is European."},
     {t:"The AU Free Movement Protocol came into force.", why:"It had only 4 of the 15 ratifications it needs by mid-2026."},
     {t:"ECOWAS ended visa-free entry for all members.", why:"The 1979 protocol still gives visa-free entry among members."}]},
   {id:"e2u11-q69", lesson:"e2u11-l11", level:3, q:"Amina, a Moroccan citizen, lives legally in France. She wants a job in Belgium. Which statement is accurate?", options:[
     {t:"Free movement doesn’t cover her; she follows Belgium’s rules for non-EU citizens.", ok:true, why:"Right. Free movement usually covers citizens of member states, not third-country nationals."},
     {t:"She may work anywhere in the EU because she lives in France.", why:"Legal residence in one member state doesn’t give her EU free movement rights."},
     {t:"Schengen gives her the right to work in Belgium.", why:"Schengen is about border checks, not the right to work."},
     {t:"She must become a French citizen first, or she can never work in Belgium at all.", why:"She can apply under Belgium’s national rules without becoming French."}]},
   {id:"e2u11-q70", lesson:"e2u11-l12", level:1, q:"In remittance studies, what is a “corridor”?", options:[
     {t:"The route between one sending country and one receiving country", ok:true, why:"Correct. Costs are measured corridor by corridor, and they vary widely."},
     {t:"A bank account for migrants", why:"A corridor is a route between two countries, not an account."},
     {t:"A border crossing for workers", why:"Here the word is about money transfers between countries."},
     {t:"A type of visa", why:"It has nothing to do with visas."}]},
   {id:"e2u11-q71", lesson:"e2u11-l12", level:2, q:"What did Peggy Levitt mean by “social remittances”?", options:[
     {t:"Ideas, practices and skills that travel between migrants and home", ok:true, why:"Correct. Money isn’t the only thing migration moves."},
     {t:"Money that migrants send home through social media and messaging apps", why:"The term is about ideas and practices, not the payment channel."},
     {t:"Government benefits paid to migrants", why:"Those are public payments, not remittances."},
     {t:"Gifts sent between neighbors", why:"The term is about exchanges between migrants and their home communities."}]},
   {id:"e2u11-q72", lesson:"e2u11-l12", level:3, q:"A blog subtracts the World Bank’s 2024 remittance figure from IFAD’s 2025 figure and calls the result “growth”. What is the main problem?", options:[
     {t:"Different producers may build the figures differently, so the gap may not be growth.", ok:true, why:"Right. Compare figures from the same source and edition."},
     {t:"Nothing: any two figures can be compared.", why:"Figures built with different methods can differ for reasons that have nothing to do with growth."},
     {t:"Remittances never change from year to year, so any difference must be a typing mistake.", why:"They do change; the problem is comparing figures from different sources."},
     {t:"IFAD doesn’t publish remittance figures.", why:"IFAD published a figure for 2025 in September 2026."}]}
  ]
});

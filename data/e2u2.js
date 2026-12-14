/* Social Science Primers · Sociology Unit 2 · Culture, society and the self (redone Dec 2026: 13 lessons, one idea each) */
ICA.addUnit({
  id:"e2u2", track:"e2", n:2, title:"Culture, society and the self", icon:"🎭",
  blurb:"How shared ways of living are built, passed on and changed. How societies make a living and hold together, and how people build the reality they live in. How each of us becomes a self through other people, and how groups and organizations shape what we do. Each lesson has short tasks to do in your notes app, with model answers to check against.",
  goals:[
    "Describe culture with values, beliefs, norms, sanctions, symbols and language, and say what the evidence on language and thought supports",
    "Try to understand unfamiliar customs before judging them (cultural relativism), and still think critically",
    "Explain how cultures change: new ideas, borrowing from other cultures and globalization. Recognize cultural lag",
    "Classify types of societies, and use Durkheim, Marx and Weber to describe modern life",
    "Explain social construction, the Thomas theorem, statuses, roles and Goffman’s performances",
    "Explain how a self develops (Cooley, Mead) and how agents of socialization shape us across life",
    "Analyze how groups work and why people go along with them. Explain how large organizations such as bureaucracies work, and what McDonaldization is"
  ],
  read:[
    {book:"soc", where:"Chapter 3 “Culture” (Sections 3.1–3.4)", note:"On the LibreTexts mirror every section in these chapters is numbered one higher (3.2–3.5), because the chapter introduction counts as x.1."},
    {book:"soc", where:"Chapter 4 “Society and Social Interaction” (Sections 4.1–4.3)"},
    {book:"soc", where:"Chapter 5 “Socialization” (Sections 5.1–5.4)"},
    {book:"soc", where:"Chapter 6 “Groups and Organizations” (Sections 6.1–6.3)"}
  ],
  lessons:[
  /* ===================== LESSON 1 · What culture is ===================== */
  {id:"e2u2-l1", title:"What culture is", minutes:90,
   hook:{q:"Which of these has been found in every known society?", options:["Writing","Money","Jokes","Marriage to only one partner"], answer:2, reveal:"**Jokes.** The anthropologist George Murdock listed [[cultural-universal|cultural universals]], things that appear in every society, such as language, names, jokes, families and funerals. Every society has jokes, but what people find funny varies a lot. This lesson gives you names for the parts of culture. You will use them in every later unit."},
   goals:[
     "Say what culture is and how it differs from a society",
     "Tell material culture from nonmaterial culture",
     "Tell values from beliefs, and ideal culture from real culture",
     "Explain how symbols and language carry culture, and what the evidence on language and thought supports"
   ],
   learn:[
    {h:"Culture and society", body:[
      {lead:"You rarely notice your own culture until you meet a different one. That moment of surprise is where this unit starts."},
      "**[[culture|Culture]]** is the shared, learned way of life of a group of people. It includes what they eat and how, how they greet each other, what they believe, what they celebrate, and what counts as polite or rude. A **[[society]]** is the people who share a culture and live in one place under shared rules. Put simply, society is the people, and culture is their way of life.",
      "Sociologists describe culture with four features:",
      {list:[
        "**Learned.** Almost none of it is inborn. A baby born anywhere could grow up speaking any language and following any culture’s customs.",
        "**Shared.** It belongs to a group, though never perfectly evenly. Two neighbors can have different habits because they grew up in different families, generations or religions.",
        "**Symbolic.** It works through meanings that people attach to things, words and actions.",
        "**Changing.** People keep borrowing, adapting and arguing about it. Lesson 5 shows how."
      ]},
      "Most people belong to several cultures at once: a national culture, a regional one, perhaps a religious one, and the culture of their workplace or school.",
      "Some features appear in every known society. They are called **[[cultural-universal|cultural universals]]**: language, personal names, jokes, family arrangements and funeral rites, for example. The category is universal, but its content varies widely.",
      {ex:"Every society marks death. In parts of Ghana, a coffin may be carved in a shape that reflects the person’s life, such as a fish for a fisher. A Buddhist funeral in Japan is usually quiet and formal. In Mexico, families welcome the dead home each year on the Day of the Dead, with home altars and marigolds. One universal, three very different forms.", label:"Worked example: one universal, many forms"},
      {key:"Culture is a group’s learned, shared way of life. Society is the group of people who share it."}
    ]},
    {h:"Material and nonmaterial culture", body:[
      "Culture has two sides.",
      {list:[
        "**[[material-culture|Material culture]]** is the physical things a group makes and uses: tools, clothes, buildings, food, phones.",
        "**[[nonmaterial-culture|Nonmaterial culture]]** is the ideas: values, beliefs, rules, symbols, language, and the meanings people attach to things."
      ]},
      "The two sides go together. A wedding ring is a small piece of metal: material culture. What it **means**, a promise between two people, is nonmaterial culture. Chopsticks are material culture. The rules for using them politely, such as not pointing them at people, are nonmaterial.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u2-l1-mc1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="20" y="10" width="300" height="96" rx="10" stroke-width="2"/><text x="170" y="36" text-anchor="middle">Material culture</text><text class="s" x="170" y="60" text-anchor="middle">things people make and use</text><text class="s" x="170" y="82" text-anchor="middle">a ring, chopsticks, a flag</text><path class="d-ink" d="M110 108 L110 150" stroke-width="2" fill="none" marker-end="url(#e2u2-l1-mc1)"/><text class="s" x="124" y="134">people attach meanings</text><rect class="d-rose" x="20" y="154" width="300" height="136" rx="10" stroke-width="2"/><text x="170" y="180" text-anchor="middle">Nonmaterial culture</text><text class="s" x="170" y="204" text-anchor="middle">values: what matters</text><text class="s" x="170" y="226" text-anchor="middle">beliefs: what is true</text><text class="s" x="170" y="248" text-anchor="middle">norms: how to behave</text><text class="s" x="170" y="270" text-anchor="middle">symbols and language</text></svg>', alt:"Two stacked boxes. The top box, material culture, lists things people make and use: a ring, chopsticks, a flag. An arrow labeled “people attach meanings” points down to the bottom box, nonmaterial culture, which lists values, beliefs, norms, and symbols and language.", cap:"The same object belongs to both sides: the thing itself is material, and what it means is nonmaterial."},
      {h:"Your turn 1"},
      "Open your notes app. Here are six parts of a New Year celebration. Write **M** (material) or **N** (nonmaterial) for each. The answers are on the next card.",
      {ol:[
        "Fireworks",
        "The belief that cleaning the house before New Year sweeps away bad luck",
        "A calendar for the new year",
        "The rule that children greet older relatives first",
        "A red envelope with money inside",
        "The value placed on the whole family being together"
      ]}
    ]},
    {h:"Values and beliefs", body:[
      "**Answer to Your turn 1.** Material: 1 (fireworks), 3 (the calendar) and 5 (the envelope). Nonmaterial: 2 (a belief), 4 (a norm) and 6 (a value). The envelope is material, but the custom of giving it, and what it means, are nonmaterial.",
      "Two parts of nonmaterial culture are easy to mix up:",
      {list:[
        "A **[[value]]** is a shared idea of what is good, right or important: honesty, family loyalty, independence, hard work. A value answers the question **“What matters?”**",
        "A **[[belief]]** is something people hold to be true: that education leads to a better life, or that ancestors protect the living. A belief answers **“How does the world work?”**"
      ]},
      {tip:"“Value” here doesn’t mean price. It means a shared standard of what is good or important."},
      "Values and beliefs often work together. They also explain many everyday choices.",
      {ex:"Fatima is offered a well-paid job in another city. She values success at work, which says “take the job”. She also values being close to her family, which says “stay”. Her beliefs matter too. If she believes the higher pay will let her support her parents better, the two values stop pulling against each other, and she takes the job.", label:"Worked example: values and beliefs behind one decision"},
      {h:"What people say and what people do"},
      "Societies don’t always live up to their own values. Sociologists call what a society **says** it values **[[ideal-culture|ideal culture]]**, and what people **actually do** **real culture**. A country may value equal chances for every child, while children’s futures still depend on their parents’ money. The gap is worth studying, because it shows tension and change.",
      {h:"Your turn 2"},
      "Here is an invented town survey. Work out the two percentages, then the gap between them. The answer is on the next card.",
      {table:[
        ["Question (500 adults asked)","Answered yes"],
        ["“Is eating vegetables every day important?”","390"],
        ["“Did you eat vegetables yesterday?”","195"]
      ]},
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=390/500*100` and tap **Enter**. Expected: **78**. In A2 type `=195/500*100`. Expected: **39**. In A3 type `=A1-A2`. Expected: **39**. Always start with `=`. Without it, the sheet keeps what you type as plain text. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Your turn 2: two percentages and the gap (practice sheet)"}
    ]},
    {h:"Symbols and language", body:[
      "**Answer to Your turn 2.** 390 ÷ 500 × 100 = **78%** say it is important. 195 ÷ 500 × 100 = **39%** did it yesterday. The gap is 78 − 39 = **39 percentage points**. That is the distance between ideal culture (what people say matters) and real culture (what they do). One day is a rough measure, but the gap is large.",
      "A **[[symbol]]** is anything that stands for something else because people agree it does: a flag, a ring, a red traffic light, a nod. The meaning isn’t in the object. People learn it. That is why the same gesture can mean different things in different places. A thumbs-up is friendly in many countries and rude in some others.",
      "**[[language|Language]]** is the richest system of symbols people have. It may be spoken, written or signed; sign languages are full languages. Language lets people share knowledge, make plans and tell stories. Above all, it passes culture from one generation to the next.",
      "Symbols also mark who belongs. A team’s colors, a national anthem or a community’s greeting tell members they are part of the group. That is why people argue strongly about flags, statues and street names. Changing them is never only a practical decision.",
      {h:"Your turn 3"},
      "In your notes app, write 3 to 4 sentences about one symbol from your own life. Check that you:",
      {list:[
        "name the symbol and the group that shares it;",
        "say what it means to that group;",
        "say how someone learns that meaning;",
        "say what an outsider might think it means."
      ]},
      "A model answer is on the next card."
    ]},
    {h:"Does language shape thought?", body:[
      {h:"Answer to Your turn 3 (a model)"},
      "“A white chrysanthemum is a symbol of mourning in my family’s culture. People bring them to funerals and graves. Children learn this by going to family funerals and watching what adults bring. A visitor from a country where people give white flowers as a cheerful gift might bring them to a party, and people would feel uncomfortable.”",
      "The **[[sapir-whorf|Sapir–Whorf hypothesis]]** asks whether the language you speak shapes how you think. It is named after the linguist Edward Sapir and his student Benjamin Lee Whorf, who studied Indigenous languages of North America. Researchers now separate two versions:",
      {table:[
        ["Version","Claim","What the evidence shows"],
        ["Strong","Language **decides** what you can think","Not supported: people learn new ideas, translate, and think without words"],
        ["Weak","Language **influences** some attention, memory and sorting","Supported for some small, specific effects"]
      ]}
    ]},
    {h:"What the evidence shows", body:[
      "Two often-cited findings support the weak version:",
      {list:[
        "**Color.** Russian has two basic words for blue: *goluboy* (lighter) and *siniy* (darker). In a 2007 study, Russian speakers were slightly faster at telling apart two blues from different sides of that line. English speakers saw the difference perfectly well, but didn’t get the extra speed.",
        "**Direction.** Speakers of Guugu Yimithirr, in north Queensland, Australia, describe places with compass directions: “the cup is north of the plate”, not “left of the plate”. Studies found they keep track of direction very well."
      ]},
      {key:"Not having a word for something doesn’t stop people from thinking it. English speakers understand the German word *Schadenfreude* (pleasure at someone else’s bad luck) as soon as it is explained."},
      {tip:"Some textbooks say Sapir and Whorf “advanced this idea” together in the 1920s. They never published one joint hypothesis. Sapir wrote about it in the late 1920s, Whorf’s best-known essays date from around 1940, and other scholars attached the joint label later."}
    ]},
    {h:"Common mistakes", body:[
      {list:[
        "**“Culture means a country’s customs.”** Nations are one level. Regions, religions, generations and workplaces have cultures too, and most people belong to several.",
        "**“People in culture X all believe Y.”** Cultures are shared unevenly. Say “many people in X, especially in these groups, tend to…”, and give evidence.",
        "**“The meaning is in the object.”** A flag is cloth. Its meaning is learned and shared, and it can change.",
        "**“No word for it means no idea of it.”** The evidence supports only small effects of language on thought, not a wall around what people can think."
      ]},
      {tip:"When you describe a culture, use the words from this lesson: material or nonmaterial, value or belief, ideal or real. Lesson 2 adds the rules people follow: norms."}
    ]}
   ],
   try:[
    {id:"e2u2-l1-x6", after:1, type:"mcq", q:"Which of these are part of **nonmaterial** culture? Choose all that apply.", options:[
      {t:"The belief that elders should be served first at a meal", ok:true, why:"A belief and a norm: ideas and rules, not objects."},
      {t:"The meaning of a wedding ring", ok:true, why:"The ring is material, but what it *means* is nonmaterial culture: a shared symbol."},
      {t:"The value placed on punctuality", ok:true, why:"Values are ideas about what matters: nonmaterial."},
      {t:"A pair of chopsticks", why:"Chopsticks are physical objects, so they are material culture. The rules about using them politely are nonmaterial."},
      {t:"A mosque, temple or church building", why:"The building is material culture. The rituals and beliefs practiced inside it are nonmaterial."}
    ]},
    {id:"e2u2-l1-x9", after:2, type:"sort", q:"Value or belief? A value says what matters; a belief says what is true.", buckets:["Value","Belief"], items:[
      {t:"Being loyal to your family is important.", b:0, why:"It says what is good and worth aiming for: a value."},
      {t:"Hard work leads to success.", b:1, why:"It is a claim about how the world works, held to be true: a belief."},
      {t:"Treating guests generously is right.", b:0, why:"It names something good to do: a value (hospitality)."},
      {t:"Ancestors watch over the living.", b:1, why:"It is held to be true about the world: a belief."},
      {t:"Personal freedom matters more than tradition.", b:0, why:"It ranks what matters most: a value."},
      {t:"A university degree brings a higher income.", b:1, why:"It is a claim about cause and effect that people hold to be true: a belief. (It may or may not be true for a given person.)"}
    ]},
    {id:"e2u2-l1-x10", after:2, type:"mcq", q:"A company’s website says it values “time with family”. Yet most staff answer work emails late at night, and managers praise those who do. What does this gap show?", options:[
      {t:"Ideal culture differs from real culture.", ok:true, why:"Right. The stated value is ideal culture. What people actually do, and what gets praised, is real culture."},
      {t:"Material culture differs from nonmaterial culture.", why:"Emails and phones are material, but the point here is the gap between a stated value and actual behavior."},
      {t:"A cultural universal is at work.", why:"A cultural universal is a feature found in every society. This is one company’s gap between words and practice."},
      {t:"The company has no culture.", why:"It has a culture; it just isn’t the one its website describes. The real culture rewards late-night work."}
    ]},
    {id:"e2u2-l1-x11", after:3, type:"mcq", q:"A visitor gives a thumbs-up to thank a store owner. The owner looks offended. What best explains this?", options:[
      {t:"The meaning of a symbol is learned, so it can differ between cultures.", ok:true, why:"Right. A gesture is a symbol. Its meaning comes from shared agreement in a group, and groups agree on different meanings."},
      {t:"The store owner doesn’t understand gestures.", why:"The owner understood the gesture in their own culture’s way. The meanings differ; neither person lacks understanding."},
      {t:"A thumbs-up has one true meaning that the visitor got wrong.", why:"Symbols have no meaning outside the groups that use them. That is what makes them symbols."},
      {t:"The store owner is rude to visitors.", why:"Nothing suggests rudeness. The owner reacted to what the gesture means in their own culture."}
    ]},
    {id:"e2u2-l1-x4", after:5, type:"spot", q:"A blog post summarizes language research. Tap each claim that goes beyond what the evidence shows.", ask:"overstates the evidence", parts:[
      "In a 2007 experiment, ",
      {t:"Russian speakers were slightly faster at telling apart two blues that their language names with different words.", flag:false, why:"This matches the study’s actual finding. Russian has two words: goluboy (light blue) and siniy (dark blue). Speakers were a little faster when the two blues fell on different sides of that line."},
      " ",
      {t:"English speakers did not show this advantage.", flag:false, why:"Also accurate. The comparison group is what makes the result meaningful."},
      " ",
      {t:"This proves that English speakers cannot see the difference between light and dark blue.", flag:true, why:"Nothing in the study suggests English speakers can’t see the difference. They distinguished the colors fine; they simply showed no extra speed-up at a category boundary. This is the strong version, which the evidence doesn’t support."},
      " ",
      {t:"So the language you speak completely determines what you are able to think.", flag:true, why:"A small effect on one task can’t support a claim about all thought. This is the strong version, which most researchers reject. They accept only that language can influence some attention and memory."},
      " ",
      {t:"Researchers describe effects like this as support for the weak version of the Sapir–Whorf hypothesis.", flag:false, why:"Correct: this is how the finding is usually interpreted."}
    ], why:"The study supports the weak claim (language can nudge perception) and nothing stronger."}
   ],
   apply:{intro:"Look at the culture in your own home. This is observation and reflection only.", tasks:[
     {t:"Pick one object in your home and describe the nonmaterial culture attached to it.", how:["Choose something ordinary: a cooking pot, a calendar, a school uniform, a phone.","List the values, beliefs and norms connected with it: who uses it, when, and what counts as using it properly.","Imagine explaining it to a visitor from a very different culture. What would surprise them?"], write:"The object… Values and beliefs around it… Norms for using it… What a visitor might find surprising…"}
   ], proof:"Notes on one object: the values, beliefs and norms attached to it, and what an outsider might find surprising."},
   read:[
     {book:"soc", where:"Chapter 3 “Culture”, Section 3.1 “What Is Culture?” and Section 3.2 “Elements of Culture” (values, beliefs, symbols and language)"}
   ]
  },
  /* ===================== LESSON 2 · Norms and sanctions ===================== */
  {id:"e2u2-l6", title:"Norms and sanctions", minutes:85,
   hook:{q:"In a quiet library, someone takes a phone call loudly. Nobody says a word, but several people stare. In sociology terms, what just happened?", options:["A law was broken and punished","A shared rule was broken, and people reacted to it","Nothing: no written rule was broken","Everyone changed their values"], answer:1, reveal:"**A shared rule was broken, and people reacted.** The rule “keep quiet in a library” may not be written anywhere, but almost everyone knows it. Sociologists call such rules **norms**, and the stares are a **sanction**. This lesson shows the kinds of norms and sanctions, and why most people follow norms even when nobody is watching."},
   goals:[
     "Tell formal norms from informal norms",
     "Classify norms as folkways, mores or laws by their moral weight",
     "Classify sanctions as positive or negative, formal or informal",
     "Explain why people follow norms when nobody is watching, and how norms change"
   ],
   learn:[
    {h:"Norms: rules people share", body:[
      {lead:"Wait your turn. Don’t shout in a hospital. Say hello when you arrive. Most of the rules you follow every day were never written down."},
      "A **[[norm]]** is a shared expectation about how people should behave in a group or a situation. People learn most norms by watching, copying and being gently corrected, usually as children.",
      "Norms differ in how official they are:",
      {list:[
        "A **[[formal-norm|formal norm]]** is written down and enforced by an organization or the state: a law, a school rule, a sign on a train that says “No eating”.",
        "An **[[informal-norm|informal norm]]** is unwritten, but most people know it: don’t stand too close to strangers, don’t read someone else’s messages over their shoulder."
      ]},
      "Norms depend on the setting. Shouting is expected at a soccer match and forbidden in a hospital ward. The same action can follow one norm and break another.",
      {h:"Your turn 1"},
      "Think of a bus or train ride where you live. In your notes app, write three norms that riders follow. For each one, write **formal** (posted or written somewhere) or **informal** (unwritten). Example answers are on the next card."
    ]},
    {h:"How much a norm matters: folkways, mores and laws", body:[
      "**Answer to Your turn 1 (examples).** Formal: “Pay the fare” and “Give priority seats to people who need them” (both usually posted). Informal: “Let people off before you get on”, “Don’t take up two seats on a crowded train” and “Keep phone calls short and quiet”. Your list will differ, because norms vary from place to place.",
      "Some norms matter much more than others. The sociologist William Graham Sumner (1906) gave three words that are still used:",
      {list:[
        "**[[folkway|Folkways]]** are everyday customs with little moral weight: how to greet someone, what to wear to dinner. Breaking one is awkward, not wrong.",
        "**[[more|Mores]]** (said “mor-ays”) are norms about right and wrong: honesty, respect for the dead, not cheating. Breaking one brings strong disapproval. The word is almost always plural, so say “one of the mores”, not “a more”.",
        "**[[law|Laws]]** are formal norms written and enforced by the state, with official penalties."
      ]},
      "These are two separate questions. How much moral weight does the norm carry? And is it written and enforced by an authority? A law can carry great moral weight (laws against theft) or almost none (which side of the road to drive on).",
      {fig:'<svg viewBox="0 0 340 288"><defs><marker id="e2u2-l1-nm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-ink" d="M62 252 L334 252" stroke-width="2" fill="none" marker-end="url(#e2u2-l1-nm1)"/><path class="d-ink" d="M62 252 L62 8" stroke-width="2" fill="none" marker-end="url(#e2u2-l1-nm1)"/><text x="198" y="278" text-anchor="middle">more moral weight →</text><text class="s" x="31" y="72" text-anchor="middle">formal</text><text class="s" x="31" y="196" text-anchor="middle">informal</text><rect class="d-lup" x="72" y="20" width="262" height="92" rx="10" stroke-width="2"/><text x="203" y="44" text-anchor="middle">Laws (formal norms)</text><text class="s" x="136" y="74" text-anchor="middle">drive on the left</text><text class="s" x="136" y="92" text-anchor="middle">or the right</text><text class="s" x="270" y="74" text-anchor="middle">laws against</text><text class="s" x="270" y="92" text-anchor="middle">theft or assault</text><rect class="d-sage" x="72" y="134" width="126" height="104" rx="10" stroke-width="2"/><text x="135" y="160" text-anchor="middle">Folkways</text><text class="s" x="135" y="184" text-anchor="middle">bow, handshake,</text><text class="s" x="135" y="201" text-anchor="middle">shoes off</text><text class="s" x="135" y="218" text-anchor="middle">indoors</text><rect class="d-rose" x="208" y="134" width="126" height="104" rx="10" stroke-width="2"/><text x="271" y="160" text-anchor="middle">Mores</text><text class="s" x="271" y="184" text-anchor="middle">honesty, loyalty,</text><text class="s" x="271" y="201" text-anchor="middle">respect for</text><text class="s" x="271" y="218" text-anchor="middle">the dead</text></svg>', alt:"A chart with moral weight increasing to the right and formality increasing upward. Folkways are bottom left, mores bottom right, and laws span the top from low-moral-weight traffic rules to high-moral-weight laws against theft.", cap:"Two separate questions: how much moral weight does a norm carry, and is it written and enforced by an authority? Laws can be anywhere along the moral axis."},
      {ex:"Mei eats a sandwich on a metro train where a posted rule bans eating.\nFormal or informal? Formal: the rule is written and posted.\nMoral weight? Low. Most people find it annoying, not wicked, so it is close to a folkway that has been made official.\nThe same sandwich on a long-distance train with a dining car breaks no norm at all.", label:"Worked example: classifying one norm"}
    ]},
    {h:"Sanctions: how groups keep norms in place", body:[
      "A **[[sanction]]** is a reaction that rewards following a norm or punishes breaking it. Sanctions are one form of **[[social-control|social control]]**: the ways a group keeps its members following its norms. (Unit 3 looks at social control in more detail.)",
      "Sanctions vary in two ways. **Positive** sanctions reward; **negative** sanctions punish. **Informal** sanctions come from people around you; **formal** sanctions come through an organization’s official process.",
      {table:[
        ["","Positive (reward)","Negative (punishment)"],
        ["Informal","A smile, praise, an invitation","A frown, gossip, being left out"],
        ["Formal","An award, a promotion, a certificate","A fine, a suspension, a prison sentence"]
      ]},
      "Most daily sanctions are tiny, like a look or a thank-you, but together they keep social life running.",
      {h:"Your turn 2"},
      "Kenji plays on a soccer team. In your notes, classify each sanction as positive or negative, and formal or informal. The answers are on the next card.",
      {ol:[
        "The league gives Kenji a “fair play” certificate at the end of the season.",
        "His teammates cheer when he passes the ball instead of shooting.",
        "The league fines the team because a player argued with the referee.",
        "Teammates make jokes about a player who always arrives late."
      ]}
    ]},
    {h:"Norms inside us, and norms that change", body:[
      "**Answer to Your turn 2.** (1) Positive and formal: an official award. (2) Positive and informal: friendly approval. (3) Negative and formal: a penalty under the league’s rules. (4) Negative and informal: teasing from the group.",
      "Most people follow most norms without thinking. Sociologists say norms become **internalized**: they become part of how we feel. So people feel embarrassed or guilty even when nobody is watching. That inner sanction is often stronger than any outside one.",
      "You often notice a norm only when someone breaks it. In the 1960s the sociologist Harold Garfinkel described how he asked students to break small everyday norms on purpose. In one task, students acted like polite boarders (people who rent a room) in their own family homes. Families were confused and upset, even angry, which showed how strong these unwritten rules are. Today such exercises must be harmless and approved by an ethics committee, and teachers often use them as thought experiments instead.",
      "Norms also change. In many countries, smoking indoors, driving without a seat belt and fathers doing little childcare were once normal. Laws and informal norms often change at different speeds.",
      {h:"Your turn 3"},
      "A student watches people on 40 train rides where a sign bans eating. She sees 25 people eat anyway. Of those 25: 20 get no reaction, 4 get annoyed looks, and 1 gets a fine from a staff member.",
      {ol:[
        "What percentage of the 25 got any sanction at all?",
        "What percentage got a formal sanction?",
        "What does this suggest about how this norm is enforced?"
      ]},
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=(4+1)/25*100` and tap **Enter**. Expected: **20**. In A2 type `=1/25*100`. Expected: **4**. Always start with `=`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Your turn 3: work out two percentages (practice sheet)"},
      "The answers are on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3.** (1) 4 + 1 = 5 people got a sanction: 5 ÷ 25 × 100 = **20%**. (2) 1 ÷ 25 × 100 = **4%**. (3) Most rule-breakers faced nothing, and formal sanctions were rare. Where this norm is kept, it is kept mainly by informal sanctions and by people’s own sense of the rule. (These numbers are invented; a real study would need many more rides.)",
      {list:[
        "**“Laws are always about right and wrong.”** Some laws carry little moral weight, such as parking rules. Some strong mores are not laws, such as keeping a friend’s secret.",
        "**“Informal means weak.”** Being left out by friends can hurt more than a small fine.",
        "**“Norms are the same everywhere.”** A handshake, a bow and a kiss on the cheek are each the polite greeting somewhere, and each would be odd somewhere else.",
        "**“Norms are applied to everyone equally.”** The same behavior can be sanctioned differently depending on who does it. Unit 3 looks at this."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l1-x1", after:1, type:"sort", q:"Sort each norm by type. Think about moral weight and whether a state writes and enforces it.", buckets:["Folkways","Mores","Laws"], items:[
      {t:"Bowing slightly when you meet a colleague in Japan", b:0, why:"A greeting custom. Getting it wrong is awkward, not immoral: a folkway."},
      {t:"Not copying another student’s essay and submitting it as your own", b:1, why:"Plagiarism provokes moral outrage and shame because it is dishonest: one of the mores. (Universities also write it into formal rules, but its weight comes from the moral view behind it.)"},
      {t:"Paying income tax on your earnings", b:2, why:"Written by the state and enforced with official penalties: a law."},
      {t:"Saying “bon appétit” or a similar phrase before a shared meal", b:0, why:"A polite habit with no moral weight: a folkway."},
      {t:"Not mocking someone at their parent’s funeral", b:1, why:"Respect for the dead and the grieving is a strong moral expectation in almost every culture, though no law requires it: one of the mores."},
      {t:"Stopping at a red traffic light", b:2, why:"A formal rule enforced by police and fines: a law. Its moral weight comes mostly from the safety of others."},
      {t:"Letting passengers off a train before you get on", b:0, why:"A widely followed courtesy. Breaking it earns irritated looks, not moral condemnation: a folkway."}
    ]},
    {id:"e2u2-l6-x1", after:1, type:"mcq", q:"A city law says households must put out paper for recycling on Tuesdays and plastics on Fridays. Most people would not call someone who mixes up the days a bad person. What does this show?", options:[
      {t:"A law can carry very little moral weight.", ok:true, why:"Right. Formality and moral weight are separate questions. This rule is formal (a law) but carries little moral weight."},
      {t:"It isn’t really a norm, because nobody cares.", why:"It is a shared, written expectation that the city enforces, so it is a formal norm. Low moral weight doesn’t stop it being a norm."},
      {t:"It belongs with the mores, because the city enforces it.", why:"Mores are norms with strong moral weight. Enforcement by the city makes it a law; the mild reaction shows low moral weight."},
      {t:"All laws are folkways.", why:"Some laws carry great moral weight, such as laws against assault. This one happens to carry little."}
    ]},
    {id:"e2u2-l1-x2", after:2, type:"sort", q:"Classify each sanction.", buckets:["Positive and informal","Positive and formal","Negative and informal","Negative and formal"], items:[
      {t:"A neighbor thanks Sione warmly for clearing the shared path", b:0, why:"A reward (positive) given personally, with no official process (informal)."},
      {t:"Ana receives a long-service award at her workplace ceremony", b:1, why:"A reward (positive) given through an organization’s official procedure (formal)."},
      {t:"Friends stop inviting Dmitri after he keeps canceling at the last minute", b:2, why:"A punishment (negative) applied without any rule or official body (informal)."},
      {t:"Fatima’s library charges her a fee for a book returned two months late", b:3, why:"A penalty (negative) set out in written rules and applied by the organization (formal)."},
      {t:"Classmates roll their eyes when Kenji checks his phone during a presentation", b:2, why:"This is disapproval (negative) shown informally. Small signals like this enforce most everyday norms."},
      {t:"A city gives a community group a certificate for its clean-up project", b:1, why:"A reward (positive) given officially by an authority (formal)."}
    ]},
    {id:"e2u2-l6-x2", after:3, type:"number", q:"In an invented study, observers count **80** people who cross a street against the red light. **6** of them get a ticket from the police. What percentage got a formal sanction?", answer:7.5, tol:0.05, unit:"%", why:"6 ÷ 80 = 0.075, and 0.075 × 100 = **7.5%**. Most people who broke this law faced no formal sanction, so the law is kept mainly by habit, safety and informal pressure.", wrongs:[
      {v:13.3, tol:0.1, why:"You divided 80 by 6. Put the part (6) on top and the whole (80) on the bottom."},
      {v:0.075, tol:0.001, why:"That’s the proportion. Multiply by 100 to turn it into a percentage."},
      {v:92.5, tol:0.05, why:"That’s the share who did **not** get a ticket (74 of 80)."},
      {v:6, tol:0, why:"6 is the number of people, not a percentage. Divide by 80, then multiply by 100."}
    ], hint2:"Percentage = part ÷ whole × 100."},
    {id:"e2u2-l6-x3", after:3, type:"explain", q:"At 3 a.m. on an empty street, with no police and no cameras, most drivers still stop at a red light. Explain why, using the ideas of norms, sanctions and internalization.", size:"3–4 sentences", model:"Stopping at a red light is a formal norm, a law, and it also carries some moral weight because it protects other people. At 3 a.m. there is almost no chance of a formal sanction such as a fine. But most drivers have internalized the norm: it has become part of how they feel, so running the light would feel wrong or make them anxious. That inner sanction, together with habit, keeps them following the norm when nobody is watching.", points:["Identifies the red-light rule as a norm (a law)", "Notes that outside sanctions are unlikely at that time", "Explains internalization: the norm has become part of how people feel", "Concludes that inner sanctions or habit keep people following it"]}
   ],
   apply:{intro:"Notice norms around you. This is observation only. Don’t record or photograph people, and do nothing that could embarrass anyone. You don’t have to do it now: save your notes and come back to finish this task later.", tasks:[
     {t:"Spend some time in a public place (a café, bus, park or a line in a store) and list five unwritten rules people follow.", how:["Sit somewhere comfortable and watch. Don’t take photos or notes about people who could be identified.","Write down five behaviors that almost everyone follows without being told.","For each, decide: is it a folkway, or one of the mores? Then note any sanction you saw (a look, a thank-you, a comment)."], write:"Where you were… Rule 1… Rule 2… Rule 3… Rule 4… Rule 5… Folkway or mores for each… Sanctions you noticed…"}
   ], proof:"Notes with five observed norms, each classified as a folkway or one of the mores, and any sanctions you saw."},
   read:[
     {book:"soc", where:"Chapter 3 “Culture”, Section 3.2 “Elements of Culture” (norms and sanctions)"}
   ]
  },
  /* ===================== LESSON 3 · Meeting other cultures ===================== */
  {id:"e2u2-l7", title:"Meeting other cultures", minutes:85,
   hook:{q:"A custom in another culture seems strange to you. What is the best first step, from a sociologist’s point of view?", options:["Decide whether it is right or wrong","Find out what it means to the people who practice it","Start doing it yourself","Avoid the people who practice it"], answer:1, reveal:"**Find out what it means to the people who practice it.** Sociologists call this habit **cultural relativism**. It doesn’t mean you may never judge. It means you understand first. This lesson compares three ways of seeing other cultures, and what happens when you live among unfamiliar norms."},
   goals:[
     "Recognize ethnocentrism and xenocentrism in everyday statements",
     "Use cultural relativism as a method, and explain why it isn’t “anything goes”",
     "Describe culture shock and its common phases, and say why real experiences vary",
     "Compare two views on judging other cultures’ practices"
   ],
   learn:[
    {h:"Ethnocentrism: judging by your own standards", body:[
      {lead:"Calling another people’s food “weird” because it isn’t what you grew up with is a small, everyday example of ethnocentrism."},
      "**[[ethnocentrism|Ethnocentrism]]** means judging other cultures by the standards of your own, and assuming your own way is normal or best. William Graham Sumner made the word popular in 1906.",
      "Mild ethnocentrism, such as pride in your own group’s food or music, is very common. Strong ethnocentrism is more harmful. It produces stereotypes and conflict, and it has been used to justify **[[cultural-imperialism|cultural imperialism]]**: forcing one culture’s language, religion or values on other peoples. Many colonial governments, for example, banned local languages in schools.",
      "Ethnocentrism can also shape research. Social scientists have noted that much published psychology and sociology studies people in a few wealthy, mostly Western countries, then treats the results as true for all humans. Good practice is to say where findings come from and to test them elsewhere."
    ]},
    {h:"Cultural relativism: understand first", body:[
      "**[[cultural-relativism|Cultural relativism]]** means trying to understand a practice by the standards and circumstances of the culture it belongs to, before judging it. A sociologist asks: What need does this practice meet? What beliefs support it? What limits do people face?",
      {ex:"Tomás visits relatives in a country where people eat with their right hand from a shared dish.\nEthnocentric reaction: “That’s unhygienic. We use cutlery properly.”\nRelativist approach: learn the norms (wash hands before the meal, use the right hand, take from the part of the dish in front of you) and the values behind them (sharing and hospitality).", label:"Worked example: two reactions to one meal"},
      {tip:"Understanding a practice is not the same as approving of it. Relativism asks you to understand first."},
      {h:"Your turn 1"},
      "Hana stays with a family who take off their shoes at the door, wear house slippers indoors, and change into separate slippers for the bathroom. Her first thought is: “So many pointless rules.”",
      "In your notes app, write one sentence that names Hana’s reaction. Then write two questions a cultural relativist would ask about the custom. A model answer is on the next card."
    ]},
    {h:"Xenocentrism: the opposite mistake", body:[
      "**Answer to Your turn 1 (a model).** Hana’s reaction is ethnocentric: she judges the custom by her own home’s standards. A relativist might ask: “What do the family believe about keeping the house clean?” and “What would it mean to a host if a guest wore bathroom slippers in the kitchen?”",
      "**[[xenocentrism|Xenocentrism]]** is the reverse of ethnocentrism: believing that another culture is better than your own. Assuming that imported goods are always better than local ones is a common example. Xenocentrism can have real costs. People may look down on local languages, products or knowledge, often following global differences in wealth and prestige.",
      {table:[
        ["Stance","What it assumes","Example"],
        ["Ethnocentrism","My culture is the standard","“Their food is strange.”"],
        ["Xenocentrism","Another culture is better","“Only foreign brands are good.”"],
        ["Cultural relativism","Understand it in its own setting first","“Why do they eat this way?”"]
      ]},
      "Both ethnocentrism and xenocentrism **rank** cultures. Cultural relativism tries to **understand** them."
    ]},
    {h:"Relativism is a method, not “anything goes”", body:[
      "People sometimes think cultural relativism means you can never criticize any custom. Scholars separate two ideas:",
      {list:[
        "**Relativism as a method:** set aside your judgment while you try to understand. This is standard good practice in research.",
        "**Relativism as a moral position:** no practice can ever be judged from outside. Many scholars reject this, because it would stop anyone criticizing serious harm."
      ]},
      {ex:"A researcher studies a farming village where families want many children. She learns that there are no pensions, so adult children support their parents in old age. Having many children makes sense in that setting. She also reports that many girls leave school early, which limits their choices. She has explained the practice first. Then she has described its effects with evidence.", label:"Worked example: understand, then evaluate"},
      "People inside every culture also debate their own practices. So “the culture” rarely speaks with one voice. A careful study reports who supports a practice, who opposes it, and why."
    ]},
    {h:"Two views on judging other cultures", body:[
      {h:"Your turn 2"},
      "Here are two views on judging other cultures’ practices. In your notes, write **one strength and one risk** of each view. A model answer is on the next card.",
      {list:[
        "**View A:** “Outsiders should never criticize another culture’s practices.”",
        "**View B:** “The same human rights standards apply to everyone, everywhere.”"
      ]}
    ]},
    {h:"Culture shock", body:[
      "**Answer to Your turn 2 (a model).** View A’s strength: it protects against snap, ethnocentric judgments and against outsiders imposing their ways. Its risk: it can leave real harm unchallenged, and it ignores people inside the culture who want change. View B’s strength: it protects individuals wherever they live. Its risk: outsiders may apply the standards without understanding the setting, which can look like cultural imperialism. Many scholars try to combine the two: understand first, then judge with evidence and with the views of people inside the culture.",
      "**[[culture-shock|Culture shock]]** is the confusion and stress of living among unfamiliar norms, for example after moving abroad. The anthropologist Kalervo Oberg described it in a 1960 article. It is often described in four phases:",
      {ol:[
        "**Honeymoon:** excitement and curiosity.",
        "**Frustration:** small differences pile up; people feel tired, irritable or homesick. Ethnocentric thoughts are common here (“at home we do it properly”).",
        "**Adjustment:** routines form, and the new norms start to make sense.",
        "**Adaptation:** the person feels at ease."
      ]},
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="e2u2-l7-cs1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-ink" d="M30 210 L330 210" stroke-width="2" fill="none" marker-end="url(#e2u2-l7-cs1)"/><path class="d-ink" d="M30 210 L30 14" stroke-width="2" fill="none" marker-end="url(#e2u2-l7-cs1)"/><text class="s" x="40" y="16">how good it feels</text><text x="180" y="238" text-anchor="middle">time in the new place →</text><path class="d-ink" d="M40 60 C 80 40 100 50 130 120 C 150 170 170 180 200 160 C 240 130 270 80 320 70" stroke-width="3" fill="none"/><text class="s" x="70" y="38" text-anchor="middle">honeymoon</text><text class="s" x="160" y="200" text-anchor="middle">frustration</text><text class="s" x="244" y="152" text-anchor="middle">adjustment</text><text class="s" x="290" y="58" text-anchor="middle">adaptation</text></svg>', alt:"A curve over time. It starts high (honeymoon), drops to a low point (frustration), rises (adjustment) and levels off high again (adaptation).", cap:"The common “U-curve” model of culture shock. Many people’s experience doesn’t follow this neat shape."},
      "Research has found that this neat curve fits some people and not others. Language skills, friends and support, discrimination, the reason for moving (study, work or escaping danger) and earlier experience all change how people adjust. Many people also feel **reverse culture shock** when they return home and find their own culture unfamiliar.",
      {h:"Your turn 3"},
      "An invented survey asks the same 200 international students, at three points in their first year, whether they “often feel homesick”.",
      {table:[
        ["Month","Said “often homesick”"],
        ["Month 1","20%"],
        ["Month 3","55%"],
        ["Month 9","25%"]
      ]},
      {ol:[
        "How many students said “often homesick” in month 3?",
        "Which phase of the common model does month 3 fit best?",
        "Give one reason why a student might not follow this pattern."
      ]},
      "The answers are on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3.** (1) 55% of 200 = 0.55 × 200 = **110 students**. (2) The **frustration** phase: homesickness peaks after the first excitement wears off. (3) Any one of these: a student who already speaks the language, has family nearby, or has lived abroad before may adjust faster; a student facing discrimination or money problems may take longer.",
      {list:[
        "**“Relativism means every practice is equally good.”** It is a method for understanding first. Evaluation can follow, based on evidence.",
        "**“Only foreigners are ethnocentric.”** Everyone learns to see their own culture as normal. Noticing it in yourself is the first step.",
        "**“Admiring other cultures is always open-minded.”** Assuming another culture is better, without looking closely, is xenocentrism: another way of ranking instead of understanding.",
        "**“Culture shock follows a fixed schedule.”** The phases are a common pattern, not a fixed schedule."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l7-x1", after:2, type:"sort", q:"Which stance does each statement show?", buckets:["Ethnocentrism","Xenocentrism","Cultural relativism"], items:[
      {t:"“Their music is just noise. Ours has real melodies.”", b:0, why:"Judging another culture’s music by your own standards, and ranking yours higher: ethnocentrism."},
      {t:"“Anything made abroad is better than what we make here.”", b:1, why:"Assuming another culture’s products are better: xenocentrism."},
      {t:"“I wonder what the long greeting means to people here.”", b:2, why:"Trying to understand a custom in its own setting: cultural relativism."},
      {t:"“Our way of raising children is the only sensible way.”", b:0, why:"Treating your own culture as the standard for all: ethnocentrism."},
      {t:"“Our own language sounds embarrassing next to theirs.”", b:1, why:"Looking down on your own culture and up at another: xenocentrism."},
      {t:"“Before I judge the custom, I’ll ask what need it meets.”", b:2, why:"Understanding before judging is the method of cultural relativism."}
    ]},
    {id:"e2u2-l1-x5", after:3, type:"mcq", q:"Lucía says: “If we practice cultural relativism, we’re never allowed to criticize any custom.” What is the best response?", options:[
      {t:"No: you understand a custom in context first, then evaluate it.", ok:true, why:"Right. Cultural relativism is a method for understanding practices in context first; you can still evaluate them afterward, for example against human rights standards. It guards against snap ethnocentric judgments. It doesn’t forbid careful moral evaluation once you understand the practice."},
      {t:"She’s right: sociologists must treat every practice as equally good.", why:"That confuses a research method with a moral claim. Sociologists regularly study practices that cause harm and say so, based on evidence."},
      {t:"Cultural relativism only applies to foreign cultures, not to your own.", why:"Relativism applies to any culture, including subcultures in your own society. It means understanding practices in their setting, wherever they are."},
      {t:"Cultural relativism means you should adopt other cultures’ customs yourself.", why:"Understanding a custom doesn’t mean adopting it. Believing other cultures’ ways are better is xenocentrism, a different idea."}
    ]},
    {id:"e2u2-l1-x3", after:5, type:"match", q:"Match each situation to the concept it shows best.", pairs:[
      ["Abroad, Oluwaseun calls the food “strange and dirty” because it isn’t cooked his family’s way.","Ethnocentrism","He judges another culture by his own culture’s standards and assumes his way is the right one."],
      ["Hana says only imported clothes are good and local brands are always worse.","Xenocentrism","She assumes that another culture’s products are better than her own. This is the reverse of ethnocentrism."],
      ["A researcher asks why families with no pensions want many children, before judging.","Cultural relativism","She explains the practice in terms of the culture’s own circumstances before judging it."],
      ["Three weeks after moving abroad, Amara feels tired, irritable and homesick.","Culture shock","The stress of unfamiliar norms after the first excitement wears off is culture shock."],
      ["A colonial government bans the local language in schools.","Cultural imperialism","Forcing one culture’s language and values on another people is cultural imperialism."]
    ]},
    {id:"e2u2-l1-x7", after:5, type:"order", q:"Put the phases of culture shock in the order they are often described. (Real experiences vary, but this is the common model.)", items:[
      {t:"Excitement: everything new feels fascinating (the “honeymoon”)", why:"Most descriptions begin with enthusiasm, before differences start to wear on a newcomer."},
      {t:"Frustration: small differences pile up; irritation and homesickness grow", why:"Once the novelty fades, unfamiliar norms become tiring. This is the “shock” itself."},
      {t:"Adjustment: routines form and the new norms start to make sense", why:"With time, people learn the unwritten rules and find their footing."},
      {t:"Adaptation: the person functions comfortably in both cultures", why:"The final phase is feeling at ease. Many people then feel reverse culture shock when they return home."}
    ]},
    {id:"e2u2-l1-x8", after:5, type:"explain", q:"Ana is staying with a family in another country. They leave a little food on their plates, and she thinks, ‘How wasteful. At home we do it properly.’ Explain her reaction using ethnocentrism, and describe what a culturally relativist response would look like.", size:"3–5 sentences", model:"Ana’s reaction is ethnocentrism, William Graham Sumner’s term for judging another culture by the standards of your own. It is a common part of culture shock, when unfamiliar norms cause stress and thoughts like ‘at home we do it properly’. Cultural relativism means trying to understand a practice within its own setting. Here, leaving a little food may be a polite signal that the host has given more than enough. A relativist response would be to watch or ask what the practice means before judging it. That differs from xenocentrism, which would assume the other culture is simply better.", points:["Identifies Ana’s reaction as ethnocentrism", "Defines cultural relativism as understanding a practice in its own setting", "Describes a relativist response, such as asking what the practice means", "Links the reaction to culture shock or tells relativism apart from xenocentrism"]}
   ],
   apply:{intro:"Practice cultural relativism on a custom you once found strange.", tasks:[
     {t:"Recall a time you found another group’s custom strange. Rewrite your first reaction using cultural relativism.", how:["Write your honest first reaction in one or two sentences.","Then ask: what circumstances, values or beliefs might make this custom sensible to the people who practice it? Look it up in a reliable source if you can, such as an encyclopedia or a museum website.","Finally, note whether your view changed, and whether any real concerns remain after understanding it."], write:"The custom… My first reaction… What might make it sensible… What I think now…"}
   ], proof:"A before-and-after note: your first reaction to a custom, a relativist explanation of it, and what you think now."},
   read:[
     {book:"soc", where:"Chapter 3 “Culture”, Section 3.1 “What Is Culture?” (ethnocentrism, cultural relativism, culture shock)"}
   ]
  },
  /* ===================== LESSON 4 · Many cultures in one society ===================== */
  {id:"e2u2-l2", title:"Many cultures in one society", minutes:80,
   hook:{q:"Hip-hop is now made and danced to in almost every country. It began at neighborhood parties in the 1970s. Where?", options:["The Bronx, New York","London","Lagos","Seoul"], answer:0, reveal:"**The Bronx, in New York City.** Hip-hop started as the culture of young people in one part of one city, with its own music, dance, art and words. Today it has local scenes all over the world. This lesson shows the many cultures inside one society: elite and popular culture, subcultures, and groups that reject the mainstream."},
   goals:[
     "Tell high culture from popular culture, and explain why the line between them moves",
     "Tell a subculture from a counterculture with one test question",
     "Look at one cultural practice through three sociological lenses"
   ],
   learn:[
    {h:"High culture and popular culture", body:[
      {lead:"No society has just one culture. Inside every society you find many, and they don’t all carry the same prestige."},
      "**[[high-culture|High culture]]** is the culture linked with a society’s elite: opera, ballet, classical concerts, fine art. It is often costly and carries prestige. **[[popular-culture|Popular culture]]** is the mainstream culture that most people share: pop music, popular TV and soccer, spread by commercial and social media.",
      "The French sociologist Pierre Bourdieu argued that taste works as **[[cultural-capital|cultural capital]]**. Knowing about prestigious culture, such as which composers to admire or how to behave at a gallery, helps better-off families show their status. It also helps them pass advantages to their children, for example at school. (Unit 4 returns to this idea.)",
      "The line between high and popular culture moves over time:",
      {list:[
        "Shakespeare’s plays drew noisy crowds who paid little to stand. Today they are studied as classics.",
        "Kabuki began as lively popular theater in Edo-period Japan. It is now treated as a classical art.",
        "Jazz moved from dance halls to concert halls."
      ]},
      {key:"“High” and “popular” are social labels. They tell you about prestige and who takes part, not about quality."}
    ]},
    {h:"Subcultures", body:[
      "A **[[subculture]]** is a group within a society that has its own norms, style, values or words, while its members still take part in mainstream life. Gamers, surfers, cosplayers, birdwatchers and motorcycle clubs are examples. So are the night-shift staff of a hospital, who share routines and jokes that day workers don’t.",
      "Subcultures form around many things: age, a job, a hobby, a place or a shared experience. They give members identity and belonging, and often their own vocabulary. Most people belong to several subcultures, and move between them over a lifetime.",
      "Online platforms have changed how subcultures grow. A small scene can now find members worldwide, and a local style can spread across the world within weeks.",
      {h:"Your turn 1"},
      "Think of one subculture you belong to or know well. In your notes app, write two of its norms and one word or phrase that outsiders wouldn’t understand. An example is on the next card."
    ]},
    {h:"Countercultures", body:[
      "**Answer to Your turn 1 (an example).** Long-distance runners. Norms: you thank race volunteers as you pass, and you don’t stop suddenly in the middle of a busy path. Insider word: a “PB”, a personal best time.",
      "A **[[counterculture]]** is a group that rejects some of the major values and norms of the wider culture and lives by alternatives. The best-known example is the youth movement of the 1960s in the United States and Western Europe. It rejected consumerism, conventional careers and the Vietnam War. Communes that refuse to use money or own private property are another example.",
      {fig:'<svg viewBox="0 0 340 250"><circle class="d-panel" cx="150" cy="125" r="105" stroke-width="2"/><text x="150" y="58" text-anchor="middle">mainstream</text><text x="150" y="76" text-anchor="middle">culture</text><circle class="d-sage" cx="118" cy="150" r="44" stroke-width="2"/><text x="118" y="148" text-anchor="middle">sub-</text><text x="118" y="166" text-anchor="middle">culture</text><circle class="d-rose" cx="270" cy="125" r="54" stroke-width="2"/><text x="280" y="120" text-anchor="middle">counter-</text><text x="280" y="138" text-anchor="middle">culture</text><text class="s" x="118" y="244" text-anchor="middle">adds a layer, stays inside</text><text class="s" x="270" y="196" text-anchor="middle">rejects key</text><text class="s" x="270" y="212" text-anchor="middle">values</text></svg>', alt:"A large circle labeled mainstream culture. A smaller circle, subculture, is fully inside it. Another circle, counterculture, overlaps the edge and is mostly outside, labeled “rejects key values”.", cap:"A subculture adds a layer inside mainstream life. A counterculture stands partly outside it."},
      "One test question tells them apart: **Does the group mainly add to mainstream life, or reject key parts of it?** A skateboarding scene adds a style. A group that refuses to recognize the state’s laws rejects a key norm.",
      "Three cautions:",
      {list:[
        "**Labels are judgments.** Calling a group a counterculture describes its relationship to one mainstream at one time. The group may reject the label, and the mainstream itself changes.",
        "**Markets absorb rebellion.** Styles that once signaled rebellion are often sold back to the mainstream. A punk-style jacket can end up in a chain store, which weakens its meaning.",
        "**Don’t stretch the labels.** Religious minorities, Indigenous peoples and ethnic communities are not automatically “subcultures” or “countercultures”. They may be full cultures in their own right. Use the names that communities use for themselves."
      ]},
      {h:"Your turn 2"},
      "Use the test question. In your notes, write **sub** or **counter** for each group, with a reason. The answers are on the next card.",
      {ol:[
        "Fans of a TV series who meet every month, dress as its characters and have their own in-jokes",
        "A group that lives on a remote farm, refuses all money and grows everything it eats",
        "Amateur radio operators who chat with each other in their own code words"
      ]}
    ]},
    {h:"Three lenses on culture", body:[
      "**Answer to Your turn 2.** (1) Sub: the fans add a hobby and style, and live ordinary lives otherwise. (2) Counter: rejecting money rejects a core norm of the wider economy. (3) Sub: a shared hobby and vocabulary, with no rejection of mainstream values.",
      "Unit 1 introduced three theoretical lenses. Each one asks a different question about culture:",
      {table:[
        ["Lens","Main question about culture"],
        ["{{functionalism|Functionalism}}","What does this practice do for society as a whole? How does it hold people together?"],
        ["[[conflict-theory|Conflict theory]]","Whose interests does it serve? Does it keep some groups above others?"],
        ["[[symbolic-interactionism|Symbolic interactionism]]","What does it mean to the people taking part, in everyday interaction?"]
      ]},
      "No lens is “right”. Each shows something the others miss."
    ]},
    {h:"One practice, three lenses", body:[
      {ex:"A national holiday with a parade.\nFunctionalist: shared rituals remind people what they have in common and strengthen a sense of belonging.\nConflict: the parade tells one group’s version of history; other groups’ stories may be left out.\nSymbolic interactionist: what does waving the flag mean to a child, a veteran or a recent immigrant? The meanings may differ.", label:"Worked example: one holiday, three lenses"},
      {h:"Your turn 3"},
      "Many schools require students to wear uniforms. In your notes, write one sentence for each lens: functionalist, conflict and symbolic interactionist. A model answer is on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3 (a model).** Functionalist: uniforms build a shared school identity and reduce competition over clothes. Conflict: the cost of an official uniform can weigh heavily on poorer families, and rules on hair and dress may fall harder on some groups. Symbolic interactionist: students give the uniform their own meanings, such as rolling up sleeves or adding badges to show who they are.",
      {list:[
        "**“High culture is better art.”** The labels follow prestige and who takes part, and they change over time.",
        "**“Every unusual group is a counterculture.”** Most groups with their own style are subcultures: they add to mainstream life without rejecting it.",
        "**“A counterculture is always violent or dangerous.”** Countercultures can be peaceful or confrontational, short-lived or long-lasting. Many leave a mark on the mainstream, as the 1960s counterculture did on attitudes to the environment.",
        "**“One lens gives the full answer.”** Each lens asks a different question. Using all three gives a fuller picture."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l2-x4", after:0, type:"mcq", q:"Kabuki began as popular entertainment in Edo-period Japan and is now treated as a classical art form. What does this best illustrate?", options:[
      {t:"High and popular culture are social labels that shift.", ok:true, why:"Right. The line between high and popular culture is socially defined and shifts over time. The art form’s status changed because of how society came to regard it and who attended, not because the art itself became “better”."},
      {t:"Popular culture is always lower in quality than high culture.", why:"If quality decided the label, the same art couldn’t move from one category to the other. The shift shows the label is social."},
      {t:"Kabuki is a counterculture.", why:"A counterculture rejects major mainstream values. Kabuki is a theater tradition, not a movement against society’s norms."},
      {t:"It shows ethnocentrism.", why:"Ethnocentrism means judging other cultures by your own culture’s standards. Nothing here judges another culture."}
    ]},
    {id:"e2u2-l2-x1", after:2, type:"sort", q:"Subculture or counterculture? Decide whether each group mainly adds to mainstream life or rejects major parts of it.", buckets:["Subculture","Counterculture"], items:[
      {t:"Skateboarders who share slang, style and video channels, while going to school and work as usual", b:0, why:"They add a distinctive identity but accept the main norms of the wider society: a subculture."},
      {t:"A commune that refuses to use money, rejects private property and lives apart from the wider economy", b:1, why:"It rejects core economic norms of the mainstream and builds an alternative: a counterculture."},
      {t:"An amateur astronomy society with its own jargon and night-time meet-ups", b:0, why:"A shared interest and vocabulary, with no rejection of mainstream values, make a subculture."},
      {t:"The 1960s youth movement in the West that rejected consumerism, conventional careers and the war in Vietnam", b:1, why:"It openly opposed major values of the dominant culture. This is the classic example of a counterculture."},
      {t:"An online gaming community with its own in-jokes and tournaments", b:0, why:"Members share norms and slang within the game but live ordinary lives outside it: a subculture."},
      {t:"A movement that tells members to refuse all state authority, including laws and taxes, and withdraw from society", b:1, why:"Rejecting the legitimacy of the state’s laws is rejecting core norms. This is a counterculture."}
    ]},
    {id:"e2u2-l2-x10", after:2, type:"explain", q:"A group of young people in a city start wearing old-fashioned clothes, dancing to 1950s music every weekend and using slang from old movies. They all go to school or work as usual. Is this a subculture or a counterculture? Explain, using the test question from the lesson.", size:"3–4 sentences", model:"This is a subculture. The test question is whether the group mainly adds to mainstream life or rejects key parts of it. These young people add a distinctive style, music and vocabulary. But they still go to school and work and follow the main norms of the wider society. A counterculture would reject major values or norms of the mainstream, such as refusing to work for money or to follow the law.", points:["Calls it a subculture", "States the test question: adds to or rejects mainstream life", "Points to evidence: shared style and slang, but ordinary school and work", "Contrasts it with what a counterculture would do"]},
    {id:"e2u2-l2-x9", after:4, type:"match", q:"Match each statement about a wedding to the lens that would make it.", pairs:[
      ["“The ceremony joins two families and strengthens ties across the community.”","Functionalism","Asking what a practice does for society as a whole, such as building ties, is the functionalist question."],
      ["“The cost of a ‘proper’ wedding shows which families have money, and puts pressure on those who don’t.”","Conflict theory","Asking whose interests a practice serves, and how it reflects inequality, is the conflict question."],
      ["“Exchanging rings means something different to each guest, depending on their own experience.”","Symbolic interactionism","Asking what a practice means to the people taking part is the symbolic interactionist question."]
    ]}
   ],
   apply:{intro:"Look for the many cultures in your own life. If you talk to anyone, keep it friendly and let them skip any question.", tasks:[
     {t:"Map the subcultures you belong to or know well.", how:["List three groups with their own slang, style, rules or rituals. You may be part of them or just know them. Examples are a sport, a hobby, a fandom, a profession or an online community.","For each, write two of its norms and one word or phrase outsiders wouldn’t understand.","Decide whether each is a subculture or a counterculture, and say why."], write:"Group 1, two norms, one insider word… Group 2… Group 3… Subculture or counterculture, and why…"}
   ], proof:"Notes listing three groups with their norms and insider words, each classified as a subculture or a counterculture with a reason."},
   read:[
     {book:"soc", where:"Chapter 3 “Culture”, Section 3.3 “High, Low, Pop, Sub, Counter-culture and Cultural Change” (the first part)"},
     {book:"soc", where:"Chapter 3 “Culture”, Section 3.4 “Theoretical Perspectives on Culture”"}
   ]
  },
  /* ===================== LESSON 5 · How cultures change ===================== */
  {id:"e2u2-l8", title:"How cultures change", minutes:90,
   hook:{q:"The digits 0–9 are used in most of the world today. Where did they come from?", options:["Ancient Rome","India","Ancient Greece","China"], answer:1, reveal:"**India.** The digits passed from society to society, through scholars who wrote in Arabic and then to Europe, until most of the world used them. That spread is [[diffusion]], one of the ways cultures keep changing. This lesson shows how new things appear, how they spread, why rules fall behind, and what globalization does to cultures."},
   goals:[
     "Tell invention from discovery, and both from diffusion",
     "Use Rogers’s adopter groups to work out how many people take up something new",
     "Identify cultural lag in a real situation",
     "Compare three views of globalization and culture, with examples from several regions"
   ],
   learn:[
    {h:"Something new: invention and discovery", body:[
      {lead:"Every culture changes. Sociologists name three main ways: invention, discovery and diffusion."},
      "**[[innovation|Innovation]]** is anything new that enters a culture. It comes in two forms:",
      {list:[
        "**Invention** combines things or ideas that already exist into something new: the car, the smartphone, the e-bike (a battery plus a bicycle).",
        "**Discovery** finds something that already existed but wasn’t known: a medicine in a plant, or a moon of another planet."
      ]},
      {ex:"In 1610, Galileo looked at Jupiter through his telescope and saw small points of light that moved around it: four of Jupiter’s moons. The moons had always been there. Galileo was the first to report them, so this is a discovery.", label:"Worked example: a discovery"},
      {tip:"The OpenStax textbook says Galileo discovered Saturn’s rings in 1610. In fact, his small telescope showed only odd shapes on each side of Saturn, and he never knew what they were. Christiaan Huygens explained them as a ring in 1659. Jupiter’s moons are a cleaner example."}
    ]},
    {h:"Diffusion: how culture spreads", body:[
      "**[[diffusion|Diffusion]]** is the spread of objects, ideas or practices from one group to another. Some examples:",
      {list:[
        "Chili peppers came from the Americas. Today they are central to Thai, Korean, Indian and Ethiopian cooking.",
        "Paper was invented in China and reached Europe through the Islamic world.",
        "Mobile money, paying by phone without a bank account, took off in Kenya after 2007 and spread to other countries.",
        "Capoeira, a Brazilian martial art, is now taught in clubs across Europe and Asia."
      ]},
      "Diffusion is rarely exact copying. People choose what to borrow and rework it to fit local tastes. Material culture, like a phone, usually spreads faster than nonmaterial culture, like the norms for using it."
    ]},
    {h:"Who takes up new things first?", body:[
      "The sociologist Everett Rogers studied how new ideas and products spread. He divided the people who take them up (the **adopters**) into five groups. His model is an idealized pattern, not an exact count, but it is widely used:",
      {table:[
        ["Adopter group","Share of people"],
        ["Innovators (the very first)","2.5%"],
        ["Early adopters","13.5%"],
        ["Early majority","34%"],
        ["Late majority","34%"],
        ["Laggards (the last)","16%"]
      ]},
      {ex:"A school of 800 students starts a new homework app. By Rogers’s model, innovators are 2.5% of 800 = 0.025 × 800 = 20 students. Early adopters are 13.5% of 800 = 108 students. So about 20 + 108 = 128 students would be using it before the majority starts.", label:"Worked example: how many adopt early?"},
      {h:"Your turn 1"},
      "A town of 2,000 people gets a new bike-sharing program. Use Rogers’s model.",
      {ol:[
        "How many people are innovators and early adopters together?",
        "How many are laggards?",
        "After the early majority has joined, what percentage of the town is using it?"
      ]},
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=(2.5+13.5)*2000/100` and tap **Enter**. Expected: **320**. In A2 type `=16*2000/100`. Expected: **320**. In A3 type `=2.5+13.5+34`. Expected: **50**. Always start with `=`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Your turn 1: Rogers’s adopter groups (practice sheet)"},
      "The answers are on the next card."
    ]},
    {h:"Cultural lag: when rules fall behind", body:[
      "**Answer to Your turn 1.** (1) 2.5% + 13.5% = 16%, and 0.16 × 2,000 = **320 people**. (2) 16% of 2,000 = **320 people** too. (3) 2.5 + 13.5 + 34 = **50%** of the town.",
      "In 1922 the sociologist William F. Ogburn described **[[cultural-lag|cultural lag]]**: the gap when material culture, such as a new technology, changes faster than the norms and laws that govern it. He introduced the term in his book *Social Change*.",
      {fig:'<svg viewBox="0 0 340 298"><defs><marker id="e2u2-l2-cl1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><path class="d-ink" d="M24 262 L334 262" stroke-width="2" fill="none" marker-end="url(#e2u2-l2-cl1)"/><path class="d-ink" d="M24 262 L24 30" stroke-width="2" fill="none" marker-end="url(#e2u2-l2-cl1)"/><text x="170" y="288" text-anchor="middle">time →</text><text class="s" x="34" y="22">how much has changed</text><path class="d-soft" d="M150 82 L150 214" stroke-width="2" fill="none" stroke-dasharray="3 4" marker-end="url(#e2u2-l2-cl1)"/><path class="d-ink" d="M40 240 C 92 236 116 80 168 60 L 326 52" stroke-width="3" fill="none"/><path class="d-ink" d="M40 240 C 145 238 190 210 236 120 C 262 74 288 60 326 56" stroke-width="3" fill="none" stroke-dasharray="8 6"/><text x="158" y="124">cultural lag</text><text class="s" x="158" y="142">the gap</text><text x="250" y="42" text-anchor="middle">technology (material)</text><text x="272" y="180" text-anchor="middle">norms and laws</text><text x="272" y="198" text-anchor="middle">(nonmaterial)</text></svg>', alt:"A chart over time. A solid line for technology rises steeply early. A dashed line for norms and laws rises later. The gap between them is labeled cultural lag, and the lines meet again near the end.", cap:"Ogburn’s idea: technology changes first and norms and laws catch up later. The period in between is cultural lag."},
      "Examples: ride-hailing apps spread before taxi laws covered them; cheap drones spread before rules on where they may fly; families are still working out norms about phones at the dinner table. During the lag, there is confusion and conflict. The lag closes as new norms and laws settle.",
      "Cultural lag is a useful pattern, not a law of nature. Sometimes values change first and push technology, as concern for the environment pushed solar power.",
      {h:"Your turn 2"},
      "Shared electric scooters appear in a city almost overnight. Riders leave them on sidewalks, and some ride them on sidewalks too. Walkers complain, and there are no clear rules yet. In your notes, name (1) the new material culture, (2) one norm or law that is lagging, and (3) one conflict during the gap. The answers are on the next card."
    ]},
    {h:"Globalization: three views", body:[
      "**Answer to Your turn 2.** (1) The scooters. (2) Any one of these: rules on where to park them, whether they may use sidewalks, helmets or age limits; or informal norms about polite riding. (3) Walkers and riders arguing over sidewalk space, or people tripping over parked scooters.",
      "**[[globalization|Globalization]]** is the growing connection of the world’s economies, governments and cultures through trade, travel, migration and media. Culture travels along with goods and people. What does that do to cultures? There are three main views:",
      {table:[
        ["View","Claim","Example"],
        ["[[homogenization|Homogenization]]","Cultures become more alike, often following a Western, commercial model","The same chains, brands and films in many cities"],
        ["[[hybridity|Hybridity]]","Contact creates new mixtures","K-pop blends Korean language and performance with global pop"],
        ["[[glocalization|Glocalization]]","Global things are adapted locally, and local things go global","Burger chains in India serve no beef; anime is watched worldwide"]
      ]},
      "The sociologist Roland Robertson made the word *glocalization* popular. Evidence supports parts of each view. Some flows are unequal: a few large companies reach most of the world, and many smaller languages are losing speakers. But culture also flows outward from many places: Bollywood and Nollywood films, anime, Afrobeats, telenovelas. And people rework what arrives. Most researchers now see sameness and new variety growing at the same time, unevenly.",
      {h:"Your turn 3"},
      "In your notes app, write 3 to 5 sentences answering: **“Is globalization making the world’s cultures the same?”** Check that you:",
      {list:[
        "name at least two of the three views;",
        "give one example as evidence for each view you name;",
        "say which aspect of culture you mean (food, music, language…) or for whom;",
        "end with a careful conclusion, not a yes-or-no."
      ]},
      "A model answer is on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3 (a model).** “Globalization makes some things more alike: the same brands and apps appear in many cities, and some small languages are losing speakers. This supports the homogenization view. But people also rework what arrives. Burger chains in India change their menus, which is glocalization, and K-pop mixes Korean and global styles, which is hybridity. So the answer depends on which part of culture we mean. Stores may look more alike, while music and food keep producing new mixtures.”",
      {list:[
        "**“Diffusion means copying.”** Borrowed things are almost always selected and reworked.",
        "**“Culture only flows from the West.”** Music, film, food and sports travel from many regions.",
        "**“Cultural lag means society is backward.”** It is a normal gap after any fast change in technology.",
        "**“Globalization is only about the economy.”** It also moves ideas, media, norms and people."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l2-x7", after:1, type:"mcq", q:"Which of these are examples of **diffusion**? Choose all that apply.", options:[
      {t:"Chili peppers from the Americas becoming central to Thai and Korean cooking", ok:true, why:"A food moving from one region and being adopted elsewhere is diffusion."},
      {t:"Mobile money spreading from Kenya to other countries", ok:true, why:"A practice spreading from where it took off to other societies is diffusion."},
      {t:"A Brazilian martial art, capoeira, being taught in clubs across Europe and Asia", ok:true, why:"A cultural practice spreading to new countries is diffusion."},
      {t:"An engineer combining a battery and a bicycle to build an e-bike", why:"Combining existing things into something new is invention. It is a form of innovation, not diffusion."},
      {t:"An astronomer spotting a moon nobody had seen before", why:"Revealing something that already existed is discovery. Discovery is one form of innovation. It is not diffusion."}
    ]},
    {id:"e2u2-l8-x1", after:2, type:"number", q:"A farming region has **500** farmers. A new drought-resistant seed arrives. By Rogers’s model, how many farmers are in the **early majority**?", answer:170, tol:0, unit:"farmers", why:"The early majority is 34% of adopters. 34% of 500 = 0.34 × 500 = **170 farmers**.", wrongs:[
      {v:67.5, tol:0.5, why:"That’s 13.5% of 500: the early adopters, not the early majority."},
      {v:80, tol:0, why:"That’s 16% of 500: the laggards (or innovators plus early adopters together)."},
      {v:340, tol:0, why:"That’s the early and late majority together (68%). The question asks about the early majority only."},
      {v:34, tol:0, why:"34 is the percentage. Multiply 0.34 by 500 to get the number of farmers."}
    ], hint2:"Find the early majority’s share in the table, turn it into a decimal and multiply by 500."},
    {id:"e2u2-l2-x3", after:3, type:"order", q:"Put this example of cultural lag in a typical order of events.", items:[
      {t:"A company invents a ride-hailing app that connects drivers with passengers.", why:"First comes the innovation itself: a new piece of material culture."},
      {t:"The app spreads quickly to cities in many countries.", why:"Diffusion follows: the technology spreads faster than rules can be written."},
      {t:"Existing taxi licensing laws don’t clearly cover the new kind of driver.", why:"The gap appears: old nonmaterial culture (laws, norms) doesn’t fit the new technology. This is the lag."},
      {t:"Disputes arise over safety, insurance and drivers’ rights.", why:"The mismatch produces conflict, which pushes for change."},
      {t:"Governments pass new rules, and new norms settle down.", why:"Finally, nonmaterial culture catches up and closes the lag (until the next innovation)."}
    ]},
    {id:"e2u2-l2-x8", after:3, type:"explain", q:"Home-sharing apps let people rent out rooms to short-stay visitors. They spread quickly, long before many cities had rules about them. Explain this using Ogburn’s idea of cultural lag.", size:"3–4 sentences", model:"Cultural lag, William F. Ogburn’s idea, is the time between new material culture arriving and society’s norms and rules adjusting to it. The apps are the new material culture, and they spread fast. Nonmaterial culture took longer to catch up: neighbors’ expectations about strangers in the building, tax and safety rules, and housing laws. In the gap, conflicts and confusion appear, such as complaints about noise or uncertainty over whether hosts owe hotel taxes. The lag closes as norms and laws adjust.", points:["Defines cultural lag as the gap between new material culture and adjusted norms or rules", "Identifies the apps as the new material culture", "Names norms or rules that lagged behind", "Describes problems that arise during the gap"]},
    {id:"e2u2-l2-x6", after:4, type:"mcq", q:"A global fast-food chain’s restaurants in India leave beef off the menu and add vegetarian items made with local spices. Which concept fits best?", options:[
      {t:"Glocalization", ok:true, why:"A global business that changes its product to fit local values and tastes is the textbook example of glocalization."},
      {t:"Homogenization", why:"Homogenization would mean the same menu everywhere, erasing local differences. Here the menu has been changed to fit local norms."},
      {t:"Counterculture", why:"A counterculture rejects mainstream norms. Adjusting a menu to respect local norms is the opposite."},
      {t:"Cultural lag", why:"Cultural lag is about norms trailing behind technology. This is about adapting a product to a culture."}
    ]},
    {id:"e2u2-l2-x2", after:4, type:"match", q:"Match each example to the process of cultural change it shows.", pairs:[
      ["Engineers combine a phone, a camera and an internet connection into one device.","Invention","Combining existing things into something new is invention. It is one form of innovation."],
      ["Scientists identify a plant compound that had existed all along and turns out to treat a disease.","Discovery","Revealing something that already existed but was unknown is discovery. It is the other form of innovation."],
      ["Tea drinking spreads from China to Central Asia, Russia, Britain and East Africa.","Diffusion","A practice moving from one culture to others is diffusion."],
      ["Drones become cheap and popular years before rules on where they may fly are agreed.","Cultural lag","Material culture (the drones) changed faster than the nonmaterial culture (rules) meant to govern it."],
      ["A global coffee chain adds locally inspired drinks and closes for local religious holidays.","Glocalization","A global product adapted to fit local tastes and norms is glocalization."]
    ]},
    {id:"e2u2-l2-x5", after:4, type:"spot", q:"An opinion column says this about globalization. Tap each claim that is too simple or overgeneralizes.", ask:"oversimplifies", parts:[
      {t:"Global trade, travel and media connect more people than ever before.", flag:false, why:"A fair description of globalization that most researchers would accept."},
      " ",
      {t:"As a result, every culture on Earth is becoming identical.", flag:true, why:"This goes too far. There is some sameness, but there are also new mixtures (hybridity) and local adaptation (glocalization)."},
      " ",
      {t:"Cultural influence only ever flows from Western countries to the rest of the world.", flag:true, why:"Wrong. K-pop, anime, Bollywood, Afrobeats, yoga and telenovelas are just a few examples of culture flowing outward from non-Western places."},
      " ",
      {t:"Some languages are losing speakers as younger generations switch to more widely used ones.", flag:false, why:"Accurate, and a real concern raised by linguists and UNESCO."},
      " ",
      {t:"Local cultures simply copy foreign products exactly as they arrive.", flag:true, why:"Diffusion almost always involves selection and adaptation. This is what glocalization means."}
    ], why:"Good analysis notes real pressures toward sameness. It does not ignore hybridity, local reworking and flows in many directions."}
   ],
   apply:{intro:"Look for cultural change in your own surroundings.", tasks:[
     {t:"Trace one thing in your daily life back through diffusion.", how:["Pick a food, word, sport, garment or app you use often.","Find out from a reliable source, such as an encyclopedia or a museum website, where it came from and how it reached you.","Note how it changed along the way. That change is the local reworking that glocalization describes."], write:"The item… Where it came from… Its route to me… How it was adapted…"},
     {t:"Find a current example of cultural lag.", how:["Think of a technology that has spread in the last few years in your country or community.","Describe one norm or rule that hasn’t caught up yet, or that people still disagree about.","Suggest what a new norm might look like, and who would need to agree to it."], write:"The technology… The lagging norm or law… What might close the gap…"}
   ], proof:"Two notes: one item traced through diffusion and adaptation, and one current case of cultural lag with a possible new norm."},
   read:[
     {book:"soc", where:"Chapter 3 “Culture”, Section 3.3 “High, Low, Pop, Sub, Counter-culture and Cultural Change” (the part on cultural change)"}
   ]
  },
  /* ===================== LESSON 6 · Types of societies ===================== */
  {id:"e2u2-l3", title:"Types of societies", minutes:85,
   hook:{q:"Farming can feel as old as humanity. Until roughly how long ago did all humans live by hunting and gathering?", options:["About 2,000 years ago","About 10,000–12,000 years ago","About 50,000 years ago","About 200,000 years ago"], answer:1, reveal:"About **10,000–12,000 years ago**. Since then, each new way of making a living has reshaped how people live together: herding, gardening, plows, factories and information work. This lesson follows those types of society. Then it asks what two classical thinkers, Durkheim and Marx, said modern life does to the bonds between people."},
   goals:[
     "Classify societies by how they make a living, without treating the list as a ladder of worth",
     "Explain how a food surplus makes specialists, cities and inequality possible, and calculate a simple surplus",
     "Tell Durkheim’s mechanical solidarity from organic solidarity",
     "Describe Marx’s idea of alienation and apply it to a job"
   ],
   learn:[
    {h:"How a society makes a living", body:[
      {lead:"How people get their food and goods shapes almost everything else: how big their groups are, where they live, how families work and how unequal they are."},
      "The sociologist Gerhard Lenski classified societies by their technology: the tools and skills they use to make a living. The OpenStax textbook follows his scheme. The first three types are small in scale:",
      {list:[
        "**Hunter-gatherer** societies get food from wild plants and animals. They live in small groups that often move with the seasons, and they are relatively equal. All humans lived this way until about 10,000–12,000 years ago. A few groups still do, such as the Hadza of Tanzania.",
        "**Pastoral** societies live mainly by herding animals such as cattle, goats or reindeer. Examples include Maasai cattle herders in Kenya and Tanzania, herders in Mongolia, and Sámi reindeer herders in northern Europe.",
        "**Horticultural** societies grow crops in small garden plots, using hand tools. When the soil tires, they clear a new plot. Examples are found in the highlands of Papua New Guinea and in the Amazon basin."
      ]},
      {warn:"This list is not a ranking of human worth. People in every type of society have the same abilities. Use the names that groups use for themselves, such as BaMbuti (not “pygmies”) or Aboriginal and Torres Strait Islander peoples (not “aborigines”)."}
    ]},
    {h:"Farms, factories and offices", body:[
      "The next three types are larger in scale:",
      {list:[
        "**Agricultural** societies farm on a large scale, with plows, working animals and irrigation. This began about 5,000 years ago in places such as Mesopotamia, Egypt, the Indus valley and China. Large harvests made cities, states and sharp class divisions possible. **Feudal** societies, such as medieval Europe and Japan, were agricultural: lords controlled land that farmers worked.",
        "**Industrial** societies make goods with fuel-powered machines in factories. This began in Britain in the late 1700s and spread to much of the world. Millions of people moved from villages to cities.",
        "**Postindustrial** societies are economies where most work is in services and information: health care, education, finance, software. The sociologist Daniel Bell described this shift in 1973."
      ]},
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="e2u2-l3-ts1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="10" y="8" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="28" text-anchor="middle">Hunter-gatherer</text><text class="s" x="170" y="46" text-anchor="middle">wild food; until ~10,000 years ago</text><rect class="d-sage" x="10" y="64" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="84" text-anchor="middle">Pastoral and horticultural</text><text class="s" x="170" y="102" text-anchor="middle">herds, or gardens with hand tools</text><rect class="d-gold" x="10" y="120" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="140" text-anchor="middle">Agricultural</text><text class="s" x="170" y="158" text-anchor="middle">plows, big surplus, cities, classes</text><rect class="d-lup" x="10" y="176" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="196" text-anchor="middle">Industrial</text><text class="s" x="170" y="214" text-anchor="middle">factories; from the late 1700s</text><rect class="d-rose" x="10" y="232" width="320" height="48" rx="10" stroke-width="2"/><text x="170" y="252" text-anchor="middle">Postindustrial</text><text class="s" x="170" y="270" text-anchor="middle">services and information</text></svg>', alt:"Five boxes from top to bottom: hunter-gatherer (wild food, until about 10,000 years ago); pastoral and horticultural (herds, or gardens with hand tools); agricultural (plows, big surplus, cities, classes); industrial (factories, from the late 1700s); postindustrial (services and information).", cap:"Lenski’s types in the order they first appeared. Most countries today mix several types."},
      "Most countries today mix several types. Many households also combine them: one family member farms, another works in a factory in a city, and a third sends money home from a job abroad.",
      {h:"Your turn 1"},
      "In your notes app, name the type of society that each description fits best. The answers are on the next card.",
      {ol:[
        "Most people work in call centers, hospitals, schools and software companies.",
        "Families move with their herds of goats and camels to find fresh grazing land.",
        "Irrigation canals and plows feed large cities ruled by a king and nobles.",
        "Small groups gather wild fruit and hunt animals, sharing food among relatives."
      ]}
    ]},
    {h:"Surplus and inequality", body:[
      "**Answer to Your turn 1.** (1) Postindustrial. (2) Pastoral. (3) Agricultural. (4) Hunter-gatherer.",
      "One idea runs through Lenski’s scheme: **surplus**. A surplus is more food or goods than people need to survive. With a surplus, a society can feed people who don’t produce food, such as priests, soldiers, traders and officials. Specialists appear, and so do cities.",
      "Surplus also makes inequality possible. Someone controls the extra grain, and that person gains power. So, as surplus grew, societies generally became more unequal. Industrial societies later reduced some extreme inequalities through mass schooling and welfare systems, while creating new ones.",
      {ex:"A village of 100 people grows 1,500 sacks of grain a year. Each person needs 12 sacks to live.\nNeeded: 100 × 12 = 1,200 sacks.\nSurplus: 1,500 − 1,200 = 300 sacks.\nPeople the surplus could feed: 300 ÷ 12 = 25 people who don’t farm, such as builders or priests.", label:"Worked example: how big is the surplus?"},
      {tip:"If the last division doesn’t come out exact, round **down** to whole people. Someone who gets only part of the grain they need isn’t fully fed."},
      {h:"Your turn 2"},
      "Another village of 80 people grows 1,200 sacks of grain. Each person needs 10 sacks a year. How many sacks are left over, and how many non-farmers could that surplus feed?",
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=80*10` and tap **Enter**. Expected: **800** (sacks needed). In A2 type `=1200-A1`. Expected: **400** (the surplus). In A3 type `=A2/10`. Expected: **40** (people fed). Always start with `=`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Your turn 2: surplus (practice sheet)"},
      "The answer is on the next card."
    ]},
    {h:"Durkheim: what holds a society together?", body:[
      "**Answer to Your turn 2.** Needed: 80 × 10 = 800 sacks. Surplus: 1,200 − 800 = **400 sacks**. That could feed 400 ÷ 10 = **40 non-farmers**.",
      "The French sociologist Émile Durkheim asked what holds a society together as it grows. In *The Division of Labor in Society* (1893) he described two kinds of social bond, or **solidarity**:",
      {list:[
        "**[[mechanical-solidarity|Mechanical solidarity]]** is unity based on people being alike. In small traditional societies, most people do similar work and share the same beliefs. They hold together because they are the same.",
        "**[[organic-solidarity|Organic solidarity]]** is unity based on people being different and needing each other. In modern societies, work is highly specialized, so everyone depends on strangers’ skills. Durkheim compared this to the organs of a body, each doing a different job."
      ]},
      {ex:"Oluwaseun lives in a large city. Today he depended on farmers who grew his food, truck drivers who delivered it, engineers who built his phone and a nurse who gave him a vaccine. He will never meet most of them. His city holds together through organic solidarity.", label:"Worked example: organic solidarity in one day"},
      "Durkheim also warned that during fast change, shared norms can weaken. He called this state **[[anomie]]**: people no longer know what is expected of them. Unit 3 uses this idea to explain some kinds of crime."
    ]},
    {h:"Marx: alienation in industrial work", body:[
      "The German thinker Karl Marx wrote about industrial societies under capitalism, where factory owners hire workers for wages. Marx argued that this kind of work produces **[[alienation]]**: workers are cut off from things that should belong to them. He named four parts:",
      {table:[
        ["Workers are cut off from…","What this looks like"],
        ["the product","They make things they don’t own and may never use"],
        ["the work process","Others decide how, when and how fast they work"],
        ["other workers","Workers compete with each other for jobs and pay"],
        ["themselves","Work uses little of their skill or creativity"]
      ]},
      "Each classical thinker has critics. Durkheim has been accused of underplaying conflict. Marx predicted revolutions in industrial countries that did not come as he expected. But both gave sociologists lasting questions about modern work.",
      {h:"Your turn 3"},
      "Read this description of a warehouse job. In your notes, list which of Marx’s four parts of alienation you can see, and the words that show each one. The answers are on the next card.",
      {ex:"Workers pick items from shelves for online orders. A handheld scanner tells them which item to fetch next and counts their speed. They never see who receives the parcels. Each shift, the fastest pickers get a bonus, and the slowest get a warning.", label:"Your turn 3: a warehouse job"}
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3.** From the **work process**: the scanner decides what they do next and how fast. From the **product**: they never see who receives the parcels. From **other workers**: the bonus and warnings make them compete. You could also argue they are cut off from **themselves**, because the job uses little skill or judgment.",
      {list:[
        "**“Hunter-gatherers are living in the past.”** Groups such as the Hadza live in the present. They trade with neighbors, deal with states and markets, and have their own histories.",
        "**“Each type replaced the one before everywhere.”** Types appeared at different times in different regions, and most countries mix them.",
        "**“Postindustrial means factories have disappeared.”** Much manufacturing moved to other countries, so a service economy in one place often depends on factories in another.",
        "**“Organic solidarity means a natural or green society.”** “Organic” here means “like a living body”: different parts that need each other."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l3-x1", after:1, type:"match", q:"Match each description to the type of society.", pairs:[
      ["Small groups live on wild plants and animals and share food with relatives.","Hunter-gatherer","Getting food from wild plants and animals, without farming or herding, defines a hunter-gatherer society."],
      ["Families move with their herds of cattle, sheep or reindeer.","Pastoral","Living mainly from herd animals marks a pastoral society."],
      ["Villagers grow crops in small gardens with hand tools.","Horticultural","Small-scale growing with hand tools, without plows, is horticulture."],
      ["Plows, working animals and canals feed cities and a ruling class.","Agricultural","Large-scale farming with plows and irrigation makes surpluses and big gaps between rich and poor. This defines an agricultural society."],
      ["Most people work in factories with fuel-powered machines.","Industrial","Making goods with machines in factories, while cities grow fast, marks an industrial society."],
      ["Most jobs are in software, finance, schools and health care.","Postindustrial","An economy based on information and services, not goods, is postindustrial."]
    ]},
    {id:"e2u2-l3-x2", after:1, type:"order", q:"Put these types of society in the order in which they first appeared in human history.", items:[
      {t:"Hunter-gatherer", why:"The way all humans lived until roughly 10,000–12,000 years ago."},
      {t:"Horticultural", why:"Small-scale gardening with hand tools appeared after the domestication of plants. (Pastoral societies emerged at roughly the same time.)"},
      {t:"Agricultural", why:"Plow agriculture and irrigation came later, around 5,000 years ago. They allowed cities and states."},
      {t:"Industrial", why:"Machine production began in Britain in the late 18th century."},
      {t:"Postindustrial", why:"Economies based mainly on services and information began in the late 20th century."}
    ]},
    {id:"e2u2-l3-x9", after:2, type:"number", q:"A village of **120** people grows **2,000** sacks of grain. Each person needs **15** sacks a year. How many **whole** people who don’t farm could the surplus fully feed?", answer:13, tol:0, unit:"people", why:"Needed: 120 × 15 = 1,800 sacks. Surplus: 2,000 − 1,800 = 200 sacks. 200 ÷ 15 = 13.3, so the surplus can fully feed **13** people. (A 14th person would get only part of what they need.)", wrongs:[
      {v:13.33, tol:0.04, why:"Your sum is right: 200 ÷ 15 = 13.33. But the question asks for whole people, and a person needs all 15 sacks. Round down."},
      {v:200, tol:0, why:"200 is the surplus in sacks. Divide it by 15 sacks per person to find how many people it feeds."},
      {v:133, tol:1, why:"You divided 2,000 by 15, which counts all the grain. First take away what the 120 villagers need."},
      {v:14, tol:0, why:"200 ÷ 15 = 13.3. Rounding up gives 14, but the 14th person would not have enough. Round down for whole people fed."},
      {v:1800, tol:0, why:"1,800 is what the villagers need. The surplus is what is left after that."}
    ], hint2:"Work out what the villagers need, take it away from the harvest, then divide by 15. Round down to whole people."},
    {id:"e2u2-l3-x10", after:3, type:"sort", q:"Mechanical or organic solidarity? Which kind of bond holds each group together?", buckets:["Mechanical (alike)","Organic (different, interdependent)"], items:[
      {t:"A small fishing village where almost every family fishes and everyone goes to the same festivals", b:0, why:"People do similar work and share beliefs: unity through likeness."},
      {t:"A city where food, power, transport and health care each depend on different specialists", b:1, why:"People do different jobs and need each other: organic solidarity."},
      {t:"A hospital where surgeons, cleaners, cooks and IT staff all depend on each other’s work", b:1, why:"Specialized roles that depend on each other: organic solidarity."},
      {t:"A herding community where every household keeps the same animals and follows the same customs", b:0, why:"Similar work and shared customs: mechanical solidarity."}
    ]},
    {id:"e2u2-l3-x11", after:4, type:"mcq", q:"Sione assembles one small part of a car on a fast-moving line. He doesn’t choose how to work, and he can’t afford the cars he helps to make. Which idea fits best?", options:[
      {t:"Marx’s alienation", ok:true, why:"Right. He is cut off from the work process (no control) and from the product (he makes cars he can’t own). Those are two of Marx’s four parts of alienation."},
      {t:"Durkheim’s mechanical solidarity", why:"Mechanical solidarity is unity through likeness in small traditional societies. Sione’s problem is lack of control and ownership."},
      {t:"A horticultural society", why:"Horticulture is gardening with hand tools. A car assembly line belongs to an industrial society."},
      {t:"A surplus", why:"A surplus is extra food or goods. It doesn’t describe how Sione experiences his work."}
    ]}
   ],
   apply:{intro:"Use the lesson’s types and ideas on real work.", tasks:[
     {t:"Map the work of three generations.", how:["Think of three generations of one family: your own if you like, or a family you know from a book or a documentary.","For each generation, write the main kind of work one person did.","Label each job with the type of society it belongs to most (agricultural, industrial, postindustrial and so on).","Write one sentence about what changed in their daily life between generations, such as where they lived or how many hours they worked."], write:"Generation 1: work and type… Generation 2… Generation 3… What changed…"}
   ], proof:"A short note on three generations’ work, each labeled with a type of society, and one change in daily life."},
   read:[
     {book:"soc", where:"Chapter 4 “Society and Social Interaction”, Section 4.1 “Types of Societies” and Section 4.2 “Theoretical Perspectives on Society” (Durkheim and Marx)"}
   ]
  },
  /* ===================== LESSON 7 · Reality as a shared agreement ===================== */
  {id:"e2u2-l9", title:"Reality as a shared agreement", minutes:80,
   hook:{q:"A banknote is printed paper. Why can you buy food with it?", options:["The paper itself is valuable","The government keeps gold for every note","People agree to treat it as money","Banks force stores to accept it"], answer:2, reveal:"**People agree to treat it as money.** Most money today isn’t backed by gold. It works because everyone expects everyone else to accept it. Sociologists call things like this **socially constructed**. That doesn’t make them fake: try paying rent without money. This lesson shows how shared agreements become the reality we live in."},
   goals:[
     "Explain what it means that something is socially constructed, and why constructed doesn’t mean unreal",
     "Describe how habits become institutions that later generations take for granted",
     "Apply the Thomas theorem to a situation",
     "Explain a self-fulfilling prophecy, and judge a claim about one against the evidence"
   ],
   learn:[
    {h:"Things that exist because we agree", body:[
      {lead:"Some things exist only because people agree they do. Money, borders, weekends, exam grades and job titles are examples."},
      "A mountain would still be there if every person disappeared. A national border on top of the mountain would not. The border exists because people drew it, wrote it into treaties and agree to respect it.",
      "Sociologists call this **[[social-construction|social construction]]**: people together create parts of the social world through shared habits and agreements. Constructed does **not** mean unreal. Borders decide where people may live and work. Money decides who eats well. These things have very real effects.",
      "So what does “constructed” add? It means people made these things, and people could make them differently. Seeing that something is constructed lets you ask good questions: Who created it? When? Who benefits? Could it work another way?",
      {key:"Socially constructed means made by people through shared agreement. It does not mean fake."}
    ]},
    {h:"How habits become institutions", body:[
      "In *The Social Construction of Reality* (1966), the sociologists Peter Berger and Thomas Luckmann described how this happens in three steps:",
      {ol:[
        "**Habits form.** Actions that people repeat often become patterns. (They called this *habitualization*.)",
        "**Habits become institutions.** Patterns become established ways of doing things, with names and rules: a school, a marriage, a market. (*Institutionalization*.)",
        "**Later generations take them for granted.** Children are born into these institutions and experience them as natural facts, like the weather."
      ]},
      {ex:"Before railways spread in the 1800s, most towns set their clocks by the sun, so noon came a few minutes earlier in a town to the east. Railways needed shared schedules, so railway companies and then governments agreed on standard time zones. Today time zones feel like a natural fact. Yet try ignoring them: you will miss trains and meetings. Constructed, and very real.", label:"Worked example: time zones"},
      {h:"Your turn 1"},
      "Pick a grading scale you know, such as A–F, 1–10 or percentages. In your notes, write one sentence for each of Berger and Luckmann’s three steps, showing how the scale could have become “natural”. A model answer is on the next card."
    ]},
    {h:"The Thomas theorem", body:[
      "**Answer to Your turn 1 (a model).** (1) Teachers began writing letters or numbers to sum up students’ work, and the habit spread. (2) Schools wrote the scale into official rules, report cards and university entry requirements. (3) Today students treat “an A” or “a 7” as a natural measure of ability, though the scale was made by people and differs between countries.",
      "In 1928 the sociologists W. I. Thomas and Dorothy Swaine Thomas wrote: “If men define situations as real, they are real in their consequences.” This is called the **[[thomas-theorem|Thomas theorem]]**. In plain words: people react to what they **believe** a situation is, not only to the facts. And their reactions have real effects.",
      {ex:"A rumor says a bank is about to fail. Even if the bank is healthy, people who believe the rumor rush to take out their money. Banks don’t keep all deposits as cash, so a rush like this can make the bank run out. The definition (“the bank is failing”) produced a real result.", label:"Worked example: a rush on a bank"},
      "Not everyone has an equal say in defining a situation. Governments, the media, experts and employers often have more power to make their definition stick. So sociologists ask **whose** definition becomes accepted.",
      {h:"Your turn 2"},
      "A message spreads in a town: “Sugar will run out next week.” In fact, supplies are normal. In your notes, write: (1) how people define the situation, (2) what they do, and (3) the real consequence. The answers are on the next card."
    ]},
    {h:"Self-fulfilling prophecies", body:[
      "**Answer to Your turn 2.** (1) People define the situation as a coming shortage. (2) They rush to the stores and buy extra sugar. (3) Shelves empty, and some people can’t buy any: a real shortage, caused by the belief.",
      "The sociologist Robert K. Merton (1948) named a special case of this: the **[[self-fulfilling-prophecy|self-fulfilling prophecy]]**. It is a **false** belief that leads people to act in ways that make it come true. Merton’s example was the bank rush above: a sound bank fails because people believe it will.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e2u2-l9-sf1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-rose" x="20" y="8" width="260" height="56" rx="10" stroke-width="2"/><text x="150" y="31" text-anchor="middle">A false belief</text><text class="s" x="150" y="51" text-anchor="middle">“The bank will fail.”</text><path class="d-ink" d="M150 66 L150 90" stroke-width="2" fill="none" marker-end="url(#e2u2-l9-sf1)"/><rect class="d-lup" x="20" y="92" width="260" height="56" rx="10" stroke-width="2"/><text x="150" y="115" text-anchor="middle">People act on it</text><text class="s" x="150" y="135" text-anchor="middle">everyone takes their money out</text><path class="d-ink" d="M150 150 L150 174" stroke-width="2" fill="none" marker-end="url(#e2u2-l9-sf1)"/><rect class="d-gold" x="20" y="176" width="260" height="56" rx="10" stroke-width="2"/><text x="150" y="199" text-anchor="middle">The belief comes true</text><text class="s" x="150" y="219" text-anchor="middle">the bank runs out of cash</text><path class="d-ink" d="M150 234 L150 258" stroke-width="2" fill="none" marker-end="url(#e2u2-l9-sf1)"/><rect class="d-sage" x="20" y="260" width="260" height="56" rx="10" stroke-width="2"/><text x="150" y="283" text-anchor="middle">“We were right!”</text><text class="s" x="150" y="303" text-anchor="middle">the result seems to prove it</text><path class="d-ink" d="M282 288 L318 288 L318 36 L286 36" stroke-width="2" fill="none" marker-end="url(#e2u2-l9-sf1)"/></svg>', alt:"Four boxes in a loop. A false belief (“the bank will fail”) leads people to act on it (everyone takes their money out), so the belief comes true (the bank runs out of cash), and the result seems to prove it (“we were right!”). An arrow returns to the top.", cap:"Merton’s self-fulfilling prophecy. The result seems to prove the belief, which makes the next false belief easier to believe."},
      "Expectations in classrooms have been studied too. In *Pygmalion in the Classroom* (1968), Robert Rosenthal and Lenore Jacobson reported that when teachers were told some students would “bloom”, those students’ test scores later rose more. Later reviews found that teacher-expectation effects are real but usually small, and they vary a lot. Treat famous findings like this: interesting, influential, and often weaker than the headline.",
      {h:"Your turn 3"},
      "A news headline says: **“Study proves teachers’ expectations decide children’s futures.”** The study it reports found that teacher expectations had a small effect on some students’ test scores over one school year. In your notes, write 2 to 3 sentences: what is the claim, what does the evidence show, and where does the headline go too far? A model answer is on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3 (a model).** The headline claims that expectations **decide** children’s futures. The evidence shows a **small** effect on **some** students’ scores over **one** year. The headline goes too far in three ways: “proves”, “decide” and “futures” all claim much more than a small, short-term effect.",
      {list:[
        "**“Socially constructed means fake.”** Money, borders and grades have real effects on people’s lives.",
        "**“If it’s constructed, we can change it easily.”** Institutions are backed by laws, money, habits and other people’s expectations. They are hard to change.",
        "**“The Thomas theorem says beliefs are always true.”** It says the **consequences** of beliefs are real, even when the beliefs are false.",
        "**“Every true prediction is a self-fulfilling prophecy.”** The belief must be false at first, and it must be people’s actions that make it come true."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l9-x1", after:0, type:"sort", q:"Would this still exist if every person disappeared? Sort each item.", buckets:["Exists without people’s agreement","Exists because people agree (socially constructed)"], items:[
      {t:"A river that crosses two countries", b:0, why:"The river is a physical thing. It would keep flowing with no people at all."},
      {t:"The border that follows the middle of the river", b:1, why:"The border exists because governments agreed on it and people respect it: socially constructed."},
      {t:"The price of a train ticket", b:1, why:"Prices are set and accepted by people. Without people there would be no prices."},
      {t:"The time it takes the Earth to turn once", b:0, why:"A physical fact. (Dividing it into 24 hours is a human agreement.)"},
      {t:"A university degree", b:1, why:"A degree has value because universities, employers and governments agree on what it means."},
      {t:"Rain falling on a city", b:0, why:"Weather is physical; it doesn’t depend on anyone’s agreement."}
    ]},
    {id:"e2u2-l9-x2", after:1, type:"mcq", q:"Mei says: “Marriage is socially constructed, so it has no effect on people’s lives.” What is the best reply?", options:[
      {t:"Constructed things can have real effects, such as laws on inheritance and taxes.", ok:true, why:"Right. Marriage also shapes family rights. Social construction explains where an institution came from. It doesn’t make its effects any less real."},
      {t:"She is right: only physical things affect people.", why:"Institutions such as marriage, money and borders shape where people live, what they own and what rights they have."},
      {t:"Marriage isn’t constructed, because every society has it.", why:"Something can be found everywhere and still be made by people. Its forms and rules differ widely between societies."},
      {t:"Constructed things stop mattering as soon as you change your own mind about them.", why:"Institutions are backed by laws and other people’s expectations. One person changing their mind doesn’t change them."}
    ]},
    {id:"e2u2-l3-x6", after:2, type:"mcq", q:"A false rumor spreads that a town’s water supply is unsafe. Stores quickly run out of bottled water, and some families who can’t buy any start using an unsafe well. Which idea best explains how the rumor created a real problem?", options:[
      {t:"The Thomas theorem", ok:true, why:"Situations people define as real are real in their consequences. People acted on their definition of the situation. Their actions produced real shortages and real risks, even though the original claim was false."},
      {t:"Organic solidarity", why:"Organic solidarity describes how specialized people who need each other hold modern society together. It doesn’t explain how a false belief causes real results."},
      {t:"Alienation", why:"Alienation is Marx’s idea about workers being cut off from their work. It doesn’t explain how a false belief causes real results."},
      {t:"Cultural lag", why:"Cultural lag is norms trailing behind technology. Here the problem comes from people acting on a false belief."}
    ]},
    {id:"e2u2-l9-x3", after:3, type:"order", q:"Put the steps of a self-fulfilling prophecy in order, using a rumor about a healthy store.", items:[
      {t:"A false rumor says a healthy local store is about to close.", why:"It starts with a false definition of the situation."},
      {t:"Regular customers believe it and start shopping elsewhere.", why:"People act on the belief."},
      {t:"The store’s sales fall sharply.", why:"Their actions change the real situation."},
      {t:"The store closes, and people say the rumor was right.", why:"The false belief has come true, and the result seems to prove it."}
    ]},
    {id:"e2u2-l3-x8", after:3, type:"explain", q:"A rumor spreads on social media that gas will run out next week. Thousands of drivers rush to fill their tanks, and stations run dry. Explain what happened using the Thomas theorem and Merton’s self-fulfilling prophecy.", size:"3–4 sentences", model:"The Thomas theorem says that situations defined as real are real in their consequences. At first there was no shortage, but because people defined the situation as one, they acted on that belief: they rushed to fill up and bought extra. Their actions created the shortage they feared. This is Robert K. Merton’s self-fulfilling prophecy: a false belief that makes itself come true, like a rumor that empties a sound bank. It shows that what people believe about a situation, not only the facts, shapes what happens.", points:["States the Thomas theorem", "Explains that people acted on their definition of the situation", "Names the self-fulfilling prophecy as a false belief that makes itself true", "Concludes that shared beliefs shape real outcomes"]}
   ],
   apply:{intro:"Look for social construction in your own day.", tasks:[
     {t:"Find something socially constructed that you rely on every day.", how:["Choose an everyday thing that only works because people agree on it. Examples are money, a schedule, a number in line, a grade or a national holiday.","Explain in three sentences how it depends on shared agreement.","Then describe one real consequence it has for you, showing that constructed does not mean unreal."], write:"The constructed thing… How it depends on agreement… One real consequence for me…"}
   ], proof:"A short note on one socially constructed thing: how it depends on agreement, and one real consequence it has."},
   read:[
     {book:"soc", where:"Chapter 4 “Society and Social Interaction”, Section 4.3 “Social Constructions of Reality” (the first part, and the Thomas theorem)"}
   ]
  },
  /* ===================== LESSON 8 · Statuses, roles and performance ===================== */
  {id:"e2u2-l10", title:"Statuses, roles and performance", minutes:85,
   hook:{q:"A server smiles warmly at diners, then complains about her feet in the kitchen. Which sociologist compared everyday life like this to a theater, with a stage and a backstage?", options:["Émile Durkheim","Karl Marx","Erving Goffman","Max Weber"], answer:2, reveal:"**Erving Goffman.** In *The Presentation of Self in Everyday Life* (1959) he described people as performers who play roles for different audiences. This lesson starts with the positions people hold (statuses) and what is expected in them (roles). Then it uses Goffman’s theater to look at how we perform them."},
   goals:[
     "List a person’s statuses and tell ascribed statuses from achieved ones",
     "Recognize a master status",
     "Tell role conflict from role strain",
     "Use Goffman’s front stage and back stage to describe a performance"
   ],
   learn:[
    {h:"Statuses: the positions we hold", body:[
      {lead:"Student, nurse, eldest child, neighbor, team captain: each of these is a position in society that comes with rights and duties."},
      "A **[[status]]** is a recognized social position, such as student, parent or nurse. Everyone holds many statuses at once. All the statuses one person holds are their **status set**.",
      "Statuses come in two kinds:",
      {list:[
        "An **[[ascribed-status|ascribed status]]** is one you don’t choose: your age, your birth order, the family you were born into.",
        "An **[[achieved-status|achieved status]]** is one you gain through your own actions or choices: graduate, electrician, city council member, parent."
      ]},
      {fig:'<svg viewBox="0 0 340 342"><path class="d-ink" d="M145 165 L106 116" stroke-width="2" fill="none"/><path class="d-ink" d="M195 165 L234 116" stroke-width="2" fill="none"/><path class="d-ink" d="M130 198 L116 200" stroke-width="2" fill="none"/><path class="d-ink" d="M210 198 L224 200" stroke-width="2" fill="none"/><path class="d-ink" d="M170 236 L170 282" stroke-width="2" fill="none"/><circle class="d-gold" cx="170" cy="196" r="40" stroke-width="2"/><text x="170" y="201" text-anchor="middle">Amara</text><rect class="d-sage" x="14" y="64" width="110" height="52" rx="10" stroke-width="2"/><text x="69" y="87" text-anchor="middle">nurse</text><text class="s" x="69" y="105" text-anchor="middle">achieved</text><rect class="d-sage" x="216" y="64" width="110" height="52" rx="10" stroke-width="2"/><text x="271" y="87" text-anchor="middle">mother</text><text class="s" x="271" y="105" text-anchor="middle">achieved</text><rect class="d-lup" x="6" y="174" width="110" height="52" rx="10" stroke-width="2"/><text x="61" y="197" text-anchor="middle">daughter</text><text class="s" x="61" y="215" text-anchor="middle">ascribed</text><rect class="d-sage" x="224" y="174" width="110" height="52" rx="10" stroke-width="2"/><text x="279" y="197" text-anchor="middle">student</text><text class="s" x="279" y="215" text-anchor="middle">achieved</text><rect class="d-lup" x="115" y="282" width="110" height="52" rx="10" stroke-width="2"/><text x="170" y="305" text-anchor="middle">aged 34</text><text class="s" x="170" y="323" text-anchor="middle">ascribed</text><path class="d-ink" d="M124 82 Q170 36 216 82" stroke-width="3" fill="none" stroke-dasharray="7 5"/><text x="170" y="42" text-anchor="middle">role conflict</text></svg>', alt:"Amara in the center, linked to five statuses: nurse, mother and student (achieved), daughter and her age (ascribed). A dashed line between nurse and mother is labeled role conflict.", cap:"Amara’s status set. Each status carries its own roles. Tension between two statuses, such as nurse and mother, is role conflict (explained below)."},
      {h:"Your turn 1"},
      "In your notes app, write six statuses you hold right now. Mark each one **A** (ascribed) or **Ach** (achieved). An example is on the next card."
    ]},
    {h:"Master status", body:[
      "**Answer to Your turn 1 (an example).** Kenji: son (A), brother (A), aged 27 (A), bus driver (Ach), volunteer firefighter (Ach), part-time student (Ach). Your list will differ. Check that each ascribed status is one you didn’t choose.",
      "Sometimes one status overshadows all the others in how people see someone. The sociologist Everett Hughes (1945) called this a **[[master-status|master status]]**. Fame can be one: people introduce a famous athlete only as “the athlete”, whatever the setting. A serious illness, a disability or a prison record can also become a master status, so that others stop seeing the person’s other statuses.",
      "A master status can be positive or negative, and it is often unfair. A person with a disability is also a parent, a worker and a friend. Treating one status as the whole person is a habit sociologists study, and one that many groups campaign against."
    ]},
    {h:"Roles, role conflict and role strain", body:[
      "A **[[role]]** is the behavior expected of someone who holds a status. A teacher’s role includes preparing lessons and treating students fairly. A status is the position; a role is what you are expected to do in it.",
      "Roles can pull in different directions. Sociologists name two kinds of tension:",
      {table:[
        ["","What clashes","Example"],
        ["[[role-conflict|Role conflict]]","The roles of **two different** statuses","Kenji’s manager wants him to work late on the night of his daughter’s school concert (employee and parent)."],
        ["[[role-strain|Role strain]]","Demands **within one** status","As a teacher, Ana must be friendly with students and also a strict, fair marker."]
      ]},
      {tip:"Ask: how many statuses are involved? Two statuses clashing means role conflict. One status with clashing demands means role strain."},
      {h:"Your turn 2"},
      "In your notes, write **conflict** or **strain** for each case. The answers are on the next card.",
      {ol:[
        "A nurse must spend time listening to each patient and also see many patients in one shift.",
        "Priya has an exam on the same afternoon as her sister’s wedding.",
        "A team captain must support her teammates and also tell the coach who is playing badly."
      ]}
    ]},
    {h:"Life as theater: Goffman", body:[
      "**Answer to Your turn 2.** (1) Strain: both demands come from the single status of nurse. (2) Conflict: student and sister are two statuses. (3) Strain: both demands come from the status of captain.",
      "Erving Goffman saw social life as a theater. His approach is called **[[dramaturgy]]**, from the word for the art of writing plays. In each setting, people perform roles for an audience, with scripts, costumes and props.",
      {list:[
        "**[[impression-management|Impression management]]** is the work people do to control how others see them: what they wear, say and show.",
        "The **[[front-stage|front stage]]** is where a person performs for an audience: a server smiling at diners, a student answering in class.",
        "The **[[back-stage|back stage]]** is where people prepare, relax and drop the act: the kitchen, the staff room, the walk home."
      ]},
      {ex:"Lucía works at a restaurant.\nFront stage: she greets diners warmly and apologizes politely when a dish is late.\nProps: a clean apron, a notepad, a menu she knows by heart.\nBack stage: in the kitchen she leans on the counter, complains about her feet, and checks her hair before going back out.", label:"Worked example: one shift, two stages"},
      "Goffman wasn’t saying people are fake. Performing a role well is a normal part of social life, and it helps interaction run smoothly. His point is that the self we show depends on the audience.",
      {h:"Your turn 3"},
      "In your notes app, write 3 to 5 sentences about the front stage and back stage of a job or role you know: your own, or one you have watched closely. Check that you:",
      {list:[
        "name the role and its audience;",
        "describe one front-stage behavior;",
        "describe one back-stage behavior;",
        "name one prop or costume used for impression management."
      ]},
      "A model answer is on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3 (a model).** “A pharmacist’s audience is the customers at the counter. Front stage, she speaks calmly, explains doses clearly and never shows that she is in a hurry. Back stage, in the room behind the shelves, she eats a quick snack, jokes with a colleague and checks her messages. Her white coat and name badge are props that help customers trust her.”",
      {list:[
        "**“Status means high rank.”** In sociology, every position is a status, including child, customer and patient.",
        "**“Achieved means good, ascribed means bad.”** Neither kind is better. An achieved status can be negative too, such as a criminal record.",
        "**“Role conflict and role strain are the same.”** Count the statuses: two means conflict, one means strain.",
        "**“Goffman said everyone is lying.”** He said everyone performs, and that performing is how social life works."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l3-x4", after:0, type:"sort", q:"Ascribed or achieved status? Sort each one.", buckets:["Ascribed","Achieved"], items:[
      {t:"Being the eldest child in your family", b:0, why:"You don’t choose your birth order: ascribed."},
      {t:"Being a qualified electrician", b:1, why:"Earned through training and exams: achieved."},
      {t:"Being 70 years old", b:0, why:"Age is not chosen: ascribed."},
      {t:"Being a city council member", b:1, why:"Won through an election campaign: achieved."},
      {t:"Being someone’s grandchild", b:0, why:"Family relationships you are born into are ascribed."},
      {t:"Being a former professional athlete", b:1, why:"It followed from a career the person pursued: achieved."}
    ]},
    {id:"e2u2-l10-x1", after:1, type:"mcq", q:"Dmitri is a doctor, a father and a skilled guitarist. Since he started using a wheelchair, new colleagues often speak to his assistant instead of to him. Which idea fits best?", options:[
      {t:"His disability is being treated as a master status.", ok:true, why:"Right. One status is overshadowing all his others, so people stop seeing him as a doctor and a colleague."},
      {t:"Being a doctor is an ascribed status.", why:"Being a doctor is achieved through training. And the point here is how other people see him."},
      {t:"Using a wheelchair is an achieved status.", why:"The point here isn’t how he got the status but that it overshadows his others in other people’s eyes."},
      {t:"He holds too few statuses.", why:"He holds many: doctor, father, guitarist. The problem is that others notice only one."}
    ]},
    {id:"e2u2-l3-x5", after:2, type:"sort", q:"Role conflict or role strain? Ask whether the tension is between two different statuses or inside one.", buckets:["Role conflict (between statuses)","Role strain (within one status)"], items:[
      {t:"Kenji’s manager wants him to work late on the night of his daughter’s school concert.", b:0, why:"Employee and parent are different statuses making incompatible demands: role conflict."},
      {t:"As a teacher, Ana must be both friendly with students and a strict, fair grader.", b:1, why:"Both demands come from the single status of teacher: role strain."},
      {t:"Sione is a police officer called to an incident involving his own cousin.", b:0, why:"Officer and family member are different statuses that pull in opposite directions. This is role conflict."},
      {t:"A new manager must keep her team happy while cutting their budget.", b:1, why:"Both expectations come from the one status of manager: role strain."},
      {t:"Rodrigo, who studies at a language school and works part-time at the town’s seafood plant, has an exam on the same day as a compulsory staff training.", b:0, why:"Student and employee are two statuses with clashing demands: role conflict."},
      {t:"A doctor must spend time listening to each patient and also see thirty patients a day.", b:1, why:"The tension is inside the single status of doctor: role strain."}
    ]},
    {id:"e2u2-l3-x7", after:3, type:"spot", q:"Read this description of a restaurant shift. Tap each moment that is **back-stage** behavior in Goffman’s sense.", ask:"is back stage", parts:[
      {t:"Lucía greets the diners at table 6 with a warm smile and recommends the special.", flag:false, why:"Front stage: she is performing her role for an audience, the customers."},
      " ",
      {t:"In the kitchen, she slumps against the counter and complains to the cook about her aching feet.", flag:true, why:"Back stage: out of the customers’ sight, she drops the performance and relaxes with a teammate."},
      " ",
      {t:"She straightens her apron and checks her hair in a mirror before going back out.", flag:true, why:"Back stage: preparing the performance (adjusting costume and appearance) happens out of the audience’s view."},
      " ",
      {t:"At the table, she apologizes politely when a dish is late.", flag:false, why:"Front stage: impression management in front of the audience."},
      " ",
      {t:"After closing, the staff joke about the evening’s most difficult customer.", flag:true, why:"Back stage: with the audience gone, the team can say things they would never say front stage."}
    ], why:"Front stage is where the performance happens for an audience; back stage is where performers prepare, relax and drop the role."},
    {id:"e2u2-l10-x2", after:3, type:"explain", q:"Before a job interview, Fatima buys a new jacket, practices her answers with a friend and arrives ten minutes early. Use Goffman’s ideas to explain what she is doing.", size:"3–4 sentences", model:"Fatima is doing impression management, Goffman’s term for controlling how others see us. The interview is a front stage, and the interviewers are her audience. The new jacket is a costume or prop, and arriving early is part of her performance as a reliable candidate. Practicing with a friend happens back stage, where she prepares without the audience watching.", points:["Names impression management", "Identifies the interview as a front stage with an audience", "Names a prop or costume", "Identifies the practice with a friend as back stage"]}
   ],
   apply:{intro:"Use the lesson’s ideas on your own life. This is reflection about yourself; leave other people unnamed.", tasks:[
     {t:"Draw your own status set.", how:["Write your name in the middle of a page.","Around it, write at least six statuses you hold right now. Mark each as ascribed or achieved.","Circle the one that others most often notice first. Is it acting like a master status? Is that fair?","Draw a dashed line between any two statuses that sometimes clash (role conflict), and note one status that has role strain inside it."], write:"My statuses (ascribed or achieved)… Any master status… One role conflict… One role strain…"},
     {t:"Watch your own front and back stages for one day.", how:["This task takes a day, so you can come back to finish it later. Save your notes until then.","Pick a day that includes at least two different settings, for example work or study, and home.","Note how your language, posture, clothes and topics change between front-stage and back-stage moments.","Note one prop or piece of setting you use for impression management."], write:"Setting 1… Setting 2… What changed between front and back stage… One prop I used…"}
   ], proof:"Notes with your labeled status set (including one role conflict and one role strain) and a one-day comparison of your front and back stages."},
   read:[
     {book:"soc", where:"Chapter 4 “Society and Social Interaction”, Section 4.3 “Social Constructions of Reality” (roles, statuses and Goffman)"}
   ]
  },
  /* ===================== LESSON 9 · Becoming a self ===================== */
  {id:"e2u2-l4", title:"Becoming a self", minutes:90,
   hook:{q:"In Harry Harlow’s experiments, baby monkeys had two artificial “mothers”. One was made of bare wire and gave milk; the other was soft cloth and gave none. Which did they spend most of their time with?", options:["The wire mother, because it fed them","The cloth mother","Neither: they kept away from both","They split their time evenly"], answer:1, reveal:"**The soft cloth mother.** The infants clung to it for most of the day and went to the wire one mainly to feed. Harlow’s work is now widely criticized for the distress it caused the animals. It showed that young primates need comfort and contact, not only food. This lesson follows how early care grows into a [[self]] through [[socialization]], which starts in the family and never really stops."},
   goals:[
     "Explain what socialization does for individuals and for society",
     "Weigh different kinds of evidence on nature and nurture, including their limits",
     "Explain Cooley’s looking-glass self in three steps",
     "Put Mead’s stages of the self in order, and describe Gilligan’s criticism of Kohlberg"
   ],
   learn:[
    {h:"Socialization and the self", body:[
      {lead:"A newborn can’t talk, doesn’t know any rules and has no idea who it is. A few years later, the same child has a name, a language, opinions and a sense of “me”."},
      "**[[socialization|Socialization]]** is the lifelong process through which people learn the norms, values, beliefs and roles of their society. It does two jobs at once:",
      {list:[
        "**For society**, it passes culture on to new members, so that the society continues.",
        "**For the individual**, it builds a **[[self]]**: a person’s own sense of who they are, which grows through contact with other people."
      ]},
      "How much of who we are comes from our genes, and how much from the people and places around us? This is the **[[nature-nurture|nature versus nurture]]** debate. Today most researchers say the question is badly framed: genes and environment work together, all the time. But different kinds of evidence still show how much early care matters."
    ]},
    {h:"What the evidence can and can’t show", body:[
      "Researchers can’t take children away from their families to test this, so the evidence comes from three main sources. They differ a lot in strength.",
      {table:[
        ["Kind of evidence","Example","Strength and limits"],
        ["Rare cases of isolation","“Genie”, found in California in 1970 aged 13 after years shut in a room","She learned many words but never fully mastered grammar. But she also suffered abuse and poor food, so one cause can’t be separated from the others."],
        ["A randomized study","The Bucharest Early Intervention Project, from 2000","Strong. Children in Romanian institutions were randomly placed either with families or left in usual care, so differences can be put down to the care itself."],
        ["Twin studies","The Minnesota Study of Twins Reared Apart (1990)","Twins raised apart show striking likenesses and real differences. Suggests genes matter for many traits, but samples were small."]
      ]},
      "**Random assignment** is what makes the Bucharest study strong. Half of 136 young children were placed with families by chance, like a coin toss, and the other half stayed in the institutions. Because chance decided, the two groups were alike at the start. Children placed in families did better, especially those placed early.",
      "Twin studies need care too. Identical twins Paula Bernstein and Elyse Schein were separated as babies in 1968 and met at 35. They found many likenesses. But one pair’s coincidences prove nothing about everyone, and genetic estimates describe differences across a population, never “100% genetic” for one person.",
      {h:"Your turn 1"},
      "In your notes app, write 2 to 3 sentences: Why can the Bucharest study say that **the care itself** made the difference, while Genie’s case can’t? The answer is on the next card."
    ]},
    {h:"Cooley: the looking-glass self", body:[
      "**Answer to Your turn 1.** In the Bucharest study, chance decided which children went to families, so the two groups were alike in every other way at the start. Any later difference can therefore be put down to the care. In Genie’s case there is one child, and isolation came together with abuse, poor food and possibly other conditions, so no single cause can be picked out.",
      "Where does the self come from? In 1902 the sociologist Charles Horton Cooley described the **[[looking-glass-self|looking-glass self]]**. (A looking glass is an old word for a mirror.) Other people are our mirror, in three steps:",
      {ol:[
        "We imagine how we **appear** to others.",
        "We imagine how they **judge** what they see.",
        "We **feel** something as a result, such as pride or shame, and that feeling shapes how we see ourselves."
      ]},
      {ex:"In her first week at a new job, Priya asks a lot of questions in a meeting. (1) She imagines she looks unsure. (2) She imagines her manager thinks she isn’t ready for the job. (3) She feels embarrassed and starts to see herself as “the slow one”. In fact, her manager liked the questions. The mirror was Priya’s imagination, and it was wrong.", label:"Worked example: the three steps"},
      {key:"The mirror is our imagination of other people’s views, and it can be wrong. The self grows from how we think others see us."},
      {h:"Your turn 2"},
      "Think of a recent moment when you changed how you saw yourself because of how you thought someone saw you. In your notes (private), write it in Cooley’s three steps. Then add: what evidence did you have for their judgment? An example is on the next card."
    ]},
    {h:"Mead: taking the role of others", body:[
      "**Answer to Your turn 2 (an example).** “(1) In a group chat, I imagined my friends saw me as boring because nobody replied to my message. (2) I imagined they thought my ideas weren’t worth answering. (3) I felt hurt and stopped suggesting plans. Evidence: none, really. Two of them were at work, and one replied the next day.”",
      "The philosopher and sociologist George Herbert Mead said the self grows as we learn to **take the role of others**: to see ourselves from another person’s point of view. He split the self into two parts. The **“I”** is the spontaneous part that acts. The **“me”** is the part built from other people’s attitudes, which judges what the “I” does.",
      "Children first learn from **[[significant-other|significant others]]**: the people closest to them, such as parents and caregivers. Then their view widens, in stages:",
      {fig:'<svg viewBox="0 0 340 430"><defs><marker id="e2u2-l4-md1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-sage" x="30" y="8" width="280" height="72" rx="10" stroke-width="2"/><text x="170" y="31" text-anchor="middle">Preparatory</text><text class="s" x="170" y="52" text-anchor="middle">imitates people nearby,</text><text class="s" x="170" y="69" text-anchor="middle">without understanding</text><path class="d-ink" d="M170 82 L170 102" stroke-width="2" fill="none" marker-end="url(#e2u2-l4-md1)"/><rect class="d-lup" x="30" y="104" width="280" height="72" rx="10" stroke-width="2"/><text x="170" y="127" text-anchor="middle">Play</text><text class="s" x="170" y="148" text-anchor="middle">takes the role of one other</text><text class="s" x="170" y="165" text-anchor="middle">person: “I’m the teacher”</text><path class="d-ink" d="M170 178 L170 198" stroke-width="2" fill="none" marker-end="url(#e2u2-l4-md1)"/><rect class="d-gold" x="30" y="200" width="280" height="72" rx="10" stroke-width="2"/><text x="170" y="223" text-anchor="middle">Game</text><text class="s" x="170" y="244" text-anchor="middle">grasps many roles at once</text><text class="s" x="170" y="261" text-anchor="middle">and the rules linking them</text><path class="d-ink" d="M170 274 L170 294" stroke-width="2" fill="none" marker-end="url(#e2u2-l4-md1)"/><rect class="d-rose" x="30" y="296" width="280" height="72" rx="10" stroke-width="2"/><text x="170" y="319" text-anchor="middle">Generalized other</text><text class="s" x="170" y="340" text-anchor="middle">takes the view of</text><text class="s" x="170" y="357" text-anchor="middle">“society” as a whole</text><text class="s" x="170" y="402" text-anchor="middle">each step widens whose point of</text><text class="s" x="170" y="420" text-anchor="middle">view the child can take</text></svg>', alt:"Four boxes in order, one above the other, joined by downward arrows. The boxes are: Preparatory (imitation), Play (taking the role of one other), Game (many roles at once), and Generalized other (the view of society as a whole).", cap:"Mead’s stages of self-development, as summarized in OpenStax."},
      "In a soccer game, a child has to know what the goalkeeper, the defenders and the referee will each do. That is the game stage. Finally, a person can judge their own actions from the point of view of society’s shared expectations. Mead called this the **[[generalized-other|generalized other]]**.",
      {h:"Your turn 3"},
      "Name the stage for each child, in your notes. The answers are on the next card.",
      {ol:[
        "A two-year-old copies her father typing on a laptop, without knowing what typing is for.",
        "A ten-year-old playing basketball passes to a teammate because he knows the defender will block him.",
        "A five-year-old puts on a hat and says, “I’m the bus driver. Tickets, please!”",
        "A teenager decides not to drop litter because “that’s not what people do”, even when nobody is around."
      ]}
    ]},
    {h:"Moral development: Kohlberg and Gilligan", body:[
      "**Answer to Your turn 3.** (1) Preparatory: imitation without understanding. (2) Game: he understands several roles at once. (3) Play: taking the role of one other person. (4) Generalized other: judging herself by society’s shared expectations.",
      "Part of becoming a self is learning to tell right from wrong. The psychologist Lawrence Kohlberg described three levels of moral reasoning. At the first level, a child avoids punishment. At the second, people follow the rules and expectations of their group. At the third, people reason from principles such as justice, even against the rules.",
      "Carol Gilligan, in *In a Different Voice* (1982), pointed out that Kohlberg’s research was based only on boys and men. She argued that his scheme ranked a **justice** view (rules and rights) above a **care** view (relationships and responsibility), and so made women look less morally developed. The OpenStax textbook links the difference to gender socialization.",
      "Later reviews found only small average differences between men and women in moral reasoning. Some critics warn that a neat contrast between “male justice” and “female care” can turn into a stereotype. But Gilligan’s main point, that a theory built on one group may not fit everyone, changed how researchers study moral development."
    ]},
    {h:"Common mistakes", body:[
      {list:[
        "**“It’s either nature or nurture.”** Genes and environment work together. The useful question is how they interact.",
        "**“One amazing twin story proves it’s genetic.”** One pair proves nothing about everyone. Look for comparison groups and large samples.",
        "**“The looking-glass self means we see ourselves as others really see us.”** We see ourselves as we **imagine** others see us, and we can be wrong.",
        "**“Socialization ends in childhood.”** It continues all through life. The next lesson shows how."
      ]},
      {tip:"Harlow’s and other early studies would not be allowed today because of the harm they caused. Ethics committees now review studies like these before they start."}
    ]}
   ],
   try:[
    {id:"e2u2-l4-x6", after:1, type:"mcq", q:"Why can’t the case of “Genie”, found in 1970 after years of isolation, on its own prove how much language depends on early social interaction?", options:[
      {t:"Abuse and malnutrition may also explain her difficulties.", ok:true, why:"Right. She also suffered abuse and malnutrition, and no one knows whether she had other conditions from birth, so isolation can’t be separated from other causes. With many possible causes and only one case, researchers can’t isolate the effect of missing early interaction. That’s why randomized studies such as the Bucharest project are stronger evidence."},
      {t:"Because language has nothing to do with social interaction.", why:"Language is learned through interaction. The issue is that one tragic case can’t separate that effect from abuse, malnutrition and other factors."},
      {t:"Because she eventually learned to speak perfectly, so isolation had no effect.", why:"She learned many words but never fully mastered grammar. The problem with the evidence is confounding, not a complete recovery."},
      {t:"Because case studies are never allowed in sociology.", why:"Case studies are a recognized method. They can suggest ideas but can’t, alone, establish general causes."}
    ]},
    {id:"e2u2-l4-x3", after:1, type:"spot", q:"A magazine article reports on twins. Tap each claim that the evidence can’t support.", ask:"goes beyond the evidence", parts:[
      {t:"Two identical twins, separated as babies and reunited at 35, both turned out to love the same brand of toothpaste.", flag:false, why:"This is just a reported fact about one pair. Interesting, but not yet a claim about anything else."},
      " ",
      {t:"This proves that personality is 100% genetic.", flag:true, why:"One coincidence in one pair proves nothing about everyone. Even large twin studies estimate genetic *contributions* to variation in a population, never 100%. Environments clearly matter."},
      " ",
      {t:"Large studies compare twins raised apart with twins raised together. They suggest that genes add a lot to many personality traits.", flag:false, why:"A fair summary of studies such as the Minnesota Study of Twins Reared Apart, which used comparison groups."},
      " ",
      {t:"So the way parents raise their children makes no difference at all.", flag:true, why:"Genetic contribution to some traits doesn’t mean environment has no effect. Evidence such as the Bucharest Early Intervention Project shows care environments matter a great deal."},
      " ",
      {t:"Separated twins are rare, so these studies have small samples.", flag:false, why:"A correct and important caveat."}
    ], why:"Watch for single cases turned into sweeping rules. Also watch for “some genetic contribution” being stretched into “nothing else matters”."},
    {id:"e2u2-l4-x4", after:2, type:"mcq", q:"A manager praises a colleague’s confident presentation. Fatima imagines that the manager sees her own quiet style as weak. She starts to feel she isn’t good at her job. Which concept describes this?", options:[
      {t:"Cooley’s looking-glass self", ok:true, why:"She imagines how she appears, imagines the manager’s judgment and feels self-doubt. Note that the “mirror” is her imagination, which may not match the manager’s real view."},
      {t:"Nature versus nurture", why:"That debate is about genes and environment. Fatima is reacting to how she imagines her manager sees her."},
      {t:"Role conflict", why:"Role conflict is a clash between two statuses. Here Fatima has one status, employee, and the point is how she imagines she is seen."},
      {t:"Cultural relativism", why:"Cultural relativism is understanding another culture by its own standards. It has nothing to do with how she sees herself."}
    ]},
    {id:"e2u2-l4-x8", after:2, type:"explain", q:"A teacher sighs while marking Kwabena’s math homework. Over the term, Kwabena starts saying he is ‘just bad at math’. Use Cooley’s looking-glass self to explain how this could happen, even if the teacher meant nothing by the sigh.", size:"3–5 sentences", model:"Cooley’s looking-glass self has three steps. First, Kwabena imagines how he appears to the teacher: as someone who gets math wrong. Second, he imagines her judgment: ‘she thinks I’m bad at math’. Third, he feels something as a result, such as doubt or shame, and that feeling shapes how he sees himself. The ‘mirror’ is his imagination of the teacher’s view, which may be wrong: she may simply have been tired. So the self grows from how we think others see us, not only from how they really do.", points:["Describes imagining how one appears to others", "Describes imagining their judgment", "Describes the feeling that results and its effect on self-image", "Notes that the imagined view may be wrong"]},
    {id:"e2u2-l4-x1", after:3, type:"order", q:"Put Mead’s stages of self-development in order.", items:[
      {t:"Preparatory stage: the child imitates the people around them without understanding", why:"Mead’s first stage is pure imitation, such as copying a parent sweeping the floor."},
      {t:"Play stage: the child pretends to be one particular other person", why:"Next the child takes the role of one other at a time, such as playing “doctor” or “parent”."},
      {t:"Game stage: the child understands several roles at once and the rules that connect them", why:"In organized games, a player must anticipate what every other role will do."},
      {t:"Generalized other: the person takes the viewpoint of society’s shared expectations", why:"Finally the person can judge their own actions from the standpoint of society as a whole."}
    ]},
    {id:"e2u2-l4-x7", after:4, type:"mcq", q:"What was Carol Gilligan’s main criticism of Lawrence Kohlberg’s theory of moral growth?", options:[
      {t:"He studied only males and ranked justice above care.", ok:true, why:"His research was based only on boys and men. It treated a justice perspective as the highest form of morality and overlooked a care perspective. That is Gilligan’s argument in *In a Different Voice* (1982). Later studies found only small average gender differences. But her critique changed how researchers think about moral reasoning."},
      {t:"He proved that girls are morally superior to boys.", why:"Kohlberg made no such claim. Gilligan argued for two different perspectives, not for one being better."},
      {t:"He ignored the role of the generalized other in moral growth.", why:"The generalized other is Mead’s concept. Gilligan’s critique concerned gender bias in Kohlberg’s samples and his ranking of perspectives."},
      {t:"He studied monkeys rather than humans.", why:"That describes Harry Harlow’s research on rhesus monkeys, not Kohlberg’s interviews with boys and young men."}
    ]}
   ],
   apply:{intro:"Reflect on how you became who you are. This is private reflection about your own life. The task runs over a week, so you can come back to finish it later.", tasks:[
     {t:"Notice a looking-glass moment this week.", how:["Watch for a moment when you change how you see yourself because of how you think someone sees you.","Write it out in Cooley’s three steps: how you thought you appeared, how you thought they judged you, how you felt.","Ask yourself: what evidence did you have that their judgment was what you imagined? What else might they have been thinking?"], write:"How I thought I appeared… How I thought they judged me… How I felt… My evidence… Another possible view…"}
   ], proof:"One looking-glass moment written in Cooley’s three steps, with a note on how sure you were of the other person’s view."},
   read:[
     {book:"soc", where:"Chapter 5 “Socialization”, Section 5.1 “Theories of Self-Development” and Section 5.2 “Why Socialization Matters”"}
   ]
  },
  /* ===================== LESSON 10 · Agents of socialization across life ===================== */
  {id:"e2u2-l11", title:"Agents of socialization across life", minutes:85,
   hook:{q:"Which of these teaches most children their first language, their first rules and their first sense of who they are?", options:["School","The family","Friends","The media"], answer:1, reveal:"**The family**, in whatever form it takes: parents, grandparents, other caregivers. Sociologists call the people and institutions that teach us culture **agents of socialization**. The family usually comes first, but many others follow, and they keep teaching us all through life. This lesson looks at who they are, and at what happens when people have to learn a whole new way of living."},
   goals:[
     "Name the main agents of socialization and give an example of what each teaches",
     "Explain the hidden curriculum of school",
     "Tell anticipatory socialization from resocialization",
     "Describe a total institution and why it can change people so much"
   ],
   learn:[
    {h:"Who teaches us: family and peers", body:[
      {lead:"Nobody learns their culture alone. Particular people and institutions do most of the teaching."},
      "An **[[agent-of-socialization|agent of socialization]]** is a person, group or institution that teaches us the norms, values and roles of our culture. The two that most children meet first are:",
      {list:[
        "**The family.** Families teach language, everyday norms, religion (or none) and many values. They also pass on social class: what a family can afford shapes a child’s chances and habits.",
        "**The [[peer-group|peer group]].** Peers are people of similar age and status who share interests, such as school friends. In the teenage years, peers often shape slang, style, music and attitudes, sometimes against what families teach."
      ]},
      {fig:'<svg viewBox="0 0 340 442"><path class="d-ink" d="M170 156 L170 56" stroke-width="2" fill="none"/><path class="d-ink" d="M208 178 L250 140" stroke-width="2" fill="none"/><path class="d-ink" d="M208 222 L250 260" stroke-width="2" fill="none"/><path class="d-ink" d="M170 244 L170 344" stroke-width="2" fill="none"/><path class="d-ink" d="M132 222 L90 260" stroke-width="2" fill="none"/><path class="d-ink" d="M132 178 L90 140" stroke-width="2" fill="none"/><circle class="d-gold" cx="170" cy="200" r="44" stroke-width="2"/><text x="170" y="196" text-anchor="middle">a growing</text><text x="170" y="214" text-anchor="middle">person</text><rect class="d-rose" x="115" y="12" width="110" height="44" rx="10" stroke-width="2"/><text x="170" y="39" text-anchor="middle">family</text><rect class="d-lup" x="224" y="96" width="110" height="44" rx="10" stroke-width="2"/><text x="279" y="123" text-anchor="middle">peers</text><rect class="d-sage" x="224" y="260" width="110" height="44" rx="10" stroke-width="2"/><text x="279" y="287" text-anchor="middle">school</text><rect class="d-panel" x="115" y="344" width="110" height="44" rx="10" stroke-width="2"/><text x="170" y="371" text-anchor="middle">workplace</text><rect class="d-soft" x="6" y="260" width="110" height="44" rx="10" stroke-width="2"/><text x="61" y="287" text-anchor="middle">religion</text><rect class="d-lup" x="6" y="96" width="110" height="44" rx="10" stroke-width="2"/><text x="61" y="123" text-anchor="middle">media</text><text class="s" x="170" y="414" text-anchor="middle">government also sets ages and</text><text class="s" x="170" y="432" text-anchor="middle">rules for many transitions</text></svg>', alt:"A person in the center is linked to six agents of socialization: family, peers, school, workplace, religion and media.", cap:"Agents of socialization. Their influence changes over a lifetime and from one society to another."}
    ]},
    {h:"School, work, religion, government and media", body:[
      "Other agents join as people grow:",
      {list:[
        "**School** teaches reading, math and history. It also teaches lessons that are never written on the schedule: be on time, wait your turn, obey people in authority, accept being ranked by grades. Sociologists call these unwritten lessons the **[[hidden-curriculum|hidden curriculum]]**.",
        "**The workplace** teaches how people in a job really dress, talk and behave, which may differ from the official rules.",
        "**Religion** teaches values, rituals and ideas about life’s big questions, for those who take part.",
        "**Government** sets the ages for many rights and duties: when you may vote, drive, leave school or retire. These ages mark the stages of life.",
        "**Mass media**, including social media, shows which bodies, lifestyles and opinions look “normal”."
      ]},
      "Agents don’t always agree. A family may teach saving money while advertising teaches spending. People learn to move between these messages, and part of becoming an adult is choosing among them.",
      {h:"Your turn 1"},
      "In your notes app, write one norm or value that each of these agents taught you: family, peers, school, and one more of your choice. Then mark one place where two agents taught you opposite things. An example is on the next card."
    ]},
    {h:"Socialization never stops", body:[
      "**Answer to Your turn 1 (an example).** Family: “Always greet older relatives first.” Peers: “Don’t try too hard in class or you’ll look like a show-off.” School: “Hand work in on time.” Media: “Success means having expensive things.” A clash: school rewarded effort, while peers mocked it.",
      "Socialization continues all through the **life course**, the stages from birth to old age. Many societies mark the move from one stage to the next with a ceremony, or **rite of passage**: a quinceañera at 15 in many Latin American families, Japan’s Coming of Age Day for young adults, a graduation, a wedding, a retirement party.",
      "Before people take on a new role, they often practice it. This is **[[anticipatory-socialization|anticipatory socialization]]**: preparing for a role before you hold it. A student nurse training on hospital wards, a teenager practicing for a first job interview, and a couple taking a class before their baby is born are all examples.",
      {h:"Your turn 2"},
      "An invented diary study asks teenagers how many hours a week they spend with each agent. Here are one teenager’s totals.",
      {table:[
        ["Agent","Hours per week"],
        ["School","30"],
        ["Media (including social media)","28"],
        ["Family","20"],
        ["Peers (outside school)","12"]
      ]},
      {ol:[
        "What is the total number of hours?",
        "What percentage of the total is media? Round to the nearest whole number.",
        "Does more time always mean more influence? Give one reason."
      ]},
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=30+28+20+12` and tap **Enter**. Expected: **90**. In A2 type `=28/A1*100`. Expected: **31.11111111**, which rounds to 31. Always start with `=`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Your turn 2: a total and one share (practice sheet)"},
      "The answers are on the next card."
    ]},
    {h:"Resocialization and total institutions", body:[
      "**Answer to Your turn 2.** (1) 30 + 28 + 20 + 12 = **90 hours**. (2) 28 ÷ 90 × 100 = 31.1, so about **31%**. (3) No: an hour with a parent during a crisis may teach more than many hours of scrolling. Influence depends on how close and how important the agent is, not only on time.",
      "Sometimes people must unlearn old norms and learn new ones. This is **[[resocialization]]**. It happens after migrating to a new country, leaving prison, starting life with a new disability, or joining the army.",
      "Resocialization is most intense in a **[[total-institution|total institution]]**. The sociologist Erving Goffman (1961) used this term for a place where people live cut off from wider society, and one authority controls their whole daily life. Prisons, military training camps, some psychiatric hospitals and some monasteries are examples.",
      "Entry into a total institution often begins with a **[[degradation-ceremony|degradation ceremony]]**: people lose their own clothes, belongings and sometimes their names, and get a uniform, a haircut or a number. This strips away the old identity so a new one can be built.",
      {table:[
        ["","Anticipatory socialization","Resocialization"],
        ["When","Before taking on a role","After a big change, or on entry to a new setting"],
        ["What happens","Practicing a future role","Unlearning old norms, learning new ones"],
        ["Example","A medical student shadows doctors","A new recruit gets a uniform, haircut and strict schedule"]
      ]},
      {h:"Your turn 3"},
      "In your notes app, write 3 to 5 sentences about a big transition you or someone you know went through: starting work, moving to another country, retiring, becoming a parent. Check that you:",
      {list:[
        "name the transition;",
        "say what had to be learned, and from whom;",
        "say whether it was anticipatory socialization, resocialization or both, and why."
      ]},
      "A model answer is on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3 (a model).** “When my uncle moved abroad for work, he had to learn a new language, new rules at work and how to use the buses. His new colleagues and a language class taught him most of it. Before he left, he watched videos about daily life there, which was anticipatory socialization. After he arrived, he had to give up some old habits, such as long lunch breaks, which was resocialization. So it was both.”",
      {list:[
        "**“Socialization is something done to children.”** Adults are socialized too, at every new job, move or life stage.",
        "**“School only teaches the subjects on the schedule.”** The hidden curriculum teaches norms such as punctuality and obedience.",
        "**“A total institution must be forced on people.”** Some people choose to enter one, such as a monastery. It is total because one authority controls daily life.",
        "**“All agents teach the same message.”** Agents often disagree, and people work out their own path between them."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l4-x2", after:1, type:"match", q:"Match each experience to the agent of socialization at work.", pairs:[
      ["Mei’s grandmother teaches her the family’s dialect and how to address elders.","Family","Language and respect for elders taught at home: the family, the first agent of socialization."],
      ["At 14, Tomás starts using the slang and clothes of his friends at the skate park.","Peers","Peers of similar age and status teach group norms and style."],
      ["Students learn to wait their turn, follow a schedule and accept being ranked by grades.","School","These are lessons of the hidden curriculum, taught by school alongside the official subjects."],
      ["On his first week as a bank teller, Oluwaseun learns how colleagues really expect him to dress and talk.","Workplace","Organizational norms learned on the job: the workplace as an agent."],
      ["A video platform’s suggestions shape which body types and lifestyles Hana sees as normal.","Media","Mass and social media present images and norms that shape what people see as normal."]
    ]},
    {id:"e2u2-l11-x1", after:1, type:"mcq", q:"In Sione’s school, students who finish early are told to sit quietly and wait, and the teacher praises the class for “not making a fuss”. No lesson plan mentions this. What is it an example of?", options:[
      {t:"The hidden curriculum", ok:true, why:"Right. Patience, quiet and obedience are taught without appearing in any official plan: the hidden curriculum."},
      {t:"Mass media", why:"No screen or media is involved. The teacher is teaching a norm in class."},
      {t:"The family", why:"This happens at school, not at home."},
      {t:"A peer group", why:"The teacher, not friends, is teaching the norm here."}
    ]},
    {id:"e2u2-l11-x2", after:2, type:"number", q:"An invented survey asks **250** new employees which agent taught them most about their job. **95** say “colleagues”. What percentage is that?", answer:38, tol:0.5, unit:"%", why:"95 ÷ 250 = 0.38, and 0.38 × 100 = **38%**. More than a third learned most from colleagues: the workplace as an agent of socialization.", wrongs:[
      {v:0.38, tol:0.005, why:"That’s the proportion. Multiply by 100 to turn it into a percentage."},
      {v:263, tol:1, why:"You divided 250 by 95, then multiplied by 100. Put the part (95) on top and the whole (250) on the bottom."},
      {v:62, tol:0.5, why:"That’s the share who did **not** say colleagues (155 of 250)."},
      {v:95, tol:0, why:"95 is the number of people, not a percentage. Divide by 250, then multiply by 100."}
    ], hint2:"Percentage = part ÷ whole × 100."},
    {id:"e2u2-l4-x5", after:3, type:"sort", q:"Anticipatory socialization or resocialization?", buckets:["Anticipatory socialization (preparing for a future role)","Resocialization (replacing old norms with new ones)"], items:[
      {t:"A medical student shadows doctors on hospital rounds", b:0, why:"Rehearsing a role you will hold later is anticipatory socialization."},
      {t:"A new army recruit is given a uniform, a haircut and a strict daily schedule", b:1, why:"Old habits are taken away and replaced inside a total institution. This is resocialization."},
      {t:"Ana, aged 62, joins a pre-retirement planning course", b:0, why:"Getting ready for the retiree role before you have it is anticipatory socialization."},
      {t:"Kenji, after leaving prison, learns how to use online job applications and daily routines outside", b:1, why:"Unlearning institutional routines and learning new ones is resocialization."},
      {t:"A teenager practices interview answers before applying for a first job", b:0, why:"Rehearsing for a future role: anticipatory socialization."},
      {t:"Lucía, after a spinal injury, relearns how to travel, work and socialize using a wheelchair", b:1, why:"Adapting old routines and norms after a major change is resocialization."}
    ]},
    {id:"e2u2-l11-x3", after:3, type:"mcq", q:"Which feature makes a place a **total institution** in Goffman’s sense?", options:[
      {t:"People live cut off from society, under one authority that runs daily life.", ok:true, why:"Right. Living apart, with one authority running the whole day, is what defines a total institution."},
      {t:"People there must wear the same uniforms, as staff do in many hotels and airlines.", why:"Many schools and workplaces have uniforms but aren’t total institutions. What makes them total is control over all of daily life."},
      {t:"People are paid to be there.", why:"Pay has nothing to do with it. Prisoners aren’t paid, and many employees aren’t in total institutions."},
      {t:"People there share the same religion.", why:"Some total institutions are religious, but many, such as prisons, are not."}
    ]}
   ],
   apply:{intro:"Look at who taught you. If you choose to talk to someone, make sure they are happy to, and that they can skip any question.", tasks:[
     {t:"Draw your own agents-of-socialization map.", how:["Put yourself in the middle and the agents around you: family, peers, school, workplace, religion (or none), government and media.","Next to each, write one norm or value it taught you.","Mark where two agents taught you opposite things, note which one won, and why."], write:"One lesson from each agent… Where two agents disagreed… Which won, and why…"},
     {t:"Interview someone about a rite of passage (optional).", how:["You can come back to finish this later, after you have found someone to talk to.","Ask a friend or family member to talk about a transition they went through, such as starting work, marriage, migration, retirement or a religious ceremony.","Ask what they had to learn, who taught them and what surprised them. They can skip any question.","Classify what they describe: anticipatory socialization, resocialization or both."], write:"The transition… What they learned, and from whom… How I classified it…"}
   ], proof:"Your agents-of-socialization map with one clash, and, if you chose to, notes from one interview with your classification."},
   read:[
     {book:"soc", where:"Chapter 5 “Socialization”, Section 5.3 “Agents of Socialization” and Section 5.4 “Socialization Across the Life Course”"}
   ]
  },
  /* ===================== LESSON 11 · Groups and group size ===================== */
  {id:"e2u2-l5", title:"Groups and group size", minutes:85,
   hook:{q:"Four friends share a house. How many different pairs of people are there among them?", options:["4","6","8","12"], answer:1, reveal:"**6.** Call them A, B, C and D: AB, AC, AD, BC, BD and CD. Add one more person and there are 10 pairs. The number of relationships grows much faster than the group. This lesson looks at what a group is, the kinds of groups we belong to, and how size and leaders change what happens inside them."},
   goals:[
     "Tell a group from an aggregate and a category",
     "Classify groups as primary or secondary, and name in-groups, out-groups and reference groups",
     "Calculate the number of pairs in a group, and explain what changes from a dyad to a triad",
     "Match leadership styles to situations"
   ],
   learn:[
    {h:"What makes a group?", body:[
      {lead:"Twenty people waiting at a bus stop are not a group. Five people who meet every week to play music are."},
      "In sociology, a **group** is two or more people who interact regularly and share a sense of identity: they feel they belong together. Two other collections of people are not groups:",
      {list:[
        "An **[[aggregate]]** is people who are in the same place at the same time but don’t interact, such as a line at a bus stop.",
        "A **[[social-category|social category]]** is people who share a trait, such as everyone born in 2005, but have no ties to each other."
      ]},
      "Aggregates and categories can become groups. If the bus breaks down and the passengers start helping each other, they begin to interact and to feel like “us”."
    ]},
    {h:"Primary and secondary groups", body:[
      "Charles Horton Cooley, whom you met in Lesson 9, named the **primary group** in 1909. Later sociologists set it against a second kind, the **secondary group**:",
      {table:[
        ["","Primary group","Secondary group"],
        ["Size and length","Small, long-lasting","Larger, often shorter"],
        ["Ties","Personal and emotional","Impersonal, around a task"],
        ["Needs met","**Expressive**: love, support, belonging","**Instrumental**: getting a job done"],
        ["Examples","Family, close friends","A class, an office team, a committee"]
      ]},
      "Groups can shift from one kind to the other. Colleagues in a secondary group can become close friends, and a family business can mix both.",
      {h:"Your turn 1"},
      "In your notes app, list five groups you took part in this week. Label each one **primary** or **secondary**, and write one word for why. An example is on the next card."
    ]},
    {h:"In-groups, out-groups and reference groups", body:[
      "**Answer to Your turn 1 (an example).** Family: primary (love). Two school friends: primary (support). Evening language class: secondary (task). Work team: secondary (task). Neighborhood soccer team: secondary at first, becoming primary (friendship).",
      "William Graham Sumner, whom you met in Lesson 2, also described how groups see each other:",
      {list:[
        "An **[[in-group]]** is a group you belong to and feel loyal to: “us”.",
        "An **[[out-group]]** is a group you don’t belong to and may see as “them”, sometimes with rivalry or hostility."
      ]},
      "Favoring your in-group is very common. It can be harmless, like cheering for your town’s team. But it can also feed **[[prejudice]]**: negative attitudes toward a whole group of people. Unit 3 looks at prejudice in detail.",
      "A **[[reference-group|reference group]]** is a group you use as a standard to judge yourself, whether or not you belong to it. A trainee chef may judge her cooking against famous chefs she has never met. Reference groups can motivate people, and they can also make people feel they never measure up."
    ]},
    {h:"Group size: dyads, triads and beyond", body:[
      "The German sociologist Georg Simmel noticed that the size of a group changes what happens inside it:",
      {list:[
        "A **[[dyad]]** is a group of two. It can be very close, but it ends if either person leaves.",
        "A **[[triad]]** is a group of three. It is more stable: if two people argue, the third can **mediate** (help them reach agreement). But a triad also allows two people to team up against the third."
      ]},
      "As groups grow, the number of possible one-to-one relationships grows much faster. For a group of *n* people, the number of pairs is *n* × (*n* − 1) ÷ 2.",
      {ex:"A group of 4 people.\nEach person can pair with the 3 others: 4 × 3 = 12.\nBut that counts every pair twice (A with B, and B with A), so divide by 2: 12 ÷ 2 = 6 pairs.", label:"Worked example: counting pairs"},
      {fig:'<svg viewBox="0 0 340 352"><path class="d-soft" d="M52 82 L122 82" stroke-width="2" fill="none"/><circle class="d-rose" cx="52" cy="82" r="9" stroke-width="2"/><circle class="d-rose" cx="122" cy="82" r="9" stroke-width="2"/><path class="d-soft" d="M253 46 L213 116" stroke-width="2" fill="none"/><path class="d-soft" d="M253 46 L293 116" stroke-width="2" fill="none"/><path class="d-soft" d="M213 116 L293 116" stroke-width="2" fill="none"/><circle class="d-lup" cx="253" cy="46" r="9" stroke-width="2"/><circle class="d-lup" cx="213" cy="116" r="9" stroke-width="2"/><circle class="d-lup" cx="293" cy="116" r="9" stroke-width="2"/><path class="d-soft" d="M52 214 L122 214" stroke-width="2" fill="none"/><path class="d-soft" d="M52 214 L122 284" stroke-width="2" fill="none"/><path class="d-soft" d="M52 214 L52 284" stroke-width="2" fill="none"/><path class="d-soft" d="M122 214 L122 284" stroke-width="2" fill="none"/><path class="d-soft" d="M122 214 L52 284" stroke-width="2" fill="none"/><path class="d-soft" d="M122 284 L52 284" stroke-width="2" fill="none"/><circle class="d-sage" cx="52" cy="214" r="9" stroke-width="2"/><circle class="d-sage" cx="122" cy="214" r="9" stroke-width="2"/><circle class="d-sage" cx="122" cy="284" r="9" stroke-width="2"/><circle class="d-sage" cx="52" cy="284" r="9" stroke-width="2"/><path class="d-soft" d="M303 249 L278 292.3" stroke-width="2" fill="none"/><path class="d-soft" d="M303 249 L228 292.3" stroke-width="2" fill="none"/><path class="d-soft" d="M303 249 L203 249" stroke-width="2" fill="none"/><path class="d-soft" d="M303 249 L228 205.7" stroke-width="2" fill="none"/><path class="d-soft" d="M303 249 L278 205.7" stroke-width="2" fill="none"/><path class="d-soft" d="M278 292.3 L228 292.3" stroke-width="2" fill="none"/><path class="d-soft" d="M278 292.3 L203 249" stroke-width="2" fill="none"/><path class="d-soft" d="M278 292.3 L228 205.7" stroke-width="2" fill="none"/><path class="d-soft" d="M278 292.3 L278 205.7" stroke-width="2" fill="none"/><path class="d-soft" d="M228 292.3 L203 249" stroke-width="2" fill="none"/><path class="d-soft" d="M228 292.3 L228 205.7" stroke-width="2" fill="none"/><path class="d-soft" d="M228 292.3 L278 205.7" stroke-width="2" fill="none"/><path class="d-soft" d="M203 249 L228 205.7" stroke-width="2" fill="none"/><path class="d-soft" d="M203 249 L278 205.7" stroke-width="2" fill="none"/><path class="d-soft" d="M228 205.7 L278 205.7" stroke-width="2" fill="none"/><circle class="d-gold" cx="303" cy="249" r="9" stroke-width="2"/><circle class="d-gold" cx="278" cy="292.3" r="9" stroke-width="2"/><circle class="d-gold" cx="228" cy="292.3" r="9" stroke-width="2"/><circle class="d-gold" cx="203" cy="249" r="9" stroke-width="2"/><circle class="d-gold" cx="228" cy="205.7" r="9" stroke-width="2"/><circle class="d-gold" cx="278" cy="205.7" r="9" stroke-width="2"/><text class="s" x="87" y="24" text-anchor="middle">dyad</text><text class="s" x="253" y="24" text-anchor="middle">triad</text><text x="87" y="150" text-anchor="middle">2 people</text><text class="s" x="87" y="169" text-anchor="middle">1 link</text><text x="253" y="150" text-anchor="middle">3 people</text><text class="s" x="253" y="169" text-anchor="middle">3 links</text><text x="87" y="324" text-anchor="middle">4 people</text><text class="s" x="87" y="343" text-anchor="middle">6 links</text><text x="253" y="324" text-anchor="middle">6 people</text><text class="s" x="253" y="343" text-anchor="middle">15 links</text></svg>', alt:"Four small networks in a two-by-two grid: 2 people with 1 link (dyad), 3 people with 3 links (triad), 4 people with 6 links, and 6 people with 15 links.", cap:"Possible one-to-one links grow much faster than group size. This is why large groups need structure."},
      "Once a group is too big for everyone to share one conversation, it usually needs structure: a leader, roles and rules.",
      {h:"Your turn 2"},
      "Use the formula. How many pairs are there in a group of **5**? And in a group of **10**? The answers are on the next card.",
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=5*(5-1)/2` and tap **Enter**. Expected: **10**. In A2 type `=10*(10-1)/2`. Expected: **45**. Always start with `=`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Your turn 2: count the pairs (practice sheet)"}
    ]},
    {h:"Leaders and leadership styles", body:[
      "**Answer to Your turn 2.** For 5 people: 5 × 4 ÷ 2 = **10 pairs**. For 10 people: 10 × 9 ÷ 2 = **45 pairs**. Doubling the group more than quadrupled the pairs.",
      "Groups have two kinds of leader. An **instrumental** leader focuses on getting the task done. An **expressive** leader focuses on keeping the group happy and united. One person may do both.",
      "The psychologist Kurt Lewin and his colleagues studied three **[[leadership-style|leadership styles]]** in the late 1930s:",
      {table:[
        ["Style","What the leader does","Strengths and risks"],
        ["Democratic","Involves members in decisions","Members feel committed, but decisions take longer"],
        ["Laissez-faire","Stays hands-off and lets members decide","Suits skilled, motivated groups; others may drift"],
        ["Authoritarian","Gives orders and decides alone","Fast in emergencies, but people may feel left out"]
      ]},
      "No style is always best. It depends on the task, the time and the people.",
      {h:"Your turn 3"},
      "Compare two leaders. In your notes, name each one’s style and say where it would work well. The answers are on the next card.",
      {list:[
        "**Leader A** runs a team of experienced designers. She sets the deadline, then leaves them to plan the work themselves.",
        "**Leader B** runs a community garden. Every month he holds a meeting where members vote on what to plant."
      ]}
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3.** Leader A is **laissez-faire**: it works well because the designers are skilled and motivated. Leader B is **democratic**: it suits a volunteer group, where members stay involved because they have a say, and there is time to discuss.",
      {list:[
        "**“Any crowd is a group.”** A group needs regular interaction and a shared sense of identity.",
        "**“Primary means first or most important.”** Primary groups are the close, personal ones. Secondary groups can matter a lot too.",
        "**“A bigger group is just a smaller one with more people.”** Size changes how a group works: more pairs, more need for structure, more chance of sub-groups.",
        "**“Strong leaders always give orders.”** The best style depends on the situation."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l5-x10", after:0, type:"sort", q:"Group, aggregate or social category?", buckets:["Group","Aggregate","Social category"], items:[
      {t:"A book club that meets every month", b:0, why:"Members interact regularly and feel they belong: a group."},
      {t:"Shoppers waiting at the same checkout", b:1, why:"Same place, same time, but no real interaction: an aggregate."},
      {t:"All left-handed people in a country", b:2, why:"They share a trait but have no ties: a social category."},
      {t:"A family who eat dinner together every night", b:0, why:"Regular interaction and a shared identity: a group."},
      {t:"Passengers on one elevator ride", b:1, why:"Together briefly in one place, without interacting: an aggregate."},
      {t:"Everyone who turned 18 this year", b:2, why:"A shared trait (age), no interaction: a social category."}
    ]},
    {id:"e2u2-l5-x1", after:1, type:"sort", q:"Primary or secondary group? Think about whether the bond is emotional and personal or focused on a task.", buckets:["Primary group","Secondary group"], items:[
      {t:"Sione’s extended family, who gather every Sunday", b:0, why:"Long-term, emotional and personal: a primary group, serving expressive needs."},
      {t:"The 200 students in a first-year lecture course", b:1, why:"Large, impersonal and organized around a task (passing the course): a secondary group."},
      {t:"Three friends who have supported each other since elementary school", b:0, why:"Small, long-lasting and emotionally close: a primary group."},
      {t:"A neighborhood committee formed to get a road repaired", b:1, why:"Formed for a specific goal, with members relating through that task: a secondary group."},
      {t:"A company’s payroll department", b:1, why:"A work unit organized to complete tasks: a secondary group (though close friendships can form inside it)."},
      {t:"A couple who have lived together for twenty years", b:0, why:"An intimate, enduring relationship: a primary group (and a dyad)."}
    ]},
    {id:"e2u2-l5-x11", after:2, type:"mcq", q:"Tomás has just started running. He judges his times by comparing them with the members of a famous running club he has never joined. For Tomás, that club is…", options:[
      {t:"a reference group", ok:true, why:"Right. A reference group is one you use as a standard to judge yourself, whether or not you belong to it."},
      {t:"an in-group", why:"An in-group is one you belong to and feel loyal to. Tomás isn’t a member."},
      {t:"a primary group", why:"A primary group is small, close and personal. Tomás doesn’t even know the members."},
      {t:"an aggregate", why:"An aggregate is people in one place who don’t interact. The club is a group he compares himself with."}
    ]},
    {id:"e2u2-l5-x3", after:3, type:"number", q:"A project team grows to **6** people. How many different one-to-one relationships (pairs) are possible?", answer:15, tol:0, unit:"pairs", why:"Use n × (n − 1) ÷ 2. Each of the 6 people can pair with 5 others: 6 × 5 = 30. But that counts every pair twice (Amara–Kenji and Kenji–Amara), so divide by 2: **15 pairs**. That’s why a team of six needs more coordination than three pairs of two.", wrongs:[
      {v:30, tol:0, why:"You multiplied 6 × 5 but didn’t divide by 2. Each pair was counted twice, once from each person’s side."},
      {v:6, tol:0, why:"That’s the number of people, not the number of pairs. Each person is part of several pairs."},
      {v:36, tol:0, why:"6 × 6 pairs each person with themselves and counts every pair twice. Use n × (n − 1) ÷ 2."},
      {v:5, tol:0, why:"That’s how many pairs one person belongs to. The whole team has many more."}
    ], hint2:"Each person can pair with everyone except themselves, and each pair should only be counted once."},
    {id:"e2u2-l5-x7", after:4, type:"mcq", q:"A flood hits a town and volunteers must evacuate an elderly care home within 30 minutes. Which leadership style is most likely to work best for that task?", options:[
      {t:"Authoritarian: a clear leader gives quick, direct instructions", ok:true, why:"In an emergency with little time, quick top-down decisions usually work best. The same style might alienate people in a slower, everyday project."},
      {t:"Laissez-faire: everyone decides for themselves what to do", why:"Without coordination, volunteers may duplicate work or miss residents. Hands-off leadership suits skilled groups with time, not emergencies."},
      {t:"Democratic: hold a discussion and vote on the plan", why:"Involving everyone builds commitment but takes time the volunteers don’t have."},
      {t:"No leader is needed in an emergency", why:"Emergencies are exactly when coordination matters most. Groups without leadership tend to stall or split."}
    ]}
   ],
   apply:{intro:"Look at the groups in your own life. Keep notes general and don’t name or describe people who could be identified.", tasks:[
     {t:"Map your groups.", how:["List every group you have taken part in this week: family, friends, work, classes, teams, online communities.","Label each one as primary or secondary. Note whether its main function is expressive or instrumental.","Name one reference group you compare yourself with, and one out-group you notice yourself thinking of as “them”."], write:"My groups (primary or secondary, expressive or instrumental)… One reference group… One out-group…"}
   ], proof:"A list of your groups, each labeled primary or secondary, with one reference group and one out-group."},
   read:[
     {book:"soc", where:"Chapter 6 “Groups and Organizations”, Section 6.1 “Types of Groups” and Section 6.2 “Group Size and Structure” (size and leadership)"}
   ]
  },
  /* ===================== LESSON 12 · Conformity, obedience and groupthink ===================== */
  {id:"e2u2-l12", title:"Conformity, obedience and groupthink", minutes:85,
   hook:{q:"In Stanley Milgram’s best-known study in the early 1960s, people were told to give what they believed were stronger and stronger electric shocks to another person. About what share went all the way to the highest level?", options:["About 1 in 100","About 1 in 10","About 2 in 3","Everyone"], answer:2, reveal:"**About two-thirds.** No shocks were real: the “learner” was an actor. But the people taking part didn’t know that, and many were very distressed. The study changed how researchers think about obedience, and about research ethics. This lesson looks at how groups and authorities push people to go along, and what helps people speak up."},
   goals:[
     "Describe Asch’s conformity study, and what reduced conformity",
     "Tell conformity from obedience, and describe Milgram’s findings and the ethical debate",
     "Recognize the warning signs of groupthink and suggest remedies"
   ],
   learn:[
    {h:"Conformity: going along with the group", body:[
      {lead:"Most of us change what we say or do to fit in, at least sometimes. How strong is that pull?"},
      "**[[conformity|Conformity]]** is the extent to which people go along with the norms and expectations of a group. In the 1950s the psychologist Solomon Asch tested it with a simple task.",
      {fig:'<svg viewBox="0 0 340 210"><rect class="d-panel" x="6" y="8" width="120" height="170" rx="10" stroke-width="2"/><path class="d-ink" d="M66 40 L66 150" stroke-width="5" fill="none"/><text class="s" x="66" y="198" text-anchor="middle">target line</text><rect class="d-panel" x="146" y="8" width="188" height="170" rx="10" stroke-width="2"/><path class="d-ink" d="M190 70 L190 150" stroke-width="5" fill="none"/><path class="d-ink" d="M240 40 L240 150" stroke-width="5" fill="none"/><path class="d-ink" d="M290 95 L290 150" stroke-width="5" fill="none"/><text x="190" y="170" text-anchor="middle">A</text><text x="240" y="170" text-anchor="middle">B</text><text x="290" y="170" text-anchor="middle">C</text><text class="s" x="240" y="198" text-anchor="middle">which one matches?</text></svg>', alt:"Two cards. The left card shows one target line. The right card shows three lines labeled A, B and C; line B is the same length as the target line, A is shorter and C is much shorter.", cap:"An Asch-style task: which line matches the target? The answer (B) is obvious when people are alone."},
      "Each participant sat with a group of others who seemed to be fellow volunteers. In fact, they were actors who worked with Asch. On some rounds, all the actors gave the same clearly wrong answer, out loud, before the real participant answered.",
      "As the OpenStax textbook reports it, **37 of 50** participants gave an obviously wrong answer at least once to match the group. But most of the answers people gave were still correct. And two changes made conformity fall sharply:",
      {list:[
        "**One ally:** when just one other person gave the right answer, most people felt free to give it too.",
        "**Private answers:** when people wrote their answers instead of saying them aloud, conformity dropped."
      ]},
      "So much of the conformity came from social pressure, not from people really believing the wrong answer. Later studies in many countries found conformity in this task in many places, at different levels. A 1996 review by Rod Bond and Peter Smith found it tended to be higher in societies that value the group over the individual.",
      {h:"Your turn 1"},
      "A class runs a harmless version of the line task with 20 volunteers. 7 of them give at least one wrong answer to match the group. What percentage is that? How does it compare with Asch’s 37 of 50? The answer is on the next card.",
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=7/20*100` and tap **Enter**. Expected: **35**. In A2 type `=37/50*100`. Expected: **74**. Always start with `=`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Your turn 1: two percentages to compare (practice sheet)"}
    ]},
    {h:"Obedience: following orders", body:[
      "**Answer to Your turn 1.** 7 ÷ 20 × 100 = **35%**. Asch’s figure is 37 ÷ 50 × 100 = 74%, so this class conformed much less. A class of 20 friends is very different from a room of strangers, so a small, informal test like this can’t tell you much on its own.",
      "**[[obedience|Obedience]]** is doing what a person in authority tells you to do. It differs from conformity: conformity is going along with **equals** in a group; obedience is following **orders** from above.",
      "In Stanley Milgram’s studies at Yale University in the early 1960s, participants were told they were helping with a study of learning. An experimenter in a lab coat told them to give electric shocks to a “learner” each time he made a mistake, rising to 450 volts. The learner was an actor and no shocks were real, but participants didn’t know that. In the best-known version, about two-thirds went all the way to 450 volts.",
      "Obedience changed with the situation. In versions where the learner sat in the same room, or the experimenter gave orders by phone, fewer people obeyed to the end.",
      {h:"The ethical debate"},
      "Participants were deceived, and many were very stressed. In 1964 the psychologist Diana Baumrind argued that the harm was not justified. Milgram replied that participants were told the truth afterward, and that in his follow-up survey most said they were glad they had taken part. The debate helped shape today’s rules on **[[informed-consent|informed consent]]** (agreeing to take part after being told what will happen) and ethics review. In 2009, Jerry Burger ran a careful partial repeat that stopped at 150 volts, with strict safeguards. About 70% were still ready to go on.",
      {h:"Your turn 2"},
      "In your notes, write 3 sentences that present **both sides** of the Milgram ethics debate fairly. Use one sentence for Baumrind’s view, one for Milgram’s reply, and one for what changed afterward. A model answer is on the next card."
    ]},
    {h:"Groupthink", body:[
      "**Answer to Your turn 2 (a model).** “Diana Baumrind argued that deceiving participants and causing them serious stress could not be justified by what the study found. Milgram replied that participants were told the truth afterward and that most said they were glad to have taken part. The debate helped bring in today’s rules on informed consent and ethics review, so later studies such as Burger’s used strict safeguards.”",
      "In 1972 the psychologist Irving Janis described **[[groupthink]]**: poor decisions made by close groups when the wish to agree becomes stronger than careful judgment. He named warning signs:",
      {list:[
        "**A feeling that the group can’t fail.**",
        "**Self-censorship:** members keep their doubts to themselves.",
        "**Pressure on people who disagree,** for example calling them disloyal.",
        "**Simple, negative views of outsiders,** such as rivals being “too stupid to react”.",
        "**False agreement:** silence is taken to mean everyone agrees."
      ]},
      "Janis also suggested remedies: invite outside advisers, ask one member to argue the other side on purpose, and have leaders give their own view **last**, after others have spoken.",
      {h:"Your turn 3"},
      "A five-person committee must choose a new supplier. The chair always opens with her own choice, and nobody has ever disagreed with her. In your notes, list **three changes** to how the meeting runs that could reduce groupthink. A model answer is on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3 (a model).** (1) Members write their own choice privately before the meeting, and the chair reads them out first. (2) The chair speaks last. (3) One member is asked, in turn each meeting, to argue against the favorite option. Inviting an outside expert would also help.",
      {list:[
        "**“Conformity is always bad.”** Following shared norms helps people coordinate, from driving on one side of the road to waiting in line. The problem is conformity that overrides good judgment.",
        "**“Asch showed that people always conform.”** Most answers were correct, and one ally or private answers cut conformity sharply.",
        "**“People who obeyed Milgram were cruel.”** The studies suggest that the situation, such as an authority taking responsibility, explains a lot about why ordinary people obeyed.",
        "**“Groupthink means any group decision.”** It means a close group that stops testing its ideas because agreement feels more important."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l5-x4", after:0, type:"number", q:"In the Asch study as OpenStax reports it, **37** of **50** participants gave a clearly wrong answer at least once to match the group. What percentage is that?", answer:74, tol:0.5, unit:"%", why:"37 ÷ 50 = 0.74, and 0.74 × 100 = **74%**, about three-quarters. Remember what this measures: people who conformed *at least once*. Most individual answers were still correct.", wrongs:[
      {v:26, tol:0.5, why:"That’s the percentage who never conformed: 13 of 50. The question asks about the 37 who did at least once."},
      {v:37, tol:0.5, why:"37 is the number of people, not a percentage. Divide by 50, then multiply by 100."},
      {v:135, tol:1, why:"You divided 50 by 37. Put the part (37) on top and the whole (50) on the bottom."},
      {v:0.74, tol:0.005, why:"That’s the proportion. Multiply by 100 to turn it into a percentage."}
    ], hint2:"Percentage = part ÷ whole × 100."},
    {id:"e2u2-l5-x9", after:0, type:"explain", q:"In Asch’s line studies, conformity fell sharply when just one other person gave the right answer, or when answers were written privately. Explain what this suggests about why people conform, and apply it to a work meeting where everyone seems to agree with a weak plan.", size:"3–4 sentences", model:"Asch’s results suggest that much conformity comes from group pressure. It does not come from people believing the wrong answer. In his study, 37 of 50 participants gave an obviously wrong answer at least once to match the group. When one ally broke the agreement, or answers were private, the pressure dropped and so did conformity. In a meeting, a doubtful colleague may stay quiet because everyone else seems to agree. Two things could let real doubts come out: collecting written views privately first, or asking one person to argue the other side.", points:["Says conformity often comes from group pressure rather than real belief", "Explains why one ally or private answers reduce conformity", "Applies the idea to the meeting", "Suggests a change, such as private written views or a dissenting voice"]},
    {id:"e2u2-l12-x1", after:1, type:"sort", q:"Conformity or obedience? Ask whether the pressure comes from equals in a group or from a person in authority.", buckets:["Conformity (equals)","Obedience (authority)"], items:[
      {t:"Ana starts wearing the same style of shoes as everyone in her class.", b:0, why:"No one ordered her; she is matching her peers: conformity."},
      {t:"A soldier follows an officer’s command to march at dawn.", b:1, why:"Following an order from someone in authority: obedience."},
      {t:"Kenji laughs at a joke he didn’t find funny because his friends all laughed.", b:0, why:"Going along with equals in a group: conformity."},
      {t:"A nurse gives a dose because the doctor in charge tells her to.", b:1, why:"Acting on an instruction from a person in authority: obedience."}
    ]},
    {id:"e2u2-l5-x8", after:1, type:"mcq", q:"Why are Milgram’s obedience studies a turning point in research ethics?", options:[
      {t:"Participants were deceived, and many suffered real distress.", ok:true, why:"Right. This fueled debate that helped shape today’s rules on informed consent and ethics review. The studies remain famous both for their findings and for the ethical questions they raised, which is why later replications such as Burger’s added strict safeguards."},
      {t:"The learners received real, dangerous electric shocks during the study.", why:"No shocks were given. The learner was an actor. The ethical problem was deception and the stress on the real participants."},
      {t:"Milgram published his results without analyzing them.", why:"His results were analyzed and published. The controversy was about how he treated people in the study, not about missing analysis."},
      {t:"The studies showed that nobody obeys authority.", why:"The opposite: in his best-known version about two-thirds of participants obeyed to the end. And that finding isn’t the ethics issue."}
    ]},
    {id:"e2u2-l5-x6", after:2, type:"spot", q:"Read these notes from a planning meeting. Tap each sign of **groupthink**.", ask:"is a sign of groupthink", parts:[
      {t:"The team leader opens by saying she is “certain this launch can’t fail”.", flag:true, why:"A feeling that the group can’t fail is a classic warning sign, especially when the leader says it first. It discourages doubt."},
      " ",
      {t:"Members review last year’s sales figures together.", flag:false, why:"Looking at evidence together is good practice, not a symptom."},
      " ",
      {t:"Ana has doubts about the budget but keeps quiet so she won’t seem negative.", flag:true, why:"Self-censorship of doubts is a core sign of groupthink."},
      " ",
      {t:"When Kenji raises a risk, others say he’s “not a team player”.", flag:true, why:"Putting pressure on people who disagree is a warning sign of groupthink."},
      " ",
      {t:"The rival company is described as “too slow and stupid to react”.", flag:true, why:"Stereotyping outsiders as weak or foolish is one of Janis’s symptoms."},
      " ",
      {t:"The team agrees to ask an outside adviser to check the plan.", flag:false, why:"Bringing in outside views is one of Janis’s recommended remedies."}
    ], why:"Janis’s warning signs: a feeling the group can’t fail, keeping doubts quiet, pressure on people who disagree, simple views of outsiders, and false agreement."}
   ],
   apply:{intro:"Reflect on a time group pressure shaped a decision. Keep it general: no names.", tasks:[
     {t:"Recall a decision where you went along with a group.", how:["Think of a time you agreed with a group decision even though you had doubts.","Which pressures were at work: wanting to belong, a strong leader, everyone seeming to agree, time pressure?","Write what might have helped someone voice a doubt, such as an outside view, someone arguing the other side, or private voting."], write:"The situation (no names)… The pressures… What could have helped…"}
   ], proof:"A short reflection on one group decision: the pressures at work and one change that could have helped."},
   read:[
     {book:"soc", where:"Chapter 6 “Groups and Organizations”, Section 6.2 “Group Size and Structure” (conformity)"}
   ]
  },
  /* ===================== LESSON 13 · Formal organizations and bureaucracy ===================== */
  {id:"e2u2-l13", title:"Formal organizations and bureaucracy", minutes:90,
   hook:{q:"A volunteer group starts out with every member having an equal say. According to Robert Michels, what tends to happen as organizations like it grow large?", options:["Power spreads out more evenly","A small group ends up running it","It splits into smaller, equal groups","Members vote on more decisions"], answer:1, reveal:"**A small group ends up running it.** Michels called this the [[iron-rule-of-oligarchy|iron rule of oligarchy]] (1911). This lesson moves from groups to large organizations: why people join them, how bureaucracies work, and what happens when the logic of a fast-food kitchen spreads to the rest of life."},
   goals:[
     "Classify organizations as normative, coercive or utilitarian",
     "Describe Weber’s rationalization and the features of an ideal-type bureaucracy",
     "Explain the iron rule of oligarchy",
     "Find Ritzer’s four principles of McDonaldization in a service, and calculate how a count can hide quality"
   ],
   learn:[
    {h:"Formal organizations: why people join", body:[
      {lead:"Schools, hospitals, companies, charities, prisons and armies are all large, planned groups with goals."},
      "A **[[formal-organization|formal organization]]** is a large secondary group organized on purpose to reach goals. The sociologist Amitai Etzioni (1961) sorted them into three types by why people are there:",
      {table:[
        ["Type","Why people are there","Examples"],
        ["Normative","They share the organization’s values; the rewards aren’t material","A community choir, a volunteer charity"],
        ["Coercive","They are forced to be there","A prison, compulsory military service"],
        ["Utilitarian","They get a material reward, such as pay or a qualification","A company, a university"]
      ]},
      "The same kind of organization can be different types for different people. An army is coercive for people called up by law, and closer to utilitarian for people who join for pay and training.",
      {h:"Your turn 1"},
      "In your notes app, list three organizations you belong to or know well. Label each as normative, coercive or utilitarian, with one reason. An example is on the next card."
    ]},
    {h:"Weber: rationalization and bureaucracy", body:[
      "**Answer to Your turn 1 (an example).** A neighborhood clean-up group: normative (people join because they care about the area). A supermarket chain where I work: utilitarian (I’m there for wages). A driving school: utilitarian (to get a license).",
      "The German sociologist Max Weber argued that modern life is shaped by **[[rationalization]]**: organizing life around efficiency, rules and calculation, instead of tradition or emotion. Its clearest form is the **[[bureaucracy|bureaucracy]]**.",
      "Weber described bureaucracy as an **[[ideal-type|ideal type]]**. An ideal type isn’t the “best” kind. It is a simplified model that lists the main features, so you can compare real cases with it:",
      {list:[
        "**A hierarchy of authority:** each person reports to someone above them.",
        "**A clear division of labor:** each job is specialized.",
        "**Written rules:** procedures are set down and followed.",
        "**Impersonality:** people are treated by the rules, not by who they know.",
        "**Jobs based on qualifications:** people are hired and promoted for their skills."
      ]},
      {ex:"Mei applies for a passport. She fills in a standard form (written rules). A clerk checks it, and a supervisor signs off on unusual cases (hierarchy). Photo checks, payments and printing are each done by different staff (division of labor). Every applicant is treated the same way, whoever they are (impersonality).", label:"Worked example: a passport office as a bureaucracy"},
      "Bureaucracy can be fair and efficient. But Weber also worried that rationalization would trap people in an **iron cage** of rules, where nobody asks what the rules are for."
    ]},
    {h:"The iron rule of oligarchy", body:[
      "In 1911 the sociologist Robert Michels studied political parties and unions that said they were democratic. He found that, as they grew, a small group of leaders took control. He called this the **[[iron-rule-of-oligarchy|iron rule of oligarchy]]** (an oligarchy is rule by a few). Leaders gain skills, information and contacts that ordinary members lack, and they often use these to stay in charge.",
      "Not everyone agrees the rule is “iron”. Some organizations keep power spread out by rotating leaders, limiting terms in office, or letting members vote directly on big decisions.",
      {h:"Your turn 2"},
      "A neighborhood sports club starts with 15 members who decide everything together. Ten years later it has 900 members. A board of 5 people runs it, and the same people have been on the board for eight years. In your notes, write 2 to 3 sentences explaining this with Michels’s idea, and suggest one way the club could spread power out. The answer is on the next card."
    ]},
    {h:"McDonaldization", body:[
      "**Answer to Your turn 2 (a model).** As the club grew, it became too big for everyone to decide together, so a small board took over. The board members gained knowledge and contacts that other members don’t have, which helps them stay in power: Michels’s iron rule of oligarchy. The club could set term limits for board members, or let all members vote on big decisions.",
      "In 1993 the sociologist George Ritzer argued that the principles of the fast-food restaurant are spreading to more and more of society. He called this **[[mcdonaldization|McDonaldization]]**, and saw it as a modern form of Weber’s rationalization. It has four principles:",
      {fig:'<svg viewBox="0 0 340 222"><rect class="d-sage" x="6" y="6" width="160" height="100" rx="10" stroke-width="2"/><text x="86" y="46" text-anchor="middle">Efficiency</text><text class="s" x="86" y="70" text-anchor="middle">the fastest route</text><rect class="d-lup" x="174" y="6" width="160" height="100" rx="10" stroke-width="2"/><text x="254" y="46" text-anchor="middle">Calculability</text><text class="s" x="254" y="70" text-anchor="middle">count, don’t judge</text><rect class="d-gold" x="6" y="116" width="160" height="100" rx="10" stroke-width="2"/><text x="86" y="156" text-anchor="middle">Predictability</text><text class="s" x="86" y="180" text-anchor="middle">same everywhere</text><rect class="d-rose" x="174" y="116" width="160" height="100" rx="10" stroke-width="2"/><text x="254" y="156" text-anchor="middle">Control</text><text class="s" x="254" y="180" text-anchor="middle">rules and machines</text></svg>', alt:"Four boxes: efficiency (the fastest route), calculability (count, don’t judge), predictability (same everywhere) and control (rules and machines).", cap:"Ritzer’s four principles of McDonaldization."},
      {list:[
        "**Efficiency:** the fastest way from need to result, such as self-checkout.",
        "**Calculability:** judging by numbers rather than quality, such as counting how many customers are served per hour.",
        "**Predictability:** the same product and experience everywhere.",
        "**Control:** rules and machines replace human judgment, such as an app that tells delivery riders their route and deadline."
      ]},
      "Ritzer warned of the **irrationality of rationality**: efficient systems can become frustrating, dehumanizing, or even inefficient, like a phone menu that never lets you reach a person. Critics reply that many people like predictability and speed, and that global chains adapt to local cultures (glocalization, Lesson 5).",
      {h:"Your turn 3"},
      "A call center judges staff by **calls handled per hour**. In one 8-hour shift:",
      {table:[
        ["","Calls handled","Problems solved on the first call"],
        ["Ana","96","48"],
        ["Kenji","60","57"]
      ]},
      {ol:[
        "Work out each person’s calls per hour.",
        "Work out each person’s percentage of calls solved on the first call.",
        "Which principle of McDonaldization does “calls per hour” show, and what does it hide?"
      ]},
      "Use a calculator, or the practice sheet. On the sheet, tap **Clear the sheet** first, then tap it again to confirm. Tap A1, type `=96/8` and tap **Enter**. Expected: **12**. In A2 type `=60/8`. Expected: **7.5**. In A3 type `=48/96*100`. Expected: **50**. In A4 type `=57/60*100`. Expected: **95**. Always start with `=`. Tap **Back to the lesson** to return.",
      {lab:"practice", t:"Your turn 3: a rate and a percentage for two people (practice sheet)"},
      "The answers are on the next card."
    ]},
    {h:"Common mistakes", body:[
      "**Answer to Your turn 3.** (1) Ana: 96 ÷ 8 = **12 calls per hour**. Kenji: 60 ÷ 8 = **7.5 calls per hour**. (2) Ana: 48 ÷ 96 × 100 = **50%**. Kenji: 57 ÷ 60 × 100 = **95%**. (3) Calculability. Counting calls makes Ana look better, but Kenji solves almost every problem the first time. Many of Ana’s customers probably have to call back, which costs everyone more time.",
      {list:[
        "**“Bureaucracy just means slow paperwork.”** In sociology it means a type of organization with hierarchy, specialized jobs, written rules and impersonal treatment. It can be fast and fair, or slow and rigid.",
        "**“An ideal type is the ideal, best version.”** It is a simplified model for comparing real cases.",
        "**“McDonaldization is only about restaurants.”** Ritzer applied it to universities, hospitals, stores and apps.",
        "**“Michels proved democracy in organizations is impossible.”** He described a strong tendency. Term limits and member votes can push against it."
      ]}
    ]}
   ],
   try:[
    {id:"e2u2-l5-x2", after:0, type:"sort", q:"Classify each organization using Etzioni’s three types.", buckets:["Normative (voluntary)","Coercive","Utilitarian"], items:[
      {t:"A community choir", b:0, why:"People join because they love singing together; the rewards are non-material: normative."},
      {t:"A prison", b:1, why:"Prisoners are forced to be there: coercive."},
      {t:"A factory where people work for wages", b:2, why:"People join for a material reward, their pay: utilitarian."},
      {t:"An animal rescue charity run by volunteers", b:0, why:"Joined out of shared values with no pay: normative."},
      {t:"A university that students attend to earn a degree", b:2, why:"Students join to gain a qualification that brings material benefits: utilitarian."},
      {t:"A military unit in a country with compulsory national service", b:1, why:"People called up by law must serve: coercive. (Where service is voluntary and paid, the military is closer to utilitarian.)"}
    ]},
    {id:"e2u2-l13-x1", after:1, type:"mcq", q:"In a hospital, nurses report to a ward manager, who reports to a director. Each staff member has a specialized job, and every procedure follows a written protocol. Which idea do these features match?", options:[
      {t:"Weber’s ideal-type bureaucracy", ok:true, why:"Right. A hierarchy of authority, a division of labor and written rules are features of Weber’s ideal-type bureaucracy."},
      {t:"A primary group", why:"A primary group is small, close and personal. A hospital is a large formal organization."},
      {t:"Durkheim’s mechanical solidarity", why:"Mechanical solidarity is unity through likeness. Hospital staff do very different, specialized jobs."},
      {t:"A counterculture", why:"A counterculture rejects mainstream norms. A hospital follows formal rules and mainstream goals."}
    ]},
    {id:"e2u2-l3-x3", after:1, type:"match", q:"Match each thinker or pair of thinkers to their idea.", pairs:[
      ["Émile Durkheim","Organic solidarity: modern societies hold together through interdependence","Durkheim contrasted mechanical solidarity (likeness) with organic solidarity (interdependence) in 1893."],
      ["Karl Marx","Alienation: workers are cut off from their product, their work and each other","Alienation is Marx’s account of what capitalist work does to people."],
      ["Max Weber","Rationalization: life organized by efficiency, rules and calculation","Weber described rationalization and warned of an “iron cage” of rules."],
      ["W. I. Thomas and Dorothy Swaine Thomas","Situations defined as real are real in their consequences","This is the Thomas theorem (1928)."],
      ["Peter Berger and Thomas Luckmann","Society is created and kept going by people’s shared habits and agreements","Their 1966 book is *The Social Construction of Reality*."],
      ["Erving Goffman","Social life as a performance with front and back stages","Goffman’s dramaturgy appears in *The Presentation of Self in Everyday Life*."]
    ]},
    {id:"e2u2-l13-x2", after:2, type:"mcq", q:"A national union was founded so that workers could run it together. Fifty years later, the same few officials have led it for decades, and most members never vote. Which idea describes this best?", options:[
      {t:"Michels’s iron rule of oligarchy", ok:true, why:"Right. As organizations grow, a small group of leaders tends to take control and stay there."},
      {t:"Groupthink", why:"Groupthink is about poor decisions in a close group that values agreement. This case is about who holds power over time."},
      {t:"Laissez-faire leadership", why:"A laissez-faire leader stays hands-off. These officials have kept control for decades."},
      {t:"Predictability", why:"Predictability is one of Ritzer’s principles: the same experience everywhere. It doesn’t explain a few leaders holding power."}
    ]},
    {id:"e2u2-l5-x5", after:3, type:"match", q:"Match each example to the principle of McDonaldization it shows best.", pairs:[
      ["A clinic’s booking app lets patients skip phone calls and book in under a minute.","Efficiency","The fastest route from need to result is efficiency."],
      ["Lecturers are evaluated mainly on how many papers they publish per year.","Calculability","Judging by quantity rather than quality is calculability."],
      ["A hotel chain makes every room identical, from Nairobi to Nagoya.","Predictability","The same experience everywhere is predictability."],
      ["A delivery app tracks the routes of riders by GPS and sets their deadlines on its own.","Control","Replacing human judgment with rules and technology is control."]
    ]},
    {id:"e2u2-l13-x3", after:3, type:"number", q:"A help desk worker answers **72** questions in a **6**-hour shift. The manager counts only questions per hour. How many is that?", answer:12, tol:0, unit:"questions per hour", why:"72 ÷ 6 = **12 questions per hour**. A rate like this is calculability: it measures how many, not how well. A worker with a lower rate who solves more problems may give better service.", wrongs:[
      {v:432, tol:0, why:"You multiplied 72 by 6. Divide the questions by the hours instead."},
      {v:0.083, tol:0.002, why:"You divided 6 by 72. Put the questions (72) on top and the hours (6) underneath."},
      {v:72, tol:0, why:"72 is the total for the shift. Divide by 6 hours to get the rate per hour."}
    ], hint2:"Rate per hour = total ÷ number of hours."}
   ],
   apply:{intro:"Look at one service you use and see how it is organized.", tasks:[
     {t:"Spot McDonaldization in one everyday service.", how:["Pick a service you use: a supermarket, a bank app, a fast-food outlet, an online course, a government website.","Find one example each of efficiency, calculability, predictability and control.","Note one moment of the “irrationality of rationality”: when the system was frustrating or dehumanizing."], write:"The service… Efficiency… Calculability… Predictability… Control… One irrational moment…"}
   ], proof:"Notes on one service with an example of each of Ritzer’s four principles, and one moment when the system worked against people."},
   read:[
     {book:"soc", where:"Chapter 6 “Groups and Organizations”, Section 6.3 “Formal Organizations”"}
   ]
  }
  ],
  checkpoint:["e2u2-q04","e2u2-q02","e2u2-q06","e2u2-q16","e2u2-q12","e2u2-q20","e2u2-q27","e2u2-q23","e2u2-q31","e2u2-q35","e2u2-q39","e2u2-q43"],
  cpBank:[
   {id:"e2u2-cp01", lesson:"e2u2-l1", level:1, q:"In a city survey, most residents say recycling is “very important”. Yet most household garbage in the city goes unsorted. Which idea describes this gap?", options:[
     {t:"Cultural lag", why:"Cultural lag is the delay between new material culture (a new technology) and the norms that govern it. Here the gap is between stated values and actual behavior."},
     {t:"Xenocentrism", why:"Xenocentrism is the belief that another culture is better than your own. Nothing here compares cultures."},
     {t:"Ideal culture versus real culture", ok:true, why:"Yes. Ideal culture is what a society says it values (recycling); real culture is what people actually do (not sorting garbage)."},
     {t:"A counterculture", why:"A counterculture rejects major values of the wider society. These residents claim to share the value; they just don’t act on it."}]},
   {id:"e2u2-cp02", lesson:"e2u2-l3", level:1, q:"Families grow yams and taro in small garden plots cleared with hand tools. When the soil wears out, they clear a new plot nearby. In Lenski’s scheme, which type of society is this?", options:[
     {t:"Agricultural", why:"Agricultural societies use plows and produce large surpluses that support cities and classes. Small hand-tool gardens are a different type."},
     {t:"Horticultural", ok:true, why:"Right. Growing crops in garden plots with hand tools, without plows, defines a horticultural society."},
     {t:"Pastoral", why:"Pastoral societies live mainly by herding animals. These families grow crops."},
     {t:"Hunter-gatherer", why:"Hunter-gatherers rely on wild plants and animals. Planting and tending gardens is farming of a simple kind: horticulture."}]},
   {id:"e2u2-cp03", lesson:"e2u2-l5", level:1, q:"Which term best describes “everyone in a country who was born on February 29”?", options:[
     {t:"An aggregate", why:"An aggregate is people in the same place at the same time who don’t interact, like a line at a bus stop. These people are scattered across the country."},
     {t:"A primary group", why:"A primary group is small, lasting and personal, like a family. These people don’t even know each other."},
     {t:"A secondary group", why:"A secondary group still interacts regularly around a task, like a class. These people never meet as a group."},
     {t:"A category", ok:true, why:"Correct. A category shares a trait (a birthday) but has no interaction or ties."}]},
   {id:"e2u2-cp04", lesson:"e2u2-l6", level:2, q:"In a village, a man who refuses to attend his own father’s funeral is shunned by neighbors for months. No law requires anyone to attend. What kind of norm did he break?", options:[
     {t:"One of the mores", ok:true, why:"Yes. The strong moral outrage shows this norm carries moral weight, like respect for the dead. It is enforced informally, by shunning, not by the state."},
     {t:"A folkway", why:"Breaking a folkway, like a greeting custom, is merely awkward. Months of shunning show this norm carries real moral weight."},
     {t:"A law", why:"A law is a formal norm enforced by the state. The question says no law requires attending."},
     {t:"A formal norm", why:"Formal norms are written down and officially enforced. This one is unwritten and enforced by neighbors."}]},
   {id:"e2u2-cp05", lesson:"e2u2-l8", level:2, q:"When a phone payment app first launched, a few tech fans tried it. Years later most stores accepted it. Leon only started using it last month, after almost everyone around him had. In Rogers’s terms, Leon is…", options:[
     {t:"an innovator", why:"Innovators are the first few to try something new. Leon was one of the very last."},
     {t:"an early adopter", why:"Early adopters follow soon after the innovators, before the majority. Leon came after the majority."},
     {t:"a laggard", ok:true, why:"Right. Rogers called the last people to take up an innovation, after the majority, the laggards."},
     {t:"part of the majority", why:"The majority adopted the app years earlier, when most stores started to accept it. Leon came after them."}]},
   {id:"e2u2-cp06", lesson:"e2u2-l9", level:2, q:"A false rumor says a small, successful bakery is about to close. Regular customers stop placing large orders for events, so its income falls, and within months it does close. Which idea fits best?", options:[
     {t:"Role strain", why:"Role strain is tension within the demands of one status. This case is about a belief that changed many people’s actions."},
     {t:"A self-fulfilling prophecy", ok:true, why:"Yes. A false belief (the bakery will close) led people to act in ways that made it come true. This is Merton’s self-fulfilling prophecy."},
     {t:"Cultural lag", why:"Cultural lag is the delay between new technology and the norms that govern it. No new technology is involved here."},
     {t:"Anomie", why:"Anomie is normlessness when shared rules weaken. The customers followed a rumor; the norms of buying and selling did not collapse."}]},
   {id:"e2u2-cp07", lesson:"e2u2-l11", level:2, q:"In Oksana’s country, people may vote at 18, must stay in school until 16 and can drive at 17. Which agent of socialization sets these markers of growing up?", options:[
     {t:"Peer groups", why:"Friends shape style, slang and attitudes, but they don’t set legal ages for rights and duties."},
     {t:"Mass media", why:"Media spread images and ideas about growing up, but they don’t set legal ages."},
     {t:"The hidden curriculum", why:"The hidden curriculum is what schools teach without saying so, like punctuality. Legal ages are written rules set by the state."},
     {t:"Government", ok:true, why:"Correct. Government is an agent of socialization: it sets the ages at which people gain rights and duties, which mark stages of life."}]},
   {id:"e2u2-cp08", lesson:"e2u2-l13", level:2, q:"A coffee chain installs machines that pour exactly measured milk and time each drink. Baristas no longer use their own judgment. Which McDonaldization principle is this, and which wider idea of Weber’s does it extend?", options:[
     {t:"Predictability; organic solidarity", why:"Organic solidarity is Durkheim’s idea of interdependence, not Weber’s. And the key change here is machines replacing workers’ judgment."},
     {t:"Control; rationalization", ok:true, why:"Right. Rules and machines that replace human judgment are Ritzer’s control. McDonaldization extends Weber’s rationalization: life organized by efficiency, rules and calculation."},
     {t:"Calculability; anomie", why:"Calculability is quantity over quality. Anomie is Durkheim’s normlessness. Neither fits machines taking over decisions."},
     {t:"Efficiency; mechanical solidarity", why:"Mechanical solidarity is Durkheim’s idea of unity through likeness. The point here is machines controlling the work."}]},
   {id:"e2u2-cp09", lesson:"e2u2-l8", level:3, q:"A visitor in Mumbai says the local street food is “not real cooking” because it isn’t made the way it is at home. Nearby, a global burger chain sells a spiced paneer burger made for local tastes. Which pair of concepts fits?", options:[
     {t:"Culture shock; homogenization", why:"Homogenization would mean the same menu everywhere. The chain adapted its menu, which is the opposite."},
     {t:"Xenocentrism; diffusion", why:"Xenocentrism means thinking another culture is better than your own. The visitor thinks his own is better."},
     {t:"Cultural relativism; cultural lag", why:"Cultural relativism means understanding a practice in its own setting. The visitor does the opposite, and no technology is outpacing norms here."},
     {t:"Ethnocentrism; glocalization", ok:true, why:"Yes. Judging another culture’s food by your own standards is ethnocentrism. A global product adapted to local tastes is glocalization."}]},
   {id:"e2u2-cp10", lesson:"e2u2-l4", level:3, q:"A teacher wrongly decides that Tariq is a weak student and gives him fewer chances to answer. Tariq imagines the teacher sees him as slow, starts to see himself that way, stops trying, and his grades fall. Which pair of concepts explains this best?", options:[
     {t:"The looking-glass self and a self-fulfilling prophecy", ok:true, why:"Right. Tariq builds his self-image from the judgment he imagines (Cooley). And the teacher’s false belief brings about the very result it predicted (Merton)."},
     {t:"The hidden curriculum and Tariq’s ascribed status as a student", why:"The hidden curriculum teaches norms like punctuality, and an ascribed status is unchosen, like age. Neither explains how Tariq’s self-image and grades changed."},
     {t:"Mead’s play stage and role strain", why:"The play stage is a young child pretending to be one other person. Role strain is tension within one status. Neither fits."},
     {t:"Resocialization and organic solidarity", why:"Resocialization replaces old norms, as in a total institution. Organic solidarity is about people needing each other in modern society. Neither fits."}]},
   {id:"e2u2-cp11", lesson:"e2u2-l13", level:3, q:"Matteo chooses to join a monastery. He gives up his possessions, wears the same robe as everyone else and follows a strict daily schedule. In Etzioni’s terms, what type of organization has he joined, and what process is he going through?", options:[
     {t:"A coercive organization; resocialization", why:"Strict rules don’t make an organization coercive. Coercive means people are compelled to be there, as in a prison. Matteo chose to join."},
     {t:"A normative organization; anticipatory socialization", why:"Anticipatory socialization prepares you for a role you don’t hold yet. Matteo is already living the new life and his old habits are being replaced."},
     {t:"A normative organization; resocialization", ok:true, why:"Correct. He joined for shared values, with non-material rewards (normative). Giving up old ways for new norms in an all-encompassing setting is resocialization."},
     {t:"A utilitarian organization; resocialization", why:"People join utilitarian organizations for material rewards, like wages. Matteo has given up his things."}]},
   {id:"e2u2-cp12", lesson:"e2u2-l12", level:3, q:"On a five-person hiring panel, the chair always gives her opinion first, and the others nearly always agree. Which change would most likely reduce conformity, based on what the unit taught?", options:[
     {t:"Add three more members to the panel so that its decisions have a stronger majority", why:"A larger majority doesn’t encourage independent views. Asch found conformity fell when people had an ally or answered privately."},
     {t:"Have members write scores privately first, and let the chair speak last", ok:true, why:"Yes. In Asch’s studies private written answers cut conformity sharply, and a leader giving her view last is a remedy for groupthink."},
     {t:"Ask the chair to explain her opinion in more detail first", why:"This strengthens the authority’s influence. Groupthink remedies include leaders giving their view last, not first."},
     {t:"Switch to an authoritarian leadership style to save time", why:"Authoritarian leaders give orders. That suits emergencies but would make members even less likely to speak up."}]}
  ],
  codex:[
   {id:"culture", title:"Culture", aka:["material culture","nonmaterial culture","cultural universals"], tags:["sociology","culture"],
    summary:"The learned, shared way of life of a group: its objects, values, beliefs, norms, symbols and language.",
    levels:{
     starter:[
      "Culture is everything a group of people learns and shares about how to live: what to eat and how, how to greet each other, what to believe, what to celebrate, what counts as polite or rude. Almost none of it is inborn. A baby born anywhere could grow up fluent in any culture.",
      "Culture has two sides. **Material culture** is the physical stuff people make and use: tools, clothes, buildings, phones. **Nonmaterial culture** is the ideas attached to them: values, beliefs, rules and meanings. A wedding ring is material; what it means is nonmaterial.",
      "A [[society]] is the people; culture is their way of life. Most people belong to several cultures at once, such as a national culture, a regional one, a religious one and a work culture.",
      {key:"You rarely notice your own culture until you meet a different one. That moment of surprise is where sociology starts."}
     ],
     builder:[
      "Sociologists break culture into elements that can be studied separately:",
      {table:[
        ["Element","What it is","Example"],
        ["Values","Standards of what is good or important","Hospitality, individual freedom, harmony"],
        ["Beliefs","Things held to be true","Education leads to a better life"],
        ["Norms","Expected behavior","Wait in line for the bus; don’t interrupt elders"],
        ["Symbols","Things that stand for something by agreement","A flag, a gesture, a traffic light"],
        ["Language","A system of symbols for communication","Spoken, written and signed languages"]
      ]},
      "The anthropologist George Murdock (1945) identified **cultural universals**, features found in every known society, such as language, personal names, jokes, family arrangements and funeral rites. The categories are universal, but their content varies widely.",
      "Sociologists also contrast **ideal culture** (what a society says it values) with **real culture** (what people actually do). Gaps between them, such as a stated value of equality alongside persistent inequality, are a rich topic for research.",
      "See {{norms}}, {{values-beliefs}} and {{symbols-language}} for each element in depth.",
      "Four features describe culture well. It is **learned** (through {{socialization}}, not inherited), **shared** (by a group, though never perfectly evenly), **symbolic** (it works through meanings people attach to things) and **changing** (it is always being borrowed, adapted and contested). These features explain why two neighbors can have quite different habits: they learned in different families, generations, religions or communities.",
      {ex:"Every society marks death: that is a cultural universal. But a Ghanaian funeral may feature a custom-built coffin shaped to reflect the person’s life, a Japanese Buddhist funeral is usually quiet and formal, and Mexico’s Día de Muertos welcomes the dead home each year with altars and marigolds. Same universal, very different content.", label:"Worked example: one universal, many forms"}
     ],
     pro:[
      "Definitions of culture have a long and contested history. The anthropologist Edward Burnett Tylor (1871) called it a “complex whole” including knowledge, belief, art, morals, law and custom. UNESCO’s Universal Declaration on Cultural Diversity (2001) describes culture as the set of distinctive spiritual, material, intellectual and emotional features of a society or social group, including lifestyles, ways of living together, value systems, traditions and beliefs.",
      "Older approaches often treated each culture as a coherent, bounded whole shared equally by all members. Contemporary sociology is more cautious:",
      {list:[
        "**Internal diversity**: any society contains conflicting values and many subcultures; members differ by class, gender, age, region and religion.",
        "**Power**: some groups have more say over what counts as the “official” culture, for example through schools and media (a theme of {{conflict-theory}}).",
        "**Culture as a toolkit**: the sociologist Ann Swidler (1986) argued that people draw selectively on cultural resources to solve problems, rather than simply obeying a single set of values.",
        "**Change and mixing**: cultures borrow and adapt constantly (see {{cultural-change}})."
      ]},
      "A practical consequence: avoid statements like “culture X believes Y”. Better: “many people in X, especially in these groups, tend to…”, with evidence. This guards against stereotyping and the ecological fallacy of reading national averages as facts about individuals."
     ]
    },
    related:["norms","values-beliefs","symbols-language","ethnocentrism-relativism","cultural-change","sociology"],
    read:[{book:"soc", where:"Chapter 3, Section 3.1 “What Is Culture?”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 3.1 What Is Culture? (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/03%3A_Culture/3.02%3A_What_Is_Culture"},{t:"UNESCO Universal Declaration on Cultural Diversity (2001)", url:"https://en.unesco.org/about-us/legal-affairs/unesco-universal-declaration-cultural-diversity"}], checked:"2026-11"},

   {id:"norms", title:"Norms and sanctions", aka:["folkways","mores","laws","formal norms","informal norms","sanctions"], tags:["sociology","culture"],
    summary:"The shared rules of behavior in a group, how they differ in weight and formality, and the rewards and punishments that keep them in place.",
    levels:{
     starter:[
      "A **norm** is a shared expectation about how to behave: wait your turn, don’t shout in a library, greet people when you arrive. Most norms are never written down. People learn them by watching, copying and being gently corrected.",
      "Some norms matter more than others. Sociologists use three words from William Graham Sumner (1906):",
      {list:[
        "**Folkways**: everyday customs with little moral weight, such as how to greet someone.",
        "**Mores**: norms about right and wrong, such as honesty or respect for the dead.",
        "**Laws**: formal norms written and enforced by the state."
      ]},
      "A **sanction** is a reaction that rewards following a norm or punishes breaking it: a smile, a thank-you, a frown, a fine. Most daily sanctions are tiny, but they keep social life running.",
      "Norms are local. Shaking hands, bowing and kissing on the cheek are each the polite greeting somewhere, and each would be odd somewhere else."
     ],
     builder:[
      "Norms vary along two separate dimensions. **Formality**: formal norms are written and enforced by an organization (laws, school rules, a code of conduct); informal norms are unwritten (don’t stand too close to strangers). **Moral weight**: folkways carry little; mores carry a lot.",
      {table:[
        ["","Low moral weight","High moral weight"],
        ["Formal","Which side of the road to drive on; parking rules","Laws against theft, assault or fraud"],
        ["Informal","Greeting customs; shoes off indoors in many homes","Honesty with friends; keeping a friend’s secret"]
      ]},
      "Sanctions also have two dimensions:",
      {table:[
        ["","Positive","Negative"],
        ["Informal","Praise, smiles, invitations","Gossip, frowns, exclusion"],
        ["Formal","Awards, promotions, certificates","Fines, suspensions, prison"]
      ]},
      "Norms are always relative to a setting. Shouting is expected at a football match and forbidden in a hospital ward. The same act can follow one norm and break another.",
      {ex:"Mei eats a sandwich on a metro train where eating is banned by posted rules.\n• The norm is formal, because it is a written rule. It has low moral weight: it is like a folkway that has been made official.\n• The likely sanctions are annoyed looks from passengers (negative and informal) and perhaps a fine from staff (negative and formal).\n• The same sandwich on a long-distance train with a dining car breaks no norm at all.", label:"Worked example: classifying one norm and its sanctions"},
      "Most people follow most norms without thinking. Sociologists say norms are **internalized**: they become part of how we feel, so we feel embarrassment or guilt even when nobody is watching. That inner sanction is often stronger than any outside one."
     ],
     pro:[
      "OpenStax defines norms as behaviors that reflect compliance with what a culture has defined as good, right and important, and describes positive and negative sanctions as forms of [[social-control|social control]]. Many other textbooks also sort sanctions into formal and informal ones; both schemes are widely used.",
      "Points that matter in research:",
      {list:[
        "**Norms change.** Smoking indoors, attitudes to seat belts and expectations about fathers’ childcare have all shifted within living memory in many countries, often with laws and informal norms changing at different speeds.",
        "**Law and morality overlap but differ.** Some laws carry little moral weight, and some mores are not laws. When a law conflicts with strong mores, enforcement often weakens.",
        "**Hidden norms show up when broken.** The sociologist Harold Garfinkel’s “breaching experiments” deliberately broke small norms to reveal them. Today such exercises must be harmless, respectful and ethically reviewed, and are often done as thought experiments.",
        "**Who enforces matters.** Norms are not applied equally; the same behavior can be sanctioned differently depending on who does it, which links to {{deviance}} and {{labeling-theory}}.",
        "**Norms can conflict.** Someone who belongs to several groups (a family, a workplace, a religious community) may face incompatible norms, and must choose which to follow in each setting."
      ]}
     ]
    },
    related:["culture","values-beliefs","social-control","deviance"],
    read:[{book:"soc", where:"Chapter 3, Section 3.2 “Elements of Culture”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 3.2 Elements of Culture (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/03%3A_Culture/3.03%3A_Elements_of_Culture"}], checked:"2026-11"},

   {id:"values-beliefs", title:"Values and beliefs", aka:["ideal culture","real culture"], tags:["sociology","culture"],
    summary:"What a culture holds to be good and important (values) and what it holds to be true (beliefs), and the gap between ideals and practice.",
    levels:{
     starter:[
      "**Values** are a culture’s ideas about what is good, right and worth aiming for: honesty, family loyalty, independence, harmony, hard work. **Beliefs** are ideas people hold to be true: that effort leads to success, that ancestors protect the living, that education opens doors.",
      "A simple way to remember: values answer “What matters?”, beliefs answer “How does the world work?”.",
      "Under norms are values and beliefs. If a group values respect for elders and believes elders hold wisdom, then norms such as serving elders first or asking their advice will feel natural.",
      "Values and beliefs are shared, but never perfectly. Within any society people disagree about them, and they change as generations change.",
      {tip:"“Value” here doesn’t mean price. It means a shared standard of what is desirable."}
     ],
     builder:[
      "OpenStax defines values as the ideals, principles and standards that members of a culture hold in high regard, and beliefs as the tenets or convictions people hold to be true.",
      "**Ideal culture and real culture.** Societies don’t always live up to their stated values. A country may value equal opportunity while children’s life chances still depend on their parents’ wealth; a community may value honesty while tolerating small everyday lies. Sociologists study these gaps because they reveal tension and change.",
      "**Value conflict.** Values often pull against each other:",
      {list:[
        "Individual achievement against family obligation (taking a job abroad, or staying to care for parents).",
        "Freedom against security (privacy, or surveillance for safety).",
        "Tradition against change (keeping customs, or adopting new ones)."
      ]},
      "How people resolve these tensions differs between and within societies, and shifts over time.",
      {ex:"Fatima is offered a well-paid job in another city. Her culture values individual achievement (take the job) and family closeness (stay near her parents). Her beliefs matter too: if she believes the move will let her support her parents better, the two values may stop conflicting. Sociologists look for exactly these combinations of values and beliefs behind everyday decisions.", label:"Worked example: values and beliefs behind one decision"},
      "Values and beliefs also justify norms. Asking “why do we do it this way?” usually leads back to a value (“because family comes first”) or a belief (“because it brings good luck”)."
     ],
     pro:[
      "Values are measured cross-nationally by large surveys such as the **World Values Survey**, which has interviewed people in many countries in repeated waves since 1981. Such data show real differences in average attitudes between societies, and real change over time, often linked to economic development and generational replacement.",
      "Three cautions when using value data:",
      {list:[
        "**Averages aren’t individuals.** A national average says nothing certain about any one person (the ecological fallacy).",
        "**Within-country variation** is often larger than between-country differences, especially by age, education and urban or rural residence.",
        "**Words travel imperfectly.** Survey items such as “independence” or “obedience” can carry different meanings in different languages and settings, so good studies test whether questions are understood the same way."
      ]},
      "Theoretical lenses read values differently. A {{functionalism|functionalist}} view sees shared values as the glue of social order. A {{conflict-theory|conflict}} view asks whose values become dominant and whose interests they serve. A {{symbolic-interactionism|symbolic interactionist}} view looks at how people invoke and negotiate values in everyday talk.",
      "Values also change faster than people often assume. Survey research in many countries has recorded large shifts within a generation in attitudes toward, for example, women’s paid work and environmental protection, usually led by younger and more educated groups."
     ]
    },
    related:["culture","norms","functionalism","conflict-theory"],
    read:[{book:"soc", where:"Chapter 3, Section 3.2 “Elements of Culture”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 3.2 Elements of Culture (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/03%3A_Culture/3.03%3A_Elements_of_Culture"}], checked:"2026-11"},

   {id:"symbols-language", title:"Symbols, language and the Sapir–Whorf hypothesis", aka:["linguistic relativity","linguistic determinism","Whorfian hypothesis"], tags:["sociology","culture","language"],
    summary:"How shared symbols and language carry culture, and what the evidence really says about language shaping thought.",
    levels:{
     starter:[
      "A **symbol** is anything that stands for something else because people agree it does: a flag, a ring, a red light, a nod. The meaning isn’t in the object; it’s learned. That’s why the same color or gesture can mean different things in different places.",
      "**Language** is the richest symbol system humans have. It lets us share knowledge, make plans, tell stories and pass culture from one generation to the next. Sign languages are full languages too.",
      "The **Sapir–Whorf hypothesis** asks whether language shapes how we think. The strong version (language *decides* what you can think) is not supported. A weaker version (language can *nudge* attention and memory in specific ways) has some experimental support.",
      {key:"Not having a single word for something doesn’t stop people from thinking or feeling it."},
      "Shared symbols are also what make a group feel like a group: a team’s colors, a national anthem or a community’s greeting tell members they belong."
     ],
     builder:[
      "The hypothesis is named after the linguist Edward Sapir and his student Benjamin Lee Whorf, who studied Indigenous languages of North America in the early 20th century. They never published a joint hypothesis; the label was attached later.",
      {table:[
        ["Version","Claim","Evidence"],
        ["Strong: linguistic determinism","Language determines thought","Not supported: people learn new concepts, translate, and think without words"],
        ["Weak: linguistic relativity","Language influences some perception, memory and categorization","Supported for specific, usually modest effects"]
      ]},
      "Two often-cited findings:",
      {list:[
        "**Color.** Russian has separate basic words for lighter and darker blue. In a 2007 study in *PNAS*, Russian speakers were slightly faster at distinguishing blues that crossed that boundary; English speakers showed no such advantage, and the effect vanished when Russian speakers did a verbal task at the same time.",
        "**Space.** Speakers of Guugu Yimithirr (north Queensland, Australia) describe locations with compass directions instead of left and right, and studies found they track direction exceptionally well."
      ]},
      "OpenStax presents Sapir–Whorf in general terms without separating the two versions, so this distinction is worth adding when you read the textbook.",
      "Symbols matter to sociologists beyond language. People fight over flags, statues and names because symbols carry identity and status. Changing the name of a street or the design of a flag is never just a practical decision."
     ],
     pro:[
      "Contemporary research treats linguistic relativity as a set of testable, specific questions rather than one grand claim: *which* aspects of language affect *which* cognitive processes, *how much*, and *when*? Findings so far suggest effects are often task-dependent and online (they operate during processing and can be disrupted, as in the color study), rather than permanent differences in how the world appears.",
      "Some popular examples are weak or contested:",
      {list:[
        "Claims that a language has “hundreds of words for snow” are frequently exaggerated, and in any case specialist vocabularies (skiers, sailors, doctors) exist in every language.",
        "Studies on grammatical gender (for example, whether speakers describe a “key” differently depending on its gender in their language) have had mixed replication results, so treat them with caution.",
        "Examples linking a country’s statistics (such as accident rates) to features of its language face many confounding factors."
      ]},
      "For sociology, the safer and more useful point is broader: language encodes a culture’s categories, and the words available in public debate shape how issues are framed (compare [[framing]] in the study of social movements). Debates about respectful terminology rest on this weaker, well-supported idea, not on strong determinism.",
      "Language is also a marker of status and identity. Which language is used in schools, courts and government, and which accents are treated as “proper”, affects people’s opportunities. UNESCO and linguists warn that many of the world’s languages are endangered as speakers shift to larger ones, taking distinctive knowledge and ways of expression with them."
     ]
    },
    related:["culture","norms","symbolic-interactionism"],
    read:[{book:"soc", where:"Chapter 3, Section 3.2 “Elements of Culture” (Symbols and Language)"}],
    sources:[{t:"Britannica: Whorfian hypothesis", url:"https://www.britannica.com/science/Whorfian-hypothesis"},{t:"Winawer et al. (2007), Russian blues reveal effects of language on color discrimination, PNAS (University of York record)", url:"https://pure.york.ac.uk/portal/en/publications/russian-blues-reveal-effects-of-language-on-color-discrimination/"},{t:"OpenStax Introduction to Sociology 3e, 3.2 Elements of Culture (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/03%3A_Culture/3.03%3A_Elements_of_Culture"}], checked:"2026-11"},

   {id:"ethnocentrism-relativism", title:"Ethnocentrism, cultural relativism and culture shock", aka:["xenocentrism","cultural imperialism","culture shock"], tags:["sociology","culture"],
    summary:"Judging other cultures by your own standards, understanding them on their own terms, and what happens when you are immersed in an unfamiliar culture.",
    levels:{
     starter:[
      "**Ethnocentrism** means judging other cultures by your own culture’s standards and assuming your way is normal or best. Calling another people’s food “weird” because it isn’t what you grew up with is a small everyday example.",
      "**Cultural relativism** is the opposite habit: trying to understand a practice in the context of the culture it belongs to before judging it.",
      "**Xenocentrism** is believing another culture is better than your own, such as assuming imported goods are always superior.",
      "**Culture shock** is the confusion and stress of living among unfamiliar norms, for example after moving abroad. It usually eases with time.",
      {tip:"Understanding a practice is not the same as approving of it. Relativism asks you to understand first."},
      "These ideas help anyone who studies, travels, works with people from other backgrounds or simply lives in a diverse neighborhood."
     ],
     builder:[
      "William Graham Sumner popularized *ethnocentrism* in *Folkways* (1906). Mild ethnocentrism, such as pride in your own group, is common. Strong ethnocentrism produces stereotypes and conflict, and historically justified **cultural imperialism**: imposing one culture’s language, religion or values on others, as in colonial schooling policies.",
      "**Cultural relativism** is a research method as much as an attitude. An anthropologist or sociologist tries to see why a practice makes sense to the people who follow it: what needs it meets, what beliefs support it, what constraints people face.",
      "**Culture shock** was described by the anthropologist Kalervo Oberg in a 1960 article. It is often modeled in phases:",
      {ol:["Honeymoon: excitement and curiosity.","Frustration: irritation, homesickness, sometimes ethnocentric judgments.","Adjustment: routines and understanding grow.","Adaptation: functioning comfortably."]},
      "Many people also experience **reverse culture shock** when they return home and find their own culture unfamiliar.",
      {ex:"Tomás visits relatives in a country where people eat with their right hand from a shared dish.\n• Ethnocentric reaction: “That’s unhygienic; we use cutlery properly.”\n• Relativist approach: learn the norms (wash hands before the meal, use the right hand, take from the part of the dish in front of you) and the values behind them (sharing, hospitality).\n• Xenocentric reaction: “Our way is embarrassing; this is far more civilized.” Both ethnocentrism and xenocentrism rank cultures instead of understanding them.", label:"Worked example: three reactions to one meal"}
     ],
     pro:[
      "The relativism debate has two sides worth separating. **Methodological relativism** (suspend judgment while you seek understanding) is standard good practice. **Moral relativism** (no practice can ever be judged from outside) is a philosophical position that many scholars reject, because it would rule out criticizing any harm. Debates about universal human rights versus cultural difference are at this boundary, and careful work distinguishes the two.",
      "OpenStax notes that cultural relativists can still question practices such as female genital mutilation; the point is to understand practices before evaluating them, and to recognize that people within every culture also debate and contest their own practices.",
      "On culture shock, research has found that the neat “U-curve” of phases fits some people and not others. Language skill, social support, discrimination, the reason for moving (study, work, refuge) and previous experience all shape adjustment. Avoid presenting the stages as a fixed schedule.",
      "Xenocentrism can have material consequences, such as devaluing local languages, products or knowledge, and it is often connected to global inequalities in prestige (see {{global-stratification}}).",
      "Ethnocentrism also shapes research itself. Social scientists have noted that much published psychology and sociology draws on samples from a few wealthy, mostly Western countries, then generalizes to all humans. Good practice is to say where findings come from and test them elsewhere, which is also why these lessons add examples from many regions to a US-centered textbook."
     ]
    },
    related:["culture","norms","cultural-change","global-stratification"],
    read:[{book:"soc", where:"Chapter 3, Section 3.1 “What Is Culture?”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 3.1 What Is Culture? (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/03%3A_Culture/3.02%3A_What_Is_Culture"}], checked:"2026-11"},

   {id:"subculture-counterculture", title:"High, popular, sub- and countercultures", aka:["high culture","popular culture","subculture","counterculture","cultural capital"], tags:["sociology","culture"],
    summary:"The many cultures inside one society: elite and mainstream culture, groups that add their own layer, and groups that reject mainstream values.",
    levels:{
     starter:[
      "No society has just one culture. Inside it you find:",
      {list:[
        "**High culture**: forms linked with elites and prestige, like opera or ballet.",
        "**Popular culture**: mainstream culture most people share, like football, pop music and popular TV.",
        "**Subcultures**: groups with their own style, slang or values who still take part in mainstream life, such as gamers, surfers or skateboarders.",
        "**Countercultures**: groups that reject major mainstream values and live by alternatives, such as the 1960s Western youth counterculture."
      ]},
      "The lines move. Something rebellious today can be sold in stores tomorrow, and yesterday’s popular entertainment can become today’s classical art.",
      "Most people move between several of these at once: a fan of popular music who also belongs to a hobby subculture and occasionally goes to the opera."
     ],
     builder:[
      "OpenStax links **high culture** to the elite and **popular culture** to the mainstream. Pierre Bourdieu’s *Distinction* (1979) argued that taste functions as **cultural capital**: familiarity with prestigious culture helps privileged groups signal status and pass advantages to their children.",
      "Examples of shifting boundaries: Shakespeare was popular theater; kabuki began as popular entertainment in Edo-period Japan; jazz moved from dance halls to concert halls.",
      "**Subculture or counterculture?** Ask whether the group mainly adds to mainstream life or rejects key parts of it:",
      {table:[
        ["","Subculture","Counterculture"],
        ["Relationship to mainstream","Participates, adds a distinct layer","Rejects major values and norms"],
        ["Examples","Cosplayers, birdwatchers, motorcycle clubs, hip-hop scenes","1960s counterculture; communes rejecting money and property"]
      ]},
      "Hip-hop shows how a subculture can travel: it began in the Bronx, New York, in the 1970s and now has distinctive local scenes worldwide.",
      "Subcultures form around many things: age (youth scenes), occupation (the subculture of hospital night shifts), leisure (surfing, gaming), place (a neighborhood) or shared experience. They give members identity, belonging and often their own vocabulary. Countercultures can be peaceful or confrontational, short-lived or long-lasting; many leave a mark on the mainstream, as the 1960s counterculture did on attitudes to the environment and personal freedom.",
      "Members may also belong to several subcultures at once and move between them over time."
     ],
     pro:[
      "Sociological work on subcultures took off at the Birmingham Centre for Contemporary Cultural Studies in the 1970s, which read youth styles such as punk as symbolic resistance by working-class young people. Dick Hebdige’s *Subculture: The Meaning of Style* (1979) is a classic of this approach. Later “post-subcultural” researchers argued that many young people move fluidly between scenes, so fixed, class-based subcultures describe today’s world less well.",
      "Three analytical cautions:",
      {list:[
        "**Labels are judgments.** Calling a group a counterculture describes its relationship to a particular mainstream at a particular time; the group may reject the label, and the mainstream itself shifts.",
        "**Commodification.** Markets absorb oppositional styles and sell them back, which can drain them of oppositional meaning.",
        "**Avoid stereotyping.** Religious minorities, Indigenous peoples and ethnic communities are not automatically “subcultures” or “countercultures”; they may be full cultures in their own right, and terms should follow how communities describe themselves."
      ]},
      "The line between high and popular culture is also contested by scholars who argue that “omnivorous” taste (liking many genres) has become a newer marker of status in some societies.",
      "Digital platforms have changed how subcultures form and spread: niche scenes can now find members worldwide, and a local style can go global in weeks. That speeds up both the growth of subcultures and their absorption into the mainstream."
     ]
    },
    related:["culture","cultural-change","ethnocentrism-relativism"],
    read:[{book:"soc", where:"Chapter 3, Section 3.3 “High, Low, Pop, Sub, Counter-culture and Cultural Change”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 3.3 High, Low, Pop, Sub, Counter-culture and Cultural Change", url:"https://openstax.org/books/introduction-sociology-3e/pages/3-3-high-low-pop-sub-counter-culture-and-cultural-change"}], checked:"2026-11"},

   {id:"cultural-change", title:"Cultural change, cultural lag and globalization", aka:["innovation","invention","discovery","diffusion","cultural lag","glocalization","homogenization"], tags:["sociology","culture","globalization"],
    summary:"How cultures change through invention, discovery and diffusion, why rules lag behind technology, and what globalization does to cultures.",
    levels:{
     starter:[
      "Cultures change in three main ways:",
      {list:[
        "**Invention**: combining existing things or ideas into something new, like the smartphone.",
        "**Discovery**: finding something that already existed, like a new medicine in a plant.",
        "**Diffusion**: borrowing from other cultures, like chili peppers traveling from the Americas into Asian and African cooking."
      ]},
      "**Cultural lag** is the gap when technology changes faster than the rules and norms that should govern it, such as phones with cameras arriving before clear norms about photographing strangers.",
      "**Globalization** connects the world’s cultures more closely. It can make some things more alike everywhere while also creating new mixtures.",
      "Borrowed things are rarely copied exactly. People adapt them to local tastes and needs, which is why the same global dish or song sounds and tastes different from place to place."
     ],
     builder:[
      "OpenStax groups invention and discovery as **innovation**. **Diffusion** is the spread of ideas, objects and practices between groups, and it is rarely exact copying: borrowed items are selected and reworked. Paper (invented in China) and the numerals 0–9 (developed in India, spread via Arabic-speaking scholars) are classic long-distance examples; mobile money, which took off in Kenya after 2007, is a recent one. Everett Rogers described how innovations spread from early adopters to the majority.",
      "William F. Ogburn coined **cultural lag** in 1922. Examples: laws on online privacy trailing social media; road rules trailing e-scooters; household norms about phones at meals still forming.",
      "Three views of **globalization and culture**:",
      {table:[
        ["View","Claim"],
        ["Homogenization","Cultures converge on a single, often Western and commercial, model"],
        ["Hybridity","Contact produces new mixtures, such as K-pop"],
        ["Glocalization","Global forms are adapted locally, and local forms go global"]
      ]},
      "The sociologist Roland Robertson popularized *glocalization*, a term he traced to Japanese business usage.",
      {ex:"Mobile money took off in Kenya after 2007 (an innovation spreading rapidly within one country), then spread to other countries (diffusion). Laws on digital payments, consumer protection and taxation often followed years later (cultural lag), and each country adapted the service to its own banks and rules (glocalization).", label:"Worked example: one service, four concepts"}
     ],
     pro:[
      "Cultural lag is useful but has limits. Ogburn assumed material culture usually leads; critics note that values and ideas often drive technology (environmental concern spurring renewable energy), and that “lag” can imply a single correct endpoint that norms should reach. Treat it as a descriptive pattern, not a law.",
      "The homogenization debate turns on evidence about flows and power. Supporters point to the global reach of a handful of media and consumer companies and to language shift, as speakers of smaller languages adopt larger ones. Critics point to vigorous non-Western cultural exports (Bollywood, Nollywood, K-pop, anime, telenovelas, Afrobeats), to local reinterpretation of global products, and to audiences’ active readings of media. Most researchers now see homogenization and heterogenization happening together, unevenly, with outcomes shaped by economic power.",
      "Related concepts: **cultural imperialism** (the deliberate imposition of one culture on another), **cultural appropriation** (debates over borrowing from marginalized cultures without acknowledgment or benefit to them), and George Ritzer’s {{mcdonaldization}} as a specific homogenizing process. For the economic side of globalization, see {{work-globalization}}.",
      "When you assess a claim about globalization, ask: which aspect of culture (products, media, values, language)? For whom (urban or rural, young or old, rich or poor)? And in which direction are things flowing? Answers usually differ by group, which is why sweeping claims are rarely right."
     ]
    },
    related:["culture","subculture-counterculture","mcdonaldization","work-globalization","social-change"],
    read:[{book:"soc", where:"Chapter 3, Section 3.3 “High, Low, Pop, Sub, Counter-culture and Cultural Change”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 3.3 High, Low, Pop, Sub, Counter-culture and Cultural Change", url:"https://openstax.org/books/introduction-sociology-3e/pages/3-3-high-low-pop-sub-counter-culture-and-cultural-change"},{t:"Britannica: Glocalization", url:"https://www.britannica.com/topic/glocalization"}], checked:"2026-11"},

   {id:"types-of-societies", title:"Types of societies", aka:["hunter-gatherer","pastoral","horticultural","agricultural","industrial","postindustrial","information society"], tags:["sociology","society"],
    summary:"Classifying societies by how they make a living, from hunter-gatherer to postindustrial, and what changes with each.",
    levels:{
     starter:[
      "One way sociologists compare societies is by how people make a living, because that shapes group size, settlement, family life and inequality.",
      {ol:[
        "**Hunter-gatherer**: hunting and foraging wild food, in small mobile groups.",
        "**Pastoral**: herding animals such as cattle, goats or reindeer.",
        "**Horticultural**: growing crops in small plots with hand tools.",
        "**Agricultural**: large-scale farming with plows and irrigation; cities and states appear.",
        "**Industrial**: machines and factories; people move to cities.",
        "**Postindustrial**: most work is in services and information."
      ]},
      {warn:"This is not a ranking of human worth. People in every type of society have the same abilities, and most countries today mix several types."},
      "Each change in how people make a living reshaped the rest of life: settled farming made cities possible, and factories pulled millions of people from villages into towns."
     ],
     builder:[
      "OpenStax follows the sociologist Gerhard Lenski, who classified societies by their level of technology. Key features:",
      {table:[
        ["Type","Surplus and inequality","Examples"],
        ["Hunter-gatherer","Little surplus; relatively equal","How all humans lived until about 10,000–12,000 years ago; today groups such as the Hadza (Tanzania)"],
        ["Pastoral","Herds create some surplus and trade","Maasai, Mongolian herders, Sámi reindeer herders"],
        ["Horticultural","Settled villages; modest surplus","Communities in highland Papua New Guinea and the Amazon"],
        ["Agricultural","Large surplus; cities, states, sharp class divisions; feudal systems","Ancient Egypt, Mesopotamia, the Indus valley, imperial China; medieval Europe and Japan"],
        ["Industrial","Mass production; urbanization","Britain from the late 1700s, later much of the world"],
        ["Postindustrial","Services and knowledge; education key to position","Economies dominated by services"]
      ]},
      "Daniel Bell’s *The Coming of Post-Industrial Society* (1973) is a classic account of the last shift.",
      "A useful pattern runs through the table: as **surplus** grows (more food or goods than people need to survive), societies can support specialists such as priests, soldiers and officials, and inequality tends to grow. Industrial societies later reduced some extreme inequalities through mass education and welfare states, while creating new ones. In **information societies**, education and control of data become central sources of advantage, which links to debates about the [[digital-divide|digital divide]]."
     ],
     pro:[
      "Classifications like Lenski’s descend from 19th-century evolutionary schemes that ranked societies from “savage” to “civilized”, often to justify colonial rule. Modern sociology rejects that ranking while keeping the useful insight that subsistence technology constrains social organization.",
      "Cautions:",
      {list:[
        "**Mixed economies.** Most contemporary societies combine farming, industry and services, and many households straddle them through migration and remittances.",
        "**Contemporary foragers are not living fossils.** Groups such as the Hadza or BaMbuti live in the present, trade with neighbors, deal with states and markets, and have histories of their own.",
        "**Unequal timing.** Industrialization came to different regions at different times, often shaped by colonialism and global trade (see {{global-stratification}})."
      ]},
      "The classical thinkers tied these shifts to big theories: Durkheim’s move from mechanical to organic solidarity, Marx’s analysis of capitalism and alienation, and Weber’s rationalization. See {{emile-durkheim}}, {{karl-marx}} and {{max-weber}}.",
      "Some scholars also question the “postindustrial” label itself: manufacturing hasn’t disappeared, it has largely moved to other countries, so a service economy in one place often depends on factories in another.",
      "Societies also change in ways this scheme doesn’t capture, such as shifts in religion, politics or family life that don’t follow from technology alone. Lenski himself treated technology as a powerful influence, not the only one."
     ]
    },
    related:["emile-durkheim","karl-marx","max-weber","global-stratification"],
    read:[{book:"soc", where:"Chapter 4, Section 4.1 “Types of Societies” and Section 4.2 “Theoretical Perspectives on Society”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 4.1 Types of Societies (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/04%3A_Society_and_Social_Interaction/4.02%3A_Types_of_Societies"},{t:"OpenStax Introduction to Sociology 3e, 4.2 Theoretical Perspectives on Society (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/04%3A_Society_and_Social_Interaction/4.03%3A_Theoretical_Perspectives_on_Society"}], checked:"2026-11"},

   {id:"social-construction-of-reality", title:"The social construction of reality", aka:["Thomas theorem","self-fulfilling prophecy","habitualization","institutionalization"], tags:["sociology","society"],
    summary:"How shared habits and agreements create the social world we experience as natural, and why beliefs about situations have real effects.",
    levels:{
     starter:[
      "Some things exist because people collectively agree they do. A banknote is printed paper, yet it buys food because everyone treats it as money. Borders, weekends, exam grades and job titles work the same way.",
      "Sociologists call this the **social construction of reality**. It does **not** mean these things are fake. Money and borders have very real effects on lives. It means people made them, and people could make them differently.",
      "A related idea, the **Thomas theorem**, says: “If men define situations as real, they are real in their consequences.” If people believe a bank is failing and all rush to withdraw their money, the bank really can fail.",
      "Seeing that something is constructed helps you ask good questions: who created it, when, and could it work differently?"
     ],
     builder:[
      "Peter Berger and Thomas Luckmann’s *The Social Construction of Reality* (1966) described how this happens:",
      {ol:[
        "**Habitualization**: actions repeated often become patterns.",
        "**Institutionalization**: patterns become established conventions, such as a school or marriage.",
        "Later generations are born into these institutions and experience them as natural, objective facts."
      ]},
      "The **Thomas theorem** comes from W. I. Thomas and Dorothy Swaine Thomas (1928). People respond to their *definition* of a situation, not to the situation alone." ,
      "Not everyone gets an equal say in defining situations. Governments, media, experts and employers often have more power to make their definitions stick, which is why sociologists ask *whose* definition becomes accepted.",
      "Robert K. Merton (1948) described the **self-fulfilling prophecy**: a false definition of a situation that triggers behavior making it come true. His example: a rumor that a sound bank is insolvent causes a run that makes it insolvent. Everyday versions include rumors of shortages causing shortages.",
      {ex:"The seven-day week, time zones and the school year feel like natural facts, but each was created by people and differs across history and places. Time zones, for example, were standardized only in the late 19th century, largely for railway schedules. Yet try ignoring them: you will miss trains and meetings. Constructed, and very real.", label:"Worked example: time is socially organized"}
     ],
     pro:[
      "Social constructionism is sometimes misread as saying anything can be changed by changing minds. Constructed institutions are hard to change: they are backed by laws, money, habits and other people’s expectations, and they constrain individuals as firmly as physical facts.",
      "Researchers distinguish questions such as: Which features of a category are socially defined (where boundaries are drawn, what meanings attach) and which are material? Who has the power to define a situation for others? This links to {{labeling-theory}} and to debates over how categories like race and gender are constructed (see {{race-ethnicity}} and {{sex-gender}}).",
      "Expectation effects have been studied experimentally. The best-known classroom study, Rosenthal and Jacobson’s *Pygmalion in the Classroom* (1968), reported that teachers’ raised expectations improved some students’ test results; later reviews found such effects are real but usually small and uneven. That is a good model for treating any famous finding: interesting, influential, and weaker than the headline.",
      "Goffman’s {{erving-goffman|dramaturgy}} applies a related idea to face-to-face interaction: people continually work to sustain shared definitions of what is going on.",
      "A good test of whether you understand the idea: pick any institution (marriage, a currency, a university degree) and describe both how it was constructed and the concrete ways it constrains people today. Both halves are needed."
     ]
    },
    related:["status-roles","erving-goffman","labeling-theory","symbolic-interactionism"],
    read:[{book:"soc", where:"Chapter 4, Section 4.3 “Social Constructions of Reality”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 4.3 Social Constructions of Reality (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/04%3A_Society_and_Social_Interaction/4.04%3A_Social_Constructions_of_Reality"}], checked:"2026-11"},

   {id:"status-roles", title:"Status and roles", aka:["ascribed status","achieved status","master status","role conflict","role strain","role set"], tags:["sociology","society"],
    summary:"The social positions people occupy, the behavior expected in them, and the tensions that arise when expectations collide.",
    levels:{
     starter:[
      "A **status** is a social position: student, nurse, grandparent, neighbor, customer. A **role** is the behavior expected of someone in that position. You *hold* a status and *play* a role.",
      {list:[
        "**Ascribed status**: not chosen, such as your age or the family you were born into.",
        "**Achieved status**: gained through what you do, such as graduate or electrician.",
        "**Master status**: the one that others notice first and that colors how they see everything else about you."
      ]},
      "Trouble comes when expectations clash. **Role conflict** is a clash between two statuses (for example, worker and parent). **Role strain** is tension inside one status (a teacher who must be both friendly and strict).",
      "Everyone holds many statuses at once, and the mix changes over a lifetime."
     ],
     builder:[
      "OpenStax defines status as the responsibilities and benefits a person experiences according to their rank and role in society, and roles as patterns of behavior representative of a status.",
      "Every status carries a **role set**, several roles at once (Robert Merton, 1957). A doctor is a healer to patients, a colleague to nurses, an employee to a hospital and a teacher to students.",
      {table:[
        ["Concept","Where the tension lies","Example"],
        ["Role conflict","Between different statuses","A nurse on a night shift whose child is sick"],
        ["Role strain","Within one status","A manager who must support staff and cut their budget"]
      ]},
      "**Master status** comes from the sociologist Everett Hughes (1945). It is not in OpenStax but appears in most introductory textbooks. Illness, disability, fame, a criminal record or an occupation can become a master status, so that people see the label first and the person second.",
      {ex:"Sione is a father, a bus driver, a church choir member and a part-time student.\n• Role set: as a bus driver he is also a safety officer, a ticket checker and an informal guide for tourists.\n• Role conflict: an evening exam clashes with his daughter’s birthday.\n• Role strain: as a driver he must keep to a tight schedule and also wait for passengers who are running.", label:"Worked example: one person’s statuses and roles"},
      "OpenStax also uses **role performance**, the visible expression of a role. Two teachers in the same status can perform the role very differently."
     ],
     pro:[
      "Status in this sense is different from prestige, although the two are related. Sociologists studying inequality also use **status consistency** (whether a person’s different statuses rank similarly, such as education and income; see [[status-consistency]]).",
      "Master statuses link closely to stigma and labeling: once a status such as “ex-prisoner” or “mental patient” becomes dominant, it can shape how others treat the person in unrelated settings (see {{labeling-theory}}). Researchers and journalists increasingly use person-first or identity-first language as communities prefer, partly to resist this effect.",
      "**Role exit**, the process of disengaging from a central role (becoming an ex-nurse, ex-spouse or ex-athlete), was studied by the sociologist Helen Rose Fuchs Ebaugh in *Becoming an Ex* (1988), showing that former roles keep shaping identity.",
      "Role theory has been criticized for making behavior seem like script-following. Interactionists such as Goffman stress that people interpret, negotiate and sometimes play with roles; see {{erving-goffman}}.",
      "Statuses are also unequally valued. Some ascribed statuses, such as gender, ethnicity, caste or disability, carry advantages or disadvantages that people did not choose, and much of the study of inequality in Unit 3 begins here.",
      "Statuses also differ across cultures. Being the eldest son, an elder, a widow or a first-generation university student carries different expectations, and sometimes different rights, from one society to another."
     ]
    },
    related:["social-construction-of-reality","erving-goffman","labeling-theory"],
    read:[{book:"soc", where:"Chapter 4, Section 4.3 “Social Constructions of Reality” (Roles and Status)"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 4.3 Social Constructions of Reality (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/04%3A_Society_and_Social_Interaction/4.04%3A_Social_Constructions_of_Reality"}], checked:"2026-11"},
   {id:"socialization", title:"Socialization and nature–nurture", aka:["nature versus nurture","twin studies","feral children","isolation studies"], tags:["sociology","socialization"],
    summary:"The lifelong process of learning a society’s culture, and what careful evidence says about the roles of genes and environment.",
    levels:{
     starter:[
      "**Socialization** is how people learn the language, norms, values and roles of their society, starting at birth and continuing all through life.",
      "It does two jobs. It lets a society pass its culture to new generations, and it lets each person develop a **self**, a sense of who they are.",
      "The **nature versus nurture** debate asks how much of who we are comes from our genes and how much from our surroundings. The modern answer is: both, working together. Genes shape tendencies; surroundings shape how those tendencies develop.",
      {tip:"Be wary of dramatic stories about “wild children” or uncanny twin coincidences. They are memorable but weak evidence on their own."},
      "Socialization is how culture gets from one generation to the next."
     ],
     builder:[
      "OpenStax defines socialization as the process through which people come to understand societal norms and expectations, accept society’s beliefs and be aware of societal values.",
      "Three kinds of evidence, from weakest to strongest:",
      {table:[
        ["Evidence","What it suggests","Limits"],
        ["Cases of extreme isolation (such as “Genie”, found in California in 1970 aged 13)","Early interaction is vital for language and social development","Very rare; abuse and malnutrition confound isolation; possible pre-existing conditions; serious ethical issues"],
        ["Twin studies (such as the Minnesota Study of Twins Reared Apart, 1990)","Genes contribute substantially to many traits","Small, unusual samples; separated twins often placed in similar homes; estimates apply to populations, not individuals"],
        ["Randomized trials (the Bucharest Early Intervention Project, from 2000)","Family care improves development compared with institutional care; earlier placement generally helps more","Specific setting, though random assignment makes causal claims much stronger"]
      ]},
      "Animal studies such as Harry Harlow’s experiments with rhesus monkeys (1950s–60s), which showed infant monkeys seeking comfort from a soft cloth “mother”, are often cited too, and are also widely criticized today for their cruelty.",
      "The overall lesson: human development needs responsive care and interaction, and the quality and timing of that care matter. That is exactly where social factors such as poverty, family policy and institutions come in."
     ],
     pro:[
      "Contemporary research emphasizes **gene–environment interaction**: environments can amplify or dampen genetic tendencies, and genes influence which environments people seek out. Heritability estimates describe how much of the *variation* in a trait within a particular population, at a particular time, is associated with genetic differences. They change when environments change and say nothing about how fixed a trait is in an individual.",
      "Ethics shape what can be known. The separated-twin study that included the textbook’s Paula Bernstein and Elyse Schein placed identical twins in different adoptive families and told the families only that their child was in a development study, not that the child had a twin, which would not pass ethics review today. The “Genie” case raised concerns about research goals competing with care and about consent. In the Bucharest project, the ethics of randomly assigning vulnerable children to different kinds of care was debated openly in scientific journals; the researchers have argued it was justified because foster care was then scarce in Bucharest and its benefits were unproven.",
      "Sociologists focus on nurture without denying biology because their questions are about how social structures, such as class, gender, ethnicity and institutions, shape the conditions in which every person develops. See {{research-ethics}} for the principles that now govern studies like these.",
      "When reading claims about nature and nurture, ask three questions: Was there a comparison group? Could other factors explain the result? And does the claim describe a population (where heritability estimates apply) or an individual (where they don’t)?"
     ]
    },
    related:["agents-of-socialization","self-development","research-ethics"],
    read:[{book:"soc", where:"Chapter 5, Section 5.2 “Why Socialization Matters”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 5.2 Why Socialization Matters (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/05%3A_Socialization/5.03%3A_Why_Socialization_Matters"},{t:"Tulane University: Romania’s abandoned children (Bucharest Early Intervention Project)", url:"https://news.tulane.edu/pr/romanias-abandoned-children"},{t:"Georgetown University High School Bioethics: Genie case study", url:"https://highschoolbioethics.georgetown.edu/units/unit3_4.html"}], checked:"2026-11"},

   {id:"agents-of-socialization", title:"Agents of socialization and the life course", aka:["family","peer group","hidden curriculum","anticipatory socialization","resocialization","total institution","degradation ceremony"], tags:["sociology","socialization"],
    summary:"The people and institutions that teach us culture, and how socialization continues through life, including resocialization in total institutions.",
    levels:{
     starter:[
      "**Agents of socialization** are the people and institutions that teach us how to live in society:",
      {list:[
        "**Family**: language, first values and our starting place in society.",
        "**Peers**: friends of similar age who teach style, slang and independence.",
        "**School**: lessons plus a hidden curriculum of punctuality, obedience and competition.",
        "**Workplace**: job skills and how things really work there.",
        "**Religion**, **government** and **media**: moral codes, legal ages and rules, and images of how people live."
      ]},
      "Socialization doesn’t stop in childhood. Every new job, move or life stage teaches new roles.",
      "Different agents can teach different things, and how much each one matters changes as you grow older.",
      "Family usually matters most in early childhood, peers grow more important in adolescence, and the workplace takes a large role in adult life."
     ],
     builder:[
      "OpenStax groups agents into social groups (family, peers) and institutions (school, workplace, religion, government, mass media).",
      "Agents shape people differently by social position. Melvin Kohn (1977) found that working-class parents in his US studies emphasized obedience and conformity more, while middle-class parents emphasized self-direction, values that matched their own jobs. Annette Lareau’s *Unequal Childhoods* (2003) described middle-class “concerted cultivation” (organized activities, negotiating with adults) and working-class “accomplishment of natural growth” (more unstructured time, more deference to authority).",
      "Across the **life course**, key ideas are:",
      {table:[
        ["Concept","Meaning","Example"],
        ["Anticipatory socialization","Preparing for a future role","A student teacher practicing in a classroom"],
        ["Resocialization","Replacing old norms with new ones","A migrant learning workplace norms in a new country"],
        ["Total institution","A place cutting people off from wider society under one authority","Prisons, military training camps, monasteries"],
        ["Degradation ceremony","Stripping an old identity on entry","Uniforms, haircuts, numbers instead of names"]
      ]},
      "The balance between agents varies by society. Where extended families live together, grandparents may be a major agent; where children spend long days in childcare or school, institutions take a bigger share; and where religious practice is central, religious communities may shape daily norms more than media do. Rites of passage, from a quinceañera to Japan’s Coming of Age Day, mark the moments when people move into new roles and are expected to learn new norms."
     ],
     pro:[
      "Goffman introduced **total institutions** in *Asylums* (1961), based on fieldwork in a large US psychiatric hospital. He identified common features: all of life conducted in one place under one authority, in the company of many others treated alike, on a tightly scheduled routine designed to meet the institution’s aims. The sociologist Harold Garfinkel (1956) coined **degradation ceremony** for rituals that publicly lower a person’s identity, such as a criminal trial; textbooks, including OpenStax, apply it to entry rituals in total institutions, which Goffman himself called the “mortification” of the self.",
      "Agents change with history and place:",
      {list:[
        "**Media** now include social platforms and games, which socialize through algorithms as well as content, raising questions about who designs those systems.",
        "**Government policy** shapes roles directly. Sweden’s 480 days of paid parental leave per child, shared between parents, is a well-known example of policy encouraging fathers’ involvement.",
        "**Schools** teach a [[hidden-curriculum|hidden curriculum]] that can reproduce inequality (see {{education}})."
      ]},
      "Socialization is not one-way. Children and adults interpret, resist and reshape what agents teach, and agents can conflict, which is one engine of social change. Life-course research also stresses that the timing of transitions (leaving school, marriage, retirement) is socially patterned and differs widely between countries and generations.",
      "Digital media add a new twist: young people are often more skilled with new technologies than their parents, so socialization can run “upwards”, with children teaching older relatives new norms of communication."
     ]
    },
    related:["socialization","self-development","family","education","media-technology"],
    read:[{book:"soc", where:"Chapter 5, Section 5.3 “Agents of Socialization” and Section 5.4 “Socialization Across the Life Course”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 5.3 Agents of Socialization (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/05%3A_Socialization/5.04%3A_Agents_of_Socialization"},{t:"OpenStax Introduction to Sociology 3e, 5.4 Socialization Across the Life Course (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/05%3A_Socialization/5.05%3A_Socialization_Across_the_Life_Course"}], checked:"2026-11"},

   {id:"self-development", title:"Theories of self-development", aka:["looking-glass self","I and me","generalized other","Piaget","Kohlberg","Gilligan"], tags:["sociology","socialization"],
    summary:"How a sense of self and moral reasoning develop through interaction: Cooley, Mead, Piaget, Kohlberg and Gilligan.",
    levels:{
     starter:[
      "Nobody is born with a self. We build it by interacting with others.",
      {list:[
        "**Charles Horton Cooley’s looking-glass self**: we see ourselves in the “mirror” of how we imagine others see us.",
        "**George Herbert Mead**: children learn to take other people’s points of view, first one person at a time, then the whole of society (the **generalized other**).",
        "**Jean Piaget**: children’s thinking develops in stages, from learning through the senses to abstract reasoning.",
        "**Lawrence Kohlberg**: moral reasoning grows from avoiding punishment, to following rules, to abstract principles.",
        "**Carol Gilligan**: argued Kohlberg overlooked a morality of care and relationships.",
        "Sociologists rely most on Cooley and Mead, because both explain the self as a product of social interaction rather than of individual biology."
      ]}
     ],
     builder:[
      "**Cooley (1902)**: the looking-glass self works in three steps: imagining how we appear to others, imagining their judgment, and feeling pride or shame as a result.",
      "**Mead**: the self has an **“I”** (spontaneous, acting) and a **“me”** (the internalized attitudes of others). Stages: preparatory (imitation), play (taking one role), game (many roles at once), and the generalized other. See {{george-herbert-mead}}.",
      {table:[
        ["Thinker","Stages or levels"],
        ["Piaget","Sensorimotor, then preoperational, then concrete operational, then formal operational"],
        ["Kohlberg","Preconventional, then conventional, then postconventional"],
        ["Gilligan","Justice perspective and care perspective, neither superior"]
      ]},
      "OpenStax also mentions Sigmund Freud and Erik Erikson; Erikson described eight stages of psychosocial development across the whole life span.",
      {ex:"Kenji, aged 7, is told by teachers that he is “a natural leader”. Using Cooley, he imagines how he appears (confident), how they judge it (approvingly) and feels pride, so he volunteers more. Using Mead, he is moving from the play stage (pretending to be a teacher) to the game stage (understanding how captain, teammates, referee and rules fit together). Over years, the views of many others merge into a generalized other that he consults even when alone.", label:"Worked example: two theories, one child"},
      "Notice the difference in focus: Cooley explains how we feel about ourselves, Mead explains how we learn to see from others’ viewpoints at all."
     ],
     pro:[
      "Each theory has well-known critiques:",
      {list:[
        "**Piaget**: later research suggests children often show abilities earlier than he proposed, that development is less stage-like, and that schooling and culture shape performance on his tasks.",
        "**Kohlberg**: his original studies used only boys and young men, and his highest stage reflects a Western philosophical ideal of justice; cross-cultural studies find the higher stages rarely in many societies, which may reflect the measure more than the people.",
        "**Gilligan** (*In a Different Voice*, 1982): influential, but later reviews of many studies found only small average gender differences in moral orientation, and critics warn her framing can reinforce stereotypes. OpenStax notes her study’s small sample and attributes differences to gender socialization.",
        "**Cooley and Mead**: criticized for saying little about power, since some people’s views of us carry far more weight than others’, and for under-specifying the “I”."
      ]},
      "Sociologists value these theories less as fixed schedules than as tools for asking how social interaction, institutions and inequality shape the self. Mead’s ideas in particular became the foundation of {{symbolic-interactionism}}.",
      "Freud and Erikson also matter in the background: Freud stressed early childhood experiences and unconscious processes; Erikson extended development across the life course with eight psychosocial stages, an idea that fits sociology’s view that socialization never ends."
     ]
    },
    related:["george-herbert-mead","socialization","agents-of-socialization","symbolic-interactionism"],
    read:[{book:"soc", where:"Chapter 5, Section 5.1 “Theories of Self-Development”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 5.1 Theories of Self-Development (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/05%3A_Socialization/5.02%3A_Theories_of_Self-Development"}], checked:"2026-11"},

   {id:"groups", title:"Social groups", aka:["primary group","secondary group","in-group","out-group","reference group","dyad","triad","leadership styles"], tags:["sociology","groups"],
    summary:"What makes a group, the main types, how size changes interaction, and how leaders shape groups.",
    levels:{
     starter:[
      "A **group** is two or more people who interact regularly and feel they belong together. People who just happen to be in the same place (an **aggregate**) or who share a trait (a **category**) are not groups.",
      {list:[
        "**Primary groups** are small and close: family, best friends.",
        "**Secondary groups** are larger and task-focused: a class, a workplace team.",
        "**In-groups** are groups you belong to; **out-groups** are groups you see as “them”.",
        "**Reference groups** are groups you compare yourself with."
      ]},
      "Size matters: a pair (**dyad**) is intimate but ends if one person leaves; a trio (**triad**) is more stable but allows two-against-one.",
      "Groups matter because most of what we do happens in them: we learn, work, worship, play and make decisions in groups, and they shape what we think is normal."
     ],
     builder:[
      "Cooley (1909) named primary groups, which serve **expressive** needs (emotional support). Later sociologists contrasted them with secondary groups, which serve **instrumental** goals (getting tasks done). Groups can shift between the two.",
      "Sumner (1906) described in-groups and out-groups. Strong in-group loyalty builds solidarity but can fuel prejudice and discrimination (see {{prejudice-discrimination}}).",
      "Georg Simmel analyzed **dyads** and **triads**. With each added member, possible pairs grow as *n*(*n* − 1)/2: 1 for two people, 3 for three, 6 for four, 15 for six, 45 for ten.",
      "That is why large groups develop subgroups, formal roles and rules.",
      {table:[
        ["Leadership style","Approach","Best suited to"],
        ["Democratic","Shares decisions","Commitment and creativity when time allows"],
        ["Laissez-faire","Hands-off","Skilled, self-motivated groups"],
        ["Authoritarian","Directs","Emergencies needing quick decisions"]
      ]},
      "OpenStax also distinguishes instrumental (task-focused) from expressive (morale-focused) leaders.",
      "Groups also have **boundaries**: rules and signals about who belongs. Uniforms, initiation rituals, shared jokes and membership fees all mark the line between insiders and outsiders, and much group conflict is about where that line is drawn.",
      {ex:"Mei’s choir began as a secondary group: forty people meeting weekly to rehearse. Within it, five altos who carpool became a primary group. Rival choirs at competitions are an out-group; a famous national choir is their reference group.", label:"Worked example: one choir, several group concepts"}
     ],
     pro:[
      "Social psychologists have shown how easily in-group bias appears. In Henri Tajfel’s “minimal group” experiments in the early 1970s, people assigned to groups on trivial grounds still favored their own group when sharing rewards. Tajfel and John Turner’s social identity theory (1979) explains this through people’s need for positive group identity.",
      "Simmel’s insight about the triad (mediator, coalition, “divide and rule”) is used in family sociology, workplace studies and international relations. Large groups face coordination problems that push them toward formal structure, which leads to {{bureaucracy}}.",
      "The three leadership styles come from experiments led by Kurt Lewin in the late 1930s with children’s clubs. Later research favors contingency views: the best style depends on the task, time pressure and members’ skills. Reference group theory explains **relative deprivation**, feeling worse off by comparison with a reference group even when absolute conditions improve.",
      "Online communities blur older distinctions: groups of people who never meet can become primary groups, and platforms can create echo chambers that deepen the divide between in-groups and out-groups.",
      "Group research also shows the value of diversity in decision-making: groups whose members bring different information and perspectives are less prone to the narrow consensus that produces groupthink, provided members feel safe to speak."
     ]
    },
    related:["conformity","bureaucracy","prejudice-discrimination","self-development"],
    read:[{book:"soc", where:"Chapter 6, Section 6.1 “Types of Groups” and Section 6.2 “Group Size and Structure”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 6.1 Types of Groups (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/06%3A_Groups_and_Organizations/6.02%3A_Types_of_Groups"},{t:"OpenStax Introduction to Sociology 3e, 6.2 Group Size and Structure (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/06%3A_Groups_and_Organizations/6.03%3A_Group_Size_and_Structure"}], checked:"2026-11"},

   {id:"conformity", title:"Conformity, obedience and groupthink", aka:["Asch experiment","Milgram experiment","obedience","groupthink"], tags:["sociology","groups","research ethics"],
    summary:"How groups and authorities pull people into line: the Asch and Milgram studies, their ethical controversy, and groupthink.",
    levels:{
     starter:[
      "**Conformity** means going along with what a group expects. It is often useful (it lets traffic flow and meetings run), but it can also lead people to ignore their own judgment.",
      {list:[
        "**Asch (1951)**: people sometimes gave obviously wrong answers about line lengths when everyone else in the room did.",
        "**Milgram (early 1960s)**: many people obeyed an experimenter’s instructions to give what they believed were painful electric shocks. No real shocks were given, but participants were deceived and distressed, which made the study famous in research ethics too.",
        "**Groupthink (Janis, 1972)**: close-knit groups can make bad decisions because nobody wants to break the agreement."
      ]},
      {tip:"One dissenting voice makes a big difference. In Asch’s studies, a single ally sharply reduced conformity."}
     ],
     builder:[
      "**Asch.** In the version OpenStax reports, 37 of 50 participants conformed to an obviously wrong group answer at least once, though most individual answers were still correct. Conformity fell when one other person dissented or when answers were written privately.",
      "**Milgram.** At Yale, participants acting as “teachers” were told to give increasing shocks to a “learner” (an actor) for wrong answers. In the best-known version, about two-thirds continued to the maximum of 450 volts. Obedience dropped in variations where the learner was closer or the experimenter less present.",
      "**Groupthink.** Irving Janis studied foreign-policy fiascos such as the 1961 Bay of Pigs invasion. Symptoms include:",
      {list:["An illusion of invulnerability","Collective rationalization","Stereotyping of outsiders","Pressure on dissenters and self-censorship","An illusion of unanimity","“Mindguards” who shield the group from contrary information"]},
      "Remedies: invite outside views, appoint a devil’s advocate, encourage dissent, and have leaders hold back their own view at first.",
      "Obedience differs from conformity: conformity is going along with peers; obedience is following orders from someone with authority.",
      "Conformity is not always bad. Following shared norms lets strangers cooperate, and deferring to experts is often sensible. The research matters because it shows how situations, not just personalities, can push ordinary people toward harmful or foolish choices."
     ],
     pro:[
      "**Culture and era.** A 1996 meta-analysis by Rod Bond and Peter Smith of Asch-type studies across many countries found conformity tended to be higher in more collectivist societies and had declined in the United States since the 1950s. Conformity is a social variable, not a fixed human constant.",
      "**Milgram’s ethics and evidence.** Diana Baumrind’s 1964 critique argued participants were harmed and their trust abused; Milgram replied that follow-up surveys showed most participants were glad to have taken part. Archival research published by Gina Perry (2012) found experimenters sometimes departed from the script and that many participants doubted the shocks were real, complicating interpretation. Jerry Burger’s 2009 partial replication stopped at 150 volts, screened participants carefully, obtained ethics approval, and found that about 70% of participants were still willing to go beyond 150 volts when they were stopped. See {{research-ethics}}.",
      "**Groupthink’s limits.** Later scholars note that flawed processes don’t always cause failure, that not every bad decision is groupthink, and that historical case studies are open to interpretation. The concept remains valuable as a checklist of warning signs.",
      "For sociology, the key lesson across these studies is the power of the situation: group pressure, authority and cohesion can lead people to act against their own judgment. That helps explain institutional failures, but researchers are careful not to use it to excuse individual responsibility."
     ]
    },
    related:["groups","research-ethics","experiments-sociology"],
    read:[{book:"soc", where:"Chapter 6, Section 6.2 “Group Size and Structure” (Conformity)"}],
    sources:[{t:"APA Monitor on Psychology: Replicating Milgram (2009)", url:"https://www.apa.org/monitor/2009/03/milgram"},{t:"Swarthmore College: 1951 Psychologist Solomon Asch’s famous experiments", url:"https://www.swarthmore.edu/a-brief-history/1951-psychologist-solomon-aschs-famous-experiments"},{t:"Britannica: Groupthink", url:"https://www.britannica.com/topic/groupthink"}], checked:"2026-11"},

   {id:"bureaucracy", title:"Formal organizations and bureaucracy", aka:["normative organization","coercive organization","utilitarian organization","ideal type","iron rule of oligarchy","iron law of oligarchy"], tags:["sociology","organizations"],
    summary:"The three types of formal organization, Weber’s model of bureaucracy, its strengths and failings, and Michels’ iron rule of oligarchy.",
    levels:{
     starter:[
      "A **formal organization** is a large group set up on purpose to reach goals: a company, a hospital, a school, a charity, a government department.",
      "Amitai Etzioni sorted them by why people join:",
      {list:[
        "**Normative**: because they share its values (a choir, a charity).",
        "**Coercive**: because they are forced to (a prison).",
        "**Utilitarian**: for a material reward (a job, a degree)."
      ]},
      "Most large organizations run as a **bureaucracy**: a chain of command, specialized jobs, written rules and impersonal treatment. That makes huge tasks possible, and also produces red tape.",
      "Applying for a passport is a good example: forms, lines, numbered steps and officials who follow rules rather than personal judgment.",
      "**Bureaucracy** is not an insult in sociology. It is a description of a way of organizing work."
     ],
     builder:[
      "Max Weber described bureaucracy as an **ideal type**, a model of its typical features rather than a claim that it’s ideal:",
      {table:[
        ["Feature","What it means"],
        ["Hierarchy of authority","A clear chain of command"],
        ["Division of labor","Specialized roles"],
        ["Explicit rules","Written procedures applied to every case"],
        ["Impersonality","Decisions by rules, not personal ties"]
      ]},
      "OpenStax adds that bureaucracies are often meritocracies, with hiring and promotion based on qualifications.",
      "Problems include red tape, slowness and what Robert Merton called **ritualism**: following rules even when they defeat the purpose. Robert Michels (1911), studying socialist parties committed to democracy, proposed the **iron rule of oligarchy** (often called the iron *law*): large organizations tend to be run by a few, who control information and communication.",
      {ex:"A national vaccination program shows bureaucracy at its best: a hierarchy coordinates thousands of clinics, staff have specialized roles, written rules decide who is eligible, and everyone is treated by the same criteria. It also shows the risks: someone without the right document may be turned away by a rule written for a different situation.", label:"Worked example: bureaucracy’s strengths and costs"},
      "Weber thought bureaucracy would spread because it outperforms alternatives at large, repetitive tasks, and because modern law and markets demand predictable, rule-bound administration."
     ],
     pro:[
      "Weber saw bureaucracy as technically superior to older forms of administration based on personal loyalty or inheritance, because it is predictable and treats cases equally. He also feared it would trap people in an “iron cage” of rationality (see {{max-weber}} and {{mcdonaldization}}).",
      "Later research qualifies the model:",
      {list:[
        "Real organizations run on informal networks and norms as well as formal rules.",
        "Michael Lipsky’s *Street-Level Bureaucracy* (1980) showed that front-line workers such as teachers, police officers and caseworkers use discretion that effectively makes policy.",
        "Impersonality can protect against favoritism, but rigid rules can also produce unequal outcomes when they ignore people’s different circumstances."
      ]},
      "Etzioni’s categories blur in practice: military service is coercive where it is compulsory and closer to utilitarian where it is a paid career. Goffman called many coercive organizations **total institutions** (see {{agents-of-socialization}}). The iron rule of oligarchy remains debated; studies of cooperatives and social movements show that rotation of offices, transparency and strong member participation can slow, though rarely stop, the concentration of power.",
      "Digital technology is changing bureaucracy too: online forms and automated decisions can make services faster and more consistent, but can also make it harder to reach a human who can use judgment when a case doesn’t fit the rules."
     ]
    },
    related:["mcdonaldization","max-weber","groups","power-authority"],
    read:[{book:"soc", where:"Chapter 6, Section 6.3 “Formal Organizations”"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 6.3 Formal Organizations (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/06%3A_Groups_and_Organizations/6.04%3A_Formal_Organizations"}], checked:"2026-11"},

   {id:"mcdonaldization", title:"McDonaldization", aka:["Ritzer","efficiency, calculability, predictability, control","irrationality of rationality"], tags:["sociology","organizations","globalization"],
    summary:"George Ritzer’s idea that fast-food principles of efficiency, calculability, predictability and control are spreading through society.",
    levels:{
     starter:[
      "The sociologist George Ritzer noticed that the way fast-food restaurants work is spreading to many other parts of life. He called it **McDonaldization**, after one famous chain, but the idea is about a *system*, not one company.",
      "It has four principles:",
      {list:[
        "**Efficiency**: the quickest way to get something done.",
        "**Calculability**: counting things; quantity over quality.",
        "**Predictability**: the same experience every time, everywhere.",
        "**Control**: rules, scripts and machines instead of human judgment."
      ]},
      "These bring convenience and low prices. Ritzer’s warning is that they can also make life feel mechanical and dehumanizing.",
      "You can spot the principles in supermarkets, banks, airports, schools and apps on your phone.",
      "The name is a label for a pattern, not a criticism of one company or its customers."
     ],
     builder:[
      "Ritzer set out the idea in *The McDonaldization of Society* (1993), describing it as the spread of the fast-food model into social institutions. It updates Max Weber’s idea of **rationalization**.",
      {table:[
        ["Principle","Example outside fast food"],
        ["Efficiency","Self-checkout; online booking; drive-through services"],
        ["Calculability","Rankings, targets, “calls per hour”, word counts"],
        ["Predictability","Chain hotels and stores that look the same in every city"],
        ["Control","Scripted conversations; apps that set workers’ pace"]
      ]},
      "The **irrationality of rationality** is Ritzer’s term for when rational systems produce irrational results: long lines at “fast” food outlets, automated phone menus that waste hours, standardized tests that reward test practice rather than learning.",
      "Notice who does the work in McDonaldized systems. Customers increasingly do unpaid tasks (scanning their own groceries, clearing their own tables, filling in their own forms), while workers’ tasks are broken into small, controlled steps. Ritzer links this to Weber’s fear of an “iron cage” in which efficiency becomes an end in itself.",
      {ex:"Take online grocery delivery. One-click ordering shows efficiency. Delivery-time targets and star ratings show calculability. The same app layout in every city shows predictability. Algorithms that assign routes and time each delivery show control. The irrationality of rationality appears when a rider is penalized for a delay caused by a broken elevator.", label:"Worked example: an app through Ritzer’s lens"}
     ],
     pro:[
      "Ritzer’s argument has been applied to universities (“McUniversity”), health care, tourism and religion, and more recently to digital platforms, where algorithms set the pace of gig workers and quantify everything from deliveries to likes.",
      "Critiques:",
      {list:[
        "**Consumers value it.** Predictability and speed are useful, especially for people with little time or money.",
        "**Local adaptation.** Global chains constantly modify products and practices to fit local cultures ({{cultural-change|glocalization}}), so outcomes are less uniform than the argument implies.",
        "**Resistance and alternatives** such as slow-food movements, independent stores and craft production show that rationalization is contested.",
        "**Pessimism.** Like Weber’s “iron cage”, the argument can underplay human agency."
      ]},
      "The concept is most useful as a lens: when you meet a service or institution, ask where efficiency, calculability, predictability and control are at work, who benefits from them, and who bears their costs (often workers whose tasks become tightly controlled).",
      "Ritzer has kept revising the book through many editions, extending it to new technologies, which itself shows how the concept is meant to be a living lens rather than a fixed description of one era.",
      "A balanced conclusion: McDonaldized systems deliver real benefits in speed, cost and reliability, and real costs in deskilled work, standardized experiences and frustration when the system fails."
     ]
    },
    related:["bureaucracy","max-weber","cultural-change","work-globalization"],
    read:[{book:"soc", where:"Chapter 6, Section 6.3 “Formal Organizations” (The McDonaldization of Society)"}],
    sources:[{t:"OpenStax Introduction to Sociology 3e, 6.3 Formal Organizations (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/06%3A_Groups_and_Organizations/6.04%3A_Formal_Organizations"}], checked:"2026-11"},

   {id:"george-herbert-mead", title:"George Herbert Mead", aka:["Mead","Mind, Self, and Society"], tags:["sociology","thinkers","socialization"],
    summary:"American philosopher and social psychologist (1863–1931) who explained how the self arises through social interaction.",
    levels:{
     starter:[
      "George Herbert Mead (1863–1931) was an American philosopher who taught at the University of Chicago from 1894 until his death. His big idea: **we are not born with a self. We develop one by interacting with other people.**",
      "Babies first copy others. Children then pretend to be someone else (“I’m the teacher”), and later learn to juggle many people’s points of view at once, as in a team game. Eventually we can see ourselves through the eyes of society in general, which Mead called the **generalized other**.",
      "Mead never published a book in his lifetime. His most famous book, *Mind, Self, and Society* (1934), was put together after his death from his students’ notes of his lectures.",
      "Mead’s ideas explain why the same child can grow up with very different senses of self depending on who surrounds them and how they respond."
     ],
     builder:[
      "Key concepts:",
      {table:[
        ["Concept","Meaning"],
        ["Self","Develops only through social experience; it is not present at birth"],
        ["“I”","The spontaneous, creative, acting part of the self"],
        ["“Me”","The organized attitudes of others that we have taken into ourselves"],
        ["Significant others","Particular people who matter most early on, such as parents"],
        ["Generalized other","The shared expectations of the wider community"],
        ["Stages","Preparatory (imitation), play (one role), game (many roles)"]
      ]},
      "For Mead, language is central: by using shared symbols, we can take the role of others and anticipate how they will respond to us.",
      "The “I” and the “me” are in constant conversation: the “me” supplies society’s expectations, the “I” responds, sometimes creatively, which is how individuals can change society as well as be shaped by it.",
      "Sociologists use Mead to study how identities form and change in interaction: in classrooms, online, in workplaces and in families. His ideas are the foundation of {{symbolic-interactionism}}; his student Herbert Blumer later coined that name.",
      {ex:"A new nurse first copies experienced colleagues (like the preparatory stage), then imagines how a particular senior nurse would handle a case (taking the role of a significant other), and eventually acts by the shared standards of the profession even when no one is watching (a professional generalized other). Mead’s stages are about childhood, but the same process continues in adult socialization.", label:"Worked example: Mead’s ideas at work"}
     ],
     pro:[
      "Mead was a leading figure in American **pragmatism**, alongside John Dewey, and his social psychology grew out of that philosophy: mind and self emerge from activity and communication rather than existing before them. Because his ideas reached the world mainly through edited lecture notes and posthumous volumes, scholars debate how faithfully *Mind, Self, and Society* represents his thinking.",
      "Critiques:",
      {list:[
        "**Power and inequality.** Mead says little about how the views of some others (employers, officials, dominant groups) count more than others in shaping the self.",
        "**The “I”.** The concept of a spontaneous “I” is suggestive but vague, making it hard to test.",
        "**Universal stages.** His developmental stages are illustrative rather than empirically established across cultures."
      ]},
      "Legacy: Mead’s view of the self as social shaped symbolic interactionism, Goffman’s dramaturgy, labeling theory and identity research. Later scholars have built on this by asking how race, gender and power shape which expectations a person must answer to. W. E. B. Du Bois’s earlier idea of [[double-consciousness|double consciousness]] (1903), seeing yourself through the eyes of a society that looks down on your group, is often read alongside Mead (see {{w-e-b-du-bois}}).",
      "Mead also influenced education and psychology through his colleague John Dewey and their shared emphasis on learning through activity and interaction."
     ]
    },
    related:["self-development","symbolic-interactionism","erving-goffman","w-e-b-du-bois"],
    read:[{book:"soc", where:"Chapter 5, Section 5.1 “Theories of Self-Development”"}],
    sources:[{t:"Britannica: George Herbert Mead", url:"https://www.britannica.com/biography/George-Herbert-Mead"},{t:"OpenStax Introduction to Sociology 3e, 5.1 Theories of Self-Development (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/05%3A_Socialization/5.02%3A_Theories_of_Self-Development"}], checked:"2026-11"},

   {id:"erving-goffman", title:"Erving Goffman", aka:["Goffman","dramaturgy","front stage","back stage","impression management","total institutions"], tags:["sociology","thinkers","interaction"],
    summary:"Canadian-born sociologist (1922–1982) who analyzed everyday interaction as performance and studied total institutions and stigma.",
    levels:{
     starter:[
      "Erving Goffman (1922–1982) was born in Mannville, Alberta, Canada, and studied sociology at the University of Chicago. He spent his career watching ordinary interaction very closely: how people greet, apologize, save face and manage embarrassment.",
      "His big idea, **dramaturgy**, compares social life to theater. We perform on a **front stage** for audiences, relax and prepare on a **back stage**, and use costumes, props and scripts to manage the impression we make.",
      "Goffman wasn’t saying people are fake. He was showing how much skilled, cooperative work goes into making everyday life run smoothly.",
      "Think of a job interview: the clothes, the handshake, the careful answers, then the relief of talking freely to a friend afterward. That is front stage and back stage."
     ],
     builder:[
      "Key works and concepts:",
      {table:[
        ["Work","Main ideas"],
        ["*The Presentation of Self in Everyday Life* (1956; revised 1959)","Dramaturgy, front and back stage, impression management, teams"],
        ["*Asylums* (1961)","Total institutions and how they strip and rebuild identity"],
        ["*Stigma* (1963)","How people manage “spoiled” identities"],
        ["*Interaction Ritual* (1967)","Face-work: how people protect their own and others’ dignity"],
        ["*Frame Analysis* (1974)","How people organize their experience of what is going on"]
      ]},
      "His PhD (Chicago, 1953) was based on fieldwork on Unst in the Shetland Islands, where he observed island social life, including a hotel’s front and back regions.",
      "Sociologists use Goffman to study service work, medicine, online self-presentation, stigma and the ritual side of everyday life.",
      "Other key ideas: **teams** (people who cooperate to sustain a performance, like restaurant staff), **face** (the positive image a person claims in an interaction) and **face-work** (the tact people use to save their own and others’ face, such as pretending not to notice a mistake).",
      "Goffman’s method was close observation: he watched and noted small details of conduct that most people never consciously notice, then built concepts that let others see them too.",
      "His writing is famously readable, full of examples from hotels, hospitals, stores and casinos."
     ],
     pro:[
      "Goffman’s *Asylums* drew on participant observation in a large US psychiatric hospital in the mid-1950s and became influential in debates about institutional care and deinstitutionalization. *Stigma* shaped research on disability, mental illness and health (see [[stigma]]).",
      "He was elected president of the American Sociological Association but was too ill to deliver his presidential address, “The Interaction Order”, which was published in 1983, after his death in November 1982.",
      "Critiques:",
      {list:[
        "**Cynicism?** Some readers find the dramaturgical image too calculating; defenders note Goffman stressed sincere performances too.",
        "**Power and structure.** Critics argue he described interaction brilliantly but said little about class, the economy or the state.",
        "**Method.** His evidence mixed fieldwork, novels, etiquette books and anecdotes, making his claims hard to test systematically.",
        "**Gender.** *Gender Advertisements* (1979) is valued but debated for how far ads reveal real gender relations."
      ]},
      "Legacy: one of the most cited sociologists, Goffman influenced conversation analysis, studies of self-presentation on social media, and research on total institutions and stigma.",
      "His concepts, such as front stage, stigma and total institution, have passed into everyday language and other fields, from nursing education to user-interface design, which is unusual for a sociologist and a measure of how much he made visible."
     ]
    },
    related:["status-roles","social-construction-of-reality","george-herbert-mead","agents-of-socialization","symbolic-interactionism"],
    read:[{book:"soc", where:"Chapter 4, Section 4.3 “Social Constructions of Reality” (Goffman and the presentation of self)"}],
    sources:[{t:"American Sociological Association: Erving Manual Goffman", url:"https://www.asanet.org/erving-manual-goffman/"},{t:"OpenStax Introduction to Sociology 3e, 4.3 Social Constructions of Reality (LibreTexts mirror)", url:"https://socialsci.libretexts.org/Bookshelves/Sociology/Introduction_to_Sociology/Introductory_Sociology_3e_(OpenStax)/04%3A_Society_and_Social_Interaction/4.04%3A_Social_Constructions_of_Reality"}], checked:"2026-11"}
  ],
  terms:[
   {id:"material-culture", term:"Material culture", def:"The physical objects a group makes and uses, such as tools, clothing, buildings and phones.", codex:"culture"},
   {id:"nonmaterial-culture", term:"Nonmaterial culture", def:"The ideas of a culture: its values, beliefs, norms, symbols, language and the meanings attached to objects.", codex:"culture"},
   {id:"cultural-universal", term:"Cultural universal", def:"A feature found in every known society, such as language, names, jokes or funeral rites, though its form varies from culture to culture.", codex:"culture"},
   {id:"norm", term:"Norm", def:"A shared expectation about how people should behave in a group or situation.", codex:"norms"},
   {id:"formal-norm", term:"Formal norm", def:"A written rule enforced by an organization or the state, such as a law or a school regulation.", codex:"norms"},
   {id:"informal-norm", term:"Informal norm", def:"An unwritten rule that people widely follow, such as not standing too close to strangers.", codex:"norms"},
   {id:"folkway", term:"Folkway", def:"An everyday custom with little moral weight, such as how to greet someone. Breaking it brings mild disapproval.", codex:"norms"},
   {id:"more", term:"Mores", def:"Norms that express a group’s sense of right and wrong, such as honesty. Breaking them brings strong disapproval. Pronounced “mor-ays”; the singular is “mos”.", codex:"norms"},
   {id:"law", term:"Law (as a norm)", def:"A formal norm written and enforced by the state, with official penalties for breaking it.", codex:"norms"},
   {id:"sanction", term:"Sanction", def:"A reaction that rewards following a norm (positive) or punishes breaking it (negative). Sanctions can be informal, like a smile or frown, or formal, like an award or fine.", codex:"norms"},
   {id:"value", term:"Value", def:"A culture’s shared standard of what is good, right or important, such as honesty or family loyalty.", codex:"values-beliefs"},
   {id:"belief", term:"Belief", def:"Something people in a culture hold to be true, such as “education leads to a better life”.", codex:"values-beliefs"},
   {id:"symbol", term:"Symbol", def:"Anything that stands for something else by shared agreement, such as a flag, a ring or a gesture.", codex:"symbols-language"},
   {id:"language", term:"Language", def:"A system of symbols (spoken, written or signed) used to communicate and to pass culture on.", codex:"symbols-language"},
   {id:"sapir-whorf", term:"Sapir–Whorf hypothesis", def:"The idea that language shapes thought. The strong form (language determines thought) is rejected; a weak form (language influences some perception and memory) has some support.", codex:"symbols-language"},
   {id:"ethnocentrism", term:"Ethnocentrism", def:"Judging other cultures by the standards of your own and assuming your own way is normal or best.", codex:"ethnocentrism-relativism"},
   {id:"cultural-relativism", term:"Cultural relativism", def:"Trying to understand a cultural practice by the standards and circumstances of the culture it belongs to, before judging it.", codex:"ethnocentrism-relativism"},
   {id:"culture-shock", term:"Culture shock", def:"The disorientation and stress of being surrounded by unfamiliar cultural norms, for example after moving abroad.", codex:"ethnocentrism-relativism"},
   {id:"xenocentrism", term:"Xenocentrism", def:"Believing another culture is superior to your own; the reverse of ethnocentrism.", codex:"ethnocentrism-relativism"},
   {id:"cultural-imperialism", term:"Cultural imperialism", def:"The deliberate imposition of one culture’s values, language or practices on another, as in many colonial policies.", codex:"ethnocentrism-relativism"},
   {id:"high-culture", term:"High culture", def:"Cultural forms associated with a society’s elite, often costly and prestigious, such as opera or ballet.", codex:"subculture-counterculture"},
   {id:"popular-culture", term:"Popular culture", def:"The widely shared culture of the mainstream, spread through commercial and social media, such as pop music or football.", codex:"subculture-counterculture"},
   {id:"subculture", term:"Subculture", def:"A group within a society with its own distinctive norms, style or language that still takes part in mainstream life.", codex:"subculture-counterculture"},
   {id:"counterculture", term:"Counterculture", def:"A group that rejects some of the major values and norms of the wider culture and promotes alternatives.", codex:"subculture-counterculture"},
   {id:"diffusion", term:"Diffusion", def:"The spread of objects, ideas or practices from one culture or group to another.", codex:"cultural-change"},
   {id:"cultural-lag", term:"Cultural lag", def:"The gap when material culture (technology) changes faster than the norms and laws that govern it. Term coined by William F. Ogburn in 1922.", codex:"cultural-change"},
   {id:"globalization", term:"Globalization", def:"The growing interconnection of the world’s economies, governments and cultures through trade, migration, travel and media.", codex:"cultural-change"},
   {id:"glocalization", term:"Glocalization", def:"Adapting global products and ideas to local cultures, and local cultures reaching global audiences. Popularized by the sociologist Roland Robertson.", codex:"cultural-change"},
   {id:"social-construction", term:"Social construction", def:"The process by which people collectively create things such as money, borders or institutions through shared habits and agreements. Constructed does not mean unreal.", codex:"social-construction-of-reality"},
   {id:"thomas-theorem", term:"Thomas theorem", def:"“If men define situations as real, they are real in their consequences” (W. I. Thomas and Dorothy Swaine Thomas, 1928).", codex:"social-construction-of-reality"},
   {id:"self-fulfilling-prophecy", term:"Self-fulfilling prophecy", def:"A false belief that leads people to act in ways that make it come true. An example is a rumor causing a run on a sound bank (Robert K. Merton).", codex:"social-construction-of-reality"},
   {id:"mechanical-solidarity", term:"Mechanical solidarity", def:"Durkheim’s term for social unity based on people being alike, sharing the same work, beliefs and values; typical of small traditional societies.", codex:"emile-durkheim"},
   {id:"organic-solidarity", term:"Organic solidarity", def:"Durkheim’s term for social unity based on people being different and depending on each other’s specialized work; typical of modern societies.", codex:"emile-durkheim"},
   {id:"alienation", term:"Alienation", def:"Marx’s term for workers being cut off from what they make and from control over how they work. They are also cut off from each other and from their own potential.", codex:"karl-marx"},
   {id:"rationalization", term:"Rationalization", def:"Weber’s term for the growing organization of social life around efficiency, rules and calculation rather than tradition or emotion.", codex:"max-weber"},
   {id:"status", term:"Status", def:"A recognized social position, such as student, parent or nurse, with the rights and responsibilities attached to it.", codex:"status-roles"},
   {id:"ascribed-status", term:"Ascribed status", def:"A status you don’t choose, such as your age or the family you were born into.", codex:"status-roles"},
   {id:"achieved-status", term:"Achieved status", def:"A status gained through your own actions or choices, such as graduate or electrician.", codex:"status-roles"},
   {id:"master-status", term:"Master status", def:"A status that overshadows a person’s others and shapes how people see them, such as fame or a serious illness (Everett Hughes, 1945).", codex:"status-roles"},
   {id:"role", term:"Role", def:"The behavior expected of someone who holds a particular status.", codex:"status-roles"},
   {id:"role-conflict", term:"Role conflict", def:"Tension when the roles of two or more different statuses make incompatible demands, such as work and parenting.", codex:"status-roles"},
   {id:"role-strain", term:"Role strain", def:"Tension when a single status makes too many or contradictory demands, such as a teacher being both friendly and strict.", codex:"status-roles"},
   {id:"impression-management", term:"Impression management", def:"Goffman’s term for the ways people try to control how others see them, through appearance, props, words and behavior.", codex:"erving-goffman"},
   {id:"socialization", term:"Socialization", def:"The lifelong process through which people learn the norms, values, beliefs and roles of their society.", codex:"socialization"},
   {id:"self", term:"Self", def:"A person’s distinct sense of identity, which develops through social interaction.", codex:"self-development"},
   {id:"nature-nurture", term:"Nature versus nurture", def:"The debate over how much of who we are comes from genes (nature) and how much from our social environment (nurture). Most researchers now stress that the two interact.", codex:"socialization"},
   {id:"looking-glass-self", term:"Looking-glass self", def:"Charles Horton Cooley’s idea (1902) that we form our self-image from how we imagine others see and judge us.", codex:"self-development"},
   {id:"generalized-other", term:"Generalized other", def:"George Herbert Mead’s term for the shared expectations of society as a whole, which we learn to take into account.", codex:"george-herbert-mead"},
   {id:"agent-of-socialization", term:"Agent of socialization", def:"A person, group or institution that teaches us culture, such as family, peers, school, the workplace, religion, government or media.", codex:"agents-of-socialization"},
   {id:"peer-group", term:"Peer group", def:"A group of people similar in age and social status who share interests, such as school friends.", codex:"agents-of-socialization"},
   {id:"anticipatory-socialization", term:"Anticipatory socialization", def:"Preparing for a role before you hold it, such as a student nurse training in a hospital.", codex:"agents-of-socialization"},
   {id:"resocialization", term:"Resocialization", def:"Unlearning old norms and behaviors and learning new ones, for example after migrating or entering the military.", codex:"agents-of-socialization"},
   {id:"total-institution", term:"Total institution", def:"Goffman’s term (1961) for a place where people live cut off from wider society. One authority controls daily life there, as in a prison or a military training camp.", codex:"agents-of-socialization"},
   {id:"primary-group", term:"Primary group", def:"A small, close, long-lasting group based on personal and emotional ties, such as a family or close friends.", codex:"groups"},
   {id:"secondary-group", term:"Secondary group", def:"A larger, more impersonal group organized around a task or goal, such as a class or a workplace team.", codex:"groups"},
   {id:"in-group", term:"In-group", def:"A group you belong to and feel loyal to.", codex:"groups"},
   {id:"out-group", term:"Out-group", def:"A group you don’t belong to and may see as “them”, sometimes with rivalry or hostility.", codex:"groups"},
   {id:"reference-group", term:"Reference group", def:"A group you use as a standard to judge yourself, whether or not you belong to it.", codex:"groups"},
   {id:"dyad", term:"Dyad", def:"A two-person group: intimate, but it ends if either person leaves.", codex:"groups"},
   {id:"triad", term:"Triad", def:"A three-person group: more stable than a dyad, but open to mediation and two-against-one coalitions.", codex:"groups"},
   {id:"conformity", term:"Conformity", def:"The extent to which people go along with group norms and expectations.", codex:"conformity"},
   {id:"groupthink", term:"Groupthink", def:"Irving Janis’s term (1972) for poor decisions made by close-knit groups when the wish for agreement overrides realistic judgment.", codex:"conformity"},
   {id:"formal-organization", term:"Formal organization", def:"A large secondary group deliberately organized to achieve goals, such as a company, hospital or charity. Etzioni classified them as normative, coercive or utilitarian.", codex:"bureaucracy"},
   {id:"bureaucracy", term:"Bureaucracy", def:"A formal organization run through a hierarchy of authority, specialized jobs, written rules and impersonal treatment (Max Weber’s ideal type).", codex:"bureaucracy"},
   {id:"iron-rule-of-oligarchy", term:"Iron rule of oligarchy", def:"Robert Michels’ idea (1911) that large organizations tend to be controlled by a small group of leaders. Also called the iron law of oligarchy.", codex:"bureaucracy"},
   {id:"mcdonaldization", term:"McDonaldization", def:"George Ritzer’s term (1993) for the spread of fast-food principles (efficiency, calculability, predictability and control) through society.", codex:"mcdonaldization"},
   {id:"ideal-culture", term:"Ideal culture and real culture", def:"Ideal culture is what a society says it values. Real culture is what people actually do. The gap between them is often worth studying.", codex:"values-beliefs"},
   {id:"innovation", term:"Innovation", def:"Anything new that enters a culture. It comes from invention (combining existing things into something new) or discovery (finding something that already existed).", codex:"cultural-change"},
   {id:"homogenization", term:"Homogenization", def:"The view that globalization makes cultures more and more alike, often following a Western, commercial model.", codex:"cultural-change"},
   {id:"front-stage", term:"Front stage", def:"Goffman’s term for a setting where people perform a role for an audience, such as a server talking to diners.", codex:"erving-goffman"},
   {id:"back-stage", term:"Back stage", def:"Goffman’s term for a setting out of the audience’s view, where people prepare, relax and drop their performance.", codex:"erving-goffman"},
   {id:"significant-other", term:"Significant other", def:"In Mead’s theory, a person who is especially important in a child’s early learning, such as a parent or caregiver.", codex:"george-herbert-mead"},
   {id:"degradation-ceremony", term:"Degradation ceremony", def:"A process on entry to a total institution that strips away a person’s old identity, for example by taking their clothes and belongings and giving them a uniform or a number.", codex:"agents-of-socialization"},
   {id:"aggregate", term:"Aggregate", def:"People who are in the same place at the same time but don’t interact or share an identity, such as a line at a bus stop.", codex:"groups"},
   {id:"social-category", term:"Social category", def:"People who share a trait, such as an age or a birthplace, but have no ties to each other.", codex:"groups"},
   {id:"leadership-style", term:"Leadership style", def:"The way a leader guides a group. Kurt Lewin’s studies named three: democratic, laissez-faire (hands-off) and authoritarian.", codex:"groups"},
   {id:"obedience", term:"Obedience", def:"Doing what a person in authority tells you to do. It differs from conformity, which is going along with equals in a group.", codex:"conformity"},
   {id:"ideal-type", term:"Ideal type", def:"Max Weber’s name for a simplified model that lists the main features of something, such as bureaucracy, so real cases can be compared with it. It doesn’t mean the best kind.", codex:"bureaucracy"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"e2u2-q01", lesson:"e2u2-l1", level:1, q:"Which of these is an example of **nonmaterial** culture?", options:[
     {t:"The belief that guests should be offered food when they arrive", ok:true, why:"Beliefs and norms are ideas, so they are nonmaterial culture."},
     {t:"A cooking pot used for family meals", why:"A pot is a physical object: material culture."},
     {t:"A cell phone", why:"A phone is a physical object: material culture. The norms about using it are nonmaterial."},
     {t:"A national flag made of cloth", why:"The cloth flag is material. What it symbolizes is nonmaterial, but the object itself is material culture."}
   ]},
   {id:"e2u2-q02", lesson:"e2u2-l6", level:2, q:"At a formal dinner, Kenji starts eating before the host has sat down. A few guests glance at him but say nothing, and he feels a bit awkward. What kind of norm did he break?", options:[
     {t:"A folkway", ok:true, why:"A dining custom with little moral weight, enforced by mild, informal reactions, is a folkway."},
     {t:"One of the mores", why:"Mores carry strong moral weight, and breaking them brings outrage or shame. Starting a meal too early brings only mild awkwardness."},
     {t:"A law", why:"No law says when guests may start eating. Laws are written and enforced by the state."},
     {t:"A formal sanction", why:"A sanction is a reaction to behavior, not a norm. And nothing official happened here."}
   ]},
   {id:"e2u2-q03", lesson:"e2u2-l1", level:1, q:"What is the difference between a value and a belief?", options:[
     {t:"A value is about what is good; a belief is about what is true", ok:true, why:"A value is what a culture considers good or important; a belief is what it holds to be true. Values answer “what matters?”; beliefs answer “how does the world work?”."},
     {t:"A value is written down; a belief is unwritten", why:"That describes formal versus informal norms, not values versus beliefs."},
     {t:"Values are religious; beliefs are scientific", why:"Both values and beliefs can be religious or secular. The difference is about goodness versus truth."},
     {t:"There is no difference; sociologists use them interchangeably", why:"Sociologists distinguish them, because they play different roles in supporting norms."}
   ]},
   {id:"e2u2-q04", lesson:"e2u2-l1", level:1, q:"Which statement about the Sapir–Whorf hypothesis best matches current evidence?", options:[
     {t:"Language has some effects on perception but doesn’t limit thought.", ok:true, why:"Language can influence some aspects of perception and memory, but it doesn’t determine what people are able to think. This is the weak version, supported by studies such as the 2007 Russian blues experiment."},
     {t:"People cannot think about anything their language has no word for.", why:"That is the strong (determinist) form, which most researchers reject: people learn new concepts and translate ideas all the time."},
     {t:"Language has no connection at all with thought.", why:"Too strong in the other direction. Experiments show some specific, modest effects."},
     {t:"Sapir and Whorf proved it together in a joint experiment.", why:"They never published a joint hypothesis or experiment. The label was applied to their ideas later."}
   ]},
   {id:"e2u2-q05", lesson:"e2u2-l6", level:2, q:"A city inspector fines Priya’s café for leaving trash bags on the sidewalk overnight, which a written city rule forbids. What kind of sanction is this?", options:[
     {t:"Negative and formal", ok:true, why:"It is a penalty (negative) given through written rules by an official body (formal)."},
     {t:"Negative and informal", why:"Informal sanctions are unofficial reactions like frowns or gossip. This fine follows written rules."},
     {t:"Positive and formal", why:"Positive sanctions reward behavior. A fine punishes it."},
     {t:"It isn’t a sanction because it’s only money", why:"Fines and fees are classic formal sanctions."}
   ]},
   {id:"e2u2-q06", lesson:"e2u2-l7", level:3, q:"Amara moves to a new country for study. After two exciting weeks, she starts feeling tired and irritable, and thinks local customs are “inefficient” compared with home. Which pair of concepts best describes what is happening?", options:[
     {t:"Culture shock, with some ethnocentric judgments", ok:true, why:"The frustration that follows the first excitement is culture shock. Judging local customs by home standards is ethnocentrism, a common sign of that phase."},
     {t:"Xenocentrism and cultural relativism", why:"Xenocentrism is preferring another culture to your own; she is doing the opposite. Cultural relativism would mean understanding local customs on their own terms."},
     {t:"Material and nonmaterial culture", why:"These are the two sides of any culture, not one person’s experience of adjusting to a new one."},
     {t:"Folkways and mores", why:"These are kinds of norms. They don’t describe how a newcomer feels and reacts."}
   ]},
   {id:"e2u2-q07", lesson:"e2u2-l7", level:2, q:"At a conference, Dmitri praises every speaker from abroad and assumes the local researchers have nothing useful to say, before he has heard them. Which concept fits?", options:[
     {t:"Xenocentrism", ok:true, why:"Assuming that another culture’s people or work are better than your own, without looking closely, is xenocentrism."},
     {t:"Ethnocentrism", why:"Ethnocentrism favors your own culture. Dmitri favors foreign speakers over his own."},
     {t:"Cultural relativism", why:"Relativism means understanding practices in their own setting. Dmitri is ranking, not understanding."},
     {t:"Culture shock", why:"Culture shock is stress from living among unfamiliar norms. Dmitri is at home and simply prefers outsiders."}
   ]},
   {id:"e2u2-q08", lesson:"e2u2-l7", level:3, q:"An anthropologist studies a community where newly married couples live with the husband’s parents. She first learns how this shares farm work and care for older relatives. Later, using interviews, she reports that some young wives say they feel isolated. Has she abandoned cultural relativism?", options:[
     {t:"No. She understood the practice in its setting first, then reported evidence.", ok:true, why:"Cultural relativism is a method: understand first. It doesn’t forbid reporting effects afterward, especially when the evidence comes from people inside the community."},
     {t:"Yes. Cultural relativism means a researcher may only describe a practice, never evaluate it.", why:"That confuses relativism as a method with the moral claim that no practice can ever be judged. Sociologists report problems all the time."},
     {t:"Yes, because only people from the community may study it.", why:"Relativism is about how you interpret practices, not about who is allowed to study them."},
     {t:"No, because researchers are supposed to be ethnocentric.", why:"Ethnocentrism is exactly what relativism tries to avoid."}
   ]},
   {id:"e2u2-q09", lesson:"e2u2-l6", level:2, q:"Driving on the left in Japan and on the right in Brazil are both enforced by law, yet neither choice is morally better. What does this show?", options:[
     {t:"A formal law can carry little moral weight.", ok:true, why:"Formality (written and enforced) and moral weight are separate dimensions. Rules about which side of the road to drive on are formal but morally neutral conventions."},
     {t:"All laws are mores, so they carry moral weight.", why:"Some laws express mores (against theft), but this example shows laws without moral content."},
     {t:"Laws are always folkways.", why:"Laws are formal norms; folkways are informal customs. They are different categories."},
     {t:"Norms are the same everywhere.", why:"The example shows the opposite: the same kind of rule differs between countries."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"e2u2-q10", lesson:"e2u2-l2", level:1, q:"What distinguishes a counterculture from a subculture?", options:[
     {t:"A counterculture rejects mainstream values; a subculture doesn’t.", ok:true, why:"A counterculture rejects major values and norms of the wider culture. A subculture adds its own layer but still takes part in mainstream life. The key difference is rejection versus participation with a distinctive identity."},
     {t:"A counterculture is always violent; a subculture is peaceful.", why:"Many countercultures are peaceful. What defines them is rejecting mainstream values, not violence."},
     {t:"A subculture is larger than a counterculture.", why:"Size doesn’t define either. Both can be large or small."},
     {t:"A subculture is high culture; a counterculture is popular culture.", why:"High and popular culture are a separate distinction, about prestige and mainstream reach."}
   ]},
   {id:"e2u2-q11", lesson:"e2u2-l8", level:1, q:"According to William F. Ogburn (1922), what is cultural lag?", options:[
     {t:"The gap when technology changes faster than the norms and laws that govern it", ok:true, why:"Ogburn saw that material culture often moves faster than the nonmaterial culture that is meant to guide it."},
     {t:"The time it takes a traveler to recover from culture shock", why:"That is adjustment to culture shock, a different idea about individuals."},
     {t:"When a culture refuses to adopt any new technology", why:"Cultural lag is about norms falling behind technology that has already arrived. It is not about refusing technology."},
     {t:"When one culture copies another’s products", why:"Spreading from one culture to another is diffusion."}
   ]},
   {id:"e2u2-q12", lesson:"e2u2-l8", level:2, q:"Doorbells with cameras become common in a city. They record the street and neighbors’ front doors, and people post clips online. There are no clear rules or shared norms about this yet, and neighbors argue about privacy. What is this an example of?", options:[
     {t:"Cultural lag", ok:true, why:"The material culture (camera doorbells) has changed faster than the nonmaterial culture (rules and norms) needed to govern it."},
     {t:"Counterculture", why:"No group is rejecting mainstream values here. The problem is missing rules for a new technology."},
     {t:"Cultural relativism", why:"Relativism is understanding another culture by its own standards. This is about rules lagging behind technology."},
     {t:"High culture", why:"High culture refers to elite cultural forms such as opera. It has nothing to do with this situation."}
   ]},
   {id:"e2u2-q13", lesson:"e2u2-l8", level:1, q:"Which is an example of **discovery** rather than invention?", options:[
     {t:"Scientists find a fever-lowering compound in a plant", ok:true, why:"The compound already existed in a plant long used in folk remedies. Revealing it is discovery."},
     {t:"An engineer combines a bicycle and a battery to build an e-bike", why:"Combining existing things into something new is invention."},
     {t:"A designer creates a new app by combining maps and payments", why:"Combining existing tools into a new product is invention."},
     {t:"A recipe spreads from one country to another", why:"Spreading between cultures is diffusion, not discovery."}
   ]},
   {id:"e2u2-q14", lesson:"e2u2-l8", level:2, q:"Sushi spread from Japan to many countries. Along the way, restaurants created new versions, such as rolls with avocado or cream cheese. Which process does this show best?", options:[
     {t:"Diffusion, with local reworking", ok:true, why:"A food spreading to other cultures is diffusion. Changing it to fit local tastes shows that diffusion is rarely exact copying."},
     {t:"Discovery", why:"Discovery is finding something that already existed but wasn’t known. Sushi was well known in Japan; it spread."},
     {t:"Cultural lag", why:"Cultural lag is norms trailing behind technology, not a food spreading between cultures."},
     {t:"Xenocentrism", why:"Xenocentrism is believing another culture is better. Eating or adapting a foreign dish doesn’t require that belief."}
   ]},
   {id:"e2u2-q15", lesson:"e2u2-l8", level:3, q:"A columnist writes: “K-pop proves globalization is making every culture American.” Which answer is best from a sociological view?", options:[
     {t:"K-pop shows hybridity: Korean traditions blended with global styles.", ok:true, why:"It blends Korean language and performance traditions with global styles. It also flows outward from Korea to the world. K-pop is a standard example of hybridity and of non-Western culture reaching global audiences. This challenges simple homogenization claims."},
     {t:"The columnist is right: K-pop is identical to American pop music.", why:"K-pop draws on global pop, but it has distinctive Korean language, performance and industry features. Identical is an overstatement."},
     {t:"K-pop is a counterculture, so it has nothing to do with globalization.", why:"K-pop is mainstream popular culture, and it is very much a product of globalization."},
     {t:"Globalization only affects economies, not culture.", why:"Globalization clearly affects culture; the debate is about *how*, not whether."}
   ]},
   {id:"e2u2-q16", lesson:"e2u2-l2", level:2, q:"Shakespeare’s plays were cheap popular entertainment in his time, but today they are often treated as high culture. What does this show?", options:[
     {t:"The line between high and popular culture is a social label that changes.", ok:true, why:"The plays didn’t change; how society regards them did. The label is a social judgment."},
     {t:"Old plays become high culture once enough time passes, whatever people think of them.", why:"Age doesn’t determine the label: many old forms remain popular, and new forms can gain prestige."},
     {t:"Popular culture is always lower quality.", why:"If quality fixed the label, the same plays couldn’t move between categories."},
     {t:"Shakespeare is a counterculture.", why:"Counterculture means rejecting mainstream values. This is about prestige, not rejection."}
   ]},
   {id:"e2u2-q17", lesson:"e2u2-l8", level:1, q:"What does **glocalization** describe?", options:[
     {t:"Global and local cultures adapting to and shaping each other", ok:true, why:"Global products and ideas are adapted to local cultures, and local cultures reach global audiences. The term, made popular by Roland Robertson, stresses that global and local shape each other."},
     {t:"The complete disappearance of local cultures under global ones", why:"That describes the strongest homogenization claim, which glocalization challenges."},
     {t:"A country closing its borders to foreign products", why:"That is protectionism or isolation, not glocalization."},
     {t:"The spread of high culture to the elite", why:"Glocalization concerns global–local adaptation, not class-based culture."}
   ]},
   {id:"e2u2-q18", lesson:"e2u2-l2", level:3, q:"Fatima notices that a punk-style jacket that once signaled rebellion is now sold in a chain store at the shopping mall. Which idea best explains this?", options:[
     {t:"The mainstream market has absorbed a subcultural style.", ok:true, why:"Selling the style as a product weakens its oppositional meaning. Commodification of rebellious styles is a well-documented process in the study of subcultures."},
     {t:"The chain store has become a counterculture.", why:"Selling a style doesn’t mean rejecting mainstream values; the store is part of the mainstream."},
     {t:"Punk has become high culture, so elite stores now sell it.", why:"A mass-market store is popular culture, not elite high culture."},
     {t:"The jacket has become cultural capital.", why:"Cultural capital is knowledge of prestigious culture that signals status. A jacket in a chain store shows a style moving into the mass market."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"e2u2-q19", lesson:"e2u2-l3", level:1, q:"Which type of society relies mainly on herding domesticated animals?", options:[
     {t:"Pastoral", ok:true, why:"Pastoral societies, such as Maasai cattle herders or Sámi reindeer herders, live mainly from herds."},
     {t:"Horticultural", why:"Horticultural societies grow crops in small plots with hand tools."},
     {t:"Hunter-gatherer", why:"Hunter-gatherers rely on wild animals and plants, not domesticated herds."},
     {t:"Postindustrial", why:"Postindustrial societies are based on services and information."}
   ]},
   {id:"e2u2-q20", lesson:"e2u2-l3", level:2, q:"In a large city, Oluwaseun depends on farmers, truck drivers, software engineers and nurses he will never meet. Which concept from Durkheim describes how such a society holds together?", options:[
     {t:"Organic solidarity", ok:true, why:"Modern societies hold together because people depend on each other. They have specialized, different roles."},
     {t:"Mechanical solidarity", why:"Mechanical solidarity is unity based on people being alike. It is typical of small, traditional societies."},
     {t:"Alienation", why:"Alienation is Marx’s concept about workers being separated from their work. It is not about what holds society together."},
     {t:"Anomie", why:"Anomie is Durkheim’s word for a state where shared norms weaken. It describes what can go wrong, not what holds a society together."}
   ]},
   {id:"e2u2-q21", lesson:"e2u2-l9", level:1, q:"What does the Thomas theorem state?", options:[
     {t:"If people define situations as real, they are real in their consequences.", ok:true, why:"W. I. Thomas and Dorothy Swaine Thomas (1928): people act on their definitions of situations, and those actions have real effects."},
     {t:"Society is held together by shared values.", why:"That is closer to a functionalist idea about social order."},
     {t:"Workers are cut off from the products of their labor.", why:"That is Marx’s concept of alienation."},
     {t:"People in modern societies depend on each other’s different skills and jobs.", why:"That is Durkheim’s organic solidarity."}
   ]},
   {id:"e2u2-q22", lesson:"e2u2-l10", level:2, q:"Which is an **ascribed** status?", options:[
     {t:"Being someone’s younger sibling", ok:true, why:"Birth order isn’t chosen, so it is ascribed."},
     {t:"Being a licensed pilot", why:"Earned through training and tests: achieved."},
     {t:"Being an elected mayor", why:"Won through an election: achieved."},
     {t:"Being a university graduate", why:"Earned through study: achieved."}
   ]},
   {id:"e2u2-q23", lesson:"e2u2-l10", level:3, q:"Lucía is a principal. She must support her staff’s wellbeing while also enforcing strict new performance targets on them. Separately, her mother is in hospital on the day of a school inspection. Which is which?", options:[
     {t:"The staff dilemma is role strain; the hospital clash is role conflict.", ok:true, why:"Supporting and pressuring staff are both demands of one status (principal): role strain. Daughter and principal are two statuses with clashing demands: role conflict."},
     {t:"Both are role conflict.", why:"Only the second involves two different statuses. The first is tension inside one status."},
     {t:"Both are role strain.", why:"The hospital clash involves two statuses (daughter and principal), which makes it role conflict."},
     {t:"The staff dilemma is role conflict; the hospital clash is role strain.", why:"This reverses them. Conflict is between statuses; strain is within one."}
   ]},
   {id:"e2u2-q24", lesson:"e2u2-l10", level:2, q:"After winning an international award, a novelist finds that people introduce her only as “the famous writer”, whatever the setting. Which concept fits?", options:[
     {t:"Master status", ok:true, why:"Fame has become the status that overshadows all her others in how people see her."},
     {t:"Role strain", why:"Role strain is tension within one status’s demands, not how others perceive a person."},
     {t:"Ascribed status", why:"An award is earned, so the status is achieved. The point is that it dominates the others."},
     {t:"Mechanical solidarity", why:"Mechanical solidarity describes how traditional societies are held together. It is not about one person’s status."}
   ]},
   {id:"e2u2-q25", lesson:"e2u2-l13", level:2, q:"A call-center worker follows a fixed script, has every call timed and has no say in how the work is organized. Which pair of concepts best describes this job?", options:[
     {t:"Weber’s rationalization and Marx’s alienation", ok:true, why:"The job is organized for speed and counting (rationalization). It takes away the worker’s control over the process (alienation)."},
     {t:"Mechanical solidarity and xenocentrism", why:"Mechanical solidarity is about likeness in traditional societies. Xenocentrism is liking other cultures better. Neither describes the job."},
     {t:"Cultural lag and diffusion", why:"These concern cultural change, not the organization of work."},
     {t:"Ascribed status and folkways", why:"Neither explains the scripted, timed, controlled nature of the work."}
   ]},
   {id:"e2u2-q26", lesson:"e2u2-l10", level:1, q:"In Goffman’s dramaturgy, what is the **back stage**?", options:[
     {t:"Where people relax and drop their performance for others", ok:true, why:"People relax, prepare and drop the performance they give to audiences. Back stage is out of the audience’s sight, like a restaurant kitchen or a staff room."},
     {t:"The place where the main performance for an audience happens", why:"That is the front stage."},
     {t:"A status that you are born into", why:"That is an ascribed status. Back stage is a place out of the audience’s view."},
     {t:"The audience watching a performance", why:"The audience watches the front stage. Back stage is where performers are away from the audience."}
   ]},
   {id:"e2u2-q27", lesson:"e2u2-l9", level:3, q:"Someone says: “Money is socially constructed, so it isn’t real.” What is the best reply?", options:[
     {t:"Money rests on shared agreement, which has real effects.", ok:true, why:"People collectively agree to treat money as valuable. That agreement has very real consequences, so constructed does not mean unreal. Berger and Luckmann’s point is that constructed institutions become objective realities that shape lives."},
     {t:"They’re right: anything socially constructed can be ignored.", why:"Try ignoring rent or prices. Constructed institutions constrain people as firmly as physical facts."},
     {t:"Money is not socially constructed; it is a natural object.", why:"Banknotes are paper and bank balances are data. Their value depends entirely on shared agreement."},
     {t:"Only physical objects can be real.", why:"Laws, languages and institutions are not physical objects but clearly have real effects."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"e2u2-q28", lesson:"e2u2-l4", level:1, q:"What is socialization?", options:[
     {t:"The lifelong process of learning a society’s norms, values, beliefs and roles", ok:true, why:"Socialization starts at birth and continues through every life stage."},
     {t:"Making friends at school", why:"Peer friendships are one part of socialization, but the concept is much broader."},
     {t:"A political system based on shared ownership", why:"That describes socialism, an economic and political system."},
     {t:"Learning only in childhood", why:"Socialization goes on all through life, for example in new jobs or after a move to another country."}
   ]},
   {id:"e2u2-q29", lesson:"e2u2-l4", level:1, q:"In Mead’s theory, what is the **generalized other**?", options:[
     {t:"The shared expectations of society as a whole", ok:true, why:"A person learns to take these expectations into account. It is the final step in Mead’s account: seeing yourself from the viewpoint of the wider community."},
     {t:"A person’s closest family member", why:"Particular important people are significant others, not the generalized other."},
     {t:"The spontaneous, creative part of the self", why:"That is Mead’s “I”."},
     {t:"A child’s best friend at school", why:"A friend is one particular person. The generalized other is the view of society as a whole."}
   ]},
   {id:"e2u2-q30", lesson:"e2u2-l4", level:2, q:"A four-year-old puts on a coat and announces, “I’m Mommy going to work,” copying her mother’s words and actions. Which of Mead’s stages is she in?", options:[
     {t:"The play stage", ok:true, why:"Taking the role of one particular other person in pretend play is Mead’s play stage."},
     {t:"The game stage", why:"The game stage involves understanding many roles at once and the rules connecting them, as in a team sport."},
     {t:"The preparatory stage", why:"The preparatory stage is imitation without understanding of roles. Announcing a role shows she is taking it on."},
     {t:"The generalized other", why:"Taking the viewpoint of society as a whole comes later."}
   ]},
   {id:"e2u2-q31", lesson:"e2u2-l4", level:3, q:"A website says: “Twins separated at birth both became firefighters, which proves careers are genetic.” What is the main problem with this claim?", options:[
     {t:"One case can’t establish a general rule about careers.", ok:true, why:"You need large studies with comparison groups. Even those estimate contributions, not total causes. Single cases are weak evidence. Twin studies describe variation in populations, not fixed destinies."},
     {t:"Twins can never be studied scientifically, so the story means nothing.", why:"Twin studies are a legitimate method. The problem is drawing a sweeping conclusion from one case."},
     {t:"Careers are entirely random.", why:"That is a different overclaim. Careers reflect many social and personal factors."},
     {t:"Firefighting is a folkway.", why:"Irrelevant: folkways are customs, and this question is about evidence."}
   ]},
   {id:"e2u2-q32", lesson:"e2u2-l4", level:2, q:"Why is the Bucharest Early Intervention Project stronger evidence about the effects of care than single cases of children raised in isolation?", options:[
     {t:"Children were randomly assigned to different types of care.", ok:true, why:"Children went either to foster care or institutional care, so differences can be linked to the type of care. Random assignment rules out many other explanations that single cases can’t."},
     {t:"It studied only one child, in great detail, over many years.", why:"It studied 136 children; studying one child would be a case study, which is weaker for causal claims."},
     {t:"It involved no children at all, only animals.", why:"It studied children in Romanian institutions. Harlow’s studies used monkeys."},
     {t:"It proved that genes don’t matter.", why:"It showed that care environments matter a lot; it didn’t claim genes are irrelevant."}
   ]},
   {id:"e2u2-q33", lesson:"e2u2-l11", level:2, q:"Teachers praise students for being punctual, quiet and obedient, though none of these is on the official syllabus. What is this called?", options:[
     {t:"The hidden curriculum", ok:true, why:"Schools teach norms and values informally alongside formal subjects."},
     {t:"Anticipatory socialization", why:"That is preparing for a future role. The hidden curriculum is the unofficial teaching of norms in school."},
     {t:"A total institution", why:"Ordinary day schools don’t cut students off from wider society under total control."},
     {t:"Cultural lag", why:"Cultural lag concerns norms trailing technology."}
   ]},
   {id:"e2u2-q34", lesson:"e2u2-l11", level:3, q:"On his first day in prison, Tomás’s own clothes and belongings are taken. He gets a uniform and an ID number, and staff set every hour of his day. Which concepts fit best?", options:[
     {t:"Resocialization in a total institution, starting with a degradation ceremony", ok:true, why:"Stripping away the old identity on entry (a degradation ceremony) starts resocialization in a total institution, where one authority controls daily life."},
     {t:"Anticipatory socialization by his peer group", why:"He is not preparing for a future role; he is being remade inside one. And staff, not friends, are doing it."},
     {t:"Cultural relativism and diffusion", why:"These concern understanding cultures and the spread of practices, not a change of identity inside an institution."},
     {t:"The looking-glass self and the play stage", why:"These describe self-image and childhood development, not the remaking of identity in an institution."}
   ]},
   {id:"e2u2-q35", lesson:"e2u2-l11", level:2, q:"Before moving abroad for a new job, Sione takes language classes and watches videos about daily life in his new city. What is this?", options:[
     {t:"Anticipatory socialization", ok:true, why:"Preparing for a role, and a way of life, before you have it is anticipatory socialization."},
     {t:"Resocialization", why:"Resocialization replaces old norms after a big change. Sione hasn’t moved yet; he is preparing."},
     {t:"A degradation ceremony", why:"That strips away an old identity on entry to a total institution. Sione is choosing to learn."},
     {t:"Role strain", why:"Role strain is tension within the demands of one status, not preparing for a new one."}
   ]},
   {id:"e2u2-q36", lesson:"e2u2-l4", level:1, q:"What did Carol Gilligan argue in *In a Different Voice* (1982)?", options:[
     {t:"Kohlberg’s male-based theory overlooked a care perspective.", ok:true, why:"Gilligan argued for a care perspective, based on relationships and duty to others, alongside justice. She also criticized Kohlberg’s all-male samples."},
     {t:"Moral reasoning is entirely genetic and can’t be changed by upbringing.", why:"Gilligan focused on socialization and perspectives, not genetics."},
     {t:"Babies need comfort and contact as well as food.", why:"That is what Harlow’s monkey studies suggested, not Gilligan’s argument."},
     {t:"The self has an “I” and a “me”.", why:"That is Mead’s theory."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"e2u2-q37", lesson:"e2u2-l5", level:1, q:"Which is a **primary** group?", options:[
     {t:"A group of close friends who have supported each other for years", ok:true, why:"Small, long-lasting and emotionally close: a primary group."},
     {t:"Passengers who wait at the same bus stop every morning on their way to work", why:"They don’t interact or share identity: an aggregate, not a group."},
     {t:"A company’s accounts department", why:"Organized around tasks: a secondary group."},
     {t:"Everyone born in the same year", why:"Sharing a trait without connection makes a category, not a group."}
   ]},
   {id:"e2u2-q38", lesson:"e2u2-l5", level:2, q:"A young doctor judges her own success by comparing herself with senior consultants she admires. For her, the consultants are a…", options:[
     {t:"Reference group", ok:true, why:"A group you use as a standard to evaluate yourself is a reference group."},
     {t:"Out-group", why:"An out-group is one you don’t belong to and may feel rivalry toward. She admires them as a standard."},
     {t:"Primary group", why:"A primary group is a close emotional group like family. Admiration from a distance doesn’t make one."},
     {t:"Dyad", why:"A dyad is a two-person group."}
   ]},
   {id:"e2u2-q39", lesson:"e2u2-l5", level:2, q:"Two roommates always disagree about cleaning. When a third person moves in, she starts settling their disputes. What did Simmel say about this kind of change?", options:[
     {t:"A third person can settle disputes, but two can also team up against the third.", ok:true, why:"A triad allows a third person to mediate. It also lets two people team up against the third. Simmel noted that a third member brings new roles, such as the one who settles disputes, and new risks."},
     {t:"Adding a third person automatically turns a primary group into a secondary group.", why:"Primary or secondary depends on the type of bond, not on going from two to three people."},
     {t:"Triads are less stable than dyads.", why:"Simmel saw triads as more stable, since they survive one member withdrawing."},
     {t:"Group size has no effect on interaction.", why:"Simmel’s whole point was that size transforms interaction."}
   ]},
   {id:"e2u2-q40", lesson:"e2u2-l12", level:1, q:"In Asch’s conformity experiments, what most reduced conformity?", options:[
     {t:"One other person disagreeing with the majority", ok:true, why:"A single ally sharply reduced conformity, as did writing answers privately."},
     {t:"Making the lines harder to compare", why:"Asch made the correct answer obvious on purpose; harder tasks tend to increase conformity."},
     {t:"Adding more people who gave the wrong answer", why:"A larger unanimous majority does not reduce conformity."},
     {t:"Telling participants the study was about learning", why:"That was Milgram’s cover story, in a different study."}
   ]},
   {id:"e2u2-q41", lesson:"e2u2-l12", level:3, q:"In 2009, Jerry Burger repeated part of Milgram’s obedience study. He stopped at 150 volts and screened out people likely to be harmed by the stress. Why did he add these limits?", options:[
     {t:"To protect participants, following ethics rules that the Milgram debate helped shape", ok:true, why:"Right. Deception and distress in Milgram’s studies led to stricter rules on informed consent and harm. Burger’s limits let him study obedience while reducing stress."},
     {t:"Because giving higher shocks to real learners was illegal", why:"No real shocks were given, in either study. The learner was an actor."},
     {t:"Because Milgram’s results had been proven false", why:"Burger’s results were close to Milgram’s: about 70% were ready to continue past 150 volts."},
     {t:"To make people less likely to obey", why:"The limits were there to protect participants, not to change how many obeyed."}
   ]},
   {id:"e2u2-q42", lesson:"e2u2-l12", level:3, q:"A charity’s small board of old friends agrees quickly on every plan. They call outside critics “jealous”, and a member who doubts a risky investment says nothing to keep the peace. The investment loses most of the charity’s savings. Which concept best explains how the decision was made?", options:[
     {t:"Groupthink", ok:true, why:"A close group that values agreement over judgment, with self-censorship and dismissive views of outsiders, shows Janis’s signs of groupthink."},
     {t:"Cultural lag", why:"Cultural lag is norms trailing technology, not a flawed group decision."},
     {t:"Laissez-faire leadership", why:"A laissez-faire leader stays hands-off. The problem here is a close group that values agreement over careful judgment."},
     {t:"Organic solidarity", why:"Organic solidarity is how interdependent modern societies hold together."}
   ]},
   {id:"e2u2-q43", lesson:"e2u2-l13", level:2, q:"Kenji joins a hiking club because he loves the mountains; there is no pay. In Etzioni’s terms, what kind of organization is it?", options:[
     {t:"Normative", ok:true, why:"People join normative (voluntary) organizations for shared interests or values. The rewards are not material."},
     {t:"Utilitarian", why:"People join utilitarian organizations for pay or other material rewards, such as wages or qualifications."},
     {t:"Coercive", why:"Coercive organizations are ones people are forced into, such as prisons."},
     {t:"Total institution", why:"A total institution controls all of life under one authority. A hiking club doesn’t."}
   ]},
   {id:"e2u2-q44", lesson:"e2u2-l13", level:1, q:"Which is **not** one of the features of Weber’s ideal-type bureaucracy?", options:[
     {t:"Decisions based on personal friendships and family ties", ok:true, why:"Weber’s bureaucracy is impersonal. Decisions follow rules, not personal ties. This option says the opposite."},
     {t:"A hierarchy in which each office answers to a higher one", why:"A clear chain of command is one of Weber’s core features."},
     {t:"Explicit written rules that apply to everyone in the same way", why:"Standardized written rules are a core feature."},
     {t:"A clear division of labor", why:"Specialized roles are a core feature."}
   ]},
   {id:"e2u2-q45", lesson:"e2u2-l13", level:3, q:"A hospital starts rating doctors mainly by how many patients they see per hour, rather than how well the patients recover. Which principle of McDonaldization is this, and what risk does Ritzer warn about?", options:[
     {t:"Calculability; the irrationality of rationality", ok:true, why:"Judging by quantity over quality is calculability. Ritzer warns that such systems can give irrational results, such as rushed visits that bring patients back sicker."},
     {t:"Predictability; cultural lag", why:"Predictability means sameness everywhere. Cultural lag means technology moves faster than norms. Neither fits counting patients."},
     {t:"Control; groupthink", why:"Control replaces human judgment with rules or machines. Groupthink is a group decision problem. Counting patients is calculability."},
     {t:"Efficiency; the iron rule of oligarchy in large organizations", why:"Efficiency is the fastest route to a result, and oligarchy is power in a few hands. The key feature here is quantity over quality."}
   ]},
   /* ---- Added in the December 2026 redo ---- */
   {id:"e2u2-q46", lesson:"e2u2-l1", level:1, q:"What is the difference between culture and society?", options:[
     {t:"Society is the people who share a way of life; culture is that way of life.", ok:true, why:"Right. A society is a group of people living under shared rules; culture is their learned, shared way of life."},
     {t:"Culture means the arts, such as music and painting; society means everything else.", why:"In sociology, culture means a whole way of life, from greetings to beliefs, not only the arts."},
     {t:"Culture is inborn; society is learned.", why:"Culture is learned. Almost none of it is inborn."},
     {t:"They mean exactly the same thing.", why:"They are closely linked but different: one is the people, the other is their way of life."}
   ]},
   {id:"e2u2-q47", lesson:"e2u2-l1", level:2, q:"Language, personal names and funeral rites appear in every known society, but in very different forms. What are they called?", options:[
     {t:"Cultural universals", ok:true, why:"Features found in every known society are cultural universals. The category is universal; its content varies."},
     {t:"Ideal culture", why:"Ideal culture is what a society says it values. The question is about features found in every society."},
     {t:"Cultural relativism", why:"Cultural relativism is a way of understanding other cultures in their own context. The question is about features found in every society."},
     {t:"Real culture", why:"Real culture is what people actually do, compared with what they say. The question is about features found everywhere."}
   ]},
   {id:"e2u2-q48", lesson:"e2u2-l1", level:3, q:"A travel blog says: “The language of this island has no word for ‘hurry’, so people there can’t understand deadlines.” What is the best response?", options:[
     {t:"Lacking a word doesn’t mean lacking the idea, and evidence doesn’t support the claim.", ok:true, why:"Right. The blog relies on the strong version of the Sapir–Whorf hypothesis. Evidence supports only small effects of language on thought. People can understand ideas their language has no single word for."},
     {t:"The blog is right: language decides what people can think.", why:"That is the strong (determinist) version, which researchers reject."},
     {t:"The blog is right, because the weak version says the same thing.", why:"The weak version says language can nudge some attention and memory. It doesn’t say people can’t understand an idea."},
     {t:"The blog is wrong only because every language in the world has its own word for “hurry”.", why:"The problem isn’t whether the word exists; it’s the leap from a missing word to a missing idea."}
   ]},
   {id:"e2u2-q49", lesson:"e2u2-l6", level:1, q:"What is a sanction?", options:[
     {t:"A reaction that rewards following a norm or punishes breaking it", ok:true, why:"Right. Sanctions can be positive or negative, formal or informal."},
     {t:"A written rule made by the state that tells people what they must not do", why:"That is a law, a kind of formal norm. A sanction is the reaction to following or breaking a norm."},
     {t:"Only a punishment given by a court", why:"Courts give formal negative sanctions, but a smile or praise is a sanction too."},
     {t:"A value that a whole society shares", why:"A value is an idea of what matters. A sanction is a reaction to behavior."}
   ]},
   {id:"e2u2-q50", lesson:"e2u2-l6", level:2, q:"Lucía tells a friend’s secret to others. No rule or law forbids it, but her friends are deeply hurt and stop trusting her. What kind of norm did she break, and what kind of sanction followed?", options:[
     {t:"One of the mores; a negative informal sanction", ok:true, why:"Keeping a friend’s secret carries moral weight, so it is one of the mores. Losing her friends’ trust is a punishment from people, not from an official body."},
     {t:"A folkway; a positive formal sanction", why:"The strong hurt shows moral weight, so it is more than a folkway. And losing trust is a punishment, not a reward."},
     {t:"A law; a negative formal sanction", why:"No law forbids it, and no official body punished her."},
     {t:"A formal norm; a negative informal sanction", why:"The sanction is right, but the norm is unwritten, so it is informal, not formal."}
   ]},
   {id:"e2u2-q51", lesson:"e2u2-l6", level:3, q:"Ana feels guilty for taking an extra free sample at a store, even though nobody saw her. What does this show about norms?", options:[
     {t:"She has internalized the norm, so she sanctions herself.", ok:true, why:"Right. Internalized norms become part of how we feel, so guilt works as an inner sanction even when nobody is watching."},
     {t:"The norm is a law, so she fears a fine.", why:"No law is involved, and nobody saw her. Her guilt comes from inside."},
     {t:"Norms only work when someone is watching.", why:"Her guilt shows the opposite: internalized norms work without an audience."},
     {t:"It is only a folkway, so her guilt makes no sense.", why:"Even a small norm can be internalized. Her guilt shows that the norm has become part of how she feels."}
   ]},
   {id:"e2u2-q52", lesson:"e2u2-l7", level:1, q:"What does cultural relativism ask a researcher to do first?", options:[
     {t:"Understand a practice by the standards and circumstances of its own culture", ok:true, why:"Right. Relativism is a method: understand first, then evaluate with evidence if needed."},
     {t:"Accept that every practice is equally good", why:"That is moral relativism, which many scholars reject. The method only asks you to understand before judging."},
     {t:"Compare the practice with how things are done in the researcher’s own country", why:"Using your own culture as the standard is ethnocentrism, which relativism tries to avoid."},
     {t:"Adopt the practice personally", why:"Understanding a practice doesn’t mean taking it up."}
   ]},
   {id:"e2u2-q53", lesson:"e2u2-l7", level:2, q:"Kwame returns home after five years abroad. Customs he grew up with now feel strange, and he feels out of place for several weeks. What is this?", options:[
     {t:"Reverse culture shock", ok:true, why:"Feeling unfamiliar with your own culture after returning home is reverse culture shock."},
     {t:"Xenocentrism", why:"Xenocentrism is believing another culture is better. Kwame feels out of place; he isn’t ranking cultures."},
     {t:"Cultural imperialism", why:"Cultural imperialism is forcing one culture on another people. Nothing is being forced here."},
     {t:"Ideal culture versus real culture", why:"That is a gap between what a society says it values and what people do. Kwame’s problem is feeling out of place at home."}
   ]},
   {id:"e2u2-q54", lesson:"e2u2-l7", level:3, q:"A study finds that international students who had friends and spoke the local language adjusted faster than the usual culture shock model predicts. What does this suggest?", options:[
     {t:"The phases are a common pattern, not a fixed schedule; support and skills matter.", ok:true, why:"Right. Support and skills change how people adjust. Research finds the neat curve fits some people and not others, and factors such as language and support matter."},
     {t:"These students did not really move to a new culture.", why:"They did. They had resources that helped them adjust."},
     {t:"Culture shock only affects people who can’t speak the local language, so these students skipped it.", why:"Language skills help, but people who speak the language can still feel culture shock."},
     {t:"The model is wrong, so culture shock doesn’t exist.", why:"Many people do feel it. The study shows its timing and strength vary."}
   ]},
   {id:"e2u2-q55", lesson:"e2u2-l2", level:1, q:"What did Pierre Bourdieu mean by cultural capital?", options:[
     {t:"Knowledge of prestigious culture that helps people show and pass on status", ok:true, why:"Right. It can also pass on advantages. Knowing which art, music or manners count as “refined” can help families signal status and help their children, for example at school."},
     {t:"The money a country earns when tourists visit its museums and festivals", why:"That is an economic idea. Bourdieu’s cultural capital is about taste and knowledge."},
     {t:"The capital city where a culture began", why:"The word “capital” here means a resource, like money, not a city."},
     {t:"The number of museums in a society", why:"Cultural capital belongs to people and families, not to a count of buildings."}
   ]},
   {id:"e2u2-q56", lesson:"e2u2-l2", level:2, q:"A group of neighbors grow vegetables on rooftops, share seeds and use their own gardening slang. They all have ordinary jobs. Which term fits best?", options:[
     {t:"A subculture", ok:true, why:"They add a shared hobby, style and vocabulary while taking part in mainstream life: a subculture."},
     {t:"A counterculture", why:"A counterculture rejects major mainstream values. These neighbors don’t."},
     {t:"High culture", why:"High culture is elite, prestigious culture such as opera. Rooftop gardening isn’t defined by prestige."},
     {t:"Cultural capital", why:"Cultural capital is knowledge of prestigious culture that helps people show status. These neighbors share a hobby; prestige isn’t the point."}
   ]},
   {id:"e2u2-q57", lesson:"e2u2-l2", level:3, q:"A sociologist studies a country’s school graduation ceremonies. She asks what the speeches and gowns mean to students from different backgrounds. Which lens is she using?", options:[
     {t:"Symbolic interactionism", ok:true, why:"Asking what a practice means to the people taking part, in everyday interaction, is the symbolic interactionist question."},
     {t:"Functionalism", why:"A functionalist would ask what the ceremony does for society as a whole."},
     {t:"Conflict theory", why:"A conflict theorist would ask whose interests the ceremony serves, or how it reflects inequality."},
     {t:"Cultural relativism", why:"Cultural relativism is a method for understanding other cultures. It isn’t one of the three lenses."}
   ]},
   {id:"e2u2-q58", lesson:"e2u2-l3", level:1, q:"In Lenski’s scheme, what most clearly made cities, states and sharp class divisions possible?", options:[
     {t:"Large food surpluses from agriculture with plows and irrigation", ok:true, why:"Right. A big surplus could feed specialists such as priests, soldiers and officials, and whoever controlled it gained power."},
     {t:"Hunting larger animals", why:"Hunter-gatherer groups had little surplus and were relatively equal."},
     {t:"The invention of the internet", why:"Cities, states and classes appeared thousands of years before any modern technology."},
     {t:"Herding reindeer", why:"Pastoral societies created some surplus and trade, but large cities and states came with agriculture."}
   ]},
   {id:"e2u2-q59", lesson:"e2u2-l3", level:2, q:"Durkheim warned that when shared norms weaken during fast social change, people may no longer know what is expected of them. What did he call this?", options:[
     {t:"Anomie", ok:true, why:"Right. Anomie is a state of normlessness, which Durkheim linked to fast change."},
     {t:"Alienation", why:"Alienation is Marx’s idea about workers being cut off from their work and its products."},
     {t:"Organic solidarity", why:"Organic solidarity is unity through interdependence, the opposite of norms breaking down."},
     {t:"A surplus", why:"A surplus is more food or goods than people need to survive. It isn’t about norms weakening."}
   ]},
   {id:"e2u2-q60", lesson:"e2u2-l3", level:2, q:"A coastal country’s economy is mostly tourism, banking and software, but it buys almost all its clothes and electronics from factories abroad. What does this show about the label “postindustrial”?", options:[
     {t:"A service economy in one place can depend on factories in another.", ok:true, why:"Right. Manufacturing hasn’t disappeared; much of it moved to other countries."},
     {t:"The country has gone back to being agricultural, because it has no factories.", why:"Nothing here is about farming. It is a service economy that relies on imported goods."},
     {t:"Factories no longer exist anywhere.", why:"They exist; they are in other countries."},
     {t:"The country is a pastoral society.", why:"Pastoral societies live by herding. This economy is built on services."}
   ]},
   {id:"e2u2-q61", lesson:"e2u2-l3", level:3, q:"A documentary calls a group of Hadza hunter-gatherers “a living window into the Stone Age”. What is the main problem with this description?", options:[
     {t:"It treats people living today as if they had no history and were stuck in the past.", ok:true, why:"Right. Groups such as the Hadza live in the present, trade with neighbors, deal with states and markets, and have their own histories."},
     {t:"Hunter-gatherer societies never existed.", why:"All humans lived this way until about 10,000–12,000 years ago, and a few groups still do."},
     {t:"The Hadza are an industrial society.", why:"The Hadza do hunt and gather. The problem is the claim that they are frozen in time."},
     {t:"Nothing: types of society are a ladder from primitive to advanced.", why:"Sociologists reject the idea of a ladder of worth between types of society."}
   ]},
   {id:"e2u2-q62", lesson:"e2u2-l9", level:1, q:"What does it mean to say that something is socially constructed?", options:[
     {t:"People created it through shared habits and agreements; it still has real effects.", ok:true, why:"Right. Constructed means made by people. It doesn’t mean fake."},
     {t:"It is imaginary: people only made it up, so it has no real effects on how they live.", why:"Money and borders are constructed, and they have very real effects on people’s lives."},
     {t:"It was built from physical materials.", why:"“Constructed” here means made by shared agreement, not built from bricks."},
     {t:"It is found in nature without human input.", why:"Socially constructed things depend on people’s agreement; natural facts don’t."}
   ]},
   {id:"e2u2-q63", lesson:"e2u2-l9", level:2, q:"In Berger and Luckmann’s account, what happens to an institution, such as a school system, in the third step?", options:[
     {t:"Later generations are born into it and experience it as a natural fact.", ok:true, why:"Right. First habits form, then they become institutions, then later generations take them for granted."},
     {t:"People repeat an action until it becomes a habit.", why:"That is the first step, habitualization."},
     {t:"Habits are written into rules and given names.", why:"That is the second step, institutionalization."},
     {t:"The institution disappears.", why:"In their account, institutions come to feel natural and lasting, not to disappear."}
   ]},
   {id:"e2u2-q64", lesson:"e2u2-l9", level:2, q:"A newspaper calls one neighborhood “dangerous”, though its crime rate is average. Businesses stop opening there, and people avoid it at night. Over time, the streets become emptier and less safe. Which idea explains this best?", options:[
     {t:"A self-fulfilling prophecy", ok:true, why:"A false definition (“dangerous”) led people to act in ways that made it come true."},
     {t:"Organic solidarity", why:"Organic solidarity is unity through interdependence. It doesn’t explain how a label changed the neighborhood."},
     {t:"Cultural lag", why:"Cultural lag is norms trailing behind new technology. No new technology is involved here."},
     {t:"Glocalization", why:"Glocalization is global things adapted locally. This is about a label shaping behavior."}
   ]},
   {id:"e2u2-q65", lesson:"e2u2-l9", level:3, q:"Why do sociologists ask whose definition of a situation becomes accepted?", options:[
     {t:"Because some groups, such as governments, have more power to make their definitions stick.", ok:true, why:"Right. Governments, media and employers can spread their definitions widely. The Thomas theorem says definitions have real consequences, so who gets to define a situation matters."},
     {t:"Because only experts’ definitions have consequences.", why:"Anyone’s definition can have consequences. The point is that some definitions spread more widely because of power."},
     {t:"Because definitions never affect what happens.", why:"The Thomas theorem says the opposite: definitions are real in their consequences."},
     {t:"Because every person’s definition of a situation is always exactly as influential as anyone else’s.", why:"Power is unequal, so some definitions are much more influential than others."}
   ]},
   {id:"e2u2-q66", lesson:"e2u2-l10", level:1, q:"What is the difference between a status and a role?", options:[
     {t:"A status is a social position; a role is the behavior expected in it.", ok:true, why:"Right. “Teacher” is a status; preparing lessons and treating students fairly is the role."},
     {t:"A status is a high-ranking position; a role is any lower-ranking position.", why:"In sociology every position is a status, including child, customer and patient."},
     {t:"A status is chosen; a role is not.", why:"Statuses can be ascribed (not chosen) or achieved (chosen or earned)."},
     {t:"They mean the same thing.", why:"They are linked but different: one is the position, the other is what is expected in it."}
   ]},
   {id:"e2u2-q67", lesson:"e2u2-l10", level:2, q:"Before a video call with a new client, Hana moves a bookshelf into view, clears away laundry and puts on a smart shirt over her pajama pants. In Goffman’s terms, what is she doing?", options:[
     {t:"Impression management, arranging her front stage", ok:true, why:"Right. She controls what the audience sees, using props and costume, while the back stage stays out of view."},
     {t:"Role conflict", why:"Role conflict is a clash between two statuses. Hana is preparing one performance."},
     {t:"Role strain", why:"Role strain is clashing demands within one status. Hana is simply preparing one performance."},
     {t:"A master status", why:"A master status overshadows a person’s other statuses. Hana is arranging what her audience sees."}
   ]},
   {id:"e2u2-q68", lesson:"e2u2-l11", level:1, q:"What is an agent of socialization?", options:[
     {t:"A person, group or institution that teaches us our culture’s norms, values and roles", ok:true, why:"Right. Family, peers, school, workplace, religion, government and media are the main agents."},
     {t:"A government official whose job is to check that people follow the country’s laws and rules", why:"Government is one agent, but the term covers anyone or anything that teaches culture."},
     {t:"A stage in Mead’s theory of the self", why:"Mead’s stages describe how the self develops. Agents are who teaches us."},
     {t:"A person who travels between cultures", why:"That describes a traveler or migrant. Agents of socialization teach culture."}
   ]},
   {id:"e2u2-q69", lesson:"e2u2-l11", level:2, q:"Many Latin American families celebrate a girl’s fifteenth birthday with a quinceañera. In sociology, what is a ceremony like this called?", options:[
     {t:"A rite of passage", ok:true, why:"A ceremony that marks the move from one life stage to the next is a rite of passage."},
     {t:"A degradation ceremony", why:"A degradation ceremony strips away an old identity on entry to a total institution. A quinceañera celebrates a new stage."},
     {t:"The hidden curriculum", why:"The hidden curriculum is what schools teach without saying so."},
     {t:"A counterculture", why:"A counterculture rejects mainstream values. A quinceañera is a widely shared tradition."}
   ]},
   {id:"e2u2-q70", lesson:"e2u2-l11", level:3, q:"A teenager’s parents teach him to save money, while the social media he watches praises spending on the latest products. What does this show?", options:[
     {t:"Agents can teach opposite messages, and people work out their own path.", ok:true, why:"Right. Agents of socialization don’t always agree. Family and media are both agents, and here they pull in different directions."},
     {t:"Only the family counts as an agent of socialization, so the media’s message doesn’t matter.", why:"Media, peers, school and others are agents too."},
     {t:"He is in a total institution.", why:"A total institution controls all of daily life. Nothing here suggests that."},
     {t:"This is resocialization.", why:"Resocialization means unlearning old norms after a big change. He is getting two messages at once."}
   ]},
   {id:"e2u2-q71", lesson:"e2u2-l5", level:1, q:"What makes a collection of people a group, in the sociological sense?", options:[
     {t:"They interact regularly and share a sense of identity.", ok:true, why:"Right. Without regular interaction and a sense of “us”, people are an aggregate or a category, not a group."},
     {t:"They are in the same place at the same time.", why:"That describes an aggregate, such as a line at a bus stop."},
     {t:"They share a trait, such as a birth year.", why:"That describes a social category."},
     {t:"There are more than ten of them.", why:"A group can be as small as two people."}
   ]},
   {id:"e2u2-q72", lesson:"e2u2-l5", level:2, q:"Fans of two rival soccer clubs in the same city see each other as “them” and joke about each other’s players. For a fan of one club, the other club’s fans are…", options:[
     {t:"an out-group", ok:true, why:"A group you don’t belong to and see as “them”, often with rivalry, is an out-group."},
     {t:"a reference group", why:"A reference group is one you use as a standard to judge yourself. Rival fans aren’t a standard here."},
     {t:"a primary group", why:"A primary group is small, close and personal, like a family."},
     {t:"a social category", why:"The rival fans do interact and share an identity, and here they are seen as a rival group."}
   ]},
   {id:"e2u2-q73", lesson:"e2u2-l5", level:3, q:"A team of 3 grows to 8 people. By how many does the number of possible pairs increase? (Use n × (n − 1) ÷ 2.)", options:[
     {t:"From 3 to 28, an increase of 25", ok:true, why:"3 × 2 ÷ 2 = 3 pairs; 8 × 7 ÷ 2 = 28 pairs; 28 − 3 = 25. The pairs grow much faster than the team."},
     {t:"From 3 to 8, an increase of 5", why:"That counts people, not pairs."},
     {t:"From 6 to 56, an increase of 50", why:"You forgot to divide by 2, so every pair was counted twice."},
     {t:"From 3 to 24, an increase of 21", why:"8 × 7 ÷ 2 is 28, not 24. Check the multiplication."}
   ]},
   {id:"e2u2-q74", lesson:"e2u2-l12", level:1, q:"What is the difference between conformity and obedience?", options:[
     {t:"Conformity is going along with equals; obedience is following orders from authority.", ok:true, why:"Right. Asch studied conformity to peers; Milgram studied obedience to an authority figure."},
     {t:"Conformity is always harmful to a group, while obedience to a leader is always helpful.", why:"Either can be helpful or harmful, depending on the situation."},
     {t:"They mean the same thing.", why:"They differ in where the pressure comes from: equals or authority."},
     {t:"Obedience happens in groups; conformity happens alone.", why:"Conformity needs a group to conform to. Obedience needs an authority."}
   ]},
   {id:"e2u2-q75", lesson:"e2u2-l12", level:2, q:"In versions of Milgram’s study where the learner sat in the same room as the participant, what happened to obedience?", options:[
     {t:"Fewer people obeyed to the end.", ok:true, why:"Right. Obedience changed with the situation: being close to the person suffering made people less willing to continue."},
     {t:"Everyone obeyed to the end.", why:"Obedience fell when the learner was close, not rose."},
     {t:"Nobody took part.", why:"People did take part; fewer of them went all the way."},
     {t:"Real shocks were given.", why:"No real shocks were given in any version. The learner was an actor."}
   ]},
   {id:"e2u2-q76", lesson:"e2u2-l12", level:3, q:"A 1996 review of conformity studies across many countries found that conformity tended to be higher in some societies than others. What is the most careful conclusion?", options:[
     {t:"Culture can affect conformity, so one country’s findings shouldn’t be assumed everywhere.", ok:true, why:"Right. Bond and Smith found differences linked to how much societies value the group over the individual."},
     {t:"People in some countries always conform, and people in other countries never conform at all.", why:"The review found differences in averages, not all-or-nothing differences."},
     {t:"Asch’s study was wrong.", why:"His basic finding appeared in many places; its strength varied."},
     {t:"Conformity is purely genetic.", why:"Differences linked to culture point to learning, not only genes."}
   ]},
   {id:"e2u2-q77", lesson:"e2u2-l13", level:1, q:"Which of these is Weber’s word for organizing life around efficiency, rules and calculation instead of tradition or emotion?", options:[
     {t:"Rationalization", ok:true, why:"Right. Weber saw rationalization as a central feature of modern life, with bureaucracy as its clearest form."},
     {t:"Alienation", why:"Alienation is Marx’s idea about workers being cut off from their work."},
     {t:"Anomie", why:"Anomie is Durkheim’s idea of normlessness."},
     {t:"Glocalization", why:"Glocalization is global things adapted locally."}
   ]},
   {id:"e2u2-q78", lesson:"e2u2-l13", level:2, q:"A city council office tells everyone with a question to fill in the same online form, even someone whose problem the form doesn’t cover. Staff say, “Those are the rules.” Which idea does this show?", options:[
     {t:"Weber’s worry about an “iron cage” of rules", ok:true, why:"Right. Rules made for efficiency can trap people when nobody asks what the rules are for."},
     {t:"A primary group", why:"A primary group is small and personal. A council office is a formal organization."},
     {t:"The looking-glass self", why:"That is about how we imagine others see us."},
     {t:"Durkheim’s organic solidarity among specialized workers", why:"Organic solidarity is unity through interdependence, not rigid rules."}
   ]}
  ]
});

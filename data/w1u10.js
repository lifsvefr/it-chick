/* Writing Craft · Unit 10 · Writing to persuade */
ICA.addUnit({
  id:"w1u10", track:"w1", n:10, title:"Writing to persuade", icon:"📣",
  blurb:"Persuasive writing asks a reader to believe or do something, and leaves them free to say no. In this unit you build a case from a clear claim, reasons the reader cares about and evidence they can check. You write a review, a letter to the editor, a cover letter and an appeal for a good cause, and you check each one for honesty and fairness. You start and finish by rewriting the same weak request, so you can see what changed.",
  goals:[
    "Build a persuasive message from a claim, reasons that matter to the reader, evidence and a specific ask",
    "Write confident requests: polite and clear, without piles of doubt or claims stronger than your evidence",
    "Write reviews that help other people choose: clear criteria, details, balance and an honest disclosure",
    "Write a letter to the editor or a short opinion piece with one claim, a reason to publish it now and a fair answer to the other side",
    "Write a cover letter that matches your evidence to what the job needs",
    "Write an appeal for a cause that tells people’s stories with respect and uses numbers honestly",
    "Check any persuasive text for honesty and fairness before you send it"
  ],
  read:[
    {book:"wfs", where:"Chapter 10, Section 10.9 “Persuasion”", note:"How a persuasive essay takes a position and supports it."},
    {book:"twe2", where:"Section 2.2 “Writing To Persuade”", note:"Persuasion in workplace and technical writing."},
    {book:"bcs", where:"Chapter 6, section “Making an Argument”", note:"Optional. Claims, reasons and evidence in business writing."}
  ],
  sources:[
    {t:"Excelsior Online Writing Lab: Argument & Critical Thinking (CC BY-NC 4.0)", url:"https://owl.excelsior.edu/argument-and-critical-thinking/"},
    {t:"Writing for Success (University of Minnesota Libraries Publishing, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/writingforsuccess/"},
    {t:"Technical Writing Essentials, expanded 2nd edition (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"}
  ],
  checkpoint:["w1u10-q04","w1u10-q11","w1u10-q18","w1u10-q25","w1u10-q32"],
  lessons:[
  /* ===================== LESSON 1 · Claims, reasons and a clear ask ===================== */
  {id:"w1u10-l1", title:"Claims, reasons and a clear ask", minutes:65,
   hook:{q:"Riley wants a standing desk and writes to a busy manager. Which change would help the message most?", options:["Add another apology, so the manager doesn’t feel pushed","State the request plainly and give a reason that matters to the manager","Mention that many people have standing desks now"], answer:1,
     reveal:"**A plain request and a reason that matters to the reader.** Apologies make a request sound unimportant. “Many people have one” is not a reason for this manager, in this office. A reader says yes more easily when they can see what you want, why it helps them or their goals, and what to do next. This lesson builds that kind of message, one part at a time."},
   goals:["Explain what changes when you persuade in writing instead of in a talk","Build a message from a claim, reasons and evidence","Turn the writer’s reasons into reasons that matter to the reader","Write a specific ask, in confident and polite words"],
   learn:[
    {h:"Persuasion on the page", body:[
      {lead:"Persuasive writing asks a reader to believe something or do something. The reader stays free to say no."},
      "You write to persuade more often than you may think. A message asking for a day off tries to move a reader. So do a review that helps strangers choose a dentist, a letter to a newspaper, a cover letter and a crowdfunding page for a neighbor.",
      "The Articulation track teaches **[[persuasion]]** for talks, in its Unit 10. The same ideas work on the page: the three appeals ({{rhetorical-appeals|ethos, pathos and logos}}), claims with reasons and evidence, and answering objections. You don’t need that track: this unit gives you what you need for writing, and shows what changes when the reader has a page instead of a speaker.",
      {table:[["","A talk","A piece of writing"],["The audience can","hear your voice and see your face","read it again, check it and forward it"],["If something is unclear","they can ask you","they guess, or stop reading"],["Your evidence","is heard once","can be checked line by line"],["Your request","comes at the end, with eye contact","must be written down where a busy reader will see it"]]},
      "So persuasive writing has to stand on its own. The claim must be clear without your tone of voice. The evidence must survive a second reading. And the request must be in the text, in plain words.",
      {key:"Persuade with true reasons the reader cares about, and leave them free to say no."}
    ]},
    {h:"Your starting message", body:[
      "Before you learn anything new, do one rewrite. In lesson 5 you will do the same task again, and the Writing Lab will show the two versions side by side. Don’t study first. Do what feels right today.",
      {lab:"write", tool:"check", task:"w1u10-l1-s0", start:"persuade-weak", words:[40,150], textLabel:"Your brief", t:"Starting task: a request for a standing desk",
       prompt:"Rewrite Riley’s message to the manager, Sam, so that Sam is more likely to say yes. Keep it short and polite. Work quickly and don’t polish; the lab saves automatically.",
       text:"**Starting task: a request for a standing desk.**\n\nThe lab opens a message from Riley to a manager, Sam. Riley would like a standing desk. The message is polite, but it is hard to say yes to.\n\n**Your job:** rewrite the message so Sam knows what Riley wants and why, and finds it easy to answer.\n\n**Facts Riley could use:**\n- Riley spends most of the day at the desk, on long calls and writing reports.\n- Riley has back pain in the afternoons.\n- Riley writes the team’s weekly report for Sam in the afternoons.\n- A desk riser goes on top of an ordinary desk and costs less than a new desk.\n- Riley and Sam have a check-in every Thursday.\n\nUse any of these facts, and leave out what you don’t need. Don’t invent numbers or quotes.\n\nThere is no wrong answer. In lesson 5 you will rewrite this message again and compare.",
       rubric:["The request is clear in the first two sentences","There is at least one reason that matters to Sam, not only to Riley","I cut words that make the request sound unsure","I didn’t invent numbers or quotes","My message is 40 to 150 words"]},
      "The lab saves your message on this device. You will not see a model for this task now. Lesson 5 has one."
    ]},
    {h:"Claim, reasons, evidence", body:[
      "Most persuasive writing has the same three parts.",
      {list:["The **claim** is what you want the reader to believe or do. A request is a [[claim-of-policy|claim of policy]]: something should be done. A review makes a [[claim-of-value|claim of value]]: this is good, or not good, for some readers.","The **reasons** say why the reader should agree. Two or three are usually enough.","The **evidence** shows that each reason is true: a fact, a number, an example, a source, or something the reader can see for themselves."]},
      {ex:"Claim: The building should put a bike rack by the back door.\nReason: Bikes in the hallway block the way out.\nEvidence: Last Tuesday there were four bikes in the hallway, and one was in front of the fire door.", label:"A claim, one reason and its evidence"},
      "A reason without evidence is only an opinion. Evidence without a reason is a fact with no job. Put together, they let the reader follow your thinking and check it. The Codex entry {{persuasive-arguments|Claims, reasons and evidence}} shows the same parts in a talk.",
      {fig:'<svg viewBox="0 0 340 292"><defs><marker id="w10a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="70" y="6" width="200" height="46" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle" font-weight="bold">Claim</text><text class="s" x="170" y="43" text-anchor="middle">what you want</text><path class="d-ink" d="M140 52 L95 78" stroke-width="2" marker-end="url(#w10a1)"/><path class="d-ink" d="M200 52 L245 78" stroke-width="2" marker-end="url(#w10a1)"/><rect class="d-panel" x="12" y="82" width="152" height="46" rx="8" stroke-width="2"/><text x="88" y="102" text-anchor="middle" font-weight="bold">Reason 1</text><text class="s" x="88" y="119" text-anchor="middle">why the reader gains</text><rect class="d-panel" x="176" y="82" width="152" height="46" rx="8" stroke-width="2"/><text x="252" y="102" text-anchor="middle" font-weight="bold">Reason 2</text><text class="s" x="252" y="119" text-anchor="middle">why the reader gains</text><path class="d-ink" d="M88 128 V150" stroke-width="2" marker-end="url(#w10a1)"/><path class="d-ink" d="M252 128 V150" stroke-width="2" marker-end="url(#w10a1)"/><rect class="d-sage" x="12" y="154" width="152" height="46" rx="8" stroke-width="2"/><text x="88" y="174" text-anchor="middle" font-weight="bold">Evidence</text><text class="s" x="88" y="191" text-anchor="middle">facts they can check</text><rect class="d-sage" x="176" y="154" width="152" height="46" rx="8" stroke-width="2"/><text x="252" y="174" text-anchor="middle" font-weight="bold">Evidence</text><text class="s" x="252" y="191" text-anchor="middle">facts they can check</text><path class="d-ink" d="M100 200 L150 232" stroke-width="2" marker-end="url(#w10a1)"/><path class="d-ink" d="M240 200 L190 232" stroke-width="2" marker-end="url(#w10a1)"/><rect class="d-gold" x="70" y="236" width="200" height="50" rx="8" stroke-width="2"/><text x="170" y="256" text-anchor="middle" font-weight="bold">The ask</text><text class="s" x="170" y="274" text-anchor="middle">what, who, by when</text></svg>', alt:"A diagram. At the top, a box: Claim, what you want. Arrows go down to two boxes: Reason 1 and Reason 2, each labeled why the reader gains. Under each reason is a box: Evidence, facts they can check. Arrows from both evidence boxes meet in a box at the bottom: The ask, what, who, by when.", cap:"A persuasive message: a claim, reasons with evidence, and a clear ask."}
    ]},
    {h:"Mehmet’s request: before and after", body:[
      "Mehmet wants his building’s residents’ committee to add a bike rack. Here is his first draft:",
      {ex:"Dear Committee,\n\nI think it would be really good if we could maybe think about getting a bike rack at some point. Bikes are a big problem in this building. People are very annoyed about it. A lot of buildings have bike racks now. Please consider this.\n\nMehmet (Apt. 12)", label:"Before"},
      {ex:"Dear Committee,\n\nCould the committee vote at the March meeting on putting a bike rack by the back door?\n\nThe main reason is safety. Bikes are often left in the hallway now. Last Tuesday I counted four, and one was in front of the fire door.\n\nA rack would also be cheap. A wall rack for six bikes costs about $150, and two residents have offered to put it up for free.\n\nThank you for considering it.\n\nMehmet (Apt. 12)", label:"After"},
      "Notice four changes. The claim is specific, and it comes first. Each reason has evidence the committee can check. The vague “a lot of buildings” is gone, because what other buildings do is not a reason for this one. And the ask names a time: the March meeting.",
      "The second version is longer, but it is easier to say yes to. Every sentence does a job."
    ]},
    {h:"Reasons that matter to the reader", body:[
      "Writers often give their own reasons: I want it, I need it, it would be nice for me. Readers decide with their own reasons: their goals, worries, costs and rules.",
      "A **[[reader-benefit|reader benefit]]** is what the reader, or the people they are responsible for, gain if they say yes. The Articulation track calls this meeting people {{audience-position|where they stand}}.",
      {table:[["The writer’s reason","A reason the reader cares about"],["I’m tired of carrying my bike upstairs.","The hallway and the fire door stay clear."],["I’d like to work from home on Fridays.","On Fridays I write the weekly report, and at home I can finish it by noon."],["Our club needs money.","Your $20 pays for one child’s season: a shirt, insurance and the bus to away games."],["I want the library to stay open later.","Students who work during the day could use the study rooms."]]},
      "Reader benefits must be true. A reason that helps only you can still go in the message, said plainly: “It would also help my back.” Readers often respect a clear personal reason. What they don’t respect is an invented benefit.",
      {tip:"Before you write, ask: “If I were the reader, what would I need to know to say yes?” The answer is often a cost, a time, a rule or a risk."}
    ]},
    {h:"Find the reader’s reasons", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Each writer below has a reason that matters to them. Write one reason that matters to the reader instead. It must be something that could be true.",
      {ol:["Aisha asks her landlord to fix a dripping kitchen tap. Her reason: “The noise keeps me awake.”","Tomás asks his team leader to move the weekly meeting from Monday at 8 a.m. to Monday at 10 a.m. His reason: “I drop my children at school at 8.”","Yuki asks the city council for a crosswalk near the park. Her reason: “I walk there every day.”"]},
      "Models are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**Aisha’s tap:** “Small leaks usually get worse, so a repair now should cost less than one later.” The landlord pays for repairs, so cost matters to them.","**Tomás’s meeting:** “At 10 a.m. the whole team can come, including the three people who start at 9.” He can still add his own reason in one short line. Both reasons are true, and the team reason is the one the leader is responsible for.","**Yuki’s crosswalk:** “Children cross here to reach the park, and cars come fast around the bend.” A council thinks about safety for many people, not for one walker."]},
      "If your reasons are different, check two things. Does the reader, or the people they serve, gain something? And could you show that it is true?"
    ]},
    {h:"Make the ask specific", body:[
      "Many persuasive messages are clear about the problem and vague about the request. “Please consider this” leaves the reader to decide what to do, and when.",
      "A **[[specific-ask|specific ask]]** says what you want, from whom and by when, and makes the next step easy. It is the written form of a [[call-to-action|call to action]].",
      {table:[["Vague","Specific"],["Please consider this.","Could the committee vote on a bike rack at the March meeting?"],["Let me know what you think.","Could you reply by Thursday? Then I can book the room before Friday."],["Any support would be great.","Could you give $10 toward new nets? You can pay at the club desk or online."],["I hope you will think of me for this role.","I would welcome the chance to talk about the job. I am free any weekday after 2 p.m."]]},
      "In a short practical message, put the ask in the first lines. Unit 5 showed why the point goes first, and a request is the point. If the message is long, repeat the ask at the end.",
      "In writing, also make the action easy from the page. Give the link, the date, the room or the amount. The Articulation track has a whole lesson on {{calls-to-action|calls to action}} in talks."
    ]},
    {h:"Confident, not pushy", body:[
      "Riley’s message in the lab says: “I was just wondering if maybe it might be possible to perhaps…” Each of those words adds doubt. A pile of them makes the request sound unimportant, and the reader has to dig for what you want.",
      "The opposite problem is just as common: claims that are too strong. “This will definitely save money” invites the reader to look for the one case where it won’t.",
      "Match your words to what you know. A [[hedging|hedge]] such as “probably,” “about” or “in my experience” is honest when you aren’t sure. Cut the hedges that only show nerves.",
      {table:[["Too unsure","Too strong","Confident and honest"],["I was just wondering if maybe we could get a rack?","We obviously need a rack right now.","Could we add a bike rack by the back door?"],["It might possibly help a bit, I think.","It will solve every problem.","It should keep the hallway clear."],["Sorry to bother you about this.","I expect an answer today.","Could you reply by Friday?"]]},
      "Politeness is good. “Could you…?” and “Thank you for considering it” are polite and clear. What weakens a request is a stack of doubts and apologies. Unit 3 looked at tone, and Unit 7 looked at requests by email.",
      {warn:"The right amount of directness differs between cultures and workplaces. In some settings, a softer opening is expected. Keep the courtesy, and still make the ask clear and easy to find."}
    ]},
    {h:"Write a request", body:[
      {h:"Your turn 2"},
      "Now write a full request in the lab, from a brief with all the facts you need.",
      {lab:"write", tool:"draft", task:"w1u10-l1-s2", words:[100,180], textLabel:"Your brief", t:"Your turn 2: ask for a conversation group",
       prompt:"Write an email to the community center manager asking for a free English conversation group. Use only the facts in the brief. Put the ask first, give two reasons that matter to the manager with evidence, and end with an easy next step.",
       text:"**Ask for a conversation group.**\n\nYou volunteer at a community center. You want the manager, Ms. Okafor, to agree to a free English conversation group on Wednesday evenings in Room 3.\n\n**The facts:**\n- Room 3 is empty on Wednesday evenings (you checked the booking sheet).\n- In the past two months, 12 people have asked at the front desk about English practice.\n- Two volunteers, both former teachers, have offered to lead the group.\n- The only cost to the center is heating the room.\n- You would like to start on the first Wednesday of next month.\n- The newsletter deadline is the 20th, so you need an answer by then.\n\n**Your job:** write the email. Give it a subject line. Use only these facts.",
       rubric:["The ask is in the subject line and the first two sentences, with the day and the room","I gave at least two reasons that matter to the manager","Each reason has a fact from the brief as evidence","I used no extra hedges and no apologies","The end says what the manager should do, and by when","I used only facts from the brief"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Subject: Request: free English conversation group, Wednesdays in Room 3\n\nDear Ms. Okafor,\n\nCould we run a free English conversation group on Wednesday evenings in Room 3, starting on the first Wednesday of next month?\n\nThere is clear demand. In the past two months, 12 people have asked at the front desk about English practice.\n\nIt would cost the center very little. Room 3 is empty on Wednesday evenings, according to the booking sheet. Two volunteers, both former teachers, have offered to lead the group. The only cost is heating the room.\n\nCould you let me know by the 20th? That is the newsletter deadline, so we could then announce the group in next month’s newsletter.\n\nThank you,\n[Your name]", label:"A model email"},
      {list:["**The subject line and the first sentence** give the whole ask: what, where and when.","**Two reasons, each with a fact:** demand (12 people asked) and low cost (an empty room and volunteer leaders).","**These are the manager’s reasons:** serving the community and keeping costs down.","**The ending** gives a date and says why the date matters.","Your email may be warmer or shorter. Check it against the rubric, not against this model."]}
    ]},
    {h:"Take a request apart", body:[
      {h:"Your turn 3"},
      "Read this short message. On paper, label each numbered sentence: **claim**, **reason**, **evidence**, **ask** or **none**. Then write the one sentence the message is missing.",
      {ex:"(1) Hi Daniela,\n(2) I think our team should write the weekly report in one shared online document.\n(3) Right now, five people email me their parts every Friday.\n(4) Putting the parts together takes me about two hours.\n(5) Everyone is very busy these days.\n(6) A shared document would save those two hours, and everyone could see the latest version.\n(7) Thanks,\nKofi", label:"Kofi’s message"},
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {list:["**(1) and (7): none.** They are a greeting and a sign-off.","**(2): claim.** It says what Kofi wants the team to do.","**(3) and (4): evidence.** They are facts that show the current way takes time.","**(5): none.** It may be true, but it supports nothing in the message. Cut it.","**(6): reasons.** It gives two reader benefits: time saved, and one up-to-date version for everyone."]},
      "**What is missing: the ask.** Daniela doesn’t know what Kofi wants her to do, or when. For example: “Could we try it for the next four Fridays, starting this week? I can set up the document today.” Notice that the offer to set it up makes it easier to say yes."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Hiding the ask at the end of a long message","Put the ask in the first lines; repeat it at the end if the message is long"],["Giving only your own reasons","Add the reasons that matter to the reader"],["Reasons with no evidence (“Everyone agrees”)","Give a fact, a number or an example the reader can check"],["“Please consider this”","Say what, who and by when"],["A stack of hedges and apologies","Polite and clear: “Could you…?” and “Thank you”"],["Claims stronger than your evidence","Match your words to what you know: “should,” “about,” “in my experience”"]]}
    ]},
    {h:"Key words", body:[{terms:["persuasion","claim-of-policy","claim-of-value","reader-benefit","specific-ask","hedging"]}]}
   ],
   try:[
    {id:"w1u10-l1-x1", after:0, type:"mcq", q:"What is one important difference between persuading in writing and persuading in a talk?", options:[
      {t:"The reader can read your evidence again and check it", ok:true, why:"A page stays. The reader can go back, check a number and forward the message to others, so the evidence must hold up."},
      {t:"The reader can stop you and ask what you mean", why:"That happens in a talk or a conversation. A reader who is confused usually guesses or stops reading."},
      {t:"Feelings and stories have no place in written persuasion", why:"Stories and feelings work in writing too. They must fit the true facts."},
      {t:"In writing, the request has to come at the very end", why:"In short practical messages the ask usually comes first, where a busy reader sees it."}]},
    {id:"w1u10-l1-x2", after:2, type:"sort", q:"Sort each line from Zara’s review of a hiking app.", buckets:["Claim","Reason","Evidence"], items:[
      {t:"This app is a good choice for beginners.", b:0, why:"This is the judgment the review wants readers to accept: a claim of value."},
      {t:"Its maps work without a phone signal.", b:1, why:"This is a reason why the app suits beginners, who may get lost."},
      {t:"On a three-hour walk with no signal, the map showed my position the whole time.", b:2, why:"This is something that happened, and it shows the reason is true."},
      {t:"It marks every route by difficulty.", b:1, why:"This is a second reason: beginners can choose an easy route."},
      {t:"Of the 40 routes near my town, 15 are marked “easy,” with the distance and the climb.", b:2, why:"These are numbers a reader can check in the app."}]},
    {id:"w1u10-l1-x3", after:3, type:"mcq", q:"Why did Mehmet cut “A lot of buildings have bike racks now”?", options:[
      {t:"It made the letter too formal", why:"The sentence is informal, if anything. The problem is what it says."},
      {t:"Other buildings aren’t a reason for this one, and it can’t be checked", ok:true, why:"It is vague, and it gives the committee nothing about safety or cost here. His two real reasons do that."},
      {t:"It is rude to mention other buildings in a letter to a committee of neighbors", why:"It isn’t rude, only weak."},
      {t:"Letters to a committee should never mention other places", why:"A specific, checkable example from another building could help. A vague “a lot of buildings” doesn’t."}]},
    {id:"w1u10-l1-x4", after:4, type:"mcq", q:"Leila asks her manager if she can work from 10 a.m. to 7 p.m. instead of 9 to 6. Many of the team’s customers call after work. Which reason is a **reader benefit**?", options:[
      {t:"“I’m not a morning person.”", why:"This is true for Leila, but it gives the manager nothing."},
      {t:"“My bus is often late at 8:30.”", why:"This is a personal reason. It may be worth one line, but it doesn’t help the manager."},
      {t:"“Other companies let people choose their hours, so this one should too.”", why:"Other companies are not this manager’s concern, and the claim is vague."},
      {t:"“Then the phones would be covered until 7 p.m.”", ok:true, why:"Customers who call after work would reach someone. Longer phone cover helps the team and its customers, which the manager is responsible for."}]},
    {id:"w1u10-l1-x5", after:7, type:"match", q:"Match each vague ask with a specific one.", pairs:[
      ["Please consider this.","Could the committee vote on it at the March meeting?","It says who decides and when."],
      ["Let me know what you think.","Could you reply by Thursday so I can book the room?","This is a deadline, with the reason for it."],
      ["Any support would be great.","Could you give $10 at the club desk or online?","It gives an amount and an easy way to give."],
      ["I hope you will think of me for this role.","I am free to talk any weekday after 2 p.m.","This is an easy next step for the reader."]]},
    {id:"w1u10-l1-x6", after:8, type:"spot", q:"Ines writes to her team leader. Tap the parts that only add doubt or apology.", ask:"only adds doubt or apology", parts:[
      "Hi Ana, ",
      {t:"I was just wondering if maybe", flag:true, why:"These words add doubt before the request even starts. “Could we…” is enough."},
      " ",
      {t:"we could move the team lunch to Friday.", flag:false, why:"This is the request itself."},
      " ",
      {t:"Four of the seven people are away on Thursday.", flag:false, why:"This is a reason with evidence. Keep it."},
      " ",
      {t:"Sorry, I know this is probably a silly question.", flag:true, why:"This apology makes a fair request sound unimportant. Cut it."},
      " ",
      {t:"Could you confirm by Wednesday?", flag:false, why:"This is a specific, polite ask."}]},
    {id:"w1u10-l1-x7", after:8, type:"mcq", q:"Jun tried a new way of planning his week for two weeks. He finished his reports a day early both weeks. Which sentence matches his words to his evidence?", options:[
      {t:"“This method will make everyone on the team twice as fast.”", why:"It is far stronger than two weeks of one person’s results can show."},
      {t:"“It might maybe help a little, possibly, I’m not sure.”", why:"It has too many hedges. He has real evidence, so he can say what happened."},
      {t:"“In my two-week trial, I finished my reports a day early each week.”", ok:true, why:"It says exactly what he found, and how much evidence there is."},
      {t:"“Everyone knows that planning methods like this are better than the old way.”", why:"“Everyone knows” is no evidence, and it ignores his real result."}]},
    {id:"w1u10-l1-x8", after:10, type:"order", q:"Put the parts of a short request email in a good order.", items:[
      {t:"A subject line that names the request", why:"The reader sees it first, in the inbox."},
      {t:"The ask, in one or two sentences", why:"The point comes first in a practical message."},
      {t:"The reasons, each with its evidence", why:"Then the reader learns why to say yes."},
      {t:"An easy next step, with a date", why:"The end says what to do now."},
      {t:"Thank you, and your name", why:"A short, polite sign-off comes last."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Write one real request", how:["Choose a request you really need to make soon: to a landlord, a manager, a teacher, a club, a neighbor.","Before you write, note the claim, two reasons that matter to the reader, and the evidence for each.","Write the message with the ask first and a specific next step.","Read it once more and cut any hedge or apology that only shows nerves."]},
      {t:"Collect one request you received", how:["Find a request someone sent you recently (without sharing it).","Was the ask clear in the first lines? Did the reasons matter to you?","Note one thing it did well, to use in your own writing."]},
      {t:"Reflect", how:["Did your real request get an answer? Was it faster than usual?","Which part was hardest to write: the reader’s reasons, the evidence or the ask?"]}
     ],
     proof:"A starting message and a request for the conversation group in the Writing Lab. One real request, with a claim, reader reasons, evidence and a specific ask."},
   read:[
    {book:"wfs", where:"Chapter 10, Section 10.9 “Persuasion”", note:"How a persuasive text takes a position and supports it."},
    {book:"commprac", where:"Chapter 9 “Credibility”, Section 9.2 “The Dimensions of Credibility”", note:"Optional. Why readers trust some writers more than others."}
   ]
  },
  /* ===================== LESSON 2 · Reviews that help people choose ===================== */
  {id:"w1u10-l2", title:"Reviews that help people choose", minutes:60,
   hook:{q:"Two reviews of the same bike repair shop. Which one helps you more if you are deciding where to take your bike?", options:["“Great shop!!! Really nice people and good prices. Highly recommend. 5 stars.”","“Fixed my gear cable in one day for $28, parts included. Small shop, so call ahead on Saturdays.”","Both help the same amount, because both give a clear opinion"], answer:1,
     reveal:"**The second one.** The first review tells you how the writer felt. The second tells you what happened: the problem, the price, the time and one thing to watch for. You can use those details to decide for yourself. This lesson shows how to write reviews like the second one, and how to keep them honest and fair."},
   goals:["Write a review as a short argument: a verdict, criteria and details","Choose criteria that matter to the people who will read the review","Give a balanced picture: drawbacks, who it suits and what you didn’t test","Disclose any connection to the seller, and criticize fairly"],
   learn:[
    {h:"A review is a small argument", body:[
      {lead:"A review is a short argument: a judgment, the reasons for it and the details that show it."},
      "The claim in a review is a [[claim-of-value|claim of value]]: this café, phone case, app or book is good, or not good, for some readers. Your readers are deciding. They can’t try the thing first, so they borrow your experience.",
      "Most review readers want answers to three questions:",
      {ol:["Is it good at what it is for?","Is it good for someone like me?","What could go wrong?"]},
      "A star rating gives a feeling. The words give the reasons. That is why a short review with one exact detail can help more than five stars and “Great!!!”"
    ]},
    {h:"Choose your criteria", body:[
      "**[[review-criteria|Criteria]]** are the standards you judge by. (One standard is a *criterion*.) Choose three or four that matter to the people who will read your review.",
      {table:[["What you review","Criteria readers often care about"],["A café or restaurant","food, price, service, noise, access"],["An app","whether it does the job, how easy it is to learn, cost and ads, privacy"],["A product","quality, how long it lasts, size, value for money"],["A course or class","what you could do at the end, clear teaching, workload, price"],["A book or film","what kind of story it is, who will enjoy it, how easy it is to follow"]]},
      "A criterion only helps when you say how the thing did on it. “Good service” names a criterion. “Our food came in ten minutes, and the server asked once if we needed anything” shows the result.",
      {tip:"Think of one reader: a parent with a stroller, a student on a budget, someone who works from cafés. What would they ask you? Those questions are your criteria."}
    ]},
    {h:"Before and after: a bike shop review", body:[
      "Wanjiru took her bike to a small repair shop. Here are two reviews she could write:",
      {ex:"Great shop!!! Really nice people and good prices. Highly recommend. 5 stars.", label:"Before"},
      {ex:"★★★★☆ Fast, fair repairs; small shop, so call ahead.\n\nI brought in a city bike with a broken gear cable on a Monday. The mechanic showed me the problem and gave me a price ($28, parts included) before starting. It was ready the next afternoon, and the gears have worked well for two months.\n\nThe shop is small and was crowded on Saturday, when I went back for a pump. If you need a repair before the weekend, call first.\n\nIt is good for everyday riders who want a clear price. I can’t say how they handle racing bikes.", label:"After"},
      "The first review shows a feeling. The second shows what happened: the problem, the price, the time and the result two months later. It also says who the shop suits, gives one drawback, and says what Wanjiru didn’t test."
    ]},
    {h:"A shape for reviews", body:[
      "Many useful reviews follow the same order. It is the inverted pyramid from Unit 5: the verdict first, so that a reader who sees only the first line still learns something. Many review sites and apps show only the first few lines until the reader taps “more.”",
      {fig:'<svg viewBox="0 0 340 312"><defs><marker id="w10a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="40" y="6" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle" font-weight="bold">1. The verdict</text><text class="s" x="170" y="43" text-anchor="middle">one line: good for whom, and why</text><path class="d-ink" d="M170 52 V64" stroke-width="2" marker-end="url(#w10a2)"/><rect class="d-panel" x="40" y="68" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="88" text-anchor="middle" font-weight="bold">2. What you used, and how</text><text class="s" x="170" y="105" text-anchor="middle">when, how long, for what</text><path class="d-ink" d="M170 114 V126" stroke-width="2" marker-end="url(#w10a2)"/><rect class="d-panel" x="40" y="130" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="150" text-anchor="middle" font-weight="bold">3. Criteria, with details</text><text class="s" x="170" y="167" text-anchor="middle">numbers, times, what happened</text><path class="d-ink" d="M170 176 V188" stroke-width="2" marker-end="url(#w10a2)"/><rect class="d-rose" x="40" y="192" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="212" text-anchor="middle" font-weight="bold">4. Drawbacks</text><text class="s" x="170" y="229" text-anchor="middle">and what you didn’t test</text><path class="d-ink" d="M170 238 V250" stroke-width="2" marker-end="url(#w10a2)"/><rect class="d-sage" x="40" y="254" width="260" height="52" rx="8" stroke-width="2"/><text x="170" y="275" text-anchor="middle" font-weight="bold">5. Who it suits</text><text class="s" x="170" y="293" text-anchor="middle">and who should look elsewhere</text></svg>', alt:"Five boxes in a column, joined by arrows. 1. The verdict: one line, good for whom, and why. 2. What you used, and how: when, how long, for what. 3. Criteria, with details: numbers, times, what happened. 4. Drawbacks, and what you didn’t test. 5. Who it suits, and who should look elsewhere.", cap:"A shape for a useful review: verdict first."},
      "Saying how you used the thing (part 2) matters more than it seems. “I used it every day for three months” and “I tried it once” lead to very different reviews, and readers need to know which one they are reading."
    ]},
    {h:"Balance: drawbacks and who it suits", body:[
      "A **[[balanced-review|balanced review]]** gives the good and the bad, in proportion to how much each matters. It doesn’t have to be half good and half bad. A great product with one small drawback gets a mostly positive review, with the drawback named.",
      {list:["**Name at least one real drawback.** Almost everything has one. It shows readers that you looked carefully.","**Say who it suits, and who it doesn’t.** “Too loud for working, great for a group dinner” helps two kinds of reader at once.","**Separate the thing from bad luck.** If the delivery was late, that may be the delivery company, not the product. Say so.","**Say what you didn’t test.** “We didn’t try the vegetarian menu.” Readers then know where your review stops.","**For books and films, don’t give away the ending.** Say what kind of story it is and who will enjoy it."]},
      {ex:"Before: The headphones are terrible. One star.\nAfter: They are comfortable for long calls, and the battery lasts all day. But the sound is thin for music. If music matters most to you, I’d give them two stars.", label:"A one-sided review made balanced"}
    ]},
    {h:"Write a review", body:[
      {h:"Your turn 1"},
      "Now write a real review in the lab.",
      {lab:"write", tool:"draft", task:"w1u10-l2-s1", words:[100,200], textLabel:"Your brief", t:"Your turn 1: a review that helps",
       prompt:"Write a review of something you used or visited recently: a product, an app, a place, a book or a course. Start with a one-line verdict, judge it on three criteria with details, give at least one drawback, and say who it suits.",
       text:"**A review that helps.**\n\nChoose something you know well: a product, an app, a café, a book, a class. If nothing comes to mind, review a tool you use every day, such as a kitchen knife, a bag or your calendar app.\n\n**Your job:** write a review for people who are deciding whether to buy, use or visit it.\n\nFirst, write a one-line verdict.\nThen say how you used it: when, how long, for what.\nNext, judge it on three criteria that matter to your readers, with a detail for each.\nThen give at least one drawback, and anything you didn’t test.\nFinally, say who it suits.\n\nWrite only what really happened. Don’t include anything private about you or other people.",
       rubric:["The first line gives my verdict","I said how I used it","I judged it on three criteria that matter to readers","Each criterion has a detail: a number, a time or something that happened","I gave at least one drawback","I said who it suits, and everything in it really happened"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"★★★★☆ A simple flashcard app for short daily practice\n\nI have used this free flashcard app for ten minutes a day for three months, to learn Portuguese words.\n\nEasy to start: I made my first deck of 50 cards in about 15 minutes.\nGood practice: cards I get wrong come back more often, so ten minutes feels useful.\nFair cost: the free version shows one short ad after each session. Paying $3 a month removes it.\n\nDrawback: you can’t record your own voice, so it doesn’t help much with speaking. I haven’t tried the shared decks.\n\nIt is good for anyone building vocabulary in short daily sessions. Look elsewhere if you mainly want speaking practice.", label:"A model review"},
      {list:["**The verdict** is in the first line, with the main reason.","**How it was used** (ten minutes a day, three months) tells readers how much the review is based on.","**Three criteria, each with a detail:** 15 minutes, cards that come back, $3 a month.","**It names one drawback and one thing not tested.**","**Who it suits, and who it doesn’t.** Both kinds of reader leave with an answer.","Your review may be about something very different. Check it against the rubric."]}
    ]},
    {h:"Honest reviews: say what connects you", body:[
      "Readers trust reviews because they think the writer has nothing to gain. If you do have something to gain, say so, clearly and near the top.",
      "A **[[material-connection|material connection]]** is a link between you and the seller that readers might not expect. You got the product free, you were paid, you get a discount or a commission, you work there, or the owner is your friend or relative. The term is used by the US Federal Trade Commission (FTC), whose Endorsement Guides ask reviewers to disclose such connections clearly.",
      {ex:"Disclosure: The publisher sent me a free copy of this book. I wasn’t paid, and these are my own views.\n\nMy cousin owns this shop. I paid full price, but you should know.", label:"Two clear disclosures"},
      "A **[[fake-review|fake review]]** pretends to be an honest customer’s opinion when it isn’t. The writer never used the thing, or hides who they are or why they wrote it. Reviews by owners of their own business, paid five-star reviews, bad reviews of a competitor, and reviews written by AI tools for people who never bought anything are all fake reviews.",
      "In 2024 the FTC adopted a rule against fake reviews in the United States. Many other countries have consumer laws on the same problem, and review sites have their own rules. Some sites don’t allow reviews from owners, staff or family at all, even with a disclosure.",
      {warn:"Never review something you didn’t use, and never accept money or gifts for a positive review. It misleads readers, and it can break the law and the site’s rules."},
      "Paid posts that look like ordinary reviews are a kind of [[sponsored-content|sponsored content]]. The Digital Foundations track shows how to spot them as a reader."
    ]},
    {h:"Critical reviews, fairly", body:[
      "A negative review can help other readers, and the business too, if it is fair. Five habits keep it fair:",
      {list:["**Describe what happened, not what you guess about people.** “The order was 40 minutes late” is a fact. “They clearly don’t care” is a guess about their feelings.","**Criticize the service, not a person.** Don’t name or describe a staff member who made a mistake.","**Keep a calm tone.** Don’t use insults, text in all capital letters, or [[loaded-word|loaded words]] such as “scam” or “disgusting” unless you can show they fit.","**Say if it might be one bad day.** “This was our first visit, and it was a busy Friday.”","**Update your review if they fix it.** Readers want to know how a business handles problems."]},
      "Facts also protect you. In many countries, a false statement of fact that harms a business can lead to legal trouble. Write what you can show, and make your opinions clearly opinions: “In my view, it isn’t worth $40.”"
    ]},
    {h:"Rewrite an angry review", body:[
      {h:"Your turn 2"},
      "Use paper or a notes app. Here is a hotel review, and the facts behind it.",
      {ex:"WORST HOTEL EVER!!! The receptionist, a young guy with glasses, was SO rude and obviously hates his job. Our room was disgusting. They clearly don’t care about guests at all. Don’t waste your money on this dump!!!", label:"The review"},
      {list:["You arrived at 11 p.m. and waited 25 minutes at the front desk.","The room had hair in the shower and a broken lamp.","When you reported it the next morning, staff moved you to a clean room within an hour.","You paid $95 a night, and the hotel is close to the train station."]},
      "Rewrite the review in 60 to 110 words. Give a verdict in the first line. Use the facts, keep a calm tone, leave out any person’s description, and say who the hotel might suit.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"★★☆☆☆ Cheap and close to the station, but check your room\n\nWe arrived at 11 p.m. and waited 25 minutes at the front desk. Our first room wasn’t clean: there was hair in the shower, and the lamp was broken. When we reported it the next morning, staff moved us to a clean room within an hour, which we appreciated.\n\nAt $95 a night, it may suit travelers who want to be near the station on a budget. If you arrive late, expect a wait, and check the room before you unpack.", label:"A model review"},
      {list:["**The verdict** is still negative, and still useful: two stars, with the main reasons.","**Every complaint is a fact:** 25 minutes, hair, a broken lamp.","**The receptionist is gone.** The wait is a fact. His feelings were only a guess, and the description of his looks could identify him.","**The fix is included.** It is fair to the hotel, and it tells readers how problems are handled.","**Advice for readers** turns anger into help."]}
    ]},
    {h:"Read reviews like an editor", body:[
      {h:"Your turn 3"},
      "On a review site or app store you already use, open five reviews of one thing you might buy or visit. Don’t copy or share them. On paper, note for each one:",
      {ol:["Does it give a verdict?","Does it name criteria, with details?","Does it give a drawback, or say who it suits?","Does anything make you doubt it? For example: no details of real use, the same words as other reviews, or many five-star reviews on the same day.","Which review helps you most to decide, and why?"]},
      "What people often find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What people often find in Your turn 3.** The most helpful review is rarely the most excited one. It is usually the one with details and a drawback. Many reviews have a verdict but no criteria. Some short reviews are honest and useful (“Too small for a 15-inch laptop”), so length isn’t the test. Details are.",
      "None of the warning signs in question 4 proves that a review is fake. Real customers also write short reviews. Several signs together are a reason to read the other reviews with more care. The Digital Foundations track teaches checking sources in more depth."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Only a feeling: “Amazing!” or “Terrible!”","A verdict with the main reason, then details"],["Criteria with no details (“good service”)","What happened: times, prices, results"],["Only good, or only bad","Name at least one drawback or strength, and say who it suits"],["Hiding a free product or a family link","Say it clearly, near the top"],["Describing a staff member who made a mistake","Criticize the service, not the person"],["Guessing about motives (“They don’t care”)","Report what happened; label opinions as opinions"]]}
    ]},
    {h:"Key words", body:[{terms:["review-criteria","balanced-review","material-connection","fake-review","claim-of-value","sponsored-content"]}]}
   ],
   try:[
    {id:"w1u10-l2-x1", after:0, type:"mcq", q:"What do review readers need that a star rating alone can’t give them?", options:[
      {t:"A sign of how strongly the writer felt about the thing they bought", why:"Stars already show that. Readers need more than a feeling."},
      {t:"The reasons and details, so they can judge whether it suits them", ok:true, why:"Details let readers decide for themselves: is it good for someone like me?"},
      {t:"A long story about the writer’s day", why:"Readers want what helps them decide. A long story usually hides the useful details."},
      {t:"The writer’s full name and photo", why:"Neither helps a reader judge the thing being reviewed."}]},
    {id:"w1u10-l2-x2", after:1, type:"match", q:"Match each review with a criterion that matters most to its readers.", pairs:[
      ["A café for people who work on laptops","Wi-Fi, power outlets and noise","These readers will stay for hours and need to work."],
      ["A budgeting app","What it does with your bank data","Readers share private money data with it."],
      ["A picture book for small children","The age it suits and how it reads aloud","Parents read it aloud to a child of a certain age."],
      ["An evening language class","What you could do at the end","Learners pay to gain a skill."]]},
    {id:"w1u10-l2-x3", after:2, type:"mcq", q:"Which sentence shows a criterion with a detail?", options:[
      {t:"“The service was good, and the staff were very nice to us.”", why:"This names the criterion (service), but there is no detail."},
      {t:"“Everything about the service was excellent from start to finish.”", why:"It states a stronger feeling, but it still gives no detail."},
      {t:"“I would definitely recommend the service here to anyone.”", why:"It is a recommendation, but readers can’t see what the service was like."},
      {t:"“Our food came in ten minutes, and the server checked on us once.”", ok:true, why:"Readers see what the service was like: fast, and attentive without bothering them."}]},
    {id:"w1u10-l2-x4", after:4, type:"sort", q:"Does each line help a reader decide?", buckets:["Helps a reader decide","Doesn’t help"], items:[
      {t:"Not for people who need step-free access: there are six steps at the door.", b:0, why:"It tells one kind of reader exactly why to look elsewhere."},
      {t:"We didn’t try the children’s menu.", b:0, why:"It shows where the review stops, so parents know to look further."},
      {t:"Amazing!!!!!", b:1, why:"It states a feeling with no reason or detail."},
      {t:"The box arrived late, but that was the delivery company, not the store.", b:0, why:"It separates bad luck from the thing being reviewed."},
      {t:"Everything was perfect in every way.", b:1, why:"It gives no details and no drawback. Readers can’t check it or use it."},
      {t:"Comfortable for long calls, but thin sound for music.", b:0, why:"It is a balanced judgment that helps two kinds of reader."}]},
    {id:"w1u10-l2-x5", after:7, type:"mcq", q:"In which case should a reviewer add a disclosure?", options:[
      {t:"She paid full price and used the blender for a month", why:"There is no connection to the seller, so there is nothing to disclose."},
      {t:"She read other people’s reviews before buying", why:"Reading reviews isn’t a connection to the seller."},
      {t:"The company sent her the blender free, and asked her to review it", ok:true, why:"A free product is a material connection. Readers should know about it."},
      {t:"She used the blender every day for a month, so she knows it very well", why:"That is useful to say, but it isn’t a connection to the seller."}]},
    {id:"w1u10-l2-x6", after:7, type:"mcq", q:"Which of these is a **fake review**?", options:[
      {t:"A customer who had a slow meal writes a calm, detailed two-star review", why:"It is an honest opinion from a real customer, even if it is negative."},
      {t:"A customer updates her review after the store fixed a problem", why:"Updating a review is fair and helpful."},
      {t:"A friend of the owner posts five stars for a restaurant she has never visited", ok:true, why:"She didn’t use it, and she hides her link to the owner."},
      {t:"A reviewer says at the top that she got a free sample", why:"That is an honest disclosure, not a fake."}]},
    {id:"w1u10-l2-x7", after:8, type:"spot", q:"Tap the parts of this critical review that are unfair.", ask:"unfair", parts:[
      {t:"The pasta arrived cold, and we waited 35 minutes for the bill.", flag:false, why:"It gives facts a reader can use. It is critical, but fair."},
      " ",
      {t:"The waiter, a tall guy with a tattoo, obviously hates customers.", flag:true, why:"It describes a person who could be identified, and guesses his feelings."},
      " ",
      {t:"It was a busy Friday night, so it may have been a bad evening.", flag:false, why:"This is fair: it says this may not be the usual."},
      " ",
      {t:"This place is a total scam run by crooks.", flag:true, why:"It uses loaded words and makes a serious claim the writer can’t show. Slow service isn’t a crime."}]},
    {id:"w1u10-l2-x8", after:10, type:"mcq", q:"Why does the model hotel review mention that staff moved the guests to a clean room within an hour?", options:[
      {t:"To make the review longer", why:"Length isn’t the goal. Every sentence should help readers decide."},
      {t:"Because a negative review should always end on a happy note for the business", why:"There is no such rule. The fix is included because it is true and useful."},
      {t:"To say sorry to the hotel for the low rating", why:"The review doesn’t apologize. It reports what happened."},
      {t:"It is true and fair, and it tells readers how the hotel handles problems", ok:true, why:"Leaving out the fix would make the review less accurate, and readers want to know what happens when something goes wrong."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Post one useful review", how:["Choose something you really used: a product, an app, a store, a book or a course.","Write a verdict, three criteria with details, a drawback and who it suits.","If you have any connection to the seller, disclose it at the top.","Post it where it will help, if you want to. Check the site’s rules first."]},
      {t:"Read before you buy", how:["Before your next purchase, read five reviews as an editor.","Note which one helped most, and why."]},
      {t:"Reflect", how:["Was it harder to find the details or the drawback?","How did writing a review change the way you read other people’s reviews?"]}
     ],
     proof:"A review in the Writing Lab, a fair rewrite of the hotel review, and notes on five real reviews."},
   read:[
    {book:"wwm", where:"Part “Writing to Evaluate”", note:"How to judge something by clear criteria and support the judgment with evidence."}
   ]
  },
  /* ===================== LESSON 3 · Letters to the editor and opinion pieces ===================== */
  {id:"w1u10-l3", title:"Letters to the editor and opinion pieces", minutes:65,
   hook:{q:"A local newspaper gets many letters about a plan to cut a bus route. Which letter is an editor most likely to print?", options:["A short letter that answers last week’s article with one point and a local detail","A long letter about five different problems with the city","A letter that makes its point in capital letters, so it stands out"], answer:0,
     reveal:"**The short letter with one point.** Editors have little space and many letters. They often choose letters that are short, answer something the paper published recently, and make one clear point that readers haven’t heard yet. Rules differ between publications, so always check their own guidance. This lesson shows how to write that kind of letter, and a longer opinion piece."},
   goals:["Tell a letter to the editor, an op-ed and an editorial apart","State one claim early, with a reason to publish it now","Support your claim with evidence readers can check","State the other side fairly and answer it, in a firm and respectful tone"],
   learn:[
    {h:"Opinion writing for the public", body:[
      {lead:"An [[opinion-piece|opinion piece]] argues for a view in public: in a newspaper, a magazine, a newsletter or online."},
      "This lesson looks at two kinds that anyone can write. A **[[letter-to-the-editor|letter to the editor]]** is a short letter from a reader, usually answering something the publication printed. An **[[op-ed]]** is a longer guest opinion article. The name comes from the page “opposite the editorial page.” An *editorial* is different again: it is the publication’s own opinion, written by its staff. And a news article reports events, and keeps the writer’s opinion out.",
      {table:[["","Letter to the editor","Op-ed"],["Length","often about 150 to 300 words","often about 600 to 900 words"],["Usually answers","a recent article or event","a current issue the writer knows well"],["Main parts","one claim and one or two reasons","a claim, two or three reasons, the other side and an answer"]]},
      "These lengths are only common ranges. Each publication sets its own rules, often on a “Letters” or “Submissions” page. Many ask for your name, your town and a phone number or email so they can check that you wrote it. Some publish only letters sent to them alone, and some ask whether AI tools were used.",
      "Editors choose what to print, and many good letters are not chosen. A short, clear, timely letter has the best chance. The same skills work for a post on a community website, a comment to a council or a message to a member of parliament or congress."
    ]},
    {h:"One claim, stated early", body:[
      "An opinion piece makes one main claim, and states it in the first two or three sentences. Many newspaper readers scan, just as email readers do.",
      "Imagine the city plans to remove 12 old trees on Harbor Road to make room for 20 parking spaces. Hiroshi wants to argue against it.",
      {ex:"Harbor Road has been part of my life for 30 years. I remember walking there with my grandmother. There are many things to think about in a city, such as parking, stores, buses, schools and safety. Some people say one thing and some say another. In this letter I would like to share some thoughts.", label:"Before: no claim yet"},
      {ex:"Your article on Monday reported that the city will remove 12 old trees on Harbor Road to make 20 parking spaces. The council should keep the trees and find parking elsewhere.", label:"After: the claim in the second sentence"},
      "The first version is warm, but after five sentences the reader still doesn’t know what Hiroshi thinks. The second names what the letter answers and states the claim. His 30 years on Harbor Road can still come later, as one short line that shows why he knows the street."
    ]},
    {h:"Why now: the news hook", body:[
      "Editors and readers ask: why publish this today? Your answer is a **[[news-hook|news hook]]**, a recent event that makes your opinion timely.",
      {list:["an article the publication printed (letters often must answer one within a few days)","a decision coming up: a vote, a budget, a new rule","an event: a storm, an anniversary, a report that has just come out","something new in your community that readers will recognize"]},
      {ex:"Without a hook: Libraries are important for every community.\nWith a hook: Next Tuesday, the council votes on closing the Eastside library on Saturdays.", label:"Two openings"},
      "The hook goes in the first sentence. The claim comes right after it."
    ]},
    {h:"A shape for opinion pieces", body:[
      "A letter to the editor may have only the first two parts and an ask. An op-ed usually has all of them.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="w10a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="40" y="6" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle" font-weight="bold">1. Hook and claim</text><text class="s" x="170" y="43" text-anchor="middle">why now, and what you think</text><path class="d-ink" d="M170 52 V64" stroke-width="2" marker-end="url(#w10a3)"/><rect class="d-panel" x="40" y="68" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="88" text-anchor="middle" font-weight="bold">2. Reason, with evidence</text><text class="s" x="170" y="105" text-anchor="middle">the strongest one first</text><path class="d-ink" d="M170 114 V126" stroke-width="2" marker-end="url(#w10a3)"/><rect class="d-panel" x="40" y="130" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="150" text-anchor="middle" font-weight="bold">3. Another reason</text><text class="s" x="170" y="167" text-anchor="middle">with evidence</text><path class="d-ink" d="M170 176 V188" stroke-width="2" marker-end="url(#w10a3)"/><rect class="d-rose" x="40" y="192" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="212" text-anchor="middle" font-weight="bold">4. The other side, fairly</text><text class="s" x="170" y="229" text-anchor="middle">its strongest point</text><path class="d-ink" d="M170 238 V250" stroke-width="2" marker-end="url(#w10a3)"/><rect class="d-panel" x="40" y="254" width="260" height="46" rx="8" stroke-width="2"/><text x="170" y="274" text-anchor="middle" font-weight="bold">5. Your answer</text><text class="s" x="170" y="291" text-anchor="middle">why your claim still holds</text><path class="d-ink" d="M170 300 V312" stroke-width="2" marker-end="url(#w10a3)"/><rect class="d-gold" x="40" y="316" width="260" height="40" rx="8" stroke-width="2"/><text x="170" y="341" text-anchor="middle" font-weight="bold">6. What readers can do</text></svg>', alt:"Six boxes in a column, joined by arrows. 1. Hook and claim: why now, and what you think. 2. Reason, with evidence: the strongest one first. 3. Another reason, with evidence. 4. The other side, fairly: its strongest point. 5. Your answer: why your claim still holds. 6. What readers can do.", cap:"A common shape for an op-ed. A letter often uses parts 1, 2 and 6."},
      "Some writers put the other side earlier, right after the claim. Both orders work. What matters is that the other side appears, is stated fairly and gets an answer."
    ]},
    {h:"Evidence readers can check", body:[
      "Opinion pieces are opinions, but readers still expect facts to be true. Editors may check them. Readers will.",
      {list:["**Say where a fact comes from, in the sentence.** “According to the library’s annual report…” Print has no links, so the source must be in the words.","**Give numbers a size readers can feel.** “$18,000, about 1.5% of the library budget” means more than “$18,000.”","**Use a personal story as one piece of evidence, not the only one.** A story shows that something happens. It doesn’t show how often. That is [[anecdotal-evidence|anecdotal evidence]].","**Don’t pick only the facts that help you.** Leaving out the inconvenient ones is [[cherry-picking]], and readers who know the topic will notice.","**Say why you know.** “I have run the Saturday market for six years” gives readers a reason to trust you. It is part of your [[credibility]]."]},
      {ex:"Weak: Everybody knows the trees are important and studies show they help.\nCheckable: The city’s own 2025 tree survey lists the Harbor Road trees as healthy, and two of them shade the only bus stop on the street.", label:"Before and after"}
    ]},
    {h:"Write a letter to the editor", body:[
      {h:"Your turn 1"},
      "Now write a letter in the lab. The town, the newspaper and the facts are invented, so you can use them freely.",
      {lab:"write", tool:"draft", task:"w1u10-l3-s1", words:[150,260], textLabel:"Your brief", t:"Your turn 1: a letter to the editor",
       prompt:"Write a letter to the editor of the Riverside Herald about the plan to close the Eastside library on Saturdays. Choose your side. Open with the news hook and your claim, support it with facts from the brief, answer the other side fairly, and end with what you want readers or the council to do.",
       text:"**A letter to the editor.**\n\nOn Monday, the *Riverside Herald* reported that the town council will vote next Tuesday on closing the Eastside branch library on Saturdays, to save $18,000 a year.\n\n**The facts:**\n- Saturday is the branch’s busiest day: about 220 visitors, compared with about 120 on an average weekday (library annual report).\n- The branch runs free homework help for children on Saturday mornings.\n- The town’s library budget is $1.2 million a year.\n- The nearest other branch is 6 km (about 4 miles) away. On Saturdays the bus runs once an hour.\n- The council says the money saved could buy more e-books. E-book borrowing has doubled in five years (library annual report).\n\n**Your job:** write a letter of 150 to 260 words. You may argue for or against the plan. Use only these facts.",
       rubric:["The first two sentences give the news hook and my claim","I made one main claim, not several","Each reason has a fact from the brief, with its source where the brief gives one","I stated the other side fairly and answered it","My tone is firm and respectful, with no insults","I ended with what I want the council or readers to do"]},
      "A model is at the start of the next part. It argues one side; a letter for the other side can be just as good."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Your article on Monday reported that the council may close the Eastside library on Saturdays to save $18,000 a year. The council should vote no next Tuesday: Saturday is when the branch is needed most.\n\nSaturday is the branch’s busiest day. The library’s annual report counts about 220 visitors on a Saturday, compared with 120 on an average weekday. On Saturday mornings, the branch also runs free homework help for children.\n\nThe savings are small: $18,000 is about 1.5% of the $1.2 million library budget. For east-side families, the cost is large. The nearest other branch is 6 km (about 4 miles) away, and the bus runs once an hour on Saturdays.\n\nThe council says the money could buy more e-books, and e-book borrowing has doubled in five years. That is a real need. But an e-book can’t replace a quiet room and a tutor for a child doing homework. The council could find the $18,000 elsewhere in the budget.\n\nI urge the council to keep Saturday hours, and readers to contact their council member before Tuesday.", label:"A model letter (about 180 words)"},
      {list:["**The hook and the claim** are in the first two sentences.","**Two reasons with sources:** use (the annual report) and cost (a number with its size).","**The other side is stated at its strongest** (“a real need”) and then answered.","**The tone is firm, never rude.** No one is called foolish.","**The ending** asks two groups to do something specific, by a date."]},
      "A letter for the plan could argue that e-book borrowing has doubled, that the savings are certain, and that families could use the main branch. It would need to answer the point about homework help and the hourly bus."
    ]},
    {h:"The other side, fairly", body:[
      "When you state the other side, state its strongest version. That is a **[[steelman]]**. Its opposite, a weak or extreme version that is easy to knock down, is a **[[straw-man|straw man]]**.",
      {ex:"Straw man: Supporters of the parking plan don’t care about trees at all.\nSteelman: Store owners on Harbor Road say customers can’t find parking, and some stores are losing business.", label:"Two ways to state the other side"},
      "Then answer it. You can admit what is true in it (a **[[concession]]**) and then show why your claim still holds (a **[[rebuttal]]**): “Parking is a real problem for the stores. But the new garage on Fifth Street, two minutes away, is half empty on weekdays.”",
      "Answering is the important step. In 1999, the communication researcher Daniel O’Keefe reviewed many studies. On topics other than advertising, messages that raised the other side **and answered it** were more persuasive than one-sided messages. Messages that raised it without answering were less persuasive. The Codex entry {{answering-objections|Answering objections}} has the details.",
      {tip:"A test for fairness: would a person who disagrees with you say, “Yes, that is our argument”? If not, you are answering a straw man."}
    ]},
    {h:"Firm and fair tone", body:[
      "You can feel strongly and still write fairly. Readers who disagree are the ones you most want to reach, and insults make them stop reading.",
      {list:["**Attack the plan, not the people.** Don’t call opponents stupid, selfish or corrupt.","**Don’t guess motives.** “They only care about money” is a claim about people’s minds that you can’t show.","**Watch for [[loaded-language|loaded language]].** Words like “destroy,” “insane” or “disaster” make readers react before they think.","**Say “I.”** It is fine in an opinion piece. “I think” is often unnecessary, because the whole piece is your view, but “In my experience as a bus driver…” adds credibility."]},
      {table:[["Loaded or unfair","Firm and fair"],["The council wants to destroy our street.","The plan would remove all 12 trees on the street."],["Only lazy drivers want this.","The plan helps drivers, but it costs people who walk and wait for buses."],["This insane plan must be stopped.","The council should reject this plan."]]}
    ]},
    {h:"Cool a hot paragraph", body:[
      {h:"Your turn 2"},
      "Use paper or a notes app. Here is a paragraph from a letter, and the facts behind it.",
      {ex:"Anyone who supports this parking plan obviously hates trees and only cares about their cars. The council has been bought by the store owners. Destroying our beautiful street for a few lazy drivers is insane.", label:"The paragraph"},
      {list:["The plan removes 12 trees to make 20 parking spaces.","Store owners say their customers can’t find parking.","The trees are about 40 years old, and two of them shade the only bus stop on the street.","A parking garage two minutes away is often half empty on weekdays."]},
      "Rewrite it in three or four sentences. State the other side as a steelman, answer it with the facts, and keep a firm, fair tone.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Store owners say their customers can’t find parking, and that is a real problem for small businesses. But the plan would remove 12 trees that are about 40 years old, two of which shade the street’s only bus stop, to gain 20 spaces. The garage two minutes away is often half empty on weekdays. Better signs to the garage would help the stores without losing the trees.", label:"A model rewrite"},
      {list:["**The store owners’ point is stated fairly** and called real.","**The facts carry the force:** 12 trees, 40 years, the bus stop, 20 spaces.","**The motives and insults are gone.** No one is said to hate trees or to be bought.","**It ends with a solution**, which is harder to dismiss than an attack."]}
    ]},
    {h:"Read an opinion piece closely", body:[
      {h:"Your turn 3"},
      "Find one opinion piece or letter in a newspaper, magazine or site you read. Read it once for pleasure. Then read it again with a pencil, or take notes:",
      {ol:["Mark the claim. In which sentence does it first appear?","What is the news hook?","Mark each piece of evidence. Is its source named in the text?","Does the writer state the other side? Is it a steelman or a straw man?","Underline any loaded words. Would the piece be weaker without them, or stronger?"]},
      "What people often find is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What people often find in Your turn 3.** Strong pieces state the claim in the first paragraph and name their sources in the text. Many pieces skip the other side, or state it as a straw man, and they read as less fair even to readers who agree. Loaded words often appear in headlines, which editors usually write, not the author. Some pieces mix two or three claims, and they are harder to remember.",
      "Notice what you would copy. A good hook, a number given a size, or one fair sentence about the other side are all skills you can use in your next letter."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A long warm-up before the claim","The hook in the first sentence, the claim in the second"],["Several claims in one letter","One claim; save the others for another letter"],["Facts with no source (“studies show”)","Name the source in the sentence"],["Leaving out the other side, or making it a straw man","State its strongest point, then answer it"],["Insults, loaded words and guesses about motives","Firm words about the plan, not about people"],["Ignoring the publication’s length and rules","Check its submission page first"]]}
    ]},
    {h:"Key words", body:[{terms:["letter-to-the-editor","op-ed","news-hook","steelman","straw-man","concession","rebuttal"]}]}
   ],
   try:[
    {id:"w1u10-l3-x1", after:0, type:"match", q:"Match each kind of opinion writing with its description.", pairs:[
      ["Letter to the editor","A short reply from a reader, often to a recent article","It is usually 150 to 300 words long, and timely."],
      ["Op-ed","A longer guest opinion article","It is often 600 to 900 words long, by someone who knows the issue."],
      ["Editorial","The publication’s own opinion, by its staff","It is written by the publication itself, not by a reader or a guest."],
      ["News article","A report of events, without the writer’s opinion","It reports; the other three argue."]]},
    {id:"w1u10-l3-x2", after:1, type:"mcq", q:"Which opening states one claim early?", options:[
      {t:"“Cities everywhere face many hard questions today about transportation, housing and the environment.”", why:"It is a broad warm-up, with no claim yet."},
      {t:"“Last week’s article on bike lanes raised many interesting points that are worth thinking about carefully.”", why:"It names the article but says nothing about what the writer thinks."},
      {t:"“Your report on the Elm Street bike lane missed one fact: crashes fell. The city should keep the lane.”", ok:true, why:"It names what it answers, gives a fact and states the claim."},
      {t:"“I am writing this letter to share a few of my thoughts about the bike lane with your readers.”", why:"It only warms up: it says a letter is coming, not what the letter says."}]},
    {id:"w1u10-l3-x3", after:2, type:"mcq", q:"Which of these is a **news hook** for a letter about school lunches?", options:[
      {t:"Next month, the school board votes on a new lunch budget", ok:true, why:"A decision coming up makes the letter timely."},
      {t:"Healthy food has always mattered to children", why:"It is true, but it gives no reason to publish the letter this week."},
      {t:"The writer has strong feelings about lunches", why:"Feelings aren’t news. The hook is an event readers know about."},
      {t:"School lunches have existed in many countries for a long time", why:"It gives background, not a reason to publish now."}]},
    {id:"w1u10-l3-x4", after:4, type:"sort", q:"Can readers check each piece of evidence?", buckets:["Readers can check it","Readers can’t check it"], items:[
      {t:"According to the library’s annual report, about 220 people visit on Saturdays.", b:0, why:"It gives a named source with a number."},
      {t:"Studies show that libraries are important.", b:1, why:"Which studies? Important how? There is nothing to check."},
      {t:"$18,000 is about 1.5% of the town’s $1.2 million library budget.", b:0, why:"Readers can check the budget and the arithmetic."},
      {t:"Everybody I know agrees with me.", b:1, why:"Readers can’t check it, and the people you know may not be typical."},
      {t:"The city’s 2025 tree survey lists these trees as healthy.", b:0, why:"It gives a named, dated source."}]},
    {id:"w1u10-l3-x5", after:7, type:"mcq", q:"Someone opposes a plan for a four-day school week. Which sentence states the other side as a **steelman**?", options:[
      {t:"“Supporters just want a long weekend.”", why:"It guesses at motives and makes their view look weak, so it is a straw man."},
      {t:"“Some people like the idea for some reason.”", why:"It is vague. It doesn’t give their actual argument."},
      {t:"“Supporters think that any change is always good, whatever it costs.”", why:"It is an extreme version that few supporters hold."},
      {t:"“Supporters say it helps small districts keep teachers.”", ok:true, why:"It gives the real argument in its strongest form, so the answer that follows means something."}]},
    {id:"w1u10-l3-x6", after:7, type:"mcq", q:"In the review of many studies described in this lesson, some messages **raised** the other side but **didn’t answer it**. How did they compare with one-sided messages?", options:[
      {t:"They were less persuasive", ok:true, why:"Raising a point and leaving it unanswered helped the other side. So if you raise it, answer it."},
      {t:"They were more persuasive", why:"That was true of messages that raised the other side and answered it."},
      {t:"There was no difference", why:"The review found a difference in both directions."},
      {t:"The review didn’t compare them", why:"It compared one-sided messages with both kinds of two-sided message."}]},
    {id:"w1u10-l3-x7", after:8, type:"spot", q:"Tap the parts of this paragraph that are unfair to people who disagree.", ask:"unfair", parts:[
      {t:"The plan would close the pool on weekdays from October to March.", flag:false, why:"It is a plain description of the plan."},
      " ",
      {t:"The councilors who support it clearly don’t care about children.", flag:true, why:"It guesses at motives that no one can show."},
      " ",
      {t:"About 300 children use the pool for lessons in those months, according to the pool’s booking records.", flag:false, why:"It gives a fact with its source."},
      " ",
      {t:"This disastrous plan will ruin our town.", flag:true, why:"These loaded words predict far more than the facts show."},
      " ",
      {t:"The council should keep weekday hours and look for savings in heating instead.", flag:false, why:"It is a firm claim with a suggested solution."}]},
    {id:"w1u10-l3-x8", after:10, type:"order", q:"Put the parts of an op-ed in the order shown in this lesson.", items:[
      {t:"The news hook and the claim", why:"Readers learn why now and what you think."},
      {t:"The strongest reason, with evidence", why:"Your best support comes first."},
      {t:"Another reason, with evidence", why:"A second reason builds the case."},
      {t:"The other side, stated fairly", why:"A steelman shows you have thought about it."},
      {t:"Your answer to the other side", why:"Answering it is what makes a two-sided message work."},
      {t:"What readers can do", why:"The ending gives readers a next step."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Write to a real publication or decision-maker", how:["Find an issue in your community that you care about and know something about: a local plan, a recent article, a coming vote.","Find the publication’s rules for letters, or the address of the person who decides.","Write one claim with a news hook, two pieces of checkable evidence and a fair answer to the other side.","Send it if you want to. You decide whether to share your name and town."]},
      {t:"Steelman a view you disagree with", how:["Choose a view you disagree with.","Write its strongest argument in two sentences, so that someone who holds it would agree.","Write your answer in two sentences."]},
      {t:"Reflect", how:["Was it hard to state the other side fairly? Why?","Did stating it change your own view at all?"]}
     ],
     proof:"A letter to the editor in the Writing Lab, a cooled-down paragraph about the parking plan, and notes on one real opinion piece."},
   read:[
    {book:"wwm", where:"Part “Writing to Persuade”", note:"Arguments for a public audience, with claims, evidence and counterarguments."},
    {book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.4 “Rebuttal: How to Respond to Opposing Arguments”", note:"Optional. How to answer the other side."}
   ]
  },
  /* ===================== LESSON 4 · Cover letters ===================== */
  {id:"w1u10-l4", title:"Cover letters", minutes:65,
   hook:{q:"A hiring manager has 40 applications for one job. What can a strong cover letter do that the résumé can’t?", options:["List every job you have had, with the dates","Explain why you need this job","Connect two or three of your experiences to what this job needs, with examples"], answer:2,
     reveal:"**Connect your experience to this job.** The résumé lists what you have done. The cover letter argues that you can do *this* job, by matching your best evidence to what the employer asked for. It is a short persuasive letter with one claim: I can do this job well. This lesson shows how to build it."},
   goals:["Explain what a cover letter does that a résumé doesn’t","Read a job posting and match your evidence to its needs","Write a cover letter in a common shape, with proof instead of empty claims","Keep every claim true, and use writing tools honestly"],
   learn:[
    {h:"What a cover letter is for", body:[
      {lead:"A **[[cover-letter|cover letter]]** is a short letter that goes with a job application. It argues that you can do this job well."},
      "The claim is simple: I can do this job, and I want it. The reader is busy and has many letters to read. The evidence is your experience, chosen for this job.",
      "A résumé or CV lists what you have done. A cover letter **connects** it. It picks the two or three experiences that matter most for this job, and shows why they matter.",
      "Names and customs differ. In some places it is called a *covering letter*, an *application letter* or a *motivation letter*. Some employers ask for answers in an online form instead, and some don’t want a letter at all. Read the posting and do what it asks. The same skills work in every format.",
      {key:"A cover letter is an argument with one claim: I can do this job well. Every paragraph is evidence."}
    ]},
    {h:"Read the job posting first", body:[
      "Before you write a word, read the job posting slowly. Underline the three or four things the employer needs most. They are often in a list called “Responsibilities,” “Requirements” or “What you’ll do.”",
      "Then list your experiences, and match them to the needs. A letter written for one job in this way is a **[[tailored-application|tailored application]]**. One letter sent to fifty jobs is easy to spot, because it could be about any job.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="w10a4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text x="80" y="20" text-anchor="middle" font-weight="bold">The job needs</text><text x="260" y="20" text-anchor="middle" font-weight="bold">Your evidence</text><rect class="d-lup" x="8" y="34" width="144" height="46" rx="8" stroke-width="2"/><text x="80" y="54" text-anchor="middle">Help the public</text><text class="s" x="80" y="70" text-anchor="middle">phone, email, desk</text><rect class="d-lup" x="8" y="100" width="144" height="46" rx="8" stroke-width="2"/><text x="80" y="120" text-anchor="middle">Plan events</text><text class="s" x="80" y="136" text-anchor="middle">families, older adults</text><rect class="d-lup" x="8" y="166" width="144" height="46" rx="8" stroke-width="2"/><text x="80" y="186" text-anchor="middle">Keep records</text><text class="s" x="80" y="202" text-anchor="middle">spreadsheets</text><rect class="d-sage" x="188" y="34" width="144" height="46" rx="8" stroke-width="2"/><text x="260" y="54" text-anchor="middle">Clinic reception</text><text class="s" x="260" y="70" text-anchor="middle">60 calls a day</text><rect class="d-sage" x="188" y="100" width="144" height="46" rx="8" stroke-width="2"/><text x="260" y="120" text-anchor="middle">Book swap</text><text class="s" x="260" y="136" text-anchor="middle">monthly, 25 people</text><rect class="d-sage" x="188" y="166" width="144" height="46" rx="8" stroke-width="2"/><text x="260" y="186" text-anchor="middle">Clinic records</text><text class="s" x="260" y="202" text-anchor="middle">kept in a spreadsheet</text><path class="d-ink" d="M184 57 H156" stroke-width="2" marker-end="url(#w10a4)"/><path class="d-ink" d="M184 123 H156" stroke-width="2" marker-end="url(#w10a4)"/><path class="d-ink" d="M184 189 H156" stroke-width="2" marker-end="url(#w10a4)"/><rect class="d-panel" x="188" y="236" width="144" height="46" rx="8" stroke-width="2" stroke-dasharray="5 4"/><text x="260" y="256" text-anchor="middle">School prize</text><text class="s" x="260" y="272" text-anchor="middle">true, but no match</text><text class="s" x="80" y="256" text-anchor="middle">Leave out what</text><text class="s" x="80" y="272" text-anchor="middle">matches no need</text></svg>', alt:"Two columns. Left, The job needs: help the public by phone, email and at the desk; plan events for families and older adults; keep records in spreadsheets. Right, Your evidence: clinic reception, 60 calls a day; a monthly book swap for 25 people; clinic records kept in a spreadsheet. Arrows join each piece of evidence to the need it matches. A fourth piece of evidence, a school prize, is true but matches no need, with the note: leave out what matches no need.", cap:"Match your evidence to the job’s needs, and leave out the rest."},
      "Notice the last box. A school prize may make you proud, and it is true. But if it matches nothing in the posting, it takes space from evidence that does. Your résumé can still list it."
    ]},
    {h:"A common shape", body:[
      "Most cover letters fit on one page, often in three to five short paragraphs. Here is a common shape:",
      {table:[["Part","What it says"],["Opening","The job, where you saw it, and one sentence on why you fit"],["Body (one or two paragraphs)","Two or three experiences matched to the job’s needs, with proof"],["Why this place","One or two true, specific sentences about the organization"],["Closing","Your résumé is attached, when you can talk, and thanks to the reader"]]},
      "Write to a named person if the posting gives a name: “Dear Ms. Mensah.” If it doesn’t, “Dear Hiring Manager” or “Dear Hiring Team” is fine. Use the format the posting asks for: an email with the letter in the body, an attached file, or a form.",
      "Customs differ between countries and fields. In some, a cover letter is formal and short; in others, it is warmer and a little longer. If you can, look at an example from the same country and field, or ask someone who works there."
    ]},
    {h:"Before and after: a body paragraph", body:[
      "Sofía is applying for a customer support job at an online store that sells bike parts. The posting asks for someone who can “solve customer problems by email, quickly and kindly.”",
      {ex:"I am a hard-working, motivated team player with excellent communication skills and a passion for customer service. I believe I would be a great fit for your company.", label:"Before"},
      {ex:"Your posting asks for someone who can solve customer problems by email. At the hotel front desk where I work now, I answer about 30 guest emails a day. Last year I wrote reply templates for our ten most common questions, and our average reply time fell from one day to about four hours.", label:"After"},
      "The first paragraph could be about anyone, for any job. Every word in it is a claim with no proof. The second names the employer’s need, then gives two pieces of evidence: what Sofía does every day, and one result with numbers. It doesn’t need the words “hard-working” or “excellent.” The reader can see it."
    ]},
    {h:"Match evidence to needs", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Kwame is applying to be a volunteer coordinator at a city food bank. The posting says the job needs someone who can:",
      {list:["(a) plan their own work and meet deadlines","(b) train new volunteers","(c) write clear posts for the food bank’s social media"]},
      "Kwame’s experiences:",
      {ol:["ran a café’s social media account for a year, posting three times a week","delivered newspapers at age 15","trained four new staff at the café to use the coffee machine and the cash register","finished a six-month online course in web design while working full time","enjoys hiking"]},
      "Match one experience to each need. Which experiences should he leave out of the letter? Then write one sentence for the strongest match, with a detail.",
      "Answers are at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {list:["**Need (a), planning and deadlines: experience 4.** Finishing a six-month course while working full time shows planning. Experience 1 also shows deadlines, but it is the only match for (c), so it goes there.","**Need (b), training volunteers: experience 3.** He has trained four new staff.","**Need (c), clear social media posts: experience 1.** He posted three times a week for a year.","**Leave out 2 and 5.** Both are true, but neither matches what this job needs."]},
      {ex:"At the café, I trained four new staff members to use the coffee machine and the cash register.\nFor a year, I ran the café’s social media account and posted three times a week.", label:"Two possible sentences"},
      "Your sentence may be different. Check that it has a detail the reader can picture: a number, a time or a result."
    ]},
    {h:"Show it, don’t just claim it", body:[
      "Hiring managers read the same words again and again: *hard-working, motivated, team player, excellent communication skills, passionate.* They are claims without evidence, and they take space from your proof.",
      "Replace each one with a **[[proof-point|proof point]]**: one specific example, number or result. The Articulation track’s lesson on job interviews uses the **[[star-method|STAR method]]**: Situation, Task, Action, Result. In a letter, shrink it to two or three sentences.",
      {table:[["Empty claim","Proof"],["I am a great team player.","I shared the night shift with two coworkers for a year, and we never missed a handover."],["I have excellent communication skills.","I explain bills to about 20 customers a day, in Spanish and English."],["I am passionate about the environment.","I started my building’s compost program, which now has 18 households."],["I am a fast learner.","I learned our new booking system in a week and then trained my team on it."]]},
      "One good result is worth more than many adjectives. If you have no work experience yet, use study, volunteering, caring for family, sports or a project you did on your own. What matters is the match and the proof."
    ]},
    {h:"Honest, and about the reader", body:[
      "A cover letter tempts people to stretch the truth. Don’t. Employers call references, check dates and ask about details in interviews. One exaggeration found out can cost you the job, even after you start.",
      {list:["**Keep titles, dates and numbers exact.** If you helped with one part of a project, say which part.","**Write about what you can do for them.** One true sentence about why you want this job is good. A paragraph about what the job will do for you is not.","**Gaps don’t need long explanations.** If you were caring for family, studying or unwell, one plain sentence is enough, if you want to give one.","**Leave out personal details the posting doesn’t ask for,** such as ID numbers. Customs about photos, age and family status differ by country, and in some countries employers are not allowed to ask about them."]},
      "**AI tools.** An AI writing assistant can suggest a structure, give ideas for a first draft or point out grammar slips. It can also produce the same empty phrases everyone uses, and it may add skills or facts that aren’t yours. If you use one, rewrite the letter in your own words, check every fact, and follow the employer’s rules: some ask applicants not to use AI, or to say if they did. Unit 6 has more on writing tools.",
      {warn:"Be careful with online tools. Don’t paste your full résumé, with your address and phone number, into a tool unless you know how it stores your data."}
    ]},
    {h:"Write a cover letter", body:[
      {h:"Your turn 2"},
      "Write a cover letter in the lab. The job and the applicant are invented, so the task is fair for everyone. If you prefer to use your own real experience for a real job, you can. Your writing stays on this device.",
      {lab:"write", tool:"draft", task:"w1u10-l4-s2", words:[150,300], textLabel:"Your brief", t:"Your turn 2: a cover letter",
       prompt:"Write a cover letter from Lina Haddad for the Program Assistant job. Match her experience to the three needs in the posting, with a proof point for each, add one true sentence about why this center, and end with an easy next step.",
       text:"**A cover letter.**\n\n**The job:** Program Assistant at the Northside Community Center, part time (25 hours a week). The posting says: “We need someone who can help the public by phone, email and in person, kindly and clearly; plan events for families and older adults; and keep simple records in spreadsheets. A second language is a plus. Send a résumé and a short cover letter to Ms. Grace Mensah, Program Manager, by May 15.”\n\n**The applicant: Lina Haddad.**\n- Receptionist at Lakeview Dental Clinic for three years: answers about 60 calls a day, books appointments, helps patients with problems.\n- Keeps the clinic’s appointment and supply records in a spreadsheet.\n- Has organized a monthly book swap in her apartment building for two years; about 25 neighbors of all ages come.\n- Speaks Arabic and English, and some French.\n- Saw the job on the center’s website.\n- Her children have taken the center’s Saturday art classes for two years.\n- Won a school poetry prize at 16.\n- Free for an interview on any weekday after 3 p.m.\n\n**Your job:** write Lina’s letter. Use only these facts, and leave out what doesn’t match.",
       rubric:["The opening names the job and where Lina saw it, and says why she fits","Each of the three needs is matched with a detail from her experience","I used proof points, not empty claims like “hard-working”","There is one true, specific sentence about why this center","The closing mentions the résumé, gives an easy next step and says thank you","I left out what doesn’t match, and invented nothing"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 2", body:[
      {ex:"Dear Ms. Mensah,\n\nI am applying for the part-time Program Assistant position that I saw on the Northside Community Center website. I have three years of experience helping the public at a busy clinic, and I organize community events in my free time.\n\nAt Lakeview Dental Clinic, I answer about 60 calls a day, book appointments and help patients with problems. I have learned to explain things clearly and calmly. I also keep the clinic’s appointment and supply records in a spreadsheet.", label:"A model letter (top)"},
      {list:["**The opening** names the job, the source and two reasons she fits, in two sentences.","**Two needs have proof already:** 60 calls a day, and records in a spreadsheet.","**The empty words are gone.** “Clearly and calmly” is backed by the daily work it describes."]},
      {ex:"For two years I have organized a monthly book swap in my apartment building. About 25 neighbors of all ages come each time. I would enjoy planning events for families and older adults at the center.\n\nI know the center well: my children have taken your Saturday art classes for two years. I speak Arabic and English, and some French, which may help me welcome more of your visitors.\n\nI have attached my résumé. I would be glad to talk about the position, and I am available any weekday after 3 p.m. Thank you for your time.\n\nSincerely,\nLina Haddad", label:"A model letter (continued)"},
      {list:["**The events need has proof too:** a book swap for 25 people of all ages.","**“Why this center”** is specific and true: her children’s classes.","**The poetry prize is left out.** It is true, but it matches no need.","**The closing** gives a time she is free, so a reply is easy."]}
    ]},
    {h:"Fix an opening and a closing", body:[
      {h:"Your turn 3"},
      "Use paper or a notes app. Here are the first and last paragraphs of Diego’s letter for a job as a library assistant. He has worked for two years at a bookstore, where he runs a children’s story hour every Saturday.",
      {ex:"To whom it may concern,\n\nMy name is Diego and I am writing this letter to apply for a job at your organization. I am a passionate, hard-working person who loves books and I think I would be perfect for this role.\n\n…\n\nI really need this job because my rent is going up. I hope to hear from you soon. Sorry for the long letter.", label:"Diego’s opening and closing"},
      "Mark every phrase that is empty, about Diego’s needs, or unnecessary. Then rewrite both paragraphs. Use the posting’s contact name, Mr. Lee, and the job title, Library Assistant.",
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      {ex:"Dear Mr. Lee,\n\nI am applying for the Library Assistant position. For two years I have worked at a bookstore, where I help customers find books and run a children’s story hour every Saturday.\n\n…\n\nI have attached my résumé, and I would be glad to talk about the position. Thank you for your time.", label:"A model rewrite"},
      {list:["**A named person** replaces “To whom it may concern.”","**“My name is” is gone.** The signature gives his name.","**The job title** replaces “a job at your organization.”","**Proof replaces “passionate” and “perfect”:** two years at a bookstore and a weekly story hour.","**The rent is gone.** It is true, and it matters to Diego, but it gives the employer no reason to hire him.","**The apology is gone.** If the letter is too long, cut it; don’t apologize for it."]}
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["One letter for every job","Match your evidence to this posting’s needs"],["Repeating the whole résumé","Choose two or three experiences and show why they matter"],["Empty claims: “hard-working,” “passionate”","Proof points: numbers, results, examples"],["Writing about what you need","Write about what you can do for them"],["Stretching titles, numbers or dates","Keep every fact exact"],["Ending with “Hope to hear from you”","Say that your résumé is attached and when you are free, and thank the reader"]]}
    ]},
    {h:"Key words", body:[{terms:["cover-letter","tailored-application","proof-point","star-method"]}]}
   ],
   try:[
    {id:"w1u10-l4-x1", after:0, type:"mcq", q:"What does a cover letter do that a résumé usually doesn’t?", options:[
      {t:"It lists all your jobs and dates in order", why:"That is the résumé’s job."},
      {t:"It connects your best experience to what this job needs", ok:true, why:"The letter chooses and explains. It argues that you fit this job."},
      {t:"It gives your full personal details", why:"Neither document needs more personal details than the employer asks for."},
      {t:"It replaces the résumé, so you only need one", why:"Most employers who ask for a letter want it in addition to a résumé."}]},
    {id:"w1u10-l4-x2", after:1, type:"mcq", q:"Amara finds a job posting she likes. What should she do **before** she starts writing her letter?", options:[
      {t:"Copy a letter she sent for another job, and change the company name and the date", why:"A letter for another job won’t match this posting’s needs."},
      {t:"Write down every job she has ever had", why:"That is a résumé. The letter needs only what matches."},
      {t:"Mark the three or four needs in the posting, and match her experience to them", ok:true, why:"That gives her letter its plan: one piece of evidence for each main need."},
      {t:"Decide which adjectives describe her best", why:"Adjectives without proof don’t persuade. The posting’s needs come first."}]},
    {id:"w1u10-l4-x3", after:2, type:"order", q:"Put the parts of a cover letter in the common order.", items:[
      {t:"The job, where you saw it, and why you fit", why:"The opening tells the reader what this is and gives the main claim."},
      {t:"Experiences matched to the job’s needs, with proof", why:"The body gives the evidence."},
      {t:"One or two true sentences about why this organization", why:"This shows the letter was written for them."},
      {t:"A note that your résumé is attached, when you are free, and thanks", why:"The closing gives an easy next step."}]},
    {id:"w1u10-l4-x4", after:3, type:"mcq", q:"A posting for a warehouse team leader asks for someone who can “keep a team safe and on schedule.” Which sentence is tailored to it?", options:[
      {t:"“I am a natural leader with strong people skills and a real eye for detail.”", why:"These are empty claims that could go in any letter."},
      {t:"“I have always wanted to work for a large and growing company like yours.”", why:"It is about the writer’s wishes, not the job’s needs."},
      {t:"“I am hard-working, reliable, careful about safety and very good with schedules.”", why:"It mentions safety and schedules, but it gives no proof."},
      {t:"“I led a night shift of eight for two years: no injuries, every truck on time.”", ok:true, why:"It answers both needs, safety and schedule, with evidence."}]},
    {id:"w1u10-l4-x5", after:6, type:"sort", q:"Is each sentence an empty claim, or proof?", buckets:["Empty claim","Proof"], items:[
      {t:"I am an excellent communicator.", b:0, why:"It is a claim with nothing the reader can picture or check."},
      {t:"I explain bills to about 20 customers a day, in Spanish and English.", b:1, why:"It gives a number, a task and two languages."},
      {t:"I am passionate about helping people.", b:0, why:"It states a feeling, not evidence."},
      {t:"I learned our new booking system in a week and trained my team on it.", b:1, why:"It gives a time and a result."},
      {t:"I would be perfect for this role.", b:0, why:"It states the conclusion the reader should reach, without support."},
      {t:"I started my building’s compost program, which now has 18 households.", b:1, why:"It says what the writer did, with a result."}]},
    {id:"w1u10-l4-x6", after:7, type:"mcq", q:"Mei wrote the budget section of a team report. The team leader wrote the rest. Which sentence is honest?", options:[
      {t:"“I wrote the budget section of our team’s annual report.”", ok:true, why:"It is exact, and it is still a good proof point."},
      {t:"“I wrote our team’s annual report.”", why:"It takes credit for work others did. An interviewer may ask about the other sections."},
      {t:"“I led the team that wrote the annual report.”", why:"She didn’t lead the team. This changes her role."},
      {t:"“I was responsible for all of the team’s financial reporting last year.”", why:"It claims much more than one section of one report."}]},
    {id:"w1u10-l4-x7", after:7, type:"mcq", q:"Ravi uses an AI writing assistant to draft his cover letter. What is the most sensible way to use the draft?", options:[
      {t:"Send it as it is, because the grammar is correct", why:"Correct grammar isn’t enough. It may include facts that aren’t his, and it will sound like many other letters."},
      {t:"Rewrite it in his own words, check every fact and follow the employer’s rules on AI", ok:true, why:"The tool can help with structure, but the facts and voice must be his, and some employers set rules."},
      {t:"Add more adjectives, so it sounds more impressive", why:"Adjectives without proof make the letter weaker, whoever wrote it."},
      {t:"Ask the tool to add more skills, so that he matches more of what the posting asks for", why:"Adding skills he doesn’t have is dishonest, and it will show in the interview."}]},
    {id:"w1u10-l4-x8", after:11, type:"spot", q:"Tap the weak parts of this cover letter closing.", ask:"weak", parts:[
      {t:"I have attached my résumé.", flag:false, why:"This is useful: the reader knows where to find it."},
      " ",
      {t:"I really need this job because my contract ends soon.", flag:true, why:"It is about the writer’s needs. It gives the employer no reason to hire."},
      " ",
      {t:"I am free to talk any weekday after 3 p.m.", flag:false, why:"This is an easy next step for the reader."},
      " ",
      {t:"Sorry for the long letter.", flag:true, why:"It is an apology instead of a fix. Cut the letter, or drop the apology."},
      " ",
      {t:"Thank you for your time.", flag:false, why:"A short, polite thanks is fine."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Build a proof bank", how:["List five things you have done at work, in study, in volunteering or at home that you are proud of.","For each, write one proof point: a number, a time or a result.","Keep the list. It will help with cover letters, applications and interviews."]},
      {t:"Match a real posting", how:["Find one real job posting that interests you, even if you aren’t applying now.","Mark its three or four main needs.","Match a proof point from your bank to each. Note any need you can’t match yet."]},
      {t:"Reflect", how:["Which empty words did you find in your own writing about yourself?","Which need was hardest to match, and how could you build evidence for it?"]}
     ],
     proof:"Matched evidence for Kwame’s letter. A cover letter for Lina in the Writing Lab. A rewritten opening and closing, and your own list of proof points."},
   read:[
    {book:"wwm", where:"Part “Writing for Employment”", note:"Cover letters and résumés, with examples."},
    {book:"bcs", where:"Chapter 9, section “Résumé”", note:"Optional. Résumés and the letters that go with them."}
   ]
  },
  /* ===================== LESSON 5 · Appeals, and honest persuasion ===================== */
  {id:"w1u10-l5", title:"Appeals for a cause, and honest persuasion", minutes:70,
   hook:{q:"Researchers sent people one of two charity letters. One told the story of a 7-year-old girl. The other gave statistics about millions of people in need. Which letter raised more money?", options:["The statistics about millions","Both raised about the same","The story of one girl"], answer:2,
     reveal:"**The story of one girl.** In a study by Deborah Small, George Loewenstein and Paul Slovic, people gave about twice as much after reading about one girl, Rokia, as after reading the statistics. This power to move people is why appeals for good causes use stories. It is also why those stories must be true and told with respect. This lesson covers both."},
   goals:["Write an appeal for a cause: one story, honest numbers and a clear ask","Tell other people’s stories with consent and respect","Check any persuasive text with five honesty checks","Rewrite the starting message and compare it with your first version"],
   learn:[
    {h:"Appeals for a cause", body:[
      {lead:"An appeal asks readers to give money, time or support to a cause."},
      "A **[[fundraising-appeal|fundraising appeal]]** can be a letter, an email, a crowdfunding page, a poster or a post. A school asks parents to help pay for a trip. A neighbor raises money after a fire. A community group needs volunteers. The writer is usually asking for something with nothing to sell in return, so trust matters even more than in other persuasion.",
      "Many good appeals follow the same order:",
      {ol:["**One person or one situation**, so readers can picture the need","**The need, with numbers**: how big it is, and what is missing","**What a gift does**: a specific result for a specific amount or action","**The ask**: how much or what, how, and by when, with a real reason for the date","**Thanks**, and how donors will hear what happened"]},
      "This is the claim, reasons, evidence and ask from lesson 1, shaped for a cause. The claim is: please help, and here is what your help will do."
    ]},
    {h:"One person, and the numbers", body:[
      "In the study in this lesson’s opening question, Small, Loewenstein and Slovic also tested a third letter: Rokia’s story **with** the statistics. People gave less than for her story alone. One named person can move readers more than millions of unnamed people. The Articulation track calls this the **[[identifiable-victim-effect|identifiable victim effect]]**.",
      "Numbers still matter. In 2015, Simon Zebregs and colleagues combined many studies of health messages. They found that statistics had more effect on people’s **beliefs and attitudes**, and stories had more effect on what people **intended to do**.",
      "So many appeals do both. One story makes the need real. A few numbers show its size and what a gift can do. The Codex entry {{stories-and-numbers|Stories and numbers in persuasion}} has more on these studies.",
      {ex:"Story: Last winter, Mr. Aziz, 81, stayed in bed for two days because his heating had broken and he couldn’t afford the repair.\nNumbers: Our volunteers check on 140 older neighbors each week. This winter, 30 of them are on a waiting list for a home visit.\nWhat a gift does: $40 pays for a volunteer’s travel for a month of weekly visits.", label:"One story, and the numbers around it"}
    ]},
    {h:"Stories told with respect", body:[
      "Stories move readers, so they can also be misused. A person in an appeal is a person, not a tool. Five habits keep a story respectful:",
      {list:["**Ask first.** Use a person’s story, name or photo only with their consent. For a child, ask a parent or guardian, and think twice even then.","**Let people be more than their problem.** Show what they do, want and say, not only what they lack.","**Use their words where you can.** A short quote they agreed to is better than your description of their feelings.","**Protect privacy.** Change a name or detail if the person asks, and say that you did: “Mr. Aziz is not his real name.”","**Avoid pity words** such as “helpless,” “poor souls” or “suffering victims.” They make readers feel sorry, not respect."]},
      {ex:"Before: Poor little Samir was a helpless child who could not read and had no hope.\nAfter: Samir, 8, used to hide his school books. “Now he reads to his little sister every night,” says his mother, Nadia.", label:"A story told with respect (shared with the family’s permission)"},
      "The second version is warmer and more hopeful, and it gives Samir and his mother their own voices. It also shows readers what their gift helps make possible."
    ]},
    {h:"Numbers that are true and mean something", body:[
      "Readers check numbers in appeals, and a number that turns out wrong damages every later appeal.",
      {list:["**An impact line must be the real cost.** Write “$15 buys one book a child can keep” only if a book costs about $15.","**Say where the money goes.** If part of each gift pays for rent or staff, that is normal. Don’t pretend that every dollar goes straight to the cause.","**Give the goal and the progress.** “$1,140 of $3,000” is more honest than “We’re nearly there!”","**Don’t inflate the need.** Say how many people you actually help or expect to help.","**A matching gift must be real.** “Every gift will be doubled” is true only if a donor has promised to double it, up to an amount you can state."]},
      {ex:"Vague: Your gift can change a child’s life forever.\nTrue and specific: $15 buys one new book that a child can keep. $50 trains one new reading volunteer.", label:"Before and after"}
    ]},
    {h:"Write an appeal", body:[
      {h:"Your turn 1"},
      "Now write an appeal in the lab. The group is invented, and the family agreed to have their story told.",
      {lab:"write", tool:"draft", task:"w1u10-l5-s1", words:[130,230], textLabel:"Your brief", t:"Your turn 1: an appeal for Reading Buddies",
       prompt:"Write a fundraising email for Hillside Reading Buddies. Open with Samir’s story, using his mother’s words, give the need with true numbers, say what a gift does, and end with a specific ask and a real reason for the date. No pressure tactics.",
       text:"**An appeal for Reading Buddies.**\n\nHillside Reading Buddies is a volunteer group. Volunteers read with children after school at the town library.\n\n**The facts:**\n- 64 children take part now; 30 more are on the waiting list.\n- Goal: $3,000 for new books and volunteer training. Raised so far: $1,140.\n- $15 buys one new book that a child can keep.\n- $50 pays for one new volunteer’s training session.\n- The new school year starts on September 2. The group wants to train new volunteers before then, so more children can join.\n- Samir, 8, used to hide his school books. His mother, Nadia, agreed to share this: “Now he reads to his little sister every night.”\n- People can give at the link (write [link]) or in cash at the library desk.\n\n**Your job:** write the email to people on the group’s mailing list. Give it a subject line. Use only these facts.",
       rubric:["The appeal opens with Samir’s story, told with respect, using Nadia’s words","The need has true numbers: the waiting list, the goal and the progress","It says what a specific amount does","The ask says how to give and by when, with the real reason for the date","There is no false urgency, guilt or exaggeration","It ends with thanks"]},
      "A model is at the start of the next part."
    ]},
    {h:"Check Your turn 1", body:[
      {ex:"Subject: Help 30 more children join Reading Buddies by September\n\nDear friends,\n\nSamir, 8, used to hide his school books. “Now he reads to his little sister every night,” says his mother, Nadia.\n\nRight now, 64 children read with our volunteers after school, and 30 more are on the waiting list. To give them a place, we need new books and more trained volunteers.\n\nOur goal is $3,000, and we have raised $1,140 so far. $15 buys one new book that a child can keep. $50 trains one new volunteer.\n\nWe want to train the new volunteers before the school year starts on September 2. You can give at [link] or in cash at the library desk.\n\nThank you for reading, and for any help you can give.\n\nHillside Reading Buddies", label:"A model appeal"},
      {list:["**Samir’s story comes first,** in a few lines, with his mother’s own words.","**The numbers are true and specific:** 64, 30, $1,140 of $3,000.","**Two impact lines** link an amount to a result.","**The date has a real reason:** the school year starts.","**No pressure:** no countdown, no guilt, no “last chance.”","**The ending** thanks readers. Thanks costs nothing and builds trust for the next appeal."]}
    ]},
    {h:"Honest persuasion: five checks", body:[
      {lead:"Every kind of persuasion in this unit can be done honestly, or not."},
      "**[[honest-persuasion|Honest persuasion]]** gives readers true information and a real choice. [[manipulation|Manipulation]] gets a choice without good reasons: through tricks, hidden pressure or feelings that don’t fit the facts. The Articulation track’s lesson on {{persuasion-ethics|persuasion and manipulation}} covers the same line in talks. Before you send any persuasive text, run five checks:",
      {fig:'<svg viewBox="0 0 340 318"><rect class="d-sage" x="10" y="6" width="320" height="56" rx="8" stroke-width="2"/><text x="24" y="28" font-weight="bold">1. True</text><text class="s" x="24" y="48">Every fact checked; no invented numbers</text><rect class="d-sage" x="10" y="68" width="320" height="56" rx="8" stroke-width="2"/><text x="24" y="90" font-weight="bold">2. Complete enough</text><text class="s" x="24" y="110">No key fact left out because it hurts</text><rect class="d-sage" x="10" y="130" width="320" height="56" rx="8" stroke-width="2"/><text x="24" y="152" font-weight="bold">3. Fair to others</text><text class="s" x="24" y="172">The other side as a steelman; no insults</text><rect class="d-sage" x="10" y="192" width="320" height="56" rx="8" stroke-width="2"/><text x="24" y="214" font-weight="bold">4. Open</text><text class="s" x="24" y="234">Say who you are and what you gain</text><rect class="d-sage" x="10" y="254" width="320" height="58" rx="8" stroke-width="2"/><text x="24" y="276" font-weight="bold">5. Free</text><text class="s" x="24" y="296">Easy to say no; no false deadlines</text></svg>', alt:"Five boxes, one under another. 1. True: every fact checked, no invented numbers. 2. Complete enough: no key fact left out because it hurts. 3. Fair to others: the other side as a steelman, no insults. 4. Open: say who you are and what you gain. 5. Free: easy to say no, no false deadlines.", cap:"Five honesty checks for any persuasive text."},
      "The checks connect to the earlier lessons. **Complete enough** means no [[cherry-picking]]. **Fair** means the steelman from lesson 3. **Open** means the disclosures from lesson 2, and saying how you used an AI tool when a publication, school or employer asks. **Free** is the next part. A false deadline fails two checks: it is untrue, and it takes away the reader’s free choice."
    ]},
    {h:"Pressure that crosses the line", body:[
      "Some writing pushes readers to act before they can think. The Articulation track describes these {{pressure-tactics|pressure tactics}} as they are used on you. Here is how they look on the page, and what to write instead.",
      {table:[["Pressure tactic","Honest alternative"],["[[false-urgency|False urgency]]: “Only 2 hours left!” with a timer that restarts","The real deadline and its real reason, or no deadline"],["Fake scarcity: “Only 3 places left!” when there are plenty","The true number, or nothing"],["Guilt and shame: “If you don’t give, it’s on you.”","Thanks for considering it, and a clear way to say no"],["Pre-checked boxes: a one-time gift set to monthly","Every box empty until the reader chooses"],["A [[fear-appeal|fear appeal]] bigger than the facts","The real risk, with its source"]]},
      "Designs that trick people into choices they wouldn’t otherwise make are called [[dark-pattern|dark patterns]]. They may work once. Readers who notice them stop trusting the sender, and in many countries some of them are against consumer law.",
      {tip:"A simple test: would you be comfortable if the reader saw exactly how and why you wrote each line? If one line would embarrass you, change it."}
    ]},
    {h:"Your final message", body:[
      "Now rewrite Riley’s message again, using everything from this unit. When you finish, tap “⇄ Before and after” at the top of the task to see your starting version beside the new one. Try not to look at your starting version until then.",
      {h:"Your turn 2"},
      {lab:"write", tool:"check", task:"w1u10-l1-s0-after", start:"persuade-weak", words:[40,150], textLabel:"Your brief", t:"Final task: a request for a standing desk",
       prompt:"Rewrite Riley’s message to Sam again. Put the ask first, give a reason that matters to Sam with evidence, cut the hedges and apologies, end with a specific next step, and check it for honesty. Then compare it with your starting message.",
       text:"**Final task: a request for a standing desk.**\n\nThe lab opens Riley’s message to the manager, Sam, again.\n\n**Your job:** rewrite it so Sam knows what Riley wants and why, and finds it easy to answer.\n\n**This time:**\nFirst, note the claim, one or two reasons that matter to Sam, and the evidence.\nThen put the ask in the subject line or the first two sentences.\nNext, cut every hedge and apology that only shows nerves.\nThen end with a specific, easy next step.\nFinally, run the five honesty checks.\n\n**Facts Riley could use:**\n- Riley spends most of the day at the desk, on long calls and writing reports.\n- Riley has back pain in the afternoons.\n- Riley writes the team’s weekly report for Sam in the afternoons.\n- A desk riser goes on top of an ordinary desk and costs less than a new desk.\n- Riley and Sam have a check-in every Thursday.\n\nUse any of these facts, and leave out what you don’t need. Don’t invent numbers or quotes.",
       rubric:["The request is clear in the subject or the first two sentences","There is at least one reason that matters to Sam, with evidence","I cut the hedges and apologies that only show nerves","The ending gives a specific, easy next step","Every reason could be true for Riley. Nothing is invented or exaggerated","I compared it with my starting message, using “⇄ Before and after”"]},
      "A model is at the start of the next part."
    ]},
    {h:"A model message", body:[
      "Here is one way Riley could write it. Compare it with yours.",
      {ex:"Hi Sam,\n\nCould I get a standing desk, or a desk riser for my current desk? I’d like to start using it this month.\n\nI spend most of the day at my desk, and I have back pain in the afternoons. That is when I write the team’s weekly report for you, so standing for part of the afternoon should help me stay focused on it.\n\nA riser goes on top of the desk I have, so it costs less than a new desk. I’m happy to look at options with the office manager.\n\nCould we talk about it at our check-in on Thursday?\n\nThanks,\nRiley", label:"A model message"},
      {list:["**The ask is in the first sentence,** with a cheaper option that makes yes easier.","**One reason matters to Sam:** the weekly report Sam reads is written in the afternoons, when Riley’s back hurts most.","**The evidence is true and from the brief:** time at the desk, afternoon back pain, the report. No invented numbers.","**The hedges are gone,** and so are the apologies. “Could I…?” stays polite.","**The next step is specific:** Thursday’s check-in.","Your message may be quite different and still work well. Check it against the rubric, not against this model."]}
    ]},
    {h:"Compare your two messages", body:[
      {h:"Your turn 3"},
      "Open your final message in the lab and tap “⇄ Before and after” at the top of the task. “Both texts” shows the two versions side by side, with their word counts and text checks, and “Changes marked” marks each word you added or cut. Then answer on paper or in notes:",
      {ol:["Where is the ask in each version? Count the sentences before it.","How many hedges and apologies did each version have?","Which reasons in the new version matter to Sam?","What is the next step in each version?","Run the five honesty checks on your new version. Does it pass all five?"]},
      "What many people notice is at the start of the next part."
    ]},
    {h:"Check Your turn 3", body:[
      "**What many people notice in Your turn 3.**",
      {list:["The starting version often kept Riley’s polite doubt (“I was wondering if…”) and some apology. The final version usually starts with a clear, polite question.","The starting version often gave only Riley’s reasons. The final one usually adds one that matters to Sam.","Many starting versions ended with “Let me know.” Final versions more often name a time.","Some final versions are a little longer, because each reason now has evidence. That is fine when every sentence does a job."]},
      "Whatever you found, you can now build a persuasive message, adapt it for a review, a letter, a job or a cause, and check it for honesty. Unit 11 turns to writing for screens, where the same point-first habits help readers who scan."
    ]},
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Only statistics, or only a sad story","One story to make it real, a few numbers to show size and impact"],["Using someone’s story without asking","Ask for consent first, and use their words with their permission"],["Pity words: “helpless,” “poor souls”","Show what people do, want and say"],["“Your gift can change everything”","A real amount and a real result"],["A deadline with no real reason","The real reason for the date, or no deadline"],["Sending without a final check","Run the five honesty checks"]]}
    ]},
    {h:"Key words", body:[{terms:["fundraising-appeal","identifiable-victim-effect","honest-persuasion","manipulation","false-urgency","dark-pattern"]}]}
   ],
   try:[
    {id:"w1u10-l5-x1", after:0, type:"order", q:"Put the parts of an appeal in the order shown in this lesson.", items:[
      {t:"One person or one situation", why:"Readers picture the need first."},
      {t:"The need, with numbers", why:"Then they see how big it is."},
      {t:"What a specific gift does", why:"It links an amount to a result."},
      {t:"The ask: how, and by when", why:"This is a clear next step, with a real reason for the date."},
      {t:"Thanks, and how donors will hear back", why:"It closes the appeal and builds trust for the next one."}]},
    {id:"w1u10-l5-x2", after:1, type:"mcq", q:"In the review of health messages described in this lesson, what did **statistics** affect more than stories did?", options:[
      {t:"What people intended to do", why:"Stories had more effect on intentions."},
      {t:"People’s beliefs and attitudes", ok:true, why:"Statistics shaped what people believed; stories shaped what they planned to do."},
      {t:"How long people remembered the message", why:"The lesson doesn’t report a finding on memory."},
      {t:"Nothing: stories were stronger on every measure", why:"Statistics were stronger on beliefs and attitudes."}]},
    {id:"w1u10-l5-x3", after:2, type:"mcq", q:"A food bank wants to tell the story of Teresa, who uses it. She agreed and gave a quote. Which sentence treats her with respect?", options:[
      {t:"“Poor Teresa is a helpless mother who can’t even feed her own family.”", why:"It uses pity words that reduce her to her problem."},
      {t:"“Teresa works two part-time jobs. ‘The food bank helps my kids eat well,’ she says.”", ok:true, why:"It shows what she does and wants, in her own words."},
      {t:"“Teresa’s suffering is a tragedy that should make you feel ashamed.”", why:"It uses her story to make readers feel guilty."},
      {t:"“Teresa, a single mother of three from 14 Oak Street, cried when she told us her story.”", why:"Her address is private, and her tears are used for effect."}]},
    {id:"w1u10-l5-x4", after:3, type:"spot", q:"Tap the numbers in this appeal that could mislead readers.", ask:"could mislead", parts:[
      {t:"We have raised $1,140 of our $3,000 goal.", flag:false, why:"It gives the goal and the progress plainly."},
      " ",
      {t:"100% of every gift goes straight to the children,", flag:true, why:"This is rarely true: most groups spend some money on training, rent or other costs. Say where the money goes instead."},
      " ",
      {t:"and $15 buys one book a child can keep.", flag:false, why:"It links a real cost to a real result."},
      " ",
      {t:"Every gift this week will be doubled!", flag:true, why:"This is honest only if a donor has promised to double gifts, and nothing says one has."},
      " ",
      {t:"30 children are on our waiting list.", flag:false, why:"It is a true number that shows the need."}]},
    {id:"w1u10-l5-x5", after:6, type:"match", q:"Match each honesty check with the question it asks.", pairs:[
      ["True","Have I checked every fact and number?","It allows no invented or unchecked claims."],
      ["Complete enough","Did I leave out a key fact because it hurts my case?","There is no cherry-picking."],
      ["Fair to others","Would people who disagree recognize their view?","It states the other side as a steelman."],
      ["Open","Have I said what I gain, and who I am?","Disclose connections and sponsors."],
      ["Free","Can the reader say no easily, with no false deadline?","It rules out pressure tactics."]]},
    {id:"w1u10-l5-x6", after:7, type:"sort", q:"Is each line honest, or a pressure tactic?", buckets:["Honest","Pressure tactic"], items:[
      {t:"Please give by June 30, when our grant year ends.", b:0, why:"It gives a real deadline with its real reason."},
      {t:"Only 2 hours left! (The timer restarts each time you open the page.)", b:1, why:"This is false urgency: the deadline isn’t real."},
      {t:"If you don’t give today, it’s your fault if a child goes hungry.", b:1, why:"It uses guilt and shame instead of reasons."},
      {t:"You can stop these emails at any time with one click.", b:0, why:"It makes saying no easy."},
      {t:"A donation form with “Give monthly” already checked", b:1, why:"A pre-checked box turns a one-time gift into a repeating one without a real choice."},
      {t:"A local business has promised to match gifts up to $500 until May 1.", b:0, why:"This is honest, if it is true: a real promise with a real limit."}]},
    {id:"w1u10-l5-x7", after:7, type:"mcq", q:"A club’s appeal ends: “If you can’t spare $10 for these children, what does that say about you?” Every fact in the appeal is true. Which honesty check does this line fail?", options:[
      {t:"True", why:"The facts are true. The problem is how the line pushes readers."},
      {t:"Open", why:"The sender is clear, and nothing about who gains is hidden."},
      {t:"Free", ok:true, why:"It uses guilt and shame, so saying no feels like a moral failure. Readers should be able to say no easily."},
      {t:"Complete enough", why:"Nothing important is left out. The problem is pressure."}]},
    {id:"w1u10-l5-x8", after:9, type:"mcq", q:"Why does the model message for Riley end with “Could we talk about it at our check-in on Thursday?”", options:[
      {t:"It gives Sam a specific, easy next step at a time already planned", ok:true, why:"Sam doesn’t have to plan anything new. The ask is clear and easy to answer."},
      {t:"It pushes Sam to decide by Thursday, so there is less time to say no", why:"It invites a conversation; it doesn’t demand a decision."},
      {t:"It shows Riley is unsure about the request", why:"It is a clear, polite question, not doubt."},
      {t:"Every message must end with a question", why:"There is no such rule. Here a question is the easiest next step."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Check one real appeal", how:["Open a fundraising email, crowdfunding page or charity letter you received.","Find the story, the numbers, the impact line and the ask.","Run the five honesty checks. Note one thing it does well and one pressure tactic, if there is one."]},
      {t:"Write or improve one appeal", how:["If you help a school, club, religious group or charity, offer to write or improve its next appeal.","Ask permission before you use anyone’s story, and use their words.","Check every number with the person who knows it."]},
      {t:"Reflect", how:["Look back at your starting message from lesson 1. What is the biggest change?","Which kind of persuasive writing will you use most: requests, reviews, letters, cover letters or appeals?"]}
     ],
     proof:"An appeal for Reading Buddies and a final message for Riley in the Writing Lab. Notes that compare it with your starting message. One real appeal, checked with the five honesty checks."},
   read:[
    {book:"commprac", where:"Chapter 3 “Ethics”, Section 3.4 “Your Responsibility to Be Skeptical”", note:"Optional. Reading persuasion with care, as a reader and a writer."},
    {book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.2 “A Definition of Persuasion”", note:"Optional. Persuasion as a free choice, which this lesson’s honesty checks protect."}
   ]
  }
  ],
  cpBank:[
    {id:"w1u10-cp01", lesson:"w1u10-l1", level:2, q:"Which sentence is a specific ask?", options:[
      {t:"Could you approve the order by Friday, before the workshop?", ok:true, why:"It says what, who and by when, with the reason for the date."},
      {t:"Please consider my idea when you have a free moment.", why:"It gives no clear action and no date."},
      {t:"Let me know your thoughts on all of this whenever you can.", why:"It is vague: thoughts about what, and by when?"},
      {t:"I hope this all makes sense to everyone on the team.", why:"It is a hope, not a request."}]},
    {id:"w1u10-cp02", lesson:"w1u10-l1", level:3, q:"Farah asks her landlord to fix a broken window latch. Her only reason is “It annoys me.” What should she add first?", options:[
      {t:"An apology for bothering him with a small problem", why:"Apologies make a fair request sound unimportant."},
      {t:"A list of other buildings in the area with better windows", why:"Other buildings aren’t a reason for this repair."},
      {t:"A reason that matters to him, such as security, with a detail", ok:true, why:"A reader benefit with evidence gives the landlord a reason to act."},
      {t:"A stronger word, such as “outrageous,” to show how upset she is", why:"Loaded words don’t add reasons."}]},
    {id:"w1u10-cp03", lesson:"w1u10-l2", level:2, q:"Which line in a review shows what the reviewer didn’t test?", options:[
      {t:"The staff were friendly and fast.", why:"That is a judgment on something they did test."},
      {t:"We didn’t try the vegetarian menu.", ok:true, why:"It tells readers where the review stops."},
      {t:"Five stars, highly recommended!", why:"It is a verdict with no detail."},
      {t:"It was a little noisy on Friday night.", why:"It is a drawback they experienced."}]},
    {id:"w1u10-cp04", lesson:"w1u10-l2", level:3, q:"A company sends Bilal a free blender and asks for a review. What should he do?", options:[
      {t:"Write only good things, as a thank-you", why:"That turns a review into an ad readers can’t recognize."},
      {t:"Leave out the free blender, because he would have bought one anyway", why:"Readers should still know about the connection."},
      {t:"Refuse to write any review", why:"He may review it, honestly and with a disclosure."},
      {t:"Review it honestly and disclose the free blender near the top", ok:true, why:"A material connection should be disclosed, and the review should report what really happened."}]},
    {id:"w1u10-cp05", lesson:"w1u10-l3", level:2, q:"What is a news hook in a letter to the editor?", options:[
      {t:"The last sentence of the letter, which asks readers to act", why:"That is the ending, not the hook."},
      {t:"A strong headline in capital letters, so the letter stands out", why:"Editors usually write headlines, and capitals don’t make a letter timely."},
      {t:"A recent event that makes the letter timely", ok:true, why:"For example, an article or a coming vote. It answers the editor’s question: why publish this now?"},
      {t:"A quote from a famous person in the first line", why:"A quote can help, but it doesn’t make the letter timely."}]},
    {id:"w1u10-cp06", lesson:"w1u10-l3", level:3, q:"Jonas writes: “People who want the new stadium only care about money.” What is the best fix?", options:[
      {t:"State their real argument at its strongest, then answer it with evidence", ok:true, why:"A steelman and an answer persuade more than a guess about motives."},
      {t:"Remove the other side completely", why:"Leaving it out makes the letter one-sided."},
      {t:"Add “in my opinion” before the sentence", why:"It is still a guess about motives, and a straw man."},
      {t:"Use stronger words, to show readers how strongly he feels about it", why:"Loaded words make readers who disagree stop reading."}]},
    {id:"w1u10-cp07", lesson:"w1u10-l3", level:1, q:"What is an op-ed?", options:[
      {t:"A news report of an event", why:"A news report keeps the writer’s opinion out."},
      {t:"The publication’s own opinion, by its staff", why:"That is an editorial."},
      {t:"A short letter from a reader", why:"That is a letter to the editor."},
      {t:"A longer opinion article by a guest writer", ok:true, why:"The name comes from the page “opposite the editorial page.”"}]},
    {id:"w1u10-cp08", lesson:"w1u10-l4", level:2, q:"Which sentence is a proof point for “good with customers”?", options:[
      {t:"I have always loved working with people of all kinds.", why:"It states a feeling, with no evidence."},
      {t:"My customer satisfaction score was 95% for two years.", ok:true, why:"A number and a time the reader can picture and check."},
      {t:"I am a real people person, with great energy and patience.", why:"It is an empty claim."},
      {t:"Customers are the most important part of any business.", why:"It is a general belief, not evidence about the writer."}]},
    {id:"w1u10-cp09", lesson:"w1u10-l4", level:3, q:"Hana’s experience includes a swimming medal, two years tutoring math, and a summer job selling ice cream. She applies to be a teaching assistant. What should her letter focus on?", options:[
      {t:"All three, in time order", why:"That repeats the résumé. Choose what matches."},
      {t:"The swimming medal, because it is the most impressive thing she has", why:"It is true, but it matches no need of the job."},
      {t:"Two years tutoring math, with a detail about her students", ok:true, why:"It matches the job most closely; a detail makes it proof."},
      {t:"Why she needs a job this year", why:"Her needs give the employer no reason to hire her."}]},
    {id:"w1u10-cp10", lesson:"w1u10-l4", level:2, q:"What is the most honest way to use an AI writing assistant for a cover letter?", options:[
      {t:"Use it for ideas, then rewrite in your own words and check every fact", ok:true, why:"The facts and voice stay yours, and nothing false gets in."},
      {t:"Let it add a few skills from the posting, so the letter fits the job better", why:"Adding skills you don’t have is dishonest."},
      {t:"Send its draft as it is, because the grammar will be correct", why:"It may contain facts that aren’t yours and generic phrases."},
      {t:"Ignore the employer’s rules about AI", why:"Some employers set rules; follow them."}]},
    {id:"w1u10-cp11", lesson:"w1u10-l5", level:2, q:"Which impact line is honest and specific?", options:[
      {t:"Your gift can change the world for children everywhere.", why:"It is vague, and no reader can check it."},
      {t:"$20 pays for one week of after-school snacks for a child.", ok:true, why:"An amount linked to a result, if that is the real cost."},
      {t:"Every penny you give goes straight to the children, always.", why:"Rarely true, and it hides real costs."},
      {t:"Thousands of lives are at stake tonight.", why:"It raises fear bigger than any facts given."}]},
    {id:"w1u10-cp12", lesson:"w1u10-l5", level:3, q:"A crowdfunding page says “Only 1 day left!” every day for three weeks. Which honesty checks does it fail?", options:[
      {t:"Only “Open”", why:"The sender is clear. The problem is the deadline."},
      {t:"Only “Fair to others”", why:"No one’s view is misrepresented."},
      {t:"None, because deadlines are normal", why:"Real deadlines are normal. This one is false."},
      {t:"“True” and “Free”", ok:true, why:"The deadline isn’t real, so it fails “True.” It pushes readers to act fast, so it fails “Free.”"}]}
  ],
  codex:[
    {id:"persuasive-writing", title:"Persuasive writing: claims, reasons and the ask", aka:["writing to persuade","persuasive message","request email","how to ask for something in writing","reader benefit","specific ask"], tags:["writing","persuasion"],
     summary:"How to build a written message that asks a reader to believe or do something: a claim, reasons that matter to the reader, evidence and a specific ask.",
     levels:{
      starter:["Persuasive writing asks a reader to believe or do something, and leaves them free to say no. Requests, reviews, letters to newspapers, cover letters and appeals are all persuasive writing.","Most persuasive messages have four parts. The **claim** says what you want. The **reasons** say why the reader should agree. The **evidence** shows each reason is true. The **ask** says what, who and by when.","Give reasons that matter to the reader, not only to you. “The hallway stays clear” persuades a building committee more than “I’m tired of carrying my bike.”",{key:"Claim, reasons the reader cares about, evidence they can check, and a specific ask."}],
      builder:["Writing is different from a talk. The reader can reread and check your evidence and forward the message, but can’t ask you what you meant. So the claim must be clear without your tone of voice, and the ask must be written plainly, usually in the first lines.","A **reader benefit** is what the reader, or the people they serve, gain by saying yes: time, money, safety, fewer complaints, a goal met. Personal reasons can still go in, stated plainly in one line.","A **specific ask** names the action, the person and the time, and makes the action easy from the page: the link, the date, the room or the amount.","Match your words to your evidence. Too many hedges (“I was just wondering if maybe…”) make a request sound unimportant. Claims stronger than your evidence (“This will definitely…”) invite doubt. “Could you…?”, “should” and “in my two-week trial” are polite, clear and honest."],
      pro:["The parts follow the Toulmin model of argument, named after the philosopher Stephen Toulmin and often taught for speech and argument: a claim, grounds (the evidence) and a warrant (the link between them). In short workplace messages, the order usually changes: the ask comes first, as in the inverted pyramid, and reasons follow.","Directness differs between cultures and workplaces. A softer opening, a greeting or a line of context may be expected. Keep the courtesy, but keep the ask easy to find.","Every persuasive text can be checked for honesty: true, complete enough, fair to others, open about interests, and free of pressure. A message that passes these checks may lose a decision now and then, but it keeps the reader’s trust for the next one."]},
     related:["persuasive-arguments","rhetorical-appeals","calls-to-action","persuasion-ethics","writing-reviews","fundraising-appeals"],
     read:[{book:"wfs", where:"Chapter 10, Section 10.9 “Persuasion”"},{book:"twe2", where:"Section 2.2 “Writing To Persuade”"}],
     sources:[{t:"Excelsior Online Writing Lab: Argument & Critical Thinking (CC BY-NC 4.0)", url:"https://owl.excelsior.edu/argument-and-critical-thinking/"},{t:"Technical Writing Essentials, expanded 2nd edition (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"}],
     checked:"2026-12"},
    {id:"writing-reviews", title:"Writing reviews that help people choose", aka:["how to write a review","product review","restaurant review","review criteria","balanced review","disclosure in reviews","fake reviews"], tags:["writing","persuasion","reviews"],
     summary:"How to write a useful, fair and honest review: a verdict, criteria with details, drawbacks, who it suits, and a disclosure when you have a connection to the seller.",
     levels:{
      starter:["A review is a small argument. The claim is a judgment: this is good, or not, for some readers. Your readers are deciding, and they borrow your experience.","Start with a one-line verdict. Then say how you used the thing, judge it on three or four **criteria** that matter to readers (price, quality, service, ease), with a detail for each, name a drawback, and say who it suits.",{key:"Details, not feelings: what happened, how much, how long."}],
      builder:["Good criteria depend on the reader: Wi-Fi and noise for people who work in cafés, data privacy for a budgeting app, reading age for a children’s book. Judge every option by the same criteria.","A **balanced review** gives the good and the bad in proportion. It separates the thing from bad luck (a late delivery), says what wasn’t tested, and doesn’t give away the ending of a story.","A fair negative review reports facts, keeps a calm tone, criticizes the service rather than a person, admits it may have been one bad day, and is updated if the business fixes the problem. Clearly label opinions as opinions."],
      pro:["A **material connection** (a free product, payment, a discount, a commission, a job or a family link) should be disclosed clearly, near the top. The term is used in the US Federal Trade Commission’s Endorsement Guides. Some review sites don’t accept reviews from owners, staff or family even with a disclosure.","A **fake review** pretends to be an honest customer’s opinion when it isn’t: for example, one written by someone who never used the thing, one paid for to get a positive rating, or one that hides a link to the seller or a competitor. In 2024 the FTC adopted a rule against fake reviews in the United States, and many other countries have consumer laws on the same problem.","As a reader, look for details of real use and at least one drawback. Very short, very similar or bunched reviews are warning signs, but none of them proves a review is fake on its own."]},
     related:["persuasive-writing","news-opinion-sponsored","tone-register-connotation-writing"],
     read:[{book:"wwm", where:"Part “Writing to Evaluate”"}],
     sources:[{t:"Write What Matters (Idaho, CC BY-NC-SA 4.0)", url:"https://idaho.pressbooks.pub/write/"},{t:"FTC: Final rule banning fake reviews and testimonials (August 14, 2024)", url:"https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"}],
     checked:"2026-12"},
    {id:"opinion-writing", title:"Letters to the editor and opinion pieces", aka:["letter to the editor","op-ed","opinion article","news hook","writing an opinion piece","commentary"], tags:["writing","persuasion","opinion"],
     summary:"How to write a short letter to the editor or a longer op-ed: one claim, a news hook, checkable evidence and a fair answer to the other side.",
     levels:{
      starter:["A **letter to the editor** is a short reply from a reader, often answering a recent article. An **op-ed** is a longer guest opinion article. An editorial is the publication’s own opinion.","Make one claim, and state it in the first two or three sentences. Open with a **news hook**: the recent article, vote or event that makes your letter timely.",{key:"One claim, a reason to publish it now, and evidence readers can check."}],
      builder:["Letters are often about 150 to 300 words and op-eds about 600 to 900, but each publication sets its own rules. Many ask for your name, town and contact details, and some ask about AI use.","A common op-ed shape is: the hook and the claim; the strongest reason, with evidence; another reason; the other side, stated fairly; your answer; and what readers can do.","Name sources in the sentence (print has no links), give numbers a size readers can feel (“about 1.5% of the budget”), use a personal story as one piece of evidence, not the only one, and avoid cherry-picking."],
      pro:["State the other side as a **steelman**, not a straw man, and answer it with a concession and a rebuttal. In Daniel O’Keefe’s 1999 review, on topics other than advertising, messages that raised and answered the other side were more persuasive than one-sided ones; messages that raised it without answering were less persuasive.","Keep the tone firm and fair: criticize the plan, not people; don’t guess motives; avoid loaded words. Editors usually write the headline, so a fair letter can still appear under a sharp one.","The same skills work for comments to a council, posts on community sites and messages to elected representatives."]},
     related:["persuasive-writing","answering-objections","building-an-argument","fallacies-in-speech","news-opinion-sponsored"],
     read:[{book:"wwm", where:"Part “Writing to Persuade”"},{book:"commprac", where:"Chapter 7 “Logic & Reasoning”, Section 7.4 “Rebuttal: How to Respond to Opposing Arguments”"}],
     sources:[{t:"Excelsior Online Writing Lab: Argument & Critical Thinking (CC BY-NC 4.0)", url:"https://owl.excelsior.edu/argument-and-critical-thinking/"},{t:"Write What Matters (Idaho, CC BY-NC-SA 4.0)", url:"https://idaho.pressbooks.pub/write/"}],
     checked:"2026-12"},
    {id:"cover-letters", title:"Cover letters", aka:["covering letter","application letter","motivation letter","job application letter","tailored application","proof points"], tags:["writing","persuasion","work"],
     summary:"How to write a cover letter that matches your evidence to what the job needs, with proof instead of empty claims.",
     levels:{
      starter:["A cover letter goes with a job application and argues one claim: I can do this job well. The résumé lists what you have done; the letter connects your best experience to this job.","Read the posting first. Mark its three or four main needs, and match one piece of your experience to each. Leave out what matches nothing.",{key:"Match evidence to needs; prove it with details."}],
      builder:["A common shape fits on one page: the job, where you saw it and why you fit; one or two paragraphs of matched experience; one or two true sentences about why this organization; and a closing that mentions your résumé, says when you are free to talk and thanks the reader.","Replace empty claims (hard-working, passionate, team player) with **proof points**: a number, a time or a result. The STAR method (Situation, Task, Action, Result) shrinks to two or three sentences.","Write to a named person if the posting gives one; otherwise “Dear Hiring Manager” is fine. Follow the format the posting asks for."],
      pro:["Customs differ by country and field: the name (covering letter, application letter, motivation letter), the length, the level of formality, and which personal details are expected or even allowed. Some employers use online forms instead of letters.","Keep titles, dates and numbers exact; employers check references and ask about details. Gaps need at most one plain sentence. Don’t include ID numbers or other details the posting doesn’t ask for.","AI writing assistants can help with structure and checking, but they produce generic phrases and may add skills that aren’t yours. Rewrite in your own words, check every fact, follow the employer’s rules on AI, and don’t paste private documents into tools whose data use you don’t know."]},
     related:["star-interview-answers","hard-interview-questions","persuasive-writing","short-pitch"],
     read:[{book:"wwm", where:"Part “Writing for Employment”"},{book:"bcs", where:"Chapter 9, section “Résumé”"}],
     sources:[{t:"Write What Matters (Idaho, CC BY-NC-SA 4.0)", url:"https://idaho.pressbooks.pub/write/"},{t:"Business Communication for Success (University of Minnesota Libraries Publishing, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/businesscommunication/"}],
     checked:"2026-12"},
    {id:"fundraising-appeals", title:"Appeals for a cause, and honest persuasion", aka:["fundraising letter","donation appeal","crowdfunding page","charity email","telling stories with dignity","honesty checks for persuasion"], tags:["writing","persuasion","ethics"],
     summary:"How to write an appeal for a cause with one respectful story, true numbers and a clear ask, and five checks that keep any persuasion honest.",
     levels:{
      starter:["An appeal asks readers to give money, time or support. A common order is: one person or situation; the need, with numbers; what a specific gift does; the ask, with a real reason for any date; and thanks.","Tell people’s stories only with their consent, in their own words where you can, and without pity words such as “helpless.”",{key:"One true story, honest numbers, a clear ask, and no pressure."}],
      builder:["Deborah Small, George Loewenstein and Paul Slovic found that people gave more after reading about one girl, Rokia, than after reading statistics, and adding the statistics to her story didn’t help. Simon Zebregs and colleagues (2015) found that statistics affected beliefs and attitudes more, and stories affected intentions more. Many appeals use one story and a few numbers.","Impact lines must be real costs (“$15 buys one book a child can keep”). Give the goal and the progress, say honestly where money goes, and claim a matching gift only if a donor has promised one, up to a stated amount."],
      pro:["Five honesty checks work for any persuasive text: **true** (facts checked), **complete enough** (no cherry-picking), **fair to others** (a steelman, no insults), **open** (disclose interests, sponsors and AI use where required), and **free** (easy to say no, no pressure tactics).","Pressure tactics in writing include false urgency, fake scarcity, guilt and shame, pre-checked boxes and fear bigger than the facts. Designs that trick people are called dark patterns. They may raise money once, but readers who notice stop trusting the sender.","Protect privacy. Don’t give addresses or identifying details without consent, take extra care with children, and add a note when a name has been changed."]},
     related:["stories-and-numbers","persuasion-ethics","pressure-tactics","persuasive-writing","writing-reviews"],
     read:[{book:"commprac", where:"Chapter 3 “Ethics”, Section 3.4 “Your Responsibility to Be Skeptical”"},{book:"eps", where:"Chapter 13 “Persuasive Speaking”, Section 13.2 “A Definition of Persuasion”"}],
     sources:[{t:"Excelsior Online Writing Lab: Argument & Critical Thinking (CC BY-NC 4.0)", url:"https://owl.excelsior.edu/argument-and-critical-thinking/"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"specific-ask", term:"Specific ask", def:"A request that says what you want, from whom and by when, and makes the next step easy, such as “Could you reply by Thursday?”", codex:"persuasive-writing"},
    {id:"reader-benefit", term:"Reader benefit", def:"What the reader, or the people they are responsible for, gain by saying yes: time, money, safety or a goal met.", codex:"persuasive-writing"},
    {id:"review-criteria", term:"Criteria (in a review)", def:"The standards you judge something by, such as price, quality, service or ease of use. One standard is a criterion.", codex:"writing-reviews"},
    {id:"balanced-review", term:"Balanced review", def:"A review that gives the good and the bad in proportion to how much they matter, and says who the thing suits.", codex:"writing-reviews"},
    {id:"material-connection", term:"Material connection", def:"A link between a reviewer and a seller that readers might not expect, such as a free product, payment or a family tie. It should be disclosed.", codex:"writing-reviews"},
    {id:"fake-review", term:"Fake review", def:"A review that pretends to be an honest customer’s opinion when it isn’t, for example by someone who never used the thing or who hides a link to the seller.", codex:"writing-reviews"},
    {id:"letter-to-the-editor", term:"Letter to the editor", def:"A short letter from a reader to a newspaper or magazine, often answering something it published recently.", codex:"opinion-writing"},
    {id:"op-ed", term:"Op-ed", def:"A longer opinion article by a guest writer. The name comes from the page “opposite the editorial page.”", codex:"opinion-writing"},
    {id:"news-hook", term:"News hook", def:"A recent event, such as an article, a coming vote or a new report, that makes a piece of writing timely.", codex:"opinion-writing"},
    {id:"cover-letter", term:"Cover letter", def:"A short letter sent with a job application that connects the applicant’s best experience to what the job needs.", codex:"cover-letters"},
    {id:"tailored-application", term:"Tailored application", def:"A job application written for one posting, matching the applicant’s evidence to that job’s needs.", codex:"cover-letters"},
    {id:"fundraising-appeal", term:"Fundraising appeal", def:"A letter, email, page or post that asks readers to give money, time or support to a cause.", codex:"fundraising-appeals"},
    {id:"honest-persuasion", term:"Honest persuasion", def:"Persuasion that gives readers true information and a real choice: facts checked, nothing key hidden, the other side treated fairly, interests disclosed and no pressure tactics.", codex:"fundraising-appeals"}
  ],
  bank:[
    {id:"w1u10-q01", lesson:"w1u10-l1", level:1, q:"Which three parts does a specific ask include?", options:[
      {t:"A greeting, an apology and a thank-you", why:"Polite parts, but none of them says what to do."},
      {t:"The problem, its history and your feelings", why:"It gives background, not an ask."},
      {t:"What you want, from whom, and by when", ok:true, why:"With those three, the reader knows exactly what to do."},
      {t:"Three reasons and three pieces of evidence", why:"Reasons support the ask; they aren’t the ask."}]},
    {id:"w1u10-q02", lesson:"w1u10-l1", level:2, q:"Ivan’s reason is: “The café’s Wi-Fi is too slow for video calls.” Which sentence is evidence for it?", options:[
      {t:"“On three visits, my calls froze every few minutes, and a speed test showed 2 Mbps.”", ok:true, why:"Events and a number a reader could check."},
      {t:"“Everyone I have talked to at the café, including two of the staff, says the Wi-Fi there is bad.”", why:"Readers can’t check what “everyone” said, and it gives no measurement."},
      {t:"“The café should fix its Wi-Fi.”", why:"That is the claim, not evidence."},
      {t:"“Slow Wi-Fi is very annoying.”", why:"It states a feeling, not evidence."}]},
    {id:"w1u10-q03", lesson:"w1u10-l1", level:2, q:"Which is the best rewrite of “I was just wondering if maybe it might be possible to perhaps leave early on Friday?”", options:[
      {t:"“I’m leaving early on Friday.”", why:"It is clear, but it is no longer a request. It may sound rude."},
      {t:"“Sorry, but is there any chance I could maybe leave early on Friday?”", why:"It is still full of apology and doubt."},
      {t:"“I would really, really appreciate it if I could leave early on Friday.”", why:"Extra intensifiers add length, not clarity."},
      {t:"“Could I leave at 3 p.m. on Friday? My report will be finished by noon.”", ok:true, why:"It is polite, clear and specific, with a reason that matters to the manager."}]},
    {id:"w1u10-q04", lesson:"w1u10-l1", level:3, q:"Priya writes to her children’s school asking for a crossing guard at the main gate. Her reasons: “My son is nervous crossing” and “I worry every morning.” What would make her letter more persuasive to the school?", options:[
      {t:"Adding that she will be very upset if nothing is done", why:"Another personal feeling, and it sounds like pressure."},
      {t:"A reason that matters to the school, with evidence", ok:true, why:"The school is responsible for all its students. A fact such as how many children cross at a busy time gives it a reason to act."},
      {t:"Saying that every other school has a crossing guard", why:"It is vague, probably untrue, and not a reason for this school."},
      {t:"Making the letter longer so it seems more serious", why:"Length doesn’t add reasons."}]},
    {id:"w1u10-q05", lesson:"w1u10-l1", level:1, q:"Why must the evidence in a persuasive message be strong enough for a second reading?", options:[
      {t:"Because written messages must be longer than talks", why:"Length isn’t the reason."},
      {t:"Because readers never trust anything in writing", why:"It is too strong. Readers trust writing that holds up."},
      {t:"Because a reader can go back, check it and forward it to others", ok:true, why:"A page stays. Weak evidence is easy to find and easy to share."},
      {t:"Because grammar matters more in writing", why:"Grammar matters, but this is about evidence."}]},
    {id:"w1u10-q06", lesson:"w1u10-l1", level:2, q:"Beatriz tried a new filing system for one month and found documents faster. Which sentence claims more than her evidence shows?", options:[
      {t:"“This system will make every office in the company more efficient.”", ok:true, why:"One person, one month: the evidence can’t show that every office will gain."},
      {t:"“In my one-month trial, I found documents faster than with the old system.”", why:"Exactly what she found, and how much evidence there is."},
      {t:"“It should save the team some time, too.”", why:"“Should” is suitably careful."},
      {t:"“Could we try it as a team for a month?”", why:"It is a request, not a claim."}]},
    {id:"w1u10-q07", lesson:"w1u10-l1", level:2, q:"Which reason is a reader benefit for a landlord asked to fix a leaking pipe?", options:[
      {t:"“The sound of dripping is annoying.”", why:"It is true for the tenant, but it gives the landlord little."},
      {t:"“I deserve a nice home.”", why:"It states a feeling about rights, not a reason that matters to the landlord."},
      {t:"“My friend’s landlord fixes things like this within a day.”", why:"Another landlord isn’t a reason for this one."},
      {t:"“Water is staining the ceiling below, and leaks get worse.”", ok:true, why:"The landlord pays for damage, so a repair now matters to them, and the stain is evidence."}]},
    {id:"w1u10-q08", lesson:"w1u10-l2", level:1, q:"What are review criteria?", options:[
      {t:"The star rating you give", why:"Stars are the result. Criteria are what you judge."},
      {t:"The standards you judge by, such as price, quality and service", ok:true, why:"Criteria tell readers what you looked at."},
      {t:"The rules a review site sets about what you may and may not post", why:"Those are site rules, not standards for judging the thing."},
      {t:"Your feelings about the product", why:"Feelings aren’t standards readers can use."}]},
    {id:"w1u10-q09", lesson:"w1u10-l2", level:2, q:"Which first line works best as the verdict of a review?", options:[
      {t:"“I went to this restaurant last week with my family, on a Saturday evening.”", why:"It gives background, not a judgment."},
      {t:"“We had the pasta, the salad and two desserts.”", why:"It gives details of what they ate, but no judgment."},
      {t:"“There is a lot to say about this place.”", why:"It is throat-clearing, with no verdict yet."},
      {t:"“Great value for family dinners, but too loud for a quiet date.”", ok:true, why:"It gives a judgment, the main reason and who it suits, in one line."}]},
    {id:"w1u10-q10", lesson:"w1u10-l2", level:2, q:"A package arrived late because of the delivery company, but the lamp inside works perfectly. What should a fair review say?", options:[
      {t:"Say the delivery was late, and judge the lamp itself", ok:true, why:"It separates bad luck from the thing being reviewed."},
      {t:"One star, because the whole experience was bad", why:"That punishes the lamp for the delivery company’s delay."},
      {t:"Nothing about the delivery", why:"Readers may want to know; just say whose problem it was."},
      {t:"That the store is dishonest", why:"A late delivery is no evidence of dishonesty."}]},
    {id:"w1u10-q11", lesson:"w1u10-l2", level:3, q:"Elif’s uncle owns a new bakery. She has bought bread there twice, paid full price, and liked it. She wants to post a review. What is the most honest choice?", options:[
      {t:"Post five stars and say nothing about her uncle, because she paid", why:"Paying doesn’t remove the family link. Readers should know."},
      {t:"Ask friends who haven’t been there to post reviews too", why:"Reviews from people who didn’t visit are fake reviews."},
      {t:"Check the site’s rules, and if allowed, disclose the family link", ok:true, why:"A family tie is a material connection, so it goes clearly near the top. Some sites ban such reviews, so the rules come first."},
      {t:"Post a review on a competitor’s page saying the bread there is worse", why:"That is a fake review, and unfair to the competitor."}]},
    {id:"w1u10-q12", lesson:"w1u10-l2", level:2, q:"Which sentence criticizes fairly?", options:[
      {t:"“The cashier was clearly lazy and stupid.”", why:"An insult and a guess about a person who could be identified."},
      {t:"“We waited 20 minutes to pay, with only one register open.”", ok:true, why:"Facts about the service that readers can use."},
      {t:"“This store is a total scam.”", why:"It makes a serious claim with no evidence."},
      {t:"“They obviously hate their customers.”", why:"It is a guess about feelings."}]},
    {id:"w1u10-q13", lesson:"w1u10-l2", level:1, q:"What is a fake review?", options:[
      {t:"Any negative review", why:"Honest negative reviews are real reviews."},
      {t:"A review with spelling mistakes or a few grammar errors in it", why:"Spelling and grammar don’t make a review fake."},
      {t:"A short review", why:"Short reviews can be honest and useful."},
      {t:"A review that pretends to be an honest customer’s view", ok:true, why:"For example, by someone who never used the thing, or who hides a link to the seller."}]},
    {id:"w1u10-q14", lesson:"w1u10-l2", level:2, q:"Why does a useful review say how the writer used the thing (for example, “every day for three months”)?", options:[
      {t:"So readers know how much experience the review is based on", ok:true, why:"One try and three months of use lead to very different reviews."},
      {t:"To make the review longer", why:"Length isn’t the goal."},
      {t:"Because review sites require it", why:"Most don’t; it helps readers anyway."},
      {t:"To show the writer is an expert who can be trusted on every product", why:"It shows the writer’s experience with one thing, not expert status."}]},
    {id:"w1u10-q15", lesson:"w1u10-l3", level:1, q:"What is the main difference between an editorial and an op-ed?", options:[
      {t:"An editorial is shorter", why:"Length varies; that isn’t the difference."},
      {t:"An op-ed has no opinion", why:"An op-ed is an opinion article."},
      {t:"Who writes it: the publication’s staff, or a guest", ok:true, why:"An editorial is the publication’s own opinion; an op-ed is by a guest writer."},
      {t:"An editorial is always about politics and elections", why:"Editorials cover many topics."}]},
    {id:"w1u10-q16", lesson:"w1u10-l3", level:2, q:"Which sentence names its source in the text, as print requires?", options:[
      {t:"“Studies show that bike lanes reduce crashes in cities of every size, and experts agree.”", why:"Which studies, and which experts? Readers can’t check it."},
      {t:"“According to the city’s 2025 traffic report, crashes on Elm Street fell from 14 to 6.”", ok:true, why:"It gives a named, dated source and specific numbers."},
      {t:"“It is well known that crashes fell.”", why:"“Well known” to whom? It gives no source and no numbers."},
      {t:"“Crashes fell (see link).”", why:"Print has no links, and the source isn’t named."}]},
    {id:"w1u10-q17", lesson:"w1u10-l3", level:2, q:"Kemal wants to write about a new tax on plastic bags. Which is the strongest news hook?", options:[
      {t:"“The city council votes on the bag tax next Monday.”", ok:true, why:"A decision coming up makes the letter timely."},
      {t:"“Plastic has been part of our lives for a very long time now.”", why:"It gives background, not news."},
      {t:"“Many people have opinions about plastic.”", why:"It is vague, and it is not timely."},
      {t:"“I have always disliked plastic bags.”", why:"It states a feeling, not a reason to publish now."}]},
    {id:"w1u10-q18", lesson:"w1u10-l3", level:3, q:"Rosa’s letter argues for a car-free day downtown. Her draft ignores the store owners who fear losing customers. What should she add?", options:[
      {t:"A line saying the store owners only care about their own money", why:"It guesses at motives, so it is a straw man."},
      {t:"Nothing: mentioning the other side helps them", why:"Leaving it out makes the letter one-sided, and raising it without answering would be worse."},
      {t:"Three more reasons for her side", why:"More reasons don’t answer the strongest objection."},
      {t:"The store owners’ concern, stated fairly and answered", ok:true, why:"A steelman with an answer is more persuasive than ignoring the other side."}]},
    {id:"w1u10-q19", lesson:"w1u10-l3", level:2, q:"Which sentence uses loaded language?", options:[
      {t:"“The plan would close the pool on weekdays.”", why:"It is a plain description."},
      {t:"“About 300 children use the pool in those months.”", why:"It gives a number in plain words, with no loaded words."},
      {t:"“This reckless plan will wreck our children’s future.”", ok:true, why:"“Reckless” and “wreck” make readers react before they think."},
      {t:"“The council should keep weekday hours.”", why:"It makes a firm claim in neutral words."}]},
    {id:"w1u10-q20", lesson:"w1u10-l3", level:2, q:"What does a concession do in an opinion piece?", options:[
      {t:"It asks readers to act", why:"That is the ending."},
      {t:"It admits what is true in the other side before you answer it", ok:true, why:"For example: “Parking is a real problem for the stores. But…”"},
      {t:"It gives up your claim", why:"You keep your claim; you only admit a fair point."},
      {t:"It names the source of each fact, such as a report or a city survey", why:"That is attribution, not a concession."}]},
    {id:"w1u10-q21", lesson:"w1u10-l3", level:2, q:"Why does a short letter with one claim often have a better chance of being printed?", options:[
      {t:"Editors have little space, and one clear point is easy to follow", ok:true, why:"Many publications set word limits and choose short, timely letters."},
      {t:"Editors print every short letter they get, in the order it arrives", why:"Editors choose; many good short letters are not printed."},
      {t:"Short letters don’t need to answer anything the paper published", why:"Letters often answer a recent article; that helps, whatever the length."},
      {t:"Readers of the letters page only read the first sentence of each letter", why:"It is an exaggeration. Many readers scan, but they do read short letters."}]},
    {id:"w1u10-q22", lesson:"w1u10-l4", level:1, q:"What should you do first when you write a cover letter?", options:[
      {t:"Choose a template and fill in the company name", why:"A template letter won’t match this job."},
      {t:"List all your adjectives", why:"Adjectives without proof don’t persuade."},
      {t:"Write the closing", why:"The plan comes before any paragraph."},
      {t:"Read the posting and mark the main needs", ok:true, why:"The needs decide which evidence goes in."}]},
    {id:"w1u10-q23", lesson:"w1u10-l4", level:2, q:"Which opening sentence is strongest?", options:[
      {t:"“I am applying for your Junior Designer job; I have designed posters for a nonprofit for two years.”", ok:true, why:"The job, the source and the main reason she fits."},
      {t:"“My name is Ines and I am writing this letter.”", why:"The reader already knows; this says nothing."},
      {t:"“To whom it may concern, I want a job.”", why:"It gives no job title and no reason why the writer fits."},
      {t:"“I have always dreamed of working in design, ever since I was a small child drawing posters for school.”", why:"A story about the writer’s dreams, not about the job."}]},
    {id:"w1u10-q24", lesson:"w1u10-l4", level:2, q:"Which phrase in a cover letter is an empty claim?", options:[
      {t:"“I trained six new staff members last year.”", why:"This is proof: it gives a number and an action."},
      {t:"“I answer about 40 calls a day.”", why:"This is proof: it gives a number and a task."},
      {t:"“I am a highly motivated self-starter.”", ok:true, why:"No evidence the reader can picture or check."},
      {t:"“I finished the course while working full time.”", why:"This is proof of planning and effort."}]},
    {id:"w1u10-q25", lesson:"w1u10-l4", level:3, q:"Omar applies for a job that needs “experience with budgets.” He helped his manager check one budget spreadsheet last year. What should his letter say?", options:[
      {t:"“I managed the department’s budget.”", why:"He didn’t; an interview question would show it."},
      {t:"“Last year I helped my manager check our department’s budget spreadsheet.”", ok:true, why:"It is exact and honest, and still relevant to the need."},
      {t:"Nothing about budgets, because his experience is too small to mention at all", why:"Small but real experience is worth stating accurately."},
      {t:"“I have extensive budget experience.”", why:"It is vague and exaggerated."}]},
    {id:"w1u10-q26", lesson:"w1u10-l4", level:2, q:"Which closing paragraph is best?", options:[
      {t:"“I really need this job because my rent is going up. Please hire me.”", why:"It is about the writer’s needs."},
      {t:"“Sorry this letter is so long.”", why:"It is an apology instead of a next step."},
      {t:"“Hope to hear from you.”", why:"It gives no next step and no thanks."},
      {t:"“My résumé is attached. I am free any weekday morning. Thank you.”", ok:true, why:"It mentions the résumé, gives an easy next step and says thank you."}]},
    {id:"w1u10-q27", lesson:"w1u10-l4", level:1, q:"What is a tailored application?", options:[
      {t:"An application written for one posting and its needs", ok:true, why:"It shows the employer you read their posting."},
      {t:"An application with a clean and nicely designed layout", why:"Layout helps, but tailoring is about content."},
      {t:"The same application sent to many different jobs at once", why:"That is the opposite."},
      {t:"An application written for you by a professional service", why:"Who writes it isn’t the point."}]},
    {id:"w1u10-q28", lesson:"w1u10-l4", level:2, q:"Why should Lina leave her school poetry prize out of her letter for the Program Assistant job?", options:[
      {t:"Because prizes are never relevant", why:"Some prizes match some jobs."},
      {t:"Because it is from too long ago", why:"Age isn’t the main reason here."},
      {t:"Because it matches none of the job’s needs", ok:true, why:"It is true, but it takes space from evidence that does match. The letter has room only for matched evidence."},
      {t:"Because it might not be true", why:"It is true; it just doesn’t match."}]},
    {id:"w1u10-q29", lesson:"w1u10-l5", level:2, q:"In the study about Rokia described in this lesson, which letter raised the most?", options:[
      {t:"The statistics alone", why:"The statistics raised the least."},
      {t:"Rokia’s story alone", ok:true, why:"One named girl moved people more than numbers, and adding numbers didn’t help."},
      {t:"Rokia’s story with the statistics", why:"Adding the statistics reduced giving compared with the story alone."},
      {t:"All three raised the same", why:"They raised different amounts."}]},
    {id:"w1u10-q30", lesson:"w1u10-l5", level:2, q:"Which sentence tells a person’s story with respect?", options:[
      {t:"“Helpless old Mr. Ruiz has no one in the world.”", why:"It uses pity words that reduce him to his problem."},
      {t:"“Mr. Ruiz, 79, is alone at 12 Park Lane, and he is lonely and sad most of the time.”", why:"His address is private, and the sentence speaks for him."},
      {t:"“Think of poor Mr. Ruiz and feel ashamed.”", why:"It uses his story to create guilt."},
      {t:"“Mr. Ruiz, 79, grows tomatoes. ‘Your visits are the best part of my week,’ he says.”", ok:true, why:"It shows what he does, in his own words, shared with consent."}]},
    {id:"w1u10-q31", lesson:"w1u10-l5", level:1, q:"Which honesty check asks “Can the reader say no easily, with no false deadline?”", options:[
      {t:"Free", ok:true, why:"Free choice means no pressure tactics."},
      {t:"True", why:"That check is about facts."},
      {t:"Open", why:"That check is about disclosing interests."},
      {t:"Complete enough", why:"That check is about not hiding key facts."}]},
    {id:"w1u10-q32", lesson:"w1u10-l5", level:3, q:"A school’s appeal says: “Every gift will be doubled!” No donor has promised to match gifts. The principal hopes one will. What should the appeal say?", options:[
      {t:"Keep the line, because a donor will probably appear before the appeal ends", why:"A hope isn’t a promise. The line is untrue now."},
      {t:"Change it to “Gifts may be doubled,” to be safe", why:"It is still misleading: readers will expect a match."},
      {t:"Remove it until a donor promises a match, then give the limit", ok:true, why:"A matching gift claim must be true, with its real limit."},
      {t:"Add a countdown timer, so that more people give before the end", why:"That adds pressure, and does nothing about the false claim."}]},
    {id:"w1u10-q33", lesson:"w1u10-l5", level:2, q:"Which is an example of false urgency?", options:[
      {t:"“Please give by June 30, when our grant year ends and the accounts close.”", why:"It gives a real deadline with its real reason."},
      {t:"“Offer ends tonight!” on a page that has said so all month", ok:true, why:"It is an invented deadline that pushes readers to act fast."},
      {t:"“Thank you for considering a gift.”", why:"It puts no pressure on the reader at all."},
      {t:"“$15 buys one book.”", why:"It is an impact line, not a deadline."}]},
    {id:"w1u10-q34", lesson:"w1u10-l5", level:2, q:"Why should an appeal give the goal and the progress (“$1,140 of $3,000”)?", options:[
      {t:"Because it makes the appeal longer", why:"Length isn’t the reason."},
      {t:"Because big numbers always impress readers, whatever they show", why:"Not the point; the numbers must be true and clear."},
      {t:"Because laws require it everywhere", why:"Not a general law; it is about honesty and clarity."},
      {t:"It is clearer and more honest than “Nearly there!”", ok:true, why:"Readers see exactly how far there is to go."}]},
    {id:"w1u10-q35", lesson:"w1u10-l5", level:1, q:"What is honest persuasion?", options:[
      {t:"Persuasion with true information and a real choice", ok:true, why:"It means facts are checked, interests are disclosed, the other side is treated fairly and there is no pressure."},
      {t:"Persuasion that uses only facts, with no feelings or stories", why:"Feelings and stories can be honest when they fit the facts."},
      {t:"Persuasion that always wins", why:"Honest persuasion can lose; it keeps trust."},
      {t:"Persuasion that states facts but never makes a claim of its own", why:"Persuasion makes a claim; honesty is about how."}]}
  ]
});

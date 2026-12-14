/* Writing Craft · Unit 9 · Summaries, reports and proposals */
ICA.addUnit({
  id:"w1u9", track:"w1", n:9, title:"Summaries, reports and proposals", icon:"📋",
  blurb:"Much of the writing people do at work and in groups tells others what happened, what something says or what should happen next. In this unit you summarize a text fairly, write an executive summary that stands on its own, and write short reports, proposals and meeting notes that put the point first. You start and finish by summarizing the same article, so you can see what changed.",
  goals:[
    "Summarize a text fairly: its main point, its balance, its hedges and its numbers, in your own words, with credit",
    "Write a one-sentence summary and a one-paragraph summary of the same text",
    "Write an executive summary that a busy reader can act on without reading the rest",
    "Write a short progress report or incident report that keeps facts, interpretations and recommendations apart",
    "Write a short proposal with a clear problem, a costed solution, honest risks and a specific request",
    "Take meeting notes that record decisions and action items: who does what, by when"
  ],
  read:[
    {book:"twe2", where:"Appendix B “Writing a Summary”", note:"A short how-to for summaries, with the steps from reading to checking."},
    {book:"twe2", where:"Section 7.6 “Short and Long Reports”", note:"Kinds of reports and their usual parts."},
    {book:"bcs", where:"Chapter 9, “Business Proposal” and “Report”", note:"Workplace proposals and reports, part by part."},
    {book:"govukw", where:"Writing guidelines: “Write clear summaries”", note:"The UK government’s rules for the summary at the top of a page."}
  ],
  sources:[
    {t:"Writing to GOV.UK standards: Write clear summaries (Open Government Licence v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/summaries/"},
    {t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},
    {t:"Digital.gov, Plain language guide series: Organize (2025)", url:"https://digital.gov/guides/plain-language/principles/organize"}
  ],
  checkpoint:["w1u9-q05","w1u9-q11","w1u9-q18","w1u9-q25","w1u9-q32"],
  lessons:[
  /* ===================== LESSON 1 · Summarize fairly ===================== */
  {id:"w1u9-l1", title:"Summarize fairly", minutes:65,
   hook:{q:"A friend summarizes a news article for you: “The study proved that coffee is good for your heart.” The article said the study “found a small link” and “can’t show cause and effect.” What went wrong?", options:["Nothing: a summary is meant to make things simpler","The summary made the claim stronger than the article did","The summary is too short"], answer:1,
     reveal:"**The summary made the claim stronger.** “Found a small link” became “proved,” and the warning about cause and effect disappeared. The summary is shorter, and that is fine. But it now says something the article did not say. A fair summary is shorter and simpler, and it still means what the original means. This lesson shows how to write one."},
   goals:["Find the main point of a text and the job of each part","Write a one-sentence summary that gives the point, not only the topic","Check a summary for fairness: balance, hedges, numbers and whose view it is","Summarize in your own words and say where the ideas come from"],
   learn:[
    /* 0 */
    {h:"What a summary is for", body:[
      {lead:"A summary is a short version of a text. It gives the main points, in your own words, and says where they come from."},
      "You summarize more often than you may think. You tell your team what a long report says. You share an article in a group chat with one line about it. You write two sentences for a colleague who missed a call. A report starts with a summary for busy readers. In each case, someone will act on your version without reading the original.",
      "That is why summaries need care. Your reader trusts you to keep the meaning. A summary that adds, drops or bends something can mislead people who never see the source.",
      {table:[["","What it is","Length"],["Quotation","The source’s exact words, in quotation marks","Usually short"],["[[paraphrase|Paraphrase]]","One passage in your own words","About the same as the passage"],["[[summary-writing|Summary]]","Only the main ideas, in your own words","Much shorter than the source"]]},
      "All three need credit: you say where the words or ideas come from. The Codex entry {{quote-paraphrase-summary}} goes into citing sources for study and research. This lesson is about everyday summaries: for a team, a group, a newsletter or a report."
    ]},
    /* 1 */
    {h:"Your starting summary", body:[
      "Before you learn anything new, write one summary. In lesson 5 you will do the same task again, and the Writing Lab will show the two versions side by side. Don’t study first. Do what feels right today.",
      {lab:"write", tool:"draft", task:"w1u9-l1-s0", start:"summary-source", words:[40,70], textLabel:"Your brief", t:"Starting task: summarize an article",
       prompt:"Read the article about four-day school weeks. Then delete it from the sheet and write a summary of 40 to 70 words for a parent who will discuss the idea at a school meeting next week and has not read the article. The article is also in your brief, so you can still check it. Work quickly.",
       text:"**Starting task: summarize an article.**\n\nThe lab opens a short article about small school districts that have moved to a four-day week.\n\n**Your reader:** a parent in your town. Next week, the parents’ group will discuss whether your school should try a four-day week. This parent has not read the article and has two minutes.\n\n**Your job:** read the article once or twice. Then delete it from the sheet and write a summary of 40 to 70 words in its place. Say what the article reports, in your own words. The article stays here in your brief, so you can look at it again when you check.\n\nThere is no wrong answer. In lesson 5 you will write this summary again and compare.\n\n**The article: “Small towns try four-day school weeks”**\n\nA growing number of small rural school districts have moved to a four-day school week. Students attend school from Monday to Thursday, with longer days, and stay home or attend optional activities on Friday.\n\nDistrict leaders give several reasons for the change. The most common is hiring: in places where teacher pay is low, a three-day weekend helps districts attract and keep teachers. Some districts also hoped to save money on buses, heating and meals, although most report savings of only one or two percent of their budget.\n\nThe effects on learning are mixed. Several studies have found small drops in test scores, especially in math, while others found no clear change. Researchers say the results depend on how the extra day is used. Districts that offer tutoring or activities on Fridays seem to do better than districts that simply close.\n\nFamilies are divided as well. Many students and teachers like the schedule, but working parents of young children often have to find and pay for childcare on the fifth day.",
       rubric:["My summary is 40 to 70 words","A parent who reads only my first sentence knows what the article is about","I used my own words","My summary is in the lab, in place of the article"]},
      "The lab saves your summary on this device. When you finish, come back here. A model summary is in lesson 5."
    ]},
    /* 2 */
    {h:"Read first, then find the point", body:[
      "Most weak summaries start too early. The writer begins to write while still reading, and copies the first few sentences in a shorter form. The result follows the source line by line and often misses its point.",
      "Read the whole text first, without writing. Then ask one question: **what is the writer’s main point?** It may be in the first paragraph or in the last one, or the writer may never state it in one sentence. Then go through the text again and note the job of each part: the main claim, a reason, an example, a number, the other side, a warning. This is a [[reverse-outline|reverse outline]] of someone else’s text.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="w9a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-panel" x="50" y="6" width="240" height="44" rx="8" stroke-width="2"/><text x="170" y="26" text-anchor="middle" font-weight="bold">1. Read it all once</text><text class="s" x="170" y="42" text-anchor="middle">no notes yet</text><path class="d-ink" d="M170 50 V64" stroke-width="2" marker-end="url(#w9a1)"/><rect class="d-lup" x="50" y="68" width="240" height="44" rx="8" stroke-width="2"/><text x="170" y="88" text-anchor="middle" font-weight="bold">2. Find the point</text><text class="s" x="170" y="104" text-anchor="middle">what is the writer saying?</text><path class="d-ink" d="M170 112 V126" stroke-width="2" marker-end="url(#w9a1)"/><rect class="d-panel" x="50" y="130" width="240" height="44" rx="8" stroke-width="2"/><text x="170" y="150" text-anchor="middle" font-weight="bold">3. Note each part’s job</text><text class="s" x="170" y="166" text-anchor="middle">one short line per paragraph</text><path class="d-ink" d="M170 174 V188" stroke-width="2" marker-end="url(#w9a1)"/><rect class="d-panel" x="50" y="192" width="240" height="44" rx="8" stroke-width="2"/><text x="170" y="212" text-anchor="middle" font-weight="bold">4. Write from your notes</text><text class="s" x="170" y="228" text-anchor="middle">with the source closed</text><path class="d-ink" d="M170 236 V250" stroke-width="2" marker-end="url(#w9a1)"/><rect class="d-sage" x="50" y="254" width="240" height="40" rx="8" stroke-width="2"/><text x="170" y="279" text-anchor="middle" font-weight="bold">5. Check it against the source</text></svg>', alt:"Five boxes in a column, joined by arrows. 1. Read it all once, no notes yet. 2. Find the point: what is the writer saying? 3. Note each part’s job, one short line per paragraph. 4. Write from your notes, with the source closed. 5. Check it against the source.", cap:"From a source to a fair summary."},
      "Step 4 matters more than it looks. When the source is open in front of you, its sentences pull your sentences toward them. With the source closed, you write what you understood, in your own words. Then you open it again for step 5 and check."
    ]},
    /* 3 */
    {h:"The one-sentence summary", body:[
      "The shortest summary is one sentence. It is useful on its own, as the line you write when you share an article or a report. It is also the first sentence of a longer summary.",
      "A good one-sentence summary names the source and gives its **point**, not only its topic. If the source has an important “but” or “so,” the sentence keeps it.",
      {ex:"The town of Marlow replaced its old streetlights with LED lights last year. The town says its power bill for street lighting fell by about half. Some residents on Hill Road say the new lights are too bright at night, and the town is testing a dimmer setting.", label:"The source (a short news item)"},
      {table:[["Summary sentence","The problem"],["This article is about streetlights in Marlow.","It gives only the topic. What happened?"],["The new lights cut the power bill by half.","It gives one detail. It drops the complaints, and “about half” became “half.”"],["Marlow’s new LED streetlights cut its street-lighting bill by about half, the town says, but some residents find them too bright, and a dimmer setting is being tested.","None. It gives the point, the source of the claim and the important “but.”"]]},
      {tip:"Test your sentence: could someone act on it or repeat it correctly to a third person? If they would need to ask “so what happened?” you have written the topic, not the point."}
    ]},
    /* 4 */
    {h:"One sentence about a trial", body:[
      {h:"Your turn 1"},
      "Use paper or a notes app. Read this short report from a company newsletter. You will use it again in Your turn 2.",
      {ex:"Last spring, the 60 staff of Hollis Design tried a rule: no meetings on Wednesdays, for three months. At the end, the company asked staff what had changed. Of the 52 people who answered, 38 said they finished more focused work on Wednesdays.\n\nSeveral team leaders said planning got harder, because some meetings moved to Thursday, and Thursdays became very full. Two new staff members said they felt cut off, since Wednesday meetings had been their main chance to ask questions.\n\nThe managers’ report says the trial “probably helped focus,” but notes that the survey asked people what they felt, not what they produced. The company will keep the rule for now and check again in the fall. It is also adding a weekly drop-in hour for questions.", label:"The source"},
      {ol:["Write one line for the job of each paragraph.","Write a one-sentence summary of 40 words or fewer. Give the point, and keep the important “but.”"]},
      "A model is at the start of the next part."
    ]},
    /* 5 */
    {h:"Check Your turn 1", body:[
      {ex:"¶1 The trial, and the main result: most who answered felt more focused.\n¶2 The costs: full Thursdays, and new staff cut off.\n¶3 The managers’ careful view, and what happens next.\n\nOne sentence: Hollis Design’s trial of no-meeting Wednesdays seemed to help many staff focus, but it crowded Thursdays and left some new staff without help, so the company is keeping the rule, adding a drop-in hour and checking again in the fall.", label:"A model"},
      {list:["**It gives the point and the “but.”** A summary that says only “staff liked it” leaves out half the report.","**“Seemed to help”** keeps the managers’ caution. The survey measured feelings, not output.","**It ends with what happens next**, because that is what a reader at the company most wants to know.","Your sentence may use other words and still be fair. Check that it keeps the result, the costs and the decision."]}
    ]},
    /* 6 */
    {h:"Six checks for a fair summary", body:[
      {lead:"A [[fair-summary|fair summary]] says what the source says: no stronger, no weaker, and with the same balance."},
      "Shortening always means choosing. You can’t keep everything, so you choose what matters most. Fairness is about choosing in a way the writer of the source would accept. These six checks catch most problems:",
      {ol:["**The main point** is the writer’s point, not a detail that interested you.","**The balance** stays the same. If the source gives two sides, so does your summary, in about the same proportion. Choosing only the parts that support one view is [[cherry-picking]].","**The hedges** stay. If the source says “may,” “probably,” “some” or “in a small study,” keep that caution. This careful wording is called [[hedging]].","**The numbers** are exact, with what they count: “38 of the 52 who answered,” not “38 of the 60 staff.”","**Whose view it is** stays clear. “The city says the program works” is not the same as “The program works.”","**Your own opinion** stays out, or goes in a separate, clearly marked sentence after the summary."]}
    ]},
    /* 7 */
    {h:"Fair and unfair, side by side", body:[
      "Here are the same kinds of problems in short examples.",
      {table:[["The source says","Unfair summary","Fair summary"],["The new rule may reduce waiting times.","The new rule reduces waiting times.","The new rule may reduce waiting times."],["Most parents liked the plan; teachers were divided.","Parents liked the plan.","Most parents liked the plan, but teachers were divided."],["In a survey of 200 riders, 30% said…","30% of people said…","30% of 200 riders surveyed said…"],["The council says the park is safe.","The park is safe.","The council says the park is safe."]]},
      {warn:"**A myth:** “A summary has to be neutral, so it can never say what the writer thinks.” A summary reports what the source thinks, and it should say so plainly: “The author argues that…” What it must not do is add **your** view as if it were the source’s. If you want to comment, write the summary first and then a separate sentence: “In my view…”"}
    ]},
    /* 8 */
    {h:"Find the problems", body:[
      {h:"Your turn 2"},
      "Someone at Hollis Design wrote this summary of the trial for a group of other companies. Compare it with the source in Your turn 1. On paper or in notes, list every place where it is unfair, and say which of the six checks it fails. There are at least five problems.",
      {ex:"Hollis Design proved that banning meetings makes staff more productive. 38 of the 60 staff said they got more work done. A few team leaders complained, but that is normal with any change. The company has made the rule permanent. Clearly, every office should try this.", label:"An unfair summary"},
      "Answers are at the start of the next part."
    ]},
    /* 9 */
    {h:"Check Your turn 2", body:[
      {list:["**“Proved … more productive”** drops two hedges: the managers wrote “probably helped,” and the survey measured what people felt, not what they produced. (Hedges)","**“38 of the 60 staff”** is the wrong base. It was 38 of the 52 who answered. (Numbers)","**“A few team leaders complained, but that is normal”** adds the writer’s own judgment and makes a real problem sound small. (Opinion and balance)","**The new staff who felt cut off** are missing. That was one of the two main costs. (Balance)","**“Made the rule permanent”** is wrong. The company is keeping it for now and will check again in the fall. (The main point)","**“Clearly, every office should try this”** is the summary writer’s opinion, not the source’s. (Opinion)"]},
      "If you found four or more, you are reading carefully. These problems are common in summaries people share every day, often without any wish to mislead. The writer liked the idea, and the summary drifted toward it."
    ]},
    /* 10 */
    {h:"Your own words, and credit", body:[
      "A summary uses your own words and your own sentence shapes. Changing a few words in each of the source’s sentences is not enough. That is called [[patchwriting]]: the source’s structure stays, with some words swapped. Many schools treat it as plagiarism, even when it is not meant that way.",
      {ex:"Source: “Several team leaders said planning got harder, because some meetings moved to Thursday.”\nPatchwriting: Some team leaders said planning became more difficult, as certain meetings moved to Thursday.\nOwn words: Team leaders found Thursdays crowded with the meetings that moved there.", label:"Patchwriting and own words"},
      "Writing from notes with the source closed (step 4) is the simplest way to avoid patchwriting. If a short phrase from the source is exact and important, quote it in quotation marks: the managers said it “probably helped focus.”",
      "Say where the ideas come from. In everyday writing, a [[signal-phrase|signal phrase]] such as “The report says…” or “According to the city…” and a link or title are usually enough. In study and research, follow the citation style you are asked to use."
    ]},
    /* 11 */
    {h:"Length, order and proportion", body:[
      "How long should a summary be? As long as the reader needs, and much shorter than the source. Common lengths are one sentence (to share or to open a longer summary), one paragraph (for an email or a newsletter) and a page or less (for a long report).",
      "You don’t have to follow the source’s order. If your reader needs the result first and the source gives it last, put it first. But keep the **proportion**: if the source spends half its words on problems, the problems can’t shrink to three words in your summary.",
      {warn:"**A myth:** “A summary is the first and last sentence of each paragraph.” Sometimes those sentences carry the point, and often they don’t. Some writers put their point in the middle, or never state it in one sentence. Find the point first; then write it in your words."},
      "Leave out examples, stories, repeated points and background the reader doesn’t need. Keep numbers that the main point depends on, and round them only if the source does or the exact figure doesn’t matter."
    ]},
    /* 12 */
    {h:"Summarize a short report", body:[
      {h:"Your turn 3"},
      "Now write a full summary in the lab. The text to summarize is in the brief.",
      {lab:"write", tool:"draft", task:"w1u9-l1-s3", words:[60,110], textLabel:"Your brief", t:"Your turn 3: a fair summary for a newsletter",
       prompt:"Summarize the bike-share report in the brief in 60 to 110 words for your neighborhood newsletter. Start with a one-sentence summary. Keep both sides, the hedges, and the numbers with what they count. Write from notes, then check your summary against the source.",
       text:"**A fair summary for a newsletter.**\n\nYour neighborhood newsletter wants a short, fair summary of this report. Readers have different views on bike-share, so fairness matters.\n\n**The source:** a first-year report from the Port Ellis city transport office.\n\nPort Ellis started a bike-share program last April, with 300 bikes at 40 stations. In its first year, riders took about 210,000 trips. Most trips were short: the average was 12 minutes.\n\nThe city says the program is a success. Use was highest near the train station and the university. In a survey of 1,200 riders, one in four said they had used a bike instead of a car at least once a week.\n\nNot everyone agrees. Some store owners on Harbor Street say the stations took parking spaces their customers needed. Bikes were also often missing from stations on the hilly east side. Riders there said they could find a bike to ride down, but not one to ride back.\n\nThe program cost $1.1 million in its first year. Fares covered about 40 percent; the rest came from the city and a sponsor. The city council will decide in March whether to add 20 stations.\n\n**Your job:** 60 to 110 words. Start with one sentence that gives the point. Then add what the reader needs. Name the source (the city transport office’s report).",
       rubric:["My first sentence gives the point of the report, not only the topic","I kept the city’s view and the store owners’ and riders’ problems","Numbers say what they count (for example, riders surveyed, not all residents)","I kept the source’s hedges and added no opinion of my own","I used my own words and said where the facts come from","My summary is 60 to 110 words"]},
      "A model is at the start of the next part."
    ]},
    /* 13 */
    {h:"Check Your turn 3", body:[
      {ex:"Port Ellis’s bike-share had a busy first year, with about 210,000 trips, but also complaints, says the city transport office’s first-year report. The city calls the program a success. Riders used it most around the train station and the university, and a quarter of 1,200 riders surveyed said they used a bike instead of a car at least once a week. Some Harbor Street store owners say the stations cost their customers parking spaces, and east-side riders often found no bike for the ride back up the hill. Fares paid about 40% of the $1.1 million cost. In March, the council decides whether to add 20 stations.", label:"A model (107 words)"},
      {list:["**The first sentence gives the point** (a busy first year, with problems) and names the report.","**“The city calls the program a success”** keeps the claim as the city’s view.","**“A quarter of 1,200 riders surveyed”** says who was counted. “A quarter of residents” would be wrong.","**The sentences are new,** not the report’s sentences with words swapped.","**Both problems are there,** in about the same space the source gave them.","**The decision in March** is at the end, because it is what a reader can still influence. If your summary is different, check it against the rubric."]}
    ]},
    /* 14 */
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Starting to write while still reading","Read it all first, then find the point"],["Giving the topic instead of the point","Say what the source says about the topic"],["Dropping the other side or the “but”","Keep the balance of the source"],["Turning “may” into “does”","Keep the hedges"],["Swapping words in the source’s sentences","Write from notes, with the source closed"],["Adding your own view as if it were the source’s","Keep your opinion out, or put it in a separate, marked sentence"]]}
    ]},
    /* 15 */
    {h:"Key words", body:[{terms:["fair-summary","one-sentence-summary","patchwriting","signal-phrase","hedging","cherry-picking"]}]}
   ],
   try:[
    {id:"w1u9-l1-x1", after:0, type:"mcq", q:"Kemal reads a 3-page article and writes four sentences about its main ideas, in his own words, with the article’s title. What has he written?", options:[
      {t:"A quotation", why:"A quotation uses the source’s exact words in quotation marks."},
      {t:"A paraphrase", why:"A paraphrase restates one passage at about the same length. Four sentences for three pages is much shorter."},
      {t:"A review", why:"A review gives an opinion about the article. Kemal reported its ideas."},
      {t:"A summary", ok:true, why:"It gives only the main ideas, in his own words, with credit, and it is much shorter than the source."}]},
    {id:"w1u9-l1-x2", after:2, type:"order", q:"Put the steps for writing a summary in the order the lesson showed.", items:[
      {t:"Read the whole text once, without notes", why:"First you see the whole text, so you don’t copy its opening."},
      {t:"Decide what the writer’s main point is", why:"The point guides everything you keep."},
      {t:"Note the job of each part in one short line", why:"This shows which parts are claims, reasons, examples or the other side."},
      {t:"Write from your notes, with the source closed", why:"This keeps your words and sentences your own."},
      {t:"Check your summary against the source", why:"Last, you open the source again to check meaning, balance and numbers."}]},
    {id:"w1u9-l1-x3", after:3, type:"mcq", q:"Source: “The museum will close its east wing for six months from June for roof repairs. The main galleries stay open, and entry will be free during the work.” Which one-sentence summary gives the point?", options:[
      {t:"The museum has a roof that needs repairs.", why:"This is background. It doesn’t say what changes for visitors."},
      {t:"This news item is about the museum’s east wing.", why:"It gives only the topic."},
      {t:"The museum will be closed for six months from June, while the roof of the building is repaired by builders.", why:"This is wrong: only the east wing closes, and the main galleries stay open."},
      {t:"From June, the museum’s east wing closes for six months, but the main galleries stay open and entry is free.", ok:true, why:"It says what happens and when, keeps the important “but,” and says what it means for visitors."}]},
    {id:"w1u9-l1-x4", after:7, type:"match", q:"Match each unfair summary with the check it fails.", pairs:[
      ["“The diet causes weight loss” (the source: “may help some people lose weight”)","Hedges","The caution “may” and “some” was dropped."],
      ["“Residents support the plan” (the source: residents were split, 52% for and 48% against)","Balance","A near-even split became one side."],
      ["“Half of all drivers speed” (the source: half of 80 drivers observed on one road)","Numbers","The summary doesn’t say what was counted."],
      ["“The plan, which is clearly a mistake, will start in May”","Your own opinion","“Clearly a mistake” is the summary writer’s view."]]},
    {id:"w1u9-l1-x5", after:7, type:"spot", q:"The source says: “The company says the new app is faster. In our test of 20 tasks, it was faster on 12 and slower on 8. It may improve after updates.” Tap the parts of this summary that are unfair.", ask:"unfair", parts:[
      {t:"The company says the new app is faster.", flag:false, why:"This is fair: it says whose claim this is."},
      " ",
      {t:"In a test of 20 tasks, it was faster on 12 and slower on 8,", flag:false, why:"It gives exact numbers, with what they count."},
      " ",
      {t:"which proves it is a big step forward.", flag:true, why:"This is the summary writer’s judgment. 12 against 8 is a mixed result, and the source doesn’t call it a big step."},
      " ",
      {t:"Updates will make it even better.", flag:true, why:"The source says it “may improve.” The hedge is gone."}]},
    {id:"w1u9-l1-x6", after:7, type:"mcq", q:"Source: “Early results suggest that the tutoring program may raise reading scores, but the sample was small.” Which summary keeps the meaning?", options:[
      {t:"The tutoring program raises reading scores.", why:"“Suggest” and “may” are gone, and so is the small sample."},
      {t:"Early, small-sample results suggest the tutoring program may raise reading scores.", ok:true, why:"Both hedges and the warning about the sample are kept."},
      {t:"The tutoring program does not work, because the sample in the early study was too small.", why:"A small sample makes a result less certain. It doesn’t show that the program fails."},
      {t:"Reading scores rose a lot after tutoring.", why:"“A lot” is not in the source, and the hedges are gone."}]},
    {id:"w1u9-l1-x7", after:10, type:"mcq", q:"Source: “Rising rents are pushing many young families out of the city center.” Which version is patchwriting?", options:[
      {t:"Many young families are leaving downtown because rents keep going up, the report says.", why:"It uses new words and a new structure, with credit, so it is a fair paraphrase."},
      {t:"According to the report, many young families can no longer afford to live in the center.", why:"It uses its own words, its own structure and a signal phrase."},
      {t:"Increasing rents are driving many young families out of the city center.", ok:true, why:"The source’s sentence shape is kept, with three words swapped. That is patchwriting."},
      {t:"The report says rising rents are “pushing many young families out.”", why:"The copied words are in quotation marks, with credit. That is a correct short quotation."}]},
    {id:"w1u9-l1-x8", after:11, type:"sort", q:"You are summarizing a long article about a city’s new recycling rules for a 100-word newsletter item. **Keep** each part, or **leave it out**?", buckets:["Keep","Leave out"], items:[
      {t:"What changes and from when", b:0, why:"This is the main point."},
      {t:"A long story about one family’s first week of sorting", b:1, why:"This is an example. It helps the article, but a short summary can drop it."},
      {t:"The city’s reason for the change", b:0, why:"A short reason helps readers understand the change."},
      {t:"The fine for breaking the rules, which several residents criticized", b:0, why:"It is a key fact, and it shows the other side. Both matter to readers."},
      {t:"The history of recycling since the 1970s", b:1, why:"This is background that the reader doesn’t need for this news."},
      {t:"The same rule explained a second time in other words", b:1, why:"A repeat adds nothing to a summary."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Summarize something you share", how:["The next time you share an article, a video or a report with someone, write one sentence about it first.","Check the sentence: does it give the point, not only the topic? Does it keep any important “but” or “may”?","Send it with the link."]},
      {t:"Check a summary you read", how:["Find a short summary of a news story, a study or a report, and then read the source itself.","Use the six checks: point, balance, hedges, numbers, whose view, opinion.","Note one place where the summary is fair and one where it could be fairer."]},
      {t:"Reflect", how:["Which check do you find hardest: balance, hedges or numbers?","Did writing with the source closed change how your summary sounded?"]}
     ],
     proof:"A starting summary in the Writing Lab, a one-sentence summary of the Hollis Design trial, a list of problems in the unfair summary, and a fair newsletter summary of the bike-share report."},
   read:[
    {book:"twe2", where:"Appendix B “Writing a Summary”", note:"The steps from reading to checking, with an example."},
    {book:"bcs", where:"Chapter 6, “Paraphrase and Summary versus Plagiarism”", note:"Where summaries end and plagiarism begins."}
   ]
  },
  /* ===================== LESSON 2 · Executive summaries ===================== */
  {id:"w1u9-l2", title:"Executive summaries and summary lines", minutes:60,
   hook:{q:"A busy manager gets a 12-page report. Which part is she most likely to read in full?", options:["The summary at the top","The introduction","The appendix at the end"], answer:0,
     reveal:"**Most likely the summary at the top.** Many decision-makers read the summary, look at one or two sections they care about, and stop. So the summary has to do the report’s whole job on its own: say what was found, what is recommended and what the reader needs to decide. This lesson shows how to write that kind of summary, and a short version of it for emails."},
   goals:["Explain what an executive summary is and who reads it","Turn a summary that only describes a report into one that informs","Write an executive summary that stands on its own, with the decision first","Write a summary line at the top of a long email or thread"],
   learn:[
    /* 0 */
    {h:"A summary for people who decide", body:[
      {lead:"An executive summary is a short summary at the start of a report or proposal. It gives the main findings and the recommendation to a reader who may read nothing else."},
      "The name comes from business, where “executives” are the managers who decide. The idea works anywhere: a report to a club’s committee, a school’s parents’ group, a city council or a funder. The readers are busy, and they must decide or act.",
      "Plain-language guidance says the same thing in general terms. US government guides to plain language advise putting the main idea and the most important information first.",
      "An [[executive-summary|executive summary]] is not an introduction. An introduction tells the reader what the report will cover. An executive summary tells the reader what the report **found** and what it **recommends**. At the other end of a report, an appendix holds details that few readers need, such as the full survey questions."
    ]},
    /* 1 */
    {h:"Describe or inform", body:[
      "Summaries come in two kinds. A [[descriptive-summary|descriptive summary]] says what a document is about, like a table of contents in sentences. An [[informative-summary|informative summary]] gives the content itself: the findings, the numbers, the recommendation.",
      {ex:"This report looks at the Saturday youth program at Riverside Community Center, which began in January. It describes how the program was set up, presents the results of a survey of parents and young people, and discusses costs. Finally, it makes recommendations for the future.", label:"Before: descriptive"},
      {ex:"We recommend keeping the Saturday youth program and moving it from the small hall to the gym, at an extra cost of about $1,200 a year. We need the board’s approval by June 1 to book the gym for the fall.", label:"After: informative (the first lines)"},
      "After reading the first version, the board knows what the report contains, but nothing about what it says. After the second, they know the recommendation, the cost and the deadline. An executive summary should be informative. A descriptive summary still has its uses, for example in a catalog or a list of documents."
    ]},
    /* 2 */
    {h:"What goes in", body:[
      "An executive summary takes the most important part of each section of the report, in the order the reader needs. The recommendation and the decision usually go first.",
      {fig:'<svg viewBox="0 0 340 290"><defs><marker id="w9a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><text x="75" y="18" text-anchor="middle" font-weight="bold">The report</text><rect class="d-panel" x="8" y="28" width="134" height="32" rx="6" stroke-width="1.5"/><text x="75" y="49" text-anchor="middle">Background</text><rect class="d-panel" x="8" y="68" width="134" height="32" rx="6" stroke-width="1.5"/><text x="75" y="89" text-anchor="middle">Method</text><rect class="d-panel" x="8" y="108" width="134" height="32" rx="6" stroke-width="1.5"/><text x="75" y="129" text-anchor="middle">Results</text><rect class="d-panel" x="8" y="148" width="134" height="32" rx="6" stroke-width="1.5"/><text x="75" y="169" text-anchor="middle">Costs</text><rect class="d-panel" x="8" y="188" width="134" height="32" rx="6" stroke-width="1.5"/><text x="75" y="209" text-anchor="middle">Options</text><rect class="d-panel" x="8" y="228" width="134" height="32" rx="6" stroke-width="1.5"/><text x="75" y="249" text-anchor="middle">Recommendation</text><text x="262" y="18" text-anchor="middle" font-weight="bold">The summary</text><rect class="d-lup" x="190" y="28" width="144" height="232" rx="8" stroke-width="2"/><text x="200" y="54" font-weight="bold">1. What we</text><text x="200" y="70" font-weight="bold">recommend</text><text class="s" x="200" y="86">and what to decide</text><text x="200" y="124" font-weight="bold">2. Main results</text><text class="s" x="200" y="140">two or three</text><text x="200" y="178" font-weight="bold">3. Cost</text><text class="s" x="200" y="194">and time</text><text x="200" y="232" font-weight="bold">4. What else</text><text class="s" x="200" y="248">is in the report</text><path class="d-ink" d="M142 244 C168 244 168 64 190 64" stroke-width="1.5" fill="none" marker-end="url(#w9a2)"/><path class="d-ink" d="M142 124 H188" stroke-width="1.5" marker-end="url(#w9a2)"/><path class="d-ink" d="M142 164 C166 164 166 180 188 180" stroke-width="1.5" fill="none" marker-end="url(#w9a2)"/><text class="s" x="170" y="282" text-anchor="middle">Background and method: one line, or none</text></svg>', alt:"On the left, the six parts of a report in a column: background, method, results, costs, options, recommendation. On the right, one box for the executive summary with four parts: 1. what we recommend and what to decide; 2. two or three main results; 3. cost and time; 4. what else is in the report. Arrows go from the recommendation at the bottom of the report to the top of the summary, from results to main results, and from costs to cost. A note says background and method get one line, or none.", cap:"The summary reorders the report: the recommendation comes first."},
      {list:["**What we recommend, and what the reader must decide**, by when.","**The main results**: two or three, with the numbers that matter.","**The cost**, in money and time.","**What else the report contains**, in one line, for readers who want more."]},
      "Background and method get one line at most. The reader trusts that you did the work; the full report shows how."
    ]},
    /* 3 */
    {h:"A full executive summary", body:[
      "Here is the whole executive summary for the Riverside report. It is short enough for every board member to read before the meeting.",
      {ex:"Summary\n\nWe recommend keeping the Saturday youth program and moving it from the small hall to the gym, at an extra cost of about $1,200 a year. We need the board’s approval by June 1 to book the gym for the fall.\n\n• Attendance grew from 18 to 41 young people a week between January and April.\n• In a survey of 64 parents and young people, 55 rated the program good or very good. The most common complaint was the crowded hall.\n• The program costs $9,800 a year. Fees and a city grant cover about $7,500; the center pays the rest.\n\nThe full report gives the survey results, the costs and two other options we considered.", label:"An informative executive summary"},
      "Notice that the results support the recommendation: attendance grew and the hall is crowded, so the program needs the gym. The summary also says what was **not** chosen (“two other options”), so a reader knows that alternatives were looked at."
    ]},
    /* 4 */
    {h:"From describing to informing", body:[
      {h:"Your turn 1"},
      "Use paper or notes. Here is a descriptive summary of a report, and the key facts from inside the report. Rewrite the summary as an informative executive summary of three to five sentences.",
      {ex:"This report presents the results of the staff travel survey carried out in October. It describes how staff travel to work, discusses the problems they reported, and considers several options for the future. Recommendations are given in the final section.", label:"The descriptive summary"},
      {list:["140 of 210 staff answered the survey.","45% drive to work alone, and 30% take the bus.","The most common problem is that the bus stop is a 15-minute walk from the main gate.","The report recommends asking the transit agency to move the stop closer, and starting a car-share board.","The facilities manager must approve the plan by the end of the month."]},
      "A model is at the start of the next part."
    ]},
    /* 5 */
    {h:"Check Your turn 1", body:[
      {ex:"We recommend asking the transit agency to move the bus stop closer to the main gate, and starting a car-share board. We need the facilities manager’s approval by the end of the month. In our October travel survey, the most common problem was the 15-minute walk from the bus stop. Of 210 staff, 140 answered: 45% drive to work alone, and 30% take the bus.", label:"A model"},
      {list:["**The recommendation and the decision come first.** A manager who reads two sentences knows what to approve and by when.","**The problem supports the recommendation:** the long walk explains why moving the stop matters.","**The numbers say what they count:** 140 of 210 staff answered, so the percentages describe those who answered.","Your version may put the problem before the recommendation. That can work too, if the recommendation is still in the first two or three sentences."]}
    ]},
    /* 6 */
    {h:"A summary that stands on its own", body:[
      "Someone may read only the executive summary, or forward it without the report. So it must make sense alone.",
      {list:["**Write it last.** You only know the findings when the report is done.","**Add nothing new.** Every fact in the summary is also in the report.","**Don’t point elsewhere.** Don’t write “see section 4” or “as Table 2 shows.” Give the fact itself.","**Spell out abbreviations** the reader may not know, or avoid them.","**Keep it short.** For a short report, one paragraph is enough. For a long one, many organizations ask for a page or less.","**Keep it fair.** The checks from lesson 1 apply: if the results were mixed, the summary says so."]},
      {warn:"**A myth:** “A report should build up to its recommendation, so readers follow the reasoning first.” That suits a mystery story, not a report. Readers follow reasoning more easily when they know where it leads. Put the recommendation first, then the reasons."}
    ]},
    /* 7 */
    {h:"Summarize a dense report", body:[
      {h:"Your turn 2"},
      "Now write an executive summary in the lab. The report is about a library’s evening hours. It has long sentences and heavy nouns, but the facts inside it are clear.",
      {lab:"write", tool:"draft", task:"w1u9-l2-s2", start:"report-dense", words:[50,110], textLabel:"Your brief", t:"Your turn 2: an executive summary",
       prompt:"Write an executive summary of the library report for the library board, in 50 to 110 words. Put the decision the board must make first. Then give the results in plain words, including the problem with children’s programs. Add no new facts. Check your summary against the report, then delete the report.",
       text:"**An executive summary.**\n\nThe lab opens a short report about an evening-hours pilot at a library branch. The readers are the members of the library board. They will read only your summary before their meeting.\n\n**Your job:** write an executive summary of 50 to 110 words above the report, so you can see the report while you write. Check your summary against it, and then delete the report.\n\nFirst, say what the board must decide, and what the project team recommends. Be careful: the team does not say “keep the hours” or “stop them.” It recommends how the board should decide.\nThen give the main results in plain words.\nKeep the bad news as well as the good.\n\nThe report gives no numbers, so don’t add any. Add no facts that are not in the report.\n\nWhen you finish, open the Check tab: heavy nouns should be 0.",
       rubric:["My first sentence says what the board must decide","I included the project team’s recommendation","The results are in plain words, without heavy nouns","I kept the problem with children’s programs","I added no facts or numbers that are not in the report","My summary makes sense without the report"]},
      "A model is at the start of the next part."
    ]},
    /* 8 */
    {h:"Check Your turn 2", body:[
      {ex:"Evening hours at Westbrook: decision needed\n\nThe board needs to decide whether to keep the longer evening hours at the Westbrook branch. The project team recommends deciding after the board has looked at staffing costs and possible new funding.\n\nDuring the spring pilot, the study rooms were often full after 7 p.m. Users who answered a short survey at the front desk liked having quiet space in the evening. Some were unhappy that children’s programs were cut to make the new schedule work.", label:"A model (about 80 words)"},
      {list:["**The decision comes first**, with the team’s advice on how to make it.","**“The study rooms were often full after 7 p.m.”** replaces “a significant increase in the utilization of the study rooms.” The fact is the same; the words are plain.","**The cut to children’s programs is kept.** Leaving it out would make the pilot look better than the report says.","**No numbers were added.** “Often full” is as exact as the report allows."]}
    ]},
    /* 9 */
    {h:"Summary lines in emails and threads", body:[
      "Long emails and long message threads need summaries too. Add one or two lines at the top, under a label such as “Summary” or “In short.” A reader then sees the point before the details. This is the [[bluf|BLUF]] idea, “bottom line up front,” applied to a whole message.",
      "Online, people often write **TL;DR** (“too long; didn’t read”) before a short summary. It is common in posts and chats. In work email, many readers don’t know it, and some find it too casual. “Summary:” works everywhere. Both are a [[tldr-line|summary line]].",
      "When you add someone to a long thread, don’t forward it with “See below.” Write a few lines on top:",
      {list:["**what has been decided**","**what is still open**","**what you need from this person**, by when"]},
      {ex:"Before: FYI, see the thread below.\n\nAfter: Summary: we’ve agreed to move the volunteer training to Saturday, March 13. The room isn’t booked yet. Yusuf, could you book the hall by Friday? Details are in the thread below.", label:"Adding someone to a thread"}
    ]},
    /* 10 */
    {h:"Bring someone in", body:[
      {h:"Your turn 3"},
      "Use paper or notes. Five volunteers have been planning a dinner in a group email thread. Now you need Dev, the group’s treasurer, to approve the deposit. Dev hasn’t read the thread. Write the two or three lines you put at the top when you add Dev.",
      {ex:"Lina: Options for the volunteer dinner on Dec. 12: Casa Verde ($35 a person, seats 40) or the Lotus Room ($28 a person, seats 30).\nKen: We have 34 people signed up, so the Lotus Room is too small.\nLina: Casa Verde needs a $200 deposit by Friday to hold the date.\nRuth: I checked: Casa Verde can do vegetarian and gluten-free meals.\nKen: Let’s go with Casa Verde. Who can approve the deposit?", label:"The thread"},
      "A model is at the start of the next part."
    ]},
    /* 11 */
    {h:"Check Your turn 3", body:[
      {ex:"Summary: we’ve chosen Casa Verde for the volunteer dinner on December 12 (34 people, $35 each; vegetarian and gluten-free meals available). Dev, could you approve the $200 deposit by Friday, so we keep the date? The thread is below if you need details.", label:"A model"},
      {list:["**The decision** (Casa Verde) and **the request** (approve $200 by Friday) are in the first two sentences.","**The reason** for the choice is short: 34 people don’t fit in the Lotus Room. You can add it if Dev is likely to ask “why not the cheaper one?”","**The meal options** are there because a treasurer may be asked about them. A detail like this is optional."]}
    ]},
    /* 12 */
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["A summary that only says what the report covers","Say what it found and what it recommends"],["Saving the recommendation for the end","Put the recommendation and the decision first"],["“See section 4” or “as Table 2 shows”","Give the fact itself"],["New facts that are not in the report","Summarize only what the report says"],["Leaving out the bad news","Keep the balance of the report"],["Forwarding a long thread with “See below”","Write two or three lines: what is decided, what is open and what you need"]]}
    ]},
    /* 13 */
    {h:"Key words", body:[{terms:["executive-summary","informative-summary","descriptive-summary","tldr-line","bluf"]}]}
   ],
   try:[
    {id:"w1u9-l2-x1", after:0, type:"mcq", q:"Who is an executive summary mainly written for?", options:[
      {t:"Readers who must decide or act, and may read nothing else", ok:true, why:"It gives them the findings and the recommendation in one place."},
      {t:"The people who wrote the report, to remind them of the method", why:"The writers know the method. The summary is for busy readers."},
      {t:"Readers who want every detail of how the work was done", why:"Those readers turn to the full report."},
      {t:"Only company directors", why:"The name comes from business, but the idea works for any group that decides."}]},
    {id:"w1u9-l2-x2", after:1, type:"sort", q:"Is each sentence from a **descriptive** summary or an **informative** summary?", buckets:["Descriptive","Informative"], items:[
      {t:"This report discusses the costs of the new system.", b:0, why:"It says a topic is covered, not what was found."},
      {t:"The new system costs $4,000 a year more than the old one.", b:1, why:"It gives the finding itself."},
      {t:"Section 3 presents the survey results.", b:0, why:"It points to content without giving it."},
      {t:"Most of the 80 members surveyed want meetings online.", b:1, why:"It gives a result, with what was counted."},
      {t:"We recommend a six-month trial of online meetings.", b:1, why:"This is the recommendation itself."},
      {t:"Recommendations are given at the end.", b:0, why:"It says where the recommendation is, not what it is."}]},
    {id:"w1u9-l2-x3", after:2, type:"order", q:"Put the parts of an executive summary in the usual order.", items:[
      {t:"The recommendation, and what the reader must decide by when", why:"Busy readers need this first."},
      {t:"Two or three main results", why:"The results support the recommendation."},
      {t:"The cost in money and time", why:"The reader needs it to decide."},
      {t:"One line on what else the full report contains", why:"This comes last, for readers who want more."}]},
    {id:"w1u9-l2-x4", after:3, type:"mcq", q:"Which is the best first sentence for an executive summary of a report on a club’s website?", options:[
      {t:"This report was written by the website group after several months of work.", why:"It gives background about the report, not its content."},
      {t:"Websites have become very important for clubs in recent years.", why:"It is a general opening that says nothing about this report."},
      {t:"We recommend a cheaper web host, saving $300 a year; please approve this in May.", ok:true, why:"It gives the recommendation, the main benefit and the decision in one sentence."},
      {t:"In this report we will look at our website, how much it costs, and some of the options we have.", why:"This is a descriptive opening. It says what the report covers, not what it found."}]},
    {id:"w1u9-l2-x5", after:6, type:"spot", q:"Tap the parts of this executive summary that break the rules for a summary that stands on its own.", ask:"breaks a rule", parts:[
      {t:"We recommend replacing the two oldest delivery vans this year.", flag:false, why:"The recommendation comes first, which is good."},
      " ",
      {t:"Repair costs for them rose sharply (see Table 3).", flag:true, why:"It points to a table instead of giving the fact. Give the numbers: “from $2,100 to $6,800.”"},
      " ",
      {t:"The TCO analysis favors replacement.", flag:true, why:"It uses an abbreviation many readers won’t know (“total cost of ownership”). Spell it out or say it plainly."},
      " ",
      {t:"Two new vans cost $58,000 in total.", flag:false, why:"It gives the cost as a clear fact."},
      " ",
      {t:"We also think the office needs new chairs.", flag:true, why:"This is a new topic that the report doesn’t cover. It doesn’t belong in this summary."}]},
    {id:"w1u9-l2-x6", after:6, type:"mcq", q:"Why do many writers write the executive summary last?", options:[
      {t:"Because it is the least important part", why:"It is often the most read part."},
      {t:"Because it must be the longest part", why:"It is one of the shortest parts."},
      {t:"Because readers usually start at the end of a report and work back", why:"Readers start with the summary, at the top."},
      {t:"Because the findings are only clear when the report is done", ok:true, why:"You can’t summarize what you haven’t worked out yet."}]},
    {id:"w1u9-l2-x7", after:6, type:"match", q:"Match each part of a report with its job.", pairs:[
      ["Executive summary","Findings and recommendation, for a reader who reads nothing else","It stands on its own, at the top."],
      ["Introduction","What the report covers and why","It sets up the report; it doesn’t give the findings."],
      ["Recommendations","What should happen, in detail","This is the full version of the advice that the summary gives briefly."],
      ["Appendix","Details few readers need, such as the full survey","It is kept at the end, so the main report stays short."]]},
    {id:"w1u9-l2-x8", after:9, type:"mcq", q:"You add Mina to a long email thread about a delayed delivery. Which opening helps her most?", options:[
      {t:"Adding Mina. See the thread below.", why:"Mina has to read the whole thread to find out what you need."},
      {t:"Summary: the chairs arrive May 20, not May 6. Mina, could you move the opening event to May 22? Details below.", ok:true, why:"It says what changed and what you need from Mina."},
      {t:"TL;DR: chairs late.", why:"It is too short to act on, and “TL;DR” may confuse some readers at work."},
      {t:"Hi Mina, I hope you’re well. There has been a lot of discussion about the chairs and the delivery this week, so here is the thread.", why:"It starts in a friendly way, but it gives no point and no request."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Add a summary line", how:["The next time you write an email of more than three paragraphs, add one or two lines at the top, starting with the word “Summary.”","Put the decision or the request in it.","Notice whether replies come faster or answer the right question."]},
      {t:"Turn a description into information", how:["Find a report, a proposal or a long document that opens with “This report describes…” or similar. It can be your own.","Rewrite its first three sentences so they give the findings and the recommendation."]},
      {t:"Reflect", how:["What did you find hardest: choosing what to leave out, or putting the recommendation first?","Who in your life would thank you for a summary at the top?"]}
     ],
     proof:"An informative summary of the travel survey, an executive summary of the library report in the Writing Lab, and a summary line for the dinner thread."},
   read:[
    {book:"fplg", where:"Section III.b.4 “Place the main idea before exceptions and conditions”", note:"The sentence-level version of the point-first rule."},
    {book:"govukw", where:"Writing guidelines: “Write clear summaries”", note:"Short summaries for the top of web pages."},
    {book:"dgpl", where:"Principles of plain language: “Organize”", note:"Short advice on order, including starting with your purpose and the bottom line."}
   ]
  },
  /* ===================== LESSON 3 · Short reports ===================== */
  {id:"w1u9-l3", title:"Short reports: progress and incidents", minutes:65,
   hook:{q:"Your manager asks for “a quick report” on a two-day trade fair you went to for work. What does she most likely want to read first?", options:["What happened on day 1, then on day 2","What you learned and what you recommend","A list of everyone you met"], answer:1,
     reveal:"**What you learned and what you recommend.** The order of events is how you lived the fair, not what your manager needs. She wants to know what it means for the team, and whether she should do anything. The same is true of most short reports: put the point and the next step first, and the story after, if you include it at all."},
   goals:["Name common kinds of short report and what each one is for","Use one shape for most short reports, with the point first","Keep facts, interpretations and recommendations apart, and label them","Write a progress report and an incident report that are clear, honest and free of blame"],
   learn:[
    /* 0 */
    {h:"What a short report does", body:[
      {lead:"A report tells a reader what happened or what was found, so that they can understand it, decide or act."},
      "A [[short-report|short report]] can be an email, a page on a shared drive or two pages for a committee. You don’t need special training to write one. You need to know who reads it and what they will do with it.",
      {table:[["Kind of report","When","The reader wants to know"],["[[progress-report|Progress report]]","During a project","Are we on track? What do you need?"],["[[incident-report|Incident report]]","After something went wrong","What happened, and what will keep it from happening again?"],["Trip or event report","After a visit, a course or a conference","What did you learn that matters to us?"],["Recommendation report","Before a decision","What are the options, and which do you recommend?"]]},
      "Many organizations have their own forms for some of these. When there is a form, use it. When there isn’t, the shape in the next part works for almost all of them."
    ]},
    /* 1 */
    {h:"One shape for most short reports", body:[
      "Readers stop at different points. Everyone reads the top; fewer read each part below it. So the parts go in the order of what most readers need.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-lup" x="8" y="6" width="236" height="44" rx="6" stroke-width="2"/><text x="18" y="26" font-weight="bold">Summary</text><text class="s" x="18" y="42">the point, and what you need</text><rect class="d-panel" x="8" y="56" width="236" height="40" rx="6" stroke-width="1.5"/><text x="18" y="74" font-weight="bold">Background</text><text class="s" x="18" y="89">only what the reader needs</text><rect class="d-panel" x="8" y="102" width="236" height="40" rx="6" stroke-width="1.5"/><text x="18" y="120" font-weight="bold">What happened</text><text class="s" x="18" y="135">or what we found: the facts</text><rect class="d-panel" x="8" y="148" width="236" height="40" rx="6" stroke-width="1.5"/><text x="18" y="166" font-weight="bold">What it means</text><text class="s" x="18" y="181">your interpretation, labeled</text><rect class="d-sage" x="8" y="194" width="236" height="40" rx="6" stroke-width="1.5"/><text x="18" y="212" font-weight="bold">Recommendations</text><text class="s" x="18" y="227">next steps: who, what, when</text><rect class="d-panel" x="8" y="240" width="236" height="40" rx="6" stroke-width="1.5" stroke-dasharray="5 4"/><text x="18" y="258" font-weight="bold">Details</text><text class="s" x="18" y="273">an appendix or a link</text><path class="d-soft" d="M262 10 L322 10 L296 280 L288 280 Z" stroke-width="1.5"/><text class="s" x="300" y="30" text-anchor="middle">everyone</text><text class="s" x="300" y="296" text-anchor="middle">few</text></svg>', alt:"Six boxes in a column. Summary: the point, and what you need. Background: only what the reader needs. What happened, or what we found: the facts. What it means: your interpretation, labeled. Recommendations: next steps, who, what, when. Details: an appendix or a link. On the right, a shape that narrows from top to bottom, labeled everyone at the top and few at the bottom.", cap:"Most readers read the top. Fewer read each part below."},
      "In a short email report, each part can be a sentence or two under a bold label. In a longer report, each part gets a heading. Either way, the summary comes first, as in lesson 2."
    ]},
    /* 2 */
    {h:"Facts, interpretations and recommendations", body:[
      "A report mixes three kinds of statement. Readers trust a report more when they can tell them apart.",
      {table:[["Kind","Example"],["A fact (what happened, what was measured)","The freezer’s temperature rose to 8 °C (46 °F) overnight."],["An interpretation (what you think it means)","The door was probably not fully closed."],["A recommendation (what should happen)","We recommend fitting a door alarm."]]},
      "A [[report-finding|finding]] is a fact or result that you checked. An interpretation explains it, and it can be wrong, so hedge it when you are not sure: *probably*, *seems*, *one likely cause*. A [[report-recommendation|recommendation]] says what should happen next, and should follow from the findings.",
      "Signal words help readers see the difference: “We found,” “This suggests” and “We recommend.” In a longer report, give each kind its own section."
    ]},
    /* 3 */
    {h:"Sort the statements", body:[
      {h:"Your turn 1"},
      "Use paper or notes. These sentences come from a library’s report on its summer reading club for children. Mark each one F (fact), I (interpretation) or R (recommendation).",
      {ol:["212 children signed up, up from 150 last year.","The new online sign-up probably explains most of the increase.","We should keep online sign-up next year.","40% of the children who signed up finished the club.","Some children may have stopped because the club clashed with summer camps.","Three volunteers left in July.","The club seems to need more volunteers in the second half of the summer.","Recruit four more volunteers for July and August."]},
      "Answers are at the start of the next part."
    ]},
    /* 4 */
    {h:"Check Your turn 1", body:[
      {ex:"1 F · 2 I · 3 R · 4 F · 5 I · 6 F · 7 I · 8 R", label:"Answers", mono:true},
      {list:["**Facts 1, 4 and 6** can be checked in the library’s records.","**Interpretations 2, 5 and 7** are hedged: *probably*, *may*, *seems*. They are good guesses, not proven.","**Recommendations 3 and 8** follow from the findings: sign-up went up, and volunteers left.","If you marked 7 as a fact, look at the word *seems*. The fact behind it is sentence 6; the need for more volunteers is the writer’s reading of it."]}
    ]},
    /* 5 */
    {h:"Progress reports", body:[
      "A progress report tells people who care about a project where it stands. It is also called a status report or an update. Readers want to know four things:",
      {list:["**Status:** is the project on track, at risk or late? Say it in one line at the top.","**Done:** what you have finished since the last report.","**Next:** what you will do next, with dates.","**Problems and help needed:** what is in the way, and what you need from whom, by when."]},
      "*Technical Writing Essentials* (section 7.5) describes similar parts. The most useful part is often the last one. A progress report is a chance to ask for help early, before a small delay becomes a big one.",
      "Nadia volunteers for a choir. She is building its new website and sends the committee monthly updates. Here is her first version:",
      {ex:"Hi everyone, here’s an update on the website. I’ve been working on it a lot this month. The photos took much longer than I expected, because many were too large and I had to resize them all. I also did the events page and the contact form, which works now. I still need to do the join page, and I’m waiting for Olu to send the text for it. I think we might be a bit late, but hopefully not much. Anyway, it’s going well overall!", label:"Before: a diary"}
    ]},
    /* 6 */
    {h:"The same update, as a report", body:[
      {ex:"Website: progress report, April 30\n\nStatus: about one week behind. New launch date: May 22 (planned: May 15).\n\nDone since the last report\n• Events page and contact form (tested and working)\n• All 120 photos resized and added\n\nNext, by May 22\n• Join page\n• Final check on phones\n\nProblems\n• Resizing the photos took a week longer than planned.\n• The join page is waiting for its text.\n\nNeeded\n• Olu: the join page text by May 8, please. Without it, the launch moves again.", label:"After: a progress report"},
      {list:["**The status is at the top**, with the new date. “A bit late, but hopefully not much” became a number.","**“Going well overall” is gone.** The reader can judge that from the facts.","**The request has a name and a date.** In the first version, the missing text was a complaint; now it is a clear ask."]}
    ]},
    /* 7 */
    {h:"Write a progress report", body:[
      {h:"Your turn 2"},
      "Now write a progress report in the lab, from a volunteer’s notes.",
      {lab:"write", tool:"draft", task:"w1u9-l3-s2", words:[100,200], textLabel:"Your brief", t:"Your turn 2: a progress report",
       prompt:"Write a progress report email to the school principal from the notes in the brief, in 100 to 200 words. Start with the status, then what is done, the problem, and the decision you need by May 12. Use short labeled parts. Keep every number exact.",
       text:"**A progress report.**\n\nYou lead a volunteer project at Oakfield Elementary School: building 10 raised garden beds. The principal, Ms. Adeyemi, asked for a short progress report by email.\n\n**Your notes:**\nStarted April 2. 12 volunteers so far.\n6 of 10 beds built and filled with soil.\nThe supplier is late with the wood for the last 4 beds: it now arrives May 20, not May 6.\nBudget $2,400. Spent $1,650 so far, including a $150 discount on soil. The rest is enough for the wood and seeds.\nPlanting day with the children is planned for May 25. It is at risk: the last 4 beds can’t be built in time.\nTwo options: (a) move planting day to June 1; (b) keep May 25 and plant only the 6 finished beds, and the other 4 in June.\nI need her choice by May 12, so I can tell teachers and parents.\n\n**Your job:** write the email, with a subject line. 100 to 200 words.",
       rubric:["My subject line and first line give the status","Done, problem and decision needed are in separate, labeled parts","Both options are clear, and the decision has a date (May 12)","Every number is exact: beds, dates and money","I wrote no “going well overall” or other judgment the reader can’t check","The email is 100 to 200 words"]},
      "A model is at the start of the next part."
    ]},
    /* 8 */
    {h:"Check Your turn 2", body:[
      {ex:"Subject: Garden beds: 6 of 10 built. Please choose a planting date by May 12\n\nDear Ms. Adeyemi,\n\nStatus: behind schedule because of a late wood delivery.\n\nDone: 6 of the 10 raised beds are built and filled with soil. 12 volunteers have helped since April 2.\n\nProblem: the wood for the last 4 beds now arrives on May 20, not May 6. We can’t finish them before planting day on May 25.\n\nDecision needed by May 12:\n(a) Move planting day to June 1, when all 10 beds should be ready, or\n(b) Keep May 25 and plant the 6 finished beds, then the other 4 in June.\nYour choice by May 12 lets me tell teachers and parents in time.\n\nBudget: $1,650 of $2,400 spent, including a $150 discount on soil. The rest covers the wood and seeds.\n\nThank you,\n[Your name]", label:"A model"},
      {list:["**The subject line carries the status and the request.** The principal knows what she must do before she opens the email.","**The options are lettered**, so she can reply “b” in one word.","**The budget goes last.** It is good news, but it needs no decision."]}
    ]},
    /* 9 */
    {h:"Incident reports: facts without blame", body:[
      "An incident report describes something that went wrong: an accident, a failure, a mistake, a complaint. Its purpose is to keep it from happening again. Blame works against that purpose: people who expect blame often hide mistakes.",
      "So incident reports give facts, times and effects, and they describe actions, not characters. Many organizations call this a “blameless” report. It doesn’t mean nobody is responsible. It means the report looks for causes that can be fixed.",
      {ex:"Someone left the freezer door open again on Friday night, so we lost a lot of food. This keeps happening because people are careless.", label:"Before"},
      {ex:"What happened: after the evening shift on Friday, March 3, the walk-in freezer door was not fully closed. By 7 a.m. on Saturday, the temperature inside was 8 °C (46 °F).\nEffect: we threw away about 120 kg (265 lb) of frozen food.\nWhat we did: we moved the remaining food to the chest freezers and checked it.\nLikely cause: the door can look closed when the latch is not caught. This is the second time this year.\nWhat we recommend: a door alarm (about $90) and a closing checklist for the evening shift.", label:"After"}
    ]},
    /* 10 */
    {h:"Take out the blame", body:[
      {h:"Your turn 3"},
      "Use paper or notes. Rewrite each sentence for an incident report. Use the facts given; don’t add others.",
      {ol:["“The new volunteer messed up the schedule, as usual.” Facts: the May 4 schedule listed two people for the morning shift and nobody for the evening. It was fixed on May 5.","“Customers were furious about the delay.” Facts: in the week of June 3, 14 customers called or emailed about late orders. The orders were two to four days late.","“The printer broke because nobody ever cleans it.” Facts: the printer stopped on Tuesday. The technician found dust blocking a fan. There is no cleaning schedule."]},
      "Models are at the start of the next part."
    ]},
    /* 11 */
    {h:"Check Your turn 3", body:[
      {ex:"1. The May 4 schedule listed two people for the morning shift and nobody for the evening. It was corrected on May 5.\n\n2. In the week of June 3, 14 customers called or emailed about orders that were two to four days late.\n\n3. The printer stopped on Tuesday. The technician found dust blocking a fan. There is no cleaning schedule for the printer.", label:"Models"},
      {list:["**“Messed up” and “as usual”** judged a person. The facts describe the schedule. If the cause matters, look at the process: does anyone check the schedule before it goes out?","**“Furious”** guessed at feelings. The number of contacts and the length of the delay are facts the reader can use.","**“Nobody ever cleans it”** became a fact: there is no cleaning schedule. A fix, such as making one, belongs in the report’s recommendations, not in the facts."]}
    ]},
    /* 12 */
    {h:"Numbers, tables, and “we”", body:[
      "Reports often carry numbers. Give each number what it counts and its unit, and round only as far as the reader needs. When you compare several things on the same points, a small table is easier to read than a paragraph. US plain-language guidelines advise tables for complex material.",
      {ex:"In January we had 48 orders with 3 late, in February 61 with 9 late, and in March 57 with 4 late.", label:"Before: a paragraph of numbers"},
      "After: the same numbers in a small table.",
      {table:[["Month","Orders","Late"],["January","48","3"],["February","61","9"],["March","57","4"]]},
      {warn:"**A myth:** “Reports must be impersonal: never write *I* or *we*, and use the passive.” Plain-language guidance says the opposite: use the [[active-voice|active voice]] and pronouns such as *we* and *you*. “We tested the alarm” is clearer than “The alarm was tested,” because it says who did it. Some fields and organizations have their own house style. Follow it when there is one."}
    ]},
    /* 13 */
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Telling events in the order they happened","Start with the point and what you need"],["Mixing facts and guesses","Label them: “We found,” “This suggests”"],["“Going well” or “a bit late”","Give the status and the dates"],["Blaming a person in an incident report","Describe actions and causes that can be fixed"],["A paragraph full of numbers","Use a small table"],["Problems with no request","Say what you need, from whom, by when"]]}
    ]},
    /* 14 */
    {h:"Key words", body:[{terms:["short-report","progress-report","incident-report","report-finding","report-recommendation","active-voice"]}]}
   ],
   try:[
    {id:"w1u9-l3-x1", after:0, type:"match", q:"Match each situation with the kind of report it needs.", pairs:[
      ["A project is halfway done, and the committee wants to know where it stands","Progress report","It says what is done, what is next and what is in the way."],
      ["A customer slipped on a wet floor in the store","Incident report","It records what happened and what will prevent it."],
      ["You went to a two-day course on food safety for your team","Trip or event report","It says what you learned that matters to the team."],
      ["The club must choose between three new meeting places","Recommendation report","It compares the options and recommends one."]]},
    {id:"w1u9-l3-x2", after:1, type:"order", q:"Put the parts of a short report in the usual order.", items:[
      {t:"Summary: the point, and what you need", why:"Everyone reads the top, so the point goes there."},
      {t:"Background the reader needs", why:"It is short, and it keeps only what helps the reader understand."},
      {t:"What happened, or what was found", why:"The facts come before what they mean."},
      {t:"What it means", why:"This is your interpretation of the facts."},
      {t:"Recommendations and next steps", why:"This says what should happen, and it follows from the facts."}]},
    {id:"w1u9-l3-x3", after:2, type:"sort", q:"These sentences come from a report on a bus route change. Is each a **finding**, an **interpretation** or a **recommendation**?", buckets:["Finding","Interpretation","Recommendation"], items:[
      {t:"Riders on route 7 fell from 2,300 to 1,900 a day after the change.", b:0, why:"This is a measured fact."},
      {t:"The longer wait between buses probably drove some riders away.", b:1, why:"This is a likely explanation, hedged with “probably.”"},
      {t:"Restore buses every 10 minutes at peak times.", b:2, why:"This says what should happen next."},
      {t:"Complaints about route 7 doubled in the same month.", b:0, why:"This is a count from the records."},
      {t:"Some riders seem to have switched to route 9.", b:1, why:"“Seem” marks it as a reading of the data."},
      {t:"Survey route 7 riders again in six months.", b:2, why:"This is a next step."}]},
    {id:"w1u9-l3-x4", after:2, type:"mcq", q:"Which sentence presents an interpretation as if it were a fact?", options:[
      {t:"The heating failed three times in January.", why:"This is a fact that can be checked in the records."},
      {t:"The failures happened because the boiler is too old.", ok:true, why:"The cause is a guess stated as fact. Better: “The age of the boiler is one likely cause.”"},
      {t:"The technician suggested that the boiler’s age may be a cause.", why:"This reports someone’s view and keeps the hedge."},
      {t:"We recommend a full inspection before winter.", why:"This is a recommendation, clearly labeled."}]},
    {id:"w1u9-l3-x5", after:6, type:"mcq", q:"Which is the best first line for a progress report on a project that is late?", options:[
      {t:"Things are moving along, with a few small bumps.", why:"It is vague. The reader can’t tell if the project is late."},
      {t:"I have been working very hard on this project all month.", why:"It is about the writer’s effort, not the project’s status."},
      {t:"Status: two weeks behind. New finish date: June 14 (planned: May 31).", ok:true, why:"It gives the status and the new date in one line."},
      {t:"As you know, this project started in March.", why:"It gives background the reader already has."}]},
    {id:"w1u9-l3-x6", after:9, type:"spot", q:"Tap the parts of this incident report that blame or guess, instead of giving facts.", ask:"blames or guesses", parts:[
      {t:"On June 9 at 3:40 p.m., the ticket machine at the main gate stopped working.", flag:false, why:"It gives facts: a time, a place and what happened."},
      " ",
      {t:"The useless contractor obviously installed it badly.", flag:true, why:"This is blame and a guess. Give the cause only if it was found, and describe it, not the people."},
      " ",
      {t:"Visitors waited up to 25 minutes to buy tickets at the office.", flag:false, why:"This is an effect, with a number."},
      " ",
      {t:"Everyone was extremely upset.", flag:true, why:"This is a guess about feelings. Give facts instead, such as the number of complaints."},
      " ",
      {t:"The machine was restarted at 4:30 p.m. and has worked since.", flag:false, why:"It says what was done, and the result."}]},
    {id:"w1u9-l3-x7", after:9, type:"mcq", q:"Why do many organizations ask for incident reports without blame?", options:[
      {t:"Because nobody is ever responsible for an incident", why:"People can be responsible. The report looks for causes that can be fixed."},
      {t:"Because blame makes a report too long", why:"Length is not the reason."},
      {t:"Because the law in most countries forbids naming any person in an incident report of this kind", why:"Reports can name people when it matters. The point is to describe actions, not characters."},
      {t:"Because people who expect blame tend to hide mistakes, and then nobody can fix the cause", ok:true, why:"The purpose of the report is to keep it from happening again."}]},
    {id:"w1u9-l3-x8", after:12, type:"mcq", q:"Ama is writing a report for her volunteer group. A friend says, “Never write ‘we’ in a report. Use the passive.” What is the best advice?", options:[
      {t:"Use “we” and active verbs, unless the group has its own rules", ok:true, why:"Plain-language guidance favors the active voice and pronouns. A group’s own style rules, where there are any, come first."},
      {t:"Always use the passive, because it sounds more serious and more like a real report", why:"The passive often hides who did what. Sounding serious is not the same as being clear."},
      {t:"Write “one” instead of “we” in every sentence, so the report sounds less personal", why:"“One” sounds stiff and makes sentences harder to read."},
      {t:"Never mention who did anything in a report", why:"Readers often need to know who did what."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Send a real update", how:["Choose something you are working on with others: a project, a plan, an event, a repair at home.","Write a short update with four labeled parts: status, done, next, needed.","Send it to the people who care, or keep it as a draft for your next meeting."]},
      {t:"Separate facts from guesses", how:["Read a short report, update or news item you received this week.","Mark each sentence as a fact, an interpretation or a recommendation.","Note one interpretation that is written as a fact."]},
      {t:"Reflect", how:["Which part of a progress report do you usually leave out?","Where in your life would a blame-free report help?"]}
     ],
     proof:"The reading-club sentences sorted, a progress report on the garden beds in the Writing Lab, and three incident sentences without blame."},
   read:[
    {book:"twe2", where:"Section 7.5 “Progress Reports”", note:"The usual parts of a progress report, with an example."},
    {book:"twe2", where:"Section 7.6 “Short and Long Reports”", note:"Kinds of reports and how to organize them."},
    {book:"bcs", where:"Chapter 9, “Report”", note:"Workplace reports: purpose, parts and style."}
   ]
  },
  /* ===================== LESSON 4 · Proposals ===================== */
  {id:"w1u9-l4", title:"Proposals that get a clear answer", minutes:65,
   hook:{q:"A neighbor writes to the residents’ committee: “Bikes in the hallways are a real problem. Something needs to be done!” What would most help the committee say yes to a change?", options:["Stronger words, so the committee sees how upset people are","A longer history of the problem since the building opened","A clear solution, its cost, and the exact decision needed"], answer:2,
     reveal:"**A clear solution, its cost and a specific decision.** The committee may agree that there is a problem and still do nothing, because nobody has said what to do, what it costs or what they must decide. A proposal turns a complaint into a choice that the reader can make. This lesson shows how."},
   goals:["Explain what a proposal is, and the difference between a solicited and an unsolicited one","Build a short proposal: the ask, the problem, the solution, the cost and plan, the risks","Support a proposal with specific evidence and honest costs","Answer the strongest objection before the reader asks it"],
   learn:[
    /* 0 */
    {h:"What a proposal is", body:[
      {lead:"A proposal asks a reader to approve, fund or do something, and gives them what they need to decide."},
      "A [[written-proposal|proposal]] can be a short email to a manager, a page for a club’s committee or a long application to a funder. The size changes; the job doesn’t. The reader must be able to say yes or no.",
      "Some proposals are invited. A funder publishes a call for applications, or a manager asks for ideas. This is a [[solicited-proposal|solicited proposal]], and the person who asked usually sets the rules. Others are your own idea, sent without being asked: an [[unsolicited-proposal|unsolicited proposal]]. Here you must first show that there is a problem worth the reader’s time.",
      {table:[["Proposal","Reader","The decision"],["A new order form for a café","The owner","Try it for two months?"],["A water station at a sports field","The club committee","Pay $2,800?"],["A grant for a reading program","A local foundation","Fund it, and how much?"]]}
    ]},
    /* 1 */
    {h:"The questions the reader asks", body:[
      "A person who decides on a proposal asks the same questions, usually in this order. A good proposal answers each one before they ask.",
      {fig:'<svg viewBox="0 0 340 302"><defs><marker id="w9a4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0 0 L10 5 L0 10 Z"/></marker></defs><rect class="d-lup" x="40" y="4" width="260" height="40" rx="8" stroke-width="2"/><text x="170" y="22" text-anchor="middle" font-weight="bold">What do you want from me?</text><text class="s" x="170" y="37" text-anchor="middle">the summary and the ask</text><path class="d-ink" d="M170 44 V52" stroke-width="2" marker-end="url(#w9a4)"/><rect class="d-panel" x="40" y="56" width="260" height="40" rx="8" stroke-width="1.5"/><text x="170" y="74" text-anchor="middle" font-weight="bold">What is the problem?</text><text class="s" x="170" y="89" text-anchor="middle">with facts, not feelings</text><path class="d-ink" d="M170 96 V104" stroke-width="2" marker-end="url(#w9a4)"/><rect class="d-panel" x="40" y="108" width="260" height="40" rx="8" stroke-width="1.5"/><text x="170" y="126" text-anchor="middle" font-weight="bold">What do you propose?</text><text class="s" x="170" y="141" text-anchor="middle">the solution, and what it includes</text><path class="d-ink" d="M170 148 V156" stroke-width="2" marker-end="url(#w9a4)"/><rect class="d-panel" x="40" y="160" width="260" height="40" rx="8" stroke-width="1.5"/><text x="170" y="178" text-anchor="middle" font-weight="bold">What will it cost?</text><text class="s" x="170" y="193" text-anchor="middle">money and time, and the plan</text><path class="d-ink" d="M170 200 V208" stroke-width="2" marker-end="url(#w9a4)"/><rect class="d-panel" x="40" y="212" width="260" height="40" rx="8" stroke-width="1.5"/><text x="170" y="230" text-anchor="middle" font-weight="bold">What could go wrong?</text><text class="s" x="170" y="245" text-anchor="middle">risks, and what you will do</text><path class="d-ink" d="M170 252 V260" stroke-width="2" marker-end="url(#w9a4)"/><rect class="d-sage" x="40" y="264" width="260" height="34" rx="8" stroke-width="2"/><text x="170" y="286" text-anchor="middle" font-weight="bold">So: yes or no, by when?</text></svg>', alt:"Six boxes in a column, joined by arrows. What do you want from me? (the summary and the ask). What is the problem? (with facts, not feelings). What do you propose? (the solution, and what it includes). What will it cost? (money and time, and the plan). What could go wrong? (risks, and what you will do). So: yes or no, by when?", cap:"A short proposal answers the reader’s questions in order."},
      "The first question is the same as in lesson 2: put the request at the top. The reader then reads everything else knowing what they are being asked to decide."
    ]},
    /* 2 */
    {h:"A request that goes nowhere", body:[
      "Tariq coaches at a youth soccer club. The club’s field has no drinking water. Here is the email he first wrote to the committee:",
      {ex:"Hi all, I really think we need to do something about water at the field. The kids get so thirsty, and parents keep buying bottles, which is terrible for the environment. Other clubs have water stations and we should too. Can we get one? Let me know!", label:"Before"},
      "The committee probably agrees that thirsty children are bad. But they can’t vote on this email. What kind of station? Where? How much? Who pays? Who will install it, and when? “Let me know” doesn’t say what they should decide."
    ]},
    /* 3 */
    {h:"The same idea as a proposal", body:[
      {ex:"Proposal: a water refill station at Eastside Field\n\nSummary: I propose a water refill station at the field before the summer season, for about $2,800. I’m asking the committee to approve this at the April 8 meeting.\n\nThe problem: the field has no drinking water, and about 200 players and parents use it on match days. Families buy bottles at $2 each, and the trash bins overflow. Coaches stopped two practices last summer because of the heat.\n\nThe proposal: a refill station beside the clubhouse, on its water pipe. The city’s parks office allows it if the club pays.\n\nCost and plan: the station costs $2,100; a plumber charges $700 to connect it. The club has $5,200 in savings, and the city’s green fund may pay half (I’d apply in April). The plumber can install it in one day in May.\n\nRisks: if the green fund says no, the club pays the full cost. The filter needs changing twice a year (about $60); I will do this.\n\nWhat I need: your approval of up to $2,800 on April 8, so I can book the plumber for May.", label:"After"}
    ]},
    /* 4 */
    {h:"Why the proposal works", body:[
      {list:["**The ask is in the first two sentences**, with the amount and the date of the vote.","**The problem has facts:** 200 people, $2 a bottle, two stopped practices. “The kids get so thirsty” became something the committee can weigh.","**The cost is complete:** the station, the plumber, the filter, and who pays if the grant fails.","**The risks are named**, with an answer for each. A committee member who thinks of them finds them already answered.","**The last line repeats the ask.** A reader who skipped to the end still knows what to do."]},
      "“Other clubs have water stations” is gone. It may be true, but on its own it is weak evidence. If Tariq knew that a nearby club’s station worked well, one specific example would help."
    ]},
    /* 5 */
    {h:"Put a proposal in order", body:[
      {h:"Your turn 1"},
      "Use paper or notes. Here are the six parts of a short proposal to an office manager, out of order. Write the letters in the best order for a busy reader.",
      {ex:"A. Cost and plan: a spare shelf from the storage room is free. I’d set it up on a Friday and look after it (about 15 minutes a week).\n\nB. Summary: I propose a book swap shelf in the kitchen: bring a book, take a book. It costs nothing. Could you approve it by May 2, so it can start on May 5?\n\nC. The problem: many of us read on the train, and several people have asked in the team chat for book ideas. There is nowhere to share books.\n\nD. Risks: the shelf may fill with books nobody wants. After three months on the shelf, I’ll give them to the library sale.\n\nE. What I need: a yes from you by May 2, and permission to use the spare shelf.\n\nF. The proposal: one shelf by the kitchen window, with a small sign explaining how it works.", label:"The parts, out of order"},
      "The answer is at the start of the next part."
    ]},
    /* 6 */
    {h:"Check Your turn 1", body:[
      {ex:"B · C · F · A · D · E", label:"A good order", mono:true},
      {list:["**B, the summary with the ask, goes first**, so the manager knows what she is deciding.","**C, F, A, D** follow the reader’s questions: what is the problem, what is the idea, what does it cost, what could go wrong.","**E closes with the ask again.** In a proposal this short, some writers leave E out, because B already asks. Both work."]}
    ]},
    /* 7 */
    {h:"Evidence, costs and honesty", body:[
      "Readers decide on facts. Feelings and general claims (“everyone wants this,” “it would be great”) give them nothing to weigh.",
      {list:["**Evidence:** one or two specific facts beat many general ones. Use numbers, dates, complaints, a small test or an example from a similar group.","**Costs:** give money **and** time, one-time **and** ongoing costs, and say who pays if a plan fails.","**Options:** say briefly what happens if nothing changes, and whether a smaller version is possible. Readers trust a proposal more when they can see the choice.","**Scope:** say what is included and what isn’t. Otherwise people add small extra requests later, and the project grows. This is called [[scope-creep]]."]},
      {warn:"**A myth:** “A longer proposal looks more serious.” Busy readers don’t reward length. The length should fit the decision: a short email for a small change, a few pages for a large one. Many funders set strict word limits, and readers skim proposals that run long."},
      "Be honest about risks and costs. A reader who finds a hidden cost later stops trusting the writer, and the next proposal is harder."
    ]},
    /* 8 */
    {h:"Answer the objection first", body:[
      "Before you send a proposal, ask: what is the first reason someone will say no? Common ones are cost, time, fairness, “we tried that before” and safety.",
      "Answer the strongest objection in the proposal itself, briefly, with facts. Don’t dismiss it (“This won’t be a problem”). Show that you thought about it.",
      {ex:"Weak: Some people may worry about noise, but I’m sure it will be fine.\n\nStronger: The workshop would end at 8 p.m., before the building’s quiet hours start at 9. The room shares no walls with apartments.", label:"Answering a worry about noise"}
    ]},
    /* 9 */
    {h:"The ask and the objection", body:[
      {h:"Your turn 2"},
      "Use paper or notes. You want the parents’ group at your children’s school to start a **walking bus**: on two mornings a week, adult volunteers walk a group of children to school along a set route.",
      {list:["You need: approval for a six-week trial on Tuesday and Thursday mornings after spring break, and six volunteers by March 20.","The likely objection: “What if a child gets hurt? Who is responsible?”","Facts you know: each group would have two adults. The school’s insurance covers volunteer-led school activities when volunteers register with the school office. Children would wear bright vests."]},
      {ol:["Write the ask in one or two sentences.","Write a short paragraph that answers the objection. Use only the facts given."]},
      "Models are at the start of the next part."
    ]},
    /* 10 */
    {h:"Check Your turn 2", body:[
      {ex:"1. I’m asking the parents’ group to approve a six-week trial of a walking bus on Tuesday and Thursday mornings after spring break, and to help find six volunteers by March 20.\n\n2. Safety comes first, so here is the plan. Each group would walk with two adults. All volunteers would register with the school office, because the school’s insurance covers volunteer-led school activities when volunteers are registered. Children would wear bright vests.", label:"Models"},
      {list:["**The ask has a decision, a length, days, a start and a number of volunteers.** The group can say yes to exactly this.","**The answer starts by taking the worry seriously**, then gives the three facts. It adds no promises the writer can’t keep, such as “no child will ever be hurt.”"]}
    ]},
    /* 11 */
    {h:"When someone asks for proposals", body:[
      "A solicited proposal follows the rules of the person who asked. A funder’s call or a manager’s request usually says what to include, in what order and at what length.",
      {list:["**Check that you qualify** before you write: who can apply, for what, and up to how much.","**Answer every question, in their order, under their headings.** Reviewers often score each part separately, and an answer in the wrong place may be missed.","**Use their words.** If the call asks for “expected outcomes,” use that heading, not “results.”","**Keep to the word limit and the deadline.** Many funders don’t read late or long applications."]},
      "An unsolicited proposal is different: you choose the shape, and the questions from this lesson are a good guide. For a big idea, many people talk to the decision-maker informally first, so the written proposal is not a surprise."
    ]},
    /* 12 */
    {h:"Write a short proposal", body:[
      {h:"Your turn 3"},
      "Now write a short proposal in the lab, from a staff member’s notes.",
      {lab:"write", tool:"draft", task:"w1u9-l4-s3", start:"proposal-notes", words:[150,280], textLabel:"Your brief", t:"Your turn 3: a short proposal",
       prompt:"Write a short proposal to the café owner from the notes in the brief, in 150 to 280 words. Put the ask in the first two sentences. Then give the problem with facts, the solution, the cost and plan, one risk with your answer, and what you need by when.",
       text:"**A short proposal.**\n\nYou work at Crumb & Co., a small bakery-café. The owner, Rosa Mendes, makes all decisions. She reads email between customers, so keep it short.\n\n**Your notes:**\nCustomers order birthday and party cakes by phone. Many calls come at the busiest times (8–10 a.m. and 12–2 p.m.). The person at the counter has to stop serving.\nLast month, 3 cake orders were wrong because of handwritten phone notes (a name, a date, a flavor). We remade them for free: about $140 in ingredients and time.\nIdea: an online order form for cakes, linked from the café’s website and social media page. Orders go to the shared email. Staff check it at 7 a.m. and 3 p.m.\nThe café already pays for a website tool that includes forms. Extra cost: $0. My time: about 6 hours to set up and test.\nKeep phone orders from 2 to 5 p.m. for customers who prefer to call.\nRisk: some customers may not know about the form. Answer: a sign at the counter.\nAsk: a two-month trial from March 1. Decision by February 20. At the end, count online orders and wrong orders.\n\n**Your job:** an email of 150 to 280 words, with a subject line. The lab opens these notes on the sheet. Write your email above them, and delete the notes when you finish (they stay here in your brief).",
       rubric:["The ask (a two-month trial from March 1, decided by February 20) is in the first two sentences","The problem has facts: busy times, 3 wrong orders, about $140","The cost includes my 6 hours, not only the money","I named one risk and my answer to it","I said how we will judge the trial","The email is 150 to 280 words"]},
      "A model is at the start of the next part."
    ]},
    /* 13 */
    {h:"Check Your turn 3", body:[
      {ex:"Subject: Proposal: a two-month trial of online cake orders\n\nHi Rosa,\n\nI’d like to try an online order form for cakes for two months, from March 1. Could you let me know by February 20?\n\nThe problem: cake orders come by phone, often at our busiest times (8–10 a.m. and 12–2 p.m.). Last month, 3 orders were wrong because of handwritten notes, and remaking them cost about $140.\n\nThe idea: a simple form, linked from our website and social media page. Orders go to the shared email, which we’d check at 7 a.m. and 3 p.m. Customers can still phone from 2 to 5 p.m. One risk: some customers may not know about the form, so I’d put a sign at the counter.\n\nCost: nothing extra (our website tool includes forms), plus about 6 hours of my time to set it up.\n\nAt the end of April, I’ll report the number of online and wrong orders, so we can decide whether to keep it.\n\nThanks,\n[Your name]", label:"A model (about 170 words)"}
    ]},
    /* 14 */
    {h:"Why the café proposal works", body:[
      {list:["**The ask and the date are in the first two sentences.** Rosa can answer between two customers.","**The problem has numbers**, so it is clear this is not just a wish.","**“Nothing extra” is honest:** the 6 hours are named.","**The last paragraph says how success will be judged.** A trial with a check at the end is easier to say yes to."]}
    ]},
    /* 15 */
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Describing the problem and never asking for anything","Put a specific ask in the first two sentences"],["“Everyone wants this”","One or two specific facts"],["Giving only the price","Give money and time, one-time and ongoing"],["Hiding the risks","Name them, with your answer"],["Dismissing an objection: “It will be fine”","Answer it with facts"],["Ignoring a funder’s headings and limits","Answer their questions, in their order"]]}
    ]},
    /* 16 */
    {h:"Key words", body:[{terms:["written-proposal","solicited-proposal","unsolicited-proposal","scope-creep"]}]}
   ],
   try:[
    {id:"w1u9-l4-x1", after:0, type:"mcq", q:"Which of these is a proposal?", options:[
      {t:"An email telling the whole team that the printer on the second floor is fixed now", why:"This reports news. Nobody is asked to decide anything."},
      {t:"A page asking the board to fund two new laptops for $1,600, with the reasons", ok:true, why:"It asks the reader to approve something, and gives them what they need to decide."},
      {t:"Notes from last week’s meeting", why:"Notes record what was decided. They don’t ask for a new decision."},
      {t:"A summary of an article about laptops", why:"A summary reports what a source says."}]},
    {id:"w1u9-l4-x2", after:4, type:"order", q:"Put the parts of a short proposal in the order the lesson showed.", items:[
      {t:"Summary, with the ask", why:"The reader knows from the start what they are deciding."},
      {t:"The problem, with facts", why:"It shows why the proposal is worth their time."},
      {t:"The proposed solution", why:"It says what you want to do, and what it includes."},
      {t:"Cost and plan", why:"It gives the money, the time and when it will happen."},
      {t:"Risks, and your answers", why:"It says what could go wrong, and answers it before the reader asks."}]},
    {id:"w1u9-l4-x3", after:4, type:"mcq", q:"Which problem statement gives a committee the most to weigh?", options:[
      {t:"The meeting room is awful, and everybody hates it.", why:"It gives feelings and “everybody,” with nothing to check."},
      {t:"The meeting room is a big issue, and we need to fix it now, before the problem gets even worse.", why:"It uses urgent words, but it gives no facts."},
      {t:"The meeting room seats 20, but 32 members came to each of the last three meetings.", ok:true, why:"Specific numbers show the problem clearly."},
      {t:"Other clubs have much better rooms than ours.", why:"It makes a comparison, but it gives no facts about the problem itself."}]},
    {id:"w1u9-l4-x4", after:7, type:"mcq", q:"Which cost section is the most complete?", options:[
      {t:"The software is cheap.", why:"It gives no number, and no time or ongoing costs."},
      {t:"The software costs $15 a month. Setup takes about 4 hours; after that, about 30 minutes a week.", ok:true, why:"It gives money and time, both one-time and ongoing."},
      {t:"The software costs $15 a month.", why:"It is correct, but it leaves out the time it takes."},
      {t:"Cost doesn’t matter here, because the benefits of the software for the whole team are so much larger.", why:"The reader will want to judge that for themselves."}]},
    {id:"w1u9-l4-x5", after:7, type:"sort", q:"A proposal for a new bike rack. Is each piece of evidence **strong** or **weak**?", buckets:["Strong","Weak"], items:[
      {t:"On five weekdays last month, we counted 14 to 22 bikes locked to the railings.", b:0, why:"It is specific, counted and dated."},
      {t:"Everybody knows we need more bike parking.", b:1, why:"This is a general claim with nothing to check."},
      {t:"The building manager received four complaints about bikes blocking the ramp this year.", b:0, why:"This is a specific record."},
      {t:"Bikes are very popular these days.", b:1, why:"It is true in general, but it says nothing about this building."},
      {t:"I personally feel it would be a nice improvement.", b:1, why:"This is an opinion, not evidence."}]},
    {id:"w1u9-l4-x6", after:8, type:"mcq", q:"A proposal for evening workshops in a community room will probably meet one objection: “It will be noisy for the neighbors.” Which answer is best?", options:[
      {t:"Sessions would finish by 8:30 p.m., and the room faces the parking lot, not homes.", ok:true, why:"It takes the worry seriously and answers it with facts."},
      {t:"I don’t think noise will be a problem.", why:"It dismisses the worry without facts."},
      {t:"Noise is a normal part of community life, and neighbors who live near a community room should accept it.", why:"This argues with the reader instead of answering."},
      {t:"Leave the objection out, so readers don’t think of it.", why:"Readers often think of it anyway, and then the proposal looks unprepared."}]},
    {id:"w1u9-l4-x7", after:11, type:"mcq", q:"A foundation’s grant call asks five questions, under the headings “Need,” “Activities,” “Expected outcomes,” “Budget” and “Team.” What should Sung-min do?", options:[
      {t:"Use his own structure, because it tells his story better", why:"Reviewers may not find the answers they are scoring."},
      {t:"Answer every question under the foundation’s own headings, in their order", ok:true, why:"Reviewers often score each part separately, so answers must be where they expect them."},
      {t:"Write one long essay that covers all five questions", why:"Answers mixed together are hard to find and score."},
      {t:"Skip “Team,” since the foundation can ask later", why:"An unanswered question often loses points, or the whole application."}]},
    {id:"w1u9-l4-x8", after:11, type:"spot", q:"Tap the weak parts of this ending to a proposal for a staff lunch-and-learn series.", ask:"weak", parts:[
      {t:"Could you approve a three-month trial, starting in September?", flag:false, why:"It is a clear ask, with a length and a start."},
      " ",
      {t:"I’m sure everyone will love it.", flag:true, why:"It is a guess about other people’s feelings, not evidence."},
      " ",
      {t:"The cost is low.", flag:true, why:"It is vague. Give the number, and the time it takes."},
      " ",
      {t:"I need your answer by August 15 to book the room.", flag:false, why:"This is a deadline, with a reason."},
      " ",
      {t:"It could also become a monthly newsletter, a podcast and a training budget later.", flag:true, why:"New ideas at the end widen the scope and blur the decision."}]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Turn a complaint into a proposal", how:["Think of something at home, at work or in a group you belong to that you would like to change.","Write the six answers: what you want, the problem (with one fact), the solution, the cost in money and time, one risk, and the decision you need by when.","If it is real and useful, send it. If not, keep it as practice."]},
      {t:"Find the first objection", how:["For your proposal, write the first reason someone will say no.","Write two or three sentences that answer it with facts."]},
      {t:"Reflect", how:["Which part of a proposal is hardest for you: asking clearly, giving costs, or naming risks?","When you last asked for something and didn’t get it, which question did you leave unanswered?"]}
     ],
     proof:"The book swap proposal in order, an ask and an answer to an objection for the walking bus, and a short proposal for the café in the Writing Lab."},
   read:[
    {book:"twe2", where:"Section 7.4 “Proposals”", note:"Kinds of proposals, their usual parts and how to persuade with them."},
    {book:"bcs", where:"Chapter 9, “Business Proposal”", note:"Solicited and unsolicited proposals in the workplace."}
   ]
  },
  /* ===================== LESSON 5 · Meeting notes, and the final summary ===================== */
  {id:"w1u9-l5", title:"Meeting notes, and your final summary", minutes:65,
   hook:{q:"A week after a meeting, which notes are most useful to the people who were there?", options:["The decisions, and who will do what by when","A full record of who said what, in order","A copy of the agenda"], answer:0,
     reveal:"**The decisions, and who will do what by when.** A week later, few people need to know who said what. They need to know what was agreed and what they promised to do. Good meeting notes are a short summary of results, not a transcript. This lesson shows how to write them, and then you write your final summary for the unit."},
   goals:["Explain what meeting notes and formal minutes are for","Write action items with a person, a task and a date","Record decisions, open items and disagreement fairly and briefly","Compare your final summary with your starting summary"],
   learn:[
    /* 0 */
    {h:"What meeting notes are for", body:[
      {lead:"Meeting notes are a short record of what a meeting decided and who will do what. They are a summary, not a transcript."},
      "Notes do three jobs. They help people remember what was agreed. They tell people who missed the meeting what they need to know. And they make it easy to check, at the next meeting, whether the promised work was done.",
      "Many clubs, boards and committees keep formal [[meeting-minutes|minutes]]: an official record of a meeting, usually with who attended, the motions, the votes and the decisions. Minutes are often approved at the next meeting, and the group’s own rules say what they must include. Everyday notes for a team or a project are less formal, but they follow the same idea: record what was **done**, not everything that was **said**.",
      "Taking notes while you listen is its own skill. The Codex entry {{meeting-notes}} covers it. This lesson is about the notes you write up and send afterward."
    ]},
    /* 1 */
    {h:"The parts of useful notes", body:[
      {fig:'<svg viewBox="0 0 340 290"><rect class="d-panel" x="20" y="6" width="300" height="278" rx="8" stroke-width="2"/><text x="36" y="30" font-weight="bold">Team meeting: notes, June 3</text><text class="s" x="36" y="48">Present: three names · Apologies: one</text><rect class="d-lup" x="32" y="58" width="276" height="40" rx="4" stroke-width="1.5"/><text x="42" y="76" font-weight="bold">Summary</text><text class="s" x="42" y="91">two or three lines</text><text x="36" y="122" font-weight="bold">Decisions</text><text class="s" x="36" y="139">• what was agreed</text><text x="36" y="166" font-weight="bold">Action items</text><rect class="d-sage" x="32" y="174" width="276" height="44" rx="4" stroke-width="1.5"/><text class="s" x="42" y="192">Who · what (a verb) · by when</text><text class="s" x="42" y="208">Lee · ask IT for test phones · June 5</text><text x="36" y="242" font-weight="bold">Open items</text><text class="s" x="36" y="259">• raised but not settled, and when next</text><text class="s" x="36" y="277">Next meeting: date and time</text></svg>', alt:"A sketch of a page of meeting notes. At the top: the meeting name and date, then who was present and who sent apologies. A highlighted box: summary, two or three lines. Decisions: what was agreed. Action items, in a highlighted box: who, what (a verb), by when; for example, Lee, ask IT for test phones, June 5. Open items: raised but not settled, and when next. At the bottom: next meeting, date and time.", cap:"A simple shape for meeting notes."},
      {list:["**The header:** the meeting, the date, who came and who sent apologies.","**A summary** of two or three lines, for people who read nothing else.","**Decisions:** what was agreed.","**[[action-item|Action items]]:** who does what, by when.","**[[open-item|Open items]]:** questions raised but not settled, and when they come back.","**The next meeting:** its date, time and place."]}
    ]},
    /* 2 */
    {h:"Notes that tell the story", body:[
      "Here are notes from a short team meeting, written in the order things were said:",
      {ex:"Meeting June 3. Kofi started by saying the launch might slip. Ana said she thought testing would take longer than expected because the test phones are hard to get. Kofi asked if we could borrow phones. Lee said maybe from the IT office. Then we talked about the newsletter for a while. Ana thinks it should go out on Tuesdays, Lee prefers Thursdays, and in the end everyone agreed on Tuesdays. We also talked about the budget but didn’t decide. Lee will ask about phones.", label:"Before: a story of the meeting"},
      "Everything is here, but a reader has to dig. Was anything decided? Who must do what? The one action item is the last sentence, and it has no date."
    ]},
    /* 3 */
    {h:"The same meeting, as notes", body:[
      {ex:"Web team: notes, June 3\nPresent: Kofi, Ana, Lee\n\nSummary: the launch may slip, because testing needs phones we don’t have yet. The newsletter will go out on Tuesdays.\n\nDecisions\n• The newsletter goes out on Tuesdays.\n\nAction items\n• Lee: ask the IT office to lend test phones, by [date to confirm].\n\nOpen items\n• Launch date: depends on getting test phones.\n• Budget: discussed, but not decided. It is on the next agenda.\n\nNext meeting: June 10, 10 a.m.", label:"After: decisions and actions"},
      {list:["**The decision stands alone**, without the back-and-forth that led to it.","**The action item has a name and a task.** The meeting set no date, so the notes say so. The note-taker should ask Lee for one.","**The budget is an open item**, so it doesn’t get lost."]}
    ]},
    /* 4 */
    {h:"Action items that get done", body:[
      "An action item that is vague often doesn’t get done. Each one needs three parts:",
      {list:["**Who:** one named person. Don’t write “the team,” “someone” or “we.” If several people help, name the one who is responsible.","**What:** a task that starts with a verb and has a clear end: “send,” “book,” “ask,” “draft.” Avoid “think about” and “look into.”","**By when:** a date, not “soon” or “ASAP.”"]},
      {table:[["Vague","Clear"],["We’ll look into new chairs.","Ines: get two price quotes for 20 chairs, by May 10."],["Website: Sam.","Sam: draft the new home page text and share it, by May 14."],["Follow up on the venue ASAP.","Dara: confirm the hall booking by email, by Friday, May 3."]]},
      {tip:"If the meeting didn’t decide who or when, ask before it ends: “Who will do this, and by when?” One quick question now saves a lot of time later."}
    ]},
    /* 5 */
    {h:"Fix the action items", body:[
      {h:"Your turn 1"},
      "Use paper or notes. Rewrite each action item so it has a person, a task with a verb and a date. Where the item doesn’t give the person or the date, write [name] or [date] to show what you must ask.",
      {ol:["Someone will look into the printer.","Marketing to think about the website.","We’ll come back to the budget soon.","Tomás: newsletter."]},
      "Models are at the start of the next part."
    ]},
    /* 6 */
    {h:"Check Your turn 1", body:[
      {ex:"1. [Name]: get a repair quote for the printer, by [date].\n2. [Name] from marketing: send the team three ideas for the website’s home page, by [date].\n3. [Name]: put the budget on the agenda for the next meeting, on [date].\n4. Tomás: send the May newsletter to members, by [date].", label:"Models"},
      {list:["**Every item now starts with a person**, even if the notes can only say [name] for now.","**“Look into” and “think about” became tasks with an end:** a quote, three ideas.","**Item 4 had a name but no task.** “Newsletter” could mean write it, edit it or send it. The model guesses “send,” and in real notes you would check.","**The brackets are honest.** They show what is missing, instead of inventing it."]}
    ]},
    /* 7 */
    {h:"Fair, neutral notes", body:[
      "Notes are a kind of summary, so the fairness checks from lesson 1 apply.",
      {list:["**Record decisions and their main reasons**, not every comment.","**Report views with neutral verbs:** *said*, *suggested*, *asked*, *raised a concern*. Avoid loaded ones: *complained*, *admitted*, *claimed*, *insisted*. “Joe complained about the cost again” becomes “Joe raised a concern about the cost.”","**If people disagreed, say so**, and how it was settled: by a vote, by the chair, or left for later.","**Send the notes within a day**, and ask people to correct anything you got wrong."]},
      "Some meetings use an [[ai-note-taker|AI note-taker]] that records the call and writes a summary. Ask for everyone’s consent before recording: in some places the law requires it, and it is fair everywhere. Read the summary before you send it: these tools can miss a decision, mix up who said what, or state something nobody said. Follow your organization’s rules, and don’t use them for confidential meetings unless that is allowed."
    ]},
    /* 8 */
    {h:"Write up a meeting", body:[
      {h:"Your turn 2"},
      "Now write meeting notes in the lab, from the rough notes in the brief.",
      {lab:"write", tool:"draft", task:"w1u9-l5-s2", start:"meeting-raw", words:[100,200], textLabel:"Your brief", t:"Your turn 2: meeting notes",
       prompt:"Turn the rough notes in the brief into meeting notes of 100 to 200 words. Use a header, a two-line summary, decisions, action items (who, what, by when), open items and the next meeting. Use neutral words. Where a date is missing, write [date] instead of inventing one.",
       text:"**Meeting notes.**\n\nYou are the note-taker for the tenants’ committee of Birchwood Apartments. Here are your rough notes. Write them up to send to all tenants, including those who weren’t there.\n\n**Rough notes:**\nMar 6, 7 pm, community room. There: Amal (chair), Joe, Priya, Mateo, Grace, Wen. Apologies: Ola.\nHeating: lots of complaints. Joe says building B bad since Jan, Grace says top floor of A too. Long discussion. Agreed: letter to management. Priya collects apartment numbers with problems first, by Mar 11. Amal writes and sends the letter by Mar 13.\nLaundry: machine 2 broken 3 weeks. Management said “soon.” Wen wants to go to the city housing office now. Others: try management once more. Decided: Mateo emails management. If not fixed by Mar 31, we contact the city.\nSummer party: Grace wants a barbecue in the yard in June. Joe worried about cost. Not decided. Grace gets prices for next meeting.\nNext meeting Apr 3, 7 pm, same room.\n\n**Your job:** notes of 100 to 200 words that a tenant who missed the meeting can act on. The lab opens the rough notes on the sheet. Write your notes above them, and delete the rough notes when you finish (they stay here in your brief).",
       rubric:["The header has the date and who came, and the notes have a two-line summary","Decisions are listed apart from discussion","Every action item has a person, a task with a verb, and a date or [date]","The summer party is an open item, with Joe’s concern in neutral words","I invented no facts and no dates","The notes are 100 to 200 words"]},
      "A model is at the start of the next part."
    ]},
    /* 9 */
    {h:"Check Your turn 2", body:[
      {ex:"Birchwood tenants’ committee: notes, March 6\nPresent: Amal (chair), Joe, Priya, Mateo, Grace, Wen. Apologies: Ola.\n\nSummary: we will write to management about heating problems, and ask them once more to fix washing machine 2. The summer party is not decided yet.\n\nDecisions\n• Write to management about heating problems in buildings A and B.\n• Ask management once more to fix machine 2. If it isn’t fixed by March 31, contact the city housing office.\n\nAction items\n• Priya: collect the numbers of apartments with heating problems, by March 11.\n• Amal: write and send the heating letter, by March 13.\n• Mateo: email management about machine 2, by [date].\n• Grace: get prices for a June barbecue, by April 3 (the next meeting).\n\nOpen items\n• Summer party: Grace suggested a barbecue in the yard in June. Joe raised a concern about the cost.\n\nNext meeting: April 3, 7 p.m., community room.", label:"A model"},
      {list:["**The long heating discussion became one decision and two action items.** Readers don’t need the discussion.","**The laundry decision** records what the group chose: try management once more, then contact the city. Wen wanted to go to the city at once. You can add this in neutral words (“Wen suggested contacting the city now”), but the decision already includes the city as the next step.","**Mateo’s item has [date]**, because the meeting didn’t set one.","**“Joe worried about cost” became “raised a concern about the cost”**: the same fact, in neutral words."]}
    ]},
    /* 10 */
    {h:"The whole unit in one view", body:[
      "Every kind of writing in this unit puts something first, for a reader who may stop early.",
      {table:[["Kind of writing","What goes first","For whom"],["One-sentence summary","The source’s point","Someone you share it with"],["Summary","The point, then the main parts","Someone who hasn’t read the source"],["Executive summary","The recommendation and the decision","Someone who decides"],["Progress report","The status","People who care about the project"],["Incident report","What happened, and its effect","People who can prevent it next time"],["Proposal","The ask","Someone who can say yes"],["Meeting notes","Decisions and action items","People at the meeting and people who missed it"]]}
    ]},
    /* 11 */
    {h:"Your final summary", body:[
      "Now summarize the four-day school week article again, using everything from this unit. When you finish, tap “⇄ Before and after” at the top of the task to see your starting summary beside the new one. Try not to look at your starting summary until then.",
      {h:"Your turn 3"},
      {lab:"write", tool:"draft", task:"w1u9-l1-s0-after", start:"summary-source", words:[40,70], textLabel:"Your brief", t:"Final task: summarize an article",
       prompt:"Summarize the article about four-day school weeks again, in 40 to 70 words, for a parent who will discuss the idea at a school meeting next week. Read first, note each paragraph’s job, then delete the article from the sheet and write from your notes. The article stays in your brief, so you can check against it. Start with the point. Then compare with your starting summary.",
       text:"**Final task: summarize an article.**\n\nThe lab opens the article about small school districts that have moved to a four-day week.\n\n**Your reader:** a parent in your town. Next week, the parents’ group will discuss whether your school should try a four-day week. This parent has not read the article and has two minutes.\n\n**This time:**\nFirst, read the whole article, then note the job of each paragraph in one line.\nThen delete the article from the sheet and write 40 to 70 words from your notes.\nStart with one sentence that gives the point.\nFinally, check your summary against the article below: the balance, the hedges and the numbers.\n\n**The article: “Small towns try four-day school weeks”**\n\nA growing number of small rural school districts have moved to a four-day school week. Students attend school from Monday to Thursday, with longer days, and stay home or attend optional activities on Friday.\n\nDistrict leaders give several reasons for the change. The most common is hiring: in places where teacher pay is low, a three-day weekend helps districts attract and keep teachers. Some districts also hoped to save money on buses, heating and meals, although most report savings of only one or two percent of their budget.\n\nThe effects on learning are mixed. Several studies have found small drops in test scores, especially in math, while others found no clear change. Researchers say the results depend on how the extra day is used. Districts that offer tutoring or activities on Fridays seem to do better than districts that simply close.\n\nFamilies are divided as well. Many students and teachers like the schedule, but working parents of young children often have to find and pay for childcare on the fifth day.",
       rubric:["My first sentence gives the article’s point, not only its topic","I kept both the reasons for the change and its costs","I kept the article’s caution: “mixed,” “small,” “seem”","Numbers are exact (one or two percent of the budget)","I named the source, used my own words and added no opinion","My summary is 40 to 70 words"]},
      "Then tap “⇄ Before and after” at the top of the task. Look at “Both texts,” then “Changes marked,” and answer on paper or in notes:",
      {ol:["What does your first sentence say now? What did it say before?","What did you keep this time that you left out before?","Did you use the article’s words more or less this time?","Which summary would help the parent more in two minutes? Why?"]},
      "A model summary is at the start of the next part."
    ]},
    /* 12 */
    {h:"A model summary", body:[
      {ex:"Small rural districts are moving to a four-day week mainly to hire and keep teachers where pay is low, a news article reports. Savings are small: usually one or two percent of the budget. Studies of learning are mixed, and results seem better where schools offer tutoring or activities on Fridays. The schedule pleases many students and teachers, but working parents often have to pay for extra childcare.", label:"A model (69 words)"},
      {list:["**The first sentence gives the point** (why districts do it) and names the source.","**It is in new words.** No sentence follows the shape of a sentence in the article, so it is not patchwriting.","**The hedges are kept:** “mainly,” “usually,” “mixed,” “seem better.”","**The balance is kept:** the reason, the small savings, the mixed results, and both sides of the families’ view.","Your summary may be quite different and still be good. Check it against the rubric, not against this model."]}
    ]},
    /* 13 */
    {h:"What many people notice", body:[
      {list:["**Starting summaries often begin with the topic:** “This article is about four-day school weeks.” Final summaries more often begin with the point.","**Starting summaries often follow the article paragraph by paragraph**, and run out of words before the families’ side. Final summaries keep the balance.","**Small words change**: “studies show test scores drop” becomes “several studies found small drops.” That is the hedge coming back.","**Many final summaries use fewer of the article’s phrases**, because they were written from notes."]},
      "Whatever you found, you can now summarize, report, propose and record decisions so that a busy reader can act. Unit 10 turns to writing that persuades: reviews, opinion pieces and appeals."
    ]},
    /* 14 */
    {h:"Common mistakes", body:[
      {table:[["Mistake","Better"],["Notes that retell the meeting in order","Record decisions, action items and open items"],["“The team will look into it”","Name one person, a task with a verb and a date"],["Inventing a date the meeting didn’t set","Write [date] and ask"],["“Joe complained again”","Use neutral verbs: said, suggested, raised a concern"],["Sending notes a week later","Send within a day, and invite corrections"],["Sending an AI summary without reading it","Check it, and correct it, before you send it"]]}
    ]},
    /* 15 */
    {h:"Key words", body:[{terms:["meeting-minutes","action-item","open-item","ai-note-taker"]}]}
   ],
   try:[
    {id:"w1u9-l5-x1", after:0, type:"mcq", q:"What is the main difference between everyday meeting notes and formal minutes?", options:[
      {t:"Minutes are an official record, often with motions and votes", ok:true, why:"Clubs, boards and committees often have rules for minutes. Everyday notes are less formal."},
      {t:"Minutes record every word that was said, so they are much longer than notes", why:"Minutes record what was done: decisions, motions and votes, not every word."},
      {t:"Notes are only for the person who took them", why:"Meeting notes are shared with the group."},
      {t:"Minutes list only who attended; notes list the decisions", why:"Minutes usually include decisions, motions and votes as well as attendance."}]},
    {id:"w1u9-l5-x2", after:1, type:"order", q:"Put the parts of meeting notes in the order the lesson showed.", items:[
      {t:"Header: the meeting, the date, who came", why:"Readers first need to know which meeting this was."},
      {t:"A summary of two or three lines", why:"It is for readers who read nothing else."},
      {t:"Decisions", why:"This records what was agreed."},
      {t:"Action items: who, what, by when", why:"This records what people promised to do."},
      {t:"Open items, and the next meeting", why:"This shows what is still open, and when the group meets again."}]},
    {id:"w1u9-l5-x3", after:4, type:"mcq", q:"Which action item has all three parts?", options:[
      {t:"The team will think about new signs.", why:"It gives no single person, no clear task and no date."},
      {t:"Signs: Bea.", why:"It names a person, but no task and no date."},
      {t:"Bea: order three new signs for the entrance, by June 12.", ok:true, why:"It has a person, a task with a verb and an end, and a date."},
      {t:"Order new signs as soon as possible.", why:"It gives a task, but no person, and “as soon as possible” is not a date."}]},
    {id:"w1u9-l5-x4", after:4, type:"spot", q:"Tap the action items that are missing a person, a clear task or a date.", ask:"incomplete", parts:[
      {t:"Rahul: book the hall for the June fair, by May 2.", flag:false, why:"It has a person, a task and a date."},
      " ",
      {t:"We’ll look into a new projector.", flag:true, why:"It has no person and no date, and “look into” has no clear end."},
      " ",
      {t:"Noor: send the draft budget to the committee, by May 6.", flag:false, why:"It has a person, a task and a date."},
      " ",
      {t:"Flyers: soon.", flag:true, why:"It has no person and no clear task, and “soon” is not a date."},
      " ",
      {t:"Mei: ask two printers for prices.", flag:true, why:"It has a person and a task, but no date."}]},
    {id:"w1u9-l5-x5", after:7, type:"mcq", q:"In a meeting, Dario said the plan was too expensive. Which line is the most neutral way to record this?", options:[
      {t:"Dario complained about the cost as usual.", why:"“Complained” and “as usual” judge him."},
      {t:"Dario raised a concern about the cost.", ok:true, why:"It uses a neutral verb that reports what he did."},
      {t:"Dario admitted he didn’t like the plan.", why:"“Admitted” suggests he was hiding something."},
      {t:"Dario was negative again.", why:"This is a judgment of the person, not a record of what he said."}]},
    {id:"w1u9-l5-x6", after:7, type:"mcq", q:"Your team wants to use an AI note-taker in its weekly video call. What should happen first?", options:[
      {t:"Nothing special: treat it like a colleague taking notes", why:"It records the call, so it needs consent, and its summaries can miss decisions or state things nobody said."},
      {t:"Use it, and send its summary straight to everyone, since the tool was designed and tested for exactly this job", why:"Someone should check the summary first."},
      {t:"Use it only for confidential meetings, where notes matter most", why:"Confidential meetings are where recording is least likely to be allowed."},
      {t:"Ask everyone for consent, follow the organization’s rules, and check the summary before sending it", ok:true, why:"It is a recording, so it needs consent, and its summary needs a human check."}]},
    {id:"w1u9-l5-x7", after:7, type:"sort", q:"Writing up a club meeting: **include** each item in the notes, or **leave it out**?", buckets:["Include","Leave out"], items:[
      {t:"The club voted 9 to 3 to raise the fee to $40", b:0, why:"It is a decision, with how it was settled."},
      {t:"A 10-minute story about last year’s trip", b:1, why:"This is conversation, not a result."},
      {t:"Jun: email the new members, by May 9", b:0, why:"This is an action item."},
      {t:"The date of the next meeting", b:0, why:"Everyone needs it."},
      {t:"Who arrived late and by how many minutes", b:1, why:"It is not a result of the meeting, and it is unkind to record."},
      {t:"The question about insurance, which was not settled", b:0, why:"It is an open item. Recording it means it isn’t lost."}]},
    {id:"w1u9-l5-x8", after:10, type:"match", q:"Match each kind of writing with what goes first.", pairs:[
      ["Executive summary","The recommendation and the decision","The reader decides, so the decision comes first."],
      ["Progress report","The status","It says on track, at risk or late, in one line."],
      ["Proposal","The ask","The reader must know what they are being asked to decide."],
      ["Meeting notes","Decisions and action items, after a short summary","People need to know what was agreed and who does what."]]}
   ],
   apply:{intro:"Use this lesson in your own life this week. You can do it at any time and come back to the lesson later. Don’t paste private or confidential text into online tools.",
     tasks:[
      {t:"Write up your next meeting", how:["At your next meeting, call or group chat that decides something, take short notes.","Before it ends, ask for a person and a date for each task.","Write it up with decisions, action items and open items, and send it within a day."]},
      {t:"Check old notes", how:["Find notes or a message from a past meeting.","Mark each action item: does it have a person, a task with a verb and a date?","Rewrite the ones that don’t."]},
      {t:"Reflect", how:["What is the biggest change between your starting summary and your final one?","Which kind of writing from this unit will you use most: summaries, reports, proposals or notes?"]}
     ],
     proof:"Four fixed action items, meeting notes for the tenants’ committee and a final summary in the Writing Lab, compared with your starting summary."},
   read:[
    {book:"bcs", where:"Chapter 19, “Business and Professional Meetings”", note:"Agendas, roles and minutes in workplace meetings."},
    {book:"twe2", where:"Appendix B “Writing a Summary”", note:"Read it again after your final summary, to compare."}
   ]
  }
  ],
  cpBank:[
    {id:"w1u9-cp01", lesson:"w1u9-l1", level:2, q:"Source: “The new bus schedule may shorten some trips, the transit agency says.” Which summary is fair?", options:[
      {t:"The new schedule shortens trips.", why:"The hedge “may” and “some” are gone, and so is whose claim it is."},
      {t:"The transit agency says the new schedule may shorten some trips.", ok:true, why:"It keeps the hedge, the limit (“some”) and the source of the claim."},
      {t:"The agency says the new schedule is a great improvement for everyone who rides the bus.", why:"“Great improvement for everyone” is much stronger than “may shorten some trips.”"},
      {t:"The new schedule may make trips longer.", why:"This reverses the meaning."}]},
    {id:"w1u9-cp02", lesson:"w1u9-l1", level:1, q:"Why does the lesson suggest writing a summary with the source closed?", options:[
      {t:"To make the summary shorter, since you can’t copy long passages", why:"Length is not the main reason."},
      {t:"Because you should not look at the source again once you have read it", why:"You open the source again afterward to check."},
      {t:"To leave out the numbers", why:"Numbers that matter stay, and you check them against the source."},
      {t:"To avoid copying the source’s sentences and words", ok:true, why:"With the source closed, you write what you understood, in your own words."}]},
    {id:"w1u9-cp03", lesson:"w1u9-l1", level:3, q:"A source says: “In a survey of 50 store owners on Main Street, 30 supported the new bike lane.” Lou writes: “60% of local businesses support the bike lane.” What is the main problem?", options:[
      {t:"The percentage is wrong, so the survey result is misreported", why:"30 of 50 is 60%. The problem is what it counts."},
      {t:"The base: 50 store owners on one street became all local businesses", ok:true, why:"The base of a number matters as much as the number."},
      {t:"Percentages are not allowed in summaries", why:"They are fine if they are exact and say what they count."},
      {t:"It should say “most businesses hate the bike lane,” to show the other side", why:"That is the opposite of the source."}]},
    {id:"w1u9-cp04", lesson:"w1u9-l2", level:1, q:"What makes a summary informative rather than descriptive?", options:[
      {t:"It gives the findings and the recommendation themselves", ok:true, why:"A descriptive summary only says what the document covers."},
      {t:"It is longer", why:"Length doesn’t decide it."},
      {t:"It lists the report’s section headings, so readers can find each part", why:"That is descriptive: it says what is covered, not what was found."},
      {t:"It uses bullet points", why:"Either kind can use bullets."}]},
    {id:"w1u9-cp05", lesson:"w1u9-l2", level:2, q:"Which sentence should NOT appear in an executive summary?", options:[
      {t:"We recommend closing the branch on Mondays.", why:"A recommendation belongs in it."},
      {t:"Monday visits fell by 40% over two years.", why:"A key finding belongs in it."},
      {t:"For the full figures, see Table 4 in section 3.", ok:true, why:"A pointer: the summary should give the fact itself, so it makes sense alone."},
      {t:"The change would save about $18,000 a year in staff and heating costs.", why:"The cost or saving belongs in it."}]},
    {id:"w1u9-cp06", lesson:"w1u9-l2", level:2, q:"You add a new colleague to a long thread. What should your first lines say?", options:[
      {t:"“Please read below.”", why:"The colleague has to find everything alone."},
      {t:"An apology for the long thread", why:"An apology doesn’t help them act."},
      {t:"A full history of the thread, message by message, in the order it was written", why:"That is the thread again, only shorter."},
      {t:"What is decided, what is still open, and what you need from them by when", ok:true, why:"A short summary lets them act without reading the whole thread."}]},
    {id:"w1u9-cp07", lesson:"w1u9-l3", level:2, q:"Which sentence is an interpretation, not a finding?", options:[
      {t:"The store sold 120 umbrellas in March, twice as many as in February.", why:"These are counts from the records, so this is a finding."},
      {t:"Sales fell on the three days the card reader was down.", why:"It is a fact from the records."},
      {t:"We recommend a second card reader.", why:"This is a recommendation."},
      {t:"The rainy weather probably explains the higher umbrella sales.", ok:true, why:"It is a likely explanation, hedged with “probably.”"}]},
    {id:"w1u9-cp08", lesson:"w1u9-l3", level:3, q:"Ravi’s incident report says: “The careless driver crashed the van into the gate.” What is the best rewrite?", options:[
      {t:"The van was crashed.", why:"It is vague: it says neither when, where nor what happened."},
      {t:"The driver, who is always careless and never checks the mirrors, hit the side gate again.", why:"Still blames the person, and “always” and “never” are judgments, not facts."},
      {t:"On May 4 at 8:15 a.m., the van hit the side gate while reversing, damaging the gate.", ok:true, why:"Time, place, what happened and the effect, without blame."},
      {t:"Nobody knows what happened to the van.", why:"The facts are known; the report should give them."}]},
    {id:"w1u9-cp09", lesson:"w1u9-l4", level:2, q:"Where should the ask go in a short proposal?", options:[
      {t:"In the first two sentences, and again at the end", ok:true, why:"The reader knows from the start what they are deciding."},
      {t:"Only at the very end, after all the reasons", why:"A reader who skims may never find it."},
      {t:"Nowhere: the reader will understand what you want", why:"An unstated ask often gets no answer."},
      {t:"In an appendix", why:"Few readers open the appendix."}]},
    {id:"w1u9-cp10", lesson:"w1u9-l4", level:3, q:"A club member writes a proposal for new team shirts. The committee will probably ask, “Who pays if fewer people buy them?” What should the proposal do?", options:[
      {t:"Leave it out, so the committee doesn’t think of it", why:"They will think of it, and the proposal will look unprepared."},
      {t:"Answer it briefly with facts, such as a minimum order and a plan for unsold shirts", ok:true, why:"Answering the strongest objection first makes a yes easier."},
      {t:"Say that everyone in the club will definitely buy one, so there is no risk", why:"It makes a promise the writer can’t keep."},
      {t:"Make the proposal longer and more detailed, so it looks more serious to the committee", why:"Length doesn’t answer the question."}]},
    {id:"w1u9-cp11", lesson:"w1u9-l5", level:2, q:"Which is a complete action item?", options:[
      {t:"Someone from the committee to check the fire exits before the inspection", why:"It has no named person and no date."},
      {t:"Fire exits: ASAP", why:"No person, no clear task, and ASAP is not a date."},
      {t:"Leo: walk the four fire exits and report blocked ones, by March 15", ok:true, why:"It has a person, a task with a verb and an end, and a date."},
      {t:"We will think about safety", why:"It gives no person, no clear task and no date."}]},
    {id:"w1u9-cp12", lesson:"w1u9-l5", level:3, q:"A meeting agreed on a task but set no date. What should the note-taker write?", options:[
      {t:"A sensible date chosen by the note-taker, so the task has a deadline", why:"That invents a decision the meeting didn’t make."},
      {t:"Nothing about the task", why:"The task would be lost."},
      {t:"The task with “by [date],” then ask the person for a date", ok:true, why:"It shows what is missing, so it can be fixed."},
      {t:"“As soon as possible”", why:"Not a date, and often means never."}]}
  ],
  codex:[
    {id:"summarizing-fairly", title:"Summarizing fairly", aka:["how to write a summary","one-sentence summary","fair summary","summary vs paraphrase","patchwriting","hedges in summaries"], tags:["writing","summaries","sources"],
     summary:"How to find the point of a text and write a short summary that keeps its meaning, its balance, its hedges and its numbers.",
     levels:{
      starter:["A **summary** is a short version of a text: its main points, in your own words, with credit to the source. People act on summaries without reading the original, so a summary must keep the meaning.","Read the whole text first. Find the writer’s **point**, then note the job of each part (claim, reason, example, other side, warning). Write from your notes with the source closed, then check your summary against it.","A **one-sentence summary** names the source and gives its point, with any important “but” or “so.” “This article is about streetlights” gives only the topic.",{key:"Shorter and simpler, but still true to the source."}],
      builder:["Six checks make a summary fair. **The main point** is the writer’s, not a detail you liked. **The balance** stays: if the source gives two sides, so do you. **The hedges** stay: “may,” “probably,” “some.” **The numbers** are exact, with what they count (“38 of the 52 who answered”). **Whose view it is** stays clear (“the city says”). **Your own opinion** stays out, or goes in a separate, marked sentence.","Use your own words and sentence shapes. Swapping a few words in the source’s sentences is **patchwriting**, which many schools treat as plagiarism. Quote short, exact phrases in quotation marks. Name the source with a signal phrase (“The report says…”) and a title or link.","You don’t have to follow the source’s order: put first what your reader needs first. But keep the proportion: a problem the source spends half its words on can’t shrink to three words."],
      pro:["Most unfair summaries are not dishonest. The summary writer agrees with one side, and the summary drifts toward it: a hedge disappears, an inconvenient finding is left out, a near-even split becomes “most.” Checking against the source after writing catches this.","“Take the first and last sentence of each paragraph” is a weak method. Many writers put their point elsewhere, or never state it in one sentence. A reverse outline of the source (one line per paragraph: what it says and what it does) shows the structure first.","In study and research, citation rules apply to summaries as well as quotations; see the Codex entry on quoting, paraphrasing and summarizing. In workplace and community writing, a clear signal phrase and a link are usually enough. If you add your own view, label it, so readers can tell the source’s claims from yours."]},
     related:["quote-paraphrase-summary","writing-outlines","executive-summaries","misleading-numbers"],
     read:[{book:"twe2", where:"Appendix B “Writing a Summary”"},{book:"bcs", where:"Chapter 6, “Paraphrase and Summary versus Plagiarism”"}],
     sources:[{t:"Technical Writing Essentials, expanded 2nd edition, Appendix B (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"},{t:"Business Communication for Success (University of Minnesota Libraries, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/businesscommunication/"}],
     checked:"2026-12"},
    {id:"executive-summaries", title:"Executive summaries and summary lines", aka:["executive summary","informative summary","descriptive summary","TL;DR","summary at the top","BLUF in reports"], tags:["writing","summaries","reports"],
     summary:"How to write a summary at the top of a report, proposal or long message that a busy reader can act on alone.",
     levels:{
      starter:["An **executive summary** is a short summary at the start of a report or proposal. It is for readers who must decide and may read nothing else.","It is **informative**: it gives the findings and the recommendation themselves. A **descriptive** summary only says what the report covers (“This report discusses costs”), which doesn’t help a reader decide.","Long emails and threads need the same thing in small form: one or two lines at the top, starting with the word “Summary.”",{key:"Say what you found and what you recommend, first."}],
      builder:["Use this order: first, what you recommend and what the reader must decide, by when; then two or three main results, with the numbers that matter; then the cost in money and time; and last, one line on what else the report contains. Background and method get one line at most.","The summary must **stand on its own**. Write it last. Add nothing that isn’t in the report. Give facts, not pointers (“see Table 2”). Spell out abbreviations. Keep the balance: if results were mixed, say so. For a short report, a paragraph is enough; for a long one, many organizations ask for a page or less.","When you add someone to a thread, write what has been decided, what is still open and what you need from them by when. “See below” makes them read everything."],
      pro:["An executive summary is not an introduction. An introduction says what the report will do; the summary says what it found. Readers who read only an introduction learn nothing they can act on.","Plain-language guidance supports putting the point first: the Federal Plain Language Guidelines (2011) advise placing the main idea before exceptions and conditions (III.b.4), and Digital.gov’s guide (2025) advises starting with the purpose and the bottom line. The UK government’s guidance has its own rules for the short summary under a web page title.","“TL;DR” (“too long; didn’t read”) is common online but unfamiliar to many readers at work, and it can sound dismissive. “Summary:” or “In short:” work in every setting. Where decisions depend on numbers, give the numbers in the summary; a summary with only adjectives (“significant,” “strong”) makes readers open the report anyway."]},
     related:["summarizing-fairly","short-reports","writing-proposals","point-first-openings","spoken-updates"],
     read:[{book:"fplg", where:"Section III.b.4 “Place the main idea before exceptions and conditions”"},{book:"govukw", where:"Writing guidelines: “Write clear summaries”"}],
     sources:[{t:"Digital.gov, Plain language guide series: Organize (2025)", url:"https://digital.gov/guides/plain-language/principles/organize"},{t:"Writing to GOV.UK standards: Write clear summaries (OGL v3.0)", url:"https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/summaries/"}],
     checked:"2026-12"},
    {id:"short-reports", title:"Short reports: progress, incidents and findings", aka:["progress report","status report","incident report","trip report","recommendation report","findings and recommendations","blameless report"], tags:["writing","reports","work"],
     summary:"Common kinds of short report, one shape that fits most of them, and how to keep facts, interpretations and recommendations apart.",
     levels:{
      starter:["A **short report** tells a reader what happened or what was found, so they can understand, decide or act. The common kinds are a **progress report** (during a project), an **incident report** (after something went wrong), a **trip or event report** (after a visit or course) and a **recommendation report** (before a decision).","One shape fits most of them: the summary first, then only the background the reader needs, what happened or what was found, what it means, recommendations and next steps, and the details in an appendix or a link.",{key:"Put the point and the next step first, and the story after, if at all."}],
      builder:["Keep three kinds of statement apart. A **finding** is a fact you checked (“The freezer reached 8 °C”). An interpretation explains it and may be wrong, so hedge it (“probably,” “seems”). A **recommendation** says what should happen and follows from the findings. Signal words help: “We found,” “This suggests,” “We recommend.”","A **progress report** gives the status (on track, at risk, late) in one line, then what is done, what is next with dates, problems, and the help needed from whom by when. The last part is often the most useful.","An **incident report** gives facts, times and effects, what was done, the likely cause and what will change. It describes actions, not characters."],
      pro:["Blame works against the purpose of an incident report: people who expect blame often hide mistakes, and the cause stays. Many organizations ask for blame-free reports, which still record who did what but look for causes in processes that can be fixed: a latch that looks closed, a schedule nobody checks.","Numbers in reports need what they count and their unit, and should be rounded only as far as the reader needs. When several items are compared on the same points, a small table is clearer than a paragraph; the Federal Plain Language Guidelines advise tables for complex material (III.d.3).","“Reports must be impersonal and passive” is a common belief, not a rule. Plain-language guidance favors the active voice and pronouns (Federal Plain Language Guidelines III.a.1.i and III.a.2.ii): “We tested the alarm” says who acted. Some fields and organizations have a house style; follow it where it exists."]},
     related:["executive-summaries","writing-proposals","writing-meeting-notes","active-or-passive","misleading-numbers"],
     read:[{book:"twe2", where:"Section 7.5 “Progress Reports” and Section 7.6 “Short and Long Reports”"},{book:"bcs", where:"Chapter 9, “Report”"}],
     sources:[{t:"Technical Writing Essentials, expanded 2nd edition, 7.5 and 7.6 (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"},{t:"Federal Plain Language Guidelines (2011), copy kept by the Center for Plain Language", url:"https://centerforplainlanguage.org/learning-training/tools-training/"},{t:"Google SRE book: Postmortem culture", url:"https://sre.google/sre-book/postmortem-culture/"}],
     checked:"2026-12"},
    {id:"writing-proposals", title:"Writing proposals", aka:["proposal","business proposal","solicited proposal","unsolicited proposal","grant application","how to ask for approval","answering objections"], tags:["writing","proposals","persuasion"],
     summary:"How to write a short proposal that a reader can say yes or no to: the ask, the problem, the solution, the cost, the risks.",
     levels:{
      starter:["A **proposal** asks a reader to approve, fund or do something. It can be a short email to a manager, a page for a committee or a long grant application. The reader must be able to say yes or no.","A short proposal answers the reader’s questions in order: what do you want from me; what is the problem; what do you propose; what will it cost; what could go wrong; yes or no, by when?","Put the ask in the first two sentences, and repeat it at the end.",{key:"Turn a complaint into a choice the reader can make."}],
      builder:["**Evidence:** one or two specific facts (counts, dates, complaints, a small test) beat general claims such as “everyone wants this.” **Costs:** give money and time, one-time and ongoing, and say who pays if a plan fails. **Options:** say briefly what happens if nothing changes, or whether a smaller version is possible. **Scope:** say what is included and what isn’t, so the project doesn’t grow through small extra requests.","Ask: what is the first reason someone will say no? Answer the strongest objection in the proposal, briefly, with facts. Don’t dismiss it (“It will be fine”).","A trial with a clear check at the end (“After two months, we count online orders and wrong orders”) is often easier to approve than a permanent change."],
      pro:["A **solicited** proposal answers someone else’s call, and their rules come first: check that you qualify, answer every question under their headings and in their order, use their words, and keep to the word limit and the deadline. Reviewers often score each part separately. An **unsolicited** proposal must first show that the problem deserves the reader’s time; for a large idea, many writers talk to the decision-maker informally before writing.","Honesty is practical as well as right. A hidden cost or an unmentioned risk found later damages trust in the writer, and the next proposal is harder. Length should fit the decision: a short email for a small change, a few pages for a large one.","Research proposals follow their own conventions (question, methods, timeline); see the Codex entry on research proposals. For persuasive letters and appeals to the public, see the units on persuasion."]},
     related:["executive-summaries","short-reports","research-proposal","clients-and-briefs"],
     read:[{book:"twe2", where:"Section 7.4 “Proposals”"},{book:"bcs", where:"Chapter 9, “Business Proposal”"}],
     sources:[{t:"Technical Writing Essentials, expanded 2nd edition, 7.4 Proposals (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"},{t:"Business Communication for Success (University of Minnesota Libraries, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/businesscommunication/"}],
     checked:"2026-12"},
    {id:"writing-meeting-notes", title:"Writing up meeting notes and minutes", aka:["meeting notes","minutes","action items","open items","decisions","AI note-taker","how to take minutes"], tags:["writing","meetings","work"],
     summary:"How to turn a meeting into short notes that record decisions, action items and open items fairly, and how formal minutes differ.",
     levels:{
      starter:["Meeting notes are a short record of what a meeting decided and who will do what. They are a summary, not a transcript.","A simple shape has a header (the meeting, the date, who came), a summary of two or three lines, decisions, **action items** (who does what, by when), **open items** (raised but not settled) and the next meeting.","Send the notes within a day, and ask people to correct anything you got wrong.",{key:"Record what was done, not everything that was said."}],
      builder:["Each action item needs **one named person**, a **task with a verb** and a clear end (“send,” “book,” “ask”), and **a date** (not “soon”). If the meeting didn’t decide who or when, ask before it ends. If it still isn’t decided, write “[date]” rather than inventing one.","Notes are a summary, so the fairness rules of summaries apply. Report views with neutral verbs (said, suggested, raised a concern), not loaded ones (complained, admitted, claimed). If people disagreed, say so, and say how it was settled: by a vote, by the chair’s decision, or left for later.","**Formal minutes**, kept by many clubs, boards and committees, are an official record, usually with attendance, motions, votes and decisions. They are often approved at the next meeting, and the group’s own rules say what they must include."],
      pro:["AI note-takers record a call and write a summary. Ask for everyone’s consent before recording (in some places the law requires it), and note that many organizations have rules about where such tools may be used, especially for confidential meetings. Their summaries can miss decisions, mix up speakers or state things nobody said, so a person should check and correct them before they are sent.","The biggest value of notes often comes at the next meeting: reading out the action items shows what was done and what slipped. Open items keep unsettled questions from disappearing between meetings.","Taking notes while listening is a separate skill (see the Codex entry on notes from talks and meetings). Running the meeting well makes notes easier: a chair who ends each item with “So we decided… and who will…?” does half of the note-taker’s work."]},
     related:["meeting-notes","chairing-meetings","video-meetings","summarizing-fairly","short-reports"],
     read:[{book:"bcs", where:"Chapter 19, “Business and Professional Meetings”"}],
     sources:[{t:"Business Communication for Success (University of Minnesota Libraries, CC BY-NC-SA 4.0)", url:"https://open.lib.umn.edu/businesscommunication/"},{t:"Technical Writing Essentials, expanded 2nd edition (BCcampus, CC BY 4.0)", url:"https://pressbooks.bccampus.ca/technicalwriting2ed/"},{t:"Reporters Committee for Freedom of the Press: Recording guide (consent laws)", url:"https://www.rcfp.org/introduction-to-reporters-recording-guide/"}],
     checked:"2026-12"}
  ],
  terms:[
    {id:"one-sentence-summary", term:"One-sentence summary", def:"A summary in a single sentence that names the source and gives its point, not only its topic, with any important “but” or “so.”", codex:"summarizing-fairly"},
    {id:"fair-summary", term:"Fair summary", def:"A summary that says what the source says, no stronger and no weaker: it keeps the balance, the hedges and exact numbers, and leaves out the summary writer’s own opinion.", codex:"summarizing-fairly"},
    {id:"executive-summary", term:"Executive summary", def:"A short summary at the start of a report or proposal that gives the main findings and the recommendation, for a reader who may read nothing else.", codex:"executive-summaries"},
    {id:"informative-summary", term:"Informative summary", def:"A summary that gives the content itself: the findings, the numbers and the recommendation.", codex:"executive-summaries"},
    {id:"descriptive-summary", term:"Descriptive summary", def:"A summary that only says what a document covers, like a table of contents in sentences (“This report discusses…”).", codex:"executive-summaries"},
    {id:"tldr-line", term:"Summary line (TL;DR)", def:"One or two lines at the top of a long message that give its point. Online, people often mark it “TL;DR” (“too long; didn’t read”); at work, “Summary:” is clearer.", codex:"executive-summaries"},
    {id:"short-report", term:"Short report", def:"A report, from an email to a few pages, that tells a reader what happened or what was found, so they can understand, decide or act.", codex:"short-reports"},
    {id:"progress-report", term:"Progress report", def:"A report during a project that gives its status, what is done, what is next, the problems and the help needed. Also called a status report or an update.", codex:"short-reports"},
    {id:"incident-report", term:"Incident report", def:"A report on something that went wrong: what happened, when, its effects, what was done and what will keep it from happening again, written without blame.", codex:"short-reports"},
    {id:"report-finding", term:"Finding (in a report)", def:"A fact or result the writer checked, such as a count, a measurement or a date. It is kept apart from interpretations and recommendations.", codex:"short-reports"},
    {id:"report-recommendation", term:"Recommendation (in a report)", def:"A statement of what should happen next, which follows from the findings, such as “We recommend a door alarm.”", codex:"short-reports"},
    {id:"written-proposal", term:"Proposal", def:"Writing that asks a reader to approve, fund or do something, and gives them what they need to decide: the problem, the solution, the cost, the risks and the ask.", codex:"writing-proposals"},
    {id:"solicited-proposal", term:"Solicited proposal", def:"A proposal that someone asked for, such as an answer to a funder’s call. The person who asked usually sets the questions, the order and the length.", codex:"writing-proposals"},
    {id:"unsolicited-proposal", term:"Unsolicited proposal", def:"A proposal sent without being asked. The writer must first show that the problem is worth the reader’s time.", codex:"writing-proposals"},
    {id:"meeting-minutes", term:"Minutes (of a meeting)", def:"The official record of a meeting of a club, board or committee, usually with who attended, the motions, the votes and the decisions. They are often approved at the next meeting.", codex:"writing-meeting-notes"},
    {id:"open-item", term:"Open item", def:"A question that a meeting raised but didn’t settle, recorded in the notes with when it will come back.", codex:"writing-meeting-notes"}
  ],
  bank:[
    {id:"w1u9-q01", lesson:"w1u9-l1", level:1, q:"What is a summary?", options:[
      {t:"A text’s main points, in your own words, much shorter, with credit", ok:true, why:"It is shorter, with the main ideas only, in your own words, and with the source named."},
      {t:"A copy of the first paragraph of a text, which usually holds the main point", why:"The first paragraph may not hold the point, and copying is not summarizing."},
      {t:"Your opinion of a text", why:"That is a review or a response. A summary reports what the source says."},
      {t:"One passage restated in your own words at about the same length", why:"That is a paraphrase."}]},
    {id:"w1u9-q02", lesson:"w1u9-l1", level:2, q:"Source: “The city pool will reopen on July 1 after repairs, with longer evening hours.” Which one-sentence summary gives the point?", options:[
      {t:"This notice is about the city pool.", why:"It gives only the topic."},
      {t:"The city pool has been repaired.", why:"Background: it leaves out when it reopens and what changes."},
      {t:"The city pool reopens on July 1, with longer evening hours.", ok:true, why:"It says what happens, when, and what is new."},
      {t:"Pools need repairs from time to time.", why:"A general statement, not the point of this notice."}]},
    {id:"w1u9-q03", lesson:"w1u9-l1", level:2, q:"Source: “The new road layout could reduce accidents at the intersection.” Which summary keeps the meaning?", options:[
      {t:"The new layout will end all accidents at the busy intersection.", why:"“Could reduce” became “will end”: much stronger."},
      {t:"The new layout could reduce accidents at the intersection.", ok:true, why:"The hedge “could” is kept."},
      {t:"The new layout reduces accidents.", why:"The hedge is gone."},
      {t:"The new layout is dangerous.", why:"This reverses the meaning."}]},
    {id:"w1u9-q04", lesson:"w1u9-l1", level:3, q:"Nia shares an article about a debate on school uniforms. Her summary gives the three arguments for uniforms and none of the three against, which the article gives equal space. Which check does it fail?", options:[
      {t:"The numbers", why:"No numbers are wrong here."},
      {t:"Whose view it is, because she didn’t name the article’s author", why:"Naming the author is good practice, but the problem here is what was left out."},
      {t:"The hedges", why:"Nothing suggests a hedge was dropped."},
      {t:"The balance: she cherry-picked one side", ok:true, why:"The source gives both sides equally; the summary gives one."}]},
    {id:"w1u9-q05", lesson:"w1u9-l1", level:2, q:"Source: “Long commutes leave many workers with little time for exercise.” Which version is patchwriting?", options:[
      {t:"Lengthy commutes leave numerous workers with little time for exercise.", ok:true, why:"The source’s structure is kept, with a few words swapped."},
      {t:"Workers who travel far to their jobs often can’t find time to exercise, the study says.", why:"It uses new words and a new structure, with credit."},
      {t:"The study links long trips to work with less exercise.", why:"It is a short summary in new words."},
      {t:"The study says long commutes leave “little time for exercise.”", why:"The copied words are quoted, with credit."}]},
    {id:"w1u9-q06", lesson:"w1u9-l1", level:1, q:"What does a signal phrase such as “According to the council…” do in a summary?", options:[
      {t:"It makes the summary longer", why:"Length is not its job."},
      {t:"It shows that you agree with the council", why:"It reports the claim; it doesn’t agree with it."},
      {t:"It replaces the need for your own words", why:"You still write in your own words."},
      {t:"It shows whose view or claim this is", ok:true, why:"Readers can tell the source’s claims from facts and from your views."}]},
    {id:"w1u9-q07", lesson:"w1u9-l1", level:3, q:"An article spends half its length on the risks of a new medicine. Bo’s 80-word summary mentions them in three words: “some side effects.” What should Bo do?", options:[
      {t:"Nothing: summaries can leave out anything", why:"A summary can drop details, but not half of the source’s point."},
      {t:"Cut the benefits too, so both are short", why:"That loses the point instead of keeping the balance."},
      {t:"Give the risks about as much space as the article does", ok:true, why:"Keeping the proportion keeps the summary fair."},
      {t:"Add his own opinion about whether the medicine is worth taking", why:"An opinion doesn’t fix the balance."}]},
    {id:"w1u9-q08", lesson:"w1u9-l2", level:1, q:"How is an executive summary different from an introduction?", options:[
      {t:"It is always longer", why:"It is usually short."},
      {t:"It gives the findings and the recommendation", ok:true, why:"An introduction sets up the report; the summary gives its results."},
      {t:"It comes at the end", why:"It comes at the start."},
      {t:"It never includes numbers, only general statements", why:"It includes the numbers that matter."}]},
    {id:"w1u9-q09", lesson:"w1u9-l2", level:2, q:"Which sentence is from a descriptive summary?", options:[
      {t:"Section 2 examines staff opinions of the new schedule.", ok:true, why:"It says what a section covers, not what it found."},
      {t:"Most staff prefer the new schedule to the old one, by a wide margin.", why:"It gives a finding, so it is informative."},
      {t:"We recommend keeping it.", why:"It gives a recommendation, so it is informative."},
      {t:"It costs $200 less a month.", why:"It gives a result, so it is informative."}]},
    {id:"w1u9-q10", lesson:"w1u9-l2", level:2, q:"What usually comes first in an executive summary?", options:[
      {t:"How the data was collected", why:"Method gets one line at most, and not first."},
      {t:"The history of the project, starting from when the idea was first discussed by the team", why:"Background is the least needed part."},
      {t:"The recommendation and what the reader must decide", ok:true, why:"Busy readers need the decision first."},
      {t:"A list of the report’s sections", why:"That is descriptive, and not what the reader needs first."}]},
    {id:"w1u9-q11", lesson:"w1u9-l2", level:3, q:"Abebe’s executive summary ends: “Our recommendations are given in section 5.” His manager reads only the summary. What should he change?", options:[
      {t:"Nothing: the manager can open section 5", why:"The summary is meant to work for a reader who doesn’t."},
      {t:"Add more background to the summary, so the manager understands the history", why:"Background doesn’t give the recommendation."},
      {t:"State the recommendations in the summary, near the start", ok:true, why:"The summary must give the recommendation itself, not point to it."},
      {t:"Move section 5 to the appendix", why:"That hides the recommendations further."}]},
    {id:"w1u9-q12", lesson:"w1u9-l2", level:1, q:"When is the executive summary usually written?", options:[
      {t:"First, before any research", why:"You don’t know the findings yet."},
      {t:"In the middle of the project", why:"The findings may still change."},
      {t:"Right after the introduction, as a plan of the report", why:"A plan says what the report will cover. The summary gives findings, which you only have at the end."},
      {t:"Last, when the findings are clear", ok:true, why:"You can only summarize results you have."}]},
    {id:"w1u9-q13", lesson:"w1u9-l2", level:2, q:"Mariam starts a long work email with the label “TL;DR.” Some readers don’t know the abbreviation. What is the best advice?", options:[
      {t:"Use “Summary:” instead, which every reader understands", ok:true, why:"“Summary:” works in every setting; TL;DR can confuse or sound too casual."},
      {t:"Remove the summary line completely", why:"The summary line helps; only the label is the problem."},
      {t:"Keep TL;DR, and explain what it means in a footnote at the end", why:"Extra work for the reader, when a plain word does the job."},
      {t:"Put the summary at the end", why:"A summary helps most at the top."}]},
    {id:"w1u9-q14", lesson:"w1u9-l2", level:3, q:"A report finds that a new app saved time for drivers but caused more errors in deliveries. The executive summary mentions only the time saved. What is wrong?", options:[
      {t:"The summary is too short", why:"Shortness is fine; the missing finding is the problem."},
      {t:"It should not mention the time saved", why:"That is a real finding and belongs in it."},
      {t:"It leaves out bad news, so readers may decide on half the facts", ok:true, why:"An executive summary must keep the balance of the report."},
      {t:"It uses too few numbers, so readers can’t see how much time was saved", why:"Numbers help, but the missing finding is the main problem."}]},
    {id:"w1u9-q15", lesson:"w1u9-l3", level:1, q:"Which is NOT one of the usual parts of a progress report?", options:[
      {t:"Status: on track, at risk or late", why:"This is usually the first line."},
      {t:"What is done, and what is next", why:"These are core parts."},
      {t:"Problems, and the help needed", why:"This is often the most useful part."},
      {t:"A day-by-day diary of the writer’s work", ok:true, why:"Readers need results and status, not a diary."}]},
    {id:"w1u9-q16", lesson:"w1u9-l3", level:2, q:"“This suggests that the new store layout confused some customers.” What kind of statement is this?", options:[
      {t:"A finding", why:"It isn’t a checked fact; “suggests” marks it as a reading of the facts."},
      {t:"An interpretation", ok:true, why:"It explains the facts, and it is hedged."},
      {t:"A recommendation", why:"It doesn’t say what should happen."},
      {t:"A summary line", why:"It is one statement inside a report, not a summary of it."}]},
    {id:"w1u9-q17", lesson:"w1u9-l3", level:2, q:"Which first line suits a progress report on a project that is on schedule?", options:[
      {t:"Status: on track for the June 30 opening.", ok:true, why:"It gives the status and the date in one line."},
      {t:"Everything is going really, really well, and we are all very happy with how the project is going.", why:"It gives feelings, but no status and no date."},
      {t:"I have done a lot this month.", why:"It is about effort, not status."},
      {t:"As you know, the project began in January.", why:"It gives background the reader already has."}]},
    {id:"w1u9-q18", lesson:"w1u9-l3", level:3, q:"An incident report says: “The lazy cleaner left the floor wet, and a customer fell.” What is the best rewrite?", options:[
      {t:"A customer fell. The cleaner should be more careful.", why:"It still blames, and it gives no facts about when or why."},
      {t:"At 10:20 a.m., a customer slipped on the wet floor by aisle 3. No warning sign was out.", ok:true, why:"Time, place, what happened and a fixable cause, without blame."},
      {t:"Someone fell, which was unfortunate.", why:"It is vague. It gives no time, no place and no cause."},
      {t:"The cleaner is to blame for the accident, because keeping the floor dry is the cleaner’s job.", why:"It blames the cleaner and gives no time, place or fixable cause."}]},
    {id:"w1u9-q19", lesson:"w1u9-l3", level:1, q:"What is the main purpose of an incident report?", options:[
      {t:"To find someone to punish", why:"Blame tends to make people hide mistakes."},
      {t:"To show that the writer and their team were not involved in what happened", why:"That is not the report’s job."},
      {t:"To tell the story of the day, in the order things happened", why:"Events in order are not the goal. The report gives the facts so a repeat can be prevented."},
      {t:"To record what happened so it can be prevented next time", ok:true, why:"Facts and fixable causes help prevent a repeat."}]},
    {id:"w1u9-q20", lesson:"w1u9-l3", level:2, q:"When does a small table help most in a short report?", options:[
      {t:"When there is one number", why:"One number fits in a sentence."},
      {t:"When several items are compared on the same points", ok:true, why:"A table lets readers compare across rows and columns."},
      {t:"When the report has no numbers", why:"A table needs data to organize."},
      {t:"When the main point is a single recommendation", why:"One recommendation fits in a sentence."}]},
    {id:"w1u9-q21", lesson:"w1u9-l3", level:3, q:"Ebru’s report on a two-day course tells what happened on day 1, then on day 2. Her manager wants to know whether the team should take the course. What should Ebru change?", options:[
      {t:"Add more detail about each session, so the manager can see everything that happened", why:"More story makes the point harder to find."},
      {t:"Start with what she learned that matters to the team, and her recommendation", ok:true, why:"The point and the next step come first. The story comes after, if at all."},
      {t:"Put day 2 before day 1", why:"Any order of events still hides the point."},
      {t:"Remove her recommendation", why:"The recommendation is what the manager needs."}]},
    {id:"w1u9-q22", lesson:"w1u9-l4", level:1, q:"What makes a piece of writing a proposal?", options:[
      {t:"It is long and formal", why:"A proposal can be a short email."},
      {t:"It reports what happened last month, with numbers and a table", why:"That is a report: it doesn’t ask for a decision."},
      {t:"It has a title page", why:"Format doesn’t make it a proposal."},
      {t:"It asks the reader to approve, fund or do something", ok:true, why:"The reader must be able to say yes or no."}]},
    {id:"w1u9-q23", lesson:"w1u9-l4", level:2, q:"A city publishes a call: “Community groups may apply for up to $5,000 for summer activities.” Hiroshi applies. What kind of proposal is his?", options:[
      {t:"Solicited", ok:true, why:"The city asked for proposals and sets the rules."},
      {t:"Unsolicited", why:"He was invited by the call."},
      {t:"Descriptive", why:"That word describes a kind of summary."},
      {t:"A progress report", why:"He is asking for money, not reporting progress."}]},
    {id:"w1u9-q24", lesson:"w1u9-l4", level:2, q:"Which is the strongest evidence for a proposal to add a second evening class?", options:[
      {t:"The class is very popular, everyone who takes it says they love it, and many more people want to join.", why:"General claims with nothing counted: “everyone” and “many more” can’t be checked."},
      {t:"Other schools have more classes.", why:"It says nothing about this class."},
      {t:"I think it would be a good idea.", why:"An opinion, not evidence the committee can weigh."},
      {t:"For three terms, the class filled within two days, with 15 to 22 people on the waiting list.", ok:true, why:"It is specific, counted and repeated over time."}]},
    {id:"w1u9-q25", lesson:"w1u9-l4", level:3, q:"A foundation’s form asks for “Need,” “Plan,” “Budget” and “Evaluation,” with 300 words for each. Zara wants to write one 1,200-word essay instead. What should she do?", options:[
      {t:"Write the essay, since the total length is the same", why:"Reviewers may not find each answer where they score it."},
      {t:"Write 2,000 words to show how serious she is", why:"Over the limit, and many funders don’t read long applications."},
      {t:"Answer each heading in order, within its limit", ok:true, why:"A solicited proposal follows the rules of the person who asked."},
      {t:"Skip “Evaluation,” since it is hard to predict", why:"An unanswered part often loses points."}]},
    {id:"w1u9-q26", lesson:"w1u9-l4", level:2, q:"Which cost section is most complete for a proposal to start a shared online calendar?", options:[
      {t:"$6 a month, plus about 3 hours to set up and 10 minutes a week to keep up to date.", ok:true, why:"It gives money and time, both one-time and ongoing."},
      {t:"It’s basically free.", why:"It is vague, and it leaves out the time."},
      {t:"$6 a month.", why:"It leaves out the time it takes."},
      {t:"The benefits are far greater than the costs, which are not worth listing here in detail.", why:"The reader should judge that, and needs the costs to do so."}]},
    {id:"w1u9-q27", lesson:"w1u9-l4", level:3, q:"Kalani proposes moving a weekly meeting online. The likely objection is “People won’t join.” Which answer belongs in the proposal?", options:[
      {t:"I’m sure everyone will join.", why:"It makes a promise without facts."},
      {t:"People who don’t join will have only themselves to blame.", why:"This argues with readers instead of answering."},
      {t:"In our two online trial meetings, 18 and 21 of 24 members joined.", ok:true, why:"It gives facts that answer the worry directly."},
      {t:"Leave it out, so nobody raises it.", why:"Readers think of it anyway."}]},
    {id:"w1u9-q28", lesson:"w1u9-l4", level:1, q:"Why should a proposal say what is included and what isn’t?", options:[
      {t:"So the project doesn’t grow through small extra requests later", ok:true, why:"Clear scope helps prevent scope creep."},
      {t:"To show the reader every detail of the work plan", why:"Scope is about limits: what the project will and won’t do."},
      {t:"Because funders need a list of every possible future idea for the project", why:"The opposite: scope keeps the proposal focused."},
      {t:"So the proposal looks more formal", why:"Form is not the reason. Clear scope keeps the project from growing."}]},
    {id:"w1u9-q29", lesson:"w1u9-l5", level:1, q:"Meeting notes are best described as…", options:[
      {t:"a transcript of everything said", why:"Notes record results, not every word."},
      {t:"the agenda, copied", why:"The agenda says what was planned, not what was decided."},
      {t:"the note-taker’s opinions of the meeting", why:"Notes report what was done, neutrally."},
      {t:"a short summary of decisions and who will do what", ok:true, why:"Notes are a summary, not a transcript."}]},
    {id:"w1u9-q30", lesson:"w1u9-l5", level:2, q:"Which action item is complete?", options:[
      {t:"Look into the parking problem.", why:"No person, no clear end, no date."},
      {t:"Parking: Ola.", why:"It names a person, but no task and no date."},
      {t:"Ola: email the landlord about two visitor parking spaces, by April 4.", ok:true, why:"It names a person, a task with a verb, and a date."},
      {t:"Someone from the committee to sort out the visitor parking problem as soon as possible.", why:"No person, and “soon” is not a date."}]},
    {id:"w1u9-q31", lesson:"w1u9-l5", level:2, q:"Which verb is the most neutral for recording a member’s view in notes?", options:[
      {t:"insisted", why:"It suggests the person was stubborn."},
      {t:"admitted", why:"It suggests they were hiding something."},
      {t:"complained", why:"It judges the comment as negative."},
      {t:"suggested", ok:true, why:"Reports what they did without judging it."}]},
    {id:"w1u9-q32", lesson:"w1u9-l5", level:3, q:"At a club meeting, members disagreed about raising the fee. After discussion, they voted 11 to 4 for the raise. How should the notes record this?", options:[
      {t:"The fee will rise.", why:"It is true, but it hides that there was a vote and how it went."},
      {t:"Decided by vote (11 to 4): the fee will rise. Some members were concerned about cost.", ok:true, why:"The decision, how it was settled and the concern, briefly and neutrally."},
      {t:"Everyone agreed to raise the fee.", why:"It isn’t true: four members voted against."},
      {t:"A long and difficult argument happened, and in the end the fee is going up, unfortunately.", why:"It uses loaded words and gives the note-taker’s view."}]},
    {id:"w1u9-q33", lesson:"w1u9-l5", level:1, q:"What is an open item in meeting notes?", options:[
      {t:"A question raised but not settled, with when it comes back", ok:true, why:"Recording it keeps it from being lost."},
      {t:"A decision that everyone agreed on", why:"That goes under decisions."},
      {t:"A task for one named person, with a clear verb and a date to finish it", why:"That is an action item."},
      {t:"The time the meeting opened", why:"That goes in the header."}]},
    {id:"w1u9-q34", lesson:"w1u9-l5", level:2, q:"An AI note-taker produced a summary of your team call. What should you do before sending it?", options:[
      {t:"Send it at once, because AI summaries are complete", why:"They can miss decisions or state things nobody said."},
      {t:"Delete the action items, since the tool may have invented them", why:"Check them instead; most may be right."},
      {t:"Add your own opinions so it sounds more human", why:"Notes should be neutral."},
      {t:"Read it, check it against what was decided, and correct it", ok:true, why:"A person should check the summary before it goes out."}]},
    {id:"w1u9-q35", lesson:"w1u9-l5", level:3, q:"The meeting agreed that Femi will update the volunteer list, but no one set a date. What should the notes say?", options:[
      {t:"Femi: update the volunteer list, by [date]. Then ask Femi for a date.", ok:true, why:"It shows what is missing instead of inventing it."},
      {t:"Femi: update the volunteer list, by Friday, since that is the usual deadline.", why:"Friday was never agreed: an invented date."},
      {t:"Leave the task out, because it has no date", why:"The task would be lost."},
      {t:"Someone: volunteer list.", why:"Less complete than what the meeting decided."}]}
  ]
});

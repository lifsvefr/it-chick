/* Social Science Primers · Political Science Unit 3 (e2u19, display Unit 15) · Elections, parties and public opinion (written Dec 2026: 12 lessons, one idea each) */
ICA.addUnit({
  id:"e2u19", track:"e2", n:15, title:"Elections, parties and public opinion", icon:"🗳️",
  blurb:"Twelve lessons on how people take part in politics. Start with what makes an election free and fair and how the right to vote spread around the world. Then see how electoral systems turn votes into seats, with step-by-step seat counts, and how boundary drawing changes results. Look at why people vote or stay home, how parties and party systems work, and how interest groups, lobbyists and social movements try to shape decisions. Finish with polls, media framing and political polarization: how each is measured, and what researchers still debate.",
  goals:[
    "Explain what makes an election free and fair, and describe how the right to vote spread in several regions, with dates",
    "Compare first past the post, two-round, preferential, proportional and mixed electoral systems. Calculate seats with the D’Hondt method and explain district magnitude, thresholds and Duverger’s law",
    "Explain gerrymandering and malapportionment, and why people vote or don’t, using the main theories of turnout",
    "Describe what parties do, the main kinds of party system, and how interest groups, lobbying and social movements try to influence decisions",
    "Read an opinion poll critically. Explain framing and agenda-setting, and describe how polarization is measured and what its causes might be"
  ],
  read:[
    {book:"ospol", where:"Chapter 8 “Interest Groups, Political Parties, and Elections” (Sections 8.1–8.6)", note:"The main companion. Read each section after the matching lesson. The examples are mostly from the United States; this unit adds cases from other regions."},
    {book:"ospol", where:"Chapter 5 “Political Participation and Public Opinion” (Sections 5.1–5.6)", note:"For turnout, participation beyond voting, and how public opinion is measured."},
    {book:"ospol", where:"Chapter 12 “The Media” (Sections 12.1–12.5)", note:"For media, elections and social media, after Lessons 11 and 12."}
  ],
  lessons:[
  /* ===================== LESSON 1 · Free and fair elections ===================== */
  {id:"e2u19-l1", title:"What elections do, and what makes them free and fair", minutes:70,
   hook:{q:"Country X holds an election every five years. Several parties are on the ballot. The ruling party has won every election for thirty years, each time with about 90% of the vote. Is Country X a democracy?", options:["Yes: it holds regular elections with several parties","No: one party winning so often proves the elections are fake","We can’t tell yet: it depends on how the elections are run","Yes: 90% shows the people support their government"], answer:2, reveal:"**We can’t tell yet.** Regular elections and several parties are not enough. We need to know whether opposition parties can campaign freely, whether the media can report, whether the vote is secret and whether the count is honest. A party can also win often because voters really like it. This lesson gives you a checklist for judging an election."},
   goals:[
     "Name four jobs that elections do in a political system",
     "Explain why holding elections is not the same as being a democracy",
     "Use a checklist of conditions to judge whether an election is free and fair, before, during and after voting day",
     "Describe who runs elections and who observes them"
   ],
   learn:[
    {h:"What an election is for", body:[
      {lead:"Imagine a club of 200 people that must choose a leader for next year."},
      "They could let the oldest member decide. They could draw a name from a hat. Or they could ask every member to choose, count the choices, and give the job to the winner. The third way is an **[[election]]**. In an election, people choose someone for a public position, or decide a question. They cast votes, and the votes are counted under agreed rules.",
      "This unit is about how people take part in politics: elections, parties, interest groups, movements, polls and the media. It follows Unit 13 (what politics is) and Unit 14 (states, constitutions and systems of government) of the Social Science Primers. Elections come first, because in most countries they are the main link between ordinary people and the people who govern.",
      "Political scientists say elections do at least four jobs:",
      {list:[
        "**Choosing representatives.** Voters pick the people who will make laws or lead the government.",
        "**Accountability.** Voters can remove leaders they think have done badly. Leaders know this, so they have a reason to listen.",
        "**[[legitimacy|Legitimacy]].** Winners can say they have the right to govern because people chose them. Losers can accept defeat because the rules were fair.",
        "**A peaceful change of power.** Power can pass from one group to another without violence."
      ]},
      {key:"An election is a set of rules for turning many people’s choices into one decision. It only does its jobs if people trust the rules."},
      {h:"Your turn 1"},
      "In your notes, write the four jobs. Next to each, write one thing that would stop an election from doing that job. For example, what would stop it from giving the winner legitimacy? The answer is at the start of the next part."
    ]},
    {h:"Elections are not the same as democracy", body:[
      "**Answer to Your turn 1.** Many answers are possible. Choosing representatives fails if popular candidates are banned. Accountability fails if leaders can’t be voted out. Legitimacy fails if people believe the count was false. A peaceful change of power fails if the losers refuse to leave. Each job depends on how the election is run.",
      "Almost every country in the world now holds elections of some kind. But elections happen in very different systems. Some political scientists use a narrow (**minimalist**) definition. Joseph Schumpeter wrote in 1942 that in a [[democracy]], leaders win power by competing for people’s votes. Adam Przeworski, writing in 1991, put it even more simply: democracy is a system in which parties lose elections.",
      "Other scholars want a wider definition. For them, a democracy also needs free speech, a free press, the rule of law and protection for minorities between elections. Unit 14 explains these debates and how indices try to measure democracy.",
      "Both groups agree on one thing: an election only counts as democratic if the people in power can really lose it. Many governments hold elections that they can’t lose. Political scientists call such systems [[electoral-autocracy|electoral autocracies]] or [[competitive-authoritarianism|competitive authoritarian]] regimes. In them, opposition parties exist and voting happens, but the playing field is tilted. Opponents may be jailed, media may be controlled, or the count may be changed.",
      {tip:"When you read “the country held elections”, ask a second question: could the government have lost?"}
    ]},
    {h:"A checklist for free and fair elections", body:[
      "International law gives a starting point. Article 21 of the Universal Declaration of Human Rights (1948) says the will of the people “shall be expressed in periodic and genuine elections”. These elections use “universal and equal suffrage”. They are held by “secret vote or by equivalent free voting procedures”. A treaty, the International Covenant on Civil and Political Rights (1966), says the same in Article 25. It gives every citizen the right to vote and to be elected in such elections.",
      "Election experts turn these words into a checklist. A **[[free-and-fair-election|free and fair election]]** is one where people can take part and choose without fear, and where the rules treat every voter and candidate equally. They look at the whole **electoral cycle**, from long before voting day to long after it.",
      {fig:'<svg viewBox="0 0 340 368"><defs><marker id="e2u19l1m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="10" y="8" width="320" height="104" rx="12" stroke-width="2"/><text x="24" y="32">1. Before voting day</text><text class="s" x="24" y="52">Fair rules and boundaries</text><text class="s" x="24" y="70">Accurate list of voters</text><text class="s" x="24" y="88">Candidates free to run and campaign</text><text class="s" x="24" y="104">Media free to report</text><path class="d-ink" d="M170 114V132" stroke-width="2" marker-end="url(#e2u19l1m)"/><rect class="d-lup" x="10" y="136" width="320" height="104" rx="12" stroke-width="2"/><text x="24" y="160">2. On voting day</text><text class="s" x="24" y="180">Every eligible person can vote</text><text class="s" x="24" y="198">Secret ballot, no pressure</text><text class="s" x="24" y="216">One person, one vote</text><text class="s" x="24" y="232">Observers can watch</text><path class="d-ink" d="M170 242V260" stroke-width="2" marker-end="url(#e2u19l1m)"/><rect class="d-gold" x="10" y="264" width="320" height="96" rx="12" stroke-width="2"/><text x="24" y="288">3. After voting day</text><text class="s" x="24" y="308">Honest, open count</text><text class="s" x="24" y="326">Complaints heard by a fair body</text><text class="s" x="24" y="344">Winners take office, losers accept</text></svg>', alt:"Three boxes in a column, joined by arrows. Before voting day: fair rules and boundaries, an accurate list of voters, candidates free to run and campaign, media free to report. On voting day: every eligible person can vote, secret ballot with no pressure, one person one vote, observers can watch. After voting day: an honest open count, complaints heard by a fair body, winners take office and losers accept.", cap:"An election can fail at any stage. Observers look at all three stages."},
      "Here are the main conditions, in plain words:",
      {table:[["Condition","What it means"],["Universal suffrage","Almost all adult citizens can vote. Lesson 2 tells this history."],["Equal vote","Each vote counts about the same. Lesson 5 shows how boundaries can break this."],["Secret ballot","Nobody can see how you voted, so nobody can punish or pay you for it."],["Real choice","Opponents can run, form parties and campaign."],["Free information","Media and citizens can report and criticize."],["Honest count","Votes are counted accurately, in the open, and the results are published."],["Fair complaints","A neutral body or court settles disputes."]]},
      {ex:"Norland (an invented country) holds an election. The voter list leaves out about 1 in 10 adults in the north, where the opposition is strong. The main opposition leader is in prison on a charge that independent lawyers call weak. Voting day is calm, the ballot is secret and observers watch the count, which matches the results.\n\nStep 1: Before voting day. Two serious problems: a skewed voter list and a candidate kept out of the race.\nStep 2: Voting day. No major problems reported.\nStep 3: After voting day. The count looks honest.\n\nVerdict: the election was **not fully free and fair**, even though voting day went well. The problems happened earlier. A common mistake is to judge only by a peaceful voting day.", label:"Worked example: judging an election in stages"},
      {h:"Your turn 2"},
      "Read about Southland (also invented). In your notes, sort each fact into **before**, **during** or **after** voting day. Then say whether it is a problem. (1) Government workers were told to photograph their ballots and show their bosses. (2) All parties got equal free time on public television. (3) The election commission published results polling station by polling station. (4) A court refused to hear any complaints. The answers are at the start of the next part."
    ]},
    {h:"Who runs elections, and who watches", body:[
      "**Answers to Your turn 2.** (1) During voting day, and a serious problem: photographing ballots breaks the secret ballot and allows pressure. (2) Before, and a good sign: equal airtime helps fair competition. (3) After, and a good sign: station-by-station results let anyone check the count. (4) After, and a problem: if nobody hears complaints, mistakes and cheating can’t be fixed.",
      "Every country needs an organization to run elections. International IDEA is a group of governments that studies elections. It calls this organization an **electoral management body**. It describes three main models:",
      {list:[
        "**Independent:** a commission that is separate from the government. India’s Election Commission is an example. Article 324 of India’s constitution set it up.",
        "**Governmental:** a government ministry, such as an interior ministry, runs elections. This works where people trust civil servants to stay neutral.",
        "**Mixed:** an independent body sets the rules and checks the work, and a ministry does the practical tasks."
      ]},
      "No model guarantees a fair election. What matters most is whether the body acts neutrally in practice, and whether parties and voters trust it.",
      "**Election observers** watch and report. **Domestic observers** are citizens’ groups inside the country. **International observers** come from abroad. Examples are missions from the African Union, the European Union, the Organization of American States and the OSCE (a European security organization). Many of them follow the *Declaration of Principles for International Election Observation*, launched at the United Nations in 2005. Observers don’t decide who won. They describe what they saw and whether it met international standards.",
      "The secret ballot is younger than many people think. For centuries, people often voted out loud or by a show of hands, so landlords and employers could see their choices. In 1856, the colonies of Victoria and South Australia introduced printed ballot papers marked in private. Other countries copied the idea, which is why it was once called the “Australian ballot”.",
      {h:"Your turn 3"},
      "Read this invented news report. In 3 sentences, say (1) which conditions on the checklist it shows, (2) whether each one is met, and (3) one more piece of information you would want before judging the election.",
      {ex:"“Voting in Eastmark was peaceful, and turnout was high. Observers were allowed into all polling stations. However, two days before the vote, the government closed the country’s largest independent TV station, saying it had broken broadcasting rules.”", label:"Your turn 3: a news report"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The report shows three conditions: voting without violence, access for observers, and free information. The first two seem to be met. Closing the biggest independent TV station just before the vote is a serious warning sign for free information, even if the stated reason is true. Before judging, I would want to know whether opposition candidates could run and campaign, and whether the count was published in detail.",
      {h:"What the rest of this unit covers"},
      "Lesson 2 tells how the right to vote spread. Lessons 3 to 5 show how electoral systems and boundaries turn votes into seats. Lesson 6 asks why people vote or stay home. Lessons 7 to 9 look at parties, interest groups and social movements. Lessons 10 to 12 cover polls, media and polarization."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["If a country holds elections, it is a democracy.","Many autocracies hold elections they cannot lose. The question is whether those in power could lose."],["A peaceful voting day means a fair election.","Many problems happen before voting day, such as banned candidates. Others happen after, such as a hidden count."],["Observers decide who really won.","Observers report on the process. Courts and election bodies decide disputes."],["A party that wins many times in a row must be cheating.","It might be, or voters might really prefer it. Look at the conditions of competition, not only the results."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["election","free-and-fair-election","secret-ballot","legitimacy","electoral-autocracy","competitive-authoritarianism","democracy"]}
    ]}
   ],
   try:[
    {id:"e2u19-l1-x1", after:0, type:"mcq", q:"After an election, the defeated government hands power to the opposition without any violence. Which job of elections does this show most clearly?", options:[
      {t:"A peaceful change of power", ok:true, why:"Right. Power passed from one group to another through votes, not force."},
      {t:"Choosing representatives", why:"Voters did choose representatives, but the question asks about the handover from one group to another."},
      {t:"Protecting the secret ballot", why:"The secret ballot is a condition for a fair election, not a job that elections do."},
      {t:"Measuring public opinion between elections", why:"Polls do that. Elections happen only every few years."}
    ]},
    {id:"e2u19-l1-x2", after:1, type:"mcq", q:"Which statement fits the minimalist definition of democracy (Schumpeter, Przeworski)?", options:[
      {t:"A country is democratic if leaders win power in competitive elections that they could lose.", ok:true, why:"Right. Minimalists focus on real competition for votes, and on the possibility that the people in power lose."},
      {t:"A country is democratic only if it also protects every social right, such as health care and housing.", why:"That is a much wider definition. Minimalists set the bar at competitive elections."},
      {t:"Any country that holds elections is democratic.", why:"Even minimalists require real competition. Elections that the government can’t lose don’t count."},
      {t:"Democracy means that the largest party always governs alone.", why:"The narrow definition says nothing about one party ruling alone. Many democracies have coalitions."}
    ]},
    {id:"e2u19-l1-x3", after:2, type:"sort", q:"When does each problem happen in the electoral cycle?", buckets:["Before voting day","On voting day","After voting day"], items:[
      {t:"A popular candidate is banned from running", b:0, why:"Candidate registration happens before voting. Banning a candidate removes real choice."},
      {t:"Only government parties get airtime on state TV", b:0, why:"The campaign happens before voting day. Unequal media access tilts the field."},
      {t:"Party agents stand next to the voting booth", b:1, why:"This happens during voting. It breaks the secret ballot and can frighten voters."},
      {t:"Some people are turned away because their names are missing", b:1, why:"It shows up on voting day, though the cause (a bad voter list) started earlier."},
      {t:"Results are announced with no breakdown by polling station", b:2, why:"Without detailed results, nobody can check the count."},
      {t:"Complaints about the count are never heard", b:2, why:"Dispute resolution happens after voting. Without it, errors can’t be fixed."}
    ]},
    {id:"e2u19-l1-x4", after:3, type:"match", q:"Match each term with its example.", pairs:[
      ["Independent electoral management body","A commission set up by the constitution and separate from the government","An independent body is separate from the government. India’s Election Commission is one example."],
      ["Governmental model","The interior ministry organizes polling stations and counts votes","In this model a ministry runs elections, which works where civil servants are trusted to be neutral."],
      ["Domestic observers","A citizens’ group trains volunteers to watch polling stations","Domestic observers are groups from inside the country."],
      ["International observers","A regional organization sends a mission and publishes a report","These missions come from abroad. They compare the election with standards that most countries accept."]
    ]},
    {id:"e2u19-l1-x5", after:3, type:"spot", q:"Tap the parts of this report that show a **problem** for a free and fair election.", ask:"a problem", parts:[
      "Riverland’s election: ",
      {t:"all registered parties appeared on the ballot.", flag:false, why:"This supports real choice. It is fine."},
      " ",
      {t:"Voters in two provinces were told that their village would lose its school if it voted for the opposition.", flag:true, why:"This is pressure on voters. It makes the choice unfree, even if the ballot was secret."},
      " ",
      {t:"Ballots were counted in front of party agents and observers.", flag:false, why:"An open count is a good sign."},
      " ",
      {t:"The election commission’s chair is also the ruling party’s treasurer.", flag:true, why:"The body running the election is not neutral. This harms trust in the whole process."},
      " ",
      {t:"Results for each polling station were posted online.", flag:false, why:"Detailed results let anyone check the count. That is good practice."}
    ]},
    {id:"e2u19-l1-x6", after:4, type:"explain", q:"Explain to a friend why the secret ballot matters for a free election.", size:"2–3 sentences", prompt:"If other people can see how you vote…", model:"If other people can see how you vote, they can punish you for the “wrong” choice or pay you for the “right” one. Employers, landlords, officials or even family could put pressure on you. A secret ballot protects voters from this, so the result shows what people really want. That is why it spread around the world after 1856, and why international law requires it.", points:["Says that open voting allows pressure, punishment or vote buying","Names who might apply pressure (employers, officials, family…)","Links secrecy to results that show what people really want"]}
   ],
   apply:{intro:"Look at real elections as an observer would. Keep your notes private: none of these tasks asks what you think of any party or candidate.", tasks:[
     {t:"Read an observation report", how:["Search for the final report of an election observation mission for any country and any recent year. Missions from the African Union, the European Union, the OAS and the OSCE publish them online.","Read the summary or the list of key findings.","Sort what the report says into before, during and after voting day, as in this lesson."], write:"Country and year… Mission… Before voting day… On voting day… After voting day… The report’s overall judgment…"},
     {t:"Who runs elections where you live?", how:["Find the official name of the body that runs national elections in a country you know.","Find out whether it is independent, governmental or mixed. Its own website or International IDEA’s page on electoral management design can help.","Note one thing it publishes that lets citizens check its work (results by polling station, a voter list, reports)."], write:"Country… Name of the body… Model (independent, governmental or mixed)… What it publishes…"}
   ], proof:"Notes on one observer report, sorted into before, during and after voting day. Also the name and model of one country’s election body."},
   read:[{book:"ospol", where:"Chapter 8, Section 8.5 “What Are Elections and Who Participates?”", note:"Read it after this lesson. It explains why elections matter for representative democracy and the problems they can have, with US examples."}]
  },
  /* ===================== LESSON 2 · Suffrage ===================== */
  {id:"e2u19-l2", title:"Who gets to vote: how suffrage spread", minutes:70,
   hook:{q:"Which of these countries gave women the right to vote in national elections first?", options:["The United Kingdom","The United States","New Zealand","France"], answer:2, reveal:"**New Zealand, in 1893.** The United States followed in 1920, the United Kingdom in 1918 (with conditions, and on equal terms with men in 1928) and France in 1944. But even New Zealand’s “first” needs care: women there could vote from 1893 but could not stand for Parliament until 1919. This lesson tells how the right to vote spread, and why “first” depends on how you count."},
   goals:[
     "Define suffrage and universal suffrage",
     "Describe the main kinds of restriction on voting in history: property, sex, race, literacy and age",
     "Give dated examples of how voting rights spread in several regions",
     "Explain who still cannot vote in many countries today, and why these rules are debated"
   ],
   learn:[
    {h:"Who counts as “the people”?", body:[
      {lead:"Every election has to answer a question before anyone votes: who is allowed to vote?"},
      "**[[suffrage|Suffrage]]** is the right to vote in public elections. (The word comes from Latin. It has nothing to do with “suffering”.) Today most countries have **[[universal-suffrage|universal suffrage]]**. Almost every adult citizen can vote, whatever their sex, wealth, race, religion or education.",
      "For most of history this was not true. In ancient Athens, often called the first democracy, only free adult men born to citizen parents could vote. Women, enslaved people and foreigners could not. In the 1700s and 1800s, many new parliaments let only a small group vote.",
      "Rules usually shut people out in one of five ways:",
      {list:[
        "**Property or tax:** only people who owned land or paid a certain amount of tax.",
        "**Sex:** only men.",
        "**Race, ethnicity or religion:** only members of certain groups.",
        "**Literacy or education:** only people who could pass a reading test.",
        "**Age:** only people over a set age, often 21, later 18."
      ]},
      {key:"The history of suffrage is the history of who counts as part of “the people”. Each widening came after long arguments and campaigns."},
      {h:"Your turn 1"},
      "For each of the five kinds of rule, write in your notes one argument that people used **for** it in the past, and one argument **against** it. You don’t need to agree with any of them. The answer is at the start of the next part."
    ]},
    {h:"Votes for men without property", body:[
      "**Answer to Your turn 1 (some examples).** Property rules were defended with the claim that only owners had a “stake” in the country; critics said all people are affected by laws. Literacy tests were defended as a way to ensure informed votes; critics showed they were often used to exclude certain groups. Age limits are still defended because young children can’t judge politics; the debate today is about where to draw the line.",
      "In Europe and the Americas, the vote first widened among men. France introduced voting by all adult men in 1848. In the United Kingdom, Reform Acts in 1832, 1867 and 1884 slowly lowered the property rules, but many working men still could not vote until 1918. In Argentina, a 1912 law (the Sáenz Peña Law) made voting secret and compulsory for adult male citizens.",
      "Supporters of a wider vote argued that people who obey laws and pay taxes should help choose who makes them. Opponents feared that poor voters would elect governments that took property. Over time, the arguments for wider suffrage won in most places.",
      {ex:"In an invented country in 1880, 2,000,000 adults lived there, but only 400,000 men met the property rule.\n\nStep 1: Share of adults who could vote = 400,000 ÷ 2,000,000 = 0.2.\nStep 2: As a percentage, 0.2 × 100 = **20%**.\n\nSo 4 in 5 adults had no vote. A common mistake is to divide by the number of men only. That gives the share of **men** who could vote, not the share of **adults**.", label:"Worked example: what share of adults could vote?"}
    ]},
    {h:"Votes for women: a world timeline", body:[
      "Women won the vote country by country. For decades, campaigners wrote petitions, organized marches and argued in newspapers. The dates below come from the Inter-Parliamentary Union (IPU) chronology of women’s suffrage. They are dates for national elections.",
      {fig:'<svg viewBox="0 0 340 452"><path class="d-ink" d="M60 18V438" stroke-width="2"/><g><circle class="d-lup" cx="60" cy="30" r="6" stroke-width="2"/><text x="14" y="35">1893</text><text x="76" y="35">New Zealand (vote)</text></g><g><circle class="d-lup" cx="60" cy="66" r="6" stroke-width="2"/><text x="14" y="71">1906</text><text x="76" y="71">Finland (vote and stand)</text></g><g><circle class="d-lup" cx="60" cy="102" r="6" stroke-width="2"/><text x="14" y="107">1913</text><text x="76" y="107">Norway</text></g><g><circle class="d-lup" cx="60" cy="138" r="6" stroke-width="2"/><text x="14" y="143">1918</text><text x="76" y="143">United Kingdom (with</text><text class="s" x="76" y="159">conditions; equal in 1928)</text></g><g><circle class="d-lup" cx="60" cy="182" r="6" stroke-width="2"/><text x="14" y="187">1920</text><text x="76" y="187">United States</text></g><g><circle class="d-lup" cx="60" cy="218" r="6" stroke-width="2"/><text x="14" y="223">1929</text><text x="76" y="223">Ecuador (with conditions)</text></g><g><circle class="d-lup" cx="60" cy="254" r="6" stroke-width="2"/><text x="14" y="259">1931</text><text x="76" y="259">Sri Lanka</text></g><g><circle class="d-lup" cx="60" cy="290" r="6" stroke-width="2"/><text x="14" y="295">1944</text><text x="76" y="295">France</text></g><g><circle class="d-lup" cx="60" cy="326" r="6" stroke-width="2"/><text x="14" y="331">1945</text><text x="76" y="331">Japan, Senegal</text></g><g><circle class="d-lup" cx="60" cy="362" r="6" stroke-width="2"/><text x="14" y="367">1950</text><text x="76" y="367">India</text></g><g><circle class="d-lup" cx="60" cy="398" r="6" stroke-width="2"/><text x="14" y="403">1971</text><text x="76" y="403">Switzerland</text></g><g><circle class="d-lup" cx="60" cy="430" r="6" stroke-width="2"/><text x="14" y="435">2005</text><text x="76" y="435">Kuwait</text></g></svg>', alt:"A timeline of when women could vote in national elections. 1893: New Zealand (vote). 1906: Finland (vote and stand). 1913: Norway. 1918: the United Kingdom, with conditions. It became equal in 1928. 1920: the United States. 1929: Ecuador, with conditions. 1931: Sri Lanka. 1944: France. 1945: Japan and Senegal. 1950: India. 1971: Switzerland. 2005: Kuwait.", cap:"Selected dates from the IPU chronology. Many countries gave the vote with conditions first and removed them later."},
      "Notice three patterns. First, many countries gave women the vote **with conditions** at first. In the United Kingdom in 1918, women had to be over 30 and meet property rules, while men could vote at 21. Equal terms came in 1928. In Ecuador, conditions stayed until 1967.",
      "Second, the right to **vote** and the right to **stand for election** sometimes came at different times. New Zealand women could vote from 1893 but could not stand until 1919. Finland, in 1906, gave both at once.",
      "Third, many countries in Asia and Africa gave women the vote at the same time as men, often at or near independence. India’s constitution of 1950 gave the vote to all adults from the start.",
      {ex:"Which country was “first” to give women the vote?\n\nStep 1: Ask “first to do what?” To vote in national elections: New Zealand, 1893.\nStep 2: To vote **and** stand for parliament at once: Finland, 1906, the first in Europe.\nStep 3: Ask “which women?” Australia gave the vote to women in 1902, but Aboriginal people were excluded from federal voting rights until 1962.\n\nSo a claim of “first” is only useful when it says what was first and for whom. A common mistake is to repeat one “first” without these details.", label:"Worked example: reading a claim of “first”"},
      {h:"Your turn 2"},
      "Use the timeline. In your notes, answer: (1) How many years passed between New Zealand (1893) and Switzerland (1971)? (2) Name two countries where women got the vote with conditions first. The answers are at the start of the next part."
    ]},
    {h:"Race, empire and the vote", body:[
      "**Answers to Your turn 2.** (1) 1971 − 1893 = **78 years**. (2) The United Kingdom (1918, equal in 1928) and Ecuador (1929, conditions lifted in 1967). Australia (1902) also had restrictions.",
      "Many people were kept from voting because of race or because they lived under colonial rule. In the United States, the Fifteenth Amendment (1870) said the vote could not be denied because of race. Yet for about a century many Southern states used literacy tests, poll taxes (a fee to vote) and violence to stop Black citizens from voting. The Voting Rights Act of 1965 banned these practices.",
      "In South Africa under apartheid, the IPU chronology shows that white citizens had the vote long before others. Black South Africans could vote in a national election for the first time in 1994. In much of Africa, Asia, the Caribbean and the Pacific, people living under colonial rule had little or no vote in the government that ruled them. Universal suffrage usually came with independence.",
      "India is a striking case. In 1950, a large and mostly rural country, where many adults could not read, gave the vote to every adult at once. To help voters who could not read, ballots used party **symbols** as well as names. India’s ballots and voting machines still show party symbols today.",
      {tip:"When you read a date for “universal suffrage”, check whether it means a law on paper or the first election where everyone could really vote. The two can be decades apart."}
    ]},
    {h:"Who still can’t vote?", body:[
      "Even with universal suffrage, every country draws some lines. They are still debated:",
      {table:[["Group","Common rules (they vary by country)"],["Children and teenagers","Most countries set the voting age at 18. Brazil’s 1988 constitution lets 16- and 17-year-olds vote if they choose."],["Non-citizens","Usually can’t vote in national elections. Some countries let foreign residents vote in local elections; citizens of one European Union country can vote in local elections in another."],["People in prison","Some countries let all prisoners vote, some ban some prisoners, and some ban all."],["Citizens living abroad","Some countries let them vote from abroad; others require them to return home to vote."]]},
      "Each line involves a value choice. Should people who must obey laws help make them, even if they are not citizens? Should a person lose the vote as part of a punishment? Political scientists describe these debates; each country’s answer comes from its own laws and courts.",
      {h:"Your turn 3"},
      "Pick one of the groups in the table. In 3 sentences, write (1) the strongest argument for letting this group vote, (2) the strongest argument against, and (3) what evidence might help decide. Keep this private; the aim is to state both sides fairly."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model for voting at 16).** For: 16-year-olds can work and pay taxes in many countries, and voting early may build a habit of voting. Against: some argue that most 16-year-olds have less experience of the issues and are more easily influenced. Evidence that could help: studies of countries and regions that lowered the age, which compare how often young people vote later in life."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Democracy has always meant that all adults vote.","Universal suffrage is mostly a 20th-century achievement. Early democracies let only some men vote."],["Women in rich Western countries got the vote first everywhere.","New Zealand led in 1893. Ecuador was first in South America in 1929, and Sri Lanka gave all adults the vote in 1931. France waited until 1944 and Switzerland until 1971."],["Once a law gives the vote, everyone can use it.","Tests, fees, violence or missing paperwork kept many people from voting long after the law changed."],["The voting age has always been 18.","Many countries used 21 until the 1960s and 1970s, and a few now allow voting at 16."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["suffrage","universal-suffrage","election"]}
    ]}
   ],
   try:[
    {id:"e2u19-l2-x1", after:0, type:"sort", q:"What kind of rule is each historical voting restriction?", buckets:["Property or tax","Sex","Literacy","Age"], items:[
      {t:"Only men who own land worth a set amount can vote", b:0, why:"This links the vote to owning property."},
      {t:"Voters must pay a fee before they can vote", b:0, why:"A poll tax is a money rule, like a property rule."},
      {t:"Only men may vote", b:1, why:"This excludes women: a rule based on sex."},
      {t:"Voters must read a passage of the constitution aloud", b:2, why:"This is a literacy test, often used to exclude certain groups."},
      {t:"Voters must be at least 21 years old", b:3, why:"This is an age rule. Many countries later lowered it to 18."}
    ]},
    {id:"e2u19-l2-x2", after:1, type:"number", q:"In an invented country in 1900, there are 3,000,000 adults. A property rule means only 450,000 of them can vote. What percentage of adults can vote?", answer:15, tol:0.1, unit:"%", why:"Share = 450,000 ÷ 3,000,000 = 0.15. As a percentage: 0.15 × 100 = **15%**. So 85% of adults have no vote.", wrongs:[
      {v:85, tol:0.1, why:"85% is the share who **cannot** vote. The question asks for the share who can: 450,000 ÷ 3,000,000 = 15%."},
      {v:30, tol:0.1, why:"30% is the share of men, if about half of adults are men (450,000 ÷ 1,500,000). The question asks about all adults."},
      {v:0.15, tol:0.001, why:"0.15 is the share as a decimal. Multiply by 100 to give a percentage: 15%."}
    ], hint2:"Divide the voters by all adults, then multiply by 100."},
    {id:"e2u19-l2-x3", after:2, type:"order", q:"Put these countries in the order in which women got the vote in national elections (earliest first), using the IPU dates in this lesson.", items:[
      {t:"New Zealand", why:"1893: the first country where women could vote in national elections."},
      {t:"Finland", why:"1906: the first in Europe, and with the right to stand at the same time."},
      {t:"United States", why:"1920, through the Nineteenth Amendment."},
      {t:"France", why:"1944."},
      {t:"Switzerland", why:"1971, for federal elections."},
      {t:"Kuwait", why:"2005."}
    ]},
    {id:"e2u19-l2-x4", after:2, type:"mcq", q:"Someone says: “New Zealand was the first country where women had full political rights in 1893.” What is the most accurate correction?", options:[
      {t:"Women there could vote from 1893 but could not stand for Parliament until 1919.", ok:true, why:"Right. The right to vote and the right to stand came at different times."},
      {t:"New Zealand women did not get the vote until 1928.", why:"1928 is the year UK women got equal voting rights. New Zealand women voted from 1893."},
      {t:"Finland gave women the vote before New Zealand did.", why:"Finland came in 1906, after New Zealand. It was the first to give both rights at once."},
      {t:"There is nothing to correct: the claim about New Zealand is accurate as written.", why:"The claim says “full political rights”, but standing for Parliament came 26 years later."}
    ]},
    {id:"e2u19-l2-x5", after:3, type:"mcq", q:"Why did India’s ballots use party symbols when universal suffrage began in 1950?", options:[
      {t:"So that voters who could not read could still choose a party", ok:true, why:"Right. Every adult could vote, including many who could not read, so pictures helped them find their choice."},
      {t:"Because the law banned party names on ballots", why:"Names appear too. Symbols were added to help voters who could not read."},
      {t:"To make the ballot secret", why:"Secrecy comes from voting in private, not from symbols."},
      {t:"Because only literate people were allowed to vote", why:"The opposite: India gave the vote to all adults, with no literacy test."}
    ]},
    {id:"e2u19-l2-x6", after:5, type:"explain", q:"Explain why the date when a law gave people the vote can be different from the date when they could really use it. Give one example from the lesson.", size:"2–3 sentences", model:"A law can promise the vote, but other rules or actions can still keep people away from the ballot box. In the United States the Fifteenth Amendment (1870) banned denying the vote because of race. Yet literacy tests, poll taxes and violence kept many Black citizens from voting until the Voting Rights Act of 1965. So historians look at who could really vote, not only at the law.", points:["Says that other rules or practices can block people even when a law gives the vote","Gives an example (US 1870 and 1965, Australia 1902 and 1962, or another from the lesson)","Concludes that we should check who could really vote"]}
   ],
   apply:{intro:"Trace the history of the vote in a place you know. These are research notes for yourself.", tasks:[
     {t:"When did people get the vote?", how:["Choose a country. Find when women got the vote in national elections. The IPU chronology of women’s suffrage, or the country’s election body, can help.","Find the current voting age and when it was last changed.","Find one group that was excluded in the past, and when the rule changed."], write:"Country… Women’s suffrage (year, any conditions)… Voting age now (and since when)… A group excluded in the past… When it changed…"},
     {t:"Two sides of one line", how:["Choose one group that still can’t vote in a country you know (for example 16-year-olds, foreign residents or people in prison).","Find one argument for and one argument against changing the rule, from any reliable source.","Write them in neutral words, as an encyclopedia would."], write:"Group… The current rule… Argument for change… Argument against change… Source…"}
   ], proof:"Notes with dates for suffrage in one country, and a neutral summary of one current debate about who can vote."},
   read:[{book:"ospol", where:"Chapter 5, Section 5.2 “What Limits Voter Participation in the United States?”", note:"Read it after this lesson. It traces voting rights in one country, from property rules to the Voting Rights Act."}]
  },
  /* ===================== LESSON 3 · Electoral systems ===================== */
  {id:"e2u19-l3", title:"Electoral systems: majority, proportional and mixed", minutes:80,
   hook:{q:"Party A wins 42% of the votes in a national election. What is the largest share of seats in parliament it could win, without breaking any rules?", options:["42% of the seats, no more","About 50% of the seats","About 70% of the seats, or even more","It depends only on how many people voted"], answer:2, reveal:"**About 70% or more.** Under first past the post, a party can come first by a small margin in many districts. Then it wins most of them, even with well under half the votes. In this lesson’s invented example, 42% of the votes gives 70% of the seats. The rules that turn votes into seats are called the electoral system, and they matter as much as the votes."},
   goals:[
     "Define an electoral system and name its three main families",
     "Explain how first past the post, the two-round system and the alternative vote work",
     "Explain list PR (with closed and open lists) and the single transferable vote",
     "Explain mixed systems (mixed-member proportional and parallel), and what each type of system gains and loses"
   ],
   learn:[
    {h:"Same votes, different winners", body:[
      {lead:"Imagine two countries where voters make the same choices, but the parliaments look very different."},
      "That can happen, because votes don’t turn into seats by themselves. An **[[electoral-system|electoral system]]** is the set of rules that turns votes into seats. It says how people vote: one cross, a ranking, a party or a person. It says how the country is divided into **districts**, the areas that elect members (also called constituencies). And it says how votes are counted.",
      "International IDEA keeps data on the electoral systems of almost every country. It puts them into three families:",
      {list:[
        "**Plurality and majority systems:** in each district, the candidate with the most votes, or with more than half, wins.",
        "**Proportional systems:** each party gets a share of seats close to its share of votes.",
        "**Mixed systems:** voters elect some members one way and some the other."
      ]},
      {key:"The electoral system is a choice. Different rules, with the same votes, can produce a different government."},
      {h:"Your turn 1"},
      "Before reading on, write in your notes what you think a “fair” result would be if a party wins 42% of the votes. Then write one reason someone might prefer a system that gives the winning party more than 42% of the seats. The answer is at the start of the next part."
    ]},
    {h:"Plurality and majority systems", body:[
      "**Answer to Your turn 1.** Many people say “about 42% of the seats”: that is the idea behind proportional systems. Others prefer a clear winner who can govern alone, so voters know whom to blame or reward next time. Both are reasonable values, and they pull in different directions.",
      "**[[first-past-the-post|First past the post]]** (FPTP) is the simplest system. The country is divided into **single-member districts**: each district elects one member. Each voter marks one candidate. The candidate with the most votes wins, even if that is less than half. This is called a **plurality** (more than anyone else), not a **majority** (more than half).",
      "Many countries use FPTP to elect their parliament. Examples in International IDEA’s data (checked December 2026) are Canada, Ghana, India, Kenya, Malaysia, Nigeria, the United Kingdom and the United States.",
      {ex:"In one district, three candidates win these shares:\nAsha (Party A) 38%\nBen (Party B) 35%\nChen (Party C) 27%\n\nUnder FPTP, Asha wins, because 38% is more than anyone else. But 62% of voters chose someone else. A common mistake is to think a winner needs over 50%: under FPTP, the most votes is enough.", label:"Worked example: a plurality winner"},
      "Two **majority** systems try to make sure the winner has more than half:",
      {list:[
        "The **[[two-round-system|two-round system]]**: if nobody wins a majority in the first round, a second round is held a week or two later, often between the top two. France uses it for its National Assembly, and many countries use it to elect a president.",
        "The **[[alternative-vote|alternative vote]]**, also called preferential or ranked voting: voters rank the candidates 1, 2, 3. If nobody has a majority of first choices, the last candidate is removed and their ballots go to each voter’s next choice. This repeats until someone has a majority. Australia uses it for its House of Representatives."
      ]},
      {ex:"Use the same district. Asha 38, Ben 35, Chen 27 (percent of first choices). Nobody has more than 50.\n\nStep 1: Remove the last candidate, Chen.\nStep 2: Look at the next choice on Chen’s 27 ballots. Suppose 20 rank Ben next and 7 rank Asha next.\nStep 3: New totals: Asha 38 + 7 = **45**, Ben 35 + 20 = **55**.\n\nBen wins with a majority, although Asha led on first choices.", label:"Worked example: counting an alternative vote"}
    ]},
    {h:"Proportional representation", body:[
      "**[[proportional-representation|Proportional representation]]** (PR) aims to give each party a share of seats close to its share of votes. Districts elect **several** members each, or the whole country is one large district.",
      "The most common form is **list PR**. Each party puts forward a ranked list of candidates. If a party wins 30% of the votes in a 10-seat district, it gets about 3 seats, and they go to candidates from its list. There are two main kinds of list:",
      {list:[
        "**Closed list:** voters choose a party only. The party’s ranking decides which candidates get its seats.",
        "**Open list:** voters can also mark a candidate. Personal votes can move candidates up the party’s list."
      ]},
      "International IDEA lists many countries that use list PR. Examples are Brazil, Chile, Indonesia, Israel, the Netherlands, South Africa, Spain and Sweden. In Israel and the Netherlands, the whole country is one district.",
      "Another proportional system, the **[[single-transferable-vote|single transferable vote]]** (STV), asks voters to rank individual candidates in districts that elect several members. Votes that a winner doesn’t need, and votes for candidates who are removed, move to voters’ next choices. Ireland and Malta use STV for their parliaments."
    ]},
    {h:"Mixed systems", body:[
      "A **[[mixed-electoral-system|mixed electoral system]]** combines the two ideas. Voters usually have two votes: one for a district member (often by FPTP) and one for a party list. There are two main kinds:",
      {list:[
        "**Mixed-member proportional (MMP):** list seats are used to **correct** the district results, so that each party’s total seats match its share of party votes. Germany, New Zealand, Bolivia and Lesotho use MMP.",
        "**Parallel (mixed-member majoritarian):** the two parts are counted **separately**. The list seats are shared by party vote, but they don’t correct the district results. Japan’s House of Representatives uses a [[parallel-electoral-system|parallel system]], as do the Philippines and Senegal."
      ]},
      {ex:"A 100-seat parliament has 50 district seats and 50 list seats. Party B wins 30% of the party votes, but only 5 district seats.\n\n**Under MMP:** B should have about 30% of 100 = 30 seats in total. It already has 5, so it gets 30 − 5 = **25 list seats**.\n**Under a parallel system:** B gets 30% of the 50 list seats = **15 list seats**, plus its 5 district seats = 20 seats in total.\n\nSo the same votes give B 30 seats under MMP and 20 under parallel. A common mistake is to think that every system with two votes is proportional.", label:"Worked example: MMP and parallel compared"},
      "Countries do change systems. New Zealand used FPTP until voters chose MMP in a 1993 referendum; the first MMP election was held in 1996.",
      {h:"Your turn 2"},
      "In a 120-seat MMP parliament, Party D wins 10% of the party votes and 2 district seats. In your notes, work out how many list seats it should get. Then do the same for a parallel system in which 60 of the seats are list seats. The answers are at the start of the next part."
    ]},
    {h:"What each system tends to do", body:[
      "**Answers to Your turn 2.** MMP: 10% of 120 = 12 seats in total, so D gets 12 − 2 = **10 list seats**. Parallel: 10% of the 60 list seats = **6 list seats**, plus 2 district seats = 8 seats in total.",
      "Here is the invented country Norland, with 10 districts of equal size. Nationally, Party A wins 42% of the votes, Party B 33% and Party C 25%. A leads in 7 districts (45% to 30% to 25%), and B leads in 3 (40% to 35% to 25%). Party C comes third everywhere.",
      {fig:'<svg viewBox="0 0 340 300"><text x="10" y="22">First past the post (10 seats)</text><text x="10" y="54">A</text><rect class="d-lup" x="34" y="38" width="196" height="24" rx="4" stroke-width="1.5"/><text x="240" y="55">7 seats</text><text x="10" y="88">B</text><rect class="d-sage" x="34" y="72" width="84" height="24" rx="4" stroke-width="1.5"/><text x="128" y="89">3 seats</text><text x="10" y="122">C</text><rect class="d-gold" x="34" y="106" width="3" height="24" stroke-width="1.5"/><text x="46" y="123">0 seats</text><text x="10" y="170">Proportional (largest remainder)</text><text x="10" y="202">A</text><rect class="d-lup" x="34" y="186" width="112" height="24" rx="4" stroke-width="1.5"/><text x="156" y="203">4 seats</text><text x="10" y="236">B</text><rect class="d-sage" x="34" y="220" width="84" height="24" rx="4" stroke-width="1.5"/><text x="128" y="237">3 seats</text><text x="10" y="270">C</text><rect class="d-gold" x="34" y="254" width="84" height="24" rx="4" stroke-width="1.5"/><text x="128" y="271">3 seats</text><text class="s" x="10" y="294">Votes: A 42%, B 33%, C 25%</text></svg>', alt:"Two bar charts for the same votes: A 42%, B 33%, C 25%. Under first past the post, A wins 7 seats, B 3 and C none. Under a proportional formula (largest remainder), A wins 4 seats, B 3 and C 3.", cap:"Norland: the same votes, two electoral systems. The proportional result uses the largest remainder formula. With the D’Hondt formula (Lesson 4), it would be A 5, B 3, C 2."},
      "Under FPTP, A wins **7 of 10 seats (70%)** with 42% of the votes, and C wins nothing with a quarter of the votes. Under PR, the seats are close to the votes, and no party has a majority, so a [[coalition-government|coalition]] is likely.",
      {table:[["","Plurality and majority","Proportional"],["Main aim","Clear winner; local member","Seats match votes"],["Often produces","Single-party governments","Coalition governments"],["Small parties","Often win few seats","Win seats more easily"],["Voters’ link","One member per district","Several members or a party list"]]},
      "None of these is “the best system”. Supporters of plurality systems value clear accountability and a direct link between voters and one local member. Supporters of PR value fairness between parties and the representation of smaller groups. Mixed systems try to combine both, and critics say they bring the problems of both. The choice depends on which values a country puts first.",
      {h:"Your turn 3"},
      "Use Norland. Write 3 sentences. (1) Give one argument a Party A supporter might make for FPTP. (2) Give one argument a Party C supporter might make for PR. (3) Say one thing a neutral observer would want to know before recommending either."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** A Party A supporter might say FPTP gives a clear government that voters can judge and remove next time. A Party C supporter might say a quarter of voters deserve a voice in parliament, which only PR gives them. A neutral observer would want to know what the country values most (stability, local representation or fairness between parties) and how its parties and regions are spread."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The winner under first past the post needs more than half the votes.","A plurality is enough: more votes than any other candidate."],["Proportional systems give exactly the same share of seats as votes.","They come close, but formulas, district size and thresholds change the result (Lesson 4)."],["Every mixed system is proportional.","MMP corrects district results; parallel systems don’t, so they are much less proportional."],["One electoral system is best for every country.","Each system serves some values better than others. Countries weigh them differently and sometimes change systems."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["electoral-system","first-past-the-post","two-round-system","alternative-vote","proportional-representation","single-transferable-vote","mixed-electoral-system","parallel-electoral-system"]}
    ]}
   ],
   try:[
    {id:"e2u19-l3-x1", after:1, type:"mcq", q:"Under first past the post, candidates win 34%, 33%, 20% and 13% of the votes in one district. What happens?", options:[
      {t:"The candidate with 34% wins the seat.", ok:true, why:"Right. FPTP needs only a plurality: more votes than any other candidate."},
      {t:"A second round is held, because nobody has a majority.", why:"That is the two-round system. FPTP has a single round."},
      {t:"The last candidate is removed and the votes are counted again.", why:"That is the alternative vote. FPTP uses one count."},
      {t:"The seat is shared between the top two candidates.", why:"A single-member district elects one person."}
    ]},
    {id:"e2u19-l3-x2", after:1, type:"number", q:"Alternative vote count. First choices: Dana 41%, Eli 37%, Femi 22%. Femi is removed. Of Femi’s 22 points, 15 rank Eli next and 7 rank Dana next. What is **Eli’s** final share?", answer:52, tol:0, unit:"%", why:"Eli’s first choices (37) plus Femi’s transfers to Eli (15) = 37 + 15 = **52%**. Dana has 41 + 7 = 48%, so Eli wins with a majority.", wrongs:[
      {v:37, tol:0, why:"37% is Eli’s share before the transfer. Add the 15 points from Femi’s ballots."},
      {v:48, tol:0, why:"48% is Dana’s final share (41 + 7). The question asks about Eli."},
      {v:59, tol:0, why:"This adds all 22 of Femi’s points to Eli. Only 15 of them rank Eli next."}
    ], hint2:"Add the transfers that go to Eli to Eli’s first choices."},
    {id:"e2u19-l3-x3", after:3, type:"sort", q:"Which family does each system belong to?", buckets:["Plurality or majority","Proportional","Mixed"], items:[
      {t:"First past the post", b:0, why:"One member per district; the most votes wins."},
      {t:"Two-round system", b:0, why:"A majority system: a second round if nobody wins over half."},
      {t:"Alternative vote", b:0, why:"A majority system in single-member districts, using ranked ballots."},
      {t:"Closed-list PR", b:1, why:"Parties win seats in proportion to votes, filled from their lists."},
      {t:"Single transferable vote", b:1, why:"Ranked votes in multi-member districts produce a proportional result."},
      {t:"Mixed-member proportional", b:2, why:"District seats plus list seats that correct the result."},
      {t:"Parallel system", b:2, why:"District seats plus separately counted list seats."}
    ]},
    {id:"e2u19-l3-x4", after:3, type:"match", q:"Match each country’s parliament with its electoral system. Use the systems in this lesson (from International IDEA, December 2026).", pairs:[
      ["India","First past the post","India elects one member per district by plurality."],
      ["South Africa","List proportional representation","South Africa’s National Assembly is listed as List PR."],
      ["Ireland","Single transferable vote","Ireland uses STV in multi-member districts."],
      ["New Zealand","Mixed-member proportional","New Zealand moved from FPTP to MMP after its 1993 referendum."],
      ["Japan (House of Representatives)","Parallel","Japan’s district and list seats are counted separately."]
    ]},
    {id:"e2u19-l3-x5", after:3, type:"mcq", q:"In a 200-seat MMP parliament, a party wins 20% of the party votes and 15 district seats. How many list seats does it get?", options:[
      {t:"25", ok:true, why:"Right. 20% of 200 = 40 seats in total. It already has 15 district seats, so it gets 40 − 15 = 25 list seats."},
      {t:"40", why:"40 is its total share of seats. Subtract the 15 district seats it already holds."},
      {t:"20", why:"20 is its share of the votes in percent, not a number of seats."},
      {t:"55", why:"This adds 15 to 40. Under MMP, list seats top up the district seats to reach the total, so subtract."}
    ]},
    {id:"e2u19-l3-x6", after:5, type:"explain", q:"Explain why a party can win most of the seats with less than half of the votes under first past the post. Use the Norland example.", size:"2–4 sentences", model:"Under FPTP each district elects one member, and the candidate with the most votes wins, even with much less than half. In Norland, Party A comes first in 7 of the 10 districts with about 45%, so it wins all 7. The other parties’ votes in those districts win nothing. So A gets 70% of the seats with only 42% of the votes.", points:["Says each district elects one member by plurality","Says votes for losing candidates win no seats","Uses Norland’s numbers (7 of 10 seats with 42% of votes)"]}
   ],
   apply:{intro:"Find out how real legislatures are elected. These are facts about rules, not about any party.", tasks:[
     {t:"How is your legislature elected?", how:["Open IPU Parline (data.ipu.org) or the election data of International IDEA (idea.int).","Choose a country you know and find its national legislature (or its lower chamber, if it has two).","Note the electoral system, the number of seats, and whether there are districts or one national list."], write:"Country… Chamber… Electoral system… Number of seats… Districts or national list…"},
     {t:"Compare two systems", how:["Choose a second country from another region with a different system family.","Write two things a voter does differently in the two countries (for example, mark one candidate or rank several).","Write one possible effect on how many parties win seats."], write:"Second country… System… What voters do differently… One possible effect…"}
   ], proof:"Notes on how two countries elect their parliaments, and what voters do differently in each."},
   read:[{book:"ospol", where:"Chapter 8, Section 8.6 “How Do People Participate in Elections?”", note:"Read the part on electoral districts, plurality and proportional representation after this lesson. Its examples are mostly from the United States."}]
  },
  /* ===================== LESSON 4 · Votes into seats ===================== */
  {id:"e2u19-l4", title:"Turning votes into seats: D’Hondt, district size and Duverger’s law", minutes:85,
   hook:{q:"A district elects 6 members by proportional representation. Party D wins 10% of the votes. How many seats does it win?", options:["Exactly 0.6 of a seat","1 seat, because 10% of 6 rounds up","It could easily be 0 seats","At least 2 seats, because small parties get a bonus"], answer:2, reveal:"**It could easily be 0.** Seats can’t be split, so every proportional system needs a formula for rounding. With the D’Hondt formula and the votes in this lesson, Party D wins nothing, and the largest party wins half the seats with 42% of the votes. This lesson shows how seats are counted, and how the size of districts and legal thresholds change the result."},
   goals:[
     "Calculate seats step by step with the D’Hondt method",
     "Explain district magnitude and how it changes proportionality",
     "Explain legal and natural thresholds",
     "State Duverger’s law, explain its two effects, and give its main limits"
   ],
   learn:[
    {h:"You can’t give a party half a seat", body:[
      {lead:"Proportional representation sounds simple: share the seats by the share of votes. The problem is that seats come in whole numbers."},
      "Take a district that elects 6 members. Four parties win these votes: **A 42,000, B 30,000, C 18,000, D 10,000**, out of 100,000. A perfectly proportional result would give A 2.52 seats, B 1.8, C 1.08 and D 0.6. Nobody can hold 0.6 of a seat, so the rules need a formula for rounding.",
      "There are two main kinds of formula:",
      {list:[
        "**Largest remainder** methods first give each party the whole seats it has clearly earned. Then the leftover seats go to the parties with the biggest leftover fractions.",
        "**Highest averages** methods divide each party’s votes by a series of numbers and give seats to the biggest results. The **[[dhondt-method|D’Hondt method]]**, described by the Belgian lawyer Victor D’Hondt in 1878, is one of the most widely used. Spain’s election law of 1985 uses it, for example."
      ]},
      {key:"Every proportional system has to round. The formula decides who gains from the rounding."},
      {h:"Your turn 1"},
      "Use the votes above. In your notes, guess how many of the 6 seats each party will win. Write your guess down before reading on: you will check it in the next part."
    ]},
    {h:"The D’Hondt method, step by step", body:[
      "The D’Hondt method works like this:",
      {ol:[
        "Divide each party’s votes by 1, then by 2, then by 3, and so on (up to the number of seats).",
        "List all the results, from biggest to smallest.",
        "Give the first seat to the biggest result, the second seat to the next biggest, and so on, until all seats are filled."
      ]},
      {fig:'<svg viewBox="0 0 340 260"><text x="8" y="24" class="s">Party</text><text x="118" y="24" text-anchor="middle" class="s">÷ 1</text><text x="208" y="24" text-anchor="middle" class="s">÷ 2</text><text x="298" y="24" text-anchor="middle" class="s">÷ 3</text><text x="8" y="62">A</text><rect class="d-lup" x="76" y="42" width="84" height="30" rx="6" stroke-width="2"/><text x="118" y="62" text-anchor="middle">42,000 ①</text><rect class="d-lup" x="166" y="42" width="84" height="30" rx="6" stroke-width="2"/><text x="208" y="62" text-anchor="middle">21,000 ③</text><rect class="d-lup" x="256" y="42" width="80" height="30" rx="6" stroke-width="2"/><text x="296" y="62" text-anchor="middle">14,000 ⑥</text><text x="8" y="106">B</text><rect class="d-sage" x="76" y="86" width="84" height="30" rx="6" stroke-width="2"/><text x="118" y="106" text-anchor="middle">30,000 ②</text><rect class="d-sage" x="166" y="86" width="84" height="30" rx="6" stroke-width="2"/><text x="208" y="106" text-anchor="middle">15,000 ⑤</text><text x="296" y="106" text-anchor="middle" class="s">10,000</text><text x="8" y="150">C</text><rect class="d-gold" x="76" y="130" width="84" height="30" rx="6" stroke-width="2"/><text x="118" y="150" text-anchor="middle">18,000 ④</text><text x="208" y="150" text-anchor="middle" class="s">9,000</text><text x="296" y="150" text-anchor="middle" class="s">6,000</text><text x="8" y="194">D</text><text x="118" y="194" text-anchor="middle" class="s">10,000</text><text x="208" y="194" text-anchor="middle" class="s">5,000</text><text x="296" y="194" text-anchor="middle" class="s">3,333</text><text x="8" y="228">Seats: A 3, B 2, C 1, D 0</text><text class="s" x="8" y="250">Circled numbers show the order of the 6 seats.</text></svg>', alt:"A table of D’Hondt results. Party A: 42,000 (seat 1), 21,000 (seat 3), 14,000 (seat 6). Party B: 30,000 (seat 2), 15,000 (seat 5), 10,000. Party C: 18,000 (seat 4), 9,000, 6,000. Party D: 10,000, 5,000, 3,333, none winning a seat. Seats: A 3, B 2, C 1, D 0.", cap:"The six biggest results win the six seats. Party D’s best result, 10,000, is smaller than the sixth-biggest, 14,000."},
      {ex:"Votes: A 42,000, B 30,000, C 18,000, D 10,000. Seats: 6.\n\nStep 1: Divide. A: 42,000, 21,000, 14,000… B: 30,000, 15,000, 10,000… C: 18,000, 9,000… D: 10,000, 5,000…\nStep 2: Sort the results: 42,000 (A), 30,000 (B), 21,000 (A), 18,000 (C), 15,000 (B), 14,000 (A), then 10,000 (B and D).\nStep 3: The six biggest win seats.\n\nResult: **A 3, B 2, C 1, D 0.** A wins 50% of the seats with 42% of the votes. A common mistake is to stop dividing too early: you must keep dividing until you are sure no smaller party can win the last seat.", label:"Worked example: D’Hondt with 6 seats"},
      "Check your guess from Your turn 1. Did you give D a seat? Many people do. D’Hondt tends to help larger parties a little. Small parties start with low numbers, so they often miss the last seat. Other formulas, such as the Sainte-Laguë method (dividing by 1, 3, 5…), are a little kinder to small parties.",
      {h:"Your turn 2"},
      "A district elects 5 members. Votes: **A 50,000, B 32,000, C 12,000, D 6,000**. In your notes, use D’Hondt to share the seats. Show your divisions. The answer is at the start of the next part."
    ]},
    {h:"District magnitude: how many seats per district", body:[
      "**Answer to Your turn 2.** Results in order: 50,000 (A), 32,000 (B), 25,000 (A), 16,667 (A), 16,000 (B). Next would be 12,500 (A) and 12,000 (C), but the 5 seats are filled. So **A 3, B 2, C 0, D 0**.",
      "The **[[district-magnitude|district magnitude]]** is the number of seats a district elects. Political scientists write it as **M**. Under first past the post, M = 1. In Israel and the Netherlands, the whole country is one district, so M is 120 and 150. Many countries are in between: they use regions or provinces with a few seats each.",
      "District magnitude has a big effect on proportionality. Here are the same votes (A 42%, B 30%, C 18%, D 10%) with D’Hondt and different magnitudes:",
      {table:[["Seats in the district (M)","Seats won by A, B, C and D"],["1","1, 0, 0, 0"],["3","2, 1, 0, 0"],["6","3, 2, 1, 0"],["20","9, 6, 3, 2"]]},
      "With 1 seat, A takes everything. With 3, A still wins two thirds of the seats. With 20 seats, the result is close to the votes. The rule: **the larger the district magnitude, the more proportional the result**. A “PR” system with small districts can behave much like a majority system."
    ]},
    {h:"Thresholds", body:[
      "Many PR countries also set an **[[electoral-threshold|electoral threshold]]**: a minimum share of votes a party needs before it can win any seats. Israel, for example, has used a threshold of 3.25% of the national vote since 2014. Thresholds are meant to keep very small parties out and make it easier to form a government. Critics say they waste the votes of people who chose small parties.",
      "Even without a legal threshold, there is a **natural** (or effective) threshold. In a district with 5 seats, a party often needs more than 10% of the votes to win one. In a single national district of 150 seats, a party can win a seat with less than 1% of the votes.",
      {ex:"A country has a 4% national threshold. 3,500,000 valid votes are cast.\n\nStep 1: Minimum votes = 4% of 3,500,000 = 0.04 × 3,500,000 = **140,000 votes**.\nStep 2: Party E wins 130,000 votes. That is 130,000 ÷ 3,500,000 = about 3.7%, below 4%.\nResult: E wins no seats, and its 130,000 votes elect nobody. Its votes are not counted in the seat formula.", label:"Worked example: a legal threshold"},
      "Votes that don’t help elect anyone are often called **wasted votes**. All systems have some. FPTP wastes every vote for a losing candidate; PR with a threshold wastes votes for parties below it."
    ]},
    {h:"Duverger’s law and its limits", body:[
      "In 1951, the French political scientist Maurice Duverger wrote a book called *Les partis politiques* (“Political Parties”). In it he made a famous claim, now called **[[duvergers-law|Duverger’s law]]**. A plurality system with single-member districts tends to produce a **two-party system**. He also made a weaker claim, often called **Duverger’s hypothesis**: proportional representation tends to produce many parties.",
      "He gave two reasons:",
      {list:[
        "The **mechanical effect:** the counting rules give small parties fewer seats than votes. Under FPTP, a party that comes third everywhere can win nothing, as Party C did in Norland (Lesson 3).",
        "The **psychological effect:** voters and politicians know this. Some voters avoid “wasting” their vote and choose one of the two leading candidates instead of their favorite. This is **[[strategic-voting|strategic voting]]**. Donors and ambitious politicians also move to the big parties."
      ]},
      "Duverger’s law describes a tendency, not a rule without exceptions. India, Canada and the United Kingdom all use FPTP, yet more than two parties win seats in their parliaments. The main reason is geography. A party whose support is concentrated in one region can come first there and win many seats, even with a small national share.",
      "The political scientist Gary Cox (1997) showed that Duverger’s logic works best **inside each district**. In a single-member district, there tend to be two serious candidates, but they can be different parties in different regions. Cox generalized this as the “M + 1 rule”: a district with M seats tends to have about M + 1 serious candidates or parties.",
      "Cause and effect may also run both ways. Some researchers argue that countries that already had many parties chose PR, because no party could be sure of winning under plurality rules.",
      {h:"Your turn 3"},
      "In an invented country with FPTP, Party F wins 15% of the national vote but 20% of the seats. Party G wins 15% of the vote but only 1% of the seats. In 3 sentences, suggest (1) the most likely reason for the difference, (2) which Duverger effect hurts G, and (3) what this shows about Duverger’s law."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** F’s support is probably concentrated in one region, so it comes first in many districts there. G’s support is spread evenly, so it comes second or third almost everywhere. G suffers from the mechanical effect: its votes win few seats. This shows that Duverger’s law is a tendency: geography decides how many parties FPTP lets through."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["PR always gives every party exactly its share of seats.","Formulas, district magnitude and thresholds all move results away from exact shares."],["D’Hondt helps small parties.","D’Hondt tends to help larger parties a little; Sainte-Laguë is kinder to small ones."],["Duverger’s law means FPTP countries always have two parties.","It is a tendency. Regionally concentrated parties can win many seats, as in India, Canada and the United Kingdom."],["A vote for a small party is always wasted.","It depends on the system. Under STV, the alternative vote or MMP, such votes can still count."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["dhondt-method","district-magnitude","electoral-threshold","strategic-voting","duvergers-law","proportional-representation"]}
    ]}
   ],
   try:[
    {id:"e2u19-l4-x1", after:1, type:"number", q:"A district elects 5 members by D’Hondt. Votes: **A 48,000, B 30,000, C 14,000, D 8,000**. How many seats does **Party A** win?", answer:3, tol:0, unit:"seats", why:"Divide and sort: 48,000 (A), 30,000 (B), 24,000 (A), 16,000 (A), 15,000 (B). Those are the 5 seats. Next would be 14,000 (C), too late. So A wins **3**, B 2, C 0, D 0.", wrongs:[
      {v:2, tol:0, why:"A rough proportional share (48% of 5 = 2.4) rounds to 2. But D’Hondt gives A a third seat: 48,000 ÷ 3 = 16,000 is bigger than B’s second result (15,000) and C’s first (14,000)."},
      {v:4, tol:0, why:"A’s fourth result is 48,000 ÷ 4 = 12,000. That is smaller than B’s 15,000, so the fifth seat goes to B."},
      {v:5, tol:0, why:"Only FPTP-style rules would give one party every seat. D’Hondt shares seats by the biggest results."}
    ], hint2:"Divide each party’s votes by 1, 2, 3 and give the 5 seats to the 5 biggest results."},
    {id:"e2u19-l4-x2", after:2, type:"mcq", q:"Two countries both use list PR with D’Hondt. Country P has one national district of 150 seats. Country Q has 50 districts of 3 seats each. Which is likely to give small parties more seats?", options:[
      {t:"Country P, because its district magnitude is much larger", ok:true, why:"Right. The larger the district magnitude, the lower the share of votes a party needs for a seat."},
      {t:"Country Q, because it has more districts", why:"More districts with few seats each means a higher natural threshold, which hurts small parties."},
      {t:"They will give the same result, because both use PR", why:"District magnitude changes results a lot, even with the same formula."},
      {t:"Country Q, because 3-seat districts are closer to FPTP", why:"Being closer to FPTP hurts small parties."}
    ]},
    {id:"e2u19-l4-x3", after:3, type:"number", q:"A country has a 5% national threshold. 2,400,000 valid votes are cast. What is the minimum number of votes a party needs to win any seats?", answer:120000, tol:0, unit:"votes", why:"5% of 2,400,000 = 0.05 × 2,400,000 = **120,000** votes.", wrongs:[
      {v:12000, tol:0, why:"This is 0.5%, not 5%. 0.05 × 2,400,000 = 120,000."},
      {v:480000, tol:0, why:"This is 20% of the votes. 5% is one twentieth: 2,400,000 ÷ 20 = 120,000."},
      {v:5, tol:0, why:"5 is the threshold in percent. The question asks for the number of votes."}
    ], hint2:"Multiply the votes by 0.05."},
    {id:"e2u19-l4-x4", after:4, type:"match", q:"Match each idea with its description.", pairs:[
      ["Mechanical effect","Counting rules give small parties fewer seats than votes","This comes from the rules themselves, before anyone changes behavior."],
      ["Psychological effect","Voters avoid small parties because they fear wasting their vote","This is how people react to the mechanical effect."],
      ["Strategic voting","Choosing a less-preferred candidate who has a real chance","Voters do this to influence who wins."],
      ["M + 1 rule","A district with M seats tends to have about M + 1 serious competitors","Cox’s generalization of Duverger’s logic."]
    ]},
    {id:"e2u19-l4-x5", after:4, type:"mcq", q:"Which fact is the best evidence that Duverger’s law is a tendency, not a fixed rule?", options:[
      {t:"Several FPTP countries, such as India and Canada, have more than two parties with seats.", ok:true, why:"Right. Regionally concentrated parties win seats under FPTP, so FPTP doesn’t always produce two parties."},
      {t:"Israel uses PR with a single national district and has many parties in its parliament, the Knesset.", why:"This fits Duverger’s hypothesis. It doesn’t show an exception."},
      {t:"FPTP elects one member per district.", why:"That is how FPTP works, not evidence about how many parties it produces."},
      {t:"D’Hondt helps larger parties.", why:"This is about a PR formula, not about FPTP and two-party systems."}
    ]},
    {id:"e2u19-l4-x6", after:5, type:"explain", q:"Explain why a proportional system with very small districts (for example, 2 or 3 seats each) may not be very proportional.", size:"2–3 sentences", model:"With only 2 or 3 seats in a district, a party needs a large share of the votes, often 25% or more, to win even one seat. Smaller parties get nothing there, and the largest party can win most of the seats. So the overall result can look more like a majority system, even though the formula is proportional.", points:["Says small districts need a large share of votes for one seat (a high natural threshold)","Says small parties win few or no seats there","Concludes that results move away from proportionality"]}
   ],
   apply:{intro:"Practice the seat calculation, and look up the real rules of one country.", tasks:[
     {t:"Run your own D’Hondt count", how:["Invent votes for four parties in a district of 7 seats.","Divide each party’s votes by 1 to 7, sort the results and share the seats.","Then share the same votes in a district of 3 seats and compare."], write:"Votes… Results in order… Seats with M = 7… Seats with M = 3… What changed…"},
     {t:"Find a real threshold", how:["Choose a country that uses PR or a mixed system. Find its legal threshold, if it has one, on its election body’s website, IPU Parline or International IDEA.","Note whether the threshold applies nationally or in each district.","Note the year the rule was last changed, if you can find it."], write:"Country… Threshold… National or district… Since when… Source…"}
   ], proof:"A worked D’Hondt count for two district sizes, and one country’s threshold rule with its source."},
   read:[{book:"ospol", where:"Chapter 8, Section 8.6 “How Do People Participate in Elections?”", note:"Read the part on plurality, proportional representation and Duverger’s Law after this lesson."}]
  },
  /* ===================== LESSON 5 · Boundaries ===================== */
  {id:"e2u19-l5", title:"Drawing the lines: boundaries and gerrymandering", minutes:70,
   hook:{q:"A region has 50 voters: 30 support Blue and 20 support Orange. It is split into 5 districts of 10 voters, and each district elects one member. What is the largest number of districts Orange could win?", options:["0","2","3","5"], answer:2, reveal:"**3 of the 5.** Put 20 Blue voters into two all-Blue districts. Spread the other 10 Blue voters thinly across three districts, where Orange has 7, 7 and 6 voters. Orange then wins 3 seats with 40% of the votes. Drawn another way, Blue could win all 5. This lesson explains how boundary drawing changes results, and what countries do about it."},
   goals:[
     "Explain why district boundaries matter in single-member and small-district systems",
     "Define gerrymandering and explain packing and cracking with a worked example",
     "Define malapportionment and calculate how unequal two districts’ votes are",
     "Compare who draws boundaries in different countries, and the rules they follow"
   ],
   learn:[
    {h:"Why boundaries matter", body:[
      {lead:"Every system with districts must answer a practical question: where exactly does one district end and the next begin?"},
      "Under first past the post, and in systems with small districts, the lines on the map decide which voters are counted together. Move a line one street to the left and a district can change hands.",
      "People also move. Cities grow, villages shrink, new housing appears. So boundaries must be redrawn from time to time, usually after a census. This process has different names. It is **redistricting** in the United States and **redistribution** in Australia and Canada. It is a **boundary review** in the United Kingdom, and **delimitation** in India and many other countries.",
      "Redrawing is necessary. But whoever draws the lines can, on purpose or by accident, help one party or group.",
      {key:"In district systems, the same votes can give different results depending on where the lines are drawn."},
      {h:"Your turn 1"},
      "Look at the hook question again. In your notes, draw 5 boxes for the 5 districts. Try to place the 30 Blue and 20 Orange voters (10 per box) so that **Blue wins all 5**. The answer is at the start of the next part."
    ]},
    {h:"Gerrymandering: packing and cracking", body:[
      "**Answer to Your turn 1.** Put 6 Blue and 4 Orange voters in every district. Blue wins each district 6 to 4, so Blue wins all 5 seats with 60% of the votes. Orange’s 20 votes elect nobody.",
      "**[[gerrymandering|Gerrymandering]]** is drawing district boundaries to give an advantage to one party or group. The word comes from Elbridge Gerry, governor of Massachusetts in the United States. In 1812 he signed a district map that helped his party. One district had a twisting shape, and a newspaper cartoon drew it as a monster, half salamander. The name “Gerry-mander” stuck.",
      "Gerrymanderers use two main techniques:",
      {list:[
        "**Cracking:** spreading the other side’s voters thinly across many districts, so they lose everywhere by small margins.",
        "**Packing:** putting as many of the other side’s voters as possible into a few districts. They win those districts by huge margins, and their extra votes are “wasted”."
      ]},
      {fig:'<svg viewBox="0 0 340 330"><text x="8" y="20">Map 1</text><text class="s" x="70" y="20">Blue 3, Orange 2</text><rect class="d-sage" x="8" y="30" width="60" height="44" rx="6" stroke-width="2"/><text x="38" y="57" text-anchor="middle">10B</text><rect class="d-sage" x="74" y="30" width="60" height="44" rx="6" stroke-width="2"/><text x="104" y="57" text-anchor="middle">10B</text><rect class="d-sage" x="140" y="30" width="60" height="44" rx="6" stroke-width="2"/><text x="170" y="57" text-anchor="middle">10B</text><rect class="d-gold" x="206" y="30" width="60" height="44" rx="6" stroke-width="2"/><text x="236" y="57" text-anchor="middle">10O</text><rect class="d-gold" x="272" y="30" width="60" height="44" rx="6" stroke-width="2"/><text x="302" y="57" text-anchor="middle">10O</text><text x="8" y="120">Map 2: crack Orange</text><text class="s" x="8" y="138">Blue 5, Orange 0</text><rect class="d-sage" x="8" y="148" width="60" height="44" rx="6" stroke-width="2"/><text x="38" y="168" text-anchor="middle">6B</text><text class="s" x="38" y="184" text-anchor="middle">4O</text><rect class="d-sage" x="74" y="148" width="60" height="44" rx="6" stroke-width="2"/><text x="104" y="168" text-anchor="middle">6B</text><text class="s" x="104" y="184" text-anchor="middle">4O</text><rect class="d-sage" x="140" y="148" width="60" height="44" rx="6" stroke-width="2"/><text x="170" y="168" text-anchor="middle">6B</text><text class="s" x="170" y="184" text-anchor="middle">4O</text><rect class="d-sage" x="206" y="148" width="60" height="44" rx="6" stroke-width="2"/><text x="236" y="168" text-anchor="middle">6B</text><text class="s" x="236" y="184" text-anchor="middle">4O</text><rect class="d-sage" x="272" y="148" width="60" height="44" rx="6" stroke-width="2"/><text x="302" y="168" text-anchor="middle">6B</text><text class="s" x="302" y="184" text-anchor="middle">4O</text><text x="8" y="238">Map 3: pack Blue</text><text class="s" x="8" y="256">Blue 2, Orange 3</text><rect class="d-sage" x="8" y="266" width="60" height="44" rx="6" stroke-width="2"/><text x="38" y="293" text-anchor="middle">10B</text><rect class="d-sage" x="74" y="266" width="60" height="44" rx="6" stroke-width="2"/><text x="104" y="293" text-anchor="middle">10B</text><rect class="d-gold" x="140" y="266" width="60" height="44" rx="6" stroke-width="2"/><text x="170" y="286" text-anchor="middle">7O</text><text class="s" x="170" y="302" text-anchor="middle">3B</text><rect class="d-gold" x="206" y="266" width="60" height="44" rx="6" stroke-width="2"/><text x="236" y="286" text-anchor="middle">7O</text><text class="s" x="236" y="302" text-anchor="middle">3B</text><rect class="d-gold" x="272" y="266" width="60" height="44" rx="6" stroke-width="2"/><text x="302" y="286" text-anchor="middle">6O</text><text class="s" x="302" y="302" text-anchor="middle">4B</text><text class="s" x="8" y="326">B = Blue voters, O = Orange voters</text></svg>', alt:"Three maps of the same 50 voters, 30 Blue and 20 Orange, in 5 districts of 10. Map 1: three all-Blue districts and two all-Orange districts; Blue 3, Orange 2. Map 2, cracking Orange: every district has 6 Blue and 4 Orange; Blue wins all 5. Map 3, packing Blue: two all-Blue districts, then districts with 7 Orange and 3 Blue, 7 Orange and 3 Blue, 6 Orange and 4 Blue; Orange wins 3 and Blue 2.", cap:"The same 50 voters can elect 5–0, 3–2 or 2–3, depending only on the lines."},
      {ex:"Blue has 30 voters and Orange 20, in 5 districts of 10.\n\nStep 1: Pack Blue. Put 10 Blue voters in district 1 and 10 in district 2. Blue wins both, but it needed only 6 votes in each, so 4 votes in each are wasted.\nStep 2: Crack the remaining 10 Blue voters across districts 3, 4 and 5: 3, 3 and 4.\nStep 3: Fill those districts with Orange: 7, 7 and 6. Orange wins all three.\n\nResult: **Orange 3 seats with 40% of the votes.** A common mistake is to think a gerrymander must use strange shapes. On a real map, packing and cracking can use neat-looking lines.", label:"Worked example: drawing a map for Orange"},
      "Gerrymandering is not always about parties. Lines can also be drawn to weaken, or to strengthen, the voting power of an ethnic or language group. In some countries, laws require districts that give minority groups a fair chance of electing a candidate of their choice. Whether such districts are fair representation or a form of gerrymandering is debated."
    ]},
    {h:"Malapportionment: unequal districts", body:[
      "A second problem is **[[malapportionment|malapportionment]]**: districts with very different numbers of voters. If each district elects one member, a voter in a small district has more influence than a voter in a large one.",
      {ex:"District P has 150,000 voters. District Q has 50,000. Each elects one member.\n\nStep 1: Voters per member in P = 150,000; in Q = 50,000.\nStep 2: Compare: 150,000 ÷ 50,000 = **3**.\n\nSo a vote in Q carries about 3 times the weight of a vote in P. A common mistake is to divide the other way (50,000 ÷ 150,000 = 0.33). That number is the weight of a P vote compared with a Q vote.", label:"Worked example: how unequal are two districts?"},
      "Malapportionment often favors rural areas, because their populations shrink while city populations grow, and lines are not redrawn quickly. Courts in several countries have acted on this. In the United States, the Supreme Court’s ruling in *Reynolds v. Sims* (1964) set the principle of “one person, one vote” for state legislatures. In Japan, the Supreme Court has several times ruled that large gaps in the weight of votes between districts did not meet the constitution’s promise of equality. In 1976, for example, it ruled that the way seats were shared in the 1972 election was unconstitutional. The gap between districts was almost 5 to 1. The election itself still stood.",
      "Some unequal representation is built in on purpose. Many federal countries give each state the same number of seats in an upper chamber, whatever its population (Unit 14 explains why). That is a deliberate choice about representing places as well as people, not an accident of old boundaries.",
      {h:"Your turn 2"},
      "District R has 80,000 voters and district S has 20,000. Each elects one member. In your notes, work out how many times more weight a vote in S has than a vote in R. Then write one reason the two districts might have become so unequal. The answer is at the start of the next part."
    ]},
    {h:"Who draws the lines?", body:[
      "**Answer to Your turn 2.** 80,000 ÷ 20,000 = **4**, so a vote in S has about 4 times the weight. One possible reason: people moved from S to R (for example from countryside to city) and the lines were not redrawn.",
      "Countries make very different choices about who draws boundaries:",
      {table:[["Who draws","Examples"],["Elected politicians","In most US states, the state legislature draws congressional districts, though some states use commissions."],["Independent or nonpartisan commissions","Commissions in the United Kingdom, Canada, Australia, India and New Zealand. Each country uses its own name for them."],["No need to draw","Countries using one national district for PR, such as Israel and the Netherlands."]]},
      "Commissions usually follow written rules. Here are common ones:",
      {list:["Districts must have nearly equal populations, often within a set percentage.","Lines should follow existing local boundaries where possible.","Districts should be compact and connected.","Communities should not be split without a reason."]},
      "Many commissions publish draft maps and invite comments from the public.",
      "Courts sometimes judge maps too, but they disagree about how far they should go. In *Rucho v. Common Cause* (2019), the US Supreme Court said that claims of **partisan** gerrymandering are political questions that federal courts can’t decide. State courts and state laws can still act.",
      {tip:"PR systems with large districts reduce the effect of boundary drawing a lot. Seats are shared within each district, so they don’t all go to the winner."}
    ]},
    {h:"Measuring a gerrymander", body:[
      "How can anyone tell whether a map is unfair? Researchers use several tools:",
      {list:[
        "**Seats versus votes:** compare a party’s share of seats with its share of votes over several elections.",
        "**Wasted votes:** count, for each party, the votes cast for losing candidates plus the winners’ extra votes beyond what they needed. If one party wastes far more votes than the other, the map may be packing and cracking it. One measure built on this idea is the **efficiency gap**, proposed by Nicholas Stephanopoulos and Eric McGhee in 2015.",
        "**Simulations:** a computer draws thousands of maps that follow the legal rules, with no party data. If the real map is more one-sided than almost all of them, it was probably drawn with a purpose."
      ]},
      "Each tool has limits. Geography alone can produce uneven results. In many countries, supporters of some parties live close together in cities, so they are “packed” even when nobody planned it. Political scientists Jowei Chen and Jonathan Rodden (2013) called this **unintentional gerrymandering**. Simulations help separate geography from design.",
      {h:"Your turn 3"},
      "Read this invented case. In 3 sentences, say (1) which technique the map seems to use, (2) one innocent explanation, and (3) what evidence would help decide.",
      {ex:"Lakeside has 12 districts with equal numbers of voters. The Green party won 48% of the votes but only 3 seats. Green voters are concentrated in the city. The new map cuts the city into 3 districts, where Green wins about 75% of the votes. Green’s other voters are spread across the other 9 districts. Green wins about 39% in each of them, so it loses all 9.", label:"Your turn 3: a case"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The map seems to pack Green voters into three city districts and crack its other voters across the rest. An innocent explanation is geography: Green voters are concentrated in the city, so any compact map might pack them. Simulated maps that follow the legal rules would help: if almost all of them give Green more than 3 seats, the real map was probably designed against it."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Gerrymanders always have strange shapes.","Packing and cracking can be done with ordinary-looking lines."],["Only one party ever gerrymanders.","Any group that controls line drawing can do it. That is why many countries use commissions."],["Uneven results always prove a gerrymander.","Geography can pack voters with no plan. Simulations help tell the difference."],["Malapportionment and gerrymandering are the same thing.","Malapportionment means districts have different numbers of voters. Gerrymandering can happen even when the numbers are equal."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["gerrymandering","malapportionment","district-magnitude"]}
    ]}
   ],
   try:[
    {id:"e2u19-l5-x1", after:1, type:"match", q:"Match each technique or idea with its example.", pairs:[
      ["Cracking","Orange voters are spread so they are 40% in every district","Cracking spreads the other side thinly, so it loses everywhere."],
      ["Packing","Blue voters are crowded into two districts that Blue wins with 100%","Packing wastes the other side’s extra votes in a few districts."],
      ["Malapportionment","One district has 3 times as many voters as another, and each elects one member","This is about unequal numbers of voters, not the shape of districts."],
      ["Redrawing after a census","Lines are moved because a city has grown","This is normal and necessary. It becomes a problem only if done to favor a side."]
    ]},
    {id:"e2u19-l5-x2", after:1, type:"mcq", q:"A party wins 55% of the votes in a region with 6 districts but wins only 2 districts. Which map would most likely produce this?", options:[
      {t:"Its voters are packed into 2 districts it wins by huge margins, and cracked across the other 4", ok:true, why:"Right. Packing wastes its extra votes, and cracking makes it lose narrowly elsewhere."},
      {t:"Each district has exactly 55% of its voters", why:"Then it would win all 6 districts."},
      {t:"The region uses one district with 6 seats, shared out among parties by PR in proportion to their votes", why:"PR would give it about 55% of the seats, not 2 of 6."},
      {t:"Turnout was high in every district", why:"Turnout alone doesn’t explain winning fewer seats with more votes."}
    ]},
    {id:"e2u19-l5-x3", after:2, type:"number", q:"District K has 120,000 voters. District L has 40,000. Each elects one member. How many times more weight does a vote in L have than a vote in K?", answer:3, tol:0.01, unit:"times", why:"120,000 ÷ 40,000 = **3**. Each member in L represents a third as many voters, so each L vote counts about three times as much.", wrongs:[
      {v:0.33, tol:0.01, why:"0.33 is 40,000 ÷ 120,000: the weight of a K vote compared with an L vote. The question asks the other way round."},
      {v:80000, tol:0, why:"80,000 is the difference in voters. The question asks for a ratio: divide, don’t subtract."},
      {v:4, tol:0, why:"Check the division: 120,000 ÷ 40,000 = 3, not 4."}
    ], hint2:"Divide the larger number of voters by the smaller."},
    {id:"e2u19-l5-x4", after:3, type:"sort", q:"Does each rule tend to **reduce** the risk of gerrymandering, or does it **increase** it?", buckets:["Reduces the risk","Increases the risk"], items:[
      {t:"An independent commission draws the lines", b:0, why:"People without a stake in the result are less likely to favor a party."},
      {t:"Draft maps are published for public comment", b:0, why:"Openness lets anyone spot and challenge biased lines."},
      {t:"Districts must follow existing town and county lines where possible", b:0, why:"Fixed rules leave less room to draw lines for advantage."},
      {t:"The governing party draws the map in private", b:1, why:"The people with the most to gain have full control and nobody can check."},
      {t:"The map is drawn using detailed data on how each street voted", b:1, why:"Precise party data makes packing and cracking much easier."}
    ]},
    {id:"e2u19-l5-x5", after:4, type:"mcq", q:"Researchers simulate 10,000 legal maps for a region, with no party data. In 9,900 of them, Party M wins 5 or more of 10 seats. On the real map it wins 3. What does this suggest?", options:[
      {t:"The real map is more one-sided than almost all neutral maps, so it was probably drawn to hurt M.", ok:true, why:"Right. Simulations show what geography alone produces. The real map is an outlier."},
      {t:"Geography alone explains M’s result, because its voters are packed into cities by where they live.", why:"If geography explained it, many neutral maps would also give M about 3 seats."},
      {t:"M must have had low turnout.", why:"The simulations use the same votes, so turnout doesn’t explain the gap."},
      {t:"Simulations can’t say anything about maps.", why:"They are one of the main tools for separating geography from design."}
    ]},
    {id:"e2u19-l5-x6", after:5, type:"explain", q:"How is gerrymandering different from malapportionment? Give one example of each.", size:"2–4 sentences", model:"Gerrymandering is drawing boundaries to help one side, for example by packing the other side’s voters into a few districts and cracking the rest. It can happen even when every district has the same number of voters. Malapportionment means districts have very different numbers of voters, for example 150,000 in one and 50,000 in another, so a vote in the small district counts more.", points:["Defines gerrymandering as drawing lines for advantage (packing or cracking)","Defines malapportionment as unequal numbers of voters per member","Notes that gerrymandering can happen with equal-sized districts","Gives an example of each"]}
   ],
   apply:{intro:"Find out how boundaries are drawn in a country you know. Describe the rules; you don’t need to judge any map.", tasks:[
     {t:"Who draws the lines?", how:["Choose a country that uses districts for its national legislature.","Find the body that draws the boundaries, and the law that sets its rules. The election body’s website usually explains this.","Note how often boundaries are reviewed and how much districts may differ in population."], write:"Country… Who draws the lines… How often… Allowed difference in population… Source…"},
     {t:"Read a boundary proposal", how:["Find a published boundary review or redistribution report, from any country and year.","Read its summary. Note the reasons it gives for one change it made.","Note whether the public could comment, and how."], write:"Report and year… One change and its stated reason… Could the public comment?…"}
   ], proof:"Notes on who draws boundaries in one country and the rules they follow, and one change from a real boundary report with its stated reason."},
   read:[{book:"ospol", where:"Chapter 8, Section 8.6 “How Do People Participate in Elections?”", note:"Background reading: its part on electoral districts explains how districts are used in one country. This lesson goes further on boundaries."}]
  },
  /* ===================== LESSON 6 · Turnout ===================== */
  {id:"e2u19-l6", title:"Turnout: why people vote, or don’t", minutes:75,
   hook:{q:"In a national election, the chance that one person’s vote decides the result is usually tiny. Voting takes time and effort. Some economists asked: why does anyone vote at all? What do studies find makes people more likely to vote?", options:["Only a close race","Mostly money: people vote when they are paid","Habit, a sense of duty, and being asked by someone","Nothing: turnout is random"], answer:2, reveal:"**Habit, duty and being asked all matter.** People who voted before are more likely to vote again. Many people feel voting is a duty. And field experiments show that being contacted, or knowing that neighbors can see whether you voted, raises turnout. Close races and the rules matter too. This lesson explains the main theories of turnout and the evidence for each."},
   goals:[
     "Calculate voter turnout two ways and explain why the denominator matters",
     "Explain the paradox of voting and the calculus of voting",
     "Explain the civic voluntarism model: resources, engagement and recruitment",
     "Describe how rules such as compulsory voting change turnout, and the debate about whether low turnout is a problem"
   ],
   learn:[
    {h:"Measuring turnout", body:[
      {lead:"After every election, someone reports the turnout. But turnout of what?"},
      "**[[voter-turnout|Voter turnout]]** is the share of people who could vote who actually did. The hard part is the “could vote” number. International IDEA, which keeps a world database of turnout, reports two versions:",
      {list:[
        "**Turnout of registered voters:** votes cast ÷ people on the voter list.",
        "**Turnout of the voting-age population:** votes cast ÷ all people old enough to vote. This includes people who never registered, and in some countries non-citizens who can’t vote."
      ]},
      {ex:"In an invented country, 3,000,000 people are of voting age. 2,400,000 are registered. 1,560,000 vote.\n\nStep 1: Turnout of registered voters = 1,560,000 ÷ 2,400,000 = 0.65 = **65%**.\nStep 2: Turnout of the voting-age population = 1,560,000 ÷ 3,000,000 = 0.52 = **52%**.\n\nSame election, two numbers. Where registration is automatic, the two are close. Where people must register themselves, they can be far apart. A common mistake is to compare one country’s registered turnout with another’s voting-age turnout.", label:"Worked example: two kinds of turnout"},
      {key:"Before you compare turnout figures, check what they divide by."},
      {h:"Your turn 1"},
      "In another invented country, 5,000,000 people are of voting age, 4,500,000 are registered and 3,150,000 vote. In your notes, calculate both kinds of turnout. The answer is at the start of the next part."
    ]},
    {h:"The puzzle of voting", body:[
      "**Answer to Your turn 1.** Registered: 3,150,000 ÷ 4,500,000 = 0.70 = **70%**. Voting-age population: 3,150,000 ÷ 5,000,000 = 0.63 = **63%**.",
      "In *An Economic Theory of Democracy* (1957), the economist Anthony Downs pointed out a puzzle. Imagine a voter who thinks only about costs and benefits. The benefit of voting is getting the result you want. But in a big election, the chance that your single vote decides the result is almost zero. Voting has costs: time, travel, finding information. So a purely self-interested voter should stay home. Yet millions vote. This is the **[[paradox-of-voting|paradox of voting]]**.",
      "William Riker and Peter Ordeshook (1968) added a term to the calculation. In plain words:",
      {ex:"Reward from voting = (chance my vote decides the result × how much I care) − costs of voting + **D**\n\nD is the good feeling from voting. It comes from doing your duty, supporting democracy or your side, and being seen as a good citizen.", label:"The calculus of voting (Riker and Ordeshook, 1968)", mono:true},
      "If D is large enough, voting makes sense even when one vote almost never decides anything. Critics say this explains everything and therefore nothing: any choice can be explained by adding a feeling. Supporters reply that the model still makes testable predictions. Turnout should rise when races are close, when voting is easier and when people feel social pressure. All three are found in studies."
    ]},
    {h:"Can’t, don’t want to, or nobody asked", body:[
      "In *Voice and Equality* (1995), Sidney Verba, Kay Schlozman and Henry Brady asked why some people take part in politics and others don’t. Their answer, the **civic voluntarism model**, has three parts. People don’t take part because they can’t, because they don’t want to, or because nobody asked.",
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-sage" x="10" y="10" width="320" height="78" rx="12" stroke-width="2"/><text x="24" y="34">Resources: “I can”</text><text class="s" x="24" y="54">Time, money, skills such as</text><text class="s" x="24" y="72">writing or speaking in public</text><rect class="d-lup" x="10" y="100" width="320" height="78" rx="12" stroke-width="2"/><text x="24" y="124">Engagement: “I want to”</text><text class="s" x="24" y="144">Interest, feeling that you can</text><text class="s" x="24" y="162">make a difference, party ties</text><rect class="d-gold" x="10" y="190" width="320" height="78" rx="12" stroke-width="2"/><text x="24" y="214">Recruitment: “I was asked”</text><text class="s" x="24" y="234">Invitations from family, friends,</text><text class="s" x="24" y="252">workplaces, religious groups, parties</text><text class="s" x="10" y="290">Civic voluntarism model (Verba, Schlozman and Brady, 1995)</text></svg>', alt:"Three stacked boxes. Resources, “I can”: time, money, skills such as writing or speaking in public. Engagement, “I want to”: interest, feeling that you can make a difference, party ties. Recruitment, “I was asked”: invitations from family, friends, workplaces, religious groups and parties.", cap:"Three reasons people take part, or don’t."},
      "This model helps explain a pattern found in many countries: people with more education and income tend to vote more. They often have more of all three: skills and time, interest, and social networks that invite them. The pattern is strong in some countries and weak in others, which shows that rules and parties can change it.",
      "**Habit** matters too. Alan Gerber, Donald Green and Ron Shachar published a field experiment in 2003. People who were encouraged to vote in one election were also more likely to vote in the next one. Voting seems to build a habit. This may be one reason older people vote more: they have had more elections to form the habit.",
      "**Social pressure** has strong effects. In a large 2008 experiment, Gerber, Green and Christopher Larimer mailed letters to households before an election. One letter listed whether the household and its neighbors had voted in past elections. (In that country, the record of who voted is public.) This letter raised turnout far more than a simple reminder.",
      {h:"Your turn 2"},
      "Use the civic voluntarism model. In your notes, explain why each person might not vote, using “can’t”, “don’t want to” or “nobody asked”. (1) Oluwaseun works two jobs and the polling station closes before his shift ends. (2) Mei thinks no party speaks for people like her. (3) Dmitri moved to a new city and no one there has talked to him about the election. The answers are at the start of the next part."
    ]},
    {h:"Rules that change turnout", body:[
      "**Answers to Your turn 2.** (1) Oluwaseun: **can’t**: he lacks time, a resource. (2) Mei: **doesn’t want to**: low engagement because she feels unrepresented. (3) Dmitri: **nobody asked**: no recruitment through local networks.",
      "Rules also change turnout. Researchers often point to these:",
      {table:[["Rule","Usual effect on turnout"],["Compulsory voting with enforcement","Higher, often much higher"],["Automatic voter registration","Higher, because fewer people are left off the list"],["Voting on a weekend or a holiday","Somewhat higher in some studies"],["Postal or early voting","Small effects; mostly helps people who already vote"],["Very frequent elections","Lower: people tire of voting"],["Close, competitive races","Higher"]]},
      "**[[compulsory-voting|Compulsory voting]]** means citizens must vote, or at least go to the polling station. People who don’t may pay a small fine or face another penalty. International IDEA lists countries that enforce it. They include Argentina (since 1912), Australia (since 1924 for federal elections), Belgium (since 1893 for men and 1948 for women), Brazil (since 1932), Peru, Singapore and Uruguay. Several other countries have compulsory voting in law but don’t enforce it.",
      {tip:"Compulsory voting usually means you must attend or return a ballot. In most systems you can still leave the ballot blank, because the vote stays secret."}
    ]},
    {h:"Is low turnout a problem?", body:[
      "Political scientists disagree, and each side has evidence and values behind it.",
      {list:[
        "**Yes, it can be.** If turnout is low and uneven, those who vote may be older, richer or better educated than those who don’t. Politicians may then listen more to voters than to non-voters. Arend Lijphart (1997) called unequal participation democracy’s “unresolved dilemma” and argued for compulsory voting.",
        "**Not necessarily.** Others say not voting is also a free choice, and forcing people to vote adds uninformed or random votes. Some argue that low turnout can show that people are fairly satisfied, or that they take part in other ways (Lesson 9)."
      ]},
      "Which view people take depends partly on values (freedom versus equal voice) and partly on evidence (whether policy really follows voters more than non-voters). Political science can test the evidence; the values are for citizens to weigh.",
      {h:"Your turn 3"},
      "An invented country is debating compulsory voting. In 3 sentences, write (1) one evidence-based argument for it, (2) one argument against it, and (3) one question you would want research to answer before deciding. Keep this private."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** For: countries that enforce compulsory voting usually have much higher turnout, so voters look more like the whole population. Against: some people believe that choosing not to vote is part of freedom, and forced voters may know little about the choices. A useful research question: after compulsory voting starts, do governments’ policies change to reflect the views of people who did not vote before?"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["All turnout figures mean the same thing.","Some divide by registered voters, others by the voting-age population. They can differ a lot."],["People who don’t vote don’t care.","Many lack time or information, or nobody asked them. Rules such as registration also matter."],["Under compulsory voting you must vote for a candidate.","Usually you must attend or return a ballot. The ballot is secret, so you can leave it blank."],["Economists think voting is irrational, so nobody should vote.","The paradox of voting is a puzzle about explanations. It is not advice. Duty, habit and social ties explain much of voting."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["voter-turnout","paradox-of-voting","compulsory-voting","political-participation"]}
    ]}
   ],
   try:[
    {id:"e2u19-l6-x1", after:0, type:"number", q:"An invented country has 8,000,000 people of voting age. 6,400,000 are registered, and 4,160,000 vote. What is the turnout of **registered** voters?", answer:65, tol:0.1, unit:"%", why:"4,160,000 ÷ 6,400,000 = 0.65, so turnout of registered voters is **65%**. (Turnout of the voting-age population would be 4,160,000 ÷ 8,000,000 = 52%.)", wrongs:[
      {v:52, tol:0.1, why:"52% is turnout of the voting-age population (÷ 8,000,000). The question asks about registered voters (÷ 6,400,000)."},
      {v:80, tol:0.1, why:"80% is the share of adults who are registered (6,400,000 ÷ 8,000,000), not turnout."},
      {v:35, tol:0.1, why:"35% is the share of registered voters who did **not** vote."}
    ], hint2:"Divide votes cast by registered voters, then multiply by 100."},
    {id:"e2u19-l6-x2", after:1, type:"mcq", q:"What is the “paradox of voting”?", options:[
      {t:"One vote almost never decides a big election and voting has costs, yet millions of people vote.", ok:true, why:"Right. Downs (1957) showed that a purely self-interested voter would often stay home, which doesn’t match what people do."},
      {t:"The candidate with the most votes sometimes loses, because seats or electoral votes decide the result.", why:"That can happen in some systems, but it isn’t the paradox of voting."},
      {t:"Turnout is always higher in rich countries.", why:"That isn’t always true, and it isn’t the paradox."},
      {t:"People vote for parties they don’t like.", why:"That is closer to strategic voting (Lesson 4)."}
    ]},
    {id:"e2u19-l6-x3", after:2, type:"sort", q:"Which part of the civic voluntarism model does each reason for not voting fit?", buckets:["Can’t (resources)","Don’t want to (engagement)","Nobody asked (recruitment)"], items:[
      {t:"Lin can’t take time off work on voting day", b:0, why:"Time is a resource."},
      {t:"Tomás finds the forms and instructions confusing", b:0, why:"Civic skills are resources."},
      {t:"Fatima feels her vote can’t make a difference", b:1, why:"Feeling effective is part of engagement."},
      {t:"Kenji has no interest in politics", b:1, why:"Interest is part of engagement."},
      {t:"Sione’s friends, family and coworkers never discuss elections", b:2, why:"Nobody in his networks invites him to take part."},
      {t:"No party or group contacts Ana before the vote", b:2, why:"Being asked by parties or groups is recruitment."}
    ]},
    {id:"e2u19-l6-x4", after:3, type:"mcq", q:"Two neighboring countries are similar, but Country A has enforced compulsory voting and automatic registration, while Country B has neither. What would you expect?", options:[
      {t:"Higher turnout in Country A", ok:true, why:"Right. Both rules are linked with higher turnout, and enforced compulsory voting has the largest effect."},
      {t:"Higher turnout in Country B", why:"Both rules in A tend to raise turnout, not lower it."},
      {t:"No difference, because turnout depends only on interest", why:"Interest matters, but rules have large effects too."},
      {t:"Lower turnout in A, because people resent being forced", why:"Some people may resent it, but countries with enforced compulsory voting usually have much higher turnout."}
    ]},
    {id:"e2u19-l6-x5", after:4, type:"spot", q:"Tap the claims in this opinion piece that go **beyond the evidence** in this lesson.", ask:"goes beyond the evidence", parts:[
      {t:"Turnout fell from 72% to 61% in our country over twenty years.", flag:false, why:"This is a factual claim that can be checked, if the figures use the same denominator."},
      " ",
      {t:"This proves that young people today are lazy.", flag:true, why:"The lesson gives many reasons people don’t vote: lack of time, feeling unrepresented, nobody asking. “Lazy” is an insult, not an explanation backed by evidence."},
      " ",
      {t:"Studies in many countries find that people who voted once are more likely to vote again.", flag:false, why:"This matches the research on voting as a habit."},
      " ",
      {t:"Compulsory voting would solve every problem of our democracy.", flag:true, why:"Compulsory voting raises turnout. But nothing shows it solves every problem, and some people object to it because they value the freedom not to vote."}
    ]},
    {id:"e2u19-l6-x6", after:5, type:"explain", q:"Explain how Riker and Ordeshook’s “D” term helps solve the paradox of voting, and give one criticism of it.", size:"2–4 sentences", model:"Downs’s puzzle is that the chance of one vote deciding the result is tiny, so the costs of voting seem bigger than the benefits. Riker and Ordeshook added D: the satisfaction of doing your duty, supporting democracy or your side, and being seen as a good citizen. If D is large enough, voting makes sense. Critics say adding a feeling can explain any choice, so the model risks explaining nothing.", points:["Explains the original puzzle (tiny chance, real costs)","Defines D as duty or satisfaction from voting","Gives a criticism (it can explain anything)"]}
   ],
   apply:{intro:"Look at turnout data as a researcher would. Your own voting choices stay private.", tasks:[
     {t:"Read turnout data", how:["Open International IDEA’s Voter Turnout Database and choose a country.","Note the turnout in its last three elections for parliament. Note whether each figure divides by registered voters or by everyone of voting age.","Note whether the country has compulsory voting."], write:"Country… Election years and turnout… Denominator used… Compulsory voting?…"},
     {t:"Map the reasons", how:["Think of three people you know (or characters from a book or film) who vote often, sometimes or never. Don’t ask them anything personal; use what you already know or imagine.","For each, write which parts of the civic voluntarism model (can, want, asked) might explain the pattern.","Write one rule change that might make a difference for one of them."], write:"Person 1… Person 2… Person 3… One rule change…"}
   ], proof:"Turnout figures for one country, with what they divide by. Also short notes on three cases, using the civic voluntarism model."},
   read:[{book:"ospol", where:"Chapter 8, Section 8.5 “What Are Elections and Who Participates?” and Chapter 5, Section 5.1 “What Is Political Participation?”", note:"Read them after this lesson. They compare turnout in many democracies and explain the main reasons for low turnout in the United States."}]
  },
  /* ===================== LESSON 7 · Parties ===================== */
  {id:"e2u19-l7", title:"Political parties and party systems", minutes:80,
   hook:{q:"Two parliaments both have 5 parties. In Parliament 1 the seat shares are 40%, 30%, 20%, 7% and 3%. In Parliament 2 they are 85%, 6%, 4%, 3% and 2%. How many parties “really” compete in each?", options:["5 in both: count the parties","About 3.4 in Parliament 1 and about 1.4 in Parliament 2","2 in both: only the top two matter","It can’t be measured"], answer:1, reveal:"**About 3.4 and about 1.4.** Counting parties is misleading when one party is huge. Political scientists use the **effective number of parties**, which counts big parties more than small ones. Parliament 2 is close to a one-party-dominant system. This lesson explains what parties do, why voters choose them, and how to describe a party system."},
   goals:[
     "Define a political party and name five things parties do",
     "Explain how social cleavages shaped party systems, and how parties have changed",
     "Explain party identification and other reasons voters choose a party",
     "Classify party systems and calculate the effective number of parties"
   ],
   learn:[
    {h:"What parties do", body:[
      {lead:"Imagine an election with 400 candidates and no parties. Each candidate has their own ideas, and none of them has promised to work with anyone else."},
      "Voters would need to study hundreds of people. Once elected, the winners would have to build a new majority for every single law. **[[political-party|Political parties]]** solve these problems. A political party is an organized group that puts forward candidates for public office under a shared name. It tries to win power so that it can carry out its program.",
      "Political scientists list several things parties do:",
      {list:[
        "**Bring interests together.** A party combines many groups’ demands into one program. This is called **interest aggregation**.",
        "**Recruit and train leaders.** Most ministers and presidents start in party politics.",
        "**Give voters a shortcut.** A party label tells voters roughly what a candidate stands for, without studying each one.",
        "**Organize government and opposition.** Parties build majorities in parliament, and the parties out of power check and criticize those in power.",
        "**Link citizens and the state.** Members, campaigns and local offices connect ordinary people with decision makers."
      ]},
      {key:"Parties turn many individual politicians and demands into a small number of choices that voters can compare."},
      {h:"Your turn 1"},
      "Think of any party anywhere, past or present, from news or history. In your notes, write one example of it doing two of the five jobs above. Describe what it did, not whether you agree with it. The answer is at the start of the next part."
    ]},
    {h:"Where parties come from", body:[
      "**Answer to Your turn 1.** Answers will vary. Good examples: a party’s members vote to choose candidates (recruiting leaders). A party writes a program with demands from farmers and city workers (bringing interests together). Two parties agree to form a coalition (organizing government).",
      "Why do some countries have parties based on religion, others on region and others on class? In 1967, Seymour Martin Lipset and Stein Rokkan argued that European party systems grew out of deep conflicts in society, which they called **[[social-cleavage|cleavages]]**. They named four:",
      {table:[["Cleavage","The conflict"],["Center and periphery","The national capital against regions with their own language, culture or history"],["State and church","Who controls schools, marriage and moral rules"],["Land and industry","Farmers and rural areas against cities, industry and trade"],["Owners and workers","Employers against workers, over wages, rights and welfare"]]},
      "Lipset and Rokkan also argued that these divisions “froze” after most men got the vote. The party systems they created then lasted for decades. Outside Europe, other cleavages often matter more: ethnicity, language, caste, region, or the fight for independence. Many researchers now add newer divisions, such as education and values, or big cities against rural areas.",
      "Parties have also changed shape. Early **mass parties** had many members, their own newspapers and clubs, and close ties to one social group. In 1966, Otto Kirchheimer described a newer **catch-all party** that tries to win votes from many groups, with a less sharp ideology and a stronger focus on its leader. In 1995, Richard Katz and Peter Mair described **cartel parties** that depend more on state funding and less on members."
    ]},
    {h:"Why voters choose a party", body:[
      "Researchers have offered several explanations of how people vote. Most now combine them.",
      {list:[
        "**Social groups:** people vote with others who share their class, religion, region or ethnicity.",
        "**[[party-identification|Party identification]]:** Angus Campbell and others wrote *The American Voter* (1960). They found that many voters feel a lasting tie to a party, often learned in the family. This attachment works like a lens: it colors how people see candidates and issues.",
        "**Issues:** voters compare parties’ positions on the questions they care about most.",
        "**Retrospective voting:** voters judge the government’s record. In his 1981 book, Morris Fiorina described it as looking back at results. When the economy does well, the governing party often gains; when it does badly, it often loses.",
        "**Leaders:** voters react to the people at the top, especially on television and social media."
      ]},
      "Since the 1970s, researchers have found that in many democracies fewer people feel a strong, lasting tie to one party. This is called **dealignment**. More voters switch parties between elections, and new parties can grow quickly.",
      {ex:"Ana has voted for the same party all her life, as her parents did. This year the economy is weak, and she says the government “has not delivered”. She still votes for her party, which is in government, but she feels unsure.\n\nStep 1: Lifelong loyalty learned at home: **party identification**.\nStep 2: Judging the government by the economy: **retrospective voting**.\nStep 3: Her choice: party identification was stronger this time.\n\nIf her doubts continue, she might switch next time: that is how dealignment shows up in one voter. A common mistake is to treat these theories as rivals. Several can act on the same person.", label:"Worked example: two theories in one voter"},
      {h:"Your turn 2"},
      "Which explanation fits each voter best? Write your answers in your notes. (1) Kenji votes against the government because unemployment rose. (2) Priya chooses the party with the strongest plan for clean air, the issue she cares most about. (3) Tomás votes for the party that most people in his farming region support. The answers are at the start of the next part."
    ]},
    {h:"Party systems", body:[
      "**Answers to Your turn 2.** (1) Kenji: **retrospective voting**. (2) Priya: **issue voting**. (3) Tomás: **social group voting**, here based on region and work.",
      "A **[[party-system|party system]]** is the pattern of parties that compete in a country: how many there are, how big they are, and how they relate to each other. Political scientists use a scale like this:",
      {fig:'<svg viewBox="0 0 340 344"><rect class="d-rose" x="10" y="10" width="320" height="66" rx="10" stroke-width="2"/><text x="22" y="34">One-party state</text><text class="s" x="22" y="54">Only one party is legally allowed</text><rect class="d-gold" x="10" y="86" width="320" height="76" rx="10" stroke-width="2"/><text x="22" y="110">Dominant-party system</text><text class="s" x="22" y="130">Others compete, but one party</text><text class="s" x="22" y="148">wins again and again for decades</text><rect class="d-lup" x="10" y="172" width="320" height="76" rx="10" stroke-width="2"/><text x="22" y="196">Two-party system</text><text class="s" x="22" y="216">Two large parties take turns;</text><text class="s" x="22" y="234">small parties win few seats</text><rect class="d-sage" x="10" y="258" width="320" height="76" rx="10" stroke-width="2"/><text x="22" y="282">Multiparty system</text><text class="s" x="22" y="302">Three or more parties matter;</text><text class="s" x="22" y="320">coalitions are common</text></svg>', alt:"Four boxes from top to bottom. One-party state: only one party is legally allowed. Dominant-party system: others compete, but one party wins again and again for decades. Two-party system: two large parties take turns, and small parties win few seats. Multiparty system: three or more parties matter, and coalitions are common.", cap:"A scale of party systems, from no competition to many competing parties."},
      "In a **[[dominant-party-system|dominant-party system]]**, elections are competitive on paper, but one party keeps winning for a long time. In Mexico, the PRI and the parties before it held the presidency from 1929 to 2000. In Japan, the Liberal Democratic Party governed without a break from 1955 to 1993. International Studies, Unit 4 calls this the [[1955-system|1955 system]]. In India, the Congress party won every national election from independence until 1977. The Indian political scientist Rajni Kothari (1964) called this pattern the “Congress system”: one large party held many groups and factions inside it, and opposition parties worked mainly by pressuring it. A dominant party can win because voters prefer it, because the field is tilted, or both.",
      "In a **[[two-party-system|two-party system]]**, two large parties alternate in power. In a **[[multiparty-system|multiparty system]]**, three or more parties win large shares, and governments are often coalitions. Giovanni Sartori (1976) described two kinds of multiparty system. In **moderate** ones, the parties are fairly close and cooperate. In **polarized** ones, large parties at both ends reject the system itself.",
      "Counting parties needs care, because tiny parties shouldn’t count as much as big ones. Markku Laakso and Rein Taagepera (1979) proposed the **[[effective-number-of-parties|effective number of parties]]**: square each party’s share (as a decimal), add the squares, and divide 1 by the total.",
      {ex:"Seat shares: 40%, 30%, 20% and 10%.\n\nStep 1: Write as decimals: 0.4, 0.3, 0.2, 0.1.\nStep 2: Square each: 0.16, 0.09, 0.04, 0.01.\nStep 3: Add: 0.16 + 0.09 + 0.04 + 0.01 = 0.30.\nStep 4: Divide 1 by the total: 1 ÷ 0.30 = **3.33**.\n\nSo this parliament behaves like one with about 3.3 equal-sized parties. A common mistake is to square the percentages (1,600 + 900…) instead of the decimals.", label:"Worked example: the effective number of parties"}
    ]},
    {h:"The limits of parties", body:[
      "Parties face criticism and change. In many older democracies, fewer people have joined parties since the 1980s. Ingrid van Biezen, Peter Mair and Thomas Poguntke studied 27 European democracies in 2012. Membership had fallen in most of them. Trust in parties is low in many surveys.",
      "Critics say parties can become closed groups that care more about winning than about citizens. They also say rich donors gain too much influence through party money. [[populism|Populist]] movements often say they speak for “the people” against established parties. International Studies, Unit 23 discusses populism. Supporters of parties reply that democracy can’t work at a large scale without them: something must turn millions of opinions into a few clear choices.",
      {h:"Your turn 3"},
      "A parliament has seat shares of 50%, 45% and 5%. In your notes, calculate the effective number of parties, and say which kind of party system it looks like. Then write one reason why the small party might still matter."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3.** 0.5² + 0.45² + 0.05² = 0.25 + 0.2025 + 0.0025 = 0.455. 1 ÷ 0.455 = **about 2.2**. It looks like a two-party system. The small party might still matter. With exactly 50% of seats, the largest party has no clear majority, so it may need the small party’s votes to pass laws."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["The number of parties on the ballot tells you the party system.","Size matters. The effective number of parties counts big parties more than small ones."],["A dominant party must be cheating.","It may be, or voters may really prefer it. Look at the conditions of competition."],["Voters choose only by thinking about issues.","Party loyalty, social groups, the government’s record and leaders all matter, often at the same time."],["Parties are the same everywhere.","They grew from different cleavages and have changed from mass parties to catch-all and cartel parties."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["political-party","social-cleavage","party-identification","party-system","dominant-party-system","two-party-system","multiparty-system","effective-number-of-parties"]}
    ]}
   ],
   try:[
    {id:"e2u19-l7-x1", after:0, type:"match", q:"Match each activity with the party job it shows.", pairs:[
      ["A party writes one program that includes farmers’, teachers’ and small-business owners’ demands","Bringing interests together","Combining many demands into one program is interest aggregation."],
      ["A party runs training for people who want to stand for local council","Recruiting and training leaders","Parties prepare future office-holders."],
      ["A voter picks a candidate she knows nothing about because of the party label","Giving voters a shortcut","The label tells her roughly what the candidate stands for."],
      ["Opposition members question ministers about a failed project","Organizing government and opposition","Parties out of power check those in power."]
    ]},
    {id:"e2u19-l7-x2", after:1, type:"mcq", q:"In a country, one party draws most of its votes from a region with its own language, and calls for more powers for that region. Which of Lipset and Rokkan’s cleavages does this show?", options:[
      {t:"Center and periphery", ok:true, why:"Right. A region with its own language and identity against the national center is the classic center–periphery cleavage."},
      {t:"Owners and workers", why:"That cleavage is about class and wages, not region and language."},
      {t:"State and church", why:"That cleavage is about religion and its role in public life."},
      {t:"Land and industry", why:"That cleavage is about farms against cities. This case is about language and regional identity."}
    ]},
    {id:"e2u19-l7-x3", after:2, type:"sort", q:"Which explanation of voting fits each statement best?", buckets:["Party identification","Retrospective voting","Social group voting"], items:[
      {t:"“My family has always supported this party, and so do I.”", b:0, why:"A lasting attachment, often learned at home."},
      {t:"“I’ve always felt like one of them.”", b:0, why:"A feeling of belonging to the party is party identification."},
      {t:"“Prices rose a lot under this government, so I’m voting against it.”", b:1, why:"Judging the government by its record."},
      {t:"“The schools improved in the last five years; they deserve another term.”", b:1, why:"Looking back at results."},
      {t:"“Everyone in our religious community votes for this party.”", b:2, why:"Voting with a group that shares your religion."},
      {t:"“People in my town, workers like me, back this party.”", b:2, why:"Voting with a class and local group."}
    ]},
    {id:"e2u19-l7-x4", after:3, type:"number", q:"A parliament has seat shares of 60%, 25% and 15%. What is the effective number of parties? (Round to 2 decimal places.)", answer:2.25, tol:0.02, unit:"parties", why:"Squares of the decimals: 0.6² = 0.36, 0.25² = 0.0625, 0.15² = 0.0225. Total = 0.445. 1 ÷ 0.445 = **2.25** (to 2 decimal places).", wrongs:[
      {v:3, tol:0.01, why:"3 is the number of parties. The effective number counts the big party more, so it is smaller."},
      {v:0.445, tol:0.001, why:"0.445 is the sum of the squares. Divide 1 by it."},
      {v:1.67, tol:0.02, why:"This is 1 ÷ 0.6, using only the largest party. Include all three squared shares."}
    ], hint2:"Square each share as a decimal, add the squares, then divide 1 by the total."},
    {id:"e2u19-l7-x5", after:3, type:"mcq", q:"In an invented country, opposition parties are legal and win seats, but the same party has won every national election for 40 years. Which type of party system is this?", options:[
      {t:"A dominant-party system", ok:true, why:"Right. Others compete, but one party keeps winning for decades."},
      {t:"A one-party state", why:"In a one-party state, other parties are not allowed. Here they are legal and win seats."},
      {t:"A two-party system", why:"In a two-party system, two parties take turns in power."},
      {t:"A polarized multiparty system", why:"That needs several large parties that share or change power. Here one party always wins."}
    ]},
    {id:"e2u19-l7-x6", after:5, type:"explain", q:"Explain why the effective number of parties can be more useful than simply counting the parties in parliament. Use an example.", size:"2–4 sentences", model:"Simply counting gives every party the same weight, so a party with one seat counts as much as a party with half the seats. The effective number squares each party’s share, so big parties count much more. For example, a parliament with shares of 85%, 6%, 4%, 3% and 2% has five parties but an effective number of only about 1.4. That shows it works almost like a one-party-dominant system.", points:["Says a simple count treats tiny and large parties the same","Explains that the measure weights parties by size","Gives an example with numbers"]}
   ],
   apply:{intro:"Describe a real party system using public data. Describe; don’t rate any party.", tasks:[
     {t:"Describe one party system", how:["Choose a country and find the seat shares of each party in its national legislature after the last election. IPU Parline or the parliament’s own website lists them.","Calculate the effective number of parties.","Decide which kind of party system it looks like, and whether the government is one party or a coalition."], write:"Country and election year… Seat shares… Effective number of parties… Type of party system… Single-party or coalition government…"},
     {t:"Find a cleavage", how:["For the same country, read a neutral overview of its parties, such as an encyclopedia entry.","Find one social division that seems to shape its parties (region, language, religion, class, city and countryside, education…).","Write how you would check whether the division really affects voting (for example, results by region)."], write:"The division… Which parties it seems to shape… How to check it…"}
   ], proof:"An effective number of parties from real seat shares, and the type of party system. Also one social cleavage, with a way to check it."},
   read:[{book:"ospol", where:"Chapter 8, Sections 8.3 “Political Parties” and 8.4 “What Are the Limits of Parties?”", note:"Read them after this lesson. They describe what parties do and their weaknesses."}]
  },
  /* ===================== LESSON 8 · Interest groups ===================== */
  {id:"e2u19-l8", title:"Interest groups and lobbying", minutes:75,
   hook:{q:"A trade rule raises the price of a food by a tiny amount for 50 million shoppers, and earns 500 producers a lot of money. Which side is more likely to organize and lobby about the rule?", options:["The 50 million shoppers, because there are more of them","The 500 producers, because each one has much more at stake","Both equally","Neither: people don’t lobby about prices"], answer:1, reveal:"**The 500 producers.** Each shopper loses only a little, so few will spend time fighting the rule. Each producer gains a lot, and a small group can organize more easily. The economist Mancur Olson explained this pattern in 1965. This lesson explains how interest groups form, how they try to influence decisions, and how countries regulate lobbying."},
   goals:[
     "Define an interest group and name the main kinds",
     "Explain why some groups organize more easily than others (Olson), with a worked example",
     "Describe insider and outsider strategies and the main channels of lobbying",
     "Compare pluralism and corporatism, and describe how countries regulate lobbying"
   ],
   learn:[
    {h:"Influence without running for office", body:[
      {lead:"Parties want to win elections. Many other groups want something different: to shape what the winners decide."},
      "An **[[interest-group|interest group]]** is an organized group that tries to influence public decisions without putting forward its own candidates for office. That last part is what separates it from a political party. Interest groups are also called pressure groups or advocacy groups.",
      "There are many kinds:",
      {table:[["Kind","Examples (generic)"],["Business","Chambers of commerce, associations of manufacturers or farmers"],["Labor","Trade unions, federations of unions"],["Professional","Associations of doctors, lawyers or teachers"],["Cause or public interest","Environmental, human rights, consumer or anti-poverty groups; many are [[ngo|NGOs]]"],["Identity and community","Groups for women, minorities, older people, people with disabilities, religious communities"],["Governments","Associations of cities or regions that lobby the national government"]]},
      "Some writers separate two kinds. **Sectional** groups defend their own members’ interests, like a farmers’ union. **Cause** groups work for a goal that is not mainly for their members, like a group for clean rivers.",
      {key:"Interest groups bring information and demands to decision makers between elections. Whether they help or harm democracy depends on who gets heard."},
      {h:"Your turn 1"},
      "In your notes, list three interest groups you have heard of, in any country. For each, write its kind (from the table) and whether it is sectional or a cause group. Describe them neutrally. The answer is at the start of the next part."
    ]},
    {h:"Why some groups organize and others don’t", body:[
      "**Answer to Your turn 1.** Answers will vary. For example, a national nurses’ association is professional and sectional; an environmental group campaigning for a national park is a cause group. Some groups mix both.",
      "In *The Logic of Collective Action* (1965), the economist Mancur Olson asked why some interests are well organized and others are not. His answer uses two ideas from the International Relations primer: the [[collective-action-problem|collective action problem]] and the [[free-rider|free rider]].",
      "If a group wins a change in the law, everyone who shares the interest benefits, whether or not they helped. So each person is tempted to let others do the work. The bigger the group, and the smaller each person’s stake, the stronger this temptation.",
      {ex:"A trade rule raises the price of sugar by 0.10 (in any currency) per kilogram. 50,000,000 shoppers each buy 20 kilograms a year. 500 producers share the gain.\n\nStep 1: Cost to each shopper = 0.10 × 20 = **2 a year**.\nStep 2: Total cost to all shoppers = 2 × 50,000,000 = 100,000,000.\nStep 3: If producers receive that amount, the gain for each = 100,000,000 ÷ 500 = **200,000 a year**.\n\nA shopper won’t spend an evening fighting a cost of 2 a year. A producer gaining 200,000 will pay lobbyists. So the small, concentrated group is better organized than the large, scattered one. A common mistake is to think the bigger group must be stronger.", label:"Worked example: concentrated gains, scattered costs (invented numbers)"},
      "Olson’s solution: groups offer **selective incentives**, benefits that only members receive. A union may offer legal advice; a professional association may offer training, insurance or a journal. People join for these, and the political work is paid for along the way.",
      "Critics note that many large cause groups exist anyway, because people also join out of belief, identity or anger. New technology has also made it cheaper to organize. Olson’s idea still explains a lot about **who is easy to organize**."
    ]},
    {h:"How groups seek influence", body:[
      "**[[lobbying|Lobbying]]** means communicating with officials, such as legislators, ministers or civil servants, to influence a decision. The word comes from the lobbies, or halls, of parliaments, where people waited to speak to members. Lobbying can be done by a group’s own staff or by paid professional lobbyists.",
      "Researchers often separate two strategies. The British political scientist Wyn Grant called the groups that use them **insider** and **outsider** groups:",
      {fig:'<svg viewBox="0 0 340 286"><defs><marker id="e2u19l8m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="40" y="10" width="200" height="50" rx="10" stroke-width="2"/><text x="140" y="32" text-anchor="middle">Decision makers</text><text class="s" x="140" y="50" text-anchor="middle">ministers, legislators</text><rect class="d-lup" x="190" y="84" width="140" height="40" rx="10" stroke-width="2"/><text x="260" y="109" text-anchor="middle">Public opinion</text><rect class="d-sage" x="10" y="150" width="150" height="126" rx="10" stroke-width="2"/><text x="20" y="172">Insider route</text><text class="s" x="20" y="194">private meetings</text><text class="s" x="20" y="212">expert evidence</text><text class="s" x="20" y="230">advisory committees</text><text class="s" x="20" y="248">formal consultations</text><rect class="d-gold" x="180" y="150" width="150" height="126" rx="10" stroke-width="2"/><text x="190" y="172">Outsider route</text><text class="s" x="190" y="194">media campaigns</text><text class="s" x="190" y="212">petitions</text><text class="s" x="190" y="230">public events</text><text class="s" x="190" y="248">court cases</text><path class="d-ink" d="M85 148L100 66" stroke-width="2" marker-end="url(#e2u19l8m)"/><path class="d-ink" d="M255 148V130" stroke-width="2" marker-end="url(#e2u19l8m)"/><path class="d-ink" d="M230 82L205 66" stroke-width="2" marker-end="url(#e2u19l8m)"/></svg>', alt:"Decision makers at the top. On the left, the insider route goes straight to them: private meetings, expert evidence, advisory committees, formal consultations. On the right, the outsider route goes through media campaigns, petitions, public events and court cases to public opinion, which then puts pressure on decision makers.", cap:"Insiders talk to decision makers directly. Outsiders try to change public opinion, which then puts pressure on decision makers."},
      {list:[
        "**Insider strategies:** private meetings with officials, giving them facts and figures, joining expert groups that advise them, and answering their requests for views. Officials often value good information.",
        "**Outsider strategies:** media campaigns, petitions, public events, legal action in the courts. These try to change public opinion so that officials feel pressure."
      ]},
      "Many groups use both. Money can also matter: in some countries groups may give to campaigns or parties, within legal limits that vary a lot between countries.",
      "Two worries come up often. The **revolving door** means people moving between government jobs and lobbying jobs. They take contacts and inside knowledge with them. **Regulatory capture** means a regulator that ends up serving the industry it is supposed to control. The economist George Stigler developed this idea in 1971.",
      {h:"Your turn 2"},
      "In your notes, sort these actions into **insider** or **outsider** strategies. (1) A doctors’ association sends data to a ministry’s consultation. (2) A residents’ group collects 30,000 signatures on a petition. (3) An industry association joins an official advisory committee. (4) A consumer group takes a company to court. The answers are at the start of the next part."
    ]},
    {h:"Pluralism and corporatism", body:[
      "**Answers to Your turn 2.** (1) Insider. (2) Outsider. (3) Insider. (4) Outsider: courts are a public route, outside the private channels to officials.",
      "How should we judge interest groups overall? Two classic views give different pictures.",
      "**[[interest-group-pluralism|Pluralism]]** sees politics as open competition among many groups. In *Who Governs?* (1961), Robert Dahl studied one American city and argued that different groups won on different issues, so no single elite controlled everything. In this view, groups help democracy: they carry information and let citizens be heard between elections.",
      "Critics answered that the competition is unequal. In *The Semisovereign People* (1960), E. E. Schattschneider wrote that “the flaw in the pluralist heaven is that the heavenly chorus sings with a strong upper-class accent”. Groups with money, education and contacts are heard more, as Olson’s logic also suggests.",
      "**[[corporatism|Corporatism]]** (sometimes called neo-corporatism) is a different pattern. Philippe Schmitter analyzed it in 1974. A few large “peak” organizations, usually one for employers and one for workers, negotiate with the government. They bargain over wages, welfare and economic policy. Austria, the Nordic countries and the Netherlands are often given as examples. Supporters say it builds agreement and stability. Critics say it shuts out groups that are not at the table, such as the unemployed or small businesses.",
      {table:[["","Pluralism","Corporatism"],["Number of groups","Many, competing","A few peak organizations"],["Relationship with government","Groups lobby from outside","Groups negotiate with the government"],["Main worry","Unequal resources","Groups left out of the deal"]]}
    ]},
    {h:"Regulating lobbying", body:[
      "Lobbying is legal in most democracies, and many rules try to make it open and fair. Common tools include:",
      {list:[
        "**Lobbying registers:** lobbyists must register and report whom they meet and what they want. Examples include the United States’ Lobbying Disclosure Act of 1995 and the European Union’s Transparency Register.",
        "**Cooling-off periods:** former officials must wait before lobbying their old colleagues, to slow the revolving door.",
        "**Published meeting records:** ministers publish lists of their meetings with outside groups.",
        "**Limits and disclosure for political donations**, which vary widely between countries."
      ]},
      "The OECD, an organization of mostly high-income countries, adopted principles for transparency and integrity in lobbying in 2010 and revised them in 2024. Supporters of lobbying argue that it gives officials useful knowledge and lets affected people be heard. Critics argue that it gives well-funded interests an advantage. Most rules try to keep the first and limit the second.",
      {h:"Your turn 3"},
      "Read this invented case. In 3 sentences, write (1) which ideas from this lesson it shows, (2) one argument that the meetings were useful, and (3) one rule that could make such meetings more open.",
      {ex:"A ministry is writing new rules for food labels. Over six months, officials meet a food industry association 14 times and a consumer group twice. The consumer group says it had “no time and no staff” to ask for more meetings.", label:"Your turn 3: a case"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The case shows insider lobbying and Olson’s point that concentrated, well-funded interests organize more easily than scattered ones (consumers). The meetings may have been useful because industry knows how labels are made and what changes cost. A register that publishes every meeting and its topic would let the public see the imbalance; a formal public consultation would give other groups a fair chance."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Interest groups and parties are the same.","Parties put forward candidates. Interest groups try to influence decisions without running for office."],["Lobbying is always corruption.","Lobbying is legal communication with officials. Bribery is a crime. The debate is about fair access and openness."],["The bigger the group, the more powerful it is.","Large, scattered groups are often harder to organize than small groups with a lot at stake."],["Only business lobbies.","Unions, professions, charities, cities and cause groups lobby too, with very different resources."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["interest-group","lobbying","collective-action-problem","free-rider","interest-group-pluralism","corporatism"]}
    ]}
   ],
   try:[
    {id:"e2u19-l8-x1", after:0, type:"sort", q:"Is each organization a **political party** or an **interest group**?", buckets:["Political party","Interest group"], items:[
      {t:"Puts forward candidates for parliament under its own name", b:0, why:"Seeking office through elections makes it a party."},
      {t:"Forms a government after winning a majority of seats", b:0, why:"Only parties (or their members) win seats and form governments."},
      {t:"A teachers’ union that asks the ministry for smaller classes", b:1, why:"It seeks influence without running candidates."},
      {t:"A river-protection group that runs a media campaign", b:1, why:"A cause group using an outsider strategy."},
      {t:"An association of cities asking for more road funding", b:1, why:"Governments can be interest groups too, when they lobby other levels."}
    ]},
    {id:"e2u19-l8-x2", after:1, type:"number", q:"A rule raises the price of rice by 0.05 per kilogram. Each of 40,000,000 shoppers buys 60 kilograms a year. What does the rule cost **each shopper** per year?", answer:3, tol:0.001, unit:"a year", why:"0.05 × 60 = **3** a year per shopper. (In total, 3 × 40,000,000 = 120,000,000.) The cost per person is small, so few shoppers will organize against it.", wrongs:[
      {v:120000000, tol:0, why:"That is the total cost to all shoppers. The question asks about each one."},
      {v:0.05, tol:0.001, why:"That is the extra price per kilogram. Multiply by 60 kilograms."},
      {v:30, tol:0.01, why:"This uses 0.5 instead of 0.05: a decimal slip. 0.05 × 60 = 3."}
    ], hint2:"Multiply the extra price per kilogram by the kilograms each shopper buys."},
    {id:"e2u19-l8-x3", after:1, type:"mcq", q:"A farmers’ association offers members cheap insurance and a monthly market report. According to Olson, why does it do this?", options:[
      {t:"These are selective incentives: benefits only members get. They help solve free riding.", ok:true, why:"Right. People join for the private benefits, and their fees also pay for lobbying."},
      {t:"Because the law requires every association to sell insurance and market reports to its members", why:"There is no such general rule. Olson explains it as a way to attract members."},
      {t:"To win seats in parliament", why:"Interest groups don’t run candidates."},
      {t:"Because large groups never have free riders", why:"Olson argued the opposite: large groups have the biggest free-rider problems."}
    ]},
    {id:"e2u19-l8-x4", after:2, type:"match", q:"Match each term with its example.", pairs:[
      ["Insider strategy","A business association sends data to an official consultation","Working through direct channels to officials."],
      ["Outsider strategy","An environmental group organizes a public petition","Trying to change public opinion to create pressure."],
      ["Revolving door","A former minister becomes a lobbyist for the industry she regulated","Moving between government and lobbying jobs."],
      ["Regulatory capture","A safety agency starts making rules that mainly suit the companies it inspects","The regulator serves the regulated industry."]
    ]},
    {id:"e2u19-l8-x5", after:3, type:"mcq", q:"In an invented country, the government meets one national employers’ federation and one national union federation every two years. Together they agree on wage guidelines and pension changes. Which model does this describe?", options:[
      {t:"Corporatism", ok:true, why:"Right. A few peak organizations negotiate policy with the government."},
      {t:"Pluralism", why:"Pluralism pictures many groups competing from outside, not a few partners at a table."},
      {t:"Regulatory capture", why:"Capture means a regulator serving an industry. Here, employers and workers bargain together."},
      {t:"A dominant-party system", why:"That is a type of party system, not a way of including interest groups."}
    ]},
    {id:"e2u19-l8-x6", after:5, type:"explain", q:"Explain Schattschneider’s criticism of pluralism, and connect it to Olson’s argument.", size:"2–4 sentences", model:"Pluralists such as Dahl argued that many groups compete and none dominates. Schattschneider replied that the “heavenly chorus” of groups “sings with a strong upper-class accent”: groups with money, education and contacts are heard more. Olson’s logic supports this, because small groups with a lot at stake organize more easily than large groups with scattered interests, such as consumers or the poor.", points:["States the pluralist claim (many competing groups)","Explains Schattschneider’s point about unequal voices","Links it to Olson’s small-group advantage or free riding"]}
   ],
   apply:{intro:"Look at how lobbying is made visible. You only read public records; you don’t contact anyone.", tasks:[
     {t:"Search a lobbying register", how:["Find a public lobbying register. Examples: the EU Transparency Register, a national register, or a ministry’s list of meetings.","Choose one topic, such as health, energy, food or technology. Look at which groups are registered or met officials.","Sort them into the kinds in this lesson (business, labor, professional, cause…)."], write:"Register used… Policy area… Organizations and their kinds… What the register does and doesn’t tell you…"},
     {t:"Spot the incentives", how:["Choose an association you know of (a union, professional body, hobby club or consumer group).","Look at its website. List what it offers members only (selective incentives) and what it does that helps non-members too.","Write one sentence on how Olson would explain its membership."], write:"Association… Benefits for members only… Work that helps everyone… Olson’s explanation…"}
   ], proof:"A short list of groups from a real lobbying register, sorted by kind. Also notes on what one association offers its members only."},
   read:[{book:"ospol", where:"Chapter 8, Sections 8.1 “What Is an Interest Group?” and 8.2 “What Are the Pros and Cons of Interest Groups?”", note:"Read them after this lesson. Chapter 6, Section 6.4 “Collective Action Problems: The Problem of Incentives” adds more on Olson."}]
  },
  /* ===================== LESSON 9 · Participation and movements ===================== */
  {id:"e2u19-l9", title:"Beyond voting: participation, protest and social movements", minutes:75,
   hook:{q:"Researchers Erica Chenoweth and Maria Stephan studied major campaigns from 1900 to 2006 that tried to remove a government or win independence. How did nonviolent campaigns compare with violent ones?", options:["Violent campaigns succeeded far more often","They succeeded about equally often","Nonviolent campaigns succeeded more than twice as often","Neither kind ever succeeded"], answer:2, reveal:"**Nonviolent campaigns were more than twice as likely to succeed**, according to their book *Why Civil Resistance Works* (2011). Researchers still debate why, and Chenoweth later reported that success became less common in the 2010s. This lesson looks at the many ways people take part in politics beyond voting, including social movements, and at what research says about their effects."},
   goals:[
     "Define political participation and civic engagement, and classify forms of participation",
     "Explain what a social movement is, using Tilly’s idea of a repertoire of contention",
     "Summarize the main explanations of why movements rise",
     "Describe what research says about the results of movements, and newer ways to take part, such as citizens’ assemblies"
   ],
   learn:[
    {h:"Many ways to take part", body:[
      {lead:"Voting happens once every few years. Politics goes on every day."},
      "**[[political-participation|Political participation]]** means things ordinary people do to influence government, its decisions or who holds power. Voting is the most common form, but there are many others. **[[civic-engagement|Civic engagement]]** is a wider idea. It means working with others to improve community life, with or without government. Cleaning a local park with neighbors is civic engagement; asking the city council for a new park is also political participation.",
      "In the 1970s, Samuel Barnes, Max Kaase and others compared how people take part in several countries. Their study, *Political Action*, came out in 1979. It separated **conventional** forms, such as voting and contacting officials, from **unconventional** forms, such as petitions and demonstrations. Today, many “unconventional” forms are ordinary in many countries.",
      {fig:'<svg viewBox="0 0 340 330"><text x="170" y="18" text-anchor="middle" class="s">Through official channels</text><text x="170" y="322" text-anchor="middle" class="s">Outside official channels</text><rect class="d-sage" x="10" y="28" width="156" height="134" rx="10" stroke-width="2"/><text x="20" y="50">Alone</text><text class="s" x="20" y="72">voting</text><text class="s" x="20" y="90">contacting an official</text><text class="s" x="20" y="108">answering a</text><text class="s" x="20" y="124">consultation</text><rect class="d-lup" x="174" y="28" width="156" height="134" rx="10" stroke-width="2"/><text x="184" y="50">With others</text><text class="s" x="184" y="72">campaigning for a party</text><text class="s" x="184" y="90">citizens’ assembly</text><text class="s" x="184" y="108">participatory</text><text class="s" x="184" y="124">budgeting</text><rect class="d-gold" x="10" y="170" width="156" height="134" rx="10" stroke-width="2"/><text x="20" y="192">Alone</text><text class="s" x="20" y="214">signing a petition</text><text class="s" x="20" y="232">boycotting a product</text><text class="s" x="20" y="250">posting about an</text><text class="s" x="20" y="266">issue online</text><rect class="d-rose" x="174" y="170" width="156" height="134" rx="10" stroke-width="2"/><text x="184" y="192">With others</text><text class="s" x="184" y="214">demonstrations</text><text class="s" x="184" y="232">strikes</text><text class="s" x="184" y="250">social movements</text></svg>', alt:"A grid of four boxes. Top row, through official channels. Alone: voting, contacting an official, answering a consultation. With others: campaigning for a party, a citizens’ assembly, deciding a city budget. Bottom row, outside official channels. Alone: signing a petition, boycotting a product, posting online. With others: demonstrations, strikes, social movements.", cap:"Two questions sort most forms of participation: is it done alone or with others, and through official channels or outside them?"},
      {key:"Participation is much wider than voting. Each form asks for different resources and reaches decision makers in a different way."},
      {h:"Your turn 1"},
      "In your notes, place each activity in one box of the grid. (1) Writing to a member of parliament. (2) Joining a march. (3) Refusing to buy a company’s products. (4) Speaking at a city budget meeting. You don’t need to have done any of them. The answer is at the start of the next part."
    ]},
    {h:"What a social movement is", body:[
      "**Answer to Your turn 1.** (1) Alone, through official channels. (2) With others, outside official channels. (3) Alone, outside official channels (though boycotts work when many people join). (4) With others, through official channels, if it is part of an official process such as participatory budgeting.",
      "The Sociology primer introduced the {{social-movements|social movement}}. It is a large group of people who act together over time to bring about change, or to resist it. The historian Charles Tilly wrote *Social Movements, 1768–2004* (2004). He said a movement combines three things:",
      {list:[
        "a **sustained campaign** of claims on authorities, not one event;",
        "a **[[repertoire-of-contention|repertoire of contention]]**: the methods people in a time and place know how to use. Examples are marches, petitions, meetings, sit-ins and, today, online campaigns;",
        "public displays of **worthiness, unity, numbers and commitment**, which Tilly called WUNC."
      ]},
      "Movements are not parties: they don’t run for office, though some later create parties. They also differ from interest groups, because they rely more on numbers and public action than on insider access. History has examples from every region:",
      {list:["Campaigns for women’s suffrage in many countries.","India’s independence movement. It used mass **[[civil-disobedience|civil disobedience]]**: openly and peacefully breaking laws seen as unjust, and accepting the penalty. The Salt March of 1930 is a famous example.","The anti-apartheid movement in South Africa, and the civil rights movement in the United States.","The Chipko movement to protect forests in India in the 1970s.","The Mothers of the Plaza de Mayo in Argentina. From 1977 they demanded news of their missing children."]},
      {ex:"A group of fishing communities opposes a planned port. Over three years, they hold public meetings, march to the regional capital each spring, collect signatures, and wear the same blue scarves at every event.\n\nStep 1: Sustained campaign? Yes: three years of claims on authorities.\nStep 2: Repertoire? Meetings, marches and petitions, all familiar methods.\nStep 3: WUNC? Blue scarves show **unity**; marches show **numbers**; returning every year shows **commitment**.\n\nSo it fits Tilly’s description of a social movement. A common mistake is to call one large protest a movement: one event without a sustained campaign is not enough.", label:"Worked example: is it a social movement? (invented case)"}
    ]},
    {h:"Why movements rise", body:[
      "People have complaints everywhere, but movements start only sometimes. Researchers give several reasons. They usually combine them:",
      {table:[["Explanation","Main idea"],["Grievances and relative deprivation","People act when they feel they have less than they deserve compared with others or with their hopes."],["[[resource-mobilization|Resource mobilization]]","Movements need money, skills, networks and organizations. Anger is not enough."],["Political opportunities","Movements grow when the system opens up: elites split, repression eases, or elections create a moment."],["[[framing|Framing]]","Leaders must describe the problem, its cause and a solution in ways that persuade people to join."],["[[new-social-movements|New social movements]]","Since the 1960s, many movements focus on identity, values and quality of life, as well as money and jobs."]]},
      "Each explanation answers a different question. Grievances explain **why people care**; resources and opportunities explain **why now**; framing explains **why people join**."
    ]},
    {h:"Do movements succeed?", body:[
      "Success can mean many things: a new law, a changed government, a shift in public opinion, a new party, or a lasting change in culture. Movements can also lose, or provoke a backlash.",
      "Erica Chenoweth and Maria Stephan studied large campaigns from 1900 to 2006. Each aimed to remove a government, end an occupation or win independence. In *Why Civil Resistance Works* (2011), they found that nonviolent campaigns were more than twice as likely to succeed as violent ones. They offer one reason. Nonviolent campaigns can attract far more people, including people who would never use weapons. This makes it more likely that police, soldiers or officials will change sides.",
      "Other researchers debate the finding. They ask how “success” and “nonviolent” are defined, and whether movements that chose nonviolence already faced better conditions. Chenoweth herself later reported (2020) that nonviolent campaigns succeeded less often in the 2010s than in earlier decades, though still more often than violent ones. These are research findings about large campaigns in the past, not advice for any situation.",
      {h:"Your turn 2"},
      "In your notes, write two different meanings of “success” for a movement, and one reason it is hard to measure whether a movement caused a change. The answer is at the start of the next part."
    ]},
    {h:"New and changing forms of participation", body:[
      "**Answer to Your turn 2.** Success could be a new law, or a lasting shift in public opinion. It is hard to measure because many things happen at once: the change might have come anyway, or because of elections, courts or the economy.",
      "In *Bowling Alone* (2000), Robert Putnam argued that civic engagement in the United States had fallen since the 1960s. People joined fewer clubs and groups. Pippa Norris (*Democratic Phoenix*, 2002) and others replied that participation had **changed form** more than it had fallen. Fewer people joined parties, but more signed petitions, joined causes and boycotted products.",
      "Some newer forms connect citizens with official decisions:",
      {list:[
        "**[[citizens-assembly|Citizens’ assemblies]]:** ordinary people chosen by lottery, so that the group looks like the population. They hear from experts and recommend a decision. Ireland’s Citizens’ Assembly (2016–2018) discussed abortion law. A public vote (a referendum) followed in 2018.",
        "**Participatory budgeting:** residents decide how to spend part of a public budget. It began in Porto Alegre, Brazil, in 1989 and has spread to many cities around the world.",
        "**Online participation:** petitions, campaigns and fundraising on websites and apps. People can also act together online without a formal group. W. Lance Bennett and Alexandra Segerberg called this [[connective-action|connective action]] (2012). International Studies, Unit 7 says more about it."
      ]},
      "Critics of online activity call some of it “slacktivism”: easy clicks that change little. Others reply that online tools lower the cost of joining and help movements grow quickly, though such movements can also fade quickly.",
      {h:"Your turn 3"},
      "Read this invented case. Then write 3 sentences. (1) Which explanation of movements fits it best? (2) Which form of participation in the grid does it show? (3) What would you need to know to judge whether it succeeded?",
      {ex:"For years, residents of Southport complained about polluted water, but nothing happened. Then a national election made water a top issue. Within months, a residents’ network organized public meetings, a petition and weekly gatherings outside city hall. The city announced a water plan a year later.", label:"Your turn 3: a case"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The grievance existed for years; what changed was the political opportunity created by the election, so the political opportunity explanation fits best. The case shows collective action, mostly outside official channels (gatherings and a petition), plus public meetings. To judge success, I would compare the city’s plan with what residents asked for, and check whether the plan was already being prepared before the campaign."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Political participation means voting.","It includes contacting officials, campaigning, petitions, boycotts, assemblies, demonstrations and more."],["One big protest is a social movement.","Tilly says a movement is a long campaign, with familiar methods and public signs of commitment."],["People protest only because they are angry.","Complaints matter. But resources, chances and framing decide whether a movement starts."],["Fewer party members means people have stopped participating.","Research suggests people now take part in other ways, such as causes, petitions and online action."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["political-participation","civic-engagement","social-movement","repertoire-of-contention","civil-disobedience","resource-mobilization","new-social-movements","citizens-assembly"]}
    ]}
   ],
   try:[
    {id:"e2u19-l9-x1", after:0, type:"sort", q:"Is each activity done mainly **through official channels** or **outside official channels**?", buckets:["Through official channels","Outside official channels"], items:[
      {t:"Voting in a local election", b:0, why:"Voting is the main official channel."},
      {t:"Answering a ministry’s public consultation", b:0, why:"Consultations are an official process."},
      {t:"Serving in a citizens’ assembly set up by parliament", b:0, why:"It is an official body, though its members are ordinary people."},
      {t:"Refusing to buy a company’s products", b:1, why:"A boycott acts on companies and public opinion, outside official channels."},
      {t:"Joining a street demonstration", b:1, why:"Demonstrations are outside the formal decision process."},
      {t:"Signing an online petition run by a private group", b:1, why:"Unless it is part of an official petition system, it works through public pressure."}
    ]},
    {id:"e2u19-l9-x2", after:1, type:"match", q:"Match each part of Tilly’s description with its example.", pairs:[
      ["Sustained campaign","A group makes demands to the government every year for a decade","Movements last over time, beyond one event."],
      ["Repertoire of contention","Marches, petitions and sit-ins that people already know how to organize","The familiar methods available in a time and place."],
      ["Unity","Participants wear the same color and use the same slogan","WUNC includes showing that the group is united."],
      ["Numbers","Organizers count 40,000 people at a rally","Size shows public support."]
    ]},
    {id:"e2u19-l9-x3", after:2, type:"mcq", q:"For decades, workers in an industry had low pay but no movement formed. Then a new union gained funding, trained organizers and built a national network, and a movement grew. Which explanation fits best?", options:[
      {t:"Resource mobilization", ok:true, why:"Right. The grievance was old; what changed was money, skills and networks."},
      {t:"Relative deprivation", why:"The low pay was there all along. The change was in resources, not in feelings of deprivation."},
      {t:"New social movements", why:"This movement is about pay, a classic economic issue, and its rise followed new resources."},
      {t:"Duverger’s law", why:"Duverger’s law is about electoral systems and parties."}
    ]},
    {id:"e2u19-l9-x4", after:3, type:"mcq", q:"Which statement about Chenoweth and Stephan’s research is accurate?", options:[
      {t:"From 1900 to 2006, large nonviolent campaigns succeeded more than twice as often as violent ones.", ok:true, why:"Right. This is their main finding, and other researchers still debate how to interpret it."},
      {t:"They proved that every nonviolent protest succeeds, whatever the country or the government it faces.", why:"Many nonviolent campaigns failed. The finding is about relative rates."},
      {t:"They studied only protests in one country.", why:"They studied campaigns in many countries."},
      {t:"They found that success rates kept rising after 2010.", why:"Chenoweth later reported that success became less common in the 2010s."}
    ]},
    {id:"e2u19-l9-x5", after:4, type:"spot", q:"Tap the claims in this short article that go **beyond the evidence** in this lesson.", ask:"goes beyond the evidence", parts:[
      {t:"Party membership has fallen in many countries.", flag:false, why:"Studies support this (Lesson 7)."},
      " ",
      {t:"So nobody cares about politics anymore.", flag:true, why:"Research suggests participation has changed form, toward petitions, causes and online action. Falling membership doesn’t prove that people don’t care."},
      " ",
      {t:"Ireland’s Citizens’ Assembly met from 2016 to 2018.", flag:false, why:"This is a checkable fact given in the lesson."},
      " ",
      {t:"Online petitions always force governments to change their minds.", flag:true, why:"Many petitions have no effect. Online tools lower the cost of joining, but outcomes vary."}
    ]},
    {id:"e2u19-l9-x6", after:5, type:"explain", q:"Explain how a social movement differs from an interest group and from a political party.", size:"2–4 sentences", model:"A party puts forward candidates and tries to win office. An interest group tries to influence decisions without running candidates, often through insider lobbying. A social movement also doesn’t run for office. It is a long campaign by many people. It relies mainly on numbers, public action and shows of commitment, such as marches and petitions. Movements sometimes create interest groups or parties later.", points:["Says parties seek office through elections","Says interest groups influence decisions, often through lobbying","Says movements are sustained campaigns relying on numbers and public action"]}
   ],
   apply:{intro:"Observe participation from the outside. These tasks don’t ask you to join any protest, sign anything or contact any official.", tasks:[
     {t:"Map participation around you", how:["Over one week, notice ways people around you take part in public life: in the news, online, at work or in your area.","Place each one in the grid from this lesson (alone or with others; through or outside official channels).","Note which box has the most examples, and one possible reason."], write:"Examples and their boxes… Most common box… One possible reason…"},
     {t:"Study a historical movement", how:["Choose a movement from history, in any region. It could be about the vote, independence, nature, work or equal rights.","Find a good overview. An encyclopedia, a museum or a university website can help.","Describe its repertoire, one display of WUNC and one outcome, in neutral words."], write:"Movement and years… Repertoire… An example of WUNC… One outcome… Source…"}
   ], proof:"A grid of examples of taking part, and a neutral description of one movement from history, using Tilly’s ideas."},
   read:[{book:"ospol", where:"Chapter 5, Section 5.3 “How Do Individuals Participate Other Than Voting?”", note:"Read it after this lesson. Chapter 6, Section 6.5 “Resolving Collective Action Problems” adds how groups overcome free riding."}]
  },
  /* ===================== LESSON 10 · Polls ===================== */
  {id:"e2u19-l10", title:"Public opinion and polls: how they work and why they miss", minutes:85,
   hook:{q:"In 1936, a US magazine predicted a presidential election from more than two million mailed-back ballots. A new pollster, George Gallup, used a much smaller sample. Who predicted the winner correctly?", options:["The magazine: two million replies can’t be wrong","Gallup, with the smaller sample","Both","Neither"], answer:1, reveal:"**Gallup.** The magazine, the *Literary Digest*, predicted the wrong winner. Its huge sample came mostly from lists of car owners, telephone users and its own readers, and only some of them replied. Gallup’s smaller sample was chosen to resemble the voting population. The lesson: **who** is in a sample matters more than **how many**. This lesson explains how polls work, how to read them and why they sometimes miss."},
   goals:[
     "Define public opinion and describe where opinions come from",
     "Explain how a poll uses a sample to describe a population, and why representativeness matters more than size",
     "Estimate a poll’s margin of error with a rule of thumb, and judge whether a lead is meaningful",
     "Explain nonresponse, weighting, question wording and other reasons polls miss"
   ],
   learn:[
    {h:"What public opinion is", body:[
      {lead:"Politicians, journalists and citizens often say “the public thinks…”. But the public is millions of people who think many different things."},
      "**[[public-opinion|Public opinion]]** is the range of views that people in a population hold on political questions, and how those views are spread. A useful description of public opinion says what share of people hold each view, how strongly they hold it, and how it differs between groups.",
      "Opinions come from many places. The process by which people learn political values and views is called **political socialization**. It starts in the family and continues through school, friends, religious communities, work, the media and big events that a generation lives through. Ideas from the Sociology primer’s lessons on [[socialization]] apply here too.",
      "We can learn about public opinion in several ways: elections, referendums, protests, letters to officials, social media. Each shows part of the picture. Only a well-designed **[[opinion-poll|opinion poll]]** tries to describe the views of the whole population.",
      {key:"Loud voices are not the same as public opinion. Social media and protests show what some people think; a good poll tries to show what everyone thinks."},
      {h:"Your turn 1"},
      "In your notes, write why each source gives a biased picture of public opinion. (1) The comments under a news video. (2) The size of a demonstration. (3) Letters sent to a member of parliament. The answer is at the start of the next part."
    ]},
    {h:"How a poll works: samples", body:[
      "**Answer to Your turn 1.** (1) Comments come from people who chose to watch and write, often those with strong views. (2) A demonstration shows how many people care enough to attend, not what the rest think. (3) Letters come mostly from people with time, skills and strong interest. All three are **self-selected**: people choose themselves.",
      "A poll asks questions of a **[[sample]]**, a small group, to learn about a **population**, the whole group (for example, all adults in a country). If the sample is chosen well, its answers will be close to what the whole population would say.",
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e2u19l10m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-soft" x="10" y="10" width="320" height="110" rx="12" stroke-width="2"/><text x="24" y="34">Population: all adults</text><g class="d-sage"><circle cx="40" cy="62" r="7" stroke-width="1.5"/><circle cx="64" cy="80" r="7" stroke-width="1.5"/><circle cx="96" cy="60" r="7" stroke-width="1.5"/><circle cx="150" cy="90" r="7" stroke-width="1.5"/><circle cx="214" cy="70" r="7" stroke-width="1.5"/><circle cx="280" cy="94" r="7" stroke-width="1.5"/></g><g class="d-gold"><circle cx="122" cy="72" r="7" stroke-width="1.5"/><circle cx="186" cy="58" r="7" stroke-width="1.5"/><circle cx="244" cy="54" r="7" stroke-width="1.5"/><circle cx="306" cy="66" r="7" stroke-width="1.5"/></g><path class="d-ink" d="M170 124V150" stroke-width="2" marker-end="url(#e2u19l10m)"/><text x="182" y="142" class="s">random selection</text><rect class="d-lup" x="70" y="156" width="200" height="60" rx="12" stroke-width="2"/><text x="170" y="180" text-anchor="middle">Sample: 1,000 people</text><text class="s" x="170" y="200" text-anchor="middle">every adult had a chance</text><path class="d-ink" d="M170 218V244" stroke-width="2" marker-end="url(#e2u19l10m)"/><text x="170" y="266" text-anchor="middle">Estimate for the population,</text><text x="170" y="286" text-anchor="middle">with a margin of error</text></svg>', alt:"A large box labeled population, all adults, with dots of two colors mixed together. An arrow labeled random selection goes down to a smaller box: sample, 1,000 people, every adult had a chance. Another arrow leads to: estimate for the population, with a margin of error.", cap:"A poll uses a sample to estimate what the whole population thinks."},
      "The gold standard is a **[[random-sample|random sample]]** (also called a probability sample): every person in the population has a known chance of being chosen. In practice, pollsters use several methods:",
      {list:[
        "**Random methods:** calling random phone numbers, or writing to addresses picked by chance.",
        "**Quota samples:** interviewers fill set numbers of people by age, sex, region and so on, but choose the individuals themselves. (Research Skills, Unit 6 explains [[quota-sampling|quota sampling]].)",
        "**Online panels:** people sign up to answer surveys, and the pollster picks a mix of them that matches the population. Panels are cheap and fast, but the people who sign up may differ from those who don’t."
      ]},
      "The 1936 story in this lesson’s opening question shows the danger of a large but biased sample. In 1948, US polls using quota samples also predicted the wrong winner, which pushed pollsters toward random methods."
    ]},
    {h:"The margin of error", body:[
      "Even a perfect random sample won’t match the population exactly, because of chance. The **[[margin-of-error|margin of error]]** (Research Skills, Unit 8) says how far the result might differ from the true figure because of chance alone, usually with 95% confidence.",
      "For a simple random sample, and a result near 50%, a handy rule of thumb is:",
      {ex:"Margin of error (in percentage points) ≈ 100 ÷ √(sample size)\n\nFor 1,000 people: √1,000 ≈ 31.6, and 100 ÷ 31.6 ≈ 3.2 points.\nThe exact figure is about ±3.1 points.", label:"Rule of thumb", mono:true},
      {ex:"A poll of 1,000 adults finds Party A on 46% and Party B on 43%.\n\nStep 1: Margin of error ≈ 100 ÷ √1,000 ≈ **±3 points**.\nStep 2: A could really be anywhere from about 43% to 49%; B from about 40% to 46%.\nStep 3: The ranges overlap a lot, so the 3-point lead is **not clear**. The margin of error on the gap between two parties is roughly twice as big as the margin on each one.\n\nA common mistake is to report that “A leads” as a fact. A careful report says the two parties are close.", label:"Worked example: is the lead real?"},
      "Three things follow from the rule:",
      {list:[
        "**Bigger samples help, but slowly.** To halve the margin of error, you need four times as many people: 4,000 instead of 1,000.",
        "**Subgroups have bigger margins.** If a poll of 1,000 includes 250 young adults, the margin for that group is about 100 ÷ √250 ≈ 6 points.",
        "**The margin covers only chance.** It does not cover a biased sample, bad questions or people who don’t answer."
      ]},
      {h:"Your turn 2"},
      "Use the rule of thumb. In your notes, estimate the margin of error for samples of 400 and 2,500. Then say whether a 4-point lead in a poll of 400 is clear. The answer is at the start of the next part."
    ]},
    {h:"Nonresponse, weighting and question wording", body:[
      "**Answer to Your turn 2.** √400 = 20, so 100 ÷ 20 = **±5 points**. √2,500 = 50, so 100 ÷ 50 = **±2 points**. With ±5 points on each party, a 4-point lead in a poll of 400 is not clear.",
      "The biggest problems in modern polls are often not chance. They are about **who answers** and **what is asked**.",
      "**Nonresponse.** In many countries, only a small share of people contacted agree to answer. If those who answer differ from those who don’t, the poll has **[[nonresponse-bias-term|nonresponse bias]]** (Research Skills, Unit 8).",
      "**[[poll-weighting|Weighting]].** Pollsters adjust their results so that the sample matches the population on known facts, such as age, sex, region and education. If a sample has too few young adults, each young adult’s answers count a little more.",
      {ex:"In a country, 20% of adults are aged 18–29. In a poll of 1,000, only 100 respondents (10%) are in that group.\n\nStep 1: Weight = population share ÷ sample share = 20% ÷ 10% = **2**.\nStep 2: Each young respondent’s answers count twice.\n\nWeighting fixes the age mix, but only if the young people who answered think like those who didn’t. A common mistake is to think weighting can fix any biased sample.", label:"Worked example: a simple weight"},
      "**Question wording.** Small changes in wording can change answers. A [[leading-question|leading question]] pushes people toward one answer. Order matters too, and people sometimes give the answer they think sounds good: [[social-desirability-bias|social desirability bias]]. (Research Skills, Unit 8 covers {{question-wording|question wording}} in detail.)",
      "**Turnout.** Before an election, pollsters must also guess who will actually vote, using models of **likely voters**. A wrong turnout model can move results by several points."
    ]},
    {h:"Why polls miss", body:[
      "Polls are usually close, but they sometimes miss. Official reviews after misses are a good way to learn why.",
      {list:[
        "**United Kingdom, 2015.** Most polls showed a close race, but one party won clearly. An inquiry for two industry bodies reported in 2016. It found that the main cause was **unrepresentative samples**. The people polled were not a good mix of voters, even after weighting.",
        "**United States, 2016.** National polls were fairly close to the national vote, but many state polls underestimated the winning candidate. A review by the American Association for Public Opinion Research (2017) pointed to late changes of mind and to many state polls not weighting by education."
      ]},
      "A poll is a **snapshot** of opinion when it was taken, not a forecast. Opinions can change before voting day. Averages of many polls, from different companies, are usually more reliable than any single poll, but if all pollsters share the same problem, the average misses too.",
      {tip:"Before trusting a poll, look for six things. Who paid for it? How many people were asked, and how were they chosen? When was it done? What was the exact question? What is the margin of error? Good pollsters publish all of these."},
      {h:"Your turn 3"},
      "Read this invented news report. In 3 sentences, say (1) what information is missing, (2) whether the headline is justified, and (3) how you would rewrite the headline.",
      {ex:"“Huge swing to the Greens! A poll for our website found that 58% of readers now support the Greens, up from 51% last month. More than 20,000 people took part.”", label:"Your turn 3: a report"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The report doesn’t say how people were chosen: website readers chose themselves, so the sample is self-selected and can’t represent the population, however big it is. The headline isn’t justified: a 20,000-person self-selected poll tells us about website readers who chose to answer, not about voters. A fair headline: “Readers who answered our website poll favor the Greens.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["A bigger sample is always better.","A huge self-selected sample can be worse than a small random one, as in 1936."],["The margin of error covers all mistakes.","It covers chance only, not biased samples, bad questions or nonresponse."],["A poll predicts the result.","A poll is a snapshot of opinion at one time. Opinions can change."],["If polls missed once, polls are useless.","Polls are usually close. Reviews of misses help pollsters fix their methods."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["public-opinion","opinion-poll","sample","random-sample","margin-of-error","nonresponse-bias-term","poll-weighting","leading-question"]}
    ]}
   ],
   try:[
    {id:"e2u19-l10-x1", after:1, type:"mcq", q:"A TV channel asks viewers to vote by text message on a policy, and 80,000 people reply. Why is this a poor measure of public opinion?", options:[
      {t:"The people who reply chose themselves, so they may differ a lot from the population.", ok:true, why:"Right. A self-selected sample shows what keen viewers think, not the whole population."},
      {t:"80,000 is too small a sample.", why:"80,000 is very large. The problem is how the people were selected, not how many."},
      {t:"Text messages are always counted wrongly, so the channel can’t know how many people replied.", why:"The counting may be accurate. The problem is who replies."},
      {t:"Polls can only be done in person.", why:"Phone and online polls can be good if the sample is well chosen."}
    ]},
    {id:"e2u19-l10-x2", after:2, type:"number", q:"Use the rule of thumb (100 ÷ √sample size). What is the approximate margin of error, in percentage points, for a random sample of **2,500** people?", answer:2, tol:0.1, unit:"points", why:"√2,500 = 50. 100 ÷ 50 = **2** points. So a party on 40% is probably between about 38% and 42%.", wrongs:[
      {v:4, tol:0.1, why:"That is the margin for a sample of about 625 (√625 = 25). For 2,500: √2,500 = 50, and 100 ÷ 50 = 2."},
      {v:0.04, tol:0.005, why:"This is 100 ÷ 2,500, without the square root. Take the square root first: √2,500 = 50."},
      {v:50, tol:0.1, why:"50 is √2,500. Divide 100 by it."}
    ], hint2:"Find the square root of 2,500, then divide 100 by it."},
    {id:"e2u19-l10-x3", after:2, type:"mcq", q:"A poll of 1,000 people shows Candidate X on 48% and Candidate Y on 46%. What is the best summary?", options:[
      {t:"The race is close: the 2-point gap is smaller than the margin of error.", ok:true, why:"Right. With about ±3 points on each, and more on the gap, the poll can’t say who is ahead."},
      {t:"X is clearly ahead.", why:"A 2-point lead is well inside the margin of error."},
      {t:"Y will win, because polls always overestimate the leader.", why:"There is no such rule. Polls can miss in either direction."},
      {t:"The poll is useless.", why:"It tells us the race is close, which is useful."}
    ]},
    {id:"e2u19-l10-x4", after:3, type:"number", q:"In a country, 30% of adults have a university degree. In a poll, 45% of respondents do. What weight should each respondent **with** a degree get? (Round to 2 decimal places.)", answer:0.67, tol:0.01, unit:"", why:"Weight = population share ÷ sample share = 30 ÷ 45 = **0.67**. Graduates are over-represented, so each one counts a bit less than 1.", wrongs:[
      {v:1.5, tol:0.01, why:"This is 45 ÷ 30, upside down. Divide the population share by the sample share: 30 ÷ 45."},
      {v:15, tol:0.1, why:"15 is the difference in percentage points. Weights are ratios: divide, don’t subtract."},
      {v:1.27, tol:0.01, why:"1.27 is the weight for people **without** a degree (70 ÷ 55). The question asks about graduates."}
    ], hint2:"Population share ÷ sample share."},
    {id:"e2u19-l10-x5", after:4, type:"spot", q:"Tap the parts of this poll report that are **warning signs**.", ask:"a warning sign", parts:[
      "Poll: ",
      {t:"1,200 adults were interviewed by phone, using random numbers,", flag:false, why:"A random method and a clear sample size are good signs."},
      " ",
      {t:"between 3 and 5 March.", flag:false, why:"Dates are good to report: they show when the snapshot was taken."},
      " ",
      {t:"The poll was paid for by a group campaigning for the policy, which did not publish the question.", flag:true, why:"A sponsor with a stake, plus a hidden question, means the wording might have been leading."},
      " ",
      {t:"Among the 90 respondents aged 18–24, support was 71%.", flag:true, why:"A subgroup of 90 has a margin of error of about ±10 points, so this figure is very uncertain."},
      " ",
      {t:"Results were weighted by age, sex and region.", flag:false, why:"Weighting to known population facts is normal good practice."}
    ]},
    {id:"e2u19-l10-x6", after:5, type:"explain", q:"Explain why the 1936 Literary Digest poll was wrong, even though it had more than two million replies.", size:"2–3 sentences", model:"The magazine’s sample came mainly from lists of car owners, telephone users and its own readers, and only some of them mailed back a ballot. These people were not a fair mix of all voters, so the huge sample was biased. A smaller sample chosen to resemble the population, like Gallup’s, gave a better answer, because who is in a sample matters more than how many.", points:["Says the sample came from unrepresentative lists or self-selected replies","Says size can’t fix a biased sample","Contrasts with a smaller, representative sample"]}
   ],
   apply:{intro:"Read real polls like a careful journalist. You don’t need to say what you think about the topic of any poll.", tasks:[
     {t:"Check a poll’s method", how:["Find a recent opinion poll in the news, in any country, on any topic.","Find the pollster’s own method note or data tables (reputable pollsters publish them).","Note: sample size, how people were chosen, dates, exact question, weighting and margin of error."], write:"Poll and pollster… Sample size… How chosen… Dates… Exact question… Weighting… Margin of error…"},
     {t:"Is the lead real?", how:["In the same poll (or another), find the gap between the top two options.","Estimate the margin of error with 100 ÷ √(sample size).","Decide whether the news report described the gap fairly, and rewrite its headline if needed."], write:"Gap… Margin of error… Was the report fair?… My headline…"}
   ], proof:"A method checklist for one real poll, and a judgment, with numbers, about whether its headline result is clear."},
   read:[{book:"ospol", where:"Chapter 5, Sections 5.4 “What Is Public Opinion and Where Does It Come From?” and 5.5 “How Do We Measure Public Opinion?”", note:"Read them after this lesson. Section 5.6 “Why Is Public Opinion Important?” adds why governments pay attention to it."}]
  },
  /* ===================== LESSON 11 · Communication and framing ===================== */
  {id:"e2u19-l11", title:"Political communication: media, agenda-setting and framing", minutes:75,
   hook:{q:"In a 1997 experiment, two groups read news about the same planned rally by an extremist group. One story framed it as a free speech issue; the other as a public safety issue. What happened?", options:["Both groups reacted the same way, because the facts were the same","The free speech group was more willing to let the rally go ahead","The public safety group was more willing to let the rally go ahead","Nobody changed their mind about anything"], answer:1, reveal:"**The free speech group was more tolerant of the rally.** Thomas Nelson, Rosalee Clawson and Zoe Oxley found that the same event, described with a different emphasis, changed how people judged it. This is **framing**. This lesson explains how political messages reach people, and how media shape what we think about and how we think about it."},
   goals:[
     "Define political communication and describe the two-step flow of communication",
     "Explain agenda-setting and priming with examples",
     "Explain framing, including equivalence and emphasis frames, using classic experiments",
     "Describe how media are changing, and how to read political messages carefully"
   ],
   learn:[
    {h:"How political messages reach people", body:[
      {lead:"Most of what people know about politics, they did not see for themselves. It reached them through someone else."},
      "**[[political-communication|Political communication]]** is how messages about politics are made, spread and received. Governments, parties, media and citizens all take part. It includes news, speeches, ads, debates, posts and everyday conversations.",
      "Early research found that media had smaller effects than many people feared. In *The People’s Choice* (1944), Paul Lazarsfeld and colleagues studied voters during a US election campaign. Few people changed their minds. Many got political ideas from friends, family and coworkers who followed the news closely. Elihu Katz and Lazarsfeld developed this into the **two-step flow** model (*Personal Influence*, 1955): ideas flow from media to **opinion leaders**, and from them to others.",
      "Later research found that media effects are real but often indirect. Media may not tell people **what to think**, but they strongly affect **what people think about** and **how they think about it**. The next two sections explain these effects.",
      {key:"Media influence often works by choosing which issues to cover and how to describe them, more than by telling people what to believe."},
      {h:"Your turn 1"},
      "In your notes, list three ways you have learned about a political issue in the last month (news, a conversation, a post…). For one of them, write whether someone acted as an “opinion leader” for you. You don’t need to name the issue or your view. The answer is at the start of the next part."
    ]},
    {h:"Agenda-setting and priming", body:[
      "**Answer to Your turn 1.** Answers will vary. Perhaps a friend who follows politics explained an issue to you. Or perhaps you follow someone who sums up the news. That person acted as an opinion leader: the middle of the two-step flow.",
      "In 1963 the political scientist Bernard Cohen wrote about the press. He said the press often fails to tell people what to think, but “it is stunningly successful in telling its readers what to think about.” In 1968, Maxwell McCombs and Donald Shaw tested this in Chapel Hill, a US town. They compared the issues local media covered most with the issues undecided voters said were most important. The two lists matched closely. They published the study in 1972. They called the effect **[[agenda-setting|agenda-setting]]**. (International Studies, Unit 7 explains {{agenda-setting-theory|agenda-setting theory}} further.)",
      "A related effect is **[[priming]]**. The issues that get most attention become the standards people use to judge leaders. If news is full of stories about crime, people judge the government more by its record on crime.",
      {ex:"For a month before an election, news in an invented country focuses on water shortages. Voters say water is now the most important issue (agenda-setting). In the election, voters judge the government mainly by its water record, rather than its record on schools or jobs (priming).\n\nA common mistake is to think agenda-setting means media changed people’s opinions on water. It means media made water seem more important. People may still disagree about what to do.", label:"Worked example: agenda-setting and priming"}
    ]},
    {h:"Framing", body:[
      "**[[framing-politics|Framing]]** in politics is choosing which parts of an issue to highlight, so that some causes, judgments and solutions seem more natural than others. Robert Entman (1993) wrote that to frame is to “select some aspects of a perceived reality and make them more salient” (more noticeable). The Sociology primer used [[framing]] for how movements describe their causes; here the focus is on media and political messages. International Studies, Unit 7 adds more kinds of {{framing-theory|media frames}}.",
      "Researchers separate two kinds:",
      {list:[
        "**Equivalence frames** describe the same facts in different but logically equal ways. In a famous 1981 experiment, Amos Tversky and Daniel Kahneman described a disease plan as “200 people will be saved” or as “400 people will die” (out of 600). The facts were identical, yet people chose differently depending on the wording.",
        "**Emphasis frames** highlight different considerations. In the 1997 rally study from this lesson’s opening question, “free speech” and “public safety” were both true parts of the story. Stressing one or the other changed people’s judgments."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><rect class="d-panel" x="70" y="10" width="200" height="56" rx="10" stroke-width="2"/><text x="170" y="34" text-anchor="middle">One event</text><text class="s" x="170" y="54" text-anchor="middle">a factory closes; 800 jobs lost</text><path class="d-ink" d="M130 68L80 100" stroke-width="2"/><path class="d-ink" d="M210 68L260 100" stroke-width="2"/><rect class="d-lup" x="10" y="104" width="155" height="186" rx="10" stroke-width="2"/><text x="20" y="128">Frame A</text><text class="s" x="20" y="148">“Families face hard</text><text class="s" x="20" y="166">times”</text><text class="s" x="20" y="192">Cause: the company</text><text class="s" x="20" y="212">Focus: workers’ lives</text><text class="s" x="20" y="232">Solution: help for</text><text class="s" x="20" y="250">workers</text><rect class="d-gold" x="175" y="104" width="155" height="186" rx="10" stroke-width="2"/><text x="185" y="128">Frame B</text><text class="s" x="185" y="148">“Old industry gives</text><text class="s" x="185" y="166">way to new”</text><text class="s" x="185" y="192">Cause: changing</text><text class="s" x="185" y="212">markets</text><text class="s" x="185" y="232">Solution: training,</text><text class="s" x="185" y="250">new businesses</text></svg>', alt:"One event at the top: a factory closes and 800 jobs are lost. It branches into two frames. Frame A, “Families face hard times”: cause, the company; focus, workers’ lives; solution, help for workers. Frame B, “Old industry gives way to new”: cause, changing markets; solution, training and new businesses.", cap:"Both frames use true facts. Each makes a different cause and solution seem natural."},
      "Frames are not the same as lies. Every story must select something, so every story has a frame. The skill is to notice the frame and ask what another frame would show. Frames also don’t always work: people with strong views, or people who hear competing frames, are often less affected.",
      {h:"Your turn 2"},
      "Write two headlines for the same invented fact: “A city raises bus fares by 10% to pay for new electric buses.” Make one headline stress cost to passengers and one stress cleaner air. In your notes, say whether these are equivalence or emphasis frames. The answer is at the start of the next part."
    ]},
    {h:"A changing media environment", body:[
      "**Answer to Your turn 2.** For example: “Bus riders hit with 10% fare rise” and “City funds cleaner buses with modest fare change”. These are **emphasis frames**: both are true, and each stresses a different consideration.",
      "Countries organize their media in different ways. Daniel Hallin and Paolo Mancini wrote *Comparing Media Systems* (2004). They described three models in Europe and North America. Some systems are mostly commercial. Others have strong public broadcasters, or media close to parties. International Studies, Unit 7 explains these {{media-systems|media systems}} and their use in other regions.",
      "Digital media changed political communication in several ways. Politicians can speak to voters directly, without journalists. Anyone can publish. And platforms use [[recommendation-algorithm|recommendation algorithms]] to decide what each person sees. This raised fears of [[echo-chamber|echo chambers]] and [[filter-bubble|filter bubbles]], where people see only views like their own.",
      "The evidence is more mixed than the fears. Many studies find that most people still see a range of news. The people most likely to see only one side are a small group who are very interested in politics. Large experiments with Facebook and Instagram users in the United States took place in 2020 and were published in 2023. Researchers changed people’s feeds for three months, for example by showing posts in time order. This changed what people saw. But it did not measurably change their political views in that period.",
      "Digital media also make it easier to spread false information. The Digital Foundations track explains two kinds. [[misinformation|Misinformation]] is false information shared without meaning to harm. [[disinformation|Disinformation]] is false information spread on purpose.",
      "People also judge the media through their own views. In a 1985 study, Robert Vallone, Lee Ross and Mark Lepper showed the same news coverage of a conflict to supporters of both sides. Each side thought the coverage was biased against it. This is the **hostile media effect**."
    ]},
    {h:"Reading political messages carefully", body:[
      "These ideas give a short checklist for any political message:",
      {ol:[
        "**Who is speaking, and who paid?** A party, a government, a newsroom, an interest group, an anonymous account?",
        "**What is on the agenda, and what is missing?** Which issues get attention, and which are ignored?",
        "**What is the frame?** Which cause, judgment and solution does it make seem natural? What would another frame show?",
        "**What is the evidence?** Can you check it in another source? [[lateral-reading|Lateral reading]] (opening other sources about the claim) helps.",
        "**How do I react?** Am I quick to accept it because it fits my side, or to reject it because it doesn’t?"
      ]},
      {h:"Your turn 3"},
      "Read these two invented reports on the same event. In 3 sentences, name (1) the frame in each, (2) one fact each one leaves out, and (3) a neutral headline.",
      {ex:"Report 1: “Teachers walk out, leaving parents scrambling: schools closed across the region.”\nReport 2: “Teachers strike over class sizes of 45 pupils after talks fail.”", label:"Your turn 3: two reports"}
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** Report 1 frames the strike as a problem for parents; Report 2 frames it as a response to working conditions. Report 1 leaves out why teachers are striking; Report 2 leaves out the effect on families. A neutral headline: “Teachers strike over class sizes; schools across the region closed.”"
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Media tell people what to think.","Effects are often indirect: media shape what people think about (agenda-setting) and how (framing)."],["A framed story is a false story.","Every story selects something. Frames can use only true facts."],["Social media has made everyone live in an echo chamber.","Evidence is mixed. Most people see some range of news; very one-sided news diets are less common than often assumed."],["If both sides call the media biased, the media must be biased against both.","The hostile media effect shows that strong supporters of each side tend to see neutral coverage as unfair to them."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["political-communication","agenda-setting","priming","framing-politics","echo-chamber","misinformation","disinformation"]}
    ]}
   ],
   try:[
    {id:"e2u19-l11-x1", after:0, type:"mcq", q:"Ana rarely reads the news, but her cousin follows politics closely and often explains issues to her. In the two-step flow model, what is the cousin?", options:[
      {t:"An opinion leader", ok:true, why:"Right. Ideas flow from the media to opinion leaders, and from them to others."},
      {t:"A lobbyist", why:"A lobbyist tries to influence officials, not family members."},
      {t:"A gatekeeper of a newsroom", why:"Gatekeepers decide what a news outlet publishes."},
      {t:"An echo chamber", why:"An echo chamber is an environment where people hear only views like their own, not a person."}
    ]},
    {id:"e2u19-l11-x2", after:1, type:"match", q:"Match each effect with its example.", pairs:[
      ["Agenda-setting","After weeks of news about housing, more people name housing as the top problem","Media coverage makes an issue seem more important."],
      ["Priming","Voters judge the government mainly by its housing record, the issue in the news","The issue in the news becomes the standard for judging leaders."],
      ["Equivalence framing","“90% employment” versus “10% unemployment” leads to different reactions","The same fact in logically equal wording."],
      ["Emphasis framing","A story about a dam stresses either clean energy or flooded villages","Different true considerations are highlighted."]
    ]},
    {id:"e2u19-l11-x3", after:2, type:"sort", q:"Is each headline an **equivalence** frame or an **emphasis** frame of its pair?", buckets:["Equivalence frame","Emphasis frame"], items:[
      {t:"“Treatment has a 95% survival rate” versus “Treatment has a 5% death rate”", b:0, why:"The same number described in two logically equal ways."},
      {t:"“Half the budget is spent” versus “Half the budget is left”", b:0, why:"Logically equal descriptions of one fact."},
      {t:"“New road cuts travel time” versus “New road cuts through forest”", b:1, why:"Two different true considerations about one road."},
      {t:"“Tax change helps small firms” versus “Tax change reduces school funding”", b:1, why:"Each highlights a different effect."},
      {t:"“Festival brings visitors” versus “Festival brings noise”", b:1, why:"Different considerations, not the same fact reworded."}
    ]},
    {id:"e2u19-l11-x4", after:3, type:"mcq", q:"What did large 2020 experiments with Facebook and Instagram users in the United States (published in 2023) find?", options:[
      {t:"Changing people’s feeds for three months changed what they saw but did not measurably change their political attitudes in that period.", ok:true, why:"Right. This is one reason researchers describe the evidence on algorithms and polarization as mixed."},
      {t:"Algorithms made all users much more extreme within a week.", why:"The studies did not find this."},
      {t:"Social media has no effect on what people see.", why:"Changing feeds did change what people saw."},
      {t:"Nobody uses social media for news.", why:"Many people do. The studies looked at effects on attitudes."}
    ]},
    {id:"e2u19-l11-x5", after:3, type:"mcq", q:"Supporters of two rival parties watch the same TV debate coverage. Each group says it was biased against their party. Which idea explains this?", options:[
      {t:"The hostile media effect", ok:true, why:"Right. Vallone, Ross and Lepper (1985) found that strong supporters of each side see the same coverage as unfair to them."},
      {t:"Agenda-setting", why:"Agenda-setting is about which issues seem important."},
      {t:"The two-step flow", why:"That is about ideas passing through opinion leaders."},
      {t:"Equivalence framing", why:"Equivalence framing means saying the same fact in two ways. It doesn’t explain how supporters judge coverage."}
    ]},
    {id:"e2u19-l11-x6", after:5, type:"explain", q:"How is agenda-setting different from framing? Give one example of each.", size:"2–4 sentences", model:"Agenda-setting is about which issues people think are important: if news covers water shortages for weeks, more people name water as a top problem. Framing is about how an issue is described: the same factory closure can be framed as hardship for families or as old industry giving way to new. Agenda-setting affects what people think about; framing affects how they think about it.", points:["Defines agenda-setting as making issues seem important","Defines framing as how an issue is described or which aspects are highlighted","Gives an example of each"]}
   ],
   apply:{intro:"Compare how media cover the same story. You only read and take notes; you don’t need to share your view on the issue.", tasks:[
     {t:"Two outlets, one policy", how:["Choose one policy or event in the news.","Find how two different news outlets covered it (from different countries, or with different audiences).","For each, note the headline, the first sentence, who is quoted, and the frame: the cause, judgment and solution it makes seem natural."], write:"Event… Outlet 1: headline, first sentence, who is quoted, frame… Outlet 2: headline, first sentence, who is quoted, frame… What each leaves out…"},
     {t:"Track the agenda", how:["For five days, note the top three stories on the front page of one news website or app.","Note which issues appear most often, and which issues you think are missing.","Write one sentence on how this agenda might affect what readers think is important."], write:"Day 1… Day 5… Most frequent issues… Missing issues… Possible agenda-setting effect…"}
   ], proof:"A comparison of how two news outlets framed one story, and five days of notes on one outlet’s top stories."},
   read:[{book:"ospol", where:"Chapter 12, Sections 12.3 “How Do Media and Elections Interact?” and 12.4 “The Internet and Social Media”", note:"Read them after this lesson for more on media in elections and the debate about social media."}]
  },
  /* ===================== LESSON 12 · Polarization and review ===================== */
  {id:"e2u19-l12", title:"Polarization, and putting the unit together", minutes:80,
   hook:{q:"A study of twelve wealthy democracies over about forty years measured how much people dislike parties other than their own. What did it find?", options:["Dislike rose in all twelve countries","Dislike fell in all twelve countries","It rose most in the United States, rose less in five countries, and fell in six","It stayed exactly the same everywhere"], answer:2, reveal:"**It rose most in the United States, rose less in five others, and fell in six**, according to Levi Boxell, Matthew Gentzkow and Jesse Shapiro (published in 2024). So polarization is not one worldwide trend. This lesson explains what political scientists mean by polarization, how they measure it, and why they still debate its causes. It ends by putting the whole unit together."},
   goals:[
     "Tell apart ideological polarization, affective polarization and partisan sorting",
     "Describe three ways to measure polarization, and calculate a simple gap in feelings",
     "Explain why people often think division is bigger than it is, and describe the debate about causes and effects",
     "Connect the unit’s ideas: elections, systems, parties, groups, opinion and media"
   ],
   learn:[
    {h:"What polarization means", body:[
      {lead:"People often say a country is “more divided than ever”. Political scientists ask: divided in what way?"},
      "**[[political-polarization|Political polarization]]** means that views or loyalties move apart, toward two opposite ends, with fewer people in the middle. Researchers name several kinds:",
      {list:[
        "**Ideological polarization:** people’s **opinions** on issues move apart. More people hold strong views at both ends of the [[left-right-scale|left–right scale]] (Unit 13 explains its limits), and fewer hold middle positions.",
        "**[[affective-polarization|Affective polarization]]:** people’s **feelings** toward parties move apart. They like their own party more and dislike, distrust or fear the other side, even when their opinions are not very different.",
        "**Partisan sorting:** each party’s supporters become more alike, in opinions and in social groups such as religion, region and education. So the parties look more different, even if the whole population has not moved."
      ]},
      "Politicians and ordinary citizens can also differ. Political scientists call these **elite** and **mass** polarization. Politicians can move far apart while most voters stay in the middle.",
      {key:"“Polarization” covers several different things. Before agreeing that a country is polarized, ask which kind, among whom, and measured how."},
      {h:"Your turn 1"},
      "Label each invented finding as ideological, affective or sorting, in your notes. (1) Fewer voters now say they are in the middle on taxes. (2) More people say they would be upset if a relative married a supporter of the other party. (3) Rural voters now mostly support one party and city voters the other, though their views on issues haven’t changed. The answer is at the start of the next part."
    ]},
    {h:"Measuring polarization", body:[
      "**Answer to Your turn 1.** (1) Ideological: opinions moved away from the middle. (2) Affective: feelings toward the other side. (3) Sorting: party support lines up with social groups.",
      "Researchers use several tools:",
      {table:[["What is measured","Example tool"],["Politicians’ positions","Scores built from how legislators vote. One example is DW-NOMINATE, made by Keith Poole and Howard Rosenthal for the US Congress."],["Citizens’ opinions","Survey questions placing people on scales, such as 0 (left) to 10 (right)"],["Feelings toward parties","“Feeling thermometers” from 0 (very cold) to 100 (very warm)"],["Social distance","Questions about being friends with, or having a relative marry, a supporter of another party"]]},
      "A common measure of affective polarization is a **gap**. Take how warmly people rate their own party, and subtract how warmly they rate other parties.",
      {ex:"In an election survey, supporters rate their own party at **74** on a 0–100 thermometer on average, and other parties at **31**.\n\nStep 1: Affective gap = 74 − 31 = **43 points**.\nStep 2: Twenty years earlier, the figures were 70 and 42, a gap of 28.\nStep 3: Change = 43 − 28 = **15 points**: affective polarization rose.\n\nNotice that warmth toward the own party rose only 4 points. Most of the change came from colder feelings toward the other side. A common mistake is to compare the own-party score only.", label:"Worked example: an affective gap"},
      {fig:'<svg viewBox="0 0 340 270"><text x="10" y="22">Earlier survey</text><text class="s" x="10" y="52">Own party</text><rect class="d-sage" x="96" y="38" width="168" height="22" rx="4" stroke-width="1.5"/><text x="272" y="54">70</text><text class="s" x="10" y="84">Other parties</text><rect class="d-gold" x="96" y="70" width="101" height="22" rx="4" stroke-width="1.5"/><text x="205" y="86">42</text><text class="s" x="96" y="112">gap: 28 points</text><text x="10" y="148">Later survey</text><text class="s" x="10" y="178">Own party</text><rect class="d-sage" x="96" y="164" width="178" height="22" rx="4" stroke-width="1.5"/><text x="282" y="180">74</text><text class="s" x="10" y="210">Other parties</text><rect class="d-gold" x="96" y="196" width="74" height="22" rx="4" stroke-width="1.5"/><text x="178" y="212">31</text><text class="s" x="96" y="238">gap: 43 points</text><text class="s" x="10" y="262">Feeling thermometer, 0 to 100 (invented data)</text></svg>', alt:"Two pairs of bars. Earlier survey: own party 70, other parties 42, a gap of 28 points. Later survey: own party 74, other parties 31, a gap of 43 points. The data are invented.", cap:"Affective polarization grows mainly when feelings toward the other side get colder."},
      "Using measures like this, Boxell, Gentzkow and Shapiro studied twelve OECD countries over about four decades (*Review of Economics and Statistics*, 2024). Affective polarization rose most in the United States. It rose less in Switzerland, France, Denmark, Canada and New Zealand, and fell in Japan, Australia, Britain, Norway, Sweden and Germany. One country’s trend is not the world’s trend.",
      {h:"Your turn 2"},
      "In another invented survey, people rate their own party at 68 and other parties at 40. Ten years later the figures are 66 and 46. In your notes, calculate both gaps and say whether affective polarization rose or fell. The answer is at the start of the next part."
    ]},
    {h:"Seeing more division than there is", body:[
      "**Answer to Your turn 2.** Earlier gap: 68 − 40 = **28**. Later gap: 66 − 46 = **20**. The gap shrank by 8 points, so affective polarization **fell**.",
      "Studies find that people often **overestimate** how far apart they are. Douglas Ahler and Gaurav Sood published a US study in 2018. People in it guessed how many of the other party’s supporters belonged to groups they linked with that party. Their guesses were far too high. Other studies in several countries find that people think the other side’s views are more extreme than they are.",
      "This matters because perceptions can shape behavior. If people believe the other side is extreme, they may trust it less and refuse to compromise, which can make division grow. Some experiments find that giving people accurate information about the other side’s views reduces dislike, at least for a while."
    ]},
    {h:"Causes and effects: an open debate", body:[
      "Researchers disagree about what drives polarization, and the answer probably differs between countries. The main explanations are:",
      {list:[
        "**Elites:** when politicians and parties move apart, their supporters follow their cues.",
        "**Media:** more partisan outlets and online sources make it easier to hear only one side. Lesson 11 showed that the evidence on social media is mixed.",
        "**Sorting and identity:** Lilliana Mason wrote *Uncivil Agreement* (2018). She argued that party, religion, region and other identities can line up. Then party loyalty becomes a strong identity. Dislike of the other side grows, even if views on policy don’t move apart.",
        "**Economic change:** some researchers link polarization to growing gaps between rich and poor, or to sudden job losses in some regions.",
        "**Institutions:** two-party systems under first past the post (Lesson 4) may turn politics into “us against them”. In multiparty systems, today’s rival may be tomorrow’s coalition partner. This idea is debated."
      ]},
      "The effects are also debated. Strong polarization can make compromise harder, lower trust and, in extreme cases, weaken acceptance of election results. But some political scientists note that clear differences between parties can give voters real choices and raise turnout. A complete absence of disagreement would not be healthy democracy either.",
      {tip:"When a writer says polarization is caused by one thing, check whether their evidence comes from one country and one time. Most findings do."}
    ]},
    {h:"Putting the unit together", body:[
      "This unit followed the path from a citizen’s view to a decision:",
      {ol:[
        "Elections do four jobs, but only if they are free and fair (Lesson 1), and only if people have the vote (Lesson 2).",
        "Election rules, formulas, district sizes and boundaries can turn the same votes into different seats (Lessons 3 to 5).",
        "Turnout depends on resources, motivation, being asked and the rules (Lesson 6).",
        "Parties turn many demands into a few choices. Party systems grow from social divisions and election rules (Lesson 7).",
        "Interest groups and movements try to influence decisions between elections. Some have far more money and skills (Lessons 8 and 9).",
        "Polls measure public opinion, with known strengths and limits (Lesson 10). Media shape it through agenda-setting and framing (Lesson 11).",
        "Polarization ties together election rules, parties, the media and identity (Lesson 12)."
      ]},
      "The ideas connect. Duverger’s law links electoral systems to party systems. Party systems affect whether governments are coalitions (Unit 14). And media framing affects public opinion and how movements find members.",
      "Unit 16, the last unit of the Political Science primer, turns to the rules that protect all of this: rights, courts and the rule of law. Free elections, free media and the right to organize all depend on them.",
      {h:"Your turn 3"},
      "Choose one idea from this unit that surprised you. In 3 sentences, write (1) the idea, (2) one real or invented example of it, and (3) how it connects to an idea from another lesson. Keep this private."
    ]},
    {h:"Check Your turn 3", body:[
      "**Answer to Your turn 3 (a model).** The idea: under first past the post, a party can win most seats with well under half the votes. Example: in Norland, 42% of the votes gave Party A 7 of 10 seats. Connection: this mechanical effect is part of Duverger’s law (Lesson 4), and it also explains why voters may vote strategically and why some countries have changed their electoral systems."
    ]},
    {h:"Common misconceptions", body:[
      {table:[["Misconception","Closer to the truth"],["Polarization is rising everywhere.","Studies of affective polarization find rises in some countries and falls in others."],["Polarization means people disagree more about issues.","That is ideological polarization. Affective polarization is about feelings. It can grow even when views don’t move apart."],["Social media is proven to be the main cause.","The evidence is mixed. Politicians, sorting, the economy and election rules may also play a part."],["Any disagreement is bad for democracy.","Clear differences can give voters real choices. Problems grow when dislike blocks compromise and trust."]]}
    ]},
    {h:"Key terms", body:[
      {terms:["political-polarization","affective-polarization","left-right-scale","party-identification","echo-chamber"]}
    ]}
   ],
   try:[
    {id:"e2u19-l12-x1", after:0, type:"sort", q:"Which kind of polarization does each finding show?", buckets:["Ideological","Affective","Sorting"], items:[
      {t:"More voters place themselves at 0 or 10 on a 0–10 left–right scale", b:0, why:"Opinions moving to the ends is ideological polarization."},
      {t:"Fewer people support middle positions on immigration policy", b:0, why:"Issue opinions moving apart."},
      {t:"People rate the other party much more coldly than ten years ago", b:1, why:"Feelings toward the other side: affective."},
      {t:"More people say they would not want a supporter of the other party as a neighbor", b:1, why:"Social distance is a measure of affective polarization."},
      {t:"Religious voters now mostly back one party and non-religious voters the other", b:2, why:"Party support lining up with a social group is sorting."}
    ]},
    {id:"e2u19-l12-x2", after:1, type:"number", q:"Supporters rate their own party at 72 and other parties at 27 on a 0–100 thermometer. What is the affective gap, in points?", answer:45, tol:0, unit:"points", why:"Gap = own-party rating − other-party rating = 72 − 27 = **45** points.", wrongs:[
      {v:99, tol:0, why:"This adds the two ratings. The gap is the difference: 72 − 27."},
      {v:72, tol:0, why:"72 is the own-party rating only. Subtract the other-party rating."},
      {v:35, tol:0, why:"Check the subtraction: 72 − 27 = 45."}
    ], hint2:"Subtract the other-party rating from the own-party rating."},
    {id:"e2u19-l12-x3", after:1, type:"mcq", q:"What did Boxell, Gentzkow and Shapiro (2024) find about affective polarization in twelve OECD countries?", options:[
      {t:"It rose most in the United States, rose less in five countries, and fell in six.", ok:true, why:"Right. Trends differed a lot between countries."},
      {t:"It rose by the same amount in every country.", why:"The trends were very different."},
      {t:"It fell in the United States.", why:"The United States had the largest rise."},
      {t:"They couldn’t measure it.", why:"They used feeling-thermometer and similar survey questions."}
    ]},
    {id:"e2u19-l12-x4", after:3, type:"match", q:"Match each explanation of polarization with its example.", pairs:[
      ["Elite cues","Party leaders take sharper positions, and their supporters follow","Voters follow signals from politicians."],
      ["Sorting and identity","Religion, region and party now line up, so party becomes a strong identity","Mason’s argument about aligned identities."],
      ["Media","People increasingly choose outlets that share their views","Partisan media make it easier to hear one side; evidence on effects is mixed."],
      ["Institutions","A two-party, winner-take-all system turns politics into “us against them”","Electoral rules may shape how competition feels. This is debated."]
    ]},
    {id:"e2u19-l12-x5", after:3, type:"mcq", q:"A study finds that people think 40% of the other party’s supporters hold an extreme view, when the true figure is 15%. Why does this matter?", options:[
      {t:"Believing the other side is extreme can reduce trust and compromise, which can deepen division.", ok:true, why:"Right. Misperceptions can feed affective polarization. Correcting them sometimes reduces dislike."},
      {t:"It proves the other party is extreme.", why:"The true figure is 15%. The belief is an overestimate."},
      {t:"It shows that surveys can’t measure opinions.", why:"The study used surveys to measure both the real and the perceived figures."},
      {t:"It doesn’t matter, because only people’s real views, not their beliefs about others, affect behavior.", why:"Perceptions affect how people treat others, even when they are wrong."}
    ]},
    {id:"e2u19-l12-x6", after:4, type:"explain", q:"Explain how an idea from the lessons on electoral systems can connect to polarization.", size:"2–4 sentences", model:"Under first past the post, Duverger’s law suggests that two large parties tend to dominate, because small parties win few seats and voters avoid wasting votes. With only two serious sides, politics can become “us against them”, which some researchers link to stronger affective polarization. In multiparty systems with coalitions, today’s rival may be tomorrow’s partner. This link is debated, and other causes matter too.", points:["Names an electoral-system idea (FPTP, Duverger’s law, coalitions)","Explains how it could affect polarization","Notes that the link is debated or that other causes matter"]}
   ],
   apply:{intro:"Look at polarization with a researcher’s questions. You don’t need to say anything about your own views or party.", tasks:[
     {t:"Read a polarization claim", how:["Find an article that says a country is polarized or divided.","Note which kind of polarization it means, from this lesson, and what evidence it gives.","Write which measure from this lesson would test the claim best."], write:"Article… Kind of polarization… Evidence given… Best measure to test it…"},
     {t:"Connect the unit", how:["Choose one country.","Write one sentence each on its electoral system (Lesson 3), its party system (Lesson 7) and one fact about its turnout (Lesson 6).","Write how these might be connected."], write:"Country… Electoral system… Party system… Turnout… Possible connections…"}
   ], proof:"Notes on one claim about polarization, using this lesson’s kinds of polarization. Also a short profile of one country: its electoral system, party system and turnout."},
   read:[{book:"ospol", where:"Chapter 12, Section 12.5 “Declining Global Trust in the Media”", note:"Read it after this lesson. Chapter 6, Section 6.2 “Political Culture: How People Express Their Political Identity” is useful background on political identity."}]
  }
  ],
  checkpoint:["e2u19-q02","e2u19-q09","e2u19-q15","e2u19-q20","e2u19-q27","e2u19-q34","e2u19-q39","e2u19-q45","e2u19-q51","e2u19-q57","e2u19-q63","e2u19-q69"],
  cpBank:[
    {id:"e2u19-cp01", lesson:"e2u19-l1", level:1, q:"In Westvale (invented), voting day is calm, but a week earlier the only opposition newspaper was shut down. Which condition of a free and fair election is most clearly harmed?", options:[
      {t:"A secret ballot for every voter on voting day", why:"Nothing suggests voters’ choices could be seen. The problem happened before voting day."},
      {t:"Free information during the campaign", ok:true, why:"Right. Closing the opposition newspaper limits what voters can learn before they choose."},
      {t:"An honest and open count", why:"The case says nothing about the count, which happens after voting."},
      {t:"Universal suffrage for adults", why:"Nobody lost the right to vote here."}
    ]},
    {id:"e2u19-cp02", lesson:"e2u19-l2", level:1, q:"A country’s 1920 law lets all adults vote, but local officials make some groups pass a hard reading test until 1960. When could those groups really use the vote?", options:[
      {t:"From 1920, because that is when the law changed", why:"The law gave the vote on paper, but the test kept people out in practice."},
      {t:"Only from about 1960, when the test ended", ok:true, why:"Right. Lesson 2 shows that a law and real access can be decades apart."},
      {t:"Never, because tests are always legal", why:"Such tests were banned in many places, for example by the US Voting Rights Act of 1965."},
      {t:"Before 1920, when there were no tests", why:"Before 1920 the law itself excluded them."}
    ]},
    {id:"e2u19-cp03", lesson:"e2u19-l3", level:2, q:"In a 100-seat MMP parliament, Party Q wins 30% of the party votes and 10 district seats. In a parallel system with 50 list seats, the same votes would give it how many seats in total?", options:[
      {t:"25 (10 district + 15 list)", ok:true, why:"Right. Parallel: 30% of the 50 list seats = 15, added to its 10 district seats. Under MMP it would get 30 in total."},
      {t:"30 seats, the same as under MMP", why:"That is the MMP result. Parallel list seats don’t top up the district seats."},
      {t:"40 seats (10 + 30)", why:"This adds a full 30% of 100 seats to the district seats, which neither system does."},
      {t:"10 seats, because only district seats count in a parallel system", why:"List seats count in both systems."}
    ]},
    {id:"e2u19-cp04", lesson:"e2u19-l4", level:2, q:"A 4-seat district uses D’Hondt. Votes: P 52,000, Q 26,000, R 22,000. Which result is correct?", options:[
      {t:"P 3, Q 1, R 0", why:"P’s third result is 52,000 ÷ 3 ≈ 17,333, smaller than R’s 22,000."},
      {t:"P 2, Q 1, R 1", ok:true, why:"Right. In order: 52,000 (P), 26,000 (P ÷ 2 and Q tie at 26,000, both win), then 22,000 (R). Next would be 17,333 (P), too late."},
      {t:"P 2, Q 2, R 0", why:"Q’s second result is 13,000, smaller than R’s 22,000."},
      {t:"P 1, Q 1, R 2", why:"R’s second result is only 11,000."}
    ]},
    {id:"e2u19-cp05", lesson:"e2u19-l5", level:2, q:"Ten districts have equal numbers of voters. A map gives Party M 80% of the votes in three districts and 40% in the seven others. M wins 3 of 10 seats with 52% of the votes overall. What has the map done?", options:[
      {t:"Created malapportionment", why:"Malapportionment is about unequal numbers of voters. The case is about how M’s voters are spread."},
      {t:"Packed and cracked M’s voters", ok:true, why:"Right. M’s votes are wasted in three packed districts and spread thinly across the rest."},
      {t:"Applied a legal threshold", why:"Thresholds belong to PR systems and keep small parties out."},
      {t:"Produced a fair, proportional result", why:"52% of the votes winning 30% of the seats is far from proportional."}
    ]},
    {id:"e2u19-cp06", lesson:"e2u19-l6", level:1, q:"Turnout rose after an invented country started sending every voter a letter listing whether their neighbors had voted. Which finding does this match?", options:[
      {t:"Social pressure raises turnout", ok:true, why:"Right. Gerber, Green and Larimer (2008) found a similar effect."},
      {t:"Compulsory voting raises turnout", why:"Nothing here makes voting compulsory."},
      {t:"Turnout depends only on close races", why:"The letter changed turnout, so it doesn’t depend only on how close the race is."},
      {t:"The paradox of voting is solved by money", why:"No money was involved; the letter used social pressure."}
    ]},
    {id:"e2u19-cp07", lesson:"e2u19-l7", level:2, q:"After a country switches from FPTP to large-district PR, the effective number of parties rises from 2.1 to 4.3. Which two ideas from this unit explain this best?", options:[
      {t:"Gerrymandering and malapportionment of the districts", why:"These are about district lines. Large-district PR mostly removes their effects."},
      {t:"Weaker Duverger effects (mechanical, psychological)", ok:true, why:"Right. Small parties now win seats, and voters no longer fear wasting votes, so more parties gain support."},
      {t:"Agenda-setting and priming", why:"These are media effects, not effects of electoral rules."},
      {t:"Selective incentives and free riding", why:"These explain interest-group membership, not the number of parties."}
    ]},
    {id:"e2u19-cp08", lesson:"e2u19-l8", level:2, q:"A trade rule costs each of 30 million households a few coins a year and gives 200 importers a large profit. Few households complain. Which idea explains their silence?", options:[
      {t:"The hostile media effect", why:"That explains how partisans see coverage, not why scattered groups stay silent."},
      {t:"Regulatory capture of the trade ministry by importers", why:"Capture is about regulators serving an industry. The question is why households don’t organize."},
      {t:"Olson’s collective action problem", ok:true, why:"Right. Each household loses little, so few will spend time organizing, while the small group gains a lot."},
      {t:"Strategic voting", why:"This is about lobbying and organizing, not choosing a candidate."}
    ]},
    {id:"e2u19-cp09", lesson:"e2u19-l9", level:3, q:"A neighborhood group meets officials at budget hearings and also holds yearly marches. A researcher wants to know if it is a social movement or an interest group. What should she check first?", options:[
      {t:"Whether it runs candidates for office under its own name", why:"Neither movements nor interest groups run candidates, so this doesn’t separate them."},
      {t:"Whether it relies mainly on public action over time or on insider access", ok:true, why:"Right. Movements rely on sustained public action and WUNC; interest groups lean more on lobbying."},
      {t:"Whether its members vote in national and local elections", why:"Members of both kinds of group may vote."},
      {t:"How many polls mention it", why:"Media attention doesn’t define what kind of group it is."}
    ]},
    {id:"e2u19-cp10", lesson:"e2u19-l10", level:3, q:"A poll of 1,600 people, weighted by age and region, shows 44% to 41%. A news site calls it a “clear lead”. Using Lessons 10 and 11, what is the best criticism?", options:[
      {t:"The 3-point gap is within the margin of error (about ±2.5 each), and calling it “clear” frames it as decisive", ok:true, why:"Right. 100 ÷ √1,600 = 2.5 points per party, more on the gap, and the headline adds a frame."},
      {t:"The poll is useless, because it was weighted", why:"Weighting is normal good practice."},
      {t:"1,600 people is too few to say anything at all", why:"It tells us the race is close, which is useful."},
      {t:"Headlines never frame poll results", why:"Choosing “clear lead” is a frame."}
    ]},
    {id:"e2u19-cp11", lesson:"e2u19-l11", level:3, q:"For two months, news focuses on hospital waiting times. A poll then finds that health is voters’ top issue, though views on what to do are unchanged. Which reading fits Lessons 10 and 11?", options:[
      {t:"Framing changed people’s opinions on health policy", why:"Views on what to do did not change, so this is not a change of opinion."},
      {t:"Agenda-setting made health seem more important", ok:true, why:"Right. Coverage changed what people think about, not what they think should be done."},
      {t:"The poll must have used a leading question", why:"Nothing suggests the wording was leading; the result fits agenda-setting."},
      {t:"The hostile media effect created the result", why:"That effect is about partisans seeing bias, not issue importance."}
    ]},
    {id:"e2u19-cp12", lesson:"e2u19-l12", level:3, q:"In an invented country, thermometer gaps rose from 20 to 38 points while issue opinions stayed similar, and religion and region now line up with party. What best describes this?", options:[
      {t:"Ideological polarization driven by new issues", why:"Issue opinions stayed similar, so it isn’t mainly ideological."},
      {t:"Affective polarization plus partisan sorting", ok:true, why:"Right. Feelings moved apart and identities lined up with party, without bigger policy disagreement."},
      {t:"Lower polarization, since opinions didn’t change", why:"A bigger thermometer gap means more affective polarization."},
      {t:"A dominant-party system in which one party always wins", why:"Nothing says one party keeps winning."}
    ]}
  ],
  codex:[
    {id:"free-and-fair-elections", title:"Free and fair elections, and the right to vote", aka:["electoral integrity","suffrage","secret ballot"], tags:["elections","democracy","political science"], summary:"What elections do, the conditions that make them free and fair across the whole electoral cycle, and how the right to vote spread.", levels:{
      starter:[
        "An **election** is a set of rules for turning many people’s choices into one decision. Elections choose representatives, let voters remove leaders, give winners the right to govern, and let power change hands without violence.",
        "These jobs work only if the election is **free and fair**. People must be able to vote without fear, choose between real options, and trust that votes are counted honestly. Think of a sports game: a fair result needs fair rules, a neutral referee, and both teams allowed to play.",
        "Not everyone has always been allowed to vote. Rules once excluded people because of property, sex, race or education. **Universal suffrage**, the vote for almost all adult citizens, is mostly a 20th-century achievement.",
        {key:"Holding an election is not enough. Ask whether the people in power could lose it."}
      ],
      builder:[
        "International standards start with Article 21 of the Universal Declaration of Human Rights (1948) and Article 25 of the International Covenant on Civil and Political Rights (1966): periodic, genuine elections with universal and equal suffrage and a secret ballot.",
        "Observers judge the whole **electoral cycle**:",
        {table:[["Stage","Main questions"],["Before voting day","Fair rules and boundaries? Accurate voter list? Can candidates run and campaign? Are media free?"],["On voting day","Can every eligible person vote? Is the ballot secret? Can observers watch?"],["After voting day","Is the count open and published in detail? Are complaints heard by a neutral body?"]]},
        "Elections are run by an **electoral management body**: independent (such as India’s Election Commission, set up by Article 324 of its constitution), governmental, or mixed. Domestic and international observers report on the process but don’t decide results.",
        "Dates for women’s suffrage (IPU chronology): New Zealand 1893 (vote; standing for Parliament 1919), Finland 1906, United Kingdom 1918 with conditions and 1928 on equal terms, United States 1920, Ecuador 1929 with conditions, Sri Lanka 1931, France 1944, Japan and Senegal 1945, India 1950, Switzerland 1971, Kuwait 2005."
      ],
      pro:[
        "Minimalist definitions of democracy (Schumpeter, 1942; Przeworski, 1991) focus on competitive elections that incumbents can lose. Wider definitions add civil liberties and the rule of law between elections. Regimes that hold elections they can’t lose are studied as electoral autocracies or competitive authoritarian regimes.",
        "Many violations happen long before voting day: candidate bans, skewed voter lists, unequal media access, or pressure on public employees. Judging an election by a calm voting day is the most common error.",
        "A suffrage date can mean a law on paper or the first election in which a group could really vote. Australia gave women the vote in 1902 but excluded Aboriginal people from federal voting rights until 1962; in the United States, the Fifteenth Amendment (1870) was undermined by literacy tests and poll taxes until the Voting Rights Act of 1965. Many people under colonial rule got the vote only with independence.",
        "Today’s debates concern the voting age (Brazil allows optional voting at 16), voting by non-citizen residents in local elections, prisoners’ voting rights and voting from abroad. Each country answers through its own laws and courts."
      ]},
      related:["electoral-systems","voting-behavior","political-participation-forms"],
      read:[{book:"ospol", where:"Chapter 8, Section 8.5 “What Are Elections and Who Participates?”"}],
      sources:[{t:"United Nations: Universal Declaration of Human Rights", url:"https://www.un.org/en/about-us/universal-declaration-of-human-rights"},{t:"Inter-Parliamentary Union: Women’s suffrage, a world chronology", url:"https://archive.ipu.org/wmn-e/suffrage.htm"},{t:"OpenStax, Introduction to Political Science, 8.5 What Are Elections and Who Participates?", url:"https://openstax.org/books/introduction-political-science/pages/8-5-what-are-elections-and-who-participates"}],
      checked:"2026-12"},
    {id:"electoral-systems", title:"Electoral systems: turning votes into seats", aka:["first past the post","proportional representation","D’Hondt","Duverger’s law","gerrymandering"], tags:["elections","electoral systems","political science"], summary:"The three families of electoral systems, how seats are counted, why district magnitude and thresholds matter, Duverger’s law, and how boundaries change results.", levels:{
      starter:[
        "An **electoral system** is the set of rules that turns votes into seats. The same votes can give very different parliaments under different rules.",
        "Under **first past the post**, each district elects one person, and whoever has the most votes wins. Under **proportional representation**, each party gets a share of seats close to its share of votes. **Mixed** systems combine the two.",
        "Imagine sharing a pizza. One rule gives the whole pizza to whoever is hungriest; another cuts slices by how hungry each person is. Neither rule is “correct”: they serve different goals.",
        {key:"Electoral rules are choices about values: a clear winner and a local member, or seats that match votes."}
      ],
      builder:[
        {table:[["Family","Main systems","Examples (International IDEA, checked Dec 2026)"],["Plurality or majority","FPTP, two-round, alternative vote","India, Canada, Nigeria (FPTP); France (two-round); Australia’s House (AV)"],["Proportional","List PR, STV","Brazil, Indonesia, South Africa, Spain (list PR); Ireland, Malta (STV)"],["Mixed","MMP, parallel","Germany, New Zealand (MMP); Japan, Philippines (parallel)"]]},
        "**D’Hondt method:** divide each party’s votes by 1, 2, 3…, and give the seats to the biggest results. With votes of 42,000, 30,000, 18,000 and 10,000 in a 6-seat district, the seats are 3, 2, 1 and 0. Spain’s 1985 election law uses D’Hondt; Sainte-Laguë (dividing by 1, 3, 5…) is kinder to small parties.",
        "**District magnitude** (M, seats per district) matters most: the larger M is, the more proportional the result. **Thresholds** (for example 3.25% in Israel since 2014) keep small parties out.",
        "**Boundaries:** gerrymandering packs or cracks voters; malapportionment gives districts unequal numbers of voters. Many countries use independent commissions to draw lines."
      ],
      pro:[
        "**Duverger’s law** (Maurice Duverger, 1951): plurality rule in single-member districts tends toward two parties, through a mechanical effect (small parties under-rewarded) and a psychological effect (strategic voting). Gary Cox (1997) showed the logic works at district level, generalized as the M + 1 rule. FPTP countries with regionally concentrated parties, such as India, Canada and the United Kingdom, have more than two parties in parliament. Some researchers argue causation also runs from party systems to the choice of electoral system.",
        "In MMP, list seats correct district results; in parallel systems, they don’t. New Zealand adopted MMP after a 1993 referendum (first used 1996).",
        "Measuring gerrymanders: seats–votes comparisons, wasted-vote measures such as the efficiency gap (Stephanopoulos and McGhee, 2015), and computer simulations of thousands of legal maps. Geography can produce bias without intent (Chen and Rodden, 2013). In *Rucho v. Common Cause* (2019) the US Supreme Court said federal courts can’t decide claims of partisan gerrymandering; *Reynolds v. Sims* (1964) set “one person, one vote” for state legislatures."
      ]},
      related:["free-and-fair-elections","political-parties","voting-behavior"],
      read:[{book:"ospol", where:"Chapter 8, Section 8.6 “How Do People Participate in Elections?”"}],
      sources:[{t:"International IDEA: Electoral System Design Database, electoral system for national legislature", url:"https://www.idea.int/data-tools/question-view/130355"},{t:"Spain: Ley Orgánica 5/1985 del Régimen Electoral General (BOE)", url:"https://www.boe.es/eli/es/lo/1985/06/19/5/con"},{t:"OpenStax, Introduction to Political Science, 8.6 How Do People Participate in Elections?", url:"https://openstax.org/books/introduction-political-science/pages/8-6-how-do-people-participate-in-elections"}],
      checked:"2026-12"},
    {id:"voting-behavior", title:"Voting behavior: whether and how people vote", aka:["turnout","party identification","retrospective voting","compulsory voting"], tags:["elections","voters","political science"], summary:"Why people vote or stay home, how turnout is measured, and the main explanations of how voters choose.", levels:{
      starter:[
        "Voting research asks two main questions: **whether** people vote, and **how** they choose.",
        "Turnout is the share of eligible people who voted. People may not vote because they **can’t** (no time, confusing rules), **don’t want to** (no interest, feel unheard), or because **nobody asked** them.",
        "When people do vote, many follow a party they have supported for years. Others judge the government by how things went, or choose by issue or leader.",
        {key:"Habits, feelings of duty, social networks and rules explain much of voting, not only calculation."}
      ],
      builder:[
        "**Measuring turnout:** votes ÷ registered voters, or votes ÷ voting-age population. International IDEA publishes both; compare like with like.",
        "**The paradox of voting** (Downs, 1957): one vote rarely decides a big election, yet people vote. Riker and Ordeshook (1968) added a term D for duty and satisfaction.",
        "**Civic voluntarism model** (Verba, Schlozman and Brady, 1995): resources, engagement and recruitment. Field experiments show voting can form a habit (Gerber, Green and Shachar, 2003) and that social pressure raises turnout (Gerber, Green and Larimer, 2008).",
        "**Rules:** enforced compulsory voting (for example Argentina since 1912, Australia since 1924, Belgium, Brazil, Uruguay) and automatic registration raise turnout.",
        "**How people choose:** social groups; party identification (*The American Voter*, 1960); issues; retrospective voting (Fiorina, 1981); leaders. Several often act at once."
      ],
      pro:[
        "Since the 1970s many democracies show **dealignment**: weaker party attachments and more vote switching. Strategic voting under plurality rules links voter choice to Duverger’s psychological effect.",
        "Lijphart (1997) argued that unequal turnout biases policy toward voters and proposed compulsory voting; critics stress the freedom not to vote and the risk of uninformed votes. Whether policy follows voters more than non-voters is an empirical question that depends partly on whether their views differ.",
        "Cautions: turnout comparisons need the same denominator; self-reported voting in surveys is inflated by social desirability bias; and findings from one country’s experiments may not transfer to systems with different registration rules."
      ]},
      related:["free-and-fair-elections","political-parties","political-participation-forms"],
      read:[{book:"ospol", where:"Chapter 5, Section 5.1 “What Is Political Participation?”"}],
      sources:[{t:"International IDEA: Compulsory voting", url:"https://www.idea.int/data-tools/data/voter-turnout/compulsory-voting"},{t:"International IDEA: Voter Turnout Database", url:"https://www.idea.int/data-tools/question-view/576"}],
      checked:"2026-12"},
    {id:"political-parties", title:"Political parties and party systems", aka:["party system","effective number of parties","cleavages","dominant party"], tags:["parties","political science"], summary:"What parties do, where they come from, how they have changed, and how to classify and count party systems.", levels:{
      starter:[
        "A **political party** is an organized group that puts forward candidates under a shared name to win power. Parties turn hundreds of candidates and demands into a few choices voters can compare.",
        "A party label is like a brand on a food package: you don’t test every product, but the brand tells you roughly what to expect.",
        "A **party system** is the pattern of parties in a country: one dominant party, two big parties, or many parties that often govern in coalitions.",
        {key:"Parties bring interests together, recruit leaders, give voters shortcuts, and organize government and opposition."}
      ],
      builder:[
        "**Origins:** Lipset and Rokkan (1967) traced European parties to four cleavages: center–periphery, state–church, land–industry and owners–workers. Elsewhere, ethnicity, language, caste, region and independence struggles often matter more; newer divisions include education and city versus countryside.",
        "**Changing forms:** mass parties; catch-all parties (Kirchheimer, 1966); cartel parties relying on state funding (Katz and Mair, 1995). Membership has fallen in most European democracies (van Biezen, Mair and Poguntke, 2012).",
        "**Types of system:** one-party state; dominant-party (in Mexico, the PRI and the parties before it held the presidency 1929–2000; Japan’s LDP governed 1955–1993); two-party; multiparty, moderate or polarized (Sartori, 1976).",
        {ex:"Effective number of parties = 1 ÷ (sum of squared shares). Shares 0.4, 0.3, 0.2, 0.1: squares add to 0.30, so the effective number is 3.33.", label:"Laakso and Taagepera (1979)"}
      ],
      pro:[
        "Party systems result from both society (cleavages) and institutions (electoral systems, presidentialism, federalism). Duverger’s law and Cox’s M + 1 rule link electoral rules to the number of parties; Lipset and Rokkan’s “freezing” describes stability that has weakened with dealignment.",
        "A dominant party may win because voters prefer it, because the field is tilted, or both; classification needs evidence on competition, not only results.",
        "Critics of parties point to closed leadership, finance and low trust; populist movements often campaign against established parties. Defenders argue large-scale democracy needs organizations that aggregate interests into a few clear choices."
      ]},
      related:["electoral-systems","voting-behavior","interest-groups-lobbying","polarization"],
      read:[{book:"ospol", where:"Chapter 8, Sections 8.3 “Political Parties” and 8.4 “What Are the Limits of Parties?”"}],
      sources:[{t:"OpenStax, Introduction to Political Science, Chapter 8 Introduction", url:"https://openstax.org/books/introduction-political-science/pages/8-introduction"}],
      checked:"2026-12"},
    {id:"interest-groups-lobbying", title:"Interest groups and lobbying", aka:["pressure groups","advocacy","pluralism","corporatism","lobbying regulation"], tags:["interest groups","political science"], summary:"What interest groups are, why some organize more easily than others, how they seek influence, and how lobbying is regulated.", levels:{
      starter:[
        "An **interest group** tries to influence public decisions without running candidates. Unions, business associations, professional bodies, cause groups, community groups and even cities can be interest groups.",
        "**Lobbying** means talking to officials to influence a decision. It is legal in most democracies; bribery is not.",
        "Small groups with a lot at stake often organize more easily than big groups where each person has only a little at stake.",
        {key:"Groups give officials information and demands. The debate is about who gets heard, and how openly."}
      ],
      builder:[
        "**Olson (1965):** large, scattered groups face the free-rider problem; groups use **selective incentives** (benefits for members only). Concentrated gains and scattered costs favor the small group.",
        "**Strategies:** insider (meetings, evidence, advisory committees, consultations) and outsider (media, petitions, events, court cases); many groups use both. Risks include the **revolving door** and **regulatory capture** (Stigler, 1971).",
        {table:[["","Pluralism","Corporatism"],["Who","Many competing groups","A few peak organizations"],["How","Lobby from outside","Negotiate with government"],["Worry","Unequal resources","Outsiders excluded"]]},
        "**Regulation:** lobbying registers (US Lobbying Disclosure Act 1995, EU Transparency Register), cooling-off periods, published ministerial meetings, donation limits. The OECD adopted lobbying principles in 2010 and revised them in 2024."
      ],
      pro:[
        "Dahl’s *Who Governs?* (1961) defended pluralism from a study of one city; Schattschneider (1960) replied that the “heavenly chorus sings with a strong upper-class accent”. Schmitter (1974) analyzed corporatist bargaining, often illustrated by Austria, the Nordic countries and the Netherlands.",
        "Access is easier to measure than influence. Meeting records show who was heard; showing influence needs comparing outcomes with each side’s demands, and controlling for what the government would have done anyway.",
        "Cause groups with millions of members challenge a narrow reading of Olson: values and identity also drive membership, and digital tools lower the cost of organizing."
      ]},
      related:["political-parties","political-participation-forms"],
      read:[{book:"ospol", where:"Chapter 8, Sections 8.1 “What Is an Interest Group?” and 8.2 “What Are the Pros and Cons of Interest Groups?”"}],
      sources:[{t:"OECD: Recommendation of the Council on Transparency and Integrity in Lobbying and Influence", url:"https://legalinstruments.oecd.org/public/doc/256/256.en.pdf"},{t:"OpenStax, Introduction to Political Science, Chapter 8 Introduction", url:"https://openstax.org/books/introduction-political-science/pages/8-introduction"}],
      checked:"2026-12"},
    {id:"political-participation-forms", title:"Forms of political participation and social movements", aka:["civic engagement","protest","citizens’ assembly","participatory budgeting","civil resistance"], tags:["participation","social movements","political science"], summary:"The many ways people take part in politics beyond voting, how social movements work, and what research says about their outcomes.", levels:{
      starter:[
        "**Political participation** is anything ordinary people do to influence government: voting, contacting officials, campaigning, petitions, boycotts, demonstrations and more. **Civic engagement** is wider: working with others for the community.",
        "Two questions sort most forms: is it done alone or with others, and through official channels or outside them?",
        "A **social movement** is many people acting together over time for or against change, such as campaigns for the vote, independence or the environment.",
        {key:"Voting is one form of participation among many."}
      ],
      builder:[
        "Barnes, Kaase and colleagues (*Political Action*, 1979) separated conventional and unconventional forms; many “unconventional” forms are now ordinary.",
        "Charles Tilly (2004): movements combine a sustained campaign, a **repertoire of contention** and displays of worthiness, unity, numbers and commitment (WUNC). Explanations of their rise: grievances, resource mobilization, political opportunities, framing, new social movements.",
        "Newer forms: **citizens’ assemblies** chosen by lottery (Ireland, 2016–2018), **participatory budgeting** (Porto Alegre, Brazil, 1989), online campaigns and connective action (Bennett and Segerberg, 2012).",
        "Putnam (*Bowling Alone*, 2000) argued US civic engagement declined; Norris (*Democratic Phoenix*, 2002) argued participation changed form."
      ],
      pro:[
        "Chenoweth and Stephan (*Why Civil Resistance Works*, 2011) found that major nonviolent campaigns from 1900 to 2006 were more than twice as likely to succeed as violent ones; Chenoweth later (2020) reported lower success rates in the 2010s, still above those of violent campaigns. Debates concern definitions of success and nonviolence and selection effects.",
        "Measuring movement outcomes is hard: changes may have happened anyway, or through elections, courts or the economy. Outcomes include policy, agenda, public opinion, new parties and culture, and sometimes backlash.",
        "Research findings about past campaigns describe patterns; they are not advice for any particular situation."
      ]},
      related:["interest-groups-lobbying","voting-behavior","free-and-fair-elections"],
      read:[{book:"ospol", where:"Chapter 5, Section 5.3 “How Do Individuals Participate Other Than Voting?”"}],
      sources:[{t:"Harvard Kennedy School: Why Civil Resistance Works", url:"https://www.hks.harvard.edu/publications/why-civil-resistance-works"},{t:"OpenStax, Introduction to Political Science, Chapter 5 Introduction", url:"https://openstax.org/books/introduction-political-science/pages/5-introduction"}],
      checked:"2026-12"},
    {id:"public-opinion-polling", title:"Public opinion and polling", aka:["opinion polls","margin of error","weighting","nonresponse"], tags:["public opinion","polls","political science"], summary:"What public opinion is, how polls use samples, how to read a margin of error, and why polls sometimes miss.", levels:{
      starter:[
        "**Public opinion** is the range of views people in a population hold on political questions. A **poll** asks a sample of people to estimate what everyone thinks.",
        "Tasting a well-stirred soup with one spoon tells you how the whole pot tastes. A poll works the same way, but only if the “soup is stirred”: if everyone had a fair chance to be chosen.",
        "Comments, demonstrations and letters show what some people think. They are self-selected, so they don’t show the whole public.",
        {key:"Who is in a sample matters more than how many."}
      ],
      builder:[
        "**Samples:** random (probability) samples, quota samples, online panels. The 1936 *Literary Digest* poll had over two million replies and picked the wrong winner; Gallup’s smaller sample was right.",
        {ex:"Margin of error (points) ≈ 100 ÷ √(sample size). 1,000 people: about ±3. 2,500: about ±2. Halving the margin needs four times the sample.", label:"Rule of thumb", mono:true},
        "The margin on the gap between two parties is roughly twice the margin on each; subgroups have bigger margins.",
        "**Weighting:** weight = population share ÷ sample share. **Other errors:** nonresponse bias, question wording, social desirability, likely-voter models."
      ],
      pro:[
        "After the UK’s 2015 polling miss, an inquiry for the British Polling Council and Market Research Society (2016) found unrepresentative samples to be the main cause. After 2016 in the United States, an AAPOR review (2017) found national polls fairly accurate but many state polls off, citing late deciders and lack of weighting by education.",
        "The margin of error covers sampling error only. Weighting helps only if respondents within each group resemble non-respondents. Averages of polls reduce random error but not shared bias.",
        "A poll is a snapshot, not a forecast. Check the sponsor, sample size and method, dates, exact wording, weighting and margin of error before trusting a headline."
      ]},
      related:["voting-behavior","political-communication-media","polarization"],
      read:[{book:"ospol", where:"Chapter 5, Section 5.5 “How Do We Measure Public Opinion?”"}],
      sources:[{t:"OpenStax, Introduction to Political Science, Chapter 5 Introduction", url:"https://openstax.org/books/introduction-political-science/pages/5-introduction"}],
      checked:"2026-12"},
    {id:"political-communication-media", title:"Political communication: agenda-setting and framing", aka:["media effects","framing","agenda-setting","two-step flow","hostile media effect"], tags:["media","communication","political science"], summary:"How political messages reach people, and how media shape what people think about and how they think about it.", levels:{
      starter:[
        "Most political information reaches us through others: news, posts, speeches and conversations. That is **political communication**.",
        "Media often don’t tell us what to think. They strongly affect **what we think about** (agenda-setting) and **how we think about it** (framing).",
        "A frame is like a camera angle: the same scene looks different depending on what is in the picture.",
        {key:"Every story selects something. Notice the frame and ask what another frame would show."}
      ],
      builder:[
        "**Two-step flow** (Katz and Lazarsfeld, 1955): ideas pass from media to opinion leaders, then to others.",
        "**Agenda-setting:** McCombs and Shaw’s Chapel Hill study (1968 election, published 1972). **Priming:** issues in the news become the standards for judging leaders.",
        "**Framing** (Entman, 1993): equivalence frames reword the same fact (Tversky and Kahneman, 1981); emphasis frames stress different considerations (Nelson, Clawson and Oxley, 1997).",
        "**Hostile media effect** (Vallone, Ross and Lepper, 1985): partisans on both sides see the same coverage as biased against them."
      ],
      pro:[
        "Frame effects are weaker for people with strong prior views and when competing frames circulate. Media systems differ between countries (Hallin and Mancini, 2004).",
        "Evidence on echo chambers and algorithms is mixed. Large 2020 experiments with US Facebook and Instagram users (published 2023) changed what people saw for three months without measurable change in political attitudes in that period; very one-sided news diets appear concentrated in a small, highly interested minority.",
        "A reading checklist: who is speaking and who paid; what is on the agenda and missing; the frame; the evidence (lateral reading); one’s own reaction."
      ]},
      related:["public-opinion-polling","polarization"],
      read:[{book:"ospol", where:"Chapter 12, Section 12.3 “How Do Media and Elections Interact?”"}],
      sources:[{t:"OpenStax, Introduction to Political Science, Chapter 12 Introduction", url:"https://openstax.org/books/introduction-political-science/pages/12-introduction"}],
      checked:"2026-12"},
    {id:"polarization", title:"Political polarization", aka:["affective polarization","ideological polarization","partisan sorting"], tags:["polarization","public opinion","political science"], summary:"The kinds of polarization, how they are measured, cross-country evidence, and the debate about causes and effects.", levels:{
      starter:[
        "**Polarization** means views or loyalties moving apart toward two poles, with fewer people in the middle.",
        "It can mean disagreeing more about issues (**ideological**), disliking the other side more (**affective**), or parties lining up with social groups (**sorting**).",
        "People often think the other side is more extreme than it really is.",
        {key:"Ask which kind of polarization, among whom, and measured how."}
      ],
      builder:[
        "**Measures:** roll-call scores for legislators (DW-NOMINATE, Poole and Rosenthal); survey scales of opinion; feeling thermometers (0–100); social distance questions.",
        {ex:"Affective gap = own-party rating − other-party rating. 74 − 31 = 43 points.", label:"Affective gap"},
        "Boxell, Gentzkow and Shapiro (*Review of Economics and Statistics*, 2024) studied twelve OECD countries over about four decades: the largest rise was in the United States; smaller rises in Switzerland, France, Denmark, Canada and New Zealand; falls in Japan, Australia, Britain, Norway, Sweden and Germany.",
        "Misperception: Ahler and Sood (2018) found US respondents greatly overestimated how many of the other party’s supporters belonged to stereotyped groups."
      ],
      pro:[
        "Debated causes: elite cues; partisan and digital media (evidence mixed); sorting and aligned identities (Mason, *Uncivil Agreement*, 2018); economic inequality and shocks; institutions such as two-party, winner-take-all systems.",
        "Elite and mass polarization can diverge. Effects may include gridlock and lower trust, but clear party differences can also offer real choices and raise turnout.",
        "Most findings come from one country, often the United States; generalizing needs comparative evidence."
      ]},
      related:["political-parties","political-communication-media","public-opinion-polling"],
      read:[{book:"ospol", where:"Chapter 12, Section 12.5 “Declining Global Trust in the Media”"}],
      sources:[{t:"Boxell, Gentzkow and Shapiro, Cross-Country Trends in Affective Polarization (paper, Harvard)", url:"https://scholar.harvard.edu/sites/scholar.harvard.edu/files/shapiro/files/cross-polar.pdf"}],
      checked:"2026-12"}
  ],
  terms:[
    {id:"election", term:"Election", def:"A formal process in which people choose someone for a public position, or decide a question, by casting votes that are counted under agreed rules.", codex:"free-and-fair-elections"},
    {id:"free-and-fair-election", term:"Free and fair election", def:"An election in which people can take part and choose without fear, and the rules treat every voter and candidate equally, before, during and after voting day.", codex:"free-and-fair-elections"},
    {id:"secret-ballot", term:"Secret ballot", def:"Voting in private, so that nobody can see how a person voted. It protects voters from pressure, punishment and vote buying.", codex:"free-and-fair-elections"},
    {id:"suffrage", term:"Suffrage", def:"The right to vote in public elections. It is also called the franchise.", codex:"free-and-fair-elections"},
    {id:"universal-suffrage", term:"Universal suffrage", def:"A rule that almost every adult citizen can vote, whatever their sex, wealth, race, religion or education. Countries still set limits such as age and citizenship.", codex:"free-and-fair-elections"},
    {id:"electoral-system", term:"Electoral system", def:"The set of rules that turns votes into seats: how people vote, how districts are drawn and how the votes are counted.", codex:"electoral-systems"},
    {id:"first-past-the-post", term:"First past the post (FPTP)", def:"An electoral system in which each district elects one member, and the candidate with the most votes wins, even with less than half.", codex:"electoral-systems"},
    {id:"two-round-system", term:"Two-round system", def:"A majority system: if no candidate wins more than half the votes in the first round, a second round is held, often between the top two.", codex:"electoral-systems"},
    {id:"alternative-vote", term:"Alternative vote", def:"A majority system in which voters rank candidates. The last candidate is removed and their ballots move to next choices until someone has more than half. Also called preferential or ranked-choice voting.", codex:"electoral-systems"},
    {id:"proportional-representation", term:"Proportional representation (PR)", def:"A family of electoral systems that aims to give each party a share of seats close to its share of votes, using districts that elect several members.", codex:"electoral-systems"},
    {id:"single-transferable-vote", term:"Single transferable vote (STV)", def:"A proportional system in which voters rank candidates in districts that elect several members. Votes a winner doesn’t need, and votes for removed candidates, move to next choices.", codex:"electoral-systems"},
    {id:"mixed-electoral-system", term:"Mixed electoral system", def:"A system that elects some members in districts (often by plurality) and some from party lists. In mixed-member proportional systems the list seats correct the result; in parallel systems they don’t.", codex:"electoral-systems"},
    {id:"dhondt-method", term:"D’Hondt method", def:"A highest-averages formula for sharing seats under PR. Each party’s votes are divided by 1, 2, 3 and so on, and the seats go to the biggest results. It tends to help larger parties a little.", codex:"electoral-systems"},
    {id:"district-magnitude", term:"District magnitude", def:"The number of seats a district elects, written M. Under first past the post M = 1. The larger M is, the more proportional the result tends to be.", codex:"electoral-systems"},
    {id:"electoral-threshold", term:"Electoral threshold", def:"The minimum share of votes a party needs before it can win seats, for example 3.25% in Israel. Small district magnitude also creates a natural threshold.", codex:"electoral-systems"},
    {id:"strategic-voting", term:"Strategic voting", def:"Voting for a candidate or party that is not your first choice because it has a better chance of winning. Also called tactical voting.", codex:"voting-behavior"},
    {id:"duvergers-law", term:"Duverger’s law", def:"Maurice Duverger’s 1951 claim that plurality rule in single-member districts tends to produce a two-party system, through mechanical and psychological effects. It is a tendency with many exceptions.", codex:"electoral-systems"},
    {id:"gerrymandering", term:"Gerrymandering", def:"Drawing district boundaries to give an advantage to one party or group, mainly by packing the other side’s voters into a few districts or cracking them across many.", codex:"electoral-systems"},
    {id:"malapportionment", term:"Malapportionment", def:"Districts with very different numbers of voters each electing the same number of members, so that a vote in a small district carries more weight.", codex:"electoral-systems"},
    {id:"voter-turnout", term:"Voter turnout", def:"The share of people who could vote who actually voted. It is measured as a share of registered voters or of the voting-age population, which can give different numbers.", codex:"voting-behavior"},
    {id:"paradox-of-voting", term:"Paradox of voting", def:"Anthony Downs’s 1957 puzzle: one vote almost never decides a large election and voting has costs, so a purely self-interested person might not vote. Yet millions do.", codex:"voting-behavior"},
    {id:"compulsory-voting", term:"Compulsory voting", def:"A rule that citizens must vote, or at least attend the polling station, with a small penalty if they don’t. Some countries enforce it and some don’t.", codex:"voting-behavior"},
    {id:"political-party", term:"Political party", def:"An organized group that puts forward candidates for public office under a shared name and tries to win power to carry out its program.", codex:"political-parties"},
    {id:"social-cleavage", term:"Social cleavage", def:"A deep, lasting division in a society, such as region, religion, class or language, that can shape which parties exist and who votes for them (Lipset and Rokkan, 1967).", codex:"political-parties"},
    {id:"party-identification", term:"Party identification", def:"A voter’s lasting feeling of attachment to a party, often learned in the family, which shapes how they see candidates and issues.", codex:"voting-behavior"},
    {id:"party-system", term:"Party system", def:"The pattern of parties that compete in a country: how many there are, how big they are and how they relate to each other.", codex:"political-parties"},
    {id:"two-party-system", term:"Two-party system", def:"A party system in which two large parties take turns in power and other parties win few seats.", codex:"political-parties"},
    {id:"multiparty-system", term:"Multiparty system", def:"A party system in which three or more parties win significant shares of seats, and governments are often coalitions.", codex:"political-parties"},
    {id:"effective-number-of-parties", term:"Effective number of parties", def:"A measure of how many parties really compete, which counts big parties more than small ones: 1 divided by the sum of each party’s squared share (Laakso and Taagepera, 1979).", codex:"political-parties"},
    {id:"interest-group", term:"Interest group", def:"An organized group that tries to influence public decisions without putting forward its own candidates for office. Also called a pressure group or advocacy group.", codex:"interest-groups-lobbying"},
    {id:"lobbying", term:"Lobbying", def:"Communicating with officials, such as legislators, ministers or civil servants, to influence a decision. It is legal in most democracies, unlike bribery.", codex:"interest-groups-lobbying"},
    {id:"interest-group-pluralism", term:"Pluralism (interest groups)", def:"The view that politics is open competition among many groups and no single elite controls every decision (Robert Dahl, 1961). Critics say the competition is unequal.", codex:"interest-groups-lobbying"},
    {id:"corporatism", term:"Corporatism", def:"A pattern in which a few large peak organizations, usually of employers and workers, negotiate policy with the government. Also called neo-corporatism.", codex:"interest-groups-lobbying"},
    {id:"political-participation", term:"Political participation", def:"Activities by ordinary people that aim to influence government, its decisions or who holds power: voting, campaigning, contacting officials, petitions, boycotts, demonstrations and more.", codex:"political-participation-forms"},
    {id:"civic-engagement", term:"Civic engagement", def:"Working with others to improve community life, whether or not it involves government, such as volunteering or joining local associations.", codex:"political-participation-forms"},
    {id:"repertoire-of-contention", term:"Repertoire of contention", def:"Charles Tilly’s term for the set of methods that people in a given time and place know how to use to make claims, such as marches, petitions, strikes and sit-ins.", codex:"political-participation-forms"},
    {id:"civil-disobedience", term:"Civil disobedience", def:"Openly and peacefully breaking a law that is seen as unjust, and accepting the penalty, to draw attention to the injustice.", codex:"political-participation-forms"},
    {id:"citizens-assembly", term:"Citizens’ assembly", def:"A group of ordinary people chosen by lottery to reflect the population, who hear from experts, discuss an issue and recommend a decision.", codex:"political-participation-forms"},
    {id:"public-opinion", term:"Public opinion", def:"The range of views that people in a population hold on political questions: what share hold each view, how strongly, and how views differ between groups.", codex:"public-opinion-polling"},
    {id:"opinion-poll", term:"Opinion poll", def:"A survey that asks a sample of people questions in order to estimate the views of a whole population.", codex:"public-opinion-polling"},
    {id:"poll-weighting", term:"Weighting (in polls)", def:"Adjusting poll results so that the sample matches the population on known facts such as age, sex, region and education. Weight = population share ÷ sample share.", codex:"public-opinion-polling"},
    {id:"political-communication", term:"Political communication", def:"How political information and messages are produced, spread and received among governments, parties, media and citizens, from news and speeches to posts and conversations.", codex:"political-communication-media"},
    {id:"framing-politics", term:"Framing (in politics)", def:"Choosing which parts of an issue to highlight, so that some causes, judgments and solutions seem more natural than others. Equivalence frames reword the same fact; emphasis frames stress different considerations.", codex:"political-communication-media"},
    {id:"political-polarization", term:"Political polarization", def:"The movement of political views or loyalties apart, toward two opposite poles, with fewer people in the middle. It can be ideological or affective, and among politicians or citizens.", codex:"polarization"},
    {id:"affective-polarization", term:"Affective polarization", def:"Polarization of feelings: people like their own party more and dislike or distrust other parties’ supporters, often measured by the gap on 0–100 feeling thermometers.", codex:"polarization"}
  ],
  bank:[
    {id:"e2u19-q01", lesson:"e2u19-l1", level:1, q:"Which of these is one of the main jobs that elections do?", options:[
      {t:"Giving the winners legitimacy, so people accept their right to govern", ok:true, why:"Correct. Legitimacy is one of the four jobs, with choosing representatives, accountability and a peaceful change of power."},
      {t:"Guaranteeing that the best-qualified person always wins, because voters compare every candidate’s record", why:"Elections let voters choose. They don’t guarantee any particular quality in the winner."},
      {t:"Replacing the need for courts and laws", why:"Elections choose people and sometimes decide questions. Courts and laws are still needed."},
      {t:"Making sure every voter gets the result they wanted", why:"In any election some voters lose. Elections turn many choices into one decision."}
    ]},
    {id:"e2u19-q02", lesson:"e2u19-l1", level:1, q:"What does the Universal Declaration of Human Rights (1948) say about how elections should be held?", options:[
      {t:"By universal and equal suffrage, with a secret vote or an equivalent free procedure", ok:true, why:"Correct. Article 21 calls for periodic and genuine elections with universal and equal suffrage and a secret vote."},
      {t:"Only by proportional representation", why:"The Declaration doesn’t choose an electoral system. Countries use many systems."},
      {t:"Every year, on the same day in every country", why:"It says “periodic”, not yearly, and sets no common date."},
      {t:"Only for citizens who own property", why:"It says “universal and equal suffrage”, the opposite of a property rule."}
    ]},
    {id:"e2u19-q03", lesson:"e2u19-l1", level:2, q:"Kofi reads that an election in an invented country had “no incidents on voting day”. What should he check before calling it free and fair?", options:[
      {t:"Whether opposition candidates could run and campaign, and whether the count was open", ok:true, why:"Right. Many problems happen before or after voting day, so a calm voting day is not enough."},
      {t:"Only how many people voted", why:"High turnout can happen in unfair elections too. It says nothing about choice or the count."},
      {t:"Whether the winning party got more than half the votes", why:"The size of the win doesn’t show whether the process was fair."},
      {t:"Nothing else: a calm voting day with no reported incidents proves the whole election was fair", why:"Voting day is one stage. Candidate bans or a hidden count can make an election unfair."}
    ]},
    {id:"e2u19-q04", lesson:"e2u19-l1", level:2, q:"In which case is the secret ballot clearly broken?", options:[
      {t:"Factory workers must show a photo of their marked ballot to a manager.", ok:true, why:"Correct. Others can now see each worker’s vote, which allows pressure and punishment."},
      {t:"Voters mark their ballots alone behind a screen.", why:"That is how the secret ballot is supposed to work."},
      {t:"Officials count the ballots in front of observers.", why:"The count is public, but individual ballots are not linked to names. Secrecy is kept."},
      {t:"The voter list is published so people can check that their own names are on it.", why:"Publishing who may vote doesn’t show how anyone voted."}
    ]},
    {id:"e2u19-q05", lesson:"e2u19-l1", level:3, q:"In an invented country, the government has never lost an election. Observers report free voting and an honest count, but also that opposition leaders are often arrested and TV stations are state-owned. How would many political scientists describe this regime?", options:[
      {t:"An electoral autocracy, or competitive authoritarian regime", ok:true, why:"Right. Elections are held and the count may be honest, but the field is tilted so much that the government can’t really lose."},
      {t:"A full democracy, because the count was honest", why:"An honest count isn’t enough if opponents are arrested and the media are controlled."},
      {t:"A system with no elections at all", why:"Elections are held, so this isn’t a regime without elections."},
      {t:"A democracy that has a minimalist definition", why:"Even the minimalist definition needs real competition. Here the government can’t really lose."}
    ]},
    {id:"e2u19-q06", lesson:"e2u19-l1", level:3, q:"A citizens’ group trains 5,000 volunteers to watch polling stations and publishes its own count. A minister says this group is “deciding the election”. Which reply is most accurate?", options:[
      {t:"Domestic observers report on the process; the election body and courts decide results and disputes.", ok:true, why:"Correct. Observers describe what they saw. They don’t declare winners or settle disputes."},
      {t:"Observers are only allowed if they come from abroad.", why:"Domestic observation by citizens’ groups is common and widely accepted."},
      {t:"An independent count by observers replaces the official count.", why:"A parallel count is a check on the official one, not a replacement."},
      {t:"Observers have the final say on the winner whenever their own count differs from the official count.", why:"Differences are reported and can lead to complaints, but observers don’t decide the result."}
    ]},
    {id:"e2u19-q07", lesson:"e2u19-l2", level:1, q:"What does “universal suffrage” mean?", options:[
      {t:"Almost all adult citizens can vote, whatever their sex, wealth, race or education.", ok:true, why:"Correct. Countries still set some limits, such as age and citizenship."},
      {t:"Every person in the world can vote in the elections of every country they live in or visit.", why:"“Universal” refers to adult citizens of one country, not everyone everywhere."},
      {t:"Voting is required by law.", why:"That is compulsory voting. Universal suffrage is about who may vote, not who must."},
      {t:"Only people who own property can vote.", why:"That is a property rule, the opposite of universal suffrage."}
    ]},
    {id:"e2u19-q08", lesson:"e2u19-l2", level:1, q:"According to the IPU chronology, in which year could women in the United Kingdom vote on the same terms as men?", options:[
      {t:"1928", ok:true, why:"Correct. In 1918 women got the vote with conditions (over 30, property rules). Equal terms came in 1928."},
      {t:"1893", why:"1893 is New Zealand."},
      {t:"1918", why:"1918 brought a limited vote for women. Equal terms came ten years later."},
      {t:"1971", why:"1971 is Switzerland."}
    ]},
    {id:"e2u19-q09", lesson:"e2u19-l2", level:2, q:"Amara reads that a country “introduced universal suffrage in 1902”, yet one group could not vote in federal elections until 1962. What should she conclude?", options:[
      {t:"The 1902 law left out a group, so suffrage was not yet universal for everyone.", ok:true, why:"Right. Australia in 1902 is an example: Aboriginal people were excluded until 1962."},
      {t:"The source must be wrong about one of the dates.", why:"Both dates can be right. Many countries widened the vote in steps."},
      {t:"Suffrage only counts once a country has compulsory voting.", why:"Compulsory voting is a separate rule. Universal suffrage is about who may vote."},
      {t:"The group must have chosen not to vote.", why:"They were excluded by law, not by choice."}
    ]},
    {id:"e2u19-q10", lesson:"e2u19-l2", level:2, q:"Which of these was a way of blocking voters even after the law said the vote could not be denied because of race?", options:[
      {t:"A literacy test applied unfairly by local officials", ok:true, why:"Correct. In the US South, literacy tests and poll taxes kept many Black citizens from voting until 1965."},
      {t:"A secret ballot", why:"A secret ballot protects voters. It doesn’t block them."},
      {t:"Universal suffrage", why:"Universal suffrage widens the vote."},
      {t:"An independent electoral commission", why:"Such bodies run elections. They aren’t a way of blocking voters."}
    ]},
    {id:"e2u19-q11", lesson:"e2u19-l2", level:3, q:"A history quiz says: “Women got the vote first in the West and last in Asia and Africa.” Which facts from this lesson best show this is wrong?", options:[
      {t:"Sri Lanka gave women the vote in 1931 and Senegal in 1945, while Switzerland waited until 1971.", ok:true, why:"Right. These dates show that some Asian and African countries were ahead of some Western ones."},
      {t:"New Zealand gave women the vote in 1893.", why:"This is true, but it doesn’t contradict the claim about Asia and Africa."},
      {t:"The United Kingdom gave women equal votes in 1928, many years after some other Western countries had.", why:"This is a Western date. It doesn’t show anything about Asia or Africa."},
      {t:"Ancient Athens did not let women vote.", why:"This is about ancient history and doesn’t compare modern regions."}
    ]},
    {id:"e2u19-q12", lesson:"e2u19-l2", level:3, q:"A country debates letting 16-year-olds vote. Which piece of evidence would help most to judge one claim in the debate, that voting early builds a lifelong habit?", options:[
      {t:"A study that follows people who first voted at 16 and compares how often they vote later", ok:true, why:"Correct. A claim about habits over time needs evidence that follows people over time."},
      {t:"A poll asking adults whether they like the idea", why:"Opinions about the idea don’t test whether it builds a voting habit."},
      {t:"The number of 16-year-olds in the country", why:"This tells how many people would be affected, not whether a habit forms."},
      {t:"The year when the voting age was last changed, and what the voting age was before that change", why:"The date doesn’t show anything about later voting habits."}
    ]},
    {id:"e2u19-q13", lesson:"e2u19-l3", level:1, q:"What is an electoral system?", options:[
      {t:"The set of rules that turns votes into seats", ok:true, why:"Correct. It covers how people vote, how districts are drawn and how votes are counted."},
      {t:"The organization that runs elections", why:"That is the electoral management body (Lesson 1)."},
      {t:"The list of all registered voters", why:"That is the voter list or register."},
      {t:"The group of parties in parliament", why:"That is closer to the party system (Lesson 7)."}
    ]},
    {id:"e2u19-q14", lesson:"e2u19-l3", level:1, q:"In a closed-list PR system, what does the voter choose?", options:[
      {t:"A party only; the party’s ranking decides which candidates take its seats", ok:true, why:"Correct. In an open list, voters can also mark candidates."},
      {t:"A single candidate in a one-member district", why:"That is first past the post."},
      {t:"A ranking of all candidates", why:"Ranking candidates is used in STV and the alternative vote."},
      {t:"Two candidates, one in the first round and one in a runoff between the top two", why:"That describes the two-round system."}
    ]},
    {id:"e2u19-q15", lesson:"e2u19-l3", level:2, q:"In the first round of a two-round election, Ines wins 44%, Jamal 31% and Ko 25%. The rules send the top two to a second round if nobody wins over half. What happens next?", options:[
      {t:"Ines and Jamal face each other in a second round.", ok:true, why:"Right. Nobody has over 50%, so the top two go through."},
      {t:"Ines wins at once, because she has the most votes.", why:"That would be first past the post. This system needs a majority."},
      {t:"Ko’s votes are moved to voters’ second choices on the same ballots.", why:"That is the alternative vote. The two-round system holds a new vote."},
      {t:"All three candidates are elected.", why:"The district elects one person."}
    ]},
    {id:"e2u19-q16", lesson:"e2u19-l3", level:2, q:"Lucía votes twice: once for a candidate in her district and once for a party. The party votes are used only to share out a separate set of list seats, without correcting the district results. Which system is this?", options:[
      {t:"A parallel (mixed-member majoritarian) system", ok:true, why:"Correct. The two parts are counted separately, as in Japan’s House of Representatives."},
      {t:"Mixed-member proportional", why:"In MMP the list seats correct the district results. Here they don’t."},
      {t:"First past the post", why:"FPTP has one vote for a district candidate and no list seats."},
      {t:"Single transferable vote", why:"STV uses ranked votes for candidates, not a separate party vote."}
    ]},
    {id:"e2u19-q17", lesson:"e2u19-l3", level:3, q:"In an invented country using FPTP, Party X wins 39% of the votes and 61% of the seats. A commentator says this “proves the election was rigged”. What is the best response?", options:[
      {t:"FPTP often gives the leading party many more seats than votes, so this result alone doesn’t show cheating.", ok:true, why:"Right. Winning many districts by small margins produces this pattern under fair rules."},
      {t:"The result is impossible under FPTP, so cheating is certain.", why:"It is quite possible, as the Norland example shows."},
      {t:"Under FPTP, seats always match votes exactly.", why:"FPTP is not proportional. Seats and votes often differ a lot."},
      {t:"The result shows that the country really uses proportional representation, not FPTP as its officials claim.", why:"PR would give seats close to 39%. This gap points to a plurality system."}
    ]},
    {id:"e2u19-q18", lesson:"e2u19-l3", level:3, q:"A country wants three things: one local member per district, seats that match party votes, and every voter’s party vote to count. Which system fits best?", options:[
      {t:"Mixed-member proportional", ok:true, why:"Correct. MMP keeps district members and uses list seats to make the totals proportional."},
      {t:"First past the post", why:"It has local members but doesn’t make seats match votes."},
      {t:"Closed-list PR in one national district", why:"Seats match votes, but there are no local district members."},
      {t:"A parallel system", why:"It has local members, but the list seats don’t correct the result, so seats may not match votes."}
    ]},
    {id:"e2u19-q19", lesson:"e2u19-l4", level:1, q:"What is district magnitude?", options:[
      {t:"The number of seats a district elects", ok:true, why:"Correct. It is written M. Under FPTP, M = 1."},
      {t:"The number of voters in a district", why:"That is the district’s population or electorate."},
      {t:"The physical size of a district on a map", why:"“Magnitude” here means seats, not land area."},
      {t:"The share of votes a party needs to win a seat", why:"That is a threshold, which depends partly on district magnitude."}
    ]},
    {id:"e2u19-q20", lesson:"e2u19-l4", level:2, q:"A district elects 4 members by D’Hondt. Votes: A 45,000, B 35,000, C 20,000. What is the result?", options:[
      {t:"A 2, B 1, C 1", ok:true, why:"Correct. Results in order: 45,000 (A), 35,000 (B), 22,500 (A), 20,000 (C). The next would be 17,500 (B), too late."},
      {t:"A 2, B 2, C 0", why:"B’s second result is 35,000 ÷ 2 = 17,500, smaller than C’s 20,000. So C wins the fourth seat."},
      {t:"A 3, B 1, C 0", why:"A’s third result is 45,000 ÷ 3 = 15,000, smaller than C’s 20,000."},
      {t:"A 1, B 1, C 2", why:"C’s second result is only 10,000. The biggest results belong to A and B."}
    ]},
    {id:"e2u19-q21", lesson:"e2u19-l4", level:1, q:"According to Duverger’s law, what does a plurality system with single-member districts tend to produce?", options:[
      {t:"A two-party system", ok:true, why:"Correct. Duverger (1951) said such systems tend toward two main parties, through mechanical and psychological effects."},
      {t:"Many small parties", why:"Duverger linked many parties to proportional representation."},
      {t:"No parties at all", why:"Parties exist under every common electoral system."},
      {t:"One dominant party that never loses", why:"Duverger’s law is about two parties competing."}
    ]},
    {id:"e2u19-q22", lesson:"e2u19-l4", level:2, q:"Hana prefers a small party but votes for one of the two big parties, because she thinks her favorite can’t win in her district. What is this called?", options:[
      {t:"Strategic voting", ok:true, why:"Correct. It is part of Duverger’s psychological effect."},
      {t:"The mechanical effect", why:"The mechanical effect is about how counting rules treat votes, not about voters’ choices."},
      {t:"A natural threshold", why:"A threshold is about seats and vote shares, not a voter’s decision."},
      {t:"Gerrymandering", why:"Gerrymandering is about drawing district boundaries (Lesson 5)."}
    ]},
    {id:"e2u19-q23", lesson:"e2u19-l4", level:3, q:"A country with list PR changes from one national district of 100 seats to 25 districts of 4 seats each, using the same formula. What is the most likely effect?", options:[
      {t:"Small parties win fewer seats, and the largest parties win more than their share.", ok:true, why:"Correct. Smaller district magnitude raises the natural threshold, which hurts small parties."},
      {t:"The result becomes more proportional.", why:"Smaller districts make results less proportional, not more."},
      {t:"Nothing changes, because the formula is the same.", why:"District magnitude changes results even with the same formula."},
      {t:"The country now uses first past the post.", why:"Each district still elects 4 members by PR. It isn’t FPTP, though it moves a little toward its effects."}
    ]},
    {id:"e2u19-q24", lesson:"e2u19-l4", level:3, q:"In an FPTP country, a party with 8% of the national vote wins 15% of the seats. Which explanation is most likely?", options:[
      {t:"Its votes are concentrated in one region, where it comes first in many districts.", ok:true, why:"Right. Concentrated support turns a small national share into many district wins under FPTP."},
      {t:"The country secretly uses PR.", why:"PR would give it close to 8% of the seats, not 15%."},
      {t:"D’Hondt gave it extra seats.", why:"D’Hondt is a PR formula. FPTP doesn’t use it."},
      {t:"A legal threshold helped it.", why:"Thresholds keep parties out. They don’t give extra seats."}
    ]},
    {id:"e2u19-q25", lesson:"e2u19-l5", level:1, q:"What is gerrymandering?", options:[
      {t:"Drawing district boundaries to give an advantage to one party or group", ok:true, why:"Correct. The name comes from a 1812 map signed by Governor Elbridge Gerry of Massachusetts."},
      {t:"Counting votes twice", why:"That would be fraud in the count, not boundary drawing."},
      {t:"Giving every district exactly the same number of voters, so that every vote has equal weight", why:"Equal districts prevent malapportionment, but they can still be gerrymandered."},
      {t:"Voting for a candidate who is not your first choice", why:"That is strategic voting (Lesson 4)."}
    ]},
    {id:"e2u19-q26", lesson:"e2u19-l5", level:1, q:"What does “packing” mean in gerrymandering?", options:[
      {t:"Crowding the other side’s voters into a few districts they win by huge margins", ok:true, why:"Correct. Their extra votes in those districts are wasted."},
      {t:"Spreading the other side’s voters thinly across many districts so they lose everywhere", why:"That is cracking."},
      {t:"Adding more seats to a district", why:"That changes district magnitude, not packing."},
      {t:"Moving polling stations far from voters", why:"That is a different way to discourage voting, not boundary drawing."}
    ]},
    {id:"e2u19-q27", lesson:"e2u19-l5", level:2, q:"In a country, rural districts have about 40,000 voters each and city districts about 120,000. Each elects one member. What is the main problem?", options:[
      {t:"Malapportionment: rural votes carry about 3 times the weight of city votes", ok:true, why:"Correct. 120,000 ÷ 40,000 = 3."},
      {t:"Cracking of rural voters", why:"Cracking is about how one side’s voters are spread, not about district sizes."},
      {t:"A high legal threshold", why:"Thresholds are a PR rule about vote shares."},
      {t:"There is no problem, as long as every district elects exactly one member to the legislature", why:"Unequal numbers of voters per member make votes unequal."}
    ]},
    {id:"e2u19-q28", lesson:"e2u19-l5", level:2, q:"Which change would most reduce the effect of boundary drawing on results?", options:[
      {t:"Switching to PR with a few large multi-member districts", ok:true, why:"Correct. Seats are shared within each district, so moving lines changes much less."},
      {t:"Adding more single-member districts", why:"There would still be lines to draw, and each one decides a winner-take-all seat."},
      {t:"Holding elections more often", why:"Frequency doesn’t change how lines turn votes into seats."},
      {t:"Letting the governing party draw the lines", why:"That increases the risk of gerrymandering."}
    ]},
    {id:"e2u19-q29", lesson:"e2u19-l5", level:3, q:"A party’s voters live mainly in big cities. Under a map drawn by an independent commission, it still wins fewer seats than its vote share. What is the best explanation?", options:[
      {t:"Where its voters live packs them into city districts, even with no plan to do so", ok:true, why:"Correct. Chen and Rodden (2013) showed that concentrated voters can be packed by geography alone."},
      {t:"The commission must have been secretly biased", why:"That is possible, but the lesson shows that geography alone can produce this result. You would need more evidence."},
      {t:"The party must have had fewer votes than reported", why:"The question says its vote share is higher than its seat share."},
      {t:"PR always produces this pattern", why:"PR with large districts reduces this pattern. It is typical of single-member districts."}
    ]},
    {id:"e2u19-q30", lesson:"e2u19-l5", level:3, q:"A government says its new map is fair because every district has exactly the same number of voters. Why might critics still object?", options:[
      {t:"Equal-sized districts can still be drawn to pack and crack the other side’s voters.", ok:true, why:"Right. Equal size prevents malapportionment but not gerrymandering."},
      {t:"Equal-sized districts are always unconstitutional.", why:"Equal population is usually a legal requirement, not a problem."},
      {t:"Equal-sized districts make malapportionment worse, because city votes then carry less weight.", why:"Equal size is the cure for malapportionment."},
      {t:"Critics always object to every map.", why:"That is not an argument. The point is that equal size doesn’t rule out gerrymandering."}
    ]},
    {id:"e2u19-q31", lesson:"e2u19-l6", level:1, q:"Which formula gives turnout of registered voters?", options:[
      {t:"Votes cast ÷ people on the voter list", ok:true, why:"Correct. Turnout of the voting-age population divides by everyone old enough to vote instead."},
      {t:"People on the voter list ÷ all adults", why:"That is the registration rate, not turnout."},
      {t:"Votes for the winner ÷ votes cast", why:"That is the winner’s vote share."},
      {t:"Votes cast ÷ total population, including children", why:"Turnout divides by people who could vote, not the whole population."}
    ]},
    {id:"e2u19-q32", lesson:"e2u19-l6", level:1, q:"According to the civic voluntarism model (Verba, Schlozman and Brady, 1995), people don’t take part because…", options:[
      {t:"they can’t, they don’t want to, or nobody asked them", ok:true, why:"Correct. These match resources, engagement and recruitment."},
      {t:"the law forbids them", why:"Legal exclusion is about suffrage (Lesson 2). The model explains why eligible people don’t take part."},
      {t:"they are paid not to", why:"This is not part of the model."},
      {t:"elections are always unfair", why:"The model is about individuals’ resources, motivation and networks."}
    ]},
    {id:"e2u19-q33", lesson:"e2u19-l6", level:2, q:"Researchers send three kinds of letter before an election. Which one would earlier experiments lead you to expect to raise turnout most?", options:[
      {t:"A letter showing whether the household and its neighbors voted in past elections", ok:true, why:"Right. Gerber, Green and Larimer (2008) found that this social-pressure letter had a much larger effect than a simple reminder."},
      {t:"A letter that says “Remember to vote” and gives the date and opening hours of polling stations", why:"Simple reminders had small effects compared with social pressure."},
      {t:"A letter with the election date only", why:"This adds little information or motivation."},
      {t:"No letter at all", why:"This is the comparison group in an experiment."}
    ]},
    {id:"e2u19-q34", lesson:"e2u19-l6", level:2, q:"Country P reports 82% turnout and Country Q reports 64%. P uses registered voters and Q uses the voting-age population. What can you conclude?", options:[
      {t:"Nothing reliable yet: the two figures use different denominators.", ok:true, why:"Correct. You need both figures on the same basis before comparing."},
      {t:"P’s citizens care much more about politics.", why:"The gap may come partly from the different denominators."},
      {t:"Q must have compulsory voting.", why:"Nothing here says so, and compulsory voting usually raises turnout."},
      {t:"P’s figure must be wrong.", why:"Both may be correct, just measured differently."}
    ]},
    {id:"e2u19-q35", lesson:"e2u19-l6", level:3, q:"A country starts automatic voter registration. Turnout of the voting-age population then rises by 4 points, but turnout of registered voters falls a little. How can both be true?", options:[
      {t:"Many new people join the list and some don’t vote, so more people vote, but a smaller share of the list does.", ok:true, why:"Right. The registered-voter denominator grew faster than the number of voters."},
      {t:"One of the figures must be an error.", why:"Both can be correct, because they divide by different numbers."},
      {t:"Automatic registration lowers the number of people who vote, because people stop making the effort to register.", why:"The voting-age figure shows more people voted."},
      {t:"The population got younger.", why:"Nothing in the question suggests this. The change in the list explains it."}
    ]},
    {id:"e2u19-q36", lesson:"e2u19-l6", level:3, q:"Priya argues that low turnout doesn’t matter because non-voters would vote the same way as voters. What evidence would test her claim best?", options:[
      {t:"Surveys comparing the policy views of voters and non-voters", ok:true, why:"Correct. If their views differ, low turnout may change which views politicians hear."},
      {t:"The number of polling stations", why:"This might affect turnout, but it doesn’t test whether non-voters think differently."},
      {t:"The election date", why:"The date doesn’t tell us what non-voters think."},
      {t:"The winner’s share of the vote in the last few national elections", why:"This shows how voters chose, not how non-voters would have chosen."}
    ]},
    {id:"e2u19-q37", lesson:"e2u19-l7", level:1, q:"Which of these is a political party?", options:[
      {t:"An organized group that puts forward candidates under a shared name to win public office", ok:true, why:"Correct. Seeking office through elections is what separates a party from other groups."},
      {t:"A group of doctors that lobbies the health ministry and endorses friendly candidates at election time", why:"That is an interest group (Lesson 8). It tries to influence decisions without running candidates."},
      {t:"The body that runs elections", why:"That is the electoral management body (Lesson 1)."},
      {t:"A newspaper that supports one side", why:"Media can be partisan, but they don’t put forward candidates."}
    ]},
    {id:"e2u19-q38", lesson:"e2u19-l7", level:1, q:"What did Otto Kirchheimer mean by a “catch-all party” (1966)?", options:[
      {t:"A party that tries to win votes from many social groups, with a less sharp ideology", ok:true, why:"Correct. It moves away from the mass party tied to one group."},
      {t:"A party based on one religion", why:"That is closer to a mass party rooted in one cleavage."},
      {t:"A party that depends mostly on state funding", why:"That describes Katz and Mair’s cartel party (1995)."},
      {t:"A party that is legally the only party", why:"That describes a one-party state."}
    ]},
    {id:"e2u19-q39", lesson:"e2u19-l7", level:2, q:"In a survey, Fatima says she has supported the same party since childhood and trusts its candidates more than others. Which idea describes this best?", options:[
      {t:"Party identification", ok:true, why:"Correct. A lasting attachment, often learned in the family, as described in The American Voter (1960)."},
      {t:"Retrospective voting", why:"That means judging the government’s record, not a lifelong attachment."},
      {t:"Strategic voting", why:"That means voting for a second choice with a better chance of winning."},
      {t:"Dealignment", why:"Dealignment is the weakening of such attachments."}
    ]},
    {id:"e2u19-q40", lesson:"e2u19-l7", level:2, q:"A parliament has seat shares of 35%, 35% and 30%. About what is the effective number of parties?", options:[
      {t:"About 3", ok:true, why:"Correct. 0.35² + 0.35² + 0.30² = 0.335, and 1 ÷ 0.335 ≈ 2.99. Three parties of similar size give an effective number close to 3."},
      {t:"About 1.5", why:"That would fit one very large party and some small ones."},
      {t:"About 2", why:"That would fit two large parties and a tiny third."},
      {t:"About 0.34", why:"0.335 is the sum of the squares. Divide 1 by it."}
    ]},
    {id:"e2u19-q41", lesson:"e2u19-l7", level:3, q:"Over 30 years, the share of voters who say they feel close to any party falls from 70% to 40%, and more voters switch between elections. What is this trend called, and what might follow?", options:[
      {t:"Dealignment; new parties may grow quickly and results may change more between elections", ok:true, why:"Correct. Weaker loyalties make voters more willing to switch."},
      {t:"Party identification; the same parties will keep winning, because voters stay loyal for life", why:"Party identification is the attachment itself. A fall in it points the other way."},
      {t:"Gerrymandering; districts will be redrawn", why:"Gerrymandering is about boundaries, not voters’ attachments."},
      {t:"A one-party state; other parties will be banned", why:"Nothing here involves banning parties."}
    ]},
    {id:"e2u19-q42", lesson:"e2u19-l7", level:3, q:"A new country’s parties are organized mainly by ethnic and regional groups rather than class. How would Lipset and Rokkan’s approach explain this?", options:[
      {t:"Party systems reflect the deepest conflicts in a society when people get the vote, and here those are ethnic and regional.", ok:true, why:"Right. The approach says parties grow from the main social cleavages, which differ between countries."},
      {t:"Their theory says parties must always be based on class.", why:"Class (owners and workers) was one of four cleavages, not the only one."},
      {t:"Their theory says parties come only from electoral systems.", why:"They focused on social conflicts. Electoral systems matter too, but that is Duverger’s focus."},
      {t:"Their theory says parties are random.", why:"They argued the opposite: parties follow lasting social divisions."}
    ]},
    {id:"e2u19-q43", lesson:"e2u19-l8", level:1, q:"What separates an interest group from a political party?", options:[
      {t:"An interest group tries to influence decisions without putting forward its own candidates.", ok:true, why:"Correct. Parties seek office through elections; interest groups seek influence."},
      {t:"An interest group is always a business.", why:"Unions, professions, cause groups and cities are interest groups too."},
      {t:"An interest group is always illegal.", why:"Interest groups are legal and common in most democracies."},
      {t:"An interest group always has more members than a party, so it can speak for more of the public.", why:"Size varies. The difference is about running for office."}
    ]},
    {id:"e2u19-q44", lesson:"e2u19-l8", level:1, q:"What is lobbying?", options:[
      {t:"Communicating with officials to influence a decision", ok:true, why:"Correct. It can be done by a group’s own staff or by professional lobbyists."},
      {t:"Paying officials in secret for a decision", why:"That is bribery, a crime. Lobbying is legal communication."},
      {t:"Drawing district boundaries", why:"That is boundary drawing (Lesson 5)."},
      {t:"Running for office", why:"That is what candidates and parties do."}
    ]},
    {id:"e2u19-q45", lesson:"e2u19-l8", level:2, q:"A tax break saves 300 airlines a large amount each, and costs each of 60 million taxpayers a few cents. Using Olson’s logic, who is more likely to lobby?", options:[
      {t:"The airlines, because each has a lot at stake and they are few", ok:true, why:"Correct. Concentrated gains and scattered costs favor the small group."},
      {t:"The taxpayers, because there are more of them", why:"Each taxpayer loses only a few cents, so few will organize."},
      {t:"Both equally", why:"The incentives are very unequal."},
      {t:"Neither, because tax rules can’t be lobbied", why:"Tax rules are a common subject of lobbying."}
    ]},
    {id:"e2u19-q46", lesson:"e2u19-l8", level:2, q:"Which rule is mainly meant to slow the revolving door?", options:[
      {t:"Former ministers must wait two years before lobbying their old ministry.", ok:true, why:"Correct. A cooling-off period targets movement between government and lobbying jobs."},
      {t:"Polling stations must open at 7 a.m.", why:"This is an election rule, unrelated to lobbying."},
      {t:"Parties must publish their programs and their lists of donors before every election.", why:"This is about parties, not former officials."},
      {t:"District sizes must be nearly equal.", why:"That is about boundaries (Lesson 5)."}
    ]},
    {id:"e2u19-q47", lesson:"e2u19-l8", level:3, q:"A government publishes every meeting between ministers and outside groups. Researchers find that 80% of meetings on energy policy were with energy companies. Which conclusion is best supported?", options:[
      {t:"Some groups get more meetings, but meetings alone don’t prove the companies got what they wanted.", ok:true, why:"Right. Meeting counts show access. To show influence, you also need to compare decisions with what each side asked for."},
      {t:"The ministers were bribed.", why:"Meetings are legal. There is no evidence here of bribery."},
      {t:"Energy companies wrote the law.", why:"The data show meetings, not who wrote the law."},
      {t:"Cause groups such as environmental groups have no interest in energy policy, so they never asked for meetings.", why:"They may have fewer resources, as Olson predicts, not less interest."}
    ]},
    {id:"e2u19-q48", lesson:"e2u19-l8", level:3, q:"A large environmental group has millions of members, although each member gains little personally from its campaigns. How does this challenge Olson, and how might he reply?", options:[
      {t:"People join for belief too. Olson might reply that members also get things like magazines or events.", ok:true, why:"Right. Cause groups show that values matter, while selective incentives still help explain membership."},
      {t:"It proves Olson wrong about everything.", why:"It challenges one part of his argument. His logic still explains many patterns."},
      {t:"It shows that large groups have no free riders, since everyone who cares about a cause pays to join it.", why:"Most people who care about the environment are not members: there are many free riders."},
      {t:"It shows the group is really a political party.", why:"It doesn’t run candidates, so it is an interest group."}
    ]},
    {id:"e2u19-q49", lesson:"e2u19-l9", level:1, q:"What is political participation?", options:[
      {t:"Activities by ordinary people that aim to influence government, its decisions or who holds power", ok:true, why:"Correct. Voting is the most common form, but there are many others."},
      {t:"Only voting in national elections", why:"Voting is one form among many."},
      {t:"Working as a civil servant", why:"That is a job in government, not participation by citizens."},
      {t:"Reading about politics in private and forming opinions about the government, without telling anyone", why:"Following politics can lead to participation, but on its own it doesn’t try to influence anything."}
    ]},
    {id:"e2u19-q50", lesson:"e2u19-l9", level:1, q:"In Tilly’s work, what is a “repertoire of contention”?", options:[
      {t:"The set of methods people in a time and place know how to use to make claims, such as marches and petitions", ok:true, why:"Correct. Repertoires change slowly over time."},
      {t:"A list of a movement’s members", why:"Membership lists are not repertoires."},
      {t:"A theatre’s program of political plays, performed each season to make audiences think about public questions", why:"The word is borrowed from theatre, but here it means a set of protest methods."},
      {t:"The laws that ban protest", why:"Laws shape repertoires, but the repertoire is the set of methods."}
    ]},
    {id:"e2u19-q51", lesson:"e2u19-l9", level:2, q:"A city lets residents vote on how to spend 10% of its building budget, after neighborhood meetings. What is this?", options:[
      {t:"Participatory budgeting", ok:true, why:"Correct. It began in Porto Alegre, Brazil, in 1989."},
      {t:"A citizens’ assembly", why:"A citizens’ assembly is a small group chosen by lottery to recommend a decision."},
      {t:"Lobbying", why:"Lobbying is communication with officials by groups, not residents deciding spending."},
      {t:"Gerrymandering", why:"That is about district boundaries."}
    ]},
    {id:"e2u19-q52", lesson:"e2u19-l9", level:2, q:"Mei cleans a beach every month with neighbors and never contacts any official. Which term fits best?", options:[
      {t:"Civic engagement", ok:true, why:"Correct. She works with others to improve community life, without trying to influence government."},
      {t:"Lobbying", why:"Lobbying means communicating with officials to influence a decision."},
      {t:"Civil disobedience", why:"Civil disobedience means openly breaking a law seen as unjust."},
      {t:"Strategic voting", why:"Strategic voting is about choosing a candidate at an election."}
    ]},
    {id:"e2u19-q53", lesson:"e2u19-l9", level:3, q:"A grievance existed for 20 years without protest. After a split inside the ruling elite and an easing of police restrictions, a movement grew within months. Which explanation fits best, and why?", options:[
      {t:"Political opportunities: the system opened up, so acting became possible", ok:true, why:"Correct. The grievance was old; what changed was the political environment."},
      {t:"Relative deprivation: people suddenly felt deprived", why:"The grievance had existed for 20 years. The trigger was a change in the system."},
      {t:"Selective incentives: members got insurance", why:"Nothing in the case mentions private benefits for members."},
      {t:"Duverger’s law: the electoral system changed", why:"The case says nothing about the electoral system."}
    ]},
    {id:"e2u19-q54", lesson:"e2u19-l9", level:3, q:"A writer says online activism is “useless slacktivism”. Which reply fits the evidence in this lesson best?", options:[
      {t:"Some online actions change little, but online tools also help movements recruit and grow, so effects vary.", ok:true, why:"Right. The lesson gives both the criticism and the reply."},
      {t:"Online activism always succeeds.", why:"There is no evidence that it always succeeds."},
      {t:"Online activism is not political participation, because posting and signing online can never influence decisions.", why:"Posting, petitions and online campaigns can aim to influence decisions, so they count."},
      {t:"Only parties can use the internet.", why:"Individuals, groups and movements all use digital tools."}
    ]},
    {id:"e2u19-q55", lesson:"e2u19-l10", level:1, q:"In polling, what is the difference between a sample and a population?", options:[
      {t:"The population is the whole group of interest; the sample is the smaller group actually asked.", ok:true, why:"Correct. The sample is used to estimate what the population thinks."},
      {t:"They mean the same thing.", why:"The sample is a part of the population."},
      {t:"The sample is always bigger than the population.", why:"A sample is a subset, so it is smaller."},
      {t:"The population is the people who refused to answer; the sample is the people who agreed to answer.", why:"Refusals are nonresponse. The population is everyone the poll aims to describe."}
    ]},
    {id:"e2u19-q56", lesson:"e2u19-l10", level:1, q:"What does the margin of error of a poll cover?", options:[
      {t:"Differences between sample and population caused by chance", ok:true, why:"Correct. It doesn’t cover biased samples, bad wording or nonresponse."},
      {t:"All possible mistakes in the poll", why:"It covers chance only."},
      {t:"How many people refused to answer", why:"That is the response rate."},
      {t:"How much opinions will change before the election", why:"A poll is a snapshot. The margin of error says nothing about future change."}
    ]},
    {id:"e2u19-q57", lesson:"e2u19-l10", level:2, q:"A pollster wants to halve its margin of error from about ±4 points. Roughly how must the sample size change?", options:[
      {t:"It must be about four times larger.", ok:true, why:"Correct. The margin shrinks with the square root of the sample size, so halving it needs four times the people."},
      {t:"It must be twice as large.", why:"Doubling the sample reduces the margin by only about 30%, not half."},
      {t:"It must be half as large.", why:"A smaller sample gives a larger margin of error."},
      {t:"Sample size doesn’t affect the margin of error.", why:"It does: bigger random samples have smaller margins."}
    ]},
    {id:"e2u19-q58", lesson:"e2u19-l10", level:2, q:"In a poll, 25% of respondents are over 65, but only 20% of adults are. What does weighting do?", options:[
      {t:"Counts each older respondent’s answers a little less, so the sample matches the population", ok:true, why:"Correct. Weight = 20 ÷ 25 = 0.8."},
      {t:"Removes all older respondents", why:"Weighting adjusts, it doesn’t delete people."},
      {t:"Counts older respondents more", why:"They are over-represented, so they count less."},
      {t:"Fixes every possible bias in the poll, including differences between people who answer and who don’t", why:"Weighting fixes the age mix. It can’t fix differences between people who answer and those who don’t, within each group."}
    ]},
    {id:"e2u19-q59", lesson:"e2u19-l10", level:3, q:"After an election, a review finds that polls were wrong because the people who agreed to answer were more interested in politics than other voters, even after weighting. What was the main problem?", options:[
      {t:"Unrepresentative samples caused by nonresponse", ok:true, why:"Correct. This is similar to what the UK’s 2015 inquiry concluded."},
      {t:"The margin of error was too small", why:"The margin covers chance. The problem here is who answered."},
      {t:"Leading questions", why:"Nothing in the review mentions wording."},
      {t:"Too few polls were published", why:"More polls with the same problem would miss in the same way."}
    ]},
    {id:"e2u19-q60", lesson:"e2u19-l10", level:3, q:"Sione sees two headlines on the same day. One poll of 1,500 people puts a party on 41%; another of 900 people puts it on 37%. What is the most reasonable reading?", options:[
      {t:"Both are consistent with support around 38–40%; check their methods and dates before choosing between them.", ok:true, why:"Right. Their margins of error (about ±2.6 and ±3.3 points) overlap, and method differences can matter too."},
      {t:"Support fell by 4 points in one day.", why:"These are different polls, not a change over time, and the gap is within the combined margins."},
      {t:"The bigger poll must be right and the other one wrong, because a larger sample always removes every kind of error.", why:"Size helps with chance error but not with bias. Both could be reasonable."},
      {t:"Polls are useless because they disagree.", why:"Differences within the margins of error are expected."}
    ]},
    {id:"e2u19-q61", lesson:"e2u19-l11", level:1, q:"Which idea is summed up by Bernard Cohen’s 1963 remark that the press tells readers “what to think about”?", options:[
      {t:"Agenda-setting", ok:true, why:"Correct. McCombs and Shaw tested the idea in 1968 and published it in 1972."},
      {t:"The hostile media effect", why:"That is about partisans seeing bias against their side."},
      {t:"The paradox of voting", why:"That is about why people vote."},
      {t:"Gerrymandering", why:"That is about district boundaries."}
    ]},
    {id:"e2u19-q62", lesson:"e2u19-l11", level:1, q:"What is framing, in political communication?", options:[
      {t:"Choosing which parts of an issue to highlight, so some causes and solutions seem more natural", ok:true, why:"Correct. Entman (1993) described it as selecting some aspects and making them more salient."},
      {t:"Inventing false facts about an issue and spreading them on purpose so that many voters are misled", why:"Frames can use only true facts. Inventing facts is disinformation or misinformation."},
      {t:"Deciding which party wins", why:"Framing is about how messages are presented."},
      {t:"Putting a picture in a frame", why:"The word is a metaphor here: a frame shapes what we notice."}
    ]},
    {id:"e2u19-q63", lesson:"e2u19-l11", level:2, q:"A news site reports a new mine as “500 new jobs for the region”. Another reports it as “mine threatens river used by 20 villages”. Both facts are true. What is this?", options:[
      {t:"Emphasis framing", ok:true, why:"Correct. Each highlights a different true consideration."},
      {t:"Equivalence framing", why:"Equivalence frames reword the same fact. These are different facts."},
      {t:"Agenda-setting", why:"Both cover the same issue. The difference is how they describe it."},
      {t:"Disinformation", why:"Both facts are true, so this is not false information."}
    ]},
    {id:"e2u19-q64", lesson:"e2u19-l11", level:2, q:"In Tversky and Kahneman’s 1981 experiment, why did people choose differently between “200 of 600 will be saved” and “400 of 600 will die”?", options:[
      {t:"The same facts were framed as gains or as losses, which changed choices.", ok:true, why:"Correct. This is an equivalence frame: logically equal, psychologically different."},
      {t:"The two plans had different numbers of survivors.", why:"Both described 200 survivors out of 600."},
      {t:"One group was paid more.", why:"Payment was not the difference. Only the wording changed."},
      {t:"One group read a false fact.", why:"Both descriptions were true."}
    ]},
    {id:"e2u19-q65", lesson:"e2u19-l11", level:3, q:"A commentator claims: “Social media algorithms have trapped almost everyone in an echo chamber.” What does the evidence in this lesson suggest?", options:[
      {t:"The evidence is mixed: most people see varied news, and big feed experiments found no clear short-term change in attitudes.", ok:true, why:"Right. One-sided news diets exist, but mostly among a small, very interested minority."},
      {t:"The claim is fully proven by research.", why:"The research doesn’t support “almost everyone”."},
      {t:"Algorithms have no effect at all on what people see, because users themselves choose every account and page in their feeds.", why:"They do affect what people see. The question is their effect on attitudes."},
      {t:"Echo chambers can’t exist.", why:"They can, but they appear to be less common than the claim suggests."}
    ]},
    {id:"e2u19-q66", lesson:"e2u19-l11", level:3, q:"During an election campaign, TV news covers corruption cases almost every night. Afterwards, voters say corruption was the main reason for their choice. Which two effects does this show?", options:[
      {t:"Agenda-setting and priming", ok:true, why:"Right. Coverage made corruption seem important (agenda-setting) and made it the standard for judging candidates (priming)."},
      {t:"Gerrymandering and malapportionment", why:"These are about district boundaries."},
      {t:"The hostile media effect and the two-step flow", why:"Nothing here is about partisans seeing bias or opinion leaders."},
      {t:"Equivalence framing and strategic voting", why:"The case is about which issue gets attention and how voters judge, not about wording or second choices."}
    ]},
    {id:"e2u19-q67", lesson:"e2u19-l12", level:1, q:"What is affective polarization?", options:[
      {t:"Growing dislike and distrust between supporters of different parties", ok:true, why:"Correct. It is about feelings, which can grow even without bigger disagreements on issues."},
      {t:"Growing disagreement on issues", why:"That is ideological polarization."},
      {t:"Politicians voting more along party lines in the national legislature", why:"That is a sign of elite polarization."},
      {t:"Falling turnout", why:"Turnout is a different topic (Lesson 6)."}
    ]},
    {id:"e2u19-q68", lesson:"e2u19-l12", level:1, q:"What does a “feeling thermometer” in a survey measure?", options:[
      {t:"How warmly or coldly people feel toward a party or group, from 0 to 100", ok:true, why:"Correct. The gap between own-party and other-party ratings measures affective polarization."},
      {t:"The temperature on election day", why:"It is a metaphor for feelings."},
      {t:"How often people vote", why:"That is measured by turnout."},
      {t:"How closely legislators’ voting records follow their party, from 0 to 100", why:"Scores such as DW-NOMINATE use voting records. Thermometers are survey questions for citizens."}
    ]},
    {id:"e2u19-q69", lesson:"e2u19-l12", level:2, q:"In a country, own-party ratings stayed at 70 over ten years, while ratings of other parties fell from 45 to 30. What happened?", options:[
      {t:"Affective polarization rose, because the gap grew from 25 to 40 points.", ok:true, why:"Correct. All of the change came from colder feelings toward the other side."},
      {t:"Nothing, because own-party ratings didn’t change over the whole ten years.", why:"The gap is what matters, and it grew."},
      {t:"Affective polarization fell.", why:"A bigger gap means more affective polarization."},
      {t:"Ideological polarization rose.", why:"Thermometers measure feelings, not issue positions."}
    ]},
    {id:"e2u19-q70", lesson:"e2u19-l12", level:2, q:"In an invented country, voters’ issue opinions haven’t changed, but city dwellers now almost all support Party A and rural people Party B. What is this?", options:[
      {t:"Partisan sorting", ok:true, why:"Correct. Party support has lined up with a social group without opinions moving."},
      {t:"Ideological polarization", why:"Opinions didn’t move apart."},
      {t:"Gerrymandering", why:"Gerrymandering is about district lines, not who supports which party."},
      {t:"The two-step flow", why:"That is about how media messages spread."}
    ]},
    {id:"e2u19-q71", lesson:"e2u19-l12", level:3, q:"A writer claims: “Social media alone caused polarization everywhere.” Which response is best supported by this unit?", options:[
      {t:"Trends differ by country, the evidence on social media is mixed, and there are other possible causes.", ok:true, why:"Right. This brings together evidence from Lessons 11 and 12."},
      {t:"The claim is proven by the 2023 feed experiments.", why:"Those experiments found no measurable short-term change in attitudes."},
      {t:"Polarization has never been measured.", why:"It is measured in several ways, such as thermometers and voting scores."},
      {t:"Polarization fell in every country, so there is nothing for social media or anything else to explain.", why:"It rose in some countries and fell in others."}
    ]},
    {id:"e2u19-q72", lesson:"e2u19-l12", level:3, q:"Politicians in a parliament vote along party lines far more than 30 years ago, but surveys show most citizens’ issue opinions have changed little. How should this be described?", options:[
      {t:"Elite polarization has grown more than mass polarization.", ok:true, why:"Correct. Politicians and citizens can polarize at different rates."},
      {t:"Mass ideological polarization has grown sharply.", why:"Citizens’ opinions changed little."},
      {t:"There is no polarization of any kind.", why:"Politicians’ voting shows elite polarization."},
      {t:"The country has a dominant-party system.", why:"Nothing here says one party always wins."}
    ]}
  ]
});

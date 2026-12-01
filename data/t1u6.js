/* Track 1 · Unit 6 · Spotting misinformation */
ICA.addUnit({
  id:"t1u6", track:"t1", n:6, title:"Spotting misinformation", icon:"🧭",
  blurb:"Why false and misleading information spreads, and the quick moves professional fact-checkers use. You check a famous hoax website, trace a hundred-year-old fake photo on your phone, run precise searches, test a percent change with the built-in calculator (the Python Lab), and check what an AI chatbot tells you.",
  goals:[
    "Tell misinformation, disinformation and malinformation apart, and explain why false content spreads",
    "Check a claim or an unfamiliar source in a minute or two using lateral reading and SIFT",
    "Trace pictures and videos to their origin on a phone, and know what AI labels and Content Credentials can and can’t tell you",
    "Search precisely, and judge sources by expertise, evidence and purpose",
    "Calculate and question misleading numbers and charts",
    "Check AI answers outside the tool, and share and correct kindly"
  ],
  read:[
    {book:"wlsf", where:"Part I “Four Moves and a Habit” (Chapters 1–3), Part II “Look for Previous Work” (Chapters 4–6), Part III “Go Upstream” (Chapters 7–15) and Part IV “Read Laterally” (Chapters 16–30)", note:"Written in 2017, before Caulfield renamed his moves SIFT (2019). Some screenshots and platform names are dated; the methods still work."},
    {book:"wss", where:"Chapter 1, Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”: “Conducting Effective Searches” and “Conducting Business Research”"}
  ],
  lessons:[
  /* ===================== LESSON 1 · What misinformation is ===================== */
  {id:"t1u6-l1", title:"What misinformation is", minutes:70,
   hook:{q:"On April 1, 1957, a trusted BBC news program showed Swiss farmers “harvesting” spaghetti from trees. How did viewers react?", options:["Nearly everyone saw the joke right away","Many phoned the BBC asking how to grow their own spaghetti tree","Most complained it was obviously fake","Almost nobody noticed it"], answer:1, reveal:"**Many phoned in asking how to grow their own spaghetti tree.** It was an April Fools’ joke. But it ran on a program people trusted, so many took it as fact. Jokes still get mistaken for news online today. This lesson gives you the words to describe what goes wrong, so you know what to check."},
   goals:[
     "Tell misinformation, disinformation and malinformation apart with two questions: is it false, and is it meant to harm?",
     "Name seven common types of misleading content, from a joke to a complete fake",
     "Describe how the same post can change type as it travels"
   ],
   learn:[
    {h:"More than “fake news”", body:[
      {lead:"“Fake news” sounds like one thing. In real life, misleading information comes in many shapes: honest mistakes, careful lies, and true facts used to hurt someone."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. The practice times allow for typing on a phone, which is slower than most people expect. This unit names many organizations and studies. You don’t need to remember the names, only what they found.",
      "Think about how a rumor travels through a school or a workplace. One person invents it, or misunderstands something. Others repeat it because they believe it, or because it’s funny. By the time it reaches you, nobody remembers where it started. Online, the same thing happens to millions of people in hours.",
      "In 2017 a report for the Council of Europe, an organization of European governments, suggested a better way to talk about this than “fake news”. It asks two questions about any piece of content: **Is it false?** and **Is it meant to harm?** The answers give three kinds:",
      {table:[
        ["Kind","False?","Meant to harm?","Example"],
        ["[[misinformation|Misinformation]]","Yes","No","Amara shares a post saying a local road is closed. She believes it. The closure was last year."],
        ["[[disinformation|Disinformation]]","Yes","Yes","Someone invents a story that a rival bakery’s bread made people ill, to drive away its customers."],
        ["[[malinformation|Malinformation]]","No: it’s true","Yes","A real home address or a real private message is posted publicly to embarrass or frighten someone."]
      ]},
      {fig:'<svg viewBox="0 0 340 335"><circle class="d-gold" cx="170" cy="115" r="95" stroke-width="2"/><circle class="d-rose" cx="170" cy="225" r="95" stroke-width="2" fill-opacity="0.6"/><text x="170" y="62" text-anchor="middle">Misinformation</text><text class="s" x="170" y="80" text-anchor="middle">false, but no</text><text class="s" x="170" y="95" text-anchor="middle">intent to harm</text><text x="170" y="165" text-anchor="middle">Disinformation</text><text class="s" x="170" y="183" text-anchor="middle">false and</text><text class="s" x="170" y="198" text-anchor="middle">meant to harm</text><text x="170" y="252" text-anchor="middle">Malinformation</text><text class="s" x="170" y="270" text-anchor="middle">true, but used</text><text class="s" x="170" y="285" text-anchor="middle">to cause harm</text><text x="8" y="40">FALSE</text><text class="s" x="8" y="56">content</text><text x="270" y="300">MEANT</text><text class="s" x="270" y="316">to harm</text></svg>', alt:"Two overlapping circles. The top circle is false content. The bottom circle is content meant to harm. The top-only part is misinformation (false, no intent to harm). The overlap is disinformation (false and meant to harm). The bottom-only part is malinformation (true, but used to cause harm).", cap:"Two questions sort most cases: is it false, and is it meant to harm? (After a 2017 Council of Europe report.)"},
      {key:"Misinformation is false but shared in good faith. Disinformation is false on purpose. Malinformation is true but used to hurt. Most of what reaches you is misinformation: shared by real people who believe it."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "In a notes app or on paper, sort these three cases. For each one, answer the two questions (false? meant to harm?) and write the kind. The card after the next question has the answers.",
      {ol:[
        "Tomás forwards a warning about a “new virus in phone chargers”. He wants to protect his friends. There is no such virus.",
        "A shop owner posts a screenshot of a real, private complaint email, with the customer’s full name, to shame her.",
        "An account makes up a quote from a mayor to make people angry before an election."
      ]}
    ]},
    {h:"Seven types, from a joke to a complete fake", body:[
      "**Check your Your turn 1.** Case 1 is **misinformation**: false, but Tomás means well. Case 2 is **malinformation**: the email is real, but it is posted to hurt. Case 3 is **disinformation**: invented on purpose to stir up anger.",
      "Claire Wardle, one of the report’s authors, also described seven common types of misleading content. They run roughly from least to most deliberately deceptive. Knowing the type tells you what to check.",
      {table:[
        ["Type","What it is","What to check"],
        ["[[satire|Satire]] or parody","A joke that isn’t meant to fool anyone, but can, once it loses its context.","Where it first appeared. Is the original site a humor site?"],
        ["False connection","The headline, picture or caption doesn’t match the story. Much [[clickbait]] works this way. Clickbait is a headline made to get clicks.","Read past the headline. Does the article really say that?"],
        ["Misleading content","Real information, but only the parts that fit one view.","What’s missing? What would the full picture show?"],
        ["[[false-context|False context]]","Real content shared with the wrong date, place or story.","When and where was it really made?"],
        ["[[imposter-content|Imposter content]]","Something pretends to come from a real source, such as a fake logo or account.","Is it really from them? Check their official site or account."],
        ["Manipulated content","Real material that has been edited to deceive.","Can you find the unedited original?"],
        ["Fabricated content","Completely made up, to deceive.","Does any independent source confirm any of it?"]
      ]},
      "A **context** is everything around a piece of content that tells you what it means: who made it, where it first appeared, when, and why. Several types above work by removing or changing the context.",
      {tip:"The type you will meet most often isn’t a clever fake. It’s a real photo, video or quote with the **wrong context**: an old flood photo shared as today’s, or a real quote attached to the wrong person. Lesson 5 shows how to check this."},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Some satire has fooled people for decades. Find out about one famous example.",
      {ol:[
        "Search for `dihydrogen monoxide hoax`.",
        "Open a result from an encyclopedia or a well-known news site. Write down two things: what “dihydrogen monoxide” really is, and why the joke fools people."
      ]},
      "The answers come right after the next question. Don’t worry if your words are different."
    ]},
    {h:"One post can change type as it travels", body:[
      "**Check your Your turn 2.** **Dihydrogen monoxide is water** (H₂O: two hydrogen atoms and one oxygen atom). The joke lists true but scary-sounding facts about it (“found in tumors”, “can kill if inhaled”) and asks people to ban it. It fools people because the chemical name sounds dangerous and every fact is technically true. That makes it satire that works like **misleading content**.",
      "You usually can’t see why someone posted something. The same content can also change type as it moves from person to person. Three things matter: **who** made or shared it and why, **the content itself**, and **the person who receives it** and decides what it means.",
      {ex:"1. A humor website posts: “Council to replace all street lights with candles to save money.” Its regular readers know it’s a joke. (Satire.)\n2. Someone takes a screenshot that crops off the site’s name and posts it to a local group. (Now it has lost its context.)\n3. Hundreds of residents share it, worried and angry. They believe it. (Misinformation.)\n4. A page that wants to stir up anger against the council keeps posting it, knowing it’s false. (Disinformation.)\n5. Mei sees it in her feed, from a friend she trusts. (Mei is the person who receives it: she must decide what it means. Her friend’s trust is not evidence.)", label:"Worked example: one post, three categories"},
      "This is why the most useful habit is to **judge the claim, not the person sharing it**. Your friend who shared the candle story isn’t a liar. They were fooled, as anyone can be. “Is this true?” is a more useful question than “Who is lying?”",
      {h:"Two old cases"},
      {list:[
        "**Satire taken as fact.** The 1957 spaghetti-tree film from this lesson’s first question was an April Fools’ joke on a serious program.",
        "**A staged photo.** In 1917 two young cousins in England photographed themselves with “fairies”. Lesson 5 uses their famous photo for practice, so the ending stays a surprise until then."
      ]},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Here is a headline and the article under it. Write a new headline that matches what the article really says. Use 12 words or fewer.",
      {ex:"Headline: “Coffee CURES cancer, scientists say!”\nArticle: One laboratory study found that a substance in coffee slowed the growth of cancer cells in mice. The researchers say studies in people are needed.", label:"A false connection", mono:true},
      "A model answer comes right after the next question."
    ]},
    {h:"Common misconceptions", body:[
      "**Check your Your turn 3.** A model answer: “Coffee substance slowed cancer cells in mice, early study finds.” Yours is good if it says **mice** (not people), **slowed** (not cured), and **early** or **one study**.",
      {list:[
        "**“Only gullible people fall for misinformation.”** Studies of professionals, students and the public show that anyone can be fooled, especially on topics they don’t know well.",
        "**“Misinformation means lies.”** Most is shared by people who believe it. And some harmful content (malinformation) is true.",
        "**“It’s a real photo, so the post is true.”** Real photos with false captions are one of the most common types.",
        "**“I’d never share something false.”** Almost everyone has. What matters is a habit of checking before sharing, and correcting when you get it wrong (Lesson 10)."
      ]},
      {key:"Two questions (false? meant to harm?) give you the kind. The seven types tell you what to check. The next lesson explains why false stories spread so fast."}
    ]}
   ],
   try:[
    {id:"t1u6-l1-x1", after:0, type:"sort", q:"Sort each case using the two questions: is it false, and is it meant to harm?", buckets:["Misinformation (false, no harm meant)","Disinformation (false, harm meant)","Malinformation (true, used to harm)"], items:[
      {t:"Kenji shares an old storm warning, believing it’s for today.", b:0, why:"False (it’s out of date), but Kenji is trying to help. That’s misinformation."},
      {t:"A company invents reviews claiming a rival’s product caught fire.", b:1, why:"Made up on purpose to damage a competitor: false and meant to harm."},
      {t:"Someone posts a neighbor’s real home address with a call to “visit” them.", b:2, why:"The address is true, but it’s published to frighten. True information used to harm is malinformation."},
      {t:"Ana forwards a fake “free supermarket voucher” link, hoping to help friends.", b:0, why:"Ana believes it’s real. The scammer who made it spread disinformation, but Ana’s share is misinformation."},
      {t:"An account edits a real video to make a local official appear to say something they never said, and posts it to stir up anger.", b:1, why:"Edited on purpose to deceive and anger people: disinformation."},
      {t:"A former partner shares a real private message to humiliate someone.", b:2, why:"The message is real. Using it to hurt someone makes it malinformation."}
    ]},
    {id:"t1u6-l1-x2", after:1, type:"match", q:"Match each example to its type (from Wardle’s seven types).", pairs:[
      ["A humor site’s made-up story about a city replacing buses with camels is shared as real news.","Satire or parody","It was a joke on its original site. It fooled people only after losing that context."],
      ["The headline says “Coffee cures cancer”; the article says one lab study found a possible link in mice.","False connection","The headline doesn’t match what the content says."],
      ["A real 2016 photo of a crowded beach is shared as “today, during the heat warning”.","False context","The photo is real, but the date and story attached to it are wrong."],
      ["An account copies a real news organization’s logo and name to post invented stories.","Imposter content","It pretends to be a real source."],
      ["A real photo is edited to add smoke rising from a building.","Manipulated content","Real material changed to deceive."],
      ["A website invents a scientific study, complete with fake authors, that never happened.","Fabricated content","Entirely made up, with nothing real underneath."]
    ]},
    {id:"t1u6-l1-x6", after:2, type:"order", q:"Put this satirical post’s journey in order, from joke to misinformation.", items:[
      {t:"A humor site publishes an obviously made-up story for its readers.", why:"It starts as satire, understood as a joke where it first appeared."},
      {t:"Someone screenshots it and crops off the site’s name.", why:"The context that showed “joke” is lost."},
      {t:"The screenshot is posted in a large group without comment.", why:"Now it looks like a news report to people who never saw the original."},
      {t:"People who believe it share it, worried and angry.", why:"Sincere sharing of a false claim: it has become misinformation."},
      {t:"A fact-checker traces it back to the humor site and publishes the origin.", why:"Tracing it to the original is how the story is finally corrected (Lesson 3 calls this “Trace”)."}
    ]}
   ],
   apply:{intro:"Look at what reaches you with fresh eyes. You don’t need to change anything yet; just notice. Don’t share or comment while you do this.", tasks:[
     {t:"Classify three posts (works on a phone, about 15 minutes)", how:["Find three posts or messages that made a claim and got a strong reaction.","For each one, ask the two questions: false? meant to harm? Write misinformation, disinformation, malinformation, or “seems accurate”.","Try to name its type from the seven (satire, false connection, misleading content, false context, imposter, manipulated, fabricated). “I can’t tell yet” is an honest answer: you’ll learn how to check in Lessons 3 to 5."], write:"Post 1… kind and type… Post 2… Post 3…"},
     {t:"Fix one headline (works on a phone, about 10 minutes)", how:["Find a headline that sounds bigger than its article. Health and science stories are good places to look.","Read the article and write a headline that matches it, as in Your turn 3.","Check: does your headline say who or what was studied, and how sure the finding is?"], write:"The original headline… My honest version…"}
   ], proof:"Three posts sorted by kind and type, and one headline rewritten to match its article."},
   read:[
     {book:"wlsf", where:"Part I “Four Moves and a Habit”: Chapter 1 “Why This Book?”"},
     {book:"soc", where:"Background reading: Chapter 8 “Media and Technology”, Section 8.4 “Theoretical Perspectives on Media and Technology” (gatekeeping: who decides what reaches an audience)"}
   ]
  },
  /* ===================== LESSON 2 · Why false stories spread ===================== */
  {id:"t1u6-l6", title:"Why false stories spread", minutes:70,
   hook:{q:"A large study followed true and false stories on Twitter (now called X) for over ten years. Who mainly made false stories spread faster?", options:["Automated accounts (bots)","Ordinary people resharing them","The platform itself","A few famous accounts"], answer:1, reveal:"**Ordinary people.** Bots shared true and false stories at about the same rate. People reshared false ones more, because they were surprising and stirred strong feelings. This lesson explains why, and what you can do in the second before you share."},
   goals:[
     "Explain why false stories often spread faster than true ones",
     "Describe how feeds, share counts and repetition make claims feel true",
     "Use the “opposite test” to catch your own confirmation bias",
     "Explain what research says about filter bubbles and echo chambers, and read forward labels in chat apps"
   ],
   learn:[
    {h:"What a big study found", body:[
      {lead:"Sharing takes one tap. Checking takes a minute. That gap explains a lot."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "In 2018 a team at the Massachusetts Institute of Technology (MIT) published one of the largest studies of this question. They looked at about 126,000 stories shared on Twitter (now called X) between 2006 and 2017. Independent fact-checkers had already rated each story as true or false. The researchers found:",
      {list:[
        "False stories were about **70% more likely to be reshared** than true ones.",
        "False stories reached 1,500 people about **six times faster** than true ones.",
        "False stories were more **novel**, which means new and surprising. People like to share what seems new.",
        "Replies to false stories showed more **surprise, fear and disgust**.",
        "A **[[social-bot|bot]]** is an account run by a computer program instead of a person. Bots spread true and false stories at about the same rate. The difference came from **people**."
      ]},
      {key:"False stories spread because they are surprising and emotional, and because people share them quickly. Slowing down is one of the most useful things you can do."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open the social app or news app you use most. Look at the first 10 posts and write down two numbers: how many came from accounts you **chose to follow**, and how many the app **chose for you**. Look for labels such as **Suggested for you**, **Recommended**, **For you** or **Sponsored**. The card after the next question explains what the numbers mean."
    ]},
    {h:"Feeds, share counts and repetition", body:[
      "**Check your Your turn 1.** There is no right number. Most people find that the app chose a large share of their first 10 posts. The rest of this section explains how it chooses.",
      {list:[
        "**Ranking by reactions.** Many apps use a [[recommendation-algorithm|recommendation algorithm]]: automatic rules that pick and order what you see. Many of these rules favor posts that people react to strongly, with likes, comments and shares. Posts that cause anger or amazement tend to do well. (The Codex entry {{attention-design}} explains how apps compete for your attention.)",
        "**Share counts.** A post with thousands of shares *feels* checked. It isn’t. A share count measures attention, not accuracy. Psychologists call this pull **social proof**: we copy what many others seem to do.",
        "**Repetition.** Hearing a claim several times makes it feel familiar, and familiar claims feel truer. This is the [[illusory-truth-effect|illusory truth effect]]. It happens even to people who know the claim is false."
      ]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="t1u6l6a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-rose" x="70" y="8" width="200" height="50" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">A surprising post</text><text class="s" x="170" y="48" text-anchor="middle">causes strong feelings</text><path class="d-ink" d="M170 58 L170 80" stroke-width="2" marker-end="url(#t1u6l6a)"/><rect class="d-gold" x="70" y="84" width="200" height="50" rx="10" stroke-width="2"/><text x="170" y="106" text-anchor="middle">People react and share</text><text class="s" x="170" y="124" text-anchor="middle">one tap, no check</text><path class="d-ink" d="M170 134 L170 156" stroke-width="2" marker-end="url(#t1u6l6a)"/><rect class="d-lup" x="70" y="160" width="200" height="50" rx="10" stroke-width="2"/><text x="170" y="182" text-anchor="middle">The feed shows it more</text><text class="s" x="170" y="200" text-anchor="middle">reactions push it up</text><path class="d-ink" d="M170 210 L170 232" stroke-width="2" marker-end="url(#t1u6l6a)"/><rect class="d-panel" x="70" y="236" width="200" height="50" rx="10" stroke-width="2"/><text x="170" y="258" text-anchor="middle">More people see it</text><text class="s" x="170" y="276" text-anchor="middle">again and again</text><path class="d-ink" d="M270 261 L310 261 L310 33 L276 33" fill="none" stroke-width="2" marker-end="url(#t1u6l6a)"/><text class="s" x="318" y="150" text-anchor="middle" transform="rotate(90 318 150)">the loop repeats</text></svg>', alt:"A loop of four boxes. A surprising post causes strong feelings. People react and share with one tap and no check. The feed shows it more because reactions push it up. More people see it again and again, and the loop repeats.", cap:"How a feed that ranks by reactions can speed up a false story. A pause at the second box breaks the loop."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Many rumors travel through chat apps, where there is no feed at all. Some chat apps add a label to forwarded messages. In WhatsApp, for example, a forwarded message shows **Forwarded** above it, and a message forwarded through many chats shows **Forwarded many times** with a double arrow.",
      "Scroll through one busy group chat. Find one forwarded message, or one that looks copied from somewhere else. Write down: does it have a forward label? Does it say **who** first wrote it, or link to a source? The card after the next question explains what to look for."
    ]},
    {h:"Your brain is part of the system", body:[
      "**Check your Your turn 2.** Most forwarded messages have **no named author and no source**. A “Forwarded many times” label means the message has passed through many chats. It says nothing about whether it’s true. A message with no source is unknown, however many friends sent it. Voice notes are the same: a confident voice is not a source.",
      "[[confirmation-bias|Confirmation bias]] is our habit of noticing, believing and remembering information that fits what we already think. We also look harder for faults in information that doesn’t fit. Everyone has it. It isn’t a sign of low intelligence or of any political view.",
      "Confirmation bias doesn’t make you believe *anything*. It makes you check less carefully when a claim feels right. That’s exactly when misinformation gets through. A useful test is the **opposite test**: *would I check this if it said the opposite?* If yes, check it now.",
      {tip:"Strong emotion is a signal to slow down, not a sign the content is false. Plenty of true news is upsetting. Strong feelings make all of us less careful, so they’re the moment to pause."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Write down one claim you heard recently and believed without checking, because it fit what you already thought. Then write its **opposite**. Ask: would I have checked the opposite? If yes, spend two minutes searching for the original claim now. Write what you find."
    ]},
    {h:"Filter bubbles and echo chambers: what the research says", body:[
      "**Check your Your turn 3.** There is no single right answer. A good note has three parts: the claim, its opposite, and what your two-minute search found. Many people find that the claim they believed was “partly true” or had no clear source.",
      "Two ideas are often used to explain misinformation:",
      {list:[
        "A [[filter-bubble|filter bubble]] is the idea that apps personalize what you see so much that you stop meeting different views, without noticing.",
        "An [[echo-chamber|echo chamber]] is a space, online or offline, where people mostly hear views like their own, often because they chose those sources."
      ]},
      "Both ideas sound convincing, but the evidence is more mixed. In 2022 a team at the University of Oxford reviewed the research. Its main findings:",
      {list:[
        "**Echo chambers are smaller than often assumed.** In the UK, about 6–8% of the public were in **partisan** online news echo chambers. Partisan means strongly on one political side. The United States had a larger share.",
        "**Little support for the filter-bubble idea in news.** Studies generally found that search engines and social media led people to *slightly more varied* news, not less. People often come across news they weren’t looking for.",
        "**People’s own choices matter more than the apps.** Most of the narrowing that exists comes from what people choose to follow, especially a small, very active group.",
        "**Open questions remain**, for newer apps, for countries outside the US and UK, and for topics other than political news."
      ]},
      {key:"Apps shape what you see, but research suggests your own choices shape it more. You can widen your view on purpose: follow a few reliable sources you wouldn’t normally choose, and check surprising claims before sharing."}
    ]}
   ],
   try:[
    {id:"t1u6-l1-x4", after:0, type:"mcq", q:"A large 2018 study of stories shared on Twitter (now X) asked why false stories spread faster than true ones. What did it mainly find?", options:[
      {t:"People shared them more, partly because they were more novel and emotional", ok:true, why:"Right. The difference held even after removing bots. False stories were more surprising and drew more surprise, fear and disgust."},
      {t:"Bots shared false stories far more than true ones", why:"The study found bots spread true and false stories at similar rates. People made the difference."},
      {t:"False stories came from more popular accounts", why:"The study found the opposite: accounts spreading false stories tended to have fewer followers. The stories spread anyway."},
      {t:"The platform deliberately promoted false stories", why:"The study didn’t find or claim that. It measured how people reshared fact-checked stories."}
    ]},
    {id:"t1u6-l1-x3", after:1, type:"spot", q:"This post is spreading in a community group. Tap the parts that are warning signs that it’s built to spread rather than to inform.", ask:"is a warning sign", parts:[
      {t:"🚨 SHARE BEFORE THEY DELETE THIS!", flag:true, why:"Urgency plus a hint of a cover-up. It pushes you to share before thinking."},
      " ", {t:"Scientists are SHOCKED:", flag:true, why:"Emotional language and capitals. Real scientific findings are usually described with names, places and some caution."},
      " ", {t:"a common kitchen spice cures memory loss in 7 days.", flag:true, why:"A surprising, absolute claim (“cures”, “7 days”). Big claims need strong evidence, and none is given."},
      " ", {t:"Source: my cousin, who is a nurse.", flag:true, why:"A second-hand story isn’t evidence of a cure. There’s no study, no named researcher, nothing to check."},
      "\n", {t:"Posted 2 h ago", flag:false, why:"A time is normal on any post. It tells you nothing about accuracy either way."},
      " · ", {t:"12K shares", flag:false, why:"Popularity isn’t a sign that a post is false (true posts go viral too). But it isn’t evidence of truth either. It measures attention, not accuracy."}
    ], why:"The useful response is to stop and look for better coverage: has any reliable health source reported this? (Lesson 3.)"},
    {id:"t1u6-l1-x7", after:2, type:"mcq", q:"Hana notices she checks claims carefully when they disagree with her views, but rarely when they agree. What is this, and what’s a good habit to fight it?", options:[
      {t:"Confirmation bias; check it as if it said the opposite", ok:true, why:"Confirmation bias lowers our guard for claims we like. The opposite test, and the same checks for both sides, work against it."},
      {t:"A filter bubble; delete her social media accounts", why:"A filter bubble is about what an app shows her. This is about how she treats what she sees, which is confirmation bias. Deleting accounts doesn’t fix that."},
      {t:"Malinformation; report the posts", why:"Malinformation is true information used to harm. Hana’s pattern is a bias in her own checking."},
      {t:"Nothing to worry about; only claims she disagrees with need checking", why:"Claims she agrees with are exactly the ones that get through unchecked."}
    ]},
    {id:"t1u6-l1-x5", after:3, type:"mcq", q:"Tomás says: “Apps have trapped almost everyone in a bubble where they only see their own side.” What did the 2022 Oxford review of research suggest?", options:[
      {t:"Echo chambers are smaller than assumed; people’s own choices matter more", ok:true, why:"About 6–8% of the UK public were in partisan online news echo chambers. Search and social media generally led to slightly more varied news, and people’s own choices mattered more than the apps."},
      {t:"Tomás is right: research shows nearly everyone is in a bubble", why:"That’s the popular idea, but the studies reviewed didn’t support it for news in most countries studied."},
      {t:"Apps have no effect at all on what anyone sees", why:"Too strong. Apps clearly shape feeds. The finding is about how varied people’s news is, which was slightly more varied on average."},
      {t:"Echo chambers only exist offline", why:"The review discusses online echo chambers. They exist; they’re just smaller than often claimed."}
    ]},
    {id:"t1u6-l1-x8", after:3, type:"explain", q:"Explain why false stories often spread faster online than true ones. Use what the 2018 MIT study found.", hint:"What did false stories have more of? And who did the spreading: bots or people?", model:"A 2018 MIT study of stories on Twitter found that false stories were about 70% more likely to be reshared than true ones, and reached people much faster. False stories tended to be more novel, and replies to them showed more surprise, fear and disgust. People like to share what feels new and stirs strong emotion. Bots spread true and false stories at similar rates, so the difference came from people. Sharing takes one tap while checking takes a minute, and feeds often reward strong reactions, so slowing down is one of the best things you can do.", points:["Says false stories were reshared more or spread faster (MIT, 2018)", "Says they were more novel or surprising", "Mentions emotions such as surprise, fear or disgust", "Says people, not bots, made the difference"]}
   ],
   apply:{intro:"Look at your own information diet. You don’t need to change anything yet; just notice.", tasks:[
     {t:"Map where your news comes from (works on a phone, about 10 minutes a day for two days)", how:["For two days, note every place you came across news or claims about the world: apps, websites, group chats, TV, radio, podcasts, conversations.","For each one, note whether you chose it (you follow it) or it was chosen for you (a recommended feed, a forwarded message).","Note which ones you trust most, and why."], write:"Places I met news… Chosen by me or by a feed… The ones I trust most, and why…"},
     {t:"Widen your feed on purpose (works on a phone, about 10 minutes)", how:["Choose one topic you follow, such as health, your city or sports.","Find one reliable source on that topic that you don’t follow yet, for example a public broadcaster, a university or an official body.","Follow it, or save it, for two weeks. Then decide whether to keep it."], write:"The topic… The new source…"}
   ], proof:"A short private note of where your news comes from, one claim checked with the opposite test, and one new source added on purpose."},
   read:[
     {book:"wlsf", where:"Part I “Four Moves and a Habit”: Chapter 3 “Building a Fact-Checking Habit by Checking Your Emotions”"}
   ]
  },
  /* ===================== LESSON 3 · Lateral reading and SIFT ===================== */
  {id:"t1u6-l2", title:"Checking fast: lateral reading and SIFT", minutes:75,
   hook:{q:"In a Stanford study, professional fact-checkers, history professors and university students each judged unfamiliar websites. Who was most often fooled by good design and official-sounding names?", options:["The fact-checkers","The historians and the students","Nobody: experts spot fake sites easily","Only the students"], answer:1, reveal:"**The historians and the students.** They read each site carefully from top to bottom, and good design, logos and `.org` addresses won them over. The fact-checkers left the page almost at once to see what other sources said about it. This lesson teaches that move, [[lateral-reading|lateral reading]], and four quick steps called SIFT."},
   goals:[
     "Explain why fact-checkers judge a source by leaving it, not by studying it",
     "Read laterally, and scan a page of search results before you open one",
     "Use the four SIFT moves: Stop, Investigate the source, Find better coverage, Trace to the original"
   ],
   learn:[
    {h:"Why reading carefully isn’t enough", body:[
      {lead:"Most of us were taught to judge a website by studying it closely: the design, the About page, the spelling. Research shows that this is how experts get fooled."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "In 2017 researchers at Stanford University in the US watched three groups judge unfamiliar websites. There were **10 professional fact-checkers** from news organizations and **10 historians** who teach at universities. There were also **25 university students**.",
      "The historians and students mostly read **vertically**: they stayed on the site, scrolled down, read its About page and judged it by how it looked and what it said about itself. Good design, official-sounding names, logos, references to research and `.org` addresses often fooled them.",
      "The fact-checkers did something different. Almost as soon as they arrived on an unfamiliar site, they **left it**. They opened new tabs and searched for what *other* sources said about the organization behind it. They reached better-supported answers in much less time.",
      {key:"You can’t tell whether a source is trustworthy by looking only at the source. Anyone can build a good-looking website and write a glowing About page. What others say about it is much harder to fake."}
    ]},
    {h:"Lateral reading", body:[
      "[[lateral-reading|Lateral reading]] means leaving a page to check it: you read *across* other tabs instead of *down* the page. Think of a stranger who offers you a business deal. You wouldn’t judge them only by the résumé they wrote about themselves. You’d ask people who know them.",
      {fig:'<svg viewBox="0 0 340 320"><defs><marker id="t1u6l2a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="20" y="8" width="300" height="50" rx="10" stroke-width="2"/><text x="170" y="29" text-anchor="middle">An unfamiliar website</text><text class="s" x="170" y="47" text-anchor="middle">“Global Food Safety Council”</text><text x="85" y="84" text-anchor="middle">Vertically</text><text x="255" y="84" text-anchor="middle">Laterally</text><path class="d-ink" d="M85 58 L85 66" stroke-width="2"/><path class="d-ink" d="M255 58 L255 66" stroke-width="2"/><rect class="d-soft" x="10" y="94" width="150" height="146" rx="8" stroke-width="2" stroke-dasharray="5 4"/><text class="s" x="85" y="110" text-anchor="middle">all on the same site</text><rect class="d-gold" x="20" y="118" width="130" height="32" rx="6" stroke-width="2"/><text x="85" y="139" text-anchor="middle">Its About page</text><rect class="d-gold" x="20" y="158" width="130" height="32" rx="6" stroke-width="2"/><text x="85" y="179" text-anchor="middle">Its own articles</text><rect class="d-gold" x="20" y="198" width="130" height="32" rx="6" stroke-width="2"/><text x="85" y="219" text-anchor="middle">Logos and links</text><rect class="d-lup" x="190" y="100" width="140" height="32" rx="6" stroke-width="2"/><text x="260" y="121" text-anchor="middle">Tab: search name</text><rect class="d-lup" x="190" y="148" width="140" height="32" rx="6" stroke-width="2"/><text x="260" y="169" text-anchor="middle">Tab: encyclopedia</text><rect class="d-lup" x="190" y="196" width="140" height="32" rx="6" stroke-width="2"/><text x="260" y="217" text-anchor="middle">Tab: news, checks</text><path class="d-ink" d="M85 240 L85 262" stroke-width="2" marker-end="url(#t1u6l2a)"/><path class="d-ink" d="M260 228 L260 262" stroke-width="2" marker-end="url(#t1u6l2a)"/><rect class="d-rose" x="10" y="266" width="150" height="48" rx="8" stroke-width="2"/><text x="85" y="286" text-anchor="middle">Judged by what</text><text x="85" y="304" text-anchor="middle">it says of itself</text><rect class="d-sage" x="180" y="266" width="150" height="48" rx="8" stroke-width="2"/><text x="255" y="286" text-anchor="middle">Judged by what</text><text x="255" y="304" text-anchor="middle">others say of it</text></svg>', alt:"Two ways to check an unfamiliar website. Reading vertically stays on the same site (its About page, its own articles, its logos and links) and judges it by what it says about itself. Reading laterally opens new tabs (a search for its name, an encyclopedia entry, news and fact-checks) and judges it by what others say about it.", cap:"Vertical reading trusts the site’s own account of itself. Lateral reading asks independent sources."},
      {ol:[
        "Spend a few seconds on the page. Note the name of the site, the organization and any author.",
        "Open a new tab. Search for the organization’s or author’s name. Add words like `funding`, `who runs` or `review` if it helps.",
        "Look for **independent** descriptions: an encyclopedia entry, news coverage, a professional body or a fact-check. Independent means not written or paid for by the organization itself.",
        "Go back to the page only if it passes. Now you know who you’re reading."
      ]},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "A website describes the “Pacific Northwest tree octopus”, an animal that lives in the forests of the western US. It has photos, a map and a page asking people to help save it. Read laterally:",
      {ol:[
        "Open a new tab and search for `Pacific Northwest tree octopus`. Don’t open the octopus website itself yet.",
        "Find an encyclopedia entry or a news article **about** the website. Write one sentence: what is it, who made it, and when?"
      ]},
      "The answer comes right after the next question."
    ]},
    {h:"Scan before you tap", body:[
      "**Check your Your turn 1.** Independent sources describe it as an **internet hoax**: a joke website made in **1998** by a writer using the name Lyle Zapato. Teachers use it to show students how a convincing site can describe an animal that doesn’t exist. If you only read the site itself, you might have believed it.",
      "The fact-checkers in the Stanford study also showed [[click-restraint|click restraint]]: they didn’t tap the first result. They scanned the whole first page of results, with the site names, the addresses and the short descriptions. Then they chose.",
      "A search engine puts results in order using many signals, such as how well a page matches your words and how many other sites link to it. That order is not a truth score. Organizations can also pay for ads at the top, and some work hard to appear high up for certain searches.",
      {list:[
        "**Skip results marked as ads or “Sponsored”** when you’re checking a claim.",
        "**Read the address** under each result. Is it the organization itself, a news site, an encyclopedia, a forum, an unknown blog? (The Codex entry {{url-anatomy}} shows how to find the real website name.)",
        "**Prefer independent sources** about a source over the source describing itself.",
        "**Notice who appears again and again.** If several unrelated, well-known sources say the same thing, that’s a good sign."
      ]},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Northwind is a common business name, so any results are fine: you aren’t looking for one special organization, only labeling what comes up. Search for `Northwind` plus a word of your choice, such as `Northwind health` or `Northwind bank`. Before you tap anything, write down the first five results with one label each: **ad**, **the organization itself**, **independent**, or **can’t tell**. Then write which one you would open first to learn who is behind it. The card after the next question explains what a good choice looks like."
    ]},
    {h:"SIFT: four moves", body:[
      "**Check your Your turn 2.** Your results depend on your search and your country, so there is no single answer. A good first choice is an **independent** result, such as an encyclopedia entry or a news article about the organization. Ads and the organization’s own pages tell you only what it wants you to hear.",
      "In 2019 Mike Caulfield, a researcher who teaches these skills, turned these habits into four moves called [[sift|SIFT]]. It is meant to take a minute or two, not an hour.",
      {table:[
        ["Move","What you do","Ask yourself"],
        ["**S**top","Pause before reading, sharing or reacting. Also stop if you get lost in a long search, and remember your goal.","Do I know this source? What do I want to find out?"],
        ["**I**nvestigate the source","Read laterally about the website, account or author.","Who is this? What do they know, and what do they want?"],
        ["**F**ind better coverage","Look for reliable reporting or what most experts say about the *claim*. Ignore the source that brought it to you.","What do trusted sources say about this?"],
        ["**T**race to the original","Follow claims, quotes, photos and videos back to where they first appeared.","Was it reported correctly, in its original context?"]
      ]},
      "You don’t always need all four moves. Often “Find better coverage” settles it quickly. If a dramatic claim is true, reliable news organizations or official bodies are usually reporting it. If none are, that tells you something too.",
      {ex:"Kenji sees a post: “The Northwind Institute for Natural Health says drinking seawater prevents colds.”\n\nStop: he doesn’t know this institute, and the claim is surprising.\nInvestigate: he searches the institute’s name. An encyclopedia entry and a news article describe it as a marketing group paid for by a company that sells mineral supplements.\nFind better coverage: he searches the claim itself. Health services and a fact-checking site say there’s no good evidence, and that drinking seawater is harmful.\nTrace: the original “study” is a blog post on the company’s own site.\nTime taken: about two minutes. He doesn’t share it.", label:"Worked example: SIFT in two minutes (invented names)"},
      {key:"SIFT in one line: pause, find out who’s behind it, see what better sources say, and trace it to the original."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "A friend posts: “The Great Wall of China is the only human-made thing you can see from the Moon!” Run SIFT. Write one line for each move, then a verdict: true, false or unverified. Search for the claim itself for **F**, for example `great wall visible from moon`. For **T**, if you can, find when the claim first appeared. The answer comes after the practice questions that follow."
    ]},
    {h:"Common misconceptions", body:[
      "**Check your Your turn 3.** A model answer. **S**: it’s surprising, and my friend isn’t an expert on space. **I**: a friend’s post, with no source. **F**: space agencies, encyclopedias and science sites say you **can’t** see the Great Wall from the Moon with your eyes. It is long but very narrow, and about the same color as the land around it. **T**: the claim is older than space travel, so no one could have seen it from the Moon when it started. Verdict: **false**.",
      {list:[
        "**“A `.org` address means it’s a non-profit or trustworthy.”** Anyone can buy a `.org` address. It tells you nothing about who runs the site.",
        "**“A professional design means a reliable source.”** Good design costs little today. In the Stanford study, historians were often fooled by how sites looked.",
        "**“The About page tells me who they are.”** It tells you who they *say* they are. Check what others say.",
        "**“The top search result is the most reliable.”** The order reflects matching and popularity, and the top may be an ad.",
        "**“Checking takes ages.”** SIFT usually takes a minute or two, often less than reading the original article."
      ]}
    ]}
   ],
   try:[
    {id:"t1u6-l2-x2", after:0, type:"mcq", q:"Priya arrives on a website for the “Global Council on Healthy Childhood”. It looks professional, has a `.org` address and mentions research. What’s the best first move to judge it?", options:[
      {t:"Search for the organization’s name in a new tab", ok:true, why:"That’s lateral reading: seeing what independent sources say about it, which is much harder to fake than the site itself."},
      {t:"Read its About page carefully", why:"The About page is the organization describing itself. That’s vertical reading, the habit that misled experts in the Stanford study."},
      {t:"Check that the site has no spelling mistakes", why:"Many unreliable sites are well written. Good spelling tells you little about who is behind it."},
      {t:"Trust it, because `.org` sites are always non-profits", why:"Anyone can buy a `.org` address. It isn’t limited to non-profits or reliable organizations."}
    ]},
    {id:"t1u6-l2-x4", after:1, type:"sort", q:"Sort these habits: vertical reading (staying on the site) or lateral reading (checking elsewhere)?", buckets:["Vertical reading","Lateral reading"], items:[
      {t:"Reading the site’s mission statement", b:0, why:"The site describing itself."},
      {t:"Searching the author’s name in a new tab", b:1, why:"Checking what other sources say about the author."},
      {t:"Judging the site by its logo and design", b:0, why:"Appearance is on the site itself and easy to make look official."},
      {t:"Looking up the organization in an encyclopedia", b:1, why:"An independent overview, outside the site."},
      {t:"Counting how many studies the site mentions", b:0, why:"Still judging from the page itself. A site can choose only the studies that suit it, or describe them wrongly."},
      {t:"Checking whether news organizations have reported on the group’s funding", b:1, why:"Independent coverage of who is behind the source."}
    ]},
    {id:"t1u6-l2-x3", after:2, type:"spot", q:"Lucía searches “Northwind Health Foundation” to find out who’s behind it. Tap the results that are good first taps for that purpose.", ask:"is a good first tap for checking who’s behind it", parts:[
      {t:"Sponsored · northwindhealth.org: Join the movement for natural health!", flag:false, why:"An ad paid for by the organization itself. It will tell you only what they want you to hear."},
      "\n", {t:"Northwind Health Foundation – Wikipedia", flag:true, why:"An encyclopedia entry is a quick, independent overview. It often covers funding and disputes, and it has references to follow."},
      "\n", {t:"About us | northwindhealth.org", flag:false, why:"The organization describing itself. Useful later, but it’s vertical reading, not an independent view."},
      "\n", {t:"Investigation: Who funds the Northwind Health Foundation? – a national newspaper", flag:true, why:"Independent reporting about the organization is exactly what lateral reading looks for."},
      "\n", {t:"10 SHOCKING facts Northwind doesn’t want you to know – viralbuzz.example", flag:false, why:"A clickbait list on an unknown site. It may be as unreliable as the thing you’re checking."}
    ], why:"Click restraint means scanning all the results first. Then you choose independent, well-known sources about the organization."},
    {id:"t1u6-l2-x5", after:3, type:"match", q:"Match each action to the SIFT move it belongs to.", pairs:[
      ["You notice a strong urge to share a shocking post, and pause.","Stop","Pausing, especially when you feel strong emotion, is the first move."],
      ["You search who runs the account that posted the claim.","Investigate the source","Finding out who is behind the content."],
      ["You search the claim itself and find what health services and news organizations say.","Find better coverage","Looking past the original source to reliable coverage of the claim."],
      ["You follow a news article’s quote back to the full speech it came from.","Trace to the original","Going back to check the quote’s original context."]
    ]},
    {id:"t1u6-l2-x1", after:3, type:"order", q:"Sione sees a post: “A new law bans cash in shops from next month.” Put his checks in SIFT order.", items:[
      {t:"He notices he feels alarmed, and doesn’t share it yet", why:"Stop: pause first, especially when a post makes you feel something strongly."},
      {t:"He searches the name of the account that posted it", why:"Investigate the source: who is behind the post?"},
      {t:"He searches the claim and checks what news sites and the government say", why:"Find better coverage: look past the post to reliable reporting on the claim."},
      {t:"He finds the actual law or announcement it refers to", why:"Trace to the original: does the original say what the post claims?"}
    ]},
    {id:"t1u6-l2-x8", after:4, type:"explain", q:"Explain why professional fact-checkers leave an unfamiliar website almost at once to judge it. Why don’t they study the site closely?", hint:"What can anyone make look good? What is harder to fake?", model:"Anyone can build a good-looking website and write a glowing About page, so a site’s design and what it says about itself tell you little. In the Stanford study, historians and students who read vertically, staying on the site, were often fooled. The fact-checkers read laterally. They opened new tabs and searched for what other, independent sources said about the organization behind the site. What others say is much harder to fake than a site’s own description. The fact-checkers reached better-supported answers in much less time.", points:["Says a site’s look and About page are easy to fake", "Describes lateral reading: leaving to see what others say about the source", "Says outside views are harder to fake", "Mentions that people who read vertically were often fooled (the Stanford study)"]}
   ],
   apply:{intro:"Practice the moves on real things in your own feeds. Don’t share or comment on anything while you practice.", tasks:[
     {t:"Read one source laterally (works on a phone, about 10 minutes)", how:["Find a website, account or organization you don’t know in your feed, your search results or a forwarded message.","Open a new tab and search for its name. Add `funding`, `who runs` or `Wikipedia` if useful.","Scan the first page of results before tapping anything. Pick two independent sources.","Write one sentence: who is behind it, and would you trust it on this topic?"], write:"The source… What independent sources say… My verdict…"},
     {t:"Run SIFT on one claim (works on a phone, about 10 minutes)", how:["Pick a surprising claim you saw recently.","**S**: note your first reaction. **I**: find out who posted it. **F**: search the claim itself. **T**: try to find where it first appeared.","Time yourself. Most checks take under five minutes."], write:"The claim… S… I… F… T… Time taken… Verdict…"}
   ], proof:"Notes showing the tree octopus checked, one source read laterally, and one claim checked with SIFT (with how long it took)."},
   read:[
     {book:"wlsf", where:"Part I, Chapter 2 “Four Moves”; Part IV, Chapter 16 “What ‘Reading Laterally’ Means”"},
     {book:"wss", where:"Chapter 1, Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”: “Conducting Business Research” (questions to ask about a source)"}
   ]
  },
  /* ===================== LESSON 4 · Fact-checkers, Wikipedia and labels ===================== */
  {id:"t1u6-l7", title:"Fact-checkers, Wikipedia and labels", minutes:70,
   hook:{q:"A post in your feed has no fact-check label on it. What does that tell you?", options:["It has been checked and found true","It has been checked and found false","Very little: most posts are never checked","The platform has approved it"], answer:2, reveal:"**Very little.** Fact-checkers and platforms check only a small share of posts. No label usually means “nobody has checked”, not “true”. This lesson shows how to find and judge fact-checks, how to use Wikipedia well, and what the labels you see on posts really mean."},
   goals:[
     "Find a fact-check and judge whether the fact-checker is serious",
     "Use Wikipedia as a starting point, including its history and discussion pages on a phone",
     "Explain what platform labels and notes mean, and what no label means",
     "Check the date before you share news"
   ],
   learn:[
    {h:"Fact-checks and who writes them", body:[
      {lead:"Someone may already have checked the claim in front of you. Finding their work can take less than a minute."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "A [[fact-check]] is an article that tests one public claim against evidence and explains the verdict. Professional fact-checking organizations exist in many countries. Examples include Full Fact (UK), Africa Check, Chequeado (Argentina) and the fact-checking teams of some international news agencies.",
      "How do you know a fact-checker is serious? One useful signal is the **International Fact-Checking Network (IFCN)**. Since 2016 it has run a Code of Principles. Fact-checkers apply to become **verified signatories**: organizations that have signed the code and passed a check by outside assessors. They promise:",
      {list:[
        "**Fairness**: the same standards for every check, whoever made the claim. The IFCN calls this being **non-partisan**: not on any political side.",
        "**Open sources**: enough detail for readers to repeat the check themselves.",
        "**Open funding and organization**: who pays for them and who runs them.",
        "**An open method**: how they choose, research and correct claims.",
        "**Open and honest corrections**."
      ]},
      "Signatories are checked again regularly and can lose their status. Signatory status is a **signal, not a guarantee**: every fact-checker can make mistakes. The real strength of a good fact-check is that it shows its sources, so you can check them yourself.",
      {tip:"To find a fact-check, search the claim’s key words plus `fact check`. Look at more than one fact-checker. Since 2025, Google no longer shows special fact-check boxes in its results, so look through the ordinary results or visit fact-checkers’ sites directly."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "Search for `Einstein failed math fact check`. Open one result from a fact-checker or a well-known news site. Write the verdict and one piece of evidence it gives. The answer comes right after the next question."
    ]},
    {h:"Wikipedia, used well", body:[
      "**Check your Your turn 1.** Fact-checks and encyclopedias rate the claim **false**. Einstein did very well at math as a child, and he learned calculus, an advanced kind of math, by about age 15. One likely source of the myth: a newspaper item in 1935 claimed he had failed, and Einstein himself denied it. (At 16 he did fail an entrance exam for a university in Zurich, but because of other subjects, not math. Some articles mention this.)",
      "Fact-checkers can cover only a small share of claims. **No fact-check doesn’t mean the claim is true.** Move on and find better coverage yourself.",
      "[[wikipedia|Wikipedia]] is a free encyclopedia that anyone can edit. Many people were taught never to use it. Fact-checkers use it all the time, but in a specific way: as a quick starting point, especially to find out **who is behind** an organization, a publication or a person.",
      "Its rules help. Its **verifiability** rule says that readers must be able to check every fact in a published, reliable source. Articles also aim to be neutral. On popular topics, vandalism (deliberate damage to a page) and errors are usually fixed quickly, though not always.",
      {list:[
        "**Use it to get your bearings**: what is this organization, who pays for it, has it been in the news?",
        "**Follow the references** at the bottom to the original sources. In serious work, cite those, not Wikipedia.",
        "**Look for warning boxes** at the top (“This article needs additional citations”) and “citation needed” notes in the text.",
        "**On disputed topics, look at the discussion and the history.** The **Talk** page shows what editors disagree about. On the phone website it is usually a tab or link next to the article’s title. If you can’t see it, scroll to the bottom of the page and switch to **Desktop** view, where **Talk** is a tab at the top. The **history** lists every change, with dates.",
        "**Be careful with very new events and little-known topics**, where fewer editors are checking."
      ]},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Open the Wikipedia article **Pacific Northwest tree octopus** on your phone (search for it, then tap the Wikipedia result).",
      {ol:[
        "Scroll down to the **References** and count them.",
        "Find the history. On the phone website, scroll to the very bottom of the article and tap the line that starts **Last edited**. In the Wikipedia app, look in the article’s menu for the edit history. The wording can vary between versions.",
        "Write down: how many references there are, and the date of the most recent change."
      ]},
      "The card after the next question explains what you should see."
    ]},
    {h:"Labels and notes on posts", body:[
      "**Check your Your turn 2.** The numbers change over time, so there is no fixed answer. You should see a list of references with links, and a history page that lists changes from newest to oldest, each with a date and an editor’s name. If you can’t find the history, try the same steps on a computer, where it is a tab called **View history** at the top of the article.",
      {warn:"Wikipedia is an excellent place to start and a poor place to stop. For anything important, go to the sources it cites."},
      "Many apps now add labels or notes to posts. Some examples you may see:",
      {list:[
        "**Notes written by users.** On some platforms, users can add a short note with context and links under a misleading post. Other users rate the note, and it appears only when people who usually disagree both rate it helpful.",
        "**Fact-check labels.** Some apps cover a post with a warning and a link to a fact-checker’s article.",
        "**AI labels.** Some apps add a tag such as “AI info” or “Made with AI” when they detect, or are told, that content was made with AI. Lesson 6 explains how.",
        "**Context labels.** For example, “This article is more than a year old” before you share an old link."
      ]},
      {key:"A label is a clue, so read it and follow its links. No label means only that nobody has checked or tagged the post. It is not a sign that the post is true."},
      {h:"Old news shared as new"},
      "An old story shared as if it happened today is one of the easiest false contexts to catch. Before you share any news, find the **date** on the article: it is usually near the headline or at the very top or bottom. Ask: is this today’s news, or an old story that is being passed around again?",
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Open your favorite news app or website. Pick three articles. For each one, find and write down its date, and where on the page you found it. The card after the practice questions has tips."
    ]},
    {h:"Common misconceptions", body:[
      "**Check your Your turn 3.** Dates are usually next to the writer’s name, under the headline, or at the bottom of the article. Some sites show “Updated” with a later date: the story was first published earlier. If you couldn’t find a date at all, that is worth noticing too.",
      {list:[
        "**“If a fact-checker hasn’t covered it, it must be true.”** Fact-checkers cover only a small share of claims.",
        "**“Fact-checkers are biased, so I can ignore them.”** Judge each fact-check by its sources. A good one shows you how to repeat the check.",
        "**“Anyone can edit Wikipedia, so it’s useless.”** Used well, it’s one of the fastest ways to find out who is behind a source.",
        "**“No label means the post is fine.”** Most posts are never checked."
      ]}
    ]}
   ],
   try:[
    {id:"t1u6-l2-x6", after:0, type:"mcq", q:"Which of these are promises in the IFCN Code of Principles for fact-checkers? Choose all that apply.", options:[
      {t:"Fairness: the same standards whoever made the claim", ok:true, why:"Signatories promise to use the same standards for every claim, whoever makes it."},
      {t:"Open sources", ok:true, why:"They promise enough detail for readers to check the work themselves."},
      {t:"Open and honest corrections", ok:true, why:"They promise to publish and follow a corrections policy."},
      {t:"Never being wrong", why:"No such promise exists. Mistakes happen; the code requires that they are corrected openly."},
      {t:"Checking every claim made online", why:"Impossible. Fact-checkers choose claims to check and explain how they choose."}
    ]},
    {id:"t1u6-l2-x7", after:1, type:"mcq", q:"Dmitri wants to know who pays for a little-known “think tank”, a group that writes reports to influence public policy. How should he use Wikipedia?", options:[
      {t:"Read it for an overview, then follow its references", ok:true, why:"Check for warning boxes too. That’s Wikipedia used well: a fast starting point whose value is in its cited sources."},
      {t:"Avoid it completely, because anyone can edit it", why:"Fact-checkers use Wikipedia all the time to get their bearings. The skill is using it as a start, not avoiding it."},
      {t:"Quote the Wikipedia article as the final word in his report", why:"For serious work, cite the sources Wikipedia points to, not Wikipedia itself."},
      {t:"Edit the article to add what he believes", why:"Wikipedia needs facts from published sources, not personal beliefs. And editing doesn’t help him find out who pays for the group."}
    ]},
    {id:"t1u6-l7-x1", after:2, type:"mcq", q:"Ana sees two posts about the same claim. One has a note from users with links saying it is misleading. The other has no label at all. What can she conclude about the post with no label?", options:[
      {t:"Nothing yet: it may simply never have been checked", ok:true, why:"Right. Most posts are never checked or labeled. No label means unknown, not true."},
      {t:"It is true, because the platform didn’t label it", why:"Platforms and fact-checkers check only a small share of posts. Missing a label isn’t evidence."},
      {t:"It is false, because the other post was labeled", why:"Each post needs its own check. She can follow the note’s links and see whether they apply to this post too."},
      {t:"It was written by a fact-checker", why:"Nothing suggests that. No label tells you nothing about who wrote it."}
    ]},
    {id:"t1u6-l7-x2", after:2, type:"spot", q:"Kemal is about to share this article in his family chat. Tap the details that should make him check the date before sharing.", ask:"is a reason to check the date", parts:[
      {t:"BREAKING: Storm closes all schools", flag:false, why:"A dramatic headline is worth checking, and “breaking” is a good reason to look for the date. But the word itself doesn’t tell you when the story happened."},
      "\n", {t:"Published March 14, 2019", flag:true, why:"This story is years old. Shared today, it would be false context."},
      " · ", {t:"Updated March 15, 2019", flag:true, why:"The update is also old. “Updated” only means the article was changed, not that the story is new."},
      "\n", {t:"Shared by a friend 5 minutes ago", flag:false, why:"The time of the share says when your friend shared it, not when the story happened."},
      " · ", {t:"Banner: “This article is more than a year old”", flag:true, why:"The app is telling him directly that the story is old. Read the label."}
    ], why:"Old stories shared as new are a common false context. The date of the article matters, not the date of the share."}
   ],
   apply:{intro:"Set up the tools you’ll use whenever a claim needs checking.", tasks:[
     {t:"Bookmark two fact-checkers for your region or language (works on a phone, about 15 minutes)", how:["Search for `fact check` plus your country or language.","For each organization you find, read its About page and how it works, then read laterally about it (Lesson 3).","Search for `IFCN signatories` and check whether it is listed as a verified signatory.","Bookmark two you trust."], write:"The two fact-checkers, and why I trust them…"},
     {t:"Look behind one Wikipedia article (works on a phone, about 10 minutes)", how:["Choose a Wikipedia article on a topic people argue about, for example a food additive or a new technology.","Look for warning boxes at the top and “citation needed” notes.","Open its history (as in Your turn 2) and its **Talk** page. If you can’t find **Talk**, switch to **Desktop** view at the bottom of the page. Note one thing editors disagree about."], write:"The article… Warnings… One disagreement…"}
   ], proof:"One claim checked with a fact-check, two fact-checkers bookmarked, and one Wikipedia article’s history and discussion read."},
   read:[
     {book:"wlsf", where:"Part II “Look for Previous Work”: Chapters 4–6 (“How to Use Previous Work”, “Fact-checking Sites”, “Wikipedia”)"}
   ]
  },
  /* ===================== LESSON 5 · Photos and videos out of context ===================== */
  {id:"t1u6-l3", title:"Photos and videos out of context", minutes:90,
   hook:{q:"A dramatic photo goes viral and turns out to be misleading. What’s the most common reason?", options:["It was made with AI","It was cleverly edited in a photo app","It’s a real photo with a false caption","It’s a drawing made to look like a photo"], answer:2, reveal:"Most often it’s **a real photo with a false caption**: an old flood shared as today’s, or a concert crowd shared as a protest. It needs no editing skills, and the picture really is real. This lesson shows how to trace a picture back to where it came from, on your phone."},
   goals:[
     "Separate what a picture shows from what its caption claims",
     "Search with a picture on a phone, including one you saw in a chat or social app",
     "Find the earliest copy of a picture, and know what search dates do and don’t mean",
     "Check a video by searching one still frame"
   ],
   learn:[
    {h:"Most misleading pictures are real", body:[
      {lead:"When people worry about fake images, they think of clever edits and AI. Much more often, the picture is real. It’s the caption that lies."},
      "**Time for this lesson:** about 15 minutes of reading and about 75 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. The practice time includes installing a free app and uploading pictures to two search tools, which take longer than reading.",
      "A photo of a flooded street from another country, years ago, shared as “our town, right now”. A real crowd from a concert, shared as a protest. A real video of an accident, shared with the wrong cause. This is [[false-context|false context]] (Lesson 1), and it’s common because it’s easy.",
      "Simple tricks like these are sometimes called [[cheapfake|cheapfakes]], to set them apart from fakes made with AI. They include wrong captions, videos slowed down or sped up, and cropping, which means cutting off the edges of a picture so you can’t see what was around it. They work because pictures feel like proof.",
      "So the first questions about any picture are not technical. Ask what a reporter would ask: **What exactly does this show? Who took it? Where? When?** A picture can prove that a scene existed. On its own, it can’t prove *where*, *when* or *why*. Those claims are in the caption.",
      {key:"Separate what the picture shows from what the caption claims. Then check the claims."},
      {h:"Your turn 1 · works on a phone · about 5 minutes"},
      "A photo shows a street with water up to the car doors. Its caption says: “Our city center this morning, after the dam broke upstream. The mayor said nothing!” In your notes, make two lists: what the photo **shows**, and what the caption **claims** that the photo can’t prove. The card after the next question has a model answer."
    ]},
    {h:"Search with a picture", body:[
      "**Check your Your turn 1.** The photo **shows** a flooded street with water up to the car doors. The caption **claims** a place (our city center), a time (this morning), a cause (a dam broke) and something about a person (the mayor said nothing). The photo can’t prove any of those four. Each one needs checking.",
      "A [[reverse-image-search|reverse image search]] works like an ordinary search, but you give it a picture instead of words. It looks for the same or similar pictures across the web and shows you where they appear. If a “breaking news” photo turns up on websites from years ago, you’ve learned something important.",
      {h:"On a phone: get the picture, then search it"},
      {ol:[
        "**If the picture is in a chat or social app**, save it to your phone (touch and hold it, or open its menu, and choose **Save**). If the app won’t let you save it, take a screenshot and crop it to just the picture.",
        "**Android:** open the **Google** app and tap the **Lens** icon (a small camera) in the search bar. Choose the picture from your gallery.",
        "**iPhone:** open the **Google** app (free in the App Store) and tap the **Lens** icon in the search bar. Choose the picture from your photos.",
        "**If the picture is on a web page in Chrome**, you can touch and hold it and choose the option to search it with Google Lens. The wording varies by version.",
        "For a second tool, open **tineye.com** in your browser and upload the picture from your gallery."
      ]},
      "Different tools search different parts of the web, so trying two is worth it. TinEye says it doesn’t keep the pictures you search with. Still, think before you upload private photos to any service.",
      {h:"Your turn 2 · works on a phone · about 10 minutes"},
      "A post shares this picture with the caption “Real fairies, photographed in a garden!” Trace it.",
      {ol:[
        "Open this link: [the picture](https://commons.wikimedia.org/wiki/Special:FilePath/CottingleyFairies1.jpg). It shows the picture alone, with no caption. Save it to your phone: touch and hold the picture and choose the option to save or download the image.",
        "Search it with Google Lens, as in the steps above. On an iPhone, Lens needs the free Google app: install it first (about 2 minutes), or open **tineye.com** in Safari and upload the picture there, with no app needed.",
        "Write down: what is this picture called, when was it taken, and was it real?"
      ]},
      "The answer comes right after the next question."
    ]},
    {h:"Find the earliest copy", body:[
      "**Check your Your turn 2.** Lens should show results about the **Cottingley Fairies**. Two young cousins took the photo in England in **1917**. A famous author helped make the photos famous in the early 1920s. In **1983** the cousins admitted that the fairies were paper cut-outs. It is a real photograph of a fake scene: fabricated content made with a real camera.",
      "Two things help most when you trace a picture:",
      {list:[
        "**Look for the earliest copy** and its original caption. Look for larger or uncropped versions too: the original often shows more.",
        "**No matches doesn’t prove it’s new or real.** The picture may be private, very recent, or heavily cropped. Treat it as unverified."
      ]},
      "TinEye can put its matches in date order: choose **Oldest** in its sort menu. Be careful with these dates. **TinEye’s date is the day its own system first found the picture**, not the day the picture was made or first posted. So the real first appearance can be much earlier.",
      {ex:"A photo of a shark swimming on a flooded highway goes viral during a storm, captioned “Right now, outside the city!”\n\n1. Cheska saves the photo from the chat app and searches it with Google Lens.\n2. She uploads it to tineye.com and sorts by Oldest. The oldest copies TinEye found are from years earlier, shared during a different storm.\n3. Fact-checks from those years explain that the shark was added to a flood photo with editing software.\n4. Verdict: manipulated content, shared again with a false context. She doesn’t share it, and replies with a link to the fact-check.", label:"Worked example: tracing a viral photo (based on a real fake that comes back in many storms)"},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Upload the fairy picture from Your turn 2 to **tineye.com**. Sort the matches by **Oldest**. Write down the date of the oldest match. Then compare it with the year the photo was taken. What does the difference tell you? The answer comes after the practice questions that follow."
    ]},
    {h:"Videos, and checking the scene", body:[
      "**Check your Your turn 3.** The oldest TinEye date will be in this century, about 90 years or more after 1917. That shows what TinEye’s dates mean: when TinEye first found a copy online, not when the picture was made. Use the oldest match as a lead, and then check its caption and source.",
      "**For a video**, pause on a clear frame, take a screenshot, crop it, and search that picture. The first frame, or one with a building, a sign or a landscape, works well.",
      "When a search doesn’t settle it, look at the picture closely, and at the account that posted it.",
      {list:[
        "**Who posted it first?** A person who was there, a news organization, or an account that reposts anything dramatic? Check the account’s other posts and when it was created.",
        "**Where?** Look for signs, shop names, languages, car license plates, landmarks and hills. Compare with a map if you can.",
        "**When?** Weather, seasons, clothing and shadows can contradict a claimed date. The date a post was uploaded is not the date the photo was taken.",
        "**Is there other coverage?** A big real event is usually photographed by many people from different angles. A single dramatic picture with no others is a warning sign."
      ]},
      {warn:"Photo files can carry [[metadata]], hidden details such as the camera model, the date and sometimes the place. But many social media apps remove it when you upload, and it can be edited. Use it as a clue when you have the original file, never as proof."},
      {h:"When you can’t tell"},
      "Sometimes, after checking, you still can’t be sure. That’s a normal, honest result. Fact-checkers often use verdicts like “unverified” or “missing context”.",
      {ol:[
        "**Don’t share it as true.** If you mention it, say clearly that it’s unverified.",
        "**Wait.** In breaking news, early pictures are often wrong. Better coverage usually appears within hours.",
        "**Ask the poster where it came from.** A real witness can usually say when and where they took it.",
        "**Check again later**: search the picture again, or the claim plus `fact check`."
      ]}
    ]}
   ],
   try:[
    {id:"t1u6-l3-x1", after:0, type:"spot", q:"A photo of a flooded street is posted with this caption. The photo does show water up to car doors. Tap the parts of the caption that are claims the photo itself can’t prove.", ask:"is a claim the photo alone can’t prove", parts:[
      {t:"This is our city center,", flag:true, why:"A claim about place. Many flooded streets look alike; the photo doesn’t say where it was taken."},
      " ", {t:"right now,", flag:true, why:"A claim about time. A photo can be years old; nothing in it proves it’s from today."},
      " ", {t:"after last night’s storm.", flag:true, why:"A claim about cause. The water could come from a burst pipe or a different storm."},
      " ", {t:"Water is up to the car doors.", flag:false, why:"This is what the photo shows, so the photo supports it."},
      " ", {t:"Stay safe, everyone!", flag:false, why:"A friendly wish, not a factual claim."}
    ], why:"The picture proves a scene existed. The caption adds where, when and why, and those are what you need to check."},
    {id:"t1u6-l3-x3", after:1, type:"mcq", q:"Tomás searches a photo shared as “today’s wildfire near the coast”. The earliest copy is from six years ago, captioned as a wildfire in another country, on a news agency’s site. What’s the best conclusion?", options:[
      {t:"It’s a real photo shared with a false context", ok:true, why:"The picture is real (a news agency published it), but the time and place in the new caption are wrong. That’s false context."},
      {t:"It’s an AI-generated image", why:"Nothing suggests AI: it appeared on a news agency’s site years ago, before the claimed event."},
      {t:"It’s accurate, because it’s a real wildfire photo", why:"The photo is real, but the claim is about *this* fire, today, here. That part is false."},
      {t:"He can’t conclude anything from a picture search", why:"An earlier copy with a different, believable caption is strong evidence that the new caption is wrong."}
    ]},
    {id:"t1u6-l3-x2", after:2, type:"order", q:"Fatima wants to check a viral photo. She starts by reading the caption carefully. Put her remaining steps in a sensible order.", items:[
      {t:"List the claims in the caption that the photo itself can’t prove", why:"First know exactly which claims need checking."},
      {t:"Search the photo with two tools", why:"Find other copies of the picture across the web."},
      {t:"Look for the earliest copy and read its original caption", why:"The earliest copy usually shows the real time, place and source."},
      {t:"Compare that original caption with independent coverage of the event it describes", why:"Once you know the real time and place, check them against reliable reporting of that event."},
      {t:"Decide: confirmed, false context, manipulated, or unverified", why:"Only now can she reach a verdict, which may be “unverified”."}
    ]},
    {id:"t1u6-l3-x9", after:2, type:"mcq", q:"Hana uploads an old family photo from 1985 to TinEye and sorts by Oldest. The oldest match is dated 2013. What does 2013 tell her?", options:[
      {t:"When TinEye first found a copy online", ok:true, why:"Right. TinEye’s date is when its own system found the picture. The photo is much older than that."},
      {t:"When the photo was taken", why:"She knows it was taken in 1985. TinEye’s date can be decades later than the real date."},
      {t:"When the photo was first posted anywhere online", why:"Not necessarily. It may have been posted earlier on a page TinEye didn’t find until 2013."},
      {t:"That the photo was edited in 2013", why:"The date says nothing about editing. It’s when TinEye found that copy."}
    ]}
   ],
   apply:{intro:"Practice on pictures you meet. Don’t upload private or intimate pictures to any search tool.", tasks:[
     {t:"Set up picture search on all your devices (about 10 minutes)", how:{
       phone:["**Android:** check that the **Google** app opens and that its search bar has the **Lens** icon. Search one photo from your gallery to test it.","**iPhone:** install the free **Google** app if you don’t have it. Tap the **Lens** icon and allow access to your photos when asked (you can choose only selected photos).","Add **tineye.com** to your browser’s bookmarks."],
       win:["In Chrome or Edge, go to **images.google.com** and select the **Search by image** icon (a camera-style icon in the search box). Upload a file or paste an image link. These steps are the same on Windows 10 and Windows 11.","Or, in Chrome, right-click any image on a web page and choose **Search with Google Lens**.","For a second tool, upload to **tineye.com** and sort by **Oldest**."],
       mac:["In any browser, go to **images.google.com**, select the **Search by image** icon and upload a file.","In Chrome, you can right-click an image and choose **Search with Google Lens**.","Try **tineye.com** too, and sort results by **Oldest**."],
       chromeos:["In Chrome, right-click (two-finger tap) an image on a web page and choose **Search with Google Lens**. Results open in a side panel.","For an image file, go to **images.google.com**, select **Search by image** and upload it from your Files app.","Try **tineye.com** as a second tool."]
     }},
     {t:"Trace one viral picture (works on a phone, about 15 minutes)", how:["Find a picture that is being shared widely: news, a meme, a dramatic photo.","Write down what it shows and what its caption claims, as in Your turn 1.","Search it with two tools. Find the earliest copy you can and its original caption.","Decide: confirmed, false context, manipulated or unverified. If you find nothing, “unverified” is the honest answer."], write:"What it shows… What the caption claims… Earliest copy found… My verdict…"}
   ], proof:"You traced the fairy photo, you can search with a picture on your phone, and you checked one viral picture."},
   read:[
     {book:"wlsf", where:"Part III “Go Upstream”: Chapters 12–15 (“Tracking the Source of Viral Photos”, “Using Google Reverse Image Search”, “Filtering by Time and Place to Find the Original”, “Activity: Trace Viral Photos Upstream”)", note:"The screenshots show older versions of Google’s tools; the method is unchanged."}
   ]
  },
  /* ===================== LESSON 6 · AI-made pictures, voices and video ===================== */
  {id:"t1u6-l8", title:"AI-made pictures, voices and video", minutes:70,
   hook:{q:"Which is the strongest sign that a picture was made with AI?", options:["The hands look strange","An online AI detector says “90% AI”","The person who first posted it says they made it with an AI tool","It looks too perfect"], answer:2, reveal:"**The original creator saying so.** Strange hands and “too perfect” looks are weak clues, and detectors make many mistakes. Tracing the picture to where it first appeared is still the strongest check. This lesson explains why, and what the new labels on AI content can and can’t tell you."},
   goals:[
     "Explain why hunting for glitches and using AI detectors are weak tests",
     "Describe deepfakes and voice clones, and check a suspicious call or clip",
     "Explain what Content Credentials and AI watermarks can and can’t tell you",
     "Check your own photos for credentials"
   ],
   learn:[
    {h:"Why your eyes aren’t enough", body:[
      {lead:"AI tools now make pictures, voices and videos that look and sound real. Staring harder isn’t the answer."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "[[generative-ai|Generative AI]] tools create new pictures, video, audio and text from a short description that you type. Early AI pictures had obvious mistakes: extra fingers, messy text, earrings that don’t match, backgrounds that melt. Many guides still teach people to look for these.",
      "The trouble is that the tools keep improving, and those mistakes are much rarer now. A glitch can show that a picture is made or edited. **Finding no glitch proves nothing.** Real photos also have odd details, such as blur, strange reflections, or blocky patches when a picture is saved at low quality.",
      "What about **AI detectors**, websites that guess whether something was made by AI? In 2024 the US National Institute of Standards and Technology (NIST), a government science agency, reviewed the research. It found that detectors can make **many mistakes**, especially with pictures from AI tools they weren’t built for, or pictures that were shrunk or saved again. It also found that detectors for writing have wrongly flagged text by people writing in their second language as AI. A detector score is one weak clue, not a verdict.",
      {table:[
        ["Clue","How much it tells you"],
        ["Visible glitches (hands, text, shadows)","Can suggest AI or editing. Their absence tells you nothing."],
        ["An online AI-detector score","Weak. It can be wrong, and you can’t see how it decided."],
        ["The earliest source and its original caption","Strong. Often the creator says it was made with AI."],
        ["Independent coverage of the same event","Strong evidence of what really happened."],
        ["Content Credentials, when present","Useful information about origin and edits (see below)."]
      ]},
      {key:"Don’t try to out-stare the machine. Use the same moves as for any claim: find the source, find better coverage, trace it to the original."}
    ]},
    {h:"Deepfakes and voice clones", body:[
      "A [[deepfake-video|deepfake]] is video, audio or a picture made or changed with AI to show a real person doing or saying something they didn’t. A [[voice-clone|voice clone]] copies someone’s voice from a short recording. They are used in several ways:",
      {list:[
        "**Scams**: a call that sounds like a relative in trouble, or a video of a famous person “recommending” an investment. (The Codex entry {{social-engineering}} explains how scammers trick people.)",
        "**Harassment**: fake intimate pictures of real people. This is abuse, and it is illegal in a growing number of countries.",
        "**Deception about public events**: fake clips of officials, public figures or news presenters.",
        "**Doubt about real recordings**: once fakes are common, people can wave away real evidence as “probably AI”. Researchers call this the **liar’s dividend**: liars gain because people can no longer trust real recordings."
      ]},
      "The defense is the same as for any scam: **check through a channel you already trust**. The US Federal Trade Commission, which protects consumers, advises people who get a “family emergency” call to question the emergency. Call the person, or another family member, on a number you know is theirs. For a clip of a public figure, check their official accounts and reliable news before believing or sharing it.",
      {tip:"An urgent request for money, codes or secrecy is the warning sign, however real the voice or face seems."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Make a plan for a fake emergency call, before you ever need it. In your notes, write:",
      {ol:[
        "Two people who might be imitated in a call to you, and the number you already have for each one.",
        "One question only the real person could answer, or a **family code word** you agree on together.",
        "What you will say to end a suspicious call politely: for example, “I’ll call you back on your usual number.”"
      ]},
      "The card after the next question has a checklist."
    ]},
    {h:"Content Credentials: a label that travels with the file", body:[
      "**Check your Your turn 1.** A good plan has three parts: a number you **already** had (never one the caller gives you), a question or code word a stranger couldn’t know, and a short sentence that lets you hang up and call back. If you agree on a code word with family, tell them in person, not by message.",
      "Instead of trying to spot fakes afterward, another approach records where content came from when it is made. This record is called [[provenance]].",
      "The **Coalition for Content Provenance and Authenticity (C2PA)**, a group of technology and media companies, publishes an open standard for this. Files made under it carry [[content-credentials|Content Credentials]]. This is a record of what made the file (a camera, an editing app or an AI tool), when it was made, and what edits followed.",
      "The record is protected by a [[digital-signature|digital signature]]. It works like a wax seal on an old letter: if anyone changes the record, the seal breaks, and apps can tell.",
      {fig:'<svg viewBox="0 0 340 336"><defs><marker id="t1u6l3a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="45" y="8" width="250" height="52" rx="10" stroke-width="2"/><text x="170" y="30" text-anchor="middle">1. Camera, app or AI tool</text><text class="s" x="170" y="48" text-anchor="middle">signs a record: what made it, when</text><path class="d-ink" d="M170 60 L170 80" stroke-width="2" marker-end="url(#t1u6l3a)"/><rect class="d-sage" x="45" y="84" width="250" height="52" rx="10" stroke-width="2"/><text x="170" y="106" text-anchor="middle">2. Edited in a supporting app</text><text class="s" x="170" y="124" text-anchor="middle">edits are added to the record</text><path class="d-ink" d="M130 136 L90 166" stroke-width="2" marker-end="url(#t1u6l3a)"/><path class="d-ink" d="M210 136 L250 166" stroke-width="2" marker-end="url(#t1u6l3a)"/><rect class="d-sage" x="8" y="170" width="156" height="68" rx="10" stroke-width="2"/><text x="86" y="191" text-anchor="middle">3a. Shared as</text><text x="86" y="209" text-anchor="middle">the original file</text><text class="s" x="86" y="227" text-anchor="middle">record travels with it</text><rect class="d-rose" x="176" y="170" width="156" height="68" rx="10" stroke-width="2"/><text x="254" y="191" text-anchor="middle">3b. Screenshot</text><text x="254" y="209" text-anchor="middle">or re-uploaded</text><text class="s" x="254" y="227" text-anchor="middle">record often lost</text><path class="d-ink" d="M86 238 L86 262" stroke-width="2" marker-end="url(#t1u6l3a)"/><path class="d-ink" d="M254 238 L254 262" stroke-width="2" marker-end="url(#t1u6l3a)"/><rect class="d-panel" x="8" y="266" width="156" height="64" rx="10" stroke-width="2"/><text x="86" y="288" text-anchor="middle">Viewer can read</text><text class="s" x="86" y="306" text-anchor="middle">origin and edit history</text><text class="s" x="86" y="321" text-anchor="middle">(if their app supports it)</text><rect class="d-panel" x="176" y="266" width="156" height="64" rx="10" stroke-width="2"/><text x="254" y="288" text-anchor="middle">No credentials</text><text class="s" x="254" y="306" text-anchor="middle">means “unknown”,</text><text class="s" x="254" y="321" text-anchor="middle">not “fake”</text></svg>', alt:"A camera, app or AI tool signs a record of what made the file and when. A supporting editing app adds its edits to the record. If the original file is shared, the record travels with it and a viewer’s app can show the origin and edit history. If it is screenshotted or re-uploaded, the record is often lost, and no credentials means unknown, not fake.", cap:"How Content Credentials work, and where they get lost."},
      "Support is growing but still patchy. As of 2026, some phones and cameras add credentials when they take a photo (Google’s Pixel 10 phones, from 2025, are one example). Some AI tools add them to what they make, and some editing apps record edits. Some apps can show them: Google Photos shows a **How this was made** section for supported files, under a photo’s **More** (⋮) menu, then **About**.",
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Check one photo you took yourself. Choose one that isn’t private.",
      {ol:[
        "Open **contentcredentials.org/verify** in your browser. This is the coalition’s free checking page.",
        "Upload the photo from your gallery.",
        "Write down what it says."
      ]},
      "The next card explains the result."
    ]},
    {h:"What credentials and watermarks can’t do", body:[
      "**Check your Your turn 2.** For most phones, the page says it found **no Content Credentials**. That is normal: most cameras and apps don’t add them yet. If your phone does add them, you will see what made the photo and when. Either way, the result tells you about the file, not about whether the scene is real.",
      "Know the limits:",
      {list:[
        "Google’s own help page says Content Credentials **don’t show whether media is real or fake** by themselves. They record origin and edits.",
        "Most pictures online have no credentials. NIST notes that this kind of hidden information can be **stripped** (removed), and many apps remove it on upload. A screenshot usually loses it.",
        "Some AI companies hide an invisible [[ai-watermark|watermark]] in what their tools make. (Google’s is called SynthID.) But NIST notes that watermarks can often be removed, and some can be faked."
      ]},
      {key:"Content Credentials, when present, are useful evidence about where a file came from. Their absence tells you almost nothing. They add to SIFT; they don’t replace it."},
      {h:"Your turn 3 · works on a phone · about 5 minutes"},
      "Open one of your own photos in your phone’s gallery app and find its details. **Google Photos:** open the photo, tap **More** (⋮), then look at the details. **iPhone Photos** or **Samsung Gallery:** open the photo and swipe up, or tap the **i** (ⓘ) button. Write down three details you can see, and whether there is a **How this was made** section. The card after the practice questions explains what’s normal."
    ]},
    {h:"Common misconceptions", body:[
      "**Check your Your turn 3.** Most people see the date and time, the camera or phone model, the file size, and sometimes a place on a map. That is the photo’s [[metadata]]. Most people don’t see a **How this was made** section, because few phones add Content Credentials yet. Remember that the place and date can be removed or changed, so they are clues, not proof.",
      {list:[
        "**“I can always tell AI from real.”** Tools improve every year. Trace the source instead.",
        "**“An AI detector settles it.”** Detectors can be wrong in both directions.",
        "**“No AI mark in the corner means it’s real.”** Some AI video and image tools add a visible mark, but people often crop or blur it out. Its absence proves nothing.",
        "**“No credentials means it’s fake.”** Most real photos have none.",
        "**“If it’s a real voice, it’s really them.”** Voices can be cloned from a few seconds of recording. Call back on a number you know."
      ]},
      {warn:"Never forward intimate or abusive pictures, real or fake, even to “warn” people. Report them to the platform instead, and in many countries to the police."}
    ]}
   ],
   try:[
    {id:"t1u6-l3-x4", after:3, type:"sort", q:"Someone asks: “Is this picture real or AI-generated?” Sort each clue by how much it can tell you.", buckets:["Strong evidence","Weak or no evidence"], items:[
      {t:"Its Content Credentials show it was created with an AI image generator", b:0, why:"A sealed record that names the AI tool is direct evidence about how it was made."},
      {t:"The hands and text look normal", b:1, why:"Modern tools often get these right. The absence of glitches proves nothing."},
      {t:"An online detector says “82% likely human”", b:1, why:"Detectors can make many mistakes, especially on newer tools or pictures saved again."},
      {t:"The earliest copy is on an artist’s account, captioned “made with an AI image tool”", b:0, why:"Tracing it to the original creator, who says how it was made, is strong evidence."},
      {t:"The picture has no Content Credentials", b:1, why:"Most pictures have none, and screenshots and many uploads remove them. Absence means unknown."},
      {t:"Several news organizations published photos of the same scene from different angles", b:0, why:"Coverage from several independent sources is strong evidence that the scene really happened."}
    ]},
    {id:"t1u6-l3-x6", after:1, type:"mcq", q:"Priya gets a voice message that sounds exactly like her manager, asking her to buy gift cards urgently for a client and keep it quiet. What should she do?", options:[
      {t:"Contact her manager through a channel she already uses", ok:true, why:"For example, their known number or in person, before doing anything. Voices can be cloned from short recordings. Urgency, secrecy and gift cards are classic scam signs."},
      {t:"Buy the gift cards, because the voice is definitely her manager’s", why:"A convincing voice proves nothing today. The request itself is the warning sign."},
      {t:"Reply to the voice message asking if it’s really them", why:"If a scammer controls the account or number, they’ll just say yes."},
      {t:"Run the audio through an online deepfake detector and act on the result", why:"Detectors are unreliable. Even a “real” result shouldn’t replace a call to a known number."}
    ]},
    {id:"t1u6-l3-x7", after:3, type:"mcq", q:"Which statement about Content Credentials (C2PA) is accurate?", options:[
      {t:"When present, they record origin; their absence proves little", ok:true, why:"When present, they give a sealed record of a file’s origin and edits. Their absence is normal: a file without them isn’t necessarily fake."},
      {t:"Every photo taken on a modern phone carries them", why:"Only some devices and apps add them, and many apps remove them on upload."},
      {t:"They prove whether a picture is true or false", why:"Even Google’s help page says they don’t, by themselves, show whether media is real or fake. They record origin and edits."},
      {t:"They can’t be removed from a file", why:"This hidden information can be removed altogether; a screenshot often loses it."}
    ]},
    {id:"t1u6-l3-x5", after:3, type:"match", q:"Match each task to the best tool or move.", pairs:[
      ["Finding the oldest copy TinEye knows of","TinEye, sorted by Oldest","TinEye can sort matches so the oldest copy it found comes first."],
      ["Checking a video clip’s origin","Screenshot a clear frame and search it","Picture search works on still frames taken from a video."],
      ["Seeing whether a supported photo records AI edits","Content Credentials, such as Google Photos’ “How this was made”","Credentials, when present, list the origin and edits."],
      ["Checking a voice message from a relative asking for money","Call them back on a number you already have","Voices can be cloned. A known number is a channel the scammer doesn’t control."]
    ]},
    {id:"t1u6-l3-x8", after:4, type:"explain", q:"A friend says she can always spot AI pictures by looking for extra fingers or messy text. Explain why that isn’t reliable, and what works better.", hint:"What happens as the tools improve? What does finding no glitch prove?", model:"Early AI pictures often had obvious mistakes, but the tools keep improving, and those glitches are now much rarer. A glitch can suggest a picture was made or edited, but finding no glitch proves nothing, and real photos have odd details too. Online AI detectors aren’t a fix either: a 2024 NIST review found they can make many mistakes. It works better to treat the picture like any other claim: search with it to find the earliest source and its original caption, look for independent coverage, and trace it to the original.", points:["Says AI tools improve, so glitches are becoming rarer", "Says finding no glitch proves nothing", "Says AI detectors are unreliable", "Suggests finding the source, other coverage or the original instead"]}
   ],
   apply:{intro:"Protect yourself and your family, and practice on real content.", tasks:[
     {t:"Agree on a family plan (works on a phone, about 15 minutes)", how:["Share your Your turn 1 plan with one or two family members, in person or on a call.","Agree that nobody will send money or codes after a surprise call or message until they have called back on a known number.","If you agree on a code word, choose something that isn’t on social media (not a pet’s name you’ve posted)."], write:"Who I talked to… What we agreed…"},
     {t:"Trace one AI-looking picture (works on a phone, about 15 minutes)", how:["Find a picture online that people say is AI-made, or that you suspect is.","Search it with Lens or TinEye (Lesson 5) and look for the earliest copy.","Look for an AI label on the post, a caption by the creator, or Content Credentials.","Decide: made with AI (with your evidence), real, or unverified."], write:"The picture… What I found… My verdict…"}
   ], proof:"A family plan for fake emergency calls, your own photo checked for Content Credentials, and one AI-looking picture traced."},
   read:[
     {book:"wlsf", where:"Part III “Go Upstream”: Chapter 12 “Tracking the Source of Viral Photos”", note:"Written before AI pictures were common. The method, finding where a picture first appeared, is still the strongest check."}
   ]
  },
  /* ===================== LESSON 7 · Searching well ===================== */
  {id:"t1u6-l4", title:"Searching well", minutes:70,
   hook:{q:"You search `why is coffee bad for you`. What kind of pages are you likely to get more of?", options:["Pages giving a balanced summary of the evidence","Pages that share the view in your question","Only scientific studies","Mostly coffee recipes"], answer:1, reveal:"You tend to get **more pages that share the view in your question**. A search engine matches your words to pages; it doesn’t judge what’s true. A neutral search such as `coffee health effects evidence review` finds more pages that weigh the evidence. This lesson shows how to choose your words, and five small search tools that save time."},
   goals:[
     "Choose search words that match the answer you want, and phrase them neutrally",
     "Use quotation marks, the minus sign, `site:` and `filetype:` in today’s main search engines",
     "Search in a second language to find different sources"
   ],
   learn:[
    {h:"Search is a skill", body:[
      {lead:"A search engine doesn’t answer your question. It matches your words to pages. Better words, better pages."},
      "**Time for this lesson:** about 15 minutes of reading and about 55 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. The search words are short, but typing symbols on a phone takes longer than you expect.",
      "Search engines put results in order using many signals: how well a page matches your words, how many other sites link to it, how recent it is, your language and location, and more. None of these is “how true is it?”. Paid ads can appear at the top. Many engines now also show an AI-written summary above the results. Lesson 10 covers how to treat those.",
      "Three habits make the biggest difference:",
      {list:[
        "**Use the words your answer would contain.** Searching `my phone battery dies fast` finds forum chats. Searching `battery health settings` plus your phone model finds the maker’s help pages.",
        "**Be specific.** Add names, places, dates, and the kind of source you want (`report`, `guidance`, `study`, `statistics`).",
        "**Phrase it neutrally.** A loaded search like `why is coffee bad for you` finds more pages that agree with the question. `coffee health effects evidence review` finds more pages that weigh the evidence. This keeps your own confirmation bias (Lesson 2) out of the search."
      ]},
      {tip:"If a search gives poor results, change the words, not just their order. Borrow words from the best result so far."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Do two searches and compare them. First search `why is coffee bad for you`. Scroll past any AI summary at the top, and write down the names of the first three websites (not ads). Then search `coffee health effects evidence review` and do the same. Which list has more health services, universities or medical journals? The card after the next question explains what most people find."
    ]},
    {h:"Search operators", body:[
      "**Check your Your turn 1.** Results change by country and by day, so your lists will differ from other people’s. Most people find that the neutral search shows **more health services, universities and research reviews**, and the loaded one shows **more pages that list worries**. The words you choose steer what you find.",
      "A [[search-operator|search operator]] is a symbol or word that gives the search engine a precise instruction. A few work in all the main engines.",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">One search, five parts</text><rect class="d-gold" x="8" y="34" width="156" height="40" rx="6" stroke-width="2"/><text x="86" y="59" text-anchor="middle" font-family="monospace">"food storage"</text><text class="s" x="174" y="51">exact phrase, in</text><text class="s" x="174" y="66">this order</text><rect class="d-panel" x="8" y="86" width="156" height="40" rx="6" stroke-width="2"/><text x="86" y="111" text-anchor="middle" font-family="monospace">guidance</text><text class="s" x="174" y="103">an ordinary keyword</text><text class="s" x="174" y="118">(the kind of page)</text><rect class="d-lup" x="8" y="138" width="156" height="40" rx="6" stroke-width="2"/><text x="86" y="163" text-anchor="middle" font-family="monospace">site:who.int</text><text class="s" x="174" y="155">only pages on this</text><text class="s" x="174" y="170">website or domain</text><rect class="d-sage" x="8" y="190" width="156" height="40" rx="6" stroke-width="2"/><text x="86" y="215" text-anchor="middle" font-family="monospace">filetype:pdf</text><text class="s" x="174" y="207">only files of this</text><text class="s" x="174" y="222">type (here, PDFs)</text><rect class="d-rose" x="8" y="242" width="156" height="40" rx="6" stroke-width="2"/><text x="86" y="267" text-anchor="middle" font-family="monospace">-recipe</text><text class="s" x="174" y="259">leave out pages</text><text class="s" x="174" y="274">with this word</text></svg>', alt:"The search \"food storage\" guidance site:who.int filetype:pdf -recipe is split into five parts. The first is an exact phrase in quotes. The second is an ordinary keyword. Third, site: limits the search to one website. Fourth, filetype: limits it to PDFs. Fifth, a minus sign leaves out pages containing a word.", cap:"Each part narrows the results. Type them together on one line, with spaces between parts and no space after a colon."},
      {table:[
        ["Operator","Example","What it does"],
        ["Quotation marks","`\"spaghetti harvest\"`","Only pages with that exact phrase. Good for checking quotes."],
        ["Minus sign","`jaguar speed -car`","Leaves out pages with the word after the minus."],
        ["`site:`","`site:who.int malaria`","Only results from that website. `site:gov.uk` limits to every site ending in `gov.uk`."],
        ["`filetype:`","`climate statistics filetype:pdf`","Only that kind of file, such as `pdf`. Good for reports."],
        ["`before:` / `after:` (Google)","`flood photo before:2020`","Results by the date pages were last updated (not always when first published)."]
      ]},
      "A **domain** is the main part of a website’s address, such as `who.int` (the World Health Organization). The ending, such as `.int`, `.gov` or `.org`, is the domain ending.",
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Type exactly this into your search engine: `site:who.int malaria`. There is no space after the colon. On a phone keyboard, the colon is on the symbol page (tap **123** or **?123**). Look at the address under each of the first five results and write down how it starts. The card after the next question has the answer."
    ]},
    {h:"Which engines support what", body:[
      "**Check your Your turn 2.** Every result’s address should include **who.int**: all the pages come from the World Health Organization’s website. If you see other websites, check for a space after the colon, or a different character in place of the colon.",
      "From each engine’s own help pages (checked 2026):",
      {list:[
        "**Google** lists quotation marks, the minus sign, `site:`, `filetype:`, `before:` and `after:`. Don’t put a space after the colon: `site:who.int`, not `site: who.int`.",
        "**Bing** lists quotation marks, `NOT` or the minus sign, `site:` and `filetype:`, plus `OR` and `+`. Write `NOT` and `OR` in capital letters.",
        "**DuckDuckGo** lists quotation marks, the minus sign, `site:` and `filetype:`. It warns that it doesn’t always follow them strictly, and if nothing matches, it shows related results instead."
      ]},
      {warn:"Older guides, including some textbooks, list `+` and `~` as Google operators. Google’s current help page no longer lists them, so don’t rely on them there. Operators change; when one seems to be ignored, check the engine’s help page."},
      {h:"Your turn 3 · works on a phone · about 8 minutes"},
      "Combine two operators. Type: `malaria report site:who.int filetype:pdf`. Look at the first three results. Write down two things you notice about each one: the website, and the kind of file. Then add `-children` to the end and search again. What changed? The answers come right after the next question."
    ]},
    {h:"Search in more than one language", body:[
      "**Check your Your turn 3.** Each result should be on **who.int** and marked **PDF**, because `site:` and `filetype:` both apply. Adding `-children` leaves out pages that contain the word “children”, so some results disappear and others take their place. If a result still mentions children, the engine may not have applied the minus strictly.",
      "Different languages lead to different sources. A search in English finds mostly English-language news, fact-checkers and agencies. A search in your own language finds local reporting, local fact-checkers and your own government’s pages. For a claim about your country, search in your language first. For a claim about another country, try that country’s language too, with an online translator if you need one.",
      {list:[
        "**Search the claim’s key words in both languages.** Compare who is reporting it.",
        "**Add `fact check` in each language**, for example the word your local fact-checkers use.",
        "**Use `site:`** with your government’s domain ending, such as `site:gov.uk` or `site:go.jp`, to find official pages."
      ]},
      {h:"Common misconceptions"},
      {list:[
        "**“The first result is the answer.”** It may be an ad, or simply the page that matched your words best.",
        "**“Search operators are for programmers.”** Quotation marks and `site:` take seconds and can save minutes.",
        "**“More words give better results.”** Better words give better results. Add the words an answer would contain."
      ]},
      {key:"Neutral words, the words an answer would contain, and one or two operators: together they find better sources much faster."}
    ]}
   ],
   try:[
    {id:"t1u6-l4-x9", after:0, type:"mcq", q:"Fatima wants to know whether a new sweetener is safe. Which search is most likely to show her pages that weigh the evidence?", options:[
      {t:"`sweetener safety evidence review`", ok:true, why:"Neutral words, plus the words an answer would contain (“evidence”, “review”), lead to pages that weigh the evidence."},
      {t:"`why is this sweetener dangerous`", why:"A loaded question finds more pages that agree it is dangerous."},
      {t:"`sweetener is totally safe proof`", why:"Loaded the other way. It finds more pages that agree it is safe."},
      {t:"`sweetener`", why:"Too general. She will mostly get shops and recipes."}
    ]},
    {id:"t1u6-l4-x2", after:1, type:"match", q:"Match each goal to the search that does it.", pairs:[
      ["Find pages with this exact quote","`\"the only constant is change\"`","Quotation marks require the exact phrase, which is ideal for checking quotes."],
      ["Find jaguar (the animal) pages, not the car","`jaguar habitat -car`","The minus sign leaves out pages that mention the car."],
      ["Find only pages on the World Health Organization’s website","`site:who.int sleep`","`site:` limits results to one website."],
      ["Find reports saved as PDFs","`library usage report filetype:pdf`","`filetype:` limits results to one kind of file."]
    ]},
    {id:"t1u6-l4-x1", after:2, type:"spot", q:"Ana types this into Google. Tap the parts that won’t work as intended there.", ask:"won’t work as intended in Google", mono:true, parts:[
      {t:"\"school lunch\"", flag:false, why:"Quotation marks for an exact phrase work in Google, Bing and DuckDuckGo."},
      " ", {t:"nutrition", flag:false, why:"An ordinary keyword. Fine."},
      " ", {t:"site: example.org", flag:true, why:"There’s a space after the colon. Google’s help says operators need no space: `site:example.org`."},
      " ", {t:"+guidelines", flag:true, why:"Google’s current help page doesn’t list `+` as an operator. (Bing still does.) Leave the plain word, or use quotation marks."},
      " ", {t:"filetype:pdf", flag:false, why:"Written correctly; limits results to PDF files."},
      " ", {t:"-recipes", flag:false, why:"Correct: the minus sign leaves out pages with “recipes”."}
    ], why:"A working version: `\"school lunch\" nutrition site:example.org guidelines filetype:pdf -recipes`"}
   ],
   apply:{intro:"Use your own search engine and something you are curious about.", tasks:[
     {t:"Rewrite one search three ways (works on a phone, about 15 minutes)", how:["Pick a question you care about: a health worry, a household task, a news topic.","Search it as you normally would and note the top three results.","Rewrite it: use the words an answer would contain, phrase it neutrally, and add one operator (`site:`, `filetype:pdf` or quotation marks).","Compare the top three results. Which search found better sources?"], write:"My question… Original search and results… Improved search and results…"},
     {t:"Search one claim in two languages (works on a phone, about 10 minutes)", how:["Choose a news claim about your country or region.","Search its key words in English, then in another language you read (or with a translator).","Note one source that appeared in only one of the two searches."], write:"The claim… A source found only in one language…"}
   ], proof:"Three searches compared, operators used with the results you expected, and one claim searched in two languages."},
   read:[
     {book:"wss", where:"Chapter 1, Section 1.3 “The Internet, Cloud Computing, and the Internet of Things”: “Using the Internet” and “Conducting Effective Searches”", note:"Its operator list includes `+` and `~`, which Google no longer lists; the rest of the advice holds."}
   ]
  },
  /* ===================== LESSON 8 · Judging sources and evidence ===================== */
  {id:"t1u6-l9", title:"Judging sources and evidence", minutes:75,
   hook:{q:"A news story says “a new study proves chocolate improves memory”. Where should you look to check it?", options:["Other news stories about the same study","The study itself","The comments under the story","A chatbot’s summary"], answer:1, reveal:"**The study itself.** News stories describe studies, and details often get lost on the way: the study may have been in mice, or tiny, or not yet checked by other experts. This lesson shows how to find the original, judge who is speaking, and tell news from opinion and advertising."},
   goals:[
     "Tell primary, secondary and tertiary sources apart, and know when you need each",
     "Judge a source by its expertise and evidence",
     "Explain what peer review does and doesn’t guarantee, and recognize a preprint",
     "Tell news, analysis, opinion and sponsored content apart"
   ],
   learn:[
    {h:"Primary, secondary and tertiary sources", body:[
      {lead:"Sources are at different distances from the original event, data or idea. Knowing the distance tells you how to use each one."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      {table:[
        ["Kind","What it is","Examples"],
        ["[[primary-source|Primary]]","Made at the time, or the original evidence itself","A study’s paper and data. A law’s text. An official statistics release. A speech recording. A witness’s photo."],
        ["[[secondary-source|Secondary]]","Describes or explains primary sources","A news report about a study, a review of many studies, a history book, a documentary"],
        ["Tertiary","Summarizes many secondary sources","Encyclopedias (including Wikipedia), textbooks, fact sheets, guides"]
      ]},
      {fig:'<svg viewBox="0 0 340 250"><defs><marker id="t1u6l9a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-sage" x="40" y="8" width="260" height="56" rx="10" stroke-width="2"/><text x="170" y="31" text-anchor="middle">Primary: the study itself</text><text class="s" x="170" y="51" text-anchor="middle">check the key claim here</text><path class="d-ink" d="M170 64 L170 88" stroke-width="2" marker-end="url(#t1u6l9a)"/><rect class="d-gold" x="40" y="92" width="260" height="56" rx="10" stroke-width="2"/><text x="170" y="115" text-anchor="middle">Secondary: a news report</text><text class="s" x="170" y="135" text-anchor="middle">explains what it means</text><path class="d-ink" d="M170 148 L170 172" stroke-width="2" marker-end="url(#t1u6l9a)"/><rect class="d-lup" x="40" y="176" width="260" height="56" rx="10" stroke-width="2"/><text x="170" y="199" text-anchor="middle">Tertiary: an encyclopedia</text><text class="s" x="170" y="219" text-anchor="middle">get your bearings here</text></svg>', alt:"Three boxes, one above the other. Primary: the study itself, where you check the key claim. An arrow down to Secondary: a news report, which explains what it means. An arrow down to Tertiary: an encyclopedia, where you get your bearings.", cap:"Each step away from the original loses some detail. Start at the bottom to understand; go to the top to check."},
      "None of these is always “best”. Each has a job. **Tertiary** sources help you get your bearings: the basic facts and the main names. **Good secondary** sources explain what primary sources mean. A careful review of many studies is often more reliable than any single study. **Primary** sources let you check that a claim matches the original.",
      {key:"Use tertiary and secondary sources to understand. Go to the primary source to check the key claim. That’s SIFT’s “Trace to the original” in practice."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Lesson 2 described a 2018 MIT study of true and false stories. Find the primary source. Search for its title in quotation marks: `\"The spread of true and false news online\"`. Write down: which journal published it, in which month and year, and the names of the three authors. The answer comes right after the next question."
    ]},
    {h:"Judging expertise and evidence", body:[
      "**Check your Your turn 1.** The study was published in the journal ***Science*** in **March 2018**, by **Soroush Vosoughi, Deb Roy and Sinan Aral**. News stories and this course are secondary sources about it. The paper is the primary source. You may need to pay to read the full paper, but its summary (called the abstract) is usually free.",
      "Once you know who is behind a source, ask two more questions.",
      {h:"Do they have the right expertise?"},
      "**Expertise** is deep knowledge from training and work in one field, and it is specific. A famous surgeon is an expert on surgery, not on money or climate. Watch for “expert” labels that don’t match the topic.",
      {list:[
        "Does their training or work match **this** topic?",
        "Do other experts in the field treat them as an authority? (Lateral reading again.)",
        "Are they speaking for themselves, or for an organization that wants a certain answer?"
      ]},
      {h:"What’s the evidence?"},
      {list:[
        "**Is evidence offered at all?** “Experts say”, with no names or links, isn’t evidence.",
        "**What kind?** A personal story, one small study, a large review of many studies, official data. Personal stories can be true and still not show what usually happens.",
        "**Does it match the claim?** A study in mice or in a lab dish doesn’t show the same effect in people.",
        "**Who paid?** Funding doesn’t make research wrong, but you should know it.",
        "**What do most experts conclude?** When most experts in a field agree, this is called a **consensus**. On settled questions, it is more reliable than one person who disagrees, though it can change with new evidence."
      ]}
    ]},
    {h:"Peer review in plain words", body:[
      "[[peer-review|Peer review]] is how most science journals decide what to publish:",
      {ol:[
        "Researchers write up their study and send it to a journal.",
        "The editor sends it to other experts in the same field (the “peers”), often without names.",
        "The reviewers check the methods, the reasoning and the evidence. They recommend publishing, changing or rejecting it.",
        "The process often takes many months."
      ]},
      "Peer review is a quality check, not a truth stamp. Reviewed work can still be wrong, and other researchers keep testing it. Results become reliable when other teams repeat them.",
      {list:[
        "A [[preprint]] is a paper posted publicly **before** peer review. Preprints let research spread quickly, but nobody has checked them yet. News stories sometimes report them as if they had been checked.",
        "Now and then a journal **withdraws** a paper after serious errors are found. It should no longer be trusted, but it may still be shared.",
        "Some so-called journals charge researchers to publish and do little real review. Read laterally about any journal you don’t know."
      ]},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Open **medrxiv.org**, a well-known site for medical preprints. Tap any recent paper. Near the top of the paper’s page, find the notice about peer review. Write down what it says in your own words. The card after the practice questions has the answer."
    ]},
    {h:"News, opinion, analysis and sponsored content", body:[
      "**Check your Your turn 2.** The notice says that the paper is a **preprint** that **has not been peer-reviewed**, and that it should not be used to guide medical care yet. That is exactly why a news story about a preprint needs care.",
      "News sites mix several kinds of content on one page. Mixing them up is one of the easiest ways to be misled.",
      {table:[
        ["Type","Purpose","Typical labels"],
        ["News report","Tells you what happened, with sources, as neutrally as possible","News, the reporter’s name (“by…”)"],
        ["Analysis","Explains why it happened or what it means","Analysis, explainer, “what we know”"],
        ["[[opinion-piece|Opinion]]","Argues for a view","Opinion, comment, editorial, column, letters"],
        ["[[sponsored-content|Sponsored content]]","Paid for by an advertiser, made to look like an article","Sponsored, paid post, partner content, “in association with”"]
      ]},
      "Opinion pieces are useful: they show you arguments. But a strong opinion column is not evidence that something happened. An **editorial** is the publication’s own opinion. Sponsored content is advertising: it can be accurate, but its purpose is to sell. A **press release** is an organization’s own announcement, and busy news sites sometimes copy one almost word for word.",
      {list:[
        "Look for the label, often small, near the headline or the writer’s name.",
        "Check the section name in the address or menu (`/opinion/`, `/sponsored/`).",
        "Ask what the piece wants you to do: understand, agree, or buy?"
      ]},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Open the home page of a news site you use. Label the first ten items as **news**, **analysis**, **opinion** or **sponsored**. Write down where you found each label. The card after the next question says what most people find."
    ]},
    {h:"Common misconceptions", body:[
      "**Check your Your turn 3.** Most people find mostly news, one or two opinion pieces, and at least one sponsored item, often near the bottom or among “recommended” links. Sponsored labels are often the smallest text on the page. If you found an item with no label at all, that is worth noticing too.",
      {list:[
        "**“If it’s published in a journal, it’s proven.”** Peer review checks quality; later research can still overturn it. And some “journals” barely review at all.",
        "**“Primary sources are always better.”** They’re needed for checking, but a single primary source can mislead without context. Good reviews often give the fuller picture.",
        "**“An expert is an expert on everything.”** Expertise belongs to one field.",
        "**“Opinion pieces are biased, so they’re useless.”** They’re useful for arguments; just don’t treat them as reporting."
      ]}
    ]}
   ],
   try:[
    {id:"t1u6-l4-x3", after:0, type:"sort", q:"Sort these sources for a question about a new study on sleep and memory.", buckets:["Primary source","Secondary source","Tertiary source"], items:[
      {t:"The researchers’ published paper with their data", b:0, why:"The original evidence itself."},
      {t:"A newspaper article reporting the study’s findings", b:1, why:"It describes and explains the primary source."},
      {t:"An encyclopedia entry on sleep", b:2, why:"Summarizes many sources so you can get your bearings."},
      {t:"A review article comparing 40 sleep studies", b:1, why:"It explains many primary studies; a strong secondary source."},
      {t:"A recording of the lead researcher’s conference talk", b:0, why:"An original record from the researcher at the time."},
      {t:"An introductory psychology textbook chapter on memory", b:2, why:"Textbooks summarize established knowledge from many sources."}
    ]},
    {id:"t1u6-l4-x5", after:1, type:"mcq", q:"A video shows a famous heart surgeon confidently explaining how a country’s money will lose its value next year. How should Sione weigh it?", options:[
      {t:"As a view from outside their field; check what economists say", ok:true, why:"Expertise belongs to one field. The surgeon’s medical knowledge doesn’t carry over to predicting the economy, so look for what economists and reliable financial reporting say."},
      {t:"As highly reliable, because heart surgeons are very highly educated", why:"Education in one field isn’t expertise in another."},
      {t:"As false, because surgeons are never right about money", why:"It may or may not be right. The point is that the surgeon’s authority doesn’t support it. Check relevant experts."},
      {t:"As reliable if the video has millions of views", why:"Popularity measures attention, not accuracy."}
    ]},
    {id:"t1u6-l4-x6", after:2, type:"mcq", q:"What does it mean when a study has been peer-reviewed?", options:[
      {t:"Other experts checked its methods and reasoning before publication; it can still turn out to be wrong", ok:true, why:"Peer review is a quality check. Later research can confirm, refine or overturn results."},
      {t:"Its conclusions are proven true", why:"Peer-reviewed work isn’t necessarily correct or final. It has passed a quality check."},
      {t:"The researchers’ friends read it", why:"Reviewers are experts chosen by the journal’s editor, often without names. They are not the authors’ friends."},
      {t:"It was posted online for anyone to comment on", why:"That describes a preprint or public comments, not formal peer review."}
    ]},
    {id:"t1u6-l4-x7", after:2, type:"mcq", q:"Oluwaseun sees a headline: “New study proves walking backwards doubles brain power.” The link goes to a preprint posted last week. What’s the most accurate way to describe it?", options:[
      {t:"An early result not yet peer-reviewed", ok:true, why:"Wait for review and for other studies before treating it as settled. A preprint hasn’t been checked by reviewers yet, and “proves” overstates even a reviewed single study."},
      {t:"Settled science, because it’s a study", why:"Being a study isn’t enough. This one hasn’t even been peer-reviewed."},
      {t:"Definitely false, because preprints are fake", why:"Preprints are a normal way to share early research. They just haven’t been reviewed yet."},
      {t:"Reliable, because it’s new", why:"Newness doesn’t make a finding reliable. Other teams repeating it does."}
    ]},
    {id:"t1u6-l4-x4", after:3, type:"sort", q:"Sort these pieces from a news website.", buckets:["News report","Opinion","Sponsored content"], items:[
      {t:"“Bridge closed after inspection finds cracks”, with quotes from engineers and the council", b:0, why:"Reports what happened, with named sources."},
      {t:"“Our city deserves better bridges” in the Comment section", b:1, why:"Argues a view; labeled as comment."},
      {t:"“5 reasons smart homeowners choose Northwind windows”, labeled “Partner content”", b:2, why:"Paid content from an advertiser, made to look like an article."},
      {t:"An editorial stating the newspaper’s position on a new law", b:1, why:"Editorials are the publication’s own opinion."},
      {t:"“In association with a travel company: The hidden beaches you must see”", b:2, why:"“In association with” signals paid or sponsored content."},
      {t:"“Rainfall in March was the highest since records began, weather service says”", b:0, why:"Reports a fact with its source."}
    ]},
    {id:"t1u6-l4-x8", after:4, type:"explain", q:"A post says “A new study proves chocolate improves memory!” and links to a news article. Explain why you should go to the study itself, and what you might find there.", hint:"Which is the primary source here? What could a news report or post leave out?", model:"The news article is a secondary source: it describes the study. The study itself is the primary source, and only it lets you check that the claim matches the original. You might find that the study was done in mice rather than people, or was small. You might find that chocolate was only “linked to” better memory rather than causing it, or that the study was a preprint that hadn’t been peer-reviewed yet. Secondary and tertiary sources are good for understanding a topic. But to check the key claim, you trace it to the original.", points:["Identifies the study as the primary source and the article as secondary", "Says the primary source lets you check that the claim matches the original", "Gives an example of something the post might leave out (mice, small study, only linked, not peer-reviewed)", "Says secondary or tertiary sources are for understanding, not for checking the key claim"]}
   ],
   apply:{intro:"Go to the original, and notice what kind of content you are reading.", tasks:[
     {t:"Find the primary source behind a news story (works on a phone, about 15 minutes)", how:["Find a news article that mentions a study, report, statistic or speech.","Use the article’s links, or search the title or a key phrase in quotation marks, to find the original.","Compare: does the original say what the article says? Is anything left out, such as “in mice” or “preprint”?"], write:"The article… The primary source… Does it match?"},
     {t:"Check one expert (works on a phone, about 10 minutes)", how:["Find a video or post where someone is called an expert.","Read laterally about them (Lesson 3): what is their field?","Write whether their field matches the topic they are talking about."], write:"The person… Their field… The topic… Match?"}
   ], proof:"The MIT study traced to its journal, a preprint notice found, ten news items labeled, and one news claim traced to its primary source."},
   read:[
     {book:"wlsf", where:"Part III, Chapter 8 “Identifying Sponsored Content”; Part IV, Chapters 20 “Stupid Journal Tricks”, 23 “How to Think about Research”, 24 “Finding High Quality Secondary Sources”, 25 “Choosing Your Experts First” and 26 “Evaluating News Sources”"}
   ]
  },
  /* ===================== LESSON 9 · Numbers and charts that mislead ===================== */
  {id:"t1u6-l5", title:"Numbers and charts that mislead", minutes:105,
   hook:{q:"An interest rate goes from 4% to 5%. One headline says “up 1 point”. Another says “up 25%”. Which is right?", options:["Only “up 1 point”","Only “up 25%”","Both are right","Neither is right"], answer:2, reveal:"**Both are right.** They measure the change in two different ways. One sounds small and the other sounds dramatic. This lesson shows how true numbers can give a false picture, and you’ll check the math yourself with three lines of code."},
   goals:[
     "Ask “compared with what?” and spot cherry-picked numbers",
     "Tell percentage points from percent change, and relative from absolute risk, and calculate each",
     "Read a chart’s axes and spot a bar chart that doesn’t start at zero",
     "Tell a correlation from a cause"
   ],
   learn:[
    {h:"Someone chose the number", body:[
      {lead:"A number in a headline feels like hard fact. But someone chose which number to show, over which period, compared with what."},
      "**Time for this lesson:** about 15 minutes of reading and about 90 minutes of practice: three Your turn tasks in the **Python Lab**, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**. Typing code on a phone is slow at first, and moving between this lesson and the Lab adds time. The times allow for that.",
      "Most misleading statistics aren’t invented. They’re real numbers shown in a way that gives a false picture. You don’t need advanced math to catch most of them. You need a few questions:",
      {list:[
        "**Compared with what?** “Sales up 50%” means little until you know the starting number.",
        "**Out of how many?** “300 people affected” is very different in a village and in a country.",
        "**Over what period, starting when?** Choosing a start date can make almost any trend look up or down.",
        "**Who counted, and how?** A survey of a website’s own visitors isn’t a survey of the public."
      ]},
      "[[cherry-picking|Cherry-picking]] means choosing only the data that supports a point and leaving out the rest, like a fruit seller who shows you only the best cherries. A common form is choosing the starting point. The starting point of a comparison is called the **baseline**.",
      {ex:"A post says: “Rail passenger numbers SOARED 40% this year!”\n\nCompared with what? Last year, when lines were closed for months of repairs.\nOver a longer period? Numbers this year are about the same as three years ago.\nVerdict: a true number, a misleading picture. An honest headline: “Passenger numbers recover after last year’s closures”.", label:"Worked example: a true number, a false picture (invented figures)"},
      {list:["**One study:** quoting the one study that found a big effect, and ignoring twenty that found none.","**One place:** reporting one small area where crime doubled, while crime in the whole city fell.","**One measure:** a company reports its best figure (sales) and leaves out a worse one (profit)."]}
    ]},
    {h:"Percentage points and percent change", body:[
      "When a percentage changes, there are two ways to describe the change, and they give very different numbers.",
      {list:[
        "A [[percentage-point|percentage point]] change is the simple difference between two percentages. An interest rate going from 4% to 5% rises by 5 − 4 = **1 percentage point**.",
        "A [[percent-change|percent change]] compares the change with the starting value. From 4% to 5%, the change is 1, and 1 ÷ 4 = 0.25, which is **25%**. In one line: (new − old) ÷ old × 100."
      ]},
      "Both are correct, but “rates up 25%” sounds dramatic and “rates up 1 point” sounds small. Good reporting says which one it means.",
      {h:"How to use the Python Lab"},
      "The **Python Lab** runs real Python code inside this app, even on a phone. Python is a programming language, and you will use it here as a calculator that shows its working. Every **Try in Python Lab** link opens a practice challenge page in the Lab, called **Say hello**. Ignore the task written there and the orange **Check** button. Use the page as a **scratch page**, a place to try any code:",
      {ol:[
        "Tap **Try in Python Lab**. Delete what is in the editor.",
        "Type the code. Above your keyboard, the Lab shows keys for symbols such as `( )`. The signs `-`, `*` (multiply) and `/` (divide) are on your keyboard’s symbol page (tap **123** or **?123**). On an iPhone, `*` is one page further: tap **#+=**.",
        "Press **▶ Run** (not Check). The result appears under **Output**. Your ✓ for that challenge stays even after you type other code there.",
        "To come back to this lesson, use your browser’s **Back** button. The Lab page has no link back to the lesson."
      ]},
      "`print( )` shows the result of whatever is inside its parentheses, the round marks `( )`. Python works out the inner parentheses first, just like a calculator.",
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Type these two lines and run them. Predict each answer first.",
      {code:['print(5 - 4)','print((5 - 4) / 4 * 100)'].join("\n"), lang:"py", label:"Predict, then type this", pylab:"pl-hello"},
      "The expected output is on the next card."
    ]},
    {h:"Relative and absolute risk", body:[
      "**Check your Your turn 1.** You should see:",
      {ex:"1\n25.0", label:"Expected output", mono:true},
      "The first line is the change in **percentage points**: 1. The second line is the **percent change**: 25.0, which means 25%. Python shows `25.0` because dividing always gives a number with a decimal point. If you see an error, check that every `(` has a matching `)`.",
      "Health headlines often use **relative risk**: how many times bigger the risk is. “Eating X doubles your risk of Y!” sounds alarming. But double what? **Absolute risk** is the real chance, such as 2 in 10,000. The absolute difference tells you how many extra people are affected.",
      {ex:"A rare condition affects 1 in 10,000 people. In people who eat a certain food every day, it affects 2 in 10,000.\n\nRelative risk: 2 ÷ 1 = 2, twice the risk, “a 100% increase”.\nAbsolute difference: 2 − 1 = 1 extra case per 10,000 people.\nAs percentages: from 0.01% to 0.02%, a rise of 0.01 percentage points.\n\nAll three statements are true. Only the absolute figure tells you how much it matters to you.", label:"Worked example: “doubles your risk” (invented figures)"},
      {key:"When you see a percentage or “times the risk”, ask for the starting number. Big relative changes in small numbers are still small numbers."},
      {h:"Your turn 2 · works on a phone · about 8 minutes"},
      "Check the worked example with code. Then calculate a new one: a bus ticket price goes from 2 to 3 (dollars or any money). What is the percent change?",
      {code:['print(2 / 1)','print(2 - 1)','print((3 - 2) / 2 * 100)'].join("\n"), lang:"py", label:"Type this", pylab:"pl-hello"},
      "The expected output comes after the practice questions that follow."
    ]},
    {h:"Charts that distort", body:[
      "**Check your Your turn 2.** You should see:",
      {ex:"2.0\n1\n50.0", label:"Expected output", mono:true},
      "`2.0` is the relative risk (twice the risk). `1` is the absolute difference (1 extra case per 10,000). `50.0` is the ticket’s percent change: up 50%.",
      "Charts turn numbers into shapes, and our eyes compare shapes. A chart’s [[chart-axis|axis]] is the line at the side or bottom that carries the scale. On a bar chart, the side axis shows the values, and the bars start from its lowest number. Change where the axis starts, and you change the picture, even when every number is correct.",
      {fig:'<svg viewBox="0 0 340 452"><text x="170" y="18" text-anchor="middle">Axis starts at 490: looks huge</text><path class="d-ink" d="M70 40 L70 180 L300 180" fill="none" stroke-width="2"/><text class="s" x="64" y="45" text-anchor="end">525</text><text class="s" x="64" y="184" text-anchor="end">490</text><rect class="d-rose" x="100" y="60" width="70" height="120" stroke-width="2"/><rect class="d-lup" x="200" y="140" width="70" height="40" stroke-width="2"/><text x="135" y="54" text-anchor="middle">520</text><text x="235" y="134" text-anchor="middle">500</text><text class="s" x="135" y="198" text-anchor="middle">Library A</text><text class="s" x="235" y="198" text-anchor="middle">Library B</text><path class="d-soft" d="M8 216 L332 216" stroke-width="1" stroke-dasharray="4 4"/><text x="170" y="240" text-anchor="middle">Axis starts at 0: about the same</text><path class="d-ink" d="M70 262 L70 402 L300 402" fill="none" stroke-width="2"/><text class="s" x="64" y="267" text-anchor="end">600</text><text class="s" x="64" y="406" text-anchor="end">0</text><rect class="d-rose" x="100" y="281" width="70" height="121" stroke-width="2"/><rect class="d-lup" x="200" y="285" width="70" height="117" stroke-width="2"/><text x="135" y="275" text-anchor="middle">520</text><text x="235" y="279" text-anchor="middle">500</text><text class="s" x="135" y="420" text-anchor="middle">Library A</text><text class="s" x="235" y="420" text-anchor="middle">Library B</text><text class="s" x="170" y="444" text-anchor="middle">Average daily visitors (invented)</text></svg>', alt:"Two bar charts of the same data: Library A has 520 daily visitors and Library B has 500. In the top chart the axis starts at 490, so A’s bar looks three times as tall as B’s. In the bottom chart the axis starts at 0, and the bars look almost equal, which matches the real 4% difference.", cap:"Same numbers, different picture. Bars should start at zero, because we compare their lengths."},
      "A [[truncated-axis|truncated axis]] starts above zero. On a **bar chart**, that misleads, because we judge bars by their length. The UK Office for National Statistics’ chart guidance says a bar chart’s axis should always start at zero. On a **line chart**, starting above zero can be fine, and can help show a trend, as long as the axis is clearly labeled.",
      "Other tricks to watch for:", {list:["No axis labels or units.","Uneven time steps, such as 2010, 2015, 2016 and 2017 spaced evenly.","Two different side axes on one chart, or 3D effects.","**Running totals** that add each year to the last. They can only go up, so they don’t prove growth."]},
      {tip:"Before reading a chart’s message, read its labels: title, axes, units, start values, time period and source. It takes ten seconds."},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Measure the trick in the top chart on the previous card: Library A has 520 visitors and Library B has 500, but the bars start at 490, so each bar’s visible height is its value minus 490. Run this to compare how tall the bars **look** with how big the numbers **really** are. Then add a third line that works out the real percent difference between 520 and 500.",
      {code:['print((520 - 490) / (500 - 490))','print(520 / 500)'].join("\n"), lang:"py", label:"Type this, then add a third line", pylab:"pl-hello"},
      "The expected output comes right after the next question."
    ]},
    {h:"Correlation is not causation", body:[
      "**Check your Your turn 3.** You should see `3.0`, then `1.04`. Library A’s bar **looks** 3 times as tall, but the real number is only 1.04 times as big. Your third line could be `print((520 - 500) / 500 * 100)`, which shows `4.0`: a 4% difference.",
      "A [[correlation-claim|correlation claim]] says two things go together. A causal claim says one *makes* the other happen. Headlines often slide from the first to the second.",
      "The Australian Bureau of Statistics uses a classic example: ice cream sales and sunscreen sales rise and fall together through the year. Ice cream doesn’t make people buy sunscreen. Both are driven by a third factor: hot, sunny weather.",
      {list:[
        "**A third factor** may cause both (warm weather, age, income).",
        "**The direction may be reversed**: maybe B causes A.",
        "**It may be chance**: with enough data, some things line up by coincidence."
      ]},
      "Words to watch: “linked to”, “associated with” and “tied to” usually describe a correlation. “Causes”, “makes” and “prevents” claim a cause. A cause normally needs stronger evidence, such as a well-designed experiment. The Codex entry {{correlation-causation}} goes further, and Track 3, Data Literacy, goes much deeper into statistics and charts.",
      {key:"Ask for the starting number, read the axes first, and don’t let “linked to” become “causes”."}
    ]}
   ],
   try:[
    {id:"t1u6-l5-x1", after:2, type:"number", q:"A country’s unemployment rate goes from 4% to 5%. By how many **percentage points** did it rise?", answer:1, tol:0, unit:"percentage points", why:"Percentage points are the simple difference: 5 − 4 = 1 percentage point.", wrongs:[
      {v:25, tol:0, why:"25 is the **percent change** (1 ÷ 4 × 100). The question asks for percentage points: the simple difference, 1."},
      {v:5, tol:0, why:"5% is the new rate, not the rise. The rise is 5 − 4 = 1 percentage point."},
      {v:20, tol:0, why:"That divides the change by the new value (1 ÷ 5). Percentage points need no division at all: 5 − 4 = 1."}
    ], hint2:"Just subtract the old percentage from the new one."},
    {id:"t1u6-l5-x2", after:2, type:"number", q:"Same change: unemployment goes from 4% to 5%. By what **percent** did the rate increase?", answer:25, tol:0, unit:"%", why:"Percent change = (new − old) ÷ old × 100 = (5 − 4) ÷ 4 × 100 = 25%. In Python: `print((5 - 4) / 4 * 100)` shows `25.0`.", wrongs:[
      {v:1, tol:0, why:"1 is the change in percentage points. Percent change compares it with the starting value: 1 ÷ 4 = 0.25 = 25%."},
      {v:20, tol:0, why:"That divides by the new value (1 ÷ 5). Percent change divides by the starting value: 1 ÷ 4 = 25%."},
      {v:125, tol:0, why:"125% would mean the new value is 125% *of* the old one (5 ÷ 4). The increase is 25%."}
    ], hint2:"Divide the change by the starting value, then multiply by 100."},
    {id:"t1u6-l5-x3", after:3, type:"number", q:"A headline says a habit “doubles the risk” of a condition. The risk goes from 3 in 10,000 people to 6 in 10,000. How many **extra cases per 10,000 people** is that?", answer:3, tol:0, unit:"extra cases per 10,000", why:"Absolute difference: 6 − 3 = 3 extra cases in every 10,000 people. “Doubles” is the relative change (6 ÷ 3 = 2).", wrongs:[
      {v:100, tol:0, why:"100% is the relative increase (doubling). The question asks for the absolute number of extra cases: 6 − 3 = 3."},
      {v:2, tol:0, why:"2 is the ratio (“twice the risk”). The number of extra cases is 6 − 3 = 3 per 10,000."},
      {v:6, tol:0, why:"6 is the total with the habit. The *extra* cases are 6 − 3 = 3."}
    ]},
    {id:"t1u6-l5-x4", after:4, type:"spot", q:"A post about a city’s buses. January is the quietest month of the year for buses, but the post doesn’t say so. The city’s transport report says average daily riders rose from 10,000 in January to 10,300 in June. Tap the parts that mislead.", ask:"is misleading", parts:[
      {t:"Bus ridership SOARS 300%!", flag:true, why:"From 10,000 to 10,300 is a rise of 300 riders, which is 3%, not 300%. The headline confuses the number of extra riders with a percentage."},
      " ", {t:"Bar chart: side axis runs from 9,900 to 10,350,", flag:true, why:"On a bar chart, starting the axis near the data makes a 3% change look enormous. Bars should start at zero."},
      " ", {t:"since January.", flag:true, why:"January is the quietest month, and the post hides that. Choosing the lowest month as the baseline is cherry-picking. A fair comparison would use June last year."},
      " ", {t:"Average daily riders rose from 10,000 to 10,300.", flag:false, why:"This matches the report. Here the numbers themselves are stated correctly."},
      " ", {t:"Source: City transport report, page 4.", flag:false, why:"Naming a source you can check is good practice, and it’s how you could spot the other problems."}
    ], why:"An honest summary: ridership rose about 3% between January and June; compare with last June for a fair picture."},
    {id:"t1u6-l5-x5", after:4, type:"mcq", q:"A study finds that towns with more cafés have more dentists per person. A headline says: “Coffee shops are creating demand for dentists.” What’s the best response?", options:[
      {t:"It’s a correlation; a third factor such as the town’s wealth or size could drive both", ok:true, why:"Richer, bigger towns tend to have more of many services, cafés and dentists included. The study shows they go together, not that one causes the other."},
      {t:"It must be true, because coffee stains teeth", why:"A believable story isn’t evidence of a cause. The study didn’t test cause."},
      {t:"It proves dentists open cafés", why:"That reverses the direction without any more evidence than before."},
      {t:"Correlations are meaningless, so ignore the study", why:"Correlations are useful clues. They just don’t, on their own, show cause."}
    ]}
   ],
   apply:{intro:"Practice on real numbers and charts you meet this week.", tasks:[
     {t:"Question one statistic (works on a phone, about 15 minutes)", how:["Find a headline or post with a percentage, “times the risk” or a big number.","Ask: compared with what? out of how many? over what period? percent or percentage points? relative or absolute?","If the post gives the old and new numbers, calculate the percent change in the Python Lab scratch page with `print((new - old) / old * 100)`, putting in the real numbers.","Write an honest one-line version."], write:"The claim… My calculation… My honest version…"},
     {t:"Read one chart’s labels first (works on a phone, about 10 minutes)", how:["Find a chart in the news, a report or social media.","Before reading its message, note the title, the axis labels, the units, where each axis starts, the time period and the source.","If it’s a bar chart that doesn’t start at zero, work out how much taller the biggest bar looks than the smallest, as in Your turn 3."], write:"The chart… What the labels show… Fair or misleading?"}
   ], proof:"Three Python calculations with the expected output, one statistic rewritten honestly, and one chart checked label-first."},
   read:[
     {book:"soc", where:"Background reading: Chapter 2 “Sociological Research” (its key terms define correlation and intervening variables)", note:"The textbook covers correlation and causation only briefly; Track 3 (Data Literacy) goes deeper."}
   ]
  },
  /* ===================== LESSON 10 · AI answers, sharing and correcting ===================== */
  {id:"t1u6-l10", title:"AI answers, sharing and correcting", minutes:75,
   hook:{q:"In 2023, two lawyers gave a court a document that cited cases a chatbot had suggested. When one lawyer asked the chatbot whether the cases were real, what did it say?", options:["It admitted it had made them up","It said they were real","It refused to answer","It said it wasn’t sure"], answer:1, reveal:"**It said they were real**, and they weren’t. A judge fined the lawyers and their firm $5,000. Chatbots work by predicting likely next words, so they can sound confident and still be wrong, and asking them to check themselves isn’t a check. This lesson shows how to check an AI answer, and how to share and correct kindly."},
   goals:[
     "Explain how AI chatbots produce fluent answers, and why they can invent facts and references",
     "Check an AI answer outside the tool",
     "Pause before sharing, and correct mistakes, yours and other people’s, kindly"
   ],
   learn:[
    {h:"How AI chatbots produce answers", body:[
      {lead:"A chatbot writes like an expert. That doesn’t mean it has checked anything."},
      "**Time for this lesson:** about 15 minutes of reading and about 60 minutes of practice: three Your turn tasks, the Try questions, the check questions and the Apply tasks. Everything **works on a phone**.",
      "AI chatbots, and the AI summaries at the top of some search results, are built on [[large-language-model|large language models]]. A large language model has learned from huge amounts of text to do one thing very well: **predict which word (or part of a word) is likely to come next**. Repeat that thousands of times, and you get smooth, fluent paragraphs.",
      "Think of a very well-read autocomplete, the feature that suggests your next word as you type. It has learned the patterns of how people write about almost everything. That makes it good at explaining, summarizing and drafting. But writing that *sounds like* a correct answer isn’t the same as an answer that has been checked. Some chatbots also search the web and show links. That helps, but they can still misread or mix up what those pages say.",
      {fig:'<svg viewBox="0 0 340 236"><defs><marker id="t1u6l10a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-panel" x="20" y="8" width="300" height="44" rx="10" stroke-width="2"/><text x="170" y="35" text-anchor="middle">“The capital of France is …”</text><path class="d-ink" d="M170 52 L170 74" stroke-width="2" marker-end="url(#t1u6l10a)"/><rect class="d-sage" x="20" y="78" width="140" height="44" rx="8" stroke-width="2"/><text x="90" y="98" text-anchor="middle">Paris</text><text class="s" x="90" y="114" text-anchor="middle">very likely</text><rect class="d-gold" x="180" y="78" width="140" height="44" rx="8" stroke-width="2"/><text x="250" y="98" text-anchor="middle">a / known</text><text class="s" x="250" y="114" text-anchor="middle">less likely</text><path class="d-ink" d="M170 122 L170 144" stroke-width="2" marker-end="url(#t1u6l10a)"/><rect class="d-rose" x="20" y="148" width="300" height="80" rx="10" stroke-width="2"/><text x="170" y="172" text-anchor="middle">It picks a likely word, again</text><text x="170" y="192" text-anchor="middle">and again. Nothing in this</text><text x="170" y="212" text-anchor="middle">step checks if it is true.</text></svg>', alt:"A sentence starts: “The capital of France is …”. The model gives possible next words with likelihoods: Paris is very likely; other words are less likely. It picks a likely word again and again. Nothing in this step checks whether the result is true.", cap:"A language model writes by predicting the next word. Fluent isn’t the same as checked."},
      "When a model produces confident, fluent, false content, people call it a [[hallucination]]. A US government guide from NIST calls it **confabulation**: confidently stated but false content. It comes from the way the models are trained, by predicting the next word.",
      {list:[
        "**Invented references.** In the 2023 court case, the chatbot made up cases with realistic names and dates, and then said they were real.",
        "**Errors about news.** In October 2025, a study led by the BBC asked journalists from 22 public broadcasters in 18 countries to check over 3,000 news answers from four popular AI assistants. **45%** of the answers had at least one significant problem. Problems included missing or misleading sources, invented details and out-of-date information."
      ]},
      {key:"A chatbot is a fast, fluent first draft, not a source. Treat every specific fact, number, quote and reference as a claim to check."},
      {h:"Your turn 1 · works on a phone · about 8 minutes"},
      "Open any AI chatbot you can use and ask it: “Who first described the illusory truth effect, and in what year?” (Lesson 2 explained the effect.) No chatbot? Search the same question in Google or Bing and use the AI summary at the top of the results. If there is no AI summary either, skip to Your turn 2. Write down the AI’s answer. Then check it **outside** the chatbot: search the names and the year it gave you, and find a source that isn’t a chatbot. Don’t type anything personal into the chatbot. The answer is on the next card."
    ]},
    {h:"Checking an AI answer", body:[
      "**Check your Your turn 1.** Encyclopedias and psychology textbooks say the effect was first described by **Lynn Hasher, David Goldstein and Thomas Toppino in 1977**. If your chatbot agreed, good, but you only know that because you checked. If it gave other names or another year, you’ve just caught a mistake.",
      "AI tools are useful for ideas, explanations and drafts. Check an answer whenever it matters:",
      {ol:[
        "**Ask for sources**, then **open them**. Does the page exist? Does it say what the AI claimed?",
        "**Check every reference.** Search the exact title in quotation marks (Lesson 7). Invented references often have believable authors and journals.",
        "**Check quotes** by searching a short, unusual phrase from the quote in quotation marks.",
        "**Be extra careful with** numbers, dates, recent events, real people’s names, and legal and medical details. A model learns from text collected up to a certain date, so it may not know about recent events.",
        "**Read laterally and find better coverage**, as with any other claim (Lesson 3).",
        "**Don’t paste private information**, yours or other people’s, into AI tools unless you know how the service stores and uses it. (The Codex entry {{ai-privacy-disclosure}} explains what you share when you paste something in.)"
      ]},
      {warn:"Asking the chatbot “Are you sure?” or “Is that source real?” is not a check. As the court case shows, it may confidently confirm its own mistake. Check outside the tool."},
      {h:"Your turn 2 · works on a phone · about 5 minutes"},
      "Practice checking references without a chatbot. Search each title below in quotation marks, exactly as written, and write **found** or **not found** for each. One is a real paper; one was invented for this lesson, the way a chatbot might invent one.",
      {ex:"\"The spread of true and false news online\"\n\"Seawater drinking and the common cold: a randomized trial in 400 adults\"", label:"Two references to check", mono:true},
      "The answer comes after the practice questions that follow."
    ]},
    {h:"Pause before you share", body:[
      "**Check your Your turn 2.** The first title is **found**: the 2018 MIT paper in *Science*, from Lesson 8. The second should be **not found**: no paper with that exact title exists. If a search shows similar pages, look closely: they won’t have the exact title. That is what a checked reference and an invented one look like.",
      "Everything in this unit comes down to one moment: the second before you share. Most misinformation travels through ordinary people trying to help, warn or amuse their friends.",
      {list:[
        "**Pause before sharing**, especially when you feel a strong emotion or the post urges you to share fast.",
        "**If you can’t check it, don’t share it as true.** If you share it anyway, say clearly that it’s unverified.",
        "**Share the best source**, not a screenshot of a screenshot.",
        "**If you got it wrong, correct it openly**: delete or edit the post and say what was wrong. Good journalists and fact-checkers do this, and it builds trust."
      ]},
      {h:"Correcting someone kindly"},
      "When someone close to you shares something false, how you respond matters. Shaming tends to make people defensive. What tends to help:",
      {list:[
        "**Reply privately** where you can, rather than calling them out in public.",
        "**Start from a shared worry**: “I saw this too and wanted to check it.”",
        "**Focus on the claim, not the person.** Offer a better source rather than a verdict on their judgment.",
        "**Ask questions**: “Where did this come from? I couldn’t find it anywhere else.”",
        "**Accept that you won’t always change minds.** Planting a doubt and showing the habit is still worthwhile."
      ]},
      {h:"Your turn 3 · works on a phone · about 10 minutes"},
      "Your uncle posts in the family chat: “Drinking hot water every 15 minutes kills viruses. Share with everyone!” Write the private message you would send him: three sentences at most. Then write a one-line sharing rule for yourself. A model answer comes after the practice questions that follow."
    ]},
    {h:"When it’s your mistake", body:[
      "**Check your Your turn 3.** A model message: “Hi! I saw your post about hot water and looked into it, because I’d love it to be true. Health services say hot water can’t kill viruses inside your body, and here’s their page: (link). Maybe we can share that instead?” A model rule: “If I haven’t checked it, I say so, or I don’t share it.” Yours is good if it is private, friendly, about the claim, and includes a better source.",
      "Everyone shares something false sometimes. When you find out it was you:",
      {ol:[
        "**Correct it where you shared it.** Post a short note: what was wrong, and a link to a better source.",
        "**Then delete or edit the original**, so it stops spreading. Deleting alone leaves the people who saw it still believing it.",
        "**Don’t argue that it might still be true** once you’ve found good evidence that it isn’t."
      ]},
      {tip:"If a family group chat becomes exhausting, it’s fine to mute it for a while. The Codex entry {{attention-design}} has more on looking after your attention."},
      {key:"Check before you share, say “unverified” when you can’t check, and correct kindly, including yourself."}
    ]}
   ],
   try:[
    {id:"t1u6-l5-x6", after:1, type:"mcq", q:"Mei asks a chatbot for sources on a topic for her course. It lists three journal articles with authors, titles and years. What should she do before using them?", options:[
      {t:"Search each title in quotation marks and read the real article", ok:true, why:"She can use a search engine, a library catalog or a scholarly search. Chatbots can produce believable references that don’t exist. Only finding and reading the real article confirms it exists and says what’s claimed."},
      {t:"Ask the chatbot whether the articles are real", why:"It may confidently say yes even when they’re invented, as happened in the 2023 court case."},
      {t:"Use them; the details are far too specific to have been made up", why:"Invented references often have realistic authors, journals and years. Detail isn’t proof."},
      {t:"Use them only if the chatbot added page numbers", why:"Page numbers can be invented too. Check outside the tool."}
    ]},
    {id:"t1u6-l5-x7", after:1, type:"order", q:"Put these steps for checking an important AI answer in a sensible order.", items:[
      {t:"Note the specific claims: facts, numbers, quotes and references", why:"First know what needs checking."},
      {t:"Ask the tool for a source for each of those claims", why:"Once you know the claims, sources for them give you leads to follow."},
      {t:"Open each source and confirm it exists and says what was claimed", why:"The essential step: check outside the tool."},
      {t:"Read laterally about anything still uncertain and find better coverage", why:"Independent sources settle what the AI’s sources can’t."},
      {t:"Use only what you’ve confirmed, and cite the real sources", why:"The final answer rests on checked sources, not on the chatbot."}
    ]},
    {id:"t1u6-l5-x8", after:2, type:"sort", q:"Lucía’s uncle shared a false health claim in the family chat. Sort her possible responses.", buckets:["Likely to help","Likely to backfire"], items:[
      {t:"Messaging him privately: “I saw this too and looked into it. Here’s what I found.”", b:0, why:"Private, friendly and about the claim. It lets him change his mind without embarrassment."},
      {t:"Posting “This is fake news, how could you fall for this?” in the group", b:1, why:"Public shaming tends to make people defensive and dig in."},
      {t:"Sharing a link to a clear explanation from a reliable health source", b:0, why:"Offering a better source gives him something to check, rather than just a verdict."},
      {t:"Asking “Where did this come from? I couldn’t find it anywhere else.”", b:0, why:"A real question invites him to check, using SIFT-like thinking."},
      {t:"Sending ten articles at once with no message", b:1, why:"Too much and too impersonal; it’s unlikely to be read."},
      {t:"Mocking him later in a different chat", b:1, why:"Unkind, and it doesn’t correct anything."}
    ]},
    {id:"t1u6-l5-x9", after:2, type:"explain", q:"Explain why an AI chatbot can give a confident answer with a reference that doesn’t exist, and how you should check one.", hint:"What is a large language model trained to do? Does sounding right mean it has been checked?", model:"A chatbot is built on a large language model, which has learned from huge amounts of text to predict which word is likely to come next. Like a very well-read autocomplete, it produces writing that sounds like a correct answer, but that isn’t the same as an answer that has been checked. So it can produce fluent, confident, false content, including references with believable authors and titles. Asking it “Are you sure?” isn’t a check. Instead, search the exact title outside the tool, open the source, and see whether it says what the AI claimed.", points:["Says the model predicts likely next words", "Says sounding right is not the same as being checked", "Names this as hallucination or confabulation, or says references can be invented", "Says to check outside the tool by finding and opening the source"]}
   ],
   apply:{intro:"Practice on AI answers and on your own sharing habits.", tasks:[
     {t:"Fact-check an AI answer (works on a phone, about 15 minutes)", how:["Ask any AI chatbot, or the AI summary at the top of a Google or Bing search, a factual question that you can check: a historical date, a statistic, or a definition with sources.","Ask it for sources.","Open every source. Note which exist, which say what the AI claimed, and which don’t.","Don’t include personal or private information in your question."], write:"My question… Sources given… Which checked out…"},
     {t:"Set your sharing rule (works on a phone, about 5 minutes)", how:["Copy your one-line sharing rule from Your turn 3 somewhere you’ll see it, such as a note pinned in your notes app.","For one week, before you share any news, apply it. Note one time it stopped you."], write:"My sharing rule… One time it stopped me…"}
   ], proof:"One AI answer checked outside the tool, two references checked, a kind correction written, and your personal sharing rule."},
   read:[
     {book:"wlsf", where:"Part V “Field Guide”, Chapter 36 “Using Google Books to Track Down Quotes”, and Part IV, Chapter 23 “How to Think about Research”", note:"The book was written before AI chatbots; its quote- and source-tracing methods are exactly what checking an AI answer needs."}
   ]
  }
  ],
  checkpoint:["t1u6-q02","t1u6-q05","t1u6-q11","t1u6-q14","t1u6-q19","t1u6-q23","t1u6-q29","t1u6-q30","t1u6-q34","t1u6-q38","t1u6-q41","t1u6-q44"],
  cpBank:[
    {id:"t1u6-cp01", lesson:"t1u6-l1", level:1, q:"A headline says “Scientists warn: coffee is deadly”. The article itself says that drinking a moderate amount of coffee is fine for most adults. Which of Wardle’s types is this?", options:[
      {t:"Fabricated content", why:"Fabricated content is made up entirely. Here the article is real; only the headline misrepresents it."},
      {t:"Satire", why:"Satire is a joke not meant to fool anyone. This headline is presented as serious news."},
      {t:"Imposter content", why:"Imposter content pretends to come from a real source. Nothing suggests a fake source here."},
      {t:"False connection", ok:true, why:"In false connection, the headline, picture or caption doesn’t match the story. Much clickbait works this way."}
    ]},
    {id:"t1u6-cp02", lesson:"t1u6-l9", level:1, q:"On a news website, Ji-ho reads a piece called “Why our town needs a new stadium”. Its address contains `/opinion/`. What kind of content is it?", options:[
      {t:"An opinion piece arguing for a view", ok:true, why:"The `/opinion/` section and the arguing title show it is opinion. It is useful for arguments, but it isn’t reporting."},
      {t:"A news report of what happened in town", why:"A news report tells you what happened, as neutrally as possible. This piece argues for one side."},
      {t:"Sponsored content from an advertiser", why:"Sponsored content is paid advertising, labeled “sponsored” or “partner content”. Nothing here says it was paid for."},
      {t:"A primary source about the stadium", why:"A primary source is original evidence, such as the council’s own plan. An opinion piece comments on such sources."}
    ]},
    {id:"t1u6-cp03", lesson:"t1u6-l2", level:1, q:"Paloma sees a claim from a website she doesn’t know. She opens a new tab and searches for who runs that website. Which SIFT move is she doing?", options:[
      {t:"Stop", why:"Stop is the pause before reacting. Searching about the website is the next move."},
      {t:"Investigate the source", ok:true, why:"Investigating the source means reading laterally about the website, account or author to learn who is behind it."},
      {t:"Find better coverage", why:"Finding better coverage looks at what reliable sources say about the claim, not about the website."},
      {t:"Trace the claim to the original", why:"Tracing follows a claim, quote or photo back to where it first appeared. Paloma is checking the website’s owner."}
    ]},
    {id:"t1u6-cp04", lesson:"t1u6-l3", level:2, q:"A video labeled “Tornado hits our town this morning” is spreading. Oscar wants to check whether it is really new. What is the best first technical step?", options:[
      {t:"Run it through an online AI detector and trust the score", why:"Detector scores can have high error rates, and the video may be real but old. Finding its earliest copy is more useful."},
      {t:"Count how many times it has been shared", why:"Shares measure attention, not accuracy. Popular posts can be wrong."},
      {t:"Reverse-search a clear still frame with two tools", ok:true, why:"Reverse-searching a screenshot of a distinctive frame can find earlier copies. Using two tools helps, because they search different parts of the web."},
      {t:"Check whether the hands of people in the video look normal", why:"Looking for glitches tells little, and most misleading videos are real ones in the wrong context."}
    ]},
    {id:"t1u6-cp05", lesson:"t1u6-l5", level:2, q:"A survey finds that support for a new park rose from 20% to 30% of residents. Which headline describes the change correctly?", options:[
      {t:"“Support up 10%”", why:"The difference is 10 percentage points. As a percent change, it is 10 ÷ 20 = 50%, not 10%."},
      {t:"“Support up 10 percentage points”", ok:true, why:"30% − 20% = 10 percentage points. A percent change would be 50%, so saying “points” makes it clear."},
      {t:"“Support up 50 percentage points”", why:"This mixes the two ideas. It rose 10 percentage points, which is a 50% increase."},
      {t:"“Support has tripled”", why:"Tripling would mean going from 20% to 60%. Going from 20% to 30% is one and a half times."}
    ]},
    {id:"t1u6-cp06", lesson:"t1u6-l6", level:2, q:"Over a week, Amina sees the same rumor about a local factory in three different groups. It now feels true to her, though she has seen no evidence. What is happening, and what should she do?", options:[
      {t:"Three groups agree, so the rumor is confirmed", why:"The same claim repeated isn’t three independent checks. Popularity measures attention, not accuracy."},
      {t:"It’s malinformation, so she should report it", why:"Malinformation is true content used to harm. She doesn’t yet know whether the rumor is true at all."},
      {t:"It’s a filter bubble, so she should delete all of her social media accounts", why:"Repetition making a claim feel true has its own name. Deleting her accounts doesn’t check the claim."},
      {t:"Repetition makes it feel true; she should look for better coverage", ok:true, why:"This is the illusory truth effect. Searching for what reliable sources say about the claim is a quick check."}
    ]},
    {id:"t1u6-cp07", lesson:"t1u6-l9", level:2, q:"A post cites a study in the “International Journal of Advanced Global Medicine”. Kemal has never heard of it, and its website promises publication within two days for a fee. What is the best next step?", options:[
      {t:"Trust it, because any journal article has been peer reviewed", why:"Some journals charge authors and do little or no real review. A journal name alone guarantees nothing."},
      {t:"Read laterally about the journal to check its peer review", ok:true, why:"An impressive name and fast, paid publication are signs of a possible predatory journal. What others say about it is the check."},
      {t:"Reject it, because all journals that charge authors are fake", why:"Charging is not proof of fraud on its own. Lateral reading tells him whether the journal does real review."},
      {t:"Judge it by how professional the journal’s website looks", why:"Good design costs little. Historians in the Stanford study were often fooled by exactly this."}
    ]},
    {id:"t1u6-cp08", lesson:"t1u6-l2", level:2, q:"A post claims that a major airline went out of business overnight and all flights are canceled. What is the quickest useful check?", options:[
      {t:"Read the comments under the post to see what other people think", why:"Comments show reactions, not evidence. Many people may simply be repeating the claim."},
      {t:"Ask a chatbot whether it is true", why:"A chatbot can produce confident but wrong answers, and it may not know very recent news."},
      {t:"Study the post’s account page and profile photo closely", why:"That is vertical reading. Checking the claim against reliable coverage is faster and stronger."},
      {t:"Search for the claim and see if reliable news outlets are reporting it", ok:true, why:"This is Find better coverage. A dramatic event like this would be widely reported if true; if nobody reliable reports it, that is a useful sign."}
    ]},
    {id:"t1u6-cp09", lesson:"t1u6-l5", level:3, q:"A study finds that people who wear fitness trackers are fitter than people who don’t. An ad says: “Wearing our tracker makes you fit.” What is the main problem with that claim?", options:[
      {t:"Already-fit people may simply be more likely to buy trackers", ok:true, why:"The study shows a correlation. Fit people choosing trackers would produce the same pattern, so it doesn’t show the tracker causes fitness."},
      {t:"None; if two things go together, one must cause the other", why:"Going together is correlation. Causation needs stronger evidence, such as a well-designed experiment."},
      {t:"The study must be fake, because correlations are always meaningless", why:"Correlations can be real and useful. They just don’t prove what causes what."},
      {t:"The claim would be fine if the ad showed a bar chart", why:"A chart doesn’t turn a correlation into proof of cause. The reasoning is the problem."}
    ]},
    {id:"t1u6-cp10", lesson:"t1u6-l10", level:3, q:"A chatbot gives Thandiwe a statistic with a link. The link opens a real page from a reputable organization, but the page never mentions that number. What should she do?", options:[
      {t:"Use the number, because the linked source is real and reputable", why:"A real page that doesn’t contain the number doesn’t support it. The chatbot may have misread or invented it."},
      {t:"Ask the chatbot whether it is sure about the number", why:"A chatbot may confidently confirm its own mistake. The check has to happen outside the tool."},
      {t:"Not use it unless she finds it in a reliable source herself", ok:true, why:"The cited page doesn’t support the claim. She should read laterally and find better coverage, and use only what she can confirm."},
      {t:"Use it, but round it to make it less exact", why:"Rounding an unsupported number doesn’t make it supported. It is still an unchecked claim."}
    ]},
    {id:"t1u6-cp11", lesson:"t1u6-l8", level:3, q:"A dramatic photo is spreading. A reverse search finds no matches, the file has no Content Credentials, and an online detector says “90% AI”. What is the most accurate conclusion?", options:[
      {t:"It’s definitely AI-generated, because the detector says so", why:"Detectors can have high error rates. The score is one weak clue, not a verdict."},
      {t:"It’s definitely real and new, because no earlier copies exist", why:"No matches doesn’t prove an image is new or genuine. It may be recent, private or cropped."},
      {t:"It’s fake, because it has no Content Credentials", why:"Most images online have no credentials. Their absence tells you almost nothing."},
      {t:"It’s unverified, so it shouldn’t be shared as true yet", ok:true, why:"None of these clues settles it. Unverified is an honest result: wait, ask where it came from, and look for other coverage."}
    ]},
    {id:"t1u6-cp12", lesson:"t1u6-l1", level:3, q:"A fake account invents a post saying the town’s dam will burst tonight, to cause panic. Rhea’s frightened neighbor believes it and forwards it to her street group. How should each be described?", options:[
      {t:"Both are disinformation, because the content is false in both cases", why:"Being false isn’t enough for disinformation: that needs an intent to deceive or harm. The neighbor believes the post, so her forward is misinformation."},
      {t:"The original post is disinformation; the neighbor’s forward is misinformation", ok:true, why:"Intent can change as content travels. The account made it up to cause panic (disinformation). The neighbor shares it sincerely, believing it (misinformation)."},
      {t:"Both are misinformation, because nobody can ever know anyone’s intent", why:"Intent is often hard to see, but here we are told the account invented the post to cause panic. That makes the original disinformation."},
      {t:"The neighbor’s forward is malinformation, because it causes real harm", why:"Malinformation is true information used to cause harm. This story is false, and the neighbor shares it in good faith."}
    ]},
  ],
  codex:[
   {id:"misinformation-types", title:"Misinformation, disinformation and malinformation", aka:["fake news","information disorder","seven types of misinformation"], tags:["misinformation","basics"],
    summary:"Three kinds of information disorder, sorted by two questions (is it false? is it meant to harm?), and seven common types of misleading content.",
    levels:{
     starter:[
      "“Fake news” is a loose label. Researchers prefer more precise words, based on two questions: **is it false?** and **is it meant to harm?**",
      {list:[
        "[[misinformation|Misinformation]]: false, but shared without intending harm. A friend forwards an out-of-date warning, believing it.",
        "[[disinformation|Disinformation]]: false, and created or shared to deceive or harm. Someone invents a story to damage a rival.",
        "[[malinformation|Malinformation]]: true, but used to cause harm. Someone publishes a person’s real address to harass them."
      ]},
      "Much of the false content that reaches you is misinformation: passed on by real people who believe it. So the useful question is “is this true?”, not “who is lying?”.",
      {key:"Judge the claim, not the person who shared it."},
      "Researchers also sort misleading content into types, from satire that loses its context to stories invented from nothing. Knowing the type tells you what to check: the date, the place, the source, or the original version."
     ],
     builder:[
      "The framework comes from *Information Disorder*, a 2017 report for the Council of Europe by Claire Wardle and Hossein Derakhshan. They avoided the term “fake news” because it was too vague, and because politicians around the world were using it to dismiss coverage they disliked.",
      "In a 2019 guide for First Draft, Wardle described seven types of mis- and disinformation, running roughly from least to most deliberately deceptive:",
      {table:[
        ["Type","In short"],
        ["Satire or parody","No intent to harm, but can fool people once its context is lost"],
        ["False connection","Headline, picture or caption doesn’t support the content"],
        ["Misleading content","Real information used selectively to frame an issue or person"],
        ["False context","Genuine content shared with false information about when, where or why"],
        ["Imposter content","A genuine source is impersonated"],
        ["Manipulated content","Genuine information or imagery edited to deceive"],
        ["Fabricated content","Entirely made up, designed to deceive and do harm"]
      ]},
      "Naming the type tells you what to check. For false context, find the original date and place. For imposter content, check the real organization’s official channels. For a false connection, read beyond the headline.",
      "Historical examples show none of this is new: the BBC’s 1957 April Fool’s film of a Swiss “spaghetti harvest”, shown on a factual program, convinced many viewers; the Cottingley “fairy” photographs (1917), later admitted to show paper cut-outs, fooled many for decades."
     ],
     pro:[
      "Wardle and Derakhshan also proposed analyzing any case through three **elements** (the *agent* who creates or spreads it, the *message*, and the *interpreter* who receives it) and three **phases** (creation, production and distribution). The same message can have different agents with different motives at each phase: a satirist creates it, an opportunist re-posts it to provoke anger, and sincere users distribute it. The category depends on the phase you look at.",
      "This matters for responses. Content moderation, labeling and law tend to focus on agents and messages; education focuses on interpreters. Because intent is usually invisible, platform policies and fact-checkers often avoid judging motive and assess the claim and its context instead.",
      "Malinformation is the category people forget. It includes leaks of genuine private information, doxxing, and genuine material deliberately moved into a misleading context (which overlaps with “false context”). Accuracy alone doesn’t make content harmless.",
      "Some limits of the typology: real cases often combine types (a manipulated image with a false connection headline); “misleading content” is a judgment call that reasonable people can dispute; and satire can be used as a shield (“it was just a joke”) for content meant to deceive.",
      {tip:"In your own notes, record both the type and the evidence: “False context: earliest copy is from 2019, different country (link).” That’s how professional fact-checks are written."}
     ]
    },
    related:["why-misinformation-spreads","sift-method","image-verification"],
    read:[{book:"wlsf", where:"Part I “Four Moves and a Habit”, Chapter 1 “Why This Book?”"}],
    sources:[{t:"Wardle & Derakhshan, Information Disorder (Council of Europe report, 2017), via Harvard Shorenstein Center", url:"https://shorensteincenter.org/?p=10550"},{t:"First Draft: Understanding Information Disorder (Wardle, 2019)", url:"https://firstdraftnews.org/wp-content/uploads/2019/10/Information_Disorder_Digital_AW.pdf"},{t:"Science Museum Group: Frances Griffiths (Cottingley Fairies)", url:"https://collection.sciencemuseumgroup.org.uk/people/ap28805/griffiths-frances"}], checked:"2026-11"},

   {id:"why-misinformation-spreads", title:"Why false information spreads", aka:["virality","confirmation bias","filter bubble","echo chamber","illusory truth effect"], tags:["misinformation","psychology"],
    summary:"Novelty, emotion, speed, engagement-ranked feeds and our own biases help false content travel; filter bubbles matter less than often claimed.",
    levels:{
     starter:[
      "False stories often travel faster than true ones. Not because people are foolish, but because false stories tend to be **surprising** and **emotional**, and sharing takes one tap while checking takes a minute.",
      "Our own minds help it along. [[confirmation-bias|Confirmation bias]] means we check less carefully when a claim fits what we already think. Hearing a claim several times also makes it feel more familiar, and familiar feels true.",
      "Platforms play a part too: feeds often show more of what gets strong reactions, and big share counts make a post *feel* checked, though popularity only measures attention.",
      {key:"The moment you feel a strong urge to share is the moment to pause."},
      "None of this means people who share false stories are foolish. Anyone can be caught out, especially on topics they don’t know well. A habit of pausing works better than trusting yourself to always notice."
     ],
     builder:[
      "The best-known evidence comes from Vosoughi, Roy and Aral (MIT), published in *Science* in 2018. They studied about 126,000 cascades of stories on Twitter from 2006 to 2017, each fact-checked by independent organizations. False stories were about 70% more likely to be reshared, and reached 1,500 people about six times faster than true ones. False stories were more novel, and replies to them showed more surprise, fear and disgust. Removing bots didn’t change the main result: people drove the difference.",
      "Other contributors:",
      {list:[
        "**Engagement-based ranking**: a [[recommendation-algorithm|recommendation algorithm]] that favors what people react to can reward outrage and amazement.",
        "**The illusory truth effect**: repeated claims feel truer, even to people who know better.",
        "**Social proof**: likes and shares signal that others accepted it.",
        "**Identity**: sharing can signal belonging to a group, which matters more to people than accuracy in that moment."
      ]},
      "A [[filter-bubble|filter bubble]] (Eli Pariser’s term, 2011) is algorithmic personalization that hides other views; an [[echo-chamber|echo chamber]] is an environment where people mostly hear their own views repeated, often by choice. Both are real possibilities, but see the Pro level for what the evidence shows.",
      "Not every false story goes viral, and not every viral story is false. The point is that the features that help content spread (novelty, emotion, simplicity) have nothing to do with whether it’s accurate."
     ],
     pro:[
      "In 2022 the Reuters Institute for the Study of Journalism (Ross Arguedas, Robertson, Fletcher and Nielsen) reviewed research on echo chambers, filter bubbles and polarization. Key findings:",
      {list:[
        "Partisan online news echo chambers are much less widespread than commonly assumed; the authors estimated about 6–8% of the UK public. The United States was an outlier: it was the only country studied where more than 10% of people were estimated to rely only on partisan news sources.",
        "Most people have relatively diverse news diets, and many more people consume little online news than live in echo chambers.",
        "Algorithmic selection by search and social media generally led to **slightly more diverse** news use, the opposite of the filter-bubble prediction, through “automated serendipity” and incidental exposure.",
        "Self-selection, especially by a small, highly interested and strongly partisan minority, plays a larger role than algorithms.",
        "Evidence on polarization is mixed and varies by country; much research is US-centered, and newer platforms are under-studied."
      ]},
      "Two cautions follow. First, “small” doesn’t mean “unimportant”: highly active minorities can shape what others see and what journalists cover. Second, the Twitter study measured a particular platform and period; patterns may differ on video platforms, private messaging apps and in other languages.",
      {tip:"When you read a confident claim about “the algorithm” or “echo chambers”, ask which platform, which country, which years and which outcome was measured. The research is more specific than the headlines."}
     ]
    },
    related:["misinformation-types","sharing-responsibly","attention-design"],
    read:[{book:"wlsf", where:"Part I, Chapter 3 “Building a Fact-Checking Habit by Checking Your Emotions”; “Avoiding Confirmation Bias in Searches” (Chapter 42 in the online edition)"}],
    sources:[{t:"MIT Sloan: Study: False news spreads faster than the truth", url:"https://mitsloan.mit.edu/ideas-made-to-matter/study-false-news-spreads-faster-truth"},{t:"Reuters Institute: Echo chambers, filter bubbles, and polarization: a literature review (2022)", url:"https://reutersinstitute.politics.ox.ac.uk/echo-chambers-filter-bubbles-and-polarisation-literature-review"}], checked:"2026-11"},

   {id:"lateral-reading", title:"Lateral reading", aka:["reading laterally","click restraint","civic online reasoning"], tags:["fact-checking","research"],
    summary:"Judging an unfamiliar source by leaving it and reading what independent sources say about it, the way professional fact-checkers do.",
    levels:{
     starter:[
      "When you meet an unfamiliar website, the natural thing is to study it: the design, the About page, the references. That’s **vertical** reading, and it’s easy to fool, because anyone can make a site look professional and describe themselves glowingly.",
      "[[lateral-reading|Lateral reading]] means leaving the site. Open a new tab and search for the organization or author’s name. See what encyclopedias, news reports and fact-checkers say about them. Then decide whether to go back.",
      "It’s like checking out a stranger who offers you a deal: you don’t rely on the résumé they wrote; you ask people who know them.",
      {key:"Find out who is behind a source before you spend time on what it says."},
      "Professional fact-checkers do this within seconds of landing on a site they don’t know. It usually takes less than a minute, and it saves you from spending time on sources that don’t deserve it."
     ],
     builder:[
      "The term comes from research by Sam Wineburg and Sarah McGrew of the Stanford History Education Group (now the independent Digital Inquiry Group). In a study reported in 2017, they watched 10 professional fact-checkers, 10 university historians with PhDs and 25 Stanford undergraduates evaluate websites and search for information.",
      "Historians and students mostly read vertically and were often misled by official-sounding names, logos, references and `.org` addresses. Fact-checkers quickly left unfamiliar sites to see what other sources said, and reached better-supported conclusions in a fraction of the time.",
      "The fact-checkers also showed [[click-restraint|click restraint]]: they scanned the whole page of search results before choosing what to open, instead of clicking the first link.",
      {ol:[
        "Note the site, organization and author.",
        "Open a new tab; search the name (add `funding`, `who runs`, or `Wikipedia`).",
        "Scan the results; prefer independent, reputable sources about the source.",
        "Decide whether, and for what, you’ll trust it."
      ]},
      "The Digital Inquiry Group’s Civic Online Reasoning curriculum frames this with three questions: Who is behind the information? What is the evidence? What do other sources say?",
      "Lateral reading doesn’t mean distrusting everything. Often the check confirms that a source is reputable, and you read it with more confidence. The aim is calibrated trust: matching how much you rely on a source to what is known about it."
     ],
     pro:[
      "Lateral reading reverses traditional checklist approaches, which ask readers to inspect a page for signals such as currency, authority and professional appearance. Those signals are cheap to imitate. Reputation, by contrast, is built by what others say over time and is harder to fake. That’s why professionals check reputation first.",
      "Some practical refinements:",
      {list:[
        "**Search the name, not the address.** Searching the site’s own URL often returns the site itself.",
        "**Use Wikipedia for orientation**, then its references, especially for funding and controversies.",
        "**Look for the organization’s purpose**: advocacy group, trade association, think tank, government agency, university, news outlet, company. Each can be useful; you just need to know which you’re reading.",
        "**Check the author separately** from the publication: a reputable outlet can publish a guest writer with an agenda.",
        "**Know when to stop.** Lateral reading should take a minute or two. If you can’t find anything about a source, that absence is itself informative for a claim that matters."
      ]},
      "Studies of classroom programs based on these methods, including a 2022 randomized field study in US high-school classes, have reported significant improvements in students’ ability to judge the credibility of online sources. Like any habit, the skill improves with practice.",
      {tip:"A quick tell for advocacy and front groups: a neutral-sounding name (“Council”, “Institute”, “Alliance”) plus little independent coverage of who funds it."}
     ]
    },
    related:["sift-method","using-wikipedia","evaluating-sources","url-anatomy"],
    read:[{book:"wlsf", where:"Part IV “Read Laterally”, Chapters 16–19 (“What ‘Reading Laterally’ Means” to “Activity: Evaluate a Site”)"}],
    sources:[{t:"Stanford Graduate School of Education: Stanford scholars observe ‘experts’ to see how they evaluate the credibility of information online", url:"https://ed.stanford.edu/news/stanford-scholars-observe-experts-see-how-they-evaluate-credibility-information-online"},{t:"Digital Inquiry Group: Lateral Reading and the Nature of Expertise (Wineburg & McGrew)", url:"https://cor.inquirygroup.org/research/lateral-reading-and-the-nature-of-expertise"}], checked:"2026-11"},

   {id:"sift-method", title:"SIFT: four moves for checking", aka:["SIFT","Stop Investigate Find Trace","four moves"], tags:["fact-checking"],
    summary:"Mike Caulfield’s quick routine: Stop, Investigate the source, Find better coverage, Trace claims to the original.",
    levels:{
     starter:[
      "[[sift|SIFT]] is a four-step habit for checking things you see online, designed to take a minute or two:",
      {list:[
        "**S**top: pause before you read, react or share. Do you know this source?",
        "**I**nvestigate the source: who’s behind it? (Read laterally.)",
        "**F**ind better coverage: what do reliable sources say about the claim?",
        "**T**race to the original: where did the claim, quote, photo or video first appear, and was it reported accurately?"
      ]},
      "You don’t always need all four. Often one move settles it.",
      {key:"Pause, find out who’s behind it, see what better sources say, trace it upstream."},
      "Think of SIFT as the checking version of looking both ways before crossing a road: quick, almost automatic once it’s a habit, and enough to prevent most accidents. Each move takes seconds to a minute."
     ],
     builder:[
      "Mike Caulfield, a digital-literacy researcher, introduced SIFT in 2019, building on his 2017 open textbook *Web Literacy for Student Fact-Checkers* (whose earlier moves were: check for previous work, go upstream to the source, read laterally, circle back).",
      {table:[
        ["Move","Typical actions"],
        ["Stop","Notice emotion and urgency. Ask what you actually need to know. Also “stop” if you’re lost in a long search, and refocus."],
        ["Investigate","Search the source’s name in a new tab; check an encyclopedia entry, news coverage, credentials."],
        ["Find better coverage","Search the claim itself; look for reputable news, official bodies, expert consensus, fact-checks."],
        ["Trace","Follow links upstream; find the full quote, the original study, the first upload of a photo."]
      ]},
      {ex:"Claim: “A new law bans dogs from all parks from next month.”\nStop: surprising and emotional, so check.\nInvestigate: the post is from a page created last week.\nFind: no news coverage; the council’s website lists a proposal to require leads in two parks.\nTrace: the original is a council consultation document.\nVerdict: misleading; a limited proposal described as a total ban.", label:"Worked example (invented)"},
      "Each move is quick. The point is to spend your limited attention where it counts.",
      "Match the effort to the stakes. For a casual meme, Stop and a quick Find may be enough. For something you’ll cite, rely on or act on (a health decision, a donation, a big purchase), use all four moves."
     ],
     pro:[
      "SIFT deliberately emphasizes **context over close reading**. Rather than evaluating a piece of content in isolation, it asks how it fits in the wider information environment: who produced it, what the consensus is, and where it came from. That matches how professional fact-checkers work, and it scales: you can apply it to a tweet, a video, a statistic or an AI answer.",
      "Some finer points from Caulfield’s writing and practice:",
      {list:[
        "**“Find better coverage” often beats “investigate”.** If the claim is significant, you may not care about this source at all; find the best source on the claim and read that instead.",
        "**Trace carefully with quotes.** Search a distinctive phrase in quotation marks; quotes drift in wording and attribution as they spread.",
        "**Know your purpose.** Checking whether to share a meme needs less than checking a source for a report.",
        "**Expect “partly true”.** Many claims mix accurate and misleading elements; your verdict can say so."
      ]},
      "Caulfield and Wineburg later expanded these ideas in their book *Verified* (2023). SIFT also pairs well with AI tools: treat a chatbot answer as one more source, and run S, F and T on its key claims.",
      {tip:"Caulfield’s original SIFT post and the textbook are openly licensed (CC BY 4.0), so teachers can adapt them freely with attribution."}
     ]
    },
    related:["lateral-reading","fact-checkers","image-verification","ai-chatbot-accuracy"],
    read:[{book:"wlsf", where:"Part I, Chapter 2 “Four Moves” and Part III, Chapter 7 “Go Upstream to Find the Source”"}],
    sources:[{t:"Mike Caulfield: SIFT (The Four Moves), Hapgood, 2019", url:"https://hapgood.us/2019/06/19/sift-the-four-moves/"},{t:"Caulfield: Web Literacy for Student Fact-Checkers (open textbook)", url:"https://pressbooks.pub/webliteracy/"}], checked:"2026-11"},

   {id:"fact-checkers", title:"Fact-checking organizations", aka:["fact checks","IFCN","International Fact-Checking Network"], tags:["fact-checking"],
    summary:"Who professional fact-checkers are, what the IFCN Code of Principles requires, and how to use their work without over-trusting it.",
    levels:{
     starter:[
      "A [[fact-check]] tests a specific public claim against evidence and explains its verdict, with sources. Many countries have professional fact-checking organizations, and some news agencies run fact-checking teams.",
      "To find one, search the claim’s key words plus `fact check`. If a reliable fact-checker has already looked into it, you’ve saved yourself the work. This is what Caulfield calls “looking for previous work”.",
      "Fact-checkers can make mistakes, and they can only check a small share of claims. Use them as strong evidence, read their sources, and remember: no fact-check doesn’t mean “true”.",
      {key:"A good fact-check shows its working, so you can check it too."},
      "Examples include Full Fact in the UK, Africa Check, and Chequeado in Argentina; many countries and languages have their own. Reading two fact-checkers on the same claim is a good habit."
     ],
     builder:[
      "The **International Fact-Checking Network (IFCN)**, based at the Poynter Institute, runs a Code of Principles (launched in 2016) for fact-checking organizations. Signatories commit to:",
      {list:[
        "Non-partisanship and fairness",
        "Transparency of sources",
        "Transparency of funding and organization",
        "Transparency of methodology",
        "Open and honest corrections"
      ]},
      "Applicants are assessed by independent assessors with journalism experience in their region, and decisions are made by the IFCN’s advisory board. Signatories are assessed again regularly, and can be removed if they break the code.",
      "Examples of fact-checking organizations include Full Fact (UK), Africa Check, Chequeado (Argentina) and teams at international news agencies. Check an organization’s current status on the IFCN website rather than relying on any list, because status changes.",
      "Since 2025, Google no longer shows special highlighted fact-check boxes in its search results, so searching fact-checkers’ own sites, or adding `fact check` to your search, matters more.",
      "Reading a fact-check well: note exactly which claim was checked (wording matters), read the explanation rather than only the rating, and open at least one of the sources it cites. A fact-check that doesn’t show its sources deserves no more trust than any other unsupported claim. Fact-checks are also dated: a verdict can be updated when new evidence appears."
     ],
     pro:[
      "Fact-checking has strengths and real limits that professionals discuss openly:",
      {list:[
        "**Selection**: fact-checkers choose which claims to check. Transparent selection criteria (required by the IFCN code) let you judge whether coverage is balanced.",
        "**Verdict scales differ** between organizations (true/false, ratings, “missing context”). Read the explanation as well as the label.",
        "**Speed vs depth**: a fact-check can lag behind a viral claim by hours or days.",
        "**Reach**: corrections typically reach fewer people than the original claim.",
        "**Trust**: fact-checkers are criticized by people across the spectrum; the defense is transparency of sources and methods, which lets readers verify independently."
      ]},
      "The IFCN’s assessment process includes external review and an advisory board vote; applicants pay an application fee, with hardship waivers available. Signatory status signals commitment to the code; it doesn’t certify that every individual check is right.",
      "When two fact-checkers disagree, compare their sources and the exact wording of the claim each checked: they’re often checking slightly different versions.",
      {tip:"Fact-checks are excellent “previous work” for images: search the image’s description plus `fact check`, or reverse-search the image and look for fact-checking sites in the results."},
      "Platforms’ relationships with fact-checkers change. Some have paid fact-checkers to label or reduce the reach of false posts; others have moved toward notes written by users. Check a platform’s current policy rather than assuming a label (or its absence) means a post has been checked."
     ]
    },
    related:["sift-method","lateral-reading","image-verification"],
    read:[{book:"wlsf", where:"Part II “Look for Previous Work”, Chapters 4 “How to Use Previous Work” and 5 “Fact-checking Sites”"}],
    sources:[{t:"IFCN Code of Principles: application process", url:"https://ifcncodeofprinciples.poynter.org/process"},{t:"Full Fact: International Fact-Checking Network", url:"https://fullfact.org/about/international-fact-checking-network"},{t:"Poynter: Google removes ClaimReview fact-check snippets (2025)", url:"https://www.poynter.org/ifcn/2025/google-claimreview-fact-checks-snippets-removed/"}], checked:"2026-11"},

   {id:"using-wikipedia", title:"Using Wikipedia well", aka:["Wikipedia","encyclopedia","verifiability"], tags:["fact-checking","research"],
    summary:"How fact-checkers use Wikipedia: a fast starting point for who’s behind a source, with references to follow, and warning signs to watch.",
    levels:{
     starter:[
      "[[wikipedia|Wikipedia]] is a free online encyclopedia written and edited by volunteers. Anyone can edit it, which is why many people were told never to use it.",
      "Professional fact-checkers use it all the time, but as a **starting point**: a quick way to find out what an organization is, who funds it, or whether it has been in the news. Then they follow the references at the bottom of the article to the original sources.",
      "Watch for warning signs: boxes at the top saying the article needs more citations, and “citation needed” tags in the text.",
      {key:"Wikipedia is a great place to start and a poor place to stop."},
      "Think of it as a map rather than the territory: it shows you where the evidence is, and you then go and look at the evidence itself."
     ],
     builder:[
      "Wikipedia’s core content policies help explain both its strengths and its limits:",
      {list:[
        "**Verifiability**: material should be attributable to reliable, published sources, cited so readers can check them.",
        "**No original research**: editors summarize published sources rather than adding their own findings.",
        "**Neutral point of view**: significant views are represented in proportion to their coverage in reliable sources."
      ]},
      "How to use it well:",
      {ol:[
        "Read the opening summary for orientation.",
        "Scan for warning banners and “citation needed” tags.",
        "Follow the references for any claim that matters; cite those sources, not Wikipedia, in serious work.",
        "On disputed topics, open the **Talk** page (editors’ discussion) and the page history (recent changes). On a computer, the history is the **View history** tab. On the phone website, scroll to the bottom of the article and tap the line that starts **Last edited**."
      ]},
      "OpenStax’s *Workplace Software and Skills* notes that using Wikipedia as a primary research source is generally frowned upon. That matches the advice here: it’s tertiary, a map to sources rather than a source of final authority.",
      "For lateral reading about an organization, the most useful parts of an article are often the sections on history, funding, leadership and reception or controversies. A short article with few references, or one that reads like an ad, is itself a clue that little independent coverage exists. Wikipedia also exists in many languages; each edition is written separately, so coverage and quality differ between them.",
      "Remember that Wikipedia is a tertiary source: excellent for orientation, not a substitute for the evidence it cites."
     ],
     pro:[
      "Wikipedia’s reliability varies by article. Heavily watched articles on established topics are often accurate and quickly corrected; obscure articles, very recent events and topics with motivated editors (companies, public figures, contested histories) carry more risk. Edits can briefly introduce errors or vandalism before being reverted.",
      "Useful signals:",
      {list:[
        "**Reference quality**: are claims supported by reputable sources, or by press releases and the subject’s own site?",
        "**Edit history**: a burst of recent edits, or edit wars, suggests a contested topic.",
        "**Talk page**: shows disagreements, unresolved questions and past controversies.",
        "**Article assessment**: some articles are rated by editors (for example, “Good article” or “Featured article” badges) after review."
      ]},
      "For lateral reading, Wikipedia is especially useful for organizations: articles often have sections on funding, history, positions and controversies, each with citations you can check.",
      "Be aware of circular sourcing: a news article may have copied an unsourced Wikipedia claim, which Wikipedia then cites as its source. If several sources share identical wording, trace further upstream.",
      {tip:"Other language editions can be useful for local topics, and may cite local sources unavailable in English."},
      "Comparisons of Wikipedia with other reference works have reached different conclusions depending on the topic and method. The safest summary is that quality is uneven, so judge each article by its sourcing rather than by Wikipedia’s reputation in general."
     ]
    },
    related:["lateral-reading","evaluating-sources","sift-method"],
    read:[{book:"wlsf", where:"Part II, Chapter 6 “Wikipedia”"},{book:"wss", where:"Chapter 1, Section 1.3: “Conducting Business Research” (Wikipedia’s limits)"}],
    sources:[{t:"Caulfield: Web Literacy for Student Fact-Checkers (Chapter 6, Wikipedia)", url:"https://pressbooks.pub/webliteracy/"},{t:"OpenStax Workplace Software and Skills, 1.3 The Internet, Cloud Computing, and the Internet of Things", url:"https://openstax.org/books/workplace-software-skills/pages/1-3-the-internet-cloud-computing-and-the-internet-of-things"}], checked:"2026-11"},

   {id:"evaluating-sources", title:"Judging a source", aka:["credibility","primary and secondary sources","expertise","source evaluation"], tags:["research","fact-checking"],
    summary:"Primary, secondary and tertiary sources, and how to judge expertise, evidence and purpose.",
    levels:{
     starter:[
      "Three questions sort out most sources: **Who is behind it?** **What’s the evidence?** **What do other sources say?**",
      "It also helps to know how close a source is to the original:",
      {list:[
        "A [[primary-source|primary source]] is the original evidence: a study’s paper, a law’s text, a recording of a speech, a witness’s photo.",
        "A [[secondary-source|secondary source]] describes or analyzes primary sources: a news report about a study, a review, a history book.",
        "A tertiary source summarizes many others: encyclopedias, textbooks, guides."
      ]},
      "Use tertiary and secondary sources to understand a topic; go to the primary source to check a key claim.",
      {key:"Expertise is specific: an expert in one field isn’t automatically an expert in another."},
      "These checks take minutes, not hours, and they get faster with practice."
     ],
     builder:[
      "**Expertise.** Does the person’s training or work match this topic? Do other experts treat them as an authority? Are they speaking for an organization with an interest in the answer?",
      "**Evidence.** Is any evidence offered? What kind: a personal story, a single study, a review of many studies, official statistics? Does it match the claim (a mouse study doesn’t show effects in people)?",
      "**Purpose.** Is the source trying to inform, persuade, sell or entertain? News, opinion, advocacy and advertising can all be useful, once you know which you’re reading.",
      "**Funding.** OpenStax’s *Workplace Software and Skills* suggests asking who the author is, who paid for the research, how current it is, and whether biases are visible. Funding doesn’t make work wrong, but it’s context.",
      {table:[
        ["Source","Strength","Watch for"],
        ["Official statistics agency","Large, methodical data","Definitions; what’s excluded"],
        ["Review of many studies","Weighs the whole evidence","Which studies were included"],
        ["Single new study","New evidence","Small samples; not yet replicated"],
        ["Advocacy group report","Clear argument","Selective evidence"],
        ["Company press release","Direct from the source","Promotional framing"]
      ]},
      "A practical routine: (1) Who is behind it? (2) What kind of source is it: primary, secondary or tertiary? (3) Does the author have relevant expertise? (4) What evidence is offered, and does it match the claim? (5) What do other reliable sources say? Five questions, a few minutes."
     ],
     pro:[
      "Professionals judge **claims** as well as sources. A generally reliable outlet can get a story wrong; a partisan source can report an accurate fact. So the question becomes: is this source reliable *for this particular claim*? A trade association may be authoritative on its industry’s sales figures and unreliable on the health effects of its products.",
      "Consensus matters. On questions where expert bodies broadly agree, a lone dissenter needs extraordinary evidence. But consensus can change with new evidence, and on open questions, honest sources say so. Signs of good-faith uncertainty: ranges rather than single numbers, stated limitations, corrections.",
      "Caulfield advises “choosing your experts first”: before looking at a debate, identify the recognized authorities (professional bodies, major research institutions, specialist reporters) so you can weigh the arguments against them.",
      {list:[
        "**Triangulate**: several *independent* sources agreeing is stronger than one. Check that they aren’t all repeating the same original.",
        "**Look for conflicts of interest** in disclosures, especially in health and product research.",
        "**Check dates**: guidance and data change. An accurate 2015 source may be outdated."
      ]},
      {tip:"When primary sources are technical, a careful secondary source written by a specialist journalist or a review by experts is often the best route to understanding. Then check one key point against the primary source."}
     ]
    },
    related:["lateral-reading","peer-review","news-opinion-sponsored","search-skills"],
    read:[{book:"wlsf", where:"Part IV, Chapters 23 “How to Think about Research”, 24 “Finding High Quality Secondary Sources” and 25 “Choosing Your Experts First”"},{book:"wss", where:"Chapter 1, Section 1.3: “Conducting Business Research”"}],
    sources:[{t:"OpenStax Workplace Software and Skills, 1.3 The Internet, Cloud Computing, and the Internet of Things", url:"https://openstax.org/books/workplace-software-skills/pages/1-3-the-internet-cloud-computing-and-the-internet-of-things"},{t:"Caulfield: Web Literacy for Student Fact-Checkers", url:"https://pressbooks.pub/webliteracy/"}], checked:"2026-11"},

   {id:"search-skills", title:"Search skills and operators", aka:["search operators","advanced search","site:","filetype:","quotation marks"], tags:["research","search"],
    summary:"Choosing good keywords and using operators (quotes, minus, site:, filetype:) that work in Google, Bing and DuckDuckGo today.",
    levels:{
     starter:[
      "A search engine matches your words to pages. Better words find better pages:",
      {list:[
        "Use the words an answer would contain.",
        "Be specific: names, places, dates, the kind of source you want.",
        "Phrase it neutrally: `coffee health effects evidence` rather than `why coffee is bad`."
      ]},
      "A few [[search-operator|search operators]] make searches precise:",
      {list:[
        "`\"exact phrase\"`: only pages with those words in that order.",
        "`-word`: leave out pages with that word.",
        "`site:who.int`: only pages from that site.",
        "`filetype:pdf`: only PDF files."
      ]},
      {key:"Ranking isn’t a truth score. Scan the results before you click."},
      "Search engines rank results using many signals, such as how well a page matches your words and how many other sites link to it. None of these measures truth, and ads can appear at the top. Read the web addresses before you click."
     ],
     builder:[
      "What each engine documents on its own help pages (checked 2026):",
      {table:[
        ["Engine","Documented operators","Notes"],
        ["Google","Quotes, minus, `site:`, `filetype:`, `before:`, `after:`","No space after the colon. Date operators use the date a page was last updated."],
        ["Bing","Quotes, `NOT` or minus, `+`, `OR`, `site:`, `filetype:`, `intitle:` and more","`NOT` and `OR` must be capitals."],
        ["DuckDuckGo","Quotes, minus, `site:`, `filetype:`, `intitle:`, `inurl:`","Some operators aren’t applied strictly; related results may appear."]
      ]},
      "Older guides list `+` and `~` for Google; its current help page doesn’t, so don’t rely on them there.",
      "Combine operators: `\"food storage\" guidance site:who.int filetype:pdf -recipe`. Search engines also have menus for filtering by date, region or type (often under **Tools** or a filter button).",
      "Searching for quotes: put a distinctive part of the quote in quotation marks. If it never appears before a certain date, or only on quote sites without a source, be suspicious of the attribution.",
      "Keywords matter more than operators. Use the vocabulary experts use (`hypertension` as well as `high blood pressure`), add the name of the kind of organization that would publish the answer, and change words rather than their order when results are poor. Neutral phrasing (`coffee health effects evidence`) avoids results that simply agree with a loaded question; Caulfield’s textbook calls this avoiding confirmation bias in searches."
     ],
     pro:[
      "Search results are personalized to a degree (language, location, sometimes history) and shift over time, so two people may see different results. For research you need to repeat, record the exact query, engine and date.",
      "Advanced moves:",
      {list:[
        "**Domain-wide searches**: `site:ac.uk` or `site:edu` for universities, `site:gov.uk` for UK government. These limit by domain ending; they don’t vouch for every page.",
        "**Excluding a site**: `-site:example.com` removes one site (documented by DuckDuckGo; also widely used in Google).",
        "**Finding original documents**: `filetype:pdf` plus an organization’s domain often surfaces reports and data tables.",
        "**Specialized engines**: scholarly search engines and library catalogs for research articles; news archives for older reporting; official statistics sites for data."
      ]},
      "Search engines increasingly show AI-written summaries above the links. Treat them like any chatbot answer: a starting point whose claims need checking against the linked sources.",
      "Operators change without much notice. When one seems ignored, check the engine’s help page rather than assuming you typed it wrong, or try another engine.",
      {tip:"Search for the absence of evidence too: if a dramatic claim appears only on one site and nowhere reputable, that’s informative."},
      "Engines also differ in what they record about you: some personalize results using your account history, others say they don’t track searches. Unit 5 covers privacy settings. For sensitive searches, that difference may matter as much as result quality."
     ]
    },
    related:["evaluating-sources","lateral-reading","ai-chatbot-accuracy"],
    read:[{book:"wss", where:"Chapter 1, Section 1.3: “Using the Internet” and “Conducting Effective Searches”"},{book:"wlsf", where:"“Avoiding Confirmation Bias in Searches” (Chapter 42 in the online edition)"}],
    sources:[{t:"Google Search Help: Refine Google searches", url:"https://support.google.com/websearch/answer/2466433"},{t:"Microsoft Support: Advanced search options (Bing)", url:"https://support.microsoft.com/en-us/bing/advanced-search-options"},{t:"DuckDuckGo Help: Search syntax", url:"https://duckduckgo.com/duckduckgo-help-pages/results/syntax"}], checked:"2026-11"},

   {id:"peer-review", title:"Peer review and scientific publishing", aka:["peer-reviewed","preprints","retractions","predatory journals"], tags:["research","science"],
    summary:"How journals check research before publishing, what that does and doesn’t guarantee, and the traps: preprints, retractions and predatory journals.",
    levels:{
     starter:[
      "[[peer-review|Peer review]] is how most academic journals decide what to publish. Before a study appears, the journal’s editor sends it to other experts in the same field. They check the methods and reasoning and recommend publishing, revising or rejecting it.",
      "Think of it as a quality inspection, not a guarantee. Inspectors catch many problems, but not all, and a product that passes can still turn out to have flaws later.",
      "So “peer-reviewed” is a good sign. “One peer-reviewed study proves…” is still an overstatement: science becomes reliable when results are repeated by others.",
      {key:"Peer review is a filter for quality, not a stamp of truth."},
      "Two useful words: a **preprint** is a paper shared before review, and a **retracted** paper has been withdrawn after serious problems were found."
     ],
     builder:[
      "According to the University of California Museum of Paleontology’s *Understanding Science* site, the process runs roughly: submission to a journal; the editor sends it to reviewers in the field; reviewers give feedback and a recommendation; authors revise and resubmit; only work meeting scientific standards is published. It’s competitive and slow, frequently taking more than a year from submission to publication.",
      "Peer-reviewed work, as that site says, “isn’t necessarily correct or conclusive”. It meets the standards of science, and then the real testing starts: other researchers build on it, challenge it and try to replicate it.",
      {table:[
        ["Term","Meaning","What it means for you"],
        ["Preprint","Posted publicly before peer review","Early and unchecked; treat as provisional"],
        ["Peer-reviewed article","Checked by experts before publication","A good sign; still one piece of evidence"],
        ["Review or meta-analysis","Combines many studies","Often the best summary of the evidence"],
        ["Retraction","Withdrawn after serious problems are found","Don’t rely on it, even if it still circulates"]
      ]},
      "How to recognize a peer-reviewed article: it appears in a scholarly journal, usually shows when it was received and accepted, has an abstract and a reference list, and the journal describes its review process on its website. Library databases and scholarly search engines often let you filter for peer-reviewed sources. For everyday decisions, systematic reviews and statements by expert bodies summarize many peer-reviewed studies at once."
     ],
     pro:[
      "Peer review has known weaknesses. Reviewers usually don’t have the raw data or rerun analyses, so fraud and subtle statistical errors can slip through. Reviewer quality varies. Positive, surprising results are more likely to be published than null results (publication bias), which can skew the overall literature. Replication efforts in several fields have found that some published findings don’t hold up.",
      "**Predatory journals** exploit the label. They charge publication fees while doing little or no real review, often use names similar to respected journals, and send mass email invitations. Caulfield’s textbook calls their methods “stupid journal tricks”. Checks: is the journal indexed in recognized databases? Do established researchers in the field publish there? What do independent sources say about the publisher?",
      "**Preprints** are legitimate and valuable, especially in fast-moving fields, but news coverage sometimes reports them as established findings. Look for the word “preprint” or the name of a preprint server, and check later whether a reviewed version appeared and what changed.",
      "**Retractions** don’t always reach everyone who read or cited the original. Journal pages normally show a retraction notice; searching the title with the word `retraction` is a quick check for an influential paper.",
      {tip:"For everyday decisions, prefer conclusions from expert bodies and systematic reviews over a single new study, however exciting the headline."}
     ]
    },
    related:["evaluating-sources","misleading-numbers","news-opinion-sponsored"],
    read:[{book:"wlsf", where:"Part IV, Chapters 20 “Stupid Journal Tricks” and 21 “Finding a Journal’s Impact Factor”"}],
    sources:[{t:"Understanding Science (UC Museum of Paleontology): Scrutinizing science: Peer review", url:"https://undsci.berkeley.edu/understanding-science-101/how-science-works/scrutinizing-science-peer-review/"}], checked:"2026-11"},

   {id:"news-opinion-sponsored", title:"News, opinion and sponsored content", aka:["native advertising","advertorial","editorial","press release","partner content"], tags:["media","fact-checking"],
    summary:"Telling news reports, analysis, opinion and paid content apart, even when they share a page and a design.",
    levels:{
     starter:[
      "One news website can contain several very different kinds of writing:",
      {list:[
        "**News reports** tell you what happened, with sources.",
        "**Analysis** explains why it happened or what it means.",
        "**Opinion** argues for a view (columns, editorials, comment pieces).",
        "[[sponsored-content|Sponsored content]] is advertising paid for by a company, made to look like an article."
      ]},
      "All can be useful, but they do different jobs. An opinion piece shows you an argument, not proof that something happened. Sponsored content wants to sell you something.",
      {key:"Find the label before you trust the content. It’s often small, near the headline."},
      "Labels to look for include “Opinion”, “Comment”, “Analysis”, “Sponsored”, “Partner content” and “Advertisement”. On social media, look for “Ad” or “Paid partnership”.",
      "Mixing them up is one of the easiest ways to be misled: an opinion can feel like a report if you miss the small label at the top."
     ],
     builder:[
      {table:[
        ["Type","Common labels"],
        ["News","News, a reporter’s byline, dateline, “reporting by”"],
        ["Analysis","Analysis, explainer, “what we know”, “fact check”"],
        ["Opinion","Opinion, comment, column, editorial, “view”, letters"],
        ["Sponsored","Sponsored, paid post, partner content, “in association with”, advertisement, promoted"]
      ]},
      "Other places to look: the section name in the address (`/opinion/`, `/sponsored/`), a different font or background color, a disclosure line at the top or bottom, or the author being described as a “partner” or “contributor”.",
      "**Press releases** are an organization’s own announcement. News sites sometimes reprint them with few changes. If several outlets share identical sentences, trace them upstream: you may find the press release.",
      "**Syndication** means the same article appears on many sites. Check the original publisher, which may be more or less reliable than the site you’re reading.",
      "A quick routine for any article: (1) find the label; (2) find the author and read laterally about them if they’re unfamiliar; (3) check whether claims are attributed to named sources; (4) look for links to primary documents; (5) ask what the piece wants from you. Reputable outlets publish their editorial standards and corrections policies, which explain how they keep news, opinion and advertising apart. Influencer posts can be ads too; disclosure rules and enforcement differ between countries."
     ],
     pro:[
      "Native advertising works precisely because it borrows the trust readers give to editorial content. Labeling rules exist in many countries, but labels vary and can be subtle. On social media, influencer posts may carry “paid partnership” or “ad” tags, or none at all.",
      "Opinion is not the problem; confusion is. Strong news organizations separate news and opinion staff and label clearly. When opinion is presented in a news format, or a news report uses loaded language (“slammed”, “destroyed”), the line blurs.",
      "Practical tests:",
      {list:[
        "**Purpose**: what does this piece want me to do: understand, agree, or buy?",
        "**Sourcing**: does it name sources and link to evidence, or rely on assertion?",
        "**Balance**: for news, are relevant parties given a chance to respond?",
        "**Corrections**: does the outlet publish corrections openly? That’s a mark of a trustworthy news source."
      ]},
      {tip:"Caulfield’s textbook includes a short activity on spotting sponsored content; it’s a good way to train your eye."},
      "Ownership is useful context. Knowing who owns an outlet (a public broadcaster, a private company, a non-profit, a political organization) helps you interpret its choices, though ownership alone doesn’t determine accuracy. Lateral reading about the outlet itself quickly tells you this. Outlets with named reporters, published standards and a visible corrections record have more to lose from getting things wrong."
     ]
    },
    related:["evaluating-sources","lateral-reading","peer-review"],
    read:[{book:"wlsf", where:"Part III, Chapters 8 “Identifying Sponsored Content”, 9 “Activity: Spot Sponsored Content” and 10 “Understanding Syndication”; Part IV, Chapters 26–27 on news sources"}],
    sources:[{t:"Caulfield: Web Literacy for Student Fact-Checkers", url:"https://pressbooks.pub/webliteracy/"}], checked:"2026-11"},

   {id:"image-verification", title:"Checking images and videos", aka:["reverse image search","Google Lens","TinEye","Bing Visual Search","false context","cheapfakes"], tags:["fact-checking","images"],
    summary:"Using reverse image search and context clues to find where and when an image or video first appeared.",
    levels:{
     starter:[
      "Most misleading pictures are real photos with a false caption: an old flood shared as today’s, a different city, a different event. A photo can show that a scene existed; on its own it can’t prove where, when or why.",
      "A [[reverse-image-search|reverse image search]] lets you search with a picture instead of words. It finds matching and similar images across the web. If a “breaking news” photo appears on sites from years ago, the caption is wrong.",
      "Tools include Google Lens (or Google Images’ **Search by image**), Bing Visual Search and TinEye. Try more than one.",
      {key:"Separate what the image shows from what the caption claims, then check the claims."},
      "For a video, take a screenshot of a clear, distinctive frame and search with that."
     ],
     builder:[
      {table:[
        ["Tool","How","Useful feature"],
        ["Google","**Search by image** on google.com; in Chrome right-click an image → **Search with Google Lens**; on phones, the Lens icon in the Google app","Broad coverage; pages using the image"],
        ["Bing Visual Search","Bing Images → camera icon","Different index; a second opinion"],
        ["TinEye","Upload or paste a link at tineye.com","Sort by **Oldest**, **Most changed**, **Biggest image**"]
      ]},
      "Method:",
      {ol:[
        "Write down what the caption claims (where, when, what, who).",
        "Search with two tools; for video, screenshot a clear frame.",
        "Find the earliest copy and its original caption; look for uncropped, larger versions.",
        "Check context clues: signs, languages, landmarks, weather, shadows.",
        "Look for independent coverage of the claimed event.",
        "Conclude: confirmed, false context, manipulated, or unverified."
      ]},
      "No matches doesn’t mean genuine: the image may be new, private or heavily cropped.",
      "What the results can tell you: if the earliest copy is older than the claimed event, the caption is wrong. If it first appeared on a stock-photo site, an artist’s portfolio or an AI art account, the image may be staged, illustrative or generated. If copies are cropped differently, look for the widest one, which may show context that was cut out. Keep notes with links and dates, so you can show your working if you correct someone."
     ],
     pro:[
      "Professionals combine several techniques:",
      {list:[
        "**Geolocation**: matching landmarks, terrain and street furniture with maps and street-level imagery.",
        "**Chronolocation**: estimating time from shadows, weather records, seasonal vegetation, or events visible in the scene.",
        "**Account forensics**: when the uploader’s account was created, what else it posts, whether it plausibly was there.",
        "**Metadata**: camera and date information in the original file can be a clue, but many platforms strip it and it can be edited."
      ]},
      "Search indexes differ, and coverage is uneven across countries and languages, so results from one tool are never complete. TinEye states that it does not save the images people search with; other services have their own policies, so avoid uploading private images.",
      "For video, sequences are often reused across events. Search several frames, especially distinctive ones, and check audio separately: audio can be added to unrelated footage.",
      "Caulfield’s textbook also suggests filtering search results by time and place to find the original, and treating viral content as something to trace upstream rather than judge on sight.",
      {tip:"Search the image description plus `fact check`: recycled hoax images are often already debunked."},
      "Web archives, such as the Internet Archive’s Wayback Machine, can show what a page looked like when an image was first posted, even if the page has since changed or been deleted. Caulfield’s textbook has a chapter on using it to check page changes."
     ]
    },
    related:["ai-generated-content","sift-method","fact-checkers","misinformation-types"],
    read:[{book:"wlsf", where:"Part III, Chapters 11–15 (“Tracking the Source of Viral Content” to “Activity: Trace Viral Photos Upstream”)"}],
    sources:[{t:"Google Search Help: Search with an image on Google", url:"https://support.google.com/websearch/answer/1325808"},{t:"Microsoft Support: Using Bing Visual Search", url:"https://support.microsoft.com/en-us/bing/using-bing-visual-search"},{t:"TinEye: How to use TinEye to search for an image", url:"https://blog.tineye.com/how-to-use-tineye-search/"}], checked:"2026-11"},

   {id:"ai-generated-content", title:"AI-generated images, video and audio", aka:["deepfakes","voice clones","content credentials","C2PA","watermarks","SynthID","synthetic media"], tags:["AI","images","fact-checking"],
    summary:"What deepfakes and voice clones are, why spotting them by eye or detector is unreliable, and what content credentials and watermarks can and can’t tell you.",
    levels:{
     starter:[
      "[[generative-ai|Generative AI]] tools can create realistic images, video, voices and text from a short description. A [[deepfake-video|deepfake]] uses AI to make a real person appear to say or do something they didn’t; a voice clone imitates someone’s voice.",
      "Old tips like “count the fingers” are less useful every year, because the tools keep improving. Online AI detectors also make many mistakes.",
      "What works better is the same as for any claim: find the original source, look for reliable coverage, and for calls or messages asking for money, **check with the person through a channel you already trust**.",
      {key:"Finding a glitch can show something is fake. Finding no glitch proves nothing."},
      "Some files carry Content Credentials, a signed record of how they were made. When present, they’re useful evidence; when absent, that tells you very little, because most files don’t have them."
     ],
     builder:[
      "**Detection is unreliable.** NIST’s 2024 review (*NIST AI 100-4*) found that synthetic-content detectors can have substantial error rates, especially on content from generators they weren’t trained on, or after compression and resizing, and that text detectors have wrongly flagged non-native English writing as AI-made.",
      "**Provenance** takes a different approach: record a file’s origin when it’s made. The Coalition for Content Provenance and Authenticity (C2PA) publishes an open standard for [[content-credentials|Content Credentials]]: a signed record of what made a file (camera, app or AI tool), when, and what edits followed. Some devices and services now support it, such as Google’s Pixel 10 camera (2025), Sony’s camera verification service for news photographers, some AI image generators, and Google Photos’ **How this was made** panel.",
      "**Watermarks** are hidden signals embedded in AI output, such as Google DeepMind’s SynthID.",
      "**Limits.** Most images have no credentials; screenshots and many uploads strip them; Google says credentials alone don’t establish whether media is real or fake. NIST notes that watermarks can often be removed, and some can be spoofed.",
      "A practical routine for a suspicious image or clip: trace it to the earliest source; check for credentials if your tools support them; look for independent coverage; treat detector scores as weak hints; and if it asks you to do something urgent (pay, share, panic), verify through a trusted channel first."
     ],
     pro:[
      "Threats include voice-clone fraud (family-emergency and executive-impersonation scams), fake endorsements in investment scams, non-consensual intimate imagery, and fabricated clips of public figures. A further effect is the **liar’s dividend**: when fakes are common, genuine recordings can be dismissed as fake.",
      "Content Credentials are cryptographically signed, so tampering with the record is detectable, but signing proves only who made a claim about the content, not that the scene was real. The ecosystem has had security problems: in 2025 one camera maker suspended its credentials feature after a vulnerability allowed unauthentic images to carry valid signatures. Credentials also depend on every app in the chain preserving them.",
      "NIST’s review notes that metadata can be stripped altogether, that the accuracy of signed claims is typically not verifiable even cryptographically, and that watermarks can sometimes be spoofed (faked). Its overall view is that provenance, watermarking and detection each help but none is sufficient alone.",
      "Practical approach:",
      {list:[
        "Treat credentials as **positive evidence when present**, and their absence as neutral.",
        "Use SIFT on the content’s claims, whatever the technology says.",
        "For personal requests, verify out of band: call back on a known number; some families and teams agree on a code word."
      ]},
      {tip:"The US FTC’s advice for family-emergency calls: question the emergency and check with the person, or another relative, on a number you know."}
     ]
    },
    related:["image-verification","ai-chatbot-accuracy","social-engineering"],
    sources:[{t:"NIST AI 100-4: Reducing Risks Posed by Synthetic Content (2024)", url:"https://nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content"},{t:"Google Photos Help: How Google Photos helps you identify how photos were made", url:"https://support.google.com/photos/answer/16496549?hl=en"},{t:"FTC: Family emergency scams", url:"https://consumer.ftc.gov/scams/family-emergency-scams"}], checked:"2026-11"},

   {id:"ai-chatbot-accuracy", title:"How accurate are AI chatbots?", aka:["hallucination","confabulation","large language models","AI answers","AI overviews"], tags:["AI","fact-checking"],
    summary:"Why fluent AI answers can be wrong, what “hallucination” means, real examples, and a routine for checking AI answers.",
    levels:{
     starter:[
      "AI chatbots are built on [[large-language-model|large language models]]: programs trained on huge amounts of text to predict which word is likely to come next. That makes them fluent and often helpful.",
      "But fluent isn’t the same as checked. Chatbots sometimes produce confident, specific, false statements, including made-up quotes, statistics and references. This is called a [[hallucination]].",
      "Use them as a first draft or a brainstorming partner. For anything that matters, open the sources and check each key claim yourself. Asking the chatbot “are you sure?” is not a check.",
      {key:"Treat every fact, number, quote and reference from an AI tool as a claim to verify."},
      "The same applies to AI-written summaries shown at the top of some search results: read the links underneath to check them."
     ],
     builder:[
      "NIST’s *Generative AI Profile* (NIST AI 600-1, July 2024) calls the problem **confabulation**: “the production of confidently stated but erroneous or false content”, known colloquially as hallucinations or fabrications. It links it to how the models are trained, by predicting the next word.",
      "Two documented examples:",
      {list:[
        "**Invented case law (2023).** In the US case *Mata v. Avianca*, a federal judge in New York fined two lawyers and their firm $5,000 after they filed a brief citing non-existent cases generated by ChatGPT. When asked whether the cases were real, the chatbot had said they were.",
        "**News answers (2025).** A study coordinated by the European Broadcasting Union and led by the BBC, with 22 public broadcasters in 18 countries, assessed over 3,000 answers from four AI assistants: 45% had at least one significant issue, 31% serious sourcing problems and 20% major accuracy problems."
      ]},
      {ol:[
        "Ask for sources, then open them.",
        "Check references by searching exact titles in quotation marks or in a library catalog.",
        "Check quotes, numbers, dates and names separately.",
        "Read laterally and find better coverage.",
        "Don’t paste private information into the tool."
      ]},
      "The safest uses are those where you can check the result yourself: explaining a concept you then read about, suggesting search terms, or summarizing a document you have in front of you. The riskiest are questions whose answers you can’t easily verify."
     ],
     pro:[
      "Why do models confabulate? Training rewards producing plausible continuations of text, not stating uncertainty. When the model lacks reliable information, a plausible-sounding answer can still be its most likely output. Retrieval (letting the model search the web or documents) reduces but doesn’t eliminate errors: the model can misread, merge or misattribute what it retrieved, and the EBU/BBC study found sourcing to be the most common problem.",
      "Risk is higher for: precise citations and quotes; numbers and dates; niche topics with little training data; recent events beyond the training data; and questions that presuppose something false (“Why did X happen?” when it didn’t). Phrasing a question neutrally helps, as with search.",
      "AI summaries in search engines carry the same risks, compressed into a confident paragraph above the links. The links beneath are your route to checking.",
      "Responsible use in study and work:",
      {list:[
        "Follow your school’s or employer’s rules on AI use and disclosure.",
        "Keep the sources you actually checked; cite those, not the chatbot, for factual claims.",
        "For high-stakes topics (health, law, money), use AI to prepare questions for a qualified person, not to replace them."
      ]},
      {tip:"A fabricated reference often has a real-sounding journal and real authors who work in the field. Searching the exact title is the fastest test."}
     ]
    },
    related:["sift-method","search-skills","ai-generated-content"],
    sources:[{t:"NIST AI 600-1: Generative Artificial Intelligence Profile (2024)", url:"https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence"},{t:"VRT: EBU/BBC study shows AI assistants misrepresent news content 45% of the time (2025)", url:"https://communication.vrt.be/largest-study-of-its-kind-shows-ai-assistants-misrepresent-news-content-45-of-the-time-regardless-of-language-or-territory"},{t:"LawSites: Court imposes sanctions on lawyers who filed bogus cases (Mata v. Avianca, 2023)", url:"https://www.lawnext.com/2023/06/court-imposes-sanctions-on-lawyers-who-filed-bogus-cases-after-relying-on-chatgpt-for-legal-research.html"}], checked:"2026-11"},

   {id:"misleading-numbers", title:"Numbers and charts that mislead", aka:["cherry-picking","percentage points","relative risk","absolute risk","truncated axis","misleading charts"], tags:["numbers","data","fact-checking"],
    summary:"Cherry-picking, percent vs percentage points, relative vs absolute risk, truncated axes and correlation claims: how true numbers give false impressions.",
    levels:{
     starter:[
      "Most misleading statistics use real numbers, chosen or shown in a way that gives the wrong impression. Ask:",
      {list:[
        "**Compared with what?** and **out of how many?**",
        "**Since when?** A chosen start date can make any trend look up or down. Picking only helpful data is [[cherry-picking]].",
        "**Percent or percentage points?** From 4% to 5% is 1 [[percentage-point|percentage point]], or a 25% increase.",
        "**Where does the chart’s axis start?** A bar chart that doesn’t start at zero (a [[truncated-axis|truncated axis]]) exaggerates differences."
      ]},
      {key:"A big relative change in a small number is still a small number."},
      "None of this needs advanced math. It needs the habit of asking what a number is being compared with.",
      "Example: “Café sales up 50% since March!” sounds impressive, until you learn the café was closed for repairs for half of March."
     ],
     builder:[
      {h:"Relative vs absolute risk"},
      "If a risk goes from 1 in 10,000 to 2 in 10,000, the relative risk has doubled (“100% higher”), but the absolute increase is 1 extra case per 10,000 people (0.01 percentage points). Both are true; only the absolute figure shows how much it matters to an individual.",
      {h:"Charts"},
      "The UK Office for National Statistics’ chart guidance says bar charts should always start at zero, because readers compare bar lengths. Line charts can start above zero if needed to show a trend, with clearly labeled axes. Also watch for missing units, uneven time steps, dual axes, 3D effects and cumulative totals presented as growth.",
      {h:"Correlation claims"},
      "A [[correlation-claim|correlation claim]] says two things move together. The Australian Bureau of Statistics’ example: ice cream and sunscreen sales rise and fall together because both follow hot weather, not because one causes the other. Look for third factors, reversed direction and chance.",
      "A quick routine for any statistic: find the original source; check the definitions (what exactly was counted); note the period and starting point; turn relative changes into absolute ones; compare with a sensible baseline (the same month last year, a rate per person); and read a chart’s labels before its message.",
      "Correlation claims hide in everyday words: “linked to”, “associated with” and “tied to” usually describe a correlation, while “causes” and “prevents” claim more."
     ],
     pro:[
      "Further traps:",
      {list:[
        "**Base rate neglect**: a test that is “99% accurate” for a rare condition can still produce more false alarms than true cases.",
        "**Survivorship bias**: studying only successes (businesses still open, apps still popular) hides the failures.",
        "**Averages hiding spread**: a mean can be pulled by a few extreme values; a median may represent a typical case better.",
        "**Changing definitions**: a jump may reflect a new way of counting rather than a real change. Official statistics publish notes on methods; read them.",
        "**Per-capita vs totals**: larger places have larger totals; compare rates per person."
      ]},
      "Reading a chart professionally means reading its metadata first: title, units, axis ranges, data source, period, and any notes on method. Then ask what the chart doesn’t show.",
      "These ideas are covered in depth in Track 3 (Data Literacy); for causation in research, see {{correlation-causation}}.",
      {tip:"Rewrite a statistic in plain words: “Out of every 10,000 people, about 1 more would be affected.” If it no longer sounds dramatic, the original framing was doing the work."},
      "Also watch the denominator: “1,000 cases” means something very different in a town of 50,000 people and a country of 50 million. Rates per 100,000 people make fair comparisons between places of different sizes possible."
     ]
    },
    related:["correlation-causation","evaluating-sources","peer-review"],
    sources:[{t:"ONS Service Manual: Axes and gridlines (data visualization)", url:"https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines"},{t:"Australian Bureau of Statistics: Correlation and causation", url:"https://www.abs.gov.au/statistics/understanding-statistics/statistical-terms-and-concepts/correlation-and-causation"}], checked:"2026-11"},

   {id:"sharing-responsibly", title:"Sharing responsibly and correcting kindly", aka:["pause before sharing","correcting misinformation","talking to family about misinformation"], tags:["misinformation","wellbeing"],
    summary:"Habits for the moment before you share, how to correct your own mistakes, and how to respond kindly when someone you know shares something false.",
    levels:{
     starter:[
      "Most false information spreads through ordinary people trying to help, warn or amuse others. The moment before you tap Share is where you can make a difference.",
      {list:[
        "**Pause**, especially if you feel a strong emotion or the post says “share before it’s deleted”.",
        "**If you can’t check it, don’t share it as true.** Say it’s unverified, or don’t share.",
        "**Share the best source**, not a screenshot.",
        "**If you got it wrong, say so**: delete or edit, and post a correction."
      ]},
      {key:"Correcting yourself openly isn’t embarrassing; it’s what trustworthy people and newsrooms do."},
      "When someone you know shares something false, a private, friendly message with a better source usually works better than a public correction.",
      "Small habits add up: if each person who passes something on checks first, false stories run out of road much sooner."
     ],
     builder:[
      "When a friend or relative shares something false, how you respond affects whether they listen. Public shaming tends to make people defensive. Approaches that tend to work better:",
      {list:[
        "**Go private** where you can: a direct message rather than a public reply.",
        "**Start from shared values**: “I saw this too and wanted to check it, because I care about this as well.”",
        "**Focus on the claim**, not their intelligence.",
        "**Offer a better source**, ideally one they already respect.",
        "**Ask genuine questions**: “Where did this come from? I couldn’t find it anywhere else.”",
        "**Keep it short.** One clear link beats ten."
      ]},
      "In group chats, a calm reply with a source can help others who were silently unsure, even if the original sharer doesn’t change their mind.",
      "Look after yourself too: you don’t have to correct everything. Muting a draining group or stepping away for a while is reasonable.",
      "If you correct someone in public, for example in a community group, keep it about the information: “This photo is from 2016, in another country; here’s the original.” Avoid repeating the false claim in big letters or reposting the false image. And when you share news yourself, include where it came from, so others can check it too."
     ],
     pro:[
      "Fact-checkers and educators have learned some lessons about corrections:",
      {list:[
        "**Lead with the accurate information**, not the myth, so the correct version is what sticks; mention the false claim once, clearly labeled.",
        "**Explain why the false version is wrong** (for example, “the photo is from 2016, in another country”). An explanation is easier to remember than a bare “false”.",
        "**Mind the format**: forwarding a false image with “FAKE” written above it can still spread the image. A link to a fact-check, or a description, may be better.",
        "**Respect identity**: people resist corrections that feel like attacks on their group. Neutral, specific, non-judgmental language helps."
      ]},
      "For communities and organizations (a club, a school, a workplace channel), a simple shared norm helps: share sources with claims, label opinions and rumors, and correct visibly when something was wrong. Moderators can pin reliable sources during fast-moving events.",
      {tip:"Model the behavior: when you share news, include where it came from. People copy what they see others do."},
      "Research on corrections is broadly encouraging: corrections usually reduce belief in a false claim, and the feared “backfire effect” (a correction making belief stronger) appears to be uncommon. Effects can fade over time, though, so repeating accurate information and giving an alternative explanation of what really happened both help."
     ]
    },
    related:["why-misinformation-spreads","sift-method","fact-checkers"],
    read:[{book:"wlsf", where:"Part I, Chapter 3 “Building a Fact-Checking Habit by Checking Your Emotions”"}],
    sources:[{t:"MIT Sloan: Study: False news spreads faster than the truth", url:"https://mitsloan.mit.edu/ideas-made-to-matter/study-false-news-spreads-faster-truth"},{t:"Caulfield: SIFT (The Four Moves)", url:"https://hapgood.us/2019/06/19/sift-the-four-moves/"}], checked:"2026-11"}
  ],
  terms:[
   {id:"misinformation", term:"Misinformation", def:"False or misleading information shared without intending harm, usually by someone who believes it.", codex:"misinformation-types"},
   {id:"disinformation", term:"Disinformation", def:"False information created or shared deliberately to deceive or cause harm.", codex:"misinformation-types"},
   {id:"malinformation", term:"Malinformation", def:"True information used to cause harm, such as publishing someone’s private address or a genuine private message to harass them.", codex:"misinformation-types"},
   {id:"satire", term:"Satire", def:"Humor that exaggerates or invents to make a point. Not meant to deceive, but it can fool people once shared without its original context.", codex:"misinformation-types"},
   {id:"clickbait", term:"Clickbait", def:"A headline or thumbnail designed to make you click, often by exaggerating or teasing what the content actually says.", codex:"misinformation-types"},
   {id:"false-context", term:"False context", def:"Genuine content (a real photo, video or quote) shared with the wrong date, place or story attached.", codex:"misinformation-types"},
   {id:"imposter-content", term:"Imposter content", def:"Content that pretends to come from a genuine source, for example using a real organization’s name or logo.", codex:"misinformation-types"},
   {id:"recommendation-algorithm", term:"Recommendation algorithm", def:"The automatic rules a platform uses to choose and order what appears in your feed, often based on what people react to.", codex:"why-misinformation-spreads"},
   {id:"social-bot", term:"Bot (social media)", def:"An account run by a computer program instead of a person. Bots can post and share automatically.", codex:"why-misinformation-spreads"},
   {id:"illusory-truth-effect", term:"Illusory truth effect", def:"Hearing a claim again and again makes it feel familiar, and familiar claims feel truer, even when we know they are false.", codex:"why-misinformation-spreads"},
   {id:"confirmation-bias", term:"Confirmation bias", def:"Everyone’s tendency to notice, believe and remember information that fits what they already think, and to check it less carefully.", codex:"why-misinformation-spreads"},
   {id:"filter-bubble", term:"Filter bubble", def:"The idea that personalization by algorithms hides views different from yours. Research on news suggests it’s weaker than often claimed.", codex:"why-misinformation-spreads"},
   {id:"echo-chamber", term:"Echo chamber", def:"A space where people mostly hear views like their own repeated back to them, often because of their own choices of sources.", codex:"why-misinformation-spreads"},
   {id:"lateral-reading", term:"Lateral reading", def:"Checking an unfamiliar source by leaving it and searching what independent sources say about it, in new tabs.", codex:"lateral-reading"},
   {id:"click-restraint", term:"Click restraint", def:"Scanning a whole page of search results before choosing what to open, instead of clicking the first link.", codex:"lateral-reading"},
   {id:"sift", term:"SIFT", def:"Mike Caulfield’s four quick checking moves: Stop, Investigate the source, Find better coverage, Trace claims to the original.", codex:"sift-method"},
   {id:"fact-check", term:"Fact-check", def:"An article that tests a specific public claim against evidence, explains a verdict and shows its sources.", codex:"fact-checkers"},
   {id:"wikipedia", term:"Wikipedia", def:"A free online encyclopedia written by volunteers. Best used as a quick starting point whose cited sources you then follow.", codex:"using-wikipedia"},
   {id:"cheapfake", term:"Cheapfake", def:"Media made misleading with simple methods rather than AI: a wrong caption, cropping, or slowing down or speeding up a video.", codex:"image-verification"},
   {id:"reverse-image-search", term:"Reverse image search", def:"Searching with a picture instead of words, to find where else it appears online and when it first appeared.", codex:"image-verification"},
   {id:"generative-ai", term:"Generative AI", def:"AI tools that create new text, images, audio or video from a prompt, such as chatbots and image generators.", codex:"ai-generated-content"},
   {id:"deepfake-video", term:"Deepfake (video and images)", def:"Video, audio or images made or altered with AI to show a real person doing or saying something they didn’t.", codex:"ai-generated-content"},
   {id:"provenance", term:"Provenance", def:"The record of where something came from and what has happened to it since, like a history of ownership for a painting.", codex:"ai-generated-content"},
   {id:"digital-signature", term:"Digital signature", def:"A code added to a file or record that works like a wax seal: if anyone changes the content, the seal breaks and apps can tell.", codex:"ai-generated-content"},
   {id:"voice-clone", term:"Voice clone", def:"A copy of a real person’s voice made with AI from a short recording. Scammers use voice clones in fake emergency calls.", codex:"ai-generated-content"},
   {id:"content-credentials", term:"Content Credentials", def:"A tamper-evident label that can travel with a photo or video and shows what made it, when, and what edits followed. If anyone changes the label, apps can tell.", codex:"ai-generated-content"},
   {id:"ai-watermark", term:"AI watermark", def:"A hidden signal embedded in AI-generated content to mark its origin. Useful when present, but often removable.", codex:"ai-generated-content"},
   {id:"search-operator", term:"Search operator", def:"A symbol or word that gives a search engine a precise instruction, such as quotation marks, a minus sign, `site:` or `filetype:`.", codex:"search-skills"},
   {id:"primary-source", term:"Primary source", def:"Original evidence: a study’s paper and data, a law’s text, a speech recording, a witness’s photo, an official statistics release.", codex:"evaluating-sources"},
   {id:"secondary-source", term:"Secondary source", def:"A source that describes, analyzes or interprets primary sources, such as a news report about a study or a review article.", codex:"evaluating-sources"},
   {id:"peer-review", term:"Peer review", def:"Checking of research by other experts in the field before a journal publishes it. A quality filter, not a guarantee of truth.", codex:"peer-review"},
   {id:"preprint", term:"Preprint", def:"A research paper shared publicly before peer review. Early and potentially useful, but not yet checked.", codex:"peer-review"},
   {id:"opinion-piece", term:"Opinion piece", def:"Writing that argues for a view, such as a column, editorial or comment. Useful for arguments, not proof of events.", codex:"news-opinion-sponsored"},
   {id:"sponsored-content", term:"Sponsored content", def:"Advertising paid for by a company and designed to look like an article. Also called native advertising or partner content.", codex:"news-opinion-sponsored"},
   {id:"cherry-picking", term:"Cherry-picking", def:"Choosing only the data, dates or studies that support a point and leaving out the rest.", codex:"misleading-numbers"},
   {id:"percentage-point", term:"Percentage point", def:"The simple difference between two percentages. From 4% to 5% is 1 percentage point, which is a 25% increase.", codex:"misleading-numbers"},
   {id:"truncated-axis", term:"Truncated axis", def:"A chart axis (the line at the side or bottom that carries the scale) that starts above zero. On bar charts it makes differences look much bigger than they are.", codex:"misleading-numbers"},
   {id:"chart-axis", term:"Axis (of a chart)", def:"The line at the side or bottom of a chart that carries the scale, such as 0 to 600 visitors. Read where it starts before you compare bars.", codex:"misleading-numbers"},
   {id:"percent-change", term:"Percent change", def:"How big a change is compared with the starting value: (new − old) ÷ old × 100. From 4% to 5% is a 25% increase, but only 1 percentage point.", codex:"misleading-numbers"},
   {id:"correlation-claim", term:"Correlation claim", def:"A claim that two things go together. On its own it doesn’t show that one causes the other.", codex:"misleading-numbers"},
   {id:"large-language-model", term:"Large language model", def:"The kind of AI behind chatbots: a program trained on huge amounts of text to predict likely next words, producing fluent answers.", codex:"ai-chatbot-accuracy"},
   {id:"hallucination", term:"Hallucination (AI)", def:"When an AI tool produces confident, fluent but false content, such as invented facts, quotes or references. NIST calls it confabulation.", codex:"ai-chatbot-accuracy"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"t1u6-q01", lesson:"t1u6-l1", level:1, q:"What is the difference between misinformation and disinformation?", options:[
     {t:"Both are false; disinformation is created or shared on purpose to deceive or harm", ok:true, why:"The difference is intent. Misinformation is shared in good faith. Disinformation is deliberate."},
     {t:"Misinformation is false; disinformation is true", why:"Both are false. True information used to harm is malinformation."},
     {t:"Disinformation only appears on social media", why:"Disinformation can appear anywhere: print, broadcast, messaging, websites."},
     {t:"There is no difference; they are two spellings of the same word", why:"Researchers use them for different things, based on intent."}
   ]},
   {id:"t1u6-q02", lesson:"t1u6-l1", level:2, q:"Someone posts a genuine screenshot of a coworker’s private medical message in a public group to embarrass them. Which category fits best?", options:[
     {t:"Malinformation", ok:true, why:"The information is true, but it’s shared to cause harm."},
     {t:"Misinformation", why:"Misinformation is false. This message is genuine."},
     {t:"Disinformation", why:"Disinformation is false. Here the problem isn’t falseness but harmful use of true information."},
     {t:"Satire", why:"Nothing here is a joke or exaggeration; it’s a real private message used to harm."}
   ]},
   {id:"t1u6-q03", lesson:"t1u6-l1", level:1, q:"Which of Wardle’s seven types describes a real photo shared with the wrong date and place?", options:[
     {t:"False context", ok:true, why:"Genuine content with false information about when, where or why."},
     {t:"Fabricated content", why:"Fabricated content is entirely made up. Here the photo is real."},
     {t:"Imposter content", why:"Imposter content pretends to come from a genuine source, such as a fake logo."},
     {t:"Satire", why:"Satire is humor. A mislabeled real photo isn’t a joke."}
   ]},
   {id:"t1u6-q04", lesson:"t1u6-l6", level:1, q:"In a large 2018 study of stories on Twitter (now X), how did false stories compare with true ones?", options:[
     {t:"They were more likely to be reshared and spread faster", ok:true, why:"False stories were about 70% more likely to be reshared and reached 1,500 people about six times faster."},
     {t:"They spread more slowly because people distrusted them", why:"The study found the opposite."},
     {t:"They spread at the same speed as true stories", why:"The study found a clear difference: false stories spread faster."},
     {t:"They spread only because bots shared them", why:"The researchers found bots spread true and false stories at similar rates; people made the difference."}
   ]},
   {id:"t1u6-q05", lesson:"t1u6-l6", level:3, q:"Kenji sees a shocking post about his town and immediately wants to forward it to his family. What does this lesson suggest he do first?", options:[
     {t:"Pause, and check it before sharing", ok:true, why:"Strong emotion is the moment we check least carefully. Emotional, surprising content spreads fast, so pausing is one of the most effective counter-moves."},
     {t:"Forward it quickly in case it’s true and urgent", why:"Speed is how false content spreads. If it’s true and urgent, reliable sources will confirm it within minutes."},
     {t:"Share it only if it has thousands of shares", why:"Share counts measure attention, not accuracy."},
     {t:"Assume it’s false because it’s shocking", why:"Plenty of true news is shocking. The point is to check, not to assume either way."}
   ]},
   {id:"t1u6-q06", lesson:"t1u6-l6", level:1, q:"What is confirmation bias?", options:[
     {t:"Accepting information that fits what we already believe", ok:true, why:"It’s the tendency to accept and remember agreeable information. It lowers our guard for those claims, which is when misinformation slips through."},
     {t:"A platform rule that confirms posts are true", why:"No such rule exists. Confirmation bias is a feature of human thinking."},
     {t:"Only believing information confirmed by two sources", why:"That’s a checking habit, not a bias."},
     {t:"A bias that affects only people with strong political views", why:"Everyone has it, regardless of politics or education."}
   ]},
   {id:"t1u6-q07", lesson:"t1u6-l6", level:2, q:"According to a 2022 Oxford review of research, what mostly puts people into partisan news echo chambers?", options:[
     {t:"Their own choices, especially among a small, very active group", ok:true, why:"The review found people’s own choices mattered more than the apps, and echo chambers were smaller than often assumed."},
     {t:"Search engines that hide other views from everyone", why:"Studies generally found that search and social media led to slightly more varied news."},
     {t:"Television news", why:"The review looked at online news; it didn’t name television as the main cause."},
     {t:"Nothing: echo chambers don’t exist", why:"They exist; they’re just smaller than often claimed, and only a minority are in them."}
   ]},
   {id:"t1u6-q48", lesson:"t1u6-l6", level:2, q:"A message in Sione’s family chat shows the label “Forwarded many times”. What does the label tell him?", options:[
     {t:"It has passed through many chats; it says nothing about whether it’s true", ok:true, why:"A forward label shows how far a message has traveled. Many forwards measure spread, not accuracy, and the message still has no named source."},
     {t:"Many people checked it, so it’s probably true", why:"Forwarding isn’t checking. People forward messages they haven’t checked all the time."},
     {t:"The app has found it to be false", why:"The label is about forwarding, not a fact-check."},
     {t:"It was written by the app’s company", why:"The label says nothing about who wrote it. Forwarded messages usually have no named author."}
   ]},
   {id:"t1u6-q08", lesson:"t1u6-l6", level:3, q:"Fatima’s aunt shared a false story about a local school closing. She believed it. What’s the most accurate and useful way for Fatima to think about it?", options:[
     {t:"It’s misinformation shared in good faith; offer a better source", ok:true, why:"Judge the claim, not the person: focus on the claim and offer a better source. Most misinformation is shared by people trying to help."},
     {t:"Her aunt is spreading disinformation and should be called out publicly", why:"Disinformation requires intent to deceive. Public shaming also tends to backfire."},
     {t:"It doesn’t matter, because the story is local", why:"Local misinformation can cause real worry and harm. A kind correction helps."},
     {t:"It’s malinformation, because it’s about a school", why:"Malinformation is true information used to harm. This story is false."}
   ]},
   {id:"t1u6-q09", lesson:"t1u6-l1", level:2, q:"A parody account copies a famous singer’s name and photo and posts joke “announcements”. Its profile says “parody”, but people share its posts as real news. Which two types does this mix?", options:[
     {t:"Satire and imposter content", ok:true, why:"It is meant as a joke (satire), but it uses a real person’s name and photo, so shared without the profile it looks like the real singer (imposter content)."},
     {t:"Malinformation and fabricated content", why:"Malinformation is true information used to harm. These posts are invented jokes, not true private information."},
     {t:"False context and manipulated content", why:"Nothing real has been edited or given a wrong date. The posts are jokes using a borrowed identity."},
     {t:"Only satire, so it can’t mislead anyone", why:"Satire can mislead once it loses its context, as this example shows."}
   ]},
   {id:"t1u6-q46", lesson:"t1u6-l1", level:2, q:"A real video of a crowded train station from 2019 is shared as “panic at the station today”. Which type is this?", options:[
     {t:"False context", ok:true, why:"The video is real, but the date and story attached to it are wrong."},
     {t:"Fabricated content", why:"Fabricated content is made up completely. This video is real."},
     {t:"Manipulated content", why:"Manipulated content is edited. Nothing in the video was changed; only the caption is wrong."},
     {t:"Satire", why:"Nothing suggests a joke. The caption presents it as today’s news."}
   ]},
   {id:"t1u6-q47", lesson:"t1u6-l1", level:3, q:"A headline says “Phones are destroying children’s sleep, study shows”. The article says one survey found a small link between evening screen time and slightly later bedtimes. What is the best way to describe the problem?", options:[
     {t:"False connection: the headline claims much more than the article", ok:true, why:"The headline doesn’t match the content. “Destroying” and “shows” overstate a small link from one survey."},
     {t:"Imposter content: someone is pretending to be a news site", why:"Nothing suggests a fake source. The problem is the gap between headline and article."},
     {t:"Malinformation: true information used to harm", why:"The survey result is true, but the issue here is an exaggerated headline, not harm to a person."},
     {t:"No problem: headlines are always shorter than articles", why:"Shorter is fine. Saying something different from the article is the problem."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"t1u6-q10", lesson:"t1u6-l2", level:1, q:"What is lateral reading?", options:[
     {t:"Leaving a page to see what other sources say about it", ok:true, why:"Fact-checkers open new tabs to check a source’s reputation with other, independent sources. They don’t study the source in isolation."},
     {t:"Reading a page carefully from top to bottom", why:"That’s vertical reading, which the Stanford study found easy to fool."},
     {t:"Reading only the headline and the first paragraph of a page", why:"That’s skimming. Lateral reading is about checking the source elsewhere."},
     {t:"Reading the comments under an article", why:"Comments aren’t independent, reliable sources about who’s behind a site."}
   ]},
   {id:"t1u6-q11", lesson:"t1u6-l2", level:2, q:"In the Stanford study comparing fact-checkers, historians and students, what did the fact-checkers do differently?", options:[
     {t:"They quickly left unfamiliar sites to see what others said", ok:true, why:"That’s lateral reading, and it got them to better conclusions faster. They didn’t judge sites by their own appearance or claims."},
     {t:"They read every page on the site very carefully before deciding", why:"That’s vertical reading, what the historians and students tended to do."},
     {t:"They trusted sites with `.org` addresses", why:"`.org` addresses misled other participants. Anyone can register one."},
     {t:"They clicked the first search result each time", why:"They showed click restraint: scanning results before choosing."}
   ]},
   {id:"t1u6-q12", lesson:"t1u6-l2", level:2, q:"A post shares a scary claim from an account Kenji doesn’t know. He has already paused and checked the account. Which SIFT move should he use next to see what reliable sources say about the claim?", options:[
     {t:"Find better coverage", ok:true, why:"Look for reliable reporting or what most experts say about the claim itself, ignoring the account that brought it."},
     {t:"Follow the account to see what else it posts", why:"Following an account doesn’t check the claim, and it isn’t a SIFT move."},
     {t:"Forward it to a friend who might know", why:"Sharing is what SIFT helps you pause before doing."},
     {t:"Stop again", why:"He has already stopped. The next useful move is to look at what reliable sources say."}
   ]},
   {id:"t1u6-q13", lesson:"t1u6-l2", level:3, q:"Ana sees a quote attributed to a famous scientist in a meme. Which SIFT move is most directly about checking whether the scientist really said it?", options:[
     {t:"Trace claims, quotes and media to the original context", ok:true, why:"Tracing the quote to a book, speech or interview shows whether it’s real and accurately quoted."},
     {t:"Stop", why:"Stopping is the right start, but it doesn’t check the quote."},
     {t:"Investigate the source", why:"Investigating the meme account tells you about the account, not whether the scientist said it."},
     {t:"Share it with a question mark and let others check it for you", why:"That’s not a SIFT move, and it still spreads an unchecked quote."}
   ]},
   {id:"t1u6-q14", lesson:"t1u6-l7", level:2, q:"What does being a verified signatory of the IFCN Code of Principles signal about a fact-checking organization?", options:[
     {t:"It has committed to standards and been assessed against them", ok:true, why:"The standards include non-partisanship and transparency of sources. Independent assessors check signatories, and signatories must renew regularly. It’s a useful signal, not a guarantee."},
     {t:"Every single fact-check that it publishes is proven to be correct", why:"No organization is error-free. The code requires open corrections."},
     {t:"It is run by a government", why:"Many signatories are independent organizations or newsrooms. The code isn’t about government status."},
     {t:"It checks every viral claim", why:"Fact-checkers choose which claims to check and explain their selection."}
   ]},
   {id:"t1u6-q15", lesson:"t1u6-l7", level:3, q:"Hana searches for a claim and finds no fact-check about it. What should she conclude?", options:[
     {t:"Nothing yet; fact-checkers cover only some claims", ok:true, why:"No fact-check isn’t evidence either way. She should find better coverage herself: reliable reporting or official sources."},
     {t:"The claim must be true", why:"Fact-checkers can’t cover everything. Absence of a check proves nothing."},
     {t:"The claim must be false", why:"Equally unjustified. She needs evidence, not an absence."},
     {t:"She should ask a fact-checker and share it while she waits", why:"Sharing an unchecked claim is what to avoid."}
   ]},
   {id:"t1u6-q16", lesson:"t1u6-l7", level:2, q:"At the top of a Wikipedia article, Amara sees a box saying “This article needs additional citations for verification.” What does it mean for her?", options:[
     {t:"Parts of the article lack sources, so she should check those parts elsewhere", ok:true, why:"The warning means editors think some facts aren’t backed by published sources yet. She can still use the article to get her bearings, but should check its claims elsewhere."},
     {t:"The whole article has been proven false", why:"The box is about missing sources, not proof that facts are wrong."},
     {t:"Wikipedia has stopped anyone from editing the article", why:"The box asks for more sources. It doesn’t lock the page."},
     {t:"Nothing: these boxes appear on every article", why:"They appear only when editors find a problem, so they are worth noticing."}
   ]},
   {id:"t1u6-q49", lesson:"t1u6-l7", level:2, q:"Hana is about to share a news link about a factory fire. Her app shows “This article is more than a year old”. What should she do first?", options:[
     {t:"Open it and check the date and whether the story is still current", ok:true, why:"An old story shared as new is false context. The label is a clue to read and follow."},
     {t:"Share it, because the fire really happened", why:"The fire may have happened years ago. Shared as news today, it misleads."},
     {t:"Ignore the label, because apps make mistakes", why:"Labels can be wrong, but this one is easy to check: the date is on the article."},
     {t:"Report the article as fake", why:"An old article isn’t fake. The problem would be sharing it as if it were new."}
   ]},
   {id:"t1u6-q50", lesson:"t1u6-l7", level:1, q:"What does Wikipedia’s verifiability rule say?", options:[
     {t:"Readers must be able to check facts in published, reliable sources", ok:true, why:"That’s why articles have references, and why the references are where the real value is."},
     {t:"Every editor must show an ID card", why:"Wikipedia doesn’t require editors to prove who they are. The rule is about sources, not editors."},
     {t:"Experts must approve every article before it appears", why:"Wikipedia isn’t peer-reviewed. Volunteers edit, and sources are what make facts checkable."},
     {t:"Only facts from the last ten years can be included", why:"There’s no such time limit. Facts need reliable published sources."}
   ]},
   {id:"t1u6-q51", lesson:"t1u6-l7", level:3, q:"A post about a new medicine has a note under it, written by users, saying it is misleading, with two links to health services. What is the best way to use the note?", options:[
     {t:"Open the links and see whether they support the note", ok:true, why:"A note is a clue, not a verdict. Its value is in the sources it links to."},
     {t:"Treat the note as final, because it was approved by users", why:"Notes are useful, but they can be wrong too. Check their sources."},
     {t:"Ignore it, because notes are written by ordinary users", why:"Who wrote it matters less than whether its links support it. Check them."},
     {t:"Share the post with the note, so others can decide", why:"Sharing a misleading post spreads it further. Check first."}
   ]},
   {id:"t1u6-q17", lesson:"t1u6-l2", level:3, q:"Tomás searches a news site’s name to see if it is reliable. The results show: the site’s own home page, a page called “Our values” on the same site, a long encyclopedia entry about the site, and a press-freedom group’s report that mentions it. Which should he open first?", options:[
     {t:"The encyclopedia entry or the press-freedom group’s report", ok:true, why:"Both are independent views of the site. Lateral reading looks at what others say, not what the site says about itself."},
     {t:"The site’s home page, because it ranks first", why:"The order of results isn’t a measure of reliability, and the home page is the site describing itself."},
     {t:"“Our values”, because it explains the site’s standards", why:"That is the site describing itself. Useful later, but not independent."},
     {t:"None: he should judge the site by its design", why:"Design is easy to make look professional. Independent sources are the check."}
   ]},
   {id:"t1u6-q18", lesson:"t1u6-l2", level:1, q:"What does a `.org` web address tell you about a website?", options:[
     {t:"Very little; anyone can register a `.org` domain", ok:true, why:"`.org` registration is open. It doesn’t mean non-profit or reliable."},
     {t:"That it’s a registered charity", why:"There’s no such requirement for `.org` domains."},
     {t:"That its information has been checked", why:"No one checks content before a domain is registered."},
     {t:"That it’s a government site", why:"Government sites use other endings in many countries (such as `.gov` or `.gov.uk`)."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"t1u6-q19", lesson:"t1u6-l3", level:1, q:"What does a reverse image search do?", options:[
     {t:"Finds other places online where an image appears", ok:true, why:"It finds places where the same or a similar image appears. You search with a picture instead of words, which can reveal where and when it first appeared."},
     {t:"Proves whether an image is AI-generated", why:"It can help find the origin, but it doesn’t detect AI on its own."},
     {t:"Shows the GPS location where every photo was taken", why:"Location data is usually stripped and isn’t what reverse search finds."},
     {t:"Flips the image so you can see hidden details", why:"“Reverse” refers to searching with an image, not mirroring it."}
   ]},
   {id:"t1u6-q20", lesson:"t1u6-l3", level:2, q:"A photo shows a small crowd that looks huge. A picture search finds the uncropped original: wider, with lots of empty space around the people. What has happened?", options:[
     {t:"The photo was cropped to give a false impression", ok:true, why:"Cropping is a simple trick: the picture is real, but cutting off the edges changes what it seems to show."},
     {t:"The photo was made with AI", why:"The uncropped original exists, so the scene is real. Only the edges were removed."},
     {t:"Nothing: cropping never changes meaning", why:"Here it did. The crowd looked bigger than it was."},
     {t:"The original must be the fake one", why:"The wider original shows more context. That is usually what the earliest, fullest copy does."}
   ]},
   {id:"t1u6-q21", lesson:"t1u6-l3", level:2, q:"Kemal sorts a picture’s TinEye matches by Oldest. The oldest match is from 2016, on a photographer’s website. What should he do next?", options:[
     {t:"Open that page and read the original caption, remembering the picture may be even older", ok:true, why:"The oldest match is a lead. Its caption and source tell him more, and TinEye’s date is only when TinEye found it."},
     {t:"Conclude the photo was taken in 2016", why:"TinEye’s date is when its system found that copy, not when the photo was taken."},
     {t:"Stop, because TinEye has answered the question", why:"The match is a lead to follow, not a verdict."},
     {t:"Sort by Newest to see the latest copy", why:"The newest copy tells him the least about where the picture came from."}
   ]},
   {id:"t1u6-q52", lesson:"t1u6-l3", level:1, q:"Priya sees a photo in a chat app and wants to search it with Google Lens on her phone. What should she do first?", options:[
     {t:"Save the photo to her phone, or take a screenshot and crop it", ok:true, why:"Lens searches a picture from her gallery, so she first needs the picture saved on her phone."},
     {t:"Forward it to a friend to ask", why:"That spreads it before checking."},
     {t:"Type a description of the photo into a search", why:"Words can help, but a picture search works best with the picture itself."},
     {t:"Nothing: Lens works inside every chat app automatically", why:"She needs the picture in her gallery, or on a web page, to search it."}
   ]},
   {id:"t1u6-q53", lesson:"t1u6-l3", level:2, q:"Lucía wants to check a short video shared as “today’s earthquake”. Which step gives her something to search?", options:[
     {t:"Pause on a clear frame, take a screenshot and search it", ok:true, why:"Picture search works on still frames. A frame with buildings or signs works best."},
     {t:"Watch it several times to see if it feels real", why:"A feeling isn’t a check. Searching a frame can find earlier copies."},
     {t:"Count the likes on the video", why:"Likes measure attention, not accuracy."},
     {t:"Turn the sound off and on", why:"That tells her nothing about when or where it was filmed."}
   ]},
   {id:"t1u6-q54", lesson:"t1u6-l3", level:3, q:"A picture search finds no other copies of a dramatic photo. What is the most accurate conclusion?", options:[
     {t:"It is unverified: it may be new, private or cropped", ok:true, why:"No matches doesn’t prove it’s new or real. Wait, ask where it came from, and look for other coverage."},
     {t:"It is definitely new and real", why:"No matches proves nothing. It might be cropped, or the search tools might not have found the copies."},
     {t:"It is definitely fake", why:"No matches is also not evidence that it’s fake."},
     {t:"It must be made with AI", why:"Nothing here points to AI. It may simply be very recent."}
   ]},
   {id:"t1u6-q22", lesson:"t1u6-l8", level:2, q:"Why is “look for weird hands and garbled text” a weak test for AI-generated images today?", options:[
     {t:"Newer tools often get these details right", ok:true, why:"So finding no glitch proves nothing. Glitches can reveal AI, but their absence is common in modern AI images."},
     {t:"Real photos never have odd details", why:"Real photos often have odd details too, which makes glitch-hunting even less reliable."},
     {t:"AI images always have perfect hands", why:"Not always. The point is that glitches are no longer reliable either way."},
     {t:"It’s actually the best test that is available today", why:"Tracing the source and finding better coverage are much stronger."}
   ]},
   {id:"t1u6-q23", lesson:"t1u6-l8", level:3, q:"Mei runs a viral image through an online AI detector, which says “95% human”. What should she conclude?", options:[
     {t:"Very little; detectors can have high error rates", ok:true, why:"NIST’s review found detectors unreliable, especially on newer tools and compressed images. She should trace the source and look for coverage."},
     {t:"It’s definitely a real photo", why:"A detector score isn’t proof. It can be wrong in both directions."},
     {t:"It’s definitely AI, because detectors are biased toward “human”", why:"There’s no basis for reversing the result. It’s simply weak evidence."},
     {t:"She should try detectors until one agrees with her", why:"That’s confirmation bias in action."}
   ]},
   {id:"t1u6-q24", lesson:"t1u6-l8", level:1, q:"What are Content Credentials (C2PA)?", options:[
     {t:"A signed record of what made a file and how it was edited", ok:true, why:"It can travel with the file, showing what made it, when, and what edits followed. It’s a provenance standard from the Coalition for Content Provenance and Authenticity."},
     {t:"A government license that you need before you can post photos", why:"They’re a voluntary industry standard, not a license."},
     {t:"A list of a photographer’s qualifications", why:"They describe the file’s origin and edits, not a person’s training."},
     {t:"A watermark that proves an image is true", why:"Credentials record origin; they don’t prove what a scene shows is true."}
   ]},
   {id:"t1u6-q25", lesson:"t1u6-l8", level:3, q:"Sione checks a dramatic photo and finds it has no Content Credentials. What does that tell him?", options:[
     {t:"Almost nothing; most images have no credentials", ok:true, why:"Absence is normal, and screenshots and uploads often strip them. It means “unknown”, not “fake”."},
     {t:"It’s fake", why:"Most genuine photos have no credentials either."},
     {t:"It’s genuine", why:"Absence doesn’t confirm anything."},
     {t:"It was made with AI, which never adds credentials", why:"Some AI tools do add credentials, and many AI images lack them. Absence can’t tell you either way."}
   ]},
   {id:"t1u6-q26", lesson:"t1u6-l8", level:3, q:"A video shows a well-known TV doctor recommending a miracle weight-loss pill, with a link to buy it. Ana has never seen the doctor advertise anything before. What is the best check?", options:[
     {t:"Look at the doctor’s official accounts and reliable news for this ad", ok:true, why:"Faces and voices can be faked. Checking channels the scammer doesn’t control, the doctor’s own accounts and news reports, is the reliable test."},
     {t:"Buy one box to test it", why:"That pays the possible scammer before checking anything."},
     {t:"Watch the doctor’s mouth closely for glitches", why:"Glitches are getting rarer, and finding none proves nothing."},
     {t:"Trust it, because the video looks professional", why:"Professional-looking fakes are easy to make today."}
   ]},
   {id:"t1u6-q27", lesson:"t1u6-l8", level:2, q:"What is the “liar’s dividend”?", options:[
     {t:"When fakes are common, people can dismiss genuine recordings as fake", ok:true, why:"The existence of deepfakes can be used to cast doubt on real evidence."},
     {t:"Money scammers make from voice clones", why:"That’s fraud proceeds, not the liar’s dividend."},
     {t:"A reward paid to people who report fakes", why:"No; it’s a term for how deepfakes can undermine trust in real evidence."},
     {t:"The profit social media companies make from misinformation", why:"That’s a different issue. The term refers to dismissing real evidence."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"t1u6-q28", lesson:"t1u6-l4", level:1, q:"What does putting words in quotation marks do in Google, Bing and DuckDuckGo?", options:[
     {t:"Searches for that exact phrase", ok:true, why:"All three document quotation marks for exact-phrase searches."},
     {t:"Excludes those words", why:"That’s the minus sign (or NOT in Bing)."},
     {t:"Searches only news sites", why:"Quotation marks don’t limit the type of site."},
     {t:"Translates the phrase", why:"Quotation marks don’t translate anything."}
   ]},
   {id:"t1u6-q29", lesson:"t1u6-l4", level:2, q:"Priya wants PDF reports about recycling, only from the World Health Organization’s website `who.int`. Which search works?", options:[
     {t:"`recycling report site:who.int filetype:pdf`", ok:true, why:"`site:` limits to the domain and `filetype:` to PDFs, with no spaces after the colons."},
     {t:"`recycling report site: who.int filetype: pdf`", why:"Spaces after the colons stop the operators working in Google."},
     {t:"`recycling report -who.int -pdf`", why:"The minus sign *excludes* those words, the opposite of what she wants."},
     {t:"`\"recycling report who.int pdf\"`", why:"Quotation marks look for that exact phrase, which is unlikely to appear on any page."}
   ]},
   {id:"t1u6-q30", lesson:"t1u6-l9", level:2, q:"A news article says “a new study found…”. What is the primary source?", options:[
     {t:"The published study itself", ok:true, why:"The study is the original evidence; the article is a secondary source about it."},
     {t:"The news article", why:"The article describes the study, so it’s secondary."},
     {t:"An encyclopedia entry on the topic", why:"Encyclopedias are tertiary sources."},
     {t:"A social media post sharing the article", why:"That’s even further from the original."}
   ]},
   {id:"t1u6-q31", lesson:"t1u6-l9", level:1, q:"Which statement about peer review is accurate?", options:[
     {t:"Experts check research before publication, but it can be wrong", ok:true, why:"It’s a quality filter; later research tests and sometimes overturns findings."},
     {t:"It proves a study’s conclusions are true", why:"Peer-reviewed work isn’t necessarily correct or conclusive."},
     {t:"It means the study has been repeated by another, independent team", why:"Replication is separate and usually happens after publication."},
     {t:"Anyone can peer-review by leaving a comment", why:"Reviewers are experts chosen by the journal’s editor."}
   ]},
   {id:"t1u6-q32", lesson:"t1u6-l9", level:3, q:"A well-known actor posts a long video explaining that a common medicine is dangerous. How should Dmitri weigh it?", options:[
     {t:"Check what medical experts say; fame isn’t expertise", ok:true, why:"Look for what medical regulators, health services and relevant researchers say. Expertise is specific, and the actor’s fame isn’t medical expertise."},
     {t:"Trust it, because the actor seems sincere", why:"Sincerity isn’t evidence. People can be sincere and wrong."},
     {t:"Dismiss it, because actors are always wrong about health", why:"It might be right or wrong; check the evidence rather than judging by profession."},
     {t:"Trust it if the video has many views", why:"Views measure attention, not accuracy."}
   ]},
   {id:"t1u6-q33", lesson:"t1u6-l9", level:2, q:"An article on a news site is labeled “Partner content” and praises a brand of mattress. What is it?", options:[
     {t:"Sponsored content: advertising made to look like an article", ok:true, why:"“Partner content” is a common label for paid content."},
     {t:"An independent product review written by the newsroom’s staff", why:"The label signals the advertiser paid for it."},
     {t:"An opinion column by a staff writer", why:"Opinion pieces are labeled as opinion or comment, not partner content."},
     {t:"A peer-reviewed study", why:"It isn’t research at all; it’s advertising."}
   ]},
   {id:"t1u6-q34", lesson:"t1u6-l9", level:3, q:"Kenji finds a study from five years ago that supports a claim he is reading. The journal’s page now shows a large notice: “This article has been withdrawn”. What does that mean for the claim?", options:[
     {t:"The study shouldn’t be relied on; he needs other evidence", ok:true, why:"Journals withdraw papers when serious errors are found. A withdrawn study no longer supports the claim, even if it is still being shared."},
     {t:"Nothing: it was peer-reviewed, so it still counts", why:"Peer review didn’t catch the problem. The withdrawal is the newer, more important information."},
     {t:"The claim must be false", why:"The study can’t support it, but the claim could still be true or false. He needs other evidence."},
     {t:"The notice is probably a mistake", why:"Journals don’t withdraw papers lightly. Take the notice seriously."}
   ]},
   {id:"t1u6-q35", lesson:"t1u6-l4", level:1, q:"Which operator excludes a word from Google search results?", options:[
     {t:"A minus sign directly before the word, like `-car`", ok:true, why:"Google documents the minus sign for excluding words."},
     {t:"A plus sign, like `+car`", why:"Google’s help no longer lists `+` as an operator."},
     {t:"Quotation marks around the word", why:"Quotation marks require an exact phrase; they don’t exclude it."},
     {t:"`site:car`", why:"`site:` limits results to a website or domain."}
   ]},
   {id:"t1u6-q55", lesson:"t1u6-l4", level:2, q:"Oluwaseun wants to know whether a phone model has battery problems. Which search is likely to find the most useful pages?", options:[
     {t:"The phone model plus `battery health settings`", ok:true, why:"Words the answer would contain, plus the model name, lead to the maker’s help pages and specific reviews."},
     {t:"`my phone battery is terrible why`", why:"This finds mostly complaints and forum chats, with few clear answers."},
     {t:"`phone`", why:"Far too general."},
     {t:"`\"battery\" -phone`", why:"The minus sign leaves out every page that mentions phones, the opposite of what he wants."}
   ]},
   {id:"t1u6-q56", lesson:"t1u6-l4", level:1, q:"What does `site:gov.uk` do in a search?", options:[
     {t:"Shows only results from websites whose address ends in gov.uk", ok:true, why:"`site:` limits results to one website or domain ending, here UK government sites."},
     {t:"Leaves out UK government websites", why:"That would need a minus sign. `site:` keeps only those results."},
     {t:"Translates results into English", why:"`site:` doesn’t translate anything."},
     {t:"Shows only PDF files", why:"That is `filetype:pdf`."}
   ]},
   {id:"t1u6-q57", lesson:"t1u6-l4", level:3, q:"Mei wants to check a rumor about a new rule in her own country. Her English search finds only foreign news. What should she try next?", options:[
     {t:"Search the key words in her country’s language, and use `site:` with her government’s domain ending", ok:true, why:"Local reporting, local fact-checkers and official pages are easier to find in the local language."},
     {t:"Conclude the rumor is false, because foreign news doesn’t mention it", why:"Foreign news often doesn’t cover local rules. Absence there proves little."},
     {t:"Add more English words until something matches", why:"More words don’t help if the sources are in another language."},
     {t:"Ask in a group chat whether anyone has heard it", why:"That spreads the rumor further without checking it."}
   ]},
   {id:"t1u6-q36", lesson:"t1u6-l9", level:2, q:"What’s the main difference between an opinion piece and a news report?", options:[
     {t:"An opinion piece argues for a view; a report says what happened", ok:true, why:"A news report tells you what happened, with sources. Both are useful, for different jobs. An argument isn’t proof that something happened."},
     {t:"Opinion pieces are always false, while news reports are always true", why:"They can contain accurate facts and strong arguments; they just aren’t neutral reporting."},
     {t:"News reports never contain quotes", why:"News reports usually quote sources."},
     {t:"There’s no difference online", why:"Most news sites label opinion separately, though the labels can be small."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"t1u6-q37", lesson:"t1u6-l5", level:2, q:"A savings rate rises from 2% to 3%. A bank’s ad says “Our rate is up 50%!”. A newspaper says “Rate up 1 point”. Which is correct?", options:[
     {t:"Both: 1 percentage point is a 50% increase", ok:true, why:"3 − 2 = 1 percentage point; 1 ÷ 2 = 0.5, which is a 50% increase. The ad chose the bigger-sounding number."},
     {t:"Only the ad", why:"The newspaper is also right: the simple difference is 1 percentage point."},
     {t:"Only the newspaper", why:"The ad is also right: compared with the starting 2%, a rise of 1 is 50%."},
     {t:"Neither: it rose by 33%", why:"That divides by the new value (1 ÷ 3). Percent change divides by the starting value."}
   ]},
   {id:"t1u6-q58", lesson:"t1u6-l5", level:2, q:"In the Python Lab, what does `print((130 - 100) / 100 * 100)` show?", options:[
     {t:"`30.0`", ok:true, why:"(130 − 100) = 30; 30 ÷ 100 = 0.3; 0.3 × 100 = 30.0. A rise from 100 to 130 is a 30% increase. Dividing gives a decimal point, so Python shows 30.0."},
     {t:"`30`", why:"Close, but dividing with `/` always gives a number with a decimal point in Python, so it shows 30.0."},
     {t:"`130.0`", why:"That would be 130 ÷ 100 × 100. The code subtracts 100 first, inside the parentheses."},
     {t:"`0.3`", why:"That is the result before `* 100`. The code multiplies by 100 at the end."}
   ]},
   {id:"t1u6-q59", lesson:"t1u6-l5", level:3, q:"A chart shows a city’s total number of electric cars since 2015, added up year by year. The line always goes up. A post says: “Electric car sales are booming every year!” What is the problem?", options:[
     {t:"A running total can only go up, so it can’t show whether yearly sales grew", ok:true, why:"Each year adds to the total. Even if sales fell, the line would still rise. You need the yearly numbers."},
     {t:"Line charts must always start at zero", why:"Line charts can start above zero if clearly labeled. The problem is what is being counted."},
     {t:"There is no problem: the line goes up", why:"A rising running total doesn’t show rising yearly sales."},
     {t:"Electric cars can’t be counted", why:"They can. The issue is showing a running total as if it were yearly growth."}
   ]},
   {id:"t1u6-q38", lesson:"t1u6-l5", level:3, q:"A headline says a food “triples your risk” of a rare illness. The risk goes from 1 in 100,000 to 3 in 100,000. What’s the most useful way to describe it?", options:[
     {t:"About 2 extra cases per 100,000: a big rise in a tiny risk", ok:true, why:"Absolute risk shows how much it matters: 3 − 1 = 2 per 100,000. It’s a large relative increase in a very small risk."},
     {t:"A 300% chance of getting ill", why:"That misreads relative risk as a probability. The actual chance is 3 in 100,000."},
     {t:"Nothing changed", why:"The risk did rise; it’s just still very small."},
     {t:"Two-thirds of the people who eat this food will get the illness", why:"Only 3 in 100,000 do."}
   ]},
   {id:"t1u6-q39", lesson:"t1u6-l5", level:1, q:"Why is a bar chart with an axis starting at 95 misleading for values of 96 and 98?", options:[
     {t:"Small differences look huge when bars don’t start at zero", ok:true, why:"We compare bar lengths, so a truncated axis on a bar chart exaggerates differences. Bar charts should start at zero."},
     {t:"Charts must always show values above 100", why:"No such rule exists."},
     {t:"Bar charts can’t show decimals", why:"They can. The problem is the axis start."},
     {t:"It isn’t misleading, because all the numbers shown are correct", why:"Correct numbers can still give a false visual impression."}
   ]},
   {id:"t1u6-q40", lesson:"t1u6-l5", level:2, q:"Ice cream sales and sunscreen sales rise and fall together. What best explains this?", options:[
     {t:"A third factor, hot sunny weather, drives both", ok:true, why:"The Australian Bureau of Statistics uses this example: correlation from a shared cause."},
     {t:"Eating ice cream makes people buy sunscreen", why:"No evidence of that; it confuses correlation with causation."},
     {t:"Sunscreen makes people want ice cream", why:"Reversing the direction doesn’t fix the problem."},
     {t:"It’s pure coincidence", why:"There’s a clear shared cause, the weather."}
   ]},
   {id:"t1u6-q41", lesson:"t1u6-l10", level:1, q:"How does a large language model (the technology behind AI chatbots) produce its answers?", options:[
     {t:"By predicting likely next words from patterns in text", ok:true, why:"It learns these patterns from huge amounts of text. That’s why answers are fluent, and why fluent doesn’t mean checked."},
     {t:"By looking up each answer in a database of verified facts", why:"It doesn’t check a verified database by default; it generates text from learned patterns."},
     {t:"By asking human experts in real time", why:"Answers are generated automatically."},
     {t:"By copying the first search result word for word", why:"Some tools search the web, but answers are generated, not simply copied."}
   ]},
   {id:"t1u6-q42", lesson:"t1u6-l10", level:3, q:"Ana’s chatbot gives her a quote from a historian, with a book title and page number. What’s the best check?", options:[
     {t:"Search part of the quote in quotation marks, and find the book", ok:true, why:"Quotes and references can be invented with realistic details. Check outside the tool."},
     {t:"Ask the chatbot if the quote is genuine", why:"It may confidently confirm its own error, as in the 2023 court case."},
     {t:"Trust it, because the book title and page number are so specific", why:"Specific details can be invented too."},
     {t:"Ask a second chatbot", why:"Another AI may repeat or invent errors. Check the actual source."}
   ]},
   {id:"t1u6-q43", lesson:"t1u6-l10", level:2, q:"A 2025 study led by the BBC found that 45% of AI assistants’ answers about the news had at least one significant problem. What does that mean when Tomás uses an AI answer about the news?", options:[
     {t:"He should check the important details in reliable news sources", ok:true, why:"With problems in nearly half the answers, an AI news answer is a starting point, not a source."},
     {t:"He can trust it, because most answers had no problem", why:"Even so, he can’t tell which answers are the faulty ones without checking."},
     {t:"He should never use AI tools for anything", why:"They can still help with drafts and explanations. The point is to check facts that matter."},
     {t:"He should ask the assistant whether its answer is in the 45%", why:"Asking the tool isn’t a check. Check outside it."}
   ]},
   {id:"t1u6-q44", lesson:"t1u6-l10", level:3, q:"Oluwaseun realizes a post he shared yesterday was false. What’s the best response?", options:[
     {t:"Delete or edit it and post a short correction", ok:true, why:"Correcting openly, with a reliable source, limits the spread and models good practice."},
     {t:"Delete it and say nothing", why:"Deleting helps, but people who saw it won’t learn it was false."},
     {t:"Leave it up, because deleting it would look bad", why:"The false post keeps spreading. Correcting builds trust."},
     {t:"Argue that it might still be true", why:"If he’s found it’s false, defending it spreads misinformation further."}
   ]},
   {id:"t1u6-q45", lesson:"t1u6-l10", level:2, q:"Fatima’s neighbor shares a false post about a local water supply in the street’s group chat. Which first reply is most likely to help?", options:[
     {t:"A private message: “I saw this too and checked. The water company says…”, with a link", ok:true, why:"Private, friendly and about the claim, with a better source. That avoids embarrassment and gives the neighbor something to check."},
     {t:"A public reply: “Stop spreading lies!”", why:"Public shaming tends to make people dig in."},
     {t:"Leaving the group without a word", why:"That doesn’t correct anything for the other members."},
     {t:"Sharing the post further with “Is this true??”", why:"That spreads the false post to even more people."}
   ]},
   {id:"t1u6-q60", lesson:"t1u6-l10", level:3, q:"A chatbot tells Dmitri a museum opened in 1987 and gives a link. The link opens the museum’s real website, but the history page says 1989. What should he use?", options:[
     {t:"1989, from the museum’s own page, which he checked", ok:true, why:"The source he opened contradicts the chatbot. Use what the checked source says."},
     {t:"1987, because the chatbot gave a link", why:"A link only helps if it supports the claim. This one doesn’t."},
     {t:"An average, 1988", why:"Averaging a checked fact with an error gives a wrong answer."},
     {t:"Ask the chatbot again until it says 1989", why:"Asking the tool isn’t a check, and he already has the answer from the source."}
   ]},
  ]
});
